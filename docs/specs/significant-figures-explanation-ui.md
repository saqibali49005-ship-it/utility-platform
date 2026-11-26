# Significant Figures Calculator — Digit Visualization & Step-by-Step Explanations

**Status:** User-approved design (2026-11-27)  
**Scope:** Existing Significant Figures Calculator only.

## Goal

Make the current calculator teach users how significant digits are identified and how the precision rule determines each reported arithmetic result, without changing the established calculation policy or adding advanced calculator features.

## User-facing behavior

### Digit analysis

For a supplied numeric string, render each character in its original order and provide an adjacent text explanation. Classification is based on the entered notation, not a reformatted floating-point value.

- Non-zero digits: significant.
- Zeros between non-zero digits: significant.
- Leading zeros before the first non-zero digit: placeholders, not significant.
- Trailing zeros after a decimal point: significant.
- Trailing zeros in a whole-number notation with no decimal point or exponent: ambiguous. Flag the trailing zeros with an explicit ambiguity message; never silently guess their precision.
- Scientific notation: classify digits in the coefficient only. Exponent digits describe scale and are not significant figures.
- Signs, decimal points, grouping commas, and exponent markers are formatting/syntax characters, not digits to count.

Ambiguous whole-number input (for example 1200) must not display a definitive significant-figure count. The current explicit-notation guidance remains available. 1200. and 1.200e3 communicate four significant figures.

### Calculation explanation

The existing four modes remain: Count, Round, Add/Subtract, Multiply/Divide.

- Count: explain which characters count and why; show the total only when notation is unambiguous.
- Round: show the original significant digits, target precision, the next digit / HALF_UP decision, and the reported result.
- Addition/subtraction: show the exact decimal raw result, the operand with the coarsest decimal-place precision, the selected decimal-place rule, and the rounded result.
- Multiplication/division: show operand significant-figure counts, the limiting operand/count, raw exact-decimal result (or the existing explicitly labeled 40-significant-digit result for repeating division), and the final HALF_UP result.

## Technical constraints

- Keep contractVersion: 1 and existing exported API behavior; new engine analysis/explanation fields are additive.
- Use the current Decimal.js clone (40-digit division precision, HALF_UP) for arithmetic. Do not use JavaScript binary floating-point to generate explanations or intermediate results.
- Preserve the original input string for digit analysis; do not infer digit positions from a formatted numeric result.
- Render user-derived content with DOM nodes and textContent, not unsanitized innerHTML.
- Keep the existing input IDs, modes, canonical URL, SEO text and shared site shell intact unless a focused test requires an additive result panel.
- Accessible text must communicate classifications and steps; color is supplemental. Keyboard behavior must remain functional.
- Mobile layout must wrap the digit sequence and explanation without horizontal page overflow.

## Out of scope

- Multi-operation expressions, parentheses, functions, powers, batch mode, new calculator modes, new dependencies, unrelated SEO copy changes, other calculator pages, shared navigation, production/DNS/workflow changes.
- Locked Wire Size Calculator, Time Calculator, and Business Hours Calculator must not be modified.

## Acceptance examples

- 0.004560: four significant digits; leading zeros are placeholders; final decimal zero is significant.
- 1002: four significant digits; interior zeros count.
- 1200: trailing zeros are flagged ambiguous; no definitive count.
- 1200.: four significant digits.
- 1.200e3: four significant digits in the coefficient; exponent digits excluded.
- 4.56 × 1.4: raw 6.384, limiting precision 2 significant figures, reported 6.4.
- 18.0 + 1.013: raw 19.013, limiting precision tenths, reported 19.0.
- Positive and negative tie behavior remains HALF_UP / ties away from zero as already agreed.

## Quality gates

1. Add focused failing tests before production implementation; observe expected RED.
2. Make the smallest implementation that passes each test.
3. Run the full Foundation Check and Significant Figures browser regression suite.
4. Validate preview behavior at desktop and mobile widths, including keyboard and accessible text.
5. Keep changes in the feature branch/draft PR. No merge, main push, production deploy, DNS or live change without explicit user approval.
