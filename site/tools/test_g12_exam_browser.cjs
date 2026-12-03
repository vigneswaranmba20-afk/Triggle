'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require('playwright');
const { server, launchOptions } = require('./dashboard_test_support.cjs');
const source = path.resolve(__dirname, '..');
const repo = path.dirname(source);
const exam = 'exam-papers/';
const inventory = require('../../docs/exam-intelligence/v3/EXAM_SOURCE_INVENTORY.json');
const pilot = require('../../docs/exam-intelligence/v3/MARCH_2026_WORKING.json');
const earlier = require('../../docs/exam-intelligence/v3/EARLIER_PAPERS_WORKING.json');
const working = { ...pilot.records, ...earlier.records };
const widths = [320, 360, 390, 412, 768, 1280];

function route(base, values = {}) {
  return base + '?' + new URLSearchParams({ class: '12', mode: 'public', lang: 'en', ...values });
}

async function fits(page, label) {
  await page.evaluate(() => document.fonts.ready);
  const sizes = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  assert(sizes[0] <= sizes[1] + 1, `${label}: ${sizes.join(' > ')}`);
}

async function checkPublic(base, browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const loaded = [];
  page.on('request', request => {
    if (request.url().includes('/g12/')) loaded.push(new URL(request.url()).pathname);
  });
  await page.goto(base);
  await page.locator('#epSwitchExamClass').click();
  await page.locator('.ep-card').first().waitFor();
  assert.deepEqual(await page.locator('.ep-card').evaluateAll(cards => cards.map(card => Number(card.dataset.year))),
    [2026, 2025, 2024, 2023, 2022]);
  assert.deepEqual(loaded, ['/exam-papers/g12/manifest.json'], 'Do not load paper or chapter packs on the landing page');
  for (const paper of inventory.papers) {
    const session = paper.id.replace('tn-dge-g12-', '').replace('-maths', '');
    await page.goto(route(base, { paper: session }));
    const links = page.locator('.ep-question-link');
    await links.first().waitFor();
    assert.equal(await links.count(), paper.totals.selectableRecords);
    assert.deepEqual(await links.evaluateAll(anchors => anchors.map(anchor => anchor.dataset.examId)),
      paper.records.map(record => record.id));
    assert.equal(await page.locator('.ep-paper-detail a.ep-primary').getAttribute('href'),
      paper.officialSource.pdfUrlWithPage);
    assert.match(await page.locator('main').innerText(), /54 selectable questions/);
  }

  await page.goto(route(base, { view: 'chapters', chapter: '3', marks: '3', year: '2026' }));
  await page.locator('.ep-question-link').first().waitFor();
  const exact = page.locator('[data-exam-id="tn-dge-g12-2026-mar-maths-q32"]');
  await exact.click();
  await page.locator('.ep-lesson').waitFor();
  assert.match(await page.locator('.ep-lesson').innerText(), /pending review/);
  assert.equal(await page.locator('#epReveal').count(), 0, 'Editorial drafts must never appear in public data');
  assert.match(await page.getByRole('link', { name: 'Open textbook question' }).getAttribute('href'),
    /#g12-ch3-ex3\.5-q6$/);
  await page.locator('#epLangTa').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
  await page.locator('#epCrumbs a').last().click();
  await exact.waitFor();
  assert.equal(new URL(page.url()).searchParams.get('year'), '2026');
  assert.equal(new URL(page.url()).searchParams.get('marks'), '3');
  await page.goto(route(base, { lang: 'ta' }));
  await page.getByRole('link', { name: 'கடைசியாகப் பார்த்த வினாவைத் தொடரவும்' }).click();
  await page.locator('[data-question-id="tn-dge-g12-2026-mar-maths-q32"]').waitFor();
  await page.goto(route(base, { chapter: '13', view: 'chapters' }));
  await page.getByText('This examination link is unavailable.').first().waitFor();
  await context.close();
}

async function checkDraft(base, browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const width of widths) {
    await page.setViewportSize({ width, height: 850 });
    for (const lang of ['en', 'ta']) {
      await page.goto(route(base, { lang, view: 'chapters' }));
      await page.locator('.discover-chapter').first().waitFor();
      assert.equal(await page.locator('.discover-chapter').count(), 12);
      await fits(page, `chapters ${lang} ${width}`);
      await page.goto(route(base, { lang, question: 'tn-dge-g12-2026-mar-maths-q41-a', answer: '1' }));
      await page.locator('#epSolution .katex').first().waitFor();
      await fits(page, `matrix ${lang} ${width}`);
      await page.addStyleTag({content: 'html { font-size: 200% !important; }'});
      await fits(page, `matrix ${lang} ${width} at 200%`);
    }
  }
  await page.setViewportSize({ width: 390, height: 850 });
  for (const lang of ['en', 'ta']) {
    for (const [id, record] of Object.entries(working)) {
      await page.goto(route(base, { lang, question: id, answer: '1' }));
      await page.locator('#epSolution').waitFor();
      assert.equal(await page.locator('.ep-lesson').getAttribute('data-question-id'), id);
      assert.equal(await page.locator('.ep-hint p').textContent(), record.hint[lang]);
      assert.equal(await page.locator('#epSolution li').count(), record.steps.length);
      assert.equal(await page.locator('#epSolution [data-math-error]').count(), 0, id);
      assert.equal(await page.locator('.ep-final p').textContent(), record.answer[lang]);
      await fits(page, `solution ${id} ${lang} at 390px`);
    }
  }
  await page.setViewportSize({ width: 320, height: 850 });
  const areaFigures = [
    ['tn-dge-g12-2025-mar-maths-q42-b', /shaded region/, /இட எல்லை/],
    ['tn-dge-g12-2022-may-maths-q46-b', /left triangle/, /இடது முக்கோணத்தின்/],
    ['tn-dge-g12-2023-mar-maths-q47-b', /quarter-circle arc/, /கால் வட்ட வில்/],
  ];
  for (const [question, en, ta] of areaFigures) {
    for (const lang of ['en', 'ta']) {
      await page.goto(route(base, { lang, question, answer: '1' }));
      await page.locator('.ep-figure summary').click();
      await page.waitForFunction(() => document.querySelector('.ep-figure img')?.naturalWidth > 0);
      assert.match(await page.locator('.ep-figure img').getAttribute('alt'), lang === 'ta' ? ta : en);
      await fits(page, `${question} diagram ${lang} at 320px`);
      await page.addStyleTag({content: 'html { font-size: 200% !important; }'});
      await fits(page, `${question} diagram ${lang} at 200%`);
    }
  }
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto(route(base, { question: 'tn-dge-g12-2026-mar-maths-q43-b' }));
  const reveal = page.locator('#epReveal');
  await reveal.click();
  assert.equal(await reveal.getAttribute('aria-expanded'), 'true');
  await page.locator('.ep-figure summary').click();
  await page.locator('.ep-figure img').waitFor();
  await page.waitForFunction(() => document.querySelector('.ep-figure img').naturalWidth > 0);
  await page.locator('#epLangTa').click();
  assert.equal(await reveal.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('.ep-figure[open]').count(), 1);
  const alt = await page.locator('.ep-figure img').getAttribute('alt');
  assert.match(alt, /மடக்கை/);
  await page.reload();
  await page.locator('#epSolution').waitFor();
  assert.equal(await reveal.getAttribute('aria-expanded'), 'true');
  await context.setOffline(true);
  await page.locator('.ep-question-nav a[rel=next]').first().click();
  await page.locator('[data-question-id="tn-dge-g12-2026-mar-maths-q44-a"]').waitFor();
  await page.locator('#epCrumbs a').last().click();
  await page.locator('.ep-question-link').first().waitFor();
  await context.setOffline(false);

  await page.goto(route(base));
  await page.locator('.ep-card').first().waitFor();
  let failed = false;
  await page.route('**/g12/ch11.json', request => {
    if (failed) return request.continue();
    failed = true;
    return request.abort();
  });
  await page.getByRole('link', { name: 'Practise by Chapter' }).click();
  await page.locator('[data-exam-id="chapter-11"]').click();
  await page.getByRole('button', { name: 'Try again' }).click();
  await page.locator('.ep-question-link').first().waitFor();
  assert.deepEqual(errors, []);
  await context.close();
}

(async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'triggle-exam-v3-'));
  const publicServer = await server(source);
  let draftServer;
  let browser;
  try {
    // Assemble only the needed site paths. Never write draft data into site/.
    for (const entry of ['assets', 'icons']) {
      await fs.symlink(path.join(source, entry), path.join(tmp, entry), 'dir');
    }
    await fs.cp(path.join(source, 'exam-papers'), path.join(tmp, 'exam-papers'), { recursive: true });
    execFileSync('python3', [path.join(repo, 'docs/exam-intelligence/v3/build_catalogue.py'),
      '--preview-output', path.join(tmp, 'exam-papers/g12')], { cwd: repo });
    draftServer = await server(tmp);
    browser = await chromium.launch({ ...launchOptions(), channel: 'chromium' });
    await checkPublic(publicServer.base + '/' + exam, browser);
    await checkDraft(draftServer.base + '/' + exam, browser);
    console.log(`PASS five public Grade 12 papers, 12 chapters, private draft maths (${Object.keys(working).length} × 2), 6 widths at 200%, filters, progress, figures and retry`);
  } finally {
    if (browser) await browser.close();
    if (draftServer) await draftServer.close();
    await publicServer.close();
    await fs.rm(tmp, { recursive: true, force: true });
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
