import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Decimal = require('../vendor/decimal-10.6.0.js');
const HighPrecisionDecimal = Decimal.clone({ precision: 210, rounding: Decimal.ROUND_HALF_UP });
const parser = require('../significant-figures-expression-engine.js');

for (const [expression, expected] of [
  ['12.13 + 1.72 * 3.4', '17.978'],
  ['(12.13 + 1.72) * 3.4', '47.09'],
  ['-(1.25 + 2.75) / 2', '-2'],
  ['1 / 8', '0.125'],
  ['1.234 + 2.1', '3.334'],
  ['(8.12 / 2.0 - 6.5) * (2.920 + 1.11)', '-9.8332'],
  ['1.2e3 + 1.20e3', '2400']
]) assert.equal(parser.calculateRawExpression(expression, Decimal).rawValue, expected, expression);

const parsed = parser.parseExpressionToSafeAst('1.20 + 1.200 + 1.2e3 + 1.20E+3');
const lexemes = [];
const walk = n => {
  if (n.type === 'number') lexemes.push(n.lexeme);
  else if (n.type === 'group') walk(n.expression);
  else if (n.type === 'unary') walk(n.argument);
  else if (n.type === 'binary') { walk(n.left); walk(n.right); }
};
walk(parsed.ast);
assert.deepEqual(lexemes, ['1.20', '1.200', '1.2e3', '1.20E+3']);

assert.equal(parser.calculateRawExpression('1 / 69', Decimal).precisionStatus, 'unresolved');
assert.equal(parser.calculateRawExpression('1 / 69', Decimal).reportedValue, null);
assert.throws(() => parser.calculateRawExpression('1 / 0', Decimal), /zero/i);
for (const bad of ['x + 1','sqrt(4)','2^','^2','2^^3','2(3)','2 + 3; 4 + 5','[1, 2]','a.b','2 < 3','2 = 3','"2" + "3"','NaN + 1','Infinity + 1','1..2']) {
  assert.throws(() => parser.calculateRawExpression(bad, Decimal), undefined, bad);
}
assert.throws(() => parser.parseExpressionToSafeAst('1'.repeat(257)), /too long/i);
assert.throws(() => parser.parseExpressionToSafeAst('1'.repeat(65) + ' + 1'), /token is too long/i);
assert.throws(() => parser.parseExpressionToSafeAst('1e1001 + 1'), /exponent magnitude/i);
assert.throws(() => parser.parseExpressionToSafeAst(Array(34).fill('1').join('+')), /too many operands/i);
assert.throws(() => parser.parseExpressionToSafeAst('('.repeat(17) + '1' + ')'.repeat(17)), /deeply/i);
assert.equal(parser.calculateRawExpression('log(100.0)', Decimal).rawValue, '2');
assert.equal(parser.calculateRawExpression('log(2.00)', Decimal).rawValue, new HighPrecisionDecimal(2).log().toString());
assert.equal(parser.calculateRawExpression('ln(5.00)', Decimal).rawValue, new HighPrecisionDecimal(5).ln().toString());
assert.equal(parser.calculateWithClassroomPrecision('log(2.00)', Decimal).reportedValue, '0.301');
assert.equal(parser.calculateWithClassroomPrecision('ln(5.00)', Decimal).reportedValue, '1.609');
assert.equal(parser.calculateWithClassroomPrecision('log(1.00)', Decimal).reportedValue, '0.000');
assert.equal(parser.calculateWithClassroomPrecision('log(100)', Decimal).precisionStatus, 'review-required');
assert.equal(parser.calculateWithClassroomPrecision('log(100)', Decimal).reportedValue, null);
assert.equal(parser.calculateWithClassroomPrecision('log(1.20 * 1.20)', Decimal).reportedValue, '0.158');
assert.throws(() => parser.calculateRawExpression('log(0)', Decimal), /positive input/i);
assert.throws(() => parser.calculateRawExpression('ln(-1.00)', Decimal), /positive input/i);
assert.throws(() => parser.calculateRawExpression('log(-10)', Decimal), /positive input/i);
assert.throws(() => parser.calculateRawExpression('sqrt(4)', Decimal), /unsupported function/i);
assert.throws(() => parser.calculateRawExpression('log 100', Decimal), /needs parentheses/i);
assert.throws(() => parser.calculateRawExpression('log(1, 2)', Decimal), /unsupported character/i);
assert.equal(parser.calculateRawExpression('2^3', Decimal).rawValue, '8');
assert.equal(parser.calculateRawExpression('1 + 2 * 3', Decimal).rawValue, '7');
assert.equal(parser.calculateRawExpression('(1 + 2) * 3', Decimal).rawValue, '9');
assert.equal(parser.calculateRawExpression('1 - 2 - 3', Decimal).rawValue, '-4');
assert.equal(parser.calculateRawExpression('1 + -2', Decimal).rawValue, '-1');
const operandSource='(-12.30 + 1.20e3) / ln(5.00)';
const extractedOperands=parser.extractNumericOperands(operandSource);
assert.deepEqual(extractedOperands.map(item=>item.lexeme), ['12.30','1.20e3','5.00']);
assert.deepEqual(extractedOperands.map(item=>operandSource.slice(item.start,item.end)), ['12.30','1.20e3','5.00']);
assert.equal(parser.inputPrecisionDescriptor('1200').kind, 'ambiguous-measured-literal');
assert.equal(parser.extractNumericOperands('log(2.00)')[0].lexeme, '2.00');

console.log('Significant-figures expression parser prototype checks: passed.');


/* The prototype is raw arithmetic only: do not mistake these values for rounded reports. */
for (const [expression, raw] of [
  ['(8.12 / 2.0 - 6.5) * (2.920 + 1.11)', '-9.8332'],
  ['(12.11 - 12.0) * 3.42', '0.3762'],
  ['(100.0 - 99.9) * 2.50', '0.25'],
  ['(1.234 + 2.1) * 3.456', '11.522304'],
  ['(1.234 * 2.1) + 3.456', '6.0474'],
  ['12.13 + 1.72 * 3.4', '17.978'],
  ['(12.13 + 1.72) * 3.4', '47.09']
]) {
  const result = parser.calculateRawExpression(expression, Decimal);
  assert.equal(result.rawValue, raw, expression);
  assert.equal(result.precisionStatus, 'unresolved');
  assert.equal(result.reportedValue, null);
}


/* Experimental classroom precision propagation: these are policy fixtures, not NIST uncertainty. */
assert.deepEqual(
  (() => {
    const a = parser.calculateWithClassroomPrecision('1.20 + 1.200', Decimal);
    return [a.rawValue, a.descriptor.kind, a.descriptor.decimalPlaces, a.reportedValue, a.precisionStatus];
  })(),
  ['2.4', 'decimal-place-bound', 2, '2.40', 'place-bound-only']
);
assert.deepEqual(
  (() => {
    const a = parser.calculateWithClassroomPrecision('1.20 * 1.200', Decimal);
    return [a.rawValue, a.descriptor.kind, a.descriptor.significantDigits, a.reportedValue, a.precisionStatus];
  })(),
  ['1.44', 'significant-figure-bound', 3, '1.44', 'reportable-classroom-bound']
);
const nearCancellation = parser.calculateWithClassroomPrecision('100.0 - 99.9', Decimal);
assert.deepEqual([nearCancellation.precisionStatus, nearCancellation.reportedValue], ['place-bound-only', '0.1']);
assert.equal(nearCancellation.cancellationWarnings[0].cancellation, 'cancellation-sensitive');

const cancellationThenMultiply = parser.calculateWithClassroomPrecision('(100.0 - 99.9) * 2.50', Decimal);
assert.deepEqual([cancellationThenMultiply.precisionStatus, cancellationThenMultiply.reportedValue], ['reportable-classroom-bound', '0.3']);
assert.equal(cancellationThenMultiply.cancellationWarnings[0].cancellation, 'cancellation-sensitive');
assert.equal(parser.calculateWithClassroomPrecision('(8.12 / 2.0 - 6.5) * (2.920 + 1.11)', Decimal).reportedValue, '-9.8');
assert.equal(parser.calculateWithClassroomPrecision('(8.12 / 2.0 - 6.5) * (2.920 + 1.11)', Decimal).precisionStatus, 'reportable-classroom-bound');
assert.deepEqual(
  (() => {
    const result = parser.calculateWithClassroomPrecision('12.13 + 1.72 * 3.4', Decimal);
    return [result.rawValue, result.descriptor.kind, result.descriptor.decimalPlaces, result.reportedValue, result.precisionStatus];
  })(),
  ['17.978', 'decimal-place-bound', 1, '18.0', 'place-bound-only']
);
const mixedTrace = parser.inspectClassroomPrecision('12.13 + 1.72 * 3.4', Decimal).trace;
assert.equal(mixedTrace[0].precisionKind, 'significant-figure-bound');
assert.equal(mixedTrace[0].significantDigits, 2);
assert.equal(mixedTrace[1].precisionKind, 'decimal-place-bound');
assert.equal(mixedTrace[1].decimalPlaces, 1);
assert.equal(parser.calculateWithClassroomPrecision('1.234 * 2.1 + 3.456', Decimal).reportedValue, '6.0');
assert.equal(parser.calculateWithClassroomPrecision('2.50 * 4.0', Decimal).reportedValue, '1.0e+1');
assert.equal(parser.calculateWithClassroomPrecision('1.255 + 1.35', Decimal).reportedValue, '2.61');
assert.equal(parser.calculateWithClassroomPrecision('1.25 + 1.35', Decimal).reportedValue, '2.60');
assert.equal(parser.calculateWithClassroomPrecision('(10.0 + 10.0) * 2.0', Decimal).reportedValue, '4.0e+1');
assert.equal(parser.calculateWithClassroomPrecision('(10.0 + 10.0) * 2.0', Decimal).precisionStatus, 'reportable-classroom-bound');
/* Regression: precedence multiplication then addition retains the add/sub decimal-place bound. */
assert.equal(parser.calculateWithClassroomPrecision('12.13 + 1.72 * 3.4', Decimal).reportedValue, '18.0');
assert.equal(parser.calculateWithClassroomPrecision('1.20 + 1.200', Decimal).reportedValue, '2.40');
assert.equal(parser.calculateWithClassroomPrecision('9.996 + 0.000', Decimal).reportedValue, '9.996');
assert.equal(parser.calculateWithClassroomPrecision('9.996 + 0.00', Decimal).reportedValue, '10.00');
assert.equal(parser.calculateWithClassroomPrecision('1.2e-3 + 0.0004', Decimal).reportedValue, '0.0016');

assert.equal(parser.calculateWithClassroomPrecision('(12.13 + 1.72) * 3.4', Decimal).reportedValue, '47');
assert.equal(parser.calculateWithClassroomPrecision('(12.13 + 1.72) * 3.4', Decimal).precisionStatus, 'reportable-classroom-bound');
assert.equal(parser.calculateWithClassroomPrecision('12.13 + 1.72', Decimal).reportedValue, '13.85');
assert.equal(parser.calculateWithClassroomPrecision('1.255 + 1.35', Decimal).reportedValue, '2.61');
assert.equal(parser.calculateWithClassroomPrecision('-1.255 + -1.35', Decimal).reportedValue, '-2.61');
assert.equal(parser.calculateWithClassroomPrecision('9.996 + 0.00', Decimal).reportedValue, '10.00');
const exactCancellation = parser.calculateWithClassroomPrecision('100.0 - 100.0', Decimal);
assert.deepEqual([exactCancellation.precisionStatus, exactCancellation.reportedValue], ['place-bound-only', '0.0']);
assert.equal(exactCancellation.cancellationWarnings[0].cancellation, 'exact-zero-central-value');
assert.equal(parser.calculateWithClassroomPrecision('1.20e3 * 2.0', Decimal).reportedValue, '2.4e+3');
assert.equal(parser.calculateWithClassroomPrecision('1200 * 2.0', Decimal).precisionStatus, 'review-required');
assert.equal(parser.calculateWithClassroomPrecision('1200. * 2.0', Decimal).precisionStatus, 'reportable-classroom-bound');
assert.equal(parser.inputPrecisionDescriptor('1.20e3').significantDigits, 3);
assert.equal(parser.inputPrecisionDescriptor('1200').significantDigits, null);
assert.equal(parser.inputPrecisionDescriptor('1200').kind, 'ambiguous-measured-literal');
assert.equal(parser.inputPrecisionDescriptor('0.000').significantDigits, 1);
assert.equal(parser.inputPrecisionDescriptor('0.000').decimalPlaces, 3);
assert.equal(parser.inputPrecisionDescriptor('0').significantDigits, 1);

assert.equal(parser.calculateWithClassroomPrecision('100.0 * 2.0', Decimal).reportedValue, '2.0e+2');
assert.equal(parser.calculateWithClassroomPrecision('100.0 * 1.0', Decimal).reportedValue, '1.0e+2');

/* Reverse propagation: addition/subtraction place bounds become SF bounds
   before a later multiplication/division; raw guard digits remain untouched. */
assert.deepEqual(
  (() => {
    const r = parser.calculateWithClassroomPrecision('(12.13 + 1.72) * 3.4', Decimal);
    return [r.rawValue, r.descriptor.kind, r.descriptor.significantDigits, r.reportedValue, r.precisionStatus];
  })(),
  ['47.09', 'significant-figure-bound', 2, '47', 'reportable-classroom-bound']
);
assert.deepEqual(
  (() => {
    const r = parser.calculateWithClassroomPrecision('(1.20 + 1.20) * 2.0', Decimal);
    return [r.rawValue, r.descriptor.significantDigits, r.reportedValue];
  })(),
  ['4.8', 2, '4.8']
);
const reverseTrace = parser.inspectClassroomPrecision('(12.13 + 1.72) * 3.4', Decimal).trace;
assert.equal(reverseTrace[0].precisionKind, 'decimal-place-bound');
assert.equal(reverseTrace[1].precisionKind, 'significant-figure-bound');
assert.equal(reverseTrace[1].significantDigits, 2);

/* HALF_UP is the explicit Phase-A product convention, including negative ties. */
assert.equal(parser.calculateWithClassroomPrecision('1.25 * 1.0', Decimal).reportedValue, '1.3');
assert.equal(parser.calculateWithClassroomPrecision('-1.25 * 1.0', Decimal).reportedValue, '-1.3');
assert.equal(parser.calculateWithClassroomPrecision('1.225 + 0.00', Decimal).reportedValue, '1.23');
assert.equal(parser.calculateWithClassroomPrecision('-1.225 + -0.00', Decimal).reportedValue, '-1.23');
assert.match(parser.calculateWithClassroomPrecision('1.25 * 1.0', Decimal).reportRule, /HALF_UP/);

/* Cancellation is a visible caution, not a blocker for the classroom result. */
assert.equal(parser.calculateWithClassroomPrecision('(100.0 - 99.9) * 2.50', Decimal).reportedValue, '0.3');
assert.equal(parser.calculateWithClassroomPrecision('(100.0 - 99.9) * 2.50', Decimal).cancellationWarnings.length, 1);
assert.equal(parser.calculateWithClassroomPrecision('1200 * 2.0', Decimal).precisionStatus, 'review-required');

/* A significant-figure result ending in integer zeroes keeps its precision visible. */
assert.equal(parser.calculateWithClassroomPrecision('2.50 * 4.0', Decimal).reportedValue, '1.0e+1');
/* Place-bound results preserve precision when integer trailing zeroes would be ambiguous. */
assert.equal(parser.calculateWithClassroomPrecision('19 + 1', Decimal).reportedValue, '2.0e+1');
assert.equal(parser.calculateWithClassroomPrecision('-19 + -1', Decimal).reportedValue, '-2.0e+1');
assert.equal(parser.calculateWithClassroomPrecision('1.2e3 + 2.0e2', Decimal).reportedValue, '1.4e+3');
assert.equal(parser.calculateWithClassroomPrecision('999 + 1', Decimal).reportedValue, '1.000e+3');
assert.equal(parser.calculateWithClassroomPrecision('9.9e2 + 1.1e1', Decimal).reportedValue, '1.00e+3');
assert.equal(parser.calculateWithClassroomPrecision('1234 + 0', Decimal).reportedValue, '1234');
assert.equal(parser.calculateWithClassroomPrecision('4.56 × 1.4', Decimal).reportedValue, '6.4');
assert.equal(parser.calculateWithClassroomPrecision('100.0 ÷ 3.00', Decimal).reportedValue, '33.3');

/* Power and inverse-log functions follow their named classroom precision rules. */
assert.equal(parser.calculateRawExpression('2.00 ^ 3', Decimal).rawValue, '8');
assert.equal(parser.calculateWithClassroomPrecision('2.00 ^ 3', Decimal).reportedValue, '8.00');
assert.equal(parser.calculateWithClassroomPrecision('2.00 ^ 0.5', Decimal).reportedValue, '1.41');
assert.equal(parser.calculateWithClassroomPrecision('2.00 ^ -2', Decimal).reportedValue, '0.250');
assert.equal(parser.calculateRawExpression('2 ^ 3 ^ 2', Decimal).rawValue, '512');
assert.equal(parser.calculateRawExpression('-2.00 ^ 2', Decimal).rawValue, '-4');
assert.equal(parser.calculateWithClassroomPrecision('antilog(2.00)', Decimal).reportedValue, '1.0e+2');
assert.equal(parser.calculateWithClassroomPrecision('antilog(1.49)', Decimal).reportedValue, '31');
assert.equal(parser.calculateWithClassroomPrecision('antilog(-1.20)', Decimal).reportedValue, '0.063');
assert.equal(parser.calculateWithClassroomPrecision('exp(1.20)', Decimal).reportedValue, '3.3');
assert.equal(parser.calculateWithClassroomPrecision('antilog(2)', Decimal).precisionStatus, 'review-required');
assert.throws(() => parser.calculateRawExpression('antilog(1001.0)', Decimal), /exponent magnitude cannot exceed 1000/i);
assert.throws(() => parser.calculateRawExpression('2 ^ 1001', Decimal), /exponent magnitude cannot exceed 1000/i);
assert.throws(() => parser.calculateRawExpression('(-2.00) ^ 0.5', Decimal), /negative base requires an integer exponent/i);
assert.throws(() => parser.calculateRawExpression('0 ^ -1', Decimal), /zero cannot be raised to a negative power/i);

/* Exponent written precision does not limit the power result; only the base does. */
assert.equal(parser.calculateWithClassroomPrecision('2.00 ^ 10', Decimal).reportedValue, '1.02e+3');
assert.equal(parser.calculateWithClassroomPrecision('2.00 ^ 100', Decimal).reportedValue, '1.27e+30');
assert.equal(parser.calculateWithClassroomPrecision('1200 ^ 2', Decimal).precisionStatus, 'review-required');

/* Explicit exact() marks counted/defined values; all unwrapped values remain measured. */
assert.deepEqual(parser.extractNumericOperands('15.23 * exact(3.600)').map(x => x.exact), [false, true]);
assert.equal(parser.calculateWithClassroomPrecision('18.0 + exact(1.013)', Decimal).reportedValue, '19.0');
assert.equal(parser.calculateWithClassroomPrecision('4.56 * exact(1.4)', Decimal).reportedValue, '6.38');
assert.equal(parser.calculateWithClassroomPrecision('15.23 * exact(3.600)', Decimal).reportedValue, '54.83');
assert.equal(parser.calculateWithClassroomPrecision('exact(12) * 0.50', Decimal).reportedValue, '6.0');
assert.equal(parser.calculateWithClassroomPrecision('exact(12) + exact(1)', Decimal).precisionStatus, 'unbounded-precision-result');
assert.equal(parser.calculateWithClassroomPrecision('exact(12) + exact(1)', Decimal).reportedValue, '13');
assert.equal(parser.calculateWithClassroomPrecision('log(exact(2))', Decimal).precisionStatus, 'unbounded-precision-result');
assert.equal(parser.calculateWithClassroomPrecision('antilog(exact(2))', Decimal).reportedValue, '100');
assert.throws(() => parser.calculateRawExpression('exact(2 + 3)', Decimal), /exact\(\) accepts one numeric literal only/i);
assert.throws(() => parser.calculateRawExpression('exact(2 * 3)', Decimal), /exact\(\) accepts one numeric literal only/i);


// Optional final-result target is a maximum only: it can reduce, never add,
// the significant figures supported by the propagated measurement bound.
assert.equal(parser.calculateWithClassroomPrecision('12.13 + 1.72 * 3.4', Decimal, 2).reportedValue, '18');
assert.equal(parser.calculateWithClassroomPrecision('12.13 + 1.72 * 3.4', Decimal, 2).effectiveSignificantDigits, 2);
assert.equal(parser.calculateWithClassroomPrecision('12.13 + 1.72 * 3.4', Decimal, 5).reportedValue, '18.0');
assert.equal(parser.calculateWithClassroomPrecision('12.13 + 1.72 * 3.4', Decimal, 5).effectiveSignificantDigits, 3);
assert.equal(parser.calculateWithClassroomPrecision('2.00 ^ 3', Decimal, 2).reportedValue, '8.0');
assert.equal(parser.calculateWithClassroomPrecision('log(2.00)', Decimal, 2).reportedValue, '0.30');
assert.equal(parser.calculateWithClassroomPrecision('18.0 + exact(1.013)', Decimal, 2).reportedValue, '19');
assert.equal(parser.calculateWithClassroomPrecision('exact(12) + exact(1)', Decimal, 3).reportedValue, '13.0');
assert.equal(parser.calculateWithClassroomPrecision('999 + 1', Decimal, 2).reportedValue, '1.0e+3');
assert.equal(parser.calculateWithClassroomPrecision('log(100)', Decimal, 2).precisionStatus, 'review-required');
assert.equal(parser.calculateWithClassroomPrecision('log(100)', Decimal, 2).reportedValue, null);
const exactCancellationWithTarget = parser.calculateWithClassroomPrecision('100.0 - 100.0', Decimal, 2);
assert.deepEqual([exactCancellationWithTarget.precisionStatus, exactCancellationWithTarget.reportedValue, exactCancellationWithTarget.effectiveSignificantDigits], ['place-bound-only', '0.0', 1]);
assert.throws(() => parser.calculateWithClassroomPrecision('1.23 * 2.0', Decimal, 0), /whole number from 1 to 100/i);
assert.throws(() => parser.calculateWithClassroomPrecision('1.23 * 2.0', Decimal, 1.5), /whole number from 1 to 100/i);
assert.throws(() => parser.calculateWithClassroomPrecision('1.23 * 2.0', Decimal, 101), /whole number from 1 to 100/i);
assert.equal(parser.calculateWithClassroomPrecision('12.13 + 1.72 * 3.4', Decimal).reportedValue, '18.0');
