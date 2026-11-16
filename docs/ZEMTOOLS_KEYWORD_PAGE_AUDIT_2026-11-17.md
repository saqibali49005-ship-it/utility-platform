# ZemTools — 22-Tool Keyword-to-Page Audit
**Audit date:** 2026-11-17  
**Repository baseline:** main branch, master-log SHA `0f9dc66feaf1b08e0a093dafd92466fcf7b2f985`  
**Scope:** all 22 calculator/tool pages in the current sitemap; query evidence excludes Pakistan.

## Executive verdict

- **All 22 tool URLs were found by the site crawler and returned HTTP 200, were marked indexable, and had exactly one H1.** Each tool page had a title and meta description in the crawl output. The crawl reported no missing-title, missing-description, missing-H1, duplicate-title, canonical-conflict or noindex issue for the tool pages.
- The live HTML review found the page titles, descriptions, H1s and headings generally aligned with each tool's real task. This is a sound on-page foundation; it is **not proof that every possible keyword variation is optimized or that the pages are ranking well**.
- Search Console's latest complete report available to this audit is **2026-10-17 to 2026-11-13** (Web, Pakistan excluded). It returned 213 query/page rows. Only 7 of the 22 tool pages surfaced query/page rows in this window. The strongest page visibility belongs to Wire Size (343 impressions; 117 query rows) and Time Calculator (139; 44 rows), but their primary head terms remain well outside page one. Most near-page-one examples are one to four impressions and should be treated as weak discovery signals, not validated opportunities.
- No reliable search-volume, keyword-difficulty, CPC or ranking-probability estimates are included. The OpenSEO keyword-metrics request was rejected because the connected organization did not have enough credits. **No paid keyword credits were spent.**
- **No site code, title, description, content, URL, sitemap or production configuration was changed.** All existing tools remain under the project's observation/no-repeat rules.

## Free GA4 measurement-health check

The connected GA4 Admin property `Zemtools Website` (`properties/563701545`) was checked using the free measurement-health endpoint:

- One web stream is configured, named `ZemTools`, with measurement ID `G-LX61P24FYK`.
- The Admin API reported **0 setup issues**.
- Enhanced Measurement reports scrolls, outbound clicks, site search, video engagement, file downloads, page changes and form interactions enabled.
- Three event-scoped custom dimensions are present: `tool_name`, `tool_path`, and `action_type`.
- One key event is configured: `purchase`. This is **not evidence of a real purchase or successful calculator completion**. The project log already notes that reliable successful-result events are not mapped across all tools; do not use this key event as a tool-completion KPI.
- GA4's web-stream default URI is `https://www.zemtools.com`, while the repository `CNAME`, site canonicals and project URLs use `zemtools.com` (without `www`). This is a **non-blocking configuration discrepancy to verify**, not proof of broken tracking. Do not change the property or production redirect behavior without a separate review and approval.
- GA4 Admin measurement-health does not verify that real production sessions are currently being recorded, nor does it filter out Pakistan or preview hostnames from user reports. Keep production business reporting restricted to the production hostname and exclude Pakistan as required.

No GA4 property setting, event/key-event configuration, source code or production deployment was changed during this check.
 
## Google Search Console URL Inspection — 22/22 tool pages indexed

A separate free Search Console URL Inspection check was run for all 22 calculator/tool URLs in the audit. The result was consistent across all 22:

- `verdict: PASS` and `coverageState: Submitted and indexed`.
- `robotsTxtState: ALLOWED` and `indexingState: INDEXING_ALLOWED`.
- `pageFetchState: SUCCESSFUL`.
- Google-selected canonical exactly matched the declared user canonical.
- Inspection reports `crawledAs: MOBILE` for every page.

This establishes that indexing eligibility and current index inclusion are not the broad blocker for the 22-tool set at inspection time. It does **not** establish first-page rankings, query relevance, clicks, or mobile-usability approval.

### Last crawl times reported by URL Inspection

| Tool page | Last crawl (UTC) |
|---|---|
| Significant Figures | 2026-11-11 20:45 |
| Pilot Hole | 2026-11-09 15:16 |
| Time Calculator | 2026-11-09 15:16 |
| Business Hours | 2026-11-09 15:12 |
| Aspect Ratio | 2026-09-22 02:47 |
| Remove Line Breaks | 2026-09-22 02:16 |
| Case Converter | 2026-09-22 01:07 |
| Word Counter | 2026-11-11 20:45 |
| Find & Replace | 2026-09-22 10:51 |
| Text Cleaner | 2026-09-22 00:52 |
| Duplicate Line Remover | 2026-09-22 02:37 |
| UUID Generator | 2026-09-22 03:02 |
| Paver Edge Restraint | 2026-09-22 03:19 |
| Deck Joist Blocking | 2026-09-22 03:10 |
| Wire Size | 2026-11-11 12:12 |
| Gravel | 2026-11-14 23:47 |
| Mulch | 2026-11-16 01:14 |
| Fence | 2026-09-22 01:25 |
| Sod Staple | 2026-09-22 02:26 |
| Spreader Calibration | 2026-11-15 23:28 |
| Paint | 2026-09-22 01:43 |
| Conduit Fill | 2026-11-09 15:14 |

All times are from the Search Console inspection response. Some last crawls date back to September; being indexed does not imply that Google has recrawled every recent content update. Use normal recrawl/indexing observation rather than repeatedly requesting indexing without a material page change.

### Inspection limitations

- Search Console returned `VERDICT_UNSPECIFIED` for mobile usability on these inspected URLs. Do not translate that into a mobile-usability pass or failure.
- Rich-results output detected Breadcrumbs and returned a PASS verdict, but the item label was `Unnamed item`; this is not evidence of a visible rich result or ranking boost.
- This check uses only free connected Search Console URL Inspection. No paid credits were used.

### Decision

- **No page edit or index-request resubmission is justified by this inspection.** All 22 are already indexed and use the expected canonical.
- The main growth bottleneck to investigate next is query-to-page relevance, ranking depth, authority/competition, and click-through after pages reach more competitive positions—not a sitewide failure to enter Google's index.
- Preserve all current observation locks. No code, metadata, sitemap, internal link, or production change was made.
 
## Technical crawl snapshot

Site audit: 50 pages crawled (free-plan crawl limit reached); all 22 tool URLs from the sitemap appeared in the page results.

| Check | Result |
|---|---:|
| Tool pages included in sitemap scope | 22 |
| Tool pages returning HTTP 200 | 22 / 22 |
| Tool pages marked indexable | 22 / 22 |
| Tool pages with exactly one H1 | 22 / 22 |
| Missing title / description / H1 reported on tool pages | 0 |
| Canonical-conflict / noindex issue reported on tool pages | 0 |
| Tool-page internal links counted by crawler | 10–14 per page |

The counts above describe technical crawl coverage, not ranking or content quality. Internal-link counts include site navigation/footer links; the crawl did not prove that every link is a strong contextual recommendation.

### Crawler warning — likely base-URL false positives, not cleared as confirmed defects

The crawl reported 17 broken internal links and 17 related nested 404 URLs, all originating from the Time Calculator and Business Hours Calculator. Inspection of both source files shows `<base href="/">` and relative navigation targets such as `tools/`, `about/`, `contact/`, `privacy/` and `terms/`. A browser resolves those targets from the site root because of the base element; the crawler appears to have resolved them relative to the calculator folder instead (for example, `/time-calculator/about/`). Treat these results as **probable crawler-resolution false positives**, not as a confirmed production defect. Do not rewrite the links based only on this crawl; re-check in a real browser before any code change.

The audit also stopped at 50 pages and reported 260 discovered URLs not crawled. The 22 tool pages were included, but this is not a complete crawl of every discovered URL. Lighthouse was not run.

One informational issue outside the 22-tool set: the Home & Construction category page's meta description was reported as 170 characters. This is a low-priority snippet-length observation, not a reason to reopen calculator pages.

## Keyword-to-page map

The primary and secondary terms below are **intent targets inferred from the actual tool, title, description and page content**. They are not claimed to have verified search volume. Secondary variants should normally be covered naturally on the same page; do not create separate synonym URLs.

| # | Tool page | Primary keyword / intent | Closely related terms to cover on the same page | GSC evidence and status |
|---:|---|---|---|---|
| 1 | `/calculator/` | Significant figures calculator | sig fig calculator; count significant figures; round to significant figures; significant-figure rules for operations | 30 impressions / 25 query rows / 0 clicks. Exact head term appeared at position 60 (1 impression); a few number-specific worked queries appeared at positions 8–14 with 1–2 impressions. **Head-term ranking weak; worked-example queries are tiny. Protected from re-optimization.** |
| 2 | `/pilot-hole-calculator/` | Pilot hole size calculator | wood-screw pilot hole size; pilot drill-bit size; clearance hole; countersink size; metric/imperial screw drill chart | 5 impressions / 5 query rows / 0 clicks. No convincing core-term ranking signal. **On-page intent is clear; collect more data.** |
| 3 | `/time-calculator/` | Time calculator | add time; subtract time; elapsed time; time duration calculator; total multiple durations; decimal hours | 139 impressions / 44 query rows / 0 clicks. Exact `time calculator`: 42 impressions, average position 37.6. Several apparent top-10 variants each have only 1–2 impressions. **Head term not page one; recent PR #89 release is protected.** |
| 4 | `/business-hours-calculator/` | Business hours calculator / workday calculator | working hours between dates; calculate business hours; holiday-excluded work hours; add/subtract work hours | 1 impression / 1 query row: `workday calculator` at position 5. **Good intent match, but a one-impression sample is not a proven ranking opportunity. Protected after recent work.** |
| 5 | `/aspect-ratio-calculator/` | Aspect ratio calculator | image aspect ratio calculator; video aspect ratio; calculate missing width/height; resize without changing proportions | No query/page row in this GSC window. **Metadata and page intent align; ranking evidence is not yet available.** |
| 6 | `/remove-line-breaks/` | Remove line breaks online | line break remover; join wrapped lines; preserve paragraphs; remove newlines from copied text | No current query/page row. An older logged report showed broad `line removal` impressions at very low positions; that is not a clean match to this page's task. **Do not chase the broad mismatch with a new URL.** |
| 7 | `/case-converter/` | Case converter online | text case converter; uppercase/lowercase; title case; sentence case; camelCase; PascalCase; snake_case; kebab-case | No query/page row in this GSC window. **On-page intent is clear; no performance-based edit justified.** |
| 8 | `/word-counter/` | Word counter | character counter; sentence count; paragraph count; line count; reading time | No query/page row in this GSC window. **On-page intent is clear; await query evidence.** |
| 9 | `/find-replace/` | Find and replace text online | find/replace tool; replace all; replace first match; case-sensitive; whole-word matching | No query/page row in this GSC window. **On-page intent is clear; await query evidence.** |
| 10 | `/text-cleaner/` | Text cleaner online | clean text; trim lines; remove extra spaces; remove blank lines; normalize line breaks | No query/page row in this GSC window. Keep this task distinct from line-break removal and duplicate-line removal. **No edit justified.** |
| 11 | `/duplicate-line-remover/` | Duplicate line remover | remove duplicate lines online; repeated lines in text; ignore-case duplicate removal; preserve first/last occurrence | Older logged GSC data showed a small `duplicate line remover online` signal around position 7. PR #82 recently expanded duplicate handling. **Protected for observation; don't make a synonym page.** |
| 12 | `/uuid-generator-calculator/` | UUID generator | UUID v4 generator; UUID v7 generator; UUID validator; inspect UUID version and variant | No query/page row in this GSC window. **On-page intent is clear; await query evidence.** |
| 13 | `/paver-edge-restraint-calculator/` | Paver edge restraint calculator | paver edging length; patio/walkway edge restraint; edging sections; paver spikes | No query/page row in this GSC window. **On-page intent is clear; await query evidence.** |
| 14 | `/deck-joist-blocking-calculator/` | Deck joist blocking calculator | joist blocking pieces; blocking cut length; deck blocking rows; lumber quantity | No query/page row in this GSC window. **On-page intent is clear; await query evidence.** |
| 15 | `/wire-size-calculator/` | Wire size calculator | wire gauge calculator; cable size calculator; voltage drop calculator; AC/DC cable sizing; 12V/24V; solar/inverter cable sizing | 343 impressions / 117 query rows / 0 clicks. Exact `wire size calculator`: 22 impressions, position 55; `cable size calculator`: 14, position 67.9; `inverter cable size calculator`: 10, position 81.4. `air compressor wire size calculator`: 4 at position 16; `wire gauge calculator 12v`: 1 at position 7. **Largest visibility test, but primary head term is not close to page one. Protected.** |
| 16 | `/gravel-calculator/` | Gravel calculator | gravel calculator in tons; gravel tons; cubic yards; driveway gravel; gravel base calculator; bags and cost | No query/page row in the latest window. Older logged GSC evidence included `gravel calculator tons` (21 impressions, position 10.5), `gravel calculator in tons` (11, position 9.8) and `gravel base calculator` (10, position 5.3). **Historically promising; protected after repeated optimization.** |
| 17 | `/mulch-calculator/` | Mulch calculator | mulch bags; cubic yards; garden-bed mulch quantity; coverage; compare bag and bulk quantities | No post-release query/page evidence yet; production release was 2026-11-16. **Observe; do not infer a ranking result yet.** |
| 18 | `/fence-calculator/` | Fence material calculator | wood fence material calculator; fence posts; rails; pickets/panels; concrete; gates and material cost | No query/page row in the latest window. Older logged GSC evidence included `fence material calculator` (16 impressions, position 6.8), `wood fence material calculator` (11, position 4.6) and `fence material and post calculator` (6, position 7.8). **Historically promising; protected after repeated optimization.** |
| 19 | `/sod-staple-calculator/` | Sod staple calculator | sod pins; landscape staples; sod staple quantity; staples by lawn area, edges and seams | 2 impressions, both branded `zemtools`; no non-brand demand signal in this report. Keep the calculator transactional and the separate Sod Staple Spacing Guide informational. **No change justified.** |
| 20 | `/spreader-calibration-calculator/` | Spreader calibration calculator | lawn spreader calibration; fertilizer spreader settings/calibration; drop spreader; rotary spreader; test-weight method | No post-release query/page evidence yet; recent production release. **Observe.** |
| 21 | `/paint-calculator/` | Paint calculator | how much paint do I need; wall/ceiling paint quantity; paint coverage calculator; coats; gallons/litres | No query/page row in the latest window. Older logged signals were very small (paint calculator: 1 impression at position 8; paint coverage calculator: 1 at position 20). **Protected after recent coverage guidance work.** |
| 22 | `/conduit-fill-calculator/` | Conduit fill calculator | NEC conduit fill; raceway fill calculator; conduit size; EMT/IMC/RMC/PVC fill; mixed-conductor fill | 24 impressions / 9 query rows / 0 clicks. `raceway fill calculator`: 1 impression at position 14; most other observed conduit-size variants were much lower. **Intent match exists, but evidence is small and specialist SERPs are crowded. Protected.** |

### Important interpretation

- GSC query/page rows are not the site's reconciled aggregate totals. Do not sum them and call the result total site impressions.
- A query at position 5 with one impression, or a single top-10 misspelling/variant, is not proof of stable top-10 ranking.
- No query row for a page means only that this report did not surface a query/page row in the selected window. It does not prove that Google has never ranked or tested that page.
- Do not pursue every variation as a separate keyword page. Match one primary task per existing URL and use genuinely useful secondary terms, examples and FAQ wording where appropriate.

## Intent overlap and cannibalization guardrails

1. **Time Calculator vs Business Hours Calculator:** Time Calculator owns clock-time and duration arithmetic. Business Hours owns dated work schedules, workdays and holiday exclusions. Keep each page's scope explicit.
2. **Wire Size vs Conduit Fill:** Wire Size estimates conductor size/voltage drop for a circuit. Conduit Fill checks aggregate conductor area against raceway capacity. Link as a workflow companion, not as interchangeable calculators.
3. **Remove Line Breaks vs Text Cleaner vs Duplicate Line Remover vs Find & Replace:** Preserve separate jobs: newline joining, general cleanup, duplicate-line removal, and targeted text replacement.
4. **Sod Staple Calculator vs Sod Staple Spacing Guide:** Calculator owns quantity estimation; guide owns educational spacing advice. Keep cross-links clear and the page purposes distinct.
5. **Significant Figures Calculator:** Keep all rounding/counting/arithmetic-significant-figure intent on the existing canonical `/calculator/` page; don't create single-purpose synonym pages from isolated numeric query strings.

## Prioritized decisions

### Keep under observation — no page edit in this audit
- Wire Size, Time, Significant Figures, Conduit Fill and Business Hours: recent work plus weak/low-volume current query evidence.
- Fence, Gravel, Paint and Duplicate Line Remover: historical page-one or near-page-one signals, but repeated recent optimizations/features are already under observation.
- Mulch and Spreader Calibration: just released; no meaningful post-release GSC evidence yet.
- All other published tools: crawl/indexability and on-page target alignment are present; no first-party query signal currently justifies another content change.

### Low-priority technical note
- Revisit the Home & Construction category description (170 characters) only as a contained metadata cleanup, after the current observation and release priorities. It is not a high-impact tool-page ranking blocker.
- Re-check the relative-link crawler warnings in a real browser before changing them; the source contains the root base element described above.

### What would justify reopening a page
Require at least one of: a reproducible technical/content defect; a sustained query cluster with enough impressions to assess; a clear page/query mismatch; or material competitive change that reveals a defensible user-serving gap. One-impression variants alone do not qualify.

## Current SERP spot-check (qualitative only)

These checks confirm that the broad head terms are competitive, but are not a complete SERP ranking study or a keyword-volume/KD report:

- Time calculators already offer add/subtract, duration lists and decimal-hour outputs: https://arraykit.com/time-calculator/ ; https://www.citationeasy.com/en/tools/time-calculator ; https://numutility.com/time-calculator/
- Conduit-fill calculators already include mixed conductor types, raceway families, NEC tables/limits, grounding-conductor handling and smallest-size recommendations: https://wireman.app/conduit-fill/ ; https://www.eee-corp.com/conduitfill ; https://kvcalc.com/tools/conduit-fill-calculator/ ; https://rdgateway.galco.com/engineering-calculators/conduit-fill-calculator
- Significant-figure calculators already provide count/round workflows, scientific notation and measured-number arithmetic: https://www.idomaths.com/sigfig.php ; https://www.1dollars.org/p/significant-figures-calculator.html

## Data sources and limitations

- Repository HTML: `main` branch pages for all 22 calculator URLs.
- Master plan: `docs/ZEMTOOLS_PROJECT_LOG.md`, current source SHA listed above.
- Site audit: 50-page crawl, free crawl cap; Lighthouse disabled.
- Search Console: `sc-domain:zemtools.com`, Web, country filter excludes Pakistan, final data, 2026-10-17 through 2026-11-13; 213 query/page rows.
- OpenSEO project market is United States / English. Project keyword metrics could not be retrieved because the organization's available credit balance was insufficient. No exact monthly search volumes, KD, CPC, traffic forecasts or ranking probabilities are asserted.
- Spot-check competitor pages are linked above; only the listed topic areas received qualitative SERP spot-checks.

**Final status:** Audit and keyword map complete as documentation. No content or production change approved or made. The next SEO review should wait for a newer complete GSC window and keep the Pakistan exclusion and recent-page observation rules.
