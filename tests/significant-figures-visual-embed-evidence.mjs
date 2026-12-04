import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { getBaseUrl } from './helpers/base-url.mjs';

const baseUrl = getBaseUrl();
const screenshotDir = 'visual-evidence';
const evidenceDir = 'competitor-evidence';
await mkdir(screenshotDir, { recursive: true });
await mkdir(evidenceDir, { recursive: true });

const report = {
  checkedAt: new Date().toISOString(),
  localPreview: { baseUrl, outcome: 'inconclusive', result: null, screenshots: [] },
  productionEmbedHeaders: {
    url: 'https://zemtools.com/calculator/?embed=1',
    outcome: 'inconclusive',
    status: null,
    finalUrl: null,
    redirected: null,
    headers: {},
    frameAncestors: null,
    note: null,
    error: null,
  },
};

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
try {
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(baseUrl + '/calculator/', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-mode="round"]').click();
  await page.locator('#numberInput').fill('9.996');
  await page.locator('#targetInput').fill('3');
  await page.locator('#calculateBtn').click();
  await page.waitForFunction(() => {
    const formats = document.querySelector('#resultFormats');
    return formats && !formats.hidden &&
      document.querySelector('#decimalResultFormat')?.textContent?.trim() === '10.0' &&
      document.querySelector('#scientificResultFormat')?.textContent?.trim() === '1.00 × 10^1' &&
      document.querySelector('#eResultFormat')?.textContent?.trim() === '1.00E+1';
  }, { timeout: 10000 });
  const carryNote = (await page.locator('#resultCarryPrecisionNote').innerText()).trim();
  assert.match(carryNote, /Rounding carry/i);
  assert.match(carryNote, /trailing zero is significant/i);

  for (const viewport of [
    { label: '320', width: 320, height: 800 },
    { label: '390', width: 390, height: 844 },
    { label: 'desktop-1365', width: 1365, height: 900 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.evaluate(() => document.fonts?.ready.then(() => true));
    await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
    const geometry = await page.evaluate(() => ({
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      resultVisible: !document.querySelector('#resultFormats')?.hidden,
      carryNoteVisible: !document.querySelector('#resultCarryPrecisionNote')?.hidden,
    }));
    assert.equal(geometry.documentWidth <= geometry.viewportWidth, true,
      'Document must not horizontally overflow at ' + viewport.label + 'px');
    assert.equal(geometry.resultVisible, true);
    assert.equal(geometry.carryNoteVisible, true);
    const filename = `sigfig-rounding-${viewport.label}.png`;
    await page.screenshot({
      path: `${screenshotDir}/${filename}`,
      fullPage: true,
      animations: 'disabled',
    });
    report.localPreview.screenshots.push({ file: filename, viewport, ...geometry });
  }

  const embedPage = await browser.newPage({ viewport: { width: 320, height: 800 }, deviceScaleFactor: 1 });
  await embedPage.goto(baseUrl + '/calculator/?embed=1', { waitUntil: 'domcontentloaded' });
  assert.equal(await embedPage.locator('html').evaluate(el => el.classList.contains('sigfig-embed-mode')), true);
  assert.equal(await embedPage.locator('#sigfigEmbedAttribution').isVisible(), true);
  assert.equal(await embedPage.locator('.site-header').isVisible(), false);
  assert.equal(await embedPage.locator('.hero-shell').isVisible(), false);
  await embedPage.locator('#numberInput').fill('0.004560');
  await embedPage.locator('#calculateBtn').click();
  await embedPage.waitForFunction(() => document.querySelector('#resultValue')?.textContent?.trim() === '4', { timeout: 10000 });

  for (const viewport of [
    { label: '320', width: 320, height: 800 },
    { label: 'desktop-1365', width: 1365, height: 900 },
  ]) {
    await embedPage.setViewportSize({ width: viewport.width, height: viewport.height });
    await embedPage.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
    const geometry = await embedPage.evaluate(() => ({
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      result: document.querySelector('#resultValue')?.textContent?.trim(),
      attributionVisible: (() => {
        const element = document.querySelector('#sigfigEmbedAttribution');
        return Boolean(element && !element.hidden && element.getBoundingClientRect().width > 0);
      })(),
    }));
    assert.equal(geometry.documentWidth <= geometry.viewportWidth, true,
      'Embedded document must not horizontally overflow at ' + viewport.label + 'px');
    assert.equal(geometry.result, '4');
    assert.equal(geometry.attributionVisible, true);
    const filename = `sigfig-embed-${viewport.label}.png`;
    await embedPage.screenshot({
      path: `${screenshotDir}/${filename}`,
      fullPage: true,
      animations: 'disabled',
    });
    report.localPreview.screenshots.push({ file: filename, viewport, ...geometry });
  }

  report.localPreview.outcome = 'passed';
  report.localPreview.result = {
    carryRounding: '9.996 to 3 s.f. => 10.0; scientific 1.00 × 10^1; E notation 1.00E+1',
    embedCount: '0.004560 => 4 significant figures',
    screenshotCount: report.localPreview.screenshots.length,
  };
} catch (error) {
  report.localPreview.outcome = 'failed';
  report.localPreview.error = error?.stack || error?.message || String(error);
  throw error;
} finally {
  await browser.close();
}

try {
  const response = await fetch(report.productionEmbedHeaders.url, {
    method: 'GET',
    redirect: 'follow',
    headers: { Range: 'bytes=0-0', 'User-Agent': 'ZemTools read-only embed-policy diagnostic' },
    signal: AbortSignal.timeout(15000),
  });
  report.productionEmbedHeaders.status = response.status;
  report.productionEmbedHeaders.finalUrl = response.url;
  report.productionEmbedHeaders.redirected = response.redirected;
  for (const name of [
    'content-security-policy',
    'content-security-policy-report-only',
    'x-frame-options',
    'cross-origin-resource-policy',
    'location',
    'server',
  ]) {
    const value = response.headers.get(name);
    if (value) report.productionEmbedHeaders.headers[name] = value;
  }
  const xFrameOptions = (response.headers.get('x-frame-options') || '').toLowerCase();
  const csp = response.headers.get('content-security-policy') || '';
  const frameDirective = csp.split(';').map(value => value.trim())
    .find(value => /^frame-ancestors\b/i.test(value)) || '';
  report.productionEmbedHeaders.frameAncestors = frameDirective || null;
  const blockedByXfo = /(^|[,;\s])(deny|sameorigin)([,;\s]|$)/i.test(xFrameOptions);
  const ancestors = frameDirective.split(/\s+/).slice(1).map(value => value.toLowerCase());
  const blockedByCsp = ancestors.includes("'none'") ||
    (ancestors.length > 0 && ancestors.every(value => value === "'self'"));
  if (response.status >= 400) {
    report.productionEmbedHeaders.outcome = 'http-error';
    report.productionEmbedHeaders.note = 'The public embed URL returned an HTTP error; framing policy could not be confirmed.';
  } else if (blockedByXfo || blockedByCsp) {
    report.productionEmbedHeaders.outcome = 'cross-origin-framing-blocked';
    report.productionEmbedHeaders.note = 'The observed response includes a frame restriction that prevents or limits third-party embedding.';
  } else if (frameDirective || xFrameOptions) {
    report.productionEmbedHeaders.outcome = 'frame-policy-present-review-required';
    report.productionEmbedHeaders.note = 'A frame policy is present. Review its allowed ancestors before promising third-party embedding.';
  } else {
    report.productionEmbedHeaders.outcome = 'no-explicit-frame-blocker-observed';
    report.productionEmbedHeaders.note = 'No X-Frame-Options or enforced CSP frame-ancestors directive was observed on the final response. This does not prove every third-party embed path is allowed.';
  }
  await response.body?.cancel().catch(() => {});
} catch (error) {
  report.productionEmbedHeaders.outcome = 'inconclusive';
  report.productionEmbedHeaders.error = error?.message || String(error);
  report.productionEmbedHeaders.note = 'Read-only public response-header inspection did not complete; no framing-policy conclusion is drawn.';
}

await writeFile(
  `${evidenceDir}/significant-figures-visual-and-embed-diagnostic.json`,
  JSON.stringify(report, null, 2) + '\n',
);
console.log(JSON.stringify(report, null, 2));
