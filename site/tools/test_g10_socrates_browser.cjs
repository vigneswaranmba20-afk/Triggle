'use strict';
const {viewportHeight} = require('../../tools/mobile-viewports.cjs');

const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const { server, launchOptions } = require('./dashboard_test_support.cjs');
const { readSocrates } = require('./test_g10_socrates.cjs');

const pilot = [
  'c10-1-ex1-1-q1-i', 'c10-1-example-1-1',
  'c10-1-1-6-q6', 'c10-1-example-1-10', 'c10-8-ex8-5-q2'
];
const mobileWidths = [360, 390, 412];
const figureRoutes = new Set([
  'c10-4-ex4-3-q2', 'c10-4-ex4-3-q4', 'c10-4-ex4-3-q8',
  'c10-4-ex4-4-q3', 'c10-4-ex4-4-q6', 'c10-4-ex4-4-q10',
  'c10-4-ex4-5-q4', 'c10-4-ex4-5-q8', 'c10-4-ex4-5-q10',
  'c10-4-ex4-5-q14', 'c10-4-ex4-5-q15',
  'c10-4-unit-q1-i', 'c10-4-unit-q1-ii', 'c10-4-unit-q2', 'c10-4-unit-q4',
  'c10-1-example-1-10', 'c10-7-ex7-1-q10', 'c10-7-ex7-3-q4',
  'c10-7-ex7-3-q6', 'c10-8-ex8-4-q6',
  'c10-8-example-8-17', 'c10-8-example-8-22', 'c10-8-example-8-24'
]);

async function check(page, id, data, { width, figure } = {}) {
  const lesson = page.locator('#lessonCard');
  const panel = page.locator('#stepsList');
  const exam = lesson.locator('.vp-toggle [data-mode=exam]');
  const detailed = lesson.locator('.vp-toggle [data-mode=detailed]');
  const expectedTotal = data.stages.reduce((sum, stage) => sum + stage.marks, 0);
  await exam.waitFor();
  const options = lesson.locator('.triggle-mcq-btn');
  if (await options.count()) {
    const index = await page.evaluate(route => window.TRIGGLE_CLASSES[10].items.find(item => item.id === route).correctIndex, id);
    await options.nth(index).click();
    await lesson.locator('.triggle-mcq-feedback.is-correct').waitFor();
  }
  for (const lang of ['en', 'ta']) {
    await page.locator(lang === 'ta' ? '#langTa' : '#langEn').click();
    assert.equal(await page.locator('html').getAttribute('lang'), lang, id);
    const before = await page.locator('#questionText').innerText();
    assert.equal(await exam.innerText(), lang === 'ta' ? 'தேர்வு முறை' : 'Exam Mode');
    assert.equal(await detailed.innerText(), lang === 'ta' ? 'விரிவான முறை' : 'Detailed Mode');
    for (const mode of [exam, detailed]) {
      await mode.click();
      assert.equal(await mode.getAttribute('aria-pressed'), 'true', id);
      assert.equal(await panel.getAttribute('data-total'), String(expectedTotal), id);
      assert.equal(await panel.locator('[data-solution-step]').count(), data.stages.length, id);
      assert.deepEqual(await panel.locator('[data-source-step]').evaluateAll(rows => rows.map(row => Number(row.dataset.sourceStep))),
        data.stages.flatMap(stage => stage.indexes), id);
      assert(await panel.locator('.final-answer-value').isVisible(), id + ' final answer');
      if (mode === exam) {
        assert.deepEqual(await panel.locator('.vp-mark').evaluateAll(badges => badges.map(badge => Number(badge.dataset.marks))),
          data.stages.map(stage => stage.marks), id);
      } else {
        for (const key of ['understand', 'plan', 'verify']) {
          const copy = panel.locator(`[data-solution-stage=${key}] p`);
          const expected = await page.evaluate(text => {
            const paragraph = document.createElement('p');
            const authored = text.replace(/(^|[^\p{L}\d./])([−-]?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)(?![\p{L}\d/])/gu,
              (_, before, numerator, denominator) => `${before}[[${numerator}|${denominator}]]`);
            paragraph.innerHTML = window.TriggleNotation.render(authored);
            return paragraph.innerHTML;
          }, data[key][lang]);
          assert.equal(await copy.innerHTML(), expected, `${id} ${lang} ${key} with inline notation`);
        }
      }
      assert.equal(await page.locator('#questionText').innerText(), before, id + ' prompt changed during mode switch');
      assert.equal(await lesson.locator('.math-fallback,.katex-error').count(), 0, id + ' notation');
      assert.equal(await panel.locator('.step-reason[lang=en]:visible').count(), 0, id + ' English working fallback');
      const dimensions = await page.evaluate(async () => {
        await document.fonts.ready;
        const invalidMath = [...document.querySelectorAll('#stepsList .triggle-tex')].filter(math => {
          const scroll = getComputedStyle(math).overflowY === 'auto' || getComputedStyle(math).overflowY === 'scroll';
          const fits = math.scrollWidth <= math.clientWidth + 1;
          return (scroll && math.scrollHeight > math.clientHeight + 1) || (!fits && math.tabIndex !== 0);
        });
        return { page: document.documentElement.scrollWidth, width: innerWidth, invalidMath: invalidMath.length };
      });
      assert(dimensions.page <= dimensions.width + 1, `${id} page overflow ${width}px ${lang}`);
      assert.equal(dimensions.invalidMath, 0, `${id} formula overflow ${width}px ${lang}`);
      if (figure) {
        await page.locator('#inlineFigureOpen:visible, #figureBtn:visible').first().click();
        await page.locator('#figureDialog').waitFor({ state: 'visible' });
        await page.keyboard.press('Escape');
        await page.locator('#figureDialog').waitFor({ state: 'hidden' });
      }
    }
  }
}

async function main() {
  const { overlays, routes } = readSocrates();
  const values = key => process.argv.find(argument => argument.startsWith(`--${key}=`))?.split('=')[1].split(',');
  const chapters = values('chapters')?.map(Number);
  const exercises = values('exercises');
  const routeIds = values('ids');
  const filtered = chapters || exercises || routeIds;
  const widths = values('widths')?.map(Number) || mobileWidths;
  assert(widths.every(width => mobileWidths.includes(width)), 'Unsupported mobile width');
  const inventory = new Map(routes.map(route => [route.id, route]));
  const matches = id => (!chapters || chapters.includes(inventory.get(id).chapter)) &&
    (!exercises || exercises.includes(inventory.get(id).exercise)) &&
    (!routeIds || routeIds.includes(id));
  const selected = process.argv.includes('--pilot') ? pilot : [...overlays.keys()].filter(matches);
  assert(selected.length, 'No matching SOCRATES records');
  const app = await server();
  const target = process.argv.includes('--webkit') ? webkit : chromium;
  const browser = await target.launch(target === chromium ? launchOptions() : { headless: true });
  const failures = [];
  try {
    for (const width of widths) {
      const context = await browser.newContext({ viewport: { width, height: viewportHeight(width) }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
      try {
        const page = await context.newPage();
        page.on('pageerror', error => failures.push(error.message));
        const ids = width === 390 ? selected : pilot;
        for (const id of ids) {
          try {
            await page.goto(`${app.base}/index.html?class=10&question=${id}`, { waitUntil: 'domcontentloaded' });
            const figure = figureRoutes.has(id) ||
              /^c10-(?:4-ex4-2-|4-ex4-4-q1[1-6]$|6-ex6-[34]-|6-unit-q[5-9])/.test(id);
            await check(page, id, overlays.get(id), { width, figure });
            const route = inventory.get(id);
            if (route.historicalTags.length) {
              const history = page.locator('#lessonCard > .exam-metadata');
              await history.waitFor();
              assert.equal(await history.locator('a').count(), 0, id + ' history tags must be plain text');
            }
          } catch (error) {
            const failure = `${id} at ${width}px: ${error.message}`;
            failures.push(failure);
            console.error(failure);
          }
        }
        if (width === 390 && !filtered) {
          const id = pilot[0];
          await page.goto(`${app.base}/index.html?class=9&chapter=g9-ch1`);
          assert.equal(await page.locator('.g10-socrates-chrome').count(), 0);
          await page.goto(`${app.base}/index.html?class=10&question=${id}`);
          await page.locator('#next').click();
          assert.notEqual(new URL(page.url()).searchParams.get('question'), id);
          await page.goBack();
          await page.locator('.g10-socrates .vp-toggle').waitFor();
          assert.equal(new URL(page.url()).searchParams.get('question'), id);
        }
        console.log(`Checked ${target.name()} ${width}px: ${ids.length} routes in both languages and modes.`);
      } finally {
        await context.close();
      }
    }
    if (widths.includes(390) && !filtered && !process.argv.includes('--online-only')) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      try {
        const page = await context.newPage();
        const id = pilot[0];
        const url = `${app.base}/index.html?class=10&question=${id}`;
        await page.goto(url);
        await page.waitForFunction(() => !!navigator.serviceWorker.controller);
        await context.setOffline(true);
        await page.goto(url);
        await check(page, id, overlays.get(id), { width: 390 });
        console.log(`PASS ${target.name()} Grade 10 SOCRATES offline exercise.`);
      } finally {
        await context.close();
      }
    }
    assert.deepEqual(failures, [], 'Unexpected browser errors');
    console.log(`PASS Grade 10 SOCRATES ${target.name()} at ${widths.join(', ')}px.`);
  } finally {
    await browser.close();
    await app.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
