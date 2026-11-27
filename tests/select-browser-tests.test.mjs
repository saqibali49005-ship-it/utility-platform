import assert from 'node:assert/strict';
import { selectBrowserTests, fullInventory } from '../scripts/select-browser-tests.mjs';

const pageOnly = selectBrowserTests({ complete: true, files: ['fence-calculator/index.html'] });
assert.equal(pageOnly.full, false);
assert.deepEqual(pageOnly.selected, ['tests/fence-calculator.browser.mjs']);
assert.ok(!pageOnly.selected.includes('tests/wire-size-calculator.browser.mjs'));

const engineChange = selectBrowserTests({ complete: true, files: ['significant-figures-engine.js'] });
assert.equal(engineChange.full, false);
assert.ok(engineChange.selected.includes('tests/significant-figures.browser.mjs'));
assert.ok(engineChange.engines.includes('tests/significant-figures-engine.test.mjs'));


const aspectEngineChange = selectBrowserTests({ complete: true, files: ['aspect-ratio-engine.js'] });
assert.equal(aspectEngineChange.full, false);
assert.ok(aspectEngineChange.engines.includes('tests/aspect-ratio-engine.test.mjs'));
assert.ok(aspectEngineChange.selected.includes('tests/aspect-ratio-calculator.browser.mjs'));

const multiplePages = selectBrowserTests({ complete: true, files: ['fence-calculator/index.html', 'gravel-calculator/index.html'] });
assert.equal(multiplePages.full, false);
assert.ok(multiplePages.selected.includes('tests/fence-calculator.browser.mjs'));
assert.ok(multiplePages.selected.includes('tests/gravel-calculator.browser.mjs'));

const sharedCss = selectBrowserTests({ complete: true, files: ['global.css'] });
assert.equal(sharedCss.full, true);
assert.match(sharedCss.reason, /shared stylesheet/i);
assert.deepEqual(sharedCss.selected, fullInventory);
assert.equal(sharedCss.engines.length, 8);
assert.ok(sharedCss.engines.includes('tests/aspect-ratio-engine.test.mjs'));
assert.equal(sharedCss.engines.length, 8);
assert.ok(sharedCss.engines.includes('tests/aspect-ratio-engine.test.mjs'));

const rootJs = selectBrowserTests({ complete: true, files: ['main.js'] });
assert.equal(rootJs.full, true);

const workflowChange = selectBrowserTests({ complete: true, files: ['.github/workflows/foundation-check.yml'] });
assert.equal(workflowChange.full, true);

const packagingOnly = selectBrowserTests({ complete: true, files: ['.assetsignore'] });
assert.equal(packagingOnly.full, false);
assert.deepEqual(packagingOnly.selected, []);
assert.deepEqual(packagingOnly.engines, []);
assert.match(packagingOnly.reason, /non-rendered repository packaging metadata/i);

const pageOnlyFocused = selectBrowserTests({ complete: true, files: ['calculator/index.html'] });
assert.equal(pageOnlyFocused.full, false);
assert.deepEqual(pageOnlyFocused.selected, ['tests/significant-figures.browser.mjs']);
assert.deepEqual(pageOnlyFocused.engines, []);

const engineOnlyFocused = selectBrowserTests({ complete: true, files: ['significant-figures-engine.js'] });
assert.equal(engineOnlyFocused.full, false);
assert.deepEqual(engineOnlyFocused.selected, ['tests/significant-figures.browser.mjs']);
assert.deepEqual(engineOnlyFocused.engines, ['tests/significant-figures-engine.test.mjs']);

const sharedCssFallback = selectBrowserTests({ complete: true, files: ['site.css'] });
assert.equal(sharedCssFallback.full, true);
assert.match(sharedCssFallback.reason, /shared stylesheet/i);

const testHarnessChange = selectBrowserTests({ complete: true, files: ['scripts/run-test-batch.mjs'] });
assert.equal(testHarnessChange.full, true);

const unknownFile = selectBrowserTests({ complete: true, files: ['new-unmapped-widget/page.html'] });
assert.equal(unknownFile.full, true);

const docsOnly = selectBrowserTests({ complete: true, files: ['docs/DEVELOPMENT-WORKFLOW.md'] });
assert.equal(docsOnly.full, true);

const incomplete = selectBrowserTests({ complete: false, files: [] });
assert.equal(incomplete.full, true);
assert.equal(selectBrowserTests(null).full, true);
assert.equal(selectBrowserTests({ complete: true, files: Array.from({ length: 41 }, (_, i) => 'fence-calculator/a' + i + '.txt') }).full, true);
const metadataAndPage = selectBrowserTests({ complete: true, files: ['.assetsignore', 'fence-calculator/index.html'] });
assert.equal(metadataAndPage.full, false);
assert.deepEqual(metadataAndPage.selected, ['tests/fence-calculator.browser.mjs']);

console.log('PASS: targeted page, multiple-page, engine dependency, shared/full fallback, unknown and missing-data fixtures.');
