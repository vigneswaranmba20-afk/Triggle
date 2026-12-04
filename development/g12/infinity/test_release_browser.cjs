'use strict';

const assert = require('node:assert/strict');
const {chromium, webkit} = require('playwright');

async function checkConceptCardWidth(page, route) {
  const narrowCards = await page.locator('.concept-index-card').evaluateAll(cards => cards.filter(card => {
    const {paddingLeft, paddingRight} = getComputedStyle(card);
    const available = card.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
    return card.firstElementChild.getBoundingClientRect().width < available - 1;
  }).map(card => card.hash));
  assert.deepEqual(narrowCards, [], route + ' should give concept text the full card width');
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
      const go = async hash => {
        url.hash = hash;
        const response = await page.goto(url.href);
        if (response) assert([200, 304].includes(response.status()), url.href + ' returned ' + response.status());
        await page.waitForFunction(route => document.querySelector('main')?.dataset.route === route, hash);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('html').getAttribute('lang'), language, hash);
        assert.equal(await page.locator('main h1').count(), 1, hash);
        assert.equal(await page.locator('main .katex-error').count(), 0, hash);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), hash);
      };

      await go('home');
      const data = await page.evaluate(() => window.InfinityContent);
      assert(data, 'INFINITY content is unavailable at ' + base.href);
      const concepts = [...data.legacyConcepts, ...data.lessons];
      assert.equal(data.lessons.length, 34);
      assert.equal(data.legacyConcepts.length, 19);
      assert.equal(new Set(data.lessons.filter(lesson => lesson.scene).map(lesson => lesson.scene)).size, 18);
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
        assert.deepEqual(links, concepts.filter(entry => entry.chapter === chapter).map(routeFor), index);
        await checkConceptCardWidth(page, index);
      }

      await page.setViewportSize({width: 320, height: 640});
      for (const index of ['concepts-2', 'concepts-4']) {
        await go(index);
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
        await page.evaluate(() => document.fonts.ready);
        await checkConceptCardWidth(page, index + ' at 200% text');
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), index + ' at 200% text');
        await page.evaluate(() => { document.documentElement.style.removeProperty('font-size'); });
      }
      await page.setViewportSize({width: 390, height: 844});

      let scenes = 0;
      const checked = new Set();
      for (const entry of concepts) {
        await go(routeFor(entry));
        if (entry.route?.startsWith('complex-lab-')) {
          assert(await page.locator(':is(.concept-rule,.lab-output) .formula').evaluateAll(nodes =>
            nodes.every(node => node.scrollHeight <= node.clientHeight)), entry.id + ' has a vertically scrolling equation');
        }
        const practiceRoute = 'practice/' + entry.id;
        assert(await page.locator('main a[href="#' + practiceRoute + '"]').count(), entry.id);
        if (entry.scene) {
          const sliders = page.getByRole('slider');
          assert(await sliders.count(), entry.id);
          for (const slider of await sliders.all()) {
            await slider.press('Home');
            const min = await slider.inputValue();
            await slider.press('End');
            assert.notEqual(await slider.inputValue(), min, entry.id);
          }
          scenes++;
        }

        await go(practiceRoute);
        const items = data.items.filter(item => item.concept === entry.id);
        const verified = await page.evaluate(({items, correct, next}) => {
          const root = document.querySelector('main');
          root.querySelector('form button[type="submit"]').click();
          const reached = [];
          for (const [index, item] of items.entries()) {
            const choices = [...root.querySelectorAll('input[type="radio"]')];
            if (choices.map(input => input.value).join('|') !== item.options.map(choice => choice.id).join('|')) {
              throw Error('Unexpected choices for ' + item.id);
            }
            choices.find(input => input.value === item.correct).click();
            root.querySelector('form button[type="submit"]').click();
            const result = root.querySelector('.infinity-result');
            if (result?.firstElementChild.textContent !== correct ||
                !result.querySelector('details').lastElementChild.textContent.trim() ||
                root.querySelector('.katex-error')) {
              throw Error('Incorrect feedback or missing reasoning for ' + item.id);
            }
            reached.push(item.id);
            if (index + 1 < items.length) {
              [...root.querySelectorAll('button')].find(button => button.textContent === next).click();
            }
          }
          return reached;
        }, {items, correct: language === 'en' ? 'Correct' : 'சரி', next: language === 'en' ? 'Next →' : 'அடுத்தது →'});
        for (const id of verified) {
          assert(!checked.has(id), id);
          checked.add(id);
        }
      }
      assert.equal(scenes, 18);
      assert.equal(data.items.length, 143);
      assert.equal(checked.size, 143);
      const heldLinks = new Set();
      for (let chapter = 1; chapter <= 12; chapter++) {
        await go('practice/' + chapter);
        const links = await page.locator('main details .infinity-review-list a').evaluateAll(nodes => nodes.map(node => node.hash.slice(1)));
        for (const id of links) heldLinks.add(id);
      }
      assert.equal(data.textbookHolds.length, 30);
      assert.deepEqual(heldLinks, new Set(data.textbookHolds));
      assert.deepEqual(errors, []);
      console.log(`PASS ${engine.name()} ${language} · ${base.origin} · 12 chapter concept indexes, 53 concept routes, 18 scenes, 143 MCQ answers and 30 held links`);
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
