# Significant Figures — Omni parity enhancements

Date: 4 December 2026
Scope: isolated Significant Figures page only; no calculation-engine or production changes.

## Competitor evidence

Omni Calculator's official documentation states that Share result can include current calculator values in a share URL. Its article guidance also lists Share, Embed, Cite, feedback and author/source information. References:
- https://www.omnicalculator.com/reports/documentation
- https://www.omnicalculator.com/math/sig-fig
- https://www.omnicalculator.com/editorial-policies

## Selected implementable gaps

1. Calculation-state share link: provide a second, explicitly consented option alongside the existing text-only native share. Encode only the supported calculator mode, input/expression and optional rounding target in a versioned URL fragment. Never put values in the query string, send them to a server, store them, or auto-run a restored calculation.
2. Citation formats: provide copyable APA-style, MLA, Chicago, BibTeX and HTML citations using the page title, ZemTools publisher/site identity, canonical URL and a dynamically generated access date. Do not invent a personal author, reviewer, publication date, citation count or endorsement.
3. Self-serve calculator embed: provide a copyable responsive iframe snippet and a compact `?embed=1` view with calculator/result UI and Powered by ZemTools attribution. No calculation inputs are sent to the parent site or stored server-side.

## Privacy and validation rules

3. Self-serve calculator embed: provide a copyable, responsive iframe snippet using the canonical Significant Figures page with a compact `?embed=1` presentation. The embedded view keeps the interactive calculator/result UI and a visible Powered by ZemTools link, while removing surrounding site navigation/editorial chrome. The host site does not receive the visitor's inputs from the iframe. No separate server, calculation API or stored payload is introduced. This is not an approval-controlled partner widget like Omni's; external production framing policy must be verified independently before claiming universal third-party embed availability.

## Embed-specific requirements
- The copy-code UI is opt-in and provides the exact canonical iframe snippet, with a title, lazy loading, 100% width, bounded styling and clipboard-write permission.
- The `?embed=1` presentation must preserve the same calculator behavior and precision rules, while hiding the full site header, hero, guide, FAQ, footer, TOC and floating report control.
- A clear `Powered by ZemTools` attribution link remains visible in the embedded frame.
- Do not add parent-page message listeners, postMessage APIs, remote storage or analytics payloads. The embed must not transfer entered values to the parent page.
- Local cross-origin Playwright coverage uses a different host name for the parent and the loopback host for the iframe, verifies the compact chrome, attribution and a real Count calculation.
- Local iframe success does not prove the production edge permits framing. Check deployed response headers / CSP before advertising universal embedding. Do not alter Cloudflare or production configuration without the existing approval gate.


- The calculation-link UI remains closed until the user opens Share result.
- Link creation requires an unchecked-by-default acknowledgement that anyone with the link can read the included values.
- The disclosure explains that URL fragments are not sent in the page's HTTP request, but remain visible in the address bar/history and to scripts running in the page. Users are warned not to share sensitive values.
- The fragment schema is versioned: `{v: 1, m: <mode>, i: <input>, t: <optional target>}`.
- Only Count, Round, Add/Subtract, Multiply/Divide and Expression modes are supported. Batch Analysis is excluded.
- Input length is capped at 600 characters and the complete share URL at 2,048 characters.
- Invalid versions, unsupported modes, malformed encodings, control characters, invalid targets or oversized payloads are rejected without changing calculator state.
- Opening a valid link fills the relevant inputs and selected mode, strips the fragment from the visible URL after reading it, and clearly tells the recipient that the calculation has not been run. It must never auto-submit.
- Share state is captured at the moment of successful calculation; later edits to form fields must not change the values being shared.
- The existing text-only native share and clipboard fallback remain intact.
- Copy controls use the existing clipboard helper and provide an explicit failure status. No fake success state.
- Citation outputs use textContent; HTML snippets are generated with escaped text and attributes.
- No individual byline, reviewer badge, fabricated user feedback, star rating, visitor count, editorial-review claim or new companion calculator is introduced. A self-serve iframe embed is included; production frame-policy compatibility remains unverified.

## Acceptance checks

- Consent checkbox is unchecked by default and is required before copying a calculation-state link.
- Link contains a versioned state fragment, no calculation values in query parameters, and no reported-result field.
- The copied share state is frozen at the successful calculation, not read from later-edited form inputs.
- Supported links restore the appropriate mode and input/target without calculating; the recipient must press Calculate.
- Invalid, unsupported, control-character and oversized states fail closed without mutating inputs.
- Citation panel generates all five formats with no invented person/date and copies the selected citation.
- Embed snippet copies correctly; a cross-origin local iframe displays calculator and result only, retains attribution, and runs Count successfully. Production framing policy remains an external deployment gate.
- Existing arithmetic, precision semantics, result sharing, history, keyboard navigation and responsive behavior remain unchanged.
- Run the isolated engine and Playwright browser suites on the exact new PR head. Keep all work OPEN / DRAFT / UNMERGED until separately reviewed; production/main/live remain untouched.


## Result-format clarity refinement (PR #152 follow-up)
- The visible equivalent-format hint explains E notation as a power-of-ten shorthand, using both positive and negative exponent examples (`E+1` and `E-3`).
- Browser coverage asserts the hint and a real negative-exponent result (`0.00450 × 2.0` → `0.0090`, `9.0 × 10^-3`, `9.0E-3`).
- No calculation engine, rounding mode, precision propagation, reported value or ambiguous-input gate may change as part of this copy-level refinement.


## Count-mode notation parity refinement

- Count mode displays the entered value in Decimal, Scientific and E notation after a successful count, alongside the significant-figure count and digit-by-digit explanation.
- Decimal notation retains the entered value's precision where possible. Whole-number placeholders are annotated, e.g. `1.200e3` becomes `1200 (4 s.f.)`, while scientific/E notation preserve the coefficient's explicit trailing zeros (`1.200 × 10^3` / `1.200E+3`).
- The panel title and accessible label distinguish **Equivalent input formats** in Count mode from **Equivalent result formats** in Round/arithmetic/Expression modes. The helper text explains that all three forms represent the same input value and clarifies E exponents.
- Ambiguous whole-number inputs such as `1200` remain blocked by the existing precision-review rule; no inferred count or format panel is shown.
- No calculation-engine, significant-count, rounding, arithmetic, or precision-propagation semantics change.
- Count's helper also shows the input's decimal-place count after applying any scientific exponent: `0.004500` has 6 decimal places; `1.200e3` has 0 decimal places; `1.2e-3` has 4 decimal places.
- Valid grouped-thousands input is normalized only for formatting after the engine accepts it; e.g. Count `1,234.50` → 6 s.f., Decimal `1234.50`, Scientific `1.23450 × 10^3`, E `1.23450E+3`. The original form remains in the input field/digit explanation.
- Acceptance checks: Count `0.004500` → 4 s.f., Decimal `0.004500`, Scientific `4.500 × 10^-3`, E `4.500E-3`; Count `1.200e3` → 4 s.f., Decimal `1200 (4 s.f.)`, Scientific `1.200 × 10^3`, E `1.200E+3`; ambiguous `1200` keeps the existing warning and hides formats.

## Long-tail numeric FAQ coverage

- Added six focused numeric FAQs based on gaps in the live top-three content benchmark: ambiguous `100`; explicit-precision `100.00`; `0.01`; `0.00208 g`; `100.10 in`; and `2648` rounded to two or three significant figures.
- The `100` answer deliberately preserves the existing ambiguity guard and shows scientific-notation forms for 1, 2 and 3 significant figures rather than guessing a count.
- Worked answers clarify leading placeholders, interior zeros, trailing decimal zeros and unambiguous scientific notation. Rounding answers show both decimal results and scientific notation so target precision is visible.
- No formula, engine, precision propagation, result output, mode behavior or production configuration changed.
- Browser acceptance coverage checks all six answers and verifies each accordion can be opened with synchronized `aria-expanded` state.

## Optional expression keypad — mobile input parity

- Add a compact on-screen keypad inside Expression mode, closed by default so the existing calculator remains uncluttered.
- Provide numeric digits, decimal point, scientific-notation exponent marker, parentheses, arithmetic operators, exponentiation, and templates for `log()`, `ln()`, `exp()`, `antilog()` and `exact()`.
- Insert at the saved input selection/caret. Function templates place the caret inside their parentheses; selected text is replaced rather than appended.
- Provide Backspace and Clear actions. Key presses only edit the expression; they do not auto-run a calculation. The existing Calculate action remains authoritative.
- Do not force-focus the text input after an on-screen key press. This keeps the optional keypad usable on mobile without automatically reopening the native keyboard. The user can still tap the expression field to switch to normal keyboard entry.
- Acceptance: keypad is collapsed initially; opening it reveals all documented keys; `exact()` inserted at the end of `1.20 + ` positions the caret inside the parentheses; tapping keypad digits to complete `1.20 + exact(2.0)` calculates `3.20`; Clear empties the input. Existing expression, result, responsive and embed behavior must remain unchanged.
- This is a small usability parity improvement, not a new calculation mode or a change to expression semantics, precision propagation, rounding or error handling.
