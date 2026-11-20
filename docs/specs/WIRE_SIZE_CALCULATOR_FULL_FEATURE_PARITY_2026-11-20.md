# ZemTools Wire Size Calculator — Full Competitor Feature Coverage Plan

**Date:** 20 November 2026  
**Target references:** Southwire Re³, Paige Electric, Omni Calculator  
**Implementation branch:** `feature/wire-size-calculator-option-a-2026-11-20`  
**Status:** Core voltage-drop competitor workflows implemented in isolated preview; latest expanded regression rerun required. NEC/ampacity compliance remains explicitly excluded.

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
  - User selects leading or lagging power-factor direction; this sets the sign of the X × sinφ component. Lagging is the default assumption.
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
- Copyable calculation summary and print / Save PDF result report.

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


## Current implementation status — 20 November 2026

The following practical workflows are now present in the isolated feature-branch page:
- [x] Find minimum size (U.S. AWG/KCMIL and separate Metric mode).
- [x] Calculate voltage drop for a user-selected conductor.
- [x] Calculate maximum one-way cable distance for a selected conductor.
- [x] DC, single-phase AC and balanced three-phase AC.
- [x] Current and real-power input; explicit AC PF validation.
- [x] Target in percent or absolute volts.
- [x] Copper and EC 1350 aluminium model; side-by-side minimum-size comparison.
- [x] Temperature correction and declared solid/reference or provisional Class B/C construction factor.
- [x] Parallel sets with equal-sharing assumption and per-set current.
- [x] Optional 50/60 Hz AC reactance approximation using user-provided conductor spacing / three-phase GMD and leading/lagging PF direction.
- [x] Nominal area and equivalent solid-round diameter outputs; drop V/%, load-end voltage, estimated I²R loss.
- [x] Invalid input, no-supported-size-passes and mode-specific result states.

### Latest observed preview examples
- Common benchmark case (120 V, 20 A, 100 ft, Cu, 3%): 8 AWG, approximately 3.117 V / 2.597% at PF 1.00, 75°C, Class B/C.
- Same case with PF 0.90 and advanced 60 Hz reactance enabled at entered 0.45-inch spacing: approximately 2.411%, X approximately 0.0505 Ω/1000 ft.
- 8 AWG maximum one-way distance at 120 V / 20 A / 3%: approximately 35.2 m / 115.5 ft.
- Two equal parallel sets: 10 A per set; modelled drop and I²R loss are each half the one-set case.
- Copper / aluminium comparison for the common case: 8 AWG Cu and 6 AWG EC 1350 Al.
- Mobile viewport: 390 px, 390 px document scroll width, no overflow after shared stylesheets loaded.

### Regression result — latest verified checkpoint

- Foundation Check **#1435** completed with overall **FAILURE** on the sitewide job, but the dedicated Wire Size browser regression step **#26 passed: 32 checks passed, 0 failed**. This includes the corrected accessibility guard, all calculation fixtures, Paige formula comparisons, signed voltage-rise handling, Copy summary and Print/PDF.
- The new accessibility assertion now accepts either a non-empty associated `<label for>` or a valid explicit `aria-label` / `aria-labelledby`. This correctly recognizes the existing accessible names on the length-unit and target-unit selects.
- Sitewide responsive/navigation browser audit step **#23** also completed successfully on this PR head.
- Foundation Check's later separate **GA4 tool-usage tracking step #27 failed**: an informational `*.pages.dev` fixture requested the Google tag library (observed 1 request; expected 0). This is a distinct sitewide preview-host policy failure, not a Wire Size calculation or accessibility test failure. Do not disable or weaken the GA4 assertion as part of this calculator scope.
- Cloudflare isolated PR preview build/deployment succeeded for commit `bacaeb6`; current branch preview is available at the PR's Cloudflare preview URL. The Cloudflare Production Deploy workflow's production `deploy` job was **skipped**.
- Cloudflare preview quality gate later failed on the unrelated Tea Outturn Calculator mobile Lighthouse **Best Practices 77/100 vs minimum 95**. That gate prevented subsequent Sourdough Lighthouse steps and the workflow's final preview-share step. Raised Bed Lighthouse checks passed; the Tea Outturn browser checks also passed. Do not modify Tea Outturn or weaken its threshold under this Wire Size PR.
- PR #122 remains open/draft. No merge, main-branch update or production deployment has occurred.

### Competitor parity boundary
This feature work closes practical voltage-drop workflows but does not yet match Southwire's code-based ampacity selection or NEC-specific residential/commercial modes. It also does not implement Paige's NEC motor-table / 125% motor-load guidance. These are intentionally excluded pending licensed/traceable data, jurisdiction and edition handling, permission for use and qualified electrical engineering review. Voltage-drop pass/fail is not a code compliance or safety check.

### Next execution order — updated 20 November 2026

1. **New accessibility regression:** commit `8b09cb58b8d24029d91abd018e9ffaf06b709f1e` adds a single browser check for accessible field labels, action-button names and result announcements. Its CI result is pending; verify this before calling the test suite fully green at the current head.
2. **Preview review:** the latest calculator page source is commit `e703502`, with successful Cloudflare preview build/deployment and a passing 390 px no-overflow regression. The subsequent commit changes tests only, not the page.
3. **Competitor checks:** Southwire DC, aluminium and reactance observations are recorded. Paige's published-equation copper fixtures are now included in the passing 31-check suite; its aluminium UI/formula difference remains explicitly unresolved. Omni's published-formula/live-UI temperature discrepancy remains unresolved. Do not tune the model to a competitor's isolated output without a traceable technical basis.
4. **Model limits:** generic material references, equivalent-radius reactance and equal-current-sharing parallel sets remain disclosed approximations. The tool is a voltage-drop planning calculator, not a cable product selector or safety certification.
5. **External Phase B dependency:** NEC ampacity/code sizing remains blocked by licensed/traceable data, adopted AHJ edition scope, written data-use permission and qualified engineering review. Do not add those calculations before the gate is satisfied.
6. Keep PR #122 **open/draft** for user review. No merge, main-branch change or production deployment without separate explicit approval.

### Leading/lagging power-factor handling — latest update

The optional reactance model now exposes **Lagging (inductive)** and **Leading (capacitive)** direction. For the simplified AC voltage-drop term, the X × sinφ component is added for lagging and subtracted for leading. It is only used when advanced reactance is enabled; otherwise X=0 and PF direction has no effect.

Latest isolated preview check (8 AWG, 120 V, 20 A, 100 ft, PF 0.90, 60 Hz, entered spacing 0.45 in):
- Lagging: 2.893 V / 2.411%.
- Leading: 2.717 V / 2.264%.
- Reactance: 0.0505 Ω/1000 ft.
- Returning to resistance-only mode cleared the reactance output row.

A regression assertion has been added for the leading/lagging directional relationship. Foundation Check run #1404 for the latest code/test work is still in progress; do not mark the expanded suite green before its wire-size test step passes.

### Extra live benchmark cases

- Southwire DC: 12 V, 15 A, 20 ft, copper, 3% target → 6 AWG / 2.21% reported.
- ZemTools DC under its disclosed 75°C/Class B/C resistance-only model → 6 AWG / about 2.45%.
- Southwire aluminium AC: 120 V, 20 A, 100 ft, aluminium, 3% target → 6 AWG / 2.50%.
- ZemTools aluminium AC in PF 1.00, X=0 mode → 6 AWG / about 2.68%.
- Southwire's panels displayed PF 0.9 and nonzero reactance for both cases; these vendor outputs are recorded as displayed, not used as exact parity references. The observed size choices match; the percentages do not.

### Final validation checkpoint — 20 November 2026

- Foundation Check **#1404: SUCCESS, 53/53 steps, zero failures**.
- Dedicated Wire Size Calculator browser regression step #29: **SUCCESS**.
- PR workflow #636: configuration validation and isolated preview succeeded; production `deploy` job was **skipped**.
- Final mobile rendered-browser check: 390 px viewport, 390 px document/body width, no overflow; all new controls remain present.
- Review preview: https://feature-wire-size-calculator.zemtools-review.pages.dev/wire-size-calculator/
- PR #122 remains open/draft. No merge, main-branch update or production deployment has occurred.
- Do not equate this with full NEC/Southwire ampacity parity. Ampacity, 60/75/90°C code tables, installation/ambient/grouping derating, continuous-load/motor-table/OCPD/grounding/short-circuit/terminal rules are still gated on licensed/traceable standards data, adoption/AHJ handling, written permission and qualified engineering review.


## Phase B — NEC ampacity and code-sizing

The detailed licence/review gate is saved separately at:
`docs/specs/WIRE_SIZE_CALCULATOR_PHASE_B_AMPACITY_LICENSE_GATE_2026-11-20.md`.

No NEC ampacity, continuous-load/motor, installation derating, OCPD or grounding logic is to be added until licensed data-use rights, an exact supported AHJ/edition scope and qualified electrical engineering review are available. This is an explicit external dependency, not an unfinished voltage-drop calculation.


### Omni temperature-sensitivity benchmark — 20 November 2026

Controlled live browser run, keeping voltage, current, one-way length, copper and allowable drop constant:
- 120 V, single-phase, 20 A, 30.48 m, copper, allowable drop 3.6 V, maximum wire temperature 75°C → Omni **9 AWG**.
- Same inputs with maximum wire temperature 20°C → Omni **10 AWG**.

This demonstrates that Omni's temperature input changes the selected gauge. ZemTools' current generic annealed-copper + Class B/C 1.02 model returns 8 AWG at 75°C. This is a real calculation-parity difference that remains open. Do not tune the model to one competitor answer without an independently traceable resistance/construction basis. Audit the underlying reference resistivity, temperature coefficient, stranding/construction correction, nominal AWG geometry, and any formula/rounding before altering the model.


### Omni formula / UI discrepancy — open validation item

Omni's published single-phase/DC formula is (A = I \rho (2L) / \Delta V). Its article gives copper (\rho_{20}=1.68\times10^{-8}\ \Omega\cdot m), with (\alpha=0.00404/^{\circ}C), and says it returns the next AWG size up. For the controlled case (I=20 A), (L=30.48 m), (\Delta V=3.6 V), (T=75^{\circ}C), direct substitution produces required area ≈ **6.95 mm²**. Standard nominal AWG areas are approximately 6.63 mm² (9 AWG) and 8.37 mm² (8 AWG), which points to 8 AWG as the next standard passing size.

A rendered-browser interaction with Omni's UI showed 9 AWG at 75°C and 10 AWG at 20°C for those displayed inputs. Record 9 AWG as an observed UI output only; do not treat it as a validated engineering target until the apparent discrepancy between page formula, nominal AWG geometry and live UI output is resolved. ZemTools must not be tuned to match a competitor output without an independently defensible basis.

 
### Omni AWG selection rule — further investigation required

Using Omni's own published copper constants and equation:
- At 75°C, 120 V / 20 A / 30.48 m / 3.6 V allowable drop, the continuous required area is approximately 6.95 mm². Standard 9 AWG is about 6.63 mm²; 8 AWG is about 8.37 mm². The live UI returned 9 AWG.
- At 20°C, the same inputs produce about 5.69 mm² required. Standard 10 AWG is about 5.26 mm²; 9 AWG is about 6.63 mm². The live UI returned 10 AWG.

The paired UI outputs look consistent with mapping continuous gauge to the nearest AWG integer rather than rounding upward to a conductor whose nominal area satisfies the calculated requirement. This is an inference from the two observed fixtures, not confirmed implementation knowledge. It also appears to conflict with the article's statement that it returns the next AWG size up. ZemTools must keep the explicit discrete-candidate rule: calculate each standard nominal size and select the first whose modelled drop actually meets the target. Do not imitate a potentially undersized nearest-gauge output. Additional fixture combinations are required before making a definitive statement about Omni's internal rounding rule.


### Result export and sharing workflow

The isolated preview now includes:
- **Copy result summary:** a text summary containing the selected conductor, circuit inputs, target, voltage drop, load voltage, estimated losses, material/construction/temperature/parallel/PF/reactance assumptions and explicit planning-only warning.
- **Print / Save PDF:** print layout hides the input form, shared site navigation and action buttons, leaving the calculation result and its assumptions in a printable report. Users can choose Save as PDF in the browser print interface.

Rendered preview interaction check confirmed copied summary contains the selected wire and assumptions, the UI reports successful copy, and the print action invokes the browser print flow. Browser regression tests were added; latest Foundation Check #1414 is in progress and must complete before declaring this addition automatically validated.


### Copy/Print validation correction — 20 November 2026

Foundation Check #1414 reported 26 pass / 2 fail on the new copy-summary and print-CSS tests. Root cause: print/action styles were placed in the temporary `zem-header-prepaint` style, which the shared header initialization removes. A first relocation also used stale string offsets and truncated the page HTML; this was detected before release and the complete page was restored from a clean feature-branch revision. The persistent styles are now moved into the main page style block with recomputed offsets.

The copy action now falls back to selection-based copy if Clipboard API permission is denied. Its browser test uses a deterministic clipboard mock. Manual preview verification after recovery confirms copy success, selected 8 AWG and assumptions included in the copied text, print action invoked, permanent print styles loaded after header initialization, and mobile body content restored at 390 px with no horizontal overflow.

Latest Foundation Check **#1420** is running after these corrections. The wire-size browser step is pending at the time of this note; do not mark the expanded copy/print regression green until it succeeds.


### Latest Copy/Print regression outcome — 20 November 2026

- Foundation Check **#1420: SUCCESS, 53/53 steps, zero failures**. Dedicated Wire Size Calculator browser regression step #29 passed, including the Copy result summary and Print/Save PDF tests.
- Foundation Check **#1421** (documentation/PR-head rerun) has also passed its dedicated Wire Size Calculator browser regression step #29. The overall sitewide run continued through other calculator tests at the last checkpoint.
- Manual 390 px mobile preview after the source restoration: body loaded, document/body width 390 px, no horizontal overflow, all calculator and export controls visible.
- Manual export preview: Copy status confirms success and copied text includes selected size and assumptions; Print invokes the browser print flow; persistent print CSS remains after shared header initialization.
- Latest PR workflow config validation passed; isolated preview job was still running an unrelated Sourdough mobile Lighthouse audit at the checkpoint. The PR production `deploy` job is skipped. No merge or production release has taken place.
- Earlier #1414 copy/print test failures are superseded by the successful dedicated regression runs in #1420 and #1421.


### Technical model audit and edge-case correction — 20 November 2026

The voltage-drop model and the limits of its reference data were reviewed against external engineering references:

- Schneider Electric's Electrical Installation Guide gives the familiar single-phase relationship \(\Delta U = 2 I (R\cos\varphi + X\sin\varphi)L\) and balanced three-phase relationship \(\Delta U = \sqrt{3} I (R\cos\varphi + X\sin\varphi)L\). These support the code's stated path factors and first-order AC voltage-drop structure. The equations are steady-load estimates, not a complete network/load-flow or transient model.
- The copper reference resistivity (0.017241 Ω·mm²/m at 20°C) matches the NIST International Annealed Copper Standard value. The temperature coefficient remains a generic reference assumption; actual conductor product data and operating conditions can differ.
- The aluminium reference resistivity 0.028172 Ω·mm²/m and 61.2% IACS correspond to the ASTM B230/B230M-22 average-lot value for 1350-H19 wire. The UI now identifies this as a 61.2% IACS reference rather than implying that every EC 1350 temper or cable has identical resistance. The model is still not a substitute for a manufacturer's resistance data.
- The optional reactance expression is a geometry-based approximation consistent with published cable-handbook expressions. It derives an equivalent solid-round radius from nominal area and uses user-entered spacing/GMD. It does not calculate strand-specific GMR, cable lay, magnetic armour, sheath effects, proximity effects, or manufacturer-specific AC resistance/impedance. The interface now says this explicitly; use exact manufacturer R/X data for detailed design. The default remains resistance-only, X=0.


- Southwire's Power Cable Manual distinguishes the full AC voltage-regulation phasor relationship from its simplified first-order \(I(R\cos\theta + X\sin\theta)\ell\) approximation, and gives the DC two-wire and single-phase path factors. ZemTools uses the simplified steady-load estimate, not the full phasor solution; this distinction is now stated in the page disclaimer. Reference: https://www.southwire.com/medias/Power-Cable-Installation-Guide-Southwire.pdf

A correctness edge case was found: with leading PF and enabled approximate reactance, the first-order model can return a negative voltage change (estimated voltage rise). The previous boolean test could incorrectly count a negative change as a voltage-drop pass. The code now requires a non-negative voltage change before a candidate can pass. The result UI and copy summary distinguish voltage rise from voltage drop and show a warning rather than issuing a minimum-size/pass recommendation for that condition. A dedicated browser regression fixture covers this case.

### CI sequencing correction

Foundation Check #1422 stopped at the unrelated GA4 preview-host assertion before the Wire Size regression step, so the Wire Size step was skipped in that run. The workflow now runs the Wire Size browser regression immediately before that GA4 step. This ensures Wire Size's dedicated test outcome remains visible even if a later unrelated sitewide test fails. It does not waive or hide the GA4 gate, nor does it change analytics behavior.

### Evidence and remaining validation boundaries

- Southwire Power Cable Manual, Chapter 6, voltage-drop equations and full-vs-approximate AC relationship: https://www.southwire.com/medias/Power-Cable-Installation-Guide-Southwire.pdf
- Schneider Electric Electrical Installation Guide, voltage-drop formulas: https://download.se.com/files?p_Doc_Ref=Elektrik_Kurulum_Kilavuzu_G_H&p_File_Name=Electrical+Installation+Guide+2018+G-H.pdf&p_enDocType=User+guide
- NIST Circular 31, International Annealed Copper Standard resistivity: https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular31e4.pdf
- ASTM B230/B230M-22, Aluminium 1350-H19 resistivity table: https://standards.iteh.ai/catalog/standards/astm/32468893-c2d3-4f21-804c-657e688786fd/astm-b230-b230m-22
- Okonite 2025 Electrical Handbook, conductor-reactance equation and equivalent spacing: https://www.okonite.com/media/catalog/product/files/EHB_2025.pdf?v=1744296190

These references support formula structure and selected material reference values; they do not prove exact compatibility with every cable construction or every competitor's implementation. The practical module remains a voltage-drop planning estimate. NEC ampacity, code selection, derating, continuous-load/motor rules, OCPD and grounding remain blocked by the separate licence/AHJ/engineering gate.

### Paige formula-normalised fixtures — 20 November 2026

The official Paige Wire Size Calculator page documents its simplified circular-mil equations and fixed 127°F (53°C) resistivity constants: 11.2 for copper and 17.4 for aluminium. Its 3-phase equation applies the 0.866 multiplier. Source: https://paigeconnected.com/calculators/wiresize-calculator

Calculated from Paige's published equations, not captured as live UI output:
- **120 V, single-phase, 20 A, 100 ft, 3% (3.6 V), copper:** required area = 11.2 × 2 × 20 × 100 / 3.6 = **12,444 circular mils**. This is above 10 AWG (~10,383 cmil) and below 9 AWG (~13,093 cmil). ZemTools at 53°C, solid/reference factor 1.00 selects **9 AWG**, with a modelled 3.579 V / 2.983% drop.
- **400 V balanced 3-phase, 25 A, 40 m, 3% (12 V), copper:** Paige's 0.866 form gives approximately **5,304 circular mils**. 14 AWG (~4,107 cmil) is below that area; 12 AWG (~6,530 cmil) is the next common standard passing candidate. ZemTools at 53°C, solid/reference factor 1.00 selects **12 AWG**, with a modelled 10.196 V / 2.549% drop.
- **120 V, single-phase, 20 A, 100 ft, 3%, aluminium:** Paige's published K=17.4 equation gives 19,333 cmil. This lies between 8 AWG (~16,510 cmil) and 7 AWG (~20,818 cmil). A previously observed live Paige UI result was **6 AWG**; the formula-derived threshold and observed UI gauge do not reconcile exactly, so keep the UI output as an observation and do not silently claim exact formula parity. ZemTools' 53°C solid/reference EC1350 model selects **6 AWG**, approximately 2.438%.

These controlled fixtures make the copper single-phase and three-phase published-equation comparisons reproducible, while preserving the aluminium formula/UI discrepancy as an open item. The new browser fixtures are added to the test suite; their first CI result is still pending at the time of this note. This is a model/benchmark comparison only, not an NEC ampacity decision.

### Metric conductor ladder expansion — 20 November 2026

The Metric mm² option now includes the small nominal sections 0.5 mm² and 0.75 mm² and extends through 1000 mm² with commonly used IEC 60228 nominal cross-sections, including 300, 400, 500, 630, 800 and 1000 mm². This closes a practical coverage gap where a large feeder could previously hit the 240 mm² list ceiling even though larger nominal conductor sections are available.

A new browser fixture uses 48 V DC, 100 A, 100 m one-way, copper, 75°C, Class B/C estimate and a 3% target. The expected minimum in the current disclosed resistance model is 300 mm² (approximately 2.97% drop); 240 mm² exceeds the target. This validates candidate-list coverage and selection behavior, not ampacity or code compliance.

Reference for the nominal cross-section series: Nexans, *Classification of conductors according to IEC 60228* (February 2021): https://www.nexans.be/en/dam/jcr%3A9b7c86ad-60c6-4f7f-adb1-6558590b3340/IEC60228_ENG.pdf


## 20-case competitor benchmark matrix — source-audited update, 20 November 2026

- Re-audited the publisher source. The official Omni Calculator page is `https://www.omnicalculator.com/physics/wire-size`, not the unrelated `omnikalc.com` domain used in the first draft. Its published numerical copper reference is (ho_{20}=0.0168 Omega·mm²/m) with (alpha=0.00404/°C); the article gives no numerical aluminium reference coefficient. All seven Omni formula fixtures are now copper-only, with one reproducing its 120 V / 25 A / 100 m / 50°C / 3% → 3 AWG worked example.
- Corrected Omni formula deltas: ZemTools is approximately +2.12% at 75°C, +2.32% at 50°C and +2.63% at 20°C against the article's copper reference. At Omni's 120 V / 25 A / 100 m / 50°C / 3% worked sizing point, Omni reports 3 AWG but ZemTools' current resistance reference narrowly requires 2 AWG. The earlier −2.0% copper / −2.2% aluminium comparison and earlier attribution of 0.0214/0.0352 to Omni are superseded and must not be used.
- Paige's published K comparisons remain: approximately +4.61% copper and +10.34% aluminium for the normalized fixtures at 53°C.
- Southwire six cases remain formula-structure tests of the manual's DC/single-phase/three-phase relations at X=0 using the same generic conductor resistance model, not independent product-resistance parity.
- Matrix detail and source notes: `docs/specs/WIRE_SIZE_CALCULATOR_COMPETITOR_BENCHMARK_MATRIX_2026-11-20.md`.
- No calculator constants changed. The corrected 20-case suite is pending fresh CI on the source-audited commit.


## Competitor-reference calculation profiles — added 20 November 2026

The calculator now exposes a visible **Calculation reference** selector rather than forcing users to treat all published methods as if they were the same model.

| Profile | Behaviour | Supported task |
|---|---|---|
| ZemTools IACS | Original copper IACS / EC 1350 reference, adjustable temperature and construction factor, optional geometry-based X | Minimum size, check, maximum distance |
| Paige published K | K=11.2 copper / 17.4 aluminium at fixed 127°F (53°C); no additional PF/X term is inserted into Paige's published equation | Minimum size, check, maximum distance |
| Omni published copper | 0.0168 Ω·mm²/m at 20°C, α=0.00404/°C; copper only, 2-wire path factor or √3 balanced three-phase factor | Minimum size, check, maximum distance |
| Manufacturer manual R/X | Enter actual per-conductor R and X in Ω/1000 ft; uses the R cosφ + X sinφ approximate equation | Existing conductor check, maximum distance |

The default remains ZemTools IACS. Paige's reference temperature and K constants are locked in its profile; Omni's aluminium option is disabled because the cited article does not publish a numerical aluminium reference; temperature and construction assumptions from the default model are not silently applied to those competitor profiles.

Manual R/X mode cannot perform a valid minimum-size search from a single impedance pair: candidate-specific impedance changes with conductor size and construction. It therefore only checks the selected conductor or inverts its drop for maximum distance. This reproduces the published impedance calculation form used in cable tools, but it is not the Southwire Re³ cable library, installation selector or NEC ampacity calculation. Those require actual product impedance tables and licensed/traceable standards data.


### Per-conductor manufacturer impedance table — added 20 November 2026

The manual manufacturer R/X profile now supports two distinct input workflows:

1. **Single selected-conductor pair:** enter one conductor's R and X values to calculate voltage drop or maximum one-way distance for that selected size. It still cannot infer other conductor sizes from one R/X pair.
2. **Per-size manufacturer table:** paste rows in `conductor size, resistance, reactance` form, with R and X in Ω/1000 ft. The calculator validates each size against the active AWG/KCMIL or metric list, rejects duplicates and malformed values, and uses the matching row for each candidate.

The new minimum-size task means **the smallest passing conductor among the sizes actually present in the supplied table**. Sizes omitted from the table are not inferred or evaluated; the UI and result explanation make this limitation explicit. Fixed-conductor check and maximum-distance modes use that same selected conductor's row, and the inverse calculation closes back to the entered voltage-drop target.

This materially narrows the Southwire-style data-workflow gap by allowing actual cable-specific manufacturer impedance values to drive candidate selection, without bundling or copying a proprietary product database. The data is user supplied and not verified by ZemTools. Values must represent the actual conductor size, operating temperature, installation arrangement and system frequency; no extra material/temperature/construction correction is applied. This still does **not** add product-library coverage, NEC ampacity, installation derating, OCPD or code compliance.

Regression coverage added for table-driven minimum listed-size selection, fixed-size calculation using the correct row, maximum-distance inverse closure, duplicate/unsupported/malformed row rejection, and preservation of the leading-PF voltage-rise warning. CI status for the new page/test commits is pending until the fresh workflow finishes.


### Manufacturer R/X table file import — 20 November 2026

The per-size manual impedance workflow now supports direct import of manufacturer data files in addition to paste-in text:
- CSV import and tab-separated text import are supported, including quoted header/fields and a UTF-8 BOM.
- A blank CSV template can be downloaded with the expected `Size,Resistance,Reactance` header.
- Import is limited to 256 KB, and the calculator continues to validate every row against the selected AWG/KCMIL or metric conductor list. Duplicate sizes, unsupported sizes, malformed quoted fields and invalid R/X values remain errors rather than being silently accepted.
- The uploaded values are copied into the editable table; users must confirm units, conductor-size standard, operating temperature and frequency against the actual cable datasheet. The calculator does not verify the file's source or infer missing cable sizes.
- The table-based minimum result remains limited to the sizes actually supplied. This improves the practical workflow for using verified product-specific data but is not a bundled cable product library and does not add Southwire Re³ ampacity/installation/code parity.

Automated browser checks added for template download, CSV import/calculation, UTF-8 BOM + quoted TSV import, and the file-size limit. The implementation remains on PR #122 and must pass fresh CI before this extension is marked validated.


### Metric manufacturer impedance units — 20 November 2026

The manual R/X workflow now lets the user choose **Ω / 1000 ft** or **Ω / km** for both single-conductor values and per-size tables. Imported CSV/TSV and pasted rows use the selected unit, and the result assumptions report the source unit plus the normalized internal Ω / 1000 ft values. The conversion is based on 1000 ft = 304.8 m = 0.3048 km, so an Ω/km value is multiplied by 0.3048 before calculation.

A regression fixture compares equivalent R/X values expressed in both unit systems and requires the same displayed voltage drop. This is a workflow improvement for metric cable datasheets; it does not validate the source manufacturer's data or change the simplified steady-load impedance model. Fresh CI for the latest commit is required before marking the feature as verified.


### R/X unit selector visibility regression — 20 November 2026

The first CI run after adding the Ω/km selector exposed a UI-state defect: the shared input-unit control had been nested inside the single-pair-only field group. Selecting table mode hid the selector, so every table-mode fixture timed out while trying to select its units. The 20-case published-equation benchmark and the existing single-pair checks still passed in that run, while 11 table/workflow checks failed at the hidden control before their calculations ran.

The selector has been moved to the common manual-impedance section, above the single-pair/table conditional panels. Both modes now use the same selected unit and normalize inputs to Ω/1000 ft. Fresh Foundation and isolated-preview workflows were started on the correction commit; this note records the diagnosis/fix, not a passing rerun.


## One-screen voltage-drop selection + manual ampacity cross-check — 21 November 2026

The Find Minimum Size workflow has been improved so a user can keep the ampacity comparison visible on the same result screen without turning user-supplied values into an automatic wire-selection rule.

- The minimum candidate is selected **only** by the chosen voltage-drop model and its supported conductor list.
- When the user supplies a traceable source, confirms that the entered figures are final allowable per-conductor values, and enters a material-matched table, the selected voltage-drop candidate is checked against its row when one exists.
- If the selected candidate's supplied ampacity is lower than modeled current per set, the result keeps the voltage-drop candidate and explicitly reports the ampacity cross-check failure. It does not silently upsize to another conductor.
- If no table row exists for the selected conductor, the result states that the manual ampacity comparison is unavailable for that size.
- The adjacent candidate comparison labels each user-provided ampacity value as a separate, unverified comparison. It does not state or imply that another size is code-compliant or safe.
- The copied calculation summary now expressly records that the ampacity table never automatically selects or upsizes a conductor.
- The code keeps source-reference, final-allowable-value confirmation, duplicate/invalid-row, supported-size and material-matching validation.

This is a workflow improvement over the former two-step process (find a voltage-drop size, then switch to selected-conductor check). It remains **manual data comparison only**. ZemTools does not verify licensing, adopted code edition/AHJ, the source's applicability, installation corrections, terminal limits, protection or grounding.

Regression changes:
- Replaced the Find-mode blanket block with a test proving that the 120 V / 20 A / 100 ft / copper / 75°C / solid / 3% case keeps the 8 AWG voltage-drop candidate while reporting a user-supplied 15 A-per-conductor rating as a fail against 20 A per set; the 6 AWG row does not trigger automatic upsizing.
- Added a missing-row case proving the 8 AWG candidate remains selected when the supplied table omits 8 AWG, with an explicit “no supplied value” result.
- Copy-summary regression now verifies the no-auto-upsize disclosure.
- Browser suite now contains **72 checks**. The latest Foundation Check #1531 is still running against head `93dfcf675d7d5dc420a9f1efb69ba98e31000621`; do not report the new tests as CI-passed until the dedicated Wire Size step and full workflow complete.
- Cloudflare Pages review deployment for test head `93dfcf675d7d5dc420a9f1efb69ba98e31000621` completed successfully at `https://37b7d45c.zemtools-review.pages.dev`. This is a preview only; the PR Worker preview validation run is pending.
- Prior PR Worker preview validation for the earlier head passed Wire Size browser checks and its Lighthouse thresholds: mobile performance 84, accessibility 96, best practices 100, SEO 100; desktop 100 in all four categories. The same workflow later failed on an unrelated Raised Bed Soil page Lighthouse gate (mobile Best Practices 77 and SEO 88), so the overall workflow was not green. No other page's gates were weakened or changed.
- PR #122 remains open/draft. No merge, main-branch update or production deployment is authorized.
