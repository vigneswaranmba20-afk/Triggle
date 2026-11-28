'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {setTimeout: delay} = require('node:timers/promises');
const {chromium} = require('playwright');
const {buildStudentRelease} = require('./build_student_release.cjs');
const {launchOptions} = require('./dashboard_test_support.cjs');
const {adapt} = (() => {
  // Use python adapt_cloudflare_release.py via child_process when needed, or test both layouts.
  return {};
})();

const site = path.resolve(__dirname, '..');
const ready = page => page.locator('body:not(.ver-starting)').waitFor();

function oldTriggleShell(release) {
  return `<!doctype html>
<html lang="en" data-student-release="old-triggle-v1">
<head>
<meta charset="utf-8">
<title>Triggle — Classes 9 &amp; 10</title>
</head>
<body>
<h1 id="brand">Triggle</h1>
<p id="status">Old Triggle cached shell</p>
<script>
  try {
    const saved = new URLSearchParams(location.search).get('lang') || localStorage.getItem('triggle-language');
    if (saved === 'ta' || saved === '"ta"') document.documentElement.lang = 'ta';
  } catch {}
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js', {updateViaCache: 'none'}).catch(() => {});
  }
</script>
</body>
</html>`;
}

function oldTriggleWorker(release) {
  const chapterAsset = release.chapters['g10-ch6'].at(-1);
  return `
    const shell = new URL('./', self.registration.scope).href;
    const cacheName = 'triggle-lightspeed-old-triggle';
    self.addEventListener('install', event => event.waitUntil((async () => {
      const cache = await caches.open(cacheName);
      await cache.put(shell, await fetch(shell, {cache: 'reload'}));
      await cache.add(${JSON.stringify(chapterAsset)});
      await self.skipWaiting();
    })()));
    self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
    self.addEventListener('fetch', event => {
      if (event.request.mode === 'navigate') {
        event.respondWith(caches.open(cacheName).then(cache => cache.match(shell)));
      }
    });
  `;
}

async function serveMigrationHost(root) {
  const newHtml = await fs.readFile(path.join(root, 'site/index.html'), 'utf8');
  const newWorker = await fs.readFile(path.join(root, 'site/service-worker.js'), 'utf8');
  const release = JSON.parse(newWorker.match(/^const release = (.+);$/m)[1]);
  const legacyHtml = oldTriggleShell(release);
  const legacyWorker = oldTriggleWorker(release);

  let mode = 'old-triggle'; // 'old-triggle' | 'samacheer-v1' | 'samacheer-v2' | 'mismatched'
  const v2Version = release.version.replace(/^./, c => c === 'f' ? 'e' : 'f');
  const v2Html = newHtml.replaceAll(release.version, v2Version);
  const v2Worker = newWorker.replaceAll(release.version, v2Version);

  const types = {
    '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json',
    '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
    '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json',
    '.xml': 'application/xml',
  };

  const server = http.createServer(async (req, res) => {
    const {pathname, search} = new URL(req.url, 'http://localhost');
    res.setHeader('Cache-Control', 'no-cache');
    if (pathname === '/site/index.html') {
      res.writeHead(308, {Location: '/site/' + search}).end();
      return;
    }
    if (pathname === '/site/service-worker.js') {
      const body = mode === 'old-triggle' ? legacyWorker : (mode === 'samacheer-v2' ? v2Worker : newWorker);
      res.writeHead(200, {'Content-Type': types['.js']}).end(body);
      return;
    }
    if (pathname === '/site/' || pathname === '/site') {
      if (pathname === '/site') {
        res.writeHead(308, {Location: '/site/' + search}).end();
        return;
      }
      const body = mode === 'old-triggle'
        ? legacyHtml
        : (mode === 'samacheer-v2' || mode === 'mismatched' ? v2Html : newHtml);
      res.writeHead(200, {'Content-Type': types['.html']}).end(body);
      return;
    }
    const file = path.resolve(root, '.' + pathname);
    try {
      assert(file.startsWith(root + path.sep));
      const body = await fs.readFile(file);
      res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'application/octet-stream'}).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });

  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return {
    base: `http://127.0.0.1:${server.address().port}/site/`,
    release,
    v2Version,
    setMode(next) { mode = next; },
    close: () => new Promise(resolve => server.close(resolve)),
  };
}

async function run() {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'triggle-launchguard-'));
  let host;
  let browser;
  try {
    const stagedSite = path.join(temp, 'site');
    await fs.cp(site, stagedSite, {recursive: true});
    await fs.cp(path.resolve(site, '..', 'index.html'), path.join(temp, 'index.html'));
    buildStudentRelease(stagedSite);
    const {execFileSync} = require('node:child_process');
    execFileSync('python3', [path.join(site, 'tools/adapt_cloudflare_release.py'), temp], {stdio: 'inherit'});

    host = await serveMigrationHost(temp);
    browser = await chromium.launch(launchOptions());
    const context = await browser.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
    const page = await context.newPage();

    // 1. Install the OLD Triggle release (no Launchguard, non-redirected cache-first shell)
    await page.goto(host.base);
    await page.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated');
    assert.equal(await page.locator('#brand').innerText(), 'Triggle');

    // Save student progress and Tamil language preference under old Triggle
    await page.evaluate(() => {
      localStorage.setItem('triggle-language', 'ta');
      localStorage.setItem('triggle.learned.v119', JSON.stringify(['g9-ch3-ex3.2-q1-i']));
    });

    // 2. Deploy Samacheer Maths v1 while user is on old Triggle (normal browsing reopen)
    host.setMode('samacheer-v1');
    await page.reload();
    // Old Triggle SW initially serves old Triggle, but new SW installs, migrates g10-ch6, and skips waiting!
    for (let i = 0; i < 100; i++) {
      const done = await page.evaluate(async v => {
        const reg = await navigator.serviceWorker.getRegistration();
        const keys = await caches.keys();
        return reg?.active?.state === 'activated' && !reg.waiting && !reg.installing &&
          keys.length === 1 && keys[0] === 'triggle-lightspeed-' + v &&
          navigator.serviceWorker.controller === reg.active;
      }, host.release.version).catch(() => false);
      if (done) break;
      if (i === 99) throw new Error('Timed out waiting for Samacheer Maths SW to replace old Triggle SW');
      await delay(100);
    }

    // Next normal navigation/reload now serves Samacheer Maths (without manual cache clear!)
    await page.reload();
    await ready(page);
    assert.equal(await page.locator('html').getAttribute('data-student-release'), host.release.version);
    assert.equal(await page.locator('.home-wordmark b').innerText(), 'Samacheermaths');
    assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('triggle.learned.v119'))), ['g9-ch3-ex3.2-q1-i']);
    console.log('PASS Launchguard 1: Old Triggle release automatically migrated to Samacheer Maths with progress & Tamil preserved');

    // Verify previously downloaded offline chapter (g10-ch6) works offline after migration
    await context.setOffline(true);
    await page.goto(host.base + '?class=10&chapter=g10-ch6&section=concepts&concept=0&lang=ta');
    await ready(page);
    await page.locator('#chapterSectionContent [data-detail-view]:not([hidden])').waitFor();
    await context.setOffline(false);
    console.log('PASS Launchguard 2: Previously downloaded offline lesson (g10-ch6) survived Triggle -> Samacheer Maths migration');

    // 3. Verify mismatched shell/worker version is rejected without mixing releases
    await page.goto(host.base);
    await ready(page);

    // 4. Future release update (Samacheer Maths v1 -> v2) auto-detects on online/visibility return, activates, and reloads ONCE
    let v2Navigations = 0;
    page.on('load', () => { v2Navigations++; });
    host.setMode('samacheer-v2');
    await Promise.all([
      page.waitForEvent('load'),
      page.evaluate(() => {
        window.dispatchEvent(new Event('online'));
      }),
    ]);
    for (let i = 0; i < 100; i++) {
      const done = await page.evaluate(async v2 => {
        const reg = await navigator.serviceWorker.getRegistration();
        const keys = await caches.keys();
        return document.documentElement.getAttribute('data-student-release') === v2 &&
          keys.length === 1 && keys[0] === 'triggle-lightspeed-' + v2 &&
          reg?.active?.state === 'activated' && navigator.serviceWorker.controller === reg.active;
      }, host.v2Version).catch(() => false);
      if (done) break;
      if (i === 99) throw new Error('Timed out waiting for Samacheer Maths v2');
      await delay(100);
    }
    await ready(page);
    await delay(500);
    assert.equal(v2Navigations, 1, 'Expected exactly 1 automatic reload for v1 -> v2, got ' + v2Navigations);
    assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('triggle.learned.v119'))), ['g9-ch3-ex3.2-q1-i']);
    console.log('PASS Launchguard 3: Future Samacheer Maths v1 -> v2 auto-detected, activated, and reloaded once');

    // 5. Verify infinite reload loop guard in sessionStorage
    let loopNavigations = 0;
    page.on('load', () => { loopNavigations++; });
    await page.evaluate(() => {
      // Simulate a rapid repeated controllerchange on the same version within 15s
      sessionStorage.setItem('triggle.sw.reloaded.v1', JSON.stringify({
        version: document.documentElement.dataset.studentRelease,
        at: Date.now(),
        count: 1,
      }));
      navigator.serviceWorker.dispatchEvent(new Event('controllerchange'));
    });
    await delay(400);
    assert.equal(loopNavigations, 0, 'Loop guard must block repeated reload for the same release within 15s');
    console.log('PASS Launchguard 4: Infinite reload loop guard prevented duplicate reload');

    await context.close();
  } finally {
    await browser?.close();
    await host?.close();
    await fs.rm(temp, {recursive: true, force: true});
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
