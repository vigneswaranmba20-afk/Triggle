'use strict';

const hash = data => require('node:crypto').createHash('sha256').update(data).digest('hex');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {setTimeout: delay} = require('node:timers/promises');
const {chromium} = require('playwright');
const {buildStudentRelease} = require('./build_student_release.cjs');
const {launchOptions} = require('./dashboard_test_support.cjs');

const repo = path.resolve(__dirname, '../..');
const site = path.resolve(__dirname, '..');
const LEGACY_TRIGGLE_COMMIT = 'd00543c';
const ready = page => page.locator('body:not(.ver-starting)').waitFor();

async function buildCommitRelease(commit, outDir) {
  const srcDir = path.join(outDir, 'src');
  const staged = path.join(outDir, 'staged');
  await fs.mkdir(srcDir, {recursive: true});
  await fs.mkdir(path.join(staged, 'site'), {recursive: true});
  const tarPath = path.join(outDir, 'src.tar');
  execFileSync('git', ['archive', '--output=' + tarPath, commit, 'index.html', 'site'], {cwd: repo, stdio: 'inherit'});
  execFileSync('tar', ['-xf', tarPath, '-C', srcDir]);
  await fs.rm(tarPath, {force: true});
  await fs.cp(path.join(srcDir, 'index.html'), path.join(staged, 'index.html'));
  await fs.cp(path.join(srcDir, 'site'), path.join(staged, 'site'), {recursive: true});
  execFileSync(process.execPath, [path.join(srcDir, 'site/tools/build_student_release.cjs'), path.join(staged, 'site')], {stdio: 'inherit'});
  execFileSync('python3', [path.join(srcDir, 'site/tools/adapt_cloudflare_release.py'), staged], {stdio: 'inherit'});
  return staged;
}

function makeVersionedVariant(html, worker, fromVer, toVer) {
  return {
    version: toVer,
    html: html.replaceAll(fromVer, toVer),
    worker: worker.replaceAll(fromVer, toVer).replace(hash(html), hash(html.replaceAll(fromVer, toVer))),
  };
}

async function createMultiReleaseServer(legacyRoot, currentRoot) {
  const newHtml = await fs.readFile(path.join(currentRoot, 'site/index.html'), 'utf8');
  const newWorker = await fs.readFile(path.join(currentRoot, 'site/service-worker.js'), 'utf8');
  const v1 = JSON.parse(newWorker.match(/^const release = (.+);$/m)[1]);

  const v2 = makeVersionedVariant(newHtml, newWorker, v1.version, '2222222222222222');
  // Delay the first activation request and nearby duplicates. The tabs must
  // continue coordinating after the original dialog-close and idle events.
  const activation = 'pending ||= coordinate().finally(() => { pending = null; });';
  assert(v2.worker.includes(activation));
  v2.worker = v2.worker.replace(activation, `
    self.testActivationReadyAt ??= Date.now() + 1500;
    if (Date.now() < self.testActivationReadyAt) return;
    ${activation}
  `);
  const v3 = makeVersionedVariant(newHtml, newWorker, v1.version, '3333333333333333');
  const v4 = makeVersionedVariant(newHtml, newWorker, v1.version, '4444444444444444');
  const broken = makeVersionedVariant(newHtml, newWorker, v1.version, 'bbbbbbbbbbbbbbbb');
  const brokenWorker = broken.worker.replace(v1.shell[0], './assets/interrupted-download.css');

  let fault;
  let active = 'legacy'; // 'legacy' | 'v1' | 'v2' | 'v3' | 'v4' | 'mismatched' | 'interrupted'
  const types = {
    '.html': 'text/html', '.mjs': 'application/javascript', '.js': 'application/javascript', '.json': 'application/json',
    '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
    '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json',
    '.xml': 'application/xml',
  };

  const server = http.createServer(async (req, res) => {
    const {pathname, search} = new URL(req.url, 'http://localhost');
    res.setHeader('Cache-Control', 'no-cache');
    if (pathname === '/site/revision/index.html') {
      res.writeHead(308, {Location:'/site/revision/' + search}).end();
      return;
    }
    if (pathname === '/site/' && Number.isInteger(fault)) {
      res.writeHead(fault, {'Content-Type':'text/plain'}).end('unavailable');
      return;
    }
    if (pathname === '/site/release.json' && fault === 'metadata') {
      res.writeHead(200, {'Content-Type':'application/json'}).end('{"version":"wrong"}');
      return;
    }
    if (pathname.endsWith(v1.shell[1].slice(1)) && fault === 'html') {
      res.writeHead(200, {'Content-Type':'text/html'}).end('<p>CDN fallback</p>');
      return;
    }
    if (pathname === '/site/index.html') {
      res.writeHead(308, {Location: '/site/' + search}).end();
      return;
    }
    if (pathname === '/site') {
      res.writeHead(308, {Location: '/site/' + search}).end();
      return;
    }
    if (pathname === '/site/assets/interrupted-download.css') {
      res.writeHead(500).end('Simulated interrupted download');
      return;
    }
    if (pathname === '/site/release.json' && active !== 'legacy') {
      const candidate = {v1:{version:v1.version,worker:newWorker}, v2, v3, v4, mismatched:v2,
        interrupted:{version:broken.version,worker:brokenWorker}}[active];
      res.writeHead(200, {'Content-Type': types['.json']}).end(JSON.stringify({
        target:'cloudflare', version:candidate.version, worker:hash(candidate.worker),
        shell:JSON.parse(candidate.worker.match(/^const release = (.+);$/m)[1]).integrity['./'],
      }));
      return;
    }
    if (pathname === '/site/service-worker.js') {
      let body;
      if (active === 'legacy') body = await fs.readFile(path.join(legacyRoot, 'site/service-worker.js'), 'utf8');
      else if (active === 'v1') body = newWorker;
      else if (active === 'v2' || active === 'mismatched') body = v2.worker;
      else if (active === 'v3') body = v3.worker;
      else if (active === 'v4') body = v4.worker;
      else if (active === 'interrupted') body = brokenWorker;
      res.writeHead(200, {'Content-Type': types['.js']}).end(body);
      return;
    }
    if (pathname === '/site/') {
      let body;
      if (active === 'legacy') body = await fs.readFile(path.join(legacyRoot, 'site/index.html'), 'utf8');
      else if (active === 'v1' || active === 'mismatched') body = newHtml; // mismatched serves v1 HTML with v2 SW!
      else if (active === 'v2') body = v2.html;
      else if (active === 'v3') body = v3.html;
      else if (active === 'v4') body = v4.html;
      else if (active === 'interrupted') body = broken.html;
      res.writeHead(200, {'Content-Type': types['.html']}).end(body);
      return;
    }
    const rootDir = active === 'legacy' ? legacyRoot : currentRoot;
    const file = path.resolve(rootDir, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    try {
      assert(file.startsWith(rootDir + path.sep));
      const body = await fs.readFile(file);
      res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'application/octet-stream'}).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });

  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return {
    base: `http://127.0.0.1:${server.address().port}/site/`,
    versions: {v1: v1.version, v2: v2.version, v3: v3.version, v4: v4.version},
    fail(value) { fault = value; },
    setMode(next) { active = next; },
    close: () => new Promise(resolve => server.close(resolve)),
  };
}

async function pollUntil(fn, timeoutMs = 20000, label = 'condition') {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      if (await fn()) return;
    } catch {}
    await delay(100);
  }
  throw new Error('Timed out waiting for ' + label);
}

async function run() {
  let hasLegacyCommit = true;
  try {
    execFileSync('git', ['cat-file', '-e', `${LEGACY_TRIGGLE_COMMIT}^{commit}`], {cwd: repo, stdio: 'ignore'});
  } catch {
    hasLegacyCommit = false;
  }
  if (!hasLegacyCommit) {
    if (process.env.TRIGGLE_REQUIRE_MIGRATION_HISTORY === '1') {
      throw new Error(`Required historical release ${LEGACY_TRIGGLE_COMMIT} is missing`);
    }
    console.log(`SKIP full git-history artifact build (${LEGACY_TRIGGLE_COMMIT} not in shallow clone)`);
    return;
  }

  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'triggle-phoenix-'));
  let host;
  let browser;
  try {
    const legacyDir = await buildCommitRelease(LEGACY_TRIGGLE_COMMIT, path.join(temp, 'legacy'));
    const currentDir = path.join(temp, 'current');
    await fs.mkdir(path.join(currentDir, 'site'), {recursive: true});
    await fs.cp(path.resolve(repo, 'index.html'), path.join(currentDir, 'index.html'));
    await fs.cp(site, path.join(currentDir, 'site'), {recursive: true});
    buildStudentRelease(path.join(currentDir, 'site'));
    execFileSync('python3', [path.join(site, 'tools/adapt_cloudflare_release.py'), currentDir], {stdio: 'inherit'});

    host = await createMultiReleaseServer(legacyDir, currentDir);
    browser = await chromium.launch(launchOptions());
    const context = await browser.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
    const page = await context.newPage();

    // 1. Install REAL previous Triggle production release (d00543c)
    await page.goto(host.base);
    await ready(page);
    await page.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated');
    assert.equal(await page.locator('.home-wordmark b').innerText(), 'Triggle.');
    // Save Tamil preference, learned progress, and download g10-ch6 offline in old Triggle
    await page.locator('#langTa').click();
    await page.goto(host.base + '?class=9&question=g9-ch3-ex3.2-q1-i');
    await ready(page);
    await page.locator('#markDone').evaluate(el => el.click());
    await page.goto(host.base + '?class=10&chapter=g10-ch6&section=concepts&concept=0');
    await ready(page);
    await page.locator('html[data-offline-ready="true"]').waitFor({timeout: 30000});
    const legacyVersion = await page.locator('html').getAttribute('data-student-release');
    assert(legacyVersion && legacyVersion !== host.versions.v1);

    // 2. Deploy Samacheer Maths v1 while user reopens in normal browsing
    host.setMode('v1');
    await page.goto(host.base);
    await pollUntil(async () => {
      return await page.evaluate(async v1 => {
        const reg = await navigator.serviceWorker.getRegistration();
        const keys = await caches.keys();
        return reg?.active?.state === 'activated' && !reg.waiting && !reg.installing &&
          keys.length === 1 && keys[0] === 'triggle-lightspeed-' + v1 &&
          navigator.serviceWorker.controller === reg.active;
      }, host.versions.v1);
    }, 30000, 'real Triggle d00543c -> Samacheer Maths v1 SW takeover');

    // Next normal navigation/reload serves Samacheer Maths with progress, Tamil, and offline g10-ch6 preserved
    await page.reload();
    await ready(page);
    assert.equal(await page.locator('html').getAttribute('data-student-release'), host.versions.v1);
    assert.equal(await page.locator('.home-wordmark b').innerText(), 'Samacheermaths');
    assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('triggle.learned.v119'))), ['g9-ch3-ex3.2-q1-i']);
    await context.setOffline(true);
    await page.goto(host.base + '?class=10&chapter=g10-ch6&section=concepts&concept=0');
    await ready(page);
    await page.locator('#chapterSectionContent [data-detail-view]:not([hidden])').waitFor();
    await context.setOffline(false);
    console.log('PASS Phoenix 1: Real d00543c Triggle production artifact -> Samacheer Maths migration (progress, Tamil & offline g10-ch6 preserved)');

    // 3. Verify interrupted download & mismatched release version are rejected atomically
    await page.goto(host.base);
    await ready(page);
    for (const [mode, fault] of [['interrupted'], ['mismatched'], ['v2','metadata'], ['v2','html']]) {
      host.setMode(mode);
      host.fail(fault);
      await page.evaluate(async () => {
        const reg = await navigator.serviceWorker.ready;
        await reg.update().catch(() => {});
        const inst = reg.installing;
        if (inst && inst.state !== 'redundant') {
          await new Promise(resolve => inst.addEventListener('statechange', () => {
            if (inst.state === 'redundant') resolve();
          }));
        }
      });
      const state = await page.evaluate(async () => ({
        ver: document.documentElement.getAttribute('data-student-release'),
        keys: await caches.keys(),
        waiting: Boolean((await navigator.serviceWorker.ready).waiting),
      }));
      assert.equal(state.ver, host.versions.v1);
      assert.deepEqual(state.keys, ['triggle-lightspeed-' + host.versions.v1]);
      assert.equal(state.waiting, false);
    }
    host.fail(null);
    host.setMode('v1');
    const probe = await context.newPage();
    for (const status of [401,403,404,503]) {
      host.fail(status);
      const response = await probe.goto(host.base);
      assert.equal(response.status(), status === 503 ? 200 : status);
      if (status === 503) assert.equal(await probe.getAttribute('html','data-student-release'), host.versions.v1);
    }
    host.fail(null);
    await probe.close();
    console.log('PASS FRESH: invalid metadata, HTML-as-JS, explicit 401/403/404 and coherent 503 fallback');
    console.log('PASS Phoenix 2: Interrupted download and mismatched shell/SW release rejected atomically without mixing versions');

    // An unfinished MCQ and a memory test must outlive another tab's activation request.
    const study = await context.newPage();
    await study.goto(host.base + '?class=9&lang=ta&question=g9-ch2-ex9-q20');
    const answer = study.locator('.triggle-mcq-btn').first();
    await answer.click();
    const sheet = await context.newPage();
    // Migrate a legacy rating, then keep a revealed second card open.
    await sheet.addInitScript(() => {
      sessionStorage.setItem('revision-v1:g9-ch1', JSON.stringify({set:'again'}));
      sessionStorage.setItem('revision-v1:g9-ch2', JSON.stringify({real1:'again'}));
    });
    await sheet.goto(host.base + 'revision/index.html?grade=9&chapter=1&lang=ta#set');
    await sheet.locator('#set').waitFor();
    assert.equal(new URL(sheet.url()).hash, '#set');
    const pilotRating = () => sheet.evaluate(() => JSON.parse(localStorage.getItem('revision-v2:g9-ch1:mark:set')).confidence);
    assert.equal(await pilotRating(), 'forgot');
    assert.equal(await sheet.locator('.modes').count(),0,'Chapter 1 hides recall but preserves migrated ratings');
    assert.equal(await sheet.locator('article.paper .actions').count(),0);
    if(await sheet.locator('#set .bookmark').getAttribute('aria-pressed')!=='true') await sheet.locator('#set .bookmark').click();
    assert.equal(await sheet.locator('#set .bookmark').getAttribute('aria-pressed'),'true');
    await sheet.goto(host.base + 'revision/index.html?grade=9&chapter=2&lang=ta#real1');
    await sheet.locator('#real1').waitFor();
    assert.equal(new URL(sheet.url()).hash,'#real1');
    const rating = () => sheet.evaluate(() => JSON.parse(localStorage.getItem('revision-v2:g9-ch2:mark:real1')).confidence);
    assert.equal(await rating(), 'forgot');
    await sheet.locator('.modes button').nth(1).click();
    await sheet.locator('[data-deck=all]').click();
    await sheet.locator('.reveal').click();
    await sheet.locator('.got').click();
    assert.equal(await rating(), 'got');
    const nextTopic = await sheet.locator('article.focus').getAttribute('id');
    assert.notEqual(nextTopic, 'real1');
    await sheet.locator('.reveal').click();
    const sheetStart = await sheet.evaluate(() => performance.timeOrigin);
    const initial = await study.evaluate(() => performance.timeOrigin);

    // 4. Active interaction deferral + Multi-tab coordination
    const tab2 = await context.newPage();
    await tab2.goto(host.base + '?class=10&question=c10-4-ex4-1-q1-i');
    await ready(tab2);
    // Open diagram modal in Tab 2 so Tab 2 is actively busy
    await tab2.locator('#inlineFigureOpen').click();
    await tab2.locator('#figureDialog[open]').waitFor();

    let tab1Loads = 0;
    let tab2Loads = 0;
    page.on('load', () => { tab1Loads++; });
    tab2.on('load', () => { tab2Loads++; });

    host.setMode('v2');
    await page.evaluate(async () => {
      const reg = await navigator.serviceWorker.ready;
      await reg.update();
    });
    await pollUntil(() => page.evaluate(async () => Boolean((await navigator.serviceWorker.ready).waiting)), 15000, 'v2 waiting while Tab 2 has open diagram');
    await delay(3200);
    await page.evaluate(async () => (await navigator.serviceWorker.ready).waiting.postMessage({type:'triggle-skip-waiting'}));
    await delay(300);
    assert.equal(await study.evaluate(() => performance.timeOrigin), initial);
    assert.equal(await answer.getAttribute('aria-pressed'), 'true');
    assert.equal(await rating(), 'got');
    assert.equal(await sheet.evaluate(() => performance.timeOrigin), sheetStart);
    assert.equal(await sheet.locator('article.focus').getAttribute('id'), nextTopic);
    assert(await sheet.locator('.answer .material').isVisible());
    assert.equal(await sheet.evaluate(() => JSON.parse(sessionStorage.getItem('revision-v1:g9-ch1')).set), 'again');
    assert.equal(await sheet.evaluate(() => JSON.parse(sessionStorage.getItem('revision-v1:g9-ch2')).real1), 'again');
    assert.equal(await pilotRating(),'forgot');
    assert.equal(await sheet.evaluate(()=>JSON.parse(localStorage.getItem('revision-v2:g9-ch1:save:set')).value),true);
    await study.close();
    assert.equal(tab1Loads, 0, 'Tab 1 must not reload while Tab 2 is busy');
    assert.equal(tab2Loads, 0, 'Tab 2 must not be interrupted while diagram dialog is open');

    // An active recall card alone must continue to block takeover after the
    // diagram and MCQ close, even when the interaction cooldown has expired.
    await tab2.locator('#closeDiagram').click();
    await delay(3200);
    await page.evaluate(async () => (await navigator.serviceWorker.ready).waiting.postMessage({type:'triggle-skip-waiting'}));
    await delay(500);
    assert.equal(await sheet.evaluate(() => performance.timeOrigin), sheetStart);
    assert.equal(tab1Loads + tab2Loads, 0);
    await sheet.locator('.modes button').first().click();
    await pollUntil(async () => {
      const [ok1, ok2] = await Promise.all([
        page.evaluate(v2 => document.documentElement.getAttribute('data-student-release') === v2, host.versions.v2).catch(() => false),
        tab2.evaluate(v2 => document.documentElement.getAttribute('data-student-release') === v2, host.versions.v2).catch(() => false),
      ]);
      return ok1 && ok2;
    }, 20000, 'both tabs to coordinate activation and reload to v2');
    await delay(400);
    assert.equal(tab1Loads, 1, 'Tab 1 must reload exactly once');
    assert.equal(tab2Loads, 1, 'Tab 2 must reload exactly once');
    await sheet.locator('#real1').waitFor();
    assert.equal(await rating(), 'got');
    assert.equal(await sheet.evaluate(() => JSON.parse(localStorage.getItem('revision-v2:g9-ch2:deck')).index), 1);
    await sheet.goto(host.base + 'revision/index.html?grade=9&chapter=1&lang=ta#set');
    await sheet.locator('#set').waitFor();
    assert.equal(await pilotRating(),'forgot');
    assert.equal(await sheet.locator('#set .bookmark').getAttribute('aria-pressed'),'true');
    assert.equal(await sheet.locator('.modes').count(),0);
    await sheet.close();
    await tab2.close();
    console.log('PASS Phoenix 3: Multi-tab coordination deferred v2 while diagram modal was open, then refreshed both tabs once');

    // 5. Three consecutive upgrades (v2 -> v3 -> v4) + offline recovery + loop guard
    for (const [mode, ver] of [['v3', host.versions.v3], ['v4', host.versions.v4]]) {
      let loads = 0;
      const onLoad = () => { loads++; };
      page.on('load', onLoad);
      host.setMode(mode);
      await Promise.all([
        page.waitForEvent('load'),
        page.evaluate(() => window.dispatchEvent(new Event('online'))),
      ]);
      await pollUntil(() => page.evaluate(async v => {
        const reg = await navigator.serviceWorker.getRegistration();
        const keys = await caches.keys();
        return document.documentElement.getAttribute('data-student-release') === v &&
          keys.length === 1 && keys[0] === 'triggle-lightspeed-' + v &&
          reg?.active?.state === 'activated' && navigator.serviceWorker.controller === reg.active;
      }, ver), 20000, 'upgrade to ' + mode);
      await ready(page);
      await delay(300);
      page.off('load', onLoad);
      assert.equal(loads, 1, `Expected 1 reload for ${mode}, got ${loads}`);
    }

    // Verify offline recovery after 3 consecutive upgrades (v1 -> v2 -> v3 -> v4)
    await context.setOffline(true);
    await page.goto(host.base + '?class=10&chapter=g10-ch6&section=concepts&concept=0');
    await ready(page);
    await page.locator('#chapterSectionContent [data-detail-view]:not([hidden])').waitFor();
    assert.equal(await page.locator('html').getAttribute('data-student-release'), host.versions.v4);
    assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('triggle.learned.v119'))), ['g9-ch3-ex3.2-q1-i']);
    await context.setOffline(false);
    console.log('PASS Phoenix 4: Three consecutive upgrades (v1->v2->v3->v4) preserved offline chapter, progress, and Tamil');

    // Verify infinite reload loop guard
    let loopLoads = 0;
    page.on('load', () => { loopLoads++; });
    await page.evaluate(() => {
      sessionStorage.setItem('triggle.sw.reloaded.v1', JSON.stringify({
        version: document.documentElement.dataset.studentRelease,
        at: Date.now(),
        count: 1,
      }));
      navigator.serviceWorker.dispatchEvent(new Event('controllerchange'));
    });
    await delay(400);
    assert.equal(loopLoads, 0, 'Loop guard must block repeated reload for the same release');
    console.log('PASS Phoenix 5: Infinite reload loop guard verified');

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
