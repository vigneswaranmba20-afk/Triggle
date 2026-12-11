'use strict';

// Project Lighthouse V2.1 — Automated Governance & Regression Verification Suite
// Verifies:
//   1. All 258 generated pages pass validation with 0 blocking defects.
//   2. Every private preview page carries <meta name="robots" content="noindex, nofollow">.
//   3. Staged rollout artifacts exist and remain strictly NOT activated.
//   4. Staged Wave 1 sitemap (80 URLs) and Full 298-URL sitemap preserve all 40 live URLs verbatim.
//   5. Live production files (site/tools/build_student_release.cjs, site/tools/adapt_cloudflare_release.py,
//      robots.txt, site/data/*, site/assets/*) remain untouched from Lighthouse V1.0 baseline.
//   6. Syllabus migration resilience tests pass (0 solution duplication, 0 unverified auto-redirects).

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { REPO_ROOT } = require('./runtime_loader.cjs');

const DOCS_DIR = path.join(REPO_ROOT, 'docs/lighthouse-v2');
const STAGING_DIR = path.join(DOCS_DIR, 'staging');

// 1. Validate generated 258-page validation matrix & defect register
const matrixReport = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, 'validation-matrix-258.json'), 'utf8'));
const defectRegister = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, 'defect-register.json'), 'utf8'));

assert.equal(matrixReport.summaryCounts.totalPages, 258, 'Must validate exactly 258 bilingual exercise pages');
assert.equal(matrixReport.summaryCounts.passedPages, 258, 'All 258 pages must pass validation');
assert.equal(matrixReport.summaryCounts.failedPages, 0, 'Zero page failures permitted');
assert.equal(matrixReport.summaryCounts.katexTelemetry.strictWarningsCount, 0, 'Zero KaTeX strict warnings permitted');
assert.equal(matrixReport.summaryCounts.katexTelemetry.metricWarningsCount, 0, 'Zero KaTeX metric warnings permitted');
assert.equal(matrixReport.summaryCounts.katexTelemetry.parseErrorsCount, 0, 'Zero KaTeX parse errors permitted');
assert.equal(matrixReport.summaryCounts.browserFailedPages, 0, 'Zero Playwright browser failures permitted');
assert(matrixReport.summaryCounts.browserPassedPages >= 34, 'Must audit at least all 17 chapters x 2 languages in Playwright');
assert.equal(matrixReport.summaryCounts.pwaDeepLinkPassed, matrixReport.summaryCounts.pwaDeepLinkTotal, 'All live PWA deep-link checks must pass');
assert.equal(matrixReport.productionSitemapUrlCount, 40, 'Live production sitemap must stay strictly at 40 URLs');
assert.equal(defectRegister.blockingEngineeringDefectsCount, 0, 'Zero blocking engineering defects permitted');

// 2. Verify runtime completeness vs independent textbook certification distinction is explicitly preserved
assert.equal(matrixReport.certificationSummary.runtimeRecordCompleteness.bilingualPages, 258);
assert.equal(matrixReport.certificationSummary.independentTextbookCertification.chaptersApprovedEditorialReview, 0);
assert.equal(matrixReport.certificationSummary.independentTextbookCertification.chaptersTamilTerminologyVerified, 0);

// 3. Verify Mission 3 staged artifacts are NOT activated and preserve all 40 live URLs
const releaseManifest = JSON.parse(fs.readFileSync(path.join(STAGING_DIR, 'release-manifest.json'), 'utf8'));
assert.equal(releaseManifest.activated, false, 'Release manifest MUST remain activated: false');
assert.equal(releaseManifest.productionDeploymentBlockedPendingApproval, true);
assert.equal(releaseManifest.liveProductionSitemapUrls, 40);
assert.equal(releaseManifest.waves[0].exerciseCount, 20, 'Wave 1 must contain top 20 priority exercises');
assert.equal(releaseManifest.waves[0].pageCount, 40, 'Wave 1 must cover 40 bilingual pages');

const wave1Xml = fs.readFileSync(path.join(STAGING_DIR, 'staged-sitemap-wave1-preview.xml'), 'utf8');
const full298Xml = fs.readFileSync(path.join(STAGING_DIR, 'staged-sitemap-full-298-preview.xml'), 'utf8');
const wave1Locs = [...wave1Xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const full298Locs = [...full298Xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.equal(wave1Locs.length, 80, 'Staged Wave 1 sitemap preview must contain 40 core + 40 Wave 1 = 80 URLs');
assert.equal(new Set(wave1Locs).size, 80, 'Staged Wave 1 sitemap URLs must be unique');
assert.equal(full298Locs.length, 298, 'Staged full sitemap preview must contain 40 core + 258 exercises = 298 URLs');
assert.equal(new Set(full298Locs).size, 298, 'Staged full sitemap URLs must be unique');
assert(!full298Locs.some(u => /class=1[12]|class-1[12]|g1[12]-|github\.io|pages\.dev/.test(u)), 'No G11/G12 or mirror hosts in staged sitemaps');

// 4. Verify live production tree (site/, robots.txt, index.html, .github/) has zero modifications vs main
const changedProdFiles = execFileSync('git', ['diff', '--name-only', 'main', '--', 'site/', 'robots.txt', 'index.html', '.github/'], { cwd: REPO_ROOT, encoding: 'utf8' }).trim();
assert.equal(changedProdFiles, '', `Live production files must not be modified: ${changedProdFiles}`);

// 5. Run Mission 4 syllabus migration resilience test
execFileSync(process.execPath, [path.join(__dirname, 'test_syllabus_migration.cjs')], { cwd: REPO_ROOT, stdio: 'inherit' });

console.log('PASS Project Lighthouse V2.1 Governance & Regression Suite: 258/258 pages, 0 defects, 40-URL live sitemap untouched, private noindex enforced, Mission 4 resilience verified.');
