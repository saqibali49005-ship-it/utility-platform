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
  const MAX_ARITHMETIC_INPUT_SIGFIGS = 100;
  // Up to 100 significant digits per operand: multiplication may need 200
  // significant digits internally before the reported result is rounded.
  const D = DecimalSource.clone({ precision: 210, rounding: DecimalSource.ROUND_HALF_UP });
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
      if (groups.length > 2 || (groups.length === 2 && groups[1].includes(','))
        || !/^\d{1,3}(?:,\d{3})+$/.test(groups[0])) {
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
    const leadingWhitespace = source.length - source.trimStart().length;
    const value = source.trim();
    if (!value) throw new Error('Enter a number.');

    normalizeNumeric(value);
    const exponentIndex = value.search(/[eE]/);
    const coefficient = value.slice(0, exponentIndex === -1 ? value.length : exponentIndex);
    const unsignedCoefficient = coefficient.replace(/^[+-]/, '');
    const digits = unsignedCoefficient.replace(/[.,]/g, '');
    const firstSignificant = digits.search(/[1-9]/);
    let lastNonZero = -1;
    for (let index = 0; index < digits.length; index++) {
      if (digits[index] !== '0') lastNonZero = index;
    }

    const hasDecimalPoint = coefficient.includes('.');
    const isAmbiguousInteger = !hasDecimalPoint && exponentIndex === -1
      && /^[+-]?\d+0+$/.test(coefficient);
    const tokens = [];
    let coefficientDigitIndex = 0;
    let significantCount = 0;
    const ambiguous = isAmbiguousInteger && firstSignificant !== -1;

    for (let index = 0; index < value.length; index++) {
      const char = value[index];
      let kind = 'syntax';
      let explanation = 'Formatting character; it is not a significant digit.';

      if (exponentIndex !== -1 && index > exponentIndex) {
        if (/\d/.test(char)) {
          kind = 'exponent';
          explanation = 'Exponent digit sets the scale; it is not part of the significant figures.';
        } else {
          explanation = 'Exponent sign is notation; it is not a significant digit.';
        }
      } else if (/\d/.test(char)) {
        const isLeading = firstSignificant === -1 || coefficientDigitIndex < firstSignificant;
        const isTrailing = coefficientDigitIndex > lastNonZero;

        if (isLeading) {
          kind = 'leading-zero';
          explanation = 'Leading zero is a placeholder and is not significant.';
        } else if (isAmbiguousInteger && isTrailing) {
          kind = 'ambiguous-trailing-zero';
          explanation = 'Trailing zero in a whole number is ambiguous without explicit notation.';
        } else {
          kind = 'significant';
          explanation = char === '0'
            ? (isTrailing
              ? (exponentIndex !== -1
                ? 'Trailing zero in the scientific-notation coefficient is significant.'
                : 'Trailing zeros after a decimal point are significant.')
              : 'A zero between significant digits is significant.')
            : 'Non-zero digits are significant.';
          significantCount++;
        }
        coefficientDigitIndex++;
      }

      tokens.push({ char, index: leadingWhitespace + index, kind, explanation });
    }

    if (firstSignificant === -1) {
      const zero = tokens.find(token => token.kind === 'leading-zero');
      if (zero) {
        zero.kind = 'significant';
        zero.explanation = 'A zero value is represented by one significant zero.';
        significantCount = 1;
      }
    }

    return {
      raw: source,
      ambiguous,
      significantCount: ambiguous ? null : significantCount,
      tokens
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

  function decimalFraction(raw) {
    const parsed = parseDecimal(normalizeNumeric(raw));
    const unsigned = parsed.mantissa.replace(/^[+-]/, '');
    const [whole = '', fraction = ''] = unsigned.split('.');
    const digits = (whole + fraction).replace(/^0+(?=\\d)/, '') || '0';
    let numerator = BigInt(digits);
    if (parsed.mantissa.startsWith('-')) numerator = -numerator;
    const scale = fraction.length - parsed.exponent;
    // Keep BigInt allocation bounded even for hostile scientific exponents.
    if (Math.abs(scale) > 10000) {
      throw new Error('The exponent is outside the supported exact-division range.');
    }
    let denominator = 1n;
    if (scale > 0) denominator = 10n ** BigInt(scale);
    else if (scale < 0) numerator *= 10n ** BigInt(-scale);
    return { numerator, denominator };
  }

  function gcdBigInt(a, b) {
    let left = a < 0n ? -a : a;
    let right = b < 0n ? -b : b;
    while (right !== 0n) {
      const remainder = left % right;
      left = right;
      right = remainder;
    }
    return left;
  }

  function divisionTerminates(aRaw, bRaw) {
    const a = decimalFraction(aRaw);
    const b = decimalFraction(bRaw);
    if (b.numerator === 0n) return false;
    let numerator = a.numerator * b.denominator;
    let denominator = a.denominator * b.numerator;
    if (denominator < 0n) {
      numerator = -numerator;
      denominator = -denominator;
    }
    const divisor = gcdBigInt(numerator, denominator);
    denominator /= divisor;
    while (denominator % 2n === 0n) denominator /= 2n;
    while (denominator % 5n === 0n) denominator /= 5n;
    return denominator === 1n;
  }

  function calculationExplanation(kind, rule, steps, extras) {
    return { kind, rule, steps, ...(extras || {}) };
  }

  function calculate(mode, inputs) {
    const values = inputs || {};
    try {
      if (mode === 'count') {
        const raw = String(values.number || '');
        const normalized = normalizeNumeric(raw);
        const analysis = analyzeDigits(raw);
        if (analysis.ambiguous) throw new Error(AMBIGUOUS_INTEGER_MESSAGE);
        const count = significantCount(normalized);
        return {
          ok: true, value: String(count), subtitle: 'significant figures',
          fullPrecision: normalized, count: String(count),
          explanation: calculationExplanation('count', 'Count significant digits from the first non-zero digit.', [
            'Read the original input one character at a time.',
            'Exclude leading zeros because they only locate the decimal point.',
            'Count non-zero digits, zeros between significant digits, and trailing decimal zeros.',
            'Total: ' + count + ' significant figures.'
          ], { rawInput: raw, significantCount: count })
        };
      }
      if (mode === 'round') {
        const raw = String(values.number || '');
        const normalized = normalizeNumeric(raw);
        const count = Number(values.target);
        if (!normalized) throw new Error('Enter a number.');
        const parsed = assertUnambiguous(normalized);
        const output = roundToSig(normalized, count);
        const digits = normalized.split(/[eE]/)[0].replace(/^[+-]/, '').replace(/[.,]/g, '');
        const firstNonZero = digits.search(/[1-9]/);
        const significantDigits = firstNonZero === -1 ? '0' : digits.slice(firstNonZero);
        const keptDigit = significantDigits.charAt(count - 1);
        const nextDigit = significantDigits.charAt(count);
        const roundingStep = nextDigit
          ? 'The next digit is ' + nextDigit + '; ' + (nextDigit >= '5' ? 'HALF_UP rounds the last kept digit up.' : 'the next digit is below 5, so the last kept digit stays unchanged.')
          : 'No next digit is present, so no further rounding is required.';
        return {
          ok: true, value: output, subtitle: count + ' significant figures',
          fullPrecision: parsed.decimal.toString(), count: String(count),
          explanation: calculationExplanation('round', 'Round to the requested number of significant figures using HALF_UP.', [
            'Start at the first non-zero digit in ' + raw + '.',
            'Keep ' + count + ' significant digit' + (count === 1 ? '' : 's') + (keptDigit ? '; the last kept digit is ' + keptDigit + '.' : '.'),
            roundingStep,
            'Reported result: ' + output + '.'
          ], { rawInput: raw, significantCount: count, rounding: 'HALF_UP' })
        };
      }

      const allowed = mode === 'add' ? ['+', '-'] : mode === 'multiply' ? ['*', '/'] : [];
      if (!allowed.length) throw new Error('Choose a supported calculation mode.');
      const expression = parseExpression(values.expression || '', allowed);
      const aParsed = assertUnambiguous(expression.a);
      const bParsed = assertUnambiguous(expression.b);
      const aCount = significantCount(expression.a);
      const bCount = significantCount(expression.b);
      if (aCount > MAX_ARITHMETIC_INPUT_SIGFIGS || bCount > MAX_ARITHMETIC_INPUT_SIGFIGS) {
        throw new Error('Arithmetic supports up to 100 significant figures per operand. Use Count or Round mode for longer inputs.');
      }
      const a = aParsed.decimal;
      const b = bParsed.decimal;
      let result;
      if (expression.op === '+') result = a.plus(b);
      else if (expression.op === '-') result = a.minus(b);
      else if (expression.op === '*') result = a.times(b);
      else {
        if (b.isZero()) throw new Error('Division by zero is not allowed.');
        // decimal.js represents a value as a coefficient plus a base-10 exponent.
        // Its ratio is still valid for positive and negative exponents; avoid
        // constructing scale factors with unsigned powers or Number conversion.
        result = a.dividedBy(b);
      }
      if (!result.isFinite()) throw new Error('The result is outside the supported numeric range.');

      if (mode === 'add') {
        const aPosition = decimalPlacePosition(expression.a);
        const bPosition = decimalPlacePosition(expression.b);
        const position = Math.min(aPosition, bPosition);
        const limitingOperand = aPosition <= bPosition ? expression.a : expression.b;
        const rounded = formatAtPosition(result, position);
        const subtitle = position < 0
          ? 'rounded to nearest ' + new D(10).pow(-position).toString()
          : position === 0 ? 'rounded to the nearest whole number'
            : 'rounded to ' + position + ' decimal place' + (position === 1 ? '' : 's');
        const placeText = position < 0 ? 'the nearest ' + new D(10).pow(-position).toString()
          : position === 0 ? 'the nearest whole number'
            : position + ' decimal place' + (position === 1 ? '' : 's');
        return {
          ok: true, value: rounded.text, subtitle, fullPrecision: result.toString(), count: String(rounded.significant),
          explanation: calculationExplanation('add-subtract', 'Addition and subtraction use the least precise decimal place.', [
            'Calculate the exact decimal result: ' + result.toString() + '.',
            'Compare operand precision: ' + expression.a + ' and ' + expression.b + '.',
            'The limiting operand is ' + limitingOperand + ', which is precise to ' + placeText + '.',
            'Round the raw result to ' + placeText + ' using HALF_UP.',
            'Reported result: ' + rounded.text + '.'
          ], {
            rawResult: result.toString(),
            operands: [
              { raw: expression.a, decimalPlaces: aPosition },
              { raw: expression.b, decimalPlaces: bPosition }
            ],
            limitingPrecision: placeText,
            rounding: 'HALF_UP'
          })
        };
      }

      const count = Math.min(aCount, bCount);
      const isRepeatingOrRoundedDivision = expression.op === '/' && !divisionTerminates(expression.a, expression.b);
      const fullPrecision = expression.op === '/' && isRepeatingOrRoundedDivision
        ? result.toPrecision(DIVISION_PRECISION, HALF_UP)
        : result.toString();
      const output = formatForSig(result, count);
      const limitingOperand = aCount <= bCount ? expression.a : expression.b;
      const divisionNote = expression.op === '/' && isRepeatingOrRoundedDivision
        ? 'The decimal repeats; the raw result is shown to the calculator limit of ' + DIVISION_PRECISION + ' significant digits.'
        : expression.op === '/' ? 'The division terminates exactly as a decimal.'
          : 'The exact decimal product is used before rounding.';
      return {
        ok: true,
        value: output,
        subtitle: count + ' significant figures',
        fullPrecision,
        ...(expression.op === '/' ? { fullPrecisionLabel: isRepeatingOrRoundedDivision ? 'Calculator precision (' + DIVISION_PRECISION + ' significant digits)' : 'Exact decimal result' } : {}),
        count: String(count),
        explanation: calculationExplanation('multiply-divide', 'Multiplication and division use the fewest significant figures in the operands.', [
          'Count the significant figures in each operand: ' + expression.a + ' has ' + aCount + ' and ' + expression.b + ' has ' + bCount + '.',
          'The limiting operand is ' + limitingOperand + ' with ' + count + ' significant figure' + (count === 1 ? '' : 's') + '.',
          'Raw result: ' + fullPrecision + (isRepeatingOrRoundedDivision ? ' (40-significant-digit calculator precision).' : '.'),
          divisionNote,
          'Round to ' + count + ' significant figures using HALF_UP.',
          'Reported result: ' + output + '.'
        ], {
          rawResult: fullPrecision,
          operands: [
            { raw: expression.a, significantCount: aCount },
            { raw: expression.b, significantCount: bCount }
          ],
          limitingPrecision: String(count) + ' significant figures',
          rounding: 'HALF_UP',
          ...(expression.op === '/' ? { divisionNote } : {})
        })
      };
    } catch (error) {
      return { ok: false, error: error && error.message ? error.message : 'Unable to calculate this value.' };
    }
  }
  // Analyse each non-empty source line independently. Blank lines are retained as
  // explicit skipped rows so output line numbers always match the user's input.
  function analyzeBatch(text, target) {
    const source = String(text == null ? '' : text);
    const targetCount = target == null || String(target).trim() === '' ? null : Number(target);
    if (targetCount !== null && (!Number.isInteger(targetCount) || targetCount < 1 || targetCount > 100)) {
      throw new Error('Choose a rounding precision from 1 to 100 significant figures.');
    }
    const lines = source.replace(/\r\n?/g, '\n').split('\n');
    const rows = lines.map((raw, index) => {
      const lineNumber = index + 1;
      if (!raw.trim()) {
        return { lineNumber, raw, status: 'blank', count: null, rounded: null, error: null };
      }
      try {
        const normalized = normalizeNumeric(raw);
        const analysis = analyzeDigits(raw);
        if (analysis.ambiguous) throw new Error(AMBIGUOUS_INTEGER_MESSAGE);
        const count = significantCount(normalized);
        const rounded = targetCount === null ? null : roundToSig(normalized, targetCount);
        return { lineNumber, raw, status: 'valid', count, rounded, error: null };
      } catch (error) {
        return { lineNumber, raw, status: 'invalid', count: null, rounded: null,
          error: error && error.message ? error.message : 'Unable to analyse this value.' };
      }
    });
    const valid = rows.filter(row => row.status === 'valid');
    const invalid = rows.filter(row => row.status === 'invalid');
    const blankCount = rows.filter(row => row.status === 'blank').length;
    const minimum = valid.length ? Math.min(...valid.map(row => row.count)) : null;
    const limitingRows = minimum === null ? [] : valid.filter(row => row.count === minimum);
    return {
      ok: true,
      rows,
      summary: {
        totalLines: rows.length,
        validCount: valid.length,
        invalidCount: invalid.length,
        blankCount,
        leastPrecisionCount: minimum,
        leastPreciseLineNumbers: limitingRows.map(row => row.lineNumber)
      },
      rounding: targetCount === null ? null : { significantFigures: targetCount, mode: 'HALF_UP' }
    };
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
    calculate,
    analyzeBatch
  });
});
