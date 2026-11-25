# Significant Figures Exact-Decimal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Correct decimal rounding, precision handling, and invalid-input acceptance in the Significant Figures calculator while preserving its shared-engine contract and existing page behavior.

**Architecture:** Keep the shared engine as the calculation boundary and retain the current `execute(request)` / `contractVersion: 1` interface. Introduce strict decimal-string parsing and exact decimal arithmetic behind the existing operations; preserve the user's source text separately from the arithmetic value so significant-zero intent is not lost. The implementation dependency is not yet approved: first compare a small custom decimal representation with Decimal.js in the current standalone-browser architecture, then choose based on verified delivery, size, license, and test results.

**Tech Stack:** Existing browser JavaScript shared engine; Node.js assertion-based unit tests; Playwright browser regression tests. Decimal.js v10.6.0 is a candidate only, not an approved dependency.

**Spec:** This plan records the user's confirmed policy and the current source-derived interface. It is the implementation spec until superseded by explicit user approval.

---

## Confirmed user policy

- Rounding convention: **half-up**; exact ties round away from zero (`1.25 → 1.3`, `-1.25 → -1.3` at 2 significant figures).
- Whole-number trailing zeros without a decimal point or exponent are **ambiguous**. Do not silently count them. Return a clear validation/ambiguity message with examples such as `1.2e3` (2 SF) and `1.200e3` (4 SF).
- User explicitly instructed: **do not modify production**. All implementation work must remain in an isolated branch and preview; no deployment, merge, DNS, or live-site changes without approval.

## Current source and interfaces inspected

- `significant-figures-engine.js` — shared UMD/browser global `ZemToolsSignificantFiguresEngine`; exports `execute`, `calculate`, `normalizeNumeric`, `significantCount`, `formatForSig`, `roundToSig`, `parseExpression`, `decimalPlacePosition`, and `roundAtDecimalPosition`.
- `tests/significant-figures-engine.test.mjs` — Node assertions; currently self-executing (not a package-script test suite).
- `tests/significant-figures.browser.mjs` — Playwright page-level regression tests; expects local preview at `http://127.0.0.1:4173/calculator/`.
- `calculator/index.html` — page adapter; preserve existing mode selectors, IDs, copy, canonical URL, accessibility and responsive behavior.
- `tool-engine-manifest.json` — records slug `significant-figures`, shared module path, browser global, and contract version 1.

The current engine converts input to JavaScript `Number`, strips every comma without validating grouping, and returns raw Number arithmetic in `fullPrecision`. These are the implementation causes to address. Do not change unrelated calculator engines or page routes.

## Global constraints

- Preserve `execute(request)` response envelope and `contractVersion: 1`, unless a backwards-compatible reason is demonstrated and explicitly approved.
- Keep existing public method names and existing successful behavior for valid, unambiguous inputs.
- No silent comma deletion; validate grouping before removing separators.
- No floating-point binary artifacts in user-facing precision output.
- No new dependency until the isolated browser-load/size/license check is complete and the choice is recorded.
- Do not claim unlimited precision: document a defined precision for non-terminating division.
- No code change before a failing regression test is observed (Superpowers TDD Red-Green-Refactor).
- Do not change the production branch, merge a PR, or deploy.

## Review focus

1. Decimal half-way ties for positive and negative values; use explicit exact-decimal fixtures.
2. Scientific notation and exponent shifts when determining decimal place precision.
3. Ambiguous integer trailing zeros (`1200`) versus explicit notation (`1200.`, `1.200e3`).
4. Correctly grouped versus malformed commas (`1,234.50` versus `1,2,3.4`).
5. Full-precision panel behavior for exact finite arithmetic and repeating division; label any finite precision cap honestly.

---

## File map

### Existing files to modify only after test-first implementation
- Modify: `significant-figures-engine.js` — strict decimal parsing, exact arithmetic, half-up rounding, output formatting, clear error classification.
- Modify: `tests/significant-figures-engine.test.mjs` — focused regression fixtures and contract checks.
- Modify: `tests/significant-figures.browser.mjs` — UI-level validation messages, displayed rounded results, precision panel, and existing interaction regression.
- Possibly modify: `calculator/index.html` — only if the existing adapter cannot render the new ambiguity/validation result without a small, scoped change. Do not redesign the page.
- Possibly add: `vendor/decimal.js` or an existing repository-approved local dependency location — only if Decimal.js is selected after the dependency evaluation task. Do not add package/build configuration without confirming the repository's current deployment and script conventions.
- Update: `tool-engine-manifest.json` only if its declared engine path/global/contract changes; expected to remain unchanged.
- Update: `docs/ZEMTOOLS_PROJECT_LOG.md` with each completed task, test evidence, preview and approval state.

### Plan-only artifact
- `docs/superpowers/plans/2026-11-25-significant-figures-exact-decimal.md`

---

## Test contract and expected cases

### Input parsing / counting
- `0.004560` → 4 SF (existing behavior preserved).
- `1.20e3` → 3 SF (explicit exponent preserves significant zeros).
- `1200` → ambiguity error, not an inferred count.
- `1200.` → 4 SF (explicit decimal point).
- `1,234.50` → accepted as 6 SF when commas use valid 3-digit grouping.
- `1,2,3.4`, `12,34`, or misplaced comma → invalid input, not normalized to another number.
- Empty input, multiple decimal points, exponent without digits, Infinity/NaN tokens → invalid input with stable user-facing error.

### Significant-digit rounding (half-up)
- `1.25`, 2 SF → `1.3`.
- `-1.25`, 2 SF → `-1.3`.
- `2.675`, 3 SF → `2.68`.
- `1.005`, 3 SF → `1.01`.
- `9.996`, 3 SF → `1.00e+1` (preserve requested significant zeros).
- `1e-200`, 2 SF → `1.0e-200`.
- Zero and signed zero must render consistently as `0`; do not invent significant zeros for zero unless a future explicit UX policy is approved.

### Addition/subtraction (round to coarsest decimal place)
- `12.11 + 18.0` → `30.1`.
- `1.2e3 + 1.2e3` → `2.4e+3` (nearest hundred).
- `1.2e3 + 12` → `1.2e+3` (nearest hundred).
- `1.2e3 - 1.3e3` → `-1e+2`.
- `100.0 - 99.9` → rounded `0.1`; raw/precision panel must not show `0.09999999999999432`.
- Exact cancellation → `0` with stable subtitle and no binary residue.

### Multiplication/division (fewest operand significant figures)
- `2.50 × 4.0` → `1.0e+1` (2 SF).
- `6.0 ÷ 2.0` → `3.0` (2 SF).
- `1 ÷ 3` → result `0.3` (1 SF); precision panel must be capped and explicitly identified as calculator precision, not mathematically exact.
- Division by zero remains rejected.
- Operand significant-zero ambiguity must be surfaced before calculating, not silently defaulted.

### Expression grammar
- Preserve supported operators `+`, `-`, `*`, `/`, and UI glyphs `×`, `÷`, `−`.
- Reject extra operators, parentheses, trailing tokens, malformed grouping, and invalid exponent syntax unless grammar is deliberately expanded in a separate approved task.
- Keep one binary operation only; do not add expression precedence/evaluation.

### Shared contract
- `execute({operation:"count", params:{number:"0.004560"}})` keeps current success envelope and `data.value`.
- Invalid input continues to use `{ok:false,error:{code:"INVALID_INPUT",message:...}}`.
- Existing consumers of the shared engine continue to work; run the repository's full available validation, not only new unit tests.

---

## Implementation tasks (TDD; no task may skip the observed RED)

### Task 1 — Dependency and browser-delivery decision
**Files:** no production file; add findings to this plan or project log.
- [ ] Inspect the actual hosting/deployment mechanism for the standalone engine script.
- [ ] Prototype (not commit to main) loading Decimal.js v10.6.0 locally and verify it works in browser without adding an unsupported build step.
- [ ] Measure minified/gzip transfer size using reproducible local tooling; verify license and offline/self-host requirements.
- [ ] Compare required operations and output-format preservation with a minimal custom decimal implementation.
- [ ] Record choice and reason. If dependency delivery cannot be verified, stop and request user decision rather than adding it.

### Task 2 — Strict numeric token parser and ambiguous-integer response
**Files:** engine + unit tests; adapter only if necessary.
- [ ] Add failing tests for valid grouped number, malformed comma groups, malformed decimal/exponent, and `1200` ambiguity.
- [ ] Run the unit test and verify each failure is the expected behavior failure.
- [ ] Implement parser returning normalized decimal digits, sign, scale/exponent and source precision metadata; do not reduce source text to Number.
- [ ] Implement explicit ambiguity detection for whole-number trailing zeros without decimal/exponent.
- [ ] Run unit tests and verify green; preserve valid existing inputs.

### Task 3 — Exact half-up significant-digit rounding
**Files:** engine + unit tests.
- [ ] Add failing positive/negative tie and binary-float-sensitive fixtures (`1.25`, `-1.25`, `2.675`, `1.005`, `9.996`).
- [ ] Verify RED.
- [ ] Implement half-up on decimal digit strings or selected decimal library, with ties away from zero and carry across exponent (e.g. `9.996 → 1.00e+1`).
- [ ] Preserve trailing zeros requested by target SF count.
- [ ] Verify GREEN and rerun existing unit assertions.

### Task 4 — Exact decimal arithmetic and precision metadata
**Files:** engine + unit tests.
- [ ] Add failing fixtures for addition/subtraction exact raw result, scientific notation decimal-place position, exact cancellation, multiplication, division, and repeating division.
- [ ] Verify RED.
- [ ] Implement exact finite decimal arithmetic and explicit significant/decimal-place rules.
- [ ] For repeating division, use a documented finite precision (proposed 40 significant digits) and label the precision panel as calculator precision; this cap is a proposal and must be approved/recorded before implementation.
- [ ] Verify GREEN; inspect all output fields, not only rounded display.

### Task 5 — Browser adapter and accessibility regression
**Files:** browser test; `calculator/index.html` only if required.
- [ ] Add failing browser checks for ambiguity message, malformed commas, half-up rounding, and precision-panel artifact.
- [ ] Verify the browser test fails for the expected visible behavior.
- [ ] Make the smallest adapter change; preserve canonical, title, mode tabs, IDs, labels, keyboard use and mobile layout.
- [ ] Verify all existing browser tests and new tests pass.

### Task 6 — Full validation and preview gate
**Files:** no further scope expansion.
- [ ] Run all available shared-engine/unit tests.
- [ ] Run existing and new Playwright browser tests against isolated preview.
- [ ] Run project foundation/build/SEO/route checks available in the repo.
- [ ] Test mobile and desktop; check console errors, calculation results, keyboard/accessibility and layout.
- [ ] Record exact commands, pass/fail counts, preview URL and changed files in project log.
- [ ] Open a draft PR for review only after evidence is complete; do not merge/deploy until the user explicitly approves.

## Stop conditions

- If an established calculator convention conflicts with half-up, document the discrepancy; do not silently change the user's chosen policy.
- If exact-decimal division precision, zero display, or parser handling cannot be implemented compatibly, pause and ask rather than broadening the scope.
- If any existing regression fails, report it and stop before release.
- Production remains untouched throughout.
