'use strict';

// Project Lighthouse V2.1 — Exact Student Runtime Loader & Static Math/Figure Engine
// Reads the live authoring source in site/ WITHOUT mutating any student runtime or
// curriculum data, replicates app.js + student-records.js + math-notation.js + figure
// rendering deterministically in Node for static SEO page generation and validation.

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const REPO_ROOT = path.resolve(__dirname, '../..');
const SITE_ROOT = path.join(REPO_ROOT, 'site');
const PUBLIC_BASE = 'https://samacheermaths.in/site/';
const INR_SENTINEL = 'TRIGGLEINRSYMBOL';

const escAttr = s => String(s ?? '').replace(/[&<>"]/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
}[c]));

const escText = s => String(s ?? '').replace(/[&<>]/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;'
}[c]));

const VOID_TAGS = new Set(['img', 'br', 'hr', 'input', 'meta', 'link', 'path', 'circle', 'rect', 'line', 'polygon', 'polyline', 'ellipse']);

class MiniNode {
  constructor(tag, ns = null) {
    this.tagName = tag;
    this.ns = ns;
    this.attrs = new Map();
    this.children = [];
    this.parentNode = null;
    this.dataset = new Proxy({}, {
      set: (_, k, v) => {
        this.attrs.set('data-' + String(k).replace(/[A-Z]/g, m => '-' + m.toLowerCase()), String(v));
        return true;
      },
      get: (_, k) => this.attrs.get('data-' + String(k).replace(/[A-Z]/g, m => '-' + m.toLowerCase())),
    });
    this.style = {};
    this._rawHtml = null;
    this._text = null;
  }
  set className(v) { this.attrs.set('class', String(v)); }
  get className() { return this.attrs.get('class') || ''; }
  set id(v) { this.attrs.set('id', String(v)); }
  get id() { return this.attrs.get('id') || ''; }
  set type(v) { this.attrs.set('type', String(v)); }
  get type() { return this.attrs.get('type') || ''; }
  set disabled(v) { if (v) this.attrs.set('disabled', ''); else this.attrs.delete('disabled'); }
  get disabled() { return this.attrs.has('disabled'); }
  set hidden(v) { if (v) this.attrs.set('hidden', ''); else this.attrs.delete('hidden'); }
  get hidden() { return this.attrs.has('hidden'); }
  set textContent(v) { this._rawHtml = null; this.children = []; this._text = String(v ?? ''); }
  get textContent() {
    if (this._text !== null) return this._text;
    if (this._rawHtml !== null) return this._rawHtml.replace(/<[^>]+>/g, '');
    return this.children.map(c => typeof c === 'string' ? c : c.textContent).join('');
  }
  set innerHTML(v) { this._text = null; this.children = []; this._rawHtml = String(v ?? ''); }
  get innerHTML() {
    if (this._rawHtml !== null) return this._rawHtml;
    if (this._text !== null) return escText(this._text);
    return this.children.map(c => typeof c === 'string' ? escText(c) : c.toHtml()).join('');
  }
  setAttribute(k, v) { this.attrs.set(String(k), String(v)); }
  getAttribute(k) { return this.attrs.get(String(k)) ?? null; }
  hasAttribute(k) { return this.attrs.has(String(k)); }
  removeAttribute(k) { this.attrs.delete(String(k)); }
  append(...nodes) {
    for (const n of nodes) {
      if (n == null) continue;
      if (n instanceof MiniNode && n.tagName === 'fragment') {
        for (const ch of n.children) this.append(ch);
      } else {
        if (n instanceof MiniNode) n.parentNode = this;
        this.children.push(n);
      }
    }
  }
  appendChild(n) { this.append(n); return n; }
  after(...nodes) {
    if (!this.parentNode) return;
    const idx = this.parentNode.children.indexOf(this);
    if (idx < 0) return;
    const insert = [];
    for (const n of nodes) {
      if (n == null) continue;
      if (n instanceof MiniNode) n.parentNode = this.parentNode;
      insert.push(n);
    }
    this.parentNode.children.splice(idx + 1, 0, ...insert);
  }
  replaceChildren(...nodes) {
    this._rawHtml = null;
    this._text = null;
    this.children = [];
    this.append(...nodes);
  }
  addEventListener() {}
  focus() {}
  matches(sel) {
    if (!sel) return false;
    if (sel.startsWith('#')) return this.id === sel.slice(1);
    if (sel.startsWith('.')) return this.className.split(/\s+/).includes(sel.slice(1));
    const attrMatch = sel.match(/^([a-zA-Z0-9_-]+)?\[([^\]=]+)(?:="([^"]*)")?\]$/);
    if (attrMatch) {
      const [, tag, attr, val] = attrMatch;
      if (tag && this.tagName.toLowerCase() !== tag.toLowerCase()) return false;
      if (!this.attrs.has(attr)) return false;
      return val === undefined ? true : this.attrs.get(attr) === val;
    }
    return this.tagName.toLowerCase() === sel.toLowerCase();
  }
  closest(sel) {
    let cur = this;
    while (cur) {
      if (cur.matches && cur.matches(sel)) return cur;
      cur = cur.parentNode;
    }
    return null;
  }
  querySelectorAll(sel) {
    const out = [];
    const visit = node => {
      for (const ch of node.children) {
        if (ch instanceof MiniNode) {
          if (ch.matches(sel)) out.push(ch);
          visit(ch);
        }
      }
    };
    visit(this);
    return out;
  }
  querySelector(sel) {
    const found = this.querySelectorAll(sel)[0];
    if (found) return found;
    if (sel === 'title' && this._rawHtml && /<title\b[^>]*>[\s\S]*?<\/title>/i.test(this._rawHtml)) {
      const self = this;
      return {
        set textContent(v) {
          self._rawHtml = self._rawHtml.replace(/(<title\b[^>]*>)[\s\S]*?(<\/title>)/i, `$1${escText(v)}$2`);
        },
        get textContent() {
          const m = self._rawHtml.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
          return m ? m[1] : '';
        },
      };
    }
    return null;
  }
  get classList() {
    const self = this;
    return {
      add(...cs) {
        const cur = new Set(self.className.split(/\s+/).filter(Boolean));
        cs.forEach(c => cur.add(c));
        self.className = [...cur].join(' ');
      },
      remove(...cs) {
        const cur = new Set(self.className.split(/\s+/).filter(Boolean));
        cs.forEach(c => cur.delete(c));
        self.className = [...cur].join(' ');
      },
      contains(c) { return self.className.split(/\s+/).includes(c); },
      toggle(c, f) {
        const cur = new Set(self.className.split(/\s+/).filter(Boolean));
        if (f === undefined ? !cur.has(c) : f) cur.add(c); else cur.delete(c);
        self.className = [...cur].join(' ');
      }
    };
  }
  toHtml() {
    const styleStr = Object.entries(this.style)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => `${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}:${v}`).join(';');
    if (styleStr) this.attrs.set('style', styleStr);
    let out = '<' + this.tagName;
    if (this.tagName === 'svg' && !this.attrs.has('xmlns')) out += ' xmlns="http://www.w3.org/2000/svg"';
    for (const [k, v] of this.attrs) out += ` ${k}="${escAttr(v)}"`;
    const isSvgSelfClosing = this.ns === 'http://www.w3.org/2000/svg' && this._rawHtml === null && this._text === null && this.children.length === 0;
    if (VOID_TAGS.has(this.tagName) && this.ns !== 'http://www.w3.org/2000/svg') return out + '>';
    if (isSvgSelfClosing) return out + '/>';
    out += '>';
    if (this._rawHtml !== null) out += this._rawHtml;
    else if (this._text !== null) out += escText(this._text);
    else out += this.children.map(c => typeof c === 'string' ? escText(c) : c.toHtml()).join('');
    return out + `</${this.tagName}>`;
  }
}

const ch1SvgFigures = {
  'c10-1-1-2-q4': { src: './assets/grade10-ch1/ex1-2-q4.svg', alt: 'Arrow diagrams and coordinate plots for Exercise 1.2 Q4', altTa: 'பயிற்சி 1.2 வினா 4-க்கான அம்புக்குறிப் படங்கள் மற்றும் வரைபடங்கள்', caption: 'Original arrow diagram and plot representing relations in Exercise 1.2 Q4.', captionTa: 'பயிற்சி 1.2 வினா 4-இன் உறவுகளைக் குறிக்கும் அம்புக்குறிப் படம் மற்றும் வரைபடம்.' },
  'c10-1-1-2-q5': { src: './assets/grade10-ch1/ex1-2-q5.svg', alt: 'Arrow diagram mapping salaries to employees in Exercise 1.2 Q5', altTa: 'பயிற்சி 1.2 வினா 5-இல் ஊதியங்களைப் பணியாளர்களுடன் இணைக்கும் அம்புக்குறிப் படம்', caption: 'Original arrow diagram showing the salary-to-employee relation in Exercise 1.2 Q5.', captionTa: 'பயிற்சி 1.2 வினா 5-இல் ஊதியத்திற்கும் பணியாளர்களுக்கும் இடையிலான உறவைக் காட்டும் அம்புக்குறிப் படம்.' },
  'c10-1-1-3-q4': { src: './assets/grade10-ch1/figure1-16.svg', alt: 'Piecewise linear graph of y = f(x) passing through (0, 9), (4, 3), (7, 6) and (10, 0)', altTa: '(0, 9), (4, 3), (7, 6) மற்றும் (10, 0) வழியாகச் செல்லும் y = f(x) வரைபடம் (படம் 1.16)', caption: 'Original diagram replacing Fig. 1.16 for Exercise 1.3 Q4.', captionTa: 'பயிற்சி 1.3 வினா 4-க்கான படம் 1.16 வரைபடம்.' },
  'c10-1-1-3-q7': { src: './assets/grade10-ch1/figure1-17.svg', alt: 'Open cuboid tray folded from a 24 cm square with x by x corner cut-outs', altTa: '24 செ.மீ சதுரத் தாளின் மூலைகளில் x × x சதுரங்களை வெட்டி மடித்து உருவாக்கும் திறந்த பெட்டி (படம் 1.17)', caption: 'Original diagram replacing Fig. 1.17 for Exercise 1.3 Q7.', captionTa: 'பயிற்சி 1.3 வினா 7-க்கான படம் 1.17 வரைபடம்.' },
  'c10-1-1-3-q10': { src: './assets/grade10-ch1/ex1-3-q10.svg', srcTa: './assets/grade10-ch1/ex1-3-q10-ta.svg', alt: 'Data table and linear plot y = 0.9x + 24.5 for forehand length vs height', altTa: 'முன்கை நீளம் மற்றும் உயரத்திற்கான தரவு அட்டவணையும் y = 0.9x + 24.5 நேர்க்கோட்டு வரைபடமும்', caption: 'Original data table and linear plot for Exercise 1.3 Q10.', captionTa: 'பயிற்சி 1.3 வினா 10-க்கான தரவு அட்டவணை மற்றும் நேர்க்கோட்டு வரைபடம்.' },
  'c10-1-1-4-q1': { src: './assets/grade10-ch1/figure1-4-graphs.svg', alt: 'Four vertical line test graphs (i) through (iv) in Exercise 1.4 Q1', altTa: 'பயிற்சி 1.4 வினா 1-க்கான நான்கு குத்துக்கோடு சோதனை வரைபடங்கள் (i)–(iv)', caption: 'Original vertical-line-test graphs replacing Fig. 1.4 graphs for Exercise 1.4 Q1.', captionTa: 'பயிற்சி 1.4 வினா 1-க்கான குத்துக்கோடு சோதனை வரைபடங்கள் (படம் 1.18).' },
  'c10-1-1-4-q2': { src: './assets/grade10-ch1/ex1-4-q2.svg', srcTa: './assets/grade10-ch1/ex1-4-q2-ta.svg', alt: 'Arrow diagram, table and graph of f(x) = x/2 - 1 from A to B with 9 unmapped', altTa: 'f(x) = x/2 - 1 சார்பிற்கான அம்புக்குறிப் படம், அட்டவணை மற்றும் வரைபடம் (பயிற்சி 1.4 வினா 2)', caption: 'Original arrow diagram, table and plot for Exercise 1.4 Q2.', captionTa: 'பயிற்சி 1.4 வினா 2-க்கான அம்புக்குறிப் படம், அட்டவணை மற்றும் வரைபடம்.' },
  'c10-1-1-4-q3': { src: './assets/grade10-ch1/ex1-4-q3.svg', srcTa: './assets/grade10-ch1/ex1-4-q3-ta.svg', alt: 'Many-to-one arrow diagram, table and graph for f = {(1,2),(2,2),(3,2),(4,3),(5,4)}', altTa: 'f = {(1,2),(2,2),(3,2),(4,3),(5,4)} சார்பிற்கான அம்புக்குறிப் படம், அட்டவணை மற்றும் வரைபடம் (பயிற்சி 1.4 வினா 3)', caption: 'Original arrow diagram, table and graph for Exercise 1.4 Q3.', captionTa: 'பயிற்சி 1.4 வினா 3-க்கான அம்புக்குறிப் படம், அட்டவணை மற்றும் வரைபடம்.' },
  'g9-ch7-ex7.1-q6': { src: './assets/grade9-ch7/ex7-1-q6.svg', alt: 'Outer triangle ABC with BC = 42 cm and CA = 34 cm, containing shaded right triangle ABD with AD = 12 cm, BD = 16 cm, and right angle at D.', altTa: 'BC = 42 செ.மீ, CA = 34 செ.மீ கொண்ட முக்கோணம் ABC-க்குள் AD = 12 செ.மீ, BD = 16 செ.மீ மற்றும் D-இல் செங்கோணம் கொண்ட நிழலிடப்பட்ட முக்கோணம் ABD.', caption: 'Textbook Fig. 7.8: Shaded right triangle ABD inside ΔABC', captionTa: 'பாடநூல் படம் 7.8: ΔABC-க்குள் நிழலிடப்பட்ட செங்கோண முக்கோணம் ABD' },
  'g9-ch4-ex4.1-q4': { src: './assets/grade9-ch4/ex4-1-q4.svg', alt: 'Two triangles ABC and FDE showing corresponding equal angles 60 and 70 deg with AB=DF.', altTa: 'ABC, DEF முக்கோணங்களில் AB = DF. B, D இல் 60°; C, E இல் 70°.', caption: 'Triangles ABC and DEF with the given angles and equal sides.', captionTa: 'கொடுக்கப்பட்ட கோணங்களும் சமப் பக்கங்களும் உள்ள ABC, DEF முக்கோணங்கள்.' },
  'g9-ch4-ex4.2-q3': { src: './assets/grade9-ch4/ex4-2-q3.svg', alt: 'Rectangle ABCD with diagonals AC and BD intersecting at O, showing angle OAB = 46 deg.', altTa: 'செவ்வக மூலைவிட்டங்கள் O-இல் சமமாக வெட்டும்', caption: 'Rectangle diagonals bisect equally at O', captionTa: 'செவ்வக மூலைவிட்டங்கள் O-இல் சமமாக வெட்டும்' },
  'g9-ch4-ex4.2-q4': { src: './assets/grade9-ch4/ex4-2-q4.svg', alt: 'Rhombus with perpendicular diagonals bisecting into right triangle legs 6 cm and 8 cm.', altTa: 'சாய்சதுர மூலைவிட்டங்கள் 90°-இல் இருசமக்கூறிடும்', caption: 'Rhombus diagonals bisect at 90° (legs 6 cm, 8 cm)', captionTa: 'சாய்சதுர மூலைவிட்டங்கள் 90°-இல் இருசமக்கூறிடும்' },
  'g9-ch4-ex4.2-q6': { src: './assets/grade9-ch4/ex4-2-q6.svg', alt: 'Triangle ABP and parallelogram ABCD sharing base AB between parallel lines.', altTa: 'ஒரே அடி AB மற்றும் இணைகோடுகளுக்கு இடைப்பட்ட முக்கோணமும் இணைகரமும்', caption: 'Triangle and parallelogram on the same base AB between parallels', captionTa: 'ஒரே அடி AB மற்றும் இணைகோடுகளுக்கு இடைப்பட்ட முக்கோணமும் இணைகரமும்' },
  'g9-ch4-ex4.3-q1': { src: './assets/grade9-ch4/ex4-3-q1.svg', alt: 'Circle with diameter 52 cm and chord 20 cm. A perpendicular from O meets the chord.', altTa: '52 செமீ விட்டமும் 20 செமீ நாணும் உள்ள வட்டம். O இலிருந்து நாணுக்குச் செங்குத்து வரையப்பட்டுள்ளது.', caption: 'Diameter 52 cm and chord 20 cm.', captionTa: 'விட்டம் 52 செமீ, நாண் 20 செமீ.' },
  'g9-ch4-ex4.3-q2': { src: './assets/grade9-ch4/ex4-3-q2.svg', alt: 'Circle centre O, distance 8 cm to chord 30 cm, radius r to find.', altTa: 'அரை நாண் 15 செ.மீ, தொலைவு 8 செ.மீ, ஆரம் r = ?', caption: 'Chord 30 cm, perpendicular distance 8 cm.', captionTa: 'நாண் 30 செமீ, செங்குத்துத் தொலைவு 8 செமீ.' },
  'g9-ch4-ex4.3-q4': { src: './assets/grade9-ch4/ex4-3-q4.svg', alt: 'Circle centre O, radius 15 cm, perpendicular distance 12 cm to chord AB.', altTa: 'ஆரம் 15 செ.மீ, தொலைவு 12 செ.மீ, நாண் நீளம் AB = ?', caption: 'Radius 15 cm, distance 12 cm, full chord AB = ?', captionTa: 'ஆரம் 15 செ.மீ, தொலைவு 12 செ.மீ, நாண் நீளம் AB = ?' },
  'g9-ch4-ex4.3-q6': { src: './assets/grade9-ch4/ex4-3-q6.svg', alt: 'Two intersecting circles of radii 5 cm and 3 cm with centre distance 4 cm.', altTa: 'ஆரங்கள் 5 செ.மீ, 3 செ.மீ; மையத் தொலைவு 4 செ.மீ', caption: 'Radii 5 cm and 3 cm, centre distance 4 cm (3-4-5 right triangle)', captionTa: 'ஆரங்கள் 5 செ.மீ, 3 செ.மீ; மையத் தொலைவு 4 செ.மீ' },
};

const slugify = str => String(str || '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

function exerciseSlug(exercise) {
  const raw = String(exercise || '').trim();
  if (/\.unit$/i.test(raw)) return 'unit-exercise-' + raw.split('.')[0];
  return 'exercise-' + raw.replace(/\./g, '-');
}

function chapterSlug(chapter) {
  return `chapter-${chapter.number}-${slugify(chapter.title.en)}`;
}

function exerciseRoute(grade, chapter, exercise, lang = 'en') {
  const cSlug = chapterSlug(chapter);
  const eSlug = exerciseSlug(exercise);
  const relPath = lang === 'ta'
    ? `ta/class-${grade}/${cSlug}/${eSlug}/`
    : `class-${grade}/${cSlug}/${eSlug}/`;
  const depth = lang === 'ta' ? 4 : 3;
  const siteRelPrefix = '../'.repeat(depth);
  return {
    relPath,
    filePath: relPath + 'index.html',
    canonicalUrl: PUBLIC_BASE + relPath,
    siteRelPrefix,
    chapterSlug: cSlug,
    exerciseSlug: eSlug,
  };
}

function loadCurriculumRuntime() {
  const rawKatex = require(path.join(SITE_ROOT, 'assets/vendor/katex/katex.min.js'));
  const prepareRecords = require(path.join(SITE_ROOT, 'assets/student-records.js'));
  const html = fs.readFileSync(path.join(SITE_ROOT, 'index.html'), 'utf8');
  const scriptFiles = [...html.matchAll(/<script(?: defer)? src="\.\/([^"]+?)(?:\?[^"<>]*)?"><\/script>/g)].map(m => m[1]);

  const katexTelemetry = {
    totalCalls: 0,
    currencyNormalized: 0,
    strictWarnings: [],
    metricWarnings: [],
    parseErrors: [],
  };

  // Currency-safe KaTeX wrapper: resolves KaTeX Main-Regular missing character
  // metrics for ₹ (\char"20B9) WITHOUT mutating any curriculum source record,
  // preserving the exact ₹ glyph in both HTML and MathML.
  const safeKatex = {
    ...rawKatex,
    renderToString(latex, options = {}) {
      katexTelemetry.totalCalls++;
      const hasCurrency = typeof latex === 'string' && (/\\char"20B9|₹/.test(latex));
      const input = hasCurrency ? latex.replace(/\\char"20B9|₹/g, INR_SENTINEL) : latex;
      if (hasCurrency) katexTelemetry.currencyNormalized++;
      const origWarn = console.warn;
      console.warn = (...args) => {
        katexTelemetry.metricWarnings.push(args.join(' '));
      };
      try {
        const rendered = rawKatex.renderToString(input, {
          ...options,
          throwOnError: true,
          trust: false,
          strict: (code, msg) => {
            katexTelemetry.strictWarnings.push({ code, msg, latex: String(latex).slice(0, 120) });
            return 'error';
          },
        });
        return hasCurrency ? rendered.replaceAll(INR_SENTINEL, '₹') : rendered;
      } catch (err) {
        katexTelemetry.parseErrors.push({ message: err.message, latex: String(latex).slice(0, 120) });
        throw err;
      } finally {
        console.warn = origWarn;
      }
    },
  };

  const doc = {
    documentElement: { lang: 'en' },
    fonts: { ready: { then() {} }, addEventListener() {} },
    createElement: tag => new MiniNode(tag),
    createElementNS: (ns, tag) => new MiniNode(tag, ns),
    createTextNode: text => String(text),
    createDocumentFragment: () => new MiniNode('fragment'),
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
  };

  const getComputedStyle = () => ({
    getPropertyValue: () => '',
    fontSize: '16px',
    fill: '#1f2937',
  });

  class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  const win = {
    katex: safeKatex,
    document: doc,
    getComputedStyle,
    ResizeObserver,
    location: { href: PUBLIC_BASE, search: '', pathname: '/site/' },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    addEventListener() {},
  };

  const ctx = vm.createContext({
    window: win,
    document: doc,
    getComputedStyle,
    ResizeObserver,
    console,
    URL,
    URLSearchParams,
    Intl,
  });

  const skipBrowserOnly = new Set([
    'assets/vendor/katex/katex.min.js',
    'assets/app.js',
    'assets/quiet-reader.js',
    'assets/visual-lessons.js',
    'assets/triggle-pwa.js',
    'assets/discovery.js',
    'assets/phase2-lab.js',
    'assets/living-concepts.js',
    'assets/chapter-hub.js',
    'assets/matrix-core.js',
    'assets/matrix-concepts.js',
    'assets/why-step-g9.js',
    'assets/why-step-g10.js',
  ]);

  for (const file of scriptFiles) {
    if (skipBrowserOnly.has(file)) continue;
    try {
      new vm.Script(fs.readFileSync(path.join(SITE_ROOT, file), 'utf8'), { filename: file }).runInContext(ctx);
    } catch {
      // Non-essential interactive concept canvases are skipped cleanly.
    }
  }

  const classes = prepareRecords(win);
  const curriculum = win.TRIGGLE_CURRICULUM;

  // Exact ordering & textbook filtering matching chapter-hub.js + app.js
  const exerciseOrder = new Intl.Collator(undefined, { numeric: true });
  const textbookParts = 'i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi xvii xviii xix xx'.split(' ');
  const textbookPosition = item => {
    const match = item.id.match(/-q(\d*)((?:-[a-z]+)*)$/);
    if (!match) return [Number.MAX_SAFE_INTEGER];
    const parts = match[2].split('-').slice(1).map(part => {
      const roman = textbookParts.indexOf(part);
      return roman < 0 ? 100 + part.charCodeAt(0) : roman + 1;
    });
    return [Number(match[1]), ...parts];
  };
  const compareTextbookPositions = (first, second) => {
    const left = textbookPosition(first), right = textbookPosition(second);
    for (let i = 0; i < Math.max(left.length, right.length); i++) {
      const diff = (left[i] ?? 0) - (right[i] ?? 0);
      if (diff) return diff;
    }
    return 0;
  };
  const textbookExercises = questions => {
    const items = questions.filter(q => q.kind !== 'practice' && /^(?:Exercise|Unit Exercise)\b/i.test(q.label?.en || ''));
    const canonicalLabels = new Set(items.filter(q => !/^c10-6-6-/.test(q.id)).map(q => String(q.label?.en || '')));
    return items.filter(q => !/^c10-6-6-/.test(q.id) || !canonicalLabels.has(String(q.label?.en || '')));
  };

  const exercises = [];
  const chapters = [];

  for (const grade of [9, 10]) {
    const gradeRow = curriculum.grades.find(r => r.grade === grade);
    const allGradeItems = classes[grade].items;
    for (const chapter of gradeRow.chapters) {
      chapters.push({ grade, chapter });
      const ids = new Set([...(chapter.legacyQuestionIds || []), ...(chapter.textbookQuestionIds || [])]);
      const chItems = allGradeItems.filter(item =>
        ids.has(item.id) ||
        (grade === 10 && Number(chapter.number) === 1 && String(item.chapter) === '1' && item.kind === 'textbook')
      );
      const sorted = textbookExercises(chItems)
        .map(raw => win.TriggleG9Ch5Overrides?.get(raw.id) || raw)
        .sort((a, b) => exerciseOrder.compare(String(a.exercise || ''), String(b.exercise || '')) || compareTextbookPositions(a, b));

      const grouped = new Map();
      for (const item of sorted) {
        if (!grouped.has(item.exercise)) grouped.set(item.exercise, []);
        grouped.get(item.exercise).push(item);
      }
      for (const [exercise, items] of grouped) {
        exercises.push({
          key: `g${grade}-${chapter.id}-${exercise}`,
          grade,
          chapter,
          exercise,
          isUnitExercise: /\.unit$/i.test(exercise),
          items,
          enRoute: exerciseRoute(grade, chapter, exercise, 'en'),
          taRoute: exerciseRoute(grade, chapter, exercise, 'ta'),
        });
      }
    }
  }

  return {
    window: win,
    document: doc,
    classes,
    curriculum,
    chapters,
    exercises,
    ch1SvgFigures,
    katexTelemetry,
    MiniNode,
  };
}

module.exports = {
  REPO_ROOT,
  SITE_ROOT,
  PUBLIC_BASE,
  MiniNode,
  ch1SvgFigures,
  slugify,
  exerciseSlug,
  chapterSlug,
  exerciseRoute,
  loadCurriculumRuntime,
  escAttr,
  escText,
};
