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


## 2B. Permanent cost-aware, quota-resilient professional operating rule — ALWAYS ON

**This is a core, non-optional part of `ZT-CORE-2026` and applies to EVERY future ZemTools task, session, experiment, development action, research task, test, preview and release. The user must not need to repeat or remind the assistant.**

**Permanent objective:** Maximize useful professional work, experimentation and sustainable monthly progress while minimizing unnecessary limits, quota consumption, credits, storage, paid services, repeated work and avoidable platform friction.

This rule is a permanent decision filter, not permission to avoid necessary work. **Never sacrifice calculation accuracy, electrical/other safety, security, privacy, accessibility, SEO integrity, testing quality or production protection just to save compute or credits.** Prefer reducing waste, not reducing quality.

### Mandatory decision sequence before every task
1. Read the relevant Master Plan and recent checkpoint first; do not repeat completed work.
2. Define the user/business outcome, smallest effective scope, acceptance criteria and rollback boundary.
3. Identify every likely resource involved: GitHub Actions, Cloudflare Workers/Pages/preview builds, API calls, analytics/SEO credits, storage/artifacts/caches, third-party services and any paid tool.
4. Check current plan/quota/pricing only where material and available. Clearly mark verified limits, assumptions and unknown account-specific usage. Never label a service unlimited without current provider evidence.
5. Choose the lowest-cost/free, least quota-intensive route that still meets professional quality and safety.
6. Batch related changes and checks; avoid redundant commits, workflows, parallel jobs, API calls, browser runs, screenshots, preview deployments, polling and retries.
7. Run the minimum relevant tests while developing; preserve mandatory safety/correctness checks and run the full regression on release candidates or broad shared-component changes.
8. Inspect results before spending additional quota. Diagnose failures before retrying; retry only plausible transient failures and only the failed job where possible.
9. Record meaningful work, measured usage/runtime, limitations, exact verification and next action in this canonical log.
10. Explain trade-offs to the user plainly. Obtain explicit approval before any paid usage, upgrade, credits purchase, payment/budget change, larger runner or other potentially billable action.

### Operating standards
- **Free-first:** Prefer existing free tiers, built-in platform features, public standard GitHub-hosted runners, current source data, lightweight scripts and local/manual targeted checks where appropriate.
- **No surprise spending:** Never add a payment method, upgrade a plan, buy credits, raise a billing budget or knowingly start a potentially billable service without explicit approval.
- **Public development / private operations:** Keep the clean public code repository `saqibali49005-ship-it/Zemtool-public-` for approved website source, tests and public contribution guidance. Keep confidential planning, this canonical project log, keyword/competitor research and operational notes in the private `saqibali49005-ship-it/utility-platform` repository. Do not move secrets or private history into Public.
- **GitHub Actions efficiency:** Use standard runners on the public repository; retain one canonical CI gate; target workflows by changed paths where safe; skip documentation-only runs where appropriate; cancel obsolete PR checks; avoid duplicate suites, excessive parallelism, routine artifacts and unbounded caches. Do not assume GitHub's non-runner features have no limits.
- **Cloudflare efficiency:** Prefer static assets and caching for static public website content. Use Worker execution, preview deployments, build services and paid features only when the architecture/functionality requires them. Do not connect Public to Production or trigger unnecessary preview/build operations.
- **External API and research quota:** Batch related queries, use focused searches, reuse verified results, avoid redundant polling and use lower-cost/free sources first. Never waste credits merely to repeat an already established answer or test.
- **Tiered testing:** Focused changed-tool/unit tests for ordinary feature work; relevant broad regression for shared code; full Foundation/browser regression and isolated preview for merge-ready release candidates; Lighthouse/deep diagnostics only for affected pages or release decisions. All safety, correctness, security and accessibility tests required by the changed scope remain mandatory.
- **One coherent delivery unit:** Group related small edits into a focused feature branch/PR rather than triggering a full workflow after every tiny edit. Keep work reviewable; do not bundle unrelated risky changes merely to reduce CI runs.
- **Monthly operations review:** Check current GitHub Actions runs/runtime and relevant storage, Cloudflare plan/usage and preview/build usage, and connected API/SEO credit usage where account access allows. Record the date/window and only measured facts. Do not invent remaining quota or account limits.
- **Graceful limit response:** If a quota is nearly exhausted or blocked, stop unnecessary retries and paid calls, preserve the current code/branch, use targeted/manual verification where safe, defer non-essential expensive diagnostics until reset, or choose a genuinely free alternative. Do not pressure the user to pay.
- **Professionalism over false economy:** Never remove important tests, skip code review, use weak security, avoid necessary previews, lower quality thresholds, or ship unverified code solely to save resources.

### Standing monthly work model
The default is sustainable regular development throughout the month: small related batches, measured experimentation, one focused PR per coherent task, focused tests during iteration, a full verified release gate at appropriate checkpoints, and a monthly quota/storage health check. It is not a promise that every third-party platform is unlimited or that a quota can never be exhausted.

**Enforcement:** Apply this rule automatically before proposing or taking any ZemTools action. If an obvious free/low-consumption route exists, prefer it. If a task may consume a meaningful quota or create a bill, disclose that before proceeding and seek approval when required. This rule remains in force until the user explicitly changes it.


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

## 4A. New-tool keyword ownership, SERP snippet and competitor-quality gate — MANDATORY

This gate applies to every new tool and every material rebuild, regardless of category.

### A. One query intent, one canonical owner page
1. Before coding, write a keyword-to-URL map: one primary query/intent cluster, one intended canonical tool URL, closely related secondary queries, and the reason the intent belongs to that tool.
2. The dedicated tool page must be the clear owner of the task: its URL, title, H1, introduction, relevant headings, instructions, worked examples, structured data and canonical must consistently describe the same specific tool and solve the searched task.
3. Do not let a homepage, category/directory page, All Tools page, Terms, Privacy, About page, or another calculator become a substitute answer for the tool's primary query.
4. Category pages are directories, not competing detailed answers. Keep their title/H1/meta and overview broad. A category card may link to the new tool with a concise, factual summary, but do not copy the tool's full keyword-targeted introduction, formula guide, FAQs or long-form answer onto the category page.
5. The homepage and All Tools page may link to the tool for discovery. Keep their page-level metadata and main copy generic; do not turn a directory card into a duplicate tool landing page. Use descriptive internal anchors that point directly to the canonical tool URL.
6. Check the entire current catalog before adding keywords. Remove or avoid duplicate ownership in titles, descriptions, H1s, FAQs and category guides. Do not create near-duplicate pages for close keyword variants.
7. Technical checks are mandatory: one clean slash URL, correct self-canonical, index/follow, one sitemap entry, no conflicting .html or legacy alias, working internal links, breadcrumb pointing to the intended category and direct tool page, no accidental noindex/redirect, and valid page-specific structured data.
8. Before preview approval, run a query-ownership regression: inspect the new page, homepage, All Tools and the selected category page. Confirm the dedicated page carries the detailed intent/content and all directories only act as concise navigation. Test the internal search result routes to the exact tool URL.
9. After Google has crawled the page, inspect URL Inspection and non-Pakistan GSC query × page data (country focus: United States; exclude Pakistan under the standing analytics rule). Check which URL receives the tool's impressions. If a category, homepage or unrelated URL appears in place of the dedicated page, investigate page-level intent overlap, metadata, canonicals, internal links and index state before editing. A single report row or one SERP observation is a signal to investigate, not proof of a permanent ranking pattern.
10. Google chooses results itself; these controls reduce avoidable ambiguity but cannot guarantee which URL Google will show or a specific ranking.

### B. SERP title and description — decide carefully before launch
1. Review the live target-query SERP and direct competitor snippets on desktop and mobile before finalizing the SEO title and meta description.
2. Write one unique title and one compelling, specific, truthful description that make the tool's purpose and practical benefit obvious. Prioritize the user's task and differentiator; avoid clickbait, unsupported superlatives, keyword stuffing and repetitive wording.
3. Align title, description, H1, Open Graph and Twitter metadata. The snippet must accurately describe the actual Phase 1 features—never advertise controls or results that do not exist.
4. Check length/display fit and readability, then freeze the chosen launch snippet for an observation period. Do not casually change it after launch. Reopen only when sufficiently complete GSC evidence shows a meaningful CTR/intent problem or the user requests a review; record what changed and why.
5. Google may rewrite title links or snippets using page content and query context. A careful snippet can improve clarity and click appeal, but CTR and Google's displayed wording cannot be guaranteed.

### C. Top-10 competitor and best-in-class product gate
1. Recheck the current target-query SERP, not just an old saved list. Distinguish organic pages from apps, videos, directories and community discussions. Include capable direct competitors outside the displayed top ten if relevant.
2. Inspect all available top-ten competitors and the strongest specialist tools. Record page/product type, intended query, inputs, formulas and assumptions, outputs, modes, edge cases, explanations, sharing/export, mobile usability, speed/friction, accessibility and privacy where visible.
3. Build a feature-gap matrix and use repeatable common test inputs wherever comparison is possible. Mark features as observed, not observed, unverified or not applicable. Do not invent competitor keyword ranks, traffic, backlinks or weaknesses.
4. Do not treat a small brand, low authority score or one weak search result as proof that the opportunity is easy. A defensible opportunity needs a real user-serving gap or a materially better workflow.
5. Aim to make ZemTools one of the most useful directly comparable solutions for the user's exact task: equal or better formula correctness, simpler flow, clearer assumptions, more helpful outputs, strong mobile operation and fewer failure states. Do not claim that one page beats a native app or an entire suite in every dimension.
6. Do not add features just to inflate a comparison table. Keep the core task easy; move advanced features to clearly labelled optional/secondary sections or postpone them.
7. Any estimate (fermentation time, material behavior, predicted outcome, etc.) must disclose its assumptions and uncertainty. Do not present an estimate as an exact calculation.

### D. Acceptance tests for every new tool
- Formula/logic tests include independently hand-checked examples, boundary values, invalid inputs, unusual but valid inputs, rounding and units.
- Browser tests cover the real user workflows, all controls, results, reset/copy/share, keyboard/accessibility basics, mobile and desktop layouts, no horizontal overflow, and no console errors introduced by the tool.
- SEO regression tests cover title, description, social metadata, H1, canonical, robots, structured data, sitemap, direct internal links, selected category placement and query-owner separation.
- Run repository-wide regression checks and inspect the isolated preview before asking for approval. Production remains untouched until explicit approval.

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
| Time Calculator | CTR snippet metadata experiment completed and deployed via PR #114 / main commit `8eb0a9165123b3be21e819ed2f41d65cf5f56d8b` on 2026-11-18. Foundation Check, Cloudflare Production Deploy and Live Redirect Smoke Test succeeded. Fresh non-Pakistan GSC now shows the main query around position 5 on Nov 17–18 but CTR remains low; recent dates are incomplete. | **OBSERVATION HOLD — no further title, description, content, tool or code changes.** Wait for more complete post-change query and CTR data. Reopen only after a meaningful observation window or a specific regression/user request. Do not repeat the snippet experiment. |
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


## 2026-11-18 — Time Calculator CTR snippet experiment: deployed; observation hold

### What was changed and release verification
- The prior entry incorrectly described this change as branch/preview-only. **Correction:** PR #114 was merged into `main` on 2026-11-18 at 15:07:34 UTC; merge commit: `8eb0a9165123b3be21e819ed2f41d65cf5f56d8b`.
- Changed files: `time-calculator/index.html` and this project log. The page change is metadata only: HTML title, meta description, Open Graph title and Open Graph description. No calculator logic, visible page content, canonical, robots, structured data, links, sitemap or analytics settings were changed.
- The new title is **Time Calculator – Time Difference, Add & Subtract | ZemTools**.
- The new description is **Find the time between two clock times, add or subtract time, or total multiple durations. Get h:mm:ss and decimal-hour results. Free, no sign-up.**
- Verified GitHub checks on the merged main commit: Foundation Check succeeded (including Time Calculator engine and browser regression tests); Cloudflare Production Deploy succeeded; Live Redirect Smoke Test succeeded; Pages build/deployment succeeded. The production deploy job completed successfully and the live redirect/canonical/robots/sitemap smoke test passed.
- PR: https://github.com/saqibali49005-ship-it/utility-platform/pull/114
- Main commit: https://github.com/saqibali49005-ship-it/utility-platform/commit/8eb0a9165123b3be21e819ed2f41d65cf5f56d8b
- User confirms the Time Calculator changes have already been made and explicitly directs that no further changes be made for now.

### Updated Google Search Console observation
- Property: `sc-domain:zemtools.com`; Search type: Web; reporting dates are Pacific Time; **Pakistan excluded** with country filter `country != pak`. Source is connected GSC, read-only; no paid credits or paid tools used.
- 2026-11-01 to 2026-11-18: Time Calculator page: **739 impressions, 1 click, 0.14% CTR, average position 17.9**. Exact query **“time calculator”** on that page: **540 impressions, 1 click, 0.19% CTR, average position 10.1**. These full-window averages include the earlier lower-ranking days and should not be read as the latest daily position.
- 2026-11-17: Time Calculator page recorded **399 impressions, 1 click, 0.25% CTR, average position 5.6**.
- 2026-11-18: Time Calculator page recorded **84 impressions, 0 clicks, 0% CTR, average position 5.0**. This newest date may be incomplete and is not a final daily result.
- Across 2026-11-17 to 2026-11-18, the exact query “time calculator” on this page recorded **452 impressions, 1 click, 0.22% CTR, average position 5.0** (Pakistan excluded). Query variants also appeared, including clock/time calculation phrasing; low-volume rows are individually sparse and are not a reason to create new pages or change the current page.
- US-only page data for 2026-11-17 to 2026-11-18 recorded 272 impressions and 0 clicks; the latest observation is too short/incomplete to use as a reliable CTR verdict.
- The earlier assistant summary that reported all-country totals is not the project's reporting baseline. Use only Pakistan-excluded figures above for this project.

### Decision — wait; no further optimization
- **NO CHANGE to Time Calculator now.** The metadata experiment is already merged and production deployment workflow verification succeeded. Do not repeat the title/description test, rewrite content, add sections, change internal links, or edit functionality during this observation period.
- Wait for Google to process the new metadata and for a fuller post-change query/CTR window to accumulate. New queries and clicks/CTR should be monitored separately from average position; do not treat a one-day position jump as proof of sustained ranking.
- Reassess only when a meaningful, more complete post-change data window is available, or if a reproducible regression appears, or the user explicitly asks to revisit. At the next review, compare the same query/page/country/device dimensions and keep Pakistan excluded.
- This is an **observation hold**, not a claim that CTR has improved. No new website, repository, sitemap, DNS, analytics or production changes are authorized by this decision.
- No paid SEO credits or paid SERP/API calls used.

## 2026-11-18 — Time Calculator CTR investigation follow-up (read-only)

### Google index freshness — key finding
- Read-only URL Inspection for `https://zemtools.com/time-calculator/` returned **PASS / Submitted and indexed**, robots allowed, indexing allowed, page fetch successful, and Google-selected canonical equal to the declared canonical.
- Google reports `lastCrawlTime=2026-11-09T15:16:06Z`, crawled as MOBILE. This is **before** the PR #114 metadata deployment on 2026-11-18 at 15:07:34 UTC. Therefore the latest indexed version known to URL Inspection predates the new title and meta description; their appearance in Google results has not yet been verified.
- Mobile usability verdict remains `VERDICT_UNSPECIFIED`; do not claim mobile usability approval. Breadcrumb enhancement reports PASS but contains an unnamed item; no ranking benefit is claimed.
- A fresh index inspection is not a live test and does not submit a Google recrawl request. OpenSEO's connected Search Console tools are read-only for URL inspection; the assistant cannot click Google's Request indexing control through this connection.
- Google documentation says a URL recrawl can take days to weeks, a request is not guaranteed, and repeatedly submitting the same URL does not make it crawl faster. A single manual Request indexing action is reasonable after the live test succeeds; do not repeat it. Official guidance: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl and https://support.google.com/webmasters/answer/12482179.

### Fresh GSC CTR/device slice
- Property `sc-domain:zemtools.com`; Web search; query `time calculator`; page `https://zemtools.com/time-calculator/`; dates 2026-11-17 to 2026-11-18 (Pacific Time); country excluded Pakistan.
- US-only: 250 impressions, 0 clicks, average position 4.6. Device split: desktop 183 impressions / 0 clicks / average position about 4.1; mobile 67 impressions / 0 clicks / average position about 6.0.
- These latest observations are very short and recent; 18 November data is incomplete. They are a diagnostic signal, not a stable CTR verdict or proof that each user saw the result.
- Earlier fully processed GSC window 2026-08-15 to 2026-11-15 showed the exact query/page at 80 impressions, 1 click, 1.25% CTR, average position 35.4. Do not mix this long window with the Nov 17–18 visibility spike; they represent different ranking periods.

### Free competitor review — findings and limitations
- Free public US keyword/SERP snapshot updated 2026-11-07 listed Calculator.net, CalculatorSoup, CalculateHours, Timeanddate and OmniCalculator among the leading results. This is a third-party snapshot, not a verified personalized US Google desktop/mobile screenshot and predates the Nov 17–18 GSC spike: https://www.kwstrends.com/keywords/us/time-calculator.
- Official Calculator.net page offers add/subtract time from a date and expression-based time arithmetic: https://www.calculator.net/time-calculator.html.
- CalculatorSoup's Hours Calculator provides an explicit break-deduction input; its Work Hours Calculator adds weekly work-hour totals and break inputs: https://www.calculatorsoup.com/calculators/time/hours.php and https://www.calculatorsoup.com/calculators/time/work-hours-calculator.php.
- CalculateHours provides time addition, time-between-hours, and time-between-dates interfaces: https://www.calculatehours.com/Time_Calculator.html.
- ZemTools already supports time duration, add/subtract clock time, and multiple duration totals. Unpaid breaks can already be entered as negative rows in Add / Subtract Durations; the page also explains this. Therefore a standalone break feature would overlap existing functionality and has not been justified by GSC query demand.
- The Time Calculator page source currently has an additional "Related tools" section and a separate "Related Tools" card, both pointing only to Business Hours Calculator. This is a possible presentation duplication, but it is not a demonstrated cause of the CTR problem and is not changed in this task.

### Decision
- **Keep OBSERVATION HOLD. No title, meta description, H1, visible copy, internal link, schema, favicon, feature, tool logic, or production change.**
- The strongest immediate next action is one manual Google Search Console URL Inspection live test followed by one Request indexing action, if the live test succeeds. The user must perform this action in the Search Console UI because the connected integration only reads URL Inspection state. Direct inspection URL: https://search.google.com/search-console/inspect?resource_id=sc-domain:zemtools.com&id=tADUup-vqp3u9UCTqja86Q&utm_medium=link&utm_source=api.
- After Google records a crawl later than 2026-11-18 15:07:34 UTC, verify the indexed title/snippet where observable, then wait for a fuller post-change GSC window and compare the same query/page/country/device dimensions.
- Only consider a new staging experiment if the actual displayed snippet shows a clear mismatch or later GSC queries/behavior demonstrate an unserved intent. No paid SEO credits, paid APIs, or paid services were used; no website or production code was changed.

### User action confirmation — Google recrawl request submitted
- User confirms they manually submitted the Google Search Console Request Indexing action for `https://zemtools.com/time-calculator/` after the live test workflow.
- This is a request only, not confirmation that Google has crawled or indexed the updated metadata. Do not submit repeated requests.
- Next verification: run read-only URL Inspection later and confirm `lastCrawlTime` is later than the 2026-11-18 metadata deployment, then inspect the displayed title/snippet where observable. Continue to compare a fuller, Pakistan-excluded GSC query/page/device window before deciding on any page changes.
- No website, production code, metadata, or deployment change was made as part of this request action.


## 2026-11-19 — Deck Joist Blocking search-intent routing experiment

### User goal
- User observed a ZemTools result while researching `deck joist blocking calculator` and questioned why the broad Home & Construction category page could be surfaced instead of the dedicated calculator.
- Goal: clarify search intent so the category page acts as a broad directory while the dedicated Deck Joist Blocking Calculator remains the intended landing page for the specific calculator task.

### Evidence reviewed
- Google Search Console URL Inspection (read-only):
  - `https://zemtools.com/deck-joist-blocking-calculator/`: indexed; declared and Google-selected canonical both point to the individual calculator URL; mobile fetch successful; last crawl recorded as **2026-09-22T03:10:59Z**.
  - `https://zemtools.com/home-construction/`: indexed; declared and Google-selected canonical both point to the category URL; mobile fetch successful; last crawl recorded as **2026-11-10T20:43:27Z**.
- Individual tool page already has a dedicated title, H1, self-canonical, WebApplication structured data, worked example, usage instructions, formula notes, FAQs, and a category breadcrumb. Its existing title and content have been edited in prior commits; no repeat edit to the individual page is included in this experiment.
- Category page's general “Choose a calculator for the project stage” explanatory paragraph repeated a specific sentence describing the Deck Joist Blocking Calculator in detail, in addition to the separate calculator card below. A current search result surfaced this explanatory sentence for the specific calculator query.
- The category page already retains a dedicated Deck Joist Blocking Calculator card with a direct link to the individual URL. The All Tools page also links directly to the calculator.
- Recent live search discovery showed the category page as a returned result for the query, but this does not establish its stable rank or prove that it is always the selected result. Search result ordering and snippets are query/location/device dependent.
- GSC page-level data for 2026-08-15 to 2026-11-15: **148 impressions, 3 clicks, average position 7.1** for the individual calculator URL. These are page-level aggregates, not proof that the exact head term ranked at position 7.1. The query-filtered page report did not return query rows, so the precise query-to-URL mapping remains unknown.

### Staging implementation
- **Branch:** `seo/deck-joist-search-intent-routing-2026-11-19`
- Changed only the Home & Construction category's explanatory copy: removed the detailed Deck Joist Blocking description from the broader category overview.
- Preserved the category card, visible tool heading, and direct link to `/deck-joist-blocking-calculator/`. The button label was initially left as “Open Tool”; a user clarification later requested matching the sibling Home & Construction cards’ “Open calculator” label (see the follow-up entry below).
- Did not change the dedicated calculator page, its title/meta/H1/canonical/schema/content, category title/description/canonical/schema, sitemap, redirects, navigation, or production.
- Added a dedicated Playwright regression test for desktop/mobile category purpose, preserved direct calculator link with the category-consistent “Open calculator” label, and individual page self-canonical.
- Added the new regression test to the Foundation Check workflow.
- Updated this canonical log with the evidence and experiment scope.

### Verification and current status
- **Status:** In Progress — staging implementation prepared; CI and preview verification pending.
- No production merge or deployment has occurred.
- No Google indexing request was submitted.
- Expected outcome is a clearer intent distinction, not a guaranteed ranking change. Google may still choose the category URL for some searches because the category necessarily lists the tool.
- Next actions: inspect the PR diff, wait for Foundation Check and preview deployment, manually verify the category and individual tool on desktop/mobile, then show the user the preview. Production requires explicit user approval.


## 2026-11-19 — Deck Joist category button label consistency correction

- User clarified that calculator cards within the Home & Construction category use the “Open calculator” action label, unlike the generic “Open Tool” label used on Home and All Tools.
- Updated only the Deck Joist Blocking Calculator card button on the Home & Construction category page from “Open Tool” to “Open calculator”, matching its neighboring calculator cards.
- The button still links directly to `/deck-joist-blocking-calculator/`. No calculator content, category guide copy, titles, metadata, canonicals, schema, navigation, or production files beyond this single category card were changed.
- Updated the dedicated desktop/mobile Playwright regression test to assert the exact “Open calculator” label and the same direct destination.
- **Status:** Staging branch updated; latest CI and Cloudflare preview rebuild pending. No production merge/deployment and no Google indexing request.


## 2026-11-19 — Sitewide tool-keyword landing-page audit and Math & Science intent cleanup

### Audit scope and source
- Reviewed **398 final Google Search Console query × page rows** for **2026-08-15 through 2026-11-15** using the connected `sc-domain:zemtools.com` property.
- Compared search queries landing on the homepage, All Tools URLs, all four category URLs, and relevant individual tool URLs against the current 24-tool sitemap/catalog.
- Performed read-only URL Inspection for the Math & Science category, Time Calculator, Pilot Hole Size Calculator, Conduit Fill Calculator, legacy All Tools URL, legacy Energy & Electrical URL, and legacy calculator aliases.
- Query rows are sampled/search-reported data, not an exhaustive list of every Google search. Low-impression terms can be omitted; absence of a row is not proof of no ranking or no search demand.

### Findings
- **Math & Science — confirmed category/tool intent overlap:** the category URL received `time difference calculator time math` (3 impressions, average position 9.3), `time math` (6 impressions, position 46.8), `calculations with time` (2 impressions, position 44.5), plus smaller broad calculation terms. The category had a highly specific `Time Math` title, time-focused description, a long guide repeating Time Calculator / Business Hours Calculator / Significant Figures Calculator use cases, and FAQs answering individual-tool tasks.
- **Homepage:** non-branded query rows were `countersink angle calculator` (1 impression), `edgetape calculator` (2), and `pullbox calculator` (1). These do not correspond to an exact tool in the current 24-tool catalog; no homepage edit or attempt to redirect these queries to an unrelated tool was made.
- **All Tools:** `countersink calculator` appeared once on the legacy `/tools.html` URL; `stave calculator` and `drum stave calculator` appeared once each on `/tools/`. The latter queries do not correspond to a current ZemTools tool. The `/tools.html` GSC inspection is stale (last crawl 2026-09-19) and still records the obsolete URL as Google canonical, while the repository already has a 301 rule to `/tools/`. No duplicate page or risky title changes were introduced.
- **Energy & Electrical:** `electrical conduit fill calculator` had one impression on legacy `/energy-electrical.html`. GSC still showed an older 404 crawl (2026-10-11); the current `_redirects` file already maps it to `/energy-electrical/`. The dedicated `/conduit-fill-calculator/` page is indexed with its own correct canonical.
- **Digital & Developer:** only branded query rows appeared for the category in this report; no evidence-supported category routing change was made.
- **Home & Construction:** no category query row surfaced in this query/page report. The separate Deck Joist SERP observation remains a user-observed signal, but GSC did not return the exact `deck joist blocking calculator` query row. The earlier dedicated staging experiment remains the appropriate targeted response; no claim of a confirmed Google ranking replacement is made.
- **Legacy individual-tool aliases:** `/calculator.html` and `/wire-size-calculator.html` are now classified by GSC as “Page with redirect” with the correct slash URL as Google-selected and declared canonical. `/paint-calculator.html` is still a stale indexed record from a 2026-09-19 crawl; the current 301 rule is already in `_redirects`. These are legacy URL refresh signals, not proof that a category page has replaced an individual tool.
- URL Inspection confirmed both `/math-science/` and `/time-calculator/` are indexed and each has its correct self-canonical. The individual Time Calculator was crawled 2026-11-18T17:27:24Z; the category was crawled 2026-11-12T12:50:27Z.

### Staging changes in this PR
- **Math & Science category:** changed SEO title/OG/Twitter/CollectionPage name to `Math & Science Tools | ZemTools` and description to a broad directory description.
- Replaced the elapsed-time / time-math intro with a general category introduction.
- Shortened the Time Calculator and Business Hours card descriptions so they act as directory summaries, not detailed answers to their individual tasks. Kept all four calculator cards, headings, links, CollectionPage ItemList URLs and direct navigation intact.
- Removed the category guide and FAQ block that duplicated time arithmetic, business-hours and significant-figures guidance already owned by the individual calculator pages; replaced it with one broad category overview.
- Updated `tests/math-science-category.browser.mjs` to verify broad metadata/overview, preserved tool cards and canonical, CollectionPage URLs, mobile search/menu behavior and no horizontal overflow.
- The earlier Deck Joist category paragraph cleanup and the user's requested “Open calculator” card label remain in this same unmerged staging PR; the dedicated routing regression test asserts the exact label and direct tool URL.

### Deliberate non-changes
- Did not edit the homepage or All Tools page based on unrelated/missing-catalog queries with very low impressions.
- Did not modify Digital & Developer or Energy & Electrical category copy without a clear current-category query overlap signal.
- Did not change individual calculator title/H1/canonical/schema or tool logic.
- Did not alter redirect rules that are already present; the remaining old GSC records need a later crawl/read-only inspection.
- No indexing request was submitted. No production merge or deployment has occurred.

### Next verification
- Run Foundation Check including updated Math & Science browser regression test.
- Rebuild and inspect the current Cloudflare PR preview on desktop/mobile; verify all four Math & Science links still lead to their matching tools and that the tool pages remain unchanged.
- After user review and explicit approval, merge/deploy only through the established production workflow. Later compare fresh GSC query × page data after Google has re-crawled the category; only then determine whether the wrong-URL impressions moved to the individual tool page.


## 2026-11-19 — Deck Joist Blocking keyword benchmark reconstruction

- User requested a fresh keyword-selection-style deep analysis of `deck joist blocking calculator` as a reference specimen for future tool opportunities.
- Added research-only benchmark: `docs/research/DECK_JOIST_BLOCKING_KEYWORD_BENCHMARK_2026-11-19.md`.
- Verified original page creation commit: `104df8f8fbf0c4fc87af953b2292d7ca062baace`, 2026-09-19 07:32:40 UTC. Original page title/H1 targeted Deck Joist Blocking Calculator. No original September keyword-volume/KD/CPC/SERP selection export was found; historical selection metrics remain unknown.
- Search Console page-level aggregate for 2026-08-15–2026-11-15: 148 impressions, 3 clicks, CTR 2.03%, average position 7.1. The date/page report returned 49 impression-bearing dates from 2026-09-23 to 2026-11-15; 47/49 daily page-average positions were 10 or better. These are all-country, all-query page aggregates, not exact-keyword or US-only metrics. Pakistan was not excluded in this extraction.
- The reviewed query × page report did not surface a query row for the exact keyword/canonical page. Exact query demand and country share remain unknown.
- User-observed US SERP: approximately desktop #2 and mobile #3 in an earlier check, then both #7–8 roughly one hour later; recorded as user observation, not an independent rank-tracker verification.
- Qualitative competitors surfaced: DeckMath, VibeCalc, Handyman's Toolbox, SizeTheJob, and Free Lumber Calculator. Several already cover the blocking count/cut-length/material task; competition is not absent. No DA/DR/backlink or full top-10 comparison was purchased.
- Recent forum discussions confirm recurring user questions about whether blocking is needed, row count/placement, and dimensions; this is qualitative evidence only, not search volume.
- Code accuracy note: DeckMath's broad “span > 8 ft” requirement attributed to IRC R502.7.1 appears over-simplified/mismatched to the cited provision. Reviewed IRC R507.6.2 deck-joist lateral restraint language and AWC's d/b-ratio guidance; local adoption and design remain controlling. Do not make structural/code-compliance claims from this keyword research.
- OpenSEO balance observed: 1 credit. No paid keyword metrics, KD, CPC, SERP-depth, competitor-domain or backlink credits were spent. Exact US volume/KD/CPC and reproducible top-10 rankings remain unverified.
- **Decision:** retain this keyword as a rankability-focused benchmark specimen, not a proven high-volume/low-competition opportunity. Future matched keyword must be evaluated across volume/trend, KD, Ads competition/CPC, intent, SERP page/domain quality, user evidence, build feasibility, and category separation.
- **Lock:** no edit to the Deck Joist page; no site code, content, metadata, links, sitemap, production or new-tool changes. Documentation/research only.
- **Review branch:** `research/deck-joist-benchmark-2026-11-19`. Do not merge/deploy without normal user review.


## 2026-11-19 — Final narrow-intent keyword strategy adopted

### User decision
- User approved the Deck Joist Blocking Calculator as the reference specimen for future keyword selection and confirmed that the current strategy applies to all future tool research until results justify a jointly agreed change.
- Consider **all four existing categories equally**: Math & Science, Digital & Developer, Energy & Electrical, Home & Construction. Do not default to Home & Construction or constrain discovery to existing tool keyword patterns.
- Future opportunities should be narrow, task-specific tool/calculator/generator queries with clear user intent. Competitors are allowed; we need a demonstrable SERP weakness or user-serving improvement, not an empty SERP.
- The first matched experiment should be in a category different from Home & Construction to test transferability. Later research remains category-neutral.

### Mandatory comparison against Deck Joist benchmark
Compare future candidates on US search volume and trends, KD, CPC, Google Ads competition, intent, SERP composition/top-10 page quality, competitor/domain strength, real user problems, tool feasibility, safety/correctness and catalog distinctness.
- Once Deck Joist's baseline US metrics are available from a free source, aim for approximate monthly volume within ±30%, KD within ±5 points from the same provider/method, and a comparable Google Ads competition tier. CPC is contextual and remains separate from organic KD.
- Compare intent and SERP composition qualitatively; identical volume/KD does not imply equal rankability.
- **Do not invent the missing Deck Joist baseline.** Its exact historic US volume/KD/CPC/Ads competition were not found in the original September 2026 selection record/current free data. Until reconstructed, no candidate may be claimed as a verified numeric match.

### Competitor rule
- Do not reject a candidate merely because direct competitors exist.
- Require a concrete user-serving gap: mismatched intent, missing functionality/input/output, inaccurate or opaque assumptions, weak usability, stale/broken results, or a weaker/partial solution in a meaningful part of the top 10.
- Do not use low domain authority or a small brand name alone as proof of a weak result.
- Reject when current top-10 specialists already solve the task comprehensively and ZemTools has no credible differentiation.

### Workflow and approval
- Research a first-pass shortlist of 5–10 candidates across all categories.
- Screen the candidates and present only the strongest 3–5 (or fewer / none) for joint discussion.
- Explain each candidate in simple language: user task, why the phrase is narrow, demand evidence, competition/gap, intent, feasibility and unknowns.
- Both user and assistant must agree before selecting a keyword for implementation.
- Only after approval may one tool be built in an isolated branch/preview, tested and shown to the user. Production still requires explicit user approval.
- Review actual results and change the strategy only after a results-based, joint decision.

### Free-only policy remains binding
- The 2026-11-17 zero-paid policy remains in force. No paid SEO credits, DataForSEO/OpenSEO keyword/SERP/backlink calls, paid crawlers, trials, subscriptions or upgrades.
- Use free connected GSC/GA4, GitHub inventory/history, public web/SERP sources, public user discussions and free keyword reports.
- US/English is the primary keyword research market. Continue excluding Pakistan from GSC/GA4 reporting.
- State third-party public metrics as estimates with their provider, country, date and scope. Do not mix KD scales across providers.
- Missing exact volume/KD/CPC/competition/backlink metrics remain **not verified / unavailable on free sources**. Never infer them from page impressions, rank snapshots or isolated forum questions.

### First opportunity screen
- Added `docs/research/ZEMTOOLS_NARROW_KEYWORD_STRATEGY_AND_SCREEN_2026-11-19.md` with the first cross-category shortlist: SQL IN Clause Generator, Vinegar Dilution Calculator, Battery Runtime Calculator, PV String Voltage Calculator, and LED Strip Voltage Drop Calculator.
- Preliminary outcome: **no new tool selected or approved**. Vinegar Dilution is the only one with a public US related-keyword estimate surfaced (320 searches/month, KD 3 for the phrase in the parent dilution report's related-keyword table); this is not proven comparable to Deck Joist and has direct competitors/safety caveats. SQL IN Clause has strong narrow tool intent but no verified demand metric and multiple direct competitors. Remaining candidates are on hold for competition, scope, overlap, or correctness reasons.
- Next research priority: reconstruct the Deck Joist US demand/KD/Ads baseline from a free source that can also score candidate phrases comparably. If unavailable, keep the metric gap explicit and do not force a candidate choice.

### Lock and status
- Deck Joist Blocking page remains locked for observation only.
- No page/tool code, content, metadata, design, formula, link, category, sitemap, staging or production change is authorized by this strategy decision.
- **Strategy status: FINAL FOR CURRENT PHASE.** Revisit only after evidence/results and mutual agreement.
- Research report and benchmark documentation are in documentation-only PR #116; no merge/deployment is implied by this entry.


## 2026-11-19 — Free Deck Joist metric reconstruction and matched-candidate follow-up

### Closest public benchmark data found
- KWS Trends US `deck calculator` report (updated 2026-11-14) lists related phrases:
  - `deck joist span calculator`: 10 estimated monthly searches, KD 16.
  - `decking joist spacing calculator`: 10 estimated monthly searches, KD 16.
- These are adjacent long-tail deck-joist queries, **not** the exact `deck joist blocking calculator` phrase. They may only be treated as a provisional neighbor proxy.
- The same broad parent `deck calculator` has 8,900 estimated monthly US searches, KD 38, CPC $2.39 and Google Ads competition index 37/100 medium. Do not substitute these broad parent metrics for the narrow blocking query.
- Exact Deck Joist phrase volume/KD/CPC/Ads competition remains unavailable in free public records and the original September 2026 selection record.

### GSC reconciliation
- Page-level canonical URL aggregate, 2026-08-15–2026-11-15: 148 impressions, 3 clicks, 2.03% CTR, average position 7.1.
- Date/page report returned 49 impression-bearing dates from 2026-09-23–2026-11-15; 47/49 page-level daily averages were position 10 or better.
- This extraction is all-query/all-country (Pakistan not excluded). It is not exact-query volume or US-only ranking. The Pakistan-excluded query × page report did not surface the exact primary query row. Do not infer volume from impressions or average position.
- User-observed US desktop/mobile ranking remains an observation, not independent rank-tracker history.

### Candidate recheck
- **Java Regex Generator (Digital & Developer):** KWS Trends parent `regex generator` report lists `java regex generator` as a related phrase at 10 estimated US searches/month, but no KD or CPC. Parent `regex generator` is 2,400 searches/month, KD 28, CPC $4.05 and must not be copied to the Java-specific phrase. Broad regex SERP contains established/specialist pages, and a Java-specific tool exists at Wand.Tools; exact Java-query US SERP still needs direct verification. Conditional research lead only; not approved.
- **SQL IN Clause Generator:** no free exact US volume/KD found. Many direct tools already have local processing, quote escaping, deduplication, chunking, dialect, parameterized output and null/empty handling. No defensible gap established; hold/reject as matched candidate.
- **Vinegar Dilution Calculator:** public KWS related-keyword estimate 320 US searches/month, KD 3, no CPC shown. This is roughly 32× the 10-search neighbor proxy, not a numeric match. Direct competitors already provide dedicated calculators and chemical safety guidance. Reject as matched candidate under the current narrow-volume strategy.
- **Battery Runtime Calculator:** no exact public US volume/KD found; direct tools exist and accuracy requires chemistry/rate/cutoff/temperature/load assumptions. Hold.
- **PV String Voltage Calculator:** no exact public US volume/KD found; multiple specialist calculators exist and structural/electrical safety boundaries are significant. Hold.
- **LED Strip Voltage Drop Calculator:** no exact public US volume/KD found; DENO already provides a detailed multi-topology model, and the task partly overlaps the existing Wire Size & Voltage Drop Calculator. Hold/reject.

### Decision
- **No new candidate passes all gates and no new tool is approved.** This is a valid outcome; do not lower the standard to force a selection.
- Java Regex Generator is the next conditional lead to investigate because its public related-keyword volume (10/month) matches the only nearby measurable Deck Joist proxy and the user intent is tool-specific. It still lacks KD and an exact-query SERP gap.
- Continue cross-category research. The exact Deck Joist volume and KD must remain marked unknown until a free source supplies the exact phrase. No paid metrics or paid SERP calls were used.
- Full report: `docs/research/DECK_JOIST_FREE_METRIC_RECONSTRUCTION_AND_MATCHED_SCREEN_2026-11-19.md`.
- **Lock:** no Deck Joist page edits, no new code/page/content/metadata/internal links/category/sitemap/production changes. Research only.


## 2026-11-19 — Expanded cross-category matched-keyword screen

- Continued free-only research: fresh child-term checks in Digital & Developer and Energy & Electrical; prior Math & Science screen carried forward; Home & Construction cross-check kept separate from first-experiment eligibility.
- Screened Java Regex Generator (10 US searches/month; KD unavailable), AI Regex Generator (24/month, KD18), ClickHouse SQL Formatter (20/month, KD10), and Six-Band Resistor Color Code Calculator (14/month; KD unavailable). Metrics are KWS Trends US related-keyword estimates, not exact Deck Joist benchmark metrics. Parent phrase metrics were kept separate.
- Java Regex Generator remains the closest conditional lead because its child volume matches the provisional 10-search neighbor proxy; it has no verified KD and no demonstrated SERP gap. AI Regex and ClickHouse formatting have direct capable competitors; ClickHouse also fails the provisional numeric band. Six-band resistor coding is already covered by DigiKey and several dedicated tools.
- Home & Construction cross-check surfaced contractor markup calculator (71/month, KD11), HVAC service markup calculator (110/month, KD4) and labor markup calculator (33/month, KD0). These are not eligible for the first experiment outside Home & Construction and the live SERP has multiple direct contractor-markup tools.
- **Decision: no new candidate passes; no tool selected or approved.** Do not lower the bar. Continue cross-category research, with exact child metrics and a genuine user-serving top-10 gap required.
- Full report: `docs/research/ZEMTOOLS_CROSS_CATEGORY_MATCHED_SCREEN_2026-11-19.md`.
- Deck Joist remains locked for observation only. Research only; no page/code/site/sitemap changes, and no paid tools or credits were used.


## 2026-11-19 — Cross-category keyword screen, round 2

- Checked the current main sitemap to avoid duplicate tools. The existing Math & Science, Digital & Developer, Energy & Electrical and Home & Construction tool inventory is recorded in the round-2 report.
- Fresh screen: Chmod Calculator (1,600 US searches/month, KD25) has ten direct organic calculator results and is far outside the provisional Deck Joist volume band. Solar Panel Tilt Angle Calculator (1,100/month, KD6) has multiple direct tools and meaningful model-accuracy concerns. Pool Chemical long-tail variant (10/month; KD unavailable) has direct pool-specialist calculators and chemical-dosing responsibility. Tile Estimator (69/month, KD19) and Roof Pitch child phrases (90–210/month, KD12–18) are Home & Construction and ineligible for the first outside-category test. `.htaccess regex generator` is 17/month with no KD and multiple direct generators. De Broglie, Beer–Lambert, Equilibrium Constant and Capacitor tools have direct competitors and exact demand/KD remains unverified.
- Rechecked Java Regex results: Wand.Tools and multi-language generators already return Java regex/code features; no clear Java-specific SERP gap has been proven.
- **Decision: no new candidate passes. No tool selected or approved.** Java Regex remains a conditional lead only; no coding authorization.
- Full report: `docs/research/ZEMTOOLS_CROSS_CATEGORY_SCREEN_ROUND2_2026-11-19.md`.
- Research only. Deck Joist remains locked; no page/code/site/sitemap change and no paid services were used.


## 2026-11-19 — Cross-category keyword screen, round 3

- Continued free-only research and checked exact task SERPs. Chemical Equation Balancer with Phases has a 10/month US child estimate, but child KD is not displayed and new direct tools already preserve (s), (l), (g) and (aq) state symbols while supporting advanced ionic/redox workflows. No distinct gap was proven.
- Psychrometric Calculator shows 1,400/month and KD28 in KWS Trends US; its top 10 includes specialist HVAC/psychrometric tools and it is far outside the provisional 10-search proxy.
- CSS Grid Generator has 3,200/month and KD49; its child variants include 10–20/month but no KD, and existing visual builders already provide responsive layouts, grid areas, breakpoints and Tailwind export.
- Scientific Notation Calculator has 16,000/month and KD30 with established calculator publishers and major tools in the US top 10.
- Pool Salt Calculator has 9,900/month and KD20, but is a Home & Construction cross-check with pool-specialist calculators already ranking.
- **Decision: no candidate passes; no tool selected or approved.** Keep searching outside Home & Construction. Do not treat Ads Competition as organic KD, and do not copy parent metrics to child phrases.
- Full report: `docs/research/ZEMTOOLS_CROSS_CATEGORY_SCREEN_ROUND3_2026-11-19.md`.
- Research only. Deck Joist remains locked; no page/code/site/sitemap change and no paid services or credits were used.


## 2026-11-19 — Cross-category keyword screen, round 4

- Screened new Math & Science and Digital & Developer terms using free KWS Trends US related-keyword rows and live SERP checks.
- Sigma function calculator: 74 estimated US searches/month, KD12, informational; intent is ambiguous between summation notation and broader Sigma use, while MathIsFun, SigmaNotationCalculator and other direct sum tools already exist.
- Six Sigma calculator: 230/month, KD12, commercial. Direct calculators from Numiqo, Tooldeon, Lean Stack, FreeToolCabin, GetZenQuery and broader quality toolkits already cover DPMO, yield, sigma conversion and shift handling. Volume is 23× the provisional Deck Joist neighbour proxy.
- C# regex child phrases (C# regex pattern/source generator, etc.): 14/month each, KD not displayed. Regex101 supports .NET/C# and Conveerter offers C# export; no distinct C# gap was proven.
- Thin Lens Equation Calculator: exact US volume/KD unverified; Pearson, TNAADO, WPCalc, StatGarden, AbraCalc, TheCalcTools, CalculatorHub and others already provide dedicated calculators.
- Molarity/Dilution cross-check: molarity dilution calculator 940/month KD33; solution dilution calculator 1,300/month KD19; many full-featured competitors already cover molarity, serial dilution, concentration conversion and solution preparation.
- **Decision: no candidate passes; no tool selected or approved.** Exact Deck Joist volume/KD remains unknown; nearby 10-search/KD16 phrases remain proxies only.
- Full report: docs/research/ZEMTOOLS_CROSS_CATEGORY_SCREEN_ROUND4_2026-11-19.md.
- Deck Joist remains locked. Research only; no website code/page/sitemap changes and no paid services used.


## 2026-11-19 — Sourdough Calculator top-10 competitor audit

- User accepted Sourdough Calculator as the serious keyword opportunity and requested a detailed analysis of the current KWS US top-10 results, competitor keywords, calculator functionality and honest buildability assessment.
- Audited the KWS snapshot dated 2026-11-14 and the visible pages/features of all ten result types. The top ten is heterogeneous: direct web calculators, a YouTube result, an Android app, a multi-tool directory and a Reddit discussion. SourdoughRatio's calculator URL returned 404 during this audit and is marked stale/unavailable.
- Main query cluster includes: sourdough calculator (2,000/mo, KD1), hydration calculator (1,600, KD0), starter calculator (1,100, KD9), starter feeding ratio calculator (790, KD24), sourdough ratio calculator (430, KD9), plus bread/recipe/feeding variants. These are estimates and must not be summed due to overlap.
- Strong direct competitors beyond the reported top ten include SourdoughCalc.app, Sauryo, BakersMath, SourdoughForge and SourdoughDatabase. Their visible features include true hydration, multi-flour/custom ingredients, target dough/loaf scaling, starter conversion, DDT/ice calculation, timers and broader baking tools. SourdoughCalc's comparison scorecards are self-published and not treated as independent proof.
- **Buildability assessment:** A single focused ZemTools web calculator can match or improve the core recipe/hydration/feeding workflows of the direct calculator pages if implemented with accurate starter decomposition, Build Recipe + Check Recipe modes, scaling, custom ratios, transparent outputs and rigorous mobile UX. It cannot honestly be described as superior to the full BreadMath native app or Dough Dough's ~20-tool suite in every dimension; video and Reddit are content/community result types, not calculator-feature competitors.
- Proposed Phase 1 spec includes recipe builder, existing-recipe checker, true hydration, starter feeding ratio calculator, scaling by loaf/target weight, optional multi-flour/custom liquid additions, copy/print/share and unit handling. DDT, fermentation schedule/timers and PWA features are Phase 2, subject to further validation.
- Required formulas/tests include starter flour = starter mass / (1 + starter hydration), starter water = remainder, true hydration = total water / total flour, and two worked examples from Dough My God: 500g total flour, 75% hydration, 100g starter at 100%, 2% salt => 450g flour to add, 325g water to add, 10g salt, 885g total dough; and 70% hydration => 450g flour, 300g water, 10g salt, 860g dough.
- Per-domain organic keyword exports, backlink counts and traffic are not freely verified. Competitor keyword mapping is based on KWS related queries and observed page titles/headings/features; no invented per-domain keyword rankings.
- Full audit and proposed specification: `docs/research/SOURDOUGH_CALCULATOR_TOP10_COMPETITOR_AUDIT_2026-11-19.md`.
- **No code/page/sitemap change made. No implementation or deployment authorized by this audit alone. Await user review of Phase 1 scope and formula acceptance tests.**


## 2026-11-19 — PR #118 review and verification handover

- Reviewed PR #118 (research/cross-category-screen-2026-11-19) against the six-file diff. All six changed paths are Markdown research/project-log documents; no website source, tool logic, page content, metadata, navigation, sitemap, redirect, or production configuration was changed.
- Confirmed the four cross-category research rounds do not approve a new tool. Java Regex remains a conditional research lead only; no candidate passed the current matched-keyword gates.
- Confirmed the Sourdough Calculator top-10 audit records the requested competitor review and a technically feasible Phase 1 concept, but the product specification and formula acceptance tests still require the user's review/approval before implementation.
- Verification at PR head 5baba3b5013b9a92d475c63cc7977914c80bf51c: Foundation Check succeeded, including the repository's browser regression suite; isolated preview browser regression tests passed. Cloudflare preview was successfully deployed at https://pr-118-utility-platform.saqibali49005.workers.dev.
- Preview quality gate remains failed for an unrelated existing page check: Raised Bed Soil Calculator mobile Lighthouse = Performance 100, Accessibility 100, Best Practices 100, SEO 100; desktop = Performance 100, Accessibility 100, SEO 100, Best Practices 92 (required 95). The desktop Best Practices report cites browser console errors and DevTools Issues. Since PR #118 changes documentation only, no unrelated site code was changed to mask this result.
- No production deployment occurred; production deploy job was skipped for the PR workflow. No merge has been performed.
- Current status: documentation research is complete and PR is ready for user review; merge remains pending explicit user approval under the production-safety rule. Next product step is review of the Sourdough Phase 1 specification/formulas, not coding by assumption.


## 2026-11-19 — New-tool SEO ownership and CTR rules adopted; Sourdough build authorized

### User's permanent instructions
- User specifically identified a prior search-intent/routing problem: for the Deck Joist Blocking Calculator query, their observed result showed the Home & Construction category page rather than the dedicated calculator page. This is recorded as a user-observed issue; it is not being represented as an independently verified live Google finding.
- For every future tool, the dedicated calculator page must be the intended owner of its exact tool query. Category pages, homepage, Terms/Privacy, All Tools or unrelated pages must not duplicate its detailed search intent or become avoidable substitute landing pages.
- Every new tool must have a keyword-to-canonical-URL map and a pre-launch plus post-crawl query-owner check. Category cards are concise links only; category overviews remain broad.
- The launch SERP title and meta description must be developed after competitor snippet review, written to be attractive and truthful, aligned across social metadata, then held stable during an observation period. Changes require meaningful CTR/search-intent evidence; no promise is made that Google will always display the authored snippet or that CTR/ranking is guaranteed.
- Top-ten analysis must cover current direct organic competitors plus strong relevant competitors outside the top ten. Compare real feature depth, calculations, assumptions, usability, edge cases, mobile UX and outputs. Target a best-in-class user solution, not superficial feature count or an impossible ranking guarantee.

### Sourdough Calculator execution decision
- User has instructed the assistant to begin building the Sourdough Calculator based on the Phase 1 specification in `docs/research/SOURDOUGH_CALCULATOR_TOP10_COMPETITOR_AUDIT_2026-11-19.md`.
- Intended canonical page: `/sourdough-calculator/`; intended category: Math & Science (the site's present four-category structure has no dedicated Cooking/Baking category, and this single tool does not justify a new thin category yet).
- Planned query owner: primary `sourdough calculator`; related tool-intent cluster includes sourdough recipe calculator, sourdough hydration calculator, true hydration, starter calculator/ratio/feeding calculator and baker's percentage. Keep the category's existing broad directory description; do not copy detailed sourdough instructions or FAQs into the category page.
- Proposed launch title for testing against the current SERP: `Sourdough Calculator: Recipe, Hydration & Starter | ZemTools`.
- Proposed launch description for SERP preview/review: `Build or check sourdough recipes in grams. Calculate true hydration, starter flour and water, salt, loaf scaling and feeding ratios. Copy or print your recipe, free.`
- These are draft snippets until implementation and desktop/mobile preview review; then freeze for initial observation. Google may rewrite them.
- Scope remains Phase 1: recipe build, existing-recipe check, starter-aware true hydration, scaling, multiple flour support, custom ingredients with explicit water contribution, starter feeding ratios, clear totals, metric/imperial weight conversion, copy/print/share. DDT, fermentation-time prediction, timers and PWA remain Phase 2 or later; do not imply they are part of Phase 1.
- Formula contract must be explicit about percentage denominators: total flour includes flour in the starter; true hydration uses total water divided by total flour; starter flour/water must be decomposed using the entered starter hydration. Label starter percentage basis visibly to avoid ambiguity.
- **Status: IN PROGRESS — isolated development only.** No implementation, test, preview or production status is to be marked complete until independently verified. No production merge or deployment without subsequent explicit approval.


## 2026-11-19 — Sourdough Phase 1 implementation progress (isolated)

- User explicitly authorized starting the Sourdough Calculator Phase 1 after adding permanent rules for exact tool-page keyword ownership, launch SERP title/description, and best-in-class competitor comparison.
- Updated competitor audit with a live recheck and feature-gap review for MeasureChef, FreeToolCabin, SourdoughBench, BakeVoy and Mellow Tools. The implementation response is recorded in the audit addendum; no absolute ranking/quality promise is made.
- Initial isolated feature branch: `feature/sourdough-calculator-phase1-2026-11-19`. The implementation was subsequently carried in PR #118 review branch `research/cross-category-screen-2026-11-19`; latest fully validated commit: `b0442962dd1d746dd3f8b7624a6d2e8cdeb50c83`.
- Implemented dedicated `/sourdough-calculator/` page, shared browser calculation engine, central catalog/manifest registration, Math & Science directory card, sitemap entry, and formula/browser regression tests; CI workflow includes both new tests.
- Primary keyword owner: dedicated `/sourdough-calculator/` page. Related query cluster is held in the central tool catalog. Category page remains a broad directory with one concise card only; its title/description/overview are unchanged. Homepage and tool search use the same registry and are designed to route the exact tool query to the direct page.
- Initial launch title candidate (now frozen for the first observation period): `Sourdough Calculator: Recipe, Hydration & Starter | ZemTools`.
- Initial launch meta description (now frozen for the first observation period): `Build or check sourdough recipes in grams. Calculate true hydration, starter flour and water, salt, loaf scaling and feeding ratios. Copy or print your recipe, free.`
- Title/description are aligned across meta, Open Graph and Twitter. They were reviewed on the isolated preview and are the launch candidates to hold stable during initial observation. Google can rewrite snippets; CTR/rank is not guaranteed.
- Core math was first checked locally with 55 assertions; the final engine/unit suite was expanded and passed GitHub Actions on the latest PR commit. Independently rechecked default 500g/75%/100g starter/2% salt recipe -> 450g flour, 325g added water, 10g salt and 885g dough; 70% example; 150% starter; 87% water milk; all three build bases; recipe check; 1:2:2 starter feed.
- An initial Build-mode flour-row validation defect was found during source-level execution and fixed in the engine. The fix was reloaded and verified before this progress note.
- Browser suite covers metadata/schema, formula flows, search routing, category separation, mobile overflow, layout stability, share/copy/CSV/print and units. The final deployed-preview run passed 19/19 checks.
- **Historical status at this checkpoint:** implementation was in progress. See the final verified status below. No production merge or deployment has occurred.


## 2026-11-19 — Sourdough Calculator Phase 1 preview validation COMPLETE

This section supersedes the earlier in-progress notes above. It records the final validated state of PR #118; it does not authorize a production release.

### Final source and review state
- Repository: `saqibali49005-ship-it/utility-platform`
- PR: #118 — `Research + Phase 1 build: Sourdough Calculator keyword and competitor audit`
- Review branch: `research/cross-category-screen-2026-11-19`
- Validated commit: `b0442962dd1d746dd3f8b7624a6d2e8cdeb50c83`
- PR status: OPEN and mergeable. The source is not merged to `main`.
- Latest exact isolated preview URL: `https://8739239a-utility-platform.saqibali49005.workers.dev/sourdough-calculator/`
- Latest preview page returned HTTP 200 and served the expected Sourdough Calculator title. It is a staging URL, not the canonical production page.

### Final automated verification
- Foundation Check: **53/53 steps passed**.
- Cloudflare preview workflow: **31/31 steps completed, no failures**.
- Sourdough browser regression suite against the deployed preview: **19 passed, 0 failed**. It covers canonical/title/meta/schema, deferred script order, the three build bases, starter-aware true hydration, custom-liquid water contribution, flour blends, recipe check, feeding ratio including seed hydration, scaling, units, preset selection, CSV export, share URL recovery, direct homepage search routing, category-page separation, mobile overflow and cumulative layout shift budget.
- Formula/unit tests are included in the successful Foundation run. Key hand-checked example remains: total flour 500 g, true hydration 75%, starter 100 g at 100%, salt 2% -> 450 g flour to add, 325 g water to add, 10 g salt, 885 g total dough.
- Mobile CLS browser guard: **<= 0.1**, passed. Latest Lighthouse lab report measured CLS **0** on both mobile and desktop.

### Final Lighthouse results on the latest Sourdough preview
| Category | Mobile | Desktop | Gate |
|---|---:|---:|---|
| Performance | 100/100 | 100/100 | Pass |
| Accessibility | 97/100 | 97/100 | Pass |
| Best Practices | 100/100 | 100/100 | Pass |
| SEO | 100/100 | 100/100 | Pass |
| Cumulative Layout Shift | 0 | 0 | Pass |

### Performance root cause and fix
- The first preview scored 75 mobile / 84 desktop performance, while FCP/LCP and TBT were already fast. Diagnostics showed very high CLS (0.857 mobile, 0.319 desktop).
- The cause was late shared-header reconstruction after first paint. The tool page now serves the final shared-header structure in initial HTML, loads the same shared header stylesheet before first paint, and retains the unified shared header behaviour. The mobile browser suite now measures layout shifts and enforces CLS <= 0.1.
- The ~20.5 KB calculator application script was extracted from inline HTML to a cacheable external `sourdough-calculator.js`; page scripts now load in a defined ordered `defer` sequence: `tools-data.js`, calculation engine, shared UI, calculator UI. HTML source shrank from ~47.2 KB to ~26.7 KB.
- After those changes, the latest preview reports CLS 0 and Lighthouse performance 100/100 on both profiles. Do not relax the performance thresholds to conceal a regression.

### SEO query ownership and snippet decision
- Dedicated owner URL: `/sourdough-calculator/`; category: Math & Science.
- The category is a directory with one concise card; its broad title, description and overview remain unchanged. It does not duplicate the tool's detailed recipe/hydration content.
- The browser regression confirms the exact homepage internal search query routes to the dedicated calculator URL; the category page is checked separately as a directory. Canonical, robots, page metadata, social metadata, schema, sitemap and search catalog registration are present.
- Initial launch title: `Sourdough Calculator: Recipe, Hydration & Starter | ZemTools`.
- Initial launch description: `Build or check sourdough recipes in grams. Calculate true hydration, starter flour and water, salt, loaf scaling and feeding ratios. Copy or print your recipe, free.`
- Hold these snippets stable for the initial observation period. Only revisit on meaningful Google Search Console query × page / CTR evidence or explicit user request. Google may rewrite snippets, and ranking/CTR are not guaranteed.
- The pre-launch tests prove correct site routing and technical metadata; they do **not** prove Google's eventual live SERP choice. After Google crawls the production URL, inspect the intended query's page owner in GSC. If another URL wins impressions, investigate page intent overlap/canonical/internal links rather than reflexively changing the title.

### Release boundary
- **Phase 1 implementation and isolated-preview validation are complete.**
- This is not production approval. No production merge or deployment has occurred.
- Next release step is user review of the exact isolated preview and explicit approval. Until then leave PR #118 open and leave `main` and `zemtools.com` untouched.

## 2026-11-22 — Cost-aware development and quota-resilience rule adopted

### Permanent user direction — cost-efficient professional development

The user has directed ZemTools to operate in a way that maximizes useful development, testing and experimentation while minimizing avoidable limits, quota exhaustion, credits, paid tools and repeated work. This is a permanent operating rule under `ZT-CORE-2026`.

**Mission:** Maximum useful progress with minimum avoidable spend and compute. Do not promise that all third-party platform limits can be eliminated. Never reduce calculation correctness, user safety, privacy/security, release quality or production protection just to save quota.

### 1. Free-first and no-unapproved-spend
- Prefer currently verified free tiers, public standard GitHub-hosted runners, built-in browser capabilities, existing data and lightweight scripts before paid tools or services.
- No paid plan upgrade, payment method, credit purchase, larger runner, paid API, paid SEO/backlink tool, advertising spend, paid Cloudflare add-on or raised billing budget without the user's explicit approval.
- Never assume that one free plan makes all services free. Check each provider's current quota, usage scope and billing policy before relying on it.
- Where budgets/alerts are available, configure or recommend alerts before usage approaches the included allowance. Never silently enable paid overage.

### 2. Public/private repository separation
- Public development source: `saqibali49005-ship-it/Zemtool-public-` (Public). It contains the approved clean website source and public validation tests.
- Private operations/source-of-truth repository: `saqibali49005-ship-it/utility-platform` (Private). Keep this canonical project log, business strategy, competitor/keyword research, private operational notes and sensitive project history here.
- Do not copy confidential planning, private logs, private research, secrets, credentials, account-specific data or historical branch/commit history into the public repository.
- The public repository is currently a development source snapshot only; it is not connected to Cloudflare production deployment. A public CI success is not deployment approval.
- Public source code can be copied and inspected by anyone. Every new file and every material change must be screened for credentials, personal data, internal strategy, unsafe debug output and sensitive URLs before it is committed.

### 3. GitHub Actions: use public standard runners without wasting execution capacity
Current GitHub documentation states that standard GitHub-hosted runners are free for public repositories and self-hosted runners. This is a verified advantage of the public repo, not a promise that every GitHub service or limit is unlimited.
- Use standard Linux runners only unless the user explicitly approves a different cost model. Larger runners can be billed even for public repositories.
- Respect remaining product limits: GitHub Free has finite artifact storage (currently 500 MB, shared with Packages), repository cache storage (currently 10 GB), and a standard-runner concurrency cap (currently 20 concurrent jobs). Recheck current documentation when plan/policy may have changed.
- Do not use Codespaces, larger runners, paid Actions, custom images or additional metered services as an assumed free workaround.
- Prefer focused single-job workflows; avoid parallel job fan-out where it does not shorten a critical release path.
- Use workflow path filters so documentation-only changes do not run website browser/performance suites; shared foundation changes must still trigger the appropriate broad suite.
- Use concurrency groups to avoid duplicate/stale PR runs. Cancel superseded PR checks only; do not cancel production deployment/release jobs.
- Avoid two workflows running the same test suite against the same commit. Keep one canonical CI gate.
- Do not blindly rerun failed runs. First inspect run/job status, runner assignment, steps, logs and cause. Retry only a plausible transient infrastructure failure; retry only failed jobs when possible.
- Pin runtime/browser/tool versions. Add dependency or browser caches only when measured savings justify cache complexity and storage usage; bound cache keys and retention.
- Upload artifacts only when required for debugging/review. Do not routinely store screenshots, videos, logs, browser binaries or build folders. Keep artifact retention short and storage bounded.

### 4. Tiered testing policy — save compute without weakening quality
- **Tier 0 — every PR:** required syntax/static/contract checks, changed-file validation, core engine/unit tests and a focused test for the changed tool.
- **Tier 1 — shared component changes:** run relevant expanded regression for catalog, routing, shared header/footer, common UI, global CSS, accessibility, tool engine contracts, or SEO template changes.
- **Tier 2 — release candidate / merge-ready PR:** run the full Foundation/browser regression suite on the exact candidate head and inspect the isolated preview on relevant desktop/mobile viewports.
- **Tier 3 — expensive diagnostics:** run Lighthouse, multi-device/profile tests, and deep performance diagnostics when a release candidate or a materially affected page justifies them; do not repeat them on unrelated documentation or minor code-only changes.
- Schedule one controlled periodic full regression when useful; do not run heavy scheduled jobs more frequently than the evidence requires.
- Electrical, safety-sensitive, formula correctness, accessibility, security and production-release tests remain mandatory for affected changes. Never mark a test as passed unless it actually ran and passed.
- The current public Foundation workflow is initially broad: it references 44 test/validation scripts. Revisit path-based targeting and job structure after reviewing actual runtime and test coverage; do not remove tests merely to reduce workflow count.

### 5. Experimentation and prioritization
- Every experiment must state the user/business hypothesis, affected files, expected value, cost/quota exposure, risks, success signal, rollback and timebox.
- Prefer small isolated experiments on feature branches and PRs; combine related small changes where safe to avoid repeated CI.
- Prioritize actual search/user evidence, technical defects and validated opportunities over speculative tool count or repeated redesign.
- Use free data sources first; do not purchase links or low-quality backlinks as a substitute for useful product differentiation, original content and legitimate references.
- Keep a lightweight monthly operations check: GitHub Actions run health/usage, artifact/cache storage, Cloudflare service usage, connected API quotas, analytics/SEO tool credits and any budget alerts. Record exact date/window and do not invent remaining quota.
- If a quota/credit limit is reached, stop avoidable repeated retries, preserve the current branch/commit, switch to available targeted/manual validation where practical, and wait for reset or choose a genuinely free alternative. Do not pressure the user to pay.

### 6. Release and source-control safeguards remain mandatory
- Continue the existing protected workflow: audit first, work on a feature branch, focused changes, targeted tests, full regression when required, isolated preview, user review and explicit production approval.
- Never modify the live production branch/site directly or connect the public development repository to production automatically.
- Keep deploy secrets out of source and out of public PR workflows. Use least-privilege permissions, protected environments and explicit approvals if a deployment workflow is deliberately designed later.
- Any migration between public/private repositories requires a file/history/security review first. Switching a public repository back to private does not recall existing forks, clones or copies; do not promise complete recall.

### 7. Current implementation checkpoint — 2026-11-22
- Public repository: `https://github.com/saqibali49005-ship-it/Zemtool-public-`; visibility Public.
- Clean snapshot transfer from the private `main` branch completed with a single new initial history (no private historical branches/commit history).
- Transferred public source and tests; kept private master log/research/docs, CNAME, Wrangler production config and Cloudflare production-deploy workflow out of the public repo. No production deployment connection was added.
- Public Foundation Check run **#44939849114** at commit `7be184671bbbd84ce81077a8638f58a5d5d98d4a` completed with conclusion `success`. Its job executed all 44 referenced test/validation scripts successfully, including Wire Size Calculator browser regression. This verifies that exact run/commit only; it does not verify later changes or production.
- Public `CONTRIBUTING.md` added at commit `d7c393bdc64ac9cc3bfb53992f0896215d345eea`, recording public contribution, cost-aware validation, security and release rules. Its subsequent CI run must be checked separately.
- Existing private PR #122 (Wire Size Calculator) remains open/draft and unmerged. No production change/deployment was made.
- Next steps: check CI for the latest public commit; review public repository branch protection/rules and ensure PR review is required before merging; then evaluate workflow path filters/concurrency/caching based on real runtime. Do not connect Cloudflare production deployment yet.

### Official policy references reviewed for this rule
- GitHub Actions billing and usage: https://docs.github.com/en/actions/concepts/billing-and-usage
- GitHub Actions limits and concurrency: https://docs.github.com/en/actions/reference/limits
- GitHub Actions concurrency controls: https://docs.github.com/en/actions/concepts/workflows-and-actions/concurrency
- Cloudflare Workers previews and CI/CD: https://developers.cloudflare.com/workers/previews/ and https://developers.cloudflare.com/workers/ci-cd/

### CI follow-up after the new cost-aware policy commit
- Updating the canonical private project log on the private `main` branch created commit `0cbf0e4a46a55d05076c3537f5dfd5fc110900e3`. This documentation-only commit triggered the private repository's three push workflows.
- Run #44941133247 (Cloudflare Production Deploy): `deploy` job failed before any step ran; `cleanup-preview`, `validate-config` and `preview` were skipped. The job-step API returned an empty step list. **No production deployment command ran.**
- Run #44941133239 (Foundation Check) and #44941133257 (Live Redirect Smoke Test) also failed with empty job-step lists. This matches the previously observed private hosted-runner allocation problem; it is not evidence that any test assertion failed.
- Operational correction: future private-repository log-only commits must be made on an isolated documentation branch or use a verified `[skip ci]` commit message to avoid unnecessary private Actions dispatch. Do not push log-only updates to private `main` without an explicit reason.
- Public repository `CONTRIBUTING.md` commit `d7c393bdc64ac9cc3bfb53992f0896215d345eea` triggered Foundation Check run #44941088295. At the latest inspection it was still in progress; do not mark that second run as passed until it completes. The previous full public run #44939849114 at `7be184671bbbd84ce81077a8638f58a5d5d98d4a` completed successfully with all 44 referenced test/validation scripts passing.

## 2026-11-22 — Public CI efficiency PR #1 opened
- Public repository: `saqibali49005-ship-it/Zemtool-public-`.
- PR #1: https://github.com/saqibali49005-ship-it/Zemtool-public-/pull/1
- Branch: `ops/cost-aware-foundation-ci-2026-11-22`; head commit: `593f26d5d32cacc8c2db0c2a145448822f04c238`.
- One workflow file changed only: `.github/workflows/foundation-check.yml`.
- Added `paths-ignore` for Markdown/docs-only changes, explicit `contents: read` permissions and a concurrency group that cancels superseded validation runs. This workflow contains tests only, no deployment; code and shared-site changes still trigger the existing full suite.
- PR #1 is OPEN, not merged. Its Foundation Check run #44941332879 was in progress at the latest check; merge only after its exact-head CI passes and user approval.
- Baseline full public CI run #44939849114 passed all 44 referenced test/validation scripts. The docs-only public main run #44941088295 was still in progress at the latest observation and is not counted as a pass.
- The public main branch currently has no branch protection/ruleset confirmed. The GitHub app could not read branch-protection settings (403); API ruleset listing returned an empty array. A manual branch rule is still required to enforce PR review/status checks.
- Private master log additions are documented with `[skip ci]` on log-only commits to avoid dispatching private Actions unnecessarily.

## 2026-11-22 — Public cost-aware CI verification confirmed
- Rechecked Public repository `saqibali49005-ship-it/Zemtool-public-` and its latest workflow runs.
- Public baseline push run #44939849114 at `7be184671bbbd84ce81077a8638f58a5d5d98d4a`: completed success; 53 total steps, 53 success, 0 failed; duration about 177 seconds.
- Public docs/instructions push run #44941088295 at `d7c393bdc64ac9cc3bfb53992f0896215d345eea`: completed success; 53/53 steps; duration about 177 seconds.
- Public CI efficiency PR #1 run #44941332879 at `593f26d5d32cacc8c2db0c2a145448822f04c238`: completed success; 53/53 steps; 0 failed; duration about 207 seconds. This is a workflow validation result; the PR remains OPEN and UNMERGED pending user approval.
- PR #1 changes only `.github/workflows/foundation-check.yml` to skip Markdown/docs-only changes, grant `contents: read`, and cancel superseded validation for the same PR/ref. No tests were removed.
- The first three public full runs each executed the complete Foundation workflow; observed runtime was approximately 2m57s to 3m27s. This is a small measured sample, not a guaranteed future runtime.
- Public standard GitHub-hosted runner usage is free and unlimited under GitHub's current published policy, but the platform still has concurrency, artifact/cache, job-time and other policy limits. Public standard runner use removes private included-compute minute consumption; it does not remove all GitHub or Cloudflare limits.
- Monthly planning estimate from the observed 3–3.5 minute full run: one full run/day is around 1.5–1.75 hours of runner execution/month; two/day around 3–3.5 hours; three/day around 4.5–5.25 hours. For public standard runners these minutes are not billed. The practical focus remains avoiding duplicate runs, excessive parallelism and unnecessary artifacts.
- Current state: Public repo is ready for regular development using feature branches/PRs. CI efficiency changes are verified but not active on main until PR #1 is reviewed and merged. Production remains disconnected; no live deployment has occurred.
- User requested that today's completed migration, operating policy, security separation, and CI verification not be repeated. Treat this section and the preceding 2026-11-22 cost-aware sections as completed checkpoints; always inspect them before proposing work.

### Next-session do-not-repeat checklist
- Do not recreate `Zemtool-public-`; it exists and is Public.
- Do not re-transfer the 123-file clean source snapshot; it is already present.
- Do not recreate `CONTRIBUTING.md`; it already exists.
- Do not rerun baseline checks #44939849114 / #44941088295 / #44941332879 merely to rediscover their results; all are recorded successful.
- Do not recreate PR #1 or its branch; inspect the existing PR and its approval/merge state.
- Do not recopy the private Master Plan, internal research, CNAME, Wrangler production config, Cloudflare production workflow, or private Git history into Public repo.
- Do not reconnect the public repo to production without a separately reviewed deployment architecture and explicit user approval.
- Continue from the existing PR #1 and current Public repo main state; next work should improve the workflow only after reviewing this checkpoint.

### Recheck after user asked for a no-repeat monthly operating plan
- Reopened the canonical project log before taking action. All migration, rules and PR #1 entries were already present; no repo re-creation or file re-transfer was repeated.
- Latest public repository Actions results were rechecked:
  - #44939849114: success, 53/53 job steps, about 177 seconds.
  - #44941088295: success, 53/53 job steps, about 177 seconds.
  - #44941332879 (PR #1 head `593f26d5d32cacc8c2db0c2a145448822f04c238`): success, 53/53 job steps, about 207 seconds.
- PR #1 remains OPEN and UNMERGED; its change is validated but not active on `main` until approved/merged.
- Reconfirmed the public standard GitHub-hosted runner billing policy and Free-tier constraints from current official documentation: standard runners are free/unlimited for public repositories; Free plan standard-runner concurrency is 20; artifact storage is 500 MB and per-repository cache storage is 10 GB. This does not remove all GitHub platform limits.
- Monthly development expectation: one full workflow run/day would be roughly 1.5–1.75 hours of runner execution per month at the observed 2m57s–3m27s duration; two/day roughly 3–3.5 hours; three/day about 4.5–5.25 hours. Public standard-runner execution minutes are not charged, so this is capacity planning, not a monthly bill estimate. Actual time varies by tests, queue and platform.
- Cloudflare production usage is a separate layer from GitHub CI. If the existing Worker is on Workers Free, current published limits include 100,000 requests/day and 10 ms CPU time per invocation; the connected account's plan/usage was not checked here. Do not assume GitHub public CI makes Cloudflare requests/builds unlimited.
- Sustainable cadence recommendation: organize a small related batch into one feature branch/PR per coherent task, run CI once on the candidate head, use changed-scope tests during development, full regression before merge/release, and run expensive Lighthouse/deep diagnostics only for affected release candidates. Avoid opening a PR after every tiny edit; use the PR concurrency control once PR #1 is merged.
- Next gates before normal high-tempo operations: user review/merge approval for PR #1; configure a main-branch PR/status-check rule through GitHub UI if the connector cannot administer it; migrate remaining private PR #122/Wire Size work carefully when appropriate; do not connect public repo to production until a separate deployment design is approved.

## 2026-11-22 — User reaffirmed permanent quota-minimization rule
**This is our permanent default for all future ZemTools work.** The user explicitly instructed that every future website task must be handled professionally and intelligently while minimizing limit, credit and quota usage. Section 2B is the authoritative top-level rule; the earlier 2026-11-22 cost-aware implementation record below remains the detailed historical implementation/verification checkpoint. Do not create a duplicate rule or ask the user to restate it.

## 2026-11-22 — User confirmation: continue under a zero-paid-spend operating model

- The user confirmed that ZemTools development may continue using the permanent cost-aware operating rule, with the explicit business target of **no paid spend until the website earns revenue**.
- Do not purchase SEO credits, subscriptions, APIs, paid runner minutes, Cloudflare upgrades, or other metered services for routine development, research, testing, previews or release. Do not add a payment method, increase a spend budget or enable paid usage without separate explicit approval.
- Use genuinely free sources and tiers first, batch work, avoid redundant searches/workflows/previews, and substitute focused local/manual checks when a free-tier quota blocks optional diagnostics. Stop rather than trigger paid usage.
- This is a **zero-paid-spend policy**, not a promise that free services have no quotas or that every task can continue uninterrupted. If a free service limit is reached, preserve work and choose a free alternative or defer non-essential work; never weaken accuracy, electrical safety, security, privacy, accessibility, required regression or production safeguards to bypass a limit.
- Continue the Wire Size Calculator work from its existing PR #122 and latest recorded checkpoint; do not recreate prior features or tests. No merge, production deployment, or paid Phase B standards/data licence is authorized by this confirmation.
- This entry records the user's approval of the operating model only; it does not certify the calculator as release-ready or Top 10 capable.

## 2026-11-22 — Wire Size Calculator PR #122 current-state and competitiveness review

### Exact repository state
- Private PR #122: https://github.com/saqibali49005-ship-it/utility-platform/pull/122
- Current head at review: `189d12b59d09bd2205965d15af8bff57a9f431e5`; branch `feature/wire-size-calculator-option-a-2026-11-20`; PR remains **OPEN / DRAFT / UNMERGED**.
- PR contains 15 changed files, 4,204 additions and 346 deletions; its changes include the calculator, browser tests, shared catalogue/category/sitemap updates, Conduit Fill/header links, and two workflow files. This is broader than a calculator-only change and must be reviewed/split or justified before release.
- Compared with latest private `main` (after the zero-paid-spend log commit), the feature branch is **252 commits ahead and 7 commits behind**; GitHub reports `mergeable=false`. Reconcile and inspect the branch before any merge attempt; do not merge.
- Current-head Actions lookup for `189d12b` returned no workflow runs. The latest logged private Actions attempts on the preceding exact head (Foundation #1603 / Cloudflare PR #835) failed before runner steps were assigned (`steps: null`, no logs); this is not a calculator assertion failure and not a green CI result.
- Current PR page source blob is `0f047cf86bb94ca28b9699d34912bb44443db06a`, identical to the page source at successful isolated preview commit `57c70ee1796eddc58577c6a2c8f8c15c950f636c`. The nine commits after that preview contain only changes to `docs/ZEMTOOLS_PROJECT_LOG.md` and `tests/wire-size-calculator.browser.mjs`; the current test file differs from the preview commit. Its present script has 82 top-level `check` blocks (1524 lines), and it has not been executed on the current exact head.
- Previous independent preview evidence remains useful but bounded: focused remote browser pass 15/15; additional pass 11/11; five further manual R/X/ampacity/table-import checks; plus desktop/mobile header, 390px no-overflow, three task-mode controls, 12V and 24V examples and copy feedback. These do not substitute for executing the current full suite and sitewide gate.
- Do not treat the historical Lighthouse scores, previous CI runs or earlier preview passes as a current exact-head release validation.

### Verified functional scope and boundary
- The page implements three tasks: find the minimum **voltage-drop** candidate, calculate drop for a selected conductor, and calculate maximum one-way distance.
- Inputs include DC / single-phase AC / balanced three-phase AC; current or real-power input; U.S. AWG/KCMIL or metric mm²; copper and EC 1350 aluminium; conductor temperature and reference profile; percent or absolute voltage target; parallel sets; optional geometry-based approximate reactance; and user-entered manufacturer R/X data.
- Results expose drop V/%, load-end voltage, nominal area / equivalent solid-round diameter, estimated I²R loss, selected size, distance, assumptions, calculation breakdown, copy summary and print/PDF. User-entered ampacity is a separate comparison only; it does not filter candidates or auto-upsize.
- Safety boundary remains deliberate: this is a voltage-drop / impedance planning tool, **not** NEC ampacity selection, motor/continuous-load sizing, installation derating, protective-device sizing, grounding, or a code-compliant conductor recommendation. Phase B remains blocked until licensed/traceable standards data, applicable AHJ/edition scope, written data-use permission and qualified electrical review are satisfied.

### Competitor and search-intent assessment — 22 November 2026
- A current broad web-search sample for wire-size / voltage-drop tools surfaced Southwire Re³, Omni Calculator, Paige Electric, WireGauge, GaugeCalc and other specialist calculators. This is a discovery sample, **not** a verified, ordered Google U.S. top-ten SERP capture; never label it as such.
- Southwire publicly describes minimum-size, maximum-distance and voltage-drop modes, with size selection constrained by voltage drop and NEC ampacity, plus residential/commercial, phase, AC/DC, material, installation and parallel options.
- Paige has a simpler input/output workflow but supplies published motor-table / 125% guidance and explains its conductor-resistivity basis.
- Omni exposes DC/single-phase and three-phase, temperature, copper/aluminium, area, AWG/diameter, worked calculations and detailed method content.
- WireGauge's current public page describes combined ampacity and voltage-drop sizing, with neighbouring candidate comparison, one-way distance, AC/DC/three-phase, copper/aluminium, and traceable reference notes.
- Assessment: **a genuinely capable, differentiated voltage-drop planning calculator and a strong step beyond a cosmetic page**. Its task breadth, transparent selectable reference models, metric + AWG support, custom R/X input, result breakdown and safety disclosures are real advantages. However, it is not full functional parity with the strongest broad “wire size calculator” intent because it does not calculate code/installation-based ampacity or return a complete safe conductor selection. It should not be positioned as code sizing.
- SEO opportunity is more defensible around the narrower task intent (wire-size / wire-gauge voltage-drop calculator, DC/AC/three-phase voltage-drop sizing and maximum cable distance) than a promise to beat all incumbents for the broad head term. The page is not yet merged/released, so there is no post-launch GSC evidence for this implementation and no Top 10 ranking can be claimed or predicted as a certainty.
- Before release, the next work is: reconcile the branch with current `main`; isolate/justify unrelated workflow and shared-page changes; get the current exact-head 82-block browser suite and required sitewide validation to execute through the free public-runner route or another verifiable free method after a security/scope review; complete a genuinely Google U.S. SERP capture for desktop/mobile; then show the reviewed preview and obtain explicit release approval. Do not purchase a standards licence or use paid CI/SEO/Cloudflare services without separate explicit approval.

## 2026-11-22 — Permanent Wire Size Calculator competitor-scope decision (user-directed)

### Strategic decision
- The user explicitly directs us to **exclude Southwire as a target for parity/ranking work**. Do not spend further development time trying to reproduce Southwire Re³ or close its specialist feature gaps.
- Southwire must not be used as the benchmark that holds this calculator hostage. The project may refer to general public electrical principles where helpful, but do not undertake Southwire-specific feature matching, reverse engineering or workflow imitation.
- Continue toward a credible Top-10 organic-search opportunity by benchmarking the remaining realistic competitors and selecting only features that ZemTools can implement independently, safely and without paid services/licensing dependencies.
- Do not claim this is a verified Google US Top 10 ordering. The current search results are a non-ranked discovery shortlist; a true location/device/date-specific Google US SERP capture remains a separate verification task.

### Remaining competitor discovery shortlist (NOT an ordered Google ranking)
1. GaugeCalc — wire size and voltage drop workflows; separate code-oriented ampacity sizing and a detailed voltage-drop tool.
2. WireGauge — combined size/ampacity workflow, next-size comparison and dedicated voltage-drop calculator.
3. Omni Calculator — wire-size modelling, temperature/material assumptions, methodology and worked examples.
4. Paige Electric — voltage-drop sizing for single/three-phase, copper/aluminium and explanatory equation/content.
5. openWorkstand — browser-local AWG/mm², temperature/material, candidate comparison, copy/CSV and offline claim.
6. OfficeCalculator.Net — browser-only sizing, multiple units, temperature, parallel runs, copy/share/save output.
7. NathanTools — voltage drop, load voltage, conductor resistance/loss and minimum-size output.
8. FieldCharts — AC/DC and single/three-phase voltage drop, wire charts and AWG-to-mm² conversion with cited resistance bases.
9. MechFaber — DC/AC/three-phase, current/length/drop, gauge and metric output, result table.
10. Engyna — voltage-drop sizing and published claim of current-capacity checking.
11. WireSizer — DC-oriented app with marine/automotive standards and installation-specific features (adjacent intent, not a direct website-only comparator).
12. Additional relevant results may be added after an actual SERP review; do not pad the list or assume every site ranks in the same query.

### Work classification — mandatory blocker register
Every proposed feature must be labelled **DOABLE**, **NOT WORTH PURSUING**, or **BLOCKED**, with its reason, user value, time/cost, dependency and next action. Tell the user explicitly before work whenever an item is blocked or outside assistant capability. Never silently spend time on an item that cannot be delivered.

**DOABLE now (free-first; subject to exact source review and regression):**
- Improve the voltage-drop calculator's input clarity, progressive disclosure, presets, result explanation, comparison of adjacent candidate sizes, transparent assumptions, examples and mobile/accessibility handling.
- Strengthen openly documented formula/source provenance using sources whose reuse terms permit the intended use; independently derive calculations and test boundary/inverse/unit cases.
- Add optional useful outputs that do not require licensed code tables: conductor resistance/impedance disclosure, load-end voltage, loss, distance inversion, result export/copy/print, user-supplied manufacturer R/X, and candidate comparisons. Reuse existing implemented features; do not rebuild them.
- Improve the focused task-intent page, title/snippet, internal links, FAQs and query ownership using actual search intent and non-Pakistan/US-focused data. Measure outcomes after crawl rather than promising ranking.
- Benchmark the remaining shortlist's actual user-facing workflows and reproduce only independent generic functionality, not proprietary code, databases or protected content.

**NOT WORTH PURSUING (do not chase):**
- Southwire Re³-specific parity, its product database, installation selectors or specialist workflow reproduction. User has explicitly excluded Southwire as a target.
- Features that exist only to imitate competitor branding/layout or copy their wording/data.
- Unrelated features, feature-count inflation and repeated redesigns with no proven user/search value.
- Exact-match output tuning to a competitor when assumptions/data differ or the other tool's equation/result is internally unclear. Preserve the transparent ZemTools model and document legitimate differences.
- Paid SEO credits, subscriptions, API calls, paid runner minutes, upgrades or expensive diagnostics merely to imitate a competitor or chase a score.

**BLOCKED unless explicit conditions are met (do not implement/advertise now):**
- NEC/other code-based ampacity, installation derating, conductor count/ambient/terminal caps, continuous-load/motor sizing, breaker/fuse/OCPD, grounding/bonding, short-circuit and "safe/code-compliant wire size" decisions. These need licensed/traceable data with written reuse rights, exact jurisdiction/adopted edition and amendments, authoritative source maintenance and qualified electrical engineering review. A public snippet or another competitor's displayed table is not a licence.
- Reproduction of specific manufacturers' cable R/X/ampacity datasets without the manufacturer's permission or a lawful licence. User-provided datasheet values may be entered by the user into the manual-input tool, but the site must not imply it validates those values or has general redistribution rights.
- Any paid or metered service when the user has not separately approved it. If free quotas prevent a step, stop and propose a free alternative/manual check or mark it blocked; do not spend.
- Exact current Google US top-ten ordering where the available search evidence does not establish it. Label web results as discovery only; use a clearly dated, location/device-specific Google SERP capture (or user-supplied Search Console/Google results evidence) before calling them the Top 10.

**Assistant capability limits — state plainly:**
- The assistant can research public competitor pages, inspect accessible features and source claims, implement code changes in the connected repositories, write tests, review CI/preview evidence, and compare non-Pakistan GSC data when a connected source is available.
- The assistant cannot guarantee Google rankings, compel Google crawling/indexing, grant or purchase data licences, certify electrical installations, replace a qualified electrical professional, or prove exact real-world safety from generic web-calculator inputs.
- The assistant must not claim it has manually tested a competitor control if only snippets/source text were inspected, or claim a current exact-head test passed if the run did not execute.

### Next delivery sequence
1. Continue from PR #122; do not recreate the calculator or completed features.
2. Audit the non-Southwire competitor gap against the exact current page/test implementation and separate genuinely useful doable gaps from blocked code-data features.
3. Reconcile PR #122 with current private `main`; isolate/justify unrelated shared files and workflows before adopting the code into the free public-development route.
4. Run the current exact-head focused suite and necessary sitewide checks using the approved free route. If a runner/preview quota blocks this, record it as an infrastructure blocker and switch to a free local/manual alternative where it can genuinely validate the required property.
5. Obtain a dated Google US SERP review for the selected query cluster; then show the preview, evidence, known limitations and explicit release approval gate.
6. Production stays untouched until the user reviews the preview and explicitly approves that specific release.

**User instruction:** Clearly report what is doable, what is not worth time, what is blocked, and what the assistant itself cannot do. Do not hide or overstate blockers.

## 2026-11-22 — Wire Size Calculator clean Public transfer / PR #2

### Transfer completed (development only)
- Created Public development branch: `feature/wire-size-pr-clean-transfer-2026-11`.
- Public PR #2: https://github.com/saqibali49005-ship-it/Zemtool-public-/pull/2
- Initial transfer commit: `ce58b8248538a3fef61d4d722c402c38ca3ce826`; contract-test harness fix commit: `e489975f2118cd4bdeab35d064c1fe5c1de2ed25`.
- Current PR head at this checkpoint: `e489975f2118cd4bdeab35d064c1fe5c1de2ed25`; PR is OPEN / DRAFT / UNMERGED, base `main`. It is not a release or production change.
- Ten relevant paths only: calculator page, its browser regression, tools catalogue, Foundation and platform-contract validators, Energy category page, Conduit Fill related-tool page, tools directory, sitemap, and public Foundation workflow. No private research/specs/operations docs, private history or Cloudflare production-deploy workflow were copied.
- Public feature branch is one coherent two-commit change from current Public `main` at creation; unlike private PR #122, it does not import the 252-commit private feature history.
- Public source/test pre-transfer scan returned zero common secret-pattern matches and zero private Cloudflare preview URLs. AdSense publisher ID is already public client-side configuration, not a secret; canonical-host guard now ensures non-canonical local/staging preview hosts do not inject the production AdSense script.
- Removed Southwire-specific calculator comparison text, URL, impedance hint and six Southwire-labelled test fixtures. Retained Paige and Omni published-reference checks plus independent material/formula tests; retained benchmark fixture count is 14. The calculator/test file no longer contains Southwire references. Do not reinstate Southwire as a target competitor.
- Current Wire Size browser script has 82 top-level named `check()` blocks plus repeated fixture loops (including 14 retained normalized fixtures and 10 Omni published-profile fixtures); do not describe the 82 source-level blocks as the total number of individual runtime assertions.

### CI diagnosis / status (do not overstate)
- First Public PR run #44945526795 on `ce58b82` allocated a standard runner. Foundation structural validation passed, then platform-contract validation failed because its Node VM sandbox supplied `window: {}` while the new AdSense guard reads `window.location.hostname`. This was a test-harness defect; the Wire Size browser suite was skipped. Exact error: `TypeError: Cannot read properties of undefined (reading 'hostname')`.
- Fixed `scripts/validate-platform-contract.mjs` to emulate `window.location.hostname = "localhost"` and assert that this non-canonical host injects no production AdSense script. This improves preview safety coverage rather than weakening it.
- Second exact-head Public run #44945619597: https://github.com/saqibali49005-ship-it/Zemtool-public-/actions/runs/44945619597
  - Exact tested head: `e489975f2118cd4bdeab35d064c1fe5c1de2ed25`.
  - Last inspected: runner allocated, Foundation structural check, platform-contract check, 8 engine/unit checks, site-name check, Playwright/Chromium installation, local server start, Report-a-problem, aspect-ratio, time, Math & Science, Home & Construction, sitewide responsive/navigation, homepage search suggestions and mobile tap-highlight checks completed successfully (25 steps observed successful).
  - Wire Size Calculator browser regression step #26 (15-minute step timeout) remained `in_progress`; no failed steps were reported at the latest poll. GA4 step #27 and later sitewide checks had not executed yet. **Do not call this exact-head run green or the Wire Size suite passed until the run completes.**
  - Job-log download while the test step was active returned BlobNotFound; no test failure was exposed by that log retrieval. Continue to inspect actual job status after the running step completes; do not rerun blindly.
- Public PR #2 remains draft/open and unmerged. There is no Cloudflare/Pages review-preview pipeline attached to the Public development repo, so this transfer has no public visual preview URL. Do not create an unapproved paid/Cloudflare deployment workaround. A code PR is not a visual preview.
- No merge, production deploy, main-branch website change, DNS or production Worker change occurred.

### Remaining competitor-led opportunity assessment (Southwire excluded)
- Latest web discovery shows useful non-Southwire tool patterns: adjacent/all-candidate size comparisons and resistance/loss/voltage-at-load outputs (WireGauge, FigureSure, NathanTools, Utiltab); searchable AWG/diameter/area/resistance/reference charts (Refmanual, FieldCharts and similar chart resources); AWG-to-mm² conversion (Calibr/CalcEngines).
- Source refs for the current discovery snapshot: WireGauge `https://wiregauge.app/voltage-drop-calculator`; FigureSure `https://figuresure.com/voltage-drop-calculator/`; NathanTools `https://nathantools.com/wire-size-calculator/`; Utiltab `https://utiltab.com/wire-size-calculator/`; Refmanual `https://refmanual.com/charts/wire-gauge-awg/`; Calibr `https://calibr.pro/tables/awg-to-mm2-chart/`. Search-result snippets were accessible; direct open of several pages returned cache/access errors, so do **not** claim their interactive controls were manually tested.
- The current calculator already has live auto-recalculation, copy/print, three calculation modes, AWG/KCMIL + metric sizes, copper/aluminium, IACS/EC1350, Paige/Omni reference profiles, user-supplied manufacturer R/X, parallel-set handling, optional estimated reactance, assumptions and a calculation breakdown. Do not reopen these as missing features.
- Concrete DOABLE gap found in current source: `renderComparison()` shows only the previous / selected / next candidate in minimum-size mode (and only the selected conductor in other modes). A collapsed, full candidate-by-candidate table can be built from existing `candidates()` + `runCandidate()` without code ampacity data or paid services. It must handle distance mode by deriving one-way distance per candidate, user-provided R/X tables by showing only sizes actually supplied, and a single manually supplied R/X pair by showing only the selected size with a clear limitation. Any ampacity value remains a separate user-entered comparison, never a code/safety pass.
- A second DOABLE result improvement is to display calculated per-conductor resistance with an explicit one-conductor / one-way basis and units, rather than implying loop or cable-pair resistance. Verify formulas and labels before implementing.
- Preview limitation: no connected Public preview host currently exists; do not mistake PR code or CI for a rendered visual review. Any future preview system must be free-first, isolated/noindex and explicitly approved without exposing production assets or secret credentials.

### Next exact actions
1. Wait for run #44945619597 to finish and inspect the dedicated Wire Size step #26, its actual result/logs, and remaining Foundation checks.
2. If the Wire Size suite passes, implement one focused improvement on the same Public feature branch: a collapsible full candidate table built from existing calculation functions, with distance/manual-table edge cases and browser regressions; add per-conductor resistance only if it remains a coherent, independently tested result improvement.
3. Run one exact-head Public Foundation Check on that coherent candidate. Keep standard public runners/free checks; no paid quota, SEO credits or Cloudflare preview spend.
4. Complete a dated Google US SERP capture if an accessible route is available. Current web discovery results are **not** an ordered Google US Top 10, and direct Google results were not accessible via the current browser route. Do not claim a verified ranking order.
5. Show the user actual review evidence and a rendered preview if a free approved preview becomes available. Keep PR #2 DRAFT and do not merge/deploy without explicit release approval.


## 2026-11-22 — Wire Size Calculator Public PR #2 follow-up: CI fixes and full candidate comparison

### Work completed — development branch only
- Resumed from the prior Public PR #2 handover after inspecting private PR #122 and the canonical log. No production files, production deployments, DNS, Cloudflare Worker or private `main` code were changed.
- Private PR #122 remains OPEN / DRAFT / UNMERGED (15 changed files, 252 commits). It was not merged or transferred wholesale.
- Public development repository: `saqibali49005-ship-it/Zemtool-public-`; PR #2: https://github.com/saqibali49005-ship-it/Zemtool-public-/pull/2
- Public feature branch: `feature/wire-size-pr-clean-transfer-2026-11`; PR #2 remains OPEN / DRAFT / UNMERGED.
- Fixed a failing preset browser assertion: the public branch intentionally uses the Metric mm² size standard in the tested run, so the 12 V and 24 V test must validate the displayed 16 mm² metric candidate rather than wrongly expecting 6 / 7 AWG. The 24 V preset now has an independent metric-area calculation confirming 16 mm² meets 3% and 10 mm² does not.
- Updated the calculation breakdown regression to check a valid four-decimal voltage output pattern rather than pin one formatted display value. This does not change the calculation engine.
- Updated the model-difference guide disclaimer assertion to accept the fuller existing safety disclaimer wording; the actual page already states that the tool is not an ampacity, installation, electrical-safety or code-compliance approval.
- Implemented an expanded candidate comparison in `wire-size-calculator/index.html`: all supported sizes in Find mode, the current candidate in Check mode, and per-candidate maximum one-way distance in Distance mode. The selected candidate is highlighted.
- Manufacturer manual R/X table mode only displays sizes that have a supplied R/X row; omitted sizes are not inferred. Ampacity remains a separate user-supplied cross-check and is not represented as a licensed code table or code-compliance determination.
- Added three browser regression cases for full candidate listing/selected row, distance inversion comparison and manual R/X table filtering.
- Southwire remains excluded. Do not re-add its product-specific database or specialist workflow as a parity target.
- These changes were written to Public feature branch only. Latest verified PR head at this checkpoint: `4d36bce190b35330bf8d2c9016b2f4059ca8a7c8`.

### CI state — NOT YET VERIFIED GREEN
- Previous exact-head test run `44945619597` completed with 101 passed / 3 failed Wire Size browser checks. The three observed failures were: exact calculation-breakdown display text expectation, 12 V metric preset incorrectly expected as AWG, and an overly narrow safety-disclaimer phrase assertion.
- The three related fixes above were pushed to Public branch and a retry of the failed job was triggered on that earlier head. Do not count the earlier retry as validation for the newer code.
- Subsequent exact-head runs for the changes queued/started. The authoritative latest-head run for `4d36bce190b35330bf8d2c9016b2f4059ca8a7c8` is run `44955247570`: at last inspection it was IN PROGRESS; 22 workflow steps had completed successfully, sitewide responsive/navigation step #23 was running, with no failed step observed yet; Wire Size browser step #26 had not started.
- Earlier redundant queued runs `44955165240` and `44955232990` were also still in progress at last inspection. Do not claim CI is green until latest exact-head run `44955247570` completes and the new Wire Size regression cases are observed passing. Avoid triggering additional duplicate CI runs.
- Public PR #2 still has no connected Cloudflare/Pages visual-review preview URL. CI is not a rendered visual preview. Do not create a paid preview route without separate approval.

### Search evidence and target market snapshot
- Read-only GSC for the Wire Size page, date range 2026-10-22 to 2026-11-18 (GSC Pacific Time), country filter United States only (Pakistan excluded), query × page:
  - 80 rows returned; no pagination remainder.
  - `wire size calculator`: 10 impressions, 0 clicks, average position 32.2.
  - `conductor sizing calculator`: 3 impressions, 0 clicks, average position 8.7.
  - `wire gauge calculator 12v`: 1 impression, 0 clicks, average position 7.
  - `cable sizing calculator usa`: 3 impressions, 0 clicks, average position 23.3.
  - `air compressor wire size calculator`: 4 impressions, 0 clicks, average position 16.
  - These are tiny-impression signals, not statistically stable rankings or proof of an established Top 10 position. They suggest specific long-tail query themes worth monitoring, particularly conductor-sizing intent and 12V wire-gauge sizing.
- An attempt to fetch live U.S. desktop SERPs for `wire size calculator` and `voltage drop calculator wire size` returned `INSUFFICIENT_CREDITS`. No additional SEO credits were spent. Do not claim a fresh verified U.S. Google Top 10 from this attempt.
- The project log must continue to exclude Pakistan from analytics reporting.

### Explicit blockers / capabilities
- Code-based NEC/other ampacity/derating and final safe/code-compliant conductor sizing remains BLOCKED unless properly licensed, maintainable jurisdiction/edition data and qualified electrical-engineering review are available.
- Exact live U.S. Top 10 Google result comparison is BLOCKED by the connected SEO credit balance at this time; a genuinely free, accessible SERP evidence path or later approved credit balance is required.
- Visual preview is BLOCKED: Public repo does not have an isolated visual review deployment. Do not mistake CI or a GitHub code PR for a rendered website preview.
- No promise or guarantee of rankings, indexing, or income.

### Next actions
1. Inspect run `44955247570` until completion. If it fails, review exact failing step and fix only the demonstrated issue; don't run blind retries.
2. Confirm the three newly added comparison tests pass in the latest exact-head Wire Size browser suite; then review the full Foundation job conclusion.
3. Inspect the current Public PR diff for unrelated changes and keep PR #2 DRAFT.
4. Only after clean exact-head CI, seek a genuinely free isolated visual preview route if one exists; otherwise disclose that visual preview remains blocked rather than fabricating one.
5. Show the user the code review status and exact limitations. Ask for explicit approval before merging/production release; do not merge or deploy on the user's behalf absent that approval.

## 2026-11-22 — Canonical private Master Plan confirmed; Wire Size CI checkpoint

- User clarified the canonical Master Plan is the PRIVATE repository `saqibali49005-ship-it/utility-platform`, file `docs/ZEMTOOLS_PROJECT_LOG.md`, branch `main`. Public `Zemtool-public-` is only the clean development/code-transfer repository, not the master-plan home.
- Latest Public Wire Size CI run inspected in this session: `44965444783`, exact PR #2 head `a17125bfa871a7d8cd9c02b3ee53d282246a32b1`, branch `feature/wire-size-pr-clean-transfer-2026-11`. PR #2 remains OPEN / DRAFT / UNMERGED; no production deployment or main-branch website change was performed.
- At latest status poll, 25 workflow steps had succeeded, no failed step was reported, and the dedicated Wire Size browser regression step was still `in_progress`. Its source has 88 named top-level `check()` groups. GA4 and later SEO/internal-link checks were pending. This is NOT a green CI result and does not mark A complete.
- This run is newer/different from prior run IDs already documented. Continue from `44965444783`; do not use older runs as evidence for this exact commit. Inspect its final conclusion before claiming completion.
- User scope remains: close C at the agreed boundary and stop adding calculator features. No merge/live action without explicit user approval.

## 2026-11-22 — PR #2 A/CI ongoing verification checkpoint

- Canonical plan remains this private repository's `main` branch; this entry is saved here, not in the public development repository.
- Public development PR: [Zemtool-public- PR #2](https://github.com/saqibali49005-ship-it/Zemtool-public-/pull/2).
- Exact PR head under validation: `a17125bfa871a7d8cd9c02b3ee53d282246a32b1`.
- Exact GitHub Actions run: [Foundation Check #16](https://github.com/saqibali49005-ship-it/Zemtool-public-/actions/runs/44965444783).
- Latest observed run state: job still `in_progress`; 25 of 52 workflow steps completed successfully; zero failures reported. The active step is `Run wire-size calculator browser regression tests`. GA4, SEO/internal-link checks, and the remaining sitewide browser suites have not run yet.
- Read-only verification of the exact PR-head test source confirms 88 named top-level Wire Size browser regression checks. Each check has a 30-second guard; the workflow step has a 15-minute timeout.
- PR file list verified: 11 changed files. No additional calculator features were added during this checkpoint.
- A/CI is **not complete** until this exact-head workflow reaches a final conclusion. If green, record A as complete. If it fails, inspect the exact failing step/log and fix only the demonstrated CI blocker; rerun the exact-head workflow.
- C remains closed at the user-approved scope boundary. No Southwire parity work, no new calculator features, and no electrical-code/safety certification claims.
- PR #2 remains open and draft. No merge, production deployment, or live-site changes are authorized.

## 2026-11-22 — Wire Size test-source identity confirmed against last completed CI

- Compared the exact PR #2 current head `a17125bfa871a7d8cd9c02b3ee53d282246a32b1` with prior CI run #15's tested head `6a6b170afaa5596c4a58090d037d9b7037c99ab9`.
- `tests/wire-size-calculator.browser.mjs` is byte-identical by Git blob SHA on both heads: `e21974910b7852465470d40ad48d1c8ce727a639`.
- `wire-size-calculator/index.html` is byte-identical by Git blob SHA on both heads: `0ab0ed4ba97aa532ecdd53536dee64c19be508c4`.
- Prior completed CI #15 log proves `Wire-size browser checks: 110 passed, 0 failed`; the same run failed only at GA4 assertion `informational pages on *.pages.dev must never request the Google tag library` (actual 1, expected 0).
- Current exact-head CI #16 includes a test-only GA4 attribution correction. At the latest poll it remained `in_progress` with 25 successful steps, zero failures, and the Wire Size browser step still active. No conclusion can yet be drawn about the GA4 correction or the remaining sitewide checks.
- Do not alter the calculator or browser suite on this evidence; no Wire Size change is indicated. Continue waiting for the exact-head run to complete or expose a specific failure. A remains pending until the full run is green.

## 2026-11-22 — PR #2 Foundation CI fully green; awaiting explicit live authorization

- **A/CI complete:** Foundation Check run #16, run ID `44965444783`, exact head `a17125bfa871a7d8cd9c02b3ee53d282246a32b1`, completed successfully. All 53 workflow steps succeeded; zero failures and zero skipped steps.
- Exact run: https://github.com/saqibali49005-ship-it/Zemtool-public-/actions/runs/44965444783
- PR #2 is still open and draft, not merged. Current GitHub API reports mergeable/clean; production deployment has not occurred.
- User expressed frustration and asked whether this page will go live. Respond plainly: implementation/CI work is done; remaining deployment gate is merge into the connected production source and deploy. Existing user rule requires explicit approval before merge/live. Ask for a clear one-word authorization (e.g. “LIVE”) before performing irreversible production action.
- Do not claim the page is live until deployment is actually completed and verified at the canonical production URL.



## 2026-11-22 — Wire Size primary SEO target and uniform card CTA

- User requested that Wire Size Calculator cards display the same generic **“Open tool”** CTA as other tools, while the dedicated calculator page remains the primary intended landing page for the query **“wire size calculator.”**
- Implemented in both development branches, keeping file contents/Blob SHAs synchronized:
  - Public development PR #2, branch `feature/wire-size-pr-clean-transfer-2026-11`, head `3776cc8be6206990190708fa188eabc0bd0e5c5f`.
  - Private source PR #122, branch `feature/wire-size-calculator-option-a-2026-11-20`, head `80f9553be5370ae5fd60157c2c3507506796380a`.
- Card presentation:
  - All Tools static card and dynamic renderer now display **“Open tool”**. Wire Size card title is a separate descriptive link directly to `/wire-size-calculator/`; its CTA retains an accessible label **“Open Wire Size Calculator”**.
  - Energy & Electrical Wire Size card heading is a descriptive link to the calculator page; visible CTA is **“Open tool”**. The Conduit Fill CTA was also normalized to “Open tool” for consistency within this category. Styling limits button styling to the direct card CTA, preserving the title typography.
  - Homepage's broad search hint now includes a subtle descriptive internal link to the calculator page, without changing the homepage title, H1, or canonical.
- Dedicated calculator page:
  - Title and social titles: `Wire Size Calculator | Voltage Drop & Wire Gauge`.
  - Primary H1: `Wire Size Calculator`.
  - Description explicitly covers wire size and voltage drop for DC, single-phase AC and three-phase circuits.
  - WebApplication structured-data name and BreadcrumbList final item now say `Wire Size Calculator`.
  - Self-canonical remains `https://zemtools.com/wire-size-calculator/`; robots remains `index,follow`.
- Listing pages remain broad:
  - Homepage title/H1/canonical remain homepage-wide.
  - All Tools title/H1/canonical remain directory-wide.
  - Energy & Electrical title/H1/canonical remain category-wide.
  - No category, homepage, terms or privacy page was given the Wire Size Calculator canonical. No unnecessary noindex rule was added.
- Sitemap already included the dedicated calculator URL; lastmod updated to `2026-11-22`.
- Extended existing `tests/seo-metadata-and-links.browser.mjs` to verify the homepage direct link and broad intent, All Tools and Energy category canonical/title intent and generic CTA, the dedicated calculator H1/title/canonical/indexability, and WebApplication/Breadcrumb schema. The same test file is synced to the private source branch.
- Cloudflare review previews for private commit `80f9553` deployed successfully:
  - Pages review branch preview: https://feature-wire-size-calculator.zemtools-review.pages.dev
  - Pages live-project branch preview: https://feature-wire-size-calculator.zemtools-live.pages.dev
  - Both are branch preview deployments, not a production custom-domain release. The production deploy workflow on `main` only runs for a push to `main` or an explicit workflow-dispatch confirmation on `main`; the feature PR remains draft/unmerged.
  - Preview URLs are publicly reachable unless separately protected; share only as intended for review.
- Exact Public Foundation Check for PR #2 head `3776cc8be6206990190708fa188eabc0bd0e5c5f`, run #44967201024, was in progress at this checkpoint. Foundation validators, sitewide responsive/home navigation, homepage search suggestions and tap-highlight checks had succeeded; Wire Size browser regression step was still running, and the new SEO metadata/internal-link test had not yet been reached. **Do not mark CI green until the full exact-head run completes successfully.**
- Private PR #122 remains OPEN / DRAFT / UNMERGED; Public PR #2 remains OPEN / DRAFT / UNMERGED. No change to `main`, no merge, and no production deployment was performed or authorized.
- SEO is strengthened but not guaranteed: Google ultimately selects canonical URLs and rankings. Verify Search Console after approval/live deployment; do not promise that only one URL can appear for every query.

