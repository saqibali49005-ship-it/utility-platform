# ZT-CORE-2026 — Historical Source Map (Private)

**Status:** Evidence reconstruction in progress  
**Inventory date:** 2026-11-24  
**Source repository:** `saqibali49005-ship-it/utility-platform`  
**Working branch:** `docs/historical-source-map-2026-11-24`  
**Scope:** Private archive index; do not copy this file into the public repository without sanitization.

## Evidence scope and method

GitHub API first-pass pagination returned 1,414 commit records (Sep 15–Nov 23, 2026), 168 branches, and 126 PR records for this repository. The public repository separately returned 31 commits, 9 branches, and 9 PRs. Counts are point-in-time API results, not proof of all local, deleted/unreachable, chat, cloud, or external records.

Master Plan `docs/ZEMTOOLS_PROJECT_LOG.md` is 5,774 lines / 843,562 characters at this retrieval and remains the canonical governance and handover document. This source map is a supplemental archive index, not a replacement or competing master plan.

## Chronological evidence anchors

| Period | Evidence anchor | What it establishes | Verification |
|---|---|---|---|
| Sep 15–20 | Earliest private Git commit-list records; many `backup/*`, `restore-point*`, `final-audit*`, `rebuild-four-tools*`, `visual-polish` branches | Early website reconstruction, visual/layout baselines, tool/header/footer work, recovery points and snapshots | Commit metadata and branch names verified; branch contents/diffs still need per-source inspection |
| Sep 17 | PR #1–4 era: header standardization, master header sync, rebuild four calculator pages | Early page rebuild and shared-header workflow | PR titles/status verified; implementation details require diff/source review |
| Sep 19–20 | Backup branches, category/header restore points, final audit snapshots | Preservation/recovery checkpoints before later edits | Branch names verified; contents not yet exported |
| Nov 9–12 | PRs #6–27 and branches around calculator validation, branding, analytics, SEO and navigation | Foundation of current utility platform; input validation, formula/rounding corrections, SEO content, GA4 and accessibility | PR metadata/titles/status verified; commit-by-commit chronology remains to be generated |
| Nov 13–15 | performance branches, AdSense/ads.txt/privacy, GA4, header/footer deployments, Foundation/browser CI, project-memory creation | Performance, ads-policy, analytics, shared UI, automated regression and project governance milestones | PRs/branches and Master Plan entries verified; release/deployment evidence to be cross-linked |
| Nov 16–19 | research branches (keyword, Deck Joist, Mulch, cross-category), privacy-safe analytics, experiments (Spreader, Tea, Raised Bed), index/SEO records | Opportunity screening and focused candidate experiments; not every candidate necessarily shipped | Branch/PR titles verified; classify merged vs preview-only/no-build from exact records |
| Nov 20–22 | Wire Size Option A, Time parity, Business Hours topic-cluster work, Sourdough research/workbench, competitor gate | Deeper calculator workflows, benchmark research, user scope boundaries and validation | PR #118–125 and related branches reviewed at metadata level; individual test/source evidence to inspect |
| Nov 23–24 | public repository cost-aware CI, Time/Business Hours source sync, root-relative nav, Math & Science hub, AdSense audit, public-main operating switch | Public-first development governance and latest quality/SEO checkpoints | Public PR #1/#8 merged; #2/#7 open, #9 closed redundant; Master Plan recent checkpoint fetched |

## Topic clusters for detailed reconstruction

### A. Site foundation / shared UI / navigation
Relevant private branches include `backup/*`, `rebuild-four-tools*`, `unified-header-footer-2026-11-14`, `professional-header-system`, `preview/*header*`, `fix/related-tool-root-links-2026-11-15`, `fix/fence-calculator-menu-toggle`, `fix/home-search-suggestions-overflow-2026-11-15`, `fix/firefox-home-header-visibility-2026-11-18`, and `fix/root-relative-navigation-checkpoint-2026-11-24`.
Need: compare snapshots/commits, distinguish preview from merged/live release, record mobile/desktop regression evidence, and retain rollback checkpoints.

### B. Calculator logic, QA and locked benchmarks
PR themes include Conduit Fill (#18), Wire Size (#17/#59/#122 and later public PR #2), Fence (#7/#10/#16/#68), Gravel (#11/#20/#61), Paint (#22/#24/#62), Business Hours (#14/#23/#63/#125), Time (#25/#60/#89/#124), Pilot Hole (#26), Duplicate Line Remover (#12/#82), Significant Figures (#13), and broad browser regression (#80).
Locked benchmark pages per current Master Plan: Wire Size, Time Calculator, Business Hours Calculator. Historical evidence is archive-only; do not reopen implementation without explicit unlock and benchmark evidence.

### C. SEO / indexing / search-intent
Branch/PR themes: title/meta refresh (#9), snippets/root links (#36), sitemap lastmod (#28), Fence/Gravel/Time/Wire content (#10/#11/#59/#60/#68), Deck Joist query ownership (#115–117), keyword strategy and indexing checkpoints (#98–103/#107/#111), Math & Science hub work (public commits in Master Plan), and latest AdSense low-value audit.
Need: attach date-range/country filters and raw report snapshots; respect standing Pakistan exclusion in analytics; distinguish pre-release data from post-release measurement.

### D. Analytics / privacy / monetization
PR themes: GA4 install/privacy (#19), tool events (#33/#34/#106), Mixpanel privacy (#31/#93), GA4 preview-host handling (#95), AdSense snippet/scripts/ads.txt/privacy (#64–66/#78), site ownership and low-value-content audit. Account/billing/security evidence stays private; public notes must be sanitized.

### E. New-tool opportunity research and experiments
Branches include `research/*`, `experiment/tea-outturn-calculator-2026-11-18`, `feat/mulch-project-planner-preview-2026-11-16`, `feat/raised-bed-soil-mix-calculator`, `feat/spreader-calibration-preview`, `feature/sourdough-calculator-phase1-2026-11-19`, and related PRs #90/#92/#112/#113/#118/#119.
Need: label each as research-only, preview, merged, released, postponed, rejected/no-build; recover research sources and avoid claiming every experiment became a production tool.

### F. Governance / operational process / Superpowers-era work
Branch names include `docs/zemtools-project-memory-2026-11-15`, `docs/zemtools-master-workflow`, `docs/zemtools-one-dollar-operating-plan-2026-11-21`, `docs/competitor-gate-override-lock-2026-11-20`, `docs/production-deploy-handover-2026-11-15`, `docs/2026-11-17-zero-paid-policy`, `automation/chat-approved-auto-deploy`, and `chore/cloudflare-deploy-pipeline`.
Need: inspect content and exact merge/release state; preserve user's approval gates, cost policy, public-main switch, PR workflow, “Rule Green” definition and project handover instructions.

## PR state snapshot for source review

Private PRs returned: #1–127 range represented by 126 PR objects (numbering includes gaps). Public PRs: #1–9.
High-value recent state:
- Private #125 Business Hours: merged; #124 Time parity: merged; #122 Wire Size Option A: merged.
- Private #127 preview mirror: open; #126 catalog fallback: open; #123 one-dollar plan: open; #121 competitor gate: open; #120 Sourdough handover: open; #119 Sourdough workbench: open; #111 ranking framework: open.
- Public #1 cost-aware CI: merged; #8 Time/Business Hours sync: merged; #2 Wire Size transfer: open/draft; #7 validation-only: open; #9 root-relative navigation: closed, not merged, redundant after public-main patch.
Statuses are point-in-time and should be refreshed before any release or archive deletion.

## Backup branches: preservation requirement

Private branch inventory includes numerous explicit backup/restore/final-audit branches, e.g. `backup/final-audit-archive-2026-09-17` (if exact branch exists, verify exact spelling), `backup/final-audit-2026-09-17`, `backup/pre-visual-polish-2026-09-17`, `backup-before-utility-platform-restore`, `backup-homepage-foundation-2026-09-18`, `checkpoint-after-deep-audit-20260919`, `final-audit-archive`, `final-audit-lock*`, and `restore-point-2026-09-20-category-header`.
Treat each as a source artifact until inspected. Do not delete, force-update, or prune these branches during consolidation.

## Completeness matrix

| Source class | First pass | Next action |
|---|---|---|
| Public/private commit collections | API pages paginated | Generate topic chronology + merge ancestry |
| Branches | Names/counts paginated | Fetch each relevant branch head and compare unique commits/tree |
| PRs | Metadata/counts paginated | Retrieve bodies, changed-file lists, commit lists, checks, merge status |
| Issues | First page only; API endpoint mixes PRs and issues | Continue pagination; separate issue records and extract attachments/comments |
| Tags/releases | Releases endpoint returned 0; tags endpoint unavailable via current fetch route | Retry through supported GitHub action/API; record no tags only if verified |
| Workflows/runs/artifacts | Workflow-list route rejected by connector fetch allowlist | Use dedicated GitHub Actions tools where available; inventory run artifacts |
| Repository file trees | Not complete | Snapshot default branches and important backup/branch trees |
| Master Plan | Fully fetched in one call and appended with checkpoint | Produce dated/sectioned history extraction, preserve raw file |
| Dropbox | Connected, empty root/search | Exact backup folder creation needs a separate confirmed mutation; archive upload pending |
| ChatGPT historical conversations / Superpowers traces | Not fully accessible through repository connector | Search available conversation memory/files; mark unavailable sources honestly |

## Next safe work

1. Fetch private PR #1–127 bodies and per-PR commits/changed files in batches; group by topic and release state.
2. Inspect old backup/restore branch trees and exact file snapshots; make a manifest with original refs and SHA.
3. Export the private Master Plan raw version and the public-safe history, plus sanitized repo snapshots. Preserve commit histories as separate immutable exports, not a wholesale public-history rewrite.
4. Calculate archive size; secret-scan and privacy-screen historical objects before any upload or public inclusion.
5. Prepare Dropbox folder structure only after confirming exact paths and creating it with the user's explicit confirmation. Then upload, hash/verify, and create mobile-readable Markdown/PDF backups.
6. Update both public-safe and private records with exact commit SHAs, artifact names, checksums and completion status.

**No archive, cloud upload, repo merge, source rewiring, production deployment, DNS change, or branch deletion has occurred in this phase.**
