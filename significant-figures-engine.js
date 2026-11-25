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
    const mantissa = unsigned.split(/e/i)[0];
    if (mantissa.includes(',')) {
      const parts = mantissa.split('.');
      if (parts.length > 2 || !/^\d{1,3}(?:,\d{3})+$/.test(parts[0]) || (parts[1] && parts[1].includes(','))) {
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
    if (carriesToPowerOfTen || exponent >= count || exponent <= -4 || rounded.greaterThanOrEqualTo(new D(10).pow(count))) {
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
    const token = String.raw`[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?`;
    const expressionPattern = new RegExp('^\\s*(' + token + ')\\s*([+*/-])\\s*(' + token + ')\\s*$');
    const match = cleaned.match(expressionPattern);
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
        fullPrecision: expression.op === '/' ? result.toPrecision(DIVISION_PRECISION, HALF_UP) : result.toString(),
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
    formatForSig,
    roundToSig,
    parseExpression,
    decimalPlacePosition,
    roundAtDecimalPosition: formatAtPosition,
    calculate
  });
});
));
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
        fullPrecision: expression.op === '/' ? result.toPrecision(DIVISION_PRECISION, HALF_UP) : result.toString(),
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
    formatForSig,
    roundToSig,
    parseExpression,
    decimalPlacePosition,
    roundAtDecimalPosition: formatAtPosition,
    calculate
  });
});
