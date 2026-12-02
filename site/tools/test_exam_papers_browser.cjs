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
      const official = 'https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/SSLC_2026_Q.pdf#page=77';
      const manifest = JSON.parse(fs.readFileSync(path.join(stage, 'site/exam-papers/manifest.json')));
      const index = JSON.parse(fs.readFileSync(path.join(stage, 'site/exam-papers/intelligence.json')));
      const prompts = JSON.parse(fs.readFileSync(path.join(stage, 'site/exam-papers/questions.json')));
      const url = srv.origin + '/site/exam-papers/';
      const visibleFits = async (page, width) => {
        const measured = await page.evaluate(() => ({ layout: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
        assert(measured.scroll <= page.viewportSize().width + 1,
          `Page overflow at ${width}: ${JSON.stringify(measured)} for ${page.url()}`);
      };

      for (const width of [320, 360, 390, 412, 768, 1440]) {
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
        await page.getByRole('link', { name: /^Practise questions ·/ }).first().waitFor();
        assert.equal(pdfRequests.length, 0, 'Publisher PDFs must load only on demand');
        assert.deepEqual(await page.locator('.ep-card').evaluateAll(cards => cards.map(card => Number(card.dataset.year))),
          [2026, 2025, 2024, 2023, 2022]);
        assert.deepEqual(await page.locator('.ep-card [target="_blank"]').evaluateAll(links => links.map(link => link.href)),
          manifest.papers.map(paper => paper.officialSource.pdfUrlWithPage));
        assert.equal(await page.getByText('Partial worked answers', { exact: true }).count(), 3);
        assert.equal(await page.getByText('Answers not yet available', { exact: true }).count(), 2);
        await visibleFits(page, width);
        assert.equal(await page.locator('.ep-card-actions a').evaluateAll(links => links.every(a => a.getBoundingClientRect().height >= 44)), true);

        await page.click('#epLangTa');
        assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
        assert.match(await page.locator('#epHeading').innerText(), /பொதுத் தேர்வு/);
        assert.match(await page.locator('.ep-card').first().innerText(), /தமிழ் மற்றும் ஆங்கில வழி/);
        await visibleFits(page, width);
        await page.click('#epLangEn');

        // Real list/reader/back sequence with language, disclosure and reload.
        await page.getByRole('link', { name: /^Practise questions ·/ }).first().click();
        await page.locator('[data-exam-id="tn-g10-2026-q01"]').click();
        assert.equal(await page.locator('#epSolution').isVisible(), false);
        assert.equal(await page.locator('.ep-options li').count(), 4);
        await page.getByRole('button', { name: 'Show worked answer' }).press('Enter');
        assert.equal(await page.locator('#epReveal').getAttribute('aria-expanded'), 'true');
        await page.click('#epLangTa');
        assert.match(await page.locator('.ep-prompt').innerText(), /சமனிச்சார்பு/);
        assert.equal(await page.locator('#epSolution').isVisible(), true);
        await page.reload();
        await page.locator('#epSolution').waitFor();
        assert.equal(new URL(page.url()).searchParams.get('answer'), '1');
        await page.getByRole('link', { name: 'அடுத்த வினா' }).click();
        assert.equal(new URL(page.url()).searchParams.get('question'), 'tn-g10-2026-q02');
        assert.equal(await page.locator('#epSolution').isVisible(), false);
        await page.goBack();
        await page.locator('#epSolution').waitFor();
        assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
        await page.getByRole('link', { name: 'வினாத்தாளுக்குத் திரும்பவும்' }).click();
        await page.locator('[data-exam-id="tn-g10-2026-q01"]').waitFor();
        assert.equal(await page.evaluate(() => document.activeElement.dataset.examId), 'tn-g10-2026-q01');

        // Each existing solution must follow the complete question, in both mediums.
        for (const locale of ['en', 'ta']) {
          for (const q of index.questions.filter(q => prompts[q.id])) {
            await page.goto(url + '?' + new URLSearchParams({ lang: locale, question: q.id, answer: '1' }));
            const question = page.locator('.ep-question-text');
            const solution = page.locator('#epSolution');
            await solution.waitFor();
            assert.equal(await question.isVisible(), true);
            assert.equal(await page.locator('.ep-options li').count(), prompts[q.id].options?.length || 0);
            assert.equal(await solution.locator('.katex').count(), index.solutions[q.id].steps.length + 1);
            assert.equal(await page.locator('[data-math-error]').count(), 0);
            assert.equal(await page.locator('.ep-source a').first().getAttribute('href'),
              manifest.papers.find(paper => paper.year === q.year).officialSource.pdfUrl + '#page=' + q.pdfPage);
            if (locale === 'ta') assert.match(await question.innerText(), /[\u0b80-\u0bff]/u);
            await visibleFits(page, width);
            if (width === 320 || width === 390 || width === 412) {
              const overflow = await page.locator('.ep-solution .triggle-tex').evaluateAll(
                forms => forms.filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.dataset.mathFallback));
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
          assert.equal(await page.locator('.discover-chapter').count(), 8);
          await page.locator('.discover-chapter').first().click();
          assert.equal(await page.locator('.ep-question-list a').count(), 6);
          await page.getByRole('link', { name: 'Clear selection' }).click();
          assert.equal(await page.locator('.discover-chapter').count(), 8);
          assert.equal(new URL(page.url()).searchParams.has('chapter'), false);
          await page.locator('.discover-chapter').nth(2).click();
          await page.getByText('No worked exam questions yet', { exact: false }).waitFor();
          assert.equal(await page.locator('.ep-chapter-locators a').count(), 25);
          assert.equal(await page.locator('.ep-chapter-locators a').first().isVisible(), true);

          await page.goto(url + '?lang=ta&paper=2025-mar&question=bad');
          await page.getByRole('link', { name: 'தேர்வை நீக்கவும்' }).click();
          await page.locator('.ep-card').first().waitFor();
          await page.goto(url + '?lang=en&paper=2024-mar&question=tn-g10-2024-q43b');
          await page.getByText('A worked answer is unavailable.', { exact: false }).waitFor();
          assert.equal(await page.locator('#epReveal').count(), 0);
          await page.goto(url + '?lang=en&paper=2024-mar');
          await page.getByText('Find other questions in the PDF').click();
          assert.equal(await page.locator('.ep-locators a').count(), 41);
          await page.goto(url + '?lang=en&paper=2023-mar');
          await page.getByText('Download or Save', { exact: false }).waitFor();
          assert.equal(await page.getByRole('link', { name: 'Open official PDF', exact: false }).count(), 1);
          assert.equal(await page.locator('#epReveal').count(), 0);

          const externalRequest = page.waitForEvent('popup');
          await ctx.route('https://tnegadge.s3.ap-south-1.amazonaws.com/**', request => request.fulfill({
            contentType: 'text/html', body: 'Publisher PDF request intercepted for destination assertion',
          }));
          await page.goto(url + '?lang=en');
          await page.locator('.ep-card a').first().click();
          const popup = await externalRequest;
          await popup.waitForLoadState();
          assert.equal(popup.url(), official);
          await popup.close();

          const legacy = fs.readFileSync(path.join(stage, '_redirects'), 'utf8');
          assert(legacy.includes('/site/exam-papers/pdfs/tn-g10-2026-mar-maths.pdf ' + official + ' 302'));
          const oldAsset = await ctx.request.get(srv.origin + '/site/exam-papers/pdfs/tn-g10-2026-mar-maths.pdf');
          assert.equal(oldAsset.status(), 404, 'Legacy path must not serve a local PDF');
          await page.goto(srv.origin + '/site/?class=10&question=c10-1-1-6-q8&lang=en');
          await page.locator('body:not(.ver-starting)').waitFor();
          const reference = page.getByRole('link', { name: 'Asked in March 2026 · 1 mark' });
          await reference.click();
          await page.locator('.ep-prompt').waitFor();
          assert.equal(new URL(page.url()).searchParams.get('question'), 'tn-g10-2026-q01');
          await page.getByRole('link', { name: 'Open textbook question' }).click();
          assert.equal(new URL(page.url()).searchParams.get('question'), 'c10-1-1-6-q8');
          await page.goto(srv.origin + '/site/?class=10&question=c10-1-1-5-q8&lang=en');
          await page.locator('body:not(.ver-starting)').waitFor();
          assert.equal(await page.locator('#textbookExamReference').count(), 0, 'A partial match must never get an exact exam label');
          await page.goto(url);
          await page.locator('#epTabG12').click();
          await page.locator('#epG12LockedTitle').waitFor();
          assert.equal(await page.locator('.ep-card').count(), 0, 'The public site must not render Grade 12 papers');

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
          assert.deepEqual(await page.locator('.ep-card').evaluateAll(els => els.map(e => Number(e.dataset.year))), [2026, 2025, 2024, 2023, 2022]);
          const g12PdfAuth = await ctx.request.get(srv.origin + '/site/g12-preview/exam-papers/pdfs/tn-g12-2026-mar-maths.pdf');
          assert.equal(g12PdfAuth.status(), 200);
          assert.equal(g12PdfAuth.headers()['x-frame-options'], 'SAMEORIGIN');
        }

        assert.deepEqual(errors, [], `Console/page errors at ${width}px: ${errors.join('; ')}`);
        await ctx.close();
      }

      const recovery = await browser.newContext({ viewport: { width: 320, height: 760 } });
      const page = await recovery.newPage();
      let failManifest = true;
      let failPractice = false;
      let finishSlowRequest;
      const slowRequest = new Promise(resolve => { finishSlowRequest = resolve; });
      await page.route('**/exam-papers/manifest.json', async route => {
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

      await page.route('**/exam-papers/intelligence.json', route => failPractice ? route.abort() : route.continue());
      failPractice = true;
      await page.reload();
      await page.getByRole('alert').filter({ hasText: 'Practice questions could not load' }).waitFor();
      assert.equal(await page.locator('.ep-card [target="_blank"]').count(), 5);
      failPractice = false;
      await page.getByRole('button', { name: 'Try again' }).click();
      await page.getByRole('link', { name: /^Practise questions ·/ }).first().waitFor();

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
      await recovery.close();
      console.log('PASS Exam Intelligence V2 browser journey, 6 viewports, 200% text, bilingual mathematics, recovery, reference links and Grade 12 access');
    } finally {
      await browser.close();
      await srv.close();
    }
  } finally {
    fs.rmSync(stage, { recursive: true, force: true });
  }
})();
