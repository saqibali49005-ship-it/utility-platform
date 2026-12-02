'use strict';

const configuredPreview = process.env.ZEMTOOLS_PREVIEW_URL;
if (!configuredPreview) {
  throw new Error('ZEMTOOLS_PREVIEW_URL is required; Lighthouse must run against an isolated PR preview.');
}

const preview = new URL(configuredPreview);
if (
  preview.protocol !== 'https:' ||
  preview.username !== '' ||
  preview.password !== '' ||
  preview.port !== '' ||
  !/^pr-[0-9]+\.zemtools-public-preview\.pages\.dev$/.test(preview.hostname) ||
  preview.pathname !== '/' ||
  preview.search !== '' ||
  preview.hash !== ''
) {
  throw new Error('Refusing to audit a non-preview URL: ' + configuredPreview);
}

const routes = [
  '/',
  '/calculator/',
  '/wire-size-calculator/',
  '/time-calculator/',
  '/business-hours-calculator/'
];

module.exports = {
  ci: {
    collect: {
      url: routes.map(route => new URL(route, preview).toString()),
      // One mobile run per route keeps the first CI pass economical.
      numberOfRuns: 1,
      settings: {
        // Lighthouse defaults to mobile emulation; keep the CI baseline mobile-first.
        chromeFlags: '--no-sandbox'
      }
    },
    assert: {
      assertions: {
        // Initial baseline only: warn, do not fail or block the PR.
        'categories:performance': ['warn', { minScore: 0.80 }],
        'categories:accessibility': ['warn', { minScore: 0.90 }],
        'categories:best-practices': ['warn', { minScore: 0.90 }]
        // SEO is omitted because preview responses deliberately carry noindex safeguards.
      }
    },
    // Keep reports in the job workspace; do not send them to public temporary storage.
    upload: {
      target: 'filesystem',
      outputDir: './lighthouse-reports'
    }
  }
};
