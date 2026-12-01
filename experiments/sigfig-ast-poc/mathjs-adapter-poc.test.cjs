'use strict';

const assert = require('node:assert/strict');
const { bindNumericLexemes, scanSourceTokens } = require('./mathjs-adapter-poc.cjs');

function check(name, fn) {
  try {
    fn();
    console.log('PASS ' + name);
  } catch (error) {
    console.error('FAIL ' + name + ': ' + error.message);
    process.exitCode = 1;
  }
}
function constant(value) { return { type: 'ConstantNode', value }; }
function op(symbol, fn, args, implicit = false) { return { type: 'OperatorNode', op: symbol, fn, args, implicit }; }
function paren(content) { return { type: 'ParenthesisNode', content }; }

check('preserves decimal trailing zeroes', () => {
  assert.deepEqual(scanSourceTokens('1.200 + .0500').filter(x => x.kind === 'number').map(x => x.raw), ['1.200', '.0500']);
});
check('preserves exponent spelling and signs', () => {
  assert.deepEqual(scanSourceTokens('1.20e+03 - 4E-2').filter(x => x.kind === 'number').map(x => x.raw), ['1.20e+03', '4E-2']);
});
check('preserves whole-number decimal point', () => {
  assert.deepEqual(scanSourceTokens('1200. + 3').filter(x => x.kind === 'number').map(x => x.raw), ['1200.', '3']);
});
check('skips spaces tabs and newlines', () => {
  assert.deepEqual(scanSourceTokens(' 1.2\t+\n 3.4 ').filter(x => x.kind === 'number').map(x => x.raw), ['1.2', '3.4']);
});
check('keeps unary signs separate from scientific literal', () => {
  const tokens = scanSourceTokens('-1.2e-3 + +4');
  assert.deepEqual(tokens.filter(x => x.kind === 'number').map(x => x.raw), ['1.2e-3', '4']);
  assert.deepEqual(tokens.filter(x => x.kind === 'punctuation').map(x => x.raw), ['-', '+', '+']);
});
check('rejects malformed exponent', () => {
  assert.ok(scanSourceTokens('1e+').some(x => x.kind === 'unsupported'));
  assert.ok(scanSourceTokens('1e').some(x => x.kind === 'unsupported'));
});
check('rejects identifier suffix after numeric literal', () => {
  assert.ok(scanSourceTokens('12abc').some(x => x.kind === 'unsupported'));
  assert.ok(scanSourceTokens('2.3foo').some(x => x.kind === 'unsupported'));
});
check('AST lexemes map in AST order and keep original spelling', () => {
  const source = '(1.200 + 2.00) * 3.0';
  const ast = op('*', 'multiply', [paren(op('+', 'add', [constant(1.2), constant(2)])), constant(3)]);
  const safe = bindNumericLexemes(source, ast);
  assert.equal(safe.args[0].content.args[0].raw, '1.200');
  assert.equal(safe.args[0].content.args[1].raw, '2.00');
  assert.equal(safe.args[1].raw, '3.0');
});
check('normalizes n-ary addition to a left binary tree', () => {
  const safe = bindNumericLexemes('1 + 2 + 3', op('+', 'add', [constant(1), constant(2), constant(3)]));
  assert.equal(safe.args[0].args[0].raw, '1');
  assert.equal(safe.args[0].args[1].raw, '2');
  assert.equal(safe.args[1].raw, '3');
});
check('normalizes n-ary multiplication to a left binary tree', () => {
  const safe = bindNumericLexemes('2 * 3 * 4', op('*', 'multiply', [constant(2), constant(3), constant(4)]));
  assert.equal(safe.args[0].args[0].raw, '2');
  assert.equal(safe.args[0].args[1].raw, '3');
  assert.equal(safe.args[1].raw, '4');
});
check('rejects n-ary subtraction', () => {
  assert.throws(() => bindNumericLexemes('4 - 3 - 2', op('-', 'subtract', [constant(4), constant(3), constant(2)])), /associative multi-argument/);
});
check('rejects implicit multiplication', () => {
  assert.throws(() => bindNumericLexemes('2 (3)', op('*', 'multiply', [constant(2), paren(constant(3))], true)), /Implicit multiplication/);
});
check('rejects unsupported AST node/function', () => {
  assert.throws(() => bindNumericLexemes('sqrt(4)', { type: 'FunctionNode', fn: 'sqrt', args: [constant(4)] }), /Unsupported Math.js AST node/);
});
check('rejects symbols', () => {
  assert.throws(() => bindNumericLexemes('x + 2', { type: 'OperatorNode', op: '+', fn: 'add', args: [{ type: 'SymbolNode', name: 'x' }, constant(2)] }), /Unsupported Math.js AST node/);
});
check('rejects non-finite constants', () => {
  assert.throws(() => bindNumericLexemes('Infinity', constant(Infinity)), /finite numeric literal/);
});
check('rejects numeric source tokens not bound to AST constants', () => {
  assert.throws(() => bindNumericLexemes('1 + 2', constant(1)), /not represented by the AST/);
});
check('rejects power and property-access tokens', () => {
  assert.ok(scanSourceTokens('2 ** 3').some(x => x.kind === 'unsupported'));
  assert.ok(scanSourceTokens('object.value').some(x => x.kind === 'unsupported'));
});
check('parentheses are counted toward traversal depth', () => {
  let ast = constant(1);
  for (let i = 0; i < 32; i++) ast = paren(ast);
  assert.throws(() => bindNumericLexemes('1', ast), /nested too deeply/);
});

if (process.exitCode) process.exit(process.exitCode);
console.log('Math.js adapter PoC checks completed.');
