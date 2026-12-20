'use strict';
const {viewportHeight} = require('../../../tools/mobile-viewports.cjs');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {server, launchOptions} = require('../dashboard_test_support.cjs');
const {items} = require('../../data/textbook-fidelity/aegis-2025-source-clarifications.json');

const widths = [360, 390, 412, 768, 1280];

async function run() {
  const live = process.env.AEGIS_READER_URL;
  const app = live ? null : await server();
  const entry = live || app.base + '/index.html';
  const browser = await chromium.launch(launchOptions());
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    await page.addInitScript(() => window.addEventListener('triggle:lessonchange', event => {window.aegisLesson = event.detail;}));
    let checks = 0;
    for (const {id, grade, textbookPrompt} of items) {
      await page.goto(`${entry}?class=${grade}&question=${encodeURIComponent(id)}`);
      await page.waitForFunction(id => window.aegisLesson?.item?.id === id, id);
      for (const lang of ['en','ta']) {
        await page.locator(lang === 'en' ? '#langEn' : '#langTa').click();
        await page.waitForFunction(lang => window.aegisLesson?.lang === lang, lang);
        assert.equal(await page.evaluate(lang => window.aegisLesson.item.q[lang],lang), textbookPrompt[lang]);
        const hint = page.locator('#g9GeometryHint');
        await hint.locator('summary').waitFor();
        assert.equal(await hint.evaluate(node => node.open),false, `${id} ${lang} collapsed hint`);
        await hint.locator('summary').click();
        const hintText = (await hint.locator('p').innerText()).trim();
        assert.ok(hintText);
        if (lang === 'ta') assert.match(hintText,/\p{Script=Tamil}/u);
        await hint.locator('summary').click();
        for (const width of widths) {
          await page.setViewportSize({width,height:viewportHeight(width, 844)});
          await page.evaluate(() => document.fonts.ready);
          const result = await page.evaluate(() => {
            const root = document.querySelector('#lessonCard');
            const math = [...root.querySelectorAll('.triggle-tex')];
            const clipped = math.filter(formula => {
              if (!formula.getClientRects().length || formula.scrollWidth <= formula.clientWidth + 1) return false;
              return !['auto','scroll'].includes(getComputedStyle(formula).overflowX) || formula.tabIndex !== 0;
            });
            return {
              overflow:document.documentElement.scrollWidth-innerWidth, clipped:clipped.map(f=>f.dataset.mathFallback),
              math:math.length, mathErrors:root.querySelectorAll('.katex-error,[data-math-error]').length,
              answer:root.querySelector('.final-answer-value')?.textContent.trim(),
              steps:[...root.querySelectorAll('.worked-step:not(.final-answer-step) .step-reason')].map(el=>el.textContent.trim()),
              scoredChoices:root.querySelectorAll('.triggle-mcq-btn').length,
              difficulty:root.querySelector('#difficultyIndicator')?.textContent.trim()
            };
          });
          const label = `${id} ${lang} ${width}px`;
          assert.ok(result.overflow <= 1, label);
          assert.deepEqual(result.clipped, [], label);
          assert.ok(result.math > 0, label);
          assert.equal(result.mathErrors,0,label);
          assert.ok(result.answer && result.steps.length >= 2 && result.steps.every(Boolean) && result.difficulty,label);
          assert.equal(result.scoredChoices,0,label);
          if (lang === 'ta') assert.ok([result.answer,...result.steps].every(text=>/\p{Script=Tamil}/u.test(text)),label);
          checks++;
        }
      }
    }
    const correctedAnswers = [
      ['c10-3-ex3-13-q4',['distinct real roots','வெவ்வேறு மெய் மூலங்கள்'],['every real','எல்லா மெய் எண்களும்']],
      ['c10-5-ex5-5-q12',['2.625','2.625'],['one decimal place','ஒரு தசம இடத்திற்கு']]
    ];
    await page.setViewportSize({width:360,height:802});
    for (const [id,...expected] of correctedAnswers) {
      await page.goto(`${entry}?class=10&question=${id}`);
      await page.waitForFunction(id => window.aegisLesson?.item?.id === id, id);
      for (const [index,lang] of ['en','ta'].entries()) {
        await page.locator(lang === 'en' ? '#langEn' : '#langTa').click();
        const answer = await page.locator('#answerText').evaluate(node => {
          const text = node.cloneNode(true);
          for (const formula of text.querySelectorAll('[data-math-fallback]')) {
            formula.replaceWith(document.createTextNode(formula.dataset.mathFallback));
          }
          return text.textContent;
        });
        for (const phrase of expected) assert.ok(answer.includes(phrase[index]),`${id} ${lang} answer must contain ${phrase[index]}`);
      }
    }
    await page.goto(`${entry}?class=9&question=c9-exercise-6-5-q5`);
    const hint = page.locator('#g9GeometryHint');
    await hint.locator('summary').click();
    await page.locator('#next').click();
    await page.waitForFunction(() => window.aegisLesson?.item?.id === 'c9-exercise-6-5-q6');
    assert.equal(await hint.evaluate(node=>node.open),false);
    if (await page.locator('#markDone').getAttribute('aria-pressed') !== 'true') {
      await page.locator('#markDone').evaluate(button => button.click());
    }
    await page.reload();
    await page.waitForFunction(() => document.getElementById('markDone')?.getAttribute('aria-pressed') === 'true');
    assert.deepEqual(pageErrors, []);
    console.log(JSON.stringify({origin:live || 'local-source',routes:items.length,widths,checks,correctedAnswers:correctedAnswers.length,unscored:true,hintResetVerified:true,savedProgressVerified:true,pageErrors}));
  } finally {
    await browser.close();
    await app?.close();
  }
}

run().catch(error=>{console.error(error);process.exitCode=1;});
