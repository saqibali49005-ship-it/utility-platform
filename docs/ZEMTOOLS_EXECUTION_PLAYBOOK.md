# ZT-CORE-2026 — Single-Page Delivery Workflow
**Version:** 1.0  
**Adopted:** 3 December 2026  
**Status:** Mandatory operating workflow for every ZemTools page, calculator, tool, SEO change and shared-site change.

## 1. Mission and non-negotiables

Build a page that is at least equivalent to the agreed top competitors, then improve beyond them, without reducing correctness, user experience, SEO quality, AdSense eligibility or production safety.

The operating rule is **one active page, one agreed outcome, one cohesive implementation batch, one final validation cycle**. Do not start the next page until the current page's acceptance gates are closed or its remaining blockers are explicitly recorded.

Always:
- Keep production `main`, `zemtools.com`, DNS and Cloudflare production settings untouched during development.
- Work in an isolated feature branch and PR. Preview must remain `noindex`; verify preview routes, robots safeguards and analytics isolation.
- Never merge, mark a PR ready, approve it, release or deploy production without the user's explicit approval.
- Inspect the current project checkpoint before acting. Do not repeat completed research, fixtures or tests for the same source commit unless a new change affects them.
- Change only files required by the agreed scope. Header, footer, global CSS, analytics, ads and shared engines are protected surfaces: change them only when the audit proves they are required, and expand regression scope accordingly.
- Do not weaken calculation rules, accessibility, SEO or tests to make a green result easier.
- Do not add unrelated enhancements while parity gaps remain open. P2 ideas go to a backlog.

## 2. The fixed delivery sequence

### Stage 0 — Resume and focus lock
1. Read the Dropbox master plan and `docs/ZEMTOOLS_PROJECT_LOG.md`.
2. Confirm exact branch, PR, commit SHA, current checks, preview URL, locked pages and unresolved acceptance items.
3. Select exactly one target page and write one sentence describing the required outcome.
4. Carry forward verified results. A test result only applies to the exact commit SHA on which it ran.

**Output:** one target page, one current SHA, one list of open gates.

### Stage 1 — One-pass baseline and competitor benchmark
1. Inspect the target page, engine, tests, metadata, content, navigation and dependencies once.
2. Inspect the three agreed competitors in one research pass. Use official pages/docs first.
3. Build one comparison matrix with these columns: capability, competitor A/B/C evidence, exact same input, output, precision/rounding rule, explanation/steps, interaction/keyboard, mobile behaviour, SEO/content value, ZemTools status, evidence date and source.
4. Use one shared golden fixture set, normally 10–15 carefully chosen cases across the competitors. Include normal inputs, boundary values, trailing-zero ambiguity, rounding ties, arithmetic/precedence, scientific notation, errors and at least one meaningful edge case for each supported mode.
5. Record the observed rule when competitors disagree; do not copy an incorrect or ambiguous answer just to match a competitor.
6. Do not reopen a completed competitor test unless the product visibly changed, a required cell remains unverified, or a new code change creates a relevant question.

**Output:** a dated benchmark matrix and a frozen list of gaps. No repeated exploratory loops.

### Stage 2 — Prioritise and freeze scope
Classify each gap:
- **P0 — Must never fail:** mathematical correctness, input validation, security/privacy, preview noindex, production safety, critical accessibility and policy compliance.
- **P1 — Required for parity:** competitor capabilities and UX that the user has agreed are part of equality, plus mobile/desktop usability and essential explanatory content.
- **P2 — Later:** optional polish or nice-to-have functionality that is not needed for parity.

Before coding, write acceptance criteria for every P0/P1 item. State exact files expected to change and the tests that will prove each change. Once frozen, no feature creep. If new evidence changes the scope, update the matrix first.

**Output:** a short approved-by-scope implementation plan (no extra features).

### Stage 3 — Implement one cohesive batch
1. Keep work on the active target page. Do not switch to another calculator or general site task.
2. Implement all agreed changes that belong to this batch before pushing; add/adjust regression tests in the same batch.
3. Reuse the existing architecture and design system. Avoid duplicate helpers, parallel state layers, broad rewrites and unnecessary dependencies.
4. Preserve current behaviour outside the agreed change. Do not edit locked pages.
5. Update the project log/checkpoint as part of the same final batch, not as a separate series of commits that repeatedly triggers CI.
6. Run fast local/static checks available before pushing. Do not push half-finished checkpoints.

**Output:** one cohesive candidate commit (or a small, necessary commit pair), not a stream of tiny pushes.

### Stage 4 — Risk-based testing, not repeated testing
Run the smallest test set that fully covers the actual risk:

| Change type | Required tests |
|---|---|
| Page-only markup, styles or interaction | Target page browser suite + static checks + relevant responsive/accessibility checks |
| Calculator engine or numerical rules | Engine unit fixtures + target page browser suite + edge cases and all dependent modes |
| Shared header/footer/navigation/global CSS | Target page tests + sitewide/navigation/accessibility suite + affected-page smoke tests |
| SEO metadata/content/links | Metadata, canonical, robots, structured-data validity where applicable, internal-link and rendered-content checks |
| Ads/analytics/privacy | Ad placement/navigation audit, consent/privacy behaviour as applicable, preview analytics isolation |
| Dependency/build/config/route changes | Static/catalog validation + affected tool suites + complete Foundation Check + Preview validation |

Rules:
- Run target unit/browser tests first. If they pass, do not rerun them on the same unchanged SHA.
- Run the expression-prototype suite only when its engine, tests or declared dependencies change.
- Run broader Foundation Check once at the final candidate for a page batch, and whenever a shared dependency or sitewide surface is touched. Its changed-file selector must be allowed to choose the appropriate lanes; never reduce scope manually just to save time.
- Run one Cloudflare isolated Preview for the final candidate of a batch. The existing PR workflow validates the sanitized package, noindex safeguards, selected routes and selected browser tests.
- If a test fails, inspect its exact log, identify the root cause, patch only the affected area, then rerun the failed/affected lane. Do not blindly rerun every workflow.
- If an external service returns 429 or is unavailable, stop repeated retries, record the blocker and use another permitted evidence route. Do not burn quota on retry loops.
- Do not treat an in-progress job, stale SHA result, skipped job or unselected lane as a pass.

### Stage 5 — Final Preview and visual QA
On the final candidate Preview:
- Test 320px, 390px, tablet and desktop widths; inspect both top and bottom of page and scroll behaviour.
- Verify there is no horizontal overflow, overlapping controls, clipped results, sticky/fixed-position mistakes or inaccessible hidden content.
- Test keyboard-only use, visible focus, labels, error feedback, live result announcements, copy/clear/reset and all critical controls.
- Compare screenshots against the agreed reference and record concrete visual issues. Automated browser success is not a substitute for manual visual sign-off.
- Run PageSpeed/Lighthouse only at baseline and final candidate when performance is in scope. Aim for at least 80 mobile performance and no meaningful regression from baseline; do not rerun repeatedly without a code or configuration change.
- Confirm the Preview is noindex and does not send production GA4 events. Never request indexing of Preview.

**Output:** exact-SHA automated evidence plus a recorded desktop/mobile visual QA result.

### Stage 6 — SEO, content and AdSense quality gate
This gate is mandatory for every page, not an afterthought:
- The page must satisfy a real user intent with a working tool/calculator as meaningful main content.
- Add original, specific supporting value: what the tool does, how to use it, formula/method, assumptions, worked examples, edge cases, precision/limitations and relevant FAQs/sources where useful. Do not pad with generic paragraphs or target an arbitrary word count.
- Use a unique, accurate title and meta description; clear H1/H2 structure; correct canonical; crawlable internal links; valid sitemap/robots behaviour; structured data only when the page genuinely qualifies.
- Do not keyword-stuff, create near-duplicate doorway pages, fabricate authors/credentials/reviews, copy competitor text or change dates without substantial updates.
- Keep navigation clear. Ads must be clearly distinguishable from tool controls, buttons, download links and navigation. Never encourage clicks or place ads in a deceptive position.
- Do not add AdSense to a thin/non-content-based screen or a page that exists mainly to show ads. The tool plus substantive original supporting content must provide a meaningful user experience.
- Passing this checklist improves policy readiness; it does **not** guarantee AdSense approval or search ranking.

### Stage 7 — Close the page, then move on
A page is **PARITY COMPLETE** only when:
1. Every agreed P0 and P1 row in the competitor matrix is verified green, or any explicitly accepted deviation is documented.
2. Shared golden fixtures produce correct, explainable outputs under the intended precision rules.
3. Target, edge, invalid-input and keyboard tests pass with zero failures.
4. Desktop/mobile visual QA is signed off; no horizontal overflow or broken interaction remains.
5. SEO/content/AdSense checks are recorded as pass, with no unresolved critical issue.
6. Final Preview and required Foundation lanes pass on the exact same candidate SHA.
7. Project Log and Dropbox master plan contain the final evidence, PR, SHA, preview URL and remaining P2 backlog.

Only after these gates close should the assistant say: **“This page is complete; next I propose moving to [next page].”** Do not silently switch scope.

## 3. Branch, PR and commit discipline

- One page = one clean feature branch and one PR, branched from the latest safe `main` after the previous page is approved/merged.
- Do not carry unrelated historical commits into new page PRs. A clean branch makes changed-file selectors accurate and prevents unrelated test lanes from being selected.
- For the currently active Significant Figures PR #144, do not rebase, force-push, merge or rewrite its history as part of adopting this workflow. Finish its existing scope safely.
- Batch code, tests and the project-log update before the first push. Avoid docs-only commits to an active feature PR when they would trigger the same complete PR workflow again.
- Let concurrency cancellation supersede stale runs. Never start a duplicate run while the same SHA's correct run is active.
- Do not create extra branches, PRs, deployments or artifacts without a reason. Keep failure artifacts short-lived and remove obsolete preview/test artifacts when safe.

## 4. Free-tier resource policy

The repository was verified as **public** on 3 December 2026. GitHub documents standard GitHub-hosted Actions runners as free for public repositories. Keep the workflows focused anyway to reduce queue time, noise and artifact storage. If the repository is ever made private, re-check the current billing plan before running broad workflows; GitHub Free currently documents 2,000 included minutes/month and 500 MB artifact storage for private-repository usage.

Cloudflare official Free limits checked 3 December 2026:
- Pages: one concurrent build; up to 500 builds/month; builds time out after 20 minutes. Deployment retention is 30 days, with the 100 most recent deployments plus the current production deployment retained.
- Browser Run (formerly Browser Rendering): 10 minutes of browser time/day, up to 3 concurrent browser sessions, one new browser instance every 20 seconds; Quick Actions have a one-request-per-10-seconds limit.
- Use GitHub Actions/Playwright for repeatable calculator regression tests; reserve Cloudflare Browser Run for the one-off dynamic competitor interaction or a browser capability not available elsewhere.
- Batch competitor interactions in one bounded session. Always close browser sessions in a `finally` block. Keep below the daily quota and leave a safety buffer. After a 429, stop and record the reason; do not hammer retries.
- Create one final Cloudflare Preview per implementation batch, not one deployment for every small intermediate commit. Keep previews noindex and treat old Preview URLs as temporary.

Authoritative limit pages:
- https://docs.github.com/en/actions/concepts/billing-and-usage
- https://docs.github.com/en/billing/concepts/product-billing/github-actions
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/browser-run/limits/

## 5. Minimal tool-selection policy

Use only the tool needed for the next decision:
- **GitHub:** source of truth for branches, commits, diffs, tests, PRs and exact-SHA status.
- **Dropbox master plan:** single durable operating checkpoint and decisions.
- **Web search:** competitor/product/policy/current documentation research, bundled into one pass.
- **Cloudflare Browser Run:** only for dynamic competitor/browser observations that static pages cannot establish.
- **GitHub Actions Playwright:** repeatable local/Preview page regression.
- **Wolfram/Context7 or other specialist tools:** only when a concrete numerical or API question needs independent verification; do not invoke them decoratively.

Do not run the same research through multiple tools without a reason. Save the source, date, input, output and conclusion once, then reuse the evidence.

## 6. Progress reporting and decision format

At meaningful checkpoints report only:
- **Target page / stage**
- **Completed gates** (named, evidence-backed)
- **Open gates / blockers**
- **Changed files and exact commit SHA**
- **Tests: passed / failed / skipped / still running**
- **Production status** (must remain untouched)
- **Next single action**

Do not invent a completion percentage. Use gate states: GREEN = evidence passed; AMBER = incomplete/unverified; RED = known failure. Mark competitor parity only from the matrix, not from impressions or code volume.

## 7. Active page resume card — Significant Figures

As of the 3 December 2026 checkpoint:
- PR #144 exact head: `c56105e0a2d219a00d52b66b77a0f3ead255af55`, OPEN / DRAFT / UNMERGED.
- Session-only Previous Results history: up to 10 successful single calculations, Use again, Clear history, reload clears it; no persistent storage or network calls.
- Significant Figures isolated browser tests: **58 passed, 0 failed**.
- Expression parser/precision-trace prototype tests: **SUCCESS**.
- Cloudflare isolated Preview: **SUCCESS**, selected browser batch **33/33 passed**, production deploy **SKIPPED**. Preview: https://pr-144.zemtools-public-preview.pages.dev/calculator/
- Foundation Check: **SUCCESS**; selected calculator batch **15 requested, 15 executed, 15 passed, 0 failed**; static checks **3/3**; final validation confirmed all selected lanes succeeded.
- No production/main/live/DNS/Cloudflare production change. Wire Size Calculator, Time Calculator and Business Hours Calculator remain locked.
- Competitor parity is **not yet signed off**: Omni has 12 recorded interactive fixtures, SigFigCalculator has one live mixed-expression fixture, and Pearson has official page/example review rather than a full live-widget run.
- Remaining Significant Figures gates: manual latest-Preview desktop and 320px visual/scroll inspection; close remaining competitor fixture gaps; review the Expression scientific-policy decision before further integration. Do not claim parity complete yet.

## 8. Adoption rule

This playbook overrides the previous fragmented step-by-step working pattern for all future ZemTools work. When the user says “Go”, continue the current stage using this sequence; do not ask again for already supplied requirements. Only ask one concise question when a genuine product/scientific decision cannot safely be inferred. Preserve the user's standing rule: preview first, explicit approval before production.
