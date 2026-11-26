import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const engine = require('../significant-figures-engine.js');
const Decimal = require('../vendor/decimal-10.6.0.js');

assert.equal(engine.normalizeNumeric(' 1,234.50 '), '1234.50');
assert.equal(engine.significantCount('0.004560'), 4);
assert.equal(engine.significantCount('1.20e3'), 3);
assert.equal(engine.significantCount('0'), 1);
assert.equal(engine.roundToSig('9.996', 3), '1.00e+1');
assert.equal(engine.roundToSig('1e-200', 2), '1.0e-200');

assert.deepEqual(engine.calculate('count', { number: '0.004560' }), {
  ok: true, value: '4', subtitle: 'significant figures', fullPrecision: '0.004560', count: '4'
});
assert.deepEqual(engine.calculate('round', { number: '9.996', target: '3' }), {
  ok: true, value: '1.00e+1', subtitle: '3 significant figures', fullPrecision: '9.996', count: '3'
});
assert.equal(engine.calculate('add', { expression: '12.11 + 18.0' }).value, '30.1');
assert.equal(engine.calculate('add', { expression: '1.2e3 + 1.2e3' }).value, '2.4e+3');
assert.equal(engine.calculate('add', { expression: '1.2e3 + 12' }).value, '1.2e+3');
assert.equal(engine.calculate('add', { expression: '1.2e3 - 1.3e3' }).value, '-1e+2');
assert.equal(engine.calculate('multiply', { expression: '2.50 × 4.0' }).value, '1.0e+1');
assert.equal(engine.calculate('multiply', { expression: '6.0 ÷ 2.0' }).value, '3.0');
assert.equal(engine.calculate('add', { expression: '1 + 2 × 3' }).ok, false);
assert.equal(engine.calculate('multiply', { expression: '1 ÷ 0' }).error, 'Division by zero is not allowed.');
assert.equal(engine.calculate('round', { number: '5', target: '101' }).ok, false);
assert.equal(engine.calculate('count', { number: '' }).error, 'Enter a number.');


assert.equal(engine.execute({ operation: 'count', params: { number: '0.004560' } }).data.value, '4');
assert.equal(engine.execute({ operation: 'add', params: { expression: '12.11 + 18.0' } }).data.value, '30.1');
assert.equal(engine.execute({ operation: 'multiply', params: { expression: '2.50 × 4.0' } }).data.value, '1.0e+1');
assert.equal(engine.execute({ operation: 'round', params: { number: '9.996', target: '3' } }).data.value, '1.00e+1');
assert.equal(engine.execute({ operation: 'divide' }).error.code, 'INVALID_INPUT');
assert.equal(engine.contractVersion, 1);




const checks = [];
function check(name, fn) {
  try {
    fn();
    checks.push({ name, pass: true });
  } catch (error) {
    checks.push({ name, pass: false, message: error.message });
  }
}
check('positive half-up tie', () => assert.equal(engine.roundToSig('1.25', 2), '1.3'));
check('negative half-up tie', () => assert.equal(engine.roundToSig('-1.25', 2), '-1.3'));
check('decimal tie 2.675', () => assert.equal(engine.roundToSig('2.675', 3), '2.68'));
check('decimal tie 1.005', () => assert.equal(engine.roundToSig('1.005', 3), '1.01'));
check('carry rounding', () => assert.equal(engine.roundToSig('9.996', 3), '1.00e+1'));
check('ambiguous integer rejected', () => assert.throws(() => engine.roundToSig('1200', 2), /ambiguous/i));
check('valid grouped addition', () => assert.equal(engine.calculate('add', { expression: '1,234.50 + 20.0' }).fullPrecision, '1254.50'));
check('valid grouped multiplication', () => assert.equal(engine.calculate('multiply', { expression: '1,234.50 × 2.0' }).value, '2.5e+3'));
check('malformed grouping rejected', () => assert.equal(engine.calculate('add', { expression: '1,2,3.4 + 5.0' }).ok, false));
check('exponent comma rejected', () => assert.equal(engine.calculate('add', { expression: '1e1,000 + 5.0' }).ok, false));
check('terminating division exact', () => assert.equal(engine.calculate('multiply', { expression: '1 ÷ 2' }).fullPrecisionLabel, 'Exact decimal result'));
check('repeating division labelled', () => {
  const result = engine.calculate('multiply', { expression: '1 ÷ 7' });
  assert.equal(result.fullPrecisionLabel, 'Calculator precision (40 significant digits)');
  assert.equal(result.fullPrecision.replace(/[^0-9]/g, '').length, 40);
});
console.log(JSON.stringify(checks, null, 2));
const failures = checks.filter((item) => !item.pass);
if (failures.length) {
  console.error(`Significant-figures diagnostic checks failed: ${failures.length}/${checks.length}`);
  process.exitCode = 1;
} else {
  console.log(`Significant-figures diagnostic checks passed: ${checks.length}/${checks.length}`);
}
