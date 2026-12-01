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
      // 1. Test mobile widths 320px, 390px, 412px, 430px
      for (const width of [320, 390, 412, 430]) {
        const ctx = await browser.newContext({ viewport: { width, height: 800 }, isMobile: true, serviceWorkers: 'block' });
        const page = await ctx.newPage();
        const errors = [];
        const pdfRequests = [];
        page.on('pageerror', e => errors.push(e.message));
        page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
        page.on('request', r => { if (r.url().endsWith('.pdf')) pdfRequests.push(r.url()); });

        // Home entry link check
        await page.goto(srv.origin + '/site/');
        await page.locator('body:not(.ver-starting)').waitFor();
        const entry = page.locator('a[data-exam-papers-entry]');
        await entry.waitFor();
        const homeOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        assert.equal(homeOverflow, false, `Home horizontal overflow at ${width}px`);

        // Navigate to Public Exam Papers
        await entry.click();
        await page.locator('.ep-card').first().waitFor();
        assert.equal(pdfRequests.length, 0, 'PDFs must NOT be fetched before user clicks View/Download');

        // Verify 5 Grade 10 papers newest first
        const years = await page.locator('.ep-card').evaluateAll(els => els.map(e => Number(e.dataset.year)));
        assert.deepEqual(years, [2026, 2025, 2024, 2023, 2022]);
        const epOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        assert.equal(epOverflow, false, `Exam Papers horizontal overflow at ${width}px`);

        // Tamil toggle parity
        await page.click('#epLangTa');
        assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
        assert((await page.locator('#epHeading').innerText()).includes('பொதுத் தேர்வு'));
        const taOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        assert.equal(taOverflow, false, `Exam Papers Tamil overflow at ${width}px`);
        await page.click('#epLangEn');

        // Validate public source-only cards and the new preparation tools.
        assert.equal(await page.locator('.ep-card [data-view-paper], .ep-card a[download]').count(), 0);
        const paperHref = await page.locator('.ep-card a').first().getAttribute('href');
        assert.equal(paperHref, 'https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/SSLC_2026_Q.pdf#page=77');
        await page.locator('#epPreparationLink').click();
        await page.locator('.ei-list > li').first().waitFor();
        assert.equal(await page.locator('.ei-list > li').count(), 138);
        await page.locator('.ei-frequency summary').click();
        assert.equal(await page.locator('.ei-frequency tbody tr').count(), 8);
        assert.equal(await page.locator('.ei-frequency td').evaluateAll(cells => cells.reduce((sum, e) => sum + Number(e.textContent), 0)), 138);
        for (const locale of ['en', 'ta']) {
          await page.click(locale === 'ta' ? '#epLangTa' : '#epLangEn');
          assert.equal(await page.locator('#epHomeLink').getAttribute('aria-label'), locale === 'ta' ? 'முகப்பு' : 'Home');
          const worked = page.locator('.ei-list > li > details');
          assert.equal(await worked.count(), 10);
          for (const solution of await worked.all()) {
            await solution.locator('summary').evaluate(el => { if (!el.parentElement.open) el.click(); });
            assert.equal(await solution.locator('.katex').count(), (await solution.locator('li').count()) + 1);
            assert.equal(await solution.locator('[data-math-error]').count(), 0);
            const tooWide = await solution.locator('.ei-math').evaluateAll(forms =>
              forms.filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.firstElementChild.dataset.mathFallback));
            assert.deepEqual(tooWide, [], `Exam solution overflow: ${locale} ${width}px`);
            if (locale === 'ta') assert.match(await solution.locator('ol').innerText(), /[\u0b80-\u0bff]/u);
          }
          for (const id of ['periodic-checks', 'principal-square-root', 'external-tangents', 'die-and-coin']) {
            const card = page.locator('#' + id);
            await card.locator('summary').first().evaluate(el => { if (!el.parentElement.open) el.click(); });
            assert.equal(await card.locator('.katex').count(), 5);
            assert.equal(await card.locator('[data-math-error]').count(), 0);
            const tooWide = await card.locator('.ei-math').evaluateAll(forms =>
              forms.filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.firstElementChild.dataset.mathFallback));
            assert.deepEqual(tooWide, [], `Practice formula overflow: ${id} ${locale} ${width}px`);
          }
        }
        await page.locator('#external-tangents details details summary').click();
        const graphic = page.locator('#external-tangents img');
        assert.match(await graphic.getAttribute('alt'), /வட்டங்கள்/);
        await graphic.evaluate(img => img.decode());
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false);
        await page.selectOption('select[name="year"]', '2026');
        await page.selectOption('select[name="relation"]', 'exact');
        assert.equal(await page.locator('.ei-list > li').count(), 3);
        await page.click('#epLangEn');
        assert.equal(await page.locator('select[name="year"]').inputValue(), '2026');
        assert.equal(await page.locator('.ei-list > li').count(), 3);
        await page.selectOption('select[name="chapter"]', '8');
        assert.equal(await page.locator('.ei-list > li').count(), 0);
        assert.equal(await page.locator('.ei-preparation button').isEnabled(), false);
        await page.selectOption('select[name="chapter"]', '');
        const downloaded = page.waitForEvent('download');
        await page.getByRole('button', {name: 'Download revision list (CSV)'}).click();
        const csv = fs.readFileSync(await (await downloaded).path(), 'utf8');
        assert.equal(csv.split('\r\n').length, 4);
        assert.match(csv, /SSLC_2026_Q\.pdf#page=78/);
        assert(!csv.includes('2024'));

        if (width === 390) {
          const legacy = fs.readFileSync(path.join(stage, '_redirects'), 'utf8');
          assert(legacy.includes('/site/exam-papers/pdfs/tn-g10-2026-mar-maths.pdf ' + paperHref + ' 302'));
          const oldAsset = await ctx.request.get(srv.origin + '/site/exam-papers/pdfs/tn-g10-2026-mar-maths.pdf');
          assert.equal(oldAsset.status(), 404, 'Legacy path must not serve a local PDF');
          const exercise = page.locator('[data-exam-id="tn-g10-2026-q01"] a').last();
          await exercise.click();
          await page.locator('body:not(.ver-starting)').waitFor();
          assert.equal(new URL(page.url()).searchParams.get('question'), 'c10-1-1-6-q8');
          await page.goBack();
          await page.locator('#epPreparationLink').waitFor();

          // Grade 12 tab on public page must show reviewer-locked state, NOT Grade 12 papers
          await page.click('#epTabG12');
          await page.locator('#epG12LockedTitle').waitFor();
          assert.equal(await page.locator('.ep-card').count(), 0, 'Public page must not render Grade 12 paper cards');

          // Direct unauthenticated request to /site/g12-preview/exam-papers/ must be 401
          const g12HtmlRes = await ctx.request.get(srv.origin + '/site/g12-preview/exam-papers/');
          assert.equal(g12HtmlRes.status(), 401, 'Unauthenticated G12 exam-papers HTML must return 401');
          const g12JsonRes = await ctx.request.get(srv.origin + '/site/g12-preview/exam-papers/manifest.json');
          assert.equal(g12JsonRes.status(), 401, 'Unauthenticated G12 exam-papers manifest must return 401');
          const g12PdfRes = await ctx.request.get(srv.origin + '/site/g12-preview/exam-papers/pdfs/tn-g12-2026-mar-maths.pdf');
          assert.equal(g12PdfRes.status(), 401, 'Unauthenticated G12 exam-papers PDF must return 401');

          // Authenticate via reviewer gate and verify Grade 12 papers unlock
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
          const g12Years = await page.locator('.ep-card').evaluateAll(els => els.map(e => Number(e.dataset.year)));
          assert.deepEqual(g12Years, [2026, 2025, 2024, 2023, 2022]);
          const g12PdfAuth = await ctx.request.get(srv.origin + '/site/g12-preview/exam-papers/pdfs/tn-g12-2026-mar-maths.pdf');
          assert.equal(g12PdfAuth.status(), 200);
          assert.equal(g12PdfAuth.headers()['x-frame-options'], 'SAMEORIGIN');
        }

        assert.deepEqual(errors, [], `Console/page errors at ${width}px: ${errors.join('; ')}`);
        await ctx.close();
      }
      console.log('PASS Exam Intelligence V1.1 browser suite: mobile bilingual index, filters, formulas, geometry, CSV, official links and Grade 12 reviewer auth security');
    } finally {
      await browser.close();
      await srv.close();
    }
  } finally {
    fs.rmSync(stage, { recursive: true, force: true });
  }
})();
