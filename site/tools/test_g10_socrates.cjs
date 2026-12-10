'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const katex = require('../assets/vendor/katex/katex.min.js');
const { buildInventory } = require('./bulk/trace_g10_inventory.cjs');
const { loadRuntime } = require('./curriculum_bulk.cjs');

const root = path.resolve(__dirname, '../..');
const site = path.join(root, 'site');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const html = read('site/index.html');
const worker = read('site/service-worker.js');
const examples = require('../../docs/curriculum/grade-10/euclid-shield-v1-inventory.json');
const mcqGroups = new Set(['1.6', '2.10', '3.20', '4.5', '5.5', '6.5', '7.5', '8.5']);

function inspectRuntime() {
  const context = vm.createContext({ window: {}, console });
  const run = file => vm.runInContext(fs.readFileSync(path.join(site, file), 'utf8'), context, { filename: file });
  const { loaded } = loadRuntime();
  for (const file of loaded) run(file);
  run('exam-papers/echo-index.js');
  const scope = context.window;
  const classes = require('../assets/student-records.js')(scope);
  return { scope, items: new Map(classes[10].items.map(item => [item.id, item])) };
}

const wholeMarks = tags => tags.filter(tag => tag[2] === 'EXACT' && !tag[4] && !tag.slice(6).some(Boolean));

function assertBilingual(text, label) {
  assert(text?.en?.trim() && /[\u0B80-\u0BFF]/u.test(text.ta || ''), label);
}

function assertFormula(math, label) {
  assert(math?.latex?.trim() && math.fallback?.trim(), label);
  assert.match(katex.renderToString(math.latex, {
    throwOnError: true, strict: 'error', trust: false, displayMode: true
  }), /<math/);
}

function readSocrates() {
  const { scope, items } = inspectRuntime();
  const inventory = buildInventory();
  const routes = new Map();
  for (const { number: chapter, records } of examples.chapters) {
    for (const [number, enPdf, taPdf] of records) {
      const id = `c10-${chapter}-example-${chapter}-${number}`;
      assert.equal(items.get(id)?.kind, 'textbook-example', id);
      assert(!routes.has(id), id);
      routes.set(id, {
        id, chapter, type: 'example', example: number, sourcePages: { enPdf, taPdf },
        sourceStatus: 'repository-example-inventory'
      });
    }
  }
  for (const { chapter, exercise, sourcePages, questions } of inventory.exercises) {
    for (const { question, tasks } of questions) {
      for (const task of tasks) {
        const ids = task.studentRecordIds.length ? task.studentRecordIds : [null];
        for (const id of ids) {
          const key = id || `${chapter}/${exercise}/${question}/${task.part}`;
          const existing = routes.get(key);
          const match = {
            question, part: task.part, status: task.status,
            sourceStatus: task.sourceVerificationStatus, ...(task.note ? { note: task.note } : {})
          };
          if (existing) {
            assert.equal(existing.exercise, exercise, key);
            existing.tasks.push(match);
          } else {
            routes.set(key, {
              id, chapter, exercise, type: mcqGroups.has(exercise) ? 'mcq' : 'exercise',
              ...(id ? {} : { sourceKey: key }), sourcePages, tasks: [match]
            });
          }
        }
      }
    }
  }

  const sourceBlocks = new Map([
    ['c10-6-ex6-1-q7-i', 'Both books give sin θ + cos θ = √3, which exceeds the real maximum √2. The existing route records the formal implication and the incompatible premise.'],
    ['c10-6-ex6-1-q7-ii', 'Both books impose tan θ = 1/√3. The triple-angle tangent and the printed quotient are both undefined on this premise.'],
    ['c10-8-ex8-1-q5', 'The Tamil textbook says ten workers and lists nine wages. The established calculation is conditional on the nine values printed.']
  ]);
  for (const [id, reason] of sourceBlocks) {
    assert(routes.has(id), id);
    routes.get(id).sourceBlock = reason;
  }

  const overlays = new Map();
  for (let chapter = 1; chapter <= 8; chapter++) {
    const entries = Object.entries(JSON.parse(JSON.stringify(scope['TriggleG10SocratesChapter' + chapter] || {})));
    const module = `./data/textbook-exercises/g10-socrates-ch${chapter}.js`;
    if (entries.length) {
      const declaredIds = [...read(`site/${module.slice(2)}`).matchAll(/^\s*['"](c10-[^'"]+)['"]\s*:/gm)].map(match => match[1]);
      assert.equal(new Set(declaredIds).size, declaredIds.length, `Duplicate route declaration in ${module}`);
      assert(html.includes(`src="${module}?`), `${module} must load in the reader`);
      assert(worker.includes(`'${module}'`), `${module} must load offline`);
    }
    for (const [id, record] of entries) {
      assert(!overlays.has(id), `Duplicate overlay ${id}`);
      const route = routes.get(id);
      const item = items.get(id);
      assert(route?.chapter === chapter && item, `Noncanonical route ${id}`);
      assert(!route.sourceBlock && !route.tasks?.some(task => task.status === 'BLOCKED'), `Source-blocked route ${id}`);
      for (const key of ['understand', 'plan', 'verify']) assertBilingual(record[key], `${id} ${key}`);
      assert(record.stages?.length, `${id} has no stages`);
      let previous = -1;
      let total = 0;
      for (const { indexes, marks, title } of record.stages) {
        assert(Number.isInteger(marks) && marks > 0, `${id} invalid practice marks`);
        assert(indexes?.length, `${id} mark assigned to empty stage`);
        if (title) assertBilingual(title, `${id} stage title`);
        total += marks;
        for (const index of indexes) {
          assert(Number.isInteger(index) && index > previous && index < item.steps.length, `${id} invalid step order`);
          const step = { ...item.steps[index], ...record.working?.[index] };
          assertBilingual(step, `${id} step ${index}`);
          if (record.working?.[index]?.math) assertFormula(step.math, `${id} step ${index} math`);
          if (record.working?.[index]?.mathTa) assertFormula(step.mathTa, `${id} step ${index} Tamil math`);
          previous = index;
        }
      }
      if (record.answerMath) {
        for (const lang of ['en', 'ta']) assertFormula(record.answerMath[lang], `${id} ${lang} answer math`);
      }
      const tags = scope.TriggleEchoIndex.byItem[id] || [];
      const exact = wholeMarks(tags);
      if (record.historicalMarks) {
        assert(total === record.historicalMarks && exact.some(tag => tag[5] === total),
          `${id} historical total lacks exact whole-question evidence`);
      } else {
        assert.equal(exact.length, 0, `${id} has unused whole-question ECHO marks`);
      }
      if (route.type === 'mcq') assert.equal(total, 1, `${id} MCQ practice mark`);
      overlays.set(id, record);
    }
  }
  for (const route of routes.values()) {
    const item = items.get(route.id);
    const tags = scope.TriggleEchoIndex.byItem[route.id] || [];
    const record = overlays.get(route.id);
    const figure = !!(item?.figure || item?.figureSrc || item?.diagram || item?.figureHtml || item?.figureId);
    const blocked = route.sourceBlock || route.tasks?.some(t => t.status === 'BLOCKED');
    Object.assign(route, {
      english: record ? 'authored-working-present' : 'pending',
      tamil: record ? 'authored-working-present' : 'pending',
      examMode: record ? 'authored' : 'pending',
      detailedMode: record ? 'authored' : 'pending',
      marking: record ? (record.historicalMarks ? 'historical-total' : 'suggested-practice') : 'pending',
      diagram: figure ? 'baseline-reference-review-pending' : 'dependency-review-pending',
      table: !!item?.dataTable,
      proofCandidate: /\b(?:prove|show that)\b/i.test(item?.q?.en || ''),
      constructionCandidate: /\bconstruct\b/i.test(item?.q?.en || ''),
      mathematics: blocked ? 'source-blocked' : record ? 'independent-review-in-chapter-ledger' : 'pending',
      browser: record ? 'local-checkpoint-tracked-in-project-ledger' : 'pending',
      historicalTags: tags.filter(tag => tag[2] === 'EXACT'),
      blockers: blocked ? ['textbook-discrepancy'] : record ? ['release-acceptance'] : ['socrates-authoring'],
      ...(record ? { review: route.exercise === '8.5' ? 'ch8-mcq-review.md'
        : route.exercise === '8.unit' ? 'ch8-unit-review.md' : `ch${route.chapter}-review.md` } : {}),
      commit: null
    });
  }
  return { routes: [...routes.values()], overlays };
}

if (require.main === module) {
  const { routes, overlays } = readSocrates();
  if (process.argv[2] === '--inventory') {
    process.stdout.write(routes.map(route => JSON.stringify(route)).join('\n') + '\n');
  } else {
    console.log(`PASS Grade 10 SOCRATES: ${routes.length} unique tracked records and ${overlays.size} overlay records.`);
  }
}

module.exports = { readSocrates };
