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


# 2026-11-18 — Google ranking competitiveness framework (master-plan addition)

## Purpose
Use a repeatable, evidence-led process to improve the chance that a ZemTools page can move from deep search results toward page one. Google does not publish a fixed ranking formula, exact signal weights, or a guaranteed route from position 50 to top 5. The framework below is an opportunity and quality-control process, not a ranking guarantee.

## Ranking opportunity workflow — required before new tools or page-level SEO work

1. **Identify the exact search task and intent.** Group closely related queries that express the same user job. Inspect what Google actually returns (calculators, guides, product pages, videos, local results, etc.). A page must solve the same task searchers are trying to complete; a keyword phrase alone is not sufficient.
2. **Audit the real page-one competition.** Inspect direct competitors, not just domain names or headline snippets. Record what each result does well, the inputs/outputs and assumptions it supports, who it serves, how current/reliable it is, and what meaningful user problem remains unsolved. A low-looking domain authority or a weak snippet is not proof of an easy SERP.
3. **Require one real user-facing edge, not a two-advantage hurdle.** A single meaningful advantage over relevant page-one results is enough to keep a candidate under active consideration. Examples include a weak or incomplete direct result, a gated/non-functional public calculator experience, a missing user step, a more useful workflow, or materially clearer validated calculations. A second advantage is welcome but is no longer mandatory. Small search volumes and long-tail terms are acceptable; there is no fixed minimum-volume threshold when exact intent and credible demand signals exist.
4. **Prove usefulness, accuracy and trust.** Show the formula/method, units, assumptions, limits, worked examples and credible references where relevant. Test normal, boundary, invalid and conversion cases. For electrical, structural, financial, health or other high-impact topics, apply a stricter evidence and subject-matter review boundary; do not present an estimator as professional design/code approval.
5. **Pass technical eligibility and usability checks.** Ensure the intended canonical URL is indexable, fetchable and internally discoverable through crawlable links; use descriptive anchor text; avoid accidental noindex, canonical and redirect conflicts; keep the tool operable on mobile, secure and accessible. Monitor Core Web Vitals and overall page experience, but do not chase a perfect score as a substitute for relevance or usefulness. Technical eligibility is a hygiene gate, not a top-five guarantee.
6. **Build relevant internal discovery and genuine authority.** Link from pages that genuinely help the same user journey, using natural contextual anchor text. Earn legitimate, relevant citations/mentions by publishing useful original work and participating appropriately in relevant communities. Never buy spam links, mass-comment, manufacture reviews or use manipulative link schemes.
7. **Make the search snippet accurate and compelling.** Use a truthful title, clear H1 and helpful description aligned with the task and page experience. Avoid keyword stuffing, clickbait, unsupported claims and promises. Use mature Search Console impression/CTR data to diagnose snippet presentation; do not treat CTR as a guaranteed ranking lever.
8. **Measure globally and by country.** Use connected first-party Google Search Console data across all countries except Pakistan, then break important query/page signals out by country. Combine this with country-specific SERP checks and global demand estimates; never label a US snapshot as a global ranking. State exact dates, query/page/country dimensions, impressions, clicks, CTR and average position. Small or long-tail samples can trigger research, but are not proof of stable rankings or demand. Use GA4 only with Pakistan excluded and production-host filtering. Respect reporting lag and anonymized queries.
9. **Use a softer opportunity gate with hard safety rails.** Promote a keyword to a build candidate when: (a) its exact search task is clear; (b) there is at least one credible demand signal, however modest; (c) one inspectable weakness, underserved sub-intent or user-facing gap exists in the page-one set; and (d) ZemTools can solve it with at least one meaningful advantage. Do not require two advantages, a large search volume, multiple weak competitors or proof of a top-five route. One genuinely weak direct result in positions 4–10 is enough to trigger deeper investigation and can justify a lower-page-one attempt. A single third-party snapshot or crawler failure keeps the candidate provisional until the actual user experience is checked. Hard gates remain non-negotiable: real working functionality; correct, transparent calculations; clear assumptions and sources; no misleading claims; no duplicate/synonym doorway page; no harmful or unmaintainable advice; no cannibalization; mobile/accessibility/technical eligibility; and compliance with Google spam policies. If the candidate can meet the hard gates, prefer a controlled preview test over endless research. Aim first for a credible chance at positions 6–10; do not promise ranking.
10. **Protect the anti-repetition rule.** Before every proposal, check the current sitemap/catalog, project log, previous candidate decisions and observation locks. Do not repackage rejected candidates with synonyms or re-optimize recently changed pages without new material evidence.

## Interpretation guardrails
- Google uses many systems and signals; there is no published fixed formula or signal-weight table that can be used to calculate a top-five position.
- Helpful, reliable, people-first content and satisfying the search task are central quality goals; do not confuse word count with usefulness.
- Page experience and Core Web Vitals are part of the overall picture, not a standalone ranking shortcut. Passing a performance threshold does not guarantee a high position.
- Crawlable links help discovery; link quality, relevance and context matter more than manufactured link counts.
- E-E-A-T (Experience, Expertise, Authoritativeness and Trust) is a quality concept, not one single standalone ranking factor or a score to mechanically optimize. Risk-sensitive topics need stronger sourcing and review.
- This framework does not authorize repeated changes to protected pages, paid SEO services, or production deployment.

## Google Search Central references
- Helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Page experience: https://developers.google.com/search/docs/appearance/page-experience
- Crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Search Essentials: https://developers.google.com/search/docs/essentials
- Google ranking systems guide: https://developers.google.com/search/docs/appearance/ranking-systems-guide

## 2026-11-18 — Fresh free keyword hunt under the new framework

### Scope and evidence
- Re-read the current canonical project log, main-branch sitemap, central tool catalog and the 2026-11-17 22-tool keyword-to-page audit before research.
- Market: English / United States. GSC property: `sc-domain:zemtools.com`; Search type: Web; country filter `usa` (Pakistan excluded); final available window **2026-08-14 to 2026-11-14**.
- Country aggregate for USA: **1,276 impressions, 3 clicks, 0.24% CTR, average position 47.5**. These are Search Console impressions/clicks, not keyword monthly search volume, unique visitors or a ranking promise.
- Free Search Console-derived keyword suggestions:
  - `time calculator b` — close-to-top-three suggestion, maps to the recently released Time Calculator; protected.
  - `workday calculator` — close-to-top-three suggestion, maps to the recently updated Business Hours Calculator; protected.
  - `raceway fill calculator` — close-to-page-one suggestion, maps to the recently updated Conduit Fill Calculator; protected.
  - `wire amp calculator` — close-to-page-one suggestion, maps to the recently updated Wire Size Calculator; protected.
- The query dataset also surfaced small existing-tool signals (examples: `gravel calculator tons`, `gravel base calculator`, `fence material calculator`, `wood fence material calculator`, and `duplicate line remover online`). These map to protected/recently optimized pages and do not justify another round.
- One-impression queries such as `post hole depth calculator`, `pocket hole screw length calculator`, `pullbox calculator`, and other isolated niche phrases are not reliable standalone demand proof. No new URL should be created from a one-impression row.

### Public SERP screening — qualitative discovery only
- French drain calculators: multiple direct calculator results already cover the basic planning task; no clear material gap or two durable advantages established.
- Landscape fabric calculators: several direct tools already calculate coverage, roll quantities, overlap/seams and related materials; no defensible user-facing gap established.
- Drip irrigation zone/flow calculators: multiple dedicated irrigation calculators already serve the task; no clear competitive opening established.
- Pocket-hole screw length calculators: multiple direct woodworking calculators already cover screw length selection; no meaningful gap established.
- Trailer tongue-weight calculators: multiple direct tools already provide the core calculation; this also carries vehicle/towing safety considerations, so no superficial duplicate is justified.
- Pull-box sizing calculators: multiple electrical/NEC-specific tools already exist; standards/version maintenance and electrical-safety accuracy raise the quality bar. Do not repackage the rejected Junction Box Fill idea.
- Lawn topdressing/leveling calculators: a direct specialist calculator already exists; no clear gap established.
- Public search results were used to discover and inspect competing pages. This is not a complete rank-tracked SERP study, and it does not establish exact search volume, keyword difficulty, CPC or ranking probability.

### Final decision
- **ZERO QUALIFIED NEW-TOOL CANDIDATES — no build recommended in this cycle.**
- The free GSC opportunities point back to existing protected tools. Fresh public SERP checks for screened new topics showed established direct competition and did not establish two defensible ZemTools advantages.
- Do not present rejected topics above again under synonym URLs unless materially new demand, SERP or user-task evidence appears.
- No paid credits or money spent. No volume, KD, CPC, traffic forecast or top-five probability invented.
- No tool code, page content, catalog entry, sitemap, internal link, staging, production asset, DNS or deployment changed in this research cycle.
- Existing tool observation freezes remain unchanged. Continue the existing pass-only keyword-hunt automation and report a candidate only when every qualification gate is evidenced.

### Exact next action
- Keep researching distinct task clusters with free public sources and first-party US GSC evidence. For the next cycle, seek a problem where page-one results visibly fail to solve a meaningful workflow, not merely a keyword with low apparent competition. If no candidate passes, record zero and do not force a build.

## 2026-11-18 — Follow-on free keyword hunt: adjacent hobby, home and B2B workflows

### Screened clusters and outcomes

| Cluster / query family | Public evidence found | Decision |
|---|---|---|
| Woodworking workshop calculators (stair, sheet nesting, joinery, stock cutting) | Multiple specialist libraries/catalogues with 38, 46 and 62 tools, plus dedicated cut-list and nesting products. | Rejected for now: dense direct competition; no task-specific SERP gap or two ZemTools advantages established. |
| Rain barrel / rainwater harvesting calculator | Direct tools cover roof catchment, rainfall, collection efficiency, barrels, monthly yield, garden demand and sometimes payback. Reddit discussion confirms users ask how much roof runoff reaches a barrel, but the core formula is already well served. | Rejected: several direct calculators and no meaningful gap. |
| Native seed mix / pure live seed (PLS) calculator | Official NRCS/state spreadsheets, Tallgrass Prairie Center and NDSU resources, seed suppliers and direct PLS/mix calculators cover purity, germination, species shares, seeds/ft² and bulk quantities. | Rejected: high specialist-data and regional-accuracy burden; direct tools already cover the specific workflows. |
| Grass seed / overseeding calculator | Multiple direct tools provide species rates, new-lawn vs overseeding, seed bag amounts, and label/extension-source handling. | Rejected: crowded SERP and rates are region/species/product dependent. |
| Quilt binding/backing, curtain fabric and cross-stitch fabric calculators | Multiple craft-specific tools cover strip layouts, directional backing, seam allowances, pattern repeats, stitch counts and fabric counts. | Rejected: specialist results already solve the task well. |
| 2-stroke fuel/oil mix calculator | Multiple dedicated sites and manufacturer/product pages offer reverse calculations, ratio presets, metric/US units, batch mixing and mix charts. | Rejected: direct calculator competition is already established; incorrect ratio advice can damage equipment. |
| Ice-melt / de-icer calculator | Several direct tools estimate product weight and bags; the better tools require exact product-label rates or source-specific pavement-temperature rates rather than a generic universal figure. | Rejected: multiple competitors and application-rate/surface/environmental accuracy constraints. |
| Pallet stretch-film / strapping consumption | Specialist packaging tools calculate film use, pre-stretch, overlap, cost, strapping length, coil use and annual consumption. Packaging supplier catalogs expose many adjacent logistics/packaging calculators. | Broad pallet packaging calculator rejected: existing specialist coverage is extensive. |
| Pallet edge protector calculator | Same core calculator wording and simple four-corner quantity/length logic appears across multiple packaging supplier sites and associated tool catalogues. | Rejected: no differentiating gap. |

### Narrow lead retained — not approved

**Query family:** pallet strap length calculator; pallet strapping length; strap length per pallet.

- Exact public search results surfaced two direct calculator pages (The Boxes Canada and Pack Canada) with vertical/horizontal strap-loop calculations, strap count, overlap and pallet quantity. A broader PaperDNA packaging calculator also includes user-entered strap length, strap counts, coil length/cost and annual volume.
- A recent WarehouseWorkers Reddit discussion (2026-09-09) shows a small operator asking about pallet strapping materials and tool compatibility for a roughly 2,200 lb, 43-inch-high load. It is evidence of a real pallet-strapping task and novice uncertainty, but it does not establish demand for the exact length-calculation query.
- A U.S. Defense Acquisition University-hosted Army Materiel Command unitization procedure (Revision 3, July 2023) documents different length formulas for specific load-strap, horizontal-strap and tiedown paths (including distinct overlap allowances). This source is specific to its stated military unit-load procedure; it must not be presented as a universal commercial pallet rule.
- Possible differentiation to investigate, not yet validated: (1) explicit strap-route selection with route-specific formulas and editable seal/overlap allowance; (2) multi-pallet batch and coil-length procurement output rather than only per-loop length. PaperDNA already covers much of the purchasing/batch angle, and The Boxes/Pack Canada cover basic loop paths.
- No reliable no-cost monthly search-volume, KD or CPC figure was available. The U.S. GSC query set did not surface a pallet-strapping signal in the current inspected rows. Search-result existence plus one adjacent Reddit discussion is not enough to certify demand or a top-10 path.
- **Decision: UNQUALIFIED / HOLD — do not build or present as a passing candidate.** Reconsider only if stronger demand evidence and a direct, inspectable U.S. SERP gap are established, with at least two durable advantages beyond the current competitors.

### Research controls and conclusion

- This follow-on pass used public web/search and free first-party GSC data only. No paid credits, keyword-metric APIs, paid trials or money were used.
- No search volume, KD, CPC, traffic estimate or ranking probability is claimed.
- No production code, tool page, catalog, sitemap, internal links, staging or deployment was changed.
- **Outcome remains: zero newly qualified build candidates.** Keep the pass-only gate strict; a plausible keyword or a narrower phrase alone does not justify a new URL.

## 2026-11-18 — User refinement: one genuinely weak page-one competitor is an opportunity trigger

- User emphasized that even one weak competitor in Google's top 10 may create an opening for ZemTools. Adopt this as an explicit opportunity-discovery rule: **one genuinely weak, directly competing page in the top 10 is enough to trigger deeper investigation; do not reject a keyword merely because the other results include strong brands or specialist sites.**
- This is an investigation trigger, not an automatic build approval or a promise that ZemTools can rank. A single weak result may indicate an opening for a lower top-10 position; it does not by itself prove a top-5 route.
- Assess the **ranking page**, not just its domain or third-party Domain Authority / Domain Rating score. Low DA/DR, few backlinks, a small website or a plain design alone do not establish page weakness. Google says its systems evaluate pages using many signals and may use both page-level and site-wide signals.
- Classify each of the ten organic results for the exact US query and intended device as:
  1. **Strong direct competitor:** solves the same task accurately and usefully, with credible assumptions, suitable features and good usability.
  2. **Partial / moderate competitor:** relevant, but misses one or more meaningful user needs or workflow steps.
  3. **Genuinely weak result:** mismatched intent, no usable calculator where a calculator is expected, materially incomplete functionality, unsupported/outdated assumptions, broken experience, or a page that answers only a small part of the task.
- For every weak result, record its exact position, page URL, what works, the specific shortcoming, whether the weakness is material to searchers, and whether the result repeatedly appears in a stable US SERP check. Do not label a result weak based only on snippets or a single temporary fetch.
- **One weak result in positions 4–10:** keep the keyword as a potential lower-page-one opening if ZemTools can solve the task materially better. **One weak result in positions 1–3:** investigate urgently, but check for hidden strengths such as exact intent fit, links, brand demand, freshness or user value before inferring the page is easy to displace. Multiple weak results strengthen the opportunity signal.
- Next compare ZemTools' proposed page with the entire SERP: exact intent fit, functionality, correctness, evidence/trust, mobile experience, relevant authority/link context and the remaining strong competitors. Require at least two meaningful ZemTools advantages and all existing pass-only gates before recommending a build.
- A Reddit/SEO practitioner report or weak-looking third-party metric can help discover a hypothesis, but it is not proof of ranking causality or Google ranking weights. Use Google's official documentation as the ranking-system baseline and community discussion as anecdotal context.
- **New decision rule:** one genuinely weak top-10 page = investigate; not enough evidence = hold; a validated material gap + two ZemTools advantages + credible demand + feasible accuracy/maintenance = candidate may pass. Never dismiss a promising query solely because nine other results look strong.

### Basis checked
- Google Search ranking systems guide: https://developers.google.com/search/docs/appearance/ranking-systems-guide
- Google explanation of ranking results: https://www.google.com/intl/en_us/search/howsearchworks/how-search-works/ranking-results/
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Practitioner discussion on competitor relevance, SERP inspection and weak page-one results: https://www.reddit.com/r/Agentic_SEO/comments/1wth3va/how_do_you_actually_find_keywords_your/

## 2026-11-18 — Follow-on SERP weakness hunt: pallet, generator and compressor workflows

### New opportunity trigger investigated: pallet strapping length
- Query family: `pallet strapping length calculator`, `pallet strap length calculator`, `strap length per pallet`.
- Current public search results surfaced The Boxes Canada and Pack Canada calculators with essentially the same basic vertical/horizontal loop formulas; Pack Canada exposes load dimensions, direction, straps per pallet, overlap and pallet count. CalcZero also surfaced a direct calculator with lengthwise/widthwise strap counts, but its explanatory copy is generic/repetitive and provides no clear worked example in the retrieved page content. This is a **provisional weak-page/content-quality signal**, not a verified broken tool.
- PaperDNA covers strap length plus stretch-film consumption, costs, coil length and annual pallet usage. Half Cost Boxes USA lists a pallet strapping length calculator within a much larger packaging-tool catalogue. Other results include manufacturer/supplier strapping tools and technical unitization documents. This makes the SERP more competitive than the first narrow query suggested.
- Reddit discussion shows practical warehouse questions: a logistics operator asked about securing 800 lb pallets for long-term storage and occasional forklift-jack transport; a separate high-engagement pallet-strapping discussion shows operator familiarity/friction with manual strapping. These confirm that pallet securing is a real operational task, but they do **not** prove search volume for the exact length-calculator query.
- The U.S. Defense Acquisition University-hosted Army Materiel Command unitization procedure (Revision 4) specifies certain strap-length formulas for its particular ammunition unit loads, including a route under the pallet deck. It also says the base procedure must be used with configuration-specific appendices. These formulas are **not universal commercial pallet rules** and must not be generalized. The PDF text was inspected, but its screenshot fetch failed; do not claim independent visual-page verification.
- Potential differentiation to investigate, not approved: explicitly distinguish over/through-deck loops from under-deck tie-down/unitizing routes using only a clearly named and sourced applicable procedure; add a transparent custom-measured route when the load path is outside a supported profile; and present procurement quantities with a visible overlap/seal allowance breakdown. The route-profile concept is not yet proven unique, and the existing PaperDNA / Half Cost Boxes tools may cover parts of the procurement workflow.
- **Weak-result rule outcome:** one result (CalcZero) looks weak in explanatory quality, and two other direct results appear to share very similar minimal explanatory content. But the free public search connector does not expose reliable fixed Google US rank numbers, device-specific stability or a complete verified top-10 ordering. Therefore the condition “a weak page is confirmed inside Google's US top 10” is **not yet proven**. Keep this as a provisional investigation lead only.
- GSC US query/page results in the current inspected final window (2026-08-14 to 2026-11-14) did not surface a pallet-strapping query signal. No reliable free monthly search volume, KD or CPC data was available.
- **Decision: HOLD / NOT BUILD-READY.** Real operational relevance and one provisional weak-content signal justify follow-up only if free evidence can confirm a stable US page-one weakness and stronger exact-keyword demand; existing specialist competition prevents a pass today.

### Other distinct workflow screens

| Topic | Evidence and competition | Decision |
|---|---|---|
| Horse arena footing / arena sand | HorseCalcs, SandCalculator, AggregateCalc, Performance Footing, SandCalculators, CapillaryFlow and PaddockCalc all surfaced directly relevant arena footing/sand tools. A generic volume/tonnage tool would overlap the existing Gravel quantity task and enter an equestrian-specific accuracy domain. | Rejected: crowded, overlap and specialist depth/material assumptions. |
| Generator fuel/runtime | VIOX offers a fuel/runtime tool but relies on fixed load-point SFC values and nearest-point selection without interpolation; disclosed gasoline/propane multipliers are planning estimates. However Atlas Copco USA, WattFort (including user-entered maker runtime), Terex Diesel, FuelGo (28 spec-sheet set) and FactsAboutGenerators (large model/spec dataset) are substantial direct competitors. | Rejected: one partial competitor does not outweigh a strong specialist field; no defensible ZemTools advantage. |
| Air-compressor tank fill time / pump-up | AirCompressors.ai, Calculator Academy, AirCompDX, BuildMeter, AirCompressorCalculator and BentoUtils surfaced direct calculators. They cover pressure intervals, tank size, delivered free-air flow, concurrent demand, pump-up testing, or duty-cycle checks. | Rejected: specialist calculators already cover key workflows; no material gap. |
| Dehumidifier sizing | Multiple pages explicitly use AHAM/ENERGY STAR/DOE rating conditions and room/humidity adjustments. | Rejected: several standards-aware competitors and no validated gap. |
| Well pressure tank sizing | TNAADO, PressureTankCalc and RoughInCalc already show drawdown, pump-flow, pressure-switch and precharge workflows with references to Water Systems Council/manufacturer guidance. | Rejected: direct competition and well-system accuracy/maintenance requirements. |

### Overall conclusion for this pass
- The new weak-page rule was applied as an investigation trigger, not an automatic approval. Pallet strapping is the only provisional weak-content lead in this pass; its actual Google US top-10 position, stable ranking, exact-query demand and two durable differentiators remain unverified.
- **No newly qualified build candidate.** Do not add a pallet strapping URL, generator tool, horse-arena tool or compressor tool based on this pass.
- No paid metrics/SERP credits or money spent. No new volume, KD, CPC, traffic or ranking estimates claimed. No code, catalog, sitemap, page content, staging, production or DNS changes made.

### Sources checked
- Pallet length calculators: https://theboxes.ca/pallet-strap-length-calculator/ ; https://packcanada.ca/pallet-strap-length-calculator/ ; https://calczero.com/manufacturing/pallet-strapping-length-calculator.html
- Packaging cost tool: https://paperdna.ai/tools/film-strap
- US packaging tool catalogue: https://halfcostboxes.com/shop/
- Pallet operator discussions: https://www.reddit.com/r/logistics/comments/1wpg2hg/need_help_with_a_long_term_pallet_storage/ ; https://www.reddit.com/r/toolgifs/comments/1xjr3zy/pallet_strap_goarounder/
- U.S. Army Materiel Command unitization procedure hosted by DAU (specific ammunition unit-load scope): https://www.dau.edu/sites/default/files/Migrated/CopDocuments/Unit%2019-48-4326-20PM1012%20-%20Revision%204.pdf
- Generator tools: https://tools.viox.com/generator-fuel-consumption-calculator/ ; https://wattfort.com/tools/generator-fuel-runtime-calculator/ ; https://www.atlascopco.com/en-us/rental/resources/calculation-tools/generator-fuel-consumption-generator ; https://fuelgo.co/generator-fuel-consumption-chart/ ; https://factsaboutgenerators.com/blog/generator-fuel-consumption-runtime
- Compressor tools: https://aircompressors.ai/pump-up-calculator.html ; https://calculator.academy/air-compressor-fill-time-calculator/ ; https://aircompdx.com/calculators/pump-up

## 2026-11-18 — Weak-page investigation: boat propeller pitch / prop-slip calculator

### Query / task investigated
- Query cluster: `boat propeller pitch calculator`, `boat propeller slip calculator`, `propeller pitch calculator`, `prop slip calculator`.
- User task: boat owner wants to estimate theoretical speed/slip from measured RPM, gear ratio, prop pitch and GPS speed, or reverse-solve a candidate pitch for a target speed.
- Public web results surfaced multiple direct tools: This Calculator, Reuven Engineering Tools, Starlight Tools, Countfolk, Engineering Bible, Outboard Trading and BoatCalculators. Official manufacturer tools/resources include Mercury Racing's Prop Slip Calculator and Yamaha's Prop Selector guidance.

### Provisional weak-page signal
- The This Calculator result page (`https://this-calculator.com/boat-propeller-pitch-calculator.php`) publishes: `Boat Speed (knots) = (Engine RPM ÷ Gear Ratio) × (Pitch ÷ 12) × (1 − Slip ÷ 100) ÷ 6076`.
- Dimensional check: RPM/gear ratio is propeller revolutions per minute; pitch/12 is feet per revolution; multiplying gives feet per minute. Dividing by approximately 6,076 feet per nautical mile produces nautical miles per minute, **not knots**. To convert to nautical miles per hour (knots), the formula needs an additional ×60. Equivalent correct forms include theoretical knots = prop-shaft RPM × pitch(inches) ÷ 1,215.2, or theoretical mph = engine RPM × pitch(inches) ÷ (gear ratio × 1,056). The displayed published knots equation is therefore incomplete by a factor of 60.
- A second This Calculator page describes the mph formula using ×60/5280, which is unit-consistent; the specific error is in the published knots equation on the pitch calculator page. The actual JavaScript calculator output was **not independently run** because the page fetch was unavailable. Record this as a confirmed published-formula defect, not a fully reproduced runtime defect.
- The returned public search results surfaced the suspect page prominently alongside other direct calculator results. However, the available search interface did not provide a stable, verifiable Google US position for each result, and Google's direct SERP URL could not be fetched. **Do not claim that this page is confirmed inside Google's US top 10 or assign it a specific rank.** Under the one-weak-result rule this remains a provisional lead until actual US top-10 inclusion/stability can be verified.

### Correctness / user need evidence
- Reuven Engineering Tools explicitly derives 1,056 for mph as 63,360 inches per mile divided by 60 minutes per hour, then converts knots from mph using 1.15078. Engineering Bible gives the knots equivalent using 1,215.2 as the inch-pitch conversion constant. These independently agree with the dimensional check.
- Mercury Racing explains that slip is not itself a measure of propeller efficiency and asks users to enter GPS-verified speed, gear ratio, maximum RPM and prop pitch. It says many setups fall in a 5–20% slip range, while negative slip can signal wrong input data.
- Yamaha's propeller FAQ refers owners to its Prop Selector and performance bulletins; Yamaha manual guidance warns that incorrect propeller selection can harm engine performance and potentially damage the motor. The operating RPM range under realistic load must be checked against the engine specification.
- Reddit discussions show recurring real-world confusion about prop pitch, WOT RPM, gear ratio, tachometer readings and choosing the right prop. In one thread, a boater says Mercury's slip calculator is useful when there is a functioning vessel and comparable RPM/speed data; other users emphasize checking the engine's WOT range and that one-inch pitch changes can alter RPM materially. These are anecdotal task-friction signals, not keyword-volume evidence.

### Competitor strengths and possible ZemTools advantages
- Strong existing competition: Reuven provides a four-way slip solver (speed, slip, pitch and RPM), unit conversions and hull-type guidance; Starlight calculates measured slip and explains diagnostics; Countfolk supports multiple inversions and mph/knots/km/h; Engineering Bible documents assumptions and worked examples; Mercury offers a manufacturer-backed prop-slip tool; Yamaha points to its proprietary selector and engine-specific performance bulletins.
- Potential product requirements to investigate, not yet established as unique: (1) one transparent solver for measured slip, theoretical/actual speed and reverse pitch/RPM; (2) explicit WOT manufacturer-range check using the user's manual values and load notes; (3) input-quality diagnostics for gear ratio direction, GPS speed conditions, tachometer mismatch, negative/high slip and incompatible measurements; (4) mph/knots/km/h support with unit-consistent formula display.
- At least two durable ZemTools advantages over the strong competing tools have **not** yet been established. Several competitors already cover multi-way solving, unit conversions and some diagnostics.

### First-party demand check
- Connected GSC property: `sc-domain:zemtools.com`; Web; US only; Pakistan excluded; final available period **2025-07-17 to 2026-11-14**.
- Two free query/page pulls for US queries containing `propeller` and `boat` returned zero rows. This does not prove zero market demand; it means no first-party ZemTools query evidence was surfaced in the checked window. No free reliable exact monthly search-volume, KD or CPC figure was available.

### Decision
- **HOLD — not a qualified new-tool candidate and no build.** The published knots formula defect is a meaningful competitor-page quality weakness and justifies keeping the query under investigation. However, actual inclusion in Google's US top 10/stability is unverified, current direct competition includes strong specialist and manufacturer tools, exact demand for ZemTools is not established, and two unique competitive advantages have not been proven.
- Do not describe the suspect result as a confirmed Google top-10 listing. Do not assume its live calculator is wrong until its running output is independently tested. Do not present a prop selection estimate as manufacturer-approved advice.
- If this lead is reopened, require an independently verified Google US page-one position, repeat SERP stability, more credible exact-query demand evidence and two distinct practical features not already matched by Reuven/Countfolk/Mercury/Yamaha. Any calculator must remain a planning aid, prominently defer to the engine maker's published WOT RPM range and real-world loaded test, and state that a propeller mismatch can damage the engine.
- No paid tools/credits or money spent. No code, category, tool catalog, sitemap, internal links, staging, production or DNS changes made.

### Public sources checked
- This Calculator formula: https://this-calculator.com/boat-propeller-pitch-calculator.php
- This Calculator mph page: https://this-calculator.com/boat-propeller-calculator-per-speed-and-rpm.php
- Reuven Engineering Tools: https://reuven.tools/tools/propeller-sizing/
- Starlight Tools: https://starlighttools.org/marine/boat-propeller-pitch-slip-calculator
- Countfolk: https://countfolk.com/boat-propeller-slip-pitch-calculator/
- Engineering Bible: https://engineeringbible.com/maritime/prop-pitch-speed/
- Mercury Racing: https://www.mercuryracing.com/propellers-overview/prop-slip-calculator.html
- Yamaha Outboards Propellers FAQ: https://yamahaoutboards.com/owner-center/faqs/propellers
- Yamaha Prop School: https://www.mercuryracing.com/blog/prop-school-part-2-terminology.html
- Reddit examples: https://www.reddit.com/r/boating/comments/1q54omv/what_size_propeller_should_i_get_for_my_boat/ ; https://www.reddit.com/r/boating/comments/1ja2081/ ; https://www.reddit.com/r/boating/comments/1kmtl2u

## 2026-11-18 — Follow-on weak-page hunt: greenhouse, grain-bin, audio, irrigation and industrial calculators

### New weak-page signals investigated

#### 1) Grain Bin Capacity Calculator — published cone-volume mismatch
- SamsungCalculator result (`https://grain-bin-capacity-calculator.samsungcalculator.com/`) says it calculates capacity including a peaked cone above the eave and exposes a `Peaked cone height` input. Its published formula is only `π × r² × depth × 0.8036`, and the page says every result comes from that formula. That expression calculates only the cylindrical volume; it omits the required cone term `(π × r² × peak height) / 3`. This is a material published formula / scope mismatch.
- Direct correct alternatives were found: Nebraska CropWatch and University of Arkansas grain-management tools; The Farm Mill documents cylinder plus cone; AgromachHub models grain peak, grain type, packing and hopper; GrainPosition includes peak, hopper and crop weight; StatGarden states its cylinder-only boundary; and Calculator Academy supports peak shape and test weight.
- The slow exact US search did not surface the suspect Samsung calculator among its returned results; its exact stable Google US top-10 position is therefore **not verified**. The page surfaced in a broader public search result, which is a lead, not proof of first-page placement.
- US GSC (`sc-domain:zemtools.com`, Web, Pakistan excluded), 2025-07-17 to 2026-11-14: query/page filters containing `grain` and `bin` each returned 0 rows.
- **Decision: HOLD / NOT BUILD-READY.** One formula-content weakness is real, but no verified US top-10 placement, no first-party GSC demand signal, and several stronger university/specialist alternatives already solve the task. Do not build a duplicate grain-bin calculator from this signal alone.

#### 2) Speaker Box / Subwoofer Calculator — sealed-volume exponent mismatch
- OnlineMiniTools' public `Speaker Box Calculator` page (`https://onlineminitools.com/speaker-box-calculator`) publishes sealed enclosure volume as `Vas / ((Qtc/Qts)^3 − 1)`. The standard closed-box Thiele–Small relation is `Vb = Vas / ((Qtc/Qts)^2 − 1)`. This is a material published formula error in the page text.
- Manufacturer/technical grounding: Celestion's enclosure handbook states the compliance ratio `(Qtc/Qts)^2 − 1` and `Vb = Vas / alpha`. NearfieldTools, RFTools, CarAudioCalc and other current calculators publish the squared relationship. Reddit discussion also shows users encountering inconsistent results among speaker box calculators, but it does not establish demand for ZemTools' exact target term.
- Strong current competition includes SubBoxCalculator (large driver database, response/excursion/port-speed graphs, 3D plans and DXF), DIYSounds (sealed/ported/bandpass/horn, SPL, impedance, excursion, vent speed and 3D cut list), Jacktoolkit, NearfieldTools, RFTools and calculator.pro.
- The slow exact US searches surfaced these stronger alternatives but did not verify a stable Google US top-10 placement for the specific OnlineMiniTools weak page. Do not label it a confirmed top-10 result.
- US GSC, same 16-month final window: `speaker`, `subwoofer` and `port length` query/page filters each returned 0 rows.
- **Decision: HOLD / NOT BUILD-READY.** The published exponent is wrong, but the suspect page's exact US page-one position is unverified; audio design competition is unusually strong and at least two defensible ZemTools advantages have not been demonstrated.

### Other SERP screens — no build

| Workflow | Current result / why it did not pass |
|---|---|
| Greenhouse heater sizing | The Farm Mill uses a simplified volume × temperature-difference × loss-factor approach. University/extension references describe transmission loss from exposed surface area × U × ΔT plus a separate air-infiltration term. However, GreenhouseSetup, Gera Tools, Sierra Greenhouse and GrowGrid offer geometry/glazing/infiltration or energy-cost models, so a robust entrant would face strong specialist competitors. The simple model is a provisional quality gap, not a verified Google US top-10 weakness. |
| Concrete control-joint spacing | Calculator Academy, Craft Quantities, VibeCalc, Zerdly, GeniesMag, ConcreteSwift and The Tool Mill already provide spacing, panel layout, saw-cut depth and/or footage. Several show ACI/trade assumptions and safety boundaries; no material gap established. |
| Restaurant recipe cost | RestoMetrics, FoodCostTools, Calcority, UseLaurel, FoodProfitLab, TrueTare, Nommy and others already cover yield-adjusted ingredient cost, unit conversion, portions, menu prices, CSV/export or local data. A basic competitor with same-unit-only inputs and a 12-ingredient cap is not enough against these richer pages. |
| Sprinkler precipitation / application rate | Washington State University and IrrigationCalculators provide design-rate methods; LawnToolbox and other tools add catch-can measurements, triangular spacing, matched precipitation and runtime. No distinct two-advantage gap established. |
| Container loading | Search results include 3D multi-cargo planners with orientation, stacking, weight, pallet support and exports (e.g. ContainerLoadCalculator, YAM Logistics, CBM3, 3PLGuys, Spoterix and others). Extremely crowded. |
| Nozzle flow rate | A three-year-old SprayNozzlesOnline calculator is marked “under construction”, but exact US top-10 presence was not established. Manufacturer SprayWare and other tools already cover flow-at-pressure, and advanced tools handle density, discharge coefficient, wear and manifolds. |
| Weld heat input | Several specialist calculators provide ASME/AWS gross arc energy, EN efficiency-adjusted heat input, reverse WPS limits and multi-pass records. No clear gap; standards/process differences make superficial duplication unwise. |
| Screw conveyor capacity | EngiTech and eQUIP already cover diameter, pitch, RPM, trough loading, inclination, material and mass/volumetric throughput. Engineering validation burden is high. |
| Cooling tower cycles / blowdown | A narrow specialist tool already calculates cycles of concentration, blowdown, evaporation, makeup and drift with exposed assumptions; no strong demand or differentiated gap surfaced. |

### First-party US GSC cross-check
- Property `sc-domain:zemtools.com`; Web; final data; USA only; Pakistan excluded; 2025-07-17 to 2026-11-14.
- Query/page contains filters returned 0 rows for: `greenhouse`, `sprinkler`, `recipe`, `nozzle`, `weld`, `container`, `grain`, `bin`, `speaker`, `subwoofer` and `port length`.
- Zero rows do not prove zero market demand. They mean the current ZemTools property supplied no visible first-party query/page signal in this period for these terms.

### Final decision for this research round
- The new weak-page rule did its job as a discovery trigger: at least two published formula/content mismatches were identified (grain-bin cone omitted from the stated formula; sealed speaker-box formula exponent shown as 3 rather than 2).
- However, neither suspect page was verified as a stable Google US top-10 result, and direct competitors include university resources or significantly stronger specialist tools. No candidate has two proven, durable ZemTools advantages plus credible US demand.
- **ZERO QUALIFIED BUILD CANDIDATES.** Do not build grain-bin, speaker-box, greenhouse-heating, sprinkler, container-loading, nozzle-flow, recipe-cost, or concrete-joint pages from this cycle. Revisit only if stable US page-one placement of a materially weak result and better demand/differentiation evidence are obtained.
- No paid keyword/SERP credits, APIs, trials or money used. No volume, KD, CPC, traffic or ranking probability invented. No code, tool page, category, sitemap, catalog, internal links, staging, production, DNS or deployment changed.

### Public sources checked
- Nebraska CropWatch grain-bin calculator: https://cropwatch.unl.edu/grain-bin-volume-calculator/
- University of Arkansas grain-management calculator: https://grainmanagement.uada.edu/pages/bin-capacity.html
- Farm Mill grain-bin formula: https://thefarmmill.com/tools/grain-bin-capacity-calculator
- AgromachHub: https://agromachhub.com/grain-bin-capacity-calculator/
- GrainPosition: https://grainposition.com/grain-bin-capacity-calculator/
- Samsung grain-bin calculator: https://grain-bin-capacity-calculator.samsungcalculator.com/
- Celestion enclosure handbook: https://celestion.com/wp-content/uploads/2019/10/109.pdf
- OnlineMiniTools speaker-box calculator: https://onlineminitools.com/speaker-box-calculator
- Strong audio tools: https://subboxcalculator.com/ ; https://diysounds.com/ ; https://jacktoolkit.com/speakers-home-theater-car-audio/subwoofer-box-calculator/ ; https://nearfieldtools.com/speaker-box-calculator/
- Greenhouse university/extension references: https://www.uaf.edu/ces/publications/database/gardening/controlling-greenhouse-environment.php ; https://aggie-horticulture.tamu.edu/ornamental/greenhouse-management/greenhouse-heating/ ; https://extension.uga.edu/publications/detail.html?number=B792
- Greenhouse competitors: https://greenhousesetup.com/calculators/greenhouse-heater-btu-calculator/ ; https://thefarmmill.com/tools/greenhouse-heater-btu-calculator ; https://geratools.com/greenhouse-heating-calculator ; https://growgrid.io/tools/greenhouse-heating-calculator/
- Concrete joint tools: https://calculator.academy/concrete-control-joint-spacing-calculator/ ; https://craftquantities.com/calculators/materials-quantities/concrete-control-joint-spacing-calculator/ ; https://vibecalc.app/concrete-control-joint-calculator/
- Recipe-cost results: https://restaurantmetric.com/tools/recipe-cost-calculator ; https://foodcosttools.com/tools/recipe-cost-calculator/ ; https://calcority.com/recipe-cost-calculator ; https://uselaurel.app/resources/restaurant-recipe-cost-calculator/
- Sprinkler references: https://irrigation.wsu.edu/Content/Calculators/Sprinkler/Sprinkler-Application-Rate.php ; https://irrigationcalculators.com/calculators/sprinklers/sprinkler-precipitation-rate-calculator ; https://lawntoolbox.com/calculators/sprinkler-precipitation-rate
- Nozzle flow sources: https://spraynozzlesonline.com/nozzle-flow-rate-calculator/ ; https://www.spray.com/resources/sprayware-calculators-and-tools ; https://eddypump.com/calculators-tools/nozzle-flow-rate-calculator/
- Welding and screw-conveyor tools: https://utilitiesbunker.com/tools/weld-heat-input-calculator ; https://machinistcentral.com/tools/weld-heat-input.html ; https://www.equipsilo.com/calculator/screw-conveyor-capacity-calculator/


## 2026-11-18 — PR #111 follow-on keyword hunt: UPS runtime and adjacent battery workflows

### Best provisional weak-page lead — UPS runtime calculator

- Primary query family: `UPS runtime calculator`, `UPS battery backup runtime calculator`, `UPS battery runtime`, `how long will a UPS run my devices`.
- User task: estimate how long a UPS can power a chosen collection of devices, or check whether the chosen UPS can carry their combined watt / VA load.
- A public search result for USA Tech Deals exposes a simple estimator:
  - Runtime (minutes) = battery Wh × 0.85 ÷ total load W × 60.
  - When only VA is known, it estimates battery energy at about 0.5 Wh per VA.
  - Suggested UPS VA = total load W ÷ 0.6.
  - The page does disclose that these are estimates and mentions battery age, temperature and load variation. The limitation is the broad, fixed assumptions and simple linear Wh/W runtime model, not a verified arithmetic bug. The live page could not be fetched independently in this pass, so only its returned public page content/snippet was assessed.
- This is a **provisional weak-page / feature-gap signal**, not a verified Google US page-one competitor. Public search-result inclusion does not prove that the page is in Google's US top 10, at a particular rank, or stable across dates/devices.
- Better-established direct competitors make this a difficult SERP:
  - HoldBackup reads manufacturer runtime charts for named APC and CyberPower models, does not linearly interpolate between chart points, and explains its coverage limits.
  - Galco provides DC and AC UPS modes and accounts for factors such as Peukert effect, temperature, battery aging, usable depth of discharge and converter efficiency.
  - CyberPower has a model-specific manufacturer runtime calculator.
- Possible differentiators to test only if page-one weakness and demand are later verified:
  1. A transparent generic battery-bank mode with selectable chemistry, series/parallel configuration, inverter efficiency, usable DoD, battery age/temperature and a stated Peukert treatment, with assumptions visible in the result.
  2. A practical device-load builder that checks both UPS W and VA ratings and returns a conservative runtime range; distinguish calculated estimates from manufacturer-chart results and never imply that a model-specific chart was tested when it was not.
- These are **not yet proven unique advantages**: Galco already covers much of the battery-model physics, while HoldBackup already combines device loads and manufacturer curves for its supported UPS models. A broader UPS model dataset would require reliable sourced runtime tables and continuing maintenance.
- First-party US GSC cross-check: for 2026-10-18 to 2026-11-15, the available query/page export returned 327 US Web rows. The only query containing “battery” was `dc battery cable size calculator` (one impression, position 98) landing on the existing Wire Size Calculator; there were no UPS query rows. This is not evidence of demand for UPS runtime, and missing rows do not prove zero market demand.
- No exact free monthly search volume, KD or CPC was verified. Do not invent any of these metrics.

### Adjacent battery query family screened — battery charge time calculator

- FreeToolCabin's page says it includes a slower final stage, but its main published formula is the constant-current capacity/current/efficiency estimate; its explanation approximates the slower stage at about half current on average. This is a coarse approximation rather than a demonstrated formula defect.
- Ahmedonics shows chemistry-aware bulk/absorption stages and charging-current guidance. ProtoFlow supports chemistry-specific CC/CV phases and describes its taper as an estimate. These direct tools materially reduce the apparent gap.
- No US GSC query signal for battery charge-time intent was surfaced in the inspected rows. Exact stable US top-10 placement of a weak page was not verified.
- Decision: hold; do not build a duplicate battery charge-time tool from this evidence.

### Other adjacent checks — rejected

- Tile grout calculator: RoughInCalc uses named manufacturers' coverage data, tile/joint dimensions and product comparison; YardsNeeded provides manufacturer-data-sheet coverage and worked examples. No material weak-page opening established.
- 3D-print resin cost/volume calculator: 3dprints.tools offers model-volume, support allowance, density and cost; MetriFab and 3DPrinterVerdicts cover broader production cost components such as electricity and failed-print allowance. No verified weak top-10 result or GSC demand signal.
- Search-result checks surfaced multiple established direct tools in each cluster; no candidate here passes the page-one weakness + two differentiators gate.

### Decision and controls

- **Outcome: ZERO QUALIFIED BUILD CANDIDATES.** Retain `UPS runtime calculator` as the single provisional investigation lead only. Do not create a page or add a tool to the catalog yet.
- To promote this lead, a later free check must verify a specific weak result inside Google's US organic top 10 on repeat checks, establish meaningful demand beyond a one-off impression, and demonstrate two durable advantages over both HoldBackup and Galco. If not, reject it.
- No paid credits, paid APIs, paid trials or paid keyword metrics used. No search volume, KD, CPC, traffic forecast or ranking probability invented.
- No tool code, page content, catalog, sitemap, internal links, staging, production, DNS or deployment changed in this research pass. This documentation entry is on the existing PR #111 branch only.

### Public sources checked

- USA Tech Deals UPS runtime estimator: https://usatechdeals.com/tools/ups-runtime-calculator/
- HoldBackup UPS runtime calculator and stated manufacturer-chart method: https://holdbackup.com/ups-runtime-calculator
- Galco UPS and battery runtime calculator: https://www.galco.com/engineering-calculators/ups-battery-runtime-calculator
- CyberPower manufacturer UPS runtime calculator: https://www.cyberpower.com/pk/en/tools/calculator/ups
- FreeToolCabin battery charge time calculator: https://freetoolcabin.com/battery-charge-time-calculator/
- Ahmedonics battery charge time calculator: https://ahmedonics.com/tools/energy/battery-charge-time-calculator/
- ProtoFlow battery charge time calculator: https://www.protoflow.ai/tools/battery-charge-time-calculator
- RoughInCalc grout calculator: https://roughincalc.com/grout-calculator
- YardsNeeded grout calculator: https://yardsneeded.com/grout-calculator/
- 3dprints.tools resin cost calculator: https://3dprints.tools/calculators/resin/
- MetriFab resin printing cost calculator: https://metrifab.com/3d-printing/resin-print-cost-calculator/
- 3DPrinterVerdicts tool catalogue: https://3dprinterverdicts.com/tools/


## 2026-11-18 — Overall-category keyword and weak-competitor sweep (not UPS-only)

### Scope and research controls

- User clarified that the hunt must cover ZemTools overall, not only UPS / battery topics.
- Re-checked the live main sitemap and 22-tool catalogue, the Stage 1 keyword inventory, the PR #111 master log, the latest 22-tool US GSC ranking workbook and the connected free Search Console query export before selecting topics. Existing topics and prior no-build / hold decisions were not recycled as new URL proposals.
- Market focus for keyword snapshots: United States / English. First-party demand check: `sc-domain:zemtools.com`, Google Web search, United States only, data available 2026-10-18 through 2026-11-15. The connector returned 687 all-country rows and 327 US Web rows. No US query rows surfaced for: brick, mortar, masonry, board foot, drywall, sourdough, pizza, insulation, fuel cost, salary-to-hourly or UPS. A missing row is not proof of zero market demand; it only means there was no visible first-party query signal in this export.
- No paid SEO credits, paid APIs, paid trials or paid keyword tools used. Public keyword estimates below are third-party estimates / Google Keyword Planner ranges as reproduced by KWS Trends, not first-party ZemTools demand or guaranteed monthly traffic. Do not treat KWS difficulty/domain scores as Google's ranking factors. Google Ads Competition Index measures advertiser competition, not organic ranking difficulty.
- This is a broad research sweep across home/construction, materials/lumber, electrical/energy, math/education, developer utilities, food/cooking, logistics/shipping and business calculations. It is not an exhaustive scan of every possible search query or a stable rank-tracked SERP dataset.

### Highest-priority investigation lead — Brick Calculator

- Exact query: `brick calculator`.
- KWS Trends US report updated 2026-11-10: 6,600 estimated average monthly searches; Google Keyword Planner shows a range bucket represented as 8,100 monthly searches; third-party SEO difficulty 1/100; Google Ads Competition Index 2/100; estimated top-of-page bid $1.05–$3.88. Treat these as directional external estimates, not verified ZemTools demand and not an organic ranking forecast.
- KWS Trends' reported US organic list places:
  1. General Shale brick calculators
  2. `brickcalculator.co`
  3. LimeWorks brick calculator
  4. Google Play app
  5. Patron Group brick-work calculator
  6. Consumers Builders Supply
  7. YouTube
  8. AWBS UK brick and block calculator
  9. MK Budyog India brick calculator
  10. Hedberg Home masonry calculators.
- Directly opening `https://brickcalculator.co/` returned a Namecheap Auctions parked-domain page, not a working brick calculator. This is a concrete weak-result signal for the page listed at reported position #2 in that KWS snapshot. The snapshot is dated 2026-11-10 and is only one third-party SERP capture: **do not claim that the parked page's US Google top-10 placement or exact position is stable/current until independently checked on repeat days and devices.**
- Patron Group's result is a basic metric brick-work / mortar estimate built around fixed 230 × 115 × 75 mm brick dimensions, a 10 mm joint and a 1:6 cement:sand ratio. It is not tailored to common US modular / queen / utility brick options and US bag yields. It is a possible intent/locale mismatch, not proof that the page is useless for its intended audience.
- General Shale offers a product-oriented Brick Cost Calculator; LimeWorks offers a detailed product-specific brick repointing/building material calculator with selectable product, mix ratio, custom brick dimensions, joint dimensions, deductions and adjustment factor; Hedberg offers masonry calculators with fixed brick and mortar-coverage assumptions. These pages cover parts of the task but not necessarily a neutral project takeoff across products.
- Stronger direct competitors exist beyond that KWS top-10 snapshot:
  - BuildByCalc covers 10 common US brick sizes, wall dimensions, openings, mortar joint and wall thickness, waste, mortar bag estimates, prices and print/share list.
  - BuildersCount supports bricks or blocks, modular/queen/king/utility brick sizes, wall or brick-count input, openings, separate brick/mortar waste, Type N/S, bag counts, water, cement/sand mix and costs.
- Potential ZemTools differentiation to investigate — not yet proven unique:
  1. A **multi-wall project takeoff**: enter separate wall segments, returns/corners and openings in one project, with per-wall and combined totals rather than only one rectangular wall.
  2. A transparent **US materials/procurement breakdown** across brick count, selected brick dimensions/bond assumption, mortar volume / bag yields, adjustable waste and entered local prices, plus a consolidated printable purchase list.
  3. Clear distinction between generic brick-laying estimates, product-specific lime mortar / repointing and structural/retaining-wall work; cite the applicable BIA / CMHA / manufacturer assumptions and avoid structural approval claims.
- BuildByCalc and BuildersCount already cover much of the basic wall, openings, mortar, waste and cost workflow. The multi-wall/project list concept must be checked against their full pages and other current SERP tools before it can count as two durable advantages.
- US GSC contains no visible brick/mortar query rows in the inspected export. This does not prove no demand; it means the project has no first-party evidence for it yet.
- **Decision: PRIORITY INVESTIGATION ONLY — not build-approved.** The parked result plus the metric/locale mismatch justify deeper, repeated US SERP checking, but no stable top-10 gap or two defensible advantages are proven yet. Do not create a tool page or catalog entry at this stage.

### Other candidates checked across categories

| Category / query | External US estimate (where available) | Weak-page / competitor finding | Decision |
|---|---:|---|---|
| Board foot calculator | KWS average 24,000/mo; Google Keyword Planner 33,100/mo; third-party difficulty 25/100 | KWS list contains a simple result around #8, but higher-ranked results include SM Restore and Calcnaut; ToolNeko has 20-row lumber input, billing-vs-measured dimensions and per-row prices; Rough Estimator links USDA/NHLA references; other current lumber tools provide multi-row and cut-list workflows. | HOLD / NO BUILD: volume is attractive, but meaningful differentiation beyond existing multi-row/billing tools was not established. |
| Drywall calculator | KWS average 13,000/mo; Google Keyword Planner 14,800/mo; third-party difficulty 41/100 | Some lower results appear small, but Toolwick covers sheets, screws, tape, compound and costs; BOQ Estimations covers 4×8 / 4×12 sheets, mud and tape; DryCalcPro is a linked 5-in-1 suite for sheets, cost, mud, screws and weight; ArcSite is another established direct tool. | REJECT for now: crowded and richer direct workflows already exist. |
| Sourdough calculator | KWS average 2,000/mo; Google Keyword Planner 2,400/mo; third-party difficulty 1/100 | A simple calculator result appears high in KWS results, but That Sourdough Gal, DoughDough at Home, OmniCalculator, OpenWorkstand and newer sourdough tools already cover hydration, starter ratios, scaling and fermentation workflows. | HOLD / NO BUILD: low reported difficulty is not a material gap; no two distinct advantages. |
| Pizza dough calculator | KWS average 2,900/mo; Google Keyword Planner 3,600/mo; third-party difficulty 25/100 | ChefsBinge covers multiple styles, dough size, flour, hydration, salt/oil, yeast/starter, fermentation, temperature and baking schedule. Several other pizza dough calculators are also established. | REJECT: direct specialist competition is strong. Broad `pizza calculator` also mixes dough, party and nutrition intent. |
| Test grade calculator | KWS average 15,000/mo; third-party difficulty 65/100 | A lower result around #8 is comparatively simple, but current results include Omni, RapidTables, Calculator.net, Canva, Pearson, and dedicated grade tools. The inspected TestGradesCalculator page includes questions/points, adjustable grade scale, chart, final/semester/GPA related tools. | HOLD / NO BUILD: the weak result does not outweigh the strong SERP and the task is already solved by several direct tools. |
| Exponent / square-root / logarithm calculators | KWS estimates: exponent 13,000/mo (difficulty 53); square root 22,000/mo (56); log 15,000/mo (58) | Search results include Calculator.net, Symbolab, CalculatorSoup, Mathway, OmniCalculator, RapidTables and established math tools. | REJECT: no credible weak-result opening or meaningful differentiation found. |
| Fuel cost calculator | KWS average 33,000/mo; Google Keyword Planner 49,500/mo; difficulty 69/100 | AAA uses current average prices; FuelEconomy.gov offers vehicle-specific routes/stops and vehicle selection; further direct competition includes established motoring / fuel data services. | REJECT: high competition and data freshness requirements. |
| Salary-to-hourly calculator | KWS average 61,000/mo; Google Keyword Planner 49,500/mo; difficulty 59/100 | PaycheckCity, Omni, Wagecalculator, Everhour and numerous HR/payroll tools already serve the conversion and compensation context. | REJECT: crowded, no material gap. |
| UPS runtime calculator | Prior PR #111 follow-on: no US GSC UPS query; USA Tech Deals uses a generic Wh/W × fixed-efficiency estimate, but HoldBackup uses manufacturer runtime charts, Galco includes battery-condition factors and CyberPower offers its model calculator. | HOLD: no verified stable weak US top-10 result and no two unique advantages. |
| Shipping dimensional-weight calculator | — | FedEx and carrier-specific / multi-carrier tools already implement live carrier divisors, thresholds, rounding and billable weight. | REJECT. |
| JSON diff / cron parser (developer) | — | Current pages cover nested JSON diffs, tree views, patch/validation and cron next-run/time-zone features; no material gap established. | REJECT / do not clone. |
| Existing electrical / construction clusters | — | Existing Wire Size, Conduit Fill, Time, Gravel, Fence, Paint, Mulch, Deck, Paver and other live tool clusters remain protected by their observation / no-repeat rules. | NO duplicate URL; reopen only on new material evidence. |

### Additional prior-screen categories retained as no-build / hold

- Woodworking cut lists / nesting and stair/joinery calculators: multiple specialist tool libraries already cover these jobs.
- Rainwater harvesting, native seed / pure live seed, grass seed / overseeding, crafts (quilt binding, curtains, cross-stitch), two-stroke oil mix and ice-melt: direct calculators or authoritative product/rate references already cover the core tasks; exact assumptions are product, species or region dependent.
- Pallet strapping, pallet packaging, generator runtime, air compressor fill time, dehumidifier sizing and well pressure tank sizing: already screened in this PR's preceding log entries; do not repackage them with synonyms.
- Horse arena footing, French drains, landscape fabric, drip irrigation, trailer tongue weight, pull-box sizing, concrete joints, recipe cost, container loading, spray nozzle flow, weld heat input, screw conveyor, cooling tower cycles, boat propeller pitch, grain-bin capacity and speaker-box sizing: prior no-build / hold decisions remain in force.
- No-health / dosage calculator or other high-risk regulated/safety-critical tool is proposed in this round.

### Overall outcome and next gate

- Cross-category screening found **one priority lead only: Brick Calculator**. Board Foot is retained as a lower-priority hold because external volume estimates look attractive but direct competition already includes capable multi-row and supplier-billing calculators. Drywall, sourdough, pizza dough and test grade were screened and not advanced.
- **No new tool is approved for implementation yet.** The next research action is to independently verify the Brick Calculator US SERP on repeat days/devices; confirm whether the parked #2 result still appears; inspect all leading direct competitors, especially General Shale, LimeWorks, BuildByCalc and BuildersCount; and prove two lasting user-facing advantages. If those gates fail, record zero qualified candidates rather than forcing a build.
- The KWS report's Google Ads Competition Index is advertiser competition and must never be mislabeled as organic SEO difficulty. Third-party difficulty values are directional only. No search position in this report is guaranteed.
- No paid credits/API, paid trials or money used. No verified volume/KD/CPC beyond the explicitly labeled third-party estimates. No code, page content, catalog, sitemap, internal links, staging, production, DNS, PR merge or deployment changed by this research pass. This section updates documentation on PR #111 only.

### Public sources checked

- KWS Trends US Brick Calculator report (updated 2026-11-10): https://www.kwstrends.com/keywords/us/brick-calculator
- Parked #2 result from that report: https://brickcalculator.co/
- Patron Group brick-work calculator: https://www.patrongroup.org/tools/calc/civil-works/brick-work
- General Shale brick calculators: https://generalshale.com/brick-calculators/
- LimeWorks brick / repointing calculator: https://www.limeworks.us/calculator/calc_brick.php
- Hedberg masonry product calculators: https://www.hedberghome.com/resources/masonry-product-calculators/
- BuildByCalc brick calculator: https://buildbycalc.com/brick-calculator/
- BuildersCount mortar calculator: https://builderscount.com/mortar-calculator/
- KWS Trends Board Foot report: https://www.kwstrends.com/keywords/us/board-foot-calculator
- SM Restore board-foot calculator: https://sm2restore.com/board-foot-calculator/
- Calcnaut board-foot calculator: https://calcnaut.com/board-foot-calculator/
- ToolNeko board-footage calculator: https://toolneko.com/en/tools/board-footage-calculator/
- Rough Estimator board-foot calculator: https://roughestimator.com/board-foot-calculator
- BoardFeetCalculator: https://boardfeetcalculator.com/Online-Board-Foot-Calculator.php
- KWS Trends Drywall report: https://www.kwstrends.com/keywords/us/drywall-calculator
- Toolwick drywall calculator: https://toolwick.com/drywall-calculator/
- BOQ Estimations drywall calculator: https://boqestimations.com/drywall-calculator/
- DryCalcPro: https://drywallcalculators.org/
- KWS Trends Sourdough report: https://www.kwstrends.com/keywords/us/sourdough-calculator
- KWS Trends Pizza Dough report: https://www.kwstrends.com/keywords/us/pizza-dough-calculator
- ChefsBinge pizza dough calculator: https://chefsbinge.com/pizza-dough-calculator/
- KWS Trends Test Grade report: https://www.kwstrends.com/keywords/us/test-grade-calculator
- TestGradesCalculator: https://testgradescalculator.com/
- RapidTables test calculator: https://www.rapidtables.com/calc/grade/test-calculator.html
- KWS Trends exponent report: https://www.kwstrends.com/keywords/us/exponent-calculator
- KWS Trends square-root report: https://www.kwstrends.com/keywords/us/square-root-calculator
- KWS Trends logarithm report: https://www.kwstrends.com/keywords/us/log-calculator
- KWS Trends Fuel Cost report: https://www.kwstrends.com/keywords/us/fuel-cost-calculator
- KWS Trends Salary-to-Hourly report: https://www.kwstrends.com/keywords/us/salary-to-hourly-calculator
- AAA Fuel Cost Calculator: https://gasprices.aaa.com/aaa-gas-cost-calculator/
- FuelEconomy.gov Trip Calculator: https://fueleconomy.gov/trip/
- FedEx dimensional-weight calculator: https://page.message.fedex.com/weight_calculator/
- PackageTheWorld multi-carrier dimensional-weight tool: https://www.packagetheworld.com/tools/dimensional-weight-calculator


## 2026-11-18 — Deep US SERP verification: Brick Calculator opportunity

### Exact keyword evidence
- Primary query: brick calculator.
- KWS Trends US / Google Web report updated 2026-11-10: estimated average monthly searches 6,600; Google Keyword Planner bucket represented as 8,100 monthly searches; third-party estimated SEO difficulty 1/100; top-of-page bid $1.05–$3.88; Google Ads Competition Index 2/100. The Ads Competition Index is advertiser competition, not organic ranking difficulty.
- KWS estimates a May 2026 peak of 11,000 monthly searches and a much lower September value; seasonal variation matters.
- Related estimates: brick wall calculator 650/mo (KD 28); brick wall cost calculator 190/mo (KD 3); brick and mortar calculator 150/mo (KD 7); brick paver calculator 170/mo (KD 32); fire pit brick calculator 53/mo (KD 0); brick weight calculator 67/mo (KD 5).
- These are third-party/KWS estimates, not first-party GSC demand or guarantees. No paid keyword tools were used.

### Reported US top-10 snapshot and live page inspection
KWS Trends' 2026-11-10 US Google Web snapshot reported this top organic order:
1. General Shale — generalshale.com/brick-calculators/
2. BrickCalculator.co — brickcalculator.co/
3. LimeWorks — limeworks.us/calculator/calc_brick.php
4. Google Play brick calculator app
5. Patron Group — patrongroup.org/tools/calc/civil-works/brick-work
6. Consumer Builders Supply — consumersbuilderssupply.com/index.php/brick-calculator/
7. YouTube result
8. AWBS — awbsltd.com/brick-and-block-calculator
9. MKB Udyog — mkbudyog.com/brick-calculator-india
10. Hedberg Home — hedberghome.com/resources/masonry-product-calculators/

### Weak-page investigation findings
- #2 BrickCalculator.co — strong inactive-page signal. KWS still records it as result #2 in its 10 Nov snapshot. Directly opening the live URL on 18 Nov returns a Namecheap parked/auction landing page, not an operational calculator. Public search indexing still contains cached calculator copy and input details (wall dimensions, wall thickness, openings, waste, mortar and cost). This is a material index/live mismatch. Do not claim a current stable #2 position: the evidence is one dated capture, not repeated independent Google-US checks.
- #5 Patron Group — weak content/method fit. It publishes an example rather than a clear US-native calculator. It assumes 230 × 115 × 75 mm bricks, a 10 mm joint and a 1:6 cement:sand ratio. It prints a cement-volume arithmetic typo: 0.2926 × (1/7) is approximately 0.0418 m³, not the displayed 0.425 m³. Its subsequent 1.22-bag result is closer to the smaller value, suggesting a decimal-place typo in the intermediate figure. This is a published-example defect, not proof that a runtime engine is wrong.
- #8 AWBS — UK supplier tool, metric-only; uses standard house bricks or concrete blocks, single/double skin and a fixed 10 mm mortar joint. The inspected page describes one wall and does not show opening deduction controls. Useful for its UK market, but weaker for US-specific intent.
- #9 MKB Udyog — India-local tool. It supports feet/metres, selected or custom sizes, mortar gap, rupee pricing, cement/sand rates and waste. Its guidance says doors/windows are not deducted, multiple walls must be calculated separately, and curved walls/columns are not handled. Its India-specific size/rates make it a weaker fit for the US query, but it is not a broken tool for its intended market.
- #1 General Shale — established manufacturer brand, not a weak company. Its current directory lists Brick Cost and Thin Brick Cost calculators, but the linked Brick Wall Cost Calculator target is a downloadable .xls.zip file, not a browser-native interactive tool. This is a delivery-format/usability limitation for users seeking an instant web calculation.
- #3 LimeWorks — relevant but product-specific. Its tool estimates LimeWorks NHL/Ecologic mortar and other product materials, including brick repointing/building, product, mix ratio, joint and brick dimensions. It is not a neutral multi-supplier US project takeoff.
- #4 Google Play app — requires installation rather than an instant browser-first interaction. The app listing itself is not evidence of poor functionality.
- #6 Consumer Builders Supply — inconclusive. The page parser exposes image/input placeholders but no readable form labels or usable output. Insufficient evidence to call it broken.
- #7 YouTube — video format rather than a direct interactive calculator; partial result, not a broken page.
- #10 Hedberg Home — product-coverage calculators: mortar coverage by brick size/product, stone/veneer coverage, brick count per bag and wall ties per 16 bricks. It does not expose a full neutral wall-quantity project estimate, but is a useful supplier reference.

### Strong direct competitors outside the reported top ten
- BuildByCalc (US): ten brick sizes from BIA tables; opening-area deduction; wall thickness; waste; mortar volume; premix bags; masonry cement and sand; user-entered prices; copy/share/print; examples and sources. Strong one-wall estimator. The inspected form did not show bond-pattern selection or multi-wall project list.
- BuildersCount (US): bricks or blocks; modular/queen/king/utility; wall or brick-count input; doors/windows; independent brick and mortar waste; Type N/S; water, premix, cement/sand, price and sources.
- Metre2: browser tool with US and other regional presets/custom sizes; multiple named wall sections; solid/cavity walls; outer/inner leaves; wall ties, corners/returns, mortar, cement/sand, prices, pack counts, course checks and HTML export. This is a capable project-level competitor and defeats simplistic differentiation based only on multi-wall totals, cavity walls, ties, coursing, procurement or export.
- Other current tools include CalcBuilt, NumberBench, HomeEquityMath, Calk-USA, MoneyDeck and YardsAndTons. Several already support US sizes, openings, waste, mortar bags and cost breakdowns. A new ZemTools page must compare against these, not only the ten results in the KWS snapshot.

### Distinct feature-gap assessment
- A basic US brick calculator (one rectangular wall, common brick size, opening area, 5–10% waste and mortar estimate) would be a duplicate. BuildByCalc, BuildersCount, Metre2, CalcBuilt and others already cover much of it.
- A simple multi-wall takeoff is not unique: Metre2 supports multiple wall sections, whole-job totals, cavity walls, returns, ties, courses and export.
- An editable US materials bill of quantities is not unique: BuildersCount and BuildByCalc already provide bricks, mortar, cement/sand and user-entered costs.
- One potential distinctive feature remains worth testing: bond-pattern-aware quantity corrections. The Brick Industry Association's Technical Note 10 discusses correction factors for bonds incorporating headers (for example, common bond) beyond ordinary running/stack bond base quantities. The inspected direct competitor forms did not show a user-selectable bond-pattern correction workflow. This must be designed and checked against the exact BIA tables; do not improvise factors.
- A second possible feature to test is a per-wall takeoff with named opening schedules and pattern/coursing breakdowns. However, Metre2 already has multi-wall sections and a coursing check, and BrickCalculator.co's cached version exposed individual opening controls. This is not yet a proven durable advantage.
- Generic claims such as “more accurate”, “better UI”, “more detailed FAQ” or “all-in-one” are not differentiators. Proposed advantages must be implemented and compared directly with BuildByCalc, BuildersCount and Metre2.

### Secondary query decisions
- Brick wall cost calculator — estimated 190/mo, KD 3. BuildRefs, HomeEquityMath, RemodelingExpense, Brick Industry Association and Angi cover cost/material/labour, wall types, columns/footings, state/regional prices or cost ranges. Do not create a separate URL; cost mode may be a supporting feature within a qualified brick page.
- Fire pit brick calculator — estimated 53/mo, KD 0. SwiftTools, BuildValu, BrickCalculator.info and Backyard Toasty already calculate round/square rings, courses, joints, waste and some cost, with firebrick/refractory mortar cautions. Do not create a duplicate from low KD alone.
- Brick weight calculator — estimated 67/mo, KD 5. Calculator Academy supports dimensions, density, void fraction, quantity, payload limits and unit conversion. No material gap; no separate tool recommended.
- Brick patio calculator — estimated 170/mo, KD 32. Direct patio calculators include rectangles/circles, paver patterns, base gravel, sand, edging and cost. This is distinct from wall brickwork and needs separate research if ever considered; no build proposed here.

### First-party GSC and market evidence
- Connected Search Console: sc-domain:zemtools.com; Web; United States; 2026-10-18 to 2026-11-15. The export returned 327 US query rows, but zero rows containing brick, mortar or masonry.
- This does not prove no US demand; it means ZemTools has no surfaced first-party query evidence in the available export.
- External search estimates and one SERP snapshot warrant investigation, but do not establish rankability on their own.

### Final decision — priority lead for further validation, not build approval
- The weak-page investigation trigger is satisfied: a reported #2 result now resolves to a parked auction page; #5 has a published intermediate arithmetic typo and non-US method; #8 and #9 are respectively UK- and India-localized for a US query. The report is dated 2026-11-10; stable current US positions have not been independently repeated.
- Brick Calculator remains the single priority investigation lead, but is NOT approved for implementation. Direct competition outside the top ten is strong and a generic estimator would be a duplicate. Bond-pattern-aware BIA corrections look like one potential differentiator, but a second durable advantage over Metre2 / BuildByCalc / BuildersCount has not been proved.
- Before build approval, the next free gate must: (1) obtain at least one additional independent/repeat US SERP capture and record date/device; (2) verify exact BIA bond correction factors and establish a second meaningful advantage that the strongest competitors do not already provide; (3) prepare a tested feature comparison and small calculation prototype against known BIA examples.
- If these gates fail, retain HOLD and do not create a URL. No claim of easy top-10 or top-5 likelihood is justified.
- No paid SEO credits/APIs, trials or services used. No unverified volume/KD/CPC or ranking probability represented as first-party fact. No source code, tool page, category, catalog, sitemap, internal links, staging, production, DNS, merge or deployment changed.

### Public sources checked
- KWS Trends US Brick Calculator report / US Google Web snapshot (2026-11-10): https://www.kwstrends.com/keywords/us/brick-calculator
- BrickCalculator.co live direct fetch (currently Namecheap parked page): https://brickcalculator.co/
- General Shale directory: https://generalshale.com/brick-calculators/
- General Shale linked calculator spreadsheet: https://generalshale.com/wp-content/uploads/2020/08/Brick-Wall-Cost-Calculator.xls.zip
- LimeWorks: https://www.limeworks.us/resources/brick-calculator/
- Patron Group: https://www.patrongroup.org/tools/calc/civil-works/brick-work
- Consumer Builders Supply: https://www.consumersbuilderssupply.com/index.php/brick-calculator/
- AWBS UK: https://www.awbsltd.com/brick-and-block-calculator
- MKB Udyog India: https://www.mkbudyog.com/brick-calculator-india
- Hedberg Home: https://www.hedberghome.com/resources/masonry-product-calculators/
- BuildByCalc: https://buildbycalc.com/brick-calculator/
- BuildersCount: https://builderscount.com/mortar-calculator/
- Metre2: https://www.metre2.co.uk/brickblockcalculator.html
- CalcBuilt: https://www.calcbuilt.com/brick-calculator/
- NumberBench: https://numberbench.com/brick-calculator
- HomeEquityMath: https://homeequitymath.com/brick-calculator
- Calk-USA: https://www.calk-usa.com/calculator/brick/
- Brick Industry Association Technical Note 10: https://www.gobrick.com/media/file/10-dimensioning-and-estimating-brick-masonry.pdf
- Fire-pit calculators: https://swiftoolsapp.com/fire-pit-brick-calculator/ ; https://buildvalu.com/calculators/concrete-masonry/fire-pit-brick-calculator/ ; https://brickcalculator.info/brick-fire-pit-calculator/ ; https://backyardtoasty.com/fire-pit-brick-calculator/
- Brick weight calculator: https://calculator.academy/brick-weight-calculator/
- Brick wall cost sources: https://buildrefs.com/cost-estimators/concrete-masonry/brick-wall-cost-calculator/ ; https://homeequitymath.com/brick-wall-cost-calculator ; https://www.remodelingexpense.com/costs/cost-of-brick-walls/ ; https://www.gobrick.com/resources/square-foot-pricing


## 2026-11-18 — Global English-language keyword hunt (not US-only)

### Scope and evidence

- User explicitly clarified that ZemTools targets a global audience and future keyword hunts must not be US-only.
- Research scope for this round: English-language search tasks with measurable international demand, using global country distributions and non-US market examples from the UK, Australia, South Africa, Philippines, Nigeria and other countries. The website's current sitemap and Stage 1 keyword inventory were checked to avoid duplicate tools, recently optimized pages and previously rejected subjects.
- Fresh connected GSC export: property sc-domain:zemtools.com; Search type Web; 2026-10-18 through 2026-11-15 (latest returned data). It returned **687 query/page rows across 47 countries**, with **360 rows outside the United States**. Largest non-US country row totals: UK 129, Australia 69, Canada 22, Netherlands 16, New Zealand 10, India 10, Germany 9, France 6. These are query rows, not users, visits or unique queries.
- No returned global GSC query row contained tile, grout, cement, plaster, screed, unit converter, working days, business days or roof pitch. This is not proof of zero worldwide demand; it means the property has not yet surfaced those terms in this short export.
- All external search-volume and difficulty values below are third-party KWS Trends estimates, not Google-confirmed monthly counts or ranking guarantees. The country report URL is often a US Google Web snapshot with a country-distribution module showing estimated worldwide totals. Keep the distinction clear: worldwide demand totals do not turn a US-only organic ranking snapshot into a global SERP.
- No paid credits, keyword APIs, subscriptions or trials used. No code, URLs, tool catalogue, sitemap, internal links, staging or production changed.

### Main global demand screen

| Query | Estimated worldwide monthly searches | Distribution / competition note | Outcome |
|---|---:|---|---|
| Tile calculator | 26,000 | 84 countries; US 42%, Philippines 12%, UK 10%, Australia 5.4%, South Africa 3.8%, Pakistan 3.1%, Canada 2.5%, Nigeria 2.5%, plus 74 other countries. The US report shows KD 5, but this is US keyword difficulty, not a global score. | PRIORITY INVESTIGATION, then HOLD after expanded worldwide competitor review. |
| Working days calculator | 42,000 | 92 countries; US 31%, UK 14%, India 9.5%, Australia 5%, Canada 4.3%, Philippines 3.3%, NZ 2.6%, Germany 2.3%, Singapore 1.9%, plus 82 other countries. | Do not add a duplicate URL: overlaps the existing Time / Business Hours cluster and prior Stage 1 intent mapping. Global public-holiday data and several established country-aware competitors already serve the job. |
| Cement calculator | 14,000 | 67 countries; US 47%, India 21%, Nigeria 7.1%, Canada 6.3%, UK 4.2%, Philippines 2.8%, Australia 1.9%, South Africa 1.9%. US report KD 40. | Reject as a standalone candidate for now: the US organic snapshot is led by Calculator.net and major cement/concrete manufacturers, and a global version requires clear mix, bag-size and local standards boundaries. |
| Grout calculator | 6,100 | 53 countries; US 59%, UK 12%, Australia 6.6%, Canada 6.6%, India 2.8%, plus 43 other countries. | Reject as a standalone page: search intent is heavily brand/product-specific (Mapei, Laticrete, TEC, Bostik, etc.) and manufacturers already supply coverage estimators. Consider grout as a materials feature only if another distinct tool passes. |
| Roof pitch calculator | 30,000 | 84 countries; US 60%, Canada 9.7%, Australia 7.7%, UK 7.7%, India 2.4%, NZ 1.9%, Philippines 1.9%, Ireland 1.6%, plus 74 other countries. Intent in the report is 100% informational. | Reject for now: page-one results include OmniCalculator, MyCarpentry, RoofSnap, SubcontractorHub, TimberBuild and Calculator.net; roof design / structural limits raise the trust bar. |
| Unit converter | 480,000 | 121 countries; US 42%, India 15%, Philippines 6.9%, Malaysia 4.6%, Mexico 3.8%, Vietnam 2.5%, Egypt 2.0%, Canada 1.7%, Türkiye 1.7%, UK 1.7%, plus 111 other countries. | Reject as a new standalone tool on present evidence: very large demand but highly established converter domains and broad intent; no defensible weak page or focused wedge established. |
| Time calculator | 1,200,000 | 121 countries; US 51%, India 18%, Philippines 5.6%, UK 4.6%, Canada 3.1%, Australia 2.5%, plus 111 other countries. | Existing ZemTools tool; high third-party US KD 77 and no-new-URL / observation rules apply. |

### Tile Calculator — expanded global competitor review

#### Demand and initial SERP signal
- KWS Trends' Tile Calculator report (updated 2026-10-30) estimates **26,000 worldwide searches/month across 84 countries**, with only 42% in the US. This makes it materially more international than US-centric queries such as paver or roofing calculator.
- The same report's US organic snapshot lists Frank Key at #1, House of Petra / Petra Palumbo at #2, Sonata Tiles at #3, a mobile app at #4, Amazing Floors Canada at #5, an iOS app at #6, YouTube at #7, Awajis at #8, VizualizeAI at #9 and Awajis again at #10. The order is specifically a US snapshot checked 2026-10-30; it is not a global/country-by-country rank report.
- Potential weak-result evidence in that snapshot:
  - House of Petra's indexed Tile Calculator page currently exposes the title but no calculator fields/results in the fetched live content; it functions largely as a tile retailer/product page. Treat as a weak or stale search-result match, not proof of a deliberately broken calculator.
  - Sonata Tiles' fetched calculator URL exposed only a minimal page body with no readable calculator controls or output. This is an incomplete-fetch signal; do not claim the live JavaScript calculator is broken without browser execution.
  - Amazing Floors' page is a basic room length/width and tile size calculator with waste allowance and a project cost estimator including substrate prep, waterproofing and electric heating. It is not weak overall, but its tile-count section is more basic.
  - Awajis' calculator accepts tile dimensions, area dimensions or area, grout gap, box size and optional unit price. It explicitly calculates coverage with grout gap. This is a relevant working competitor, though primarily a simple quantity estimator.
  - VizualizeAI exposes multiple areas, room presets, fixture exclusions, common tile presets, layout pattern selector, boxes and box pricing. This is already a capable tool; a generic tile-count page would not beat it on basic scope.
- Google AI Overview in the report names OmniCalculator and Calculator.net as tile-estimation resources. These are established direct alternatives and must be included in any comparison.

#### International market examples checked
- South Africa:
  - Build It calculator is a very simple surface-dimensions / 10% waste estimator.
  - Construction South Africa explicitly says its tool uses tile face area, does not account for grout-joint spacing, does not calculate cutting layout, and excludes adhesive/grout.
  - 99Tools SA is a basic tile / box / waste quantity tool.
  - Mzansi Tools describes a browser-only simple tile/box calculator, with the public crawler showing a JavaScript-dependent empty state; do not call it broken from that fetch alone.
  - Strong local competitors also exist: CalcSA estimates tiles, adhesive and grout; BouWise handles floor/wall/shower/backsplash, adhesive, grout and a copy/link/material list; Italtile supports multiple areas, several room shapes, floors and walls; CTM supports multiple rooms and wall measurements.
- Nigeria:
  - OdotTools calculates tile cartons, quantity, a cement laying bed and optional local price; NigeriaBuildingCost covers tile quantity, adhesive/grout and editable local rates. Both are credible local alternatives.
- Philippines:
  - Home Solutions Depot supports length × width or total area, multiple measurement units, tile presets, waste and a grout estimate.
  - Floor Center offers tile quantity, 10% allowance, tile adhesive and grout estimates using its stated coverage assumptions.
- UK / other markets:
  - Frank Key is the UK supplier result in the US report's page-one snapshot.
  - Petra Palumbo is an international tile retailer that ships worldwide, but its fetched page did not expose a working calculator interface.
  - Worldwide availability of tools does not itself prove that any specific page ranks in every local Google SERP. No repeatable Google rank position was obtained for the South African, Nigerian or Philippine examples during this pass.

#### Advanced competitors defeat the obvious differentiation
- Simple “tiles + box count + waste” is already served by numerous local and global tools.
- Adding grout-gap calculation alone is not unique: Awajis and other tools include it.
- Adding adhesive and grout coverage alone is not unique: CalcSA, BouWise and Floor Center cover those materials.
- Adding multiple room/wall areas, fixtures/openings, patterns and costs is not a sufficient claim on its own: VizualizeAI, CTM and Italtile already offer major parts of that workflow.
- Most importantly, detailed tile-layout/cut-list/true offcut planning is now served by strong specialist tools:
  - Layometry: 3D connected wall/floor surfaces, niches/openings/columns, uneven walls, patterns, cut list and CSV/JSON export.
  - Herron: actual room geometry, pattern library, per-piece cut dimensions, sliver warnings, offcut reuse, material/pack costing.
  - Tilerio: L/T/U-shaped rooms, grid orientation, patterns, grout and offcut reuse.
  - LayingPlanner: layout optimisation, material estimate, room shapes and PDF/share.
  - TileLayoutPlanner.com: multi-wall layouts, obstacle cut calculations, corner strategy and cut list.
  - TilePlan Pro: multi-pattern layout, dimensions, cut lists and export.
  - Anyone Can Lay A Floor: exact piece dimensions, edge cuts and layout-centering workflow.
- This means the most plausible product advantage (a visual cut-aware layout and offcut optimizer) is itself a well-served specialist niche, not an unoccupied gap.

#### Tile Calculator decision
- The weak-result trigger is present in one US snapshot: at least one listed page (#2 House of Petra) currently has no visible functioning calculator in the fetched content, and another (#3 Sonata Tiles) cannot be verified from the returned page content. However, the current US snapshot is only one capture and the same query family has capable worldwide/regional competitors.
- **Decision: HOLD / DO NOT BUILD.** Do not create a simple Tile Calculator page from the global volume and US KD score alone. No two durable ZemTools differentiators over Awajis, VizualizeAI, regional material calculators and specialist layout planners have been proven. Reopen only if a material, user-tested workflow gap remains after comparing those tools, and repeat local SERP checks confirm weak direct pages in more than one target country.

### Other global topics screened

- **Cement calculator:** 14,000 worldwide monthly searches from 67 countries, but US page-one snapshot is headed by Calculator.net, Quikrete, Smyrna Ready Mix, Concrete Network and Sakrete; lower results include Source4Me UK, CTS Cement and ConcreteCalculatorMax. It would require strict distinction between ready-mix concrete volume and cement/sand/aggregate mix proportions plus locale-specific bag weights and product yields. No clear two-feature advantage found; reject as a new general cement/concrete page.
- **Cement block calculator:** KWS related-query estimate shows 4,000/month for the US related keyword, but global volume was not verified. Competitors already offer US/UK/Australian presets, opening deductions, wall courses, mortar/cement/sand, core fill, costs and regional bag sizes (ConcreteBlockCal, ConcreteCalculator.uk, FigureSure, Tekscape, GlobalCalc). No meaningful opening; reject.
- **Grout calculator:** 6,100/month worldwide, but the reported results are product-led and dominated by Mapei, Laticrete, Merkrete, Bostik, SGM, TEC and Weber. No neutral calculator gap proven; reject standalone URL.
- **Working days calculator:** 42,000/month worldwide. The task overlaps the existing Time / Business Hours tools and previous Stage 1 keyword mapping, so no duplicate URL. Public competitors OpenWorkdays (246 countries/territories), Day Off Atlas (243+ countries), Calendar Universe (10 countries) and BusinessDaysCalc already handle holidays and country-aware dates. Reopen only as a measured feature opportunity in an existing page after checking the current supported workflow, not as a synonym URL.
- **Roof pitch calculator:** 30,000/month worldwide; KWS top organic snapshot includes OmniCalculator, MyCarpentry, RoofSnap, SubcontractorHub, TimberBuild and Calculator.net. Structural/roofing accuracy and informational intent make it a poor speculative duplicate.
- **Unit converter:** 480,000/month worldwide, but broad query and major incumbents; no focused competitive wedge.
- **Time calculator:** 1.2 million/month worldwide but existing ZemTools page, third-party US KD 77 and strong competition. No new URL.
- **Business days / time, working hours and related date queries:** protect the existing Business Hours / Time pages; no cannibalising variants.

### Global hunt conclusion

- The worldwide search data corrects the earlier US-only perspective and shows that ZemTools already receives query impressions from a broad set of countries.
- This global sweep surfaced attractive volumes, but most topics either overlap existing tools or have stronger regional/specialist competitors than the headline difficulty number suggests.
- **ZERO QUALIFIED NEW-TOOL CANDIDATES IN THIS GLOBAL PASS.** Tile Calculator is the main hold for future reconsideration, not a build approval. Cement/block, grout, roof pitch and unit conversion were rejected; working days remains within existing Time/Business Hours scope.
- Continue global English-language discovery and always state the country coverage of any SERP snapshot. Do not present a US ranking list as a worldwide ranking list. If a keyword is important in only one country, mark it country-specific rather than calling it global.
- No paid tools/credits/API usage. No estimated worldwide volume has been passed off as verified first-party search volume. No code, page, catalogue, sitemap, internal links, staging, production, PR merge or deployment changed.

### Public sources checked

- KWS Trends Tile Calculator (US report with worldwide distribution): https://www.kwstrends.com/keywords/us/tile-calculator
- House of Petra tile calculator: https://houseofpetra.com/pages/tile-calculator
- Sonata Tiles calculator: https://sonatatile.com/Calculator/
- Frank Key tile calculator: https://www.frank-key.co.uk/calculators/tile-calculator
- Amazing Floors tile estimator: https://amazingfloors.ca/tile-contractor-online-estimate
- Awajis tile calculator: https://calc.awajis.com/home/tile-calculator/
- VizualizeAI tile calculator: https://www.vizualizeai.com/tile-calculator
- Build It South Africa: https://www.buildit.co.za/Calculators/tile
- Construction South Africa: https://www.constructionsouthafrica.co.za/tile-calculator/
- 99Tools SA: https://99tools.co.za/construction/tile-calculator/
- Mzansi Tools: https://mzansitools.co.za/tile-estimator
- CalcSA: https://calcsa.co.za/tiles/
- BouWise: https://bouwise.co.za/za/calc/tile/
- Italtile: https://www.italtile.co.za/tile-calculator
- CTM South Africa: https://www.ctm.co.za/help/quotes-orders/tile-calculator-page-category.html
- OdotTools Nigeria: https://odotservices.com.ng/tools/tile-calculator
- NigeriaBuildingCost: https://nigeriabuildingcost.ng/wall-tile-calculator
- Home Solutions Depot Philippines: https://www.homesolutions.com.ph/tile-calculator
- Floor Center Philippines: https://www.floorcenter.com/
- Layometry: https://layometry.com/en/planner
- Herron: https://herron.app/
- Tilerio: https://tilerio.com/
- LayingPlanner: https://layingplanner.com/en
- TileLayoutPlanner: https://tilelayoutplanner.com/
- TilePlan Pro: https://tileplan.cc/
- Anyone Can Lay A Floor: https://anyonecanlayafloor.com/tools/tile-layout-planner
- KWS Trends Cement Calculator (US report with worldwide distribution): https://www.kwstrends.com/keywords/us/cement-calculator
- KWS Trends Grout Calculator (US report with worldwide distribution): https://www.kwstrends.com/keywords/us/grout-calculator
- KWS Trends Roof Pitch Calculator (US report with worldwide distribution): https://www.kwstrends.com/keywords/us/roof-pitch-calculator
- KWS Trends Unit Converter (US report with worldwide distribution): https://www.kwstrends.com/keywords/us/unit-converter
- KWS Trends Working Days Calculator (UK report with worldwide distribution): https://www.kwstrends.com/keywords/uk/working-days-calculator
- OpenWorkdays: https://openworkdays.com/
- Calendar Universe: https://calendaruniverse.com/tools/working-days-calculator/
- Day Off Atlas: https://dayoffatlas.com/
- BusinessDaysCalc: https://businessdayscalc.com/en
- Concrete Block Calculator: https://concreteblockcal.com/
- ConcreteCalculator.uk: https://concretecalculator.uk/block-calculator/
- FigureSure: https://figuresure.com/concrete-block-calculator/
- Tekscape: https://tekscape.io/tools/construction/concrete-block-calculator
- GlobalCalc: https://globalcalc.net/c/us/concrete-block-calculator/


## 2026-11-18 — Global hunt round 2: aquarium, pool, subtitle, print and specialist utility workflows

### Scope, data and controls

- Continued the global English-language hunt after the user confirmed ZemTools is a worldwide site, not US-only.
- Re-read the prior global-hunt decisions and the live sitemap to avoid duplicating the prior brick/tile/cement/grout/roof-pitch/unit-converter/working-days/UPS/etc. candidates.
- Fresh Search Console export for `sc-domain:zemtools.com`, Web, 2026-10-18 to 2026-11-15: **687 query/page rows from 47 countries**. There were **zero surfaced query rows** containing aquarium, fish tank, pool salt, subtitle, SRT, bleed, book spine, coffee ratio, spoke length, paper GSM or FPS. This is no first-party signal in the available export, not proof that worldwide demand is zero.
- No paid keyword tools, SEO credits or trials were used. Public market estimates are explicitly marked third-party, and no SERP snapshot is represented as a verified global ranking. Country-specific SERP snapshots are labelled by country and capture date.
- No website/code/catalog/sitemap/production changes were made; this entry is documentation-only on PR #111.

### Highest new global-market investigation lead — Aquarium Volume Calculator

#### Demand estimate and geography
- KWS Trends US report updated 2026-11-13 estimates **11,000 average monthly searches worldwide across 74 countries** for `aquarium volume calculator`. US share 29%, UK 15%, India 11%, Australia 8.7%, Canada 8.7%, Philippines 8.7%, Malaysia 1.7%, UAE 1.1%, Bangladesh 1.1%, South Africa 0.8%, and 64 other countries 14%.
- A separate UK report updated 2026-11-15 gives **9,100 worldwide searches/month**, with a similar mix (US 29%, UK 15%, India 10%, Australia 8.6%, Canada 8.6%, Philippines 8.6%). Because the two report captures disagree on the global total, use a directional range of **about 9,100–11,000/month**, not a falsely precise single number.
- KWS estimates SEO difficulty 18/100 for the US and UK reports. This is a third-party metric, not Google's score or ranking probability. US Keyword Planner volume is 4,400/month and UK Keyword Planner 1,600/month; these country-specific Ads figures differ from global search totals and are not organic-competition measures.
- Related query examples include US report estimates of `volume of aquarium calculator` 3,600/mo, `calculate aquarium volume` 2,400/mo, `aquarium volume calculator gallons` 480/mo and UK `aquarium volume calculator litres` 150/mo. These are directional report estimates, not GSC counts.

#### Two country-specific page-one snapshots

**United States — KWS Trends capture 2026-11-13:**
1. Google Play aquarium calculator app
2. CalculatorSoup tank calculator
3. AqAdvisor
4. Advanced Aquarium Concepts
5. Child Liberation Foundation profile page whose body is an unrelated SEO-style aquarium-volume article with outbound keyword-stuffed links
6. Google Play aquarium calculator app
7. FishTankMath
8. Diesyst reef calculator
9. Cavrei profile page with aquarium-volume SEO content
10. TankVolume-Calculator.com aquarium page

**United Kingdom — KWS Trends capture 2026-11-15:**
1. AquaCadabra
2. Swell UK
3. OmniCalculator
4. Charterhouse Aquatics
5. Bulk Reef Supply
6. GetAquariumTracker
7. Hamza's Reef
8. FinSwap water-volume calculator
9. AllPondSolutions
10. AquaticCommunity volume converter

- The US snapshot includes at least two obvious poor search-result matches: Child Liberation Foundation's page is an unrelated nonprofit profile populated with SEO copy and unrelated keyword links; Cavrei is likewise a profile/SEO-content URL, not a dedicated calculator. These are weak/mismatched results, but do not mean the legitimate nonprofit or profile domain itself is a weak business.
- FishTankMath is shown at reported US #7 with a third-party domain score of 7. Direct fetch failed, so no claim about its actual runtime functionality is made.
- TankVolume-Calculator.com is shown at #10 with a third-party domain score of 9. Directly inspected page offers a basic rectangular aquarium form with length, width, height and optional water fill depth; reports total and filled volume in US gallons, litres, cubic feet, cubic metres and UK gallons. It recommends a generic 10–15% substrate/hardscape deduction in text but the visible main form has no separate measured substrate or decoration inputs, and it has no direct glass-thickness input despite describing glass thickness in its FAQ. This is a genuine feature-depth / method-transparency gap; it is not a broken calculator. The site links separate pages for several other tank and vessel shapes.
- UK #6 GetAquariumTracker (domain score 11), #7 Hamza's Reef, #8 FinSwap (score 9) and #10 AquaticCommunity provide lower-authority/older looking results, but the fetch did not establish that all are technically broken. Hamza's Reef timed out and FinSwap/AquaticCommunity returned no readable page lines; do not claim they are broken from failed extraction alone.

#### Strong direct competitors outside / within the page-one snapshots
- OmniCalculator is a high-strength direct result in the UK snapshot.
- CalculatorSoup and AqAdvisor appear in the US snapshot.
- AquariumVolume.com offers 20 tank shapes, internal dimensions, fill height, brand/size references, a displacement calculator and a separate sump-volume calculator, and supports multiple languages.
- FishComfort advertises 54+ aquarium tools including volume for six tank shapes, tank weight, glass thickness, substrate, stocking, water chemistry, dosing, filter turnover, lighting, pumps and other reef/freshwater workflows.
- Fishhear calculates rectangular/cylinder/bowl volume in litres, UK/US gallons, adjusts for glass thickness, estimates a 90% fill/net water volume and provides a stocking guideline and CSV/print/copy.
- HabitatCalc offers 14 aquarium/terrarium tools, including true water volume after glass, fill level, substrate and decor displacement, weight, substrate, heater/lighting/filter tools and a shared habitat project.
- AquaRithmetic and Aquarium Compass add net volume, units, weight, substrate, heater/filter and other husbandry tools; GillCalc also offers several fishkeeping calculators.
- These new specialist tools significantly narrow the gap suggested by the old US/UK SERP snapshots. A simple multi-shape calculator, metric/imperial units, substrate deduction, weight or sump total is not a unique differentiator.

#### Potential ZemTools advantages to test — not yet proven
1. A truly measured net-volume estimator that separately calculates internal water dimensions after glass thickness, actual waterline height, measured substrate depth/shape (including sloped beds) and entered hardscape/equipment displacement, rather than applying a generic fixed 10–15% deduction.
2. A multi-compartment system-volume builder for display tank + one or more sumps/refugia/canister chambers, with each compartment's geometry/fill state and displacement visible in one auditable result.
- Both ideas must be tested against AquariumVolume.com, HabitatCalc, FishComfort, Fishhear and the stronger SERP results. AquariumVolume.com already has 20 shapes and a separate sump calculator; HabitatCalc already handles displacement and shared projects. Neither proposed idea currently counts as a proven durable advantage over all strong competitors.
- Because aquarium calculations can be used to dose aquatic treatments, any future dosing-related feature should only apply a user-entered manufacturer's label rate to a clearly stated net-water volume. It must not prescribe treatment or imply species/medication safety.

#### Decision
- The weak-page investigation trigger is present in both country snapshots: the US list includes mismatched profile/SEO pages at reported #5 and #9, as well as lower-strength direct listings; the UK list includes low-strength/older-looking results around #6–8. These are single dated third-party rank snapshots, not repeatable independent Google observations.
- **Decision: HOLD / NOT BUILD-READY.** The demand is genuinely international and strong enough to keep in the investigation queue, but direct competition has rapidly become deep and specialist; a simple calculator would duplicate existing tools. Two durable ZemTools advantages are not yet established. Do not create a page or catalogue entry yet.

### Other fresh global/category screens

#### Pool Salt Calculator — reject as a global-first target
- KWS Trends US report updated 2026-11-10 estimates 12,000 searches/month worldwide across 23 countries; **83% comes from the US**, with Australia 6.0%, Canada 4.9%, New Zealand 1.1%, and only small shares elsewhere. This is substantially more US-dependent than the aquarium query.
- US organic snapshot top ten: Pentair (manufacturer), OmniCalculator, Swim University, The Pool Nerd, XtremePowerUSA, Hayward (manufacturer), InyoPools, PoolChemicalCalculator, YouTube, Zion Pool Service.
- The reported #10 Zion Pool Service page has a low third-party domain score (9), and #8 PoolChemicalCalculator score 22, but this does not establish that their formulas are weak. Manufacturer and specialist competitors occupy the higher positions.
- Related terms include salt calculator for pool (2,700/mo), salt water pool calculator (2,200/mo), calculating salt for pool (1,800/mo), swimming pool salt calculator (1,000/mo) in the US report. The Google Ads Competition Index 1/100 is advertiser competition, not organic SEO difficulty.
- Decision: REJECT for current global hunt because demand is 83% US-centric and the SERP includes Pentair/Hayward/Omni/strong pool specialists. Do not prioritize it as a global site opportunity.

#### Subtitle timing / SRT shift / FPS conversion — reject clone
- Fresh results show many dedicated tools with overlapping functionality: VisoraApp supports SRT/VTT and two-point synchronization for gradual frame-rate drift; ReelCaption supports SRT/VTT/SBV, global shift, partial shift, drift correction and encoding cleanup; ToolCMB supports range-limited shifts, several output formats/encodings and batch files; Subtitleiy supports many formats, partial sync and subtitle cleaning; additional tools include FaxiClip, SubtitleRocket, Sycamore, Toolus, Piezee and CaptionKit.
- A generic SRT time shifter or subtitle-delay calculator is therefore not a defensible new page. No reliable worldwide monthly search estimate was verified for this round.
- Decision: REJECT / NO BUILD. Reopen only for a distinct, underserved subtitle workflow with evidence beyond a single long-tail phrase.

#### Print bleed / book spine / publishing calculator — no separate tool now
- BookPrintTools already exposes 14 browser tools spanning spine width, cover dimensions/template, print bleed, trim size, DPI/pixels, margins/gutter, manuscript page/word count, print costs, book weight and royalty.
- OpenWorkstand has a privacy-focused Print Bleed / Trim / Safe Margin calculator covering standard paper sizes, custom sizes, mm/inches, pixels at selected DPI, a diagram and offline capability.
- A generic standalone print-bleed calculator or KDP spine calculator would duplicate multi-feature publishing tools and printer/publisher-specific workflows. Exact worldwide demand was not independently verified in the available free sources.
- Decision: HOLD / NO BUILD; research only if a specific printer-standard conversion or file-preflight gap becomes visible.

#### Coffee Ratio Calculator — reject clone
- A historical keyword list (not a current global measurement) listed `coffee ratio calculator` at 590 searches/month and KD 57.31; this figure is old and must not be treated as current volume.
- Fresh competitor pages include TextArray, Radiatus Tools, Brewio (12 brewing methods), Siip Coffee, Coffee Made Clear, CoffeeHQ and TheCoffeeRatio, with custom ratios, brewing methods, recipe scaling, bloom/pour schedules and yield calculations.
- Decision: REJECT / NO BUILD; small uncertain demand and established specialist tools.

#### Bike Spoke Length Calculator — reject speculative tool
- Fresh pages include TNAADO Tools (left/right spokes, ERD, hub flange and 0–4 cross geometry with independent vector tests), Electrobike Zone (Bafang/e-bike hub presets and left/right lengths), Icebike (measurement guide and safety caveats), b2KIT (3D lacing view/offline), and other dedicated calculators.
- Incorrect spoke length can affect wheel safety, and the public search pass did not verify worldwide monthly search demand or an under-served task.
- Decision: REJECT / NO BUILD at this time; no top-10 page-one opening proved.

### Global round 2 final outcome
- **Zero build-approved new tools.** Aquarium Volume Calculator is the only fresh globally distributed, material-demand lead retained for further investigation (directional worldwide estimate 9.1k–11k/month across 74 countries; US share 29%). It is a HOLD, not a build approval.
- Pool Salt is too US-centric for the global strategy. SRT shift, print bleed/book-spine and coffee ratio clusters already have multiple capable specialist tools. Bike spoke length has no validated demand and safety/accuracy constraints.
- Continue the global discovery policy: evaluate actual markets across countries, keep the US and UK ranking snapshots distinct, and do not infer worldwide rankings from a single-country report.
- No paid services/credits/APIs, paid trials, or keyword subscriptions used. No search volume, KD, CPC, traffic or ranking probability invented beyond clearly labelled dated third-party estimates.
- No tool code, category, page, internal link, catalogue, sitemap, staging or production change. The research notes are recorded on PR #111 only.

### Public sources checked
- KWS Trends Aquarium Volume US report (updated 2026-11-13): https://www.kwstrends.com/keywords/us/aquarium-volume-calculator
- KWS Trends Aquarium Volume UK report (updated 2026-11-15): https://www.kwstrends.com/zh/keywords/uk/aquarium-volume-calculator
- AquariumVolume.com (20 tank shapes and separate displacement/sump calculators): https://www.aquariumvolume.com/
- FishComfort 54+ aquarium calculators: https://fishcomfort.com/
- HabitatCalc (aquarium/terrarium calculators): https://habitatcalc.com/
- Fishhear net-volume tool: https://fishhear.com/
- AquaRithmetic: https://aquarithmetic.com/
- Aquarium Compass: https://aquariumcompass.com/tools
- GillCalc: https://gillcalc.com/
- AquariumCalcs: https://aquariumcalcs.com/tank-setup/tank-volume-calculator/
- TankVolume-Calculator.com reported US #10 page: https://tankvolume-calculator.com/aquarium-volume-calculator/
- Child Liberation profile page reported US #5 (SEO/content mismatch): https://childliberation.org/profile/aquarium-volume-calculator-gallons8767/
- FishTankMath reported US #7: https://fishtankmath.com/calculators/aquarium-volume
- Hamza's Reef reported UK #7: https://www.hamzasreef.com/Contents/Calculators/TankVolume.php
- FinSwap reported UK #8: https://finswap.co.uk/tools/water-volume-calculator
- AquaticCommunity reported UK #10: https://aquaticcommunity.com/converter/volume-calculator.php
- Pool Salt Calculator US report: https://www.kwstrends.com/keywords/us/pool-salt-calculator
- Pentair salt calculator: https://www.pentair.com/en-us/pool-spa/education-support/homeowner-support/calculators/salinity-calculator.html
- Omni pool salt calculator: https://www.omnicalculator.com/everyday-life/pool-salt
- Swim University: https://www.swimuniversity.com/pool-salt-calculator/
- The Pool Nerd: https://thepoolnerd.com/pool-salt-calculator
- PoolChemicalCalculator: https://poolchemicalcalculator.com/salt
- Zion Pool Service: https://zionpoolservice.com/pool-salt-calculator
- SRT/subtitle tools: https://tools.visoraapp.com/srt-shift/ ; https://reelcaption.cc/tools/subtitle-time-shift ; https://www.azrscorp.com/quickfix/subtitle-srt-vtt-editor/ ; https://toolcmb.com/srt-editor/ ; https://subtitleiy.com/ ; https://formatter.org/srt-time-shifter ; https://caption-kit.com/en/
- BookPrintTools: https://bookprinttools.com/
- OpenWorkstand print bleed: https://www.openworkstand.com/print-bleed-calculator
- Coffee ratio examples: https://textarray.com/coffee-ratio-calculator ; https://online-tools.radiatus.com/tools/coffee-ratio-calculator ; https://brewio.app/tools/ ; https://www.siip.coffee/tools ; https://coffeemadeclear.com/tools/coffee-ratio-calculator ; https://coffeehq.app/tools/coffee-to-water-ratio-calculator
- Bike spoke tools: https://tools.tnaado.ca/calculators/sports/bike-spoke-length-calculator/ ; https://electrobikezone.com/en/pages/calculateur-rayons ; https://www.icebike.org/bike-spoke-length-calculator/ ; https://b2kit.com/tools/bike-spoke-length-calculator/


---

## 2026-11-18 — GSC-led Fence and Gravel competitor-gap audit

### Scope and anti-repetition guardrail
- This was a **single focused competitor-gap audit**, not a new generic optimization round. The main-branch source pages and browser tests were inspected: `fence-calculator/index.html`, `gravel-calculator/index.html`, `tests/fence-calculator.browser.mjs`, and `tests/gravel-calculator.browser.mjs`. The existing `FENCE-CALCULATOR-AUDIT.md` (dated 2026-11-11) and the historical report of roughly 10–12 prior Fence/Gravel optimization rounds were also reviewed.
- Existing project rules remain: do not reopen Fence/Gravel for generic title, description, FAQ, content, internal-link or layout recommendations. Reconsider only when new evidence proves a specific material feature gap, a reproducible defect, sustained new query demand, or a material SERP change.
- Research used the connected first-party GSC property and public search/competitor pages only. No paid SEO credits, subscriptions, APIs, trials, repository page edits, or production changes were used.

### First-party Search Console evidence
Property: `sc-domain:zemtools.com`; search type Web; final data window **2026-08-14 to 2026-11-14**. GSC query/page/country rows are sparse and anonymized queries may be absent. The query-level samples below all show zero clicks; do not treat them as total page impressions or exact traffic.

**Fence Calculator — visible query/country observations**
| Query | Country | Impressions | Average position | Clicks |
|---|---|---:|---:|---:|
| fence material calculator | UK | 15 | 7.2 | 0 |
| wood fence material calculator | US | 8 | 5.5 | 0 |
| fence material and post calculator | US | 6 | 7.8 | 0 |
| how to calculate fence panels | US | 3 | 5.0 | 0 |
| post hole depth calculator | US | 2 | 7.0 | 0 |
| wood fence material calculator | Canada | 2 | 3.0 | 0 |
| wood fence material calculator | UK | 1 | 1.0 | 0 |

**Gravel Calculator — visible query/country observations**
| Query | Country | Impressions | Average position | Clicks |
|---|---|---:|---:|---:|
| gravel calculator tons | US | 20 | 10.5 | 0 |
| gravel calculator in tons | US | 11 | 9.8 | 0 |
| gravel base calculator | US | 10 | 5.3 | 0 |
| coverage calculator for gravel | US | 2 | 10.5 | 0 |
| gravel calculator tons | Australia | 1 | 11.0 | 0 |
| gravel tons to cubic yards | US | 1 | 14.0 | 0 |

- These results show topical relevance in multiple countries, but samples are too small to call them stable page-one rankings or meaningful demand. Average position is an aggregated metric, not a live rank check.
- A brand query surfaced on the Gravel page from Pakistan; it is not part of the non-brand opportunity assessment and is excluded from the interpretation.

### Public demand estimates and country mix
All metrics below are **third-party estimates**, not Google-confirmed organic traffic or ranking probabilities. KD is the provider's metric, not a Google score. Country rows should not be mistaken for a global ranking.

**Fence calculator — KWS Trends US report updated 2026-11-12**
- Estimated **11,000 worldwide searches/month across 40 countries**; the US contributes about 9,000 (82%), UK 800 (7.3%), Canada 530 (4.8%) and Australia 360 (3.3%).
- US local estimate: 9,000 average monthly searches; reported SEO difficulty 32/100 (moderate). Google Ads Keyword Planner showed 9,900 US searches and advertiser Competition Index 24/100. Advertiser competition is not organic SEO difficulty.
- Related US terms: fence post depth calculator 2,900 (KD 3); picket fence calculator 2,300 (KD 30); fence cost calculator 2,000 (KD 21); fence post concrete calculator 1,400 (KD 9); fence stain calculator 1,100 (KD 9).
- The same report's US organic snapshot contains LS-USA, a Lowe's PDF, Everbilt, Ironcraft Fences, Garden Fence Panels UK, Illinois Fencing, FenceMaster Houston, Northwest Cedar Products, a Reddit discussion and DIYCalcTools. Several results are local businesses, suppliers or reference material, not weak direct calculator pages merely because a third-party domain metric is low.

**Gravel calculator — KWS Trends US report updated 2026-11-06**
- Estimated **63,000 worldwide searches/month across 68 countries**; US about 50,000 (79%), Canada 5,400 (8.6%), UK 4,400 (7.0%), Australia 890 (1.4%), India 400 (0.6%) and other markets the balance.
- US local estimate: 50,000 average monthly searches; reported SEO difficulty 23/100. Google Ads Keyword Planner showed 60,500 US searches and advertiser Competition Index 1/100. That advertiser index is not organic SEO competition.
- Related US terms include pea gravel calculator 5,400 (KD 8), gravel driveway calculator 2,400 (KD 20), gravel calculator tons 1,100 (KD 24), gravel tonnage calculator 880 (KD 9), gravel calculator in tons 790 (KD 23), and gravel base calculator 210 (KD not supplied in this report).
- The same report's US organic snapshot is led by Calculator.net (#1), OmniCalculator (#2), Gravelshop (#3), InchCalculator (#4), Fick Supply (#5), followed by a Google Play app, BuildVisionAI, Decorative Aggregates, VizGPT and Mulzer. The top two and #4 are strong general calculator sites; other results include suppliers and niche tools. Low domain scores among some of the lower results do not themselves prove a weak calculator.

### Current ZemTools page capability versus the gaps
**Fence Calculator — already implemented**
- Supports multiple individual straight runs, shared-corner deduction, imperial/metric conversion, privacy/picket/panel modes, post spacing, rail courses and stock length, gate count and width, material waste, post-hole dimensions, square/round post displacement, gravel base, concrete bag yield, optional unit prices, visible formulas and planning caveats.
- Existing audit and browser suite already cover multi-run arithmetic, shared corners, gate validation, panel/picket counts, unit round-trips, post fit, concrete, reset, clipboard and responsive overflow.
- Material gaps observed against fresh competitors: exact gate positions are not collected (the model distributes gate width proportionally); gate frame/hardware and fastener takeoff are not included; chain-link/metal fence models are outside scope; local frost-depth/post-depth recommendations and installed labour costs are not calculated.
- Direct competitors already cover these gaps in various combinations: GableMath (side-by-side runs, gate positions, live layout, shopping list, concrete and fasteners); ToolsQue (straight/L/U/enclosed layouts, multiple fence types, gates, frost-depth input and costs); FenceAndDeckCalculator (materials, screws, concrete, DIY/installed cost and cited methodology); and specialist pages for exact post-depth and fence-post concrete workflows. These are material differences, but no two durable ZemTools advantages over the current competitor set were verified.

**Gravel Calculator — already implemented**
- Supports imperial/metric measurements, multiple project areas split into rectangles/circles/triangles, pea gravel/crushed stone/river rock/paver base/crusher-run/custom density presets, supplier density, ordering allowance, supplier minimum load, bag sizes and optional bulk/bag prices plus delivery, weight/volume conversions and worked formulas.
- It already addresses the current GSC phrases `gravel calculator tons`, `gravel calculator in tons` and `gravel base calculator`; do not create synonym pages for these.
- A potential depth distinction is visible: the current single ordering allowance is explicitly not a universal compaction factor. Fresh specialists increasingly separate finished compacted volume from loose volume to order, and may also model bedding sand, joint sand, bag counts, bulk-order increments, lifts, or paver layers.
- This does not currently form an open gap: AggregateCalc advertises a 28-calculator materials suite; RightSums publishes material densities and multiple purchase units; ProjectMeasured distinguishes loose and compacted depth; TheDIYCalculator and HomeEquityMath show paver-base compaction/loose-order workflows; PaverCalc and several other specialists calculate paver base plus bedding/joint materials. Generic gravel or base calculators are therefore heavily served.

### Adjacent higher-intent keyword screens
- **Fence post depth calculator — 2,900 US searches/month, reported KD 3:** an apparent low-KD opportunity, but the exact task depends on frost-line geography, fence height, post class, soil and local requirements. FrostLineDepth already advertises ZIP-based frost-line comparison, embedment depth, post length, hole width, concrete and gravel. This is not a safe generic rule to bolt onto the global tool without authoritative location data; no new URL approved.
- **Fence post concrete calculator — 1,400 US searches/month, reported KD 9:** existing Fence already estimates post-hole concrete using hole/post dimensions, gravel base and bag yield. Dedicated alternatives now group line/corner/end/gate posts and include gravel, soil cap, bag-specific yield, waste and per-post results. No unique feature gap and high duplication risk.
- **Picket fence calculator — 2,300 US searches/month, reported KD 30:** current Fence supports open picket width/gap, per-run materials and gates; direct fence material competitors cover similar workflows. No separate URL.
- **Fence cost calculator — 2,000 US searches/month, reported KD 21:** current page accepts user-entered unit prices for posts, rails, boards/panels and concrete, but several specialists also add fasteners, labour and installed price. Local product/labour prices are variable and the direct results are well served; no build approval.
- **Fence stain calculator — 1,100 US searches/month, reported KD 9:** separate staining intent, but current SERP research found many dedicated pages calculating one/both faces, fence style, coats, product-label coverage, rough/smooth wood, cost and rails/posts. Existing Paint Calculator also creates overlap/cannibalization risk. No separate page or code change.
- **Paver base calculator — 2,100 US searches/month, reported KD 15 in the paver keyword cluster:** related to Gravel's existing paver-base material preset, but direct pages already calculate base gravel, bedding/joint sand, compaction, loose volume, tons, bags and project costs. A separate synonym page would overlap; no build approval.
- **MOT Type 1 / UK sub-base:** localised UK workflow has direct pages from BuildersCount, BrickCalculator.co.uk, Plankley and others covering packed depth, tonnes, bulk bags, waste/compaction and local prices. No reliable worldwide demand estimate was established in this audit; hold rather than label it a global opportunity.
- Other adjacent queries do not become build candidates solely because a third-party KD is low. Require country demand, actual page-one gaps and two defensible user-facing advantages.

### Decision
- **Fence: NO NEW PAGE; NO GENERIC RE-OPTIMIZATION.** Search demand is real but heavily US-concentrated; the current page has small multi-country GSC relevance and already covers its core intent. Specialist competitors close the apparent feature gaps.
- **Gravel: NO NEW PAGE; NO GENERIC RE-OPTIMIZATION.** It has a larger global estimated demand pool but 79% is US; the main page-one sites are strong, and specialist calculators now cover most obvious feature ideas. GSC samples are small and have no clicks, so no claim of traction or CTR failure is made.
- **No new tool passes the current pass-only bar in this audit.** Keep both pages in their existing protected/observation state. Reopen only with sustained fresh non-Pakistan GSC evidence, a verified SERP change or a clearly defensible feature gap not already served by multiple specialists.
- No source code, tool page, metadata, internal link, sitemap, catalogue, staging, branch deployment, DNS or production asset was changed. This is a documentation-only research record on PR #111.

### Public sources checked
- Fence demand / related keywords / US SERP snapshot (KWS Trends, updated 2026-11-12): https://www.kwstrends.com/keywords/us/fence-calculator
- Gravel demand / related keywords / US SERP snapshot (KWS Trends, updated 2026-11-06): https://www.kwstrends.com/keywords/us/gravel-calculator
- Paver calculator US SERP snapshot: https://www.kwstrends.com/keywords/us/paver-calculator
- Fence competitor examples: https://gablemath.com/fence/fence-calculator ; https://toolsque.com/tools/fence-calculator/ ; https://www.fenceanddeckcalculator.com/fence-calculators/ ; https://www.frostlinedepth.com/fence-post-depth-calculator/
- Fence-stain competitors: https://www.picketkit.com/tools/fence-stain-calculator ; https://www.homegardenlot.com/fence-stain-calculator/ ; https://construclytic.com/calculators/fencing/fence-stain
- Fence-post concrete competitors: https://www.myfencecalculator.com/fence-post-concrete-calculator ; https://buildmateriallist.com/fence-post-concrete-calculator ; https://cutoncecalc.com/concrete/fence-post-concrete-calculator/
- Gravel competitors: https://aggregatecalc.com/ ; https://rightsums.com/tools/gravel-calculator ; https://projectmeasured.com/gravel-calculator/ ; https://www.calculatorever.com/gravel-calculator ; https://www.calcivia.com/gravel-calculator/
- Paver-base specialists: https://www.thediycalculator.com/paver-base-calculator/ ; https://homeequitymath.com/paver-base-calculator ; https://pavercalc.app/paver-base-calculator/ ; https://brickcalculator.info/paver-base-calculator/
- UK Type 1 examples: https://builderscount.com/uk/type-1-calculator/ ; https://www.brickcalculator.co.uk/calculators/sub-base-calculator/ ; https://plankley.co.uk/calculators/sub-base/


---

## 2026-11-18 — Fresh Math, Energy and Developer opportunity hunt

### Scope and safeguards
- Inspected the current main-branch sitemap and the historical keyword-screening log before selecting topics. Previously reviewed work such as board-foot/lumber tools, solar battery/UPS topics, broad construction calculators, and existing Wire Size / Conduit Fill pages was not reopened as a build candidate.
- Focus for this pass: new Math & Science, Energy & Electrical and Digital & Developer tasks. The user's global English-language requirement was retained. Worldwide demand totals are separated from country-specific SERP captures; US data is never called a global rank.
- GSC reads used the connected property `sc-domain:zemtools.com`, Web search, final data **2026-08-14 to 2026-11-14**, with Pakistan excluded from the query-country checks. No paid SEO credits, subscriptions, API trials or code changes were used.

### First-party GSC cross-check
- No relevant non-Pakistan query-country rows were returned for: `pythagorean`, `resistor`, `hydraulic`, `motor current`, `gpa`, `json to typescript`, `css clamp`, or `grouped data`.
- The query filter for `log` returned one unrelated, spam-looking hostname string (`significantfigurescalcula28233.uzblog.net`), not a logarithm calculator search.
- The `solar` filter returned one row: `solar panel cable size calculator`, New Zealand, 3 impressions, 0 clicks, average position 93.7. This is a weak existing Wire Size query, not evidence of solar-system/string-sizing demand.
- Absence in this GSC export does not prove absence of market demand. These rows are only first-party signals available to ZemTools in this final window.

### Math & Science screens

#### Pythagorean Theorem Calculator — HOLD / no new URL
- KWS Trends US report updated 2026-11-16 estimates **about 78,000 worldwide searches/month across 108 countries**; the US share is about 58%, India 21%, Canada 5% and the Philippines 3.3%. The US report's third-party SEO difficulty is 34/100. KWS volume and KD are estimates, not Google traffic or ranking guarantees.
- The US-only top-10 snapshot (2026-11-16) is led by Calculator.net, OmniCalculator and CalculatorSoup; it also includes Pearson, Cuemath and other established educational resources. CelloExpressions appears at reported #6 with a simple side-solving form. The fetched page is brief and less explanatory than the leading tools, but it does provide a working basic solve intent; it was **not** proven broken or materially misleading. CalcTool/Coddy extraction failures were not treated as proof of a broken page.
- CalculatorSoup and OmniCalculator directly provide missing-side solving, units / precision options, formulas, worked steps and additional geometry outputs. A generic visual triangle, units, steps or area/perimeter alone would not be a durable advantage over the strong leaders.
- Decision: **HOLD / DO NOT BUILD.** One partial lower-page-one result triggered inspection, as required by the user's weak-result rule, but the page still satisfies the core missing-side task and two durable ZemTools advantages were not established.

#### Log Calculator — reject new page
- KWS Trends US report updated 2026-11-16 estimates **about 35,000 worldwide searches/month across 119 countries**; US share about 43%, India 16%, Canada 4.6%, and UK/Australia about 3.1% each. US SEO difficulty is estimated at 58/100.
- The US top-10 snapshot is led by Calculator.net, RapidTables, Symbolab and Mathway. AJ Designer appears at #6 and provides solve-for-log, antilog and unknown-base modes; direct inspection confirms it can solve any one of the three variables and explains change of base. CameraMath appears twice at #9/#10 in the report; duplicate rows are not two separate weak competitors.
- Fresh additional tools now offer exact rational answers, step-by-step derivations, antilog, unknown-base solving, logarithm laws, graphs and worked examples. The task is technically simple but commercially well served.
- Decision: **REJECT / NO BUILD.** Moderate third-party KD does not override strong exact-intent competitors or the absence of a distinct workflow gap.

#### Slope Calculator — reject for global-first priority
- KWS Trends estimate: about 520,000 worldwide searches/month, but approximately 87% is US; US reported KD is 63/100. The query is highly US-concentrated and difficult for a new small tool site. Existing Math & Science coverage also includes broader algebra/geometry tools.
- Decision: **REJECT for this global-first batch**; reconsider only if a clear non-US segment or a distinct underserved task is found.

#### Resistor Color Code Calculator — reject clone
- KWS Trends US report updated 2026-10-30 estimates **about 18,000 worldwide searches/month**; India accounts for about 27% and the US 18%. US local average is estimated at 3,200/month, with third-party KD 48/100.
- Current direct tools from Jameco, RedBison, Stax, FigureSure, ResistorCode, SMTInsider, Gera Tools, CalcEngines, ElectroCalculators, Calcnio, NumberBench and openWorkstand already cover combinations of 3/4/5/6 bands, reverse value-to-colour conversion, tolerance ranges, temperature coefficient, E-series preferred values, SMD codes, visual resistor previews and browser-local processing.
- Decision: **REJECT / NO BUILD.** The core workflow is well served and the newer specialist competitors have already closed the obvious feature gaps.

### Energy & Electrical screens

#### Solar Panel Calculator — reject general clone
- KWS Trends US report updated 2026-11-02 estimates **about 21,000 worldwide searches/month across 116 countries**; US share about 43%, India 13%, Australia and the UK about 6.7% each, and the Philippines about 5.2%. The US report estimates KD 50/100.
- The US-only SERP snapshot includes NREL PVWatts, SunWatts, OmniCalculator, Google Project Sunroof, Lowe's, EnergySage, an Illinois solar association, Energy Saving Trust and YouTube. The Reddit result is a weak format match for a calculator intent, but multiple established direct tools remain in the same SERP.
- Current competitors beyond that snapshot include SolarSystemCalc (panel/system sizing, batteries, inverter and tilt), OffGridCalcs (large off-grid system-builder catalogue), and localized tools such as RedBison's Pakistan calculator. A general panel-count / daily-output / battery / inverter tool would be a direct clone.
- Decision: **REJECT / NO BUILD** for a general Solar Panel Calculator. Volume is meaningful but not enough to overcome direct competitors and the maintenance burden of weather, irradiance, component and locale assumptions.

#### Solar Panel Tilt / Angle Calculator — no build
- Related US-only KWS estimates in the Solar Panel report include `solar panel tilt angle calculator` about 1,100/month (KD 6), `solar panel angle calculator` about 1,100/month (KD 13), and `solar panel tilt calculator` about 650/month (KD 4). These are US estimates; no reliable global volume for the tilt-specific phrases was verified.
- Current direct tools include OpenWorkstand (annual/seasonal/monthly tilt and browser export), DQYDJ (large city/latitude data), solarposition.org (coordinate/time solar position), Maplity and several specialist solar-angle products. Hemisphere, monthly, seasonal and location-specific modes are already covered.
- Decision: **HOLD / NO BUILD.** The low third-party KD figures are not enough; the exact query's worldwide demand and two durable feature advantages remain unproven.

#### PV String Sizing Calculator — no build; technical watchlist only
- No reliable free worldwide monthly-search estimate or confirmed fixed Google top-10 ranking was obtained for the exact PV-string-sizing query family.
- Fresh direct tools include PV Performance Analytics' datasheet-reader / cold-and-hot-case string sizer, EpiSensor's voltage-and-current checks, Florida Solar Design Group's large CEC module/inverter library, SurgePV and VoltageLab with code-oriented checks, StringCalculator, CircuitMix, Countfolk, Paritian and a UK-specific PV Code tool.
- Paritian's visible form is partial: it accepts cold Voc coefficient and inverter maximum voltage / minimum MPPT voltage, but does not visibly collect the full hot-case temperature, separate Vmp coefficient or MPPT current constraints. This is a possible feature limitation, **not** proof of a broken calculator and not proof it ranks in Google's top 10. Several other competitors already do the fuller multi-limit workflow.
- Decision: **NO BUILD.** Need exact demand and a verified page-one weakness before considering a technically safety-sensitive solar string tool.

#### Hydraulic Cylinder Force and Motor Full-Load Current — no build
- Fresh searches surfaced many free hydraulic cylinder force tools from Clogik, Kod5, TNAADO, CalcToolsKit, Zerdly, ISOHydraulic, Toolipedia, Taha Engineering, trysys, NumberBench, ToolsRail and FixFaults. Several already calculate push/pull force, flow speed, efficiency, unit conversion and formulas.
- Motor full-load current tools surfaced from A2Z Tools and Online Tool Store, supporting single/three-phase inputs, kW/HP, voltage, efficiency and power factor. No reliable free worldwide demand estimate or verified page-one weakness was established for either task in this pass.
- Decision: **HOLD / NO BUILD** for both: strong existing tool coverage and insufficient demand evidence.

### Digital & Developer screens
- **JSON to TypeScript converter:** BrowserUtils, JSONWorks and Schemato already offer browser-local conversion; Schemato advertises a broad 149-converter catalogue spanning JSON/JSON Schema/OpenAPI/GraphQL/SQL and multiple target languages. No reliable worldwide monthly volume was verified, and a generic converter would be a direct clone. **REJECT / NO BUILD.**
- **CSS clamp calculator:** current results from KDF Tech and Minitool already calculate responsive `clamp()` values; no global demand evidence or two durable differentiators found. **HOLD / NO BUILD.**
- **Robots.txt checker / generator:** Veritas, CrawlKit and TechnicalSEO-style products already cover syntax, crawler-specific rules, tester and generation. No exact global volume or weak page-one result confirmed. **REJECT / NO BUILD.**
- **LLMs.txt generator:** current evidence describes `llms.txt` as an unadopted proposal, not a confirmed requirement of major search/answer engines. A 10,000-domain crawl dated 2026-10-23 reported a small minority serving a real file and near-zero use in the crawler logs; another crawl similarly found low adoption. This does not establish durable search demand or user value. **REJECT / NO BUILD.**
- **Grouped-data / frequency-distribution calculator:** recent direct tools cover class intervals, frequency tables, mean/median/mode, variance, standard deviation, quartiles and histograms. No reliable worldwide search estimate was verified; the market is already populated by specialist calculators. **HOLD / NO BUILD.**

### Overall decision and next gate
- **Zero new tools approved in this category pass.** Pythagorean is the closest math lead because a simpler direct page appears in a country-specific page-one snapshot, but the leading competitors are strong and the lower result still solves the basic task. Solar Panel Calculator has real worldwide demand, but the US snapshot and specialist system-builder ecosystem do not leave two durable advantages. The remaining screens either have dense current competition, safety / standards burdens, or no verified demand.
- Do not create a URL or catalogue entry from a KD score, an isolated query, a low-authority domain, a crawler fetch failure or a third-party volume estimate alone.
- Keep the one-weak-page rule: a genuinely weak, directly competing top-10 result triggers investigation; it does not automatically pass build approval. In this pass, partial or low-authority results were checked against their actual page function and the rest of the SERP rather than treated as proof of an opening.
- No source code, calculator page, page metadata, category, sitemap, catalogue, internal link, staging, production asset, DNS or repository deployment changed. This is documentation-only research on PR #111.

### Public research sources checked
- Pythagorean Calculator KWS report and US top-ten snapshot: https://www.kwstrends.com/keywords/us/pythagorean-theorem-calculator
- CalculatorSoup Pythagorean tool: https://www.calculatorsoup.com/calculators/geometry-plane/pythagorean-theorem-calculator.php
- OmniCalculator Pythagorean tool: https://www.omnicalculator.com/math/pythagorean-theorem
- CelloExpressions Pythagorean tool: https://www.celloexpressions.com/tools/pythagorean-theorem-calculator/
- Log Calculator KWS report and US top-ten snapshot: https://www.kwstrends.com/keywords/us/log-calculator
- AJ Designer logarithm calculator: https://www.ajdesigner.com/logarithm/
- GoCalculator log tool: https://www.gocalculator.com/math/log-calculator
- Ulkaa logarithm calculator: https://tool.ulkaa.com/mathematics/logarithm-calculator
- KWS slope calculator report: https://www.kwstrends.com/keywords/us/slope-calculator
- Resistor Color Code KWS report: https://www.kwstrends.com/keywords/us/resistor-color-code-calculator
- Resistor tools: https://www.jameco.com/Jameco/conversion-calculators/resistor-color-code-calculator.html ; https://www.redbison.dev/resistor-color-code-calculator ; https://stax.tools/resistor-color-code ; https://figuresure.com/resistor-calculator/ ; https://resistorcode.app/ ; https://www.smtinsider.com/resistor-color-calculator ; https://geratools.com/resistor-color-code-calculator ; https://calcengines.com/electronics/component-codes/resistor-color-code-calculator/ ; https://www.electrocalculators.com/resistor-color-code ; https://www.calcnio.com/resistor-calculator ; https://numberbench.com/resistor-calculator ; https://www.openworkstand.com/resistor-color-code
- Solar Panel Calculator KWS report / US top ten: https://www.kwstrends.com/keywords/us/solar-panel-calculator
- Solar system tools: https://solarsystemcalc.com/ ; https://offgridcalcs.com/ ; https://redbison.dev/solar-calculator
- Solar tilt-angle competitors: https://www.openworkstand.com/solar-panel-angle ; https://dqdj.com/solar/angle/ ; https://solarposition.org/ ; https://maplity.com/solar-tools/
- PV string sizing examples: https://www.pvpa.energy/calculations/string-sizer/ ; https://episensor.com/knowledge-base/tools/solar-pv-string-sizing ; https://floridasolardesigngroup.com/mppt-calculator ; https://www.surgepv.com/tools/string-sizing-calculator ; https://voltagelab.com/nec/pv-string-sizing-calculator/ ; https://stringcalculator.com/ ; https://tools.circuitmix.com/solar-string-sizing-calculator/ ; https://www.paritian.com/en/tools/pv-string-sizing-calculator/ ; https://www.batterystorageprep.co.uk/calculators/pv-string-sizing/
- Hydraulic force competitors: https://tools.clogik.com/hydraulic-cylinder-force-calculator ; https://www.kod5.com/k-hydraulic-force-calculator.html ; https://tools.tnaado.ca/calculators/science/hydraulic-cylinder-force-calculator/ ; https://calctoolskit.com/hydraulic-cylinder-calculator ; https://www.zerdly.com/tools/hydraulic-cylinder-force-calculator/ ; https://isohydraulic.com/hydraulic-cylinder-force-calculator/ ; https://toolipedia.app/hydraulic-cylinder-calculator ; https://www.tahaengineeringtools.com/calculators/hydraulic-cylinder-force-calculator/
- Motor full-load current examples: https://a2z.tools/motor-full-load-current-calculator ; https://onlinetoolstore.io/tools/motor-full-load-current-calculator
- JSON to TypeScript examples: https://browserutils.com/ ; https://jsonworks.io/ ; https://schemato.com/
- CSS clamp examples: https://kdf-tech.com/tools/clamp-calculator/ ; https://miniwebtool.com/clamp-calculator/
- Robots.txt tools: https://veritas.tools/robots-txt-checker ; https://crawlkit.com/tools/robots-txt-generator
- LLMs.txt adoption evidence: https://chumphrey.com/blog/llms-txt-adoption-crawl-2026/ ; https://host0.com/blog/llms-txt-crawl-data
- Grouped-data calculators: https://www.citationeasy.com/grouped-data-calculator/ ; https://mathcalculate.com/statistics/grouped-data-calculator/ ; https://tools.tnaado.ca/calculators/statistics/grouped-data-calculator/ ; https://freetoolcabin.com/mean-median-mode-calculator-grouped-data/ ; https://sofritools.com/statistics/grouped-data-calculator ; https://histogrammaker.com/grouped-data-calculator/ ; https://meanmedianmodetool.com/calculators/grouped-data-mean-median-mode/ ; https://vrcacademy.com/calculators/grouped-data-mean-median-mode-calculator/


---

## 2026-11-18 — User-approved softer opportunity filter and Raised Bed Soil Calculator candidate

### Strategy change — fewer false rejections, same safety standard
- The user explicitly asked to soften the keyword filter as much as possible so ZemTools can identify at least one credible chance of entering Google's top 10. The previous requirement for two separate differentiators and a high-volume keyword was too restrictive.
- New opportunity rule: **one credible demand signal + one inspectable page-one weakness / underserved user task + one meaningful ZemTools advantage** is enough to keep a candidate as a build opportunity. Modest long-tail volume is acceptable. A page-one weakness in positions 4–10 is a legitimate route to investigate for an initial lower-top-10 entry; it is not an automatic ranking prediction.
- The following remain hard, non-negotiable gates: the tool must genuinely work, calculate correctly, explain assumptions and units, help the user beyond a search-engine landing page, avoid duplicate/synonym doorway pages, avoid misleading claims, protect privacy, remain technically indexable and mobile-usable, and stay within Google Search spam policies. Do not mass-produce near-identical calculators or pages.
- Global strategy: inspect all-country GSC query/page/country data with Pakistan excluded; analyse specific country SERPs separately; mark worldwide volume estimates separately from country-level result snapshots. No US-only result list may be called a global SERP.
- Ranking objective is realistic entry into positions 6–10 first, not an unsupported promise of top 1–5. Use a controlled feature-branch preview for every accepted candidate; never edit production directly.

### Candidate selected for a controlled build opportunity — Raised Bed Soil Calculator
**Target cluster**
- Primary: `raised bed soil calculator`.
- Close variants to map to the same page when the actual intent is the same: `calculate soil for raised bed`, `raised garden bed soil calculator`, `soil calculator for raised beds`, `raised bed soil mix`, `garden bed soil calculator`.
- Do not create separate pages for each variant. They belong on one complete, useful raised-bed planning tool.

**Demand evidence (third-party estimates, not Google traffic)**
- KWS Trends report updated 2026-10-31 estimates **about 4,400 worldwide searches/month across 11 countries** for `raised bed soil calculator`; about **3,500/month in the US (80%)**, Canada 310 (7.0%), UK 260 (5.9%) and Australia 74 (1.7%). The report gives a US SEO difficulty estimate of 32/100. These are third-party estimates, not Google's metrics or ranking probabilities.
- A separate KWS Trends `soil calculator` report updated 2026-11-13 estimates 27,000 worldwide monthly searches for the broader soil-calculator term (US 74%), with US related-keyword estimates including `raised bed soil calculator` 4,000, `calculate soil for raised bed` 3,200, `raised garden bed soil calculator` 2,400 and `soil calculator for raised beds` 2,400. Do not add these related terms together; they may overlap and use grouped estimates.
- The earlier topsoil report estimates 16,000 worldwide monthly searches, but a generic Topsoil Calculator would overlap the existing Gravel Calculator volume/density task and faces a growing set of detailed soil calculators. **Do not choose a generic Topsoil page.** The narrower raised-bed blend/planning intent is the stronger opportunity.

**US-only page-one snapshot — KWS Trends capture 2026-10-31**
1. Gardeners.com / Gardener's Supply — a working raised-bed/planter soil calculator with shape, length, width, depth, soil volume and fertilizer quantity.
2. Almanac — established soil calculator / gardening publisher.
3. Lowe's — soil and mulch calculator.
4. Eartheasy — soil calculator.
5. SoilCalculator.com — direct calculator result.
6. Square Foot Gardening Foundation — working soil calculator for Mel's Mix.
7. VegoGarden — article / guide result rather than a clearly dedicated interactive calculator.
8. Grow Abundant Gardens — result titled “Raised Bed Soil Calculator”; direct page inspection shows explanatory text saying a calculator should determine ingredient quantities, but the retrieved public page exposes no visible input controls or result UI. The site navigation separately points users to log in to OrganiCalc. Treat this as a **provisional access / missing-public-tool weakness**, not proof that every runtime widget is broken.
9. Hawthorne Garden Center — garden-centre soil calculator.
10. YouTube — video result, not an interactive calculator.
- This is one dated third-party US ranking snapshot, not a repeat-verified live Google rank tracker or a global SERP. The weak-result trigger is present, but the exact current position and stability of Grow Abundant's listing need rechecking before release.
- The strong competitors mean this is not an easy keyword. The opportunity is a plausible route into the lower half of page one, not a top-three shortcut.

**Direct page inspection and feature gap**
- Gardener's Supply's public calculator accepts one raised bed/pot/planter, shape, length, width and depth; it outputs total soil volume and a fertilizer amount. Its own page advises users with more than one bed to calculate each bed, and presents a 60/30/10 topsoil/compost/soilless mix as a separate general recipe/example rather than a user-editable ingredient breakdown within the calculator.
- Square Foot Gardening's calculator accepts length, width and depth and returns total cubic feet; its page then links the result to Mel's Mix ingredient charts. It is useful, but tied to its named method/formula rather than a general multi-bed, user-defined mix worksheet.
- Grow Abundant's page claims a calculator for ingredient quantities, but the current public page extraction shows no form or result controls. This is a user-facing weakness worth testing, while preserving uncertainty about any client-side widget not exposed to the reader.
- ZemTools currently has Gravel and Mulch calculators but no raised-bed-specific page. Gravel covers generic loose material volume/weight/order estimates; it does not plan several raised beds as separate projects and calculate a custom blend's individual ingredient amounts.
- A build can add one strong, exact-intent advantage: **a multi-bed, user-defined soil-mix planner**. For each bed, enter internal dimensions/shape, fill depth and number of matching beds; compose a mix from user-entered ingredient names and percentage ratios; validate that ratios total 100%; calculate each ingredient's volume, user-labelled bag count, bulk quantity and optional cost; show per-bed and combined shopping summaries in US and metric units.
- Optional layer handling can let users subtract already-filled depth or enter distinct user-defined fill layers, but the tool must not choose a horticultural recipe, nutrient rate, pH treatment or plant-specific growing advice. Use user-supplied recipes and clearly attributed examples only. Bag capacities and prices must be user-editable and must use labelled product volume, not guessed weight conversions.
- This yields two concrete edges over the inspected top-of-page results: (1) several differently sized beds in one plan, and (2) adjustable mix percentages with each ingredient's actual volume / bag / cost breakdown. A second advantage is helpful, but only one is now required by the revised filter.

### Decision
- **STATUS: BUILD CANDIDATE — CONTINUE TO AN ISOLATED PREVIEW.** This is the first candidate in this relaxed global hunt that combines modest but credible demand, a provisional page-one weakness, fit with the existing Home & Construction category, and a meaningfully different user task from the Gravel Calculator.
- Do not claim guaranteed Google top-10 entry. The opportunity is a lower-page-one attempt backed by one weak/partial US result and a better-defined multi-bed mix workflow. Competition remains strong; the preview must demonstrate that the tool is genuinely better for this subtask before any release.
- Do not create a generic Topsoil Calculator page, separate pages for keyword variants, or a page that merely rewrites the competitor's copy. Keep the scope to one genuinely functional raised-bed workflow.
- GSC final window 2026-08-14 to 2026-11-14 (Pakistan excluded) returned no visible query/country rows containing `raised bed` or `soil`. This is not proof that demand is zero; it means ZemTools has no surfaced first-party signal for this candidate in that period.
- No code, page, catalogue, sitemap, internal links, staging or production assets were changed in this research checkpoint. Next action is to create the calculator on a separate feature branch, add its browser regression coverage and update the site catalog/category/sitemap only in that branch. Keep preview isolated and production deployment skipped pending user review.

### Google policy references used for the relaxed filter
- Helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Spam policies (including scaled content abuse, doorway abuse and misleading functionality): https://developers.google.com/search/docs/essentials/spam-policies
- The filter is softened only for opportunity selection; there is no relaxation of Google policy, calculation correctness, trust, privacy or user-value requirements.

### Public market and competitor sources
- KWS Trends Raised Bed Soil Calculator (US report with worldwide distribution, updated 2026-10-31): https://www.kwstrends.com/keywords/us/raised-bed-soil-calculator
- KWS Trends Soil Calculator (US report with worldwide distribution, updated 2026-11-13): https://www.kwstrends.com/keywords/us/soil-calculator
- KWS Trends Topsoil Calculator (US report with worldwide distribution, updated 2026-11-10): https://www.kwstrends.com/keywords/us/topsoil-calculator
- Gardener's Supply soil calculator and its published example mix: https://www.gardeners.com/blogs/vegetable-gardening-articles/soil-calculator
- Square Foot Gardening Soil Calculator: https://squarefootgardening.org/sfg-soil-calculator/
- Grow Abundant Raised Bed Soil Calculator: https://growabundant.com/raised-bed-soil-calculator/
- Other recent soil / raised-bed competitor examples: https://wolveyes.pk/calculators/topsoil-calculator/ ; https://gardenquant.com/topsoil-calculator/ ; https://tools.kkjtech.com/topsoil-calculator.html

### Google Search policy and content-quality references
- Helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Spam policies (including scaled content abuse, doorway abuse and misleading functionality): https://developers.google.com/search/docs/essentials/spam-policies


---

## 2026-11-18 — Raised Bed Soil Calculator implementation handoff

- Implemented the candidate on isolated feature branch `feat/raised-bed-soil-mix-calculator` and opened draft PR #112: https://github.com/saqibali49005-ship-it/utility-platform/pull/112.
- New canonical preview page: `/raised-bed-soil-calculator/`. It is registered in the central tool catalog, Home & Construction category, homepage discovery cards, All Tools static directory and CollectionPage ItemList schema, sitemap, tool-engine manifest and CI workflows.
- Functionality: multiple rectangular/circular beds, matching-bed counts, Imperial/Metric dimensions, existing usable-fill subtraction, user-defined ingredient names and percentages, 100% ratio validation, ingredient-volume breakdown, labelled package-volume and whole-bag estimate, optional user-entered bag cost, project summary, copy and print.
- Trust and safety: the 60/30/10 recipe appears as a clearly labelled editable example with attribution to Gardener's Supply, not as a universal growing recommendation. The tool does not prescribe fertilizer, pH, crop suitability or treatment. Package volume and price remain user-provided; no product weight, density, live price or coverage is invented. Formula and limitations are explained on-page.
- Automated unit tests cover imperial/metric calculations, rectangular/circular geometry, multiple beds, existing-fill deduction, mix total validation, bag rounding, and invalid inputs. Browser regression tests cover metadata, navigation/discovery, results, unsafe text rendering and mobile overflow.
- Initial browser run found two **test expectation** errors only: the example bed is named “Backyard bed”, not “Bed 1”, and a 6-ft diameter / 12-inch deep circle rounds to 800.6 L, not 800.8 L. Both test expectations were corrected on the feature branch. Do not describe the corrected latest run as passing until its final workflow conclusion confirms success.
- At the 2026-11-18 22:47 UTC checkpoint, the latest PR #112 commit is `9fc3e290077f4ec459607aeb75aadb7334addb14`; a fresh Foundation Check and Cloudflare isolated preview workflow were triggered. Production deploy job is skipped by PR workflow conditions; the PR remains draft, open and unmerged. Latest preview/CI final result remains pending at this checkpoint.
- Preview branch/workers domain is isolated from `zemtools.com`; use only the PR #112 preview URL for review. Do not merge or deploy until the user explicitly approves after inspecting the final preview and all tests pass.
- This implementation modifies no main-branch production assets. Existing tool count is 23 on the feature branch only; dependent Mulch and Spreader browser assertions were updated to expect 23 so existing test contracts stay in sync.


### Final preview and CI verification — 2026-11-18
- Latest implementation commit: `9fc3e290077f4ec459607aeb75aadb7334addb14`.
- **Foundation Check:** completed successfully. Repository foundation validation, public catalog/engine contract, all engine unit tests, sitewide navigation/responsive/search/analytics/SEO checks, and all existing tool browser regression tests completed with no failing steps.
- **Raised Bed Soil Calculator browser suite:** **11 passed, 0 failed**. Covered page metadata and schema, default example arithmetic, multi-bed aggregation, existing-fill subtraction, 100% ratio validation, metric conversion, circle geometry, bag/pricing validation, HTML-safe ingredient rendering, homepage/category/directory/catalog/sitemap discovery, and mobile overflow.
- **Dedicated Cloudflare PR Preview workflow:** completed successfully. Raised Bed page response check passed; Duplicate Line Remover, Time Calculator, Spreader Calibration, Mulch, and Raised Bed Playwright checks all passed. The preview URL is `https://pr-112-utility-platform.saqibali49005.workers.dev`.
- Production deploy job: **SKIPPED**. Preview cleanup job: **SKIPPED** while the PR remains open, so the isolated preview stays available for review. No deployment to `zemtools.com`.
- Cloudflare Pages branch preview also reported successful deployment for commit `9fc3e29`: `https://feat-raised-bed-soil-mix-cal.zemtools-review.pages.dev`.
- PR #112 remains open, draft, mergeable and unmerged. It must remain unmerged until the user reviews the preview and explicitly approves.
- Final decision: candidate implementation is functionally and technically ready for user preview review, **not approved for production release**. After user review, any requested refinements must be made on the feature branch and re-tested before merge/deploy.


---

## 2026-11-18 — Mandatory two-stage keyword approval and tool quality gates

### Rule A — Opportunity brief must come before any page/code creation
- The user clarified that selecting a keyword and building a page are **two separate decisions**. The assistant must never move directly from keyword selection into creating a page, engine, tool catalog entry, category card, sitemap URL, or internal links.
- After a candidate is selected, first prepare a **short, plain-language opportunity brief** and wait for the user's explicit approval before implementation.
- Required brief fields:
  1. **Why this keyword?** In simple words, explain the specific user problem and why this topic was chosen over other screened ideas.
  2. **Future opportunity:** credible demand signals, worldwide estimate separated from country-level estimates, countries/markets, and sensible related query cluster.
  3. **Top-10 chance:** state a realistic chance band (low / medium / promising), target entry range (first aim positions 6–10), the exact competitor/result weakness, date and country of the SERP snapshot, and why ZemTools could serve the task better. Never state a guaranteed ranking.
  4. **Risk:** competition, SERP uncertainty, overlap/cannibalization with existing tools, accuracy/maintenance needs, Google policy and user-trust concerns.
  5. **Recommendation:** build / hold / reject, with a one- or two-sentence reason.
- Use simple, short wording, not a long SEO report. Clearly label third-party search estimates as estimates and live/country SERPs as dated snapshots. Distinguish first-party GSC observations from third-party keyword metrics.
- **Hard stop:** no source code, page, catalog entry, category link, homepage card, sitemap entry, new URL or internal links for a new candidate until the user explicitly approves that candidate's opportunity brief. If the user says no, stop and do not implement. Approval of research is not approval to build.
- The Raised Bed Soil Calculator in PR #112 is the current, already-started exception because it was created before this explicit clarification. It remains a draft preview for the user's review; do not treat that historical sequence as precedent for future candidates.

### Rule B — Mandatory full QA before user review / release
Every newly approved calculator/page must pass a complete page and tool audit on an isolated preview before it is presented as ready for review. A green CI run alone is not a substitute for these checks.

**1. Calculator functionality and calculation accuracy**
- Test ordinary, minimum, maximum, decimal, empty, invalid and boundary inputs; zero, negative, fractional-count and unit-conversion cases where relevant.
- Independently verify formulas and example outputs using a separate calculation/oracle, not only the same engine used by the UI.
- Verify every supported mode, shape, unit, optional input, reset, add/remove, copy, download/print and validation state.
- Ensure no fabricated defaults, density, product weight, yield, bag size, prices, safety instructions or universal recommendations. Clearly label editable examples and user-supplied assumptions.
- Escape user-entered content safely; do not allow entered names, labels or currency strings to become executable HTML.
- If a calculation touches health, money, construction safety, electrical sizing, chemicals or other safety-sensitive decisions, use stronger authoritative validation and limit claims accordingly.

**2. Page SEO and indexability**
- Check a unique, descriptive title, meta description, H1 and logical heading structure; canonical URL; intended index/follow directive; crawlable HTML content; structured data that matches visible content; Open Graph/Twitter metadata; favicon; correct status code; and no unintended noindex, duplicate canonical, redirect or orphan-page issue.
- Match the real search intent naturally. No keyword stuffing, hidden text, cloned/synonym doorway pages, fake functionality or invented expertise/authorship.
- Confirm visible content explains the calculation, assumptions, units, limitations and relevant source material. Do not add content solely to meet a word-count target.

**3. Visual design and user experience**
- Inspect desktop and mobile layouts at narrow and common viewport widths (including ~320/360/390 px and tablet/desktop).
- Check visual hierarchy, form grouping, spacing, text readability, contrast, field labels, error messaging, result clarity, buttons, keyboard/focus states, header, footer, search, menu and cross-page consistency.
- Test the complete user task from first input through understandable results, correction of errors, reset and useful next step.
- Avoid horizontal overflow, clipped content, unstable layout, intrusive ads or confusing defaults.

**4. Speed and accessibility**
- Run free Lighthouse lab audits on both mobile and desktop previews. Initial minimum gates: **mobile Performance ≥80; desktop Performance ≥90; Accessibility ≥95; Best Practices ≥95; SEO ≥95** on both profiles.
- Review LCP, CLS, Total Blocking Time, FCP and other reported diagnostics; improve heavy assets, render-blocking resources, excessive JavaScript, layout shifts and interaction delays where identified.
- Lighthouse lab data does not equal real-user Core Web Vitals. After deployment and when eligible field data exists, inspect GSC/CrUX field metrics separately, especially LCP, INP and CLS. Do not claim field INP from a lab test.
- Use free/local CI and browser tools. Do not purchase Lighthouse services, PageSpeed credits, paid SEO credits or subscriptions for these checks.

**5. Internal linking and site integration**
- Every accepted page must have a clear inbound discovery path from its category and suitable homepage/All Tools directory surfaces, and at least one contextual inbound link from an existing, genuinely related page when appropriate.
- Add relevant, useful outbound links to closely related ZemTools pages and credible primary sources where helpful. Do not add arbitrary cross-links or exact-match anchors unnaturally.
- Verify the central catalog, category card, homepage discovery/fallback, All Tools directory and schema item counts, sitemap, breadcrumbs, search, and all link destinations. No orphan pages or dead internal links.

**6. Technical, privacy and release verification**
- Run the site's foundation/catalog validators and all affected existing browser regression tests plus the new page's unit/browser tests.
- Check no JavaScript errors, failed assets, broken routes, wrong HTTP status, duplicate IDs, unlabeled inputs or console errors. Verify mobile layout and actual preview response.
- Prefer local/browser-only processing; state clearly when data stays on-device. Do not send user-entered measurements or prices to a server unless the product explicitly needs it and the user is told.
- Fix all failures on the feature branch and rerun the relevant tests. Do not describe a pending or failed test as passed.
- Only after the opportunity brief was approved, the preview QA is green and the user has inspected/approved the implementation may a merge/release be considered. **Never merge or deploy to production without explicit user approval.**

### Current Raised Bed preview — follow-up QA work
- Added contextual inbound links from Mulch Calculator and Gravel Calculator to Raised Bed Soil Calculator; the new tool already links back to those relevant tools. Added browser assertions for these navigation paths.
- Added free mobile and desktop Lighthouse audits to the isolated Cloudflare preview workflow. The CI gate checks mobile Performance ≥80, desktop Performance ≥90, and Accessibility / Best Practices / SEO ≥95 on both profiles. These checks were added after the earlier 11/11 browser run and must be rerun on the latest commit before calling the page fully QA-ready.
- The earlier 11/11 dedicated browser suite and full Foundation Check pass apply to commit `9fc3e290077f4ec459607aeb75aadb7334addb14` only. Do not reuse those as final verification for subsequent internal-link and Lighthouse workflow changes.
- PR #112 remains isolated, draft and unmerged; production deploy remains forbidden until the user reviews and explicitly approves.


### Mandatory short opportunity-brief format (copy for every future candidate)

**Keyword:** [primary phrase + close-intent cluster]

**Why this one?** [One or two simple sentences: the real user problem and the evidence that makes this keyword worth choosing.]

**What could it do for ZemTools?** [Demand estimate, main countries and future related-task potential; label estimates and GSC facts separately.]

**Top-10 chance:** [Low / Medium / Promising] — [specific dated country SERP weakness, realistic first target such as positions 6–10, and why ZemTools can serve it better. State uncertainty; never promise a rank.]

**Risks:** [Strong competitors, weak/uncertain data, overlap with existing tools, technical/accuracy/policy/maintenance risk.]

**My recommendation:** [Build / Hold / Reject] + one plain-language reason.

**Status:** Awaiting user approval — no page or code has been created.

- Keep the brief short enough to read quickly. Deep evidence stays in the research log, but every decision-critical claim must be backed by that evidence.
- The only valid transition from the brief to implementation is the user's explicit approval of that selected opportunity. Silence, “go” to continue researching, or approval of the research process is not approval to build the page.


---

## 2026-11-18 — Raised Bed Soil Calculator final preview QA checkpoint

### What changed after the previous handover
- Continued only the outstanding QA work on PR #112; no new calculator/page was selected or created.
- Latest PR #112 feature commit: `ddcc98c8b7ccd93361968eb49a321bf069d7b5bb` on `feat/raised-bed-soil-mix-calculator`.
- Added the page's shared header stylesheet in the document head to prevent the header from shifting after first paint.
- Fixed the two Lighthouse accessibility findings within the Raised Bed page scope: the visible brand tagline now uses a text colour with sufficient contrast, and the rebuilt brand link no longer overrides its visible accessible name with a conflicting `aria-label`.
- The earlier Lighthouse report treated the isolated `*.workers.dev` preview as non-crawlable. The preview-only Lighthouse command now skips only the `is-crawlable` audit; this does not change the page's HTML robots directive or canonical. The Raised Bed browser test still asserts `robots=index,follow` and the intended canonical URL. A staging-only crawlability result is not evidence of production indexing.

### Latest verified CI and preview evidence
- Foundation Check run **44197914777** / run #**1216**: **success**.
  - Foundation validator confirmed **23 catalogue tools** against their URLs and page structure; engine manifest covers all 23.
  - Sitewide navigation regression: **96/96 passed**.
  - Raised Bed calculator browser suite: **14 passed, 0 failed**.
  - Other affected existing suites also passed: Time 14/14, Spreader Calibration 11/11, Mulch 12/12; remaining Foundation regression steps completed with no failures.
- Cloudflare preview workflow run **44197914795** / run #**441**: **success**.
  - Wrangler config validation and preview route checks passed.
  - Preview browser suites: Raised Bed **14/14**, Time **14/14**, Spreader Calibration **11/11**, Mulch **12/12**; no failures.
  - Preview Lighthouse threshold step: **success**.
  - Mobile Lighthouse: Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100**; LCP **1.0 s**, CLS **0**, TBT **40 ms**, FCP **1.0 s**.
  - Desktop Lighthouse: Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100**; LCP **0.3 s**, CLS **0**, TBT **0 ms**, FCP **0.3 s**.
  - Field INP was not measured by these Lighthouse lab runs; do not claim a field Core Web Vitals result.
- Current isolated preview: https://pr-112-utility-platform.saqibali49005.workers.dev
- **Production deploy job: SKIPPED.** No production deployment or main-branch site change occurred.

### Current release boundary / next step
- PR #112 remains **open, draft, unmerged and mergeable**. It is now **preview QA passed — awaiting user review**, not production-approved.
- The preview can now be reviewed for its visual design, calculator workflow, displayed results and content. Any requested refinements must stay on the feature branch and be re-tested.
- Do not mark the tool as live, increase the production tool count, merge, or deploy until the user explicitly approves the final PR after review.
- No paid SEO credits, crawlers, subscriptions or services were used.


---

## 2026-11-18 — Raised Bed Soil Calculator production release completed

### User approval and merge
- The user explicitly instructed: **"Live kr do"** after reviewing the passed preview QA.
- PR #112 was marked ready and squash-merged into `main`.
- Merge commit: `026357958d4d59759fe571694efb33ac1b05a29a` — `Add Raised Bed Soil Mix Calculator`.
- PR #112 is **closed and merged**. Its code, catalogue entry, Home & Construction card, All Tools listing/schema, homepage discovery, sitemap entry and Mulch/Gravel contextual links are now part of `main`.

### Production deployment evidence
- Cloudflare Pages project: `zemtools-live`; production branch: `main`; connected custom domains include `zemtools.com`.
- Latest Pages production deployment: `308220f3-d55c-4afa-a823-1bae2adc7353`.
- Pages deployment was triggered by `github:push` on branch `main`, commit `026357958d4d59759fe571694efb33ac1b05a29a`.
- Pages build stage: **success**. Pages deploy stage: **success**. Production deployment completed at **2026-11-17 23:26:21 UTC**.
- The Cloudflare Pages project reports `zemtools.com` as an active custom domain and the new deployment as the latest `production` deployment. Apex DNS CNAME points to `zemtools-live.pages.dev`.
- GitHub Actions Cloudflare Production Deploy run **44199279980** / #**443**: **success**. The production Worker static-asset deployment completed.
- Live Redirect Smoke Test run **44199279884** / #**180**: **success**. It verified apex HTTP-to-HTTPS redirect, WWW-to-apex redirect, a legacy clean-URL redirect, an existing canonical calculator page (HTTP 200), `robots.txt` (HTTP 200) and `sitemap.xml` (HTTP 200).
- Post-merge Foundation Check run **44199279880** / #**1218**: **success**. All **48 steps** completed; no failed regression step.

- Important scope note: the existing smoke-test script did not independently request the newly added Raised Bed URL. The Pages production deployment record proves that the main-branch commit containing the page was built and deployed and that `zemtools.com` is attached to that project; do not misstate the generic smoke test as a direct Raised Bed endpoint response.
- Firecrawl's connected credits were unavailable during the optional independent page fetch; no paid credits or services were purchased or used.

### Final QA retained from the pre-release checkpoint
- Foundation Check run **44197914777** / #**1216**: **success**; 23-tool catalogue/engine manifest validation passed and sitewide navigation regression was **96/96**.
- PR #112 isolated preview run **44197914795** / #**441**: **success**; Raised Bed **14/14**, Time **14/14**, Spreader Calibration **11/11**, Mulch **12/12** browser tests.
- Mobile Lighthouse: all four categories **100/100**; LCP 1.0 s, CLS 0, TBT 40 ms, FCP 1.0 s.
- Desktop Lighthouse: all four categories **100/100**; LCP 0.3 s, CLS 0, TBT 0 ms, FCP 0.3 s.
- Lighthouse lab tests do not provide field INP or real-user Core Web Vitals results.

### Current production/release state
- **Raised Bed Soil Calculator: LIVE in the production Pages release for `zemtools.com`.**
- Production tool catalogue is now 23 tools. Do not treat the page as a preview-only task.
- No manual DNS change was made as part of this release.
- Next useful check after deployment: verify the exact production URL returns HTTP 200 and its delivered HTML contains the intended title, canonical, `index,follow` and working calculator, then observe indexing in Search Console separately. Do not request repeated indexing or infer indexing from deployment success.
- Future calculator opportunities remain subject to the mandatory short opportunity brief and explicit user approval before any implementation.

## 2026-11-18 — Scheduled free hunt: ventilation, hot-water, pump and mechanical workflows

### Research scope and evidence
- Re-read the current main-branch `sitemap.xml` and `tools-data.js` (23 live calculator/tool entries, including Raised Bed Soil Calculator), the current project log and the outstanding research/approval rules. Kept PR #111 as the documentation-only research branch; PR #112 is already merged and the Raised Bed tool is now live, so it is no longer a candidate.
- Connected GSC property: `sc-domain:zemtools.com`; Web; country exactly `usa`; final 3-month window **2026-08-14 to 2026-11-14**. The returned query/page export contains **218 visible rows, 858 summed visible impressions and 0 clicks**. This is the returned query/page sample, not a claim about every impression on the property; privacy filtering can suppress queries.
- Additional US-only, 16-month final query/page checks (**2025-07-17 to 2026-11-14**) returned zero rows for each of these query substrings: `attic`, `heater`, `dryer`, `pool`, `belt`, `vent`, and `pump`. Absence from ZemTools GSC is not proof of no market demand.
- All discovery used free public search and first-party GSC. No paid keyword/SERP metrics, API credits, subscriptions or trials were used.

### Distinct workflow screens

| Query / workflow | Direct result evidence and page-level concerns | Decision |
|---|---|---|
| Attic ventilation calculator | Current result pool includes GAF's product calculator, Reuven Engineering Tools, HomeEquityMath, RemodelCalculators, Pikkit, ByteTools and Calcoid. GAF is a manufacturer tool with product-specific vent counts; Reuven includes design and existing-vent check modes; HomeEquityMath explains the IRC exception and vent placement; RemodelCalculators includes climate-zone and vapor-retarder checks. Calcoid's short summary is simplified, but its FAQ does explain the 40–50% upper-area and climate-zone vapor-retarder conditions. No proven material page defect after reading the full page; no two unique ZemTools advantages. | Reject for now: strong, standards-aware direct competition and code/condensation risk. |
| Whole-house fan sizing | GEGCalculators offers a simple square-foot/story input and broad lookup table, but its content itself directs users to a dedicated tool for precise sizing. Stronger tools from LONGWELL, Reuven and FastCalc calculate house volume/ACH, attic NFA and screened window opening, with explicit assumptions and sources. | Reject: one simplified page is not a verified top-10 weakness; strong specialist alternatives cover the workflow. |
| Range-hood CFM calculator | Results include Roomiva, InfyCalculator, BTU Size, LONGWELL, HVACSCalculator and Calcoid. Roomiva uses broad elbow-equivalent-length and airflow-derate assumptions; other tools compare gas BTU/hood width, duct route, delivered airflow and make-up-air triggers. These rules are jurisdiction/product dependent and need primary-code/manufacturer validation. | Reject: crowded and safety/code-sensitive; no verified top-10 weak page or two durable advantages. |
| Dryer-vent equivalent length | HomeEquityMath and FastCalc expose IRC M1502 fitting tables, the 35-ft baseline, and manufacturer-instruction exceptions; manufacturer instructions can supersede the generic table. | Reject: accurate direct tools already explain the core route; code-specific upkeep and no verified gap. |
| Water-heater recovery time / First-Hour Rating (FHR) | Direct pages include WaterClue, USCalc, InfyCalculator, OwnerSpec, WaterHeaterCalc, WaterHeaterCalcs and DIY Smart Home Hub. CalcSewa uses a fixed 70% usable-storage convention in an FHR formula while also claiming conformity to DOE test procedure; a 70% planning convention is not itself a measured DOE FHR. WaterHeaterCalc and WaterHeaterCalcs explicitly distinguish estimated arithmetic from the DOE-measured EnergyGuide label rating; USCalc covers gas/electric/heat-pump examples and first-hour demand. | Reject: a provisional non-US page-method concern does not prove a US top-10 weakness; established US-specific calculators and authoritative EnergyGuide ratings already address the task. |
| Water-softener sizing / capacity | WaterCalculator.us covers salt dose, resin volume, hardness, iron/manganese compensation, reserve and NSF/ANSI 44 context; Rispri Labs also offers resin/salt sizing and source notes. | Reject: specialist direct coverage and resin/product-specific accuracy burden; no meaningful gap. |
| Pool pump turnover/runtime | HomeDIYMath, PoolCareDesk and PoolToolbox cover pool volume, measured GPM, runtime/turnover and distinguish residential planning from code/sanitation. | Reject: direct tools already cover the task; do not turn turnover arithmetic into an unsafe sanitation guarantee. |
| Belt speed calculator | ElectroMechCalc explains the circumference × RPM conversion and no-slip assumption. No material functionality or calculation weakness was established in the returned results. | Reject: commodity calculation, no clear gap. |
| Pump head / total dynamic head | PipingX uses a simplified Hazen–Williams calculation and fixed fitting equivalent-length assumption for water-like preliminary estimates; DEFU and EddyPump offer direct TDH forms; SizingKit offers a substantially deeper Darcy–Weisbach / Crane-fitting workflow and pump/system-curve comparison. | Reject: specialist competition is strong and engineering accuracy/maintenance burden is high. |
| Radiant-floor PEX tubing layout | Toolwick provides a basic room/spacing/loop-length layout; Reuven uses the Uponor CDAM method with multi-room, leader, loop-balance and manifold-port handling; BuildMeter and TryBuildCalc cover additional planning calculations. | Reject: existing specialist coverage defeats a basic takeoff; hydronic design must not be implied by a simple layout estimator. |

### Revalidation of the parked Brick Calculator lead
- The older **2026-11-10** KWS snapshot and the then-parked BrickCalculator.co page remain historical evidence only; they do not establish a current stable Google US rank.
- Fresh public search now surfaces additional direct pages including Calcivia (updated Nov 2026), FreeBrickCalculator, USCalc, Tap & Trowel, AllConcreteCalculator, ConstructlyTools, CalcBuilt/other established tools, and BrickCalc. This is materially richer direct competition than the older snapshot alone suggested.
- Importantly, the previously proposed bond-pattern differentiation is no longer clearly open: USCalc exposes running/English/Flemish patterns and pattern-specific waste, and FreeBrickCalculator claims four laying patterns with adjustments. This does not prove their correction factors are technically correct, but it removes the assumption that bond-pattern selection itself is unique.
- The older #2 parked-page observation, Patron Group arithmetic typo, and UK/India localized results are not enough to carry Brick Calculator forward as the current priority without a new stable US SERP capture and a feature-level comparison against the newly surfaced tools.
- **Decision: downgrade Brick Calculator from active priority investigation to HOLD. No implementation brief and no build.** Only reopen if a fresh, repeatable US page-one capture confirms a material weakness still present and at least two distinct advantages survive direct comparison with the newer results.

### Weak-page rule outcome and final decision
- This pass did not establish a new result that can be responsibly called a **verified weak page inside Google's current US top 10**. Search results expose useful competitor pages and content, but the available free interface does not give stable, independently repeatable Google US rank positions for the full first page. Do not invent rank numbers or treat search-engine discovery order as Google's position.
- Some pages are simpler or have broad assumptions, but they are not automatically weak for their intended task; where a full page supplies important caveats, do not label the page defective based on a short snippet.
- **ZERO QUALIFIED NEW-TOOL CANDIDATES.** No new opportunity passed all required gates: credible demand evidence, verified US page-one weakness, distinct task, two concrete ZemTools advantages, feasible independently verifiable accuracy/maintenance, acceptable safety risk and a plausible competitive route.
- No new tool page, opportunity brief, code, category, catalogue entry, sitemap URL, internal link, staging/preview, production asset, DNS, merge or deployment was created or changed. The Raised Bed Soil Calculator remains live from its already-approved release; this research did not reopen it.
- Continue the free pass-only hunt. Do not notify on provisional leads; keep them documented until the required evidence is available.

### Public sources checked
- GAF attic ventilation calculator: https://www.gaf.com/en-us/resources/ventilation-calculator
- Reuven attic ventilation: https://reuven.tools/tools/attic-ventilation/
- HomeEquityMath attic ventilation: https://homeequitymath.com/attic-ventilation-calculator
- RemodelCalculators attic ventilation: https://remodelcalculators.com/attic-ventilation-calculator
- Calcoid attic ventilation: https://www.calcoid.com/attic-ventilation-calculator/
- LONGWELL whole-house / attic fan: https://www.longwellfans.com/resources/whole-house-attic-fan-calculator/
- Reuven whole-house fan: https://reuven.tools/tools/whole-house-fan/
- FastCalc whole-house fan: https://fastcalc.us/home/whole-house-fan-sizing/
- Range hood tools: https://infycalculator.com/calculator/range-hood-cfm-calculator ; https://btusize.com/calculators/range-hood-cfm/ ; https://www.longwellfans.com/resources/kitchen-hood-cfm-calculator/ ; https://hvacscalculator.com/airflow/kitchen-range-hood-cfm/ ; https://roomivahome.com/range-hood-cfm/
- Dryer vent tools: https://homeequitymath.com/dryer-vent-length-calculator ; https://fastcalc.us/home/dryer-vent-length/
- Water-heater recovery/FHR: https://waterclue.com/water-heater/water-heater-recovery-time-calculator ; https://uscalculators.com/energy/water-heater-recovery-time-calculator/ ; https://infycalculator.com/calculator/water-heater-recovery-time-calculator ; https://waterheatercalc.com/reference/first-hour-rating-chart/ ; https://www.diysmarthomehub.com/water-heater-fhr-calculator/ ; https://waterheatercalcs.com/sizing/first-hour-rating-calculator/
- DOE test procedure: https://www.govinfo.gov/content/pkg/CFR-2013-title10-vol3/pdf/CFR-2013-title10-vol3-part430-subpartB-appF.pdf
- Water-softener tools: https://watercalculator.us/calculators/treatment/water-softener-capacity-calculator ; https://www.risprilabs.com/tools/water-softener-sizing-calculator
- Pool pump tools: https://homediymath.com/pool/pump-turnover/ ; https://poolcaredesk.com/how-long-to-run-pool-pump ; https://pooltoolbox.com/calculators/pump-run-time
- Pump-head tools: https://www.pipingx.com/tools/pump-head-calculator ; https://sizingkit.com/pump-head-calculator ; https://www.defucc.com/pump-head-calculator/ ; https://eddypump.com/calculators-tools/tdh-calculator/
- Radiant floor tools: https://toolwick.com/pex-radiant-floor-heating-layout-calculator/ ; https://reuven.tools/tools/radiant-floor-tubing/ ; https://buildmeter.net/radiant-floor-heating-calculator/
- Fresh Brick calculator result set: https://www.calcivia.com/brick-calculator/ ; https://freebrickcalculator.com/ ; https://uscalculators.com/concrete/brick-wall-calculator/ ; https://tapandtrowel.com/calculators/brick-calculator/ ; https://allconcretecalculator.com/calculators/materials/brick-calculator ; https://constructlytools.com/material-calculators/brick-calculator/


## 2026-11-18 — Additional free US keyword hunt: landscaping, deck, pond and foundation sub-tasks

### Scope and guardrails
- Re-read the current project log, current main-branch sitemap, the existing tool-catalogue snapshot in the log, and the same-day research entry above before searching. Existing Fence, Gravel, Mulch, Raised Bed, Spreader Calibration, Wire Size, Conduit Fill, Time, and text tools remain protected from generic re-optimization or synonym-page expansion.
- Target market: United States, English. GSC reporting excludes Pakistan. Connected GSC window: **2026-08-14 to 2026-11-14**, Web, country exactly **USA**.
- Free GSC returned **218 visible query/page pairs** in the US window. This is a visible row sample, not reconciled sitewide impressions; do not sum it as total property impressions. Existing suggested queries (time calculator, workday calculator, raceway fill calculator, wire amp calculator) map to current pages/tasks and do not justify new URLs.
- OpenSEO showed only **1 remaining credit**. No credit-consuming keyword metrics or paid SERP/API requests were made; no paid services, trials, subscriptions or upgrades were used. Public search and the connected GSC read were the only evidence sources used.

### New leads reviewed

| Candidate | Evidence and competitive review | Decision |
|---|---|---|
| Grass seed calculator | Public KWS Trends US report dated 2026-11-17 estimates roughly 4,400 average monthly searches, SEO difficulty 0/100 and Google Ads competition 4/100, with marked seasonality. These are third-party estimates, not measured search counts or guaranteed organic difficulty. Its reported top ten includes Eartheasy, Lowe's, United Seeds, CityMowing, InchCalculator, Boston Seeds, OmniCalculator, GrassPeople, CalcShed and McCoy's. Eartheasy supports multiple shapes, new lawn/overseeding, species, custom rates, bag size and price; CityMowing and CalcShed also offer functional species/rate and bag calculations. A label-based or multi-zone feature alone is not a defensible gap against this set. | **HOLD — not approved.** Demand looks interesting, but the top ten is not weak enough on current evidence and two durable ZemTools advantages were not established. Do not build or create a URL. |
| Deck baluster / spindle spacing calculator | KWS Trends US report indicates about 1,600 monthly searches, KD 21 and CPC $7.47 (third-party estimates). Current results already include Decks.com, DeckMath, HandymanToolKits, BasedFrame, StatGarden, NumberBench, MoneyDeck, CutOnce, DeckHelm, RedBison and Mister Baluster. Several give exact gaps, centre marks and even multi-section layouts; some add code explanations and cut lists. | **REJECT for now.** Real demand signal, but a highly populated specialist SERP with no verified material weakness or two durable differentiators. |
| Retaining wall block calculator | Fresh results surfaced direct interactive tools from DIYdigits, 2x4 Math, BasedFrame, CountBySpec, TrustTheCalcs, Normal Tools, Craft Quantities, TakeoffYard, SwiftTools and i24app. Several calculate buried courses, block/cap counts, base and drainage aggregate, waste, price and geogrid/corner options; some include explicit engineering/code cautions. | **REJECT.** Direct competition is already broad and feature-rich; structural/design caveats increase maintenance risk. |
| Landscape edging calculator | Fresh results include HomeEquityMath, MoneyDeck, Hammer Calculator, Craft Quantities, Measure to Order, MyGuy Tools, SwiftTools and others. They already calculate separate runs, product lengths/rolls, overlaps, connectors, stake spacing, curves and price. | **REJECT.** The user problem is real but the direct SERP is already well-served; no meaningful unserved workflow was proven. |
| Pond liner calculator | Results include PondLinersOnline, Viaflex, Normal Tools, BuildMetricLab, PondLinerCalc, Material Calculate, MyHouseLogic, TallyBrix and other direct tools. Existing tools cover liner dimensions, overlap, underlay, area, shape/volume, standard stock sizes and cost. | **REJECT.** Crowded exact-intent SERP; no stable weak page or two defensible advantages. |
| Lawn fertilizer calculator | Direct tools include Purdue's authoritative turfgrass fertilizer calculator plus LawnStarter, LawnDominator, MoneyDeck, HomeGardenLot, Free Tool Arena, and others. They already calculate nutrient-to-product amounts from N-P-K labels, lawn area, target rate, bags and price; Purdue also compares multiple products. Fertilizer rates, soil-test needs, product labels and state rules make careless recommendations environmentally risky. | **REJECT.** Authoritative and specialist competition is strong; not worth duplicating a quantity-only tool or prescribing rates. |
| Shed foundation calculator | Current results include Build Blueprint, NR Tech Studio, BuildCalculatorsHQ, USCalc, QuantiYard, DIYBuyList and others, with gravel, slab, piers, blocks, skids, material costs and foundation layouts. Soil, frost, loads, drainage and code requirements materially affect design. | **REJECT.** Strong competing coverage plus structural/code complexity. |
| Dry well sizing calculator | Current results include the NDS Flo-Well product calculator, stormwater-conservation district spreadsheets, BuildMetricLab, WrenCalculator, VibeCalc, Smart Roofing Calculator and specialist drainage calculator directories. Credible sizing needs local rainfall, runoff coefficients, verified soil infiltration/percolation, groundwater/setbacks, overflow and local stormwater rules. | **REJECT.** This is not safe as a generic universal sizing promise; product-specific and professional/municipal tools already exist. |

### Decision
- **ZERO qualified new-tool candidates from this pass.** Grass Seed Calculator is the only lead worth retaining for future observation, but **HOLD is not approval** and the current evidence does not justify a feature brief or build.
- “Low KD” from a third-party report does not establish a weak Google page-one competitor. Search volume, KD, CPC and positions above are explicitly third-party estimates/report outputs, not free first-party GSC measurements. No ranking probabilities are asserted.
- Do not repackage rejected tasks as near-synonym URLs. Reopen only if new first-party demand, a repeatable US page-one capture showing a real weakness, or two durable user-serving advantages appear.
- No calculator page, feature code, page content, new URL, tool-catalogue entry, category link, homepage card, sitemap URL, internal link, preview, merge, production deployment or DNS change was created or changed in this research pass.
- This entry is documentation-only on the existing draft docs PR branch. The PR remains open/draft; do not merge it without the user's separate approval.

### Public sources checked
- Grass Seed US estimates and reported top-ten set (KWS Trends, report updated 2026-11-17): https://www.kwstrends.com/keywords/us/grass-seed-calculator
- Eartheasy grass-seed tool: https://eartheasy.com/grow-grass-seed-calculator/
- CityMowing grass-seed tool: https://citymowing.com/grass-seed-calculator/
- CalcShed lawn-seed tool: https://calcshed.com/lawn-seed-calculator/
- Deck calculator keyword estimates (KWS Trends): https://www.kwstrends.com/keywords/us/deck-calculator
- Decks.com baluster calculator: https://www.decks.com/calculators/baluster-spacing-calculator/
- DeckMath baluster calculator: https://deckmath.com/calculators/baluster-spacing-calculator
- 2x4 Math retaining-wall calculator: https://2x4math.com/retaining-wall-calculator/
- BasedFrame retaining-wall calculator: https://www.basedframe.com/free-tools/retaining-wall-calculator
- CountBySpec retaining-wall calculator: https://countbyspec.com/calculators/retaining-wall/
- HomeEquityMath landscape edging calculator: https://homeequitymath.com/landscape-edging-calculator
- Craft Quantities lawn edging calculator: https://craftquantities.com/calculators/materials-quantities/lawn-edging-calculator/
- TallyBrix pond-liner calculator: https://tallybrix.com/pond-liner-calculator/
- Purdue Turfgrass Fertilizer Calculator: https://turf.purdue.edu/fertilizer-calculator/
- Build Blueprint shed-foundation calculator: https://buildblueprint.com/diy-shed-calculators/shed-foundation-calculator/
- NDS Flo-Well dry-well calculator resource: https://www.ndspro.com/us/en/resources/calculators/flo-well-calculator
- Virginia PWSWCD VCAP stormwater calculator resources: https://www.pwswcd.org/vcap


## 2026-11-18 — Follow-on free hunt: seed workflows, aquarium substrate and RV propane

### Scope
- Continued the approved research-only hunt after the earlier US gardening/construction pass. Existing sitemap/tool catalogue and protected calculator intents were respected; no paid metrics or credit-consuming endpoint was used.
- Search was qualitative public US-oriented discovery. No stable Google US top-10 position capture, reliable first-party demand data for these new terms, or exact search-volume/KD/CPC evidence was obtained in this pass. Do not infer ranking positions from search discovery order.

### Leads checked and decisions

| Candidate | What current direct results already provide | Decision |
|---|---|---|
| Aquarium substrate calculator | Aquendium, UtilsWorld, Handeware, MyAquariumCalculator, FishCompat, NumUtility, AquariumToolbox, Tropical Fish & Aquariums, Aquarithmetic and TankBloom all have direct tools. Several include sloped beds, multiple substrates, material density, bag size and purchase quantities. | **REJECT.** Direct specialist competition is already numerous and well-featured; no defensible top-10 weakness. |
| Compost volume calculator | Compost Check, BulkMaterialCalculator, OnCalculator, BuildQuivo and CalcurHome offer area/depth, bags, bulk units, allowances and in some cases cost or purchasing comparisons. This overlaps existing ZemTools Mulch and Raised Bed material-estimation workflows. | **REJECT.** Crowded and close to existing pages; high cannibalization risk. |
| Seed starting date calculator | PencilMath, USFrostDates, Seed & Season, Teamz Lab, Plantedwell, MoneyDeck, HomeEquityMath and others already offer frost-date/crop sowing schedules, some with crop libraries, tray counts, repeat sowings and calendars. | **REJECT.** Direct competition is strong; no distinct gap. |
| Seed tray / greenhouse seedling planner | Toolmoz offers tray/cell/seed count planning; CalcBee has commercial greenhouse trays, survival, bench space, bench-weeks and costs; other seed tray planners also appear. | **REJECT.** A more complete tool would be possible, but the current direct result set already includes a strong feature-rich competitor. |
| Seed germination rate calculator | Garden Field Book, MoneyDeck, CalcBee, MiniWebtool, GreenBioLife, NR Tech Studio and BioExplorer provide basic germination rates or richer sample/time-series/viability metrics. | **REJECT.** Not an open, weak SERP on present evidence. |
| Succession planting planner | Seeds for Generations, BloomOS, Urban Farmer, SimpleMoney, Calendula's Garden, Seedledge, SproutScale, Garden Field Book, Enbilex, PlotPlan and Seasonwise cover repeat sowing schedules; some add frost windows, crop presets, bed occupancy or harvest timelines. | **REJECT.** Crowded specialist results and no verified weak page. |
| RV propane usage calculator | RV Dump Finder, Freedom Road Living, The Camping Nerd, CampingCalc, RV Help Center, MotorhomeChef and others cover tank size, appliance BTU and runtime; several add trip cost, season or appliance duty cycle. | **REJECT.** Multiple direct tools already cover the task; assumptions about actual burner runtime and appliance specs need careful qualification. |
| Trailer payload calculator | BigLoads, TowCheck, CalWise, Tow Capacity Lab, RightSizeTools, TNAADO and TowingMath already cover GVWR, empty weight, cargo, water, propane, options and related ratings. | **REJECT.** Safety-critical and strongly served by specialist sites. |

### Decision and next action
- **ZERO qualified candidates.** No new tool opportunity passed demand evidence, a verified US page-one weakness, a distinct task, two durable ZemTools advantages, and manageable accuracy/maintenance risk.
- No page, code, URL, catalogue entry, category/homepage link, sitemap entry, preview, PR feature change, merge, deployment or DNS change was created.
- Continue the research-only filter. Do not treat a new niche or an apparent low-volume phrase as a build instruction. A future candidate must first have a concise opportunity brief and explicit user approval.

### Public pages checked
- Aquarium substrate tools: https://aquendium.com/calculators/substrate/ ; https://utilsworld.com/aquariumsubstrate/ ; https://handeware.com/apps/pets/aquarium-substrate-calculator/ ; https://myaquariumcalculator.com/calculators/tank-size/aquarium-substrate-calculator ; https://aquariumtoolbox.com/calculators/substrate
- Compost: https://www.compostcheck.com/tools/compost-volume-calculator ; https://bulkmaterialcalculator.com/compost-calculator ; https://oncalculator.tech/tools/construction/compost-calculator ; https://buildquivo.com/tools/compost-calculator/ ; https://calcurhome.com/calculators/compost-calculator
- Seed starting: https://pencilmath.com/seed-starting-calculator/ ; https://usfrostdates.com/planner/ ; https://www.seedstartingcalculator.app/ ; https://tool.teamzlab.com/garden/seed-starting-calculator/ ; https://homeequitymath.com/seed-starting-calculator
- Seed trays and germination: https://toolmoz.com/tools/seed-trays/ ; https://calcbee.com/calculators/agriculture/seeds/greenhouse-seedling/ ; https://gardenfieldbook.com/seed-germination-rate-calculator/ ; https://moneydeck.io/tools/germination-rate-calculator ; https://nrtechstudio.com/tools/seed-germination-rate-calculator/
- Succession planting: https://seedsforgenerations.com/succession-planting-calculator-tool/ ; https://bloomos.app/calculators/succession-planting ; https://www.ufseeds.com/pages/vegetable-succession-planting-calculator-for-vegetables ; https://calendulasgarden.com/succession-planting-schedule-calculator/ ; https://gardenfieldbook.com/succession-planting-planner/
- RV propane: https://rvdumpfinder.com/propane-calculator ; https://freedomroadliving.com/tools/rv-propane-usage-calculator/ ; https://thecampingnerd.com/tools/propane-calculator/ ; https://campingcalc.com/propane/propane-usage-calculator/
- Trailer payload: https://www.bigloads.com/tools/trailer-payload-calculator ; https://www.towcheck.ca/calculators/trailer-payload ; https://calwise.tools/calculators/trailer-payload-calculator/ ; https://www.towcapacitylab.com/calculators/trailer-payload-calculator


## 2026-11-18 — Follow-on free hunt: contractor micro-workflows

### Scope
- Expanded beyond generic small-business calculators into janitorial bidding, winter deicing/salt estimation and roofing edge-material takeoffs.
- Public search discovery only; no paid metrics, no credit-consuming keyword/SERP endpoint. No reliable first-party demand metrics or independently verified Google US page-one ranking positions were obtained for these phrases.

### Leads checked and decisions

| Candidate | What current results already provide | Decision |
|---|---|---|
| Commercial cleaning / janitorial bid calculator | ClearFM provides a downloadable Excel bid workbook and detailed guide; MyCleanBid, ProveBid, GetBidClean, SealTheBid, Veltex AI, WorkloadWise, MopMath, Cleaning Proposal, Janitorial Blueprint and Pillar offer direct browser calculators. Feature coverage includes cleanable area, facility type, production rates, restroom fixtures, labor burden, visit frequency, overhead, margin, add-ons and bid/proposal outputs. | **REJECT.** Numerous recent direct competitors, including free browser tools with richer scope inputs. No repeatable weak US page-one result or two durable ZemTools advantages established. |
| Parking lot salt / deicing calculator | SurfaceMeasure offers area, pavement-temperature rates, season stockpile, bag/ton conversion and price; Fieldwynn has salt and brine calculators with surface, temperature, event count, package and export options; ConcreteCalculate offers salt coverage. University/agency resources publish interactive or reference application-rate guidance. | **REJECT.** Existing direct tools plus temperature/material-specific environmental and safety assumptions make a generic clone both difficult to differentiate and risky to maintain. Official guidance stresses calibrated equipment and conditions-specific rates. |
| Drip edge / ridge cap / starter strip calculator | RoofGenius directly calculates separate eaves, rakes, hips, ridges, piece overlap and bundle coverage. Other roofing takeoff tools also include starter, drip edge, ridge cap and underlayment quantities. | **REJECT.** Exact task already served by a direct calculator; no material gap found. |

### Decision
- **ZERO qualified candidates from this pass.** The commercial-cleaning lead initially looked like a niche contractor workflow, but the current search results show it is already a crowded micro-category.
- No new page/tool, code, URL, catalogue entry, category link, homepage card, sitemap URL, internal link, preview, merge, production deployment or DNS change was created or changed.
- Continue research-only. Do not create from a low-competition assumption; require actual demand evidence, a repeatable page-one weakness, two clear user-serving advantages and acceptable accuracy/maintenance risk before presenting a candidate for approval.

### Public sources checked
- Commercial cleaning bid tools: https://clearfm.io/commercial-cleaning-bid-calculator/ ; https://directory.mycleanbid.com/commercial-cleaning-calculator ; https://provebid.com/calculator ; https://getbidclean.com/calculator ; https://sealthebid.com/tools/cleaning-bid-calculator ; https://www.veltexai.com/tools/cleaning-bid-calculator ; https://workloadwise.com/tools/commercial-cleaning-bid-calculator ; https://mopmath.com/tools/cleaning-bid-calculator
- Deicing and salt: https://surfacemeasure.io/parking-lot-salt-calculator ; https://fieldwynn.com/tools/field-service/deicing-salt-calculator ; https://fieldwynn.com/tools/field-service/salt-brine-application-rate-calculator ; https://concretecalculate.com/material-calculators/salt-coverage-calculator/ ; https://mnltap.umn.edu/guides/smartwintersalt/contractors/rates/howmuch ; https://www.uvm.edu/seagrant/deicing-product-application-rate-calculator/
- Roofing edge materials: https://roofgenius.com/calculators/drip-edge-ridge-cap-calculator/ ; https://www.contruva.com/tools/roofing-calculator.html ; https://measurethenbuild.com/exterior/roofing-calculator/ ; https://materialscope.com/roofing-calculator/


## 2026-11-18 — Follow-on free hunt: industrial maintenance, bakery production and freight workflows

### Scope
- Tested narrower industrial maintenance, small-bakery production/costing and warehouse/freight calculations.
- Used public search discovery only. No paid metrics, credit-consuming endpoints, or first-party GSC demand/position evidence for these new terms.

### Leads checked and decisions

| Candidate | What current results already provide | Decision |
|---|---|---|
| Conveyor belt length / speed / capacity | Jealco publishes conveyor belt speed/capacity, gearbox and shaft tools; BisonConvey offers CEMA/DIN/ISO-based belt length, tension, speed and capacity tools; Texas Belting has a detailed replacement-belt length tool with extra rollers, take-up and splice allowance. | **REJECT.** Specialist industrial distributors already provide credible, detailed tools; formula and equipment assumptions require engineering care. |
| Belt & pulley drive calculator | Galco's calculator solves driven speed, pulley size, belt length, center distance, wrap angle and belt speed, with US/metric units and a scaled diagram. ValiCalc lists an extensive belt/pulley module. | **REJECT.** Direct feature-rich competition; a basic clone has no durable advantage. |
| Bakery recipe costing / batch scaling | BakeryFlow covers ingredients, labor and overhead; Jackdough provides ingredient normalization, batch yield, waste and margin; BakeryMath includes baker's percentage, recipe cost, scaling and menu pricing; Batch Scale has 128 public maker tools across production and costing workflows. | **REJECT.** Several purpose-built tools already cover the exact workflow; no verifiable weak page-one gap or differentiated subtask established. |
| Pallet / carton / container loading | Morsa, Loadwise, Palletly, CargoFormula, FreightNerd, ShipMathLab, CargoKit, Warelium, PalletDeck and others offer pallet patterns, mixed cartons, 3D truck/container loading, DIM weight, CBM, carrier rules and exports. | **REJECT.** Very crowded, rapidly expanding exact-intent category; advanced tools already exceed a realistic narrow ZemTools clone. |

### Decision
- **ZERO qualified candidates from this pass.** No defensible opportunity met demand evidence, verified Google US page-one weakness, distinct task, two durable advantages and manageable accuracy/maintenance risk.
- Do not infer keyword volume or top-10 potential from search result counts or tool existence.
- No page, code, URL, catalogue entry, category/homepage link, sitemap entry, preview, merge, deployment or DNS change was created or modified.
- Continue research-only; any candidate must be presented with a plain-language opportunity brief and receive explicit approval before implementation.

### Public sources checked
- Industrial conveyor: https://www.jealco.com/calculators ; https://bisonconvey.com/en/tools/ ; https://texasbelting.com/pages/conveyor-belt-length-calculator
- Belt/pulley: https://www.galco.com/engineering-calculators/belt-pulley-calculator ; https://www.valicalc.com/
- Bakery: https://www.inventory.bakeryflow.app/ ; https://www.jackdough.com/toolsdough-yield-calculator/ ; https://bakerymath.com/ ; https://batchscale.com/help/article/general/public_maker_tools.md
- Freight and warehouse: https://morsa.ai/tools ; https://loadwiseplan.com/ ; https://palletly.org/ ; https://cargoformula.com/about/ ; https://freightnerd.com/tools ; https://www.shipmathlab.com/ ; https://www.cargokit.net/ ; https://www.warelium.com/ ; https://palletdeck.com/


## 2026-11-18 — PASS-only reporting preference and latest US GSC validation

### User reporting preference
- User asked to see **PASS results only**, not long lists of rejected ideas.
- Future user-facing keyword reports should present only candidates that meet the opportunity gate. Internal research may still reject weak ideas, but do not burden the user with rejection catalogues unless asked.

### Positive first-party signal (existing page, not a new-tool approval)
- Connected Google Search Console, US country filter, Web search, query + page dimensions.
- Latest complete 28-day window available: **2026-10-18 to 2026-11-14** (GSC lag excludes the newest days).
- conductor sizing calculator → existing /wire-size-calculator/ page: **3 impressions, 0 clicks, average position 8.7**.
- This is a genuine page-one visibility signal for a specific intent. It validates that Google has already tested the existing page in the US top ten for this query, but the tiny sample does not establish stable ranking, search volume, or traffic potential.
- Anti-repetition register: the Wire Size Calculator received a content/guidance update on 2026-11-14. **Do not make another edit now**; allow the recent update to be observed. This is a PASS signal for monitoring, not approval for a new page or another optimization round.
- Other fresh query samples on recently edited tools (for example, time/business-hours and wire) remain observation-only under the existing register.

### Decision
- One validated positive signal is worth surfacing: **Conductor sizing calculator — PASS for existing-page visibility / OBSERVE; no code or page edit authorised**.
- No new tool or URL is approved from this data alone. New-build opportunities still require evidence of demand, a verifiable US SERP gap, two durable differentiators, and manageable accuracy/maintenance risk.
- No production file, page, code, sitemap, navigation, preview, deployment, or DNS setting was changed. This is a documentation-only note on the existing draft PR branch.


## 2026-11-18 — Follow-on free hunt: print production, agriculture, AV and facility micro-tools

### Scope
- Screened specific print-production workflows (label roll geometry, screen-print ink estimation, embroidery thread/hoop fit), planter/drill calibration, AV rack cooling, electric-fence planning and pavement marking takeoffs.
- Public search discovery only. No paid metrics, credits or keyword subscriptions. No new first-party GSC evidence of demand for these candidate phrases was available.

### Internal screening outcomes (retain for anti-repeat)
| Candidate | Finding | Internal decision |
|---|---|---|
| Label roll diameter / label capacity | Exact dedicated tools from LabelOps Lab, LabelPrintTools, Packaging Webtech360, ToolHuts, Netray, Countfolk, Sunavin, plus industry manufacturer calculators from Avery Dennison and Lauterbach Group. | REJECT — exact-purpose competition already extensive. |
| Planter / seed drill calibration | Direct calculators from University of Arkansas Extension, King's AgriSeeds, Great Plains Ag and multiple newer specialist tools (NR Tech Studio, Agricalc, The Yield Grid, Field & Farm Calc). | REJECT — credible direct and authoritative coverage; accuracy depends on machine method and field conditions. |
| AV rack heat load / cooling airflow | BrowserTools, DIY Smart Home Hub and AV/IT integrator platforms such as Avitly offer direct rack heat/cooling/airflow tools. | REJECT — direct competition and engineering assumptions; no independent gap/demand evidence. |
| Electric fence energizer sizing / voltage | Multiple dedicated calculators and manufacturer tools (InfyCalculator, The Yield Grid, Powerflex, Progressive Farming, Complete Calculators, etc.). | REJECT — direct competition and electrical/livestock safety implications. |
| Parking lot / line striping paint | Craft Quantities, MUTCDSearch, SheetFor, Pave.Tools, EstiCube, SurfaceMeasure, Roadly and others provide material or cost takeoffs. | REJECT — crowded exact-intent tools; compliance/material specs increase upkeep. |
| Screen-printing ink usage / mesh count | Artysan, BentoUtils, Screenprintcalc and Deco Tech offer direct tools ranging from simple estimation to mesh/thread/deposit models. | REJECT — direct specialist competitors already cover the workflow. |
| Embroidery thread usage / hoop fit | Stitch Tuner, Embroidery Commissions, Stitch Toolbox, Embrizo, ThreadShifter, Hobby Corner and NR Tech Studio provide direct calculators and machine/hoop references. | REJECT — growing specialist coverage; machine compatibility data needs ongoing accuracy maintenance. |

### Decision
- **No new PASS candidate from this pass.** A result being niche or having a few search listings is not enough without credible demand evidence, repeatable weak Google US results and two distinct user-serving advantages.
- No tool/page, code, URL, tool-catalogue record, category/homepage link, sitemap entry, preview, merge, deployment or DNS setting was created or changed.
- User reporting preference: show only PASS opportunities in user-facing reports. Keep rejected screening details in this internal project log to prevent duplicate research.

### Public sources checked
- Label roll: https://labelops.tools/label-roll-diameter-calculator/ ; https://www.countdownconverter.com/label-roll-calculator/ ; https://www.labelprinttools.com/label-roll/labels-per-roll-calculator/ ; https://www.labelprinttools.com/label-roll/roll-diameter-calculator/ ; https://packaging.webtech360.com/tools/label-roll-capacity-calculator/ ; https://toolhuts.com/packaging/label-roll-calculator ; https://netray.co/tools/label-roll-length-and-outer-diameter-calculator ; https://label.averydennison.com/na/en/home/customer-tools-na/roll-calculators.html ; https://www.lauterbachgroup.com/label-roll-calculator/
- Planter/drill: https://nrtechstudio.com/tools/planter-calibration-calculator/ ; https://forageadvisor.uada.edu/Drill-Calibration-Calculator.html ; https://agricalc.online/tools/seed-drill-calibration.html ; https://theyieldgrid.com/seed-drill-calibration-calculator/ ; https://fieldandfarmcalc.com/drill-calibration ; https://www.greatplainsag.com/drill-calibration-calculator
- AV and electric fence: https://browsertools.ai/calc/rack-cooling-calculator/ ; https://www.diysmarthomehub.com/rack-cooling-airflow-calculator/ ; https://avitly.com/free-tools ; https://infycalculator.com/calculator/electric-fence-energizer-joules-calculator ; https://theyieldgrid.com/electric-fence-calculator/ ; https://powerflexfence.com/pages/electric-fence-charger-sizing-guide
- Marking and print: https://craftquantities.com/calculators/auto-utility/line-striping-paint-calculator/ ; https://mutcdsearch.com/tools/hub/striping/ ; https://surfacemeasure.io/parking-lot-line-painting ; https://iroraartisan.com/craft-calculators/ink-coverage ; https://bentoutils.com/apps/screen-print-ink-calculator/ ; https://screenprintcalc.com/ink/ ; https://www.decotechgroup.com/resources/screen-printing-ink-calculator
- Embroidery: https://stitchtuner.com/tools/thread-usage-calculator/ ; https://stitchtoolbox.com/tools/stitch-count-price-calculator ; https://www.embrizo.com/tools/embroidery-density-calculator ; https://www.threadshifter.com/hoop-size-calculator ; https://hobby-corner.com/tools/embroidery-design-hoop-fit-calculator/ ; https://nrtechstudio.com/tools/embroidery-hoop-size-calculator/


## 2026-11-18 — Follow-on free hunt: specialty manufacturing, print-prepress and AV/audio tools

### Scope
- Screened powder-coating coverage, hose reel capacity, compressed-air receiver/leak tasks, welding gas consumption, print bleed/book spine/timecode/audio-video bitrate, and a small set of specialist production tools.
- Public web discovery only. No paid metrics or credit-consuming endpoints.

### Internal screening outcomes
| Candidate | Finding | Internal decision |
|---|---|---|
| Air compressor / receiver fill-time | Exact tools found at Calculator Academy, BuildMeter, PneumaForge, ToolNoza, The Tool Mill, NR Tech Studio, AirCompressorCalculator, IMX and MAXScanner. Multiple pages model FAD, pressure basis, temperature, demand/efficiency or inverse calculations. | REJECT — direct and increasingly feature-rich competition; industrial assumptions need careful handling. |
| Hose reel / drum capacity | Copely has a manufacturer calculator; Tool Croze's recent tool adds reel presets, packing factor, layer calculations, coupling clearance, target length and hose-type guidance. | REJECT — the strongest exact competitor already has the likely differentiators; no demand volume evidence. |
| Compressed-air leak cost | Kaeser, EngiTech, ToolNoza, Compressed Air Simulator, Airstahl, BIZOMAT and LeanSuite have direct calculators, with varying hole/flow, pressure, power, hours and cost models. | REJECT — established manufacturer and specialist tools, no clear unserved task. |
| Powder-coating coverage/usage | DAMEI, GarageCalcs, ToolFoundry, Coatech, MIT Powder Coatings and Prismatic provide direct tools. Coverage/transfer efficiency/reclaim/film thickness already well served, with some strong batch-cost and multi-part features. | REJECT — demand not demonstrated by first-party data and no meaningful gap against direct competitors. |
| Welding shielding-gas use/cylinder life | GemsMakers, WeldFabWorld, FormulaFactory, Tool Croze, Netray, Machinist Central and Utilities Bunker provide direct calculators covering flow, arc-on time, pre/post-flow, purge, cylinder capacity and cost. | REJECT — direct feature-rich coverage already exists. |
| Print bleed / trim / safe area | OpenWorkstand, MoneyDeck, ReadyForPrint, Solvory, Polotno, OneTask, Prepressa, CityPrint and others provide full bleed, trim, safe-area and pixel calculations. | REJECT — crowded simple arithmetic intent. |
| Book spine width | Nueel, Trimbe, BookSpineWidth, Tellurin, OpenWorkstand, PrintLayoutToolkit, Kolt Printing, Fablemora and others provide printer-specific paper/binding options and cover spread outputs. | REJECT — many direct pages and printer-specific correctness burden. |
| Video bitrate / timecode / audio file size / BPM-ms | Multiple dedicated tools found across Minitool, Playcut, ProMedia, Timecode Pro, UtilsWorld, Paritian, Kristools, BPmtoms and TappingBPM. | REJECT — exact and adjacent intents already have dedicated tools; no clear competitive opening. |

### Decision
- **No additional PASS candidate from this round.** Do not misrepresent SERP discovery as search demand, or an isolated ranking tool as a weak competitor. The only PASS/OBSERVE signal remains the previously logged existing-page query, “conductor sizing calculator” (3 US impressions, average position 8.7); it is not permission for a new URL or another edit.
- No tool/page, code, URL, tool catalogue, category/homepage link, sitemap entry, preview, merge, deployment, production file or DNS setting was created or changed.
- Continue applying the user's PASS-only reporting preference. Detailed rejected leads remain internal in this log to reduce duplicate work and must not be shown in routine user-facing reports.


## 2026-11-18 — Global-first keyword research scope correction

### User direction
- User explicitly corrected the previous US-only focus: research must be **worldwide/global**, not US-dependent.
- Scan all countries and relevant languages; include UK, Canada, Australia, Europe, South Asia, Southeast Asia, Middle East, Africa and Latin America. Do not exclude Pakistan or any other country from global opportunity discovery.
- US is one market among many. A candidate may pass based on a credible regional opportunity even when global aggregate demand is modest.
- User-facing reporting must show **PASS candidates only**; keep routine rejected screening notes in the internal log.
- Continue using free-only research and approval-first implementation process.

### First global Search Console baseline
- Connected property: `sc-domain:zemtools.com`; Google Web Search; date window **2026-08-14 to 2026-11-14**.
- All-country query + page report returned 381 visible query/page rows; there was no country filter.
- Query examples across worldwide searches:
  - `fence material calculator`: 16 impressions, average position 6.8 globally.
  - `wood fence material calculator`: 11 impressions, average position 4.6 globally.
  - `significant figures calculator`: 9 impressions, average position 8.0 globally.
  - `remove duplicate lines online`: 12 impressions, average position 9.6 globally.
  - `time calculator`: 61 impressions, average position 35.2 globally.
- Country dimension showed distribution beyond the US: examples included UK (15 impressions for `fence material calculator`, avg position 7.2), Canada; Philippines, Bahrain, Egypt, Spain, Malta and Saudi Arabia for significant-figure variants; India, Italy and Vietnam for duplicate-line variants; Brazil, Netherlands, Poland, Iraq, Turkey, Indonesia and Japan for time-related variants; Hungary and Colombia for wire-related variants.
- These are early first-party visibility signals on **existing pages**, not proof of stable rankings, large search volumes, or approval to create near-duplicate pages. Continue protecting recent-work/observation register.

### Automation scope update
- Existing **Daily ZemTools Keyword Hunt** automation was updated in place; task ID remains `6aad9e66cfbc8191bc803549dddcb6f6`.
- Existing schedule retained (custom 5-hour cadence; Asia/Karachi timezone).
- New prompt requires worldwide GSC first, country/language breakdowns, regional opportunities, and awareness of non-Google search engines in markets where relevant. It also explicitly says not to exclude Pakistan or any geography from global research.
- Free-only research, PASS-only user-facing reports, no-build/no-production-change and explicit approval gates remain intact.

### Decision
- Global scope is now the governing rule for future research. No new tool candidate is approved by this baseline alone; existing-page visibility is observation-only.
- No website code, live URL, tool catalogue, sitemap, category/navigation, deployment or DNS was changed. This is a documentation-only note on the existing draft PR branch.


## 2026-11-18 — Global-first follow-on hunt: packaging, textile production and construction workflows

### Scope
- Screened stretch-wrap usage, pallet film/cost, pipe insulation, chargeable freight weight, textile yarn/fabric production, fabric GSM and garment consumption, tile adhesive coverage, plastering, pressure-tank sizing, and gutter/irrigation tasks.
- Public web search and all-country Search Console only. No paid keyword/SERP metrics or subscriptions.

### Positive global first-party visibility signals (existing URLs only)
- Search Console property: `sc-domain:zemtools.com`; date window **2026-08-14 to 2026-11-14**; Google Web; all countries.
- `fence material calculator` → existing `/fence-calculator/`: **16 impressions, avg position 6.8** globally. Country split: UK 15 impressions at 7.2; Canada 1 at 1.
- `wood fence material calculator` → same existing fence page: **11 impressions, avg position 4.6** globally. Country split: US 8 at 5.5; Canada 2 at 3; UK 1 at 1.
- `fence lumber calculator` → same page: Canada 1 impression at position 3.
- `duplicate line remover online` → existing `/duplicate-line-remover/`: **12 impressions, avg position 9.6** globally; observed markets include Bangladesh, India, Italy, USA and Vietnam.
- `significant figures calculator` → existing `/calculator.html`: **9 impressions, avg position 8.0** globally, with observed impressions across Bahrain, Egypt, Spain, Malta, Philippines, Saudi Arabia and USA.
- These are useful international visibility signals, but query counts are small and do not prove stable rankings, scaled volume or clicks. They are not approvals for duplicate localized URLs or another edit to recently changed pages.
- Existing fence and duplicate-line tool work is protected by the anti-repetition/observation register; continue monitoring rather than re-optimizing immediately.

### New-tool screening (internal outcomes)
- **Stretch wrap usage / film-per-pallet:** direct calculators already cover geometry, overlap, prestretch, roll length, film mass and sometimes cost/calibration (ToolFoundry, The Boxes Canada, Supply Tie, MAXScanner, Countfolk, Nalyquo and MFG Calcs). No defensible gap.
- **Yarn count / textile production:** multiple direct yarn converters and fabric consumption/GSM calculators found (TextileNotes, GlobalCalcs, TextileSuite, Scientific Converters, Sohoz Tools, Forecut, Tekstil Rehberi, Weaverine, Calculator Academy, EngicalcHub, ScanERP and others). No defensible gap.
- **Tile adhesive, plastering and pressure tank:** manufacturer and specialist calculators already serve these tasks, often with detailed product/specification or engineering inputs. No defensible gap and/or avoidable technical risk.
- **Freight chargeable/DIM weight:** existing international and carrier comparison calculators already cover metric/imperial units and multiple carrier divisor presets. No defensible gap.
- **No new candidate passed** the demand, inspectable weak-page, two-differentiator, distinctness and technical-risk gates in this pass.

### Decision
- User's global-first instruction is retained; the previously US-focused schedule now instructs worldwide GSC first, all-country research, country/language splits, and relevant non-Google market awareness.
- Keep user-facing output PASS-only. Existing-page global signals may be shown as **PASS / OBSERVE** but must not be described as new-tool approvals.
- No page, code, URL, catalogue entry, sitemap, navigation link, preview, merge, production deployment or DNS setting was changed. Documentation-only update on existing draft PR branch.


## 2026-11-18 — Global follow-on hunt: agriculture, industrial fabrication, Unicode, locale CSV and regional land units

### Scope
- Rescreened global farming/irrigation workflows (sprayer calibration, spreader calibration, silage clamp/face, grain moisture shrink, irrigation catch-can uniformity and first-flush rainwater diverter sizing); industrial fabrication (press brake tonnage, sheet-metal bend allowance, heat exchanger LMTD); developer/text (invisible Unicode, homoglyphs, Excel formula separators, CSV locale/delimiter conversion); and regional land units (Nepal Ropani-Aana-Paisa-Daam / Bigha-Kattha-Dhur, Bangladesh Decimal-Katha-Bigha).
- Research was global discovery, not US-only. Search result discovery is not treated as a verified fixed-country SERP rank or direct search-volume metric.

### Screening outcomes (internal)
- Sprayer/spreader calibration: many exact-purpose free tools already provide metric/imperial, measured nozzle/tray flow, speed, spacing/swath, target rate and tank/field calculations; some cite extension sources. No defensible gap.
- Irrigation catch-can uniformity: multiple dedicated tools calculate precipitation rate, CU, DU and run-time adjustment, including irrigation-design and extension sources. No defensible gap.
- First-flush diverter sizing: more than one exact calculator exists across global markets; public rainwater-harvesting guidance from several countries gives formulae and region-specific depth/rate rules. Existing tools already convert volume to pipe length. No defensible gap without a verified weak result and credible demand signal.
- Grain moisture shrink: several direct tools now include water-only shrink, elevator/commercial factors, crop presets, bushel/metric units and tables. No defensible gap.
- Silage clamp/pile: exact competitors provide geometry, density, dry matter, feed-out days/removal rate and regional crop presets; university/extension spreadsheets and guidance also exist. No defensible gap.
- Press-brake, bend allowance and LMTD: multiple industrial tools provide the core equations, units, worked examples and safety/engineering caveats. No defensible gap.
- Invisible Unicode / homoglyph detection: many direct pages already cover zero-width, bidi, unusual whitespace, confusable mapping, mixed scripts and Unicode security; some implement current standards and local privacy. No defensible gap.
- Excel formula separator and CSV delimiter/decimal-locale conversion: direct pages now cover quote-safe formula argument conversion, locale separators, auto-detected CSV delimiters, quoting, BOM and line endings. Regional pain is real, but current direct coverage is sufficient; no meaningful weakness established.
- Nepal/Bangladesh land area conversion: several direct local tools already support Ropani-Aana-Paisa-Daam, Bigha-Kattha-Dhur, Decimal/Katha/Bigha and metric/imperial outputs with local references; some also accept length × width. Official/local-unit variations and transaction accuracy mean a generic clone would be risky and not differentiated.
- **No new-tool candidate passed all gates in this round.** No fabricated volume/KD/CPC or claimed fixed Google position.

### Positive existing-page signal carried forward (not a new build)
- Existing global visibility remains as previously logged: Fence Material Calculator / Wood Fence Material Calculator in UK, Canada and USA; Duplicate Line Remover in Bangladesh, India, Italy, USA and Vietnam; Significant Figures Calculator in multiple countries. These are observation signals only and do not authorize new pages or another recent-page optimization.

### Public sources checked
- Sprayer: https://nextritech.com/calculators/agriculture/sprayer-calibration-calculator/ ; https://agromachhub.com/sprayer-calibration-calculator/ ; https://tools.tnaado.ca/calculators/crop-farming/sprayer-calibration-gpa-calculator/ ; https://kristools.com/calculator/sprayer-calibration-calculator
- Irrigation/first flush: https://irrigationcalculators.com/calculators/sprinklers/distribution-uniformity-calculator ; https://www.risprilabs.com/tools/first-flush-diverter-calculator ; https://watersystemsbench.com/tools/first-flush-diverter-sizing-calculator/ ; https://www.studiomatrx.org/utilities/first-flush-calculator
- Silage: https://www.toolfoundry.app/agriculture/silage-clamp-volume-calculator ; https://toolcroze.com/silage-clamp-calculator/ ; https://calculatorlib.com/silage-pile-volume-calculator ; https://farmergrows.com/silage-density-calculator/
- Fabrication: https://ruthensystems.com/tools/press-brake-tonnage-calculator ; https://www.noramark.com/resources/press-brake-tonnage-calculator/ ; https://engitech.in/heat-exchanger-lmtd-calculator/
- Unicode/security: https://www.unicodenow.com/invisible-character-remover/ ; https://zeroserver.tools/zero-width-char-detector/ ; https://tools.scholartool.net/invisible-character-tool/ ; https://tools.tnaado.ca/dev/unicode-confusable-detector/ ; https://utf8.ai/
- Excel/CSV locale: https://www.exceltutorial.net/formula-separator-converter/ ; https://www.nelstack.com/data-tools/csv-delimiter-converter ; https://csvundo.com/convert-csv-tsv ; https://toea.com/number-format-converter
- Regional land conversion: https://www.engineeringnepal.com.np/p/jagga-napi.html ; https://neplaws.com/tools/land/land-unit-converter/ ; https://app.gharnaksa.com/tools/land-area-converter ; https://gonona.bd/calculators/land/ ; https://www.getbangla.com/en/land-calculator/


## 2026-11-18 — Global opportunity PASS: Tea Outturn Calculator

### Decision
- **PASS for preview-planning consideration only** — not build approval, not a ranking guarantee.
- Candidate is distinct from the current sitemap/tool catalogue: no tea, tea-factory, green-leaf or made-tea calculator exists in the current `main` sitemap.
- This candidate is advanced under the revised competition-tolerant model: a real industry workflow, credible regional need, a sparse standalone-calculator SERP, distinct user value, simple independently verifiable formulas, and low safety risk. Exact search volume / KD was not obtained; do not invent it.

### Primary keyword and supporting cluster
- Primary: `tea outturn calculator`
- Supporting: `made tea outturn calculator`, `green leaf to made tea calculator`, `tea conversion ratio calculator`, `made tea yield calculator`, `net outturn calculator`, `green leaf conversion calculator`.
- Candidate markets: **Kenya, India (including Tripura and Assam), Sri Lanka**, with other tea-producing countries added only where regional reference data can be sourced. Global English query cluster; local-language expansion is a later research step, not assumed demand.

### Demand / user-problem evidence
- Kenya Tea Board's green-leaf quality guideline says conversion outturn varies with weather and reports a **20–24%** range across wet/dry seasons. Its tea cultivation manual gives **22.5% / 4.5 kg green leaf per 1 kg made tea** as an average reference, not a universal rate.
- Tea Board of India's price-sharing study reports **20.47% outturn in Tripura**, requiring over 4.5 kg green leaf for 1 kg made tea, and identifies outturn as a crucial component of the price-sharing formula.
- Sri Lanka Tea Board's annual report says factories use a **4.65:1** green-leaf-to-made-tea conversion ratio for deriving quantities.
- KTDA's public FAQ explains that about **4.3 kg green leaf** is converted into 1 kg made tea and that the conversion varies with weather; the comparison matters because farmers are paid for green leaf while auction prices are for made tea.
- These government/industry sources validate a real recurring operational and pricing task across three markets. They do **not** establish monthly search volume.

### Competitor / SERP review
- Searches for the exact and supporting keyword cluster did not surface a clear, standalone, free, one-screen tea outturn calculator. Fixed Google/local rank positions were not verifiable, so no specific page is claimed to be a confirmed weak top-10 ranking.
- **Green Lanka Factory App** (https://greenlankatea.com/) is a factory-management dashboard. It collects daily production/stock/firewood records and calculates net outturn (made tea ÷ green leaf) and gross outturn (fired tea ÷ green leaf). It is much broader than an instant public calculator.
- **FactoraERP Tea Factory** (https://iot.factoraerp.com/industries/manufacturing/tea) embeds outturn in a proposed factory shift/energy-management workflow; its own page says the pilot is proposed and reports no measured savings.
- **Sri Lanka Green Leaf Price Calculator** (https://techdestinationsrilanka.lk/source/ceylon-tea/green-leaf-price-calculator/) uses an outturn factor within a local leaf-price formula; it is a price-sharing calculator, not a standalone actual/reverse outturn calculator.
- The evidence indicates an underserved simple calculator intent, not an absence of all related software or industry calculations.

### Two-plus defensible ZemTools advantages
1. **Standalone dual-direction calculator:** enter actual green leaf and made tea weights to calculate the measured outturn and leaf-to-made-tea ratio; or enter a target made-tea output and the user's own target outturn to calculate the green leaf required.
2. **Separate net and gross outputs:** optionally include fired tea and refuse so the tool reports gross outturn (fired tea / green leaf) separately from net outturn (made tea / green leaf), avoiding confusion between different factory measures.
3. **Source-aware regional reference panel:** display sourced Kenya, India and Sri Lanka examples as contextual, editable references. Never force one global default: outturn varies by factory, location, season and leaf moisture.
4. **Quick, private, low-friction experience:** no factory account, ERP setup or data upload required for a one-off calculation; copy/print results and optionally compare a small set of batches.

### Formula / technical boundaries
- Net outturn (%) = made tea weight ÷ green leaf weight × 100.
- Gross outturn (%) = fired tea weight ÷ green leaf weight × 100.
- Green leaf required = target made tea weight ÷ (user-entered net outturn ÷ 100).
- Green-leaf-to-made-tea ratio = green leaf weight ÷ made tea weight.
- Inputs must be positive and units consistent; prevent division by zero and reject made/fired weights that exceed input green leaf.
- Do not recommend factory performance or impose universal benchmarks. All regional reference values must display source, market, context/date and an editable/user-data disclaimer. Do not calculate a farmer payment, tea auction price, tax or regulatory settlement in this first version.

### GSC and demand confidence
- Connected all-country GSC query+page+country filters for `tea` and `outturn`, covering **2025-07-18 to 2026-11-15**, returned **zero rows** for the existing ZemTools property. This is expected for an unbuilt topic and is not proof of zero market demand.
- No reliable public monthly search-volume, KD or CPC estimate was obtained. Treat volume as **unknown / likely niche**; do not fabricate metrics.
- Ranking opportunity is **promising but unverified**: query discovery shows related software and pricing pages rather than a clear standalone calculator, but fixed Google rank positions cannot be asserted.

### Suggested implementation scope after approval
- New route: `/tea-outturn-calculator/`.
- Suggested existing category: Math & Science (no new category proposed).
- First version: actual-outturn mode, target-output reverse mode, net/gross distinction, metric units, transparent formulas and the three sourced regional context cards. Optional CSV comparison can be a second phase only if QA scope remains controlled.
- Build only after the user explicitly approves this specific candidate. Then create a detailed formula/UX brief, branch + preview, regression tests and review. No production work before review/approval.

### Status
- **PASS — candidate may proceed to detailed build brief when the user approves.**
- No page, code, URL, sitemap, category link, tool card, preview, merge, deployment or DNS was created/changed in this research round. Documentation-only update on the existing draft PR branch.

### Public sources checked
- Kenya Tea Board, green leaf quality / 20–24% seasonal outturn: https://www.teaboard.or.ke/images/downloads/Greenleaf-Quality-Requirements-for-the-Kenya-Industry.pdf
- Kenya Tea Board, cultivation manual / 22.5% average outturn: https://teaboard.or.ke/images/downloads/manuals-handbooks/tea-cultivation-manual-for-good-agricultural-practices.pdf
- Tea Board of India, price-sharing formula study / Tripura 20.47%: https://www.indiatea.org/uploads/circular/1712577416.pdf
- Sri Lanka Tea Board, Annual Report 2022 / 4.65:1 conversion: https://srilankateaboard.lk/wp-content/uploads/2024/01/Annual-Report-2022.pdf
- KTDA, green leaf to made tea conversion and payment context: https://ktdateas.com/faqs/
- Competitor / adjacent tools: https://greenlankatea.com/ ; https://iot.factoraerp.com/industries/manufacturing/tea ; https://techdestinationsrilanka.lk/source/ceylon-tea/green-leaf-price-calculator/


## 2026-11-18 — Tea Outturn keyword volume feasibility check

### Request
- User asked for a rough idea of search volume for the proposed Tea Outturn Calculator before deciding on a build.

### Findings
- Public web searches for exact and close variants (`tea outturn calculator`, `made tea outturn calculator`, `green leaf to made tea calculator`, `tea processing outturn calculator`) did **not** return a credible, attributable monthly search-volume figure from a free public source.
- All-country ZemTools GSC query filters for `tea` and `outturn` across 2025-07-18 to 2026-11-15 returned zero rows; this only says ZemTools has no recorded visibility for an unbuilt topic, not that the global market has zero demand.
- The exact calculator phrase appears to be highly specialized and has no obvious standalone calculator SERP. This supports a **low-volume / niche-intent hypothesis**, not a numeric measured volume.
- Industry scale confirms the underlying sector is substantial, but it must not be confused with search volume: WITS/World Bank Comtrade data shows Kenya exported 652,798,000 kg of tea in 2025, including 235,137,000 kg to Pakistan, 56,395,700 kg to the UK and 90,701,400 kg to Egypt. Commodity Origins' 2024 trade summary lists Kenya, China, India and Sri Lanka among the largest global tea exporters. These figures support an addressable professional audience, not monthly keyword searches.
- Related terminology and user problem are documented by official and technical sources: Kenya Tea Board manual (average 22.5% outturn / 4.5 kg green leaf per kg made tea), Tea Research Institute of Sri Lanka technical paper on net outturn variability, and TeaHQ explanation of green leaf vs made tea measurement. These validate the task, not keyword volume.

### Planning estimate (explicitly unverified)
- Exact head phrase `tea outturn calculator`: likely **0–10 searches/month globally** as a working hypothesis.
- Close calculator-intent cluster (`made tea outturn calculator`, `green leaf to made tea calculator`, `tea conversion ratio calculator`, `made tea yield calculator`): likely **10–50 searches/month globally** as a working hypothesis.
- Confidence: **low**. These ranges are not supplied by Google Keyword Planner, Search Console, or a measured SEO database. They are not to be presented as factual volume or used as a sole build justification.
- Practical implication: likely a very small specialist keyword opportunity; potential value would come from highly qualified factory/producer users, low competition for a narrow calculator intent, and adjacent long-tail discovery—not traffic scale. If the user's minimum target requires hundreds/thousands of monthly searches, this is not yet a suitable candidate.

### Decision
- Keep Tea Outturn as **PASS for product/task distinctness and niche intent; volume evidence = weak / unverified**. Do not promote it as a proven traffic opportunity.
- Recommend no build decision until user accepts the niche/low-volume profile or further free demand validation is obtained from local tea-industry discussions, query autocomplete and any free keyword planner access.
- No code, URL, sitemap, category, tool card, preview or production change was made.

### Public sources
- WITS / World Bank Comtrade, Kenya tea exports 2025: https://wits.worldbank.org/trade/comtrade/en/country/KEN/year/2025/tradeflow/Exports/partner/ALL/product/0902
- Commodity Origins, global tea exporter distribution 2024: https://commodityorigins.com/commodities/tea/
- Kenya Tea Board manual: https://teaboard.or.ke/images/downloads/manuals-handbooks/tea-cultivation-manual-for-good-agricultural-practices.pdf
- Sri Lanka Tea Research Institute technical paper: https://dl.nsf.gov.lk/server/api/core/bitstreams/c8413e7e-337e-408d-839e-6ce5c0073cf0/content
- TeaHQ green leaf vs made tea explainer: https://teahq.app/guides/green-leaf-and-made-tea


## 2026-11-18 — User-approved Tea Outturn SEO experiment (build + preview)

### Decision and learning objective
- User explicitly approved building Tea Outturn despite the very small, unverified demand estimate, because the page can serve as a controlled test of ZemTools' technical implementation, functionality, internal discovery and ability to earn Google visibility for a specialist query.
- This is a **single-page experiment**, not a claim that ranking for one low-volume phrase proves every part of the site's SEO or that future pages will rank automatically.
- Keep the experiment global. The user did not restrict the target market to the US.

### Implementation
- Feature branch: \`experiment/tea-outturn-calculator-2026-11-18\`.
- Draft PR: https://github.com/saqibali49005-ship-it/utility-platform/pull/113
- New route: \`/tea-outturn-calculator/\`.
- Existing category: Math & Science.
- Added the tool to the central catalogue (therefore homepage / All Tools search and cards), Math & Science card and ItemList, sitemap, engine manifest and Foundation / browser test coverage.
- Calculator has two modes:
  1. Actual batch: green leaf weight + made tea weight, optional fired tea weight -> net outturn, optional gross outturn and green-leaf-to-made-tea ratio.
  2. Production planning: target made tea + user-entered expected outturn -> required green leaf.
- Supports kg, metric tonnes and lb; performs browser-side calculations without sending entered weights to a server.
- Explicitly excludes farmer payments, statutory price sharing, taxes, quality grades and regulatory settlement.
- No universal default is imposed. Page explains that outturn varies by season, leaf and factory practice, and asks users to use their own batch figures or expected rate.
- Formula unit tests cover calculation, ratio, unit conversion, invalid/impossible weights, planning boundaries and optional fired-tea behavior.
- Browser tests cover metadata/schema, visible FAQ alignment, outputs, errors, reset, catalogue/category/sitemap discovery, shared search, responsive widths and uncaught page errors.

### QA / release state
- The first Foundation runs caught a category FAQ assertion mismatch (test expectation / collapsed accordion text); the assertion was corrected to read the visible FAQ answer directly. Earlier engine unit checks and the catalogue/engine-manifest foundation checks passed.
- A later preview run verified the Tea Outturn route returned successfully in the isolated Cloudflare Worker preview. Final full Foundation + preview browser + Tea-specific Lighthouse mobile/desktop checks are still pending on the latest branch revision; do not mark them passed until their workflow results are green.
- The draft PR is unmerged. The production deploy job is configured to run only for an approved main-branch push or an explicitly confirmed production workflow dispatch; PR deploy job is skipped.
- **No production page, main branch, live sitemap, DNS or live catalogue has been changed.** The route is only in the experiment branch/preview.
- Production merge and release remain subject to a separate explicit user approval after preview, regression and Lighthouse review.

### Experiment measurement plan after eventual release
- Record the publish date and baseline all-country GSC data.
- Review at 2, 4 and 8 weeks: indexing state, impressions, queries, average position, clicks, CTR, target-country mix and the page's own tool-use events where analytics is available.
- Separate page-level technical/SEO signals from the business outcome (qualified visits and successful calculations). Very low search volume means the result may be informative about implementation quality but not statistically conclusive about overall site SEO.
- Do not claim a ranking guarantee or use the rough 0–10 / 10–50 monthly ranges as measured search volumes.


## 2026-11-18 — Tea Outturn preview verification follow-up

- Continue the user-approved build-and-preview experiment recorded above. Scope remains one standalone calculator page, isolated preview validation and user review only. **No production merge or deployment is approved.**
- Implementation PR: [#113 — Tea Outturn Calculator](https://github.com/saqibali49005-ship-it/utility-platform/pull/113). Feature branch: `experiment/tea-outturn-calculator-2026-11-18`.
- The earlier CI failures were traced to stale fixed tool-directory counts in existing browser tests, not to the Tea Outturn formulas. The Spreader, Mulch, Raised Bed and Tea directory checks now compare schema `numberOfItems` with the actual item list and assert required URLs by membership rather than fixed positions/counts. The obsolete “23 tools” test-output label was also removed.
- Removed the unrelated Significant Figures recommendation and its unused related-tools stylesheet from the Tea page. The page is linked through the All Tools directory, Math & Science category, homepage search and sitemap.
- Renamed the planning action to **“Calculate green leaf required”** so the existing shared GA4 `tool_calculate` click-attempt signal recognises both the actual-batch and planning modes. This is an attempt signal, not proof of a successful calculation.
- GA4 success-event dependency: [PR #106 — GA4 successful tool-action events](https://github.com/saqibali49005-ship-it/utility-platform/pull/106) remains open and unmerged. Do not report `tool_action_success` as live for Tea Outturn until that change is merged, deployed and verified. No user-entered weights, text or calculation values should be sent to analytics.
- Verified preview/CI revision `f94cba5e06f71ca7d0c67331c08d1bd41e78dd4f`: Foundation Check #1250 passed; Cloudflare Preview #476 passed; Tea Outturn browser regression **10 passed, 0 failed**. The same preview run passed route response checks and the Spreader, Mulch and Raised Bed browser suites.
- Tea Outturn Lighthouse results at that revision:
  - Mobile: Performance 99, Accessibility 96, Best Practices 100, SEO 100; LCP 1.1 s, CLS 0, TBT 130 ms.
  - Desktop: Performance 100, Accessibility 96, Best Practices 100, SEO 100; LCP 0.3 s, CLS 0, TBT 0 ms.
  - Thresholds passed (mobile performance >=80; desktop performance >=90; other categories >=95).
- Current review preview: [Cloudflare Pages preview](https://22a7bf08.zemtools-review.pages.dev/tea-outturn-calculator/) and [isolated Workers preview](https://pr-113-utility-platform.saqibali49005.workers.dev/tea-outturn-calculator/).
- Latest branch head at the time of this note is `dc2d1bcf7872feb3e642d4000da6bb4e0b3675e4`; the only change after the verified `f94cba5` revision is a wording-only test-label cleanup. Foundation Check #1251 and Cloudflare Preview #477 are still running for that exact head; do not mark this final revision complete until both finish successfully.
- **Release gate:** PR #113 remains draft/open and unmerged; the workflow’s production deploy job was skipped. Review the preview first, then obtain separate explicit approval before any merge or production deployment. Keep the Tea Outturn search-volume figures labelled as unverified estimates, not measured demand.


## 2026-11-18 — Final Tea Outturn revision verification

- Final feature-branch head: `dc2d1bcf7872feb3e642d4000da6bb4e0b3675e4`.
- [Foundation Check #1251](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44209956681): **success**. The full validation job completed with no failed steps.
- [Cloudflare Preview #477](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44209956607): **success**. Configuration validation, isolated preview build, all five route checks, browser regressions, Lighthouse gates and preview URL publication completed successfully. The production `deploy` job was skipped.
- Final Tea Outturn browser regression: **10 passed, 0 failed**. Spreader Calibration: 11 passed; Mulch Calculator: 12 passed; Raised Bed Soil Calculator: 14 passed.
- Final Tea Outturn Lighthouse results at `dc2d1bc`:
  - Mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 100; LCP 1.0 s, CLS 0, TBT 30 ms, FCP 1.0 s.
  - Desktop: Performance 100, Accessibility 96, Best Practices 100, SEO 100; LCP 0.3 s, CLS 0, TBT 0 ms, FCP 0.3 s.
  - All configured thresholds passed.
- Final review preview: [Tea Outturn Calculator — Cloudflare Pages](https://1b6a7557.zemtools-review.pages.dev/tea-outturn-calculator/) (branch preview: [experiment branch](https://experiment-tea-outturn-calcu.zemtools-review.pages.dev/tea-outturn-calculator/)); isolated Worker preview: [PR #113 staging](https://pr-113-utility-platform.saqibali49005.workers.dev/tea-outturn-calculator/).
- PR [#113](https://github.com/saqibali49005-ship-it/utility-platform/pull/113) remains **open/draft/unmerged**. The experiment is fully validated in preview, not released. Do not merge or deploy until the user reviews this preview and gives separate explicit release approval.
- Analytics interpretation remains unchanged: `tool_calculate` is a click-attempt signal. Successful-result `tool_action_success` tracking is still dependent on PR [#106](https://github.com/saqibali49005-ship-it/utility-platform/pull/106), which remains open/unmerged.

## 2026-11-18 — Tea Outturn formula/source audit follow-up

- Independently checked the implemented gross/net outturn definitions against the Tea Research Institute of Sri Lanka paper, *Nett Out-turn of Made Tea to Green Leaf* (S.L.J. Tea Sci. 68(1), 48–56, 2003).
- The paper defines gross outturn as fired tea weight ÷ green leaf weight × 100, and net outturn as graded tea weight ÷ green leaf weight × 100. The Tea Outturn engine and UI use these definitions.
- The paper also records meaningful seasonal / leaf-moisture variation in realised net outturn; this supports keeping the planning mode user-entered and avoiding one universal preset.
- Added the primary research paper to the Tea Outturn page's source list in feature-branch commit `9c8046eb7ea5103f665ac055888a139631509678` (PR #113). This is a citation/documentation change only; calculator logic and inputs were not changed.
- Revalidation for commit `9c8046e` is queued in Cloudflare workflow run #480 at the time of this note. Do not mark that revision passed until its Foundation/preview checks finish successfully.
- PR #113 remains draft/open/unmerged. No production branch, deployment, live sitemap, DNS or production setting has been changed. Preserve the explicit user-approval gate before merge or production deployment.

## 2026-11-18 — Tea Outturn source-audit revision: final CI and preview verification

- Feature branch revision: `9c8046eb7ea5103f665ac055888a139631509678` (TRI source link only; calculation code unchanged).
- Foundation Check #1254, run [44212587296](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44212587296): **success, 50/50 steps, zero failed steps**.
- Cloudflare Preview #480, run [44212587365](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44212587365): **success on retry attempt 2**. First attempt failed before app tests because Cloudflare API returned authentication error 10001; retry successfully created the isolated preview. This was an infrastructure/auth transient, not a code/test failure.
- All five preview route smoke checks passed: Duplicate Line Remover, Spreader Calibration, Mulch, Raised Bed Soil and Tea Outturn.
- Tea Outturn browser regression: **10 passed, 0 failed**. Existing preview suites also passed: Time Calculator 14/14, Spreader 11/11, Mulch 12/12 and Raised Bed Soil 14/14.
- Tea Outturn Lighthouse on commit `9c8046e`:
  - Mobile: Performance 100, Accessibility 96, Best Practices 100, SEO 100; LCP 0.9 s, CLS 0, TBT 30 ms, FCP 0.9 s.
  - Desktop: Performance 100, Accessibility 96, Best Practices 100, SEO 100; LCP 0.3 s, CLS 0, TBT 0 ms, FCP 0.3 s.
  - All configured thresholds passed (mobile Performance >=80; desktop Performance >=90; all other categories >=95).
- Final isolated preview: https://pr-113-utility-platform.saqibali49005.workers.dev/tea-outturn-calculator/
- The preview workflow's production `deploy` job was **skipped**. PR #113 remains open/draft/unmerged. No production branch, live page, sitemap, DNS or production setting was changed. User review and separate explicit approval remain required before merge or deployment.
- Analytics dependency remains: PR #106 is still open/unmerged. Do not report `tool_action_success` as live until a separately approved release is deployed and verified.

## 2026-11-18 — Tea Outturn responsive alignment and Report a problem placement fix

- User reported mobile/desktop alignment issues and that the footer appeared before the `Report a problem` control.
- Feature branch: `experiment/tea-outturn-calculator-2026-11-18`; PR #113 remains draft/open/unmerged.
- Updated `master-ui.js`: for tool pages without a `.layout` wrapper, insert the Report a problem control immediately before the main footer rather than appending it after the footer. The control wrapper is width-constrained to 1120px and centered so its right edge follows the tool content edge.
- Updated `tea-outturn-calculator/index.html`: responsive main content now uses an 1180px outer container with 1120px desktop content width, 20px tablet gutters, and 16px mobile gutters. The footer's inner content area is adjusted to align with the calculator panels at desktop/tablet widths; on mobile it uses the same 16px gutters as the page content.
- Updated `tests/tea-outturn-calculator.browser.mjs`: at 390px, 768px and 1365px, assert no horizontal overflow; assert Report a problem appears after the content and before the footer; assert its left/right edges match the first calculator panel; assert the footer does not overlap it; assert footer inner content edges match the panel.
- Latest feature revision with the complete fix and regression assertions: `3246b98d0f96ad1f63bbf260d9a7c8ecb9450d4a`.
- Validation for that exact revision is in progress: Foundation Check #1259 (run [44214384062](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44214384062)) and Cloudflare Preview #485 (run [44214384323](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44214384323)). Do not mark the layout fix fully verified until the Tea browser regression and full preview/Foundation runs complete successfully.
- No production merge, deployment, DNS or production configuration change was made. Keep the separate explicit user-approval release gate for PR #113.

## 2026-11-18 — Tea Outturn alignment fix: final verification

- Final feature branch head: `c3bf34c3e67d15b069edcbd697bba3bd5ec6ee90`.
- Tea Outturn browser regression on the final revision: **10 passed, 0 failed**. The responsive alignment test explicitly asserts at 390px mobile, 768px tablet and 1365px desktop that:
  - no horizontal overflow occurs;
  - the Report a problem control is in the DOM before the footer;
  - the control's left/right edges align with the calculator panel;
  - footer begins after the control and does not overlap it;
  - footer inner content edges align with the calculator panel.
- Foundation Check #1261, run [44214889317](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44214889317): **success, 50/50 steps, zero failed steps**.
- Cloudflare Preview #487, run [44214888508](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44214888508): **success, 26/26 steps**. All five route checks, browser regressions and Lighthouse gates completed successfully. Production `deploy` job was skipped.
- Final Tea Outturn Lighthouse:
  - Mobile: Performance 100, Accessibility 96, Best Practices 100, SEO 100; LCP 1.0 s, CLS 0, TBT 30 ms, FCP 1.0 s.
  - Desktop: Performance 100, Accessibility 96, Best Practices 100, SEO 100; LCP 0.3 s, CLS 0, TBT 0 ms, FCP 0.3 s.
  - All configured thresholds passed.
- An immediately preceding Lighthouse run had a transient desktop Best Practices score of 77. The diagnostic rerun on the final revision returned 100/100 for both mobile and desktop Best Practices; no reproducible failing audit remained. The diagnostic output addition in `.github/workflows/cloudflare-production-deploy.yml` remains useful if a future run drops below threshold.
- Final isolated preview URL: https://pr-113-utility-platform.saqibali49005.workers.dev/tea-outturn-calculator/
- PR #113 remains **open/draft/unmerged**. No production deploy, merge, DNS or production setting change was made. User review and separate explicit approval are still required before release.

## 2026-11-18 — Tea Outturn Calculator approved production release

- User explicitly approved the production release in chat after reviewing the verified preview.
- PR #113 was marked ready and squash-merged into `main`: [PR #113](https://github.com/saqibali49005-ship-it/utility-platform/pull/113).
- Merge commit / current `main` HEAD at release verification: `fcf3fe07272d01bb1f216ebac9f57d8c9d9a3642`.
- Cloudflare Worker production deployment: run [44215965007](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44215965007) — **success**. Uploaded 1 asset, reused 74 already-uploaded assets, and deployed `utility-platform` Worker version `00f3bcfe-761d-4253-9eec-37e229736e3a`.
- Cloudflare Pages `zemtools-live` production build/deploy: run [44215964848](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44215964848) — **success**. Preview deployment for the main commit: https://a6bb02b1.zemtools-live.pages.dev .
- Live smoke-test run [44215965158](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44215965158) — **success**: apex HTTP to HTTPS, www to apex, legacy .html to clean URL with query preservation, canonical page HTTP 200, robots.txt HTTP 200, sitemap.xml HTTP 200.
- Cloudflare Workers Builds and all three Pages projects (`zemtools-live`, `zemtools-pages-test`, `zemtools-review`) report success for merge commit `fcf3fe0`.
- The production URL is https://zemtools.com/tea-outturn-calculator/ . The connected browsing/network tools could not directly fetch this hostname in this session, so the live route's exact HTTP body was not independently retrieved from this chat; deployment and existing live-site smoke tests are successful.
- Post-merge Foundation Check #1263 (run [44215965036](https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/44215965036)) is still running at the time of this log update. PR #113 preview/Foundation pre-merge checks were green (Preview 26/26; Foundation 50/50). Check #1263 again before declaring all post-merge checks complete.
- No DNS or production configuration was changed. This release used the existing deployment pipeline.

## 2026-11-18 — Global-first follow-on keyword hunt: packaging, hydroponics, aquaculture and flooring

### Scope and controls
- Re-read the current project log and live `main` sitemap before selecting topics. Protected existing tool intents and previous rejected themes were not reopened as build candidates.
- New discovery angles included corrugated-box compression strength, spray-foam board-foot estimation, hydroponic stock-solution dilution/injector sizing, aquaculture feed conversion, carpet roll/seam planning, draft-line balancing and related specialist workflows.
- Public search discovery only. No paid metrics, subscriptions, trials, paid crawlers or credit-consuming keyword/SERP research were used. Exact global monthly volume, KD and CPC remain **unknown**; SERP discovery order is not treated as a Google rank.
- No build, new URL, catalogue entry, category link, sitemap edit, preview, code change, merge, production deployment or DNS change was made.

### Candidate screens and decisions
| Candidate | Current direct-result evidence | Decision |
|---|---|---|
| Corrugated box compression strength / McKee BCT | Direct calculators surfaced from ToolFoundry, Indus Metrics, Teal Packaging, Package Calculator, Westpak, IVX Packaging, Packrift, Netray, PackMachHub and others. They already cover ECT/caliper/box geometry, safety factors, humidity/time derating, working stack load and sometimes reverse solving. ABB's corrugated-board guide and published research explain the McKee model and its limitations. | **REJECT.** The exact tool intent is now served by multiple current, feature-rich calculators; additionally, real packaging validation depends on actual board and laboratory testing. |
| Spray-foam board-foot / yield estimator | Spray Foam Engineers exposes surface areas, openings, depth, foam type, manufacturer yield and waste; Spray Foam Guides offers grouped surfaces and transparent geometric board-foot math. | **REJECT.** Direct specialist coverage exists; product-specific yields and installation conditions limit the case for a generic duplicate. |
| Hydroponic nutrient dilution / injector ratio | Hydroponicity's live dilution tool solves all four variables in C1V1=C2V2 and explains injector ratio conventions, including the 1:R versus 1:(R+1) issue and solubility cautions. | **REJECT.** The clearest user-problem/differentiation angle is already handled by a direct specialist tool; no demand or page-one weakness evidence established. |
| Aquaculture feed conversion ratio | ToolFoundry's FCR tool includes start/end biomass, mortality, feed, price and target conversion; ConductScience offers FCR/growth modes, while FishMatch publishes a reviewed methodology with mortality and cost calculations. | **REJECT.** Current specialist coverage already addresses the obvious extra workflows; species performance and farm targets require careful domain sourcing. |
| Carpet roll / seam layout planner | Results include FlooringsCalculator's side-by-side roll direction, seam/light and offcut plan; HomeEquityMath's roll-width/strip/pad estimator; CarpetCalc; UsefulVerse; NR Tech Studio; and other recent direct tools. | **REJECT.** Exact intent is already served by multiple focused calculators; no durable ZemTools advantage or verified weak page-one result found. |
| Draft beer line balancing | Current tools include brewing.tools, Kegerators.com, Brewers Math, Countfolk and Krausi; several cite the Brewers Association manual and compare line resistance, pressure, rise and hardware. | **REJECT.** Exact intent is well served by current specialist tools; not promoted as a ZemTools opportunity. |
| Greenhouse shade cloth percentage | GreenhouseSetup and Mulberry Greenhouses already provide crop/season/light or greenhouse-size guidance; newer area-only shade-cloth estimators also exist. | **REJECT.** Multiple direct results exist and prescriptive crop/light recommendations need careful local horticultural evidence. |

### Decision
- **ZERO new-tool PASS candidates from this round.** None met the combined standard of distinct user intent, credible demand evidence, a repeatable weak direct competitor in the target market, two durable user-serving advantages, manageable accuracy risk, and clear fit with ZemTools.
- Do not promote a niche phrase simply because public search shows few results. No search volume, KD, CPC, top-10 rank, or probability of ranking is claimed for the screened topics.
- Continue global-first, free-only research and PASS-only user-facing reporting. Keep the screened topics in this log to prevent accidental repetition.
- The existing documentation-only PR branch remains the only place for this log update; no feature branch or production state changed.

### Public results / references checked
- ABB corrugated-board guide, McKee equation: https://library.e.abb.com/public/44c38f0b37a64b1aa53c5e73e894b6f4/9AKK108472A8059_en_B_ABB%20L%26W%20Corrugated%20Board%20Guide_%20Properties%20%26%20testing%20instruments.pdf
- ToolFoundry BCT: https://www.toolfoundry.app/engineering/box-compression-strength-calculator
- Indus Metrics BCT: https://indusmetrics.com/en/box-compression-strength-mckee-calculator
- Teal Packaging BCT: https://tealpackaging.com/stats/corrugated-box-compression-calculator/
- Package Calculator BCT: https://packagecalculator.com/tools/box-compression-strength-calculator
- Spray Foam Engineers: https://sprayfoamengineers.com/pages/spray-foam-calculator
- Spray Foam Guides board-foot calculator: https://sprayfoamguides.com/tools/board-foot-calculator/
- Hydroponicity dilution/injector calculator: https://hydroponicity.com/calculators/dilution
- ToolFoundry aquaculture FCR: https://www.toolfoundry.app/agriculture/aquaculture-feed-conversion-calculator
- ConductScience FCR: https://conductscience.com/tools/feed-conversion-ratio-calculator
- FishMatch methodology: https://fishmatchgroup.com/calculators/methodology
- FlooringsCalculator carpet seam planner: https://flooringscalculator.com/carpet/carpet-seam-planner/
- HomeEquityMath carpet calculator: https://homeequitymath.com/carpet-calculator
- CarpetCalc: https://carpetcalc.app/carpet-roll-calculator/
- NR Tech Studio carpet calculator: https://nrtechstudio.com/tools/carpet-calculator/
- Brewers.tools keg line balancing: https://brewing.tools/keg-line-balancing-calculator
- GreenhouseSetup shade cloth calculator: https://greenhousesetup.com/calculators/shade-cloth-calculator/
- Mulberry Greenhouses shade cloth calculator: https://mulberrygreenhouses.com/pages/greenhouse-shade-cloth-calculator

## 2026-11-18 — Global follow-on keyword hunt: water treatment, cooling systems, drainage, machining and concrete layout

### Scope and controls
- Re-read the current main-branch sitemap and tool catalogue, plus the recent global-first research log. The candidate set was checked for overlap with existing ZemTools tools and previous screenings before judging search results.
- New research angles: water-filter cartridge replacement life, cooling-tower cycles/blowdown/water balance, gutter slope and downspout layout, countersink depth/geometry, and concrete control-joint spacing/layout.
- First-party GSC cross-check used `sc-domain:zemtools.com`, Web, **2026-08-15 to 2026-11-15**, excluding Pakistan. It returned 530 visible query/page/country rows. Most rows map to current tool intents; a single impression for `countersink calculator` at position 79 and `countersink angle calculator` at position 91 is not enough to establish demand or a build opportunity. The separate `stave calculator` appearance was one impression at position 61 on the tools directory, not evidence for a new calculator page.
- Public search discovery was free. No paid keyword metrics, credits, paid crawlers, subscriptions or trials were used. Exact monthly search volumes, KD and CPC for the new topics remain unknown. Search result inclusion is not treated as proof of a fixed Google top-10 ranking.
- No code, page, URL, catalog entry, category/homepage link, sitemap, preview, merge, production deployment or DNS setting was changed.

### Candidate screening and decisions
| Candidate | Current direct-result evidence | Decision |
|---|---|---|
| Water filter cartridge life / replacement calculator | Current exact tools include OwnerSpec (rated gallons vs maker month cap, multiple named product capacities and sources), ToolFoundry, Kami Calculator (used capacity, remaining gallons and days), and Calcup (household use, capacity, calendar limit, current age and annual replacement cost). | **REJECT.** Exact-intent direct tools already cover replacement timing and the obvious usage/remaining-life extensions. Product-specific certified capacity data would add ongoing maintenance without a proven SERP gap. |
| Cooling tower cycles of concentration / blowdown / makeup water | Direct tools now include Calculator Academy, Complete Water Solutions, DeepConverters, PlantAxiom, MAXScanner, SubcontractorHub, Spans Envirotech, Reuven, PlantCalcKit and Karnot. Coverage includes conductivity/TDS-based COC, evaporation, drift, blowdown, makeup, tower performance, annual water/sewer costs and target-cycle savings. | **REJECT.** The market is already served by specialist engineering calculators with broader water-balance and chemistry workflows. Accuracy depends on site water chemistry, tower design and treatment limits. |
| Gutter slope / downspout layout | Search results include dedicated Gutter Slope Calculator, CalcSlope, isCalculator, Avorqin, Calcumatix, RoofingsCalculator, GutterCalc, Gutter-Calculator and Everyday Toolbox. Some include reverse checks, multiple downspout layouts, hanger marks, metric/imperial conversion and run-off planning. | **REJECT.** Multiple exact-intent calculators already exist, and current competitors cover the likely differentiators. A standalone duplicate would not meet the pass bar. |
| Countersink depth / diameter / angle | Exact calculators surfaced from OnlyCalculators, MFGWorkbench, MachineCalcs, WebMachinist.Net, CNC Kalkulator, Bytetricks, Metrik MFG, Calculator Academy, Mathulate, Mathify, YunFanLabs, Olympus Machining and NR Tech Studio. Several already solve multiple variables, support metric/imperial, common 82°/90°/100°/120° standards, pilot-hole dimensions and truncated tool tips. GSC contains only one low-ranking `countersink calculator` impression and one `countersink angle calculator` impression in the reviewed period. | **REJECT.** Fresh exact-match competition is dense and the observed GSC evidence is negligible; no reproducible weak page-one result or defensible differentiated workflow remains. |
| Concrete control-joint spacing / saw-cut layout | Direct tools surfaced from Calculator Academy, VibeCalc, ConcreteSwift, Craft Quantities, AllConcreteCalculator, GeniesMag, Countfolk, The Tool Mill, MudHub, ConcreteCalculate, Zerdly and others. Several already include slab dimensions, panel layout, saw-cut lengths/depth, timing, sealant and cost. | **REJECT.** The exact task is currently crowded with detailed free tools. Joint spacing is project/specification dependent, increasing the risk of implying a design recommendation. |

### Decision
- **ZERO new-tool PASS candidates from this round.** None met the combined gates for distinct user intent, credible demand, repeatable weak direct competitor in a defined market, two durable ZemTools advantages, manageable correctness/maintenance risk and clear business fit.
- Do not reuse these topics as near-synonym pages or revisit them without material new evidence. A GSC impression from a query not matched to a dedicated URL is a discovery clue only, not permission to create a new page.
- Continue global-first, free-only keyword research and PASS-only user-facing reporting. If a future round produces no PASS, report that plainly rather than recommending a HOLD item as a build.
- This is a documentation-only update on the existing docs branch. PR #111 remains open/draft/unmerged; this log entry does not change production code or authorize a merge.

### Public results checked
- OwnerSpec water-filter life calculator: https://ownerspec.com/water/calculators/water-filter-cartridge-life-calculator/
- ToolFoundry water-filter life: https://www.toolfoundry.app/plumbing/water-filter-cartridge-life-calculator
- Kami Calculator water-filter life: https://kamicalculator.com/calculator/water-filter-life-calculator/
- Calcup water-filter replacement: https://calcup.ru/en/everyday/water-filter
- Cooling tower cycles: https://calculator.academy/cooling-tower-cycles-of-concentration-calculator/
- Complete Water Solutions cooling-tower blowdown: https://complete-water.com/cooling-tower-blowdown-calculator
- DeepConverters cooling-tower water balance: https://www.deepconverters.com/page/cooling-tower-evaporation-blowdown-makeup-water-calculator
- PlantAxiom cooling tower: https://plantaxiom.com/tools/cooling-tower/
- PlantCalcKit process tools: https://www.plantcalckit.com/tools/
- Gutter slope: https://www.gutterslopecalculator.com/ ; https://calcslope.com/en/gutter-slope-calculator/ ; https://iscalculator.com/en/calculator/gutter-slope-calculator ; https://avorqin.com/tools/gutter-slope-calculator/ ; https://calcumatix.com/construction/gutter-slope-calculator/ ; https://roofingscalculator.com/gutters/gutter-slope/ ; https://gutter-calculator.com/gutter-slope-calculator ; https://guttercalc.app/gutter-slope-calculator/
- Countersink: https://www.onlycalculators.com/other/countersink-depth-calculator/ ; https://mfgworkbench.com/countersink-calculator/ ; https://machinecalcs.com/countersink-depth-calculator ; https://webmachinist.net/countersinkscalculators.html ; https://app.cnckalkulator.de/en/tools/countersink ; https://bytetricks.com/en/calculators/countersink-depth ; https://www.calculator.academy/countersink-diameter-calculator/ ; https://www.olympusmachining.com/tools/chamfer-countersink-depth-calculator ; https://nrtechstudio.com/tools/countersink-depth/
- Concrete control joints: https://calculator.academy/concrete-control-joint-spacing-calculator/ ; https://vibecalc.app/concrete-control-joint-calculator/ ; https://concreteswift.com/concrete-control-joint-calculator/ ; https://craftquantities.com/calculators/materials-quantities/concrete-control-joint-spacing-calculator/ ; https://allconcretecalculator.com/calculators/advanced/concrete-expansion-joint-spacing-calculator ; https://countfolk.com/concrete-control-joint-layout-calculator/ ; https://mudhubapp.com/joint-layout-calculator ; https://concretecalculate.com/concrete-calculators/concrete-joint-calculator/

## 2026-11-18 — Global follow-on hunt: woodworking, crafts, photography, marine and industrial energy

### Scope and controls
- Re-read the live `main` sitemap/tool catalog and the prior global research log before selecting fresh angles. Existing tool intents and previous screened topics were excluded.
- New discovery areas screened: woodworking shop math and layouts; quilting/sewing yardage and pattern calculations; photography optics/exposure; boating and marine trip/propeller/anchoring calculations; compressed-air leak energy cost; rainwater harvesting yield and tank sizing.
- Public web discovery only; no paid keyword tools, credits, subscriptions, trials or paid crawlers. Exact monthly search volume, KD and CPC remain unknown. Search snippets establish competitor presence/features, not Google ranking or demand.
- No page, URL, catalog item, category link, sitemap edit, code, preview, merge, production deploy or DNS change was made.

### Candidate screening and decisions
| Candidate | Direct-result evidence | Decision |
|---|---|---|
| Woodworking cut list / sheet nesting / board-foot planning | CutMath, The Builder Calc, WoodworkCalculator, UC2, WoodshopMath, KerfCalc, EasyWoodCalc, WoodCalcPro and others already provide cut optimization, printable diagrams, species/reference data, board feet, stairs, decks, plywood nesting and layout plans. | **REJECT.** Exact intent is already densely served by feature-rich specialist suites; no specific narrow query with a verified weak top-10 result was established. |
| Quilting / sewing fabric yardage and layout | QuiltCalcs, QuiltMath, SewingTip, SewCalcs, openWorkstand, CraftMathCalc, TheFabricMath, Bobbin & Form, Quilter's Paradise and others cover backing, binding, yardage, seams, shrinkage, pattern matching, quilt block layouts and embroidery. | **REJECT.** Strong dedicated niche sites and broad tool coverage; no durable gap shown. |
| Photography depth-of-field / hyperfocal / exposure / flash | CameraDecision, ShutterMath, StingPhotography, Photosizing, Viewpoint and others offer camera/sensor-aware DoF, hyperfocal, ND, exposure, flash, astrophotography and print calculators. | **REJECT.** Established specialist tools with camera/lens datasets and deeper features; no specific weak SERP opportunity verified. |
| Boat propeller slip / pitch / anchor rode / fuel range | openWorkstand, ActuNautisme, NR Tech Studio, Boat Ramps, USCalculators, Countfolk, BoatCalcs, Starlight Tools, Yacht Yard and 60-tool Boat Calculators Australia cover propeller slip, pitch, speed, anchor scope, fuel, range, capacity and passage planning. | **REJECT.** Exact marine intents are already covered by multiple direct calculators, some with reverse solvers and multi-variable analysis. Safety-sensitive anchor/wave advice adds accuracy risk. |
| Compressed-air leak cost / energy loss | Direct tools surfaced from EngiTech, Toolnoza, BIZOMAT, AIRSTAHL, Onyx M3, Invisible Systems, PlantAxiom, Compressed Air Simulator, Air Compressor IQ, PneumaForge, Air Loss & Leak Calculator and Engineering Desk Tools. They model orifice/choked flow or measured FAD, compressor specific power, annual hours, tariffs, multiple leaks and sometimes repair payback. | **REJECT.** Many exact direct competitors now cover the obvious differentiators; energy estimates depend on measured flow, compressor controls and assumptions. |
| Rainwater harvesting / roof yield / tank sizing | Direct tools include openWorkstand, A2Z Tools, Unda (CIRIA/BS method), BasedFrame, Fingtaj, AICalculo, WeAreWaterProject, OfoTools, WaterTankCalculator, AquaCalc, NRRTanks and RainfallCollectionCalculator with monthly water balance and historical rainfall features. | **REJECT.** Search results show a crowded exact-match tool set, including source-backed and month-by-month storage simulations. No distinct user need or weak page-one competitor identified. |

### Decision
- **ZERO new-tool PASS candidates from this round.** The shortlisted areas failed the combined standard of credible demand evidence, distinct intent, repeatable weak direct competition, two durable ZemTools advantages, manageable accuracy/maintenance risk and fit.
- Do not treat a low number of indexed results or a broad category as proof of opportunity. Do not re-run these exact themes without materially new evidence.
- Continue global-first, free-only research. Report PASS candidates only when they genuinely clear the gates; zero is an acceptable result.
- This entry updates only the existing documentation branch. PR #111 remains open/draft/unmerged; this is not approval to merge or alter production.

### Public results checked
- Woodworking: https://cutmath.com/ ; https://thebuildercalc.com/ ; https://woodworkcalculator.com/ ; https://www.uc2.ca/tools ; https://www.woodshopmath.com/tools ; https://getkerfcalc.com/ ; https://easywoodcalc.com/ ; https://woodcalcpro.com/
- Quilting/sewing: https://quiltcalcs.com/ ; https://quiltmath.net/ ; https://www.sewingtip.com/tools/ ; https://sewcalcs.com/ ; https://www.openworkstand.com/quilt-fabric-calculator ; https://craftmathcalc.com/ ; https://www.thefabricmath.com/ ; https://www.bobbinform.com/tools
- Photography: https://www.cameradecision.com/tools ; https://shuttermath.com/ ; https://stingphotography.com/tools/ ; https://www.photosizing.com/ ; https://getviewpoint.app/calculators/
- Marine: https://www.openworkstand.com/propeller-slip-calculator ; https://www.actunautisme.com/en/tools/ ; https://nrtechstudio.com/tools/prop-slip/ ; https://boat-ramps.com/tools/prop-calculator/ ; https://www.boatcalcs.com/ ; https://starlighttools.org/marine-tools ; https://countfolk.com/boat-propeller-slip-pitch-calculator/
- Compressed air: https://engitech.in/compressed-air-leak-cost-calculator/ ; https://toolnoza.com/tools/compressed-air-leak-cost-calculator ; https://bizomat.ai/tools/air-leak-cost/ ; https://airstahl.com/en/tools/compressed-air-leak-cost/ ; https://onyxm3.com/en/calculateur/fuites-dair/ ; https://plantaxiom.com/tools/air-leak-cost/ ; https://www.compressedairsimulator.com/tools/leak-cost-calculator ; https://aircompressoriq.com/calculators/compressed-air-leak-cost-calculator/
- Rainwater: https://www.openworkstand.com/rainwater-harvesting-calculator ; https://a2z.tools/rainwater-harvesting-calculator ; https://www.unda.co.uk/drainage-calculators/rainwater-harvesting-calculator/ ; https://www.basedframe.com/free-tools/rainwater-harvesting-calculator ; https://www.wearewaterproject.com/tools/rainwater-harvesting-calculator/ ; https://ofotools.com/tools/rainwater-harvesting-calculator ; https://watertankcalculator.com/calculators/rainwater/ ; https://rainfallcollectioncalculator.com/

## 2026-11-18 — Wide exploratory hunt across unrelated workflows and all four categories

### User direction
- User explicitly asked to widen ideation beyond the site's current query set and beyond Home & Construction, and to allow unexpected/random opportunities across all four current categories: Math & Science, Digital & Developer, Home & Construction, and Energy & Electrical.
- This round deliberately explored non-obvious hobbies, small trade tasks, laboratory workflows, household diagnostics, music/photography, and professional calculations rather than only common construction-estimator keywords.
- The live catalogue and previous keyword log were checked first. Existing tool topics and previously screened opportunities were not reopened without new evidence.

### Exploratory areas screened
| Category lens | Fresh workflows explored | Current evidence / decision |
|---|---|---|
| Math & Science | Room acoustics/RT60 and room modes; Beer–Lambert concentration/absorbance; CFU/mL and serial dilution; PCR master-mix preparation; cell seeding/dilution; pottery clay shrinkage and glaze batch scaling; candle fragrance-load math | **REJECT / NO PASS.** Search discovery found current, dedicated calculators and richer workflows: standards/product databases for acoustics; calibration/curve and chemistry workflows for Beer–Lambert; multi-replicate, dilution and export features for CFU; well-developed PCR and cell-seeding calculators; existing clay shrinkage and candle fragrance calculators. |
| Digital & Developer | Analog-film bellows extension/exposure compensation; film reciprocity and exposure-value support; guitar-string tension and alternate tuning; photography depth-of-field / hyperfocal / exposure workflows | **REJECT / NO PASS.** Some are genuine niche tasks, but current sites/apps already cover the exact workflows, often with stock/camera/instrument datasets and linked calculations. A standalone copy would not have two durable advantages. |
| Home & Construction | Wood movement from moisture content; drawer-slide clearances; shelf-pin spacing; wallpaper repeat and roll planning; barrel/drum stave geometry; laser kerf compensation and joint fit | **REJECT / NO PASS.** Numerous woodworking, furniture, print/wallpaper and craft calculators already provide species tables, layout diagrams, reverse solving and cut/fit workflows. For stave geometry specifically, the GSC clue below is too small and current direct competitors exist. |
| Energy & Electrical | Conduit bend geometry; NEC box-fill; lighting/lux and utilization-factor calculations; power-factor correction/capacitor banks; heat-pump/HVAC psychrometrics and hydronics; window condensation/dew point; pressure-tank drawdown | **REJECT / NO PASS.** Exact-purpose calculators and mobile apps already provide the core workflows, often including code-specific tables, bender offsets/take-up, equipment datasets, climate data or engineering checks. Several require standards/safety assumptions and ongoing updates. |

### First-party GSC clue check
- Property: `sc-domain:zemtools.com`; Web; window **2026-08-15 to 2026-11-15**; Pakistan excluded.
- Query substring `stave` returned only:
  - `drum stave calculator` → `/tools/`, USA, 1 impression, average position 74.
  - `stave calculator` → `/tools/`, USA, 1 impression, average position 61.
- Query substring checks for `box fill`, `condensation`, `lux`, `drawer` and `bellows` returned zero rows in this window.
- These rows are discovery clues only. Two one-impression rows do not establish meaningful demand, and absence from GSC does not prove there is no market demand.

### Why the interesting-looking leads still did not pass
- **Bellows extension / film exposure:** real specialist user task, but current photo tools combine extension, magnification, effective aperture/exposure and film reciprocity; some maintain film-stock data. No repeatable weak direct result was established.
- **Barrel / drum stave geometry:** the two GSC rows create a small clue, but public results already include dedicated tapered-stave and coopered-vessel geometry calculators. The sample is too small and SERP gap is unproven.
- **Conduit bending / box fill:** relevant to an existing Energy & Electrical audience, but current calculators and apps cover bends, saddles, offsets, take-up and code-specific fill. Another generic tool would be a crowded clone and could imply code compliance.
- **Room acoustics / RT60:** a real Math & Science opportunity class, but current tools already contain standards, product absorption databases, multi-band analysis and treatment comparison.
- **CFU / PCR / cell seeding:** valuable laboratory micro-workflows, but current calculators already cover replicate handling, dilution planning, plate formats, mastermix overage and exports. Accuracy and lab-protocol assumptions make a generic clone inappropriate.

### Decision
- **ZERO new-tool PASS candidates from this wide exploratory round.** The scan was intentionally broader than existing tool/query themes and included all four categories, but no idea cleared the combined requirements: credible demand evidence, distinct task intent, a repeatable weak direct competitor in a defined market, two durable user-serving advantages, and manageable correctness/maintenance risk.
- Do not invent volume/KD/CPC, assert a weak top-10 competitor from search discovery order, or convert a tiny GSC impression into a build case. A HOLD/rejected idea is not a recommendation to build.
- The conclusion is not that all opportunities are exhausted. It means the specific workflows checked in this round are already served or lack enough evidence to justify development. Future exploration should continue from fresh user problems and wider disciplines, not merely synonyms of current tools.
- No feature code, page, URL, catalogue entry, category link, sitemap entry, preview, branch deployment, merge, production asset, DNS setting or production deployment was changed. This is a documentation-only update on the existing docs PR branch. PR #111 remains open/draft/unmerged.

### Representative public results checked
- Acoustics / RT60: https://acousticindex.org/ ; https://acouso.com/playground/ ; https://www.omnicalculator.com/physics/reverberation-time
- Beer–Lambert / microbiology: https://www.calculator.academy/beer-lambert-law-calculator/ ; https://www.calculator.academy/cfu-ml-calculator/ ; https://mbaffour.com/cfu-calculator/ ; https://www.phage.org/calculators/serial-dilution-calculator
- PCR / cell seeding: https://www.pearson.com/channels/biology/calculators/pcr-master-mix-calculator ; https://www.labtools.us/pcr-master-mix-calculator ; https://www.benchmath.com/pcr-master-mix-calculator ; https://mbaffour.com/cell-seeding-calculator
- Film / bellows: https://zonelightmeter.com/ ; https://www.countfolk.com/bellows-extension-calculator ; https://onlinecalculatortools.com/bellows-extension-exposure-calculator
- Guitar string tension: https://www.daddario.com/string-tension-pro/ ; https://stringtensioncalculator.com/ ; https://tension.stringjoy.com/
- Wood / furniture: https://www.woodbin.com/calcs/wood-shrinkage/ ; https://www.woodcalcpro.com/ ; https://toolhuts.com/woodworking/drawer-slide-clearance-calculator ; https://www.woodshopmath.com/tools
- Stave geometry: https://nrtechstudio.com/tools/stave-calculator/ ; https://uniontownlabs.org/stavecalculator/ ; https://countfolk.com/coopered-stave-calculator
- Electrical: https://www.electricalom.com/conduit-bending-calculator/ ; https://www.electrical101.com/box-fill-calculator.html ; https://www.ledlightcalc.com/ ; https://www.electricaltechnology.org/2020/10/power-factor-correction-calculator.html
- HVAC / condensation / tank: https://www.hvacrtools.com/ ; https://www.omnicalculator.com/physics/dew-point ; https://www.tankandbarrel.com/well-pressure-tank-sizing-calculator

