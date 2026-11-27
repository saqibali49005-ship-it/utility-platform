#!/usr/bin/env node
/**
 * Fail-closed changed-file browser test selector for ZemTools.
 *
 * Input: JSON object { "files": ["path", ...], "complete": true }
 * Output: JSON with full, site, calculators, tools, reason, and selected files.
 * Missing/incomplete input, unknown files, shared files, workflow/test changes,
 * large diffs or unmapped page files force the complete browser regression.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const MAX_CHANGED_FILES = 40;
const fullSets = {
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

const pageTests = new Map([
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

const engineTests = new Map([
  ['significant-figures-engine.js', 'tests/significant-figures-engine.test.mjs'],
  ['time-calculator-engine.js', 'tests/time-calculator-engine.test.mjs'],
  ['spreader-calibration-engine.js', 'tests/spreader-calibration-engine.test.mjs'],
  ['mulch-calculator-engine.js', 'tests/mulch-calculator-engine.test.mjs'],
  ['raised-bed-soil-engine.js', 'tests/raised-bed-soil-engine.test.mjs'],
  ['tea-outturn-engine.js', 'tests/tea-outturn-engine.test.mjs'],
  ['sourdough-calculator-engine.js', 'tests/sourdough-calculator-engine.test.mjs']
]);

const allFiles = [...fullSets.site, ...fullSets.calculators, ...fullSets.tools];
const uniqueFullFiles = [...new Set(allFiles)];
if (uniqueFullFiles.length !== allFiles.length) throw new Error('Duplicate test in full regression inventory');

function full(reason) {
  return {
    full: true, reason,
    site: fullSets.site,
    calculators: fullSets.calculators,
    tools: fullSets.tools,
    selected: uniqueFullFiles
  };
}

export function selectBrowserTests(input) {
  if (!input || input.complete !== true || !Array.isArray(input.files) || input.files.length === 0) {
    return full('changed-file data missing, incomplete, or empty');
  }
  if (input.files.length > MAX_CHANGED_FILES) return full('large change set exceeds safe selective threshold');
  const files = [...new Set(input.files)];
  if (files.some(file => typeof file !== 'string' || !file || file.startsWith('/') || file.split('/').includes('..'))) {
    return full('invalid changed-file path');
  }

  const selected = new Set();
  const reasons = [];
  const add = (group, test) => selected.add(test);
  for (const file of files) {
    const base = file.split('/').pop();
    if (/^(\.github\/|scripts\/|tests\/|docs\/|\.github$)/.test(file) ||
        /^(package(-lock)?\.json|wrangler\.|tool-engine-manifest\.json|tools-data\.js|index\.html|header|footer)/.test(base) ||
        /\.(ya?ml|jsonc?|mjs|cjs|lock)$/.test(file) && !file.startsWith('pages/')) {
      return full('workflow, runner, test, config, catalog or shared infrastructure changed: ' + file);
    }
    if (/\.(css|js)$/.test(file) && !/engine\.js$/.test(base)) {
      return full('shared stylesheet or application JavaScript changed: ' + file);
    }
    if (engineTests.has(base)) {
      selected.add(engineTests.get(base));
      const relevantPage = [...pageTests.keys()].find(key => key.includes(base.replace('-engine.js','')));
      if (relevantPage) for (const test of (pageTests.get(relevantPage) || [])) selected.add(test);
      continue;
    }
    const segments = file.split('/');
    if (segments.length >= 2) {
      const page = segments[0];
      if (pageTests.has(page)) {
        for (const test of pageTests.get(page)) selected.add(test);
        continue;
      }
      if (page === 'pages' && segments[1] && pageTests.has(segments[1])) {
        for (const test of pageTests.get(segments[1])) selected.add(test);
        continue;
      }
    }
    return full('changed file has no explicit safe page/test mapping: ' + file);
  }
  if (selected.size === 0) return full('no mapped browser regression tests selected');
  // Every focused page also receives a small shared navigation/responsive smoke set.
  for (const test of [
    'tests/sitewide-responsive.browser.mjs',
    'tests/seo-metadata-and-links.browser.mjs'
  ]) selected.add(test);
  const selectedFiles = [...selected].sort();
  return {
    full: false,
    reason: 'all changed files mapped to known page and dependency tests',
    site: fullSets.site.filter(test => selected.has(test)),
    calculators: fullSets.calculators.filter(test => selected.has(test)),
    tools: fullSets.tools.filter(test => selected.has(test)),
    selected: selectedFiles
  };
}

if (process.argv[1] && process.argv[1].endsWith('select-browser-tests.mjs')) {
  try {
    const inputPath = process.argv[2];
    const outputPath = process.argv[3];
    if (!inputPath || !outputPath) throw new Error('Usage: node scripts/select-browser-tests.mjs <input.json> <output.json>');
    const input = JSON.parse(readFileSync(inputPath, 'utf8'));
    const result = selectBrowserTests(input);
    writeFileSync(outputPath, JSON.stringify(result, null, 2) + '\n');
    console.log(JSON.stringify({full:result.full,reason:result.reason,selected:result.selected},null,2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
