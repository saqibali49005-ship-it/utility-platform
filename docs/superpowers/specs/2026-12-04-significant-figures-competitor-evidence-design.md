# Significant Figures — Competitor Evidence Expansion Design

**Date:** 2026-12-04
**Branch:** `audit/sigfig-top3-live-fixtures-2026-12-03`
**PR:** #151 (keep draft / open / unmerged)

## Intent
Move the next competitive-improvement phase forward by measuring the remaining standalone arithmetic, notation and rounding gaps against the same inputs on Omni Calculator and SigFigCalculator.com. Capture the precision trace (unrounded intermediate/result, reported answer, significant figures and decimal places) where the competitor UI exposes it. Pearson remains strictly consent-gated.

## Current evidence
- Omni Calculator and SigFigCalculator.com load and have confirmed Count, Round, Multiply, Addition and Mixed-expression fixtures.
- Omni's visible result region exposes decimal/scientific/E notation, significant-figure count and decimals; its step-by-step disclosure exists but was not expanded for the current shared fixtures.
- SigFigCalculator.com's visible `#resultDiv` exposes raw intermediate(s), final answer, significant figures, decimal places and scientific notation.
- Pearson's page can load, but OneTrust consent overlay has blocked interaction in the latest evidence run. No consent action is authorized.

## Goals
- Capture standalone subtraction: `12.11 - 0.3 → 11.8`.
- Capture standalone division: `1.00 / 3.0 → 0.33`.
- Compare ambiguous whole-number `1200` with explicit `1.200e3` without assuming competitor policy; report the observed count/warning verbatim.
- Compare a carry boundary (`9.996` to 3 significant figures) and a negative HALF_UP tie (`-1.25` to 2 significant figures).
- Store output-region text and structured trace snippets, not just generic page-text matches.
- When Pearson is naturally unobstructed, inspect available arithmetic controls first and run only cases supported by visible controls and built-in operation model. Never accept/reject/force-dismiss consent.

## Non-goals
- Do not change the calculator engine or production page in this evidence-only batch.
- Do not infer a competitor result if it is missing, consent-gated, blocked, or not supported.
- Do not claim complete feature parity, competitor victory or search-ranking improvement from a fixture batch.

## Approaches
1. Add broad assertions to the ZemTools unit/browser suite — rejected for competitor-specific dynamic UI because external markup and access gates could make routine CI brittle.
2. Extend the existing competitor browser probe to record narrowly scoped result regions and per-fixture outcomes, retaining inconclusive / unsupported / consent-required statuses — selected because it reuses the established GitHub Actions evidence path and avoids converting third-party variability into false test failures.
3. Change the ZemTools calculation engine before collecting evidence — rejected because no new calculator defect has been demonstrated; first establish whether a real parity gap exists.

## Constraints
- GitHub Actions + Playwright only; no Cloudflare services or deployment.
- Main/live, production, DNS and locked Wire Size / Time / Business Hours pages remain untouched.
- PR #151 stays OPEN / DRAFT / UNMERGED.
