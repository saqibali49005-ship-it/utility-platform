# Significant Figures Calculator Final Polish — Implementation Plan

> **For agentic workers:** Use a focused GitHub-only implementation on the existing PR #151 branch. Execute each task test-first and keep PR #151 OPEN / DRAFT / UNMERGED.

**Goal:** Finish high-value usability, accessibility and responsive gaps in the current Significant Figures Calculator without changing its calculation conventions.

**Architecture:** Keep the current HTML/CSS/vanilla-JS page adapter and separate precision engines. Apply small presentation-layer changes to tab semantics, FAQ state and the responsive Batch Analysis rendering. Add end-to-end Playwright regressions before changing the page.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js, Playwright, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-04-significant-figures-final-polish-design.md`

## Global Constraints
- Work only on `audit/sigfig-top3-live-fixtures-2026-12-03` (PR #151).
- Preserve measured-vs-exact semantics, ambiguous-input review gates, 210-digit expression working precision, HALF_UP convention and existing history/share privacy behavior.
- No Cloudflare services, deployment, preview, DNS, main/live edits or locked calculator edits.
- Keep PR #151 OPEN / DRAFT / UNMERGED.

## Review Focus
- Arrow/Home/End keys must keep focus and selected tab synchronized and never select a hidden panel.
- Mouse activation and programmatic mode changes (examples/history) must update roving tabindex and `aria-labelledby`.
- Mobile Batch Analysis must show the input text and field labels without horizontal overflow or losing optional rounded results.
- FAQ expanded state must remain synchronized with actual answer visibility.
- Explicit scientific notation must count the mantissa digits only; ambiguous `1200` must remain unresolved.

---

### Task 1: Accessible calculator tabs and FAQ accordion

**Files:**
- Modify: `tests/significant-figures.browser.mjs`
- Modify: `calculator/index.html`

**Interfaces:**
- Mode buttons remain `[data-mode]` with `role=tab`; the tab panel uses `#calculatorModePanel`.
- FAQ buttons control the adjacent answer element through `aria-controls` and `aria-expanded`.

- [ ] Add browser tests for initial roving tabindex, arrow-key cycling, Home/End navigation, selected-panel labelling and FAQ expanded state.
- [ ] Run the test-only commit and confirm the new checks fail for the expected missing semantics.
- [ ] Add stable IDs, `aria-controls`, `aria-labelledby`, one active `tabindex=0`, inactive `tabindex=-1`, and ArrowLeft/ArrowRight/Home/End handling.
- [ ] Synchronize FAQ button `aria-expanded` with the existing open/closed class.
- [ ] Run the full isolated browser and engine suites.

### Task 2: Preserve Batch Analysis context on mobile

**Files:**
- Modify: `tests/significant-figures.browser.mjs`
- Modify: `calculator/index.html`

**Interfaces:**
- `renderBatchResults(result)` remains responsible for creating result rows.
- Each data cell receives its matching visible mobile label through `data-label`.

- [ ] Add a browser test that runs Batch Analysis at 320px, checks input/status/significant-figure/optional-rounding values remain visible with labels, and asserts no horizontal document overflow.
- [ ] Run the test-only commit and confirm the mobile regression fails because the current layout hides the input column.
- [ ] Update the responsive row layout and label rendering; do not discard or alter source values.
- [ ] Run the full isolated browser and engine suites.

### Task 3: Precision examples and standalone arithmetic regressions

**Files:**
- Modify: `tests/significant-figures.browser.mjs`
- Modify: `calculator/index.html`

- [ ] Add the explicit Count example `1.200e3` (4 significant figures) beside ambiguous `1200`.
- [ ] Add browser regressions for the example, standalone subtraction `12.11 - 0.3 → 11.8`, and standalone division `1.00 / 3.0 → 0.33`.
- [ ] Confirm the quick-example test fails before adding the example control; verify arithmetic expectations against the existing engine before changing page code.
- [ ] Add the control only; do not change precision semantics.
- [ ] Run the full isolated browser and engine suites.

### Task 4: Final evidence and checkpoint

**Files:**
- Modify: `docs/ZEMTOOLS_PROJECT_LOG.md`
- Modify: Dropbox Paper `ZT-CORE-2026 — ZemTools Master Plan`

- [ ] Verify the latest exact-head GitHub Actions run, all jobs and artifact upload.
- [ ] Review the branch changes independently and record any remaining limits (including Pearson consent-gated fixtures and absent human visual sign-off).
- [ ] Append the final state, commit SHA, run ID, test counts, PR state and next exact resume point to the Project Log.
- [ ] Re-read and verify the Project Log update.
- [ ] Add the corresponding Master Plan revision and read it back to verify the revision and checkpoint.

## Verification
- GitHub Actions workflow: `.github/workflows/significant-figures-isolated.yml`
- Engine: `node tests/significant-figures-engine.test.mjs`
- Browser: `node tests/significant-figures.browser.mjs`
- Competitor evidence: `node tests/significant-figures-competitor-parity.mjs`
