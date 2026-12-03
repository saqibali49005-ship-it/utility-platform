import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const targets = [
  { name: 'Omni Calculator', url: 'https://www.omnicalculator.com/math/sig-fig' },
  { name: 'SigFigCalculator.com', url: 'https://www.sigfigscalculator.com/' },
  { name: 'Pearson', url: 'https://www.pearson.com/channels/calculators/significant-figures-calculator' },
];

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const evidence = [];

try {
  for (const target of targets) {
    const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
    const consoleErrors = [];
    page.on('pageerror', error => consoleErrors.push(error.message));

    const record = {
      name: target.name,
      url: target.url,
      checkedAt: new Date().toISOString(),
      navigationStatus: null,
      finalUrl: null,
      title: null,
      headings: [],
      controls: [],
      pageText: '',
      consoleErrors,
      outcome: 'inconclusive',
      error: null,
    };

    try {
      const response = await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      record.navigationStatus = response?.status() ?? null;
      await page.waitForTimeout(2500);

      const observed = await page.evaluate(() => {
        const visible = element => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
        };
        const describe = element => ({
          tag: element.tagName.toLowerCase(),
          type: element.getAttribute('type'),
          id: element.id || null,
          name: element.getAttribute('name'),
          placeholder: element.getAttribute('placeholder'),
          ariaLabel: element.getAttribute('aria-label'),
          label: element.labels ? [...element.labels].map(label => label.innerText.trim()).filter(Boolean).join(' | ') : null,
          text: (element.innerText || element.value || '').trim().slice(0, 140),
          disabled: Boolean(element.disabled),
        });
        const controls = [...document.querySelectorAll('input, textarea, select, button, [role="button"], [role="tab"]')]
          .filter(visible).map(describe).slice(0, 100);
        const headings = [...document.querySelectorAll('h1,h2,h3')]
          .filter(visible).map(element => element.innerText.trim()).filter(Boolean).slice(0, 50);
        return {
          title: document.title,
          headings,
          controls,
          pageText: (document.body?.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 9000),
        };
      });

      record.finalUrl = page.url();
      record.title = observed.title;
      record.headings = observed.headings;
      record.controls = observed.controls;
      record.pageText = observed.pageText;
      record.outcome = response && response.status() >= 400 ? 'http-error' : 'loaded';
    } catch (error) {
      record.finalUrl = page.url();
      record.error = error?.message || String(error);
    }

    const fixture = {
      name: 'multiply-4.56-by-1.4',
      expression: '4.56 × 1.4',
      normalizedExpression: '4.56*1.4',
      classroomExpected: '6.4',
      outcome: 'inconclusive',
      action: null,
      outputCandidates: [],
      expectedValueContexts: [],
      bodyExcerpt: '',
      error: null,
    };

    try {
      if (target.name === 'Omni Calculator') {
        const expressionInput = page.locator('[id="blockGroups.0.matrices.0.columns.0.0-input"]');
        await expressionInput.fill(fixture.normalizedExpression);
        await expressionInput.press('Enter').catch(() => {});
        await page.waitForTimeout(1800);
        fixture.action = 'filled expression input and triggered Enter; Omni result appears auto-updating';
      } else if (target.name === 'SigFigCalculator.com') {
        await page.locator('#eq').fill(fixture.normalizedExpression);
        const twoFigures = page.locator('#radio-two');
        if (await twoFigures.count()) {
          await twoFigures.evaluate(radio => {
            radio.checked = true;
            radio.dispatchEvent(new Event('input', { bubbles: true }));
            radio.dispatchEvent(new Event('change', { bubbles: true }));
          });
        }
        const navigation = page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 5000 })
          .then(response => ({ status: response?.status() ?? null, url: page.url() }))
          .catch(() => null);
        const formState = await page.locator('#eq').evaluate(input => {
          const form = input.form;
          if (!form) throw new Error('Expression input is not attached to a form.');
          const submitter = [...form.elements].find(element => element.type === 'submit');
          if (!submitter) throw new Error('No submit control was found in the SigFig form.');
          const details = {
            action: form.action,
            method: form.method || 'get',
            formOnsubmit: form.getAttribute('onsubmit'),
            expressionInputHtml: input.outerHTML,
            submitterHtml: submitter.outerHTML,
            submitterOnclick: submitter.getAttribute('onclick'),
            inputState: [...form.elements].map(element => ({
              id: element.id || null,
              name: element.name || null,
              type: element.type || null,
              value: element.value ?? null,
              checked: typeof element.checked === 'boolean' ? element.checked : null,
            })),
          };
          // Invoke the actual submit control's click handler; requestSubmit() alone
          // bypasses any onclick logic attached to the competitor's submit input.
          submitter.click();
          return details;
        });
        const navigationState = await navigation;
        await page.waitForTimeout(1800);
        const resultState = await page.evaluate(() => {
          const result = document.querySelector('#resultDiv');
          const equation = document.querySelector('#eq');
          const radio = document.querySelector('#radio-two');
          const bodyText = (document.body?.innerText || '').replace(/\\s+/g, ' ').trim();
          const contexts = [...bodyText.matchAll(/.{0,100}(?:result|answer|6[.]4|6[.]384|solve).{0,160}/gi)]
            .slice(0, 20).map(match => match[0]);
          return {
            url: location.href,
            title: document.title,
            inputValue: equation?.value ?? null,
            twoFiguresChecked: radio?.checked ?? null,
            resultDivText: (result?.innerText || result?.textContent || '').trim().slice(0, 2500),
            resultDivHtml: result?.innerHTML?.slice(0, 2500) ?? null,
            bodyLength: bodyText.length,
            resultContexts: contexts,
          };
        });
        fixture.action = `filled expression, selected 2 significant figures and invoked the actual submit control click handler (${formState.method.toUpperCase()} form)`;
        fixture.formState = formState;
        fixture.navigationState = navigationState;
        fixture.resultState = resultState;
      } else if (target.name === 'Pearson') {
        const consentBlockerVisible = await page.evaluate(() => {
          const blockers = [...document.querySelectorAll(
            '#onetrust-consent-sdk .onetrust-pc-dark-filter, #onetrust-consent-sdk .ot-sdk-container'
          )];
          return blockers.some(element => {
            const style = getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
          });
        });
        if (consentBlockerVisible) {
          fixture.outcome = 'consent-required';
          throw new Error('Visible OneTrust overlay blocks the calculator; no cookie choice was made.');
        }
        const example = page.getByRole('button', { name: /4[.]56.*1[.]4.*multiplication rule/i });
        await example.click();
        await page.waitForTimeout(300);
        await page.getByRole('button', { name: /^Calculate$/i }).click();
        await page.waitForTimeout(1000);
        fixture.action = 'selected the built-in 4.56 × 1.4 multiplication example and submitted';
      }

      const observed = await page.evaluate(() => {
        const visible = element => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
        };
        const elements = [...document.querySelectorAll('[id], [class], [role], output, [aria-live]')]
          .filter(visible)
          .map(element => ({
            selectorHint: element.id ? '#' + element.id : element.tagName.toLowerCase() + (typeof element.className === 'string' && element.className.trim() ? '.' + element.className.trim().split(/\\s+/).join('.') : ''),
            role: element.getAttribute('role'),
            ariaLive: element.getAttribute('aria-live'),
            text: (element.innerText || element.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 180),
          }))
          .filter(item => item.text && item.text.length <= 180 && /(result|answer|significant|6\\.4|round|precision)/i.test(item.selectorHint + ' ' + item.text))
          .slice(0, 60);
        return {
          bodyText: (document.body?.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 12000),
          outputCandidates: elements,
        };
      });
      fixture.bodyExcerpt = observed.bodyText.slice(0, 3500);
      fixture.outputCandidates = observed.outputCandidates;
      fixture.expectedValueContexts = [...observed.bodyText.matchAll(/.{0,110}6[.]4.{0,140}/g)]
        .slice(0, 12)
        .map(match => match[0]);
      const exactResultCandidate = observed.outputCandidates.some(candidate =>
        candidate.text.includes('6.4') &&
        /(result|answer|output|decimal notation|significant)/i.test(candidate.selectorHint + ' ' + candidate.text)
      );
      const labelledResultContext = fixture.expectedValueContexts.some(context =>
        /(result|answer|decimal notation|reported)/i.test(context)
      );
      fixture.outcome = (exactResultCandidate || labelledResultContext)
        ? 'expected-value-visible-in-result-context'
        : 'submitted-no-exact-output-match';
    } catch (error) {
      fixture.error = error?.message || String(error);
    }

    record.interactions = [fixture];
    console.log(JSON.stringify({
      competitorInteraction: record.name,
      fixture: fixture.name,
      outcome: fixture.outcome,
      action: fixture.action,
      outputCandidates: fixture.outputCandidates.slice(0, 20),
      bodyExcerpt: fixture.bodyExcerpt.slice(-1800),
      error: fixture.error,
    }));

    evidence.push(record);
    console.log(JSON.stringify({
      competitor: record.name,
      outcome: record.outcome,
      status: record.navigationStatus,
      title: record.title,
      headings: record.headings.slice(0, 12),
      controls: record.controls.slice(0, 25),
      error: record.error,
    }));
    await page.close();
  }
} finally {
  await browser.close();
}

await mkdir('competitor-evidence', { recursive: true });
await writeFile('competitor-evidence/live-top3-dom.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  note: 'DOM/control discovery only. This is not yet a same-input calculation parity pass.',
  evidence,
}, null, 2));

const loaded = evidence.filter(item => item.outcome === 'loaded').length;
console.log(`Competitor DOM discovery: ${loaded}/${targets.length} pages loaded. The JSON report records exact blockers for pages that did not load.`);
