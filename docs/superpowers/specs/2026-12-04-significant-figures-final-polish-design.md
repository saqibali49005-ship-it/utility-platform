# Significant Figures Calculator — Final Polish Design

**Date:** 2026-12-04
**Scope:** The existing Significant Figures page only, on the isolated PR #151 audit branch.

## Intent
Finish the page's current feature set by removing the final high-value usability and accessibility gaps. Improve confidence for learners and make mobile Batch Analysis practical without changing the underlying significant-figure rules.

## Goals
- Make the six calculator modes a correct keyboard-operable tab set with one tab stop, arrow/Home/End navigation, and a labelled tab panel.
- Expose FAQ expanded/collapsed state and answer relationships to assistive technology.
- Preserve every Batch Analysis row value on narrow screens, including the source measurement, with visible field labels.
- Add a quick Count example that contrasts ambiguous `1200` with explicit `1.200e3`.
- Add regression coverage for standalone subtraction, division, and the quick precision-notation example.

## Non-goals
- No new arithmetic convention, parser behavior, engine rewrite, new persistence, cookies, analytics or server-side calculation.
- No global header/footer or other calculator changes.
- No claim that external competitor parity or rankings are complete.

## Approaches considered
1. Rewrite the calculator page and presentation layer — rejected because it risks regressions across a page that already has a broad, passing precision suite.
2. Make focused semantic/accessibility and mobile-layout changes, driven by browser regressions — selected because each change addresses an observable gap and preserves established calculation behavior.
3. Add more calculation modes/features — deferred; breadth is already strong and the remaining work is polish and verification.

## Constraints
- Preserve Decimal.js working precision and existing HALF_UP classroom convention.
- Keep ambiguous measured integer trailing zeros as Review required; do not infer precision.
- Use GitHub Actions and Playwright only. Do not invoke Cloudflare services.
- Keep PR #151 open/draft/unmerged; never modify main/live, production, DNS or locked calculators.

## Success criteria
- Automated tests verify tab keyboard behavior, ARIA state, FAQ state, mobile Batch Analysis labels and preserved inputs, explicit scientific-notation example, subtraction and division outputs.
- Exact-head engine and browser suites pass; competitor discovery artifact completes.
- Project Log and Dropbox Master Plan record the exact final checkpoint and any deferred verification.
