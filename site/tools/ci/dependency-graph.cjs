'use strict';

// HYPERDRIVE LEAN Conservative Dependency Graph & Execution Strategy Engine.
// Maps changed repository paths (with static content proofs where applicable)
// into three clear, fail-closed execution strategies:
//   1. quick-edit  (1–3 min)  — positively identified low-risk docs, metadata,
//                               branding/icons, isolated cosmetic CSS, or
//                               proven cache-revision-only bumps.
//   2. targeted    (3–8 min)  — individual Grade 10/12 chapters, teacher
//                               corrections, solutions, worked examples, MCQs,
//                               localized UI, exam archive, or Android-only.
//   3. full        (complete) — core architecture, shared math/diagram engines,
//                               auth/access control, security policies, CI/CD,
//                               lockfiles, deletions/renames, >50 files, or any
//                               unknown/unclassifiable change (fail closed).

const {createHash} = require('node:crypto');
const fs = require('node:fs');
const {tasks} = require('./registry.cjs');
const {ALL_G10, ALL_G12, inventory, inventoryById, inventoryDigest, sourceEvidence} = require('./inventory.cjs');
const {classifyPrecision, chapterLiterals, impact} = require('./precision.cjs');
const {dataPath} = require('./socrates-scope.cjs');
const {sourceChapter, validTextbookProof} = require('./textbook-scope.cjs');

const STRATEGIES = ['quick-edit', 'targeted', 'full'];
const strategyRank = strategy => STRATEGIES.indexOf(strategy);
const maxStrategy = (a, b) => STRATEGIES[Math.max(strategyRank(a), strategyRank(b))];

const DIFFICULTY_PATH = 'development/g12/edition2025/difficulty.json';
const MAX_SCOPED_FILES = 50;

// G10 chapters known to be covered by DiagramGuard Chromium & WebKit suites.
const DIAGRAMGUARD_CHAPTERS = new Set([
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

// Isolated cosmetic stylesheets that cannot alter math rendering, auth, or JS runtime.
const COSMETIC_STYLESHEETS = new Set([
  'site/assets/paper-indigo.css',
  'site/assets/bond-light.css',
  'site/assets/home-studio.css',
  'site/assets/discovery.css',
  'site/assets/chapter-hub.css',
  'site/assets/quiet-reader.css',
  'site/assets/reader-pin.css',
  'site/assets/ver-glyph.css',
  'site/assets/origami.css',
  'site/assets/living-concepts.css',
  'site/assets/focus-navigation.css',
]);

// Operational/curriculum/source-evidence doc trees that are NEVER cosmetic docs.
const OPERATIONAL_DOC_PATTERN = /^(?:AGENTS\.md|docs\/(?:curriculum\/|exam-intelligence\/|aegis\/|infinity\/|trace\/|audit\/|reference-library\/))/;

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
  const match = /(?:^|\s)((?:site\/tools|development\/g12|tools\/|docs\/exam-intelligence\/)[A-Za-z0-9_./-]+\.(?:cjs|mjs|py|sh))/.exec(entry.command);
  if (!match) continue;
  const scriptPath = match[1];
  if (!testsByScriptPath.has(scriptPath)) testsByScriptPath.set(scriptPath, []);
  testsByScriptPath.get(scriptPath).push(entry);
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
  const m = /^development\/g12\/edition2025\/ch(1[0-2]|[1-9])_(examples|ex(\d+)_(\d+)(?:_to_(\d+)_(\d+))?)\.py$/.exec(file);
  if (m) {
    const chapter = Number(m[1]);
    if (m[2] === 'examples') return 'g12-ch' + chapter;
    const counts = [0, 0, 0, 7, 6, 5, 10, 10, 8, 10, 10, 6, 3];
    const grouped = ['ex2_1_to_2_4', 'ex2_5_to_2_7', 'ex2_8_to_2_9'];
    if ((chapter === 2 && grouped.includes(m[2])) ||
        (!m[5] && m[1] === m[3] && /^[1-9]\d?$/.test(m[4]) && Number(m[4]) <= counts[chapter])) return 'g12-ch' + chapter;
  }
  if (/^development\/g12\/edition2025\/(?:(?:legacy|systems|mcq|mcq_checks|neon_ch1|ch1_(?:equations|homogeneous|review|supplement))\.py|ch1_detail\.json)$/.test(file)) return 'g12-ch1';
  if (/^development\/g12\/edition2025\/(?:ch2_(?:glossary|inventory)\.json|(?:complex_(?:conditions|exam|reasoning)|guru_complex)\.py)$/.test(file)) return 'g12-ch2';
  return null;
}

function classifySingleFile(change, file, ctx) {
  const {base, candidate, readFile, textbookProof} = ctx;
  const semantic = classifyPrecision(change, file, ctx, inventory);
  if (semantic) return semantic;

  // =========================================================================
  // 1. HARD FULL VALIDATION — CI/CD, security, auth, core architecture,
  //    shared math/diagram engines, video feature-flag, global metadata
  // =========================================================================
  if (/^(?:\.github\/|site\/tools\/ci\/|package(?:-lock)?\.json$|teacher-review\/)/.test(file)) {
    return {
      ruleId: 'full-ci-security-deps',
      strategy: 'full',
      domains: ['security'],
      unresolved: 'CI/CD infrastructure, package lockfile, or Firestore security rules: ' + file,
      transitiveConsumers: ['all-ci-lanes', 'release-gate'],
    };
  }
  if (/^site\/tools\/(?:build_student_release\.cjs|student_service_worker\.js|adapt_cloudflare_release\.py|fresh_client\.js|fresh_worker\.js|run_browser_shard\.cjs|curriculum_bulk\.cjs|validate_curriculum\.cjs|check_site\.cjs|dashboard_test_support\.cjs|build_project_status\.cjs|build_curriculum_sync\.cjs|grade12_search_pages\.cjs|concept_mobile_qa\.cjs|vault\/)/.test(file)) {
    return {
      ruleId: 'full-release-build-tooling',
      strategy: 'full',
      domains: ['pages', 'security'],
      unresolved: 'Shared build, vault, release, sync, or browser test-harness infrastructure: ' + file,
      transitiveConsumers: ['pages-staged', 'g12-staged', 'all-browser-lanes'],
    };
  }
  if (/^development\/g12\/(?:build\.py|review_gate\.py|review_registry\.json|review\.(?:js|css|sql)|seal\.mjs|test_review\.mjs|cloudflare_worker\.js|cloudflare_routes\.json|production\.env|service-worker\.template|test_auth_security\.mjs|socrates_inventory\.py|socrates_preflight\.py|difficulty\.py|content\.py)$/.test(file)) {
    return {
      ruleId: 'full-g12-core-security',
      strategy: 'full',
      domains: ['g12-auth', 'g12-build'],
      unresolved: 'Grade 12 build pipeline, Cloudflare auth worker, review gate, production access policy, or preflight core: ' + file,
      transitiveConsumers: ['g12-staged', 'g12-auth', 'cloudflare-direct'],
    };
  }
  if (/^(?:site\/data\/curriculum\.js$|site\/data\/curriculum\.schema\.json$|site\/data\/problem-difficulty\.js$|site\/data\/class-10\.js$|site\/assets\/student-records\.js$)/.test(file)) {
    return {
      ruleId: 'full-global-curriculum',
      strategy: 'full',
      domains: [],
      unresolved: 'Global curriculum registry, Class 10 core data, difficulty metadata, or student-record transformer: ' + file,
      transitiveConsumers: ['g10-all', 'g12-all', 'pages-staged', 'android'],
    };
  }
  if (/^site\/assets\/(?:app\.js|chapter-hub\.js|discovery\.js|focus-navigation\.js|triggle-pwa\.js|living-concepts\.js|phase2-lab\.js|textbook-activities\.js|media-language-policy\.js|visual-lessons\.js|android-bridge\.js|android-release-policy\.js|curriculum-sync\.js)$/.test(file)) {
    return {
      ruleId: 'full-core-runtime-shell',
      strategy: 'full',
      domains: [],
      unresolved: 'Core application shell, navigation, PWA, feature-flag, or cross-platform runtime module: ' + file,
      transitiveConsumers: ['site/index.html', 'pages-staged', 'g10-all', 'cloudflare-release'],
    };
  }
  if (/^site\/assets\/(?:math-notation\.js|math-typesetting\.css|diagramguard\.js|diagramguard\.css|diagramguard-coordinate-plot\.js|g10-ch4-diagramguard\.js|diagrams\.js|concept-figures\.js)$/.test(file)) {
    return {
      ruleId: 'full-shared-math-diagram-engine',
      strategy: 'full',
      domains: [],
      unresolved: 'Shared mathematical typesetting (KaTeX/MathML) or DiagramGuard rendering engine: ' + file,
      transitiveConsumers: ['g10-all', 'shared-math', 'shared-diagrams'],
    };
  }
  if (G12_COPIED_SITE_ASSETS.has(file) || /^site\/revision\/|^site\/assets\/vendor\/(?:katex|noto-sans-tamil)\//.test(file)) {
    return {
      ruleId: 'full-cross-grade-shared-asset',
      strategy: 'full',
      domains: [],
      unresolved: 'Cross-grade shared module, KaTeX/Tamil font vendor asset, or Grade 12-copied asset: ' + file,
      transitiveConsumers: ['site/index.html', 'development/g12/build.py', 'g10-all', 'g12-reader'],
    };
  }
  if (file === 'site/teacher-review.html' || file === 'teacher-review.html' ||
      file === 'site/data/teacher-portal-config.js' ||
      /^site\/assets\/teacher-/.test(file) ||
      /^site\/dashboard\/|^dashboard\//.test(file)) {
    return {
      ruleId: 'full-teacher-security-boundary',
      strategy: 'full',
      domains: ['teacher-portal', 'security'],
      unresolved: 'Teacher portal or public/private dashboard security boundary: ' + file,
      transitiveConsumers: ['teacher-portal', 'security'],
    };
  }
  if (/^(?:site\/videos\/|site\/assets\/video-posters\/|site\/data\/video-lessons\.json$|site\/data\/video-production-plan\.json$|site\/data\/video-showcase-catalog\.js$|site\/assets\/video-showcase\.|site\/video-lessons\/|site\/video-factory\/|site\/tools\/trace_video_)/.test(file)) {
    return {
      ruleId: 'full-video-hold-boundary',
      strategy: 'full',
      domains: ['media'],
      unresolved: 'Video hold policy, media manifest, or preserved video factory asset: ' + file,
      transitiveConsumers: ['test_video_coming_soon.cjs'],
    };
  }

  // =========================================================================
  // 2. QUICK EDIT (1–3 min) — positively identified low-risk changes ONLY
  // =========================================================================
  if (!change.binary && /\.(?:md|txt)$/.test(file)) {
    const consumers = sourceEvidence.documentConsumers(file);
    if (OPERATIONAL_DOC_PATTERN.test(file) || consumers.length || sourceEvidence.unavailable.length) {
      return {
        ruleId: 'full-operational-or-consumed-doc',
        strategy: 'full',
        domains: [],
        unresolved: 'Document is operational/curriculum evidence or has a registered test consumer: ' + file,
        transitiveConsumers: consumers.length ? consumers : ['fail-closed-document-audit'],
      };
    }
    return {
      ruleId: 'quick-docs-only',
      strategy: 'quick-edit',
      domains: ['smoke'],
      reason: 'Non-runtime documentation with zero detected registered test consumers.',
      transitiveConsumers: ['prose-docs-only'],
    };
  }
  if ((file === 'site/data/project-status.json' || file === 'site/data/deployment-status.json') && !change.binary) {
    return {
      ruleId: 'quick-status-metadata',
      strategy: 'quick-edit',
      domains: ['smoke'],
      reason: 'Generated public status JSON projection; verified by test_project_status.cjs and site integrity checks.',
      transitiveConsumers: ['test_project_status.cjs'],
    };
  }
  if ((file === 'site/privacy.html' || file === 'site/error.html') && !change.binary) {
    return {
      ruleId: 'quick-static-info-page',
      strategy: 'quick-edit',
      domains: ['smoke', 'smoke-browser', 'android'],
      reason: 'Standalone privacy/error page verified by site checks, Android Launchpad check, and browser smoke.',
      transitiveConsumers: ['check_site.cjs', 'test_launchpad_android.cjs'],
    };
  }
  if (/^site\/assets\/(?:social-share-card\.jpg|home-studio(?:-mobile)?\.webp)$/.test(file) ||
      /^site\/icons\/[\w.-]+\.svg$/.test(file)) {
    return {
      ruleId: 'quick-branding-icon-asset',
      strategy: 'quick-edit',
      domains: ['smoke', 'smoke-browser', 'visual-smoke'],
      reason: 'Minor branding image or SVG icon verified by site integrity and visual smoke (CHROMA/VER glyph/SEO).',
      transitiveConsumers: ['test_ver_glyph_browser.cjs', 'test_lighthouse_seo.cjs'],
    };
  }
  if (COSMETIC_STYLESHEETS.has(file) && !change.binary) {
    return {
      ruleId: 'quick-cosmetic-css',
      strategy: 'quick-edit',
      domains: ['smoke', 'smoke-browser', 'visual-smoke'],
      reason: 'Isolated cosmetic/theme stylesheet; verified by syntax, Grade 9 retirement guard, and visual smoke (CHROMA/theme/glyph/SEO).',
      transitiveConsumers: ['test_chroma_browser.cjs', 'test_paper_indigo_theme_browser.cjs', 'test_ver_glyph_browser.cjs'],
    };
  }
  if (file === 'site/index.html' && !change.binary) {
    const before = readBlobSafe(readFile, base, file);
    const after = readBlobSafe(readFile, candidate, file);
    if (indexCacheQueryOnly(before, after)) {
      return {
        ruleId: 'quick-index-cache-query-only',
        strategy: 'quick-edit',
        domains: ['smoke', 'smoke-browser', 'pages'],
        reason: 'Proven ?v= query-string cache-busting update only in site/index.html.',
        transitiveConsumers: ['check_site.cjs', 'test_project_status.cjs', 'pages-staged'],
      };
    }
    return {
      ruleId: 'full-index-shell-semantic',
      strategy: 'full',
      domains: [],
      unresolved: 'Semantic change to site/index.html entry shell requires Full validation: ' + file,
      transitiveConsumers: ['build_student_release.cjs', 'test_curriculum_ui.cjs', 'test_home_entry.py'],
    };
  }
  if (file === 'site/service-worker.js' && !change.binary) {
    const before = readBlobSafe(readFile, base, file);
    const after = readBlobSafe(readFile, candidate, file);
    if (serviceWorkerCacheRevisionOnly(before, after)) {
      return {
        ruleId: 'quick-sw-cache-revision-only',
        strategy: 'quick-edit',
        domains: ['smoke', 'smoke-browser', 'pages'],
        explicitTaskIds: ['node site/tools/test_launchguard_migration_browser.cjs'],
        reason: 'Proven CACHE constant revision bump only in site/service-worker.js; verify staged offline SW and migration.',
        transitiveConsumers: ['pages-staged', 'test_launchguard_migration_browser.cjs', 'check_site.cjs'],
      };
    }
    return {
      ruleId: 'full-sw-semantic',
      strategy: 'full',
      domains: [],
      unresolved: 'Semantic service-worker modification (beyond CACHE revision bump): ' + file,
      transitiveConsumers: ['offline-cache', 'pages-staged', 'cloudflare-release'],
    };
  }

  // =========================================================================
  // 3. TARGETED VALIDATION (3–8 min) — chapters, teacher corrections,
  //    solutions, worked examples, MCQs, localized UI, exam archive, Android
  // =========================================================================

  // Grade 10 chapter-isolated content, exercises, concepts, labs, worked examples
  const g10Ch = detectG10Chapter(file);
  if (g10Ch && !change.binary) {
    const isWorkedExample = file.includes('textbook-examples/');
    const domains = ['smoke', 'smoke-browser', 'shared-math-unit', g10Ch];
    const explicitTaskIds = isWorkedExample
      ? ['node site/tools/test_g10_worked_examples.cjs', 'node site/tools/test_g10_worked_examples_browser.cjs']
      : [];
    return {
      ruleId: 'targeted-g10-chapter',
      strategy: 'targeted',
      domains,
      explicitTaskIds,
      g10Chapter: g10Ch,
      reason: 'Isolated Grade 10 Chapter ' + g10Ch.slice(6) + ' content/concepts/exercises; runs affected chapter math, bilingual, KaTeX, and browser checks without unaffected chapters.',
      transitiveConsumers: [g10Ch, 'shared-math-unit'],
    };
  }
  if (/^site\/assets\/grade10-(?:ch([1-8])|geometry|recovery)\/.*\.svg$/.test(file)) {
    const m = /^site\/assets\/grade10-(?:ch([1-8])|(geometry)|(recovery))\//.exec(file);
    const ch = m[1] ? 'g10-ch' + m[1] : m[2] ? 'g10-ch4' : 'g10-all';
    const domains = ['smoke', 'smoke-browser', ch, 'shared-diagrams'];
    return {
      ruleId: 'targeted-g10-chapter-svg',
      strategy: 'targeted',
      domains,
      g10Chapter: /^g10-ch\d+$/.test(ch) ? ch : null,
      reason: 'Grade 10 SVG figure asset (' + ch + '); verify chapter tests and DiagramGuard Chromium+WebKit.',
      transitiveConsumers: ['test_diagramguard_browser.cjs', ch],
    };
  }

  // Localized Grade 10 UI / cross-chapter feature overlays
  if (/^(?:site\/assets\/(?:app\.css|zen-reader\.css|study-ui-parity\.css|quiet-reader\.js|ver-glyph\.js|origami\.js|athena\.js|worked-example-display\.js|g10-socrates(?:-visuals|-figure-models)?\.js|g10-socrates\.css|g10-independent-practice\.css|g10-worked-example-.*\.js|why-step-g10\.(?:js|css)|g9-concept-lessons\.(?:js|css))|site\/data\/(?:g10-independent-practice\.js|grade10-coverage\.json|math-layout\/g10-ch2-.*|why-step-g10(?:-coverage)?\.js|frontier-exercise-hints\.js|frontier-figure-tamil\.js|textbook-tamil-formula-labels\.js|textbook-exercises\/g10-frontier-.*\.js))$/.test(file) && !change.binary) {
    const isCss = file.endsWith('.css');
    const isWhy = file.includes('why-step-g10');
    const isSocrates = file.includes('g10-socrates') || file.includes('independent-practice');
    const domains = ['smoke', 'smoke-browser', 'shared-math-unit'];
    const explicitTaskIds = [];
    if (isCss) {
      domains.push('visual-smoke');
      explicitTaskIds.push('node site/tools/test_zen_study_parity_browser.cjs', 'node site/tools/test_quiet_reader_browser.cjs', 'node site/tools/test_sticky_example_layout_browser.cjs');
    } else if (isWhy) {
      explicitTaskIds.push('node site/tools/test_why_step_g10.cjs', 'node site/tools/test_why_step_g10_browser.cjs', 'node site/tools/test_why_step_g10_coverage_browser.cjs');
    } else if (isSocrates) {
      explicitTaskIds.push('node site/tools/test_g10_socrates_visuals.cjs', 'node site/tools/test_g10_socrates_visuals_browser.cjs', 'node site/tools/test_g10_socrates_visuals_browser.cjs --webkit', 'node site/tools/test_g10_independent_practice_browser.cjs', 'node site/tools/test_g10_independent_practice_browser.cjs --webkit');
    } else {
      domains.push('shared-ui', 'g10-all');
    }
    return {
      ruleId: 'targeted-g10-localized-ui',
      strategy: 'targeted',
      domains,
      explicitTaskIds,
      reason: 'Localized Grade 10 UI, hint overlay, or feature module verified by affected suites without Grade 12 or unrelated chapters.',
      transitiveConsumers: ['g10-localized-ui'],
    };
  }

  // Grade 12 canonical SOCRATES overlay data
  if (file === dataPath && !change.binary) {
    return {
      ruleId: 'targeted-g12-socrates-data',
      strategy: 'targeted',
      domains: ['smoke', 'g12-build', 'g12-auth'],
      useScopedSocrates: true,
      reason: 'Canonical Grade 12 SOCRATES overlay data; runs scoped SOCRATES preflight, Grade 12 stage, and auth checks.',
      transitiveConsumers: ['development/g12/socrates_preflight.py', 'development/g12/build.py'],
    };
  }

  // Grade 12 canonical difficulty metadata
  if (file === DIFFICULTY_PATH && !change.binary) {
    return {
      ruleId: 'targeted-g12-difficulty',
      strategy: 'targeted',
      domains: ['smoke', 'g12-build', 'g12-auth', 'g12-infinity', 'g12-all'],
      explicitTaskIds: [
        'python development/g12/test_browser.py "$G12_STAGE"/site/g12-preview "$G12_SCREENSHOTS"',
        'node site/tools/test_g12_exam_browser.cjs',
      ],
      reason: 'Class 12 difficulty labels feed reader, exam filters, and INFINITY; runs affected Grade 12 verification without unrelated chapters.',
      transitiveConsumers: ['development/g12/difficulty.py', 'development/g12/infinity/test_content.py'],
    };
  }

  // Grade 12 chapter-specific mathematics, exercises, MCQs, worked examples
  const g12Ch = detectG12Chapter(file) || (validTextbookProof(textbookProof, ctx.changes) && sourceChapter(file) ? 'g12-ch' + sourceChapter(file) : null);
  if (g12Ch && !change.binary) {
    const chNum = Number(g12Ch.slice(6));
    const result = impact('chapter-math', chNum, inventory);
    if (result && change.status === 'M' && change.binary === false && change.paths.length === 1) {
      if (validTextbookProof(textbookProof, ctx.changes) && sourceChapter(file)) return result;
      const before = readBlobSafe(readFile, base, file), after = readBlobSafe(readFile, candidate, file);
      try {
        if (before && after && before !== after && before.length <= 2097152 && after.length <= 2097152) {
          if (file.endsWith('.py') && chapterLiterals(before, after)) return result;
          if (file.endsWith('.json') && JSON.parse(before) && JSON.parse(after)) return result;
        }
      } catch { /* Unreadable or unparseable chapter input requires Full. */ }
    }
    return {ruleId: 'full-chapter-unproven', strategy: 'full', unresolved: 'Missing chapter proof or dependency: ' + file};
  }

  // Shared reader engines, tests, and unrecognised files under known folders
  // must not inherit a scoped classification from the directory name.
  if (file.startsWith('development/g12/')) {
    return {ruleId: 'full-g12-unproven', strategy: 'full', unresolved: 'Shared or unknown Grade 12 change: ' + file};
  }
  if (/^(?:docs\/curriculum\/grade-12\/|docs\/infinity\/|site\/data\/textbook-fidelity\/g12-)/.test(file) && !change.binary) {
    return {
      ruleId: 'targeted-g12-curriculum-evidence',
      strategy: 'targeted',
      domains: ['smoke', 'g12-build', 'g12-auth', 'g12-all', 'g12-infinity'],
      reason: 'Grade 12 curriculum ledger, INFINITY metadata, or textbook-fidelity source evidence.',
      transitiveConsumers: ['development/g12/audit_sources.py', 'development/g12/infinity/test_content.py'],
    };
  }

  // Exam papers & ECHO (preserves withdrawn Grade 12 404 safeguards + Grade 10 exam reader)
  if (/^(?:site\/exam-papers\/|docs\/exam-intelligence\/|tools\/echo\/)/.test(file)) {
    return {
      ruleId: 'targeted-exam-papers-echo',
      strategy: 'targeted',
      domains: ['smoke', 'smoke-browser', 'exam-papers', 'g12-exam', 'g12-build', 'g12-auth'],
      reason: 'Public exam paper archive, ECHO reference index, or withdrawn Grade 12 exam-paper 404 safeguards.',
      transitiveConsumers: ['test_exam_papers.cjs', 'test_exam_papers_browser.cjs', 'test_g12_exam_browser.cjs', 'test_echo_browser.cjs'],
    };
  }

  // Android-only packaging & Capacitor config
  if (/^(?:android\/|capacitor\.config\.json$|tools\/(?:build_android_web\.cjs|test_launchpad_android\.cjs|test_launchpad_e2e_browser\.cjs|verify_android_package\.cjs|generate_android_assets\.py|gradle-mirror\.init\.gradle)$)/.test(file)) {
    return {
      ruleId: 'targeted-android-only',
      strategy: 'targeted',
      domains: ['smoke', 'android'],
      reason: 'Android-only packaging/Capacitor/Gradle/Launchpad change; verified by Launchpad Android and sync suite.',
      transitiveConsumers: ['tools/test_launchpad_android.cjs', '.github/workflows/android-build.yml'],
    };
  }

  // Registered test file edits: security tests -> Full; chapter/domain tests -> Targeted
  if (testsByScriptPath.has(file) && !change.binary) {
    const matching = testsByScriptPath.get(file);
    const hasSecurity = matching.some(entry => entry.securityRelevant);
    const hasShared = matching.some(entry => entry.domains.some(d => ['shared-ui', 'shared-math', 'shared-diagrams', 'smoke', 'pages', 'shared-all'].includes(d)));
    if (hasSecurity) {
      return {
        ruleId: 'full-security-test-edit',
        strategy: 'full',
        domains: ['security'],
        unresolved: 'Security-relevant test definition modified: ' + file,
        transitiveConsumers: matching.map(m => m.id),
      };
    }
    const domains = new Set(['smoke']);
    for (const entry of matching) {
      for (const d of entry.domains) domains.add(d);
    }
    if (hasShared) domains.add('smoke-browser');
    return {
      ruleId: 'targeted-test-edit',
      strategy: 'targeted',
      domains: [...domains],
      explicitTaskIds: matching.map(m => m.id),
      reason: 'Registered test definition modified; executes the modified test(s) and owning domain(s).',
      transitiveConsumers: matching.map(m => m.id),
    };
  }

  // =========================================================================
  // 4. FAIL CLOSED — anything unmapped or unknown always runs FULL validation
  // =========================================================================
  return {
    ruleId: 'full-unmapped',
    strategy: 'full',
    domains: [],
    unresolved: 'No audited dependency mapping (fail closed to Full): ' + file,
    transitiveConsumers: ['fail-closed-full'],
  };
}

function classifyChanges(changes, options = {}) {
  const {base = null, candidate = null, readFile = null, textbookProof = null, mode = 'web', fallback = null, event = 'pull_request'} = options;
  const domains = new Set(['smoke']);
  const explicitTaskIds = new Set();
  const proof = [];
  const reasons = new Set();
  const unresolved = new Set();
  const g10Chapters = new Set();
  const g12Chapters = new Set();
  let useScopedSocrates = false;
  let strategy = 'quick-edit';

  for (const entry of inventory) {
    if (!entry.audited) unresolved.add('Registered test lacks an explicit inventory classification: ' + entry.id);
  }
  if (fallback) unresolved.add(fallback);
  if (sourceEvidence.unavailable.length) unresolved.add('Incomplete task-source audit');
  if (changes?.length > 1 && changes.some(change => change.paths.includes(dataPath)) &&
      !validTextbookProof(textbookProof, changes)) unresolved.add('Ambiguous mixed SOCRATES scope');
  if (!Array.isArray(changes) || !changes.length) {
    unresolved.add('No changed paths to classify');
  } else if (changes.length > MAX_SCOPED_FILES) {
    unresolved.add('Diff exceeds safe scoped threshold (' + changes.length + ' > ' + MAX_SCOPED_FILES + ' files)');
  }

  for (const change of (changes || [])) {
    for (const file of change.paths) {
      // Additive literal input edges ensure no direct test consumer is dropped.
      for (const id of sourceEvidence.consumersFor(file)) explicitTaskIds.add(id);
      if (!['A', 'M'].includes(change.status) || change.toMode !== '100644' ||
          (change.status === 'M' && change.fromMode !== change.toMode)) {
        unresolved.add('File deletion, rename, copy, or mode change requires Full validation: ' + file);
      }
      const res = classifySingleFile(change, file, {base, candidate, readFile, textbookProof, changes});
      strategy = maxStrategy(strategy, res.strategy);
      for (const d of (res.domains || [])) domains.add(d);
      for (const id of (res.explicitTaskIds || [])) explicitTaskIds.add(id);
      if (res.g10Chapter) g10Chapters.add(res.g10Chapter);
      if (Number.isInteger(res.g12Chapter)) g12Chapters.add(res.g12Chapter);
      if (res.useScopedSocrates) useScopedSocrates = true;
      if (res.unresolved) unresolved.add(res.unresolved);
      if (res.reason) reasons.add(res.reason);
      proof.push({
        file,
        ruleId: res.ruleId,
        strategy: res.strategy,
        domains: res.domains || [],
        transitiveConsumers: res.transitiveConsumers || [],
        unresolved: res.unresolved || null,
      });
    }
  }

  for (const id of explicitTaskIds) {
    if (!inventoryById.get(id)?.audited) unresolved.add('Missing audited task: ' + id);
  }

  // On push to main, ALWAYS include pages-staged so deploy.yml and cloudflare-direct.yml
  // always receive a freshly staged, manifest-verified GitHub Pages artifact.
  if (event === 'push') domains.add('pages');

  // If any g12-* domain or explicit g12-preview task is selected, ensure g12-staged and g12-auth run.
  const hasG12 = [...domains].some(d => d.startsWith('g12-') || d === 'cloudflare-release') ||
    useScopedSocrates ||
    [...explicitTaskIds].some(id => inventoryById.get(id)?.group === 'g12-preview');
  if (hasG12) {
    domains.add('g12-build');
    domains.add('g12-auth');
  }

  // Broad multi-chapter changes (>3 chapters) escalate safely to Full validation.
  if (strategy === 'targeted' && (g10Chapters.size + g12Chapters.size) > 3) {
    strategy = 'full';
    reasons.add('More than 3 chapters modified simultaneously; escalated to Full validation.');
  }

  if (unresolved.size) {
    strategy = 'full';
    for (const u of unresolved) reasons.add(u);
  }
  if (mode === 'android') {
    strategy = 'full';
    domains.add('android');
  }

  const docsOnly = strategy === 'quick-edit' && proof.length > 0 && proof.every(p => p.ruleId === 'quick-docs-only');
  const socratesChapters = strategy === 'targeted' && useScopedSocrates ? [...g12Chapters].sort((a, b) => a - b) : [];

  const selectedEntries = [];
  const exclusions = [];

  for (const entry of inventory) {
    // Full validation uses the 12 parallel SOCRATES shards; Targeted G12 chapter/data edits
    // use the single scoped socrates-preflight task (via HYPERDRIVE_SOCRATES_CHAPTERS or _IDS).
    if (entry.id === 'socrates-preflight') {
      if (strategy === 'targeted' && useScopedSocrates) {
        selectedEntries.push(entry);
      } else {
        exclusions.push({
          id: entry.id,
          category: 'superseded-by-shards',
          reason: strategy === 'full'
            ? 'Covered across all 12 chapters by parallel socrates-preflight-1..12 shards.'
            : 'Grade 12 SOCRATES routes unaffected by this change.',
          taskDomains: entry.domains,
        });
      }
      continue;
    }
    if (/^socrates-preflight-\d+$/.test(entry.id) && strategy === 'targeted' && useScopedSocrates) {
      exclusions.push({
        id: entry.id,
        category: 'scoped-to-affected-chapter',
        reason: 'Affected Grade 12 chapter(s) validated via scoped socrates-preflight without running all 12 shards.',
        taskDomains: entry.domains,
      });
      continue;
    }

    const forceAll = strategy === 'full';
    const matchesDomain = entry.domains.some(d => domains.has(d)) ||
      entry.domains.includes('shared-all') ||
      explicitTaskIds.has(entry.id);

    if (forceAll || matchesDomain) {
      selectedEntries.push(entry);
    } else {
      exclusions.push({
        id: entry.id,
        category: 'dependency-disjoint',
        reason: 'Disjoint from active domains [' + [...domains].sort().join(', ') + ']; task covers [' + entry.domains.join(', ') + '].',
        taskDomains: entry.domains,
      });
    }
  }

  const ids = selectedEntries.map(e => e.id);
  const selectedTasks = tasks.filter(t => ids.includes(t.id));

  return {
    version: 3,
    strategy,
    tier: strategy, // Compatibility alias
    docsOnly,
    domains: [...domains].sort(),
    socratesChapters,
    reasons: [...reasons],
    unresolved: [...unresolved],
    proof,
    explicitTaskIds: [...explicitTaskIds].sort(),
    ids,
    selectedTasks,
    exclusions,
    hasG12: selectedTasks.some(t => t.group === 'g12-preview'),
    hasBrowser: selectedTasks.some(t => t.group === 'browser'),
    hasSecurity: selectedTasks.some(t => t.group === 'security'),
  };
}

const graphDigest = createHash('sha256')
  .update(inventoryDigest)
  .update(sourceEvidence.digest)
  .update(fs.readFileSync(require.resolve('./precision.cjs')))
  .update(fs.readFileSync(require.resolve('./chapter-scope.py')))
  .update(fs.readFileSync(__filename))
  .digest('hex');

module.exports = {
  STRATEGIES,
  DIAGRAMGUARD_CHAPTERS,
  G12_COPIED_SITE_ASSETS,
  COSMETIC_STYLESHEETS,
  classifyChanges,
  classifyV2: classifyChanges, // Back-compat export
  detectG10Chapter,
  detectG12Chapter,
  indexCacheQueryOnly,
  serviceWorkerCacheRevisionOnly,
  graphDigest,
};
