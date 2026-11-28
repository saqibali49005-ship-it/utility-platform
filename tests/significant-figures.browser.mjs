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
  await check('Calculation engine is loaded separately from the page adapter', async () => {
    assert.equal(await page.evaluate(() => typeof window.ZemToolsSignificantFiguresEngine.calculate), 'function');
  });

  await check('Page loads with significant-figures calculator', async () => {
    assert.match(await page.title(), /Significant Figures Calculator/i);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://zemtools.com/calculator/');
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

  await check('Rounding retains requested trailing significant zeros', async () => {
    await page.locator('[data-mode="round"]').click();
    await page.locator('#numberInput').fill('9.996');
    await page.locator('#targetInput').fill('3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '1.00e+1');
    assert.equal(await page.locator('#sigCount').innerText(), '3');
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

  await check('Ambiguous whole-number trailing zeros show a warning instead of a definitive count', async () => {
    await page.locator('#numberInput').fill('1200');
    await page.locator('#calculateBtn').click();
    assert.match(await page.locator('#resultSub').innerText(), /ambiguous/i);
    assert.equal(await page.locator('#digitBreakdown').isHidden(), true);
  });

  await check('Scientific notation separates exponent digits from significant figures', async () => {
    await page.locator('#numberInput').fill('1.200e3');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#resultValue').innerText(), '4');
    assert.equal(await page.locator('#digitTokenRow [data-kind="exponent"]').count(), 1);
    assert.equal(await page.locator('#digitTokenRow [data-kind="significant"]').count(), 4);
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
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    assert.equal(overflow, false);
    await page.setViewportSize({ width: 1365, height: 900 });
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

  await check('Clear action resets digit and calculation explanations', async () => {
    await page.locator('#clearBtn').click();
    assert.equal(await page.locator('#digitBreakdown').isHidden(), true);
    assert.equal(await page.locator('#calculationSteps').isHidden(), true);
  });
} finally {
  await browser.close();
}
console.log('Significant-figures browser checks: ' + passed + ' passed, ' + failures.length + ' failed');
if (failures.length) process.exitCode = 1;
