import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });

try {
  await page.goto('http://127.0.0.1:4173/duplicate-line-remover/', { waitUntil: 'domcontentloaded' });
  await page.locator('#inputText').fill('Apple\napple\nBanana\nApple');
  await page.locator('#ignoreCase').check();
  await page.locator('#dedupeBtn').click();

  assert.equal(await page.locator('#outputText').inputValue(), 'Apple\nBanana');
  assert.match(await page.locator('#removedStats').innerText(), /2 duplicates/);

  await page.locator('.mode button[data-mode="last"]').click();
  assert.equal(await page.locator('#outputText').inputValue(), 'Banana\nApple');

  await page.locator('#clearBtn').click();
  assert.equal(await page.locator('#outputText').inputValue(), '');
  assert.equal(await page.locator('#copyBtn').isDisabled(), true);

  console.log('Duplicate Line Remover browser regression checks passed');
} finally {
  await browser.close();
}
