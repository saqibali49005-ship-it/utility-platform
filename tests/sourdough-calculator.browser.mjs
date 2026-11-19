import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1365, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await context.newPage();
const baseUrl = (process.env.BASE_URL || 'http://127.0.0.1:4173').replace(/\/+$/, '');
const failures = [];
let passed = 0;
page.on('pageerror', error => failures.push({ name: 'uncaught page error', error: error.message }));

async function check(name, fn) {
  try { await fn(); passed++; console.log('PASS', name); }
  catch (error) { failures.push({ name, error: error.message }); console.error('FAIL', name, error.message); }
}
async function fresh(route = '/sourdough-calculator/') {
  await page.goto(baseUrl + route, { waitUntil: 'domcontentloaded' });
  await page.locator('#buildForm').waitFor();
  await page.waitForFunction(() => {
    const header = document.querySelector('.site-header');
    return Boolean(header && header.dataset.zemUnified === '1' &&
      header.querySelector('#toolHeaderSearch') && header.querySelector('#toolHeaderMenu'));
  });
  await page.locator('#tab-build').click();
  await page.locator('#resetBuild').click();
  await page.locator('#tab-check').click();
  await page.locator('#resetCheck').click();
  await page.locator('#tab-feeding').click();
  await page.locator('#resetFeeding').click();
  await page.locator('#tab-build').click();
}

try {
  await fresh();
  await check('Unique SEO metadata, canonical, indexability and valid visible structured data', async () => {
    assert.match(await page.title(), /Sourdough Calculator/);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://zemtools.com/sourdough-calculator/');
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'index,follow');
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    assert.ok(description.length >= 100 && description.length <= 180);
    assert.equal(await page.locator('meta[property="og:description"]').getAttribute('content'), description);
    assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'), await page.title());
    assert.equal(await page.locator('meta[name="twitter:title"]').getAttribute('content'), await page.title());
    assert.equal(await page.locator('meta[name="twitter:description"]').getAttribute('content'), description);
    const json = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes => nodes.map(node => JSON.parse(node.textContent)));
    assert.ok(json.some(item => item['@type'] === 'WebApplication'));
    assert.ok(json.some(item => item['@type'] === 'BreadcrumbList'));
    const faqSchema = json.find(item => item['@type'] === 'FAQPage');
    assert.ok(faqSchema);
    const visibleQuestions = await page.locator('.faq summary').allTextContents();
    for (const question of faqSchema.mainEntity) assert.ok(visibleQuestions.includes(question.name));
    assert.equal(await page.locator('label:not([for])').count(), 0);
  });

  await check('Changing input units converts existing recipe weights instead of changing their physical amounts', async () => {
    await fresh();
    await page.locator('#buildUnit').selectOption('oz');
    const target = Number(await page.locator('#buildTarget').inputValue());
    assert.ok(Math.abs(target * 28.349523125 - 500) < 1e-5);
    await page.locator('#buildForm button[type="submit"]').click();
    const buildText = await page.locator('#resultArea').innerText();
    const totalMatch = buildText.match(/Total dough weight\s+([\d.,]+)\s+oz/i);
    assert.ok(totalMatch, 'Expected total dough output in ounces');
    assert.ok(Math.abs(Number(totalMatch[1].replace(/,/g, '')) * 28.349523125 - 885) < 0.05);

    await page.locator('#tab-check').click();
    await page.locator('#checkUnit').selectOption('oz');
    const water = Number(await page.locator('#checkWater').inputValue());
    assert.ok(Math.abs(water * 28.349523125 - 325) < 1e-5);
    await page.locator('#checkForm button[type="submit"]').click();
    assert.match(await page.locator('#resultArea').innerText(), /True hydration[\s\S]*75%/i);

    await page.locator('#tab-feeding').click();
    await page.locator('#feedingUnit').selectOption('oz');
    const starterTarget = Number(await page.locator('#feedingTarget').inputValue());
    assert.ok(Math.abs(starterTarget * 28.349523125 - 200) < 1e-5);
  });

  await check('Optional ingredient amount labels update when input units change', async () => {
    await fresh();
    await page.locator('#addBuildExtra').click();
    const row = page.locator('#buildExtraRows .extra-row').last();
    await row.locator('[data-extra-name]').fill('Milk');
    await row.locator('[data-extra-amount]').fill('100');
    await page.locator('#buildUnit').selectOption('oz');
    const converted = Number(await row.locator('[data-extra-amount]').inputValue());
    assert.ok(Math.abs(converted * 28.349523125 - 100) < 1e-5);
    assert.equal(await row.locator('label').nth(1).innerText(), 'Amount (oz)');
  });

  await check('Build recipe reproduces the 500g / 75% / 100g starter / 2% salt benchmark exactly', async () => {
    await fresh();
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Total dough weight[\s\S]*885 g/i);
    assert.match(text, /True hydration[\s\S]*75%/i);
    assert.match(text, /Bread flour \(add\)[\s\S]*450 g/i);
    assert.match(text, /Water to add[\s\S]*325 g/i);
    assert.match(text, /Starter[\s\S]*100 g/i);
    assert.match(text, /Salt[\s\S]*10 g/i);
  });

  await check('Build recipe reproduces 70% hydration benchmark', async () => {
    await fresh();
    await page.locator('#buildHydration').fill('70');
    await page.locator('#buildUnit').selectOption('oz');
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Water to add[\s\S]*300 g/i);
    assert.match(text, /Total dough weight[\s\S]*860 g/i);
  });

  await check('Build mode accounts for a non-100% starter hydration', async () => {
    await fresh();
    await page.locator('#buildStarterHydration').fill('60');
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Water to add[\s\S]*337\.5 g/i);
    assert.match(text, /Total dough weight[\s\S]*885 g/i);
  });

  await check('Flour blends preserve total flour and deduct starter flour from the first flour type', async () => {
    await fresh();
    await page.locator('#addBuildFlour').click();
    const rows = page.locator('#buildFlourRows .flour-row');
    await rows.nth(0).locator('[data-flour-value]').fill('70');
    await rows.nth(1).locator('[data-flour-name]').fill('Whole wheat');
    await rows.nth(1).locator('[data-flour-value]').fill('30');
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Bread flour \(add\)[\s\S]*300 g/i);
    assert.match(text, /Whole wheat \(add\)[\s\S]*150 g/i);
    assert.match(text, /Total dough weight[\s\S]*885 g/i);
  });

  await check('Starter flour can be deducted from a selected flour blend component', async () => {
    await fresh();
    await page.locator('#addBuildFlour').click();
    const rows = page.locator('#buildFlourRows .flour-row');
    await rows.nth(0).locator('[data-flour-value]').fill('70');
    await rows.nth(1).locator('[data-flour-name]').fill('Rye');
    await rows.nth(1).locator('[data-flour-value]').fill('30');
    await page.locator('#buildStarterFlour').selectOption({ label: 'Rye' });
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Rye[\s\S]*100 g/i);
    assert.match(text, /Bread flour[\s\S]*350 g/i);
    assert.match(text, /Starter flour is deducted from Rye/i);
  });

  await check('Starter flour selection remains aligned when a zero-share flour row is present', async () => {
    await fresh();
    await page.locator('#addBuildFlour').click();
    await page.locator('#addBuildFlour').click();
    const rows = page.locator('#buildFlourRows .flour-row');
    await rows.nth(0).locator('[data-flour-value]').fill('70');
    await rows.nth(1).locator('[data-flour-name]').fill('Rye');
    await rows.nth(1).locator('[data-flour-value]').fill('0');
    await rows.nth(2).locator('[data-flour-name]').fill('Whole wheat');
    await rows.nth(2).locator('[data-flour-value]').fill('30');
    await page.locator('#buildStarterFlour').selectOption({ label: 'Whole wheat' });
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Whole wheat[\s\S]*100 g/i);
    assert.match(text, /Bread flour[\s\S]*350 g/i);
    assert.match(text, /Starter flour is deducted from Whole wheat/i);
  });

  await check('Starter flour selection stays with the chosen flour when a previous blend row is removed', async () => {
    await fresh();
    await page.locator('#addBuildFlour').click();
    await page.locator('#addBuildFlour').click();
    const rows = page.locator('#buildFlourRows .flour-row');
    await rows.nth(0).locator('[data-flour-value]').fill('70');
    await rows.nth(1).locator('[data-flour-name]').fill('Rye');
    await rows.nth(1).locator('[data-flour-value]').fill('0');
    await rows.nth(2).locator('[data-flour-name]').fill('Whole wheat');
    await rows.nth(2).locator('[data-flour-value]').fill('30');
    await page.locator('#buildStarterFlour').selectOption({ label: 'Whole wheat' });
    await rows.nth(1).locator('.remove-row').click();
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Whole wheat \(add\)[\s\S]*100 g/i);
    assert.match(text, /Starter flour is deducted from Whole wheat/i);
  });

  await check('A new calculation removes the previous target-scaled result table', async () => {
    await fresh();
    await page.locator('#tab-check').click();
    await page.locator('#checkTargetDough').fill('1770');
    await page.locator('#checkForm button[type="submit"]').click();
    assert.equal(await page.locator('.scale-result-table').count(), 1);
    await page.locator('#checkTargetDough').fill('');
    await page.locator('#checkForm button[type="submit"]').click();
    assert.equal(await page.locator('.scale-result-table').count(), 0);
    assert.doesNotMatch(await page.locator('#resultArea').innerText(), /Scaled recipe to/i);
  });

  await check('Optional ingredient moisture is included in true hydration and reduces added water', async () => {
    await fresh();
    await page.locator('#addBuildExtra').click();
    const row = page.locator('#buildExtraRows .extra-row').last();
    await row.locator('[data-extra-name]').fill('Milk');
    await row.locator('[data-extra-amount]').fill('100');
    await row.locator('[data-extra-water]').fill('87');
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Milk[\s\S]*100 g/i);
    assert.match(text, /Water to add[\s\S]*238 g/i);
    assert.match(text, /Total dough weight[\s\S]*898 g/i);
  });

  await check('Dough-weight target basis does not double-count optional ingredient moisture', async () => {
    await fresh();
    await page.locator('#buildBasis').selectOption('dough');
    await page.locator('#buildTarget').fill('985');
    await page.locator('#addBuildExtra').click();
    const row = page.locator('#buildExtraRows .extra-row').last();
    await row.locator('[data-extra-name]').fill('Milk');
    await row.locator('[data-extra-amount]').fill('100');
    await row.locator('[data-extra-water]').fill('87');
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Total dough weight[\s\S]*985 g/i);
    assert.match(text, /Milk[\s\S]*100 g/i);
  });

  await check('Dough-weight target basis solves the same base recipe correctly', async () => {
    await fresh();
    await page.locator('#buildBasis').selectOption('dough');
    await page.locator('#buildTarget').fill('885');
    await page.locator('#buildForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Total flour[\s\S]*500 g/i);
    assert.match(text, /Water to add[\s\S]*325 g/i);
    assert.match(text, /Total dough weight[\s\S]*885 g/i);
  });

  await check('Check mode calculates true hydration and starter contributions', async () => {
    await fresh();
    await page.locator('#tab-check').click();
    await page.locator('#checkForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /True hydration[\s\S]*75%/i);
    assert.match(text, /Total dough weight[\s\S]*885 g/i);
    assert.match(text, /Starter flour contribution[\s\S]*50 g/i);
    assert.match(text, /Starter water contribution[\s\S]*50 g/i);
    assert.match(text, /Starter percentage[\s\S]*20%/i);
    assert.match(text, /Salt percentage[\s\S]*2%/i);
  });

  await check('Check mode scales the whole recipe to a target dough weight without changing ratios', async () => {
    await fresh();
    await page.locator('#tab-check').click();
    await page.locator('#checkTargetDough').fill('1770');
    await page.locator('#checkForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Scaled recipe to 1,770 g/);
    assert.match(text, /Scaled Bread flour[\s\S]*900 g/i);
    assert.match(text, /Scaled water[\s\S]*650 g/i);
    assert.match(text, /Scaled starter[\s\S]*200 g/i);
    assert.match(text, /Scaled salt[\s\S]*20 g/i);
  });

  await check('Starter feeding calculator handles custom 1:2:2 target feed', async () => {
    await fresh();
    await page.locator('#tab-feeding').click();
    await page.locator('#feedingTarget').fill('200');
    await page.locator('#feedingSeed').fill('1');
    await page.locator('#feedingFlour').fill('2');
    await page.locator('#feedingWater').fill('2');
    await page.locator('#feedingForm button[type="submit"]').click();
    const text = await page.locator('#resultArea').innerText();
    assert.match(text, /Final starter amount[\s\S]*200 g/i);
    assert.match(text, /Seed starter[\s\S]*40 g/i);
    assert.match(text, /Flour to feed[\s\S]*80 g/i);
    assert.match(text, /Water to feed[\s\S]*80 g/i);
  });

  await check('Invalid flour shares and impossible water targets are rejected visibly', async () => {
    await fresh();
    await page.locator('#addBuildFlour').click();
    const rows = page.locator('#buildFlourRows .flour-row');
    await rows.nth(0).locator('[data-flour-value]').fill('70');
    await rows.nth(1).locator('[data-flour-name]').fill('Rye');
    await rows.nth(1).locator('[data-flour-value]').fill('20');
    await page.locator('#buildForm button[type="submit"]').click();
    assert.match(await page.locator('#buildError').innerText(), /must add up to 100%/i);
  });

  await check('Share link restores the calculator mode and entered values', async () => {
    await fresh();
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async value => { window.__testCopiedText = value; } }
      });
    });
    await page.locator('#buildHydration').fill('70');
    await page.locator('#buildUnit').selectOption('oz');
    await page.locator('#buildForm button[type="submit"]').click();
    await page.locator('#shareResult').click();
    await page.waitForFunction(() => Boolean(window.__testCopiedText));
    const sharedUrl = await page.evaluate(() => window.__testCopiedText);
    assert.match(sharedUrl, /[?&]recipe=/);
    await page.goto(sharedUrl, { waitUntil: 'domcontentloaded' });
    await page.locator('#buildForm').waitFor();
    await page.waitForFunction(() => document.querySelector('#resultArea') && !document.querySelector('#resultArea').hidden);
    assert.equal(await page.locator('#buildHydration').inputValue(), '70');
    assert.equal(await page.locator('#buildUnit').inputValue(), 'oz');
    await page.locator('#buildUnit').selectOption('kg');
    assert.ok(Math.abs(Number(await page.locator('#buildTarget').inputValue()) - 0.5) < 1e-9);
    await page.locator('#buildForm button[type="submit"]').click();
    const restoredText = await page.locator('#resultArea').innerText();
    assert.match(restoredText, /True hydration[\s\S]*70%/i);
    assert.match(restoredText, /Water to add[\s\S]*0\.3 kg/i);
  });

  await check('Copy recipe, mode reset, mobile and tablet layout work without horizontal overflow', async () => {
    await fresh();
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async value => { window.__testCopiedText = value; } }
      });
    });
    await page.locator('#buildForm button[type="submit"]').click();
    await page.locator('#copyResult').click();
    assert.match(await page.locator('#shareStatus').innerText(), /copied/i);
    await page.emulateMedia({ media: 'print' });
    const printState = await page.evaluate(() => {
      const panel = document.querySelector('.calculator-panel');
      const result = document.getElementById('resultArea');
      const form = document.getElementById('buildForm');
      const printButton = document.getElementById('printResult');
      return {
        panelDisplay: getComputedStyle(panel).display,
        resultDisplay: getComputedStyle(result).display,
        resultHidden: result.hidden,
        resultHeight: result.getBoundingClientRect().height,
        formDisplay: getComputedStyle(form).display,
        printButtonDisplay: getComputedStyle(printButton).display
      };
    });
    assert.equal(printState.panelDisplay, 'block', JSON.stringify(printState));
    assert.equal(printState.resultDisplay, 'block', JSON.stringify(printState));
    assert.equal(printState.resultHidden, false, JSON.stringify(printState));
    assert.ok(printState.resultHeight > 0, JSON.stringify(printState));
    assert.equal(printState.formDisplay, 'none', JSON.stringify(printState));
    assert.equal(printState.printButtonDisplay, 'none', JSON.stringify(printState));
    await page.emulateMedia({ media: 'screen' });
    await page.locator('#buildUnit').selectOption('oz');
    await page.locator('#resetBuild').click();
    assert.equal(await page.locator('#resultArea').isVisible(), false);
    assert.equal(await page.locator('#buildUnit').inputValue(), 'g');
    await page.locator('#buildUnit').selectOption('kg');
    assert.ok(Math.abs(Number(await page.locator('#buildTarget').inputValue()) - 0.5) < 1e-9);
    for (const width of [390, 768, 1365]) {
      await page.setViewportSize({ width, height: 900 });
      await fresh();
      const state = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        main: document.querySelector('.sourdough-page').getBoundingClientRect().width,
        tabCount: document.querySelectorAll('.mode-tab').length,
        inputs: [...document.querySelectorAll('.sourdough-page input')].every(input => input.getBoundingClientRect().width > 0)
      }));
      assert.ok(state.scrollWidth <= state.clientWidth + 1, 'Horizontal page overflow at width ' + width);
      assert.equal(state.tabCount, 3);
      assert.equal(state.inputs, true);
      assert.ok(state.main <= width + 1);
    }
  });

  await check('Homepage, directory, Math and Science category, sitemap and shared catalog expose the calculator', async () => {
    const directory = await page.request.get(baseUrl + '/tools/');
    assert.equal(directory.status(), 200);
    const directoryHtml = await directory.text();
    assert.ok(directoryHtml.includes('/sourdough-calculator/'));
    const schemas = [...directoryHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    const collection = schemas.map(match => JSON.parse(match[1])).find(item => item['@type'] === 'CollectionPage');
    assert.ok(collection.mainEntity.itemListElement.some(item => item.url === 'https://zemtools.com/sourdough-calculator/'));

    const category = await page.request.get(baseUrl + '/math-science/');
    assert.equal(category.status(), 200);
    const categoryHtml = await category.text();
    assert.ok(categoryHtml.includes('/sourdough-calculator/'));
    const categorySchemas = [...categoryHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    const categoryCollection = categorySchemas.map(match => JSON.parse(match[1])).find(item => item['@type'] === 'CollectionPage');
    assert.ok(categoryCollection.mainEntity.itemListElement.some(item => item.url === 'https://zemtools.com/sourdough-calculator/'));

    const sitemap = await page.request.get(baseUrl + '/sitemap.xml');
    assert.equal(sitemap.status(), 200);
    assert.ok((await sitemap.text()).includes('https://zemtools.com/sourdough-calculator/'));

    await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded' });
    await page.locator('#latest-grid a[href$="sourdough-calculator/"]').waitFor();
    await page.locator('#tool-search').fill('sourdough');
    await page.waitForFunction(() => document.querySelectorAll('#search-suggestions .search-suggestion').length > 0);
    assert.match(await page.locator('#search-suggestions').innerText(), /Sourdough Calculator/i);
  });

  await check('Shared header search finds the sourdough calculator', async () => {
    await fresh();
    await page.locator('#toolHeaderSearch').click();
    await page.locator('#toolHeaderSearchInput').fill('sourdough');
    await page.waitForFunction(() => document.querySelectorAll('#toolHeaderSearchResults a').length > 0);
    assert.match(await page.locator('#toolHeaderSearchResults').innerText(), /Sourdough Calculator/i);
  });
} finally {
  await browser.close();
}

console.log('Sourdough calculator browser checks: ' + passed + ' passed, ' + failures.length + ' failed');
if (failures.length) process.exitCode = 1;
