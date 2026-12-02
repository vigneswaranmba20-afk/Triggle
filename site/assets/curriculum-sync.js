(() => {
  'use strict';

  const androidRelease = window.SamacheerAndroidRelease;
  const APP_VERSION = document.documentElement.dataset.appVersion || '1.0.2';
  const SUPPORTED_SCHEMA_VERSION = 1;
  const DEFAULT_MANIFEST_URL = 'https://samacheermaths.in/site/sync/manifest.json';
  const DB_NAME = 'samacheer-curriculum-sync-v1';
  const DB_VERSION = 1;
  const RESUME_THROTTLE_MS = 15 * 60 * 1000;
  const FETCH_TIMEOUT_MS = 15000;
  const META_KEY_ACTIVE = 'active_manifest';
  const META_KEY_PREVIOUS = 'previous_manifest';
  const META_KEY_LAST_CHECK = 'last_check_at';
  const META_KEY_LAST_RESULT = 'last_sync_result';
  const TEST_CHANNEL_KEY = 'samacheer.sync.testManifestUrl';

  // Pure-JS SHA-256 fallback when crypto.subtle is unavailable (e.g. non-HTTPS local test).
  function sha256Fallback(bytes) {
    const K = new Uint32Array([
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ]);
    const H = new Uint32Array([
      0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19
    ]);
    const len = bytes.length;
    const bitLenHi = Math.floor((len * 8) / 0x100000000);
    const bitLenLo = (len * 8) >>> 0;
    const paddedLen = ((len + 9 + 63) >> 6) << 6;
    const buf = new Uint8Array(paddedLen);
    buf.set(bytes);
    buf[len] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(paddedLen - 8, bitLenHi, false);
    dv.setUint32(paddedLen - 4, bitLenLo, false);
    const W = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(offset + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return Array.from(H).map(x => x.toString(16).padStart(8, '0')).join('');
  }

  async function sha256Hex(arrayBuffer) {
    const bytes = arrayBuffer instanceof Uint8Array ? arrayBuffer : new Uint8Array(arrayBuffer);
    if (window.crypto && window.crypto.subtle) {
      try {
        const digest = await window.crypto.subtle.digest('SHA-256', bytes);
        return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
      } catch {}
    }
    return sha256Fallback(bytes);
  }

  function compareSemver(a, b) {
    const pa = String(a || '0.0.0').split('.').map(n => parseInt(n, 10) || 0);
    const pb = String(b || '0.0.0').split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i++) {
      if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    }
    return 0;
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta');
        if (!db.objectStoreNames.contains('files')) db.createObjectStore('files');
        if (!db.objectStoreNames.contains('staging')) db.createObjectStore('staging');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IndexedDB open failed'));
    });
  }

  function txGet(db, storeName, key) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function txPut(db, storeName, key, value) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function txClear(db, storeName) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function txCommitStaging(db, stagedEntries, newManifest, prevManifest) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['files', 'meta', 'staging'], 'readwrite');
      const filesStore = tx.objectStore('files');
      const metaStore = tx.objectStore('meta');
      const stagingStore = tx.objectStore('staging');
      for (const [key, value] of stagedEntries) {
        filesStore.put(value, key);
      }
      if (prevManifest && prevManifest.curriculumVersion !== newManifest.curriculumVersion) {
        metaStore.put(prevManifest, META_KEY_PREVIOUS);
      }
      metaStore.put(newManifest, META_KEY_ACTIVE);
      stagingStore.clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('Transaction aborted'));
    });
  }

  function isLocalTestRuntime() {
    return location.hostname === '127.0.0.1' || location.hostname === 'localhost';
  }

  function resolveManifestUrl() {
    try {
      if (isLocalTestRuntime()) {
        const custom = localStorage.getItem(TEST_CHANNEL_KEY);
        if (custom) {
          const parsed = new URL(custom, location.href);
          const isLocal = parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost';
          const isTrustedHttps = parsed.protocol === 'https:' && parsed.hostname === 'samacheermaths.in';
          if (isLocal || isTrustedHttps) return parsed.href;
        }
      }
    } catch {}
    return DEFAULT_MANIFEST_URL;
  }

  function isOriginAllowed(urlStr) {
    try {
      const parsed = new URL(urlStr);
      if (parsed.protocol === 'https:' && parsed.hostname === 'samacheermaths.in') return true;
      if (isLocalTestRuntime() &&
          (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
          (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost')) {
        return Boolean(localStorage.getItem(TEST_CHANNEL_KEY));
      }
    } catch {}
    return false;
  }

  function validateManifest(manifest) {
    if (!manifest || typeof manifest !== 'object') throw new Error('Invalid manifest JSON');
    if (manifest.schemaVersion !== SUPPORTED_SCHEMA_VERSION) {
      throw new Error(`Unsupported schemaVersion: ${manifest.schemaVersion}`);
    }
    if (typeof manifest.curriculumVersion !== 'string' || !manifest.curriculumVersion.trim()) {
      throw new Error('Missing curriculumVersion');
    }
    if (typeof manifest.minAppVersion !== 'string' || compareSemver(APP_VERSION, manifest.minAppVersion) < 0) {
      throw new Error(`App version ${APP_VERSION} is below minAppVersion ${manifest.minAppVersion}`);
    }
    if (!Array.isArray(manifest.files) || manifest.files.length === 0) {
      throw new Error('Manifest contains no files');
    }
    const vis = manifest.releaseVisibility && manifest.releaseVisibility.grades;
    if (!vis || vis['9'] !== 'released' || vis['10'] !== 'released') {
      throw new Error('Invalid releaseVisibility for Grades 9/10');
    }
    if (androidRelease) {
      for (const [grade, status] of Object.entries(vis)) {
        if (!androidRelease.allowsGrade(grade) && !['restricted', 'development_in_progress'].includes(status)) {
          throw new Error(`Unsupported release visibility for grade ${grade}`);
        }
      }
      for (const [grade, info] of Object.entries(manifest.grades || {})) {
        if (!androidRelease.allowsGrade(grade) && (info?.chapters?.length || info?.totalQuestions)) {
          throw new Error(`Unsupported grade contents in manifest: ${grade}`);
        }
      }
      if (new Set(manifest.files.map(entry => entry?.id)).size !== manifest.files.length ||
          new Set(manifest.files.map(entry => entry?.path)).size !== manifest.files.length) {
        throw new Error('Duplicate sync manifest files');
      }
    }
    for (const entry of manifest.files) {
      if (!entry || typeof entry.id !== 'string' || typeof entry.path !== 'string' || typeof entry.sha256 !== 'string') {
        throw new Error('Malformed file entry in manifest');
      }
      if (entry.path.includes('..') || !entry.path.startsWith('sync/') || !entry.path.endsWith('.json')) {
        throw new Error(`Unsafe or non-declarative file path: ${entry.path}`);
      }
      if (entry.grade !== null && entry.grade !== 9 && entry.grade !== 10) {
        throw new Error(`Restricted grade ${entry.grade} in manifest file ${entry.id}`);
      }
      if (androidRelease && !androidRelease.allowsSyncEntry(entry)) {
        throw new Error(`Unsupported Android sync file: ${entry.id}`);
      }
      if (!/^[a-f0-9]{64}$/i.test(entry.sha256)) {
        throw new Error(`Invalid sha256 format for ${entry.id}`);
      }
    }
    return true;
  }

  function compatibleManifest(manifest) {
    if (!manifest || !androidRelease) return manifest;
    try {
      validateManifest(manifest);
      return manifest;
    } catch {
      return null;
    }
  }

  function recordKey(entry) {
    return `${entry.id}@${entry.sha256}`;
  }

  async function readCachedPayload(db, entry) {
    const data = await txGet(db, 'files', recordKey(entry));
    return androidRelease && !androidRelease.allowsSyncPayload(entry, data) ? null : data;
  }

  function validateDeclarativePayload(text, label) {
    if (/<script\b/i.test(text) || /\bjavascript:/i.test(text)) {
      throw new Error(`Executable content rejected in ${label}`);
    }
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error(`Non-object JSON payload in ${label}`);
    }
    return parsed;
  }

  async function fetchWithTimeout(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const response = await fetch(url, { cache: 'no-store', signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
      return await response.arrayBuffer();
    } finally {
      clearTimeout(timer);
    }
  }

  let syncInFlight = null;

  async function checkForUpdates(options = {}) {
    if (syncInFlight) return syncInFlight;
    const force = Boolean(options.force);
    const manifestUrl = options.manifestUrl || resolveManifestUrl();

    syncInFlight = (async () => {
      if (!navigator.onLine) {
        return { status: 'offline', updated: false };
      }
      if (!isOriginAllowed(manifestUrl)) {
        return { status: 'rejected', reason: 'Disallowed sync origin', updated: false };
      }

      const db = await openDb();
      try {
        const lastCheck = (await txGet(db, 'meta', META_KEY_LAST_CHECK)) || 0;
        if (!force && Date.now() - lastCheck < (options.throttleMs ?? RESUME_THROTTLE_MS)) {
          const active = compatibleManifest(await txGet(db, 'meta', META_KEY_ACTIVE));
          return { status: 'throttled', updated: false, activeVersion: active?.curriculumVersion || null };
        }

        const rawManifestBuf = await fetchWithTimeout(manifestUrl);
        const manifestText = new TextDecoder('utf-8').decode(rawManifestBuf);
        const manifest = validateDeclarativePayload(manifestText, 'manifest.json');
        validateManifest(manifest);

        const currentActive = compatibleManifest(await txGet(db, 'meta', META_KEY_ACTIVE));
        const activeHashById = new Map((currentActive?.files || []).map(f => [f.id, f.sha256]));
        const changedFiles = [];
        for (const entry of manifest.files) {
          if (activeHashById.get(entry.id) !== entry.sha256 ||
              (androidRelease && !await readCachedPayload(db, entry))) {
            changedFiles.push(entry);
          }
        }
        await txPut(db, 'meta', META_KEY_LAST_CHECK, Date.now());

        if (!changedFiles.length && currentActive?.curriculumVersion === manifest.curriculumVersion) {
          const result = { status: 'up-to-date', updated: false, activeVersion: manifest.curriculumVersion };
          await txPut(db, 'meta', META_KEY_LAST_RESULT, { ...result, at: new Date().toISOString() });
          return result;
        }

        const baseUrl = new URL('./', manifestUrl).href.replace(/\/sync\/$/, '/');
        await txClear(db, 'staging');
        const stagedEntries = [];

        for (const entry of changedFiles) {
          const fileUrl = new URL(entry.path, baseUrl).href;
          if (!isOriginAllowed(fileUrl)) {
            throw new Error(`Disallowed file origin: ${fileUrl}`);
          }
          const buf = await fetchWithTimeout(fileUrl);
          if (typeof entry.bytes === 'number' && buf.byteLength !== entry.bytes) {
            throw new Error(`Size mismatch for ${entry.id}: expected ${entry.bytes}, got ${buf.byteLength}`);
          }
          const actualHash = await sha256Hex(buf);
          if (actualHash.toLowerCase() !== entry.sha256.toLowerCase()) {
            throw new Error(`SHA-256 mismatch for ${entry.id}`);
          }
          const text = new TextDecoder('utf-8').decode(buf);
          const parsed = validateDeclarativePayload(text, entry.id);
          if (androidRelease && !androidRelease.allowsSyncPayload(entry, parsed)) {
            throw new Error(`Unsupported Android sync payload: ${entry.id}`);
          }
          const key = recordKey(entry);
          await txPut(db, 'staging', key, parsed);
          stagedEntries.push([key, parsed]);
        }

        // Atomic commit: files + active manifest pointer + clear staging
        await txCommitStaging(db, stagedEntries, manifest, currentActive || null);

        const result = {
          status: 'updated',
          updated: true,
          previousVersion: currentActive?.curriculumVersion || null,
          activeVersion: manifest.curriculumVersion,
          downloadedFiles: changedFiles.length,
          totalFiles: manifest.files.length,
        };
        await txPut(db, 'meta', META_KEY_LAST_RESULT, { ...result, at: new Date().toISOString() });
        window.dispatchEvent(new CustomEvent('samacheer:sync-updated', { detail: result }));
        return result;
      } catch (err) {
        try { await txClear(db, 'staging'); } catch {}
        const active = compatibleManifest(await txGet(db, 'meta', META_KEY_ACTIVE).catch(() => null));
        const failure = {
          status: 'rejected',
          updated: false,
          reason: err && err.message ? err.message : String(err),
          activeVersion: active?.curriculumVersion || null,
        };
        try { await txPut(db, 'meta', META_KEY_LAST_RESULT, { ...failure, at: new Date().toISOString() }); } catch {}
        window.dispatchEvent(new CustomEvent('samacheer:sync-rejected', { detail: failure }));
        return failure;
      } finally {
        db.close();
      }
    })().finally(() => {
      syncInFlight = null;
    });

    return syncInFlight;
  }

  async function rollback() {
    const db = await openDb();
    try {
      const prev = compatibleManifest(await txGet(db, 'meta', META_KEY_PREVIOUS));
      if (prev && androidRelease) {
        for (const entry of prev.files) {
          if (!await readCachedPayload(db, entry)) return { status: 'incompatible-previous', rolledBack: false };
        }
      }
      if (!prev) return { status: 'no-previous', rolledBack: false };
      await txPut(db, 'meta', META_KEY_ACTIVE, prev);
      const result = { status: 'rolled-back', rolledBack: true, activeVersion: prev.curriculumVersion };
      await txPut(db, 'meta', META_KEY_LAST_RESULT, { ...result, at: new Date().toISOString() });
      return result;
    } finally {
      db.close();
    }
  }

  async function hydrateChapter(chapterId) {
    try {
      const db = await openDb();
      try {
        const active = compatibleManifest(await txGet(db, 'meta', META_KEY_ACTIVE));
        if (!active || !Array.isArray(active.files)) return { hydrated: false, version: 'bundled' };

        const withdrawnSet = new Set(active.releaseVisibility?.withdrawnIds || []);
        const metaEntry = active.files.find(f => f.id === 'curriculum-meta');
        const chapterEntry = chapterId && active.files.find(f => f.chapterId === chapterId && f.kind === 'chapter');
        const [metaData, chapterData] = await Promise.all([
          metaEntry && readCachedPayload(db, metaEntry),
          chapterEntry && readCachedPayload(db, chapterEntry),
        ]);
        if (androidRelease && ((metaEntry && !metaData) || (chapterEntry && !chapterData))) {
          return { hydrated: false, version: 'bundled' };
        }
        if (metaData?.curriculum && Array.isArray(metaData.curriculum.grades)) {
          window.SamacheerSyncedCurriculum = androidRelease
            ? androidRelease.supportedCurriculum(metaData.curriculum)
            : metaData.curriculum;
        }

        if (chapterData && window.TriggleChapterPayload) {
          const filteredItems = (chapterData.items || []).filter(item => !withdrawnSet.has(item.id));
          window.TriggleChapterPayload.items = filteredItems;
          if (Array.isArray(chapterData.math) && chapterData.math.length) {
            window.TriggleChapterPayload.math = chapterData.math.filter(m => !withdrawnSet.has(m.id));
          }
          if (Array.isArray(chapterData.overrides)) {
            window.TriggleChapterPayload.overrides = chapterData.overrides;
          }
        } else if (withdrawnSet.size && window.TriggleChapterPayload && Array.isArray(window.TriggleChapterPayload.items)) {
          window.TriggleChapterPayload.items = window.TriggleChapterPayload.items.filter(item => !withdrawnSet.has(item.id));
        }

        document.documentElement.dataset.curriculumVersion = active.curriculumVersion;
        return { hydrated: true, version: active.curriculumVersion, chapterId: chapterId || null };
      } finally {
        db.close();
      }
    } catch {
      return { hydrated: false, version: 'bundled' };
    }
  }

  async function getStatus() {
    const bundledVersion = document.documentElement.dataset.studentRelease || 'bundled';
    try {
      const db = await openDb();
      try {
        const [storedActive, storedPrevious, lastCheck, lastResult] = await Promise.all([
          txGet(db, 'meta', META_KEY_ACTIVE),
          txGet(db, 'meta', META_KEY_PREVIOUS),
          txGet(db, 'meta', META_KEY_LAST_CHECK),
          txGet(db, 'meta', META_KEY_LAST_RESULT),
        ]);
        const active = compatibleManifest(storedActive);
        const previous = compatibleManifest(storedPrevious);
        return {
          appVersion: APP_VERSION,
          schemaVersion: SUPPORTED_SCHEMA_VERSION,
          bundledVersion,
          activeVersion: active?.curriculumVersion || bundledVersion,
          previousVersion: previous?.curriculumVersion || null,
          channel: active?.channel || 'bundled',
          fileCount: active?.files?.length || 0,
          lastCheckedAt: lastCheck ? new Date(lastCheck).toISOString() : null,
          lastSyncResult: lastResult || null,
          online: navigator.onLine,
        };
      } finally {
        db.close();
      }
    } catch {
      return {
        appVersion: APP_VERSION,
        schemaVersion: SUPPORTED_SCHEMA_VERSION,
        bundledVersion,
        activeVersion: bundledVersion,
        previousVersion: null,
        channel: 'bundled',
        fileCount: 0,
        lastCheckedAt: null,
        lastSyncResult: null,
        online: navigator.onLine,
      };
    }
  }

  // Non-blocking background check after the UI finishes rendering
  window.addEventListener('triggle:ready', () => {
    setTimeout(() => {
      checkForUpdates({ force: false }).catch(() => {});
    }, 1800);
  }, { once: true });

  // Throttled check when returning to foreground
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkForUpdates({ force: false }).catch(() => {});
    }
  });

  window.SamacheerSync = {
    APP_VERSION,
    SUPPORTED_SCHEMA_VERSION,
    checkForUpdates,
    rollback,
    hydrateChapter,
    getStatus,
    resolveManifestUrl,
    _sha256Hex: sha256Hex,
  };
})();
