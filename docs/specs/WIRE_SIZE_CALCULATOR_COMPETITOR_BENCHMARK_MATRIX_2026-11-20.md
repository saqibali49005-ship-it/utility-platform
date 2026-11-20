# Wire Size Calculator — 20-case competitor benchmark matrix

**Date:** 20 November 2026  
**PR:** [#122](https://github.com/saqibali49005-ship-it/utility-platform/pull/122)  
**Branch:** `feature/wire-size-calculator-option-a-2026-11-20`  
**Benchmark scope:** selected-conductor voltage drop and conductor I²R loss only. This is not an ampacity or code-compliance benchmark.

## Method

Twenty fixed-input browser fixtures cover seven Paige equation cases, seven Omni published-formula cases and six Southwire Power Cable Manual equation cases. Each fixture selects a known AWG or metric conductor and independently recomputes ZemTools' displayed voltage drop, percentage drop and conductor I²R loss from the disclosed model constants.

The comparator values have different evidentiary status:

- **Paige:** published K constants at 127°F / 53°C (K=11.2 copper, K=17.4 aluminium), applied to the nominal selected conductor area. These are equation-derived references, not a claim that the live Paige UI returns these exact drops.
- **Omni:** published resistivity constants (0.0214 Ω·mm²/m copper and 0.0352 Ω·mm²/m aluminium) applied to the same conductor area and circuit inputs. These are formula-derived references, not a claim of exact live-UI parity.
- **Southwire:** the Power Cable Manual's approximate voltage-drop equations are checked with X=0 and the same generic conductor R model as the ZemTools case. This validates equation structure and path factors; it is not an independent product-resistance comparison or a claim of matching Re³ output.

All rows use one parallel set, solid/reference conductor factor 1.00 and no advanced reactance. AC power factor is set to 1 except where a Southwire equation case explicitly names a lower PF. One-way length is converted to metres internally; Paige comparisons convert back to feet for the published K equation.

## Controlled fixtures and comparison outputs

Delta is `(ZemTools model − published equation reference) / published equation reference × 100`. A negative value means the current ZemTools model calculates less drop than that published comparator equation under the stated normalization.

| ID | Comparator basis | Circuit / material | Inputs: V, A, length | Temp | Selected size | ZemTools drop | Published-equation drop | Delta |
|---|---|---|---|---:|---|---:|---:|---:|
| PA-01 | Paige K equation | 1φ Cu | 120 V, 20 A, 100 ft | 53°C | 8 AWG | 2.839 V | 2.714 V | +4.60% |
| PA-02 | Paige K equation | 1φ Cu | 240 V, 40 A, 200 ft | 53°C | 6 AWG | 7.141 V | 6.826 V | +4.60% |
| PA-03 | Paige K equation | 3φ Cu | 400 V, 25 A, 40 m | 53°C | 12 AWG | 10.196 V | 9.746 V | +4.60% |
| PA-04 | Paige K equation | 3φ Cu | 480 V, 50 A, 100 m | 53°C | 4 AWG | 7.975 V | 7.624 V | +4.60% |
| PA-05 | Paige K equation | 1φ Al | 120 V, 20 A, 100 ft | 53°C | 6 AWG | 2.926 V | 2.651 V | +10.30% |
| PA-06 | Paige K equation | 1φ Al | 240 V, 35 A, 150 ft | 53°C | 4 AWG | 4.830 V | 4.377 V | +10.30% |
| PA-07 | Paige K equation | 3φ Al | 480 V, 25 A, 80 m | 53°C | 2 AWG | 3.288 V | 2.979 V | +10.30% |
| OM-08 | Omni published ρ | DC Cu | 48 V, 50 A, 20 m | 75°C | 16 mm² | 2.621 V | 2.675 V | −2.00% |
| OM-09 | Omni published ρ | 1φ Cu | 120 V, 16 A, 100 ft | 75°C | 8 AWG | 2.445 V | 2.495 V | −2.00% |
| OM-10 | Omni published ρ | 3φ Cu | 400 V, 30 A, 100 m | 75°C | 25 mm² | 4.358 V | 4.448 V | −2.00% |
| OM-11 | Omni published ρ | 1φ Al | 230 V, 25 A, 100 m | 75°C | 25 mm² | 6.883 V | 7.040 V | −2.20% |
| OM-12 | Omni published ρ | 3φ Al | 480 V, 20 A, 100 m | 75°C | 25 mm² | 4.769 V | 4.877 V | −2.20% |
| OM-13 | Omni published ρ | 1φ Cu | 230 V, 10 A, 50 m | 75°C | 4 mm² | 5.242 V | 5.350 V | −2.00% |
| OM-14 | Omni published ρ | DC Al | 48 V, 100 A, 10 m | 75°C | 35 mm² | 1.967 V | 2.011 V | −2.20% |
| SW-15 | Southwire manual, X=0 | DC Cu | 12 V, 15 A, 20 ft | 75°C | 6 AWG | 0.288 V | — | — |
| SW-16 | Southwire manual, X=0 | DC Cu | 24 V, 80 A, 10 m | 75°C | 16 mm² | 2.097 V | — | — |
| SW-17 | Southwire manual, X=0 | 1φ Cu, PF 1.00 | 120 V, 20 A, 100 ft | 75°C | 8 AWG | 3.056 V | — | — |
| SW-18 | Southwire manual, X=0 | 1φ Al, PF 0.80 | 240 V, 40 A, 60 m | 75°C | 25 mm² | 5.286 V | — | — |
| SW-19 | Southwire manual, X=0 | 3φ Cu, PF 0.90 | 400 V, 25 A, 40 m | 75°C | 12 AWG | 9.878 V | — | — |
| SW-20 | Southwire manual, X=0 | 3φ Al, PF 0.85 | 480 V, 100 A, 150 m | 75°C | 95 mm² | 8.000 V | — | — |

**Interpretation of the 20 fixtures**

1. Paige's equation references show a repeatable +4.60% copper and +10.30% aluminium difference from the ZemTools material-resistivity model for the selected nominal sizes. This is an input-data/model-constant difference, not an arithmetic drift inside the page. Paige's observed live aluminium gauge and its published K equation have also previously disagreed; that discrepancy remains open.
2. Omni's published resistivity equation yields approximately 2.0% lower copper and 2.2% lower aluminium voltage drop than the current ZemTools reference model at the 75°C fixture point. Do not tune the model blindly: verify the intended conductor grade, temperature basis and the source's gauge-rounding policy before deciding whether constants should change.
3. The Southwire fixtures exercise DC, single-phase and balanced three-phase path factors, PF weighting and I²R conductor-loss output against the manual's approximate (I(Rcos	heta+Xsin	heta)ell) relationship. With X=0 and identical R, they are formula-structure checks, not a claim of exact Southwire Re³ parity. Re³ also constrains sizing by NEC ampacity and installation options, deliberately outside this licensed-data phase.

## Resulting gap register

- **Can fix with published, verified sources:** resolve the Paige/Omni temperature-resistance differences; document which model is being presented for each selectable reference; expand independent edge-case testing if a sourced material basis is chosen.
- **Requires product data:** actual AC resistance, reactance, strand geometry/GMR, conductor alloy/temper and installation-specific impedance. Generic copper/EC1350 resistivity cannot reproduce every cable-maker result.
- **Requires licensed standards and qualified review:** NEC/AHJ ampacity tables, installation and ambient/grouping derates, motor/continuous-load sizing, overcurrent protection and grounding. These remain explicitly excluded.

## References

- Paige Electric, *Wire Size Calculator — Instructions & Equations*: https://paigeconnected.com/calculators/wiresize-calculator
- Omni, *Wire size calculator: AWG gauge and voltage drop* (updated 3 November 2026): https://omnikalc.com/en/science/wire-size-calculator
- Southwire, *Power Cable Manual*, 4th edition, Chapter 6, equations 6-19 through 6-30: https://www.southwire.com/medias/Power-Cable-Installation-Guide-Southwire.pdf
- Southwire, *Re³ Voltage Drop Calculator*: https://www.southwire.com/calculator-vdrop

## Validation status

This matrix and its twenty browser fixtures have been added to PR #122. Their CI result is **pending** until a Foundation Check triggered by the benchmark commit completes. The earlier Foundation Check #1438 passed on the prior commit and does not validate these new fixtures. No calculation constants were changed in this pass, because the observed differences are explainable by published input/model assumptions rather than a demonstrated implementation defect.
