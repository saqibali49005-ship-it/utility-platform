(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ZemToolsSignificantFiguresExpression = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
'use strict';

const LIMITS = Object.freeze({ maxChars: 256, maxNodes: 64, maxDepth: 16, maxTokenChars: 64, maxExponent: 1000, maxOperands: 32 });
const NUMBER_RE = /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;

function tokenize(source) {
  if (typeof source !== 'string') throw new TypeError('Expression must be text.');
  if (source.length > LIMITS.maxChars) throw new Error('Expression is too long (maximum 256 characters).');
  // These glyphs occupy one UTF-16 code unit each, so source offsets remain stable.
  source = source.replace(/[×÷−]/g, symbol => symbol === '×' ? '*' : symbol === '÷' ? '/' : '-');
  const tokens = [];
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    if (/\s/.test(ch)) { i += 1; continue; }
    if (/[a-z]/i.test(ch)) {
      const start = i;
      while (i < source.length && /[a-z]/i.test(source[i])) i += 1;
      const name = source.slice(start, i).toLowerCase();
      if (!['log', 'ln', 'antilog', 'exp', 'exact'].includes(name)) throw new Error('Unsupported function. Use log(x), ln(x), antilog(x), exp(x) or exact(x).');
      tokens.push({ type: 'function', value: name, start, end: i }); continue;
    }
    if ('+-*/()^'.includes(ch)) {
      tokens.push({ type: ch === '(' || ch === ')' ? 'paren' : 'operator', value: ch, start: i, end: i + 1 });
      i += 1; continue;
    }
    if (/[0-9.]/.test(ch)) {
      const start = i;
      let sawDot = ch === '.';
      if (sawDot) i += 1;
      while (i < source.length && /[0-9]/.test(source[i])) i += 1;
      if (!sawDot && source[i] === '.') { sawDot = true; i += 1; while (i < source.length && /[0-9]/.test(source[i])) i += 1; }
      if (source[i] === 'e' || source[i] === 'E') {
        i += 1;
        if (source[i] === '+' || source[i] === '-') i += 1;
        const expStart = i;
        while (i < source.length && /[0-9]/.test(source[i])) i += 1;
        if (expStart === i) throw new Error('Scientific notation needs exponent digits.');
      }
      const lexeme = source.slice(start, i);
      if (!NUMBER_RE.test(lexeme)) throw new Error('Enter a valid decimal number.');
      if (lexeme.length > LIMITS.maxTokenChars) throw new Error('A numeric token is too long (maximum 64 characters).');
      const exp = /[eE]([+-]?\d+)$/.exec(lexeme);
      if (exp && Math.abs(Number(exp[1])) > LIMITS.maxExponent) throw new Error('Exponent magnitude cannot exceed 1000.');
      tokens.push({ type: 'number', value: lexeme, start, end: i }); continue;
    }
    throw new Error('Unsupported character or syntax in expression.');
  }
  tokens.push({ type: 'eof', value: '', start: source.length, end: source.length });
  return tokens;
}

function measureDepth(node) {
  if (node.type === 'number') return 1;
  if (node.type === 'group') return 1 + measureDepth(node.expression);
  if (node.type === 'unary') return 1 + measureDepth(node.argument);
  if (node.type === 'binary') return 1 + Math.max(measureDepth(node.left), measureDepth(node.right));
  if (node.type === 'function') return 1 + measureDepth(node.argument);
  return 0;
}

function parseExpressionToSafeAst(source) {
  const tokens = tokenize(source); let cursor = 0; let nodes = 0; let operands = 0;
  const peek = () => tokens[cursor]; const consume = () => tokens[cursor++];
  function make(node, depth) {
    nodes += 1;
    if (nodes > LIMITS.maxNodes) throw new Error('Expression has too many syntax nodes (maximum 64).');
    if (depth > LIMITS.maxDepth) throw new Error('Expression is nested too deeply (maximum depth 16).');
    return Object.freeze(node);
  }
  function isSingleNumericLiteral(node) {
    if (node.type === 'number') return true;
    if (node.type === 'group') return isSingleNumericLiteral(node.expression);
    if (node.type === 'unary') return isSingleNumericLiteral(node.argument);
    return false;
  }
  function primary(depth) {
    const token = peek();
    if (token.type === 'number') {
      consume(); operands += 1;
      if (operands > LIMITS.maxOperands) throw new Error('Expression has too many operands (maximum 32).');
      return make({ type: 'number', lexeme: token.value, start: token.start, end: token.end }, depth);
    }
    if (token.type === 'function') {
      consume();
      if (peek().type !== 'paren' || peek().value !== '(') throw new Error('Function '+token.value+' needs parentheses.');
      consume();
      const argument = additive(depth + 1);
      if (peek().type !== 'paren' || peek().value !== ')') throw new Error('Missing closing parenthesis for '+token.value+'.');
      if (token.value === 'exact' && !isSingleNumericLiteral(argument)) {
        throw new Error('exact() accepts one numeric literal only; wrap a counted or defined value, not an expression.');
      }
      consume();
      return make({ type: 'function', name: token.value, argument, start: token.start, end: tokens[cursor - 1].end }, depth);
    }
    if (token.type === 'paren' && token.value === '(') {
      consume(); const expression = additive(depth + 1);
      if (peek().type !== 'paren' || peek().value !== ')') throw new Error('Missing closing parenthesis.');
      consume(); return make({ type: 'group', expression }, depth);
    }
    throw new Error('Expected a number or opening parenthesis.');
  }
  function power(depth) {
    let left = primary(depth + 1);
    if (peek().type === 'operator' && peek().value === '^') {
      consume();
      const right = unary(depth + 1);
      left = make({ type: 'binary', operator: '^', left, right }, depth);
    }
    return left;
  }
  function unary(depth) {
    const token = peek();
    if (token.type === 'operator' && (token.value === '+' || token.value === '-')) {
      consume(); return make({ type: 'unary', operator: token.value, argument: unary(depth + 1) }, depth);
    }
    return power(depth);
  }
  function multiplicative(depth) {
    let left = unary(depth + 1);
    while (peek().type === 'operator' && (peek().value === '*' || peek().value === '/')) {
      const operator = consume().value; const right = unary(depth + 1);
      left = make({ type: 'binary', operator, left, right }, depth);
    }
    return left;
  }
  function additive(depth) {
    let left = multiplicative(depth + 1);
    while (peek().type === 'operator' && (peek().value === '+' || peek().value === '-')) {
      const operator = consume().value; const right = multiplicative(depth + 1);
      left = make({ type: 'binary', operator, left, right }, depth);
    }
    return left;
  }
  const ast = additive(0);
  if (peek().type !== 'eof') throw new Error('Unexpected token or unsupported syntax.');
  return Object.freeze({ type: 'expression', ast, stats: Object.freeze({ nodes, operands, depth: measureDepth(ast) }) });
}

function extractNumericOperands(source) {
  const parsed = parseExpressionToSafeAst(source);
  const operands = [];
  function visit(node, exactValue = false) {
    if (node.type === 'number') {
      operands.push({ lexeme: node.lexeme, start: node.start, end: node.end, exact: exactValue });
      return;
    }
    if (node.type === 'group') visit(node.expression, exactValue);
    else if (node.type === 'unary') visit(node.argument, exactValue);
    else if (node.type === 'function') visit(node.argument, exactValue || node.name === 'exact');
    else if (node.type === 'binary') {
      visit(node.left, exactValue);
      visit(node.right, exactValue);
    }
  }
  visit(parsed.ast);
  operands.sort((a, b) => a.start - b.start);
  return Object.freeze(operands.map(item => Object.freeze(item)));
}

function evaluateSafeAst(parsed, DecimalCtor) {
  if (!DecimalCtor || typeof DecimalCtor !== 'function') throw new TypeError('A Decimal constructor is required.');
  const D = typeof DecimalCtor.clone === 'function' ? DecimalCtor.clone({ precision: 210, rounding: DecimalCtor.ROUND_HALF_UP }) : DecimalCtor;
  const trace = [];
  function visit(node) {
    if (node.type === 'number') {
      const value = new D(node.lexeme);
      if (!value.isFinite()) throw new Error('Numeric literal is outside the supported range.');
      return value;
    }
    if (node.type === 'group') return visit(node.expression);
    if (node.type === 'function') {
      const argument = visit(node.argument);
      if (node.name === 'exact') return argument;
      if (node.name === 'log' || node.name === 'ln') {
        if (argument.isZero() || argument.isNegative()) throw new Error(node.name+' requires a positive input.');
        return node.name === 'log' ? argument.log() : argument.ln();
      }
      if (argument.abs().comparedTo(1000) > 0) throw new Error(node.name+' exponent magnitude cannot exceed 1000.');
      const value = node.name === 'antilog' ? new D(10).pow(argument) : argument.exp();
      if (!value.isFinite()) throw new Error(node.name+' result is outside the supported finite real range.');
      return value;
    }
    if (node.type === 'unary') {
      const value = visit(node.argument);
      return node.operator === '-' ? value.negated() : value;
    }
    if (node.type === 'binary') {
      const left = visit(node.left); const right = visit(node.right); let value;
      if (node.operator === '+') value = left.plus(right);
      else if (node.operator === '-') value = left.minus(right);
      else if (node.operator === '*') value = left.times(right);
      else if (node.operator === '/') {
        if (right.isZero()) throw new Error('Cannot divide by zero.');
        value = left.div(right);
      } else if (node.operator === '^') {
        if (right.abs().comparedTo(1000) > 0) throw new Error('Power exponent magnitude cannot exceed 1000.');
        if (left.isZero() && right.isZero()) throw new Error('Zero raised to the zero power is undefined.');
        if (left.isZero() && right.isNegative()) throw new Error('Zero cannot be raised to a negative power.');
        if (left.isNegative() && !right.isInteger()) throw new Error('A negative base requires an integer exponent for a real-valued result.');
        value = left.pow(right);
        if (!value.isFinite()) throw new Error('Power result is outside the supported finite real range.');
      } else throw new Error('Unsupported operator.');
      trace.push({ operator: node.operator, left: left.toString(), right: right.toString(), result: value.toString() });
      return value;
    }
    throw new Error('Unsupported internal syntax node.');
  }
  const raw = visit(parsed.ast);
  return Object.freeze({ rawValue: raw.toString(), trace: Object.freeze(trace.map(Object.freeze)), precisionStatus: 'unresolved', reportedValue: null, note: 'Raw arithmetic only. Significant-figure reporting for mixed expressions is not enabled.' });
}

function inputPrecisionDescriptor(lexeme) {
  const parts = lexeme.toLowerCase().split('e');
  const mantissa = parts[0];
  const exponent = parts.length === 2 ? Number(parts[1]) : 0;
  const unsigned = mantissa.replace(/^[+-]/, '');
  const decimalPoint = unsigned.indexOf('.');
  const fractionDigits = decimalPoint < 0 ? 0 : unsigned.length - decimalPoint - 1;
  const digits = unsigned.replace('.', '');
  const hasExponent = parts.length === 2;
  const hasDecimalPoint = decimalPoint >= 0;
  const nonLeadingDigits = digits.replace(/^0+/, '');
  const significantDigits = nonLeadingDigits.length || 1;
  const ambiguousIntegerTrailingZeros = !hasDecimalPoint && !hasExponent && /^[0-9]+0+$/.test(unsigned);
  return Object.freeze({
    kind: ambiguousIntegerTrailingZeros ? 'ambiguous-measured-literal' : 'measured-literal',
    lexeme,
    significantDigits: ambiguousIntegerTrailingZeros ? null : significantDigits,
    decimalPlaces: fractionDigits - exponent,
    exact: false,
    uncertaintyModel: 'classroom-place-rule'
  });
}

function classifyCancellation(raw, decimalPlaces, Decimal) {
  if (raw.isZero()) return 'exact-zero-central-value';
  const placeLimit = decimalPlaces >= 0
    ? new Decimal(1).div(new Decimal(10).pow(decimalPlaces))
    : new Decimal(10).pow(-decimalPlaces);
  // Detect loss of leading significant digits in subtraction at the
  // precision position inherited from the least precise decimal-place input.
  // For the current conservative classroom gate, equality to the quantum
  // (e.g. 100.0 - 99.9 = 0.1 at tenths) is not considered safely reportable.
  const comparison = raw.abs().comparedTo(placeLimit);
  return comparison <= 0 ? 'cancellation-sensitive' : 'ordinary';
}

function decimalPlacesForAddition(value, descriptor) {
  if (descriptor.kind === 'unbounded-precision-bound' || descriptor.exact === true) return Infinity;
  if (Number.isInteger(descriptor.decimalPlaces)) return descriptor.decimalPlaces;
  // Convert an inherited significant-figure bound into a decimal-place
  // reporting quantum from the unrounded intermediate magnitude.
  if (descriptor.kind === 'significant-figure-bound'
    && Number.isInteger(descriptor.significantDigits)
    && !value.isZero()) {
    return descriptor.significantDigits - 1 - value.e;
  }
  return null;
}

function significantFiguresForMultiplication(value, descriptor) {
  if (descriptor.kind === 'unbounded-precision-bound' || descriptor.exact === true) return Infinity;
  if (Number.isInteger(descriptor.significantDigits) && descriptor.significantDigits > 0) {
    return descriptor.significantDigits;
  }
  // Reverse conversion: a decimal-place bound becomes an effective
  // significant-figure bound at the unrounded intermediate's magnitude.
  // Keep guard digits in value; only the precision descriptor is converted.
  if (descriptor.kind === 'decimal-place-bound'
    && Number.isInteger(descriptor.decimalPlaces)
    && !value.isZero()) {
    const significantDigits = value.e + descriptor.decimalPlaces + 1;
    return Number.isInteger(significantDigits) && significantDigits > 0
      ? significantDigits
      : null;
  }
  return null;
}

function propagatePrecisionAst(node, Decimal) {
  if (node.type === 'number') {
    return { value: new Decimal(node.lexeme), descriptor: inputPrecisionDescriptor(node.lexeme), trace: [], warnings: [] };
  }
  if (node.type === 'group') return propagatePrecisionAst(node.expression, Decimal);
  if (node.type === 'function') {
    const child = propagatePrecisionAst(node.argument, Decimal);
    let value;
    let descriptor;
    if (node.name === 'exact') {
      value = child.value;
      descriptor = { kind: 'unbounded-precision-bound', decimalPlaces: null, significantDigits: null, exact: true, sourceOperands: [child.descriptor], rule: 'explicit-counted-or-defined-value' };
    } else if (node.name === 'log' || node.name === 'ln') {
      if (child.value.isZero() || child.value.isNegative()) throw new Error(node.name+' requires a positive input.');
      const digits = significantFiguresForMultiplication(child.value, child.descriptor);
      value = node.name === 'log' ? child.value.log() : child.value.ln();
      descriptor = digits === Infinity
        ? { kind: 'unbounded-precision-bound', decimalPlaces: null, significantDigits: null, exact: true, sourceOperands: [child.descriptor], rule: 'exact-input-logarithm-at-calculator-precision' }
        : Number.isInteger(digits) && digits > 0
          ? { kind: 'decimal-place-bound', decimalPlaces: digits, significantDigits: null, exact: false, sourceOperands: [child.descriptor], rule: 'logarithmic-mantissa-decimal-places' }
          : { kind: 'ambiguous-precision-bound', decimalPlaces: null, significantDigits: null, exact: false, sourceOperands: [child.descriptor] };
    } else {
      if (child.value.abs().comparedTo(1000) > 0) throw new Error(node.name+' exponent magnitude cannot exceed 1000.');
      const exponentPlaces = decimalPlacesForAddition(child.value, child.descriptor);
      value = node.name === 'antilog' ? new Decimal(10).pow(child.value) : child.value.exp();
      descriptor = exponentPlaces === Infinity
        ? { kind: 'unbounded-precision-bound', decimalPlaces: null, significantDigits: null, exact: true, sourceOperands: [child.descriptor], rule: 'exact-exponent-result-at-calculator-precision' }
        : Number.isInteger(exponentPlaces) && exponentPlaces > 0
          ? { kind: 'significant-figure-bound', significantDigits: exponentPlaces, decimalPlaces: null, exact: false, sourceOperands: [child.descriptor], rule: 'antilogarithm-significant-figures-equal-exponent-decimal-places' }
          : { kind: 'ambiguous-precision-bound', decimalPlaces: null, significantDigits: null, exact: false, sourceOperands: [child.descriptor], rule: 'antilogarithm-requires-positive-exponent-decimal-place-count' };
      if (!value.isFinite()) throw new Error(node.name+' result is outside the supported finite real range.');
    }
    const nodeTrace = { function: node.name, rawValue: value.toString(), precisionKind: descriptor.kind, decimalPlaces: descriptor.decimalPlaces, significantDigits: descriptor.significantDigits, cancellation: descriptor.kind === 'ambiguous-precision-bound' ? 'ambiguous-input-precision' : 'ordinary' };
    const warnings = [...child.warnings];
    if (nodeTrace.cancellation !== 'ordinary') warnings.push(nodeTrace);
    return { value, descriptor, trace: [...child.trace, nodeTrace], warnings };
  }
  if (node.type === 'unary') {
    const child = propagatePrecisionAst(node.argument, Decimal);
    return { value: node.operator === '-' ? child.value.negated() : child.value, descriptor: child.descriptor, trace: child.trace, warnings: child.warnings };
  }
  if (node.type !== 'binary') throw new Error('Unsupported precision-trace node.');
  const left = propagatePrecisionAst(node.left, Decimal);
  const right = propagatePrecisionAst(node.right, Decimal);
  let value;
  if (node.operator === '+') value = left.value.plus(right.value);
  else if (node.operator === '-') value = left.value.minus(right.value);
  else if (node.operator === '*') value = left.value.times(right.value);
  else if (node.operator === '/') {
    if (right.value.isZero()) throw new Error('Cannot divide by zero.');
    value = left.value.div(right.value);
  } else if (node.operator === '^') {
    if (right.value.abs().comparedTo(1000) > 0) throw new Error('Power exponent magnitude cannot exceed 1000.');
    if (left.value.isZero() && right.value.isZero()) throw new Error('Zero raised to the zero power is undefined.');
    if (left.value.isZero() && right.value.isNegative()) throw new Error('Zero cannot be raised to a negative power.');
    if (left.value.isNegative() && !right.value.isInteger()) throw new Error('A negative base requires an integer exponent for a real-valued result.');
    value = left.value.pow(right.value);
    if (!value.isFinite()) throw new Error('Power result is outside the supported finite real range.');
  } else throw new Error('Unsupported precision-trace operator.');

  const ambiguousKinds = ['ambiguous-measured-literal', 'ambiguous-precision-bound'];
  // Under the classroom exponentiation rule, only the base limits reported
  // significant figures. The exponent's written precision is not a result
  // precision bound, though its numeric value still determines the result.
  const inheritedAmbiguous = node.operator === '^'
    ? ambiguousKinds.includes(left.descriptor.kind)
    : ambiguousKinds.includes(left.descriptor.kind) || ambiguousKinds.includes(right.descriptor.kind);
  const powerFigures = significantFiguresForMultiplication(left.value, left.descriptor);
  const additionPlaces = [
    decimalPlacesForAddition(left.value, left.descriptor),
    decimalPlacesForAddition(right.value, right.descriptor)
  ];
  const hasUsableAdditionPlaces = additionPlaces.every(places => Number.isInteger(places) || places === Infinity);
  const multiplicationFigures = [
    significantFiguresForMultiplication(left.value, left.descriptor),
    significantFiguresForMultiplication(right.value, right.descriptor)
  ];
  const hasUsableMultiplicationFigures = multiplicationFigures.every(
    digits => (Number.isInteger(digits) && digits > 0) || digits === Infinity
  );
  const descriptor = inheritedAmbiguous
    ? {
        kind: 'ambiguous-precision-bound',
        decimalPlaces: null,
        significantDigits: null,
        exact: false,
        sourceOperands: [left.descriptor, right.descriptor]
      }
    : node.operator === '+' || node.operator === '-'
      ? hasUsableAdditionPlaces
        ? Math.min(...additionPlaces) === Infinity
          ? { kind: 'unbounded-precision-bound', decimalPlaces: null, significantDigits: null, exact: true, sourceOperands: [left.descriptor, right.descriptor], rule: 'all-additive-inputs-explicitly-exact' }
          : {
              kind: 'decimal-place-bound',
              decimalPlaces: Math.min(...additionPlaces),
              significantDigits: null,
              exact: false,
              sourceOperands: [left.descriptor, right.descriptor]
            }
        : {
            kind: 'mixed-place-and-significant-bound',
            decimalPlaces: null,
            significantDigits: null,
            exact: false,
            sourceOperands: [left.descriptor, right.descriptor]
          }
      : node.operator === '^'
        ? powerFigures === Infinity
          ? { kind: 'unbounded-precision-bound', decimalPlaces: null, significantDigits: null, exact: true, sourceOperands: [left.descriptor, right.descriptor], rule: 'exact-power-base-result-at-calculator-precision' }
          : Number.isInteger(powerFigures) && powerFigures > 0
            ? {
                kind: 'significant-figure-bound',
                significantDigits: powerFigures,
                decimalPlaces: null,
                exact: false,
                sourceOperands: [left.descriptor, right.descriptor],
                rule: 'power-result-uses-base-significant-figures'
              }
            : {
                kind: 'ambiguous-precision-bound',
                decimalPlaces: null,
                significantDigits: null,
                exact: false,
                sourceOperands: [left.descriptor, right.descriptor]
              }
        : hasUsableMultiplicationFigures
          ? Math.min(...multiplicationFigures) === Infinity
            ? { kind: 'unbounded-precision-bound', decimalPlaces: null, significantDigits: null, exact: true, sourceOperands: [left.descriptor, right.descriptor], rule: 'all-multiplicative-inputs-explicitly-exact' }
            : {
                kind: 'significant-figure-bound',
                significantDigits: Math.min(...multiplicationFigures),
                decimalPlaces: null,
                exact: false,
                sourceOperands: [left.descriptor, right.descriptor]
              }
          : {
              kind: 'mixed-place-and-significant-bound',
              decimalPlaces: null,
              significantDigits: null,
              exact: false,
              sourceOperands: [left.descriptor, right.descriptor]
            };
  const cancellation = descriptor.kind === 'ambiguous-precision-bound'
    ? 'ambiguous-input-precision'
    : descriptor.kind === 'decimal-place-bound'
      ? classifyCancellation(value, descriptor.decimalPlaces, Decimal)
      : descriptor.kind === 'unbounded-precision-bound'
        ? 'ordinary'
        : value.isZero() ? 'exact-zero-central-value' : 'ordinary';
  const nodeTrace = {
    operator: node.operator,
    rawValue: value.toString(),
    precisionKind: descriptor.kind,
    decimalPlaces: descriptor.decimalPlaces,
    significantDigits: descriptor.significantDigits,
    cancellation
  };
  const warnings = [...left.warnings, ...right.warnings];
  if (cancellation !== 'ordinary') warnings.push(nodeTrace);
  return {
    value,
    descriptor,
    trace: [...left.trace, ...right.trace, nodeTrace],
    warnings
  };
}



function formatAtDecimalPlace(value, decimalPlaces, roundingMode) {
  if (!Number.isInteger(decimalPlaces)) throw new TypeError('Decimal-place precision must be an integer.');
  let rounded;
  if (decimalPlaces >= 0) {
    rounded = value.toDecimalPlaces(decimalPlaces, roundingMode);
  } else {
    const scale = new value.constructor(10).pow(-decimalPlaces);
    rounded = value.div(scale).toDecimalPlaces(0, roundingMode).times(scale);
  }
  const fixed = decimalPlaces >= 0
    ? rounded.toFixed(decimalPlaces, roundingMode)
    : rounded.toFixed(0);
  // Integer output rounded to the units place or a coarser place can hide
  // the intended last significant place (e.g. 20, 1400, or 1000).
  // Use the rounded value's exponent so carry across a power of ten is handled.
  if (decimalPlaces <= 0 && !rounded.isZero() && rounded.isInteger() && /0$/.test(fixed)) {
    const significantDigits = rounded.e + decimalPlaces + 1;
    if (Number.isInteger(significantDigits) && significantDigits > 0) {
      return rounded.toExponential(significantDigits - 1, roundingMode);
    }
  }
  return fixed;
}


function formatAtSignificantDigits(value, significantDigits, roundingMode) {
  if (!Number.isInteger(significantDigits) || significantDigits < 1 || significantDigits > 100) {
    throw new TypeError('Significant-figure target must be a whole number from 1 to 100.');
  }
  // Zero follows the project's documented all-zero convention; do not invent
  // extra significant zeroes merely because a display target was entered.
  if (value.isZero()) return '0';
  const rounded = value.toSignificantDigits(significantDigits, roundingMode);
  const decimalPlaces = significantDigits - 1 - rounded.e;
  const fixed = decimalPlaces >= 0 && decimalPlaces <= 100
    ? rounded.toFixed(decimalPlaces, roundingMode)
    : null;
  const hasIntegerTrailingZero = decimalPlaces <= 0 && rounded.isInteger() && /0$/.test(rounded.toFixed(0));
  return hasIntegerTrailingZero || fixed === null
    ? rounded.toExponential(significantDigits - 1, roundingMode)
    : fixed;
}

function inspectClassroomPrecision(source, DecimalCtor) {
  const parsed = parseExpressionToSafeAst(source);
  const D = typeof DecimalCtor.clone === 'function'
    ? DecimalCtor.clone({ precision: 210, rounding: DecimalCtor.ROUND_HALF_UP })
    : DecimalCtor;
  const evaluated = propagatePrecisionAst(parsed.ast, D);
  return Object.freeze({
    rawValue: evaluated.value.toString(),
    descriptor: evaluated.descriptor,
    trace: Object.freeze(evaluated.trace.map(item => Object.freeze(item))),
    warnings: Object.freeze(evaluated.warnings)
  });
}

function calculateWithClassroomPrecision(source, DecimalCtor, targetSignificantDigits) {
  let requestedTargetSignificantDigits = null;
  if (targetSignificantDigits !== undefined && targetSignificantDigits !== null && targetSignificantDigits !== '') {
    const parsedTarget = Number(targetSignificantDigits);
    if (!Number.isInteger(parsedTarget) || parsedTarget < 1 || parsedTarget > 100) {
      throw new RangeError('Optional result target must be a whole number from 1 to 100 significant figures.');
    }
    requestedTargetSignificantDigits = parsedTarget;
  }
  const parsed = parseExpressionToSafeAst(source);
  const D = typeof DecimalCtor.clone === 'function'
    ? DecimalCtor.clone({ precision: 210, rounding: DecimalCtor.ROUND_HALF_UP })
    : DecimalCtor;
  const evaluated = propagatePrecisionAst(parsed.ast, D);
  const descriptor = evaluated.descriptor;
  const raw = evaluated.value;
  const cancellationWarnings = evaluated.warnings;
  const traceHasMixedBound = evaluated.trace.some(item => item.precisionKind === 'mixed-place-and-significant-bound');
  const hasUnresolvedMixedBound = traceHasMixedBound
    || descriptor.kind === 'mixed-place-and-significant-bound'
    || descriptor.kind === 'ambiguous-precision-bound';
  // Cancellation is a caution, not a substitute for a supplied uncertainty
  // model. Keep the classroom decimal-place result reportable and surface the
  // warning separately; ambiguous or unresolved precision bounds still block.
  const outcome = hasUnresolvedMixedBound
    ? 'review-required'
    : descriptor.kind === 'unbounded-precision-bound'
      ? 'unbounded-precision-result'
      : descriptor.kind === 'decimal-place-bound'
        ? 'place-bound-only'
        : 'reportable-classroom-bound';
  let reportedValue = null;
  let reportRule = 'No final sig-fig output: descriptor is not safely convertible to a final significant-figure count.';
  if (outcome === 'unbounded-precision-result') {
    reportedValue = raw.toSignificantDigits(40, D.ROUND_HALF_UP).toString();
    reportRule = 'No measured input limits this result; the displayed value is provided to 40 significant digits from 210-digit internal working precision.';
  } else if (outcome === 'reportable-classroom-bound' && descriptor.significantDigits > 0) {
    const rounded = raw.toSignificantDigits(descriptor.significantDigits, D.ROUND_HALF_UP);
    const decimalPlaces = descriptor.significantDigits - 1 - rounded.e;
    const fixed = decimalPlaces >= 0 && decimalPlaces <= 100
      ? rounded.toFixed(decimalPlaces, D.ROUND_HALF_UP)
      : null;
    const hasIntegerTrailingZero = decimalPlaces <= 0 && rounded.isInteger() && /0$/.test(rounded.toFixed(0));
    // Preserve requested trailing zeroes (e.g. 8.00 at 3 SF), but use
    // scientific notation when ordinary integer notation would hide scale.
    reportedValue = hasIntegerTrailingZero || fixed === null
      ? rounded.toExponential(descriptor.significantDigits - 1, D.ROUND_HALF_UP)
      : fixed;
    reportRule = 'Final answer rounded to the propagated minimum significant-figure bound using HALF_UP; trailing zeroes are preserved and scientific notation makes coarse integer precision explicit.';
  } else if (outcome === 'place-bound-only') {
    reportedValue = formatAtDecimalPlace(raw, descriptor.decimalPlaces, D.ROUND_HALF_UP);
    reportRule = 'Final answer rounded to the propagated decimal place using HALF_UP.';
  }

  // Convert the propagated classroom bound to its maximum reportable
  // significant-figure count. The optional user target may reduce that bound,
  // but can never make the result more precise than the measurements allow.
  let maximumSignificantDigits = null;
  if (outcome === 'reportable-classroom-bound' && Number.isInteger(descriptor.significantDigits)) {
    maximumSignificantDigits = descriptor.significantDigits;
  } else if (outcome === 'place-bound-only') {
    const roundedAtPlaceBound = new D(formatAtDecimalPlace(raw, descriptor.decimalPlaces, D.ROUND_HALF_UP));
    maximumSignificantDigits = roundedAtPlaceBound.isZero()
      ? 1
      : Math.max(1, roundedAtPlaceBound.e + descriptor.decimalPlaces + 1);
  }

  let effectiveSignificantDigits = maximumSignificantDigits === null ? 40 : maximumSignificantDigits;
  if (requestedTargetSignificantDigits !== null && outcome !== 'review-required') {
    if (raw.isZero()) {
      effectiveSignificantDigits = 1;
      reportRule += ' The result is zero; its existing zero convention is retained rather than adding significant zeroes.';
    } else {
      effectiveSignificantDigits = maximumSignificantDigits === null
        ? requestedTargetSignificantDigits
        : Math.min(requestedTargetSignificantDigits, maximumSignificantDigits);
      if (maximumSignificantDigits === null || requestedTargetSignificantDigits < maximumSignificantDigits) {
        reportedValue = formatAtSignificantDigits(raw, effectiveSignificantDigits, D.ROUND_HALF_UP);
        reportRule = maximumSignificantDigits === null
          ? 'No measured input limits this result; it is rounded to the user-selected maximum of ' + requestedTargetSignificantDigits + ' significant figures using HALF_UP.'
          : 'Final answer rounded to ' + effectiveSignificantDigits + ' significant figures using HALF_UP. The user-selected maximum reduces the propagated limit of ' + maximumSignificantDigits + ' significant figures; it does not add precision.';
      } else {
        reportRule += ' The requested maximum of ' + requestedTargetSignificantDigits + ' significant figures does not increase precision; the propagated limit remains ' + maximumSignificantDigits + '.';
      }
    }
  }

  return Object.freeze({
    requestedTargetSignificantDigits,
    maximumSignificantDigits,
    effectiveSignificantDigits,
    rawValue: raw.toString(),
    precisionStatus: outcome,
    descriptor: Object.freeze(descriptor),
    trace: Object.freeze(evaluated.trace.map(item => Object.freeze(item))),
    cancellationWarnings: Object.freeze(cancellationWarnings),
    reportedValue,
    reportRule,
    note: 'Classroom significant-figure convention only. Decimal-place bounds are not formal uncertainty estimates. Values explicitly wrapped in exact(x) are treated as counted or defined and do not limit precision; unbounded results are displayed to 40 significant digits from 210-digit internal working precision.'
  });
}

function calculateRawExpression(source, DecimalCtor) {
  const parsed = parseExpressionToSafeAst(source);
  return Object.freeze({ ...evaluateSafeAst(parsed, DecimalCtor), stats: parsed.stats, ast: parsed.ast });
}

return Object.freeze({ LIMITS, tokenize, parseExpressionToSafeAst, extractNumericOperands, evaluateSafeAst, calculateRawExpression, inputPrecisionDescriptor, propagatePrecisionAst, calculateWithClassroomPrecision, inspectClassroomPrecision });
});
