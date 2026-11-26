## ZemTools Smooth Development Workflow (ZSDW-2026) — permanent operating standard
Date established: 27 November 2026
Canonical project: ZT-CORE-2026
Active repository: saqibali49005-ship-it/utility-platform
Active target as of this checkpoint: Significant Figures Calculator (/calculator/) only.

### Why this workflow exists
Reduce regressions, wasted CI cycles, repeated investigations, and premature release claims. A page improvement is not complete merely because code has been written or a preview deployment exists.

### Non-negotiable safeguards
- Read this Master Plan and latest project log / active PR state before any work.
- Do not repeat completed investigations; link the evidence and continue from the exact open checkpoint.
- Scope one user-approved page/task at a time. Current active target remains Significant Figures only.
- Never modify locked pages (Wire Size Calculator, Time Calculator, Business Hours Calculator) unless explicitly unlocked.
- Audit before edits; make the smallest relevant change and preserve existing page behavior, URLs, SEO metadata, accessibility, and responsive behavior.
- Use feature branches and draft PRs. No merge, push to main, production deployment, DNS, or live configuration change without explicit user approval.
- Never claim tests passed, preview verified, or Rule Green without exact-head evidence.

### Eight-stage mandatory workflow
1. PREFLIGHT: Read project charter, project log, latest PRs, changed files, branch ancestry, workflow runs and outstanding failures. Confirm active repository and target. Detect stacked PRs and specify their base/head commits.
2. BASELINE: Capture target page source/DOM, canonical/title/meta/schema, current calculator outputs, screenshots at 320/390px and desktop widths, console errors, network failures, and baseline Lighthouse/PageSpeed where feasible. Store commit SHA and evidence links.
3. RESEARCH & SPEC: Apply WHITE (Keyword Intelligence → Topical Mapping → Competitor Gap Analysis → High-Value Content Engineering → Technical & SEO QA). Record user problem, evidence, formulas/sources, expected behavior, non-goals, affected files, acceptance tests, and rollback.
4. TEST-FIRST IMPLEMENTATION: Add focused regression tests first. Run them and record expected RED. Implement smallest isolated fix/feature. No unrelated files/refactors. Avoid duplicate logic; use shared engine only where scope and parity justify it.
5. FOCUSED TESTS: Run target-specific unit tests, exact decimal/edge cases, invalid-input and validation cases, keyboard behavior, empty/reset/error states, and target browser tests. Use deterministic fixtures and explicit expected outputs. No silent warning-only test failures.
6. REGRESSION & STATIC QA: Run the necessary Foundation checks; ensure no unrelated page has been modified. Check links/routes, console errors, canonical/indexability/schema, mobile horizontal overflow, accessibility labels/keyboard/focus, and shared UI behavior only where affected. Separate infrastructure/startup failures from test assertion failures.
7. EXACT-HEAD PREVIEW: Deploy the same commit SHA intended for review to isolated preview. Verify target URL, engine asset, CSS/JS assets, HTTP status and behavior. Review mobile and desktop. If preview is blocked (403/DNS/unreachable), record as NOT VERIFIED; deployment success alone does not equal page verification.
8. RELEASE & LOG: Update PR summary with changed files, exact SHA, test evidence, preview URL, visual checks, known limitations and release recommendation. Keep PR draft until gates pass. Obtain explicit user approval before merge/release. After approved release, run live smoke tests and append project log.

### CI reliability design principles
- Keep correctness-critical checks mandatory; do not remove tests to make the workflow green.
- Split the monolithic serial Foundation job into logically independent jobs (static/contract, unit tests, target browser regression, sitewide browser regression) only after reviewing dependencies and runner limits. Use needs dependencies for deployment/preview gates.
- Capture all job outcomes and upload Playwright traces/reports/screenshots on failure using always() where appropriate.
- Use isolated Playwright browser contexts and deterministic tests; use first-retry traces on CI. Separate desktop and mobile viewport projects.
- Avoid global concurrency groups that cancel unrelated work. Group by workflow + ref for checks; serialize production deployments separately. Use queueing rather than cancellation for production release jobs. Cancel stale preview runs only when safe and scoped to the same PR.
- A job that fails before runner assignment or has zero executed steps is an infrastructure/dispatch failure, not a code test failure. Classify and diagnose separately. Never mark pass/fail based only on run-level conclusion; inspect jobs and steps.
- Pin runtime/tool versions deliberately, cache dependencies where useful, and avoid downloading/installing the same browser/tool repeatedly when a safe shared setup is possible.

### Required completion report (every task)
- Target page and user problem:
- Baseline and evidence:
- Branch / PR / base SHA / head SHA:
- Exact files changed and why:
- Unit test results:
- Browser test results (desktop + mobile):
- Regression/static/SEO checks:
- Preview deployment and exact URL:
- Preview page verified? yes/no, with reason:
- Remaining risks / unverified items:
- Production touched? must be NO unless explicitly approved.
- Next action and project log reference:

### Rule Green definition
Rule Green requires all required exact-head checks to pass, preview to be reachable and behaviorally verified at desktop/mobile, no unreviewed scope expansion, and all release safeguards retained. Ranking, AdSense approval, or future outcomes are not part of Rule Green.

### Current audit findings — 27 Nov 2026
- Active workflow file .github/workflows/foundation-check.yml contains one serial validate job; target Significant Figures unit + browser tests sit among a large sitewide sequence.
- Latest inspected run IDs 45893426977 and 45896804777 show failed at run level; job lookup returned empty arrays. The precise causes remain unverified. Do not assume runner_id=0 without exact current-run evidence.
- PR #136 is draft and stacked on PR #135. PR #135 is draft, open, not mergeable at last read. Keep ancestry and base/head commits explicit.
- PR #136 includes a Significant Figures explanation UI and tests, but the current branch validation is not established green. A bot reported preview deployment success for commit 45d84e8; external automated preview access was reported 403. Page-level verification remains pending.
- cloudflare-production-deploy.yml runs production deploy on main push OR a confirmed manual dispatch; it uses environment production. Required environment reviewers/branch restrictions were not confirmed in this audit. Verify these in GitHub settings before any main merge/push.
- live-redirect-smoke.yml uses a fixed concurrency group with cancel-in-progress:true; inspect whether overlapping checks could cancel each other. Do not alter until reviewed and tested.
- No merge, main change, production deployment, DNS or live website change was made in this workflow audit.

### Official technical references consulted
- GitHub Actions workflow concurrency: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
- Playwright test isolation / browser contexts: https://playwright.dev/docs/browser-contexts
- Playwright retries and traces: https://playwright.dev/docs/trace-viewer
