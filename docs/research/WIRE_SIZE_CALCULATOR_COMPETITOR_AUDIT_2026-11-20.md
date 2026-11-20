# Wire Size Calculator — US Competitor & Product-Gap Audit

**Audit date:** 2026-11-20  
**Project:** ZT-CORE-2026 / ZemTools  
**Canonical page:** https://zemtools.com/wire-size-calculator/  
**Scope:** Read-only review of the current tool, US search-result sample, direct competitors, specialist tools, available US GSC signals, source-level formula, and regression coverage.  
**Release status:** Research only. No code, content, metadata, sitemap, branch-main, or production changes made.

## 1. Executive conclusion

The current ZemTools Wire Size Calculator is not proven to contain a basic voltage-drop formula defect. It is a focused resistance-based voltage-drop sizing calculator. The main weakness is **product-scope/search-intent mismatch**: its generic page title and broad positioning target US searches such as “wire size calculator”, “electrical wire size calculator”, and “cable size calculator”, while the calculator does not perform the ampacity, conductor-temperature, installation-method, breaker/overcurrent, or related checks expected from many of the strongest US wire-sizing tools.

A user can enter voltage, current or power, one-way length, copper/aluminium, phase and a voltage-drop limit. The calculator calculates the conductor cross-section required to keep voltage drop within that limit, rounds upward to a listed metric size, then displays an approximate AWG label. It does not select a conductor by NEC ampacity or check the breaker/overcurrent limit. The existing page does disclose that voltage-drop sizing is only one part of cable selection; therefore this audit does not label the current output an electrical-code-compliant design.

**Preliminary verdict:** High-priority product review required. The calculator is narrower than the broad US query it currently appears to own. This is a scope and differentiation gap, not proof that its current arithmetic is broken.

**Competitor-gate status: BLOCKED / NOT PASSED.** The live pages were opened and their calculator controls, published methods and stated limitations were inspected. The mandatory same-input interactive submissions for the top-three search sample could not be completed because the connected Firecrawl browser-interaction service returned an insufficient-credits error. No competitor output comparison is claimed. No implementation may begin on the basis of this report alone.

## 2. ZemTools page and source audit

### Current page

- URL: https://zemtools.com/wire-size-calculator/
- Page title: `Wire Size Calculator | Voltage Drop, AC, DC & Solar`
- H1: `Wire Size & Voltage Drop Calculator`
- Current description: `Calculate wire size and voltage drop for AC, DC, solar and inverter circuits using load, distance, cable material and target drop.`
- Primary inputs observed in the source:
  - DC, single-phase or three-phase circuit
  - Load in amps, or watts
  - System voltage
  - Power factor when using watts for AC
  - One-way cable length, metres or feet
  - Copper or aluminium
  - Maximum voltage-drop target: 1%, 2%, 3%, 5% or 10%
- Outputs observed:
  - Recommended metric cross-section
  - Approximate AWG label
  - Voltage drop (% and volts)
  - Voltage at the load
  - Estimated power loss
  - Calculated current
  - PASS / warning status
  - Short “why this size?” explanation and a small adjacent-size comparison

### Source-level calculation

The current page's source contains:
- Copper resistivity: 0.01724 Ω·mm²/m
- Aluminium resistivity: 0.0282 Ω·mm²/m
- Metric size list: 1 through 240 mm²
- AWG display map: 20 AWG through 4/0 AWG
- One-way length converted to metres
- Path factor: 2 for DC/single-phase and √3 for three-phase
- Calculated minimum area:

`A_min = ρ × L × pathFactor × I / (V × dropLimit)`

The page chooses the next listed metric size at or above the calculated area, then calculates drop using that selected area. The watts input converts watts to current (DC: W/V; single phase: W/(V×PF); three phase: W/(√3×V×PF)). The voltage-drop calculation itself is a simplified resistance-based calculation; it does not model AC cable reactance. Its resistivity constants are fixed rather than adjusted using the selected conductor operating temperature.

### Material scope / limitations

The existing page correctly warns that voltage-drop sizing alone does not establish a suitable final cable. The source and visible page text identify ampacity, insulation temperature, installation method, protection, short-circuit withstand and applicable electrical code as further checks. The source does not implement an NEC ampacity table, continuous-load adjustment, conductor-count/ambient derating, cable construction selection, terminal-temperature cap, breaker/OCPD check, or motor/service-specific sizing.

The metric size list ends at 240 mm². The AWG map ends at 4/0; there is no KCMIL range. The UI's AWG label is explicitly approximate, while metric cross-section is the actual selected size.

### Existing automated coverage

`tests/wire-size-calculator.browser.mjs` contains ten browser checks:
1. Page loads with correct title and canonical URL.
2. Default DC calculation chooses a size that meets its voltage-drop target.
3. Feet/metres conversion preserves the voltage-drop result.
4. Copper/aluminium selection affects sizing.
5. Single-phase preset applies its circuit and voltage.
6. Three-phase power-loss formula.
7. Three-phase watts mode converts power to current using √3, voltage and power factor.
8. Oversized requirements are not falsely shown as a passing listed size.
9. Zero and negative cable length are rejected.
10. Mobile page has no horizontal overflow and the Calculate button remains visible.

The main-branch Foundation Check workflow includes this browser suite and its latest recorded main run completed successfully on 2026-11-19. This is evidence that the repository's existing automated checks passed at that revision; it is not a new live production test in this audit.

**Coverage gaps found in the test file:** no independently verified U.S. 120 V branch-circuit example; no test for conductor operating-temperature adjustment; no AC reactance/power-factor voltage-drop test; no KCMIL or >4/0 conductor range; no ampacity/breaker checks (these do not exist in the current feature); and the mobile check verifies overflow/button visibility, not full mobile usability or task completion.

## 3. US search and GSC evidence

### Search-result sample

Two current US-targeted search-result samples were reviewed on 2026-11-20:
- Query: `wire size calculator`
- Query: `electrical wire size calculator voltage drop ampacity`

The first sample returned these relevant organic calculator/page types:
1. Paige Connected — general wire-size calculator, but its own description and methodology narrow the use case to pump applications in golf courses, landscaping and agriculture.
2. Southwire Re³ Voltage Drop Calculator — wire sizing based on voltage drop and current-carrying capacity.
3. Explorist.life — DC wire sizing for RV/solar/battery/marine-style use cases under ABYC.
4. Omni Calculator — DC/AC single-phase and AC three-phase resistance-based wire sizing, material and temperature inputs.
5. Batteries in a Flash — DC cable sizing.
6. Nassau National Cable — cable supplier calculator/content.
7. FarOutRide — 12/24/36/48 V RV/solar wire sizing.
8. wiresizecalculator.net — calculator and ampacity-chart directory.
9. YouTube video result (not a direct calculator competitor).
10. Encore Wire — two-step conductor ampacity and voltage-drop calculator.

The second search sample also surfaced Southwire and Encore, alongside Calculator.net, Paige, Explorist, Batteries in a Flash, wiresizecalculator.net and an NEC-oriented wire-sizing calculator.

**Important SERP qualification:** These were US-targeted search-engine result samples, not a verified, location-personalized Google Search Console rank report or a recorded signed-in Google SERP capture. The ordering is useful for competitor discovery, not a guarantee of the exact ranking every US user sees. Results also vary by query intent: generic electrician wiring, residential branch circuits, pump/motor installations and RV/solar DC are not interchangeable search tasks.

### US GSC data

- Property: `sc-domain:zemtools.com`
- Date range: **2026-10-21 through 2026-11-19**
- Primary filter: **United States**
- Supplementary country comparison: all countries except Pakistan
- Available window was limited to the connected analytics trial's last 30 days; the attempted 90-day request was blocked by the provider's trial history restriction.

For the US:
- Wire Size page: **260 impressions, 0 clicks, 0% CTR, average position 70.3**.
- The separate US query-by-page pull returned 80 query rows for this URL, with no clicks in the returned rows.
- Examples:
  - `cable size calculator`: 17 impressions, average position 66.4
  - `wire size calculator`: 10 impressions, average position 32.2
  - `cable sizing calculator`: 9 impressions, average position 71.0
  - `dc cable size calculator`: 9 impressions, average position 90.6
  - `electrical cable size calculator`: 9 impressions, average position 69.6
  - `electrical wire size calculator`: 7 impressions, average position 50.4
  - `air compressor wire size calculator`: 4 impressions, average position 16.0
  - `conductor sizing calculator`: 3 impressions, average position 8.7

For all countries excluding Pakistan, the page received 516 impressions, 0 clicks, 0% CTR and average position 73.9 in the same reporting window.

These low-volume data points are a prioritization signal, not proof that the calculation is wrong or a statistically reliable diagnosis of why Google ranks the page where it does. The query mix also includes broad cable, high-voltage, earthing and DC phrases that may not match the calculator's limited resistance-based scope.

### GA4 limitations

In the same 30-day US-focused review, the returned custom tool dimensions (`tool_name`, `tool_path`, `action_type`) were `(not set)` for standard events. The Wire Size page did not appear in the small list of returned top US page rows. This does not prove that it had zero interactions. A reliable tool-completion or Calculate-click figure was not available, so usage quality cannot be inferred from this data.

## 4. Competitor feature matrix

This matrix reflects controls, published methods, outputs and limitations visible on the inspected live pages. It is **not** a scorecard of tested numerical accuracy; same-input interactive result testing remains blocked.

| Competitor | Observed task / inputs | Outputs / strengths | Stated gaps / fit |
|---|---|---|---|
| Paige Connected | Voltage, single/three phase, amps, one-way feet, allowed drop; copper and aluminium | Separate wire-size result for copper and aluminium; pump/motor-specific notes and worked current example | Specialist pump/landscape/agriculture focus; methodology is primarily resistance/voltage-drop sizing, not a full general branch-circuit workflow |
| Southwire Re³ | Residential/commercial 60/75/90°C modes, power factor, AC/DC, length unit, phase, material, installation, drop, current, conductor size, parallel sets, three calculation modes | Minimum conductor size, maximum circuit distance or voltage drop; considers voltage drop and current-carrying capacity; dedicated building-wire selector also exists | AWG/KCMIL oriented; the site describes different modes and professional/homeowner use cases |
| Explorist.life | DC current, voltage, length, engine-compartment condition, allowable drop; ABYC basis | Wire size, start/end voltage, volts dropped, minimum/recommended fuse, wire capacity and max fuse | A focused marine/RV/solar DC tool, not a general NEC AC branch-circuit calculator |
| Omni Calculator | DC/AC single-phase or AC three-phase, voltage, drop, copper/aluminium, current, one-way length, conductor temperature | Cross-section, diameter and AWG; formula explanation; temperature correction for resistivity | Resistance-based sizing; does not claim to do a complete NEC ampacity/breaker selection |
| AmpSizer | Current, voltage, phase, length, copper/aluminium, insulation and termination temperature, ambient, current-carrying conductor count, voltage-drop target, continuous-load toggle | Separate minimum size by ampacity and by voltage drop; combined recommendation; required ampacity, breaker, ground conductor, governing constraint and code/table references | Its inspected page uses and labels 2023 NEC tables; it states that motor/AC-specific circuits, parallel sets, certain installation methods, reactance/PF on large feeders and local amendments are outside its model |
| EleCalculator | Load current/type, phase, voltage, one-way distance, drop limit, material, 60/75°C basis, ambient temperature | Load basis → breaker review → ampacity → ambient correction → voltage-drop check; recommends size meeting the modeled limits | It explicitly excludes conductor-count adjustment, cable tray fill, free-air ampacity and detailed motor rules |
| Wire & Watts | Amps, one-way length, continuous-load toggle, NM-B/UF-B/THHN cable type, material, voltage, phase, drop limit | Shows design current, breaker, smallest size by ampacity and upsizing by voltage drop; cites NEC tables and explains method | Excludes more than three current-carrying conductors, high ambient correction and motor/service-specific sizing |
| Encore Wire | Conductor material, conductor count, construction, continuous/non-continuous load, ambient, termination temperature, OCPD condition, short nipple condition; then voltage/phase/run/load/size | Two-step ampacity and voltage-drop process; output conductor and fuse/breaker in step one, drop in volts and percent in step two | Page cites 2017/2020 NEC table bases and explicitly lists exclusions including 240.4(D) OCPD sizing and parallel installations |
| VoltageDropSolver | DC/single/three-phase, voltage/current, conductor size system, material, termination temperature, parallel conductors per phase, one-way/roundtrip length, drop limit and power factor | Separate ampacity and voltage-drop answers; combined recommendation, full size table and working steps | Ampacity is base table value before corrections/adjustments; explicitly not a final code-compliance determination |

### What the comparison means

- It is not enough to add a decorative chart or more FAQs. The central difference is whether the calculator returns a size from **voltage drop alone** or checks more than one independent constraint.
- The strongest broad US products make the distinction visible: ampacity and voltage drop are separate checks and the recommended size is the larger one, subject to the tool's declared scope.
- Some competitors are themselves deliberately incomplete. AmpSizer (2023 edition), VoltageDropSolver and WireGaugeCalc each disclose important exclusions. Copying their feature lists without verifying their assumptions would not make ZemTools code-compliant.
- Specialized DC tools such as Explorist.life should only be compared against a clearly separated DC/solar workflow. They are not direct feature equivalents for all U.S. AC wiring intents.

## 5. Formula-level hand calculations from the current ZemTools source

These values were calculated from the current source formula and its current conductor-size list. They are **not** outputs from a live browser interaction or third-party competitor submission.

| Test input | Current source result | What it verifies |
|---|---|---|
| 120 V, single phase, 20 A, 50 ft one-way, copper, 3% drop | Minimum 2.92 mm²; selects 4 mm²; page's approximate AWG label maps upward to 10 AWG; 2.627 V lost / 2.19%; 117.373 V at load; 52.55 W estimated loss | Tests a common U.S. branch-circuit-like drop scenario only; does not verify 20 A ampacity, breaker compatibility or a permitted wiring method |
| 240 V, single phase, 50 A, 150 ft one-way, copper, 3% | Minimum 10.95 mm²; selects 16 mm²; approximate 4 AWG label; 4.926 V / 2.05%; 235.074 V at load | Long-run voltage-drop calculation |
| 48 V DC, 3000 W (62.5 A), 2 m one-way, copper, 2% | Minimum 4.49 mm²; selects 6 mm²; approximate 8 AWG label; 0.718 V / 1.50%; 47.282 V at load; 44.90 W loss | Battery/inverter-style DC example |
| 400 V, three phase, 25 A, 40 m one-way, copper, 3% | Minimum 2.49 mm²; selects 2.5 mm²; approximate 12 AWG label; 11.944 V / 2.99%; 388.056 V at load; 517.20 W loss | Checks the current source's three-phase path factor and loss formula |

### Numerical caution

- The source uses fixed resistivity constants and does not expose a conductor operating-temperature input. The displayed result may differ from a hot-conductor/installation-specific estimate.
- The three-phase calculation uses a simplified resistance model and does not account for conductor reactance. The current page discloses this simplification.
- The AWG output is an approximate upward display mapping from selected metric area; the metric size is the quantity actually selected by the engine. A US-first calculator would normally select from a standard AWG/KCMIL table directly rather than selecting metric first and then deriving a display label.
- The current maximum selected metric size is 240 mm² and the AWG label table ends at 4/0. It cannot represent the wider KCMIL range visible in specialist U.S. calculators.

## 6. Code-data dependency and safety boundary

The NFPA's official page currently lists **NFPA 70 / NEC 2026 as the current edition**. The code edition adopted and amended by a local jurisdiction may differ, so a calculation should not silently claim general U.S. compliance. The official NFPA listing also shows the 2026 edition is active and has proposed/issued amendments; change control matters. See:
- https://www.nfpa.org/en/Codes-and-Standards/Document-information-pages/70
- https://www.nfpa.org/product/nfpa-70-standard/p0070code

Several inspected competitor pages explicitly refer to 2023 NEC or even older 2017/2020 table bases. Those are competitor disclosures, not a claim that their results are necessarily wrong for every jurisdiction. A future ZemTools ampacity implementation would need a verified source for its data, an explicitly stated edition, applicable corrections/amendments, traceable test fixtures and jurisdiction caveats. NFPA code text is copyrighted; do not assume that copying table contents into a commercial site is unrestricted.

This is safety-sensitive engineering. Do not describe a voltage-drop-only result, or a simplified ampacity estimate, as a permit-ready design or guaranteed NEC-compliant conductor selection. Motor circuits, services/feeders, parallels, free-air/direct-burial installations and special applications need their own correctly scoped methods or explicit exclusions.

## 7. Product-gap findings and priority

| Priority | Finding | Evidence | Significance |
|---|---|---|---|
| P0 — product positioning | Generic Wire Size Calculator intent currently points to a voltage-drop-only calculation | Page title/description and source controls compared with Southwire, Wire & Watts, AmpSizer and EleCalculator | User may reasonably expect ampacity and voltage drop together; the current page cannot satisfy that complete task |
| P1 — U.S. sizing model | Metric-first result with only approximate AWG label and no KCMIL range | Source size list and AWG map; U.S. competitor input/output conventions | Weaker fit for a U.S.-first wire-size query |
| P1 — assumptions | Fixed resistivity rather than explicit conductor operating temperature | Source constants and competitor temperature inputs | Temperature-sensitive results can differ; this needs independent validation before any claim of accuracy |
| P1 — AC scope | No reactance term; no detailed cable installation/temperature model | Source formula and page's own limitations; specialist outputs | Large AC feeder cases may need more detailed treatment |
| P2 — result explanation | Only adjacent sizes are compared; no separate ampacity-vs-drop result or governing constraint | Current result markup vs AmpSizer/Southwire/VoltageDropSolver | Competitors make the reason for final size easier to audit |
| P2 — test coverage | Current test file lacks U.S. branch-circuit acceptance examples, high-range KCMIL and temperature/reactance cases | Ten existing browser tests | Current passing CI does not validate absent features or all intended US scenarios |
| P2 — measurement | Tool-specific GA4 dimensions returned `(not set)`; no reliable interaction/completion breakdown | Connected GA4 30-day query | Cannot assess whether visits use/complete this tool or where users abandon |

**Not found:** this audit did not identify a proven arithmetic bug in the existing source formula. No claim is made that the current result meets every real-world installation requirement.

## 8. Recommendation — decision required before coding

Two honest product paths are available:

### Option A — narrow and clarify the existing tool

Position it explicitly as a **Voltage Drop Wire Size Calculator**. Keep it focused on DC/single/three-phase voltage drop, but make the fixed resistivity, simplified AC model, metric-first sizing and exclusions prominent. Use a more exact title and description, and target a narrower intent such as voltage-drop wire sizing. This is lower-scope but intentionally gives up the broadest “wire size calculator” promise.

### Option B — build a broader U.S. wire-sizing workflow

Treat this as a material product rebuild, not a small SEO edit. Subject to code-data licensing and engineering validation, a scoped Phase 1 could:
1. Select directly from a standard U.S. AWG/KCMIL conductor table and distinguish copper/aluminium.
2. Capture load type and continuous-load treatment.
3. Capture conductor insulation/construction and termination temperature basis.
4. Apply only the ampacity corrections actually modeled, with clearly visible ambient and current-carrying conductor-count assumptions.
5. Check applicable small-conductor and overcurrent/breaker constraints where valid for the chosen circuit type.
6. Separately calculate voltage drop and choose the smallest listed conductor satisfying both modeled constraints.
7. Show which constraint governs, the table/source/edition, the assumptions, and excluded cases.
8. Preserve a separate DC/solar path where its assumptions differ from NEC AC wiring.
9. Explicitly defer complex motor, parallel, service, free-air, direct-burial and other specialty cases until their methods and tests are validated.

**Recommended direction:** Option B only if a trustworthy, properly licensed 2026 NEC data basis and expert validation path can be established. Otherwise Option A is safer and more truthful. This report does not select or authorize either build path.

## 9. Mandatory outstanding gate items

1. Run identical test inputs in a live browser against the actual top-three current US competitors (Paige, Southwire and Explorist for the reviewed `wire size calculator` sample) and the ZemTools page. Record exact output, selected conductor and explanations. The current attempt was blocked by the Firecrawl interaction credit limit; no interactive result comparison is claimed.
2. Recheck the exact live US SERP in a normal browser with location/context recorded, distinguish direct organic calculator results from content, videos and directories, and confirm the top-three list before treating the sample ordering as final.
3. Decide which search intent ZemTools intends to serve: broad US NEC conductor sizing, DC/solar cable sizing, or voltage-drop-only sizing.
4. If considering Option B, verify 2026 NEC source/licensing, jurisdiction-adoption caveats, data provenance and a qualified technical review.
5. Produce a written feasibility/specification and obtain the user's explicit approval before coding.
6. If approved, create an isolated branch, build independent reference calculations and boundary tests, run browser regression on desktop/mobile, and deploy only to preview. Production remains untouched until separate approval.

## 10. Audit outcome / release boundary

- Existing page source and the ten current browser regression checks were inspected.
- US GSC/GA4 availability and limitations were recorded.
- Current US search-result samples and direct competitor pages were inspected.
- Four source-derived ZemTools formula scenarios were calculated.
- Top-three interactive same-input tests were **not completed** because Firecrawl browser-interaction credits were unavailable.
- **No implementation, source edit, content/metadata edit, sitemap change, main-branch write, merge or production deployment was made.**
- **Competitor gate remains BLOCKED; no coding authorized.**
- Next step: finish the same-input live competitor tests, decide the intended product scope, and present the final feasibility choice for explicit user approval.


## Addendum — User-supplied Google US competitor URLs (20 November 2026)

The user supplied URL lists grouped under the primary query `wire size calculator` and secondary query `electrical wire size calculator`, plus three additional references. These are treated as user-provided search-result URLs, not independently verified rank positions: no SERP screenshot, browser location state, or personalization context was supplied.

### Supplied URL groups

**Additional references (not assigned to a query group):**
- Paige Electric: https://paigeconnected.com/calculators/wiresize-calculator
- Nassau National Cable: https://nassaunationalcable.com/pages/wire-size-calculator
- Southwire Re³: https://www.southwire.com/calculator-vdrop

**Primary query — `wire size calculator`:**
- Paige Electric: https://paigeconnected.com/calculators/wiresize-calculator
- WireSizeCalculator.net: https://wiresizecalculator.net/
- busybusy: https://busybusy.com/calculators/construction-calculators/wire-size/

**Secondary query — `electrical wire size calculator`:**
- Southwire Re³: https://www.southwire.com/calculator-vdrop
- Calculator.net: https://www.calculator.net/voltage-drop-calculator.html
- Encore Wire: https://www.encorewire.com/products/tools-and-resources/calculators/wire-size-and-voltage-drop-calculator.html

There are **seven unique URLs** after de-duplicating Paige and Southwire. The additional Nassau page is retained as a useful comparable simple voltage-drop sizing tool.

### Page-level feature inspection

| Page | Published form and method/features | Important scope or limitation visible in page content |
|---|---|---|
| Paige Electric | Source voltage (120/240/480), single/three phase, amps, one-way feet, allowable drop; separate copper and aluminium wire-size results. It publishes circular-mil formulas, conductor resistivity values at 127°F/53°C, and motor-load guidance (125% treatment for a single motor). | Positioned for pumps, golf courses, landscaping and agriculture. Its output is wire size rather than a complete conductor/ampacity/breaker recommendation. NEC and local code checks remain required. |
| Nassau National Cable | Source voltage (120/240/480), single/three phase, amps, one-way feet, and 3%/5% or volts-based allowable drop; copper and aluminium wire-size results. Publishes single- and three-phase circular-mil formulas. | Similar simple voltage-drop-oriented sizing pattern to Paige. The site separately links to wire ampacity, voltage-drop and conduit-fill calculators; those separate tools must not be represented as functionality of this one page. |
| WireSizeCalculator.net | The supplied domain links to a calculator suite: quick ampacity sizing by amps/insulation/conductor/installation; advanced wire sizing with voltage, phase, insulation, conductor, installation, ambient temperature, conductor count, drop limit and distance; separate ampacity, voltage-drop, circuit-distance, motor-wire and ground-wire tools. | The advanced ampacity material references an older NEC table basis (including a 2014-edition reference on its advanced ampacity page). Confirm the exact applicable dataset/edition before relying on it for current code-based sizing. Its tool suite is a broader topical cluster, not one single all-in-one calculator. |
| busybusy | Imperial/metric units; voltage, amps, phase, 60/75/90°C insulation, copper/aluminium, raceway/cable/buried/open-air installation, 1–5% drop and one-way distance. Outputs wire size and voltage at maximum drop. | Its own explanatory note recommends verifying ampacity after voltage-drop calculation. Do not assume the visible voltage-drop result is a complete NEC ampacity/breaker decision. |
| Southwire Re³ | Residential and commercial 60/75/90°C modes; AC/DC, power factor, feet/metres, phase, copper/aluminium, installation, conductor size and parallel sets. Supports three operations: minimum conductor size, maximum circuit distance, and voltage drop. It states that conductor sizing is limited by voltage drop and NEC ampacity. | Designed for AWG and KCMIL sizes (not a metric-mm² selector). Residential mode is more restrictive; commercial modes are stated for electrical professionals. |
| Calculator.net | Voltage-drop calculation with NEC resistance/reactance data, estimated resistance based on wire size, or user-entered resistance/impedance; controls include wire material/size, conduit material, power factor, voltage, phase, conductor count, one-way length and current. Outputs voltage drop, percentage and load-end voltage. | This is a voltage-drop calculator for a selected conductor, not a full wire-size/ampacity/breaker selector. It explicitly explains that AC impedance includes reactance. |
| Encore Wire | Two-step workflow. Step 1 conductor sizing: conductor, current-carrying conductor count, construction, continuous/non-continuous load, ambient temperature, termination temperature, OCPD continuous-load setting and raceway condition; outputs conductor size and fuse/breaker size. Step 2: voltage, phase, one-way distance, load current and conductor size; outputs drop volts and percent. | The page says its ampacity basis is NEC 2017/2020 tables, does not account for 240.4(D) small-conductor rules for OCPD sizing where applicable, and excludes parallel raceway/cable installations. |

### Comparison with the current ZemTools implementation

The current ZemTools page remains a voltage-drop-led size estimator. It already has a meaningful diagnostic output set (selected metric cross-section/approximate AWG, drop in volts and percent, load voltage, estimated loss, status and adjacent-size comparison), plus DC/single-phase/three-phase options, watts-or-amps input, power factor for AC watts, feet/metres, and copper/aluminium.

The newly supplied pages make the product-scope gap clearer:
1. ZemTools currently does not calculate a code-table ampacity size, breaker/OCPD size, temperature correction, conductor-count adjustment or installation-method correction.
2. It uses a simplified resistive voltage-drop calculation; it does not model AC reactance/impedance as Calculator.net describes, nor does it support parallel conductor sets like Southwire.
3. Its metric sizing and DC/watts-oriented flow are useful differentiators, but the approximate AWG mapping is not a substitute for a complete US AWG/KCMIL selection range.
4. Southwire and Encore demonstrate the expectation users may have for a combined voltage-drop plus ampacity workflow. busybusy and Paige/Nassau show that simpler voltage-drop sizing tools also exist, with explicit caveats.
5. WireSizeCalculator.net demonstrates that a broad wire-sizing search-intent strategy can be served by a well-linked cluster of specialized calculators, not necessarily by one oversized all-in-one calculator.

This comparison does **not** establish that the current ZemTools formula is mathematically wrong. It strengthens the conclusion that the main product decision is whether to keep a clearly labelled voltage-drop estimator or build a validated US code-based ampacity + voltage-drop workflow.

### Interaction and ranking verification status

- The pages' published inputs, described outputs, formulas and limitations were inspected through accessible page content and search-indexed page extracts.
- **No same-input interactive submissions/results have been verified across the supplied competitors.** The available browser interaction service had previously returned an insufficient-credit error; no retry was made. Read-only page inspection is not a substitute for clicking Calculate and recording actual outputs.
- The user-supplied ordering is preserved as supplied. Exact Google US rank positions were not independently verified because a dated SERP screenshot/context was not supplied.
- The new list provides a better keyword-specific test set for the next interactive pass: Paige, WireSizeCalculator.net and busybusy for the primary-query group; Southwire, Calculator.net and Encore for the secondary-query group. Nassau remains an additional comparator.

### Updated gate decision

**Competitor gate remains BLOCKED / NOT PASSED.** The seven unique pages have now received a documented feature/method/limitation inspection, but identical-input practical testing and exact SERP-position verification remain outstanding. No implementation is authorized by this addendum.


## Addendum — Evidence-based benchmark and product blueprint (20 November 2026)

This addendum converts the page-level competitor review into a concrete comparison protocol and a potential product specification. It is **research/design work only**; it does not authorize code changes.

### A. Direct page evidence rechecked

The current accessible page text confirms:

- **Paige:** exposes 120/240/480V, single/three phase, amps, one-way feet and allowable drop, with copper/aluminium size outputs. Its instructions explicitly target pump, golf-course, landscape and agriculture work, include motor-load guidance, and publish separate single-/three-phase circular-mil equations and a 127°F/53°C resistivity basis. It also warns users to apply NEC/local codes and engineering judgment.
- **busybusy:** exposes imperial/metric, voltage, current, phase, 60/75/90°C insulation, copper/aluminium, raceway/cable/buried/open-air installation, 1–5% voltage drop and one-way distance. It outputs wire size and voltage at maximum drop. Its instructions say machinery nameplate FLA may need a 1.25 factor and its disclaimer says it is informational.
- **Calculator.net:** distinguishes NEC data, estimated resistance and custom resistance/impedance modes; exposes material, wire size, conduit, power factor, voltage, phase, conductor count, one-way distance and current. Its explanation differentiates DC resistance from AC impedance and publishes the basic single-/three-phase voltage-drop equations.
- **Encore:** provides a two-step flow: conductor and fuse/breaker sizing with current-carrying conductor count, construction, continuous/non-continuous load, ambient/termination temperatures and other conditions; then voltage-drop volts and percent. Its page states a 2017/2020 NEC table basis and lists exclusions (including specified small-conductor OCPD rules and parallel installations).
- **Nassau:** remains a page-level comparator with a simpler voltage-drop sizing flow; the retrieved page content is stale-dated by the search reader, so its exact current interface should be rechecked before relying on it.
- **Southwire and WireSizeCalculator.net:** this direct web retrieval attempt timed out. Their previously documented page-level review remains in the earlier audit, but this fresh recheck did not independently reopen their full live UI. No fresh claim about a submitted result is made.

### B. Comparable test set (repeatable; not yet run against competitor Calculate buttons)

Use one shared baseline wherever a competitor accepts the same inputs. Record exact inputs, units, output conductor size, voltage drop (V and %), load-end voltage and every warning.

| Test ID | Shared baseline | What it can expose | Compatibility note |
|---|---|---|---|
| WS-01 | 120V, 1-phase, 20A, 50ft one-way, copper, 3% target | Core simple voltage-drop sizing and rounding | Paige, Nassau, busybusy and Southwire are likely comparable; Calculator.net requires selecting a wire size; Encore needs its two steps |
| WS-02 | 240V, 1-phase, 50A, 150ft one-way, copper, 3% target | Long-run / larger-conductor behaviour | Use only where the competitor's voltage input/range permits it |
| WS-03 | 480V, 3-phase, 67A, 250ft one-way, copper, 3% target | Three-phase factor and high-load sizing | Appropriate for Paige/Southwire/Encore/busybusy; compare only where 480V is supported |
| WS-04 | 48V DC, 62.5A, 2m one-way, copper, 2% target | Low-voltage DC/solar sizing | Not comparable on Paige's documented fixed 120/240/480V selector; include only on tools that expose DC and the required voltage |
| WS-05 | 30A continuous load, 90°C copper conductor, 40°C ambient, 4 current-carrying conductors, raceway | Temperature, bundling and ampacity corrections | Ampacity-capable tools only; do not force this test into a voltage-drop-only calculator |
| WS-06 | AC 3-phase with a declared power factor and a known conductor size | Resistance-only versus impedance/reactance voltage drop | Calculator.net supports custom impedance/NEC data; compare other tools only when their assumptions are explicit |

**Result status:** These are prepared test cases, not competitor results. No same-input Calculate submission has been completed in this audit. The current ZemTools formula scenario outputs recorded earlier are not to be presented as third-party comparisons.

### C. What “equal or better” would technically require

A serious competitive candidate should not simply add a long list of toggles. It should produce explainable, independently verified answers in clearly separated supported modes:

1. **Quick voltage-drop path:** keep the current simple DC/AC workflow fast, support metric and US units, give volts and percent, load-end voltage, loss estimate, conductor material and transparent assumptions.
2. **US code-assisted AC path:** only after obtaining a verified and appropriately licensed NEC data basis plus qualified technical review. Model ampacity-table selection, terminal-temperature limits, ambient correction, current-carrying-conductor adjustment, continuous-load treatment and applicable overcurrent-protection constraints. Clearly exclude cases that are not implemented.
3. **Separate DC / solar path:** do not apply NEC AC assumptions blindly to DC solar/battery systems. Model conductor drop, cable temperature/rating and any relevant system-specific fuse/installation rules only where reliable data and validated methods exist.
4. **AC impedance path:** support resistance/reactance and power factor where the chosen method requires it, or clearly disclose the simplified resistive assumption.
5. **Explain the governing constraint:** show the voltage-drop-based candidate, ampacity-based candidate, and final selected size (the largest applicable requirement) only when every component is truly modeled. State which constraint governs and why.
6. **Trust and usability:** expose calculation steps, source/edition, assumptions, supported use cases, exclusions, boundary warnings, input validation, accessible mobile controls and tests for every supported branch.

A safe product can outperform on clarity, metric/DC usability and explanation without pretending to be a complete code-compliance engine. A broader US code-assisted tool could be more capable, but it has a much higher data, licensing, validation and liability burden.

### D. Feasibility judgement (not a build approval)

- A competitor-parity **voltage-drop calculator** appears technically feasible within a bounded and testable scope.
- A product that claims broader US conductor/ampacity/breaker sizing is also technically possible in principle, but cannot be responsibly specified or marketed until data rights, code edition, jurisdictional adoption, edge cases and independent engineering review are settled.
- The best likely product architecture is a fast simple path plus separately validated advanced paths, not one form that silently blends incompatible assumptions.
- No success claim, ranking guarantee or calculation-accuracy claim is made by this research.

### E. Gate remains open

Outstanding before coding: same-input live calculator submissions against the currently verified keyword-group top competitors; confirm live US SERP ordering in a normal browser with location/personalization context recorded; resolve scope and data/licensing feasibility; present a written implementation specification for user approval. If a required page cannot be interacted with, record it as unavailable and do not infer its output.


## Addendum — Extended specialist benchmark and source-level defect review (20 November 2026)

### 1. Additional specialist competitors (beyond the user's six keyword-group URLs)

These are specialist references, not assertions that they hold a verified live Google US position for the supplied keywords:

- **WireSizes.com:** Its calculators page describes separate wire-size, ampacity, circuit-breaker, and voltage-drop calculators, with sources and a methodology page. The methodology result says its published code values are from NEC 2023 unless a section says otherwise, and its page was updated November 17, 2026. This is a useful transparency and modular-product benchmark. Sources: https://wiresizes.com/calculators and https://wiresizes.com/methodology
- **NovaCalculator:** The wire-size tool describes sizing by the larger of NEC 310.16 ampacity and voltage-drop requirements and gives worked examples for both residential single-phase and commercial three-phase. Its separate voltage-drop page discusses NEC Chapter 9 Table 8 resistance and the difference between DC resistance and AC reactance. Sources: https://www.novacalculator.com/construction-engineering/electrical-engineering/wire-size-calculator/ and https://www.novacalculator.com/voltagedropcalculator/
- **AmpWireSize:** Its methodology describes independently checking ampacity and voltage drop, selecting the larger requirement, and showing which one governs. This is a good result-explanation benchmark; the methodology page itself says the tools are educational and not a substitute for licensed/local review. Source: https://ampwiresize.com/methodology/
- **Galco engineering calculator:** The search-indexed page describes NEC 2023 Table 310.16 selection with continuous-load treatment, insulation and terminal temperatures, ambient-temperature correction, conductor-count adjustment and breaker/fuse output. Source: https://rdgateway.galco.com/engineering-calculators/wire-size-calculator
- **WireGauge.app:** Its search-indexed page says it checked voltage-drop resistance against Chapter 9 Table 8 reproductions and checked 2026 ampacity/small-conductor information against NFPA draft reports. Treat these provenance claims as the publisher's statements until independently checked against the primary code and the relevant jurisdiction. Source: https://wiregauge.app/voltage-drop-calculator

These additions show there is meaningful competition on calculation traceability and the “which constraint governs?” explanation—not just on the number of inputs.

### 2. Critical jurisdiction and data-rights constraints

- NFPA currently labels **NFPA 70 (NEC), 2026 edition** as its current edition: https://www.nfpa.org/en/Codes-and-Standards/Document-information-pages/70
- That does **not** mean every U.S. city/state applies the 2026 edition. The ESFI adoption map effective June 2026 shows multiple editions in use (including 2023, 2020, 2017 and local-only adoption), with amendments and jurisdiction-specific differences: https://www.esfi.org/wp-content/uploads/2019/08/NEC-Adoption-06-2026.pdf
- NFPA's copyright page states that its standards' content is typically protected, and that reproducing NFPA tables, figures or text requires permission: https://www.nfpa.org/en/forms/Copyright-Request
- Consequently, a U.S. NEC-aware tool cannot responsibly be planned as one unqualified “2026 NEC compliant” result for all users. It needs an explicitly selected/known edition and local-adoption caveat; the data source, permitted use/reproduction, edition updates, local amendments and technical review must be resolved before building or marketing a code-based engine. This is a feasibility dependency, not legal advice.

### 3. Direct source audit of the current ZemTools page

Inspected on `main`: `wire-size-calculator/index.html`, blob `ceaf17b7a4898d3a9edde66a8ba2dbb5312ba05e`. The same file SHA is present on the audit branch.

**Current source-derived behavior:**
- Metric conductor list: 1–240 mm². The output calculation uses that metric list as its actual selected-size basis.
- Approximate AWG lookup only includes 20 AWG through 4/0 AWG. For metric areas above 107.2 mm² it returns the same `4/0+` label; there is no separate AWG/KCMIL sizing ladder.
- The selected metric area is used in the drop and loss calculations, while the AWG label is a separate approximate cross-reference. For example, 10 mm² is labelled approximately 6 AWG because 6 AWG is the next included listed area (13.3 mm²); it is not a calculation performed using the 6 AWG resistance/area.
- Copper and aluminium resistivity are fixed constants (`0.01724` and `0.0282` Ω·mm²/m). No selectable conductor operating temperature, cable construction or resistance table is present.
- Voltage-drop model uses resistance only; balanced three-phase uses √3 for drop and 3 × I²RL for loss; DC/single-phase use the outgoing-return path factor 2.
- It explicitly discloses that it does not calculate ampacity, temperature correction, AC reactance, motor start/locked-rotor current, short-circuit withstand, protective-device ratings or installation-specific correction factors. That disclosure is a strength and should be retained unless the engine is actually extended.

**Candidate input-validation defect identified from source (not yet browser-regression-confirmed):**
- The current function parses PF as `Math.min(1, Math.max(0.1, Number(pf) || 1))`. If a user clears the PF field, `Number("")` becomes 0 and the `|| 1` fallback silently assumes PF=1 instead of showing a validation error. Values outside 0.1–1 are also silently clamped.
- Reproducible source-level scenario: 5,000 W, 230 V, one-phase, 75 m, copper, 3% target. With PF 0.8, current is 27.17 A and the current algorithm selects 16 mm². If PF is blank and silently interpreted as 1.0, current becomes 21.74 A and it selects 10 mm². This example is calculated from the current source formula; no live browser submission was made.
- The UI also presents both `I know Watts` and `Power + PF` choices, but both routes use the same watts/PF calculation path. In DC mode, the `Power + PF` option can reveal a PF field even though the DC current formula ignores PF. This is a UI/validation inconsistency worth testing and clarifying.

**AWG display and product scope gap:**
- The metric result is a useful primary output, but the displayed “approximate AWG” is a next-larger cross-reference, not a genuine independent U.S. standard wire-size calculation.
- All metric sizes 120, 150, 185 and 240 mm² collapse to `4/0+` in the AWG label. For users expecting commercial/industrial U.S. AWG and KCMIL selections this gives little useful size distinction.
- A better U.S. mode should calculate directly over a validated AWG/KCMIL conductor list and resistance data, not derive one label from a metric result. Metric mode should remain its own direct list.

### 4. Independent calculation examples (ZemTools formula only; not competitor button results)

The following are calculated from the current ZemTools source constants, standard metric list, and stated phase factors. They are **not** third-party calculator outputs.

| Case | Inputs | ZemTools source-derived output |
|---|---|---|
| WS-01 | 120 V, single-phase, 20 A, 50 ft, copper, 3% | 2.9193 mm² minimum; selects 4 mm²; approximately 10 AWG label; 2.6274 V / 2.1895% drop |
| WS-02 | 240 V, single-phase, 50 A, 150 ft, copper, 3% | 10.9474 mm² minimum; selects 16 mm²; approximately 4 AWG label; 4.9263 V / 2.0526% drop |
| WS-03 | 480 V, three-phase, 67 A, 250 ft, copper, 3% | 10.5868 mm² minimum; selects 16 mm²; approximately 4 AWG label; 9.5281 V / 1.9850% drop |
| WS-04 | 48 V DC, 62.5 A, 2 m, copper, 2% | 4.4896 mm² minimum; selects 6 mm²; approximately 8 AWG label; 0.7183 V / 1.4965% drop |

A published NovaCalculator example uses 240 V, 40 A, 120 ft, 3% and reports 6 AWG with 4.71 V / 1.96% using its stated 75°C NEC resistance value. ZemTools' source-derived calculation for the same circuit yields 10 mm² (approximately next-larger 6 AWG label) and 5.0446 V / 2.1019%. **This is not proof of a formula defect or a direct parity failure:** its output is based on 10 mm² metric area and fixed resistivity, whereas Nova reports an AWG conductor using a 75°C resistance table. A fair comparison must align the actual conductor size and resistance-temperature basis.

### 5. Existing regression coverage and missing cases

The current browser suite has ten checks: page/canonical load; default DC result; feet/metre equivalence; copper/aluminium response; single-phase preset; three-phase power-loss equation; three-phase watts/PF conversion; oversized conductor warning; zero/negative length rejection; and basic 390 px overflow/button visibility.

Important untested cases include:
- Cleared/invalid PF values and difference between the two watts input modes.
- AC watts mode for single-phase and three-phase, including power factors below 1.
- AWG boundary and 4/0+ / missing-KCMIL display.
- Very high/low voltage, tiny and large distances, precision/rounding boundaries.
- Balanced three-phase assumption disclosure and unbalanced loads.
- Resistance at a defined temperature, AC reactance and conductor parallel sets (currently unsupported).
- Actual mobile operation of the inputs, mode controls, result updates and keyboard/accessibility behavior—not only overflow and button visibility.

### 6. Updated feasibility view

**Within a bounded and transparent scope:** a high-quality voltage-drop tool with exact separate metric and AWG/KCMIL standard ladders, clear conductor temperature/resistance assumptions, better validation, traceable calculations and strong test coverage is technically feasible.

**For a broader U.S. wire-sizing tool:** a combined ampacity + voltage-drop + breaker/ground conductor recommendation is also feasible in principle, but it is a distinct, higher-risk engineering product. It requires a legally usable code-data basis, edition/jurisdiction selection, table provenance, edge-case rules, qualified electrical review and substantially broader regression coverage. Do not advertise as NEC-compliant until those dependencies are settled.

**No interactive competitor submissions were completed.** No same-input output parity is claimed. No code, metadata, content, sitemap, main branch, merge or production change was made by this research.


### 7. Additional SERP verification attempt

A fresh Google-organic SERP retrieval was attempted for all three target queries (`wire size calculator`, `electrical wire size calculator`, `wire size calculator voltage drop`) using the connected US/English SEO project context. All three query retrievals returned `INSUFFICIENT_CREDITS`. Therefore this additional attempt did not validate current result positions. The user-provided URLs remain the competitor audit set; they are not relabelled as independently verified current Google ranks. Direct page reading and broad web-index searches provide content evidence, not a substitute for a fresh location-contextualized Google SERP.


## Addendum — Fresh competitor cross-check and practical-test blockers (20 November 2026)

### 1. New specialist references found in the current web-index pass

These sources broaden the feature benchmark, but **they are not presented as verified Google US organic positions**:

- **WireGauge.app — wire size and voltage-drop pages.** The current indexed pages describe a U.S.-oriented AWG workflow, a wire-size result balancing NEC ampacity, the 240.4(D) small-conductor limits, continuous load and voltage drop, plus a separate voltage-drop calculator. Their publisher says conductor resistance is checked against NEC Chapter 9 Table 8 and ampacity values against 2026 NEC draft-report material. These are publisher-reported methodology statements, not independent code verification. Sources: https://wiregauge.app/wire-size-calculator and https://wiregauge.app/voltage-drop-calculator
- **EleCalculator — Wire Size Calculator.** The accessible page describes a sequence of load basis → standard breaker review → ampacity basis → ambient correction → voltage-drop check. It exposes continuous/non-continuous load, 60°C/75°C ampacity basis, copper/aluminium and run length. It says continuous loads use a 125% basis and identifies exclusions such as more than three current-carrying conductors, raceway fill, free-air tables and detailed motor rules. Source: https://elecalculator.com/calculator/wire/wire-size/
- **SiteReckoner — Wire Size Calculator.** Its current indexed example shows a 40 A, 240 V, 120 ft, 3% scenario with 6 AWG selected by voltage drop, 4.72 V / 1.97% estimated drop and a stated 65 A 75°C ampacity. Its methodology says it uses a 75°C NEC Table 310.16 basis and explicitly excludes breaker, grounding conductor and neutral sizing. This is a published indexed example, not a live form submission. Source: https://sitereckoner.com/wire-size-calculator
- **Wirewright App.** The current indexed product page describes separate wire-size, voltage-drop, conduit-fill and Ohm's-law tools; its wire-size workflow claims to combine ampacity, 240.4(D), continuous load and voltage drop, with NEC/CEC and imperial/metric settings. Treat the page as the publisher's product description. Source: https://www.wirewrightapp.com/app
- **Southwire calculator directory.** Its accessible directory separately lists the Re³ Voltage Drop Calculator and Re³ Building Wire Selector, and describes the latter as selecting a minimum conductor and cable type for a particular installation under NEC wiring methods. This is important context: Southwire's broader product is a calculator family, not only one voltage-drop form. Source: https://www.southwire.com/calculators

### 2. Formula-based same-input reproduction against Paige (not live form outputs)

Paige's published page gives a circular-mil equation using a copper resistance constant of 11.2 at 127°F, a factor of 2 for single phase and an additional 0.866 factor for three-phase. Using those published constants, the same three inputs were independently reproduced and rounded upward to the first common AWG size shown in the public AWG table. In parallel, the current ZemTools source formula and its metric size list were evaluated.

| Shared input | ZemTools source calculation | Paige published-formula reproduction |
|---|---|---|
| 120 V, single-phase, 20 A, 50 ft, copper, 3% | 2.9193 mm² minimum → 4 mm² metric size → approximate next-larger AWG label 10 | 6,222 circular mils / 3.1528 mm² minimum → next common AWG size 12 (3.31 mm²) |
| 240 V, single-phase, 50 A, 150 ft, copper, 3% | 10.9474 mm² minimum → 16 mm² metric size → approximate next-larger AWG label 4 | 23,333 circular mils / 11.8232 mm² minimum → next common AWG size 6 (13.3 mm²) |
| 480 V, three-phase, 67 A, 250 ft, copper, 3% | 10.5868 mm² minimum → 16 mm² metric size → approximate next-larger AWG label 4 | 22,564 circular mils / 11.4334 mm² minimum → next common AWG size 6 (13.3 mm²) |

**Interpretation limit:** These are hand-reproduced results from Paige's published equation and the current ZemTools source, not output values submitted to Paige's live calculator. Paige's published constant is tied to its stated 127°F basis, while ZemTools uses a fixed 0.01724 Ω·mm²/m copper constant. The two models therefore do not share the same resistance-temperature basis. The discrete metric list also has larger gaps than the standard AWG list. These comparisons identify an important U.S.-size-ladder and assumption-transparency issue; they do **not** establish a formula defect or prove which calculator is more accurate.

A second published example is useful for checking assumptions: SiteReckoner's indexed 40 A, 240 V, 120 ft, 3% example reports 6 AWG and 4.72 V / 1.97%; the ZemTools source formula for those same electrical inputs selects 10 mm², shows an approximate 6 AWG cross-reference and calculates about 5.0446 V / 2.1019%. This is not a live site-to-site parity result. The nominal AWG and metric areas are not identical, and the competitor's stated 75°C data basis differs from ZemTools' fixed-resistivity calculation. A fair numerical test must compare the same actual conductor and temperature/resistance basis.

### 3. Why the U.S. AWG/KCMIL output needs its own calculation path

The current ZemTools page computes its selected conductor on the metric ladder, then shows an approximate next-larger AWG reference. It does not calculate directly from an AWG/KCMIL resistance table. For a U.S.-first tool, keep metric and U.S. sizing as separate direct selection ladders. Show the actual selected standard size, resistance assumption and next-size comparison; do not describe a cross-reference as an exact equivalent.

### 4. Updated product recommendation (proposal only; not approved for implementation)

The current competitor evidence supports a two-path product architecture rather than quietly expanding the current formula:

1. **Transparent Voltage Drop mode:** direct AWG/KCMIL and metric conductor ladders; AC/DC and single/three-phase; copper/aluminium; one-way run length; defined conductor resistance/temperature basis; optional AC impedance where the data basis is validated; output minimum-by-drop, actual drop and volts at load.
2. **Code-assisted U.S. conductor-sizing mode (separate, higher-risk scope):** calculate ampacity and voltage-drop requirements independently, include only validated load-duty, insulation/terminal temperature, ambient, conductor-count, installation and applicable small-conductor/OCPD rules, then identify which constraint governs and choose the larger valid size. Add code-edition/jurisdiction selection only after data rights, source tables and local adoption handling are resolved.

Do not promise motor, service/feeder, parallel-conductor, free-air, grounding, neutral, conduit-fill or permit-ready sizing until each branch has a validated method and test evidence. NFPA licensing/data rights and independent electrical review remain prerequisites for code-table implementation and marketing.

### 5. Current verification status and hard blockers

- Direct open of the Google US query URL was not accessible through the available web reader.
- The connected OpenSEO project currently reports **1 credit remaining**. Its live SERP retrieval costs about 5 credits per keyword at the default depth. A fresh Google SERP call for even one target query is therefore not currently available within the balance. No rank tracker exists for this project.
- The connected Firecrawl team balance currently reports **−11 credits**. The live browser-interaction service used for form submission is therefore unavailable in this session.
- A container-side direct network probe also failed DNS resolution, so it cannot act as an alternate live browser.
- The accessible web reader can inspect page content and public indexed snippets, but it does not submit calculator forms. Some opened page snapshots are explicitly marked as crawled months ago.

**Gate verdict remains BLOCKED / NOT PASSED.** The exact current U.S. Google top-three/top-ten organic result order is not independently re-verified, and same-input live Calculate submissions have still not been completed on the primary competitor forms. The new formula reproductions above are useful supporting research only; they do not satisfy the mandatory live-browser comparison gate. No code or production work may start on this evidence alone.

### 6. No implementation activity

This addendum changes documentation only. No calculator code, page content, metadata, sitemap, production/main branch, merge or deployment was changed. Build decision and implementation approval remain pending the completed live SERP/competitor gate and the user's approval of the final written scope.


## Addendum — 20 November 2026: Fresh U.S. competitor-discovery and page-level recheck

This additional pass used current web-search discovery and accessible public calculator pages. It is a **feature and methodology review**, not a signed-in, location-personalized Google SERP ranking report and not a series of live Calculate-button submissions.

### 1. Fresh U.S.-oriented specialist discoveries

- **WireSizes.com:** Its calculator-directory page describes a suite of 30+ NEC-referenced tools. The Wire Size Calculator description says it uses current, voltage, distance and installation method, with NEC 2023 voltage-drop, temperature-derating and conduit-fill checks. Separate calculators are listed for voltage drop, ampacity, circuit breaker, grounding conductor, service entrance, resistance, low-voltage DC and related calculations. The site's own notice says values are based on NEC 2023 and must be verified by licensed professionals. Source: https://wiresizes.com/calculators
- **ElectricalToolbox:** Its page identifies NEC 2020 as its default code basis and lists separate AC/DC and solar voltage-drop calculators, ampacity, wire sizing, conduit fill, breaker, motor, service and grounding tools. The Wire Size Calculator description says it checks Table 310.16 ampacity, derating and standard overcurrent-device sizes. It also lists AWG/kcmil and several specialty DC/solar/marine calculators. Source: https://electricaltoolbox.com/
- **VoltDrop.app:** Its U.S.-edition page offers distinct Voltage Drop, Wire Size and Max Distance modes, with DC, AC single-phase and AC three-phase choices; Cu/Al; AWG; one-way distance; and 3%/5%/custom limits. It separately links an Ampacity Check, so do not assume that every voltage-drop result automatically incorporates that separate ampacity tool. Source: https://voltdrop.app/wire-size-calculator/
- **Southwire Re³:** Current search discovery confirms that the official Voltage Drop Calculator says it limits selected conductor size by voltage drop and NEC ampacity, and is designed for AWG/KCMIL. Its described modes include residential and commercial 60°C/75°C/90°C, AC/DC, phase, copper/aluminium, installation, parallel sets, minimum conductor size, maximum circuit distance and voltage drop. The official calculator directory separately lists the Re³ Building Wire Selector, which selects conductor and cable type for a specified installation condition under NEC wiring methods. Sources: https://www.southwire.com/calculator-vdrop and https://www.southwire.com/calculators
- **Calculator.net:** The accessible page distinguishes an NEC-data mode using resistance and reactance, an estimated-resistance mode based on wire size, and a custom resistance/impedance mode. It asks for conductor/material, power factor, voltage, phase, number of conductors, one-way distance and current. Its page is a voltage-drop calculator for a selected conductor, not a full ampacity-based wire-size recommendation. Source: https://www.calculator.net/voltage-drop-calculator.html
- **Busybusy:** Its accessible page exposes imperial/metric units, voltage, amperes, phase, insulation temperature (60/75/90°C), copper/aluminium, installation method (raceway/cable/buried/open air), drop limit and one-way distance. It returns wire size and voltage at maximum drop. Its own guidance tells users to verify ampacity after performing the voltage-drop calculation, so the visible feature set should not be represented as a complete ampacity selection engine. Source: https://busybusy.com/calculators/construction-calculators/wire-size/
- **Encore Wire:** Its accessible page separates conductor-size selection from voltage-drop testing. Step 1 asks for conductor, current-carrying conductor count, construction, continuous/non-continuous load, ambient temperature, termination temperature and OCPD conditions; Step 2 asks for voltage, phase, one-way distance, current and conductor size. The displayed disclosure references 2017/2020 NEC table bases and excludes some small-conductor OCPD and parallel installations. Source: https://www.encorewire.com/products/tools-and-resources/calculators/wire-size-and-voltage-drop-calculator.html
- **Paige Electric:** The accessible page is explicitly for pump applications in golf courses, landscape projects and agriculture. It has 120/240/480 V, single/three-phase, amps, one-way feet, allowable drop and copper/aluminium results. It explains motor table current and the 125% motor-load treatment; its formula uses copper/aluminium K constants at 127°F (53°C). Source: https://paigeconnected.com/calculators/wiresize-calculator

### 2. Newly important product distinction

There are at least three distinct competitor patterns, and their claims should not be merged:

1. **Voltage-drop-first tools:** choose or inspect a conductor for a stated voltage-drop target; some provide a direct AWG/KCMIL list, resistance/reactance choices or a maximum-distance mode.
2. **Combined conductor-sizing tools:** run ampacity and voltage-drop checks separately and expose the governing constraint, subject to their stated code table, installation and correction assumptions.
3. **Tool suites:** separate wire sizing, ampacity, breaker, grounding, conduit-fill, motor, service and specialty calculators. Southwire's Building Wire Selector is a further installation/cable-selection product, distinct from a simple voltage-drop mode.

This confirms that a competitive ZemTools proposition should not imply that one calculator silently covers all electrical design tasks. Product scope, table basis and exclusions must remain visible.

### 3. Search verification qualification

Fresh web-search results surfaced WireSizes.com, ElectricalToolbox, Southwire, WireGauge, RoughInCalc, SpliceJobs, SiteReckoner, VoltDrop.app, Voltacalc and other specialist pages. This is useful current market discovery. However:
- These returned results are not a Google gl=us signed-in or localized organic-results capture.
- An explicit Google gl=us search URL could not be opened by the available web reader.
- OpenSEO reports one credit remaining; its live Google SERP tool estimates about five credits for one keyword at default depth.
- No OpenSEO rank tracker exists for this project.
- Some accessible page snapshots are dated months earlier even when a search index returned a result crawled today.

Therefore the exact current Google US top-three and top-ten organic order is still **not verified**. Do not infer ranking position from tool order or from the user's supplied URL order.

### 4. Practical interactive testing remains blocked

The feature controls and published methodology of the primary competitors were inspected where page content was accessible. The connected browser-interaction service still has a negative credit balance (−11 at the latest balance check), and its previous exhausted-credit response instructed that no retry be made with altered parameters. No live competitor Calculate form submissions have been completed in this pass. Search-result sample outputs and published examples are not live submissions.

No same-input output parity conclusion is claimed. The Paige calculations documented in the prior addendum remain reproductions of its published equation, not button-generated results. The SiteReckoner example remains an indexed published example, not a live submission.

### 5. Updated gate decision

**Competitor gate: BLOCKED / NOT PASSED.** The source and feature analysis is substantially expanded, but the mandatory exact Google US SERP verification and live same-input submissions cannot be completed with the connected tool balances and browser availability in this session. A different funded/authorized live Google SERP and browser-interaction route is required to close those exact gates. No build approval is implied.

No calculator code, SEO/page metadata, sitemap, main branch or production deployment was changed. This addendum updates research documentation only.

## Addendum — Free-path numerical benchmark from public examples and disclosed tables (20 November 2026)

This pass used only publicly accessible web search/page reading and independent arithmetic from disclosed source formulas and published resistance values. No paid SERP/browser credits were used. The following are **not** competitor form submissions.

### 1. Shared U.S. single-phase example

**Circuit:** 120 V, single-phase, 20 A, 100 ft one-way, copper, target 3%.

**Public competitor evidence:**
- AmpSizer publishes a worked example for 12 AWG copper carrying 20 A over 100 ft on 120 V: about 6.6% drop (7.9 V), leaving 112.1 V; the page says 8 AWG is the smallest size satisfying both its ampacity and voltage-drop checks. Source: https://ampsizer.com/
- RoughInCalc's accessible search-indexed sample reports 12 AWG at 7.92 V / 6.60%, 112.1 V at load, a 25 A value in the 75°C ampacity column, and 8 AWG as the smallest copper size within 3%. Its disclosed table shows 12 AWG resistance 1.98 Ω/kft, 10 AWG 1.243 Ω/kft and 8 AWG 0.781 Ω/kft. Source: https://roughincalc.com/voltage-drop-calculator
- JobVolt's public NEC Chapter 9 Table 8 reference reproduces 75°C stranded conductor resistances including 12 AWG 1.975 Ω/kft, 10 AWG 1.243 Ω/kft and 8 AWG 0.781 Ω/kft. Source: https://jobvolt.app/tables/circular-mils/

**Independent calculation using the disclosed 75°C resistance table:**
- 12 AWG: 2 × 20 A × 100 ft × 1.975 Ω/kft / 1000 = 7.90 V, or 6.58% of 120 V (rounding explains the 7.92 V/6.60% published value at 1.98 Ω/kft).
- 10 AWG: 4.972 V, or 4.143%.
- 8 AWG: 3.124 V, or 2.603%.
- Thus 8 AWG is the first size in this published resistance sequence that is within a 3% target.

**Current ZemTools source-model calculation for that same voltage/current/length/target:**
- Minimum area: 5.8386 mm².
- Next listed metric size: 6 mm².
- Calculated drop using its fixed 20°C copper resistivity: 3.5032 V, or 2.9193%.
- The page's approximate label maps 6 mm² upward to 8 AWG. An actual 8 AWG conductor has a nominal area of 8.37 mm²; it is not identical to 6 mm².

**What this establishes / does not establish:** ZemTools' 6 mm² value meets its own published 20°C metric resistance model. The U.S. comparator data use 75°C NEC Table 8 stranded-conductor resistance, and AWG is a different standard size ladder. This is not evidence of a basic formula error. It demonstrates why a U.S. AWG/KCMIL mode should calculate directly from the selected AWG/KCMIL conductor resistance table, rather than presenting an approximate label derived from the metric ladder.

### 2. Shared low-voltage DC example

WireGauge publishes this worked example: 15 A through 20 ft of 10 AWG copper loses about 0.74 V; at 12 V that is 6.20%. It says 6 AWG reaches 2.46% within a 3% target, while 8 AWG remains at 3.89%. Its page says the resistance basis is NEC Chapter 9 Table 8 stranded copper at 75°C. Source: https://wiregauge.app/voltage-drop-calculator

Applying the current ZemTools source formula to **15 A, 12 V DC, 20 ft one-way, copper, 3% target**:
- Minimum calculated metric area: 8.7579 mm².
- Next metric list entry: 10 mm².
- Calculated drop: 0.3153 V, or 2.6274%.
- The approximate label maps that 10 mm² metric value to 6 AWG, whose actual nominal cross-section is 13.3 mm².

Again, these results use different temperature/resistance bases and conductor-size ladders. They are not a direct accuracy contest. They reinforce the same product requirement: keep the metric standard and AWG/KCMIL standard as separate direct sizing paths and name the resistance-temperature assumption.

### 3. Free-tool coverage and non-retry boundary

The free web reader successfully provided source content for Paige, busybusy, Calculator.net and Encore Wire, and search-indexed output/methodology for Southwire, RoughInCalc, WireGauge, AmpSizer, EleCalculator, ElectricalToolbox and other specialists. The following limits remain:
- The web reader does not execute user-entered values or submit calculator forms.
- Google's direct U.S. search URL remains inaccessible to the reader; general web search is discovery evidence, not a verified Google US top-three/top-ten list.
- OpenSEO's one-credit balance is below the estimated five-credit cost for one live SERP query. No paid balance was replenished or used.
- Firecrawl previously reported a negative credit balance and expressly instructed not to retry the exhausted browser call with altered parameters. No further paid/credit call was made.

### 4. Gate decision

**Competitor gate remains BLOCKED / NOT PASSED.** This free-path numerical benchmark improves the evidence base and helps specify the missing U.S. conductor ladder, but it does not satisfy the exact live Google SERP and live competitor form-submission requirements. These gates must not be marked complete by substituting search snippets or formula reproductions.

No implementation, content/metadata, sitemap, main-branch or production change was made.

## Addendum — Direct free-reader inspection of supplied competitor pages (20 November 2026)

A further pass used the free web reader on the supplied live-page URLs where reachable:

- **Paige Electric**: The page exposes voltage presets of 120/240/480 V, single/three-phase, current, one-way feet and allowed drop, with separate copper/aluminium size outputs. It explicitly limits its own purpose to pump applications in golf courses, landscaping and agriculture. For motors it tells users to use NEC motor table current and apply a 125% basis to a single motor (with largest motor ×125% plus others for multiple motors). It publishes copper/aluminium K constants at 127°F (53°C). This is a use-case-specific voltage-drop sizing tool, not a generic full NEC conductor-selection engine. Source: https://paigeconnected.com/calculators/wiresize-calculator
- **busybusy**: The inspected page exposes imperial/metric, source voltage, current, single/three-phase, 60/75/90°C insulation, copper/aluminium, raceway/cable/buried/open-air installation, drop limits and one-way distance; results show wire size and voltage at maximum drop. Its own note explicitly says to verify wire ampacity after performing the voltage-drop calculation. This distinction matters: richer inputs do not by themselves prove that ampacity is included in the result. Source: https://busybusy.com/calculators/construction-calculators/wire-size/
- **Calculator.net**: The page has separate NEC data, estimated resistance and custom resistance/impedance modes; it uses wire material/size, conduit material, power factor, voltage, phase, conductor count, one-way distance and current. This is a detailed voltage-drop calculator for a selected conductor, not a combined ampacity-based wire-size selector. Source: https://www.calculator.net/voltage-drop-calculator.html
- **Encore Wire**: The page exposes Step 1 for conductor size and OCPD/fuse/breaker, then Step 2 for voltage drop. It expressly identifies its ampacity basis as 2017/2020 NEC table values and discloses that 240.4(D) small-conductor rules and parallel installations are not included in parts of its selection logic. Source: https://www.encorewire.com/products/tools-and-resources/calculators/wire-size-and-voltage-drop-calculator.html
- **Southwire Re³**: The page exposes Residential and Commercial 60°C/75°C/90°C modes, power factor, AC/DC current type, feet/metres, phase, copper/aluminium, installation, AWG/KCMIL conductor sizes and parallel sets. It offers three distinct operations: minimum conductor size, maximum circuit distance and voltage drop. Its explanatory text says sizing constrains the result by both voltage drop and NEC ampacity. Source: https://www.southwire.com/calculator-vdrop
- **WireSizeCalculator.net**: A new free-reader attempt against the exact user-supplied HTTP URL timed out. Its earlier page-level audit from the previous research pass remains recorded above; this new attempt did not independently refresh its live page or controls.

### Competitive interpretation

Paige's motor-load guidance, busybusy’s separate ampacity warning, Southwire's explicit combined drop/ampacity sizing, Calculator.net's three impedance modes and Encore's two-step workflow are materially different behaviors. The implementation spec must preserve these distinctions rather than treat all tools as equivalent because their titles contain “wire size calculator”.

The direct reader does not support typing into or submitting interactive forms. Nothing in this addendum is represented as a live Calculate-button test or as verified US Google ranking evidence.

## Addendum — Independent cross-check with expanded free-source benchmarks (20 November 2026)

### 1. Confirmed published 120 V / 20 A / 100 ft example across several sources

Several currently indexed competitor pages independently publish the same core example: 120 V single-phase, 20 A, 100 ft one-way, 12 AWG copper. AmpSizer and KVCalc state that 12 AWG has approximately 7.9 V loss / 6.58% drop, leaves approximately 112.1 V at the load and needs 8 AWG to satisfy a 3% voltage-drop target. ToolsACE publishes the same case, computes 14,333 circular mils minimum, then selects 8 AWG (16,510 circular mils) at about 3.12 V / 2.6% drop. Sources:
- https://ampsizer.com/
- https://kvcalc.com/tools/voltage-drop-calculator/
- https://www.toolsace.io/wire-size-calculator

The public calculator pages show these as their own worked examples or current prefilled sample states. This is not a custom value entry performed during this audit.

### 2. Reproduction on the current ZemTools source model

For 120 V, 20 A, 100 ft one-way, copper, single phase, 3%:
- Fixed source copper resistivity: 0.01724 ohm·mm²/m.
- 100 ft = 30.48 m; round-trip path factor = 2.
- Calculated minimum metric area: 5.8386 mm².
- Next available metric conductor: 6 mm².
- Calculated drop: 3.5032 V = 2.9193%.
- Existing approximate AWG mapping labels 6 mm² as 8 AWG because 8 AWG (8.37 mm²) is the first AWG area in its lookup list that is larger than 6 mm².

The 75°C copper resistance values shown by public NEC Table 8 reproduction pages yield:
- 12 AWG (1.975 ohm/kft): 7.90 V / 6.58%.
- 10 AWG (1.243 ohm/kft): 4.972 V / 4.14%.
- 8 AWG (0.781 ohm/kft): 3.124 V / 2.60%.
Sources for the displayed table values: https://jobvolt.app/tables/circular-mils/ and https://zing2.app/tables/nec-ch9-table-8-properties

**Interpretation:** The broad competitor conclusion that 8 AWG meets the 3% drop target is consistent across the published examples. ZemTools' 6 mm² result meets its own fixed 20°C metric model's 3% threshold, but 6 mm² is not the same standard conductor area as 8 AWG (8.37 mm²). The page labels the AWG display as approximate, yet U.S. users can still read the metric output and AWG cross-reference as interchangeable. Recommended remedy for a future U.S. mode: calculate directly over standard AWG/KCMIL areas and resistance values and show the actual selected standard; keep the existing metric mode separate.

### 3. Continuous-load / ampacity example from Nextritech (published state, not custom submission)

Nextritech's public page says its US path chooses the smallest AWG size that satisfies both selected NEC ampacity and voltage-drop limits. Its visible worked example is a 40 A single-phase, 240 V, 100 ft copper run marked continuous, with 75°C rating and 3% target:
- Design current shown: 50 A (40 A × 125%).
- Standard breaker shown: 50 A.
- Smallest size for current: 8 AWG at the selected 75°C basis.
- Smallest size for drop: 8 AWG.
- Final size: 8 AWG.
- Reported drop: 6.11 V / 2.55%.
- Published assumptions: about 30°C ambient, no more than three current-carrying conductors; other ambient/bundling conditions need correction.

Applying the current ZemTools voltage-drop-only source to the same 240 V, 40 A, 100 ft, copper, single-phase, 3% values gives 5.8386 mm² minimum, 6 mm² selected and 7.0063 V / 2.9193% under its fixed 20°C metric model. It has no continuous-load factor, ampacity check or breaker output. This is an input-consistent formula reproduction, not a live Nextritech submission, and the standard/conductor-temperature bases differ. Source: https://nextritech.com/calculators/electrical/cable-size-calculator/

### 4. Additional public voltage-drop sample from KVCalc

KVCalc publishes a 12 V DC, 10 A, 20 ft one-way, 10 AWG copper example at 0.50 V / 4.14%, with 8 AWG the smallest size within 3%. It explicitly says its resistance basis is 75°C K=12.9 for copper, no reactance, and no temperature correction. This is a separate worked example useful for low-voltage DC benchmarking, not a custom form submission. Source: https://kvcalc.com/tools/voltage-drop-calculator/

### 5. Fresh U.S. Google ranking remains unverified

A new general web-search pass surfaced current specialist results for Wirewright, Nextritech, KVCalc, ToolsACE, SizeBench, KEMI, Calculator Castle, and additional table references. It did **not** return an authorized Google US page-one capture. The direct Google URL remains inaccessible through the web reader. The web-search engine's own ranking cannot be relabeled as Google rankings. No precise top-three/top-ten Google order is claimed.

### 6. Gate and implementation boundary

**Competitor gate: BLOCKED / NOT PASSED.** The additional sources materially strengthen published-example and formula cross-check coverage, but live user-entered calculator submissions remain unperformed and the exact Google US organic top-ten remains unverified. No code, page content/metadata, sitemap, main-branch, merge or production change was made.


## Addendum — Free-path direct formula reproductions from the supplied SERP competitors (20 November 2026)

This pass used public page text, the user's supplied calculator-interface screenshots, and independent arithmetic only. It did not submit values through competitor Calculate buttons. All computed competitor figures below are **formula reproductions**, not live calculator outputs.

### 1. Paige Electric — published K-factor method

Paige publishes a circular-mil sizing method for single-phase and three-phase circuits, with copper K = 11.2 and aluminium K = 17.4 at 127°F (53°C). It documents motor-current handling separately: use NEC motor-table current and, for a single motor, apply 125% to the table current. It describes its use case as pumps for golf courses, landscaping and agriculture rather than a complete general-purpose NEC conductor selector.

For a single-phase circuit, the published equation can be reproduced as:

`CM_min = (K × 2 × I × L) / V_drop`

where `L` is one-way feet and `V_drop` is the allowed voltage loss in volts. The 3-phase equation shown by Paige uses the corresponding 2 × 0.866 path factor.

For both baseline tests below, the copper minimum works out to about **12,444 circular mils**, so the next standard AWG conductor above the minimum is **8 AWG** (16,510 circular mils). Using Paige's published K=11.2 again to calculate the selected 8 AWG drop gives approximately 2.714 V / 2.261% for Test A and 5.427 V / 2.261% for Test B. These are hand calculations using Paige's published constants and an AWG area lookup, not Paige form submissions.

Source: https://paigeconnected.com/calculators/wiresize-calculator

### 2. Omni Calculator — temperature-adjusted resistivity method

Omni publishes the derivation from Ohm's law and Pouillet's law. For DC/single-phase it uses:

`A = (2 × I × ρ × L) / V_drop`

and for three-phase it replaces the 2 factor with `√3`. Its explanation states that resistivity is adjusted from a reference temperature using `ρ₂ = ρ₁ × [1 + α × (T₂ − T₁)]`. The inspected interface screenshot shows copper, a 75°C maximum-wire-temperature default, and a three-percent drop default.

Using Omni's published copper reference `ρ20 = 1.68 × 10⁻⁸ Ω·m`, `α = 0.00404 /°C`, and 75°C gives `ρ75 = 2.053296 × 10⁻⁸ Ω·m`. The calculated minimum areas are:
- Test A: **6.954 mm²**, which maps upward to the next standard AWG cross-section, **8 AWG**.
- Test B: **6.954 mm²**, likewise **8 AWG**.
- Test C: **10.431 mm²**, which maps upward to **6 AWG**.

These are formula-derived area estimates with Omni's visible 75°C setting, not the site's actual live result panel. The calculator's documented method and temperature equation are available at https://www.omnicalculator.com/physics/wire-size.

### 3. Common three-case comparison

The ZemTools results below are calculated from the current source's fixed copper resistivity of 0.01724 Ω·mm²/m and its current metric size ladder. The AWG values are the page's existing approximate cross-reference; they are not equivalent conductor areas.

| Test | Inputs | ZemTools current source model | Paige published-formula reproduction | Omni published-formula reproduction |
|---|---|---|---|---|
| A | 120 V, 1-phase, 20 A, 100 ft one-way, Cu, 3% | Minimum 5.8386 mm²; selects 6 mm²; 3.5032 V / 2.9193%. UI cross-reference says approx. 8 AWG, but actual 8 AWG area is 8.37 mm². | 12,444 CM minimum; next size 8 AWG. K-factor drop on selected 8 AWG ≈ 2.714 V / 2.261%. | Minimum area ≈ 6.954 mm² at 75°C; next standard AWG ≈ 8 AWG. |
| B | 240 V, 1-phase, 40 A, 100 ft one-way, Cu, 3% | Minimum 5.8386 mm²; selects 6 mm²; 7.0063 V / 2.9193%. No continuous-load or ampacity check. | 12,444 CM minimum; next size 8 AWG. K-factor drop on selected 8 AWG ≈ 5.427 V / 2.261%. | Minimum area ≈ 6.954 mm² at 75°C; next standard AWG ≈ 8 AWG. |
| C | 12 V DC, 15 A, 20 ft one-way, Cu, 3% | Minimum 8.7579 mm²; selects 10 mm²; 0.3153 V / 2.6274%. UI cross-reference says approx. 6 AWG, but actual 6 AWG area is 13.3 mm². | Not supported by Paige's fixed voltage presets (120/240/480 V); do not extrapolate its displayed tool to 12 V. | Minimum area ≈ 10.431 mm² at 75°C; next standard AWG ≈ 6 AWG. |

### 4. Independent public 75°C NEC Chapter 9 Table 8 resistance check

Public reproductions of NEC Chapter 9 Table 8 list stranded copper resistance at 75°C as approximately 0.781 Ω/kft for 8 AWG and 0.492 Ω/kft for 6 AWG. Applying `Vdrop = 2 × I × R × L / 1000` gives:
- Test A, 8 AWG: **3.124 V / 2.603%**.
- Test B, 8 AWG: **6.248 V / 2.603%**.
- Test C, 6 AWG: **0.2952 V / 2.460%**.

These are arithmetic checks using public table reproductions, not a claim of direct access to or reproduction rights for NFPA's copyrighted table. The public references inspected were:
- https://jobvolt.app/tables/circular-mils/
- https://zing2.app/tables/nec-ch9-table-8-properties

The 75°C Table 8 values differ from Paige's K=11.2 at 127°F basis and from ZemTools' fixed 20°C metric resistance. A difference among these outputs is not, by itself, evidence of an arithmetic bug; the conductor cross-section and temperature/resistance basis must be held constant before comparing voltage-drop results.

### 5. Remaining competitor-specific evidence and limitations

- **WireSizeCalculator.net:** The user's screenshot shows voltage, amps, phase, 60/75/90°C insulation, copper/aluminium, installation type, drop target and one-way distance; its page text says to check ampacity after the voltage-drop calculation and cites NEC ampacity tables. The web reader timed out on a fresh direct retrieval. No calculation was submitted and its engine/formula was not independently confirmed.
- **busybusy:** Its accessible page documents imperial/metric units, voltage, amperes, phase, 60/75/90°C insulation, conductor material, raceway/cable/buried/open-air installation, voltage-drop target and one-way distance. It explicitly recommends verifying ampacity after the drop calculation. Its actual returned size for the three tests was not obtained.
- **Calculator.net:** Its page explicitly describes three modes: NEC resistance/reactance data, estimated resistance from selected wire size, and custom resistance/impedance. It asks the user to select a wire size and calculate voltage drop; it is therefore a useful voltage-drop cross-check, not an automatic minimum-size competitor for the same task. Its AC path also exposes conduit material and power factor. No live result was submitted.
- **Encore Wire:** The page exposes a two-step flow: Step 1 conductor ampacity and fuse/breaker, Step 2 voltage-drop result for a selected conductor. It names 2017/2020 NEC ampacity table bases and discloses exclusions. It cannot be scored as a single automatically calculated final-size output from the supplied blank-state screenshot.
- **Southwire Re³:** The current search-indexed page describes a voltage-drop tool constrained by voltage drop and current-carrying capacity; an indexed Southwire technical whitepaper describes minimum conductor size, maximum circuit distance and voltage-drop modes and says its report includes engineering parameters such as ampacity, AC resistance and power factor. Direct interactive output remains unavailable, so no exact value from Southwire is claimed.

Sources:
- https://www.busybusy.com/calculators/construction-calculators/wire-size/
- https://www.calculator.net/voltage-drop-calculator.html
- https://www.encorewire.com/products/tools-and-resources/calculators/wire-size-and-voltage-drop-calculator.html
- https://www.southwire.com/calculator-vdrop
- https://www.southwire.com/medias/2401-Re3-Ed28-Online-Calcs-HIGHRES.pdf

### 6. Conclusions from this free-path pass

1. A US-first mode should select directly from standard AWG/KCMIL conductors and matching resistance data. The present ZemTools metric-first selection with an approximate AWG label can imply equivalence between 6 mm² and 8 AWG, although 8 AWG has a larger 8.37 mm² area.
2. A visible conductor-temperature assumption is important. Omni explicitly adjusts resistivity to its selected maximum temperature; ZemTools currently uses fixed 20°C resistivity. Results must be compared on the same temperature/resistance basis.
3. Ampacity, continuous-load, installation, conductor-count, terminal-temperature and breaker checks are separate from a voltage-drop-only formula. Busybusy says verify ampacity separately; Encore and Southwire present combined or staged workflows.
4. Calculator.net is valuable for selected-wire voltage-drop calculations and AC impedance comparison, but it is not directly comparable as a minimum-wire-size selector unless the same conductor size is first selected.
5. Test C is a DC low-voltage case. Paige's preset voltages do not cover it; use Omni and dedicated DC/RV/solar specialists for that intent.

**Verification status:** The free formula and table reproductions above improve the numerical evidence, but they do not satisfy the mandatory interactive live-form submission requirement. Exact current US Google top-three/top-ten order also remains unverified. The competitor gate therefore remains **BLOCKED / NOT PASSED**. No calculator source, content, metadata, sitemap, main branch, merge, preview or production deployment was changed in this pass.


## Addendum — Wire & Watts public methodology and 2026 competitor sample (20 November 2026)

A fresh free web-index result surfaced **Wire & Watts**, whose wire-size page was published/updated 11 November 2026 and whose methodology page explicitly exposes its reference tables and testing approach. This is a newly discovered specialist comparator, not evidence that it held a specific Google US organic rank for the user's screenshots.

### Published workflow and assumptions

Wire & Watts describes a U.S. sequence:
1. Determine design current, applying 125% to continuous load.
2. Select the standard breaker size.
3. Select minimum conductor by NEC Table 310.16 ampacity in the temperature column permitted by the cable type and installation.
4. Increase conductor size if voltage drop exceeds the target, using NEC Chapter 9 Table 8 resistance.

Its published methodology declares:
- Ampacity reference: NEC Table 310.16.
- Base table assumptions: no more than three current-carrying conductors and 30°C ambient.
- Voltage-drop resistance source: NEC Chapter 9 Table 8, Ω per 1,000 ft at 75°C.
- NM-B and UF cable are limited to the 60°C ampacity column; THHN in conduit may use the 75°C column only where termination-temperature conditions allow.
- It lists exclusions including more than three current-carrying conductors, ambient above 86°F without correction, and motor/service-specific rules.

Sources:
- https://wireandwatts.com/wire-size-calculator
- https://wireandwatts.com/methodology

### Public worked example (not a custom submission)

The indexed calculator page publishes a prefilled example: 120 V, 20 A, copper NM-B, 50 ft; ampacity minimum 12 AWG, breaker 20 A, then voltage-drop check selects 10 AWG and reports 2.42 V / 2.02%. This is a publicly displayed worked/prefilled example, not a custom input submission performed during this audit.

### Reproduction for the audit's longer baseline cases

Using Wire & Watts' own published Cu resistance values and the single-phase relation `Vdrop = 2 × I × R × L` (with `R` in ohms per 1,000 ft and `L` in kft):

- **Test A — 120 V, 20 A, 100 ft, Cu, 3%:** 10 AWG (1.21 Ω/kft) gives 4.84 V / 4.03%, which exceeds 3%; 8 AWG (0.764 Ω/kft) gives 3.056 V / 2.547%, which passes. Ampacity alone in NM-B requires at least 12 AWG for a 20 A circuit; the longer-run voltage-drop check therefore drives the final selection to 8 AWG under this method.
- **Test B — 240 V, 40 A continuous, 100 ft, Cu, 3%:** design current is 50 A. With NM-B at the 60°C column, Wire & Watts' table lists 8 AWG at 40 A and 6 AWG at 55 A; therefore 6 AWG is required by ampacity. Its 75°C Table 8 resistance entry (0.491 Ω/kft) gives about 3.928 V / 1.637% at the original 40 A load. With THHN in conduit and permitted 75°C terminations, the same methodology lists 8 AWG at 50 A; the 8 AWG voltage-drop estimate using its 0.764 Ω/kft value is 6.112 V / 2.547%. Thus the outcome depends on the installation/cable and termination assumptions, which the earlier Test B inputs did not specify.
- Test C is a 12 V DC use case and is not treated as a like-for-like Wire & Watts residential branch-circuit test.

These are transparent calculations from the competitor's published table and stated sequence, not live Wire & Watts form outputs. The assumptions must be included in any apples-to-apples test; “40 A continuous” alone is not enough to determine a single NEC result without conductor construction, permitted temperature column and installation details.

### Resistance-table cross-source variation

Public third-party table reproductions do not all publish the same rounded 8 AWG copper Ω/kft value: JobVolt lists 0.781, Zing² lists 0.778, and Wire & Watts lists 0.764. Their pages do not provide identical conductor descriptions and source presentation. These values must not be averaged or mixed into a single benchmark. A controlled comparison should pin one documented conductor construction, resistance basis, operating temperature and table edition, and then calculate all tools against that same basis. Sources:
- https://jobvolt.app/tables/circular-mils/
- https://zing2.app/tables/nec-ch9-table-8-properties
- https://wireandwatts.com/methodology

### Product implications

- Wire & Watts is a strong example of clear calculation transparency: it describes the decision sequence, table assumptions, standard-size selection, worked outputs and exclusions.
- The earlier Test B needs to be split into at least two explicit fixtures: **NM-B / 60°C** and **THHN in conduit / permitted 75°C terminations**, retaining the 40 A continuous-load setting. Otherwise a difference in the recommended wire gauge may reflect different legal installation assumptions rather than a calculation error.
- This specialist methodology reinforces that the current ZemTools resistance-only tool cannot be directly compared to a code-assisted final conductor selector without separately modeling ampacity and installation conditions.

**Verification status:** This adds a published worked example and methodology-derived arithmetic. It is not an interactive live submission, and it does not complete the exact Google US SERP or top-ten gate. Competitor gate remains **BLOCKED / NOT PASSED**. No implementation or production changes.


## Addendum — AmpSizer, Nextritech and controlled benchmark fixture design (20 November 2026)

### 1. Fresh public-methodology checks

**AmpSizer** publishes its methodology and current worked examples. Its stated sequence is: calculate load/design current including 125% for continuous loads; determine ampacity using NEC Table 310.16 with ambient and conductor-count correction factors; determine voltage drop from Chapter 9 Table 8 resistance; select the larger conductor requirement; derive standard overcurrent-device, small-conductor protection and equipment-grounding outputs under its declared NEC 2023 data model. It also excludes or limits motors/air-conditioning, parallel conductors, free-air/direct-burial, and large-feeder reactance/power-factor cases. It identifies NEC 2023 as its source edition and tells users to confirm local adoption and amendments.

Its published 120V/20A/100ft/12AWG Cu example gives about 7.9V / 6.6% drop, 112.1V at the load, and about 45ft maximum length at 3%. This is a published example for a selected 12AWG conductor, not a custom live form submission. Sources:
- https://ampsizer.com/methodology/
- https://ampsizer.com/
- https://ampsizer.app/tools/wire-size/

**Nextritech** publishes a US wire-size path that selects the larger of ampacity size and voltage-drop size, applies 125% to loads running three hours or more, checks small-conductor overcurrent limits, and states its assumptions (30°C ambient, up to three current-carrying conductors). Its current indexed prefilled example is the same 40A, 240V, 100ft, Cu, continuous, 75°C, 3% case: 50A design current, 50A breaker, 8AWG, 6.11V / 2.55% drop. It explicitly says its metric output is voltage-drop-only, whereas its US output includes NEC ampacity. Source:
- https://nextritech.com/calculators/electrical/cable-size-calculator/

**EleCalculator** describes a workflow of load basis → standard breaker review → ampacity basis → ambient correction → voltage-drop check, and says its inputs include load type, phase, material, ampacity basis, ambient temperature, run length and drop target. Its currently indexed page does not provide a prefilled numerical output in the retrieved content, so no numerical result is claimed. Source:
- https://elecalculator.com/calculator/wire/wire-size/

### 2. What this adds to the common cases

For Test A (120V, 20A, 100ft, Cu, single-phase, 3%), AmpSizer's public example independently confirms the selected-conductor voltage-drop side: 12AWG at about 7.9V / 6.6%, with 8AWG needed to meet a 3% target. This agrees with the 75°C resistance-table arithmetic already documented, while remaining distinct from ZemTools' fixed-20°C metric calculation.

For Test B (240V, 40A, 100ft, Cu, continuous, 3%), Nextritech's current published result confirms 8AWG at 50A design current and 6.11V / 2.55% under its 75°C/30°C/≤3 CCC assumptions. This is a published prefilled result, not an audit-run custom submission. It is not automatically interchangeable with Wire & Watts' NM-B 60°C case, which requires 6AWG on ampacity grounds. The cable type/termination basis must therefore be explicit in a controlled comparison.

### 3. Controlled benchmark fixtures — revised

The original three test cases are retained for resistance-only comparisons, but Test B is now split into explicit installation variants so that code-assisted tools are not compared under missing assumptions.

| Fixture | Circuit and load | Installation / ampacity assumptions | Purpose |
|---|---|---|---|
| A — US AC drop | 120V, 1-phase, 20A, 100ft one-way, Cu, 3% | Selected-conductor drop only; use same conductor and same stated resistance temperature for numerical parity | Compare voltage-drop formulas/resistance tables |
| B1 — continuous THHN | 240V, 1-phase, 40A continuous, 100ft one-way, Cu, 3% | THHN in raceway; 75°C terminals; 30°C ambient; ≤3 CCC; standard US assumptions | Compare ampacity + drop selection; design current 50A |
| B2 — continuous NM-B | Same 240V/40A/100ft/3% | NM-B cable; 60°C ampacity column; 30°C ambient; ≤3 CCC | Expose installation/termination effect on final conductor |
| C — low-voltage DC | 12V DC, 15A, 20ft one-way, Cu, 3% | Resistance-only drop comparison; note conductor operating-temperature basis | Compare DC/solar-capable tools |

For Fixture B1, Nextritech publishes 8AWG / 50A / 2.55% and AmpSizer's method can be evaluated on the same assumptions if its inputs are set accordingly. For Fixture B2, Wire & Watts' published 60°C NM-B table requires 6AWG for the 50A design current. A tool that does not accept cable/terminal assumptions cannot be considered to have passed the full ampacity fixture; it may still be compared on the separate voltage-drop calculation.

### 4. Benchmark scoring protocol

Each source/tool result must be tagged as one of: **Live custom submission** (values entered by tester and result panel captured); **Published prefilled/worked example** (result already displayed by publisher); **Formula reproduction** (independently computed from a published equation/table); or **Feature/method inspection** (page describes controls or method but no numerical result is available). Only the first category counts as a completed live interactive competitor submission.

For every numeric comparison record: input values; selected conductor; conductor material/stranding where known; resistance or temperature basis; phase/path factor; ampacity edition and table; installation/cable; terminal rating; ambient and CCC assumptions; continuous-load factor; breaker/OCPD rules; voltage drop in volts and percent; and the source/result category above.

### 5. Gate status

This free research pass has improved methodology and public-example coverage, but **does not** complete the mandatory live custom submissions or exact Google US top-three/top-ten verification. Competitor gate remains **BLOCKED / NOT PASSED**. No implementation, code, page content, metadata, sitemap, main branch, merge, preview or production deployment was changed.


## Addendum — Option A voltage-drop foundation: technical feasibility (20 November 2026)

### Decision checkpoint

The user's stated preference is to make **Option A** a dependable voltage-drop foundation and keep **Option B** as a separate advanced/code-assisted workflow. This remains a product direction, not approval to implement. The calculator source, page content, metadata, sitemap, main branch and production remain unchanged.

### What the fresh source check establishes

- **AWG is not a metric-first lookup.** The AWG scale is geometric and can be derived from the ASTM B258 formula. For gauge number (n), using (n=0) for 1/0, (-1) for 2/0, (-2) for 3/0 and (-3) for 4/0: (d_{mm}=0.127\times92^{(36-n)/39}); nominal solid-round area is (A=\pi d^2/4). Above 4/0, kcmil is used; 1 kcmil = 0.5067 mm². A published engineering reference gives 12 AWG = 3.309 mm², 8 AWG = 8.366 mm² and 250 kcmil = 126.7 mm². This directly confirms why a result selected as 10 mm² must not simply be labelled “8 AWG” or treated as equivalent. Source: Galco engineering reference, https://www.galco.com/engineering-reference/awg-mm2-wire-gauge-chart
- **Copper reference model:** NIST's *Copper Wire Tables* gives International Annealed Copper Standard resistivity as 0.017241 Ω·mm²/m at 20°C and an annealed-copper 20°C resistance temperature coefficient of 0.00393. The standard reference is a useful physical baseline, not a manufacturer-specific stranded-cable resistance guarantee. Source: NIST Circular 31, https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular31e4.pdf
- **Temperature adjustment:** a documented first-order model is (R_T=R_{20}[1+\alpha_{20}(T-20)]). The selected material, base temperature and coefficient must be stated in the UI/result. Copper's coefficient varies with conductivity; NIST itself notes sample variation. Do not label an assumed coefficient as exact for every conductor.
- **Aluminium:** public references show commercial-aluminium resistivity and temperature coefficient depend on conductor type/alloy. A generic aluminium preset can only be described as an approximate material model until its precise conductor basis is selected and independently checked against manufacturer data. Do not reuse copper's coefficient for aluminium.
- **Circuit equations:** with one-way run length (L) and per-conductor resistance/reactance per unit length, the commonly published approximate equations are: DC two-wire, (\Delta V=2ILR); AC single-phase, (\Delta V\approx2IL(R\cos\phi+X\sin\phi)); AC three-phase, (\Delta V\approx\sqrt3 IL(R\cos\phi+X\sin\phi)). Southwire explains that AC resistance, reactance and power factor can matter; its guide also states the DC and single-phase loop equations. Source: Southwire Power Cable Installation Guide, https://www.southwire.com/medias/Power-Cable-Installation-Guide-Southwire.pdf
- **Option A boundary:** if a validated reactance model and installation geometry are not available, v1 must label AC results as a resistance-only approximation (effectively (X=0)); do not imply full impedance modelling. The limitations must be especially visible for low power factor, long runs, large conductors and configurations where reactance is material.
- **Competitor feature distinction:** Southwire Re³ describes three distinct tasks—minimum conductor size, maximum circuit distance and voltage drop for an already selected conductor—and says its sizing constrains both voltage drop and NEC ampacity. It uses AWG/KCMIL and provides separate residential and commercial temperature modes. This confirms the value of a direct U.S. conductor ladder and clear separation of the voltage-drop calculation from ampacity. Source: https://www.southwire.com/calculator-vdrop
- **Code edition:** NFPA currently lists NFPA 70 / NEC 2026 as the current edition. That does not mean every U.S. jurisdiction has adopted it, and it does not grant permission to reproduce NFPA tables. Sources: https://www.nfpa.org/en/Codes-and-Standards/Document-information-pages/70 and https://www.nfpa.org/product/nfpa-70-standard/p0070code

### Proposed Option A v1 product contract — recommendation only

**Positioning:** make the existing tool honest about its scope as a voltage-drop wire-size calculator. Keep the canonical URL; do not create a duplicate tool page. Any title, description, H1 or visible copy change still needs separate user approval.

**Core tasks:**
1. Find a nominal AWG/KCMIL conductor size that meets a user-entered voltage-drop target under explicitly stated resistance assumptions.
2. Check a user-selected AWG/KCMIL conductor and report the calculated voltage drop.
3. Accept DC, single-phase AC and three-phase AC; current or watts input; nominal voltage; one-way run length and units; copper/aluminium; conductor temperature/reference basis; target drop. Power factor is an AC-only input/assumption and must be validated.
4. Select directly from an ordered, discrete U.S. size ladder. Do not select an IEC metric size first and translate it into an approximate AWG label. A result above the supported list must say “outside supported size range”; never pretend the largest listed conductor passes.
5. Show the selected conductor, actual nominal area, material, temperature/resistance assumptions, volts lost, percentage drop, estimated load-end voltage, and resistive conductor-loss estimate where the assumptions support it.
6. Clearly state: voltage-drop-only result; not an ampacity, breaker, grounding, installation-method or NEC-compliance determination.

**Keep out of Option A:** NEC ampacity tables; continuous-load sizing; breaker/OCPD selection; grounding conductor sizing; ambient/conductor-count derating; cable/terminal temperature ratings; installation-specific correction factors; parallel sets; motor/service-specific rules; and a blanket “NEC compliant” claim. Those belong to a separately researched Option B and need licensed/traceable code data and qualified electrical review.

**Power and PF validation:** for watts input, derive current using the stated circuit type: DC (I=P/V), single-phase AC (I=P/(V\,PF)), three-phase AC (I=P/(\sqrt3 V\,PF)). Require (0<PF\le1) for AC watts mode; do not silently convert blank or zero PF to unity. Hide/ignore PF for DC. The existing audit has already flagged a possible source-level issue where a blank PF may fall back to 1 and where an unused PF control may remain visible in DC mode; that finding still needs a focused browser test and is not being called a confirmed arithmetic failure.

**Resistance and loss contract:** derive resistance using a declared material basis and nominal area, with temperature correction shown explicitly. If AC reactance is not modelled, disclose that limitation instead of claiming impedance-accurate AC sizing. Calculate resistive loss only from the modelled resistance and circuit current; do not present it as total system loss.

### Acceptance-test fixture mapping

Retain the controlled audit fixtures already defined in this report:
- **A — 120 V, single-phase, 20 A, 100 ft one-way, copper, 3%:** compare voltage-drop math on a common conductor/resistance-temperature basis.
- **B1 — 240 V, 40 A continuous, 100 ft, THHN / 75°C terminals / 30°C ambient / ≤3 CCC:** Option A may check voltage drop for a specified size only; it must not claim the ampacity or final code-selected size.
- **B2 — same circuit with NM-B / 60°C ampacity basis:** same boundary; installation/ampacity selection remains outside Option A.
- **C — 12 V DC, 15 A, 20 ft one-way, copper, 3%:** test DC loop factor and temperature assumptions against a clearly stated reference basis.

Required regression cases additionally include every AWG/KCMIL boundary and the transition 4/0 → kcmil; metric-to-AWG non-equivalence; increasing length/current/temperature monotonicity; Cu vs Al; DC/single/three-phase; watts-to-amps with valid and invalid PF; zero/negative/blank inputs; rounding without early truncation; and “no supported size passes” behavior. Existing browser tests must be extended rather than replacing unrelated tests.

### Data-rights and engineering boundary

- Do not copy NEC Table 310.16 or NEC Chapter 9 Table 8 into ZemTools without a verified licence/permission basis. The Option A model should use transparent, independently implemented physical equations and traceable material assumptions, while warning that actual stranded conductor resistance differs with construction, coating and manufacturer.
- ASTM B258 is the nominal AWG dimensional reference. Use a properly reviewed formula-derived gauge implementation or a source with an appropriate reuse right; do not paste a copyrighted standard table into the project by assumption.
- Before marketing accuracy claims, compare the proposed result with manufacturer conductor data for the exact conductor type, construction and operating-temperature basis and have the fixtures independently reviewed by a qualified electrical professional.

### Current blockers — not waived

1. The direct Google US query URLs for `wire size calculator` and `electrical wire size calculator` are not accessible through the current web reader. Search discovery and user-supplied URLs remain useful competitor discovery, but they are not a verified, location-personalized Google top-three/top-ten capture.
2. Live custom same-input submissions in the competitors' interactive calculators have not been completed. Published examples, formula reproductions and visible control/method inspection remain separate evidence categories and do not satisfy the live-submission gate.
3. Option A is technically feasible as a bounded voltage-drop-only product, but the final feasibility decision still needs the live SERP/interactive competitor evidence, the material/resistance data choice, and the user's review/approval of the proposed scope.

**Status:** Option A feasibility is now materially specified; competitor gate remains **BLOCKED / NOT PASSED**. This addendum is documentation/research only. No calculator code, page copy/metadata, sitemap, main branch, merge or production deployment was changed.


## Addendum — User-supplied competitor interfaces and Google SERP screenshots (20 November 2026)

### Evidence received

The user supplied ten mobile screenshots in this conversation: seven competitor calculator interfaces and three Google search-result pages. These are retained in the conversation as user-supplied visual evidence; no claim is made that the screenshot files are stored in GitHub.

### A. Competitor interface observations

The following are **visible interface / feature observations only**. In the supplied calculator screenshots, required fields are blank or at defaults and output panels are empty/placeholders; they do **not** show completed custom calculations.

| Competitor | What the supplied screenshot visibly shows | Evidence category |
|---|---|---|
| WireSizeCalculator.net | Voltage, amperes, phase, insulation, conductor material, installation method, voltage-drop target and distance; result rows for wire size and voltage at max drop; separate explanatory sections about conductor sizing, voltage drop and motors | Feature / interface inspection; no submitted result |
| Calculator.net | Tabs for NEC data, estimated resistance and custom/other impedance; wire material and size, conduit material, power factor, voltage, phase, conductors, one-way distance and current | Feature / interface inspection; fields show example/default values but no captured calculated result |
| Omni Calculator | DC/AC single-phase or AC three-phase, source voltage, allowable drop, copper/aluminium, current, one-way distance, maximum wire temperature; result fields for cross-sectional area and diameter | Feature / interface inspection; no captured calculated result |
| Encore Wire | Two separate stages: Step 1 conductor size with current-carrying conductor count, construction, continuous/non-continuous load, ambient and termination temperature, OCPD setting; Step 2 voltage-drop calculation using voltage, phase, distance, current and selected conductor size | Feature / workflow inspection; both result areas empty |
| Southwire Re³ | Residential mode, AC/DC current selector, length units, phase, conductor material, installation choice, and a calculator selector including Minimum Conductor Size; page text says sizing is constrained by voltage drop and NEC ampacity and uses AWG/KCMIL | Feature / interface inspection; required numeric inputs/results not captured |
| Busybusy | Units, voltage, maximum amps, phases, insulation, conductor material, installation, allowable voltage drop and distance; output panel for wire size and voltage at max drop | Feature / interface inspection; no submitted result |
| Paige Connected | Source-voltage choices, phase, amps, one-way distance and allowable voltage drop; copper and aluminium result columns; page description narrows the visible use case toward pump applications | Feature / interface inspection; result columns empty |

### B. Google SERP screenshot observations

The three Google screenshots show the following visible search-result sequences. This is a transcription of the user's screenshots, **not** a claim about permanent or nationwide rank positions:

1. Query: `electrical wire size calculator`
   - A Google AI Overview appears before the organic list.
   - First visible organic entries: Paige Electric, WireSizeCalculator.net, Southwire Re³.
   - Lower visible organic entries include Nassau National Cable and Batteries in a Flash.
2. Query: `wire size calculator`
   - Visible organic sequence: Paige Electric, Southwire Re³, Omni Calculator, Batteries in a Flash, Explorist.life, Nassau National Cable, WireSizeCalculator.net and FarOutRide.
   - A Google AI Overview appears between the first two organic entries and Omni Calculator.
3. Query: `wire size calculator voltage drop`
   - First visible organic entries: Southwire Re³, Encore Wire and Calculator.net.
   - Lower visible entries include Cerrowire, Blue Robotics, Paige Electric, WAC Lighting and Unbound Solar.
   - A Google AI Overview and People Also Ask block are also visible.

**Important capture qualification:** Google is visible in the browser address bar, but the screenshots do not show a confirmed search-country setting, US location setting, date stamp, or a reproducible clean-browser/search-personalization context. The visible order is useful user-supplied live SERP evidence and competitor discovery, but it is **not certified as a US-specific or nationwide Google ranking capture**. Do not translate these visible positions into a universal rank claim.

### C. New intent/product implications

- The broad `wire size calculator` screenshot shows a mixed field: broad wire-size pages, Southwire, an Omni tool and specialist DC/solar resources. Different result types cover different user intents; they are not interchangeable.
- The `electrical wire size calculator` screenshot places Paige, WireSizeCalculator.net and Southwire in the first visible organic entries. Paige's visible description focuses on pump applications; that makes its generic title/search presence different from a broad general-purpose product claim.
- The `wire size calculator voltage drop` screenshot has Southwire, Encore and Calculator.net among the first three visible entries. This reinforces the need to make the search intent and product promise specific and truthful.
- The screenshots support the previously recommended Option A boundary: a transparent voltage-drop tool should distinguish “minimum size by voltage drop” from code-assisted final conductor selection. They do not prove numerical accuracy or competitor output parity.
- Southwire and Encore have visibly distinct workflows: Southwire exposes calculation modes and says its sizing considers voltage drop and NEC ampacity; Encore separates conductor ampacity/breaker selection from a second voltage-drop step. This is a workflow distinction, not proof that either always returns a correct result for every installation.
- WireSizeCalculator.net and Busybusy show multiple installation / insulation inputs; Calculator.net distinguishes NEC data from estimated/custom resistance; Omni exposes conductor temperature. These are useful items for the final feature-gap matrix.

### D. Updated gate status

- **Competitor discovery and interface inspection:** materially strengthened by the seven supplied page screenshots.
- **Live SERP:** screenshots now provide observed result sequences for three exact queries, but US location/region is unconfirmed; the target-US live SERP gate therefore remains **not fully passed**.
- **Live interactive submissions:** still outstanding. None of the supplied competitor screenshots captures a completed custom result. Do not label them as live custom submissions.
- **Source implementation:** unchanged. No calculator code, page copy/metadata, sitemap, main branch or production deployment was changed by this documentation update.
- **Next research step:** obtain a US-located, reproducible SERP capture (with market context noted) and complete same-input live calculator submissions against the most relevant available competitors when a permitted free browser route is available. If a competitor cannot be submitted, record the exact access limitation and keep that cell unverified.

**Status:** screenshot evidence recorded; competitor gate remains **BLOCKED / NOT PASSED**. No coding authorization is implied.


## User decision — competitor benchmark cohort is independent of SERP location (20 November 2026)

The user clarified the business objective: the purpose of the supplied Google screenshots is to identify the established, visible wire-size / voltage-drop calculator products that ZemTools must benchmark and aim to outperform. The user does **not** want uncertainty about the Google search-region setting to block product research.

### Locked interpretation
- Treat the competitor products repeatedly visible in the user's supplied SERP captures and calculator screenshots as the **primary product-benchmark cohort**, irrespective of whether the search session's region was Pakistan or the United States.
- Core cohort: **Southwire Re³, Omni Calculator, WireSizeCalculator.net, Calculator.net, Encore Wire, Paige Connected and Busybusy**. The screenshot set also contains relevant specialist/adjacent references such as Nassau National Cable, Batteries in a Flash, Explorist.life, FarOutRide, Cerrowire, Blue Robotics, WAC Lighting and Unbound Solar.
- Do not ask the user again whether the screenshots were made with US or Pakistan Google location as a prerequisite for competitor benchmarking.
- Country/location qualification applies only to claims about exact Google rank/order/position in a specified market. If the capture location is not independently recorded, describe it as the user's observed Google SERP sequence, not a certified US-wide or nationwide rank.
- Product benchmarking must continue from the existing evidence: inputs, workflows, modes, formulas and assumptions, outputs, edge cases, mobile usability, explanation quality, accessibility, privacy, speed/friction and limitations. A blank/default competitor form is an interface observation, not a live custom submission or numerical accuracy validation.
- The user's aspiration is to build a best-in-class product. Do not promise that building feature parity alone guarantees top rankings; search visibility remains a separate outcome. But do not use that uncertainty to reduce the ambition of the product benchmark.

**This decision supersedes any interpretation that an unconfirmed Google search-region setting blocks competitor discovery or product comparison.**


## Addendum — Competitor calculation-method audit and controlled Fixture A reproduction (20 November 2026)

This section adds method-level evidence from current competitor documentation/pages. It does not claim live form submission. The only numerical values below are independent calculations reproduced from disclosed equations/constants or published values, not outputs captured from competitor result panels.

### 1. Primary cohort — what each product actually calculates

| Competitor | Product model / disclosed method | What it means for a fair benchmark | Evidence status |
|---|---|---|---|
| **Southwire Re³** | Three modes: minimum conductor size, maximum circuit distance, and voltage drop for a selected conductor. Sizing is constrained by both voltage drop and NEC ampacity. Product modes include Residential and Commercial 60/75/90°C; AC/DC, phase, conductor, installation, length units and PF are exposed. AWG/KCMIL only. | Benchmark its minimum-size mode against a requested drop target, and separately benchmark its selected-conductor voltage-drop mode. Compare NEC ampacity only under explicitly matched installation, temperature, jurisdiction/code edition and conductor assumptions. It says to use the total combined load and length and not optimize multiple loads at different points along one circuit. | Current official page/method inspection; no custom result submitted. Sources: https://www.southwire.com/calculator-vdrop and https://www.southwire.com/calculators/re3%E2%84%A2-building-wire-selector-calculator |
| **Omni Calculator** | Derives required cross-sectional area from Ohm's law + Pouillet's law. Supports DC/AC single-phase and AC three-phase; copper/aluminium; one-way distance; user-selected maximum conductor temperature; converts the area to an appropriate larger AWG size. | Strong direct competitor for the Option A physics/resistance model. It is not an NEC ampacity/breaker selector; installation method/CCC/termination derating are not part of the disclosed core calculator flow. Compare using the same material resistivity, temperature coefficient, area basis and conductor round-up rule. | Current article/method inspection; independent formula reproduction only. Source: https://www.omnicalculator.com/physics/wire-size |
| **WireSizeCalculator.net** | The site is a toolkit, not just one monolithic calculator. Its catalogue lists: basic Wire Size (ampacity by amps/insulation/conductor/installation), Advanced Wire Size (adds voltage-drop, temperature and conductor-count corrections), Voltage Drop (checks a selected wire and outputs drop, load voltage and percent), and Circuit Distance (maximum run length). Its published voltage-drop method uses circular-mil K constants: copper 12.9 and aluminium 21.2 at 75°C. | Compare the Advanced Wire Size flow for a closest combined-size comparison, and compare the separate Voltage Drop tool for selected-conductor math. Do not mistake the basic Quick Wire Size calculator for a voltage-drop calculation. Keep its declared 75°C basis matched. | Official site pages/method inspection; formula reproduction only; direct interactive result capture failed in the web reader (502/time-out). Sources: https://wiresizecalculator.net/calculators.htm, https://wiresizecalculator.net/calculators/voltagedrop.htm |
| **Calculator.net** | Three modes: NEC data using resistance and reactance; estimated resistance from wire size; custom resistance/impedance from another standard or manufacturer. Inputs include conductor/material/size, conduit material, power factor, voltage, phase, number of conductors, one-way distance and load current. The user selects a conductor size and computes its drop. | It is a strong selected-conductor voltage-drop/impedance comparator, not a like-for-like automatic minimum-size selector. Compare R/X with a known conductor and identical data source/temperature; keep the three tabs distinct. | Current method/interface inspection; no custom result submitted. Source: https://www.calculator.net/voltage-drop-calculator.html |
| **Encore Wire** | Explicit two-stage workflow: Step 1 determines conductor ampacity size and fuse/breaker based on conductor, current-carrying conductor count, construction, continuous/non-continuous load, ambient and terminal temperature; Step 2 calculates voltage drop for selected voltage/phase/distance/load/conductor size. Its page names 2017 NEC Table 310.15(B)(16) or 2020 NEC Table 310.16 depending selection and lists exclusions (including small-conductor OCPD rules and parallel installations). | A staged code-assisted workflow. For Option A, only Step 2 is comparable; its Step 1 belongs to Option B. Its stated 2017/2020 data basis must not be assumed to equal NEC 2026. | Current official interface and stated basis inspected; no submitted result. Source: https://www.encorewire.com/products/tools-and-resources/calculators/wire-size-and-voltage-drop-calculator.html |
| **Paige Connected** | Publishes circular-mil K-factor equations: copper K=11.2, aluminium K=17.4 at 127°F (53°C); 120/240/480V presets; single/three phase; motor-current instructions include 125% for the largest/single motor load. Product intent is pumps, golf courses, landscape and agriculture. | Good transparent formula comparator with a different declared temperature basis; not a broad configurable NEC ampacity selector. Do not compare directly with 75°C K tables without stating the temperature/resistance difference. | Current official method inspection; independent formula reproduction only. Source: https://paigeconnected.com/calculators/wiresize-calculator |
| **Busybusy** | Inputs include units, voltage, amps, phase, insulation, material, installation, allowable drop and one-way distance. It shows wire size and voltage at maximum drop. Its guidance recommends checking ampacity after voltage-drop calculation and suggests 1.25× nameplate FLA for machinery; its page references NFPA 70 Table 310.15(B)(16–17). It does not publish the actual numeric engine/equation in the retrieved page text. | A broader input-rich UI, but its own note makes clear that the voltage-drop result does not by itself prove ampacity sufficiency. Numerical formula parity remains unverified. | Current official page/method inspection; no custom result or equation reproduction. Source: https://busybusy.com/calculators/construction-calculators/wire-size/ |

### 2. Controlled common fixture A — formula reproductions at a single specified size

**Input fixture:** 120 V, single-phase, 20 A, 100 ft one-way, copper, 3% allowable drop. To avoid mixing auto-sizing logic with voltage-drop math, the first comparison fixes the conductor at **8 AWG (16,510 circular mils; nominal area 8.37 mm²)** and computes the drop using each source's disclosed model.

| Published model / basis | Formula-derived drop on 8 AWG | Drop % | What is and is not established |
|---|---:|---:|---|
| Paige K=11.2, Cu at 127°F (53°C) | 2.714 V | 2.261% | Independent arithmetic from Paige's disclosed K, not a live Paige result |
| WireSizeCalculator.net K=12.9, Cu at 75°C | 3.125 V | 2.604% | Independent arithmetic from its disclosed K, not a live site result |
| Omni: ρ20=1.68×10⁻⁸ Ω·m, α=0.00404/°C, adjusted to 75°C, nominal 8 AWG area 8.37 mm² | 2.991 V | 2.492% | Independent arithmetic from Omni's disclosed resistivity/temperature model and nominal area, not a live Omni result |

For the same 3% threshold, these published models imply:
- Paige: minimum area ≈ 12,444 circular mils; next standard size **8 AWG**.
- WireSizeCalculator.net: minimum area ≈ 14,333 circular mils; next standard size **8 AWG**.
- Omni at 75°C: required area ≈ **6.954 mm²**; the next standard AWG area is **8 AWG / 8.37 mm²**.

**Interpretation:** All three reproduce 8 AWG for this one voltage-drop fixture, but their predicted drop at the chosen 8 AWG conductor differs because the stated resistance basis and conductor temperature differ. This is not evidence that one engine is wrong. A real parity test must match temperature and conductor construction and record the source of resistance data. The published formulas do not replace custom live form submissions.

### 3. Why the remaining primary cohort cannot be scored numerically yet

- Southwire publishes the modes, voltage-drop + NEC ampacity constraints, AWG/KCMIL scope and temperature/installation options, but the accessible page text does not expose all internal R/X/ampacity tables needed to reproduce an exact output independently.
- Calculator.net exposes distinct NEC R/X, estimated-resistance and custom-impedance modes. The selected wire, mode, conduit, PF and conductor-count assumptions must all be fixed before a valid number is reproducible; its visible screenshot did not show a captured result.
- Encore requires Step 1 and Step 2 fixtures to be set independently. The user's screenshot showed empty output fields; no returned size/drop can be claimed.
- Busybusy does not expose the calculation equation in the retrieved page text. Its own guidance says to verify ampacity separately; do not infer its engine from input labels.
- WireSizeCalculator.net's direct pages returned 502/time-out when the web reader tried to open the form. Search-indexed page text supplies methods and input/output fields, but not the result after a custom submission.

### 4. Benchmark decisions for the ZemTools Option A specification

1. Use **AWG/KCMIL as the native discrete conductor ladder** for U.S. mode; do not translate an IEC metric selection to an approximate AWG label.
2. Use a clearly declared resistance model and selectable/visible reference temperature. Where manufacturer/standard-specific impedance is unavailable, label the result as a simplified resistance model.
3. Keep minimum-size calculation and selected-conductor voltage-drop calculation as two explicit user tasks, like the distinction in Southwire and WireSizeCalculator.net; a future maximum-distance mode is a separate feature candidate, not required for the first release.
4. Do not mix ampacity or breaker selection into Option A. Busybusy explicitly says to check ampacity after its drop calculation; Southwire and Encore show how code-assisted conductor selection is a separate calculation scope.
5. Treat Power Factor and AC reactance as a separate precision requirement. Calculator.net's three modes illustrate the distinction between resistance-only, NEC resistance/reactance and custom impedance. A resistance-only AC result must say so.
6. Compare formula outputs only under a shared temperature, conductor material, nominal cross-section/standard gauge, path factor and length convention. Any deviation must be documented before calling it a formula defect.
7. Live same-input competitor submissions remain outstanding and are a separate acceptance item. This addendum does not mark that gate passed.

**Status:** Method audit and Fixture A formula reproductions added. Live custom result capture remains **NOT COMPLETED**. Competitor gate remains **BLOCKED / NOT PASSED**. No ZemTools calculator code, page copy/metadata, sitemap, main branch, merge or production deployment was changed.


### Execution constraint check — direct browser submissions

- Attempted to find a separate locally available browser path for direct form submissions. The active container has neither Playwright nor Puppeteer installed, and DNS resolution for a competitor domain failed (`Could not resolve host`).
- The connected Firecrawl browser-research service's last verified balance was **-11 credits**. No paid credit purchase, alternate paid provider, or additional browser-interaction charge was initiated.
- Therefore the actual competitor Calculate-button submissions remain unavailable in this environment. This is a tooling/access blocker, not a completed test. Do not convert the formula reproductions above into live result claims.
- The seven-site method audit and the common Fixture A arithmetic remain the completed work for this pass. Resume direct submissions only when a permitted browser route with available quota exists.


## Addendum — Audit of the current ZemTools Wire Size Calculator implementation (20 November 2026)

### Scope and source snapshot

This is a read-only review of the current `main` source and its existing browser regression file. The documentation branch's copy of the calculator page has the exact same blob SHA as `main`, confirming that this pass did not change calculator code.

- Current page: `wire-size-calculator/index.html`, blob SHA `ceaf17b7a4898d3a9edde66a8ba2dbb5312ba05e`
- Existing browser test: `tests/wire-size-calculator.browser.mjs`, blob SHA `c953211518a7d7824e70ea3748d95fbac9592314`
- Existing browser test file contains 10 named checks.
- The current page uses inline JavaScript in the same HTML file; there is no separate wire-size engine file in the checked paths.

### What the current implementation already does well

- Provides DC, AC single-phase and balanced AC three-phase modes.
- Accepts current or watts; calculates current from watts using the circuit voltage and, for AC, a power-factor value.
- Accepts one-way length in metres or feet and converts feet to metres.
- Supports copper and aluminium using separate fixed resistivity constants.
- Applies a 2× path factor to DC/single-phase and √3 to balanced three-phase.
- Selects a listed metric cross-section from 1 to 240 mm², then calculates voltage drop, percentage, load-end voltage and estimated resistive cable loss.
- Explicitly warns that the result does not check ampacity, protection, installation corrections, operating temperature, short-circuit withstand, or AC reactance.
- Shows a comparison panel and rejects an oversized requirement rather than claiming the largest listed size passed.

### Priority findings against the proposed U.S.-first Option A

#### P0 — Power factor silently defaults/clamps instead of validating

Current implementation at lines 152 and 159:
- Reads `pf` using `Math.min(1, Math.max(.1, Number(value)||1))`.
- Blank or zero therefore becomes PF = 1.
- Values below 0.1 are silently clamped upward; values above 1 are silently clamped down.
- The watts-to-current formula then uses that substituted value for AC.

**Reproducible example:** 120 V single-phase, 1,200 W:
- PF 0.8 → 12.5 A.
- PF blank or 0 → current implementation silently uses PF 1 and reports 10 A.
- This understates current by 20% relative to the PF 0.8 case.

Recommended acceptance behavior: AC real-power input must either require a valid (0<PF\le1) value, or present an explicit, user-selected PF=1 assumption. Blank/zero/out-of-range values must produce visible validation, never silent substitution. Test PF 0.8, 1.0, blank, zero, negative, >1 and values near input boundaries for both single- and three-phase.

#### P1 — Metric-first sizing is not a native AWG/KCMIL selector

Current code lines 144–146 and 155–171:
- Recommendation ladder is metric-only: 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185 and 240 mm².
- A separate approximate AWG lookup covers 20 AWG through 4/0 only.
- The selected metric area is then mapped to the first AWG area that is equal or larger.
- Nothing in the current selected-size array covers KCMIL sizes above 4/0. Results beyond the metric list display a no-listed-size message; the approximate AWG lookup ends at `4/0+`.

**Concrete Fixture A consequence:** 120 V, single-phase, 20 A, 100 ft one-way, copper, 3% target:
- Fixed 20°C copper model calculates minimum area ≈ **5.839 mm²**.
- Metric ladder selects **6 mm²** and reports ≈ **3.503 V / 2.919%**.
- The label mapper displays **“Approx. 8 AWG”**, because 6 mm² is smaller than nominal 8 AWG (8.37 mm²) but larger than 10 AWG (5.26 mm²).
- The next standard AWG size that meets the minimum is **8 AWG**, but the recommended result itself remains a metric 6 mm² cable rather than an AWG conductor.

That is not a pure AWG selection. For a U.S.-first calculator, make AWG and KCMIL the native selectable/sizing ladder; keep metric sizes as a separate mode/conversion, not as the sizing engine with an approximate U.S. label. Show the exact nominal area for each AWG/KCMIL size.

#### P1 — No conductor-temperature input or temperature correction

Current code line 146 fixes copper and aluminium resistivity constants; no conductor-temperature control appears in the form (lines 56–64). Page copy at lines 116–118 admits fixed resistivity and no operating-temperature correction.

The current fixed constants are approximately 20°C material resistivity baselines. Competitor methods in the audit expose higher conductor-temperature models (e.g. Omni's selected maximum temperature; WireSizeCalculator.net's stated 75°C basis; Paige's 127°F K-factor). Under the same conductor size and current, the calculated drop is therefore not directly comparable until the temperature/resistance basis is matched.

Recommendation: expose a clearly named resistance/conductor temperature assumption, document the material coefficient and reference temperature, and apply a traceable correction. Keep actual cable-construction/manufacturer resistance as a limitation. Do not imply that a generic temperature-corrected physics model replaces manufacturer data.

#### P1 — No “check my selected wire size” mode

The form currently asks for voltage, current/watts, length, material and target, then automatically selects a minimum metric area. It does not ask the user to select an existing AWG/KCMIL conductor and calculate its drop.

This differs from Southwire Re³'s separate selected-wire voltage-drop mode, Calculator.net's selected-size model, and WireSizeCalculator.net's separate Voltage Drop calculator. Add a second Option A task:
- **Find minimum size by voltage-drop target**, and
- **Check a selected conductor's voltage drop**.

The second task should show selected AWG/KCMIL, actual area, voltage drop in volts and percent, estimated load-end voltage, resistance/temperature basis and pass/fail against the chosen target. Maximum circuit distance can remain a later candidate.

#### P1 — “Watts” and “Power + PF” are not distinct calculation paths; DC PF display can be misleading

Current code lines 150–152:
- Both `watts` and `power` load modes enter the same current calculation path.
- In AC, both modes use the PF field; they are not actually separate formulas.
- Selecting `Power + PF` while already in DC can show the PF field because the visibility condition does not hide PF for that combination; the DC current formula ignores PF.
- Changing circuit/load modes in different orders can therefore leave a visible but unused PF control in DC.

Recommendation: consolidate into clearly defined **I know current (A)** and **I know real power (W)** choices. In DC, hide PF unconditionally. In AC real-power mode, show and validate PF. If apparent power (VA) is ever supported, make that a separate clearly labelled mode.

#### P2 — AC voltage drop remains a disclosed resistance-only approximation

Current code line 162 calculates `drop = I × R × L × pathFactor`; it has no conductor reactance term or power-factor-angle term. The page expressly says AC reactance is not modelled.

This is acceptable only as an explicitly limited planning approximation. It is not equivalent to Calculator.net's NEC R/X or custom-impedance mode, or Southwire's more detailed AC capability. Keep the disclosure near the result and in the formula explanation. Do not describe it as full AC impedance voltage drop. An R/X or phase-angle model requires validated conductor/configuration data and its own acceptance fixtures.

### Existing browser-test coverage and missing acceptance tests

The current 10 checks cover: page/canonical loading; default DC result; feet-to-metre equivalence; copper/aluminium size ordering; single-phase preset; three-phase power-loss formula; three-phase watts with PF=1; oversized requirement; zero/negative run length; mobile no-overflow.

The current checks do **not** exercise:
- AC real-power PF=0.8, blank PF, zero PF, negative PF and PF>1 validation.
- The action-order-dependent DC PF visibility case.
- AWG/KCMIL standard-size selection and gauge/area label correctness (including 4/0 → kcmil and above-maximum behavior).
- Temperature correction at 20°C, 53°C/75°C/90°C and selected conductor area.
- Numerical single-phase/three-phase voltage-drop fixtures with known independent expected values.
- Selected-existing-conductor voltage-drop mode (not currently implemented).
- The relationship between a metric result and its corresponding AWG/KCMIL selection.
- The resistance-only AC disclosure and mode-specific input visibility.

### Recommended order before implementation approval

1. Resolve PF validation and remove unused/duplicate input behaviour (safety-critical input correctness).
2. Specify native AWG/KCMIL ladder, nominal-area mapping and high-end KCMIL coverage.
3. Specify the resistance-temperature model and material assumptions.
4. Add the selected-conductor voltage-drop task.
5. Write exact expected-value fixtures and regression tests for DC, single-phase and three-phase; preserve existing tests.
6. Keep AC reactance/R/X out of v1 unless reliable, licensed/traceable conductor data is available and a validated model is separately approved.

**Status:** Current implementation audit complete; specific gaps documented. These are findings/recommendations only, not permission to edit the calculator. No source file, tests, page content/metadata, sitemap, main branch or production deployment has been changed. User approval is still required before implementation.


## Option A v1 engineering baseline — proposed spec recorded (20 November 2026)

A dedicated engineering specification has been created:

- `docs/specs/WIRE_SIZE_CALCULATOR_OPTION_A_ENGINEERING_SPEC_2026-11-20.md`
- Spec version 1.0; proposed baseline for user review; implementation is **not authorized**.
- U.S. AWG/KCMIL is first-class/default; the existing metric mode is retained separately.
- Two user tasks: minimum size by voltage drop and check a selected existing size.
- DC, single-phase and balanced three-phase formulas defined; AC v1 explicitly remains resistance-only and discloses omitted reactance.
- PF behavior, current/watts derivation, model material constants, temperature adjustment, construction/stranding assumption, validation rules and output contract defined.
- AWG/KCMIL candidate ladder and independent expected-value fixtures are specified.
- NEC ampacity, continuous-load, OCPD/breaker, grounding, derating, installation and code-compliance outputs remain outside Option A and belong to future Option B.
- Source/licensing requirements and no-copy restriction for copyrighted NFPA tables are documented.
- Acceptance fixtures A–H and required regression matrix are included.

Primary source references recorded in the spec: NIST Circular 31; ASTM B258-18(2026); ASTM B230/B230M aluminium-conductor reference; Southwire Power Cable Installation Guide; Southwire Re³ scope; NFPA 70 official page.

The spec is a **design baseline only**. No calculator code, tests, page content/metadata, sitemap, main branch or production deployment was changed. The live competitor-submission gate is still outstanding.
