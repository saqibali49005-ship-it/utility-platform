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
    await page.waitForFunction(() => {
      const header = document.querySelector('header.site-header');
      return header?.dataset.zemUnified === '1' && getComputedStyle(header).visibility === 'visible';
    }, null, { timeout: 10000 });
    assert.equal(await page.locator('#zem-header-prepaint').count(), 0);
    const responsiveStyles = page.locator('#sigfig-batch-styles');
    assert.equal(await responsiveStyles.count(), 1);
    const styleState = await responsiveStyles.evaluate(style => ({
      connected: style.isConnected,
      cssRuleCount: style.sheet?.cssRules.length ?? 0,
      hasBatchLabelRule: style.textContent.includes('.batch-mobile-label')
    }));
    assert.equal(styleState.connected, true);
    assert.ok(styleState.cssRuleCount > 0);
    assert.equal(styleState.hasBatchLabelRule, true);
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
    const reportProblemButton = page.locator('#reportProblemBtn');
    assert.equal(await reportProblemButton.count(), 1);
    assert.equal(await reportProblemButton.evaluate(el => getComputedStyle(el).position), 'static');
    const reportOverlap = await page.evaluate(() => {
      const button = document.querySelector('#reportProblemBtn')?.getBoundingClientRect();
      const targets = [
        document.querySelector('.mode-grid')?.getBoundingClientRect(),
        ...Array.from(document.querySelectorAll('#batchResultRows tr')).map(row => row.getBoundingClientRect())
      ].filter(Boolean);
      return Boolean(button && targets.some(rect =>
        button.left < rect.right && button.right > rect.left &&
        button.top < rect.bottom && button.bottom > rect.top
      ));
    });
    assert.equal(reportOverlap, false);
    await page.setViewportSize({ width: 1365, height: 900 });
    assert.equal(await reportProblemButton.evaluate(el => getComputedStyle(el).position), 'fixed');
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


  await check('Batch mode counts each measurement independently and preserves line numbers', async () => {
    await page.locator('[data-mode="batch"]').click();
    await page.locator('#batchInput').fill('0.004560\n1200\n1.200e3\n\nnot-a-number\n12.30');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#batchResults').isVisible(), true);
    assert.equal(await page.locator('#batchResultRows tr').count(), 6);
    assert.deepEqual(await page.locator('#batchResultRows tr').evaluateAll(rows => rows.map(row => row.cells[2].querySelector('.batch-cell-content').textContent)), ['Valid','Needs attention','Valid','Blank','Needs attention','Valid']);
    assert.deepEqual(await page.locator('#batchResultRows tr').evaluateAll(rows => rows.map(row => row.cells[3].querySelector('.batch-cell-content').textContent)), ['4', 'This whole number is ambiguous. Use a decimal point or scientific notation (for example, 1.2e3 for 2 SF or 1.200e3 for 4 SF).', '4', '—', 'Enter a valid number.', '4']);
    const desktopLabelDisplays = await page.locator('#batchResultRows .batch-mobile-label').evaluateAll(labels => labels.map(label => getComputedStyle(label).display));
    assert.ok(desktopLabelDisplays.length > 0);
    assert.ok(desktopLabelDisplays.every(display => display === 'none'), `Expected every mobile helper label to be hidden on desktop; got: ${desktopLabelDisplays.join(', ')}`);
    const generatedLegacyLabels = await page.locator('#batchResultRows td').evaluateAll(cells =>
      cells.map(cell => getComputedStyle(cell, '::before').content)
        .filter(content => !['none', 'normal', '""'].includes(content))
    );
    assert.deepEqual(generatedLegacyLabels, []);
    assert.match(await page.locator('#batchSummary').innerText(), /6 lines checked: 3 valid · 2 invalid · 1 blank/i);
    assert.match(await page.locator('#batchLimitingNote').innerText(), /comparison only/i);
  });

  await check('Batch optional rounding applies HALF_UP independently and exposes rounded results', async () => {
    await page.locator('#batchInput').fill('1.25\n-1.25\n9.996');
    await page.locator('#batchTargetInput').fill('2');
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#batchRoundedHeader').isVisible(), true);
    assert.deepEqual(await page.locator('#batchResultRows tr').evaluateAll(rows => rows.map(row => row.cells[4].querySelector('.batch-cell-content').textContent)), ['1.3','-1.3','1.0e+1']);
  });

  await check('Batch copy button reports completion or a clear browser fallback', async () => {
    await page.locator('#copyBatchResults').click();
    assert.match(await page.locator('#batchCopyStatus').innerText(), /copied|unavailable/i);
  });

  await check('Batch analysis stacks actual result rows and remains horizontally usable at 320px', async () => {
    await page.locator('#batchInput').fill('0.004560\n12.30');
    await page.locator('#batchTargetInput').fill('');
    await page.locator('#calculateBtn').click();
    await page.setViewportSize({ width: 320, height: 800 });
    await page.evaluate(() => window.dispatchEvent(new Event('resize')));
    assert.equal(await page.evaluate(() => window.matchMedia('(max-width: 480px)').matches), true);
    assert.equal(await page.locator('#batchRoundedHeader').isHidden(), true);
    const resultRow = page.locator('#batchResultRows tr').first();
    assert.equal(await resultRow.evaluate(row => getComputedStyle(row).display), 'grid');
    const inputCell = resultRow.locator('td').nth(1);
    assert.notEqual(await inputCell.evaluate(el => getComputedStyle(el).display), 'none');
    assert.equal(await inputCell.locator('.batch-cell-content').textContent(), '0.004560');
    assert.equal(await inputCell.getAttribute('headers'), 'batchHeaderInput');
    assert.equal(await inputCell.evaluate(el => getComputedStyle(el).gridColumn), '1 / -1');
    assert.equal(await inputCell.evaluate(el => getComputedStyle(el).gridRowStart), '2');
    assert.equal(await inputCell.locator('.batch-mobile-label').innerText(), 'Input');
    assert.equal(await inputCell.locator('.batch-mobile-label').getAttribute('aria-hidden'), 'true');
    await page.setViewportSize({ width: 1365, height: 900 });
    assert.equal(await inputCell.locator('.batch-mobile-label').isVisible(), false);
    await page.setViewportSize({ width: 320, height: 800 });
    const resultCells = await resultRow.locator('td').evaluateAll(cells => cells.slice(1).map(cell => ({
      headers: cell.getAttribute('headers'),
      gridColumn: getComputedStyle(cell).gridColumn,
      gridRow: getComputedStyle(cell).gridRowStart,
      label: cell.querySelector('.batch-mobile-label')?.textContent || ''
    })));
    assert.deepEqual(resultCells.map(cell => cell.headers), ['batchHeaderInput','batchHeaderStatus','batchHeaderFigures']);
    assert.deepEqual(resultCells.map(cell => cell.gridRow), ['2','3','4']);
    assert.deepEqual(resultCells.map(cell => cell.label), ['Input','Status','Significant figures']);
    const header = await page.locator('.batch-table thead').evaluate(el => ({
      display: getComputedStyle(el).display,
      position: getComputedStyle(el).position,
      width: getComputedStyle(el).width,
      height: getComputedStyle(el).height
    }));
    assert.notEqual(header.display, 'none');
    assert.equal(header.position, 'absolute');
    assert.equal(await page.locator('#batchHeaderInput').getAttribute('scope'), 'col');
    assert.equal(await page.locator('#batchHeaderInput').innerText(), 'Input');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    assert.equal(overflow, false);
    await page.setViewportSize({ width: 1365, height: 900 });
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
