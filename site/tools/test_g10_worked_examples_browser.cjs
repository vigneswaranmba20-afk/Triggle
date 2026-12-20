'use strict';
const {viewportHeight} = require('../../tools/mobile-viewports.cjs');
// Project EUREKA V1.0 — Grade 10 Worked Examples mobile, bilingual, navigation & KaTeX browser test.
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const siteRoot = path.resolve(__dirname, '..');
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon'
};

function startServer() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const clean = decodeURIComponent((req.url || '/').split('?')[0]);
      const filePath = path.join(siteRoot, clean === '/' ? 'index.html' : clean);
      if (!filePath.startsWith(siteRoot) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404); res.end('Not found'); return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function noOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }));
  assert(metrics.scrollWidth <= metrics.innerWidth + 1, `${label}: horizontal overflow ${metrics.scrollWidth} > ${metrics.innerWidth}`);
}

async function checkSolutionModes(page, lang) {
  const solution = page.locator('#stepsList');
  const exam = page.locator('.vp-toggle button[data-mode="exam"]');
  const detailed = page.locator('.vp-toggle button[data-mode="detailed"]');
  assert.equal(await exam.innerText(), lang === 'ta' ? 'தேர்வு முறை' : 'Exam Mode');
  assert.equal(await detailed.innerText(), lang === 'ta' ? 'விரிவான முறை' : 'Detailed Mode');
  await exam.click();
  assert.equal(await exam.getAttribute('aria-pressed'), 'true');
  assert.ok(await solution.locator('.vp-mark:visible').count(), 'Exam steps show their marks');
  const answer = await solution.locator('.final-answer-value').innerHTML();
  await detailed.click();
  assert.equal(await exam.getAttribute('aria-pressed'), 'false');
  assert.equal(await detailed.getAttribute('aria-pressed'), 'true');
  for (const stage of ['understand', 'plan', 'verify']) {
    const copy = solution.locator(`[data-solution-stage="${stage}"] p`);
    assert.ok(await copy.isVisible(), `Worked example includes the ${stage} explanation`);
    assert.match(await copy.innerText(), lang === 'ta' ? /\p{Script=Tamil}/u : /[a-z]{4}/i);
  }
  assert.equal(await solution.locator('.final-answer-value').innerHTML(), answer);
}

async function main() {
  const screenshotDir = process.env.EUREKA_SCREENSHOT_DIR || '';
  const server = await startServer();
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch({ headless: true });

  try {
    // 1. Verify learning sequence Concepts -> Worked Examples -> Exercises -> Practice across all 8 Grade 10 chapters
    const ctx390 = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    const page = await ctx390.newPage();
    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    const expectedCounts = [
      ['g10-ch1', 24], ['g10-ch2', 58], ['g10-ch3', 73], ['g10-ch4', 34],
      ['g10-ch5', 37], ['g10-ch6', 33], ['g10-ch7', 31], ['g10-ch8', 31]
    ];

    for (const [chId, count] of expectedCounts) {
      await page.goto(`${base}/index.html?class=10&chapter=${chId}`, { waitUntil: 'networkidle' });
      const card = page.locator('.hub-section-card[data-hub-section="examples"]');
      assert.equal(await card.count(), 1, `${chId}: missing Worked Examples entry`);
      const countText = await card.locator('.hub-section-count').innerText();
      assert.match(countText, new RegExp(`\\b${count}\\s+examples\\b`, 'i'), `${chId}: count text "${countText}"`);

      // Verify vertical DOM/visual learning sequence: Concepts -> Worked Examples -> Exercises -> Practice
      const order = await page.evaluate(() => {
        const items = [];
        for (const el of document.querySelectorAll('#chapterOverview [data-hub-section="concepts"], #chapterOverview [data-hub-section="examples"], #chapterOverview .hub-exercise-heading, #chapterOverview [data-hub-section="quizzes"]')) {
          const r = el.getBoundingClientRect();
          const key = el.dataset.hubSection || 'exercises';
          items.push({ key, top: Math.round(r.top), left: Math.round(r.left) });
        }
        return items;
      });
      const keys = order.map(o => o.key);
      const idxEx = keys.indexOf('examples');
      const idxExercises = keys.indexOf('exercises');
      assert(idxEx >= 0 && idxExercises > idxEx, `${chId}: Worked Examples must precede Exercises (${JSON.stringify(keys)})`);
      if (keys.includes('concepts')) assert(keys.indexOf('concepts') < idxEx, `${chId}: Concepts must precede Worked Examples`);
      if (keys.includes('quizzes')) assert(keys.indexOf('quizzes') > idxExercises, `${chId}: Practice must follow Exercises`);
      await noOverflow(page, `${chId} overview 390px`);
    }

    if (screenshotDir) {
      await page.goto(`${base}/index.html?class=10&chapter=g10-ch3`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ch3_hub_en_390.png'), fullPage: false });
    }

    // 2. Open Worked Examples list & navigate into an example (Ch 3 matrices + Ch 1 + Ch 6 + Ch 8)
    await page.goto(`${base}/index.html?class=10&chapter=g10-ch3&section=examples`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.hub-question').count(), 73, 'Ch 3 should list 73 worked examples');
    await noOverflow(page, 'g10-ch3 examples list 390px');
    if (screenshotDir) {
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ch3_list_en_390.png'), fullPage: false });
    }

    // Click Example 3.1
    await page.locator('.hub-question').first().click();
    await page.locator('#lessonCard').waitFor({ state: 'visible' });
    assert.match(await page.locator('#questionHead').innerText(), /Example 3\.1/);
    assert.equal(await page.locator('#questionEmblem svg').count(), 1, 'Chapter-specific math icon must render');
    assert.equal(await page.locator('#difficultyIndicator').isVisible(), true, 'Difficulty badge must be visible');
    assert.ok((await page.locator('#stepsList .katex').count()) > 0, 'KaTeX glyphs must render');
    assert.equal(await page.locator('#lessonCard .math-fallback').count(), 0, 'Zero KaTeX fallbacks allowed');
    await checkSolutionModes(page, 'en');
    await noOverflow(page, 'Example 3.1 EN 390px');

    // Test Next & Previous navigation across examples
    await page.locator('#next').click();
    assert.match(await page.locator('#questionHead').innerText(), /Example 3\.2/);
    await page.locator('#previous').click();
    assert.match(await page.locator('#questionHead').innerText(), /Example 3\.1/);

    // Test matrix example (Example 3.67) + Tamil toggle
    await page.goto(`${base}/index.html?class=10&question=c10-3-example-3-67`, { waitUntil: 'domcontentloaded' });
    await page.locator('#stepsList .katex').first().waitFor({ state: 'attached' });
    assert.match(await page.locator('#questionHead').innerText(), /Example 3\.67/);
    assert.equal(await page.locator('#lessonCard .math-fallback').count(), 0, 'Matrix zero fallbacks');
    await noOverflow(page, 'Example 3.67 EN 390px');
    if (screenshotDir) {
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ex3_67_en_390.png'), fullPage: false });
    }

    // Switch to Tamil and verify Tamil UI + Tamil Worked Examples
    await page.locator('#langTa').click();
    assert.match(await page.locator('#questionHead').innerText(), /எடுத்துக்காட்டு 3\.67/);
    await checkSolutionModes(page, 'ta');
    await noOverflow(page, 'Example 3.67 TA 390px');
    if (screenshotDir) {
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ex3_67_ta_390.png'), fullPage: false });
    }

    // Return to chapter overview in Tamil & check Worked Examples card
    await page.goto(`${base}/index.html?class=10&chapter=g10-ch8&lang=ta`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('.hub-section-card[data-hub-section="examples"]').innerText(), /தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்/);
    await noOverflow(page, 'g10-ch8 TA overview 390px');
    if (screenshotDir) {
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ch8_hub_ta_390.png'), fullPage: false });
    }

    // Verify Home button works cleanly
    await page.locator('#homeBtn').click();
    await page.locator('#discoveryView').waitFor({ state: 'visible' });

    // 3. Test 360px and 412px mobile widths + desktop 1280px
    for (const width of [360, 390, 412, 1280]) {
      const c = await browser.newContext({ viewport: { width, height: viewportHeight(width, 844) }, serviceWorkers: 'block' });
      const p = await c.newPage();
      p.on('pageerror', err => pageErrors.push(err.message));
      await p.goto(`${base}/index.html?class=10&question=c10-6-example-6-22`, { waitUntil: 'domcontentloaded' });
      await p.locator('#stepsList .katex').first().waitFor({ state: 'attached' });
      assert.equal(await p.locator('#lessonCard .math-fallback').count(), 0, `No fallback at ${width}px`);
      await noOverflow(p, `Example 6.22 at ${width}px`);
      await c.close();
    }

    const reviewedFigures = [
      ['1-11',2], ['2-37',1], ['3-49',1], ['3-52',1], ['4-1',2], ['4-2',2],
      ['4-3',2], ['4-9',1], ['4-17',1], ['4-24',1], ['5-29',1], ['6-18',2],
      ['6-22',1], ['6-24',1], ['6-28',1], ['6-33',1], ['7-18',1], ['8-24',1]
    ];
    for (const [ref, panels] of reviewedFigures) {
      const chapter = ref.split('-')[0];
      const route = `${base}/index.html?class=10&question=c10-${chapter}-example-${ref}`;
      const variants = [[360,'en'],[412,'ta']];
      if (ref === '3-49') variants.push([360,'en','DejaVu Sans'],[360,'ta','DejaVu Sans']);
      for (const [width, lang, diagramFont] of variants) {
        await page.setViewportSize({width,height:viewportHeight(width, 844)});
        await page.goto(route + '&lang=' + lang, {waitUntil:'domcontentloaded'});
        const opener = page.locator('#inlineFigureOpen');
        await opener.waitFor({state:'visible'});
        const inline = page.locator('#inlineFigureVisual svg[role="img"]');
        assert.equal(await inline.count(), panels, `${ref} inline figure count`);
        if (lang === 'ta') assert.match(await inline.first().getAttribute('aria-label'), /[\u0B80-\u0BFF]/);
        await noOverflow(page, `Figure ${ref} at ${width}px`);
        if (diagramFont) {
          await page.evaluate(font => {
            document.documentElement.style.fontSize = '200%';
            document.querySelector('#diagramContent').style.setProperty('--ver-font', font);
          }, diagramFont);
        }
        await opener.click();
        const dialog = page.locator('#figureDialog');
        await dialog.waitFor({state:'visible'});
        const expanded = dialog.locator('svg[role="img"]');
        assert.equal(await expanded.count(), panels, `${ref} expanded figure count`);
        await dialog.locator('svg.diagramguard-coordinate:not([data-dg-ready])').first().waitFor({state:'detached'});
        assert(await expanded.evaluateAll(svgs => svgs.every(svg => !/NaN|Infinity|undefined/.test(svg.outerHTML) &&
          svg.querySelectorAll('path,polygon,polyline,line,circle,ellipse,rect').length >= 3)),
          `${ref} needs finite, nonempty geometry`);
        const clippedLabels = await expanded.evaluateAll(svgs => svgs.flatMap(svg => [...svg.querySelectorAll('text')].filter(text => {
          const bounds = text.getBBox();
          const view = svg.viewBox.baseVal;
          return bounds.x < view.x || bounds.y < view.y ||
            bounds.x+bounds.width > view.x+view.width || bounds.y+bounds.height > view.y+view.height;
        }).map(text => text.textContent)));
        assert.deepEqual(clippedLabels, [], `${ref} labels must stay in the diagram at ${width}px (${lang}, ${diagramFont || 'default font'})`);
        if (screenshotDir && ['4-1','6-22'].includes(ref)) {
          await dialog.screenshot({path:path.join(screenshotDir, `euclid_figure_${ref}_${lang}_${width}.png`)});
        }
        await page.locator('#closeDiagram').click();
        await dialog.waitFor({state:'hidden'});
        assert(await opener.evaluate(button => button === document.activeElement), 'Figure close returns focus');
      }
    }

    for (const [id, logo] of [
      ['c10-2-example-2-30','67'],
      ['c10-2-example-2-45','23619.60'],
      ['c10-2-example-2-53','4000']
    ]) {
      await page.goto(`${base}/index.html?class=10&question=${id}&lang=en`, {waitUntil:'domcontentloaded'});
      const currency = page.locator('#answerText .katex-mathml');
      await currency.waitFor({state:'attached'});
      assert((await currency.textContent()).includes(logo), id + ' amount must appear in MathML');
      assert.equal(await page.locator('#lessonCard .math-fallback').count(), 0, id + ' must render in strict KaTeX');
    }

    await page.goto(`${base}/index.html?class=10&question=c10-3-example-3-35&lang=ta`, {waitUntil:'domcontentloaded'});
    assert(await page.locator('#questionText .katex-mathml msup').count(), 'The prompt must show typeset powers');
    assert(await page.locator('#stepsList .katex-mathml mfrac').count(), 'The switch must retain stacked fractions');
    assert.equal(await page.locator('#lessonCard .math-fallback').count(),0);

    await page.setViewportSize({width:360,height:802});
    for (const lang of ['en','ta']) {
      await page.goto(`${base}/index.html?class=10&question=c10-1-example-1-2&lang=${lang}`,
        {waitUntil:'domcontentloaded'});
      await page.locator('#stepsList .katex-html').first().waitFor();
      const overflow = await page.locator('#lessonCard').evaluate(async lesson => {
        await document.fonts.ready;
        return [...lesson.querySelectorAll('.structured-equation .triggle-tex,.final-answer-value .triggle-tex')]
          .filter(formula=>formula.clientWidth>0 && formula.scrollWidth>formula.clientWidth+2).length;
      });
      assert.equal(overflow,0,`Example 1.2 should wrap without scrolling at 360px in ${lang}`);
      await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
      await noOverflow(page,`Example 1.2 enlarged to 200% at 360px in ${lang}`);
    }

    // 4. Verify retired Grade 9 route redirects to homepage without exposing Grade 9
    await page.goto(`${base}/index.html?class=9&chapter=g9-ch1&lang=en`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('[data-hub-section="examples"]').count(), 0, 'Retired Grade 9 should not expose EUCLID IX Worked Examples');

    assert.equal(pageErrors.length, 0, 'Unexpected page errors: ' + pageErrors.join('; '));
    await ctx390.close();
    console.log('PASS Project EUREKA V1.0 browser suite: all 8 Grade 10 chapters, Concepts->Exercises->Practice sequence, 360/390/412/1280px, EN/TA, KaTeX, navigation, Grade 9 retired.');
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });
