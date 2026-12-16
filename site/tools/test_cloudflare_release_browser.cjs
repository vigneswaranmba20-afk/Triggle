'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {chromium, devices} = require('playwright');
const {launchOptions} = require('./dashboard_test_support.cjs');

const expected = new URL('https://samacheermaths.in/site/');
const timeout = 30000;
const migrationTimeout = 90000;
const mobile = {...devices['Pixel 7'], reducedMotion:'reduce'};
const brand = 'Samacheer Maths';
const shareTitle = brand;
const shareUrl = 'https://samacheermaths.in/';
const ready = page => page.locator('body:not(.ver-starting)').waitFor();
const offlineReady = page => page.locator('html[data-offline-ready="true"]').waitFor({timeout:60000});
const controlled = page => page.waitForFunction(() => !!navigator.serviceWorker.controller);
const route = (base, params, entry = './') => new URL(entry + '?' + new URLSearchParams(params), base);

// Model the production failure with the same old cache key and followed redirect.
function previousWorker(release) {
  const chapter = release.chapters['g10-ch6'].at(-1);
  return `
    const shell = new URL('./index.html', self.registration.scope).href;
    const cacheName = 'triggle-lightspeed-previous';
    self.addEventListener('install', event => event.waitUntil((async () => {
      const cache = await caches.open(cacheName);
      await cache.put(shell, await fetch(shell));
      await cache.add(${JSON.stringify(chapter)});
    })()));
    self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
    self.addEventListener('fetch', event => {
      if (event.request.mode === 'navigate') {
        event.respondWith(caches.open(cacheName).then(cache => cache.match(shell)));
      }
    });
  `;
}

async function servePages(root) {
  const worker = await fs.readFile(path.join(root, 'site/service-worker.js'), 'utf8');
  const config = JSON.parse(worker.match(/^const release = (.+);$/m)[1]);
  let currentWorker = previousWorker(config);
  const types = {
    '.html':'text/html', '.js':'application/javascript', '.json':'application/json',
    '.css':'text/css', '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.svg':'image/svg+xml',
    '.woff2':'font/woff2', '.webmanifest':'application/manifest+json', '.xml':'application/xml',
  };
  const server = http.createServer(async (req, res) => {
    const {pathname, search} = new URL(req.url, 'http://localhost');
    const redirect = {'/index.html':'/', '/site':'/site/', '/site/index.html':'/site/',
      '/site/revision/index.html':'/site/revision/'};
    res.setHeader('Cache-Control', 'no-cache');
    if (Object.hasOwn(redirect, pathname)) {
      res.writeHead(308, {Location:redirect[pathname] + search}).end();
      return;
    }
    if (pathname === '/site/service-worker.js') {
      res.writeHead(200, {'Content-Type':types['.js']}).end(currentWorker);
      return;
    }
    const file = path.resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    try {
      assert(file.startsWith(root + path.sep));
      const body = await fs.readFile(file);
      res.writeHead(200, {'Content-Type':types[path.extname(file)] || 'application/octet-stream'}).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return {
    base:new URL('http://127.0.0.1:' + server.address().port + '/site/'),
    version:config.version,
    upgrade() { currentWorker = worker; },
    close:() => new Promise(resolve => server.close(resolve)),
  };
}

async function checkShell(page, base, chapter, lang) {
  await ready(page);
  await controlled(page);
  assert.equal(new URL(page.url()).pathname, base.pathname);
  assert.equal(await page.locator('html').getAttribute('lang'), lang);
  assert.equal(await page.evaluate(() => window.TriggleStudentRelease.chapter), chapter);
  assert.equal(await page.locator('#triggleUnavailable').isHidden(), true);
}

async function question(page, base, chapter, lang, id) {
  await checkShell(page, base, chapter, lang);
  const params = new URL(page.url()).searchParams;
  assert.equal(params.get('question'), id);
  for (const selector of ['#questionText', '#stepsList', '#stepsList :is(.final-answer-value, .twd-final-value)']) {
    const node = page.locator(selector).first();
    await node.waitFor();
    assert((await node.innerText()).trim(), chapter + ' ' + lang + ' ' + selector);
  }
  const canonical = new URL(await page.locator('link[rel=canonical]').getAttribute('href'));
  assert.equal(canonical.origin + canonical.pathname, expected.href);
  assert.equal(canonical.searchParams.get('question'), id);
  assert.equal(canonical.searchParams.get('lang'), lang === 'ta' ? 'ta' : null);
}

// A Promise returned by a browser-side waitForFunction predicate can be
// considered truthy before its resolved boolean is checked. Poll the
// evaluated result explicitly, including across the expected navigation.
async function waitForMigrationState(page, label, predicate, argument) {
  const deadline = Date.now() + migrationTimeout;
  while (Date.now() < deadline) {
    try {
      const result = await page.evaluate(predicate, argument);
      if (result === true) return;
      assert.equal(result, false, label + ': expected a boolean state');
    } catch (error) {
      if (!/Execution context was destroyed|Cannot find context with specified id|Execution context is not available/i.test(error.message)) throw error;
    }
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw Error('Timed out waiting for ' + label + ' after ' + migrationTimeout + 'ms');
}

async function checkMigration(browser, local) {
  const context = await browser.newContext(mobile);
  try {
    const page = await context.newPage();
    const {base} = local;
    await page.goto(route(base, {class:10}).href);
    await ready(page);
    await waitForMigrationState(page, 'previous worker activation', async () => {
      const reg = await navigator.serviceWorker.getRegistration();
      const keys = await caches.keys();
      return reg?.active?.state === 'activated' &&
        navigator.serviceWorker.controller === reg.active &&
        !reg.installing && !reg.waiting &&
        keys.includes('triggle-lightspeed-previous');
    });
    assert(await page.evaluate(async () =>
      (await (await caches.open('triggle-lightspeed-previous')).match('./index.html')).redirected));
    await page.evaluate(async () => {
      const cache = await caches.open('triggle-lightspeed-previous');
      await cache.put('./exam-papers/g12/manifest.json', new Response('outdated catalogue'));
      await cache.put('./exam-papers/echo-index.js', new Response('outdated exam appearances'));
    });
    const failed = await context.newPage();
    await assert.rejects(failed.goto(route(base, {class:10, chapter:'g10-ch6'}).href), /net::ERR_FAILED/);
    await failed.close();
    // Keep the old worker's client open while the recovery worker takes over.
    // A Chromium document loader, not the generic Playwright frame event,
    // identifies a real document navigation. History API changes (including
    // the app's route normalization) are same-document navigations.
    const previousTimeOrigin = await page.evaluate(() => performance.timeOrigin);
    const previousUrl = page.url();
    const expectedCache = 'triggle-lightspeed-' + local.version;
    const migrationTrace = [];
    const trace = message => {
      if (message.text().startsWith('[migration]')) {
        migrationTrace.push(message.text());
        console.log(message.text());
      }
    };
    const cdp = await context.newCDPSession(page);
    await cdp.send('Page.enable');
    const {frameTree} = await cdp.send('Page.getFrameTree');
    const mainFrameId = frameTree.frame.id;
    const previousLoader = frameTree.frame.loaderId;
    assert(previousLoader, 'Missing initial main-frame loader');
    const newLoaders = new Map();
    const sameDocumentNavigations = [];
    const countReload = ({frame}) => {
      if (frame.id !== mainFrameId || !frame.loaderId || frame.loaderId === previousLoader) return;
      newLoaders.set(frame.loaderId, frame.url);
      console.log('[migration] document loader: ' + frame.loaderId + ' ' + frame.url);
    };
    const countSameDocument = ({frameId, url, navigationType}) => {
      if (frameId !== mainFrameId) return;
      sameDocumentNavigations.push({url, navigationType});
      console.log('[migration] same-document navigation: ' + navigationType + ' ' + url);
    };
    const assertSingleReload = () => assert.equal(newLoaders.size, 1,
      'Expected exactly one new main-frame document loader during migration: ' +
      JSON.stringify([...newLoaders]));
    const failedRequest = request => {
      if (new URL(request.url()).origin === base.origin && migrationTrace.length < 30) {
        migrationTrace.push('request failed: ' + request.url() + ' ' + request.failure()?.errorText);
      }
    };
    cdp.on('Page.frameNavigated', countReload);
    cdp.on('Page.navigatedWithinDocument', countSameDocument);
    page.on('console', trace);
    page.on('requestfailed', failedRequest);
    const migrationStarted = Date.now();
    try {
      // Attach the state observers before serving the new worker. Do not
      // manually reload, skip waiting, or replace the production worker.
      await page.evaluate(() => {
        navigator.serviceWorker.addEventListener('controllerchange', () =>
          console.info('[migration] controllerchange: ' + navigator.serviceWorker.controller?.state));
      });
      local.upgrade();
      await page.evaluate(async () => {
          const reg = await navigator.serviceWorker.getRegistration();
          if (!reg?.active) throw Error('Missing active previous worker');
          reg.addEventListener('updatefound', () => {
            const installing = reg.installing;
            if (!installing) return;
            console.info('[migration] updatefound: ' + installing.state);
            installing.addEventListener('statechange', () =>
              console.info('[migration] worker: ' + installing.state));
          });
          // The old document may be destroyed during update(). Observe the
          // resulting document and worker state rather than depending on the
          // update promise surviving the very reload under test.
          void reg.update().catch(error =>
            console.error('[migration] update rejected: ' + error.message));
      });
      // The condition proves that a new document was reached via reload,
      // and that the expected worker and cache are fully activated. It
      // cannot be satisfied by a history-only navigation.
      await waitForMigrationState(page, 'automatic document reload and exact worker/cache takeover', async ({previousTimeOrigin, expectedCache, version}) => {
        const navigation = performance.getEntriesByType('navigation')[0];
        const reg = await navigator.serviceWorker.getRegistration();
        const keys = await caches.keys();
        return performance.timeOrigin !== previousTimeOrigin &&
          navigation?.type === 'reload' &&
          document.documentElement.dataset.studentRelease === version &&
          keys.length === 1 && keys[0] === expectedCache &&
          reg?.active?.state === 'activated' &&
          navigator.serviceWorker.controller === reg.active &&
          !reg.installing && !reg.waiting;
      }, {previousTimeOrigin, expectedCache, version:local.version});
      await ready(page);
      const {frameTree: migratedTree} = await cdp.send('Page.getFrameTree');
      assert(newLoaders.has(migratedTree.frame.loaderId), 'Missing migrated document loader evidence');
      assert.equal(page.url(), previousUrl, 'Migration must preserve the open page URL');
      assertSingleReload();
      assert(!migrationTrace.some(entry => entry.startsWith('[migration] update rejected:')),
        'Worker update rejected: ' + migrationTrace.join('; '));
      console.log('PASS migration document commit and exact active cache in ' + (Date.now() - migrationStarted) + 'ms');
    } catch (error) {
      // Keep the release fail-closed, but record whether installation,
      // activation, navigation, or cache replacement actually stalled.
      let timer;
      try {
        const state = await Promise.race([
          page.evaluate(async () => {
            const reg = await navigator.serviceWorker.getRegistration();
            return {
              url:location.href, readyState:document.readyState,
              version:document.documentElement.dataset.studentRelease,
              navigationType:performance.getEntriesByType('navigation')[0]?.type,
              controller:navigator.serviceWorker.controller?.state,
              installing:reg?.installing?.state, waiting:reg?.waiting?.state,
              active:reg?.active?.state, caches:await caches.keys(),
            };
          }),
          new Promise(resolve => { timer = setTimeout(() => resolve('state capture timed out'), 2500); }),
        ]);
        console.error('Migration diagnostics:', JSON.stringify({
          reloads:newLoaders.size, loaders:[...newLoaders], sameDocumentNavigations,
          expectedCache, state, migrationTrace,
        }));
      } catch (diagnosticError) {
        console.error('Migration diagnostics unavailable:', diagnosticError.message, migrationTrace);
      } finally {
        clearTimeout(timer);
      }
      throw error;
    } finally {
      cdp.off('Page.frameNavigated', countReload);
      cdp.off('Page.navigatedWithinDocument', countSameDocument);
      await cdp.detach().catch(() => {});
      page.off('console', trace);
      page.off('requestfailed', failedRequest);
    }
    const keys = await page.evaluate(() => caches.keys());
    assert.equal(keys.length, 1, JSON.stringify(keys));
    assert.notEqual(keys[0], 'triggle-lightspeed-previous');
    const shell = await page.evaluate(async cacheName => {
      const response = await (await caches.open(cacheName)).match('./index.html');
      return {redirected:response.redirected, url:response.url};
    }, keys[0]);
    assert.deepEqual(shell, {redirected:false, url:base.href});
    assert(await page.evaluate(async key => {
      const saved = await (await caches.open(key)).match('./exam-papers/g12/manifest.json');
      return (await saved.json()).papers.length === 8;
    }, keys[0]), 'Refresh a previously visited Grade 12 pack during worker migration');
    assert(await page.evaluate(async key => {
      const saved = await (await caches.open(key)).match('./exam-papers/echo-index.js');
      return (await saved.text()).includes('tn-dge-g10-2024-jul-supp-maths-q41');
    }, keys[0]), 'Refresh the previously cached exam appearance index during worker migration');
    const lesson = route(base, { class: 10, lang: 'ta', question: 'c10-8-example-8-19' });
    await page.goto(lesson.href);
    const tags = page.locator('.exam-metadata > div');
    await tags.first().waitFor();
    const expectedTags = ['ஜூலை 2025 · துணைத் தேர்வு · வி. 41 · 5 மதிப்பெண்கள்',
      'ஜூலை 2024 · துணைத் தேர்வு · வி. 41 · 5 மதிப்பெண்கள்'];
    assert.deepEqual(await tags.allTextContents(), expectedTags);
    await page.waitForFunction(() => document.documentElement.dataset.offlineReady === 'true');
    await context.setOffline(true);
    await page.reload();
    await tags.first().waitFor();
    assert.deepEqual(await tags.allTextContents(), expectedTags);
    await context.setOffline(false);
    const exam = route(base, {
      class: 12, mode: 'public', lang: 'ta', question: 'tn-dge-g12-2026-mar-maths-q32',
    }, 'exam-papers/');
    await page.goto(exam.href);
    const examQuestion = page.locator('[data-question-id="tn-dge-g12-2026-mar-maths-q32"]');
    await examQuestion.waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
    assert.equal(await examQuestion.locator('a[target="_blank"]').getAttribute('href'),
      './pdfs/tn-g12-2026-mar-maths.pdf#page=8',
      'The migrated reader must open the Maths extract at Q32, not the all-subject source page');
    assert.match(await examQuestion.locator('a').first().getAttribute('href'), /g12-preview\/\?lang=ta#g12-ch3-ex3\.5-q6$/);
    await page.waitForFunction(async key => {
      const saved = await caches.open(key);
      const files = await saved.keys();
      return files.some(file => file.url.endsWith('/exam-papers/')) &&
        files.some(file => file.url.endsWith('/g12/2026-mar.json')) &&
        files.some(file => new URL(file.url).pathname.endsWith('/exam-papers/student.js'));
    }, keys[0]);
    assert.equal(await page.evaluate(async key =>
      Boolean(await (await caches.open(key)).match('./exam-papers/g12/2022-may.json')), keys[0]), false);
    await context.setOffline(true);
    await page.reload();
    await examQuestion.waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
    exam.searchParams.set('lang', 'en');
    await page.goto(exam.href);
    await examQuestion.waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.match(await examQuestion.locator('a').first().getAttribute('href'), /g12-preview\/\?lang=en#g12-ch3-ex3\.5-q6$/);
    assert.match(await examQuestion.innerText(), /requires an internet connection/);
    const retained = route(base, {class:10, chapter:'g10-ch6', section:'concepts', concept:0, lang:'ta'}, 'index.html');
    retained.hash = 'reopen';
    await page.goto(retained.href);
    await checkShell(page, base, 'g10-ch6', 'ta');
    assert.equal(new URL(page.url()).hash, '#reopen');
    await page.locator('#chapterSectionContent [data-detail-view]:not([hidden])').waitFor();
    await context.setOffline(false);
    const example = route(base,{class:10,question:'c10-5-example-5-1',lang:'ta'});
    const supplementary = route(base, {paper:'2026-jul-supp',question:'tn-dge-g10-2026-jul-supp-maths-q23',answer:1,lang:'ta'}, 'exam-papers/');
    const worked = '[data-question-id="tn-dge-g10-2026-jul-supp-maths-q23"] #epSolution:not([hidden])';
    const appearance = page.locator('#lessonCard > .exam-metadata');
    await page.goto(example.href);
    await appearance.waitFor();
    const expected = 'ஜூலை 2026 · துணைத் தேர்வு · வி. 23 · 2 மதிப்பெண்கள்';
    assert.equal(await appearance.innerText(), expected);
    assert.equal(await appearance.locator('a, button, summary').count(), 0);
    await page.goto(supplementary.href);
    await page.locator(worked).waitFor();
    await page.goBack();
    await appearance.waitFor();
    await context.setOffline(true);
    await page.reload();
    await appearance.waitFor();
    assert.equal(await appearance.innerText(), expected);
    await page.goto(supplementary.href);
    await page.locator(worked).waitFor();
    assert.equal(await page.locator('.ep-lesson > .exam-metadata').innerText(), expected);
    assert.equal(await page.locator('html').getAttribute('lang'),'ta');
    console.log('PASS stale-worker migration, retained Grade 10 access, refreshed Grade 12 catalogue, and bilingual exam reload offline');
  } finally {
    await context.close();
  }
}

async function checkManifest(context, page, base) {
  const manifestUrl = new URL(await page.locator('link[rel=manifest]').getAttribute('href'), page.url());
  const manifest = await (await context.request.get(manifestUrl.href)).json();
  assert.equal(manifest.name, brand);
  assert.equal(manifest.short_name, brand);
  assert.equal(manifest.description, 'Free Samacheer Kalvi Mathematics in English and Tamil.');
  assert.equal(manifest.id, '/site/');
  assert.equal(new URL(manifest.start_url, manifestUrl).href, base.href);
  assert.equal(new URL(manifest.scope, manifestUrl).href, base.href);
  assert.equal(manifest.display, 'standalone');
  for (const size of ['192x192', '512x512']) for (const purpose of ['any', 'maskable']) {
    const icon = manifest.icons.find(entry => entry.sizes === size && entry.purpose === purpose);
    assert(icon, 'Missing ' + purpose + ' install icon ' + size);
    const downloaded = await context.request.get(new URL(icon.src, manifestUrl).href);
    assert(downloaded.ok());
    assert.match(downloaded.headers()['content-type'], /^image\/png/);
  }
  const cdp = await context.newCDPSession(page);
  assert.deepEqual((await cdp.send('Page.getInstallabilityErrors')).installabilityErrors, []);
  assert.equal(await page.evaluate(async () => (await navigator.serviceWorker.ready).scope), base.href);
  const xml = await (await context.request.get(new URL('sitemap.xml', base).href)).text();
  const grade12Indexing = process.env.G12_ACCESS_MODE === 'PUBLIC' && process.env.G12_INDEXING_RELEASE === 'RELEASED';
  const grade12Locations = [...xml.matchAll(/<loc>(https:\/\/samacheermaths\.in\/site\/class-12\/[^<]*)<\/loc>/g)].map(match => match[1]);
  assert.equal((xml.match(/<loc>/g) || []).length, grade12Indexing ? 53 : 40);
  const grade12Index = 'https://samacheermaths.in/site/class-12/';
  assert.deepEqual(grade12Locations, grade12Indexing
    ? [grade12Index, ...Array.from({length:12}, (_,i) => grade12Index + 'chapter-' + (i+1) + '/')]
    : []);
  assert(!xml.includes('github.io') && xml.includes(expected.href));
  const manifestId = new URL(manifest.id, manifestUrl).href;
  await cdp.send('PWA.install', {manifestId, installUrlOrBundleUrl:base.href});
  await cdp.send('PWA.changeAppUserSettings', {manifestId, displayMode:'standalone'});
  return {cdp, manifestId};
}

async function checkBrand(context, page, base, vault=false) {
  const shareImage = shareUrl + 'site/assets/social-share-card.jpg?v=samacheer-maths';
  const headers = {'User-Agent':'WhatsApp/2.24.1'};
  for (const url of [new URL('/', base), base]) {
    const response = await context.request.get(url.href, {headers});
    assert(response.ok(), url.href);
    const head = (await response.text()).split('</head>')[0];
    for (const [property, value] of Object.entries({
      'og:site_name':brand, 'og:title':shareTitle, 'og:url':shareUrl, 'og:image':shareImage,
      'og:description':'Free Samacheer Kalvi mathematics learning in English and Tamil. Explore step-by-step solutions, interactive concepts and textbook exercises.',
    })) assert(head.includes(`<meta property="${property}" content="${value}">`), url.href + ' ' + property);
    assert(head.includes(`<meta name="twitter:title" content="${shareTitle}">`));
    assert(head.includes(`<meta name="twitter:image" content="${shareImage}">`));
  }
  const image = new URL(shareImage);
  const card = await context.request.get(new URL(image.pathname + image.search, base).href, {headers});
  assert(card.ok());
  assert.match(card.headers()['content-type'], /^image\/jpeg/);

  const originalViewport = page.viewportSize();
  const phones = [[320,760], [360,800], [390,844], [412,915], [768,1024], [1000,1440]];
  const layouts = [...phones, ...phones.map(([w,h]) => [h,w])];
  for (const lang of ['en', 'ta']) {
    await page.goto(route(base, {lang}).href);
    await ready(page);
    const about = lang === 'ta' ? 'சமச்சீர் கணிதம் பற்றி' : 'About ' + brand;
    const title = lang === 'ta' ? 'சமச்சீர் கணிதம்' : brand;
    assert.equal(await page.title(), title);
    assert.equal(await page.locator('.home-wordmark b').innerText(), 'Samacheermaths');
    assert.equal(await page.locator('.home-copyright small').innerText(), '© 2026 VER labs');
    for (const [width,height] of layouts) {
      await page.setViewportSize({width,height});
      const layout = await page.evaluate(async vault => {
        await document.fonts.ready;
        if(vault && document.querySelector('#browseBtn'))throw Error('Junior search still available');
        const nodes = ['.home-wordmark', '#browseBtn', '#langEn', '#langTa'].filter(s=>!vault||s!=='#browseBtn').map(s => document.querySelector(s));
        const boxes = nodes.map(node => node.getBoundingClientRect());
        return {
          width: document.documentElement.scrollWidth,
          gap: boxes[1].left - boxes[0].right,
          controlsFit: boxes.slice(1).every(box => box.width >= 44 && box.height >= 44) &&
            boxes.slice(1).every((box,i)=>box.right <= (boxes[i+2]?.left ?? innerWidth)),
        };
      },vault);
      assert(layout.width <= width && layout.gap >= 4 && layout.controlsFit,
        `${lang} ${width}x${height}: ${JSON.stringify(layout)}`);
      const atlas = await page.locator('.discover-home-minimal').evaluate(root => {
        const classes = [...root.querySelectorAll('.discover-grade')];
        const cards = classes.map(node => node.getBoundingClientRect());
        const fits = cards.every(b => b.width >= 44 && b.height >= 44 && b.left >= -1 && b.right <= innerWidth + 1);
        const overlap = cards.some((a,i) => cards.slice(i+1).some(b => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1));
        return {fits, overlap, classes: classes.length};
      });
      assert(atlas.fits && !atlas.overlap && atlas.classes >= 2,
        `${lang} ${width}x${height} Atlas: ${JSON.stringify(atlas)}`);
    }
    await page.setViewportSize({width:320,height:800});
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const clipped = await page.locator('.discover-grade-grid .discover-grade > span').evaluateAll(labels => labels.filter(label => {
      const range = document.createRange();
      range.selectNodeContents(label);
      const text = range.getBoundingClientRect();
      const card = label.parentElement.getBoundingClientRect();
      return text.left < card.left - 1 || text.right > card.right + 1 || text.bottom > card.bottom + 1;
    }).map(label => label.textContent));
    assert.deepEqual(clipped, [], `Class card text clipped at 200% in ${lang}`);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
    await page.setViewportSize(originalViewport);
    assert.equal(await page.locator('.discover-home-minimal .home-about, .discover-home-minimal #home-about-title').count(), 0);
    assert.equal(await page.locator('.home-exam-section, [data-exam-papers-entry]').count(), 0);
    assert.equal(await page.locator('.discover-grade .home-atlas-number').count(), await page.locator('.discover-grade').count());
    const button = page.locator('.home-footer-links [data-triggle-about]');
    await button.tap();
    await page.getByRole('dialog', {name:about}).waitFor();
    await page.locator('#triggleInstallClose').tap();
  }
  console.log('PASS initial social metadata and JPEG, localized titles and About dialog, and 24 bilingual header layouts');
}

async function checkMatrix(base, vault) {
  const profile = await fs.mkdtemp(path.join(os.tmpdir(), 'triggle-cloudflare-browser-'));
  let context;
  let launch;
  let manifestId;
  try {
    context = await chromium.launchPersistentContext(profile, {...launchOptions(), channel:'chromium', ...mobile});
    context.setDefaultTimeout(timeout);
    const page = context.pages()[0];
    const errors = [];
    const watch = tab => tab.on('pageerror', error => errors.push(error.message));
    watch(page);
    context.on('page', watch);
    context.on('requestfailed', request => {
      if (request.isNavigationRequest() && request.failure()?.errorText !== 'net::ERR_ABORTED') {
        errors.push(request.url() + ' ' + request.failure()?.errorText);
      }
    });

    const rootLink = new URL('/index.html?class=10&lang=ta#root-link', base);
    await page.goto(rootLink.href);
    await page.waitForURL(url => url.pathname === base.pathname);
    if(vault){
      await page.locator('.review-card').first().waitFor();
      await checkBrand(context,page,base,true);
      await controlled(page);
      await page.goto(route(base,{lang:'ta'}).href);
      assert.equal(await page.locator('html').getAttribute('lang'),'ta');
      ({cdp:launch,manifestId}=await checkManifest(context,page,base));
      await context.setOffline(true);
      await page.goto(route(base,{class:10,chapter:'g10-ch2'}).href);
      assert.equal(await page.locator('.review-card').count(),2);
      assert.deepEqual(errors,[]);
      return;
    }
    await checkShell(page, base, null, 'ta');
    assert.equal(new URL(page.url()).hash, '#root-link');
    await checkBrand(context, page, base);
    await page.goto(base.href);
    await checkShell(page, base, null, 'en');
    // Exercise real revision documents through Pages-style redirects with an
    // active worker. Prime online, then open both forms again without a network.
    for (const offline of [false, true]) {
      await context.setOffline(offline);
      for (const grade of [9, 10]) {
        for (const lang of ['en', 'ta']) {
          for (const entry of ['revision/index.html', 'revision/']) {
            await page.goto(route(base, {grade, chapter:1, lang}, entry).href);
            await page.locator('article .katex').first().waitFor();
            const target = new URL(page.url());
            assert.equal(target.pathname, new URL('revision/',base).pathname);
            assert.equal(target.searchParams.get('grade'), String(grade));
            assert.equal(target.searchParams.get('chapter'), '1');
            assert.equal(target.searchParams.get('lang'), lang);
            assert.equal(await page.locator('html').getAttribute('lang'), lang);
            assert.equal(await page.locator('.katex-error').count(), 0);
          }
        }
      }
    }
    // Start in the previously visited Tamil Grade 10 pack while offline.
    // Reload mid-session. A reveal is not an assessment and must not leak.
    await page.locator('.bookmark').first().click();
    await page.locator('.modes button').last().click();
    await page.locator('[data-deck=all]').click();
    await page.locator('.reveal').click();
    await page.locator('.unsure').click();
    const currentTopic = await page.locator('article').getAttribute('id');
    await page.locator('.reveal').click();
    await page.reload();
    await page.locator('article.focus').waitFor();
    assert.equal(await page.locator('article').getAttribute('id'), currentTopic);
    assert.equal(await page.locator('.answer .material').count(), 0);
    assert.equal(await page.locator('.saved').textContent(), '1');
    assert.match(await page.locator('.counts b').first().textContent(), /^1\//);
    console.log('PASS offline bookmark, recall position, rating and hidden answer after reload');
    await context.setOffline(false);
    await page.goto(base.href);
    await checkShell(page, base, null, 'en');
    console.log('PASS Grade 9/10 revision alias and canonical URL, both languages online/offline');
    ({cdp:launch, manifestId} = await checkManifest(context, page, base));
    const compared = [];

    for (const lang of ['en', 'ta']) {
      for (const [grade, count] of [[9, 9], [10, 8]]) {
        await page.goto(base.href);
        await ready(page);
        await page.locator(lang === 'ta' ? '#langTa' : '#langEn').tap();
        await page.locator('.discover-grade[data-grade="' + grade + '"]').tap();
        const cards = page.locator('.discover-chapter');
        assert.equal(await cards.count(), count);
        assert.equal(await page.locator('#discoveryView input[type="search"]').count(), 0, 'Directory has no search bar');
        const columns = await page.locator('.discover-chapter-grid').evaluate(grid => getComputedStyle(grid).gridTemplateColumns);
        assert.equal(columns.split(' ').length, 2, 'Mobile directory has two columns');
        for (let index = 1; index <= count; index++) {
          const chapter = 'g' + grade + '-ch' + index;
          await cards.and(page.locator('[data-chapter="' + chapter + '"]')).tap();
          await page.waitForURL(url => url.searchParams.get('chapter') === chapter);
          await checkShell(page, base, chapter, lang);
          await offlineReady(page);
          if (index === 1) {
            await page.keyboard.press('/');
            const questionSearch = page.getByRole('searchbox', {
              name: lang === 'ta' ? 'அத்தியாயங்களையும் வினாக்களையும் தேடுக' : 'Search chapters and questions',
              exact: true
            });
            assert.equal(await questionSearch.getAttribute('placeholder'), null);
            assert(await questionSearch.evaluate(input => document.activeElement === input));
            assert.equal(await page.locator('.sidebar-search kbd').isVisible(), false, 'Touch layouts omit the keyboard legend');
            await questionSearch.fill(lang === 'ta' ? 'பயிற்சி 1.1' : 'Exercise 1.1');
            await page.locator('.sidebar-search-results [data-question-id]').first().waitFor();
            await questionSearch.clear();
            await page.keyboard.press('Escape');
            assert.equal(await page.locator('body').evaluate(el => el.classList.contains('drawer-open')), false);
          }
          await page.locator('[data-hub-section="concepts"]').tap();
          assert.equal(await page.locator('#crumb button:visible').count(), 0, 'Concept list has no standalone class switcher');
          const panel = page.locator('#chapterOverview[data-hub-section="concepts"] #chapterSectionContent');
          await panel.locator('[data-nav] .sp2-nav-button').first().tap();
          assert((await panel.locator('[data-panel]').innerText()).trim(), chapter + ' concept detail');
          await panel.locator('[data-back-index]').tap();
          await page.locator('.hub-back-menu').tap();
          const exercise = page.locator('button.hub-exercise-link').first();
          await exercise.tap();
          const id = new URL(page.url()).searchParams.get('question');
          assert(id, chapter + ' did not open an exercise');
          await question(page, base, chapter, lang, id);
          compared.push({grade, chapter, lang, id});
          await page.goBack();
          await page.locator('#chapterOverview[data-hub-section="overview"]').waitFor();
          await page.locator('.hub-back-class').tap();
          await cards.first().waitFor();
        }
        console.log('PASS grade ' + grade + ' ' + lang + ' (' + count + ' chapters)');
      }
    }
    assert.equal(compared.length, 34);
    console.log('PASS 34 mobile touch paths from grade directory through chapter, Concepts, Exercises, solution and browser Back');

    for (const [id,chapter,lang,geometry] of [
      ['c10-1-example-1-11','g10-ch1','ta','[data-dg-point="D"]'],
      ['c10-3-example-3-52','g10-ch3','en','[data-dg-quadratic="parabola"]'],
      ['c10-4-example-4-1','g10-ch4','ta','svg.g10-worked-example-figure path']
    ]) {
      await page.goto(route(base,{class:10,question:id,lang}).href);
      await question(page,base,chapter,lang,id);
      await page.locator('#inlineFigureVisual').locator(geometry).first().waitFor({state:'attached'});
      await page.locator('#inlineFigureOpen').tap();
      const diagram = page.locator('#diagramContent');
      await diagram.locator(geometry).first().waitFor({state:'attached'});
      assert(!/NaN|Infinity|undefined/.test(await diagram.innerHTML()),id+' figure geometry is finite');
      await page.locator('#closeDiagram').tap();
      await offlineReady(page);
      compared.push({grade:10,chapter,lang,id});
    }
    console.log('PASS packaged Grade 10 bilingual worked-example figures and chapter bundles');

    const math = {class:9, question:'g9-ch3-ex3.2-q1-i', lang:'ta'};
    await page.goto(route(base, math, 'index.html').href);
    await question(page, base, 'g9-ch3', 'ta', math.question);
    await offlineReady(page);
    await checkMath(page);
    const progressKey = 'triggle.learned.v119';
    // Simulate an existing student's saved completion before restarting the installed app.
    await page.evaluate(([key,id]) => localStorage.setItem(key, JSON.stringify([id])), [progressKey, math.question]);

    const chapterLink = route(base, {class:10, chapter:'g10-ch6', section:'concepts', concept:0, lang:'ta'}, 'index.html');
    chapterLink.hash = 'concept-link';
    await page.goto(chapterLink.href);
    await checkShell(page, base, 'g10-ch6', 'ta');
    await page.locator('#chapterSectionContent [data-detail-view]:not([hidden])').waitFor();
    assert.equal(new URL(page.url()).hash, '#concept-link');
    const launcher = await context.newPage();
    launch = await context.newCDPSession(launcher);
    await context.setOffline(true);
    await page.close();
    const app = context.waitForEvent('page');
    await launch.send('PWA.launch', {manifestId});
    const reopened = await app;
    await checkShell(reopened, base, null, 'ta');
    assert(await reopened.evaluate(() => !navigator.onLine && matchMedia('(display-mode: standalone)').matches));
    await reopened.locator('.discover-grade[data-grade="10"]').tap();
    await reopened.locator('.discover-chapter[data-chapter="g10-ch6"]').tap();
    await reopened.waitForURL(url => url.searchParams.get('chapter') === 'g10-ch6');
    await checkShell(reopened, base, 'g10-ch6', 'ta');
    for (const {grade, chapter, lang, id} of compared) {
      await reopened.goto(route(base, {class:grade, question:id, lang}, 'index.html').href);
      await question(reopened, base, chapter, lang, id);
    }
    await reopened.goto(chapterLink.href);
    await reopened.locator('#chapterSectionContent [data-detail-view]:not([hidden])').waitFor();
    await reopened.goto(route(base, math, 'index.html').href);
    await checkMath(reopened);
    assert.equal(await reopened.locator('#markDone').getAttribute('aria-pressed'), 'true');
    assert.deepEqual(errors, []);
    console.log(`PASS ${compared.length} offline question links, concept bookmark, KaTeX and installed Chromium app relaunch offline`);
  } finally {
    if (manifestId) await launch.send('PWA.uninstall', {manifestId}).catch(() => {});
    await context?.close();
    await fs.rm(profile, {recursive:true, force:true});
  }
}

async function checkMath(page) {
  const glyph = page.locator('#stepsList .katex-html').first();
  await glyph.waitFor();
  assert(await glyph.evaluate(async element => {
    await document.fonts.ready;
    return element.getBoundingClientRect().width > 0 &&
      [...document.fonts].some(font => font.family.startsWith('KaTeX') && font.status === 'loaded');
  }), 'Expected rendered KaTeX glyphs and a loaded math font');
}

(async () => {
  const local = process.argv[2] === '--local' ? await servePages(path.resolve(process.argv[3])) : null;
  let browser;
  try {
    if (local) {
      browser = await chromium.launch({...launchOptions(), channel:'chromium'});
      await checkMigration(browser, local);
      await browser.close();
    }
    // Keep full reader migration and all original study paths on the internal stage.
    const vault=!local && require('./vault/project.cjs').lockedGrades.length>0;
    await checkMatrix(local?.base || new URL(process.argv[2]), vault);
    if(vault)await require('./vault/check.cjs').check(process.argv[2],false);
  } finally {
    await browser?.close();
    await local?.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
