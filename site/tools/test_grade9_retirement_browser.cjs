'use strict';

const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');

const siteRoot = path.resolve(__dirname, '..');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

function startServer() {
  const server = http.createServer((req, res) => {
    const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
    let filePath = path.join(siteRoot, reqPath === '/' ? 'index.html' : reqPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }
    if (!filePath.startsWith(siteRoot + path.sep) || !fs.existsSync(filePath)) {
      res.statusCode = 404;
      return res.end('Not found');
    }
    res.setHeader('Content-Type', mime[path.extname(filePath)] || 'application/octet-stream');
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

(async () => {
  const server = await startServer();
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({viewport: {width: 1280, height: 800}});
    await page.goto(`${base}/index.html`, {waitUntil: 'networkidle'});

    const gradeCards = await page.$$eval('.discover-grade', els =>
      els.map(el => ({
        grade: el.getAttribute('data-grade'),
        text: el.textContent.replace(/\s+/g, ' ').trim(),
      }))
    );
    assert(gradeCards.length >= 1, 'Expected at least Class 10 on homepage');
    assert(!gradeCards.some(c => c.grade === '9' || /\bClass\s*9\b/i.test(c.text)),
      'Class 9 must not appear on the homepage');
    assert(gradeCards.some(c => c.grade === '10'), 'Class 10 must appear on the homepage');

    const retiredRoutes = [
      '/index.html?class=9',
      '/index.html?chapter=g9-ch1',
      '/index.html?question=g9-ch1-ex1.1-q1',
      '/class9-classic.html',
      '/grades.html?class=9',
      '/revision/index.html?grade=9',
    ];
    for (const route of retiredRoutes) {
      await page.goto(`${base}${route}`, {waitUntil: 'networkidle'});
      const finalUrl = new URL(page.url());
      assert(finalUrl.pathname.endsWith('/index.html') || finalUrl.pathname === '/',
        `Retired route ${route} should redirect to homepage, got ${finalUrl.href}`);
      assert(!finalUrl.searchParams.has('class') || finalUrl.searchParams.get('class') !== '9',
        `Retired route ${route} must not retain class=9`);
      assert(!/^g9-/.test(finalUrl.searchParams.get('chapter') || ''),
        `Retired route ${route} must not retain Grade 9 chapter`);
    }
    console.log('PASS: Grade 9 is absent from homepage and retired routes redirect to homepage');
  } finally {
    await browser.close();
    server.close();
  }
})();
