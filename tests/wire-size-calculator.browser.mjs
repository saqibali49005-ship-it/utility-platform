import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const failures = [];
let passed = 0;

async function check(name, fn) {
  try { await fn(); passed++; console.log('PASS', name); }
  catch (error) { failures.push({ name, error: error.message }); console.error('FAIL', name, error.message); }
}
async function value(id) { return page.locator('#' + id).innerText(); }
async function fill(id, val) { await page.locator('#' + id).fill(String(val)); }
async function setFixture(options) {
  const o = Object.assign({
    task: 'find', standard: 'us', circuit: 'single', load: 'amps', targetUnit: 'percent',
    voltage: 120, amps: 20, watts: 1200, pf: 1, length: 100, unit: 'ft',
    material: 'cu', construction: 'stranded', temperature: 75, target: 3, parallelSets: 1
  }, options || {});
  await page.locator('[data-task="' + o.task + '"]').click();
  await page.locator('#useReactance').evaluate(el => {
    if (el.checked) { el.checked = false; el.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  await page.locator('[data-circuit="' + o.circuit + '"]').click();
  await page.locator('[data-load="' + o.load + '"]').click();
  await page.locator('#sizeStandard').selectOption(o.standard);
  await page.locator('#targetUnit').selectOption(o.targetUnit);
  await fill('parallelSets', o.parallelSets);
  await fill('voltage', o.voltage);
  if (o.load === 'amps') await fill('amps', o.amps);
  else await fill('watts', o.watts);
  if (o.circuit !== 'dc') await fill('pf', o.pf);
  if (o.task !== 'distance') {
    await fill('length', o.length);
    await page.locator('#lengthUnit').selectOption(o.unit);
  }
  await page.locator('#material').selectOption(o.material);
  await page.locator('#construction').selectOption(o.construction);
  await fill('temperature', o.temperature);
  await fill('target', o.target);
  await page.locator('#calculateBtn').click();
}

try {
  await page.goto('http://127.0.0.1:4173/wire-size-calculator/', { waitUntil: 'domcontentloaded' });

  await check('Page loads with canonical URL and all three calculator tasks', async () => {
    assert.match(await page.title(), /Wire Size/i);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://zemtools.com/wire-size-calculator/');
    await page.getByRole('heading', { name: 'Size Your Cable' }).waitFor();
    await page.locator('[data-task="find"]').waitFor();
    await page.locator('[data-task="check"]').waitFor();
    await page.locator('[data-task="distance"]').waitFor();
  });

  await check('Calculator form fields expose accessible names and result feedback is announced', async () => {
    const fieldIds = [
      'sizeStandard', 'selectedSize', 'voltage', 'amps', 'watts', 'pf', 'length',
      'lengthUnit', 'target', 'targetUnit', 'material', 'construction', 'temperature',
      'parallelSets', 'useReactance', 'frequency', 'pfDirection', 'singleSpacing',
      'spacingAB', 'spacingBC', 'spacingCA'
    ];
    for (const id of fieldIds) {
      assert.equal(await page.locator('#' + id).count(), 1, id + ' should exist once');
      const control = page.locator('#' + id);
      const label = page.locator('label[for="' + id + '"]');
      const hasVisibleLabel = await label.count() === 1 && (await label.innerText()).trim().length > 0;
      const ariaLabel = await control.getAttribute('aria-label');
      const ariaLabelledBy = await control.getAttribute('aria-labelledby');
      const hasAriaName = Boolean((ariaLabel || '').trim() || (ariaLabelledBy || '').trim());
      assert.ok(hasVisibleLabel || hasAriaName, id + ' should have a programmatic accessible name');
    }
    for (const id of ['clearBtn', 'calculateBtn', 'copySummaryBtn', 'printResultBtn']) {
      assert.ok((await page.locator('#' + id).innerText()).trim().length > 0, id + ' should have an accessible text name');
    }
    assert.equal(await page.locator('.result-card').getAttribute('aria-live'), 'polite');
    assert.equal(await page.locator('#resultActionStatus').getAttribute('role'), 'status');
  });

  await check('Fixture A: 120 V single-phase selects 8 AWG and meets 3%', async () => {
    await setFixture({ voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3 });
    assert.equal(await value('recommended'), '8 AWG');
    assert.match(await value('status'), /smallest supported conductor/i);
    assert.ok(Math.abs(parseFloat(await value('dropV')) - 3.115) < 0.02);
    assert.ok(Math.abs(parseFloat((await value('dropPct')).replace('%','')) - 2.596) < 0.02);
  });

  await check('Fixture B: 240 V 40 A voltage-drop-only result is 8 AWG', async () => {
    await setFixture({ voltage: 240, amps: 40, length: 100, unit: 'ft', target: 3 });
    assert.equal(await value('recommended'), '8 AWG');
    assert.ok(Math.abs(parseFloat((await value('dropPct')).replace('%','')) - 2.596) < 0.02);
    assert.match(await value('resultAssumptions'), /resistance-only|reactance/i);
  });

  await check('Fixture C: 12 V DC low-voltage run selects 6 AWG', async () => {
    await setFixture({ circuit: 'dc', voltage: 12, amps: 15, length: 20, unit: 'ft', target: 3 });
    assert.equal(await value('recommended'), '6 AWG');
    assert.ok(Math.abs(parseFloat((await value('dropPct')).replace('%','')) - 2.451) < 0.02);
    assert.equal(await page.locator('#pfField').isVisible(), false);
    assert.match(await value('resultAssumptions'), /PF: not applicable/);
  });

  await check('Fixture D: balanced 400 V three-phase selects 12 AWG', async () => {
    await setFixture({ circuit: 'three', voltage: 400, amps: 25, length: 40, unit: 'm', target: 3 });
    assert.equal(await value('recommended'), '12 AWG');
    assert.ok(Math.abs(parseFloat((await value('dropV')).replace(' V','')) - 11.191) < 0.02);
    assert.ok(Math.abs(parseFloat((await value('dropPct')).replace('%','')) - 2.798) < 0.02);
  });

  await check('Fixture E: 1,200 W at 120 V and PF 0.80 gives 12.50 A', async () => {
    await setFixture({ circuit: 'single', load: 'watts', voltage: 120, watts: 1200, pf: 0.8, length: 100, unit: 'ft' });
    assert.ok(Math.abs(parseFloat((await value('resultCurrent')).replace(' A','')) - 12.5) < 0.01);
    assert.match(await value('resultAssumptions'), /Power factor: 0.8/);
  });

  await check('Invalid AC power factor values are rejected, not clamped', async () => {
    await setFixture({ circuit: 'single', load: 'watts', voltage: 120, watts: 1200, pf: 0.8 });
    for (const bad of ['', '0', '-0.2', '1.1']) {
      await fill('pf', bad);
      await page.locator('#calculateBtn').click();
      assert.match(await value('status'), /power factor/i);
    }
  });

  await check('AC current mode shows PF and explicitly reports unity assumption', async () => {
    await setFixture({ circuit: 'single', load: 'amps', pf: 1, voltage: 120, amps: 20 });
    assert.equal(await page.locator('#pfField').isVisible(), true);
    assert.match(await page.locator('#pfHint').innerText(), /Assumed unity PF/i);
    assert.match(await value('resultAssumptions'), /Power factor: 1/);
  });

  await check('Fixture F: selected existing 10 AWG fails and 8 AWG passes', async () => {
    await setFixture({ task: 'check', circuit: 'single', voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3 });
    assert.equal(await page.locator('#selectedSizeField').isVisible(), true);
    await page.locator('#selectedSize').selectOption('10 AWG');
    await page.locator('#calculateBtn').click();
    assert.equal(await value('recommended'), '10 AWG');
    assert.match(await value('status'), /does not meet/i);
    assert.ok(Math.abs(parseFloat((await value('dropPct')).replace('%','')) - 4.131) < 0.02);
    await page.locator('#selectedSize').selectOption('8 AWG');
    await page.locator('#calculateBtn').click();
    assert.equal(await value('recommended'), '8 AWG');
    assert.match(await value('status'), /meets your voltage-drop target/i);
  });

  await check('Metric mode remains separate and selects 10 mm² for Fixture A', async () => {
    await setFixture({ standard: 'metric', circuit: 'single', voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3 });
    assert.equal(await value('recommended'), '10 mm²');
    assert.match(await value('recommendedSub'), /Metric mm²/);
  });

  await check('Metric size ladder covers IEC nominal sizes through 1000 mm² and selects 300 mm² for a large DC feeder', async () => {
    const metricSizes = await page.evaluate(() => window.WireSizeCalculator.candidates('metric').map(c => c.name));
    for (const size of ['0.5 mm²', '0.75 mm²', '300 mm²', '400 mm²', '500 mm²', '630 mm²', '800 mm²', '1000 mm²']) {
      assert.ok(metricSizes.includes(size), 'missing metric conductor size: ' + size);
    }
    await setFixture({ standard: 'metric', circuit: 'dc', voltage: 48, amps: 100, length: 100, unit: 'm', target: 3, temperature: 75 });
    assert.equal(await value('recommended'), '300 mm²');
    assert.ok(Math.abs(parseFloat((await value('dropPct')).replace('%','')) - 2.97) < 0.03);
    assert.match(await value('status'), /smallest supported conductor/i);
  });

  await check('Feet and metre inputs produce equivalent drops', async () => {
    await setFixture({ task: 'check', circuit: 'single', voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3 });
    await page.locator('#selectedSize').selectOption('8 AWG');
    await page.locator('#calculateBtn').click();
    const ftDrop = parseFloat((await value('dropV')).replace(' V',''));
    await fill('length', 30.48);
    await page.locator('#lengthUnit').selectOption('m');
    await page.locator('#calculateBtn').click();
    const metreDrop = parseFloat((await value('dropV')).replace(' V',''));
    assert.ok(Math.abs(ftDrop - metreDrop) < 0.001);
  });

  await check('Temperature correction increases resistance and voltage drop', async () => {
    await setFixture({ task: 'check', circuit: 'single', voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3, temperature: 20 });
    await page.locator('#selectedSize').selectOption('8 AWG');
    await page.locator('#calculateBtn').click();
    const cold = parseFloat((await value('dropV')).replace(' V',''));
    await fill('temperature', 90);
    await page.locator('#calculateBtn').click();
    const hot = parseFloat((await value('dropV')).replace(' V',''));
    assert.ok(hot > cold);
  });

  await check('Class B/C construction factor increases modelled drop', async () => {
    await setFixture({ task: 'check', circuit: 'single', voltage: 120, amps: 20, length: 100, unit: 'ft', temperature: 75 });
    await page.locator('#selectedSize').selectOption('8 AWG');
    await page.locator('#construction').selectOption('solid');
    await page.locator('#calculateBtn').click();
    const solid = parseFloat((await value('dropV')).replace(' V',''));
    await page.locator('#construction').selectOption('stranded');
    await page.locator('#calculateBtn').click();
    const stranded = parseFloat((await value('dropV')).replace(' V',''));
    assert.ok(stranded > solid);
  });

  await check('Copper and aluminium properties affect selected conductor size', async () => {
    await setFixture({ task: 'find', circuit: 'single', voltage: 120, amps: 20, length: 100, unit: 'ft', material: 'cu' });
    const copper = await value('recommended');
    await page.locator('#material').selectOption('al1350');
    await page.locator('#calculateBtn').click();
    const aluminium = await value('recommended');
    assert.ok(parseFloat((await page.locator('#recommendedSub').innerText()).match(/[0-9.]+/)[0]) > 0);
    assert.notEqual(aluminium, copper);
  });

  await check('No passing candidate is not labelled as a recommendation', async () => {
    await setFixture({ task: 'find', circuit: 'dc', voltage: 12, amps: 100, length: 1000, unit: 'm', target: 0.1 });
    assert.equal(await value('status'), 'No supported size meets this voltage-drop target.');
    assert.match(await value('recommendedSub'), /does not pass/i);
    assert.match(await page.locator('#resultLabel').innerText(), /does not pass/i);
  });

  await check('Invalid voltage, length, target and temperature are rejected', async () => {
    await setFixture({ circuit: 'dc', voltage: 48, amps: 60, length: 5, unit: 'm' });
    await fill('length', 0);
    await page.locator('#calculateBtn').click();
    assert.match(await value('status'), /length/i);
    await fill('length', 5);
    await fill('temperature', 91);
    await page.locator('#calculateBtn').click();
    assert.match(await value('status'), /temperature/i);
    await fill('temperature', 75);
    await fill('target', 10.1);
    await page.locator('#calculateBtn').click();
    assert.match(await value('status'), /target/i);
    await fill('target', 3);
    await fill('voltage', 0);
    await page.locator('#calculateBtn').click();
    assert.match(await value('status'), /voltage/i);
  });

  await check('Three-phase watts use line-to-line voltage and PF', async () => {
    await setFixture({ circuit: 'three', load: 'watts', voltage: 400, watts: 17320.508, pf: 1, length: 40, unit: 'm' });
    assert.ok(Math.abs(parseFloat((await value('resultCurrent')).replace(' A','')) - 25) < 0.01);
  });

  await check('Mobile layout has no horizontal page overflow', async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    const dimensions = await page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.ok(dimensions.scroll <= dimensions.client + 1, JSON.stringify(dimensions));
    await page.locator('#calculateBtn').isVisible();
  });

  await check('Maximum-distance mode calculates the longest run for an existing conductor', async () => {
    await setFixture({ task: 'check', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3 });
    await page.locator('#selectedSize').selectOption('8 AWG');
    await page.locator('[data-task="distance"]').click();
    await page.locator('#calculateBtn').click();
    assert.equal(await value('recommended'), '8 AWG');
    assert.equal(await page.locator('#maxDistanceRow').isVisible(), true);
    const distanceText = await value('maxDistance');
    const feet = parseFloat(distanceText.split('/')[1].replace('ft','').trim());
    assert.ok(feet > 100 && feet < 130, distanceText);
    assert.match(await value('status'), /maximum one-way distance/i);
  });

  await check('Percent and absolute-voltage targets are equivalent', async () => {
    await setFixture({ task: 'check', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', size: '8 AWG', target: 3, targetUnit: 'percent' });
    await page.locator('#selectedSize').selectOption('8 AWG');
    await page.locator('#calculateBtn').click();
    const pctDrop = await value('dropV');
    await page.locator('#targetUnit').selectOption('volts');
    await fill('target', 3.6);
    await page.locator('#calculateBtn').click();
    assert.equal(await value('dropV'), pctDrop);
    assert.match(await value('status'), /meets your voltage-drop target/i);
  });

  await check('Two equal parallel sets halve modeled voltage drop and I²R loss', async () => {
    await setFixture({ task: 'check', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', size: '8 AWG', parallelSets: 1 });
    await page.locator('#selectedSize').selectOption('8 AWG');
    await page.locator('#calculateBtn').click();
    const oneDrop = parseFloat((await value('dropV')).replace(' V',''));
    const oneLoss = parseFloat((await value('lossW')).replace(' W',''));
    await fill('parallelSets', 2);
    await page.locator('#calculateBtn').click();
    const twoDrop = parseFloat((await value('dropV')).replace(' V',''));
    const twoLoss = parseFloat((await value('lossW')).replace(' W',''));
    assert.ok(Math.abs(twoDrop - oneDrop/2) < 0.002);
    assert.ok(Math.abs(twoLoss - oneLoss/2) < 0.02);
    assert.equal(await value('currentPerSet'), '10 A');
  });

  await check('Advanced AC reactance requires frequency and real spacing', async () => {
    await setFixture({ task: 'check', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', size: '8 AWG', pf: 0.9 });
    await page.locator('#selectedSize').selectOption('8 AWG');
    await page.locator('#useReactance').check();
    await page.locator('#frequency').selectOption('');
    await page.locator('#calculateBtn').click();
    assert.match(await value('status'), /actual AC frequency/i);
    await page.locator('#frequency').selectOption('60');
    await fill('singleSpacing', 0.45);
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#reactanceRow').isVisible(), true);
    assert.ok(parseFloat((await value('reactanceValue')).split('Ω')[0]) > 0);
  });

  await check('Advanced reactance raises drop at lagging PF and AWG 9 is in the U.S. list', async () => {
    await setFixture({ task: 'check', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', size: '8 AWG', pf: 0.9 });
    await page.locator('#selectedSize').selectOption('8 AWG');
    await page.locator('#calculateBtn').click();
    const resistanceOnly = parseFloat((await value('dropV')).replace(' V',''));
    await page.locator('#useReactance').check();
    await page.locator('#frequency').selectOption('60');
    await page.locator('#pfDirection').selectOption('lagging');
    await fill('singleSpacing', 0.45);
    await page.locator('#calculateBtn').click();
    const laggingDrop = parseFloat((await value('dropV')).replace(' V',''));
    assert.ok(laggingDrop > resistanceOnly);
    assert.match(await value('resultAssumptions'), /PF direction lagging/i);
    await page.locator('#pfDirection').selectOption('leading');
    await page.locator('#calculateBtn').click();
    const leadingDrop = parseFloat((await value('dropV')).replace(' V',''));
    assert.ok(leadingDrop < laggingDrop);
    await page.locator('#sizeStandard').selectOption('us');
    await page.locator('[data-task="check"]').click();
    assert.ok(await page.locator('#selectedSize option[value="9 AWG"]').count() === 1);
  });

  await check('Leading-PF voltage rise is not reported as a passing voltage drop', async () => {
    await setFixture({ task: 'check', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3, pf: 0.1, temperature: 75 });
    await page.locator('#selectedSize').selectOption('4/0 AWG');
    await page.locator('#useReactance').check();
    await page.locator('#frequency').selectOption('60');
    await page.locator('#pfDirection').selectOption('leading');
    await fill('singleSpacing', 36);
    await page.locator('#calculateBtn').click();
    const voltageChange = parseFloat((await value('dropV')).replace(' V', ''));
    assert.ok(voltageChange < -0.01, 'fixture should produce a negative voltage change');
    assert.match(await value('status'), /voltage rise/i);
    assert.doesNotMatch(await value('status'), /meets your voltage-drop target/i);
    assert.equal(await page.locator('#dropPctLabel').innerText(), 'Voltage Rise (%)');
    assert.equal(await page.locator('#dropVLabel').innerText(), 'Voltage Rise (V)');
  });

  await check('Three-phase reactance uses all three spacings; DC hides reactance control', async () => {
    await setFixture({ task: 'check', circuit: 'three', load: 'amps', voltage: 400, amps: 25, length: 40, unit: 'm', size: '12 AWG', pf: 0.9 });
    await page.locator('#selectedSize').selectOption('12 AWG');
    await page.locator('#useReactance').check();
    await page.locator('#frequency').selectOption('50');
    await fill('spacingAB', 0.5);
    await fill('spacingBC', 0.6);
    await fill('spacingCA', 0.7);
    await page.locator('#calculateBtn').click();
    assert.equal(await page.locator('#reactanceRow').isVisible(), true);
    assert.match(await value('resultAssumptions'), /spacing\/GMD/i);
    await page.locator('[data-circuit="dc"]').click();
    assert.equal(await page.locator('#reactanceToggleField').isVisible(), false);
  });

  await check('Parallel sets and absolute target reject invalid values', async () => {
    await setFixture({ circuit: 'dc', load: 'amps', voltage: 48, amps: 60, length: 5, unit: 'm' });
    await fill('parallelSets', 1.5);
    await page.locator('#calculateBtn').click();
    assert.match(await value('status'), /parallel conductor sets/i);
    await fill('parallelSets', 1);
    await page.locator('#targetUnit').selectOption('volts');
    await fill('target', 20);
    await page.locator('#calculateBtn').click();
    assert.match(await value('status'), /between 0.1% and 10%/i);
  });


  await check('Paige 127°F copper formula fixtures: single-phase and balanced three-phase', async () => {
    await setFixture({ task: 'find', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3, material: 'cu', temperature: 53, construction: 'solid' });
    assert.equal(await value('recommended'), '9 AWG');
    assert.ok(Math.abs(parseFloat((await value('dropV')).replace(' V','')) - 3.579) < 0.02);
    await setFixture({ task: 'find', circuit: 'three', load: 'amps', voltage: 400, amps: 25, length: 40, unit: 'm', target: 3, material: 'cu', temperature: 53, construction: 'solid' });
    assert.equal(await value('recommended'), '12 AWG');
    assert.ok(Math.abs(parseFloat((await value('dropV')).replace(' V','')) - 10.196) < 0.02);
  });

  await check('Paige live aluminium benchmark fixture remains a separate observed comparison', async () => {
    await setFixture({ task: 'find', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3, material: 'al1350', temperature: 53, construction: 'solid' });
    assert.equal(await value('recommended'), '6 AWG');
    assert.ok(Math.abs(parseFloat((await value('dropPct')).replace('%','')) - 2.438) < 0.02);
  });

  await check('Minimum-size mode compares copper and aluminium side by side', async () => {
    await setFixture({ task: 'find', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', material: 'cu' });
    assert.equal(await page.locator('#materialComparison').isVisible(), true);
    const rows = await value('materialComparisonRows');
    assert.match(rows, /Copper/);
    assert.match(rows, /Aluminium EC 1350/);
    assert.match(rows, /8 AWG/);
    assert.match(rows, /6 AWG/);
  });


  await check('Copy result summary includes selected wire, voltage drop and assumptions', async () => {
    await setFixture({ task: 'find', circuit: 'single', load: 'amps', voltage: 120, amps: 20, length: 100, unit: 'ft', target: 3 });
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async text => { window.__wireSummaryCopied = text; } }
      });
    });
    await page.locator('#copySummaryBtn').click();
    await page.waitForFunction(() => /summary copied/i.test(document.querySelector('#resultActionStatus')?.textContent || ''));
    assert.match(await page.locator('#resultActionStatus').textContent(), /summary copied/i);
    const copied = await page.evaluate(() => window.__wireSummaryCopied || '');
    assert.match(copied, /8 AWG/);
    assert.match(copied, /3\.117 V/);
    assert.match(copied, /AC reactance: X = 0/);
    assert.match(copied, /voltage change \(a negative value means estimated voltage rise\)/i);
    assert.match(copied, /voltage-drop planning estimate only/i);
  });

  await check('Print and Save PDF action is available and print stylesheet isolates the result', async () => {
    await page.locator('#printResultBtn').waitFor({ state: 'visible' });
    const printCss = await page.locator('style').allTextContents();
    assert.ok(printCss.some(css => css.includes('@media print') && css.includes('.result-card')));
    assert.match(await page.locator('#printResultBtn').innerText(), /Print \/ Save PDF/);
  });

} finally {
  await browser.close();
}
console.log('Wire-size browser checks: ' + passed + ' passed, ' + failures.length + ' failed');
if (failures.length) process.exitCode = 1;
