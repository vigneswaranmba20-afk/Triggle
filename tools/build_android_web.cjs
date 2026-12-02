'use strict';

// Assemble a compact, verified, offline-first web bundle for the Samacheer Maths
// Android Capacitor application from the single source of truth (`site/`).
//
// Preserves:
// - All released Grade 9 & Grade 10 exercises, questions, solutions, concepts,
//   interactive activities, SVG diagrams, KaTeX + Tamil fonts, and UI assets.
// Excludes:
// - Other grades and the separate public exam-paper module.
// - Optional large videos (streamed online with graceful offline messaging).
// - Authoring/admin/teacher-review/dashboard/dev-only files.
// - Duplicate uncompiled data/*.js already compiled into versioned student packs.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { buildStudentRelease } = require('../site/tools/build_student_release.cjs');
const { verifyCurriculumSync } = require('../site/tools/build_curriculum_sync.cjs');
const androidRelease = require('../site/assets/android-release-policy.js');
const releaseVersion = require('../android/release-version.json');

const REPO_ROOT = path.resolve(__dirname, '..');
const SITE_DIR = path.join(REPO_ROOT, 'site');
const OUT_DIR = path.join(REPO_ROOT, 'dist', 'android-web');

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else results.push(full);
  }
  return results;
}

function buildAndroidWebBundle() {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Copy core student-facing directories needed by buildStudentRelease
  for (const rel of ['index.html', 'privacy.html', 'error.html', 'manifest.webmanifest', 'icons', 'assets', 'data']) {
    const src = path.join(SITE_DIR, rel);
    assert(fs.existsSync(src), `Missing required source: site/${rel}`);
    fs.cpSync(src, path.join(OUT_DIR, rel), { recursive: true });
  }

  const appVersion = process.env.ANDROID_VERSION_NAME || releaseVersion.versionName;
  const appVersionCode = Number(process.env.ANDROID_VERSION_CODE || releaseVersion.versionCode);
  assert(/^\d+\.\d+\.\d+$/.test(appVersion), 'Invalid Android version name');
  assert(Number.isInteger(appVersionCode) && appVersionCode > 0 && appVersionCode <= 2100000000, 'Invalid Android version code');

  const builtAssets = buildStudentRelease(OUT_DIR, { androidRelease });
  const syncManifest = verifyCurriculumSync(OUT_DIR);
  for (const entry of syncManifest.files) {
    assert(androidRelease.allowsSyncEntry(entry), `Unsupported Android sync file: ${entry.id}`);
    const payload = JSON.parse(fs.readFileSync(path.join(OUT_DIR, entry.path), 'utf8'));
    assert(androidRelease.allowsSyncPayload(entry, payload), `Unsupported Android sync payload: ${entry.id}`);
  }
  // The packaged manifest describes the baseline. Live sync retains the public manifest schema.
  for (const table of [syncManifest.grades, syncManifest.releaseVisibility.grades]) {
    for (const grade of Object.keys(table)) {
      if (!androidRelease.allowsGrade(grade)) delete table[grade];
    }
  }
  delete syncManifest.releaseVisibility.grade12Notice;
  delete syncManifest.signature;
  fs.writeFileSync(path.join(OUT_DIR, 'sync/manifest.json'), JSON.stringify(syncManifest, null, 2) + '\n');

  // Mark index.html as bundled inside Android APK with version metadata for instant offline cold startup
  const indexPath = path.join(OUT_DIR, 'index.html');
  let indexHtml = fs.readFileSync(indexPath, 'utf8');
  assert(indexHtml.includes('data-student-release='), 'Missing data-student-release attribute');
  assert(!/data-exam-papers-entry|g12ComingSoonDialog|href="[^"]*g12-preview/.test(indexHtml), 'Excluded Android homepage content');
  for (const grade of androidRelease.grades) {
    assert.equal((indexHtml.match(new RegExp(`data-grade="${grade}"`, 'g')) || []).length, 2,
      `Grade ${grade} must be in English and Tamil startup cards`);
  }
  indexHtml = indexHtml.replace(
    '<html lang="en" ',
    `<html lang="en" data-android-bundled="1" data-app-version="${appVersion}" data-app-version-code="${appVersionCode}" `
  ).replace(/<link rel="sitemap"[^>]*>\s*/i, '');
  fs.writeFileSync(indexPath, indexHtml, 'utf8');

  // Remove uncompiled authoring JS/JSON duplicates & teacher/admin files to keep APK lean (<30 MB)
  // Keep only sync/manifest.json (baseline version metadata); full chapter data is already in assets/student-*.js
  fs.rmSync(path.join(OUT_DIR, 'data'), { recursive: true, force: true });
  fs.rmSync(path.join(OUT_DIR, 'sync', 'chapters'), { recursive: true, force: true });
  for (const redundant of ['sync/curriculum.json', 'sync/search-g9.json', 'sync/search-g10.json', 'sync/video-lessons.json', 'sitemap.xml', 'service-worker.js']) {
    fs.rmSync(path.join(OUT_DIR, redundant), { force: true });
  }
  // Remove raw unbundled JS/CSS in assets/ that were compiled into assets/student-*.{js,css}
  // while preserving vendor libraries, diagrams, student packs and math notation.
  const assetsDir = path.join(OUT_DIR, 'assets');
  for (const entry of fs.readdirSync(assetsDir, { withFileTypes: true })) {
    if (entry.isDirectory()) continue;
    const name = entry.name;
    if (name.startsWith('student-') || name === 'math-notation.js') continue;
    if (/\.(?:js|css)$/i.test(name)) {
      fs.rmSync(path.join(assetsDir, name), { force: true });
    }
  }
  // Remove teacher-only assets if any remain
  for (const forbidden of ['teacher-review.html', 'dashboard', 'tools', 'videos', 'video-factory', 'g12-preview']) {
    fs.rmSync(path.join(OUT_DIR, forbidden), { recursive: true, force: true });
  }

  // Verify every local relative href/src target in bundled HTML pages exists in OUT_DIR
  const missingLocalTargets = [];
  for (const htmlFile of ['index.html', 'privacy.html', 'error.html']) {
    const htmlPath = path.join(OUT_DIR, htmlFile);
    const htmlContent = fs.readFileSync(htmlPath, 'utf8');
    const attrRe = /\b(?:href|src)="(\.\.?\/[^"#?]*)/g;
    let m;
    while ((m = attrRe.exec(htmlContent)) !== null) {
      const targetRel = m[1];
      if (!targetRel || targetRel === './' || targetRel === '../') continue;
      const resolved = path.resolve(path.dirname(htmlPath), targetRel);
      if (!fs.existsSync(resolved)) {
        missingLocalTargets.push(`${htmlFile} -> ${m[1]}`);
      }
    }
  }
  assert.deepEqual(missingLocalTargets, [], `Broken local targets in Android web bundle: ${missingLocalTargets.join(', ')}`);

  // Compute bundle metrics
  const allFiles = walkFiles(OUT_DIR);
  const excludedFiles = allFiles.map(file => path.relative(OUT_DIR, file)).filter(androidRelease.excludedPath);
  assert.deepEqual(excludedFiles, [], 'Unsupported files in the Android web bundle');
  const totalBytes = allFiles.reduce((sum, f) => sum + fs.statSync(f).size, 0);
  const report = {
    builtAt: new Date().toISOString(),
    appVersion,
    appVersionCode,
    curriculumVersion: syncManifest.curriculumVersion,
    grade9Questions: syncManifest.totals.grade9Questions,
    grade10Questions: syncManifest.totals.grade10Questions,
    totalBundledFiles: allFiles.length,
    totalBundledBytes: totalBytes,
    totalBundledMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
    studentPacks: builtAssets.length,
    supportedGrades: androidRelease.grades,
    videosIncluded: false,
    missingLocalTargets: 0,
  };
  fs.writeFileSync(path.join(OUT_DIR, 'android-bundle-report.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');

  console.log(
    `ANDROID WEB BUNDLE READY: v${appVersion} (c${appVersionCode}), ${report.totalBundledFiles} files, ${report.totalBundledMB} MB ` +
    `(G9=${report.grade9Questions}, G10=${report.grade10Questions}, curriculum=${report.curriculumVersion})`
  );
  return report;
}

if (require.main === module) {
  buildAndroidWebBundle();
}

module.exports = { buildAndroidWebBundle, OUT_DIR };
