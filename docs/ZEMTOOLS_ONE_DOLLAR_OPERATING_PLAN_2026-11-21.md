# ZemTools — One-Dollar Operating Plan

**Date:** 21 November 2026  
**Plan code:** ZT-CORE-2026 | ONE-DOLLAR OPERATING SYSTEM  
**Status:** Draft for user review — documentation only  
**Main baseline:** e047c3b27971647f64131d5bb3f8fdc670fab576  
**Business goal:** Earn the first legitimate US$1, then use measured evidence to build sustainable revenue.  
**Cost rule:** Free-only by default. No paid SEO tools, APIs, credits, runner upgrades, ads, backlink packages or subscriptions without a separate explicit user decision.

> This is the operating procedure for the project. docs/ZEMTOOLS_PROJECT_LOG.md remains the canonical decision and progress ledger. This file does not replace it; the log must link here and record material decisions, changes, evidence and handovers.

---

## 1. Mission and business strategy

ZemTools is not being built to maximize URLs, commits or Lighthouse screenshots. It is being built to solve useful tasks, attract the right visitors and earn revenue without damaging trust or site stability.

The first target is one legitimate dollar, not an arbitrary traffic milestone. The working monetization assumption is Google AdSense because the repository already contains an AdSense publisher ID and loader. The user should confirm that AdSense is the intended first-revenue channel. Affiliate links or other revenue streams are considered only when they genuinely help the visitor.

The order of work is:

1. Make the product genuinely useful and reliable.
2. Make the right canonical page discoverable and understandable to Google.
3. Earn relevant search impressions and real clicks from the intended market.
4. Measure real visitors and meaningful tool outcomes.
5. Activate compliant monetization and measure actual revenue.
6. Scale only the pages and clusters that demonstrate evidence of demand.

A new tool is not automatically the answer to low traffic. A redesign is not automatically an improvement. A page that is indexed does not automatically need another SEO edit.

## 2. Latest connected data: the usable baseline

### Measurement scope

- Search Console property: sc-domain:zemtools.com.
- Primary market: United States only for the GSC baseline below.
- GSC period: 18 August–18 November 2026.
- GA4 property: properties/563701545, Zemtools Website.
- GA4 period: 24 October–20 November 2026; property timezone Asia/Karachi.
- The GSC and GA4 reporting timezones differ; do not compare daily rows as if their dates roll over at the same time.
- Pakistan is excluded from all SEO and analytics recommendations. The GSC country filter used USA. No all-country numbers are used as this plan's market baseline.

### US Search Console snapshot

| Page or query | Impressions | Clicks | CTR | Average position |
|---|---:|---:|---:|---:|
| Time Calculator page | 643 | 0 | 0% | 13.5 |
| Query “time calculator” on that page | 497 | 0 | 0% | 6.7 |
| Wire Size Calculator page | 260 | 0 | 0% | 70.3 |
| Remove Line Breaks page | 300 | 0 | 0% | 86.3 |
| Significant Figures /calculator/ | 124 | 0 | 0% | 43.4 |
| Fence Calculator | 25 | 0 | 0% | 9.6 |
| Gravel Calculator | 53 | 0 | 0% | 15.1 |
| Business Hours Calculator | 6 | 0 | 0% | 32.2 |
| Duplicate Line Remover | 12 | 0 | 0% | 10.5 |

The US page report contained 20 impression-bearing pages, 1,534 page impressions and zero clicks for this period. This is an early-stage search footprint, not proof that every page is broken. Search Console average position is an aggregate metric, not a guaranteed fixed rank for every person, device or search.

### What this means

- **Time Calculator is the clearest current search signal.** The main query has 497 US impressions and an average position of 6.7 but no click. This deserves a careful search-result/snippet and intent review at the right time.
- **Do not edit Time Calculator immediately.** The canonical project log records a title/description experiment deployed through PR #114 on 18 November 2026 and explicitly sets an observation hold. On 21 November that change is only a few days old. Respect the freeze. Earliest mature 28-day review: around 19 December 2026, allowing for Search Console data lag. No title, description, content or calculator change before then unless there is a real defect or the user explicitly requests it.
- **Wire Size needs search visibility, not cosmetic SEO churn.** The production page currently has 260 US impressions at average position 70.3. PR #122 is a separate unmerged review task; its staging code does not change production search results. Finish its correctness and release process independently. Do not describe it as a top-10 result.
- **Remove Line Breaks has impressions but is far down the results.** A later review should diagnose query intent and competing result types before recommending edits.
- **Fence and Gravel are protected from generic re-optimization.** The user previously reported roughly 10–12 rounds of recommendations/attempts for these pages. Their current small US samples do not justify restarting broad audits. Reopen only for a specific new defect, intent change, meaningful evidence or explicit request.
- **Low-impression pages stay in observation.** Do not force another rewrite or create a near-duplicate because a report contains a handful of impressions.

### Indexing baseline

Ten sampled URLs (homepage, Time, Deck Joist Blocking, Wire Size, Business Hours, Significant Figures, Fence, Gravel, Word Counter and Sod Staple) returned PASS / Submitted and indexed, successful fetches, allowed indexing and matching declared/Google canonicals at inspection time. This is a sample, not an all-page guarantee. It does not justify repeatedly requesting indexing for every page.

Legacy .html inspection rows for Paint and Tools showed old September 2026 crawls and older cross-domain canonical signals, while the current _redirects file contains .html-to-slash 301 rules. Treat these as stale evidence requiring a live redirect check and later reinspection, not as proof that current redirects are broken. /calculator.html and /wire-size-calculator.html were already reported as pages with redirects to the slash URLs.

### GA4 baseline

The connected GA4 country audience breakdown showed 8 US organic-search sessions and 8 active users between 24 October and 20 November 2026, with 12.5% engagement rate and zero key events. The sample is very small. The existing purchase key event did not record an event in the connected report. This does not prove AdSense has earned nothing: GA4 purchase is not an AdSense revenue report.

The connected reporting tools do not provide a complete US-filtered landing-page report in one read. Do not use an all-country landing-page table to claim US page performance. For US page-level engagement, apply a United States country filter in the GA4 interface or use a future free connector/report that supports it.

---

## 3. First-dollar reality: monetization must actually be switched on

A site cannot earn an AdSense dollar merely because a publisher ID or loader script exists in the repository.

### Repository evidence checked

- Root ads.txt exists and contains: google.com, pub-5440482047619484, DIRECT, f08c47fec0942fa0.
- The Privacy Policy says AdSense is integrated, Auto ads are switched off, and no ad units are currently configured to display ads.
- In a ten-page source sample, the AdSense loader appears in the homepage HTML; it was not found in the sampled Time, Significant Figures, Business Hours, Fence, Gravel, Wire Size, Deck Joist Blocking, Word Counter or All Tools pages.
- The connected tool set has no AdSense account/reporting connection. Therefore actual AdSense site-review status, Policy Center state, ad-serving status, ads.txt account status, Page RPM and earnings are unknown.

These are repository findings, not proof of account approval or rejection. Google says a site must be approved before it can show ads and a publisher needs original, policy-compliant content. Sources: [AdSense eligibility](https://support.google.com/adsense/answer/9724), [connect and review a site](https://support.google.com/adsense/answer/7584263), [ads.txt status](https://support.google.com/adsense/answer/12170222).

### First-dollar sequence

**Gate A — confirm account readiness; no code change yet.**

The user checks the AdSense account for:
- ZemTools site status: Ready / allowed to show ads.
- Policy Center: no blocking issue.
- ads.txt: Authorized or Not applicable as shown by AdSense.
- Payment and identity setup: no pending task that blocks payment.
- Auto ads and manual ad units: current settings and whether any unit is actually configured.

Do not repeatedly remove and re-submit the site. Do not invent account status from source files.

**Gate B — choose a controlled, policy-safe placement.**

Only after the site is approved and the user authorizes implementation:
- Start with one clearly labelled, non-intrusive ad placement on a genuinely useful page with meaningful supporting content.
- Keep a generous visual gap from Calculate buttons, results actions, navigation, menus, form controls, copy/share/download buttons and other click targets.
- Never disguise ads as site navigation, tool controls or download links.
- Do not insert ads into a non-content page merely to create inventory.
- Do not ask the user, family, friends or visitors to click ads. Never click the site's own ads, use traffic exchanges, bots, incentivized visits or paid click schemes.
- Verify desktop and mobile positions, consent behavior where required, and that the ad does not cause layout shift or obstruct the calculator.
- Expand to other pages only after ad policy, usability and actual serving are verified.

Google warns against ad placements near navigation, download links, buttons and applications where users may click accidentally: [Ad placement policies](https://support.google.com/adsense/answer/1346295). Google also requires certified consent management for personalized ads to users in the EEA, UK and Switzerland; check the account's current consent setup and Google's current requirements before serving ads in those regions.

**Gate C — measure actual revenue.**

Use AdSense's actual page views, ad impressions, estimated earnings and Page RPM. Do not use GA4 purchase as a substitute. Google's Page RPM formula is:

Page RPM = (Estimated earnings / Page views) × 1,000

Illustrative arithmetic:

| Actual Page RPM | Page views needed for $1 |
|---:|---:|
| $0.50 | 2,000 |
| $1.00 | 1,000 |
| $2.00 | 500 |
| $5.00 | 200 |

These are scenarios, not a forecast. ZemTools' actual Page RPM is unknown until ads are approved, served and reported. Source: [AdSense Page RPM](https://support.google.com/adsense/answer/112030).

**Immediate business blocker:** the current Privacy Policy says Auto ads are off and no ad units are configured. After account readiness is confirmed, implementing and validating the first safe ad placement is likely a more direct first-dollar step than building another tool.

---

## 4. The launch-once, then-freeze page standard

No one can honestly guarantee a page will never need a future change. Google can change its systems, competitors can add features, standards can be updated, bugs can be discovered and users can reveal a new need. The achievable standard is: launch only when all known gates pass, record exactly what passed, then freeze the page unless a defined trigger justifies reopening it.

A page is **Launch-Ready** only when all gates below have evidence.

### Gate 1 — keyword and search intent

- One primary task/intent cluster has one intended canonical owner URL.
- Record the target country (United States), language, user, problem and why this page deserves to exist.
- Inspect the existing catalog and query ownership before selecting a new tool.
- Check the current Google results on desktop and mobile using free public search; distinguish calculators, apps, articles, videos, directories and forums.
- Review direct competitors' real features, inputs, formulas, assumptions, outputs, error handling, examples, privacy, mobile usability and friction. Record Observed / Not observed / Unverified / Not applicable.
- Use matched inputs where calculations can be compared. Do not copy code, assume formula parity, fabricate competitor traffic/backlinks or claim a Google Top 10 without actually observing it for a defined query, country, device and date.
- If evidence is weak, do not build the page yet.

### Gate 2 — product and calculation quality

For calculators:
- Define formula, units, rounding, assumptions, exclusions and data sources before implementation.
- Create independently hand-checked example cases.
- Test typical, minimum, maximum, zero, negative (where valid), decimal, unit-conversion, boundary, invalid and empty inputs.
- Test reset, result state, all modes, copy/export/print/share where present.
- No result may imply code compliance, professional certification or certainty the model cannot support.
- Use qualified/licensed data and review for regulated, electrical, structural, medical or other safety-sensitive decisions. If required data or review is unavailable for free, explicitly narrow the scope or stop. Never invent a missing standard.

### Gate 3 — content that helps the user

- H1, introduction and tool controls immediately make the page's task clear.
- Explain how to use the tool, how the calculation works, units and important assumptions.
- Include at least one correct worked example that has been independently checked.
- Cite primary sources for technical constants, standards or official requirements.
- Answer real task questions. FAQs are included only when they clarify real user needs.
- Do not add generic filler to hit a word count.
- State limitations and how to interpret the result.
- The page must satisfy the visitor without requiring them to search again for a safer or more complete answer.

### Gate 4 — on-page SEO and query ownership

- Unique, truthful title and meta description based on the reviewed search intent and current competing snippets.
- One clear H1; headings describe actual page sections.
- Title, description, H1, Open Graph and Twitter metadata agree and do not advertise unsupported features.
- Self-referencing canonical; correct index,follow when the page is ready for indexing.
- Valid page-appropriate structured data only. Structured data is not a ranking guarantee.
- Correct trailing-slash URL, no accidental .html duplicate, working breadcrumb and a single sitemap entry.
- Category, homepage and All Tools pages act as directories/links; they do not copy the dedicated page's full task-targeted introduction or detailed answer.
- Search/catalog routing takes users directly to the canonical tool URL.
- Check internal links and related-tool relevance. If no genuinely related tool exists, omit Related Tools rather than adding weak links.
- Freeze launch title/description and avoid casual changes. Reopen only when a mature query/page/CTR sample or a real intent mismatch justifies it.

### Gate 5 — mobile UX, accessibility and product behavior

- Check at minimum a 390 px mobile viewport and a desktop viewport (for example 1365 px).
- No horizontal overflow, clipped results, overlapping labels, hidden controls or broken menus.
- Inputs have visible labels; controls work with keyboard and have visible focus; result/error announcements are understandable.
- Touch targets, contrast, readable type and spacing are usable.
- No console errors introduced by the page.
- Header, search, mobile menu, breadcrumbs, footer and legal links match the approved shared system.
- Do not change shared header/footer styles while working on one calculator unless the task is specifically about the shared shell.

### Gate 6 — technical SEO and performance

- HTTP 200 on the canonical route, valid HTTPS, no redirect chain, working CSS/JS/assets.
- robots.txt allows intended pages; canonical and sitemap agree; no accidental noindex.
- Check Search Console status of key URLs, including Google-selected canonical and last crawl. A successful live inspection is not a guarantee of indexing.
- Check internal links, 404s, broken assets and redirect behavior.
- Run Lighthouse/PageSpeed lab checks on preview where available; distinguish lab data from field data.
- When sufficient real-user field data exists, target Core Web Vitals “good”: LCP ≤ 2.5 s, INP < 200 ms and CLS < 0.1 at the 75th percentile. Before sufficient field data exists, label Lighthouse results as lab results, not real-user Core Web Vitals.
- Do not redesign or rewrite stable code to chase a one-off score. Fix evidenced problems and retain before/after results.

### Gate 7 — privacy, ads and policy

- Privacy Policy accurately describes the current analytics/ad configuration.
- Do not claim Auto ads, consent tools, cookies or ad units are active when they are not.
- ads.txt and AdSense site settings match the actual publisher account.
- Ads must be clearly distinguishable and far from tool controls.
- No copied competitor content, hidden links, deceptive downloads, misleading buttons, invalid traffic or incentivized clicks.

### Gate 8 — independent verification and release

- Formula/unit tests pass.
- Browser tests cover main workflows and edge cases.
- SEO tests cover metadata, canonicals, robots, schema, sitemap, links and query-owner separation.
- Sitewide regression covers the shared shell and representative page-specific behavior.
- The exact current commit is deployed to an isolated preview. Confirm the visible preview corresponds to that commit; never reuse an older preview as proof.
- User reviews the preview and gives explicit approval.
- Production release requires separate explicit release authorization.
- After release, verify live HTTP status, canonical, main interaction, analytics and ad placement if applicable.

Only when these gates pass may a page be marked **Launch-Ready — Verified**. After launch, apply the observation hold in Section 8.

---

## 5. Preventing header/footer and cross-page regressions

This is a system rule, not something to remember informally during every task.

### One shared design authority

The current repository has two conflicting design references:
- MASTER-REFERENCE.md names the Significant Figures Calculator (calculator.html) as the locked visual reference.
- MASTER-DESIGN-REFERENCE.md names the Time Calculator as the canonical visual reference.

Resolve this conflict once through side-by-side desktop/mobile review and a documented decision. Until then, do not assume both are authoritative and do not make broad design changes based on either document alone. Keep the shared CSS/JS architecture and stable pages intact.

### Protected shared shell

Treat master-header.css, master-tool-design.css, master-ui.js, shared header markup and footer pattern as protected shared components.

Before any shared-shell change:
1. List every route that loads the affected shared file.
2. Capture desktop and mobile screenshots for the approved reference page and representative pages from every page family.
3. Make the smallest shared change; avoid global selectors or broad overrides.
4. Run header, search, mobile menu, breadcrumb, footer and legal-link tests across all canonical sitemap routes where feasible.
5. Run mobile and desktop overflow checks and compare screenshots.
6. Inspect page-specific CSS for collisions.
7. Test a rollback path before the user approves release.

For a calculator-specific change, scope CSS to that calculator's body/class namespace. Do not add general footer, header, h1, button, input or body overrides for a local problem.

### Regression matrix

Retain a route inventory derived from sitemap.xml, grouped into:
- Homepage and directories.
- Math/time calculators.
- Home & Construction calculators.
- Energy & Electrical calculators.
- Text/developer utilities.
- Policy/about/contact pages.

Every shared-shell release must test the whole route inventory or clearly record which routes were not tested and why. No broad global style release is considered verified from one page screenshot.

---

## 6. Search, competitor and keyword research — free-only method

Use only:
- Search Console query/page/country reports.
- Google Analytics 4 read-only connected reporting.
- Google search results, Autocomplete, Related Searches and People Also Ask where visible.
- Google Trends (free) for relative interest patterns, not exact search volume.
- Official competitor pages, product documentation, public calculators and public discussions.
- Search Console Links report for known links, and manually verified editorial mentions.
- Free PageSpeed Insights, Lighthouse and Chrome DevTools.
- Free structured-data and rich-results validators.
- GitHub project code, PR history, tests and logs.

Do not use paid keyword databases, paid SERP credits, paid backlink reports, paid AI/SEO subscriptions, Firecrawl credits, paid traffic, purchased backlinks or paid runner upgrades. If exact keyword volume, keyword difficulty, competitor traffic or backlink data is unavailable from free sources, record **Unknown**. Do not estimate it as fact.

### Competitor review standard

For a candidate query:
- Capture the top 10 organic results in the US, desktop and mobile, on a stated date.
- Add the strongest direct specialist competitor even if outside the top ten.
- Separate web calculators from apps, videos, forums and articles.
- Compare the end-user job and actual workflow, not just feature counts.
- Use the same input values to compare outputs when models allow it.
- Document assumptions and differences; do not claim competitor parity from one example.
- Recheck only when a page is being launched, new evidence suggests a changed result set, or an important competitor materially changes.

### Backlinks and authority

No paid backlink building, PBNs, automated comments, mass guest-post outreach or link exchanges. First earn reasons for others to cite ZemTools:
- genuinely useful free tools,
- transparent calculations and source citations,
- original examples, tables or small datasets,
- helpful participation in relevant communities without spam,
- direct outreach only when a page solves a real problem for the recipient's audience.

Measure actual referring domains/links using Google's free Search Console Links report and manual verification. Do not set an arbitrary backlink count as a goal.

---

## 7. Priorities for the current phase

Priority is based on current evidence, prior project decisions and the shortest path to the first dollar.

| Priority | Work | Decision and reason |
|---|---|---|
| 1 | Confirm AdSense readiness and serving state | First-dollar blocker to clarify. Privacy Policy currently says Auto ads are off and no ad units are configured. Account approval and revenue are unknown. Verify account state before changing code. |
| 2 | Keep the Time Calculator observation hold | No immediate edits. Its snippet experiment was deployed on 18 Nov 2026 under PR #114. Wait until a full observation window is complete (earliest around 19 Dec) before revisiting the snippet. |
| 3 | Complete Wire Size PR #122 independently | Its production page has US impressions but is around position 70.3. PR #122 is not live. Finish its test/preview/review steps honestly; keep electrical safety limits. Do not claim top-10 parity or guaranteed ranking. |
| 4 | Diagnose Remove Line Breaks later | 300 US impressions, average position 86.3 and no clicks. Need a new intent/competitor hypothesis before a change. |
| 5 | Protect Fence and Gravel | User has already reported repeated optimization cycles. No generic re-audit or rewrite; only reopen for a specific new problem or explicit request. |
| 6 | Resolve legacy URL evidence only if live checks show a defect | Current _redirects file contains .html-to-slash 301 rules. Some Search Console inspection records are old and may be stale. Test current HTTP behavior first. |

Do not create a new tool simply to keep development busy. Before any new page, require a documented keyword/URL owner, a genuine user need, a competitor gap and a complete Launch-Ready path.

---

## 8. Freeze, observe and reopen rules

After a page passes Launch-Ready and is deployed:
- Freeze title, meta description, page structure and feature scope for an initial 28–42 day observation window unless there is a correctness, security, privacy, policy or serious usability defect.
- Do not keep changing snippets because one day's impressions or average position moved.
- Do not repeat a fix that has no new evidence.
- Do not call a page “finished forever”; label it Launch-Ready — Observation Hold.
- Reopen only for a specific bug/regression, policy/standards update, changed search intent, meaningful GSC/GA4 trend, competitor change that matters to users, or explicit user request.
- On reopening, write the previous work, new evidence, unresolved issue, proposed smallest change, acceptance criteria and test plan before editing.

Google says search changes may take days to months to be reflected, and no ranking or indexing outcome is guaranteed. Source: [Google Search people-first guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

---

## 9. Measurement cadence

### Weekly — short operational check only

- Check live outages, broken key routes or regressions only when there is a trigger or scheduled check.
- Do not run broad SEO rewrites or index requests every day.
- Check that a current PR remains on its intended branch and production is untouched.

### Every 2 weeks — focused search and product review

- GSC US query × page: impressions, clicks, CTR, average position and owner URL.
- Identify whether the query is gaining impressions, losing position, or receiving impressions on the wrong URL.
- GA4: US organic users/sessions and engagement. If a country-filtered page report is unavailable, do not infer US page engagement from an unfiltered report.
- Check tool-success/copy events only when correctly implemented and verified.
- No change if the sample is too small or the observation hold is active.

### Monthly — first-dollar and site health review

Record:
- AdSense actual estimated earnings, Page RPM, page views and ad impressions (when the account/report is available).
- US GSC impressions, clicks, CTR, query/page ownership and indexed key URLs.
- US GA4 organic sessions, active users, engaged sessions and tool-success events where measurable.
- Current canonical/redirect/indexing anomalies.
- Mobile/desktop field Core Web Vitals where sufficient field data exists; lab scores separately.
- Actual free/referring links that can be verified.
- Decisions: improve, hold, expand, postpone or stop.

### Quarterly

- Review only clusters/pages with enough data to support a useful decision.
- Revisit a competitor matrix only when a page is being launched or a meaningful market/product change occurs.
- Check AdSense, privacy/consent and technical-source requirements before expanding those features.

---

## 10. What the assistant can actually do for free

| Work | What can be done with current connected access | Boundary |
|---|---|---|
| Read project state | Read GitHub branches, files, PRs, diffs and canonical log | Must inspect current state before every task; memory is not the project database |
| Build and edit | Create a feature branch, edit files, write tests/docs and open a draft PR | Never write to main or production by default |
| GSC/GA4 review | Read connected Search Console and Analytics data | Use US-only filters for this business plan; report timezone and date window |
| Keyword/competitor research | Public Google results, official sites, free Autocomplete/Trends and GSC queries | No paid search-volume or backlink data; unknown means unknown |
| QA | Source audit, independent arithmetic, repository tests and GitHub Actions when a runner is available | If a runner does not allocate, tests are blocked—not passed. Do not buy more runner capacity |
| Preview | Use an existing free isolated preview workflow or a separate review-only environment when the account allows it | Verify exact commit and preview response. A deployed preview is not automatically browser-tested |
| Production release | Prepare a release and verify it after authorization | Cannot merge/deploy without explicit approval and separate release authorization |
| AdSense | Audit repository code, policy text, ads.txt and ad placement | No connected AdSense account/reporting tool. The user must confirm readiness and actual earnings |
| Google ranking/revenue | Analyse measured outcomes and recommend experiments | Cannot guarantee top 10, traffic, AdSense approval or the first dollar by a date |

If a free service/tool is unavailable or blocked, stop that path, report the exact blocker and use a genuinely free fallback. Do not repeat a credit-consuming request after a service says it is out of credits. Do not suggest a paid upgrade unless the user explicitly asks for paid alternatives.

---

## 11. One active task and the fixed release workflow

One feature/task at a time. Research and documentation can proceed separately, but do not start several unrelated coding projects while the current one is unresolved.

For every task:

1. **Recover history:** Read docs/ZEMTOOLS_PROJECT_LOG.md, relevant specs, current branch/PR and previous test evidence.
2. **State the problem:** one sentence, exact evidence, expected user value, scope and non-goals.
3. **Define acceptance:** formula, UX, SEO, performance, accessibility, regression and release checks that apply.
4. **Create isolated branch:** confirm the base SHA; never assume the branch is up-to-date.
5. **Implement narrowly:** only relevant files. Preserve existing behavior.
6. **Inspect the diff:** check every changed file and unexpected side effects.
7. **Run tests:** unit, calculation, browser, SEO and sitewide regressions as appropriate. A skipped or unstarted test is not a pass.
8. **Handle blocked CI honestly:** runner allocation/quota failure is blocked verification. Do not mindlessly retry or claim tests passed. Use local/free checks only if actually available and record remaining gaps.
9. **Create current preview:** use the exact branch commit. Verify response, page behavior, mobile/desktop and screenshots where available. Stale previews do not count.
10. **User review:** show what changed, what did not, test evidence and known gaps. Wait for explicit preview approval.
11. **Production release:** require separate explicit release authorization. “Go” means continue the active staging task, not release production.
12. **Post-release check:** verify live HTTP status, canonical, main interaction, analytics and ad behavior where relevant.
13. **Update the ledger:** exact dates, branch, PR, commit, test results, preview, release state and next step.

### Permanent command meanings

- **Code 40:** start the next justified item from the project plan, after checking history and evidence.
- **Go:** continue the current active staging/research task; does not authorize production.
- **Review:** audit current work and evidence; do not restart completed work.
- **Preview:** show the exact current staging preview.
- **Approve:** approval of preview only.
- **Release authorization:** the separate authorization required for production release.

### Required status words

Use only:
- Proposed
- In Progress
- Implemented — Not Verified
- Completed — Verified
- Observation Hold
- Blocked
- Postponed
- Rejected

No status can be upgraded without evidence.

---

## 12. Current next actions

1. **User confirms AdSense site status:** Ready / Not ready / In review, and whether the account shows ads.txt Authorized. This is the one missing account fact that changes the monetization work.
2. **No immediate Time Calculator edit.** Hold until the full observation window is complete (earliest around 19 December 2026).
3. **Continue PR #122 only as its own task.** Current production page ranking is not evidence that PR changes are live. Complete test/preview/review/release steps honestly.
4. **Before enabling the first ad unit**, inspect the selected page layout and consent requirements; place an ad only where it cannot be mistaken for a tool control.
5. **No new tool/page is approved by this plan.** New keyword candidates still need a separate shortlisting and approval step.

### Definition of first-dollar progress

Report these milestones separately:
- AdSense account ready.
- ads.txt authorized.
- Ad code verified on the intended monetized page.
- Ad request observed.
- Ad impression reported.
- First estimated earnings greater than $0.
- First finalized/paid $1, if the user means payout rather than estimated earnings.

An estimated $1 in AdSense reports and a $1 bank payout are different milestones. Payment threshold and timing depend on the actual AdSense account/payment profile and are not assumed here.

---

## 13. Official references

- [Google Search: helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google Search: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search: Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Google Search: canonical URLs and redirects](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Search Console: URL Inspection limitations](https://support.google.com/webmasters/answer/9012289)
- [AdSense: eligibility requirements](https://support.google.com/adsense/answer/9724)
- [AdSense: connect and review a site](https://support.google.com/adsense/answer/7584263)
- [AdSense: ad placement policies](https://support.google.com/adsense/answer/1346295)
- [AdSense: Page RPM formula](https://support.google.com/adsense/answer/112030)
- [AdSense: ads.txt status](https://support.google.com/adsense/answer/12170222)
- [GA4: data filters and permanent effects](https://support.google.com/analytics/answer/13296761)

---

**Release state:** documentation-only, on a separate feature branch for review. No site code, calculator page, sitemap, production Worker, main branch or live setting was changed by this plan.
