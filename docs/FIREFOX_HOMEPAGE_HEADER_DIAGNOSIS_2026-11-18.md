# ZemTools — Firefox Homepage Header Visibility Diagnosis

**Date:** 2026-11-18  
**Scope:** Read-only diagnosis of the reported desktop Firefox issue where the homepage header is absent on a fresh visit, while Chrome and internal category/tool navigation appear to show it.

## User-reported behaviour

- Chrome desktop: homepage header appears as expected.
- Firefox desktop: fresh homepage visit sometimes renders without the header.
- Opening a tool or category makes the header visible there; returning to the homepage may show it once, but a later fresh visit can hide it again.
- No code or live site changes were authorized by this diagnostic request.

## Findings

### 1. Live homepage check

- `https://zemtools.com/` returned HTTP 200 in a fresh remote-browser scrape.
- The rendered shared header existed in the DOM and was reported as `visibility: visible`.
- A Firecrawl-hosted browser navigation check (not a Firefox engine) reported the header visible on fresh homepage load, Math & Science category navigation, return to homepage and reload; it reported no JavaScript errors.
- This confirms that the live page can render correctly in a Chromium-like hosted browser. It does **not** disprove a Firefox-only issue, because the user's Firefox engine was not available in this test environment.

### 2. Source-level trigger sequence

In the current `main` branch:

- `index.html` line 4 inserts `<style id="zem-header-prepaint">header.site-header{visibility:hidden!important}</style>`, so the homepage header is intentionally hidden before JavaScript initialization.
- `index.html` line 17 already loads `master-header.css?v=20261115-tap-highlight-1`.
- `master-ui.js` lines 71–73 finds the header and sets `header.style.visibility='hidden'`.
- `master-ui.js` line 84 installs `load` and `error` listeners on the header stylesheet, and line 85 then assigns `link.href='/master-header.css?v=20261115-tap-highlight-1'`.
- `master-ui.js` line 85 is therefore assigning the **same stylesheet URL that the homepage already loaded in its HTML**, after the original stylesheet load event may already have fired.
- The reveal callback (lines 85–86) removes `zem-header-prepaint`, marks the header unified, and sets inline `visibility='visible'`. There is no immediate `link.sheet`/already-loaded check and no independent fallback if neither newly-attached event fires.

The category source `math-science/index.html` loads `master-header.css?v=20261112-2`. The shared script then changes it to `v=20261115-tap-highlight-1`, which is a genuine URL change and causes a new stylesheet load attempt. This difference explains why internal category navigation can reveal the header while the homepage path may be vulnerable.

### 3. Diagnosis

**Confirmed source-level race / hidden-header failure path; Firefox-specific trigger is strongly suspected but was not directly reproduced on a Firefox engine.**

If Firefox treats assigning the already-loaded identical stylesheet URL as a no-op and emits no second `load` event, neither the newly attached `load` nor `error` callback executes. The prepaint style remains active and the header stays hidden. This is consistent with the exact homepage-versus-category URL difference and the reported symptom.

Do not mark this as independently reproduced in Firefox until a real Firefox desktop run confirms it. Other causes (extensions, cache state or resource blocking) are not fully excluded, but the same-URL event dependency is a specific, reproducible code weakness and should be fixed rather than relying on browser event behaviour.

## Recommended minimal correction (not implemented)

In a staging branch only:

1. Compute the absolute target stylesheet URL once.
2. If the existing stylesheet URL already equals the target and `link.sheet` is available, call the reveal function immediately.
3. Otherwise attach one-shot `load` and `error` listeners before changing `href`; only change `href` when it differs from the target.
4. Add a defensive reveal fallback so a missing event cannot leave the header permanently hidden. Ensure the fallback cannot cause a persistent unstyled/duplicate header.
5. Keep a single shared header implementation and preserve the existing desktop/mobile menu and search behaviour.

Do not simply remove the prepaint guard or change unrelated header CSS without evaluating the flash of legacy markup and regression risk.

## Required verification before any production release

- Actual Firefox desktop: fresh direct homepage load, hard reload, normal reload, internal link to category/tool and browser Back/Forward.
- Chrome desktop and Edge desktop: same sequence.
- Safari desktop where available.
- Mobile viewport: header position, search and menu controls.
- Verify computed `display`, `visibility`, `opacity`, header bounding box and presence/removal of `zem-header-prepaint`.
- Confirm no console errors and no flash of old header.
- Run existing Foundation Check and preview checks.
- Production remains untouched until the user explicitly approves a tested preview.

## Change status

- Read-only diagnosis only.
- No source code, CSS, JS, production setting, URL, sitemap or deployed asset was modified.
- No merge or deployment was performed.
