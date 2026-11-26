# ZemTools Development Workflow — ZT-CORE-2026

**Status:** Workflow foundation proposal on an isolated branch. It is not active on `main` until reviewed, all required checks pass, and the user approves the merge.

## Operating decision: structure before product work

Pause every page, calculator, SEO, content and UI improvement until this workflow foundation is reviewed and activated. Do not continue Significant Figures or any other product task during this phase. Workflow-only changes belong on the dedicated workflow branch and PR.

## The required workflow for every future task

1. **Preflight:** Read the Dropbox Master Plan and canonical project log. Verify active repository, main SHA, open PRs, branch ancestry, locks, recent checks, production triggers and known blockers. Never repeat an already completed investigation without new evidence.
2. **Scope lock:** Define the user problem, one target, acceptance criteria, non-goals, rollback point and exact files. Confirm the target is unlocked. No unrelated refactors or extra tasks.
3. **Baseline:** Record existing behavior, outputs, page metadata, mobile and desktop screenshots, browser console/network state and relevant SEO/performance evidence. Mark unavailable evidence as BLOCKED, not assumed.
4. **Research/spec:** For page or SEO work, apply WHITE (Keyword Intelligence → Topical Mapping → Competitor Gap Analysis → High-Value Content Engineering → Technical & SEO QA). For calculators, document formulas, units, assumptions, sources, rounding/precision rules and edge-case examples.
5. **Test first:** Add the focused expected-behavior checks before implementation. Never remove or weaken existing tests to make a check green.
6. **Isolated implementation:** Create one task branch from the latest approved `main`. Change only approved files. Keep commits small and work recoverable. Never edit `main`, production, DNS or live Cloudflare settings directly.
7. **Automated validation:** Foundation Check runs independent static, unit and browser lanes. Each test batch continues after individual failure or timeout, writes a machine-readable report and still returns non-zero if anything fails. The final `validate` job fails unless all mandatory lanes succeed.
8. **Exact-head preview:** Build preview from the exact PR head SHA. Confirm HTTP status, actual page behavior, assets, console/network, key use cases and responsive layout. Build success alone is not preview verification.
9. **Review:** Keep PR draft until diff, branch ancestry, acceptance checks, browser review, accessibility, SEO, performance, risk and rollback are checked. Do not casually merge or retarget stacked/diverged PRs.
10. **Approval/release:** Production release is a separate, explicitly confirmed manual workflow on approved `main`. GitHub `production` environment reviewers and main branch rules must be verified in repository settings. Obtain user approval before dispatching production.
11. **Post-release:** Run live redirect/canonical/robots/sitemap smoke tests and verify the changed page. Record exact released SHA, evidence and rollback plan in the canonical log.

## CI structure and recovery guarantees

- **Static lane:** foundation, catalog/platform-contract and site-name validators run in a batch.
- **Unit lane:** all engine test suites run in a batch, including a self-test for the batch runner.
- **Browser lane:** local site starts once; all existing browser regression suites run sequentially with explicit per-test timeouts. The Wire Size regression keeps its longer 15-minute allowance; locked pages are regression-only and remain unchanged.
- **Final gate:** `validate` retains its historical job ID and runs with `always()`. A missing, failed, skipped or cancelled lane fails the gate; there is no false green.
- **Failure evidence:** only small JSON reports and the browser server startup log are uploaded on failure, with five-day retention. Routine artifacts are not retained.
- **Concurrency:** newer commits can cancel superseded validation on the same PR/ref; unrelated PRs are isolated. Live smoke checks are not cancelled mid-run. Production releases use a separate queue.
- **Timeouts:** jobs and individual test processes have maximum runtimes. A hanging test is terminated and the next test still runs. GitHub runner queue/setup outages are infrastructure blockers, not source-code failures.
- **No blind retry:** inspect exact SHA, job state and logs first. Retry only the failed/transient part when the cause supports retry.

## Failure playbook

| What happened | Classification | Required response |
|---|---|---|
| Run fails before any job exists | Dispatch/check-suite/runner infrastructure | Inspect run/check-suite/attempt details. Do not change application code or call it a test failure. |
| Runner starts but checkout/setup/dependency fails | Environment/dependency | Preserve setup evidence; fix only the setup issue. |
| A test assertion fails | Code/regression | Identify exact test and output; reproduce narrowly, fix, then rerun focused and full gates. |
| A test hangs or times out | Test/runtime | Terminate only that test process group; report it; continue remaining tests. |
| Preview deploy passes but URL is inaccessible | Preview/access | Mark NOT VERIFIED. Fix access or provide another preview. No release. |
| Preview SHA differs from PR head | Stale evidence | Reject it and verify the exact head. |
| PR diverges or has a blocked base | Git ancestry | Stop merge/rebase. Compare base, head and merge-base before a deliberate recovery plan. |
| Production workflow requested | Release | Require approved SHA, green gates, verified preview, GitHub environment approval and explicit user approval. |

## Status vocabulary

- **NOT STARTED** — no work performed.
- **IN PROGRESS** — task or validation is actively running.
- **BLOCKED** — a specific dependency prevents progress; state evidence and recovery.
- **FAILED** — a reproducible check/task failed; name the exact step.
- **PASSED** — named check passed at an exact SHA.
- **VERIFIED** — exact-head preview/live behavior was actually inspected.
- **APPROVED** — user explicitly approved the exact release action.

Every task must end with a verified handoff or a named blocker and next action. Do not leave vague pending items or claim success for unverified work.

## Activation gate — product work stays paused until all are verified

- [ ] Workflow-only PR passes Foundation Check, including every lane and final `validate` gate.
- [ ] Test-batch self-test proves continuation after both failure and timeout.
- [ ] PR preview from exact head is reachable and behaviorally verified on desktop and mobile.
- [ ] User reviews and approves merging the workflow foundation.
- [ ] GitHub main rules require PR review and the `validate` status check.
- [ ] GitHub `production` environment has required reviewers/approval configured.
- [ ] Main push no longer triggers production deployment; manual confirmation is required.
- [ ] Dropbox Master Plan and canonical project log are reconciled with the active workflow.

**Product work gate:** Do not resume Significant Figures or any other calculator/page improvement until every activation item is verified. Merging workflow code alone does not establish GitHub account-level protection.

## Follow-up finding from first exact-head CI run

- Static/catalog validation and unit regression lanes passed. Cloudflare Wrangler config validation, isolated preview deployment, all seven route HTTP checks, and all eight configured preview browser runs passed. Production deploy and cleanup jobs were skipped as intended.
- The local full-site browser lane remained in progress after starting 34 browser test scripts sequentially in one job. Its run metadata continued reporting the same active step and no step-level failure, but the connector did not expose a usable log/artifact; do not infer a hang or an assertion failure without logs.
- This reveals a time-to-feedback bottleneck rather than a proven test bug. The workflow needs separate browser batches by functional area (e.g., core navigation/responsive, calculators, content/text tools) with explicit per-batch timeout and batch summaries. Each batch can continue after individual test failures while the independent batches run concurrently. The final `validate` gate must require all browser batches and other lanes to succeed.
- A browser suite that exceeds its per-test timeout is terminated/reported and later tests continue. A hard GitHub job timeout still ends the job and cannot be bypassed by an in-step runner; keep batch runtime comfortably below job timeout and split workload before raising job limits.
- Do not commit a job split until the current run result/logs are available or the revised grouping and timeouts have been locally validated. Keep PR draft. This checkpoint records the required design correction; it does not claim the current browser lane passed.
- Main-branch protection and production environment reviewers remain unverified because the connected GitHub integration lacks the required administration permission. Rulesets API returned an empty list. User must configure required PR review and the stable `validate` check on `main`, and required reviewers on environment `production`, via GitHub settings before workflow activation.
- Wolfram reliability resources support modelling a system as series/parallel components and using fault trees / component importance; however no measured failure-rate sample exists for ZemTools, so no numeric reliability percentage is asserted. Wolfram Testing Framework documentation emphasizes test-event monitoring and reporting. Context7's official GitHub Actions docs confirm final `always()` gates and concurrency queue semantics; queue size/throughput remains controlled by GitHub, not by project code.

