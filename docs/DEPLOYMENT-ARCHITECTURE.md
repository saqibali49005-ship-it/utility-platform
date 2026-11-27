# ZemTools Deployment Architecture — Canonical Decision

**Project:** ZT-CORE-2026  
**Decision date:** 27 November 2026  
**Status:** Approved target architecture; preview implementation in PR #137.

## Canonical architecture

GitHub Actions is the build, validation, and release orchestration layer. Cloudflare Pages Direct Upload is the canonical static-site deployment target.

1. Work in a reviewed branch and pull request.
2. Run Foundation CI and the sanitized static-preview packaging checks.
3. Package only public site assets; exclude repository metadata, internal project documentation, tests, scripts, Markdown notes, deployment configuration, and the live-domain CNAME.
4. Upload the package with Wrangler Pages Direct Upload to the isolated Cloudflare Pages project `zemtools-public-preview`, using a PR-specific branch alias. Wrangler runs with `--cwd` set to the sanitized artifact directory, so the legacy Worker config at the repository root is not discovered or altered.
5. Verify HTTP routes, browser regression suites, and the preview's `X-Robots-Tag: noindex` plus disallow-all preview robots file.
6. Share the preview for user review. Keep the PR draft/unmerged until activation and review are complete.
7. Production migration to Pages is a separate future release/cutover requiring explicit user approval and verified GitHub protections.

## Production safety boundary

The existing live site currently uses the legacy Cloudflare Worker deployment path. This preview implementation must not deploy to that Worker, the live Pages project, the custom domain, or DNS. The existing manual-only production job remains preserved and must not be dispatched as part of this task. Do not merge or migrate production without a separate explicit approval.

## Required deployment credential

GitHub Actions requires `CLOUDFLARE_API_TOKEN` as a repository secret with Cloudflare Pages deployment permission (Pages Edit/Write), and `CLOUDFLARE_ACCOUNT_ID` as a repository variable (the workflow falls back to the existing repository secret if the variable is absent). Never paste credentials into chat, source code, workflow logs, or project documents.

## Verification status

- Foundation CI: previously verified green at exact workflow head before this Pages change.
- Pages preview workflow: pending exact-head Actions execution after this change.
- Pages preview URL: will be confirmed by the new run; do not invent or assume deployment success.
- Production Pages migration: not performed.
- Live site, DNS, production Cloudflare settings, and benchmark-locked calculators: untouched.
