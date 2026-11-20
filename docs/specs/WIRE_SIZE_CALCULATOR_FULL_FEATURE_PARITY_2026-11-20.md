# ZemTools Wire Size Calculator — Full Competitor Feature Coverage Plan

**Date:** 20 November 2026  
**Target references:** Southwire Re³, Paige Electric, Omni Calculator  
**Implementation branch:** `feature/wire-size-calculator-option-a-2026-11-20`  
**Status:** Implementation scope for isolated preview; code/NEC compliance is explicitly excluded.

## Product objective

Bring ZemTools to functional feature coverage of the public workflows found across the three benchmark calculators, while keeping calculations transparent, independently implemented, and safe to use as a planning tool.

This does **not** claim formula parity for every cable product or an exact copy of competitor internals. Competitor UI and outputs are benchmark references only; no competitor code, tables, trademarks or proprietary datasets are copied.

## Competitor feature baseline observed

### Southwire Re³ Voltage Drop Calculator
- Minimum conductor size.
- Maximum circuit distance.
- Voltage drop for a selected conductor and run.
- AC/DC, power factor, length units, phase, copper/aluminium and cable/conduit installation choices.
- Parallel conductor sets.
- Residential mode and commercial 60°C / 75°C / 90°C modes.
- Result selection constrained by voltage drop and NEC ampacity.

### Paige Electric Wire Size Calculator
- 120 / 240 / 480 V input.
- Single-phase and three-phase.
- Load current, one-way distance and allowable voltage drop.
- Separate copper and aluminium size results.
- Published motor-load guidance references NEC motor tables and 125% factors.
- Published formula uses conductor resistivity at 127°F (53°C).

### Omni Calculator Wire Size Calculator
- DC/single-phase and balanced three-phase AC.
- Source voltage, allowable drop in volts, material, current, one-way length and maximum conductor temperature.
- Results include cross-sectional area, AWG and equivalent diameter.
- Explicit temperature-corrected resistivity explanation.

## Included implementation scope

### Calculation tasks
1. **Find minimum size:** choose the first supported AWG/KCMIL or metric candidate meeting the selected voltage-drop target.
2. **Calculate voltage drop:** calculate a user-selected existing conductor's voltage drop, load-end voltage, estimated resistive loss and target pass/fail.
3. **Maximum cable distance:** calculate the maximum one-way distance for a user-selected conductor and target.

### Inputs and conductor standards
- DC, AC single-phase and balanced AC three-phase.
- Current or real load power input; valid AC power factor required for real-power conversion.
- AC power factor shown as a declared assumption for current-input mode.
- Copper and EC 1350 aluminium reference models.
- Temperature correction with a visible conductor-temperature assumption.
- Solid/reference or provisional Class B/C stranded resistance factor.
- U.S. AWG/KCMIL and Metric mm² modes.
- Percent or absolute-voltage drop target.
- Parallel conductor sets, shown as a planning assumption and included in equivalent resistance/loss.
- Optional advanced AC reactance estimate:
  - User supplies 50/60 Hz frequency.
  - Single-phase: center-to-center spacing for the two current-carrying conductors.
  - Three-phase: AB, BC and CA center-to-center spacings; geometric mean distance is calculated.
  - Uses a documented approximate spacing/radius equation. Result is labelled an estimate, not manufacturer impedance or NEC table data.
  - Defaults off; resistance-only mode remains available and explicit.

### Outputs
- Selected/checked conductor designation and nominal cross-sectional area.
- Equivalent solid-round diameter derived from nominal area (not actual stranded cable outside diameter).
- Voltage drop in volts and percent.
- Estimated load-end voltage.
- Estimated conductor I²R loss (not total system loss).
- Maximum one-way cable distance in distance mode.
- Parallel conductor count, area per conductor and total nominal copper/aluminium area.
- Current per parallel set.
- R/X assumptions and PF, temperature, construction, frequency and geometry assumptions where applicable.
- Clear pass/fail and no-supported-size-passes states.

## Deliberately excluded — licensing and electrical-safety boundary

Do not implement or imply:
- NEC ampacity tables, allowable ampacity, 60/75/90°C NEC ampacity selection or code-compliant conductor size.
- Continuous-load 125% sizing or motor-table current conversion.
- Ambient temperature, current-carrying conductor grouping, raceway or installation ampacity derating.
- Breaker/fuse/OCPD sizing, grounding/bonding, short-circuit withstand, terminal-temperature permissions or motor starting.
- Automatic claim that a parallel set is permitted by code.
- Exact product cable impedance or installation-method-specific R/X unless a licensed/traceable manufacturer dataset for the exact cable construction is supplied and reviewed.

NFPA 70 (2026) is the current published edition, but the edition adopted by the Authority Having Jurisdiction varies by jurisdiction and may include local amendments. NFPA's copyright guidance states that reproducing content, figures or tables from standards requires permission. Accordingly, NEC/ampacity functionality is a separate future phase requiring licensed code data, edition/AHJ handling, qualified electrical review and permission for data use.

## Electrical model notes

- DC and single-phase: path factor 2.
- Balanced three-phase: path factor √3, line-to-line voltage.
- Generic material resistance uses the already documented 20°C reference resistivity and temperature coefficient.
- Parallel sets are modelled as equal current-sharing identical conductors, reducing equivalent resistance by the set count. This is a mathematical estimate only; code requirements for permitted conductor sizes, equal lengths, material, terminations, installation and conditions are not verified.
- Advanced AC reactance is optional and uses the declared conductor geometry, frequency and approximate published spacing/radius relationship. The user must enter actual measured/datasheet conductor spacing; no spacing is silently guessed.
- When the user does not enable advanced reactance, the page clearly says X=0.
- No manufacturer cable data or NFPA/NEC tables are reproduced in this implementation.

## Acceptance tests to add

- The original Option A engineering fixtures A–H remain passing.
- Minimum-size, selected-conductor voltage-drop and maximum-distance modes.
- Percent target and absolute-voltage target equivalence.
- Parallel sets: for identical conductors with equal sharing, 2 sets halve modelled voltage drop and I²R loss compared with 1 set.
- AC reactance off defaults to X=0 and preserves the original PF 1.00 fixture.
- AC reactance on requires valid frequency and geometry; increasing spacing increases estimated reactance; PF=1 has zero quadrature reactance contribution in the simplified voltage-drop expression.
- AWG 9 candidate and geometric diameter/area values.
- Invalid/blank/zero/negative spacing, invalid frequency, noninteger/zero/too-large parallel sets and invalid target units are rejected.
- Three-phase spacing uses GMD and DC hides reactance controls.
- Mobile 390 px no-overflow after shared stylesheets settle.

## Release gate

This work remains on the isolated feature branch and review preview. No production merge or deployment is authorized by this document. User review of the preview is required. NEC/ampacity must not be advertised until the separate licensed-data and qualified-review phase is completed.
