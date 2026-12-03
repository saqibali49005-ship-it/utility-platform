# Significant Figures Calculator — Acceptance Matrix & AST Gate
**Date:** 2026-12-01
**Status:** Research/acceptance specification only; no production implementation.
**Base:** `1b246b5c32327ac75d598cf24b9ac9a774b6481a`
**Branch:** `experiment/sigfig-acceptance-matrix-2026-12-01`
**Scope:** Significant Figures Calculator only.

## 1. Verified current state
- PR #143 remains open, draft and unmerged.
- Exact head at the start of this checkpoint: `1b246b5c32327ac75d598cf24b9ac9a774b6481a`.
- Exact-head GitHub Actions runs: Significant Figures isolated run `46547037710` success; Foundation Check `46547037529` success; Cloudflare Production Deploy run `46547037687` success for validation/isolated preview, with production job skipped.
- Isolated test job executed engine unit tests and browser tests successfully.
- Foundation executed static/catalog validators, selected unit tests, calculator browser regression, text/developer browser regression, sitewide/navigation/accessibility browser regression and final validation successfully.
- Cloudflare validated sanitized preview artifact, deployed isolated Pages preview and ran selected browser regression successfully; production deploy was skipped as intended.
- Preview URL: https://pr-143.zemtools-public-preview.pages.dev
- None of these automated checks constitutes manual screenshot/visual inspection or a same-input external competitor benchmark.
- Current PR changed nine files, including calculator page, engine, tests, vendor Decimal.js 10.6.0 and docs. No production/main/DNS changes.

## 2. External references and tool verification
- OpenStax Chemistry 2e measurement/significant figures: https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision
- Pearson Chemistry guide (carry guard digits, round final): https://www.pearson.com/channels/intro-to-chemistry/study-guides/significant-figures-in-calculations-multiplication-division-addition
- Pearson general chemistry page (stepwise worked convention): https://www.pearson.com/channels/general-chemistry/learn/jules/ch-1-intro-to-general-chemistry/significant-figures-in-calculations
- Chemistry LibreTexts (guard digits/final reporting): https://chem.libretexts.org/Courses/Mendocino_College/Introduction_to_Chemistry_%28CHM_200%29/01%3A_Introduction_to_Chemistry_and_Measurement/1.05%3A_Significant_Figures_in_Calculations
- NIST TN 1297 law of uncertainty propagation: https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty
- NIST TN 1297 combined standard uncertainty: https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty
- Math.js AST guide: https://mathjs.org/docs/expressions/expression_trees.html
- Math.js parser security: https://mathjs.org/docs/expressions/security.html
- Decimal.js documentation: https://mikemcl.github.io/decimal.js/
- Wolfram SignificantDigits reference: https://resources.wolframcloud.com/FunctionRepository/resources/SignificantDigits/
- Context7 verified Math.js exposes AST nodes and traversal; security documentation recommends disabling sensitive parser functions. Math.js must be parser-only; custom recursive evaluator should evaluate a strict node allowlist.
- Context7 verified Decimal.js `Decimal.clone({precision, rounding})`, explicit `toSignificantDigits(sd, rm)` and `toPrecision(sd, rm)`; arithmetic results are rounded at configured precision. Working precision is finite, not mathematically exact for recurring results.
- Decimal.js modes: HALF_UP (4) ties away from zero; HALF_EVEN (6) ties to even. Existing standalone UI uses HALF_UP. OpenStax documents ties-to-even. Do not silently change current standalone behavior; any new expression-mode convention must be named/visible.

## 3. Independently checked raw arithmetic (exact ratios, not machine floats)
| Fixture | Exact rational raw result | Decimal |
|---|---:|---:|
| (8.12/2 - 6.5) * (2.920+1.11) | -24583/2500 | -9.8332 |
| (12.11 - 12.0) * 3.42 | 1881/5000 | 0.3762 |
| (100.0 - 99.9) * 2.50 | 1/4 | 0.25 |
| (1.234 + 2.1) * 3.456 | 180036/15625 | 11.522304 |
| (1.234 * 2.1) + 3.456 | 30237/5000 | 6.0474 |
| 12.13 + 1.72 * 3.4 | 8989/500 | 17.978 |
| (12.13 + 1.72) * 3.4 | 4709/100 | 47.09 |

Wolfram checked exact integer ratios for these raw values. Raw values are not final significant-figure answers; final reports depend on the declared classroom convention and precision trace.

## 4. Acceptance matrix for current standalone modes
| ID | Mode | Input | Expected |
|---|---|---|---|
| COUNT-01 | Count | 0.004560 | 4 significant figures |
| COUNT-02 | Count | 1.20e3 | 3 significant figures |
| COUNT-03 | Count | 1.200e3 | 4 significant figures |
| COUNT-04 | Count | 1002 | 4 significant figures |
| COUNT-05 | Count | 1200 | ambiguous input, do not silently infer |
| COUNT-06 | Count | 1200. | 4 significant figures |
| COUNT-07 | Count | 0.000 | one significant zero by documented zero convention |
| ROUND-01 | Round | 1.25 to 2 SF | 1.3 under HALF_UP |
| ROUND-02 | Round | -1.25 to 2 SF | -1.3 under HALF_UP |
| ROUND-03 | Round | 2.675 to 3 SF | 2.68 exact decimal HALF_UP |
| ROUND-04 | Round | 9.996 to 3 SF | 1.00e+1 |
| ROUND-05 | Round | 99.96 to 3 SF | 1.00e+2 |
| ROUND-06 | Round | 92.85 to 3 SF | 92.9 HALF_UP; 92.8 HALF_EVEN (must be labelled) |
| ROUND-07 | Round | 92.75 to 3 SF | 92.8 HALF_UP and HALF_EVEN |
| ADD-01 | Add | 12.11 + 18.0 | raw 30.11; report 30.1 |
| ADD-02 | Subtract | 100.0 - 99.9 | raw 0.1; report 0.1 |
| MUL-01 | Multiply | 2.50 * 4.0 | raw 10; report 1.0e+1 (2 SF) |
| DIV-01 | Divide | 1 / 8 | exact terminating decimal 0.125 before precision rule |
| DIV-02 | Divide | 1 / 69 | recurring; disclose finite working precision, then report by operands |

The engine's existing tests already include most of these. This matrix is a regression/acceptance baseline, not a request to rewrite passing modes.

## 5. Multi-step expression fixtures — precision trace still requires adjudication
Use exact decimal strings; do not construct decimal fixtures as JavaScript Number literals.
| ID | Expression | Exact raw result | Purpose |
|---|---|---:|---|
| MIX-01 | (8.12 / 2 - 6.5) * (2.920 + 1.11) | -9.8332 | Published Pearson worked example; guard-digit final answer reported -9.8 under its classroom trace |
| MIX-02 | (12.11 - 12.0) * 3.42 | 0.3762 | subtraction decimal-place constraint followed by multiplication |
| MIX-03 | (100.0 - 99.9) * 2.50 | 0.25 | severe cancellation followed by multiplication |
| MIX-04 | (1.234 + 2.1) * 3.456 | 11.522304 | mixed add then multiply |
| MIX-05 | (1.234 * 2.1) + 3.456 | 6.0474 | mixed multiply then add |
| MIX-06 | 12.13 + 1.72 * 3.4 | 17.978 | precedence |
| MIX-07 | (12.13 + 1.72) * 3.4 | 47.09 | parentheses change result |

**Open policy issue:** written chemistry references support operation-specific significant-figure rules and show both carry-guard-digit/final-only and stepwise worked-answer conventions. They do not define a universally agreed numerical transform from a rounded decimal-place intermediate (especially near cancellation) into a later multiplication/division precision descriptor. Do not invent a generic uncertainty bound. For Phase A, either:
1. expose one clearly named classroom convention with sourced examples and approved trace fixtures; or
2. restrict multi-step expressions to only those cases whose precision propagation has an approved rule and explain the unsupported case.
Do not claim formal uncertainty propagation. NIST formal uncertainty propagation requires input uncertainties and covariance assumptions.

## 6. Exact quantities
- Plain integer syntax must not automatically mean an exact count.
- Counted quantities and defined conversion factors can be exact only when explicitly marked/provenanced (e.g. 12 counted eggs; defined 1 in = 2.54 cm).
- Ordinary measured quantities remain measured even if entered as an integer.
- Exactness must be explicit in UI/AST metadata; do not infer from appearance.

## 7. AST parser acceptance/security
- Math.js only parses; do not call unrestricted `node.compile()`, `evaluate()`, JS `eval`, or `new Function`.
- Validate every AST node; recursively evaluate with a custom Decimal.js engine.
- Allow only ConstantNode, ParenthesisNode, unary +/-, and binary +, -, *, / in initial Phase A. Consider power only after rule review.
- Reject SymbolNode, FunctionNode, AssignmentNode, ArrayNode, AccessorNode, IndexNode, ObjectNode, units, implicit multiplication, unknown nodes/operators.
- Preserve numeric token source as decimal text. Verify the parser does not lose original literal spelling/scale; if it normalizes to Number, build a token-preserving lexer/side-channel or use another safe parser design rather than accept precision loss.
- Resource caps: expression length, AST node count, nesting depth, individual literal length and exponent magnitude. Fail fast with user-readable errors.
- Never render raw input via innerHTML.
- Test malicious/unsupported inputs: assignment, function injection, property access, arrays, matrices, import/createUnit/reviver, unknown symbols, implicit multiplication, unmatched parentheses, deep nesting, huge exponent, giant literal, division by zero.
- Document the exact Math.js version, license, client bundle size and any newly added dependency before implementation.

## 8. Rounding-policy decision
- Preserve existing standalone HALF_UP behavior unless a separately approved UX change is made.
- OpenStax classroom rule supports HALF_EVEN; make rounding convention visible and consistent for the new expression mode.
- Decimal.js clone supports both modes; pass explicit rounding to final formatting calls. Do not mutate shared/default global constructor.
- Include signed midpoint tests with retained-even and retained-odd digits.

## 9. UI/competitor/release gates
- Compare ZemTools against sigfigscalculator.com, Omni Calculator and Pearson with the same 10–15 inputs, including ambiguous zeros, exponent notation, signed ties, carry, +/-, ×/÷, invalid parsing and a mixed-operation example.
- Record raw output, reported output, warnings, steps, number of interactions, mobile behavior and screenshot for each competitor.
- Inspect ZemTools preview at desktop and exactly 320px width; verify no horizontal overflow, all tabs/input labels/result panels, batch table responsiveness, keyboard access, focus and console/network errors.
- Inspect 320px mobile specifically for the historical table layout failure (table-row vs grid) and confirm actual computed layout.
- Re-run exact-head unit/browser/Foundation/Cloudflare preview checks after any implementation change.
- Keep PR #143 draft/open/unmerged. No merge, main change, production deploy, DNS or Cloudflare production setting change without explicit user approval.
- Locked calculators (Wire Size, Time Calculator, Business Hours Calculator) remain untouched.

## 10. Current outcome
This checkpoint provides a researched, exact-raw arithmetic fixture matrix and a strict parser design. It does **not** authorize merging PR #143, deploying to production, or claiming competitor-leading status. The precision-trace policy for cancellation must be adjudicated before enabling general mixed expressions.


## 11. Prototype contract (next isolated implementation slice)

### 11.1 Parser boundary
- Parser package candidate: Math.js, pinned to a reviewed stable version and MIT licence.
- Parser output must be inspected as AST; do not execute the compiled tree.
- Parse input plus a token-preserving numeric lexeme scan. Math.js parser ConstantNode.value may be represented as a number and is not by itself accepted as the authoritative source decimal string. Map source numeric tokens to AST constants in lexical order only after parser/lexer token correspondence tests pass; if mapping is ambiguous, reject the expression.
- AST supported Phase-A nodes:
  - ConstantNode: only a numeric literal whose original source lexeme is matched and validated by the strict decimal/scientific-notation grammar.
  - ParenthesisNode: evaluate its contained expression.
  - OperatorNode with implicit === false, args.length === 1, op + or -: unary signs.
  - OperatorNode with implicit === false, args.length === 2, op one of +, -, *, /: binary arithmetic.
- Reject all other node types, operators, implicit multiplication and implicit function syntax. In particular reject SymbolNode, FunctionNode, AssignmentNode, ArrayNode, MatrixNode, AccessorNode, IndexNode, ObjectNode, RangeNode, ConditionalNode, Unit-related nodes and unknown future node types.
- Resource guardrails: max 256 characters; max 64 AST nodes; max nesting depth 16; max 64 characters per numeric token; exponent absolute value <= 1000; max 32 operands. These are conservative prototype caps, not production performance guarantees. Add tests for each boundary and one over the limit.
- The evaluator recursively visits children and performs only Decimal.js operations. It returns raw value, source lexeme, operation trace and an explicit precisionStatus of unresolved until the approved precision-propagation policy is implemented.
- It must not produce a final reported sig-fig value for mixed operations with unresolved precision semantics. Display raw arithmetic preview only in development fixtures, not in user-facing production calculator.
- Security rule: no eval, new Function, AST compile/evaluate, arbitrary scope, user-provided HTML, or dynamic property access.
- Build must pin Math.js version and report actual minified/gzip bundle size before approving runtime dependency. Prefer a development-only proof of concept first.

### 11.2 Raw-only prototype fixture expectations
| ID | Expression | Raw exact result |
|---|---|---:|
| AST-01 | 12.13 + 1.72 * 3.4 | 17.978 |
| AST-02 | (12.13 + 1.72) * 3.4 | 47.09 |
| AST-03 | -(1.25 + 2.75) / 2 | -2 |
| AST-04 | 1 / 8 | 0.125 |
| AST-05 | 1 / 69 | recurring; finite Decimal working result |
| AST-06 | (8.12 / 2 - 6.5) * (2.920 + 1.11) | -9.8332 |

The prototype is successful only if numeric raw outputs match Decimal.js string fixtures, source token preservation is demonstrated for every literal, and unsupported AST node tests reject by default. Precision reporting intentionally remains unresolved for mixed operations.

### 11.3 Proposed prototype-only module shape
- parseExpressionToSafeAst(source, parser) validates source limits, parses, traverses and returns a small immutable internal AST. It retains each numeric token's original source string; parser node values are never used as source precision metadata.
- evaluateSafeAst(ast, DecimalCtor) recursively evaluates only the internal node types and returns Decimal values plus a calculation trace.
- validateExpressionLimits(source, astStats) rejects over-limit input before evaluation.
- Tests must cover precedence, parentheses, unary operators, division by zero, repeated division, scientific notation, malformed grouping and all prohibited syntax families.
- No frontend wiring, runtime dependency or calculator page integration in this prototype slice.

## 12. Current follow-up status
- Context7 confirms Math.js OperatorNode exposes op, fn, args, implicit; AST traversal visits every node. Math.js security guidance recommends disabling import/createUnit/reviver and related parser/evaluation functions. We will not compile or evaluate AST.
- Context7 confirms Decimal.js clone settings are independent; arithmetic results are rounded to constructor precision; explicit rounding is available through toSignificantDigits(sd, rm) / toPrecision(sd, rm). Existing standalone HALF_UP contract stays unchanged.
- Wolfram exact-ratio checks reconfirm raw results in section 3. Wolfram output cannot determine classroom precision-trace policy or formal uncertainty propagation.
- This prototype contract does not authorize a runtime dependency, page integration, production change, PR #143 modification, merge or deployment. Implement only in an isolated experiment branch after confirming pinned Math.js package version, licence, source-token preservation approach and local test tooling.


## 13. Isolated parser prototype — implementation slice (2026-12-01)

- Chosen implementation: a small source-token-preserving recursive-descent parser, not Math.js. The accepted grammar is numeric literals, parentheses, unary +/- and binary + - * / with standard precedence.
- Reason: Math.js documentation shows ConstantNode holds a value and traversal exposes that value; original decimal spelling (1.20 vs 1.200) is not a trustworthy measurement-precision source.
- The prototype stores each original numeric lexeme string in an immutable internal AST and passes those strings directly to Decimal.js. It does not use eval, Function, Math.js, AST compilation, page integration or dynamic evaluation.
- Raw-only fixtures cover precedence, grouping, unary signs, decimal/scientific lexeme fidelity, exact terminating divisions and a recurring-division status of unresolved. Division by zero and unsupported symbols/functions/powers/implicit multiplication/arrays/accessors/relations/assignments/strings are rejected.
- Resource limits: 256 source characters, 64-character numeric lexemes, exponent magnitude 1000, maximum 32 operands, 64 internal nodes and nesting depth 16. These are prototype caps, not performance guarantees.
- Mixed-expression significant-figure precision remains unresolved. The prototype always returns precisionStatus=unresolved and reportedValue=null; it is not wired into the user-facing calculator.
- Decimal.js license discrepancy found for review: vendored file and separate MIT notice both state 2025 copyright. Verify original upstream LICENSE and package provenance before release; no license file altered.
- Files added on this experiment branch only: significant-figures-expression-prototype.js and tests/significant-figures-expression-prototype.test.mjs. No changes to PR #143, main, calculator UI, production or locked pages.


## 14. Mixed-operation precision policy adjudication (2026-12-01)

### 14.1 Evidence-backed classroom convention
- Pearson's mixed-operations guidance explicitly says to follow order of operations, apply the appropriate sig-fig/decimal-place rule at each step, carry extra digits through intermediate steps, and round only the final answer. This is the selected named classroom convention for a future mixed-expression mode.
- OpenStax Chemistry 2e independently states the base rules: addition/subtraction uses the least number of decimal places; multiplication/division uses the fewest significant figures; ties are rounded to even. It explains that counted quantities and defined conversion factors are exact, whereas measured quantities carry uncertainty.
- This supports a deterministic classroom mode, not a claim that significant-figure arithmetic is a complete formal uncertainty propagation method.

### 14.2 Implementation interpretation
- Parse the expression into an AST and preserve each input lexeme exactly (already done in the isolated prototype).
- Evaluate the central/raw arithmetic using Decimal.js without intermediate rounding (the prototype's 210-digit precision context is only a computational working setting, not measurement precision).
- During a separate precision-trace pass, apply each operation's classroom reporting constraint to a displayed/propagated precision descriptor:
  - + / -: limit the result's decimal-place position to the least precise operand's decimal-place position.
  - * /: limit the result's significant-figure count to the least-precise operand's count.
  - Parentheses and operator precedence determine which operation's operands are combined first.
- Keep guard digits in the underlying raw value for downstream arithmetic; do not replace raw central values with rounded display values. Report only once at the final expression boundary.
- Important open technical question: when a + or - node creates an intermediate result that is later multiplied/divided, representing the decimal-place constraint as a reliable significant-figure bound can be ambiguous, especially with cancellation and a result near zero. The current evidence supports the educational stepwise convention and guard digits, but does not provide a sufficiently formal universal conversion rule for all such cases. Therefore the first mixed-operation feature must either:
  1. use a documented deterministic descriptor propagation rule with explicit examples and warnings for cancellation-sensitive cases; or
  2. reject/label ambiguous chains until a standards-backed interpretation is approved.
- Do not infer a result uncertainty interval or standard uncertainty from significant-figure counts alone.

### 14.3 Formal uncertainty is a separate feature
- NIST TN 1297 Appendix A defines the law of propagation of uncertainty for Y=f(X1,...,XN). It requires input standard uncertainties, sensitivity coefficients (partial derivatives), and covariance terms. These are not derivable from a numeric string's significant-figure count alone.
- Thus this calculator remains a classroom significant-figures tool. A future uncertainty propagation mode would need explicit uncertainty values/distributions and correlation assumptions; it must not be silently conflated with classroom sig-fig rules.

### 14.4 Verified exact arithmetic fixtures
Wolfram Language was run with exact rational operands, avoiding machine-float representation noise:
| Expression | Exact result |
|---|---:|
| (8.12/2 - 6.5) * (2.920 + 1.11) | -24583/2500 = -9.8332 |
| (12.11 - 12.0) * 3.42 | 1881/5000 = 0.3762 |
| (100.0 - 99.9) * 2.50 | 1/4 = 0.25 |
| (1.234 + 2.1) * 3.456 | 180036/15625 = 11.522304 |
| (1.234 * 2.1) + 3.456 | 30237/5000 = 6.0474 |
| 12.13 + 1.72 * 3.4 | 8989/500 = 17.978 |
| (12.13 + 1.72) * 3.4 | 4709/100 = 47.09 |

### 14.5 Source references
- Pearson mixed-operations guidance: https://www.pearson.com/channels/intro-to-chemistry/study-guides/significant-figures-in-calculations-multiplication-division-addition
- OpenStax Chemistry 2e 1.5: https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision
- NIST TN 1297 Appendix A: https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty

### 14.6 Gate outcome
- Adopt Pearson's named "classroom stepwise / guard-digit convention" as the candidate mode for mixed expressions.
- Do not label it as NIST uncertainty propagation or a universal physical uncertainty model.
- Do not enable final mixed-expression output yet. The precision-descriptor propagation and cancellation fixtures must be coded and tested separately before any UI integration.

## 15. Precision-trace prototype — current limits and guardrails

- Input measurement metadata is taken from the original numeric lexeme, not Decimal.js decimalPlaces(), because Decimal.js removes insignificant trailing fractional zeros in its value-based metadata.
- Addition/subtraction nodes propagate a decimal-place bound; multiplication/division nodes propagate a significant-figure bound. Raw decimal values remain unrounded as guard digits for subsequent nodes.
- When a final node has a decimal-place bound, the prototype now formats that final result to the constrained place, retaining trailing zeros (e.g. 1.20 + 1.200 -> 2.40). When the final node has a significant-figure bound, it formats by that count.
- The candidate display rounding mode for this mixed classroom mode is HALF_EVEN, consistent with OpenStax's stated convention. Wolfram's exact half-step examples were evaluated: 2.605 to hundredths -> 2.6; 2.615 -> 2.62.
- Cancellation is flagged when an addition/subtraction result magnitude falls below its propagated decimal-place quantum, or the central result is exactly zero. The prototype returns review-required and suppresses a final report for these cases. This is a conservative heuristic, not a formal uncertainty interval or guaranteed bound.
- A mixed expression whose last operation is multiplication/division but that contains an earlier place-bound addition/subtraction may still produce a provisional significant-figure report when no cancellation warning is triggered. This is a named classroom-policy experiment; it must be tested against authoritative worked examples before UI release.
- Known open case: 1.20 + 1.200 has a place-bound result; final value is formatted as 2.40. If that sum is later multiplied/divided, conversion of decimal-place-limited precision into a downstream significant-figure descriptor remains a classroom convention with edge cases; do not treat as formally derived uncertainty.
- inputPrecisionDescriptor currently treats all numeric tokens as measured; explicit exact-count or defined-factor syntax is not yet implemented. Do not imply exact-quantity override is available.
- Prototype uses a 210-significant-digit Decimal clone. This is computational working precision, not measurement precision. Division can be repeating and raw output is finite Decimal precision.
- Release blockers: run actual Node tests / CI on exact branch head; verify test correctness; expand cancellation and mixed chain fixtures; decide exact-value input syntax; verify final formatting including exponent notation, trailing zeros, zero and negative zero; review the vendor licence against the upstream 10.6.0 release. No frontend or production wiring.
## 16. Independent audit findings and correction (2026-12-01)

- Context7 Decimal.js documentation confirms: `toFixed(dp, rm)` emits exactly dp fractional digits and preserves trailing zeros; `toDecimalPlaces(dp, rm)` rounds the value; `toSignificantDigits(sd, rm)` rounds to sd significant digits; `ROUND_HALF_EVEN` is mode 6 and ties go to the even neighbor. Decimal.js arithmetic rounds calculation results to the cloned constructor precision; direct source strings avoid JS Number input conversion.
- Wolfram checks for exact decimal midpoints: 2.605 to 2 decimal places -> 2.6; 2.615 -> 2.62; -2.605 -> -2.6; -2.615 -> -2.62. This is consistent with half-even for positive and negative inputs. Wolfram's exact rational fixtures also confirm the raw arithmetic test values.
- Audit defect found: a decimal-place-bounded intermediate node could be used as if it already had a significant-figure count by a later multiplication/division node. This is not a justified general conversion. The prototype now creates a mixed-place-and-significant-bound descriptor and returns review-required with no reported value for such expressions.
- Corrective test fixtures now require review-required for 12.13 + 1.72 * 3.4 and (12.13 + 1.72) * 3.4, while standalone addition can still report by decimal place and standalone multiplication/division can report by significant figures.
- GitHub workflow has only pull_request and workflow_dispatch triggers. The experiment branch is not a PR and the GitHub connector has no workflow-dispatch action exposed, so no actual CI run can be claimed yet. The prior empty workflow-run result is expected from that trigger configuration, not evidence of a passing test.
- Further tests added for negative half-even ties, carry across 9s, exact cancellation, negative arithmetic, and scientific-notation output. These are authored tests, not yet executed on GitHub Actions.
- Release remains blocked until a draft PR is intentionally opened for CI, exact-head checks pass, test logic is reviewed, and the classroom policy is tested against independent textbook worked examples. No frontend or production wiring.

## 17. CI precision-trace corrections (2026-12-01)

- Exact-head prototype CI exposed a cancellation threshold boundary: `100.0 - 99.9` produces a central result equal to one decimal-place quantum. The conservative guard now flags values less than or equal to that quantum, not only values strictly below it. This is a heuristic review gate, not a formal uncertainty interval.
- Ambiguous integer trailing zeros are now marked as `ambiguous-measured-literal` (e.g. `1200`) unless a decimal point or exponent explicitly communicates scale. Arithmetic involving an ambiguous literal remains `review-required`; `1200.` and `1.20e3` carry explicit scale.
- Mixed place-bound then significant-figure operations remain review-required. The conflicting fixture that previously expected `40.` for `(10.0 + 10.0) * 2.0` was corrected to match the already documented conservative policy.
- These corrections are limited to the isolated experiment branch. Negative decimal-place output formatting, trailing-zero-preserving significant-figure output, and final end-to-end CI verification remain open release gates.


## 18. Regex correction from exact-head CI audit (2026-12-01)

- Exact-head run #16 revealed that the first ambiguous-integer regex was committed with an extra escape layer. It therefore failed to recognize ordinary integer strings such as `1200`.
- Replaced the pattern with an explicit ASCII digit class `^[0-9]+0+$` to avoid backslash-escaping ambiguity in the GitHub contents API write path.
- A fresh exact-head prototype CI run is required. Prior run #16 remains a failure and must not be described as passed.


## 19. Cancellation comparison hardening (2026-12-01)

- The cancellation boundary is now evaluated using Decimal.js `comparedTo()` directly instead of a convenience predicate. Values equal to or below the decimal-place quantum are flagged `cancellation-sensitive`.
- Context7 confirms `comparedTo(n)` returns 0 for equal Decimal values and -1/+1 for lower/higher values, avoiding JavaScript Number conversion.
- The purpose is conservative suppression of ambiguous near-limit subtraction cases, not a mathematically complete error/covariance model.
- New exact-head CI is required; previous prototype runs #16 and #19 remain failures.


## 20. Operator-precedence fixture correction (2026-12-01)

- Exact-head diagnostic confirmed the cancellation boundary now correctly returns `review-required` for `100.0 - 99.9` and the diagnostic includes a cancellation warning.
- The next failing fixture was incorrect: `12.13 + 1.72 * 3.4` follows standard precedence, so multiplication occurs first and the final operation is addition. It therefore has a decimal-place bound and is provisionally `place-bound-only` under this prototype (unless a cancellation warning exists); it must not be labelled an unresolved mixed chain.
- The test was corrected to expect a final classroom reportable bound for this precedence case, while parenthesized `(12.13 + 1.72) * 3.4` remains review-required because it feeds a decimal-place-bound intermediate into multiplication.
- Diagnostics were added temporarily to the prototype tests to expose precision descriptors and warnings; remove these temporary logs before the next candidate review.
- CI needs a fresh exact-head run. Earlier failing runs remain historical failures.


## 21. Diagnostic cleanup (2026-12-01)

- Removed temporary CI diagnostic logging from the acceptance test file after confirming the cancellation trace. The permanent tests retain assertions without logging precision internals.
- Latest test branch has no frontend integration; it remains an isolated expression/precision-trace experiment.


## 22. Precedence fixture final alignment (2026-12-01)

- The test suite previously retained a stale second assertion expecting a null output for `12.13 + 1.72 * 3.4`, even after its status was corrected.
- Under the implemented AST precedence, `1.72 * 3.4` is evaluated first, then the final addition is rounded to the limiting decimal place (two decimal places from `12.13`). The correct display is `17.98` (HALF_EVEN; raw value 17.978), with a decimal-place-bound status.
- Parenthesized `(12.13 + 1.72) * 3.4` remains review-required because a place-bound addition feeds multiplication. This is a conservative prototype policy, not a general formal uncertainty result.
- The next CI run is the acceptance point for this fixture correction. Earlier CI failures are historical and not overwritten.


## 23. Final formatting fixture adjustment (2026-12-01)

- Decimal.js `toFixed(dp, rm)` pads zeros only to the specified decimal-place count. The expression `12.13 + 1.72 * 3.4` produces a raw value 17.978; since the limiting addition operand `12.13` has two decimal places, the correct output is `17.98`. The previous test assertions of `18.0` and `18` were incorrect.
- Review note: the descriptor's decimalPlaces is derived from operands, not the number of significant figures. A correct formatter must keep two fractional places for this case. Confirm the test fixture before trusting the value.


## 24. Final test precision correction (2026-12-01)

- Corrected the precedence output assertion to `17.98`: multiplication first gives 5.848, then addition gives raw 17.978, and the addition decimal-place rule rounds to hundredths.
- The spec now consistently records the same answer. No production UI behavior is changed; this is an isolated expression precision-trace test fixture.


## 25. Decimal-place formatter implementation correction (2026-12-01)

- The CI output `18` for a two-decimal-place addition showed that the prior formatter's intermediate `toDecimalPlaces()` call had removed requested fractional scale before `toFixed()` formatting was applied in this execution path.
- Updated the formatter to call Decimal.js `toFixed(decimalPlaces, roundingMode)` directly for nonnegative decimal-place bounds. This API both rounds and emits exactly the requested fractional digit count.
- For negative decimal-place bounds, the prototype scales by the corresponding power of ten, rounds to integer places using HALF_EVEN and scales back. This avoids passing a negative place argument into Decimal.js APIs that reject negative decimalPlaces. Output remains integer notation; scientific-notation precision signaling for such cases still needs dedicated review.
- Added formatting fixtures for `17.978 -> 17.98`, `2.4 -> 2.40`, carry to `10.00`, and exponent notation plus decimal addition.
- Next exact-head prototype CI determines whether the formatting fix is correct end-to-end. Earlier CI failures remain historical.


## 26. Addition/subtraction precision propagation defect (2026-12-01)

- Exact precision-trace diagnostic showed the mixed precedence case `12.13 + 1.72 * 3.4` receiving a `decimalPlaces: 0` bound because `Math.min(2, null)` coerced `null` to zero. The multiplication result has a significant-figure descriptor and no decimal-place descriptor.
- Addition/subtraction precision now ignores null decimal-place metadata when one operand came from multiplication/division. It uses the available decimal-place bound(s) only; if neither operand has one, the conservative fallback needs explicit tests.
- The diagnostic logging helper remains only in the isolated prototype module for testability; temporary console output was removed from the acceptance test suite.
- The formatter was not the root cause for the `17.978 -> 18` result. The upstream descriptor's decimalPlaces had been incorrectly set to 0. The formatter still uses Decimal.js `toFixed(dp, rm)` for nonnegative dp and scaled rounding for negative dp.
- New exact-head CI must pass before the change can be considered stable.


## 27. Zero-valued decimal literal precision (2026-12-01)

- The next exact-head CI fixture exposed that `0.000` had been assigned one significant figure because leading-zero stripping left an empty digit string and the fallback always returned 1.
- Updated the source-lexeme precision descriptor to follow the acceptance matrix's explicit all-zero convention: `0.000` counts as one significant zero while retaining its three decimal-place position for addition/subtraction. Plain `0` is also one significant zero.
- Added descriptor regression tests and removed temporary carry diagnostic logging.
- This zero-literal convention follows the acceptance matrix's explicit COUNT-07 convention; it does not add exact-value syntax or imply formal uncertainty propagation.
- Exact-head CI still required.


## 28. Corrected carry test input (2026-12-01)

- The carry test initially used `9.996 + 0.000` but expected `10.00`. This is inconsistent: `0.000` carries a three-decimal-place bound, so the raw sum `9.996` remains `9.996`.
- The test now includes both `9.996 + 0.000` (three decimal places, output `9.996`) and `9.996 + 0.00` (two decimal places, output `10.00`). This keeps the carry case aligned with the operation-specific decimal-place rule.
- The duplicate carry assertion was replaced with the three-decimal-place control case so both rounding outcomes are covered.
- This is a fixture correction, not an alteration of the operation-specific classroom decimal-place rule.


## 29. Final zero convention and carry test alignment (2026-12-01)

- Reconciled the implementation with the acceptance matrix's explicit `COUNT-07` rule: all-zero decimal strings such as `0.000` count as one significant zero, but retain the written decimal-place position (`decimalPlaces: 3`) for addition/subtraction.
- Added paired carry fixtures: `9.996 + 0.000` -> `9.996`; `9.996 + 0.00` -> `10.00`.
- Removed temporary precedence diagnostic console output from the test suite. Only assertions remain.
- Exact-head CI remains the acceptance requirement.


## 30. Significant-figure notation preservation (2026-12-01)

- Significant-digit rounding now formats integer-magnitude results in exponential notation when fixed-point output would hide trailing-zero precision. Example: `1.20e3 * 2.0` -> `2.4e+3` (two significant figures), rather than ambiguous `2400`.
- Added tests for `100.0 * 2.0` -> `2.0e+2` and `100.0 * 1.0` -> `1.0e+2`, keeping trailing zeros explicit at the requested significant-figure count.
- Context7 Decimal.js documentation confirms `toExponential(dp, rm)` outputs one digit before the decimal point and exactly `dp` fractional digits, with explicit rounding and zero padding.
- Exact-head CI must verify this formatting branch and existing standalone modes remain untouched.


## 31. Exponential output scope refinement (2026-12-01)

- Exponential notation is required when an integer result's trailing zeros would otherwise conceal the significant-figure count (e.g. `2400` at 2 SF -> `2.4e+3`).
- Ordinary fractional results such as `99.6` at 3 SF remain in standard decimal notation; unnecessary exponential notation is avoided.
- The formatter now scopes exponential conversion to integer-magnitude outputs whose significant zero count would be ambiguous.
- Exact-head CI must verify both integer-magnitude cases and ordinary fractional results.


## 32. Exponential output fixture correction (2026-12-01)

- Removed an invalid fixture that expected `9.96 * 10.0` (raw 99.6) to render in exponential notation. That result contains a nonzero fractional part and should remain `99.6`.
- Replaced it with `100.0 * 1.0`, an integer magnitude whose two-significant-figure result should display as `1.0e+2`.

## 33. Reverse precision propagation and Phase-A rounding policy (2026-12-02)

- Reverse propagation is now part of the isolated precision-trace prototype: before multiplication/division, a preceding decimal-place bound is converted to an effective significant-figure count using `significantDigits = Decimal.exponent + decimalPlaces + 1`, provided the unrounded intermediate is nonzero and the result is a positive integer. A preceding significant-figure bound continues to convert to a decimal-place quantum before addition/subtraction using `decimalPlaces = significantDigits - 1 - Decimal.exponent`.
- These conversions change only the inherited reporting descriptor. The raw Decimal value and guard digits remain unrounded until the final reporting operation. This is a classroom-rule propagation model, not formal uncertainty/covariance propagation.
- Mixed-operation fixtures now cover `(12.13 + 1.72) * 3.4` → raw `47.09`, final `47` (2 SF); `(1.20 + 1.20) * 2.0` → `4.8` (2 SF); and `(8.12 / 2.0 - 6.5) * (2.920 + 1.11)` → raw `-9.8332`, final `-9.8` (2 SF). The existing precedence fixture `12.13 + 1.72 * 3.4` continues to report `18.0` at the tenths place.
- Cancellation-sensitive expressions remain `review-required`; reverse conversion does not bypass inherited cancellation warnings. Ambiguous integer literals such as `1200` remain review-required. Integers are not inferred to be exact.
- Phase-A prototype final rounding is aligned to the explicit product convention HALF_UP for both decimal-place and significant-figure reporting. Positive and negative tie fixtures cover both operation families. HALF_UP is a selected calculator convention, not a claim that every scientific course uses the same tie rule; the existing standalone engine/UI remains unchanged.
- Integer results with trailing zeroes now use scientific notation when fixed-point output would make the requested significant-figure count ambiguous (for example `2.50 * 4.0` → `1.0e+1`).
- This change remains isolated to PR #144's expression prototype and acceptance documentation. It does not wire a multi-step expression field into the calculator UI, merge a PR, or deploy production. A fresh exact-head expression test, isolated engine/browser run, Foundation validation and isolated Cloudflare Preview run are required.

## 34. Decimal-place output notation preservation (2026-12-02)

- Hardened the isolated prototype's decimal-place formatter for integer results rounded to units or coarser places. When fixed-point output would hide the last significant place (`20`, `1400`, `1000`), it now uses scientific notation with the effective significant-digit count derived from the rounded value's exponent and requested decimal-place bound.
- The formatter derives the count from the post-rounding Decimal value rather than the raw value, so carry across a power of ten is handled correctly. Raw intermediate values and guard digits remain unrounded until final presentation.
- Added regression fixtures: `19 + 1` → `2.0e+1`; `-19 + -1` → `-2.0e+1`; `1.2e3 + 2.0e2` → `1.4e+3`; `999 + 1` → `1.00e+3`; and `1234 + 0` remains ordinary `1234` because no trailing zero hides the place.
- This is isolated prototype output formatting only. The standalone Significant Figures engine/UI remains unchanged. Fresh expression prototype, isolated calculator, Foundation and Cloudflare Preview checks are required for the new exact head.

## 12. Phase-B logarithm support — isolated implementation decision (2026-12-02)

### Enabled operations
- `log(x)`: base-10 logarithm.
- `ln(x)`: natural logarithm.
- Both require one parenthesized, strictly positive real argument.
- Unknown functions, extra arguments, implicit multiplication, and non-positive domains are rejected.
- The AST remains a strict allowlist; Decimal.js performs numeric evaluation. No dynamic code evaluation is used.

### Classroom precision convention
- For a logarithm of a measured value, the number of decimal places in the result equals the significant figures in the input value. This applies to both common and natural logarithms.
- The integer part of a logarithm is characteristic/magnitude information; precision is carried by the decimal places (mantissa).
- If the argument's significant-figure count cannot be established safely (for example, ambiguous integer `100`), the calculator returns `Review required` rather than guessing.
- Nested arithmetic is allowed only when its propagated descriptor yields an unambiguous significant-figure count. Existing cancellation/ambiguity warnings remain blocking.
- Rounding is performed once at the final reported value using the explicitly named Phase-A HALF_UP convention. Decimal.js logarithms are finite-precision calculations; this is not formal uncertainty propagation.

### Verified numerical examples
| Input | Raw result (approx.) | Reported result | Rule |
|---|---:|---:|---|
| `log(2.00)` | 0.301029995... | `0.301` | 3 SF → 3 decimal places |
| `ln(5.00)` | 1.609437912... | `1.609` | 3 SF → 3 decimal places |
| `log(1.00)` | 0 | `0.000` | Preserve 3 decimal places |
| `log(100)` | 2 | Review required | Ambiguous trailing-zero precision |

### Deferred
- Power operator `^` is not enabled in this slice. Integer-power rules and measured fractional-exponent uncertainty require a separately approved policy.
- Antilog/exponential functions are not enabled.
- No claim of complete competitor parity follows from adding logarithms.

### Validation gate
- Unit tests cover raw Decimal values, classroom formatting, ambiguous input and invalid domains.
- Browser tests cover the Expression mode UI, trace labels, and error handling.
- Exact-head isolated, Foundation and Cloudflare Preview checks must pass before this slice is marked validated.
- Keep PR #144 draft/open/unmerged; no main/live, DNS, production Cloudflare, or locked-calculator changes.


## 35. Optional target significant figures for Expression mode (2026-12-02)

- Added an optional final-result significant-figure target to Expression mode. The target accepts whole-number values from 1 to 100; blank means use the propagated classroom precision rule.
- Safety/measurement policy: the target is a maximum precision cap only. The effective reported significant figures are the lesser of the user target and the significant figures supported by the operation-derived precision descriptor. A larger target never adds digits beyond measured-input precision. The AST result, raw value, intermediate guard digits, trace and propagated descriptor are unchanged.
- Decimal-place-only expression bounds are converted to a maximum significant-figure count after their normal HALF_UP place-bound rounding, including carries across powers of ten. Exact-only/unbounded expressions may use the user's target; with no target, their existing 40-significant-digit display remains.
- Review-required expressions (ambiguous precision, unresolved mixed bounds, cancellation-sensitive cases) remain blocked even when a target is supplied. The target cannot bypass an uncertainty/ambiguity review.
- Zero results retain the existing all-zero display convention; a target is not used to add decorative significant zeroes to a zero value.
- Formatter preserves requested trailing zeroes and uses scientific notation when fixed notation would hide the final significant place.
- Acceptance fixtures include 12.13 + 1.72 * 3.4 target 2 -> 18; target 5 -> 18.0 (does not add precision); 2.00 ^ 3 target 2 -> 8.0; log(2.00) target 2 -> 0.30; 18.0 + exact(1.013) target 2 -> 19; exact-only exact(12) + exact(1) target 3 -> 13.0; carry case 999 + 1 target 2 -> 1.0e+3; ambiguous log(100) and cancellation-sensitive 100.0 - 100.0 remain review-required.
- Invalid targets 0, 1.5 and 101 are rejected with an explicit 1–100 whole-number range message.
- Unit and browser acceptance must run on the exact updated PR head. No production UI, main, DNS, or locked calculator change is in scope.


## 36. Equivalent result notations (2026-12-02)

- The result card now renders three representations of the same already-reported result: decimal notation, normalized scientific notation using `× 10^n`, and E notation using an uppercase `E` exponent (for example `1.0E+1`).
- This is a presentation conversion only. It does not recalculate the expression, alter the propagated precision descriptor, change the reported significant-figure count, or apply a second rounding rule. Formatting starts from the final reported value and retains its significant digits.
- Decimal notation uses fixed decimal places when the significant place is visible. When the value is an integer whose final significant place would be hidden by placeholder zeroes (for example `1.0e+3` or `1.0e+1`), decimal notation includes an explicit count, e.g. `1000 (2 s.f.)` or `10 (2 s.f.)`. Scientific and E notation preserve the mantissa trailing zeroes.
- Zero is shown as the source decimal result, `0 × 10^0`, and `0E+0`; this does not invent significant zeros.
- Formats are shown for successful Count, Round, Add/Subtract, Multiply/Divide and Expression results. Batch analysis, invalid inputs, ambiguous integer trailing-zero inputs and any Expression result marked Review required hide the format panel instead of guessing.
- Regression cases: `2.50 × 4.0` → decimal `10 (2 s.f.)`, scientific `1.0 × 10^1`, E `1.0E+1`; `12.13 + 1.72 × 3.4` → decimal `18.0`, scientific `1.80 × 10^1`, E `1.80E+1`; `0.004560` → decimal `0.004560`, scientific `4.560 × 10^-3`, E `4.560E-3`; ambiguous `1200` and `log(100)` remain format-hidden.
- Responsive result-format grid uses three columns when space permits and stacks at widths up to 520px. All output values remain text nodes.
- Manual mobile/desktop visual review and exact-head browser-suite execution are required before sign-off. Do not infer a new Google ranking or competitor parity percentage from feature presence alone.


## 22. Classroom cancellation reporting decision (2026-12-03)

This decision supersedes the earlier prototype notes that treated every cancellation warning as a blocking `review-required` outcome (including the notes in sections 18–20 and the cancellation fixtures from 1 December).

- **Standard classroom result remains reportable.** For addition and subtraction, the result is reported to the least precise input decimal place. Therefore `100.0 - 99.9` reports `0.1`, and `100.0 - 100.0` reports `0.0` under the page's documented zero convention.
- **Cancellation is shown as a separate caution.** The expression trace still identifies `cancellation-sensitive` and `exact-zero-central-value` nodes. The UI reports the classroom answer and explains that a small difference between similar measurements may have important relative uncertainty.
- **Do not invent an uncertainty interval.** The calculator does not receive standard uncertainties, covariance or a measurement model. Significant-figure notation alone cannot calculate formal uncertainty. NIST TN 1297 describes combined standard uncertainty from individual standard uncertainties and covariances; the current tool does not claim to perform that calculation: https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty
- **Ambiguity remains blocking.** Unmarked integer trailing zeros (for example `1200`), ambiguous precision bounds and unresolved mixed bounds remain `review-required`. An optional target must not bypass those gates.
- **Guard digits remain.** Intermediate calculations retain internal precision and the classroom report is rounded at the final step using the page's declared HALF_UP convention.
- **Rounding convention disclosure.** The competitor calculator pages reviewed for this checkpoint (Omni and Pearson) state HALF_UP; SigFigCalculator states that it does not apply the even rule. OpenStax Chemistry 2e documents ties-to-even for exact ties. ZemTools explicitly declares its current HALF_UP convention and tells users to follow course or laboratory instructions when conventions differ: https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision

### Acceptance fixtures after this decision

| Input | Reported result | Precision status | Caution |
|---|---:|---|---|
| `100.0 - 99.9` | `0.1` | `place-bound-only` | cancellation-sensitive |
| `(100.0 - 99.9) * 2.50` | `0.3` | `reportable-classroom-bound` | cancellation-sensitive in prior step |
| `100.0 - 100.0` | `0.0` | `place-bound-only` | exact-zero central difference |
| `1200 * 2.0` | no final value | `review-required` | ambiguous measured integer precision |
| `log(100)` | no final value | `review-required` | ambiguous measured integer precision |

This code change is staged on PR #144 and remains subject to exact-head CI, Preview regression and visual QA. It does not authorize merge or production deployment.


## 2026-12-03 — Privacy-first Share Result (optional P2)

- Add an explicit **Share result** action for successful single calculations in Count, Round, Add/Subtract, Multiply/Divide and Expression modes. Do not add sharing for Batch Analysis, invalid input or Review-required outcomes.
- The first action opens a disclosure panel, not the operating-system share sheet. It previews the exact snapshot: mode, input/expression, any requested target and reported result. The snapshot is captured when the calculation succeeds; later edits to the inputs do not silently change the result being shared.
- The panel warns that the input/expression and reported result will be handed to the user-selected share app/recipient, advises against sharing sensitive values, states that ZemTools does not upload or store the payload, and clarifies that this is text sharing rather than a public state URL.
- A second explicit **Continue to share** action invokes `navigator.share({ title, text })` directly from the button activation. The payload is text-only: it must not contain a `url` field, query parameters, measurement values in the page URL, or a server-generated share token.
- If native sharing is unavailable or fails for a reason other than user cancellation, try the existing secure-context Clipboard API / legacy copy fallback. Keep a visible **Copy instead** action and retain selectable text as the final manual fallback.
- If the user cancels the native share sheet (`AbortError`), do not copy automatically. Report that nothing was copied.
- No fetch/XHR, API, analytics event, localStorage, cookie, sessionStorage or other persistence path may receive the calculation payload. The browser/OS-selected share target is outside ZemTools' storage boundary once the user confirms.
- Keep the existing **Copy result** control unchanged. The new feature is a privacy-oriented text-sharing enhancement; it deliberately does not recreate Omni's persistent/stateful share URL and should not be reported as exact URL-share parity.
- Browser acceptance: disclosure is visible before sharing; the shared payload matches the successful calculation snapshot; there is no URL field or measurement-bearing URL; Expression mode input/result are retained; clipboard fallback works when `navigator.share` is absent; cancelling native share does not trigger clipboard writes; controls remain keyboard-accessible and fit at 320px.
- This is an optional P2 enhancement and is not a calculation-correctness or production-release blocker. Validate on a separate stacked draft PR; retain PR #144 as OPEN / DRAFT / UNMERGED and keep main/live, DNS, Cloudflare production settings and locked calculator sources untouched.
