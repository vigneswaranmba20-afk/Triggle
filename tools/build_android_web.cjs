'use strict';

// Assemble a compact, verified, offline-first web bundle for the Samacheer Maths
// Android Capacitor application from the single source of truth (`site/`).
//
// Preserves:
// - All released Grade 9 & Grade 10 exercises, questions, solutions, concepts,
//   interactive activities, SVG diagrams, KaTeX + Tamil fonts, and UI assets.
// - Grade 12 "Development in progress" restriction (zero unpublished Grade 11/12 data).
// Excludes:
// - Optional large videos (streamed online with graceful offline messaging).
// - Authoring/admin/teacher-review/dashboard/dev-only files.
// - Duplicate uncompiled data/*.js already compiled into versioned student packs.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { buildStudentRelease } = require('../site/tools/build_student_release.cjs');
const { verifyCurriculumSync } = require('../site/tools/build_curriculum_sync.cjs');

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

  // Ensure Grade 12 remains locked ("Development in progress") and never exposes unpublished data
  process.env.G12_ACCESS_MODE = 'LOCKED';
  process.env.TRIGGLE_G12_HOME_CARD = '1';
  process.env.TRIGGLE_ANDROID_BUNDLE = '1';
  delete process.env.TRIGGLE_G12_PREVIEW;

  const appVersion = process.env.ANDROID_VERSION_NAME || '1.0.2';
  const appVersionCode = Number(process.env.ANDROID_VERSION_CODE || 3);

  const builtAssets = buildStudentRelease(OUT_DIR);
  delete process.env.TRIGGLE_ANDROID_BUNDLE;
  const syncManifest = verifyCurriculumSync(OUT_DIR);

  // Mark index.html as bundled inside Android APK with version metadata for instant offline cold startup
  const indexPath = path.join(OUT_DIR, 'index.html');
  let indexHtml = fs.readFileSync(indexPath, 'utf8');
  assert(indexHtml.includes('data-student-release='), 'Missing data-student-release attribute');
  assert(!indexHtml.includes('href="./g12-preview'), 'Packaged Android index.html must not link to ./g12-preview');
  indexHtml = indexHtml.replace(
    '<html lang="en" ',
    `<html lang="en" data-android-bundled="1" data-app-version="${appVersion}" data-app-version-code="${appVersionCode}" `
  ).replace(/<link rel="sitemap"[^>]*>\s*/i, '');
  fs.writeFileSync(indexPath, indexHtml, 'utf8');

  // Remove uncompiled authoring JS/JSON duplicates & teacher/admin files to keep APK lean (<30 MB)
  // Keep only sync/manifest.json (baseline version metadata); full chapter data is already in assets/student-*.js
  fs.rmSync(path.join(OUT_DIR, 'data'), { recursive: true, force: true });
  fs.rmSync(path.join(OUT_DIR, 'sync', 'chapters'), { recursive: true, force: true });
  for (const redundant of ['sync/curriculum.json', 'sync/search-g9.json', 'sync/search-g10.json', 'sync/video-lessons.json', 'sitemap.xml']) {
    fs.rmSync(path.join(OUT_DIR, redundant), { force: true });
  }
  // Remove raw unbundled JS/CSS in assets/ that were compiled into assets/student-*.{js,css}
  // while preserving vendor/, diagrams (svg/png/webp/jpg/woff2), and student-* packs
  const assetsDir = path.join(OUT_DIR, 'assets');
  for (const entry of fs.readdirSync(assetsDir, { withFileTypes: true })) {
    if (entry.isDirectory()) continue;
    const name = entry.name;
    if (name.startsWith('student-')) continue;
    if (/\.(?:js|css)$/i.test(name)) {
      fs.rmSync(path.join(assetsDir, name), { force: true });
    }
  }
  // Remove teacher-only assets if any remain
  for (const forbidden of ['teacher-review.html', 'dashboard', 'tools', 'videos', 'video-factory', 'g12-preview']) {
    fs.rmSync(path.join(OUT_DIR, forbidden), { recursive: true, force: true });
  }

  // Copy lightweight Public Exam Papers UI & manifest (PDFs stay on-demand online, never bundled in APK)
  const epOut = path.join(OUT_DIR, 'exam-papers');
  fs.mkdirSync(epOut, { recursive: true });
  for (const epFile of ['index.html', 'exam-papers.css', 'exam-papers.js', 'manifest.json', 'intelligence.js', 'intelligence.json', 'tangent-construction.svg']) {
    const src = path.join(SITE_DIR, 'exam-papers', epFile);
    assert(fs.existsSync(src), `Missing exam-papers source: site/exam-papers/${epFile}`);
    fs.copyFileSync(src, path.join(epOut, epFile));
  }
  const epIndexPath = path.join(epOut, 'index.html');
  fs.writeFileSync(
    epIndexPath,
    fs.readFileSync(epIndexPath, 'utf8').replace(
      '<html lang="en" data-exam-mode="public">',
      '<html lang="en" data-exam-mode="public" data-android-bundled="1">'
    ),
    'utf8'
  );

  // Verify every local relative href/src target in bundled HTML pages exists in OUT_DIR
  const missingLocalTargets = [];
  for (const htmlFile of ['index.html', 'privacy.html', 'error.html', 'exam-papers/index.html']) {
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
    grade12Mode: 'LOCKED (Development in progress — offline dialog)',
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
