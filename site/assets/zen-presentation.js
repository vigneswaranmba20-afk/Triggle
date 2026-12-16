// Presentation only. Each reader explicitly opts in with a chapter registry.
(() => {
  'use strict';
  function segments(parts) {
    if (!Array.isArray(parts) || !parts.every(part => typeof part === 'string' ||
      (typeof part?.latex === 'string' && part.latex.trim() &&
       typeof part.fallback === 'string' && part.fallback.trim()))) return null;
    return plain(parts).trim() ? parts : null;
  }

  function plain(parts) {
    return parts.map(part => typeof part === 'string' ? part : part.fallback).join('');
  }

  function resolve(registry, grade, item, lang) {
    if (!item || item.kind === 'practice' || registry?.scope !== 'g' + grade + '-ch' + item.chapter) return null;
    const entry = registry.items?.[item.id];
    if (!entry) return null;
    return {
      question: segments(entry.question?.[lang]),
      examWorking(index, working) {
        const copy = segments(entry.exam?.[index]?.[lang]);
        if (!copy) return working;
        return {...working, [lang]: plain(copy), reasonMath: {...working?.reasonMath, [lang]: copy}};
      }
    };
  }

  function originalQuestion(original, notation, lang, render) {
    if (typeof original !== 'string' || !original.trim()) return null;
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = lang === 'ta' ? 'அசல் வினாவைக் காண்க' : 'View original question';
    const body = document.createElement('div');
    body.dataset.originalQuestion = original;
    const fallback = Array.isArray(notation) ? plain(notation) : notation?.fallback;
    body.innerHTML = render(fallback === original ? notation : original);
    details.append(summary, body);
    return details;
  }

  window.TriggleZen = Object.freeze({resolve, originalQuestion});
})();
