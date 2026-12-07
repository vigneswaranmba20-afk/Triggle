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
  get practice() { return resources.get(practiceKey()) || (!isGrade12() && resources.get('practice')); },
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
const chapterLimit = () => isGrade12() ? 12 : 8;
const validChapter = id => /^(?:[1-9]|1[0-2])$/.test(id) && Number(id) <= chapterLimit();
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
  return {
    lang: Object.hasOwn(copy, params.get('lang')) ? params.get('lang') : '',
    grade: params.get('class') || '10',
    mode: params.get('mode') || (publicByDefault && params.get('class') === '12' ? 'public' : ''),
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
  return JSON.stringify([state.grade, state.mode, state.view, state.chapter, state.paper, state.question, state.marks, state.year, state.difficulty]);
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
const related = () => catalogue.practice?.index.practice || [];
const practiceChapter = item => officialQuestions().find(q => q.id === item.references[0])?.chapter;
function chapterTitle(chapter) {
  const curriculum = window.TRIGGLE_CURRICULUM?.grades.find(row => row.grade === Number(route.grade));
  return curriculum?.chapters.find(record => Number(record.number) === chapter.id)?.title[lang] || chapter[lang];
}
const selectedChapter = id => catalogue.practice?.index.chapters.find(c => String(c.id) === String(id));
const selectedPaper = id => catalogue.papers?.find(p =>
  paperId(p) === String(id) || (!isSupplementary(p) && String(p.year) === String(id)));
const questionPaper = q => selectedPaper(questionSession(q.id, route.grade));
const paperState = paper => ({ paper: paperId(paper) });
const chapterState = (chapter, filters = {}) => ({ view: 'chapters', chapter: chapter?.id, ...filters });
const filters = () => ({ marks: route.marks, year: route.year, difficulty: route.difficulty });
const difficultyOf = q => Object.hasOwn(window.TriggleGrade12ExamLevels || {}, q.id)
  ? window.TriggleGrade12ExamLevels[q.id]
  : window.TriggleGrade12Question.level(q.difficulty);
const listState = chapter => chapterState(chapter, filters());
const questionState = (q, paper, chapter) => ({ ...(chapter ? listState(chapter) : paperState(paper)), question: q.id });
const pdfHref = (paper, page) => pdf.href(paper, page);
const inPaper = paper => officialQuestions().filter(q => questionPaper(q) === paper);
const availableInPaper = paper => ordered(inPaper(paper).filter(hasWorked));
const inChapter = chapter => officialQuestions().filter(q => q.chapter === chapter.id);
const chapterResults = chapter => inChapter(chapter).filter(q =>
  (!route.year || String(q.year) === route.year) && (!route.marks || String(q.marks) === route.marks) &&
  (!route.difficulty || difficultyOf(q) === route.difficulty))
  .sort((a, b) => a.marks - b.marks || b.year - a.year ||
    questionOrder.compare(a.number, b.number) || a.id.localeCompare(b.id));
const options = () => lang === 'ta' ? ['அ', 'ஆ', 'இ', 'ஈ'] : ['a', 'b', 'c', 'd'];

function title(label, chapterNumber) {
  const heading = $('epHeading');
  heading.replaceChildren(label);
  if (chapterNumber) {
    const number = el('span', t.chapter(chapterNumber), 'ep-chapter-label');
    heading.prepend(number, ' ');
  }
  document.title = `${chapterNumber ? t.chapter(chapterNumber) + ' · ' : ''}${label} — Samacheer Maths`;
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

  const nav = $('epPathways');
  nav.setAttribute('aria-label', t.pathways);
  nav.hidden = (route.grade === '12' && !isGrade12()) || Boolean(route.question || route.paper || route.chapter);
  const paperLink = internal(t.papers, {}, 'ep-pathway');
  const chapterLink = internal(t.chapters, { view: 'chapters' }, 'ep-pathway');
  if (route.view === 'papers' || route.view === 'chapters') {
    (route.view === 'chapters' ? chapterLink : paperLink).setAttribute('aria-current', 'page');
  }
  nav.replaceChildren(paperLink, chapterLink);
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

function setPage(label, body, crumbs = [[route.grade === '12' ? t.class12 : t.class10]], chapterNumber) {
  title(isOverview() && route.view === 'papers' ? t.paperHeadings[route.grade] : label, chapterNumber);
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

function resumeGrade12() {
  try {
    const saved = localStorage.getItem(G12_PROGRESS);
    if (!saved?.startsWith('?')) return null;
    const url = new URL(saved, location.href);
    const state = readRoute(url);
    if (state.grade !== '12' || state.mode !== 'public' || !selectedPaper(questionSession(state.question, state.grade))) return null;
    url.searchParams.set('lang', lang);
    return link(t.g12.resume, url.href, 'ep-text-link');
  } catch {
    return null;
  }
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
  const summary = isGrade12() ? paper : resources.get('overview')?.papers?.[paperPackId(paper)];
  const practice = internal(summary?.worked === 0 ? t.paperView : t.paperPractise, paperState(paper),
    'ep-card-action ep-card-practise');
  practice.setAttribute('aria-label', `${practice.textContent} · ${paperLabel(paper)}`);
  const download = pdfLink(paper, null, true);
  download.className = 'ep-card-action ep-card-pdf';
  download.prepend(icon('download'));
  const actions = el('div', null, 'ep-card-actions');
  actions.append(practice, download);
  card.append(heading, actions);
  if (paper.pdfOnly || summary?.pdfOnly || (Number.isInteger(summary?.worked) && summary.worked < summary.total)) {
    card.append(el('p', summary?.worked ? t.partial : t.none, 'ep-card-status'));
  }
  return card;
}

function papersPage() {
  const grid = el('ul', null, 'ep-paper-grid');
  grid.setAttribute('role', 'list');
  grid.append(...catalogue.papers.map(paperCard));
  const body = [grid, archiveLink()];
  if (catalogue.failed.has('overview')) body.unshift(practiceLoading());
  if (isGrade12()) {
    const resume = resumeGrade12();
    if (resume) body.unshift(resume);
  }
  setPage(isGrade12() ? t.g12.heading : t.heading, body);
}

function grade12QuestionHeading(q) {
  const number = el('span', t.question(q.number));
  return window.TriggleGrade12Question.heading(q.chapter, number, difficultyOf(q), lang);
}

function questionMetadata(q, session, showNumber = true) {
  const metadata = el('span', null, 'ep-meta ep-muted');
  metadata.append(el('span', session));
  if (showNumber && !isGrade12()) metadata.append(el('span', t.question(q.number)));
  metadata.append(el('span', t.marks(q.marks)));
  if (isGrade12() && showNumber && (q.requirement === 'choose_one_alternative' || (q.requirement === 'compulsory' && q.marks > 1))) {
    metadata.append(el('span', t.g12.requirement[q.requirement]));
  }
  const level = q.difficulty;
  if (!isGrade12() && level && Object.hasOwn(t.difficulty, level)) {
    const tag = el('span', t.difficulty[level], `ep-difficulty ep-difficulty-${level}`);
    tag.setAttribute('aria-label', `${t.estimatedDifficulty} — ${tag.textContent}`);
    metadata.append(tag);
  }
  return metadata;
}

function questionList(rows, chapter, paper) {
  const list = el('ul', null, 'ep-question-list');
  for (const q of rows) {
    const item = el('li');
    const anchor = internal('', questionState(q, paper, chapter), 'ep-question-link');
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
  details.append(el('summary', paper ? t.paperIndex : t.chapterPdf), el('p', t.paperIndexNote));
  const list = el('ul', null, 'ep-locators');
  for (const q of questions) {
    const sourcePaper = paper || questionPaper(q);
    const item = el('li');
    const name = paper ? t.question(q.number) : `${paperLabel(sourcePaper)} · ${t.question(q.number)}`;
    item.append(external(name, pdfHref(sourcePaper, q.pdfPage), 'ep-text-link'));
    list.append(item);
  }
  if (!paper) list.classList.add('ep-chapter-locators');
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
  header.append(el('p', t.mathsPages(pdf.pages(paper))), pdfLink(paper));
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
      questionList(questions, null, paper));
    setPage(paperLabel(paper), [header, index, el('p', t.difficultyDescription, 'ep-muted'), internal(t.allPapers, {}, 'ep-text-link', true)],
      [[examClass()], [t.allPapers, {}]]);
    return;
  }
  const body = [];
  if (catalogue.practice) {
    if (questions.length) {
      body.push(titled('section', t.questionIndex, el('p', t.results(questions.length), 'ep-muted'), questionList(questions, null, paper)));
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

function chaptersPage() {
  const grid = el('div', null, 'discover-chapter-grid ep-chapter-grid');
  const chapters = isGrade12() ? resources.get('g12/manifest').chapters
    : resources.get('overview')?.chapters || catalogue.practice.index.chapters;
  for (const chapter of [...chapters].sort((a, b) => a.id - b.id)) {
    const rows = chapter.total == null ? inChapter(chapter) : null;
    const total = chapter.total ?? rows.length;
    const worked = chapter.worked ?? rows.filter(hasWorked).length;
    const card = internal('', chapterState(chapter), 'discover-chapter');
    card.dataset.examId = `chapter-${chapter.id}`;
    const badge = isGrade12() ? icon(chapter.icon) : icon(`g10-ch${chapter.id}`, true);
    badge.classList.add('ver-emblem');
    card.append(badge, el('span', t.chapter(chapter.id), 'discover-chapter-number'),
      el('strong', chapterTitle(chapter)), el('span', worked === total ? t.results(total) : t.totals(total, worked), 'discover-chapter-meta'));
    grid.append(card);
  }
  setPage(t.chapters, isGrade12()
    ? [el('p', t.g12.relatedBasis, 'ep-muted'), grid, el('p', t.difficultyDescription, 'ep-muted')]
    : [grid, el('p', t.difficultyDescription, 'ep-muted')]);
}

function chapterFilters(chapter, rows) {
  const box = el('div', null, 'ep-filters');
  const marks = el('nav', null, 'ep-mark-filters');
  const marksLabel = el('span', t.marksLabel, 'ep-filter-label');
  marksLabel.id = 'epMarksLabel';
  marks.setAttribute('aria-labelledby', marksLabel.id);
  marks.append(marksLabel);
  const values = [...new Set(inChapter(chapter).map(q => q.marks))].sort((a, b) => a - b);
  for (const mark of ['', ...values]) {
    const label = mark ? String(mark) : t.all;
    const anchor = internal(label, chapterState(chapter, { ...filters(), marks: mark }), 'ep-filter-link');
    if (mark) anchor.setAttribute('aria-label', t.marks(mark));
    anchor.dataset.filterMarks = String(mark);
    if (String(mark) === route.marks) {
      anchor.setAttribute('aria-current', 'true');
      anchor.prepend(icon('check'));
    }
    marks.append(anchor);
  }
  const yearLabel = el('label', t.year, 'ep-filter-label');
  const year = el('select');
  year.id = 'epYear';
  yearLabel.htmlFor = year.id;
  year.add(new Option(t.allYears, ''));
  for (const value of [...new Set(inChapter(chapter).map(q => q.year))].sort((a, b) => b - a)) {
    year.add(new Option(String(value), String(value)));
  }
  if (route.year && ![...year.options].some(option => option.value === route.year)) {
    const unavailable = new Option(route.year, route.year);
    unavailable.disabled = true;
    year.add(unavailable);
  }
  year.value = route.year;
  year.addEventListener('change', () => {
    navigate(internal('', chapterState(chapter, { ...filters(), year: year.value })), 'epYear');
  });
  const years = el('div', null, 'ep-year-filter');
  const selectShell = el('span', null, 'ep-year-select');
  selectShell.append(year);
  years.append(yearLabel, selectShell);
  box.append(marks, years);
  if (isGrade12()) {
    const difficulty = el('select');
    difficulty.id = 'epDifficulty';
    const label = el('label', lang === 'ta' ? 'கடினநிலை' : 'Difficulty', 'ep-filter-label');
    label.htmlFor = difficulty.id;
    const header = window.TriggleGrade12Question;
    difficulty.add(new Option(t.all, ''));
    for (const level of header.levels) difficulty.add(new Option(header.label(level, lang), level));
    difficulty.value = route.difficulty;
    difficulty.addEventListener('change', () => {
      navigate(internal('', chapterState(chapter, { ...filters(), difficulty: difficulty.value })), difficulty.id);
    });
    const shell = el('span', null, 'ep-year-select');
    shell.append(difficulty);
    const field = el('div', null, 'ep-year-filter');
    field.append(label, shell);
    box.append(field);
  }
  if (rows.length && (route.year || route.marks || route.difficulty)) {
    const clear = internal(t.clearFilters, chapterState(chapter), 'ep-text-link');
    if (isGrade12()) box.append(clear);
    else years.append(clear);
  }
  return box;
}

function chapterPage(chapter) {
  const rows = chapterResults(chapter);
  const extra = route.year || route.marks || route.difficulty ? [] : related().filter(item => practiceChapter(item) === chapter.id && item.question[lang]);
  const filters = chapterFilters(chapter, rows);
  const count = el('p', t.results(rows.length), 'ep-chapter-count');
  const body = [filters, count];
  if (isGrade12()) {
    const all = inChapter(chapter);
    if (!route.year && !route.marks && !route.difficulty) count.textContent = t.g12.count(all.length, chapter.tasks, all.filter(hasWorked).length);
    body.splice(0, 2, count, el('p', t.g12.relatedBasis, 'ep-muted'), filters);
  }
  if (!rows.length) {
    const empty = message(t.empty);
    if (route.year || route.marks || route.difficulty) empty.append(internal(t.clearFilters, chapterState(chapter), 'ep-text-link'));
    body.push(empty);
  }
  for (const mark of new Set(rows.map(q => q.marks))) {
    const group = rows.filter(q => q.marks === mark);
    const block = titled('section', t.marks(mark), questionList(group, chapter));
    block.className = 'ep-mark-group';
    if (isGrade12()) block.firstChild.append(el('span', t.results(group.length), 'ep-group-count'));
    body.push(block);
  }
  if (extra.length) {
    const list = el('ul', null, 'ep-question-list');
    for (const item of extra) {
      const li = el('li');
      const anchor = internal(item.title[lang], { ...chapterState(chapter), question: item.id }, 'ep-question-link');
      anchor.dataset.examId = item.id;
      anchor.append(icon('next'));
      li.append(anchor);
      list.append(li);
    }
    body.push(titled('section', t.related, list));
  }
  const title = chapterTitle(chapter);
  setPage(title, body, [[examClass()], [t.allChapters, chapterState()]], chapter.id);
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
  const match = q.relationship;
  if (match?.exercise) {
    const description = match.kind === 'exact' ? t.textbookMatch : t.textbookSubpart;
    info.append(el('p', `${description} · ${t.exercise(match.exercise, match.exerciseQuestion)}`));
    const query = new URLSearchParams({ class: '10', question: match.id, lang });
    info.append(link(t.textbook, `../index.html?${query}`, 'ep-text-link'));
  }
  return info;
}

function adjacentNav(group, q, chapter, paper) {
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
    const action = internal(shortLabel, questionState(group[i], paper, chapter), 'ep-adjacent');
    action.setAttribute('aria-label', label);
    if (direction === 'prev') action.prepend(icon('previous'));
    else action.append(icon('next'));
    action.rel = direction;
    nav.append(action);
  }
  return nav;
}

function grade10Question(lesson, q, paper, prompt, solution) {
  lesson.append(questionMetadata(q, paperLabel(paper), false));
  if (q.requirement && q.requirement !== 'optional_within_part') {
    lesson.append(el('p', t.g12.requirement[q.requirement], 'ep-choice ep-muted'));
  }
  if (prompt?.[lang]) lesson.append(renderPrompt(prompt));
  else lesson.append(el('p', t.statementUnavailable), pdfLink(paper, q.pdfPage));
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
  lesson.append(questionMetadata(q, paperLabel(paper), false));
  if (q.requirement && q.requirement !== 'optional_within_part') {
    lesson.append(el('p', t.g12.requirement[q.requirement], 'ep-choice ep-muted'));
  }
  const official = pdfLink(paper, q.pdfPage);
  if (prompt?.[lang]) {
    lesson.append(renderPrompt(prompt));
  } else {
    lesson.append(el('p', !solution && q.answerStatus === 'editorial_hold' ? t.g12.onHold : t.statementUnavailable), official);
  }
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
  if (q.textbook) lesson.append(grade12Textbook(q, pdfLink(paper, q.pdfPage)));
}

function questionPage(q, paper, chapter) {
  const grade12 = isGrade12();
  const prompt = contentFor(q);
  const solution = hasWorked(q) ? catalogue.practice.index.solutions[q.id] : null;
  const lesson = el('article', null, 'ep-lesson ep-surface');
  lesson.dataset.questionId = q.id;
  if (grade12) grade12Question(lesson, q, paper, prompt, solution);
  else grade10Question(lesson, q, paper, prompt, solution);
  const group = chapter ? chapterResults(chapter) : grade12 ? ordered(inPaper(paper)) : availableInPaper(paper);
  const body = [];
  const nav = adjacentNav(group, q, chapter, paper);
  if (nav) body.push(nav);
  body.push(lesson);
  if (nav) body.push(nav.cloneNode(true));
  body.push(source(q, paper, solution ? t.answerNote : ''));
  const crumbs = chapter ? [[examClass()], [t.allChapters, chapterState()], [t.returnList, listState(chapter)]]
    : [[examClass()], ...(grade12 ? [[t.allChapters, chapterState()]] : []), [t.backPaper, paperState(paper)]];
  setPage(t.question(q.number), body, crumbs);
  if (grade12) $('epHeading').replaceChildren(grade12QuestionHeading(q));
}

function originalPractice(item, chapter) {
  const lesson = el('article', null, 'ep-lesson ep-surface');
  const text = el('div', null, 'ep-question-text');
  text.append(el('p', item.question[lang], 'ep-prompt'), equation(item.questionMath, true));
  lesson.append(text);
  if (item.figure) lesson.append(figureControl(item.figure));
  lesson.append(...solutionPanel({ steps: item.steps, answer: item.answer }));
  const references = titled('aside', t.relatedSources);
  for (const id of item.references) {
    const q = officialQuestions().find(row => row.id === id);
    const paper = q && questionPaper(q);
    if (paper) references.append(external(`${paperLabel(paper)} · ${t.question(q.number)}`,
      pdfHref(paper, q.pdfPage), 'ep-text-link'));
  }
  setPage(item.title[lang], [internal(t.backChapter, chapterState(chapter), 'ep-text-link', true), lesson, references],
    [[t.class10], [t.allChapters, chapterState()]]);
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
  setPage(t.invalid, [message(t.invalidHelp), internal(t.allPapers, {}), internal(t.allChapters, chapterState())]);
}

function render() {
  if (route.grade === '12' && !isGrade12()) return locked();
  if ((!isGrade12() && route.grade !== '10') || !['papers', 'chapters'].includes(route.view)) return invalid();
  if (route.chapter && (!validChapter(route.chapter) || route.view !== 'chapters')) return invalid();
  if (!catalogue.papers) {
    const failed = catalogue.failed.has(isGrade12() ? 'g12/manifest' : 'papers');
    return setPage(route.view === 'chapters' ? t.chapters : t.heading, [message(failed ? t.unavailable : slow ? t.slow : t.loading,
      { retry: failed, loading: !failed }), archiveLink()]);
  }
  const paper = route.paper && selectedPaper(route.paper);
  if (route.paper && !paper) return invalid();
  if ((isGrade12() && route.view === 'chapters' && !route.chapter && !route.question && !paper) ||
      (route.view === 'chapters' && practiceKey() === 'overview' && resources.has('overview'))) return chaptersPage();
  if (isGrade12() && (paper || route.question) && !catalogue.practice) {
    return practiceKey() ? setPage(t.g12.heading, [practiceLoading(), archiveLink()]) : invalid();
  }
  if ((route.view === 'chapters' || route.question) && !catalogue.practice) {
    return setPage(route.view === 'chapters' ? t.chapters : t.heading,
      [practiceLoading(), route.view === 'chapters' ? internal(t.papers, {}) : archiveLink()]);
  }
  const chapter = route.chapter && selectedChapter(route.chapter);
  if (route.chapter && (!chapter || route.view !== 'chapters')) return invalid();
  if (route.question) {
    const q = officialQuestions().find(item => item.id === route.question);
    const sourcePaper = q && questionPaper(q);
    if (sourcePaper && (!paper || sourcePaper === paper) && (!chapter || q.chapter === chapter.id)) {
      return questionPage(q, sourcePaper, chapter);
    }
    const extra = related().find(item => item.id === route.question && item.question[lang]);
    const extraChapter = extra && selectedChapter(practiceChapter(extra));
    return extraChapter && !paper && (!chapter || chapter.id === extraChapter.id) ? originalPractice(extra, extraChapter) : invalid();
  }
  if (paper) return paperPage(paper);
  if (route.view === 'chapters') return chapter ? chapterPage(chapter) : chaptersPage();
  return papersPage();
}

async function json(file) {
  const response = await fetch(file, { cache: 'no-cache', signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

function practiceKey() {
  if (isGrade12()) {
    if (route.chapter) return validChapter(route.chapter) ? 'g12/ch' + route.chapter : '';
    const fromQuestion = questionSession(route.question, '12');
    const paper = selectedPaper(route.paper);
    const session = paper ? paperId(paper) : fromQuestion;
    return session ? 'g12/' + session : '';
  }
  if (/^[1-8]$/.test(route.chapter)) return 'chapter-' + route.chapter;
  if (route.paper) {
    const session = SUPPLEMENTARY_ROUTE.test(route.paper) ? route.paper
      : /^(20(?:2[2-6]))(?:-(?:may|mar))?$/.exec(route.paper)?.[1];
    if (session) return 'paper-' + session;
  }
  const session = questionSession(route.question, '10');
  if (session) return 'paper-' + session;
  return route.question ? 'practice' : 'overview';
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
  if (key === 'overview') {
    const summary = await json('./chapters/overview.json');
    const chapters = summary.chapters;
    if (!Array.isArray(chapters) || chapters.length !== 8 || new Set(chapters.map(c => c.id)).size !== 8 ||
      chapters.some(c => !Number.isInteger(c.id) || c.id < 1 || c.id > 8 || !c.en || !c.ta ||
        !Number.isInteger(c.worked) || !Number.isInteger(c.total) || c.worked < 0 || c.worked > c.total)) {
      throw new Error('Invalid chapter overview');
    }
    return summary;
  }
  let data;
  if (key === 'practice') {
    const [index, prompts] = await Promise.all([json('./intelligence.json'), json('./questions.json?v=3')]);
    data = { index, prompts };
  } else if (key.startsWith('paper-')) {
    data = await json(`./papers/${key.slice('paper-'.length)}.json`);
  } else {
    data = await json(`./chapters/${key.slice('chapter-'.length)}.json`);
  }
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
  if (route.grade === '10' && !resources.has(key) &&
      (!route.chapter || /^[1-8]$/.test(route.chapter))) required.push(key);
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
  else if (anchor.hasAttribute('data-filter-marks')) {
    content.querySelector('.ep-filter-link[aria-current]')?.focus();
  } else scrollToView(restored);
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
