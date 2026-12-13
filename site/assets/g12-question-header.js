(() => {
  'use strict';

  // Chapter numbers follow the maintained Class 12 curriculum.
  const shapes = [
    '<path d="M6 4H3v16h3m12-16h3v16h-3"/><path d="M8 9h2m4 0h2m-8 6h2m4 0h2"/>',
    '<path d="M3 18h18M7 21V3m0 15L17 7"/><circle cx="17" cy="7" r="1.5" fill="currentColor"/>',
    '<path d="M3 12h18M3 18c1 0 1-3 3-6s3-5 6 0 4 4 6 0 2-6 3-6"/><circle cx="6" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="18" cy="12" r="1" fill="currentColor"/>',
    '<path d="M3 12h18M12 21V3M5 4c1 11 13 5 14 16" transform="translate(0 24) scale(1 -1)"/>',
    '<path d="M3 17h18M7 21V3"/><ellipse cx="12" cy="12" rx="8" ry="4.5"/>',
    '<path d="M4 19 18 5m-5 0h5v5M4 19l16-3m-4-3 4 3-3 4"/>',
    '<path d="M3 20Q12 20 21 4M7 20.44 21 8"/><circle cx="12" cy="16" r="1.4" fill="currentColor"/>',
    '<path d="M3 8c5-7 13 7 18 0v7c-5 7-13-7-18 0zm0 3.5c5-7 13 7 18 0M9 7v7m6-4v7"/>',
    '<path d="M3 19h18M5 21V4"/><path d="M8 19v-4c4-4 6 0 10-8v12z" fill="currentColor" fill-opacity=".18"/>',
    '<path opacity=".55" d="m4 5 3-2m4 2 3-2m4 2 3-2M4 13l3-3m4 3 3-3m4 3 3-3M4 21l3-4m4 4 3-4m4 4 3-4"/><path d="M3 19c6-7 10-10 18-12"/>',
    '<path d="M3 19h18M3 16c5 0 5-10 9-10s4 10 9 10M12 19v-3"/>',
    '<path d="m5 6 14 2-6 12L5 6m14 2-14 8 8 4"/><circle cx="5" cy="6" r="1.5" fill="currentColor"/><circle cx="19" cy="8" r="1.5" fill="currentColor"/><circle cx="13" cy="20" r="1.5" fill="currentColor"/><circle cx="5" cy="16" r="1.5" fill="currentColor"/>',
  ];
  const mixed = '<path d="M3 7h7m-3.5-3.5v7M15 6h6m-6 4h6M4 16l5 5m0-5-5 5m11-3h6"/>';
  const labels = Object.freeze({
    easy: ['Easy', 'எளிது'],
    medium: ['Medium', 'நடுத்தரம்'],
    hard: ['Hard', 'கடினம்'],
  });
  const aliases = Object.freeze({
    foundation: 'easy', standard: 'medium', challenge: 'hard',
    moderate: 'medium', challenging: 'hard', difficult: 'hard',
  });

  function level(value) {
    return Object.hasOwn(labels, value) ? value : Object.hasOwn(aliases, value) ? aliases[value] : null;
  }

  function label(value, lang) {
    return labels[level(value)]?.[lang === 'ta' ? 1 : 0] || '';
  }

  function icon(chapter) {
    const shape = Number.isInteger(chapter) ? shapes[chapter - 1] : null;
    const node = document.createElement('span');
    node.className = 'g12-question-icon';
    node.dataset.chapter = shape ? chapter : 'mixed';
    node.setAttribute('aria-hidden', 'true');
    node.innerHTML = window.TriggleGlyph?.chapter('g12-ch' + chapter) || '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" focusable="false">' + (shape || mixed) + '</svg>';
    return node;
  }

  function heading(chapter, number, difficulty, lang, tag = 'span') {
    const row = document.createElement(tag);
    row.className = 'g12-question-header';
    const text = typeof number === 'string' ? document.createTextNode(number) : number;
    row.append(icon(chapter), text);
    const value = level(difficulty);
    if (value) {
      const badge = document.createElement('span');
      badge.className = 'g12-difficulty';
      badge.dataset.level = value;
      badge.textContent = label(value, lang);
      badge.title = lang === 'ta' ? 'மதிப்பிடப்பட்ட கடினநிலை' : 'Estimated difficulty';
      row.append(badge);
    }
    return row;
  }

  window.TriggleGrade12Question = Object.freeze({ heading, level, label, levels: Object.freeze(Object.keys(labels)) });
})();
