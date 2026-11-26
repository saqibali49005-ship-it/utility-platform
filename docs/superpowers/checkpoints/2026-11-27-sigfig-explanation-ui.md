# ZemTools checkpoint — Significant Figures explanation UI (2026-11-27)

- User approved the digit-by-digit visualization and operation-wise step-by-step explanation design.
- Scope is only Significant Figures Calculator, its shared engine and tests. Locked Wire Size Calculator, Time Calculator and Business Hours Calculator are excluded.
- Specification: docs/specs/significant-figures-explanation-ui.md
- Implementation plan: docs/superpowers/plans/2026-11-27-significant-figures-explanation.md
- Branch: feature/sigfig-explanation-plan-2026-11-27
- Draft PR: #136, stacked on draft PR #135. Documentation-only so far; no feature source code written in this checkpoint.
- TDD gate: write a focused failing test, run it and observe expected RED, then implement the smallest change and verify GREEN. Full Foundation Check and browser preview required.
- Staging guard: no merge, main push, production deploy, DNS or live-site modification without explicit approval. Avoid writes to main because its current push workflow can trigger production deployment.
- During checkpoint creation, the large project log file was restored byte-for-byte from the parent branch after detecting line-boundary formatting damage. This checkpoint is kept in this standalone file; do not treat the canonical project log as having been appended in this commit.
