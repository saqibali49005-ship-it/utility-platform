import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const targets = [
  { id: 'omni', name: 'Omni Calculator', url: 'https://www.omnicalculator.com/math/sig-fig' },
  { id: 'sigfigcalculator', name: 'SigFigCalculator.com', url: 'https://www.sigfigscalculator.com/' },
  { id: 'pearson', name: 'Pearson', url: 'https://www.pearson.com/channels/calculators/significant-figures-calculator' },
];

const requestedTarget = (process.env.COMPETITOR_TARGET || '').trim().toLowerCase();
const selectedTargets = requestedTarget
  ? targets.filter(target => target.id === requestedTarget || target.name.toLowerCase() === requestedTarget)
  : targets;
if (requestedTarget && selectedTargets.length !== 1) {
  throw new Error(`Unknown COMPETITOR_TARGET "${requestedTarget}". Use one of: ${targets.map(target => target.id).join(', ')}.`);
}

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const evidence = [];

try {
  for (const target of selectedTargets) {
    const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
    page.setDefaultTimeout(10000);
    page.setDefaultNavigationTimeout(25000);
    const consoleErrors = [];
    const networkEvents = [];
    const networkEventTasks = [];
    page.on('pageerror', error => consoleErrors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('request', request => {
      if (request.url().includes('sigfigscalculator.com')) {
        networkEvents.push({
          kind: 'request',
          method: request.method(),
          url: request.url(),
          postData: (request.postData() || '').slice(0, 1800),
        });
      }
    });
    page.on('response', response => {
      const request = response.request();
      const resourceType = request.resourceType();
      const capturedResponseCount = networkEvents.filter(event => event.kind === 'response').length;
      // Only inspect a bounded number of calculation requests. Static assets and
      // long-lived responses must never hold the whole competitor scan open.
      if (
        response.url().includes('sigfigscalculator.com') &&
        ['xhr', 'fetch'].includes(resourceType) &&
        capturedResponseCount < 12
      ) {
        networkEventTasks.push((async () => {
          let body = '';
          try {
            body = await Promise.race([
              response.text().then(value => value.slice(0, 3500)),
              new Promise(resolve => setTimeout(() => resolve('[response body capture timed out]'), 1200)),
            ]);
          } catch {}
          networkEvents.push({
            kind: 'response',
            resourceType,
            status: response.status(),
            url: response.url(),
            body,
          });
        })());
      }
    });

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
      networkEvents,
      outcome: 'inconclusive',
      error: null,
    };

    try {
      const response = await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 25000 });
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
      additionalFixtures: [],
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

        const pageDiagnostics = await page.evaluate(() => {
          const isVisible = element => {
            const style = getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return style.display !== 'none' && style.visibility !== 'hidden' &&
              rect.width > 0 && rect.height > 0;
          };
          const labelOf = element => (
            element.innerText || element.value || element.getAttribute('aria-label') || ''
          ).replace(/\s+/g, ' ').trim();
          const solveCandidates = [...document.querySelectorAll(
            'button, input, [role="button"], a, [onclick], .hg-button-enter, [data-skbtn="{enter}"]'
          )].filter(isVisible).map(element => ({
            tag: element.tagName.toLowerCase(),
            id: element.id || null,
            type: element.getAttribute('type'),
            text: labelOf(element).slice(0, 140),
            className: typeof element.className === 'string' ? element.className : null,
            onclickAttribute: element.getAttribute('onclick'),
            onclickFunction: typeof element.onclick === 'function' ? element.onclick.toString().slice(0, 1200) : null,
            html: element.outerHTML.slice(0, 1600),
          })).filter(item =>
            /solve|calculate|submit/i.test(
              [item.id, item.text, item.className, item.onclickAttribute].filter(Boolean).join(' ')
            )
          ).slice(0, 30);
          const ajaxPost = window.ajax_post;
          const form = document.querySelector('#sigFigsForm') || document.querySelector('#eq')?.form;
          return {
            ajaxPostType: typeof ajaxPost,
            ajaxPostSource: typeof ajaxPost === 'function' ? ajaxPost.toString().slice(0, 7000) : null,
            jqueryType: typeof window.jQuery,
            dollarType: typeof window.$,
            jqueryAjaxType: typeof window.jQuery?.ajax,
            formHtml: form?.outerHTML.slice(0, 5000) ?? null,
            formOnsubmit: form?.getAttribute('onsubmit') ?? null,
            formAction: form?.action ?? null,
            formMethod: form?.method ?? null,
            expressionInput: document.querySelector('#eq')?.outerHTML ?? null,
            radioTwo: {
              checked: document.querySelector('#radio-two')?.checked ?? null,
              html: document.querySelector('#radio-two')?.outerHTML ?? null,
            },
            solveCandidates,
          };
        });

        const analyticsShim = await page.evaluate(() => {
          const gaWasDefined = typeof window.ga === 'function';
          if (!gaWasDefined) window.ga = function () {};
          return { gaWasDefined, shimInstalled: !gaWasDefined };
        });
        const solveKey = page.locator('.hg-button-enter:visible, [data-skbtn="{enter}"]:visible').first();
        const solveCount = await solveKey.count();
        let solveAction = 'custom-keyboard-Solve-control-not-found';
        let solveError = null;
        if (solveCount > 0) {
          try {
            await solveKey.click({ timeout: 5000 });
            solveAction = 'clicked visible custom-keyboard Enter/Solve control';
          } catch (error) {
            solveError = error?.message || String(error);
          }
        }
        await page.waitForTimeout(3000);
        await Promise.all(networkEventTasks);

        const resultState = await page.evaluate(() => {
          const result = document.querySelector('#resultDiv');
          const bodyText = (document.body?.innerText || '').replace(/\s+/g, ' ').trim();
          return {
            url: location.href,
            title: document.title,
            inputValue: document.querySelector('#eq')?.value ?? null,
            twoFiguresChecked: document.querySelector('#radio-two')?.checked ?? null,
            resultDivText: (result?.innerText || result?.textContent || '').trim().slice(0, 3500),
            resultDivHtml: result?.innerHTML?.slice(0, 3500) ?? null,
            bodyLength: bodyText.length,
            resultContexts: [...bodyText.matchAll(/.{0,100}(?:result|answer|6[.]4|6[.]384|solve).{0,160}/gi)]
              .slice(0, 30).map(match => match[0]),
          };
        });
        await Promise.all(networkEventTasks);
        fixture.action = solveAction;
        fixture.actionError = solveError;
        fixture.analyticsShim = analyticsShim;
        fixture.ajaxPostDiagnostics = pageDiagnostics;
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
          fixture.additionalFixtures.push(
            { name: 'count-0.004500', outcome: 'consent-required', note: 'OneTrust overlay visible; no choice made' },
            { name: 'round-3.14159-to-3-sf', outcome: 'consent-required', note: 'OneTrust overlay visible; no choice made' },
            { name: 'addition-18.0-plus-1.013', outcome: 'consent-required', note: 'OneTrust overlay visible; no choice made' }
          );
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
      if (fixture.outcome !== 'consent-required') {
        fixture.outcome = (exactResultCandidate || labelledResultContext)
          ? 'expected-value-visible-in-result-context'
          : 'submitted-no-exact-output-match';
      }

      // Additional shared fixtures: baseline Count/Round/Add/Mixed plus standalone arithmetic, notation and rounding boundaries.
      if (target.name === 'Omni Calculator') {
        const precisionInput = page.locator('[id="blockGroups.0.matrices.1.columns.0.0-input"]');
        const runOmniFixture = async (name, input, precision, expected, matcher) => {
          const item = { name, input, precision, expected, outcome: 'inconclusive' };
          try {
            const expression = page.locator('[id="blockGroups.0.matrices.0.columns.0.0-input"]');
            await expression.fill(input);
            await precisionInput.fill(precision);
            await expression.press('Enter').catch(() => {});
            await page.waitForTimeout(1400);
            item.inputEcho = await expression.inputValue();
            const resultRegion = page.locator('[id="blockGroups.0-content"]');
            item.resultRegionSelector = '[id="blockGroups.0-content"]';
            item.resultText = await resultRegion.count()
              ? (await resultRegion.innerText()).slice(0, 3000)
              : (await page.locator('body').innerText()).slice(0, 3000);
            item.expectedContexts = [...item.resultText.matchAll(matcher)].slice(0, 8).map(m => m[0]);
            const traceToggle = page.locator('button,[role="button"]').filter({ hasText: /Step-by-step output/i }).first();
            if (await traceToggle.count()) {
              const expanded = await traceToggle.getAttribute('aria-expanded');
              if (expanded !== 'true') await traceToggle.click().catch(() => {});
              await page.waitForTimeout(250);
            }
            const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ').trim();
            const traceIndex = body.indexOf('Step-by-step output');
            item.stepTraceExcerpt = traceIndex >= 0 ? body.slice(traceIndex, traceIndex + 1800) : null;
            item.resultMetadata = {
              significantFigures: /Number of significant figures:\s*([^\n]+)/i.exec(item.resultText)?.[1] || null,
              decimals: /Number of decimals:\s*([^\n]+)/i.exec(item.resultText)?.[1] || null,
              scientificNotation: /Scientific notation:\s*([^\n]+)/i.exec(item.resultText)?.[1] || null,
              eNotation: /E notation:\s*([^\n]+)/i.exec(item.resultText)?.[1] || null
            };
            item.outcome = item.expectedContexts.length
              ? 'expected-value-visible-in-result-region'
              : 'no-exact-result-match';
          } catch (error) {
            item.error = error?.message || String(error);
          }
          fixture.additionalFixtures.push(item);
        };
        await runOmniFixture(
          'count-0.004500', '0.004500', '',
          '4', /(?:number of significant figures|significant figures)[^\n]{0,40}4|4 significant figures/gi
        );
        await runOmniFixture(
          'round-3.14159-to-3-sf', '3.14159', '3',
          '3.14', /3[.]14/gi
        );
        await runOmniFixture(
          'addition-18.0-plus-1.013', '18.0+1.013', '',
          '19.0', /19[.]0/gi
        );
        await runOmniFixture(
          'mixed-expression-3.14-div-7.58-minus-3.15', '3.14/7.58-3.15', '',
          '-2.74', /-2[.]74/gi
        );
        await runOmniFixture(
          'standalone-subtraction-12.11-minus-0.3', '12.11-0.3', '',
          '11.8', /(?:Decimal notation:\s*11[.]8|11[.]8\s+Number of significant figures)/gi
        );
        await runOmniFixture(
          'standalone-division-1.00-div-3.0', '1.00/3.0', '',
          '0.33', /(?:Decimal notation:\s*0[.]33|0[.]33\s+Number of significant figures)/gi
        );
        await runOmniFixture(
          'count-ambiguous-1200-observe-policy', '1200', '',
          'observed competitor count or ambiguity policy', /Number of significant figures:\s*\d+|ambiguous|review required/gi
        );
        await runOmniFixture(
          'count-explicit-1.200e3', '1.200e3', '',
          '4 significant figures', /Number of significant figures:\s*4/gi
        );
        await runOmniFixture(
          'round-carry-9.996-to-3-sf', '9.996', '3',
          '10.0', /(?:Decimal notation:\s*10[.]0|10[.]0\s+Number of significant figures)/gi
        );
        await runOmniFixture(
          'round-negative-half-up-minus-1.25-to-2-sf', '-1.25', '2',
          '-1.3', /(?:Decimal notation:\s*-1[.]3|-1[.]3\s+Number of significant figures)/gi
        );
        // SF-FUNC-01: observe advanced expression support on the live calculator.
        // These are evidence fixtures, not requirements imposed on a competitor.
        await runOmniFixture(
          'expression-parentheses-precedence', '(12.13+1.72)*3.4', '',
          '47', /(?:Decimal notation:\s*47(?:\s|$)|47\s+Number of significant figures)/gi
        );
        await runOmniFixture(
          'expression-power-2.00^3', '2.00^3', '',
          '8.00', /(?:Decimal notation:\s*8[.]00|8[.]00\s+Number of significant figures)/gi
        );
        await runOmniFixture(
          'expression-common-log-log-2.00', 'log(2.00)', '',
          '0.301', /0[.]301/gi
        );
        await runOmniFixture(
          'expression-natural-log-ln-5.00', 'ln(5.00)', '',
          '1.609', /1[.]609/gi
        );
        await runOmniFixture(
          'expression-natural-exp-exp-1.20', 'exp(1.20)', '',
          '3.3', /(?:Decimal notation:\s*3[.]3|3[.]3\s+Number of significant figures)/gi
        );
        await runOmniFixture(
          'expression-common-antilog-2.00', 'antilog(2.00)', '',
          '1.0e+2', /(?:1[.]0\s*[×x]\s*10|1[.]0e\+?2|1[.]0E\+?2)/gi
        );
        await runOmniFixture(
          'expression-division-by-zero-error', '1/0', '',
          'safe division-by-zero handling', /(division by zero|cannot divide|undefined|infinity|invalid|error)/gi
        );
      } else if (target.name === 'SigFigCalculator.com') {
        const runSigFigFixture = async (name, input, selectedRadio, expected, matcher, expectedPrecision = {}) => {
          const item = { name, input, selectedRadio, expected, expectedPrecision, outcome: 'inconclusive' };
          try {
            await page.locator('#eq').fill(input);
            await page.locator('input[name="sigFigures"]').evaluateAll((radios, selected) => {
              for (const radio of radios) {
                radio.checked = radio.id === selected;
                radio.dispatchEvent(new Event('input', { bubbles: true }));
                radio.dispatchEvent(new Event('change', { bubbles: true }));
              }
            }, selectedRadio);
            item.selectedRadioState = await page.locator('input[name="sigFigures"]:checked').getAttribute('id').catch(() => null);
            await page.locator('#sf').fill('');
            await page.locator('.hg-button-enter:visible').click({ timeout: 5000 });
            await page.waitForTimeout(1800);
            item.inputEcho = await page.locator('#eq').inputValue();
            const resultText = await page.locator('#resultDiv').innerText();
            item.resultText = resultText.slice(0, 3200);
            item.expectedContexts = [...resultText.matchAll(matcher)].slice(0, 8).map(m => m[0]);
            item.resultMetadata = {
              answer: /Answer:\s*([^\n]+)/i.exec(resultText)?.[1]?.trim() || null,
              significantFigures: /Significant Figures:\s*([^\n]+)/i.exec(resultText)?.[1]?.trim() || null,
              decimals: /Decimals:\s*([^\n]+)/i.exec(resultText)?.[1]?.trim() || null,
              scientificNotation: /Scientific Notation:\s*([^\n]+)/i.exec(resultText)?.[1]?.trim() || null
            };
            const sciMantissa = item.resultMetadata.scientificNotation
              ? item.resultMetadata.scientificNotation.split(/[eE]/)[0]
              : '';
            item.resultMetadata.scientificNotationSignificantFigures = sciMantissa
              ? sciMantissa.replace(/[^0-9]/g, '').length
              : null;
            item.ambiguityWarningVisible = /ambiguous|review required|precision is unclear/i.test(resultText);
            item.traceLines = resultText.split(/\r?\n/).map(line => line.trim()).filter(Boolean).slice(0, 16);
            const reportedSigFigures = Number.parseInt(item.resultMetadata.significantFigures || '', 10);
            const reportedDecimals = Number.parseInt(item.resultMetadata.decimals || '', 10);
            const comparisons = [];
            if (Number.isInteger(expectedPrecision.significantFigures)) {
              comparisons.push({
                field: 'significantFigures',
                expected: expectedPrecision.significantFigures,
                actual: reportedSigFigures,
                matches: reportedSigFigures === expectedPrecision.significantFigures
              });
            }
            if (Number.isInteger(expectedPrecision.decimals)) {
              comparisons.push({
                field: 'decimals',
                expected: expectedPrecision.decimals,
                actual: reportedDecimals,
                matches: reportedDecimals === expectedPrecision.decimals
              });
            }
            if (Number.isInteger(expectedPrecision.scientificNotationSignificantFigures)) {
              comparisons.push({
                field: 'scientificNotationSignificantFigures',
                expected: expectedPrecision.scientificNotationSignificantFigures,
                actual: item.resultMetadata.scientificNotationSignificantFigures,
                matches: item.resultMetadata.scientificNotationSignificantFigures === expectedPrecision.scientificNotationSignificantFigures
              });
            }
            item.precisionComparisons = comparisons;
            item.precisionMatches = comparisons.length ? comparisons.every(check => check.matches) : null;
            item.outcome = item.expectedContexts.length
              ? item.precisionMatches === false
                ? 'reported-result-visible-with-precision-mismatch'
                : 'expected-value-and-precision-visible'
              : 'no-exact-result-match';
          } catch (error) {
            item.error = error?.message || String(error);
          }
          fixture.additionalFixtures.push(item);
        };
        await runSigFigFixture(
          'count-0.004500', '0.004500', null,
          '4', /(?:significant figures\s*:\s*4|4 significant figures|number of significant figures[^\n]{0,40}4)/gi,
          { significantFigures: 4, decimals: 6, scientificNotationSignificantFigures: 4 }
        );
        await runSigFigFixture(
          'round-3.14159-to-3-sf', '3.14159', 'radio-three',
          '3.14', /(?:answer|rounded|3[.]14)[^\n]{0,100}/gi,
          { significantFigures: 3, decimals: 2, scientificNotationSignificantFigures: 3 }
        );
        await runSigFigFixture(
          'addition-18.0-plus-1.013', '18.0+1.013', null,
          '19.0', /(?:Answer:\\s*19[.]0|19[.]0)/gi,
          { significantFigures: 3, decimals: 1, scientificNotationSignificantFigures: 3 }
        );
        await runSigFigFixture(
          'mixed-expression-3.14-div-7.58-minus-3.15', '3.14/7.58-3.15', null,
          '-2.74', /(?:Answer:\\s*-2[.]74|-2[.]74)/gi,
          { significantFigures: 3, decimals: 2, scientificNotationSignificantFigures: 3 }
        );
        await runSigFigFixture(
          'standalone-subtraction-12.11-minus-0.3', '12.11-0.3', null,
          '11.8', /(?:Answer:\\s*11[.]8|11[.]8)/gi,
          { significantFigures: 3, decimals: 1, scientificNotationSignificantFigures: 3 }
        );
        await runSigFigFixture(
          'standalone-division-1.00-div-3.0', '1.00/3.0', null,
          '0.33', /(?:Answer:\\s*0[.]33|0[.]33)/gi,
          { significantFigures: 2, decimals: 2, scientificNotationSignificantFigures: 2 }
        );
        await runSigFigFixture(
          'count-ambiguous-1200-observe-policy', '1200', null,
          'observed competitor count or ambiguity policy', /(?:Answer:\\s*1200|Significant Figures:\s*2|ambiguous|review required)/gi,
          { significantFigures: 2, decimals: 0, scientificNotationSignificantFigures: 2 }
        );
        await runSigFigFixture(
          'count-explicit-1.200e3', '1.200e3', null,
          '4 significant figures', /Significant Figures:\s*4/gi,
          { significantFigures: 4, decimals: 0, scientificNotationSignificantFigures: 4 }
        );
        await runSigFigFixture(
          'round-carry-9.996-to-3-sf', '9.996', 'radio-three',
          '10.0', /(?:Answer:\\s*10[.]0|10[.]0)/gi,
          { significantFigures: 3, decimals: 1, scientificNotationSignificantFigures: 3 }
        );
        await runSigFigFixture(
          'round-negative-half-up-minus-1.25-to-2-sf', '-1.25', 'radio-two',
          '-1.3', /(?:Answer:\\s*-1[.]3|-1[.]3)/gi,
          { significantFigures: 2, decimals: 1, scientificNotationSignificantFigures: 2 }
        );
        // SF-FUNC-01: same advanced expression fixtures as the Omni branch.
        // Unsupported competitor syntax is recorded as an observation, not a CI failure.
        await runSigFigFixture(
          'expression-parentheses-precedence', '(12.13+1.72)*3.4', null,
          '47', /(?:Answer:\s*47(?:\s|$)|47\s+Significant Figures)/gi,
          { significantFigures: 2, decimals: 0, scientificNotationSignificantFigures: 2 }
        );
        await runSigFigFixture(
          'expression-power-2.00^3', '2.00^3', null,
          '8.00', /(?:Answer:\s*8[.]00|8[.]00)/gi,
          { significantFigures: 3, decimals: 2, scientificNotationSignificantFigures: 3 }
        );
        await runSigFigFixture(
          'expression-common-log-log-2.00', 'log(2.00)', null,
          '0.301', /(?:Answer:\s*0[.]301|0[.]301)/gi,
          { significantFigures: 3, decimals: 3, scientificNotationSignificantFigures: 3 }
        );
// SigFigCalculator's stated log rule: input s.f. become output decimal places; ln(5.00) -> 1.609 (4 s.f., 3 decimals).
        await runSigFigFixture(
          'expression-natural-log-ln-5.00', 'ln(5.00)', null,
          '1.609', /(?:Answer:\s*1[.]609|1[.]609)/gi,
          { significantFigures: 4, decimals: 3, scientificNotationSignificantFigures: 4 }
        );
        await runSigFigFixture(
          'expression-natural-exp-exp-1.20', 'exp(1.20)', null,
          '3.3', /(?:Answer:\s*3[.]3|3[.]3)/gi,
          { significantFigures: 2, decimals: 1, scientificNotationSignificantFigures: 2 }
        );
        await runSigFigFixture(
          'expression-common-antilog-2.00', 'antilog(2.00)', null,
          '1.0e+2', /(?:Answer:\s*1[.]0|1[.]0)/gi,
          { significantFigures: 2, decimals: 1, scientificNotationSignificantFigures: 2 }
        );
        await runSigFigFixture(
          'expression-exact-operand-extension', '18.0+exact(1.013)', null,
          '19.0 if supported', /(?:Answer:\s*19[.]0|19[.]0)/gi
        );
        await runSigFigFixture(
          'expression-log-zero-error', 'log(0)', null,
          'safe positive-domain error handling', /(positive input|undefined|infinity|invalid|error)/gi
        );
        await runSigFigFixture(
          'expression-division-by-zero-error', '1/0', null,
          'safe division-by-zero error handling', /(division by zero|cannot divide|undefined|infinity|invalid|error)/gi
        );

        // Observe competitor result-history controls without changing consent preferences.
        const historyProbe = {
          name: 'result-history-controls-and-visibility',
          outcome: 'inconclusive',
          calculations: ['2.00+1.00', '5.0*2.0'],
          controlCount: 0,
          labelText: null,
          checkedBefore: null,
          checkedAfter: null,
          resultRegionAfterToggle: null,
          visibleHistoryCandidates: []
        };
        try {
          for (const expression of historyProbe.calculations) {
            await page.locator('#eq').fill(expression);
            await page.locator('#sf').fill('');
            await page.locator('.hg-button-enter:visible').click({ timeout: 5000 });
            await page.waitForTimeout(900);
          }
          const historyControl = page.locator('#resultDivMsg input[name="showResults"]');
          historyProbe.controlCount = await historyControl.count();
          if (historyProbe.controlCount) {
            const controlId = await historyControl.getAttribute('id');
            historyProbe.labelText = controlId
              ? await page.locator(`label[for="${controlId}"]`).innerText().catch(() => null)
              : await historyControl.evaluate(el => el.parentElement?.innerText?.trim() || null);
            historyProbe.checkedBefore = await historyControl.isChecked().catch(() => null);
            await historyControl.check({ force: true });
            await page.waitForTimeout(500);
            historyProbe.checkedAfter = await historyControl.isChecked().catch(() => null);
            historyProbe.resultRegionAfterToggle = (await page.locator('#resultDivMsg').innerText().catch(() => '')).slice(0, 1800);
            historyProbe.visibleHistoryCandidates = await page.locator('#resultDivMsg, #resultDiv')
              .locator('ol, ul, table, [id*="history" i], [class*="history" i]')
              .evaluateAll(nodes => nodes.filter(node => {
                const style = getComputedStyle(node);
                const rect = node.getBoundingClientRect();
                return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
              }).map(node => ({
                tag: node.tagName.toLowerCase(),
                id: node.id || null,
                className: typeof node.className === 'string' ? node.className : null,
                text: (node.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 500)
              })));
            historyProbe.historyItems = await page.locator('#resultDivMsg ol').evaluateAll(nodes => nodes.map((node, index) => ({
              index,
              text: (node.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 420),
              interactiveDescendants: [...node.querySelectorAll('button,a,input,[role="button"],[onclick]')].map(control => ({
                tag: control.tagName.toLowerCase(),
                role: control.getAttribute('role'),
                text: (control.innerText || control.getAttribute('aria-label') || '').replace(/\\s+/g, ' ').trim().slice(0, 120),
                href: control.getAttribute('href'),
                onclick: Boolean(control.getAttribute('onclick'))
              })),
              attributes: [...node.attributes].reduce((out, attribute) => { out[attribute.name] = attribute.value; return out; }, {})
            })));
            historyProbe.outcome = 'control-observed-and-toggled';
          } else {
            historyProbe.outcome = 'no-history-control-found-after-successful-calculations';
          }
        } catch (error) {
          historyProbe.error = error?.message || String(error);
        }
        fixture.additionalFixtures.push(historyProbe);
      } else if (target.name === 'Pearson') {
        const oneTrustStillVisible = await page.evaluate(() => {
          const blockers = [...document.querySelectorAll(
            '#onetrust-consent-sdk .onetrust-pc-dark-filter, #onetrust-consent-sdk .ot-sdk-container'
          )];
          return blockers.some(element => {
            const style = getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
          });
        });
        if (oneTrustStillVisible) {
          fixture.additionalFixtures.push(
            { name: 'count-0.004500', outcome: 'consent-required', note: 'OneTrust overlay visible; no input, button or preference was touched' },
            { name: 'round-3.14159-to-3-sf', outcome: 'consent-required', note: 'OneTrust overlay visible; no input, button or preference was touched' },
            { name: 'addition-18.0-plus-1.013', outcome: 'consent-required', note: 'OneTrust overlay visible; no input, button or preference was touched' },
            { name: 'standalone-subtraction-12.11-minus-0.3', outcome: 'consent-required', note: 'OneTrust overlay visible; no input, button or preference was touched' },
            { name: 'standalone-division-1.00-div-3.0', outcome: 'consent-required', note: 'OneTrust overlay visible; no input, button or preference was touched' },
            { name: 'count-ambiguous-1200-observe-policy', outcome: 'consent-required', note: 'OneTrust overlay visible; no input, button or preference was touched' },
            { name: 'count-explicit-1.200e3', outcome: 'consent-required', note: 'OneTrust overlay visible; no input, button or preference was touched' },
            { name: 'round-carry-9.996-to-3-sf', outcome: 'consent-required', note: 'OneTrust overlay visible; no input, button or preference was touched' },
            { name: 'round-negative-half-up-minus-1.25-to-2-sf', outcome: 'consent-required', note: 'OneTrust overlay visible; no input, button or preference was touched' },
            { name: 'pearson-arithmetic-visible-control-discovery', outcome: 'consent-required', note: 'Visible OneTrust overlay; visible arithmetic controls were not inspected' }
          );
        } else {
        const runPearsonQuickExample = async (name, modePattern, examplePattern, expected) => {
          const item = { name, expected, outcome: 'inconclusive' };
          try {
            await page.getByRole('button', { name: modePattern }).click();
            await page.waitForTimeout(300);
            await page.getByRole('button', { name: examplePattern }).click();
            await page.getByRole('button', { name: /^Calculate$/i }).click();
            await page.waitForTimeout(900);
            const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ').trim();
            item.bodyExcerpt = body.slice(-3200);
            item.expectedVisible = body.includes(expected);
            item.outcome = item.expectedVisible
              ? 'expected-value-visible-in-page'
              : 'no-expected-value-visible';
          } catch (error) {
            item.error = error?.message || String(error);
          }
          fixture.additionalFixtures.push(item);
        };
        await runPearsonQuickExample(
          'count-0.004500',
          /count sig figs in a number/i,
          /0[.]004500.*leading.*trailing zeros/i,
          '4 significant figures'
        );
        await runPearsonQuickExample(
          'round-3.14159-to-3-sf',
          /round.*to N sig figs/i,
          /round pi to 3 sig figs/i,
          '3.14'
        );
        await runPearsonQuickExample(
          'addition-18.0-plus-1.013',
          /arithmetic with sig figs/i,
          /18[.]0.*1[.]013.*addition rule/i,
          '19.0'
        );
        await page.getByRole('button', { name: /arithmetic with sig figs/i }).click();
        await page.waitForTimeout(350);
        const arithmeticControls = await page.evaluate(() => {
          const visible = element => {
            const style = getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
          };
          return [...document.querySelectorAll('main input, main select, main textarea, main button')]
            .filter(visible)
            .map(element => ({
              tag: element.tagName.toLowerCase(),
              type: element.getAttribute('type'),
              id: element.id || null,
              name: element.getAttribute('name'),
              label: element.labels ? [...element.labels].map(label => label.innerText.trim()).filter(Boolean).join(' | ') : null,
              value: element.value ?? null,
              text: (element.innerText || element.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 100),
              options: element.tagName === 'SELECT' ? [...element.options].map(option => ({ label: option.textContent.trim(), value: option.value })) : undefined
            }));
        });
        fixture.additionalFixtures.push({
          name: 'pearson-arithmetic-visible-control-discovery',
          outcome: 'controls-inspected-without-changing-consent',
          controls: arithmeticControls,
          supportsSubtraction: arithmeticControls.some(control => /subtract|minus|−|-/i.test([control.label, control.text, ...(control.options || []).map(option => option.label)].filter(Boolean).join(' '))),
          supportsDivision: arithmeticControls.some(control => /divide|division|÷|\//i.test([control.label, control.text, ...(control.options || []).map(option => option.label)].filter(Boolean).join(' ')))
        });
        fixture.additionalFixtures.push({
          name: 'mixed-expression-3.14-div-7.58-minus-3.15',
          outcome: 'not-supported-by-reviewed-two-input-single-operation-ui',
          note: 'The reviewed Pearson arithmetic form was only inspected for visible operand/operation controls; no multi-operation expression field was observed in the previous evidence. Re-check only if the current visible controls expose one.'
        });
        }
      }
    } catch (error) {
      fixture.error = error?.message || String(error);
    }

    await Promise.all(networkEventTasks);
    record.interactions = [fixture];
    record.networkEvents = networkEvents;
    console.log(JSON.stringify({
      competitorInteraction: record.name,
      fixture: fixture.name,
      outcome: fixture.outcome,
      action: fixture.action,
      outputCandidates: fixture.outputCandidates.slice(0, 20),
      bodyExcerpt: fixture.bodyExcerpt.slice(-1800),
      additionalFixtures: fixture.additionalFixtures,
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
  selectedTarget: requestedTarget || 'all',
  note: 'Shared Count/Round/Multiply/Addition/Mixed plus standalone subtraction/division, ambiguous-versus-explicit notation, rounding-boundary and advanced expression-function observations (parentheses, powers, logarithms and error handling). This is a partial evidence matrix, not full feature parity.',
  evidence,
}, null, 2));

const loaded = evidence.filter(item => item.outcome === 'loaded').length;
console.log(`Competitor DOM discovery: ${loaded}/${selectedTargets.length} selected page(s) loaded. The JSON report records exact blockers for pages that did not load.`);
