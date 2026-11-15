import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const baseUrl = (process.env.BASE_URL || 'http://127.0.0.1:4173').replace(/\/+$/, '');
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });

try {
  await page.goto(baseUrl + '/duplicate-line-remover/', { waitUntil: 'domcontentloaded' });
  await page.locator('#inputText').fill('Apple\napple\nBanana\nApple');
  await page.locator('#ignoreCase').check();
  await page.locator('#dedupeBtn').click();

  assert.equal(await page.locator('#outputText').inputValue(), 'Apple\nBanana');
  assert.match(await page.locator('#removedStats').innerText(), /2 duplicates/);
  assert.equal(await page.locator('#outputLabel').innerText(), 'Unique result');

  await page.locator('.mode button[data-mode="last"]').click();
  assert.equal(await page.locator('#outputText').inputValue(), 'Banana\nApple');

  await page.locator('[data-result-mode="duplicates"]').click();
  assert.equal(await page.locator('#occurrenceControl').isHidden(), true);
  assert.equal(await page.locator('#outputLabel').innerText(), 'Repeated lines');
  assert.equal(await page.locator('#outputText').inputValue(), 'Apple\napple\nApple');
  assert.match(await page.locator('#removedStats').innerText(), /1 groups/);
  assert.match(await page.locator('#status').innerText(), /3 lines across 1 repeated group/);

  await page.locator('[data-result-mode="unique"]').click();
  assert.equal(await page.locator('#outputLabel').innerText(), 'Only unique lines');
  assert.equal(await page.locator('#outputText').inputValue(), 'Banana');
  assert.match(await page.locator('#removedStats').innerText(), /3 lines/);

  await page.locator('[data-result-mode="remove"]').click();
  assert.equal(await page.locator('#occurrenceControl').isHidden(), false);
  await page.locator('#clearBtn').click();
  assert.equal(await page.locator('#outputText').inputValue(), '');
  assert.equal(await page.locator('#copyBtn').isDisabled(), true);

  await page.locator('#inputText').fill('A\nB\nC');
  await page.locator('[data-result-mode="duplicates"]').click();
  assert.equal(await page.locator('#outputText').inputValue(), '');
  assert.match(await page.locator('#status').innerText(), /No repeated lines were found/);

  await page.locator('[data-result-mode="unique"]').click();
  assert.equal(await page.locator('#outputText').inputValue(), 'A\nB\nC');
  assert.match(await page.locator('#status').innerText(), /Every eligible line appears once/);

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(baseUrl + '/duplicate-line-remover/', { waitUntil: 'domcontentloaded' });
  const mobileMetrics = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
    resultModeButtons: document.querySelectorAll('[data-result-mode]').length,
    overflowing: [...document.querySelectorAll('body *')].map(element => {
      const rect = element.getBoundingClientRect();
      return {
        tag: element.tagName.toLowerCase(),
        id: element.id || null,
        className: typeof element.className === 'string' ? element.className : null,
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        width: Math.round(rect.width),
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth
      };
    }).filter(element => element.width > 0 && (element.right > window.innerWidth + 1 || element.left < -1))
      .sort((a, b) => b.right - a.right)
      .slice(0, 12)
  }));
  console.log('Mobile overflow diagnostics:', JSON.stringify(mobileMetrics));
  assert.equal(mobileMetrics.resultModeButtons, 3);
  assert.ok(mobileMetrics.documentWidth <= mobileMetrics.viewportWidth + 1, 'Mobile layout should not overflow horizontally: ' + JSON.stringify(mobileMetrics));

  console.log('Duplicate Line Remover browser regression checks passed');
} finally {
  await browser.close();
}
