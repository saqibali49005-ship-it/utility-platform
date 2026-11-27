#!/usr/bin/env node
/**
 * Fail-closed changed-file browser test selector for ZemTools.
 *
 * Input: { "files": ["path", ...], "complete": true }
 * Output: { full, reason, site, calculators, tools, selected, engines }
 * Unknown or shared changes and incomplete file discovery force full regression.
 */
import { readFileSync, writeFileSync } from 'node:fs';

export const fullSets = {
  site: [
    'tests/report-problem-layout.browser.mjs',
    'tests/aspect-ratio-calculator.browser.mjs',
    'tests/time-calculator.browser.mjs',
    'tests/math-science-category.browser.mjs',
    'tests/home-construction-search-intent.browser.mjs',
    'tests/sitewide-responsive.browser.mjs',
    'tests/home-search-suggestions.browser.mjs',
    'tests/tap-highlight.browser.mjs',
    'tests/ga4-tool-tracking.browser.mjs',
    'tests/seo-metadata-and-links.browser.mjs'
  ],
  calculators: [
    'tests/wire-size-calculator.browser.mjs',
    'tests/fence-calculator.browser.mjs',
    'tests/conduit-fill-calculator.browser.mjs',
    'tests/gravel-calculator.browser.mjs',
    'tests/significant-figures.browser.mjs',
    'tests/paver-edge-restraint.browser.mjs',
    'tests/deck-joist-blocking.browser.mjs',
    'tests/sod-staple.browser.mjs',
    'tests/spreader-calibration.browser.mjs',
    'tests/mulch-calculator.browser.mjs',
    'tests/raised-bed-soil-calculator.browser.mjs',
    'tests/tea-outturn-calculator.browser.mjs',
    'tests/sourdough-calculator.browser.mjs',
    'tests/paint-calculator.browser.mjs',
    'tests/business-hours-calculator.browser.mjs'
  ],
  tools: [
    'tests/case-converter.browser.mjs',
    'tests/duplicate-line-remover.browser.mjs',
    'tests/find-replace.browser.mjs',
    'tests/pilot-hole-calculator.browser.mjs',
    'tests/remove-line-breaks.browser.mjs',
    'tests/text-cleaner.browser.mjs',
    'tests/uuid-generator.browser.mjs',
    'tests/word-counter.browser.mjs'
  ]
};

export const pageTests = new Map([
  ['wire-size-calculator', ['tests/wire-size-calculator.browser.mjs']],
  ['fence-calculator', ['tests/fence-calculator.browser.mjs']],
  ['conduit-fill-calculator', ['tests/conduit-fill-calculator.browser.mjs']],
  ['gravel-calculator', ['tests/gravel-calculator.browser.mjs']],
  ['calculator', ['tests/significant-figures.browser.mjs']],
  ['time-calculator', ['tests/time-calculator.browser.mjs']],
  ['spreader-calibration-calculator', ['tests/spreader-calibration.browser.mjs']],
  ['mulch-calculator', ['tests/mulch-calculator.browser.mjs']],
  ['raised-bed-soil-calculator', ['tests/raised-bed-soil-calculator.browser.mjs']],
  ['tea-outturn-calculator', ['tests/tea-outturn-calculator.browser.mjs']],
  ['sourdough-calculator', ['tests/sourdough-calculator.browser.mjs']],
  ['business-hours-calculator', ['tests/business-hours-calculator.browser.mjs']],
  ['pilot-hole-calculator', ['tests/pilot-hole-calculator.browser.mjs']],
  ['case-converter', ['tests/case-converter.browser.mjs']],
  ['duplicate-line-remover', ['tests/duplicate-line-remover.browser.mjs']],
  ['find-replace', ['tests/find-replace.browser.mjs']],
  ['remove-line-breaks', ['tests/remove-line-breaks.browser.mjs']],
  ['text-cleaner', ['tests/text-cleaner.browser.mjs']],
  ['uuid-generator-calculator', ['tests/uuid-generator.browser.mjs']],
  ['word-counter', ['tests/word-counter.browser.mjs']]
]);

export const engineTests = new Map([
  ['aspect-ratio-engine.js', { unit: 'tests/aspect-ratio-engine.test.mjs', browser: 'tests/aspect-ratio-calculator.browser.mjs' }],
  ['significant-figures-engine.js', { unit: 'tests/significant-figures-engine.test.mjs', browser: 'tests/significant-figures.browser.mjs' }],
  ['time-calculator-engine.js', { unit: 'tests/time-calculator-engine.test.mjs', browser: 'tests/time-calculator.browser.mjs' }],
  ['spreader-calibration-engine.js', { unit: 'tests/spreader-calibration-engine.test.mjs', browser: 'tests/spreader-calibration.browser.mjs' }],
  ['mulch-calculator-engine.js', { unit: 'tests/mulch-calculator-engine.test.mjs', browser: 'tests/mulch-calculator.browser.mjs' }],
  ['raised-bed-soil-engine.js', { unit: 'tests/raised-bed-soil-engine.test.mjs', browser: 'tests/raised-bed-soil-calculator.browser.mjs' }],
  ['tea-outturn-engine.js', { unit: 'tests/tea-outturn-engine.test.mjs', browser: 'tests/tea-outturn-calculator.browser.mjs' }],
  ['sourdough-calculator-engine.js', { unit: 'tests/sourdough-calculator-engine.test.mjs', browser: 'tests/sourdough-calculator.browser.mjs' }]
]);

export const fullInventory = [...fullSets.site, ...fullSets.calculators, ...fullSets.tools];
if (new Set(fullInventory).size !== fullInventory.length) throw new Error('Duplicate test in full regression inventory');

function full(reason) {
  return {
    full: true, reason,
    site: [...fullSets.site], calculators: [...fullSets.calculators], tools: [...fullSets.tools],
    selected: [...fullInventory],
    engines: [...new Set([...engineTests.values()].map(test => test.unit))].sort()
  };
}

export function selectBrowserTests(input) {
  if (!input || input.complete !== true || !Array.isArray(input.files) || input.files.length === 0) {
    return full('changed-file data missing, incomplete, or empty');
  }
  if (input.files.length > 40) return full('large change set exceeds safe selective threshold');
  if (input.files.some(file => typeof file !== 'string' || !file || file.startsWith('/') || file.split('/').includes('..'))) {
    return full('invalid changed-file path');
  }

  const selected = new Set();
  const engines = new Set();
  for (const file of [...new Set(input.files)]) {
    const base = file.split('/').pop();
    const segments = file.split('/');
    const first = segments[0];
    const page = pageTests.has(first) ? first :
      (pageTests.has(first.replace(/-calculator$/, '')) ? first.replace(/-calculator$/, '') :
      (first === 'pages' && pageTests.has(segments[1]) ? segments[1] : null));

    // Non-rendered repository packaging metadata does not affect calculator pages.
    if (['.assetsignore', '.gitignore'].includes(file)) continue;

    // Explicit page-local directories may contain HTML, CSS, JS and static JSON.
    if (/^(\.github\/|scripts\/|tests\/|docs\/)/.test(file) ||
        /^(package(-lock)?\.json|wrangler\.|tool-engine-manifest\.json|tools-data\.js)$/.test(base) ||
        /\.(ya?ml|jsonc?|mjs|cjs|lock)$/.test(file)) {
      return full('workflow, runner, test, config, catalog or shared infrastructure changed: ' + file);
    }

    if (page) {
      for (const test of pageTests.get(page)) selected.add(test);
      continue;
    }

    if (base === 'index.html') return full('root entry or unmapped page changed: ' + file);

    // Engine sources are dependencies: run the unit test and the owning browser test.
    if (engineTests.has(base)) {
      engines.add(engineTests.get(base).unit);
      selected.add(engineTests.get(base).browser);
      continue;
    }

    // Root/global assets or anything without explicit ownership is not safe to narrow.
    if (/\.(css|js|html|svg|json)$/.test(file)) {
      return full('shared stylesheet, application script, root document or data file changed: ' + file);
    }
    return full('changed file has no explicit safe page/test mapping: ' + file);
  }
  // Metadata-only changes are safe after static validation and need no browser lane.
  if (selected.size === 0 && [...new Set(input.files)].every(file => ['.assetsignore', '.gitignore'].includes(file))) {
    return {
      full: false,
      reason: 'only non-rendered repository packaging metadata changed',
      site: [], calculators: [], tools: [], selected: [], engines: []
    };
  }
  if (selected.size === 0) return full('no mapped browser regression tests selected');

  // Page-only changes remain page-only; explicit global dependencies expand scope.
  const sharedDependencies = new Set(['master-ui.js', 'site.css', 'global.css', 'search.js', 'navigation.js']);
  const sitewideDependencyChanged = [...new Set(input.files)].some(file =>
    sharedDependencies.has(file.split('/').pop()) || file.startsWith('shared/')
  );
  if (sitewideDependencyChanged) {
    selected.add('tests/sitewide-responsive.browser.mjs');
    selected.add('tests/seo-metadata-and-links.browser.mjs');
  }
  const site = fullSets.site.filter(test => selected.has(test));
  const calculators = fullSets.calculators.filter(test => selected.has(test));
  const tools = fullSets.tools.filter(test => selected.has(test));
  return {
    full: false,
    reason: 'all changed files mapped to known page-local assets or engine dependencies',
    site, calculators, tools,
    selected: [...selected].sort(),
    engines: [...engines].sort()
  };
}

if (process.argv[1] && process.argv[1].endsWith('select-browser-tests.mjs')) {
  try {
    const [inputPath, outputPath] = process.argv.slice(2);
    if (!inputPath || !outputPath) throw new Error('Usage: node scripts/select-browser-tests.mjs <input.json> <output.json>');
    const result = selectBrowserTests(JSON.parse(readFileSync(inputPath, 'utf8')));
    writeFileSync(outputPath, JSON.stringify(result, null, 2) + '\n');
    console.log(JSON.stringify({ full: result.full, reason: result.reason, selected: result.selected, engines: result.engines }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
