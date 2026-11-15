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
