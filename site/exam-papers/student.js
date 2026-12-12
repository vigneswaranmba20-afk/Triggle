(() => {
'use strict';

const copy = window.TriggleExamCopy;
const pdf = window.EPExamPdf;

const $ = id => document.getElementById(id);
const content = $('epContent');
const resources = new Map();
const requests = new Map();
const catalogue = {
  get papers() { return isGrade12() ? resources.get('g12/manifest')?.papers : resources.get('papers'); },
  get practice() { const pack = resources.get(practiceKey()); return pack?.index ? pack : null; },
  failed: new Set(),
};
const positions = new Map();
// The deployment mode controls how bare legacy links are interpreted.
// Explicit public links still address the published catalogue, separately
// from the authenticated reviewer reader.
const publicByDefault = document.documentElement.dataset.examMode === 'public';
const isGrade12 = () => route.grade === '12' && route.mode === 'public';
const isOverview = () => (route.grade === '10' || isGrade12()) &&
  ['papers', 'chapters'].includes(route.view) && !route.paper && !route.chapter && !route.question;
const examClass = () => isGrade12() ? t.class12 : t.class10;
const G12_PROGRESS = 'triggle-exam-g12-progress-v1';
const SUPPLEMENTARY_SESSION = '20[0-9]{2}-(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)-supp';
const SUPPLEMENTARY_ROUTE = new RegExp(`^${SUPPLEMENTARY_SESSION}$`);
const SUPPLEMENTARY_QUESTION = new RegExp(`^tn-dge-g(10|12)-(${SUPPLEMENTARY_SESSION})-maths-q[0-9]{2}(?:-[ab])?$`);
const G12_MAIN_QUESTION = /^tn-dge-g12-(20(?:22-may|2[3-6]-mar))-maths-q\d{2}(?:-[ab])?$/;

function questionSession(id, grade) {
  const supplementary = SUPPLEMENTARY_QUESTION.exec(id);
  if (supplementary?.[1] === grade) return supplementary[2];
  return grade === '12' ? G12_MAIN_QUESTION.exec(id)?.[1]
    : /^tn-g10-(20(?:2[2-6]))-q\d{2}[ab]?$/.exec(id)?.[1];
}
function updateFormulaAccess(target) {
  const needsScroll = target.clientWidth && target.scrollWidth > target.clientWidth + 1;
  if (isGrade12() && needsScroll && target.closest('.ep-preview')) {
    const fallback = el('span', null, 'ep-preview-fallback');
    const value = target.dataset.mathFallback || '';
    for (const part of value.split(/(?<=[=+,;−×≤≥])/u)) fallback.append(part, el('wbr'));
    formulaObserver.unobserve(target);
    target.replaceWith(fallback);
    return;
  }
  if (needsScroll && !target.closest('a')) {
    target.tabIndex = 0;
    target.setAttribute('role', 'group');
    target.setAttribute('aria-label', copy[lang].scrollMath);
  } else {
    for (const attribute of ['tabindex', 'role', 'aria-label']) target.removeAttribute(attribute);
  }
}

function refreshFormulaAccess() {
  content.querySelectorAll('.triggle-tex').forEach(updateFormulaAccess);
}

const formulaObserver = new ResizeObserver(entries => {
  for (const { target } of entries) updateFormulaAccess(target);
});
document.fonts?.addEventListener('loadingdone', refreshFormulaAccess);

const pendingPreviews = new Set();
let previewTimer = 0;
function hydratePreview() {
  previewTimer = 0;
  const target = pendingPreviews.values().next().value;
  if (!target) return;
  pendingPreviews.delete(target);
  if (target.isConnected) {
    const prompt = catalogue.practice.prompts[target.closest('[data-exam-id]').dataset.examId];
    const preview = promptBody(prompt, 'ep-preview');
    preview.setAttribute('aria-hidden', 'true');
    previewObserver.unobserve(target);
    target.replaceWith(preview);
    for (const formula of preview.querySelectorAll('.triggle-tex')) formulaObserver.observe(formula);
  }
  if (pendingPreviews.size) schedulePreview();
}

function schedulePreview() {
  if (!previewTimer) {
    // First paint the readable source fallback, then typeset visible cards one at a time.
    previewTimer = requestAnimationFrame(() => { previewTimer = setTimeout(hydratePreview, 0); });
  }
}

const previewObserver = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting && target.isConnected) pendingPreviews.add(target);
    else pendingPreviews.delete(target);
  }
  if (pendingPreviews.size) schedulePreview();
});
const archive = 'https://apply1.tndge.org/dge-notification/questbank';
const nativeApp = document.documentElement.dataset.androidBundled === '1' ||
  Boolean(window.Capacitor?.isNativePlatform?.());

let route = readRoute();
let lang = route.lang || preferredLanguage();
let t = copy[lang];
let loadSequence = 0;
let slow = false;
let backPending = false;

function preferredLanguage() {
  try {
    return ['ta', '"ta"'].includes(localStorage.getItem('triggle-language')) ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

function readRoute(url = location.href) {
  const { searchParams: params, hash } = new URL(url);
  const legacyPractice = ['periodic-checks', 'principal-square-root', 'external-tangents', 'die-and-coin'];
  const grade = params.get('class') || (questionSession(params.get('question'), '12') ? '12' : '10');
  return {
    lang: Object.hasOwn(copy, params.get('lang')) ? params.get('lang') : '',
    grade,
    mode: params.get('mode') || (publicByDefault && grade === '12' ? 'public' : ''),
    view: params.get('view') || (params.get('chapter') || hash === '#epIntelligence' || legacyPractice.includes(hash.slice(1)) ? 'chapters' : 'papers'),
    chapter: params.get('chapter') || '',
    paper: params.get('paper') || '',
    question: params.get('question') || (legacyPractice.includes(hash.slice(1)) ? hash.slice(1) : ''),
    marks: params.get('marks') || '',
    year: params.get('year') || '',
    difficulty: params.get('class') === '12' ? params.get('difficulty') || '' : '',
    answerParam: params.get('answer'),
    answer: params.get('answer') === '1',
  };
}

function href(state = {}, locale = lang) {
  const params = new URLSearchParams({ lang: locale, ...(isGrade12() ? { class: '12', mode: 'public' } : {}) });
  for (const [key, value] of Object.entries(state)) if (value) params.set(key, value);
  return '?' + params;
}

const pathState = () => ({
  class: route.grade === '10' ? '' : route.grade,
  mode: route.mode,
  view: route.view === 'papers' ? '' : route.view,
  chapter: route.chapter, paper: route.paper, question: route.question,
  marks: route.marks, year: route.year, difficulty: route.difficulty,
  answer: isGrade12()
    ? (route.answerParam === '0' ? '0' : route.answerParam === '1' ? '1' : '')
    : (route.answer ? '1' : ''),
});
const routeKey = (url = location.href) => {
  const state = readRoute(url);
  // Legacy year-only URLs and canonical session URLs refer to the same main paper.
  // Keep their history identity equal so returning to a question list restores focus.
  const papers = state.grade === '12' ? resources.get('g12/manifest')?.papers : resources.get('papers');
  const mainPaper = papers?.find(paper => !isSupplementary(paper) && String(paper.year) === state.paper);
  const session = mainPaper ? paperId(mainPaper) : state.paper;
  return JSON.stringify([state.grade, state.mode, state.view, state.chapter, session, state.question, state.marks, state.year, state.difficulty]);
};

function el(tag, value, cls) {
  const node = document.createElement(tag);
  if (value != null) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}

function titled(tag, label, ...children) {
  const section = el(tag);
  section.append(el('h2', label), ...children);
  return section;
}

function icon(name, chapter = false) {
  const node = el('span', null, chapter ? 'ver-emblem' : 'ep-icon');
  node.innerHTML = chapter ? window.TriggleGlyph?.chapter(name) || '' : window.TriggleGlyph?.icon(name) || '';
  return node;
}

function link(label, url, cls) {
  const anchor = el('a', label, cls);
  anchor.href = url;
  return anchor;
}

function internal(label, state, cls = 'ep-button', back = false) {
  const anchor = link(label, href(state), cls);
  anchor.dataset.examRoute = '';
  if (back) anchor.dataset.examBack = '';
  return anchor;
}

function external(label, url, cls) {
  const anchor = link(label, url, cls);
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.setAttribute('aria-label', `${label} (${t.newTab})`);
  return anchor;
}

function equation(formula, display = false) {
  const node = el(display ? 'div' : 'span', null, display ? 'ep-equation' : 'ep-inline-math');
  if (window.TriggleNotation) node.innerHTML = window.TriggleNotation.render({ ...formula, display });
  else node.textContent = formula.fallback;
  return node;
}

const paperId = paper => paper.id.replace(/^tn-dge-g(?:10|12)-/, '').replace(/-maths$/, '');
const isSupplementary = paper => paper.session.code.toLowerCase().endsWith('-supp');
const paperPackId = paper => isGrade12() || isSupplementary(paper) ? paperId(paper) : String(paper.year);
const paperLabel = paper => isSupplementary(paper) ? `${paper.session[lang]} · ${t.supplementary}` : paper.session[lang];
const sortPapers = papers => [...papers].sort((a, b) => b.year - a.year ||
  Number(isSupplementary(a)) - Number(isSupplementary(b)));
const officialQuestions = () => catalogue.practice?.index.questions || [];
const contentFor = q => catalogue.practice?.prompts[q.id];
const availability = new WeakMap();
function hasWorked(q) {
  if (isGrade12()) return Boolean(catalogue.practice?.index.solutions[q.id]);
  if (!availability.has(q)) availability.set(q, window.EPPractice.hasWorked(q, contentFor(q), catalogue.practice.index.solutions[q.id]));
  return availability.get(q);
}
const questionOrder = new Intl.Collator('en', { numeric: true });
const ordered = (rows, newest = false) => [...rows].sort((a, b) => (newest ? b.year - a.year : a.year - b.year) ||
  questionOrder.compare(a.number, b.number));
const selectedPaper = id => catalogue.papers?.find(p =>
  paperId(p) === String(id) || (!isSupplementary(p) && String(p.year) === String(id)));
const questionPaper = q => selectedPaper(questionSession(q.id, route.grade));
const paperState = paper => ({ paper: paperId(paper) });
const difficultyOf = q => Object.hasOwn(window.TriggleGrade12ExamLevels || {}, q.id)
  ? window.TriggleGrade12ExamLevels[q.id]
  : window.TriggleGrade12Question.level(q.difficulty);
const questionState = (q, paper) => ({ ...paperState(paper), question: q.id });
const pdfHref = (paper, page) => pdf.href(paper, page);
const inPaper = paper => officialQuestions().filter(q => questionPaper(q) === paper);
const availableInPaper = paper => ordered(inPaper(paper).filter(hasWorked));
const options = () => lang === 'ta' ? ['அ', 'ஆ', 'இ', 'ஈ'] : ['a', 'b', 'c', 'd'];

function title(label) {
  const heading = $('epHeading');
  heading.replaceChildren(label);
  document.title = `${label} — Samacheer Maths`;
}

function renderShell(crumbs = []) {
  const overview = isOverview();
  document.documentElement.lang = lang;
  document.body.classList.toggle('lang-ta', lang === 'ta');
  document.body.classList.toggle('ep-grade10', route.grade === '10' || isGrade12());
  document.body.classList.toggle('ep-editorial', overview);
  document.body.classList.toggle('ep-editorial-papers', overview && route.view === 'papers');
  $('epSkip').textContent = t.skip;
  $('epHomeLabel').textContent = t.home;
  $('epHomeLink').href = `../index.html?lang=${lang}`;
  $('epHomeLink').setAttribute('aria-label', t.home);
  $('epLanguages').setAttribute('aria-label', t.language);

  for (const [id, locale] of [['epLangEn', 'en'], ['epLangTa', 'ta']]) {
    $(id).setAttribute('aria-pressed', String(lang === locale));
    $(id).classList.toggle('active', lang === locale);
  }
  const foot = $('epTabG12');
  foot.textContent = publicByDefault ? t.class12 : t.class12Access;
  foot.href = href({ class: '12', mode: publicByDefault ? 'public' : '' });
  foot.dataset.examRoute = '';
  foot.hidden = route.grade === '12' || nativeApp || (overview && publicByDefault);

  const list = el('ol');
  for (const [label, state] of overview ? [] : crumbs) {
    const item = el('li');
    if (isGrade12() && label === t.class12) {
      item.append(link(label, `../g12-preview/?lang=${lang}`, 'ep-crumb-link'));
    } else if (label === t.class10) {
      item.append(link(label, `../index.html?class=10&browse=chapters&lang=${lang}`, 'ep-crumb-link'));
    } else if (state) {
      item.append(internal(label, state, 'ep-crumb-link', true));
    } else {
      item.append(el('span', label));
    }
    list.append(item);
  }
  const breadcrumb = $('epCrumbs');
  breadcrumb.hidden = !list.childElementCount;
  breadcrumb.setAttribute('aria-label', t.breadcrumb);
  breadcrumb.replaceChildren(list);
}

function setPage(label, body, crumbs = [[route.grade === '12' ? t.class12 : t.class10]]) {
  title(isOverview() && route.view === 'papers' ? t.paperHeadings[route.grade] : label);
  renderShell(crumbs);
  formulaObserver.disconnect();
  previewObserver.disconnect();
  pendingPreviews.clear();
  content.replaceChildren(...body);
  for (const preview of content.querySelectorAll('[data-pending-preview]')) previewObserver.observe(preview);
  for (const formula of content.querySelectorAll('.triggle-tex')) formulaObserver.observe(formula);
}

function message(text, { retry = false, loading = false } = {}) {
  const box = el('div', null, 'ep-message');
  const status = el('p', text);
  if (loading || retry) status.setAttribute('role', loading ? 'status' : 'alert');
  box.append(status);
  if (retry) {
    const button = el('button', t.retry, 'ep-button');
    button.type = 'button';
    button.addEventListener('click', async () => {
      await load();
      ($('epContent').querySelector('button') || $('epHeading')).focus();
    });
    box.append(button);
  }
  return box;
}

function archiveLink() {
  return external(t.paperBank, archive, 'ep-text-link');
}

function pdfLink(paper, page, short = false) {
  const download = page == null;
  const label = download ? t.download : t.openPdf;
  const action = download ? link(short ? 'PDF' : label, pdfHref(paper), 'ep-text-link')
    : external(label, pdfHref(paper, page), 'ep-text-link');
  if (download) action.download = pdf.filename(paper);
  action.setAttribute('aria-label', `${label} · ${paperLabel(paper)}${download ? '' : ` (${t.newTab})`}`);
  return action;
}

function paperInfo(paper) {
  const box = el('div', null, 'ep-paper-info');
  box.append(el('p', paper.examination[lang]), el('p', `${t.paperMedium} · ${paper.language[lang]}`));
  return box;
}

function saveGrade12Progress() {
  try { localStorage.setItem(G12_PROGRESS, href(pathState())); } catch { /* URL remains shareable. */ }
}

function answerKeyEntry(paper) {
  const keys = paper?.answerKey;
  if (!keys || typeof keys !== 'object') return null;
  const medium = [lang, 'en', 'ta'].find(key => keys[key]);
  const entry = keys[medium];
  if (!entry || typeof entry.url !== 'string' || !/^https:\/\//.test(entry.url) || !entry.publisher) return null;
  return { ...entry, medium: entry.medium || medium };
}

function answerKeyLink(paper, compact = false) {
  const entry = answerKeyEntry(paper);
  if (!entry) return null;
  const mirror = entry.sourceType === 'public-mirror';
  const meta = mirror ? `${entry.publisher} · ${t.keyMirror}`
    : entry.official ? `${t.officialKey} · ${entry.publisher}` : entry.publisher;
  const label = entry.medium !== lang ? `${t.answerKey} · ${t.keyLanguages[entry.medium]}` : t.answerKey;
  const action = external('', entry.url, compact ? 'ep-card-action ep-card-key' : 'ep-text-link ep-detail-key');
  action.dataset.answerKey = '';
  if (entry.official && !mirror) action.dataset.answerKeyOfficial = 'true';
  action.append(el('span', label, 'ep-card-key-label'), el('span', meta, 'ep-card-key-meta'));
  action.setAttribute('aria-label', `${label} (${meta}) · ${paperLabel(paper)} (${t.newTab})`);
  if (entry.numberingGuide) action.setAttribute('aria-describedby', `key-note-${paper.id}-${compact ? 'card' : 'detail'}`);
  return action;
}

function answerKeyGuide(paper, compact = false) {
  const guide = answerKeyEntry(paper)?.numberingGuide;
  if (!guide || !guide.independent || !/^\.\/guides\/[a-z0-9-]+\.pdf$/.test(guide.url)) return null;
  const box = el('div', null, 'ep-key-help');
  const action = external('', guide.url, compact ? 'ep-card-action ep-card-key' : 'ep-text-link ep-detail-key');
  action.dataset.answerKeyGuide = '';
  action.append(el('span', t.keyNumberingGuide, 'ep-card-key-label'), el('span', t.keyIndependent, 'ep-card-key-meta'));
  action.setAttribute('aria-label', `${t.keyNumberingGuide} · ${t.keyIndependent} (${t.newTab})`);
  const note = el('p', guide.note[lang] || guide.note.en, 'ep-key-note');
  note.id = `key-note-${paper.id}-${compact ? 'card' : 'detail'}`;
  note.dataset.answerKeyNote = '';
  box.append(action, note);
  return box;
}

function paperCard(paper) {
  const card = el('li', null, 'ep-card');
  card.dataset.year = paper.year;
  const session = paper.session[lang];
  const year = String(paper.year);
  const heading = el('h2', null, 'ep-card-date');
  if (session.endsWith(` ${year}`)) {
    heading.append(el('span', session.slice(0, -(year.length + 1)), 'ep-card-month'), ' ',
      el('span', year, 'ep-card-year'));
  } else {
    heading.append(el('span', session, 'ep-card-year'));
  }
  if (isSupplementary(paper)) heading.append(el('small', t.supplementary, 'ep-card-month'));
  const download = pdfLink(paper, null, true);
  download.className = 'ep-card-action ep-card-pdf';
  download.prepend(icon('download'));
  const actions = el('div', null, 'ep-card-actions');
  actions.append(download);
  const keyLink = answerKeyLink(paper, true);
  if (keyLink) actions.append(keyLink);
  const guide = answerKeyGuide(paper, true);
  if (guide) actions.append(guide);
  card.append(heading, actions);
  return card;
}

function papersPage() {
  const grid = el('ul', null, 'ep-paper-grid');
  grid.setAttribute('role', 'list');
  grid.append(...catalogue.papers.map(paperCard));
  setPage(isGrade12() ? t.g12.heading : t.heading, [grid, archiveLink()]);
}

function grade12QuestionHeading(q) {
  const number = el('span', t.question(q.number));
  return window.TriggleGrade12Question.heading(q.chapter, number, difficultyOf(q), lang);
}

function questionDifficulty(q) {
  const level = q.difficulty;
  if (isGrade12() || !level || !Object.hasOwn(t.difficulty, level)) return null;
  const tag = el('span', t.difficulty[level], `ep-difficulty ep-difficulty-${level}`);
  tag.setAttribute('aria-label', `${t.estimatedDifficulty} — ${tag.textContent}`);
  return tag;
}

function questionMetadata(q, session) {
  const metadata = el('span', null, 'ep-meta ep-muted');
  metadata.append(el('span', session));
  if (!isGrade12()) metadata.append(el('span', t.question(q.number)));
  metadata.append(el('span', t.marks(q.marks)));
  if (isGrade12() && (q.requirement === 'choose_one_alternative' || (q.requirement === 'compulsory' && q.marks > 1))) {
    metadata.append(el('span', t.g12.requirement[q.requirement]));
  }
  const difficulty = questionDifficulty(q);
  if (difficulty) metadata.append(difficulty);
  return metadata;
}

function questionList(rows, paper) {
  const list = el('ul', null, 'ep-question-list');
  for (const q of rows) {
    const item = el('li');
    const anchor = internal('', questionState(q, paper), 'ep-question-link');
    anchor.dataset.examId = q.id;
    const prompt = contentFor(q);
    const session = paperLabel(paper || questionPaper(q));
    const task = prompt?.[lang]
      ? prompt[lang].replace(/\{\{(\d+)\}\}/g, (_, offset) => prompt.notation[Number(offset)].fallback)
      : t.pdfTask(q.number);
    const metadata = questionMetadata(q, session);
    const header = isGrade12() ? grade12QuestionHeading(q) : null;
    if (header) anchor.append(header);
    if (prompt?.[lang]) {
      const preview = el('span', task, 'ep-preview');
      if (prompt.notation?.length) preview.dataset.pendingPreview = '';
      anchor.setAttribute('aria-label', [task, ...(header ? [t.question(q.number), window.TriggleGrade12Question.label(difficultyOf(q), lang)].filter(Boolean) : []), ...Array.from(metadata.children, node =>
        node.getAttribute('aria-label') || node.textContent)].join(' · '));
      anchor.append(preview);
    } else if (isGrade12()) {
      const status = hasWorked(q)
        ? (q.answerStatus === 'published_conditional' ? t.g12.conditionalWorked : t.worked)
        : t.pdfOnly;
      metadata.append(el('span', status));
      anchor.append(el('span', task, 'ep-preview'));
      anchor.setAttribute('aria-label', [task, ...(header ? [t.question(q.number), window.TriggleGrade12Question.label(difficultyOf(q), lang)].filter(Boolean) : []), ...Array.from(metadata.children, node =>
        node.getAttribute('aria-label') || node.textContent)].join(' · '));
    }
    anchor.append(metadata, icon('next'));
    item.append(anchor);
    list.append(item);
  }
  return list;
}

function pdfLocators(questions, paper) {
  const details = el('details', null, 'ep-details');
  details.append(el('summary', t.paperIndex), el('p', t.paperIndexNote));
  const list = el('ul', null, 'ep-locators');
  for (const q of questions) {
    const item = el('li');
    item.append(external(t.question(q.number), pdfHref(paper, q.pdfPage), 'ep-text-link'));
    list.append(item);
  }
  details.append(list);
  return details;
}

function paperPage(paper) {
  const grade12 = isGrade12();
  const questions = grade12 ? ordered(inPaper(paper)) : availableInPaper(paper);
  const header = el('details', null, 'ep-details ep-paper-detail');
  if (paper.pdfOnly) header.open = true;
  header.append(el('summary', t.paperDetails), paperInfo(paper),
    el('p', `${t.marks(paper.marks)} · ${paper.durationLabel[lang]}`),
    el('p', grade12 ? t.g12.structure : t.g10Structure));
  if (grade12 && paper.paperCode) {
    header.append(el('p', t.paperCode(paper.paperCode, paper.series), 'ep-muted'));
  }
  const detailActions = el('div', null, 'ep-detail-actions');
  detailActions.append(pdfLink(paper));
  const detailKey = answerKeyLink(paper);
  if (detailKey) detailActions.append(detailKey);
  const detailGuide = answerKeyGuide(paper);
  if (detailGuide) detailActions.append(detailGuide);
  header.append(el('p', t.mathsPages(pdf.pages(paper))), detailActions);
  if (grade12) {
    header.append(el('p', t.g12.online, 'ep-muted'), el('p', t.save, 'ep-download-help'));
  }
  header.append(el('p', t.attribution, 'ep-muted'));
  if (grade12) {
    if (paper.pdfOnly || !questions.length) {
      setPage(paperLabel(paper), [header, message(`${t.none}. ${t.paperOnly}`), internal(t.allPapers, {}, 'ep-text-link', true)],
        [[examClass()], [t.allPapers, {}]]);
      return;
    }
    const index = titled('section', t.questionIndex, el('p', t.g12.count(paper.total, paper.tasks, paper.worked), 'ep-muted'),
      questionList(questions, paper));
    setPage(paperLabel(paper), [header, index, el('p', t.difficultyDescription, 'ep-muted'), internal(t.allPapers, {}, 'ep-text-link', true)],
      [[examClass()], [t.allPapers, {}]]);
    return;
  }
  const body = [];
  if (catalogue.practice) {
    if (questions.length) {
      body.push(titled('section', t.questionIndex, el('p', t.results(questions.length), 'ep-muted'), questionList(questions, paper)));
    }
    else body.push(message(`${t.none}. ${t.paperOnly}`));
    const others = ordered(inPaper(paper).filter(q => !hasWorked(q)));
    if (others.length) body.push(pdfLocators(others, paper));
  } else {
    body.push(practiceLoading());
  }
  body.unshift(header);
  body.push(internal(t.allPapers, {}, 'ep-text-link', true));
  setPage(paperLabel(paper), body, [[examClass()], [t.allPapers, {}]]);
}

function promptBody(prompt, cls) {
  const body = el('span', null, cls);
  const parts = prompt[lang].split(/\{\{(\d+)\}\}/);
  for (const [index, text] of parts.entries()) {
    body.append(index % 2 ? equation(prompt.notation[Number(text)]) : text);
  }
  return body;
}

function figureControl(data, inQuestion = false) {
  const figure = el('details', null, 'ep-details ep-figure');
  const image = el('img');
  image.src = data.path || data.file;
  image.alt = (data.description || data.alt)[lang];
  if (!inQuestion) image.loading = 'lazy';
  const summary = el('summary', t.figureTitle);
  summary.append(icon('figure'));
  const caption = el('p', data.caption?.[lang] || image.alt, 'ep-muted');
  figure.open = inQuestion;
  const frame = el('div', null, 'ep-figure-frame');
  frame.append(image);
  figure.append(summary, frame, caption);
  const scale = el('button', t.enlargeFigure, 'ep-button ep-figure-scale');
  scale.type = 'button';
  scale.addEventListener('click', () => {
    const enlarged = frame.classList.toggle('ep-figure-enlarged');
    frame.tabIndex = enlarged ? 0 : -1;
    frame.setAttribute('role', 'region');
    frame.setAttribute('aria-label', t.figureTitle);
    scale.textContent = enlarged ? t.fitFigure : t.enlargeFigure;
    if (!enlarged) frame.scrollLeft = 0;
  });
  figure.append(scale);
  return figure;
}

function dataTable(data) {
  const frame = el('div', null, 'ep-data-table');
  frame.tabIndex = 0;
  frame.setAttribute('role', 'region');
  frame.setAttribute('aria-label', data.caption?.[lang] || t.tableTitle);
  const table = el('table');
  if (data.caption) table.append(el('caption', data.caption[lang]));
  if (data.headings) {
    const row = table.createTHead().insertRow();
    for (const label of data.headings[lang]) {
      const th = el('th', label);
      th.scope = 'col';
      row.append(th);
    }
  }
  const body = table.createTBody();
  for (const values of data.rows) {
    const row = body.insertRow();
    for (const [index, value] of values.entries()) {
      const rowHeader = !data.headings && index === 0;
      const formula = Boolean(value?.latex);
      const cell = el(rowHeader ? 'th' : 'td', formula ? null : value?.[lang] ?? value);
      if (formula) cell.append(equation(value));
      if (rowHeader) cell.scope = 'row';
      row.append(cell);
    }
  }
  frame.append(table);
  return frame;
}

function renderPrompt(prompt) {
  const block = el('div', null, 'ep-question-text');
  block.append(promptBody(prompt, 'ep-prompt'));
  if (prompt.table) block.append(dataTable(prompt.table));
  if (prompt.figure) block.append(figureControl(prompt.figure, true));
  if (prompt.options) {
    const list = el('ul', null, 'ep-options');
    for (const [index, option] of prompt.options.entries()) {
      const row = el('li', `(${options()[index]}) `);
      row.append(
        option.latex ? equation(option)
          : typeof option === 'string' ? option
          : option.notation ? promptBody(option)
          : option[lang]
      );
      list.append(row);
    }
    block.append(list);
  }
  return block;
}

function solutionSteps(items) {
  const steps = el('ol');
  for (const step of items) {
    const item = el('li', step.text[lang]);
    if (step.math) item.append(equation(step.math, true));
    steps.append(item);
  }
  return steps;
}

function deeperSolution(steps, prerequisite) {
  const details = el('details', null, 'ep-details ep-deeper');
  const summary = el('summary', t.deep);
  const close = el('button', t.closeDeep, 'ep-button');
  close.type = 'button';
  let position = null;
  summary.addEventListener('click', () => { if (!details.open) position = window.scrollY; });
  details.addEventListener('toggle', () => { if (details.open) refreshFormulaAccess(); });
  close.addEventListener('click', () => {
    details.open = false;
    summary.focus({ preventScroll: true });
    if (position != null) window.scrollTo(0, position);
    else summary.scrollIntoView({ block: 'nearest' });
  });
  details.append(summary, solutionSteps(steps));
  if (prerequisite) {
    const destination = new URL(prerequisite.path, location.href);
    destination.searchParams.set('lang', lang);
    details.append(el('p', t.relatedConcept, 'ep-muted'), link(prerequisite.title[lang], destination.href, 'ep-text-link'));
  }
  details.append(close);
  return details;
}

function solutionPanel(solution, correctOption) {
  const grade12 = isGrade12();
  let expanded = grade12 ? route.answerParam !== '0' : route.answer;
  const section = el('section', null, 'ep-solution');
  section.id = 'epSolution';
  section.hidden = !expanded;
  const answer = el('div', null, 'ep-final');
  answer.append(el('h3', correctOption == null ? t.answer : `${t.answer} (${options()[correctOption]})`),
    solution.answer.latex ? equation(solution.answer, true) : el('p', solution.answer[lang]));
  section.append(el('h2', grade12 ? t.solution : t.quick));
  if (grade12) {
    const isDraft = Boolean(resources.get('g12/manifest')?.draftPreview);
    const status = isDraft ? t.g12.draft : solution.conditional ? t.g12.conditionalNote : t.g12.verifiedNote;
    section.append(el('p', status, 'ep-muted ep-solution-note'));
    if (solution.conditional) section.append(el('p', t.g12.conditional, 'ep-muted ep-solution-note'));
  } else if (solution.interpretation?.[lang]) {
    section.append(el('p', solution.interpretation[lang], 'ep-interpretation'));
  }
  section.append(solutionSteps(solution.steps));
  if (solution.table) section.append(dataTable(solution.table));
  if (solution.figure) section.append(figureControl(solution.figure));
  if (!grade12 && solution.deep?.length) section.append(deeperSolution(solution.deep, solution.prerequisite));
  if (grade12 && solution.answer.latex) answer.append(el('p', solution.answer[lang]));
  section.append(answer);
  if (!grade12) {
    if (solution.check) section.append(titled('section', t.check, solutionSteps(solution.check)));
    if (solution.examGuidance?.[lang]) section.append(titled('section', t.examGuidance, el('p', solution.examGuidance[lang])));
  }
  const button = el('button', expanded ? t.hide : t.show, grade12 ? 'ep-button' : 'ep-button ep-primary');
  button.type = 'button';
  button.id = 'epReveal';
  button.setAttribute('aria-controls', section.id);
  button.setAttribute('aria-expanded', String(expanded));
  button.prepend(icon('solution'));
  button.addEventListener('click', () => {
    expanded = !expanded;
    route.answer = expanded;
    if (grade12) route.answerParam = expanded ? '1' : '0';
    history.replaceState(history.state, '', href(pathState()));
    if (grade12) saveGrade12Progress();
    section.hidden = !expanded;
    if (expanded) requestAnimationFrame(refreshFormulaAccess);
    button.replaceChildren(icon('solution'), expanded ? t.hide : t.show);
    button.setAttribute('aria-expanded', String(expanded));
  });
  return [button, section];
}

function source(q, paper, review) {
  const grade12 = isGrade12();
  const info = el('details', null, 'ep-details ep-source');
  const label = `${t.official} · ${paperLabel(paper)} · ${t.pdfPage(pdf.pageNumber(paper, q.pdfPage))}`;
  info.append(el('summary', t.sourceDetails), external(label, pdfHref(paper, q.pdfPage), 'ep-text-link'));
  if (grade12 && Array.isArray(q.pdfPages)) {
    for (const page of q.pdfPages.slice(1)) info.append(external(t.pdfPage(pdf.pageNumber(paper, page)), pdfHref(paper, page), 'ep-text-link'));
  }
  const code = paper.paperCode || paper.subject?.code;
  if (code) info.append(el('p', t.paperCode(code, paper.series), 'ep-muted'));
  info.append(el('p', paper.language[lang], 'ep-muted'));
  if (grade12) info.append(el('p', t.g12.online, 'ep-muted'));
  info.append(el('p', t.attribution, 'ep-muted'));
  if (review) info.append(el('p', review, 'ep-muted'));
  return info;
}

function adjacentNav(group, q, paper) {
  const idx = group.findIndex(item => item.id === q.id);
  if (idx < 0) return null;
  const nav = el('nav', null, 'ep-question-nav');
  nav.setAttribute('aria-label', t.adjacent);
  for (const [i, label, shortLabel, direction] of [[idx - 1, t.previous, t.previousShort, 'prev'], [idx + 1, t.next, t.nextShort, 'next']]) {
    if (direction === 'next') {
      const position = el('span', null, 'ep-position');
      position.append(el('span', t.position(idx + 1, group.length), 'ep-sr-only'));
      const counter = el('span', `${idx + 1} / ${group.length}`);
      counter.setAttribute('aria-hidden', 'true');
      position.append(counter);
      nav.append(position);
    }
    if (!group[i]) continue;
    const action = internal(shortLabel, questionState(group[i], paper), 'ep-adjacent');
    action.setAttribute('aria-label', label);
    if (direction === 'prev') action.prepend(icon('previous'));
    else action.append(icon('next'));
    action.rel = direction;
    nav.append(action);
  }
  return nav;
}

function grade10Question(lesson, q, paper, prompt, solution) {
  const difficulty = questionDifficulty(q);
  if (difficulty) {
    const metadata = el('div', null, 'ep-meta ep-muted');
    metadata.append(difficulty);
    lesson.append(metadata);
  }
  if (q.requirement && q.requirement !== 'optional_within_part') {
    lesson.append(el('p', t.g12.requirement[q.requirement], 'ep-choice ep-muted'));
  }
  if (prompt?.[lang]) lesson.append(renderPrompt(prompt));
  else lesson.append(el('p', t.statementUnavailable), pdfLink(paper, q.pdfPage));
  const examMetadata = window.TriggleEcho.renderPaper(q, paper, lang);
  if (examMetadata) lesson.append(examMetadata);
  if (prompt?.hint?.[lang]) {
    const hint = el('details', null, 'ep-details ep-hint');
    hint.append(el('summary', t.hint), el('p', prompt.hint[lang]));
    lesson.append(hint);
  }
  if (solution) lesson.append(...solutionPanel(solution, solution.conditional ? null : prompt?.correctOption));
  else if (prompt?.[lang]) lesson.append(message(t.noSolution));
}

function grade12Textbook(q, official) {
  const destinations = q.textbookParts || [q.textbook];
  const section = el('section', null, 'ep-textbook-route');
  section.append(el('h2', t.textbookMatch));
  if (q.textbookOptionsReordered) section.append(el('p', t.g12.reorderedOptions, 'ep-muted'));
  const actions = el('div', null, 'ep-card-actions');
  for (const id of destinations) {
    const [number, part] = id.split('-q').at(-1).split('-');
    const label = t.exercise(q.exercise, part ? `${number}(${part})` : number);
    const action = link(destinations.length === 1 ? t.textbook : label,
      `../g12-preview/?lang=${lang}#${id}`, 'ep-button ep-primary');
    actions.append(action);
    if (destinations.length === 1) section.append(el('p', label, 'ep-muted'));
  }
  official.className = 'ep-text-link';
  actions.append(official);
  section.append(actions, el('p', t.g12.online, 'ep-muted'));
  return section;
}

function grade12Question(lesson, q, paper, prompt, solution) {
  saveGrade12Progress();
  if (q.requirement && q.requirement !== 'optional_within_part') {
    lesson.append(el('p', t.g12.requirement[q.requirement], 'ep-choice ep-muted'));
  }
  const official = pdfLink(paper, q.pdfPage);
  if (prompt?.[lang]) {
    lesson.append(renderPrompt(prompt));
  } else {
    lesson.append(el('p', !solution && q.answerStatus === 'editorial_hold' ? t.g12.onHold : t.statementUnavailable), official);
  }
  const examMetadata = window.TriggleEcho.renderPaper(q, paper, lang);
  if (examMetadata) lesson.append(examMetadata);
  if (prompt?.hint?.[lang]) {
    const hint = el('details', null, 'ep-details ep-hint');
    hint.append(el('summary', t.hint), el('p', prompt.hint[lang]));
    lesson.append(hint);
  }
  if (solution) {
    lesson.append(...solutionPanel(solution, solution.conditional ? null : prompt?.correctOption));
  } else if (prompt?.[lang]) {
    lesson.append(el('p', q.answerStatus === 'editorial_hold' ? t.g12.onHold : t.g12.noWorking));
  }
}

function appendTextbookLinks(lesson, q, paper, grade12) {
  if (!window.TriggleEchoIndex || !lesson.isConnected) return;
  const reviewed = window.TriggleEchoIndex.byQuestion[q.id] || [];
  if (grade12 && q.textbook && (q.textbookParts || [q.textbook]).every(id =>
    reviewed.some(([key, kind]) => key === id && kind === 'EXACT'))) {
    lesson.append(grade12Textbook(q, pdfLink(paper, q.pdfPage)));
  }
  const backlinks = window.TriggleEcho.backlinks(q, grade12 ? 12 : 10, lang);
  if (backlinks) lesson.append(backlinks);
}

function questionPage(q, paper) {
  const grade12 = isGrade12();
  const prompt = contentFor(q);
  const solution = hasWorked(q) ? catalogue.practice.index.solutions[q.id] : null;
  const lesson = el('article', null, 'ep-lesson ep-surface');
  lesson.dataset.questionId = q.id;
  if (grade12) grade12Question(lesson, q, paper, prompt, solution);
  else grade10Question(lesson, q, paper, prompt, solution);
  const group = grade12 ? ordered(inPaper(paper)) : availableInPaper(paper);
  const body = [];
  const nav = adjacentNav(group, q, paper);
  if (nav) body.push(nav);
  body.push(lesson);
  if (nav) body.push(nav.cloneNode(true));
  body.push(source(q, paper, solution ? t.answerNote : ''));
  const crumbs = [[examClass()], [t.allPapers, {}], [t.backPaper, paperState(paper)]];
  setPage(t.question(q.number), body, crumbs);
  if (grade12) $('epHeading').replaceChildren(grade12QuestionHeading(q));
  if (window.TriggleEchoIndex) appendTextbookLinks(lesson, q, paper, grade12);
  else loadEcho().then(() => appendTextbookLinks(lesson, q, paper, grade12));
}

function practiceLoading() {
  return catalogue.failed.has(practiceKey())
    ? message(t.practiceUnavailable, { retry: true })
    : message(slow ? t.slow : t.loading, { loading: true });
}

function locked() {
  const box = el('div', null, 'ep-message');
  box.id = 'epG12LockedTitle';
  const preview = catalogue.preview || '../g12-preview/exam-papers/';
  box.append(el('p', t.locked), link(t.reviewer, `${preview}?lang=${lang}`, 'ep-button'),
    internal(t.papers, {}, 'ep-text-link', true));
  setPage(t.class12Access, [box], [[t.class10, {}], [t.class12]]);
}

function invalid() {
  setPage(t.invalid, [message(t.invalidHelp), internal(t.allPapers, {})]);
}

function render() {
  if (route.grade === '12' && !isGrade12()) return locked();
  if ((!isGrade12() && route.grade !== '10') || !['papers', 'chapters'].includes(route.view)) return invalid();

  if (!catalogue.papers) {
    const failed = catalogue.failed.has(isGrade12() ? 'g12/manifest' : 'papers');
    return setPage(t.heading, [message(failed ? t.unavailable : slow ? t.slow : t.loading,
      { retry: failed, loading: !failed }), archiveLink()]);
  }
  if (route.view === 'chapters' || route.chapter) {
    const session = questionSession(route.question, route.grade);
    const candidate = session && selectedPaper(session);
    if (candidate && !catalogue.practice) return setPage(t.heading, [practiceLoading()]);
    const question = candidate && officialQuestions().find(q => q.id === route.question);
    const state = question ? { ...paperState(candidate), question: question.id, answer: route.answerParam ?? '1' } : {};
    history.replaceState(history.state, '', href(state));
    route = readRoute();
    if (!question) return load();
  }
  const paper = route.paper && selectedPaper(route.paper);
  if (route.paper && !paper) return invalid();
  if ((route.question || (isGrade12() && paper)) && !catalogue.practice) {
    return practiceKey() ? setPage(t.heading, [practiceLoading(), archiveLink()]) : invalid();
  }
  if (route.question) {
    const q = officialQuestions().find(item => item.id === route.question);
    const sourcePaper = q && questionPaper(q);
    return sourcePaper && (!paper || sourcePaper === paper) ? questionPage(q, sourcePaper) : invalid();
  }
  if (paper) return paperPage(paper);
  return papersPage();
}

async function json(file) {
  const response = await fetch(file, { cache: 'no-cache', signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

function practiceKey() {
  if (isGrade12()) {
    const fromQuestion = questionSession(route.question, '12');
    const paper = !route.chapter && route.view !== 'chapters' && selectedPaper(route.paper);
    const session = paper ? paperId(paper) : fromQuestion;
    return session ? 'g12/' + session : '';
  }
  if (route.paper && !route.chapter && route.view !== 'chapters') {
    const session = SUPPLEMENTARY_ROUTE.test(route.paper) ? route.paper
      : /^(20(?:2[2-6]))(?:-(?:may|mar))?$/.exec(route.paper)?.[1];
    if (session) return 'paper-' + session;
  }
  const session = questionSession(route.question, '10');
  if (session) return 'paper-' + session;
  return '';
}

async function fetchResource(key) {
  if (key.startsWith('g12/')) {
    const data = await json(`./${key}.json`);
    if (key === 'g12/manifest') {
      if (!Array.isArray(data.papers) || !data.papers.length || data.chapters?.length !== 12) {
        throw new Error('Invalid Class 12 catalogue');
      }
      data.papers.forEach(paper => pdf.pages(paper));
      data.papers = sortPapers(data.papers);
    } else if (!Array.isArray(data.index?.questions) || !data.index?.solutions || !data.prompts) {
      throw new Error('Invalid Class 12 question pack');
    }
    return data;
  }
  if (key === 'papers') {
    const manifest = await json('./manifest.json');
    const papers = manifest.papers.filter(paper => paper.grade === 10 && paper.verification.status === 'verified');
    if (!papers.length) throw new Error('Empty paper catalogue');
    papers.forEach(paper => pdf.pages(paper));
    catalogue.preview = manifest.gradeAccess?.['12']?.previewPath;
    return sortPapers(papers);
  }
  const data = await json(`./papers/${key.slice('paper-'.length)}.json`);
  const { index, prompts } = data;
  if (!Array.isArray(index?.questions) || (!data.pdfOnly && !index.questions.length) || index.chapters?.length !== 8 ||
      !Array.isArray(index.practice) || !index.solutions || !prompts) throw new Error('Invalid question catalogue');
  return data;
}

function requestResource(key) {
  if (!requests.has(key)) {
    catalogue.failed.delete(key);
    const job = fetchResource(key).then(value => resources.set(key, value))
      .catch(() => catalogue.failed.add(key)).finally(() => requests.delete(key));
    requests.set(key, job);
  }
  return requests.get(key);
}

let echoLoading;
function loadEcho() {
  if (!echoLoading) {
    echoLoading = import('./echo-index.js?v=2')
      .catch(() => { echoLoading = null; });
  }
  return echoLoading;
}

async function load() {
  const sequence = ++loadSequence;
  let key = practiceKey();
  const required = [];
  if (isGrade12()) {
    if (!resources.has('g12/manifest')) {
      render();
      await requestResource('g12/manifest');
      if (sequence !== loadSequence) return;
      key = practiceKey();
    }
    if (catalogue.papers && key && !resources.has(key)) required.push(key);
  } else if (!resources.has('papers')) required.push('papers');
  if (route.grade === '10' && key && !resources.has(key)) required.push(key);
  slow = false;
  const jobs = required.map(requestResource);
  render();
  if (!jobs.length) return;
  const timer = setTimeout(() => {
    if (sequence === loadSequence) {
      slow = true;
      render();
    }
  }, 3000);
  await Promise.all(jobs);
  clearTimeout(timer);
  if (sequence === loadSequence) render();
}

function rememberPosition(trigger) {
  const state = { ...history.state, exam: true, scroll: scrollY, focus: trigger?.dataset.examId || '' };
  positions.set(routeKey(), state);
  history.replaceState(state, '', location.href);
}

function scrollToView(restored) {
  requestAnimationFrame(() => {
    const question = restored?.focus && content.querySelector(`[data-exam-id="${CSS.escape(restored.focus)}"]`);
    const focus = question || $('epHeading');
    focus.focus({ preventScroll: true });
    // A translated list can change height. Keep the chosen question visible.
    window.scrollTo(0, restored?.scroll ?? 0);
    if (question && (question.getBoundingClientRect().top < 0 || question.getBoundingClientRect().bottom > innerHeight)) {
      question.scrollIntoView({ block: 'center' });
    }
  });
}

async function navigate(anchor, focusId) {
  const key = routeKey(anchor.href);
  if (key === routeKey()) return;
  rememberPosition(anchor);
  if (anchor.hasAttribute('data-exam-back') && history.state.parent === key) {
    backPending = true;
    history.back();
    return;
  }
  const destination = readRoute(anchor.href);
  const listPosition = !route.question && destination.question ? history.state : history.state?.listPosition;
  const restored = anchor.hasAttribute('data-exam-back') ? positions.get(key) ||
    (destination.chapter && !destination.question ? listPosition : null) : null;
  history.pushState({ ...restored, exam: true, parent: routeKey(), listPosition }, '', anchor.href);
  route = readRoute();
  await load();
  if (key !== routeKey()) return;
  if (focusId) $(focusId)?.focus();
  else scrollToView(restored);
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

document.addEventListener('click', event => {
  const anchor = event.target.closest('a[data-exam-route]');
  if (!anchor || event.defaultPrevented || event.button !== 0 ||
    event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  navigate(anchor);
});

window.addEventListener('popstate', async event => {
  backPending = false;
  route = readRoute();
  if (event.state?.exam) history.replaceState(event.state, '', href(pathState()));
  else {
    lang = route.lang || preferredLanguage();
    t = copy[lang];
  }
  const key = routeKey();
  await load();
  if (key === routeKey()) scrollToView(event.state || positions.get(key));
});

for (const [id, locale] of [['epLangEn', 'en'], ['epLangTa', 'ta']]) {
  $(id).addEventListener('click', () => {
    if (lang === locale || backPending) return;
    const position = scrollY;
    const disclosures = [...content.querySelectorAll('details')].map(node => node.open);
    lang = locale;
    t = copy[lang];
    try { localStorage.setItem('triggle-language', lang); } catch { /* URL still carries the selection. */ }
    history.replaceState({ ...history.state, exam: true }, '', href(pathState()));
    render();
    content.querySelectorAll('details').forEach((node, index) => { node.open = disclosures[index] ?? node.open; });
    window.scrollTo(0, position);
  });
}

if (nativeApp) location.replace('../index.html');
else {
  if (isGrade12() && !new URLSearchParams(location.search).get('mode')) {
    const canonical = new URL(location.href);
    canonical.searchParams.set('mode', 'public');
    history.replaceState(history.state, '', canonical);
  }
  load();
}
})();
