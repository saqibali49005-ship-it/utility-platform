(function (root, factory) {
  'use strict';
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ZemToolsSignificantFiguresEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  let DecimalSource = root && root.Decimal;
  if (!DecimalSource && typeof module === 'object' && module.exports && typeof require === 'function') {
    DecimalSource = require('./vendor/decimal-10.6.0.js');
  }
  if (!DecimalSource) throw new Error('Decimal.js failed to load.');
  const D = DecimalSource.clone({ precision: 40, rounding: DecimalSource.ROUND_HALF_UP });
  const HALF_UP = D.ROUND_HALF_UP;
  const DIVISION_PRECISION = 40;
  const AMBIGUOUS_INTEGER_MESSAGE = 'This whole number is ambiguous. Use a decimal point or scientific notation (for example, 1.2e3 for 2 SF or 1.200e3 for 4 SF).';

  function normalizeNumeric(value) {
    const raw = String(value == null ? '' : value).trim();
    if (!raw) return '';
    const unsigned = raw.replace(/^[+-]/, '');
    const parts = unsigned.split(/e/i);
    if (parts.length > 2 || (parts.length === 2 && parts[1].includes(','))) {
      throw new Error('Use commas only as valid three-digit thousands separators.');
    }
    const mantissa = parts[0];
    if (mantissa.includes(',')) {
      const groups = mantissa.split('.');
      if (groups.length > 2 || !/^\d{1,3}(?:,\d{3})+$/.test(groups[0])) {
        throw new Error('Use commas only as valid three-digit thousands separators.');
      }
    }
    return raw.replace(/,/g, '');
  }

  function parseDecimal(raw) {
    const value = String(raw == null ? '' : raw).trim();
    if (!value) throw new Error('Enter a number.');
    const parts = value.toLowerCase().split('e');
    if (parts.length > 2 || (parts.length === 2 && !/^[+-]?\d+$/.test(parts[1]))) {
      throw new Error('Enter a valid number.');
    }
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(parts[0])) throw new Error('Enter a valid number.');
    const decimal = new D(value);
    if (!decimal.isFinite()) throw new Error('Enter a valid number.');
    return { raw: value, decimal, mantissa: parts[0], exponent: parts[1] ? Number(parts[1]) : 0 };
  }

  function assertUnambiguous(raw) {
    const parsed = parseDecimal(normalizeNumeric(raw));
    if (!parsed.mantissa.includes('.') && !parsed.exponent && /^[+-]?\d+0+$/.test(parsed.mantissa)) {
      throw new Error(AMBIGUOUS_INTEGER_MESSAGE);
    }
    return parsed;
  }

  function significantCount(raw) {
    const parsed = assertUnambiguous(raw);
    if (parsed.decimal.isZero()) return 1;
    const digits = parsed.mantissa.replace(/^[+-]/, '').replace('.', '');
    const first = digits.search(/[1-9]/);
    return digits.length - first;
  }

  function analyzeDigits(raw) {
    const source = String(raw == null ? '' : raw);
    const trimmedStart = source.length - source.trimStart().length;
    const value = source.trim();
    if (!value) throw new Error('Enter a number.');

    const normalized = normalizeNumeric(value);
    parseDecimal(normalized);
    const exponentIndex = value.search(/[eE]/);
    const coefficientEnd = exponentIndex === -1 ? value.length : exponentIndex;
    const coefficient = value.slice(0, coefficientEnd);
    const unsignedCoefficient = coefficient.replace(/^[+-]/, '');
    const digits = unsignedCoefficient.replace(/[.,]/g, '');
    const firstSignificant = digits.search(/[1-9]/);

    // The last non-zero coefficient digit determines where trailing zeroes begin.
    const lastNonZero = digits.split('').map((digit, index) => /[1-9]/.test(digit) ? index : -1).reduce((last, index) => Math.max(last, index), -1);
    const hasDecimalPoint = coefficient.includes('.');
    const isAmbiguousInteger = !hasDecimalPoint && exponentIndex === -1
      && /^[+-]?\d+0+$/.test(coefficient);
    const tokenKinds = [];
    let coefficientDigitIndex = 0;
    let significantCount = 0;
    const ambiguous = isAmbiguousInteger && firstSignificant !== -1;

    for (let i = 0; i < value.length; i++) {
      const char = value[i];
      let kind = 'syntax';
      let explanation = 'Formatting character; it is not a significant digit.';
      if (exponentIndex !== -1 && i > exponentIndex) {
        if (/\d/.test(char)) {
          kind = 'exponent';
          explanation = 'Exponent digit sets the scale; it is not part of the significant figures.';
        } else {
          kind = 'syntax';
          explanation = 'Exponent sign is notation; it is not a significant digit.';
        }
      } else if (/\d/.test(char)) {
        const isLeading = firstSignificant === -1 || coefficientDigitIndex < firstSignificant;
        const isTrailing = coefficientDigitIndex > lastNonZero;
        if (isLeading) {
          kind = 'leading-zero';
          explanation = 'Leading zero is a placeholder and is not significant.';
        } else if (isAmbiguousInteger && isTrailing && char === '0') {
          kind = 'ambiguous-trailing-zero';
          explanation = 'Trailing zero in a whole number is ambiguous without explicit notation.';
        } else {
          kind = 'significant';
          explanation = char === '0'
            ? (hasDecimalPoint && isTrailing
              ? 'Trailing zeros after a decimal point are significant.'
              : 'A zero between significant digits is significant.')
            : 'Non-zero digits are significant.';
          significantCount++;
        }
        coefficientDigitIndex++;
      }
      tokenKinds.push({ char, index: trimmedStart + i, kind, explanation });
    }

    // An all-zero coefficient has one significant zero by convention.
    if (firstSignificant === -1) {
      const zeroIndex = value.search(/0/);
      const token = tokenKinds.find(item => item.index === trimmedStart + zeroIndex);
      if (token) {
        token.kind = 'significant';
        token.explanation = 'A zero value is represented by one significant zero.';
        significantCount = 1;
      }
    }

    return {
      raw: source,
      ambiguous,
      significantCount: ambiguous ? null : significantCount,
      tokens: tokenKinds
    };
  }

  function toScientific(decimal, count) {
    return decimal.toSignificantDigits(count, HALF_UP).toExponential(count - 1, HALF_UP)
      .replace(/e([+-])0+(\d+)/i, 'e$1$2');
  }

  function formatForSig(value, count) {
    const decimal = value instanceof D ? value : new D(String(value));
    if (decimal.isZero()) return '0';
    const rounded = decimal.toSignificantDigits(count, HALF_UP);
    const exponent = rounded.e;
    const carriesToPowerOfTen = exponent > decimal.e;
    const needsScientificZeroes = rounded.isInteger() && /0$/.test(rounded.toFixed(0));
    if (carriesToPowerOfTen || needsScientificZeroes || exponent <= -4) {
      return toScientific(rounded, count);
    }
    return rounded.toFixed(Math.max(0, count - 1 - exponent), HALF_UP);
  }

  function roundToSig(raw, count) {
    const parsed = assertUnambiguous(raw);
    if (!Number.isInteger(count) || count < 1 || count > 100) {
      throw new Error('Enter a valid number and significant-figure count.');
    }
    if (parsed.decimal.isZero()) return '0';
    return formatForSig(parsed.decimal, count);
  }

  function parseExpression(expression, allowedOperators) {
    const cleaned = String(expression == null ? '' : expression).trim()
      .replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    const token = '[+-]?(?:[0-9]{1,3}(?:,[0-9]{3})+|[0-9]+)(?:\\.[0-9]*)?(?:[eE][+-]?[0-9]+)?|[+-]?\\.[0-9]+(?:[eE][+-]?[0-9]+)?';
    const pattern = new RegExp('^\\s*(' + token + ')\\s*([+*/-])\\s*(' + token + ')\\s*$');
    const match = cleaned.match(pattern);
    if (!match || !allowedOperators.includes(match[2])) {
      throw new Error('Enter a valid expression with two numbers and a supported operator.');
    }
    return { a: normalizeNumeric(match[1]), op: match[2], b: normalizeNumeric(match[3]) };
  }

  function decimalPlacePosition(raw) {
    const parsed = parseDecimal(normalizeNumeric(raw));
    return (parsed.mantissa.split('.')[1] || '').length - parsed.exponent;
  }

  function formatAtPosition(value, position) {
    if (value.isZero()) return { text: '0', significant: 1 };
    if (position < 0) {
      const factor = new D(10).pow(-position);
      const rounded = value.dividedBy(factor).toDecimalPlaces(0, HALF_UP).times(factor);
      if (rounded.isZero()) return { text: '0', significant: 1 };
      const count = Math.max(1, rounded.e + position + 1);
      return { text: formatForSig(rounded, count), significant: count };
    }
    const rounded = value.toDecimalPlaces(position, HALF_UP);
    if (rounded.isZero()) return { text: '0', significant: 1 };
    const count = Math.max(1, rounded.e + position + 1);
    return { text: rounded.toFixed(position, HALF_UP), significant: count };
  }

  function calculate(mode, inputs) {
    const values = inputs || {};
    try {
      if (mode === 'count') {
        const raw = normalizeNumeric(values.number || '');
        const count = significantCount(raw);
        return { ok: true, value: String(count), subtitle: 'significant figures', fullPrecision: raw, count: String(count) };
      }
      if (mode === 'round') {
        const raw = normalizeNumeric(values.number || '');
        const count = Number(values.target);
        if (!raw) throw new Error('Enter a number.');
        const parsed = assertUnambiguous(raw);
        const output = roundToSig(raw, count);
        return { ok: true, value: output, subtitle: count + ' significant figures', fullPrecision: parsed.decimal.toString(), count: String(count) };
      }

      const allowed = mode === 'add' ? ['+', '-'] : mode === 'multiply' ? ['*', '/'] : [];
      if (!allowed.length) throw new Error('Choose a supported calculation mode.');
      const expression = parseExpression(values.expression || '', allowed);
      const aParsed = assertUnambiguous(expression.a);
      const bParsed = assertUnambiguous(expression.b);
      const a = aParsed.decimal;
      const b = bParsed.decimal;
      let result;
      if (expression.op === '+') result = a.plus(b);
      else if (expression.op === '-') result = a.minus(b);
      else if (expression.op === '*') result = a.times(b);
      else {
        if (b.isZero()) throw new Error('Division by zero is not allowed.');
        result = a.dividedBy(b);
      }
      if (!result.isFinite()) throw new Error('The result is outside the supported numeric range.');

      if (mode === 'add') {
        const position = Math.min(decimalPlacePosition(expression.a), decimalPlacePosition(expression.b));
        const rounded = formatAtPosition(result, position);
        const subtitle = position < 0
          ? 'rounded to nearest ' + new D(10).pow(-position).toString()
          : position === 0 ? 'rounded to the nearest whole number'
            : 'rounded to ' + position + ' decimal place' + (position === 1 ? '' : 's');
        return { ok: true, value: rounded.text, subtitle, fullPrecision: result.toString(), count: String(rounded.significant) };
      }

      const count = Math.min(significantCount(expression.a), significantCount(expression.b));
      const isRepeatingOrRoundedDivision = expression.op === '/' && !result.times(b).equals(a);
      return {
        ok: true,
        value: formatForSig(result, count),
        subtitle: count + ' significant figures',
        fullPrecision: expression.op === '/' && isRepeatingOrRoundedDivision
          ? result.toPrecision(DIVISION_PRECISION, HALF_UP)
          : result.toString(),
        ...(expression.op === '/' ? { fullPrecisionLabel: isRepeatingOrRoundedDivision ? 'Calculator precision (' + DIVISION_PRECISION + ' significant digits)' : 'Exact decimal result' } : {}),
        count: String(count)
      };
    } catch (error) {
      return { ok: false, error: error && error.message ? error.message : 'Unable to calculate this value.' };
    }
  }

  function execute(request) {
    const input = request || {};
    const result = calculate(input.operation, input.params || {});
    if (!result.ok) return { ok: false, error: { code: 'INVALID_INPUT', message: result.error } };
    const { ok, ...data } = result;
    return { ok: true, data };
  }

  return Object.freeze({
    contractVersion: 1,
    execute,
    normalizeNumeric,
    significantCount,
    analyzeDigits,
    formatForSig,
    roundToSig,
    parseExpression,
    decimalPlacePosition,
    roundAtDecimalPosition: formatAtPosition,
    calculate
  });
});
