'use strict';

const Decimal = require('../../vendor/decimal-10.6.0.js');
const D = Decimal.clone({ precision: 210, rounding: Decimal.ROUND_HALF_UP });

const LIMITS = Object.freeze({
  expressionLength: 512,
  literalLength: 128,
  exponentMagnitude: 10000,
  nodeCount: 128,
  depth: 32
});

function fail(message) {
  throw new Error(message);
}

// This proof-of-concept accepts only Math.js-style ParenthesisNode,
// ConstantNode, and OperatorNode shapes. ParenthesisNode stores its only
// child in .content (not .args), so it must be counted explicitly.
function getApprovedChildren(node) {
  switch (node && node.type) {
    case 'ParenthesisNode':
      if (!node.content || typeof node.content !== 'object') {
        fail('Malformed parentheses node.');
      }
      return [node.content];
    case 'ConstantNode':
      return [];
    case 'OperatorNode':
      if (!Array.isArray(node.args)) fail('Malformed operator node.');
      return node.args;
    default:
      // Unknown node types are rejected before execution, and their arbitrary
      // properties are never traversed.
      fail('Unsupported expression node: ' + String(node && node.type || 'unknown'));
  }
}

function countAndValidateShape(rootNode) {
  let nodes = 0;
  const active = new Set();
  const visited = new Set();

  function visit(node, depth) {
    if (!node || typeof node !== 'object') fail('Malformed expression tree.');
    if (depth > LIMITS.depth) fail('Expression is nested too deeply.');
    if (active.has(node)) fail('Cyclic expression tree is not allowed.');
    if (visited.has(node)) fail('Reused AST node is not allowed.');
    nodes += 1;
    if (nodes > LIMITS.nodeCount) fail('Expression contains too many nodes.');

    active.add(node);
    for (const child of getApprovedChildren(node)) visit(child, depth + 1);
    active.delete(node);
    visited.add(node);
  }

  visit(rootNode, 1);
  return nodes;
}

function decimalFromLiteral(raw) {
  if (typeof raw !== 'string' || raw.length > LIMITS.literalLength) {
    fail('Numeric literal is too long.');
  }
  const match = raw.match(/^([+-]?)(?:(\\d+)(?:\\.(\\d*))?|\\.(\\d+))(?:[eE]([+-]?\\d+))?$/);
  if (!match) fail('Numeric literal is invalid.');
  const exponent = match[5] ? Number(match[5]) : 0;
  if (!Number.isSafeInteger(exponent) || Math.abs(exponent) > LIMITS.exponentMagnitude) {
    fail('Numeric exponent is outside the supported range.');
  }
  const value = new D(raw);
  if (!value.isFinite()) fail('Numeric literal must be finite.');
  return { value, raw, source: { kind: 'measured-literal', literal: raw } };
}

function evaluateNode(node, state, depth) {
  if (!node || typeof node !== 'object') fail('Malformed expression tree.');
  if (depth > LIMITS.depth) fail('Expression is nested too deeply.');

  switch (node.type) {
    case 'ParenthesisNode':
      if (!node.content) fail('Malformed parentheses node.');
      return evaluateNode(node.content, state, depth + 1);

    case 'ConstantNode': {
      if (typeof node.raw !== 'string') {
        fail('Parser must preserve each numeric literal as a source string.');
      }
      const result = decimalFromLiteral(node.raw);
      state.trace.push({ kind: 'literal', raw: result.raw, value: result.value.toString() });
      return result;
    }

    case 'OperatorNode': {
      if (!Array.isArray(node.args)) fail('Malformed operator node.');
      if (node.implicit === true) fail('Implicit multiplication is not supported; use an explicit * operator.');

      if (node.args.length === 1) {
        const expectedUnaryFn = node.op === '-' ? 'unaryMinus' : node.op === '+' ? 'unaryPlus' : null;
        if (!expectedUnaryFn || node.fn !== expectedUnaryFn) {
          fail('Unsupported unary operator or mismatched operator metadata.');
        }
        const operand = evaluateNode(node.args[0], state, depth + 1);
        const value = node.op === '-' ? operand.value.negated() : operand.value;
        state.trace.push({ kind: 'unary', operator: node.op, value: value.toString() });
        return { value, raw: null, source: operand.source };
      }

      if (node.args.length !== 2) fail('Only unary and binary arithmetic operators are supported.');
      if (!['+', '-', '*', '/'].includes(node.op)) fail('Unsupported operator.');
      const expectedBinaryFn = ({
        '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide'
      })[node.op];
      if (node.fn !== expectedBinaryFn) {
        fail('Operator metadata does not match the approved operator.');
      }

      const left = evaluateNode(node.args[0], state, depth + 1);
      const right = evaluateNode(node.args[1], state, depth + 1);
      if (node.op === '/' && right.value.isZero()) fail('Division by zero is undefined.');

      let value;
      switch (node.op) {
        case '+': value = left.value.plus(right.value); break;
        case '-': value = left.value.minus(right.value); break;
        case '*': value = left.value.times(right.value); break;
        case '/': value = left.value.dividedBy(right.value); break;
        default: fail('Unsupported operator.');
      }
      const trace = {
        kind: 'binary',
        operator: node.op,
        rawValue: value.toString(),
        left: left.value.toString(),
        right: right.value.toString()
      };
      state.trace.push(trace);
      const source = { kind: 'derived', operation: node.op, left: left.source, right: right.source };
      return { value, raw: null, source };
    }

    default:
      fail('Unsupported expression node: ' + String(node.type || 'unknown'));
  }
}

function evaluateAst(expression, rootNode) {
  const source = String(expression == null ? '' : expression);
  if (!source.trim()) fail('Enter an expression.');
  if (source.length > LIMITS.expressionLength) fail('Expression is longer than the allowed limit.');
  countAndValidateShape(rootNode);

  const state = { trace: [] };
  const result = evaluateNode(rootNode, state, 1);
  return Object.freeze({
    ok: true,
    expression: source,
    rawValue: result.value.toString(),
    value: result.value,
    trace: Object.freeze(state.trace.slice()),
    source: result.source,
    limits: LIMITS
  });
}

module.exports = Object.freeze({ LIMITS, evaluateAst });
