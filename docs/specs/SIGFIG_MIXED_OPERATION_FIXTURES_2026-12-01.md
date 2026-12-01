# Significant Figures Mixed-Operation Fixtures — 2026-12-01

**Status:** Research fixtures only; no production calculator behavior change.
**Purpose:** Pin down source-backed classroom examples, exact/raw arithmetic, rounding differences, and precision-trace metadata before implementing an AST evaluator.

## Convention notes

Two educational presentation conventions appear in current source material:
- Carry extra digits through intermediate operations and round the final displayed answer only (Pearson Chemistry study guide; Chemistry LibreTexts).
- Apply the operation-specific rule stepwise before proceeding (another Pearson General Chemistry explanation).

The initial engine default candidate is **carry guard digits; final-only rounding**, while showing operation-specific precision traces. A future UI may offer stepwise rounding as a clearly labelled alternate classroom convention. Do not imply these presentations are identical in every edge case.

Sources:
- https://www.pearson.com/channels/intro-to-chemistry/study-guides/significant-figures-in-calculations-multiplication-division-addition
- https://www.pearson.com/channels/general-chemistry/learn/jules/ch-1-intro-to-general-chemistry/significant-figures-in-calculations
- https://chem.libretexts.org/Courses/Mendocino_College/Introduction_to_Chemistry_%28CHM_200%29/01%3A_Introduction_to_Chemistry_and_Measurement/1.05%3A_Significant_Figures_in_Calculations
- https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision

## Fixtures

Every fixture separates raw arithmetic from reporting convention. Do not use a Wolfram raw rational as a final significant-figure answer.

| ID | Expression | Exact/raw result | Expected educational purpose |
|---|---|---:|---|
| MIX-01 | (8.12 / 2 - 6.5) * (2.920 + 1.11) | -9.8332 | Published Pearson guard-digit example; final reported -9.8 (2 SF) |
| MIX-02 | (12.11 - 12.0) * 3.42 | 0.3762 | Cancellation-sensitive subtraction precision followed by multiplication |
| MIX-03 | (100.0 - 99.9) * 2.50 | 0.250 | Near-cancellation; preserve decimal-place limitation from subtraction |
| MIX-04 | (1.234 + 2.1) * 3.456 | 11.522304 | Raw value verified by exact integer-ratio Wolfram calculation; final significant-figure report remains a policy fixture, not yet approved |
| MIX-05 | (1.234 * 2.1) + 3.456 | 6.0474 | Multiplication then addition; final decimal-place reporting |
| ROUND-01 | 92.85 to 3 SF | 92.8 under HALF_EVEN | Exact tie, retained digit even |
| ROUND-02 | 92.75 to 3 SF | 92.8 under HALF_EVEN | Exact tie, retained digit odd |
| EXACT-01 | 12 eggs * 2.50 g/egg | 30.0 g | Count is exact only when explicitly tagged; measured mass controls result |
| EXACT-02 | 1 in * 2.54 cm/in | 2.54 cm | Defined conversion factor exact |

**Raw-value verification:** The listed raw results were independently checked in Wolfram using exact integer ratios (for example, 812/100 rather than the decimal literal 8.12). These are mathematical values only, not approved final significant-figure outputs. The precision metadata and final reporting result still require a documented policy.

## Required per-node trace schema

Each evaluated AST node should record:
- original operator and child IDs;
- raw Decimal value, never rounded for guard-digit computation;
- child precision metadata;
- operation rule applied (decimal-place or significant-digit);
- propagated absolute resolution / relative precision descriptor;
- displayed intermediate value (optionally with guard digits);
- exactness provenance: measured, counted-exact, defined-exact, or user-marked-exact;
- whether the value is eligible as an exact operand downstream.

A single global minimum significant-figure count is not sufficient.

## Exact arithmetic requirement

Fixtures must be constructed from strings and Decimal.js, not JavaScript Number literals. For independent checking use Wolfram exact rationals created from explicit integer ratios, e.g. 812/100 rather than 8.12. Record both source expression and reduced exact rational.

## Rounding mode

OpenStax documents ties-to-even. Existing standalone modes use HALF_UP, so do not silently change them. Any expression-mode rounding mode must be labelled in the UI and tested at exact ties.

## Gates before implementation

1. Replace unapproved illustrative raw values with decimal-string exact calculations.
2. Have an independent reviewer validate each expected precision trace and final displayed answer.
3. Document carry-guard-digit and stepwise-rounding differences with concrete cases.
4. Use only an AST allowlist in the evaluator; reject symbols, assignments, arrays, units, property access, implicit multiplication, unknown operators and unknown function calls unless explicitly added.
5. Reject long input, excessive nesting/node count and exponent/resource abuse.
6. Keep Math.js as parser only; implement own recursive evaluator over validated nodes; retain Decimal.js high-precision clone.
7. Do not merge/deploy without full exact-head CI and manual desktop/mobile review.

## Important distinction: classroom significant figures vs formal uncertainty propagation

These fixtures target the *classroom significant-figures reporting convention*, not a full metrology uncertainty engine.

- OpenStax Chemistry 2e describes significant-figure arithmetic as a way to report calculated results without implying more certainty than input measurements warrant. Addition/subtraction use decimal-place position; multiplication/division use significant-digit count; ties use round-to-even.
- NIST TN 1297 defines formal combined standard uncertainty with the law of propagation of uncertainty: first-order sensitivity coefficients (partial derivatives), input standard uncertainties, and covariance terms. This is not equivalent to counting decimal places or taking a minimum significant-figure count.
- Therefore the classroom engine must not claim it computes formal measurement uncertainty or statistically rigorous uncertainty propagation. A future formal mode would require explicit input uncertainty values/distributions, correlations/covariances, and assumptions beyond written decimal precision.

Sources:
- OpenStax: https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision
- NIST TN 1297 Appendix A: https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty
- NIST TN 1297 Section 5: https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty

## Clarified implementation scope

1. Phase A is a textbook significant-figures calculator. It follows a visible named convention for arithmetic and rounding, retains guard digits internally, and explains per-operation rules. It does not claim formal uncertainty analysis.
2. Precision constraints at expression nodes are reporting metadata, not statistical uncertainty values. Do not transform a decimal-place cutoff into a standard deviation without an explicit distribution model.
3. Cancellation cases need worked classroom references and a stated rule for how a limited-place intermediate constrains later multiplication/division. If published sources do not define that transformation consistently, surface a documented limitation rather than silently inventing one.
4. Formal uncertainty propagation is a separate future feature requiring explicit uncertainty input and covariance assumptions. It is out of the current Top-3 parity scope unless competitors and product requirements justify it.
