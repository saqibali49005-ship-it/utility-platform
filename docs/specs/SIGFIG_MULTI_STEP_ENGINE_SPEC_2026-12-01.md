# Significant Figures Multi-Step Expression Engine — Technical Specification

**Date:** 2026-12-01  
**Status:** Research specification / implementation gate — NOT implemented  
**Repository:** `saqibali49005-ship-it/utility-platform`  
**Active isolated PR:** #143 (draft, unmerged)  
**Scope:** Significant Figures Calculator only. No production, main, DNS, Cloudflare production settings, or locked calculator changes.

## 1. Objective

Bring ZemTools Significant Figures Calculator to a defensible feature and correctness standard against the user's three live SERP competitors:

1. https://www.sigfigscalculator.com/
2. https://www.omnicalculator.com/math/sig-fig
3. https://www.pearson.com/channels/calculators/significant-figures-calculator

The immediate objective is not to copy their implementation. It is to support useful multi-step scientific expressions, preserve input precision, report transparent working, and reject unsafe/unsupported syntax.

## 2. Current verified implementation

At PR #143 head `c30bd2eff197539825c4b222804f6d6cf2f76049`:

- `significant-figures-engine.js` uses a separate Decimal.js 10.6.0 clone configured at 210 significant digits and ROUND_HALF_UP; repeating division display is capped at 40 significant digits.
- Current parser `parseExpression()` accepts exactly two operands and one permitted operator. It does not support parentheses, arbitrary-length expressions, operator-precedence trees, powers, or functions.
- Supported page modes: Count, Round, Add/Subtract, Multiply/Divide, Batch Analysis.
- Existing features include strict numeric parsing, scientific notation, ambiguous whole-number trailing-zero warning, digit-by-digit visualization, worked calculation steps, and batch rows preserving source line positions.
- Current exact-head automated CI was previously reported green, but that does not prove manual visual review or multi-step functionality.

## 3. Proposed architecture

### 3.1 Parse grammar / AST

Use Math.js only as a parser/AST candidate, not automatically as the numeric calculation engine.

- Parse input to an AST and inspect every node before evaluation.
- Explicit allowlist initially:
  - Numeric constants (preserve the original literal string, not a JS Number).
  - Parentheses / grouping.
  - Unary plus and unary minus.
  - Binary addition, subtraction, multiplication, division, and power.
  - Named functions only after separate mathematical and precision-rule review.
- Reject assignments, arrays, matrices, object/property access, units, symbols not on the approved constant list, imports, arbitrary function calls, chained property access, and unsupported syntax.
- Apply resource limits: expression character count, AST node count/depth, literal length, exponent magnitude, and function/domain limits.
- Do not call `eval`, `new Function`, or unrestricted expression evaluation.
- AST traversal and evaluation must be deterministic and covered by malicious/invalid-input tests.

Math.js documentation:
- AST nodes and traversal: https://mathjs.org/docs/expressions/expression_trees.html
- Parsing: https://mathjs.org/docs/expressions/parsing.html
- Security: https://mathjs.org/docs/expressions/security.html

### 3.2 Numeric layer

Retain Decimal.js for decimal arithmetic initially, subject to tests.

- Construct decimal values from original decimal strings.
- Retain original literal, value, exact/measured status, and precision metadata separately.
- Do not convert user-entered measurements through JavaScript Number.
- Do not describe 210-digit working precision as exact/unlimited precision.
- Repeating functions/divisions must disclose the finite working precision.
- For powers/logarithms, verify Decimal.js support, argument/domain restrictions, working precision and accuracy before enabling those operations.
- Avoid mixing parser-produced machine Numbers with Decimal values.

Decimal.js documentation:
- https://github.com/MikeMcl/decimal.js
- toSignificantDigits / rounding API: https://github.com/MikeMcl/decimal.js/blob/master/doc/API.html

Math.js BigNumber documentation warns that repeating decimals remain finite approximations; e.g., 1/3 multiplied by 3 does not necessarily return exactly 1 at finite precision. https://mathjs.org/docs/datatypes/bignumbers.html

## 4. Precision model — decision required before production code

Each AST value must carry both:
- A high-precision computational value.
- A measurement-precision descriptor / uncertainty metadata.

Do not derive result precision from the raw numeric value alone.

Conventional base rules:
- Addition/subtraction: reported precision is constrained by the coarsest absolute decimal-place precision.
- Multiplication/division: reported precision is constrained by the fewest significant figures.
- Exact counted quantities and defined conversion factors do not limit precision.
- Keep guard digits internally; do not repeatedly round displayed strings at every AST node.
- Preserve the precision constraint produced by intermediate nodes and propagate it through later operations.
- Final formatting must make trailing significant zeros unambiguous (scientific notation when needed).

**Open scientific-policy gate:** a single simplistic “minimum input significant figures” rule is not sufficient for mixed expressions. The evaluator must preserve the operation-specific precision/uncertainty produced at each node. Before implementing powers, roots, logs, or exact constants, document the chosen textbook convention and test examples against a cited scientific reference. If multiple conventions exist, expose and label the chosen method rather than implying a universal rule.

### 4.1 Rounding modes

Existing behavior defaults to HALF_UP. Add explicit user choice only after a policy and UI are agreed:
- HALF_UP (ties away from zero)
- HALF_EVEN (ties to even)
- Optional other modes only when justified by user need and a clear definition.

Decimal.js supports explicit rounding in `toSignificantDigits(sd, rm)`; do not mutate global Decimal configuration. Tests must include positive and negative exact ties, e.g. 1.25 and -1.25 to 2 significant figures.

### 4.2 Exact values

Do not silently assume that ordinary integer literals are exact; in measurement problems they may be measured values.

Proposed UI/API contract:
- Default numeric literals are measured values (with ambiguity warning retained).
- Allow an explicitly marked exact quantity / constant via UI control or a documented token syntax.
- A small approved constants table (for example pi) can have exact mathematical status, but the displayed decimal approximation still has a computational precision.
- Counted quantities and defined conversion factors must be explicitly marked exact.
- Do not infer exactness from an integer appearance.

## 5. Initial expression scope

### Phase A — required
- +, −, ×, ÷
- Parentheses
- Unary signs
- Standard operator precedence
- Scientific-notation numeric literals
- Arbitrary number of operands within strict resource limits
- Step-by-step AST evaluation and precision trace
- Clear syntax/domain errors

### Phase B — only after policy and validation
- Powers
- Square roots
- log / ln
- Additional functions only where the input precision rule is documented and mathematically defensible.

## 6. Regression fixture set

Raw decimal results below are independently verified with exact rational arithmetic (Wolfram Language); these are not yet the rounded significant-figure answers.

| Expression | Exact/raw result | Purpose |
|---|---:|---|
| `12.13 + 1.72 * 3.4` | `17.978` | precedence + mixed precision |
| `(12.13 + 1.72) * 3.4` | `47.09` | parentheses alter result |
| `(3.18 - 3.0) * 12.11` | `2.1798` | subtraction precision carried into multiplication |
| `1.25` | `1.25` | positive exact tie fixture for rounding |
| `-1.25` | `-1.25` | negative exact tie fixture |
| `1000` | `1000` | must preserve ambiguity warning, not silently assume exact |
| `1.200e3` | `1200` | explicit 4 significant figures |
| `1 / 7` | repeating | disclose finite computational precision |
| `log10(1000)` | `3` | only after base/domain/policy specified |
| `10^2.50` | approximately `316.22776601683796...` | power function + measured exponent precision |

Additional tests:
- Invalid: `1 +`, `(1 + 2`, `1 + 2)`, `1 / 0`, `sqrt(-1)` in real-only mode, unknown names, property access, assignments, arrays, matrices and excessive nesting.
- Security: reject any AST node/function outside explicit allowlist; ensure user-provided expression content is never inserted via innerHTML.
- Resource: reject oversized input / deeply nested / huge exponent expressions without blocking the page.
- Format: preserve trailing zeros and source notation in the explanation; avoid binary floating-point artifacts.
- UX: mobile 320px, keyboard navigation, screen-reader labels, copy/share, readable error feedback.

## 7. Acceptance gates before claiming competitor parity

1. Approved written convention for mixed operations / uncertainty propagation.
2. AST parser security and resource limits implemented.
3. Every fixture has expected raw value, precision trace, final reported value and explanation.
4. Independent numerical cross-checks pass.
5. Unit tests and browser tests pass on the exact PR head.
6. Visual inspection on desktop and 320px mobile is completed.
7. Three exact competitor pages rechecked with representative same-input tests.
8. No regression in existing Count, Round, two-operand operations, Batch Analysis or other site pages.
9. PR remains draft until user reviews preview and explicitly approves; no automatic merge or production deploy.

## 8. Current decision

**Do not install Math.js or change the calculation engine yet.** First implement/validate the AST parser candidate in an isolated experimental branch or local test harness, while preserving Decimal.js as the numeric backend. Resolve the precision-policy gate before any user-facing multi-step result is shipped.

No code implementation is authorized by this research specification alone.
