// Use the same availability predicate and exact-match hint registry as the web app.
'use strict';
const fs = require('node:fs');
const { hasWorked } = require('../../../site/exam-papers/practice-availability.js');
global.window = {};
require('../../../site/data/frontier-exercise-hints.js');
const { rows, prompts, solutions } = JSON.parse(fs.readFileSync(0, 'utf8'));
const available = [], hints = {};
for (const row of rows) {
  if (hasWorked(row, prompts[row.id], solutions[row.id])) available.push(row.id);
  if (row.relationship?.kind === 'exact') {
    const hint = window.TriggleExerciseHints.forQuestion(10, row.relationship.id);
    if (hint) hints[row.id] = { en: hint.en, ta: hint.ta };
  }
}
process.stdout.write(JSON.stringify({ available, hints }));
