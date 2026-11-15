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

1. **Quality over quantity.** Improve useful existing tools and their actual user experience before adding many new tools.
2. **Evidence over guesses.** Use real Google Search Console (GSC), GA4, competitor research, user feedback, and verified site behavior to decide what deserves work.
3. **One proven category before expansion.** Establish traction in a focused category before scaling into unrelated topics.
4. **Every change needs a business reason.** State the problem, evidence, expected user benefit, expected business benefit, risk, and how success will be measured.
5. Avoid random redesigns, unrelated categories, feature creep, mass-producing low-value tools/pages, spam backlinks, low-quality outreach, and SEO shortcuts.
6. Do not chase AdSense aggressively before there is useful traffic and a sound user experience. Keep ads clearly separated from controls and preserve policy compliance.
7. No guarantees of rankings, traffic, AdSense approval, or income. Treat roadmaps as focused experiments, not promises.
8. Be a candid business partner. Challenge weak ideas and say no when an idea wastes time/money or risks site stability. Do not agree automatically.
9. Do not reverse a previous decision without explaining what new evidence or changed condition justifies it.
10. Preserve working parts of the website. Do not redesign stable components merely for novelty.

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
Consider only a small number (roughly 3–5) of new tools in a proven topic, potentially construction/material estimation such as fence-related materials, gravel volume/weight/coverage, or paint coverage/material estimation. Build only after keyword demand, competition, intent, unique usefulness, and maintenance cost have been checked. Do not mass-produce thin pages.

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
| Time Calculator | Fresh non-Pakistan GSC window (2026-10-16 to 2026-11-12): 96 page impressions, 0 clicks, average position 40.4. However, the page received targeted elapsed-time/time-arithmetic examples on 2026-11-14 (commit `bc99d8964270620e9977fce9b02e29f791dd6ad9`) and related-link fixes on the same date (commit `2352cfaf64b387e5e4e59d2021576ff05efe77f1`); current GSC window ends before those changes. | **No further action now.** Reassess only after Search Console has complete post-2026-11-14 data; do not repeat the recent content/link work. |
| Wire Size Calculator | Fresh non-Pakistan GSC window (2026-10-16 to 2026-11-12): 172 page impressions, 0 clicks, average position 75.4. Query rows include `wire calculator` (11 impressions, position 66.6), `wire size calculator` (9, position 66.9), `inverter cable size calculator` (6, position 78.5), plus smaller higher-position queries. Page content/guidance was already revised on 2026-11-13 (`7f628041f092f4a04c39724ac9dcf050560725eb`) and 2026-11-14 (`638350cc395a9e3b259364e94e92ce0877fa6bc3`); this GSC window ends before those changes. | **No further action now.** Reassess only after complete post-2026-11-14 GSC data. Avoid expanding into ampacity/code compliance without validated engineering data and tests. |
| Remove Line Breaks | Historical high impression count but weak average position in the old snapshot. | Reassess only with fresh non-Pakistan GSC evidence and a specific improvement hypothesis. |
| Competitor gap analysis — Fence/Gravel | Previously recommended as a strategic research task. Completion is not verified in this log. | If still useful when work resumes, perform once, document findings, and use the findings to decide whether any change is justified. Do not keep repeating the recommendation without doing/recording it. |
| PWA / full offline conversion | Explicitly postponed due to insufficient demonstrated user/business value. | Do not reopen without repeat-usage or user-demand evidence. |
| Performance optimization | User asked to leave the live website unchanged; user reported repeated PSI scores of 99–100. Assistant's own PageSpeed API attempt received HTTP 429 and did not return a fresh official score. | No performance changes unless requested or new concrete evidence shows a problem. Never claim independent PSI score 99–100. |
| Header/footer redesign | Previously required substantial debugging and user effort. | Treat as stable/protected. Touch only for a specific defect, with preview testing and explicit user review. |
| Social-preview branding refresh | PR #76 was created as a preview-only replacement for the old “Utility Platform” artwork. The preliminary handover below incorrectly remained pending after merge. | **Completed — Verified as merged/deployed.** PR #76 merge commit `64b293bd98ff67d79bf602d0237f0099868fb2c5`; Cloudflare production deploy, Foundation Check and live redirect smoke test succeeded. Do not repeat absent a new visual regression. Direct public image/card rendering was not independently fetched in this review. |
| AdSense publisher authorization + privacy wording | Previously blocked pending account evidence and exact publisher record. | **Repository baseline updated.** `ads.txt` contains `google.com, pub-5440482047619484, DIRECT, f08c47fec0942fa0`; Privacy Policy was updated in commit `083c78504adc750ec49cb7869c31b315817fe5ae` to describe the AdSense tag, Auto ads/ad-unit state, cookies, choices and consent. Console account settings and Google crawler/ads.txt ingestion are **not** independently verified; do not repeat wording or invent account state. |
| Eight utility-page interaction regression tests | Previously pending in the 2026-11-15 audit plan. Existing sitewide responsive tests covered these routes only for shell/navigation, not their main tool interactions. | **Completed — Verified, merged and deployed.** PR #80 merge commit `1db97293e41fc5f1dc8f9d585c578913bd70d139`; all eight dedicated interaction tests passed on PR Foundation Check run `43715307571`, and post-merge main Foundation Check run `43718038301` also passed; production deploy run `43718038298` and live redirect smoke test `43718038352` succeeded. Test/workflow-only change; no live tool UI or calculation logic changed. Do not repeat absent a new regression. |
| Indexing coverage for all 20 catalog tools | All 20 current public tool URLs from `tools-data.js` were inspected in Search Console URL Inspection on 2026-11-15 across the previous 10-URL checks and the additional 12-URL checks. | **Completed — Verified: 20/20 indexed.** Every tool reports `Submitted and indexed`, `PASS`, robots allowed, successful fetch and a Google-selected canonical matching its declared canonical. All 20 also appear in the 31-URL repository sitemap. Do not resubmit these tools absent a new index-status regression. Mobile usability verdicts were unspecified, not mobile passes. |
| OpenSEO crawler relative-link alerts | Latest 50-page audit (ID `f12fa16d-3e33-4f48-a846-ce881e8b4eba`, completed 2026-11-15) reports 19 broken-link and 19 linked-4xx alerts, all from three nested tool pages. | **Investigated — likely crawler false positives.** The source pages contain `<base href="/">`; shared JS also rebuilds header/footer with root-absolute links. Nine root destination pages are independently indexed with successful Google fetches. Do not modify the protected shared header/footer based on this audit alone; see the evidence section below. Audit is capped at 50 pages and is not a complete-site verdict. |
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
| P2/P3 | GA4 production event collection | **Completed — Verified at property/configuration and event-receipt level.** Production-only reads now filter `hostname = zemtools.com` and exclude Pakistan. Nov 11–14 complete data recorded 8 `tool_calculate` events from 4 active users; engagement and traffic-quality caveats are documented in the Nov 15 audit below. Existing preview-host exclusion code is already merged/deployed; do not repeat. Three event-scoped custom dimensions (`tool_name`, `tool_path`, `action_type`) were subsequently created by the user and independently verified through GA4 measurement health on 2026-11-15; see the latest completion entry below. |
| P2/P3 | Official PSI / Lighthouse / CrUX and paid keyword/backlink research | Blocked by unavailable quota/credits in the prior audit | Retry only when valid access is available; do not invent metrics |
| P3 | Full accessibility / keyboard / axe checks and broader orphan discovery | Pending | Schedule after P1/P2 items and when suitable tooling is available |
| Postponed | Full PWA / offline conversion | Remains postponed | Revisit only with non-Pakistan repeat-use or user-demand evidence |

### Handover / exact next step
- This was an earlier handover and is superseded by the approved/merged/deployed PR #74 section below.
- Do not merge, deploy or change production without the user's explicit approval.
- Historical next steps were subsequently completed: PR #74 merged/deployed, PR #76 social-preview refresh merged/deployed. Do not repeat those items; keep the anti-repetition rules for Fence/Gravel.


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
- **Status:** **Completed — Verified in PR CI, merged to main and production deployment workflow succeeded.**
- **PR:** https://github.com/saqibali49005-ship-it/utility-platform/pull/80
- **Branch:** `test/add-eight-tool-browser-regressions-2026-11-15`
- **Merged head commit:** `025f3d559885c77bafee684b7861fce8c706c4a1`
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
- **Final pre-merge Foundation Check on the final PR head:** run `43715307571` (run #1006), conclusion **success**. All 37 substantive steps succeeded, including all eight new browser tests and all previously configured unit/browser suites.
- The initial test attempts exposed two mistakes in the new test harness, not product-page bugs:
  1. Word Counter “characters without spaces” removes spaces/tabs but retains newline characters, so the expected count for the sample is 23, not 24.
  2. Word Counter has no preset 20-character button; the test now uses its custom limit input.
  Both test-only assertions/selectors were corrected; no product logic was changed.
- PR Cloudflare Production Deploy workflow run `43715307617`: `validate-config` succeeded and the `deploy` job was **skipped**, as expected for an unmerged PR. After approval/merge, main-branch Production Deploy run `43718038298` succeeded.
- PR #80 changed only the Foundation Check workflow, eight browser-test files and this project log. It did not change page markup, tool formulas, SEO metadata, routes, redirects, privacy policy, `ads.txt`, header/footer or app assets. The normal approved production deployment workflow ran successfully after merge.
- **Merge/deploy result:** PR #80 was merged only after the user's explicit approval. See the appended merge/deployment handover below. The test-only PR is not a user-visible tool feature change.

### E. Current stop point and anti-repetition checklist
- PR #76 social-preview replacement: **Completed — Verified; do not repeat** absent a fresh visual regression.
- AdSense `ads.txt` + Privacy Policy repository changes: **Completed at code/deployment level; account/crawler state still unverified**. Do not repeat code wording or record changes.
- Eight utility browser regressions: **Completed — Verified, merged and deployed; do not repeat** absent a new regression.
- Fence/Gravel generic optimization, header/footer redesign, performance changes and PWA/offline remain protected by the existing anti-repetition/postponement rules.
- Pakistan remains excluded from all GSC/GA4/SEO reporting.
- PR #80 is already merged/deployed with explicit approval. GA4 review below was read-only; no GA4 property setting or production code was changed.


---

## 2026-11-15 — PR #80 approved, merged and deployed

### Merge and production status
- **Status:** **Completed — Verified.**
- The user explicitly approved merging PR #80 after reviewing its scope and successful preview/CI results.
- PR: https://github.com/saqibali49005-ship-it/utility-platform/pull/80
- PR title: “Add dedicated browser regressions for eight utility tools”.
- PR head commit: `025f3d559885c77bafee684b7861fce8c706c4a1`.
- Merge method: squash.
- Merge commit on `main`: `1db97293e41fc5f1dc8f9d585c578913bd70d139`.
- The `main` branch was independently verified at this merge commit.

### Verification evidence
- Final PR-head Foundation Check run `43715307571` (#1006): **success**, with all 37 substantive workflow steps successful, including the eight new interaction tests and the existing unit/browser regression suites.
- PR preview deployments succeeded for `zemtools-review`, `zemtools-live` and `zemtools-pages-test`.
- Cloudflare Production Deploy run `43718038298`: **success**. The `Deploy static assets to Cloudflare Worker` step and post-deploy redirects/canonical/robots/sitemap verification both succeeded.
- Live Redirect Smoke Test run `43718038352`: **success**.
- GitHub Pages build/deployment run `43718037991`: **success**.
- Post-merge main-branch Foundation Check run `43718038301`: **success**; the validation job completed all 40 workflow steps with no failures. This independently confirms the merged main branch.
- The separate Cloudflare `Workers Builds: utility-platform` integration check reported failure without diagnostic text on both the PR head (build ID `a3148282-23a1-4c2e-8390-eda7b620a0f5`) and merge commit (build ID `c7b32ce2-d500-40f6-a86f-4e5732523f94`). Meanwhile, Cloudflare Pages deployments for `zemtools-review`, `zemtools-live` and `zemtools-pages-test`, the controlled Cloudflare Production Deploy workflow, the live smoke test and the Foundation Check all succeeded. Treat the separate Workers Builds integration failure as unresolved/undiagnosed; do not conflate it with the verified production deploy.

### Scope / what did not change
- Added dedicated Playwright interaction regressions for Case Converter, Duplicate Line Remover, Find & Replace, Pilot Hole Calculator, Remove Line Breaks, Text Cleaner, UUID Generator and Word Counter.
- Wired those eight tests into `.github/workflows/foundation-check.yml`.
- Updated this canonical project log to record the merge and deployment.
- No calculator formulas, user-facing page markup, page SEO metadata, routing, redirects, header/footer, privacy-policy text, `ads.txt` or other production app assets were changed by PR #80.
- The deploy was the normal approved repository deployment after merge; the PR itself is test/CI coverage, not a new user-facing website feature.

### Current next action / anti-repetition
- PR #80: **Completed — Verified; do not repeat** unless these tests expose a new issue or a future regression requires changes.
- Keep the eight new browser tests in the Foundation Check workflow.
- Continue with the next evidence-backed backlog item; the previously recorded AdSense Console/crawler state and production GA4 event collection remain unverified. For GA4 production analysis, use `hostname = zemtools.com` and continue excluding Pakistan.
- Preserve all existing anti-repetition rules: no generic Fence/Gravel re-optimization, no unrequested header/footer changes, no performance changes without fresh evidence, and no PWA/offline work without repeat-use demand.


---

## 2026-11-15 — GA4 production event collection and traffic-quality audit

### Status and scope
- **Status:** **Completed — Verified as a read-only analytics audit.** No GA4 Admin setting, event configuration, website code or production asset was changed.
- GA4 property: `Zemtools Website`, property ID `properties/563701545`.
- Web stream: `Zemtools`, stream ID `16316315184`, measurement ID `G-LX61P24FYK`.
- Stream default URI reported by GA4 Admin: `https://www.zemtools.com`. The project's canonical production hostname used for this report is `zemtools.com`.
- **Mandatory report filters:** `hostname = zemtools.com`; country `neq Pakistan`.
- Latest complete audit window available at review time: **2026-11-11 through 2026-11-14 inclusive**. Nov 15 is recorded separately as incomplete intraday data; do not compare it as a complete day.

### Complete-day production results (Nov 11–14; Pakistan excluded)
- Aggregate production-only GA4 result: **51 active users, 52 sessions, 54 page views, 2 engaged sessions**, and average engagement time **0.5686 seconds per active user** (approximately 0.57 seconds).
- Event totals: `page_view` 54; `first_visit` 50; `session_start` 50; `user_engagement` 19; `scroll` 8; `tool_calculate` **8** from **4 active users**. No `tool_generate` event was returned in this complete-day window.
- The 8 calculation events were on `/calculator/` (5) and `/time-calculator/` (3).
- Session source/medium breakdown: `(direct) / (none)` 50 sessions; `chatgpt.com / ai-assistant` 1 session; staging Vercel referral `zemtools-staging-5nxabyn6g-saqib-260c.vercel.app / referral` 1 session. Do not infer source quality from these small counts.
- Engagement is extremely low: 2 of 52 sessions were engaged (about 3.8%). The observed session pattern and short average engagement make traffic quality uncertain. Treat the 51 users as **GA4-reported active users**, not independently verified human visitors or SEO growth. Automated, preview, monitoring or very short user visits cannot be conclusively distinguished from this report alone.

### Nov 15 intraday signal — not a complete day
- The partial Nov 15 production-host read (`hostname = zemtools.com`, Pakistan excluded) returned **77 active users, 77 sessions and 77 page views**, 1 engaged session and average engagement time **1.3377 seconds**.
- It also returned `tool_calculate` **54 events from 15 active users** and `tool_generate` **3 events from 1 active user**. Events appeared on multiple tool paths, including Conduit Fill, Calculator, Time, Pilot Hole, Aspect Ratio, Paint, Wire Size, Business Hours, Gravel, Fence and UUID Generator.
- Geography was concentrated in Singapore (39 sessions), Japan (26), South Korea (6) and Taiwan (4), with one session each from France and the United States. All 77 sessions were desktop; 76 were reported as Chrome.
- This is an unusual pattern: one page view per session, almost no engaged sessions, very short engagement time, and a concentrated geography/device profile. It may include automated or synthetic activity. **Do not report this as proven user growth or real customer usage.** Wait for complete-day data and corroborating behavior before drawing conclusions.
- One page view on Nov 15 was also observed on a non-production preview hostname (`ade63093.zemtools-review.pages.dev`). Keep the exact production hostname filter even after the code-side preview guard; old preview snapshots may remain accessible.

### Preview/test hostname contamination — quantified
- For Nov 11–14 with Pakistan excluded, the GA4 property returned **216 page views across 42 hostnames**. Only **54 page views** belonged to `zemtools.com`; the other **162 page views** came from non-production hosts, mainly Cloudflare Pages `.pages.dev` review/live/test previews.
- This confirms that property-wide or country-only GA4 totals materially overstate production activity. Always add the exact production hostname filter for ZemTools reporting. Never sum per-host active users as though they were globally unique.

### Tracking implementation and existing fix — do not repeat
- Current `master-ui.js` initializes GA4 only when `location.hostname` is `zemtools.com` or `www.zemtools.com`; the tracking handler emits `tool_calculate` or `tool_generate` with `action_type`, `tool_name`, `tool_path`, `button_id` and `button_label`.
- This production-host-only guard was already implemented in commit `ffd58c7811cc9fb214699d3f8ff1a88c46cc784c` (“Keep production analytics off preview hosts”), merged through **PR #57** at `3fdd514e6acf1752b749246f7d53ca48a178553c` on 2026-11-14. The merge's Cloudflare Production Deploy run `43603223143` and Live Redirect Smoke Test `43603223145` both succeeded. The later Nov 15 production deployment on merge commit `1db97293e41fc5f1dc8f9d585c578913bd70d139` also succeeded (run `43718038298`).
- The existing browser test `tests/ga4-tool-tracking.browser.mjs` validates the local `dataLayer` event pushes and preview navigation behavior; it deliberately aborts the external Google tag script. Therefore the browser test by itself is **not** proof of data reaching Google Analytics. The actual GA4 property now shows the live `tool_calculate` and `tool_generate` events, which provides the missing event-receipt evidence.
- The preview-host exclusion is already in main and in the approved deployed production code. **Do not reimplement or repeat this fix** unless new GA4 evidence shows current production code is again sending preview traffic.

### GA4 Admin configuration findings
- One web stream; Enhanced Measurement is enabled, including scrolls, outbound clicks, site search, video engagement, file downloads, page changes and form interactions. Measurement-health response reported **0 configuration issues**.
- GA4 currently has **one active key event: `purchase`**. `tool_calculate` and `tool_generate` are tracked events but are not key events. Do not promote tool-use events to key events without an explicit business/reporting decision.
- At the time of this initial audit (before the user's manual setup later on 2026-11-15), GA4 had **zero custom dimensions**. The event parameters `tool_name`, `tool_path` and `action_type` were sent by code but were not yet registered. The user subsequently created all three; the verified current state is recorded in the final completion entry below.
- The proposal to register event-scoped dimensions for `tool_name`, `tool_path` and `action_type` is now **Completed — Verified**. No tool-use event was promoted to a key event.

### Exact next action / anti-repetition
- Use complete-day GA4 data after Nov 15 with both `hostname = zemtools.com` and Pakistan excluded to evaluate the effect of the production-host guard and the quality of new tool events.
- Keep the old Nov 11–14 all-hostname preview traffic out of production growth claims; it is historical contamination, not new human traffic.
- If tool-by-tool reporting is required, ask for approval before registering the three custom event dimensions. Do not re-edit `master-ui.js` or repeat PR #57's existing production-host guard absent a new regression.
- No GA4 settings, website code or production assets were changed during this audit.

## 2026-11-15 — GA4 custom-dimension setup follow-up (initially blocked; later completed manually)

### Status: Blocked by available connector permissions/capabilities
- The user approved proceeding with the previously proposed GA4 custom-dimension setup.
- Rechecked the connected ZemTools GA4 property through the OpenSEO measurement-health endpoint: 1 web stream, 0 custom dimensions, 0 custom metrics, 0 reported setup issues, and the existing `purchase` key event. This endpoint is read-only.
- Read the installed Windsor.ai GA4 skill: its `googleanalytics4` connector uses the Google Analytics Data API for reporting and is explicitly **read-only**, with no GA4 settings write actions.
- Tool discovery found no connected GA4 Admin API action capable of creating custom definitions. Plugin discovery did not identify an available, supported GA4 Admin configuration action either.
- After the user reported granting Windsor full access, rechecked the live `googleanalytics4` connector: account `563701545` (`Zemtools Website`) is connected, but `list_actions(connector: googleanalytics4)` returned an empty list. The available `execute_action` tool can only run IDs returned by `list_actions`; therefore, full account authorization does not add GA4 Admin write capability to this connector.
- At the time of this connector check, **no GA4 property settings had been changed through the assistant's connected tools**. The user later completed the setup manually in the GA4 interface; see the verified completion entry below.
- Approved intended definitions remain event-scoped dimensions with exact event parameter names: `tool_name`, `tool_path`, and `action_type`. Do not register `tool_calculate` or `tool_generate` as key events without a separate business decision.
- Next action at that point was to have the user create the definitions in the GA4 Admin interface and then re-read measurement health; that action is now complete and verified below.
- This follow-up changes project documentation only. It does not change website code, analytics tracking, property settings, or production deployment.

## 2026-11-15 — Windsor permission-level confirmation

- The user stated that Windsor.ai had been granted full access. Checked the ChatGPT app-specific permission for `windsor-ai`: **Allow all actions** is enabled.
- This is the ChatGPT-to-Windsor permission setting. It does not expand Windsor's own provider API capabilities or Google OAuth scopes.
- Rechecked the live Windsor `googleanalytics4` connector (account `563701545`, Zemtools Website): it is connected, but `list_actions` returns an empty list. The separate `googleanalytics` connector also returns an empty list. Therefore neither currently exposes a GA4 custom-definition write action, even with the app permission set to Allow all actions.
- The connected OpenSEO GA4 measurement-health integration is read-only too. At the time of this historical connector check, it reported 0 custom dimensions; the subsequent user-created definitions are now visible through the same read-only health check.
- Google's documented Admin API method to create a GA4 custom dimension requires the OAuth scope `https://www.googleapis.com/auth/analytics.edit`; the GA4 user must also be Editor or Administrator at the property level to create event-scoped custom dimensions.
- **No additional permission or access can be enabled by toggling Windsor to Full access again.** Do not ask the user to share passwords, OTPs, private keys, or invent an email address to invite.
- To enable assistant-performed setup, a supported Google Analytics Admin API integration must be connected with `analytics.edit` scope and a tool action that calls `properties.customDimensions.create`. No such integration/action is currently available in the connected toolset.
- At the time of this historical check, assistant-side creation remained blocked by the missing Admin write action. The user then created the three definitions manually, and their presence is independently verified in the completion entry below.


## 2026-11-15 — GA4 custom dimensions created and independently verified

### Status: **Completed — Verified**
- The user confirmed that all three custom dimensions were created manually in the GA4 Admin interface.
- Re-ran the connected OpenSEO Google Analytics measurement-health check against the Zemtools Website property (`properties/563701545`) on 2026-11-15. The Admin read returned **3 custom dimensions**, **0 custom metrics**, and **0 configuration issues**.
- The API-returned definitions match the intended exact names and event parameters:
  - Display name: `Tool name`; event parameter: `tool_name`; scope: `EVENT`.
  - Display name: `Tool path`; event parameter: `tool_path`; scope: `EVENT`.
  - Display name: `Action type`; event parameter: `action_type`; scope: `EVENT`.
- The check also confirmed the existing single active key event remains `purchase`. Neither `tool_calculate` nor `tool_generate` was promoted to a key event.
- This change was made by the user directly in GA4. The assistant did not use a write-capable GA4 connector. No website code, GA4 event implementation, key-event settings, production asset, deployment, or live site behavior was changed.

### Next action / anti-repetition
- Do not recreate these dimensions or repeat the setup task. Treat all three as **Completed — Verified**.
- Next analytics step: after Google Analytics has processed the newly registered dimensions and collected fresh event data for **24–48 hours**, build a GA4 Free-form Exploration using `Tool name`, `Tool path`, and `Action type` alongside Event name and Event count. Google documents this 24–48-hour availability window for adding new custom dimensions to reports. Use production hostname `zemtools.com` and exclude Pakistan in all relevant analytics reporting.
- The Windsor field catalogue currently exposes standard GA4 dimensions but not these newly created custom dimensions. Do not fabricate a tool-wise export until the custom fields become available through a supported reporting surface.
- Custom-dimension values are not retroactive; do not expect historical events from before registration to appear under the new dimensions.
- No PR merge or production deployment is part of this GA4 configuration completion.


## 2026-11-15 — Fresh non-Pakistan Search Console signal and next-page decision

### Data window and scope
- **Status:** **Completed — Verified read-only review.** Search Console final data was fetched for **2026-10-16 through 2026-11-12 inclusive** (Pacific Time), with the country filter `country != Pakistan`. Search Console's recent-data lag means this window does not include the latest 2026-11-13/14 edits.
- Page-dimension report: **2 clicks and 351 impressions** across 13 pages. Highest impression pages were Wire Size Calculator (172 impressions, 0 clicks, average position 75.4) and Time Calculator (96 impressions, 0 clicks, average position 40.4).
- Query-dimension report: **2 clicks and 321 impressions** across 142 visible queries. Query totals differ from page totals because Search Console may omit anonymized queries and aggregate data differently; do not add the two reports together.
- The two Search Console clicks were associated with the homepage. The visible query `zemtools` had 2 clicks and 12 impressions at average position 1.3; this is brand traffic, not proof of broad non-brand rankings.

### Anti-repetition decisions from current page history
- Wire Size Calculator was recently given technical/guidance and electrical-reference revisions on 2026-11-13 and 2026-11-14. The live repository page already includes DC, single-phase AC and three-phase modes; watts/amps inputs; copper/aluminum selection; metric size recommendation with approximate AWG label; worked example; formula and extensive safety limitations/FAQs. Its GSC results above predate the latest edits. **No further optimization now**; wait for complete post-edit data.
- Time Calculator received practical elapsed-time/time-arithmetic examples on 2026-11-14 and related-link corrections on the same date. Its current GSC results also predate those edits. **No further optimization now**; wait for complete post-edit data.
- Competitor search snippets surfaced broader features on some competing electrical calculators, including AWG and mm² inputs, ampacity checks and conductor-temperature/installation assumptions. This is not by itself permission to copy safety-critical features. Any ampacity or code-compliance expansion would require reliable standards data, engineering validation and dedicated tests. The OpenSEO paid SERP request returned `INSUFFICIENT_CREDITS`; no paid SERP credits were spent and no paid keyword/SERP analysis is claimed.
- Do not restart generic optimization on Fence or Gravel. Preserve the existing anti-repetition rule.

### Latest documentation PR verification
- Canonical project log update commit: `30b1874c6cec43ec53c3bb0f0d4343c423d2d12b` on documentation branch `docs/record-pr80-merge-deploy-2026-11-15`.
- PR #81 remains **OPEN / NOT MERGED**. Its latest Foundation Check run `43723157770` (#1015) completed successfully; all 40 workflow steps passed.
- Cloudflare Production Deploy workflow `43723157805`: `validate-config` succeeded and the `deploy` job was skipped as expected for an unmerged documentation PR. This did not deploy production.

### Next action
- Do not edit Wire Size or Time Calculator again until the GSC window includes the 2026-11-13/14 changes and fresh data shows a specific unresolved issue.
- For GA4 tool-level reporting, allow 24–48 hours for the new custom dimensions to become available in reports after new event data is sent, then create the Free-form Exploration. Continue filtering `hostname = zemtools.com` and excluding Pakistan.
- Keep PR #81 open; no merge or production deployment without the user's explicit approval.


## 2026-11-15 — Search Console indexing verification for 10 submitted URLs

### Status: **Completed — Verified**
- Rechecked the 10 URLs previously included in the indexing follow-up through Google Search Console URL Inspection on 2026-11-15. All ten returned `verdict = PASS` and `coverageState = Submitted and indexed`.
- Each inspected URL was allowed by robots.txt, allowed for indexing, and had a successful fetch. For all ten, Google's selected canonical exactly matched the declared user canonical.
- Pages verified: `/business-hours-calculator/`, `/calculator/`, `/conduit-fill-calculator/`, `/digital-developer/`, `/home-construction/`, `/pilot-hole-calculator/`, `/privacy/`, `/time-calculator/`, `/wire-size-calculator/`, and `/word-counter/`.
- Google last-crawl timestamps ranged from 2026-11-09 through 2026-11-11. Crawling was reported as MOBILE.
- Breadcrumb rich results returned PASS for pages where a result was supplied. The Privacy Policy inspection did not return a rich-results verdict. Mobile usability returned `VERDICT_UNSPECIFIED` for the inspected pages; this is not evidence of either a pass or a failure.
- Do not equate indexing with ranking, impressions, clicks, AdSense approval, or human traffic. The separate GSC performance window remains 2026-10-16 to 2026-11-12 (Pakistan excluded).

### Anti-repetition / next action
- Mark this 10-URL indexing check **Completed — Verified**. Do not resubmit the same URLs or repeat their indexing fix absent a new exclusion, canonical mismatch, crawl failure, or regression.
- Continue monitoring Search Console performance and index coverage; prioritize newly excluded or newly discovered important URLs only.
- A direct public fetch attempt for `https://zemtools.com/ads.txt`, `https://zemtools.com/robots.txt`, and `https://zemtools.com/sitemap.xml` through the available browser returned access errors. Their live public accessibility is **not verified by that attempt**. Do not infer they are down; use a successful origin-specific HTTP check or Search Console/AdSense evidence before making any change.
- No website code, GA4 settings, URL inspection settings, production assets, or production deployment were changed during this read-only verification.


## 2026-11-15 — Investigation of OpenSEO broken-link audit alerts

### Audit context
- Reviewed the newest completed OpenSEO site audit: ID `f12fa16d-3e33-4f48-a846-ce881e8b4eba`; started `2026-11-15T00:07:23Z`, completed `2026-11-15T00:08:16Z`.
- The audit crawled **50 pages** and stopped at its 50-page limit, reporting **247 URLs not crawled**. It is not a complete-site audit.
- Reported 39 issues: 19 `broken-internal-link` alerts (critical), 19 linked `broken-page` 4xx alerts (warning), and 1 crawl-page-limit alert (warning).
- The linked-4xx targets reported by the audit were nested paths such as `/business-hours-calculator/about/`, `/business-hours-calculator/tools/`, `/time-calculator/privacy/`, and `/aspect-ratio-calculator/tools/`.

### Source-level investigation
- The three source pages represented in the broken-link alerts — Aspect Ratio Calculator, Business Hours Calculator and Time Calculator — each currently contain `<base href="/">` in the HTML `<head>` on the main branch.
- Their static headers/footers contain some relative paths (for example `tools/`, `about/`, `privacy/`). Under standard HTML URL resolution, the document base element sets the base URL for relative links; with `<base href="/">`, these resolve from the site root rather than under the current calculator directory. Reference: MDN, https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/base.
- The shared `master-ui.js` also replaces the common header/footer at runtime using root-absolute URLs such as `/tools/`, `/about/`, `/contact/`, `/privacy/` and `/terms/`.
- The audit's nested-path targets therefore strongly suggest its crawler is not applying the document `<base>` URL and/or is reading static pre-JavaScript header/footer markup. Treat these alerts as **likely parser/resolution false positives**, not as confirmed live-user 404s. A successful live browser click-through was not available in this investigation, so do not label them definitively disproven.

### Independent destination checks
- Google Search Console URL Inspection was run for the nine intended root destinations: `/tools/`, `/about/`, `/contact/`, `/privacy/`, `/terms/`, `/math-science/`, `/home-construction/`, `/digital-developer/` and `/energy-electrical/`.
- All nine returned `PASS`, `Submitted and indexed`, `pageFetchState = SUCCESSFUL`, and matching Google-selected and declared canonical URLs.
- Aspect Ratio Calculator itself also returned `PASS`, `Submitted and indexed`, successful fetch, and matching canonical. Its last Google crawl reported by URL Inspection was 2026-09-22, so that is older evidence than the page-source review.

### Decision / anti-repetition
- **No code change.** Do not alter the protected shared header/footer or add repeated path-prefix fixes on the basis of these audit alerts alone.
- If a later real browser test or confirmed HTTP navigation shows one of these root destinations failing, reopen only the exact defect and fix it in staging with preview review.
- The 50-page audit did not cover 247 discovered URLs; do not claim a full-site audit or clean crawl. A rendered/deeper audit would need separate scope/cost review before starting.
- No production code, page markup, navigation, routes, redirects, GA4 settings, or production deployment was changed during this investigation.


## 2026-11-15 — Complete 20-tool indexing and sitemap verification

### Status: **Completed — Verified**
- Parsed the current `tools-data.js` central registry. It lists **20 public browser-based tools**.
- Google Search Console URL Inspection has now been completed for all 20 catalog tool URLs, combining the earlier ten inspected tool URLs with the additional twelve remaining tools. **All 20/20 return `PASS` / `Submitted and indexed`.**
- Every tool URL inspected is allowed by robots.txt, allowed for indexing, has `pageFetchState = SUCCESSFUL`, and has an exact match between Google's selected canonical and the declared user canonical.
- Last Google crawl times vary by page. Twelve of the older catalog entries report September 22 crawls; the newest entries (for example Gravel Calculator) were crawled November 14. Indexing status is current at the time of this inspection, but not every URL has been crawled recently.
- Fetched the current repository `sitemap.xml`: it contains **31 URLs**, and all 20 catalog tool URLs are present. The remaining entries cover the homepage, tools directory, category pages, legal/contact pages and supporting guide.
- Fetched the current repository `robots.txt`: it contains `User-agent: *`, `Allow: /`, and `Sitemap: https://zemtools.com/sitemap.xml`.
- Fetched the current repository `ads.txt`: it contains `google.com, pub-5440482047619484, DIRECT, f08c47fec0942fa0`.
- Attempted to fetch the production public versions of `/robots.txt`, `/sitemap.xml` and `/ads.txt` through the available browser source; all three requests were inaccessible. Therefore, only repository contents are verified; live public serving, crawler retrieval and AdSense ingestion are **not** verified by that attempt.

### Decision / anti-repetition
- No indexing repair or new index request is needed for the 20 catalog tools at this check. Do not resubmit all 20 URLs or repeatedly request indexing without a status regression.
- No production code or configuration was changed during this read-only verification.
- Main current constraint is no longer a known indexing/canonical blocker. Focus future work on measured non-Pakistan organic search demand, genuine user engagement and confirming AdSense account/crawler status rather than repeating technical index fixes.


## 2026-11-15 — User-confirmed live ads.txt serving

### Status: **Live URL verified by user**
- After the AdSense Sites page showed `Ads.txt status: Not found`, the user opened `https://zemtools.com/ads.txt` in their browser and confirmed that the expected publisher line is visible:
  `google.com, pub-5440482047619484, DIRECT, f08c47fec0942fa0`.
- This confirms the user-facing HTTPS ads.txt URL is serving the expected line in the user's browser. It supersedes the earlier inconclusive browser-fetch attempt for this URL.
- AdSense's dashboard still showed `Not found` in the supplied screenshot (last updated 14 Nov 2026). The screenshot was taken before the user's live URL confirmation; a refreshed AdSense status / Google-side re-fetch has not yet been verified.
- Do **not** edit or replace ads.txt or change the publisher ID based solely on the stale dashboard label. Allow time for AdSense to re-crawl/update, then refresh the Sites page and re-check the status.
- Site approval remains `Getting ready`; this is separate from ads.txt discovery and is not an approval confirmation.
- No website code, ads.txt, production configuration, or deployment was changed in this step.

### Next action
- Re-check the AdSense Sites status after Google has had time to re-fetch the live file. If it remains `Not found`, investigate the exact AdSense crawler/access response before making any production change.



## 2026-11-15 — Non-Pakistan growth baseline and legacy URL verification

### Status: **Completed — Verified; no production change**
- Re-read the canonical project log before continuing. AdSense setup/review is now explicitly deferred at the user's request: do not return to the AdSense Sites approval or ads.txt dashboard until the user reports that approval has arrived. The user independently confirmed that `https://zemtools.com/ads.txt` shows the correct publisher line. Do not edit ads.txt or change the publisher ID.
- Latest PR-head workflows for commit `3d0c9b5f95f65efcd41a73568ad8f477cf730c1c` completed:
  - Foundation Check run `43726585273`: **success**.
  - Cloudflare Production Deploy run `43726585278`: `validate-config` succeeded; `deploy` was **skipped**. No production deployment occurred.
- PR #81 remains **OPEN / NOT MERGED** and documentation-only. No production code was changed.

### Three-month Search Console baseline (Pakistan excluded)
- Rechecked the connected `sc-domain:zemtools.com` property with an explicit country filter excluding Pakistan. Final data window: **2026-08-12 to 2026-11-12**.
- Country and date aggregates report **5 clicks and 1,524 impressions** outside Pakistan.
- Most recent complete seven days, **2026-11-06 to 2026-11-12**: **2 clicks / 517 impressions**. Previous seven days, **2026-10-30 to 2026-11-05**: **0 clicks / 44 impressions**. This is a substantial increase in search visibility and includes two clicks, but does not yet prove stable ranking growth.
- Monthly aggregates: September (13 days with recorded impressions) 1 click / 286 impressions; October 2 clicks / 688 impressions; November 1–12: 2 clicks / 550 impressions.
- Country aggregates for this filtered period: United States 3 clicks / 967 impressions; United Kingdom 1 click / 99 impressions; Portugal 1 click / 1 impression. No Pakistan data was included.
- Search Console query/page detail is incomplete: visible query rows total fewer impressions and omit the five clicks shown in country/date aggregates, consistent with anonymized-query suppression. Never treat the visible-query subtotal as the site's complete total or add it to country/date totals.
- Visible page/query signals include Wire Size Calculator and Time Calculator impressions, plus Gravel, Fence and Duplicate Line Remover queries. Wire Size and Time content updates on Nov 13–14 post-date this data window; **do not re-edit them** until fresh post-change GSC data is available.
- Duplicate Line Remover has early visible query matches including `remove duplicate lines online` (12 impressions, average position 9.6) and `duplicate line remover online` (4 impressions, average position 7). Its existing title and H1 already target this wording; record as a watch item, not a reason for an immediate rewrite.
- Recheck after a meaningful post-edit data window; do not make decisions from a one-week spike alone.

### Legacy .html URL investigation
- Inspected five legacy URLs in Search Console and compared the current repository files and migration history.
- Current repository `_redirects` maps the legacy `.html` paths to their clean trailing-slash versions with HTTP **301** rules. The current `sitemap.xml` contains 31 clean URLs and no legacy `.html` entries.
- `calculator.html` and `wire-size-calculator.html` currently report `Page with redirect`, with Google canonical and declared canonical both pointing to their clean URLs. No further work is needed on these paths.
- `energy-electrical.html` was last crawled by Google on 2026-10-11 and showed 404 in that inspection. However, the repository contains a legacy redirect stub and the `_redirects` 301 mapping was committed on 2026-10-26, after that crawl. The clean `/energy-electrical/` target is indexed with matching canonical. Treat the old 404 result as stale pending a recrawl; do not modify the route based on this older inspection alone.
- `paint-calculator.html` and `tools.html` have old inspection records from 2026-09-19, before the clean-URL migration commit on 2026-09-20. Their old records still show pre-migration indexed/canonical data. The clean `/paint-calculator/` and `/tools/` targets both return PASS, successful fetch, and matching Google/user canonical.
- Public live HTTP fetches of these legacy URLs were inaccessible through the available browser. Repository redirect rules and Google inspection history are verified; do not claim a fresh external redirect response. **No redirect or route code changes are justified at this time.**

### Anti-repetition / next action
- Keep AdSense review deferred until the user says approval is available.
- Do not re-optimize Wire Size or Time before complete post-Nov 13–14 data is available.
- Do not recreate or alter the clean-URL migration. Existing 301 mappings are in the repository and the inspected clean destinations are indexed.
- Monitor non-Pakistan GSC visibility and click trend after the latest content changes; distinguish a temporary impression spike from sustained growth.
- Keep PR #81 open; no merge or production deployment without explicit user approval.



## 2026-11-15 — Duplicate Line Remover feature staging and regression

### Status: **Preview deployed and targeted browser tests passed; no production deployment**
- Opened feature PR #82: https://github.com/saqibali49005-ship-it/utility-platform/pull/82
- Branch: `feature/duplicate-line-remover-modes`; latest recorded head at this update: `c40f304e28cf12b030b0feef909497d083083cd7`.
- Scope is limited to four files: `duplicate-line-remover/index.html`, `tests/duplicate-line-remover.browser.mjs`, `wrangler.jsonc`, and `.github/workflows/cloudflare-production-deploy.yml`.
- The existing Remove duplicates workflow (Keep first / Keep last) is preserved. Added **Find duplicates** (all occurrences belonging to repeated groups) and **Keep unique only** (values occurring exactly once), with updated result labels, counts, copy/status text, short explanatory content and FAQs. Existing comparison controls (ignore case, trim whitespace, remove blanks, A–Z sort) remain in use.
- Page title, H1, canonical, header, footer, shared navigation, other calculator pages, sitemap, redirects, AdSense code/settings and `ads.txt` were not changed.
- Existing GSC evidence used to select the page (Pakistan excluded, 2026-08-12 to 2026-11-12): `remove duplicate lines online` — 12 impressions, avg position 9.6; `duplicate line remover online` — 4 impressions, avg position 7. Small samples only; this is a targeted usability expansion, not a claim of ranking or traffic growth.

### Preview / validation
- Cloudflare Worker Preview feature is already enabled for the existing Worker. Added an isolated PR preview with cleanup-on-PR-close configuration.
- Actual Cloudflare staging Preview URL: **https://pr-82-utility-platform.saqibali49005.workers.dev**
- Cloudflare workflow run `43730186251` on PR head `c40f304e28cf12b030b0feef909497d083083cd7`:
  - Wrangler configuration validation: **success**.
  - Preview build/upload and page route HTTP probe: **success**.
  - Playwright browser test against the Preview: **success** — output: `Duplicate Line Remover browser regression checks passed`.
  - PR comment with the Preview URL posted successfully.
  - Production `deploy` job: **skipped** (pull-request event); no production deployment was performed.
- Browser assertions cover the original remove mode and first/last behavior, case-insensitive matching, find-duplicates output and repeated-group counts, unique-only output, no-duplicate inputs, clear state, and mobile fit of the new result-mode selector. At 375px viewport, the selector is 309px wide and all three mode buttons fit.
- A full-page mobile diagnostic also exposed horizontal overflow from the **unchanged shared header** (`.brand` / `.header-actions` elements beyond the 375px viewport). The new result-mode selector itself fits. Do not silently fold a global header fix into this tool PR; the shared header is protected and any separate correction must be isolated and preview-reviewed.
- Earlier preview-job retries exposed and corrected workflow YAML quoting, Wrangler's Node.js 22 requirement, stdout JSON parsing, and Playwright's unsupported Ubuntu 26.04 image. Current preview run passes those steps. Do not repeat these investigations unless a new failure occurs.
- Foundation Check run `43730186240` on latest PR head `c40f304e28cf12b030b0feef909497d083083cd7`: **success, all 40/40 steps passed**, including the Duplicate Line Remover browser regression test.

### Anti-repetition / next action
- Keep PR #82 **OPEN / NOT MERGED**. User should inspect the staging URL and decide whether to approve merging; no production release is authorized.
- Keep PR #81 documentation-only and **OPEN / NOT MERGED**; no merge or deployment without explicit approval.
- Do not touch the shared header/footer as part of this feature. Treat the mobile header overflow as a separate protected follow-up.
- Preview cleanup is configured for PR closure; it has not yet been exercised because PR #82 remains open.
- Continue to exclude Pakistan from all SEO and analytics reporting. AdSense remains deferred until the user reports approval.


**End of canonical project memory.**
