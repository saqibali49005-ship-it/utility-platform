import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Decimal = require('../vendor/decimal-10.6.0.js');
const parser = require('../significant-figures-expression-prototype.js');

for (const [expression, expected] of [
  ['12.13 + 1.72 * 3.4', '17.978'],
  ['(12.13 + 1.72) * 3.4', '47.09'],
  ['-(1.25 + 2.75) / 2', '-2'],
  ['1 / 8', '0.125'],
  ['1.234 + 2.1', '3.334'],
  ['(8.12 / 2 - 6.5) * (2.920 + 1.11)', '-9.8332'],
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
for (const bad of ['x + 1','sqrt(4)','2^3','2(3)','2 + 3; 4 + 5','[1, 2]','a.b','2 < 3','2 = 3','"2" + "3"','NaN + 1','Infinity + 1','1..2']) {
  assert.throws(() => parser.calculateRawExpression(bad, Decimal), undefined, bad);
}
assert.throws(() => parser.parseExpressionToSafeAst('1'.repeat(257)), /too long/i);
assert.throws(() => parser.parseExpressionToSafeAst('1'.repeat(65) + ' + 1'), /token is too long/i);
assert.throws(() => parser.parseExpressionToSafeAst('1e1001 + 1'), /exponent magnitude/i);
assert.throws(() => parser.parseExpressionToSafeAst(Array(34).fill('1').join('+')), /too many operands/i);
assert.throws(() => parser.parseExpressionToSafeAst('('.repeat(17) + '1' + ')'.repeat(17)), /deeply/i);
assert.equal(parser.calculateRawExpression('1 + 2 * 3', Decimal).rawValue, '7');
assert.equal(parser.calculateRawExpression('(1 + 2) * 3', Decimal).rawValue, '9');
assert.equal(parser.calculateRawExpression('1 - 2 - 3', Decimal).rawValue, '-4');
assert.equal(parser.calculateRawExpression('1 + -2', Decimal).rawValue, '-1');
console.log('Significant-figures expression parser prototype checks: passed.');


/* The prototype is raw arithmetic only: do not mistake these values for rounded reports. */
for (const [expression, raw] of [
  ['(8.12 / 2 - 6.5) * (2.920 + 1.11)', '-9.8332'],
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
