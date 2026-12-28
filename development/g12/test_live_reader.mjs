import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { launchOptions } = require('../../site/tools/dashboard_test_support.cjs');

// Check the public reader before sign-in and Teacher View after sign-in on both hosts.
// Check the rendered panels, including the children reached by a single prompt.
export async function checkComplexSolutions(page, preview) {
  const routes = {
    'example-2.29': ['i^{18}', '1^4', '3\\pi'],
    'example-2.30': ['z\\barz', '60\\theta'],
    'example-2.31': ['9\\pi', '512i', '62\\pi'],
    'example-2.32': ['2(2)\\pi', '\\omega'],
    'example-2.33': ['(3)\\pi', '-i'],
    'example-2.34': ['-\\pi+4(2)\\pi', '-\\sqrt3-i'],
    'example-2.35': ['12(2)\\pi', '25\\pi'],
    'example-2.36': ['240^\\circ','5\\pi','1-i\\sqrt3'],

    'ex2.1-q3': ['i^4'],
    'ex2.1-q4': [String.raw`\dfrac{1}{i^{59}}=\dfrac{1}{-i}=i`],
    'ex2.2-q1-i': ['4+i', '8-i', '7+5i', '1+17i', '15+8i'],
    'ex2.2-q3': ['x-y=-2', 'x+y=0', '-1+y=0'],
    'ex2.3-q2-i': ['LHS', 'RHS', '15-9i'],
    'ex2.4-q5-i': ['2iy=0', '{2i}'],
    'ex2.4-q6-i': ['n=1', 'n=2', 'n=3', 'n=4', 'n=5', 'n=6', '-64'],
    'ex2.4-q6-ii': ['n=1', 'n=2', 'n=3', 'n=4', 'n=5', 'n=6', '8i'],
    'ex2.4-q7-i': ['overline', '=-Z'],
    'ex2.5-q7': ['overline', '=6'],
    'ex2.5-q10-i': ['2xy=3', '3+i'],
    'ex2.5-q10-ii': ['2xy=8', '1+2i'],
    'ex2.5-q10-iii': ['2xy=-12', '2-3i'],
    'example-2.17': ['2xy=-8', '6-8i'],
    'example-2.19': ['|z-z_0|=R', 'R=\\dfrac43'],
    'example-2.23': ['\\theta=-(\\pi-\\alpha)', '-\\dfrac{3\\pi}4'],
    'example-2.27': ['\\operatorname{Im}w=|w|>0', 'y>0'],
    'ex2.8-q5': ['\\sqrt[3]{27}', '\\pi+2k\\pi', 'k=0,1,2'],
    'example-2.20': ['-2+i'],
    'ex2.6-q4-i': ['(2,1)', 'R=3'],
    'ex2.6-q4-ii': ['(-1,2)', 'R=1'],
    'ex2.6-q4-iii': ['(2,-4)', 'R=\\dfrac{8}{3}'],
    'ex2.6-q5-i': ['|x+iy-4|=16', '|(x-4)+iy|=16', '16^2', '=256'],
    'ex2.7-q1-iv': ['5\\pi', '{12}'],
    'ex2.7-q2-i': ['{12}', '{1+i}'],
  };
  for (const lang of ['en', 'ta']) {
    await page.goto(preview + '?lang=' + lang + '#chapter-2');
    await page.locator('main[data-route="chapter-2"]').waitFor();
    for (const [key, expected] of Object.entries(routes)) {
      const id = 'g12-ch2-' + key;
      await page.evaluate(route => { location.hash = route; }, id);
      const main = page.locator(`main[data-route="${id}"]`);
      await main.locator('.vp-toggle').waitFor();
      const sharedParts = {'ex2.2-q1-i': 6, 'ex2.4-q5-i': 2, 'ex2.6-q4-i': 3, 'ex2.6-q4-ii': 3, 'ex2.6-q4-iii': 3, 'ex2.6-q5-i': 2}[key] || 0;
      for (const mode of ['exam', 'detailed']) {
        const parts = sharedParts || (mode === "detailed" ? {"ex2.4-q7-i":2, "ex2.5-q10-i":3, "ex2.5-q10-ii":3, "ex2.5-q10-iii":3}[key] : 0) || 0;
        await main.locator(`.vp-toggle [data-mode="${mode}"]`).tap();
        const panel = main.locator(`.vp-panel[data-mode="${mode}"]`);
        await panel.waitFor();
        assert.equal(await panel.locator('.complex-part').count(), parts);
        const detailed = mode === 'detailed';
        assert.equal(await main.locator('.answer:visible').count(), detailed ? parts || 1 : 1);
        assert.equal(await panel.locator('.answer + .vp-stage > h3').count(), detailed ? parts || 1 : 0);
        const math = (await panel.locator('annotation').allTextContents()).join('|').replace(/\s/g, '');
        // The approved Exam Mode general-angle derivation intentionally differs
        // from Detailed Mode's six trial powers. Keep both assertions strict.
        const examAngle = {
          'ex2.4-q6-i': [String.raw`\sin\frac{n\pi}6=0`, String.raw`n=6k`, String.raw`n_{\min}=6`],
          'ex2.4-q6-ii': [String.raw`\cos\frac{n\pi}6=0`, String.raw`n=3+6k`, String.raw`n_{\min}=3`],
        };
        const required = !detailed && examAngle[key] ? examAngle[key] : expected;
        for (const expression of required) assert(math.includes(expression), `${lang} ${key} ${mode} missing ${expression}`);
        if (detailed && (key === 'example-2.17' || key.startsWith('ex2.5-q10-'))) {
          assert(math.includes('|z|+a') && math.includes('|z|-a') && math.includes('w_2^2'), key);
        }
        if (detailed && key === 'ex2.8-q5') {
          assert.equal(await panel.locator('[data-solution-step]').count(), 3);
          assert(math.includes('z_3=z_0') && math.includes('z_2^3=27'));
        }
        const second = {'example-2.32':'b^2-4ac', 'example-2.33':'(z^2-1)(z^2+1)', 'example-2.36':'z_2e^{i'};
        if (detailed && second[key]) {
          await main.locator('#method-1').tap();
          const alt = (await panel.locator('annotation').allTextContents()).join('|').replace(/\s/g,'');
          assert(alt.includes(second[key]), key);
          assert.equal(await main.locator('.answer:visible').count(),1);
          await main.locator('#method-0').tap();
        }
        if (detailed && key==='example-2.31') assert(math.includes('512i^9'));
        if (key === 'ex2.5-q7') assert.equal(math.includes('504+72S'), mode === 'detailed');
        if (lang === 'ta') assert.match(await panel.innerText(), /[\u0B80-\u0BFF]/u);
        assert.equal(await main.locator('.katex-error,.math-fallback').count(), 0);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), key);
      }
    }
  }
  console.log('PASS Chapter 2 bilingual Exam and Detailed solutions, grouped parts and two methods on ' + preview);
}

export async function checkFinalStudyRoutes(page, origin, teacher=false) {
  const preview = new URL('/site/g12-preview/'+(teacher?'teacher/':''), origin).href;
  const open = async (id, language = 'en') => {
    await page.goto(`${preview}?lang=${language}#${id}`);
    await page.locator(`main[data-route="${id}"] .answer`).waitFor();
    assert(await page.locator('.quick .katex').count(), `Missing solution math at ${id}`);
  };
  if (teacher) await checkComplexSolutions(page, preview);
  await open('g12-ch10-ex10.7-q2');
  await open('g12-ch11-ex11.6-q10');
  assert.equal(await page.locator('.options button:disabled').count(), 4);
  for (const key of [3, 18]) {
    const id = `g12-ch11-ex11.6-q${key}`;
    await open(id);
    assert.equal(await page.locator('.options button:enabled').count(), 4);
    await page.locator('#language').tap();
    assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
    assert.equal(await page.locator('.options button:disabled').count(), 4);
    assert.equal(await page.locator('.vp-toggle').count(), 0);
  }
  for (const language of ['en', 'ta']) {
    await open('g12-ch11-ex11.6-q20', language);
    assert.equal(await page.locator('.options button:disabled').count(), 4);
    assert.equal(await page.locator('.vp-toggle').count(), 0);
  }
  await open('g12-ch10-ex10.2-q2', 'ta');
  assert(await page.locator('.assessment-hold').isVisible());
  assert.equal(await page.locator('.vp-toggle').count(), 0);
  await page.locator('#language').tap();
  assert.equal(await page.locator('.assessment-hold').count(), 0);
  await page.locator('.vp-toggle [data-mode="exam"]').waitFor();
  await open('g12-ch12-ex12.2-q3-iii', 'ta');
  await page.locator('.vp-toggle [data-mode="exam"]').waitFor();
  await page.locator('#language').tap();
  assert(await page.locator('.assessment-hold').isVisible());
  assert.equal(await page.locator('.vp-toggle').count(), 0);
  for (const [route, language, correctIndex] of [
    ['g12-ch3-ex3.7-q6', 'en', 3],
    ['g12-ch3-ex3.7-q6', 'ta', 3],
    ['g12-ch5-ex5.6-q14', 'ta', 2],
  ]) {
    await open(route, language);
    await page.locator('.assessment-note').waitFor();
    const choice = page.locator('.options button').nth(correctIndex);
    await choice.tap();
    assert.equal(await choice.getAttribute('class'), 'good');
  }
  for (const language of ['en', 'ta']) {
    await open('g12-ch12-ex12.2-q4-iii', language);
    await page.locator('.assessment-note').waitFor();
    await page.locator('.vp-toggle [data-mode="exam"]').waitFor();
  }
  await checkWorkedExampleScoring(page, origin, teacher);
  await open('g12-ch12-ex12.3-q7');
  const correctChoice = page.locator('.options button').nth(2);
  await correctChoice.tap();
  assert.equal(await correctChoice.getAttribute('aria-pressed'), 'true');
  assert.equal(await correctChoice.getAttribute('class'), 'good');
  const hasSocratesOverlay = await page.evaluate(() => Boolean(window.SocratesGrade12?.['g12-ch12-ex12.3-q7']));
  const detailedControl = page.locator(hasSocratesOverlay ? '.vp-toggle [data-mode="detailed"]' : '#deep summary');
  const detailedPanel = page.locator(hasSocratesOverlay ? '.vp-panel[data-mode="detailed"]' : '#deep[open]');
  await detailedControl.tap();
  await detailedPanel.waitFor();
  assert(await detailedPanel.locator('.katex').count(), 'Missing detailed solution math');
  await page.locator('#language').tap();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
  await detailedPanel.waitFor();
  assert(await detailedPanel.innerText().then(content => /[\u0B80-\u0BFF]/u.test(content)));
  assert(await page.locator('.quick').innerText().then(content => /[\u0B80-\u0BFF]/u.test(content)));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await page.locator('.nav-top .next').tap();
  await page.locator('main[data-route="g12-ch12-ex12.3-q8"] .answer').waitFor();
  await page.locator('a[href="#chapter-12"]').tap();
  await page.locator('main[data-route="chapter-12"] a[href="#ex-12.3"]').waitFor();
}

export async function checkWorkedExampleScoring(page, origin, teacher=false) {
  const preview = new URL('/site/g12-preview/'+(teacher?'teacher/':''), origin).href;
  for (const language of ['en', 'ta']) {
    for (const [id, held] of [
      ['g12-ch11-example-11.20', language === 'en'],
      ['g12-ch11-example-11.22', true],
      ['g12-ch12-example-12.11', false],
    ]) {
      await page.goto(`${preview}?lang=${language}#${id}`);
      const question = page.locator(`main[data-route="${id}"]`);
      const answer = question.locator('.answer');
      await answer.waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'), language);
      assert.equal(await question.locator('.assessment-hold').count(), Number(held));
      if (held) {
        assert.equal(await question.locator('.vp-toggle').count(), 0);
        const openExplanation = question.locator('#deep[open]');
        if (!await openExplanation.count()) await question.locator('#deep > summary').tap();
        await openExplanation.waitFor();
      } else {
        await question.locator('.vp-toggle [data-mode="exam"]').tap();
        assert.equal(await question.locator('.vp-panel').getAttribute('data-total'), '3');
        assert.equal(await question.locator('.vp-mark').count(), 3);
        await question.locator('.vp-toggle [data-mode="detailed"]').tap();
        assert.equal(await question.locator('.vp-panel').getAttribute('data-mode'), 'detailed');
        assert.equal(await question.locator('.vp-mark').count(), 0);
      }
      if (id.endsWith('12.11')) {
        assert.equal((await answer.innerText()).includes('(5)'), language === 'ta');
      }
      assert.equal(await question.locator('.katex-error').count(), 0);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    }
  }
}

export async function checkPublicEntry(page, origin, lang) {
  const base = origin + '/site/g12-preview/';
  const response = await page.goto(base + '?lang=' + lang + '#home');
  assert.equal(response.status(), 200);
  assert.equal(response.headers()['x-g12-access-mode'], 'PUBLIC');
  await page.locator('a[href="#chapter-1"]').waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), lang);
  assert(await page.locator('#preview-bar').isHidden(), 'Public students should not see the preview banner');
  assert.equal(await page.locator('#unlockForm, #lock-preview:visible').count(), 0);
  const questions = await page.request.get(base + 'questions.json');
  assert.equal(questions.headers()['x-g12-access-mode'], 'PUBLIC');
  const rows = await questions.json();
  assert(rows.some(q => q.id === 'g12-ch1-ex1.1-q1-i'));
  assert.equal(rows.filter(q => q.chapter === 2).length, 148);
  assert(rows.every(q => [1, 2, 3, 4, 5, 6].includes(q.chapter)));
  assert.deepEqual([3,4,5,6].map(n=>rows.filter(q=>q.chapter===n).length),[86,110,134,158]);
  for (const n of [3,4,5,6]) {
    await page.locator('a[href="#chapter-'+n+'"]').click();
    const hub=page.locator('main[data-route="chapter-'+n+'"] .study-paths');
    await hub.waitFor();
    assert.deepEqual(await hub.locator('a').evaluateAll(nodes=>nodes.map(a=>a.hash)),
      ['#library-'+n+'/definitions','#library-'+n+'/formulas','#library-'+n+'/theorems',
       '#examples-'+n,'#library-'+n+'/exercises','#practice/'+n]);
    await hub.locator('a').nth(2).click();
    await page.locator('.glee-row').first().click();
    const proof = page.locator('details.glee-proof-section');
    assert.equal(await proof.evaluate(node => node.open), false);
    await proof.locator(':scope > summary').click();
    await proof.locator('[data-proof-panel="exam"]').waitFor();
    await page.locator('[data-proof-mode="detailed"]').click();
    await page.locator('[data-proof-panel="detailed"]').waitFor();
    assert.equal(await page.locator('input[type=password],.katex-error').count(),0);
    await page.locator('.brand[href="#home"]').click();
    await page.locator('.chapter-hub-card').first().waitFor();
  }
  await page.locator('a[href="#chapter-7"]').click();
  await page.locator('#review-key').waitFor();
  await page.locator('#review-dialog footer button[type=button]').click();
  await page.locator('.chapter-hub-card').first().waitFor();
  await page.locator('a[href="#chapter-2"]').click();
  await page.locator('main[data-route="chapter-2"] a[href="#library-2/exercises"]').click();
  await page.locator('main[data-route="library-2/exercises"] a[href="#ex-2.7"]').click();
  await page.locator('.exercise-grid a[href="#g12-ch2-ex2.7-q1-i"]').click();
  await page.locator('.case-links a[href="#g12-ch2-ex2.7-q1-iv"]').click();
  await page.locator('.vp-toggle [data-mode="detailed"]').click();
  const equations = page.locator('.vp-panel [data-solution-step="3"] .formula');
  await equations.first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  assert(await equations.evaluateAll(nodes => nodes.length >= 5 && nodes.every(e => e.scrollHeight <= e.clientHeight)));
  assert.equal(await page.locator('input[type=password]').count(), 0);
  await page.goto(base + '?lang=' + lang + '#home');
  await page.locator('a[href="#chapter-1"]').click();
  const chapter = page.locator('main[data-route="chapter-1"]');
  const concepts = chapter.locator('a[href="#concepts-1"]');
  await chapter.locator('a[href="#library-1/formulas"]').waitFor();
  assert.equal(await concepts.count(), 0);
  await chapter.locator('a[href="#library-1/theorems"]').click();
  await page.locator('a[href="#library-1/theorems/1.1"]').click();
  await page.locator('.book-paper section:nth-child(2) math').first().waitFor();
  // Keep the existing security check on the protected legacy route.
  await page.goto(base + '#concepts-1');
  await page.locator('#review-key').waitFor();
  assert.equal((await page.request.get(base+'teacher/questions.json')).status(),401);
  await page.locator('#review-dialog footer button[type=button]').click();
  await page.locator('.chapter-hub-card').first().waitFor();
  await page.goto(base + '?lang=' + lang + '#g12-ch1-ex1.1-q1-i');
  await page.locator('.answer .katex').first().waitFor();
  await page.reload();
  await page.locator('main[data-route="g12-ch1-ex1.1-q1-i"] .answer').waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), lang);
  assert(await page.locator('#preview-bar').isHidden(), 'The preview banner should stay hidden after public reload');
  assert.equal(await page.locator('#lock-preview:visible, input[type=password]').count(), 0);
  assert(!(await page.context().cookies()).some(cookie => cookie.name === 'samacheer_g12_session'));
  await page.locator('#site-home').click();
  await page.locator('.discover-home-classes').waitFor();
}

async function checkSocratesRoutes(page, origin) {
  const routes = [
    {route: 'complex-lab-0', stage: 'plane', graph: 'argand', clip: '001'},
    {route: 'concept/g12-ch3-polynomial-roots', stage: 'worked', graph: 'cubic', clip: '014'},
  ];
  for (const {route, stage, graph, clip} of routes) {
    const url = new URL('/site/g12-preview/?lang=en#' + route, origin);
    assert.equal((await page.goto(url.href)).status(), 200);
    const lesson = page.locator('main .socrates-path');
    await lesson.waitFor();
    assert.equal(await page.locator('main').getAttribute('data-route'), route);
    const enabled=await page.evaluate(()=>window.TriggleFeatureFlags?.learnThroughVisuals===true);
    if(enabled) assert.equal(await lesson.locator('[data-lesson]').getAttribute('data-lesson'), clip);
    else assert.equal(await lesson.locator('[data-lesson], [data-stage="video"], .prism-progress, .prism-count').count(),0);
    assert.equal(await lesson.locator('video').count(), 0);
    await lesson.locator(`[data-stage="${stage}"] summary`).tap();
    await lesson.locator(`[data-graph="${graph}"]`).waitFor();
    assert(await lesson.locator('.katex').count());
    assert.equal(await lesson.locator('.katex-error').count(), 0);
    await page.locator('#language').tap();
    assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
    await lesson.locator(`[data-graph="${graph}"]`).waitFor();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  console.log(`PASS both released Socrates concept routes in English and Tamil on ${origin}`);
}

async function verifyLive() {
  const code = process.env.G12_ACCESS_CODE;
  const mode = (process.env.G12_ACCESS_MODE || 'LOCKED').trim().toUpperCase();
  delete process.env.G12_ACCESS_CODE;
  if (mode !== 'PUBLIC') assert(code, 'Missing reviewer authorization for live browser check');
  const options = launchOptions();
  const browser = await chromium.launch(options.executablePath ? options : { ...options, channel: 'chromium' });
  try {
    for (const origin of ['https://samacheermaths.in', 'https://triggle-direct.pages.dev']) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
      });
      try {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        if (mode === 'PUBLIC') {
          for (const lang of ['en', 'ta']) {
            await page.goto(origin + '/site/?lang=' + lang);
            const card = page.locator('.discover-grade-12');
            assert.equal(await card.locator('.home-grade-label').innerText(), lang === 'ta' ? 'வகுப்பு 12' : 'Class 12');
            assert.match(await card.locator('.home-chapter-count').innerText(), /^12 /);
            await card.click();
            await page.locator('.chapter-hub-card').first().waitFor();
            await checkPublicEntry(page, origin, lang);
          }
          await checkComplexSolutions(page, origin+'/site/g12-preview/');
          const result=await context.request.post(origin+'/site/g12-preview/__auth/unlock',{
            data:{code:process.env.GRADE12_REVIEW_PASSWORD},
            headers:{Origin:origin,'X-Requested-With':'samacheer-g12-gate'}
          });
          assert.equal(result.status(),200);
          await checkFinalStudyRoutes(page, origin, true);
          await page.goto(origin+'/site/g12-preview/teacher/#concepts-1');
          await page.locator('a[href="#workshop"]').click();
          await page.locator('main[data-route="workshop"]').waitFor();
          await page.locator('.review-exit').click();
          await page.waitForURL(origin+'/site/g12-preview/#home');
          assert.equal((await context.request.get(origin+'/site/g12-preview/teacher/questions.json')).status(),401);
          if (process.env.G12_SOCRATES_RELEASE === 'RELEASED') await checkSocratesRoutes(page, origin);
          assert.deepEqual(errors, []);
          console.log(`PASS anonymous bilingual reader, deep links, study routes and return home on ${origin}`);
          continue;
        }
        const login = await context.request.post(origin + '/site/g12-preview/__auth/unlock', {
          data: { code },
          headers: { Origin: origin, 'X-Requested-With': 'samacheer-g12-gate' },
          timeout: 15000,
        }).catch(() => null);
        assert.equal(login?.status(), 200, 'Protected reader login request failed');
        await checkFinalStudyRoutes(page, origin);
        if (process.env.G12_SOCRATES_RELEASE === 'RELEASED') await checkSocratesRoutes(page, origin);
        await page.locator('#lock-preview').tap();
        await page.locator('#unlockForm').waitFor();
        assert.equal((await context.request.get(origin + '/site/g12-preview/questions.json')).status(), 401);
        assert.deepEqual(errors, []);
        console.log(`PASS protected mobile lesson routes, language switch, navigation and logout on ${origin}`);
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await verifyLive();
}
