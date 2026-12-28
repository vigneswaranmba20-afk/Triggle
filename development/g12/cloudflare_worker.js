/* Samacheer Maths — Grade 12 Secure Development Preview Worker (Cloudflare Pages).
 * Server-side authentication, signed 8-hour HttpOnly sessions, rate limiting,
 * CSRF/origin guards, fail-closed security, cache hygiene, and LOCKED/PUBLIC switch.
 * Never hardcode access codes or signing keys in source. */

const COOKIE_NAME = 'samacheer_g12_session';
const COOKIE_PATH = '/site/g12-preview';
const SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 hours
const DEFAULT_RATE_LIMIT_MAX = 5;
const DEFAULT_RATE_LIMIT_WINDOW_SECONDS = 15 * 60; // 15 minutes
const MAX_BODY_BYTES = 2048;
const MAX_CODE_LENGTH = 32;
const MAX_MEMORY_ENTRIES = 5000;
const CLOCK_SKEW_SECONDS = 60;

const encoder = new TextEncoder();
const memoryRateLimits = new Map();

const LEGACY_G12_PATTERNS = [
  /^\/site\/data\/class-12\.js$/i,
  /^\/site\/data\/textbook-exercises\/g12-/i,
  /^\/site\/data\/textbook-fidelity\/g12-/i,
  /^\/site\/assets\/matrix-/i,
  /^\/site\/videos\/triggle-class12-/i,
  /^\/site\/videos\/posters\/triggle-class12-/i,
];

const LOCKED_SERVICE_WORKER = `'use strict';
const PREFIX='samacheer-g12-preview-';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  try{
    for(const key of await caches.keys()){
      if(key.startsWith(PREFIX))await caches.delete(key);
    }
  }catch{}
  await self.clients.claim();
  try{
    const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const client of clients)client.postMessage({type:'g12-cache-cleared'});
  }catch{}
})()));
self.addEventListener('fetch',()=>{});
`;

export function isPublicMode(env) {
  return String(env?.G12_ACCESS_MODE ?? '').trim().toUpperCase() === 'PUBLIC';
}

export function hasValidAuthConfig(env) {
  return typeof env?.G12_ACCESS_CODE === 'string' &&
    env.G12_ACCESS_CODE.length > 0 &&
    typeof env?.G12_SESSION_SECRET === 'string' &&
    env.G12_SESSION_SECRET.length >= 32;
}

function privateHeaders(extra = {}) {
  return new Headers({
    'Cache-Control': 'private, no-store, no-cache, must-revalidate, max-age=0',
    'Pragma': 'no-cache',
    'Vary': 'Cookie',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'DENY',
    ...extra,
  });
}

function jsonResponse(body, status = 200, extraHeaders = {}) {
  const headers = privateHeaders({
    'Content-Type': 'application/json; charset=utf-8',
    ...extraHeaders,
  });
  return new Response(JSON.stringify(body), { status, headers });
}

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str) {
  if (typeof str !== 'string' || !/^[A-Za-z0-9_-]+$/.test(str)) return null;
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (str.length % 4)) % 4);
  try {
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    if (toBase64Url(out) !== str) return null;
    return out;
  } catch {
    return null;
  }
}

function timingSafeEqual(a, b) {
  if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array) || a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function hmacSha256(secret, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return new Uint8Array(sig);
}

async function sha256(message) {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(message));
  return new Uint8Array(digest);
}

async function codeBindingFor(accessCode) {
  return toBase64Url(await sha256('samacheer-g12-code-binding:v1:' + accessCode)).slice(0, 16);
}

export async function verifyAccessCode(provided, env) {
  if (typeof provided !== 'string' || provided.length === 0 || provided.length > MAX_CODE_LENGTH) {
    return false;
  }
  if (/[\r\n\0]/.test(provided)) return false;
  const expected = env.G12_ACCESS_CODE;
  const key = env.G12_SESSION_SECRET;
  const [left, right] = await Promise.all([
    hmacSha256(key, 'samacheer-g12-code-verify:v1:' + provided),
    hmacSha256(key, 'samacheer-g12-code-verify:v1:' + expected),
  ]);
  return timingSafeEqual(left, right);
}

export async function createSessionToken(env, nowSeconds = Math.floor(Date.now() / 1000)) {
  const iat = Math.floor(nowSeconds);
  const exp = iat + SESSION_TTL_SECONDS;
  const nonceBytes = new Uint8Array(16);
  crypto.getRandomValues(nonceBytes);
  const nonce = toBase64Url(nonceBytes);
  const binding = await codeBindingFor(env.G12_ACCESS_CODE);
  const payload = `samacheer-g12-session:v1|${iat}|${exp}|${nonce}|${binding}`;
  const sig = toBase64Url(await hmacSha256(env.G12_SESSION_SECRET, payload));
  return { token: `v1.${iat}.${exp}.${nonce}.${sig}`, iat, exp };
}

export async function verifySessionToken(token, env, nowSeconds = Math.floor(Date.now() / 1000)) {
  if (typeof token !== 'string' || token.length < 40 || token.length > 512) return false;
  const parts = token.split('.');
  if (parts.length !== 5 || parts[0] !== 'v1') return false;
  const [, iatStr, expStr, nonce, sigStr] = parts;
  if (!/^\d{9,12}$/.test(iatStr) || !/^\d{9,12}$/.test(expStr)) return false;
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(nonce)) return false;
  const iat = Number(iatStr);
  const exp = Number(expStr);
  if (!Number.isSafeInteger(iat) || !Number.isSafeInteger(exp)) return false;
  if (exp <= iat || exp - iat > SESSION_TTL_SECONDS) return false;
  if (iat > nowSeconds + CLOCK_SKEW_SECONDS) return false;
  if (nowSeconds >= exp) return false;
  const providedSig = fromBase64Url(sigStr);
  if (!providedSig || providedSig.length !== 32) return false;
  const binding = await codeBindingFor(env.G12_ACCESS_CODE);
  const payload = `samacheer-g12-session:v1|${iat}|${exp}|${nonce}|${binding}`;
  const expectedSig = await hmacSha256(env.G12_SESSION_SECRET, payload);
  return timingSafeEqual(providedSig, expectedSig);
}

function readCookie(request, name) {
  const header = request.headers.get('Cookie');
  if (!header) return null;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) return part.slice(idx + 1).trim();
  }
  return null;
}

function isLocalHttpDev(url) {
  return url.protocol === 'http:' && (url.hostname === '127.0.0.1' || url.hostname === 'localhost');
}

function buildSessionCookie(value, maxAge, url) {
  const parts = [
    `${COOKIE_NAME}=${value}`,
    `Path=${COOKIE_PATH}`,
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ];
  if (maxAge <= 0) parts.push('Expires=Thu, 01 Jan 1970 00:00:00 GMT');
  if (!isLocalHttpDev(url)) parts.push('Secure');
  return parts.join('; ');
}

function checkSameOrigin(request, url) {
  const secFetchSite = request.headers.get('Sec-Fetch-Site');
  if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'none') {
    return false;
  }
  const origin = request.headers.get('Origin');
  if (origin) {
    return origin === url.origin;
  }
  const referer = request.headers.get('Referer');
  if (referer) {
    try {
      return new URL(referer).origin === url.origin;
    } catch {
      return false;
    }
  }
  // Allow explicit non-browser same-origin API callers (e.g. curl/CI checks) that set our custom header
  // when Origin/Referer/Sec-Fetch-Site are absent; browsers always include Origin on POST.
  return request.headers.get('X-Requested-With') === 'samacheer-g12-gate';
}

function getClientIp(request) {
  const cfIp = request.headers.get('CF-Connecting-IP');
  if (cfIp && cfIp.trim()) return cfIp.trim();
  const xff = request.headers.get('X-Forwarded-For');
  if (xff && xff.trim()) return xff.split(',')[0].trim();
  return 'local';
}

function getRateLimitSettings(env) {
  const maxRaw = Number(env?.G12_RATE_LIMIT_MAX);
  const winRaw = Number(env?.G12_RATE_LIMIT_WINDOW_SECONDS);
  const maxFailures = Number.isInteger(maxRaw) && maxRaw >= 2 && maxRaw <= 50 ? maxRaw : DEFAULT_RATE_LIMIT_MAX;
  const windowSeconds = Number.isInteger(winRaw) && winRaw >= 10 && winRaw <= 86400 ? winRaw : DEFAULT_RATE_LIMIT_WINDOW_SECONDS;
  return { maxFailures, windowSeconds };
}

async function rateLimitKey(request, env) {
  const ip = getClientIp(request);
  const hash = toBase64Url(await hmacSha256(env.G12_SESSION_SECRET, 'samacheer-g12-rl:v1:' + ip));
  return hash.slice(0, 32);
}

function pruneMemoryRateLimits(nowSeconds, windowSeconds) {
  if (memoryRateLimits.size <= MAX_MEMORY_ENTRIES) return;
  for (const [k, v] of memoryRateLimits) {
    if (nowSeconds - v.windowStart >= windowSeconds) memoryRateLimits.delete(k);
  }
  while (memoryRateLimits.size > MAX_MEMORY_ENTRIES) {
    const oldest = memoryRateLimits.keys().next().value;
    memoryRateLimits.delete(oldest);
  }
}

async function readRateLimit(key, nowSeconds, windowSeconds) {
  let state = memoryRateLimits.get(key) || null;
  if (state && nowSeconds - state.windowStart >= windowSeconds) {
    memoryRateLimits.delete(key);
    state = null;
  }
  try {
    if (typeof caches !== 'undefined' && caches.default) {
      const cacheReq = new Request(`https://g12-ratelimit.internal/v1/${key}`);
      const hit = await caches.default.match(cacheReq);
      if (hit) {
        const cached = await hit.json();
        if (cached && typeof cached.count === 'number' && nowSeconds - cached.windowStart < windowSeconds) {
          if (!state || cached.count > state.count) state = cached;
        }
      }
    }
  } catch {
    // Cache API unavailable in non-Cloudflare test harnesses; memory store remains active.
  }
  return state || { count: 0, windowStart: nowSeconds };
}

async function writeRateLimit(key, state, windowSeconds) {
  pruneMemoryRateLimits(state.windowStart, windowSeconds);
  memoryRateLimits.set(key, state);
  try {
    if (typeof caches !== 'undefined' && caches.default) {
      const cacheReq = new Request(`https://g12-ratelimit.internal/v1/${key}`);
      const cacheRes = new Response(JSON.stringify(state), {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': `public, max-age=${windowSeconds}`,
        },
      });
      await caches.default.put(cacheReq, cacheRes);
    }
  } catch {
    // Ignore cache storage errors; isolate memory remains enforced.
  }
}

async function clearRateLimit(key) {
  memoryRateLimits.delete(key);
  try {
    if (typeof caches !== 'undefined' && caches.default) {
      await caches.default.delete(new Request(`https://g12-ratelimit.internal/v1/${key}`));
    }
  } catch {}
}

export function resetRateLimitsForTest() {
  memoryRateLimits.clear();
}

async function readCodeFromBody(request) {
  const contentType = (request.headers.get('Content-Type') || '').toLowerCase();
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_BODY_BYTES) return { error: 'payload_too_large' };
  const text = new TextDecoder('utf-8', { fatal: false }).decode(buf);
  if (contentType.includes('application/json')) {
    try {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { error: 'invalid_format' };
      return { code: parsed.code };
    } catch {
      return { error: 'invalid_format' };
    }
  }
  if (contentType.includes('application/x-www-form-urlencoded')) {
    const params = new URLSearchParams(text);
    return { code: params.has('code') ? params.get('code') : null };
  }
  return { error: 'unsupported_media_type' };
}

function isHtmlEntryRequest(request, pathname) {
  if (
    pathname === '/site/g12-preview/' ||
    pathname === '/site/g12-preview/index.html'
  ) return true;
  if (request.headers.get('Sec-Fetch-Mode') === 'navigate') {
    const lastSegment = pathname.split('/').pop() || '';
    if (!lastSegment.includes('.') || lastSegment.endsWith('.html')) return true;
  }
  return false;
}

function initialLangFromRequest(request, url) {
  const queryLang = url.searchParams.get('lang');
  if (queryLang === 'ta') return 'ta';
  if (queryLang === 'en') return 'en';
  return 'en';
}

export function renderGateHtml({ lang = 'en', unavailable = false } = {}) {
  const isTa = lang === 'ta';
  const htmlLang = isTa ? 'ta' : 'en';
  const title = isTa
    ? '12 ஆம் வகுப்பு · உருவாக்கப் பணிகள் நடைபெற்று வருகின்றன · சமச்சீர் கணிதம்'
    : 'Class 12 · Development in progress · Samacheer Maths';
  return `<!doctype html>
<html lang="${htmlLang}" data-g12-gate="locked">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#FFFFFF">
<meta name="robots" content="noindex,nofollow">
<link rel="icon" href="/site/icons/favicon.ico">
<title>${title}</title>
<style>
@font-face{font-family:"Triggle Noto Sans Tamil";src:url("/site/assets/vendor/noto-sans-tamil/tamil.woff2") format("woff2");font-display:swap}
:root{
  color-scheme:light;
  --text-primary:#181B20;
  --text-explanation:#404650;
  --text-secondary:#525B62;
  --text-navigation:#6E2933;
  --text-incorrect:#B42318;
  --surface-incorrect:#FEF3F2;
  --brand-gold:#B79253;
  --brand-gold-soft:#E0BE84;
  --surface-page:#F7F6F2;
  --surface-content:#FFFFFF;
  --bond-border:#D7D4CC;
  --bond-hairline:#EAE6DC;
  --bond-tint:#F3F0E9;
  --font-sans:system-ui,-apple-system,"Segoe UI",Roboto,"Triggle Noto Sans Tamil",sans-serif;
  --font-serif:Georgia,"Times New Roman",serif;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;min-height:100%;background:var(--surface-page);color:var(--text-primary);font-family:var(--font-sans);-webkit-font-smoothing:antialiased}
body{display:flex;flex-direction:column;min-height:100svh;line-height:1.55}
body:lang(ta){line-height:1.7}
::selection{background:#E9D8BD;color:var(--text-primary)}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
.skip{position:absolute;top:-4rem;left:.75rem;z-index:20;padding:.55rem .85rem;background:var(--surface-content);color:var(--text-primary);border:2px solid var(--text-navigation);border-radius:8px;font-weight:700;text-decoration:none}
.skip:focus{top:.6rem}
.topbar{position:sticky;top:0;z-index:10;background:var(--surface-content);border-bottom:1px solid var(--bond-border)}
.topbar-inner{width:min(calc(100% - 28px),820px);margin-inline:auto;min-height:58px;padding-block:.35rem;display:flex;align-items:center;justify-content:space-between;gap:.5rem}
.brand{display:inline-flex;align-items:center;gap:.5rem;min-width:0;min-height:44px;color:var(--text-primary);text-decoration:none;font-weight:750;font-size:clamp(.9rem,3.6vw,1.08rem);letter-spacing:-.02em}
.brand img{width:34px;height:34px;border-radius:8px;display:block;flex:0 0 34px}
.brand span{overflow-wrap:anywhere}
.lang-switch{display:inline-flex;align-items:center;gap:2px;background:var(--bond-tint);padding:3px;border-radius:11px;flex:0 0 auto}
.lang-switch button{appearance:none;border:0;background:transparent;color:var(--text-primary);min-width:44px;min-height:44px;padding:0 .65rem;border-radius:8px;font:700 .84rem/1.3 var(--font-sans);cursor:pointer;transition:background-color .16s ease,box-shadow .16s ease}
.lang-switch button[aria-pressed="true"]{background:var(--surface-content);box-shadow:0 1px 5px rgba(24,27,32,.12)}
.lang-switch button:hover:not([aria-pressed="true"]){background:rgba(255,255,255,.55)}
.stage{flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;align-items:center;width:min(calc(100% - 28px),460px);margin-inline:auto;padding:clamp(1.25rem,4.5vh,2.75rem) 0 clamp(1rem,3vh,2rem)}
.gate-card{width:100%;background:var(--surface-content);border:1px solid var(--bond-border);border-radius:18px;padding:clamp(1.35rem,4.5vw,2rem);box-shadow:0 8px 26px rgba(24,27,32,.045);transition:border-color .18s ease}
.gate-head{display:flex;align-items:flex-start;justify-content:space-between;gap:.9rem}
.gate-head-copy{min-width:0;flex:1}
.status-row{display:inline-flex;align-items:center;gap:.45rem;margin:0 0 .45rem;padding:.2rem .62rem;border-radius:999px;background:var(--bond-tint);border:1px solid #E3D8C3;color:var(--text-primary);font-size:.76rem;font-weight:650;line-height:1.35}
.status-dot{width:6px;height:6px;border-radius:50%;background:var(--brand-gold);flex:none}
.lock-emblem{width:42px;height:42px;border-radius:11px;background:var(--text-primary);color:var(--brand-gold-soft);display:grid;place-items:center;flex:0 0 42px;border:1px solid var(--text-primary)}
.lock-emblem svg{width:19px;height:19px;display:block}
h1{margin:0;color:var(--text-primary);font-family:var(--font-serif);font-weight:400;font-size:clamp(1.75rem,6.4vw,2.2rem);line-height:1.14;letter-spacing:-.035em}
body:lang(ta) h1{font-family:var(--font-sans);font-weight:750;font-size:clamp(1.42rem,5.4vw,1.8rem);line-height:1.38;letter-spacing:0}
.lead{margin:.7rem 0 0;color:var(--text-explanation);font-size:.94rem;line-height:1.58}
body:lang(ta) .lead{font-size:.9rem;line-height:1.72}
.divider{height:1px;background:var(--bond-hairline);border:0;margin:1.2rem 0 1.1rem}
.section-label{margin:0 0 .65rem;color:var(--text-secondary);font-size:.82rem;font-weight:700;letter-spacing:.01em}
body:lang(ta) .section-label{letter-spacing:0;font-size:.82rem}
.field-wrap{position:relative;display:flex;align-items:center}
.code-input{width:100%;height:50px;padding:0 48px 0 .88rem;border:1.5px solid var(--bond-border);border-radius:11px;background:var(--surface-content);color:var(--text-primary);font:600 1.05rem/1.4 var(--font-sans);letter-spacing:.12em;transition:border-color .16s ease,box-shadow .16s ease}
.code-input::placeholder{color:var(--text-secondary);font-weight:450;font-size:.94rem;letter-spacing:0;opacity:.9}
body:lang(ta) .code-input{padding:0 46px 0 .78rem}
body:lang(ta) .code-input::placeholder{font-size:clamp(.7rem,3.1vw,.83rem)}
body:lang(ta) .status-row{border-radius:10px;font-size:.73rem;padding:.24rem .58rem}
.code-input:focus{outline:none;border-color:var(--text-primary);box-shadow:0 0 0 3px rgba(183,146,83,.3)}
.code-input[aria-invalid="true"]{border-color:var(--text-incorrect);background:var(--surface-incorrect)}
.code-input[aria-invalid="true"]:focus{box-shadow:0 0 0 3px rgba(180,35,24,.18)}
.toggle-vis{position:absolute;right:3px;top:50%;transform:translateY(-50%);width:44px;height:44px;display:grid;place-items:center;border:0;border-radius:8px;background:transparent;color:var(--text-secondary);cursor:pointer;transition:background-color .15s ease,color .15s ease}
.toggle-vis:hover{background:var(--bond-tint);color:var(--text-primary)}
.toggle-vis svg{width:20px;height:20px;display:block}
.error-msg{margin:.65rem 0 0;padding:.58rem .78rem;border-radius:9px;border:1px solid #F3C4BF;border-left:3px solid var(--text-incorrect);background:var(--surface-incorrect);color:var(--text-incorrect);font-size:.86rem;font-weight:600;line-height:1.48}
.error-msg[hidden]{display:none}
.submit-btn{margin-top:.85rem;width:100%;min-height:48px;padding:.72rem 1.1rem;border:1px solid var(--text-primary);border-radius:11px;background:var(--text-primary);color:#FFFFFF;font:680 .96rem/1.35 var(--font-sans);cursor:pointer;transition:background-color .16s ease,transform .14s ease,opacity .16s ease}
.submit-btn:hover:not(:disabled){background:#2B3038}
.submit-btn:active:not(:disabled){transform:translateY(1px)}
.submit-btn:disabled{opacity:.65;cursor:not-allowed}
.return-row{margin-top:.95rem;text-align:center}
.return-link{display:inline-flex;align-items:center;justify-content:center;gap:.35rem;min-height:44px;padding:.45rem .8rem;border-radius:9px;color:var(--text-navigation);font-size:.88rem;font-weight:680;text-decoration:none;transition:background-color .15s ease}
.return-link:hover{background:var(--bond-tint);text-decoration:underline}
.gate-footer{width:min(calc(100% - 28px),460px);margin-inline:auto;padding:.4rem 0 1.25rem;text-align:center;color:var(--text-secondary);font-size:.8rem}
:is(.brand,.lang-switch button,.toggle-vis,.submit-btn,.return-link):focus-visible{outline:3px solid var(--text-navigation);outline-offset:2px}
@media(max-width:360px){
  .topbar-inner{width:calc(100% - 20px)}
  .stage,.gate-footer{width:calc(100% - 20px)}
  .gate-card{padding:1.15rem}
  .brand img{width:30px;height:30px;flex-basis:30px}
  .lang-switch button{padding:0 .48rem;font-size:.8rem}
}
@media(max-height:520px){
  .stage{justify-content:flex-start;padding-block:.85rem}
  .gate-card{padding:1rem 1.2rem}
  .divider{margin:.85rem 0}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}
</style>
</head>
<body>
<a class="skip" href="#gateMain" id="skipLink">Skip to preview access</a>
<header class="topbar">
  <div class="topbar-inner">
    <a class="brand" id="brandHome" href="/site/">
      <img src="/site/icons/icon-192-v2.png" alt="" width="34" height="34">
      <span>Samacheer Maths</span>
    </a>
    <div class="lang-switch" role="group" aria-label="Language" id="langGroup">
      <button type="button" id="langEn" aria-pressed="${isTa ? 'false' : 'true'}">EN</button>
      <button type="button" id="langTa" lang="ta" aria-pressed="${isTa ? 'true' : 'false'}">தமிழ்</button>
    </div>
  </div>
</header>
<main class="stage" id="gateMain" tabindex="-1">
  <section class="gate-card" aria-labelledby="gateTitle">
    <div class="gate-head">
      <div class="gate-head-copy">
        <p class="status-row" id="statusRow"><span class="status-dot" aria-hidden="true"></span><span id="statusText"></span></p>
        <h1 id="gateTitle"></h1>
      </div>
      <span class="lock-emblem" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <rect x="4" y="11" width="16" height="10" rx="2.5"/>
          <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
        </svg>
      </span>
    </div>
    <p class="lead" id="gateLead"></p>
    <hr class="divider">
    <p class="section-label" id="accessLabel"></p>
    <form id="unlockForm" method="post" action="/site/g12-preview/__auth/unlock" novalidate>
      <label class="sr-only" for="accessCode" id="inputLabel"></label>
      <div class="field-wrap">
        <input id="accessCode" name="code" class="code-input" type="password" inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code" enterkeyhint="go" spellcheck="false" autocapitalize="off" maxlength="32" required ${unavailable ? 'disabled' : ''}>
        <button type="button" class="toggle-vis" id="toggleVis" aria-pressed="false" aria-controls="accessCode" ${unavailable ? 'disabled' : ''}>
          <svg id="eyeIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
      </div>
      <p class="error-msg" id="errorMsg" role="alert" aria-live="assertive" ${unavailable ? '' : 'hidden'}></p>
      <button type="submit" class="submit-btn" id="submitBtn" ${unavailable ? 'disabled' : ''}></button>
    </form>
  </section>
  <div class="return-row">
    <a class="return-link" id="returnLink" href="/site/"></a>
  </div>
</main>
<footer class="gate-footer"><small>© 2026 VER labs</small></footer>
<script>
(() => {
  'use strict';
  const UNAVAILABLE = ${unavailable ? 'true' : 'false'};
  const COPY = {
    en: {
      title: 'Class 12 · Development in progress · Samacheer Maths',
      skip: 'Skip to preview access',
      langGroup: 'Language',
      classTitle: 'Class 12',
      status: 'Development in progress',
      lead: "We're building a better mathematics learning experience. Grade 12 will be available soon.",
      section: 'Authorized preview access',
      placeholder: 'Enter access code',
      submit: 'Unlock preview',
      submitting: 'Verifying…',
      returnHome: 'Return to homepage',
      showCode: 'Show access code',
      hideCode: 'Hide access code',
      errInvalid: 'Incorrect access code. Please try again.',
      errRate: 'Too many incorrect attempts. Please wait a few minutes and try again.',
      errUnavailable: 'Authorized preview access is temporarily unavailable. Please try again later.',
      errNetwork: 'Could not verify the access code. Check your connection and try again.'
    },
    ta: {
      title: '12 ஆம் வகுப்பு · உருவாக்கப் பணிகள் நடைபெற்று வருகின்றன · சமச்சீர் கணிதம்',
      skip: 'முன்னோட்ட அணுகலுக்குச் செல்க',
      langGroup: 'மொழி',
      classTitle: '12 ஆம் வகுப்பு',
      status: 'உருவாக்கப் பணிகள் நடைபெற்று வருகின்றன',
      lead: '12 ஆம் வகுப்பிற்கான கணிதக் கற்றல் உள்ளடக்கங்கள் உருவாக்கப்பட்டு வருகின்றன. விரைவில் அறிமுகமாகும்.',
      section: 'அங்கீகரிக்கப்பட்ட முன்னோட்ட அணுகல்',
      placeholder: 'அணுகல் குறியீட்டை உள்ளிடவும்',
      submit: 'முன்னோட்டத்தைத் திறக்கவும்',
      submitting: 'சரிபார்க்கப்படுகிறது…',
      returnHome: 'முகப்பிற்குத் திரும்பவும்',
      showCode: 'அணுகல் குறியீட்டைக் காட்டு',
      hideCode: 'அணுகல் குறியீட்டை மறை',
      errInvalid: 'அணுகல் குறியீடு தவறாக உள்ளது. மீண்டும் முயற்சிக்கவும்.',
      errRate: 'பல தவறான முயற்சிகள். சில நிமிடங்கள் காத்திருந்து மீண்டும் முயற்சிக்கவும்.',
      errUnavailable: 'முன்னோட்ட அணுகல் தற்காலிகமாகக் கிடைக்கவில்லை. பின்னர் மீண்டும் முயற்சிக்கவும்.',
      errNetwork: 'அணுகல் குறியீட்டைச் சரிபார்க்க இயலவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.'
    }
  };
  const EYE_OPEN = '<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>';
  const EYE_OFF = '<path d="M3 3l18 18"/><path d="M10.6 10.6a3 3 0 0 0 4.2 4.2"/><path d="M9.9 5.1A10.9 10.9 0 0 1 12 5.5c6.2 0 10 6.5 10 6.5a18.2 18.2 0 0 1-3.4 4.2"/><path d="M6.6 6.6A18.3 18.3 0 0 0 2 12s3.8 6.5 10 6.5a10.7 10.7 0 0 0 3.1-.4"/>';

  const readStore = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const writeStore = (key, val) => { try { localStorage.setItem(key, val); } catch {} };

  const params = new URLSearchParams(location.search);
  const queryLang = params.get('lang');
  let lang = (queryLang === 'ta' || queryLang === 'en')
    ? queryLang
    : (readStore('g12-preview-language') === 'ta' || readStore('triggle-language') === 'ta' ? 'ta' : 'en');
  let activeErrorKey = UNAVAILABLE ? 'errUnavailable' : '';
  let submitting = false;

  const $ = id => document.getElementById(id);
  const input = $('accessCode');
  const errorEl = $('errorMsg');
  const submitBtn = $('submitBtn');
  const toggleBtn = $('toggleVis');
  const eyeIcon = $('eyeIcon');
  const langEn = $('langEn');
  const langTa = $('langTa');

  function updateVisibilityControl() {
    const visible = input.type === 'text';
    const c = COPY[lang];
    toggleBtn.setAttribute('aria-pressed', String(visible));
    toggleBtn.setAttribute('aria-label', visible ? c.hideCode : c.showCode);
    eyeIcon.innerHTML = visible ? EYE_OFF : EYE_OPEN;
  }

  function applyLang() {
    const c = COPY[lang];
    document.documentElement.lang = lang;
    document.body.lang = lang;
    document.title = c.title;
    $('skipLink').textContent = c.skip;
    $('langGroup').setAttribute('aria-label', c.langGroup);
    langEn.setAttribute('aria-pressed', String(lang === 'en'));
    langTa.setAttribute('aria-pressed', String(lang === 'ta'));
    $('statusText').textContent = c.status;
    $('gateTitle').textContent = c.classTitle;
    $('gateLead').textContent = c.lead;
    $('accessLabel').textContent = c.section;
    $('inputLabel').textContent = c.placeholder;
    input.placeholder = c.placeholder;
    submitBtn.textContent = submitting ? c.submitting : c.submit;
    const homeHref = lang === 'ta' ? '/site/?lang=ta' : '/site/';
    $('brandHome').href = homeHref;
    $('returnLink').href = homeHref;
    $('returnLink').textContent = '← ' + c.returnHome;
    if (activeErrorKey) {
      errorEl.textContent = c[activeErrorKey] || c.errInvalid;
      errorEl.hidden = false;
    } else {
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
    updateVisibilityControl();
  }

  function setLang(next) {
    lang = next === 'ta' ? 'ta' : 'en';
    writeStore('g12-preview-language', lang);
    writeStore('triggle-language', lang);
    try {
      const nextUrl = new URL(location.href);
      nextUrl.searchParams.set('lang', lang);
      history.replaceState(null, '', nextUrl.pathname + nextUrl.search + nextUrl.hash);
    } catch {}
    applyLang();
  }

  function showError(key) {
    activeErrorKey = key;
    input.setAttribute('aria-invalid', 'true');
    applyLang();
  }

  function clearError() {
    if (!activeErrorKey || UNAVAILABLE) return;
    activeErrorKey = '';
    input.removeAttribute('aria-invalid');
    applyLang();
  }

  langEn.addEventListener('click', () => setLang('en'));
  langTa.addEventListener('click', () => setLang('ta'));
  toggleBtn.addEventListener('click', () => {
    input.type = input.type === 'password' ? 'text' : 'password';
    updateVisibilityControl();
    input.focus({ preventScroll: true });
  });
  input.addEventListener('input', clearError);

  $('unlockForm').addEventListener('submit', async event => {
    event.preventDefault();
    if (submitting || UNAVAILABLE) return;
    const code = input.value;
    if (!code || !code.trim()) {
      showError('errInvalid');
      input.focus();
      return;
    }
    submitting = true;
    submitBtn.disabled = true;
    clearError();
    applyLang();
    try {
      const res = await fetch('/site/g12-preview/__auth/unlock', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'samacheer-g12-gate'
        },
        body: JSON.stringify({ code })
      });
      let payload = null;
      try { payload = await res.json(); } catch {}
      if (res.ok && payload && payload.ok) {
        writeStore('g12-preview-language', lang);
        const target = new URL(location.href);
        target.searchParams.set('lang', lang);
        const dest = '/site/g12-preview/' + target.search + (target.hash || '#home');
        if (location.pathname === '/site/g12-preview/') {
          history.replaceState(null, '', dest);
          location.reload();
        } else {
          location.replace(dest);
        }
        return;
      }
      if (res.status === 429) showError('errRate');
      else if (res.status >= 500) showError('errUnavailable');
      else showError('errInvalid');
      input.value = '';
      input.focus();
    } catch {
      showError('errNetwork');
    } finally {
      submitting = false;
      submitBtn.disabled = UNAVAILABLE;
      applyLang();
    }
  });

  // Proactively purge any legacy Grade 12 caches on returning devices without touching Grade 9/10 caches.
  (async () => {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter(k => k.startsWith('samacheer-g12-preview-')).map(k => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/site/g12-preview/sw.js', { scope: '/site/g12-preview/', updateViaCache: 'none' })
          .then(reg => reg.update()).catch(() => {});
      }
    } catch {}
  })();

  applyLang();
})();
</script>
</body>
</html>`;
}

// Pages sometimes returns the entire MP4 on a repeated Range request.
// Keep native partial responses and stream just the requested bytes on a 200.
const videoSizes = {} /* EUREKA_SIZES */;
const readerAssets = new Set([] /* G12_READER_ASSETS */);
function videoResponse(request, asset, range, sizeHint) {
  if (![200, 206].includes(asset.status) || !/^video\/mp4\b/i.test(asset.headers.get('Content-Type') || '')) return asset;
  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');
  const full = () => new Response(asset.body, {status: asset.status, headers});
  if (asset.status === 206 || request.method !== 'GET' || !range) return full();

  const validator = request.headers.get('If-Range');
  if (validator && (validator.startsWith('W/') ||
      (validator !== headers.get('ETag') && validator !== headers.get('Last-Modified')))) return full();
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  const size = Number(headers.get('Content-Length')) || sizeHint;
  if (!match || !(match[1] || match[2]) || !Number.isSafeInteger(size) || size <= 0 ||
      !asset.body || !/^(identity)?$/i.test(headers.get('Content-Encoding') || '')) return full();
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start > end) {
    asset.body.cancel().catch(() => {});
    headers.set('Content-Range', 'bytes */' + size);
    headers.set('Content-Length', '0');
    return new Response(null, {status: 416, headers});
  }
  const length = end - start + 1;
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
  headers.set('Content-Length', String(length));
  if (length === size) return new Response(asset.body, {status: 206, headers});

  // Use the Workers fixed-length stream directly, so a late seek does not
  // buffer an entire video and the response has a trustworthy Content-Length.
  const output = typeof FixedLengthStream === 'undefined'
    ? new TransformStream() : new FixedLengthStream(length);
  const reader = asset.body.getReader();
  const writer = output.writable.getWriter();
  async function copyRange() {
    let offset = 0;
    try {
      while (offset <= end) {
        const {done, value} = await reader.read();
        if (done) throw new Error('Short video response');
        const from = Math.max(0, start - offset);
        const to = Math.min(value.length, end + 1 - offset);
        if (to > from) await writer.write(value.subarray(from, to));
        offset += value.length;
      }
      await writer.close();
    } catch (error) {
      await writer.abort(error).catch(() => {});
    } finally {
      await reader.cancel().catch(() => {});
    }
  }
  copyRange();
  const stream = output.readable;
  return new Response(stream, {status: 206, headers});
}

function withProtectedAssetHeaders(assetResponse, url, publicMode) {
  const headers = new Headers(assetResponse.headers);
  const isPagesDev = url.hostname.endsWith('.pages.dev');
  const filename = url.pathname.split('/').at(-1).toLowerCase();
  const accessMode = publicMode ? 'PUBLIC' : 'LOCKED';
  if (assetResponse.ok && filename.includes('.') && !filename.endsWith('.html') &&
      /^text\/html\b/i.test(headers.get('Content-Type') || '')) {
    // The Pages asset store can respond to a missing file with the site shell.
    return jsonResponse({ ok: false, error: 'not_found' }, 404, { 'X-G12-Access-Mode': accessMode });
  }
  const isPdf = filename.endsWith('.pdf');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-Frame-Options', isPdf ? 'SAMEORIGIN' : 'DENY');
  headers.set('X-G12-Access-Mode', accessMode);
  if (!publicMode) {
    headers.set('Cache-Control', 'private, no-store, no-cache, must-revalidate, max-age=0');
    headers.set('Pragma', 'no-cache');
    headers.set('Vary', 'Cookie');
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    headers.set(
      'Content-Security-Policy',
      `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors ${isPdf ? "'self'" : "'none'"}; base-uri 'self'; form-action 'self'`
    );
  } else if (isPagesDev) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return new Response(assetResponse.body, {
    status: assetResponse.status,
    statusText: assetResponse.statusText,
    headers,
  });
}

async function handleAuthEndpoint(request, env, url, publicMode, nowSeconds) {
  const { pathname } = url;

  if (pathname === '/site/g12-preview/__auth/status') {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'GET, HEAD' });
    }
    if (publicMode) {
      return jsonResponse({ mode: 'PUBLIC', authenticated: true }, 200);
    }
    if (!hasValidAuthConfig(env)) {
      return jsonResponse({ mode: 'LOCKED', authenticated: false, configured: false }, 503);
    }
    const token = readCookie(request, COOKIE_NAME);
    const authenticated = await verifySessionToken(token, env, nowSeconds);
    return jsonResponse({ mode: 'LOCKED', authenticated }, 200);
  }

  if (pathname === '/site/g12-preview/__auth/logout') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'POST' });
    }
    if (!checkSameOrigin(request, url)) {
      return jsonResponse({ ok: false, error: 'forbidden_origin' }, 403);
    }
    return jsonResponse({ ok: true }, 200, {
      'Set-Cookie': buildSessionCookie('', 0, url),
    });
  }

  if (pathname === '/site/g12-preview/__auth/unlock') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'POST' });
    }
    if (!checkSameOrigin(request, url)) {
      return jsonResponse({ ok: false, error: 'forbidden_origin' }, 403);
    }
    if (publicMode) {
      return jsonResponse({ ok: true, mode: 'PUBLIC' }, 200);
    }
    if (!hasValidAuthConfig(env)) {
      return jsonResponse({ ok: false, error: 'unavailable' }, 503);
    }
    const { maxFailures, windowSeconds } = getRateLimitSettings(env);
    const rlKey = await rateLimitKey(request, env);
    const current = await readRateLimit(rlKey, nowSeconds, windowSeconds);
    if (current.count >= maxFailures) {
      const retryAfter = Math.max(1, windowSeconds - (nowSeconds - current.windowStart));
      return jsonResponse(
        { ok: false, error: 'rate_limited', retryAfterSeconds: retryAfter },
        429,
        { 'Retry-After': String(retryAfter) }
      );
    }
    const parsed = await readCodeFromBody(request);
    if (parsed.error) {
      await writeRateLimit(rlKey, { count: current.count + 1, windowStart: current.windowStart }, windowSeconds);
      const status = parsed.error === 'unsupported_media_type' ? 415 : 400;
      return jsonResponse({ ok: false, error: 'invalid_code' }, status);
    }
    if (typeof parsed.code !== 'string' || parsed.code.length === 0) {
      await writeRateLimit(rlKey, { count: current.count + 1, windowStart: current.windowStart }, windowSeconds);
      return jsonResponse({ ok: false, error: 'invalid_code' }, 400);
    }
    const matched = await verifyAccessCode(parsed.code, env);
    if (!matched) {
      const nextCount = current.count + 1;
      await writeRateLimit(rlKey, { count: nextCount, windowStart: current.windowStart }, windowSeconds);
      if (nextCount >= maxFailures) {
        const retryAfter = Math.max(1, windowSeconds - (nowSeconds - current.windowStart));
        return jsonResponse(
          { ok: false, error: 'rate_limited', retryAfterSeconds: retryAfter },
          429,
          { 'Retry-After': String(retryAfter) }
        );
      }
      return jsonResponse({ ok: false, error: 'invalid_code' }, 401);
    }
    await clearRateLimit(rlKey);
    const { token } = await createSessionToken(env, nowSeconds);
    return jsonResponse(
      { ok: true, expiresInSeconds: SESSION_TTL_SECONDS },
      200,
      { 'Set-Cookie': buildSessionCookie(token, SESSION_TTL_SECONDS, url) }
    );
  }

  return jsonResponse({ ok: false, error: 'not_found' }, 404);
}

async function teacherAsset(request, env, url) {
  const prefix = '/site/g12-preview/teacher/';
  let name = url.pathname.slice(prefix.length);
  if (name.endsWith('/') || !name) name += 'index.html';
  const types = {js:'application/javascript', mjs:'application/javascript', html:'text/html',
    json:'application/json', css:'text/css', svg:'image/svg+xml', woff2:'font/woff2',
    png:'image/png', pdf:'application/pdf', webmanifest:'application/manifest+json', txt:'text/plain'};
  const mime = types[name.split('.').pop()];
  if (typeof mime !== 'string' || !/^[a-zA-Z0-9_./-]+$/.test(name)) return jsonResponse({},404);
  const asset = await env.ASSETS.fetch(new Request(new URL(prefix+name+'.bin',url)));
  if (!asset.ok || /text\/html/i.test(asset.headers.get('content-type'))) {
    return jsonResponse({error:'not_found'},404,{'X-G12-Access-Mode':'LOCKED'});
  }
  const data = new Uint8Array(await asset.arrayBuffer());
  const key = await crypto.subtle.importKey('raw',await sha256('grade12-assets-v1:'+env.G12_SESSION_SECRET),
    'AES-GCM',false,['decrypt']);
  const bytes = await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12),
    additionalData:encoder.encode(name)},key,data.subarray(12));
  const headers = {'Content-Type':mime, 'Content-Length':String(bytes.byteLength)};
  return withProtectedAssetHeaders(new Response(request.method==='HEAD'?null:bytes,{headers}),url,false);
}

// Public reader assets contain only released chapters. Teacher assets use a
// separate namespace, never a cookie-dependent variant of a cached public URL.
async function reviewRequest(request, env, url, now, publicMode) {
  const endpoint = url.pathname.startsWith('/site/g12-preview/__auth/');
  if (!publicMode && !endpoint) return jsonResponse({error:'locked'}, 403);
  const review = {...env, G12_ACCESS_CODE: env.GRADE12_REVIEW_PASSWORD};
  const db = env.G12_REVIEW_DB;
  if (!db || !hasValidAuthConfig(review)) return jsonResponse({error:'unavailable'}, 503);
  const token = readCookie(request, COOKIE_NAME);
  const valid = await verifySessionToken(token, review, now);
  const id = valid ? toBase64Url(await sha256(token)) : null;
  if (endpoint && url.pathname.endsWith('/unlock') && request.method === 'POST' && checkSameOrigin(request, url)) {
    // Atomic, cross-isolate limit. Never persist an address, password or cookie.
    const key = await rateLimitKey(request, review);
    const {windowSeconds, maxFailures} = getRateLimitSettings(review);
    const result = await db.prepare(
      'INSERT INTO attempts (id, expires, n) VALUES (?, ?, 1) ON CONFLICT(id) DO UPDATE SET n=CASE WHEN expires<=? THEN 1 ELSE n+1 END, expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END RETURNING n, expires'
    ).bind(key, now + windowSeconds, now, now).first();
    if (result.n > maxFailures) return jsonResponse({error:'rate_limited'}, 429, {'Retry-After': String(result.expires-now)});
    const response = await handleAuthEndpoint(request, review, url, false, now);
    if (response.ok) {
      const issued = response.headers.get('Set-Cookie').split(';')[0].split('=')[1];
      await db.batch([
        db.prepare('DELETE FROM attempts WHERE id=? OR expires<=?').bind(key, now),
        db.prepare('DELETE FROM sessions WHERE expires<=?').bind(now),
        db.prepare('INSERT INTO sessions VALUES (?, ?)').bind(toBase64Url(await sha256(issued)), now+SESSION_TTL_SECONDS)
      ]);
    }
    return response;
  }
  if (endpoint && url.pathname.endsWith('/status') && ['GET','HEAD'].includes(request.method)) {
    const session = valid && await db.prepare('SELECT expires FROM sessions WHERE id=? AND expires>?').bind(id, now).first();
    return jsonResponse({authenticated: !!session, remaining: session ? session.expires-now : 0});
  }
  if (endpoint) {
    const response = await handleAuthEndpoint(request, review, url, false, now);
    if (response.ok && id && url.pathname.endsWith('/logout')) {
      await db.prepare('DELETE FROM sessions WHERE id=?').bind(id).run();
    }
    return response;
  }
  if (!valid || !await db.prepare('SELECT 1 FROM sessions WHERE id=? AND expires>?').bind(id, now).first()) {
    return jsonResponse({error:'authentication_required'}, 401);
  }
  return teacherAsset(request,env,url);
}

export async function handleRequest(request, env, options = {}) {
  const nowSeconds = options.nowSeconds ?? Math.floor(Date.now() / 1000);
  try {
    const url = new URL(request.url);
    const { pathname } = url;
    const publicMode = isPublicMode(env);

    // Reject retired media before Pages can serve an old asset or an HTML fallback.
    // The generated manifest contains only files in this release, including captions.
    const media = /^\/(?:site\/)?g12-preview\/(?:teacher\/)?(eureka-[^/]+|imaginary-unit-v5\.mp4|gold-\d+-[^/]+-attention\.mp4)$/i.exec(pathname);
    if (media && !Object.hasOwn(videoSizes, media[1])) {
      return jsonResponse({error:'not_found'}, 404);
    }

    // Pages can still return a cached 200 for retired revision files after
    // removing them from the release. Reject them before the asset cache.
    if (/^\/site\/revision\/g9-ch\d+\.json$/i.test(pathname)) {
      return jsonResponse({error:'not_found'}, 404);
    }

    // Retire reader copies, old bookmarks and direct downloads before auth or asset fallback.
    if (/^\/(?:site\/)?g12-preview\/(?:teacher\/)?(?:exam-papers(?:\/|$)|exam-questions\.(js|css)$)/i.test(pathname) ||
        (/^\/site\/exam-papers(?:\/|$)/i.test(pathname) &&
         (url.searchParams.getAll('class').includes('12') ||
          url.searchParams.getAll('question').some(id => id.startsWith('tn-dge-g12-')) ||
          /^\/site\/exam-papers\/(?:g12(?:\/|$)|answer-keys\/|pdfs\/tn-g12-|spectrum-levels\.js$)/i.test(pathname)))) {
      return jsonResponse({error:'not_found'}, 404);
    }

    // Reject ambiguous asset spellings before Pages normalizes the path.
    if (/%|\\|\/\//.test(pathname) && /g12|teacher|%2f|%5c/i.test(pathname)) {
      return jsonResponse({error:'bad_path'}, 400);
    }
    if (/^\/site\/g12-preview\/teacher(?:\/|$)/i.test(pathname) ||
        (publicMode && pathname.startsWith('/site/g12-preview/__auth/'))) {
      return await reviewRequest(request, env, url, nowSeconds, publicMode);
    }

    // Normalize alternate Grade 12 entry points to the canonical protected path.
    if (pathname === '/site/g12-preview' || pathname === '/g12-preview' || pathname.startsWith('/g12-preview/')) {
      const target = new URL('/site/g12-preview/', url.origin);
      const lang = url.searchParams.get('lang');
      if (lang === 'en' || lang === 'ta') target.searchParams.set('lang', lang);
      return new Response(null, {
        status: 302,
        headers: privateHeaders({ Location: target.pathname + target.search }),
      });
    }

    // Legacy raw Grade 12 asset paths must never bypass protection while locked.
    if (LEGACY_G12_PATTERNS.some(pattern => pattern.test(pathname))) {
      return jsonResponse({ ok: false, error: 'authentication_required' }, 401);
    }

    // Any route outside /site/g12-preview/ passes through untouched (Grades 9 & 10 remain public).
    if (!pathname.startsWith('/site/g12-preview/')) {
      return env.ASSETS.fetch(request);
    }

    // Auth endpoints under /site/g12-preview/__auth/*
    if (pathname.startsWith('/site/g12-preview/__auth/')) {
      return handleAuthEndpoint(request, env, url, publicMode, nowSeconds);
    }

    // While locked, serve a zero-data cache-clearing service worker so returning devices purge stale G12 caches.
    if (!publicMode && pathname === '/site/g12-preview/sw.js') {
      return new Response(LOCKED_SERVICE_WORKER, {
        status: 200,
        headers: privateHeaders({
          'Content-Type': 'application/javascript; charset=utf-8',
          'Service-Worker-Allowed': '/site/g12-preview/',
        }),
      });
    }

    // Public release switch (server-side only): serve Grade 12 directly when explicitly set to PUBLIC.
    if (publicMode) {
      // Pages can return a cached script or diagram from a previous release even
      // after it disappears from the build. Check the path before ASSETS.fetch.
      const asset = /^\/site\/g12-preview\/([^/]+\.(?:js|svg))$/i.exec(pathname);
      if (asset && !readerAssets.has(asset[1])) {
        return jsonResponse({error:'not_found'}, 404);
      }
      const video = /^\/site\/g12-preview\/(eureka-platinum-\d{2}\.mp4)$/.exec(pathname);
      const range = video && request.headers.get('Range');
      let assetRes = await env.ASSETS.fetch(request);
      if (video) assetRes = videoResponse(request, assetRes, range, videoSizes[video[1]]);
      return withProtectedAssetHeaders(assetRes, url, true);
    }

    // Fail closed when required authentication secrets are missing.
    if (!hasValidAuthConfig(env)) {
      if (isHtmlEntryRequest(request, pathname)) {
        return new Response(
          renderGateHtml({ lang: initialLangFromRequest(request, url), unavailable: true }),
          {
            status: 503,
            headers: privateHeaders({
              'Content-Type': 'text/html; charset=utf-8',
              'X-G12-Access-Mode': 'LOCKED',
            }),
          }
        );
      }
      return jsonResponse({ ok: false, error: 'unavailable' }, 503);
    }

    // Verify signed session cookie.
    const token = readCookie(request, COOKIE_NAME);
    const authenticated = await verifySessionToken(token, env, nowSeconds);
    if (!authenticated) {
      if (isHtmlEntryRequest(request, pathname)) {
        return new Response(
          renderGateHtml({ lang: initialLangFromRequest(request, url), unavailable: false }),
          {
            status: 401,
            headers: privateHeaders({
              'Content-Type': 'text/html; charset=utf-8',
              'X-G12-Access-Mode': 'LOCKED',
            }),
          }
        );
      }
      return jsonResponse({ ok: false, error: 'authentication_required' }, 401);
    }

    // Authenticated preview visitor: serve protected asset with private no-store headers.
    const fullReader = new URL(url);
    fullReader.pathname = url.pathname.replace('/site/g12-preview/', '/site/g12-preview/teacher/');
    return await teacherAsset(request,env,fullReader);
  } catch {
    return jsonResponse({ ok: false, error: 'unavailable' }, 503);
  }
}

export default {
  async fetch(request, env) {
    return handleRequest(request, env);
  },
};
