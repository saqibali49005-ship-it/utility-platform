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
| Time Calculator | Previously identified as a possible improvement candidate. | No repeat recommendation without checking Git history, current page and fresh evidence. |
| Remove Line Breaks | Historical high impression count but weak average position in the old snapshot. | Reassess only with fresh non-Pakistan GSC evidence and a specific improvement hypothesis. |
| Competitor gap analysis — Fence/Gravel | Previously recommended as a strategic research task. Completion is not verified in this log. | If still useful when work resumes, perform once, document findings, and use the findings to decide whether any change is justified. Do not keep repeating the recommendation without doing/recording it. |
| PWA / full offline conversion | Explicitly postponed due to insufficient demonstrated user/business value. | Do not reopen without repeat-usage or user-demand evidence. |
| Performance optimization | User asked to leave the live website unchanged; user reported repeated PSI scores of 99–100. Assistant's own PageSpeed API attempt received HTTP 429 and did not return a fresh official score. | No performance changes unless requested or new concrete evidence shows a problem. Never claim independent PSI score 99–100. |
| Header/footer redesign | Previously required substantial debugging and user effort. | Treat as stable/protected. Touch only for a specific defect, with preview testing and explicit user review. |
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

**End of canonical project memory.**


---

# PART F — COMPREHENSIVE BASELINE AUDIT (STARTED 2026-11-15)

## 17. Audit mandate and safety
- User explicitly requested one final, comprehensive whole-site baseline audit covering visual design, UX, analytics, keyword research, logo/brand/trust, SEO, technical optimization, mobile/desktop speed, and homepage speed.
- This is an inspection and documentation project, not a redesign or rebuild.
- **No live-site edits, code edits, production deployments, or merges are authorized by the audit request.** Any future implementation requires a separate staging/preview workflow and explicit user approval before production.
- The audit is being conducted in evidence-led phases. Each completed section must be recorded here with date, scope, evidence, limitations, findings, status, and exact next step.
- After this baseline is complete, do not repeat it wholesale. Recheck only the relevant issue when new evidence, a regression, a user request, or a scheduled review justifies it.
- Keep Pakistan excluded from every GSC/GA4/keyword/traffic analysis.

## 18. Audit phase 1 — initial technical crawl and analytics baseline (2026-11-15)

### Scope and tools
- OpenSEO project: ZemTools, project ID `8639ce93-3703-4454-9115-a01524dbd9e6`, default market US English.
- Site crawl: `https://zemtools.com/`, audit ID `f12fa16d-3e33-4f48-a846-ce881e8b4eba`.
- Crawl completed: 50/50 pages. The available plan capped the crawl at 50 pages; the crawler reported 247 URLs not crawled. This is a partial crawl, not a full-site audit.
- Lighthouse: requested, but 0/20 runs completed and 20/20 failed. No Lighthouse score or Core Web Vitals conclusion is available from this run.
- A JavaScript-rendered crawl was attempted first but refused because the connected OpenSEO organization lacked the required credits. A non-rendered crawl then completed.
- Firecrawl live homepage screenshot/branding scrape was attempted but did not run because the connected account had insufficient credits. Do not claim visual screenshot inspection was completed.
- OpenSEO keyword research and SERP/backlink calls were blocked by insufficient credits. No paid keyword metrics, SERP dataset, or backlink profile has been obtained yet.

### Crawl findings — raw crawler output, requires source-level validation
- 39 issues across the 50-page crawl:
  - 19 reported critical broken internal links.
  - 19 reported 4xx broken-page records.
  - 1 crawl-page-limit warning (50 pages reached; 247 URLs not crawled).
- The 19 broken-link reports cluster around category/tool pages linking to paths such as:
  - `/business-hours-calculator/about/`, `/business-hours-calculator/privacy/`, `/business-hours-calculator/tools/`, `/business-hours-calculator/contact/`, and category paths nested beneath `/business-hours-calculator/`.
  - Similar nested paths under `/time-calculator/`.
  - `/aspect-ratio-calculator/tools/`.
- These may indicate relative navigation URLs being resolved against nested tool-page URLs, but this is not yet confirmed. Inspect the live source and repository header/navigation implementation before classifying as a real production bug. Do not blindly fix from crawler output alone.
- Crawler-confirmed main routes in the sample returned HTTP 200 and were marked indexable, including homepage, About, Contact, Privacy, Terms, Tools directory, category pages and sampled calculators.
- Sampled page titles/meta descriptions were populated; one H1 was detected on each sampled successful page. The crawler reported zero image elements on these pages, which may be a parser limitation or reflect the page markup; verify visually/source-side before conclusions.
- Homepage crawl data: title `ZemTools | Practical Online Tools & Calculators`; meta description `Free practical online calculators and utility tools for math, construction, electrical, developer, and everyday tasks.`; 457 words; 1 H1; 16 internal links; HTTP 200; response time 18 ms as measured by this crawler. This is not a Core Web Vitals or PSI measurement.
- Slowest sampled crawler response: Time Calculator 119 ms. These are single crawler response times, not user-perceived page load or LCP.

### GSC baseline — Pakistan excluded
- Property: `sc-domain:zemtools.com`.
- Period returned: 2026-08-12 through 2026-11-12 (GSC Pacific Time; recent data may be incomplete).
- Page dimension with country filter notEquals Pakistan: 25 rows. Homepage 2 clicks / 16 impressions / average position 15.6. Fence Calculator 45 impressions / average position 8.0. Gravel Calculator 54 impressions / average position 15.0. Remove Line Breaks 330 impressions / position 83.9. Time Calculator 96 impressions / position 40.4. Wire Size Calculator 172 impressions / position 75.4.
- Query dimension with country filter notEquals Pakistan: 261 rows. Visible branded query `zemtools`: 2 clicks / 12 impressions / position 1.3. Other query examples/signals include fence material calculator (16 impressions, position 6.8), wood fence material calculator (11, position 4.6), gravel calculator tons (21, position 10.5), gravel base calculator (10, position 5.3), remove duplicate lines online (12, position 9.6), duplicate line remover online (4, position 7), and time calculator (25, position 35.7).
- Country dimension was separately inspected to validate filtering. Pakistan was present in the unfiltered country report and is excluded from the page/query filtered reports. Do not quote Pakistan figures in user-facing analytics.
- Query/page report totals may not reconcile with aggregate totals because GSC suppresses anonymized query data and applies row limits. Do not sum visible query rows as the full site's total.

### GA4 baseline — Pakistan excluded
- Property: `Zemtools Website`, ID `properties/563701545`.
- Organic Search country breakdown, last 28 complete property days: 2026-10-18 through 2026-11-14; property timezone Asia/Karachi.
- United States: 6 active users, 6 sessions, engagement rate 0%, 0 key events. Pakistan was present in the raw report but is excluded from this analysis and all interpretation.
- Very small sample; do not make strong behavioral conclusions.
- Measurement health: one web stream, measurement ID `G-LX61P24FYK`, enhanced measurement enabled (scrolls, outbound clicks, site search, video engagement, file downloads, page changes, form interactions); one configured key event named `purchase`; zero issues reported by the measurement-health tool. This does not prove all desired tool-use events are implemented or firing correctly; event-level validation remains pending.
- Stream default URI reported as `https://www.zemtools.com`, while the audited public domain is `https://zemtools.com`. Verify www/non-www canonical and redirect behavior before classifying as a configuration issue.

### GitHub history and open change
- PR #71 remains **OPEN, NOT MERGED**, head `14afd931ff69f85673b7bb3dd995ffc552a6cf73`, base `main` at `57b745f0cc8154701c3ee966530db08db3e4817d`.
- PR #71 changes 9 files, including homepage script loading, shared header behavior, test scripts, CI workflow and validators. Its scope is not merely a one-line performance tweak.
- The user previously asked to leave the live site unchanged regarding performance. Do not merge PR #71 as part of this audit. Keep it separate and do not treat its changes as production behavior.
- PR #71 status response showed no commit statuses in the current status read. Earlier handover recorded a Foundation Check pass; re-verify current workflow evidence before any future decision.
- PR #72 (canonical log) was merged into main on 2026-11-15; merge commit `9ea0c75cc59e300578a61bad2b9c567eb40d46bd`.

### Phase 1 decisions
- **Do not fix the crawler's broken-link cluster yet.** First inspect actual rendered URLs/source to distinguish real relative-link defects from crawler resolution behavior.
- **Do not optimize Fence/Gravel generically.** Their repeated optimization history remains protected; current GSC values are baseline evidence only.
- **Do not make performance claims from crawler response milliseconds.** Lighthouse failed completely; PSI has not been independently measured in this phase.
- **Keyword research, SERP competitor analysis, backlink profile and visual screenshot review remain BLOCKED by tool-credit availability**, not completed.
- **No live or repository code was changed in this audit phase.** Only this project log is being updated on a feature branch.

### Next audit phase
1. Inspect repository source for shared header/navigation link construction and compare it with the crawler's reported nested 404 targets.
2. Verify sitemap, robots.txt, www/non-www redirects, canonical tags, HTTPS and indexability.
3. Inspect homepage and representative tool pages on desktop and mobile visually when screenshot/browser access is available.
4. Validate tool behavior, formulas, edge cases, keyboard accessibility, mobile layouts, search/menu and ad placement.
5. Re-run Lighthouse/PSI with a working provider and report mobile and desktop separately.
6. Resume keyword/competitor/backlink research when credits or another reliable source are available; no invented volume/KD/CPC values.
7. Continue with trust, privacy, legal, logo, favicon, structured data, AdSense and monetization review.

## 19. 2026-11-15 — Audit session handover
- Audit baseline started at user's explicit request.
- Canonical file read from main before work.
- Current first-party GSC/GA4 data retrieved with Pakistan excluded.
- OpenSEO crawl completed at the 50-page plan limit; 247 URLs remained uncrawled; Lighthouse failed 20/20.
- Keyword/SERP/backlink research and live screenshot extraction could not run because the connected research services reported insufficient credits.
- PR #71 checked and remains open/unmerged; do not merge during audit.
- Exact next step: source-level validation of the reported broken-link cluster, followed by URL/canonical/robots/sitemap checks. No code changes until the audit findings are validated and the user separately approves implementation.


### Phase 1 follow-up — validation of the reported broken-link cluster (2026-11-15)
- Source inspection found that the sampled tool pages (including Business Hours Calculator, About, Privacy, Terms and Tools directory) contain `<base href="/">`.
- Their visible shared navigation/footer contains relative links such as `tools/`, `about/`, `contact/`, `privacy/` and `terms/`. In a real browser, the document base URL makes these resolve from the domain root, not from the nested calculator path.
- The OpenSEO crawl reported those same links as nested paths (for example `/business-hours-calculator/about/`) and 404s. Given the root base tag in source, this cluster is **likely a crawler base-URL handling false positive**, not yet a confirmed live navigation defect.
- Status changed: do not count the 19 nested-path link errors as verified production bugs. Mark them **Needs browser verification / likely false positive**. The crawl's 50-page limit remains a real coverage limitation.
- Homepage source uses a separate static header/footer and root-relative paths in some places, while also carrying relative paths from the homepage root. No production changes were made.
- Logo source assets exist: `zemtools-logo.svg` (190×48 horizontal lockup) and `zemtools-logo-square.svg` (512×512 mark); favicon.svg currently contains the same square mark. This confirms asset presence only, not visual quality or legibility at real sizes. Visual inspection is still pending.
- `robots.txt` source is permissive for `User-agent: *` and declares `https://zemtools.com/sitemap.xml`. Sitemap currently lists 31 URLs; only the homepage entry has a `lastmod` value. This is an observation, not a recommendation to add lastmod to every URL.
- Sampled category/tool pages use `<base href="/">`, canonical URLs on the non-www `https://zemtools.com` host, and index/follow directives. Need live redirect and browser checks to confirm www/non-www behavior.


---

## 20. Audit phase 2 — canonical URLs, redirects, indexing and deployment workflow (2026-11-15)

### Google index inspection — 20 clean URLs
- Used the project's connected GSC URL Inspection API on 20 canonical URLs: homepage, /tools/, primary tool pages, four category pages, and representative construction, developer, math and electrical tools.
- **20/20 inspected clean URLs returned PASS / Submitted and indexed**, with successful fetches, robots allowed, indexing allowed, and Google's selected canonical matching the declared user canonical.
- Google reported these URLs as crawled as MOBILE. The mobile-usability field itself returned VERDICT_UNSPECIFIED, so this is not a mobile-usability pass.
- The pages sampled included: homepage, tools directory, Business Hours, Time, Aspect Ratio, Fence, Gravel, Duplicate Line Remover, Remove Line Breaks, Wire Size, Deck Joist Blocking, Paver Edge Restraint, Sod Staple Calculator, Sod Staple Spacing Guide, Paint, Conduit Fill, Home & Construction, Math & Science, Digital & Developer and Energy & Electrical.
- Index status is a point-in-time Google record. It does not imply rankings, traffic, mobile UX quality, or that every URL has been inspected.

### Legacy .html URLs and GSC staleness
- The _redirects file in main contains 30 legacy .html to slash-route 301 mappings, including Paint Calculator, Tools directory, Energy & Electrical and all current primary pages.
- GSC inspection of calculator.html and wire-size-calculator.html reports “Page with redirect” and their clean slash URLs as both user and Google canonical.
- GSC inspection records for paint-calculator.html and tools.html still show them indexed and show old GitHub Pages host canonicals. Their last recorded Google crawls were 2026-09-19. These files no longer exist at the repository root, while _redirects maps each to the clean URL. Treat these GSC records as stale pending a fresh Google recrawl/live per-route check, not proof that the current production route is still serving the old page.
- GSC inspection of energy-electrical.html reports 404, last crawled 2026-10-11. Current main contains both a 301 mapping in _redirects and a legacy redirect stub with canonical/meta-refresh/JavaScript redirect to /energy-electrical/. This Google record is also stale relative to current repository source; per-route live confirmation remains outstanding.
- Current public source contains a canonical CNAME value of zemtools.com. Sampled clean pages declare the same non-www HTTPS host.
- The current workflow smoke test directly checks the following live behavior and passed:
  - http://zemtools.com/ → HTTP 301 to https://zemtools.com/.
  - https://www.zemtools.com/ → HTTP 301 to https://zemtools.com/.
  - /pilot-hole-calculator.html?redirect_test=1 → HTTP 301 to /pilot-hole-calculator/?redirect_test=1.
  - Canonical pilot-hole page, robots.txt and sitemap.xml return HTTP 200.
- Live test run: https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43656297723
- The production-deploy workflow ran the same verification after deployment and passed: https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43656297755
- Important scope limitation: the smoke test checks one representative legacy redirect, not every one of the 30 mappings. Do not claim every legacy redirect has been individually tested.

### Sitemap and robots
- Current robots.txt allows all user agents and declares https://zemtools.com/sitemap.xml.
- Current sitemap.xml contains 31 URL entries, all in the non-www HTTPS canonical host. This is the repository source snapshot; live HTTP 200 for the sitemap is confirmed by the smoke test.
- Only the homepage URL currently includes a lastmod element. No blanket recommendation to populate lastmod is made without a reliable page-modification process.
- No ads.txt file exists at repository root in main; the live /ads.txt endpoint was not checked by the available live smoke test. Keep this as unverified, not a confirmed 404.

### Root-cause review of the crawler's nested 404 cluster
- Sampled tool pages and the About/Privacy/Terms pages include <base href="/">. Under browser URL resolution, relative links such as about/, tools/, privacy/ and contact/ resolve from the site root, not beneath the current nested calculator path.
- The crawler's reported broken links were instead resolved under nested tool paths, e.g. /business-hours-calculator/about/. This strongly suggests that the cluster is a crawler handling issue for the HTML base element.
- Browser-level visual/navigation verification using Firecrawl could not run because its connected account reported insufficient credits. Direct network checks from the local runtime were also unavailable. Therefore, record this finding as **likely crawler false positive; browser navigation not independently verified**.
- Do not modify header/footer links based on this crawl issue alone.

### GitHub Actions and production deployment behavior
- .github/workflows/cloudflare-production-deploy.yml runs the production deploy job on every push to main; it does not currently use path filters to skip documentation-only commits.
- PR #72 was documentation-only, but merging it pushed commit 9ea0c75cc59e300578a61bad2b9c567eb40d46bd to main and therefore automatically triggered the Cloudflare production Worker deployment.
- Run #43656297755 completed successfully. Its log reports 64 existing assets already uploaded and one new/modified internal asset; it deployed Worker version 1fe152ce-8787-4879-be3c-df3be825d470. The live redirect, canonical page, robots and sitemap checks passed after that deployment.
- **Correction to the initial chat explanation:** saying “no production deployment occurred” after PR #72 was not fully accurate. No website HTML/CSS/JS content was changed by PR #72, but the GitHub workflow did redeploy the Cloudflare Worker automatically. Record this fact and explain it when relevant.
- A documentation-only merge to main may trigger the same automatic production workflow in future. Do not merge PR #73 until the user understands this and explicitly approves. PR checks on its pull_request event run config validation/dry-run; the deploy job only runs on a push to main or an explicitly confirmed workflow dispatch.
- Recommendation for later approval-gated workflow improvement: add safe path filters or a deploy condition so a commit that only changes docs/** does not redeploy the production Worker. Do not implement during this audit without a separate user-approved staging change.

### Foundation Check — current CI blocker
- The latest main Foundation Check run (#43656297648) failed at scripts/validate-platform-contract.mjs before any further unit/browser tests ran.
- Run log: tools-data.js:41 ReferenceError: document is not defined. validate-platform-contract.mjs creates a VM sandbox containing window: {} but does not provide the minimal document stub required by tools-data.js.
- The same issue caused Foundation Check failure on the documentation-only PR runs, including PR #73's initial head. This is a CI validation defect; it does not itself prove the live website is broken.
- PR #71's existing diff includes a proposed minimal document stub for this validator, but PR #71 remains open and includes additional unrelated changes (homepage script loading, shared header and test changes). Do not merge PR #71 as a shortcut or as part of this audit. Review its full scope and the user's previous decision to keep production unchanged before deciding anything.
- Main Foundation Check run: https://github.com/saqibali49005-ship-it/utility-platform/actions/runs/43656297648
- Do not claim the CI suite is green. The production deploy and live redirect smoke workflows passed; the Foundation Check failed.

### Brand, trust and advertising source observations (initial; visual review pending)
- Current repository contains zemtools-logo.svg, zemtools-logo-square.svg, favicon.svg, zemtools-logo.webp, and social-preview.png. The SVGs were inspected as text; visual appearance, real-size readability and social-preview quality were not independently assessed because screenshot extraction was blocked by Firecrawl credit limits and binary previews were not available through the source connector.
- favicon.svg and zemtools-logo-square.svg contain the same 512×512 square Z mark. The horizontal SVG lockup is 190×48. Presence is verified; visual quality is not.
- About page contains sections on tool purpose, accuracy/updates/corrections, browser-side processing and feedback. Contact page directs users to public GitHub Issues, explains what information helps with bug reports and requests, warns that GitHub Issues are public, and says no private support email or response-time promise is published. These are source observations, not a design or trust-score judgment.
- Privacy Policy states that advertising is not currently enabled. However, tools-data.js explicitly injects the AdSense script with publisher ID ca-pub-5440482047619484 on canonical pages, and the homepage also has a static AdSense loader. This is a **configuration/policy consistency item to verify** against actual AdSense Auto ads/ad-unit configuration and whether ads are currently served; the script alone does not prove an ad was displayed.
- No root ads.txt file exists in the current repository. Live endpoint status and AdSense account requirements remain unverified. Do not claim an AdSense policy violation or that ads are live/disabled solely from these source fragments.
- GA4 stream default URI is recorded as https://www.zemtools.com, while the canonical and verified redirect target is https://zemtools.com. This is a metadata mismatch worth checking in GA4 settings; it does not by itself prove event collection is broken.
- master-ui.js contains client-side tool_calculate and tool_generate event logic for tool-page buttons. Actual event firing and coverage have not been validated against a fresh country-filtered GA4 event report.

### Phase 2 decisions
- **No changes to the live site or repository website code.**
- Do not change canonical URLs, 301 rules, sitemap or navigation based on old GSC alias records before fresh live per-route checks/recrawl.
- The root-to-apex HTTPS redirect and one legacy URL redirect are live-verified; remaining legacy mappings still need broader automated coverage.
- Do not state that all 31 sitemap URLs are indexed; only the 20 sampled clean URLs have direct index inspections in this phase.
- Do not state that the entire site is mobile-friendly; URL inspection returned VERDICT_UNSPECIFIED for mobile usability.
- Track the CI validator failure and docs-only auto-deploy behavior for a later approval-gated workflow fix.
- Track AdSense/policy consistency as a verification item before making any advertising or monetization recommendation.

## 21. 2026-11-15 — Audit phase 2 handover
- Inspected 20 canonical URLs in GSC; all 20 were indexed with matching Google/user canonicals.
- Inspected legacy .html URL states and compared them with current _redirects and redirect-stub source. Some GSC records were stale.
- Verified live HTTP-to-HTTPS, www-to-apex, one legacy 301, canonical calculator page, robots and sitemap through two successful GitHub Actions runs.
- Inspected the current sitemap (31 URLs), robots rules, logo asset inventory, About/Contact/Privacy content and AdSense script injection.
- Confirmed the root-to-apex redirect and www-to-apex redirect; confirmed only a sample of the legacy redirect list.
- Identified a Foundation Check blocker (document is not defined) and a docs-only push triggering a production Worker redeploy. No code fixes were applied.
- Visual screenshot review, mobile/desktop Lighthouse, real browser interaction, broad keyword volumes/KD/CPC, competitor SERP analysis and backlink review remain pending or blocked by tool credits.
- Exact next audit phases: visual/UI and interaction review; tool formula/edge-case review; keyword/competitor research when research credits become available; then brand/trust, privacy/AdSense configuration verification, and PageSpeed/Core Web Vitals with an available provider.


---

## 22. Audit phase 3 — visual UX, tool-page review, accessibility and query-to-page analysis (2026-11-15)

### Visual evidence inspected with Cloudflare Browser Rendering
All screenshots are read-only captures of the current live site. No files or production settings were changed.

- Homepage desktop: 1365×900 viewport, plus full-page desktop capture.
- Homepage mobile: 390×844 viewport.
- All Tools directory desktop: 1365×900 viewport.
- Business Hours Calculator desktop: 1365×900 viewport.
- Business Hours Calculator mobile: 390×844 viewport.
- A browser accessibility tree was retrieved for Business Hours Calculator in a 390×844 viewport.

### Homepage and All Tools — visual observations
- Homepage displays a clear brand/header, single prominent H1, explanatory text, central search, category shortcut row, featured tools, category directory, platform explanation panel, and footer.
- Desktop visual hierarchy is consistent: logo/wordmark, navigation, hero, search, categories, featured cards and footer use a consistent blue/white visual system. No obvious broken alignment or major visual defect was seen in the reviewed desktop/full-page capture.
- Mobile homepage keeps the logo, search and menu visible; the hero text and search field fit the 390 px viewport in the inspected capture.
- Mobile category shortcuts are intentionally horizontally scrollable: source CSS sets a non-wrapping flex row, horizontal overflow, hides the scrollbar, and gives cards a minimum width of 155 px. The partially visible next card in the screenshot is therefore consistent with the designed swipe row, not confirmed page overflow. The hidden scrollbar means the swipe affordance is subtle; record as a small discoverability trade-off, not a defect.
- All Tools desktop page shows the directory introduction, four category filters, search field, count of 20 tools, and a three-column tool-card grid. Layout and spacing appeared orderly in the captured viewport. Mobile directory layout and actual search/filter interaction were not visually or manually clicked in this phase.

### Business Hours Calculator — visual and interaction structure
- Desktop screenshot shows a two-column layout: business-time calculator on the left and weekly work-schedule settings on the right. The heading, breadcrumb, explanatory callout, date fields, mode buttons and reset action are visually clear.
- Mobile screenshot shows the calculator and schedule content stack into a single-column flow; the title, description, callout, date fields and calculation modes remain readable at 390 px.
- The weekly schedule table has two work periods per day and a minimum width of 520 px inside a horizontally scrollable region. The screenshot shows part of Period 2 clipped at the card edge, but source defines `overflow-x:auto`, `-webkit-overflow-scrolling:touch`, `role=region`, `aria-label="Weekly work schedule"` and `tabindex=0`. Treat this as intentional horizontal scrolling; the visual cue for scrolling is not prominent.
- The floating `Report a problem` button is fixed to the bottom-right of the viewport. In both reviewed mobile and desktop captures it sits over the lower-right content area (mobile near the date field; desktop near the schedule inputs). Source confirms `position:fixed`, high z-index, and that it is hidden only when the footer is visible. **Potential UX overlap — Needs review** across other templates. No code fix made.
- Accessibility tree includes named controls for skip link, logo, search, menu, breadcrumbs, H1/H2s, mode tabs, start/end datetime controls, calculate/reset actions, results and the weekly schedule region. The schedule's day checkboxes and period time inputs have labels such as Monday and Monday period 1 start/end. This is a positive spot-check, not a full WCAG conformance audit.
- Actual interactions (opening mobile menu/search, horizontal scroll, tab changes, calculation with changed inputs, downloads and feedback submit) were not clicked in the browser during this phase. Existing Playwright tests provide intended regression checks, but current CI does not reach them.

### Current GA4 / AdSense rendering observations
- Current live homepage browser-rendered HTML loads Google's AdSense managed `show_ads_impl_fy2021.js` and `adsbygoogle.js` with publisher ID `ca-pub-5440482047619484`.
- The same rendered homepage HTML contained one `ins.adsbygoogle` element with `data-adsbygoogle-status="done"` and inline `display:none !important`. No visible ad was seen in the reviewed homepage screenshots.
- This confirms AdSense client code is loading and creating a hidden placeholder in this browser capture. It does **not** prove that an ad was displayed, that Auto ads are enabled in the account, or that a policy violation exists.
- The Privacy Policy currently says advertising is not enabled. Treat this as a policy/configuration consistency item requiring an account-level review before relying on that statement. The live `/ads.txt` endpoint status could not be verified in this phase; the file is absent from the repository root.
- GA4 has one configured key event named `purchase`; tool interaction event definitions exist in source, but firing/coverage and key-event configuration remain unverified. Do not infer tool usage from page views alone.

### Query-to-page mapping — GSC, Pakistan excluded
- Connected GSC property: `sc-domain:zemtools.com`.
- Date range returned: 2026-08-12 through 2026-11-12 (Pacific Time; recent data can be incomplete).
- A query+page report returned 273 visible rows after filtering country notEquals Pakistan. Query/page rows are not a complete total because Google can suppress anonymized queries.
- The main relevant mappings:
  - `fence material calculator` → `/fence-calculator/`: 16 impressions, average position 6.8.
  - `wood fence material calculator` → `/fence-calculator/`: 11 impressions, position 4.6.
  - `gravel calculator tons` → `/gravel-calculator/`: 21 impressions, position 10.5.
  - `gravel calculator in tons` → `/gravel-calculator/`: 11 impressions, position 9.8.
  - `gravel base calculator` → `/gravel-calculator/`: 10 impressions, position 5.3.
  - `remove duplicate lines online` → `/duplicate-line-remover/`: 12 impressions, position 9.6.
  - `duplicate line remover online` → `/duplicate-line-remover/`: 4 impressions, position 7.
  - `time calculator` → `/time-calculator/`: 25 impressions, position 35.7.
  - `wire size calculator` → `/wire-size-calculator/`: 9 impressions, position 66.9.
  - `line removal` → `/remove-line-breaks/`: 289 impressions, position 87.7. This broad phrase may have ambiguous intent; do not treat it as validated demand for the exact line-break-removal task without SERP review.
- GSC query/page rows also include legacy `.html` URLs for significant figures, paint and wire-size queries. These may reflect historical impressions before or during redirect migration. They are not enough to declare current cannibalization, especially where URL Inspection reports a redirect or older last-crawl date. Monitor only in a later period after Google recrawls the aliases.
- No current keyword search-volume, keyword-difficulty, or CPC estimates could be obtained from OpenSEO because the connected organization reported insufficient credits. Values are deliberately not estimated or invented.

### Public competitor research — qualitative, not ranking/volume data
Public web search was used to inspect currently available competing tool pages. These are examples of feature expectations and editorial approaches, not a definitive Google rank report or demand estimate.

- Fence material calculators: HardHatCalc, Project Calc Lab, RoviDev and FieldCalc cover combinations of posts, rails, pickets/panels, gates, spacing, concrete and cost. ZemTools' current fence page supports multiple runs, wood privacy/picket/panel styles, gates, shared corners, waste and concrete/material estimates, and explicitly explains that gate width is distributed proportionally because exact gate positions are not entered. This phase creates no reason to restart generic Fence Calculator optimization; user reports many past optimization rounds.
  - https://hardhatcalc.com/calculators/materials/fence-material-calculator
  - https://www.projectcalclab.com/calculators/fence-material-calculator
  - https://rovidev.com/en/tools/fence-calculator/
  - https://fieldcalc.net/fence-calculator
- Gravel calculators: CalculatorEver's current example supports multiple material types, density, shape, imperial/metric units, settling allowance, price and weight/volume outputs. ZemTools already has pea gravel, crushed stone, river rock, paver base/crushed concrete, crusher run/dense grade and custom density; multiple sections/shapes; allowance; estimated mass, bags, cost and delivery fee. No generic re-optimization recommendation is made for Gravel Calculator.
  - https://www.calculatorever.com/gravel-calculator
- Duplicate-line tools: TextEditor.com and Utilify.dev show common competitor features such as file input, keep-first/last, ignore case, trim, empty-line handling, repeated-only/unique-only views, counters and extra comparison options. ZemTools currently offers pasted-text processing, first/last occurrence, case, whitespace, blank-line and A–Z options, plus input/unique/removed counts and browser-side privacy wording; no file-upload or duplicate-only/unique-only mode was identified in the inspected source. This is a possible feature gap, not a recommendation to build before demand and usability evidence justify it.
  - https://texteditor.com/remove-duplicate-lines/
  - https://utilify.dev/en/remove-duplicate-lines
- Time calculators: MiniWebTool and ArrayKit include extra workflows such as summing duration lists and date/time operations. ZemTools currently focuses on elapsed time between clock values and adding/subtracting hours, minutes and seconds; its page explicitly states that dates, time zones and daylight-saving adjustments are not handled. This may be an intentional narrow scope; no feature expansion is recommended without fresh intent/usage evidence.
  - https://miniwebtool.com/time-calculator/
  - https://arraykit.com/time-calculator
- Business-hours calculators: Intious is an example of a simpler weekdays/holiday calculator. ZemTools offers more detailed daily schedules, up to two work periods per day, holiday exclusions and add/subtract business-time deadlines. This is a meaningful feature distinction; time-zone and daylight-saving handling are explicitly not supported on the ZemTools page.
  - https://intious.com/tools/business-days-calculator/
- Wire-size / voltage-drop calculators: Southwire's official tool and BRIX describe broader electrical sizing workflows, including ampacity, conductor choices, phase and installation details. ZemTools clearly labels its result as planning-level voltage-drop sizing and warns that ampacity, temperature, protection, short-circuit withstand and applicable code need separate checks. Electrical sizing is safety-sensitive: future enhancements require a stronger reference/test review, not just matching competitors' feature lists.
  - https://www.southwire.com/calculator-vdrop
  - https://www.brix.so/tools/voltage-drop-calculator
- Paint calculators: Sherwin-Williams and Behr provide product/brand-specific coverage guidance and broader surfaces such as exterior paint, wood stain and floor coatings. ZemTools' calculator is positioned as a generic estimator, allows user-supplied coverage, supports metric/imperial dimensions, multiple rooms, openings, coats and optional ceiling, and advises use of the product label. No brand-specific claim should be added without product data.
  - https://www.sherwin-williams.com/en-us/color/color-tools/paint-calculator
  - https://www.behr.com/products/paint-and-stain-calculator

### Test inventory and coverage
- Main branch contains 19 test files:
  - Calculator-specific browser tests: Aspect Ratio, Business Hours, Conduit Fill, Deck Joist Blocking, Fence, Gravel, Paint, Paver Edge Restraint, Significant Figures, Sod Staple, Time, Wire Size.
  - Engine unit tests: Aspect Ratio, Significant Figures, Time.
  - Cross-cutting tests: GA4 Tool Tracking, Math & Science Category, SEO Metadata and Links, Sitewide Responsive.
- No dedicated functional browser test file was found for these listed tools: Pilot Hole Calculator, Remove Line Breaks, Case Converter, Word Counter, Find & Replace, Text Cleaner, Duplicate Line Remover, UUID Generator. This is a test-coverage gap to consider in future validation, not proof these tools are broken.
- Existing fence test source covers multiple runs, shared corners, gate counts/width validation, panel/picket modes, imperial/metric conversions, post-hole fit, concrete estimate, negative inputs, clipboard and mobile/desktop overflow. Existing gravel tests cover imperial and metric conversion, preset/custom density and invalid dimensions. Existing wire-size tests cover default DC size, feet/metre equivalence, copper/aluminium, single-phase and three-phase examples, power-to-current, oversized requirements and invalid length.
- The current Foundation Check failure means the later browser and engine tests are not currently executed on main. Do not describe their checks as passing merely because test files exist.
- A mismatch was found between the current main header implementation and the current main sitewide responsive test selectors: master-ui.js emits `#toolHeaderSearch` and `#toolHeaderMenu`, while the test file still queries legacy `.zt-nav-search-toggle`, `.zt-nav-menu-toggle` and related selectors. PR #71 proposes aligning these test selectors, but PR #71 remains open/unmerged and contains other changes. Treat the current test mismatch as a likely future CI failure after the earlier validator issue is fixed; it has not yet been run because CI stops before the test step.

### Phase 3 decisions
- No site code, styles, settings or production content changed.
- Do not redesign the homepage, All Tools directory, shared header or footer based on the reviewed captures; no major layout defect was seen in the sampled screens.
- Keep the mobile homepage quick-category row as an intentional swipe strip. If changed later, preserve the mobile design and make the swipe affordance discoverable.
- Record the floating Report a Problem button's visual overlap as a potential UX improvement; confirm across representative pages before prioritizing.
- Do not repeat Fence/Gravel optimization without a specific new bug, query intent change, fresh competitor gap or user request.
- Consider Duplicate Line Remover and Time Calculator only after a later usage/search-intent review; competitor features alone are not permission to add feature breadth.
- Keep wire-size recommendations explicitly planning-level unless an appropriate electrical code/reference validation process is approved.
- Verify AdSense account settings and the policy statement before enabling, advertising or changing ad code.
- The audit still lacks independently verified mobile/desktop Lighthouse/PSI data, a full 247-URL crawl, all-tool manual interaction tests, and credited keyword volume/KD/CPC/backlink metrics.

## 23. 2026-11-15 — Audit phase 3 handover
- Added a completed visual spot-check of homepage desktop/full-page and mobile, All Tools desktop, and Business Hours desktop/mobile using Cloudflare Browser Rendering.
- Added Business Hours accessibility-tree observations and the potential floating feedback-button overlap.
- Inspected current competitor examples for fence, gravel, duplicate-line, time, business-hours, wire-size and paint workflows. Recorded scope and limits; no feature changes proposed.
- Mapped 273 GSC query/page rows, Pakistan excluded, to the current intended landing pages and documented early query signals plus legacy .html mapping caveats.
- Inspected 19 main-branch tests and recorded current coverage, gaps and the mismatch between legacy responsive-test selectors and current shared-header IDs.
- 31 current sitemap URLs have now been checked through GSC URL Inspection across the two URL-inspection batches and this additional six-page batch; the six newly checked URLs all report indexed, successful fetch, and matching Google/user canonicals. Combined with the earlier 20 clean URLs and five additional canonical pages, the full 31-URL sitemap set is covered. All 31 returned PASS / submitted-and-indexed at the time of inspection.
- No live changes, code edits or production deployment were made during this audit phase.
- Next audit phase: complete representative mobile/desktop interaction/accessibility checks for other page templates; verify live legacy redirect behavior and ad.txt endpoint where available; inspect remaining legal/trust/social-preview details; then finish prioritization and publish the complete audit report in this log. PageSpeed/Core Web Vitals and full 247-URL crawl remain blocked by current connected-tool plan/credit limitations.


---

## 24. Audit phase 4 — final trust, safety, competitor and priority review (2026-11-15)

### Additional mobile UX evidence
- Live mobile screenshot of /wire-size-calculator/ at 390×844 confirms the common fixed Report a Problem button sits across the lower-right part of the visible calculator controls/preset area.
- Combined with the Business Hours Calculator screenshots, this strengthens the finding that the global feedback button can cover interactive content on narrow screens. Status: **Potential real UX obstruction — Needs a targeted multi-page interaction check**. No code change made.
- Accessibility-tree check on Duplicate Line Remover (390×844) confirms accessible names for input/output textareas, case/whitespace/blank-line/sort toggles, Keep first/Keep last, Remove Duplicates, Copy Result, Clear, counters, FAQ buttons and related-tool links. This is a positive spot check for this tool only.

### Competitor comparison — additional public evidence (retrieved 2026-11-15)
- Fence calculators from Toolsque, RedBison, EntireCalc and Measure Then Build expose differences such as multiple runs/sides, gate placement, post depth/frost depth, material cost and outputs like rail quantities and concrete. ZemTools already covers multiple runs, gate openings, shared corners, fence style/panel vs picket, concrete and optional material cost; however, exact gate positions are not entered and the current estimator proportionally allocates total gate width across runs. This is an explicit known limitation, not a new defect or a reason to re-optimize without a new user/search signal.
  - https://toolsque.com/tools/fence-calculator/
  - https://redbison.dev/fence-calculator
  - https://entirecalc.com/construction/fence-calculator
  - https://measurethenbuild.com/exterior/fence-calculator/
- Gravel calculators such as Calcist and Calcivia provide area/depth to volume, density to weight, configurable allowance, editable supplier density and price. ZemTools currently covers multiple shapes/areas, several preset material densities and custom density, allowance, bags, estimated weight/cost and delivery fee. No obvious must-have feature gap has been confirmed; user says Gravel has already received repeated optimization, so **no generic re-optimization**.
  - https://www.calcist.com/gravel-calculator/
  - https://www.calcivia.com/gravel-calculator/
- Duplicate-line competitor pages indicate a wider feature spectrum: local file drop/upload, duplicate reports/counts, duplicates-only and unique-only results, URL-aware deduplication and punctuation/inside-space matching. ZemTools presently offers pasted text, keep first/last, ignore case, trim leading/trailing whitespace, remove blank lines, optional A–Z sort, counters and local processing. These are possible future differentiators only if GSC/usage evidence supports broader capability; no build recommendation is approved by this audit.
  - https://belaytab.com/tools/remove-duplicate-lines/
  - https://www.browserutils.dev/tools/duplicate-line-remover/
  - https://a2z.tools/duplicate-line-remover
- Time calculators such as NumUtility support summing multiple duration rows and decimal-hour conversion. ZemTools intentionally focuses on elapsed clock-time and add/subtract clock-time; the page expressly excludes dates, time zones and DST. Treat broader date/time support as a separate product scope, not a defect.
  - https://numutility.com/time-calculator/
- Wire/voltage-drop competitors show a material safety distinction. Engyna advertises a recommendation also checked against current-carrying capacity using IEC/NEC tables. Toolsnests exposes temperature correction, phase and other electrical assumptions. ZemTools is explicitly positioned as planning-level voltage-drop sizing and tells users to separately check ampacity, temperature, installation method, protection, short-circuit withstand and local code. Do not describe it as code-compliant sizing. Any future expansion requires qualified technical reference review and substantially stronger tests.
  - https://engyna.com/tools/wire-size-calculator
  - https://www.toolsnests.com/tools/voltage-drop-calculator
- Additional gravel material references show the importance of distinguishing US short tons from metric tonnes and using supplier density instead of a fixed conversion. ZemTools currently states material-dependent density and supports custom density; retain that safety/accuracy messaging.
  - https://toolertools.com/cubic-yards-to-tons-calculator/

### Legacy URL and ads.txt live status — still unverified
- A further Cloudflare Browser Rendering request to inspect five legacy .html aliases and /ads.txt was refused by Browser Rendering rate limiting. Direct browser open via web search was also inaccessible. Do not claim these endpoints returned 301 or 404 from this phase.
- Existing GSC records and the repository _redirects file remain the evidence described in Phase 2. Only one representative legacy redirect was live-tested by GitHub Actions.
- No ads.txt file was found at the repository root in the inspected main tree. Its live HTTP status remains unverified.

### Performance audit — measurement gap
- OpenSEO Lighthouse returned 0/20 completed and 20/20 failed due plan/credit limits.
- Firecrawl visual screenshot/branding calls were unavailable due credits; Cloudflare Browser Rendering did provide live screenshots and accessibility trees.
- A browser-side timing attempt did not yield valid, extractable timing measurements. No trustworthy LCP, CLS, INP, TTFB, FCP or PSI/Lighthouse scores were obtained from this phase.
- Do not turn crawler response time (e.g. 18 ms homepage, 119 ms maximum sampled time-calculator response) into a PageSpeed or Core Web Vitals statement.
- Official PSI/Lighthouse and full resource waterfall remain **Blocked / Not measured**. This is a measurement limitation, not evidence that the website is slow or fast.

### Final audit priority register — recommendations only, no implementation
| Priority | Finding | Evidence / rationale | Recommended next decision |
|---|---|---|---|
| P1 — deployment safety | Documentation-only commits to main automatically trigger a Cloudflare production Worker deployment. | PR #72 was docs-only but its push to main started a successful Worker deployment. | In a separate approved staging task, add safe path filters/conditions so docs-only commits skip production deploy. Do not alter the workflow inside this audit. |
| P1 — CI reliability | Foundation Check on main fails before unit/browser tests because validate-platform-contract.mjs VM does not define document required by tools-data.js. | Main run #43656297648 failed at tools-data.js:41. After this is fixed, responsive test selectors also need alignment to current header IDs. | Make a minimal isolated fix in a feature branch, run the full Foundation Check and inspect the diff; do not merge PR #71 wholesale. |
| P1 — mobile usability | Floating Report a Problem button visibly overlaps live calculator controls in sampled narrow mobile viewports. | Business Hours and Wire Size screenshots show the fixed feedback button over/near input areas. | Reproduce in a real interactive browser session across 3–5 pages; adjust placement only after confirming and test mobile/desktop. |
| P2 — advertising/trust consistency | Privacy Policy says ads are not enabled while live HTML loads AdSense scripts and a hidden adsbygoogle placeholder. | Source and browser-rendered HTML both show publisher ID ca-pub-5440482047619484; no visible ad was observed in screenshots. | Check the actual AdSense account/Auto ads and whether ad units are serving; only then align policy copy and ads.txt. No policy-violation conclusion from current evidence. |
| P2 — GA4 metadata | GA4 stream default URI was recorded as www host while the site canonical is apex host; one purchase key event is configured. | Prior GA4 setup inspection; actual event coverage has not been validated. | Confirm stream URL and event/tag coverage in GA4 without including Pakistan in reporting. |
| P2 — test coverage | Eight listed tools have no dedicated browser regression test in main; current test suite does not get past the failing validator. | Inspected 19 test files and the current workflow failure. | Once CI is green, add tests incrementally based on high-usage tools and real feature risk, not mass test boilerplate. |
| P2 — SEO observation | Queries for several calculators appear against both clean and legacy .html paths in GSC. | Query/page rows plus old GSC crawl dates; one legacy redirect smoke-test only. | Observe after recrawl; verify the full alias set in one automated, approved diagnostic. Do not alter canonicals/redirects based on stale records. |
| P3 — performance evidence | PSI/Lighthouse/Core Web Vitals and complete 247-URL crawl were not measured. | Connected service credits/rate limits prevented a reliable measurement. | Run official PageSpeed Insights and a full crawl when a suitable provider is available. No speed score or broad crawl-health claim until then. |
| P3 — product development | Some competitor feature gaps exist for duplicate-line and time tools. | Qualitative competitor review only; no validated demand or usage signal. | Wait for page-specific GSC/GA4 evidence before expanding scope. Do not add file-upload, date/time or other features just to match competitors. |

### Audit completion status and boundaries
- **Approximately 70% of the planned baseline audit is complete.** This is an estimate of scope coverage, not a performance or quality score.
- Completed core areas: project-history reconciliation, 50-URL sample crawler review and limits, Pakistan-excluded GSC/GA4 baseline, GSC indexing/canonical checks for all 31 current sitemap URLs, redirects/robots/sitemap source review, live smoke-test evidence, desktop/mobile visual spot checks, selected accessibility trees, current tool source/test inventory, selected competitor comparisons, and CI/deployment behavior.
- Remaining approximately 30%: actual interactive browser regression across representative page templates; live verification of all legacy redirect endpoints and ads.txt; remaining trust/legal/social-preview review; reliable PSI/Lighthouse/Core Web Vitals; and the full 247-URL crawl with a working provider. Some items are currently tool/credit-limited.
- This is a **baseline audit**, not a promise that all issues across all pages have been found. The GSC 31/31 result means current sitemap URLs were indexed when inspected; it does not imply ranking, clicks, or quality certification.
- No website HTML/CSS/JS, production configuration, live content or redirects were changed by this audit. Documentation-only audit log updates are stored on the audit feature branch.
- Do not merge PR #73 without the user's explicit approval. Its PR workflow validates configuration; production deploy is skipped for the pull_request event. A future push to main can trigger the production workflow, so explain this before any merge approval.

## 25. 2026-11-15 — final handover for this audit session
- Audit log updated through phases 1–4 with evidence, caveats, task statuses and a prioritized recommendations register.
- Audit PR #73 remains open/unmerged on branch audit/zemtools-baseline-2026-11-15. No website code or production files were modified.
- Next sensible task, only after user approval: choose one P1 item to stage in a separate feature branch. Recommended order is (1) isolate the Foundation Check VM stub and current responsive selector mismatches, or (2) investigate the fixed Report a Problem overlap, keeping production untouched until review. Deployment workflow path-filter guard is another P1 but should be separately scoped.
- Do not reopen completed Fence/Gravel generic optimization, homepage redesign, header/footer redesign, or canonical cleanup without genuinely new evidence.


---

## 26. Audit phase 5 — interactive mobile checks, ads.txt live response and timing snapshots (2026-11-15)

### Live /ads.txt endpoint — now verified
- Cloudflare Browser Rendering opened `https://zemtools.com/ads.txt` with cache disabled.
- Response metadata: HTTP **404**, final URL remained `https://zemtools.com/ads.txt`; returned the site's generic `Page Not Found | ZemTools` HTML, not a plain-text ads.txt file.
- The 404 document itself loads the AdSense client script with publisher ID `ca-pub-5440482047619484`. The presence of the publisher script does not establish that ads are currently being served.
- Google AdSense documents the account-level ads.txt states `Not found`, `Unauthorized`, `Authorized` and `Not applicable`; it says a 404 means the file does not exist and may cause previously crawled entries to be purged. Google also notes that absent/incorrect ads.txt can affect advertiser spend and publisher revenue. Sources:
  - https://support.google.com/adsense/answer/12170222
  - https://support.google.com/adsense/answer/12171244
  - https://support.google.com/adsense/answer/7679060
- **Audit status: confirmed missing live ads.txt; account status unknown.** Before creating a file, obtain the exact seller line/account status from the user's AdSense account and confirm whether the site is direct/platform-managed or marked Not applicable. Do not invent a publisher record or claim a policy violation.
- The Privacy Policy still states that advertising is not currently enabled (source checked in main). The live pages load AdSense scripts and the browser capture has an adsbygoogle placeholder; no visible ad was observed in the screenshots. This remains a configuration/policy wording discrepancy that can only be settled by reviewing the AdSense account's site/Auto ads/ad-unit status.

### Remote-browser timing snapshots — diagnostic only
- A read-only script was injected into Cloudflare Browser Rendering after `networkidle2` to read Navigation Timing, Paint Timing and Resource Timing. These values are one-run samples from Cloudflare's remote browser; they are **not PageSpeed Insights, Lighthouse scores, user field data, or Core Web Vitals**.
- Homepage mobile (390×844): TTFB 74 ms, DOMContentLoaded 261 ms, load event 445 ms, responseEnd 101 ms, navigation transferSize 5,790 bytes, FCP 252 ms; 19 resource entries (6 scripts, 6 CSS/link entries, 0 img elements), visible summed resource transferSize 280,929 bytes.
- Homepage desktop (1365×900): TTFB 61 ms, DOMContentLoaded 271 ms, load event 470 ms, responseEnd 88 ms, navigation transferSize 5,790 bytes, FCP 300 ms; 19 resources (6 scripts, 6 CSS/link entries, 0 img elements), visible summed resource transferSize 280,844 bytes.
- Business Hours Calculator mobile (390×844): TTFB 65 ms, DOMContentLoaded 258 ms, load event 440 ms, responseEnd 93 ms, navigation transferSize 10,356 bytes, FCP 228 ms; 17 resources (6 scripts, 3 CSS/link entries, 1 img element), visible summed resource transferSize 266,898 bytes.
- Resource counts and summed transferSize are subject to browser cache, cross-origin timing visibility, ad-provider scripts and the remote-rendering environment. The sample cannot stand in for CrUX field measurements.
- Official PageSpeed Insights API v5 request to Google returned HTTP 429: project quota limit `defaultPerDayPerProject` was 0. OpenSEO Lighthouse had all 20 requested device runs fail with `INSUFFICIENT_CREDITS`. Therefore official mobile/desktop PSI scores, LCP, CLS, INP and CrUX field status remain **Not measured**.
- Google PSI official documentation confirms PSI combines Lighthouse lab data and CrUX real-user data; LCP/CLS/INP are core Web Vitals and field data may be unavailable when the site/page does not have sufficient samples:
  - https://developers.google.com/speed/docs/insights/v5/get-started
  - https://developers.google.com/speed/docs/insights/v5/about

### Live interactive checks — selected page templates
All interactions were performed in isolated Cloudflare Browser Rendering pages. They did not change the website or persist to production.

- **Business Hours Calculator, mobile 390×844**
  - Header menu opened; `aria-expanded=true` and menu panel became visible.
  - Header search opened; searching `gravel` returned Gravel Quantity & Ordering Planner.
  - Calculate business hours returned 40 hours / 2400 business minutes for the default Monday–Friday 09:00–17:00 window.
  - Deadline mode changed to selected state, displayed its panel, and adding 2 business hours to Monday 16 November 2026 at 3:00 PM returned 5:00 PM.
  - The fixed Report a Problem button occupied x=219–378, y=799–832 and overlapped the visible `#betweenStart` datetime input (x=33–357, y=829–884) in the same mobile viewport.
- **Business Hours Calculator, desktop 1365×900**
  - The fixed feedback button at x=1175–1349, y=848–884 overlapped visible Thursday schedule inputs (Period 1 start/end and Period 2 start) near the lower viewport edge.
  - This confirms that the fixed feedback button can cover form controls in both mobile and desktop viewports on this particular template.
- **Fence Calculator, mobile 390×844**
  - Default calculation completed with no error; 100 ft run produced 14 posts, 23 concrete bags and a populated material estimate.
  - The fixed feedback button was visible but did not overlap any controls in the captured initial viewport. This is a layout-specific finding, not evidence of a sitewide overlap.
- **Gravel Calculator, mobile 390×844**
  - Empty initial dimensions returned the expected validation message; no invalid estimate was generated.
  - With a 3 ft × 3 ft area, 1 ft depth, zero allowance and pea-gravel preset, calculation returned 0.33 yd³ and 0.45 US tons with no error.
  - The fixed feedback button did not overlap any controls in the captured initial viewport.
- **Duplicate Line Remover, mobile 390×844**
  - Input `Apple / banana / Apple with leading space / BANANA / Cherry`, with Ignore case and Trim whitespace enabled and Keep first selected, returned `Apple / banana / Cherry`.
  - Status: 2 duplicates removed; 5 input lines, 3 unique lines; Copy Result enabled.
- **Remove Line Breaks, mobile 390×844**
  - With paragraph mode selected, input `Alpha / beta / blank line / Gamma / delta` returned `Alpha beta` followed by a blank paragraph break and `Gamma delta`; status confirmed two line breaks joined.
  - The fixed Report a Problem button overlapped the input textarea in this initial viewport (textarea x=33–357, y=626–876). This gives a second distinct template where the fixed feedback action can cover an active text control.
- **All Tools directory, mobile 390×844**
  - Search input `gravel` filtered the directory to one result: Gravel Quantity & Ordering Planner.
  - Category filtering retained the query and returned the intersection as expected.
  - The first test queried obsolete `toolsHeaderMenu` / `toolsHeaderMenuPanel` IDs and returned no menu nodes because live `master-ui.js` replaces the page-specific header with shared IDs `toolHeaderMenu` / `toolHeaderMenuPanel`. Repeating the test with current shared IDs passed: menu and panel exist, `aria-expanded=true`, panel open. The initial selector mismatch is not a live defect.
- Existing Accessibility tree spot checks remain positive for Business Hours Calculator and Duplicate Line Remover. This phase adds real simulated DOM interactions for the above tools, not a full WCAG audit.
- **Overlap decision:** Report a Problem overlap is confirmed on Business Hours (mobile and desktop) and Remove Line Breaks (mobile), but not on Fence or Gravel in the tested initial viewports. Treat this as a P1 mobile/desktop UX obstruction limited to affected templates/scroll positions. A future fix must be staged and checked against all layouts; do not globally delete the feedback control without an alternative.
- No HTML/CSS/JS, route, redirect, analytics configuration, or production setting was modified by these tests.

### Phase 5 decisions
- Mark `/ads.txt` live status as **verified 404**, not merely absent in repository. Keep account-specific ads.txt status unknown pending the AdSense dashboard.
- Update the mobile feedback overlap finding from “potential” to **reproduced on specific templates and viewports**. Do not claim it affects all pages.
- Record that Business Hours default calculation, deadline-mode display/result, header search/menu, Fence, Gravel, Duplicate Line Remover, Remove Line Breaks and All Tools directory all returned expected outputs for the tested examples.
- Do not declare all 20 tools interaction-tested. This is a targeted representative sample; eight tools still lack dedicated browser regression tests in main.
- Remote timing captures provide only a diagnostic reference and are not performance grades. The official PSI request and OpenSEO Lighthouse remain blocked by service quota/credits.
- No production or source change was performed.

## 27. 2026-11-15 — Audit phase 5 handover
- Live `/ads.txt` returned HTTP 404 with generic Page Not Found HTML; publisher ID exists in AdSense script, but AdSense account status is unknown.
- Captured one-run homepage mobile/desktop and Business Hours mobile timing snapshots; PSI/Lighthouse/CrUX not measured due Google API quota 0 and OpenSEO insufficient credits.
- Verified Business Hours menu/search/default calculation/deadline mode; detected Report a Problem overlap with date/schedule inputs on mobile and desktop.
- Verified Fence default estimate, Gravel imperial sample, Duplicate Line Remover dedupe sample, Remove Line Breaks paragraph-preserving sample, and All Tools mobile search/category filter/current unified mobile menu.
- Confirmed feedback button overlap on Business Hours and Remove Line Breaks, not on Fence or Gravel tested viewports. Keep issue template-specific.
- All findings and caveats saved in this feature branch. PR #73 remains open/unmerged; no website code or production changes made.
- Next audit work: inspect social preview and remaining About/Privacy/Terms/Contact mobile rendering and trust copy; review actual internal-link/navigation paths in a broader page sample; determine if a no-credit full crawl or independent public crawler is available; then finalize audit coverage percentage and recommendation report. Do not attempt to fix items inside the audit session.


---

## 28. Audit phase 6 — trust pages, legal copy and rendered navigation validation (2026-11-15)

### Mobile trust-page visual review (390×844)
- **About page:** live mobile screenshot shows the shared logo/search/menu header, clear H1 and introduction, followed by readable section cards and category explanations. Spacing and text wrapping appeared clean in the first viewport.
- **Contact page:** live mobile screenshot shows a clear purpose statement, a prominent GitHub Issues link and practical instructions for submitting a reproducible report. The copy explains that the issue tracker is public and warns users not to submit passwords, payment details, identity documents, private contact details, confidential project information or other sensitive data.
- **Privacy Policy:** live mobile screenshot shows a readable title/date and separate cards for calculator inputs and hosting/network data. Source review covers local tool processing, GitHub Pages, Cloudflare network metadata, GA4, and third-party advertising technologies. Visual layout looked clean in the first viewport.
- **Terms of Use:** live mobile screenshot shows readable card layout, update date, and clear headings for use and calculations/estimates. Source text explicitly says results can be estimates, inputs/units/assumptions/formulas/rounding matter, and results should be verified before reliance.
- Current last-updated labels: Privacy Policy — November 14, 2026; Terms of Use — November 12, 2026. These are content dates as published on the pages, not evidence that a lawyer reviewed them.

### Trust, accuracy and user-protection copy
- About page describes the tool categories and says core tool inputs are processed in the browser; it explains accuracy/updates/corrections and advises independent verification and professional input for consequential or safety-critical decisions.
- Terms of Use contains a specific “No professional advice” section covering financial, legal, medical, tax, engineering, construction and electrical advice. It also says not to use a calculator result as the sole basis for a safety-critical or consequential decision.
- Privacy Policy says calculator inputs are not intentionally sent to a ZemTools application server and says GA4 page/interactions/device/approximate-location data may be collected. It says calculator field values are not intentionally sent as analytics events.
- Contact page uses the public GitHub Issues tracker as its current feedback channel. It does not publish a private support email or response-time promise; it notes that GitHub account access may be required and that feedback is reviewed as the project allows.
- These disclosures are positive trust signals, with one important outstanding inconsistency: the Privacy Policy says advertising is not currently enabled, while live pages load AdSense scripts and live `/ads.txt` returns 404. Confirm actual account status before editing policy wording or adding ads.txt.

### Root-relative browser link resolution — crawler cluster further checked
- A live rendered DOM inspection on `https://zemtools.com/fence-calculator/` confirmed `<base href="/">`.
- The browser-resolved `a.href` values for relative category, related-tool, footer and breadcrumb links all resolved to the expected root paths, e.g. `home-construction/` → `https://zemtools.com/home-construction/`, related tools → their own root routes, and About/Contact/Privacy/Terms → root pages.
- The inspected link set had zero off-origin or nested `/fence-calculator/...` paths (`bad=[]`).
- This is another direct-browser confirmation that the crawler's nested-link issue is likely caused by its treatment of HTML base URLs. It is not a broad proof for every page, but reinforces the earlier decision not to change navigation based on those crawler results.

### Logo / visual brand status
- Homepage, All Tools and selected tool/trust screenshots repeatedly show the same square blue Z mark with the ZemTools wordmark/tagline in the live header. The mark is recognizable at the inspected mobile size and the header has clear spacing around search/menu controls.
- Main repository assets are present: `zemtools-logo.svg`, `zemtools-logo-square.svg`, `favicon.svg`, `zemtools-logo.webp`, and `social-preview.png`. The favicon and square logo source are the same 512×512 mark; the horizontal SVG is 190×48.
- The social-preview image itself was not independently visually inspected because Cloudflare Browser Rendering rate-limited its screenshot request and public binary fetch was unavailable through the current session. Do not mark its typography/crop/readability as passed.
- No logo redesign is indicated by the screenshots reviewed; the visual brand appears consistent across the tested templates. This is a qualitative spot check, not a formal brand test.

### Phase 6 decisions
- About, Contact, Privacy and Terms mobile visual spot checks are complete; no major visual layout defect seen in first-viewport captures.
- The Terms/Privacy content is generally user-protective and explains estimates, professional review, browser-side processing, analytics and external services. This is not a legal compliance certification.
- Keep the Privacy/AdSense contradiction and missing live ads.txt as a P2 account-verification task; do not change copy or fabricate seller details without AdSense account confirmation.
- Keep no separate private support channel/response-time promise as a documented product/support limitation, not automatically a defect.
- Keep social-preview graphic quality unverified until the actual image can be inspected at full resolution.
- The browser-resolved link test further supports that the reported nested 404 cluster should not be “fixed” by changing working links.
- No website or production code/settings were changed.

## 29. Audit completion status — revised 2026-11-15
- **Approximately 83% of the planned baseline audit is complete.** This is a scope-coverage estimate, not a quality, traffic or performance score.
- Completed: project-history reconciliation; 50-page sample crawl and issue validation; Pakistan-excluded GSC/GA4 baseline; GSC URL Inspection for all 31 sitemap URLs; sitemap/robots/canonical and representative live redirect checks; desktop/mobile homepage, All Tools, selected tool and trust-page visuals; targeted interactive checks on six page types; two selected accessibility-tree checks; root-relative link-resolution spot check; source-based privacy/terms/about/contact review; competitor feature comparisons; query-to-page analysis; test inventory; CI and deployment behavior; live ads.txt 404; and diagnostic single-run navigation timing snapshots.
- Remaining ~17%: full 247-URL crawl or a similarly comprehensive crawl; every calculator's manual formula/edge-case and UI interaction checks; broader mobile/desktop screenshots across all 20 tools; logo/social-preview image inspection at full resolution; all 30 legacy redirect entries verified live (only representative live redirect and source/URL inspections are available); official PSI/Lighthouse/CrUX field data; paid keyword volume/KD/CPC and backlink profile; and AdSense account/site status review.
- Some remaining items are blocked by external service quota/credits or require user account access. The audit cannot honestly claim 100% completion while these remain unverified.
- **No live website code, UI, calculator logic, redirects, analytics setup, production config or content has been modified during the audit.** Only the audit documentation in this feature branch was updated.
- PR #73 remains open/unmerged. Future merge to main may trigger the production Cloudflare Worker deployment; do not merge without explicit user approval and a clear pre-merge explanation.

## 30. 2026-11-15 — phase 6 handover
- Captured live mobile screenshots for About, Contact, Privacy and Terms.
- Read full Privacy, Terms, About and Contact source text; recorded disclosures and remaining AdSense contradiction.
- Confirmed Fence Calculator relative navigation links resolve correctly from the root base URL and did not reproduce the crawler's nested broken-link paths.
- Repeated header/search verification on All Tools using the current shared header IDs; old selector mismatch was a false alarm, not a live bug.
- Updated canonical project log and PR #73 through phase 6.
- Remaining audit gates are clearly listed in section 29; do not repeat the completed baseline or generic Fence/Gravel work without new evidence.


---

## 31. Audit phase 7 — full sitemap route fetch, all legacy aliases and social-preview review (2026-11-15)

### All 31 current sitemap URLs — live browser fetch
- The exact 31 URL paths were parsed from the current main-branch `sitemap.xml`.
- A same-origin browser fetch opened all 31 routes with `cache: no-store`, then parsed the response HTML.
- **31/31 routes returned HTTP 200**, remained on the exact requested clean path (no redirect), had a canonical tag matching `https://zemtools.com{path}`, and had a non-empty title and H1.
- No non-200 route, canonical mismatch, or missing title/H1 was found in this 31-URL sitemap sample.
- This is a current live fetch of the sitemap route set, complementary to the GSC URL Inspection result (31/31 indexed at inspection time). It is not a PageSpeed, mobile-usability or content-quality certification.

### All 30 legacy .html aliases — live fetch verification
- Parsed the 30 mappings from main `_redirects`.
- Browser fetched every alias using normal follow-redirect behavior.
- **30/30 aliases reported `redirected=true`, ended at the exact expected clean trailing-slash path, and returned final HTTP 200 HTML.** No alias remained at the legacy path; no failed final response occurred.
- The browser Fetch API followed redirects automatically, so it does not expose the intermediate status code in this check. Current source declares 301 for every mapping, and the existing GitHub Actions smoke test independently verified an exact 301 for a representative legacy alias. Therefore, state: all final destinations verified; declared status 301 across source; exact intermediate 301 individually verified by smoke test only for the representative route.
- Old GSC states for paint/tools/energy legacy aliases are consistent with stale historical crawl records rather than a current live broken route; the live alias test found the expected clean destination for all three.

### Sitemap-rooted internal link graph closure
- A lightweight same-origin HTML crawl started from all 31 sitemap pages, followed HTML anchor paths resolved through each page's `<base>` element, and excluded query-string variants and static assets.
- The crawl discovered **31 unique internal HTML paths**, all of which were the sitemap paths; no additional internal HTML page was discovered beyond the sitemap route set.
- All 31 fetched pages returned HTTP 200 with matching canonical, title and H1. No broken same-origin route or canonical mismatch was found in this sitemap-rooted link graph.
- Scope limit: this crawl follows anchors from sitemap pages and ignores query-string variants/static files; it cannot discover unlinked orphan pages outside the sitemap. It is a targeted site-link graph check, not a claim to have crawled every one of OpenSEO's 247 queued URL candidates.

### Social preview image — visual quality check now completed
- The live `https://zemtools.com/social-preview.png` asset was rendered at a 1200×630 browser viewport.
- **Confirmed brand inconsistency:** social preview artwork uses the old name **“Utility Platform”** instead of the current **“ZemTools”** brand. The icon/mark also appears different from the current blue Z square shown in the live site header. The preview's tagline says “Practical online tools” and categories “Math • Developer • Construction • More”.
- This asset is referenced by Open Graph and Twitter metadata on the homepage and several tool/trust pages, so the stale name can appear when pages are shared socially.
- Status: **P2 brand/share-preview inconsistency — confirmed**. Recommend replacing the social preview graphic with an asset aligned to the current ZemTools logo, name and visual system, then verify Open Graph/Twitter tags. Do not change it during the audit.

### Phase 7 decisions
- Mark the current 31 sitemap URLs as live-verified for HTTP 200, canonical, title and H1 at the time of inspection.
- Mark all 30 legacy alias destinations as live-verified to the expected clean route. Keep the exact intermediate 301 caveat above.
- Do not fix the OpenSEO nested 404 cluster: the base-URL behavior is resolved in rendered browser links and the sitemap-rooted graph returned no broken internal paths.
- Add the stale social preview as a confirmed branding recommendation; do not redesign the working header/logo.
- No production code, live page content, routes, redirects, or metadata were changed.

## 32. Audit completion status — revised 2026-11-15
- **Approximately 88% of the planned baseline audit is complete.** This is a scope-coverage estimate, not a website quality, traffic or speed score.
- Completed: project history, sampled crawler review, Pakistan-excluded GSC/GA4, all 31 sitemap URLs indexed in GSC and live-verified for HTTP 200/canonical/title/H1, all 30 legacy aliases followed to correct clean destinations, sitemap-rooted internal link graph closure, redirects/robots/canonical checks, homepage/All Tools/calculator/trust-page visuals, selected accessibility checks, selected interactive calculator/text workflows, social preview inspection, keyword/query-page mapping, competitor comparison, test inventory, privacy/terms/about/contact copy, CI/deployment behavior, AdSense script/ads.txt observations, and diagnostic navigation timing snapshots.
- Remaining ~12%: full formula/edge-case testing for every calculator and every utility; broader page-by-page interaction/accessibility checks; official PSI/Lighthouse/CrUX field metrics; paid keyword volume/KD/CPC and backlink data; AdSense account-level site status/Auto ads/ads.txt status; and any orphan-page discovery beyond sitemap/anchor closure if a full external crawl becomes available.
- Current plan/credit limitations: OpenSEO Lighthouse runs return `INSUFFICIENT_CREDITS`; Google PageSpeed API returns HTTP 429 due default project daily quota 0. Do not report a PageSpeed score or Core Web Vitals status until valid output is available.
- No website code, tool logic, SEO metadata, social preview, policy text, or production settings were changed by this audit. Audit documentation alone was updated on the audit feature branch.
- PR #73 remains open/unmerged. A merge to main may trigger the Cloudflare production Worker workflow; separate explicit user approval remains mandatory.

## 33. 2026-11-15 — phase 7 handover
- All 31 sitemap routes live-fetched: 31 HTTP 200, exact requested path, canonical match, title and H1 present.
- All 30 legacy .html aliases live-fetched with redirects followed: 30 final clean paths exactly matched expected destinations and returned HTTP 200.
- Sitemap-rooted internal link graph discovered only 31 unique HTML paths; no extra internal route beyond the sitemap was found and no broken page was returned.
- Social preview image visually inspected; it still says “Utility Platform”, not “ZemTools”. Recorded as confirmed P2 brand inconsistency.
- Updated master log and PR #73 through phase 7. No live website changes.
- Next audit stage, if continuing: perform a risk-based formula/edge-case audit of calculator engines and manual tools, starting with safety-sensitive electrical calculators and the tools with strongest non-Pakistan search signals; separately seek authorized AdSense dashboard status and a valid PSI/Lighthouse provider. Do not repeat homepage/header/footer or generic Fence/Gravel optimisation without new evidence.


---

## 34. Audit phase 8 — electrical calculator live calculation checks (2026-11-15)

All tests below used isolated Cloudflare Browser Rendering sessions with browser-injected read-only scripts. They did not write to the website or persist user input.

### Wire Size & Voltage Drop Calculator — mobile 390×844
- Default DC scenario: 48 V, 60 A, 5 m one-way, copper, 2% target.
  - Recommended standard size: **16 mm²**
  - Calculated voltage drop: **1.35% / 0.647 V**
  - Power loss shown: 38.79 W; calculated current: 60 A
  - Status: “Meets your voltage-drop target.”
- 400 V three-phase preset: 25 A, 40 m, 3% target:
  - Recommended: **2.5 mm²**
  - Power loss: **517.2 W**
  - Status: “Meets your voltage-drop target.”
- Three-phase watts mode: 17,320.508 W at 400 V, power factor 1:
  - Calculated current: **25 A**, consistent with the stated √3 × V × PF current conversion used by the page.
- Oversized requirement: 48 V, 100,000 W, 1,000 m and 1% target:
  - “No listed size meets target”; largest listed 240 mm²; calculated minimum 149,652.78 mm².
  - Status explicitly warns that the available standard list only reaches its largest size.
- Zero cable length:
  - No recommended size; clear validation message requests positive voltage, load, length and target.
- This is an internal calculation/sample test against the tool's documented logic and existing browser-test expectations, not a real cable design or code-compliance certification. The page's warnings about ampacity, temperature, installation, protection, short circuit, terminal limits, grounding/bonding and adopted electrical code remain necessary.

### Conduit Fill Calculator — mobile 390×844
- Default: EMT 1/2 in, three #12 THHN/THWN-2 conductors plus one #10 THHN/THWN-2:
  - Total conductor area **0.0610 in²**
  - Actual fill **20.1%**
  - Allowed area **0.1216 in²**, remaining **0.0606 in²**
  - Four conductors; 40% fill limit; PASS.
- One #12 THHN conductor: 0.0133 in² total, 4.4% fill, 53% limit; PASS.
- Two #12 THHN conductors: 0.0266 in² total, 8.8% fill, 31% limit; PASS.
- Three-or-more conductors: 40% limit; PASS in the default scenario.
- Nipple option enabled: 60% limit; allowed area 0.1824 in²; PASS.
- Conductor-area reference spot checks:
  - #12 XHHW-2: 0.0181 in².
  - #12 TW/THW/THHW/THW-2: 0.0181 in².
  - #12 bare stranded: 0.0060 in².
- Minimum-size mode with 30 × #12 THHN plus 1 × #10 THHN, nipple OFF:
  - Smallest passing conduit was **1-1/4 in EMT**; PASS at 40% limit.
- No-fit mode with 30,000 × 4/0 TW/THW/THHW/THW-2 plus 1 × #10 THHN, nipple OFF:
  - “No listed size”; largest available 4 in EMT; NO FIT.
- PVC Schedule 80 test:
  - Internal area displayed 0.217 in²; allowed area 0.0868 in²; actual fill 28.1% for the default conductor total; PASS at the 40% limit.
- Blank, zero, negative and fractional conductor quantities all returned the whole-number validation and no recommended conduit.
- The first combined test initially left the nipple checkbox ON while testing minimum-size mode, which correctly changed the limit to 60%. The minimum-size check was rerun with nipple OFF and returned 1-1/4 in EMT as expected. This was **test-sequence state carry-over, not a product defect**.
- The page itself says fill is only one part of an electrical installation; it does not certify ampacity/derating, bending/pulling, grounding/bonding or local-code compliance. Conductor/raceway references are a defined subset. Do not claim complete NEC compliance solely from PASS.
- No live page or configuration changes were made.

## 35. Audit phase 9 — math and construction calculator spot checks (2026-11-15)

### Paint Calculator — mobile 390×844
- Default room: **428 sq ft** paintable area, **856 sq ft** coat-adjusted area, **2.4 gal / 9.1 L** estimate.
- Fractional door count (1.5) rejected; no estimate shown.
- Negative window area rejected; no estimate shown.
- Equivalent metric sample: **39.8 m²** paintable, **79.5 m²** coat-adjusted, **9.1 L** estimate.
- The tool explains that coverage varies and recommends replacing the default with the actual paint-product label/technical data. Output remains an estimate, not guaranteed purchased quantity.

### Time Calculator — mobile 390×844
- Default 09:30–17:15: **7 hours 45 minutes**, 465 minutes, 27,900 seconds, 7.75 decimal hours.
- End time earlier than start returns a validation message until the next-day option is selected; then 23:30–01:15 returns 1 hour 45 minutes.
- Add 2 hours 30 minutes to 23:30 returns 02:00:00 (next day).
- Subtract 1 hour 15 minutes from 00:30 returns 23:15:00 (previous day).
- Fractional duration input 1.5 hours is rejected because this interface expects whole-number hours/minutes/seconds.
- Page documentation explicitly excludes calendar dates, time zones and daylight-saving adjustments.

### Aspect Ratio Calculator — mobile 390×844
- Default dimensions 1920×1080 simplify to 16:9.
- 9:16 preset applies 1080×1920.
- Solving 16:9 from width 1280 returns 1280×720; solving from height 720 returns the same.
- Resizing 1920×1080 to 1280 width returns 1280×720 and 66.67% scale.
- Zero width is rejected with positive-width/height guidance.

### Significant Figures Calculator — mobile 390×844
- 12.11 + 18.0 → **30.1**, 3 significant figures, nearest tenth.
- 1.2e3 + 1.2e3 → **2.4e+3**, 2 significant figures, nearest 100.
- 1.2e3 − 1.3e3 → **−1e+2**, 1 significant figure, nearest 100.
- 2.50 × 4.0 → **1.0e+1**, 2 significant figures.
- Rounding 9.996 to 3 significant figures → **1.00e+1**.
- 1e−200 to 2 significant figures → **1.0e−200** without a small-exponent range error.
- Counting 0.004560 → 4 significant figures.
- These examples match the main-branch test-file expectations; the CI pipeline still fails earlier at the test-harness VM stage, so this live spot-check does not imply the CI suite is green.

## 36. Audit phase 10 — text utility and UUID tool live spot checks (2026-11-15)

### Word Counter — mobile 390×844
- Input `Hello world.\nZemTools helps people.` returned 5 words, 35 characters, 32 non-space characters, 2 sentences, 1 paragraph and 2 lines.
- The 160-character limit sample displayed 125 characters remaining.
- Clear returned empty input and zero word/character counts with the “Cleared” status.

### Case Converter — mobile 390×844
- `project status update` → camelCase `projectStatusUpdate`.
- Snake case → `project_status_update`.
- Title Case → `Project Status Update`.
- Clear emptied input/output and restored the clear prompt.

### Text Cleaner — mobile 390×844
- Input with leading/trailing spaces, repeated interior spaces/tabs, blank lines and a duplicate line was processed with trim, extra-space, blank-line, duplicate-line and line-break-normalization options enabled.
- Result:
  `Alpha beta\nGamma Delta\nLast line`
- Output stats: 32 characters, 3 lines; Copy Result enabled.
- Clear emptied input/output, disabled Copy Result and showed the clear prompt.

### Find & Replace — mobile 390×844
- “The blue team reviewed the blue plan.” with find=blue, replace=updated:
  - Live match count 2.
  - Replace All returned “The updated team reviewed the updated plan.”
  - Status: Replaced 2 occurrences.
- Whole-word-only on “blueberry blue” replaced only the complete word and left “blueberry” unchanged.
- Clear emptied the text, find and replace fields.

### UUID Generator, Validator & Inspector — mobile 390×844
- Generated a batch of 5 UUID v4 values. Every returned value matched the lowercase 8-4-4-4-12 format, version nibble 4 and RFC variant nibble; Copy All, TXT and CSV actions became enabled.
- Generated a batch of 3 UUID v7 values. Every returned value matched the version 7 and RFC variant format.
- Inspected a generated v7 UUID and received a valid 128-bit structure, version 7, RFC 9562 variant and UTC timestamp decoded from the embedded timestamp bits.
- Invalid UUID text returned the documented validation guidance.
- A batch size of 1,001 was rejected; permitted batch range is 1–1,000.

### Pilot Hole Size Calculator — mobile 390×844
- #8 hardwood default: **3.2 mm / 1/8 in** pilot, common bit 1/8 in.
- #8 softwood: **2.8 mm / 7/64 in** pilot.
- #8 softwood clearance: **4.4 mm / 11/64 in**.
- #8 softwood pilot + countersink: 2.8 mm pilot and 8.0 mm / 5/16 in countersink reference.
- Measuring 4.2 mm major diameter and 2.8 mm root diameter returned a 2.8 mm / 7/64 in pilot starting suggestion.
- Page explicitly says the values are starting references, not a universal fastener specification; screw geometry, species, grain and manufacturer guidance take priority.

## 37. Revised audit coverage — 2026-11-15
- **Approximately 94% of the planned baseline audit is complete.** This percentage is a scope-completion estimate, not a website quality, ranking, traffic, revenue or performance score.
- Completed: full sitemap live fetch and GSC URL inspection; sitemap-rooted same-origin link graph; all 30 legacy alias final destinations; homepage/All Tools/trust-page/selected calculator visual checks; mobile and desktop representative UX; targeted accessibility trees; report-problem overlap reproduction on affected templates; representative interactive tests for electrical, paint, time, ratio, significant-figures, construction, text, UUID and pilot-hole tools; project source/test inventory; query-to-page GSC mapping; competitor feature review; trust/privacy/terms content; redirects/robots/canonical checks; AdSense script and ads.txt observations; remote-browser timing snapshots; deployment/CI history.
- Remaining ~6%: exhaustive formula/edge-case testing for every remaining calculator and all 20 tools; complete WCAG conformance and every template's interaction matrix; official PSI/Lighthouse/CrUX field performance data; AdSense account-level site/Auto ads/ads.txt status; paid keyword volume/KD/CPC and backlink data; true full external crawl/orphan discovery beyond the sitemap-rooted link graph.
- External blocks: OpenSEO Lighthouse/keyword/backlink service credits; PageSpeed Insights API quota 0; no AdSense dashboard connection was available. No fake performance or keyword metrics were supplied.
- No live website code, calculator logic, CSS, metadata, policy text, social-preview asset, redirects, analytics configuration or production settings were changed during this audit. Only the canonical log on the audit feature branch was updated.
- PR #73 remains open/unmerged. Merging to main may trigger the Cloudflare production Worker workflow and requires a separate explicit user approval.

## 38. 2026-11-15 — phase 8–10 handover
- Live-tested Wire Size and Conduit Fill calculators across documented sample inputs, fill limits, invalid quantities, minimum size, no-fit and alternate raceway cases.
- Live-tested Paint, Time, Aspect Ratio and Significant Figures representative formulas and boundary/invalid inputs.
- Live-tested Word Counter, Case Converter, Text Cleaner, Find & Replace, UUID v4/v7 generation/inspection and Pilot Hole reference outputs.
- Recorded expected values and caveats in this log; no code or production change made.
- The next step is to decide whether the remaining ~6% can be closed with authorized PageSpeed/AdSense data and additional exhaustive calculator tests, or formally mark those external-access-dependent items as not measurable. Do not begin implementation until the user has reviewed the audit findings and the priority list.


---

## 39. Audit phase 11 — final three tool samples and exact CI/deploy status (2026-11-15)

### Deck Joist Blocking Calculator — mobile 390×844
- Default result: 12 blocking pieces, 14.5 in / 1.21 ft cut length, 14.5 ft / 4.42 m required lumber, 2 × 8 ft stock boards.
- Metric mode changed 16 in OC to 406.4 mm and 1.5 in joist thickness to 38.1 mm; a 4.8 m run reported a 368.3 mm cut length and an approximate 13-joist spacing check while keeping the entered count as controlling.
- Two blocking rows + two extra pieces produced 26 pieces; at 2 fasteners per block it reported 52 fasteners and five 8 ft stock boards.
- Fractional joist count, fractional row count, fractional extra blocks, fractional fasteners, >50% waste, negative optional run length and negative optional stock price each returned the expected specific validation message.
- No mismatch was identified in these representative results.

### Paver Edge Restraint Calculator — mobile 390×844
- Default 20 ft × 12 ft rectangle with 12 ft already restrained produced:
  - 52 ft open edge,
  - 7 × 8 ft edging sections,
  - 52 spikes,
  - 5% edging allowance and 56 ft purchase length.
- Negative already-restrained edge, negative curved edge, 51% waste and negative optional price each returned the expected validation message when each scenario was run from clean default inputs.
- An initial combined test carried a negative curved-edge value into later checks; it was reset to clean default input between cases and all four independent checks passed. This was test-sequence state carry-over, not a product defect.

### Sod Staple Calculator — mobile 390×844
- Default sample: 44 staples, 1 × 100-staple package, 40 base staples before 10% allowance.
- Metric mode retained the same 44-staple result.
- Adding 10 ft edge and 10 ft seam produced 66 staples, consistent with 40 base + 10 edge + 10 seam = 60 before 10% allowance.
- Negative edge, negative seam, >100% extra allowance and fractional package size each returned the expected validation message.
- No mismatch was identified in these representative results.

### Tool-page sample coverage now complete
- The central catalog has 20 live tool entries.
- At least one representative live-browser interaction/sample has now been run against **all 20/20 tool pages**:
  - Aspect Ratio; Business Hours; Paver Edge Restraint; Deck Joist Blocking; Sod Staple; Find & Replace; Word Counter; Case Converter; Remove Line Breaks; Duplicate Line Remover; Text Cleaner; Conduit Fill; Wire Size; Paint; Fence; Gravel; UUID; Pilot Hole; Time; Significant Figures.
- This closes the earlier sample gap for Deck Joist Blocking, Paver Edge Restraint and Sod Staple.
- Main branch has 12 dedicated tool-page browser regression files, covering Aspect Ratio, Business Hours, Paver Edge, Deck Joist Blocking, Sod Staple, Conduit Fill, Wire Size, Paint, Fence, Gravel, Time and Significant Figures.
- Eight tool pages do not yet have individual page-level browser regression files: Find & Replace, Word Counter, Case Converter, Remove Line Breaks, Duplicate Line Remover, Text Cleaner, UUID and Pilot Hole. They have representative manual checks recorded above, but should receive automated tests over time.
- A live sample is not exhaustive proof of every unit, option, browser, assistive technology or edge case. The 20/20 claim means each tool's primary workflow was manually sampled in a live browser during this audit.

### Exact GitHub Actions CI failure — confirmed
- Latest audit PR head at the start of this phase: `07a671af3da03bc3514da01257890e5e574e3a02`.
- Foundation Check run: **failed** at `Validate future-ready public tool catalog contract`; prior `validate-foundation.mjs` step passed (20 catalog tools validated). The remainder of the workflow was skipped.
- Job log confirms:
  - `scripts/validate-platform-contract.mjs` executes `tools-data.js` using `vm.runInNewContext(catalogSource, { window: {} })`.
  - `tools-data.js` assigns catalog data to `window.UTILITY_TOOLS`, then at lines 36–50 runs an AdSense-loader IIFE that calls `document.getElementsByTagName` at line 41.
  - Node VM sandbox defines `window` but not `document`, so execution stops with `ReferenceError: document is not defined` before any engine or browser tests run.
- This is a confirmed test-harness / shared-script side-effect bug, not proof that the 20 catalog records or each calculator formula are invalid.
- Safe remediation recommendation for a separate preview-only PR:
  1. Prefer moving AdSense script injection out of the data-only `tools-data.js` and into a separate browser-only loader that pages include deliberately; or, as a smaller compatibility fix, guard the loader so it does not execute when `document` is unavailable.
  2. Keep the catalog assignment independent of analytics/ads/UI side effects.
  3. Rerun the complete Foundation Check and ensure all previously skipped engine/browser tests execute, not just that the contract validator passes.
- Do not implement this during the audit or merge a fix to main without explicit user review/approval.

### Cloudflare deployment workflow — exact PR-event behavior verified
- Workflow source `.github/workflows/cloudflare-production-deploy.yml` triggers on both push to `main` and pull requests targeting `main`.
- On `pull_request`, the `validate-config` job runs `wrangler deploy --dry-run`; the `deploy` job condition is false and is skipped.
- Latest PR #73-associated Cloudflare workflow run:
  - `validate-config`: completed successfully.
  - `deploy`: **skipped**.
- Therefore the completed Cloudflare workflow run marked “success” did **not** deploy to production. This corrects any ambiguity caused by the overall workflow name/status: the actual production deployment job did not execute.
- No production deploy occurred from this audit PR run. Future merge/push to `main` is a different event and may trigger the actual production deploy workflow. Continue to require explicit approval before merge.

## 40. Final evidence-based priority plan — 2026-11-15

This is the recommended order for the next implementation phase. All product changes must be made in a separate preview/staging branch, checked on desktop/mobile and reviewed by the user before any merge/deploy.

### P1 — Restore the automated safety net
- Isolate the AdSense loader from the shared tool catalog script (or add a safe browser-only guard) so `validate-platform-contract.mjs` can load catalog data in Node without a DOM.
- Rerun Foundation Check end-to-end. The goal is not only a green contract step; it is to prove the skipped unit and browser tests actually execute.
- Keep the PR-triggered Cloudflare dry-run separate from the actual main-branch production deploy.

### P1 — Correct reproduced fixed-feedback overlap
- Adjust the fixed Report a Problem control so it does not cover active inputs at the relevant scroll positions on Business Hours Calculator (mobile and desktop) and Remove Line Breaks (mobile).
- Do not remove the control globally without an alternative. Check that it remains accessible and does not collide with Fence/Gravel or other templates.
- Required regression viewports: 390×844 mobile, 1365×900 desktop, initial viewport and lower-form scroll positions.

### P2 — Resolve current brand/share mismatch
- Replace `social-preview.png` artwork showing “Utility Platform” with the current ZemTools name, current Z mark and current visual system.
- Verify Open Graph and Twitter metadata still point to the corrected image after preview deployment. Do not redesign the already-working main header as part of this task.

### P2 — Verify advertising state before touching ads configuration
- In the AdSense account, check the ZemTools site status, Auto ads/ad-unit state, ads.txt status and the exact seller record Google expects.
- Only add/modify `ads.txt` after the exact account-provided seller record is known; do not invent one.
- Reconcile the Privacy Policy's “advertising is not currently enabled” statement with the actual account/script/ad-serving setup. A publisher script alone does not prove that an ad is successfully served, so use account status and live rendered ad behavior as evidence.
- Do not switch on new ads or change consent configuration as part of a technical audit.

### P2 — Fill page-level automated regression gaps
- Add dedicated browser regression tests for the eight pages currently lacking their own test file: Find & Replace, Word Counter, Case Converter, Remove Line Breaks, Duplicate Line Remover, Text Cleaner, UUID and Pilot Hole.
- Keep the 20/20 manual sample checks as a baseline; automate the main workflows and invalid-input cases for repeatability.

### P2/P3 — Measurement and analytics verification
- When Google PageSpeed quota or a reliable approved service is available, capture mobile and desktop PSI/Lighthouse and Core Web Vitals; do not use the current single-run browser timings as a substitute.
- Review GA4 event-level data/debug output to verify tool-use events such as calculation, copy and download are firing without sending calculator input values. Keep Pakistan excluded from the SEO/analytics analysis.
- Revisit paid keyword volume/KD/CPC and backlink research only when a valid research credit/connection is available; do not infer paid metrics from impressions or average positions.

### P3 — Accessibility and broader crawl
- Run a repeatable WCAG/axe check across page templates, then manually test keyboard navigation, focus visibility, labels, error announcements and zoom/reflow.
- Use a fully provisioned crawler for broader discovery of orphan URLs outside the sitemap-rooted 31-page graph if that remains useful. Current crawl evidence already verifies all 31 sitemap URLs and all 30 legacy alias destinations; do not reopen completed route checks without new evidence.

### Final audit status / handover
- All 20 tool pages received at least one representative live-browser sample. Main has 12 page-specific browser regression files; their full CI execution is currently blocked by the AdSense side effect in `tools-data.js`.
- The CI failure is now precisely attributed to `document` being undefined in Node VM at `tools-data.js:41`. The Cloudflare PR event validated config successfully and skipped the actual deploy job; no production deployment occurred.
- External/account items remain unverified: AdSense account status, official PSI/Lighthouse/CrUX, paid keyword/backlink metrics, and exhaustive WCAG conformance.
- The evidence-based next implementation order is P1 CI isolation, P1 feedback-button overlap, P2 social preview, P2 AdSense/privacy reconciliation, P2 automated tests for eight pages, then measurement/accessibility/crawl work as access permits.
- No website code, CSS, JavaScript, analytics, ads, routes, redirects, SEO metadata or production settings were modified in phase 11. Only the canonical audit log was updated on the audit branch.
- PR #73 remains open/unmerged. Do not merge without explicit user approval because a push to main is eligible for the separate production deployment job.


---

## 2026-11-15 — CI repair preview work (PR #74)

### User direction and safety
- User said "Ok go" after the comprehensive baseline audit handover. Work continued from the saved prioritized plan, starting with the P1 CI blocker.
- All changes are on feature branch `fix/ci-node-dom-stub-2026-11-15` and PR #74. **PR #74 is open and unmerged.**
- No production deployment, merge, live UI change, calculator logic change, analytics change, AdSense publisher configuration change or SEO metadata change was authorized or performed.
- The Cloudflare PR workflow has passed `validate-config` and skipped its `deploy` job. This is CI validation, not a production deployment.

### PR #74
- URL: https://github.com/saqibali49005-ship-it/utility-platform/pull/74
- Branch: `fix/ci-node-dom-stub-2026-11-15`
- Latest commit: `a60ec40759ac4ddffbc3c32fe3f71e458ee8198a`
- Base: `main` at `9ea0c75cc59e300578a61bad2b9c567eb40d46bd`
- Four CI/test-only files changed:
  1. `.github/workflows/foundation-check.yml`
  2. `scripts/validate-platform-contract.mjs`
  3. `scripts/validate-site-name.mjs`
  4. `tests/math-science-category.browser.mjs`

### Changes made — preview branch only
1. **Node VM DOM stub:** the platform contract validator now provides the minimal `document` surface touched by the AdSense loader in `tools-data.js`. The production catalog/AdSense code itself is unchanged.
2. **JSON-LD graph support:** the homepage site-name validator now traverses JSON-LD `@graph` nodes, matching the existing homepage's Organization + WebSite graph. Homepage JSON-LD and Open Graph metadata were not changed.
3. **Playwright runner compatibility:** Foundation Check is pinned to `ubuntu-24.04` because the installed Playwright 1.56.1 build does not support the newly selected `ubuntu-26.04` runner. Chromium installation now succeeds on the pinned runner.
4. **Math & Science browser test selectors:** the test now waits for the existing shared header rendered by `master-ui.js` and uses its actual `#toolHeaderSearch`, `#toolHeaderSearchPanel`, `#toolHeaderMenu` and `#toolHeaderMenuPanel` selectors. Only the regression test changed; header implementation and page markup were not changed.

### CI evidence and iterations
- Run #977, ID `43661954134`, initial Node stub:
  - Foundation catalog check, platform contract and all three engine unit tests passed.
  - Site-name validator then failed because it did not traverse the homepage's existing JSON-LD `@graph`.
- Run #978, ID `43662028350`, after JSON-LD validator update:
  - Foundation, contract, three engine unit tests and site-name validator passed.
  - Playwright Chromium installation failed because Playwright 1.56.1 does not support `ubuntu26.04-x64`.
  - Cloudflare run #180 validated config successfully and skipped deployment.
- Run #979, ID `43662091933`, after Ubuntu 24.04 pin:
  - Foundation, contract, engine unit tests, site-name validator, Playwright installation, Chromium installation and local server startup passed.
  - Aspect Ratio browser checks: 9 passed, 0 failed.
  - Time Calculator browser checks: 8 passed, 0 failed.
  - Math & Science category checks: 5 passed, 2 failed because the test used stale `#mathHeaderSearch` and `#mathHeaderMenu` selectors that are no longer in the rendered shared header.
  - Cloudflare run #181 validated config successfully and skipped deployment.
- Run #980, ID `43662271627`, after updating Math & Science regression test:
  - Foundation catalog validation, platform contract, all three engine unit tests, site-name validator, Playwright installation, Chromium installation, and local server startup: **passed**.
  - Aspect Ratio browser checks: **9 passed, 0 failed**.
  - Time Calculator browser checks: **8 passed, 0 failed**.
  - Math & Science category browser checks: **passed** (all seven checks; including shared-header search/menu).
  - Sitewide responsive and Home navigation browser audit: **in progress** at last check.
  - Remaining GA4 tracking, SEO/internal-link, Fence, Wire Size, Conduit Fill, Gravel, Significant Figures, Paver Edge, Deck Joist Blocking, Sod Staple, Paint and Business Hours browser checks had not yet run at last check.
  - Cloudflare run #182, ID `43662271625`: `validate-config` **success**; actual `deploy` job **skipped**.

### Current status and exact next action
- **CI blocker:** original `document is not defined` issue is resolved on PR #74 and the contract validator now passes.
- **PR #74 overall:** In Progress / CI still running. Do not describe Foundation Check as fully green until run #980 finishes with a final successful conclusion.
- **Production status:** no merge and no production deployment. PR #74 remains open and requires explicit approval before merge.
- Exact next action: check run #980 to completion, inspect every failing browser test (if any), and keep fixes limited to verified test harness mismatches or genuine reproducible defects. Do not change production code or deploy as part of this work.
