// Loaded only by the Android student release and its build tools.
(() => {
  'use strict';

  const grades = Object.freeze([10]);
  const allowsGrade = grade => grades.includes(Number(grade));
  const chapterId = (id, grade) => typeof id === 'string' && new RegExp(`^g${grade}-ch[1-9]\\d*$`).test(id);
  const questionId = (id, grade) => typeof id === 'string' && new RegExp(`^[cg]${grade}-[\\w.-]+$`).test(id);
  const excludedModule = /(?:^|[/_-])(?:exam-papers|question-papers|exam-intelligence|g1[12]-preview|teacher-review|reviewer|dashboard|class9-classic)(?:[./_?-]|$)/i;
  const retiredOrHigherGrade = /(?:^|[/_-])(?:g|c|grade[-_]?|class[-_]?)(?:9|1[12])(?:[./_-]|$)/i;
  const excludedPath = path => excludedModule.test(path) || retiredOrHigherGrade.test(path);

  function isExcludedRoute(url) {
    // Legacy paths and fragments can also be percent encoded.
    try {
      if (excludedPath(decodeURIComponent(url.pathname)) || excludedPath(decodeURIComponent(url.hash.slice(1)))) return true;
    } catch {
      return true;
    }
    const p = url.searchParams;
    return p.getAll('class').some(grade => !allowsGrade(grade) || grade !== '10') ||
      ['chapter', 'question', 'section', 'module'].some(key => p.getAll(key).some(excludedPath));
  }

  function homeUrl(url, base) {
    const home = new URL('/index.html', base);
    const lang = url.searchParams.get('lang');
    if (lang === 'en' || lang === 'ta') home.searchParams.set('lang', lang);
    return home;
  }

  function supportedCurriculum(curriculum) {
    return {
      ...curriculum,
      grades: curriculum.grades.filter(row => allowsGrade(row.grade)),
      sources: curriculum.sources.filter(source => !excludedPath(source.id)),
    };
  }

  function allowsSyncEntry(entry) {
    switch (entry.kind) {
      case 'curriculum':
        return entry.id === 'curriculum-meta' && entry.path === 'sync/curriculum.json' && entry.grade === null && entry.chapterId === null;
      case 'media-index':
        return entry.id === 'video-references' && entry.path === 'sync/video-lessons.json' && entry.grade === null && entry.chapterId === null;
      case 'search':
        return grades.includes(entry.grade) && entry.chapterId === null &&
          entry.id === `search-g${entry.grade}` && entry.path === `sync/search-g${entry.grade}.json`;
      case 'chapter':
        return grades.includes(entry.grade) && chapterId(entry.chapterId, entry.grade) &&
          entry.id === `chapter-${entry.chapterId}` && entry.path === `sync/chapters/${entry.chapterId}.json`;
      default:
        return false;
    }
  }

  // Validate identifiers and links in structured fields without scanning mathematical prose.
  function hasExcludedReferences(value) {
    if (!value || typeof value !== 'object') return false;
    return Object.entries(value).some(([key, child]) => {
      if (excludedModule.test(key) || ['module', 'modules', 'downloads'].includes(key)) return true;
      if (['grade', 'classNum'].includes(key) && !grades.includes(child)) return true;
      if (typeof child === 'string') {
        if (/^(?:id|.*(?:Id|Href|Url|Path|Src)|href|src|url|path|poster|file|svg)$/i.test(key)) {
          try {
            const route = new URL(child, 'https://app.samacheermaths.local/');
            return isExcludedRoute(route);
          } catch {
            return true;
          }
        }
        if (/Ids$/.test(key) || Array.isArray(value)) return excludedPath(child);
      }
      return hasExcludedReferences(child);
    });
  }

  function allowsSyncPayload(entry, data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    if (entry.kind === 'curriculum') {
      const curriculum = data.curriculum;
      if (data.schemaVersion !== 1 || !Array.isArray(curriculum?.grades) || !Array.isArray(curriculum.sources)) return false;
      if (!curriculum.sources.every(source => typeof source?.id === 'string')) return false;
      if (curriculum.grades.length !== grades.length ||
          !grades.every(grade => curriculum.grades.some(row => row?.grade === grade && Array.isArray(row.chapters) &&
            row.chapters.every(chapter => chapterId(chapter?.id, grade))))) return false;
      // The public manifest still carries legacy textbook provenance alongside the supported grades.
      return !hasExcludedReferences(supportedCurriculum(curriculum)) &&
        Object.keys(data).every(key => key === 'schemaVersion' || key === 'curriculum');
    }
    if (entry.kind === 'chapter') {
      if (data.schemaVersion !== 1 || data.grade !== entry.grade || data.chapterId !== entry.chapterId) return false;
      const validQuestion = record => questionId(record?.id, entry.grade);
      if (!Array.isArray(data.items) || !data.items.every(item => validQuestion(item) && item.classNum === entry.grade) ||
          !Array.isArray(data.math) || !data.math.every(validQuestion)) return false;
    } else if (entry.kind === 'search') {
      return Object.entries(data).every(([id, prompt]) => questionId(id, entry.grade) &&
        (typeof prompt === 'string' || (typeof prompt?.en === 'string' && typeof prompt?.ta === 'string')));
    } else if (entry.kind === 'media-index') {
      const validQuestion = record => grades.some(grade => questionId(record?.questionId, grade));
      if (data.schemaVersion !== 1 || !Array.isArray(data.lessons) || !data.lessons.every(validQuestion) ||
          !Array.isArray(data.plans) || !data.plans.every(validQuestion)) return false;
    }
    return !hasExcludedReferences(data);
  }

  const policy = Object.freeze({
    grades, allowsGrade, chapterId, questionId, excludedPath, isExcludedRoute, homeUrl,
    supportedCurriculum, allowsSyncEntry, allowsSyncPayload,
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = policy;
  else {
    window.SamacheerAndroidRelease = policy;
    const url = new URL(location.href);
    if (isExcludedRoute(url)) history.replaceState(null, '', homeUrl(url, url));
  }
})();
