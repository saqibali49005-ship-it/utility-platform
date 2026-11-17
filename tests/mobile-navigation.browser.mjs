import { chromium, firefox } from 'playwright';
import assert from 'node:assert/strict';

const baseUrl = (process.env.BASE_URL || 'http://127.0.0.1:4173').replace(/\/+$/, '');
const base = new URL(baseUrl);
const targets = [
  { name: 'Chromium (Chrome/Edge engine)', launch: () => chromium.launch({ headless: true, args: ['--no-sandbox'] }) },
  { name: 'Firefox', launch: () => firefox.launch({ headless: true }) }
];
const destinations = [
  { path: '/tools/', title: /All Tools/i, heading: 'All Tools' },
  { path: '/math-science/', title: /Math & Science/i, heading: 'Math & Science Tools' },
  { path: '/', title: /ZemTools/i, heading: 'Useful answers for everyday problems.' }
];
const errorPagePattern = /just a moment|checking your browser|attention required|deployment not found|worker threw exception|error 1101|internal server error/i;

async function assertDestination(page, response, browserName, destination, phase) {
  assert.ok(response, browserName + ' ' + phase + ': navigation did not return a document response');
  assert.equal(response.status(), 200, browserName + ' ' + phase + ': unexpected HTTP status');
  assert.match(response.headers()['content-type'] || '', /text\/html/i, browserName + ' ' + phase + ': destination is not HTML');

  const current = new URL(page.url());
  assert.equal(current.origin, base.origin, browserName + ' ' + phase + ': navigation left the current preview/site host');
  assert.equal(current.pathname, destination.path, browserName + ' ' + phase + ': unexpected route');

  await page.waitForFunction(() => {
    const header = document.querySelector('header.site-header');
    return Boolean(header && header.querySelector('#toolHeaderMenu') &&
      getComputedStyle(header).visibility === 'visible');
  }, null, { timeout: 10000 });

  const state = await page.evaluate(() => ({
    title: document.title,
    heading: document.querySelector('main h1, h1')?.textContent?.trim() || '',
    bodyText: (document.body.innerText || '').slice(0, 12000),
    headerVisible: Boolean(document.querySelector('header.site-header') &&
      getComputedStyle(document.querySelector('header.site-header')).visibility === 'visible')
  }));

  assert.match(state.title, destination.title, browserName + ' ' + phase + ': wrong document title');
  assert.equal(state.heading, destination.heading, browserName + ' ' + phase + ': wrong page heading');
  assert.equal(state.headerVisible, true, browserName + ' ' + phase + ': header is not visible');
  assert.doesNotMatch(state.bodyText, errorPagePattern, browserName + ' ' + phase + ': Cloudflare/error interstitial text detected');

  const responseText = await response.text();
  assert.doesNotMatch(responseText, errorPagePattern, browserName + ' ' + phase + ': navigation response is an error/interstitial document');
  console.log('PASS', browserName, phase, JSON.stringify({ status: response.status(), url: page.url(), title: state.title, heading: state.heading }));
}

for (const target of targets) {
  const browser = await target.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push({ type: typeof error, value: String(error), name: error && error.name, message: error && error.message, stack: error && error.stack }));

  try {
    const initialResponse = await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded' });
    await assertDestination(page, initialResponse, target.name, destinations[2], 'mobile homepage');

    for (const destination of destinations) {
      await page.locator('#toolHeaderMenu').click();
      const menu = page.locator('#toolHeaderMenuPanel');
      await menu.waitFor({ state: 'visible' });
      const link = menu.locator('a[href="' + destination.path + '"]');
      await link.waitFor({ state: 'visible' });

      const navigation = page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 15000 });
      await link.click();
      const response = await navigation;
      await assertDestination(page, response, target.name, destination, 'mobile navigation to ' + destination.path);
    }

    assert.deepEqual(pageErrors, [], target.name + ': uncaught page errors during mobile navigation');
  } finally {
    await browser.close();
  }
}

console.log('Mobile Home -> All Tools -> Math & Science -> Home navigation checks passed in Chromium and Firefox.');
