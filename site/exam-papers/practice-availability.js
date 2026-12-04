// The public reader and the coverage ledger use the same release contract.
(function (root) {
  'use strict';
  const text = value => typeof value === 'string' && Boolean(value.trim());
  const bilingual = value => text(value?.en) && text(value?.ta) && /[\u0B80-\u0BFF]/u.test(value.ta);
  const formula = value => text(value?.latex) && text(value?.fallback);
  const displayedValue = value => formula(value) || bilingual(value);
  const released = value => !value?.releaseState || value.releaseState === 'published';

  function validOption(v) {
    if (text(v) || formula(v)) return true;
    if (!bilingual(v)) return false;
    return !v.notation || (Array.isArray(v.notation) && v.notation.every(formula));
  }

  function validPrompt(question, marks) {
    if (!bilingual(question) || !Array.isArray(question.notation) || !question.notation.every(formula)) return false;
    const used = new Set();
    for (const lang of ['en', 'ta']) {
      const slots = Array.from(question[lang].matchAll(/\{\{(\d+)\}\}/g), m => Number(m[1]));
      if (slots.some(i => i >= question.notation.length)) return false;
      for (const slot of slots) used.add(slot);
    }
    if (used.size !== question.notation.length) return false;
    if (marks !== 1 && !question.options) return question.correctOption == null;
    return Array.isArray(question.options) && question.options.length === 4 &&
      question.options.every(validOption) &&
      Number.isInteger(question.correctOption) && question.correctOption >= 0 && question.correctOption < 4;
  }

  function hasWorked(entry, question, solution) {
    if (!entry || !released(entry) || !released(question) || !released(solution)) return false;
    if (!validPrompt(question, entry.marks) || !displayedValue(solution?.answer)) return false;
    if (!Array.isArray(solution.steps) || solution.steps.length === 0) return false;
    if (entry.requiredFigure) {
      const figure = (entry.requiredFigure === 'question' ? question : solution).figure;
      if (!text(figure?.path || figure?.file) || !bilingual(figure.description || figure.alt)) return false;
    }
    if (entry.requiredTable) {
      const rows = (entry.requiredTable === 'question' ? question : solution).table?.rows;
      if (!Array.isArray(rows) || rows.length < 2 || !Array.isArray(rows[0]) || rows[0].length < 2) return false;
      if (!rows.every(row => Array.isArray(row) && row.length === rows[0].length &&
        row.every(cell => text(cell) || displayedValue(cell)))) return false;
    }
    return solution.steps.every(s => bilingual(s?.text) && (!s.math || formula(s.math)));
  }

  const api = { hasWorked };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.EPPractice = api;
})(globalThis);
