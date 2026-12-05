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

  function journey(chapter) {
    return [...legacyConcepts, ...lessons].filter(entry => entry.chapter === chapter).map(entry => ({
      ...entry, route: conceptHash(entry.id)
    }));
  }

  function chapterLinks(chapter) {
    const section = root.querySelector('.chapter-block');
    const count = journey(chapter).length;
    const practiceCount = bank(chapter).items.length;
    const paths = el('div', '', 'hub-tiles study-paths');
    const conceptsTile = hubTile('concepts-' + chapter, BOOK_ICON, T('Concepts', 'கருத்துகள்'),
      T(count + ' concepts', count + ' கருத்துகள்'));
    const practiceTile = hubTile(route(chapter), CHECKLIST_ICON, T('MCQ Practice', 'பலவுள் தெரிவுப் பயிற்சி'),
      questionCount(practiceCount));
    conceptsTile.classList.add('study-concepts');
    practiceTile.classList.add('study-practice');
    paths.append(conceptsTile, practiceTile);
    section.querySelector('.section-links')?.remove();
    section.querySelector('h2.section').before(paths);
  }

  function routeEnhance(id) {
    const target = id.startsWith('workshop/') ? 'lab-' + id.split('/')[1] : id;
    if (!byLegacy.has(target) || !assessedConcepts.has(target)) return;
    const actions = el('div', '', 'infinity-actions');
    actions.append(link(T('Practice concept MCQs', 'கருத்தின் பலவுள் தெரிவுப் பயிற்சி'), route(null, target), 'link next'));
    root.querySelector('.concept-nav-bottom').before(actions);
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
    for (const [index, entry] of journey(chapter).entries()) {
      list.append(conceptIndexCard(entry.route, index, entry.title[lang],
        entry.sections ? T('Textbook § ', 'பாடநூல் § ') + entry.sections.join(', ') : ''));
    }
    root.append(list);
    if (chapter === 1) root.append(link(T('Interactive matrix workshop', 'ஊடாடும் அணிப் பயிற்சிக்கூடம்'), 'workshop', 'link workshop-cta'));
    if (chapter === 2) root.append(link(T('Complex number symbol guide', 'கலப்பெண் குறியீட்டு வழிகாட்டி'), 'complex-glossary', 'link workshop-cta'));
  }

  function concept(lesson) {
    const {chapter} = lesson;
    root.append(
      conceptHeading(chapter, lesson.id, lesson.title[lang]),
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
      actions.append(link(T('Practice concept MCQs', 'கருத்தின் பலவுள் தெரிவுப் பயிற்சி'), route(chapter, lesson.id), 'link next'));
    }
    actions.append(link(T('Open Exercise ', 'பயிற்சியைத் திறக்க ') + lesson.exercise, 'ex-' + lesson.exercise));
    root.append(actions, conceptNavigation(chapter, lesson.id));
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

  function sessionItems(items, limit) {
    if (limit === 'all') return items;
    const groups = new Map();
    for (const item of items) {
      const group = item.concept ?? 'textbook';
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(item);
    }
    const included = new Set();
    const size = Math.min(Number(limit), items.length);
    for (let index = 0; included.size < size; index++) {
      for (const queue of groups.values()) {
        if (queue[index]) included.add(queue[index].id);
        if (included.size === size) break;
      }
    }
    return items.filter(item => included.has(item.id));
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
          !record.ids.length || record.ids.length > items.size ||
          new Set(record.ids).size !== record.ids.length ||
          !Number.isInteger(record.index) || record.index < 0 || record.index >= record.ids.length ||
          typeof record.finished !== 'boolean' ||
          !record.selected || typeof record.selected !== 'object' || Array.isArray(record.selected) ||
          !record.checked || typeof record.checked !== 'object' || Array.isArray(record.checked)) return null;
      for (const id of record.ids) {
        const item = items.get(id);
        if (!item) return null;
        if (Object.hasOwn(record.selected, id) &&
            !item.options.some(option => option.id === record.selected[id])) return null;
        if (Object.hasOwn(record.checked, id) && (record.checked[id] !== true || !record.selected[id])) return null;
      }
      // V1 records used a positional cursor and could interleave textbook items.
      // Preserve membership, selections and checks, then display in bank order.
      const included = new Set(record.ids);
      record.ids = [...items.keys()].filter(id => included.has(id));
      sessions.set(key, record);
      return record;
    } catch {
      return null;
    }
  }

  function newSession(items, mode) {
    return {mode, ids: items.map(item => item.id), index: 0, selected: {}, checked: {}, finished: false};
  }

  function questionCount(count) {
    return T(count === 1 ? '1 question' : count + ' questions', count + ' வினாக்கள்');
  }

  function settings(chapter, targetConcept, items, key) {
    const form = el('form');
    const controls = el('div', '', 'infinity-form');
    const any = T('All', 'அனைத்தும்');
    const chapterConcepts = journey(chapter).filter(entry => assessedConcepts.has(entry.id));
    const update = () => {
      const size = eligible().length;
      const count = limit.value === 'all' ? size : Math.min(size, Number(limit.value));
      available.textContent = questionCount(count);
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
      ['learn', T('Learn', 'கற்றல்')], ['exam', T('Exam', 'தேர்வு')]
    ], update);
    const [limitLabel, limit] = select(T('Session length', 'வினாக்களின் எண்ணிக்கை'), [
      ['all', T('All questions', 'அனைத்து வினாக்கள்')], ...allowedLimits.map(n => [n, String(n)])
    ], update);
    [origin, topic, difficulty, mode, limit].forEach((control, i) => {
      control.value = preferences.get(key)?.[i] ?? control.value;
    });
    const available = el('p', '', 'infinity-counter');
    available.setAttribute('role', 'status');
    const start = el('button', T('Start practice', 'பயிற்சியைத் தொடங்குக'), 'link next');
    start.type = 'submit';
    const actions = el('div', '', 'infinity-actions');
    actions.append(start);
    controls.append(modeLabel, limitLabel);
    const filters = el('details', '', 'practice-filters');
    filters.append(el('summary', T('Filter questions', 'வினாக்களை வடிகட்டுக')));
    const filterControls = el('div', '', 'infinity-form');
    if (!targetConcept) filterControls.append(originLabel, topicLabel);
    filterControls.append(difficultyLabel);
    filters.append(filterControls);
    filters.open = Boolean(origin.value || topic.value || difficulty.value);

    function eligible() {
      return items.filter(item =>
        (!origin.value || (item.origin ?? 'original') === origin.value) &&
        (!topic.value || item.concept === topic.value) &&
        (!difficulty.value || item.difficulty === difficulty.value));
    }

    form.append(controls, filters, available, actions);
    form.onsubmit = event => {
      event.preventDefault();
      const selected = sessionItems(eligible(), limit.value);
      if (!selected.length) return;
      storeSession(key, newSession(selected, mode.value));
      refresh();
    };
    update();
    root.append(panel(null, form));
  }

  function refresh() {
    render();
    const active = root.querySelector('.infinity-summary h2, .practice-progress h2') || root.querySelector('h1');
    if (active) {
      active.tabIndex = -1;
      active.focus();
    }
  }

  function setAndRefresh(key, state) {
    storeSession(key, state);
    refresh();
  }

  function answerState(item, choice) {
    if (!choice) return T('Unanswered', 'விடையளிக்கவில்லை');
    return choice === item.correct ? T('Correct', 'சரி') : T('Incorrect', 'தவறு');
  }

  function optionContent(item, option) {
    return item.origin === 'textbook' ? text(option) : math(option.math, false);
  }

  function feedback(item, choice) {
    const answer = item.options.find(option => option.id === item.correct);
    const used = item.options.find(option => option.id === choice);
    const out = el('div', '', 'infinity-result');
    out.append(el('p', answerState(item, choice), 'visually-hidden'));
    if (used !== answer && used?.feedback) out.append(text(used.feedback));
    if (item.origin === 'textbook') {
      // The first authored quick-solution step supplies reasoning specific to the printed item.
      const [first] = [item.solution].flat();
      if (first) out.append(text(first));
    } else if (answer.feedback) {
      out.append(text(answer.feedback));
    }
    const disclosure = el('details', '', 'practice-reasoning');
    disclosure.append(el('summary', T('Worked reasoning', 'தீர்வுக்கான காரணம்')));
    whenOpened(disclosure, () => disclosure.append(...[item.solution].flat().map(text)));
    out.append(disclosure);
    if (item.origin === 'textbook') {
      out.append(link(T('Open textbook solution', 'பாடநூல் தீர்வைக் காண்க'), item.id));
    }
    if (item.concept && byAnyConcept.has(item.concept)) {
      out.append(link(T('Review concept', 'கருத்தை மீள்பார்க்க'), conceptHash(item.concept)));
    }
    return out;
  }

  function whenOpened(details, populate) {
    const onToggle = () => {
      if (!details.open) return;
      details.removeEventListener('toggle', onToggle);
      populate();
    };
    details.addEventListener('toggle', onToggle);
  }

  function optionStates(options, item, choice) {
    for (const label of options.children) {
      const radio = label.querySelector('input');
      radio.disabled = true;
      const correct = radio.value === item.correct;
      if (!correct && radio.value !== choice) continue;
      label.classList.add(correct ? 'is-correct' : 'is-incorrect');
      const badge = el('span', '', 'option-state');
      const icon = el('span', correct ? '✓' : '×');
      icon.setAttribute('aria-hidden', 'true');
      badge.append(icon, document.createTextNode(correct ? T('Correct', 'சரி') : T('Incorrect', 'தவறு')));
      label.append(badge);
    }
  }

  function questionView(item, index, state, onSelect, onCheck) {
    const choice = state.selected[item.id];
    const difficulty = item.difficulty ? ' · ' + T(...difficultyLabels[item.difficulty]) : '';
    const source = item.origin === 'textbook' ? T('Textbook', 'பாடநூல்') : T('Original practice', 'சுயமாக உருவாக்கிய பயிற்சி');
    const fieldset = el('fieldset', '', 'infinity-fieldset');
    const legend = el('legend', '', 'infinity-question');
    const heading = el('span', T('Question ', 'வினா ') + (index + 1), 'practice-question-number');
    heading.tabIndex = -1;
    legend.append(heading);
    if (!state.finished) legend.append(el('span', source + difficulty, 'practice-question-meta'));
    fieldset.append(legend);
    const stem = el('div', '', 'practice-stem');
    stem.id = 'stem-' + item.id;
    stem.append(...[item.stem].flat().map(text));
    fieldset.setAttribute('aria-describedby', stem.id);
    fieldset.append(stem);
    if (item.figure) {
      const figure = el('figure', '', 'question-figure');
      const image = el('img');
      image.src = releaseAsset(item.figure.src);
      image.alt = item.figure.alt[lang];
      image.loading = 'lazy';
      const caption = el('figcaption');
      caption.append(text(item.figure.caption));
      figure.append(image, caption);
      fieldset.append(figure);
    }
    const options = el('div', '', 'infinity-options');
    const check = onCheck && button(T('Check answer', 'விடையைச் சரிபார்க்க'), () => {
      if (state.checked[item.id] || !state.selected[item.id]) return;
      onCheck(item.id);
      reveal();
    });
    item.options.forEach((option, i) => {
      const label = el('label', '', 'infinity-option');
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'choice-' + item.id;
      radio.value = option.id;
      radio.checked = choice === option.id;
      radio.onchange = () => {
        if (check) check.disabled = false;
        onSelect(item.id, radio.value);
      };
      const content = el('span', '', 'option-content');
      const rendered = optionContent(item, option);
      // A textbook option can contain a display equation or prose blocks.
      if (item.origin === 'textbook') {
        rendered.classList.add('option-content');
        label.append(radio, el('span', String(i + 1)), rendered);
      } else {
        content.append(rendered);
        label.append(radio, el('span', String.fromCharCode(65 + i)), content);
      }
      options.append(label);
    });
    fieldset.append(options);
    const section = panel('', fieldset);
    section.classList.add('practice-question');
    section.dataset.questionId = item.id;
    const announcement = el('span', '', 'visually-hidden');
    if (!state.finished) {
      announcement.setAttribute('role', 'status');
      fieldset.append(announcement);
    }
    if (check) {
      if (item.hint) {
        const hint = el('details', '', 'practice-hint');
        hint.append(el('summary', T('Hint', 'குறிப்பு')));
        whenOpened(hint, () => hint.append(text(item.hint)));
        section.append(hint);
      }
      check.disabled = !choice;
      section.append(check);
    }

    function reveal() {
      const selected = state.selected[item.id];
      optionStates(options, item, selected);
      if (check) check.setAttribute('aria-disabled', 'true');
      announcement.textContent = answerState(item, selected);
      section.append(feedback(item, selected));
    }
    if (state.finished || (check && state.checked[item.id])) reveal();
    return section;
  }

  function practicePage(state, byId, key) {
    const updateSession = () => storeSession(key, state);
    const finish = () => {
      state.finished = true;
      setAndRefresh(key, state);
    };
    const finishButton = () => button(T('Finish Practice', 'பயிற்சியை முடிக்க'), finish);
    const jump = el('details', '', 'practice-jump');
    jump.append(el('summary', T('Go to question', 'வினாவிற்குச் செல்ல')));
    const jumpLinks = el('div', '', 'practice-jump-links');
    jump.append(jumpLinks);
    const progress = el('p', '', 'infinity-counter');
    progress.setAttribute('role', 'status');
    const meters = new Map();
    const bar = el('div', '', 'practice-progress');
    const copy = el('div');
    copy.append(el('h2', state.mode === 'learn' ? T('Learn', 'கற்றல்') : T('Exam', 'தேர்வு')), progress);
    bar.append(copy, finishButton());
    root.append(panel('', bar, jump));

    function updateCount() {
      const answered = state.ids.filter(id => state.selected[id]).length;
      progress.textContent = T(answered + ' of ' + state.ids.length + ' answered',
        state.ids.length + ' வினாக்களில் ' + answered + ' விடையளித்தவை');
    }

    function selectAnswer(id, value) {
      state.selected[id] = value;
      updateSession();
      meters.get(id)(true);
      updateCount();
    }

    function checkAnswer(id) {
      state.checked[id] = true;
      updateSession();
    }

    const list = el('div', '', 'practice-questions');
    for (const [index, id] of state.ids.entries()) {
      const question = questionView(byId.get(id), index, state, selectAnswer, state.mode === 'learn' ? checkAnswer : null);
      const go = button(String(index + 1), () => {
        const target = question.querySelector('.practice-question-number');
        target.focus({preventScroll: true});
        target.scrollIntoView({block: 'start'});
      });
      const setJumpState = answered => {
        go.classList.toggle('is-answered', answered);
        go.setAttribute('aria-label', T('Question ', 'வினா ') + (index + 1) + (answered
          ? T(' · answered', ' · விடையளிக்கப்பட்டது') : ''));
      };
      meters.set(id, setJumpState);
      setJumpState(Boolean(state.selected[id]));
      jumpLinks.append(go);
      list.append(question);
    }
    updateCount();
    root.append(list, finishButton());
  }

  function summary(state, byId, key) {
    const {ids, selected} = state;
    const answered = ids.filter(id => selected[id]).length;
    const missed = ids.filter(id => selected[id] !== byId.get(id).correct);
    const score = ids.length - missed.length;
    const heading = T('Session results', 'பயிற்சி முடிவுகள்');
    const section = panel(heading, el('p', T(
      'Score ' + score + ' / ' + ids.length,
      'மதிப்பெண் ' + score + ' / ' + ids.length
    )), el('p', T(
      score + ' correct · ' + (answered - score) + ' incorrect · ' + (ids.length - answered) + ' unanswered',
      score + ' சரி · ' + (answered - score) + ' தவறு · ' + (ids.length - answered) + ' விடையளிக்காதவை'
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
    actions.append(button(T('Start new practice', 'புதிய பயிற்சியைத் தொடங்குக'), () => {
      storeSession(key, null);
      refresh();
    }));
    section.append(actions);
    const list = el('ol', '', 'infinity-review-list');
    ids.forEach((id, index) => {
      const item = byId.get(id);
      const node = el('li');
      const detail = el('details');
      detail.dataset.reviewId = id;
      detail.append(el('summary', T('Question ', 'வினா ') + (index + 1) + ' · ' + answerState(item, selected[id])));
      whenOpened(detail, () => detail.append(questionView(item, index, state)));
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
      practicePage(state, byId, key);
    }
  }

  function renderRoute(id) {
    if (id === 'labs' || id === 'complex-labs') {
      root.dataset.route = id;
      concepts(id === 'labs' ? 1 : 2);
      return true;
    }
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

  return {chapterLinks, journey, routeEnhance, render: renderRoute};
})();
