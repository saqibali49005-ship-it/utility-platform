import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { getBaseUrl } from './helpers/base-url.mjs';

assert.equal(getBaseUrl({}), 'http://127.0.0.1:4173');
assert.equal(
  getBaseUrl({ BASE_URL: 'https://pr-138.zemtools-public-preview.pages.dev/' }),
  'https://pr-138.zemtools-public-preview.pages.dev'
);
assert.throws(() => getBaseUrl({ BASE_URL: 'file:///tmp/site' }), /HTTP or HTTPS/);
assert.throws(() => getBaseUrl({ BASE_URL: 'https://user:pass@example.com' }), /credentials/);

const browserTests = readdirSync(new URL('.', import.meta.url))
  .filter(file => file.endsWith('.browser.mjs'));
assert.ok(browserTests.length >= 30, 'Expected the full browser regression inventory');

for (const file of browserTests) {
  const source = readFileSync(new URL(file, import.meta.url), 'utf8');
  if (file === 'ga4-tool-tracking.browser.mjs') {
    assert.match(source, /isRemotePreview/, 'GA4 must have an actual remote-preview test mode');
    assert.match(source, /process\.env\.BASE_URL/, 'GA4 preview mode must use the configured preview origin');
    continue;
  }

  assert.match(
    source,
    /getBaseUrl\s*\(\)|process\.env\.BASE_URL/,
    file + ' must support the configurable browser-test origin'
  );

  const nonFallbackSource = source.replace(
    /process\.env\.BASE_URL\s*\|\|\s*(['"])http:\/\/127\.0\.0\.1:4173\1/g,
    'process.env.BASE_URL || DEFAULT_LOCAL_ORIGIN'
  );
  assert.doesNotMatch(
    nonFallbackSource,
    /http:\/\/(?:127\.0\.0\.1|localhost|zemtools\.com):4173/,
    file + ' must not hardcode a local browser-test origin'
  );
}

console.log('PASS: browser suites use configurable BASE_URL; local fallback and remote preview contracts are valid.');
