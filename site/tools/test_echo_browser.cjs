'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');
const { server, launchOptions } = require('./dashboard_test_support.cjs');

const cases = [
  { grade: 10, id: 'c10-8-example-8-21', rows: [
    ['July 2026 · Supplementary · Q27 · 2 Marks', 'ஜூலை 2026 · துணைத் தேர்வு · வி. 27 · 2 மதிப்பெண்கள்'],
    ['March 2024 · Public Exam · Q27 · 2 Marks', 'மார்ச் 2024 · பொதுத் தேர்வு · வி. 27 · 2 மதிப்பெண்கள்'],
  ] },
  { grade: 10, id: 'c10-2-ex2-10-q9', rows: [
    ['July 2026 · Supplementary · Q4 · 1 Mark', 'ஜூலை 2026 · துணைத் தேர்வு · வி. 4 · 1 மதிப்பெண்'],
    ['March 2025 · Public Exam · Q4 · 1 Mark', 'மார்ச் 2025 · பொதுத் தேர்வு · வி. 4 · 1 மதிப்பெண்'],
  ] },
  { grade: 10, id: 'c10-5-example-5-1', rows: [
    ['July 2026 · Supplementary · Q23 · 2 Marks', 'ஜூலை 2026 · துணைத் தேர்வு · வி. 23 · 2 மதிப்பெண்கள்'],
  ] },
  { grade: 10, id: 'c10-2-example-2-51', rows: [
    ['March 2023 · Public Exam · Q31 · 5 Marks', 'மார்ச் 2023 · பொதுத் தேர்வு · வி. 31 · 5 மதிப்பெண்கள்'],
  ] },
  { grade: 10, id: 'c10-3-ex3-16-q7', rows: [
    ['March 2024 · Public Exam · Q44(a) · 8 Marks', 'மார்ச் 2024 · பொதுத் தேர்வு · வி. 44(a) · 8 மதிப்பெண்கள்'],
  ] },
  { grade: 10, id: 'c10-1-1-5-q8', rows: [
    ['March 2026 · Public Exam · Q30 · 5 Marks · Textbook part (i)', 'மார்ச் 2026 · பொதுத் தேர்வு · வி. 30 · 5 மதிப்பெண்கள் · பாடநூல் பகுதி (i)'],
  ] },
  { grade: 10, id: 'c10-2-ex2-9-q1-vii', rows: [] },
  { grade: 10, id: 'c10-1-ex1-1-q2', rows: [] },
  { grade: 12, id: 'g12-ch2-example-2.7', rows: [
    ['July 2024 · Supplementary · Q21 · 2 Marks', 'ஜூலை 2024 · துணைத் தேர்வு · வி. 21 · 2 மதிப்பெண்கள்'],
    ['March 2023 · Public Exam · Q39 · 3 Marks', 'மார்ச் 2023 · பொதுத் தேர்வு · வி. 39 · 3 மதிப்பெண்கள்'],
  ] },
  { grade: 10, id: 'c10-8-example-8-19', capture: true, rows: [
    ['July 2025 · Supplementary · Q41 · 5 Marks', 'ஜூலை 2025 · துணைத் தேர்வு · வி. 41 · 5 மதிப்பெண்கள்'],
    ['July 2024 · Supplementary · Q41 · 5 Marks', 'ஜூலை 2024 · துணைத் தேர்வு · வி. 41 · 5 மதிப்பெண்கள்'],
  ] },
  { grade: 12, id: 'g12-ch9-example-9.29', capture: true, rows: [
    ['July 2026 · Supplementary · Q28 · 2 Marks', 'ஜூலை 2026 · துணைத் தேர்வு · வி. 28 · 2 மதிப்பெண்கள்'],
    ['June 2025 · Supplementary · Q38 · 3 Marks', 'ஜூன் 2025 · துணைத் தேர்வு · வி. 38 · 3 மதிப்பெண்கள்'],
    ['July 2024 · Supplementary · Q46A · 5 Marks', 'ஜூலை 2024 · துணைத் தேர்வு · வி. 46A · 5 மதிப்பெண்கள்'],
  ] },
  { grade: 10, id: 'c10-3-ex3-15-q4-ii', rows: [
    ['July 2024 · Supplementary · Q44A · 8 Marks', 'ஜூலை 2024 · துணைத் தேர்வு · வி. 44A · 8 மதிப்பெண்கள்'],
  ] },
  { grade: 12, id: 'g12-ch1-ex1.3-q1-ii', rows: [
    ['June 2025 · Supplementary · Q31 · 3 Marks', 'ஜூன் 2025 · துணைத் தேர்வு · வி. 31 · 3 மதிப்பெண்கள்'],
  ] },
  { grade: 12, id: 'g12-ch3-ex3.7-q4', rows: [
    ['March 2024 · Public Exam · Q16 · 1 Mark', 'மார்ச் 2024 · பொதுத் தேர்வு · வி. 16 · 1 மதிப்பெண்'],
    ['May 2022 · Public Exam · Q7 · 1 Mark', 'மே 2022 · பொதுத் தேர்வு · வி. 7 · 1 மதிப்பெண்'],
  ] },
  { grade: 12, id: 'g12-ch7-ex7.1-q3-iii', rows: [
    ['March 2026 · Public Exam · Q47A · 5 Marks', 'மார்ச் 2026 · பொதுத் தேர்வு · வி. 47A · 5 மதிப்பெண்கள்'],
  ] },
  { grade: 12, id: 'g12-ch7-example-7.11', rows: [] },
  { grade: 12, id: 'g12-ch8-ex8.8-q3', rows: [
    ['March 2025 · Public Exam · Q9 · 1 Mark', 'மார்ச் 2025 · பொதுத் தேர்வு · வி. 9 · 1 மதிப்பெண்'],
  ] },
  { grade: 12, id: 'g12-ch12-example-12.7', rows: [
    ['March 2026 · Public Exam · Q39 · 3 Marks · Textbook parts (i), (iii), (iv)',
      'மார்ச் 2026 · பொதுத் தேர்வு · வி. 39 · 3 மதிப்பெண்கள் · பாடநூல் பகுதிகள் (i), (iii), (iv)'],
  ] },
  { grade: 12, id: 'g12-ch2-ex2.9-q21', rows: [
    ['July 2026 · Supplementary · Q2 · 1 Mark', 'ஜூலை 2026 · துணைத் தேர்வு · வி. 2 · 1 மதிப்பெண்'],
  ] },
  { grade: 10, id: 'tn-g10-2026-q01', paper: '2026-mar', rows: [
    ['March 2026 · Public Exam · Q1 · 1 Mark', 'மார்ச் 2026 · பொதுத் தேர்வு · வி. 1 · 1 மதிப்பெண்'],
  ] },
  { grade: 10, id: 'tn-dge-g10-2026-jul-supp-maths-q23', paper: '2026-jul-supp', rows: [
    ['July 2026 · Supplementary · Q23 · 2 Marks', 'ஜூலை 2026 · துணைத் தேர்வு · வி. 23 · 2 மதிப்பெண்கள்'],
  ] },
  { grade: 12, id: 'tn-dge-g12-2023-mar-maths-q39', paper: '2023-mar', rows: [
    ['March 2023 · Public Exam · Q39 · 3 Marks', 'மார்ச் 2023 · பொதுத் தேர்வு · வி. 39 · 3 மதிப்பெண்கள்'],
  ] },
  { grade: 12, id: 'tn-dge-g12-2026-jul-supp-maths-q02', paper: '2026-jul-supp', rows: [
    ['July 2026 · Supplementary · Q2 · 1 Mark', 'ஜூலை 2026 · துணைத் தேர்வு · வி. 2 · 1 மதிப்பெண்'],
  ] },
];

function route({ grade, id, paper }, lang) {
  if (paper) {
    const params = new URLSearchParams({ class: grade, mode: 'public', paper, question: id, answer: '1', lang });
    return '/exam-papers/?' + params;
  }
  return grade === 12 ? '/g12-preview/?lang=' + lang + '#' + id : '/?class=10&lang=' + lang + '&question=' + id;
}

async function checkAnnotation(page, prompt, solution, rows, label) {
  const metadata = page.locator('.exam-metadata');
  if (!rows.length) {
    assert.equal(await metadata.count(), 0, label);
    return;
  }
  await metadata.waitFor();
  assert.deepEqual(await metadata.locator(':scope > div').allTextContents(), rows, label);
  assert.equal(await metadata.locator('h1,h2,h3,a,button,details,summary,ul,ol,li,[tabindex],[role=button],[role=link]').count(), 0, label);
  const styles = await metadata.evaluate((node, { prompt, solution }) => {
    const css = getComputedStyle(node);
    const bounds = node.getBoundingClientRect();
    return {
      betweenPromptAndSolution: document.querySelector(prompt).getBoundingClientRect().bottom <= bounds.top + 1 &&
        bounds.bottom <= document.querySelector(solution).getBoundingClientRect().top + 1,
      fits: node.scrollWidth <= node.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1,
      font: parseFloat(css.fontSize),
      weight: css.fontWeight,
      decoration: css.textDecorationLine,
      tabIndex: node.tabIndex,
    };
  }, { prompt, solution });
  assert(styles.betweenPromptAndSolution, 'Question → exam metadata → solution / ' + label);
  assert(styles.fits, 'No horizontal overflow / ' + label);
  assert(styles.font >= 12 && styles.font <= 14, label);
  assert.equal(styles.weight, '550', label);
  assert.equal(styles.decoration, 'none', label);
  assert.equal(styles.tabIndex, -1, label);
}

async function checkDuplicateAndIncompleteRows(page) {
  const result = await page.evaluate(() => {
    const { byItem, sessions } = window.TriggleEchoIndex;
    const july = '2026-jul-supp';
    const march = '2026-mar';
    const another = march + '-fixture';
    const invalid = '2026-dec-fixture';
    sessions['10/' + another] = [...sessions['10/' + march]];
    sessions['10/' + invalid] = ['fixture', '', '', 'unknown'];
    byItem.fixture = [
      ['a', march, 'EXACT', '27', '', 2],
      ['a-again', march, 'EXACT', '27', 'i', 2],
      ['b', march, 'EXACT', '28', '', 2],
      ['c', another, 'EXACT', '27', '', 2],
      ['d', july, 'EXACT', '27', '', 2],
      ['e', july, 'VARIANT', '29', '', 2],
      ['f', 'missing', 'EXACT', '30', '', 2],
      ['g', july, 'EXACT', '31', '', null],
      ['h', july, 'EXACT', null, '', 2],
      ['i', invalid, 'EXACT', '32', '', 2],
    ];
    byItem.incomplete = [['g', july, 'EXACT', '31', '', null]];
    const { render, renderPaper } = window.TriggleEcho;
    const rows = [...render('fixture', 10, 'en').children].map(row => row.textContent);
    const long = renderPaper({ number: '47A(viii)', marks: 8 }, {
      session: { code: 'MAR', ta: 'மார்ச் 2026 ' + 'தமிழ்மொழியில்நீண்டதேர்வுமாதத்திற்கானசோதனை'.repeat(3) },
    }, 'ta');
    document.getElementById('questionText').after(long);
    const row = long.firstElementChild;
    return {
      rows, missing: render('incomplete', 10, 'en') === null,
      wrapped: row.offsetHeight > parseFloat(getComputedStyle(row).lineHeight),
      fits: row.scrollWidth <= row.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1,
    };
  });
  assert.deepEqual(result, {
    rows: [
      'July 2026 · Supplementary · Q27 · 2 Marks',
      'March 2026 · Public Exam · Q27 · 2 Marks',
      'March 2026 · Public Exam · Q28 · 2 Marks',
    ],
    missing: true, wrapped: true, fits: true,
  });
}

async function checkViewport(browser, base, width, lang) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, serviceWorkers: 'block' });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const test of cases) {
      const { grade, id, paper, capture } = test;
      const prompt = paper ? '.ep-question-text' : grade === 12 ? '.prompt' : '#questionText';
      const solution = paper ? '#epSolution' : grade === 12 ? '.quick' : '#stepsRegion';
      await page.goto(base + route(test, lang));
      await page.locator(prompt).waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      if (paper) {
        assert.equal(await page.locator('.ep-lesson').getAttribute('data-question-id'), id);
        await page.locator(solution).waitFor();
      } else if (grade === 10) {
        await page.waitForFunction(() => window.TriggleEcho && !document.body.classList.contains('ver-starting'));
      }
      await checkAnnotation(page, prompt, solution, test.rows.map(row => row[lang === 'ta' ? 1 : 0]), id + ' / ' + width + ' / ' + lang);
      assert.equal(await page.locator('.katex-error').count(), 0, id);
      if (capture && width === 390 && process.env.ECHO_SCREENSHOTS) {
        await fs.mkdir(process.env.ECHO_SCREENSHOTS, { recursive: true });
        await page.locator('.exam-metadata').scrollIntoViewIfNeeded();
        await page.screenshot({ path: path.join(process.env.ECHO_SCREENSHOTS, `g${grade}-${lang}.png`) });
      }
      if (id === 'g12-ch2-example-2.7') {
        assert(await page.locator('.quick .katex').count(), 'Grade 12 worked mathematics remains typeset');
        const detailed = page.locator('.vp-toggle [data-mode="detailed"]');
        if (await detailed.count()) {
          await detailed.click();
          assert.equal(await page.locator('.vp-panel').getAttribute('data-mode'), 'detailed');
        } else {
          const fallback = page.locator('#deep');
          assert.equal(await fallback.count(), 1, 'Grade 12 detailed solution is available');
          await fallback.locator('summary').click();
          assert(await fallback.evaluate(node => node.open), 'Grade 12 detailed solution opens');
        }
      }
      if (id === 'c10-8-example-8-21') {
        assert(await page.locator('#stepsList .katex').count(), 'Grade 10 worked mathematics remains typeset');
        if (width === 390) {
          await page.locator('#next').click();
          assert.equal(new URL(page.url()).searchParams.get('question'), 'c10-8-example-8-22');
          await page.locator('.exam-metadata > div').waitFor();
          await page.goBack();
          await page.locator('.exam-metadata > div').nth(1).waitFor();
        }
      }
    }
    if (width === 320 && lang === 'ta') {
      await page.goto(base + route(cases.find(test => test.id === 'c10-1-ex1-1-q2'), lang));
      await page.waitForFunction(() => window.TriggleEcho && !document.body.classList.contains('ver-starting'));
      await checkDuplicateAndIncompleteRows(page);
    }
    assert.deepEqual(errors, []);
    console.log('PASS exam metadata · ' + width + 'px · ' + lang);
  } finally {
    await context.close();
  }
}

async function main() {
  const root = path.resolve(__dirname, '../..');
  const stage = await fs.mkdtemp(path.join(os.tmpdir(), 'imprint-readers-'));
  let browser, host;
  try {
    for (const entry of await fs.readdir(path.join(root, 'site'))) {
      if (entry !== 'g12-preview') await fs.symlink(path.join(root, 'site', entry), path.join(stage, entry));
    }
    execFileSync('python3', [path.join(root, 'development/g12/build.py'), '--curriculum-check', path.join(stage, 'g12-preview')]);
    host = await server(stage);
    browser = await chromium.launch(launchOptions());
    for (const width of [320, 360, 375, 390, 412, 768, 1440]) {
      for (const lang of ['en', 'ta']) await checkViewport(browser, host.base, width, lang);
    }
  } finally {
    if (browser) await browser.close();
    if (host) await host.close();
    await fs.rm(stage, { recursive: true, force: true });
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
