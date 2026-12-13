// Inlined into each generated worker so policy changes also change its revision.
function freshWorker(version, hashes, senior) {
  const root = self.registration.scope;
  const identity = new Map(Object.entries(hashes).map(([file, hash]) => [new URL(file, root).href, hash]));
  const types = {
    html: /^text\/html\b/i, js: /^(application|text)\/(x-)?javascript\b/i,
    css: /^text\/css\b/i, json: /^application\/json\b/i,
    webmanifest: /^application\/(manifest\+json|json)\b/i,
  };

  function denied(response) {
    return response.headers.get('X-G12-Access-Mode') === 'LOCKED' ||
      [401, 403].includes(response.status);
  }

  async function valid(response, address) {
    if (!response || denied(response) || response.status !== 200 || response.redirected ||
        response.type !== 'basic' || response.url !== address || response.headers.has('Content-Range')) return false;
    const path = new URL(address).pathname;
    const ext = path.endsWith('/') ? 'html' : path.split('.').pop();
    const mime = types[ext === 'mjs' ? 'js' : ext];
    if (mime && !mime.test(response.headers.get('Content-Type') || '')) return false;
    const expected = identity.get(address);
    if (!expected) return false;
    const digest = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer());
    return expected === Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
  }

  // Bound body reads too. A timeout, redirect or corrupt response cannot commit a stage.
  async function download(address, timeout = 30000, navigation = false) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(address, {
        cache: 'no-cache', redirect: 'error', signal: controller.signal,
      });
      if (navigation && (denied(response) || (response.status >= 400 && response.status < 500))) return response;
      if (!await valid(response, address)) throw Error('Release mismatch: ' + address);
      return response;
    } finally {
      clearTimeout(timer);
    }
  }

  async function navigate(storage, address, key = address) {
    const current = await storage.catch(() => null);
    let fresh;
    try { fresh = await download(address, 4000, true); } catch {}
    if (fresh) {
      if (fresh.ok && !denied(fresh)) {
        try { await current?.put(key, fresh.clone()); } catch {}
      }
      return fresh;
    }
    try {
      const saved = await current?.match(key);
      if (await valid(saved, address)) return saved;
    } catch {}
    return new Response('Page unavailable. Reconnect and reload. / இணையத்தில் இணைந்து மீண்டும் முயல்க.', {
      status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store'},
    });
  }

  async function stage(current, addresses, prior) {
    // Wait for all writes in a failed batch before deleting its staging cache.
    for (let i = 0; i < addresses.length; i += 6) {
      const results = await Promise.allSettled(addresses.slice(i, i + 6).map(async address => {
        // Reuse identical large packs only after checking their actual bytes.
        const saved = prior && !address.endsWith('/') && await prior.match(address);
        await current.put(address, saved && await valid(saved, address) ? saved : await download(address));
      }));
      const error = results.find(r => r.status === 'rejected');
      if (error) throw error.reason;
    }
  }

  async function asset(storage, address) {
    const current = await storage.catch(() => null);
    const saved = await current?.match(address).catch(() => null);
    if (saved && saved.status === 200 && !saved.redirected) return saved;
    const response = await download(address);
    try { await current?.put(address, response.clone()); } catch {}
    return response;
  }

  const inScope = client => client.url.startsWith(root) &&
    (senior || !client.url.startsWith(root + 'g12-preview/'));
  function probe(client, legacyHome) {
    return new Promise(resolve => {
      const channel = new MessageChannel();
      function finish(safe) {
        clearTimeout(timer);
        channel.port1.close();
        resolve(safe);
      }
      const timer = setTimeout(() => finish(legacyHome &&
        [root, root + 'index.html'].includes(client.url)), 1200);
      channel.port1.onmessage = event => {
        // #672 reports busy for dialogs but cannot report an in-memory MCQ
        // selection after its cooldown. Wait for exit from such old lessons.
        const params = new URL(client.url).searchParams;
        const oldLesson = !senior && !event.data?.fresh &&
          (params.has('question') || params.get('section') === 'quizzes');
        finish(!oldLesson && event.data?.busy === false);
      };
      try {
        client.postMessage({type: 'triggle-update-ready', version}, [channel.port2]);
      } catch { finish(false); }
    });
  }

  let pending;
  async function coordinate(legacyHome = false) {
    if (!self.registration.active) return;
    const windows = async () => (await self.clients.matchAll({type: 'window', includeUncontrolled: true})).filter(inScope);
    const clients = await windows();
    if (!(await Promise.all(clients.map(client => probe(client, legacyHome)))).every(Boolean)) return;
    // A navigation may have created a client while other tabs were responding.
    if ((await windows()).every(client => clients.some(old => old.id === client.id))) await self.skipWaiting();
  }
  self.addEventListener('message', event => {
    if (event.data?.type !== 'triggle-skip-waiting' || !event.source || !inScope(event.source)) return;
    // A single tab cannot override a peer's deferral.
    pending ||= coordinate().finally(() => { pending = null; });
    event.waitUntil(pending);
  });
  return {stage, navigate, asset, download, coordinate, identity};
}
