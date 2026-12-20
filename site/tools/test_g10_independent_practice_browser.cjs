'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { chromium, webkit } = require('playwright');
const { server, launchOptions } = require('./dashboard_test_support.cjs');

const root = path.resolve(__dirname, '..');
const scope = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/g10-independent-practice.js'), 'utf8'), scope);
const pairs = Object.values(scope.window.TriggleG10IndependentPractice);
const inventory = new Map(fs.readFileSync(path.join(root,
  '../docs/curriculum/grade-10/socrates/route-inventory.jsonl'), 'utf8').trim().split('\n')
  .map(line => JSON.parse(line)).map(row => [row.id, row]));
const tamil = /\p{Script=Tamil}/u;
const chapters = [1, 2, 3, 4, 5, 6, 7, 8];

function verifyManifest() {
  assert.equal(pairs.length, 32);
  assert.equal(new Set(pairs.map(pair => pair.target)).size, pairs.length);
  for (const chapter of chapters) assert.equal(pairs.filter(pair => pair.chapter === chapter).length, 4);
  assert.equal(pairs.filter(pair => pair.response === 'mcq').length, 3);
  for (const pair of pairs) {
    const { source, target, chapter, hints, response, review } = pair;
    assert.notEqual(source, target);
    assert.ok(pair.skill && pair.fit && ['mcq', 'self'].includes(response), target);
    assert.ok(hints.length >= 1 && hints.length <= 3 && hints.every(hint => hint.en && tamil.test(hint.ta)), target);
    for (const [id, slot] of [[source, 'source'], [target, 'target']]) {
      const row = inventory.get(id);
      assert.equal(row?.chapter, chapter, id);
      assert.ok(row.tasks?.length && row.tasks.every(task => task.status === 'COMPLETE'), id);
      assert.ok(!row.blockers.includes('textbook-discrepancy'), id);
      const compared = row.sourceReview === 'page-images-compared-see-review';
      const matchedChapter1Prompt = chapter === 1 && review.prompt === 'bilingual-task-matched' &&
        row.sourceReview === 'page-images-checked-literal-tamil-wording-pending';
      assert.ok(compared || matchedChapter1Prompt, id);
      assert.ok(Number.isInteger(review[slot].en) && Number.isInteger(review[slot].ta), id);
    }
  }
}

function route(base, id, lang, source) {
  const url = new URL('index.html', base);
  url.search = new URLSearchParams({ class: id.startsWith('c9-') ? '9' : '10', question: id, lang });
  if (source) url.searchParams.set('practiceFrom', source);
  return url.href;
}

async function open(page, url) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.locator('#questionHead').waitFor();
  await page.waitForFunction(() => document.querySelector('#stepsList')?.children.length > 0);
}

function solution(page) {
  return page.evaluate(() => {
    const list = document.querySelector('#stepsList').cloneNode(true);
    // Practice retains its original final-answer label. Check each label and
    // icon explicitly, then compare every character of the shared working.
    const reader = document.body.classList.contains('zen-reader');
    const ta = document.documentElement.lang === 'ta';
    const icon = list.querySelector('.final-answer-step .step-circle');
    const label = list.querySelector('.final-answer-label');
    const expected = reader ? (ta ? 'விடை' : 'Answer') : (ta ? 'இறுதி விடை' : 'Final answer');
    if (icon.textContent !== (reader ? '✓' : '∴') || label.textContent !== expected)
      throw Error('Unexpected answer presentation');
    icon.remove();
    label.remove();
    const figures = [...list.querySelectorAll('.g10-solution-figure')].map(node => node.dataset.figureRef);
    // Plot labels are laid out on animation frames. Compare the figure identity
    // and caption alongside the working, without snapshotting animation state.
    list.querySelectorAll('.g10-solution-graphic').forEach(node => node.remove());
    return {
      final: document.querySelector('#answerText').textContent,
      steps: list.textContent,
      math: [...list.querySelectorAll('math')].map(node => node.textContent),
      figures,
      marks: [...document.querySelectorAll('.vp-mark,.vp-total')].map(node => node.textContent),
      learned: document.querySelector('#markDone').getAttribute('aria-pressed'),
    };
  });
}

async function checkLayout(page, label) {
  const result = await page.evaluate(() => {
    const panel = document.querySelector('#g10PracticePanel').getBoundingClientRect();
    const prompt = document.querySelector('#questionText').getBoundingClientRect();
    return {
      ordered: prompt.bottom <= panel.top + 1,
      contained: document.documentElement.scrollWidth <= innerWidth + 1,
      fits: [...document.querySelectorAll('#g10PracticePanel :is(h2,p,ol,button,a),#inlineFigure:not([hidden]) :is(img,svg)')]
        .filter(element => element.getClientRects().length).every(element => {
          const box = element.getBoundingClientRect();
          return box.left >= -1 && box.right <= innerWidth + 1 &&
            (element instanceof SVGElement || element.scrollWidth <= element.clientWidth + 1);
        }),
    };
  });
  assert.deepEqual(result, { ordered: true, contained: true, fits: true }, label);
}

async function checkPracticeAction(action, tag) {
  const appearance = await action.evaluate(node => ({
    touchSize: node.getBoundingClientRect().height >= 48,
    icon: Boolean(node.querySelector('[data-ver-icon][aria-hidden=true] svg')),
    label: Boolean(node.lastElementChild.textContent.trim()),
    decoration: getComputedStyle(node).textDecorationLine,
  }));
  assert.deepEqual(appearance, { touchSize: true, icon: true, label: true, decoration: 'none' }, tag);
}

async function checkPair(page, base, pair, lang, enlarged = false) {
  const { source, target, response, hints, givenFigure } = pair;
  const tag = `${target} ${lang}`;
  await open(page, route(base, target, lang));
  // Compare all prompt content, notation, options and semantics, not the
  // responsive grid's transient column count (which depends on available space).
  // Strip only that single layout property on MCQ containers; all other styles,
  // attributes and content are still compared as before.
  const readPrompt = async () => {
    const html = await page.locator('#questionText').evaluate(node => {
      const copy = node.cloneNode(true);
      for (const grid of copy.querySelectorAll('.triggle-mcq-choices')) {
        grid.style.removeProperty('grid-template-columns');
        if (!grid.getAttribute('style')?.trim()) grid.removeAttribute('style');
      }
      return copy.innerHTML;
    });
    return html.replace(/ tabindex="0" role="group" aria-label="[^"]*"/g, '');
  };
  const canonicalPrompt = await readPrompt();
  const canonicalSolution = await solution(page);
  assert.ok(canonicalSolution.final.trim() && canonicalSolution.math.length, tag);
  if (lang === 'ta') assert.match(await page.locator('#questionText').textContent(), tamil, tag);
  assert.equal(await page.locator('#g10PracticePanel').isVisible(), false, tag);
  await open(page, route(base, source, lang));
  const sourceSolution = await solution(page);
  const entry = page.locator('#g10PracticeOpen');
  await entry.waitFor();
  await checkPracticeAction(entry, `${tag} launch control`);
  assert.equal(await entry.evaluate(node => {
    const steps = document.querySelector('#stepsRegion').getBoundingClientRect();
    return steps.bottom <= node.getBoundingClientRect().top;
  }), true, `${tag} entry below source solution`);
  const href = new URL(await entry.getAttribute('href'));
  assert.equal(href.searchParams.get('question'), target);
  await entry.click();
  assert.equal(new URL(page.url()).searchParams.get('practiceFrom'), source);
  assert.equal(await readPrompt(), canonicalPrompt, `${tag} canonical prompt`);
  if (target === 'c10-8-ex8-2-q8') {
    const table = page.locator('#questionText table');
    await table.waitFor();
    const measures = await table.locator('tbody tr').evaluateAll(rows =>
      rows.map(row => [...row.cells].slice(1).map(cell =>
        (cell.querySelector('annotation') || cell).textContent.trim())));
    assert.deepEqual(measures, [['56', '12'], ['65', '14'], ['60', '10']], tag);
  }
  assert.equal(await page.locator('#stepsRegion').isVisible(), false, `${tag} solution hidden`);
  assert.equal(await page.locator('#answerBox').isVisible(), false, `${tag} answer hidden`);
  assert.equal(await page.locator('#g10PracticeHints li').count(), 0);
  assert.equal(await page.locator('#inlineFigure').isVisible(), Boolean(givenFigure), tag);
  if (givenFigure) {
    const graphic = page.locator('#inlineFigureVisual svg[role=img]');
    await graphic.waitFor();
    const description = await graphic.getAttribute('aria-label');
    assert.match(description, /FED/);
    if (lang === 'ta') assert.match(description, tamil, tag);
  }
  if (enlarged) await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const hint = page.locator('#g10PracticeHint');
  await checkPracticeAction(hint, `${tag} hint control`);
  await checkPracticeAction(page.locator('#g10PracticeReturn'), `${tag} return control`);
  await page.locator('#quickSolutionAction').focus();
  for (let remaining = 4; remaining > 0; remaining--) {
    await page.keyboard.press('Tab');
    if (await hint.evaluate(node => node === document.activeElement)) break;
  }
  const focus = await hint.evaluate(node => ({
    active: document.activeElement?.id,
    visible: node.matches(':focus-visible'),
    outline: getComputedStyle(node).outlineStyle,
  }));
  assert.equal(focus.active, 'g10PracticeHint', `${tag} hint reachable by Tab`);
  assert.ok(focus.visible && focus.outline !== 'none', `${tag} visible focus outline ${JSON.stringify(focus)}`);
  for (const [idx, clue] of hints.entries()) {
    await hint.press('Enter');
    assert.equal(await page.locator('#g10PracticeHints li').count(), idx + 1, tag);
    assert.equal(await page.locator('#g10PracticeHints li').last().textContent(), clue[lang], tag);
  }
  assert.equal(await hint.getAttribute('aria-disabled'), 'true');
  await checkLayout(page, tag);
  if (givenFigure) {
    await page.locator('#inlineFigureOpen').click();
    assert.equal(await page.locator('#diagramCompare').isVisible(), false, `${tag} modal keeps answer unrevealed`);
    assert.equal(await page.locator('#diagramCompareAnswer').textContent(), '', tag);
    await page.locator('#figureDialog').evaluate(dialog => {
      dialog.addEventListener('close', () => { dialog.dataset.practiceTestClosed = 'true'; }, { once: true });
    });
    await page.locator('#closeDiagram').click();
    await page.waitForFunction(() => document.getElementById('figureDialog').dataset.practiceTestClosed === 'true' &&
      document.activeElement?.id === 'inlineFigureOpen');
  }
  const options = page.locator('.triggle-mcq-btn');
  if (response === 'mcq') {
    const key = await page.evaluate(id => window.TRIGGLE_CLASSES[10].items.find(item => item.id === id).correctIndex, target);
    assert.equal(await options.count(), 4, tag);
    assert.equal(await page.locator('#questionText [aria-pressed=true]').count(), 0);
    assert.equal(await page.locator('.triggle-mcq-feedback').textContent(), '');
    const wrong = options.nth((key + 1) % 4);
    await wrong.click();
    await wrong.click();
    assert.equal(await page.locator('.triggle-mcq-feedback.is-wrong').count(), 1);
    await options.nth(key).click();
    assert.equal(await page.locator('.triggle-mcq-feedback.is-correct').count(), 1);
    assert.match(await page.locator('.triggle-mcq-feedback').textContent(), lang === 'ta' ? /இறுதி விடை சரி/ : /Correct final answer/);
  } else {
    assert.equal(await options.count(), 0, tag);
    assert.equal(await page.locator('#g10PracticeStatus').textContent(), '');
  }
  const compare = page.locator('#quickSolutionAction');
  await compare.click();
  assert.equal(await compare.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('#stepsRegion').isVisible(), true);
  assert.deepEqual(await solution(page), canonicalSolution, `${tag} standard working, answer, marks and completion`);
  if (response === 'self') assert.match(await page.locator('#g10PracticeStatus').textContent(), lang === 'ta' ? /ஒப்பிடுங்கள்/ : /Compare your steps/);
  await page.locator('#g10PracticeReturn').click();
  assert.equal(new URL(page.url()).searchParams.get('question'), source);
  assert.equal(new URL(page.url()).searchParams.has('practiceFrom'), false);
  assert.deepEqual(await solution(page), sourceSolution, `${tag} return to unchanged source`);
}

async function checkNavigation(page, base) {
  const { source, target } = pairs[0];
  await open(page, route(base, source, 'en'));
  await page.locator('#g10PracticeOpen').click();
  await page.locator('#g10PracticeHint').click();
  await page.locator('.triggle-mcq-btn').first().click();
  await page.locator('#langTa').click();
  assert.match(await page.locator('#g10PracticeHints').textContent(), tamil);
  assert.equal(await page.locator('.triggle-mcq-btn').first().getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#stepsRegion').isVisible(), false);
  await page.locator('#quickSolutionAction').click();
  await page.locator('#langEn').click();
  assert.equal(await page.locator('#stepsRegion').isVisible(), true);
  assert.equal(await page.locator('#g10PracticeHints li').count(), 1);
  await page.reload();
  await page.locator('#g10PracticePanel').waitFor();
  assert.equal(await page.locator('#g10PracticeHints li').count(), 0);
  assert.equal(await page.locator('#stepsRegion').isVisible(), false);
  await page.goBack();
  await page.locator('#g10PracticeOpen').waitFor();
  await page.goForward();
  await page.locator('#g10PracticePanel').waitFor();
  await page.locator('#next').click();
  assert.equal(await page.locator('#g10PracticePanel').isVisible(), false);
  assert.equal(new URL(page.url()).searchParams.has('practiceFrom'), false);
}

async function checkOrdinaryRoutes(page, base) {
  const { source, target } = pairs[0];
  const unselected = 'c10-5-ex5-1-q2-i';
  for (const [id, forged] of [[unselected, source], ['c10-1-1-2-q1', source], [target, unselected]]) {
    await open(page, route(base, id, 'en', forged));
    assert.equal(await page.locator('#g10PracticePanel').isVisible(), false);
    assert.equal(await page.locator('#g10PracticeEntry').isVisible(), false);
    assert.equal(await page.locator('#stepsRegion').isVisible(), true);
    assert.equal(new URL(page.url()).searchParams.has('practiceFrom'), false);
  }
}

async function checkOffline(browser, base) {
  const pair = pairs.find(row => row.givenFigure);
  const uncached = pairs.at(-1);
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await open(page, route(base, pair.source, 'ta'));
    await page.locator('html[data-offline-ready=true]').waitFor();
    await context.setOffline(true);
    await page.locator('#g10PracticeOpen').click();
    assert.equal(await page.locator('#stepsRegion').isVisible(), false);
    await page.locator('#inlineFigureVisual svg[role=img]').waitFor();
    await page.reload();
    await page.locator('#g10PracticePanel').waitFor();
    await page.locator('#inlineFigureVisual svg[role=img]').waitFor();
    await page.locator('#quickSolutionAction').click();
    assert.equal(await page.locator('#stepsRegion').isVisible(), true);
    await page.locator('#g10PracticeReturn').click();
    assert.equal(await page.locator('#stepsRegion').isVisible(), true);
    await page.goto(route(base, uncached.target, 'ta', uncached.source));
    await page.locator('#triggleUnavailable').waitFor();
    assert.match(await page.locator('#triggleUnavailable [lang=ta] [role=status]').innerText(), /இணைய இணைப்பு தேவை/);
    await page.goBack();
    await page.locator('#g10PracticeOpen').waitFor();
  } finally {
    await context.close();
  }
}

async function main() {
  verifyManifest();
  const usingWebKit = process.argv.includes('--webkit');
  const live = process.argv.includes('--live') ? process.argv.at(-1) : null;
  const staged = process.argv.includes('--staged') ? process.argv.at(-1) : null;
  const browser = usingWebKit ? await webkit.launch() : await chromium.launch(launchOptions());
  let app;
  try {
    app = live ? null : await server(staged || root);
    const base = live || `${app.base}/`;
    // The staged offline check below owns service worker assertions. Source-mode
    // navigation need not populate the authoring server's large legacy cache.
    const options = { viewport: { width: 390, height: 844 }, serviceWorkers: live ? 'allow' : 'block' };
    const page = await browser.newPage(options);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const byChapter = chapters.map(chapter => pairs.find(pair => pair.chapter === chapter));
    const representative = [pairs[0], pairs.find(pair => pair.givenFigure), pairs.find(pair => pair.target === 'c10-7-ex7-4-q6')];
    for (const pair of live || usingWebKit ? byChapter : pairs) {
      for (const lang of ['en', 'ta']) await checkPair(page, base, pair, lang);
    }
    if (!live) {
      await page.setViewportSize({ width: 412, height: 892 });
      for (const lang of ['en', 'ta']) await checkPair(page, base, representative.at(-1), lang);
      await page.setViewportSize({ width: 360, height: 780 });
      for (const pair of representative) for (const lang of ['en', 'ta']) await checkPair(page, base, pair, lang, true);
    }
    await page.close();
    const navigationPage = await browser.newPage(options);
    navigationPage.on('pageerror', error => errors.push(error.message));
    await checkNavigation(navigationPage, base);
    await navigationPage.close();
    const ordinaryPage = await browser.newPage(options);
    ordinaryPage.on('pageerror', error => errors.push(error.message));
    await checkOrdinaryRoutes(ordinaryPage, base);
    assert.deepEqual(errors, []);
    const offline = staged && !usingWebKit;
    if (offline) await checkOffline(browser, base);
    const environment = live ? 'live' : offline ? 'staged and offline' : staged ? 'staged' : 'source';
    console.log(`PASS Grade 10 independent practice (${usingWebKit ? 'WebKit' : 'Chromium'}, ${environment}): bilingual pairs, hints, feedback, canonical solutions and navigation`);
  } finally {
    await browser.close();
    await app?.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
