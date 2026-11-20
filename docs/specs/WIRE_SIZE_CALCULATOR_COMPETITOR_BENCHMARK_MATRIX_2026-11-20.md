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
