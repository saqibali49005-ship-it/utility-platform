import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = 'http://127.0.0.1:4173';
const expected = [
  '/aspect-ratio-calculator/',
  '/find-replace/',
  '/word-counter/',
  '/case-converter/',
  '/remove-line-breaks/',
  '/duplicate-line-remover/',
  '/text-cleaner/',
  '/uuid-generator-calculator/'
];

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.goto(base + '/digital-developer/', { waitUntil: 'networkidle' });

  const links = await page.locator('a[href]').evaluateAll(anchors =>
    anchors
      .filter(anchor => {
        const label = (anchor.textContent || '').trim().toLowerCase();
        return label === 'open tool' || label === 'open calculator';
      })
      .map(anchor => ({
        label: (anchor.textContent || '').trim(),
        rawHref: anchor.getAttribute('href'),
        resolvedPath: new URL(anchor.getAttribute('href'), document.baseURI).pathname
      }))
  );

  assert.equal(links.length, expected.length, 'Expected exactly eight Digital & Developer tool CTAs');
  assert.deepEqual(links.map(link => link.resolvedPath).sort(), [...expected].sort());
  for (const link of links) {
    assert.ok(link.rawHref && link.rawHref.startsWith('/') && !link.rawHref.startsWith('//'),
      'CTA must use a canonical root-relative route: ' + link.rawHref);
  }
  for (const route of expected) {
    const response = await page.request.get(base + route);
    assert.equal(response.status(), 200, 'Unexpected status for ' + route);
  }

  console.log('PASS Digital & Developer canonical CTA routes');
} finally {
  await browser.close();
}
console.log('Digital & Developer navigation regression tests passed.');
