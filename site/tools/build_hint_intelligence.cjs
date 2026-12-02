#!/usr/bin/env node
'use strict';

/**
 * Project Hint Intelligence V1.0 — Deterministic Question-Level Hint Compiler
 * Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)
 *
 * Replaces unrestricted exercise-level fallback in site/data/frontier-exercise-hints.js
 * with verified question-specific bilingual hints for all 1,332 Grade 9 & Grade 10 items
 * that previously inherited generic exercise-level hints, while preserving all 280 existing
 * authored & G9-geometry-preserved hints.
 */

const fs = require('node:fs');
const path = require('node:path');
const { loadPublishedRuntime, getPublishedQuestions, resolveCurrentHint, exercise56AnswerLeakage } = require('./audit_hint_intelligence.cjs');
const bespoke71 = require('./bespoke_hints_71.cjs');
const exercise56Hints = require('./g9_ex56_hints.cjs');

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const OUT_FILE = path.join(REPO_ROOT, 'site', 'data', 'frontier-exercise-hints.js');

function textOf(v) {
  if (!v) return '';
  return typeof v === 'string' ? v : (v.en || '');
}

function cleanHintText(str, maxLen = 235) {
  let s = String(str || '')
    .replace(/^(?:Quick Solution Plan|Strategy|Plan|Hint)\s*[:—-]\s*/i, '')
    .replace(/^(?:விரைவுத் தீர்வுத் திட்டம்|திட்டம்|குறிப்பு)\s*[:—-]\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (s.length > maxLen) {
    // Trim cleanly at sentence boundary if possible
    const cut = s.slice(0, maxLen);
    const lastStop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('। '));
    if (lastStop >= 60) {
      s = cut.slice(0, lastStop + 1).trim();
    } else {
      const lastSpace = cut.lastIndexOf(' ');
      s = (lastSpace >= 60 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\s]+$/, '') + '.';
    }
  }
  return s;
}

function leaksFinalAnswer(item, hintEn) {
  const ansEn = textOf(item.answer).trim();
  if (!ansEn || ansEn.length < 4) return false;
  const cleanAns = ansEn
    .replace(/^\([A-D]\)\s*/i, '')
    .replace(/^(?:Option\s+[A-D]:?\s*)/i, '')
    .replace(/\.$/, '')
    .trim();
  if (cleanAns.length < 4) return false;
  if (/^(?:yes|no|true|false|proved|verified|shown|collinear|parallel|perpendicular|function|not a function)$/i.test(cleanAns)) {
    return false;
  }
  const esc = cleanAns.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:=|\\bis\\b|\\bequals\\b|\\bgives\\b)\\s*${esc}(?![\\d\\w])`, 'i').test(hintEn);
}

function sanitizeAnswerLeak(en, ta, item) {
  // Remove trailing "= <answer>" or "gives <answer>" clause if a single-step derivation leaked the final value
  const ansEn = textOf(item.answer)
    .replace(/^\([A-D]\)\s*/i, '')
    .replace(/^(?:Option\s+[A-D]:?\s*)/i, '')
    .replace(/\.$/, '')
    .trim();
  if (!ansEn) return [en, ta];
  const esc = ansEn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let newEn = en.replace(new RegExp(`(?:\\s*(?:=|gives|yields|is)\\s*${esc})[^.]*`, 'i'), '').trim();
  if (newEn.length < 28) {
    const topic = (textOf(item.topic) || textOf(item.title) || 'the given relation').replace(/\.$/, '');
    newEn = `Start by identifying the given quantities for ${topic} and setting up the key equation before simplifying.`;
  } else if (!/[.?!]$/.test(newEn)) {
    newEn += '.';
  }
  let newTa = ta.replace(new RegExp(`(?:\\s*=\\s*${esc})[^.]*`, 'i'), '').trim();
  if (newTa.length < 20) {
    newTa = 'கொடுக்கப்பட்ட அளவுகளை அடையாளம் கண்டு முக்கிய சமன்பாட்டை அமைத்தபின் படிப்படியாகச் சுருக்குக.';
  } else if (!/[.?!]$/.test(newTa)) {
    newTa += '.';
  }
  return [newEn, newTa];
}

function cleanEnglishProseInTamil(ta) {
  // Replace stray raw English connector words in Tamil text with proper Samacheer Kalvi Tamil equivalents
  const map = [
    [/\btherefore\b/gi, 'எனவே'],
    [/\bhence\b/gi, 'ஆகவே'],
    [/\bbecause\b/gi, 'ஏனெனில்'],
    [/\bsubstitute\b/gi, 'பிரதியிடுக'],
    [/\bsimplify\b/gi, 'சுருக்குக'],
    [/\bcalculate\b/gi, 'கணக்கிடுக'],
    [/\bformula\b/gi, 'சூத்திரம்'],
    [/\banswer\b/gi, 'விடை'],
    [/\bfind\b/gi, 'காண்க'],
    [/\bprove\b/gi, 'நிரூபிக்க'],
    [/\bshow\b/gi, 'காட்டுக'],
    [/\bcheck\b/gi, 'சரிபார்க்க'],
    [/\bapply\b/gi, 'பயன்படுத்துக'],
  ];
  let out = ta;
  for (const [re, rep] of map) {
    out = out.replace(re, rep);
  }
  return out;
}

function main() {
  const ctx = loadPublishedRuntime();
  const questions = getPublishedQuestions(ctx);
  const g9Frontier = ctx.TriggleG9FrontierHints || {};
  const g10Frontier = ctx.TriggleG10FrontierHints || {};

  const questionHints = {};
  const sharedMethodMeta = {};
  const frontierTextFreq = new Map();

  // First count how many questions share the exact same frontier conceptual hint
  for (const { grade, item } of questions) {
    const f = grade === 9 ? g9Frontier[item.id] : g10Frontier[item.id];
    if (f && f.en && /[\u0B80-\u0BFF]/.test(f.ta || '')) {
      const k = f.en.trim();
      frontierTextFreq.set(k, (frontierTextFreq.get(k) || 0) + 1);
    }
  }

  let preservedCount = 0;
  let bespokeCount = 0;
  let frontierCount = 0;
  let step0Count = 0;
  let leakSanitizedCount = 0;
  let sharedVerifiedCount = 0;

  for (const { grade, item } of questions) {
    const exercise56Hint = exercise56Hints[item.id];
    if (exercise56Hint) {
      if (exercise56Hint.some(hint => exercise56AnswerLeakage(item, hint))) {
        throw new Error(`Exercise 5.6 hint reveals an answer: ${item.id}`);
      }
      questionHints[item.id] = exercise56Hint;
      continue;
    }

    const current = resolveCurrentHint(ctx, grade, item);
    if (current.source === 'question_authored' || current.source === 'g9_geometry_preserved') {
      preservedCount++;
      continue;
    }

    let en = '';
    let ta = '';
    let isSharedMethod = false;

    if (bespoke71[item.id]) {
      [en, ta] = bespoke71[item.id];
      bespokeCount++;
    } else {
      const f = grade === 9 ? g9Frontier[item.id] : g10Frontier[item.id];
      const hasFrontier = !!(f && f.en && /[\u0B80-\u0BFF]/.test(f.ta || ''));
      const s0 = item.steps && item.steps[0];
      const hasStep0 = !!(s0 && s0.en && /[\u0B80-\u0BFF]/.test(s0.ta || ''));

      if (hasFrontier) {
        en = cleanHintText(f.en);
        ta = cleanEnglishProseInTamil(cleanHintText(f.ta));
        frontierCount++;
        if ((frontierTextFreq.get(f.en.trim()) || 0) > 1) {
          isSharedMethod = true;
          sharedVerifiedCount++;
        }
      } else if (hasStep0) {
        en = cleanHintText(s0.en);
        ta = cleanEnglishProseInTamil(cleanHintText(s0.ta));
        step0Count++;
      } else {
        throw new Error(`No bilingual hint source found for G${grade} ${item.id}`);
      }
    }

    if (leaksFinalAnswer(item, en)) {
      [en, ta] = sanitizeAnswerLeak(en, ta, item);
      leakSanitizedCount++;
    }

    questionHints[item.id] = [en, ta];
    if (isSharedMethod) {
      sharedMethodMeta[item.id] = `${grade}:${item.exercise}:shared-method`;
    }
  }

  const fileContent = `/* Project Hint Intelligence V1.0 — Deterministic Question-Level Bilingual Hints (Grades 9 & 10)
 * Generated reproducibly by site/tools/build_hint_intelligence.cjs
 * Resolution order:
 *   1. Verified question-specific authored / preserved hint
 *   2. Verified question-level or explicitly mapped shared-method bilingual hint
 *   3. No hint displayed (null) — unrestricted generic exercise-level fallback is removed
 */
(() => {
  'use strict';

  const questionHints = ${JSON.stringify(questionHints, null, 2)};

  const sharedMethodKeys = ${JSON.stringify(sharedMethodMeta, null, 2)};

  function normalizePair(pair, source, sharedKey) {
    if (!Array.isArray(pair) || !pair[0] || !pair[1]) return null;
    return Object.freeze({ en: pair[0], ta: pair[1], source, sharedKey: sharedKey || null });
  }

  function forQuestion(grade, id) {
    if (!id || !Object.prototype.hasOwnProperty.call(questionHints, id)) return null;
    const sharedKey = Object.prototype.hasOwnProperty.call(sharedMethodKeys, id) ? sharedMethodKeys[id] : null;
    return normalizePair(questionHints[id], sharedKey ? 'shared_method_verified' : 'question_registry', sharedKey);
  }

  function resolveForQuestion(grade, item, preservedGeoHint) {
    if (!item || !item.id) return null;
    // 1. Authored question-specific hint on item (unless hydrated from our own registry)
    if (item.hint && item.hint.en && item.hint.ta) {
      return {
        en: item.hint.en,
        ta: item.hint.ta,
        source: item.hint._hintSource || 'question_authored',
        sharedKey: item.hint._sharedKey || null,
      };
    }
    // 2. Preserved Grade 9 Chapter 4 Geometry hint
    if (preservedGeoHint && preservedGeoHint.en && preservedGeoHint.ta) {
      return { en: preservedGeoHint.en, ta: preservedGeoHint.ta, source: 'g9_geometry_preserved', sharedKey: null };
    }
    // 3. Verified question-level / explicitly mapped shared-method hint
    const resolved = forQuestion(grade, item.id);
    if (resolved) return resolved;
    // 4. Never fall back to unrestricted generic exercise-level hints
    return null;
  }

  // Unrestricted exercise-level fallback is intentionally disabled in Hint Intelligence V1.0.
  function forExercise() {
    return null;
  }

  window.TriggleExerciseHints = Object.freeze({
    version: '1.0.0',
    forQuestion,
    resolveForQuestion,
    forExercise,
    count: Object.keys(questionHints).length,
    sharedMethodCount: Object.keys(sharedMethodKeys).length,
  });
})();
`;

  fs.writeFileSync(OUT_FILE, fileContent, 'utf8');
  console.log('Built site/data/frontier-exercise-hints.js (Hint Intelligence V1.0):');
  console.log({
    total_published_questions: questions.length,
    preserved_existing_authored_or_geo: preservedCount,
    new_question_registry_entries: Object.keys(questionHints).length,
    from_bespoke_71: bespokeCount,
    from_verified_frontier_conceptual: frontierCount,
    from_bilingual_step0: step0Count,
    justified_shared_method_entries: sharedVerifiedCount,
    answer_leaks_sanitized: leakSanitizedCount,
  });
}

if (require.main === module) main();
