'use strict';
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const crypto = require('node:crypto');
const { chromium } = require('playwright');
const { launchOptions } = require('./dashboard_test_support.cjs');
const pdfLinks = require('../exam-papers/pdf-links.js');
const { checkSupplementarySession } = require('./exam_supplementary_test_support.cjs');

const REPO = path.resolve(__dirname, '../..');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

function makeAssetsBinding(root) {
  return {
    async fetch(request) {
      const url = new URL(request.url);
      let rel = decodeURIComponent(url.pathname);
      if (rel.endsWith('/')) rel += 'index.html';
      const file = path.resolve(root, '.' + rel);
      if (!file.startsWith(root + path.sep)) return new Response('Forbidden', { status: 403 });
      try {
        const body = await fsp.readFile(file);
        return new Response(body, {
          status: 200,
          headers: { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' },
        });
      } catch {
        return new Response('Not Found', { status: 404 });
      }
    },
  };
}

async function startServer(root, worker, envConfig) {
  const assets = makeAssetsBinding(root);
  const server = http.createServer(async (req, res) => {
    try {
      const origin = `http://127.0.0.1:${server.address().port}`;
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const bodyBuf = chunks.length ? Buffer.concat(chunks) : undefined;
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) {
        if (v !== undefined) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
      }
      const webReq = new Request(origin + req.url, {
        method: req.method,
        headers,
        body: req.method === 'GET' || req.method === 'HEAD' ? undefined : bodyBuf,
      });
      const webRes = await worker.handleRequest(webReq, { ...envConfig, ASSETS: assets });
      const outHeaders = {};
      for (const [k, v] of webRes.headers.entries()) {
        if (k.toLowerCase() === 'set-cookie') continue;
        outHeaders[k] = v;
      }
      const setCookies = typeof webRes.headers.getSetCookie === 'function' ? webRes.headers.getSetCookie() : [];
      if (setCookies.length) outHeaders['set-cookie'] = setCookies;
      res.writeHead(webRes.status, outHeaders);
      res.end(Buffer.from(await webRes.arrayBuffer()));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' }).end(String(err));
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return {
    origin: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise(r => server.close(r)),
  };
}

function expectedExamRecords() {
  const historical = require('../../docs/exam-intelligence/v0-6/canonical-exam-dataset-g10-v0-6.json');
  const earlier = require('../../docs/exam-intelligence/g10-practice/2022-23/inventory.json');
  const supp = require('../../docs/exam-intelligence/g10-practice/2026-jul-supp/inventory.json');
  const records = [...earlier.questions, ...supp.questions, ...historical.records.map(row => ({
    id: row.exam_question_id, chapter: row.chapter, year: row.examination_year,
    marks: row.marks, number: row.question_number, pdfPage: row.source_pdf_page,
  }))];
  assert.equal(new Set(records.map(q => q.id)).size, 276);
  return records;
}

function chapterOrder(a, b) {
  return a.marks - b.marks || b.year - a.year ||
    a.number.localeCompare(b.number, 'en', { numeric: true }) || a.id.localeCompare(b.id);
}

async function checkHome(page, locale) {
  const label = page.locator('#epHomeLabel');
  assert.equal(await label.isVisible(), true, 'Visible Home label on ' + page.url());
  assert.equal(await label.innerText(), locale === 'ta' ? 'முகப்பு' : 'Home');
  assert.equal(await page.locator('.ep-home-icon').isVisible(), true);
  const link = page.locator('#epHomeLink');
  const target = new URL(await link.getAttribute('href'), page.url());
  assert.equal(target.pathname, '/site/index.html');
  assert.equal(target.searchParams.get('lang'), locale);
  for (const target of [link, page.locator('#epLangTa'), page.locator('#epLangEn')]) {
    const box = await target.boundingBox();
    assert(box.width >= 48 && box.height >= 48, '48 CSS px for ' + await target.getAttribute('id') + ' at ' + page.url() + ': ' + JSON.stringify(box));
  }
}

async function renderedQuestion(page, prompt, solution, locale) {
  const text = await page.locator('.ep-prompt').evaluate(el => {
    const copy = el.cloneNode(true);
    for (const math of copy.querySelectorAll('.triggle-tex')) math.replaceWith(math.dataset.mathFallback);
    return copy.textContent;
  });
  const expected = prompt[locale].replace(/\{\{(\d+)\}\}/g, (_, i) => prompt.notation[Number(i)].fallback);
  assert.equal(text, expected, 'Rendered question text, notation and order at ' + page.url());
  const steps = page.locator('#epSolution > ol > li');
  assert.equal(await steps.count(), solution.steps.length);
  for (let i = 0; i < solution.steps.length; i++) {
    assert((await steps.nth(i).textContent()).includes(solution.steps[i].text[locale]));
    if (solution.steps[i].math) {
      assert.equal(await steps.nth(i).locator('annotation').textContent(), solution.steps[i].math.latex);
    }
  }
  const final = page.locator('#epSolution .ep-final');
  if (solution.answer.latex) {
    assert.equal(await final.locator('annotation').textContent(), solution.answer.latex);
  } else {
    assert.equal(await final.locator('p').innerText(), solution.answer[locale]);
  }
  const renderedOptions = await page.locator('.ep-options li').evaluateAll(elements => elements.map(el => {
    const copy = el.cloneNode(true);
    for (const math of copy.querySelectorAll('.triggle-tex')) math.replaceWith(math.dataset.mathFallback);
    return copy.textContent;
  }));
  const labels = locale === 'ta' ? ['அ','ஆ','இ','ஈ'] : ['a','b','c','d'];
  if (prompt.options) {
    assert((await final.locator('h3').innerText()).endsWith('(' + labels[prompt.correctOption] + ')'),
      'Correct option label appears in final answer');
  }
  assert.deepEqual(renderedOptions, (prompt.options || []).map((opt, i) =>
    '(' + labels[i] + ') ' + (typeof opt === 'string' ? opt : opt.fallback || opt[locale])));
}

async function checkChapterPayloads(page, url) {
  const requested = () => page.evaluate(() => performance.getEntriesByType('resource')
    .map(entry => new URL(entry.name).pathname)
    .filter(path => path.startsWith('/site/exam-papers/') && path.endsWith('.json')));
  const allData = ['/site/exam-papers/intelligence.json', '/site/exam-papers/questions.json'];
  await page.goto(url + '?lang=en');
  await page.locator('.ep-card').first().waitFor();
  assert.deepEqual((await requested()).sort(), ['/site/exam-papers/chapters/overview.json', '/site/exam-papers/manifest.json']);
  await page.getByRole('link', { name: 'Practise · March 2026' }).click();
  await page.locator('.ep-question-link').first().waitFor();
  assert((await requested()).includes('/site/exam-papers/papers/2026.json'));
  assert((await requested()).every(asset => !allData.includes(asset) && !/\/papers\/202[2-5]\.json$/.test(asset)));
  await page.goto(url + '?lang=en&view=chapters');
  await page.locator('.discover-chapter').first().waitFor();
  const overview = await requested();
  assert(overview.includes('/site/exam-papers/chapters/overview.json'));
  assert(!overview.some(url => allData.includes(url) || /\/chapters\/\d+\.json$/.test(url)),
    'Chapter overview must not fetch question bodies');
  await page.locator('[data-exam-id="chapter-1"]').click();
  const examples = ['tn-g10-2026-q01', 'tn-g10-2025-q01'];
  const accessibleNames = [];
  for (const id of examples) {
    const card = page.locator('a[data-exam-id="' + id + '"]');
    await card.waitFor();
    const name = await card.getAttribute('aria-label');
    assert(name.includes('Question 1') && name.includes(id.split('-')[2]), 'Exam number and session in card name');
    accessibleNames.push(name);
  }
  assert.notEqual(accessibleNames[0], accessibleNames[1], 'Distinct task previews for repeated paper numbers');
  const chapter = await requested();
  assert(chapter.includes('/site/exam-papers/chapters/1.json'));
  assert(!chapter.some(url => allData.includes(url) || /\/chapters\/[2-8]\.json$/.test(url)),
    'Only the selected chapter body should be requested');
}

async function checkFilters(page, url, expected) {
  const chapter = expected.find(q => q.marks === 5).chapter;
  const inChapter = expected.filter(q => q.chapter === chapter);
  const five = inChapter.filter(q => q.marks === 5).sort(chapterOrder);
  await page.goto(url + '?' + new URLSearchParams({ lang:'en', view:'chapters', chapter }));
  const markLink = page.locator('a[href*="marks=5"]:not([data-exam-id])').first();
  await markLink.press('Enter');
  let cards = page.locator('[data-exam-id^="tn-g10-"], [data-exam-id^="tn-dge-g10-"]');
  const displayedIds = () => cards.evaluateAll(els => els.map(el => el.dataset.examId));
  assert.deepEqual(await displayedIds(), five.map(q => q.id));
  assert(Number((await cards.first().boundingBox()).y) < 800, 'First question preview visible on phone');
  const select = page.locator('#epYear');
  const chosenYear = five.find(q => five.filter(row => row.year === q.year).length >= 2)?.year;
  assert(chosenYear, 'Expected two 5-mark questions to test filtered adjacency');
  await select.selectOption(String(chosenYear));
  const filtered = five.filter(q => q.year === chosenYear);
  assert.deepEqual(await displayedIds(), filtered.map(q => q.id));
  const chosen = cards.nth(1);
  await chosen.scrollIntoViewIfNeeded();
  const offset = await page.evaluate(() => scrollY);
  await chosen.press('Enter');
  const requested = () => new URL(page.url()).searchParams;
  assert.equal(requested().get('marks'), '5');
  assert.equal(requested().get('year'), String(chosenYear));
  assert.equal(requested().get('question'), filtered[1].id);
  const previous = page.locator('[rel="prev"]');
  assert.equal(await previous.count(), 2, 'Previous at top and bottom');
  for (const url of await previous.evaluateAll(els => els.map(el => el.href))) {
    const p = new URL(url).searchParams;
    assert.equal(p.get('marks'), '5');
    assert.equal(p.get('year'), String(chosenYear));
    assert.equal(p.get('question'), filtered[0].id);
    assert.equal(p.has('answer'), false);
  }
  await previous.first().click();
  assert.equal(requested().get('question'), filtered[0].id);
  await page.goBack();
  assert.equal(requested().get('question'), filtered[1].id);
  await page.goBack();
  await page.waitForFunction(id => document.activeElement?.dataset.examId === id, filtered[1].id);
  assert.deepEqual(await displayedIds(), filtered.map(q => q.id));
  assert(Math.abs(offset - await page.evaluate(() => scrollY)) <= 2, 'Restore the same scroll position');
  await page.getByRole('link', {name:'Clear filters', exact:true}).click();
  assert.deepEqual(await displayedIds(), inChapter.sort(chapterOrder).map(q => q.id));

  // All five offered sessions currently contain every marks band offered by
  // this chapter. A bookmarked year outside the catalogue exercises no results.
  const missingYear = Math.min(...expected.map(q => q.year)) - 1;
  await page.goto(url + '?' + new URLSearchParams({lang:'en',view:'chapters',chapter,marks:5,year:missingYear}));
  await page.getByRole('link', {name:'Clear filters', exact:true}).first().waitFor();
  assert.equal(await cards.count(), 0);
  await page.getByRole('link', {name:'Clear filters', exact:true}).first().press('Enter');
  assert.equal(await cards.count(), inChapter.length);
}

(async () => {
  const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'exam-intel-cf-'));
  try {
    fs.mkdirSync(path.join(stage, 'site'), { recursive: true });
    fs.copyFileSync(path.join(REPO, 'index.html'), path.join(stage, 'index.html'));
    fs.copyFileSync(path.join(REPO, 'robots.txt'), path.join(stage, 'robots.txt'));
    fs.cpSync(path.join(REPO, 'site'), path.join(stage, 'site'), { recursive: true });
    execFileSync(process.execPath, [path.join(REPO, 'site/tools/build_student_release.cjs'), path.join(stage, 'site')], {
      env: { ...process.env, TRIGGLE_G12_PREVIEW: '1', G12_ACCESS_MODE: 'LOCKED' },
      stdio: 'pipe',
    });
    execFileSync('python3', [path.join(REPO, 'site/tools/adapt_cloudflare_release.py'), stage], { stdio: 'pipe' });

    const worker = await import(pathToFileURL(path.join(stage, '_worker.js')).href);
    const TEST_CODE = '07913';
    const TEST_SECRET = crypto.randomBytes(48).toString('hex');
    const srv = await startServer(stage, worker, {
      G12_ACCESS_MODE: 'LOCKED',
      G12_ACCESS_CODE: TEST_CODE,
      G12_SESSION_SECRET: TEST_SECRET,
    });

    const browser = await chromium.launch(launchOptions());
    try {
      const manifest = JSON.parse(fs.readFileSync(path.join(stage, 'site/exam-papers/manifest.json')));
      const index = JSON.parse(fs.readFileSync(path.join(stage, 'site/exam-papers/intelligence.json')));
      const prompts = JSON.parse(fs.readFileSync(path.join(stage, 'site/exam-papers/questions.json')));
      const expected = expectedExamRecords();
      const expectedIds = expected.map(q => q.id).sort();
      assert.deepEqual(index.questions.map(q => q.id).sort(), expectedIds);
      const published = new Set(Object.keys(index.solutions));
      const priorPrompts = require('../../docs/exam-intelligence/g10-practice/v2-prompts.json');
      const representative = new Set(Object.keys(priorPrompts));
      for (const chapter of index.chapters) {
        for (const locale of ['en', 'ta']) {
          const candidates = expected.filter(q => q.chapter === chapter.id && published.has(q.id));
          const size = q => prompts[q.id][locale].length + index.solutions[q.id].steps.reduce(
            (n, step) => n + step.text[locale].length + (step.math?.latex.length || 0), 0);
          candidates.sort((a, b) => size(b) - size(a));
          if (candidates.length) representative.add(candidates[0].id);
          for (const kind of ['figure', 'table']) {
            const withRepresentation = candidates.find(q => prompts[q.id][kind] || index.solutions[q.id][kind]);
            if (withRepresentation) representative.add(withRepresentation.id);
          }
        }
      }
      const statusCount = count => manifest.papers.filter(p => count(index.questions.filter(q =>
        (q.paperId ? q.paperId === p.id : (!p.id.endsWith('-supp-maths') && q.year === p.year)) && published.has(q.id)).length)).length;
      const url = srv.origin + '/site/exam-papers/';
      await checkSupplementarySession(browser, 10);
      const visibleFits = async (page, width) => {
        const measured = await page.evaluate(() => ({ layout: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
        assert(measured.scroll <= page.viewportSize().width + 1,
          `Page overflow at ${width}: ${JSON.stringify(measured)} for ${page.url()}`);
      };

      for (const width of [390, 320, 360, 375, 412, 430, 768, 1440]) {
        const ctx = await browser.newContext({ viewport: { width, height: 844 }, isMobile: width < 600, serviceWorkers: 'block' });
        const page = await ctx.newPage();
        const errors = [];
        const pdfRequests = [];
        page.on('pageerror', e => errors.push(e.message));
        page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
        page.on('request', r => { if (/\.pdf(?:#|$)/.test(r.url())) pdfRequests.push(r.url()); });

        await page.goto(srv.origin + '/site/');
        await page.locator('body:not(.ver-starting)').waitFor();
        await page.locator('a[data-exam-papers-entry]').click();
        await page.locator('.ep-card').first().waitFor();
        await page.getByRole('link', { name: /^Practise ·/ }).first().waitFor();
        assert.equal(await page.locator('#epHeading').innerText(), '10th Public Exam Papers');
        assert.equal(await page.locator('#epCrumbs').isVisible(), false);
        assert.equal(await page.getByText('Worked answers for every question', { exact: true }).count(), 0);
        assert.equal(pdfRequests.length, 0, 'Mathematics PDFs must load only on demand');
        assert.deepEqual(await page.locator('.ep-card').evaluateAll(cards => cards.map(card => Number(card.dataset.year))),
          manifest.papers.map(paper => paper.year));
        assert.deepEqual(await page.locator('.ep-card a[download]').evaluateAll(links => links.map(link => link.href)),
          manifest.papers.map(paper => new URL(pdfLinks.href(paper), url).href));
        assert.deepEqual(await page.locator('.ep-card a[download]').evaluateAll(links => links.map(link => link.download)),
          manifest.papers.map(pdfLinks.filename));
        assert.equal(await page.getByText('Partial worked answers', { exact: true }).count(), statusCount(n => n > 0 && n < 46));
        assert.equal(await page.getByText('Answers not yet available', { exact: true }).count(), statusCount(n => n === 0));
        await visibleFits(page, width);
        assert.equal(await page.locator('.ep-card-actions a').evaluateAll(links => links.every(a => a.getBoundingClientRect().height >= 44)), true);
        if (width === 390 && process.env.EXAM_DOWNLOAD_SCREENSHOTS) {
          fs.mkdirSync(process.env.EXAM_DOWNLOAD_SCREENSHOTS, { recursive: true });
          await page.screenshot({ path: path.join(process.env.EXAM_DOWNLOAD_SCREENSHOTS, 'g10-en.png'), fullPage: true });
        }

        await page.click('#epLangTa');
        assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
        assert.match(await page.locator('#epHeading').innerText(), /பொதுத் தேர்வு/);
        assert.match(await page.locator('.ep-card').first().innerText(), /மார்ச்\s+2026/);
        await visibleFits(page, width);
        if (width === 320) {
          const enlarged = await page.addStyleTag({ content: 'html { font-size: 200%; }' });
          await visibleFits(page, '320px / 200% text on paper overview');
          const dates = page.locator('.ep-card-date');
          assert(await dates.evaluateAll(labels => labels.every(label => label.scrollWidth <= label.clientWidth + 1)),
            'Tamil paper dates must have room beside or above the actions at 200% text');
          await page.click('#epLangEn');
          await visibleFits(page, '320px / 200% text on English paper overview');
          assert(await dates.evaluateAll(labels => labels.every(label => label.scrollWidth <= label.clientWidth + 1)),
            'English paper dates must have room beside or above the actions at 200% text');
          await enlarged.evaluate(style => style.remove());
          await page.click('#epLangTa');
        }
        if (width === 390 && process.env.EXAM_DOWNLOAD_SCREENSHOTS) {
          await page.screenshot({ path: path.join(process.env.EXAM_DOWNLOAD_SCREENSHOTS, 'g10-ta.png'), fullPage: true });
        }
        await page.click('#epLangEn');

        // Real list/reader/back sequence with language, disclosure and reload.
        await page.getByRole('link', { name: /^Practise ·/ }).first().click();
        await page.locator('[data-exam-id="tn-g10-2026-q01"]').click();
        assert.equal(await page.locator('#epSolution').isVisible(), false);
        assert.equal(await page.locator('.ep-options li').count(), 4);
        const hint = page.locator('.ep-hint');
        await hint.locator('summary').press('Enter');
        assert.equal(await hint.locator('p').innerText(), prompts['tn-g10-2026-q01'].hint.en);
        assert.equal(await page.locator('#epSolution').isVisible(), false, 'Hint leaves solution hidden');
        await hint.locator('summary').press('Space');
        const progress = await page.evaluate(() => localStorage.getItem('triggle.learned.v119'));
        await page.getByRole('button', { name: 'Show solution' }).press('Enter');
        assert.equal(await page.evaluate(() => localStorage.getItem('triggle.learned.v119')), progress,
          'Revealing a worked answer must preserve saved learning state');
        assert.equal(await page.locator('#epReveal').getAttribute('aria-expanded'), 'true');
        await page.click('#epLangTa');
        assert.match(await page.locator('.ep-prompt').innerText(), /சமனிச்சார்பு/);
        assert.equal(await page.locator('#epSolution').isVisible(), true);
        await page.reload();
        await page.locator('#epSolution').waitFor();
        assert.equal(new URL(page.url()).searchParams.get('answer'), '1');
        await page.getByRole('link', { name: 'அடுத்த வினா' }).first().click();
        assert.equal(new URL(page.url()).searchParams.get('question'), 'tn-g10-2026-q02');
        assert.equal(await page.locator('#epSolution').isVisible(), false);
        await page.goBack();
        await page.locator('#epSolution').waitFor();
        assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
        await page.getByRole('link', { name: 'வினாத்தாளுக்குத் திரும்பவும்' }).click();
        await page.locator('[data-exam-id="tn-g10-2026-q01"]').waitFor();
        await page.waitForFunction(() => document.activeElement?.dataset.examId === 'tn-g10-2026-q01');

        // Each existing solution must follow the complete question, in both mediums.
        for (const locale of ['en', 'ta']) {
          for (const q of expected.filter(row => width === 390 || representative.has(row.id))) {
            await page.goto(url + '?' + new URLSearchParams({ lang: locale, question: q.id, answer: '1' }));
            const source = page.locator('.ep-source a').first();
            await source.waitFor({ state: 'attached' });
            const paper = manifest.papers.find(p => q.paperId ? p.id === q.paperId : (p.year === q.year && !p.id.endsWith('-supp-maths')));
            assert.equal(await source.getAttribute('href'),
              pdfLinks.href(paper, q.pdfPage));
            assert.equal(await page.locator('article[data-question-id]').getAttribute('data-question-id'), q.id);
            await checkHome(page, locale);
            if (!published.has(q.id)) {
              assert.equal(await page.locator('#epReveal').count(), 0, 'Source-only record ' + q.id);
              continue;
            }
            const question = page.locator('.ep-question-text');
            const solution = page.locator('#epSolution');
            await solution.waitFor();
            assert.equal(await question.isVisible(), true);
            assert.equal(await page.locator('.ep-lesson .ep-difficulty').count(), 1);
            assert.equal(await page.locator('.ep-options li').count(), prompts[q.id].options?.length || 0);
            const authored = index.solutions[q.id];
            assert.equal(await solution.locator(':scope > ol .katex, :scope > .ep-final .katex').count(),
              authored.steps.filter(step => step.math).length + Number(Boolean(authored.answer.latex)));
            assert.equal(await page.locator('[data-math-error]').count(), 0);
            assert.equal(await page.locator('.ep-source a').first().getAttribute('href'),
              pdfLinks.href(paper, q.pdfPage));
            await renderedQuestion(page, prompts[q.id], index.solutions[q.id], locale);
            for (const [selector, data] of [['.ep-question-text', prompts[q.id]], ['#epSolution', index.solutions[q.id]]]) {
              const frame = page.locator(selector);
              if (data.figure) {
                const figure = frame.locator('.ep-figure');
                if (!(await figure.evaluate(el => el.open))) await figure.locator('summary').press('Enter');
                const graphic = figure.locator('img');
                await graphic.evaluate(img => img.decode());
                assert.equal(await graphic.isVisible(), true);
                assert.equal(await graphic.getAttribute('alt'), (data.figure.alt || data.figure.description)[locale]);
                if (selector === '.ep-question-text') {
                  const scale = figure.locator('.ep-figure-scale');
                  await scale.click();
                  assert.equal(await figure.locator('.ep-figure-enlarged').count(), 1);
                  await scale.click();
                  assert.equal(await figure.locator('.ep-figure-enlarged').count(), 0);
                }
              }
              if (data.table) {
                const rows = frame.locator('table tbody tr');
                assert.deepEqual(await rows.evaluateAll(els => els.map(tr => [...tr.cells].map(c => c.textContent))),
                  data.table.rows.map(row => row.map(cell => String(cell?.[locale] ?? cell))));
              }
            }
            if (locale === 'ta') assert.match(await question.innerText(), /[\u0b80-\u0bff]/u);
            await visibleFits(page, width);
            if (width === 320 || width === 390 || width === 412) {
              await page.evaluate(async () => {
                await document.fonts.ready;
                await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
              });
              const overflow = await page.locator('.ep-solution .triggle-tex').evaluateAll(
                (forms, fitsWithoutScrolling) => forms.filter(e => e.scrollWidth > e.clientWidth + 1 &&
                  (fitsWithoutScrolling || !(e.tabIndex === 0 && e.getAttribute('aria-label') &&
                    getComputedStyle(e).overflowX === 'auto'))).map(e => e.dataset.mathFallback),
                Object.hasOwn(priorPrompts, q.id));
              assert.deepEqual(overflow, [], `Exam solution formula overflow: ${q.id} ${locale} ${width}px`);
            }
          }

          for (const item of index.practice) {
            await page.goto(url + '?' + new URLSearchParams({ lang: locale, view: 'chapters', question: item.id, answer: '1' }));
            await page.locator('#epSolution').waitFor();
            assert.equal(await page.locator('.katex').count(), 5);
            assert.equal(await page.locator('[data-math-error]').count(), 0);
            if (item.figure) {
              await page.locator('.ep-figure summary').click();
              const graphic = page.locator('.ep-figure img');
              assert.match(await graphic.getAttribute('alt'), locale === 'ta' ? /வட்டங்கள்/ : /Circles/);
              await graphic.evaluate(img => img.decode());
              assert.equal(await graphic.isVisible(), true);
            }
            await visibleFits(page, width);
          }
        }

        if (width === 390) {
          await page.goto(url + '?lang=en');
          await page.getByRole('link', { name: 'Practise by Chapter' }).click();
          await page.locator('.discover-chapter').first().waitFor();
          assert.equal(await page.locator('.discover-chapter').count(), 8);
          for (const locale of ['en', 'ta']) {
            const actual = [];
            for (let chapter = 1; chapter <= 8; chapter++) {
              await page.goto(url + '?' + new URLSearchParams({ lang: locale, view: 'chapters', chapter }));
              const cards = page.locator('[data-exam-id^="tn-g10-"], [data-exam-id^="tn-dge-g10-"]');
              await cards.first().waitFor();
              await checkHome(page, locale);
              const ids = await cards.evaluateAll(els => els.map(el => el.dataset.examId));
              assert.deepEqual(ids, expected.filter(q => q.chapter === chapter).sort(chapterOrder).map(q => q.id));
              actual.push(...ids);
            }
            assert.deepEqual(actual.sort(), expectedIds, 'All source IDs reachable from chapter lists in ' + locale);
          }
          await page.goto(url + '?lang=en&view=chapters&chapter=1');
          await page.getByRole('link', { name: 'All chapters', exact: true }).first().click();
          await page.locator('.discover-chapter').first().waitFor();
          assert.equal(await page.locator('.discover-chapter').count(), 8);
          assert.equal(new URL(page.url()).searchParams.has('chapter'), false);
          await checkHome(page, 'en');
          await checkChapterPayloads(page, url);
          await checkFilters(page, url, expected);
          await page.goto(url + '?lang=ta&paper=2025-mar&question=bad');
          await page.locator('#epContent a').first().click();
          await page.locator('.ep-card').first().waitFor();
          const held = expected.find(q => !published.has(q.id));
          if (held) {
            await page.goto(url + '?' + new URLSearchParams({ lang:'en', question:held.id }));
            await page.locator('.ep-source').waitFor();
            assert.equal(await page.locator('#epReveal').count(), 0);
          }
          await page.goto(url + '?lang=en&paper=2024-mar');
          const pdfCount = expected.filter(q => q.year === 2024 && !published.has(q.id)).length;
          if (pdfCount) {
            await page.getByText('Find other questions in the PDF').click();
            assert.equal(await page.locator('.ep-locators a').count(), pdfCount);
          }
          await page.goto(url + '?lang=en&paper=2023-mar');
          await page.locator('.ep-paper-detail summary').click();
          await page.getByText('including Q28 and Q42 respectively', { exact: false }).waitFor();
          assert.equal(await page.locator('.ep-paper-detail').getByRole('link', { name: /^Download PDF · / }).count(), 1);
          assert.equal(await page.locator('#epReveal').count(), 0);

          await page.goto(url + '?lang=en');
          const downloaded = page.waitForEvent('download');
          await page.locator('.ep-card a[download]').first().click();
          const download = await downloaded;
          const firstPaper = manifest.papers[0];
          assert.equal(download.suggestedFilename(), pdfLinks.filename(firstPaper));
          assert.equal(download.url(), new URL(pdfLinks.href(firstPaper), url).href);
          const downloadedPath = await download.path();
          assert.equal(crypto.createHash('sha256').update(fs.readFileSync(downloadedPath)).digest('hex'),
            firstPaper.mathsOnlyPdf.sha256, 'Download must contain the verified Mathematics extract');

          const redirects = fs.readFileSync(path.join(stage, '_redirects'), 'utf8');
          assert(!redirects.split('\n').filter(line => line && !line.startsWith('#')).some(line => line.includes('/exam-papers/pdfs/')),
            'Mathematics download paths must never redirect to all-subject bundles');
          const publicG12 = JSON.parse(fs.readFileSync(path.join(stage, 'site/exam-papers/g12/manifest.json')));
          for (const paper of [...manifest.papers, ...publicG12.papers]) {
            const asset = await ctx.request.get(new URL(pdfLinks.href(paper), url).href, { maxRedirects: 0 });
            assert.equal(asset.status(), 200, paper.id + ' Mathematics download');
            assert.equal(asset.headers()['content-type'], 'application/pdf');
            const bytes = await asset.body();
            assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
            assert.equal(bytes.length, paper.mathsOnlyPdf.fileSizeBytes);
            assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), paper.mathsOnlyPdf.sha256);
          }
          await page.goto(srv.origin + '/site/?class=10&question=c10-1-1-6-q8&lang=en');
          await page.locator('body:not(.ver-starting)').waitFor();
          const reference = page.getByRole('link', { name: 'Asked in March 2026 · 1 mark' });
          await reference.click();
          await page.locator('.ep-prompt').waitFor();
          assert.equal(new URL(page.url()).searchParams.get('question'), 'tn-g10-2026-q01');
          await page.locator('.ep-source summary').click();
          await page.getByRole('link', { name: 'Open textbook question' }).click();
          assert.equal(new URL(page.url()).searchParams.get('question'), 'c10-1-1-6-q8');
          await page.goto(srv.origin + '/site/?class=10&question=c10-1-1-5-q8&lang=en');
          await page.locator('body:not(.ver-starting)').waitFor();
          assert.equal(await page.locator('#textbookExamReference').count(), 0, 'A partial match must never get an exact exam label');
          await page.goto(url);
          await page.locator('#epTabG12').click();
          await page.locator('#epG12LockedTitle').waitFor();
          assert.equal(await page.locator('.ep-card').count(), 0, 'A locked site must keep its reviewer gate');
          await page.goto(url + '?class=12&mode=public&lang=ta');
          await page.locator('.ep-card').first().waitFor();
          assert.equal(await page.locator('.ep-card').count(), publicG12.papers.length, 'Explicit public links can open the published catalogue');

          // Requests to Grade 12 are blocked before the reviewer authenticates.
          for (const asset of ['', 'manifest.json', 'pdfs/tn-g12-2026-mar-maths.pdf']) {
            const response = await ctx.request.get(srv.origin + '/site/g12-preview/exam-papers/' + asset);
            assert.equal(response.status(), 401, 'Unauthenticated Grade 12 asset: ' + asset);
          }
          const unlockRes = await ctx.request.post(srv.origin + '/site/g12-preview/__auth/unlock', {
            headers: {
              'Content-Type': 'application/json',
              'Origin': srv.origin,
              'X-Requested-With': 'samacheer-g12-gate',
            },
            data: JSON.stringify({ code: TEST_CODE }),
          });
          assert.equal(unlockRes.status(), 200, 'Reviewer unlock failed');
          await page.goto(srv.origin + '/site/g12-preview/exam-papers/');
          await page.locator('.ep-card').first().waitFor();
          assert.deepEqual(await page.locator('.ep-card').evaluateAll(els => els.map(e => Number(e.dataset.year))), publicG12.papers.map(p => p.year));
          const g12PdfAuth = await ctx.request.get(srv.origin + '/site/g12-preview/exam-papers/pdfs/tn-g12-2026-mar-maths.pdf');
          assert.equal(g12PdfAuth.status(), 200);
          assert.equal(g12PdfAuth.headers()['x-frame-options'], 'SAMEORIGIN');
        }

        assert.deepEqual(errors, [], `Console/page errors at ${width}px: ${errors.join('; ')}`);
        console.log('PASS examination reader at ' + width + ' CSS px');
        await ctx.close();
      }

      const recovery = await browser.newContext({ viewport: { width: 320, height: 760 } });
      const page = await recovery.newPage();
      let failManifest = true;
      let failPractice = false;
      let finishSlowRequest;
      const slowRequest = new Promise(resolve => { finishSlowRequest = resolve; });
      await page.route(/\/exam-papers\/manifest\.json(?:\?|$)/, async route => {
        if (failManifest) {
          await slowRequest;
          return route.abort();
        }
        return route.continue();
      });
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.getByRole('status').filter({ hasText: 'Still loading' }).waitFor({ timeout: 9000 });
      finishSlowRequest();
      await page.getByRole('alert').filter({ hasText: 'Exam papers could not load' }).waitFor();
      failManifest = false;
      await page.getByRole('button', { name: 'Try again' }).click();
      await page.locator('.ep-card').first().waitFor();

      await page.route(/\/exam-papers\/chapters\/overview\.json(?:\?|$)/, route => failPractice ? route.abort() : route.continue());
      failPractice = true;
      await page.reload();
      await page.getByRole('alert').filter({ hasText: 'Practice questions could not load' }).waitFor();
      assert.equal(await page.locator('.ep-card a[download]').count(), manifest.papers.length);
      failPractice = false;
      await page.getByRole('button', { name: 'Try again' }).click();
      await page.getByRole('alert').filter({ hasText: 'Practice questions could not load' }).waitFor({ state: 'hidden' });
      assert.equal(await page.locator('.ep-card a[download]').count(), manifest.papers.length, 'Retry restores the overview and keeps every download available');

      let failPaper = true;
      await page.route('**/exam-papers/papers/2026.json', route => failPaper ? route.abort() : route.continue());
      await page.getByRole('link', { name: 'Practise · March 2026' }).click();
      await page.getByRole('alert').filter({ hasText: 'Practice questions could not load' }).waitFor();
      failPaper = false;
      await page.getByRole('button', { name: 'Try again' }).click();
      await page.locator('[data-exam-id="tn-g10-2026-q01"]').waitFor();

      for (const lang of ['en', 'ta']) {
        for (const question of ['tn-g10-2025-q01', 'tn-g10-2026-q02', 'tn-g10-2026-q30']) {
          await page.goto(url + '?' + new URLSearchParams({ lang, question, answer: '1' }));
          await page.locator('#epSolution').waitFor();
          await page.addStyleTag({ content: 'html { font-size: 200%; }' });
          await visibleFits(page, '320px / 200% text');
          assert.equal(await page.locator('#epReveal').isVisible(), true);
          assert.equal(await page.locator('.ep-final math').count(), 1);
          await page.waitForFunction(() => [...document.querySelectorAll('.triggle-tex')].every(formula =>
            formula.scrollWidth <= formula.clientWidth + 1 || formula.tabIndex === 0));
        }
      }
      // A partial fetch failure in a bookmarked chapter retains the actual language and filters.
      let failChapter = true;
      await page.route(/\/chapters\/1\.json(?:\?|$)/, route => failChapter ? route.abort() : route.continue());
      await page.goto(url + '?lang=ta&view=chapters&chapter=1&marks=5');
      await page.getByRole('alert').waitFor();
      assert.equal(await page.locator('[data-exam-id]').count(), 0);
      failChapter = false;
      await page.getByRole('button', {name:'மீண்டும் முயலவும்'}).click();
      await page.locator('[data-exam-id^="tn-g10-"]').first().waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
      assert.equal(new URL(page.url()).searchParams.get('marks'), '5');
      assert.equal(new URL(page.url()).searchParams.get('chapter'), '1');
      await recovery.close();
      console.log('PASS Grade 10 examination reader, all source IDs and languages, chapter filters, 8 viewports, 200% text, recovery, reference links and Grade 12 access');
    } finally {
      await browser.close();
      await srv.close();
    }
  } finally {
    fs.rmSync(stage, { recursive: true, force: true });
  }
})();
