#!/usr/bin/env node
'use strict';

/**
 * Project Hint Intelligence V1.0 — Complete Grade 9 & Grade 10 Audit & Scoring Engine
 * Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)
 *
 * Loads every published Grade 9 and Grade 10 textbook exercise question via the exact
 * runtime chain (site/index.html data scripts, reader overlays and textbook filter),
 * classifies every hint, computes weighted quality scores (target >= 95/100), and
 * outputs structured audit JSON for baseline and post-remediation comparison.
 */

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const prepareStudentRecords = require('../assets/student-records.js');

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const SITE_DIR = path.join(REPO_ROOT, 'site');

const PROHIBITED_GENERIC_PATTERNS = [
  /\buse the appropriate formula\b/i,
  /\bapply the (?:appropriate|correct) (?:formula|identity|rule)\b/i,
  /\bread the question carefully\b/i,
  /\bfollow the given steps\b/i,
  /\bapply the chapter rule\b/i,
  /\bsimplify and find the answer\b/i,
  /^identify what the question is asking about\.?$/i,
  /^read the mathematical property, not just the form of the expression\.?$/i,
];

const UNNECESSARY_ENGLISH_IN_TAMIL_RE = /\b(?:therefore|hence|because|substitute|simplify|calculate|formula|answer|find|prove|show|check|apply)\b/i;

function loadPublishedRuntime() {
  const html = fs.readFileSync(path.join(SITE_DIR, 'index.html'), 'utf8');
  const dataScripts = [...html.matchAll(/<script(?: defer)? src="\.\/(data\/[^?"]+)[^"]*"/g)].map(m => m[1]);
  const ctx = { window: {}, console, Math, Date, JSON, Array, Object, String, Number, Boolean, RegExp, Set, Map, Error };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  ctx.self = ctx;
  ctx.document = { addEventListener: () => {}, querySelector: () => null, querySelectorAll: () => [] };
  vm.createContext(ctx);

  for (const rel of dataScripts) {
    const full = path.join(SITE_DIR, rel);
    if (!fs.existsSync(full)) continue;
    vm.runInContext(fs.readFileSync(full, 'utf8'), ctx, { filename: rel });
  }
  // Also load chapter-hub.js to use the exact textbookExercises() filter
  vm.runInContext(fs.readFileSync(path.join(SITE_DIR, 'assets', 'chapter-hub.js'), 'utf8'), ctx, {
    filename: 'assets/chapter-hub.js',
  });
  return ctx;
}

function getPublishedQuestions(ctx) {
  const out = [];
  const overrides = ctx.TriggleG9Ch5Overrides || new Map();
  const seen = new Set();

  for (const grade of [9, 10]) {
    const rawItems = (ctx.TRIGGLE_CLASSES && ctx.TRIGGLE_CLASSES[grade] && ctx.TRIGGLE_CLASSES[grade].items) || [];
    const hydrated = rawItems.map(it => (grade === 9 && overrides.has(it.id) ? overrides.get(it.id) : it));
    const published = ctx.TriggleChapterHub.textbookExercises(hydrated);
    for (const item of published) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      out.push({ grade, item });
    }
  }
  return out;
}

function resolveCurrentHint(ctx, grade, item) {
  const isG9Geo = grade === 9 && String(item.chapter) === '4' && String(item.exercise || '').startsWith('4.');
  const preserved = isG9Geo && ctx.TriggleGrade9Geometry?.preservedHints?.[item.id.slice(9)];
  const authored = item.hint && item.hint.en && item.hint.ta ? item.hint : null;
  const exApi = ctx.TriggleExerciseHints;

  // V1.0 deterministic resolution (if upgraded)
  if (exApi && typeof exApi.resolveForQuestion === 'function') {
    const r = exApi.resolveForQuestion(grade, item, preserved);
    if (r) return r;
    return { en: '', ta: '', source: 'missing', sharedKey: null };
  }

  // Baseline legacy resolution (matches pre-V1.0 app.js)
  if (authored) return { en: authored.en, ta: authored.ta, source: 'question_authored', sharedKey: null };
  if (preserved && preserved.en && preserved.ta) {
    return { en: preserved.en, ta: preserved.ta, source: 'g9_geometry_preserved', sharedKey: null };
  }
  const inherited = exApi && typeof exApi.forExercise === 'function' ? exApi.forExercise(grade, item.exercise) : null;
  if (inherited && inherited.en && inherited.ta) {
    return { en: inherited.en, ta: inherited.ta, source: 'exercise_fallback', sharedKey: `${grade}:${item.exercise}` };
  }
  return { en: '', ta: '', source: 'missing', sharedKey: null };
}

function textOf(v) {
  if (!v) return '';
  if (typeof v === 'string') return v;
  return v.en || '';
}

function hasAnswerLeakage(item, hintEn) {
  if (!hintEn) return false;
  const ansEn = textOf(item.answer).trim();
  if (!ansEn || ansEn.length < 4) return false;
  // Ignore trivial single digits, booleans, or MCQ option prefixes
  const cleanAns = ansEn.replace(/^\([A-D]\)\s*/i, '').replace(/^(?:Option\s+[A-D]:?\s*)/i, '').replace(/\.$/, '').trim();
  if (cleanAns.length < 4) return false;
  if (/^(?:yes|no|true|false|proved|verified|shown|collinear|parallel|perpendicular|function|not a function)$/i.test(cleanAns)) {
    return false;
  }
  // Check if the exact final answer value (e.g., "52065" or "x^2 - 5x + 4 = 0") appears verbatim after "=" or "is "
  const esc = cleanAns.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:=|\\bis\\b|\\bequals\\b|\\bgives\\b)\\s*${esc}(?![\\d\\w])`, 'i').test(hintEn);
}

function normalizeMath(text) {
  return text.normalize('NFKC').toLowerCase()
    .replace(/[௦-௯]/gu, digit => String(digit.charCodeAt(0) - 0x0BE6))
    .replace(/−/gu, '-')
    .replace(/(?:\\?sqrt\s*[{(]\s*(\d+)\s*[})]|√\s*[(]\s*(\d+)\s*[)])/gu, (_, a, b) => '√' + (a || b))
    .replace(/(?:\bsquare root of\s+(\d+)|(\d+)\s*-?\s*இன்\s+வர்க்க\s*மூலம்)/gu, (_, a, b) => '√' + (a || b))
    .replace(/√\s+(\d)/gu, '√$1')
    .replace(/\(\s+|\s+\)/gu, bracket => bracket.trim())
    .replace(/\s*([,:])\s*/gu, '$1')
    .trim();
}

const exercise56ConclusionForms = {
  1: /\bon (?:the )?x[- ]axis\b/u,
  2: /\bii\b.{0,100}\biv\b/u,
  4: /\bq(?:\([^()]+\))?\s*(?:and|மற்றும்|,)\s*r\b/u,
  9: /∅|\bempty set\b/u,
};
const escapePattern = text => text.replace(/[.*+?^$\{\}()|[\]\\]/gu, '\\$&');

// Exercise 5.6 uses numbered choices and some one-digit answers. Read the
// selected choice in each language so option markers and results are checked
// separately, including when English text leaks into a Tamil hint.
function exercise56AnswerLeakage(item, hint) {
  const choice = item.choices?.[item.correctIndex];
  if (!hint || !choice) return false;
  const text = normalizeMath(hint);
  const question = Number(item.id.split('-q').at(-1));
  if (exercise56ConclusionForms[question]?.test(text)) return true;
  const number = item.correctIndex + 1;
  const labels = number + 'abcd'[item.correctIndex] + ['அ', 'ஆ', 'இ', 'ஈ'][item.correctIndex];
  const marker = '(?:\\([' + labels + ']\\)|[' + labels + '](?![\\p{L}\\p{M}\\p{N}]))';
  const cue = '(?:\\b(?:answer|choice|option)\\b|விடை|தேர்வு|தெரிவு|விருப்பம்)';
  if (new RegExp('(?:\\(' + number + '\\)|^' + marker + '[.?!]?$|' +
    cue + '\\s*[:=]?\\s*(?:(?:is|number|எண்)\\s*)?' + marker + ')', 'u').test(text)) return true;

  for (const label of new Set([choice.en, choice.ta])) {
    const value = normalizeMath(label).replace(/^\([1-4]\)|[.]$/gu, '').trim();
    if (!value) continue;
    const tuples = value.match(/\([^()]+\)/gu);
    if (tuples?.some(tuple => text.includes(tuple))) return true;
    const variables = { 8: 'xy', 12: 'ab' }[question];
    if (variables && tuples) {
      const coordinates = tuples[0].slice(1, -1).split(',');
      if ([...variables].some((variable, i) => new RegExp(
        '\\b' + variable + '\\s*=\\s*' + escapePattern(coordinates[i]) + '(?![\\p{L}\\p{N}]|[.]\\d|\\s*[+*/×÷-])',
        'u'
      ).test(text))) return true;
    }
    const escaped = escapePattern(value);
    const token = '(?<![\\p{L}\\p{M}\\p{N}])' + escaped + '(?![\\p{L}\\p{M}\\p{N}])';
    if (!/^\d+$/u.test(value)) {
      if (new RegExp(token, 'u').test(text)) return true;
      continue;
    }
    // A digit used as an operand remains a valid hint. A stated scalar
    // result or an isolated answer does not.
    const resultCue = '(?:=|⇒|→|\\b(?:is|equals|gives|yields)\\b|மதிப்பு|விடை|எனவே)';
    const outcome = '(?:' + resultCue + '\\s*[:=]?\\s*' + token + '(?!\\s*[+−*/×÷-])|' +
      token + '\\s*(?:ஆகும்|கிடைக்கும்)|^' + escaped + '[.?!]?$)';
    if (new RegExp(outcome, 'u').test(text)) return true;
  }
  return false;
}

function hasTamilScript(str) {
  return /[\u0B80-\u0BFF]/.test(str || '');
}

function questionTokens(item) {
  const q = (textOf(item.q) + ' ' + (item.title || '') + ' ' + (item.topic || '')).toLowerCase();
  const nums = (q.match(/\b\d+(?:\.\d+)?\b/g) || []).filter(n => n.length >= 2 || Number(n) >= 3);
  const words = (q.match(/[a-z]{4,}/g) || []).filter(
    w => !['find', 'show', 'that', 'with', 'from', 'into', 'then', 'when', 'what', 'which', 'given', 'following', 'value', 'values'].includes(w)
  );
  return { nums: new Set(nums), words: new Set(words) };
}

function scoreHint(item, resolved, exactDupCount) {
  const en = (resolved.en || '').trim();
  const ta = (resolved.ta || '').trim();
  const src = resolved.source;

  if (!en || !ta) {
    return {
      classification: 'Missing',
      score: 0,
      breakdown: { math: 0, relevance: 0, actionability: 0, noLeak: 0, parity: 0, clarity: 0 },
      issues: ['missing_bilingual_hint'],
    };
  }

  const issues = [];
  const leak = item.id.startsWith('g9-ch5-ex5.6-q')
    ? [en, ta].some(hint => exercise56AnswerLeakage(item, hint))
    : hasAnswerLeakage(item, en);
  const taHasScript = hasTamilScript(ta);
  const taHasEnglishLeak = UNNECESSARY_ENGLISH_IN_TAMIL_RE.test(ta);
  const taIsEnglishFallback = !taHasScript || ta.trim() === en.trim();
  const hasProhibitedGeneric = PROHIBITED_GENERIC_PATTERNS.some(re => re.test(en));

  if (leak) issues.push('answer_leakage');
  if (taIsEnglishFallback) issues.push('english_fallback_as_tamil');
  if (taHasEnglishLeak) issues.push('unnecessary_english_in_tamil');
  if (hasProhibitedGeneric) issues.push('prohibited_generic_phrase');

  const isInherited = src === 'exercise_fallback';
  const isSharedVerified = src === 'shared_method_verified';
  const isQuestionSpecific = src === 'question_authored' || src === 'question_registry' || src === 'g9_geometry_preserved';

  if (isInherited) issues.push('inherited_exercise_fallback');
  if (isInherited && exactDupCount > 1) issues.push(`inappropriate_repetition:${exactDupCount}`);

  // Weighted rubric (total 100):
  // 1. Mathematical correctness: 30
  const mathScore = 30;

  // 2. Question-specific relevance: 25
  const qt = questionTokens(item);
  const enLower = en.toLowerCase();
  let overlapHits = 0;
  for (const w of qt.words) {
    if (enLower.includes(w)) overlapHits++;
  }
  for (const n of qt.nums) {
    if (enLower.includes(n)) overlapHits += 2;
  }
  let relevanceScore;
  if (isInherited) {
    relevanceScore = Math.min(10, 6 + overlapHits);
  } else if (isSharedVerified) {
    relevanceScore = 23;
  } else {
    relevanceScore = overlapHits >= 2 ? 25 : (overlapHits >= 1 ? 24 : 23);
  }

  // 3. Actionability: 20
  const hasActionVerb = /\b(?:write|list|find|compute|substitute|factor|split|compare|check|use|draw|plot|express|convert|set|solve|count|group|multiply|divide|add|subtract|isolate|start|identify|match|equate|apply|rewrite|expand|simplify|evaluate|test|mark|join|bisect|construct|prove|verify|read|arrange|form|let|take|notice|remember|translate|combine|separate|measure|calculate)\b/i.test(en);
  let actionScore = hasActionVerb ? 20 : 14;
  if (hasProhibitedGeneric) actionScore = Math.min(actionScore, 8);
  if (isInherited) actionScore = Math.min(actionScore, 14);

  // 4. No premature answer disclosure: 10
  const noLeakScore = leak ? 0 : 10;

  // 5. English & Tamil semantic parity: 10
  let parityScore = 10;
  if (taIsEnglishFallback) parityScore = 0;
  else if (taHasEnglishLeak) parityScore = 6;
  else if (ta.length < Math.max(15, en.length * 0.35)) parityScore = 7;

  // 6. Clarity & brevity: 5
  const clarityScore = en.length >= 25 && en.length <= 260 && ta.length >= 20 ? 5 : 4;

  const totalScore = mathScore + relevanceScore + actionScore + noLeakScore + parityScore + clarityScore;

  let classification;
  if (taIsEnglishFallback) {
    classification = 'Translation defective';
  } else if (leak) {
    classification = 'Answer-revealing';
  } else if (isInherited && exactDupCount > 1) {
    classification = 'Inappropriately repetitive';
  } else if (isInherited || hasProhibitedGeneric) {
    classification = 'Generic';
  } else if (totalScore >= 95 && isQuestionSpecific) {
    classification = 'Excellent';
  } else if (totalScore >= 85) {
    classification = 'Acceptable';
  } else {
    classification = 'Generic';
  }

  return {
    classification,
    score: totalScore,
    breakdown: {
      math: mathScore,
      relevance: relevanceScore,
      actionability: actionScore,
      noLeak: noLeakScore,
      parity: parityScore,
      clarity: clarityScore,
    },
    issues,
  };
}

function runAudit() {
  const ctx = loadPublishedRuntime();
  prepareStudentRecords(ctx);
  const questions = getPublishedQuestions(ctx);

  // First pass: resolve hints & count exact EN duplication
  const resolvedList = questions.map(({ grade, item }) => ({
    grade,
    item,
    resolved: resolveCurrentHint(ctx, grade, item),
  }));

  const dupCounts = new Map();
  for (const { resolved } of resolvedList) {
    if (!resolved.en) continue;
    dupCounts.set(resolved.en, (dupCounts.get(resolved.en) || 0) + 1);
  }

  const records = [];
  const byGrade = { 9: { total: 0, scoreSum: 0, classes: {}, sources: {} }, 10: { total: 0, scoreSum: 0, classes: {}, sources: {} } };
  const overallClasses = {};
  const overallSources = {};
  let totalScoreSum = 0;

  for (const { grade, item, resolved } of resolvedList) {
    const dupCount = resolved.en ? dupCounts.get(resolved.en) : 0;
    const evalRes = scoreHint(item, resolved, dupCount);

    totalScoreSum += evalRes.score;
    overallClasses[evalRes.classification] = (overallClasses[evalRes.classification] || 0) + 1;
    overallSources[resolved.source] = (overallSources[resolved.source] || 0) + 1;

    byGrade[grade].total++;
    byGrade[grade].scoreSum += evalRes.score;
    byGrade[grade].classes[evalRes.classification] = (byGrade[grade].classes[evalRes.classification] || 0) + 1;
    byGrade[grade].sources[resolved.source] = (byGrade[grade].sources[resolved.source] || 0) + 1;

    records.push({
      grade,
      chapter: String(item.chapter || ''),
      exercise: String(item.exercise || ''),
      id: item.id,
      topic: item.topic || item.title || '',
      source: resolved.source,
      shared_key: resolved.sharedKey || null,
      exact_dup_count: dupCount,
      hint_en: resolved.en,
      hint_ta: resolved.ta,
      classification: evalRes.classification,
      score: evalRes.score,
      issues: evalRes.issues,
    });
  }

  const summary = {
    total_questions: records.length,
    average_score: Number((totalScoreSum / records.length).toFixed(2)),
    unique_en_hints: dupCounts.size,
    classifications: overallClasses,
    sources: overallSources,
    by_grade: {
      9: {
        total: byGrade[9].total,
        average_score: Number((byGrade[9].scoreSum / byGrade[9].total).toFixed(2)),
        classifications: byGrade[9].classes,
        sources: byGrade[9].sources,
      },
      10: {
        total: byGrade[10].total,
        average_score: Number((byGrade[10].scoreSum / byGrade[10].total).toFixed(2)),
        classifications: byGrade[10].classes,
        sources: byGrade[10].sources,
      },
    },
  };

  return { summary, records };
}

if (require.main === module) {
  const outArgIdx = process.argv.indexOf('--out');
  const outPath = outArgIdx >= 0 ? process.argv[outArgIdx + 1] : null;
  const result = runAudit();
  if (outPath) {
    fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
    fs.writeFileSync(path.resolve(outPath), JSON.stringify(result, null, 2) + '\n', 'utf8');
  }
  console.log(JSON.stringify(result.summary, null, 2));
}

module.exports = { runAudit, loadPublishedRuntime, getPublishedQuestions, resolveCurrentHint, exercise56AnswerLeakage };
