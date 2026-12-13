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
const legacy = name => name.startsWith('triggle-') && !name.startsWith(prefix);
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
  const current = await cache();
  try {
    // Public locators are revalidated online and reused only if offline.
    const response = await fetch(request);
    if (response.ok && !response.redirected && response.type !== 'opaque') {
      try { await current.put(key, response.clone()); } catch {}
    }
    return response;
  } catch {
    return await current.match(key) || Response.error();
  }
}

function pageChapter(address) {
  const query = new URL(address).searchParams;
  const grade = query.get('class') === '10' ? 10 : 9;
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
  const response = await fetch(request);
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
  let brokenShell = false;
  for (const name of await caches.keys()) {
    if (name === cacheName || (!legacy(name) && !name.startsWith(prefix))) continue;
    const prior = await caches.open(name);
    if (entry !== shell && (await prior.match(shell))?.redirected) brokenShell = true;
    for (const entry of await prior.keys()) {
      const address = new URL(entry.url);
      if (!address.href.startsWith(scope)) continue;
      // Migrate visited revision resources to the current release. The
      // canonical document is fetched directly, not via a followed redirect.
      const plain = address.origin + address.pathname;
      if (plain === revisionEntry || plain === revisionLegacy) {
        supporting.add(revisionEntry);
        // An upgraded notebook needs scripts the old document never visited.
        for (const asset of revisionAssets) if (asset.endsWith('.js')) supporting.add(asset);
      }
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
  await saveInBatches(current, [...required, ...supporting]);
  if (!(await Promise.all(required.map(file => current.match(file)))).every(Boolean)) {
    throw Error('Triggle could not migrate previously opened chapters');
  }
  return brokenShell;
}

function fetchShell() {
  // A followed redirect cannot be replayed to a browser navigation in manual
  // redirect mode. Fetch the host's direct entry even for legacy deep links.
  return fetch(entry, {cache:'reload', redirect:'error'});
}

async function matchesRelease(response) {
  return response.ok && !response.redirected &&
    (await response.clone().text()).includes('data-student-release="' + release.version + '"');
}

async function canActivateNow() {
  const windows = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
  if (!windows.length) return true;
  const responses = await Promise.all(windows.map(client => new Promise(resolve => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => {
      channel.port1.close();
      resolve({legacy: true});
    }, 250);
    channel.port1.onmessage = event => {
      clearTimeout(timer);
      channel.port1.close();
      resolve(event.data || {busy: false});
    };
    try {
      client.postMessage({type: 'triggle-update-ready', version: release.version}, [channel.port2]);
    } catch {
      clearTimeout(timer);
      resolve({legacy: true});
    }
  })));
  return responses.every(res => res.legacy || !res.busy);
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const current = await cache();
    try {
      const response = await fetchShell();
      if (!await matchesRelease(response)) {
        throw Error('Triggle release shell mismatch');
      }
      // Cache.addAll is atomic. A partial shell never becomes an active worker.
      await current.addAll(shellAssets);
      await current.put(shell, response);
      // Migrate previously opened chapters before taking over so offline lessons
      // remain available, then activate immediately unless a Launchguard client is busy.
      await carryForward(current);
      if (await canActivateNow()) await self.skipWaiting();
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const others = (await caches.keys()).filter(name => name !== cacheName && (legacy(name) || name.startsWith(prefix)));
    await Promise.all(others.map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function navigation(address) {
  if (entry !== shell && address.origin + address.pathname === shell) {
    return Response.redirect(entry + address.search, 308);
  }
  const current = await cache();
  const saved = await current.match(shell);
  if (saved && !saved.redirected) return saved;
  // Browser storage can evict this cache. The normal online visit can recover.
  const response = await fetchShell();
  if (await matchesRelease(response)) {
    try { await current.put(shell, response.clone()); } catch {}
  }
  return response;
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
      event.respondWith(cache().then(async current => {
        const saved = await current.match(revisionEntry);
        if (saved && saved.ok && !saved.redirected) return saved;
        return fetchAsset(revisionEntry, current, request);
      }));
    }
    return;
  }
  if(revisionAssets.has(plain)){
    event.respondWith(cache().then(async current=>await current.match(plain)||fetchAsset(plain,current,request)));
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
      const current = await cache();
      return await current.match(key) || fetchAsset(key, current, request);
    })());
    return;
  }
  if (!key) return;
  event.respondWith((async () => {
    const current = await cache();
    return await current.match(key) || fetchAsset(key, current, request);
  })());
});

self.addEventListener('message', event => {
  const data = event.data;
  if (data?.type === 'triggle-skip-waiting' && event.source?.url.startsWith(scope)) {
    event.waitUntil(self.skipWaiting());
    return;
  }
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
