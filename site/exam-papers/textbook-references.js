// Build details from the reviewed per-item index. Links keep standard browser history.
(() => {
  'use strict';
  const index = window.TriggleEchoIndex;
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function render(id, grade, lang, examPath) {
    const rows = index.byItem[id];
    if (!rows) return null;
    const ta = lang === 'ta';
    const group = el('div');
    group.id = 'textbookExamReference';
    group.className = 'echo-reference';
    for (const kind of ['EXACT', 'VARIANT']) {
      const matches = rows.filter(row => row[2] === kind);
      if (!matches.length) continue;
      const details = el('details');
      const preference = 'triggle-echo-open/' + id + '/' + lang + '/' + kind;
      try { details.open = sessionStorage.getItem(preference) === '1'; } catch {}
      details.addEventListener('toggle', () => {
        if (!details.isConnected) return;
        try {
          if (details.open) sessionStorage.setItem(preference, '1');
          else sessionStorage.removeItem(preference);
        } catch {}
      });
      const sittings = new Map();
      for (const [,slug] of matches) {
        const [sitting,,,type] = index.sessions[grade + '/' + slug];
        sittings.set(sitting,type);
      }
      const count = sittings.size;
      const label = kind === 'EXACT' ? (ta ? 'தேர்வுகளில் கேட்கப்பட்டது' : 'Asked in exams') :
        (ta ? 'இதேபோன்ற தேர்வு வினாக்கள்' : 'Similar exam questions');
      const frequent = kind === 'EXACT' && count >= index.frequent;
      details.append(el('summary', label + ' · ' + count + (frequent ?
        (ta ? ' · அடிக்கடி கேட்கப்பட்டது' : ' · Frequently asked') : '')));
      const publicExam = ta ? 'பொதுத் தேர்வு' : 'Public exam';
      const supplement = ta ? 'துணைத் தேர்வு' : 'Supplementary';
      const regular = [...sittings.values()].filter(type => type === 'regular').length;
      details.append(el('p', publicExam + ' · ' + regular + ' / ' + supplement + ' · ' + (count - regular)));
      const list = el('ul');
      for (const [question,slug,,number,part,marks] of matches) {
        const [,en,tamil,type] = index.sessions[grade + '/' + slug];
        const query = new URLSearchParams({lang});
        if (grade === 12) { query.set('class','12'); query.set('mode','public'); }
        query.set('paper',slug);
        query.set('question',question);
        query.set('answer','1');
        const action = el('a', [
          ta ? tamil : en, type === 'regular' ? publicExam : supplement,
          (ta ? 'வி. ' : 'Q') + number + (part ? ' (' + part + ')' : ''),
          marks + (ta ? ' மதிப்பெண்' : (marks === 1 ? ' mark' : ' marks')) +
            (part ? (ta ? ' (முழு வினா)' : ' (whole question)') : '')
        ].join(' · '));
        action.href = examPath + '?' + query;
        const li = el('li');
        li.append(action);
        list.append(li);
      }
      details.append(list);
      group.append(details);
    }
    return group;
  }

  function backlinks(q, grade, lang) {
    const retained = new Set(q.textbookParts || [q.textbook]);
    const rows = (index.byQuestion[q.id] || []).filter(row => !retained.has(row[0]));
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
  window.TriggleEcho = {render,backlinks};
})();
