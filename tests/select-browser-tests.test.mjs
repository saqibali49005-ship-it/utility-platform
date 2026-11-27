import assert from 'node:assert/strict';
import { selectBrowserTests } from '../scripts/select-browser-tests.mjs';

const pageOnly = selectBrowserTests({ complete: true, files: ['fence-calculator/index.html'] });
assert.equal(pageOnly.full, false);
assert.deepEqual(pageOnly.selected.sort(), [
  'tests/fence-calculator.browser.mjs',
  'tests/seo-metadata-and-links.browser.mjs',
  'tests/sitewide-responsive.browser.mjs'
].sort());
assert.ok(!pageOnly.selected.includes('tests/wire-size-calculator.browser.mjs'));

const engineChange = selectBrowserTests({ complete: true, files: ['significant-figures-engine.js'] });
assert.equal(engineChange.full, false);
assert.ok(engineChange.selected.includes('tests/significant-figures-engine.test.mjs'));
assert.ok(engineChange.selected.includes('tests/significant-figures.browser.mjs'));

const sharedCss = selectBrowserTests({ complete: true, files: ['global.css'] });
assert.equal(sharedCss.full, true);
assert.match(sharedCss.reason, /shared stylesheet/i);
assert.ok(sharedCss.selected.includes('tests/wire-size-calculator.browser.mjs'));

const workflowChange = selectBrowserTests({ complete: true, files: ['.github/workflows/foundation-check.yml'] });
assert.equal(workflowChange.full, true);
assert.ok(workflowChange.selected.includes('tests/wire-size-calculator.browser.mjs'));

const testHarnessChange = selectBrowserTests({ complete: true, files: ['scripts/run-test-batch.mjs'] });
assert.equal(testHarnessChange.full, true);

const unknownFile = selectBrowserTests({ complete: true, files: ['new-unmapped-widget/page.html'] });
assert.equal(unknownFile.full, true);

const missingData = selectBrowserTests({ complete: false, files: [] });
assert.equal(missingData.full, true);

const missingInput = selectBrowserTests(null);
assert.equal(missingInput.full, true);

const largeChangeSet = selectBrowserTests({
  complete: true,
  files: Array.from({ length: 41 }, (_, index) => 'wire-size-calculator/file-' + index + '.txt')
});
assert.equal(largeChangeSet.full, true);

console.log('PASS: page-only, engine dependency, shared/full fallback, unknown and missing-data selector fixtures.');
