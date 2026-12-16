'use strict';
// The release builder supplies the only URLs that can enter this cache.
const scope = self.registration.scope;
const name = 'triggle-vault-' + release.version;
const url = path => new URL(path, scope).href;
const entry = url(release.entry || './index.html');
const allowed = new Set(Object.keys(release.integrity).map(url));
const senior = url('./g12-preview/');
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(name);
  await Promise.all(Object.entries(release.integrity).map(async ([path, expected]) => {
    const response = await fetch(url(path), {cache:'no-store'});
    const bytes = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer());
    const actual = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('');
    if (!response.ok || actual !== expected) throw Error('Invalid vault asset ' + path);
    await cache.put(url(path), response);
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const legacyClients = await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const replacing = (await caches.keys()).some(key => /^triggle-(lightspeed-|source-|g9-|g10-)/.test(key));
  await self.clients.claim();
  for (const key of await caches.keys()) {
    if (key !== name && /^triggle-(vault-|lightspeed-|source-|g9-|g10-)/.test(key)) await caches.delete(key);
  }
  if (!replacing) return;
  for (const client of legacyClients) {
    if (client.url.startsWith(scope) && !client.url.startsWith(senior) &&
        !/\/(teacher-review|privacy)(\.html)?(\?|$)/.test(client.url)) {
      // Navigation fetches wait for activation. Never await them here.
      void client.navigate(entry + new URL(client.url).search).catch(() => {});
    }
  }
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const target = new URL(request.url);
  if (request.method !== 'GET' || !target.href.startsWith(scope) || target.href.startsWith(senior)) return;
  target.search = '';
  const relative = target.href.slice(scope.length);
  if (/^g12-preview$|^(?:teacher-review|privacy)(?:\.html)?$|^(?:dashboard|class-12)\/|^assets\/(?:teacher-|math-|vendor\/)|^data\/teacher-portal-config\.js$|^exam-papers\/pdfs\/tn-g12-/.test(relative)) {
    event.respondWith(fetch(request,{cache:'no-store'}));
    return;
  }
  if (request.mode === 'navigate' && relative && relative !== 'index.html') {
    event.respondWith(Response.redirect(entry));
    return;
  }
  const key = request.mode === 'navigate' ? entry : target.href;
  event.respondWith((async () => {
    if (!allowed.has(key)) return new Response('Under Teacher Review', {status:403});
    const cache = await caches.open(name);
    return await cache.match(key) || fetch(key, {cache:'no-store'});
  })());
});
