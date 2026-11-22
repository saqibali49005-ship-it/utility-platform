# Wire Size Calculator — 20-case competitor benchmark matrix

**Date:** 20 November 2026  
**PR:** [#122](https://github.com/saqibali49005-ship-it/utility-platform/pull/122)  
**Branch:** `feature/wire-size-calculator-option-a-2026-11-20`  
**Benchmark scope:** selected-conductor voltage drop and conductor I²R loss, plus one published minimum-size example. This is not an ampacity or code-compliance benchmark.

## Method and source correction

The matrix has 7 Paige equation fixtures, 7 fixtures based on the official Omni Calculator article and 6 Southwire Power Cable Manual equation fixtures. The Omni source was rechecked against the official publisher's domain (`omnicalculator.com`) and the test/data basis was corrected to use its actual published wire-size article. The separate `omnikalc.com` site is not used as an Omni Calculator source.

Each fixed-conductor browser fixture independently recomputes ZemTools' displayed voltage drop, percentage drop and conductor I²R loss from the disclosed resistance model. The comparator values have different evidentiary status:

- **Paige:** published K constants at 127°F / 53°C (K=11.2 copper and K=17.4 aluminium), with single-phase factor 2 and three-phase factor (2 × 0.866). These are equation-derived references, not a claim that the live Paige UI returns these exact drops.
- **Omni Calculator:** its official wire-size article publishes a copper example using (ho_{20}=1.68×10^{-8} Omega·m), equivalent to 0.0168 (Omega·mm²/m), and (alpha=0.00404/°C). Its formula uses 2 for DC/single-phase and (sqrt3) for balanced three-phase. The article does not publish a numerical aluminium resistivity coefficient, so all seven Omni formula fixtures use copper. One fixture reproduces Omni's worked sizing example (120 V, 25 A, 100 m, 50°C, 3% → 3 AWG).
- **Southwire:** the Power Cable Manual's approximate voltage-drop equations are checked with X=0 and the same generic conductor R model as the ZemTools case. This validates equation structure and path factors; it is not an independent product-resistance comparison or an exact Re³ output claim.

All rows use one parallel set, solid/reference conductor factor 1.00 and no advanced reactance. AC power factor is 1 except where a Southwire fixture names a lower PF. Length is one-way and converted to metres internally.

## Controlled fixtures and comparison outputs

Delta is `(ZemTools model − published equation reference) / published equation reference × 100`. A positive value means the ZemTools model calculates more drop than the published comparator equation under the stated normalization.

| ID | Comparator basis | Circuit / material | Inputs: V, A, length | Temp | Selected size | ZemTools drop | Published-equation drop | Delta |
|---|---|---|---|---:|---|---:|---:|---:|
| PA-01 | Paige K equation | 1φ Cu | 120 V, 20 A, 100 ft | 53°C | 8 AWG | 2.839 V | 2.714 V | +4.61% |
| PA-02 | Paige K equation | 1φ Cu | 240 V, 40 A, 200 ft | 53°C | 6 AWG | 7.141 V | 6.826 V | +4.61% |
| PA-03 | Paige K equation | 3φ Cu | 400 V, 25 A, 40 m | 53°C | 12 AWG | 10.196 V | 9.746 V | +4.61% |
| PA-04 | Paige K equation | 3φ Cu | 480 V, 50 A, 100 m | 53°C | 4 AWG | 7.975 V | 7.624 V | +4.61% |
| PA-05 | Paige K equation | 1φ Al | 120 V, 20 A, 100 ft | 53°C | 6 AWG | 2.926 V | 2.651 V | +10.34% |
| PA-06 | Paige K equation | 1φ Al | 240 V, 35 A, 150 ft | 53°C | 4 AWG | 4.830 V | 4.377 V | +10.34% |
| PA-07 | Paige K equation | 3φ Al | 480 V, 25 A, 80 m | 53°C | 2 AWG | 3.288 V | 2.979 V | +10.35% |
| OM-08 | Omni official copper ρ model | DC Cu | 48 V, 50 A, 20 m | 75°C | 16 mm² | 2.621 V | 2.567 V | +2.12% |
| OM-09 | Omni official copper ρ model | 1φ Cu | 120 V, 16 A, 100 ft | 75°C | 8 AWG | 2.445 V | 2.394 V | +2.12% |
| OM-10 | Omni official copper ρ model | 3φ Cu | 400 V, 30 A, 100 m | 75°C | 25 mm² | 4.358 V | 4.268 V | +2.12% |
| OM-11 | Omni official copper ρ model | 1φ Cu | 230 V, 10 A, 50 m | 50°C | 4 mm² | 4.818 V | 4.709 V | +2.32% |
| OM-12 | Omni official copper ρ model | 3φ Cu | 480 V, 20 A, 100 m | 75°C | 25 mm² | 2.905 V | 2.845 V | +2.12% |
| OM-13 | Omni official copper ρ model | 1φ Cu | 240 V, 20 A, 80 m | 50°C | 16 mm² | 3.855 V | 3.767 V | +2.32% |
| OM-14 | Omni published worked sizing example, fixed-size 3 AWG check | 1φ Cu | 120 V, 25 A, 100 m, 3% target | 50°C | **3 AWG** | 3.613 V | 3.531 V | +2.32% |
| SW-15 | Southwire manual, X=0 | DC Cu | 12 V, 15 A, 20 ft | 75°C | 6 AWG | 0.288 V | — | — |
| SW-16 | Southwire manual, X=0 | DC Cu | 24 V, 80 A, 10 m | 75°C | 16 mm² | 2.097 V | — | — |
| SW-17 | Southwire manual, X=0 | 1φ Cu, PF 1.00 | 120 V, 20 A, 100 ft | 75°C | 8 AWG | 3.056 V | — | — |
| SW-18 | Southwire manual, X=0 | 1φ Al, PF 0.80 | 240 V, 40 A, 60 m | 75°C | 25 mm² | 5.286 V | — | — |
| SW-19 | Southwire manual, X=0 | 3φ Cu, PF 0.90 | 400 V, 25 A, 40 m | 75°C | 12 AWG | 9.878 V | — | — |
| SW-20 | Southwire manual, X=0 | 3φ Al, PF 0.85 | 480 V, 100 A, 150 m | 75°C | 95 mm² | 8.000 V | — | — |

The Omni example uses the official article's published copper resistivity and temperature coefficient. At 50°C, its equation requires approximately 26.16 mm² for 120 V / 25 A / 100 m / 3%, so the published result is 3 AWG (approximately 26.67 mm²). Under ZemTools' current NIST/IACS reference constants, the same target requires approximately 26.77 mm²; 3 AWG narrowly fails and the minimum-size mode selects 2 AWG. The fixed-size OM-14 fixture checks both models' 3 AWG voltage-drop values, and a separate browser assertion preserves this one-size selection difference instead of pretending the tools return the same result.

## Interpretation and gap register

1. Paige's published K equation references show a repeatable +4.61% copper and approximately +10.34% aluminium difference from the ZemTools 53°C material model. This is a systematic material-resistance constant difference, not a demonstrated arithmetic error in the calculator. Paige's previously observed live aluminium gauge and its published K equation do not reconcile; keep that separate UI observation open.
2. Against Omni Calculator's actual published copper data, the ZemTools model calculates about +2.12% more drop at 75°C, +2.32% at 50°C and +2.63% at 20°C for the normalized fixed-size cases. This delta comes from the different copper reference resistivity/temperature coefficient published by Omni (0.0168 and 0.00404) versus the ZemTools NIST/IACS-based reference (0.017241 and 0.00393). The Omni article does not publish a numerical aluminium resistivity, so no aluminium formula parity claim is made. Its worked example is intentionally used as an explicit sizing comparison: Omni reports 3 AWG, while the current ZemTools reference model selects 2 AWG at this borderline case.
3. The Southwire fixtures exercise DC, single-phase and balanced three-phase path factors, PF weighting and I²R conductor-loss output against the manual's approximate equations. With X=0 and identical generic R, these are formula-structure checks, not a claim of exact Southwire Re³ UI parity. Re³ additionally constrains sizing with ampacity and installation options, which are intentionally outside the licensed-data phase.

- **Can fix with published, verified sources:** decide whether ZemTools should retain its NIST/IACS reference or add an explicitly labelled Omni-style copper reference preset; test both against the 50°C worked example and additional independently sourced values.
- **Requires product data:** actual cable AC resistance, reactance, strand geometry/GMR, conductor alloy/temper and installation-specific impedance. Generic copper/EC1350 resistivity cannot reproduce every cable-maker result.
- **Requires licensed standards and qualified review:** NEC/AHJ ampacity tables, installation and ambient/grouping derates, motor/continuous-load sizing, overcurrent protection and grounding. These remain excluded.

## References

- Paige Electric, *Wire Size Calculator — Instructions & Equations*: https://paigeconnected.com/calculators/wiresize-calculator
- Omni Calculator, *Wire Size Calculator*: https://www.omnicalculator.com/physics/wire-size
- Southwire, *Power Cable Manual*, 4th edition, Chapter 6, equations 6-19 through 6-30: https://www.southwire.com/medias/Power-Cable-Installation-Guide-Southwire.pdf
- Southwire, *Re³ Voltage Drop Calculator*: https://www.southwire.com/calculator-vdrop

## Validation status

The 20 fixtures are in the PR browser regression suite. Their CI result remains pending until the Foundation Check for the latest benchmark commit completes. The preceding Foundation Check #1438 passed the pre-matrix Wire Size suite only and does not validate the new fixtures. No calculation constants have changed in this benchmark pass.


## Implemented reference-profile comparison — 20 November 2026

The page now includes three voltage-drop reference profiles alongside its default model: Paige published K factors, Omni's published copper resistivity/temperature coefficients, and manual cable-maker R/X input. This makes the published models reproducible as independent options without changing the ZemTools default constants.

- Paige profile: copper K=11.2 and aluminium K=17.4 fixed at 127°F (53°C); no extra PF or reactance term is applied beyond Paige's published equations.
- Omni profile: copper ρ20=0.0168 Ω·mm²/m and α=0.00404/°C; includes the published 120 V / 25 A / 100 m / 50°C / 3% worked example returning 3 AWG. Aluminium is unavailable in this profile because no numerical aluminium properties are published in the cited article.
- Southwire-style manufacturer impedance: users may enter cable-specific R and X in Ω/1000 ft and calculate an existing cable's voltage drop or maximum distance with the R cosφ + X sinφ form. It does not auto-size from a single impedance pair and does not import Re³ cable data, installation tables or NEC ampacity.
- The default IACS/EC 1350 model remains available unchanged. The published reference-profile tests are new regression checks; the latest CI status must be read from the Foundation Check for the current PR head.


## Manufacturer R/X table workflow extension — 20 November 2026

The manual impedance reference now accepts a per-conductor-size user table in addition to the original single selected-wire R/X pair. Each row supplies an exact AWG/KCMIL or metric nominal size plus per-conductor R and X (Ω/1000 ft). Browser regressions cover the smallest passing size among the supplied entries, fixed-size drop using the corresponding row, maximum-distance inverse closure, and invalid table rejection.

This is a **workflow** parity improvement, not product-data parity: ZemTools does not ship Southwire/Re³ cable records, verify the user's entries, infer omitted conductor sizes or apply NEC ampacity/installation constraints. The UI labels the result as the smallest passing size in the supplied table, not the global minimum across the complete conductor standard. The R/X values must match the actual cable configuration and operating conditions.


## Broader market feature scan — 21 November 2026

**Important scope note:** this is a relevance-selected set of ten search-discovered calculators/pages, not a verified statement of Google's fixed top-ten ranking for every country, device or query. The search positions are volatile. Recheck the target country, query and device at the start of each future benchmark.

| Competitor / page | Publicly described strengths | Benchmark implication for ZemTools |
|---|---|---|
| **Southwire Re³** — https://www.southwire.com/calculator-vdrop | Minimum size, maximum circuit distance and selected-conductor voltage drop; AWG/KCMIL; AC phase/conductor/installation choices; parallel sets; residential and commercial 60/75/90°C modes; voltage-drop selection constrained by NEC ampacity. | Strong industrial/code-workflow benchmark. Largest functional gap is a genuine licensed ampacity/installation data engine, not another voltage-drop formula. |
| **DIYdigits** — https://diydigits.com/wire-size-calculator | Combines ampacity and voltage-drop limits; continuous-load 125% sizing; 60°C ampacity table and small-conductor limits; 75°C THHN guidance; quick breaker presets, examples and detailed FAQs. | Demonstrates that results should explain which independent constraint governs. Current ZemTools intentionally does not infer code ampacity or automatically upsize from a manually supplied value. |
| **PuidaTools** — https://tools.puida.com/industrial/manufacturing/wire-sizing-calculator/ | DC/1φ/3φ, copper/aluminium, AWG and IEC mm², 12/24/48 V DC presets, 60/75/90°C ampacity, temperature correction, conductor bundling, 125% continuous-load factor, conduit fill, browser-only/offline positioning. | Broadest all-in-one feature set in this sample. Potential product gaps include separate conduit-fill workflow integration and a standards-based installation/derating module; both need correct scope and data provenance. |
| **Specled** — https://specled.com/en/knowledge/electrical-and-solar/wire-size-voltage-drop-calculator/ | Describes simultaneous sizing against DIN VDE 0298-4 current-carrying capacity and HD 60364-5-52 Annex G voltage drop; mm²/AWG/SWG; correction factors; AC/DC/3φ; ampacity, heat and conductor-temperature outputs. | Strong international standards benchmark. Do not label a generic metric calculation as IEC/DIN compliant without verified standard datasets and edition/jurisdiction scope. |
| **ElectroCalculators** — https://www.electrocalculators.com/wire-gauge | AWG diameter, area, resistance and current rating; distinct free-air and in-conduit ampacity; copper/aluminium, optional load current/run and conductor temperature; reviewer attribution. | Useful reference-tool benchmark for a clear conductor-properties panel and explicit separation of thermal installation cases. |
| **WireGauge.app** — https://wiregauge.app/voltage-drop-calculator | Existing-wire voltage drop, voltage at load and longest run; DC/single-phase and three-phase; feet/metres; copper/aluminium; publishes a dated source-check statement for resistance/ampacity references. | Useful benchmark for selected-conductor and maximum-distance tasks plus visible source dates/provenance. |
| **Neutron STEM Lab** — https://neutronstemlab.com/calculators/electrical/wire-size-calculator/ | Voltage-drop and current-density limits together; copper/aluminium, temperature, parallel conductors, PF and user-entered reactance; describes the current-density check as preliminary rather than code ampacity. | A transparent, optional current-density screening mode is a research candidate. It must remain distinct from code ampacity and must not be presented as a universal safe-current threshold. |
| **NathanTools** — https://nathantools.com/calculators/voltage-drop-calculator | Selected conductor and system; DC/single/three-phase; voltage, current and one-way run; drop, load voltage, resistance and conductor power loss; minimum size to a stated drop target. | Useful for a compact result panel and straightforward one-way-length workflow. |
| **Galco engineering calculator** — https://cms.galco.com/engineering-calculators/voltage-drop-calculator | Publishes DC-resistance method equations, 2× and √3 path factors, percent-drop calculation and maximum-distance relationship using NEC Chapter 9 Table 8 resistance. | Useful formula-transparency benchmark; compare resistance-table basis and units, not only the final gauge. |
| **ElectricalToolbox** — https://electricaltoolbox.com/voltage-drop-calculator/ | Explains K-factor and NEC table-based resistance methods, three-phase √3, worked examples, and why larger conductors may need AC Table 9 resistance rather than the small-wire K approximation. | Highlights the need to explain where a simplified DC-resistance model is no longer adequate for larger AC conductors. |
| **Nails & Numbers** — https://nailsandnumbers.com/electrical/voltage-drop-calculator/ | Shows a traceable derivation of K from a public-domain NBS source, one-way length, conductor-area table and worked result breakdown; explicitly says it does not calculate ampacity. | Excellent benchmark for reproducible numerical explanations and source derivation without pretending a voltage-drop-only result is a safe cable specification. |

### What the sample means for the present product

The Wire Size page already covers more voltage-drop workflow depth than a basic one-task calculator: minimum candidate, existing conductor check, maximum run, DC/single/three-phase, current or real-power input, AWG/KCMIL and separate metric series, copper/EC1350 references, temperature/construction assumptions, parallel sets, optional geometry reactance, manual manufacturer R/X data, source-labelled published calculation profiles, copy/print result and a user-supplied final-ampacity comparison.

The principal competitive gaps are therefore not “add another voltage-drop formula”:

1. **Integrated ampacity and installation sizing:** Southwire, DIYdigits, Puida and Specled describe automatic ampacity/derating/continuous-load functionality. ZemTools currently does not calculate those values. A genuine equivalent needs a licensed, traceable standards dataset, supported jurisdiction/edition resolution and qualified electrical review. Until then, retain the explicit manual comparison only and do not claim NEC/IEC/DIN/BS compliance.
2. **Product-specific conductor library:** exact cable construction resistance/reactance, temperature rating and manufacturer product selection cannot be reconstructed from generic resistivity constants or a screenshot. Manual R/X table import is an expert-supplied-data pathway, not a proprietary library.
3. **More explicit model and data provenance:** publish resistance basis, reference temperature, conductor construction, source revision, excluded cases and worked calculation steps close to results. Retain separate published-reference presets where they are independently sourced and labelled.
4. **AC model boundaries:** keep resistance-only vs approximate geometry-reactance modes explicit; for larger AC feeder use cases, investigate sourced effective-resistance/reactance data rather than extending a simplified approximation beyond its evidence.
5. **International standardization:** metric output alone is not standards compliance. IEC/BS/DIN editions, national adoption and installation conditions require a separately verified data model.
6. **Optional current-density screening:** evaluate only as a user-configured preliminary screen with an explicit warning; it cannot replace ampacity, cable temperature or installation checks.
7. **Usability and trust:** compare result explanations, accessible input labels, task switching, error states, printable summary, mobile overflow and source notes—not merely how many input boxes each page has.

### Delivery priorities

- **P0 — preserve correctness:** retain independently derived benchmark fixtures, validation/error cases, responsive functional tests and explicit safety boundary. Never weaken an assertion to make a workflow green.
- **P1 — complete voltage-drop product polish:** audit all task transitions and mode-specific results; make assumptions/source provenance consistent in page, copied summary and print view; check all common presets and units; ensure internal links point to genuinely useful related tools.
- **P1 — model parity decisions:** keep the Paige and Omni reference profiles visibly distinct from the default ZemTools IACS model; preserve the known Omni borderline 3 AWG vs 2 AWG selection difference rather than hiding it.
- **P2 — licensed engineering module only:** scope NEC/IEC/BS/DIN ampacity, derating, terminal constraints, OCPD and grounding only when the data licence, edition/AHJ scope and professional review requirements have been met.
- **P2 — manufacturer-data phase:** consider exact product selector and catalogue integration only with authorized manufacturer data and maintainable update provenance.
- **Not a delivery gate:** third-party paid/credit-metered Lighthouse/reporting services or external daily quotas. Functional, mathematical, structural, accessibility and responsive QA must remain independently runnable; performance observations may be kept separately as non-blocking diagnostics.

## References used for this scan

- Southwire official calculator description: https://www.southwire.com/calculator-vdrop
- DIYdigits calculator and methodology: https://diydigits.com/wire-size-calculator
- PuidaTools calculator description: https://tools.puida.com/industrial/manufacturing/wire-sizing-calculator/
- Specled calculator: https://specled.com/en/knowledge/electrical-and-solar/wire-size-voltage-drop-calculator/
- ElectroCalculators AWG reference: https://www.electrocalculators.com/wire-gauge
- WireGauge.app voltage-drop calculator: https://wiregauge.app/voltage-drop-calculator
- Neutron STEM Lab calculator: https://neutronstemlab.com/calculators/electrical/wire-size-calculator/
- NathanTools voltage-drop calculator: https://nathantools.com/calculators/voltage-drop-calculator
- Galco engineering voltage-drop calculator: https://cms.galco.com/engineering-calculators/voltage-drop-calculator
- ElectricalToolbox voltage-drop calculator: https://electricaltoolbox.com/voltage-drop-calculator/
- Nails & Numbers voltage-drop calculator: https://nailsandnumbers.com/electrical/voltage-drop-calculator/

**Research limitation:** competitor fields above are based on publicly indexed page descriptions and the page content retrievable during this scan. Not every interactive calculator could be fully exercised in a live browser in this pass; no claim of a universal SERP rank or full UI parity is made.


## Live competitor feature re-check — 21 November 2026

**Scope and caution:** this is a feature/content inspection of current public pages returned by query research, not a verified fixed Google Top 10 ranking for every country, device or exact query. No competitor traffic, backlink or ranking estimate is inferred.

| Product | Current publicly described capability checked | ZemTools comparison / decision |
|---|---|---|
| **Southwire Re³ Voltage Drop Calculator** — https://www.southwire.com/calculator-vdrop | Three tasks (minimum size, maximum circuit distance, selected-conductor voltage drop); AWG/KCMIL; circuit phase and conductor; residential and commercial 60/75/90°C modes; installation choices and parallel sets; sizing constrained by voltage drop and NEC ampacity. | Core voltage-drop tasks and parallel support already exist. Integrated NEC ampacity and installation rules remain the largest gap and are blocked by the licence/AHJ/engineering gate below. |
| **AmpSizer Voltage Drop / Wire Size** — https://ampsizer.com/ and https://ampsizer.app/tools/wire-size/ | Shows ampacity and voltage-drop constraints separately and selects against both; describes NEC 2023 table data, terminal/insulation temperature, ambient and bundling correction, continuous-load treatment, breaker/ground/conduit outputs in its wire-size product. | Do not imitate code tables or issue breaker/ground outputs without licensed source data and qualified review. Keep ZemTools' voltage-drop estimate separate; the user-supplied final-ampacity comparison is not a substitute for an independently verified code engine. |
| **VoltDrop** — https://voltdrop.app/wire-size-calculator/ | DC, single-phase and three-phase; copper/aluminium; one-way distance; 3%/5%/custom targets; insulation and termination ratings; ambient temperature; current-carrying conductor count; continuous-load input; U.S./Canada country choice. | ZemTools already supports the circuit/material/one-way-length workflows and editable target. The 12V/24V quick presets and 3%/5% target shortcuts close small usability friction; country selection alone would not establish local code compliance. |
| **WireGauge.app** — https://wiregauge.app/voltage-drop-calculator | Existing-conductor drop, load voltage, longest run, DC/single/three-phase, feet/metres, copper/aluminium, and dated statements about source checks for resistance/ampacity references. | ZemTools already offers these three calculation tasks and both unit families; current page now explains why reference values can differ. The published source-check date and cited code drafts are the competitor's claims, not independent proof of code adoption. |
| **Southwire calculators directory** — https://www.southwire.com/calculators | The wider product ecosystem also lists cable-pulling and conduit-fill calculators alongside Re³. | Keep the dedicated Related Tools link to the existing Conduit Fill Calculator because it is a genuine next step. Cable pulling is a separate engineering task and should not be added to this page merely for breadth. |

### Safe gaps closed in the present PR update

- Added direct 12V battery/vehicle and 24V DC quick presets alongside the existing 48V inverter, PV, home and three-phase presets.
- Added one-click 3% and 5% editable voltage-drop target shortcuts. The page explicitly says these are planning inputs, not universal code requirements.
- Added a methodology section explaining why two wire calculators can differ: conductor reference constants, temperature/construction, one-way vs return path, AC PF/reactance and the distinction between voltage-drop-only sizing and ampacity/installation selection.
- Published an independently regression-tested example where the Omni-published copper profile selects 3 AWG while the default ZemTools IACS profile selects 2 AWG under the same borderline inputs. The page explains the model-constant difference rather than pretending universal numerical parity.

### Gaps deliberately not claimed as closed

1. **Integrated code-based ampacity / installation selection:** needs the licence, edition and jurisdiction/AHJ scope, complete source tables, traceable correction/adjustment data and qualified engineering review listed in WIRE_SIZE_CALCULATOR_PHASE_B_AMPACITY_LICENSE_GATE_2026-11-20.md.
2. **Bundled cable-maker product library:** needs actual product-specific resistance/reactance, construction, temperature basis, product identifiers and data-use permission. User-entered R/X is a supported workflow, not a bundled library.
3. **Breaker, grounding, motor, continuous-load and conductor-installation outputs:** these depend on additional licensed rules and must remain outside the current voltage-drop estimate.
4. **Fixed SERP position:** this scan does not prove a stable top-ten placement or a guaranteed ranking opportunity.

No new formula, ampacity table, code-selection rule or installation selector was introduced in this update.
