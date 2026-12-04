import { getBaseUrl } from './helpers/base-url.mjs';
import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const baseUrl = getBaseUrl();

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const failures = [];
let passed = 0;

async function check(name, fn) {
  try { await fn(); passed++; console.log('PASS', name); }
  catch (error) { failures.push({ name, error: error.message }); console.error('FAIL', name, error.message); }
}
async function calculateAddition(expression) {
  await page.locator('[data-mode="add"]').click();
  await page.locator('#addInput').fill(expression);
  await page.locator('#calculateBtn').click();
}

try {
  await page.goto(baseUrl + '/calculator/', { waitUntil: 'domcontentloaded' });

  await check('Report-problem control stays fixed to the viewport on mobile and desktop', async () => {
    const reportButton = page.locator('#reportProblemBtn');
    assert.equal(await reportButton.count(), 1);

    await page.setViewportSize({ width: 390, height: 844 });
    const mobileStyle = await reportButton.evaluate(el => {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return { position: style.position, right: Math.round(window.innerWidth - rect.right), bottom: Math.round(window.innerHeight - rect.bottom) };
    });
    assert.equal(mobileStyle.position, 'fixed');
    assert.ok(mobileStyle.right >= 8 && mobileStyle.right <= 16, 'Mobile control should stay near the viewport right edge');
    assert.ok(mobileStyle.bottom >= 8 && mobileStyle.bottom <= 16, 'Mobile control should stay near the viewport bottom edge');

    await page.setViewportSize({ width: 320, height: 780 });
    const narrowGeometry = await reportButton.evaluate(el => {
      const rect = el.getBoundingClientRect();
      const clear = document.querySelector('#clearBtn').getBoundingClientRect();
      const title = document.querySelector('.card-head h2').getBoundingClientRect();
      const overlaps = other => !(rect.right <= other.left || rect.left >= other.right || rect.bottom <= other.top || rect.top >= other.bottom);
      return {
        position: getComputedStyle(el).position,
        width: Math.round(rect.width),
        right: Math.round(window.innerWidth - rect.right),
        bottom: Math.round(window.innerHeight - rect.bottom),
        overlapsClear: overlaps(clear),
        overlapsTitle: overlaps(title),
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
      };
    });
    assert.equal(narrowGeometry.position, 'fixed');
    assert.equal(narrowGeometry.width, 28);
    assert.equal(narrowGeometry.right, 4);
    assert.equal(narrowGeometry.bottom, 12);
    assert.equal(narrowGeometry.overlapsClear, false, 'Narrow Report control must not cover Clear');
    assert.equal(narrowGeometry.overlapsTitle, false, 'Narrow Report control must not cover the calculator title');
    assert.equal(narrowGeometry.overflow, false);

    await page.setViewportSize({ width: 1365, height: 900 });
    assert.equal(await reportButton.evaluate(el => getComputedStyle(el).position), 'fixed');
  });
  await check('Calculation engine is loaded separately from the page adapter', async () => {
    assert.equal(await page.evaluate(() => typeof window.ZemToolsSignificantFiguresEngine.calculate), 'function');
  });

  await check('Page loads with significant-figures calculator and multi-step expression engine', async () => {
    assert.match(await page.title(), /Significant Figures Calculator/i);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://zemtools.com/calculator/');
    assert.equal(await page.evaluate(() => typeof window.ZemToolsSignificantFiguresExpression.calculateWithClassroomPrecision), 'function');
  });

  await check('Search metadata and WebApplication schema describe expression, power, log and exact-value support', async () => {
    assert.match(await page.title(), /Count, Round & Expressions/i);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    assert.match(description, /multi-step expressions|expressions with arithmetic/i);
    assert.match(description, /powers, logarithms and explicit exact-value precision/i);
    const appSchema = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());
    assert.equal(appSchema['@type'], 'WebApplication');
    assert.ok(appSchema.featureList.includes('Explicit exact-value operand syntax'));
  });

  await check('On-page contents links stay on the calculator and match their exact section headings', async () => {
    const contents = page.locator('.sigfig-contents');
    assert.equal(await contents.count(), 1);
    const links = contents.locator('a');
    assert.equal(await links.count(), 8);

    const entries = await links.evaluateAll(items => items.map(link => {
      const url = new URL(link.href);
      const targetId = url.hash.slice(1);
      const target = document.getElementById(targetId);
      return {
        label: link.textContent.trim().replace(/\s+/g, ' '),
        path: url.pathname,
        hash: url.hash,
        targetId,
        targetText: target?.textContent.trim().replace(/\s+/g, ' ') ?? null
      };
    }));

    const targets = entries.map(entry => entry.targetId);
    assert.equal(new Set(targets).size, targets.length, 'Contents targets must be unique');
    for (const entry of entries) {
      assert.equal(entry.path, '/calculator/', 'Contents link must stay on /calculator/: ' + entry.label);
      assert.ok(entry.hash, 'Contents link must have a section fragment: ' + entry.label);
      assert.equal(await page.locator('#' + entry.targetId).count(), 1, 'Missing contents target: ' + entry.targetId);
      assert.equal(entry.label, entry.targetText, 'Contents label must match its actual heading: ' + entry.targetId);
    }

    for (let index = 0; index < entries.length; index++) {
      const entry = entries[index];
      await links.nth(index).click();
      await page.waitForFunction(id => window.location.pathname === '/calculator/' && window.location.hash === '#' + id, entry.targetId);
      const current = new URL(page.url());
      assert.equal(current.pathname, '/calculator/', 'Click must not navigate to Home or All Tools');
      assert.equal(current.hash, entry.hash, 'Click must reach the matching section');
    }

    await page.goto(baseUrl + '/calculator/', { waitUntil: 'domcontentloaded' });
    await page.setViewportSize({ width: 320, height: 800 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Sources section distinguishes supporting references from calculator-specific classroom rules', async () => {
    const sourcesHeading = page.locator('#sigfig-sources');
    assert.equal(await sourcesHeading.count(), 1);
    const sourcesParagraph = sourcesHeading.locator('xpath=following-sibling::p[1]');
    assert.equal(await sourcesParagraph.count(), 1);
    assert.equal(await sourcesParagraph.locator('a[href^="https://openstax.org/"]').count(), 1);
    assert.equal(await sourcesParagraph.locator('a[href^="https://www.nist.gov/"]').count(), 1);
    assert.match(await sourcesParagraph.innerText(), /do not prescribe every significant-figure classroom convention/i);
  });

  await check('Learning guide and FAQs explain logarithm, antilogarithm, power and exact-value precision', async () => {
    const guide = (await page.locator('.sigfig-guide').innerText()).replace(/\s+/g, ' ');
    assert.match(guide, /log\(x\).*ln\(x\).*decimal places/i);
    assert.match(guide, /antilog\(x\).*exp\(x\).*decimal places/i);
    assert.match(guide, /For a power.*significant figures in the base/i);
    assert.match(guide, /measured value.*exact\(x\)/i);
    const faq = (await page.locator('.faq button').allInnerTexts()).join(' ');
    assert.match(faq, /How do logarithms affect significant figures/i);
    assert.match(faq, /How do I mark an exact counted value/i);
  });

  await check('Precision rule reference covers all classroom modes and fits a narrow viewport', async () => {
    const table = page.locator('#sigfigPrecisionRules');
    assert.equal(await table.count(), 1);
    assert.equal(await table.locator('tbody tr').count(), 8);
    const rules = (await table.innerText()).replaceAll('\n', ' ').replaceAll('\t', ' ');

    assert.match(rules, /Addition and subtraction/i);
    assert.match(rules, /Multiplication and division/i);
    assert.match(rules, /Logarithms/i);
    assert.match(rules, /Antilogarithms and exponentials/i);
    assert.match(rules, /Powers/i);
    assert.ok(rules.includes('dp(result) = min(dp(measured terms))'));
    assert.ok(rules.includes('sf(result) = min(sf(measured factors))'));
    assert.ok(rules.includes('dp(log(x)) = sf(x)'));
    assert.ok(rules.includes('dp(ln(x)) = sf(x)'));
    assert.ok(rules.includes('sf(10^x) = dp(x)'));
    assert.ok(rules.includes('sf(e^x) = dp(x)'));
    assert.ok(rules.includes('sf(a^b) = sf(a)'));
    assert.ok(rules.includes('exact(x)'));
    assert.ok(rules.includes('guard digits'));
    assert.ok(rules.includes('round once at the end'));
    assert.ok(rules.includes('HALF_UP'));
    assert.ok(rules.includes('ties-to-even'));

    const guideText = (await page.locator('.sigfig-guide').innerText()).replaceAll('\n', ' ').replaceAll('\t', ' ');
    assert.match(guideText, /dp means decimal places.*sf means significant figures/i);

    await page.setViewportSize({ width: 320, height: 800 });
    const layout = await page.evaluate(() => {
      const wrap = document.querySelector('.sigfig-precision-table-wrap');
      const tableElement = document.querySelector('#sigfigPrecisionRules');
      return {
        documentOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        tableWidth: tableElement.getBoundingClientRect().width,
        wrapWidth: wrap.clientWidth
      };
    });
    assert.equal(layout.documentOverflow, false);
    assert.ok(layout.tableWidth <= layout.wrapWidth + 1, 'The precision table should wrap inside its mobile container');
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Measurement-precision example distinguishes written digits from instrument-supported precision', async () => {
    const section = page.locator('#sigfig-measurement-example');
    assert.equal(await section.count(), 1);
    const lessonParagraph = await page.locator('#sigfig-measurement-context + p').innerText();
    const lesson = [lessonParagraph, await section.innerText()].join(' ').replace(/\s+/g, ' ');
    assert.match(lesson, /nearest 0[.]1 cm/i);
    assert.match(lesson, /12[.]5 cm.*3 significant figures/i);
    assert.match(lesson, /12[.]51 cm.*4 significant figures/i);
    assert.match(lesson, /counts digits as written/i);
    assert.match(lesson, /cannot infer the resolution of the instrument or method/i);
    const nistLink = section.locator('a[href="https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc451.htm"]');
    assert.equal(await nistLink.count(), 1);
    assert.match(await nistLink.innerText(), /NIST measurement-system resolution/i);
    assert.equal(await page.locator('#sigfig-measurement-context').evaluate(el => getComputedStyle(el).scrollMarginTop), '88px');

    const ordinary = section.locator('[data-measurement-example="12.5"]');
    await ordinary.click();
    assert.equal(await page.locator('[data-mode="count"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#numberInput').inputValue(), '12.5');
    assert.equal(await page.locator('#resultValue').innerText(), '3');

    const finer = section.locator('[data-measurement-example="12.51"]');
    await finer.click();
    assert.equal(await page.locator('#numberInput').inputValue(), '12.51');
    assert.equal(await page.locator('#resultValue').innerText(), '4');

    await page.setViewportSize({ width: 320, height: 800 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Worked examples load their expressions and calculate by mouse or keyboard', async () => {
    const additionExample = page.locator('[data-worked-expression="12.3 + 4.56"]');
    assert.equal(await additionExample.evaluate(el => el.tagName), 'BUTTON');
    await additionExample.click();
    assert.equal(await page.locator('[data-mode="add"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#addInput').inputValue(), '12.3 + 4.56');
    assert.equal(await page.locator('#resultValue').innerText(), '16.9');

    const divisionExample = page.locator('[data-worked-expression="100.0 ÷ 3.00"]');
    await divisionExample.focus();
    await divisionExample.press('Enter');
    assert.equal(await page.locator('[data-mode="multiply"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#multiplyInput').inputValue(), '100.0 ÷ 3.00');
    assert.equal(await page.locator('#resultValue').innerText(), '33.3');

    const multiplicationExample=page.locator('[data-worked-mode="multiply"][data-worked-expression="5.2 × 3.1"]');
    await multiplicationExample.click();
    assert.equal(await page.locator('[data-mode="multiply"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#multiplyInput').inputValue(), '5.2 × 3.1');
    assert.equal(await page.locator('#resultValue').innerText(), '16');
    assert.equal(await page.locator('#sigCount').innerText(), '2');
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '16');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '1.6 × 10^1');
    assert.equal(await page.locator('#eResultFormat').innerText(), '1.6E+1');
    const productSteps=await page.locator('#calculationStepList').innerText();
    assert.match(productSteps,/16\.12/);
    assert.match(productSteps,/2 significant figures/);
    assert.equal(await page.locator('#expressionOperands').isVisible(),true);
    assert.equal(await page.locator('#expressionOperandList > li').count(),2);
    assert.equal(await page.locator('#expressionOperandList > li').nth(0).locator('[data-kind="significant"]').count(),2);
    assert.equal(await page.locator('#expressionOperandList > li').nth(1).locator('[data-kind="significant"]').count(),2);

    const smallMultiplicationExample=page.locator('[data-worked-mode="multiply"][data-worked-expression="0.00450 × 2.0"]');
    await smallMultiplicationExample.click();
    assert.equal(await page.locator('#multiplyInput').inputValue(), '0.00450 × 2.0');
    assert.equal(await page.locator('#sigCount').innerText(), '2');
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '0.0090');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '9.0 × 10^-3');
    assert.equal(await page.locator('#eResultFormat').innerText(), '9.0E-3');
    assert.match(await page.locator('#calculationStepList').innerText(),/2 significant figures/);
  });

  await check('Count quick example loads 0.004500 and reports four significant figures', async () => {
    await page.locator('[data-worked-mode="count"][data-worked-expression="0.004500"]').click();
    assert.equal(await page.locator('[data-mode="count"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#numberInput').inputValue(), '0.004500');
    assert.equal(await page.locator('#targetInput').inputValue(), '');
    assert.equal(await page.locator('#resultValue').innerText(), '4');
    assert.equal(await page.locator('#resultFormats').isVisible(), true);
    assert.equal(await page.locator('#resultFormatsTitle').innerText(), 'Equivalent input formats');
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '0.004500');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '4.500 × 10^-3');
    assert.equal(await page.locator('#eResultFormat').innerText(), '4.500E-3');
    assert.match(await page.locator('#resultFormatsHint').innerText(), /same input value/i);
  });

  await check('Round quick example loads 3.14159 with a three-figure target and reports 3.14', async () => {
    await page.locator('[data-worked-mode="round"][data-worked-expression="3.14159"]').click();
    assert.equal(await page.locator('[data-mode="round"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#numberInput').inputValue(), '3.14159');
    assert.equal(await page.locator('#targetInput').inputValue(), '3');
    assert.equal(await page.locator('#resultValue').innerText(), '3.14');
    assert.equal(await page.locator('#resultFormats').isVisible(), true);
    assert.equal(await page.locator('#resultFormatsTitle').innerText(), 'Equivalent result formats');
  });

  await check('Ambiguous trailing-zero quick example warns without inventing a count or final result', async () => {
    await page.locator('[data-worked-mode="count"][data-worked-expression="1200"]').click();
    assert.equal(await page.locator('[data-mode="count"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#numberInput').inputValue(), '1200');
    assert.match(await page.locator('#resultSub').innerText(), /ambiguous/i);
    assert.equal(await page.locator('#digitBreakdown').isVisible(), false);
    assert.equal(await page.locator('#copyResultBtn').isVisible(), false);
    assert.equal(await page.locator('#shareResultBtn').isVisible(), false);
    assert.equal(await page.locator('#resultFormats').isVisible(), false);
  });

  await check('Individual Copy Result copies the current result and hides after invalid input', async () => {
    await calculateAddition('12.11 + 18.0');
    const copyButton = page.locator('#copyResultBtn');
    assert.equal(await copyButton.isVisible(), true);
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async value => { window.__zemCopiedResult = value; } }
      });
    });
    await copyButton.click();
    await page.waitForFunction(() => window.__zemCopiedResult === '30.1');
    assert.equal(await page.locator('#resultCopyStatus').innerText(), 'Result copied.');

    await page.locator('#addInput').fill('not-a-number + 2.0');
    await page.locator('#calculateBtn').click();
    assert.equal(await copyButton.isVisible(), false);
  });

  await check('Ordinary decimal addition rounds to least precise decimal place', async () => {
    await calculateAddition('12.11 + 18.0');
    assert.equal(await page.locator('#resultValue').innerText(), '30.1');
    assert.equal(await page.locator('#sigCount').innerText(), '3');
  });

  await check('Scientific-notation addition rounds to the correct place value', async () => {
    await calculateAddition('1.2e3 + 1.2e3');
    assert.equal(await page.locator('#resultValue').innerText(), '2.4e+3');
    assert.equal(await page.locator('#resultSub').innerText(), 'rounded to nearest 100');
    assert.equal(await page.locator('#sigCount').innerText(), '2');
  });

  await check('Mixed-scale addition respects the coarsest operand precision', async () => {
    await calculateAddition('1.2e3 + 12');
    assert.equal(await page.locator('#resultValue').innerText(), '1.2e+3');
    assert.equal(await page.locator('#sigCount').innerText(), '2');
  });

  await check('Negative scientific-notation subtraction rounds symmetrically', async () => {
    await calculateAddition('1.2e3 - 1.3e3');
    assert.equal(await page.locator('#resultValue').innerText(), '-1e+2');
    assert.equal(await page.locator('#sigCount').innerText(), '1');
  });

  await check('Multiplication displays trailing zeros to make precision explicit', async () => {
    await page.locator('[data-mode="multiply"]').click();
    await page.locator('#multiplyInput').fill('2.50 × 4.0');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '1.0e+1');
    assert.equal(await page.locator('#sigCount').innerText(), '2');
  });

  await check('Expression mode applies precedence and propagates the final decimal-place bound', async () => {
    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('12.13 + 1.72 * 3.4');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '18.0');
    assert.equal(await page.locator('#fullPrecision').innerText(), '17.978');
    assert.equal(await page.locator('#sigCount').innerText(), '1 decimal place (3 significant figures)');
    assert.equal(await page.locator('#expressionTrace').isVisible(), true);
    const trace = await page.locator('#expressionTraceList').innerText();
    assert.match(trace, /5\.848/);
    assert.match(trace, /1 decimal place/);
    assert.equal(await page.locator('#copyResultBtn').isVisible(), true);
  });

  await check('Cancellation-sensitive subtraction reports its classroom answer with a separate uncertainty caution', async () => {
    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('100.0 - 99.9');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '0.1');
    assert.match(await page.locator('#expressionTraceWarning').innerText(), /do not quantify relative measurement uncertainty/i);
    assert.equal(await page.locator('#copyResultBtn').isVisible(), true);

    await page.locator('#expressionInput').fill('100.0 - 100.0');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '0.0');
    assert.match(await page.locator('#expressionTraceWarning').innerText(), /zero central difference/i);
  });

  await check('Expression target only reduces the propagated significant-figure precision', async () => {
    await page.locator('[data-mode="expression"]').click();
    const target = page.locator('#expressionTargetInput');
    await page.locator('#expressionInput').fill('12.13 + 1.72 * 3.4');
    await target.fill('2');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '18');
    assert.equal(await page.locator('#sigCount').innerText(), '2 significant figures (requested maximum 2; propagated limit 3)');

    await target.fill('5');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '18.0');
    assert.equal(await page.locator('#sigCount').innerText(), '3 significant figures (requested maximum 5; propagated limit 3)');

    await page.locator('#expressionInput').fill('2.00 ^ 3');
    await target.fill('2');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '8.0');

    await page.locator('#expressionInput').fill('log(100)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), 'Review required');
    assert.equal(await page.locator('#copyResultBtn').isVisible(), false);

    await page.locator('#clearBtn').click();
    assert.equal(await target.inputValue(), '');
  });

  await check('Result card shows decimal, scientific and E notation for the same rounded result', async () => {
    await page.locator('[data-mode="multiply"]').click();
    await page.locator('#multiplyInput').fill('2.50 × 4.0');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '1.0e+1');
    assert.equal(await page.locator('#resultFormats').isVisible(), true);
    assert.match(await page.locator('#resultFormats .sigfig-result-formats-hint').first().innerText(), /E\+1 to mean × 10\^1.*E-3 to mean × 10\^-3/);
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '10 (2 s.f.)');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '1.0 × 10^1');
    assert.equal(await page.locator('#eResultFormat').innerText(), '1.0E+1');

    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('12.13 + 1.72 * 3.4');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '18.0');
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '18.0');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '1.80 × 10^1');
    assert.equal(await page.locator('#eResultFormat').innerText(), '1.80E+1');

    await page.locator('[data-mode="count"]').click();
    await page.locator('#numberInput').fill('0.004560');
    await page.locator('#calculateBtn').click();
    // Count mode still reports 4; its notation panel explicitly describes the original input.
    assert.equal(await page.locator('#resultValue').innerText(), '4');
    assert.equal(await page.locator('#sigCount').innerText(), '4');
    assert.equal(await page.locator('#resultFormatsTitle').innerText(), 'Equivalent input formats');
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '0.004560');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '4.560 × 10^-3');
    assert.equal(await page.locator('#eResultFormat').innerText(), '4.560E-3');
    assert.match(await page.locator('#resultFormatsHint').innerText(), /Input has 6 decimal places/i);

    await page.locator('[data-mode="multiply"]').click();
    await page.locator('#multiplyInput').fill('0.00450 × 2.0');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '0.0090');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '9.0 × 10^-3');
    assert.equal(await page.locator('#eResultFormat').innerText(), '9.0E-3');

    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('log(100)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultFormats').isVisible(), false);

    await page.locator('[data-mode="count"]').click();
    await page.locator('#numberInput').fill('1200');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultFormats').isVisible(), false);

    await page.locator('#clearBtn').click();
    assert.equal(await page.locator('#resultFormats').isVisible(), false);
  });


  await check('Carry rounding explains why 10.0, 1.00 × 10^1 and 1.00E+1 all preserve three significant figures', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('[data-mode="round"]').click();
    await page.locator('#numberInput').fill('9.996');
    await page.locator('#targetInput').fill('3');
    await page.locator('#calculateBtn').click();

    assert.equal(await page.locator('#resultValue').innerText(), '1.00e+1');
    assert.equal(await page.locator('#sigCount').innerText(), '3');
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '10.0');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '1.00 × 10^1');
    assert.equal(await page.locator('#eResultFormat').innerText(), '1.00E+1');

    const carryNote = page.locator('#resultCarryPrecisionNote');
    assert.equal(await carryNote.count(), 1);
    assert.equal(await carryNote.isVisible(), true);
    assert.match(await carryNote.innerText(), /9\.996.*3 significant figures becomes 10\.0/i);
    assert.match(await carryNote.innerText(), /trailing zero is significant/i);
    assert.match(await carryNote.innerText(), /1\.00 × 10\^1.*1\.00E\+1/i);

    await page.setViewportSize({ width: 320, height: 800 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
    await page.setViewportSize({ width: 1365, height: 900 });

    await page.locator('#numberInput').fill('3.14159');
    await page.locator('#calculateBtn').click();
    assert.equal(await carryNote.isVisible(), false, 'Carry explanation must not appear when rounding does not change the leading place');

    await page.locator('#clearBtn').click();
    assert.equal(await carryNote.isVisible(), false);
  });

  await check('Expression operands underline each last significant digit from the original AST tokens', async () => {
    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('12.13 + 1.72 * 3.4');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#expressionOperands').isVisible(), true);
    const operands = page.locator('#expressionOperandList > li');
    assert.equal(await operands.count(), 3);
    assert.deepEqual(
      await operands.evaluateAll(rows => rows.map(row => row.querySelector('.last-significant-digit')?.textContent)),
      ['3', '2', '4']
    );
    assert.equal(await operands.nth(0).locator('.last-significant-digit').getAttribute('aria-label').then(value => /last reliable significant digit/.test(value)), true);
  });

  await check('Expression operand visual flags ambiguous integer trailing zeroes without guessing', async () => {
    await page.locator('#expressionInput').fill('1200 * 2.0');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), 'Review required');
    const operands = page.locator('#expressionOperandList > li');
    assert.equal(await operands.count(), 2);
    assert.equal(await operands.nth(0).locator('.last-significant-digit').innerText(), '2');
    assert.match(await operands.nth(0).innerText(), /ambiguous whole-number trailing zeroes/i);
    assert.equal(await operands.nth(1).locator('.last-significant-digit').innerText(), '0');
  });

  await check('Expression operand markers retain scientific-notation mantissa precision', async () => {
    await page.locator('#expressionInput').fill('1.200e3 / 2.00');
    await page.locator('#calculateBtn').click();
    const operands = page.locator('#expressionOperandList > li');
    assert.equal(await operands.count(), 2);
    assert.equal(await operands.nth(0).locator('.last-significant-digit').innerText(), '0');
    assert.equal(await operands.nth(0).locator('[data-kind="exponent"]').count(), 1);
    assert.equal(await operands.nth(1).locator('.last-significant-digit').innerText(), '0');
  });

  await check('Exponentiation respects power precedence and preserves the base significant figures', async () => {
    await page.locator('#expressionInput').fill('2.00 ^ 3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '8.00');
    assert.match(await page.locator('#expressionTraceList').innerText(), /Exponentiation/);
    await page.locator('#expressionInput').fill('2 ^ 3 ^ 2');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#fullPrecision').innerText(), '512');
  });

  await check('Explicit exact operands do not limit a measured addition or multiplication', async () => {
    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('18.0 + exact(1.013)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '19.0');
    assert.equal(await page.locator('#expressionOperandList > li').nth(1).getAttribute('data-exact'), 'true');
    assert.match(await page.locator('#expressionOperandList > li').nth(1).innerText(), /does not limit the expression precision/i);
    assert.equal(await page.locator('#expressionOperandList > li').nth(1).locator('.last-significant-digit').count(), 0);
    await page.locator('#expressionInput').fill('15.23 * exact(3.600)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '54.83');
  });

  await check('Expressions made entirely of exact values show calculator precision, not a guessed sig-fig count', async () => {
    await page.locator('#expressionInput').fill('exact(12) + exact(1)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '13');
    assert.match(await page.locator('#sigCount').innerText(), /no measured-input limit/i);
  });

  await check('exact() rejects calculated expressions so exactness must be declared per numeric value', async () => {
    await page.locator('#expressionInput').fill('exact(2 + 3)');
    await page.locator('#calculateBtn').click();
    assert.match(await page.locator('#resultSub').innerText(), /exact\(\) accepts one numeric literal only/i);
  });

  await check('Power result precision depends on the base, not ambiguous integer exponent notation', async () => {
    await page.locator('#expressionInput').fill('2.00 ^ 10');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#fullPrecision').innerText(), '1024');
    assert.equal(await page.locator('#resultValue').innerText(), '1.02e+3');
    await page.locator('#expressionInput').fill('1200 ^ 2');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), 'Review required');
  });

  await check('Antilogarithm and natural exponential use exponent decimal places as significant figures', async () => {
    await page.locator('#expressionInput').fill('antilog(2.00)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '1.0e+2');
    assert.match(await page.locator('#expressionTraceList').innerText(), /Common antilogarithm/);
    await page.locator('#expressionInput').fill('exp(1.20)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '3.3');
    assert.match(await page.locator('#expressionTraceList').innerText(), /Natural exponential/);
  });

  await check('Antilogarithm with no exponent decimal places requires review rather than invented precision', async () => {
    await page.locator('#expressionInput').fill('antilog(2)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), 'Review required');
    assert.match(await page.locator('#expressionTraceWarning').innerText(), /ambiguous/i);
  });

  await check('Non-real powers and unsafe exponent magnitudes are rejected', async () => {
    await page.locator('#expressionInput').fill('(-2.00) ^ 0.5');
    await page.locator('#calculateBtn').click();
    assert.match(await page.locator('#resultSub').innerText(), /negative base requires an integer exponent/i);
    await page.locator('#expressionInput').fill('2 ^ 1001');
    await page.locator('#calculateBtn').click();
    assert.match(await page.locator('#resultSub').innerText(), /exponent magnitude cannot exceed 1000/i);
  });

  await check('Expression mode respects parentheses and reverse precision propagation', async () => {
    await page.locator('#expressionInput').fill('(12.13 + 1.72) * 3.4');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '47');
    assert.equal(await page.locator('#fullPrecision').innerText(), '47.09');
    assert.equal(await page.locator('#sigCount').innerText(), '2 significant figures');
  });

  await check('Expression mode accepts × and ÷ symbols and returns the competitor-matched result', async () => {
    await page.locator('#expressionInput').fill('3.14 ÷ 7.58 − 3.15');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '-2.74');
    assert.equal(await page.locator('#sigCount').innerText(), '2 decimal places (3 significant figures)');
  });

  await check('Long expression precision traces wrap without horizontal overflow at 320px', async () => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.locator('#expressionInput').fill('3.14 / 7.58 - 3.15');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#expressionTrace').isVisible(), true);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Expression examples activate and calculate the selected expression', async () => {
    const example = page.locator('[data-expression-example="(12.13 + 1.72) * 3.4"]');
    await example.click();
    assert.equal(await page.locator('[data-mode="expression"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#expressionInput').inputValue(), '(12.13 + 1.72) * 3.4');
    assert.equal(await page.locator('#resultValue').innerText(), '47');
  });

  await check('Ambiguous whole-number precision requires review and prevents copying a final answer', async () => {
    await page.locator('#expressionInput').fill('1200 * 2.0');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), 'Review required');
    assert.equal(await page.locator('#fullPrecision').innerText(), '2400');
    assert.match(await page.locator('#expressionTraceWarning').innerText(), /ambiguous-precision|ambiguous/i);
    assert.equal(await page.locator('#copyResultBtn').isVisible(), false);
  });

  await check('Expression parser rejects division by zero and leaves copy hidden', async () => {
    await page.locator('#expressionInput').fill('1 / 0');
    await page.locator('#calculateBtn').click();
    assert.match(await page.locator('#resultSub').innerText(), /divide by zero/i);
    assert.equal(await page.locator('#copyResultBtn').isVisible(), false);
  });

  await check('OmniCalculator documented rounding example: 24.0725 to 3 significant figures is 24.1', async () => {
    await page.locator('[data-mode="round"]').click();
    await page.locator('#numberInput').fill('24.0725');
    await page.locator('#targetInput').fill('3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '24.1');
    assert.equal(await page.locator('#sigCount').innerText(), '3');
  });

  await check('Pearson documented rounding example: 3.14159 to 3 significant figures is 3.14', async () => {
    await page.locator('[data-mode="round"]').click();
    await page.locator('#numberInput').fill('3.14159');
    await page.locator('#targetInput').fill('3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '3.14');
    assert.equal(await page.locator('#sigCount').innerText(), '3');
  });

  await check('Rounding retains requested trailing significant zeros across all result formats', async () => {
    await page.locator('[data-mode="round"]').click();
    await page.locator('#numberInput').fill('9.996');
    await page.locator('#targetInput').fill('3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '1.00e+1');
    assert.equal(await page.locator('#sigCount').innerText(), '3');
    assert.equal(await page.locator('#resultFormats').isVisible(), true);
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '10.0');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '1.00 × 10^1');
    assert.equal(await page.locator('#eResultFormat').innerText(), '1.00E+1');
    assert.match(await page.locator('#resultCarryPrecisionNote').innerText(), /trailing zero is significant/i);
    assert.equal(await page.locator('#digitTokenRow [data-kind="significant"]').count(), 4);
  });

  await check('Ordinary three-digit rounding stays in ordinary notation', async () => {
    await page.locator('[data-mode="round"]').click();
    await page.locator('#numberInput').fill('123.45');
    await page.locator('#targetInput').fill('3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '123');
  });

  await check('Repeating division discloses the finite calculator precision', async () => {
    await page.locator('[data-mode="multiply"]').click();
    await page.locator('#multiplyInput').fill('1 ÷ 3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#fullPrecisionLabel').innerText(), 'Calculator precision (40 significant digits)');
    assert.equal(await page.locator('#sigCount').innerText(), '1');
  });

  await check('Very small scientific-notation values can be rounded without toFixed range errors', async () => {
    await page.locator('[data-mode="round"]').click();
    await page.locator('#numberInput').fill('1e-200');
    await page.locator('#targetInput').fill('2');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '1.0e-200');
    assert.equal(await page.locator('#sigCount').innerText(), '2');
  });

  await check('Counting significant figures respects trailing decimal zeros', async () => {
    await page.locator('[data-mode="count"]').click();
    await page.locator('#numberInput').fill('0.004560');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '4');
  });

  await check('Digit breakdown labels significant and leading-zero characters accessibly', async () => {
    await page.locator('[data-mode="count"]').click();
    await page.locator('#numberInput').fill('0.004560');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#digitBreakdown').isVisible(), true);
    assert.equal(await page.locator('#digitTokenRow [data-kind="significant"]').count(), 4);
    assert.equal(await page.locator('#digitTokenRow [data-kind="leading-zero"]').count(), 3);
    assert.match(await page.locator('#digitTokenRow [data-kind="leading-zero"]').first().getAttribute('aria-label'), /not significant/i);
  });

  await check('Ambiguous whole-number trailing zeros show a warning and no misleading notation formats', async () => {
    await page.locator('#numberInput').fill('1200');
    await page.locator('#calculateBtn').click();
    assert.match(await page.locator('#resultSub').innerText(), /ambiguous/i);
    assert.equal(await page.locator('#digitBreakdown').isHidden(), true);
    assert.equal(await page.locator('#resultFormats').isHidden(), true);
  });

  await check('Scientific notation separates exponent digits from significant figures', async () => {
    await page.locator('#numberInput').fill('1.200e3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '4');
    assert.equal(await page.locator('#digitTokenRow [data-kind="exponent"]').count(), 1);
    assert.equal(await page.locator('#digitTokenRow [data-kind="significant"]').count(), 4);
    assert.equal(await page.locator('#resultFormats').isVisible(), true);
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '1200 (4 s.f.)');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '1.200 × 10^3');
    assert.equal(await page.locator('#eResultFormat').innerText(), '1.200E+3');
  });

  await check('Count mode keeps Enter-key calculation functional', async () => {
    await page.locator('#numberInput').fill('1002');
    await page.locator('#numberInput').press('Enter');
    assert.equal(await page.locator('#resultValue').innerText(), '4');
    assert.equal(await page.locator('#digitBreakdown').isVisible(), true);
  });

  await check('Digit explanation panel has no horizontal overflow at 320px', async () => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.locator('#numberInput').fill('1,234.50');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultFormats').isVisible(), true);
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '1234.50');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '1.23450 × 10^3');
    assert.equal(await page.locator('#eResultFormat').innerText(), '1.23450E+3');
    assert.match(await page.locator('#resultFormatsHint').innerText(), /Input has 2 decimal places/i);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    assert.equal(overflow, false);
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Practice mode is separate from worked examples and starts with a seven-question set', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('#sigfigPractice').isVisible(), true);
    assert.equal(await page.locator('.support-grid .example-button').count(), 8);
    assert.equal(await page.locator('#sigfigPracticeStartBtn').isVisible(), true);
    assert.equal(await page.locator('#sigfigPracticePanel').isVisible(), false);

    await page.locator('#sigfigPracticeStartBtn').click();
    assert.equal(await page.locator('#sigfigPracticePanel').isVisible(), true);
    assert.equal(await page.locator('#sigfigPracticeProgress').innerText(), 'Question 1 of 7');
    assert.match(await page.locator('#sigfigPracticePrompt').innerText(), /0\.006070/);
    assert.equal(await page.locator('#sigfigPracticeOptions input[name="sigfigPracticeAnswer"]').count(), 4);
    assert.equal(await page.locator('#sigfigPracticeCheckBtn').isDisabled(), true);
    assert.equal(await page.locator('#sigfigPracticeFeedback').innerText(), '');
  });

  await check('Practice mode checks a correct answer and increments the session score once', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#sigfigPracticeStartBtn').click();
    await page.locator('#sigfigPracticeOptions input[name="sigfigPracticeAnswer"][value="1"]').check();
    assert.equal(await page.locator('#sigfigPracticeCheckBtn').isEnabled(), true);
    await page.locator('#sigfigPracticeCheckBtn').click();

    assert.match(await page.locator('#sigfigPracticeFeedback').innerText(), /Correct/i);
    assert.match(await page.locator('#sigfigPracticeFeedback').innerText(), /4 significant figures/i);
    assert.equal(await page.locator('#sigfigPracticeScore').innerText(), 'Score: 1/1');
    assert.equal(await page.locator('#sigfigPracticeOptions input:checked').isDisabled(), true);
    assert.equal(await page.locator('#sigfigPracticeNextBtn').isVisible(), true);
    assert.equal(await page.locator('#sigfigPracticeCheckBtn').isDisabled(), true);
  });

  await check('Practice mode explains an incorrect answer without awarding a point', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#sigfigPracticeStartBtn').click();
    await page.locator('#sigfigPracticeOptions input[name="sigfigPracticeAnswer"][value="0"]').check();
    await page.locator('#sigfigPracticeCheckBtn').click();

    const feedback = await page.locator('#sigfigPracticeFeedback').innerText();
    assert.match(feedback, /Not quite|Incorrect/i);
    assert.match(feedback, /Correct answer: 4 significant figures/i);
    assert.match(feedback, /leading zeros/i);
    assert.equal(await page.locator('#sigfigPracticeScore').innerText(), 'Score: 0/1');
  });

  await check('Practice mode advances through all seven original topics and shows the final score', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#sigfigPracticeStartBtn').click();
    const correctOptions = [1, 1, 1, 1, 3, 1, 1];

    for (let index = 0; index < correctOptions.length; index++) {
      await page.locator('#sigfigPracticeOptions input[name="sigfigPracticeAnswer"]').nth(correctOptions[index]).check();
      await page.locator('#sigfigPracticeCheckBtn').click();
      assert.match(await page.locator('#sigfigPracticeFeedback').innerText(), /Correct/i);
      if (index < correctOptions.length - 1) {
        await page.locator('#sigfigPracticeNextBtn').click();
        assert.equal(await page.locator('#sigfigPracticeProgress').innerText(), 'Question ' + (index + 2) + ' of 7');
      }
    }

    assert.equal(await page.locator('#sigfigPracticeNextBtn').innerText(), 'See results');
    await page.locator('#sigfigPracticeNextBtn').click();
    assert.equal(await page.locator('#sigfigPracticeComplete').isVisible(), true);
    assert.equal(await page.locator('#sigfigPracticeFinalScore').innerText(), '7/7');
    assert.match(await page.locator('#sigfigPracticeSummary').innerText(), /7 of 7/i);
  });

  await check('Practice mode restart resets question, score and feedback', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#sigfigPracticeStartBtn').click();

    await page.locator('#sigfigPracticeOptions input[name="sigfigPracticeAnswer"][value="1"]').check();
    await page.locator('#sigfigPracticeCheckBtn').click();
    await page.locator('#sigfigPracticeNextBtn').click();

    await page.locator('#sigfigPracticeOptions input[name="sigfigPracticeAnswer"][value="0"]').check();
    await page.locator('#sigfigPracticeCheckBtn').click();
    assert.equal(await page.locator('#sigfigPracticeScore').innerText(), 'Score: 1/2');
    await page.locator('#sigfigPracticeNextBtn').click();

    for (const answer of [1, 1, 3, 1, 1]) {
      await page.locator('#sigfigPracticeOptions input[name="sigfigPracticeAnswer"][value="' + answer + '"]').check();
      await page.locator('#sigfigPracticeCheckBtn').click();
      await page.locator('#sigfigPracticeNextBtn').click();
    }

    assert.equal(await page.locator('#sigfigPracticeComplete').isVisible(), true);
    assert.equal(await page.locator('#sigfigPracticeFinalScore').innerText(), '6/7');
    await page.locator('#sigfigPracticeRestartBtn').click();

    assert.equal(await page.locator('#sigfigPracticePanel').isVisible(), true);
    assert.equal(await page.locator('#sigfigPracticeComplete').isVisible(), false);
    assert.equal(await page.locator('#sigfigPracticeProgress').innerText(), 'Question 1 of 7');
    assert.equal(await page.locator('#sigfigPracticeScore').innerText(), 'Score: 0/0');
    assert.equal(await page.locator('#sigfigPracticeFeedback').innerText(), '');
    assert.equal(await page.locator('#sigfigPracticeOptions input:checked').count(), 0);
  });

  await check('Practice mode uses keyboard-operable native choices and announces feedback', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    const start = page.locator('#sigfigPracticeStartBtn');
    await start.focus();
    await page.keyboard.press('Enter');
    const firstChoice = page.locator('#sigfigPracticeOptions input[name="sigfigPracticeAnswer"]').nth(1);
    await firstChoice.focus();
    await page.keyboard.press('Space');
    await page.locator('#sigfigPracticeCheckBtn').focus();
    await page.keyboard.press('Enter');

    assert.match(await page.locator('#sigfigPracticeFeedback').getAttribute('aria-live'), /polite/i);
    assert.match(await page.locator('#sigfigPracticeFeedback').innerText(), /Correct/i);
    assert.equal(await page.locator('#sigfigPracticeNextBtn').isVisible(), true);
  });

  await check('Practice mode fits a 320px screen and leaves the calculator usable', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.setViewportSize({ width: 320, height: 800 });
    await page.locator('#sigfigPracticeStartBtn').click();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    assert.equal(overflow, false);

    await page.locator('#numberInput').fill('0.004500');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '4');
    assert.equal(await page.locator('#digitBreakdown').isVisible(), true);
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Learning options let users hide and restore the digit-by-digit visual', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('1.200e3');
    await page.locator('#calculateBtn').click();

    assert.equal(await page.locator('#learningOptions').isVisible(), true);
    assert.equal(await page.locator('#showDigitByDigit').isChecked(), true);
    assert.equal(await page.locator('#digitBreakdown').isVisible(), true);
    await page.locator('#showDigitByDigit').uncheck();
    assert.equal(await page.locator('#digitBreakdown').isVisible(), false);
    assert.equal(await page.locator('#resultValue').innerText(), '4');
    await page.locator('#showDigitByDigit').check();
    assert.equal(await page.locator('#digitBreakdown').isVisible(), true);
  });

  await check('Learning options let users hide and restore arithmetic step-by-step explanations', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await calculateAddition('18.0 + 1.013');

    assert.equal(await page.locator('#showStepByStep').isChecked(), true);
    assert.equal(await page.locator('#calculationSteps').isVisible(), true);
    await page.locator('#showStepByStep').uncheck();
    assert.equal(await page.locator('#calculationSteps').isVisible(), false);
    assert.equal(await page.locator('#resultValue').innerText(), '19.0');
    await page.locator('#showStepByStep').check();
    assert.equal(await page.locator('#calculationSteps').isVisible(), true);
  });

  await check('Add and Multiply modes show operand precision markers and consistent result notation', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });

    await page.locator('[data-mode="add"]').click();
    await page.locator('#addInput').fill('12.11 + 0.3');
    await page.locator('#calculateBtn').click();

    assert.equal(await page.locator('#resultValue').innerText(), '12.4');
    assert.equal(await page.locator('#expressionOperands').isVisible(), true);
    assert.equal(await page.locator('#expressionOperandList > li').count(), 2);
    assert.equal(await page.locator('#expressionOperandList > li').nth(0).locator('[data-kind="significant"]').count(), 4);
    assert.equal(await page.locator('#expressionOperandList > li').nth(1).locator('[data-kind="significant"]').count(), 1);
    assert.equal(await page.locator('#expressionOperandList > li').nth(1).locator('[data-kind="leading-zero"]').count(), 1);
    assert.equal(await page.locator('#learningOptions').isVisible(), true);

    await page.locator('#showDigitByDigit').uncheck();
    assert.equal(await page.locator('#expressionOperands').isHidden(), true);
    assert.equal(await page.locator('#calculationSteps').isVisible(), true);
    await page.locator('#showStepByStep').uncheck();
    assert.equal(await page.locator('#calculationSteps').isHidden(), true);
    await page.locator('#showDigitByDigit').check();
    assert.equal(await page.locator('#expressionOperands').isVisible(), true);
    assert.equal(await page.locator('#resultValue').innerText(), '12.4');

    await page.setViewportSize({ width: 320, height: 800 });
    await page.locator('[data-mode="multiply"]').click();
    await page.locator('#multiplyInput').fill('1.200e3 × 2.0');
    await page.locator('#calculateBtn').click();

    assert.equal(await page.locator('#resultValue').innerText(), '2.4e+3');
    assert.equal(await page.locator('#sigCount').innerText(), '2');
    assert.equal(await page.locator('#expressionOperands').isVisible(), true);
    assert.equal(await page.locator('#expressionOperandList > li').count(), 2);
    assert.equal(await page.locator('#expressionOperandList > li').nth(0).locator('[data-kind="significant"]').count(), 4);
    assert.equal(await page.locator('#expressionOperandList > li').nth(0).locator('[data-kind="exponent"]').count(), 1);
    assert.equal(await page.locator('#expressionOperandList > li').nth(1).locator('[data-kind="significant"]').count(), 2);
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '2400 (2 s.f.)');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '2.4 × 10^3');
    assert.equal(await page.locator('#eResultFormat').innerText(), '2.4E+3');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, 'Operand markers and notation formats must fit a 320px viewport');
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Expression learning options independently control operand visuals and precision trace', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('4.56 * 1.4');
    await page.locator('#calculateBtn').click();

    assert.equal(await page.locator('#expressionOperands').isVisible(), true);
    assert.equal(await page.locator('#expressionTrace').isVisible(), true);
    await page.locator('#showDigitByDigit').uncheck();
    assert.equal(await page.locator('#expressionOperands').isVisible(), false);
    assert.equal(await page.locator('#expressionTrace').isVisible(), true);
    await page.locator('#showStepByStep').uncheck();
    assert.equal(await page.locator('#expressionTrace').isVisible(), false);
    assert.equal(await page.locator('#resultValue').innerText(), '6.4');
    await page.locator('#showDigitByDigit').check();
    await page.locator('#showStepByStep').check();
    assert.equal(await page.locator('#expressionOperands').isVisible(), true);
    assert.equal(await page.locator('#expressionTrace').isVisible(), true);
  });

  await check('Arithmetic results show their step-by-step precision explanation', async () => {
    await calculateAddition('18.0 + 1.013');
    assert.equal(await page.locator('#calculationSteps').isVisible(), true);
    const steps = await page.locator('#calculationStepList').innerText();
    assert.match(steps, /19\.013/);
    assert.match(steps, /1 decimal place|tenths/i);
    assert.match(steps, /19\.0/);
  });

  await check('Multiplication explanations identify limiting significant figures and raw result', async () => {
    await page.locator('[data-mode="multiply"]').click();
    await page.locator('#multiplyInput').fill('4.56 × 1.4');
    await page.locator('#calculateBtn').click();
    const steps = await page.locator('#calculationStepList').innerText();
    assert.match(steps, /6\.384/);
    assert.match(steps, /2 significant figures/);
    assert.match(steps, /6\.4/);
  });

  await check('Repeating division explanation explicitly identifies 40-digit calculator precision', async () => {
    await page.locator('#multiplyInput').fill('1 ÷ 7');
    await page.locator('#calculateBtn').click();
    assert.match(await page.locator('#calculationStepList').innerText(), /40-significant-digit calculator precision/i);
  });


  await check('Expression mode reports common logarithms to input significant-figure decimal places', async () => {
    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('log(2.00)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '0.301');
    assert.match(await page.locator('#expressionTraceList').innerText(), /Common logarithm/);
    assert.match(await page.locator('#expressionTraceList').innerText(), /3 decimal places/);
  });

  await check('Expression mode reports natural logarithms with the matching decimal places', async () => {
    await page.locator('#expressionInput').fill('ln(5.00)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '1.609');
    assert.match(await page.locator('#expressionTraceList').innerText(), /Natural logarithm/);
  });

  await check('Expression mode keeps the math keypad collapsed until requested and inserts function templates at the caret', async () => {
    await page.setViewportSize({ width: 320, height: 780 });
    await page.locator('[data-mode="expression"]').click();
    const keypad = page.locator('#sigfigExpressionKeypad');
    const input = page.locator('#expressionInput');
    assert.equal(await keypad.count(), 1);
    assert.equal(await keypad.evaluate(element => element.open), false, 'Keypad should stay collapsed by default');

    await keypad.locator('summary').click();
    assert.equal(await keypad.evaluate(element => element.open), true);
    const mobileLayout = await keypad.evaluate(element => {
      const box = element.getBoundingClientRect();
      const keys = [...element.querySelectorAll('button')].map(button => {
        const rect = button.getBoundingClientRect();
        return { left: rect.left, right: rect.right, height: rect.height };
      });
      return {
        left: box.left,
        right: box.right,
        viewportWidth: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        keys
      };
    });
    assert.equal(mobileLayout.documentWidth, 320, 'Expanded keypad should not create horizontal overflow at 320px');
    assert.ok(mobileLayout.left >= 0 && mobileLayout.right <= mobileLayout.viewportWidth, 'Keypad container should stay within the mobile viewport');
    assert.ok(mobileLayout.keys.every(key => key.left >= mobileLayout.left && key.right <= mobileLayout.right && key.height >= 40), 'Every keypad control should fit and keep a touch-friendly height');

    await input.fill('1.20 + ');
    await input.evaluate(element => {
      element.focus();
      element.setSelectionRange(element.value.length, element.value.length);
    });
    await keypad.locator('[data-expression-key="exact()"]').click();
    assert.equal(await input.inputValue(), '1.20 + exact()');
    await keypad.locator('[data-expression-key="2"]').click();
    await keypad.locator('[data-expression-key="."]').click();
    await keypad.locator('[data-expression-key="0"]').click();
    assert.equal(await input.inputValue(), '1.20 + exact(2.0)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '3.20');

    await keypad.locator('[data-expression-action="clear"]').click();
    assert.equal(await input.inputValue(), '');
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Expression logarithms reject zero, negative and ambiguous measured inputs safely', async () => {
    await page.locator('#expressionInput').fill('log(0)');
    await page.locator('#calculateBtn').click();
    assert.match(await page.locator('#resultSub').innerText(), /positive input/i);
    await page.locator('#expressionInput').fill('ln(-1.00)');
    await page.locator('#calculateBtn').click();
    assert.match(await page.locator('#resultSub').innerText(), /positive input/i);
    await page.locator('#expressionInput').fill('log(100)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), 'Review required');
  });

  await check('Batch mode counts each measurement independently and preserves line numbers', async () => {
    await page.locator('[data-mode="batch"]').click();
    await page.locator('#batchInput').fill('0.004560\n1200\n1.200e3\n\nnot-a-number\n12.30');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#batchResults').isVisible(), true);
    assert.equal(await page.locator('#batchResultRows tr').count(), 6);
    assert.deepEqual(await page.locator('#batchResultRows tr').evaluateAll(rows => rows.map(row => row.cells[2].textContent)), ['Valid','Needs attention','Valid','Blank','Needs attention','Valid']);
    assert.deepEqual(await page.locator('#batchResultRows tr').evaluateAll(rows => rows.map(row => row.cells[3].textContent)), ['4', 'This whole number is ambiguous. Use a decimal point or scientific notation (for example, 1.2e3 for 2 SF or 1.200e3 for 4 SF).', '4', '—', 'Enter a valid number.', '4']);
    assert.match(await page.locator('#batchSummary').innerText(), /6 lines checked: 3 valid · 2 invalid · 1 blank/i);
    assert.match(await page.locator('#batchLimitingNote').innerText(), /comparison only/i);
  });

  await check('Batch optional rounding applies HALF_UP independently and exposes rounded results', async () => {
    await page.locator('#batchInput').fill('1.25\n-1.25\n9.996');
    await page.locator('#batchTargetInput').fill('2');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#batchRoundedHeader').isVisible(), true);
    assert.deepEqual(await page.locator('#batchResultRows tr').evaluateAll(rows => rows.map(row => row.cells[4].textContent)), ['1.3','-1.3','1.0e+1']);
  });

  await check('Batch copy button reports completion or a clear browser fallback', async () => {
    await page.locator('#copyBatchResults').click();
    assert.match(await page.locator('#batchCopyStatus').innerText(), /copied|unavailable/i);
  });

  await check('Batch analysis stacks actual result rows and remains horizontally usable at 320px', async () => {
    await page.locator('#batchInput').fill('0.004560\n1200');
    await page.locator('#batchTargetInput').fill('');
    await page.setViewportSize({ width: 320, height: 800 });
    await page.locator('#calculateBtn').click();
    assert.equal(await page.evaluate(() => window.matchMedia('(max-width: 480px)').matches), true);
    const resultRow = page.locator('#batchResultRows tr').first();
    assert.equal(await resultRow.evaluate(row => getComputedStyle(row).display), 'grid');
    const inputCell = resultRow.locator('td').nth(1);
    assert.equal(await inputCell.evaluate(el => getComputedStyle(el).display), 'block');
    assert.equal((await inputCell.innerText()).trim(), '0.004560');
    assert.equal(await inputCell.getAttribute('data-label'), 'Input');
    assert.equal(await page.locator('.batch-table thead').evaluate(el => getComputedStyle(el).display), 'none');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    assert.equal(overflow, false);
    await page.setViewportSize({ width: 1365, height: 900 });
  });


  await check('Previous-results history keeps the last successful calculations and restores each mode', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('0.004560');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '4');

    await page.locator('[data-mode="round"]').click();
    await page.locator('#numberInput').fill('24.0725');
    await page.locator('#targetInput').fill('3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '24.1');

    const toggle = page.locator('#toggleResultHistory');
    assert.equal(await toggle.isVisible(), true);
    assert.equal(await toggle.innerText(), 'Show previous results (2)');
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
    const rows = page.locator('#resultHistoryList > li');
    assert.equal(await rows.count(), 2);
    assert.match(await rows.nth(0).innerText(), /Round.*24\.0725.*24\.1/s);
    assert.match(await rows.nth(1).innerText(), /Count.*0\.004560.*4/s);

    await rows.nth(0).locator('button').click();
    assert.equal(await page.locator('[data-mode="round"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#numberInput').inputValue(), '24.0725');
    assert.equal(await page.locator('#targetInput').inputValue(), '3');
    assert.equal(await page.locator('#resultValue').innerText(), '24.1');

    await page.locator('#clearBtn').click();
    assert.equal(await page.locator('#toggleResultHistory').isVisible(), true);
    assert.equal(await page.locator('#resultHistoryList > li').count(), 2);

    await page.locator('#clearResultHistory').click();
    assert.equal(await page.locator('#toggleResultHistory').isHidden(), true);
    assert.equal(await page.locator('#resultHistoryPanel').isHidden(), true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('#toggleResultHistory').isHidden(), true);
  });

  await check('Previous-results history excludes invalid, review-required and Batch Analysis outputs', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('0.004500');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#toggleResultHistory').isVisible(), true);
    await page.locator('#numberInput').fill('not-a-number');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultHistoryList > li').count(), 1);

    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('log(100)');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), 'Review required');
    assert.equal(await page.locator('#resultHistoryList > li').count(), 1);

    await page.locator('#expressionInput').fill('12.13 + 1.72 * 3.4');
    await page.locator('#expressionTargetInput').fill('2');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '18');
    assert.equal(await page.locator('#resultHistoryList > li').count(), 2);
    await page.locator('#toggleResultHistory').click();
    assert.match(await page.locator('#resultHistoryList > li').first().innerText(), /Expression.*12\.13 \+ 1\.72 \* 3\.4.*18/s);
    await page.locator('#expressionTargetInput').fill('5');
    await page.locator('#resultHistoryList > li').first().locator('button').click();
    assert.equal(await page.locator('#expressionTargetInput').inputValue(), '2');
    assert.equal(await page.locator('#resultValue').innerText(), '18');

    await page.locator('[data-mode="batch"]').click();
    await page.locator('#batchInput').fill('0.004560\n12.30');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultHistoryList > li').count(), 2);
  });

  await check('Previous-results history is capped at ten entries and fits a 320px viewport', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    for (let i = 1; i <= 11; i++) {
      const value = (i + 0.01).toFixed(2);
      await page.locator('#numberInput').fill(value);
      await page.locator('#calculateBtn').click();
      assert.notEqual(await page.locator('#resultValue').innerText(), '—');
    }
    await page.locator('#toggleResultHistory').click();
    assert.equal(await page.locator('#resultHistoryList > li').count(), 10);
    assert.match(await page.locator('#resultHistoryList > li').first().innerText(), /11\.01/);
    await page.setViewportSize({ width: 320, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    assert.equal(overflow, false);
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Clear action resets digit and calculation explanations', async () => {
    await page.locator('#clearBtn').click();
    assert.equal(await page.locator('#digitBreakdown').isHidden(), true);
    assert.equal(await page.locator('#calculationSteps').isHidden(), true);
    assert.equal(await page.locator('#expressionOperands').isHidden(), true);
  });

  await check('Calculation method discloses precision limits, rounding and validation scope', async () => {
    const methodHeading = page.locator('#sigfig-method');
    assert.equal(await methodHeading.count(), 1);
    const guideText = (await page.locator('.sigfig-guide').innerText()).replace(/\s+/g, ' ');
    assert.match(guideText, /210 significant digits of internal working precision/i);
    assert.match(guideText, /HALF_UP rounding/i);
    assert.match(guideText, /40 significant digits/i);
    assert.match(guideText, /up to 100 significant figures/i);
    assert.match(guideText, /not independent peer review/i);
    const tocMethodLink = page.locator('.sigfig-contents a[href="/calculator/#sigfig-method"]');
    assert.equal(await tocMethodLink.count(), 1);
    await page.setViewportSize({ width: 320, height: 800 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Exact competitor fixture: Count 0.004500 preserves four significant figures in all notations', async () => {
    await page.locator('[data-mode="count"]').click();
    await page.locator('#numberInput').fill('0.004500');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '4');
    assert.equal(await page.locator('#sigCount').innerText(), '4');
    assert.equal(await page.locator('#digitTokenRow [data-kind="significant"]').count(), 4);
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '0.004500');
    assert.equal(await page.locator('#scientificResultFormat').innerText(), '4.500 × 10^-3');
    assert.equal(await page.locator('#eResultFormat').innerText(), '4.500E-3');
  });

  await check('Exact competitor fixture: 1.200e3 × 2.0 reports 2.4e+3 at two significant figures', async () => {
    await page.locator('[data-mode="multiply"]').click();
    await page.locator('#multiplyInput').fill('1.200e3 × 2.0');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '2.4e+3');
    assert.equal(await page.locator('#fullPrecision').innerText(), '2400');
    assert.equal(await page.locator('#sigCount').innerText(), '2');
    assert.match(await page.locator('#calculationStepList').innerText(), /2400/);
  });

  await check('Exact competitor fixture: 1.255 + 1.35 rounds raw 2.605 to 2.61', async () => {
    await calculateAddition('1.255 + 1.35');
    assert.equal(await page.locator('#fullPrecision').innerText(), '2.605');
    assert.equal(await page.locator('#resultValue').innerText(), '2.61');
    assert.match(await page.locator('#calculationStepList').innerText(), /2\.605/);
    assert.match(await page.locator('#calculationStepList').innerText(), /2\.61/);
  });


  await check('Share Result requires a disclosure step and passes only the saved calculation text to the native share sheet', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('0.004560');
    await page.locator('#calculateBtn').click();
    await page.locator('#numberInput').fill('999');

    const shareButton = page.locator('#shareResultBtn');
    assert.equal(await shareButton.isVisible(), true);
    await shareButton.click();
    const panel = page.locator('#shareResultPanel');
    assert.equal(await panel.isVisible(), true);
    assert.match(await panel.innerText(), /input or expression and reported result/i);
    assert.match(await panel.innerText(), /does not upload or store/i);
    const preview = await page.locator('#shareResultPreview').innerText();
    assert.match(preview, /Input: 0\.004560/);
    assert.match(preview, /Result: 4 significant figures/);
    assert.doesNotMatch(preview, /https?:\/\//);

    await page.evaluate(() => {
      window.__zemShareCalls = [];
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: async data => { window.__zemShareCalls.push(data); }
      });
    });
    await page.locator('#confirmShareResultBtn').click();
    const captured = await page.evaluate(() => window.__zemShareCalls[0]);
    assert.equal(captured.title, 'ZemTools — Significant Figures Calculator');
    assert.deepEqual(Object.keys(captured).sort(), ['text', 'title']);
    assert.match(captured.text, /Input: 0\.004560/);
    assert.match(captured.text, /Result: 4 significant figures/);
    assert.doesNotMatch(captured.text, /999|https?:\/\//);
    assert.match(await page.locator('#shareResultStatus').innerText(), /share action completed/i);
  });

  await check('Share Result captures Expression mode input and its reported result', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('[data-mode="expression"]').click();
    await page.locator('#expressionInput').fill('12.13 + 1.72 * 3.4');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '18.0');
    await page.locator('#shareResultBtn').click();
    const preview = await page.locator('#shareResultPreview').innerText();
    assert.match(preview, /Mode: Expression/);
    assert.match(preview, /Expression: 12\.13 \+ 1\.72 \* 3\.4/);
    assert.match(preview, /Reported result: 18\.0/);
  });

  await check('Share Result falls back to clipboard when the native share API is unavailable', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('0.004560');
    await page.locator('#calculateBtn').click();
    await page.evaluate(() => {
      window.__zemCopiedText = '';
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
      Object.defineProperty(window, 'isSecureContext', { configurable: true, value: true });
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async text => { window.__zemCopiedText = text; } }
      });
    });
    await page.locator('#shareResultBtn').click();
    await page.locator('#confirmShareResultBtn').click();
    assert.match(await page.evaluate(() => window.__zemCopiedText), /Input: 0\.004560/);
    assert.match(await page.evaluate(() => window.__zemCopiedText), /Result: 4 significant figures/);
    assert.match(await page.locator('#shareResultStatus').innerText(), /copied instead/i);
  });

  await check('Cancelling the native share sheet does not silently copy calculation data', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('0.004560');
    await page.locator('#calculateBtn').click();
    await page.evaluate(() => {
      window.__zemClipboardWrites = [];
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: async () => { throw new DOMException('Share cancelled', 'AbortError'); }
      });
      Object.defineProperty(window, 'isSecureContext', { configurable: true, value: true });
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async text => { window.__zemClipboardWrites.push(text); } }
      });
    });
    await page.locator('#shareResultBtn').click();
    await page.locator('#confirmShareResultBtn').click();
    assert.equal(await page.evaluate(() => window.__zemClipboardWrites.length), 0);
    assert.match(await page.locator('#shareResultStatus').innerText(), /cancelled.*nothing was copied/i);
  });


  await check('Calculator mode tabs support roving focus, arrow keys, Home and End navigation', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    const tabs = page.locator('.mode-grid [role="tab"]');
    const panel = page.locator('#calculatorModePanel');
    assert.equal(await tabs.count(), 6);
    assert.equal(await panel.count(), 1);
    assert.equal(await panel.getAttribute('role'), 'tabpanel');
    const initial = await tabs.evaluateAll(items => items.map(item => ({
      mode: item.dataset.mode,
      selected: item.getAttribute('aria-selected'),
      tabIndex: item.tabIndex,
      controls: item.getAttribute('aria-controls'),
      id: item.id
    })));
    assert.equal(initial.filter(item => item.tabIndex === 0).length, 1);
    assert.equal(initial.find(item => item.mode === 'count').tabIndex, 0);
    assert.ok(initial.every(item => item.controls === 'calculatorModePanel'));
    assert.equal(await panel.getAttribute('aria-labelledby'), initial.find(item => item.mode === 'count').id);

    const count = page.locator('[data-mode="count"]');
    await count.focus();
    await count.press('ArrowRight');
    assert.equal(await page.locator('[data-mode="round"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('[data-mode="round"]').evaluate(el => document.activeElement === el), true);
    await page.locator('[data-mode="round"]').press('ArrowLeft');
    assert.equal(await count.getAttribute('aria-selected'), 'true');
    await count.press('Home');
    assert.equal(await page.locator('[data-mode="batch"]').getAttribute('aria-selected'), 'true');
    await page.locator('[data-mode="batch"]').press('End');
    assert.equal(await page.locator('[data-mode="expression"]').getAttribute('aria-selected'), 'true');
    assert.equal(await panel.getAttribute('aria-labelledby'), await page.locator('[data-mode="expression"]').getAttribute('id'));
    assert.equal(await tabs.evaluateAll(items => items.filter(item => item.tabIndex === 0).length), 1);
  });

  await check('Long-tail numeric FAQs explain ambiguous zeros, explicit precision and rounding', async () => {
    const faqAnswers = {
      16: /ambiguous.*review.*1 × 10².*1\.0 × 10².*1\.00 × 10²/i,
      17: /100\.00 has 5 significant figures/i,
      18: /0\.01 has 1 significant figure/i,
      19: /0\.00208 g has 3 significant figures/i,
      20: /100\.10 in has 5 significant figures/i,
      21: /2648 rounds to 2650.*2\.65 × 10³.*2600.*2\.6 × 10³/i
    };
    for (const [id, pattern] of Object.entries(faqAnswers)) {
      const answer = await page.locator('#faq-answer-' + id).textContent();
      assert.match(answer || '', pattern, 'FAQ answer ' + id + ' must preserve the worked example');
      const button = page.locator('[aria-controls="faq-answer-' + id + '"]');
      assert.equal(await button.getAttribute('aria-expanded'), 'false');
      await button.click();
      assert.equal(await button.getAttribute('aria-expanded'), 'true');
      assert.equal(await page.locator('#faq-answer-' + id).isVisible(), true);
    }
  });
  await check('FAQ accordion announces and synchronizes expanded state', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    const button = page.locator('.faq button').first();
    const answerId = await button.getAttribute('aria-controls');
    assert.ok(answerId, 'FAQ button must reference its answer');
    assert.equal(await button.getAttribute('aria-expanded'), 'false');
    const answer = page.locator('#' + answerId);
    assert.equal(await answer.count(), 1);
    assert.equal(await answer.isVisible(), false);
    await button.click();
    assert.equal(await button.getAttribute('aria-expanded'), 'true');
    assert.equal(await answer.isVisible(), true);
    await button.click();
    assert.equal(await button.getAttribute('aria-expanded'), 'false');
    assert.equal(await answer.isVisible(), false);
  });

  await check('Mobile Batch Analysis preserves input values and labels every result field', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('[data-mode="batch"]').click();
    await page.locator('#batchInput').fill('0.004560\n1.200e3\n1200\nnot-a-number');
    await page.locator('#batchTargetInput').fill('2');
    await page.locator('#calculateBtn').click();
    await page.setViewportSize({ width: 320, height: 800 });
    const rows = page.locator('#batchResultRows tr');
    assert.equal(await rows.count(), 4);
    const first = rows.nth(0);
    const inputCell = first.locator('td').nth(1);
    assert.equal(await inputCell.getAttribute('data-label'), 'Input');
    assert.equal(await inputCell.isVisible(), true);
    assert.equal((await inputCell.innerText()).trim(), '0.004560');
    assert.equal(await first.locator('td').nth(2).getAttribute('data-label'), 'Status');
    assert.equal(await first.locator('td').nth(3).getAttribute('data-label'), 'Significant figures');
    assert.equal(await first.locator('td').nth(4).getAttribute('data-label'), 'Rounded result');
    const inputLabel = await inputCell.evaluate(el => getComputedStyle(el, '::before').content);
    assert.match(inputLabel, /Input/);
    assert.equal(await rows.nth(2).locator('td').nth(1).innerText(), '1200');
    assert.match(await rows.nth(2).locator('td').nth(3).innerText(), /ambiguous/i);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Explicit scientific-notation quick example contrasts with ambiguous whole-number zeros', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    const example = page.locator('[data-worked-mode="count"][data-worked-expression="1.200e3"]');
    assert.equal(await example.count(), 1);
    await example.click();
    assert.equal(await page.locator('#numberInput').inputValue(), '1.200e3');
    assert.equal(await page.locator('#resultValue').innerText(), '4');
    assert.equal(await page.locator('#sigCount').innerText(), '4');
    assert.equal(await page.locator('#digitTokenRow [data-kind="significant"]').count(), 4);
  });

  await check('Standalone subtraction applies the least-precise decimal-place rule', async () => {
    await calculateAddition('12.11 - 0.3');
    assert.equal(await page.locator('#fullPrecision').innerText(), '11.81');
    assert.equal(await page.locator('#resultValue').innerText(), '11.8');
    assert.equal(await page.locator('#sigCount').innerText(), '3');
  });

  await check('Standalone division applies the fewest-significant-figures rule', async () => {
    await page.locator('[data-mode="multiply"]').click();
    await page.locator('#multiplyInput').fill('1.00 / 3.0');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '0.33');
    assert.equal(await page.locator('#sigCount').innerText(), '2');
    assert.match(await page.locator('#calculationStepList').innerText(), /2 significant figures/i);
  });


  await check('Calculation share links require explicit consent and keep state in the URL fragment only', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('0.004560');
    await page.locator('#calculateBtn').click();
    await page.locator('#numberInput').fill('999');
    await page.locator('#shareResultBtn').click();

    const disclosure = page.locator('#shareCalculationLinkDetails');
    assert.equal(await disclosure.isVisible(), true);
    await page.locator('#shareCalculationLinkDetails > summary').click();
    const consent = page.locator('#confirmShareLinkDisclosure');
    const copyLink = page.locator('#copyCalculationLinkBtn');
    assert.equal(await consent.isChecked(), false);
    assert.equal(await copyLink.isDisabled(), true);
    assert.match(await disclosure.innerText(), /anyone with the link can read/i);
    assert.match(await disclosure.innerText(), /not sent in the HTTP request/i);
    assert.match(await disclosure.innerText(), /scripts running in this page/i);

    await page.evaluate(() => {
      window.__zemCopiedShareLink = '';
      Object.defineProperty(window, 'isSecureContext', { configurable: true, value: true });
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async value => { window.__zemCopiedShareLink = value; } }
      });
    });
    await consent.check();
    assert.equal(await copyLink.isEnabled(), true);
    await copyLink.click();

    const copied = await page.evaluate(() => window.__zemCopiedShareLink);
    const url = new URL(copied);
    assert.equal(url.searchParams.has('input'), false);
    assert.equal(url.searchParams.has('value'), false);
    assert.match(url.hash, /^#zt-calc=/);
    const payload = JSON.parse(decodeURIComponent(url.hash.slice('#zt-calc='.length)));
    assert.deepEqual(payload, { v: 1, m: 'count', i: '0.004560', t: '' });
    assert.doesNotMatch(copied, /999/);
    assert.equal(await page.locator('#shareLinkStatus').innerText().then(value => /copied/i.test(value)), true);
    assert.doesNotMatch(await page.url(), /#zt-calc=/);
  });

  await check('Shared calculation link restores a valid Round setup without calculating it automatically', async () => {
    const payload = { v: 1, m: 'round', i: '9.996', t: '3' };
    const hash = '#zt-calc=' + encodeURIComponent(JSON.stringify(payload));
    await page.goto('about:blank');
    await page.goto(baseUrl + '/calculator/' + hash, { waitUntil: 'domcontentloaded' });

    assert.equal(await page.locator('[data-mode="round"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#numberInput').inputValue(), '9.996');
    assert.equal(await page.locator('#targetInput').inputValue(), '3');
    assert.equal(await page.locator('#resultValue').innerText(), '—');
    assert.equal(await page.locator('#copyResultBtn').isVisible(), false);
    assert.equal(await page.locator('#shareResultBtn').isVisible(), false);
    assert.match(await page.locator('#sharedCalculationNotice').innerText(), /has not been calculated/i);
    assert.doesNotMatch(await page.url(), /#zt-calc=/);

    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#decimalResultFormat').innerText(), '10.0');
    assert.match(await page.locator('#resultCarryPrecisionNote').innerText(), /trailing zero is significant/i);
  });

  await check('Unsupported or malformed calculation-link payloads are rejected without changing calculator state', async () => {
    const badPayload = { v: 1, m: 'batch', i: '0.004560', t: '' };
    const hash = '#zt-calc=' + encodeURIComponent(JSON.stringify(badPayload));
    await page.goto('about:blank');
    await page.goto(baseUrl + '/calculator/' + hash, { waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('[data-mode="count"]').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#numberInput').inputValue(), '');
    assert.equal(await page.locator('#resultValue').innerText(), '—');
    assert.match(await page.locator('#sharedCalculationNotice').innerText(), /invalid or unsupported/i);
    assert.doesNotMatch(await page.url(), /#zt-calc=/);

    await page.goto('about:blank');
    await page.goto(baseUrl + '/calculator/#zt-calc=%E0%A4%A', { waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('#numberInput').inputValue(), '');
    assert.match(await page.locator('#sharedCalculationNotice').innerText(), /invalid or unsupported/i);
  });

  await check('Citation panel provides truthful publisher-based formats and copies the selected citation', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#sigfigCitationDetails > summary').click();
    for (const id of ['apa', 'mla', 'chicago', 'bibtex', 'html']) {
      assert.ok((await page.locator('#citation-' + id + '-output').innerText()).trim().length > 20);
    }
    const apa = await page.locator('#citation-apa-output').innerText();
    assert.match(apa, /ZemTools/i);
    assert.match(apa, /Significant Figures Calculator/i);
    assert.match(apa, /Retrieved/i);
    assert.match(apa, /zemtools\.com\/calculator/i);

    await page.evaluate(() => {
      window.__zemCopiedCitation = '';
      Object.defineProperty(window, 'isSecureContext', { configurable: true, value: true });
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async value => { window.__zemCopiedCitation = value; } }
      });
    });
    await page.locator('[data-citation-copy="apa"]').click();
    assert.equal(await page.evaluate(() => window.__zemCopiedCitation), apa);
    assert.match(await page.locator('#citationCopyStatus').innerText(), /APA citation copied/i);
  });


  await check('Report-problem dialog previews the exact draft and excludes calculator values by default', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('9.876');
    await page.locator('#reportProblemBtn').click();
    const dialog = page.locator('#reportProblemDialog');
    await dialog.waitFor({ state: 'visible' });
    assert.equal(await dialog.evaluate(el => el.open), true);
    assert.equal(await page.locator('#includeReportInputs').isChecked(), false);
    const preview = await page.locator('#reportProblemPreview').innerText();
    assert.match(preview, /Tool: Significant Figures Calculator/);
    assert.match(preview, /Page: .+\/calculator\//);
    assert.match(preview, /Browser:/);
    assert.match(preview, /No calculator input values are included/);
    assert.doesNotMatch(preview, /9\.876/);
    await page.locator('#cancelReportProblemBtn').click();
    assert.equal(await dialog.evaluate(el => el.open), false);
  });

  await check('Report-problem input disclosure is explicit, optional and updates the visible draft preview', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('9.876');
    await page.locator('#reportProblemBtn').click();
    const checkbox = page.locator('#includeReportInputs');
    const preview = page.locator('#reportProblemPreview');
    await checkbox.check();
    assert.match(await preview.innerText(), /Number: \[9\.876\]/);
    await checkbox.uncheck();
    assert.match(await preview.innerText(), /No calculator input values are included/);
    assert.doesNotMatch(await preview.innerText(), /9\.876/);
    await page.locator('#cancelReportProblemBtn').click();
  });

  await check('Report-problem flow never includes textarea contents, even after input opt-in', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('[data-mode="batch"]').click();
    await page.locator('#batchInput').fill('DO-NOT-INCLUDE-THIS-TEXTAREA');
    await page.locator('#reportProblemBtn').click();
    await page.locator('#includeReportInputs').check();
    const preview = await page.locator('#reportProblemPreview').innerText();
    assert.doesNotMatch(preview, /DO-NOT-INCLUDE-THIS-TEXTAREA/);
    assert.match(preview, /Textarea content is never collected/);
    await page.locator('#cancelReportProblemBtn').click();
  });

  await check('Report-problem opens a public GitHub issue draft only after the separate final action', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#numberInput').fill('9.876');
    await page.evaluate(() => {
      window.__openedReportIssue = null;
      window.open = (url, target, features) => {
        window.__openedReportIssue = { url, target, features };
        return null;
      };
    });
    await page.locator('#reportProblemBtn').click();
    assert.equal(await page.evaluate(() => window.__openedReportIssue), null);
    await page.locator('#includeReportInputs').check();
    assert.equal(await page.evaluate(() => window.__openedReportIssue), null);
    await page.locator('#openReportProblemDraftBtn').click();
    const opened = await page.evaluate(() => window.__openedReportIssue);
    assert.ok(opened);
    assert.equal(opened.target, '_blank');
    const url = new URL(opened.url);
    assert.equal(url.hostname, 'github.com');
    assert.equal(url.pathname, '/saqibali49005-ship-it/utility-platform/issues/new');
    assert.match(url.searchParams.get('title'), /Tool Bug.*Significant Figures Calculator/);
    assert.match(url.searchParams.get('body'), /Number: \[9\.876\]/);
    assert.doesNotMatch(url.searchParams.get('body'), /DO-NOT-INCLUDE-THIS-TEXTAREA/);
    assert.equal(await page.locator('#reportProblemDialog').evaluate(el => el.open), false);
  });

  await check('Report-problem disclosure remains usable at 320px and closes with Escape', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.setViewportSize({ width: 320, height: 780 });
    await page.locator('#reportProblemBtn').click();
    const dialog = page.locator('#reportProblemDialog');
    await dialog.waitFor({ state: 'visible' });
    const geometry = await dialog.evaluate(el => {
      const rect = el.getBoundingClientRect();
      return { width: rect.width, left: rect.left, right: rect.right, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth };
    });
    assert.ok(geometry.width <= 320, 'Disclosure must fit within a 320px viewport');
    assert.ok(geometry.left >= 0 && geometry.right <= 320, 'Disclosure must stay inside the viewport');
    assert.ok(geometry.scrollWidth <= geometry.clientWidth, 'Disclosure must not create horizontal overflow');
    await page.keyboard.press('Escape');
    assert.equal(await dialog.evaluate(el => el.open), false);
    await page.setViewportSize({ width: 1365, height: 900 });
  });

  await check('Embed panel provides a responsive branded iframe snippet and copies it', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#sigfigEmbedDetails > summary').click();
    const code = await page.locator('#sigfigEmbedCodeOutput').innerText();
    assert.match(code, /https:\/\/zemtools\.com\/calculator\/\?embed=1/);
    assert.match(code, /title="Significant Figures Calculator by ZemTools"/);
    assert.match(code, /width="100%"/);
    assert.match(code, /loading="lazy"/);
    assert.match(code, /allow="clipboard-write"/);

    await page.evaluate(() => {
      window.__zemCopiedEmbedCode = '';
      Object.defineProperty(window, 'isSecureContext', { configurable: true, value: true });
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async value => { window.__zemCopiedEmbedCode = value; } }
      });
    });
    await page.locator('#sigfigCopyEmbedCodeBtn').click();
    assert.equal(await page.evaluate(() => window.__zemCopiedEmbedCode), code);
    assert.match(await page.locator('#sigfigEmbedCopyStatus').innerText(), /embed code copied/i);
  });

  await check('Calculator runs in a compact, branded cross-origin iframe embed mode', async () => {
    const parentUrl = baseUrl.replace('127.0.0.1', 'localhost') + '/calculator/';
    await page.goto(parentUrl, { waitUntil: 'domcontentloaded' });
    await page.evaluate(src => {
      const frame = document.createElement('iframe');
      frame.id = 'sigfigEmbedTestFrame';
      frame.src = src;
      frame.title = 'Significant Figures Calculator by ZemTools';
      frame.allow = 'clipboard-write';
      document.body.appendChild(frame);
    }, baseUrl + '/calculator/?embed=1');

    const embed = page.frameLocator('#sigfigEmbedTestFrame');
    await embed.locator('#sigfigEmbedAttribution').waitFor({ state: 'visible' });
    assert.equal(await embed.locator('html').evaluate(el => el.classList.contains('sigfig-embed-mode')), true);
    assert.equal(await embed.locator('.site-header').isVisible(), false);
    assert.equal(await embed.locator('.hero-shell').isVisible(), false);
    assert.equal(await embed.locator('.sigfig-guide').isVisible(), false);
    assert.equal(await embed.locator('.faq-card').isVisible(), false);
    assert.equal(await embed.locator('.tool-card').isVisible(), true);
    assert.equal(await embed.locator('.result-card').isVisible(), true);
    assert.match(await embed.locator('#sigfigEmbedAttribution').innerText(), /Powered by ZemTools/i);

    await embed.locator('#numberInput').fill('0.004560');
    await embed.locator('#calculateBtn').click();
    assert.equal(await embed.locator('#resultValue').innerText(), '4');
  });

} finally {
  await browser.close();
}
console.log('Significant-figures browser checks: ' + passed + ' passed, ' + failures.length + ' failed');
if (failures.length) process.exitCode = 1;
