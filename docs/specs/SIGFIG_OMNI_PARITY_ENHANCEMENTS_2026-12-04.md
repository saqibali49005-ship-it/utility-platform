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

## Privacy and validation rules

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
- No individual byline, reviewer badge, fabricated user feedback, star rating, visitor count, editorial-review claim, embed endpoint or new companion calculator is introduced.

## Acceptance checks

- Consent checkbox is unchecked by default and is required before copying a calculation-state link.
- Link contains a versioned state fragment, no calculation values in query parameters, and no reported-result field.
- The copied share state is frozen at the successful calculation, not read from later-edited form inputs.
- Supported links restore the appropriate mode and input/target without calculating; the recipient must press Calculate.
- Invalid, unsupported, control-character and oversized states fail closed without mutating inputs.
- Citation panel generates all five formats with no invented person/date and copies the selected citation.
- Existing arithmetic, precision semantics, result sharing, history, keyboard navigation and responsive behavior remain unchanged.
- Run the isolated engine and Playwright browser suites on the exact new PR head. Keep all work OPEN / DRAFT / UNMERGED until separately reviewed; production/main/live remain untouched.
