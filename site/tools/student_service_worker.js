/* Generated release metadata is injected by build_student_release.cjs. */
'use strict';

const release = /* STUDENT_RELEASE */ null;
const scope = self.registration.scope;
const prefix = 'triggle-lightspeed-';
const cacheName = prefix + release.version;
const url = file => new URL(file, scope).href;
const shell = url('./index.html');
const entry = url(release.entry || './index.html');
const immutable = new Set(release.immutable.map(url));
const media = new Set(release.media.map(url));
const shellAssets = release.shell.map(url);
const revisionEntry = url('./revision/');
const revisionLegacy = url('./revision/index.html');
const revisionAssets = new Set((release.revisionAssets || []).map(url));
const chapters = Object.keys(release.chapters);
const fonts = release.fonts.map(url);
const cache = () => caches.open(cacheName);
const legacy = name => /^triggle-(source-|g9-|g10-)/.test(name);
const owned = name => legacy(name) || /^triggle-lightspeed-([a-f0-9]{16}|previous)$/.test(name);
/* FRESH_WORKER */
const fresh = freshWorker(release.version, release.integrity, false);
const examRoot = url('./exam-papers/');
const examAssetPaths = new Set([
  './exam-papers/student.css', './exam-papers/student.js',
  './exam-papers/student-copy.js', './exam-papers/practice-availability.js',
  './exam-papers/pdf-links.js', './exam-papers/echo-index.js',
  './exam-papers/textbook-references.js', './exam-papers/echo.css',
  './assets/g12-question-header.css', './assets/g12-question-header.js',
  './exam-papers/spectrum-levels.js',
  './assets/vendor/katex/katex.min.css', './assets/vendor/katex/katex.min.js',
  './assets/discovery.css', './assets/bond-light.css', './assets/ver-glyph.css',
  './assets/math-typesetting.css', './assets/math-notation.js', './data/curriculum.js',
  './icons/icon-80.png',
].map(url));
const echoAssets = new Set(['echo-index.js','textbook-references.js','echo.css'].map(name => examRoot + name));
const grade10ExamAssetPaths = new Set([
  './assets/ver-glyph.js', './assets/vendor/noto-sans-tamil/tamil.woff2',
].map(url));
const supplementaryPack = /^(?:papers|g12)\/20[0-9]{2}-(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)-supp\.json$/;
const grade10ExamPack = /^(?:(?:manifest|intelligence|questions|chapters\/(?:overview|[1-8])|papers\/202[2-6])\.json|(?:figures\/[a-z0-9-]+|tangent-construction)\.svg)$/;
const grade12ExamPack = /^g12\/(?:(?:manifest|2022-may|202[3-6]-mar|ch(?:[1-9]|1[0-2]))\.json|[a-z0-9-]+\.svg)$/;

function isGrade10Exam(address) {
  const target = address.origin + address.pathname;
  if (target !== examRoot && target !== examRoot + 'index.html') return false;
  const grade = address.searchParams.get('class');
  return !grade || grade === '10';
}

function isPublicExam(address) {
  return isGrade10Exam(address) || (address.origin + address.pathname === examRoot &&
    address.searchParams.get('class') === '12' && address.searchParams.get('mode') === 'public');
}

function isExamPack(address) {
  const target = address.origin + address.pathname;
  if (!target.startsWith(examRoot)) return false;
  const resource = target.slice(examRoot.length);
  return supplementaryPack.test(resource) || grade10ExamPack.test(resource) ||
    grade12ExamPack.test(address.href.slice(examRoot.length));
}

async function examResource(request, key) {
  const current = await cache().catch(() => null);
  try {
    // Public locators are revalidated online and reused only if offline.
    const response = await fetch(request, {cache: 'no-cache'});
    if (response.status === 200 && !response.redirected && response.type !== 'opaque') {
      try { await current.put(key, response.clone()); } catch {}
    }
    return response;
  } catch {
    return await current?.match(key) || Response.error();
  }
}

function pageChapter(address) {
  const query = new URL(address).searchParams;
  if (query.has('class') && query.get('class') !== '10') return null;
  const grade = 10;
  const chapter = query.has('question')
    ? release.ids[grade][query.get('question')]
    : query.get('chapter');
  return chapters.includes(chapter) ? chapter : null;
}

function canonical(address) {
  const target = new URL(address);
  if (!target.href.startsWith(scope)) return '';
  if (immutable.has(target.href)) return target.href;
  target.search = '';
  return media.has(target.href) ? target.href : '';
}

async function fetchAsset(address, current, request = address) {
  const response = fresh.identity.has(address)
    ? await fresh.download(address)
    : await fetch(request, {cache:'no-cache', redirect:'error'});
  if (response.status === 200 && !response.redirected) {
    // Storage quota or browser eviction must never prevent online learning.
    try { await current.put(address, response.clone()); } catch {}
  }
  return response;
}

const saving = new Map();
async function store(current, address) {
  if (await current.match(address)) return true;
  if (!saving.has(address)) {
    saving.set(address, fetchAsset(address, current)
      .then(response => response.ok, () => false)
      .finally(() => saving.delete(address)));
  }
  return saving.get(address);
}

async function saveInBatches(current, addresses) {
  const files = [...new Set(addresses)];
  for (let i = 0; i < files.length; i += 5) {
    await Promise.all(files.slice(i, i + 5).map(address => store(current, address)));
  }
}

async function carryForward(current) {
  const visited = new Set();
  const supporting = new Set();
  const legacyFigures = new Map();
  let legacyHome = false;
  // A revision bookmark can be the first visit, with no controlling worker yet.
  for (const client of await self.clients.matchAll({type:'window', includeUncontrolled:true})) {
    const address = new URL(client.url);
    if (![revisionEntry, revisionLegacy].includes(address.origin + address.pathname)) continue;
    const grade = address.searchParams.get('grade');
    const chapter = address.searchParams.get('chapter');
    const pack = revisionEntry + 'g' + grade + (chapter ? '-ch' + chapter : '') + '.json';
    if (revisionAssets.has(pack)) supporting.add(pack);
    supporting.add(revisionEntry);
  }
  for (const name of await caches.keys()) {
    if (name === cacheName || !owned(name)) continue;
    const prior = await caches.open(name);
    // Pre-Launchguard builds cannot answer a probe. Limit that exception to
    // a bare home URL and an identified pre-FRESH shell.
    const saved = await prior.match(shell);
    if (saved && !(await saved.text()).includes('data-fresh=')) legacyHome = true;
    for (const entry of await prior.keys()) {
      const address = new URL(entry.url);
      if (!address.href.startsWith(scope)) continue;
      // Migrate visited revision resources to the current release. The
      // canonical document is fetched directly, not via a followed redirect.
      const plain = address.origin + address.pathname;
      if (plain === revisionEntry || plain === revisionLegacy) supporting.add(revisionEntry);
      else if (revisionAssets.has(plain)) supporting.add(plain);
      // Refresh visited public exam resources from the new release.
      if (address.href === examRoot || isExamPack(address) ||
          examAssetPaths.has(address.origin + address.pathname) || grade10ExamAssetPaths.has(address.href)) {
        supporting.add(address.href);
      }
      if (legacy(name)) {
        // Previous releases precached every chapter. Only keep chapters for
        // which an actual navigation was stored, plus the current visit.
        if ([scope, shell].includes(address.origin + address.pathname) && address.search) {
          const chapter = pageChapter(address);
          if (chapter) visited.add(chapter);
        }
      } else {
        const key = address.pathname.match(/\/student-(g(?:9|10)-ch[1-9])\.[a-f\d]+\.js$/)?.[1];
        if (chapters.includes(key)) visited.add(key);
      }
      const file = canonical(address.href);
      if (!file || shellAssets.includes(file)) continue;
      if (!legacy(name)) supporting.add(file);
      else if (media.has(file)) {
        const folder = new URL(file).pathname.slice(new URL(scope).pathname.length);
        const match = folder.match(/^assets\/grade(9|10)-ch([1-9])\//);
        const owner = match ? 'g'+match[1]+'-ch'+match[2] : folder.startsWith('assets/grade10-geometry/') ? 'g10-ch4' : null;
        if (owner) legacyFigures.set(file,owner);
      }
    }
  }
  const required = [...visited].flatMap(key => release.chapters[key].map(url));
  if (visited.size) required.push(...fonts);
  for (const [file,owner] of legacyFigures) {
    if (visited.has(owner)) supporting.add(file);
  }
  // Revalidate visited releases' dependencies against the current files.
  if (supporting.has(revisionEntry)) {
    for (const file of revisionAssets) if (/\.(css|m?js)$/.test(file)) supporting.add(file);
    for (const file of fonts) supporting.add(file);
  }
  required.push(...supporting);
  await saveInBatches(current, required);
  if (!(await Promise.all(required.map(file => current.match(file)))).every(Boolean)) {
    throw Error('Triggle could not migrate previously opened chapters');
  }
  return legacyHome;
}

async function verifyMetadata() {
  const address = url('./release.json');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(address, {cache:'no-store', redirect:'error', signal:controller.signal});
    if (response.status !== 200 || response.url !== address ||
        !/^application\/json\b/i.test(response.headers.get('Content-Type'))) throw Error('Invalid release metadata');
    const record = await response.json();
    if (record.version !== release.version || record.shell !== fresh.identity.get(entry) ||
        record.target !== (entry === shell ? 'pages' : 'cloudflare') ||
        !/^[0-9a-f]{64}$/.test(record.worker)) throw Error('Mismatched release metadata');
  } finally { clearTimeout(timer); }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    await verifyMetadata();
    const existed = await caches.has(cacheName);
    const current = await cache();
    try {
      await current.put(shell, await fresh.download(entry));
      await fresh.stage(current, shellAssets);
      const legacyHome = await carryForward(current);
      await fresh.coordinate(legacyHome);
    } catch (error) {
      if (!existed) await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const others = (await caches.keys()).filter(name => name !== cacheName && owned(name));
    await Promise.all(others.map(name => caches.delete(name)));
  })());
});

function navigation(address) {
  if (entry !== shell && address.origin + address.pathname === shell) {
    return Response.redirect(entry + address.search, 308);
  }
  return fresh.navigate(cache(), entry, shell);
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope) ||
      request.headers.has('range') || ['video', 'audio'].includes(request.destination)) return;
  const address = new URL(request.url);
  if (address.pathname.includes('/g12-preview') || address.pathname.includes('/__auth')) return;
  const plain = address.origin + address.pathname;
  if (request.mode === 'navigate' && (plain === revisionEntry || plain === revisionLegacy)) {
    if (plain === revisionLegacy) {
      const target = new URL(revisionEntry);
      target.search = address.search;
      event.respondWith(Response.redirect(target.href, 302));
    } else {
      event.respondWith(fresh.navigate(cache(), revisionEntry));
    }
    return;
  }
  if(revisionAssets.has(plain) && plain !== revisionLegacy && !address.search){
    event.respondWith(fresh.asset(cache(), plain));
    return;
  }
  if (request.mode === 'navigate' && [scope, shell].includes(address.origin + address.pathname)) {
    event.respondWith(navigation(address));
    return;
  }
  if (request.mode === 'navigate' && isPublicExam(address)) {
    event.respondWith(examResource(request, examRoot));
    return;
  }
  if (isExamPack(address)) {
    event.respondWith(examResource(request, address.href));
    return;
  }
  const key = canonical(request.url);
  const asset = address.origin + address.pathname;
  if ((examAssetPaths.has(asset) || grade10ExamAssetPaths.has(asset)) && event.clientId) {
    event.respondWith((async () => {
      const client = await self.clients.get(event.clientId);
      if (client) {
        const view = new URL(client.url);
        if (echoAssets.has(asset) && [scope,shell].includes(view.origin + view.pathname)) return examResource(request,asset);
        if (isGrade10Exam(view) || (examAssetPaths.has(asset) && isPublicExam(view))) return examResource(request, asset);
      }
      if (!key) return fetch(request);
      return fresh.asset(cache(), key);
    })());
    return;
  }
  if (!key) return;
  event.respondWith(fresh.asset(cache(), key));
});

self.addEventListener('message', event => {
  const data = event.data;
  if (data?.type !== 'triggle-save-offline' || data.version !== release.version ||
      !event.source?.url.startsWith(scope)) return;
  event.waitUntil((async () => {
    const current = await cache();
    const chapter = chapters.includes(data.chapter) ? data.chapter : null;
    const requested = (Array.isArray(data.resources) ? data.resources : []).slice(0, 100)
      .map(canonical).filter(Boolean);
    const required = chapter ? [...release.chapters[chapter].map(url), ...fonts] : [];
    await saveInBatches(current, [...required, ...requested]);
    const saved = (await Promise.all([...required, ...requested].map(file => current.match(file)))).every(Boolean);
    event.ports[0]?.postMessage({saved});
  })().catch(() => event.ports[0]?.postMessage({saved:false})));
});
