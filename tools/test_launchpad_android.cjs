'use strict';

// Comprehensive static, security, mathematical parity, and declarative sync
// regression suite for PROJECT LAUNCHPAD V1.0 (Sections 4, 6, 7, 14, 15, 17, 18, 19).

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { buildCurriculumSync, verifyCurriculumSync } = require('../site/tools/build_curriculum_sync.cjs');

const androidRelease = require('../site/assets/android-release-policy.js');
const releaseVersion = require('../android/release-version.json');
const REPO = path.resolve(__dirname, '..');
const results = [];

function test(name, fn) {
  try {
    fn();
    results.push({ name, passed: true });
    console.log(`  PASS: ${name}`);
  } catch (err) {
    results.push({ name, passed: false, error: err.message });
    console.error(`  FAIL: ${name} -> ${err.message}`);
  }
}

console.log('Running PROJECT LAUNCHPAD V1.0 Android & Sync Verification Suite...');

test('Application identity & Capacitor configuration (Sections 3, 4)', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(REPO, 'capacitor.config.json'), 'utf8'));
  assert.equal(cfg.appId, 'in.samacheermaths.app');
  assert.equal(cfg.appName, 'Samacheer Maths');
  assert.equal(cfg.webDir, 'dist/android-web');
  assert.equal(cfg.android.allowMixedContent, false);
  assert.equal(cfg.android.webContentsDebuggingEnabled, false);
});

test('Android SDK 36 target, shared release version, and 16 KB page-size compatibility (Section 15)', () => {
  const vars = fs.readFileSync(path.join(REPO, 'android/variables.gradle'), 'utf8');
  assert.match(vars, /compileSdkVersion\s*=\s*36/);
  assert.match(vars, /targetSdkVersion\s*=\s*36/);
  assert.match(vars, /minSdkVersion\s*=\s*24/);

  const gradle = fs.readFileSync(path.join(REPO, 'android/app/build.gradle'), 'utf8');
  assert.match(gradle, /applicationId\s+"in\.samacheermaths\.app"/);
  assert.match(gradle, /useLegacyPackaging\s*=\s*false/);
  assert.match(gradle, /release-version\.json/);
  assert.match(gradle, /releaseVersion\.versionCode/);
  assert.match(gradle, /releaseVersion\.versionName/);
  assert.match(releaseVersion.versionName, /^\d+\.\d+\.\d+$/);
  assert(releaseVersion.versionCode > 3);
  assert(!/storePassword\s+"[^"]+"/i.test(gradle), 'Hardcoded keystore password detected in build.gradle');

  const syncJs = fs.readFileSync(path.join(REPO, 'site/assets/curriculum-sync.js'), 'utf8');
  assert.match(syncJs, /APP_VERSION\s*=\s*document\.documentElement\.dataset\.appVersion/);
  assert.match(syncJs, /function isLocalTestRuntime\(\)/);

  const cfAdapt = fs.readFileSync(path.join(REPO, 'site/tools/adapt_cloudflare_release.py'), 'utf8');
  assert.match(cfAdapt, /\/site\/sync\/manifest\.json/);
  assert.match(cfAdapt, /Cache-Control: public, max-age=60, must-revalidate/);
});

test('AndroidManifest security, minimal permissions, predictive back, and zero AD_ID (Sections 12, 14)', () => {
  const manifest = fs.readFileSync(path.join(REPO, 'android/app/src/main/AndroidManifest.xml'), 'utf8');
  assert.match(manifest, /android:usesCleartextTraffic="false"/);
  assert.match(manifest, /android:enableOnBackInvokedCallback="true"/);
  assert.match(manifest, /android:allowBackup="false"/);
  assert.match(manifest, /android\.permission\.INTERNET/);
  assert.match(manifest, /android\.permission\.ACCESS_NETWORK_STATE/);
  assert.match(manifest, /com\.google\.android\.gms\.permission\.AD_ID"\s+tools:node="remove"/);
  for (const forbidden of ['ACCESS_FINE_LOCATION', 'ACCESS_COARSE_LOCATION', 'CAMERA', 'RECORD_AUDIO', 'READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE', 'READ_CONTACTS']) {
    assert(!manifest.includes(forbidden), `Forbidden permission detected: ${forbidden}`);
  }
});

test('No signing credentials or keystores committed in repository (Section 17)', () => {
  const forbiddenExts = new Set(['.keystore', '.jks', '.p12']);
  function scan(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (['node_modules', '.git', 'dist', 'build', 'release-artifacts'].includes(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) scan(full);
      else assert(!forbiddenExts.has(path.extname(entry.name).toLowerCase()), `Committed credential file: ${full}`);
    }
  }
  scan(REPO);
});

test('Adaptive launcher icons, splash screen, and Google Play graphics exist (Sections 12, 21)', () => {
  for (const rel of [
    'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png',
    'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_foreground.png',
    'android/app/src/main/res/values/ic_launcher_background.xml',
    'android/app/src/main/res/drawable/splash.png',
    'docs/google-play/assets/play-store-icon-512x512.png',
    'docs/google-play/assets/play-store-feature-graphic-1024x500.png',
  ]) {
    assert(fs.existsSync(path.join(REPO, rel)), `Missing asset: ${rel}`);
  }
});

test('Bilingual privacy policy & independent educational disclaimer (Section 14)', () => {
  const html = fs.readFileSync(path.join(REPO, 'site/privacy.html'), 'utf8');
  assert.match(html, /VER labs/);
  assert.match(html, /in\.samacheermaths\.app/);
  assert.match(html, /not.*official application of the Government of Tamil Nadu/is);
  assert.match(html, /lang="ta"/);
  assert.match(html, /தனியுரிமைக் கொள்கை/);
  assert.match(html, /--safe-area-inset-top/);
});

test('Android grade and module boundary with website Grade 12 entry preserved', () => {
  const indexHtml = fs.readFileSync(path.join(REPO, 'site/index.html'), 'utf8');
  assert.match(indexHtml, /id="g12ComingSoonDialog"/);
  assert.match(indexHtml, /Development in progress\./);

  const discoveryJs = fs.readFileSync(path.join(REPO, 'site/assets/discovery.js'), 'utf8');
  assert.match(discoveryJs, /data-g12-coming-soon/);
  // Website non-Android branch preserves ./g12-preview/ Cloudflare auth entry
  assert.match(discoveryJs, /href="\$\{href\}"/);

  const base = 'https://app.samacheermaths.local';
  for (const route of ['/exam-papers/index.html', '/site/g12-preview/', '/teacher-review.html',
    '/?class=11', '/?chapter=g12-ch1', '/?question=c12-exercise', '/#exam-papers', '/%65xam-papers/']) {
    assert(androidRelease.isExcludedRoute(new URL(route, base)), `Expected excluded route: ${route}`);
  }
  for (const route of ['/?class=10&chapter=g10-ch1', '/?class=10&question=c10-6-6-1-1', '/privacy.html']) {
    assert(!androidRelease.isExcludedRoute(new URL(route, base)), `Expected supported route: ${route}`);
  }
});

test('V1.1 Fix 2 — About Samacheer Maths separated from PWA install and visible on Android', () => {
  const androidCss = fs.readFileSync(path.join(REPO, 'site/assets/android-native.css'), 'utf8');
  assert(!/html\.android-native\s+\[data-triggle-install\]\s*\{/.test(androidCss),
    'android-native.css must not unconditionally hide [data-triggle-install] when [data-triggle-about] is present');
  assert.match(androidCss, /html\.android-native\s+\[data-triggle-install\]:not\(\[data-triggle-about\]\)/);

  const indexHtml = fs.readFileSync(path.join(REPO, 'site/index.html'), 'utf8');
  assert.match(indexHtml, /id="triggleAboutMeta"/);
  assert.match(indexHtml, /id="triggleAboutVersion"/);
  assert.match(indexHtml, /href="\.\/privacy\.html"/);
  assert.match(indexHtml, /href="https:\/\/samacheermaths\.in\/"/);
  assert.match(indexHtml, /id="triggleAboutDisclaimer"/);
});

test('V1.1 Fix 3 — Capacitor 8 SystemBars safe-area compliance & offline error fallback page', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(REPO, 'capacitor.config.json'), 'utf8'));
  assert.equal(cfg.server.errorPath, 'error.html');
  assert.equal(cfg.plugins.SystemBars.insetsHandling, 'css');
  assert.equal(cfg.plugins.SystemBars.style, 'LIGHT');
  assert.equal(cfg.plugins.SystemBars.initialViewportFitValueHint, 'cover');
  assert.equal(cfg.plugins.Keyboard.resizeOnFullScreen, undefined, 'Keyboard.resizeOnFullScreen conflicts with SystemBars');

  const errorHtml = fs.readFileSync(path.join(REPO, 'site/error.html'), 'utf8');
  assert.match(errorHtml, /viewport-fit=cover/);
  assert.match(errorHtml, /--safe-area-inset-top/);
  assert.match(errorHtml, /Return to Samacheer Maths/);
  assert.match(errorHtml, /சமச்சீர் கணிதம்/);

  const androidCss = fs.readFileSync(path.join(REPO, 'site/assets/android-native.css'), 'utf8');
  assert.match(androidCss, /--safe-area-inset-top/);
  assert.match(androidCss, /--safe-area-inset-bottom/);
  assert.match(androidCss, /height:\s*auto\s*!important/);
});

test('Declarative curriculum sync manifest, SHA-256 integrity, Ed25519 signing, and tamper rejection (Sections 7, 8, 10)', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'launchpad-sync-unit-'));
  try {
    const { privateKey, publicKey } = crypto.generateKeyPairSync('ed25519');
    const privPem = privateKey.export({ type: 'pkcs8', format: 'pem' });
    const pubPem = publicKey.export({ type: 'spki', format: 'pem' });

    const { manifest } = buildCurriculumSync(tmp, { signingKeyPem: privPem, channel: 'test' });
    assert.equal(manifest.schemaVersion, 1);
    assert.equal(manifest.minAppVersion, '1.0.0');
    assert.equal(manifest.releaseVisibility.grades['9'], 'retired');
    assert.equal(manifest.releaseVisibility.grades['10'], 'released');
    assert.equal(manifest.releaseVisibility.grades['11'], 'restricted');
    assert.equal(manifest.releaseVisibility.grades['12'], 'development_in_progress');
    assert.equal(manifest.totals.grade9Questions, 0, 'Expected 0 Grade 9 questions');
    assert(manifest.totals.grade10Questions >= 800, 'Expected >=800 Grade 10 questions');
    assert(manifest.signature && manifest.signature.algorithm === 'Ed25519');

    // Valid signature passes
    verifyCurriculumSync(tmp, { publicKeyPem: pubPem });

    // Tampered manifest fails signature check
    const mPath = path.join(tmp, 'sync/manifest.json');
    const tampered = JSON.parse(fs.readFileSync(mPath, 'utf8'));
    tampered.minAppVersion = '0.0.1';
    fs.writeFileSync(mPath, JSON.stringify(tampered), 'utf8');
    assert.throws(() => verifyCurriculumSync(tmp, { publicKeyPem: pubPem }), /signature/i);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Mathematical reliability & bilingual parity in declarative sync JSON (Section 18)', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'launchpad-math-parity-'));
  try {
    buildCurriculumSync(tmp);
    const chDir = path.join(tmp, 'sync/chapters');
    const allText = fs.readdirSync(chDir).map(f => fs.readFileSync(path.join(chDir, f), 'utf8')).join('\n');
    // Verify LaTeX fractions, square/cube roots, exponents/subscripts, trig, matrices/algebra, Tamil terms
    assert(allText.includes('\\dfrac') || allText.includes('\\frac'), 'Missing LaTeX fractions');
    assert(allText.includes('\\sqrt'), 'Missing square/cube roots');
    assert(allText.includes('^') && allText.includes('_'), 'Missing exponents/subscripts');
    assert(allText.includes('\\sin') || allText.includes('\\cos') || allText.includes('\\tan'), 'Missing trigonometry notation');
    assert(allText.includes('pmatrix') || allText.includes('bmatrix'), 'Missing matrices notation');
    assert(/[\u0B80-\u0BFF]{4,}/.test(allText), 'Missing Tamil mathematical terminology');
    // Verify Grade 12 items are NOT present
    assert(!fs.existsSync(path.join(chDir, 'g12-ch1.json')), 'Grade 12 must not be published');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Withdrawn question filtering removes withdrawn IDs cleanly (Section 8)', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'launchpad-withdrawn-'));
  try {
    const first = buildCurriculumSync(tmp);
    const ch1 = JSON.parse(fs.readFileSync(path.join(tmp, 'sync/chapters/g10-ch1.json'), 'utf8'));
    const sampleId = ch1.items[0].id;
    const second = buildCurriculumSync(tmp, { withdrawnIds: [sampleId] });
    const ch1After = JSON.parse(fs.readFileSync(path.join(tmp, 'sync/chapters/g10-ch1.json'), 'utf8'));
    assert(!ch1After.items.some(i => i.id === sampleId), 'Withdrawn ID should be excluded');
    assert.equal(second.manifest.totals.grade10Questions, first.manifest.totals.grade10Questions - 1);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

const failed = results.filter(r => !r.passed);
console.log(`\nLAUNCHPAD ANDROID UNIT SUITE: ${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exit(1);
