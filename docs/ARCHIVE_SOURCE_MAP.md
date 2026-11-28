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

Private branch inventory includes numerous explicit backup/restore/final-audit branches, e.g. `backup/final-audit-2026-09-17`, `backup/pre-visual-polish-2026-09-17`, `backup-before-utility-platform-restore`, `backup-homepage-foundation-2026-09-18`, `checkpoint-after-deep-audit-20260919`, `final-audit-archive`, `final-audit-lock*`, and `restore-point-2026-09-20-category-header`.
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


## Early PR source-level reconstruction — PR #1–27 (patches inspected 2026-11-24)

The following findings are based on actual PR patch/file lists, not title-only inference. Merge status remains as recorded in GitHub metadata.

| PR | State | Verified source-level scope |
|---|---|---|
| #1 | Closed, not merged | Temporary master-header workflow on `.github/workflows/apply-master-header.yml`; early one-time header automation |
| #2 | Closed, merged | Header sync trigger marker `_apply_master_header.txt` |
| #3 | Closed, not merged | Draft rebuild of Time, Pilot Hole, Gravel and UUID calculator pages from locked master |
| #4 | Closed, merged | Rebuild payload/workflow, Master Reference and four tool pages/styles/shared UI; retain original calculator logic/SEO while aligning visual master |
| #6 | Open, unmerged | SEO redirect/canonical audit and legacy Gravel `.html` browser fallback; PR explicitly says fallback is not HTTP 301 |
| #7 | Closed, not merged | Fence audit/content and Foundation validation; duplicate/competing fence branch, not a merge/release |
| #8 | Closed, merged | Shared header controls/accessibility, root base-path handling, mobile/desktop controls across selected calculators, Foundation validation |
| #9 | Closed, merged | Tool metadata refresh across 13 pages (titles/descriptions), canonical preservation |
| #10 | Closed, merged | Fence material-planning content and FAQ; content-only, formulas/logic unchanged |
| #11 | Closed, merged | Gravel base/tons content; PR body includes non-Pakistan GSC window 2026-08-07–2026-11-07 and keyword/page evidence |
| #12 | Closed, merged | Duplicate Line Remover intent content; order, first/last, case, whitespace and blank-line behavior explained |
| #13 | Closed, merged | Significant Figures guide/FAQs: significant-digit rules, notation, zeros and precision distinctions |
| #14 | Closed, merged | Business Hours HTML structure correction and duplicate catalog script removal |
| #15 | Closed, merged | Sitewide brand normalization to ZemTools across 32 HTML pages; no calculator logic or URL/canonical/sitemap changes |
| #16 | Closed, merged | Fence multi-run material calculation and input validation, audit, and browser suite |
| #17 | Closed, merged | Wire Size three-phase power-loss formula correction, out-of-range maximum-size warning, accessible toggle state and browser regression |
| #18 | Closed, merged | Conduit Fill actual/allowable area separation, conductor reference area corrections, whole-number validation and browser QA |
| #19 | Closed, merged | GA4 install/shared script, policy pages and privacy disclosure; PR records supplied measurement ID, treat as sensitive/never expose in public archive summary |
| #20 | Closed, merged | Gravel density unit correction (US short ton vs metric tonne) and significant-figure scientific-notation rounding; regression coverage |
| #21 | Closed, merged | Construction input validation across Deck Joist Blocking, Paver Edge Restraint and Sod Staple; tests reject invalid/fractional inputs |
| #22 | Closed, merged | Paint input/formula validation, inline error/stale output handling and browser regression |
| #23 | Closed, merged | Business Hours partial-period validation and browser tests for shifts, holidays, ranges and deadline addition |
| #24 | Closed, merged | Additional Paint walls-only/multiple-room/remove-all/reset browser tests |
| #25 | Open, unmerged | Time Calculator multi-day add/subtract display correction and regression coverage; preserve as an unmerged source, do not assume release |
| #26 | Open, unmerged | Pilot Hole measurement validation and browser tests; preserve open state and do not claim merge/release |
| #27 | Closed, merged | Homepage WebSite structured-data site name/alternate names and matching Open Graph site name, plus Foundation check |

### Early conversation-history corroboration (personal conversation summaries; not GitHub artifact evidence)
- 2026-09-25 conversation summary: site described as online/indexing, 20 tools, clean slash URLs, sitemap/robots and homepage latest-six catalog; user requested no major changes while Google collected data and preferred productive, evidence-led fixes over repeated architecture/design work. This is conversation-derived context and should be treated as a dated user/assistant summary, not a raw source file.
- 2026-09-19 conversation summary: sitewide ZemTools branding approved/applied; user had requested a Z+T icon concept and wanted to inspect an image before adopting it.
- 2026-11-12 conversation summary: user explicitly constrained Fence Calculator burger-menu fix to that page, requiring mobile, desktop and mobile “Desktop Site” verification before deployment; a prior assistant summary references commit `b56f72e`, but its full SHA and final deployment proof still need repository verification.
- 2026-11-14 conversation summary: user approved a favicon-only production change after staging and instructed not to disturb header, calculators, content/layout or AdSense.

These conversational anchors supplement—but do not replace—the raw commit, PR, file and deployment evidence. Earlier conversation records and all Superpowers session traces remain only partially recovered.


## Source-level patch review — private PR #28–127 (reviewed in batches, 2026-11-24)

Patch/file lists were fetched for the PRs listed below. This is implementation evidence; a PR's merged state still does not prove a production release unless deployment evidence is recorded.

### PR #28–45: technical foundation, SEO, analytics, deployment and QA
- #28 accurate homepage sitemap `lastmod` plus Foundation validator.
- #29 category/info page shell and alignment work.
- #30 Math & Science category layout.
- #31 privacy-conscious Mixpanel event tracking.
- #32 Cloudflare production deployment workflow and Wrangler config.
- #33 initial calculator action tracking.
- #34 GA4 tool-usage event tests and preview navigation/base handling.
- #35 production deploy workflow automation after main push/approved PR path.
- #36 SEO metadata/internal-link regression, root navigation and metadata changes.
- #37 Deck Joist/Fence snippet changes.
- #38 defer GA4 script until browser idle.
- #39 homepage catalog pre-render/defer.
- #40 Fence snippet/content test.
- #41 Fence menu toggle behavior.
- #42 Fence desktop menu visibility.
- #43 informational-page header/footer parity.
- #44 audit baseline + project status documents (fixed 100-criteria checklist).
- #45 broad sitewide sitemap/metadata/internal-link tests and deployment/Worker validation guards.

### PR #46–69: content, design system, release and monetization
- #46 Paint coverage/brand-specific limitation FAQ.
- #47 homepage-only premium visual preview.
- #48 Pages redirects and shared navigation stabilization; redirects/canonical behavior.
- #49 differentiated guidance across case conversion, conduit fill, electrical planning, find/replace, text cleaner, wire size and word counter.
- #50 reusable calculation engines/platform contract and SaaS-ready architecture.
- #51 shared header/footer/navigation architecture plus sitewide browser checks; later UI evolution must be traced across follow-on PRs.
- #52 footer-only color update preserving live header.
- #53 professional shared-header system and category/mobile tests; review state was open in the PR inventory.
- #54–57 repeated header/footer/page-shell preview and deployment work; distinguish merged deployment record from preview-only branch.
- #58 Organization/WebSite structured data and ZemTools logo asset.
- #59 Wire Size guidance; #60 Time examples/FAQs; #61 Gravel conversion guide; #62 Paint metric worked example; #63 Business Hours workday guide.
- #64 privacy/ad disclosure; #65 AdSense site-connection snippet; #66 shared AdSense loader; #67 genuinely relevant related-tool links; #68 Fence snippet; #69 favicon/logo adoption.

### PR #70–89: project memory, browser CI, privacy and production records
- #70 homepage header CSS request/cache behavior.
- #71 catalog loading/static contract and validation workflow.
- #72 created canonical `docs/ZEMTOOLS_PROJECT_LOG.md` / ZT-CORE-2026.
- #73 comprehensive audit baseline record (open at inventory).
- #74 browser CI restoration, shared UI and platform-contract validation, report-problem overlap regression.
- #75–77 social preview production handover records (PR #76 merged; #77 records release).
- #78 ads.txt publisher authorization.
- #79 privacy policy aligned to current AdSense behavior.
- #80 dedicated browser regression suites for eight utility tools.
- #81 indexing/redirect/non-Pakistan SEO checkpoint (open at inventory).
- #82 Duplicate Line Remover modes, browser tests and deploy preview workflow.
- #83 superseded release-record PR (not merged); #85 later release record merged.
- #84 homepage search-suggestions overflow regression.
- #86 tap-highlight suppression with keyboard focus retained; #87 production handover; #88 cache-bust.
- #89 Time Calculator multi-duration mode; release/preview state is separately recorded in the Master Plan.

### PR #90–110: new-tool experiments, analytics and research
- #90 Spreader Calibration preview, engine/tests, category/sitemap/registry.
- #91 Mulch opportunity research; #92 Mulch Calculator preview implementation.
- #93 privacy-safe search analytics and public issue-reporting behavior.
- #94 research no-candidate decision record.
- #95 GA4 preview-host collection cleanup.
- #96 post-release click/analytics checkpoint.
- #97 junction-box-fill no-build decision.
- #98 22-tool keyword-to-page ownership audit.
- #99 user-directed zero-paid operating policy.
- #100 free GA4 measurement-health + free Google index inspection for 22 tools.
- #101 index-audit closeout verification record.
- #102 Seobility/GSC homepage review checkpoint.
- #103 low-competition keyword research batch.
- #104 social/Windsor handover.
- #105 Top-10-first strategy/brick-calculator research record.
- #106 privacy-preserving successful tool-action events.
- #107 ranking-reference keyword research.
- #108 Firefox header diagnosis (read-only).
- #109 Firefox header visibility fix and Chromium/Firefox regression.
- #110 follow-up Firefox header CSS readiness fix.

### PR #111–127: late research, calculators, parity and public-first handover
- #111 Google ranking framework/keyword hunt (open at inventory).
- #112 Raised Bed Soil Calculator preview; engine, browser checks, category/registry/sitemap.
- #113 Tea Outturn Calculator preview/experiment; research and category/test changes.
- #114 Time Calculator snippet experiment (preview; no guaranteed ranking outcome).
- #115 Deck Joist Blocking search-intent routing.
- #116 Deck Joist benchmark + narrow-intent strategy research.
- #117 free metric reconstruction/matched keyword follow-up.
- #118 Sourdough Phase 1 research + competitor audit and preview build.
- #119 Sourdough workbench implementation (open at inventory); #120 release/indexing handover record (open).
- #121 competitor-gate/stop-work rule and Wire Size research/spec (open).
- #122 Wire Size Option A implementation, benchmark/feature parity docs and tests (merged).
- #123 One-Dollar Operating Plan (open review).
- #124 Time Calculator parity build, competitor audit and tests (merged).
- #125 Business Hours topic-cluster parity, holidays/time-zone/shift behavior and browser tests (merged).
- #126 catalog count/static fallback integrity (open).
- #127 root-relative navigation fix and regression/preview handover (open).

### Interpretation rules
- This patch review does not imply that every merged PR went live, every open PR was deployed, or all tests passed. Release state must be joined to commit-specific CI, deployment logs and user approval.
- Historical branches and PRs sometimes contain preview-only implementations, temporary workflows, duplicated/superseded proposals or handover-only documentation. Preserve these rather than flattening them into “completed features.”
- Private files include potentially sensitive operational identifiers, analytics/advertising configuration and deployment details. The private archive remains access-controlled; public history gets only reviewed summaries.

## Superpowers and conversation provenance
- Superpowers skills available and invoked for this continuation: using-superpowers, executing-plans, verification-before-completion, writing-plans, test-driven-development, using-git-worktrees and requesting-code-review.
- No local git worktree/subagent execution tool is exposed in this connector session. The archive documentation work was isolated in remote GitHub branches; no production/source-code edit was performed. Documentation changes are not calculator behavior changes, so TDD code tests were not applicable; file writes were verified by fetching the exact branch files and PR metadata.
- Personal conversation-context retrieval yielded dated summaries for Sep 19, Sep 25 and Nov 12–14, plus a Nov 16 social/Windsor handover. These are summary-derived records, not complete raw chat transcripts. Complete historical Superpowers tool-call traces remain unavailable unless surfaced by a source connector.


## Preserved early master-reference snapshots (direct file retrieval)

### `MASTER-REFERENCE.md` — backup checkpoint, 2026-09-19/20
Fetched from `backup-before-utility-platform-restore`, `checkpoint-after-deep-audit-20260919`, and `restore-point-2026-09-20-category-header`; all three returned the same blob SHA `219cfae58acce3e9fc9a918ba9c420af8e05ba66` (898 bytes).
The text states:
- **Current Master — LOCKED**; Significant Figures Calculator `calculator.html` is the official visual reference for all tool pages.
- Blue/white desktop/mobile visual system includes header/navigation, search/menu, breadcrumbs, hero/title, cards, controls, buttons, results, educational sections, FAQ, responsive behavior and centered footer.
- `master-tool-design.css` is the shared visual foundation; page-specific CSS must be scoped; broad emergency overrides are disallowed.
- Related Tools must be genuinely related; empty space is preferable to unrelated links.
- Rebuilds preserve original calculator logic, URLs, SEO metadata and core functionality.

This is an exact recovered design reference and must be preserved as a historical immutable source, not silently replaced by current design rules.

### `docs/zemtools-project-memory-2026-11-15/docs/ZEMTOOLS_PROJECT_LOG.md`
Fetched directly from branch `docs/zemtools-project-memory-2026-11-15`; blob SHA `faafe7c0b4e9b598b3cb9a262262372babcbd937`, 23,889 characters.
This is the initial ZT-CORE project memory version and predates the current expanded Master Plan. It contains:
- Initial business principles and user-facing collaboration rules.
- Pakistan-exclusion analytics rule.
- Focused SEO/content direction and no-repeat constraints.
- PWA/offline postponed pending usage evidence.
- Initial roadmap and acceptance criteria.
- The then-current 20-tool/site foundation assumptions from the conversation and code state.
Preserve this exact branch/file in the source archive and compare it against the current 5,774-line canonical log; do not overwrite it.

### Recovery notes
- Three early backup branches did not contain `MASTER-REFERENCE.md` at the queried path; record as “not present at that path” rather than assuming the whole branch is empty.
- Some branch refs are slash-containing names and the connector's branch metadata endpoint rejected their encoded path. Exact branch-name search confirmed existence, but commit/tree SHA was not recovered for every selected branch. Continue via commit/file refs or the supported GitHub branch search APIs.
