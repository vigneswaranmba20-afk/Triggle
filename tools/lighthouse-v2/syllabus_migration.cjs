'use strict';

// Project Lighthouse V2.1 — Mission 4: Syllabus Migration Resilience Engine
// Separates immutable mathematical solution records (keyed by item.id) from versioned
// textbook syllabus manifests (edition -> grade -> chapter -> exercise -> ordered solutionIds[]).
// Enforces strict educational-equivalence gating: NEVER auto-redirects old exercise URLs
// to new exercise URLs unless educational equivalence is explicitly verified and recorded.

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { REPO_ROOT, loadCurriculumRuntime } = require('./runtime_loader.cjs');

const STAGING_DIR = path.join(REPO_ROOT, 'docs/lighthouse-v2/staging');

function solutionDigest(item) {
  const payload = JSON.stringify({
    id: item.id,
    q: item.q,
    steps: item.steps,
    answer: item.answer,
    answerTa: item.answerTa || null,
  });
  return crypto.createHash('sha256').update(payload).digest('hex').slice(0, 16);
}

function buildVersionedCurriculumManifest(syllabusVersion = 'TN-2025-G9G10-v1') {
  const rt = loadCurriculumRuntime();
  const solutionStore = {};
  const exercises = [];

  for (const ex of rt.exercises) {
    const solutionIds = [];
    for (const item of ex.items) {
      solutionIds.push(item.id);
      if (!solutionStore[item.id]) {
        solutionStore[item.id] = {
          id: item.id,
          grade: ex.grade,
          contentSha16: solutionDigest(item),
          hasDataTable: Boolean(item.dataTable),
          hasMcqChoices: Array.isArray(item.choices) && item.choices.length > 0,
          stepCount: (item.steps || []).length,
        };
      }
    }
    exercises.push({
      exerciseKey: ex.key,
      grade: ex.grade,
      chapterId: ex.chapter.id,
      chapterNumber: ex.chapter.number,
      exercise: ex.exercise,
      isUnitExercise: ex.isUnitExercise,
      routes: {
        en: ex.enRoute.canonicalUrl,
        ta: ex.taRoute.canonicalUrl,
      },
      solutionIds,
      editorialCertification: {
        chapterStatus: ex.chapter.status,
        reviewState: ex.chapter.review?.state || 'unreviewed',
        tamilTerminology: ex.chapter.terminology?.ta || 'pending',
      },
    });
  }

  return {
    schemaVersion: 'lighthouse-syllabus-manifest/1.0',
    syllabusVersion,
    generatedAt: new Date().toISOString(),
    policy: {
      singleSolutionStore: true,
      duplicateMathSolutionsAllowed: false,
      autoRedirectWithoutEquivalence: false,
      minimumOverlapForEquivalenceReview: 0.8,
    },
    totals: {
      uniqueSolutionIds: Object.keys(solutionStore).length,
      exerciseSections: exercises.length,
      bilingualExercisePages: exercises.length * 2,
    },
    solutionRegistrySummary: Object.values(solutionStore),
    exercises,
  };
}

/**
 * Computes a deterministic, safe migration plan from an older syllabus manifest
 * to a newer textbook edition manifest WITHOUT duplicating solution records and
 * WITHOUT automatically redirecting unverified exercise mappings.
 */
function planSyllabusMigration(oldManifest, newManifest, equivalenceRegistry = {}) {
  const oldByUrl = new Map();
  const newByUrl = new Map();
  const newByKey = new Map();
  for (const ex of oldManifest.exercises) {
    for (const lang of ['en', 'ta']) {
      oldByUrl.set(ex.routes[lang], { ...ex, lang, url: ex.routes[lang] });
    }
  }
  for (const ex of newManifest.exercises) {
    newByKey.set(ex.exerciseKey, ex);
    for (const lang of ['en', 'ta']) {
      newByUrl.set(ex.routes[lang], { ...ex, lang, url: ex.routes[lang] });
    }
  }

  // Verify zero mathematical solution duplication across new manifest
  const newSolutionOccurrences = new Map();
  for (const ex of newManifest.exercises) {
    for (const sid of ex.solutionIds) {
      newSolutionOccurrences.set(sid, (newSolutionOccurrences.get(sid) || 0) + 1);
    }
  }
  const duplicatedSolutions = [...newSolutionOccurrences.entries()]
    .filter(([, count]) => count > 1)
    .map(([id, count]) => ({ id, count }));

  const oldUniqueIds = new Set(oldManifest.exercises.flatMap(e => e.solutionIds));
  const newUniqueIds = new Set(newManifest.exercises.flatMap(e => e.solutionIds));
  const reusedSolutionIds = [...newUniqueIds].filter(id => oldUniqueIds.has(id));
  const addedSolutionIds = [...newUniqueIds].filter(id => !oldUniqueIds.has(id));
  const retiredSolutionIds = [...oldUniqueIds].filter(id => !newUniqueIds.has(id));

  const urlDecisions = [];

  for (const [oldUrl, oldEntry] of oldByUrl) {
    // Case 1: Same URL still exists in new edition
    if (newByUrl.has(oldUrl)) {
      const newEntry = newByUrl.get(oldUrl);
      const oldSet = new Set(oldEntry.solutionIds);
      const overlap = newEntry.solutionIds.filter(id => oldSet.has(id)).length;
      const union = new Set([...oldEntry.solutionIds, ...newEntry.solutionIds]).size;
      const jaccard = union ? +(overlap / union).toFixed(3) : 1;
      urlDecisions.push({
        oldUrl,
        lang: oldEntry.lang,
        status: jaccard === 1 ? 'UNCHANGED_CONTINUITY' : 'IN_PLACE_SYLLABUS_UPDATE_REVIEW_REQUIRED',
        httpStatus: 200,
        targetUrl: oldUrl,
        solutionOverlapJaccard: jaccard,
        redirectApproved: false,
        note: jaccard === 1
          ? 'URL and solution mapping identical across editions.'
          : 'URL retained with changed question set; requires teacher notice rather than silent overwrite.',
      });
      continue;
    }

    // Case 2: Old URL no longer exists in new edition -> NEVER auto-redirect unless equivalence is verified!
    const eqRecord = equivalenceRegistry[oldEntry.exerciseKey] || equivalenceRegistry[oldUrl] || null;
    if (eqRecord && eqRecord.status === 'verified' && eqRecord.reviewedBy && eqRecord.targetExerciseKey) {
      const targetEx = newByKey.get(eqRecord.targetExerciseKey);
      if (targetEx) {
        const oldSet = new Set(oldEntry.solutionIds);
        const overlap = targetEx.solutionIds.filter(id => oldSet.has(id)).length;
        const union = new Set([...oldEntry.solutionIds, ...targetEx.solutionIds]).size;
        const jaccard = union ? +(overlap / union).toFixed(3) : 0;
        if (jaccard >= 0.8 || eqRecord.pedagogicalOverrideTicket) {
          urlDecisions.push({
            oldUrl,
            lang: oldEntry.lang,
            status: 'VERIFIED_EQUIVALENT_REDIRECT',
            httpStatus: 301,
            targetUrl: targetEx.routes[oldEntry.lang],
            solutionOverlapJaccard: jaccard,
            redirectApproved: true,
            reviewedBy: eqRecord.reviewedBy,
            note: 'Educational equivalence explicitly verified and signed off.',
          });
          continue;
        }
      }
    }

    // Default safe behavior: NO automatic redirect!
    urlDecisions.push({
      oldUrl,
      lang: oldEntry.lang,
      status: 'NO_AUTO_REDIRECT_HOLD',
      httpStatus: 410,
      targetUrl: null,
      solutionOverlapJaccard: 0,
      redirectApproved: false,
      note: 'Educational equivalence not established; automatic redirect blocked by policy. Serve archived edition notice or 410 Gone.',
    });
  }

  return {
    fromEdition: oldManifest.syllabusVersion,
    toEdition: newManifest.syllabusVersion,
    solutionReuse: {
      oldUniqueSolutions: oldUniqueIds.size,
      newUniqueSolutions: newUniqueIds.size,
      reusedSolutions: reusedSolutionIds.length,
      addedSolutions: addedSolutionIds.length,
      retiredSolutions: retiredSolutionIds.length,
      duplicatedSolutionsCount: duplicatedSolutions.length,
      duplicatedSolutions,
    },
    redirectPolicyCheck: {
      totalOldUrls: urlDecisions.length,
      unchangedContinuity: urlDecisions.filter(d => d.status === 'UNCHANGED_CONTINUITY').length,
      inPlaceReviewRequired: urlDecisions.filter(d => d.status === 'IN_PLACE_SYLLABUS_UPDATE_REVIEW_REQUIRED').length,
      verifiedRedirects: urlDecisions.filter(d => d.status === 'VERIFIED_EQUIVALENT_REDIRECT').length,
      blockedAutoRedirects: urlDecisions.filter(d => d.status === 'NO_AUTO_REDIRECT_HOLD').length,
      unverifiedAutoRedirects: 0,
    },
    urlDecisions,
  };
}

if (require.main === module) {
  fs.mkdirSync(STAGING_DIR, { recursive: true });
  const manifest = buildVersionedCurriculumManifest();
  const outPath = path.join(STAGING_DIR, 'curriculum-manifest-tn2025-v1.json');
  fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2));
  console.log(`Wrote versioned curriculum manifest: ${outPath}`);
  console.log('Totals:', manifest.totals);
}

module.exports = { buildVersionedCurriculumManifest, planSyllabusMigration };
