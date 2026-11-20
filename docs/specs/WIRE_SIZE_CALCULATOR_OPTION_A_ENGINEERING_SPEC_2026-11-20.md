# ZemTools Wire Size Calculator — Option A Engineering Specification

**Version:** 1.0  
**Date:** 20 November 2026  
**Project:** ZT-CORE-2026 / ZemTools  
**Canonical page:** https://zemtools.com/wire-size-calculator/  
**Status:** Proposed engineering baseline — user review required  
**Implementation authorization:** Not granted by this document

---

## 1. Product decision

Option A is a **voltage-drop sizing and checking tool**, not an NEC conductor-ampacity or code-compliance calculator.

The first release provides two separate tasks:

1. **Find minimum size:** select the smallest supported standard conductor size meeting the chosen voltage-drop target under the declared resistance model.
2. **Check an existing size:** let the user select a conductor they already have and calculate its voltage drop, load-end voltage and modeled conductor loss.

The United States sizing standard is first-class and default:

- **U.S. mode:** native AWG and KCMIL conductor sizes. Do not first select a metric size and then label it with an approximate AWG equivalent.
- **Metric mode:** retain the existing metric-size workflow as a separately selected mode. Do not silently translate a metric result into an approximate AWG recommendation or vice versa.

Support DC, single-phase AC and balanced three-phase AC. Clearly identify where the AC model is simplified.

## 2. Scope boundary

### Included in Option A v1

- Voltage-drop-only minimum conductor sizing.
- Voltage-drop check for a user-selected conductor.
- DC two-conductor calculations.
- Single-phase two-wire AC calculations.
- Balanced three-phase AC calculations, with line-to-line voltage.
- Load input by current (A) or real power (W).
- Copper and electrical-conductor-grade aluminium models.
- One-way run length with feet/metres input.
- User-visible conductor-temperature assumption for resistance correction.
- U.S. AWG/KCMIL and separate metric-size standards.
- Voltage-drop target presets and a custom target.
- Formula/assumption disclosure, comparison rows and boundary validation.

### Explicitly excluded from Option A v1

Do not calculate, infer or imply:
- NEC ampacity or allowable current-carrying capacity.
- Continuous-load sizing or 125% load treatment.
- Breaker, fuse, OCPD or small-conductor protection selection.
- Grounding/bonding conductor sizing.
- Ambient-temperature or current-carrying-conductor-count derating.
- Raceway, cable tray, free-air, burial or installation-method ampacity corrections.
- Terminal-temperature permission or insulation temperature rating.
- Short-circuit withstand, motor starting/locked-rotor current, service/feeder rules or parallel-set design.
- Full AC impedance accuracy unless validated resistance/reactance data and a separate approved model are added.
- "NEC compliant", "safe to install" or a final cable specification.

These belong to a separately researched Option B. Option B requires licensed/traceable code data, jurisdiction/edition handling and qualified electrical review.

## 3. Input contract

### 3.1 Required inputs

| Input | Choices / type | Validation and behavior |
|---|---|---|
| Task | Find minimum size / Check selected size | Required; controls auto-selection vs user selection. |
| Size standard | U.S. AWG/KCMIL / Metric mm² | U.S. is default; metric remains a separate explicit mode. |
| Circuit | DC / AC single-phase / AC three-phase | Required; three-phase assumes balanced load. |
| Load input | Current (A) / Real power (W) | Exactly one active input mode. Remove the duplicate current "Watts" vs "Power + PF" controls. |
| System voltage | Positive decimal volts | Required. For three-phase, enter line-to-line voltage. |
| One-way run length | Positive decimal plus ft or m | Required. Always mean physical one-way source-to-load distance. |
| Conductor material | Copper / Aluminium EC 1350 | Required. Do not use the same resistivity or coefficient for both. |
| Assumed conductor temperature | 20°C, 53°C, 75°C, 90°C presets; custom within supported model range | Default U.S. assumption: 75°C. This is a resistance-model temperature, not an insulation/terminal rating or ampacity permission. |
| Voltage-drop target | 1%, 2%, 3%, 5%; custom 0.1–10% | Required. Explain that this is a user planning target, not a universal code limit. |

### 3.2 Load and power-factor behavior

**Current mode**
- User enters current directly.
- For DC, hide PF completely.
- For AC, show PF as an explicit calculation assumption. Prefill 1.00 only if the UI clearly labels it "Assumed unity PF"; include it in the result assumptions and allow editing.
- Never silently substitute or clamp invalid PF.

**Real-power mode**
- Label the field **Real load power (W)**.
- DC: I = P / V; no PF field.
- AC single-phase: I = P / (V × PF).
- Balanced AC three-phase: I = P / (√3 × V_LL × PF).
- AC real-power mode requires valid 0 < PF ≤ 1. Blank, zero, negative or greater-than-one values produce visible validation errors.
- Do not add VA/apparent-power mode in v1. If ever added, it must be separately labelled.

### 3.3 Visibility rules

- DC: PF is hidden, excluded from current calculation and excluded from result assumptions.
- AC + current: PF is visible with the explicit unity default and can be changed.
- AC + real power: PF is visible and required.
- Switching circuit/load mode in any order must deterministically update visibility and validation. A stale PF field must never remain visible in DC mode.

## 4. Conductor-size standard and selection

### 4.1 U.S. mode — native size ladder

Use an ascending discrete U.S. size list with exact nominal area metadata.

**Initial AWG range:**

20, 18, 16, 14, 12, 10, 8, 6, 4, 3, 2, 1, 1/0, 2/0, 3/0, 4/0 AWG.

**Initial KCMIL range above 4/0:**

250, 300, 350, 400, 500, 600, 700, 750, 800, 900, 1000, 1250, 1500, 1750, 2000 KCMIL.

Only expose a size when its nominal area and resistance-model record have been reviewed. If a resistance record is unavailable for a size/material/construction combination, do not invent or interpolate an authoritative cable resistance. Either apply the clearly disclosed generic physical model consistently or mark that combination unsupported.

### 4.2 Nominal area and units

- AWG nominal dimensions must be generated/checked against a documented AWG dimensional basis. ASTM B258 is the nominal-dimension reference identified for AWG solid round wires; its scope covers nominal diameters, cross-sectional areas and associated calculation rules.
- Formula-derived AWG geometry must use the standard geometric progression with the correct AWG index, including negative indices for 1/0 through 4/0. Verify generated values against a licensed/current reference dataset before release.
- KCMIL is a thousand circular mils. Geometric conversion: 1 KCMIL = 0.506707479 mm². Do not treat the KCMIL number as mm².
- Store/display nominal area at sufficient precision. Do not round area before calculating resistance or voltage drop.
- Metric mode remains separate and retains currently supported sizes: 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185 and 240 mm². New sizes require reviewed resistance records.

### 4.3 Minimum-size selection

Do not calculate an arbitrary continuous metric area and then map it to an approximate AWG label.

Instead:
1. Build supported conductor candidates for the selected size standard, material and construction model.
2. Sort candidates from smallest to largest.
3. Calculate drop for each candidate using the same circuit inputs and resistance assumptions.
4. Select the first candidate whose computed voltage-drop percentage is less than or equal to the target.
5. Show the selected exact size and actual nominal area.

If no supported conductor passes:
- Show **No supported size meets this voltage-drop target**.
- Show the largest supported size's drop as information only.
- Do not call the largest size "recommended" or mark it as passing.

### 4.4 Check-selected-size task

When the user selects an existing size:
- Calculate that size only; do not replace it with an automatically selected size.
- Show exact designation, nominal area, drop in V and %, estimated load-end voltage, modeled I²R loss and target pass/fail.
- Clearly state that meeting the voltage-drop target does not establish ampacity safety or code compliance.

## 5. Resistance and conductor model

### 5.1 Model inputs and provenance

The model must declare:
- Material/grade.
- Nominal conductor area.
- Reference resistivity and temperature.
- Temperature coefficient and reference temperature.
- Construction/stranding assumption.
- Data-source URL, revision/date and reuse/licensing note for imported resistance data.

### 5.2 Baseline material properties

Candidate reference properties for an initial transparent physical model:

| Material basis | 20°C volume resistivity | 20°C resistance coefficient | Qualification |
|---|---:|---:|---|
| Standard annealed copper (IACS) | 0.017241 Ω·mm²/m | 0.00393 /°C | NIST Copper Wire Tables baseline; hard-drawn, stranded and manufacturer conductors may differ. |
| Electrical-conductor aluminium 1350, approximately 61.2% IACS | 0.028172 Ω·mm²/m | 0.00403 /°C | Use only with a documented 1350 electrical-conductor basis; 6201-T81 and other aluminium alloys need different properties. |

These are material reference values, not a guarantee of finished cable resistance. Manufacturer resistance data for a clearly specified conductor construction takes precedence when its source and reuse rights are documented.

### 5.3 Temperature correction

For the declared first-order model:

R(T) = R20 × [1 + α20 × (T − 20°C)]

Where R20 is resistance at 20°C, α20 is the material-specific coefficient at 20°C and T is assumed conductor temperature.

Keep full precision until final display rounding. Initial supported model range: 20°C to 90°C. Outside this range, show validation/warning rather than extrapolating silently.

Do not confuse conductor temperature used to estimate resistance with insulation temperature rating or terminal temperature rating. They are not interchangeable. Option A does not check ampacity or terminal permissions.

### 5.4 Construction / stranding

Provide a visible construction assumption:
- **Solid/reference conductor:** stranding factor 1.00.
- **Class B/C stranded estimate:** provisional factor 1.02, consistent with the cited Southwire installation guide's DC resistance calculation for Class B/C stranded conductors.

This is a disclosed generic assumption, not a universal correction for every cable. Exact manufacturer resistance by size/construction overrides it when properly sourced. If a model has not been validated for a particular cable family, call the result a planning estimate.

### 5.5 Resistance equation

For the generic physical model:

R_per_length(T) = Kconstruction × ρ20 × [1 + α20 × (T − 20)] / A

Use consistent SI units:
- ρ in Ω·mm²/m,
- A in mm²,
- result in Ω/m.

For one-way length L, one-conductor run resistance is:

R_run(T) = R_per_length(T) × L

If a manufacturer resistance dataset is used, store its resistance unit (for example Ω/1000 ft), source temperature, conductor construction and exact conversion. Do not mix its basis with the generic resistivity model.

## 6. Voltage-drop calculations

### 6.1 Option A v1 model: resistance-only

DC and AC v1 use the declared conductor resistance model. AC reactance is not included.

Let I be load current, L one-way length, R one-conductor resistance per unit length, PF power factor for AC, and X conductor reactance per unit length. Option A v1 sets X = 0.

**DC two-wire:**

ΔV = 2 × I × L × R

**AC single-phase two-wire:**

Full approximate relationship for a future R/X model:

ΔV ≈ 2 × I × L × (R × PF + X × sinφ)

Option A v1, with X = 0:

ΔV_v1 = 2 × I × L × R × PF

**Balanced AC three-phase, line-to-line:**

Full approximate relationship for a future R/X model:

ΔV ≈ √3 × I × L × (R × PF + X × sinφ)

Option A v1, with X = 0:

ΔV_v1 = √3 × I × L × R × PF

The three-phase result is line-to-line drop and requires a balanced three-phase load. Do not apply this formula to unbalanced circuits or special systems without another model.

### 6.2 Outputs

For each calculation show:
- Calculated current.
- Selected/checked conductor size and nominal area.
- Voltage lost in volts.
- Voltage drop in percent: ΔV / V × 100.
- Estimated voltage at load: V − ΔV.
- Modeled resistive conductor loss:
  - DC and single-phase: 2 × I² × R_run.
  - Balanced three-phase: 3 × I² × R_run.
- Whether the user-set voltage-drop target is met.
- Full assumption summary: circuit, voltage basis, material/grade, size standard, selected size, temperature, construction factor, PF (AC only), one-way length and AC reactance limitation.

Label the loss **Estimated conductor I²R loss**, not total installation/system loss.

### 6.3 AC accuracy disclosure

Place this concept beside the result and in the formula explanation:

"AC result uses a resistance-only approximation and does not include conductor reactance. Actual AC voltage drop can depend on conductor arrangement, raceway/cable construction, reactance and load power factor."

Do not claim full AC impedance accuracy. A future R/X model must use traceable data for the exact conductor size, material, construction, raceway/spacing and applicable frequency, with its own validation fixtures.

## 7. Validation and error states

Reject or visibly flag:
- Blank, zero or negative voltage.
- Blank, zero or negative current/power.
- Blank, zero or negative cable length.
- Unsupported length unit.
- Target outside 0.1–10%.
- AC real-power mode with blank/zero/negative/PF > 1.
- Custom PF outside 0 < PF ≤ 1.
- Temperature outside 20–90°C for this model.
- Unsupported material/grade/construction/size combination.
- No available conductor size meeting the target.
- Calculated load-end voltage at or below zero.
- Any non-finite intermediate result.

Never:
- Silently turn PF blank/zero into unity.
- Clamp invalid PF to a valid boundary.
- Keep PF visible in DC mode.
- Round intermediate values before conductor selection.
- Display an unsupported maximum size as a passing recommendation.
- Label a result safe, approved or NEC compliant.

## 8. Acceptance-test fixtures

The following are engineering regression fixtures for the stated generic model. They are not competitor outputs and not ampacity/code selections.

For all expected values below:
- Copper standard annealed reference: ρ20 = 0.017241 Ω·mm²/m; α20 = 0.00393/°C.
- Assumed conductor temperature = 75°C.
- Class B/C stranded factor = 1.02.
- U.S. AWG ladder.
- PF = 1.00 for AC.
- No reactance (X = 0).
- Keep full precision internally; displayed values may use ±0.02 V and ±0.02 percentage-point tolerance.

| Fixture | Inputs | Expected voltage-drop-only result |
|---|---|---|
| A — U.S. single-phase benchmark | 120V, 1-phase, 20A, 100ft one-way, Cu, 3%, 75°C, Class B/C, PF 1 | 10 AWG ≈ 4.956V / 4.130% (fails); 8 AWG ≈ 3.117V / 2.597% (passes); minimum = **8 AWG**. |
| B — continuous-load boundary (drop only) | 240V, 1-phase, 40A, 100ft one-way, Cu, 3%, 75°C, Class B/C, PF 1 | Voltage-drop-only selection = **8 AWG**, ≈ 6.234V / 2.597%. Explicitly warn that this says nothing about 40A continuous-load ampacity or permitted installation. No breaker or final conductor specification. |
| C — low-voltage DC | 12V DC, 15A, 20ft one-way, Cu, 3%, 75°C, Class B/C | 8 AWG ≈ 0.468V / 3.896% (fails); 6 AWG ≈ 0.294V / 2.450% (passes); minimum = **6 AWG**. |
| D — balanced three-phase | 400V line-to-line, balanced 3-phase, 25A, 40m one-way, Cu, 3%, 75°C, Class B/C, PF 1 | 14 AWG ≈ 17.802V / 4.450% (fails); 12 AWG ≈ 11.195V / 2.799% (passes); minimum = **12 AWG**. |
| E — PF current derivation | 120V single-phase, 1,200W real power, PF 0.80 | Current = **12.50A**. Blank/zero/out-of-range PF must error, not return 10A. |
| F — selected-wire check | Reuse Fixture A, select 10 AWG then 8 AWG | 10 AWG ≈ 4.956V / 4.130% and fails 3%; 8 AWG ≈ 3.117V / 2.597% and passes 3%. |
| G — unit equivalence | Same fixture entered as 100ft and 30.48m | Drop and selected size identical within display tolerance. |
| H — temperature monotonicity | Identical conductor/inputs at 20°C, 53°C, 75°C, 90°C | Resistance and voltage drop increase monotonically with temperature. |

### 8.1 Required test matrix beyond fixtures

- AWG ordering and exact nominal area from 20 AWG through 4/0.
- KCMIL conversion and ordering, including 4/0 → 250 KCMIL and highest supported size.
- Metric mode remains separate and retains supported metric sizes.
- A smaller candidate must not falsely pass when the next larger candidate is the first passing size.
- Copper vs aluminium for same area and temperature.
- Solid vs Class B/C stranded factor.
- DC has no PF field; switching modes cannot leave stale PF visible.
- AC current input with PF=1 and PF<1.
- AC real-power derivation in single-phase and three-phase.
- PF blank, zero, negative, >1 and valid boundary values.
- 20°C, 53°C, 75°C and 90°C correction.
- Invalid/non-finite values and load-end voltage ≤ 0.
- Out-of-range requirement does not claim the largest conductor passes.
- Comparison rows, keyboard operation, accessible labels, mobile/tablet/desktop no-overflow and no layout shift.
- Preserve all existing tests; extend rather than replace the current browser regression file.

## 9. Dataset provenance, rights and update policy

1. NIST Circular 31 is the reference for standard annealed copper resistivity and its 20°C temperature coefficient.
2. ASTM B258 is the nominal AWG dimension/cross-sectional-area standard. The active listing found for this audit is ASTM B258-18(2026). Use a properly licensed/current reference or formula-derived implementation reviewed against it; do not copy paid standard tables into the repo by assumption.
3. Aluminium EC 1350 properties must be tied to a clearly stated grade/construction. Do not apply 1350 parameters to 6201-T81 or other alloys.
4. Southwire's Power Cable Installation Guide describes the Class B/C stranded-conductor resistance factor and the significance of AC resistance, reactance and PF. Public availability does not by itself grant blanket data-reuse rights.
5. Do not copy NEC Table 310.16, Chapter 9 Table 8, Table 9 or other NFPA tables into the product without a documented licence/permission basis. NFPA 70's current published edition is 2026, but local adoption varies; Option A does not implement NEC tables.
6. Every imported manufacturer resistance record must retain manufacturer, conductor family, material/temper, strand class, nominal size, resistance value/unit, reference temperature, source URL, revision date and documented reuse permission.
7. If no defensible source/reuse basis exists for a particular cable resistance, use the disclosed generic physical model or mark that combination unsupported. Never invent table values.
8. Round only for final presentation, not before conductor selection.

## 10. Proposed implementation sequence

If separately approved, follow this order:

1. Extract current inline logic into a testable calculation module without unintended changes to page appearance/output.
2. Implement explicit PF validation and remove duplicate input behavior first.
3. Implement AWG/KCMIL data and separate metric-size mode.
4. Implement resistance/material/temperature/construction model with source metadata.
5. Add minimum-size and selected-size tasks.
6. Add result assumption panel and explicit resistance-only AC disclosure.
7. Add expected-value fixtures and edge/browser regression tests.
8. Run Foundation Check and isolated Cloudflare preview. Keep production untouched until a separately reviewed preview is approved.

Only modify related files. Do not merge or deploy without the user's separate explicit approval and passing preview.

## 11. Approval checkpoint

This document freezes the **proposed Option A v1 engineering baseline** for review. It does not authorize implementation. Live competitor submissions remain a separate research gate; formula reproductions and feature inspections must not be described as live competitor outputs.

**Implementation state:** Not started / not authorized.  
**Source code state:** Unchanged.  
**Production state:** Unchanged.  
**Competitor live-submission gate:** Outstanding.

### Reference sources checked for this specification

- NIST, Circular of the Bureau of Standards No. 31, Copper Wire Tables, 4th edition: https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular31e4.pdf
- ASTM B258-18(2026), nominal AWG dimensions and cross-sectional areas: https://store.astm.org/standards/b258
- ASTM B230/B230M-07(2021), 1350-H19 aluminium wire electrical properties (verify the current licensed standard/data before reuse): https://www.iteh.us/catalog/standards/astm/d8ba5059-7ba6-4d6a-87a6-4c261dcdcfae/astm-b230-b230m-07-2021
- Southwire, Power Cable Installation Guide — resistance, stranding and AC/DC voltage-drop equations: https://www.southwire.com/medias/Power-Cable-Installation-Guide-Southwire.pdf
- Southwire Re³ Building Wire Selector — declared scope and limitations: https://www.southwire.com/calculators/re3%E2%84%A2-building-wire-selector-calculator
- NFPA, NFPA 70 / National Electrical Code — current edition and official status: https://www.nfpa.org/en/Codes-and-Standards/Document-information-pages/70
