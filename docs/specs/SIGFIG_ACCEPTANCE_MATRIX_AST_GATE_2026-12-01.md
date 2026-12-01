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
