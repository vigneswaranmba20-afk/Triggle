'use strict';
const {viewportHeight} = require('../../tools/mobile-viewports.cjs');

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { server } = require('./dashboard_test_support.cjs');

const catalogueDir = path.resolve(__dirname, '../exam-papers');
const digest = data => crypto.createHash('sha256').update(data).digest('hex');
const readJson = async file => JSON.parse(await fs.readFile(path.join(catalogueDir, file), 'utf8'));

async function checkSupplementarySession(browser, grade) {
  // The fixture reuses a published question and another year's PDF to test routing
  // and saved bytes without making archive content part of the student release.
  const grade12 = grade === 12;
  const manifestPath = grade12 ? 'g12/manifest.json' : 'manifest.json';
  const manifest = await readJson(manifestPath);
  const mainPath = grade12 ? 'g12/2026-mar.json' : 'papers/2026.json';
  const main = await readJson(mainPath);
  const mainPaper = manifest.papers.find(paper => paper.year === 2026);
  const fixturePdf = manifest.papers.find(paper => paper.year === 2025);
  const bytes = await fs.readFile(path.join(catalogueDir, fixturePdf.mathsOnlyPdf.path));
  const session = '2026-jul-supp';
  const paperId = `tn-dge-g${grade}-${session}-maths`;
  const filename = `tn-g${grade}-${session}-maths.pdf`;
  const alreadyPublished = manifest.papers.find(p => p.id === paperId);
  const paper = alreadyPublished || {
    ...mainPaper,
    id: paperId,
    session: { code: 'JUL-SUPP', en: 'July 2026', ta: 'ஜூலை 2026' },
    pageRange: fixturePdf.pageRange,
    mathsOnlyPdf: { ...fixturePdf.mathsOnlyPdf, path: './pdfs/' + filename },
    total: 1,
    tasks: 1,
    worked: 1,
  };
  const original = main.index.questions[0];
  const originalId = original.id;
  const id = paperId + '-q01';
  const suppPack = alreadyPublished ? await readJson(grade12 ? `g12/${session}.json` : `papers/${session}.json`) : null;
  const question = alreadyPublished ? suppPack.index.questions.find(q => q.id === id) : {
    ...original,
    id,
    paperId,
    pdfPage: paper.pageRange.start,
    pdfPages: [paper.pageRange.start],
  };
  const prompt = alreadyPublished ? suppPack.prompts[id] : main.prompts[originalId];
  const solution = alreadyPublished ? suppPack.index.solutions[id] : main.index.solutions[originalId];
  assert(prompt && solution, 'Fixture requires a published worked question');
  const annotation = lang => {
    const tamil = lang === 'ta';
    const marks = question.marks;
    const unit = tamil ? (marks === 1 ? 'மதிப்பெண்' : 'மதிப்பெண்கள்') : (marks === 1 ? 'Mark' : 'Marks');
    return [paper.session[lang], tamil ? 'துணைத் தேர்வு' : 'Supplementary',
      (tamil ? 'வி. ' : 'Q') + question.number, marks + ' ' + unit].join(' · ');
  };
  const chapter = question.chapter;
  const chapterPath = grade12 ? `g12/ch${chapter}.json` : `chapters/${chapter}.json`;

  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'triggle-exam-supp-'));
  const examDir = path.join(temp, 'exam-papers');
  let web;
  const context = await browser.newContext({ acceptDownloads: true, serviceWorkers: 'block' });
  const page = await context.newPage();
  const metadata = page.locator('.ep-lesson > .exam-metadata');
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const writeJson = (file, value) => fs.writeFile(path.join(examDir, file), JSON.stringify(value));
  try {
    for (const entry of ['assets', 'data', 'icons']) {
      await fs.symlink(path.join(catalogueDir, '..', entry), path.join(temp, entry), 'dir');
    }
    await fs.cp(catalogueDir, examDir, { recursive: true });
    const overviewPath = grade12 ? manifestPath : 'chapters/overview.json';
    const overview = grade12 ? manifest : await readJson(overviewPath);
    const chapterSummary = overview.chapters.find(row => row.id === chapter);
    if (!alreadyPublished) {
      const supplement = {
        index: {
          ...main.index,
          questions: [question],
          solutions: { [id]: solution },
        },
        prompts: { [id]: prompt },
      };
      const practice = await readJson(chapterPath);
      practice.index.questions.push(question);
      practice.index.solutions[id] = solution;
      practice.prompts[id] = prompt;
      for (const field of ['total', 'tasks', 'worked']) {
        if (Number.isInteger(chapterSummary[field])) chapterSummary[field]++;
      }
      // Put the supplementary first in the input to test ordering and legacy year resolution.
      await writeJson(manifestPath, { ...manifest, papers: [paper, ...manifest.papers] });
      if (!grade12) {
        overview.papers[session] = { total: 1, worked: 1 };
        await writeJson(overviewPath, overview);
      }
      await writeJson(grade12 ? `g12/${session}.json` : `papers/${session}.json`, supplement);
      await writeJson(chapterPath, practice);
      await fs.writeFile(path.join(examDir, paper.mathsOnlyPdf.path), bytes);
    }
    execFileSync('python3', ['-c', [
      'import sys',
      'from pathlib import Path',
      'from adapt_cloudflare_release import verify_maths_downloads',
      'verify_maths_downloads(Path(sys.argv[1]))',
    ].join('\n'), examDir], { cwd: __dirname });
    web = await server(temp);

    const route = params => web.base + '/exam-papers/?' + new URLSearchParams({
      class: grade, ...(grade12 ? { mode: 'public' } : {}), ...params,
    });
    for (const width of [360, 390, 412]) {
      await page.setViewportSize({ width, height: viewportHeight(width) });
      for (const [lang, label] of [['en', 'Supplementary'], ['ta', 'துணைத்தேர்வு']]) {
        await page.goto(route({ lang }));
        const cards = page.locator('.ep-card');
        const card = page.locator('.ep-card[data-year="2026"]').filter({ hasText: label });
        await card.waitFor();
        assert.equal(await cards.nth(1).textContent(), await card.textContent());
        assert.equal(await cards.first().getAttribute('data-year'), '2026');
        assert(!((await cards.first().textContent()).includes(label)));
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

        if (width === 390) {
          const download = page.waitForEvent('download');
          await card.locator('a[download]').click();
          const saved = await download;
          assert.equal(saved.suggestedFilename(), filename);
          assert.equal(digest(await fs.readFile(await saved.path())), paper.mathsOnlyPdf.sha256);
          assert.notEqual(paper.mathsOnlyPdf.sha256, mainPaper.mathsOnlyPdf.sha256);
        }
        assert.equal(await card.locator('a:not([download]):not([data-answer-key])').count(), 0, 'Supplementary cards offer only PDF downloads and verified answer keys');
        await page.goto(route({ lang, paper: session }));
        await page.locator(`.ep-question-link[data-exam-id="${id}"]`).click();
        await metadata.waitFor();
        assert.equal(await metadata.textContent(), annotation(lang));
        if (!grade12) await page.locator('#epReveal').click();
        await page.locator('#epSolution').waitFor();
        const expectedPage = question.pdfPage - paper.pageRange.start + 1;
        const linkedPdf = page.locator(`a[href$="${filename}#page=${expectedPage}"]`);
        assert(await linkedPdf.count() > 0);
      }
    }

    await page.goto(route({ lang: 'en', paper: '2026' }));
    await page.locator(`.ep-question-link[data-exam-id="${originalId}"]`).waitFor();
    assert.equal(await page.locator(`.ep-question-link[data-exam-id="${id}"]`).count(), 0);
    await page.goto(route({ lang: 'en', paper: '2026-mar', question: id }));
    await page.locator('.ep-message').waitFor();
    assert.equal(await page.locator('.ep-lesson').count(), 0);

    await page.goto(route({ lang: 'en', question: id, answer: '1' }));
    await page.locator('#epSolution').waitFor();
    assert.equal(await metadata.textContent(), annotation('en'));
    await page.goto(route({ lang: 'en', view: 'chapters' }));
    await page.locator('.ep-card').first().waitFor();
    assert.equal(await page.locator('.discover-chapter, #epPathways').count(), 0);
    await page.goto(route({ lang: 'en', view: 'chapters', chapter, question: id, answer:'1' }));
    await page.locator('.ep-lesson').waitFor();
    assert.equal(new URL(page.url()).searchParams.get('question'), id);
    assert.equal(new URL(page.url()).searchParams.get('paper'), '2026-jul-supp');
    await page.goBack();
    await page.locator('.ep-card').first().waitFor();
    await page.goForward();
    await page.locator('.ep-lesson').waitFor();
    await page.locator('#epLangTa').click();
    assert.equal(await metadata.textContent(), annotation('ta'));
    if (grade12) {
      await page.goto(route({ lang: 'ta' }));
      await page.locator('.ep-card').first().waitFor();
      assert.equal(await page.getByRole('link', { name: /கடைசியாகப் பார்த்த வினாவைத் தொடரவும்/ }).count(), 0);
      await page.goto(route({ lang: 'ta', question: id }));
      assert.equal(await metadata.textContent(), annotation('ta'));
      assert.equal(new URL(page.url()).searchParams.get('question'), id);
    }
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
    if (web) await web.close();
    await fs.rm(temp, { recursive: true, force: true });
  }
}

module.exports = { checkSupplementarySession };
