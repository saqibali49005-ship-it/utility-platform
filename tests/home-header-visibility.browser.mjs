import { chromium, firefox } from 'playwright';
import assert from 'node:assert/strict';

const baseUrl = (process.env.BASE_URL || 'http://127.0.0.1:4173').replace(/\/+$/, '');
const targets = [
  { name: 'Chromium (Chrome/Edge engine)', launch: () => chromium.launch({ headless: true, args: ['--no-sandbox'] }) },
  { name: 'Firefox', launch: () => firefox.launch({ headless: true }) }
];

async function assertHeaderVisible(page, browserName, phase) {
  await page.waitForFunction(() => {
    const header = document.querySelector('header.site-header');
    return Boolean(
      header &&
      header.dataset.zemUnified === '1' &&
      !document.getElementById('zem-header-prepaint') &&
      getComputedStyle(header).visibility === 'visible'
    );
  }, null, { timeout: 10000 });

  const state = await page.evaluate(() => {
    const header = document.querySelector('header.site-header');
    const rect = header?.getBoundingClientRect();
    return {
      visibility: header ? getComputedStyle(header).visibility : 'missing',
      display: header ? getComputedStyle(header).display : 'missing',
      opacity: header ? getComputedStyle(header).opacity : 'missing',
      width: rect?.width || 0,
      height: rect?.height || 0,
      unified: header?.dataset.zemUnified === '1',
      prepaintStillActive: Boolean(document.getElementById('zem-header-prepaint')),
      brandVisible: Boolean(header?.querySelector('.brand') && header.querySelector('.brand').getBoundingClientRect().width > 0),
      searchButtonVisible: Boolean(header?.querySelector('#toolHeaderSearch') && header.querySelector('#toolHeaderSearch').getBoundingClientRect().width > 0)
    };
  });

  assert.equal(state.visibility, 'visible', `${browserName} ${phase}: header visibility`);
  assert.equal(state.display, 'block', `${browserName} ${phase}: header display`);
  assert.equal(state.prepaintStillActive, false, `${browserName} ${phase}: prepaint guard still active`);
  assert.ok(state.width > 0 && state.height > 0, `${browserName} ${phase}: header has no visible geometry`);
  assert.ok(state.unified, `${browserName} ${phase}: unified header not initialized`);
  assert.ok(state.brandVisible, `${browserName} ${phase}: brand is not visible`);
  assert.ok(state.searchButtonVisible, `${browserName} ${phase}: search button is not visible`);
  console.log('PASS', browserName, phase, JSON.stringify(state));
}

for (const target of targets) {
  const browser = await target.launch();
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push({ type: typeof error, value: String(error), name: error && error.name, message: error && error.message, stack: error && error.stack }));

  try {
    await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded' });
    await assertHeaderVisible(page, target.name, 'fresh homepage load');

    await page.locator('#zemCategoriesToggle').click();
    await page.locator('#zemCategoriesPanel a[href="/math-science/"]').click();
    await page.waitForURL('**/math-science/');
    await assertHeaderVisible(page, target.name, 'category navigation');

    await page.goBack({ waitUntil: 'domcontentloaded' });
    await assertHeaderVisible(page, target.name, 'browser Back to homepage');

    await page.reload({ waitUntil: 'domcontentloaded' });
    await assertHeaderVisible(page, target.name, 'homepage reload');

    assert.deepEqual(pageErrors, [], `${target.name}: uncaught page errors`);
  } finally {
    await browser.close();
  }
}

console.log('Homepage header visibility regression checks passed in Chromium and Firefox.');
