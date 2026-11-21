# ZemTools — Competitor Parity & Professional Tool Build Standard

**Status:** Adopt for future calculator, converter, generator and utility-tool work  
**Owner:** ZemTools project  
**Purpose:** Build tools that are measurably competitive with relevant organic search competitors without copying proprietary work, making unsupported claims, or allowing external paid/credit quotas to block delivery.

## 1. Non-negotiable rule: research before creation

Do not turn a newly discovered keyword directly into a page or tool.

For every proposed tool:
1. State the exact target keyword and close variants.
2. Identify the user intent in plain language (what the searcher wants to calculate, compare, convert, generate or decide).
3. State why the keyword is worth targeting: demand evidence where available, likely intent fit, commercial/usefulness value, achievable differentiation, and a realistic reason ZemTools can produce a better experience.
4. Review the relevant search results before coding. Capture up to the first ten organic results for the specified query, target country, language and device/date. Mark each result as a direct calculator/tool, a supporting article, a manufacturer/standard authority, or an unrelated result. Do not call a sample "Google's top ten" unless the ranking/order was actually checked in the named Google locale.
5. Select at least three direct functional competitors when available, and use authoritative source pages/standards to verify technical claims. If fewer direct competitors exist, state that rather than padding the table with unrelated pages.
6. Produce a competitor matrix and a short, plain-language reason for choosing this keyword and proposed scope.
7. Wait for user approval of the keyword/specification before creating the page or implementing the tool.

A SERP screenshot or indexed snippet is discovery evidence, not proof that a competitor calculator works exactly as described. For important competitors, open the page and test its interactive controls and outputs. Record any page that could not be inspected.

## 2. Competitor matrix: what to capture

For every relevant competitor record:
- Page name, URL, date checked, target query/locale and device.
- Search-result type and position, when verified.
- Primary use case and target audience.
- Inputs: units, defaults, presets, modes, standards, materials, jurisdiction, optional/advanced settings.
- Calculation tasks and formulas/methodology disclosed.
- Outputs: primary result, intermediate values, comparisons, warnings, downloadable/copyable reports.
- Data sources, publication/update dates, licences and source provenance where visible.
- Validation: accepted ranges, invalid input behaviour, unsupported states and edge cases.
- User experience: steps, labels, defaults, progressive disclosure, keyboard/accessibility, mobile layout.
- Content trust: worked examples, definitions, FAQs, author/reviewer, references and safety limitations.
- Technical behaviour: load path, client/server calculation, offline/privacy statements, visible errors and asset weight where practical.
- What the competitor does well, what is weak/unclear, and what ZemTools can improve without copying it.

Do not judge a professional calculator by visual resemblance alone. Compare the workflow, mathematical model, data coverage, result usefulness, safety boundary and provenance.

## 3. Freeze a measurable product specification

Before coding, classify each discovered competitor feature:

- **Must-have:** required to solve the same core intent reliably.
- **Differentiator:** a useful improvement ZemTools can deliver with verified data.
- **Optional:** advanced feature that does not materially improve the primary task.
- **Out of scope:** unrelated to the intent or too risky/low-value.
- **Data/licence blocked:** requires proprietary, licensed or restricted data.
- **Needs expert review:** safety-critical, legal, medical, financial or regulated decision logic.

For every must-have and differentiator define:
- Expected user input and default.
- Formula/model or trusted data source.
- Expected output and units.
- Independent test fixture.
- Valid/invalid boundary cases.
- Known assumptions and explicit exclusions.

Freeze the acceptance checklist before expanding implementation. New discoveries may be logged as future scope, but do not keep moving the finish line during a release candidate.

## 4. Calculation-engine quality standard

For computational tools:
- Keep calculation logic separate from page rendering where practical.
- Use explicit input normalization and units. Never mix one-way and round-trip length implicitly.
- Keep constants, material data, conversion factors and table sources traceable.
- Validate all required values, range limits, enum choices and incompatible combinations.
- Distinguish an estimate from a standard-based determination.
- Display the assumptions that materially affect the result.
- Handle empty, invalid, zero, negative, extreme, unsupported and no-result cases explicitly.
- Test inverse calculations against forward calculations where relevant.
- Test rounding and boundaries so a displayed "pass" is not caused by rounding a failing result.
- Do not silently auto-correct, clamp or substitute a different input/conductor without a clear user-visible explanation.
- Do not create a safety/compliance claim from generic assumptions or incomplete data.

## 5. Independent validation and regression

Every tool must have a deterministic test plan, independent of the UI where possible:
- Happy-path fixtures for the important user intents.
- Independent calculation of expected values from documented equations or authoritative references.
- Representative competitor comparisons with normalized assumptions; never compare raw outputs while hiding differences in temperature, material, standard, power factor, installation or rounding.
- Unit equivalence and conversion tests.
- Boundary, invalid-input and no-supported-result tests.
- Mode-switching and stale-result tests.
- Copy/export/print checks when those features exist.
- Accessibility-name and status-feedback checks.
- Mobile viewport and document scroll-width checks.
- Regression coverage for every fixed defect.

Passing a test suite is evidence only for the cases tested. It is not proof of universal mathematical accuracy, standards compliance, or identical competitor output.

## 6. Professional UX, content and SEO

Each page should:
- Lead with the task and a clear, usable input flow.
- Use sensible defaults and explain unusual inputs near the field.
- Separate basic from advanced options without hiding essential assumptions.
- Give a helpful result breakdown, units, comparison and next useful action.
- Make errors actionable and accessible to keyboard/screen-reader users.
- Work at narrow mobile widths without horizontal page overflow.
- Explain the method, include at least one reproducible worked example, define limitations and answer genuine task-specific FAQs.
- Use accurate title/description/canonical/social metadata, clean URL and contextual internal links.
- Avoid filler text, keyword stuffing, copied competitor wording and unsupported expertise/reviewer claims.
- Keep privacy statements consistent with actual data flow.

## 7. Performance and tool-dependency policy

- No paid service, daily-credit quota, third-party reporting subscription or external API limit may be a mandatory dependency for building, testing or releasing a tool.
- Do not block delivery on Lighthouse reports or score thresholds. Lighthouse, when separately run, is informational only.
- Prefer self-owned/local/open-source checks: source and asset-size inspection, HTTP response checks, browser runtime-error checks, responsive measurements, functional Playwright tests and direct timing observations where supported.
- A service with a free tier can still be quota-limited; if its quota prevents the work, replace it rather than repeatedly waiting or treating its failure as a product defect.
- Continue to optimize loading, JavaScript, layout stability and accessibility. Removing Lighthouse as a release gate does not mean ignoring page performance.
- Clearly separate a page/feature failure from a runner, hosting, quota or reporting-tool failure.

## 8. Release workflow and production protection

1. Research and keyword rationale.
2. Competitor matrix and proposed acceptance checklist.
3. User approval of the proposed keyword/scope.
4. Implement on an isolated branch; inspect existing code before edits.
5. Run independent formula/unit checks and browser regressions.
6. Create an isolated preview and test the exact current commit.
7. Record evidence, known limitations and unresolved blockers in the project log.
8. Show the preview to the user and obtain explicit approval.
9. Deploy only through the approved production process. A preview check, merge, code phrase or unrelated approval must never be inferred from silence.
10. Do not modify production while the user-requested preview/review process is in effect.

When CI infrastructure fails before any step is recorded, classify it as an infrastructure/runner failure—not a calculator bug and not a successful test. Use a separate available validation path, report what it did and did not prove, and do not falsify a green CI status.

## 9. Competitive quality scorecard

Use this scorecard as a review aid, not as a search-ranking prediction:

| Dimension | Weight | Evidence required |
|---|---:|---|
| Core task coverage and workflow parity | 20 | Required task/mode matrix and competitor comparisons |
| Calculation correctness / data integrity | 25 | Independent fixtures, source provenance, boundary tests |
| Result usefulness and transparency | 15 | Units, breakdown, assumptions, explanations, outputs |
| UX, mobile and accessibility | 15 | Keyboard/labels/status, no-overflow viewport checks |
| Validation and reliability | 10 | Invalid, edge, unsupported and regression cases |
| Helpful content and trust | 10 | Worked example, method, credible sources, limitations |
| Technical delivery | 5 | Correct metadata, clean URL, HTTP, asset and runtime checks |

A high score cannot override a failed critical requirement. Release requires:
- all must-have acceptance tests pass;
- no known unresolved critical/high-severity defect;
- no unexplained numerical disagreement in the chosen authoritative fixtures;
- every standards/licence boundary disclosed;
- exact current preview inspected;
- user review/approval recorded.

A score or feature checklist does not guarantee a Google top-ten ranking. Search ranking also depends on intent fit, content quality, site authority, links, indexing, competition and real-user signals. Never promise a position.

## 10. Required project handover format

For every proposed/new tool report:
1. Keyword + plain-language intent.
2. Why this keyword was selected.
3. Competitor sample and what each one does better/worse.
4. Recommended ZemTools feature set and differentiator.
5. Formula/data source and licence/expert-review boundaries.
6. Acceptance checklist and test count.
7. Current branch/commit and exact preview URL.
8. Passed checks, failed checks, unrun checks and infrastructure blockers.
9. Remaining work by priority.
10. Production status: untouched / approved / deployed, stated accurately.

**Default rule:** no page creation directly from a keyword discovery, no unsupported competitor-parity claim, no credit-gated release dependency, and no production change without explicit authorization.
