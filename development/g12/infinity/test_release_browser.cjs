'use strict';

const assert = require('node:assert/strict');
const {chromium, webkit} = require('playwright');
const mcqRegistry = require('../../../docs/infinity/mcq-coverage.json');
const fusion = process.argv.includes('--fusion')
  ? require('../../../docs/curriculum/grade-12/prism-fusion/coverage.json').concepts.map(entry => ({
    ...entry, route: entry.id.startsWith('complex-lab-') ? entry.id : 'concept/' + entry.id
  }))
  : [];
const fusionRoutes = new Set(fusion.map(entry => entry.route));

async function checkConceptCardWidth(page, route) {
  const clippedCards = await page.locator('.concept-index-card').evaluateAll(cards => cards.filter(card => {
    const copy = card.querySelector('.concept-copy');
    const number = card.querySelector('.concept-num');
    const arrow = card.querySelector('.concept-chev');
    const cardBox = card.getBoundingClientRect();
    const copyBox = copy.getBoundingClientRect();
    return copyBox.width < card.clientWidth * .48 || copy.scrollWidth > copy.clientWidth + 1 ||
      copyBox.left < number.getBoundingClientRect().right ||
      copyBox.right > arrow.getBoundingClientRect().left ||
      arrow.getBoundingClientRect().right > cardBox.right;
  }).map(card => card.hash));
  assert.deepEqual(clippedCards, [], route + ' concept text must fit between number and chevron');
}

const binaryControls = {logic: 2, booleanProduct: 3, massExperiment: 1, cayley: 1};
async function checkInputs(workspace, scene, language, lastSliderOnly = false) {
  await workspace.waitFor();
  const segments = workspace.locator('.infinity-options');
  const sliders = workspace.getByRole('slider');
  assert.equal(await segments.count(), binaryControls[scene] ?? 0, scene);
  if (scene === 'logic' || scene === 'booleanProduct') {
    assert.equal(await sliders.count(), 0, scene);
  } else {
    assert(await sliders.count(), scene + ' has no slider');
  }
  for (const group of await segments.all()) {
    const radios = group.getByRole('radio');
    assert.equal(await radios.count(), 2, scene);
    await radios.first().press('ArrowRight');
    assert(await radios.last().isChecked(), scene);
    await radios.last().press('ArrowLeft');
    assert(await radios.first().isChecked(), scene);
  }
  if (scene === 'logic') {
    const labels = language === 'ta' ? ['பொய் · 0', 'மெய் · 1'] : ['False · 0', 'True · 1'];
    const result = workspace.locator('.study-scene-reading table').first().locator('tbody td');
    for (const [p, q, conditional, equivalence] of [[0,0,1,1],[0,1,1,0],[1,0,0,0],[1,1,1,1]]) {
      await segments.nth(0).getByText(labels[p], {exact: true}).tap();
      await segments.nth(1).getByText(labels[q], {exact: true}).tap();
      assert.deepEqual(await result.allTextContents(), [p,q,conditional,conditional,equivalence].map(String));
    }
  }
  const controls = await sliders.all();
  for (const slider of lastSliderOnly ? controls.slice(-1) : controls) {
    await slider.press('Home');
    const min = await slider.inputValue();
    await slider.press('End');
    assert.notEqual(await slider.inputValue(), min, scene);
  }
}

async function check(base, engine) {
  const proxy = !['localhost', '127.0.0.1'].includes(base.hostname) && process.env.HTTPS_PROXY;
  const browser = await engine.launch({
    executablePath: (engine === chromium && process.env.CHROMIUM_PATH) || engine.executablePath(),
    ...(proxy ? {proxy: {server: proxy}} : {})
  });
  try {
    for (const language of ['en', 'ta']) {
      const page = await browser.newPage({viewport: {width: 390, height: 844}, isMobile: true,
        hasTouch: true, serviceWorkers: 'block'});
      if (base.pathname.endsWith('/teacher/')) {
        assert.equal(base.origin,'https://samacheermaths.in');
        const login=await page.request.post(base.origin+'/site/g12-preview/__auth/unlock',{
          headers:{Origin:base.origin,'X-Requested-With':'samacheer-g12-gate'},
          data:{code:process.env.GRADE12_REVIEW_PASSWORD}
        });
        assert.equal(login.status(),200);
      }
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      // Exercise a resize while the next script, reader.js, is still uninitialized.
      await page.addInitScript(() => {
        document.addEventListener('load', event => {
          const script = event.target;
          if (script instanceof HTMLScriptElement && /\/infinity\.js(?:\?|$)/.test(script.src)) {
            window.dispatchEvent(new Event('resize'));
          }
        }, true);
      });
      const url = new URL(base);
      url.searchParams.set('lang', language);
      const go = async (hash, direct = false) => {
        if (direct) {
          url.hash = hash;
          const response = await page.goto(url.href);
          if (response) assert([200, 304].includes(response.status()), url.href + ' returned ' + response.status());
        } else {
          // Match reader links after the initial load. The reader consumes the
          // locale query on startup, so adding it again reloads the entire app.
          await page.evaluate(route => { location.hash = route; }, hash);
        }
        try {
          await page.waitForFunction(route => document.querySelector('main')?.dataset.route === route, hash);
        } catch (error) {
          const actual = await page.evaluate(() => document.querySelector('main')?.dataset.route);
          throw Error(`Expected Grade 12 route ${hash} (${language}) at ${page.url()}, got ${actual}. Page errors: ${errors.join(', ')}`, {cause: error});
        }
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('html').getAttribute('lang'), language, hash);
        assert.equal(await page.locator('main h1').count(), 1, hash);
        assert.equal(await page.locator('main .katex-error').count(), 0, hash);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), hash);
      };

      await go('home', true);
      // A real KaTeX block must gain and lose its accessible scroll region
      // when the viewport changes, without observing content height.
      await page.setViewportSize({width: 360, height: 640});
      await page.evaluate(() => {
        // A 12-column matrix deliberately exceeds the 360px reader, but
        // fits the desktop reader. Eight columns now fit at mobile width.
        const formula = math('\\begin{bmatrix}123&456&789&123&456&789&123&456&789&123&456&789\\\\456&789&123&456&789&123&456&789&123&456&789&123\\end{bmatrix}');
        formula.id = 'resize-formula-probe';
        document.querySelector('main').append(formula);
      });
      const waitForFormulaWidth = async (wide, width) => {
        // Wait for the actual reader width, not merely the emulated viewport
        // setting. WebKit can apply mobile viewport changes asynchronously.
        try {
          await page.waitForFunction(({expected, viewport}) => {
            const node = document.getElementById('resize-formula-probe');
            const reader = document.querySelector('main');
            return node && reader &&
              (viewport === 360 ? reader.clientWidth < 350 : reader.clientWidth > 650) &&
              (node.scrollWidth > node.clientWidth + 1) === expected &&
              node.classList.contains('formula-scroll') === expected &&
              (expected ? node.tabIndex === 0 && node.getAttribute('role') === 'region' &&
                Boolean(node.getAttribute('aria-label')) : !node.hasAttribute('tabindex') && !node.hasAttribute('role'));
          }, {expected: wide, viewport: width});
        } catch (error) {
          const state = await page.evaluate(() => {
            const node = document.getElementById('resize-formula-probe');
            return {
              viewport: innerWidth, visual: visualViewport?.width,
              reader: document.querySelector('main').clientWidth,
              formula: node.clientWidth, scroll: node.scrollWidth,
              katex: node.querySelector('.katex-html')?.getBoundingClientRect().width,
              className: node.className, role: node.getAttribute('role'),
              tabindex: node.getAttribute('tabindex')
            };
          });
          throw Error('Equation resize at ' + width + 'px (' + language + '): ' + JSON.stringify(state), {cause: error});
        }
      };
      await page.evaluate(() => document.fonts.ready);
      await waitForFormulaWidth(true, 360);
      await page.setViewportSize({width: 1000, height: 844});
      await waitForFormulaWidth(false, 1000);
      await page.setViewportSize({width: 360, height: 640});
      await waitForFormulaWidth(true, 360);
      await page.evaluate(() => document.getElementById('resize-formula-probe').remove());
      await page.setViewportSize({width: 390, height: 844});
      const data = await page.evaluate(() => window.InfinityContent);
      assert.equal(await page.evaluate(() => Boolean(window.PrismFusion)), fusion.length > 0, 'Fusion release mode');
      assert(data, 'INFINITY content is unavailable at ' + base.href);
      const concepts = [...data.legacyConcepts, ...data.lessons];
      assert.equal(data.lessons.length, 34);
      assert.equal(data.legacyConcepts.length, 19);
      assert.equal(new Set(data.lessons.filter(lesson => lesson.scene).map(lesson => lesson.scene)).size, 34);
      assert.equal(data.lessons.filter(lesson => lesson.extraScene).length, 8);
      const routeFor = entry => entry.route || 'concept/' + entry.id;
      const conceptTitle = language === 'en' ? 'Concepts' : 'கருத்துகள்';
      for (let chapter = 1; chapter <= 12; chapter++) {
        const index = 'concepts-' + chapter;
        await go('chapter-' + chapter);
        const tile = page.locator('main a[href="#' + index + '"]');
        assert.equal(await tile.count(), 1, index);
        assert.equal(await tile.locator('strong').textContent(), conceptTitle);
        assert(await tile.evaluate(anchor => Boolean(anchor.compareDocumentPosition(
          document.querySelector('main h2.section')) & Node.DOCUMENT_POSITION_FOLLOWING)), index);
        await go(index);
        assert.equal(await page.locator('main h1').textContent(), conceptTitle, index);
        const links = await page.locator('.concept-index a').evaluateAll(nodes => nodes.map(node => node.hash.slice(1)));
        const released = fusion.filter(entry => entry.chapter === chapter);
        const expected = released.length ? released : concepts.filter(entry => entry.chapter === chapter);
        assert.deepEqual(links, expected.map(routeFor), index);
        await checkConceptCardWidth(page, index);
      }

      await page.setViewportSize({width: 360, height: 640});
      for (const index of ['concepts-2', 'concepts-4']) {
        await go(index);
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
        await page.evaluate(() => document.fonts.ready);
        await checkConceptCardWidth(page, index + ' at 200% text');
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), index + ' at 200% text');
        await page.evaluate(() => { document.documentElement.style.removeProperty('font-size'); });
      }
      await go('lab-0');
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await page.evaluate(() => document.fonts.ready);
      const workshopLink = page.getByRole('link', {name: language === 'ta' ?
        /ஊடாடும் பயிற்சிக்கூடத்தில்/ : /Open in interactive workshop/i});
      await workshopLink.waitFor();
      assert(await workshopLink.evaluate(link => {
        const {clientWidth, scrollWidth} = document.documentElement;
        return scrollWidth <= clientWidth + 1 && link.scrollWidth <= link.clientWidth + 1;
      }), language + ' enlarged workshop navigation must fit at 360 CSS px');
      await workshopLink.focus();
      const workshopRoute = await workshopLink.getAttribute('href');
      await workshopLink.press('Enter');
      await page.waitForFunction(route => location.hash === route, workshopRoute);
      await page.evaluate(() => { document.documentElement.style.removeProperty('font-size'); });
      await page.setViewportSize({width: 390, height: 844});

      const textbook = await page.evaluate(() => fetch('questions.json').then(response => response.json()));
      const heldIds = new Set(data.textbookHolds);
      const bank = [
        ...data.items.map(item => ({...item, choices: item.options.map(option => option.id)})),
        ...textbook.filter(item => item.options && (item.exercise === '1.8' || !heldIds.has(item.id))).map(item => ({
          ...item, concept: data.textbookMeta[item.id]?.concept,
          choices: item.options.map((_, index) => item.id + '-source-' + (index + 1)),
          correct: null
        }))
      ];
      const walkBank = (items, learn) => page.evaluate(async ({items, learn, correct}) => {
        const root = document.querySelector('main');
        root.querySelector('form button[type="submit"]').click();
        const reached = [];
        for (const [index, item] of items.entries()) {
          const questions = root.querySelectorAll('.practice-questions [data-question-id]');
          if (questions.length !== 1 || questions[0].dataset.questionId !== item.id) {
            throw Error('Expected one active question: ' + item.id);
          }
          const choices = [...questions[0].querySelectorAll('input[type="radio"]')];
          if (choices.map(input => input.value).join('|') !== item.choices.join('|') ||
              choices.some(choice => choice.name !== 'choice-' + item.id)) {
            throw Error('Unexpected choices or radio group for ' + item.id);
          }
          if (learn && item.correct) {
            choices.find(input => input.value === item.correct).click();
            root.querySelector('.practice-check').click();
            const worked = questions[0].querySelector('.infinity-result details');
            worked.open = true;
            await new Promise(resolve => worked.addEventListener('toggle', resolve, {once: true}));
            if (!worked.lastElementChild.textContent.trim() || worked.children.length < 2 ||
                questions[0].querySelector('.is-correct .option-state').textContent !== '✓' + correct) {
              throw Error('Missing worked reasoning or correct feedback for ' + item.id);
            }
            reached.push(item.id);
          }
          const [previous, next] = root.querySelectorAll('.practice-navigation > button');
          if (previous.disabled !== (index === 0) || next.disabled !== (index === items.length - 1)) {
            throw Error('Unexpected navigation boundary for ' + item.id);
          }
          if (questions[0].querySelector('.katex-error')) throw Error('Math rendering error for ' + item.id);
          next.click();
        }
        return reached;
      }, {items, learn, correct: language === 'en' ? 'Correct' : 'சரி'});

      let scenes = 0;
      let passages = 0;
      let workedSteps = 0;
      const checked = new Set();
      for (const entry of concepts) {
        // Also load both generations of concept routes directly from a URL.
        await go(routeFor(entry), entry === data.legacyConcepts[0] || entry === data.lessons[0]);
        passages += await page.locator('.study-passage').count();
        workedSteps += await page.locator('.study-worked-steps > li').count();
        const revision = page.locator('.infinity-revision');
        assert.equal(await revision.count(), 1, entry.id);
        assert(!await revision.evaluate(detail => detail.open), entry.id);
        await revision.locator('summary').click();
        await revision.locator('.infinity-revision-method').waitFor();
        const materials = data.revision[entry.id];
        assert.equal(await revision.locator('.infinity-actions a').first().getAttribute('href'),
          '#ex-' + materials.exercise, entry.id);
        assert.equal(await revision.locator('.infinity-exam-links, a[href*=\"exam-papers\"]').count(), 0, entry.id);
        assert.equal(materials.history, undefined);
        assert.equal(await revision.locator('.katex-error').count(), 0, entry.id);
        await revision.locator('summary').click();
        if (entry.route?.startsWith('complex-lab-')) {
          assert(await page.locator(':is(.concept-rule,.lab-output) .formula').evaluateAll(nodes =>
            nodes.every(node => node.scrollHeight <= node.clientHeight)), entry.id + ' has a vertically scrolling equation');
        }
        const practiceRoute = 'practice/' + entry.id;
        assert(await page.locator('main a[href="#' + practiceRoute + '"]').count(), entry.id);
        if (entry.scene && !fusionRoutes.has(routeFor(entry))) {
          const workspace = page.locator('main > .infinity-panel > .study-workspace');
          await checkInputs(workspace, entry.scene, language);
          scenes++;
        }
        if (entry.extraScene) {
          const additional = page.locator('.infinity-spatial-details');
          await additional.locator('summary').click();
          await checkInputs(additional.locator('.study-workspace'), entry.extraScene, language, true);
          assert.equal(await additional.locator('.katex-error').count(), 0, entry.extraScene);
        }

        await go(practiceRoute, entry === data.lessons[0]);
        const reached = await walkBank(bank.filter(item => item.concept === entry.id), true);
        for (const id of reached) {
          assert(!checked.has(id), id);
          checked.add(id);
        }
      }
      if (!fusion.length) {
        assert.equal(passages, 68, language + ' authored lesson passages');
        assert.equal(workedSteps, 38, language + ' authored worked steps');
      }
      assert.equal(scenes, 34 - concepts.filter(entry => entry.scene && fusionRoutes.has(routeFor(entry))).length);
      assert.equal(data.items.length, 146);
      assert.equal(checked.size, 146);
      const heldLinks = new Set();
      for (let chapter = 1; chapter <= 12; chapter++) {
        const practiceRoute = 'practice/' + chapter;
        await go(practiceRoute);
        const links = await page.locator('main details .infinity-review-list a').evaluateAll(nodes => nodes.map(node => node.hash.slice(1)));
        for (const id of links) heldLinks.add(id);
        assert.equal(await page.locator('.study-matrix input:checked').inputValue(), 'learn:all', practiceRoute);
        const expected = bank.filter(item => item.chapter === chapter);
        await walkBank(expected, false);
        const rows = page.locator('.practice-questions .practice-question');
        assert.equal(await rows.count(), 1, practiceRoute);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), practiceRoute);
        if (chapter === 1) {
          await page.evaluate(() => localStorage.removeItem('g12-infinity-practice-v1:1'));
          await page.reload();
          await page.locator('.study-matrix input[value="exam:5"]').check();
          await page.locator('form button[type="submit"]').click();
          const forbidden = '.practice-hint,.infinity-result,.option-state';
          const first = rows.locator('input').first();
          await first.check();
          await page.locator('.practice-navigation button').last().click();
          assert.equal(await rows.locator('input:checked').count(), 0, 'Radio choices do not carry between questions');
          await rows.locator('input').first().check();
          await page.locator('.practice-navigation button').first().click();
          assert(await first.isChecked(), 'Original answer survives navigation');
          assert.equal(await page.locator(forbidden).count(), 0, 'Exam has no feedback before submission');
        }
        await page.locator('.study-practice-top button').click();
        assert(await page.locator('.practice-confirmation button').first().evaluate(control => control === document.activeElement));
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('.infinity-summary').count(), 0, 'Escape cancels submission');
        await page.locator('.study-practice-top button').click();
        await page.locator('.practice-confirmation .infinity-actions button').last().click();
        await page.locator('.infinity-summary').waitFor();
        assert.equal(await page.locator('.practice-topics[open]').count(), 0);
        assert.equal(await page.locator('.practice-result-actions > *').count(), chapter === 1 ? 4 : 3);
        await page.locator('.practice-result-actions button').nth(1).click();
        await page.locator('.practice-review-item').first().waitFor();
        assert.equal(await page.locator('.practice-review-item').count(), chapter === 1 ? 5 : expected.length);
        assert.equal(await page.locator('.practice-review-item[data-result="unanswered"]').count(),
          chapter === 1 ? 3 : expected.length);
      }
      // Exercise 1.8 is complete in practice. Q1 and Q19 stay ungraded.
      const exercise = textbook.filter(item => item.exercise === '1.8');
      const expectedIds = Array.from({length: 25}, (_, i) => 'g12-ch1-ex1.8-q' + (i + 1));
      assert.deepEqual(exercise.map(item => item.id), expectedIds);
      assert.deepEqual(expectedIds.filter(id => heldIds.has(id)), [expectedIds[0], expectedIds[18]]);
      assert.deepEqual(exercise[21].correct, [2, 4]);
      for (const choice of [2, 4]) {
        await page.evaluate(() => localStorage.removeItem('g12-infinity-practice-v1:1'));
        await go('practice/1', true);
        await page.locator('.practice-filters summary').click();
        await page.locator('.practice-filters select').first().selectOption('textbook');
        const learn = choice < 3;
        if (!learn) await page.locator('.study-matrix input[value="exam:all"]').check();
        await page.locator('.study-start').click();
        assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('g12-infinity-practice-v1:1')).ids), expectedIds);
        const row = page.locator('.practice-questions .practice-question');
        await row.locator('input').first().check();
        if (learn) {
          await page.locator('.practice-check').click();
          assert.equal(await row.locator('.option-state').count(), 0);
        }
        await page.locator('.practice-tools button').first().click();
        await page.locator('.practice-jump-links button').nth(21).click();
        await row.locator('input').nth(choice - 1).check();
        if (learn) {
          await page.locator('.practice-check').click();
          assert.deepEqual(await row.locator('.is-correct input').evaluateAll(nodes => nodes.map(n => n.value)),
            [2, 4].map(i => expectedIds[21] + '-source-' + i));
          assert.equal(await row.locator('.is-incorrect').count(), 0);
          assert.equal(await row.locator('a[href="#g12-ch1-ex1.8-q22"]').count(), 1);
        } else assert.equal(await row.locator('.option-state,.infinity-result').count(), 0);
        await page.locator('.study-practice-top button').click();
        await page.locator('.practice-confirmation .infinity-actions button').last().click();
        assert.deepEqual(await page.locator('.practice-result-counts dd').allTextContents(),
          ['1', '0', '22']);
      }
      const expectedHolds = new Set(mcqRegistry.textbook
        .filter(item => item.practiceDisposition !== 'eligible').map(item => item.id));
      assert.equal(expectedHolds.size, mcqRegistry.textbookHeldFromScoring);
      assert.deepEqual(new Set(data.textbookHolds), expectedHolds);
      for (const key of [3, 10, 11, 18, 20]) assert(data.textbookHolds.includes(`g12-ch11-ex11.6-q${key}`));
      assert.deepEqual(heldLinks, new Set(data.textbookHolds));
      for (const {route, videoIds} of fusion) {
        await go(route);
        const enabled=await page.evaluate(()=>window.TriggleFeatureFlags?.learnThroughVisuals===true);
        assert.deepEqual(await page.locator('main [data-lesson]').evaluateAll(nodes =>
          nodes.map(node => node.dataset.lesson).sort()), enabled?[...videoIds].sort():[], route);
        assert(await page.locator('main .katex').count(), route);
        assert.equal(await page.locator('main video').count(), 0, route);
      }
      assert.deepEqual(errors, []);
      console.log(`PASS ${engine.name()} ${language} · ${base.origin} · 12 chapter concept indexes, 53 concept routes, ${scenes} scenes, 146 MCQ answers, 12 full chapter banks, Exam and ${data.textbookHolds.length} held links`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

const engine = process.argv.includes('--webkit') ? webkit : chromium;
check(new URL(process.argv[2]), engine).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
