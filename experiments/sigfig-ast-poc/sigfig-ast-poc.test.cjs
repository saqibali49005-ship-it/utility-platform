'use strict';

const assert = require('node:assert/strict');
const { evaluateAst, LIMITS } = require('./sigfig-ast-poc.cjs');

function lit(raw) {
  return { type: 'ConstantNode', raw };
}
function unary(op, arg) {
  return { type: 'OperatorNode', op, fn: op === '-' ? 'unaryMinus' : 'unaryPlus', args: [arg] };
}
function binary(op, left, right) {
  return {
    type: 'OperatorNode',
    op,
    fn: ({ '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide' })[op],
    implicit: false,
    args: [left, right]
  };
}
function parens(content) {
  return { type: 'ParenthesisNode', content };
}

function check(name, fn) {
  try {
    fn();
    console.log('PASS ' + name);
  } catch (error) {
    console.error('FAIL ' + name + ': ' + error.message);
    process.exitCode = 1;
  }
}

check('precedence multiplication before addition', () => {
  const tree = binary('+', lit('12.13'), binary('*', lit('1.72'), lit('3.4')));
  assert.equal(evaluateAst('12.13 + 1.72 * 3.4', tree).rawValue, '17.978');
});
check('parentheses override normal precedence', () => {
  const tree = binary('*', parens(binary('+', lit('12.13'), lit('1.72'))), lit('3.4'));
  assert.equal(evaluateAst('(12.13 + 1.72) * 3.4', tree).rawValue, '47.09');
});
check('subtraction then multiplication raw value', () => {
  const tree = binary('*', parens(binary('-', lit('3.18'), lit('3.0'))), lit('12.11'));
  assert.equal(evaluateAst('(3.18 - 3.0) * 12.11', tree).rawValue, '2.1798');
});
check('Pearson mixed-operation raw value', () => {
  const tree = binary('*',
    parens(binary('-', binary('/', lit('8.12'), lit('2')), lit('6.5'))),
    parens(binary('+', lit('2.920'), lit('1.11')))
  );
  assert.equal(evaluateAst('(8.12 / 2 - 6.5) * (2.920 + 1.11)', tree).rawValue, '-9.8332');
});
check('unary signs preserve exact decimal arithmetic', () => {
  const tree = binary('+', unary('-', lit('1.25')), unary('+', lit('0.25')));
  assert.equal(evaluateAst('-1.25 + +0.25', tree).rawValue, '-1');
});
check('terminating division stays exact', () => {
  const result = evaluateAst('1 / 8', binary('/', lit('1'), lit('8')));
  assert.equal(result.rawValue, '0.125');
  assert.equal(result.value.dividedBy(1).toString(), '0.125');
});
check('repeating division remains a finite Decimal approximation', () => {
  const result = evaluateAst('1 / 7', binary('/', lit('1'), lit('7')));
  assert.match(result.rawValue, /^0\\.142857/);
  assert.ok(result.rawValue.length > 30);
});
check('zero division is rejected', () => {
  assert.throws(() => evaluateAst('1 / 0', binary('/', lit('1'), lit('0'))), /Division by zero/);
});
check('non-finite or invalid numeric literal is rejected', () => {
  assert.throws(() => evaluateAst('Infinity', lit('Infinity')), /Numeric literal is invalid/);
});
check('literal length limit is enforced', () => {
  const longLiteral = '1' + '0'.repeat(LIMITS.literalLength);
  assert.throws(() => evaluateAst(longLiteral, lit(longLiteral)), /too long/);
});
check('exponent magnitude limit is enforced', () => {
  assert.throws(() => evaluateAst('1e10001', lit('1e10001')), /exponent/);
});
check('expression source length limit is enforced', () => {
  const source = '1'.repeat(LIMITS.expressionLength + 1);
  assert.throws(() => evaluateAst(source, lit('1')), /longer than the allowed limit/);
});
check('AST node count limit is enforced', () => {
  let tree = lit('1');
  for (let i = 0; i < LIMITS.nodeCount; i++) tree = unary('-', tree);
  assert.throws(() => evaluateAst('synthetic tree', tree), /too many nodes/);
});
check('AST depth limit is enforced for operator args', () => {
  let tree = lit('1');
  for (let i = 0; i < LIMITS.depth; i++) tree = unary('-', tree);
  assert.throws(() => evaluateAst('synthetic tree', tree), /nested too deeply/);
});
check('AST depth limit is enforced through ParenthesisNode.content', () => {
  let tree = lit('1');
  for (let i = 0; i < LIMITS.depth; i++) tree = parens(tree);
  assert.throws(() => evaluateAst('synthetic parentheses', tree), /nested too deeply/);
});
check('AST node count limit is enforced through ParenthesisNode.content', () => {
  let tree = lit('1');
  for (let i = 0; i < LIMITS.nodeCount; i++) tree = parens(tree);
  assert.throws(() => evaluateAst('synthetic parentheses', tree), /too many nodes/);
});
check('cyclic ParenthesisNode is rejected', () => {
  const tree = { type: 'ParenthesisNode' };
  tree.content = tree;
  assert.throws(() => evaluateAst('cycle', tree), /Cyclic expression tree/);
});
check('implicit multiplication is rejected', () => {
  const tree = binary('*', lit('2'), lit('3'));
  tree.implicit = true;
  assert.throws(() => evaluateAst('2 (3)', tree), /Implicit multiplication/);
});
check('unknown node types are rejected', () => {
  assert.throws(() => evaluateAst('foo', { type: 'SymbolNode', name: 'foo' }), /Unsupported expression node/);
});
check('function calls are rejected', () => {
  assert.throws(() => evaluateAst('sqrt(4)', { type: 'FunctionNode', name: 'sqrt', args: [lit('4')] }), /Unsupported expression node/);
});
check('power operator is deferred and rejected', () => {
  const tree = binary('*', lit('2'), lit('3'));
  tree.op = '^';
  tree.fn = 'pow';
  assert.throws(() => evaluateAst('2 ^ 3', tree), /Unsupported operator/);
});
check('mismatched binary operator metadata is rejected', () => {
  const tree = binary('+', lit('1'), lit('2'));
  tree.fn = 'multiply';
  assert.throws(() => evaluateAst('1 + 2', tree), /metadata does not match/);
});
check('mismatched unary operator metadata is rejected', () => {
  const tree = unary('-', lit('1'));
  tree.fn = 'unaryPlus';
  assert.throws(() => evaluateAst('-1', tree), /mismatched operator metadata/);
});
check('reused AST node is rejected', () => {
  const one = lit('1');
  assert.throws(() => evaluateAst('1 + 1', binary('+', one, one)), /Reused AST node/);
});

if (process.exitCode) process.exit(process.exitCode);
console.log('AST PoC checks completed.');
