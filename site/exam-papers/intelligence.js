/* Grade 10 historical examination metadata and original revision practice. */
(() => {
  'use strict';

  const strings = {
    en: {
      heading: 'Exam preparation', year: 'Year', chapter: 'Chapter', marks: 'Marks',
      relation: 'Relationship', number: 'Question', all: 'All', count: n => `${n} exam sub-items`,
      exact: 'Exact textbook match', partial: 'Partial textbook match', pattern: 'Similar practice pattern',
      pending: 'Source reference', source: 'Official paper', exercise: 'Exercise',
      practice: 'Original practice', solution: 'Solution', answer: 'Answer', figure: 'Show construction',
      history: 'Chapter frequency', download: 'Download revision list (CSV)',
      frequencyNote: 'Counts cover the March 2024–2026 papers, including both alternatives for questions 43 and 44. Past frequency does not predict what will appear in a future exam.',
      empty: 'No questions match these filters.', unavailable: 'Exam preparation could not load. Reload to try again.',
    },
    ta: {
      heading: 'தேர்வுத் தயாரிப்பு', year: 'ஆண்டு', chapter: 'அத்தியாயம்', marks: 'மதிப்பெண்கள்',
      relation: 'பொருத்தம்', number: 'வினா', all: 'அனைத்தும்', count: n => `${n} தேர்வு உட்பிரிவுகள்`,
      exact: 'முழுமையாகப் பொருந்தும் பயிற்சி', partial: 'பகுதியளவு பொருந்தும் பயிற்சி', pattern: 'ஒத்த முறையிலான பயிற்சி',
      pending: 'மூல வினாக் குறிப்பு', source: 'அதிகாரப்பூர்வ வினாத்தாள்', exercise: 'பயிற்சி',
      practice: 'சமச்சீர் கணிதம் உருவாக்கிய பயிற்சி', solution: 'தீர்வு', answer: 'விடை', figure: 'வடிவியல் வரைபடத்தைக் காண்க',
      history: 'அத்தியாய வாரியாக வினாக்களின் எண்ணிக்கை', download: 'திருப்புதல் பட்டியலைப் பதிவிறக்குக (CSV)',
      frequencyNote: 'மார்ச் 2024–2026 வினாத்தாள்களின் எண்ணிக்கை தரப்பட்டுள்ளது. வினா 43, 44 ஆகியவற்றின் இரு மாற்று வினாக்களும் சேர்க்கப்பட்டுள்ளன. இந்த எண்ணிக்கை எதிர்காலத் தேர்வில் என்ன கேட்கப்படும் என்பதைக் கணிக்க உதவாது.',
      empty: 'இந்தத் தேர்வுகளுக்குப் பொருந்தும் வினாக்கள் இல்லை.', unavailable: 'தேர்வுத் தயாரிப்புப் பகுதியை ஏற்ற முடியவில்லை. பக்கத்தை மீண்டும் ஏற்றுக.',
    },
  };
  const filters = { year: '', chapter: '', marks: '', relation: '' };
  const section = document.getElementById('epIntelligence');
  if (!section) return;
  let index;
  let request;
  let failed = false;
  let lang = document.documentElement.lang;
  let papers;
  const openDetails = new Set();

  function node(tag, value, className) {
    const element = document.createElement(tag);
    if (value) element.textContent = value;
    if (className) element.className = className;
    return element;
  }

  function link(label, href, external = false) {
    const element = node('a', label);
    element.href = href;
    if (external) {
      element.target = '_blank';
      element.rel = 'noopener noreferrer';
    }
    return element;
  }

  function official(question) {
    const paper = papers.find(item => item.year === question.year);
    return new URL(`#page=${question.pdfPage}`, paper.officialSource.pdfUrl).href;
  }

  function makeFilter(name, options, onChange) {
    const label = node('label', strings[lang][name]);
    const select = node('select');
    select.name = name;
    select.add(new Option(strings[lang].all, ''));
    for (const [value, text] of options) select.add(new Option(text, value));
    select.value = filters[name];
    select.addEventListener('change', () => {
      filters[name] = select.value;
      onChange();
    });
    label.append(select);
    return label;
  }

  function math(expression) {
    const element = node('div', null, 'ei-math');
    element.innerHTML = window.TriggleNotation.renderLatex(expression.latex, {
      displayMode: true, fallback: expression.fallback,
    });
    return element;
  }

  function solutionDetails(item, t, id) {
    const details = node('details');
    details.open = openDetails.has(id);
    details.addEventListener('toggle', () => {
      if (details.open) openDetails.add(id);
      else openDetails.delete(id);
    });
    details.append(node('summary', t.solution));
    const steps = node('ol');
    for (const step of item.steps) {
      const li = node('li', step.text[lang]);
      li.append(math(step.math));
      steps.append(li);
    }
    const answer = node('div', null, 'ei-answer');
    answer.append(node('strong', t.answer), math(item.answer));
    details.append(steps, answer);
    return details;
  }

  function practiceCard(item, t) {
    const card = node('article', null, 'ei-card');
    card.id = item.id;
    card.append(node('p', t.practice, 'ei-practice-label'), node('h3', item.title[lang]),
      node('p', item.question[lang]), math(item.questionMath));
    const details = solutionDetails(item, t, item.id);
    if (item.figure) {
      const figure = node('details');
      figure.append(node('summary', t.figure));
      const img = node('img');
      img.src = item.figure.path;
      img.alt = item.figure.description[lang];
      img.loading = 'lazy';
      figure.append(img);
      details.append(figure);
    }
    card.append(details);
    return card;
  }

  function chapterName(id) {
    return index.chapters.find(chapter => chapter.id === id)[lang];
  }

  function download(rows, t) {
    const entries = [[t.year, t.number, t.chapter, t.marks, t.relation, t.source],
      ...rows.map(q => [q.year, q.number, chapterName(q.chapter), q.marks,
        t[q.relationship?.kind || 'pending'], official(q)])];
    const csv = entries.map(row => row.map(cell => '"' + String(cell).replaceAll('"', '""') + '"').join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = node('a');
    anchor.href = url;
    anchor.download = `samacheer-revision-${lang}.csv`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function render() {
    const t = strings[lang];
    const heading = node('h2', t.heading);
    heading.id = 'ei-heading';
    section.replaceChildren(heading);
    if (!index) {
      if (failed) section.append(node('p', t.unavailable));
      return;
    }

    const frequency = node('details', null, 'ei-frequency');
    const table = node('table');
    table.append(node('caption', t.history));
    const header = table.createTHead().insertRow();
    const years = [...new Set(index.questions.map(q => q.year))].reverse();
    for (const text of [t.chapter, ...years]) {
      const th = node('th', String(text));
      th.scope = 'col';
      header.append(th);
    }
    const body = table.createTBody();
    for (const chapter of index.chapters) {
      const row = body.insertRow();
      const th = node('th', chapter[lang]);
      th.scope = 'row';
      row.append(th);
      for (const year of years) row.insertCell().textContent = index.questions
        .filter(q => q.chapter === chapter.id && q.year === year).length;
    }
    frequency.append(node('summary', t.history), node('p', t.frequencyNote), table);

    const controls = node('div', null, 'ei-filters');
    const status = node('p', null, 'ei-status');
    status.setAttribute('role', 'status');
    const downloadButton = node('button', t.download, 'ep-btn ep-btn-secondary');
    downloadButton.type = 'button';
    const matches = node('div', null, 'ei-results');
    const practices = node('div', null, 'ei-practice');
    let visible = [];

    function renderResults() {
      visible = index.questions.filter(q =>
        (!filters.year || Number(filters.year) === q.year) &&
        (!filters.chapter || Number(filters.chapter) === q.chapter) &&
        (!filters.marks || Number(filters.marks) === q.marks) &&
        (!filters.relation || filters.relation === (q.relationship?.kind || 'pending')));
      status.textContent = visible.length ? t.count(visible.length) : t.empty;
      downloadButton.disabled = !visible.length;
      const list = node('ul', null, 'ei-list');
      for (const q of visible) {
        const li = node('li');
        li.dataset.examId = q.id;
        const title = node('strong', `${q.year} · ${t.number} ${q.number}`);
        const relationship = q.relationship;
        li.append(title, node('span', `${chapterName(q.chapter)} · ${q.marks} ${t.marks.toLowerCase()}`),
          node('span', t[relationship?.kind || 'pending']));
        const links = node('div', null, 'ei-links');
        links.append(link(t.source, official(q), true));
        if (relationship?.id) {
          const query = new URLSearchParams({ class: '10', question: relationship.id, lang });
          links.append(link(`${t.exercise} ${relationship.exercise}, ${t.number} ${relationship.exerciseQuestion}`, `../index.html?${query}`));
        }
        for (const item of index.practice.filter(p => p.references.includes(q.id))) {
          links.append(link(t.practice, `#${item.id}`));
        }
        li.append(links);
        const solution = index.solutions[q.id];
        if (solution) li.append(solutionDetails(solution, t, q.id));
        list.append(li);
      }
      matches.replaceChildren(list);
      const ids = new Set(visible.map(q => q.id));
      practices.replaceChildren(...index.practice.filter(p => p.references.some(id => ids.has(id))).map(p => practiceCard(p, t)));
    }

    controls.append(makeFilter('year', years.map(y => [y, y]), renderResults),
      makeFilter('chapter', index.chapters.map(c => [c.id, c[lang]]), renderResults),
      makeFilter('marks', [1, 2, 5, 8].map(m => [m, m]), renderResults),
      makeFilter('relation', ['exact', 'partial', 'pattern', 'pending'].map(r => [r, t[r]]), renderResults));
    downloadButton.addEventListener('click', () => download(visible, t));
    section.append(controls, frequency, status, downloadButton, matches, practices);
    renderResults();
  }

  window.updateExamIntelligence = ({ language, active, manifest }) => {
    lang = language;
    section.hidden = !active;
    if (!active) return;
    papers = manifest.papers;
    request ??= fetch('./intelligence.json', { cache: 'no-cache' })
      .then(response => {
        if (!response.ok) throw new Error('Exam index unavailable');
        return response.json();
      })
      .then(data => { index = data; })
      .catch(() => { failed = true; })
      .finally(() => { if (!section.hidden) render(); });
    if (index || failed) render();
  };
})();
