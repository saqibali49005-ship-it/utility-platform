'use strict';

// Math.js adapter proof-of-concept. It parses but never compiles/evaluates
// the Math.js tree. Numeric source lexemes come from this scanner, not from
// ConstantNode.value or Node.toString().
const { evaluateAst, LIMITS } = require('./sigfig-ast-poc.cjs');

function fail(message) {
  throw new Error(message);
}

const NUMBER_RE = /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/;
const INVALID_NUMBER_SUFFIX_RE = /^[A-Za-z0-9_.]/;
const TWO_CHAR_OPERATORS = new Set([
  '==', '!=', '<=', '>=', '&&', '||', '+=', '-=', '*=', '/=',
  '=>', '**', '//', '.*', './', '::', '??', '<<', '>>', '>>>'
]);

function scanSourceTokens(source) {
  const tokens = [];
  let index = 0;
  while (index < source.length) {
    const char = source[index];
    if (/\s/.test(char)) {
      index += 1;
      continue;
    }
    const pair = source.slice(index, index + 2);
    if (TWO_CHAR_OPERATORS.has(pair)) {
      tokens.push({ kind: 'unsupported', raw: pair, start: index, end: index + 2 });
      index += 2;
      continue;
    }
    const numberMatch = source.slice(index).match(NUMBER_RE);
    if (numberMatch) {
      const raw = numberMatch[0];
      const end = index + raw.length;
      if (INVALID_NUMBER_SUFFIX_RE.test(source.slice(end, end + 1))) {
        tokens.push({ kind: 'unsupported', raw: source.slice(index, Math.min(source.length, end + 1)), start: index, end: Math.min(source.length, end + 1) });
        index = Math.min(source.length, end + 1);
        continue;
      }
      // An exponent marker without a complete exponent is never accepted.
      if (/[eE][+-]?$/.test(raw) || /[eE][+-]?$/.test(source.slice(index))) {
        tokens.push({ kind: 'unsupported', raw: source.slice(index), start: index, end: source.length });
        break;
      }
      tokens.push({ kind: 'number', raw, start: index, end });
      index = end;
      continue;
    }
    if ('+-*/()'.includes(char)) {
      tokens.push({ kind: 'punctuation', raw: char, start: index, end: index + 1 });
      index += 1;
      continue;
    }
    tokens.push({ kind: 'unsupported', raw: char, start: index, end: index + 1 });
    index += 1;
  }
  return tokens;
}

function bindNumericLexemes(source, rootNode) {
  const tokens = scanSourceTokens(source);
  const numericTokens = tokens.filter(token => token.kind === 'number');
  let numberIndex = 0;
  let visitedCount = 0;
  const active = new Set();
  const visited = new Set();

  function visit(node, depth) {
    if (!node || typeof node !== 'object') fail('Malformed Math.js AST.');
    if (depth > LIMITS.depth) fail('Expression is nested too deeply.');
    if (active.has(node)) fail('Cyclic Math.js AST is not allowed.');
    if (visited.has(node)) fail('Reused Math.js AST node is not allowed.');
    visitedCount += 1;
    if (visitedCount > LIMITS.nodeCount) fail('Expression contains too many AST nodes.');

    active.add(node);
    let output;
    switch (node.type) {
      case 'ParenthesisNode':
        if (!node.content) fail('Malformed Math.js parentheses node.');
        output = { type: 'ParenthesisNode', content: visit(node.content, depth + 1) };
        break;
      case 'ConstantNode': {
        if (typeof node.value !== 'number' || !Number.isFinite(node.value)) {
          fail('Only finite numeric literal nodes are supported.');
        }
        const token = numericTokens[numberIndex++];
        if (!token) fail('AST numeric literal has no matching source token.');
        output = { type: 'ConstantNode', raw: token.raw };
        break;
      }
      case 'OperatorNode': {
        if (!Array.isArray(node.args)) fail('Malformed Math.js operator node.');
        if (node.implicit === true) fail('Implicit multiplication is not supported; use explicit *.');
        if (node.args.length === 1) {
          const expectedUnaryFn = node.op === '-' ? 'unaryMinus' : node.op === '+' ? 'unaryPlus' : null;
          if (!expectedUnaryFn || node.fn !== expectedUnaryFn) fail('Unsupported unary operator or mismatched metadata.');
          output = { type: 'OperatorNode', op: node.op, fn: node.fn, args: [visit(node.args[0], depth + 1)] };
        } else if (node.args.length >= 2) {
          if (node.args.length > 2 && node.op !== '+' && node.op !== '*') {
            fail('Only associative multi-argument + and * nodes are supported.');
          }
          const expectedFn = ({ '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide' })[node.op];
          if (!expectedFn || node.fn !== expectedFn) fail('Unsupported operator or mismatched metadata.');
          const childNodes = node.args.map(child => visit(child, depth + 1));
          output = childNodes.slice(1).reduce((left, right) => ({
            type: 'OperatorNode',
            op: node.op,
            fn: node.fn,
            implicit: false,
            args: [left, right]
          }), childNodes[0]);
        } else {
          fail('Only unary and binary operators are supported.');
        }
        break;
      }
      default:
        fail('Unsupported Math.js AST node: ' + String(node.type || 'unknown'));
    }
    active.delete(node);
    visited.add(node);
    return output;
  }

  const adapted = visit(rootNode, 1);
  if (numberIndex !== numericTokens.length) fail('Source contains numeric tokens not represented by the AST.');
  for (const token of tokens) {
    if (token.kind === 'unsupported') fail('Unsupported source token: ' + token.raw);
  }
  return adapted;
}

function parseAndEvaluate(math, expression) {
  if (!math || typeof math.parse !== 'function') fail('A Math.js parse function is required.');
  const source = String(expression == null ? '' : expression);
  if (!source.trim()) fail('Enter an expression.');
  if (source.length > LIMITS.expressionLength) fail('Expression is longer than the allowed limit.');
  const parsedAst = math.parse(source);
  const safeAst = bindNumericLexemes(source, parsedAst);
  return evaluateAst(source, safeAst);
}

module.exports = Object.freeze({ scanSourceTokens, bindNumericLexemes, parseAndEvaluate });
