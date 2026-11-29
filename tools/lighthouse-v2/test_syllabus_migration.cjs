'use strict';

// Automated verification for Mission 4: Syllabus Migration Resilience
// Proves:
//   1. Versioned manifests incorporate textbook renumbering/splitting/additions with 0 duplicated mathematical solutions.
//   2. Old exercise URLs are NEVER automatically redirected unless educational equivalence is explicitly verified.

const assert = require('node:assert/strict');
const { buildVersionedCurriculumManifest, planSyllabusMigration } = require('./syllabus_migration.cjs');

const v1 = buildVersionedCurriculumManifest('TN-2025-G9G10-v1');
assert.equal(v1.totals.exerciseSections, 129, 'Expected 129 exercise sections in TN-2025-v1');
assert.equal(v1.totals.bilingualExercisePages, 258, 'Expected 258 bilingual exercise pages in TN-2025-v1');
assert.equal(v1.totals.uniqueSolutionIds, 1611, 'Expected 1,611 unique solution IDs in TN-2025-v1');

// Simulate a hypothetical TN-2027-G9G10-v2 textbook revision:
// - Case A: g10-ch1 Exercise 1.1 renumbered to Exercise 1.2 (same solutionIds, equivalence VERIFIED)
// - Case B: g10-ch1 Exercise 1.2 renumbered to Exercise 1.3 (same solutionIds, equivalence UNVERIFIED)
// - Case C: g9-ch1 Exercise 1.1 split into Exercise 1.1A and 1.1B (zero duplicated solutions, NO auto-redirect)
// - Case D: g9-ch9 Exercise 9.3 retired completely (NO auto-redirect -> 410 hold)
// - Case E: g10-ch8 Exercise 8.1 keeps same URL but replaces 2 questions with 2 new solutionIds (in-place review flagged)
const v2Exercises = [];
for (const ex of v1.exercises) {
  if (ex.exerciseKey === 'g10-g10-ch1-1.1') {
    v2Exercises.push({
      ...ex,
      exerciseKey: 'g10-g10-ch1-1.2-v2',
      exercise: '1.2',
      routes: {
        en: 'https://samacheermaths.in/site/class-10/chapter-1-relations-and-functions/exercise-1-2-v2/',
        ta: 'https://samacheermaths.in/site/ta/class-10/chapter-1-relations-and-functions/exercise-1-2-v2/',
      },
    });
  } else if (ex.exerciseKey === 'g10-g10-ch1-1.2') {
    v2Exercises.push({
      ...ex,
      exerciseKey: 'g10-g10-ch1-1.3-v2',
      exercise: '1.3',
      routes: {
        en: 'https://samacheermaths.in/site/class-10/chapter-1-relations-and-functions/exercise-1-3-v2/',
        ta: 'https://samacheermaths.in/site/ta/class-10/chapter-1-relations-and-functions/exercise-1-3-v2/',
      },
    });
  } else if (ex.exerciseKey === 'g9-g9-ch1-1.1') {
    const mid = Math.ceil(ex.solutionIds.length / 2);
    v2Exercises.push({
      ...ex,
      exerciseKey: 'g9-g9-ch1-1.1a',
      exercise: '1.1a',
      routes: {
        en: 'https://samacheermaths.in/site/class-9/chapter-1-set-language/exercise-1-1a/',
        ta: 'https://samacheermaths.in/site/ta/class-9/chapter-1-set-language/exercise-1-1a/',
      },
      solutionIds: ex.solutionIds.slice(0, mid),
    });
    v2Exercises.push({
      ...ex,
      exerciseKey: 'g9-g9-ch1-1.1b',
      exercise: '1.1b',
      routes: {
        en: 'https://samacheermaths.in/site/class-9/chapter-1-set-language/exercise-1-1b/',
        ta: 'https://samacheermaths.in/site/ta/class-9/chapter-1-set-language/exercise-1-1b/',
      },
      solutionIds: ex.solutionIds.slice(mid),
    });
  } else if (ex.exerciseKey === 'g9-g9-ch9-9.3') {
    // Retired in simulated v2 edition
    continue;
  } else if (ex.exerciseKey === 'g10-g10-ch8-8.1') {
    v2Exercises.push({
      ...ex,
      solutionIds: [...ex.solutionIds.slice(0, -2), 'c10-8-ex8-1-q16-tn2027', 'c10-8-ex8-1-q17-tn2027'],
    });
  } else {
    v2Exercises.push(ex);
  }
}

const v2 = {
  ...v1,
  syllabusVersion: 'TN-2027-G9G10-v2-sim',
  exercises: v2Exercises,
};

// ONLY Case A has explicit verified teacher equivalence!
const equivalenceRegistry = {
  'g10-g10-ch1-1.1': {
    status: 'verified',
    targetExerciseKey: 'g10-g10-ch1-1.2-v2',
    reviewedBy: 'TN-Board-Subject-Committee-Mock',
  },
  // Case B intentionally marked pending -> MUST NOT auto-redirect!
  'g10-g10-ch1-1.2': {
    status: 'pending',
    targetExerciseKey: 'g10-g10-ch1-1.3-v2',
    reviewedBy: null,
  },
};

const plan = planSyllabusMigration(v1, v2, equivalenceRegistry);

// 1. Zero mathematical solution duplication
assert.equal(plan.solutionReuse.duplicatedSolutionsCount, 0, 'Must have zero duplicated solution IDs across versioned manifest');
assert.equal(plan.solutionReuse.addedSolutions, 2, 'Expected 2 newly authored solutions');
assert.equal(plan.solutionReuse.reusedSolutions, 1611 - 10 - 2, 'All unchanged solutions reused without duplication');

// 2. Strict redirect policy checks
assert.equal(plan.redirectPolicyCheck.verifiedRedirects, 2, 'Only Case A (EN+TA) verified equivalence may 301 redirect');
assert.equal(plan.redirectPolicyCheck.blockedAutoRedirects, 6, 'Cases B, C, D (EN+TA = 6 URLs) must NEVER auto-redirect');
assert.equal(plan.redirectPolicyCheck.inPlaceReviewRequired, 2, 'Case E (EN+TA) must flag in-place syllabus change review');
assert.equal(plan.redirectPolicyCheck.unverifiedAutoRedirects, 0, 'Zero unverified automatic redirects permitted');

const caseB = plan.urlDecisions.filter(d => d.oldUrl.includes('class-10/chapter-1-relations-and-functions/exercise-1-2/'));
assert.equal(caseB.length, 2, 'Expected EN and TA URLs for Case B');
assert(caseB.every(d => d.status === 'NO_AUTO_REDIRECT_HOLD' && d.httpStatus === 410 && d.targetUrl === null), 'Unverified Case B must be held without auto-redirect');

console.log('PASS Mission 4 Syllabus Migration Resilience:', {
  reusedSolutions: plan.solutionReuse.reusedSolutions,
  duplicatedSolutions: plan.solutionReuse.duplicatedSolutionsCount,
  verifiedRedirects: plan.redirectPolicyCheck.verifiedRedirects,
  blockedAutoRedirects: plan.redirectPolicyCheck.blockedAutoRedirects,
  inPlaceReviewRequired: plan.redirectPolicyCheck.inPlaceReviewRequired,
});
