'use strict';

// HYPERDRIVE V2.0 Conservative Dependency Graph & Execution Tier Engine.
// Maps changed repository paths (with static content proofs where applicable)
// to affected V2 domains, execution tiers (Express, Precision, Integration,
// Fortress, Release), dependency proofs, and machine-readable test exclusions.
// Any unresolved path, file deletion/rename/copy, mode change, unexpected
// binary, oversized diff, or failed content proof fails closed to Fortress.

const {createHash} = require('node:crypto');
const fs = require('node:fs');
const {tasks} = require('./registry.cjs');
const {ALL_G9, ALL_G10, ALL_G12, inventory, inventoryById, inventoryDigest, sourceEvidence} = require('./inventory.cjs');
const {dataPath} = require('./socrates-scope.cjs');
const {sourceChapter, validTextbookProof} = require('./textbook-scope.cjs');

const TIERS = ['Express', 'Precision', 'Integration', 'Fortress', 'Release'];
const tierRank = tier => TIERS.indexOf(tier);
const maxTier = (a, b) => TIERS[Math.max(tierRank(a), tierRank(b))];

const DIFFICULTY_PATH = 'development/g12/edition2025/difficulty.json';
const MAX_SCOPED_FILES = 50;

// These existing engineering reports were reviewed as prose-only. Directory or
// extension matching cannot establish that a document is not a test input.
// Operational, curriculum, source-evidence and unknown documents fail closed.
const AUDITED_PROSE_DOCS = new Set([
  'docs/PROJECT_HYPERDRIVE.md',
  'docs/hyperdrive/v2/README.md',
  'docs/hyperdrive/v2/01-architecture-audit.md',
  'docs/hyperdrive/v2/02-test-inventory.md',
  'docs/hyperdrive/v2/03-dependency-coverage-matrix.md',
  'docs/hyperdrive/v2/04-redundancy-analysis.md',
  'docs/hyperdrive/v2/05-evidence-verification-design.md',
  'docs/hyperdrive/v2/06-security-threat-model.md',
  'docs/hyperdrive/v2/07-failure-injection-results.md',
  'docs/hyperdrive/v2/08-benchmark-report.md',
  'docs/hyperdrive/v2/09-rollback-and-operations.md',
  'docs/hyperdrive/v2/10-remaining-limitations.md',
  'docs/hyperdrive/v2/11-independent-validation.md',
]);

// G9/G10 chapters known to be covered by DiagramGuard Chromium & WebKit suites.
const DIAGRAMGUARD_CHAPTERS = new Set([
  'g9-ch2', 'g9-ch5', 'g9-ch6', 'g9-ch7',
  'g10-ch3', 'g10-ch4', 'g10-ch5', 'g10-ch6', 'g10-ch8',
]);

// Files in site/ explicitly copied into Grade 12 builds by development/g12/build.py.
const G12_COPIED_SITE_ASSETS = new Set([
  'site/assets/socrates-study.js',
  'site/assets/socrates-study.css',
  'site/assets/matrix-core.js',
  'site/assets/matrix-concepts.js',
  'site/assets/matrix-concepts.css',
  'site/assets/g12-question-header.js',
  'site/assets/g12-question-header.css',
  'site/icons/icon-192-v2.png',
  'site/icons/icon-512-v2.png',
  'site/icons/favicon.ico',
]);

const G12_ALL_DOMAINS = [
  ...ALL_G12, 'g12-examples', 'g12-reader', 'g12-infinity', 'g12-socrates',
  'g12-exam', 'g12-auth', 'g12-build', 'g12-offline', 'g12-all', 'cloudflare-release',
];

function indexCacheQueryOnly(beforeText, afterText) {
  if (typeof beforeText !== 'string' || typeof afterText !== 'string') return false;
  const normalize = text => text
    .replace(/(<(?:script|link)\b[^>]*\b(?:src|href)="\.\/[^"?<>]+)\?[^"<>]*(")/g, '$1?<cache-revision>$2');
  return normalize(beforeText) === normalize(afterText);
}

function serviceWorkerCacheRevisionOnly(beforeText, afterText) {
  if (typeof beforeText !== 'string' || typeof afterText !== 'string') return false;
  const normalize = text => text
    .replace(/^(const CACHE\s*=\s*['"])[\w.-]+(['"]\s*;\s*)$/m, '$1<revision>$2');
  return normalize(beforeText) === normalize(afterText);
}

function readBlobSafe(readFile, sha, file) {
  if (!readFile || !sha) return null;
  try {
    return readFile(sha, file);
  } catch {
    return null;
  }
}

// Map registered test script path -> inventory entries that execute that script.
const testsByScriptPath = new Map();
for (const entry of inventory) {
  const match = /(?:^|\s)((?:site\/tools|docs\/curriculum\/grade-9\/tests|development\/g12|tools\/)[A-Za-z0-9_./-]+\.(?:cjs|mjs|py|sh))/.exec(entry.command);
  if (!match) continue;
  const scriptPath = match[1];
  if (!testsByScriptPath.has(scriptPath)) testsByScriptPath.set(scriptPath, []);
  testsByScriptPath.get(scriptPath).push(entry);
}

function classifySingleFile(change, file, ctx) {
  const {base, candidate, readFile, textbookProof} = ctx;

  // --- Hard FORTRESS security, CI, build, release, video-flag, global metadata ---
  if (/^(?:\.github\/|site\/tools\/ci\/|package(?:-lock)?\.json$|teacher-review\/)/.test(file)) {
    return {
      ruleId: 'fortress-ci-security-deps',
      tier: 'Fortress',
      domains: /^(?:site\/tools\/ci\/|\.github\/workflows\/(?:smart-ci\.yml$|trace-video-))/.test(file) ? ['media-render'] : [],
      unresolved: 'CI/CD infrastructure, package lockfile, or Firestore security rules: ' + file,
      transitiveConsumers: ['all-ci-lanes', 'release-gate'],
    };
  }
  if (/^site\/tools\/(?:build_student_release\.cjs|student_service_worker\.js|adapt_cloudflare_release\.py|fresh_client\.js|fresh_worker\.js|run_browser_shard\.cjs|curriculum_bulk\.cjs|validate_curriculum\.cjs|check_site\.cjs|dashboard_test_support\.cjs|build_project_status\.cjs|build_curriculum_sync\.cjs|grade12_search_pages\.cjs|concept_mobile_qa\.cjs)$/.test(file)) {
    return {
      ruleId: 'fortress-release-build-tooling',
      tier: 'Fortress',
      domains: [],
      unresolved: 'Shared build, release, sync, or browser test-harness infrastructure: ' + file,
      transitiveConsumers: ['pages-staged', 'g12-staged', 'all-browser-lanes'],
    };
  }
  if (/^development\/g12\/(?:build\.py|review_gate\.py|review_registry\.json|review\.(?:js|css|sql)|seal\.mjs|test_review\.mjs|cloudflare_worker\.js|cloudflare_routes\.json|production\.env|service-worker\.template|test_auth_security\.mjs|socrates_inventory\.py|socrates_preflight\.py|difficulty\.py|content\.py)$/.test(file)) {
    return {
      ruleId: 'fortress-g12-core-security',
      tier: 'Fortress',
      domains: [],
      unresolved: 'Grade 12 build pipeline, Cloudflare auth worker, production access policy, or preflight core: ' + file,
      transitiveConsumers: ['g12-staged', 'g12-auth', 'cloudflare-direct'],
    };
  }
  if (/^(?:site\/data\/curriculum\.js$|site\/data\/curriculum\.schema\.json$|site\/data\/problem-difficulty\.js$|site\/assets\/student-records\.js$)/.test(file)) {
    return {
      ruleId: 'fortress-global-curriculum',
      tier: 'Fortress',
      domains: [],
      unresolved: 'Global curriculum registry, difficulty metadata, or student-record transformer: ' + file,
      transitiveConsumers: ['g9-all', 'g10-all', 'g12-all', 'pages-staged', 'android'],
    };
  }
  if (/^(?:site\/videos\/|site\/assets\/video-posters\/|site\/data\/video-lessons\.json$|site\/data\/video-production-plan\.json$|site\/data\/video-showcase-catalog\.js$|site\/assets\/visual-lessons\.js$|site\/assets\/video-showcase\.|site\/assets\/media-language-policy\.js$|site\/video-lessons\/|site\/video-factory\/|site\/tools\/trace_video_)/.test(file)) {
    return {
      ruleId: 'fortress-video-media-policy',
      tier: 'Fortress',
      domains: ['media', 'media-render'],
      unresolved: 'Video feature-flag, media provenance, or TRACE video factory input: ' + file,
      transitiveConsumers: ['video-coming-soon', 'media', 'media-render'],
    };
  }
  if (file === 'site/teacher-review.html' || file === 'teacher-review.html' ||
      file === 'site/data/teacher-portal-config.js' ||
      /^site\/assets\/teacher-/.test(file) ||
      /^site\/dashboard\/|^dashboard\//.test(file)) {
    return {
      ruleId: 'fortress-teacher-security-boundary',
      tier: 'Fortress',
      domains: ['teacher-portal', 'security'],
      unresolved: 'Teacher portal or public/private dashboard boundary: ' + file,
      transitiveConsumers: ['teacher-portal', 'security'],
    };
  }

  // --- Explicitly audited prose, with an additional source-consumer check ---
  if (!change.binary && /\.(?:md|txt)$/.test(file)) {
    const consumers = sourceEvidence.documentConsumers(file);
    if (!AUDITED_PROSE_DOCS.has(file) || consumers.length || sourceEvidence.unavailable.length) {
      return {
        ruleId: 'fortress-document-consumer-or-unaudited',
        tier: 'Fortress', domains: [],
        unresolved: 'Document is operational/source evidence, has a registered consumer, or lacks a prose-only audit: ' + file,
        transitiveConsumers: consumers.length ? consumers : ['fail-closed-document-audit'],
      };
    }
    return {
      ruleId: 'express-docs-only',
      tier: 'Express',
      domains: ['smoke'],
      reason: 'Explicitly reviewed engineering prose with no detected registered source consumer.',
      transitiveConsumers: ['audited-prose-only'],
    };
  }

  // --- Existing V1 verified narrow Grade 12 rules ---
  if (file === DIFFICULTY_PATH && !change.binary) {
    return {
      ruleId: 'express-g12-difficulty',
      tier: 'Express',
      domains: ['smoke', 'pages', 'g12-all', 'g12-reader', 'g12-infinity', 'g12-exam', 'g12-auth', 'g12-build', 'g12-offline', 'g12-socrates', 'g12-examples', ...ALL_G12],
      reason: 'Class 12 difficulty labels feed reader, exam filters and INFINITY; retain all Class 12 domains and release checks.',
      transitiveConsumers: ['development/g12/difficulty.py', 'development/g12/infinity/test_content.py'],
    };
  }
  if (file === dataPath && !change.binary) {
    return {
      ruleId: 'express-g12-socrates-data',
      tier: 'Express',
      domains: ['smoke', 'pages', 'g12-socrates', 'g12-auth', 'g12-build'],
      reason: 'Canonical Grade 12 SOCRATES overlay data; requires SOCRATES preflight, auth, and Pages isolation.',
      transitiveConsumers: ['development/g12/socrates_preflight.py', 'development/g12/build.py'],
    };
  }
  if (validTextbookProof(textbookProof, ctx.changes) && sourceChapter(file)) {
    const ch = 'g12-ch' + sourceChapter(file);
    return {
      ruleId: 'precision-g12-textbook-formatting',
      tier: 'Precision',
      domains: ['smoke', 'pages', ch, 'g12-examples', 'g12-all', 'g12-reader', 'g12-infinity', 'g12-socrates', 'g12-auth', 'g12-build', 'g12-offline'],
      reason: 'Static question-level formatting proof for Grade 12 Chapter ' + sourceChapter(file) + ' worked examples.',
      transitiveConsumers: ['development/g12/build.py', 'g12-examples', 'g12-socrates'],
    };
  }

  // --- Service worker & index.html cache-revision proofs ---
  if (file === 'site/service-worker.js' && !change.binary) {
    const before = readBlobSafe(readFile, base, file);
    const after = readBlobSafe(readFile, candidate, file);
    if (serviceWorkerCacheRevisionOnly(before, after)) {
      return {
        ruleId: 'precision-sw-cache-revision-only',
        tier: 'Precision',
        domains: ['smoke', 'pages', 'shared-ui'],
        reason: 'Proven CACHE constant revision bump only in site/service-worker.js; verify staged offline SW and migration.',
        transitiveConsumers: ['pages-staged', 'test_launchguard_migration_browser.cjs', 'check_site.cjs'],
      };
    }
    return {
      ruleId: 'fortress-sw-semantic',
      tier: 'Fortress',
      domains: ['smoke', 'pages', 'cloudflare-release'],
      unresolved: 'Semantic service-worker modification (beyond CACHE revision bump): ' + file,
      transitiveConsumers: ['offline-cache', 'pages-staged', 'cloudflare-release'],
    };
  }
  if (file === 'site/index.html' && !change.binary) {
    const before = readBlobSafe(readFile, base, file);
    const after = readBlobSafe(readFile, candidate, file);
    if (indexCacheQueryOnly(before, after)) {
      return {
        ruleId: 'precision-index-cache-query-only',
        tier: 'Precision',
        domains: ['smoke', 'pages'],
        reason: 'Proven ?v= query-string cache-busting update only in site/index.html; verify site syntax, project-status fingerprint, and staged Pages build.',
        transitiveConsumers: ['check_site.cjs', 'test_project_status.cjs', 'pages-staged'],
      };
    }
    return {
      ruleId: 'integration-index-shell',
      tier: 'Integration',
      domains: ['smoke', 'pages', 'shared-ui', 'shared-math', 'shared-diagrams', ...ALL_G9, 'g9-all', ...ALL_G10, 'g10-all', 'exam-papers', 'media', 'cloudflare-release', 'g12-build', 'g12-auth'],
      reason: 'Semantic change to site/index.html entry shell affects G9/G10 app boot, scripts, SEO, ECHO, and Cloudflare home entry.',
      transitiveConsumers: ['build_student_release.cjs', 'test_curriculum_ui.cjs', 'test_home_entry.py', 'test_cloudflare_release_browser.cjs'],
    };
  }

  // --- Generated metadata & standalone low-risk files ---
  if (file === 'site/data/project-status.json' && !change.binary) {
    return {
      ruleId: 'express-project-status',
      tier: 'Express',
      domains: ['smoke'],
      reason: 'Generated public project-status.json projection; verified strictly by test_project_status.cjs.',
      transitiveConsumers: ['test_project_status.cjs'],
    };
  }
  if ((file === 'site/data/deployment-status.json' || file === 'site/privacy.html' || file === 'site/error.html') && !change.binary) {
    return {
      ruleId: 'express-static-info-page',
      tier: 'Express',
      domains: ['smoke', 'pages', 'android'],
      reason: 'Standalone status/privacy/error page verified by site checks, Android launchpad checks, and staged Pages build.',
      transitiveConsumers: ['check_site.cjs', 'test_launchpad_android.cjs', 'pages-staged'],
    };
  }
  if (/^site\/assets\/(?:social-share-card\.jpg|home-studio(?:-mobile)?\.webp)$/.test(file)) {
    return {
      ruleId: 'express-decorative-media',
      tier: 'Express',
      domains: ['smoke', 'pages', 'shared-ui'],
      reason: 'Isolated decorative home/social image asset; verify shell, SEO, CHROMA, and staged Pages build.',
      transitiveConsumers: ['pages-staged', 'test_lighthouse_seo.cjs'],
    };
  }

  // --- Android-only changes ---
  if (/^(?:android\/|capacitor\.config\.json$|tools\/(?:build_android_web\.cjs|test_launchpad_android\.cjs|test_launchpad_e2e_browser\.cjs|verify_android_package\.cjs|generate_android_assets\.py|gradle-mirror\.init\.gradle)$)/.test(file)) {
    return {
      ruleId: 'express-android-only',
      tier: 'Express',
      domains: ['smoke', 'android'],
      reason: 'Android-only packaging/Capacitor/Gradle/Launchpad change; verified by Launchpad Android suite and android-build.yml.',
      transitiveConsumers: ['tools/test_launchpad_android.cjs', '.github/workflows/android-build.yml'],
    };
  }
  if (/^site\/assets\/(?:android-bridge\.js|android-release-policy\.js|android-native\.css|curriculum-sync\.js)$/.test(file) && !change.binary) {
    return {
      ruleId: 'integration-android-web-bridge',
      tier: 'Integration',
      domains: ['smoke', 'pages', 'android', 'shared-ui', 'cloudflare-release'],
      reason: 'Shared web/Android bridge, policy, or declarative sync runtime asset.',
      transitiveConsumers: ['build_student_release.cjs', 'tools/test_launchpad_android.cjs', 'pages-staged'],
    };
  }

  // --- Grade 9 Chapter-isolated content, labs, figures, CSS ---
  const g9Ch = detectG9Chapter(file);
  if (g9Ch && !change.binary) {
    const domains = ['smoke', 'pages', g9Ch, 'g9-all', 'shared-ui', 'shared-math'];
    if (DIAGRAMGUARD_CHAPTERS.has(g9Ch)) domains.push('shared-diagrams');
    return {
      ruleId: 'precision-g9-chapter',
      tier: 'Precision',
      domains,
      reason: 'Isolated Grade 9 Chapter ' + g9Ch.slice(5) + ' content/concepts/lab; verified across chapter tests, all G9 sweeps (bilingual/KaTeX/typography/SOCRATES WebKit), shared UI/CHROMA, and staged Pages.',
      transitiveConsumers: ['build_student_release.cjs[' + g9Ch + ']', 'g9-all', 'pages-staged'],
    };
  }
  if (/^site\/assets\/grade9-ch([1-9])\/.*\.svg$/.test(file)) {
    const ch = 'g9-ch' + /^site\/assets\/grade9-ch([1-9])\//.exec(file)[1];
    const domains = ['smoke', 'pages', ch, 'g9-all', 'shared-diagrams'];
    return {
      ruleId: 'precision-g9-chapter-svg',
      tier: 'Precision',
      domains,
      reason: 'Grade 9 Chapter ' + ch.slice(5) + ' SVG diagram asset; verify chapter tests, DiagramGuard Chromium+WebKit, and staged Pages.',
      transitiveConsumers: ['site/service-worker.js', 'test_diagramguard_browser.cjs'],
    };
  }

  // --- Grade 10 Chapter-isolated content, labs, figures, CSS ---
  const g10Ch = detectG10Chapter(file);
  if (g10Ch && !change.binary) {
    const domains = ['smoke', 'pages', g10Ch, 'g10-all', 'shared-ui', 'shared-math'];
    if (DIAGRAMGUARD_CHAPTERS.has(g10Ch)) domains.push('shared-diagrams');
    return {
      ruleId: 'precision-g10-chapter',
      tier: 'Precision',
      domains,
      reason: 'Isolated Grade 10 Chapter ' + g10Ch.slice(6) + ' content/concepts/lab; verified across chapter tests, all G10 sweeps (bilingual/KaTeX/SOCRATES WebKit/practice), shared UI/CHROMA, and staged Pages.',
      transitiveConsumers: ['build_student_release.cjs[' + g10Ch + ']', 'g10-all', 'pages-staged'],
    };
  }
  if (/^site\/assets\/grade10-(?:ch([1-8])|geometry|recovery)\/.*\.svg$/.test(file)) {
    const m = /^site\/assets\/grade10-(?:ch([1-8])|(geometry)|(recovery))\//.exec(file);
    const ch = m[1] ? 'g10-ch' + m[1] : m[2] ? 'g10-ch4' : 'g10-all';
    const domains = ['smoke', 'pages', ch, 'g10-all', 'shared-diagrams'];
    return {
      ruleId: 'precision-g10-chapter-svg',
      tier: 'Precision',
      domains,
      reason: 'Grade 10 SVG figure asset (' + ch + '); verify chapter tests, DiagramGuard Chromium+WebKit, and staged Pages.',
      transitiveConsumers: ['site/service-worker.js', 'test_diagramguard_browser.cjs'],
    };
  }

  // --- Grade-wide G9 or G10 shared data/assets ---
  if (/^(?:site\/data\/(?:class-9\.js|g9-clear-math\.js|g9-independent-practice\.js|g9-english-completeness-manifest\.json|why-step-g9(?:-frontier)?\.js)|site\/assets\/(?:g9-test\.js|g9-concept-lessons\.(?:js|css)|g9-concept-theme\.css|g9-worked-example-.*\.js|g9-angle-exercise-figures\.js|why-step-g9\.(?:js|css)))$/.test(file) && !change.binary) {
    return {
      ruleId: 'integration-g9-grade-wide',
      tier: 'Integration',
      domains: ['smoke', 'pages', ...ALL_G9, 'g9-all', 'shared-ui', 'shared-math', 'shared-diagrams'],
      reason: 'Grade 9 grade-wide data or shared concept/figure/why-step module.',
      transitiveConsumers: ['build_student_release.cjs[g9]', ...ALL_G9],
    };
  }
  if (/^(?:site\/data\/(?:class-10\.js|g10-independent-practice\.js|grade10-coverage\.json|math-layout\/g10-ch2-.*|why-step-g10(?:-coverage)?\.js)|site\/assets\/(?:g10-socrates(?:-visuals|-figure-models)?\.js|g10-socrates\.css|g10-independent-practice\.css|g10-worked-example-.*\.js|why-step-g10\.(?:js|css))|site\/data\/textbook-exercises\/g10-frontier-.*\.js)$/.test(file) && !change.binary) {
    return {
      ruleId: 'integration-g10-grade-wide',
      tier: 'Integration',
      domains: ['smoke', 'pages', ...ALL_G10, 'g10-all', 'shared-ui', 'shared-math', 'shared-diagrams'],
      reason: 'Grade 10 grade-wide data or shared SOCRATES/practice/why-step/example module.',
      transitiveConsumers: ['build_student_release.cjs[g10]', ...ALL_G10],
    };
  }

  // --- Shared Tamil/hint overlays across G9 & G10 ---
  if (/^site\/data\/(?:frontier-exercise-hints\.js|frontier-figure-tamil\.js|textbook-tamil-formula-labels\.js)$/.test(file) && !change.binary) {
    return {
      ruleId: 'integration-shared-tamil-hints',
      tier: 'Integration',
      domains: ['smoke', 'pages', ...ALL_G9, 'g9-all', ...ALL_G10, 'g10-all', 'shared-ui', 'shared-math', 'shared-diagrams'],
      reason: 'Shared bilingual Tamil label, hint, or figure-caption overlay consumed by both Grade 9 and Grade 10.',
      transitiveConsumers: ['site/assets/student-records.js', 'g9-all', 'g10-all'],
    };
  }

  // --- Shared site/ assets ALSO copied into Grade 12 builds (empirically verified in development/g12/build.py!) ---
  if ((G12_COPIED_SITE_ASSETS.has(file) || /^site\/revision\/|^site\/assets\/vendor\/(?:katex|noto-sans-tamil)\//.test(file)) && !change.binary) {
    return {
      ruleId: 'integration-cross-grade-g12-shared',
      tier: 'Integration',
      domains: [
        'smoke', 'pages', 'shared-ui', 'shared-math', 'shared-diagrams',
        ...ALL_G9, 'g9-all', ...ALL_G10, 'g10-all', 'matrix-pilot', 'exam-papers',
        ...G12_ALL_DOMAINS,
      ],
      reason: 'Cross-grade shared module copied directly into the Grade 12 reader by development/g12/build.py: ' + file,
      transitiveConsumers: ['site/index.html', 'development/g12/build.py', 'g9-all', 'g10-all', 'g12-reader', 'g12-socrates'],
    };
  }

  // --- Shared Grade 9/10 navigation, shell, math rendering, diagrams, global CSS ---
  if (/^site\/assets\/(?:app\.js|chapter-hub\.js|discovery\.js|quiet-reader\.js|focus-navigation\.js|ver-glyph\.js|origami\.js|athena\.js|triggle-pwa\.js|living-concepts\.js|phase2-lab\.js|textbook-activities\.js|worked-example-display\.js)$/.test(file) && !change.binary) {
    return {
      ruleId: 'integration-shared-navigation-shell',
      tier: 'Integration',
      domains: ['smoke', 'pages', 'shared-ui', 'shared-math', ...ALL_G9, 'g9-all', ...ALL_G10, 'g10-all', 'cloudflare-release', 'g12-build', 'g12-auth'],
      reason: 'Shared Grade 9/10 navigation, shell, discovery, or concept framework module: ' + file,
      transitiveConsumers: ['site/index.html', 'build_student_release.cjs[common]', 'test_curriculum_ui.cjs', 'test_home_entry.py', 'test_cloudflare_release_browser.cjs'],
    };
  }
  if (/^site\/assets\/(?:math-notation\.js|math-typesetting\.css)$/.test(file) && !change.binary) {
    return {
      ruleId: 'integration-shared-math-rendering',
      tier: 'Integration',
      domains: ['smoke', 'pages', 'shared-math', 'shared-ui', ...ALL_G9, 'g9-all', ...ALL_G10, 'g10-all'],
      reason: 'Shared KaTeX/MathML mathematical typesetting engine or stylesheet: ' + file,
      transitiveConsumers: ['site/index.html', 'build_student_release.cjs[lesson]', 'g9-all', 'g10-all'],
    };
  }
  if (/^site\/assets\/(?:diagramguard\.js|diagramguard\.css|diagramguard-coordinate-plot\.js|g10-ch4-diagramguard\.js|diagrams\.js|concept-figures\.js)$/.test(file) && !change.binary) {
    return {
      ruleId: 'integration-shared-diagrams',
      tier: 'Integration',
      domains: ['smoke', 'pages', 'shared-diagrams', 'shared-ui', ...DIAGRAMGUARD_CHAPTERS, 'g9-all', 'g10-all'],
      reason: 'Shared SVG/Canvas DiagramGuard or coordinate-plotting engine: ' + file,
      transitiveConsumers: ['test_diagramguard_browser.cjs', 'test_diagramguard_browser.cjs --webkit'],
    };
  }
  if (/^site\/assets\/(?:app\.css|discovery\.css|chapter-hub\.css|home-studio\.css|math-first\.css|paper-indigo\.css|bond-light\.css|origami\.css|study-ui-parity\.css|zen-reader\.css|ver-glyph\.css|triggle-pwa\.css|living-concepts\.css|quiet-reader\.css|reader-pin\.css|focus-navigation\.css)$/.test(file) && !change.binary) {
    const domains = ['smoke', 'pages', 'shared-ui', 'shared-math', 'shared-diagrams', ...ALL_G9, 'g9-all', ...ALL_G10, 'g10-all'];
    if (file === 'site/assets/home-studio.css' || file === 'site/assets/discovery.css' || file === 'site/assets/app.css') {
      domains.push('cloudflare-release', 'g12-build', 'g12-auth');
    }
    return {
      ruleId: 'integration-shared-css',
      tier: 'Integration',
      domains,
      reason: 'Shared global or reader stylesheet affecting layout, CHROMA contrast, and mobile touch targets: ' + file,
      transitiveConsumers: ['build_student_release.cjs[styles/reader]', 'test_chroma_browser.cjs', 'test_zen_study_parity_browser.cjs'],
    };
  }

  // --- Exam papers & ECHO ---
  if (/^(?:site\/exam-papers\/|docs\/exam-intelligence\/|tools\/echo\/)/.test(file)) {
    return {
      ruleId: 'precision-exam-papers-echo',
      tier: 'Precision',
      domains: ['smoke', 'pages', 'exam-papers', 'g12-exam', 'g12-build', 'g12-auth', 'g12-all', 'cloudflare-release'],
      reason: 'Public exam paper archive, ECHO reference index, or Grade 12 exam intelligence.',
      transitiveConsumers: ['development/g12/build.py', 'site/tools/adapt_cloudflare_release.py', 'test_exam_papers_browser.cjs', 'test_echo_browser.cjs'],
    };
  }

  // --- Grade 12 Chapter-specific mathematical content ---
  const g12Ch = detectG12Chapter(file);
  if (g12Ch && !change.binary) {
    const isExamples = file.includes('_examples.py') || file.includes('g12-euclid-examples');
    const domains = ['smoke', 'pages', g12Ch, 'g12-all', 'g12-auth', 'g12-build', 'g12-offline', 'g12-infinity', 'g12-socrates'];
    if (isExamples) domains.push('g12-examples');
    return {
      ruleId: 'precision-g12-chapter-math',
      tier: 'Precision',
      domains,
      reason: 'Grade 12 Chapter ' + g12Ch.slice(6) + ' edition2025 mathematical solution/content; verify chapter SymPy math + browser, INFINITY WebKit, SOCRATES preflight, auth, offline, and Pages isolation.',
      transitiveConsumers: ['development/g12/build.py', 'g12-stage', g12Ch, 'g12-socrates'],
    };
  }
  // Grade 12 cross-chapter reader / INFINITY / PRISM Fusion / SOCRATES JS/CSS
  if (/^development\/g12\/(?:web\/|infinity\/|prism_fusion\/|socrates\/|independent-practice\/|revision\/|edition2025\/(?:guru\.py|glossary\.json|ch2_glossary\.json|ch1_detail\.json|ch1_equations\.py|legacy\.py|systems\.py|mcq\.py)|exam-papers\/)/.test(file) && !change.binary) {
    const domains = ['smoke', 'pages', ...G12_ALL_DOMAINS];
    return {
      ruleId: 'precision-g12-reader-subsystem',
      tier: 'Precision',
      domains,
      reason: 'Grade 12 reader UI, INFINITY, PRISM Fusion, SOCRATES, or cross-chapter content; run complete Grade 12 verification while skipping unrelated G9/G10 chapter suites.',
      transitiveConsumers: ['development/g12/build.py', 'g12-preview'],
    };
  }
  if (/^(?:docs\/curriculum\/grade-12\/|docs\/infinity\/|site\/data\/textbook-fidelity\/g12-)/.test(file) && !change.binary) {
    return {
      ruleId: 'precision-g12-curriculum-evidence',
      tier: 'Precision',
      domains: ['smoke', 'pages', ...G12_ALL_DOMAINS],
      reason: 'Grade 12 curriculum ledger, INFINITY metadata, or textbook-fidelity source evidence.',
      transitiveConsumers: ['development/g12/audit_sources.py', 'development/g12/infinity/test_content.py'],
    };
  }

  // --- Registered chapter-specific test file edits ---
  // Modifying a registered test file MUST always execute that exact test plus its owning domain.
  // Modifying a shared/unregistered test helper or security test escalates to Fortress above.
  if (testsByScriptPath.has(file) && !change.binary) {
    const matching = testsByScriptPath.get(file);
    const hasSecurity = matching.some(entry => entry.securityRelevant);
    const hasShared = matching.some(entry => entry.domains.some(d => ['shared-ui', 'shared-math', 'shared-diagrams', 'smoke', 'pages', 'shared-all'].includes(d)));
    if (hasSecurity) {
      return {
        ruleId: 'fortress-security-test-edit',
        tier: 'Fortress',
        domains: [],
        unresolved: 'Security-relevant test definition modified: ' + file,
        transitiveConsumers: matching.map(m => m.id),
      };
    }
    const domains = new Set(['smoke', 'pages']);
    for (const entry of matching) {
      for (const d of entry.domains) domains.add(d);
    }
    return {
      ruleId: hasShared ? 'integration-shared-test-edit' : 'precision-scoped-test-edit',
      tier: hasShared ? 'Integration' : 'Precision',
      domains: [...domains],
      explicitTaskIds: matching.map(m => m.id),
      reason: 'Registered test definition modified; execute the modified test(s) and owning domain(s).',
      transitiveConsumers: matching.map(m => m.id),
    };
  }

  // --- Anything unmapped fails closed to Fortress ---
  return {
    ruleId: 'fortress-unmapped',
    tier: 'Fortress',
    domains: [],
    unresolved: 'No audited V2 dependency mapping: ' + file,
    transitiveConsumers: ['fail-closed-fortress'],
  };
}

function detectG9Chapter(file) {
  if (/^site\/(?:assets\/(?:set-language-journey\.js|set-venn-figures\.js)|data\/(?:set-language-path\.js|g9-textbook-activities\.js|textbook-exercises\/g9-ch1-|textbook-examples\/g9-ch1|why-step-g9-ex1-))/.test(file)) return 'g9-ch1';
  if (/^site\/(?:assets\/(?:real-numbers-journey\.js|real-numbers-foundations\.js|real-number-line\.js)|data\/(?:real-numbers\/|textbook-examples\/g9-ch2))/.test(file)) return 'g9-ch2';
  if (/^site\/(?:assets\/g9-algebra-concepts\.(?:js|css)|data\/(?:g9-algebra-chapter\.js|textbook-exercises\/g9-ch3-|textbook-examples\/g9-ch3|why-step-g9-(?:ex3-|ch3-)))/.test(file)) return 'g9-ch3';
  if (/^site\/(?:assets\/g9-geometry-constructions\.js|data\/(?:g9-geometry-concepts\.js|textbook-exercises\/g9-ch4-|textbook-examples\/g9-ch4))/.test(file)) return 'g9-ch4';
  if (/^site\/(?:assets\/g9-ch5-coordinate-figures\.js|data\/(?:g9-coordinates-concepts\.js|g9-ch5-distance-concept\.js|textbook-exercises\/g9-ch5-|textbook-examples\/g9-ch5|why-step-g9-ch5-))/.test(file)) return 'g9-ch5';
  if (/^site\/data\/(?:g9-trigonometry-concepts\.js|textbook-exercises\/g9-ch6-|textbook-examples\/g9-ch6)/.test(file)) return 'g9-ch6';
  if (/^site\/(?:assets\/(?:g9-mensuration-concepts\.css|g9-mensuration-remaining\.js)|data\/(?:g9-mensuration-chapter\.js|g9-mensuration-remaining\.js|textbook-exercises\/g9-ch7-|textbook-examples\/g9-ch7))/.test(file)) return 'g9-ch7';
  if (/^site\/(?:assets\/(?:g9-statistics-concepts\.(?:js|css)|g9-ch8-practice-figure\.js)|data\/(?:g9-statistics-concepts\.js|textbook-exercises\/g9-ch8-|textbook-examples\/g9-ch8))/.test(file)) return 'g9-ch8';
  if (/^site\/(?:assets\/(?:g9-probability-concepts\.(?:js|css)|probability-spinner\.js)|data\/(?:g9-probability-chapter\.js|textbook-exercises\/g9-ch9-|textbook-examples\/g9-ch9))/.test(file)) return 'g9-ch9';
  const docBatch = /^docs\/curriculum\/grade-9\/(?:batches\/g9-ch([1-9])|tests\/ex([1-9])-|chapters\/ch([1-9]))/.exec(file);
  if (docBatch) return 'g9-ch' + (docBatch[1] || docBatch[2] || docBatch[3]);
  const fidelity = /^site\/data\/textbook-fidelity\/g9-ch([1-9])/.exec(file);
  if (fidelity) return 'g9-ch' + fidelity[1];
  return null;
}

function detectG10Chapter(file) {
  if (/^site\/data\/(?:class-10-chapter-1\.js|class-10-ex1-1-2025\.js|g10-relations-concepts\.js|math-layout\/g10-ch1-|textbook-exercises\/g10-ch1-|textbook-examples\/g10-ch1)/.test(file)) return 'g10-ch1';
  if (/^site\/(?:assets\/g10-ch2-|data\/(?:g10-ch2-|g10-frontier-numbers-hints\.js|textbook-exercises\/g10-ch2-|textbook-examples\/g10-ch2|why-step-g10-ex2-))/.test(file)) return 'g10-ch2';
  if (/^site\/(?:assets\/g10-ch3-|data\/(?:g10-ch3-|g10-frontier-algebra-hints\.js|textbook-exercises\/g10-ch3-|textbook-examples\/g10-ch3))/.test(file)) return 'g10-ch3';
  if (/^site\/(?:assets\/g10-ch4-|data\/(?:g10-ch4-|g10-frontier-geometry-hints\.js|textbook-exercises\/(?:g10-ch4-|g10-geometry-)|textbook-examples\/g10-ch4))/.test(file)) return 'g10-ch4';
  if (/^site\/(?:assets\/g10-ch5-|data\/(?:g10-ch5-|g10-frontier-coordinate-hints\.js|textbook-exercises\/g10-ch5-|textbook-examples\/g10-ch5))/.test(file)) return 'g10-ch5';
  if (/^site\/(?:assets\/g10-ch6-|data\/(?:g10-ch6-|g10-frontier-trig-hints\.js|textbook-exercises\/g10-ch6-|textbook-examples\/g10-ch6))/.test(file)) return 'g10-ch6';
  if (/^site\/(?:assets\/g10-ch7-|data\/(?:g10-ch7-|g10-frontier-mensuration-hints\.js|textbook-exercises\/g10-ch7-|textbook-examples\/g10-ch7))/.test(file)) return 'g10-ch7';
  if (/^site\/(?:assets\/g10-ch8-|data\/(?:g10-ch8-|g10-frontier-statistics-hints\.js|textbook-exercises\/g10-ch8-|textbook-examples\/g10-ch8))/.test(file)) return 'g10-ch8';
  const docBatch = /^docs\/curriculum\/grade-10\/(?:batches\/g10-ch([1-8])|chapters\/ch([1-8]))/.exec(file);
  if (docBatch) return 'g10-ch' + (docBatch[1] || docBatch[2]);
  const fidelity = /^site\/data\/textbook-fidelity\/g10-ch([1-8])/.exec(file);
  if (fidelity) return 'g10-ch' + fidelity[1];
  return null;
}

function detectG12Chapter(file) {
  const m = /^development\/g12\/edition2025\/ch(1[0-2]|[1-9])_(?:ex|examples)/.exec(file);
  if (m) return 'g12-ch' + m[1];
  if (/^development\/g12\/edition2025\/(?:legacy|systems|mcq|ch1_equations)\.py$|^development\/g12\/edition2025\/ch1_detail\.json$/.test(file)) return 'g12-ch1';
  if (/^development\/g12\/edition2025\/ch2_glossary\.json$/.test(file)) return 'g12-ch2';
  return null;
}

function classifyV2(changes, options = {}) {
  const {base = null, candidate = null, readFile = null, textbookProof = null, mode = 'web', fallback = null, event = 'pull_request'} = options;
  const domains = new Set(['smoke', 'security']);
  const explicitTaskIds = new Set();
  const proof = [];
  const reasons = new Set();
  const unresolved = new Set();
  let tier = 'Express';

  for (const entry of inventory) {
    if (!entry.audited) unresolved.add('Registered test requires an explicit current command/source audit: ' + entry.id);
  }
  if (fallback) unresolved.add(fallback);
  if (!Array.isArray(changes) || !changes.length) {
    unresolved.add('No changed paths to classify');
  } else if (changes.length > MAX_SCOPED_FILES) {
    unresolved.add('Diff exceeds safe scoped threshold (' + changes.length + ' > ' + MAX_SCOPED_FILES + ' files)');
  }

  for (const change of (changes || [])) {
    for (const file of change.paths) {
      // Supplement manually audited domains with observed literal input edges.
      // This only adds checks: unknown paths still take their Fortress route.
      for (const id of sourceEvidence.consumersFor(file)) explicitTaskIds.add(id);
      if (!['A', 'M'].includes(change.status) || change.toMode !== '100644' ||
          (change.status === 'M' && change.fromMode !== change.toMode)) {
        unresolved.add('File deletion, rename, copy, or mode change requires Fortress: ' + file);
      }
      const res = classifySingleFile(change, file, {base, candidate, readFile, textbookProof, changes});
      tier = maxTier(tier, res.tier);
      for (const d of (res.domains || [])) domains.add(d);
      for (const id of (res.explicitTaskIds || [])) explicitTaskIds.add(id);
      if (res.unresolved) unresolved.add(res.unresolved);
      if (res.reason) reasons.add(res.reason);
      proof.push({
        file,
        ruleId: res.ruleId,
        tier: res.tier,
        domains: res.domains || [],
        transitiveConsumers: res.transitiveConsumers || [],
        unresolved: res.unresolved || null,
      });
    }
  }

  // On push to main, ALWAYS keep pages-staged so deploy.yml and cloudflare-direct.yml
  // always receive a freshly staged, manifest-verified GitHub Pages artifact.
  if (event === 'push') domains.add('pages');
  // If any non-doc runtime file changed, always ensure pages-staged is included.
  if (tier !== 'Express' || domains.has('g12-build') || domains.has('shared-ui') || domains.has('android')) {
    domains.add('pages');
  }

  // If any g12-* domain is active (except pure exam-papers static check without G12),
  // ensure g12-stage and g12-auth remain mandatory whenever g12-preview tests run.
  const hasG12 = [...domains].some(d => d.startsWith('g12-') || d === 'cloudflare-release') ||
    [...explicitTaskIds].some(id => inventoryById.get(id)?.domains.some(d => d.startsWith('g12-') || d === 'cloudflare-release'));
  if (hasG12) {
    domains.add('g12-build');
    domains.add('g12-auth');
  }

  // If multiple distinct chapters across G9/G10 are touched simultaneously, escalate to Integration.
  const g9ChaptersTouched = [...domains].filter(d => /^g9-ch\d+$/.test(d));
  const g10ChaptersTouched = [...domains].filter(d => /^g10-ch\d+$/.test(d));
  if (tier === 'Precision' && ((g9ChaptersTouched.length > 0 && g10ChaptersTouched.length > 0) ||
      g9ChaptersTouched.length > 2 || g10ChaptersTouched.length > 2)) {
    tier = 'Integration';
    reasons.add('Multiple chapters/grades modified simultaneously; escalated to Integration.');
  }

  if (unresolved.size) {
    tier = 'Fortress';
    for (const u of unresolved) reasons.add(u);
  }
  if (mode === 'android') {
    tier = 'Release';
    domains.add('android');
  }

  // Unreviewed command/source changes already force the complete inventory.
  const docsOnly = tier === 'Express' && proof.length > 0 && proof.every(p => p.ruleId === 'express-docs-only');
  const shouldRender = Boolean(fallback) || event === 'workflow_dispatch' || event === 'local' ||
    domains.has('media-render');

  const selectedEntries = [];
  const exclusions = [];

  for (const entry of inventory) {
    // socrates-preflight (single targeted runner) is replaced by full shards except in single-file socrates strategy.
    if (entry.id === 'socrates-preflight') {
      exclusions.push({
        id: entry.id,
        category: 'superseded-by-shards',
        reason: 'Executed via parallel socrates-preflight shards unless isolated SOCRATES data-only strategy applies.',
        taskDomains: entry.domains,
      });
      continue;
    }
    if (entry.id === 'bash site/tools/ci/tasks.sh trace-render' && !shouldRender) {
      exclusions.push({
        id: entry.id,
        category: 'no-matching-dependency',
        reason: 'No TRACE video-factory input changed.',
        taskDomains: entry.domains,
      });
      continue;
    }

    const forceAll = tier === 'Fortress' || tier === 'Release';
    const matchesDomain = entry.domains.some(d => domains.has(d)) ||
      entry.domains.includes('shared-all') ||
      explicitTaskIds.has(entry.id);

    if (forceAll || matchesDomain) {
      selectedEntries.push(entry);
    } else {
      exclusions.push({
        id: entry.id,
        category: 'dependency-disjoint',
        reason: 'Disjoint from active V2 domains [' + [...domains].sort().join(', ') + ']; task covers [' + entry.domains.join(', ') + '] (grades: ' + entry.gradeCoverage.join(',') + ').',
        taskDomains: entry.domains,
      });
    }
  }

  // Ensure pages-staged is always present when pages domain is active (invariant check).
  const ids = selectedEntries.map(e => e.id);
  const selectedTasks = tasks.filter(t => ids.includes(t.id));

  return {
    version: 2,
    tier,
    docsOnly,
    domains: [...domains].sort(),
    reasons: [...reasons],
    unresolved: [...unresolved],
    proof,
    explicitTaskIds: [...explicitTaskIds].sort(),
    ids,
    selectedTasks,
    exclusions,
    hasG12: selectedTasks.some(t => t.group === 'g12-preview'),
    hasBrowser: selectedTasks.some(t => t.group === 'browser'),
  };
}

const graphDigest = createHash('sha256')
  .update(inventoryDigest)
  .update(sourceEvidence.digest)
  .update(fs.readFileSync(__filename))
  .digest('hex');

module.exports = {
  TIERS,
  DIAGRAMGUARD_CHAPTERS,
  G12_COPIED_SITE_ASSETS,
  classifyV2,
  detectG9Chapter,
  detectG10Chapter,
  detectG12Chapter,
  indexCacheQueryOnly,
  serviceWorkerCacheRevisionOnly,
  graphDigest,
};
