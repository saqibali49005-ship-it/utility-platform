# Sourdough Calculator — US Top-10 Competitor and Feature Audit (2026-11-19)

## Executive decision

**A strong ZemTools sourdough recipe/hydration calculator is technically feasible.** We can build a more complete and more accurate single-page web calculator than several direct top-10 web calculators, particularly by combining recipe creation, existing-recipe analysis, true hydration, recipe scaling, starter feeding, and share/print in one coherent workflow.

However, it would be inaccurate to claim that one page can be better than all ten results in every dimension:
- The top 10 is heterogeneous: it includes web calculators, an app, a YouTube video, a multi-tool directory and a Reddit discussion.
- BreadMath is an app with reminders, starter journaling and a bake timeline; Dough Dough at Home is a suite of roughly twenty specialist tools. A single calculator page should not pretend to replace those entire products.
- Strong direct competitors outside the reported top ten exist, including SourdoughCalc.app, Sauryo, BakersMath and SourdoughForge. These must be treated as part of the competitive field, regardless of their position in the dated KWS snapshot.
- We should not promise a ranking or publish an implementation until formula tests, mobile UX and content quality are reviewed.

**Recommendation:** proceed with a carefully scoped, unified Sourdough Recipe & Hydration Calculator as the intended product concept, subject to the user's explicit approval of the feature brief before any code is written.

## 1. Data scope and limitations

### Keyword and SERP source
The KWS Trends US report for the phrase “sourdough calculator” was updated 2026-11-14. It provides estimated US search volumes, its own SEO difficulty scores, related keyword rows and a top-10 snapshot.

KWS says its volume estimates are based mainly on Google Ads Keyword Planner together with another keyword database; its SEO difficulty is supplied by a separate database and is not a Google metric. Treat all figures as estimates, not exact Google query counts or guarantees.

The top-10 list below is the KWS snapshot dated 2026-11-14, not a personalized, live, location-independent Google rank check. Results can change by date, device, location and query wording.

### Keyword limitations
The free-source pass did not provide a verified export of every organic keyword each competitor ranks for. Therefore:
- The competitor keyword map below is based on the ranking page's title, headings, calculator labels and visible content, plus the KWS related-keyword list.
- These are observed topic/intent targets, not a claim that the domain ranks for every phrase listed.
- Exact per-domain organic keyword counts, search volumes, backlinks and traffic are unavailable under the zero-paid policy and are not invented.
- Related-query volumes overlap and must not be added together as one total demand number.

## 2. Main keyword cluster for one ZemTools page

| Search intent cluster | KWS Trends US estimated searches/month | KD | Proposed relevance |
|---|---:|---:|---|
| sourdough calculator | 2,000 | 1 | Primary page target |
| sourdough hydration calculator | 1,600 | 0 | Core hydration mode |
| sourdough starter calculator | 1,100 | 9 | Starter calculation mode |
| sourdough starter feeding ratio calculator | 790 | 24 | Starter feeding module |
| sourdough ratio calculator | 430 | 9 | Baker's percentage / ratio output |
| sourdough starter ratio calculator | 210 | 0 | Starter module |
| sourdough starter feeding calculator | 210 | 0 | Starter module |
| how to calculate sourdough hydration | 190 | 4–17 depending on the related row | Educational explanation and worked example |
| sourdough bread calculator | 170 | 7 | Main recipe builder |
| sourdough bread ratio calculator | 150 | 3 | Baker's math |
| sourdough feeding ratio calculator | 140 | 2 | Starter module |
| sourdough feeding calculator | 120 | 14 | Starter module |
| sourdough recipe calculator | 79 | 3 | Recipe builder |
| sourdough calculator app | 67 | 23 | Secondary phrase; do not imply we are an installed app |
| baker's percentage calculator sourdough | 20 | Not shown | Formula explanation |

The leading hydration, starter and feeding-ratio phrases form related tasks but do not all have identical intent. A single page may serve them with separate visible modes/sections and clear headings. Do not create near-duplicate pages simply to repeat each phrase.

### Proposed keyword-to-page mapping
- Primary page title/H1: Sourdough Calculator — Recipe, Hydration & Starter Ratios.
- Recipe mode: sourdough calculator, sourdough bread calculator, sourdough recipe calculator, sourdough ratio calculator.
- Hydration mode: sourdough hydration calculator, sourdough bread hydration calculator, calculate sourdough hydration.
- Starter section: sourdough starter calculator, sourdough starter ratio calculator, sourdough starter feeding ratio calculator, sourdough feeding calculator.
- Educational content: baker's percentage, true hydration, starter hydration, how the flour and water inside starter affect totals.
- Supporting content must explain the limits of the calculation; do not promise fermentation readiness or loaf quality based on percentages alone.

## 3. KWS top-10 snapshot and individual competitor review

### #1 — SourdoughCalculator.info
**Ranking-page topic / likely target cluster:** sourdough calculator, simple sourdough calculator, sourdough hydration calculator.

**Observed function:** inputs for flour, water and starter; outputs hydration, flour, water, starter and salt; clear/reset controls. The visible FAQ says it assumes a 100% hydration starter and presents default baker's percentages (including 67% water, 20% starter and 2% salt).

**Strengths:** simple interface, low friction and direct answer to the primary query.

**Limitations / opportunity:** its basic version offers little support for a non-100%-hydration starter or a two-way build/check workflow compared with more detailed tools. Do not treat its page as the whole market; stronger competitors exist below.

**ZemTools response:** exceed with true starter-moisture decomposition, Build Recipe and Check Recipe modes, target dough weight/loaf count and share/print.

Reference: https://sourdoughcalculator.info/

### #2 — That Sourdough Gal: Starter Ratio Calculator
**Ranking-page topic / likely target cluster:** sourdough starter ratio calculator, sourdough starter feeding ratio calculator, sourdough starter feeding calculator.

**Observed function:** two feeding calculators:
1. Enter a target total starter amount and custom starter:flour:water ratio; receive grams of starter, flour and water.
2. Select a target peak-time window; the tool suggests a feeding ratio and ingredient weights.

The time suggestion uses average intervals at approximately 75°F/24°C and warns that room temperature and starter strength affect timing. The same publisher has a separate baker's percentage/hydration calculator with flour, water, starter weight, starter hydration and salt.

**Strengths:** handles a user task that the basic recipe calculators may omit; explains ratios and provides an actionable feeding table.

**Limitations:** peak-time mapping is an estimate based on assumed conditions, not a guarantee. The feeding calculator and baker's math calculator are separate pages.

**ZemTools response:** integrate custom feeding ratio in the same page; any time estimate must be clearly labelled approximate and temperature/starter-strength dependent. Do not promise peak time.

References:
- https://thatsourdoughgal.com/sourdough-starter-ratio-calculator/
- https://thatsourdoughgal.com/sourdough-hydration-level-and-bakers-percentage-calculator/

### #3 — BRDCLC Bread Calculator
**Ranking-page topic / likely target cluster:** bread calculator, compare and scale bread recipes, baker's percentages, dough weight.

**Observed function:** gram and volume inputs for flour, water, salt and leaven; permits optional ingredients including milk, yeast, baking powder, poolish, starter, oil, sugar, butter, eggs and honey. Calculates dough weight, loaf/pizza yield and baker's percentages. Hydration assumes a 100%-hydration pre-ferment. Inputs are serialized in the URL for sharing.

**Strengths:** highly flexible ingredient set, multiple unit styles, total weight and yield, shareable recipes.

**Limitations:** site itself warns that cup-to-weight conversions are approximate because ingredient density and cup standards vary. Hydration assumptions around pre-ferments must be visible. A general bread calculator is not automatically a full sourdough starter-feeding workflow.

**ZemTools response:** support custom ingredients in a controlled optional section, keep grams as the authoritative input, explain any volume estimate, add a clear true-hydration calculation and a dedicated starter-feed module.

Reference: https://brdclc.com/

### #4 — Dough My God Sourdough Loaf / Hydration Calculator
**Ranking-page topic / likely target cluster:** sourdough hydration calculator, sourdough loaf calculator, true sourdough hydration, build/check recipe.

**Observed function:** two modes:
- Build a recipe from total flour, target hydration, starter amount, starter hydration and salt percentage. Outputs flour and water to add plus total flour, water, starter percentage, salt and dough weight.
- Check an existing recipe by entering flour, water, starter weight, starter hydration and salt grams. Outputs true hydration, total flour/water, starter percentage and salt percentage.
- Provides a copy-recipe action and worked formula examples.

**Strengths:** one of the strongest direct top-10 web calculator competitors. It explicitly decomposes starter into flour and water instead of treating starter as a separate mass. It includes the user's two most important tasks: building and analysing.

**Limitations:** visible core workflow is mainly one-flour/one-starter/one-salt; not a general multi-flour/custom-ingredient formula suite. It does not present a broad starter-feed planner in the same tool.

**ZemTools response:** must match the build/check workflows and independently test the same worked examples before we can claim parity.

Reference: https://doughmygod.com.au/pages/sourdough-loaf-calculator/

### #5 — YouTube tutorial result
**Ranking-page topic / likely target cluster:** video-led learning for sourdough calculator or sourdough recipe calculation.

**Observed result type:** a video, not an interactive calculator. The video itself could not be fully inspected in the current browser fetch, so no detailed feature claim is made.

**Strengths:** video can teach recipe workflow and demonstrate use.

**Limitations:** user cannot directly enter a recipe and receive a customized calculation from the video result itself.

**ZemTools response:** create an interactive tool page with short, original usage instructions and a worked example. A short demonstration clip could be considered later, but it is not required for calculator parity.

KWS result ID was the YouTube video xniLfEjJh-E. No claim is made about its exact contents.

### #6 — SourdoughRatio calculator URL
**Ranking-page topic / likely target cluster:** sourdough ratio calculator.

**Observed state:** the KWS snapshot listed https://sourdoughratio.com/calculator, but the URL returned 404 during this audit. The result may be stale, moved or temporarily unavailable.

**Decision:** do not treat it as a confirmed functioning competitor; recheck before implementation and before launch.

### #7 — BreadMath Android app
**Ranking-page topic / likely target cluster:** bread math / sourdough calculator app, hydration, recipe scaling and starter management.

**Observed function from the Google Play listing:** baker's percentages; multiple flour types; hydration including starter hydration; dough-style hydration ranges; starter manager and feeding ratio log; feeding reminders; bake timeline with process stages and timers; recipe scaling, recipe library and photo journal; offline/no account. The listing showed 500+ downloads at time of audit.

**Strengths:** broader baking workflow and personal record-keeping, designed for a mobile app.

**Limitations:** it is an Android application, not just a web calculator. Its reminders, journal and installed-app behavior are not features a single responsive page can fully reproduce as-is.

**ZemTools response:** match recipe math, hydration, feeding math, scaling, presets and mobile UX. A later PWA/offline capability can be considered separately. Do not promise native reminders, photo journal or app-library parity in the initial page.

Reference: https://play.google.com/store/apps/details?id=com.clearstackapps.breadmath&hl=en_US

### #8 — Dough Dough at Home tools directory
**Ranking-page topic / likely target cluster:** sourdough tools, sourdough calculator, recipe scaler, starter hydration and baking calculators.

**Observed result type:** a suite/directory of around twenty small tools, including starter hydration conversion, starter revival/strength, DDT, fermentation temperature, bake-day timeline, multi-loaf yield, recipe scaling, yeast-to-sourdough conversion, bread-machine conversion, discard substitution and other baking aids.

**Strengths:** broad topical breadth; each tool is focused on one user job.

**Limitations:** not a single calculator to compare feature-for-feature. Matching all twenty tools inside one page would create an overgrown, confusing product.

**ZemTools response:** one unified calculator covering the high-intent recipe/hydration/starter tasks; only add separate tools later if data demonstrates distinct search intent and user demand.

Reference: https://doughdoughathome.com/pages/tools

### #9 — Reddit discussion
**Ranking-page topic / likely target cluster:** users asking for a sourdough calculator or recipe calculator with custom workflow.

**Observed result type:** community discussion, not a calculator.

**User-request signals in the thread:** scaling recipes 2x/3x/4x, recipe presets, copying/sharing a formatted recipe, Celsius/Fahrenheit, water temperature and dough-temperature considerations. Treat this thread as qualitative evidence from one discussion, not a representative survey.

**ZemTools response:** support scaling, presets, copy/share, metric/imperial conversion. Keep temperature calculation as a separate optional, carefully validated feature rather than mixing a speculative fermentation prediction into the main math.

Reference: https://www.reddit.com/r/Sourdough/comments/1ik55pl/help_me_make_a_sourdough_calculator_tool_become/

### #10 — Omni Calculator Sourdough
**Ranking-page topic / likely target cluster:** sourdough calculator, baker's math, starter hydration, total dough weight and hydration.

**Observed function:** inputs for percentage starter, flour, water and salt; separate starter-hydration section; outputs starter flour/water, total dough weight, total flour, total water and total hydration. Provides explanatory article and worked examples.

**Strengths:** established calculator brand, educational content, clear baker's math sections and result explanations.

**Limitations / caution:** a competing product's self-published benchmark article alleges that Omni's starter math can understate true total hydration. That allegation is not accepted as fact in this audit; it has not been independently validated against Omni's interactive result in a reproducible test. We must test Omni ourselves with known inputs before making a public comparison.

**ZemTools response:** independently validate our formula using starter decomposition and publish a transparent worked example. Avoid making unverified claims about competitor inaccuracies.

Reference: https://www.omnicalculator.com/food/sourdough

## 4. Strong competitors outside the KWS top 10

A top-10-only audit would miss important newer competitors. The following tools surfaced in the additional live research:

### SourdoughCalc.app
A broad, advanced web calculator / toolbox. Visible features advertised include target loaf weight and loaf count, target hydration, starter percentage and hydration, multiple flour blend, dough-temperature / summer ice calculator, dough-handling guidance, ingredient breakdown, starter feeding, timers, copyable recipe card and separate tools for fermentation/aliquot, yeast conversion, bake schedule and related tasks.

This is a major competitive threat for feature breadth. Its comparison articles and scorecards are published by SourdoughCalc's own team; those are self-assessments, not independent evidence. Its listed technical features should be tested, not assumed accurate merely from marketing claims.

References:
- https://www.sourdoughcalc.app/
- https://sourdoughcalc.app/articles/best-sourdough-calculators-tested-2026
- https://sourdoughcalc.app/compare/best-sourdough-calculators-2026

### Sauryo
Visible functionality includes recipe editing by flour/hydration/starter/salt, total dough weight or piece count, custom ingredient liquid fractions, multiple flours, starter conversion and levain building, recipe presets and shareable recipe links.

Reference: https://www.sauryo.com/

### BakersMath
Visible sourdough presets and inputs for target hydration, flour, starter percentage, starter hydration and salt; shows water-to-add, starter flour/water and total dough. Related toolbox includes scaling, feeding and conversion utilities.

Reference: https://bakersmath.co/sourdough-calculator

### SourdoughForge
Provides a true hydration calculator that decomposes starter into its flour and water using its hydration ratio, then calculates total dough hydration.

Reference: https://sourdoughforge.com/ (true hydration calculator section)

### SourdoughDatabase
Provides recipe builder and a set of sourdough tools, including hydration, bake schedule and related recipe aids.

Reference: https://sourdoughdatabase.com/tools/

### Competitive implication
SourdoughCalc.app, Sauryo and Dough Dough at Home show that the current competitive field is deeper than the KWS top 10. We cannot design only against the ten listed pages and ignore these tools.

## 5. Feature parity matrix

Legend:
- Strong = present as a core visible capability.
- Partial = present with assumptions, limits or as a separate page/module.
- No/unclear = not observed in the audited page/result.
- Not applicable = result is not an interactive calculator.

| Competitor | Recipe build | Check existing recipe | True starter hydration | Feeding ratios | Scaling / target weight | Multi-flour / custom ingredients | Share / print | Timers / journal / suite |
|---|---|---|---|---|---|---|---|---|
| SourdoughCalculator.info | Partial | Partial | Limited / 100% assumption | No | Limited | No | Clear/reset | No |
| That Sourdough Gal | Partial / separate page | Partial / separate page | Yes on hydration page | Strong | Partial | No | Not central | Time-window guide |
| BRDCLC | Strong general bread | Partial | Assumes 100% pre-ferment | No | Yield / dough weight | Strong ingredient flexibility | URL share | No |
| Dough My God | Strong | Strong | Strong | No separate feed planner | Partial | Limited | Copy recipe | No |
| YouTube | N/A | N/A | N/A | N/A | N/A | N/A | Video | Educational video |
| SourdoughRatio URL | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | URL returned 404 |
| BreadMath app | Strong | Partial | Yes | Strong | Strong | Strong | App features | Strong native workflow |
| Dough Dough at Home | Distributed suite | Distributed suite | Strong as separate tool | Separate tool(s) | Strong separate scaler/yield planner | Several specialist tools | Tool-dependent | Strong suite |
| Reddit thread | N/A | N/A | N/A | N/A | User requests scaling | N/A | Discussion | Qualitative feedback |
| Omni Calculator | Strong basic | Partial | Starter section present; must independently test exact method | Limited | Partial | Limited | Share result | Educational article |

This is a page-level observed matrix, not a third-party feature benchmarking laboratory. “Not observed” does not prove a competitor lacks a feature elsewhere on its domain or app.

## 6. Can ZemTools build something as strong or better?

### Honest answer
**Yes — for a focused, high-quality single web calculator that targets the recipe-builder / hydration / starter-ratio cluster, we can match and improve on the core web workflows of the direct calculator pages.**

**No — we should not claim a single page will exceed all ten results in every product dimension.** BreadMath is an app, Dough Dough at Home is a suite of separate utilities, and YouTube/Reddit address content/community intent. SourdoughCalc.app and Sauryo are already very feature-rich and require independent testing.

The realistic competitive target is:
1. Match Dough My God's two-way build/check workflow.
2. Match That Sourdough Gal's custom starter feeding ratio math.
3. Match BRDCLC's flexible ingredient/yield concept where it adds real sourdough value.
4. Match Omni's clear total-dough, total-flour and total-water outputs, while independently proving the formulas.
5. Match app-level core recipe math/scaling, not native reminders or photo journaling.
6. Keep the page dramatically easier to use than a kitchen-sink suite.

## 7. Proposed ZemTools product specification

Working concept: **ZemTools Sourdough Recipe & Hydration Calculator**.
Category: Math & Science.
One canonical URL; no near-duplicate pages for close variants.

### Phase 1 — Must-have before launch

**A. Build Recipe mode**
- Choose a basis: total flour weight, target total dough weight, number of loaves and per-loaf weight.
- Set true target hydration.
- Set starter percentage and starter hydration independently (do not silently assume 100%).
- Set salt percentage.
- Calculate flour to add, water to add, starter amount, salt, total flour, total water, starter flour/water breakdown, total dough weight and per-loaf weight.
- Optional editable recipe presets such as country loaf, sandwich loaf, focaccia and pizza; label as user-editable starting points, not universal standards.

**B. Check Existing Recipe mode**
- Enter recipe flour, water, starter/levain mass, starter hydration and salt mass.
- Calculate starter's flour and water contribution.
- Show true total hydration, total flour/water, starter percentage, salt percentage and total dough weight.
- Show apparent/added-water hydration separately only if clearly labelled; never conflate it with total hydration.

**C. Scale Recipe**
- Scale by multiplier, number of loaves or target dough weight.
- Preserve baker's percentages and all ingredient ratios.
- Allow target weights per loaf and totals.
- Avoid rounding errors in internal math; round only displayed gram values.

**D. Starter Feeding Ratio module**
- User supplies target starter mass plus a custom seed:flour:water ratio.
- Output exact grams for each component.
- Explain that predicted peak time cannot be determined from ratio alone.
- A time estimate may be a future opt-in feature only if clearly caveated by temperature, starter strength and flour; no guarantee.

**E. Ingredient and flour support**
- Optional multiple flour types with a percentage or weight split; the base baker's math remains by total flour weight.
- Optional custom additions with known water fraction for inclusions / liquids.
- Do not claim precise flour absorption ceilings or dough feel from flour name alone without validated data.
- Metric and imperial weight entry; volume measures are approximate only and must be clearly labelled because cup density varies.

**F. Sharing and usability**
- Copy recipe, printable recipe card, shareable URL (input state encoded safely; no personal data).
- Mobile-first, keyboard-accessible, visible validation, no login, fast client-side recalculation.
- Reset / presets / input locking so one field changing does not unexpectedly erase the rest.

### Phase 2 — Only after formula verification and user feedback
- DDT (desired dough temperature) water-temperature calculator, with friction/mixing factor explicitly provided.
- Summer ice substitution using heat-balance calculations only after formula/source validation.
- Bake schedule builder or timers as a distinct sub-tool only if user research and demand justify it.
- Optional PWA/offline behavior; do not try to reproduce a full native app on first release.

### Explicitly out of initial scope
- Automatic fermentation-ready time guarantees.
- Claims that hydration alone predicts dough handling or crumb quality.
- Flour absorption limits by cultivar/protein without a defensible reference model.
- Fermentation or starter-health predictions presented as exact.
- A photo diary / social network / recipe library comparable to a full mobile app.
- Twenty separate tools inside one page.

## 8. Formula correctness and acceptance tests

A calculator is only better if the math is demonstrably correct. These equations should be documented and tested before UI implementation.

Let:
- S = starter mass
- h = starter hydration as a decimal (100% = 1.00)
- Fm = main flour added
- Wm = water added

Then:
- Starter flour = S / (1 + h)
- Starter water = S − starter flour
- Total flour = Fm + starter flour
- Total water = Wm + starter water
- True hydration % = 100 × total water / total flour
- Salt % = 100 × salt mass / total flour

When building from a target total flour F, target true hydration H, starter percentage L and salt percentage Q:
- Starter mass S = F × L
- Starter flour = S / (1 + h)
- Starter water = S − starter flour
- Main flour to add = F − starter flour
- Total target water = F × H
- Main water to add = F × H − starter water
- Salt = F × Q
- Dough mass (without optional inclusions) = F + F×H + F×Q

Use percentages as decimals in calculations; e.g. 75% = 0.75.

### Required benchmark examples
1. 500 g total flour, 75% true hydration, 100 g starter at 100% hydration, 2% salt:
   - starter flour 50 g; starter water 50 g
   - main flour to add 450 g
   - main water to add 325 g
   - salt 10 g
   - total dough 885 g

2. 500 g total flour, 70% true hydration, 100 g starter at 100% hydration, 2% salt:
   - starter flour 50 g; starter water 50 g
   - main flour 450 g
   - main water 300 g
   - salt 10 g
   - total dough 860 g

The calculation must reproduce both examples exactly (subject only to display rounding) and should be cross-checked with hand-calculated independent test cases, including non-100% starter hydration, zero salt, 150% starter hydration, very small/big amounts, multiple loaves and unit changes.

## 9. SEO and content execution notes

- One canonical page should target the main query and closely related recipe/hydration intent. Use distinct sections for build, check, feeding and scaling.
- Write unique explanatory content around true vs apparent hydration, baker's percentages, starter feeding ratios, recipe scaling, flour split and assumptions.
- Use formula explanations and worked examples to establish trust; don't pad with generic sourdough articles.
- Add relevant internal links from Math & Science and related calculator pages only after review.
- Structured data, FAQ markup and meta descriptions should be based on visible page content and current guidelines; don't add unsupported ratings/reviews.
- Benchmark KWS keyword volumes are estimates. Watch actual GSC query/page data after launch; don't promise rank or traffic.

## 10. Decision gate

The user has approved this as a promising keyword opportunity, but this audit itself does **not** authorize implementation or production deployment.

Before writing code:
1. User reviews and approves the Phase 1 feature specification.
2. Formula acceptance tests are signed off.
3. The exact page scope and whether a DDT feature is phase 1 or phase 2 is agreed.
4. Work begins only in an isolated branch / preview, not production.
5. Test desktop/mobile, formula cases, accessibility, URL sharing, page speed, SEO and regression.
6. User approves before any deployment.

## Sources and audit references

Primary KWS report:
- https://www.kwstrends.com/keywords/us/sourdough-calculator
- KWS methodology: https://www.kwstrends.com/methodology

KWS top-10 competitor pages:
- https://sourdoughcalculator.info/
- https://thatsourdoughgal.com/sourdough-starter-ratio-calculator/
- https://brdclc.com/
- https://doughmygod.com.au/pages/sourdough-loaf-calculator/
- https://www.youtube.com/watch?v=xniLfEjJh-E
- https://sourdoughratio.com/calculator
- https://play.google.com/store/apps/details?id=com.clearstackapps.breadmath&hl=en_US
- https://doughdoughathome.com/pages/tools
- https://www.reddit.com/r/Sourdough/comments/1ik55pl/help_me_make_a_sourdough_calculator_tool_become/
- https://www.omnicalculator.com/food/sourdough

Additional competitors checked:
- https://www.sourdoughcalc.app/
- https://www.sauryo.com/
- https://bakersmath.co/sourdough-calculator
- https://sourdoughforge.com/
- https://sourdoughdatabase.com/tools/

Important source integrity note: SourdoughCalc's comparative leaderboard/scorecard pages are self-published by the SourdoughCalc team. They are useful for discovering feature claims, but not neutral independent rankings. No claims from their scorecards were accepted as established fact without separate validation.


## 11. Live competitor recheck and Phase 1 implementation decision — 2026-11-19

A fresh live-web recheck was completed before implementation. The sample surfaced several useful direct and adjacent competitors:

| Competitor | Observed product strengths | Implementation lesson |
|---|---|---|
| MeasureChef | Build/check-style workflows, true hydration, starter percentages, loaf planning and guided kitchen/feeding workflow | Keep the main task clear; separate planning estimates from exact recipe maths |
| FreeToolCabin | Multiple starting bases (added flour, total flour, finished dough), multi-loaf planning, starter/levain, custom liquids, presets and CSV export | Support more than one sensible way to start a recipe; disclose assumptions for custom liquids |
| SourdoughBench | Existing-recipe check and dough planning with starter-aware totals; distinguishes starter mass from prefermented flour | Label percentage denominators explicitly and do not conflate starter mass with prefermented flour |
| BakeVoy | Advanced target dough-weight flow, flour blend support and worked explanations | Test flour blending and target-dough solving, not only a basic hydration form |
| Mellow Tools | Starter feed ratios, levain workflow and hydration-related tools | Keep feed-ratio calculations easy to discover, but don't pretend a ratio predicts fermentation readiness |

This is a feature/workflow comparison of the current pages reviewed, not a claim that the list is a definitive global ranking or that every competitor offers every listed feature in every mode. Relevant public pages checked:
- https://measurechef.com/sourdough-calculator/
- https://freetoolcabin.com/tools/sourdough-calculator/
- https://sourdoughbench.com/
- https://bakvoy.com/ (BakeVoy sourdough calculator)
- https://mellowtools.com/tools/sourdough-starter-calculator/
- Additional discovery: https://doughgram.com/ and https://calcbrew.com/

### Phase 1 design response
The isolated implementation now includes:
- Build from total flour, flour added (outside starter), or target dough weight.
- Existing recipe check with starter-aware true hydration and separate starter-mass and prefermented-flour percentages.
- Multiple flour blend shares, validated to total 100%.
- Optional liquid additions with an explicitly supplied water fraction (only the declared water fraction contributes to hydration; the remainder contributes to dough mass).
- Starter feeding ratio calculator; ingredient weights are exact ratio shares, not a fermentation-time prediction.
- g/kg/oz/lb weight display with internal gram calculations, scaling by multiplier or target dough mass, presets, copy, CSV, share-link and print.
- Public formula explanations, hand-checkable examples, validation messages and an explicit note that fermentation timing is not predicted.

No competitor was copied. The value proposition is formula transparency, accurate starter-aware accounting, flexible starting bases, custom-liquid assumptions and a clean mobile workflow. This is a product-quality target, not a promise of being objectively best in every dimension or ranking above competitors.

### Updated authorization/status
The earlier decision gate above described the status before the user authorized work. On 2026-11-19 the user explicitly authorized starting Phase 1 implementation. Work is now in progress only on `feature/sourdough-calculator-phase1-2026-11-19`. This is not production authorization. The live site has not been merged to, deployed from, or modified by this feature branch. CI, isolated preview and manual desktop/mobile review remain outstanding.


## 12. Final implementation and preview QA — 2026-11-19

The Phase 1 implementation described above is complete in PR #118 and its latest isolated preview passed all automated checks. See `docs/ZEMTOOLS_PROJECT_LOG.md` for the detailed handover.

- Validated PR commit: `b0442962dd1d746dd3f8b7624a6d2e8cdeb50c83`.
- Isolated preview page: https://8739239a-utility-platform.saqibali49005.workers.dev/sourdough-calculator/
- Foundation Check: 53/53 steps passed.
- Preview workflow: 31/31 steps completed without failures.
- Sourdough browser suite: 19 passed, 0 failed.
- Lighthouse mobile: Performance 100, Accessibility 97, Best Practices 100, SEO 100; CLS 0.
- Lighthouse desktop: Performance 100, Accessibility 97, Best Practices 100, SEO 100; CLS 0.
- The initial performance failure was traced to late header reconstruction causing CLS. The page now renders the shared header structure before first paint and uses ordered deferred scripts; a mobile CLS regression budget of 0.1 is enforced.
- The dedicated URL remains the primary query owner; the Math & Science category remains a concise directory card only.
- **Status: Phase 1 implementation and isolated-preview validation complete. PR #118 remains open for user review. No production merge/deploy is authorized or performed.**

The earlier “in progress / preview outstanding” status paragraph above is historical and is superseded by this verified result.
