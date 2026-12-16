'use strict';

// HYPERDRIVE V2.0 Complete Test Inventory.
// Classifies every registered test in registry.cjs with audited V2 domains,
// purpose, calibrated duration, environment, direct/transitive dependencies,
// grade/chapter coverage, shared/security/math relevance, and evidence-reuse
// eligibility. Any newly added test without an explicit rule fails closed into
// ['shared-all'] so it is never silently omitted.

const {createHash} = require('node:crypto');
const {tasks, root} = require('./registry.cjs');
const calibrated = require('./turbo-baseline.json');
const reviewed = require('./audited-tasks.json');
const {inspectTaskSources} = require('./source-consumers.cjs');
const sourceEvidence = inspectTaskSources(tasks, root);

const ALL_G9 = ['g9-ch1', 'g9-ch2', 'g9-ch3', 'g9-ch4', 'g9-ch5', 'g9-ch6', 'g9-ch7', 'g9-ch8', 'g9-ch9'];
const ALL_G10 = ['g10-ch1', 'g10-ch2', 'g10-ch3', 'g10-ch4', 'g10-ch5', 'g10-ch6', 'g10-ch7', 'g10-ch8'];
const ALL_G12 = Array.from({length: 12}, (_, i) => 'g12-ch' + (i + 1));

// Explicit per-test empirical overrides for tests whose coverage spans multiple
// chapters, grades, or shared subsystems (verified by source inspection, never
// inferred from filenames alone).
const EXPLICIT = {
  // --- Smoke & release integrity ---
  'node site/tools/validate_curriculum.cjs': {
    purpose: 'Validate canonical curriculum schema, IDs, and grade/chapter metadata integrity',
    domains: ['smoke', 'shared-ui'],
    grades: [9, 10, 11, 12], chapters: [...ALL_G9, ...ALL_G10, ...ALL_G12],
    shared: ['curriculum', 'navigation'], security: false, math: true,
    reuseEligible: false, // Always runs fresh on main as part of mandatory release sanity
    directDeps: ['site/data/curriculum.js', 'site/data/curriculum.schema.json', 'site/data/class-9.js', 'site/data/class-10.js'],
    transitiveDeps: ['site/index.html', 'site/data/'],
  },
  'node site/tools/check_site.cjs': {
    purpose: 'Verify site HTML, script/CSS references, service-worker assets, and syntax integrity',
    domains: ['smoke', 'shared-ui'],
    grades: [9, 10], chapters: [...ALL_G9, ...ALL_G10],
    shared: ['shell', 'offline', 'navigation'], security: true, math: false,
    reuseEligible: false, // Always runs fresh on main as part of mandatory release sanity
    directDeps: ['site/index.html', 'site/service-worker.js', 'site/manifest.webmanifest'],
    transitiveDeps: ['site/assets/', 'site/data/'],
  },
  'node site/tools/test_speedguard.cjs': {
    purpose: 'Static performance budget, asset weight, and bundle hygiene checks',
    domains: ['smoke', 'shared-ui'],
    grades: [9, 10], chapters: [],
    shared: ['shell', 'performance'], security: false, math: false,
    directDeps: ['site/index.html', 'site/assets/'],
    transitiveDeps: ['site/'],
  },
  'node site/tools/test_speedguard.cjs --browser': {
    purpose: 'Browser startup performance, render budget, and shell load check',
    domains: ['smoke', 'shared-ui'],
    grades: [9, 10], chapters: ['g9-ch9'],
    shared: ['shell', 'performance', 'navigation'], security: false, math: false,
    directDeps: ['site/index.html', 'site/assets/app.js', 'site/assets/discovery.js'],
    transitiveDeps: ['site/assets/', 'site/data/'],
  },
  'node site/tools/test_project_status.cjs': {
    purpose: 'Verify generated project-status.json matches source fingerprints with no private data leaks',
    domains: ['smoke', 'shared-ui'],
    grades: [9, 10, 11, 12], chapters: [...ALL_G9, ...ALL_G10, 'g12-ch1'],
    shared: ['curriculum', 'metadata'], security: true, math: false,
    reuseEligible: false, // Always runs fresh on main as part of mandatory release sanity
    directDeps: ['site/data/project-status.json', 'site/data/deployment-status.json', 'site/index.html', 'docs/aegis/CURRICULUM_COMPLETION_LEDGER.json'],
    transitiveDeps: ['site/data/', 'docs/curriculum/', 'docs/exam-intelligence/'],
  },
  'node site/tools/test_video_coming_soon.cjs': {
    purpose: 'Enforce global disabled video feature-flag and coming-soon policy across student UI',
    domains: ['smoke', 'media'],
    grades: [9, 10], chapters: [],
    shared: ['video-flag', 'shell'], security: true, math: false,
    directDeps: ['site/index.html', 'site/assets/visual-lessons.js', 'site/data/video-lessons.json'],
    transitiveDeps: ['site/video-lessons/'],
  },
  'pages-staged': {
    purpose: 'Build GitHub Pages student release, verify source/staged parity across all 17 G9/G10 chapters (EN/TA), offline SW, Grade 12 isolation, and pages-manifest checksums',
    domains: ['smoke', 'pages'],
    grades: [9, 10, 12], chapters: [...ALL_G9, ...ALL_G10],
    shared: ['release-build', 'offline', 'navigation', 'bilingual', 'g12-isolation'], security: true, math: true,
    reuseEligible: false, // Must ALWAYS execute fresh on push to main to build & sign the release artifact
    directDeps: ['site/tools/build_student_release.cjs', 'site/tools/student_service_worker.js', 'site/tools/ci/release-manifest.py', 'development/g12/production.env'],
    transitiveDeps: ['site/', 'index.html', 'robots.txt', 'dashboard/index.html', 'teacher-review.html'],
  },
  'npm run test:security': {
    purpose: 'Firestore security rules emulator suite verifying teacher-data isolation and least-privilege rules',
    domains: ['security', 'teacher-portal'],
    grades: [9, 10, 12], chapters: [],
    shared: ['firestore-security', 'teacher-data-protection'], security: true, math: false,
    reuseEligible: false, // Always runs fresh on main as a mandatory security gate
    directDeps: ['teacher-review/firestore.rules', 'teacher-review/firebase.json', 'site/tools/test_teacher_security.cjs'],
    transitiveDeps: ['site/teacher-review.html', 'site/assets/teacher-portal.js'],
  },
  'node tools/test_launchpad_android.cjs': {
    purpose: 'Android Launchpad identity, manifest security, minimal permissions, 16KB page alignment, no keystores, and Ed25519 curriculum sync verification',
    domains: ['android', 'shared-ui'],
    grades: [9, 10], chapters: [],
    shared: ['android', 'curriculum-sync'], security: true, math: true,
    directDeps: ['capacitor.config.json', 'android/release-version.json', 'android/app/build.gradle', 'android/app/src/main/AndroidManifest.xml', 'site/assets/android-release-policy.js', 'site/assets/curriculum-sync.js', 'site/assets/discovery.js', 'site/index.html'],
    transitiveDeps: ['site/tools/build_curriculum_sync.cjs', 'site/tools/adapt_cloudflare_release.py', 'site/privacy.html', 'site/error.html'],
  },

  // --- Shared UI, navigation, accessibility, themes, migration, SEO ---
  'node site/tools/test_g9_compact_concepts.cjs': {
    purpose: 'Verify shared concept-shell contracts, Sets and Real Numbers navigation, and Living Concepts integration',
    domains: ['shared-ui', 'g9-ch1', 'g9-ch2'],
    grades: [9], chapters: ['g9-ch1', 'g9-ch2'],
    shared: ['navigation', 'css', 'mobile', 'interactive-lab'], security: false, math: true,
    directDeps: ['site/assets/chapter-hub.css', 'site/assets/set-language-journey.js', 'site/assets/real-numbers-journey.js', 'site/assets/living-concepts.js', 'site/assets/living-concepts.css', 'site/index.html'],
    transitiveDeps: ['site/assets/app.js'],
  },
  'node site/tools/test_g9_ch9_complete_content.cjs': {
    purpose: 'Verify Grade 9 probability content and its shared textbook-activity catalogue',
    domains: ['g9-ch1', 'g9-ch9'],
    grades: [9], chapters: ['g9-ch1', 'g9-ch9'],
    shared: ['textbook-fidelity', 'bilingual'], security: false, math: true,
    directDeps: ['site/data/g9-textbook-activities.js', 'site/data/g9-probability-chapter.js', 'site/data/textbook-exercises/g9-ch9-'],
    transitiveDeps: ['site/data/class-9.js', 'site/data/curriculum.js'],
  },
  'node site/tools/test_trace_gp_fola_v2_release.cjs': {
    purpose: 'Verify Grade 10 GP concept video metadata, immutable media URL, index revision and offline cache milestone',
    domains: ['media', 'g10-ch2', 'shared-ui'],
    grades: [10], chapters: ['g10-ch2'],
    shared: ['media', 'offline'], security: false, math: true,
    directDeps: ['site/data/g10-ch2-concepts.js', 'site/index.html', 'site/service-worker.js'],
    transitiveDeps: ['site/assets/visual-lessons.js'],
  },
  'node site/tools/test_curriculum_ui.cjs': {
    purpose: 'End-to-end browser verification of class/chapter/section navigation, bilingual EN/TA UI, search, history Back/Forward, and lesson rendering',
    domains: ['shared-ui', 'g9-all', 'g10-all', 'g9-ch1', 'g9-ch2', 'g9-ch3', 'g9-ch6', 'g10-ch1', 'g10-ch3', 'g10-ch8'],
    grades: [9, 10, 12], chapters: ['g9-ch1', 'g9-ch2', 'g9-ch3', 'g9-ch6', 'g10-ch1', 'g10-ch3', 'g10-ch8', 'g12-ch1'],
    shared: ['navigation', 'bilingual', 'search', 'shell', 'progress'], security: false, math: true,
    directDeps: ['site/index.html', 'site/assets/app.js', 'site/assets/discovery.js', 'site/assets/chapter-hub.js', 'site/data/curriculum.js'],
    transitiveDeps: ['site/assets/', 'site/data/'],
  },
  'node site/tools/test_chroma_browser.cjs': {
    purpose: 'CHROMA accessibility contrast (>=3:1 control borders, >=4.5:1 text) and semantic feedback verification across mobile/desktop views',
    domains: ['shared-ui', 'g9-all', 'g10-all', 'g9-ch1', 'g9-ch2'],
    grades: [9, 10], chapters: ['g9-ch1', 'g9-ch2'],
    shared: ['accessibility', 'contrast', 'css', 'shell'], security: false, math: false,
    directDeps: ['site/index.html', 'site/assets/app.css', 'site/assets/zen-reader.css', 'site/assets/chapter-hub.css', 'site/assets/home-studio.css'],
    transitiveDeps: ['site/assets/'],
  },
  'node site/tools/test_ver_glyph_browser.cjs': {
    purpose: 'VER icon glyph rendering, touch targets, and visual identity checks across home and chapters',
    domains: ['shared-ui', 'g9-ch1', 'g9-ch3'],
    grades: [9, 10], chapters: ['g9-ch1', 'g9-ch3'],
    shared: ['icons', 'accessibility', 'css'], security: false, math: false,
    directDeps: ['site/assets/ver-glyph.js', 'site/assets/ver-glyph.css', 'site/index.html'],
    transitiveDeps: ['site/assets/app.js', 'site/assets/discovery.js'],
  },
  'node site/tools/test_selection_dialogs_browser.cjs': {
    purpose: 'Question/chapter picker modal dialogs, keyboard focus, and mobile selection ergonomics',
    domains: ['shared-ui', 'g9-ch3', 'g10-ch1'],
    grades: [9, 10], chapters: ['g9-ch3', 'g10-ch1'],
    shared: ['navigation', 'dialogs', 'accessibility'], security: false, math: false,
    directDeps: ['site/assets/app.js', 'site/index.html', 'site/assets/app.css'],
    transitiveDeps: ['site/assets/'],
  },
  'node site/tools/test_launchguard_migration_browser.cjs': {
    purpose: 'Verify student saved-progress localStorage migration, history state preservation, and offline resilience',
    domains: ['shared-ui', 'g9-ch1', 'g9-ch2', 'g9-ch3', 'g10-ch6'],
    grades: [9, 10], chapters: ['g9-ch1', 'g9-ch2', 'g9-ch3', 'g10-ch6'],
    shared: ['progress', 'offline', 'navigation'], security: false, math: false,
    directDeps: ['site/assets/app.js', 'site/service-worker.js', 'site/index.html'],
    transitiveDeps: ['site/assets/triggle-pwa.js'],
  },
  'node site/tools/test_zen_study_parity_browser.cjs': {
    purpose: 'Verify Zen forest-green reader CSS and study parity across Grades 9 and 10',
    domains: ['shared-ui', 'g9-all', 'g10-all', 'g9-ch2', 'g10-ch2'],
    grades: [9, 10], chapters: ['g9-ch2', 'g10-ch2'],
    shared: ['css', 'accessibility', 'study-ui'], security: false, math: true,
    directDeps: ['site/assets/zen-reader.css', 'site/assets/study-ui-parity.css', 'site/assets/socrates-study.js', 'site/assets/socrates-study.css'],
    transitiveDeps: ['site/index.html', 'site/assets/app.js'],
  },
  'node site/tools/test_exercise_direct_browser.cjs': {
    purpose: 'Verify direct exercise deep links, section switching, and question rendering across G9/G10',
    domains: ['shared-ui', 'g9-all', 'g10-all'],
    grades: [9, 10], chapters: ['g9-ch1', 'g9-ch2', 'g9-ch3', 'g9-ch6', 'g9-ch9', 'g10-ch2', 'g10-ch3', 'g10-ch4', 'g10-ch6', 'g10-ch8'],
    shared: ['navigation', 'deep-links', 'bilingual'], security: false, math: true,
    directDeps: ['site/assets/app.js', 'site/assets/chapter-hub.js', 'site/index.html'],
    transitiveDeps: ['site/data/'],
  },
  'node site/tools/test_quiet_reader_browser.cjs': {
    purpose: 'Verify adaptive quiet-reader scroll/header behavior on mobile viewports',
    domains: ['shared-ui', 'g9-ch1', 'g9-ch9'],
    grades: [9, 10], chapters: ['g9-ch1', 'g9-ch9'],
    shared: ['shell', 'css', 'mobile'], security: false, math: false,
    directDeps: ['site/assets/quiet-reader.js', 'site/assets/quiet-reader.css', 'site/assets/reader-pin.css'],
    transitiveDeps: ['site/index.html'],
  },
  'node site/tools/test_sticky_example_layout_browser.cjs': {
    purpose: 'Verify reader question header pinning and no worked-example leakage in student view',
    domains: ['shared-ui', 'g9-ch9'],
    grades: [9, 10], chapters: ['g9-ch9'],
    shared: ['shell', 'css'], security: false, math: false,
    directDeps: ['site/assets/reader-pin.css', 'site/assets/worked-example-display.js', 'site/index.html'],
    transitiveDeps: ['site/assets/app.js'],
  },
  'node site/tools/test_paper_indigo_theme_browser.cjs': {
    purpose: 'Verify warm paper palette, typography, and theme token contrast across G9/G10',
    domains: ['shared-ui', 'g9-ch1', 'g9-ch2', 'g10-ch1'],
    grades: [9, 10], chapters: ['g9-ch1', 'g9-ch2', 'g10-ch1'],
    shared: ['css', 'theme', 'accessibility'], security: false, math: false,
    directDeps: ['site/assets/paper-indigo.css', 'site/assets/bond-light.css', 'site/assets/app.css'],
    transitiveDeps: ['site/index.html'],
  },
  'node site/tools/test_lighthouse_seo.cjs': {
    purpose: 'Verify canonical URLs, hreflang EN/TA metadata, manifest, JSON-LD, and SEO compliance',
    domains: ['shared-ui'],
    grades: [9, 10, 12], chapters: ['g10-ch1', 'g12-ch1'],
    shared: ['seo', 'shell', 'bilingual'], security: false, math: false,
    directDeps: ['site/index.html', 'site/manifest.webmanifest', 'robots.txt', 'index.html'],
    transitiveDeps: ['site/assets/discovery.js'],
  },
  'node site/tools/test_curriculum_bulk_browser.cjs': {
    purpose: 'Verify curriculum bulk integration renders cleanly in browser',
    domains: ['shared-ui', 'g10-ch2'],
    grades: [9, 10], chapters: ['g10-ch2'],
    shared: ['curriculum', 'shell'], security: false, math: true,
    directDeps: ['site/tools/curriculum_bulk.cjs', 'site/index.html'],
    transitiveDeps: ['site/data/'],
  },

  // --- Shared diagrams (DiagramGuard) ---
  'node site/tools/test_diagramguard_browser.cjs': {
    purpose: 'Chromium DiagramGuard SVG collision, overlap, label clarity, and clipping audit across G9/G10 diagram chapters',
    domains: ['shared-diagrams', 'g9-ch2', 'g9-ch5', 'g9-ch6', 'g9-ch7', 'g10-ch3', 'g10-ch4', 'g10-ch5', 'g10-ch6', 'g10-ch8'],
    grades: [9, 10], chapters: ['g9-ch2', 'g9-ch5', 'g9-ch6', 'g9-ch7', 'g10-ch3', 'g10-ch4', 'g10-ch5', 'g10-ch6', 'g10-ch8'],
    shared: ['diagrams', 'svg', 'bilingual', 'mobile'], security: false, math: true,
    directDeps: ['site/assets/diagramguard.js', 'site/assets/diagramguard.css', 'site/assets/diagramguard-coordinate-plot.js', 'site/assets/g10-ch4-diagramguard.js'],
    transitiveDeps: ['site/assets/diagrams.js', 'site/assets/concept-figures.js', 'site/data/'],
  },
  'node site/tools/test_diagramguard_browser.cjs --webkit': {
    purpose: 'WebKit DiagramGuard SVG collision, label placement, and clipping audit across G9/G10 diagram chapters',
    domains: ['shared-diagrams', 'g9-ch2', 'g9-ch5', 'g9-ch6', 'g9-ch7', 'g10-ch3', 'g10-ch4', 'g10-ch5', 'g10-ch6', 'g10-ch8'],
    grades: [9, 10], chapters: ['g9-ch2', 'g9-ch5', 'g9-ch6', 'g9-ch7', 'g10-ch3', 'g10-ch4', 'g10-ch5', 'g10-ch6', 'g10-ch8'],
    shared: ['diagrams', 'svg', 'webkit', 'bilingual'], security: false, math: true,
    directDeps: ['site/assets/diagramguard.js', 'site/assets/diagramguard.css', 'site/assets/diagramguard-coordinate-plot.js', 'site/assets/g10-ch4-diagramguard.js'],
    transitiveDeps: ['site/assets/diagrams.js', 'site/assets/concept-figures.js', 'site/data/'],
  },

  // --- Exam papers & ECHO ---
  'python3 tools/echo/generate.py --check': {
    purpose: 'Verify ECHO exam-reference index files match canonical source exam intelligence',
    domains: ['exam-papers', 'g12-exam'],
    grades: [10, 12], chapters: [],
    shared: ['exam-papers', 'echo'], security: false, math: true,
    directDeps: ['tools/echo/generate.py', 'site/exam-papers/echo-index.js', 'site/exam-papers/textbook-references.js'],
    transitiveDeps: ['docs/exam-intelligence/', 'site/exam-papers/'],
  },
  'python3 tools/echo/test_evidence.py': {
    purpose: 'Verify ECHO public exam provenance, question links, and mathematical alignment',
    domains: ['exam-papers', 'g12-exam'],
    grades: [10, 12], chapters: [],
    shared: ['exam-papers', 'echo'], security: false, math: true,
    directDeps: ['tools/echo/test_evidence.py', 'site/exam-papers/'],
    transitiveDeps: ['docs/exam-intelligence/'],
  },
  'node site/tools/test_exam_papers.cjs': {
    purpose: 'Validate public exam paper catalogues, PDF checksums, and practice JSON integrity',
    domains: ['exam-papers', 'g12-exam'],
    grades: [10, 12], chapters: [],
    shared: ['exam-papers'], security: true, math: true,
    directDeps: ['site/exam-papers/manifest.json', 'site/exam-papers/g12/manifest.json'],
    transitiveDeps: ['site/exam-papers/'],
  },
  'node site/tools/test_exam_papers_browser.cjs': {
    purpose: 'Browser verification of public exam papers UI, PDF links, practice view, and bilingual rendering',
    domains: ['exam-papers', 'g12-exam'],
    grades: [10, 12], chapters: [],
    shared: ['exam-papers', 'bilingual', 'mobile'], security: true, math: true,
    directDeps: ['site/exam-papers/index.html', 'site/exam-papers/student.js', 'site/exam-papers/student.css', 'site/exam-papers/exam-papers.js', 'development/g12/seal.mjs', 'development/g12/cloudflare_worker.js'],
    transitiveDeps: ['site/exam-papers/', 'site/assets/vendor/katex/'],
  },
  'node site/tools/test_echo_browser.cjs': {
    purpose: 'Browser verification of ECHO past-exam badges inside Grade 10 and Grade 12 questions',
    domains: ['exam-papers', 'g12-exam'],
    grades: [10, 12], chapters: ['g12-ch1', 'g12-ch2', 'g12-ch3', 'g12-ch7', 'g12-ch8', 'g12-ch9', 'g12-ch12'],
    shared: ['exam-papers', 'echo', 'bilingual'], security: false, math: true,
    directDeps: ['site/exam-papers/echo-index.js', 'site/exam-papers/textbook-references.js', 'site/exam-papers/echo.css', 'site/index.html'],
    transitiveDeps: ['site/exam-papers/', 'development/g12/'],
  },

  // --- Teacher portal & dashboard ---
  'node site/tools/test_teacher_portal_loader.cjs': {
    purpose: 'Verify teacher portal module loading and public/private isolation',
    domains: ['teacher-portal', 'security'],
    grades: [9, 10, 12], chapters: ['g9-ch1', 'g9-ch9', 'g10-ch2'],
    shared: ['teacher-portal'], security: true, math: false,
    directDeps: ['site/teacher-review.html', 'site/assets/teacher-portal.js', 'site/data/teacher-portal-config.js', 'site/index.html', 'site/data/class-9.js', 'site/data/class-10.js', 'site/data/textbook-exercises/g9-ch1-ex1-1-view.js', 'site/data/textbook-exercises/g9-ch9-ex9-1-en.js'],
    transitiveDeps: ['site/assets/teacher-workflow.js', 'site/assets/teacher-inbox.js'],
  },
  'node site/tools/test_teacher_startup_browser.cjs': {
    purpose: 'Browser verification of teacher portal startup and auth gate',
    domains: ['teacher-portal'],
    grades: [9, 10], chapters: [],
    shared: ['teacher-portal'], security: true, math: false,
    directDeps: ['site/teacher-review.html', 'site/assets/teacher-portal.js', 'site/assets/teacher-portal.css'],
    transitiveDeps: ['site/service-worker.js'],
  },
  'node site/tools/test_dashboard_browser.cjs': {
    purpose: 'Browser verification of retired public dashboard redirect and isolation (Chromium)',
    domains: ['teacher-portal'],
    grades: [9, 10], chapters: [],
    shared: ['teacher-portal', 'navigation'], security: true, math: false,
    directDeps: ['site/dashboard/index.html', 'dashboard/index.html'],
    transitiveDeps: ['site/teacher-review.html'],
  },
  'node site/tools/test_dashboard_webkit.cjs': {
    purpose: 'Browser verification of retired public dashboard redirect and teacher flows (WebKit)',
    domains: ['teacher-portal'],
    grades: [9, 10, 12], chapters: ['g12-ch1'],
    shared: ['teacher-portal', 'webkit', 'navigation'], security: true, math: false,
    directDeps: ['site/dashboard/index.html', 'site/teacher-review.html'],
    transitiveDeps: ['site/assets/teacher-portal.js'],
  },
  'node site/tools/test_teacher_workflow_browser.cjs': {
    purpose: 'Browser verification of teacher review workflow UI',
    domains: ['teacher-portal'],
    grades: [9, 10, 12], chapters: ['g12-ch1'],
    shared: ['teacher-portal'], security: true, math: false,
    directDeps: ['site/teacher-review.html', 'site/assets/teacher-workflow.js', 'site/assets/teacher-portal.js'],
    transitiveDeps: ['site/assets/teacher-portal.css'],
  },

  // --- Legacy matrix pilot ---
  'node site/tools/test_matrix_pilot.cjs': {
    purpose: 'Unit checks for interactive matrix core and pilot data',
    domains: ['matrix-pilot', 'g12-ch1', 'g12-reader'],
    grades: [12], chapters: ['g12-ch1'],
    shared: ['matrix-widget'], security: false, math: true,
    directDeps: ['site/assets/matrix-core.js', 'site/assets/matrix-concepts.js', 'site/matrix-pilot.html'],
    transitiveDeps: ['development/g12/'],
  },
  'node site/tools/test_matrix_pilot_browser.cjs': {
    purpose: 'Browser checks for interactive matrix pilot widget',
    domains: ['matrix-pilot', 'g12-ch1', 'g12-reader'],
    grades: [12], chapters: ['g12-ch1'],
    shared: ['matrix-widget'], security: false, math: true,
    directDeps: ['site/assets/matrix-core.js', 'site/assets/matrix-concepts.js', 'site/assets/matrix-concepts.css', 'site/matrix-pilot.html'],
    transitiveDeps: ['development/g12/'],
  },
  'node site/tools/test_g12_matrix_math.cjs': {
    purpose: 'Mathematical verification of Grade 12 matrix core operations and interactive proofs',
    domains: ['matrix-pilot', 'g12-ch1', 'g12-reader'],
    grades: [12], chapters: ['g12-ch1'],
    shared: ['matrix-widget'], security: false, math: true,
    directDeps: ['site/assets/matrix-core.js', 'site/assets/matrix-concepts.js'],
    transitiveDeps: ['development/g12/'],
  },
  'node site/tools/test_g12_matrix_concepts_browser.cjs': {
    purpose: 'Browser verification of interactive Grade 12 matrix concepts widget',
    domains: ['matrix-pilot', 'g12-ch1', 'g12-reader'],
    grades: [12], chapters: ['g12-ch1'],
    shared: ['matrix-widget', 'bilingual'], security: false, math: true,
    directDeps: ['site/assets/matrix-core.js', 'site/assets/matrix-concepts.js', 'site/assets/matrix-concepts.css'],
    transitiveDeps: ['site/index.html', 'development/g12/'],
  },

  // --- Cross-grade empirical catches ---
  'node site/tools/test_g10_worked_examples_browser.cjs': {
    purpose: 'Browser check for Grade 10 worked examples plus regression guard on Grade 9 Chapter 1 isolation',
    domains: ['g10-all', 'g9-ch1'],
    grades: [9, 10], chapters: ['g9-ch1', ...ALL_G10],
    shared: ['katex', 'bilingual', 'diagrams'], security: false, math: true,
    directDeps: ['site/data/textbook-examples/', 'site/assets/g10-worked-example-figures.js', 'site/assets/g10-worked-example-visuals.js', 'site/assets/g10-worked-example-plots.js'],
    transitiveDeps: ['site/index.html', 'site/assets/app.js'],
  },
  'node site/tools/test_af09_batch3_fixes.cjs': {
    purpose: 'Regression checks for AF-09 Batch 3 fixes across G10 Ch2-5 and G9 Ch9',
    domains: ['g10-ch2', 'g10-ch3', 'g10-ch4', 'g10-ch5', 'g9-ch9', 'shared-math'],
    grades: [9, 10], chapters: ['g9-ch9', 'g10-ch2', 'g10-ch3', 'g10-ch4', 'g10-ch5'],
    shared: ['katex', 'bilingual'], security: false, math: true,
    directDeps: ['site/data/textbook-exercises/', 'site/assets/math-notation.js'],
    transitiveDeps: ['site/data/'],
  },
  'node site/tools/test_af09_p0_fixes.cjs': {
    purpose: 'Regression checks for AF-09 P0/P1 KaTeX notation, MathML font, and G10 Ch1/Ch8 fixes',
    domains: ['g10-ch1', 'g10-ch8', 'shared-math'],
    grades: [10], chapters: ['g10-ch1', 'g10-ch8'],
    shared: ['katex', 'mathml'], security: false, math: true,
    directDeps: ['site/assets/math-notation.js', 'site/assets/math-typesetting.css', 'site/data/class-10-chapter-1.js'],
    transitiveDeps: ['site/data/'],
  },
  'node site/tools/test_af01_remediations.cjs': {
    purpose: 'Regression checks for AF-01 remediations across G10 Ch2, Ch4, Ch5 and shared CSS',
    domains: ['g10-ch2', 'g10-ch4', 'g10-ch5', 'shared-ui'],
    grades: [10], chapters: ['g10-ch2', 'g10-ch4', 'g10-ch5'],
    shared: ['css', 'katex'], security: false, math: true,
    directDeps: ['site/assets/app.css', 'site/assets/bond-light.css', 'site/assets/g10-ch5-concepts.js'],
    transitiveDeps: ['site/data/'],
  },
  'node site/tools/test_why_step_g10_browser.cjs': {
    purpose: 'Browser verification of Grade 10 Why-step explanations and non-leakage into Grade 9 Ch2',
    domains: ['g10-all', 'g9-ch2'],
    grades: [9, 10], chapters: ['g9-ch2', ...ALL_G10],
    shared: ['katex', 'bilingual'], security: false, math: true,
    directDeps: ['site/assets/why-step-g10.js', 'site/assets/why-step-g10.css', 'site/data/why-step-g10.js'],
    transitiveDeps: ['site/index.html', 'site/assets/app.js'],
  },
  'node site/tools/test_why_step_g10_coverage_browser.cjs': {
    purpose: 'Browser coverage sweep of Grade 10 Why-step explanations and Grade 9 Ch2 isolation',
    domains: ['g10-all', 'g9-ch2'],
    grades: [9, 10], chapters: ['g9-ch2', ...ALL_G10],
    shared: ['katex', 'bilingual'], security: false, math: true,
    directDeps: ['site/assets/why-step-g10.js', 'site/data/why-step-g10-coverage.js'],
    transitiveDeps: ['site/index.html', 'site/assets/app.js'],
  },
  'node site/tools/test_cloudflare_release_browser.cjs --local "$G12_STAGE"': {
    purpose: 'Browser verification of Cloudflare-adapted release, service-worker migration, offline fallback, and G9/G10/G12 routing',
    domains: ['g12-build', 'g12-reader', 'cloudflare-release'],
    grades: [9, 10, 12], chapters: ['g9-ch3', 'g10-ch1', 'g10-ch3', 'g10-ch4', 'g10-ch6', 'g12-ch3'],
    shared: ['cloudflare', 'offline', 'navigation', 'bilingual'], security: true, math: false,
    directDeps: ['site/tools/adapt_cloudflare_release.py', 'site/tools/build_student_release.cjs', 'site/tools/student_service_worker.js', 'site/index.html'],
    transitiveDeps: ['site/', 'development/g12/'],
  },
  'python development/g12/test_home_entry.py "$G12_STAGE"': {
    purpose: 'Verify homepage Grade 9/10/12 tiles, Class 12 entry card, class switcher, and Chapter 1 reader routing',
    domains: ['g12-reader', 'g12-build', 'g12-all', 'cloudflare-release'],
    grades: [9, 10, 12], chapters: ['g12-ch1'],
    shared: ['navigation', 'bilingual', 'home-entry'], security: true, math: false,
    directDeps: ['site/index.html', 'site/assets/discovery.js', 'site/assets/home-studio.css', 'development/g12/build.py', 'development/g12/production.env'],
    transitiveDeps: ['development/g12/'],
  },
  'node development/g12/test_auth_security.mjs "$G12_STAGE"': {
    purpose: 'Verify Grade 12 Cloudflare Pages worker authentication, 401 gating, session cookies, CSRF/Origin checks, and raw-file pruning',
    domains: ['g12-auth', 'g12-build', 'g12-all'],
    grades: [12], chapters: ALL_G12,
    shared: ['g12-auth', 'cloudflare-worker'], security: true, math: false,
    directDeps: ['development/g12/review_gate.py', 'development/g12/review_registry.json', 'development/g12/review.js', 'development/g12/review.sql', 'development/g12/seal.mjs', 'development/g12/test_review.mjs', 'development/g12/cloudflare_worker.js', 'development/g12/cloudflare_routes.json', 'development/g12/production.env', 'site/tools/adapt_cloudflare_release.py'],
    transitiveDeps: ['development/g12/build.py'],
  },
  'g12-staged': {
    purpose: 'Stage Cloudflare student release with Grade 12 production bundle, adapt worker/routes, and check worker ES module syntax',
    domains: ['g12-build'],
    grades: [9, 10, 12], chapters: ALL_G12,
    shared: ['g12-build', 'cloudflare'], security: true, math: false,
    directDeps: ['development/g12/build.py', 'development/g12/production.env', 'site/tools/build_student_release.cjs', 'site/tools/adapt_cloudflare_release.py'],
    transitiveDeps: ['site/', 'development/g12/'],
  },
  'bash site/tools/ci/tasks.sh fusion-chromium': {
    purpose: 'Verify Grade 12 Chapter 2 legacy, PRISM Fusion, and SOCRATES complex-number labs in Chromium',
    domains: ['g12-ch2', 'g12-reader', 'g12-infinity'],
    grades: [12], chapters: ['g12-ch2', 'g12-ch3'],
    shared: ['g12-reader', 'bilingual', 'katex', 'diagrams'], security: false, math: true,
    directDeps: ['development/g12/build.py', 'development/g12/prism_fusion/', 'development/g12/socrates/', 'development/g12/test_ch2_browser.py'],
    transitiveDeps: ['development/g12/edition2025/', 'docs/curriculum/grade-12/prism-fusion/'],
  },
  'bash site/tools/ci/tasks.sh infinity-chromium': {
    purpose: 'Verify Grade 12 INFINITY chapter concepts and revision reader in Chromium',
    domains: ['g12-infinity', 'g12-reader'],
    grades: [12], chapters: ALL_G12,
    shared: ['g12-infinity', 'bilingual', 'katex'], security: false, math: true,
    directDeps: ['development/g12/infinity/', 'development/g12/build.py'],
    transitiveDeps: ['docs/infinity/', 'site/revision/', 'site/assets/socrates-study.js'],
  },
  'bash site/tools/ci/tasks.sh infinity-webkit': {
    purpose: 'Verify Grade 12 INFINITY chapter concepts and revision reader in WebKit',
    domains: ['g12-infinity', 'g12-reader'],
    grades: [12], chapters: ALL_G12,
    shared: ['g12-infinity', 'webkit', 'bilingual', 'katex'], security: false, math: true,
    directDeps: ['development/g12/infinity/', 'development/g12/build.py'],
    transitiveDeps: ['docs/infinity/', 'site/revision/', 'site/assets/socrates-study.js'],
  },
};

function environmentFor(task) {
  if (task.group === 'security') return 'firebase-java21';
  if (task.engines.includes('chromium-python')) return 'chromium-python';
  if (task.engines.includes('chromium') && task.engines.includes('webkit')) return 'chromium+webkit';
  if (task.engines.includes('webkit')) return 'webkit';
  if (task.engines.includes('chromium')) return 'chromium';
  if (task.group === 'g12-preview') return 'python-sympy';
  if (task.command.startsWith('python') || task.command.includes('python3 ')) return 'python';
  if (task.command.startsWith('bash ')) return 'bash+python+node';
  return 'node';
}

function calibratedSeconds(task) {
  if (task.group === 'browser' && Number.isFinite(calibrated.seconds?.[task.id])) {
    return Math.max(0.1, calibrated.seconds[task.id]);
  }
  if (task.group === 'g12-preview' && Number.isFinite(calibrated.g12Seconds?.[task.id])) {
    return Math.max(0.1, calibrated.g12Seconds[task.id]);
  }
  if (task.group === 'core' && Number.isFinite(calibrated.coreSeconds?.[task.id])) {
    return Math.max(0.1, calibrated.coreSeconds[task.id]);
  }
  return Math.max(0.1, task.seconds);
}

function classifyG12(task) {
  const id = task.id;
  if (id === 'socrates-preflight' || /^socrates-preflight-\d+$/.test(id)) {
    return {
      purpose: 'Grade 12 SOCRATES bilingual mobile/desktop reader, figure placement, KaTeX, and offline preflight shard',
      domains: ['g12-socrates'],
      grades: [12], chapters: ALL_G12,
      shared: ['g12-socrates', 'bilingual', 'katex', 'diagrams', 'offline'], security: false, math: true,
      directDeps: ['development/g12/socrates_preflight.py', 'development/g12/web/socrates-ch6.js', 'development/g12/web/socrates-ch6-data.js', 'development/g12/web/reader.js'],
      transitiveDeps: ['development/g12/edition2025/', 'site/assets/socrates-study.js', 'site/revision/'],
    };
  }
  if (id.includes("test_socrates_*.py")) {
    return {
      purpose: 'Grade 12 SOCRATES unit tests (Athena, Convergence, Daedalus, Guru, Hydra, Logos, Mnemosyne, Prometheus, Ch1)',
      domains: ['g12-socrates', 'g12-ch1', 'g12-all'],
      grades: [12], chapters: ALL_G12,
      shared: ['g12-socrates', 'guru'], security: false, math: true,
      directDeps: ['development/g12/socrates_inventory.py', 'development/g12/edition2025/'],
      transitiveDeps: ['docs/curriculum/grade-12/', 'docs/curriculum/guru/'],
    };
  }
  if (id === 'python development/g12/test_math.py') {
    return {
      purpose: 'Independent SymPy mathematical verification of Grade 12 Chapter 1 matrices and linear systems',
      domains: ['g12-ch1'],
      grades: [12], chapters: ['g12-ch1'],
      shared: ['sympy-math'], security: false, math: true,
      directDeps: ['development/g12/test_math.py', 'development/g12/edition2025/legacy.py', 'development/g12/edition2025/systems.py', 'development/g12/edition2025/mcq.py'],
      transitiveDeps: ['docs/trace/candidates/g12-ex1-4-models.json'],
    };
  }
  if (id === 'python development/g12/test_ch2_math.py') {
    return {
      purpose: 'Independent SymPy mathematical verification of Grade 12 Chapter 2 complex numbers',
      domains: ['g12-ch2'],
      grades: [12], chapters: ['g12-ch2'],
      shared: ['sympy-math'], security: false, math: true,
      directDeps: ['development/g12/test_ch2_math.py', 'development/g12/edition2025/ch2_ex2_1_to_2_4.py', 'development/g12/edition2025/ch2_ex2_5_to_2_7.py', 'development/g12/edition2025/ch2_ex2_8_to_2_9.py'],
      transitiveDeps: ['development/g12/edition2025/'],
    };
  }
  if (/test_examples(?:_batch0[23])?_math\.py$/.test(id)) {
    const chs = id.includes('batch02') ? ['g12-ch5', 'g12-ch6', 'g12-ch7', 'g12-ch8']
      : id.includes('batch03') ? ['g12-ch9', 'g12-ch10', 'g12-ch11', 'g12-ch12']
        : ['g12-ch1', 'g12-ch2', 'g12-ch3', 'g12-ch4'];
    return {
      purpose: 'Independent SymPy verification of Grade 12 worked examples (' + chs.join(', ') + ')',
      domains: ['g12-examples', ...chs],
      grades: [12], chapters: chs,
      shared: ['sympy-math'], security: false, math: true,
      directDeps: ['development/g12/edition2025/'],
      transitiveDeps: ['development/g12/build.py'],
    };
  }
  const chMath = /test_ch(\d+)_ex([0-9_to]+)\.py$/.exec(id);
  if (chMath) {
    const ch = 'g12-ch' + chMath[1];
    return {
      purpose: 'Independent SymPy verification of Grade 12 Chapter ' + chMath[1] + ' Exercise ' + chMath[2].replaceAll('_', '.'),
      domains: [ch],
      grades: [12], chapters: [ch],
      shared: ['sympy-math'], security: false, math: true,
      directDeps: ['development/g12/edition2025/ch' + chMath[1] + '_'],
      transitiveDeps: ['development/g12/content.py'],
    };
  }
  if (id === 'python development/g12/audit_sources.py') {
    return {
      purpose: 'Audit Grade 12 source provenance, completion ledgers, and question counts across all 12 chapters',
      domains: ['g12-all'],
      grades: [12], chapters: ALL_G12,
      shared: ['textbook-fidelity'], security: false, math: true,
      directDeps: ['development/g12/audit_sources.py', 'docs/curriculum/grade-12/completion-ledger.json'],
      transitiveDeps: ['development/g12/edition2025/', 'docs/curriculum/grade-12/'],
    };
  }
  if (id.includes('docs/exam-intelligence/') || id === 'node site/tools/test_g12_exam_browser.cjs') {
    return {
      purpose: 'Grade 12 public exam intelligence catalogue, evidence, and browser regression checks',
      domains: ['g12-exam', 'exam-papers'],
      grades: [12], chapters: ALL_G12,
      shared: ['exam-papers', 'bilingual'], security: false, math: true,
      directDeps: ['docs/exam-intelligence/', 'site/exam-papers/g12/'],
      transitiveDeps: ['development/g12/exam-papers/'],
    };
  }
  if (id.startsWith('python development/g12/test_browser.py ')) {
    return {
      purpose: 'Browser verification of Grade 12 reader core, Chapter 1 matrices, bilingual switching, KaTeX, and mobile layout',
      domains: ['g12-ch1', 'g12-reader'],
      grades: [12], chapters: ['g12-ch1'],
      shared: ['g12-reader', 'bilingual', 'katex', 'mobile'], security: false, math: true,
      directDeps: ['development/g12/web/reader.js', 'development/g12/web/reader.css', 'development/g12/edition2025/'],
      transitiveDeps: ['site/assets/vendor/katex/', 'site/assets/socrates-study.js'],
    };
  }
  const chBrowser = /test_ch(\d+)_browser\.py /.exec(id);
  if (chBrowser) {
    const ch = 'g12-ch' + chBrowser[1];
    return {
      purpose: 'Browser verification of Grade 12 Chapter ' + chBrowser[1] + ' bilingual solutions, KaTeX, figures, and mobile layout',
      domains: [ch, 'g12-reader'],
      grades: [12], chapters: [ch],
      shared: ['g12-reader', 'bilingual', 'katex', 'mobile'], security: false, math: true,
      directDeps: ['development/g12/web/reader.js', 'development/g12/web/reader.css', 'development/g12/edition2025/ch' + chBrowser[1] + '_'],
      transitiveDeps: ['site/assets/vendor/katex/'],
    };
  }
  if (id.includes('test_euclid_examples.py') || id.includes('test_examples_')) {
    const chs = id.includes('batch02') ? ['g12-ch5', 'g12-ch6', 'g12-ch7', 'g12-ch8']
      : id.includes('batch03') ? ['g12-ch9', 'g12-ch10', 'g12-ch11', 'g12-ch12']
        : id.includes('euclid') ? ALL_G12
          : ['g12-ch1', 'g12-ch2', 'g12-ch3', 'g12-ch4'];
    return {
      purpose: 'Browser/fidelity verification of Grade 12 worked examples (' + chs.join(', ') + ')',
      domains: ['g12-examples', 'g12-reader', ...chs],
      grades: [12], chapters: chs,
      shared: ['g12-reader', 'bilingual', 'katex', 'textbook-fidelity'], security: false, math: true,
      directDeps: ['development/g12/web/reader.js', 'site/data/textbook-fidelity/g12-euclid-examples.json'],
      transitiveDeps: ['development/g12/edition2025/'],
    };
  }
  if (id.includes('test_cache.py')) {
    return {
      purpose: 'Verify Grade 12 reader service worker precaching, offline reload, and cache invalidation',
      domains: ['g12-offline', 'g12-reader', 'g12-all'],
      grades: [12], chapters: ALL_G12,
      shared: ['offline', 'g12-reader'], security: false, math: false,
      directDeps: ['development/g12/service-worker.template', 'site/tools/fresh_worker.js', 'site/tools/fresh_client.js', 'site/assets/jade.js', 'development/g12/build.py'],
      transitiveDeps: ['development/g12/web/'],
    };
  }
  if (id.includes('test_workshop.py')) {
    return {
      purpose: 'Verify Grade 12 Chapter 1 interactive matrix workshop scenes in mobile browser',
      domains: ['g12-ch1', 'g12-reader'],
      grades: [12], chapters: ['g12-ch1'],
      shared: ['g12-reader', 'interactive-lab', 'bilingual'], security: false, math: true,
      directDeps: ['development/g12/web/workshop.js', 'site/assets/matrix-core.js', 'site/assets/matrix-concepts.js'],
      transitiveDeps: ['development/g12/web/reader.css'],
    };
  }
  if (id.includes('infinity/test_content.py') || id.includes('infinity/test_models.cjs')) {
    return {
      purpose: 'Verify Grade 12 INFINITY concept content, cross-bank difficulty audit, and interactive models',
      domains: ['g12-infinity', 'g12-all'],
      grades: [12], chapters: ALL_G12,
      shared: ['g12-infinity', 'textbook-fidelity'], security: false, math: true,
      directDeps: ['development/g12/infinity/', 'development/g12/edition2025/difficulty.json', 'docs/infinity/'],
      transitiveDeps: ['site/data/textbook-fidelity/'],
    };
  }
  return null;
}

function classifyG9G10CoreOrBrowser(task) {
  const id = task.id;
  // TRACE video / media
  if (task.domains.includes('media') || task.domains.includes('media-render') ||
      /trace_(?:video|gp_video|thales_|voice_|fola_|gp_artwork|gp_fola)|verify_video_assets/.test(id)) {
    return {
      purpose: 'TRACE visual lesson, video provenance, Fola voice policy, and media safety verification',
      domains: task.domains.includes('media-render') ? ['media-render'] : ['media'],
      grades: [9, 10], chapters: [],
      shared: ['video-flag', 'media'], security: false, math: false,
      directDeps: ['site/data/video-lessons.json', 'site/assets/visual-lessons.js', 'site/video-factory/'],
      transitiveDeps: ['site/videos/', 'site/tools/trace_video_factory.py'],
    };
  }
  // Bulk TRACE / curriculum bulk tooling
  if (id.includes('site/tools/bulk') || id.includes('curriculum_bulk') || id.includes('test_curriculum_validation')) {
    return {
      purpose: 'Curriculum bulk validation, TRACE intake/broker/reconcile/evidence pipeline, and schema tests',
      domains: ['shared-ui', 'shared-math'],
      grades: [9, 10, 12], chapters: [],
      shared: ['curriculum', 'bulk-pipeline'], security: false, math: true,
      directDeps: ['site/tools/curriculum_bulk.cjs', 'site/tools/bulk/', 'docs/trace/'],
      transitiveDeps: ['site/data/'],
    };
  }

  // Shared core unit checks
  if (/test_(?:question_navigation|back_to_chapters|persistent_question|exercise_direct|math_first|quiet_reader|pinned_reader|sticky_example_layout|paper_indigo_theme|bond_light_theme|worked_example_display)\.cjs$/.test(id)) {
    return {
      purpose: 'Unit regression verification for shared navigation, reader layout, themes, and exercise-direct UX',
      domains: ['shared-ui'],
      grades: [9, 10], chapters: [],
      shared: ['navigation', 'shell', 'css'], security: false, math: false,
      directDeps: ['site/assets/app.js', 'site/assets/chapter-hub.js', 'site/index.html'],
      transitiveDeps: ['site/assets/'],
    };
  }
  if (/test_(?:math_notation|katex_notation|standard_solutions|exact_textbook_fidelity)\.cjs$/.test(id)) {
    return {
      purpose: 'Verify offline KaTeX rendering contract, standard exam solutions, and exact 2025 textbook fidelity records',
      domains: ['shared-math', 'g9-all', 'g10-all'],
      grades: [9, 10, 12], chapters: [...ALL_G9, ...ALL_G10],
      shared: ['katex', 'standard-solutions', 'textbook-fidelity'], security: false, math: true,
      directDeps: ['site/assets/math-notation.js', 'site/data/textbook-fidelity/', 'site/data/problem-difficulty.js'],
      transitiveDeps: ['site/assets/vendor/katex/', 'site/data/'],
    };
  }

  // --- Grade 9 Chapter-specific ---
  if (/test_(?:ch1_worked_examples|set_venn_figures|phase2_pilot|set_language_journey|g9_compact_concepts|g9_textbook_activities|textbook_ex1_1|g9_ch1_|g9_ex1_2|g9_venn_aud01|g9_cardinality_aud01|g9_adaptive_dock)|grade-9\/tests\/ex1-2/.test(id)) {
    return {
      purpose: 'Grade 9 Chapter 1 (Set Language) concepts, Venn diagrams, cardinality, textbook exercises, and mobile UI tests',
      domains: ['g9-ch1'],
      grades: [9], chapters: ['g9-ch1'],
      shared: id.includes('_browser') ? ['bilingual', 'katex', 'diagrams', 'mobile'] : ['bilingual', 'textbook-fidelity'],
      security: false, math: true,
      directDeps: ['site/assets/set-language-journey.js', 'site/assets/set-venn-figures.js', 'site/data/set-language-path.js', 'site/data/textbook-exercises/g9-ch1-'],
      transitiveDeps: ['site/assets/socrates-study.js', 'site/assets/zen-reader.css', 'site/data/class-9.js'],
    };
  }
  if (/test_(?:g9_real_numbers|g9_ch2_|g9_real_source_pages|real_numbers_ch2|g9_rationalisation_teaching)|grade-9\/tests\/ex2-/.test(id)) {
    return {
      purpose: 'Grade 9 Chapter 2 (Real Numbers) mathematics, rationalisation, source pages, and interactive labs',
      domains: ['g9-ch2'],
      grades: [9], chapters: ['g9-ch2'],
      shared: ['bilingual', 'katex', 'textbook-fidelity'], security: false, math: true,
      directDeps: ['site/data/real-numbers/', 'site/assets/real-numbers-journey.js', 'site/assets/real-numbers-foundations.js', 'site/assets/real-number-line.js'],
      transitiveDeps: ['site/data/class-9.js', 'site/data/g9-clear-math.js'],
    };
  }
  if (/test_g9_(?:ex3_|algebra_concept|ch3_)|grade-9\/tests\/ex3-/.test(id)) {
    return {
      purpose: 'Grade 9 Chapter 3 (Algebra) concepts, exercises, source candidates, and mobile rendering',
      domains: ['g9-ch3'],
      grades: [9], chapters: ['g9-ch3'],
      shared: id.includes('_browser') ? ['bilingual', 'katex', 'mobile'] : ['bilingual', 'textbook-fidelity'],
      security: false, math: true,
      directDeps: ['site/data/g9-algebra-chapter.js', 'site/assets/g9-algebra-concepts.js', 'site/data/textbook-exercises/g9-ch3-'],
      transitiveDeps: ['site/data/g9-clear-math.js', 'site/data/why-step-g9-ch3-complete.js'],
    };
  }
  if (/test_g9_geometry_/.test(id)) {
    return {
      purpose: 'Grade 9 Chapter 4 (Geometry) constructions, bilingual Tamil solutions, diagrams, and mobile rendering',
      domains: ['g9-ch4'],
      grades: [9], chapters: ['g9-ch4'],
      shared: id.includes('_browser') ? ['bilingual', 'diagrams', 'mobile'] : ['bilingual', 'textbook-fidelity'],
      security: false, math: true,
      directDeps: ['site/data/g9-geometry-concepts.js', 'site/assets/g9-geometry-constructions.js', 'site/data/textbook-exercises/g9-ch4-'],
      transitiveDeps: ['site/assets/grade9-ch4/', 'site/assets/g9-angle-exercise-figures.js'],
    };
  }
  if (/test_g9_ch5_/.test(id)) {
    return {
      purpose: 'Grade 9 Chapter 5 (Coordinate Geometry) distance concept, coordinate figures, and exercises' + (id.includes('--webkit') ? ' (WebKit)' : ''),
      domains: ['g9-ch5'],
      grades: [9], chapters: ['g9-ch5'],
      shared: id.includes('--webkit') ? ['diagrams', 'webkit', 'bilingual'] : ['diagrams', 'bilingual', 'katex'],
      security: false, math: true,
      directDeps: ['site/data/g9-coordinates-concepts.js', 'site/data/g9-ch5-distance-concept.js', 'site/assets/g9-ch5-coordinate-figures.js', 'site/data/textbook-exercises/g9-ch5-'],
      transitiveDeps: ['site/assets/diagramguard-coordinate-plot.js', 'site/data/why-step-g9-ch5-complete.js'],
    };
  }
  if (/test_g9_(?:ch6_|trigonometry_|aud14_|ex64_)/.test(id)) {
    const chs = id.includes('ex64_q2_q3_stage') ? ['g9-ch6', 'g9-ch4'] : ['g9-ch6'];
    return {
      purpose: 'Grade 9 Chapter 6 (Trigonometry) concepts, four-figure tables, and MCQ/exercise fidelity',
      domains: chs,
      grades: [9], chapters: chs,
      shared: ['bilingual', 'katex', 'textbook-fidelity'], security: false, math: true,
      directDeps: ['site/data/g9-trigonometry-concepts.js', 'site/data/textbook-exercises/g9-ch6-'],
      transitiveDeps: ['site/data/class-9.js', 'site/assets/g9-angle-exercise-figures.js'],
    };
  }
  if (/test_g9_ch7_/.test(id)) {
    return {
      purpose: 'Grade 9 Chapter 7 (Mensuration) Heron formula concepts, exercises, and diagrams',
      domains: ['g9-ch7'],
      grades: [9], chapters: ['g9-ch7'],
      shared: ['bilingual', 'katex', 'diagrams'], security: false, math: true,
      directDeps: ['site/data/g9-mensuration-chapter.js', 'site/data/g9-mensuration-remaining.js', 'site/assets/g9-mensuration-remaining.js', 'site/data/textbook-exercises/g9-ch7-'],
      transitiveDeps: ['site/assets/g9-mensuration-concepts.css'],
    };
  }
  if (/test_g9_statistics_/.test(id)) {
    return {
      purpose: 'Grade 9 Chapter 8 (Statistics) concepts, tables, frontier math, and interactive browser lab',
      domains: ['g9-ch8'],
      grades: [9], chapters: ['g9-ch8'],
      shared: ['bilingual', 'katex', 'interactive-lab'], security: false, math: true,
      directDeps: ['site/data/g9-statistics-concepts.js', 'site/assets/g9-statistics-concepts.js', 'site/data/textbook-exercises/g9-ch8-'],
      transitiveDeps: ['site/assets/g9-statistics-concepts.css', 'site/assets/g9-ch8-practice-figure.js'],
    };
  }
  if (/test_g9_ch9_/.test(id)) {
    return {
      purpose: 'Grade 9 Chapter 9 (Probability) spinner lab, 2025 exercises, and bilingual browser verification',
      domains: ['g9-ch9'],
      grades: [9], chapters: ['g9-ch9'],
      shared: ['bilingual', 'katex', 'interactive-lab'], security: false, math: true,
      directDeps: ['site/data/g9-probability-chapter.js', 'site/assets/g9-probability-concepts.js', 'site/assets/probability-spinner.js', 'site/data/textbook-exercises/g9-ch9-'],
      transitiveDeps: ['site/assets/g9-probability-concepts.css'],
    };
  }
  if (/test_g9_english_bulk_20261109/.test(id)) {
    return {
      purpose: 'Grade 9 English bulk exercise verification across Chapters 3, 4, and 5',
      domains: ['g9-ch3', 'g9-ch4', 'g9-ch5'],
      grades: [9], chapters: ['g9-ch3', 'g9-ch4', 'g9-ch5'],
      shared: ['textbook-fidelity'], security: false, math: true,
      directDeps: ['site/data/g9-english-completeness-manifest.json', 'site/data/textbook-exercises/'],
      transitiveDeps: ['site/data/class-9.js'],
    };
  }
  // Grade 9 cross-chapter sweeps
  if (/test_(?:g9_|why_step_g9)|build_g9_socrates/.test(id)) {
    return {
      purpose: 'Grade 9 cross-chapter mathematics, typography, KaTeX, concepts, SOCRATES, or bilingual sweep' + (id.includes('--webkit') ? ' (WebKit)' : ''),
      domains: ['g9-all'],
      grades: [9], chapters: ALL_G9,
      shared: id.includes('--webkit') ? ['bilingual', 'katex', 'webkit', 'mobile'] : ['bilingual', 'katex', 'mobile'],
      security: false, math: true,
      directDeps: ['site/data/g9-clear-math.js', 'site/data/class-9.js', 'site/assets/g9-concept-lessons.js', 'site/assets/why-step-g9.js'],
      transitiveDeps: ['site/data/', 'site/assets/'],
    };
  }

  // --- Grade 10 Chapter-specific ---
  if (/test_(?:grade10_exercise_1_1|grade10_ch1_|g10_ch1_|g10_relations_)/.test(id)) {
    return {
      purpose: 'Grade 10 Chapter 1 (Relations and Functions) concepts, exercises, ChatGPT-style KaTeX, and bilingual rendering',
      domains: ['g10-ch1'],
      grades: [10], chapters: ['g10-ch1'],
      shared: ['bilingual', 'katex', 'diagrams'], security: false, math: true,
      directDeps: ['site/data/class-10-chapter-1.js', 'site/data/class-10-ex1-1-2025.js', 'site/data/g10-relations-concepts.js', 'site/data/math-layout/g10-ch1-chatgpt-20261113.js'],
      transitiveDeps: ['site/assets/grade10-ch1/', 'site/data/textbook-exercises/g10-ch1-'],
    };
  }
  if (/test_g10_ch2_unit_and_ex31/.test(id)) {
    return {
      purpose: 'Grade 10 Chapter 2 Unit Exercise and Chapter 3 Exercise 3.1 bilingual release and browser checks',
      domains: ['g10-ch2', 'g10-ch3'],
      grades: [10], chapters: ['g10-ch2', 'g10-ch3'],
      shared: ['bilingual', 'katex', 'mobile'], security: false, math: true,
      directDeps: ['site/data/textbook-exercises/g10-ch2-ex2-10-and-unit-en.js', 'site/data/textbook-exercises/g10-ch3-ex3-1-complete-en.js'],
      transitiveDeps: ['site/data/class-10.js'],
    };
  }
  if (/test_g10_(?:ch2_|frontier_numbers_hints)/.test(id)) {
    return {
      purpose: 'Grade 10 Chapter 2 (Numbers and Sequences) concepts, AP/GP labs, exercises, typography, and mobile checks',
      domains: ['g10-ch2'],
      grades: [10], chapters: ['g10-ch2'],
      shared: ['bilingual', 'katex', 'interactive-lab', 'mobile'], security: false, math: true,
      directDeps: ['site/data/g10-ch2-concepts.js', 'site/assets/g10-ch2-discovery-labs.js', 'site/assets/g10-ch2-gp-sum.js', 'site/data/textbook-exercises/g10-ch2-'],
      transitiveDeps: ['site/assets/g10-ch2-typography.css', 'site/assets/g10-ch2-foundations.css', 'site/data/g10-frontier-numbers-hints.js'],
    };
  }
  if (/test_g10_ch3_/.test(id)) {
    return {
      purpose: 'Grade 10 Chapter 3 (Algebra) concepts, exercises 3.1-3.15, graphs, and bilingual browser checks',
      domains: ['g10-ch3'],
      grades: [10], chapters: ['g10-ch3'],
      shared: ['bilingual', 'katex', 'diagrams', 'mobile'], security: false, math: true,
      directDeps: ['site/data/g10-ch3-concepts.js', 'site/assets/g10-ch3-concepts.js', 'site/data/textbook-exercises/g10-ch3-'],
      transitiveDeps: ['site/assets/g10-ch3-concepts.css', 'site/assets/grade10-ch3/'],
    };
  }
  if (/test_g10_(?:geometry|ch4_)/.test(id)) {
    return {
      purpose: 'Grade 10 Chapter 4 (Geometry) concepts, constructions, DiagramGuard figures, and exercises',
      domains: ['g10-ch4'],
      grades: [10], chapters: ['g10-ch4'],
      shared: ['bilingual', 'katex', 'diagrams', 'mobile'], security: false, math: true,
      directDeps: ['site/data/g10-ch4-concepts.js', 'site/assets/g10-ch4-concepts.js', 'site/assets/g10-ch4-diagramguard.js', 'site/data/textbook-exercises/g10-ch4-'],
      transitiveDeps: ['site/assets/g10-ch4-concepts.css', 'site/assets/grade10-geometry/'],
    };
  }
  if (/test_g10_(?:ch5_|frontier_coordinate)/.test(id)) {
    return {
      purpose: 'Grade 10 Chapter 5 (Coordinate Geometry) concepts, coordinate/line figures, and exercises' + (id.includes('--webkit') ? ' (WebKit)' : ''),
      domains: ['g10-ch5'],
      grades: [10], chapters: ['g10-ch5'],
      shared: id.includes('--webkit') ? ['diagrams', 'webkit', 'bilingual'] : ['diagrams', 'bilingual', 'katex'],
      security: false, math: true,
      directDeps: ['site/data/g10-ch5-concepts.js', 'site/assets/g10-ch5-concepts.js', 'site/assets/g10-ch5-coordinate-figures.js', 'site/data/textbook-exercises/g10-ch5-'],
      transitiveDeps: ['site/assets/diagramguard-coordinate-plot.js', 'site/assets/grade10-ch5/'],
    };
  }
  if (/test_(?:g10_ch6_|af09_ch6_)/.test(id)) {
    return {
      purpose: 'Grade 10 Chapter 6 (Trigonometry) concepts, sightline figures, exercises, and mobile checks',
      domains: ['g10-ch6'],
      grades: [10], chapters: ['g10-ch6'],
      shared: ['bilingual', 'katex', 'diagrams', 'mobile'], security: false, math: true,
      directDeps: ['site/data/g10-ch6-concepts.js', 'site/assets/g10-ch6-concepts.js', 'site/assets/g10-ch6-sightline-figures.js', 'site/data/textbook-exercises/g10-ch6-'],
      transitiveDeps: ['site/assets/grade10-ch6/'],
    };
  }
  if (/test_g10_ch7_/.test(id)) {
    return {
      purpose: 'Grade 10 Chapter 7 (Mensuration) concepts, exercises 7.1-7.5 and Unit 7, and mobile browser checks',
      domains: ['g10-ch7'],
      grades: [10], chapters: ['g10-ch7'],
      shared: ['bilingual', 'katex', 'diagrams', 'mobile'], security: false, math: true,
      directDeps: ['site/data/g10-ch7-concepts.js', 'site/assets/g10-ch7-concepts.js', 'site/data/textbook-exercises/g10-ch7-'],
      transitiveDeps: ['site/assets/grade10-ch7/'],
    };
  }
  if (/test_g10_(?:ch8_|stats|statistics|prob_ex8_3)/.test(id)) {
    return {
      purpose: 'Grade 10 Chapter 8 (Statistics and Probability) concepts, exercises 8.1-8.5 and Unit 8, and bilingual checks',
      domains: ['g10-ch8'],
      grades: [10], chapters: ['g10-ch8'],
      shared: ['bilingual', 'katex', 'diagrams', 'mobile'], security: false, math: true,
      directDeps: ['site/data/g10-ch8-concepts.js', 'site/assets/g10-ch8-concepts.js', 'site/assets/g10-ch8-concepts.css', 'site/data/textbook-exercises/g10-ch8-'],
      transitiveDeps: ['site/assets/grade10-ch8/'],
    };
  }
  // Grade 10 cross-chapter sweeps
  if (/test_(?:g10_|chatgpt_math_g10|why_step_g10)/.test(id)) {
    return {
      purpose: 'Grade 10 cross-chapter mathematics, KaTeX, hints, SOCRATES visuals, or independent practice sweep' + (id.includes('--webkit') ? ' (WebKit)' : ''),
      domains: ['g10-all'],
      grades: [10], chapters: ALL_G10,
      shared: id.includes('--webkit') ? ['bilingual', 'katex', 'webkit', 'mobile'] : ['bilingual', 'katex', 'mobile'],
      security: false, math: true,
      directDeps: ['site/data/class-10.js', 'site/assets/g10-socrates.js', 'site/assets/g10-socrates-visuals.js', 'site/data/g10-independent-practice.js'],
      transitiveDeps: ['site/data/', 'site/assets/'],
    };
  }
  return null;
}

function buildEntry(task) {
  // A filename template is not an audit. New commands and changed test bodies
  // retain full coverage until their dependency review explicitly updates this
  // immutable command/source record. Application-input edits do not change it.
  const approved = reviewed.version === 1 && reviewed.tasks[task.id];
  const sourceFingerprint = sourceEvidence.taskFingerprints.get(task.id);
  const matchesReview = approved && approved.command === task.command &&
    sourceFingerprint && approved.fingerprint === sourceFingerprint;
  const base = matchesReview && (EXPLICIT[task.id] ||
    (task.group === 'g12-preview' ? classifyG12(task) : classifyG9G10CoreOrBrowser(task)));
  const audited = Boolean(base);
  const spec = base || {
    purpose: 'Unaudited registered test (fail-closed retention across all runtime changes)',
    domains: ['shared-all'],
    grades: [9, 10, 12],
    chapters: [],
    shared: ['unaudited-fail-closed'],
    security: true,
    math: true,
    reuseEligible: false,
    directDeps: task.inputs,
    transitiveDeps: ['site/', 'development/'],
  };
  return {
    id: task.id,
    group: task.group,
    command: task.command,
    purpose: spec.purpose,
    measuredSeconds: calibratedSeconds(task),
    environment: environmentFor(task),
    engines: task.engines,
    domains: spec.domains,
    v1Domains: task.domains,
    directDeps: spec.directDeps,
    transitiveDeps: spec.transitiveDeps,
    gradeCoverage: spec.grades,
    chapterCoverage: spec.chapters,
    sharedCoverage: spec.shared,
    securityRelevant: Boolean(spec.security),
    mathRelevant: Boolean(spec.math),
    reuseEligible: spec.reuseEligible !== undefined ? Boolean(spec.reuseEligible) : true,
    audited,
    sourceFingerprint: sourceFingerprint || null,
  };
}

const inventory = tasks.map(buildEntry);
const inventoryById = new Map(inventory.map(entry => [entry.id, entry]));
const inventoryDigest = createHash('sha256').update(JSON.stringify(inventory)).digest('hex');

module.exports = {
  ALL_G9,
  ALL_G10,
  ALL_G12,
  inventory,
  inventoryById,
  inventoryDigest,
  buildEntry,
  sourceEvidence,
};
