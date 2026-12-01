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

// Synthetic ASTs mirror the documented Math.js node contract. Real-parser
// tests remain a separate gate until a Math.js package is pinned in CI.
function constant(value) { return { type: 'ConstantNode', value }; }
function op(symbol, fn, args, implicit = false) {
  return { type: 'OperatorNode', op: symbol, fn, args, implicit };
}
function paren(content) { return { type: 'ParenthesisNode', content }; }

check('scanner preserves fixed decimal trailing zeroes', () => {
  assert.deepEqual(scanSourceTokens('1.200 + .0500').filter(x => x.kind === 'number').map(x => x.raw), ['1.200', '.0500']);
});
check('scanner preserves exponent spelling and sign', () => {
  assert.deepEqual(scanSourceTokens('1.20e+03 - 4E-2').filter(x => x.kind === 'number').map(x => x.raw), ['1.20e+03', '4E-2']);
});
check('scanner preserves whole-number decimal point', () => {
  assert.deepEqual(scanSourceTokens('1200. + 3').filter(x => x.kind === 'number').map(x => x.raw), ['1200.', '3']);
});
check('AST-to-lexeme binding retains source tokens in AST order', () => {
  const source = '(1.200 + 2.00) * 3.0';
  const ast = op('*', 'multiply', [
    paren(op('+', 'add', [constant(1.2), constant(2)])),
    constant(3)
  ]);
  const safe = bindNumericLexemes(source, ast);
  assert.equal(safe.args[0].content.args[0].raw, '1.200');
  assert.equal(safe.args[0].content.args[1].raw, '2.00');
  assert.equal(safe.args[1].raw, '3.0');
});
check('unknown AST nodes and symbolic expressions fail closed', () => {
  assert.throws(() => bindNumericLexemes('x + 2', {
    type: 'OperatorNode', op: '+', fn: 'add', args: [
      { type: 'SymbolNode', name: 'x' }, constant(2)
    ]
  }), /Unsupported Math.js AST node/);
});
check('non-finite ConstantNodes are rejected', () => {
  assert.throws(() => bindNumericLexemes('Infinity', constant(Infinity)), /finite numeric literal/);
});
check('unmapped numeric source tokens are rejected', () => {
  assert.throws(() => bindNumericLexemes('1 + 2', constant(1)), /not represented by the AST/);
});
check('implicit multiplication metadata is rejected', () => {
  assert.throws(() => bindNumericLexemes('2 (3)', op('*', 'multiply', [constant(2), paren(constant(3))], true)), /Implicit multiplication/);
});
check('exponentiation source token is rejected', () => {
  assert.throws(() => bindNumericLexemes('2 ** 3', op('^', 'pow', [constant(2), constant(3)])), /Unsupported source token/);
});
check('property access source is rejected', () => {
  assert.throws(() => bindNumericLexemes('obj.value + 2', constant(2)), /Unsupported source token/);
});
check('function-call AST is rejected', () => {
  assert.throws(() => bindNumericLexemes('sqrt(4)', {
    type: 'FunctionNode', fn: 'sqrt', args: [constant(4)]
  }), /Unsupported Math.js AST node/);
});
check('parenthesis wrapper contributes to depth limit', () => {
  let ast = constant(1);
  for (let i = 0; i < 32; i++) ast = paren(ast);
  assert.throws(() => bindNumericLexemes('1', ast), /nested too deeply/);
});

if (process.exitCode) process.exit(process.exitCode);
console.log('Math.js adapter PoC checks completed.');
