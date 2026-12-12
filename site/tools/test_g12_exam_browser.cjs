'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require('playwright');
const { server, launchOptions } = require('./dashboard_test_support.cjs');
const source = path.resolve(__dirname, '..');
const repo = path.dirname(source);
const exam = 'exam-papers/';
const inventory = require('../../docs/exam-intelligence/v3/EXAM_SOURCE_INVENTORY.json');
const textbookMatches = require('../../docs/exam-intelligence/v3/VERIFIED_TEXTBOOK_MAPPINGS.json').questions;
const pilot = require('../../docs/exam-intelligence/v3/MARCH_2026_WORKING.json');
const earlier = require('../../docs/exam-intelligence/v3/EARLIER_PAPERS_WORKING.json');
const suppWorkingPath = path.join(repo, 'docs/exam-intelligence/v3/SUPPLEMENTARY_PAPERS_WORKING.json');
const suppWorking = require('node:fs').existsSync(suppWorkingPath) ? require(suppWorkingPath).records : {};
const working = { ...pilot.records, ...earlier.records, ...suppWorking };
const pdfLinks = require('../exam-papers/pdf-links.js');
const { checkSupplementarySession } = require('./exam_supplementary_test_support.cjs');
const publicManifest = require('../exam-papers/g12/manifest.json');
const widths = [320, 360, 390, 412, 768, 1280];
const releaseLevels = {};
const aliases = { easy: 'easy', moderate: 'medium', challenging: 'hard' };
const overrides = JSON.parse(require('node:fs').readFileSync(path.join(source, exam, 'spectrum-levels.js'), 'utf8')
  .split('Object.freeze(')[1].trim().slice(0, -2));
for (const paper of publicManifest.papers) {
  const session = paper.id.replace(/^tn-dge-g12-/, '').replace(/-maths$/, '');
  for (const row of require(`../exam-papers/g12/${session}.json`).index.questions) {
    releaseLevels[row.id] = Object.hasOwn(overrides, row.id) ? overrides[row.id] : aliases[row.difficulty];
  }
}

function route(base, values = {}) {
  return base + '?' + new URLSearchParams({ class: '12', mode: 'public', lang: 'en', ...values });
}

async function fits(page, label) {
  await page.evaluate(() => document.fonts.ready);
  const sizes = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  assert(sizes[0] <= sizes[1] + 1, `${label}: ${sizes.join(' > ')}`);
}

function answerKeyFor(paper, lang) {
  return paper.answerKey?.[lang] || paper.answerKey?.en || paper.answerKey?.ta;
}

async function checkAnswerKey(scope, paper, lang) {
  const entry = answerKeyFor(paper, lang);
  const key = scope.locator('a[data-answer-key]');
  assert.equal(await key.count(), Number(Boolean(entry)), `${paper.id} ${lang}: answer-key availability`);
  assert.equal(await scope.locator('[data-answer-key-guide], [data-answer-key-note], .ep-key-help, .ep-key-note').count(), 0,
    `${paper.id} ${lang}: no booklet guide or explanatory block`);
  assert.equal(await scope.locator('a[href*="g12-2026-mar-booklet-m.pdf"]').count(), 0,
    `${paper.id} ${lang}: archived guide is not linked`);
  assert.doesNotMatch(await scope.innerText(), /Booklet M guide|Independent numbering guide|M வகை எண் வழிகாட்டி|தனியாகத் தயாரிக்கப்பட்ட வழிகாட்டி/,
    `${paper.id} ${lang}: removed guide copy must not appear`);
  if (!entry) return;
  assert.equal(await key.getAttribute('href'), entry.url, `${paper.id} ${lang}: matching source PDF`);
  assert.equal(await key.isVisible(), true, `${paper.id} ${lang}: answer-key link is visible`);
  const medium = entry.medium || (paper.answerKey[lang] ? lang : paper.answerKey.en ? 'en' : 'ta');
  const label = entry.unofficial
    ? (lang === 'ta' ? 'விடைக்குறிப்பு (அதிகாரப்பூர்வமற்றது)' : 'Answer key (Unofficial)')
    : (lang === 'ta' ? 'விடைக்குறிப்பு' : 'Answer key');
  const mediumLabel = lang === 'ta' ? { en: 'ஆங்கிலம்', ta: 'தமிழ்' } : { en: 'English', ta: 'Tamil' };
  assert.equal(await key.locator('.ep-card-key-label').innerText(),
    medium === lang ? label : `${label} · ${mediumLabel[medium]}`, `${paper.id} ${lang}: truthful PDF language label`);
  if (entry.unofficial) {
    assert.equal(await key.getAttribute('data-answer-key-official'), null, `${paper.id}: independent key has no Official badge`);
    assert.equal(await key.locator('.ep-card-key-meta').count(), 0, `${paper.id}: no extra description on the independent key`);
    assert.equal(await key.getAttribute('target'), '_blank');
    assert.equal(await key.getAttribute('download'), null);
    assert((await key.getAttribute('aria-label')).startsWith(label), `${paper.id} ${lang}: accessible unofficial label`);
    return;
  }
  if (entry.sourceType === 'public-mirror') {
    assert.equal(await key.getAttribute('data-answer-key-official'), null, `${paper.id}: mirror has no Official badge`);
    assert.doesNotMatch(await key.innerText(), /Official|அதிகாரப்பூர்வம்/, `${paper.id}: mirror is not presented as government-hosted`);
    assert.match(await key.locator('.ep-card-key-meta').innerText(), lang === 'ta' ? /இணையக் காப்பக நகல்/ : /Mirror copy/);
  }
  const sourceLabel = entry.sourceType === 'public-mirror'
    ? `${entry.publisher} · ${lang === 'ta' ? 'இணையக் காப்பக நகல்' : 'Mirror copy'}`
    : entry.official ? `${lang === 'ta' ? 'அதிகாரப்பூர்வம்' : 'Official'} · ${entry.publisher}` : entry.publisher;
  const meta = entry.bookletCodes
    ? `${sourceLabel} · ${lang === 'ta' ? 'குறியீடுகள்' : 'Codes'} ${entry.bookletCodes.join('/')}` : sourceLabel;
  assert.equal(await key.locator('.ep-card-key-meta').innerText(), meta,
    `${paper.id} ${lang}: compact source and booklet-code attribution`);
  assert((await key.getAttribute('aria-label')).includes(meta), `${paper.id} ${lang}: accessible source attribution`);
  assert.equal(await key.getAttribute('aria-describedby'), null, `${paper.id} ${lang}: no removed guide description`);
}

async function checkPublic(base, browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const loaded = [];
  page.on('request', request => {
    if (request.url().includes('/g12/')) loaded.push(new URL(request.url()).pathname);
  });
  await page.goto(base + '?class=12&lang=ta&view=chapters&chapter=3&marks=3&year=2026');
  await page.locator('.ep-card').first().waitFor();
  assert.deepEqual(Object.fromEntries(new URL(page.url()).searchParams), {lang:'ta',class:'12',mode:'public'});
  assert.equal(await page.locator('#epPathways,.discover-chapter').count(), 0);
  await page.reload();
  await page.locator('.ep-card').first().waitFor();
  await page.goto(base + '?lang=en');
  await page.locator('.ep-card').first().waitFor();
  assert.equal(await page.locator('#epHeading').innerText(), '10th Public Exam Papers');
  assert.equal(await page.locator('#epTabG12').isVisible(), false, 'Public overview uses Home for grade navigation');
  assert.equal(await page.locator('#epHomeLink').getAttribute('href'), '../index.html?lang=en');
  await page.goto(base + '?class=12&lang=en');
  await page.locator('.ep-card').first().waitFor();
  assert.equal(new URL(page.url()).searchParams.get('mode'), 'public');
  assert.equal(await page.locator('#epHeading').innerText(), '12th Public Exam Papers');
  await page.goBack();
  await page.locator('.ep-card').first().waitFor();
  assert.equal(new URL(page.url()).searchParams.get('class'), null);

  loaded.length = 0;
  await page.goto(route(base));
  await page.locator('.ep-card').first().waitFor();
  assert.deepEqual(await page.locator('.ep-card').evaluateAll(cards => cards.map(card => Number(card.dataset.year))),
    publicManifest.papers.map(paper => paper.year));
  assert.deepEqual(loaded, ['/exam-papers/g12/manifest.json'], 'Do not load paper or chapter packs on the landing page');
  const g12WithKeys = publicManifest.papers.filter(paper => paper.answerKey);
  assert.equal(await page.locator('.ep-card a:not([download]):not([data-answer-key])').count(), 0,
    'Only PDF downloads and verified answer-key sources appear on paper cards');
  assert.equal(await page.locator('.ep-card a[data-answer-key]').count(), g12WithKeys.length,
    'Verified answer keys appear only on papers with verified sources');
  assert.deepEqual(await page.locator('.ep-card a[data-answer-key]').evaluateAll(links => links.map(link => link.href)),
    g12WithKeys.map(paper => new URL(answerKeyFor(paper, 'en').url, page.url()).href));
  assert.equal(await page.locator('.ep-card a[download]').count(), publicManifest.papers.length, 'Paper cards offer Mathematics-only PDF downloads');
  assert.equal(await page.locator('.ep-card > :not(h2, .ep-card-actions)').count(), 0);
  for (const [index, paper] of publicManifest.papers.entries()) {
    await checkAnswerKey(page.locator('.ep-card').nth(index), paper, 'en');
  }

  const questionBundles = {};
  for (const paper of publicManifest.papers) {
    if (paper.pdfOnly) continue;
    const session = paper.id.replace(/^tn-dge-g12-/, '').replace(/-maths$/, '');
    Object.assign(questionBundles, require(`../../docs/exam-intelligence/v3/questions/${session}.json`).questions);
  }

  for (const localPaper of publicManifest.papers.filter(p => p.pdfOnly)) {
    const session = localPaper.id.replace(/^tn-dge-g12-/, '').replace(/-maths$/, '');
    await page.goto(route(base, { paper: session }));
    const downloadLink = page.locator('.ep-paper-detail a[download]');
    await downloadLink.waitFor();
    await checkAnswerKey(page.locator('.ep-paper-detail'), localPaper, 'en');
    assert.equal(await downloadLink.getAttribute('href'), pdfLinks.href(localPaper));
    assert.equal(await downloadLink.getAttribute('download'), pdfLinks.filename(localPaper));
    const downloadReady = page.waitForEvent('download');
    await downloadLink.click();
    const download = await downloadReady;
    const downloadedBytes = await fs.readFile(await download.path());
    assert.equal(downloadedBytes.length, localPaper.mathsOnlyPdf.fileSizeBytes);
    assert.equal(crypto.createHash('sha256').update(downloadedBytes).digest('hex'), localPaper.mathsOnlyPdf.sha256);
    assert.match(await page.locator('main').innerText(), /Answers not yet available/);
  }

  for (const paper of inventory.papers) {
    const session = paper.id.replace('tn-dge-g12-', '').replace('-maths', '');
    await page.goto(route(base, { paper: session }));
    const links = page.locator('.ep-question-link');
    await links.first().waitFor();
    assert.equal(await links.count(), paper.totals.selectableRecords);
    assert.deepEqual(await links.evaluateAll(anchors => anchors.map(anchor => anchor.dataset.examId)),
      paper.records.map(record => record.id));
    const localPaper = publicManifest.papers.find(row => row.id === paper.id);
    assert.equal(await page.locator('.ep-paper-detail[open]').count(), 0, 'Paper details collapsed by default');
    await page.locator('.ep-paper-detail summary').click();
    await checkAnswerKey(page.locator('.ep-paper-detail'), localPaper, 'en');
    const downloadLink = page.locator('.ep-paper-detail a[download]');
    assert.equal(await downloadLink.getAttribute('href'), pdfLinks.href(localPaper));
    assert.equal(await downloadLink.getAttribute('download'), pdfLinks.filename(localPaper));
    assert.equal(await downloadLink.getAttribute('target'), null, 'Maths paper download stays in the reader');
    const downloadReady = page.waitForEvent('download');
    await downloadLink.click();
    const download = await downloadReady;
    assert.equal(download.suggestedFilename(), pdfLinks.filename(localPaper));
    assert.equal(download.url(), new URL(pdfLinks.href(localPaper), base).href);
    const downloadedBytes = await fs.readFile(await download.path());
    assert.equal(downloadedBytes.length, localPaper.mathsOnlyPdf.fileSizeBytes);
    assert.equal(crypto.createHash('sha256').update(downloadedBytes).digest('hex'), localPaper.mathsOnlyPdf.sha256,
      'Class 12 download must be the verified Mathematics extract');
    assert.match(await page.locator('main').innerText(), /54 selectable questions · \d+ tasks · 54 worked answers/);
    assert.equal(await links.locator('.g12-question-icon').count(), 54, `${session}: chapter icons`);
    assert.deepEqual(await links.evaluateAll(anchors => anchors.map(anchor =>
      anchor.querySelector('.g12-difficulty')?.dataset.level ?? null)), paper.records.map(row => releaseLevels[row.id]));
    const previewTexts = await links.locator('.ep-preview').allInnerTexts();
    assert(previewTexts.every(txt => !/Read Question \d+ in the official paper/.test(txt)),
      `${session}: no PDF-only placeholder previews`);
  }

  if (process.env.EXAM_DOWNLOAD_SCREENSHOTS) {
    await fs.mkdir(process.env.EXAM_DOWNLOAD_SCREENSHOTS, { recursive: true });
    await page.setViewportSize({ width: 390, height: 844 });
    for (const lang of ['en', 'ta']) {
      await page.goto(route(base, { lang }));
      await page.locator('.ep-card').first().waitFor();
      await page.screenshot({ path: path.join(process.env.EXAM_DOWNLOAD_SCREENSHOTS, `g12-${lang}.png`), fullPage: true });
    }
  }

  // Verify Grade 10-style reading flow: complete question -> default-visible worked answer -> clear final answer,
  // collapsed-by-default hint, honest AI-validated note, collapse/expand toggle, textbook link, language switch, filters and no resume action
  await page.goto(route(base, { paper: '2026-mar' }));
  await page.locator('.ep-question-link').first().waitFor();
  const exact = page.locator('[data-exam-id="tn-dge-g12-2026-mar-maths-q32"]');
  await exact.click();
  await page.locator('.ep-lesson').waitFor();
  await page.locator('#epSolution .katex').first().waitFor();
  assert.equal(await page.locator('.ep-question-text .ep-prompt').isVisible(), true, 'Complete question visible');
  assert.equal(await page.locator('#epSolution').isVisible(), true, 'Worked answer visible by default');
  assert.equal(await page.locator('#epReveal').getAttribute('aria-expanded'), 'true', 'Toggle reflects default-open solution');
  const firstPaper = publicManifest.papers.find(row => row.year === 2026);
  const firstRecord = inventory.papers.find(row => row.year === 2026).records.find(row => row.id === 'tn-dge-g12-2026-mar-maths-q32');
  assert.equal(await page.locator('.ep-source a').first().getAttribute('href'),
    pdfLinks.href(firstPaper, firstRecord.pdfPages[0]), 'Question source opens the same question inside the Mathematics extract');
  assert.match(await page.locator('.ep-lesson').innerText(), /AI-validated; human teacher review ongoing/);
  assert.doesNotMatch(await page.locator('.ep-lesson').innerText(), /Local review draft/);
  assert.equal(await page.locator('.ep-hint[open]').count(), 0, 'Hints must remain collapsed by default');
  assert.match(await page.getByRole('link', { name: 'Open textbook question' }).getAttribute('href'),
    /#g12-ch3-ex3\.5-q6$/);
  await page.locator('#epLangTa').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
  assert.match(await page.locator('.ep-lesson').innerText(), /செயற்கை நுண்ணறிவு சரிபார்ப்பு முடிந்தது/);
  await page.locator('#epCrumbs a').last().click();
  await exact.waitFor();
  assert.equal(new URL(page.url()).searchParams.get('paper'), '2026-mar');
  await page.goto(route(base, { lang: 'ta' }));
  await page.locator('.ep-card').first().waitFor();
  assert.equal(await page.getByRole('link', { name: 'கடைசியாகப் பார்த்த வினாவைத் தொடரவும்' }).count(), 0);
  assert.equal(await page.locator('.ep-card a:not([download]):not([data-answer-key])').count(), 0);
  assert.deepEqual(await page.locator('.ep-card a[data-answer-key]').evaluateAll(links => links.map(link => link.href)),
    g12WithKeys.map(paper => new URL(answerKeyFor(paper, 'ta').url, page.url()).href));
  assert.equal(await page.locator('.ep-card > :not(h2, .ep-card-actions)').count(), 0);
  for (const [index, paper] of publicManifest.papers.entries()) {
    await checkAnswerKey(page.locator('.ep-card').nth(index), paper, 'ta');
  }
  for (const session of ['2026-mar', '2025-jun-supp', '2024-jul-supp']) {
    const paper = publicManifest.papers.find(row => row.id === `tn-dge-g12-${session}-maths`);
    await page.goto(route(base, { lang: 'ta', paper: session }));
    const details = page.locator('.ep-paper-detail');
    await details.waitFor();
    if (await details.getAttribute('open') === null) await details.locator('summary').click();
    await checkAnswerKey(details, paper, 'ta');
  }
  await page.goto(route(base, { lang: 'en' }));
  await page.locator('.ep-card').first().waitFor();
  assert.equal(await page.getByRole('link', { name: 'Resume last question' }).count(), 0);
  await page.goto(route(base, { lang: 'ta', question: 'tn-dge-g12-2026-mar-maths-q32' }));
  await page.locator('[data-question-id="tn-dge-g12-2026-mar-maths-q32"]').waitFor();
  await page.goto(route(base, { chapter: '13', view: 'chapters' }));
  await page.locator('.ep-card').first().waitFor();

  // Verify conditional qualification banner on a conditional source-exception record
  await page.goto(route(base, { lang: 'en', question: 'tn-dge-g12-2024-mar-maths-q31' }));
  await page.locator('#epSolution .katex').first().waitFor();
  assert.match(await page.locator('.ep-lesson').innerText(), /requires an assumption or a conditional answer/);

  // Responsive checks across all 6 widths at 100% and 200% text scaling in EN & TA
  for (const width of widths) {
    await page.setViewportSize({ width, height: 850 });
    for (const lang of ['en', 'ta']) {
      await page.goto(route(base, { lang, view: 'chapters' }));
      await page.locator('.ep-card').first().waitFor();
      assert.equal(await page.locator('.discover-chapter, #epPathways').count(), 0);
      await fits(page, `chapters ${lang} ${width}`);
      for (const id of ['tn-dge-g12-2026-mar-maths', 'tn-dge-g12-2024-jul-supp-maths', 'tn-dge-g12-2025-jun-supp-maths']) {
        const index = publicManifest.papers.findIndex(paper => paper.id === id);
        await checkAnswerKey(page.locator('.ep-card').nth(index), publicManifest.papers[index], lang);
      }
      await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
      await fits(page, `answer-key cards ${lang} ${width} at 200%`);
      await page.goto(route(base, { lang, question: 'tn-dge-g12-2026-mar-maths-q41-a' }));
      await page.locator('#epSolution .katex').first().waitFor();
      await fits(page, `matrix ${lang} ${width}`);
      await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
      await fits(page, `matrix ${lang} ${width} at 200%`);
    }
  }

  // Full bilingual sweep of all 270 published questions + default-visible worked solutions at 390px
  await page.setViewportSize({ width: 390, height: 850 });
  for (const lang of ['en', 'ta']) {
    const optLabels = lang === 'ta' ? ['அ', 'ஆ', 'இ', 'ஈ'] : ['a', 'b', 'c', 'd'];
    for (const [id, record] of Object.entries(working)) {
      const qdata = questionBundles[id];
      assert(qdata, `Missing transcribed question for ${id}`);
      await page.goto(route(base, { lang, question: id }));
      await page.locator('#epSolution').waitFor();
      assert.equal(await page.locator('.ep-lesson').getAttribute('data-question-id'), id);
      const badge = page.locator('#epHeading .g12-difficulty');
      assert.equal(await page.locator('#epHeading .g12-question-icon').count(), 1, `${id} chapter icon`);
      assert.equal(await badge.count(), Number(Boolean(releaseLevels[id])), `${id} difficulty badge`);
      if (releaseLevels[id]) assert.equal(await badge.getAttribute('data-level'), releaseLevels[id]);
      assert.equal(await page.locator('.ep-question-text .ep-prompt').isVisible(), true, `${id} full question visible`);
      assert.equal(await page.locator('.ep-question-text [data-math-error]').count(), 0, `${id} question math error`);
      assert.equal(await page.locator('#epSolution').isVisible(), true, `${id} solution visible by default`);
      if (qdata.options) {
        assert.equal(await page.locator('.ep-options li').count(), 4, `${id} four MCQ options`);
        if (!record.sourceException) {
          assert((await page.locator('.ep-final h3').innerText()).endsWith(`(${optLabels[qdata.correctOption]})`),
            `${id} final answer shows correct option label`);
        }
      }
      if (qdata.table) {
        assert.equal(await page.locator('.ep-question-text .ep-data-table table').count(), 1, `${id} question table`);
      }
      assert.equal(await page.locator('.ep-hint p').textContent(), record.hint[lang]);
      assert.equal(await page.locator('#epSolution li').count(), record.steps.length);
      assert.equal(await page.locator('#epSolution [data-math-error]').count(), 0, id);
      assert.equal(await page.locator('.ep-final p').textContent(), record.answer[lang]);
      const textbookRoute = page.locator('.ep-lesson .ep-textbook-route');
      const mappings = textbookMatches[id]?.mappings;
      await page.waitForFunction(() => Boolean(window.TriggleEchoIndex));
      if (mappings) await textbookRoute.waitFor({ state: 'attached' });
      assert.equal(await textbookRoute.count(), Number(Boolean(mappings)), `${id} textbook route`);
      if (mappings) {
        assert.deepEqual(await textbookRoute.locator('a.ep-primary').evaluateAll(links => links.map(link => link.getAttribute('href'))),
          mappings.map(({ textbookQuestionId }) => `../g12-preview/?lang=${lang}#${textbookQuestionId}`));
        const notice = lang === 'en' ? /in a different order/ : /விடைத் தேர்வுகளின் வரிசை மாறியுள்ளது/;
        assert.equal(notice.test(await textbookRoute.innerText()), mappings[0].relation === 'same_question_reordered_options');
      }
      assert.equal(await page.locator('.ep-source a[target="_blank"]').count() >= 1, true, `${id} retains secondary official PDF link`);
      await fits(page, `solution ${id} ${lang} at 390px`);
    }
  }

  // DiagramGuard mobile checks for all 7 original published SVG figures (covering 8 records) at 320px & 200%
  await page.setViewportSize({ width: 320, height: 850 });
  const figures = [
    ['tn-dge-g12-2026-mar-maths-q43-b', /logarithm rises/, /மடக்கை வளைவரை/],
    ['tn-dge-g12-2025-mar-maths-q42-b', /shaded region/, /இட எல்லை/],
    ['tn-dge-g12-2022-may-maths-q46-b', /left triangle/, /இடது முக்கோணத்தின்/],
    ['tn-dge-g12-2023-mar-maths-q47-b', /quarter-circle arc/, /கால் வட்ட வில்/],
    ['tn-dge-g12-2024-mar-maths-q46-a', /first quadrant shaded/, /முதல் காற்பகுதி/],
    ['tn-dge-g12-2024-mar-maths-q01', /latus rectum x = 1/, /செவ்வகலத்திற்கும்/],
    ['tn-dge-g12-2025-mar-maths-q47-a', /similar triangles/, /ஒத்த முக்கோணங்களால்/],
  ];
  for (const [question, en, ta] of figures) {
    for (const lang of ['en', 'ta']) {
      await page.goto(route(base, { lang, question }));
      await page.locator('.ep-figure summary').click();
      await page.waitForFunction(() => document.querySelector('.ep-figure img')?.naturalWidth > 0);
      assert.match(await page.locator('.ep-figure img').getAttribute('alt'), lang === 'ta' ? ta : en);
      await fits(page, `${question} diagram ${lang} at 320px`);
      await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
      await fits(page, `${question} diagram ${lang} at 200%`);
    }
  }

  // State persistence (default open, collapse/expand toggle, reload, figure, language), offline in-session navigation, and retry recovery
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto(route(base, { question: 'tn-dge-g12-2026-mar-maths-q43-b' }));
  const reveal = page.locator('#epReveal');
  assert.equal(await reveal.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('#epSolution').isVisible(), true);
  await page.locator('.ep-figure summary').click();
  await page.locator('.ep-figure img').waitFor();
  await page.waitForFunction(() => document.querySelector('.ep-figure img')?.naturalWidth > 0);
  await page.locator('#epLangTa').click();
  assert.equal(await reveal.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('.ep-figure[open]').count(), 1);
  assert.match(await page.locator('.ep-figure img').getAttribute('alt'), /மடக்கை/);
  await reveal.click();
  assert.equal(await reveal.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('#epSolution').isVisible(), false);
  await page.reload();
  await page.locator('#epReveal').waitFor();
  assert.equal(await page.locator('#epReveal').getAttribute('aria-expanded'), 'false');
  await page.locator('#epReveal').click();
  assert.equal(await page.locator('#epReveal').getAttribute('aria-expanded'), 'true');
  await context.setOffline(true);
  await page.locator('.ep-question-nav a[rel=next]').first().click();
  await page.locator('[data-question-id="tn-dge-g12-2026-mar-maths-q44-a"]').waitFor();
  assert.equal(await page.locator('#epSolution').isVisible(), true);
  await page.locator('#epCrumbs a').last().click();
  await page.locator('.ep-question-link').first().waitFor();
  await context.setOffline(false);

  await page.goto(route(base));
  await page.locator('.ep-card').first().waitFor();
  let failed = false;
  await page.route('**/g12/2022-may.json', request => {
    if (failed) return request.continue();
    failed = true;
    return request.abort();
  });
  await page.goto(route(base, { paper: '2022-may' }));
  await page.getByRole('button', { name: 'Try again' }).click();
  await page.locator('.ep-question-link').first().waitFor();
  assert.deepEqual(errors, []);
  await context.close();
}

async function checkHeldSafeguard(base, browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(route(base, { question: 'tn-dge-g12-2026-mar-maths-q01' }));
  await page.locator('.ep-lesson').waitFor();
  assert.match(await page.locator('.ep-lesson').innerText(), /pending review/);
  assert.equal(await page.locator('#epReveal').count(), 0, 'Held or un-cleared records must never expose worked answers');
  await context.close();
}

(async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'triggle-exam-v31-'));
  const publicServer = await server(source);
  let heldServer;
  let browser;
  try {
    for (const entry of ['assets', 'icons']) {
      await fs.symlink(path.join(source, entry), path.join(tmp, entry), 'dir');
    }
    await fs.cp(path.join(source, 'exam-papers'), path.join(tmp, 'exam-papers'), { recursive: true });
    // Build a temporary site where Q01 is held to confirm the per-record clearance safeguard in the UI.
    const ledger = JSON.parse(await fs.readFile(path.join(repo, 'docs/exam-intelligence/v3-1/PUBLICATION_CLEARANCE_LEDGER.json'), 'utf8'));
    ledger.records['tn-dge-g12-2026-mar-maths-q01'].releaseStatus = 'held';
    const heldLedger = path.join(tmp, 'held-clearance.json');
    await fs.writeFile(heldLedger, JSON.stringify(ledger));
    execFileSync('python3', [path.join(repo, 'docs/exam-intelligence/v3/build_catalogue.py'),
      '--clearance', heldLedger, '--preview-output', path.join(tmp, 'unused-preview')], { cwd: repo });
    // Build actual public-mode held copy via python snippet targeting tmp/exam-papers/g12
    execFileSync('python3', ['-c',
      `import sys; from pathlib import Path; sys.path.insert(0, ${JSON.stringify(path.join(repo, 'docs/exam-intelligence/v3'))}); ` +
      `from build_catalogue import build; build(Path(${JSON.stringify(path.join(tmp, 'exam-papers/g12'))}), preview=False, check=False, clearance_path=Path(${JSON.stringify(heldLedger)}))`],
      { cwd: repo });
    heldServer = await server(tmp);
    browser = await chromium.launch({ ...launchOptions(), ...(process.env.CHROMIUM_PATH ? {} : { channel: 'chromium' }) });
    await checkSupplementarySession(browser, 12);
    await checkPublic(publicServer.base + '/' + exam, browser);
    await checkHeldSafeguard(heldServer.base + '/' + exam, browser);
    console.log(`PASS five public Grade 12 papers, ${Object.keys(textbookMatches).length} bilingual textbook links, legacy grade routing, cleared public maths (${Object.keys(working).length} × 2), 7 original figures, 6 widths at 200%, clearance hold guard, filters, progress and retry`);
  } finally {
    if (browser) await browser.close();
    if (heldServer) await heldServer.close();
    await publicServer.close();
    await fs.rm(tmp, { recursive: true, force: true });
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
