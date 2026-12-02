import { chromium } from 'playwright';
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const axeCore = require('axe-core');
const baseUrl = process.env.BASE_URL;

if (!baseUrl) throw new Error('BASE_URL is required for the axe-core accessibility scan.');
if (!axeCore?.source || !axeCore?.version) throw new Error('axe-core package did not expose its browser source/version.');

const routes = [
  '/',
  '/calculator/',
  '/wire-size-calculator/',
  '/time-calculator/',
  '/business-hours-calculator/'
];
const wcagTags = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22a',
  'wcag22aa',
  'best-practice'
];
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({
  viewport: { width: 412, height: 823 },
  deviceScaleFactor: 1.75,
  isMobile: true
});
const audits = [];

try {
  for (const route of routes) {
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    const url = normalizedBase + route;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    if (!response || response.status() !== 200) {
      throw new Error('Expected HTTP 200 for ' + route + ', received ' + (response?.status() ?? 'no response'));
    }

    await page.waitForFunction(() => {
      const header = document.querySelector('.site-header');
      return Boolean(header && header.dataset.zemUnified === '1');
    }, null, { timeout: 8000 });

    await page.addScriptTag({ content: axeCore.source });
    const results = await page.evaluate(async tags => {
      return window.axe.run(document, {
        runOnly: { type: 'tag', values: tags }
      });
    }, wcagTags);

    const violations = results.violations.map(rule => ({
      id: rule.id,
      impact: rule.impact || 'unknown',
      help: rule.help,
      helpUrl: rule.helpUrl,
      affectedNodes: rule.nodes.length,
      examples: rule.nodes.slice(0, 5).map(node => ({
        target: node.target,
        html: node.html,
        failureSummary: node.failureSummary || null
      }))
    }));

    const audit = {
      route,
      url,
      viewport: { width: 412, height: 823, deviceScaleFactor: 1.75 },
      engineVersion: axeCore.version,
      passes: results.passes.length,
      violationRules: violations.length,
      violationNodes: violations.reduce((sum, item) => sum + item.affectedNodes, 0),
      incompleteRules: results.incomplete.length,
      incompleteRuleIds: results.incomplete.map(item => item.id),
      violations
    };
    audits.push(audit);
    console.log('[AXE-SUMMARY] ' + route + ' | rules=' + audit.violationRules +
      ' | affected-nodes=' + audit.violationNodes +
      ' | needs-review-rules=' + audit.incompleteRules);
  }
} finally {
  await browser.close();
}

const report = {
  generatedAt: new Date().toISOString(),
  tool: 'axe-core',
  version: axeCore.version,
  license: 'MPL-2.0',
  mode: 'report-only; violations do not fail this job',
  standards: wcagTags,
  baseOrigin: new URL(baseUrl).origin,
  audits
};
const outputPath = process.env.AXE_REPORT_PATH || 'axe-accessibility-report.json';
writeFileSync(outputPath, JSON.stringify(report, null, 2) + String.fromCharCode(10));
const totals = audits.reduce((sum, item) => ({
  routes: sum.routes + 1,
  violationRules: sum.violationRules + item.violationRules,
  violationNodes: sum.violationNodes + item.violationNodes,
  incompleteRules: sum.incompleteRules + item.incompleteRules
}), { routes: 0, violationRules: 0, violationNodes: 0, incompleteRules: 0 });
console.log('[AXE-REPORT] ' + JSON.stringify({ ...totals, version: axeCore.version, mode: report.mode }));
console.log('axe-core accessibility scan completed. Findings are reported for review and do not block CI.');
