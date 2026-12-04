'use strict';

window.InfinityReview = (() => {
  const {lessons, legacyConcepts = [], items: originalItems, textbookHolds, textbookMeta = {}, conceptChecks = {}} = window.InfinityContent;
  const byConcept = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const byLegacy = new Map(legacyConcepts.map(entry => [entry.id, entry]));
  const byAnyConcept = new Map([...byConcept, ...byLegacy]);
  const assessedConcepts = new Set(originalItems.map(item => item.concept));
  const heldQuestions = new Set(textbookHolds);
  const storageKey = 'g12-infinity-practice-v1';
  const sessions = new Map();
  const preferences = new Map();
  const allowedLimits = [5, 10, 15];
  const difficultyLabels = {
    foundation: ['Foundation', 'அடிப்படை'],
    standard: ['Standard', 'நடுத்தரம்'],
    challenge: ['Challenge', 'சவால்']
  };

  function title(chapter) {
    if (chapter === 1) return T('Applications of Matrices and Determinants', 'அணிகள் மற்றும் அணிக்கோவைகளின் பயன்பாடுகள்');
    if (chapter === 2) return T('Complex Numbers', 'கலப்பு எண்கள்');
    return chapterTitles[chapter][lang];
  }

  function text(pair) {
    return paragraph(pair);
  }

  function panel(heading, ...children) {
    const section = el('section', '', 'card infinity-panel');
    if (heading) section.append(el('h2', heading));
    section.append(...children);
    return section;
  }

  function allowEquationScroll() {
    for (const formula of document.querySelectorAll('#main .infinity-panel .formula')) {
      if (formula.scrollWidth <= formula.clientWidth && formula.scrollHeight <= formula.clientHeight) continue;
      formula.tabIndex = 0;
      formula.setAttribute('role', 'region');
      formula.setAttribute('aria-label', T('Scrollable equation', 'நகர்த்திப் படிக்கக்கூடிய சமன்பாடு'));
    }
  }

  window.addEventListener('resize', allowEquationScroll);

  function button(label, action) {
    const node = el('button', label, 'link');
    node.type = 'button';
    node.onclick = action;
    return node;
  }

  function route(chapter, concept) {
    return concept ? 'practice/' + concept : 'practice/' + chapter;
  }

  function conceptHash(id) {
    if (byLegacy.has(id)) return byLegacy.get(id).route;
    return 'concept/' + id;
  }

  function chapterLinks(chapter) {
    const section = root.querySelector('.chapter-block');
    const count = lessons.filter(lesson => lesson.chapter === chapter).length +
      legacyConcepts.filter(entry => entry.chapter === chapter).length;
    const conceptsTile = hubTile('concepts-' + chapter, BOOK_ICON, T('Concepts', 'கருத்துகள்'),
      T(count + ' concepts', count + ' கருத்துகள்'));
    const legacyIndex = chapter === 1 ? 'labs' : 'complex-labs';
    const legacyTile = chapter <= 2 && section.querySelector('a[href="#' + legacyIndex + '"]');
    const exercises = section.querySelector('h2.section');
    if (legacyTile) {
      legacyTile.replaceWith(conceptsTile);
    } else {
      const sections = el('div', '', 'section-links hub-tiles');
      sections.append(conceptsTile);
      exercises.before(sections);
    }
    const navigation = el('nav', '', 'infinity-nav');
    navigation.setAttribute('aria-label', T('MCQ Practice', 'பலவுள் தெரிவுப் பயிற்சி'));
    navigation.append(link(T('MCQ Practice', 'பலவுள் தெரிவுப் பயிற்சி'), route(chapter)));
    exercises.before(navigation);
  }

  function routeEnhance(id) {
    let target = null;
    if (byLegacy.has(id) && assessedConcepts.has(id)) {
      target = id;
    } else if (/^workshop\/([0-8])$/.test(id)) {
      const idx = 'lab-' + id.split('/')[1];
      if (byLegacy.has(idx) && assessedConcepts.has(idx)) target = idx;
    }
    if (!target) return;
    const actions = el('div', '', 'infinity-actions');
    actions.append(link(T('Try concept MCQs', 'கருத்துப் பயிற்சியை முயல்க'), 'practice/' + target, 'link next'));
    const nav = root.querySelector('.nav');
    if (nav) nav.before(actions);
    else root.append(actions);
  }

  function crumbs(chapter, intermediate) {
    return breadcrumb([
      {label: T('Class 12', 'வகுப்பு 12'), hash: 'home'},
      {label: T('Chapter ', 'அத்தியாயம் ') + chapter, hash: 'chapter-' + chapter},
      ...(intermediate ? [intermediate] : [])
    ]);
  }

  function concepts(chapter) {
    const heading = T('Concepts', 'கருத்துகள்');
    root.append(crumbs(chapter), el('h1', heading), el('p', title(chapter), 'concept-subtitle'));
    const list = el('nav', '', 'concept-index');
    list.setAttribute('aria-label', heading);
    for (const entry of legacyConcepts.filter(item => item.chapter === chapter)) {
      const anchor = link('', entry.route, 'concept-index-card');
      anchor.append(el('strong', entry.title[lang]));
      list.append(anchor);
    }
    for (const lesson of lessons.filter(entry => entry.chapter === chapter)) {
      const anchor = link('', 'concept/' + lesson.id, 'concept-index-card');
      const copy = el('span', '', 'concept-copy');
      copy.append(el('strong', lesson.title[lang]), el('small', T('Textbook § ', 'பாடநூல் § ') + lesson.sections.join(', ')));
      anchor.append(copy);
      list.append(anchor);
    }
    root.append(list);
  }

  function concept(lesson) {
    const {chapter} = lesson;
    root.append(
      crumbs(chapter, {label: T('Concepts', 'கருத்துகள்'), hash: 'concepts-' + chapter}),
      el('h1', lesson.title[lang]),
      panel('', text(lesson.intuition), ...lesson.rules.map(rule => math(rule)))
    );
    if (lesson.scene && window.InfinityModels) {
      const exploration = panel(T('Explore', 'ஆராய்க'));
      window.InfinityModels.mount(exploration, lesson.scene, {el, math, T, lang});
      root.append(exploration);
    }
    root.append(
      panel(T('Why it works', 'ஏன் இவ்வாறு அமைகிறது?'), text(lesson.reasoning)),
      panel(T('Apply the idea', 'கருத்தைப் பயன்படுத்துக'), text(lesson.application)),
      panel(T('Avoid this mistake', 'இப்பிழையைத் தவிர்க்க'), text(lesson.caution))
    );
    const actions = el('div', '', 'infinity-actions');
    if (assessedConcepts.has(lesson.id)) {
      actions.append(link(T('Try it', 'முயன்று பார்க்க'), route(chapter, lesson.id), 'link next'));
    }
    actions.append(link(T('Exercise ', 'பயிற்சி ') + lesson.exercise, 'ex-' + lesson.exercise));
    root.append(actions);
    const entries = lessons.filter(entry => entry.chapter === chapter);
    const index = entries.indexOf(lesson);
    const navigation = el('nav', '', 'nav infinity-nav');
    navigation.setAttribute('aria-label', T('Concept navigation', 'கருத்து வழிசெலுத்தல்'));
    if (index > 0) navigation.append(link(T('← Previous concept', '← முந்தைய கருத்து'), 'concept/' + entries[index - 1].id));
    navigation.append(link(T('All concepts', 'அனைத்துக் கருத்துகள்'), 'concepts-' + chapter));
    if (index < entries.length - 1) navigation.append(link(T('Next concept →', 'அடுத்த கருத்து →'), 'concept/' + entries[index + 1].id));
    root.append(navigation);
    requestAnimationFrame(allowEquationScroll);
    document.fonts.ready.then(allowEquationScroll);
  }

  // Textbook options preserve printed order. Question-local choice IDs are
  // derived from the canonical question ID and the original source number.
  function disputed(question) {
    return heldQuestions.has(question.id) || question.correctByLanguage || question.correct.length !== 1;
  }

  function textbookItem(question) {
    const key = choice => question.id + '-source-' + choice;
    const meta = textbookMeta[question.id] || {};
    const check = conceptChecks[meta.concept] || null;
    const correctChoice = question.correct[0];
    return {
      id: question.id,
      chapter: chapterOf(question),
      origin: 'textbook',
      concept: meta.concept || null,
      difficulty: meta.difficulty || null,
      hint: meta.hint || null,
      stem: question.prompt,
      figure: question.figure?.placement === 'prompt' ? question.figure : null,
      correct: key(correctChoice),
      options: question.options.map((option, index) => ({
        ...option,
        id: key(index + 1),
        feedback: index + 1 === correctChoice
          ? {
              en: 'Matches the verified derivation and governing condition for this question.',
              ta: 'இவ்வினாவுக்கான சரிபார்க்கப்பட்ட வருவிப்பு மற்றும் நிபந்தனையுடன் பொருந்துகிறது.'
            }
          : check
            ? {
                en: 'Does not satisfy the verified relation for this problem. ' + check.en,
                ta: 'இக்கணக்கின் சரிபார்க்கப்பட்ட தொடர்பை நிறைவு செய்யவில்லை. ' + check.ta
              }
            : null
      })),
      solution: question.quick
    };
  }

  function bank(chapter) {
    const textbookQuestions = questions.filter(question => chapterOf(question) === chapter && question.options);
    return {
      items: [
        ...originalItems.filter(item => item.chapter === chapter),
        ...textbookQuestions.filter(question => !disputed(question)).map(textbookItem)
      ],
      exceptions: textbookQuestions.filter(disputed)
    };
  }

  function select(name, options, change) {
    const label = el('label', name);
    const control = el('select', '', 'infinity-control');
    for (const [value, caption] of options) {
      const option = el('option', caption);
      option.value = value;
      control.append(option);
    }
    control.onchange = change;
    label.append(control);
    return [label, control];
  }

  function roundRobin(items, limit) {
    const groups = new Map();
    for (const item of items) {
      const group = item.concept ?? 'textbook';
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(item);
    }
    const result = [];
    for (let i = 0; result.length < limit && result.length < items.length; i++) {
      for (const queue of groups.values()) {
        if (queue[i]) result.push(queue[i]);
        if (result.length === limit) break;
      }
    }
    return result;
  }

  function storeSession(key, state) {
    sessions.set(key, state);
    save(storageKey + ':' + key, JSON.stringify(state));
  }

  function restore(key, items) {
    if (sessions.has(key)) return sessions.get(key);
    try {
      const record = JSON.parse(read(storageKey + ':' + key, 'null'));
      if (!record || !['learn', 'exam'].includes(record.mode) || !Array.isArray(record.ids) ||
          !record.ids.length || record.ids.length > Math.max(...allowedLimits) ||
          new Set(record.ids).size !== record.ids.length ||
          !Number.isInteger(record.index) || record.index < 0 || record.index >= record.ids.length ||
          typeof record.finished !== 'boolean' || !record.selected || !record.checked) return null;
      for (const id of record.ids) {
        const item = items.get(id);
        if (!item) return null;
        if (Object.hasOwn(record.selected, id) &&
            !item.options.some(option => option.id === record.selected[id])) return null;
        if (Object.hasOwn(record.checked, id) && (record.checked[id] !== true || !record.selected[id])) return null;
      }
      sessions.set(key, record);
      return record;
    } catch {
      return null;
    }
  }

  function newSession(items, mode) {
    return {mode, ids: items.map(item => item.id), index: 0, selected: {}, checked: {}, finished: false};
  }

  function settings(chapter, targetConcept, items, key) {
    const form = el('form');
    const controls = el('div', '', 'infinity-form');
    const any = T('All', 'அனைத்தும்');
    const chapterConcepts = [
      ...lessons.filter(entry => entry.chapter === chapter && assessedConcepts.has(entry.id)),
      ...legacyConcepts.filter(entry => entry.chapter === chapter && assessedConcepts.has(entry.id))
    ];
    const update = () => {
      const size = eligible().length;
      available.textContent = T(size + ' questions available', size + ' வினாக்கள் உள்ளன');
      start.disabled = !size;
      preferences.set(key, [origin, topic, difficulty, mode, limit].map(control => control.value));
    };
    const [originLabel, origin] = select(T('Question source', 'வினா மூலம்'), [
      ['', any], ['original', T('Original practice', 'சுயமாக உருவாக்கிய பயிற்சி')], ['textbook', T('Textbook', 'பாடநூல்')]
    ], update);
    const [topicLabel, topic] = select(T('Concept', 'கருத்து'), [
      ['', any], ...chapterConcepts.map(entry => [entry.id, entry.title[lang]])
    ], update);
    const [difficultyLabel, difficulty] = select(T('Difficulty', 'கடினநிலை'), [
      ['', any], ...Object.entries(difficultyLabels).map(([value, labels]) => [value, T(...labels)])
    ], update);
    const [modeLabel, mode] = select(T('Mode', 'பயிற்சி முறை'), [
      ['learn', T('Learn · feedback after each check', 'கற்றல் · ஒவ்வொரு வினாவுக்கும் கருத்துரை')],
      ['exam', T('Exam · feedback after submission', 'தேர்வு · சமர்ப்பித்த பின் கருத்துரை')]
    ], update);
    const [limitLabel, limit] = select(T('Session length', 'வினாக்களின் எண்ணிக்கை'), allowedLimits.map(n => [n, String(n)]), update);
    [origin, topic, difficulty, mode, limit].forEach((control, i) => {
      control.value = preferences.get(key)?.[i] ?? (i === 4 ? '10' : control.value);
    });
    const available = el('p', '', 'infinity-counter');
    available.setAttribute('role', 'status');
    const start = el('button', T('Start practice', 'பயிற்சியைத் தொடங்குக'), 'link next');
    start.type = 'submit';
    const actions = el('div', '', 'infinity-actions');
    actions.append(start);
    if (targetConcept) {
      controls.append(difficultyLabel, modeLabel);
    } else {
      controls.append(originLabel, topicLabel, difficultyLabel, modeLabel, limitLabel);
    }

    function eligible() {
      return items.filter(item =>
        (!origin.value || (item.origin ?? 'original') === origin.value) &&
        (!topic.value || item.concept === topic.value) &&
        (!difficulty.value || item.difficulty === difficulty.value));
    }

    form.append(controls, available, actions);
    form.onsubmit = event => {
      event.preventDefault();
      const selected = roundRobin(eligible(), targetConcept ? 10 : Number(limit.value));
      if (!selected.length) return;
      storeSession(key, newSession(selected, mode.value));
      refresh();
    };
    update();
    root.append(panel(null, form));
  }

  function refresh() {
    render();
    const active = root.querySelector('.infinity-result[role="status"]') ||
      root.querySelector('.infinity-question, .infinity-summary') || root.querySelector('h1');
    if (active) {
      active.tabIndex = -1;
      active.focus();
    }
  }

  function setAndRefresh(key, state) {
    storeSession(key, state);
    refresh();
  }

  function feedback(item, choice) {
    const correct = choice === item.correct;
    const heading = choice
      ? (correct ? T('Correct', 'சரி') : T('Incorrect', 'தவறு'))
      : T('Unanswered', 'விடையளிக்கவில்லை');
    const answer = item.options.find(option => option.id === item.correct);
    const used = item.options.find(option => option.id === choice);
    const out = el('div', '', 'infinity-result');
    out.append(el('p', heading));
    if (!correct && used) {
      out.append(el('p', T('Your answer', 'உங்கள் விடை')),
        item.origin === 'textbook' ? text(used) : math(used.math, false));
      if (used.feedback) out.append(text(used.feedback));
    }
    if (!correct) {
      const term = el('p', T('Correct answer', 'சரியான விடை'));
      out.append(term, item.origin === 'textbook' ? text(answer) : math(answer.math, false));
    }
    if (answer.feedback) out.append(text(answer.feedback));
    const disclosure = el('details');
    disclosure.append(el('summary', T('Worked reasoning', 'தீர்வுக்கான காரணம்')),
      ...(Array.isArray(item.solution) ? item.solution.map(text) : [text(item.solution)]));
    out.append(disclosure);
    if (item.origin === 'textbook') {
      out.append(link(T('Open textbook solution', 'பாடநூல் தீர்வைக் காண்க'), item.id));
    }
    if (item.concept && byAnyConcept.has(item.concept)) {
      out.append(link(T('Review concept', 'கருத்தை மீள்பார்க்க'), conceptHash(item.concept)));
    }
    return out;
  }

  function questionView(item, key, state, last) {
    const {mode, index, ids, selected, checked} = state;
    const choice = selected[item.id];
    const locked = mode === 'learn' && checked[item.id];
    const difficulty = item.difficulty ? ' · ' + T(...difficultyLabels[item.difficulty]) : '';
    const source = item.origin === 'textbook' ? T('Textbook', 'பாடநூல்') : T('Original practice', 'சுயமாக உருவாக்கிய பயிற்சி');
    const counter = el('p', T('Question ', 'வினா ') + (index + 1) + ' / ' + ids.length + ' · ' + source + difficulty, 'infinity-counter');
    const form = el('form');
    const fieldset = el('fieldset', '', 'infinity-fieldset');
    const legend = el('legend', '', 'infinity-question');
    legend.append(...[item.stem].flat().map(text));
    fieldset.append(legend);
    if (item.figure) {
      const figure = el('figure', '', 'question-figure');
      const image = el('img');
      image.src = releaseAsset(item.figure.src);
      image.alt = item.figure.alt[lang];
      const caption = el('figcaption');
      caption.append(text(item.figure.caption));
      figure.append(image, caption);
      fieldset.append(figure);
    }
    const options = el('div', '', 'infinity-options');
    item.options.forEach((option, i) => {
      const label = el('label', '', 'infinity-option');
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'infinity-choice';
      radio.value = option.id;
      radio.checked = choice === option.id;
      radio.disabled = Boolean(locked);
      radio.onchange = () => {
        selected[item.id] = radio.value;
        if (check) check.disabled = false;
        storeSession(key, state);
        updateCount();
      };
      label.append(radio, el('span', item.origin === 'textbook' ? String(i + 1) : String.fromCharCode(65 + i)),
        item.origin === 'textbook' ? text(option) : math(option.math, false));
      options.append(label);
    });
    fieldset.append(options);
    const actions = el('div', '', 'infinity-actions');
    let check;
    if (mode === 'learn' && !locked) {
      if (item.hint) {
        const hint = el('details');
        hint.append(el('summary', T('Hint', 'குறிப்பு')), text(item.hint));
        form.append(fieldset, hint);
      }
      check = button(T('Check answer', 'விடையைச் சரிபார்க்க'), () => {});
      check.type = 'submit';
      check.disabled = !choice;
      form.onsubmit = event => {
        event.preventDefault();
        if (!selected[item.id]) return;
        checked[item.id] = true;
        setAndRefresh(key, state);
      };
      actions.append(check);
    }
    if (!form.contains(fieldset)) form.prepend(fieldset);
    const moves = el('div', '', 'infinity-actions');
    function move(offset) {
      state.index += offset;
      setAndRefresh(key, state);
    }
    if (index > 0) moves.append(button(T('← Previous', '← முந்தையது'), () => move(-1)));
    if (!last) moves.append(button(T('Next →', 'அடுத்தது →'), () => move(1)));
    const count = el('p', '', 'infinity-counter');
    count.setAttribute('role', 'status');
    function updateCount() {
      const answered = ids.filter(id => selected[id]).length;
      count.textContent = T(answered + ' answered · ' + (ids.length - answered) + ' unanswered',
        answered + ' விடையளித்தவை · ' + (ids.length - answered) + ' விடையளிக்காதவை');
    }
    updateCount();
    const submit = el('details');
    const submitLabel = T('Finish session', 'பயிற்சியை முடிக்க');
    submit.append(el('summary', submitLabel), el('p', T(
      'Submit this session to see your score and review all answers.',
      'மதிப்பெண்ணைக் காணவும் அனைத்து விடைகளையும் மீள்பார்க்கவும் இப்பயிற்சியைச் சமர்ப்பிக்கவும்.'
    )), button(T('Submit answers', 'விடைகளைச் சமர்ப்பிக்க'), () => {
      state.finished = true;
      setAndRefresh(key, state);
    }));
    form.append(actions);
    const section = panel('', counter, form);
    if (locked) {
      const result = feedback(item, choice);
      result.setAttribute('role', 'status');
      section.append(result);
    }
    section.append(moves, count, submit);
    root.append(section);
  }

  function summary(state, byId, key) {
    const {ids, selected} = state;
    const answered = ids.filter(id => selected[id]).length;
    const missed = ids.filter(id => selected[id] !== byId.get(id).correct);
    const score = ids.length - missed.length;
    const heading = T('Session results', 'பயிற்சி முடிவுகள்');
    const section = panel(heading, el('p', T(
      score + ' correct out of ' + ids.length + ' · ' + answered + ' attempted',
      ids.length + ' வினாக்களில் ' + score + ' சரியானவை · ' + answered + ' முயன்றவை'
    )));
    section.classList.add('infinity-summary');
    const progress = new Map();
    for (const id of ids) {
      const item = byId.get(id);
      const conceptId = item.concept ?? 'textbook';
      if (!progress.has(conceptId)) progress.set(conceptId, {total: 0, correct: 0});
      const record = progress.get(conceptId);
      record.total++;
      if (selected[id] === item.correct) record.correct++;
    }
    if (progress.size > 1) {
      const areas = el('ul', '', 'infinity-review-list');
      for (const [id, result] of progress) {
        const row = el('li');
        const target = byAnyConcept.get(id);
        const label = result.correct + ' / ' + result.total + ' · ' +
          (target?.title[lang] ?? T('Textbook questions', 'பாடநூல் வினாக்கள்'));
        row.append(target ? link(label, conceptHash(id)) : el('span', label));
        areas.append(row);
      }
      section.append(areas);
    }
    const actions = el('div', '', 'infinity-actions');
    if (missed.length) actions.append(button(T('Retry missed questions', 'தவறிய வினாக்களை மீண்டும் முயல்க'), () =>
      setAndRefresh(key, newSession(missed.map(id => byId.get(id)), state.mode))));
    actions.append(button(T('New session', 'புதிய பயிற்சி'), () => {
      storeSession(key, null);
      refresh();
    }));
    section.append(actions);
    const list = el('ol', '', 'infinity-review-list');
    ids.forEach((id, index) => {
      const item = byId.get(id);
      const node = el('li');
      const detail = el('details');
      const correct = selected[id] === item.correct;
      const label = selected[id] ? (correct ? T('Correct', 'சரி') : T('Incorrect', 'தவறு')) : T('Unanswered', 'விடையளிக்கவில்லை');
      detail.append(el('summary', T('Question ', 'வினா ') + (index + 1) + ' · ' + label),
        ...[item.stem].flat().map(text), feedback(item, selected[id]));
      node.append(detail);
      list.append(node);
    });
    section.append(list);
    root.append(section);
  }

  function exceptions(items) {
    if (!items.length) return;
    const details = el('details');
    details.append(el('summary', T('Textbook questions with a source discrepancy', 'மூலத்தில் முரண்பாடுள்ள பாடநூல் வினாக்கள்')));
    const list = el('ul', '', 'infinity-review-list');
    for (const item of items) {
      const row = el('li');
      row.append(link(T('Exercise ', 'பயிற்சி ') + item.exercise + ' · ' + T('Question ', 'வினா ') + item.key, item.id));
      list.append(row);
    }
    details.append(list);
    root.append(panel('', details));
  }

  function practice(chapter, targetConcept) {
    const key = targetConcept?.id ?? String(chapter);
    const all = bank(chapter);
    const items = targetConcept ? all.items.filter(item => item.concept === targetConcept.id) : all.items;
    const byId = new Map(items.map(item => [item.id, item]));
    const heading = T('MCQ Practice', 'பலவுள் தெரிவுப் பயிற்சி');
    root.append(crumbs(chapter, targetConcept ? {label: targetConcept.title[lang], hash: conceptHash(targetConcept.id)} : null),
      el('h1', heading));
    if (!targetConcept) root.append(el('p', title(chapter), 'concept-subtitle'));
    const state = restore(key, byId);
    if (!state) {
      settings(chapter, targetConcept, items, key);
      if (!targetConcept) exceptions(all.exceptions);
    } else if (state.finished) {
      summary(state, byId, key);
    } else {
      questionView(byId.get(state.ids[state.index]), key, state, state.index === state.ids.length - 1);
    }
  }

  function renderRoute(id) {
    const lab = id.match(/^concepts-(\d{1,2})$/);
    if (lab && lessons.some(entry => entry.chapter === Number(lab[1]))) {
      concepts(Number(lab[1]));
      return true;
    }
    if (id.startsWith('concept/')) {
      const lesson = byConcept.get(id.slice(8));
      if (!lesson) return false;
      concept(lesson);
      return true;
    }
    if (id.startsWith('practice/')) {
      let key = id.slice(9);
      if (/^workshop\/([0-8])$/.test(key)) key = 'lab-' + key.split('/')[1];
      const targetConcept = byAnyConcept.get(key);
      const chapter = targetConcept?.chapter ?? (/^\d{1,2}$/.test(key) ? Number(key) : 0);
      if (chapter < 1 || chapter > 12 || (targetConcept && !assessedConcepts.has(key))) return false;
      practice(chapter, targetConcept);
      return true;
    }
    return false;
  }

  return {chapterLinks, routeEnhance, render: renderRoute};
})();
