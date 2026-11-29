'use strict';

// Project Lighthouse V2.1 — Mission 3: Staged SEO Rollout & Sitemap Preparation
// Prepares (WITHOUT activating!) controlled release manifests, Wave 1 Top 20 priority
// inventory (40 bilingual pages), staged sitemap previews (preserving all 40 existing
// production URLs verbatim), and chapter-to-exercise internal linking maps.

const fs = require('node:fs');
const path = require('node:path');
const { REPO_ROOT, PUBLIC_BASE, loadCurriculumRuntime, escAttr } = require('./runtime_loader.cjs');

const DOCS_DIR = path.join(REPO_ROOT, 'docs/lighthouse-v2');
const STAGING_DIR = path.join(DOCS_DIR, 'staging');

const WAVE1_PRIORITY_SPECS = [
  { rank: 1,  grade: 10, chapterId: 'g10-ch1', exercise: '1.1', rationale: 'Highest-search TN SSLC Class 10 opening exercise (Cartesian products & ordered pairs); clean EN/TA foundation.' },
  { rank: 2,  grade: 10, chapterId: 'g10-ch1', exercise: '1.3', rationale: 'Core Class 10 Functions exercise with authored SVG diagrams and high exam weight.' },
  { rank: 3,  grade: 10, chapterId: 'g10-ch2', exercise: '2.1', rationale: 'Euclid’s Division Lemma — perennial 2-mark & 5-mark TN board exam queries.' },
  { rank: 4,  grade: 10, chapterId: 'g10-ch2', exercise: '2.5', rationale: 'Arithmetic Progression (AP) — top-searched Class 10 sequence problem set.' },
  { rank: 5,  grade: 10, chapterId: 'g10-ch2', exercise: '2.7', rationale: 'Geometric Progression (GP) — high-intent Class 10 board revision exercise.' },
  { rank: 6,  grade: 10, chapterId: 'g10-ch3', exercise: '3.1', rationale: 'Linear systems in 3 variables — major 5-mark board exam search cluster.' },
  { rank: 7,  grade: 10, chapterId: 'g10-ch3', exercise: '3.11', rationale: 'Quadratic equations by completing square & quadratic formula — peak student demand.' },
  { rank: 8,  grade: 10, chapterId: 'g10-ch4', exercise: '4.2', rationale: 'Thales / Basic Proportionality & Angle Bisector theorems — high-value geometry proofs & figures.' },
  { rank: 9,  grade: 10, chapterId: 'g10-ch5', exercise: '5.1', rationale: 'Area of triangle & quadrilateral — guaranteed Class 10 5-mark board question.' },
  { rank: 10, grade: 10, chapterId: 'g10-ch5', exercise: '5.2', rationale: 'Slope & collinearity with DiagramGuard inline coordinate plots.' },
  { rank: 11, grade: 10, chapterId: 'g10-ch6', exercise: '6.1', rationale: 'Trigonometric identities — very high organic search volume in EN & TA.' },
  { rank: 12, grade: 10, chapterId: 'g10-ch6', exercise: '6.2', rationale: 'Heights & distances (elevation) with clean bilingual geometry SVG figures.' },
  { rank: 13, grade: 10, chapterId: 'g10-ch7', exercise: '7.1', rationale: 'Mensuration (CSA/TSA of cylinder, cone, sphere) — top 5-mark board exam topic.' },
  { rank: 14, grade: 10, chapterId: 'g10-ch8', exercise: '8.1', rationale: 'Standard deviation & variance — exercises dataTable + resolved ₹ KaTeX currency metrics.' },
  { rank: 15, grade: 9,  chapterId: 'g9-ch1',  exercise: '1.1', rationale: 'Top-searched Class 9 opening exercise (Set Language); strong EN/TA search demand.' },
  { rank: 16, grade: 9,  chapterId: 'g9-ch2',  exercise: '2.1', rationale: 'Class 9 Real Numbers foundational exercise with high academic-year traffic.' },
  { rank: 17, grade: 9,  chapterId: 'g9-ch3',  exercise: '3.1', rationale: 'Class 9 Polynomials core exercise — high search demand across Tamil Nadu.' },
  { rank: 18, grade: 9,  chapterId: 'g9-ch5',  exercise: '5.2', rationale: 'Class 9 Distance Formula with DiagramGuard coordinate plots.' },
  { rank: 19, grade: 9,  chapterId: 'g9-ch6',  exercise: '6.1', rationale: 'Class 9 Trigonometry ratios — high search demand and angle figure rendering.' },
  { rank: 20, grade: 9,  chapterId: 'g9-ch8',  exercise: '8.1', rationale: 'Class 9 Statistics (Arithmetic Mean) — exercises complete bilingual dataTables.' },
];

function buildSitemapXml(existingRoutes, exerciseRecords, commentBanner) {
  const entry = (loc, enHref, taHref) =>
    '  <url>\n' +
    `    <loc>${escAttr(loc)}</loc>\n` +
    `    <xhtml:link rel="alternate" hreflang="en" href="${escAttr(enHref)}"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="ta" href="${escAttr(taHref)}"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escAttr(enHref)}"/>\n` +
    '  </url>';

  const existingEntries = existingRoutes.flatMap(route => {
    const enUrl = PUBLIC_BASE + route;
    const taUrl = PUBLIC_BASE + route + (route ? '&' : '?') + 'lang=ta';
    return [entry(enUrl, enUrl, taUrl), entry(taUrl, enUrl, taUrl)];
  });

  const exerciseEntries = exerciseRecords.flatMap(ex => [
    entry(ex.enRoute.canonicalUrl, ex.enRoute.canonicalUrl, ex.taRoute.canonicalUrl),
    entry(ex.taRoute.canonicalUrl, ex.enRoute.canonicalUrl, ex.taRoute.canonicalUrl),
  ]);

  return `<?xml version="1.0" encoding="UTF-8"?>\n<!-- ${commentBanner} -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[...existingEntries, ...exerciseEntries].join('\n')}\n</urlset>\n`;
}

function prepareSeoRollout() {
  fs.mkdirSync(STAGING_DIR, { recursive: true });
  const rt = loadCurriculumRuntime();

  const existingCoreRoutes = [''];
  for (const grade of [9, 10]) {
    existingCoreRoutes.push(`?class=${grade}`);
    const row = rt.curriculum.grades.find(g => g.grade === grade);
    for (const ch of row.chapters) existingCoreRoutes.push(`?class=${grade}&chapter=${ch.id}`);
  }

  const byKey = new Map(rt.exercises.map(ex => [`${ex.grade}:${ex.chapter.id}:${ex.exercise}`, ex]));
  const wave1 = WAVE1_PRIORITY_SPECS.map(spec => {
    const ex = byKey.get(`${spec.grade}:${spec.chapterId}:${spec.exercise}`);
    if (!ex) throw Error(`Wave 1 exercise not found: ${spec.grade}:${spec.chapterId}:${spec.exercise}`);
    return {
      rank: spec.rank,
      grade: ex.grade,
      chapterId: ex.chapter.id,
      chapterNumber: ex.chapter.number,
      chapterTitleEn: ex.chapter.title.en,
      chapterTitleTa: ex.chapter.title.ta,
      exercise: ex.exercise,
      questionCount: ex.items.length,
      dataTables: ex.items.filter(i => !!i.dataTable).length,
      mcqStructured: ex.items.filter(i => Array.isArray(i.choices) && i.choices.length > 0).length,
      enUrl: ex.enRoute.canonicalUrl,
      taUrl: ex.taRoute.canonicalUrl,
      rationale: spec.rationale,
      teacherSignOffStatus: 'PENDING_EDITORIAL_REVIEW',
    };
  });

  const wave1Set = new Set(WAVE1_PRIORITY_SPECS.map(s => `${s.grade}:${s.chapterId}:${s.exercise}`));
  const wave2Exercises = rt.exercises.filter(ex => ex.grade === 10 && !wave1Set.has(`${ex.grade}:${ex.chapter.id}:${ex.exercise}`));
  const wave3Exercises = rt.exercises.filter(ex => ex.grade === 9 && !wave1Set.has(`${ex.grade}:${ex.chapter.id}:${ex.exercise}`));

  const releaseManifest = {
    schemaVersion: 'lighthouse-release-manifest/2.1',
    generatedAt: new Date().toISOString(),
    activated: false,
    productionDeploymentBlockedPendingApproval: true,
    liveProductionSitemapUrls: existingCoreRoutes.length * 2,
    privatePrototypeRobotsMeta: 'noindex, nofollow',
    existingIndexedUrlContinuity: {
      preservedCoreUrls: existingCoreRoutes.length * 2,
      policy: 'All 40 Lighthouse V1.0 production URLs (Home, Class 9, Class 10, 17 Chapters in EN & TA) remain unchanged and indexed as the SPA directory/chapter layer.',
    },
    waves: [
      {
        wave: 1,
        name: 'Wave 1 — Priority Board-Exam & Core Pilot',
        status: 'STAGED_NOT_ACTIVATED',
        exerciseCount: wave1.length,
        pageCount: wave1.length * 2,
        cumulativeTotalSitemapUrls: existingCoreRoutes.length * 2 + wave1.length * 2,
        entryCriteria: [
          '100% pass in 258-page Lighthouse V2.1 validation suite (0 blocking defects)',
          'Teacher Editorial Review Checklist signed off for Wave 1 20 exercises',
          'Explicit owner production release approval',
        ],
        soakWindowDays: 14,
        successMetrics: [
          'Zero crawl errors / 5xx / soft-404 spikes in Google Search Console',
          'Reciprocal EN/TA hreflang accepted with zero duplicate canonical warnings',
          'Mobile Core Web Vitals (LCP <= 2.5s, CLS <= 0.1, INP <= 200ms) green',
          'Zero regressions to existing 40 core URLs or PWA offline installability',
        ],
        exercises: wave1.map(w => ({ grade: w.grade, chapterId: w.chapterId, exercise: w.exercise, enUrl: w.enUrl, taUrl: w.taUrl })),
      },
      {
        wave: 2,
        name: 'Wave 2 — Complete Class 10 Curriculum',
        status: 'PLANNED_NOT_ACTIVATED',
        exerciseCount: wave2Exercises.length,
        pageCount: wave2Exercises.length * 2,
        cumulativeTotalSitemapUrls: existingCoreRoutes.length * 2 + (wave1.length + wave2Exercises.length) * 2,
        entryCriteria: [
          'Wave 1 14-day Search Console & CWV soak passed',
          'Teacher Editorial Review sign-off for remaining Class 10 chapters',
          'Explicit owner approval for Wave 2 promotion',
        ],
        exercises: wave2Exercises.map(ex => ({ grade: ex.grade, chapterId: ex.chapter.id, exercise: ex.exercise, enUrl: ex.enRoute.canonicalUrl, taUrl: ex.taRoute.canonicalUrl })),
      },
      {
        wave: 3,
        name: 'Wave 3 — Complete Class 9 Curriculum (Full 258 Pages)',
        status: 'PLANNED_NOT_ACTIVATED',
        exerciseCount: wave3Exercises.length,
        pageCount: wave3Exercises.length * 2,
        cumulativeTotalSitemapUrls: existingCoreRoutes.length * 2 + rt.exercises.length * 2,
        entryCriteria: [
          'Wave 2 14-day soak passed with clean indexation',
          'Teacher Editorial Review sign-off for remaining Class 9 chapters',
          'Explicit owner approval for Wave 3 promotion',
        ],
        exercises: wave3Exercises.map(ex => ({ grade: ex.grade, chapterId: ex.chapter.id, exercise: ex.exercise, enUrl: ex.enRoute.canonicalUrl, taUrl: ex.taRoute.canonicalUrl })),
      },
    ],
  };

  // Chapter-to-exercise internal linking map (staged data file — NOT wired into live app yet)
  const chapterLinkMap = {};
  for (const ex of rt.exercises) {
    if (!chapterLinkMap[ex.chapter.id]) {
      chapterLinkMap[ex.chapter.id] = {
        grade: ex.grade,
        chapterId: ex.chapter.id,
        chapterNumber: ex.chapter.number,
        chapterUrlEn: `${PUBLIC_BASE}?class=${ex.grade}&chapter=${ex.chapter.id}`,
        chapterUrlTa: `${PUBLIC_BASE}?class=${ex.grade}&chapter=${ex.chapter.id}&lang=ta`,
        exercises: [],
      };
    }
    chapterLinkMap[ex.chapter.id].exercises.push({
      exercise: ex.exercise,
      isUnitExercise: ex.isUnitExercise,
      questionCount: ex.items.length,
      wave: wave1Set.has(`${ex.grade}:${ex.chapter.id}:${ex.exercise}`) ? 1 : (ex.grade === 10 ? 2 : 3),
      enUrl: ex.enRoute.canonicalUrl,
      taUrl: ex.taRoute.canonicalUrl,
      enRelFromSite: './' + ex.enRoute.relPath,
      taRelFromSite: './' + ex.taRoute.relPath,
    });
  }

  // Write staged JSON & XML files
  fs.writeFileSync(path.join(STAGING_DIR, 'wave1-priority-inventory.json'), JSON.stringify({ generatedAt: releaseManifest.generatedAt, count: wave1.length, bilingualPages: wave1.length * 2, items: wave1 }, null, 2));
  fs.writeFileSync(path.join(STAGING_DIR, 'release-manifest.json'), JSON.stringify(releaseManifest, null, 2));
  fs.writeFileSync(path.join(STAGING_DIR, 'chapter-exercise-link-map.json'), JSON.stringify({ generatedAt: releaseManifest.generatedAt, activated: false, chapters: chapterLinkMap }, null, 2));

  const wave1Records = WAVE1_PRIORITY_SPECS.map(s => byKey.get(`${s.grade}:${s.chapterId}:${s.exercise}`));
  const xmlWave1 = buildSitemapXml(
    existingCoreRoutes,
    wave1Records,
    'STAGED PREVIEW ONLY — NOT ACTIVATED IN PRODUCTION. Preserves 40 live core URLs + adds 40 Wave 1 exercise URLs (80 total).'
  );
  const xmlFull298 = buildSitemapXml(
    existingCoreRoutes,
    rt.exercises,
    'STAGED PREVIEW ONLY — NOT ACTIVATED IN PRODUCTION. Preserves 40 live core URLs + adds all 258 exercise URLs (298 total).'
  );
  fs.writeFileSync(path.join(STAGING_DIR, 'staged-sitemap-wave1-preview.xml'), xmlWave1);
  fs.writeFileSync(path.join(STAGING_DIR, 'staged-sitemap-full-298-preview.xml'), xmlFull298);

  console.log(`Prepared Mission 3 staged SEO artifacts in ${STAGING_DIR}`);
  console.log({
    liveProductionSitemapUrls: 40,
    wave1Exercises: wave1.length,
    wave1Pages: wave1.length * 2,
    wave2Exercises: wave2Exercises.length,
    wave2Pages: wave2Exercises.length * 2,
    wave3Exercises: wave3Exercises.length,
    wave3Pages: wave3Exercises.length * 2,
    totalExercises: rt.exercises.length,
    totalExercisePages: rt.exercises.length * 2,
    stagedWave1SitemapUrls: 40 + wave1.length * 2,
    stagedFullSitemapUrls: 40 + rt.exercises.length * 2,
  });
}

if (require.main === module) {
  prepareSeoRollout();
}

module.exports = { prepareSeoRollout, WAVE1_PRIORITY_SPECS };
