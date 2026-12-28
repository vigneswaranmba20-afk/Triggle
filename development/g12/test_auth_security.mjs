/**
 * Comprehensive Grade 12 server-side authentication, authorization, security,
 * cache-hygiene, mobile visual parity, and PUBLIC-switch verification suite.
 * Uses synthetic test-only credentials (never production secrets).
 *
 * Usage: node development/g12/test_auth_security.mjs PATH_TO_CF_RELEASE [SCREENSHOT_DIR]
 */
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { checkFinalStudyRoutes, checkPublicEntry } from './test_live_reader.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { launchOptions } = require('../../site/tools/dashboard_test_support.cjs');

import {seal} from './seal.mjs';
import {tmpdir} from 'node:os';
const scratch = await fs.mkdtemp(path.join(tmpdir(),'review-test-'));
const releaseRoot = path.join(scratch,'release');
const shotDir = process.argv[3] ? path.resolve(process.argv[3]) : null;

const TEST_CODE = '07913'; // Synthetic test-only credential with a leading zero.
const TEST_SECRET = crypto.randomBytes(48).toString('hex');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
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
        const body = await fs.readFile(file);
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

function startWorkerServer(root, worker, getEnv) {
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
      const env = { ...getEnv(), ASSETS: assets };
      const webRes = await worker.handleRequest(webReq, env);
      const outHeaders = {};
      for (const [k, v] of webRes.headers.entries()) {
        if (k.toLowerCase() === 'set-cookie') continue;
        outHeaders[k] = v;
      }
      const setCookies = typeof webRes.headers.getSetCookie === 'function' ? webRes.headers.getSetCookie() : [];
      if (setCookies.length) outHeaders['set-cookie'] = setCookies;
      res.writeHead(webRes.status, outHeaders);
      const buf = Buffer.from(await webRes.arrayBuffer());
      res.end(buf);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' }).end(String(err));
    }
  });
  return new Promise(resolve => {
    server.listen(0, '127.0.0.1', () => {
      resolve({
        origin: `http://127.0.0.1:${server.address().port}`,
        close: () => new Promise(r => server.close(r)),
      });
    });
  });
}

async function runUnitAndSecurityChecks(worker) {
  const assets = makeAssetsBinding(releaseRoot);
  const env = {
    G12_ACCESS_MODE: 'LOCKED',
    G12_ACCESS_CODE: TEST_CODE,
    G12_SESSION_SECRET: TEST_SECRET,
    ASSETS: assets,
  };
  const httpsBase = 'https://samacheermaths.in';
  worker.resetRateLimitsForTest();

  // 1. Default mode is LOCKED; verify no hardcoded secrets in frontend bundle.
  assert.equal(worker.isPublicMode({}), false);
  assert.equal(worker.isPublicMode({ G12_ACCESS_MODE: 'LOCKED' }), false);
  assert.equal(worker.isPublicMode({ G12_ACCESS_MODE: 'PUBLIC' }), true);
  for (const rel of ['site/index.html', 'site/g12-preview/reader.js', 'site/g12-preview/index.html']) {
    const content = await fs.readFile(path.join(releaseRoot, rel), 'utf8');
    assert(!content.includes(TEST_CODE), 'Test code found in ' + rel);
    assert(!content.includes('G12_SESSION_SECRET'), 'Secret name leaked in ' + rel);
  }
  // Verify raw Grade 12 source files were pruned from the release bundle.
  for (const pruned of [
    'site/data/class-12.js',
    'site/data/textbook-exercises/g12-ch1-ex1-1-en.js',
    'site/assets/matrix-core.js',
    'site/assets/matrix-concepts.js',
  ]) {
    await assert.rejects(fs.access(path.join(releaseRoot, pruned)), 'Raw G12 file must be pruned: ' + pruned);
  }

  // 2. Fail closed if secrets are missing.
  for (const badEnv of [
    { ASSETS: assets },
    { G12_ACCESS_CODE: TEST_CODE, ASSETS: assets },
    { G12_SESSION_SECRET: TEST_SECRET, ASSETS: assets },
    { G12_ACCESS_CODE: TEST_CODE, G12_SESSION_SECRET: 'short', ASSETS: assets },
  ]) {
    const gateRes = await worker.handleRequest(new Request(httpsBase + '/site/g12-preview/'), badEnv);
    assert.equal(gateRes.status, 503);
    assert(!(await gateRes.text()).includes('g12-ch1-ex1.1'));
    const dataRes = await worker.handleRequest(new Request(httpsBase + '/site/g12-preview/questions.json'), badEnv);
    assert.equal(dataRes.status, 503);
    const unlockRes = await worker.handleRequest(
      new Request(httpsBase + '/site/g12-preview/__auth/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: httpsBase },
        body: JSON.stringify({ code: TEST_CODE }),
      }),
      badEnv
    );
    assert.equal(unlockRes.status, 503);
  }

  // 3. Unauthenticated requests to all protected routes & assets are blocked.
  const gateRes = await worker.handleRequest(new Request(httpsBase + '/site/g12-preview/'), env);
  assert.equal(gateRes.status, 401);
  assert.match(gateRes.headers.get('X-Robots-Tag') || '', /noindex,\s*nofollow/i);
  assert.match(gateRes.headers.get('Cache-Control') || '', /no-store/i);
  const gateHtml = await gateRes.text();
  assert(gateHtml.includes('Development in progress') && gateHtml.includes('Authorized preview access'));
  assert(!gateHtml.includes('g12-ch1-ex1.1'));

  for (const protectedPath of [
    '/site/g12-preview/questions.json',
    '/site/g12-preview/glossary.json',
    '/site/g12-preview/reader.js',
    '/site/g12-preview/reader.css',
    '/site/g12-preview/infinity-content.js',
    '/site/g12-preview/infinity-models.js',
    '/site/g12-preview/infinity.js',
    '/site/g12-preview/infinity.css',
    '/site/g12-preview/workshop.js',
    '/site/g12-preview/labs.js',
    '/site/g12-preview/matrix-core.js',
    '/site/g12-preview/matrix-concepts.js',
    '/site/g12-preview/manifest.webmanifest',
    '/site/data/class-12.js',
    '/site/data/textbook-exercises/g12-ch1-ex1-1-en.js',
    '/site/assets/matrix-core.js',
  ]) {
    const res = await worker.handleRequest(new Request(httpsBase + protectedPath), env);
    assert.equal(res.status, 401, 'Expected 401 for ' + protectedPath);
    assert.match(res.headers.get('Cache-Control') || '', /no-store/i);
    assert.match(res.headers.get('X-Robots-Tag') || '', /noindex/i);
  }

  // Alternate routes redirect to canonical protected route (never bypass).
  for (const alt of ['/site/g12-preview', '/g12-preview', '/g12-preview/questions.json']) {
    const res = await worker.handleRequest(new Request(httpsBase + alt), env);
    assert.equal(res.status, 302, 'Expected 302 for ' + alt);
    assert.equal(res.headers.get('Location'), '/site/g12-preview/');
  }

  // Locked service worker is zero-content cache-clearing script.
  const swRes = await worker.handleRequest(new Request(httpsBase + '/site/g12-preview/sw.js'), env);
  assert.equal(swRes.status, 200);
  assert.match(swRes.headers.get('Cache-Control') || '', /no-store/i);
  const swBody = await swRes.text();
  assert(swBody.includes('caches.delete') && !swBody.includes('questions.json'));

  // 4. CSRF / Cross-origin & HTTP method protection.
  const crossOrigin = await worker.handleRequest(
    new Request(httpsBase + '/site/g12-preview/__auth/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example', 'Sec-Fetch-Site': 'cross-site' },
      body: JSON.stringify({ code: TEST_CODE }),
    }),
    env
  );
  assert.equal(crossOrigin.status, 403);
  const getUnlock = await worker.handleRequest(
    new Request(httpsBase + '/site/g12-preview/__auth/unlock?code=' + TEST_CODE, { method: 'GET' }),
    env
  );
  assert.equal(getUnlock.status, 405);

  // 5. Input validation & leading-zero preservation.
  const badInputs = [
    { label: 'leading zero stripped', body: JSON.stringify({ code: '7913' }), ip: '198.51.100.10' },
    { label: 'numeric type instead of string', body: JSON.stringify({ code: 7913 }), ip: '198.51.100.11' },
    { label: 'empty string', body: JSON.stringify({ code: '' }), ip: '198.51.100.12' },
    { label: 'whitespace padded', body: JSON.stringify({ code: ' ' + TEST_CODE + ' ' }), ip: '198.51.100.13' },
    { label: 'malformed JSON', body: '{bad', ip: '198.51.100.14' },
    { label: 'wrong code', body: JSON.stringify({ code: '00000' }), ip: '198.51.100.15' },
  ];
  for (const item of badInputs) {
    const res = await worker.handleRequest(
      new Request(httpsBase + '/site/g12-preview/__auth/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: httpsBase, 'CF-Connecting-IP': item.ip },
        body: item.body,
      }),
      env
    );
    assert(res.status === 400 || res.status === 401, `${item.label}: expected 400/401 got ${res.status}`);
    assert(!res.headers.get('Set-Cookie'), `${item.label}: must not set cookie`);
  }

  // 6. Rate limiting triggers after 5 incorrect attempts from the same IP.
  const rlIp = '198.51.100.99';
  for (let i = 1; i <= 4; i++) {
    const res = await worker.handleRequest(
      new Request(httpsBase + '/site/g12-preview/__auth/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: httpsBase, 'CF-Connecting-IP': rlIp },
        body: JSON.stringify({ code: '9999' + i }),
      }),
      env
    );
    assert.equal(res.status, 401, `Attempt ${i} expected 401`);
  }
  const fifth = await worker.handleRequest(
    new Request(httpsBase + '/site/g12-preview/__auth/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: httpsBase, 'CF-Connecting-IP': rlIp },
      body: JSON.stringify({ code: '99995' }),
    }),
    env
  );
  assert.equal(fifth.status, 429, '5th failed attempt must trigger 429');
  assert(Number(fifth.headers.get('Retry-After')) > 0);
  // Even the correct code is blocked for this IP while rate-limited.
  const blockedCorrect = await worker.handleRequest(
    new Request(httpsBase + '/site/g12-preview/__auth/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: httpsBase, 'CF-Connecting-IP': rlIp },
      body: JSON.stringify({ code: TEST_CODE }),
    }),
    env
  );
  assert.equal(blockedCorrect.status, 429);

  // 7. Correct code unlocks, sets Secure HttpOnly SameSite=Lax scoped 8-hour cookie.
  const now = 1_800_000_000;
  const okRes = await worker.handleRequest(
    new Request(httpsBase + '/site/g12-preview/__auth/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: httpsBase, 'CF-Connecting-IP': '203.0.113.5' },
      body: JSON.stringify({ code: TEST_CODE }),
    }),
    env,
    { nowSeconds: now }
  );
  assert.equal(okRes.status, 200);
  const setCookie = okRes.headers.get('Set-Cookie') || '';
  assert(setCookie.includes('samacheer_g12_session=v1.'), setCookie);
  assert(setCookie.includes('Path=/site/g12-preview'), setCookie);
  assert(setCookie.includes('HttpOnly'), setCookie);
  assert(setCookie.includes('Secure'), setCookie);
  assert(setCookie.includes('SameSite=Lax'), setCookie);
  assert(setCookie.includes('Max-Age=28800'), setCookie);
  const cookiePair = setCookie.split(';')[0];

  // Valid cookie accesses protected questions.json with private no-store + noindex.
  const authedData = await worker.handleRequest(
    new Request(httpsBase + '/site/g12-preview/questions.json', { headers: { Cookie: cookiePair } }),
    env,
    { nowSeconds: now + 60 }
  );
  assert.equal(authedData.status, 200);
  assert.match(authedData.headers.get('Cache-Control') || '', /private.*no-store/i);
  assert.match(authedData.headers.get('X-Robots-Tag') || '', /noindex/i);
  assert.equal(authedData.headers.get('X-G12-Access-Mode'), 'LOCKED');
  const rows = await authedData.json();
  const exampleCount = rows.filter(row => row.kind === 'textbook-example').length;
  assert.equal(exampleCount, 467);
  assert.equal(rows.length - exampleCount, 1096);
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);

  // 8. Expired cookie (> 8 hours) is rejected.
  const expiredRes = await worker.handleRequest(
    new Request(httpsBase + '/site/g12-preview/questions.json', { headers: { Cookie: cookiePair } }),
    env,
    { nowSeconds: now + 28800 }
  );
  assert.equal(expiredRes.status, 401);

  // 9. Manipulated cookie (tampered expiry / tampered signature / rotated access code) is rejected.
  const tokenVal = cookiePair.split('=')[1];
  const parts = tokenVal.split('.');
  const tamperedExp = `samacheer_g12_session=${parts[0]}.${parts[1]}.${Number(parts[2]) + 3600}.${parts[3]}.${parts[4]}`;
  const tamperedSig = `samacheer_g12_session=${parts[0]}.${parts[1]}.${parts[2]}.${parts[3]}.${parts[4].slice(0, -1)}${parts[4].endsWith('A') ? 'B' : 'A'}`;
  for (const badCookie of [tamperedExp, tamperedSig, 'samacheer_g12_session=garbage']) {
    const r = await worker.handleRequest(
      new Request(httpsBase + '/site/g12-preview/questions.json', { headers: { Cookie: badCookie } }),
      env,
      { nowSeconds: now + 10 }
    );
    assert.equal(r.status, 401, 'Manipulated cookie must be rejected');
  }
  const rotatedEnv = { ...env, G12_ACCESS_CODE: '09999' };
  const afterRotation = await worker.handleRequest(
    new Request(httpsBase + '/site/g12-preview/questions.json', { headers: { Cookie: cookiePair } }),
    rotatedEnv,
    { nowSeconds: now + 10 }
  );
  assert.equal(afterRotation.status, 401, 'Rotating access code must invalidate older sessions');

  // 10. Logout clears cookie; Grade 9/10 routes stay completely open.
  const logoutRes = await worker.handleRequest(
    new Request(httpsBase + '/site/g12-preview/__auth/logout', {
      method: 'POST',
      headers: { Origin: httpsBase, Cookie: cookiePair },
    }),
    env
  );
  assert.equal(logoutRes.status, 200);
  assert.match(logoutRes.headers.get('Set-Cookie') || '', /Max-Age=0/);
  for (const suffix of ['', '?fresh=1']) {
    const retired = await worker.handleRequest(new Request(httpsBase + '/site/revision/g9-ch1.json' + suffix), env);
    assert.equal(retired.status, 404);
    assert.match(retired.headers.get('cache-control'), /no-store/);
  }
  const publicHome = await worker.handleRequest(new Request(httpsBase + '/site/'), env);
  assert.equal(publicHome.status, 200);

  // 11. Server-side PUBLIC switch removes auth requirement cleanly.
  const publicEnv = { ...env, G12_ACCESS_MODE: 'PUBLIC' };
  const pubData = await worker.handleRequest(new Request(httpsBase + '/site/g12-preview/questions.json'), publicEnv);
  assert.equal(pubData.status, 200);
  assert.equal(pubData.headers.get('X-G12-Access-Mode'), 'PUBLIC');

  // Simulate a warm Pages binding that would still return a retired asset.
  let lookups = 0;
  const stalePages = {fetch: async () => { lookups++; return new Response('stale'); }};
  for (const name of ['gold-data.js', 'gold-figures.js', 'gold.js', 'construction-example-3-14.svg',
                      'arcsin-reference.svg', 'ex5-7-textbook.svg', 'ex6-7-altitudes.svg']) {
    for (const suffix of ['', '?v=40f798d5911e54a1']) {
      const req = new Request(httpsBase + '/site/g12-preview/' + name + suffix);
      const res = await worker.handleRequest(req, {...publicEnv, ASSETS:stalePages});
      assert.equal(res.status, 404, name);
      assert.match(res.headers.get('cache-control'), /no-store/);
    }
  }
  assert.equal(lookups, 0);
  for (const name of ['reader.js', 'sw.js', 'reference-study.js', 'ex2-36-rotated-triangle.svg']) {
    const req = new Request(httpsBase + '/site/g12-preview/' + name + '?v=current');
    assert.equal((await worker.handleRequest(req, publicEnv)).status, 200, name);
  }

  // Some Pages locations ignore Range after the first request for a video.
  const videoURL = httpsBase + '/site/g12-preview/eureka-platinum-01.mp4?v=test';
  const videoEnv = { ...publicEnv, ASSETS: {fetch: async () => new Response(
    new ReadableStream({ start(c) {
      for (const part of ['012', '345', '6789']) c.enqueue(new TextEncoder().encode(part));
      c.close();
    }}), {headers: {'Content-Type':'video/mp4', 'Content-Length':'10', ETag:'"current"'}})}};
  // Even a warm Pages binding must never see a retired request.
  const sourceRoot = new URL('web/',import.meta.url);
  const media = (await fs.readdir(sourceRoot)).filter(name=>name.startsWith('eureka-'));
  assert(media.includes('eureka-platinum-01.mp4') && media.includes('eureka-platinum-01.en.vtt'));
  for (const name of [...media,'eureka-platinum-02.mp4','eureka-platinum-999.mp4']) {
    await assert.rejects(fs.access(path.join(releaseRoot,'site/g12-preview',name)),{code:'ENOENT'});
    for (const prefix of ['/site/g12-preview/','/g12-preview/','/site/g12-preview/teacher/']) {
      const request = new Request(httpsBase+prefix+name+'?v=old',{headers:{Range:'bytes=0-'}});
      assert.equal((await worker.handleRequest(request,videoEnv)).status,404,name);
    }
  }

  // Exercise the original byte-range behavior on an isolated restored manifest.
  const firstClip = await fs.readFile(new URL('eureka-platinum-01.mp4',sourceRoot));
  const restoredPath = path.join(scratch,'restored-worker.mjs');
  const source = await fs.readFile(path.join(releaseRoot,'_worker.js'),'utf8');
  assert(source.includes('const videoSizes = {};'));
  await fs.writeFile(restoredPath,source.replace('const videoSizes = {};',
    'const videoSizes = '+JSON.stringify({'eureka-platinum-01.mp4':firstClip.length})+';'));
  const restored = await import(pathToFileURL(restoredPath).href);
  for (const [range, status, contentRange, body] of [
    ['bytes=0-', 206, 'bytes 0-9/10', '0123456789'],
    ['bytes=4-7', 206, 'bytes 4-7/10', '4567'],
    ['bytes=8-', 206, 'bytes 8-9/10', '89'],
    ['bytes=-4', 206, 'bytes 6-9/10', '6789'],
    ['bytes=0-0', 206, 'bytes 0-0/10', '0'],
    ['bytes=7-99', 206, 'bytes 7-9/10', '789'],
    ['bytes=10-', 416, 'bytes */10', ''],
    ['bytes=-0', 416, 'bytes */10', ''],
    ['bytes=1-2,7-8', 200, null, '0123456789'],
  ]) {
    const res = await restored.handleRequest(new Request(videoURL, {headers:{Range:range}}), videoEnv);
    assert.equal(res.status, status);
    assert.equal(res.headers.get('Content-Range'), contentRange);
    assert.equal(res.headers.get('Accept-Ranges'), 'bytes');
    assert.equal(res.headers.get('Content-Length'), String(body.length));
    assert.equal(await res.text(), body);
  }
  // A warm asset fetch can return a stream without a Content-Length header.
  // Seek into a real preserved file using the release-generated size table.
  const warmAssets = {fetch: async () => new Response(firstClip, {headers:{'Content-Type':'video/mp4'}})};
  for (const start of [0, firstClip.length - 100, 127]) {
    const res = await restored.handleRequest(new Request(videoURL, {headers:{Range:`bytes=${start}-${start+31}`}}),
      {...publicEnv, ASSETS:warmAssets});
    assert.equal(res.status, 206);
    assert.equal(res.headers.get('Content-Range'), `bytes ${start}-${start+31}/${firstClip.length}`);
    assert.deepEqual(Buffer.from(await res.arrayBuffer()), firstClip.subarray(start, start+32));
  }
  const stale = new Request(videoURL, {headers:{Range:'bytes=2-', 'If-Range':'"old"'}});
  assert.equal((await restored.handleRequest(stale, videoEnv)).status, 200);
  assert.equal((await restored.handleRequest(stale, env)).status, 401);
  const removed = new Request(videoURL.replace('01.mp4','02.mp4'));
  assert.equal((await restored.handleRequest(removed, videoEnv)).status, 404);
  const partial = await restored.handleRequest(new Request(videoURL, {headers:{Range:'bytes=2-3'}}),
    {...publicEnv, ASSETS:{fetch:async () => new Response('23', {status:206,
      headers:{'Content-Type':'video/mp4','Content-Range':'bytes 2-3/10'}})}});
  assert.equal(partial.status, 206);
  assert.equal(await partial.text(), '23');

  // A Pages HTML fallback is valid for the navigation shell, but never for a
  // missing Grade 12 asset. Locked mode still authorizes requests before lookup.
  const missingAsset = httpsBase + '/site/g12-preview/infinity-content.js';
  const pagesFallback = { fetch: async () => new Response('<html>Site shell</html>', {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  }) };
  for (const mode of ['PUBLIC', 'LOCKED']) {
    const res = await worker.handleRequest(
      new Request(missingAsset, { headers: { Cookie: cookiePair } }),
      { ...env, G12_ACCESS_MODE: mode, ASSETS: pagesFallback },
      { nowSeconds: now + 10 },
    );
    assert.equal(res.status, 404);
    assert.equal(res.headers.get('X-G12-Access-Mode'), mode);
    assert.equal((await res.json()).error, 'not_found');
  }

  console.log('PASS server-side auth security: fail-closed, leading-zero, HMAC cookies, 8h expiry, tampering, CSRF, rate-limit, logout, route protection & PUBLIC switch');
}

async function runBrowserChecks(worker) {
  const {verifyReview,database}=await import('./test_review.mjs');
  const reviewDB=database(await fs.readFile(new URL('review.sql',import.meta.url),'utf8'));
  let mode = 'LOCKED';
  worker.resetRateLimitsForTest();
  const host = await startWorkerServer(releaseRoot, worker, () => ({
    G12_ACCESS_MODE: mode,
    G12_REVIEW_DB: reviewDB,
    GRADE12_REVIEW_PASSWORD: TEST_CODE,
    G12_ACCESS_CODE: TEST_CODE,
    G12_SESSION_SECRET: TEST_SECRET,
    G12_RATE_LIMIT_MAX: '5',
  }));
  if (shotDir) await fs.mkdir(shotDir, { recursive: true });
  const opts = launchOptions();
  const browser = await chromium.launch(opts.executablePath ? opts : { ...opts, channel: 'chromium' });
  try {
    await verifyReview({worker,root:releaseRoot,serve:startWorkerServer,browser,shots:shotDir,secret:TEST_SECRET,study:checkFinalStudyRoutes});
    // A. Homepage Grade 12 Development Status card (EN & TA) + Password Gate + Auth Flow + Mobile viewports.
    const viewports = [
      [320, 740],
      [360, 800],
      [390, 844],
      [412, 915],
      [768, 1024],
      [844, 390],
      [1280, 900],
    ];
    for (const lang of ['en', 'ta']) {
      const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        reducedMotion: 'reduce',
      });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));

      // Seed a legacy Grade 12 cache and an unrelated Grade 9/10 cache to prove cache hygiene.
      await page.goto(host.origin + '/site/' + (lang === 'ta' ? '?lang=ta' : ''));
      await page.locator('body:not(.ver-starting)').waitFor();
      await page.evaluate(async () => {
        const g12Old = await caches.open('samacheer-g12-preview-legacy-blue');
        await g12Old.put('./stale', new Response('old-blue-ui'));
        const g9Keep = await caches.open('triggle-lightspeed-sentinel-keep');
        await g9Keep.put('./keep', new Response('g9-g10-safe'));
      });

      // Verify Grade 10 card + Grade 12 card.
      assert.equal(await page.locator('.discover-grade-grid [data-grade]').count(), 1);
      const g12Card = page.locator('.g12-preview-entry');
      await g12Card.waitFor({ state: 'visible' });
      const cardText = await g12Card.innerText();
      if (process.env.G12_ACCESS_MODE === 'PUBLIC') {
        assert.equal(await g12Card.locator('.home-grade-label').innerText(), lang === 'ta' ? 'வகுப்பு 12' : 'Class 12');
        assert.match(await g12Card.locator('.home-chapter-count').innerText(), /^12 /);
        assert.equal(await g12Card.locator('.g12-lock-badge').count(), 0);
      } else if (lang === 'en') {
        assert(cardText.includes('Class 12') && cardText.includes('Development in progress') && cardText.includes('Coming soon'), cardText);
      } else {
        assert(cardText.includes('12 ஆம் வகுப்பு') && cardText.includes('உருவாக்கப் பணிகள் நடைபெற்று வருகின்றன') && cardText.includes('விரைவில் அறிமுகமாகும்'), cardText);
      }
      if (process.env.G12_ACCESS_MODE !== 'PUBLIC') {
        const lockBox = await g12Card.locator('.g12-lock-badge svg').boundingBox();
        assert(lockBox && lockBox.width >= 12 && lockBox.width <= 22, 'Lock icon must be small and elegant');
      }
      if (shotDir) await page.screenshot({ path: path.join(shotDir, `home-${lang}-390.png`), fullPage: true });

      // Click Grade 12 card -> lands on password gate in the same language.
      await g12Card.click();
      await page.locator('#unlockForm').waitFor({ state: 'visible' });
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      const gateText = await page.locator('#gateMain').innerText();
      if (lang === 'en') {
        assert(gateText.includes('Class 12') && gateText.includes('Development in progress') && gateText.includes('Authorized preview access'), gateText);
        assert.equal(await page.locator('#submitBtn').innerText(), 'Unlock preview');
        assert((await page.locator('#returnLink').innerText()).includes('Return to homepage'));
      } else {
        assert(gateText.includes('12 ஆம் வகுப்பு') && gateText.includes('உருவாக்கப் பணிகள் நடைபெற்று வருகின்றன') && gateText.includes('அங்கீகரிக்கப்பட்ட முன்னோட்ட அணுகல்'), gateText);
        assert.equal(await page.locator('#submitBtn').innerText(), 'முன்னோட்டத்தைத் திறக்கவும்');
        assert((await page.locator('#returnLink').innerText()).includes('முகப்பிற்குத் திரும்பவும்'));
      }
      assert.equal(await page.locator('#accessCode').getAttribute('type'), 'password');
      assert.equal(await page.locator('#accessCode').getAttribute('inputmode'), 'numeric');

      // Verify legacy G12 cache was purged while Grade 9/10 cache remained untouched.
      await page.waitForFunction(async () => {
        const keys = await caches.keys();
        return !keys.some(k => k.startsWith('samacheer-g12-preview-')) && keys.includes('triggle-lightspeed-sentinel-keep');
      });

      // Verify password visibility toggle & touch target sizes across all viewports.
      for (const [w, h] of viewports) {
        await page.setViewportSize({ width: w, height: h });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
        assert(overflow, `Password gate overflow at ${w}x${h} (${lang})`);
        for (const sel of ['#langEn', '#langTa', '#toggleVis', '#submitBtn', '#returnLink']) {
          const box = await page.locator(sel).boundingBox();
          assert(box && box.height >= 44 && box.width >= 44, `Touch target ${sel} too small at ${w}x${h}: ${JSON.stringify(box)}`);
        }
      }
      await page.setViewportSize({ width: 390, height: 844 });
      if (shotDir) await page.screenshot({ path: path.join(shotDir, `gate-${lang}-390.png`), fullPage: true });

      await page.locator('#toggleVis').click();
      assert.equal(await page.locator('#accessCode').getAttribute('type'), 'text');
      assert.equal(await page.locator('#toggleVis').getAttribute('aria-pressed'), 'true');
      await page.locator('#toggleVis').click();
      assert.equal(await page.locator('#accessCode').getAttribute('type'), 'password');

      // Wrong code displays accessible red error WITHOUT full-page reload.
      let navCount = 0;
      page.on('framenavigated', frame => { if (frame === page.mainFrame()) navCount++; });
      await page.locator('#accessCode').fill('00000');
      await page.locator('#submitBtn').click();
      await page.locator('#errorMsg').waitFor({ state: 'visible' });
      assert.equal(navCount, 0, 'Incorrect code must not reload the page');
      const errText = await page.locator('#errorMsg').innerText();
      assert.equal(errText, lang === 'en' ? 'Incorrect access code. Please try again.' : 'அணுகல் குறியீடு தவறாக உள்ளது. மீண்டும் முயற்சிக்கவும்.');
      if (shotDir) await page.screenshot({ path: path.join(shotDir, `gate-error-${lang}-390.png`), fullPage: true });

      // Direct deep link to Exercise 1.1 before auth keeps hash and opens Exercise 1.1 after unlock!
      await page.goto(host.origin + `/site/g12-preview/?lang=${lang}#ex-1.1`);
      await page.locator('#unlockForm').waitFor({ state: 'visible' });
      await page.locator('#accessCode').fill(TEST_CODE);
      await page.locator('#submitBtn').click();
      const exercise = page.locator('main[data-route="ex-1.1"]');
      const questions = exercise.locator('.exercise-grid a');
      await questions.first().waitFor({ state: 'visible' });
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      assert.equal(await questions.count(), 19, 'All 19 exercise questions are reachable after unlocking');
      assert.deepEqual(await exercise.locator('.breadcrumb a').evaluateAll(links => links.map(link => link.hash)),
        ['#home', '#chapter-1'], 'Breadcrumbs provide the return routes from the exercise');
      assert(await page.locator('#lock-preview').isVisible(), 'Lock preview button must be visible when authenticated');
      assert(await page.locator('#preview-note').isVisible(), 'Authenticated reviewers should see the preview notice');
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
      if (shotDir) await page.screenshot({ path: path.join(shotDir, `unlocked-ex1-1-${lang}-390.png`), fullPage: true });

      // Verify zero protected Grade 12 content was stored in Cache Storage while LOCKED.
      const g12Caches = await page.evaluate(async () => (await caches.keys()).filter(k => k.startsWith('samacheer-g12-preview-')));
      assert.deepEqual(g12Caches, [], 'Protected Grade 12 content must not be cached while locked');

      if (lang === 'en') await checkFinalStudyRoutes(page, host.origin);

      // Clicking Lock preview signs out and returns to password gate; direct reload stays locked.
      await page.locator('#lock-preview').click();
      await page.locator('#unlockForm').waitFor({ state: 'visible' });
      const postLogoutJson = await page.evaluate(() => fetch('./questions.json').then(r => r.status));
      assert.equal(postLogoutJson, 401);

      // Going offline cannot bypass authentication.
      await ctx.setOffline(true);
      await assert.rejects(page.goto(host.origin + '/site/g12-preview/#ex-1.1'));
      await ctx.setOffline(false);

      // Reopen a device that has already visited the locked gate, after release.
      mode = 'PUBLIC';
      await checkPublicEntry(page, host.origin, lang);
      mode = 'LOCKED';
      assert.deepEqual(errors, [], `Page errors in ${lang}: ${errors.join('; ')}`);
      await ctx.close();
      worker.resetRateLimitsForTest();
    }
    console.log('PASS browser auth flow: homepage card, password gate (7 viewports x EN/TA), visibility toggle, no-reload error, hash/lang restoration, Lock preview logout & cache hygiene');
  } finally {
    await browser.close();
    await host.close();
  }
}

try {
  await fs.cp(path.resolve(process.argv[2]),releaseRoot,{recursive:true});
  await seal(releaseRoot,path.join(scratch,'reference'),TEST_SECRET);
  const workerMod = await import(pathToFileURL(path.join(releaseRoot, '_worker.js')).href);
  await runUnitAndSecurityChecks(workerMod);
  await runBrowserChecks(workerMod);
} finally {
  await fs.rm(scratch,{recursive:true,force:true});
}
