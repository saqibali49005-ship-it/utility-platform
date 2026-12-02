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

  await check('Very small scientific-notation values can be rounded without toFixed range errors', async () => {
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
  await check('Mobile layout-shift diagnostic captures event sources and shared-header geometry', async () => {
    const mobile = await browser.newPage({
      viewport: { width: 412, height: 823 },
      deviceScaleFactor: 1.75,
      isMobile: true
    });
    try {
      await mobile.addInitScript(() => {
        const state = window.__zemtoolsClsDiagnostic = {
          shifts: [],
          headerMutations: [],
          milestones: []
        };
        const rect = element => {
          if (!element) return null;
          const value = element.getBoundingClientRect();
          return {
            top: Math.round(value.top * 100) / 100,
            bottom: Math.round(value.bottom * 100) / 100,
            width: Math.round(value.width * 100) / 100,
            height: Math.round(value.height * 100) / 100
          };
        };
        const snapshot = label => {
          const header = document.querySelector('header.site-header');
          const main = document.querySelector('main#main-content');
          const headerStyle = header ? getComputedStyle(header) : null;
          state.milestones.push({
            label,
            time: Math.round(performance.now() * 10) / 10,
            header: rect(header),
            headerVisibility: headerStyle?.visibility || null,
            headerInner: rect(header?.querySelector('.header-inner')),
            headerUnified: header?.dataset.zemUnified || null,
            prepaintPresent: !!document.getElementById('zem-header-prepaint'),
            main: rect(main),
            scrollHeight: document.documentElement.scrollHeight
          });
        };
        if (window.PerformanceObserver &&
            PerformanceObserver.supportedEntryTypes?.includes('layout-shift')) {
          const observer = new PerformanceObserver(list => {
            for (const entry of list.getEntries()) {
              if (entry.hadRecentInput) continue;
              state.shifts.push({
                startTime: Math.round(entry.startTime * 10) / 10,
                value: entry.value,
                sources: (entry.sources || []).map(source => {
                  const node = source.node;
                  const name = node?.nodeName?.toLowerCase() || null;
                  const selector = node
                    ? (node.id ? '#' + node.id : name + (typeof node.className === 'string' && node.className.trim()
                      ? '.' + node.className.trim().split(/\s+/).join('.') : ''))
                    : null;
                  return {
                    selector,
                    html: node?.outerHTML?.slice(0, 180) || null,
                    previousRect: source.previousRect || null,
                    currentRect: source.currentRect || null
                  };
                }),
                geometry: {
                  header: rect(document.querySelector('header.site-header')),
                  headerInner: rect(document.querySelector('header.site-header .header-inner')),
                  main: rect(document.querySelector('main#main-content')),
                  scrollHeight: document.documentElement.scrollHeight
                }
              });
            }
          });
          observer.observe({ type: 'layout-shift', buffered: true });
        }
        document.addEventListener('DOMContentLoaded', () => {
          const header = document.querySelector('header.site-header');
          if (header) {
            new MutationObserver(records => {
              for (const record of records) {
                state.headerMutations.push({
                  time: Math.round(performance.now() * 10) / 10,
                  type: record.type,
                  target: record.target?.nodeName?.toLowerCase() || null,
                  targetClass: typeof record.target?.className === 'string' ? record.target.className : null,
                  attribute: record.attributeName || null,
                  childCount: header.childElementCount,
                  headerHeight: rect(header)?.height
                });
              }
            }).observe(header, {
              subtree: true,
              childList: true,
              attributes: true,
              attributeFilter: ['style', 'class', 'data-zem-unified']
            });
          }
          snapshot('DOMContentLoaded');
        }, { once: true });
        window.addEventListener('load', () => snapshot('load'), { once: true });
        requestAnimationFrame(() => snapshot('first-animation-frame'));
      });
      await mobile.goto(baseUrl + '/calculator/', { waitUntil: 'domcontentloaded' });
      await mobile.waitForTimeout(3500);
      const report = await mobile.evaluate(() => {
        const state = window.__zemtoolsClsDiagnostic || {};
        const finalHeader = document.querySelector('header.site-header');
        const finalMain = document.querySelector('main#main-content');
        return {
          viewport: { width: innerWidth, height: innerHeight, devicePixelRatio },
          shifts: state.shifts || [],
          headerMutations: state.headerMutations || [],
          milestones: state.milestones || [],
          final: {
            header: finalHeader ? finalHeader.getBoundingClientRect().toJSON() : null,
            headerVisibility: finalHeader ? getComputedStyle(finalHeader).visibility : null,
            headerUnified: finalHeader?.dataset.zemUnified || null,
            main: finalMain ? finalMain.getBoundingClientRect().toJSON() : null,
            scrollHeight: document.documentElement.scrollHeight
          }
        };
      });
      console.log('[CLS-DIAGNOSTIC] ' + JSON.stringify(report));
    } finally {
      await mobile.close();
    }
  });
} finally {
  await browser.close();
}
console.log('Significant-figures browser checks: ' + passed + ' passed, ' + failures.length + ' failed');
if (failures.length) process.exitCode = 1;
