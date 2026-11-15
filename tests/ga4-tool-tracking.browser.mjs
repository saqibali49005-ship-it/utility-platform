import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--host-resolver-rules=MAP zemtools.com 127.0.0.1'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const base = 'http://zemtools.com:4173';
const localTrackingScript = await readFile(new URL('../master-ui.js', import.meta.url), 'utf8');
await page.route('http://zemtools.com:4173/master-ui.js*', route => route.fulfill({
  status: 200,
  contentType: 'application/javascript; charset=utf-8',
  body: localTrackingScript
}));
await page.route('https://www.googletagmanager.com/gtag/js*', route => route.abort());

async function fresh(route) {
  await page.goto(base + route, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof window.gtag === 'function');
}

async function recordedEvents() {
  return page.evaluate(() => (window.dataLayer || [])
    .map(args => Array.from(args))
    .filter(args => args[0] === 'event'));
}

async function assertEvent(expectedName, expectedAction, expectedPath) {
  const events = await recordedEvents();
  const matches = events.filter(args => args[1] === expectedName);
  assert.equal(matches.length, 1, 'expected exactly one ' + expectedName + ' event');
  const params = matches[0][2] || {};
  assert.equal(params.action_type, expectedAction);
  assert.equal(params.tool_path, expectedPath);
  assert.ok(params.tool_name, 'tool_name should be populated');
  assert.ok(params.button_label, 'button_label should be populated');
}

try {
  await fresh('/paint-calculator/');
  await page.locator('#calculate').click();
  await assertEvent('tool_calculate', 'calculate', '/paint-calculator/');

  await fresh('/business-hours-calculator/');
  await page.locator('#deadlineTab').click();
  await page.locator('#calculateDeadline').click();
  await assertEvent('tool_calculate', 'calculate', '/business-hours-calculator/');

  await fresh('/aspect-ratio-calculator/');
  const faqQuestion = page.locator('.faq button').filter({ hasText: /calculate/i }).first();
  assert.equal(await faqQuestion.count(), 1, 'expected an FAQ question containing the word calculate');
  await faqQuestion.click();
  assert.equal((await recordedEvents()).length, 0, 'FAQ clicks must not be recorded as calculator use');
  await page.locator('#findRatio').click();
  await assertEvent('tool_calculate', 'calculate', '/aspect-ratio-calculator/');

  await fresh('/uuid-generator-calculator/');
  await page.locator('#generate').click();
  await assertEvent('tool_generate', 'generate', '/uuid-generator-calculator/');

  await page.route('https://preview-test.zemtools-review.pages.dev/**', route => route.fulfill({
    status: 200,
    contentType: 'text/html; charset=utf-8',
    body: '<!doctype html><html><body><a id="internal" href="https://zemtools.com/tools/">All Tools</a></body></html>'
  }));
  await page.goto('https://preview-test.zemtools-review.pages.dev/');
  await page.addScriptTag({ content: localTrackingScript });
  assert.equal(
    await page.locator('#internal').getAttribute('href'),
    'https://preview-test.zemtools-review.pages.dev/tools/',
    'preview internal links must stay on the preview host'
  );
  await page.locator('#internal').click();
  await page.waitForURL('https://preview-test.zemtools-review.pages.dev/tools/');
  assert.equal(new URL(page.url()).hostname, 'preview-test.zemtools-review.pages.dev');

  console.log('GA4 tool tracking checks: 4 scenarios passed; preview navigation host check passed.');
} finally {
  await browser.close();
}
