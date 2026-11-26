# Significant Figures Explanation UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Add accessible digit-by-digit significant-figure classification and transparent step-by-step precision explanations to the existing Significant Figures Calculator.

**Architecture:** Extend the existing shared engine additively with source-string digit analysis and structured explanation data. Keep calculation math in the existing Decimal.js clone; the page renders structured output with safe DOM APIs and preserves current controls/contracts.

**Tech Stack:** Vanilla JavaScript, existing Decimal.js v10.6.0 vendor, Node .mjs engine tests, existing Playwright browser regression tests and Foundation Check workflow.

**Spec:** docs/specs/significant-figures-explanation-ui.md

## Global Constraints

- Scope only significant-figures-engine.js, calculator/index.html, their existing tests, and the canonical project log.
- Preserve engine contractVersion: 1, current mode IDs and calculation policy (40-digit division precision, HALF_UP).
- Keep ambiguous integer trailing zeros explicit; do not guess.
- No added dependency; no untrusted HTML insertion.
- Do not edit locked calculators, shared navigation, main, DNS, production workflows or live deployment.
- Every production behavior follows a test-first RED → GREEN cycle.

## Review Focus

1. Ambiguous whole-number trailing zeros: display ambiguity, not an invented count — test 1200, 1200., 1.200e3.
2. Scientific notation and signs/grouping: exponent digits and punctuation are not coefficient significant digits — test -0.03040e2 and 1,234.50.
3. Exact decimal explanations: no binary floating-point artifacts in raw results — test 100.0 - 99.9 and repeating 1/7.
4. Rounding carry/ties: explain the same HALF_UP result the engine returns — test 1.25, -1.25, 9.996.
5. UI safety/accessibility/responsiveness: special characters remain text, labels work without color, and narrow viewports do not overflow — browser tests.

---

### Task 1: Engine digit-classification API

**Files:**
- Modify: significant-figures-engine.js
- Test: tests/significant-figures-engine.test.mjs

**Interfaces:**
- Produces additive export analyzeDigits(raw: string) -> { raw: string, ambiguous: boolean, significantCount: number|null, tokens: Array<{char: string, index: number, kind: string, explanation: string}> }
- Token kinds: significant, leading-zero, ambiguous-trailing-zero, syntax, exponent. Exponent digits use exponent; punctuation/sign/decimal/grouping/exponent marker use syntax.
- Does not replace or change significantCount, calculate, or execute existing contracts.

- [ ] **Step 1: Write failing unit tests** for 0.004560, 1002, 1200, 1200., 1.200e3, -0.03040e2, and grouped input. Assert character indexes, token classes, ambiguity flag and count/null.
- [ ] **Step 2: Run RED**: node tests/significant-figures-engine.test.mjs. Expected: new API missing / assertions fail for the intended missing behavior.
- [ ] **Step 3: Implement minimal analyzeDigits(raw)** using original string syntax and existing parser validation; no arithmetic or page code in this task.
- [ ] **Step 4: Run GREEN**: same unit command; expected all engine tests pass.
- [ ] **Step 5: Run existing engine suite** and inspect diff for unchanged contract behavior.

### Task 2: Structured calculation explanations

**Files:**
- Modify: significant-figures-engine.js
- Test: tests/significant-figures-engine.test.mjs

**Interfaces:**
- Add explanation only to successful calculate() results. Shape: {kind, rule, steps: string[], operands?: Array<{raw, significantCount, decimalPlaces?}>, rawResult?: string, limitingPrecision?: string, rounding?: string, divisionNote?: string}.
- Keep existing fields ok,value,subtitle,fullPrecision,count unchanged.

- [ ] **Step 1: Write failing tests** for count and round explanation, addition decimal-place limiter, multiplication significant-figure limiter, exact terminating division, and repeating division precision note.
- [ ] **Step 2: Run RED** with node tests/significant-figures-engine.test.mjs; confirm failures are missing explanation fields/content.
- [ ] **Step 3: Add explanation assembly** from values already calculated in Decimal.js; reuse existing raw/rounded values and avoid recalculating through Number.
- [ ] **Step 4: Run GREEN** and full engine unit suite.
- [ ] **Step 5: Check public execute() response** carries additive explanation without changing contract version.

### Task 3: Accessible digit visualization UI

**Files:**
- Modify: calculator/index.html
- Test: tests/significant-figures.browser.mjs

**Interfaces:**
- Add one result-panel section with stable IDs digitBreakdown, digitLegend, calculationSteps.
- Render tokens by creating text nodes/spans and assigning textContent; set semantic class and accessible label per token.
- Use a visually hidden text summary so color is not the only indication.

- [ ] **Step 1: Write failing browser tests** for successful Count/Round analysis, ambiguity warning, scientific exponent labeling, and no result breakdown on invalid input.
- [ ] **Step 2: Run RED** against the isolated preview via existing browser script; expected missing elements/labels.
- [ ] **Step 3: Implement minimal result markup, CSS and render helpers** in calculator/index.html; preserve all current IDs and mode behavior.
- [ ] **Step 4: Run GREEN** against preview; verify labels and no unsafe markup rendering.
- [ ] **Step 5: Add mobile viewport and keyboard checks** to the existing browser test; verify no horizontal overflow at 320px and Enter still calculates.

### Task 4: Operation step-by-step panels

**Files:**
- Modify: calculator/index.html
- Test: tests/significant-figures.browser.mjs

- [ ] **Step 1: Add failing browser assertions** for Add/Subtract and Multiply/Divide showing raw result, rule, limiting precision and final result.
- [ ] **Step 2: Run RED** on preview and capture expected missing panel content.
- [ ] **Step 3: Render engine explanation steps** as an ordered list using text-only DOM APIs; include explicit 40-digit label for repeating division.
- [ ] **Step 4: Run GREEN** and confirm mode changes/clear/error states reset both panels.
- [ ] **Step 5: Verify desktop/mobile accessibility and focus order**.

### Task 5: Full validation and staged review

**Files:**
- Modify only as required: docs/ZEMTOOLS_PROJECT_LOG.md, PR metadata if needed.

- [ ] **Step 1: Run full Foundation Check** on feature branch; record run URL and final status.
- [ ] **Step 2: Run Significant Figures browser regression against Cloudflare review preview**; record desktop/mobile results.
- [ ] **Step 3: Re-read the complete diff**; confirm no locked calculator, production config, DNS, or main branch changes.
- [ ] **Step 4: Update canonical project log** with commit, checks, preview URL, known limitations.
- [ ] **Step 5: Keep PR draft/open for user review.** Do not merge or deploy without explicit approval.

## Execution Handoff

This is a multi-task, interface-dependent feature with regression and production risk; use the native staged workflow, committing each verified TDD slice to the isolated branch. Review the plan/spec before source implementation begins.
