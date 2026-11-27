# ZemTools Development Workflow

Project: ZT-CORE-2026

This guide is the operating procedure for every website improvement. Its purpose is to keep development focused on the requested page or task while the shared quality checks run consistently in the background.

## The normal development path

1. Start from the current `main` commit and create one isolated branch for one clearly scoped task.
2. Read the current project log and confirm the exact target, affected files, locked pages, and acceptance criteria.
3. Inspect the existing implementation before editing. Change only files required for the task; do not combine unrelated cleanup.
4. Run the smallest relevant local checks first, then open or update the pull request.
5. Let Foundation Check and the isolated Cloudflare Pages preview run on the exact PR commit.
6. Review the single canonical preview URL on desktop and mobile. Check the requested behaviour, layout, accessibility, and relevant regressions.
7. Record the exact commit, tests, preview URL, unresolved risks, and next action in the project log.
8. Wait for explicit user approval before any production release.

## What CI runs

Foundation Check uses independent lanes so a failure in one area does not prevent the other diagnostic suites from running:

- **Static and catalog validation:** project structure, contracts, and naming rules.
- **Engine unit tests:** calculation and shared-engine regression suites.
- **Browser setup:** installs the pinned Playwright version and Chromium.
- **Sitewide browser tests:** navigation, responsiveness, accessibility, search and shared UI.
- **Calculator browser tests:** calculator interaction and regression coverage.
- **Text/developer-tool browser tests:** tool-specific UI and functionality.
- **Final `validate` gate:** passes only when every mandatory lane succeeds.

Each test announces a `STARTED` heartbeat with its individual timeout. Browser batch jobs also use an outer 44-minute watchdog (the job limit is 45 minutes); on `SIGTERM`, the runner stops the active test process group, writes an interruption report, and leaves later tests marked as not run rather than hanging silently. The batch runner executes each test in its group even if an earlier test fails or times out. It records individual status and duration in a JSON report and the GitHub Actions step summary. Failure-only reports are retained briefly; a failed test must remain a failed check even though later tests continue.

## Changed-file browser test selection

For pull requests, Foundation Check retrieves the complete changed-file list through the GitHub Pull Requests API. It follows pagination and compares the retrieved file total with the PR changed-file count. The workflow remains triggered for every PR; it does not rely on top-level path filters that can suppress a required check. If the API is unavailable, its response is malformed/incomplete, the totals differ, or a safety limit is reached, the selector receives incomplete data and chooses the full regression set.

When every changed file has a known page-local or engine mapping, only mapped browser regression tests run:

- A page-local HTML/CSS/asset change runs that page's browser suite only.
- A known engine source change runs its engine unit test and owning browser test, without unrelated page browser suites.
- Multiple mapped pages run the union of their relevant tests without duplicate suites.

The selector deliberately falls back to full regression when changes touch workflows, scripts, tests, docs, shared/root CSS or JS, root entry points, config/catalog files, unknown paths, more than 40 files, or when changed-file discovery is missing/incomplete. Non-rendered .assetsignore/.gitignore metadata does not trigger browser suites; static validation remains mandatory. This includes changes to the selector and its own fixtures, so test-selection infrastructure is always exercised against the complete regression suite.

The `validate` job uses `always()` and requires selector, static validation, unit tests and Playwright setup to succeed. Every selected browser lane must succeed; a browser lane may be skipped only when the selector's corresponding list is explicitly empty. Missing outputs do not silently pass the gate.

The Wire Size browser regression appears only once in its owning calculator lane. It receives a 15-minute per-file timeout when selected. It is not duplicated in the sitewide lane or the Cloudflare Pages preview lane; preview retains HTTP route smoke checks for that page.
## Browser-test origin contract

Every browser regression script must support both the local Foundation runner and the isolated Cloudflare Pages preview. Use the shared `tests/helpers/base-url.mjs` helper in new or updated tests; it reads `BASE_URL`, validates an absolute HTTP(S) URL, removes trailing slashes, and defaults to `http://127.0.0.1:4173` for local runs. Existing suites that already implement the same `process.env.BASE_URL` contract may retain that implementation.

Never hardcode a localhost URL into `page.goto`, browser requests, or navigation helpers. The preview job supplies `BASE_URL` as its exact PR preview URL, while Foundation Check supplies the local static-server URL. The static browser-origin contract test runs with selector fixtures and rejects new hardcoded test origins.

GA4 has a deliberate split: its local Foundation mode simulates the production hostname to test event instrumentation, while preview mode visits the actual `*.pages.dev` deployment and verifies that production-only analytics is not initialized or requested there.

## Preview and production separation

The canonical review path is:

`GitHub PR → Foundation Check → sanitized Pages package → Wrangler Direct Upload → zemtools-public-preview → HTTP/browser/noindex checks → user review`

Each PR gets a stable URL in the form `https://pr-<number>.zemtools-public-preview.pages.dev`.

The preview package excludes repository internals, documentation, scripts, tests, hidden configuration, Wrangler Worker configuration, and the production-domain CNAME. Preview responses must send `X-Robots-Tag: noindex, nofollow, noarchive`, and preview `robots.txt` must disallow crawling.

Only the isolated `zemtools-public-preview` Direct Upload project is the canonical PR review target. Cloudflare Preview consumes the same changed-file selector as Foundation Check. Older Git-connected Cloudflare Pages projects may still emit their own branch previews until their settings are separately reviewed and approved; do not treat those duplicate previews as the authoritative review URL.

Production remains separate. A routine push must not deploy production. The existing production job requires a manual workflow dispatch on `main`, explicit `confirm_production_deploy=true`, and the `production` environment. Do not dispatch or migrate production without explicit user approval.

## How to handle failures without wasting time

| Failure area | What to inspect first | Correct response |
| --- | --- | --- |
| Static/catalog | First failed validator and its report entry | Fix only the relevant contract or file; rerun the affected lane and full gate |
| Unit tests | Exact failed test name, expected/actual output | Reproduce with the same test locally; do not edit the UI to hide an engine failure |
| Browser setup | Playwright install/cache and Chromium availability | Retry setup only when the log shows a transient download/runner issue |
| Browser regression | First failing test, page console/network errors, screenshot only when useful | Separate product regression from test harness or preview infrastructure |
| Preview deployment | Wrangler output, deployment ID, branch alias and HTTP status | Confirm artifact, credentials availability and Pages readiness before retrying |
| Final `validate` | The six upstream lane results | Treat it as the summary gate; fix the failed upstream lane rather than rerunning everything blindly |
| Pre-job / zero-job failure | GitHub run metadata and job-creation diagnostics | Classify as infrastructure/workflow startup until logs prove a source-test failure |

Do not repeatedly rerun a whole workflow when one lane is clearly responsible. Retry only a failed job for a transient infrastructure failure; do not retry deterministic code failures without a change. Keep the original failed run for diagnosis.

## Security and release rules

- Never paste Cloudflare tokens, GitHub secrets, or account credentials into chat, source code, logs, screenshots, or project notes.
- The preview job runs only for same-repository PRs; untrusted fork PRs must not receive deployment secrets.
- Keep GitHub token permissions at the minimum required by each workflow.
- Keep preview deployments noindex and never place production-domain CNAME files in the preview package.
- Never merge a workflow or product PR solely because a preview URL exists. Exact-head CI and review are required.
- Do not change DNS, custom domains, current live Cloudflare projects, or production settings during preview prototyping.
- Verify `main` branch protection, the required `validate` check, secret scanning, and `production` environment reviewers in GitHub Settings. These account-level settings cannot be treated as complete until their live configuration has been verified.

## Scope and page safety

Before every task, explicitly identify the one page, calculator, or shared component in scope. Benchmark-locked pages remain untouched until the user explicitly unlocks them. Shared header, navigation, or global CSS work requires a separate impact check because it can affect multiple pages.

For a focused page task, use the smallest relevant browser regression set. Static/catalog validation, selector fixtures, unit-runner self-test and the final Foundation gate remain mandatory while unrelated page browser suites are skipped. Do not make unrelated page edits merely because a test reveals an unrelated pre-existing issue; log it separately and preserve the agreed task scope.

## Completion report

Every task must end with:

- Exact branch, PR, and commit SHA.
- Files changed and a concise explanation of why each changed.
- Static, unit, browser, and preview results, distinguishing passed, failed, skipped, and not run.
- Canonical preview URL and the mobile/desktop review status.
- Production/DNS status, explicitly stating whether either was untouched.
- Remaining blockers and the single next action.

A green CI run proves the tested revision passed its automated checks. It does not by itself prove visual approval, branch protection, production approval, or a production release.
