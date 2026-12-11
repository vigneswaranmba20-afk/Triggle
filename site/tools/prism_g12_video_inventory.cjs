#!/usr/bin/env node
'use strict';

// Read-only repository audit. Writes only the requested inventory output.
// Usage: node site/tools/prism_g12_video_inventory.cjs /absolute/repository /absolute/output.json
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const repository = path.resolve(process.argv[2] || '.');
const output = path.resolve(process.argv[3] || 'concept_inventory.json');
assert(!output.startsWith(repository + path.sep), 'Write the inventory outside the repository');
const read = relative => fs.readFileSync(path.join(repository, relative), 'utf8');
const json = relative => JSON.parse(read(relative));
const git = (...args) => execFileSync('git', args, { cwd: repository, encoding: 'utf8' }).trim();
const sha256 = text => crypto.createHash('sha256').update(text).digest('hex');
const commit = git('rev-parse', 'HEAD');
const repositoryUrl = 'https://github.com/vigneswaranmba20-afk/Triggle';
const sourceLink = relative => `${repositoryUrl}/blob/${commit}/${relative}`;

const catalogue = JSON.parse(execFileSync('python3', ['-B', '-c', [
  'import sys,json',
  "sys.path.insert(0,'development/g12')",
  'from infinity import catalogue,algebra,calculus,geometry,probability',
  'data=catalogue()',
  'origins={}',
  'for module in (algebra,calculus,geometry,probability):',
  "    origins.update({x['id']:'development/g12/infinity/'+module.__name__.split('.')[-1]+'.py' for x in module.LESSONS})",
  "origins.update({x['id']:'development/g12/infinity/legacy_checkpoints.py' for x in data['legacyConcepts']})",
  "data['_originById']=origins",
  'print(json.dumps(data,ensure_ascii=False))',
].join('\n')], { cwd: repository, encoding: 'utf8', maxBuffer: 12 * 1024 * 1024 }));

const environment = Object.fromEntries(read('development/g12/production.env').split(/\r?\n/)
  .filter(line => line && !line.startsWith('#')).map(line => line.split('=')));
assert.equal(environment.G12_INFINITY_RELEASE, 'RELEASED');
assert.equal(environment.G12_PRISM_FUSION_RELEASE, 'RELEASED');
assert.equal(environment.G12_SOCRATES_RELEASE, 'HOLD', 'Re-audit concept route interception if Socrates pilot release changes');

const context = vm.createContext({ window: {} });
for (const relative of ['development/g12/prism_fusion/lessons.js', 'development/g12/prism_fusion/media.js']) {
  vm.runInContext(read(relative), context, { filename: relative, timeout: 1000 });
}
const prismSource = read('development/g12/web/prism.js');
const privateReturn = 'return Object.freeze({mount,dispose,continueExploration});';
assert.equal(prismSource.split(privateReturn).length, 2, 'PRISM internals changed; update the audit parser');
// Expose catalog data in this isolated audit VM only. No source file is modified.
vm.runInContext(prismSource.replace(privateReturn, 'return Object.freeze({rows,routes});'), context, {
  filename: 'development/g12/web/prism.js (in-memory audit)', timeout: 1000,
});
const { PrismFusion: fusion, PrismFusionMedia: fusionMedia, PrismLessons: prism } = context.window;
const prismById = new Map(prism.rows.map(clip => [clip.id, clip]));
const historicalMedia = json('docs/curriculum/grade-12/prism-fusion/media.json');
const mediaById = new Map(historicalMedia.map(clip => [clip.id, clip]));
const fusionCoverage = json('docs/curriculum/grade-12/prism-fusion/coverage.json');
const fusionById = new Map(fusionCoverage.concepts.map(concept => [concept.id, concept]));
const sourceSections = json('docs/infinity/sections-2025.json');
const sectionById = new Map(sourceSections.sections.map(section => [section.section, section]));
const registry = json('docs/infinity/coverage-registry.json');
const sourceRegister = json('docs/curriculum/sources.json');
const textbookManifest = json('docs/reference-library/2025-user-textbook-manifest.json');
const legacyManifest = json('site/data/video-lessons.json');
const auditWarnings = [];
const concepts = [];

function textbookReferences(chapter) {
  return textbookManifest.books.filter(book => book.grade === 12 && book.chapterNumbers.includes(chapter)).map(book => {
    const drive = sourceRegister.sources.find(source => source.grade === 12 && source.language === book.medium && source.volume === book.volume);
    const chapterIndex = book.chapterNumbers.indexOf(chapter);
    return {
      language: book.medium,
      volume: book.volume,
      title: book.fileName,
      sha256: book.sha256,
      driveId: drive?.id ?? null,
      driveUrl: drive?.url ?? null,
      editionClaim: book.editionClaim,
      imprintPdfPage: book.imprintPdfPage,
      chapterStartPrintedPage: book.printedStartPages[chapterIndex],
      sourceFiles: ['docs/reference-library/2025-user-textbook-manifest.json', 'docs/curriculum/sources.json'],
      verification: 'Existing repository metadata only; source PDF not reopened for this export',
    };
  });
}

function clipRecord(clip, mappingSource) {
  const ledger = mediaById.get(clip.id);
  const matchingLedger = ledger?.src === clip.src ? ledger : null;
  if (ledger && !matchingLedger) auditWarnings.push(`Historical media URL differs from active URL for ${clip.id}; old hash and delivery evidence not reused.`);
  const repeatedInPrism = prism.rows.some(row => row.src === clip.src);
  const repeatedInFusion = Object.values(fusionMedia).some(list => list.some(row => row.src === clip.src));
  return {
    id: clip.id,
    title: clip.title,
    url: clip.src,
    duration: clip.duration,
    durationSeconds: matchingLedger?.durationSeconds ?? null,
    language: matchingLedger?.language ?? 'en',
    sha256: clip.sha ?? matchingLedger?.sha256 ?? null,
    activeMappingSource: mappingSource,
    sourceFiles: [...new Set([
      mappingSource,
      ...(repeatedInPrism ? ['development/g12/web/prism.js'] : []),
      ...(repeatedInFusion ? ['development/g12/prism_fusion/media.js'] : []),
      ...(matchingLedger ? ['docs/curriculum/grade-12/prism-fusion/media.json'] : []),
    ])],
    historicalLedgerStatus: matchingLedger?.status ?? null,
    historicalDeliveryEvidence: matchingLedger ? {
      rangeHttpStatus: matchingLedger.rangeHttpStatus ?? null,
      contentType: matchingLedger.contentType ?? null,
      bytes: matchingLedger.bytes ?? null,
      contentMatch: matchingLedger.contentMatch ?? null,
    } : null,
    currentDeliveryVerification: 'not_retested_by_this_inventory_export',
    completeConceptContentReview: 'pending',
    captionsAndTranscriptReview: 'pending_no_per_clip_runtime_fields',
  };
}

for (let chapter = 1; chapter <= 12; chapter++) {
  const fusionJourney = fusion.journey(chapter);
  const useFusion = fusionJourney.length > 0;
  // This reproduces InfinityReview.journey, including Fusion replacement.
  const journey = useFusion ? fusionJourney : [...catalogue.legacyConcepts, ...catalogue.lessons]
    .filter(concept => concept.chapter === chapter)
    .map(concept => ({ ...concept, route: concept.route || `concept/${concept.id}` }));
  for (const concept of journey) {
    const route = concept.route;
    const oldCoverage = fusionById.get(concept.id);
    const legacySectionRows = registry.sections.filter(section => (section.productionRoutes || []).includes(`#${route}`));
    const sections = [...new Set(concept.sections?.length ? concept.sections : legacySectionRows.map(row => row.section))];
    const sectionReferences = sections.map(section => {
      const exact = sectionById.get(section);
      const ancestor = !exact ? sectionById.get(section.split('.').slice(0, 2).join('.')) : null;
      const row = exact || ancestor;
      return {
        section,
        indexedSection: row?.section ?? null,
        locatorType: exact ? 'section_start' : ancestor ? 'parent_section_start' : 'no_indexed_locator',
        heading: row?.heading ?? null,
        volume: row?.volume ?? null,
        sourcePrinted: row?.sourcePrinted ?? null,
        sourcePdf: row?.sourcePdf ?? null,
        indexedSubsections: row?.indexedSubsections ?? [],
        sourceFile: 'docs/infinity/sections-2025.json',
        verification: 'Inherited repository locator; this export did not inspect PDF pages',
      };
    });
    const config = prism.routes[route];
    const runtimeClips = useFusion ? (fusionMedia[route] || []) : config
      ? [config.primary, ...config.extra].filter(Boolean).map(id => {
        assert(prismById.has(id), `Missing PRISM object ${id}`);
        return prismById.get(id);
      }) : [];
    const mappingSource = useFusion ? 'development/g12/prism_fusion/media.js' : 'development/g12/web/prism.js';
    const clips = runtimeClips.map(clip => clipRecord(clip, mappingSource));
    const origin = useFusion ? 'development/g12/prism_fusion/lessons.js' : catalogue._originById[concept.id];
    assert(origin, `Unknown concept source ${concept.id}`);
    const sourceFiles = [...new Set([
      origin,
      'development/g12/infinity/infinity.js',
      'development/g12/web/reader.js',
      'development/g12/production.env',
      mappingSource,
      'docs/infinity/sections-2025.json',
      ...(legacySectionRows.length ? ['docs/infinity/coverage-registry.json'] : []),
      ...(oldCoverage ? ['docs/curriculum/grade-12/prism-fusion/coverage.json'] : []),
    ])];
    concepts.push({
      sequence: concepts.length + 1,
      grade: 12,
      chapter,
      id: concept.id,
      route,
      canonicalRoute: `#${route}`,
      canonicalUrl: `https://samacheermaths.in/site/g12-preview/#${route}`,
      title: concept.title,
      runtimeCatalog: useFusion ? 'prism_fusion' : catalogue.legacyConcepts.some(row => row.id === concept.id) ? 'legacy_matrix_or_complex_lab' : 'infinity_authored_concept',
      rawMappingStatus: clips.length ? 'video_mapped' : 'no_video_mapped',
      existingClipCount: clips.length,
      existingClips: clips,
      completionStatus: 'complete_concept_video_not_certified',
      contentReviewStatus: clips.length ? 'existing_clip_content_review_pending' : 'no_existing_clip_to_review',
      productionWorkStatus: clips.length ? 'review_existing_media_against_entire_concept_then_fill_gaps' : 'concept_video_required',
      desiredOutcome: 'One complete concept-targeted video for this canonical concept; reuse only after content review',
      textbookSections: sections,
      exerciseReference: concept.exercise ?? null,
      sourceRefs: {
        textbooks: textbookReferences(chapter),
        sectionReferences,
        fusionCoverageRecord: oldCoverage ? {
          id: oldCoverage.id,
          section: oldCoverage.section,
          sectionStartPrintedPage: oldCoverage.sectionStartPrintedPage ?? null,
          sectionStartPdfPage: oldCoverage.sectionStartPdfPage ?? null,
          objective: oldCoverage.objective ?? null,
          sourceNote: oldCoverage.sourceNote ?? null,
          existingRemainingNotes: oldCoverage.remaining ?? [],
          sourceFile: 'docs/curriculum/grade-12/prism-fusion/coverage.json',
          verification: 'Inherited repository evidence; no new textbook or editorial verification claimed',
        } : null,
        inheritedSourceRefs: concept.sourceRefs ?? null,
      },
      sourceFiles: sourceFiles.map(relative => ({ path: relative, url: sourceLink(relative) })),
    });
  }
}

assert.equal(concepts.length, 63, 'The agreed inventory is 63 concepts; reconcile a changed runtime before continuing');
assert.equal(new Set(concepts.map(concept => concept.route)).size, concepts.length);
const clips = concepts.flatMap(concept => concept.existingClips);
const uniqueClips = new Map();
for (const concept of concepts) for (const clip of concept.existingClips) {
  if (!uniqueClips.has(clip.url)) uniqueClips.set(clip.url, { id: clip.id, title: clip.title, url: clip.url, conceptRoutes: [] });
  uniqueClips.get(clip.url).conceptRoutes.push(concept.canonicalRoute);
}
const byChapter = Array.from({ length: 12 }, (_, index) => {
  const chapter = index + 1;
  const rows = concepts.filter(concept => concept.chapter === chapter);
  return {
    chapter,
    concepts: rows.length,
    conceptsWithMappedVideo: rows.filter(concept => concept.existingClips.length).length,
    conceptsWithoutMappedVideo: rows.filter(concept => !concept.existingClips.length).length,
    uniqueMappedVideoFiles: new Set(rows.flatMap(concept => concept.existingClips.map(clip => clip.url))).size,
    conceptRoutes: rows.map(concept => concept.canonicalRoute),
  };
});
const repeatedCatalogObjects = prism.rows.filter(clip => Object.values(fusionMedia).some(list => list.some(item => item.src === clip.src))).map(clip => ({ id: clip.id, url: clip.src }));
const trackedSources = [...new Set([
  ...concepts.flatMap(concept => concept.sourceFiles.map(source => source.path)),
  ...clips.flatMap(clip => clip.sourceFiles),
  'development/g12/infinity/__init__.py',
  'development/g12/infinity/legacy_checkpoints.py',
  'docs/curriculum/sources.json',
  'docs/reference-library/2025-user-textbook-manifest.json',
  'site/data/video-lessons.json',
])].sort();
const result = {
  schemaVersion: 1,
  title: 'Grade 12 — all 63 concept video production inventory',
  scope: {
    grade: 12,
    targetConceptVideos: 63,
    scopeBasis: 'User explicitly requested 63 concept videos; historical >=8/10 production cutoff does not limit this inventory',
    language: 'English narration; preserve access from both interface languages',
    unit: 'Canonical concept index route, excluding chapter pages, workshops, exercises, and duplicate media catalog entries',
  },
  sourceRevision: {
    repository: repositoryUrl,
    commit,
    committedAt: git('show', '-s', '--format=%cI', 'HEAD'),
    workingTreeStatus: git('status', '--short'),
    productionEnvironment: environment,
  },
  methodology: {
    routeEnumeration: 'Evaluate current PrismFusion.journey; for chapters without a Fusion journey use Infinity catalogue legacyConcepts + authored lessons, exactly as InfinityReview.journey',
    mediaEnumeration: 'Use Fusion media for Fusion routes and PRISM route configurations for remaining routes; deduplicate videos by exact active URL',
    sourceEvidence: 'Copy existing repository section/page/book/Drive metadata; this export does not inspect the textbook PDFs',
    playbackEvidence: 'No new network requests or playback checks performed',
    completionBoundary: 'A mapped clip is not proof of whole-concept mathematical coverage, narration accuracy, accessibility, or editorial certification',
    parser: 'build_concept_inventory.cjs',
    command: 'node build_concept_inventory.cjs /absolute/path/to/Triggle /absolute/path/to/concept_inventory.json',
  },
  summary: {
    canonicalConcepts: concepts.length,
    conceptsWithMappedVideo: concepts.filter(concept => concept.existingClips.length).length,
    conceptsWithoutMappedVideo: concepts.filter(concept => !concept.existingClips.length).length,
    uniqueMappedConceptVideoFiles: uniqueClips.size,
    activeRouteVideoMappings: clips.length,
    existingMappedConceptsRequiringContentReview: concepts.filter(concept => concept.existingClips.length).length,
    wholeConceptVideoCertificationsEstablishedByThisExport: 0,
    repeatedObjectsAcrossLegacyAndFusionCatalogs: repeatedCatalogObjects.length,
    additionalLegacyQuestionVideosExcluded: legacyManifest.lessons.filter(clip => clip.class === 12).length,
    conceptsWithTextbookSectionMetadata: concepts.filter(concept => concept.textbookSections.length).length,
    byChapter,
  },
  repeatedCatalogObjects,
  uniqueMappedConceptVideos: [...uniqueClips.values()],
  excludedLegacyQuestionVideos: legacyManifest.lessons.filter(clip => clip.class === 12).map(clip => ({
    id: clip.id, title: clip.title, questionId: clip.questionId, video: clip.video,
    historicalStatus: clip.status, reasonExcluded: 'Question-specific legacy media; not a canonical concept route',
    sourceFile: 'site/data/video-lessons.json',
  })),
  sourceFileDigests: trackedSources.map(relative => ({ path: relative, sha256: sha256(read(relative)), url: sourceLink(relative) })),
  auditWarnings,
  concepts,
};
assert.equal(result.summary.conceptsWithMappedVideo, 23);
assert.equal(result.summary.conceptsWithoutMappedVideo, 40);
assert.equal(result.summary.uniqueMappedConceptVideoFiles, 26);
assert.equal(result.summary.repeatedObjectsAcrossLegacyAndFusionCatalogs, 5);
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ output, bytes: fs.statSync(output).size, summary: result.summary, warnings: result.auditWarnings }, null, 2));
