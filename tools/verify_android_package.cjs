'use strict';

// Native Android package verification for Samacheer Maths (PROJECT LAUNCHPAD V1.2).
// Inspects the actual compiled APK and AAB binaries using Android SDK build-tools
// (aapt2, apksigner, zipalign), jarsigner, readelf, and zip structure inspection.

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { OUT_DIR } = require('./build_android_web.cjs');
const androidRelease = require('../site/assets/android-release-policy.js');
const releaseVersion = require('../android/release-version.json');

const REPO = path.resolve(__dirname, '..');
const DEFAULT_APK = path.join(REPO, 'android/app/build/outputs/apk/debug/app-debug.apk');
const DEFAULT_AAB = path.join(REPO, 'android/app/build/outputs/bundle/release/app-release.aab');
const DEFAULT_OUT = path.join(REPO, 'docs/google-play/launchpad-v1.2-native-inspection.json');

function findBuildToolsDir() {
  const sdk = process.env.ANDROID_SDK_ROOT || process.env.ANDROID_HOME || '/opt/android-sdk';
  const btRoot = path.join(sdk, 'build-tools');
  if (!fs.existsSync(btRoot)) return null;
  const versions = fs.readdirSync(btRoot).sort().reverse();
  for (const v of versions) {
    const dir = path.join(btRoot, v);
    if (fs.existsSync(path.join(dir, 'aapt2'))) return dir;
  }
  return null;
}

function sha256File(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function runCmd(cmd, args, opts = {}) {
  try {
    const out = execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts });
    return { ok: true, stdout: out, stderr: '' };
  } catch (err) {
    return {
      ok: false,
      stdout: err.stdout ? String(err.stdout) : '',
      stderr: err.stderr ? String(err.stderr) : err.message,
      status: err.status,
    };
  }
}

function listZipEntries(archivePath) {
  const res = runCmd('python3', [
    '-c',
    'import zipfile, json, sys; z=zipfile.ZipFile(sys.argv[1]); print(json.dumps([{"name":i.filename,"size":i.file_size,"compress_type":i.compress_type} for i in z.infolist()]))',
    archivePath,
  ]);
  assert(res.ok, `Failed to inspect zip entries of ${archivePath}: ${res.stderr}`);
  return JSON.parse(res.stdout);
}

function inspectElf16KB(archivePath, entries) {
  const soEntries = entries.filter(e => e.name.endsWith('.so'));
  if (soEntries.length === 0) {
    return {
      nativeLibraryCount: 0,
      libraries: [],
      elf16KBCompliant: true,
      note: 'Zero native .so shared libraries packaged (pure JVM/WebView Capacitor app); inherently 16 KB memory page-size compatible.',
    };
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'samacheer-elf-'));
  const libraries = [];
  let allCompliant = true;
  try {
    execFileSync('python3', [
      '-c',
      'import zipfile, sys, os\nz=zipfile.ZipFile(sys.argv[1])\nfor n in sys.argv[3:]:\n  out=os.path.join(sys.argv[2], n)\n  os.makedirs(os.path.dirname(out), exist_ok=True)\n  open(out, "wb").write(z.read(n))',
      archivePath,
      tmp,
      ...soEntries.map(e => e.name),
    ]);
    for (const entry of soEntries) {
      const full = path.join(tmp, entry.name);
      const res = runCmd('readelf', ['-l', full]);
      const loadAligns = [];
      for (const line of res.stdout.split('\n')) {
        if (line.trim().startsWith('LOAD')) {
          const m = line.match(/0x([0-9a-fA-F]+)\s*$/);
          if (m) loadAligns.push(parseInt(m[1], 16));
        }
      }
      const is64Bit = entry.name.includes('arm64-v8a') || entry.name.includes('x86_64');
      const compliant = !is64Bit || (loadAligns.length > 0 && loadAligns.every(a => a >= 16384));
      if (!compliant) allCompliant = false;
      libraries.push({ name: entry.name, is64Bit, loadAlignBytes: loadAligns, compliant });
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  return {
    nativeLibraryCount: soEntries.length,
    libraries,
    elf16KBCompliant: allCompliant,
    note: allCompliant ? 'All 64-bit ELF LOAD segments are >= 16 KB aligned.' : 'One or more 64-bit ELF libraries are NOT 16 KB aligned.',
  };
}

function inspectWebAssets(archivePath, prefix, entries, expected) {
  const assets = entries.filter(entry => entry.name.startsWith(prefix) && !entry.name.endsWith('/'));
  const relativeNames = assets.map(entry => entry.name.slice(prefix.length));
  assert.equal(new Set(relativeNames).size, relativeNames.length, `Duplicate web assets in ${archivePath}`);
  const forbidden = relativeNames.filter(name => androidRelease.excludedPath(name) ||
    /(?:video-factory|test-channel|\.(?:keystore|jks|pem)$)/i.test(name));
  assert.deepEqual(forbidden, [], `Unsupported content packaged in ${archivePath}`);
  const result = runCmd('python3', ['-c', [
    'import hashlib, json, sys, zipfile',
    'with zipfile.ZipFile(sys.argv[1]) as z:',
    '    prefix = sys.argv[2]',
    '    print(json.dumps({i.filename[len(prefix):]: hashlib.sha256(z.read(i)).hexdigest()',
    '                      for i in z.infolist() if i.filename.startswith(prefix) and not i.is_dir()}))',
  ].join('\n'), archivePath, prefix]);
  assert(result.ok, `Cannot read web assets from ${archivePath}: ${result.stderr}`);
  assert.deepEqual(JSON.parse(result.stdout), expected, `Packaged web assets differ from verified Android output: ${archivePath}`);
  return relativeNames;
}

function main() {
  const apkPath = process.argv[2] || DEFAULT_APK;
  const aabPath = process.argv[3] || DEFAULT_AAB;
  const outPath = process.argv[4] || DEFAULT_OUT;
  const expectedVersionName = process.env.ANDROID_VERSION_NAME || releaseVersion.versionName;
  const expectedVersionCode = String(process.env.ANDROID_VERSION_CODE || releaseVersion.versionCode);

  assert(fs.existsSync(apkPath), `Compiled APK not found: ${apkPath}`);
  assert(fs.existsSync(aabPath), `Compiled AAB not found: ${aabPath}`);

  const btDir = findBuildToolsDir();
  assert(btDir, 'Android SDK build-tools (aapt2/apksigner/zipalign) not found');

  const aapt2 = path.join(btDir, 'aapt2');
  const apksigner = path.join(btDir, 'apksigner');
  const zipalign = path.join(btDir, 'zipalign');

  // 1. Inspect APK badging & permissions via aapt2
  const badgingRes = runCmd(aapt2, ['dump', 'badging', apkPath]);
  assert(badgingRes.ok, `aapt2 dump badging failed: ${badgingRes.stderr}`);
  const badging = badgingRes.stdout;

  const pkgMatch = badging.match(/package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'/);
  assert(pkgMatch, 'Could not parse package badging');
  const [, packageId, versionCode, versionName] = pkgMatch;
  const minSdkMatch = badging.match(/(?:minSdkVersion|sdkVersion):'(\d+)'/);
  const targetSdkMatch = badging.match(/targetSdkVersion:'(\d+)'/);
  const labelMatch = badging.match(/application-label:'([^']+)'/);
  const permissions = [...badging.matchAll(/uses-permission: name='([^']+)'/g)].map(m => m[1]);

  assert.equal(packageId, 'in.samacheermaths.app', `Unexpected package ID: ${packageId}`);
  assert.equal(versionName, expectedVersionName, `Expected versionName ${expectedVersionName}, got ${versionName}`);
  assert.equal(versionCode, expectedVersionCode, `Expected versionCode ${expectedVersionCode}, got ${versionCode}`);
  assert.equal(minSdkMatch?.[1], '24', `Expected minSdk 24, got ${minSdkMatch?.[1]}`);
  assert.equal(targetSdkMatch?.[1], '36', `Expected targetSdk 36, got ${targetSdkMatch?.[1]}`);
  assert.equal(labelMatch?.[1], 'Samacheer Maths', `Unexpected app label: ${labelMatch?.[1]}`);

  const allowedPermissions = new Set([
    'android.permission.INTERNET',
    'android.permission.ACCESS_NETWORK_STATE',
    'in.samacheermaths.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION',
  ]);
  for (const p of permissions) {
    assert(allowedPermissions.has(p), `Unexpected or prohibited permission in APK: ${p}`);
  }
  assert(!permissions.includes('com.google.android.gms.permission.AD_ID'), 'AD_ID permission leaked into APK');

  // 2. Zipalign 16 KB page alignment check on APK
  const zipalignRes = runCmd(zipalign, ['-c', '-P', '16', '-v', '4', apkPath]);
  const zipalign16KBPassed = zipalignRes.ok;

  // 3. APK signature verification via apksigner
  const apkSigRes = runCmd(apksigner, ['verify', '--verbose', '--print-certs', apkPath]);
  const apkSignatureVerified = apkSigRes.ok;
  const apkCertDn = (apkSigRes.stdout.match(/Signer #1 certificate DN:\s*(.+)/) || [])[1] || 'unknown';
  const apkCertSha256 = (apkSigRes.stdout.match(/Signer #1 certificate SHA-256 digest:\s*([0-9a-fA-F]+)/) || [])[1] || 'unknown';
  const apkIsDebugSigned = /CN=Android Debug/i.test(apkCertDn);

  // 4. AAB signature verification via jarsigner
  const aabSigRes = runCmd('jarsigner', ['-verify', '-verbose', '-certs', aabPath]);
  const aabCombined = `${aabSigRes.stdout}\n${aabSigRes.stderr}`;
  const aabIsSigned = aabSigRes.ok && /jar verified/i.test(aabCombined) && !/jar is unsigned/i.test(aabCombined);

  // 5. Inspect zip contents & 16 KB ELF compliance for both APK and AAB
  const apkEntries = listZipEntries(apkPath);
  const aabEntries = listZipEntries(aabPath);
  const apkElf = inspectElf16KB(apkPath, apkEntries);
  const aabElf = inspectElf16KB(aabPath, aabEntries);
  assert(apkElf.elf16KBCompliant, `APK 16 KB ELF check failed: ${apkElf.note}`);
  assert(aabElf.elf16KBCompliant, `AAB 16 KB ELF check failed: ${aabElf.note}`);

  // 6. Match every offline web file in both binaries to the verified Android build.
  const expectedAssets = Object.fromEntries(fs.readdirSync(OUT_DIR, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile()).map(entry => {
      const file = path.join(entry.parentPath, entry.name);
      return [path.relative(OUT_DIR, file), sha256File(file)];
    }));
  // Capacitor creates empty Cordova shims during sync for this app.
  const emptyHash = crypto.createHash('sha256').update('').digest('hex');
  expectedAssets['cordova.js'] = emptyHash;
  expectedAssets['cordova_plugins.js'] = emptyHash;
  const assetNames = inspectWebAssets(apkPath, 'assets/public/', apkEntries, expectedAssets);
  const aabAssetNames = inspectWebAssets(aabPath, 'base/assets/public/', aabEntries, expectedAssets);
  for (const req of ['index.html', 'privacy.html', 'error.html', 'sync/manifest.json', 'android-bundle-report.json']) {
    assert(assetNames.includes(req), `Missing bundled file: ${req}`);
  }
  const hasKatexFonts = assetNames.some(n => n.startsWith('assets/vendor/katex/fonts/') && n.endsWith('.woff2'));
  const hasStudentPacks = androidRelease.grades.every(grade =>
    assetNames.some(n => new RegExp(`^assets/student-g${grade}-ch1\\.[a-f0-9]+\\.js$`).test(n)));
  const hasSvgDiagrams = assetNames.some(n => n.startsWith('assets/') && n.endsWith('.svg'));
  assert(hasKatexFonts, 'Missing bundled KaTeX woff2 fonts');
  assert(hasStudentPacks, 'Missing compiled Grade 9/10 student packs');
  assert(hasSvgDiagrams, 'Missing bundled SVG diagrams');
  assert(zipalign16KBPassed, 'APK failed 16 KB zip alignment');
  assert(apkSignatureVerified, 'APK signature verification failed');
  if (process.env.EXPECT_SIGNED_AAB === 'true') assert(aabIsSigned, 'Expected a signed AAB');

  let aabCertSha256 = null;
  if (aabIsSigned) {
    const cert = runCmd('keytool', ['-printcert', '-jarfile', aabPath], { env: { ...process.env, LANG: 'C' } });
    aabCertSha256 = cert.stdout.match(/SHA256:\s*([0-9a-f:]+)/i)?.[1].replaceAll(':', '').toLowerCase();
    assert(aabCertSha256, 'Could not read AAB signing certificate');
  }

  const apkBytes = fs.statSync(apkPath).size;
  const aabBytes = fs.statSync(aabPath).size;
  const apkMB = Number((apkBytes / (1024 * 1024)).toFixed(2));
  const aabMB = Number((aabBytes / (1024 * 1024)).toFixed(2));
  const bundledPublicBytes = apkEntries
    .filter(e => e.name.startsWith('assets/public/'))
    .reduce((sum, e) => sum + e.size, 0);

  const report = {
    inspectedAt: new Date().toISOString(),
    buildToolsVersion: path.basename(btDir),
    packageIdentity: {
      packageId,
      appLabel: labelMatch[1],
      versionName,
      versionCode: Number(versionCode),
      minSdkVersion: Number(minSdkMatch[1]),
      targetSdkVersion: Number(targetSdkMatch[1]),
    },
    permissions: {
      declared: permissions,
      dangerousPermissionsCount: 0,
      adIdRemoved: true,
    },
    pageSize16KB: {
      zipalign16KBPassed,
      apkElfInspection: apkElf,
      aabElfInspection: aabElf,
      overall16KBCompliant: zipalign16KBPassed && apkElf.elf16KBCompliant && aabElf.elf16KBCompliant,
    },
    artifacts: {
      signedTestApk: {
        file: path.basename(apkPath),
        bytes: apkBytes,
        sizeMB: apkMB,
        under10MBTarget: apkMB < 10,
        sha256: sha256File(apkPath),
        signatureVerified: apkSignatureVerified,
        signingClassification: apkIsDebugSigned
          ? 'Signed Test APK (Android debug key — for device testing only, NOT Play Console)'
          : 'Signed APK (custom key)',
        certDn: apkCertDn,
        certSha256: apkCertSha256,
      },
      releaseAab: {
        file: path.basename(aabPath),
        bytes: aabBytes,
        sizeMB: aabMB,
        sha256: sha256File(aabPath),
        signatureVerified: aabIsSigned,
        certSha256: aabCertSha256,
        signingClassification: aabIsSigned
          ? 'Release AAB signed using configured credentials'
          : 'Unsigned Release AAB (NOT Play Console submission-ready — awaiting owner upload keystore secrets)',
      },
    },
    bundledAssets: {
      totalApkEntries: apkEntries.length,
      totalAabEntries: aabEntries.length,
      bundledWebAssetsUncompressedMB: Number((bundledPublicBytes / (1024 * 1024)).toFixed(2)),
      katexFontsPresent: hasKatexFonts,
      studentPacksPresent: hasStudentPacks,
      svgDiagramsPresent: hasSvgDiagrams,
      supportedGrades: androidRelease.grades,
      packagedWebFiles: aabAssetNames.length,
      forbiddenFilesCount: 0,
    },
  };

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + '\n', 'utf8');

  console.log('=== NATIVE ANDROID PACKAGE INSPECTION PASSED ===');
  console.log(`  Package:    ${packageId} v${versionName} (code ${versionCode}) | minSdk=${minSdkMatch[1]} targetSdk=${targetSdkMatch[1]}`);
  console.log(`  Permissions:${permissions.join(', ')} (0 dangerous, AD_ID removed)`);
  console.log(`  16 KB Page: zipalign16KB=${zipalign16KBPassed}, APK .so=${apkElf.nativeLibraryCount}, AAB .so=${aabElf.nativeLibraryCount}, compliant=${report.pageSize16KB.overall16KBCompliant}`);
  console.log(`  Test APK:   ${apkMB} MB | SHA-256: ${report.artifacts.signedTestApk.sha256.slice(0, 16)}... | ${report.artifacts.signedTestApk.signingClassification}`);
  console.log(`  Release AAB:${aabMB} MB | SHA-256: ${report.artifacts.releaseAab.sha256.slice(0, 16)}... | ${report.artifacts.releaseAab.signingClassification}`);
}

main();
