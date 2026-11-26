import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });

try {
  await page.goto('http://127.0.0.1:4173/case-converter/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => Boolean(window.ZemToolsTextEngine));

  assert.equal(await page.locator('#inputText').isVisible(), true);
  assert.equal(await page.locator('#outputText').isVisible(), true);

  const modes = [
    ['upper', 'HELLO WORLD\nSECOND LINE'],
    ['lower', 'hello world\nsecond line'],
    ['title', 'Hello World\nSecond Line'],
    ['sentence', 'Hello world\nSecond line'],
    ['camel', 'helloWorld\nsecondLine'],
    ['pascal', 'HelloWorld\nSecondLine'],
    ['snake', 'hello_world\nsecond_line'],
    ['kebab', 'hello-world\nsecond-line'],
    ['constant', 'HELLO_WORLD\nSECOND_LINE']
  ];
  await page.locator('#inputText').fill('hello WORLD\nSecond line');
  for (const [mode, expected] of modes) {
    await page.locator('.case-btn[data-case="' + mode + '"]').click();
    assert.equal(await page.locator('#outputText').inputValue(), expected, mode + ' conversion');
  }

  await page.locator('#inputText').fill('first line\n\nsecond-line / third_word');
  await page.locator('.case-btn[data-case="title"]').click();
  assert.equal(await page.locator('#outputText').inputValue(), 'First Line\n\nSecond-Line / Third_Word');
  await page.locator('.case-btn[data-case="snake"]').click();
  assert.equal(await page.locator('#outputText').inputValue(), 'first_line\n\nsecond_line_third_word');

  await page.locator('#sampleBtn').click();
  assert.equal(await page.locator('#inputText').inputValue(), 'user profile name\nUTILITY PLATFORM\nhello world from pdf');
  assert.equal(await page.locator('#outputText').inputValue(), 'userProfileName\nutilityPlatform\nhelloWorldFromPdf');

  await page.locator('#inputText').fill('first draft');
  assert.equal(await page.locator('#outputText').inputValue(), 'firstDraft');
  await page.locator('#useBtn').click();
  assert.equal(await page.locator('#inputText').inputValue(), 'firstDraft');
  assert.equal(await page.locator('#outputText').inputValue(), 'firstDraft');

  await page.locator('#clearBtn').click();
  assert.equal(await page.locator('#inputText').inputValue(), '');
  assert.equal(await page.locator('#outputText').inputValue(), '');
  assert.equal(await page.locator('#copyBtn').isDisabled(), true);
  assert.equal(await page.locator('#useBtn').isDisabled(), true);

  await page.setViewportSize({ width: 390, height: 844 });
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    input: document.querySelector('#inputText').getBoundingClientRect().width,
    output: document.querySelector('#outputText').getBoundingClientRect().width
  }));
  assert.ok(dimensions.document <= dimensions.viewport + 1, 'mobile layout should not overflow horizontally');
  assert.ok(dimensions.input <= dimensions.viewport + 1, 'input should fit mobile viewport');
  assert.ok(dimensions.output <= dimensions.viewport + 1, 'output should fit mobile viewport');

  console.log('Case Converter engine integration browser checks passed');
} finally {
  await browser.close();
}
