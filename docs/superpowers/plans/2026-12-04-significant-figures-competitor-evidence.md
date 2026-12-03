# Significant Figures Competitor Evidence Expansion — Implementation Plan

> **For agentic workers:** Continue on the existing PR #151 draft branch. Keep the implementation evidence-only until measured output identifies a specific product gap.

**Goal:** Extend the top-three comparison with direct subtraction, division, notation and rounding-boundary fixtures while preserving exact raw-to-reported precision traces.

**Architecture:** Extend the current Playwright competitor probe. Reuse its live navigation, result interactions and artifact output; add narrowly scoped output-region capture and per-fixture records. Do not change the calculator product or engine in this batch.

**Tech Stack:** Node.js, Playwright, existing GitHub Actions workflow.

**Spec:** `docs/superpowers/specs/2026-12-04-significant-figures-competitor-evidence-design.md`

## Global Constraints
- Target branch: `audit/sigfig-top3-live-fixtures-2026-12-03`; PR #151 remains OPEN / DRAFT / UNMERGED.
- GitHub Actions + Playwright only. Do not use Cloudflare services.
- Do not modify main/live, production, DNS or locked calculators.
- Never interact with a visible Pearson OneTrust consent overlay.
- Preserve `consent-required`, `unsupported` and `inconclusive` as distinct results; do not coerce them into PASS.
- No calculator product implementation changes until direct evidence identifies a concrete mismatch.

## Review Focus
- A stale result panel must not be mistaken for the current input's answer; verify the displayed input/expression matches the fixture.
- Repeating division may expose finite precision; record raw output and label rather than treating it as exact.
- `1200` may legitimately be interpreted differently by competitor conventions; capture the observed output instead of asserting a preferred count.
- HALF_UP negative ties and carry rounding must preserve the sign and trailing zeros in the reported answer.
- Pearson result capture must remain skipped whenever OneTrust is visible; only inspect supported controls if naturally unobstructed.

---

### Task 1: Extend Omni and SigFigCalculator fixtures

**Files:**
- Modify: `tests/significant-figures-competitor-parity.mjs`

**Interfaces:**
- Keep the current `runOmniFixture(name, input, precision, expected, matcher)` and `runSigFigFixture(name, input, selectedRadio, expected, matcher)` local helper contracts, extending result metadata as needed.
- Omni output should be captured from `[id="blockGroups.0-content"]` (fallback to visible result panel if its selector changes).
- SigFig output should be captured from `#resultDiv`.

- [ ] Add fixtures for subtraction `12.11 - 0.3 → 11.8`, division `1.00 / 3.0 → 0.33`, ambiguous count `1200`, explicit count `1.200e3`, carry rounding `9.996 → 10.0` (3 SF), and negative tie `-1.25 → -1.3` (2 SF).
- [ ] Record input echo, output-region excerpt, exact result contexts, raw/intermediate lines, significant figures, decimals and outcome for every fixture.
- [ ] For count `1200`, capture actual competitor behavior without assuming whether it warns or counts 2/4.
- [ ] Keep the competitor probe non-fatal for externally unsupported/inconclusive fixtures; preserve each exact outcome.

### Task 2: Pearson capability discovery under consent rules

**Files:**
- Modify: `tests/significant-figures-competitor-parity.mjs`

- [ ] If OneTrust overlay is visible, mark all arithmetic follow-ups `consent-required` and perform no interaction.
- [ ] Only if no overlay is visible, inspect the arithmetic mode's visible fields, operation selector/buttons and built-in examples.
- [ ] Run subtraction/division only when the observed controls support those operations; otherwise record `unsupported-by-visible-controls`.
- [ ] Record precision trace only if a visible result region presents it.

### Task 3: Verify evidence and decide whether product changes are warranted

**Files:**
- Modify: `docs/ZEMTOOLS_PROJECT_LOG.md` (after the evidence run)

- [ ] Run exact-head GitHub Actions and inspect the uploaded JSON artifact.
- [ ] Compare the competitor raw/final precision trace with current ZemTools browser/engine fixtures.
- [ ] Identify only evidence-backed product gaps; do not introduce feature changes from speculation.
- [ ] Record the exact current branch head, run ID, artifact ID, fixture matrix and next resume point.

## Verification
- Workflow: `.github/workflows/significant-figures-isolated.yml`
- Competitor evidence: `node tests/significant-figures-competitor-parity.mjs`
- Engine and browser suites remain required in the same exact-head Actions run.
