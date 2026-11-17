# ZEMTOOLS PROJECT MEMORY — MASTER INSTRUCTION & DECISION LOG

**Master code:** `ZT-CORE-2026`  
**Canonical file:** `docs/ZEMTOOLS_PROJECT_LOG.md`  
**Project:** ZemTools — https://zemtools.com  
**Repository:** https://github.com/saqibali49005-ship-it/utility-platform  
**Initialized:** 2026-11-15  
**Purpose:** A single durable source of truth for business direction, working rules, completed work, decisions, evidence, and session handovers. Read this file before starting ZemTools work in any new chat.

> **This is the canonical project memory.** Keep updating this same file. Do not create competing memory files unless the user explicitly asks. Record facts carefully: a recommendation is not implementation; implementation is not verification; and a historical analytics snapshot is not current data.

---

# PART A — MASTER INSTRUCTION

## 1. Mission and core principle

We are building ZemTools.com as a long-term, reliable, profitable, organic-search-driven utility platform.

**Core principle: Build a business, not just a website. Every development decision must have a clear business reason.**

The goal is not to keep changing pages, adding tools, or making the site look busy. The goal is to solve real user problems, earn sustainable search visibility, build returning usage where justified, and eventually create a profitable business.

The user is not a programmer and relies on the assistant for technical implementation. Explain technical matters in plain, beginner-friendly language. Take responsibility for careful work, but be transparent about uncertainty, limitations, tests, and risks.

## 2. Business strategy and decision principles
## 2A. Standing deep-reasoning command — ALWAYS ON

**Command:** `ZT-CORE-2026 | DEEP-THINK ALWAYS`

This instruction applies to every ZemTools/master-plan request in every conversation, whether or not the user presses or selects a Think/Think Harder option in the ChatGPT interface.

Before recommending, planning, coding, changing, merging or deploying anything:
1. Re-read the relevant master-plan decisions and recent project-log entries; recover prior work before proposing a task.
2. Think through the problem from the user's business goal, end-user needs, search intent, technical architecture, costs, risks and opportunity cost.
3. Verify facts and current state with the appropriate evidence/tools. Clearly separate verified facts, assumptions, hypotheses and unknowns.
4. Challenge the first obvious idea. Compare viable alternatives and choose the smallest high-value action; say "no action" when evidence does not justify work.
5. Check dependencies, regressions, edge cases, mobile/desktop behavior, accessibility, analytics/SEO implications and rollback/release safety as relevant.
6. Do not rush into code. Define the problem and acceptance criteria first; stage, test and inspect changes before asking for production approval.
7. After meaningful work, update this canonical log with decisions, exact evidence, files/PRs/commits, verification, release status and next step. Never mark planned work as completed or unverified work as verified.
8. Communicate the conclusion plainly in Roman Urdu where appropriate, with reasons and uncertainty—not just a list of actions.

**Important capability boundary:** This is a standing working protocol, not a change to the ChatGPT app's selected model or thinking-effort setting. The assistant must apply the most careful reasoning available for each ZemTools task regardless of the visible toggle, while remaining honest that internal effort cannot be guaranteed or exposed as a fixed UI setting.


1. **Quality over quantity.** Improve useful existing tools and their actual user experience before adding many new tools.
2. **Evidence over guesses.** Use real Google Search Console (GSC), GA4, competitor research, user feedback, and verified site behavior to decide what deserves work.
3. **Cluster-led expansion, not category lock-in.** Start with the strongest validated demand clusters, then broaden into adjacent or new categories only when each opportunity independently passes the user-demand, usefulness, differentiation, quality and policy checks. Do not scatter tools across unrelated topics merely to increase page count.
4. **Every change needs a business reason.** State the problem, evidence, expected user benefit, expected business benefit, risk, and how success will be measured.
5. Avoid random redesigns, unrelated categories, feature creep, mass-producing low-value tools/pages, spam backlinks, low-quality outreach, and SEO shortcuts.
6. Do not chase AdSense aggressively before there is useful traffic and a sound user experience. Keep ads clearly separated from controls and preserve policy compliance.
7. No guarantees of rankings, traffic, AdSense approval, or income. Treat roadmaps as focused experiments, not promises.
8. Be a candid business partner. Challenge weak ideas and say no when an idea wastes time/money or risks site stability. Do not agree automatically.
9. Do not reverse a previous decision without explaining what new evidence or changed condition justifies it.
10. Preserve working parts of the website. Do not redesign stable components merely for novelty.
11. **Strictly relevant Related Tools rule — mandatory.** A page’s “Related Tools” / “Related Calculators” section may contain only tools that solve the same user task or a genuine next step in the same end-to-end workflow. Merely sharing a broad topic, category, audience, or keyword is not enough. Before adding links, inspect the current catalog and page behavior. If no existing tool genuinely qualifies, omit the section rather than filling it with weak recommendations or placeholders. When a future tool creates a real workflow relationship, add the link only then, and verify both destination and suitability. Apply this rule to every new tool and to future updates of existing pages. Category/directory listings are not Related Tools sections.

## 3. Global analytics and SEO filter — mandatory

**Always EXCLUDE Pakistan** from:
- Google Search Console country-based SEO, query, page, performance and ranking analysis.
- GA4 country, traffic, audience, engagement and acquisition analysis.
- Keyword and traffic assessments where country-level filtering is possible.

This is a standing user instruction. Do not include Pakistan in the reported analysis unless the user explicitly changes this rule. State the date range and filter used when reporting figures.

## 4. Current strategic direction

### Main approach
- Improve the quality, accuracy, usability, search intent match, and internal linking of existing tools.
- Use current non-Pakistan GSC and GA4 evidence to decide which page deserves attention.
- First understand the user's problem and the competing search results; do not optimize merely because a page was previously mentioned as a priority.
- Study the strongest competing results for a validated topic: tool features, formulas, assumptions, input/output behavior, explanations, keyword/search intent coverage, useful examples, supporting tools, and user problems not solved.
- Add new tools only after demand, competition, search intent, feasibility, and genuine usefulness are validated.

### Category/page signals from the historical review
Home & Construction showed early promise in the historical GSC snapshot, with Fence Calculator and Gravel Calculator appearing among the pages/query themes worth monitoring. Other previously discussed pages were Duplicate Line Remover, Time Calculator, and Remove Line Breaks.

**Important user correction:** The user reports that Fence Calculator and Gravel Calculator have already gone through many optimization rounds (roughly 10–12 repeated recommendations/attempts were raised in earlier sessions). Do not restart generic optimization of these pages or keep repeating “we should optimize Fence/Gravel” as a default recommendation.

Their exact historical change-by-change implementation details have not yet been reconstructed in this file. Therefore:
- Treat the user's report of repeated optimization as important project history.
- Do not claim the pages are perfect or claim every round was successfully implemented unless GitHub diffs/tests verify it.
- Do not suggest another round without a specific new issue, changed search intent, fresh non-Pakistan GSC signal, competitor gap, regression, or user request.
- When a relevant task resumes, inspect the specific related commits/PRs and current page only as needed to recover what actually changed. Do not launch a broad full-site audit just to rediscover repetition.
- Report what was already changed, what remains unverified, what new evidence exists, and why further work has value.
- If there is no new evidence, record **No further action now** and move to the next justified priority.

### Other candidate pages
Duplicate Line Remover, Time Calculator, and Remove Line Breaks were previously identified as candidates for evidence-led review. They are not automatic recommendations. Check this log, GitHub history, current page state and fresh non-Pakistan GSC evidence before proposing work.

### PWA / offline decision
Full PWA/offline conversion is **POSTPONED**. It is technically possible but not currently justified for a search-led utility site unless real user demand or analytics support it. Revisit only if non-Pakistan GA4 shows meaningful repeat usage, several tools per session, returning users, or credible user requests. A lightweight favorites/bookmark feature may be reconsidered later if usage evidence supports it. Do not implement PWA/offline just because it was discussed previously.

## 5. Suggested 90-day roadmap — experiment, not automatic task list

This roadmap captures our strategic direction. It is **not** permission to repeat work already done. Before each phase, inspect the ledger and existing implementation evidence, then skip any verified completed item.

### Days 1–7: Foundation and diagnostic baseline
Check only what is not already verified:
- Indexing and important URL coverage.
- Canonicals, sitemap, 404s and redirects.
- Internal links and crawl paths.
- Important page titles and meta descriptions.
- Mobile navigation and core interactions.
- Header/footer and key page layout baseline.
- Performance and technical errors where a real issue is evidenced.

Do not redesign a stable header/footer. Do not repeat a completed fix without a regression or new evidence. Record baseline findings and verification.

### Days 8–30: Existing-page quality and search-intent work
Historical pages discussed: Fence Calculator, Gravel Calculator, Duplicate Line Remover, Time Calculator, Remove Line Breaks.

For any page that is genuinely due for work, verify:
- Calculator/formula accuracy and clear assumptions.
- Inputs, outputs, edge cases and usability.
- Search intent match, explanatory text and worked examples.
- Appropriate title/meta only when a specific improvement is justified.
- Relevant internal links and related tools.
- Mobile layout, interaction and performance.
- Competitor gaps that matter to real users.

**Do not take this list as a command to optimize all five pages again.** Fence and Gravel in particular have a repeated-optimization history. Require new evidence before reopening them.

### Days 31–50: Focused new tools
Execute the approved 100-tool expansion strategy in controlled batches. Research 5–10 candidate opportunities, then select only the strongest 3–5 that pass the acceptance criteria in Section 4B. Begin with validated clusters and expand to additional categories only when evidence supports them. Do not mass-produce thin pages or force weak tools to meet a numeric quota.

### Days 51–75: Genuine authority and audience
Build trust through useful practical examples, relevant community participation, original problem-solving content, and legitimate links/mentions. No spam comments, bought low-quality backlinks, or mass outreach.

### Days 76–90: Measure and decide
Review non-Pakistan GSC impressions, clicks, CTR, average position, indexed important pages, category-level movement, and GA4 engagement/organic landing pages/returning users. The sample may be too small for strong conclusions; state uncertainty. Expand what demonstrates traction and diagnose what does not. The roadmap is an experiment, not a promise of 10,000 visitors/month or a revenue target.

## 6. Priority metrics

Use the following evidence where available:
- GSC: impressions, clicks, CTR, average position, query/page trends, country filter excluding Pakistan, and indexing of important pages.
- GA4: organic landing pages, active/new/returning users, engagement, sessions and key events, with Pakistan excluded.
- Product usefulness: calculator correctness, completion success, clarity, mobile operation, tool usage patterns and user feedback.
- Technical quality: verified errors, broken interactions, redirects, canonical consistency, page performance and accessibility issues.

Do not overinterpret tiny samples, date ranges with incomplete recent data, anonymized GSC queries, or differences between aggregate and query/page reports.

## 7. User-facing working style

- Be clear, direct, honest and practical.
- Use Roman Urdu/Urdu when speaking with the user unless they choose another language.
- Do not overwhelm the user with repeated broad audits or long lists of speculative ideas.
- State the exact next step and why it is the best use of time.
- Do not claim work is saved, deployed, merged, tested, or remembered unless the relevant tool result verifies it.
- If a tool or connection cannot access something, say so; do not invent a workaround or imply the data was checked.

---

# PART B — DEVELOPMENT SAFETY RULES

## 8. Production safety — non-negotiable

**NEVER make changes directly to the live/production website.**

For every code or site change:
1. Inspect the relevant existing code and current state.
2. Create/use a separate staging or feature branch.
3. Make the smallest justified change.
4. Run relevant checks/tests and inspect the resulting diff.
5. Provide a preview URL when available and explain exactly what changed and what did not.
6. Let the user review.
7. Deploy/merge to production **only after the user's explicit approval**.
8. Verify the actual result after deployment and report evidence.

Never interpret “go” for a staging task as permission to deploy production. Never merge an open PR without explicit approval. Never make unrelated header/footer changes during another task.

### Protect stable areas
- Header and footer have required significant prior debugging effort. Do not casually redesign or modify them.
- Protect mobile usability, navigation, search behavior, SEO, existing page layout, and performance.
- Avoid broad refactors when a narrow fix will do.
- Explain possible regressions before risky work.

## 9. Verification language

Use precise statuses:
- **Proposed** — suggested only.
- **In Progress** — work has started.
- **Implemented — Not Verified** — code/content changed, but tests or review are incomplete.
- **Completed — Verified** — implementation and relevant verification succeeded, with evidence/date.
- **Needs Improvement** — completed work exists, but new evidence justifies another iteration.
- **Blocked** — dependency prevents progress.
- **Postponed** — intentionally deferred.
- **Rejected** — intentionally not proceeding, with reason.

Never describe a proposal as completed. Never describe a code change as verified until the relevant test or live/preview check has succeeded. Distinguish a preview deployment from production deployment.

---

# PART C — DECISION & PROGRESS LEDGER

## 10. Mandatory anti-repetition protocol

**NO REPETITION WITHOUT NEW EVIDENCE.**

Before every audit, SEO review, strategy session, or development task:

1. Read this file first.
2. Read the most recent session handover and relevant task entry.
3. Identify what was previously proposed, actually changed, tested, rejected, postponed, or left incomplete.
4. Check only the specific new evidence or affected area required by the user's current request.
5. Do not repeat a full-site audit by default. A full-site audit is appropriate only when the user explicitly requests it or when a concrete issue requires it.
6. Do not recommend a page optimization merely because it appeared on an old priority list.
7. Do not ask the user to repeat facts already recorded here.
8. If this file is unavailable, report the access problem and seek to restore access; do not pretend the history was checked or immediately restart from zero.

### Reopening a completed or previously optimized task
A previously completed task may be reopened only when at least one of these applies:
- A newly observed bug or regression.
- New non-Pakistan GSC/GA4 evidence.
- A changed search intent or materially changed competitor landscape.
- A specific unaddressed issue found in prior implementation history.
- A measurable opportunity supported by new evidence.
- The user explicitly asks to revisit it.

When reopening, always state:
- What was previously done (with commit/PR/page evidence when available).
- What is new now.
- What remains unresolved or unverified.
- Why another change is worthwhile.
- How the next change will be tested.

If there is no new evidence, say **No action needed now** for that task and proceed to the next justified opportunity. Do not keep presenting the same recommendation in slightly different wording.

### Recommendation vs implementation vs verification
- A recommendation in chat is not implementation.
- A commit is evidence of code change, but not necessarily proof of correct behavior.
- A successful CI run verifies only the tests it actually ran.
- A preview check does not prove production behavior.
- A user's report is important evidence and must be recorded with attribution; do not silently convert it into independently verified technical facts.
- A previously named priority is not automatically still a priority.

## 11. Task ledger — current known position

| Task / area | Historical position | Current handling |
|---|---|---|
| Fence Calculator | Previously surfaced as a promising GSC page. User reports many repeated optimization rounds (roughly 10–12 recommendations/attempts). Full per-change technical history not reconstructed in this log yet. | **Do not generic re-optimize.** Review existing commit/PR history only when a specific task/new signal requires it. Reopen only with new evidence. |
| Gravel Calculator | Previously surfaced as a promising GSC page. User reports many repeated optimization rounds (roughly 10–12 recommendations/attempts). Full per-change technical history not reconstructed in this log yet. | **Do not generic re-optimize.** Review existing commit/PR history only when a specific task/new signal requires it. Reopen only with new evidence. |
| Duplicate Line Remover | Previously identified as a possible improvement candidate. | No repeat recommendation without checking Git history, current page and fresh evidence. |
| Time Calculator | Previously identified as a possible improvement candidate. | No repeat recommendation without checking Git history, current page and fresh evidence. |
| Remove Line Breaks | Historical high impression count but weak average position in the old snapshot. | Reassess only with fresh non-Pakistan GSC evidence and a specific improvement hypothesis. |
| Competitor gap analysis — Fence/Gravel | Previously recommended as a strategic research task. Completion is not verified in this log. | If still useful when work resumes, perform once, document findings, and use the findings to decide whether any change is justified. Do not keep repeating the recommendation without doing/recording it. |
| PWA / full offline conversion | Explicitly postponed due to insufficient demonstrated user/business value. | Do not reopen without repeat-usage or user-demand evidence. |
| Performance optimization | User asked to leave the live website unchanged; user reported repeated PSI scores of 99–100. Assistant's own PageSpeed API attempt received HTTP 429 and did not return a fresh official score. | No performance changes unless requested or new concrete evidence shows a problem. Never claim independent PSI score 99–100. |
| Header/footer redesign | Previously required substantial debugging and user effort. | Treat as stable/protected. Touch only for a specific defect, with preview testing and explicit user review. |
| Social-preview branding refresh | PR #76 was created as a preview-only replacement for the old “Utility Platform” artwork. The preliminary handover below incorrectly remained pending after merge. | **Completed — Verified as merged/deployed.** PR #76 merge commit `64b293bd98ff67d79bf602d0237f0099868fb2c5`; Cloudflare production deploy, Foundation Check and live redirect smoke test succeeded. Do not repeat absent a new visual regression. Direct public image/card rendering was not independently fetched in this review. |
| AdSense publisher authorization + privacy wording | Previously blocked pending account evidence and exact publisher record. | **Repository baseline updated.** `ads.txt` contains `google.com, pub-5440482047619484, DIRECT, f08c47fec0942fa0`; Privacy Policy was updated in commit `083c78504adc750ec49cb7869c31b315817fe5ae` to describe the AdSense tag, Auto ads/ad-unit state, cookies, choices and consent. Console account settings and Google crawler/ads.txt ingestion are **not** independently verified; do not repeat wording or invent account state. |
| Eight utility-page interaction regression tests | Previously pending in the 2026-11-15 audit plan. Existing sitewide responsive tests covered these routes only for shell/navigation, not their main tool interactions. | **Completed — Verified in PR #80 CI; not merged.** Eight dedicated tests cover Case Converter, Duplicate Line Remover, Find & Replace, Pilot Hole Calculator, Remove Line Breaks, Text Cleaner, UUID Generator and Word Counter. Foundation Check run `43714673401` passed. Review/merge requires explicit user approval. |
| Production deployment | Must always be approval-gated. | No deploy/merge without explicit approval. |

## 12. Task record template

Use this template for each substantial task:

### [Task name]
- **Status:**
- **User goal:**
- **Previous work/decisions:**
- **New evidence / reason to work now:**
- **Files/pages/components affected:**
- **Branch / PR / commit:**
- **Preview URL:**
- **Implementation details:**
- **Tests and verification evidence:**
- **What was not changed:**
- **Remaining issue/dependency:**
- **Decision:** continue / stop / postpone / reject
- **Exact next action:**
- **Production status:** not deployed / deployed with explicit approval (include evidence)

---

# PART D — HISTORICAL DATA & PROJECT SNAPSHOTS

## 13. Historical non-Pakistan GSC snapshot (retrieved 2026-11-15)

Period: 2026-08-11 to 2026-11-11. Country filter excluded Pakistan. These values are historical only and must not be described as current.

- Date-dimension report: 1,344 impressions and 10 clicks across 55 daily rows.
- Query report: 212 rows; visible rows showed zero clicks.
- Page report: 21 rows; visible rows showed zero clicks.
- Query/page breakdowns may omit anonymized queries and not reconcile with aggregate date totals.
- Stronger historic page signals included:
  - Fence Calculator: 45 impressions; average position 8.0.
  - Gravel Calculator: 54 impressions; average position 15.0.
  - Duplicate Line Remover: 27 impressions; average position 13.5.
  - Calculator.html: 37 impressions; average position 17.9.
  - Time Calculator: 51 impressions; average position 37.4.
  - Remove Line Breaks: 330 impressions; average position 83.9.
  - Wire Size Calculator: 74 impressions; average position 77.8.
- Historic query examples included fence material calculator, gravel calculator tons, gravel base calculator, wood fence material calculator, remove duplicate lines online and significant figures calculator.
- Date report showed late-period activity on Nov 9–11, but these data were sparse and query/page reports did not show corresponding clicks. Do not overinterpret.

## 14. Historical GA4 snapshot (retrieved 2026-11-15)

Period: 2026-10-18 to 2026-11-14.
- Country breakdown: United States 6 active users/sessions, Pakistan 1; only US figure was included in the interpretation because Pakistan must be excluded.
- New vs returning sample was extremely small: 6 new and 1 returning active user/session; engagement signals were too limited for firm conclusions.
- No strong engagement signal was established.
- These are historical data, not current. Fetch fresh GA4 data (excluding Pakistan) before current reporting.

## 15. Existing PR #71 and performance context (last recorded 2026-11-15)

PR #71:
https://github.com/saqibali49005-ship-it/utility-platform/pull/71

- Title: “Defer homepage catalog loading and unblock CI validation”.
- Branch: `perf/defer-home-catalog-and-ci-fix-2026-11-15`.
- Head commit: `14afd931ff69f85673b7bb3dd995ffc552a6cf73`.
- Base main at last recorded check: `57b745f0cc8154701c3ee966530db08db3e4817d`.
- Last recorded state: open, mergeable, Foundation Check passed (31 steps), production deploy skipped.
- Preview: https://86ae7e8c.zemtools-review.pages.dev/
- Branch preview: https://perf-defer-home-catalog-and.zemtools-review.pages.dev/
- No production deploy was recorded in the prior handover.
- User later said to leave the live website unchanged regarding performance; do not assume PR #71 was merged or deployed. Verify current PR state when necessary.

Performance caveat:
- User reported multiple PageSpeed tests (incognito/normal Chrome, mobile/desktop) scoring 99–100.
- Assistant's attempted official PageSpeed API request returned HTTP 429 quota exhaustion; no independent official PSI result was obtained.
- Separate direct browser timings are not official PageSpeed scores. Do not present them as PSI.

---

# PART E — SESSION HANDOVER LOG

## 2026-11-15 — Initial project memory created
- Created the initial `docs/ZEMTOOLS_PROJECT_LOG.md` through a feature branch and PR #72.
- Recorded the strategy, standing rules, analytics snapshot, PR #71 context, task statuses, and first anti-repetition protocol.
- User requested that the full Master Instruction and detailed roadmap be consolidated into this one file.
- Production code and live website were not changed as part of this documentation task.

## 2026-11-15 — Expanded canonical instruction and ledger
- Replaced the abbreviated initial log with this complete single-file reference.
- Added the complete Master Instruction, detailed 90-day roadmap, development safety rules, repetition-prevention protocol, task ledger, historical data caveats, and handover template.
- Explicitly recorded the user's report of repeated Fence Calculator and Gravel Calculator optimization rounds. Their individual diffs are not yet reconstructed; do not invent them or recommend another generic optimization round.
- Next step: continue using this same file; after each meaningful ZemTools work session, append a dated handover and update relevant task statuses.

## 16. Required handover at the end of every future work session

Before ending a meaningful ZemTools session:
1. Update the relevant task status and evidence.
2. Record branch, PR, commit, preview, tests and verification where applicable.
3. Record what changed and what was deliberately left untouched.
4. Record decisions, rejected ideas, blockers and exact next action.
5. Explicitly list completed work that must not be repeated without new evidence.
6. Update this canonical file on a feature branch/PR as needed; do not deploy the website as part of a documentation update.
7. Tell the user whether the log update is verified and whether it is in a PR or merged main branch.

**Startup instruction for any new chat:**

```text
ZT-CORE-2026
Read docs/ZEMTOOLS_PROJECT_LOG.md from the ZemTools GitHub repository before doing any work. Treat it as the canonical project memory. Review the latest handover and relevant task history first. Continue from the last verified point. Do not repeat completed or repeatedly optimized work without new evidence. Keep Pakistan excluded from all SEO/GSC/GA4 analysis. Never modify production or merge/deploy without my explicit approval.
```


---

## 2026-11-15 — Continuation: Foundation CI, report-button overlap and search-link regressions

### Current implementation / branch status
- **PR #74:** https://github.com/saqibali49005-ship-it/utility-platform/pull/74
- **Status:** Open; not merged.
- **Feature branch:** `fix/ci-node-dom-stub-2026-11-15`
- **Latest tested code commit before this documentation update:** `1946e055aa14e7f911af646e1c2fd7e2c11e34d3`
- **Preview alias:** https://fix-ci-node-dom-stub-2026-11.zemtools-review.pages.dev
- Cloudflare Pages reports that the preview deployment for the above code commit completed successfully.
- The log update in this commit is documentation-only; it must not be treated as a production deployment.

### Problems found and corrected on the feature branch
1. **Shared header search links:** browser SEO/internal-link tests exposed catalog tool links resolving as relative paths on nested pages. The shared search renderer now normalizes catalog paths to root-relative links. No catalog routes or individual page SEO metadata were changed.
2. **Fence title regression assertion:** the browser test expected the old phrase “Wood Fence Material Calculator”, while the current page title is “Fence Material Calculator | Wood Posts, Rails & Concrete”. The test expectation was aligned to the current title. The actual page title/description/OG/Twitter metadata were not changed in this correction.
3. **Report a Problem overlap:** the pre-existing P1 change moves the report action into normal document flow after the calculator `.layout`, rather than keeping it fixed at the viewport edge. The report action, confirmation, and prefilled public GitHub issue behavior are retained.

### Verification evidence
- Earlier Foundation Check run `43663119740` failed in the SEO metadata/internal-link test:
  - Three nested routes exposed relative links generated by the header search panel.
  - Fence title check used a stale expected phrase.
  - The report-button overlap regression itself passed in that run.
- After the two targeted corrections, Foundation Check run **#988 / run ID `43664119101`** completed **successfully**.
- Exact browser-suite counts from the successful log: Report a Problem **4/4 passed**; sitewide navigation/responsive **96/96 passed**; GA4 tracking **4 scenarios passed**; SEO metadata/internal links **7 passed, 0 failed**.
- All workflow steps passed, including:
  - foundation and public catalog validation;
  - aspect-ratio, time and significant-figures engine tests;
  - homepage WebSite JSON-LD/site-name validation;
  - Report a Problem overlap regression;
  - Aspect Ratio and Time calculator browser regressions;
  - Math & Science category and sitewide responsive/navigation browser tests;
  - GA4 tool-usage browser scenarios;
  - SEO metadata and internal-link regression tests;
  - Fence, Wire Size, Conduit Fill, Gravel, Significant Figures, Paver Edge Restraint, Deck Joist Blocking, Sod Staple, Paint and Business Hours browser suites.
- Cloudflare PR workflow run `43664119140`: `validate-config` passed; the `deploy` job was **skipped** for the pull request. No production deployment occurred.
- Live preview browser verification (Cloudflare Browser Rendering, HTTP 200):
  - Business Hours Calculator, mobile viewport 390×844: report button exists inside `main`, immediately after `.layout`; wrapper/button computed position is `static`; overlap list is empty.
  - Remove Line Breaks, mobile viewport 390×844: same checks passed; overlap list is empty.
  - The CI regression suite separately passed mobile 390×844 and desktop 1365×900 checks for both pages, and verifies the prefilled issue URL on mobile.
- Pilot Hole Calculator hosted preview test (HTTP 200): opened the shared header search panel, confirmed 8 results, and verified every result href was root-relative (leading `/`).
- Desktop visual inspection against the hosted preview was not independently repeated in this session; desktop regression coverage is from the successful CI browser suite.

### What was deliberately not changed
- No production code deployment or PR merge.
- No header/footer redesign or implementation changes.
- No calculator formulas or calculation logic.
- No individual SEO page metadata, canonical URLs, routes or redirects.
- No AdSense publisher/account configuration, Privacy Policy wording or GA4 configuration.

### Updated master audit plan
| Priority | Workstream | Current status | Next action |
|---|---|---|---|
| P1 | Restore Foundation Check and browser CI | **Completed — Verified** on run #988 | Do not repeat unless a new regression/failure occurs |
| P1 | Report a Problem button overlap | **Implemented — Verified in preview and CI** | User review of preview; merge/deploy only after explicit approval |
| P2 | Replace old “Utility Platform” social-preview image with current ZemTools branding | Pending | Prepare a separate preview change; verify OG/Twitter image metadata and actual rendered preview |
| P2 | AdSense account / Auto ads / ads.txt / privacy wording reconciliation | Blocked on account-level evidence and the exact publisher record | Verify account state and required ads.txt line before changing anything |
| P2 | Dedicated browser regression files for eight pages | Pending | Add missing page-specific coverage without duplicating the sitewide responsive suite |
| P2/P3 | GA4 event-level production validation | Partially verified in browser tests; live event collection still unverified | Inspect actual non-Pakistan events and key-event setup |
| P2/P3 | Official PSI / Lighthouse / CrUX and paid keyword/backlink research | Blocked by unavailable quota/credits in the prior audit | Retry only when valid access is available; do not invent metrics |
| P3 | Full accessibility / keyboard / axe checks and broader orphan discovery | Pending | Schedule after P1/P2 items and when suitable tooling is available |
| Postponed | Full PWA / offline conversion | Remains postponed | Revisit only with non-Pakistan repeat-use or user-demand evidence |

### Handover / exact next step
- PR #74 remains open and unmerged. The preview URL is for user review only.
- Do not merge, deploy or change production without the user's explicit approval.
- After review/approval of PR #74, continue with the next P2 audit priority: the outdated social-preview image. Do not reopen Fence or Gravel generic SEO optimization without fresh non-Pakistan evidence.


---

## 2026-11-15 — PR #74 approved, merged and deployed to production

### Deployment status
- **Status:** **Completed — Verified**.
- User explicitly approved production deployment with the instruction “Live kr do”.
- PR #74 (“Restore browser CI and fix Report a problem overlap”) was merged to `main`.
- PR: https://github.com/saqibali49005-ship-it/utility-platform/pull/74
- Merge commit: `12ce30fa66c52696ace3c451df5e148784fc0652`.
- Main branch was verified at the same merge commit.
- Production deployment workflow: https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43665357338 — **success**.
- The `Deploy static assets to Cloudflare Worker` step succeeded.
- The post-deploy `Verify live site redirects, canonical page, robots and sitemap` step succeeded.
- Live Redirect Smoke Test: https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43665357346 — **success**.
- Cloudflare Workers deployment API showed a new deployment at `2026-11-15T01:56:08.109185Z`, deployment ID `ba040422-0326-4277-a3b7-9b352b9adb6d`, with Worker version `63c3d965-4ff6-4a7a-81ab-eedc587a92d0` receiving **100% traffic**.

### What is now live
- The Report a problem control is positioned in normal document flow after the calculator layout, avoiding overlap with page controls/content.
- Shared header search result links are normalized to root-relative paths on nested pages.
- CI validation fixes and the updated browser regression tests are included.
- No calculator formulas or calculation logic were changed.
- No header/footer redesign, page metadata, canonical routes, redirects, AdSense account configuration or GA4 configuration changes were included in PR #74.

### Verification and caveats
- Latest pre-merge Foundation Check on commit `3fe4ed7aa92cc8847f84ffc23b507697eb7357e5`: all 31 workflow steps passed.
- PR preview deployments succeeded for `zemtools-review`, `zemtools-pages-test`, and `zemtools-live`.
- Production workflow on merge commit succeeded, including its live redirect/canonical/robots/sitemap validation.
- A separate GitHub status named `Workers Builds: utility-platform` reported failure during the PR run. Its check output exposed a Cloudflare build ID but no diagnostic reason. This did not prevent the controlled GitHub production deployment workflow from succeeding; do not claim the separate Cloudflare Builds integration was repaired.
- No further production change is needed for PR #74. Do not repeat these fixes absent a new regression.

### Handover / exact next action
- PR #74 is **closed / merged**, and its approved code is **deployed to production**.
- PR #71 (homepage loading/performance experiment) and PR #73 (comprehensive audit baseline documentation) were not merged by this deployment and remain separate items; do not merge them implicitly.
- Historical next step: the social-preview branding task was subsequently implemented in PR #76 and merged/deployed; see the corrected PR #76 entry below. Do not repeat it absent new evidence.
- Keep Pakistan excluded from all GSC/GA4/SEO analysis.
- Keep header/footer protected and do not reopen generic Fence/Gravel optimization without new evidence.


---

## 2026-11-15 — P2 social-preview branding refresh (merged + deployed; handover corrected)

### Task status
- **Status:** **Completed — Verified as merged and deployed.** This corrects and supersedes the preliminary preview-only status recorded before PR #76 was merged.
- **PR #76:** https://github.com/saqibali49005-ship-it/utility-platform/pull/76
- **Branch:** `preview/zemtools-social-preview-refresh-2026-11-15`
- **Code commit:** `4bb1ad4cc11eaafde0ce5f9b2139771a8b2e822e`
- **Preview aliases:**
  - https://preview-zemtools-social-prev.zemtools-review.pages.dev
  - https://preview-zemtools-social-prev.zemtools-live.pages.dev
  - https://preview-zemtools-social-prev.zemtools-pages-test.pages.dev

### Implementation
- Replaced the old “Utility Platform” social-preview artwork in `social-preview.png` with a ZemTools-branded 1200×630 PNG.
- Uses the current ZemTools Z-mark/wordmark and practical-tools positioning.
- Kept the existing `social-preview.png` path; no HTML/meta URL changes were needed.
- Homepage OG/Twitter image metadata still resolves to the production absolute URL `https://zemtools.com/social-preview.png`. This is intentional so the production card URL remains correct after merge. Preview the new image directly at the branch-preview asset URL rather than expecting preview-host metadata to rewrite the production URL.

### Verification
- Cloudflare Pages branch preview deployments succeeded for `zemtools-review`, `zemtools-live`, and `zemtools-pages-test` on commit `4bb1ad4`.
- Foundation Check completed successfully; all workflow steps passed, including all calculator/browser regression suites.
- Cloudflare `validate-config` passed.
- PR production deploy job was skipped, as expected.
- The separate Cloudflare `Workers Builds: utility-platform` status again reported failure with build ID `b123f112-d8e7-460e-a566-eaf7c4e2e628`. The status summary did not provide a diagnostic reason. Do not claim this separate integration is fixed; the Pages previews and GitHub validation passed.
- The source asset was locally verified as a 1200×630 PNG before committing. The preview homepage retained the expected production OG/Twitter URLs; the branch-preview asset is separately addressable at `/social-preview.png`.

### Production verification / current status
- PR #76 was merged to `main` at merge commit `64b293bd98ff67d79bf602d0237f0099868fb2c5`.
- Cloudflare Production Deploy run `43668439532`: deploy job succeeded; static asset deployment and the post-deploy redirect/canonical/robots/sitemap verification succeeded.
- Live Redirect Smoke Test run `43668439560`: succeeded.
- Foundation Check run `43668439568`: succeeded.
- The production workflow and repository asset prove the merge/deploy path completed. The public `https://zemtools.com/social-preview.png` and rendered third-party OG/Twitter card were not independently fetched in the later review; do not claim a separate visual/card check.
- The separate Cloudflare `Workers Builds: utility-platform` integration had reported a failure with no diagnostic reason. Do not claim that separate integration is repaired.
- No HTML/meta URL, header/footer, calculator formulas, page SEO metadata, analytics configuration, routes or redirects were changed by PR #76.
- **Current handling:** no further action unless a new visual mismatch or other evidence appears. Do not repeat the image replacement.

## 2026-11-15 — Current handover: PR #76, AdSense repository baseline, analytics caveat, and PR #80

### A. Reconciliation of old handover states
- The earlier PR #76 entry has been corrected above. PR #76 is **merged and deployed**, not waiting for preview review.
- Main branch was at `083c78504adc750ec49cb7869c31b315817fe5ae` when this handover was prepared.
- Keep the separate Cloudflare Workers Builds integration failure as unresolved/undiagnosed; it is not the same as the successful Cloudflare production deploy workflow.

### B. AdSense / privacy repository baseline
- `ads.txt` exists on main with SHA `f96ab17d4bee822426fb4319dca6b1` and exact content:
  `google.com, pub-5440482047619484, DIRECT, f08c47fec0942fa0`
- It was added in commit `5824a7c70e4ce0c59361ae4661debc95aee427ae` (“Add AdSense publisher authorization file”).
- Privacy Policy was updated in commit `083c78504adc750ec49cb7869c31b315817fe5ae` (“Align privacy policy with current AdSense setup”). The current policy describes the integrated AdSense tag, that Auto ads are recorded as off and no ad units are configured, advertising-cookie/partner behavior, Google Ads Settings/YourAdChoices, and the stated consent approach for EEA/UK/Switzerland.
- Production workflow for commit `083c785`: Cloudflare Production Deploy run `43671797331` succeeded; Live Redirect Smoke Test run `43671797277` succeeded; Foundation Check run `43671797274` succeeded. A later live redirect smoke test `43711936409` also succeeded.
- **Limits:** repository content + successful workflow are verified; Google AdSense Console settings, live ad delivery, Google's crawl/acceptance of `ads.txt`, and actual CMP configuration/behavior were not independently verified. The policy text is not proof of account-console state. Do not claim these checks are complete without new account/crawler evidence. Do not re-edit the Privacy Policy or `ads.txt` absent a concrete mismatch.

### C. Historical analytics snapshot correction (Pakistan excluded)
- Search Console country filter excluded Pakistan; search type was Web.
- 2026-11-01 to 2026-11-07 aggregate date report: **51 impressions, 0 clicks**.
- 2026-11-08 to 2026-11-13 aggregate date report: **817 impressions, 2 clicks**.
- 2026-11-14 data was not present in the retrieved Search Console rows at that time. Treat this only as a historical early visibility signal, not proof of ranking/traffic growth.
- GA4 2026-11-11 to 2026-11-14 (Pakistan excluded) initially returned a raw total of 140 active users across hostnames. Hostname breakdown showed substantial activity from Vercel review/live/test `.pages.dev` subdomains, so **140 must not be reported as production visitors**.
- For future production-only GA4 analysis, filter `hostname = zemtools.com` as well as excluding Pakistan; keep preview/test hostnames out of production traffic. The historical 140 value is a contaminated all-hostnames total, not a verified production audience metric.

### D. Eight utility-page browser interaction coverage — PR #80
- **Status:** **Completed — Verified in GitHub CI on PR branch; not merged or deployed.**
- **PR:** https://github.com/saqibali49005-ship-it/utility-platform/pull/80
- **Branch:** `test/add-eight-tool-browser-regressions-2026-11-15`
- **Latest head commit at this handover:** `3dfcddd2f7de196dedb32a4f9a5ed8c303655900`
- **Base main commit:** `083c78504adc750ec49cb7869c31b315817fe5ae`
- New browser tests:
  - `tests/case-converter.browser.mjs`
  - `tests/duplicate-line-remover.browser.mjs`
  - `tests/find-replace.browser.mjs`
  - `tests/pilot-hole-calculator.browser.mjs`
  - `tests/remove-line-breaks.browser.mjs`
  - `tests/text-cleaner.browser.mjs`
  - `tests/uuid-generator.browser.mjs`
  - `tests/word-counter.browser.mjs`
- Added eight named test steps to `.github/workflows/foundation-check.yml`. Existing sitewide responsive coverage remains in place; this work adds tool-interaction checks rather than duplicating navigation checks.
- **Final Foundation Check:** run `43714673401`, conclusion **success**. All workflow steps succeeded, including all eight new browser tests and all previously configured unit/browser suites.
- The initial test attempts exposed two mistakes in the new test harness, not product-page bugs:
  1. Word Counter “characters without spaces” removes spaces/tabs but retains newline characters, so the expected count for the sample is 23, not 24.
  2. Word Counter has no preset 20-character button; the test now uses its custom limit input.
  Both test-only assertions/selectors were corrected; no product logic was changed.
- PR Cloudflare Production Deploy workflow run `43714673345`: `validate-config` succeeded and the `deploy` job was **skipped**, as expected for an unmerged PR.
- No production code, page markup, tool formulas, SEO metadata, routes, redirects, privacy policy, `ads.txt`, header/footer, or production assets changed in PR #80. No live deploy took place.
- **Exact next action:** user review of PR #80. Merge only after explicit approval. After merge, confirm the main-branch Foundation Check and production deploy workflow; do not interpret this test-only PR as a user-visible website update.

### E. Current stop point and anti-repetition checklist
- PR #76 social-preview replacement: **Completed — Verified; do not repeat** absent a fresh visual regression.
- AdSense `ads.txt` + Privacy Policy repository changes: **Completed at code/deployment level; account/crawler state still unverified**. Do not repeat code wording or record changes.
- Eight utility browser regressions: **Completed — Verified in PR #80 CI; awaiting user review/merge approval**.
- Fence/Gravel generic optimization, header/footer redesign, performance changes and PWA/offline remain protected by the existing anti-repetition/postponement rules.
- Pakistan remains excluded from all GSC/GA4/SEO reporting.
- No production change or PR merge is authorized by this handover.

**End of canonical project memory.**

## 2026-11-15 — Duplicate Line Remover result modes released to production

### Status: **Completed — Verified merged, deployed and live**
- User explicitly approved production release in chat on 2026-11-15.
- PR #82, **Add duplicate finder modes to Duplicate Line Remover**, was squash-merged into `main`.
- Merge commit: `bbd63fa77f8e4a48197b9403e2c751478aa780da`; feature head: `c40f304e28cf12b030b0feef909497d083083cd7`.
- Cloudflare production Worker `utility-platform` deployment: `e8de98c6-ff56-4e46-9aaf-109ecceb692e`; active version 44, ID `459f0cd1-397f-46b5-98c4-02f63f7fefb0`, with 100% traffic.
- Live URL: https://zemtools.com/duplicate-line-remover/

### Released functionality
- **Remove duplicates** — preserves existing Keep first / Keep last behavior.
- **Find duplicates** — shows every occurrence belonging to a repeated group.
- **Keep unique only** — shows values that occur exactly once under selected comparison rules.
- Existing case, whitespace, blank-line, sorting, copy and clear options remain available.

### Verification
- Foundation Check on PR head, run `43730186240`: **success**, including the Duplicate Line Remover browser regression.
- Cloudflare PR Preview/browser workflow, run `43730186251`: **success**; production deploy was skipped for the PR event and completed after merge.
- Fresh live fetch returned HTTP 200 and confirmed all three result-mode controls and updated FAQs in the served HTML.
- Worker deployment record confirmed 100% traffic to version 44.

### Scope / anti-repetition
- Header/footer, unrelated tool pages, sitemap/redirects, AdSense and ads.txt were not changed.
- The separate shared-header mobile overflow observed in the page-wide diagnostic remains a separate unresolved item; it is not part of this feature.
- No further action on this feature absent new evidence or user feedback.

## 2026-11-15 — Homepage search suggestions clipping fix released to production

### Status: **Completed — Verified merged, deployed and live**
- User explicitly approved release after reviewing the staging preview.
- PR #84, **Fix homepage search suggestions clipping on mobile and desktop**, was squash-merged into `main` at 2026-11-15T18:39:02Z.
- Merge commit: `8b4ee66f0901ee9282fb02dfe5ae12a047d23dfc`; PR head: `f08a2090332d834e436840054cbec21b9253a760`.
- Cloudflare production Worker `utility-platform` deployment: `3aa8c1e9-d996-42f7-82da-fec0b2d20510`, created 2026-11-15T18:39:21Z.
- Active Worker version ID: `688f721c-7433-4117-8503-803608966f00` with **100% traffic**.
- Live page: https://zemtools.com/

### Root cause
- The homepage rounded hero container had `overflow:hidden`, clipping its absolutely positioned search suggestions panel.
- The suggestions panel was also outside the search-field wrapper, so it was positioned relative to the full search form rather than the input field.

### Implementation
- Added homepage-only stylesheet `home-search-suggestions.css`.
- Moved `#search-suggestions` inside `.home-search .search-field`, which is the positioned input wrapper.
- Allowed the homepage hero to show the dropdown outside its rounded boundary, while constraining decorative hero artwork to the hero surface.
- Layered the search form above following homepage sections.
- Added a responsive maximum dropdown height, vertical scrolling, touch scrolling and clear separators/spacing between suggestion rows.
- Search matching, submit handling, result selection/navigation, tool links, shared header/footer, tool pages, SEO metadata, analytics and routes were not changed.

### Verification
- PR Foundation Check run `43746910724`: **success**; the new homepage search suggestions regression step passed.
- The dedicated Playwright regression covers desktop 1365×900 and mobile 375×812; it checks dropdown placement beyond the hero boundary, responsive scrolling, row dividers and desktop suggestion navigation.
- Cloudflare Production Deploy run `43747944140`: **success**, including the production asset deployment and live redirect/canonical/robots/sitemap verification.
- Live Redirect Smoke Test run `43747944194`: **success**.
- Fresh production homepage fetch returned HTTP **200** and confirmed the suggestion panel is now inside the search-field wrapper.
- Fresh production stylesheet fetch for `/home-search-suggestions.css?v=20261115-1` returned HTTP **200** and confirmed the dropdown overflow and row-separator rules are being served.
- Cloudflare deployment API confirmed the latest production deployment and 100% traffic on the new Worker version.
- The post-merge full Foundation Check run `43747944187` was still in progress at the time this log entry was prepared; its dedicated search-suggestions step had completed successfully. Do not treat the whole post-merge run as passed until its final conclusion is confirmed.

### Scope / anti-repetition
- No changes were made to the shared global header/footer, other tool pages, calculator logic, search matching rules, analytics, URLs, SEO metadata or site structure.
- Do not repeat this CSS/markup fix absent a new reproducible clipping/layout regression.
- Treat any new search dropdown issue separately from shared header/mobile-overflow work.

## 2026-11-15 — Remove native blue tap flash from interactive controls

### Status: **Completed — Verified merged, deployed and live**
- User explicitly approved production release after reviewing staging.
- PR #86, **Remove blue tap flash from ZemTools interactive controls**, was squash-merged into `main` at 2026-11-15T19:12:34Z.
- Merge commit: `44dd6f8d09e291916c1578115858772ef38ed512`; PR head: `66d049c95497d9975f8844c172eab40a3e43ed30`.
- Production Cloudflare Worker deployment: `082625d7-f217-42b9-9349-6b0fe9b6d271`, created 2026-11-15T19:12:51Z.
- Active Worker version: `6c4709b8-c57f-433f-ab78-9a769d51c40c`, receiving **100% traffic**.

### What changed
- Added `-webkit-tap-highlight-color: transparent` to interactive links, buttons, form controls, role=button/link elements and summary controls, globally and in the shared header scope.
- Kept existing `:focus-visible` rules unchanged, preserving keyboard focus indicators.
- No JavaScript, handlers, search/navigation logic, component layout, spacing, colors, URLs or tool calculations changed.

### Verification
- PR Foundation Check run `43750815133`: **success**; dedicated `Run mobile tap-highlight browser regression tests` step passed, and all 42 steps completed with no failed steps.
- Cloudflare PR Preview run `43750815139`: **success**; preview was deployed, responded successfully, and the preview browser regression step passed. PR event production deployment was skipped.
- Dedicated Playwright test covered mobile 390×844 and desktop 1365×900, asserting transparent tap-highlight computed styles and retained keyboard focus outline.
- Production Cloudflare deploy run after merge: `43751132576`, **success**; static assets deployed and live redirect/canonical/robots/sitemap verification passed.
- Live cache-busted CSS fetch `https://zemtools.com/master-header.css?v=20261115-tap-highlight-1` returned HTTP **200**, contained `-webkit-tap-highlight-color:transparent`, and retained `:focus-visible`.
- Live homepage fetch returned HTTP **200**.
- Cloudflare deployment API confirmed version `6c4709b8-c57f-433f-ab78-9a769d51c40c` has 100% traffic.
- Follow-up PR #88 updated both the homepage static stylesheet URL and the shared JavaScript-injected stylesheet URL to `?v=20261115-tap-highlight-1`, avoiding reuse of the prior CSS cache key. PR #88 was merged at `c217b481c0cbea048cc4c943be99ce57caeab3fd`.
- Cache-busting follow-up production deployment `55f82c79-b52b-4820-a3a0-04882550d07e` assigned 100% traffic to Worker version `fb300b38-05de-43a8-9f2d-2f30c5c58857`.

### Scope / anti-repetition
- This resolves the native blue touch flash. Do not remove keyboard focus-visible outlines; those are intentionally retained for keyboard accessibility.
- Do not repeat this change absent a new reproducible tap-highlight issue or evidence of a different focus/active-state effect.



## 2026-11-16 — Time Calculator multi-duration mode released to production

### Status: **Completed — Verified merged, deployed and live**
- User explicitly approved production release with “Live kr do”.
- PR [#89](https://github.com/saqibali49005-ship-it/utility-platform/pull/89) was squash-merged into `main`.
- Feature branch: `feat/time-calculator-duration-sum`; final pre-merge head: `61de1471645917bc7022f361514d8a905e4e3c90`.
- Production merge commit: `45c94e8580cfc1e8f6887cdd40927de55f01ebd0`.
- The PR changed six files: calculator page, calculation engine, unit tests, browser regression tests, preview workflow test step and this canonical project log.

### Released functionality
- Added a third **Add / Subtract Durations** mode with dynamic duration rows.
- Each row can be added or subtracted, supporting break deductions and multiple work/study/media sessions.
- Results retain duration hours without wrapping at 24 hours and show H:MM:SS, day/hour/minute/second breakdown, total minutes, total seconds and decimal hours.
- Added row removal, input validation, Reset and Copy result.
- Preserved the existing **Time Duration** and **Add / Subtract Time** modes.
- No weekly timesheet, payroll/overtime, date/time-zone, CSV export or unrelated header/footer redesign was added.

### Verification
- Pre-merge Foundation Check on final PR head, run [#43754379874](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43754379874): **success**, all 42 steps passed. Time Calculator engine unit checks and browser regression suite both passed.
- Time Calculator browser tests: **14/14 passed**, including the two existing modes, combined add/subtract rows, totals beyond 24 hours, negative results, blank/invalid input, row add/remove/reset, clipboard copy and 390px mobile layout.
- Cloudflare isolated preview workflow on final PR head, run [#43754379895](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43754379895): **success**. Wrangler config validation, preview deployment and both preview browser suites passed; PR production-deploy job was skipped as intended.
- Main-branch production deploy run [#43755043513](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43755043513): **success**. Cloudflare Worker deployment and post-deploy live redirects/canonical/robots/sitemap verification passed.
- Live Redirect Smoke Test [#43755043575](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43755043575): **success**.
- Cloudflare Worker version from production deploy: `019c6ca3-c001-495e-9609-c7dfc8581536`.
- Direct live page `https://zemtools.com/time-calculator/`: HTTP **200**; fresh verification confirmed the third mode, updated feature description and FAQ.
- Live engine asset `https://zemtools.com/time-calculator-engine.js`: HTTP **200** and contains `calculateDurationList` and `formatDurationClock`.
- One initial fetch returned an older cached HTML response immediately after deployment. A later fresh fetch of the canonical URL confirmed the new HTML; the cache-busted check also verified the updated live engine asset. Do not mistake the initial stale fetch for the current production state.
- The post-merge main-branch Foundation Check run [#43755043500](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43755043500) was still running at this log update; pre-merge full Foundation Check on the exact final PR head had already passed all 42/42 steps. Update this note only if the main-branch run reaches a final conclusion.

### Scope / measurement / anti-repetition
- Production release was user-approved; this task is now **Completed — Verified**.
- No ranking, traffic or revenue improvement is claimed. Measure later using non-Pakistan GSC/GA4 data after an adequate observation period.
- Pakistan remains excluded from all GSC/GA4/SEO reporting.
- Header/footer, other tool functionality, routes, redirects, AdSense configuration and unrelated calculators were not changed by this feature.
- Do not repeat this feature implementation absent a reproducible bug, meaningful user feedback or new evidence.
- PR #89: merged; main branch contains the feature. Production URL: https://zemtools.com/time-calculator/


## 2026-11-16 — Fresh growth review and deliberate observation period

### User instruction
- User explicitly instructed: **pages already worked on must not be edited again now; wait for their results first**.
- This is a binding anti-repetition decision. No page content, calculator logic, metadata, shared header/footer, styling, navigation, or production behavior was changed during this review.
- Pages with recent substantive work remain in an observation period. Reopen only for a reproducible bug/regression or after a later measurement window provides new evidence.

### Search Console snapshot
- Property: `sc-domain:zemtools.com`; Search type: Web; country filter excludes Pakistan.
- Latest complete available period at review time: **2026-10-16 to 2026-11-12** (Search Console lag means the newest ~3 days are not included).
- Date-dimension aggregate: **684 impressions, 4 clicks** across 28 days.
- Period comparison:
  - 2026-10-16 to 2026-10-29: 123 impressions, 2 clicks; impression-weighted average position approximately 15.7.
  - 2026-10-30 to 2026-11-12: 561 impressions, 2 clicks; impression-weighted average position approximately 38.9.
- Interpretation: impressions increased substantially, but clicks did not. The average position became worse because more impressions appeared for lower-ranking queries. This is an early visibility expansion, **not demonstrated organic growth or a ranking improvement**.
- The date report contains 4 clicks, while query/page dimension reports show zero clicks on their visible rows. Treat query/page click attribution as incomplete (for example, anonymized/low-volume queries); do not imply the site had no clicks.
- Page-dimension rows:
  - Wire Size Calculator: 172 impressions, 0 clicks, average position 75.4.
  - Time Calculator: 95 impressions, 0 clicks, average position 40.8.
  - Conduit Fill Calculator: 15 impressions, 0 clicks, average position 75.3.
  - Calculator: 10 impressions, 0 clicks, average position 51.1.
  - Other visible pages had smaller samples.
- Query/page samples include:
  - Wire Size themes: `air compressor wire size calculator` (4 impressions, position 16), `conductor sizing calculator` (2, position 9), `cable sizing calculator usa` (2, position 22), and broader wire/cable-size variants.
  - Conduit Fill themes: `raceway fill calculator` (1, position 14), `raceway calculator` (1, position 34), plus conduit sizing variants.
  - Business-hours theme: `workday calculator` (1 impression, position 5).
  - Time Calculator query examples include `time calculator` (24 impressions, position 37.1) and other time-related variants.
- These small query samples are discovery signals only, not stable rank evidence or proof of demand at scale.

### GA4 snapshot and data-quality caveat
- Property/account: Zemtools Website (`563701545`); date request 2026-10-16 to 2026-11-15; filters: hostname exactly `zemtools.com`, country excludes Pakistan.
- The connector returned only **2026-11-11 to 2026-11-15** (5 daily rows), not the full requested date window:
  - Daily active users/sessions: 4, 6, 13, 29, 78; total 130.
  - Engaged sessions: 0, 1, 0, 1, 2; total 4.
  - Page views: 4, 8, 13, 29, 78; total 132.
- Country rows (Pakistan excluded) were led by Singapore (51) and Japan (42); United States showed 6. Most landing-page rows were attributed to Direct. The unusually close match among users, sessions and page views, very low engagement, concentrated country mix, and missing earlier dates mean this dataset is **not reliable enough to call genuine audience growth**. Possible automated/test activity is an unconfirmed hypothesis, not a verified cause.
- Production hostname filter was applied to keep `.pages.dev` preview/test hostnames out. Do not report the 130 as verified human visitors or organic visitors. Recheck after a fuller, cleaner period.

### Anti-repetition and observation register
- **Time Calculator** — recent multi-duration mode release, PR #89, merged/deployed 2026-11-16. **Wait for results; do not optimize again now.**
- **Duplicate Line Remover** — recent three-result-mode release, PR #82, merged/deployed 2026-11-15. **Wait for results; do not optimize again now.**
- **Wire Size Calculator** — content/guidance and worked-example update commit `638350cc395a9e3b259364e94e92ce0877fa6bc3` on 2026-11-14. It has the largest visible page impression count in this GSC snapshot, but it was just edited. **Wait for results; do not reopen based on this same snapshot.**
- **Conduit Fill Calculator** — electrical guidance/reference update commit `7f628041f092f4a04c39724ac9dcf050560725eb` on 2026-11-13. **Wait for results.**
- **Business Hours Calculator** — workday guidance update commit `2f9d01391aa6c3a753dc48867647482ef8d823b0` on 2026-11-14. **Wait for results.**
- **Homepage** — search-suggestion clipping fix PR #84 merged/deployed 2026-11-15; homepage search UI is in observation period.
- **Fence Calculator / Gravel Calculator** — user-reported repeated optimization rounds remain protected; no generic re-optimization.
- **Calculator page** — recent engine-foundation work and shared page changes in commits around 2026-11-13/14; do not assume it is untouched. Wait for its recent changes to be measured.
- PR #80 eight-tool browser interaction coverage is now **merged** (PR merge commit `1db97293e41fc5f1dc8f9d585c578913bd70d139`). This adds regression protection; it does not itself claim a ranking or traffic improvement.
- Review of the visible GSC page opportunities found that the highest-impression candidates are all in the recent-work observation register above. Remaining visible page/query samples are too small to justify a new page change now.

### Decision and exact next action
- **Decision: No page changes now.** Protect recently worked pages and allow enough time for search engines/users to respond.
- Continue monitoring only: collect a later complete GSC window (Pakistan excluded) and clean production-only GA4 data (Pakistan and preview hostnames excluded). Compare the same pages against their pre-change baseline where dates permit.
- Do not select a page for another optimization merely because it has impressions. Require a new, specific issue or a sustained result after the observation period.
- Production site unchanged by this review. This entry is a documentation-only update.


## 2026-11-16 — Next-tool opportunity screening (research only)

### User instruction / scope
- User asked to continue the master plan but explicitly said not to touch pages already worked on; wait for their results.
- This step is research-only. No page, tool logic, metadata, styles, navigation, shared components, deployment or production asset was changed.

### Free Search Console opportunity suggestions
- OpenSEO's connected Search Console suggestions returned three items:
  - `time calculator b` — close to top three.
  - `workday calculator` — close to top three.
  - `raceway fill calculator` — close to page one.
- All three map to recently worked areas: Time Calculator (multi-duration mode released 2026-11-16), Business Hours Calculator (workday guidance updated 2026-11-14), and Conduit Fill Calculator (electrical guidance updated 2026-11-13).
- **Decision:** protect all three and wait for their performance to mature. Do not reopen them from these same suggestions.

### Qualitative competitor scan for possible new Home & Construction tools
- Current main-branch sitemap contains 30 URLs, including existing Home & Construction tools: Paint Calculator, Paver Edge Restraint Calculator, Deck Joist Blocking Calculator, Gravel Calculator, Fence Calculator, Sod Staple Calculator and Sod Staple Spacing Guide.
- Public competitor results showed broad catalogs of standard calculators (paint, concrete, roofing, flooring, fence, gravel, deck, pavers and more) across EasyBuildCalc, GoBuildCalcs, ToolFern and BuildingCalc. This suggests generic calculator topics face substantial existing competition; it does not quantify keyword demand or difficulty.
- A generic Paver Calculator is already offered by multiple competitors. One visible specialist, BuildPlot, includes paver quantity, layout geometry/cuts, base aggregate, bedding sand and polymeric sand, indicating that a shallow version would not be differentiated.
- Retaining Wall Calculator results also showed several specialist tools offering blocks, caps, buried courses, base/drainage material and sometimes geogrid/cost estimates. This is a potentially more safety-sensitive category because users may confuse a material estimator with structural design or code approval.
- Deck Calculator results are also crowded with tools estimating boards, joists, screws, posts and footings. ZemTools already has a Deck Joist Blocking Calculator, so a generic deck estimator would need a clear additional use case to justify another page.
- These are qualitative web-search observations, not keyword-volume/KD validation or a complete SERP study. Sources reviewed included:
  - `https://easybuildcalc.com/`
  - `https://www.gobuildcalcs.com/`
  - `https://toolfern.com/construction-diy-calculators/`
  - `https://buildingcalc.net/`
  - `https://buildplot.tools/pavers/calculator`
  - `https://retainingwallcalc.org/`
  - `https://figurecalc.com/hardscape/retaining-wall-calculator`
  - `https://www.basedframe.com/free-tools/retaining-wall-calculator`
  - `https://www.business-opt.com/decking-calculator`

### Research budget / limitations
- OpenSEO account balance at the time of review: **1 credit**. No paid keyword-research, keyword-metric or SERP credits were spent.
- Therefore, no search-volume, keyword-difficulty, CPC, exact SERP-position or opportunity-size claim is made for a proposed new tool.
- Existing Search Console data remains the better first-party signal, but its current candidate suggestions map to recently edited pages that are in the observation period.

### Decision and next action
- **Decision: No new tool approved or started now.** The common paver/deck categories appear competitive; retaining-wall tools carry a higher accuracy/safety bar; and there is not enough keyword evidence to justify a build.
- Keep all recently changed pages in the observation freeze. After a later complete GSC observation window and cleaner production-only GA4 period, reassess based on new evidence.
- A future new-tool proposal must first establish demand, search intent, competition, useful differentiation, accurate calculation assumptions and maintenance cost.
- This entry records research only; no code or production changes were made.


## 2026-11-16 — Positive-signal keyword/page coverage audit

### Scope and method
- User asked whether all pages/keyword clusters with positive Search Console signals or a realistic chance to rank have already been optimized.
- Reviewed three-month Web Search Console data for sc-domain:zemtools.com, **2026-08-12 to 2026-11-12**, with country filter excluding Pakistan. Search Console date window ends at the latest complete date returned (recent ~3 days are subject to reporting lag).
- Reviewed page, query, and query-to-page dimensions, including a filtered set of queries with average position 5–20 (minimum 1 impression). This surfaced 45 query rows in the position range, but most had only 1–3 impressions.
- Compared those signals against main-branch page content, recent commits, the canonical sitemap and redirects file. This is a data/history audit, not a live Google ranking guarantee. Average position is not a fixed rank; one-impression rows are weak evidence.
- No paid keyword-metric/SERP credits were used; the connected OpenSEO account had only 1 credit.

### Coverage verdict
- **The main, decision-worthy clusters have already received relevant work recently or are explicitly protected by the user's instruction to wait.** Do not start another optimization round on them now.
- This does **not** mean every query variant has been individually targeted, nor can the available data prove that every possible ranking opportunity has been optimized. Many low-impression queries are weak signals, and some are not sufficiently relevant to justify a separate page edit.
- The leading clusters and their current treatment:

| Page / cluster | Observed non-Pakistan signal (Aug 12–Nov 12) | Verified work/history | Decision |
|---|---|---|---|
| Fence Calculator | 45 page impressions; several material/fence terms around positions 3–8, including fence material calculator (16 impressions, avg pos 6.8) and wood fence material calculator (11, pos 4.6) | User reports repeated optimization rounds; recent snippet/meta and navigation commits also exist | Wait; protected from generic re-optimization |
| Gravel Calculator | 54 page impressions; gravel calculator tons (21, pos 10.5), gravel calculator in tons (11, pos 9.8), gravel base calculator (10, pos 5.3) | Multiple formula/reference, snippet and conversion-guidance changes in recent history; user reports many repeated rounds | Wait; protected |
| Duplicate Line Remover | 27 page impressions; core terms around positions 7–12, e.g. remove duplicate lines online (12, pos 9.6) | Search-intent content updates Nov 10–11; multiple result modes released Nov 15 (PR #82) | Wait for feature/content response |
| Significant Figures Calculator (/calculator/ plus legacy .html query rows) | Legacy URL row 37 impressions; relevant queries such as significant figures calculator (9, pos 8), sig fig calculator online (1, pos 5), and related rounding/significant-figure terms around positions 4–9 | Guidance/precision, snippet and engine work Nov 11–14; canonical page is /calculator/ | Wait; no repeat optimization |
| Paint Calculator | 27 total page impressions across the clean and legacy URL rows; terms include paint calculator (1, pos 8), paint coverage calculator (1, pos 20), and sherwin williams paint calculator square feet (2, pos 7.5) | Product-coverage guidance update Nov 11 and metric worked example Nov 14 | Wait; no repeat optimization |
| Time Calculator | 95 page impressions; recent suggestion time calculator b at pos 4; main exact term time calculator 24 impressions at average pos 37.1 | Practical elapsed-time examples and multi-duration mode released Nov 14–16 (PR #89) | Wait; do not re-edit |
| Business Hours Calculator | One workday calculator impression at pos 5 | Workday guidance updated Nov 14 | Wait; one impression is too small to reopen |
| Wire Size Calculator | 172 page impressions; conductor sizing calculator (2, pos 9), air compressor wire size calculator (4, pos 16) | Electrical guidance/reference and specific worked-example updates Nov 13–14 | Wait; strongest page-impression count is not grounds for immediate re-edit |
| Conduit Fill Calculator | raceway fill calculator (1, pos 14), electrical conduit fill calculator (1, pos 19) | Calculation QA and electrical guidance/reference commits exist; guidance updated Nov 13 | Wait |
| Remove Line Breaks | 330 page impressions, but page average position 83.9; exact remove line breaks 10 impressions at pos 43.7; related line break remover online has 1 impression at pos 8 | Search-intent content updated Nov 11 | Wait; high impressions are not a positive rank signal on their own |
| Math & Science category | Small query rows include time difference calculator time math (3 impressions, pos 9.3) and equation of time calculator (2, pos 10.5) | Category snippet/content/layout work completed Nov 11–12 | Wait; low volume and recent work |
| Text Cleaner | online text format remover has 1 impression at pos 3 | Existing title/meta and page content already describe online text cleaning, text formatting, whitespace and line-break cleanup; no separate rewrite indicated by one impression | No change; monitor only |
| Aspect Ratio Calculator / Pilot Hole Calculator | Page average positions roughly 67 and 73 respectively, with small scattered query samples | No convincing near-ranking cluster in this dataset | Not a current priority |

### Legacy URL note
- GSC still returns some historical .html URL rows for Calculator and Paint (and a few other pages). The current redirects file has 301 redirects from those legacy paths to the clean trailing-slash URLs, and the sitemap lists the clean URLs. Do not create duplicate pages or change URL structure because of these residual report rows; allow Google to refresh its records.

### Decision
- **No additional page is selected for optimization now.** The major terms with meaningful non-Pakistan near-ranking signals map to recently improved or previously heavily optimized pages. The remaining isolated signals (often one impression) are too weak to justify a new task.
- Continue the previously agreed observation period. At the next review, compare a fresh complete GSC window against these baselines and inspect for sustained movements, clicks, or newly emerging query clusters. Keep Pakistan excluded.
- No code, page content, metadata, URL, navigation or production change was made in this audit.


## 2026-11-16 — Pass-only opportunity discovery and recurring hunt

- User clarified that tool expansion is the assistant's responsibility: discover real search-intent opportunities, inspect current SERPs and competitors, and only bring forward candidates that pass every validation gate. Do not show failed, borderline, rejected, or incomplete candidates as a shortlist.
- A candidate may be presented only when evidence supports all of the following: (1) a distinct, genuine calculator/tool search intent and a coherent related-query cluster; (2) credible evidence of demand without inventing monthly search volumes; (3) demonstrably weak page-one competition or a specific material SERP gap, not merely a low difficulty score; (4) at least two defensible user-facing reasons to choose ZemTools; (5) distinctness from the existing sitemap and no keyword cannibalization; (6) feasibility to build, verify, and maintain accurately; and (7) a plausible route to compete for page-one/top-10 visibility, without guaranteeing rankings.
- If any gate lacks evidence, keep researching and do not surface that candidate. Report only a passing candidate, with exact keyword intent, evidence, competitor gap, Why ZemTools differentiation, related-query cluster, build scope, and remaining risks.
- 2026-11-16 public-web screening has not yet produced a candidate that can be certified across all gates. Search result snippets are useful for discovery but do not establish keyword volume, exact demand, or ranking probability. Do not claim those metrics without reliable data.
- OpenSEO credit balance observed during this research was 1. Paid keyword research costs materially more than the available balance. Do not incur charges or drive the balance negative; use public research and connected first-party data where available until the user authorizes additional research spend.
- Reuse the existing paused Utility Keyword Hunter automation rather than creating another overlapping hunter. Reactivate it as a weekly condition watch with the stricter pass-only prompt; once it identifies one qualified candidate, notify the user and stop further hunting.
- This work does not authorize any website code changes, page publication, staging changes, or production deployment. Any selected candidate must still be researched, designed, implemented in preview, tested, shown to the user, and deployed only after explicit approval.


## 2026-11-16 — Revalidation of historical Deck Post Base & Hardware Calculator candidate

### Scope
- Rechecked the previously surfaced historical idea against current public search results. This was a research/documentation-only step: no website code, content, sitemap, staging preview or production deployment was changed.
- The earlier opportunity note came from a historical automation result dated 2026-09-19; it was not treated as fresh evidence.

### Current evidence
- Search results surfaced a direct niche match: VibeCalc lists a dedicated **Deck Post Bases Calculator**, described as estimating selected deck post-base brackets, spare hardware, packs and rough cost.
- BuildListCalc's deck-builder material list exposes 6x6 post bases, beam-to-post connectors and joist-hanger hardware with quantities and prices.
- SizeTheJob's Deck Material Calculator includes post bases + caps in its fasteners/hardware output, alongside broader deck materials and footings.
- Public results also showed multiple separate deck-post/footing calculators. The competitor set is therefore not limited to weak/basic post counters as the historical note suggested.
- No reliable current Google monthly search-volume evidence was established for the exact terms "deck post base calculator", "post base hardware calculator" or "deck post anchor calculator". Broader "deck calculator" search-volume figures are not valid evidence for this narrow intent and were not substituted.
- No paid OpenSEO keyword/SERP credits were used; the previously observed balance was 1 and the no-spend rule remains in force.

### Decision
- **Rejected — do not build or present as a qualified opportunity.**
- The direct VibeCalc match removes the claimed dedicated-tool gap. Larger competitors also bundle post bases/caps and fastener quantities into deck material planning, weakening the claimed differentiation.
- At least three pass-only gates are not met: credible demand for the exact narrow query cluster is unproven; page-one competition cannot be called demonstrably weak; and two durable user-facing advantages over existing dedicated/bundled competitors have not been established.
- This does not prove that the query has zero demand; it means current evidence is insufficient to approve a build or claim a realistic top-10 route.
- Do not rename/repackage this same idea and resurface it as a new candidate without materially new evidence.
- The existing **Pass-Only Tool Hunt** weekly automation remains the discovery mechanism; only a candidate passing every gate may be notified. No duplicate automation was created.

### Public sources reviewed
- VibeCalc tool catalogue: https://vibecalc.app/dropdown.php
- BuildListCalc deck builder: https://buildlistcalc.com/projects/deck-builder
- SizeTheJob Deck Material Calculator: https://sizethejob.com/deck-material-calculator
- Handyman's Toolbox Deck Post Base Hardware result: https://craftsmans-calculator.lovable.app/deck-post-base-hardware-calculator


## 2026-11-16 — Full category-expansion strategy research

### User request
- User asked for a serious, broad-minded category-expansion strategy for ZemTools, recognizing that generic calculators and common utilities face intense competition.
- Scope: research only. No new category, tool, page, branch, PR, preview, or production deployment was approved or created.

### Current sitemap context
- Re-read the current main-branch sitemap (30 URLs). Existing tool families remain Math & Science, Digital Developer/Text, Home & Construction, and Energy & Electrical.
- Existing Home & Construction tools include Pilot Hole, Paver Edge Restraint, Deck Joist Blocking, Gravel, Fence, Sod Staple, Sod Staple Spacing, and Paint.
- Existing Energy & Electrical tools include Wire Size and Conduit Fill.
- Do not reopen recently optimized pages during their agreed observation period. This review did not change those pages.

### Category landscape scan — qualitative, not volume research
- Broad media/file utility aggregators now advertise large browser-based suites: ClipLime (119 tools), Toolvy (124 tools), ClipZeal (126 tools), alongside VidTools, VimCut and other local-processing competitors. Their public pages emphasize image, PDF, audio, video, subtitles, compression and conversion workflows. A generic Media & File Tools category therefore cannot be assumed to be a low-competition opportunity.
- General developer tools are also crowded: Execute.Online advertises 47+ tools and a substantial AI-engineering set (RAG chunking, JSONL validation, MCP validation, redaction, embedding inspection and more); other inspected toolboxes advertise 26, 54 and 112 tools. Generic JSON, timestamp, regex, encoding, text and common AI utilities do not presently show a defensible gap.
- 3D-printing/maker calculators show a growing set of dedicated tools and hubs, including cost, filament, electricity, resin, nozzle flow, print-farm capacity and calibration. Public search results confirm tool intent but do not provide reliable exact-query demand or establish weak page-one competition.
- Print/label-production tools also have dedicated specialist hubs: LabelPrintTools covers roll geometry, web width, thermal ribbon use, ZPL and sheet layouts; LabelOps Lab advertises 15 calculators. Book-spine and print-layout tools have multiple dedicated results. No reliable search-volume evidence or material enough SERP gap was established.
- Solar/backup-power and electrical calculators show current specialist competition for battery runtime, battery-bank sizing, inverter sizing, PV string voltage, DC voltage drop and generator fuel. BAESS advertises a sizeable panel/inverter model database; CircuitMix and other specialist tools provide detailed checks. This area can be safety-sensitive and requires careful engineering assumptions, standards, references and professional-review boundaries.
- Online-seller fee tools show multi-market, regularly updated calculators and comprehensive marketplaces. Fee schedules change frequently, so maintenance and authoritative rate verification would be ongoing requirements.
- Workshop/CNC and accessibility tools also have specialist competitors and a higher requirement for domain knowledge or technical completeness.

### Research limitations
- This was a qualitative live-SERP/competitor scan, not a complete rank-tracked Google page-one audit for every individual keyword.
- Search snippets and existence of competing calculators establish tool intent, not monthly search volume or the chance of ranking.
- The connected paid SEO-research balance was previously observed at 1 credit; no paid credits or money were spent. No exact search volume, keyword difficulty, CPC, traffic, or ranking probability is claimed.
- Search Console history available from the prior non-Pakistan review showed early visibility around existing construction/electrical tools, but the most decision-worthy pages had just been worked on and are in the user-requested observation freeze. This snapshot does not justify re-editing those pages or prove category-level growth.

### Google Search guidance reviewed
- Google's people-first guidance asks whether content provides original information, substantial value over existing search results, demonstrable experience/expertise, and a satisfying user experience. It warns against entering a niche without real expertise solely to attract search traffic and against producing many unrelated pages in hopes that some rank.
- Google's spam policy defines scaled content abuse around large quantities of unoriginal, low-value pages created primarily to manipulate rankings, regardless of whether AI or another method is used.
- Google's SEO Starter Guide says there are no automatic secrets for top rankings and prioritizes compelling, useful, unique, current, reliable content.
- Implication for ZemTools: a broad category label or a large count of tools is not a moat. The category must serve a coherent audience and workflow, and its tools must add actual functionality or insight beyond existing results.

### Decision
- **No new broad category is approved for immediate addition.** In particular, the preliminary Media & File Tools direction is not validated as a low-competition opportunity and must not be presented as a confirmed recommendation.
- The strongest strategy is **workflow-vertical-first, not category-first**:
  1. Start from a defined user group and the actual job they need to complete.
  2. Identify a connected cluster of at least several distinct tool tasks that naturally hand off to one another.
  3. Require credible demand signals, an inspected live SERP gap, clear competitor weaknesses, and at least two durable user benefits before choosing any one tool.
  4. Prefer a small connected workflow with accurate calculations, batch/compare/export/share where genuinely useful, transparent formulas/data provenance, mobile usability and fast client-side operation where feasible.
  5. Build one representative tool in preview, validate real use and Search Console response, then expand the cluster only if evidence supports it.
- A category must pass its own strategic screen before the site navigation/category is changed; individual tools must also pass the existing strict candidate gates. Do not create a new category around a list of speculative tools.
- Continue the existing Pass-Only Tool Hunt separately. A future category research recommendation must never be treated as permission to build or publish.
- No paid credits spent. No code, SEO content, sitemap, category navigation, preview or production changes made.

### Sources reviewed
- Google Search Central — people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search Central — spam policies / scaled content abuse: https://developers.google.com/search/docs/essentials/spam-policies
- Google Search Central — SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Current competitor examples: https://cliplime.com/ ; https://toolvy.net/ ; https://clipzeal.com/ ; https://execute.online/ ; https://www.devutil.dev/ ; https://www.hacalculator.com/ ; https://www.labelprinttools.com/ ; https://labelops.tools/ ; https://www.baess.app/tools/solar-string-sizing-calculator ; https://tools.circuitmix.com/solar-string-sizing-calculator/


## 2026-11-16 — Existing-category expansion operating strategy

### User clarification
- User wants ZemTools to keep expanding within the four existing category families rather than waiting indefinitely for a supposedly competition-free new category. The user explicitly authorizes the assistant to decide how to balance new tools, optimization, quantity and time.
- This is a strategic operating decision, not approval to publish a batch of unvalidated pages.

### Verified current category families from sitemap
- Math & Science
- Digital Developer
- Home & Construction
- Energy & Electrical
- Existing tool URLs and recently optimized-page observation status remain as documented above.

### Adopted method: expand by user jobs/workflows, not keyword permutations
1. Maintain a category-level backlog inside the existing four categories. Each item starts as a user task/problem, not as a guessed keyword.
2. Mine first-party GSC query-to-page data (Pakistan excluded) for: (a) query clusters with impressions but weak CTR/positions; (b) queries that existing tools partially answer; (c) relevant queries with no suitable landing tool; and (d) new query clusters emerging over time. Use Search Console query/page dimensions and date comparisons; do not treat one-impression rows as demand proof.
3. Inspect live SERPs and at least the leading competing tools for each task. Identify concrete omissions, friction, unsupported input/output, workflow breaks, or accuracy/assumption gaps.
4. Expand existing tools in three distinct ways:
   - **Adjacent-task tools:** a separate tool only when it solves a genuinely different task with its own search intent and useful output.
   - **Workflow companions:** a connected tool that accepts/exports or logically reuses the previous tool's result, helping complete the same real-world job.
   - **Deep capability upgrades:** add a mode or feature to an existing page when the intent is the same; do not create a duplicate URL for a synonym, unit, material, or trivial variant.
5. Create standalone pages only when the search intent and user task are materially distinct. Otherwise consolidate related queries into one strong page. Never mass-generate keyword permutations, near-identical calculators, or thin guide pages.
6. Use a portfolio cadence: one new tool or one substantial feature at a time in a preview branch; test formulas/edge cases/mobile/accessibility; inspect the preview; user reviews; production only after explicit approval. Then observe GSC before deciding whether to build the next adjacent tool. Quantity should come from a repeatable, quality-controlled pipeline, not batch publication.
7. For every candidate, document user task, target query cluster, demand evidence, current SERP/competitor gap, two user benefits, formulas/data sources, cannibalization check, acceptance tests, and measurement plan.
8. Use content to support the tool where it adds real value: worked examples, assumptions, reference tables, practical selection guidance, input/output explanations and relevant companion links. Do not inflate word count or create separate pages for every query variant.

### Category-specific expansion lanes (research backlog only; not approved tool candidates)
- **Math & Science:** distinct date/time and work-scheduling tasks, elapsed-time/shift workflows, and practical math conversions or precision tasks. Check overlap with Time Calculator, Business Hours Calculator, Aspect Ratio Calculator and Significant Figures Calculator before proposing URLs.
- **Digital Developer:** structured-data workflows (validate, compare, transform, batch convert), text/data cleanup workflows and identifier/testing workflows. Check overlap with existing Text Cleaner, Find & Replace, Duplicate Line Remover, UUID Generator and Word Counter; generic JSON/regex/base64 tools are not automatically opportunities.
- **Home & Construction:** extend the estimating journey around layout, quantities, waste, material conversion and purchase planning, but avoid duplicating Fence, Gravel, Paint, Paver Edge Restraint, Deck Joist Blocking, Sod Staple and Pilot Hole tools. Require verified formula assumptions and clear non-engineering boundaries.
- **Energy & Electrical:** connected electrical sizing/installation checks and energy/backup runtime planning may be explored, but calculations require authoritative standards/data, transparent assumptions and safety disclaimers; do not imply code compliance or professional design certification.
- These are topic lanes for research only. No specific new tool is approved by this entry.

### Rules and constraints
- Existing recently edited pages remain in the agreed observation freeze unless a reproducible defect or fresh material evidence justifies reopening.
- No new top-level category is required for this expansion strategy.
- No paid SEO credits or spend without explicit user authorization.
- Keep Pakistan excluded from all GSC/GA4 reporting.
- Follow the existing strict pass-only candidate gates for each standalone tool. Do not show weak/borderline ideas as recommendations.
- No ranking or traffic guarantees. GSC evidence is delayed and small samples must be treated cautiously.
- No code, sitemap, category navigation, preview or production changes are authorized by this strategy note.

### External guidance checked
- Google Search Console performance reporting supports query, page and filter-based performance analysis; use those dimensions to discover relevant search tasks and measure changes.
- Google's people-first guidance asks whether pages satisfy an existing audience, add substantial value over results and provide a satisfying experience.
- Google's scaled content abuse policy explicitly warns against large volumes of unoriginal, low-value pages, including keyword-driven generated pages.
- Google's AI Search guidance says page quantity does not itself make a site higher quality or more relevant; do not create a separate page for every query variation.

### Decision
- **Adopt ongoing expansion within the four existing category families using the workflow-first pipeline above.**
- This resolves the previous false choice between "find a competition-free category" and "stop adding tools". Competition is expected; ZemTools competes by selecting underserved tasks inside existing audiences, building genuinely better workflow tools, and publishing only when a page has independent user/search value.
- The next execution step is to build a structured category backlog from current non-Pakistan GSC query/page data and sitemap, then validate one candidate at a time. Do not reopen protected pages merely to fill the backlog.


## 2026-11-16 — First GSC-backed existing-category expansion backlog

### Evidence snapshot
- Source: connected first-party Google Search Console property `sc-domain:zemtools.com`, Web search, final data, country filter excludes Pakistan.
- Current complete window available in this review: **2026-08-12 to 2026-11-12**.
- Query + page grouping returned **273 query/page rows**; page grouping returned **25 page rows**. Search Console's latest few days were not used.
- A comparison query for **2026-05-13 to 2026-08-11** returned zero rows under the same country filter. This means there is no usable prior-window baseline for trend claims; do not infer growth or decline from this comparison.
- This GSC snapshot is small and uneven. Impressions on a single query do not establish market demand. No paid keyword credits or money were spent.

### Category backlog from first-party signals

#### Math & Science
- Existing Time Calculator page: **96 impressions**, average position **40.4**. Relevant individual signals remain small: `time calculator and time addition tool` (1 impression, position 8), `clock calculator add time` (1, position 23), `elapsed time calculator` (1, position 22), and `total time calculator` (3, position 31.3).
- Existing Significant Figures calculator URLs: `/calculator.html` (37 impressions, position 17.9) and `/calculator/` (10, position 51.1). Queries largely match the existing significant-figures task.
- PR #89 has just added multi-duration Add/Subtract to Time Calculator. Do not create a separate time-addition URL or reopen the recently updated calculator pages to chase these tiny query variants. Keep these query clusters in observation.

#### Digital Developer
- Remove Line Breaks page: **330 impressions**, average position **83.9**; most are the broad `line removal` query (289 impressions, position 87.7). This is an existing-page visibility signal, not proof of demand for a new line-processing tool.
- Duplicate Line Remover page: **27 impressions**, average position **13.5**; `duplicate line remover online` has 4 impressions at position 7, with closely related variants. PR #82 has just shipped multi-mode duplicate handling; hold for observation.
- No distinct CSV, JSON, or structured-data workflow cluster was evidenced by this GSC snapshot. Public SERP spot checks show many existing CSV column extraction and JSON comparison tools, so generic versions do not currently meet the differentiation gate.
- Do not create a new URL for another generic text cleanup or duplicate-line variant.

#### Home & Construction
- Fence Calculator: **45 impressions**, average position **8.0**. Clear current query clusters include `fence material calculator` (16 impressions, position 6.8), `wood fence material calculator` (11, position 4.6), and `fence material and post calculator` (6, position 7.8). Smaller adjacent queries include `post hole depth calculator` (2, position 7) and one each for Quikrete/Sakrete post-hole wording.
- Gravel Calculator: **54 impressions**, average position **15.0**. Related terms include `gravel calculator tons` (21, position 10.5), `gravel calculator in tons` (11, position 9.8), and `gravel base calculator` (10, position 5.3). These map to the existing gravel-material estimation intent rather than a clearly separate tool.
- Live SERP checks for fence-post concrete returned numerous dedicated calculators, including specialist material/bag estimators and calculators that already count posts from fence runs, include concrete/gravel quantities, and provide bag/order outputs. Therefore do not create a standalone Fence Post Concrete Calculator by keyword expansion. It may be assessed later as an in-tool workflow companion only if the current Fence Calculator's actual feature set has a verified material gap and after its observation freeze.
- A Deck Board Calculator is thematically adjacent to the existing Deck Joist Blocking tool, but this GSC snapshot contains no deck-board query signal. Live results include dedicated tools with board counts, stock-length buy lists, gap, waste, joist and screw calculations. No defensible SERP gap or independent demand evidence was established; not approved.

#### Energy & Electrical
- Wire Size Calculator: **172 impressions** on the canonical URL (average position **75.4**) plus **21** impressions on the legacy `.html` URL (position 89.2). Queries are largely variants of the existing wire/cable sizing task; the page was recently worked on and remains in observation.
- Conduit Fill Calculator: **15 impressions**, average position **75.3**. `raceway fill calculator` has only 1 impression at position 14; `conductor sizing calculator` maps to the existing wire-size page (2 impressions, position 9).
- Live SERP checks found established raceway-fill calculators from cable manufacturers Cerrowire and Encore Wire, with conductor tables and minimum raceway sizing. Do not create another standalone raceway-fill URL; keep it within the current Conduit Fill task and assess only evidence-backed missing functionality.
- Battery backup/runtime calculators are a possible connected energy workflow, but this GSC sample contains no such query cluster. Current SERP checks found multiple established calculators; accuracy depends on battery chemistry, depth of discharge, inverter efficiency, discharge rate and equipment limits. Do not treat this as an approved candidate without stronger demand evidence and authoritative calculation references.

### Cross-category prospect screening (research only)
- Overnight/shift-hours calculator: current pages already cover Time and Business Hours; GSC has only one `workday calculator` impression (position 5). SERP checks show dedicated overnight/shift calculators. No independent demand or SERP gap is established.
- CSV column extraction and JSON comparison: no first-party query cluster in this GSC snapshot; live results show numerous dedicated local-processing tools. Generic implementations are not differentiated.
- Equation-of-time/solar-time calculator: the Math & Science category page received only 2 impressions for `equation of time calculator` (position 10.5). Search results show several solar-time/equation-of-time calculators. This is too little demand evidence to promote.
- General battery runtime, deck board, shift, CSV/JSON, solar-time and concrete quantity ideas remain screening themes only, not approved tools or PRs.

### What passes today
- **No new standalone tool passed all existing strict gates in this review.** No candidate is being presented as approved or recommended for build.
- Existing-page workflow signals are useful for future evidence collection, but Fence, Gravel, Time, Significant Figures, Duplicate Line Remover, Wire Size and Conduit Fill are all recently updated or in an observation period. Do not reopen them merely to increase backlog activity.
- Preserve the current four categories. No page, category, sitemap, code, branch, PR, preview or production deployment was created or changed as part of this research.
- Next research cycle: continue mining non-Pakistan query/page clusters; promote a standalone task only after credible demand, distinct intent, a material live-SERP gap, two durable ZemTools advantages, formula/data verification and a no-cannibalization check all pass. Feature-level workflow work also requires inspection of the current page's actual capability and exit from its observation freeze.


## 2026-11-16 — Second-pass validation of low-volume query leaks

### Expanded first-party data check
- Re-queried GSC with the same connected property `sc-domain:zemtools.com`, Web search, final data, and country exclusion for Pakistan.
- The 6-month window (2026-05-12 to 2026-11-12) and 12-month window (2025-11-12 to 2026-11-12) each returned the same **273 query/page rows** as the prior 3-month window. No additional query/page evidence was gained by widening the reporting window; do not present this as a full-year trend.
- GA4 site-search report for 2026-08-01 to 2026-11-12 returned **zero measured site-search terms/events**. The site therefore currently offers no usable internal-search query evidence for this backlog.
- No paid keyword/SERP credits were used.

### Query-leak candidates checked against live search results

#### Countersink geometry
- GSC: `countersink angle calculator` appeared once against the homepage (average position 91); `countersink calculator` appeared once against `/tools/` (position 79).
- Live results include specialist countersink/chamfer geometry tools from Xeon NC, Machinist Central, WebMachinist and YunFanLabs. They already calculate geometry/depth and support metric/imperial or multiple angles in varying combinations.
- This query is adjacent to pilot-hole/fastener drilling but the first-party evidence is only two impressions. No independent demand or defensible SERP gap established. **Not approved.**

#### Pull-box sizing
- GSC: `pullbox calculator` appeared once against the homepage (position 43).
- Live results include IntrySys, CalcRig, IEI Labs and Voltkit calculators. The stronger current tools explain NEC 314.28 straight, angle and U-pull rules; some expose wall-by-wall raceway entries, same-conductor spacing, examples, citations and code-edition references.
- This is a distinct electrical task from conductor wire sizing and conduit fill, but a technically and standards-sensitive one. The one-impression evidence and already capable competitors do not establish an opening. **Not approved.**

#### Edge tape / edge banding
- GSC: `edgetape calculator` appeared twice against the homepage (average position 49.5).
- Live results include SyntaxFlow's edge-banding calculator, which takes a multi-part cut list, long/short edges, quantity, per-edge allowance and roll length to return net tape, total with allowance and roll count. Edgemanagementapp addresses the distinct remaining-roll-length task using roll diameter, core diameter and tape thickness.
- This indicates a real, specific woodworking workflow, but the query sample is only two impressions and a directly relevant multi-part calculator already exists. No proven demand scale or sufficiently material gap has been established. **Watchlist only; not approved.**

#### Drum stave / coopered stave geometry
- GSC: `drum stave calculator` and `stave calculator` each appeared once, both associated with `/tools/` (positions 74 and 61).
- Live search surfaced a current woodworking calculator directory that includes a Coopered Stave & Taper Angle Calculator with diameter, height, stave count, wall thickness and stock-size outputs.
- Extremely small first-party signal, specialist task, and a relevant existing calculator. **Not approved.**

#### Gate-post sizing
- GSC: `gate post size calculator` appeared once on the existing Fence Calculator (position 72).
- This sits close to the fence-post/material-sizing intent already served by the Fence Calculator. One impression gives no basis for a separate page. **Do not split into a new URL.**

### Adjacent category ideas spot-checked, not validated as candidates
- **Board-foot/lumber volume and cost:** no board-foot query appears in the current 273 GSC rows. Live search already returns multiple tools with mixed-size cut lists, nominal/actual lumber conventions, waste, price, volume conversion and CSV export. No first-party demand signal or clear differentiated gap.
- **Stair stringer layout:** no stair-stringer query appears in the current GSC rows. Live search returns multiple comprehensive calculators with rise/run, riser options, stringer geometry, dimensioned drawings, export and code-reference checks. No first-party demand or clear gap.
- These spot checks do not establish that the wider market has no demand; they establish that ZemTools' available first-party data does not currently support prioritizing these tasks.

### Outcome and next operating step
- **No candidate passed the strict standalone-tool gates in this second pass.**
- Most concrete near-category watchlist task is edge-band planning, but it remains below the evidence threshold and faces a new direct competitor with meaningful functionality. Do not build it yet.
- Do not use a one-impression query as proof of demand, and do not convert every query leak into a separate page.
- Continue the pass-only weekly discovery process. In parallel, wait for a larger clean non-Pakistan GSC sample and improve measurement of site-search terms only if the site actually has a useful search interaction that can be measured. Do not change the site merely to collect data.
- No code, branch, PR, preview, sitemap, page, category navigation or production deployment was changed in this review.


## 2026-11-16 — Competition-tolerant tool expansion policy

### User direction and decision
- User observed that several current ZemTools pages receive Google impressions despite established competitors, and asked whether future expansion should accept some competition rather than insist on very low-competition opportunities.
- **Decision: yes. Competition is no longer a hard rejection gate.** ZemTools will deliberately enter selected competitive tool markets when the user task, query cluster and product differentiation justify it. A candidate does not need to prove that it can immediately outrank the market leader or reach the top 10 at launch.
- This relaxes the competition threshold, **not** the quality, technical correctness, safety, cannibalization or user-value requirements.

### First-party evidence discussed (GSC, Pakistan excluded)
- Review window: 2026-08-12 to 2026-11-12, Search Console Web data, final state.
- Fence Calculator: 45 page impressions; `fence material calculator` 16 impressions at average position 6.8; `wood fence material calculator` 11 impressions at position 4.6; `fence material and post calculator` 6 impressions at position 7.8.
- Gravel Calculator: 54 page impressions; `gravel calculator tons` 21 impressions at position 10.5; `gravel calculator in tons` 11 at position 9.8; `gravel base calculator` 10 at position 5.3.
- Significant Figures calculator URLs together had 47 impressions; `significant figures calculator` had 9 impressions at position 8.
- Time Calculator page: 96 impressions; broad `time calculator` query 25 impressions at position 35.7; the specific phrase `time calculator and time addition tool` appeared once at position 8.
- These are impressions/average positions, not proof of sustained clicks, traffic growth or business success. Low sample sizes must be labelled accordingly.

### External competitive estimates used (directional, US market)
- KWS Trends reports Fence Calculator at estimated organic SEO difficulty 32/100 (moderate); related `wood fence material calculator` at 25 and `fence material calculator` at 32. It lists an organic SERP containing both established brands and niche/specialist domains.
- KWS Trends reports Gravel Calculator at 23/100 (lower difficulty), with `gravel calculator tons` at 24. The observed SERP includes high-authority calculator sites (e.g. Calculator.net, Omni Calculator, Inch Calculator) as well as smaller/specialist domains.
- KWS Trends reports Significant Figures Calculator at 37/100 (moderate); the SERP includes CalculatorSoup, Omni Calculator and Pearson alongside specialist calculators.
- KWS Trends reports the broad Time Calculator term at 77/100 (high), while Time Duration Calculator is reported at 28/100. This illustrates that one category can contain both difficult head terms and more accessible use-case queries.
- These are third-party estimates, not Google ranking guarantees. Organic SEO difficulty and Google Ads advertiser competition are different metrics; do not conflate them. Search volumes on those reports are US estimates, not ZemTools GSC impressions or total global demand.

### Revised candidate selection model
1. **Low competition (directional KD 0–29):** pursue when user intent, demand and differentiation pass.
2. **Moderate competition (KD 30–49):** actively acceptable. Look for clusters of specific task phrases, mixed-strength SERPs, gaps in workflow, and realistic ways to enter with a useful implementation.
3. **High competition (KD 50–69):** acceptable selectively when there is a defensible narrower use-case cluster, a meaningful user advantage, feasible acquisition path and no cannibalization.
4. **Very high competition (KD 70+):** do not make the broad head term the only target. A candidate may still qualify when there are distinct lower-difficulty sub-intents or workflow queries within the same task family.
5. KD cutoffs are planning bands, not fixed laws. SERP composition, result types, brand bias, search intent, geographic market, query wording and actual tool functionality matter more than a single third-party score.

### What may be compromised vs. what may not
- May compromise: demand certainty at launch, low-KD-only preference, immediate top-10 expectation, and requirement that weak competitors dominate every SERP.
- May not compromise: a real user problem, technically correct and testable calculations, transparent assumptions/source data, at least two genuine reasons to choose ZemTools, distinct intent or clearly justified feature upgrade, and a credible plan to target a group of related long-tail queries.
- New tools may enter competitive SERPs to earn initial impressions, collect evidence, and improve through measured iteration; impressions alone must not be described as success or guaranteed future ranking.
- Continue one build at a time through preview, formula/edge-case/mobile checks and user review. Production still requires explicit user approval.

### Operational change
- The former "pass-only" process should no longer reject a candidate solely because its main keyword has moderate/high competition. It must instead report the competition level, identify the attainable sub-intent cluster and explain the specific ZemTools advantage.
- Keep the four existing category families. Continue excluding Pakistan from GSC/GA4 reporting.
- No candidate was approved or built by this policy decision. No code, branch, PR, preview, sitemap, category navigation or production change was made.


## 2026-11-16 — Competitive-market candidate: Spreader Calibration Calculator

### Candidate decision
- **Advance to the next build-planning / preview-design queue as the first competition-tolerant Home & Construction candidate.** This is a research recommendation only; it is not yet a live or approved build.
- Proposed task: help a homeowner, landscaper or groundskeeper calibrate a granular lawn spreader against the actual fertilizer/seed product rate, using measured test results instead of guessing a universal spreader dial setting.
- Proposed category: existing **Home & Construction** (fits current landscaping/lawn tool cluster alongside Sod Staple Calculator and Sod Staple Spacing Guide).
- Proposed target cluster: `spreader calibration calculator`, `fertilizer spreader calibration`, `lawn spreader calibration`, `spreader application rate calculator`, `fertilizer rate per 1,000 sq ft`, `spreader catch test`.
- No matching `spreader`, `fertilizer`, `grass seed` or `lawn` query rows appeared in the 2026-08-12 to 2026-11-12 non-Pakistan GSC query/page report (each term filter returned 0). Therefore **first-party ZemTools demand is not established**. The case for testing comes from clear external tool intent and a practical workflow, not from a claimed search-volume figure.
- No exact monthly search volume or keyword-difficulty score was retrieved. Qualitative SERP competition is **moderate-to-high**: multiple directly relevant specialist calculators already exist, alongside university/extension guidance. Under the revised policy this is not by itself a rejection reason.

### Live competitor review
- **LawnToolbox — Spreader Calibration Calculator:** broadcast/drop modes, effective swath, hopper width, test-strip length, product label rate and test-run weights; it cautions that a dial setting is specific to a spreader/product/speed.
- **TurfDial — Spreader Calibration Calculator:** actual catch-test workflow using target rate, test area and weight applied, plus optional lawn area.
- **Nextritech — Fertilizer Spreader Calibration Calculator:** catch-tray or flow-rate method using speed and swath width; computes rate per acre/hectare and compares with target.
- **Fieldwynn — Spreader Calibration Calculator:** target rate, spreader type, swath, strip length, caught weight and a tolerance check.
- Results confirm active calculator intent and a competitive specialist SERP; they do not prove a particular monthly search volume or guarantee rankings.

### Defensible ZemTools implementation advantages to validate in the build brief
1. **One coherent end-to-end workflow:** support catch-pan, sweep-and-weigh and hopper before/after measurements; calculate the actual application rate, label-target variance, exact target catch weight for the next test run, whole-lawn product quantity and purchasable bag count.
2. **Better calibration guidance, not guessed dial advice:** explain the rotary-vs-drop distinction and optional two-pass/right-angle method; compare multiple test attempts without assuming spreader dial settings change linearly. The user gets a useful next test target and a measured rate rather than a made-up universal setting.
3. **Transparent dual-unit outputs:** imperial and metric application rates (e.g. lb/1,000 ft² and kg/100 m² or kg/ha), weight conversions, formulas and editable product-label inputs.
4. **Optional fertilizer nitrogen-rate mode:** where the user supplies the desired nitrogen rate and the first N percentage on the fertilizer label, convert that into required product rate. Do not infer or prescribe an agronomic application rate; the product label and local guidance remain authoritative.

### Formula and safety basis
- NC State Extension's granular-spreader guidance describes catch-pan, sweep-and-weigh, weigh-before/after methods and the calculation of target product amount for a known treated area. It gives a 27-3-4 fertilizer example converting a target nitrogen rate to required product rate, and discusses rotary spreader use at half label rate in two perpendicular passes for more uniform coverage.
- Texas A&M AgriLife's spreader-calibration publication describes rotary spreader pan arrangements, distribution pattern and effective swath, and an application-rate formula using the collected material, pan area and passes.
- University of Nebraska Extension gives a step-by-step home-lawn spreader calibration procedure based on actual spreader swath, test distance, material weighed before/after, and product applied per 1,000 square feet.
- Safety boundaries: do not publish universal spreader dial numbers; do not override a product label; do not provide pesticide application rates or agronomic prescriptions. Emphasize that settings depend on the particular spreader, product, operator speed and conditions. Calibration is a measurement aid, not certification of uniform coverage.

### Go / no-go gates remaining before preview
- Confirm implementation formulas independently against the cited extension material, especially rotary two-pass handling, pan area/pass calculations, and all unit conversions.
- Compare actual competitor controls/results during detailed design so the proposed differentiators are real and not assumed from search snippets.
- Test zero/negative values, weight units, area units, extremely small/large rates, rounding, multiple runs and bag-size conversions.
- Provide mobile-first inputs, worked example, transparent assumptions, printable/copyable results and links to relevant existing Sod Staple / lawn pages only where contextually useful.
- If the team cannot deliver clear differentiated utility over the currently listed specialist tools, do not build just for keyword count.

### Sources reviewed
- NC State Extension, “The Calibration of Turfgrass Boom Sprayers and Spreaders”: https://content.ces.ncsu.edu/the-calibration-of-turfgrass-and-boom-sprayers-and-spreaders
- Texas A&M AgriLife, “Spreader Calibration for Turfgrass”: https://agrilifeextension.tamu.edu/wp-content/uploads/2026/03/spreadercalibration.pdf
- University of Nebraska Extension, “Calibration of Fertilization for Home Lawns”: https://turf.unl.edu/news/calibration-fertilization-home-lawns/
- Competitors: https://lawntoolbox.com/calculators/spreader-calibration ; https://www.turfdial.com/spreader-calibration ; https://nextritech.com/calculators/agriculture/spreader-calibration-calculator/ ; https://fieldwynn.com/tools/field-service/spreader-calibration-calculator

### Outcome
- The candidate is **promising enough to plan a differentiated preview**, despite an established specialist competitor set. It is not claimed to be a low-competition or proven-volume keyword opportunity.
- No code, branch, PR, preview, page, sitemap or production deployment was created or changed in this research pass.


## 2026-11-16 — Spreader Calibration Calculator implementation

### Scope and product behavior
- New standalone tool page: `/spreader-calibration-calculator/`, under the existing **Home & Construction** category. The four-category architecture is unchanged.
- Central catalog entry: slug `spreader-calibration`, order 21. The shared catalog automatically exposes the tool in the homepage newest-tools area, search and Home & Construction category listing; no custom navigation or header/footer changes are required.
- Supported calibration methods:
  - Weigh before and after over one measured test lane (drop or rotary).
  - Full-width catch pan over a measured lane (drop spreader only).
  - Sweep and weigh over the actual clean surface/tarp area (drop spreader only).
  - Rotary center-pan rate check using collected weight, center-pan area and number of test passes.
- Target basis can be product rate or a user-supplied nitrogen (N) target converted through the first nutrient percentage on the fertilizer label. The tool does not choose a nutrient or fertilizer application rate.
- Planned application passes: drop spreader is one pass; rotary can use one pass or the documented two-pass approach, in which the per-pass target is half the full product target.
- Outputs: measured rate per pass, target rate per pass, percentage difference, user-selected tolerance status, material weight to collect/use on the next equivalent test, full-lawn product estimate and optional whole-package count.
- Rate units: lb/1,000 sq ft, lb/acre, kg/100 m² and kg/hectare. Dimensions, areas and weights are converted internally to common units before calculation.
- Safety and UX: no universal dial-setting claims; actual product label and spreader manual remain authoritative; calibration does not prove uniform distribution; distribution-pattern check is explained separately. No user values are stored.

### Formula decisions verified against extension sources
- Test lane methods calculate area from measured width × distance; the weight applied is either starting hopper weight minus remaining weight, or the collected material weight.
- Drop full-width catch pan test uses the full hopper-width lane and the collected material weight over that lane.
- Sweep-and-weigh uses only the area actually covered by the clean collection surface/tarp. This avoids incorrectly using the full spreader width when the tarp is narrower.
- Rotary center-pan method divides the collected weight by center-pan area × number of calibration passes, then converts to the selected output rate unit.
- For a rotary two-pass plan, comparison target per pass = full label product target ÷ 2. Full-lawn material estimate still uses the full label product rate, not the half-rate.
- Nitrogen mode product rate = user-entered nitrogen target ÷ (label first nutrient percentage / 100). No agronomic rate is recommended.
- Conversion constants use exact SI/US customary definitions where applicable; calculations are held at full precision until display rounding.

### Quality controls and automated tests
- New standalone calculation engine: `spreader-calibration-engine.js`.
- New engine tests: `tests/spreader-calibration-engine.test.mjs` covering drop weigh-before/after, drop catch pan, sweep-and-weigh, rotary center-pan/two-pass, nitrogen conversion, metric conversion, impossible weights, incompatible method and invalid dimensions/tolerance/package size.
- New browser tests: `tests/spreader-calibration.browser.mjs` covering canonical metadata, navigation, measured rates, nitrogen conversion, rotary behavior, validation, metric inputs and mobile horizontal overflow.
- Foundation workflow now runs both the unit and browser tests. Cloudflare PR preview workflow now checks the new URL and runs the browser tests against the isolated preview.
- Page added to central tool catalog, sitemap and legacy `.html` redirect map. No category, header, footer or production deploy changes.

### Implementation status
- Code and workflow changes are prepared on `feat/spreader-calibration-preview`.
- Automated CI and isolated Cloudflare preview are pending the pull request. Preview is not considered complete until CI reports passing and the generated preview URL is opened and checked.
- Production remains untouched. Merge/deployment requires the user's explicit approval after visual and functional review.


### 2026-11-16 — First CI verification fixes
- Initial PR checks correctly exposed two integration issues before any production deployment: (1) `tool-engine-manifest.json` did not yet list this newly extracted browser engine, and the architecture validator still expected three shared modules; (2) the existing preview workflow's Wrangler URL extraction returned an empty URL, and its pre-existing duplicate-line smoke-test step had no `PREVIEW_URL` environment binding.
- Fixed the manifest to describe the Spreader engine as a browser shared module with contractVersion 1; added the required `execute(request)` export and unit coverage; raised the architecture validator's expected reusable-module count to four.
- Fixed the isolated preview workflow to reliably extract the `pr-*.workers.dev` host from Wrangler output and bound `PREVIEW_URL` to both smoke-test steps.
- Corrected singular package-count copy (`1 bag`) and made rotary mode always default to a two-pass plan when the spreader type is switched; user can change it to one pass explicitly.
- These fixes are on the same isolated preview branch. Awaiting new CI and preview verification. Production remains untouched.


### 2026-11-16 — Second CI review: calculation precision and mobile grid
- Engine architecture manifest and browser preview URL checks now pass. The Cloudflare preview smoke tests and existing Duplicate Line Remover / Time Calculator regression suites also pass.
- The new rotary center-pan test exposed that 100 g collected from a 1 ft² pan over four passes converts to approximately 55.115 lb/1,000 sq ft per pass, not exactly 55.000; this is a conversion/rounding precision issue in the test expectation, not a production formula error. The assertion tolerance is corrected to allow the exact unit conversion result while still enforcing the 1% status band.
- Browser inspection exposed that the shared desktop `.layout` grid retains a 320 px minimum second column at mobile widths. Added a page-scoped single-column mobile grid rule; no shared/global CSS or existing pages are modified.
- Updated the navigation regression selector to match the shared runtime header's canonical absolute category URL.
- Re-running CI and the isolated preview after these targeted corrections. Production remains untouched.


### 2026-11-16 — Final CI and preview verification
- **Foundation Check:** workflow run `43768992039` completed successfully. The new catalog/manifest checks, four reusable calculation-engine suites and all configured browser regression suites completed with zero failures.
- **Cloudflare PR Preview:** workflow run `43768992108` completed successfully. Wrangler preview creation, both HTTP smoke checks, existing Duplicate Line Remover and Time Calculator preview regressions, and the new spreader browser suite all passed.
- **Spreader engine unit tests:** 11 assertions passed, including the shared `execute(request)` contract, drop before/after, full-width catch pan, sweep-and-weigh, rotary center-pan/two-pass rate, nitrogen conversion, metric conversion and invalid-input guards.
- **Spreader browser suite:** 8 passed, 0 failed, covering canonical metadata, runtime shared navigation, drop and rotary flows, nitrogen mode, impossible weight rejection, metric mode and mobile overflow.
- **Preview URL:** https://pr-90-utility-platform.saqibali49005.workers.dev/spreader-calibration-calculator/
- **PR:** #90 remains open and draft for user review. Cloudflare's production deploy job was skipped for the PR. The change is not merged and the production site has not been changed.
- **Remaining approval gate:** user reviews the preview and explicitly approves before any merge/production deployment.


## 2026-11-16 — Spreader Calculator deep SEO and site-integration audit

### Audit findings and decisions
- Re-audited the Spreader page, central catalog, category page, All Tools directory, sitemap, redirect map, shared runtime and existing page conventions on PR #90 before edits.
- No existing tool was found that genuinely performs spreader calibration or a true next step in the same workflow. Sod Staple Calculator shares a broad lawn/turf topic but estimates staple quantities for sod installation; it is not a calibration companion. The Spreader page therefore has **no Related Tools section** rather than an irrelevant recommendation.
- Fixed a genuine internal-link gap: the central catalog and dynamic homepage/search discovery included the new calculator, but manually authored Home & Construction category links/cards did not. Added contextual internal linking and a direct category card.
- Found stale static HTML and structured data in All Tools: the JavaScript-rendered list reflected the central catalog, but the no-JavaScript fallback and CollectionPage ItemList still declared 20 tools. Updated the fallback and JSON-LD to 21 items.
- Added a step-by-step rotary effective-swath measurement guide and matching FAQ using NC State Extension’s collection-tray method (identical trays; odd-numbered row; 2-ft centres; repeated passes; compare outer trays with half the centre amount; use effective swath for pass spacing). Added Texas A&M AgriLife Extension as an additional source reference.
- Refined title, description, Open Graph and Twitter metadata; added the free-access WebApplication property; retained the canonical URL and breadcrumb. Existing page already includes calibration formulas, examples, method choices, FAQs and product-label/manual cautions.
- Central catalog already exposes the tool through homepage newest cards, global search, All Tools live rendering and category counts. Sitemap and legacy .html 301 redirect were already present. No global header/footer/runtime change was necessary.

### Permanent Related Tools policy
- Added mandatory rule 11 to Part A, Section 2. Every new tool and future page update must include only genuine task/workflow companions in Related Tools sections. Broad topical/category similarity is insufficient. Omit the section if no qualifying tool exists. Category and directory listings remain navigation/discovery features, not Related Tools sections.

### Files changed on isolated staging branch
- spreader-calibration-calculator/index.html
- home-construction/index.html
- tools/index.html
- tests/spreader-calibration.browser.mjs
- docs/ZEMTOOLS_PROJECT_LOG.md

### Validation status
- Added browser checks for page metadata/JSON-LD parsing, effective-swath guidance/source, category/directory static links and synchronized All Tools ItemList count.
- Browser suite now has 11 checks. This audit commit must pass Foundation and Cloudflare preview workflows before it is considered verified.
- Existing calculator unit/browser checks remain in the suite. Production remains untouched.
- These improvements address search-intent clarity, useful content and crawlable linking. Google indexing, rich-result display, rankings and field Core Web Vitals cannot be guaranteed by code alone; verify after deployment using Search Console and real-user data.

### Release gate
- PR #90 remains draft and unmerged. The audit commit must pass automated CI and preview review, then receive the user's visual approval. No merge or production deployment without explicit user approval.


### CI follow-up — rotary swath assertion wording
- The first new preview run passed metadata and category/directory integration checks but reported one false-negative test assertion: the visible guide says “half the centre amount”, while the browser check expected the longer phrase “half the centre-tray amount”. The content matches NC State Extension’s method; the browser assertion has been corrected to the visible wording. No calculator formula or production code change was needed. Awaiting rerun on the new commit.


## 2026-11-16 — Spreader Calibration Calculator production release

### Release authorization and deployment
- The user explicitly approved production release in chat (“Ok live ker do”) after the PR #90 preview, code review and automated checks had been reviewed.
- PR #90, “Add Spreader Calibration Calculator — staging preview”, was marked ready for review and squash-merged into `main`.
- Merge / production source commit: `f623f34985feb8a8f6b035d27ad371bf19c7e287`.
- **Cloudflare Production Deploy:** workflow run `43774229329` completed successfully. Deployed Worker version: `d0be181a-7766-4834-9ad1-6dbb70455ee1`.
- **Cloudflare Pages build and deployment:** workflow run `43774228933` completed successfully.
- **Live Redirect Smoke Test:** workflow run `43774229328` completed successfully.
- **Foundation Check:** workflow run `43774229443` completed successfully, all 44/44 steps passed, zero failures.
- The earlier PR-stage entries saying PR #90 was draft/unmerged and production remained untouched describe the pre-release state; this dated entry supersedes that release status.

### Production verification
- Canonical production URL: https://zemtools.com/spreader-calibration-calculator/
- Fresh production fetch returned HTTP 200.
- Production metadata verified: page title and description, canonical URL, Open Graph/Twitter metadata, and `robots=index,follow`.
- Fresh production sitemap fetch returned successfully and includes `https://zemtools.com/spreader-calibration-calculator/`.
- Existing live smoke test passed for apex/HTTPS and WWW redirects, a legacy `.html` redirect, robots.txt and sitemap.xml.
- A live browser interaction was run against the production calculator using the documented drop-spreader example: target 2.5 lb/1,000 sq ft; 2 ft × 50 ft lane; hopper weight 2 lb before and 1.75 lb after; lawn area 5,000 sq ft; package size 20 lb. Production returned actual rate 2.5 lb/1,000 sq ft, target rate 2.5, 0% variance, next-test target 0.25 lb, lawn product estimate 12.5 lb, and one 20 lb bag. The result matched the expected calculation.
- PR preview browser suite had already passed all 11 page/integration checks; calculator engine tests and the Foundation browser regression suite also passed.
- The calculator is now **Completed — Verified** for the tested production integration and scenarios. This does not guarantee Google's indexing, search rankings, impressions, or universal real-world measurement accuracy.

### Integration and governance
- Spreader Calibration Calculator is live in the existing Home & Construction category and central tools discovery structure, including homepage/catalog, global tool search and All Tools directory.
- Sitemap URL and legacy `.html` redirect are live.
- No unrelated header/footer redesign or PWA/offline work was introduced.
- Mandatory Related Tools rule 11 is now part of the merged canonical master plan. The Spreader page deliberately has no Related Tools section because no existing tool was found to be a true task/workflow companion; broad lawn-topic similarity is not sufficient.
- No Google Search Console manual URL inspection or indexing request is recorded as completed in this release. The live sitemap is published and crawlable; Google decides when/if to crawl and index the URL.

### Next step
- Leave the calculator stable and monitor non-Pakistan GSC/GA4 evidence under the existing analytics exclusion rule. Reopen only for a specific defect, new search/user evidence or measurable improvement opportunity. Do not perform generic repeat optimization.

## 2026-11-16 — New Home & Construction opportunity: Mulch Calculator

### Research scope and evidence
- Re-read the canonical project log and inspected the main-branch tools-data.js, sitemap and existing Gravel Calculator implementation. This was an opportunity review only: no calculator page, catalog entry, category link, sitemap URL or production change was created.
- The existing central tool catalog and sitemap do not contain a Mulch Calculator.
- The Gravel Calculator is an aggregate/gravel estimator. It already supports multiple geometry areas, volume, approximate material weight, bag quantity and supplier-price/order assumptions. Mulch is a distinct organic ground-cover task and query intent; the new page must not be a renamed Gravel Calculator or reuse gravel density assumptions.
- Connected GSC access was limited by the current trial to the last 30 days. The available Web-search sample was reviewed for 2026-10-17 to 2026-11-13, excluding Pakistan. It returned 277 query/page rows; none established a first-party mulch query cluster. This is not proof that demand is absent; no older GSC history was accessible in this review, and the external market estimates below must not be described as ZemTools impressions.

### Demand and SERP evidence
- KWS Trends' US report for “mulch calculator”, updated 2026-10-31, estimates 40,000 average monthly US searches and about 45,000 worldwide, with an estimated SEO difficulty of 35/100 (moderate) and estimated CPC of $2.06. It shows a seasonal peak in April 2026 and estimates were down 15% versus the previous 12 months. These are third-party estimates, not guaranteed search volumes or ranking outcomes.
- The same report identifies related query opportunities including: “calculate mulch” (3,600/month, KD 28), “mulch calculator yards” (720, KD 28), “rubber mulch calculator” (800, KD 7), “mulch coverage calculator” (530, KD 31), “bark mulch calculator” (390, KD 15), “mulch calculator cubic yards” (390, KD 16), and “landscape mulch calculator” (170, KD 16). Do not add overlapping keyword volumes together.
- The reported US top-ten organic mix is not uniformly dominated by the largest calculator brands: it includes landscapecalculator.com (reported domain score 31), Mulch Center (29), Mulch Mound (33), MulchBarn (21) and Suburban Landscape Supply (34), alongside Calculator.net (89), CalculatorSoup (80) and Inch Calculator (80). This is a competitive SERP, but not one composed only of the strongest national domains. KWS domain scores and KD are directional third-party metrics, not Google ranking difficulty guarantees.

### Competitor gap and required differentiation
- Mulch Center's current calculator offers rectangle/circle project geometry, product type and desired depth, with a primarily cubic-yard result.
- Mulch Mound supports manual and satellite-traced multiple areas and displays cubic-yard quantities; its page also explains common depth examples, but its surfaced estimate is volume-led.
- Cordell Digital supports multiple beds, bag and bulk price comparison, delivery charges, and subtracts existing mulch from a target depth. It explicitly says that beds with different existing depths need separate calculations.
- ToolSwoop supports rectangle, circle and ring geometry, excluded area, bag/bulk price inputs and supplier order increments, but its visible project setup is a single project area.
- These examples mean a basic area × depth calculator would not be sufficient. The candidate advances only with a real multi-zone ordering workflow, specifically:
  1. Multiple independent beds/zones in one project, each with its own shape, target depth and existing mulch depth, so different top-up requirements do not force separate calculations.
  2. Per-zone material/product selection and consolidated totals by material, with whole-bag rounding, user-entered bag sizes/prices, and bulk price, delivery fee, minimum/increment. Compare complete feasible purchase totals rather than unit prices alone.
  3. Reverse coverage mode: from an available bag/bulk quantity and chosen depth, estimate the area it can cover. Keep geometry, new depth and purchase rounding visible.
- Use only product-label bag volume and supplier-entered prices. Do not invent live prices, generic bag contents, universal density/weight or a fixed application depth. Weight should remain unavailable unless the user supplies a defensible product/supplier density. Depth is a user input; extension/manufacturer guidance can be cited as context, not as a universal recommendation. Playground fall-protection claims are outside the initial scope and must not be inferred from a quantity calculator.

### Decision
- Qualified candidate — advance to a build brief and preview specification: Mulch Calculator (/mulch-calculator/) in Home & Construction.
- Target one canonical URL and a coherent cluster around mulch quantity, cubic yards, bags, coverage, bark/landscape mulch and the reverse coverage question. Avoid separate thin URLs for each mulch type or keyword variation.
- This is a moderate-competition opportunity with meaningful estimated demand and an observable workflow gap in the reviewed SERP examples. The candidate is not approved merely as a generic formula page: if the multi-zone variable-depth and purchasing workflow above cannot be implemented and tested, do not build it.
- Distinctness check: no mulch tool exists in the current catalog/sitemap, and the task is materially different from estimating gravel/aggregate. Do not create a mulch page that targets the Gravel Calculator's aggregate intent.
- No code, page content, central catalog, category navigation, sitemap, branch-based calculator implementation, PR for a tool, preview or production deployment has been created. This entry is research documentation only; user approval is still required before implementation work is started.
- Any eventual implementation must follow the normal isolated branch/preview process, complete calculation/edge-case/mobile/integration checks, be shown to the user, and require explicit approval before production deployment.

### Sources reviewed
- KWS Trends — Mulch Calculator demand, related query estimates and current US top organic results: https://www.kwstrends.com/keywords/us/mulch-calculator
- The Mulch Center — yardage calculator: https://mulchcenter.com/yardage-calculator/
- Mulch Mound — mulch calculator: https://mulchmound.com/pages/mulch-calculator
- Cordell Digital — mulch calculator: https://cordelldigital.com/mulch-calculator/
- ToolSwoop — mulch calculator: https://toolswoop.com/tools/mulch-calculator/

## 2026-11-16 — User mandate and upgraded Mulch Calculator quality bar

### User direction — binding for this project
- The user explicitly identifies the Mulch Calculator as a promising opportunity and directs that the team put its full effort into making it as accurate, user-friendly and Google-friendly as possible, with no SEO compromise. The user does not request a ranking guarantee; the ambition is to make the product genuinely better than current top-ranking alternatives in the quality of its tool and experience.
- Treat this as a product-quality mandate, not a claim that ZemTools can guarantee a #1 position. No ranking, indexing, traffic or income outcome may be promised. Explain this distinction clearly in future status reports.
- Build one exceptionally complete tool, not a thin keyword page. Product utility and calculation truth come first; SEO must make the same useful product discoverable and understandable, not distort it.
- The user has authorized progress on the Mulch Calculator through the normal isolated preview workflow. This is not permission to merge the tool or deploy production. The user must review the preview and explicitly approve production release.

### Updated live-SERP benchmark — an important correction
- Further live result inspection found several newly visible, capable direct Mulch Calculator competitors that already cover much of the initially proposed feature list. Do not claim that multiple beds, top-up depth, bag-vs-bulk comparison, delivery fee or a basic shopping list alone are unique ZemTools advantages.
- Project Calc Lab supports multiple rectangle/circle beds, per-bed target and existing depths, bags and half-yard bulk rounding, bag/bulk price comparison with delivery and sales tax, per-bed output, shopping list, copy/share-link, print and CSV. Its presented measurement mode is US customary. It explains that tree-ring trunk area is small enough to ignore and suggests splitting odd shapes into components.
- Metandum supports US/metric, multiple rectangular beds with per-bed target/existing depth, label bag volume, a user allowance, bag and bulk prices, delivery charge, and supplier bulk order increments. Its published example and UI expose one bag-volume/price setup and rectangular beds.
- ToolVore supports up to 20 rectangular beds, excluded areas, per-bed target/existing depths, one shared product/allowance for all areas, bulk or bag-volume or coverage-at-label-depth purchase modes, local JSON export and client-side processing. Its visible controls do not provide supplier price comparison.
- The prior proposed basic feature set is therefore insufficient as the complete product proposition. This does not by itself reject the opportunity; it raises the minimum differentiation standard.

### Required ZemTools product differentiation
- **Per-zone product assignment:** each named bed/area must be able to use a different mulch product, package specification and/or purchasing option. Totals must group only compatible product lines; never add unlike product quantities and then present them as one purchase count.
- **Richer measured geometry:** rectangle, circle, circular ring/annulus with a central exclusion (including tree-ring measurement), triangle and explicit custom-area entry. Support exclusions without allowing negative or impossible net area. Clearly tell users how to split irregular beds into non-overlapping components rather than pretending a simple outline is exact.
- **Real purchase-offer comparison, not a token bag-vs-bulk toggle:** allow more than one user-entered offer where feasible; capture the offer's product identity, package volume or labelled coverage basis, unit price, currency, shipping/delivery, supplier minimum and order increment, and tax as explicit inputs. Compute the whole purchasable total and surplus for each valid offer. Never imply products are equivalent merely because volume is equal.
- **Label-based bag interpretation:** accept either net package volume as stated on the actual bag or labelled area coverage at its specified depth. Convert coverage to volume only from those supplied label values. Do not estimate package volume from weight or use generic bag-size assumptions as if universal.
- **Reverse coverage mode:** with a chosen package/available bulk quantity and user-entered layer depth, calculate the maximum area it can cover, with volume and unit conversions visible.
- **Transparent per-zone and project outputs:** show area, target depth, usable existing depth, added depth, required volume, allowance (only when explicitly selected), grouped purchase quantities, rounded order quantity, excess/surplus and full quote total. Identify when an existing layer already meets/exceeds the entered target; do not recommend adding material or infer that an over-deep layer should simply be left in place.
- **No invented weight/density:** mulch requirement is volumetric. Do not output weight unless the user supplies an exact product/supplier bulk density and the page explains its source and limits. Product/material labels are not density data.
- **Local-first behavior:** all dimension and quote calculations should run in the browser; do not send or persist measurement/pricing inputs. Exporting/printing is explicit user-initiated. If shareable project URLs are considered, assess privacy before implementation and do not put sensitive quote inputs in third-party analytics.
- These are the design gates. Simplify the interface progressively (basic project first, advanced purchase quotes only when opened) so differentiation does not create a confusing form. If the multi-product/offer planner cannot be built reliably and tested, do not publish a less differentiated substitute.

### Formula, horticultural and calculation rules
- Base quantity formula for each zone: `added volume = net measured area × max(0, target total depth − usable existing depth)`. Apply any user-selected allowance explicitly and separately; do not silently add compaction, settling, expansion or waste factors.
- Normalize area and depth units before calculation. Use exact conversion constants for length/volume units; compute circle/ring geometry with documented π-based formulas. Keep precision through all calculations and round only at the display or purchase boundary.
- For bag-volume mode, `required bags = ceil(required volume ÷ labelled package volume)` for each compatible product group. For coverage-labelled bags, derive package volume as `labelled coverage area × labelled coverage depth`; label coverage is only valid at its stated depth and conditions.
- For bulk offers, calculate order quantity using the exact user-supplied minimum and increment (and document the rounding rule). Compare total material plus delivery/shipping and entered tax consistently; an unknown price is not zero/free. Currency labels must be consistent within a quote comparison; do not compare different currencies without a separately validated exchange-rate feature.
- Reverse coverage: `coverable area = available product volume ÷ user-entered depth`, after any clearly specified usable-volume allowance. State that the result is a geometric estimate, not a product-performance promise.
- Depth is a user-specified project value, not a universal horticultural prescription. Extension guidance varies by material and use. Provide sourced context and cautions rather than forcing a universal 2-, 3- or 4-inch default. Explain not to pile mulch against trunks/stems; keep relevant cautions contextual and source-backed.

### SEO and Google-quality acceptance standard
- Search intent: one canonical `/mulch-calculator/` page serving mulch quantity, cubic yards/cubic metres, bags, coverage, bark/landscape mulch and buying-comparison use cases. Do not create thin separate pages for each mulch type or wording variant.
- Page must offer a genuinely working primary calculator, not a static keyword page. Provide original, accurate worked examples for multi-zone/top-up/purchase comparisons; formulas and assumptions; label-reading guidance; measurement help for shapes/rings/exclusions; limits and source references.
- Technical SEO: descriptive title/H1/meta, canonical, robots index/follow, accurate Open Graph/Twitter metadata, one coherent breadcrumb, appropriate WebApplication structured data only where truthful, clean trailing-slash route and sitemap inclusion. Do not add duplicate or unsupported structured data or promise rich results.
- Crawlability: meaningful headings, instructions, formulas, worked example and source links must be in crawlable HTML. The tool's core calculations are client-side but its useful explanation must not require Google to execute JavaScript. No-JS users should still see useful method/example text and a clear explanation of the interactive calculator requirement.
- Internal integration: register one canonical tool in the central tools catalog, homepage/search/catalog/category discovery and sitemap. Follow Related Tools rule 11 strictly: link only a real same-task/next-step companion; do not force a weak Gravel/Fence/Paver link just because the category overlaps.
- UX/accessibility/performance: mobile-first layout, no horizontal overflow, labeled inputs, keyboard-operable controls, visible focus, accessible result/error announcements, clear validation, no unexpected resets, no ads interfering with inputs, and no blocking libraries or heavyweight embeds. Maintain the site's stable header/footer.
- Trust: identify user-supplied values, product-label data and source-based context separately. Link to relevant extension/university sources. Do not assert the calculator is professionally reviewed or horticulturally prescriptive. Include a concise calculation limitation statement.
- QA gate: independently derive formula fixtures; test all geometric modes, unit conversions, zero/negative/impossible inputs, target≤existing cases, fractional package sizes, order minimum/increments, price and tax rounding, multiple products/offers, reverse coverage, large/small values, and output consistency. Add unit and browser regression coverage, integration/catalog/sitemap checks, preview smoke test, mobile viewport inspection and console/error review.
- Measurement: after deployment, observe non-Pakistan GSC and production-only GA4, keep Pakistan excluded, monitor query/page cluster, clicks, impressions, CTR, position and tool completion events where privacy-safe. Compare against a pre-release baseline; do not interpret a 30-day small sample or seasonal trend as proof of growth.

### Research references added after benchmark recheck
- Project Calc Lab direct competitor: https://www.projectcalclab.com/calculators/mulch-calculator
- Metandum direct competitor: https://metandum.com/calculators/mulch-calculator/
- ToolVore direct competitor: https://toolvore.com/tools/mulch-calculator
- Colorado State University Extension, Mulches for Home Gardens: https://extension.colostate.edu/resource/mulches-for-home-gardens/
- Mississippi State University Extension, Mulches for the Landscape: https://extension.msstate.edu/publications/mulches-for-the-landscape
- KWS Trends keyword report (US, updated 2026-10-31): https://www.kwstrends.com/keywords/us/mulch-calculator
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google Search Central, Creating Helpful, Reliable, People-First Content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search Central, SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide

### Current status / next handover
- Status: **Authorized for isolated preview build — not yet implemented**.
- Feature branch work may begin under the preview workflow. The documentation PR must be merged/recorded on main before it is described as the updated main-branch master plan.
- No page, feature code, catalogue entry, category navigation, sitemap URL or production deployment has yet been made for Mulch. Explicit user production approval remains mandatory after preview review.

## 2026-11-16 — Mulch Calculator first preview implementation checkpoint

### Status
- **In Progress — isolated preview build.** The user's product-quality mandate and build authorization are recorded in the merged master plan on main through PR #91. No production permission has been given or inferred.
- Feature branch: `feat/mulch-project-planner-preview-2026-11-16` (based on master-plan merge `4e3d1641d9c7e83e14da01b2e8fcf0b9ef98b5d7`).
- Current branch head at this checkpoint: `65545e5cf15bf44ff233127b8c519475b9c12dcc`. Further CI fixes may add commits.

### Implemented on the isolated branch
- Added `mulch-calculator-engine.js` as a standalone shared browser engine with an `execute(request)` contract. It handles normalized imperial/metric dimensions, rectangles, circles, rings with inner-area subtraction, triangles, measured custom areas and explicit exclusions.
- Per-zone calculations use net measured area multiplied by the positive difference between target total depth and usable existing depth; optional allowance is explicit. A bed already at/above its target needs zero new volume.
- Zones are assigned to separate product records. The engine groups only zones assigned to the same product ID; unlike products are never combined into one package count.
- Added label-driven package-volume handling: users can enter net package volume or labelled coverage plus its stated depth. Product-specific whole-bag quantity and surplus are calculated independently of price entry.
- Added multiple supplier offers per product for bag or bulk purchases. The quote engine includes user-entered price, order minimum/increment, delivery and tax; it compares full totals only within the same currency and exposes ordered quantity and surplus. Missing prices remain unpriced, never treated as zero/free.
- Added reverse coverage from a whole number of labelled bags or user-entered bulk volume at a chosen depth. Fractional bag counts are rejected.
- Mulch quantity stays volume-based; the engine does not assume a density or invent weight. Measurements and price inputs run in the browser; project JSON/area CSV export and printing are user-initiated.
- Added a responsive page with project inputs, product setup, supplier offers, per-area results, package counts, surplus, reverse coverage, worked example, formulas, FAQs and extension references. Dynamically generated controls are associated with programmatic labels.
- Added one catalog entry (addedOrder 22), a canonical sitemap URL, legacy `.html` redirect, Home & Construction category text/card, and a crawlable All Tools fallback card + 22-item CollectionPage list. Shared global header/footer were not modified.
- Added engine unit tests and browser tests for formulas, top-up depth, area shapes, tree-ring exclusions, multiple products, package coverage, whole-bag rounding, bag/bulk offers, price totals, currencies, reverse coverage, invalid inputs, mobile overflow, accessibility labels and catalog/category/directory/sitemap integration.
- Updated the platform manifest validator for five shared engines and added both tests to Foundation Check. Added a Mulch HTTP smoke test and browser suite to the existing isolated Cloudflare PR Preview workflow.

### Competitor and source recheck that informed the design
- Fresh public result checks confirm direct competitors Project Calc Lab, Metandum and ToolVore already cover several features such as multiple beds, existing-depth top-ups, bag/bulk estimates or local exports. These are not claimed as unique advantages.
- The design therefore keeps its differentiation focused on per-zone product assignment, multiple independent supplier offers for each product, product-label-based package volume/coverage, and an explicit multi-product project output. These features must pass tests before the page is called complete.
- Colorado State University Extension explains that application depth varies by mulch material and advises against excessive depth; its tree guidance separately covers keeping mulch away from trunks. Mississippi State Extension's material-specific table also uses varying depths. The page presents these only as local/material context, never as a universal preset or prescription.

### Verification and release gate
- At this checkpoint, code and tests are implemented on the feature branch, but automated Foundation and hosted-preview workflows have not yet been observed to pass. Do not call this verified until the run logs and rendered preview have been inspected.
- Next: open a draft PR, fix any CI/browser/preview failures on the same branch, inspect the hosted preview at desktop and mobile widths, check calculation examples independently, and review title/meta/canonical/structured data and internal discovery.
- Production remains untouched. Merge and deployment require the user's separate, explicit approval after preview review.

## 2026-11-16 — Mulch Calculator isolated preview verification

### Verified implementation checkpoint
- Code/test source commit reviewed by CI: `8985d1283559f7423824e34d64781b649ed515da` on `feat/mulch-project-planner-preview-2026-11-16`.
- PR #92: https://github.com/saqibali49005-ship-it/utility-platform/pull/92. It remains an isolated preview PR; it has not been merged.
- **Foundation Check run `43780676698`: success, all 46/46 steps completed, zero failures.** This includes `validate-foundation`, catalog/engine manifest contract, all five shared engine unit suites, all configured existing browser regression suites and the new Mulch browser suite.
- **Cloudflare PR Preview run `43780676683`: success.** Wrangler preview configuration validation succeeded; isolated Worker preview deployment succeeded; Duplicate Line Remover, Spreader Calibration and Mulch URL HTTP smoke tests succeeded; general browser, Time Calculator, Spreader Calibration and Mulch Calculator browser suites all passed. Production deploy job was skipped.
- Mulch browser checks: **11 passed, 0 failed**. Covered page title/canonical/robots/structured data/category navigation; catalog/homepage fallback/category/All Tools schema/sitemap; accessible names for every user input and select; rectangular project volume; package-label bag rounding and supplier price/tax totals; bulk minimum/increment and total-price logic; different products and tree-ring exclusion; reverse bag coverage; invalid ring rejection; JSON export; and mobile horizontal overflow.
- Existing regression results on the hosted preview: Time Calculator **14 passed, 0 failed**; Spreader Calibration **11 passed, 0 failed**. The site's other configured browser regressions and Foundation validators also passed in the same respective workflows.
- **Current isolated Worker preview URL:** https://pr-92-utility-platform.saqibali49005.workers.dev/mulch-calculator/ . The Cloudflare workflow posted this preview link on PR #92. A separate Pages preview deployment for commit `8985d12` also completed successfully: https://37ef9f2c.zemtools-review.pages.dev/mulch-calculator/ . Prefer the Worker URL for the tested PR-preview environment.

### Findings corrected before verification passed
- The All Tools directory now includes 22 linked tools with Mulch at position 1; the existing Spreader regression assertion was updated for the new count and newest-item order.
- The shared header regression test now waits for the unified header stylesheet before measuring mobile overflow, preventing a race against asynchronous stylesheet loading.
- The custom-area explanatory label was changed to a non-form label because it does not control an input. The reverse-coverage depth unit selector received its own visually-hidden accessible label; the browser suite checks that every user input/select has an accessible name.
- Supplier order increments are now applied from the specified minimum (e.g. min 3, then increments of 2 → 3, 5, 7…), and a zero-volume bed does not trigger an artificial supplier minimum purchase.
- Display assertions were aligned to intentional output formatting (e.g. `10 ft³`, `USD 46`, `48 sq ft`); the calculation engine's full-precision values are retained before output rounding.
- Home page static fallback now matches the newest six central-catalog tools and shows Mulch and Spreader as the newest cards. The Home & Construction static count is synchronized to 9 tools.

### Release and review status
- Status: **Preview implementation — Completed, Automated Verification — Completed, User Visual Review — Pending.**
- No changes were deployed to production. The Cloudflare production deploy job was explicitly skipped because this is a pull request preview.
- Do not merge or deploy until the user has reviewed the preview and explicitly approved production release. Google indexing, ranking, page-one placement, traffic and revenue are not yet measured and are not guaranteed.
- Next: give the user the isolated preview link for visual/functional review. Fix any review findings on the feature branch; only then request explicit production approval.


## 2026-11-16 — Mulch Calculator final technical release-gate checkpoint

### Current state
- Latest reviewed code commit before this documentation checkpoint: `2ca807d1470bb27342560093b36a471dae0de519`.
- PR #92 remains open on `feat/mulch-project-planner-preview-2026-11-16`; it is not merged. Production deployment remains explicitly skipped.
- User has confirmed the preview looks visually acceptable. This is visual feedback only, not authorization to merge or deploy.

### Independent code review and hardening
- Reviewed the shared calculation engine and page adapter beyond the existing automated assertions: shape geometry, ring subtraction, metric/imperial conversion, top-up depth, zero-volume cases, package-label volume, supplier minimum/increments, full quote totals, tax assumption, currency comparability and reverse coverage.
- Reviewed dynamic HTML rendering. A user-entered supplier currency code was inserted into result HTML without escaping. Fixed the display helper to HTML-escape that value before rendering; supplier names, product names and area names were already escaped.
- Added a browser regression case that enters an HTML-like currency value and verifies it appears as literal text, not as a generated HTML element.
- The new regression passed in the hosted preview suite. No project measurements or supplier prices are persisted or submitted by the Mulch page's calculation/export logic; calculations execute in the browser.

### Latest verified test evidence
- **Foundation Check run `43782552020`: success, 46/46 steps, zero failures.**
- **Cloudflare PR Preview run `43782551989`: success.** Configuration validation passed; isolated preview creation, HTTP smoke checks and hosted browser suites passed. Preview job: 16/16 steps. Production deploy and preview cleanup jobs were skipped.
- **Mulch Calculator browser suite: 12 passed, 0 failed**, including the new user-entered currency HTML-escaping regression.
- **Time Calculator hosted browser regression: 14 passed, 0 failed.**
- **Spreader Calibration hosted browser regression: 11 passed, 0 failed.**
- Foundation run includes the wider existing regression suite and validators; all 46 steps passed.

### Live preview and SEO/internal discovery verification
- Latest isolated Worker preview: `https://pr-92-utility-platform.saqibali49005.workers.dev/mulch-calculator/`.
- Live desktop and mobile preview fetches returned HTTP 200. Page title, meta description, canonical URL, `index,follow`, Open Graph/Twitter metadata and English language were present. The canonical points to `https://zemtools.com/mulch-calculator/`.
- Hosted browser tests verified WebApplication and BreadcrumbList JSON-LD parse successfully; homepage, Home & Construction category, All Tools directory, central catalog, directory schema, breadcrumb/navigation and sitemap references are synchronized. Mobile browser test confirmed no horizontal page overflow.
- The live preview's engine JavaScript asset also returned HTTP 200.
- A separate “Related Tools” section is intentionally omitted. Existing tools in the broad construction category do not currently provide a genuine next step in the mulch-estimation workflow. Keep the master-plan rule: add a related link only when a future tool creates a real workflow relationship; do not add filler links.
- The preview host currently serves the repository's shared `robots.txt` policy (`Allow: /`) while its page canonical points to the production domain. This is a preview-host behavior, not a production release check; if preview URLs are retained or broadly distributed long-term, consider a host-specific noindex/access guard.

### Remaining release conditions
- The code-level and hosted-preview gates above are passed. No Google Search Console crawl/indexing result, rankings, traffic or revenue can be verified before/after release without live production evidence; none is guaranteed.
- The next production step remains blocked until the user separately gives explicit live/merge approval. Do not merge or deploy from this checkpoint alone.
- After any further code change, rerun Foundation Check and the hosted Cloudflare preview suite against the final PR head, then confirm the final preview URL and PR state before requesting deployment approval.


## 2026-11-16 — Mulch Calculator production release completed

### Release record
- User explicitly approved the live release in chat on 2026-11-16.
- PR #92 was squash-merged into `main`: https://github.com/saqibali49005-ship-it/utility-platform/pull/92
- Merge commit: `7117d51990121d7de792e55d53d72293afc3a722`.
- Cloudflare Production Deploy run `43784014883` completed successfully. Deployment job passed **8/8 steps**; Cloudflare Worker version: `7746ba8c-3d10-48c7-b50d-1cd92e3e79ac`.
- Production deploy log confirms the static assets upload and Worker deployment succeeded. The automated live redirect/canonical/robots/sitemap smoke script also passed.
- No production deployment failure is currently outstanding.

### Production URL and live checks
- **Live tool:** https://zemtools.com/mulch-calculator/
- The exact canonical production route returned **HTTP 200** on repeat live fetches after deployment; page title, description, canonical URL, `index,follow` and page content were present.
- Shared calculation engine asset `/mulch-calculator-engine.js` returned **HTTP 200**.
- Production homepage, Home & Construction category and All Tools directory each returned **HTTP 200** and contained a direct link to the Mulch Calculator.
- Production sitemap returned **HTTP 200** and contains `https://zemtools.com/mulch-calculator/`.
- Production `robots.txt` returned **HTTP 200** and permits crawling (`Allow: /`).
- Previously passed final browser coverage remains: Mulch **12/12**, Spreader **11/11**, Time **14/14**, Foundation **46/46**, hosted preview job **16/16**.
- The feature's previously documented release hardening, SEO metadata, schema, internal discovery, formula tests, accessibility labels and mobile overflow checks remain part of the merged production implementation.

### Final status and boundaries
- Status: **LIVE in production.** This section supersedes the preceding preview-only / pending-approval checkpoints; those entries are retained as historical records of the work and release gate.
- No Google Search Console crawl/index result, ranking, traffic, conversion or revenue outcome is implied by deployment success. Measure these after Google and real users have had time to interact with the page, using the standing non-Pakistan analytics filter.
- Related Tools section remains intentionally omitted until a future tool creates a genuine next step in the mulch-estimation workflow.
- Do not repeat this technical audit absent a new bug, regression, meaningful change, or new evidence. Continue from the current released state.


## 2026-11-16 — Privacy-safe search analytics and public issue reporting (preview work)

### Problem and decision
- Existing homepage, header and directory searches did not send a GA4 recommended `search` event. This prevented a useful view of the problems and tools visitors were trying to find.
- Existing `tool_calculate` / `tool_generate` events are retained as action-intent signals; they do not prove a valid result was produced.
- The Report a Problem flow previously collected non-empty input/select values and placed them into a public GitHub issue draft, and used the full page URL. Both could expose user-entered values or query-string content.

### Changes prepared on the isolated feature branch
- Added GA4 `search` events for homepage, shared-header and directory form submissions, plus selected search suggestions. Added `search_no_results` only when the tool catalog confirms zero matches.
- Search event parameters contain the search surface and, when safe, a normalized short `search_term`. Queries containing digits, email markers, URL/markup patterns, more than six words or over 80 characters are omitted from the search-term parameter while the aggregate search event remains countable. This is a conservative heuristic, not a guarantee that every possible personal identifier can be detected.
- Added `tool_validation_error` for native browser constraint-validation failures on calculator forms that contain a recognized calculate action. No calculator field values are sent.
- Preserved existing tool-click events. **Successful calculation events are not claimed or added in this phase**: the 22 existing tools use differing output and validation patterns, and treating a generic DOM change or button click as success would produce misleading data. A per-tool result contract is a separate follow-up after the output/error states are mapped safely.
- Changed Report a Problem drafts to exclude all calculator inputs, select values and textarea content by default. Only the page origin/path is included; query strings and URL fragments are omitted. Users are told to manually add only non-sensitive example values after reviewing the public draft.
- No header/footer design or calculator behavior was intentionally changed. **At this preview checkpoint**, no production files had been deployed or merged.

### Verification results — isolated preview only
- Latest tested PR head before this documentation update: `e52e0e430ad9a60b3441b36cb89a6f5de0e6badf`.
- Foundation Check run `43787515645`: **success**, all 46 reported steps completed with no failures. The Report a Problem privacy regression, sitewide responsive/navigation checks, homepage search UI, mobile tap-highlight, GA4 search/privacy/validation regression, SEO/internal-link checks and remaining existing calculator/tool suites passed.
- Cloudflare PR Preview run `43787515633`: **success**. Preview creation, configuration validation and hosted browser suites passed. Duplicate Line Remover passed; Time Calculator **14/14**; Spreader Calibration **11/11**; Mulch Calculator **12/12**.
- Isolated Worker preview: https://pr-93-utility-platform.saqibali49005.workers.dev
- The workflow's production deploy job was **skipped** for the pull-request event. No merge or production deployment occurred.
- Status at the preview checkpoint: **Completed — Verified in the isolated PR preview and automated test environment.** The user’s production approval and release were recorded later in the release entry below.
- Scope limitation: this phase records search intent and native browser validation errors, but it deliberately does not claim a successful-result event for all 22 tools. Mapping reliable per-tool success states remains separate work. The search-term privacy filter is conservative, not a guarantee against every possible personal identifier. Production GA4 collection still needs real-world observation after an explicitly approved release.
- Release gate at the preview checkpoint: do not merge or deploy until the user explicitly approves the specific release. The user subsequently gave that approval; see the production release entry below.


## 2026-11-16 — Privacy-safe analytics and problem-report privacy released to production

### Approval and release
- User explicitly instructed: **“Live kr do”** on 2026-11-16 after the changes had passed isolated preview and QA.
- PR #93, https://github.com/saqibali49005-ship-it/utility-platform/pull/93, was marked ready and squash-merged.
- Merge commit on `main`: `a3d9cb97b8192b9676e0829186db550a49d583c7`.
- Cloudflare Production Deploy workflow run `43788487124`: **success**. Static asset deployment and Worker deployment both succeeded.
- Production Worker version: `10daa18d-cfa3-43b9-96ad-b1d66a557fb2`.
- Live Redirect Smoke Test run `43788487202`: **success**.

### Live production verification
- Apex HTTP to HTTPS redirect: **301** to `https://zemtools.com/`.
- WWW to apex redirect: **301** to `https://zemtools.com/`.
- Legacy HTML path to clean URL: **301**, with query parameters preserved.
- Canonical Pilot Hole Calculator: **HTTP 200**.
- Production `robots.txt`: **HTTP 200**.
- Production `sitemap.xml`: **HTTP 200**.
- Production deploy and endpoint smoke checks completed successfully. This verifies the deployment and the tested live routes; it does not by itself prove that real users have generated GA4 search events.

### Released scope
- Homepage, shared header and All Tools directory search now send GA4 `search` intent events; confirmed zero-result searches send `search_no_results`.
- Search-term data is sent only when it passes conservative safety filters; aggregate search events can still be counted when the raw term is omitted. These heuristics reduce risk but cannot guarantee detection of every possible identifier.
- Native browser constraint-validation failures on recognized calculator forms send `tool_validation_error`, without sending input values.
- Existing `tool_calculate` / `tool_generate` click-intent events remain unchanged. No claim is made that these clicks equal successful calculations. Per-tool successful-result tracking remains a separate follow-up requiring reliable result-state mapping.
- Public Report a Problem drafts now exclude calculator input values, selected options, textarea content, URL query parameters and URL fragments by default.
- No redesign of the shared header/footer and no calculator formula changes were included.

### Final status and follow-up
- Status: **LIVE in production — deployment and live smoke verification passed**.
- The same release candidate had passed Foundation Check and Cloudflare PR preview before merge, including the new GA4 search/privacy/validation tests and the public issue privacy regression.
- Observe GA4 after real usage begins, maintaining the standing Pakistan exclusion in reports. Do not infer visits, rankings, revenue or successful calculator outcomes from deployment success alone.
- Successful calculation-result events across all tools remain unimplemented; only search intent and native constraint-validation errors were added in this release.

### Master-plan completion and anti-repetition register
- **Completed — do not repeat:** GA4 search-intent tracking for homepage, shared header and All Tools directory; zero-result search tracking; privacy-filtered search terms; native calculator validation-error tracking; and privacy-safe public Report a Problem drafts. These items are implemented, merged in PR #93 and live in production.
- **Completed verification:** production Worker deployment run `43788487124` succeeded; post-deploy Live Redirect Smoke Test `43788487202` succeeded; main-branch Foundation Check `43788487200` completed successfully. The isolated preview/browser regressions passed before release.
- **Anti-repetition rule:** do not re-implement, re-audit or re-open these same changes as routine work. Revisit only for a reproducible bug/regression, a specific user-reported problem, or new evidence that demonstrates a material gap.
- **Observation only:** allow real usage to accumulate, then review GA4 events with Pakistan excluded. Deployment success is not evidence of traffic, rankings, revenue or successful calculations.
- **Known separate gap — not included in this completed release:** reliable successful-result events for each calculator have not been implemented. Do not describe existing `tool_calculate` / `tool_generate` clicks as successful calculations. Consider result tracking only as a separately scoped task after each tool's true success/error state can be mapped safely.

---

## 2026-11-16 — Approved strategy: controlled expansion toward 100 useful tools

### User decision and business direction
- The user approved adding a long-term target of **100 genuinely useful tools** to the ZemTools master plan on 2026-11-16.
- The purpose is to serve a wider range of real user needs and create more qualified search opportunities—not to inflate the sitemap or publish pages for their own sake.
- **100 is a strategic target, not a deadline, minimum release quota, or permission to lower quality.** If a proposed tool is weak, duplicative, unsafe, or not genuinely useful, reject it even when the total is below 100.
- This decision refines the previous “one proven category before expansion” principle into **cluster-led expansion**: begin with validated areas of demand, then expand to adjacent or additional categories only when each new opportunity independently meets the acceptance bar.

### Verified starting baseline
- The repository `main` branch `sitemap.xml` was checked on 2026-11-16. It contains **33 URLs total**, including the homepage, directory/category pages and static information/policy pages.
- The current working baseline is **approximately 22 actual tool pages**; directory, category, homepage, guide/support and legal/information URLs must not be counted as tools. Recount the actual tool inventory from the current repository/catalog before every expansion batch; the sitemap URL total alone is not a tool count.
- Existing tools remain in **observation mode**. Do not modify, re-optimize or re-audit them just because the expansion target has been approved. Reopen an existing tool only under the new-evidence rules in Section 10 (or on a specific user request).
- Expansion research and new-tool development may proceed in parallel with observation of the existing tools. Waiting for old tools' data does not require freezing all new opportunity research.

### Batch workflow
1. Research a shortlist of roughly **5–10 candidate tools** using real user problems, search demand, competitor/search-result review, relevant community questions where useful, and the current ZemTools inventory.
2. Screen the shortlist for distinct search intent, demand evidence, direct usefulness, competition/feasibility, differentiation, formula or logic reliability, privacy/policy risk, implementation effort and ongoing maintenance cost.
3. Choose only the strongest **3–5 tools** for a batch. The selected count may be lower—or zero—when the evidence is weak.
4. Build each selected tool in an isolated feature branch/preview, with independent formula/logic tests, edge cases, mobile/accessibility checks, SEO metadata/schema checks, and verified internal discovery/sitemap updates as applicable.
5. Share the preview and obtain the user's explicit approval before production merge/deployment. Verify the live release, then update this master log with exact evidence.
6. Start the next batch from the updated inventory and lessons from the previous batch. Do not rerun completed candidate research or rebuild an existing tool without new evidence.

### Mandatory acceptance bar for every new tool
A candidate must satisfy all of the following before it is approved for development:
- **Real demand:** a clearly described user problem and credible demand evidence; do not invent search volume or treat a keyword idea as proof.
- **Distinct purpose:** not a duplicate, near-duplicate, thin variation, or cannibalizing page. Compare against every current tool and the planned backlog.
- **Useful output:** performs a real calculation, conversion, generation, validation or workflow—not merely a text page with a keyword-focused title.
- **Correctness:** documented assumptions, reliable formula/logic, unit handling, sensible rounding, input validation and tested edge cases. Any domain-specific formula must be checked against credible references.
- **User experience:** understandable inputs/results, helpful explanations/examples where needed, mobile usability, keyboard/accessibility basics, and no misleading controls or unsupported claims.
- **Search readiness:** unique intent-matched title/description/content, accurate canonical/schema where applicable, crawlable route, sitemap inclusion and relevant internal links. Related Tools links must still obey the strict same-task/next-step rule in Section 2.
- **Privacy and policy:** no unnecessary collection or exposure of personal data, no deceptive content, and no Google policy or safety issue.
- **Business viability:** implementation and maintenance effort are proportionate to expected user value and opportunity. Reject candidates that add complexity without a credible benefit.

### Measurement and guardrails
- Track each batch by tool-level index coverage and, when enough data accumulates, non-Pakistan GSC impressions, clicks, queries, CTR and position; use non-Pakistan GA4 engagement/organic landing data under the standing country filter.
- Where reliable result-state instrumentation exists, measure successful task completion; never treat button clicks or intent events as proof that a tool worked.
- Interpret small samples cautiously. Indexing or publishing is not proof of ranking, traffic, revenue, or product-market fit. Do not promise a ranking, traffic or income outcome.
- Preserve all production-safety, anti-repetition, privacy, quality-over-quantity and user-approval rules in this log. No direct production edits.
- **Current status: Strategy approved and recorded. No new tool has been selected or implemented by this decision alone.** The next expansion batch requires a separate evidence-backed shortlist and documented selection.

---

## 2026-11-16 — AdSense readiness review (repository-level; approval not guaranteed)

### Scope and evidence reviewed
- Reviewed the current `main` branch AdSense-related files and site structure without changing production code or AdSense configuration.
- The central `tools-data.js` catalog contains **22 actual tool entries**.
- Retrieved all 22 corresponding tool-page `index.html` files. All 22 had a page title, meta description and canonical URL; none declared `noindex`. Their visible HTML text ranged from approximately **2,940 to 12,135 characters** and included actual tool interfaces plus varying amounts of task-specific explanation, method/guidance, examples and/or FAQs. This character count is a rough source inspection only—not a Google quality score and not proof of approval.
- The homepage contains a real product description, categories, search and featured tools; the All Tools directory contains a searchable catalog and original introductory text.
- Populated About, Contact, Privacy Policy and Terms pages are present and internally linked in the site's footer.
- Current `ads.txt` repository content is exactly `google.com, pub-5440482047619484, DIRECT, f08c47fec0942fa0`, matching the publisher ID recorded for ZemTools.
- Current `robots.txt` allows all user agents and points to the production sitemap; no AdSense-specific crawler disallow is present in the repository file.
- The Privacy Policy (last updated 2026-11-15 in its page text) describes GA4, the AdSense tag, advertising cookies/partners, the current recorded state that Auto ads are off and no ad units are configured, and the intended certified CMP requirement before personalized ads are served in the EEA, UK and Switzerland.
- The homepage contains the AdSense tag and the shared `tools-data.js` adds the same publisher tag on pages that load that shared catalog. This is code presence only; it does not prove that ads are being served or that Auto ads/account settings are enabled.

### Assessment
- **No obvious repository-level fatal blocker was found** in the items reviewed: core tool pages are not empty placeholders, support/policy pages exist, metadata/canonicals are present, the publisher declaration is correctly formatted in source, and the repository's robots policy does not block the AdSense crawler.
- **Main approval uncertainty / quality risk:** ZemTools is primarily an interactive utility platform. Google says AdSense-ready pages should have unique, relevant content and clear navigation, and publisher policy prohibits serving ads on screens without publisher content or with low-value content. Although all 22 tools have real functionality and supporting explanation, Google alone decides whether the site's overall inventory has sufficient publisher-content value. Do not add generic/keyword-filler text just to increase length.
- When ads are eventually enabled, do not place/display them on empty, error, navigation-only, alert, or other low/no-content screens, and ensure placements cannot overlap calculator inputs or interfere with tool use.
- A Google-certified CMP integrated with IAB TCF is required for personalized ads to users in the EEA, UK and Switzerland. The policy wording states the intended approach, but the actual AdSense Privacy & messaging/CMP account configuration and behavior were **not** verified; treat this as a launch-time compliance check, not as a confirmed completed setup.
- The code audit cannot access the user's AdSense account, site-review status, Policy Center, crawler report or ads.txt status. The live domain could not be fetched from this audit environment, so HTTP 200 delivery of the deployed `ads.txt`/robots/pages and Google's actual crawl/authorization are **not independently confirmed** here.

### Next action / anti-repetition
- **No code or production change is recommended solely from this review.** Keep the existing AdSense script, `ads.txt` and Privacy Policy unchanged unless the AdSense dashboard or a reproducible live test shows a specific mismatch.
- In AdSense, check the site's review status and ads.txt status. Do not remove and re-add/resubmit the site merely to restart the review; first act on an explicit dashboard issue. Record the exact status if the user supplies a screenshot.
- Before enabling ads after approval, verify account settings, test the certified CMP/privacy message for relevant regions, and exclude no-content or navigation-only screens from ad placements.
- **Status: Repository audit completed; AdSense account/crawler review remains unverified; no approval prediction or guarantee.**


## 2026-11-16 — New-tool opportunity screening: Insulation Project Planner (conditional; research only)

### User direction
- User requested a genuinely new tool opportunity and specifically asked that changed/new competitor activity be considered.
- Re-read the current catalog and this project log first. The 22 existing tools and all recent observation freezes were treated as exclusions; no recently shipped or previously rejected tool idea was recycled.
- This review is research-only. No tool, page, feature, category, catalog entry, sitemap URL, branch, PR, preview or production deployment was created.

### Best candidate to investigate further
- **Proposed tool:** Insulation Project Planner (a single canonical Insulation Calculator page), within the existing Home & Construction category.
- **External demand indicator:** a US Google Ads-derived keyword dataset (last update 2026-05-17) reports about 5,400 monthly searches for “insulation calculator”, with about 1,900 for “blown in insulation calculator”, 1,600 for “attic insulation calculator”, and 590 for “wall insulation calculator”. CPC is reported at $3.14 for the head term; the related terms show CPC around $4.20–$4.88. The dataset's ad competition value (0.09) is an advertiser-competition measure, **not organic SEO keyword difficulty**. Related phrases have overlapping SERPs and must not be summed as independent demand. These are third-party US estimates, not ZemTools traffic or proof of ranking potential.
- **First-party check:** connected GSC Web query/page report for 2026-10-17 to 2026-11-13, with Pakistan excluded, returned 0 rows for queries containing “insulation”. This means ZemTools currently has no observed first-party insulation query signal in this window; it does not prove the market has no demand.
- **Recent / current competitor activity:**
  - Lowe's has a blown-in calculator that takes area and desired R-value and returns depth and insulation weight.
  - MesuPro's blown-in attic calculator was updated 2026-11-12 and includes manufacturer/product coverage charts, existing-vs-target R-value, multiple attic areas, bag quantities, minimum thickness and ventilation-area inputs.
  - Cinderblock provides a wider insulation estimator for batts, rolls and blown-in products, multiple areas/exclusions and user-entered label or manufacturer-chart coverage.
  - HomeEquityMath combines a product-specific blown-in calculation with product price and store-shopping information.
  - BuildersCalcs publishes manufacturer coverage tables and distinguishes bag count from minimum installed thickness.
- The competitor landscape is active and already competitive. A generic area ÷ coverage calculator would not be worth building.

### Required ZemTools differentiation before approval
The only defensible build direction to test is a **project-level product and cost comparison**, not another basic bag counter:
1. Support separate non-overlapping project zones/surfaces (at minimum attic, wall and ceiling) and calculate each from its chosen insulation type and exact product label/chart.
2. Compare more than one user-selected product/offer on the same project using each product's own package coverage, target R-value chart row, pack size, price and any explicit delivery/tax inputs. Do not invent density, coverage, R-value or price.
3. For blown-in insulation, keep manufacturer bag-count and minimum-installed-thickness checks separate; do not infer achieved R-value from bag quantity alone. Existing R-value is user-supplied or supported by a verified product chart, never guessed from an unknown insulation type.
4. Provide a transparent per-zone material list, packaged quantity, leftover and total quote comparison. Run all measurements and prices in-browser; do not send them to analytics.
5. Do not choose a recommended R-value or claim code compliance. The user must select the target or provide a verified source; region-specific code, air sealing, ventilation and installation are separate checks. DOE guidance highlights the importance of existing insulation, climate-zone context, uniform coverage and ventilation; product charts require their own bag and thickness criteria.

### Alternatives screened and not promoted
- **Tile Calculator / Tile Layout Planner:** third-party US estimate shows about 11,000 monthly searches and an estimated KD of 5 for the broad “tile calculator” term, but the query is ambiguous and current/new tools already include cut diagrams, tile layout and even integrated 2D/3D planning. A basic tile counter is not differentiated.
- **Drywall Calculator / Sheet Planner:** third-party US report indicates about 13,000 monthly searches and KD around 41, but the new competitor set already includes board-by-board layout, opening placement, offcut reuse and material lists. A basic estimator would duplicate the field.
- **Landscape Fabric Calculator:** several recent direct tools were found (single-bed, roll-count, overlap and staple estimators); exact reliable Google search-volume/KD evidence was not established. Watchlist only.
- **Caulk / sealant calculators:** multiple fresh direct tools already calculate joint volume, cartridge counts and waste; no material gap established.
- **Epoxy floor calculator:** several recent direct tools already cover label coverage, kit counts, coats, solids, film thickness, flakes and cost; also too close to the existing generic Paint Calculator for a standalone page without a distinct intent case.

### Decision and next step
- **Status: Conditional research candidate — not approved for build.** Insulation is the strongest current candidate based on external query demand and a possible combined-product/cost-comparison angle, but competitors already cover much of the base workflow.
- Before authorizing a preview build, create a feature-by-feature matrix against MesuPro, Cinderblock, Lowe's and HomeEquityMath and confirm at least two durable advantages that those tools do not already provide. If the comparison shows no meaningful gap, reject the candidate rather than publish a clone.
- No paid OpenSEO credits were used. No OpenSEO SEO-difficulty score or paid SERP report was purchased. No ranking, traffic, click or revenue forecast is made.
- Current existing tools remain in their recorded observation periods. Production release still requires the user's separate explicit approval after preview and QA.

### Public research references
- Keyword estimate: https://www.seodata.dev/keyword/insulation-calculator
- Lowe's: https://www.lowes.com/n/calculators/blown-in-insulation-calculator
- MesuPro: https://www.mesupro.com/tools/insulation-calculator
- Cinderblock: https://cinderblock.com/calculators/insulation-calculator/
- HomeEquityMath: https://homeequitymath.com/blown-in-insulation-calculator
- BuildersCalcs: https://builderscalcs.com/calculators/insulation-calculator/
- DOE, Home Insulation guide: https://www.energy.gov/sites/default/files/2021-11/ES-HomeInsulation_081721E-a.pdf
- Owens Corning AttiCat manufacturer coverage: https://www.owenscorning.com/en-us/insulation/products/atticat



## 2026-11-16 — Insulation candidate competitive recheck: rejected (no defensible product gap)

### What changed since the initial shortlist
- Continued the requested feature-by-feature competitor validation before any preview authorization.
- New/updated SERP evidence materially changes the decision: MesuPro's free insulation calculator was updated **2026-11-12** and now clearly documents multiple attic areas, product-specific manufacturer charts, existing-to-target R-value addition, bag count plus minimum thickness, editable coverage, and ventilation-area calculations. Its contractor insulation survey also covers attic, exterior/foundation walls, rim joists, air sealing, hazards and ventilation.
- Metandum's current insulation category presents a focused suite of five separate calculators: **Insulation Bay Batt Cut Order**, **Separate Insulation Layer Pack**, **Pipe Insulation Wrap Roll Cut**, **Insulation Fill Bags from Installed Density**, and **Spray Foam Kit Yield**. This directly removes several of the workflow gaps that were tentatively considered for ZemTools.
- Cinderblock's calculator already supports batts, rolls and blown-in; wall/ceiling/attic applications; multiple areas and exclusions; label-based package coverage or piece dimensions; and product/chart-specific blown-in estimates. Its separate Build plan provides job costing, so basic job costing is not a durable advantage for a new standalone calculator.
- HomeEquityMath already pairs product-specific insulation package estimates with nearby store shopping/product prices, and separately offers installed-cost estimates for multiple insulation types and old-insulation removal.
- BuildersCalcs publishes detailed manufacturer coverage and thickness/bag-count tables for multiple blown-in products, with explicit separation of bag count and minimum thickness.
- A further current competitor, MegaCalcOnline, advertises batt/roll, blown-in and spray-foam quantity/cost views with side-by-side method comparison. Therefore a single interface combining these three broad insulation methods or a basic cost comparison is also not unique.

### Feature comparison and product gap test
| Capability | Current competitor coverage | ZemTools durable advantage? |
|---|---|---|
| Multiple zones / areas | MesuPro, Cinderblock and others | No |
| Batt / roll / blown-in methods | Cinderblock, MegaCalcOnline | No |
| Manufacturer chart and minimum-thickness checks | MesuPro, BuildersCalcs, Cinderblock | No |
| R-value / existing-to-target planning | MesuPro, HomeEquityMath and others | No |
| Batt cut-order / offcut handling | Metandum Bay Batt Cut Order; other batt tools | No proven gap |
| Pipe-wrap roll cuts, separate layers, spray-foam kit yield | Metandum specialist tools | No longer a clean workflow gap |
| Product costs / local shopping | HomeEquityMath; Cinderblock job-costing ecosystem; MegaCalcOnline comparison view | No |
| One project combining all methods and quotes | Some room may exist in implementation details, but no durable user advantage has been proven against the active suite | Not enough to qualify |

### Revised decision
- **Rejected — do not build the Insulation Project Planner as a new ZemTools page.**
- The original candidate had an external-demand signal, but first-party ZemTools GSC had no insulation query rows in the checked window (2026-10-17 to 2026-11-13, Pakistan excluded). More importantly, the updated competitive landscape now covers the plausible differentiators, including the recent multi-tool Metandum suite and MesuPro update.
- This is not a claim that insulation has no search demand. It is a product decision: a clone or broad aggregation of existing features would not meet ZemTools' differentiation bar or Google people-first quality standard.
- Do not repackage the same concept under a new URL or split it into thin attic/wall/pipe/spray-foam pages absent a materially new user problem and evidence.
- No code, page, category, branch, PR, preview, sitemap or production change was created. All existing tools remain under their logged observation rules.
- Next search should start with a fresh candidate rather than implement the rejected insulation concept. The existing weekly Pass-Only Tool Hunt remains the recurring discovery mechanism. No paid OpenSEO credits were used in this comparison.

### Current comparison sources
- MesuPro insulation calculator (updated 2026-11-12): https://www.mesupro.com/tools/insulation-calculator
- MesuPro contractor insulation survey: https://www.mesupro.com/trades/insulation
- Metandum insulation calculator suite: https://metandum.com/insulation/
- Cinderblock insulation calculator: https://cinderblock.com/calculators/insulation-calculator/
- HomeEquityMath batt insulation calculator: https://homeequitymath.com/insulation-calculator
- HomeEquityMath blown-in calculator: https://homeequitymath.com/blown-in-insulation-calculator
- HomeEquityMath installed cost calculator: https://homeequitymath.com/insulation-cost-calculator
- BuildersCalcs insulation calculator: https://builderscalcs.com/calculators/insulation-calculator/
- MegaCalcOnline insulation calculator: https://www.megacalconline.com/building/insulation-calculator.html

## 2026-11-16 — Post-release growth and analytics-quality checkpoint

### Scope and filters
- Reviewed the latest project handover and the connected ZemTools Google Search Console property (`sc-domain:zemtools.com`) and GA4 property (`Zemtools Website`).
- Applied the standing **exclude Pakistan** filter to all GSC and GA4 figures below.
- The available reporting windows are not identical: GSC comparisons use two consecutive 15-day windows; GA4 data currently starts on 2026-11-11. These are early directional signals, not a mature growth study.

### Search visibility — verified positive movement, clicks not yet growing
- GSC, 2026-11-01 to 2026-11-15: **1,155 impressions and 2 clicks**.
- GSC, 2026-10-17 to 2026-10-31: **119 impressions and 2 clicks**.
- Impressions increased by about **9.7×** (approximately +871%) across equal-length windows. Clicks stayed flat at 2. The simple aggregate CTR implied by these totals fell from approximately 1.68% to 0.17%.
- Directional page report highlights in the current period: Wire Size Calculator 503 impressions (reported weighted average position about 73.8); Time Calculator 179 (about 41.5); Calculator 51 (about 53.8); Conduit Fill Calculator 30 (about 75.3).
- Important connector caveat: the current dimensioned page/query report returned 778 / 774 impressions respectively, below the 1,155 aggregate metric report. Treat the page/query breakdown as partial directional evidence, not a full reconciliation of the aggregate total. Do not claim clicks or ranking improvements for pages whose rows show zero clicks.

### GA4 — preview-host contamination confirmed
- GA4 reporting for 2026-11-11 to 2026-11-15 (Pakistan excluded) showed about 289 active users/sessions and 295 page views in the aggregate view, with only 8 engaged sessions. A separate hostname breakdown counted 290 sessions; this one-session discrepancy is retained as a connector/reporting caveat.
- Hostname breakdown: **130 sessions on the production hostname `zemtools.com` and 160 sessions on `*.pages.dev` preview/test/live-preview hostnames**. Thus a substantial share of the apparent GA4 activity is not production-site audience activity and must not be reported as business growth.
- The production-host filtered view showed 129 active users, 130 sessions, 132 page views and 4 engaged sessions in the same window. A separate production-host + non-Pakistan + Organic Search filter returned **1 Google organic session**. The period is too short and the traffic quality too weak to claim meaningful real-user growth.
- The 2026-11-11 to 2026-11-15 window predates the 2026-11-16 production release of the new privacy-safe search tracking; it cannot measure the effect of the new `search` / `search_no_results` events. No matching production-host search-event row was returned for 2026-11-16 at the time of this check; this single partial-day result does not establish a tracking failure.

### Product / release growth
- The Mulch Calculator was released to production on 2026-11-16 (see the release record above), taking the documented baseline from 22 actual tools to **at least 23 live tools**. The GSC comparison ends on 2026-11-15, so it provides no post-release search visibility evidence for Mulch yet.
- The privacy-safe GA4 search-intent and problem-report changes were also released on 2026-11-16 (see PR #93 release record). These are verified product/measurement improvements, not proof of user growth.

### Decision and next handover
- **Conclusion: search visibility has grown materially; organic clicks and qualified production traffic have not yet demonstrated corresponding growth.** Do not describe the 289/290 GA4 aggregate as 289/290 genuine production visitors.
- New evidence justifies one focused analytics-quality task: inspect the current GA4 injection points and prepare an isolated change so `*.pages.dev` preview/test hosts do not send production GA4 traffic, while `https://zemtools.com` continues to collect correctly. Verify both allowed production collection and blocked preview collection in the hosted preview; do not change production until the user explicitly approves.
- Until that measurement fix is verified, report GA4 results with a production-host filter and Pakistan excluded. Keep existing published tools in observation mode; do not repeat generic optimization of existing pages.
- Observe the newly released Mulch Calculator separately after Google has had time to crawl/index it. No ranking, traffic, AdSense approval or revenue outcome is guaranteed.
- **Status: Analytics snapshot reviewed and recorded; preview-host analytics cleanup is proposed / not implemented. No site code or production configuration was changed in this checkpoint.**


## 2026-11-16 — GA4 preview-host bypass cleanup (PR #95)

### Fresh analytics evidence and root-cause boundary
- GA4 reporting window 2026-11-11 to 2026-11-15, with Pakistan excluded, showed **130 sessions on `zemtools.com` and 160 sessions across `*.pages.dev` preview/test/live-preview hostnames**. The earlier aggregate figure of approximately 289 active users / 290 sessions must not be described as genuine production audience growth.
- Historical commit `ffd58c7811cc9fb214699d3f8ff1a88c46cc784c` added a production-host guard to the shared `master-ui.js` on **2026-11-14 13:45 UTC**. This means the GA4 reporting window straddles a period before and after that protection; older preview-host events may be historical data from before the guard was added.
- A source scan of current repository HTML/JS identified four remaining pages with their own direct, unguarded Google tag snippets: About, Privacy, Contact and Terms. These snippets bypassed the shared production-only loader. Other scanned site pages use the shared loader and did not contain a duplicate direct GA4 configuration.
- The hostname/page-path breakdown also contains preview-host page views for more than just those four paths. Therefore the four snippets are a **confirmed remaining bypass**, but the available historical data does **not** prove they caused all 160 preview sessions. Do not claim that PR #95 will erase historical events or that all preview contamination has been fully eliminated until a new post-release GA4 window is checked.

### Isolated fix prepared
- Branch: `fix/ga4-production-host-guard-2026-11-16`.
- PR #95: https://github.com/saqibali49005-ship-it/utility-platform/pull/95.
- Removed the direct Google tag + config blocks from:
  - `about/index.html`
  - `privacy/index.html`
  - `contact/index.html`
  - `terms/index.html`
- These pages now rely on the shared `master-ui.js` loader, which initializes GA4 only for `zemtools.com` and `www.zemtools.com`. The privacy-policy wording and each page's content/SEO metadata were left unchanged.
- Extended `tests/ga4-tool-tracking.browser.mjs` to check all four pages on the production host (GA4 initializes once) and on a `*.pages.dev` host (no GA4 initialization and no Google tag library request).

### Verification and release boundary
- Foundation Check run **43890013850**: **success**; all configured unit, browser, responsive, analytics, privacy and SEO regression steps completed with no failures. The expanded GA4 browser test completed successfully.
- Cloudflare PR Preview workflow run **43890013911**: **success**. The isolated preview job completed; the production deploy job was **skipped**.
- PR #95 is still **open and unmerged**. Preview URL: https://fix-ga4-production-host-guar.zemtools-review.pages.dev/ . Example review paths: `/about/`, `/privacy/`, `/contact/`, `/terms/`.
- **Production was not changed.** Merge/deployment still requires the user's separate, explicit approval after reviewing the PR/preview.

### Next measurement
- After an explicitly approved production merge/deploy, check GA4 with Pakistan excluded and compare fresh hostname activity. Historical `*.pages.dev` data will remain in the reporting period; evaluate only new post-release dates.
- If new preview-host events continue after the release, trace the remaining source before making any further analytics change. Keep the production-host filter on current business reporting until this is verified.
- Status: **Isolated implementation and automated verification completed; user review / production approval pending; post-release analytics confirmation pending.**


## 2026-11-16 — PR #95 production release completed

**This release record supersedes the earlier same-day PR #95 status lines above that said production approval was pending.**

- User explicitly approved production release in chat on 2026-11-16.
- PR #95 was squash-merged at **2026-11-16 15:20:40 UTC**. Merge commit / current main release SHA: `f586be4a70d4ecf4db6f40ba6c5f8025e6b0df25`.
- Cloudflare Production Deploy workflow run **43895321140** (run #334) completed with **success** at 2026-11-16 15:21:06 UTC. The `wrangler deploy` step succeeded and the post-deploy live redirect/canonical/robots/sitemap verification step succeeded.
- Live Redirect Smoke Test workflow run **43895321851** completed with **success**.
- GitHub Pages build/deployment run **43895319401** completed with **success**.
- Live production source verification was performed for:
  - `https://zemtools.com/about/`
  - `https://zemtools.com/privacy/`
  - `https://zemtools.com/contact/`
  - `https://zemtools.com/terms/`
- All four live pages show the shared `master-ui.js` loader, contain no direct inline `gtag('config', 'G-LX61P24FYK')` configuration, and load the Google tag library once through the shared loader on the production host. This confirms the deployed markup/runtime path uses the intended central analytics initialization rather than each page's old direct snippet.
- Pre-merge verification remains recorded above: PR Preview succeeded, and Foundation Check run **43891122495** passed, including the expanded GA4 browser regression tests for production vs `*.pages.dev` behavior.
- Post-merge Foundation Check run **43895320861** was still running when this release note was authored; monitor its terminal result separately. This does not change the already-successful Cloudflare production deployment.
- **Production release status: LIVE and deployment verified.** The four-page direct GA4 bypass cleanup is complete.
- **Remaining measurement task:** after sufficient new data accumulates, compare only post-release dates in GA4 with Pakistan excluded and review the `hostname` dimension. Historical `*.pages.dev` events remain in past reports and must not be interpreted as current production traffic. The historical 160 preview sessions were not all attributable to these four direct snippets.



## 2026-11-17 — Post-release click and analytics observation checkpoint

### Anti-repetition check
- Re-read the canonical main-branch project log before selecting work.
- **Time Calculator remains protected from re-optimization.** PR #89 recently released multi-duration functionality on 2026-11-16; the latest GSC query suggestions and impressions are not grounds to reopen it. This supersedes any informal suggestion to edit its title/content before checking the observation register.
- The other visible high-impression / near-ranking pages (Wire Size, Significant Figures, Conduit Fill, Business Hours and other recently updated tools) remain in their recorded observation freezes. No page-level edit is authorized by this checkpoint.

### Fresh Search Console data
- Connector: `sc-domain:zemtools.com`, Web search, Pakistan excluded.
- The latest query for 2026-11-14 through 2026-11-16 returned data **only for 2026-11-14**: 287 impressions and 0 clicks in the date/country/search-type aggregate. No rows were returned yet for 2026-11-15 or 2026-11-16.
- Therefore the newest data does not yet measure the 2026-11-16 releases (Mulch Calculator, Spreader Calibration Calculator, privacy-safe search tracking and GA4 host-guard cleanup). Do not infer their search effect from this window.
- This is a single-day result, not a comparable multi-day CTR baseline. Earlier dimensioned query/page pulls are partial and must not be used as a reconciled site total.

### Fresh GA4 host check
- Connector: GA4 property `Zemtools Website` (`563701545`), country filter excludes Pakistan.
- For 2026-11-16 through 2026-11-17, the returned data contained **3 sessions / 3 active users**, all on three `*.zemtools-review.pages.dev` preview hostnames. The rows showed only the root path or `/privacy/`, with standard `first_visit`, `page_view`, `session_start` and `user_engagement` events.
- The same date-range host report returned **no `zemtools.com` production-host row**. This does not prove that the production tracking code is broken or that there were zero real visitors: the date range is very small, GA4 reporting may lag, and the three preview-host sessions have not been independently identified as human or automated. Do not count them as production audience.
- Keep the reporting guardrail: production business reporting must use the production hostname and exclude Pakistan. Historical preview-host activity must not be interpreted as live audience growth.

### Decision
- **No existing page is reopened and no title/description/content changes are justified yet.** Current GSC rows end before the latest releases, and the pages with the strongest visible signals were just improved and remain under observation.
- Continue to collect a fuller post-release GSC window and production-host GA4 data before making any click-through or engagement decision. Revisit only if a reproducible tracking defect, a sustained query/page pattern, or other new material evidence appears.
- Next reporting should separate (1) ranking opportunity, (2) SERP click-through rate, (3) production visits and (4) actual tool completion. Do not treat impressions, event clicks or button clicks as successful user task completion.
- This checkpoint is documentation/measurement only. No website code, page metadata, sitemap, catalog, feature branch for product code, preview content or production deployment was changed.



## 2026-11-17 — Electrical Junction Box Fill Calculator revalidation: no-build

### Why this candidate was checked
- This was the outstanding unapproved lead in the earlier research notes: a distinct NEC 314.16 outlet/junction-box fill task, separate from the existing Conduit Fill Calculator.
- Re-read the current project log and current tool-observation rules before revalidation. No existing published page was reopened or edited.
- Research only. No calculator code, page, catalog entry, category link, sitemap URL, feature branch or preview was created.

### First-party ZemTools demand check
- Connected Search Console property: `sc-domain:zemtools.com`; Web search; Pakistan excluded.
- Checked 2026-10-17 to 2026-11-13 for query variants containing `junction box`, `box fill`, `outlet box` and `electrical box fill`.
- The query-to-page pull returned **0 rows** for these filters.
- This does not prove the wider market has no search demand; it means the available first-party ZemTools data provides no positive demand signal for this task in the checked period. Prior third-party keyword-volume estimates remain unverified and are not treated as confirmed traffic or demand.

### Fresh current SERP / direct-competitor recheck
- The current result set is more crowded and technically current than the earlier tentative lead suggested. Direct matching calculators or itemized tools include:
  - ElectricalToolbox — core NEC 314.16(B) calculation for conductors, internal clamps, support fittings, device yokes and grounds; box-volume lookup/marked volume; scope boundaries for 4 AWG and larger.
  - KVCalc — updated 2026-10-17; clearly defines scope, limits, code editions 2017/2020/2023, conductor range, marked-volume cases and unsupported conditions.
  - Wireman — updated 2026-11-05; every item gets its own line with rule-level guidance, marked ring/extension volume and 2023 rule references.
  - Electrician.wiki — supports editions 2017 through 2026, standard/marked box volumes, itemized calculation, remaining-conductor count, edition-specific grounding/terminal-block treatment and documented test examples.
  - Turn2Engineering — exposes edition choices 2020/2023/2026 and itemized conductors, yokes, grounding conductors, clamps/support fittings and terminal-block assemblies.
  - EEE Corp — presents a direct NEC 2026 box-fill calculator with conductor, ground, device-yoke and clamp/support-fittings inputs.
  - BuildWorkPro — itemized by NEC rule, supports 2017/2020/2023 and reports the smallest box that fits.
  - Castleport Test Prep and TradeTools — provide detailed examples, itemized math and explanations for edition differences and common counting errors.
- The current SERP therefore already contains both straightforward calculators and advanced/code-version-specific alternatives. Itemized allowances, marked box volume, yokes, clamp/ground calculations, a pass/fail result, worked examples and code-edition selection are not durable ZemTools differentiators by themselves.

### Accuracy and maintenance risk
- This task depends on the exact adopted NEC edition and local AHJ amendments, not simply the newest published edition. Adoption varies by state and can also be local; current code-adoption references show 2017/2020/2023 jurisdictions alongside 2026 adoptions and future effective dates.
- Current 2026-facing competitor pages explicitly handle more recent Article 314 details, including the terminal-block allowance and the wording around splicing connectors; some also distinguish the relevant table numbering by edition. An out-of-date or blended rule set could give a wrong result.
- NFPA's public committee response records that the proposed triple allowance for GFCI/smart devices was **not accepted**; the panel retained the general double allowance for devices. Do not accidentally implement that rejected proposal as a rule or claim it as a 2026 differentiator.
- A responsible ZemTools implementation would need independently verified rule profiles for each supported edition, defensible source/version notes, conductor-counting edge cases, terminal-block and grounding treatment, and a clear boundary between 314.16 boxes, 314.16(C) conduit bodies and 314.28 pull/junction box sizing for larger conductors. The current competitors already cover much of this scope.

### Decision
- **NO-BUILD — do not advance Electrical Junction Box Fill Calculator to implementation or present it as a qualified candidate.**
- Reasons: (1) no first-party ZemTools query/page signal in the checked window; (2) several fresh, direct competitors already cover the core and advanced workflows, including 2026-aware implementations; (3) no two durable user-facing advantages over those tools were established; and (4) standards/version maintenance and electrical-safety accuracy requirements are material.
- This is not a claim that the topic has no market demand or that a new tool could never compete. It is a decision that current evidence does not justify a ZemTools build.
- **Anti-repetition:** do not repackage this same task as a separate “outlet box fill,” “junction box capacity,” “box wire count” or synonym-targeted URL. Reconsider only if a materially new user task and new evidence appear.
- No existing tool was edited. No production change, PR for calculator code, preview, sitemap or catalog change was made.
- Next research cycle must begin with a fresh, non-recycled user task inside the existing category strategy and the approved 100-useful-tool quality bar.

### Public sources checked
- ElectricalToolbox: https://electricaltoolbox.com/box-fill-calculator/
- KVCalc (updated 2026-10-17): https://kvcalc.com/tools/box-fill-calculator/
- Wireman (updated 2026-11-05): https://wireman.app/box-fill/
- Electrician.wiki (2017–2026): https://electrician.wiki/calculators/box-fill/
- Turn2Engineering: https://turn2engineering.com/calculators/box-fill-calculator
- EEE Corp: https://www.eee-corp.com/boxfill
- BuildWorkPro: https://buildworkpro.com/tools/box-fill-calculator/
- Castleport Test Prep: https://castleporttestprep.com/box-fill-calculator/
- TradeTools: https://tradetools.dev/tools/box-fill/
- NFPA public committee report (proposal and committee disposition for 314.16(B)(4)): https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P08_FD_PIResponses.pdf
- ESFI NEC adoption map, effective June 2026: https://www.esfi.org/wp-content/uploads/2019/08/NEC-Adoption-06-2026.pdf
- Washington State adoption rule (2026 NEC effective date): https://lawfilesext.leg.wa.gov/Law/WSR/2025/23/25-23-069.htm


## 2026-11-17 — 22-tool keyword-to-page audit

- Re-read the current main-branch master log and audited all **22 actual calculator/tool pages** in the current sitemap. See the companion report: `docs/ZEMTOOLS_KEYWORD_PAGE_AUDIT_2026-11-17.md`.
- Read-only source review plus a 50-page OpenSEO crawl found all 22 tool pages with HTTP 200, `isIndexable=true`, exactly one H1, and a title and meta description. No missing-title, missing-description, missing-H1, canonical-conflict or noindex issue was reported for the tool pages.
- One category-page metadata note: Home & Construction's description measured 170 characters. Low priority; no page was changed.
- The crawler reported 17 broken internal links and 17 nested 404s from Time Calculator and Business Hours Calculator. Both source pages contain `<base href="/">` and relative navigation links, so the browser resolves them from the root while the crawler appears to resolve them from the current tool folder. Treat as likely crawler-resolution false positives; verify in a real browser before changing any link.
- Crawl cap: 50 pages; it stopped at its free-plan limit. All 22 tool pages were included, but 260 additional discovered URLs were not crawled. Lighthouse was not run.
- Search Console report: `sc-domain:zemtools.com`, Web, Pakistan excluded, final data **2026-10-17 to 2026-11-13**; 213 query/page rows. Only 7 of 22 tool pages surfaced query/page rows in this window. Wire Size had the highest tool-page visibility (343 impressions / 117 query rows, no clicks) and Time Calculator had 139 / 44 (no clicks). The primary `wire size calculator` query was at average position 55 with 22 impressions; `time calculator` was at position 37.6 with 42 impressions. Near-page-one examples such as `workday calculator` (position 5, one impression), `raceway fill calculator` (position 14, one impression), and `air compressor wire size calculator` (position 16, four impressions) are weak signals, not reliable opportunity estimates.
- Historic GSC signals retained from the earlier observation register: Fence Material terms around positions 4.6–7.8, Gravel Calculator variants around 5.3–10.5, and Duplicate Line Remover / Paint variants with small query samples. These remain protected from generic re-optimization after recent work.
- OpenSEO's requested keyword-volume/KD/CPC metric call was rejected because the organization did not have enough credits. No paid credits were spent; no volumes, KD, CPC, or ranking probabilities are claimed.
- The companion report maps a primary target and secondary intent cluster for each of the 22 tools, flags the strongest actual query signals, and records cannibalization boundaries (Time vs Business Hours; Wire Size vs Conduit Fill; text utility tools; Sod Staple Calculator vs spacing guide).
- **Decision: audit only; no tool, title, description, content, internal link, sitemap or production change was made.** All existing published tools remain under the established observation/no-repeat rules. Reopen only on a reproducible defect, sustained query evidence, clear intent mismatch, or material SERP change.
- Documentation-only PR #98: https://github.com/saqibali49005-ship-it/utility-platform/pull/98. Keep Foundation Check and Cloudflare PR Preview green before merge; the production deploy job must remain skipped.



## 2026-11-17 — User instruction: zero-paid operating policy

- User explicitly instructed that all future ZemTools work must use free methods only: **do not use or purchase any paid SEO credits, paid keyword metrics, paid SERP/API calls, subscriptions, plan upgrades, paid crawlers, or other paid services for this project.**
- This is stricter than earlier wording that allowed paid spend with explicit authorization. Treat the zero-paid instruction as superseding that earlier condition unless the user later changes it.
- Preferred evidence sources: connected Google Search Console and GA4 data already available at no additional charge, repository/source inspection, GitHub free workflows where within the existing plan, browser checks, public documentation and public SERP/web research that does not trigger paid APIs.
- Never retry a paid or credit-consuming endpoint merely because a request was declined for insufficient credits. No keyword volume, KD, CPC, ranking-probability or competitor metrics should be represented as verified unless they can be obtained without paid usage.
- If a task cannot be completed reliably with free sources, mark the relevant field **not verified / unavailable on free sources**, explain the limitation, and continue with the free parts. Do not purchase, upgrade, enable a trial, or ask an integration to incur charges.
- Existing production safety rules remain unchanged: inspect first, use branch/PR/preview, run available checks, do not deploy to production without explicit user approval.


## 2026-11-17 — Free Google index inspection for all 22 tools

- Used the connected Google Search Console URL Inspection API (free/no paid credits) on all 22 live calculator/tool URLs.
- **22/22 returned PASS / Submitted and indexed**, robots.txt ALLOWED, INDEXING_ALLOWED, page fetch SUCCESSFUL, crawled as MOBILE, and Google-selected canonical matched the declared user canonical.
- Last crawl timestamps and per-page outcomes are recorded in `docs/ZEMTOOLS_KEYWORD_PAGE_AUDIT_2026-11-17.md` under “Google Search Console URL Inspection — 22/22 tool pages indexed”. Some URLs were last crawled in September; indexed does not mean recently recrawled after later content changes.
- Search Console returned `VERDICT_UNSPECIFIED` for mobile usability. Do not claim mobile usability approval from this inspection. Breadcrumb rich-results output includes an unnamed item; no rich-result display or ranking benefit is claimed.
- **Decision:** no index resubmission or page edit is justified. No broad indexing failure is blocking the 22-tool set; next growth work should focus on query relevance, ranking depth, competition/authority and CTR evidence. Keep existing observation freezes.
- This was a free, read-only inspection. No paid credits, source changes, metadata edits, sitemap edits, internal-link changes or production deployments were made.
- Documentation-only branch: `docs/2026-11-17-google-index-inspection`; CI and preview checks required before merge.


## 2026-11-17 — Free GA4 measurement-health check

- Checked the connected GA4 Admin property `Zemtools Website` (`properties/563701545`) using the free measurement-health endpoint; no paid credits used.
- One web stream: `ZemTools`, measurement ID `G-LX61P24FYK`; Admin API reported **0 setup issues**. Enhanced Measurement settings for scrolls, outbound clicks, site search, video engagement, downloads, page changes and form interactions are enabled.
- Three event-scoped custom dimensions exist: `tool_name`, `tool_path`, `action_type`. One key event, `purchase`, is configured. Do not describe this as a successful calculation or real purchase; successful calculator result events are not reliably mapped yet.
- GA4 web-stream default URI is `https://www.zemtools.com`, while repository CNAME/canonical URLs use `zemtools.com` without www. Record as a non-blocking configuration discrepancy to verify; no setting or redirect changed. This does not itself prove broken tracking.
- Measurement-health checks configuration only. It does not establish that current genuine production sessions are being captured, and it does not apply the project's Pakistan exclusion / production-host reporting guardrail. Continue to use production hostname + Pakistan exclusion for audience reporting.
- No GA4 setting, event, custom definition, source, code or production configuration changed. This is an observation for a future separately approved task if real evidence shows a problem.


## 2026-11-17 — User-approved growth principle: rankability before tool count

### Strategic direction
- User explicitly clarified that a useful / well-built tool has limited business value if it cannot reach searchers, particularly Google's first page. This is now a core growth decision rule, not a request for guaranteed rankings.
- **Prioritise a defensible Top-10 search opportunity before building or expanding a tool.** Do not treat tool quality, indexing, impressions, or page count as proof of market traction.
- For every proposed new tool or major page-target change, assess the intended US query and current organic SERP before implementation:
  1. Verify the actual task and search intent, not just a keyword label or estimated volume.
  2. Inspect the current top 10 and identify the types and strength of result pages (direct tools, manufacturers, retailers, publishers, apps, videos), freshness, actual usefulness, and any genuine unmet user need.
  3. Compare the proposed ZemTools result with direct competitors. Require at least two defensible, user-facing differentiators, not cosmetic changes or a longer FAQ.
  4. Use first-party Search Console evidence where available; distinguish real query/page impressions from third-party estimated demand.
  5. Reject or defer candidates when the SERP is saturated with strong, functionally similar tools or when the differentiator is not clear.
  6. Only proceed to a build after the candidate passes this screen. Keep the established preview/PR, regression test, user approval and no-production-change rules.
- **First growth milestone:** earn one stable Top-10 placement for a relevant non-branded US query, then verify organic clicks and actual completed tool use before replicating the approach. A one-impression Top-10 appearance is not a stable win.
- This is an opportunity-selection strategy intended to reduce wasted effort; it is not a ranking guarantee. Google/Bing rankings remain outside our control.
- Continue the zero-paid policy. Do not use credit-consuming keyword metrics, paid SERP/API calls, subscriptions, upgrades, paid crawlers or paid backlinks. Use free first-party GSC/GA4, public SERP research, source inspection and official public references.

### New-tool keyword research — provisional candidate: Brick Calculator

**Candidate status: CONDITIONAL RESEARCH CANDIDATE — not approved for implementation.**

- Proposed primary query: `brick calculator` (US English).
- Closely related intent cluster to validate on one page rather than splitting into synonym URLs: `brick wall calculator`, `brick calculator for wall`, `brick and mortar calculator`, `brick wall cost calculator`, and `how many bricks do I need calculator`.
- Public KWS Trends report dated 2026-11-10 estimates `brick calculator` at approximately 6,600 US monthly searches (its Google Ads Keyword Planner field shows 8,100), estimated SEO difficulty 1/100, estimated CPC $2.47 (Keyword Planner top-of-page bid range $1.05–$3.88). Related estimates include `brick wall calculator` 650 searches / KD 28; `brick calculator for wall` 350 / KD 17; `brick wall cost calculator` 190 / KD 3; `brick and mortar calculator` 150 / KD 7. These are third-party estimates, not verified ZemTools demand, not a ranking forecast, and not a guarantee. Do not cite KD 1 as proof that top 10 will be easy.
- The same report's top organic set is mixed: General Shale's manufacturer calculators, BrickCalculator.co, LimeWorks' product calculator, an app, Patron Group's civil-works calculator, Consumer Builders Supply, YouTube, AWBS, an India-specific brick calculator, and Hedberg Home's masonry product calculators. Some results are supplier/manufacturer or non-tool results rather than direct independent universal calculators.
- Competitor spot-check:
  - BrickCalculator.co is a strong direct competitor: wall, house/multiple-wall and patio modes; editable brick dimensions and mortar joints; bond and wall thickness choices; openings; wastage; mortar material and cost/labor estimates; worked explanations and formulas.
  - Consumer Builders Supply presents a simpler wall-dimension workflow with modular, oversize and utility brick options, brick count, mortar bags and sand quantities.
  - Patron Group presents a brick/mortar calculation with example formula steps and cement/sand ratio calculations.
  - General Shale's result is primarily brand/product cost calculator territory. Glen-Gery publishes US brick dimensional references, brick-per-square-foot data and mortar reference information. Brick Industry Association publishes masonry estimating guidance and cost calculators.
- Why this remains a candidate, not a GO decision: the broad query has meaningful estimated demand and the observed top 10 is not ten equally strong direct calculator competitors, but at least one direct competitor is comprehensive and brand/manufacturer authority is present. A low third-party KD score alone cannot offset that competition.
- Potential differentiation to test before build (must be demonstrably better than the top direct tools):
  1. US-first preset library that clearly separates actual vs nominal dimensions for common modular, standard, queen, Norman and utility sizes, with provenance from manufacturer / Brick Industry Association references and editable actual dimensions.
  2. A simple, transparent wall takeoff workflow for several wall runs with per-wall openings and waste, returning a clean brick order list and traceable formula breakdown.
  3. Mortar/cement/sand estimates only where the selected mix, manufacturer bag yield and assumptions are explicit; never hard-code an unverified universal bag yield or claim exact site quantities.
  4. Imperial-first input with metric option, printable/copyable estimate, and clear planning-only limitations (not structural design advice).
- Any differentiator that is already matched by BrickCalculator.co or another top result does not count. Before build approval, recheck the live US top 10 for `brick calculator` and `brick calculator for wall`, compare result overlap/intent, test at least two proposed differentiators against the strongest direct competitor, and confirm formula/source accuracy. If no defensible gap remains, mark NO-BUILD and move to another candidate.
- Existing sitemap was checked: no brick calculator page currently exists. Keep it as one canonical task if approved; do not create separate URLs for the listed synonyms.
- Supporting public sources checked:
  - KWS Trends US keyword report: https://www.kwstrends.com/keywords/us/brick-calculator
  - BrickCalculator.co live tool: https://brickcalculator.co/
  - General Shale calculators: https://generalshale.com/brick-calculators/
  - Consumer Builders Supply calculator: https://www.consumersbuilderssupply.com/index.php/brick-calculator/
  - Patron Group brick/mortar calculator: https://www.patrongroup.org/tools/calc/civil-works/brick-work
  - LimeWorks brick calculator: https://www.limeworks.us/calculator/calc_brick.php
  - Glen-Gery US brick dimensions: https://www.glengery.com/brick-sizes
  - Brick Industry Association calculators: https://www.gobrick.com/resources/calculators-and-tools
  - BIA Technical Note 10 (Dimensioning and Estimating Brick Masonry): https://www.gobrick.com/media/file/10-dimensioning-and-estimating-brick-masonry.pdf

### Alternatives screened out in this research pass
- Paver Sand / Paver Base: estimated US search opportunity appears substantial (`paver sand calculator` about 2,600/month, KD 13; `paver base calculator` about 2,100/month, KD 15 in the public KWS Trends `paver calculator` report), but the live results already include multiple dedicated, detailed tools (PaverPlan, BuildRefs, PileMath, Solvory, DIY Totals, PatioFinds and others). Do not build unless a later recheck proves a specific unmet use case that current competitors do not satisfy.
- Fire Pit Brick / Block Calculator: narrow long-tail ideas exist, but several direct, recently published calculators already serve round/square pits and block rings (FirePitSurplus, BuildRefs, BuildItCalc, Grow & Ground, MaterialMath and others). Not a qualified candidate in this pass.
- Anti-repetition: don't repackage these rejected tasks under close synonyms or create separate thin URLs.

### Work status and safety
- Research and this log update only. No new calculator code, category page, catalog entry, sitemap URL, metadata, internal link, preview build, production configuration or deployment was created or changed.
- No paid keyword credits, paid APIs, plan upgrades, paid crawlers or paid backlinks were used.
- Existing 22-tool audit, index inspection, observation locks and previous project decisions remain in force.


## 2026-11-17 — Brick Calculator final SERP validation: NO-GO

- Rechecked the candidate against the current publicly visible US Google results and source pages after the earlier provisional assessment. Also checked the live results for the related intent terms `brick wall calculator`, `brick and mortar calculator` and `brick calculator for wall`.
- KWS Trends US report (updated 2026-11-10) estimates `brick calculator` at 6,600 monthly searches, KD 1 and CPC $2.47; its Google Ads Planner field reports 8,100 monthly searches and a $1.05–$3.88 top-of-page bid. It lists a mixed top 10 including General Shale, BrickCalculator.co, LimeWorks, a Play Store app, Patron Group, Consumer Builders Supply, YouTube, AWBS, an India-focused calculator and Hedberg Home. These are third-party estimates and a collected SERP snapshot, not direct Google search-volume truth, a stable difficulty score or a ranking forecast.
- A fresh broad search also surfaced multiple additional direct calculator pages for the same task, including:
  - BuildByCalc: BIA-based table for 10 common brick sizes, wall dimensions, openings, mortar, waste, cost, formula checks and offline use.
  - Calcivia: US/metric inputs, brick presets, openings, wall thickness, mortar joint, waste and material costs; updated November 2026.
  - DIYdigits: brick, mortar, openings, waste, material costs and multiple-wall takeoff examples.
  - MaterialMath: US/metric, BIA-derived brick sizes/counts, wall dimensions, mortar joint, openings and material price.
  - HomeEquityMath: US/metric, modular/standard/queen/king/engineer modular/Norman/utility presets, mortar joint, openings, waste, mortar volume and bag estimates.
  - FreeBrickCalculator: wall/patio/custom modes and country-specific size presets.
  - ConstructionCalculator.co: unit dimensions, custom size, multiple wythes, openings, waste, mortar bag yield and price.
  - BrickCalculator.co: wall, multiple walls/house, patio/pavers, preset/custom sizes, bond selector, wall thickness, openings, waste, mortar mix, cement/sand/water, cost and result breakdown.
- Competitor feature review found that the proposed earlier differentiators (US presets, actual vs nominal dimensions, multiple walls/openings, mortar and cost estimates, Imperial/Metric, formula explanations) are already present in one or more direct competitors. BrickCalculator.co itself documents all of these, including bond and wall thickness; another direct competitor now provides an even wider US-specific estimating workflow. BIA and manufacturer references are public, but sourcing them correctly is not itself a distinctive user benefit.
- The public KWS report's low estimated KD does not reconcile with the observed number of direct tools now targeting the same intent; treat this as an unreliable standalone decision signal. Search volume estimates do not establish a gap or ZemTools ranking likelihood.
- **Decision: NO-GO — do not build a generic Brick Calculator or closely synonymous thin page now.** The search demand estimate is attractive, but the live SERP is crowded with numerous dedicated calculators and no two durable, demonstrable ZemTools advantages remained after comparison. Anti-repetition: do not repackage this idea as `brick wall calculator`, `brick and mortar calculator`, `how many bricks do I need calculator`, or separate synonym pages.
- Reopen only if a materially different user task is found and first-party/public evidence demonstrates a defensible gap that is not already served by the listed tools. Otherwise move on to a different candidate rather than forcing a build.
- No calculator code, content page, catalog/category link, sitemap entry, metadata, preview or production deployment was created or changed. This is a research decision only. The earlier provisional Brick candidate section is superseded by this final NO-GO.
- Free-source validation only; no paid keyword credits, paid SERP/API calls, paid crawlers, subscriptions or upgrades were used.

### Public sources checked in final validation
- KWS Trends US report and its listed top organic results: https://www.kwstrends.com/keywords/us/brick-calculator
- BrickCalculator.co feature list and page: https://brickcalculator.co/
- BuildByCalc: https://buildbycalc.com/brick-calculator/
- Calcivia: https://www.calcivia.com/brick-calculator/
- DIYdigits: https://diydigits.com/brick-mortar-calculator
- MaterialMath: https://materialmath.app/structural/brick-calculator/
- HomeEquityMath: https://homeequitymath.com/brick-calculator
- FreeBrickCalculator: https://freebrickcalculator.com/
- ConstructionCalculator.co: https://www.constructioncalculator.co/brick-calculator/
- BuildMeasurement: https://buildmeasurement.com/concrete/brick-calculator/
- Glen-Gery US brick dimensions: https://www.glengery.com/brick-sizes
- Brick Industry Association Technical Note 10: https://www.gobrick.com/media/file/10-dimensioning-and-estimating-brick-masonry.pdf
- General Shale technical note: https://generalshale.com/wp-content/uploads/2022/04/GS-Rule-of-Thumb-Conversion-Factors.pdf


## 2026-11-17 — Window Screen Spline Size Finder: conditional Top-10 opportunity

### User direction and research objective
- User clarified that **low search volume is acceptable** when a keyword offers a credible path to Google's Top 10. Volume is a secondary filter; the primary selection question is whether ZemTools can serve a clearly defined task materially better than the current search results.
- Screened candidate tasks across Math & Science, Digital & Developer, Home & Construction, and Energy & Electrical. Several apparently attractive tasks (solar tilt / solar charge time, JSONL validation, CSV delimiter / encoding detection, landscape fabric, extension-cord sizing, and common statistics calculators) already returned multiple relevant, capable direct tools. They were not promoted in this pass.
- A more specific home-repair task surfaced a narrower SERP gap: choosing the correct window-screen spline diameter for a known frame channel and mesh type.

### Candidate and intent cluster
- **Candidate status: CONDITIONAL RESEARCH PASS — suitable for a focused build brief, not yet approved for implementation.**
- Primary US query: `window screen spline size calculator`.
- Closely related intent cluster for one canonical page: `screen spline size finder`, `what size window screen spline do I need`, `window screen spline size chart`, and `screen spline diameter by groove and mesh`.
- This is a compatibility-selection task, not a mathematically universal calculator. The result depends on the frame system, channel geometry, screen material/thickness and the manufacturer's instructions.
- Current sitemap was checked. No window-screen, spline-size, screen-mesh or closely equivalent calculator page exists. This does not overlap a current published ZemTools tool or the recent rejected Brick / Electrical Junction Box / Insulation / Paver Sand / Fire Pit research.

### Live public SERP and competitor findings
- Current public results for the primary/related queries include manufacturer instructions, supplier sizing charts, DIY repair guides, and one clearly interactive general-purpose spline finder:
  - UD5 Window Screen Spline Size Guide: accepts groove width and returns a size range / recommendation. Its rule says to select a spline 0.015–0.025 in larger than the groove and to move up when between sizes.
  - Phifer's official sizing page says to measure the spline groove; for standard fiberglass or aluminum screening the spline size should match the groove width, with product-specific exceptions. It says PetScreen, TuffScreen, SunTex and Super Solar require one size smaller due to fabric thickness. Its compatibility table is limited to named screen types and frame profiles.
  - Quality Screen Company publishes a supplier chart by screen material and common frame profiles, and explicitly asks buyers to verify channel size before ordering.
  - Screen Tight publishes product-system-specific guidance (.175 in for fiberglass and .160 in for aluminum on most of its systems), illustrating why a generic universal rule is inappropriate.
  - Other returned pages were retailer/supplier charts, fit guides, and how-to pages rather than interactive selection tools.
- The clearest gap is not that no information exists. It is that a searcher has to reconcile different supplier/frame charts and can be misled by a generic groove-width formula. Phifer's official guidance does not support UD5's universal `groove + 0.015–0.025 in` rule for the standard combinations it lists.
- This is a qualitative live-result review, not a fully rank-tracked Google Top-10 audit. Result order and page-one stability have not been measured across devices, locations, or time. No exact SERP position is claimed for any named result.

### First-party ZemTools signal and measurement limits
- Connected Search Console: `sc-domain:zemtools.com`; Web search; Pakistan excluded.
- Checked query/page rows from **2026-08-18 to 2026-11-14** for query substrings `screen`, `spline`, and `window screen`. Each returned **0 rows**.
- Therefore, current first-party ZemTools GSC does not establish existing query demand for this task. Zero rows do not prove that the wider US market has no demand.
- No free, reliable search-volume, KD, CPC, or traffic estimate was established for the exact primary term. Do not invent one or use paid keyword credits. The user's direction permits a small-volume opportunity, but the absence of first-party evidence must remain visible.
- All research used free public pages and the connected no-credit Search Console read. No paid SEO credits, paid APIs, paid crawlers, plan upgrades or subscriptions were used.

### Why a Top-10 attempt may be realistic
- The exact intent is narrow and practical: people are already measuring an existing screen-frame channel and trying not to buy spline that will not hold the mesh or will not seat.
- The reviewed result set contains strong primary-source guides and supplier charts, but only one obvious general-purpose interactive spline-size finder. That creates a plausible route for a well-grounded tool to occupy a result type that is less represented than informational guides.
- The existing UD5 selector's universal numeric heuristic conflicts with Phifer's stated match-to-groove rule for standard fiberglass/aluminum and its explicit mesh exceptions. A more accurate, source-attributed selector could provide a real reason to choose ZemTools.
- This is a **qualitative opportunity assessment, not a numerical ranking probability or ranking guarantee**. Phifer and established supplier brands have authority; their guide pages may continue to outrank a new ZemTools page.

### Required ZemTools differentiation before any build approval
1. Build a source-attributed compatibility selector using named manufacturer/system/frame/mesh combinations only where a published chart supports that combination. Do not blend Phifer, Screen Tight, Quality Screen Company or generic supplier rows into one false universal chart.
2. Let the user enter the measured groove/channel size, frame profile or system, and mesh type. Show the cited match only when the combination is documented; otherwise return **No verified match — check the exact frame/mesh maker and test-fit a short sample**, rather than guessing.
3. Display decimal inches as the primary US measurement and millimetres as a conversion. Preserve the source's decimal sizes; independently verify fractional labels before showing them. The current Phifer page's fraction labels beside .175 in and .210 in appear arithmetically inconsistent, so do not repeat those fractions without manufacturer confirmation.
4. Explain how to measure the groove and identify screen material, why thick mesh can change the selection, and why an arbitrary “add a fixed amount to every groove” formula is unsafe.
5. Keep the purpose distinct from a general window-screen material/roll calculator. Do not create multiple synonym URLs or quietly expand into screen-cut nesting, roll yield or general rescreening estimation under this keyword.

### Go / no-go gates still required
- Before code is authorized, recheck the live US page-one results for the primary term and its closest intent variants; compare the exact page-one result types and all interactive selectors, not just snippets.
- Confirm every proposed compatibility row against the current official manufacturer's own chart or installation document. Where charts conflict or omit the specific frame/mesh, the result must remain unknown / test-fit; do not interpolate a recommendation.
- Test boundary measurements, inch/mm conversions, missing/unsupported combinations, thick-mesh exceptions, flat/proprietary spline profiles, and a damaged/worn channel. Do not advise a larger spline as a universal remedy for a worn groove.
- Validate the page's unique user value against UD5 and the manufacturer pages, avoid cannibalization, and then prepare a focused build brief. Any implementation must follow the established isolated branch, automated tests, preview, user review and explicit production approval workflow.
- **Current decision: shortlist for the next focused validation step; do not start implementation or add a sitemap/category entry yet.** If the second SERP/source audit cannot establish at least two durable user-facing differentiators with reliable primary references, mark NO-GO and move on.

### Public sources checked
- Phifer — How to Choose the Right Screen Spline Size: https://www.phifer.com/screening/diy/sizing/
- UD5 — Window Screen Spline Size Guide / online finder: https://en.ud5.com/tool/window-screen-repair-measure
- Quality Screen Company — Screen Spline Size Guide: https://www.qualitywindowscreen.com/howto-spline-size-guide.html
- Screen Tight — Product Resources and spline-size guidance: https://www.screentight.com/resources/
- Phifer — replacement / DIY screening resources: https://www.phifer.com/screening/diy/


## 2026-11-17 — Window Screen Spline candidate: volume and value recheck

- Rechecked exact-query demand using free public web research. No trustworthy public exact US monthly-volume estimate was found for `window screen spline size calculator`, `screen spline size finder`, or `what size window screen spline do I need`. The connected GSC substring checks for `screen`, `spline`, and `window screen` returned 0 rows for 2026-08-18 to 2026-11-14 (Pakistan excluded). Treat exact volume as **unknown / likely very small**, not zero and not an invented estimate. No paid SEO credits were used.
- Context only: a third-party US keyword report updated 2026-11-11 estimates the broader `window screen replacement` topic at 30,000 average monthly searches (and `how to replace window screen` at 3,200), but these are different, broader intents. Do **not** transfer those volumes to spline-size queries or claim them as the candidate's demand. The broader replacement SERP is dominated by large retailers, videos and replacement-screen sellers; its KD estimate is 52. Source: https://www.kwstrends.com/keywords/us/window-screen-replacement
- Live page recheck identified a direct exact-task interactive competitor: UD5's Window Screen Spline Size Finder, with groove-width input, recommendation and a size chart. It currently gives a generic `groove + 0.015–0.025 in` heuristic, which conflicts with Phifer's official match-to-groove recommendation for standard fiberglass/aluminum and its one-size-smaller exceptions for named thicker meshes. This is a real accuracy gap to investigate, but not proof that ZemTools will outrank UD5.
- Other meaningful results include Phifer's official frame/mesh compatibility chart, Quality Screen Company's frame-profile and screen-type chart, Screen Tight's product-system-specific sizing notes, and ShopNauta's broader screen replacement calculator (multiple windows, mesh-roll layout, quantities and spline/tape length). These make the SERP more competitive than the initial "only one obvious selector" phrasing suggested.
- **Revised business assessment:** as a single micro-tool, this is unlikely to drive material early site growth because exact query demand is unverified and likely limited. It might earn a small, highly relevant long-tail foothold, but it is not a growth anchor and should not be chosen ahead of a candidate with clearer demand and a similarly attainable SERP.
- **Revised candidate status: WATCHLIST / conditional only, not a priority build and not an asserted Top-10 opportunity.** A Top-10 attempt remains conceivable if a reliable manufacturer-specific compatibility tool is materially more accurate than generic selectors, but probability cannot be responsibly estimated. Before any build, a fresh free US SERP review must show that the exact primary phrase is not consistently held by strong direct selectors, and the official source matrix must support enough useful combinations.
- No implementation, sitemap entry, category change, preview, production deployment, or paid research occurred.


## 2026-11-17 — Website health and growth checkpoint (as of 17 November)

### Executive assessment
- **Technical foundation: materially improved. Organic search visibility: materially higher. Qualified organic growth: not yet proven.** Google is showing ZemTools for many more queries, but the non-branded tool queries with the most impressions are still generally outside page one and are not producing proportional clicks.
- Current sitemap: **33 URLs**, including **22 calculator/tool pages**. The existing four category families remain unchanged.
- This is a read-only status checkpoint plus documentation. No tool code, page content, metadata, sitemap URL, internal link, category navigation, GA4 setting, production configuration or deployment was changed by this review.

### Google Search Console — Pakistan excluded
- Property: `sc-domain:zemtools.com`; Web search; country filter excludes Pakistan.
- Latest complete comparison: **2026-11-01 to 2026-11-14** versus **2026-10-18 to 2026-10-31** (14 days each).
- Current period: **1,200 impressions / 6 clicks / 0.50% CTR**.
- Previous period: **112 impressions / 2 clicks / 1.79% CTR**.
- Impressions rose by about **10.7× (+971%)**; clicks rose from 2 to 6. This is a real positive visibility signal, but the lower CTR reflects that many of the newly surfaced impressions are at low average positions. Do not describe this as a tenfold increase in qualified visits or rankings.
- The approximate impression-weighted daily average position calculated from daily rows is about **47.1** in the current period versus **12.1** in the previous period. Treat this as a directional aggregate only; page/query rows are not a complete reconciled substitute for date totals.
- Page-level query report examples (1–14 Nov): Wire Size Calculator **506 impressions, 0 clicks, average position 73.4**; Time Calculator **182 impressions, 1 click, position 41.2**; Significant Figures **57 impressions, 0 clicks, position 49.1**; Conduit Fill **30 impressions, 0 clicks, position 75.3**. Homepage: 23 impressions / 2 clicks, mostly branded `zemtools` query activity.
- Query examples (1–14 Nov): `wire size calculator` 33 impressions / position 55.5; `cable size calculator` 19 / 66.1; `time calculator` 61 / 35.2 with 1 click. Near-page-one examples remain tiny: `test time calculator` 2 impressions / position 10; `air compressor wire size calculator` 4 / position 16. These do not establish stable non-branded Top-10 rankings.
- Provisional recent data: 15 Nov returned 121 impressions / 1 click; 16 Nov returned 148 / 0; 17 Nov had not populated in the report. These rows came from `dataState=all` and are **not final**; do not mix them into the completed 14-day comparison.
- **Conclusion:** Google has broadened query exposure substantially. Ranking depth and click acquisition remain the growth bottleneck. Keep recently changed pages in their observation windows; do not re-open Wire Size, Time, Significant Figures, Conduit Fill, Fence, Gravel or other protected pages without fresh, specific evidence.

### Indexing, crawl and technical status
- Free Search Console URL Inspection on 17 Nov: **22/22 tool URLs returned PASS / Submitted and indexed**, robots allowed, indexing allowed, successful page fetch, and Google-selected canonical matched the declared canonical. This establishes current index inclusion, not page-one ranking or mobile-usability approval.
- Latest 50-page crawl includes all 22 tool pages: each returned HTTP 200, was marked indexable, had exactly one H1, a title and meta description. No tool-page missing title/description/H1, noindex or canonical-conflict issue was reported.
- The crawler reported **17 broken internal links and 17 nested 404s** from Time Calculator and Business Hours Calculator. The earlier source review of both pages found `<base href="/">` with relative navigation links; browsers should resolve these from the root, while the crawler appears to resolve them relative to the current tool folder. Retain as **likely crawler-resolution false positives, not a verified production defect**. Do not rewrite links until a real browser reproduces a failure.
- One low-priority note: Home & Construction category description was measured at 170 characters. No edit is justified by this alone.
- The crawl was capped at 50 pages; 260 additional discovered URLs were not crawled. Lighthouse was **not** run, so no new PageSpeed/Core Web Vitals score is asserted. One fetch-time outlier was Duplicate Line Remover at about 990 ms; this single crawler response-time sample is not a Lighthouse or field-performance verdict.
- The sitemap remains 33 URLs. No index resubmission, sitemap edit or metadata update was justified in this checkpoint.

### GA4 — data-quality warning retained
- Property: `Zemtools Website`; report timezone Asia/Karachi. For 1–16 Nov, the organic-search overview returned **8 sessions / 8 active users / 2 engaged sessions / 25% engagement / 0 key events**. The period comparison returned no previous-period data, so do not claim a GA4 growth trend.
- Organic country breakdown for the same period returned **7 US sessions and 1 Pakistan session**. Pakistan remains excluded from business reporting.
- Organic landing-page host breakdown for 1–16 Nov returned **6 sessions on four `*.pages.dev` preview/live-preview hosts and 2 sessions on `zemtools.com`**. Therefore the raw 8-session organic overview is not an 8-session production audience figure. The separate country and hostname reports cannot be cross-tabbed together by the available reporting action; do not claim an exact US + production intersection.
- A short 15–17 Nov landing-page report was clamped to 16 Nov and returned one organic landing session on `zemtools.com` and no preview-host row. This is directionally reassuring after the GA4 production-host guard release, but it is a very small sample and not yet proof that preview traffic is fully eliminated.
- GA4 Admin measurement-health: **0 configuration issues**, one web stream, three event dimensions (`tool_name`, `tool_path`, `action_type`), and one key event named `purchase`. The current period returned no key-event rows. The `purchase` key event is not a reliable calculator-completion metric; successful tool-result events remain unmapped across the tool set.
- The web stream default URI remains `https://www.zemtools.com`, while repository canonicals use `https://zemtools.com` (no www). Keep this as a non-blocking discrepancy to verify separately; no setting or redirect was changed.

### Production and release status
- Current Cloudflare Worker script `utility-platform`: latest production deployment record is version **84**, carrying **100% traffic**, created **2026-11-16 20:23:39 UTC (2026-11-17 01:23:39 Asia/Karachi)**. Cloudflare reports it as a Wrangler deployment. Its version includes the established legacy `.html` to clean-path 301 redirect rules. This is a deployment-record check, not a fresh external browser confirmation of every route.
- Recent user-visible/product improvements already recorded in earlier handovers include the **Mulch Calculator** and **Spreader Calibration Calculator** releases, Time Calculator multi-duration add/subtract mode, Duplicate Line Remover result modes, privacy-safe search/problem-report work, and the GA4 production-host guard cleanup.
- PR #105 remains **open and unmerged**. Its latest documentation commit passed Foundation Check and isolated preview/config validation. The workflow's production `deploy` job was **skipped**; PR #105 did not change the live site.

### Decision and next priorities
1. **Do not add another tool just to raise the tool count.** Keep the new-tool gate centered on a realistic Top-10 opportunity and a genuine product gap across all four existing categories.
2. Wait for a complete post-release GSC window before attributing ranking changes to the 15–16 Nov product releases. Keep Pakistan excluded.
3. Confirm preview-host GA4 events remain absent over a fuller post-guard date range, and plan a separate accurate successful-tool-completion event rather than using `purchase`.
4. Recheck the Time / Business Hours nested-link crawler flags in a real browser before treating them as defects. Do not touch the shared header/footer or protected calculator pages without a reproduced issue.
5. Do not claim fresh PageSpeed improvement until Lighthouse or field data is measured.
- **Overall verdict on 17 Nov:** indexing and technical baseline look substantially healthier; Google visibility has increased sharply; actual US production organic traffic and stable non-branded Top-10 performance are still at an early, unproven stage.


## 2026-11-17 — Fresh Top-10-first keyword screen: statistics, developer and maker tasks

### Scope and first-party demand check
- Continued the user's preference for a low-volume keyword with a credible first-page opportunity; volume is secondary to intent fit, live competition and durable user value.
- Re-read the Top-10-first strategy, 22-tool keyword map, all earlier no-build records and the current sitemap. Existing pages and all previously rejected/watchlist tasks remain excluded; this was a fresh SERP screen, not an invitation to reopen them.
- Connected Search Console property: `sc-domain:zemtools.com`; Web search; **Pakistan excluded**; final query/page data for **2026-08-14 to 2026-11-14**.
- The 90-day query/page report returned **373 rows**. After excluding existing calculator/tool routes, the homepage, category pages and branded queries, only 16 surfaced rows remained. They were small/weak category-page or previously screened signals (including equation-of-time, edge-tape, pull-box and countersink wording); none established a new, unserved task cluster.
- Targeted query filters for `spearman`, `fleiss`, `bland`, `mann-whitney`, `mcnemar`, `modbus`, `yaml`, `apca`, `measurement` and `picture frame` each returned **0 rows** in that period.
- Zero GSC rows mean no measurable ZemTools query signal surfaced in this period; they do **not** prove zero market-wide searches. No exact search volume, KD, CPC or ranking probability is claimed. No paid tools, credits, SERP APIs or subscriptions were used.

### Fresh public-result screen — no candidate qualified
The following exact-task families were checked in public search results. These are qualitative result-page checks, not a rank-tracker report or a stable, location/device-controlled Google Top-10 measurement.

| Candidate query / task | Direct-result findings | Decision |
|---|---|---|
| Bland–Altman plot / method-agreement calculator | Several current direct tools already compute bias, limits of agreement, confidence intervals, proportional bias and publication-ready plots (PubMed.info, ChatPPG, NR Tech Studio, SciFig, ToolFoundry, FigCanvas); MedCalc is an established method-comparison product. | **NO-BUILD** — multiple feature-rich exact-task competitors; no durable ZemTools advantage. |
| Fleiss' kappa / multi-rater agreement | Direct browser tools include Free Statistical Tools, CitationEasy, PaperSurvey, SurvIQ, SolveGrid and Yuan Doctor; broader reliability suites also include Fleiss' kappa. | **NO-BUILD** — exact intent is already served by several specialized tools. |
| Gwet's AC1 agreement | MetricGate documents and provides an AC1 calculator; Online Internet Cafe / Salar Cafe, Tagaroo and other reliability suites also expose the method. | **NO-BUILD** — specialist alternatives exist and correct statistical implementation / interpretation requires careful source validation. |
| Mann–Whitney U, McNemar and point-biserial statistics | Public results include several live direct calculators and statistical suites (Open Qstat, StatCompute, Toolardo, StatsUnlock, Mathulate, Social Science Statistics, Crosstabs, GraphPad and others). | **NO-BUILD** — direct result saturation; no specific uncovered workflow established. |
| Standard Error of Measurement / Minimal Detectable Change | Current direct tools cover SEM, score bands, reliability reversal, MDC/SDC and confidence intervals (Calculator Academy, NR Tech Studio, PaperSurvey, MetricGate, Tagaroo and others). | **NO-BUILD** — no durable gap over the existing task-specific tools. |
| Spearman–Brown prophecy / test-length planning | The exact specialist result from Shahzeb Speaks already supports forward reliability prediction, reverse target-reliability length solving, split-half correction and a length comparison table; PaperSurvey also exposes an embedded calculator. | **NOT QUALIFIED** — fewer exact specialist results than broader statistics terms, but the leading direct tool already covers the plausible differentiators. Exact demand is unverified. Do not clone it. |
| APCA contrast calculator | The APCA maintainers' third-party tool list already identifies several APCA checkers / contrast tools, including a11ycolor.tools, Achecks, Polypane and others. | **NO-BUILD** — established specialist tools; no durable gap demonstrated. |
| CRC-16 / Modbus CRC calculator | Direct tools include Ijinorin's protocol-focused CRC calculator, OpenWorkstand's 40-algorithm CRC tool and ProtoFlow's 34-algorithm calculator with code output. | **NO-BUILD** — current specialist coverage is already broad. |
| YAML duplicate-key checker / CSV duplicate-header checker | Several live developer utilities directly detect nested YAML duplicate keys or duplicate / missing CSV headers, including Happytails, Utilify, TinyToolz, Nelstack, FeuTex, Torinoa and ToolSorcerer. | **NO-BUILD** — the specific validation jobs are already served by multiple browser tools. |
| Box-joint / finger-joint layout | TNAADO, Vriksai and The Tool Mill have direct box-joint calculators; other woodworking suites include related layout functions. | **NO-BUILD** — no meaningful workflow advantage identified. |
| Picture-frame rabbet-depth fit checker | PortraitGift has a dedicated rabbet-depth fit calculator; FRAMEIT includes rabbet depth in its broader frame and cut-list workflow. | **NO-BUILD** — the exact fit-check job is already handled; no distinct demand signal. |

### Interpretation and decision
- The user is right to prefer a small, attainable Top-10 opportunity over a high-volume term that ZemTools is unlikely to reach. However, small volume by itself is not a ranking advantage, and one apparently sparse search result is not enough to approve a tool.
- The public-result screen found several recently updated direct competitors even in niche statistical and maker queries. The Spearman–Brown term looked comparatively less crowded, but its strongest result already offers the obvious forward / reverse planning features; no second durable ZemTools advantage was established.
- **Outcome: NO NEW TOOL APPROVED from this research pass.** Do not build a Bland–Altman, kappa, SEM/MDC, Spearman–Brown, APCA, CRC/Modbus, YAML/CSV validation, box-joint or rabbet-depth page from these queries.
- This is not a claim that these markets have no demand. It is a decision that the available free evidence does not justify a ZemTools build now. Do not invent 100–500 monthly search volumes or claim a Top-10 probability.
- Continue fresh research across all four existing category families. Start with actual user tasks; use the query/page GSC report where signal exists, then inspect direct competitors for the current page-one result types and compare at least two durable user-facing advantages. Keep returning no-build when evidence does not pass.

### Work status and release safety
- Research and documentation only. No published page, calculator logic, metadata, category, navigation, Related Tools section, sitemap URL, analytics setting, feature branch for calculator code, preview or production deployment was changed.
- Existing page observation locks and the project's zero-paid rule remain in force.
- This record is being appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized and must remain skipped.


## 2026-11-17 — Fresh Top-10-first keyword screen: rainwater, solar maintenance, home fitment and SVG tasks

### Scope and first-party demand check
- Continued the user's Top-10-first direction with new exact user tasks; previously rejected Brick, Insulation, Window Screen Spline, statistics, pull-box, conduit bending, roofing accessories, window-screen materials, closet/drawer hardware and other logged no-build/watchlist ideas were not reopened as build candidates.
- Connected Search Console property: `sc-domain:zemtools.com`; Web search; **Pakistan excluded**; final query/page data for **2026-08-14 to 2026-11-14**.
- Targeted query filters for `first flush`, `rainwater`, `soiling`, `solar panel cleaning`, `window well`, `egress window`, `closet shelf`, `closet spacing`, `svg path`, `dasharray`, `drip edge` and `hinge cup` each returned **0 rows**.
- Zero query rows mean no measurable ZemTools signal for these phrases in the selected 90-day period; they do not establish zero market-wide demand. No search volumes, KD, CPC or ranking probabilities are asserted. No paid keyword/serp credits or other paid services were used.

### Fresh public-result checks — none qualified
The following are qualitative public search-result checks. They do not constitute a stable, location/device-controlled rank-tracker snapshot.

| User task / candidate query family | What direct competitors already provide | Decision |
|---|---|---|
| Rainwater first-flush diverter volume and pipe sizing | Rispri Labs calculates roof catchment area × flush depth, litres, pipe length and stock lengths; Water Systems Bench supports a locally selected rule; WaterTankCalculator supports US/metric units, runoff coefficient, local guidance references and pipe sizing. | **NO-BUILD** — several direct task-specific tools already cover the core workflow. A generic first-flush calculator would be a clone; authoritative local rules and roof/catchment assumptions would need maintenance. |
| Solar panel soiling loss / cleaning interval economics | Wattlyst and CircuitMix already provide soiling loss, lost kWh, cash impact and cleaning-benefit estimates; SolarYP covers cleaning cost versus energy recovered; goWith.Solar provides a measured-input break-even model; PV Performance Analytics offers a plant-scale cleaning planner with monthly profiles, rain and effectiveness. | **NO-BUILD** — more than one current competitor covers the economics task, from residential to plant scale. A claim of a uniquely underserved solar-cleaning calculator is not supportable. Avoid hard-coded universal dust rates: published studies show site- and season-dependent soiling. |
| Egress window / window-well sizing and gravel | BuildItCalc combines IRC egress checks, well dimensions, gravel quantities and cover recommendation; MoneyDeck offers a current code-oriented egress and window-well compliance calculator; BuildMeter publishes a dedicated window-well drainage/gravel guide and links a calculator. | **NO-BUILD** — direct competitors already combine the proposed outputs. Code adoption and local building requirements add material accuracy/maintenance risk. |
| Closet shelf spacing / rod layout | OneCalc provides equal shelf-gap and on-centre spacing calculations; Pro100 offers rod length and multi-level rod layout with clearances; several full closet planners offer layout and storage zones. | **NO-BUILD** — exact basic spacing is already served and broader layouts are served by planners; no durable ZemTools advantage identified. |
| 35 mm concealed cabinet hinge cup layout | HingeCalc provides brand/overlay templates and bore-depth analysis; ToolHuts creates printable full-height door drilling templates; CabDesign supports manufacturer-specific hinge/plate selection and dimensioned drilling positions. | **NO-BUILD** — specialist tools already cover the likely differentiators. Manufacturer-specific hinge compatibility makes a generic universal recommendation unsafe. |
| SVG path length / stroke-dasharray generation | BasicFreeTools and Dank Tools have dedicated path-length calculators; Made Good Designs and Lee Johnson's SVG editors report path length and bounding boxes; Veomark has a dedicated stroke-dasharray line-draw generator. | **NO-BUILD** — exact calculator and editing tools are already available. No two durable advantages over the current specialist results were established. |

### Interpretation and decision
- This pass found that niche exact tasks can still have several capable direct tools. Search-result count alone is not enough: the best competing pages already serve the key workflow and, in some cases, expose stronger source/standards detail.
- The solar-cleaning subject looked promising at first because the query is highly actionable, but current competitors already handle both the output-loss and cleaning break-even jobs. The public technical material also warns against universal daily soiling defaults; a safe and defensible version would require measured or explicitly user-entered site data, yet that alone would not be enough to outperform current tools.
- **Outcome: NO NEW TOOL APPROVED from this pass.** Do not create first-flush, solar cleaning/soiling, egress-window, window-well, closet-shelf, 35 mm hinge or SVG path-length pages from this research.
- No-build does not mean the wider market has no demand. It means the current free evidence—especially zero matching GSC query rows plus direct competitors—does not justify a ZemTools build. Exact monthly volumes remain unknown.
- Continue fresh research across all four existing categories, but do not weaken the acceptance bar to meet the 100-tool ambition.

### Public sources checked
- First-flush sizing: https://www.risprilabs.com/tools/first-flush-diverter-calculator ; https://watersystemsbench.com/tools/first-flush-diverter-sizing-calculator/ ; https://watertankcalculator.com/calculators/rainwater/first-flush-diverter-size-calculator
- Solar cleaning / soiling: https://wattlyst.com/solar/solar-panel-cleaning-loss-calculator/ ; https://tools.circuitmix.com/solar-panel-cleaning-loss-calculator/ ; https://solaryp.com/solar-tools/solar-panel-cleaning-cost-calculator/ ; https://gowith.solar/tools/solar-cleaning-break-even ; https://www.pvpa.energy/calculations/ ; NREL soiling/cleaning guidance: https://www.nrel.gov/docs/fy19osti/73822.pdf ; IEA-PVPS Task 13 soiling report: https://iea-pvps.org/wp-content/uploads/2023/01/IEA-PVPS-T13-21-2022-REPORT-Soiling-Losses-PV-Plants.pdf
- Egress / well: https://www.builditcalc.com/egress-window-calculator.html ; https://moneydeck.io/tools/egress-window-calculator ; https://buildmeter.net/guides/window-well-drainage-gravel-guide/
- Closet layout: https://onecalc.app/en/closet-shelf-spacing/ ; https://www.pro100usa.com/industries-included/closet-design-software/closet-layout-calculator ; https://sporganhome.com/tools/closet-zone-planner/
- Hinge cup: https://www.hingecalc.com/ ; https://toolhuts.com/woodworking/hinge-cup-boring-template ; https://cabdesign.app/modules/salice-hinge-calculator/salice-hinge-calculator-v3
- SVG path / dash: https://basicfreetools.com/svg-path-length-calculator/ ; https://dank.tools/svg-path-length-calculator ; https://www.madegooddesigns.com/tools/svg-path-editor/ ; https://leej.uk/tools/svg-path-editor ; https://www.veomark.com/tools/svg-stroke-dasharray-line-draw-animation-generator/
- SVG calculations should follow the W3C / MDN definitions of user-agent path length and dash patterns: https://www.w3.org/TR/SVG/latest/paths.html ; https://developer.mozilla.org/en-US/docs/Web/API/SVGPathElement/getTotalLength

### Work status and release safety
- Research and documentation only. No website code, tool page, formulas, metadata, catalog, category, navigation, Related Tools section, sitemap, GA4 setting, feature implementation branch, preview or production deployment changed.
- All existing observation locks and the zero-paid operating rule remain in force.
- This record is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open/unmerged; production deployment remains unauthorized and must stay skipped.


## 2026-11-17 — Fresh Top-10-first keyword screen: production, network, packaging and material-planning tasks

### First-party Search Console checks
- Continued with new task families not included in previous no-build batches: sump-pump cycling, embroidery thread consumption, screen-print ink estimation, wood movement, PoE power budgets, wallpaper pattern matching, label-roll sizing and pallet layer patterns.
- Connected Search Console property: `sc-domain:zemtools.com`; Web search; **Pakistan excluded**; final 90-day query/page report for **2026-08-14 to 2026-11-14**.
- Each targeted query filter — `sump basin`, `sump pump cycle`, `embroidery thread`, `screen printing ink`, `wood movement`, `PoE power budget`, `wallpaper pattern repeat` and `label roll` — returned **0 rows**.
- This is absence of visible ZemTools query evidence in this window, not evidence that market demand is zero. Exact search volume, KD, CPC and ranking probability remain unknown. No paid tools or credits were used.

### Fresh public-result screen — no candidate qualified
Public results below are qualitative competitor checks, not a location/device-controlled Google rank report.

| Candidate task | Direct-result competition / gap check | Decision |
|---|---|---|
| Sump basin cycle time / starts-per-hour estimator | Pumpendium has a dedicated basin-cycle calculator and guide; InstrumentationBlog has the reverse wet-well working-volume / maximum-starts calculation; HomeTally has measured pit storage and cycling; PumpCalcs and LogicCommons cover sump sizing with cycle estimates. | **NO-BUILD** — the apparent single-result niche expands into several current direct or adjacent tools, including reverse sizing. No two durable unserved workflows remain. |
| Embroidery thread consumption / cones and bobbins | Stitch Tuner directly estimates top and bobbin thread plus cone/bobbin counts from stitch count; AMANN offers embroidery production time based on stitch count, machine speed, quantity and machine heads. | **NO-BUILD** — a direct thread-consumption tool already covers the likely differentiators; supplier-specific consumption is also highly dependent on design, stitch type, trims and machine settings. |
| Screen-print ink usage / job costing | Screenprintcalc estimates measured ink-per-impression, handling allowance, setup/tool reserve and cost; BentoUtils estimates by print area, colours, mesh, ink type and underbase; BuildFigure and 4Calculators provide film-deposit / coverage approaches. | **NO-BUILD** — several exact tools already serve both measured-run and geometry-estimate workflows. A further calculator would need validated ink/mesh deposition data that cannot safely be inferred from generic defaults. |
| Wood movement across grain | WoodshopMath, Sawdust Math and Woodworking Commissions publish direct seasonal movement calculators with species/shrinkage coefficients, board width, grain orientation and moisture swing. | **NO-BUILD** — three current exact-task tools already expose the core species/orientation workflow and cite the Wood Handbook. |
| PoE switch power budget | Radiatus, ItsyTools, LowVoltCalc, DCIM Professionals and NLC provide PoE budget calculators; current competitors cover port counts, IEEE class, per-port limits, cable loss, reserve, thermal derating and/or device lists. | **NO-BUILD** — multiple specialist tools already cover the credible differentiators. Standards and cable-loss calculations also require careful electrical validation. |
| Wallpaper roll / pattern-repeat quantity | openWorkstand, DIY Material Math, MeasureHaven, BasedFrame, CalcRocket, PasteZap, CalcGallery, BeTheMesh, QuantityWise, 4Calculators and others already provide strip/drop-based pattern-repeat calculations, with some handling half-drop, openings, offcuts or costs. | **NO-BUILD** — heavy direct-tool saturation; no defensible product gap. |
| Label-roll length / outside diameter / max quantity | Northern Labels and Pack Canada directly calculate label count, web width, repeat, core and liner/material thickness to estimate roll length or outside diameter / reverse quantity. | **NO-BUILD** — the exact manufacturing geometry task is already served by multiple direct supplier tools; no two durable differentiators established. |
| Pallet case pattern / cases per layer and stack | Grimaldi Engineering, Teal Packaging, Palletly and Netray already provide case orientation, cases per layer, stack height/weight and/or alternative patterns. | **NO-BUILD** — current direct tools cover the central workflow; true mixed/interlocked stability optimization is a substantially different engineering problem. |
| Round/rectangular HVAC duct equivalence | Intrysys provides the equivalent-size formula; Eastern Sheet Metal adds CFM, velocity, friction rate and total friction; current ASHRAE Handbook material documents the same design basis. | **NO-BUILD** — authoritative reference and capable direct tools already exist; no unmet simple conversion workflow identified. |
| Aquarium GH/KH water change / remineralizer | TheAquariumCalculators combines post-change GH, tap/RO blend and product-parameter dosing; DoseMyTank supplies current manufacturer-specific GH/KH references and warns against conflating products and parameters. | **NO-BUILD** — direct tools already cover the workflow, and dosing advice depends on exact product chemistry and test measurements. |

### Existing-page evidence surfaced separately — do not misclassify as new tools
- OpenSEO's free Search Console suggestions surfaced `workday calculator`, `raceway fill calculator`, `wire amp calculator` and `time calculator b` as terms associated with existing pages. A Pakistan-excluded 90-day query/page check returned:
  - `workday calculator` → `/business-hours-calculator/`: **1 impression**, average position **5**.
  - `raceway fill calculator` → `/conduit-fill-calculator/`: **1 impression**, average position **14**.
  - `wire amp calculator` → `/wire-size-calculator/`: **1 impression**, average position **19**.
  - `time calculator b` → `/time-calculator/`: **1 impression**, average position **4**.
- These are very small impressions and not stable ranking proof. They are existing-page query variants, not authorization to add duplicate pages or reopen locked tools. Do not call a single impression a Top-10 win or start an optimization pass without additional evidence.

### Decision
- **Outcome: NO NEW TOOL APPROVED from this batch.** Do not build sump-cycle, embroidery-thread, screen-print-ink, wood-movement, PoE-budget, wallpaper-repeat, label-roll, pallet-pattern, HVAC-duct-equivalence or aquarium GH/KH pages based on this evidence.
- Low search volume alone is not a moat; a niche needs visible user intent and at least two durable ways to outperform direct results. Where competitors already solve the core task, maintain no-build.
- Continue to prioritize a stable, non-branded US Top-10 result and actual organic clicks / successful tool use over increasing page count. No exact market volume, keyword difficulty, CPC or rank probability is claimed.

### Public sources checked
- Sump cycles: https://pumpendium.com/tools/sump-basin-cycle-calculator/ ; https://www.instrumentationblog.in/calculators/level/sump-pump-cycle-time-calculator/ ; https://hometally.win/en/calculators/sump-pit-cycle-screen ; https://pumpcalcs.com/calculators/sump-pump-sizing/ ; https://www.logiccommons.com/calculators/sump-pump-sizing-calculator
- Embroidery: https://stitchtuner.com/tools/thread-usage-calculator/ ; https://www.amann.com/knowledgehub/calculate/embroidery/
- Screen printing: https://screenprintcalc.com/ink/ ; https://bentoutils.com/apps/screen-print-ink-calculator/ ; https://buildfigure.org/screen-print-ink-coverage-calculator ; https://4calculators.com/calculators/screen-print-ink-usage-calculator/
- Wood movement: https://www.woodshopmath.com/tools/wood-movement-calculator ; https://sawdustmath.com/tools/wood-movement-calculator/ ; https://woodworkingcommissions.com/tools/wood-movement/
- PoE: https://online-tools.radiatus.com/tools/poe-power-budget-calculator ; https://itsytools.com/poe-budget/ ; https://lowvoltcalc.com/poe-budget/ ; https://www.dcimprofessionals.com/tools/security-surveillance/poe-power-budget/ ; https://www.nlc.com.sa/tools.html
- Wallpaper: https://www.openworkstand.com/wallpaper-calculator ; https://diymaterialmath.com/wallpaper-calculator/ ; https://www.measurehaven.com/wallpaper-calculator/ ; https://www.basedframe.com/free-tools/wallpaper-calculator ; https://www.calcrocket.com/calculators/wallpaper-calculator
- Label rolls: https://northernlabels.co.uk/technical-help/roll-size-calculator/ ; https://packcanada.ca/roll-label-length-calculator/
- Pallet: https://engineeringgrimaldi.com/tools/pallet-pattern-calculator ; https://tealpackaging.com/tools/pallet-calculator/ ; https://palletly.org/cases-per-pallet-calculator/ ; https://netray.co/tools/pallet-pattern-cases-per-layer-and-pallet-calculator
- Duct: https://www.intrysys.com/tools/hvac/duct-size-calculator/round-to-rectangular ; https://www.easternsheetmetal.com/Tools/Equivalent-Round-Duct-Calc-App ; https://handbook.ashrae.org/handbooks/F25/SI/F25_Ch21/F25_Ch21_si.aspx
- Aquarium: https://www.theaquariumcalculators.com/calculators/water-change-gh-kh-calculator/ ; https://dosemytank.com/gh-kh-remineraliser-water-calculations.html

### Work status and release safety
- Research and documentation only. No production code, tool pages, formulas, metadata, catalog, categories, navigation, Related Tools section, sitemap or analytics settings changed.
- No feature implementation branch or preview was created. Production was not touched.
- This entry is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized.


## 2026-11-17 — Fresh Top-10-first keyword screen: caption QC, cabinet production and workshop calculators

### First-party Search Console checks
- Screened new exact-task families outside the earlier research batches: subtitle/caption CPS quality control, cabinet edge-banding totals, laser kerf calibration, concrete maturity monitoring, pool/aquarium filter turnover, pipe insulation, water-softener salt/regeneration, drywall fastener spacing and related shop tasks.
- Connected Search Console property: `sc-domain:zemtools.com`; Web search; **Pakistan excluded**; final 90-day query/page data for **2026-08-14 to 2026-11-14**.
- Targeted filters for `edge banding`, `edge band`, `laser kerf`, `subtitle`, `caption reading speed`, `concrete maturity`, `pool turnover`, `pipe insulation`, `softener salt` and `drywall screw` each returned **0 rows**.
- These zero-row results establish no surfaced ZemTools query signal for those exact phrases during this period; they do not establish zero market demand. Search volume, KD, CPC and ranking probability remain unknown. No paid tools, paid credits or subscriptions were used.

### Public-result competitor screen — no new tool qualified
This is a qualitative public-result check, not a stable, location/device-controlled Top-10 rank tracker.

| Candidate task | Direct-result findings | Decision |
|---|---|---|
| Subtitle CPS / SRT-VTT reading-speed quality check | ToolCMB, CueCheck, A2Z Tools, AriaDEV, Small Video Tools, TooLongToListen, SceneDub, Supreminders, Subtidy, Caption Plug and others already parse timed caption files and report cue-level CPS, line length, thresholds and downloadable reports. | **NO-BUILD** — the exact workflow is served by multiple free, client-side, file-based checkers; a new parser/checker would be a clone absent a separate validated differentiator. |
| Cabinet edge-banding length and quantity | Berta Store has a focused panel/edge calculator with per-part exposed-edge selection and waste; moducut offers a dedicated edge-banding calculator; CutRun and Tektonis include edge banding per part, CSV/Excel parts lists, material planning and cutting plans. | **NO-BUILD** — both focused tools and broader cabinet/cut-list suites already serve the core workflow. |
| Laser kerf measurement and joint compensation | LBplugins has a kerf calculator with multiple measurement methods, material presets and joint compensation; Laser Generator Studio and sparq.tools have kerf calibration/test workflows; Beam Settings provides kerf and joint-fit formulas. | **NO-BUILD** — credible specialist tools cover measurement and compensation, and the task overlaps the previously rejected box/finger-joint family. Do not reopen it as a new page. |
| Concrete maturity / equivalent age | ToolFoundry has a reviewed Nurse-Saul calculator with reverse targets and clear limitations; Pavement Interactive provides an ASTM C1074-focused multi-reading temperature-history tool with Nurse-Saul / Arrhenius options and mix maturity-strength curve workflow. | **NO-BUILD** — a trustworthy strength estimate requires a maturity-strength relationship calibrated for the actual concrete mixture. A generic temperature-time calculator would be easy to clone but unsafe to present as a strength release result; existing tools already cover the relevant method. |
| Hydraulic cylinder force / speed | Toolipedia, Kod5, Clogik, Zerdly, Toolnoza, TNAADO and others provide direct push/pull force and, in some cases, speed, oil volume, return pressure and efficiency. | **NO-BUILD** — too many direct tools already cover the proposed outputs; hydraulic design accuracy adds extra validation burden. |
| Pool pump turnover / runtime | Home Depot documents the standard volume/flow turnover calculation; TNAADO has a dedicated calculator with target turnovers, runtime and required flow. | **NO-BUILD** — central arithmetic is already exposed directly; no differentiated workflow established. |
| Aquarium filter turnover | NumUtility, Tankstash, AquaPulse, GetAquariumTracker, Scape Eden, CalcuPaw, ToolFoundry, Goldie and UtilsWorld expose variants with measured/rated flow, derating, tank displacement, target flow and limitations. | **NO-BUILD** — specialist result saturation; avoid universal filtration or stocking recommendations. |
| Coffee extraction yield | Kirikuba and PourXLab already calculate extraction yield from TDS, beverage mass and dose; PourXLab includes brew-method distinctions and cited formulas/reference ranges. | **NO-BUILD** — the measurable task and additional method/context detail are already available in direct tools. |
| Multi-colour 3D-print purge waste | CalciTools and TNAADO provide direct flush/purge waste, prime tower, cost and per-copy calculations. | **NO-BUILD** — the core workflow is already covered by current specialized calculators. |
| Cabinet drawer-box / slide clearances and overlay | ToolHuts, Browser Tool Lab, Wood Formulas, OfoTools, Northstar Calculators and others provide direct dimension and hardware-clearance tasks. | **NO-BUILD** — several direct calculators already exist; exact manufacturer-specific hardware clearances require their own data and should not be generalized. |
| Sewing/fabric yardage and quilting materials | FabricYardageCalculator, UtilsWorld, Dart Sewing and The Craft Mat provide pattern-piece, fabric-width, yardage, cutting and quilting/backing planning workflows. | **NO-BUILD** — current specialist sites already cover the core purchase-planning jobs. |
| Water-softener salt / resin sizing | Calcomniverse covers salt per regeneration; Filtsap has a broader hardness, usage, resin, vessel and salt sizing workflow. | **NO-BUILD** — there are current dedicated calculators, and resin capacity / salt settings need product and operating-condition assumptions. |

### Existing-page signals and interpretation
- Earlier free Search Console suggestions still map to existing pages (`workday calculator`, `raceway fill calculator`, `wire amp calculator`, `time calculator b`). Their previously recorded one-impression rows are not stable rankings or reasons to add duplicate tools.
- The new candidate families above all returned zero matching GSC rows in the selected 90-day window. This is not proof of no market-wide demand, but it provides no first-party demand evidence to offset the competitor saturation found in public results.
- Apparent niche-ness is not enough. A candidate must have a specific query/task, credible user demand, reliable calculation/data and at least two durable user-facing advantages over actual direct result pages.
- **Outcome: NO NEW TOOL APPROVED from this batch.** Do not create subtitle CPS, edge-banding, laser kerf, concrete maturity, hydraulic cylinder, pool/aquarium turnover, coffee extraction, 3D-printer purge, drawer/cabinet hardware, sewing yardage or water-softener tools from these results.

### Public sources checked
- Subtitle/caption checks: https://toolcmb.com/subtitle-cps-calculator/ ; https://cuecheck.dpdns.org/ ; https://a2z.tools/subtitle-reading-speed-checker ; https://ariaeren.dev/captions ; https://toolongtolisten.com/tools/subtitle-reading-speed ; https://subtidy.io/ ; https://www.captionplug.com/tools/caption-reading-speed
- Edge banding / cut lists: https://moducut.com/en/tools/ ; https://bertastore.com/pages/edge-banding-calculator ; https://cutrun.app/ ; https://tektonis.co/en/cut-list-optimizer
- Kerf: https://lbplugins.com/ ; https://lasergenerator.com/tools/kerf-calculator/ ; https://sparq.tools/laser-kerf-calculator/ ; https://beamsettings.com/tools/laser-kerf-calculator/
- Concrete maturity: https://www.toolfoundry.app/engineering/concrete-maturity-calculator ; https://pavementinteractive.org/tools/concrete-maturity/
- Hydraulic cylinder: https://toolipedia.app/hydraulic-cylinder-calculator ; https://www.kod5.com/k-hydraulic-force-calculator.html ; https://tools.clogik.com/hydraulic-cylinder-force-calculator ; https://www.zerdly.com/tools/hydraulic-cylinder-force-calculator/
- Pool / aquarium turnover: https://www.homedepot.com/c/ab/how-to-select-a-pool-pump/9ba683603be9fa5395fab90b3b83c96 ; https://tools.tnaado.ca/calculators/garden/pool-pump-turnover-calculator/ ; https://numutility.com/aquarium-filter-turnover-calculator/ ; https://www.toolfoundry.app/veterinary/aquarium-filter-turnover-calculator
- Coffee extraction: https://kirikuba.com/tools/coffee-extraction-yield-calculator/ ; https://pourxlab.com/tools/extraction-calculator/
- 3D-print waste: https://calcitools.com/3d-printing/multicolor-waste ; https://tools.tnaado.ca/hobbies/multicolor-3d-print-purge-waste-calculator/
- Cabinet/fabric/softener: https://toolhuts.com/woodworking/drawer-slide-clearance-calculator ; https://ofotools.com/tools/cabinet-door-overlay-calculator/ ; https://www.fabricyardagecalculator.com/sewing ; https://thecraftmat.com/ ; https://www.calcomniverse.com/en/diy/water-softener-salt-dosage-calculator ; https://www.filtsap.com/tools/water-softener-calculator/

### Work status and release safety
- Research and documentation only. No tool implementation, formulas, production code, metadata, category/catalog, navigation, related links, sitemap, analytics settings, feature implementation branch or preview was changed.
- No production deployment or production-site modification occurred.
- This entry is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized.


## 2026-11-17 — Fresh Top-10-first screen: layout planners, plumbing wait-time and equipment sizing

### First-party Search Console evidence
- Screened fresh exact tasks with a deliberate bias toward SERPs that looked guide/manual-heavy at first glance: drywall sheet layout, floor-tile cut layout, pipe thermal expansion, hot-water wait time, cable accessory selection, compressed-air receiver sizing, pneumatic air demand, CCTV recording storage, propeller slip, and other specialist layout / equipment calculators.
- Connected Search Console property: `sc-domain:zemtools.com`; Web search; **Pakistan excluded**; final 90-day query/page data for **2026-08-14 to 2026-11-14**.
- All **16** targeted query filters returned **0 rows**: `propeller slip`, `pneumatic cylinder air consumption`, `tile layout`, `pipe thermal expansion`, `control joint`, `drywall layout`, `cable tray fill`, `wire ferrule`, `heat shrink`, `cctv storage`, `air receiver`, `hot water wait`, `drip zone flow`, `water heater recovery`, `curtain fullness` and `cable gland`.
- Zero rows mean no surfaced ZemTools query evidence for these strings in this period; they do not prove zero market demand. No search-volume, KD, CPC or Top-10 probability is asserted. No paid keyword metrics, credits, tools or subscriptions were used.

### Public-result screen — no candidate qualified
This is qualitative public-result research, not a stable, location/device-controlled rank-tracker snapshot.

| Task / candidate | What the current results already provide | Decision |
|---|---|---|
| Hot-water wait time and water wasted before hot water arrives | OwnerSpec, Plumbdeck, SVE Group and DIY Smart Home Hub already offer dedicated wait/displacement tools. Plumbdeck covers separate trunk and branch runs, fixture flow, annual gallons wasted, water/sewer cost and cited IPC/IECC constraints; pipe-volume tools also expose displacement time. | **NO-BUILD** — the initial guide/manual gap was misleading: multiple dedicated direct tools already provide stronger versions of the central workflow. |
| Drywall sheet-by-sheet layout with offcuts and openings | DrywallPlanner places sheets wall-by-wall with openings and reuses offcuts; Microplugins, Single Wall Drywall Calculator, WebCalculus, HomDera and other pages cover room/wall dimensions, orientation, staggered layouts, openings and material quantities. | **NO-BUILD** — direct full-layout planners exist, not just area-only estimators. |
| Floor tile layout and cut widths | FlooringCalculator shows balanced starts and cut widths; TileLayoutCalculator, Tile Total and other current tools offer grout-aware room layouts, orientation/pattern choices, cut previews and purchase quantities. | **NO-BUILD** — multiple direct interactive layout tools already serve the core job. |
| Concrete control-joint spacing and panel layout | VibeCalc, Calculator Academy, Countfolk, ConcreteSwift, The Tool Mill and GeniesMag provide spacing, depth, grid/panel, saw-cut footage and sometimes sealant/cost estimates. | **NO-BUILD** — current coverage includes direct layout planners and formula explanations; project-specific engineering/code caveats make an undifferentiated copy inappropriate. |
| Pipe thermal expansion / expansion-loop geometry | Ensign and MEPBase provide material-specific thermal movement and expansion loop / offset-leg calculators with source-based coefficients and design limitations. | **NO-BUILD** — the obvious movement and geometry features are already represented in direct engineering tools. |
| Cable-tray fill and width check | FillSizer, Zap.Tools, Vajra, LoadCairn, MEPBase, InfraToolbox, Online Tool Store and IoTools already cover cable OD/quantity, tray dimensions, fill rules, spare capacity and NEC or manufacturer caveats. | **NO-BUILD** — direct result saturation; it also sits close to the existing electrical/conduit topic family, so do not add a near-duplicate or code-sensitive variant without strong new evidence. |
| Pneumatic cylinder air consumption | Toolnoza, SPAC Pneumatic, Mechanical Geek, MachineCalcs, WebTech360, Vessel Core, PneumaForge, XunL and BIZOMAT already estimate per-cycle and per-minute free-air demand, with variants covering single/double acting, rod displacement, multiple cylinders, temperature/pressure reference and force. | **NO-BUILD** — too many technically detailed direct tools; pressure reference and assumptions need robust validation. |
| Air receiver tank sizing | Galco and Bepto Pneumatic already offer receiver sizing using peak flow, compressor support, pressure swing, duration and/or pressure drop. | **NO-BUILD** — exact planning function exists and is engineering-sensitive. |
| CCTV / NVR retention storage | openWorkstand, DHI, Gera Tools, CCTVCalculator, PGAK, Supervision VMS, IDS CCTV, CCTVPlan and other tools calculate storage from measured/configured bitrate, camera count, recording schedule and retention, with some covering RAID, motion, bandwidth and recorder capacity. | **NO-BUILD** — many current specialist tools already cover both simple and advanced workflows. |
| Boat propeller slip / pitch solver | openWorkstand, NR Tech Studio, Reuven Tools, Vessel Core, Omnikalc, MetaCAD, Mercury Racing, PropSlip and BoatStars provide slip, theoretical speed, pitch, gear ratio and reverse/target solvers. | **NO-BUILD** — direct competitors already provide the likely differentiators and credible measurement caveats. |
| Heat-shrink tubing size selection | NR Tech Studio and Calculator Academy provide exact sizing calculators; HellermannTyton publishes an 80:20 selection calculator/guide and Alpha Wire provides a product-specific sizing guide; Tonful covers largest pass-over and recovered diameter. | **NO-BUILD** — manufacturer's own selector and multiple exact calculators already cover the task; selection is also catalogue-specific. |
| Wire ferrule size / twin ferrule selection | KKM Solutions and TheConverterPlace have direct AWG/mm² size calculators; Termnex provides a 145-model catalogue selector; Common Cables and Termnex publish detailed standards/colour/reference tables. | **NO-BUILD** — exact selectors and reference tools exist; colour codes differ by standard and manufacturer, so a generic recommendation can mislead. |
| Cable gland size and thread selection | VIOX already provides cable-OD and cross-section modes plus Metric M, PG, NPT and G/BSPP thread families, construction/environment choices and independent cable-sealing and enclosure-thread checks. Manufacturer-specific sealing range and certification still govern. | **NO-BUILD** — a generic selector cannot safely replace exact catalogue/datasheet data; one direct selector already covers the obvious standard/thread differentiators. |
| Water-heater recovery rate | Boneyard Tools, Brixon, Calcimator, ToolWasp, WaterHeaterCalc and WaterHeaterSizingCalculator provide recovery rate, efficiency, temperature rise, tank refill, and in some cases first-hour rating or standby loss. | **NO-BUILD** — several direct tools already explain the distinction between recovery and first-hour rating. |
| Curtain fullness and fabric requirements | FabricMeasure, RoomPlot, Gordana and other current tools cover fullness ratios, usable fabric width, track returns/overlap, whole-width rounding, heading type and pattern-repeat cut length. | **NO-BUILD** — strong exact-task coverage, including the likely seam/hem/pattern advantages. |
| Drip irrigation zone flow | Garden Field Book and IrrigationCalculators already total mixed emitter groups and compare demand with measured supply, valve, filter and regulator capacities. | **NO-BUILD** — direct task-specific calculators already cover the credible workflow. |
| Speaker port length / box tuning | Sonella, UnitJuggler, Calculator Academy and SolveTutor directly solve round-port length from box volume, tuning frequency, diameter and port count, with end-correction variants. | **NO-BUILD** — multiple exact calculators exist and broader enclosure design also requires driver-specific parameters. |

### Strategy interpretation
- The guide/manual-heavy hypothesis did identify real searches where users might otherwise calculate by hand, but live public results now include dedicated tools for those workflows. A guide-heavy appearance at one query or in one result set is not proof of an open opportunity.
- The hot-water wait-time case was the clearest falsification: it initially looked like a manual pipe-volume formula, but the current direct results include detailed multi-segment paths, fixture flows, annual water waste, cost and code context.
- The current candidate batch produced no first-party GSC query evidence in the selected period and no defensible pair of differentiators against direct competitors.
- **Outcome: NO NEW TOOL APPROVED from this batch.** Do not build any of the listed tools from this research. Keep existing page locks; do not reopen the electrical/conduit family or other established calculators on the strength of zero/one-impression hints.
- Continue to target one stable, non-branded US Top-10 query and verified clicks/tool use—not page-count growth. Exact market volumes and probabilities remain unknown.

### Public sources checked
- Hot-water wait: https://ownerspec.com/plumbing/calculators/hot-water-wait-time-pipe-length-calculator/ ; https://www.plumbdeck.com/tools/hot-water-wait-time-calculator ; https://engineering.svegroup.net/calculators/hot-water-delivery-time ; https://www.diysmarthomehub.com/hot-water-wait-time-calculator/
- Drywall layout: https://drywallplanner.com/layout ; https://microplugins.app/drywall-calculator/ ; https://drywallscalculator.com/sheets/wall-drywall/ ; https://webcalculus.com/construction/drywall-calculator/ ; https://homdera.com/en/calculators/wall/drywall-calculator
- Tile layout: https://flooringscalculator.com/tile/tile-layout/ ; https://tilelayoutcalculator.com/ ; https://tiletotal.com/pages/tile-calculator
- Control joints: https://vibecalc.app/concrete-control-joint-calculator/ ; https://calculator.academy/concrete-control-joint-spacing-calculator/ ; https://countfolk.com/concrete-control-joint-layout-calculator/ ; https://concreteswift.com/concrete-control-joint-calculator/ ; https://thetoolmill.com/tools/concrete-control-joint-spacing-calculator
- Pipe expansion: https://ensign.software/free-calculators/pipe-thermal-expansion-calculator/ ; https://tools.mepbase.com/pipe-expansion-calculator
- Cable tray fill: https://fillsizer.com/calculators/cable-tray-fill ; https://zap.tools/tools/cable-tray-fill-calculator ; https://www.vajrainternational.com/tools/cable-tray-fill-calculator ; https://loadcairn.com/calculators/cable-tray-fill ; https://tools.mepbase.com/cable-tray-fill-calculator
- Pneumatic / receiver: https://toolnoza.com/tools/pneumatic-cylinder-air-consumption-calculator ; https://spacpneumatic.com/tools/air-consumption-calculator ; https://mechanicalgeek.com/pneumatic-cylinder-calculator/ ; https://machinecalcs.com/pneumatic-cylinder-air-consumption-calculator ; https://www.galco.com/engineering-calculators/air-receiver-tank-calculator ; https://rodlesspneumatic.com/resource-center/calculators/air-receiver-tank-sizing-calculator/
- CCTV: https://www.openworkstand.com/cctv-storage-calculator ; https://dhi-tech.com/tools/cctv-storage-calculator/ ; https://geratools.com/cctv-storage-calculator ; https://cctvcalculator.co.uk/ ; https://www.pgak.co.in/calculators/cctv-storage
- Prop slip: https://www.openworkstand.com/propeller-slip-calculator ; https://nrtechstudio.com/tools/prop-slip/ ; https://reuven.tools/tools/propeller-sizing/ ; https://www.mercuryracing.com/propellers-overview/prop-slip-calculator.html
- Heat shrink: https://nrtechstudio.com/tools/heat-shrink-size-calculator/ ; https://calculator.academy/heat-shrink-size-calculator/ ; https://www.hellermanntyton.com/in/competences/heat-shrink-tubing ; https://www.alphawire.com/en/resource-center/tools/heat-shrink-size-guide ; https://tonful.com/heat-shrink-tubing-size-guide-calculator/
- Ferrules: https://kkmsolutions.com/tools/wire-ferrule-calculator/ ; https://www.theconverterplace.com/wire-ferrule-size-converter/ ; https://termnex.com/wire-ferrule-selector/ ; https://www.commoncables.com/guides/bootlace-ferrule-size-chart
- Cable gland: https://tools.viox.com/cable-gland-size-calculator/
- Water heater recovery: https://boneyardtools.com/home/water-heater-recovery-calculator ; https://brixon.app/tools/water-heater-recovery-calculator ; https://calcimator.com/calculators/construction-diy/water-heater-recovery ; https://toolwasp.com/recovery-rate-calculator
- Curtains: https://fabricmeasure.com/calculators/curtain-fullness-calculator/ ; https://www.roomplot.com/free-tools/curtain-fabric-calculator ; https://www.gordana.app/en/calculators/curtain-fullness ; https://fabricmeasure.com/calculators/curtain-fabric-calculator/
- Drip flow: https://gardenfieldbook.com/drip-irrigation-zone-flow-calculator/ ; https://irrigationcalculators.com/calculators/drip/drip-zone-flow-calculator
- Speaker port: https://sonella.app/speaker-box-calculator ; https://www.unitjuggler.com/site-calc-audio-portedbox.html ; https://calculator.academy/port-length-calculator/ ; https://solvetutor.com/port-length/

### Work status and release safety
- Research and documentation only. No production code, calculator pages, formulas, metadata, category/catalog, navigation, related links, sitemap, GA4 configuration, implementation branch or preview changed.
- No production deployment or live-site modification occurred.
- This entry is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized.


## 2026-11-17 — US-only GSC opportunity check: existing near-page-one clusters remain observation-locked

### First-party US Search Console snapshot
- Ran a separate country-equals-`usa` report (not merely Pakistan-excluded) for property `sc-domain:zemtools.com`, Web search, **final** data, **2026-08-14 to 2026-11-14**.
- The query/page report returned **218 US query/page rows** and the US page report returned the site's current surfaced landing pages. The returned organic query/page rows recorded **zero clicks**; impressions and average positions are early visibility signals, not proof of organic traffic or stable rank.
- Strongest US-only existing-page clusters surfaced:
  - **Fence Calculator**: 25 page impressions, page average position **9.6**. Query examples: `wood fence material calculator` — 8 impressions, position **5.5**; `fence material and post calculator` — 6, position **7.8**; `how to calculate fence panels` — 3, position **5**; `quikrete fence post depth calculator` — 1, position **6**.
  - **Gravel Calculator**: 52 page impressions, page average position **14.0**. Query examples: `gravel calculator tons` — 20 impressions, position **10.5**; `gravel calculator in tons` — 11, position **9.8**; `gravel base calculator` — 10, position **5.3**; `coverage calculator for gravel` — 2, position **10.5**.
  - **Duplicate Line Remover**: 12 page impressions, page average position **10.5**. Query examples: `remove duplicate lines online` — 7 impressions, position **11.1**; `remove duplicate lines` — 3, position **11**; `duplicate line remover online` — 2, position **7.5**.
  - **Significant Figures**: the legacy `/calculator.html` and canonical `/calculator/` continue to show mixed query/page rows. `round to significant figures calculator` appeared once at position **9** on the legacy URL; `significant figures calculator` appeared twice at position **10.5** there, while the canonical URL has other weaker variants. Treat as a URL/query observation only; do not infer a new tool opportunity or reopen the recent canonical/precision work.
- Other one- or two-impression rows are too sparse to promote to a target. Pakistan traffic was excluded through country=`usa`, not `notEquals pak`; this is a genuinely US-only report.

### Public SERP/competitor check for surfaced clusters
This is a qualitative public-result check, not a location/device-controlled rank-tracker snapshot.

| Existing query cluster | Direct competitors observed | Assessment |
|---|---|---|
| Fence material / wood fence material | Current tools include Vegé Club and fieldcalc for post/rail/picket counts, plus RoviDev and MeasureIt with gates, costs, concrete/hardware or stain estimates. | The intent is commercially useful and the US GSC signal is real but small. Direct result coverage is strong; no new standalone URL is warranted. |
| Gravel tons / gravel base | CalculatorEver, TallyMaterials, Calcivia, DIYCalcLab, ToolsRuby, RightSums, TheGravelCalculators and others expose US/metric units, editable densities, compaction/waste, bag/truck/cost or supplier assumptions. | Many capable direct competitors cover the query family; no additional gravel sub-tool is justified. |
| Remove duplicate lines | Current direct tools include BelayTab, WerklyTools, Hirantha, MySafeInfo, AMTools, LocalTools, ToolPlank and others. Feature sets commonly include keep-first/last, unique/repeated-only views, case/space handling, file import/export and client-side privacy. | The query is near page one but current results are active and feature-complete. No duplicate utility or immediate repeat optimization is approved. |
| Significant figures | Current results include Toolipedia, Minitool, significantfigurescalculator.com, openWorkstand, UtilsWorld and other specialist tools with counting, rounding and arithmetic; some explain applied rules and precision limitations. | Current canonical/legacy URL observations are mixed, and the recent precision/canonical changes are under observation. No edit is approved. |

### Decision and next move
- The most useful discovery this pass was **not a new tool keyword**: the US-specific GSC data shows several existing page/query clusters nearer page one than the earlier blended non-Pakistan view made clear.
- However, Fence, Gravel, Duplicate Line Remover, Significant Figures, Time, Wire Size and Conduit Fill are explicitly listed in the main project observation register as recently changed/locked. This report is evidence to retain in the log, not permission to ignore their observation freezes. Do not touch their title, metadata, formulas, page copy, links or canonical handling in this pass.
- Competitor checks do not reveal an underserved second workflow for a new page. Keep these as watch signals only; require a larger repeat sample and non-zero clicks before claiming a reliable growth win.
- **Outcome: no new calculator or content URL approved; no existing page reopened.** Do not split fence post concrete, gravel tons, duplicate removal or sig-fig variants into separate pages.
- User's Top-10-first milestone remains: a stable non-branded US Top-10 query with actual organic clicks and successful tool use. Impressions alone are not the milestone.

### Public sources checked
- Fence: https://tools.vege.club/en/fence-calculator/ ; https://fieldcalc.net/fence-calculator ; https://rovidev.com/en/tools/fence-calculator/ ; https://measureit.net/fence/calculator/
- Gravel: https://www.calculatorever.com/gravel-calculator ; https://tallymaterials.com/gravel-calculator ; https://www.calcivia.com/gravel-calculator/ ; https://diycalclab.com/landscaping/gravel-calculator/ ; https://www.toolsruby.com/aggregate-tonnage-calculator ; https://rightsums.com/tools/gravel-calculator
- Duplicate lines: https://belaytab.com/tools/remove-duplicate-lines/ ; https://www.werklytools.com/en/remove-duplicate-lines ; https://hirantha.me/tools/remove-duplicate-lines ; https://www.mysafeinfo.com/tools/remove-duplicates ; https://amtools.in/tools/duplicate-line-remover.html ; https://toolplank.com/tools/remove-duplicate-lines/
- Significant figures: https://toolipedia.app/significant-figures-calculator ; https://minitool.io/tools/significant-figures-calculator ; https://significantfigurescalculator.com/ ; https://www.openworkstand.com/sig-fig-calculator ; https://utilsworld.com/sigfigs/

### Work status and release safety
- Research and documentation only. No website code, tool implementation, copy, metadata, category, navigation, sitemap, analytics setting, preview or production deployment changed.
- This entry is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized.


## 2026-11-17 — Math & Science category query review: Equation of Time is watchlist-only

### First-party US GSC evidence
- Separate country=`usa`, Web search, final data, **2026-08-14 to 2026-11-14** query/page report for `https://zemtools.com/math-science/` returned **9 rows**.
- Non-specific rows such as `is it calculator`, `0.03x0.03`, `how many times calculator`, `show work calculator` and generic addition/subtraction wording were not treated as tool opportunities.
- The only clear, narrow task term was `equation of time calculator`: **2 US impressions, 0 clicks, average position 10.5**, currently associated with the Math & Science category page rather than a dedicated tool.
- This is an extremely small first-party signal. It does not reveal monthly market volume and does not establish a stable page-one result. No paid keyword metrics or tools were used.

### Public SERP review
| Exact task | Current direct results | Decision |
|---|---|---|
| Equation of Time / solar-noon calculator | CalculatorLib provides a dedicated year-based equation-of-time and solar-noon tool with user-selected interval, annual graph/table, leap-year handling, formula and worked explanation. NOAA's Solar Calculator includes equation of time, solar declination, solar noon, sunrise/sunset and sun position, although NOAA states the tool is no longer actively maintained or supported. BirimCeviri has a city/longitude-based true-solar-time and local-mean-time calculator with equation of time, solar noon, time-zone and daylight-saving explanations. Paritian's solar-position tool also outputs equation of time, solar noon and shadow length. Solar-Noon.com offers an annual solar-noon table. | **WATCHLIST / NO-BUILD for now** — exact query has some US visibility but only two impressions and zero clicks; multiple live tools already directly serve the task. No two durable ZemTools differentiators over CalculatorLib/BirimCeviri/NOAA were established. Do not create a standalone URL from this signal. |

### Product distinction and safety
- This task is related to apparent vs mean solar time and the clock-time of solar noon, not ordinary elapsed-time arithmetic. It could fit Math & Science conceptually, but there is not enough demand or product-gap evidence to justify a build.
- CalculatorLib already covers the likely graph/year table differentiator; BirimCeviri handles the location/time-zone/DST conversion workflow. Merely combining these established features would not itself prove an attainable Top-10 opportunity.
- If this topic is ever reconsidered, first obtain a larger repeat GSC sample and identify a precise search task still not served. Any solar position claims must state algorithm accuracy and limitations; NOAA marks its older tool unsupported, so do not present its results as independently validated current ephemeris output.
- **Outcome: no new tool, URL, or category copy change approved.** No changes to Time Calculator or Math & Science page were made.

### Public sources checked
- CalculatorLib: https://calculatorlib.com/solar-noon-equation-of-time-calculator
- NOAA Solar Calculator and support notice: https://www.gml.noaa.gov/grad/solcalc/
- BirimCeviri Solar Time Calculator: https://www.birimceviri.app/en/solar-time-calculator
- Paritian Sun Position and Shadow Length Calculator: https://www.paritian.com/en/tools/sun-position-calculator/
- Solar Noon annual table: https://www.solar-noon.com/

### Work status and release safety
- Research and documentation only. No implementation, category/page content, metadata, navigation, sitemap, analytics setting, preview or production deployment changed.
- This entry is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized.


## 2026-11-17 — Fresh US keyword screen: greenhouse, irrigation, compost and equestrian tasks

### First-party US Search Console checks
- Screened new task families outside prior no-build batches: greenhouse fan sizing, greenhouse ventilation, horse stall bedding, horse arena footing, sprinkler catch-can tests, irrigation uniformity, compost C:N mixing, grow-tent ventilation, raised-bed soil and poultry-house ventilation.
- Connected Search Console property: `sc-domain:zemtools.com`; country exactly `usa`; Web search; final data for **2026-08-14 to 2026-11-14**.
- All 15 targeted query filters returned zero rows: `greenhouse ventilation`, `greenhouse fan sizing`, `horse stall bedding`, `horse arena footing`, `catch-can test`, `irrigation uniformity`, `compost C:N ratio`, `grow tent ventilation`, `raised bed soil`, `poultry coop ventilation`, `poultry fan calculator`, `poultry ventilation calculator`, `broiler minimum ventilation`, `cooling pad area calculator` and `horse arena footing calculator`.
- These zero rows indicate no surfaced ZemTools US query evidence for these phrases during this 90-day period; they do not establish zero US market demand. No search volume, KD, CPC or rank probability is asserted. No paid tools/credits were used.

### Public-result competition and decision

| Candidate task | Current direct tools / authoritative support | Decision |
|---|---|---|
| Greenhouse ventilation / exhaust fan sizing | GreenhouseSetup and Calculator Academy both provide current CFM calculators. Calculator Academy already includes interior dimensions and average height, seasonal/winter airflow, intake free-area/louver sizing, HAF circulation fans, elevation and editable assumptions. UMass Extension documents seasonal air-exchange and intake-area requirements. | **NO-BUILD** — the likely differentiators are already present in direct calculator results; design assumptions and fan performance at static pressure need manufacturer validation. |
| Sprinkler catch-can precipitation and uniformity test | IrrigationCalculators has dedicated catch-can precipitation-rate and low-quarter DU/CU calculators with run-time multiplier; it also has a separate distribution-uniformity calculator, updated September 28, 2026. LegitLads provides a live grid, CU, DU, scheduling coefficient and extra runtime; OSU's AHGRI Lab offers a multi-calculator irrigation measurement suite. USDA NRCS and STMA provide recognized manual calculation methods. | **NO-BUILD** — several direct, current tools cover data entry, uniformity, precipitation and scheduling. The result set includes specialist irrigation expertise; no meaningful unserved workflow remains. |
| Compost carbon:nitrogen mix | Compost Check offers weight and volume ratios; compost.tools exposes 45+ feedstocks, dry-weight basis and moisture; Simplified.tools offers multi-material mixing, moisture, target repair/addition mass and clear dry-matter arithmetic; BentoUtils also covers ingredients and target C:N guidance. | **NO-BUILD** — multiple exact calculators cover blend composition, moisture and corrective additions; exact material C/N values vary with feedstock source and moisture, so a simplistic preset tool would not outperform. |
| Horse stall bedding first fill and replenishment | The Farm Mill estimates first-fill loose volume/bags; MyHorseBase estimates monthly bales, weight and cost by stall count/mucking method; Rural Calc covers bedding type/absorbency, mat vs bare floor, expanded bag volume, turnout, mucking, stall count, weekly/monthly use, pallet quantities and cost. | **NO-BUILD** — direct tools already cover both first fill and the wider operating-cost workflow; Rural Calc is particularly comprehensive and explains compressed vs expanded bag volume. |
| Horse arena footing volume and material cost | ArenaFiber, HorseCalcs, AggregateCalc, Calcimator and SandCalculators already estimate area, depth, volume, material weight/tonnage, additives, compaction/settling, sub-base, trucks and sometimes costs. Penn State Extension explains why material particle size, dust and footing characteristics matter. | **NO-BUILD** — multiple direct tools are present. Generic density assumptions would be misleading for a performance-sensitive footing material; use supplier-specific data and expert assessment. |
| Poultry tunnel ventilation, minimum fan runtime and cooling-pad area | E-Cool supplies a live poultry fan/pad calculator; Aviagen/Ross handbooks describe bird-age/weight minimum ventilation and timer duty-cycle calculations; Ontario and Mississippi State Extension explain fan capacity, tunnel velocity, static pressure and fan runtime; UGA provides a cooling-pad design spreadsheet. | **NO-BUILD** — online and specialist reference coverage exists, while flock-age/weight, house leakage, static pressure, pad resistance and actual fan curves create material animal-welfare / engineering risks. A generic tool must not imply a safe ventilation prescription. |
| Grow-tent ventilation and raised-bed soil volume | Exact and broad result sets contain dedicated calculators and guides; these topics are close to already crowded gardening, volume and greenhouse calculation intents. | **NO-BUILD** — no distinct two-feature gap was identified; do not add thin variants of generic CFM or soil-volume arithmetic. |

### Interpretation
- The guide/manual hypothesis was again falsified in the stronger exact-task result sets: specialist calculators now exist for greenhouse ventilation, catch-can irrigation audits, compost mixing, horse bedding and arena footing.
- Poultry ventilation has a legitimate hand-calculation workflow in extension and breeder publications, but a calculator that omits static pressure, fan curves, flock-specific minimum rates and pad resistance could produce an unsafe operating target. This does not meet ZemTools' quality gate.
- The equestrian ideas are a category-fit concern as well as competitive: there is no established Agriculture/Animal category in the sitemap, and adding a new category for an unproven query would dilute the current four-category structure.
- **Outcome: NO NEW TOOL APPROVED from this batch.** No new calculator URL or category is justified. Keep the Top-10-first gate unchanged.

### Public sources checked
- Greenhouse: https://greenhousesetup.com/calculators/greenhouse-ventilation-cfm-calculator/ ; https://calculator.academy/greenhouse-fan-sizing-calculator/ ; https://www.umass.edu/agriculture-food-environment/greenhouse-floriculture/fact-sheets/ventilation-for-greenhouses
- Irrigation: https://irrigationcalculators.com/calculators/sprinklers/catch-can-test-calculator ; https://irrigationcalculators.com/calculators/sprinklers/distribution-uniformity-calculator ; https://www.legitlads.com/hub/tools/farming-hub/water-irrigation/sprinkler-catch-can-uniformity-calculator/ ; https://osuagrohydrology.com/pages/irrigation-calculators ; USDA-NRCS Irrigation Guide Chapter 15: https://www.canr.msu.edu/uploads/236/43605/USDA-NRCS-IrrigationGuide-Chapter15.pdf ; STMA irrigation audit: https://www.stma.org/wp-content/uploads/2019/09/Conducting-an-Irrigation-Audit-STMAInstitute-logo.pdf
- Compost: https://www.compostcheck.com/tools/hot-composting/cn-ratio-mix-calculator ; https://www.compost.tools/cn-ratio ; https://www.simplified.tools/calculate_compost_cn_ratio ; https://bentoutils.com/apps/compost-ratio-calculator/ ; UCANR recipe math: https://ucanr.edu/sites/default/files/2022-04/366931.pdf
- Horse bedding: https://thefarmmill.com/tools/horse-stall-bedding-calculator ; https://myhorsebase.com/tools/stall-bedding-calculator ; https://ruralcalc.com/horse-bedding-calculator/
- Horse arena: https://arenafiber.com/technical-resources ; https://horsecalcs.com/barn/arena-sand-calculator/ ; https://aggregatecalc.com/horse-arena-sand-calculator/ ; https://calcimator.com/calculators/sports-recreation/arena-footing ; https://sandcalculators.com/horse-arena-sand-calculator/ ; Penn State Extension: https://extension.psu.edu/riding-arena-footing-material-selection-and-management
- Poultry: https://ecool.in/tools/poultry-fan-calculator/ ; Aviagen/Ross handbook example: https://www.rosspoultrybreeders.co.za/downloads/breeder/Aviagen_Ross_PS_Handbook_2023_Interactive_EN.pdf ; Ontario ventilation guide: https://www.ontario.ca/page/tunnel-ventilation-livestock-barns-and-without-evaporative-cooling ; Mississippi State minimum ventilation: https://www.accessibility.extension.msstate.edu/publications/minimum-ventilation-can-challenge-broilers ; UGA cooling-pad spreadsheet: https://www.poultryventilation.com/resources/evaporative-cooling-pad-design-spreadsheet/

### Work status and release safety
- Research and documentation only. No website code, tool pages, formulas, metadata, category/catalog, navigation, sitemap or analytics setting changed.
- No feature branch for implementation, preview approval or production deployment was created or performed.
- This entry is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized.


## 2026-11-17 — Fresh US screen: developer security and energy-cost workflows

### First-party US Search Console checks
- Screened new Digital & Developer and Energy & Electrical task families: CSV formula-injection scanning/sanitizing, CSP/SRI hash generation, UPS battery runtime, generator fuel/runtime, EV charging cost and commercial demand-charge analysis.
- Connected Search Console property: `sc-domain:zemtools.com`; country exactly `usa`; Web search; final data for **2026-08-14 to 2026-11-14**.
- All 10 targeted query filters returned zero rows: `csv formula injection`, `csv injection`, `spreadsheet formula injection`, `CSP hash`, `SRI hash generator`, `UPS runtime calculator`, `UPS battery runtime`, `generator runtime calculator`, `generator fuel consumption` and `portable power station runtime`.
- Zero rows mean no surfaced ZemTools US query evidence for these exact filters in the selected 90-day window; they do not indicate zero search demand in the wider US market. No search volume, KD, CPC or ranking probability is claimed. No paid tools/credits were used.

### Public-result checks — no candidate qualified
This is a qualitative public-result screen, not a location/device-controlled rank-tracker report.

| Candidate task | Current direct-result landscape | Decision |
|---|---|---|
| CSV formula-injection scanner / sanitizer | CleanYourDataset, SimpleVerifier, NoAtMark and ToolHub already provide local CSV detection/sanitization; broader ToolFoundry CSV validator detects formula-injection risks with structure and column inspection. OWASP warns that no single escaping strategy is universally safe across spreadsheet products and imports, and that CSV quoting, delimiter/quote handling, control characters and Excel re-open behavior matter. | **NO-BUILD** — several exact direct tools exist, and security claims require nuanced per-application handling. Do not market a simplistic prefixer as universally safe. |
| CSP inline hash generator / SRI hash generator | OpenWorkstand, HeaderHawk, Script Sentinel, CentralCSP, WebOps, 1234.nu, SecuriTool and ToolzBelt provide CSP hashes; CentralCSP and HeaderHawk also expose SRI hash workflows. | **NO-BUILD** — exact search intent is already covered by numerous browser-local specialist tools. |
| UPS / battery backup runtime estimate | CyberPower offers model-specific tested runtime curves; Normal Tools and Toolstic offer general battery-voltage/Ah/load/efficiency/usable-capacity estimates. Both explain nonlinear discharge, battery age, cutoff and environmental limitations. | **NO-BUILD** — the general workflow already has direct competitors, while OEM curves and battery chemistry matter for a credible model. Avoid pretending linear Wh/load is an accurate UPS discharge curve. |
| Generator fuel consumption / outage runtime | GeneratorRuntime.com uses quick estimates, verified model data and manufacturer data; Spark Powered, Voltfield, AllThingsN and A2Z Tools cover tank size, fuel type, load factor, manufacturer rates, runtime, gallons/litres per hour and/or cost per kWh. Calcpanel and CalculatorHub add load-based fuel modelling and safety notes. | **NO-BUILD** — multiple recent direct calculators cover simple and advanced cases. A generic average consumption factor would not outperform model-specific published curves. Generator safety and fuel assumptions require clear caveats. |
| EV charging cost | WattHourLab, WebKitool, UtilsWorld, ToolFigure and Calxo already calculate charge energy/cost, charging efficiency/losses, cost per distance/month and petrol comparison. The surfaced public examples are recent and have transparent assumptions. | **NO-BUILD** — strong direct competition and frequently refreshed result pages; no unique ZemTools workflow identified. |
| Commercial electricity demand charge | Commercial Energy Advisors and PowerCost Lab model demand charges and ratchet floors; Countfolk separates energy/demand charges and estimates reduction savings; Ihuapower models battery peak-shaving; D-Central and Dear Calculator provide broader load-factor or payback views; TexasElectricityRatings has tariff/ratchet inputs. | **NO-BUILD** — current results already offer billed peak, $/kW rate, ratchet, load reduction, savings, and sometimes battery shaving or payback. Tariff-specific intervals and ratchet rules prevent safe generic bill promises. |

### Important accuracy / safety notes
- OWASP documents CSV/formula injection as a real spreadsheet-opening risk and notes edge cases around formula prefix characters, field separators, quoting and control characters. Its guidance explicitly says there is no universal safe CSV sanitization strategy for every spreadsheet and downstream consumer. The correct output depends on intended spreadsheet applications and whether the CSV is later re-imported programmatically.
- UPS runtime is nonlinear and depends on chemistry, discharge rate, temperature, battery age, inverter overhead and manufacturer cutoff curves; model-specific runtime data should take precedence over a generic formula.
- Generator runtime must be based on the maker's fuel-consumption figures at the expected load or clearly labelled planning estimates. Do not encourage indoor operation or unsafe refueling.
- Demand charges depend on tariff-defined demand intervals, ratchets, seasonal or coincident-peak rules and billed-demand definitions. A simple monthly kWh-only model cannot represent them.

### Decision
- **Outcome: NO NEW TOOL APPROVED from this batch.** Do not create CSV formula-injection, CSP/SRI hash, UPS runtime, generator fuel/runtime, EV charging cost or commercial demand-charge URLs based on the current free evidence.
- The result does not prove zero demand; it proves only that no ZemTools US query signal surfaced in the selected GSC window and direct competition is already substantial.
- Preserve the four-category balance. Do not introduce a new security/energy subcategory around one unsupported query.
- Continue the Top-10-first gate: precise query/task, first-party signal where available, live direct-result comparison, reliable source/formula and two durable user-facing advantages. Keep no-build when any critical gate fails.

### Public sources checked
- CSV sanitizer tools: https://www.cleanyourdataset.com/tools/csv-formula-sanitizer ; https://simpleverifier.com/tools/csv-formula-injection-sanitizer ; https://noatmark.com/tools/csv-injection-sanitizer/ ; https://toolhuben.com/en/csv-formula-injection-scanner/ ; https://www.toolfoundry.app/file-tools/csv-structure-checker
- OWASP CSV injection guidance: https://owasp.org/www-community/attacks/CSV_Injection ; https://owasp.github.io/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Injection/21-CSV_Injection/
- CSP/SRI tools: https://www.openworkstand.com/csp-script-hasher ; https://headerhawk.com/tools/hash-generator/ ; https://script-sentinel.com/csp-hash-generator ; https://centralcsp.com/en/tools/csp-hash/ ; https://webops.tools/security/csp-hash-generator ; https://toolzbelt.com/csp-hash-generator.html ; https://textarray.com/subresource-integrity-generator
- UPS runtime: https://www.cyberpowersystems.com/tools/runtimes/ ; https://www.normaltools.com/tools/ups-runtime-calculator ; https://toolstic.net/electrical-electronics-tools/ups-runtime-calculator/
- Generator runtime: https://generatorruntime.com/how-it-works ; https://sparkpowered.com/generator-runtime-calculator ; https://voltfield.org/calculators/generator-runtime.html ; https://allthingsn.com/tools/generator-runtime-calculator/ ; https://a2z.tools/generator-fuel-consumption-calculator ; https://calcpanel.com/tools/generator-fuel-runtime ; https://calculatorhub.com/tools/generator-fuel-runtime-calculator/
- EV charge cost: https://watthourlab.com/tools/ev-charging-cost-calculator/ ; https://webkitool.com/calculators/ev-charging-cost-calculator ; https://utilsworld.com/evchargecost/ ; https://toolfigure.com/text-utility/ev-charging-cost-calculator/ ; https://www.calxo.ai/ev-charging-cost-public-station-calculator
- Demand charges: https://commercialenergyadvisors.com/tools/demand-charge-calculator/ ; https://powercostlabs.com/calculators/demand-charge/ ; https://countfolk.com/electricity-demand-charge-calculator/ ; https://www.ihuapower.com/tools/demand-charge-calculator ; https://d-central.tech/commercial-demand-charge-calculator/ ; https://dearcalculator.com/business/commercial-demand-charge-calculator/ ; https://www.texaselectricityratings.com/commercial-electricity/tools/demand-charges-explained

### Work status and release safety
- Research and documentation only. No website code, tool logic, formulas, metadata, sitemap, category/catalog, navigation, related links, GA4 setting, implementation branch or preview changed.
- No production deployment or live-site modification occurred.
- This record is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized.


## 2026-11-17 — Fresh US screen: finishing, ventilation and building-detail calculators

### First-party US Search Console checks
- Screened additional exact tasks not represented in the recent batches: drywall corner-bead stock planning, speaker-wire loss/gauge, house-wrap roll quantity and lap geometry, attic/crawl-space ventilation area, deck-baluster spacing, dryer-duct equivalent length, deck-ledger fastener spacing and blown-in insulation bag quantity.
- Connected Search Console property: `sc-domain:zemtools.com`; country exactly `usa`; Web search; final data for **2026-08-14 to 2026-11-14**.
- All nine targeted query filters returned **0 rows**: `corner bead`, `speaker wire gauge`, `house wrap calculator`, `attic ventilation`, `deck railing baluster`, `dryer vent length`, `crawl space ventilation`, `deck ledger bolt` and `blown in insulation`.
- This records no surfaced ZemTools US query evidence for these strings during this period, not zero market-wide demand. No volumes, KD, CPC or ranking probabilities were asserted. No paid tools or credits were used.

### Public competitor screen — no new tool qualified
This is a qualitative public-result check, not a stable, location/device-controlled rank-tracker snapshot.

| Candidate task | Current direct-result landscape | Decision |
|---|---|---|
| Drywall corner-bead stick count / offcut plan | DrywallPlanner handles multiple outside corners, returns, openings, soffits and offcut reuse; drywallscalculator has detailed bead-piece, splice and fastener planning; BuildMeter and MeasureNest cover stock length, waste and fasteners; Homemeasurelab, Construction Calculator USA and CalcBlueprint also target the exact task. | **NO-BUILD** — unusually crowded exact-intent SERP, including detailed cut planning. |
| Speaker-wire gauge by length, impedance and loss | DomuLab, The Audio Collective, Ohmpal, Speakers Guru, CinemaConfig and Producer Society provide direct loss/gauge tools; some add multi-run lists, in-wall ratings, cable material and cost. | **NO-BUILD** — direct specialist saturation and close overlap with existing Wire Size Calculator; do not create a duplicate URL. |
| House-wrap rolls / lap allowance | SidingCalcs and Calculator Academy calculate coverage, wall dimensions, openings, overlap and rolls; TryBuildCalc adds course geometry, vertical lap, piece pooling and bin-packing roll usage. | **NO-BUILD** — several direct calculators already address basic and advanced material planning. |
| Attic ventilation net-free area / soffit-ridge balance | CalcBuilt, HomeEquityMath and ToolsAA provide IRC ratio, NFA, vent count, ridge/soffit split and product-specific hardware options. | **NO-BUILD** — multiple direct tools cover the core calculation; local adopted code and manufacturer NFA govern. |
| Deck railing / baluster spacing | DeckHelm, Toolwick, Handyman Toolkits and FreeDeckBoardCalculator offer code-gap checks, evenly spaced balusters, per-run layout, mark-out dimensions, cut/order quantities and visualization; an additional page displays a formula but has its own calculator switched off. | **NO-BUILD** — multiple capable interactive tools directly serve the task, including detailed layout planning. |
| Dryer exhaust duct equivalent-length check | Reuven Engineering Tools, HomeEquityMath, CalculateThis and other current results implement IRC fitting deductions, straight run, manufacturer limits and pass/fail breakdowns. | **NO-BUILD** — several exact-code tools exist; code version, local adoption and appliance listing require careful qualification. |
| Crawl-space ventilation / sealed-space fan sizing | HomeEnergyDecisions exposes IRC R408 vent NFA/count for vented spaces and a separate fan airflow estimate for sealed spaces; exact result set also includes broader foundation moisture/encapsulation guidance. | **NO-BUILD** — at least one current direct calculator already combines the obvious branches, and humidity/ground moisture/local code complicate generic prescriptions. |
| Deck-ledger bolt / lag-screw spacing | DeckMath and Toolwick offer IRC R507.9.1.3 fastener spacing; DeckMath further lists snow load, framing type, multiple fastener options, edge/end distances, row staggering, flashing and bill-of-materials; other results include current table calculators and charts. | **NO-BUILD** — direct engineering/code tools exist and the subject is structural-safety sensitive; an inaccurate generic output could be dangerous. |
| Blown-in insulation bag count by coverage and target R-value | InsulationMath has a direct bag calculator that correctly makes product bag-chart coverage at the chosen R-value the controlling input, explains settled thickness and waste, and links ENERGY STAR / NRCan guidance. | **NOT QUALIFIED / WATCH ONLY** — one current exact direct calculator surfaced in this pass and no ZemTools US query signal exists. Without a validated, product-specific coverage database or a clear second differentiator, do not build a generic bag-count clone. |

### Interpretation and decision
- Many apparently narrow construction jobs now have newly updated specialist pages with more than area-only arithmetic: corner-bead tools handle offcuts, deck rails output mark-out plans, house-wrap tools account for physical course laps, and vent tools map outputs to product NFA.
- The one comparatively less crowded idea, blown-in insulation bag count, is still not a qualified opportunity. Bag coverage is product- and R-value-specific, and the competitor already instructs users to copy the actual bag chart rather than rely on a generic default. There is no measured US demand signal or second durable advantage.
- **Outcome: NO NEW TOOL APPROVED from this batch.** Do not create corner-bead, speaker-wire, house-wrap, attic/crawl-space vent, deck-baluster, dryer-duct, ledger-fastener or blown-in-insulation pages from these results.
- Do not reopen the Wire Size, Deck Joist Blocking or other existing/locked calculator pages based on related query ideas. Keep the project's four-category balance and Top-10-first standard.
- Continue to seek a stable, non-branded US Top-10 query with actual clicks and verified tool use; impressions alone are not the milestone.

### Public sources checked
- Corner bead: https://drywallplanner.com/corner-bead-calculator ; https://drywallscalculator.com/finishing/corner-bead/ ; https://buildmeter.net/drywall-corner-bead-calculator/ ; https://www.measurenestpro.com/calculator/drywall-corner-bead-calculator ; https://homemeasurelab.com/calculators/drywall-corner-bead-calculator/ ; https://constructioncalculatorusa.com/drywall-corner-bead-calculator/ ; https://calcblueprint.com/corner-bead-calculator/
- Speaker wire: https://www.domulab.com/en/blog/speaker-cable-calculator/ ; https://www.theaudiocollectivetx.com/tools/speaker-wire-gauge-calculator ; https://ohmpal.com/en/speaker-wire-gauge-calculator/ ; https://speakersguru.com/tools/speaker-wire-gauge-calculator/ ; https://cinemaconfig.com/tools/speaker-wire
- House wrap: https://sidingcalcs.com/calculators/house-wrap-calculator/ ; https://calculator.academy/house-wrap-calculator/ ; https://trybuildcalc.com/calculators/house-wrap-calculator
- Attic vents: https://www.calcbuilt.com/attic-ventilation-calculator/ ; https://homeequitymath.com/attic-ventilation-calculator ; https://toolsaa.com/tools/attic-ventilation-calculator
- Deck railing: https://www.deckhelm.com/calculators/deck-railing-calculator ; https://toolwick.com/deck-railing-baluster-spacing-calculator/ ; https://handymantoolkits.com/en/tools/deck-railing-calculator ; https://freedeckboardcalculator.com/deck-railing-calculator/
- Dryer duct: https://reuven.tools/tools/dryer-duct-length/ ; https://homeequitymath.com/dryer-vent-length-calculator ; https://calculatethis.net/dryer-vent-length/
- Crawl space: https://homeenergydecisions.com/tools/crawl-space-ventilation-calculator
- Ledger fasteners: https://deckmath.com/calculators/ledger-bolt-calculator ; https://tylerbarndominiums.com/barndominium-deck-ledger-bolt-spacing-calculator/ ; https://toolwick.com/deck-ledger-board-lag-bolt-calculator/
- Insulation: https://insulationmath.com/blown-in-insulation-calculator/

### Work status and release safety
- Research and documentation only. No website code, tool implementation, formulas, metadata, catalogue, category, navigation, sitemap, analytics setting, preview or production deployment changed.
- No feature implementation branch was created. No existing page was reopened.
- This record is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized.


## 2026-11-17 — Fresh US task screen: tree protection, soil testing, finishing and developer workflows

### First-party US Search Console checks
- Screened the following task families outside the prior no-build batches: US critical-root-zone/tree-protection radius, double-ring infiltrometer result analysis, rain-garden runoff sizing, joint-compound quantity by finish level, spray-foam board-feet and kit yields, lumber board-foot cut-list purchasing, guitar-string tension, OpenAPI breaking-change comparison, and bulk URL slug collision handling.
- Connected Search Console property: `sc-domain:zemtools.com`; country exactly `usa`; Web search; final data for **2026-08-14 to 2026-11-14**.
- Initial and exact follow-up filters covering tree root protection/TPZ/CRZ/DBH, soil infiltration/double-ring, rain garden, joint compound/drywall mud, spray foam, lumber board feet, guitar string tension, OpenAPI diff, JSON schema sample generation and URL slug bulk each returned **0 rows**.
- These zero rows indicate no surfaced ZemTools US query evidence for the tested strings in this 90-day window. They do not demonstrate zero market demand. No exact search volume, keyword difficulty, CPC or ranking probability is asserted. No paid metrics or third-party paid service was used.

### Public-result competitor review — no candidate qualified
This is a qualitative public-result check, not a stable, location/device-controlled rank-tracker snapshot.

| Candidate task | Current direct-result coverage | Decision |
|---|---|---|
| US Critical Root Zone / Tree Protection Zone calculator | Rough Logic has a dedicated ANSI A300 / CRZ radius-and-area tool; Semplr exposes both ISA-style 1 ft/in and USDA 1.5 ft/in approaches plus dripline comparison; FastCalc adds proposed-work encroachment area; Virginia Tree Care has DBH, species tolerance and soil-condition selectors. Extension guidance notes that radius multipliers vary with species, soil and local rules, and dripline may also need comparison. | **NO-BUILD** — the exact US use case already has several calculator tools with the plausible differentiators. A universal standard would be unsafe; any tool would need explicit method and arborist/local-authority caveats. |
| Double-ring infiltrometer / soil infiltration-rate calculator | Rispri Labs calculates interval and steady rates, cumulative infiltration and unit conversions; Nextritech fits the whole intake curve and projects the time to infiltrate a target depth; OpenStemLab offers an interactive Kostiakov-model lab. ASTM D3385 outlines method applicability and explicitly cautions that the test does not directly determine hydraulic conductivity. | **NO-BUILD** — two dedicated current field-data calculators plus an interactive model already cover the task. Do not market infiltration rate as hydraulic conductivity or extend a fitted curve without caveats. |
| Rain-garden sizing from catchment, rainfall and soil | UConn's Rain Garden App has a state/soil/rainfall-based sizing form; SpawnUSA offers runoff volume and area using catchment, surface coefficient, design storm, measured infiltration, ponding depth and drawdown time; conservation districts provide spreadsheet/manual calculators. | **NO-BUILD** — location- and rainfall-sensitive public tools already cover the core sizing workflow; local design criteria and infiltration testing need to remain explicit. |
| Drywall joint-compound / mud quantity by finish level | MoneyDeck calculates area, finish level, containers, tape and corner bead; DrywallCalculator splits compound by each finishing pass and container type using manufacturer coverage; HardHatCalc includes sheet count, butt joints, tape, corner bead and material cost; SwiftTools estimates gallons, bucket count and tape rolls. | **NO-BUILD** — multiple exact current tools already cover even pass-level quantities and product containers. |
| Spray-foam board-feet / kit / drum-set estimator | Calcs24 has manufacturer-specific kit yields/R-values from data sheets; Spray Foam Engineers includes openings, user-entered yield and waste; Handyman Toolkits pools multiple surfaces/depths by foam chemistry and rounds each chemistry's kits separately; YardsNeeded exposes kit tables and theoretical yield limitations. | **NO-BUILD** — more than one current calculator covers the likely differentiators, including manufacturer data and separate open/closed-cell kit pools. Actual yield loss is product/application dependent. |
| Board-foot / lumber cut-list yield calculator | ChiselJobs and SBFS both support multi-row cut lists, waste, cost and volume/metric conversion. | **NO-BUILD** — exact buy-list workflow is already served by current cut-list tools. |
| Guitar-string tension and tuning comparison | GuitarTunerLab provides per-string and total tension plus side-by-side setup comparisons and instrument-range warnings; Gera Tools adds reverse gauge selection for a target tension and common tuning presets. | **NO-BUILD** — specialist tools already provide both forward and reverse design workflows. |
| OpenAPI specification diff / breaking-change report | AtoZ Tools covers endpoint/parameter/response changes; A2Z Tools classifies breaking/non-breaking changes, resolves local refs and exports a consumer summary; oasdiff provides breaking changes, raw diff and changelog in multiple formats, with CLI/GitHub integration. | **NO-BUILD** — mature direct tools cover the obvious differentiators. |
| Bulk URL slug generation / collision prevention | ThisTool offers bulk conversion, transliteration, CSV/JSON export, duplicate handling and redirect generation; TinyToolz offers collision detection, duplicate slug suffixing and local processing. | **NO-BUILD** — the core bulk publishing workflow is already well covered. |

### Interpretation and decision
- The apparently sparse tree-root and soil-infiltration tasks were not genuine gaps: the first has dedicated US tools and method variants, while the second has multiple live double-ring tools with interval/cumulative readings and model fitting.
- Technical accuracy is particularly material for both: root-zone radius methods differ between arboricultural standards, local ordinances, species and soil; ASTM D3385 states that a double-ring infiltration result is not directly a hydraulic conductivity measurement.
- Spray foam, drywall mud and lumber all appeared as ordinary quantity calculators but current specialist competitors already use the more useful dimensions (manufacturer yield, finish passes, chemistry pools, cut lists and waste).
- **Outcome: NO NEW TOOL APPROVED from this batch.** Do not create tree-protection, infiltrometer, rain-garden, joint-compound, spray-foam, board-foot, guitar-tension, OpenAPI-diff or slug-collision pages from these results.
- Continue the Top-10-first standard: proven user task, credible US demand, direct SERP weakness, reliable methodology and at least two durable user-facing advantages. Zero GSC rows plus a competitive SERP means no-build; do not invent monthly volumes or ranking odds.

### Public sources checked
- Tree protection: https://roughlogic.com/tools/tree-protection-zone/ ; https://semplr.com/tools/tree-protection-zone-calculator/ ; https://fastcalc.us/garden/critical-root-zone/ ; https://virginiatreecare.com/tree-calculators/ ; OSU Extension: https://extension.oregonstate.edu/catalog/em-8994-protecting-trees-construction-development-sites ; Mississippi State Extension: https://extension.msstate.edu/sites/default/files/document/2026-01/P2339_web.pdf
- Double-ring infiltration: https://www.risprilabs.com/tools/infiltration-rate-calculator ; https://nextritech.com/calculators/agriculture/infiltration-rate-calculator/ ; https://openstemlab.org/agricultural-engineering/double-ring-infiltrometer-kostiakov-infiltration/ ; ASTM D3385: https://store.astm.org/d3385-09.html ; Minnesota Stormwater Manual: https://stormwater.pca.state.mn.us/determining_soil_infiltration_rates
- Rain gardens: https://rgapp.nemo.uconn.edu/pages/sizing_calculator ; https://raingardens.spawnusa.org/calculating-stormwater-runoff ; UConn method: https://nemo.uconn.edu/raingardens/sizing/
- Joint compound: https://moneydeck.io/tools/joint-compound-calculator ; https://drywallscalculator.com/finishing/joint-compound/ ; https://hardhatcalc.com/calculators/materials/drywall-joint-compound-calculator ; https://swiftoolsapp.com/joint-compound-coverage-calculator/
- Spray foam: https://calcs24.com/spray-foam-insulation-calculator/ ; https://sprayfoamengineers.com/pages/spray-foam-calculator ; https://handymantoolkits.com/en/tools/spray-foam-calculator ; https://yardsneeded.com/spray-foam-calculator/
- Lumber: https://chiseljobs.com/tools/board-foot-calculator ; https://sbfs.co/tools/board-foot-calculator
- Guitar tension: https://www.guitartunerlab.com/tools/string-tension-calculator ; https://geratools.com/guitar-string-tension-calculator
- OpenAPI: https://atoztools.pro/tools/openapi-specification-diff-checker/ ; https://a2z.tools/openapi-specification-diff-checker ; https://www.oasdiff.com/diff
- Slugs: https://thistool.com/tool/slug-generator ; https://tinytoolz.app/slug-collision-checker/

### Work status and release safety
- Research and documentation only. No website code, formulas, tool pages, metadata, category/catalog, navigation, sitemap or analytics setting changed.
- No implementation branch, preview or production deployment created/performed. Existing pages remain in their observation locks.
- This entry is appended to the existing documentation-only Top-10-first PR #105 branch. PR #105 remains open and unmerged; production deployment remains unauthorized.
