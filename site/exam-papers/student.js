(() => {
'use strict';

const copy = window.TriggleExamCopy;

const $ = id => document.getElementById(id);
const content = $('epContent');
const catalogue = { papers: null, practice: null, failed: new Set() };
const positions = new Map();
const formulaObserver = new ResizeObserver(entries => {
  for (const { target } of entries) {
    if (target.clientWidth && target.scrollWidth > target.clientWidth + 1) {
      target.tabIndex = 0;
      target.setAttribute('role', 'group');
      target.setAttribute('aria-label', copy[lang].scrollMath);
    } else {
      for (const attribute of ['tabindex', 'role', 'aria-label']) target.removeAttribute(attribute);
    }
  }
});
const archive = 'https://apply1.tndge.org/dge-notification/questbank';
const nativeApp = document.documentElement.dataset.androidBundled === '1' ||
  Boolean(window.Capacitor?.isNativePlatform?.());

let route = readRoute();
let lang = route.lang || preferredLanguage();
let t = copy[lang];
let busy = false;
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
    view: params.get('view') || (hash === '#epIntelligence' || legacyPractice.includes(hash.slice(1)) ? 'chapters' : 'papers'),
    chapter: params.get('chapter') || '',
    paper: params.get('paper') || '',
    question: params.get('question') || (legacyPractice.includes(hash.slice(1)) ? hash.slice(1) : ''),
    answer: params.get('answer') === '1',
  };
}

function href(state = {}, locale = lang) {
  const params = new URLSearchParams({ lang: locale });
  for (const [key, value] of Object.entries(state)) if (value) params.set(key, value);
  return '?' + params;
}

const pathState = () => ({
  class: route.grade === '10' ? '' : route.grade,
  view: route.view === 'papers' ? '' : route.view,
  chapter: route.chapter, paper: route.paper, question: route.question,
  answer: route.answer ? '1' : '',
});
const routeKey = (url = location.href) => {
  const state = readRoute(url);
  return JSON.stringify([state.grade, state.view, state.chapter, state.paper, state.question]);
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

const paperId = paper => paper.id.replace(/^tn-dge-g10-/, '').replace(/-maths$/, '');
const officialQuestions = () => catalogue.practice?.index.questions || [];
const contentFor = q => catalogue.practice?.prompts[q.id];
const hasWorked = q => Boolean(contentFor(q)?.[lang] && catalogue.practice.index.solutions[q.id]?.steps.every(s => s.text[lang]));
const ordered = (rows, newest = false) => [...rows].sort((a, b) => (newest ? b.year - a.year : a.year - b.year) ||
  a.number.localeCompare(b.number, 'en', { numeric: true }));
const related = () => catalogue.practice?.index.practice || [];
const practiceChapter = item => officialQuestions().find(q => q.id === item.references[0])?.chapter;
const selectedChapter = id => catalogue.practice?.index.chapters.find(c => String(c.id) === String(id));
const selectedPaper = id => catalogue.papers?.find(p => paperId(p) === String(id) || String(p.year) === String(id));
const paperState = paper => ({ paper: paperId(paper) });
const chapterState = chapter => ({ view: 'chapters', chapter: chapter?.id });
const questionState = (q, paper, chapter) => ({ ...(chapter ? chapterState(chapter) : paperState(paper)), question: q.id });
const pdfHref = (paper, page) => page ? `${paper.officialSource.pdfUrl}#page=${page}` : paper.officialSource.pdfUrlWithPage;
const availableInPaper = paper => ordered(officialQuestions().filter(q => q.year === paper.year && hasWorked(q)));
const availableInChapter = chapter => ordered(officialQuestions().filter(q => q.chapter === chapter.id && hasWorked(q)), true);
const options = () => lang === 'ta' ? ['அ', 'ஆ', 'இ', 'ஈ'] : ['a', 'b', 'c', 'd'];

function title(label) {
  $('epHeading').textContent = label;
  document.title = `${label} — Samacheer Maths`;
}

function renderShell(crumbs = []) {
  document.documentElement.lang = lang;
  document.body.classList.toggle('lang-ta', lang === 'ta');
  $('epSkip').textContent = t.skip;
  $('epHomeLabel').textContent = t.home;
  $('epHomeLink').href = `../index.html?lang=${lang}`;
  $('epHomeLink').setAttribute('aria-label', `Samacheermaths · ${t.home}`);
  $('epLanguages').setAttribute('aria-label', t.language);

  for (const [id, locale] of [['epLangEn', 'en'], ['epLangTa', 'ta']]) {
    $(id).setAttribute('aria-pressed', String(lang === locale));
    $(id).classList.toggle('active', lang === locale);
  }
  const foot = $('epTabG12');
  foot.textContent = t.class12Access;
  foot.href = href({ class: '12' });
  foot.dataset.examRoute = '';
  foot.hidden = route.grade === '12' || nativeApp;

  const nav = $('epPathways');
  nav.setAttribute('aria-label', t.pathways);
  nav.hidden = route.grade === '12' || Boolean(route.question || route.paper || route.chapter);
  const paperLink = internal(t.papers, {}, 'ep-pathway');
  const chapterLink = internal(t.chapters, { view: 'chapters' }, 'ep-pathway');
  if (route.view === 'papers' || route.view === 'chapters') {
    (route.view === 'chapters' ? chapterLink : paperLink).setAttribute('aria-current', 'true');
  }
  nav.replaceChildren(paperLink, chapterLink);

  const list = el('ol');
  for (const [index, [label, state]] of crumbs.entries()) {
    const item = el('li');
    if (index === crumbs.length - 1) {
      const current = el('span', label);
      current.setAttribute('aria-current', 'page');
      item.append(current);
    } else {
      item.append(internal(label, state, 'ep-crumb-link', true));
    }
    list.append(item);
  }
  $('epCrumbs').setAttribute('aria-label', t.breadcrumb);
  $('epCrumbs').replaceChildren(list);
}

function setPage(label, body, crumbs = [[route.grade === '12' ? t.class12 : t.class10]]) {
  title(label);
  renderShell(crumbs);
  formulaObserver.disconnect();
  content.replaceChildren(...body);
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

function pdfLink(paper, page) {
  const action = external(t.openPdf, pdfHref(paper, page), 'ep-button ep-primary');
  action.setAttribute('aria-label', `${t.openPdf} · ${paper.session[lang]} (${t.newTab})`);
  return action;
}

function paperInfo(paper) {
  const box = el('div', null, 'ep-paper-info');
  box.append(el('p', paper.examination[lang]), el('p', `${t.paperMedium} · ${paper.language[lang]}`));
  return box;
}

function paperCard(paper) {
  const card = el('article', null, 'ep-card ep-surface');
  card.dataset.year = paper.year;
  const count = availableInPaper(paper).length;
  const status = catalogue.practice ? (count ? t.partial : t.none) : '';
  const actions = el('div', null, 'ep-card-actions');
  actions.append(pdfLink(paper));
  const practice = internal(count ? t.practise : t.paperDetails, paperState(paper));
  practice.setAttribute('aria-label', `${practice.textContent} · ${paper.session[lang]}`);
  actions.append(practice);
  card.append(el('h2', paper.session[lang]), el('p', t.maths, 'ep-paper-subject'), paperInfo(paper));
  if (status) card.append(el('p', status, 'ep-availability'));
  card.append(el('p', t.pdfPages(paper.pageRange.start, paper.pageRange.end), 'ep-muted'), actions);
  return card;
}

function papersPage() {
  const grid = el('div', null, 'ep-grid');
  grid.append(...catalogue.papers.map(paperCard));
  const body = [grid, archiveLink()];
  if (catalogue.failed.has('practice')) body.unshift(practiceLoading());
  setPage(t.heading, body);
}

function questionList(rows, chapter, paper) {
  const list = el('ul', null, 'ep-question-list');
  for (const q of rows) {
    const item = el('li');
    const anchor = internal(t.question(q.number), questionState(q, paper, chapter), 'ep-question-link');
    anchor.dataset.examId = q.id;
    const meta = [chapter ? selectedPaper(q.year)?.session[lang] : selectedChapter(q.chapter)?.[lang], t.marks(q.marks)];
    anchor.append(el('span', meta.filter(Boolean).join(' · '), 'ep-muted'), icon('next'));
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
    const sourcePaper = paper || selectedPaper(q.year);
    const item = el('li');
    const name = paper ? t.question(q.number) : `${sourcePaper.session[lang]} · ${t.question(q.number)}`;
    item.append(external(name, pdfHref(sourcePaper, q.pdfPage), 'ep-text-link'));
    list.append(item);
  }
  if (!paper) list.classList.add('ep-chapter-locators');
  details.append(list);
  return details;
}

function paperPage(paper) {
  const questions = availableInPaper(paper);
  const header = el('div', null, 'ep-surface ep-paper-detail');
  header.append(el('h2', t.official), paperInfo(paper),
    el('p', t.pdfPages(paper.pageRange.start, paper.pageRange.end)), pdfLink(paper),
    titled('section', t.download, el('p', t.save, 'ep-download-help')));
  const body = [header];
  if (catalogue.practice) {
    if (questions.length) body.push(titled('section', t.paperQuestions, el('p', t.paperNote), questionList(questions, null, paper)));
    else body.push(message(`${t.none}. ${t.paperOnly}`));
    const others = ordered(officialQuestions().filter(q => q.year === paper.year && !hasWorked(q)));
    if (others.length) body.push(pdfLocators(others, paper));
  } else {
    body.push(practiceLoading());
  }
  body.push(el('p', t.attribution, 'ep-muted'), internal(t.allPapers, {}, 'ep-text-link', true));
  setPage(paper.session[lang], body, [[t.class10, {}], [t.papers, {}], [paper.session[lang]]]);
}

function chaptersPage() {
  const grid = el('div', null, 'discover-chapter-grid ep-chapter-grid');
  for (const chapter of catalogue.practice.index.chapters) {
    const count = availableInChapter(chapter).length;
    const card = internal('', chapterState(chapter), 'discover-chapter');
    const countLabel = count ? t.count(count) : t.chapterEmpty;
    card.append(icon(`g10-ch${chapter.id}`, true), el('span', t.chapter(chapter.id), 'discover-chapter-number'),
      el('strong', chapter[lang]), el('span', countLabel, 'discover-chapter-meta'), icon('next'));
    card.lastChild.classList.add('discover-card-arrow');
    grid.append(card);
  }
  setPage(t.chapters, [el('p', t.chapterIntro, 'ep-intro'), grid]);
}

function chapterPage(chapter) {
  const exact = availableInChapter(chapter);
  const extra = related().filter(item => practiceChapter(item) === chapter.id && item.question[lang]);
  const body = [internal(t.clear, chapterState(), 'ep-text-link', true)];
  if (exact.length) body.push(questionList(exact, chapter));
  else body.push(message(t.chapterEmpty));
  const pdfOnly = ordered(officialQuestions().filter(q => q.chapter === chapter.id && !hasWorked(q)), true);
  if (pdfOnly.length) {
    const locators = pdfLocators(pdfOnly);
    locators.open = !exact.length;
    body.push(locators);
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
    body.push(titled('section', t.related, el('p', t.relatedIntro), list));
  }
  body.push(internal(t.papers, {}, 'ep-text-link'));
  setPage(chapter[lang], body, [[t.class10, {}], [t.chapters, chapterState()], [chapter[lang]]]);
}

function renderPrompt(prompt) {
  const body = el('p', null, 'ep-prompt');
  const parts = prompt[lang].split(/\{\{(\d+)\}\}/);
  for (const [index, text] of parts.entries()) {
    body.append(index % 2 ? equation(prompt.notation[Number(text)]) : text);
  }
  const block = el('div', null, 'ep-question-text');
  block.append(body);
  if (prompt.options) {
    const list = el('ul', null, 'ep-options');
    for (const [index, option] of prompt.options.entries()) {
      const row = el('li', `(${options()[index]}) `);
      row.append(option.latex ? equation(option) : typeof option === 'string' ? option : option[lang]);
      list.append(row);
    }
    block.append(list);
  }
  return block;
}

function solutionPanel(solution, correctOption) {
  const section = el('section', null, 'ep-solution');
  section.id = 'epSolution';
  section.hidden = !route.answer;
  const steps = el('ol');
  for (const step of solution.steps) {
    const item = el('li', step.text[lang]);
    if (step.math) item.append(equation(step.math, true));
    steps.append(item);
  }
  const answer = el('div', null, 'ep-final');
  answer.append(el('h3', correctOption == null ? t.answer : `${t.answer} (${options()[correctOption]})`),
    equation(solution.answer, true));
  section.append(el('h2', t.solution), steps, answer);
  const button = el('button', route.answer ? t.hide : t.show, 'ep-button ep-primary');
  button.type = 'button';
  button.id = 'epReveal';
  button.setAttribute('aria-controls', section.id);
  button.setAttribute('aria-expanded', String(route.answer));
  button.prepend(icon('solution'));
  button.addEventListener('click', () => {
    route.answer = !route.answer;
    history.replaceState(history.state, '', href(pathState()));
    section.hidden = !route.answer;
    button.replaceChildren(icon('solution'), route.answer ? t.hide : t.show);
    button.setAttribute('aria-expanded', String(route.answer));
  });
  return [button, section];
}

function source(q, paper) {
  const info = el('aside', null, 'ep-source');
  const label = `${t.official} · ${paper.session[lang]} · ${t.pdfPage(q.pdfPage)}`;
  info.append(el('h2', t.source), external(label, pdfHref(paper, q.pdfPage), 'ep-text-link'));
  const match = q.relationship;
  if (match?.exercise) {
    const description = match.kind === 'exact' ? t.textbookMatch : t.textbookSubpart;
    info.append(el('p', `${description} · ${t.exercise(match.exercise, match.exerciseQuestion)}`));
    // These three exercise destinations lack the corresponding Tamil prompt in the reader.
    if (lang === 'en' || !match.id.startsWith('c10-2-ex2-10-')) {
      const query = new URLSearchParams({ class: '10', question: match.id, lang });
      info.append(link(t.textbook, `../index.html?${query}`, 'ep-text-link'));
    }
  }
  return info;
}

function questionPage(q, paper, chapter) {
  const body = [];
  const label = t.question(q.number);
  const prompt = contentFor(q);
  const backPaper = internal(t.backPaper, paperState(paper), 'ep-button', true);
  body.push(chapter ? internal(t.backChapter, chapterState(chapter), 'ep-text-link', true) : backPaper);
  if (hasWorked(q)) {
    const lesson = el('article', null, 'ep-lesson ep-surface');
    lesson.append(el('p', `${t.original} · ${t.marks(q.marks)}`, 'ep-muted'), renderPrompt(prompt),
      ...solutionPanel(catalogue.practice.index.solutions[q.id], prompt.correctOption));
    body.push(lesson);
    const group = chapter ? availableInChapter(chapter) : availableInPaper(paper);
    const index = group.findIndex(item => item.id === q.id);
    const nav = el('nav', null, 'ep-question-nav');
    nav.setAttribute('aria-label', t.adjacent);
    for (const [adjacent, text, direction] of [[group[index - 1], t.previous, 'previous'], [group[index + 1], t.next, 'next']]) {
      if (adjacent) {
        const action = internal(text, questionState(adjacent, paper, chapter));
        if (direction === 'previous') action.prepend(icon(direction));
        else action.append(icon(direction));
        action.rel = direction === 'previous' ? 'prev' : 'next';
        nav.append(action);
      }
    }
    if (nav.childElementCount) body.push(nav);
  } else {
    body.push(message(prompt ? t.noMedium : t.questionOnly), pdfLink(paper, q.pdfPage));
  }
  body.push(source(q, paper));
  if (chapter) body.push(backPaper);
  const crumbs = [[t.class10, {}], [t.papers, {}], [paper.session[lang], paperState(paper)], [label]];
  setPage(label, body, crumbs);
}

function originalPractice(item, chapter) {
  const lesson = el('article', null, 'ep-lesson ep-surface');
  const text = el('div', null, 'ep-question-text');
  text.append(el('p', item.question[lang], 'ep-prompt'), equation(item.questionMath, true));
  lesson.append(text);
  if (item.figure) {
    const figure = el('details', null, 'ep-details ep-figure');
    const image = el('img');
    image.src = item.figure.path;
    image.alt = item.figure.description[lang];
    image.loading = 'lazy';
    image.width = 320;
    image.height = 245;
    const summary = el('summary', t.figure);
    summary.append(icon('figure'));
    figure.append(summary, image, el('p', image.alt, 'ep-muted'));
    lesson.append(figure);
  }
  lesson.append(...solutionPanel(item));
  const references = titled('aside', t.relatedSources);
  for (const id of item.references) {
    const q = officialQuestions().find(row => row.id === id);
    const paper = q && selectedPaper(q.year);
    if (paper) references.append(external(`${paper.session[lang]} · ${t.question(q.number)}`,
      pdfHref(paper, q.pdfPage), 'ep-text-link'));
  }
  setPage(item.title[lang], [internal(t.backChapter, chapterState(chapter), 'ep-text-link', true), lesson, references],
    [[t.class10, {}], [t.chapters, chapterState()], [chapter[lang], chapterState(chapter)], [t.related]]);
}

function practiceLoading() {
  return catalogue.failed.has('practice')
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
  setPage(t.invalid, [message(t.invalidHelp), internal(t.clear, route.view === 'chapters' ? chapterState() : {}),
    internal(t.papers, {}, 'ep-text-link'), internal(t.chapters, chapterState(), 'ep-text-link')]);
}

function render() {
  if (route.grade === '12') return locked();
  if (route.grade !== '10' || !['papers', 'chapters'].includes(route.view)) return invalid();
  if (!catalogue.papers) {
    const failed = catalogue.failed.has('papers');
    return setPage(t.heading, [message(failed ? t.unavailable : slow ? t.slow : t.loading,
      { retry: failed, loading: !failed }), archiveLink()]);
  }
  const paper = route.paper && selectedPaper(route.paper);
  if (route.paper && !paper) return invalid();
  if ((route.view === 'chapters' || route.question) && !catalogue.practice) {
    return setPage(route.view === 'chapters' ? t.chapters : t.heading,
      [practiceLoading(), route.view === 'chapters' ? internal(t.papers, {}) : archiveLink()]);
  }
  const chapter = route.chapter && selectedChapter(route.chapter);
  if (route.chapter && (!chapter || route.view !== 'chapters')) return invalid();
  if (route.question) {
    const q = officialQuestions().find(item => item.id === route.question);
    if (q && (!paper || q.year === paper.year) && (!chapter || q.chapter === chapter.id)) {
      return questionPage(q, selectedPaper(q.year), chapter);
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

async function load() {
  if (busy) return;
  busy = true;
  slow = false;
  catalogue.failed.clear();
  render();
  const jobs = [];
  const timer = setTimeout(() => {
    slow = true;
    if (!catalogue.papers || (!catalogue.practice && (route.view === 'chapters' || route.paper || route.question))) render();
  }, 3000);
  if (!catalogue.papers) jobs.push(json('./manifest.json').then(data => {
    const papers = data.papers.filter(paper => paper.grade === 10 && paper.verification.status === 'verified');
    if (!papers.length) throw new Error('Empty paper catalogue');
    catalogue.papers = papers.sort((a, b) => b.year - a.year);
    catalogue.preview = data.gradeAccess?.['12']?.previewPath;
  }).catch(() => catalogue.failed.add('papers')).finally(render));
  if (!catalogue.practice) jobs.push(Promise.all([json('./intelligence.json'), json('./questions.json?v=2')]).then(([index, prompts]) => {
    if (!Array.isArray(index.questions) || !Array.isArray(index.chapters) ||
      !Array.isArray(index.practice) || !index.solutions || !prompts) throw new Error('Invalid question catalogue');
    catalogue.practice = { index, prompts };
  }).catch(() => catalogue.failed.add('practice')).finally(render));
  await Promise.all(jobs);
  clearTimeout(timer);
  busy = false;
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

function navigate(anchor) {
  const key = routeKey(anchor.href);
  if (key === routeKey()) return;
  rememberPosition(anchor);
  if (anchor.hasAttribute('data-exam-back') && history.state.parent === key) {
    backPending = true;
    history.back();
    return;
  }
  history.pushState({ exam: true, parent: routeKey() }, '', anchor.href);
  route = readRoute();
  render();
  scrollToView(anchor.hasAttribute('data-exam-back') ? positions.get(key) : null);
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

document.addEventListener('click', event => {
  const anchor = event.target.closest('a[data-exam-route]');
  if (!anchor || event.defaultPrevented || event.button !== 0 ||
    event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  navigate(anchor);
});

window.addEventListener('popstate', event => {
  backPending = false;
  route = readRoute();
  if (event.state?.exam) history.replaceState(event.state, '', href(pathState()));
  else {
    lang = route.lang || preferredLanguage();
    t = copy[lang];
  }
  render();
  scrollToView(event.state || positions.get(routeKey()));
});

for (const [id, locale] of [['epLangEn', 'en'], ['epLangTa', 'ta']]) {
  $(id).addEventListener('click', () => {
    if (lang === locale || backPending) return;
    const position = scrollY;
    const figure = content.querySelector('.ep-figure[open]');
    lang = locale;
    t = copy[lang];
    try { localStorage.setItem('triggle-language', lang); } catch { /* URL still carries the selection. */ }
    history.replaceState({ ...history.state, exam: true }, '', href(pathState()));
    render();
    if (figure) content.querySelector('.ep-figure')?.setAttribute('open', '');
    window.scrollTo(0, position);
  });
}

if (nativeApp) location.replace('../index.html');
else load();
})();
