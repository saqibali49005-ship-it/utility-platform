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


## 9. Verified research checkpoint — 1 December 2026 (latest PR #143 head)

- Active PR #143 still targets `main`, remains open/draft/unmerged, and is mergeable according to GitHub. Current exact PR head at this checkpoint: `1b246b5c32327ac75d598cf24b9ac9a774b6481a`; base: `003140d8f8ed14d8264c247f2c8f937fa3bef9a2`. The PR is 12 commits ahead of base and 0 behind.
- Current changed-file set (9 files): isolated workflow; `calculator/index.html`; `significant-figures-engine.js`; engine and browser tests; vendored Decimal.js 10.6.0 plus MIT licence; `docs/ZEMTOOLS_PROJECT_LOG.md`; this multi-step specification.
- Exact-head GitHub Actions checks were fetched by SHA and jobs inspected:
  - Significant Figures isolated run `46547037710`: completed success; unit tests and focused browser suite actually executed successfully.
  - Foundation Check `46547037529`: completed success; static/catalog validators, engine regression, calculator browser regression, sitewide/navigation/accessibility browser regression and text/developer browser regression completed successfully.
  - Cloudflare preview run `46547037687`: configuration validation and isolated preview deployment/browser suite completed successfully; production `deploy` job was intentionally skipped.
  - This is automated exact-head evidence, not a substitute for human visual inspection at desktop/320px or competitor same-input benchmarking.
- Review threads and review submissions on PR #143 were both empty at the time of check. No human review approval is recorded.
- Current existing `parseExpression()` remains a regular-expression parser for exactly two operands and one allowed operator. It does not parse arbitrary AST expressions, parentheses or precedence. No Math.js dependency or expression UI has been added.
- Context7 (official Math.js documentation, library ID `/josdejong/mathjs`) confirms AST inspection via node types/traversal and warns about parser functions such as `import`, `createUnit`, `reviver`, `evaluate`, `parse`, `simplify`, `derivative` and `resolve`. For the PoC, use Math.js strictly as parser; accept only an explicit node/operator allowlist and perform evaluation recursively with our own Decimal-backed evaluator. Reject implicit multiplication and all unsupported nodes. Do not call AST `.evaluate()`, `.compile()`, JavaScript `eval` or `new Function`.
- Context7 (Decimal.js, library ID `/mikemcl/decimal.js`) reconfirmed cloned constructors, finite configured precision, explicit `toSignificantDigits(sd, rm)`, `toPrecision(sd, rm)`, and HALF_UP/HALF_EVEN rounding mode APIs. Existing calculator modes remain HALF_UP; no global rounding change is authorized.
- Wolfram exact rational evaluation independently verified raw expression fixtures:
  - `12.13 + 1.72 * 3.4 = 8989/500 = 17.978`
  - `(12.13 + 1.72) * 3.4 = 4709/100 = 47.09`
  - `(3.18 - 3.0) * 12.11 = 10899/5000 = 2.1798`
  - `1/7` is repeating; `1/8` terminates.
  These are raw arithmetic values only; final classroom significant-figure answers require the approved precision trace.
- Research confirms an important policy distinction: classroom significant-figure reporting is not formal metrology uncertainty propagation. Mixed operations should preserve per-node operation-specific reporting constraints and guard digits. Do not claim statistical uncertainty propagation without explicit uncertainty and covariance inputs.
- New experimental branch created from this exact PR head: `experiment/sigfig-ast-parser-poc-2026-12-01`. It is separate from PR #143; no calculator/runtime code or dependency was changed by branch creation.
- Next work, in order:
  1. Build only a parser/evaluator proof-of-concept in the experimental branch, not in the PR page.
  2. Keep Phase A limited to numeric constants, parentheses, unary signs, +, −, ×, ÷ and standard precedence. Defer power/functions.
  3. Add strict expression length, AST node count/depth, literal length and exponent limits; reject unsupported AST constructs and implicit multiplication.
  4. Preserve raw numeric literal text so source precision/trailing zeros remain available. Do not round at every intermediate node; maintain a documented per-node classroom reporting trace and guard digits.
  5. Add exact raw-value fixtures and expected precision traces; run malicious input and resource-limit tests.
  6. Reconcile the PoC against current PR #143 engine contract before proposing a targeted PR update. No merge, production deployment, DNS, Cloudflare production setting or edits to locked calculators.
- Manual user review of the preview and same-input benchmarking against SigFigCalculator, Omni Calculator and Pearson remain outstanding. Do not claim competitor parity yet.

- Added implementation-start guard: latest PR #143 head is `1b246b5c32327ac75d598cf24b9ac9a774b6481a`; exact-head Significant Figures, Foundation and Cloudflare preview workflows are now all green. This closes the earlier “checks pending” note for that head, but does not close manual desktop/320px visual QA or competitor benchmark gates. Research-only checkpoint commit: `0b1216ea093a9c2af05bf4ef800c5e180edccf0f` on the separate AST PoC branch.

- Session handover synchronization: canonical project log was updated in commit `d3040a1db5ae3c1678c7eea9a9a1992c884ae31b` on the experiment branch. The standalone multi-step spec carries this exact-head checkpoint; continue with the separate AST parser PoC only. No code or dependencies changed in this documentation synchronization.

- PoC implementation commits: evaluator `301e8bc25564322e4a440f25cb3982fd07b5c133`; acceptance/rejection test harness `6aeba03404eb5836a276bb26f4f681dc85bfad24`. Files are in `experiments/sigfig-ast-poc/`. Implementation is isolated and has not yet been executed in a Node runtime; no pass claim is made until test execution. The harness requires an AST adapter which preserves source numeric literals; tests currently synthesize AST objects and verify evaluator behavior independently of Math.js.

- AST evaluator PoC and synthetic test harness commits: `301e8bc25564322e4a440f25cb3982fd07b5c133` and `6aeba03404eb5836a276bb26f4f681dc85bfad24`. Execution has not yet been performed in Node; no passing-test claim.
- Important adapter gate: preserve each original numeric source token (including trailing zeros and exponent notation). Do not trust a parsed JavaScript Number or ConstantNode.value alone to reconstruct source precision. Verify exact Math.js node positions/source extraction with a pinned version before adapter integration.
- Canonical project-log checkpoint for the PoC: `6d0bb42b373023ca6bf383c2117809a60c8c2c34`. The PoC remains experiment-only; no dependency or product page changed.


## Implementation safety note — verified AST shape and literal spelling (2026-12-01)

Context7's Math.js documentation confirms:
- `ParenthesisNode(content)` stores its nested expression in `content`, not `args`.
- `OperatorNode(op, fn, args, implicit)` uses `args` for operands and `implicit` to distinguish implicit multiplication.
- `ConstantNode` stores a parsed value. Math.js history notes changed `ConstantNode` to hold a value rather than the original stringified literal; node `toString()` is not guaranteed to reproduce the exact source text.

Therefore an evaluator's shape preflight must explicitly traverse `ParenthesisNode.content`, and it must reject unapproved node types before evaluation. Operator function metadata must be allowlisted as well as operator symbols. The prototype now applies these checks.

**Non-negotiable literal rule:** significant-figure counts must use the exact source lexeme as entered, not a formatted AST value. Trailing zeroes and exponent spelling cannot be assumed recoverable from `ConstantNode.value` or AST stringification. A real parser adapter must provide a tested mapping from ConstantNodes to original source spans/token lexemes, and fail closed if a mapping is ambiguous.

Decimal.js clone precision affects arithmetic result precision, including division; explicit output significant-digit rounding can be performed with `toSignificantDigits` or `toPrecision`. Retaining guard digits is not equivalent to defining a classroom significant-figure convention. That policy remains a separate product/math decision and must be declared and tested before integration.


## Source-token binding proof-of-concept (2026-12-01)

Math.js documentation describes `ConstantNode` as holding a parsed `value`, and its history notes that literal string storage was removed. The documented general Node properties do not define a source range/offset API. Therefore the implementation must not assume `node.range`, `node.loc`, `node.raw`, or `node.toString()` preserve exact user-entered numeric text.

An experiment-only adapter now scans the original expression for numeric lexemes (preserving forms such as `1.200`, `.0500`, `1200.`, and `1.20e+03`) and binds them to approved ConstantNodes in traversal order. It rejects non-numeric source tokens, unsupported AST types and implicit multiplication before the custom Decimal evaluator runs.

This is not approved for production until a pinned real Math.js version proves, with automated tests, that ConstantNode traversal order maps exactly to source numeric token order for the complete accepted/rejected grammar, including unary signs, grouping, scientific notation and parser error cases. If any ambiguity exists, fail closed or replace this mapping with a source-position-aware tokenizer.

Math.js syntax docs also highlight special implicit-multiplication precedence behavior. Because implicit multiplication is outside the supported grammar, all implicit OperatorNodes and source tokens beyond digits/decimal/exponent, whitespace, `+ - * / ( )` must be rejected.

The adapter never calls Math.js compile/evaluate and never uses `eval` or `new Function`. It parses to AST and applies the existing custom Decimal arithmetic evaluator only after the restricted shape and token checks.


## Adapter compatibility hardening — variadic Math.js operators (2026-12-01)

The adapter scanner must treat unary signs separately from number lexemes: for `-1.2e-3`, the number token is `1.2e-3` and the unary operator is `-`. Exponent signs remain inside the lexeme. Malformed exponents and identifier suffixes must be rejected rather than partially parsed.

Math.js operator/function documentation identifies variadic `add` and `multiply` equivalents. The experiment adapter therefore normalizes n-ary `+` and `*` into an explicit left-associated binary AST after validating the function metadata. It does not regroup n-ary subtraction or division, which would change arithmetic semantics; those are rejected until actual-parser tests establish the parser's tree form.

This remains a prototype. The adapter's source-order token binding is not accepted as production-safe until it is tested against an exact pinned Math.js release and a broad parser corpus. A synthetic AST does not prove actual Math.js output.
## Parser adapter hardening — source scanner edge cases (2026-12-01)

The source scanner's previous implementation had escaped regular-expression literals incorrectly in the committed source. This could prevent whitespace from being skipped and numeric tokens from being recognized. It also needed to reject malformed exponent prefixes such as `1e+` as a single invalid token instead of letting the parser/scanner treat their suffix as a separate identifier.

The adapter scanner is being narrowed to explicit, testable behavior:
- exact whitespace skipping;
- a full numeric-token grammar with decimal and exponent forms;
- rejecting identifier characters immediately adjacent to a numeric literal;
- preserving unary operator tokens separately from the number lexeme;
- explicit rejection of unsupported token forms before the AST is adapted.

These are parser acceptance/security gates, not cosmetic changes. Tests must include spaces, tabs, newlines, signed scientific notation, incomplete exponent suffixes, identifier suffixes, decimal leading/trailing points, and unsupported operators.


## Decimal.js guard-digit limitation and reporting boundary (2026-12-01)

Context7 confirms decimal.js `precision` and `rounding` apply to all arithmetic results, not only division. Consequently, `Decimal.clone({ precision: 210, rounding: ... })` yields a high-precision finite working approximation; it is not exact rational arithmetic, and a 210-digit configuration does not guarantee 210 correct digits after every possible cancellation-sensitive expression tree.

The implementation should keep three stages distinct:
1. Preserve the input's raw decimal lexemes and their significant-digit metadata.
2. Evaluate the expression with a documented, bounded working precision and record raw intermediate values as approximations where applicable.
3. Apply a separately specified classroom significant-figure reporting convention at output/intermediate display boundaries.

The final reporting policy (including add/subtract decimal-place behavior versus multiply/divide significant-digit behavior, treatment of exact counts/conversion factors, and ties) must be explicitly chosen, sourced and tested. Do not equate Decimal.js constructor rounding with chemistry-class significant-figure propagation, and do not describe either as formal uncertainty propagation without uncertainty/covariance inputs.

## Parser integration validation gate (reconfirmed 2026-12-01)

The experiment remains unvalidated against an authentic Math.js parser. Synthetic AST tests do not establish actual parser output structure, node traversal order, or lexeme mapping. Before any product integration, pin an exact Math.js release, run the adapter tests against `math.parse()` output in Node/CI, and cover chained `+`, chained `-`, chained `*`, chained `/`, precedence, parentheses, unary signs, scientific notation, malformed syntax, and all rejected AST/source forms. Fail closed if numeric token order cannot be proven.


## Compatibility review note — precision and source token mapping (2026-12-01)

Context7's Decimal.js API documentation defines `precision` as the maximum number of significant digits in an operation result; operations including division round to that configured precision. A 210-digit clone provides bounded guard precision, not exact rational results and not a universal guarantee of correct final rounding in expressions with extreme cancellation/conditioning. The product must disclose a finite precision limit and test difficult numerical cases.

Math.js HISTORY documents variadic `OperatorNode` support since version 3.8.0; the adapter may normalize n-ary addition and multiplication only after authentic parser tests confirm the source tree and ordering. It must not regroup n-ary subtraction or division.

The current source lexeme mapping still matches numeric tokens to ConstantNodes in traversal order. This remains unproven against a pinned actual Math.js parser. Require CI tests for precedence, grouping, chained + - * /, unary signs, scientific notation, comments if parser grammar admits them, malformed input, implicit multiplication, functions, symbols, and n-ary ASTs. Fail closed on any mismatch. No production integration is authorized by this note.


## Math.js parser associativity and integer trailing-zero convention (2026-12-01)

Context7's Math.js parser source confirms left-associative nested binary AST construction for chained addition, subtraction, multiplication and division. For example, chained addition is built as `add(add(a,b),c)`, and chained division as `divide(divide(a,b),c)`. Official Math.js v15.3.0 tests render `1+1+1` as `(1 + 1) + 1` and `1/2/3` as `(1 / 2) / 3`. The adapter's primary path should preserve this AST exactly. Any variadic normalization is defensive only, and must never flatten or regroup non-associative operations.

Wolfram's SignificantDigits documentation notes that trailing zeroes in integer values are not significant by default unless an option such as `UseTrailingZeros` is selected; exact integer treatment can also be specified. This reinforces a product rule: use the original input lexeme to count significant figures, and label exact counts/conversion factors explicitly. Do not infer exactness or trailing-zero significance from a parsed JavaScript number alone.

Decimal.js arithmetic precision applies after each arithmetic method call. Thus raw trace values are high-precision Decimal approximations, not exact rationals; they must be distinguished from the final classroom significant-figure report.


## Current parser/precision verification checkpoint (2026-12-01)

Context7 source and test evidence confirms Math.js's parser produces nested left-associative binary OperatorNodes for chained arithmetic. The custom adapter must preserve the actual binary tree: `add(add(a,b),c)`, `subtract(subtract(a,b),c)`, `multiply(multiply(a,b),c)`, and `divide(divide(a,b),c)`. Parser formatting tests cited by Context7 include Math.js v15.3.0, but the project's actual integration version is not yet pinned.

Decimal.js precision and rounding are applied to every arithmetic result. A 210-digit clone is a finite high-precision work context; it is not exact rational arithmetic and is not guaranteed to retain 210 correct digits after all cancellation-sensitive chains. Final significant-figure formatting must be a separate stage.

Wolfram reference fixtures: `(3+2)*5-4/2=23`; `10/3=3.333...`; `0.1+0.2-0.3=0`; `1.5*2+3/4=3.75`. These validate raw arithmetic only; they do not decide the classroom rounding convention.

Wolfram's SignificantDigits documentation treats trailing zeroes in integer values as convention/option-dependent. Therefore source lexemes are authoritative for measured input values, and exact count/defined conversion factors need explicit metadata or user-facing rules.

**Gate not closed:** no real Math.js parser dependency is pinned and no Node tests have run. Do not merge or integrate until a pinned parser test harness proves AST structure, token mapping, all accepted/rejected input cases, and raw Decimal result fixtures.


## Numerical stability and parser pin candidate (2026-12-01)

Context7 parser source/test evidence references Math.js v15.3.0 and confirms left-associative nested binary ASTs for chained arithmetic. Use `mathjs@15.3.0` as an experiment-only pin candidate for the next real-parser CI gate; do not treat this as already pinned or validated. Repo's vendored Decimal.js is 10.6.0, which matches Context7's current package identity.

Decimal.js rounds every arithmetic result to its configured significant-digit precision and rounding mode. Its documented maximum precision is 1024; the existing 210-digit clone is finite working precision and is not exact rational math. A cancellation-sensitive regression is mandatory: direct decimal-string evaluation of `0.1 + 0.2 - 0.3` should yield exact Decimal zero, while binary JS Number arithmetic can leave a residual around (5.55\times10^{-17}). Never coerce raw numeric lexemes through JavaScript Number before constructing Decimal.

Wolfram fixture values: `(3+2)*5-4/2=23`; `10/3) repeats; `1/3+2/7=13/21); `(1.20*10^3)+(3.00*10^2)=1500`. These are raw-value checks, not final sig-fig reporting rules. Trailing-zero significance and exact-count treatment remain explicit policy choices.
