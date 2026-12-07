// Share exam metadata between the textbook and past-paper readers.
(() => {
  'use strict';
  const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function renderOccurrences(occurrences, lang) {
    const ta = lang === 'ta';
    const group = el('div');
    group.className = 'exam-metadata';
    for (const { date, type, number, marks, bookParts } of occurrences) {
      const examType = type === 'regular' ? (ta ? 'பொதுத் தேர்வு' : 'Public Exam')
        : type === 'supplementary' ? (ta ? 'துணைத் தேர்வு' : 'Supplementary') : '';
      if (typeof date !== 'string' || !date.trim() || !examType ||
          typeof number !== 'string' || !number.trim() || !Number.isInteger(marks) || marks < 1) continue;
      const question = (ta ? 'வி. ' : 'Q') + number.trim();
      const markLabel = ta ? (marks === 1 ? 'மதிப்பெண்' : 'மதிப்பெண்கள்') : (marks === 1 ? 'Mark' : 'Marks');
      const fields = [date.trim(), examType, question, `${marks} ${markLabel}`];
      if (bookParts?.length) {
        const partLabel = bookParts.length === 1 ? (ta ? 'பாடநூல் பகுதி' : 'Textbook part')
          : (ta ? 'பாடநூல் பகுதிகள்' : 'Textbook parts');
        fields.push(partLabel + ' ' + bookParts.map(part => `(${part})`).join(', '));
      }
      group.append(el('div', fields.join(' · ')));
    }
    return group.childElementCount ? group : null;
  }

  function render(id, grade, lang) {
    const index = window.TriggleEchoIndex;
    const occurrences = new Map();
    for (const [, slug, kind, number, , marks, bookPart] of index?.byItem?.[id] || []) {
      // Variants are reviewed similar questions. Only exact matches establish an appearance.
      if (kind !== 'EXACT') continue;
      const session = index.sessions?.[`${grade}/${slug}`];
      const calendar = /^(\d{4})-([a-z]{3})(?:-|$)/.exec(slug);
      const month = calendar ? months.indexOf(calendar[2]) : -1;
      if (!session || month < 0 || typeof number !== 'string' || !number.trim() ||
          !Number.isInteger(marks) || marks < 1) continue;
      const [sitting, en, ta, type] = session;
      // Alternate scans of a sitting and subparts of one question share the printed marks.
      const key = `${sitting}/${number.trim()}`;
      const previous = occurrences.get(key);
      const wholeItem = !bookPart || previous?.wholeItem;
      const bookParts = wholeItem ? [] : [...new Set([...(previous?.bookParts || []), bookPart])];
      occurrences.set(key, { date: lang === 'ta' ? ta : en, type, number, marks,
        month: Number(calendar[1]) * 12 + month, wholeItem, bookParts });
    }
    return renderOccurrences([...occurrences.values()].sort((a, b) => b.month - a.month), lang);
  }

  function renderPaper(question, paper, lang) {
    const session = paper.session;
    const code = typeof session?.code === 'string' ? session.code.toLowerCase() : '';
    if (!months.includes(code.replace(/-supp$/, ''))) return null;
    return renderOccurrences([{
      date: session[lang], type: code.endsWith('-supp') ? 'supplementary' : 'regular',
      number: question.number, marks: question.marks
    }], lang);
  }

  function backlinks(q, grade, lang) {
    const retained = new Set(q.textbookParts || [q.textbook]);
    const rows = (window.TriggleEchoIndex?.byQuestion[q.id] || []).filter(row => !retained.has(row[0]));
    if (!rows.length) return null;
    const ta = lang === 'ta';
    const section = el('section');
    section.className = 'ep-echo-links';
    for (const [key,kind,exercise,label] of rows) {
      let name = label;
      if (grade === 12) name = exercise.endsWith('.examples') ? 'Example ' + label : 'Exercise ' + exercise + ' · Q' + label;
      if (ta) name = name.replace('Exercise','பயிற்சி').replace('Example','எடுத்துக்காட்டு').replace('Q','வி. ');
      const prefix = kind === 'EXACT' ? (ta ? 'பாடநூல் பொருத்தம்' : 'Exact textbook match') :
        (ta ? 'இதேபோன்ற பாடநூல் வினா' : 'Similar textbook question');
      const action = el('a', prefix + ' · ' + name);
      action.className = 'ep-text-link';
      action.href = grade === 12 ? '../g12-preview/?lang=' + lang + '#' + key :
        '../index.html?' + new URLSearchParams({ class:'10',question:key,lang });
      section.append(action);
    }
    return section;
  }
  window.TriggleEcho = {render, renderPaper, backlinks};
})();
