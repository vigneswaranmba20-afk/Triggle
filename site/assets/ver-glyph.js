/* Shared answer presentation and decorative mathematical glyphs. */
window.TriggleFeedback = Object.freeze({
  evaluate(choice, message, correct) {
    const state = correct ? 'correct' : 'incorrect';
    const previous = choice.parentElement.querySelector('[data-answer-state]');
    if (previous) delete previous.dataset.answerState;
    choice.dataset.answerState = state;
    message.dataset.answerState = state;
  },
  neutral(message, choices) {
    delete message.dataset.answerState;
    const previous = choices?.querySelector('[data-answer-state]');
    if (previous) delete previous.dataset.answerState;
  }
});
(() => {
  'use strict';

  // 24-unit chapter grid. A 1.8 stroke on 2.9…21.1 paints 20 units.
  const entries = '<path d="M8 8h2v2H8zm6 0h2v2h-2zm-6 6h2v2H8zm6 0h2v2h-2z" fill="currentColor"/>';
  const axes = '<path opacity=".72" d="M2.9 17h18.2M7 21.1V2.9"/>';
  const marks = {
    matrix: ['<path d="M6 2.9H2.9v18.2H6M18 2.9h3.1v18.2H18"/>'+entries],
    determinant: ['<path d="M2.9 2.9v18.2M21.1 2.9v18.2"/>'+entries],
    sets: ['<circle cx="9" cy="12" r="6.1"/><circle cx="15" cy="12" r="6.1"/>'],
    relations: ['<ellipse cx="6" cy="12" rx="3.1" ry="8"/><ellipse cx="18" cy="12" rx="3.1" ry="8"/><path d="M6 9h12l-3-2m3 2-3 2M6 15h12l-3-2m3 2-3 2"/>'],
    numbers: ['<path d="M2.9 12h18.2l-3-3m3 3-3 3M5 9v6m5-6v6m5-6v6"/>'],
    algebra: [axes+'<path d="M4 5Q12 29 20 5"/>'],
    geometry: ['<path d="M2.9 19 10 5l11.1 14ZM10 5v14M10 16h3v3"/>'],
    coordinates: [axes+'<path d="M17 7H7m10 0v10" stroke-dasharray="1 3"/>',[17,7]],
    trigonometry: ['<circle cx="12" cy="12" r="7.5"/><path d="M2.9 12h18.2M12 2.9v18.2M12 12l6-4.5V12"/>'],
    mensuration: ['<path d="M12 2.9 20 7.45v9.1L12 21.1l-8-4.55v-9.1Zm0 9.1 8-4.55M12 12 4 7.45M12 12v9.1"/>'],
    statistics: ['<path d="M2.9 3.5v17h18.2M6 20.5V15h3v5.5m2 0V10h3v10.5m2 0V5h3v15.5"/>'],
    probability: ['<rect x="2.9" y="2.9" width="18.2" height="18.2" rx="4"/><path d="M7 7h.01M12 12h.01M17 17h.01" stroke-width="3"/>'],
    'statistics-probability': ['<path d="M2.9 20h18.2M4 20v-5h3v5m2 0V11h3v9"/><rect x="14" y="4" width="7" height="7" rx="1.5"/>',[17.5,7.5]],
    argand: [axes+'<path d="M7 17 18 6"/><path d="M7 6h11v11" stroke-width="1.3" stroke-dasharray="1 2"/>',[18,6]],
    vectors: ['<path opacity=".7" d="M2.9 2.9v18.2h18.2"/><path d="M5 19 20 4h-6m6 0v6"/>'],
    // After translation, at t=1/2 the quadratic passes through (12,16.55), with slope -1.
    calculus: ['<path d="M2.9 19.55Q12 19.55 21.1 1.35" transform="translate(0 1.55)"/><path d="M7.45 21.1 21.1 7.45"/>',[12,16.55]],
    integration: ['<path opacity=".7" d="M2.9 3v18h18.2"/><path d="M6 21v-7Q12 4 20 4v17Z" fill="currentColor" fill-opacity=".18"/><path stroke-width="1.3" d="M10 10v11m5-15v15"/>'],
    conic: [axes+'<ellipse cx="13" cy="11" rx="8" ry="5"/>'],
    inverse: ['<path d="M2.9 12h18.2M12 2.9v18.2" opacity=".65"/><path d="M3 19C15 19 9 5 21 5"/>'],
    differential: ['<path d="M3 6l4-2m3 2 4-2m3 2 4-2M3 13l4-3m3 3 4-3m3 3 4-3M3 20l4-4m3 4 4-4m3 4 4-4"/>'],
    logic: ['<path d="M6 6h12v12H6z"/><circle cx="6" cy="6" r="3.1"/><circle cx="18" cy="6" r="3.1"/><circle cx="18" cy="18" r="3.1"/><circle cx="6" cy="18" r="3.1"/>'],
    insight: ['<path d="M3 12Q12-2 21 12 12 26 3 12Z"/><circle cx="12" cy="12" r="3"/>'],
    concept: ['<path d="M3 5h4a5 5 0 0 1 5 5v10a5 5 0 0 0-5-5H3Zm18 0h-4a5 5 0 0 0-5 5v10a5 5 0 0 1 5-5h4Z"/>'],
    hint: ['<path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0l-1 2H9Z"/>'],
    figure: ['<path d="M3 19 10 5l11 14ZM10 5v14m0-3h3v3"/>'],
    papers: ['<path d="M8 3h8l4 4v14H8zM16 3v5h4M11 12h6m-6 4h6M5 18H4V6h1"/>'],
    sigma: ['<path d="M19 7V4H5l8 8-8 8h14v-3"/>'],
    close: ['<path d="m6 6 12 12M6 18 18 6"/>'],
    chevron: ['<path d="m9 5 7 7-7 7"/>'],
    down: ['<path d="m5 9 7 7 7-7"/>'],
    filter: ['<path d="M3 6h18M3 12h18M3 18h18"/><g fill="white"><circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="12" r="2.5"/><circle cx="10" cy="18" r="2.5"/></g>'],
    search: ['<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4.5 4.5"/>'],
    download: ['<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>'],
    exercises: ['<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'],
    home: ['<path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9"/>'],
    up: ['<path d="M12 20V4m-6 6 6-6 6 6"/>'],
    replay: ['<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/>'],
    previous: ['<path d="M20 12H4m6-6-6 6 6 6"/>'],
    next: ['<path d="M4 12h16m-6-6 6 6-6 6"/>'],
    explain: ['<path d="M4 4h16v12h-8l-5 4v-4H4Zm4 5h8m-8 3h5"/>'],
    explore: ['<circle cx="12" cy="12" r="9"/><path d="m8 16 2-6 6-2-2 6Z"/>'],
    solution: ['<path d="M5 9h14M5 15h14"/>'],
    check: ['<path d="m5 12 4 4L19 6"/>']
  };

  const chapters = {
    'g9-ch1': 'sets', 'g9-ch2': 'numbers', 'g9-ch3': 'algebra', 'g9-ch4': 'geometry',
    'g9-ch5': 'coordinates', 'g9-ch6': 'trigonometry', 'g9-ch7': 'mensuration',
    'g9-ch8': 'statistics', 'g9-ch9': 'probability',
    'g10-ch1': 'relations', 'g10-ch2': 'numbers', 'g10-ch3': 'algebra', 'g10-ch4': 'geometry',
    'g10-ch5': 'coordinates', 'g10-ch6': 'trigonometry', 'g10-ch7': 'mensuration',
    'g10-ch8': 'statistics-probability',
    'g12-ch1': 'matrix', 'g12-ch2': 'argand', 'g12-ch3': 'algebra', 'g12-ch4': 'inverse',
    'g12-ch5': 'conic', 'g12-ch6': 'vectors', 'g12-ch7': 'calculus',
    'g12-ch8': 'calculus', 'g12-ch9': 'integration', 'g12-ch10': 'differential',
    'g12-ch11': 'statistics-probability', 'g12-ch12': 'logic'
  };

  function icon(name) {
    if (!Object.hasOwn(marks, name)) return '';
    const [drawing, point] = marks[name];
    return '<svg class="ver-icon" data-mark="' + name + '" preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' +
      drawing + (point ? '<circle class="ver-point" fill="currentColor" stroke="none" cx="' + point[0] + '" cy="' + point[1] + '" r="1.65"/>' : '') + '</svg>';
  }

  const origami = '<svg class="study-emblem" viewBox="0 0 220 106" aria-hidden="true" focusable="false">' +
    '<g fill="none" stroke="#BFC8B7" stroke-width="1.2" stroke-linecap="round"><path d="M62 23H49V83H62M158 23H171V83H158"/></g>' +
    '<path d="M110 53L83 27L56 53L83 79L110 53L137 27L164 53L137 79L110 53" fill="none" stroke="#374E3C" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M56 53L83 27L83 53Z M110 53L137 27L137 53Z" fill="#DCE6D6"/>' +
    '<path d="M83 53H110L83 79Z M137 53H164L137 79Z" fill="#A2B69C"/>' +
    '<path d="M56 53L83 27L110 53L137 27L164 53L137 79L110 53L83 79Z" fill="none" stroke="#374E3C" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<path d="M83 27V79M137 27V79" stroke="#72866E" stroke-width=".8"/>' +
    '<circle cx="110" cy="53" r="3.5" fill="#B9AB87" stroke="#FAF9F4" stroke-width="1"/></svg>';

  function chapter(id) {
    return Object.hasOwn(chapters, id) ? icon(chapters[id]) : '';
  }

  for (const slot of document.querySelectorAll('[data-ver-icon]')) {
    slot.innerHTML = icon(slot.dataset.verIcon);
  }
  window.TriggleGlyph = Object.freeze({icon, chapter, origami});
})();
