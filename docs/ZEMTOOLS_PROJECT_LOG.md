# ZemTools Project Memory & Decision Log

**Project:** ZemTools — https://zemtools.com  
**Repository:** https://github.com/saqibali49005-ship-it/utility-platform  
**Master reference code:** `ZT-CORE-2026`  
**Last initialized:** 2026-11-15  
**Purpose:** Durable handover log so future sessions continue from verified project state instead of restarting audits or repeating recommendations.

> This file is the source of truth for recorded project decisions and handovers. Update it after every meaningful task. Distinguish recommendations from implementation, and implementation from verified completion.

## 1. Non-negotiable operating rules

1. **Never edit or deploy production directly.** Work on a separate branch/preview, test it, share the preview, and deploy only after the user's explicit approval.
2. Never merge a PR or deploy without explicit approval.
3. Make small, controlled changes. Protect the existing header, footer, layout, mobile usability, SEO and performance.
4. Never claim a fix, test, merge or deployment succeeded without tool-confirmed evidence.
5. The user is not a programmer. Explain technical work in plain language.
6. Act as an honest business partner. Challenge low-value or risky ideas; do not agree automatically.
7. **Exclude Pakistan** from all GA4, GSC, SEO, keyword and traffic analysis unless the user explicitly changes this instruction.
8. Do not repeat completed work or previously rejected recommendations without new evidence.

## 2. Business strategy

**Core principle:** Build a business, not merely a website. Every development decision must have a business reason.

- Quality over quantity; improve useful existing tools before mass-adding new ones.
- Use real GSC and GA4 evidence, filtered to exclude Pakistan, to set priorities.
- Prove traction in one category before scaling.
- Avoid mass-produced low-value pages, random redesigns, unrelated features, spam backlinks and SEO shortcuts.
- Preserve useful UX and AdSense policy compliance. Do not prioritize ads over product quality.
- No traffic, ranking or revenue guarantees.

### Current strategic direction
- Promising category to investigate: Home & Construction.
- Pages/query themes previously showing early non-Pakistan GSC signals: Fence Calculator, Gravel Calculator, Duplicate Line Remover, Time Calculator and Remove Line Breaks.
- These are **priority candidates, not proof that another optimization is automatically required**.
- Competitor gap analysis for Fence Calculator and Gravel Calculator was identified as a useful research task: compare top Google results, features, formulas, assumptions, content, search intent and unmet user needs.
- PWA/full offline conversion is **postponed** until user demand or analytics justify it. Do not reopen without new evidence.

## 3. Historical analytics snapshot (do not treat as current)

Data previously retrieved on 2026-11-15:

### GSC
Period: 2026-08-11 to 2026-11-11; country filter excluded Pakistan.
- Date report: 1,344 impressions and 10 clicks.
- Query/page breakdowns showed zero clicks in visible rows; anonymized/omitted query data can cause breakdowns not to reconcile.
- Early page signals: Fence Calculator 45 impressions / avg position 8.0; Gravel Calculator 54 / 15.0; Duplicate Line Remover 27 / 13.5; Time Calculator 51 / 37.4; Remove Line Breaks 330 / 83.9.
- Early query signals included fence material calculator, gravel calculator tons, gravel base calculator, wood fence material calculator and remove duplicate lines online.
- These are historical signals only. Pull fresh data before making current performance claims.

### GA4
Period: 2026-10-18 to 2026-11-14.
- United States: 6 active users/sessions; Pakistan excluded from interpretation.
- Very small sample; engagement conclusions were not reliable.
- Pull fresh data before making current performance claims.

## 4. Development / deployment state

### PR #71 — existing performance/CI work
- PR: https://github.com/saqibali49005-ship-it/utility-platform/pull/71
- Branch: `perf/defer-home-catalog-and-ci-fix-2026-11-15`
- Head commit: `14afd931ff69f85673b7bb3dd995ffc552a6cf73`
- Base main at last check: `57b745f0cc8154701c3ee966530db08db3e4817d`
- Last recorded state (2026-11-15): open, mergeable; Foundation Check passed; production deploy skipped.
- Preview: https://86ae7e8c.zemtools-review.pages.dev/
- Branch preview: https://perf-defer-home-catalog-and.zemtools-review.pages.dev/
- No production deployment was recorded. Verify live PR state before relying on this snapshot.
- User decided to leave the live website unchanged regarding performance; do not resume performance changes unless requested.

### Performance evidence caveat
- User reported repeated PageSpeed tests scoring 99–100.
- Assistant's attempted official PSI API request received HTTP 429; no fresh official PSI score was independently obtained.
- Separate direct browser timing was not a PageSpeed score. Never represent it as one.

## 5. Repetition prevention — mandatory

### Before any audit or recommendation
1. Read this file first.
2. Check the latest session handover at the bottom.
3. Identify work already completed, tested, rejected, postponed or awaiting approval.
4. Inspect only the relevant new evidence or changed area; do not restart a full-site audit by default.
5. If the task's current state is unclear, verify the specific page, commit, PR, test or analytics evidence before recommending work.

### No repetition without new evidence
- Do not repeatedly tell the user to optimize the same page just because it was previously identified as an opportunity.
- Do not call a recommendation "completed" unless implementation and verification are recorded.
- Do not call work "not done" merely because the current chat lacks context; check this log and GitHub history first.
- Reopen a completed task only when there is a new bug, regression, new data, changed search intent, measurable opportunity or user request.
- When reopening, state: **what was done before, what new evidence appeared, what remains, and why another change is worthwhile.**
- If no new evidence exists, mark "no action needed now" and move to the next priority.
- Keep rejected/postponed ideas recorded with the reason; do not keep resurfacing them without a material change.

## 6. Task status vocabulary

Use these statuses consistently:
- **Not Started** — not yet attempted.
- **In Progress** — implementation/research is underway.
- **Implemented — Not Verified** — change exists but required tests/review are incomplete.
- **Completed — Verified** — implementation and relevant verification both succeeded.
- **Needs Improvement** — work exists, and new evidence justifies another iteration.
- **Blocked** — cannot proceed; state the dependency.
- **Postponed / Rejected** — intentionally not proceeding; record why.

Every task record should include:
- Task/page or component
- Previous work and decisions
- Status
- Evidence / verification date
- Remaining issue (if any)
- Next action and reason

## 7. Current known priorities and caveats

| Item | Recorded state | Next step |
|---|---|---|
| Fence Calculator | Previously identified as a promising page; repeated optimization recommendations were raised in prior sessions. Exact latest implementation details are not fully captured in this initial log. | Do not blindly re-optimize. Inspect GitHub history/current page and prior work only if a specific audit is requested; identify genuinely new gaps first. |
| Gravel Calculator | Same caveat as Fence Calculator. | Same rule: verify prior changes and new evidence before proposing another iteration. |
| Duplicate Line Remover | Previously identified as a candidate for evidence-led improvement. | Check whether work was implemented before recommending changes. |
| Time Calculator | Previously identified as a candidate for evidence-led improvement. | Check whether work was implemented before recommending changes. |
| Remove Line Breaks | High impressions but weak historical average position in the snapshot. | Reassess with fresh non-Pakistan GSC data before action. |
| PWA / full offline mode | Postponed. | Revisit only with evidence of repeat usage or user demand. |
| Performance changes | User asked to leave live site unchanged. | No new performance work unless requested. |

## 8. Session handover log

### 2026-11-15 — Initial continuity record
- Created this project memory file proposal as a dedicated continuity mechanism.
- Captured business strategy, analytics snapshot, deployment safety rules, known PR #71 state, performance caveat and repetition-prevention protocol.
- Important limitation: older implementation details for individual page optimizations are not yet reconstructed in this initial record. Do not invent them or label them completed. When the relevant GitHub commits/PRs are inspected during a future task, append exact changes and verification evidence here.
- Next operating step: on every ZemTools session, read this file first, then verify only the latest relevant project state and append a new dated handover before ending the session.

---

## Update template

### YYYY-MM-DD — Session handover
- **User's goal:**
- **Files/pages/components changed:**
- **Branch / PR / commit:**
- **Preview URL:**
- **What was implemented:**
- **Tests and verification:**
- **Status:** Not Started / In Progress / Implemented — Not Verified / Completed — Verified / Needs Improvement / Blocked / Postponed / Rejected
- **Decisions made (including rejected ideas):**
- **What must not be repeated:**
- **Remaining issue / dependency:**
- **Exact next step:**
- **Production deployment:** Not deployed / Deployed with explicit approval (include evidence)
