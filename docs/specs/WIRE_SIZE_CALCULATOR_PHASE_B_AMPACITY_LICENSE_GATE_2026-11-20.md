# Wire Size Calculator — Phase B NEC Ampacity and Code-Sizing Gate

**Date:** 20 November 2026  
**Status:** Research / licensing gate only — no ampacity implementation authorized  
**Related work:** `WIRE_SIZE_CALCULATOR_FULL_FEATURE_PARITY_2026-11-20.md`

## Objective

Evaluate whether ZemTools can add a genuinely code-based ampacity and conductor-selection workflow comparable to the NEC-dependent portion of Southwire Re³. This is distinct from voltage-drop sizing.

The current NFPA page identifies NFPA 70 (NEC) **2026 Edition** as the current edition. Adoption and amendments still need to be resolved for the actual Authority Having Jurisdiction (AHJ). A calculator must never silently assume that the newest published edition is the locally adopted edition.

## Data-use / licensing gate

NFPA's official copyright guidance states that standards content is generally protected and that reproducing language, figures or tables requires express written permission. Before ingesting or embedding any NEC ampacity or adjustment/correction table, obtain and retain written permission or a suitable licence covering:
- digital extraction and storage of the relevant data;
- transformation into calculator data structures;
- display of derived results to website users;
- commercial/web use, hosting and update obligations;
- attribution and required notices;
- permitted editions, territories, user count and retention terms.

Do not copy tables from NFPA LiNK, a PDF or third-party calculator merely because a user can view them. Public availability of a document is not a data-reuse licence.

## Required source package before coding

A user or project owner must provide or approve a licensed/traceable source package containing:
1. The applicable NEC edition and any issued errata/TIAs included in the licensed source.
2. The exact adopted edition and local amendments for each supported jurisdiction/AHJ, or a clearly restricted jurisdiction/edition scope.
3. Ampacity values with source identifiers and provenance for each supported conductor material, size, insulation rating and installation condition.
4. Temperature correction and conductor-count adjustment data, including definitions of the ambient/thermal conditions they apply to.
5. Terminal temperature limits and the rules that cap the usable ampacity.
6. Any separate rules for small conductors, cable assemblies, raceways, free air, direct burial and special circuits that the supported scope claims to cover.
7. Continuous-load, motor/starting, parallel-conductor, OCPD and grounding data only if those functions are specifically included and licensed.
8. Written rights for each source dataset and an update/revision process.

If this source package is incomplete, keep the related controls disabled and do not return a code-based recommendation.

## Required user inputs and jurisdiction model

Do not design the UI as just “Residential / Commercial 60 / 75 / 90°C.” Those labels alone do not establish a valid ampacity result.

At minimum, a future code module must determine and validate:
- country, state/province and supported AHJ/jurisdiction;
- adopted code edition and applicable amendments;
- AC/DC, voltage, phase, number of current-carrying conductors and actual design current;
- conductor material, size, insulation rating and approved termination temperature;
- conductor construction and cable/raceway family where source data makes this relevant;
- installation method and conditions that control base ampacity;
- ambient temperature and current-carrying conductor count where required;
- parallel set count and all conditions for permitted equal sharing;
- continuous-load, motor or other special-load classification only when the relevant licensed rules are included;
- protective-device and grounding checks only when a complete separately licensed/reviewed model is included.

The exact required fields depend on the licensed scope and the applicable code edition; the above is a minimum scoping checklist, not a ready-to-use code checklist.

## Proposed calculation pipeline

1. Resolve the selected jurisdiction and code edition from a maintained adoption dataset.
2. Resolve the exact licensed base-ampacity record for the conductor and applicable condition.
3. Apply only the source-defined correction/adjustment factors that are valid for the selected configuration.
4. Apply terminal/termination constraints and any applicable special limitations.
5. Apply load-specific rules (continuous, motor, parallel, etc.) only when the user has selected that supported case and its rules have been independently reviewed.
6. Evaluate OCPD/grounding/short-circuit constraints only as separate modules with their own complete data and tests.
7. Display the exact source edition, table/row identifier, applicable assumptions, each adjustment factor and the limiting step.
8. If any required condition is unknown or unsupported, refuse to produce a pass/recommendation and state what information is missing.

## Engineering and review gates

Before release:
- A qualified electrical engineer/electrician reviews the code mapping, decision logic and supported jurisdiction list.
- Every calculation fixture is checked against the licensed source and independent manual calculations.
- Boundary tests cover table lookups, temperature/CCC factors, terminal caps, parallel sets, continuous loads, motor cases, OCPD limits, unsupported cable types and missing AHJ data.
- The website describes exactly what is and is not covered; no blanket “NEC compliant” label is allowed unless the entire relevant installation and local adoption requirements are within scope and verified.
- Revisions to the adopted code, errata, TIA or local amendments trigger a controlled data update and regression release.

## What can be done before licensing

- Keep improving the already implemented voltage-drop planning modes.
- Maintain a transparent **manual reference** area where a qualified user can enter a verified manufacturer ampacity from their own datasheet, but do not call that an NEC ampacity calculation or use it to select a supposedly safe cable.
- Add links and educational guidance that direct users to the applicable authority/manufacturer documentation.
- Continue normalized comparisons against competitors without claiming their NEC output is reproduced.

## Release decision

**Phase B coding is blocked** until the data-use licence/permission, edition/AHJ scope and qualified engineering review are supplied and approved. This gate does not affect the current voltage-drop-only module, which remains separately labelled and tested.
