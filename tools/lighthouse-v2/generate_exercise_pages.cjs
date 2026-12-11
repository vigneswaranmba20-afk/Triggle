'use strict';

// Project Lighthouse V2.1 — Full 258-Page Bilingual Static Exercise Generator
// Generates all 129 English + 129 Tamil static exercise & unit-exercise pages into
// build/lighthouse-v2/site/ with strict private noindex protection.
// Never mutates site/, live production assets, curriculum math/Tamil data, or the 40-URL sitemap.

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const {
  REPO_ROOT,
  SITE_ROOT,
  PUBLIC_BASE,
  MiniNode,
  ch1SvgFigures,
  loadCurriculumRuntime,
  escAttr,
  escText,
} = require('./runtime_loader.cjs');

const DEFAULT_OUT_DIR = path.join(REPO_ROOT, 'build/lighthouse-v2/site');

const UI = {
  en: {
    brand: 'Samacheer Maths',
    home: 'Home',
    classLabel: g => `Class ${g}`,
    chapterLabel: n => `Chapter ${n}`,
    exerciseLabel: ex => (/\.unit$/i.test(ex) ? `Unit Exercise ${ex.split('.')[0]}` : `Exercise ${ex}`),
    questionsCount: n => `${n} ${n === 1 ? 'question' : 'questions'}`,
    openInteractive: 'Open in interactive app',
    openQuestionInteractive: 'Practice interactively',
    allChapterExercises: 'All exercises in this chapter',
    switchLang: 'தமிழ் (Tamil)',
    switchLangShort: 'தமிழ்',
    solution: 'Step-by-step solution',
    finalAnswer: 'Final answer',
    hint: 'Hint',
    mcqOptionsLabel: 'Multiple choice options',
    scrollableTable: 'Scrollable data table',
    scrollableMath: 'Scrollable mathematical expression',
    stepLabel: n => `Step ${n}`,
    prevExercise: 'Previous exercise',
    nextExercise: 'Next exercise',
    jumpToQuestion: 'Jump to question',
    skipToContent: 'Skip to exercise solutions',
    difficulty: { easy: 'Easy', medium: 'Medium', difficult: 'Difficult' },
    textbookFigure: '2025 Tamil Nadu mathematics textbook figure',
    inlineFigureNote: 'Reconstructed from the measurements in this question.',
    provenanceTitle: 'Editorial & Textbook Verification Status',
    provenanceNote: 'Runtime records are complete and KaTeX-validated for this exercise. Independent teacher editorial certification against the prescribed 2025 Tamil Nadu State Board textbook edition remains tracked per chapter.',
    previewBanner: 'Lighthouse V2.1 Private Staging Preview — noindex, nofollow (not deployed to production)',
    footerCopy: '© 2026 VER labs · Free, ad-free, offline-capable Samacheer Kalvi Mathematics for Classes 9 & 10.',
  },
  ta: {
    brand: 'சமச்சீர் கணிதம்',
    home: 'முகப்பு',
    classLabel: g => (g === 9 ? 'ஒன்பதாம் வகுப்பு' : 'பத்தாம் வகுப்பு'),
    chapterLabel: n => `அத்தியாயம் ${n}`,
    exerciseLabel: ex => (/\.unit$/i.test(ex) ? `அலகுப் பயிற்சி ${ex.split('.')[0]}` : `பயிற்சி ${ex}`),
    questionsCount: n => `${n} வினாக்கள்`,
    openInteractive: 'செயல்வழி செயலியில் திற',
    openQuestionInteractive: 'செயல்வழியில் பயிற்சி செய்க',
    allChapterExercises: 'இந்த அத்தியாயத்தின் அனைத்து பயிற்சிகள்',
    switchLang: 'English (ஆங்கிலம்)',
    switchLangShort: 'EN',
    solution: 'படிப்படியான தீர்வு',
    finalAnswer: 'இறுதி விடை',
    hint: 'குறிப்பு',
    mcqOptionsLabel: 'பலவுள் தெரிவு விருப்பங்கள்',
    scrollableTable: 'உருட்டிப் பார்க்கக்கூடிய தரவு அட்டவணை',
    scrollableMath: 'உருட்டிப் பார்க்கக்கூடிய கணிதக் கோவை',
    stepLabel: n => `படி ${n}`,
    prevExercise: 'முந்தைய பயிற்சி',
    nextExercise: 'அடுத்த பயிற்சி',
    jumpToQuestion: 'வினாவிற்குச் செல்லவும்',
    skipToContent: 'பயிற்சித் தீர்வுகளுக்குச் செல்லவும்',
    difficulty: { easy: 'எளிது', medium: 'நடுத்தரம்', difficult: 'கடினம்' },
    textbookFigure: '2025 தமிழ்நாடு கணிதப் பாடநூல் படம்',
    inlineFigureNote: 'வினாவின் அளவுகளிலிருந்து மீண்டும் வரையப்பட்ட படம்.',
    provenanceTitle: 'ஆசிரியர் மீளாய்வு மற்றும் பாடநூல் சரிபார்ப்பு நிலை',
    provenanceNote: 'இந்தப் பயிற்சியின் அனைத்து வினாக்களும் படிப்படியான தீர்வுகளும் KaTeX சரிபார்ப்புடன் தயாராக உள்ளன. 2025 தமிழ்நாடு பாடநூல் மற்றும் தமிழ் ஆசிரியரின் சுயாதீன சான்றிதழ் அத்தியாய வாரியாகப் பதிவு செய்யப்படுகிறது.',
    previewBanner: 'Lighthouse V2.1 தனிப்பட்ட முன்னோட்டம் — noindex, nofollow (பொதுத் தளத்தில் வெளியிடப்படவில்லை)',
    footerCopy: '© 2026 VER labs · 9 மற்றும் 10 ஆம் வகுப்புகளுக்கான இலவச, விளம்பரமில்லாத சமச்சீர் கல்வி கணிதம்.',
  },
};

function buildPageCss(siteRelPrefix) {
  return `
@font-face{font-family:'Noto Sans Tamil';src:url('${siteRelPrefix}assets/vendor/noto-sans-tamil/tamil.woff2') format('woff2');font-weight:400 700;font-style:normal;font-display:swap}
:root{
  --bg:#f8f9fc;--surface:#ffffff;--surface-alt:#f1f4fa;--ink:#1b2234;--ink-muted:#4d5873;
  --accent:#3730a3;--accent-soft:#eef2ff;--emerald:#047857;--emerald-soft:#ecfdf5;
  --border:#dbe2f0;--radius:12px;--font-sans:system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans Tamil',sans-serif;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--font-sans);font-size:16px;line-height:1.65;overflow-x:clip}
.skip-link{position:absolute;left:-9999px;top:0;background:var(--accent);color:#fff;padding:10px 14px;border-radius:0 0 8px 0;z-index:100;text-decoration:none;font-weight:600}
.skip-link:focus{left:0}
.preview-banner{background:#fef3c7;color:#78350f;border-bottom:1px solid #fcd34d;font-size:12.5px;padding:6px 14px;text-align:center}
.site-header{background:var(--surface);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:20}
.header-inner{max-width:920px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.brand-link{display:inline-flex;align-items:center;gap:8px;text-decoration:none;color:var(--ink);font-weight:700;font-size:17px}
.brand-link img{width:28px;height:28px;border-radius:6px}
.header-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.pill-link{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--accent);text-decoration:none;font-size:13.5px;font-weight:600}
.pill-link:hover,.pill-link:focus-visible{background:var(--accent-soft);border-color:var(--accent)}
.pill-link.primary{background:var(--accent);color:#fff;border-color:var(--accent)}
.pill-link.primary:hover,.pill-link.primary:focus-visible{background:#312e81}
.page-shell{max-width:920px;margin:0 auto;padding:16px}
.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:13.5px;color:var(--ink-muted);margin:0 0 14px}
.breadcrumb a{color:var(--accent);text-decoration:none}
.breadcrumb a:hover,.breadcrumb a:focus-visible{text-decoration:underline}
.breadcrumb .sep{color:#94a3b8}
.hero-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:18px 18px 16px;margin-bottom:16px}
.hero-eyebrow{font-size:12.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--accent);margin:0 0 4px}
.hero-card h1{font-size:clamp(22px,5vw,30px);line-height:1.28;margin:0 0 8px;color:var(--ink)}
.hero-sub{margin:0 0 12px;color:var(--ink-muted);font-size:15px}
.hero-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.meta-chip{display:inline-flex;align-items:center;padding:3px 10px;border-radius:999px;background:var(--surface-alt);color:var(--ink-muted);font-size:13px;font-weight:600}
.question-toc{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;padding-top:10px;border-top:1px solid var(--border)}
.question-toc a{display:inline-flex;align-items:center;justify-content:center;min-width:34px;padding:4px 9px;border-radius:8px;background:var(--surface-alt);color:var(--accent);text-decoration:none;font-size:13px;font-weight:600;border:1px solid transparent}
.question-toc a:hover,.question-toc a:focus-visible{background:var(--accent-soft);border-color:var(--accent)}
.question-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:18px;margin-bottom:16px;scroll-margin-top:68px}
.question-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--surface-alt)}
.question-head h2{margin:0;font-size:clamp(17px,4.2vw,20px);line-height:1.35;color:var(--ink)}
.question-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.diff-badge{font-size:12px;font-weight:700;padding:2px 9px;border-radius:999px;background:var(--surface-alt);color:var(--ink-muted)}
.diff-badge[data-level="easy"]{background:#ecfdf5;color:#065f46}
.diff-badge[data-level="medium"]{background:#eff6ff;color:#1e40af}
.diff-badge[data-level="difficult"]{background:#fef2f2;color:#991b1b}
.deep-link{font-size:12.5px;font-weight:600;color:var(--accent);text-decoration:none;padding:2px 8px;border-radius:6px;background:var(--accent-soft)}
.deep-link:hover,.deep-link:focus-visible{text-decoration:underline}
.question-prompt{font-size:clamp(16px,4vw,18px);line-height:1.65;margin:0 0 12px;overflow-wrap:anywhere}
.g9-question-option{display:inline-block;margin-right:14px;margin-top:4px;max-width:100%}
.mcq-options-wrap{margin:12px 0 14px;padding:12px;border-radius:10px;background:var(--surface-alt);border:1px solid var(--border)}
.mcq-options-label{font-size:12.5px;font-weight:700;color:var(--ink-muted);margin:0 0 8px}
.mcq-options{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px}
.mcq-option{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px 11px;font-size:15.5px;line-height:1.5;overflow-wrap:anywhere}
.mcq-marker{font-weight:700;color:var(--accent);margin-right:6px}
.triggle-table-wrap{width:100%;max-width:100%;overflow-x:auto;margin:12px 0;border:1px solid var(--border);border-radius:10px;background:var(--surface);-webkit-overflow-scrolling:touch}
.triggle-table-wrap:focus-visible,.triggle-tex:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.triggle-data-table{width:100%;border-collapse:collapse;font-size:14.5px;min-width:260px}
.triggle-data-table caption{caption-side:top;text-align:left;padding:8px 12px;font-size:13px;font-weight:700;color:var(--ink-muted);background:var(--surface-alt);border-bottom:1px solid var(--border)}
.triggle-data-table th,.triggle-data-table td{padding:8px 10px;border:1px solid var(--border);text-align:left;vertical-align:middle}
.triggle-data-table thead th{background:var(--surface-alt);font-weight:700;color:var(--ink)}
.triggle-data-table tbody th{font-weight:600;background:#fafbfe}
.question-figure{margin:12px 0 14px;padding:12px;border:1px solid var(--border);border-radius:10px;background:#fff;text-align:center}
.question-figure img,.question-figure svg{display:block;max-width:100%;height:auto;margin:0 auto}
.question-figure figcaption{margin-top:8px;font-size:13px;color:var(--ink-muted);text-align:left}
.question-hint{margin:10px 0 12px;padding:9px 12px;border-left:3px solid var(--accent);background:var(--accent-soft);border-radius:0 8px 8px 0;font-size:14.5px}
.question-hint summary{font-weight:700;color:var(--accent);cursor:pointer}
.question-hint p{margin:6px 0 0}
.teaching-bridge{margin:10px 0;padding:10px 12px;border-radius:8px;background:#f5f3ff;border:1px solid #ddd6fe;font-size:14.5px}
.teaching-bridge strong{display:block;color:var(--accent);margin-bottom:4px}
.solution-block{margin-top:12px;padding-top:10px;border-top:1px solid var(--border)}
.solution-block>summary{font-size:15px;font-weight:700;color:var(--accent);cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between}
.solution-block>summary::-webkit-details-marker{display:none}
.steps{list-style:none;margin:10px 0 0;padding:0}
.worked-step{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;padding:9px 0;border-bottom:1px dashed var(--border)}
.worked-step:last-child{border-bottom:0}
.step-circle{width:26px;height:26px;border-radius:50%;background:var(--surface-alt);color:var(--ink-muted);font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px}
.step-body{min-width:0}
.step-reason{font-size:15px;color:var(--ink-muted);margin-bottom:4px;overflow-wrap:anywhere}
.step-equation{font-size:16.5px;color:var(--ink);min-width:0;overflow-wrap:anywhere}
.step-equation .math-part{display:inline-block;margin-right:12px;margin-bottom:4px}
.final-answer{margin-top:12px;padding:12px 14px;border-radius:10px;background:var(--emerald-soft);border:1px solid #a7f3d0}
.final-answer-label{display:block;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:var(--emerald);margin-bottom:4px}
.final-answer-value{font-size:17px;font-weight:600;color:var(--ink);overflow-wrap:anywhere}
.final-answer-value .answer-part{display:inline-block;margin-right:12px;margin-bottom:4px}
.triggle-tex{display:inline-block;max-width:100%;vertical-align:middle;overflow-x:auto;overflow-y:hidden;padding:.12em .08em;-webkit-overflow-scrolling:touch}
.triggle-tex-display{display:block;width:100%;max-width:100%;text-align:left;margin:.25em 0 .35em;padding:.25em .1em .35em;overflow-x:auto;overflow-y:hidden}
.triggle-tex .katex-display{margin:0;text-align:left}
.triggle-tex .katex{font-size:1.05em;text-align:left;white-space:nowrap}
.frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 .12em}
.frac>span:first-child{border-bottom:1px solid currentColor;padding:0 .15em}
.frac>span:last-child{padding:0 .15em}
.math-group-power{display:inline-flex;align-items:flex-start}
.exercise-pager{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:20px 0}
.pager-link{display:block;padding:12px 14px;border-radius:10px;background:var(--surface);border:1px solid var(--border);text-decoration:none;color:var(--ink)}
.pager-link:hover,.pager-link:focus-visible{border-color:var(--accent);background:var(--accent-soft)}
.pager-link small{display:block;font-size:12px;color:var(--ink-muted);font-weight:600}
.pager-link strong{display:block;font-size:15px;color:var(--accent);margin-top:2px}
.provenance-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:14px 16px;margin:18px 0;font-size:13.5px;color:var(--ink-muted)}
.provenance-card h2{font-size:14.5px;margin:0 0 6px;color:var(--ink)}
.site-footer{border-top:1px solid var(--border);background:var(--surface);padding:16px;text-align:center;font-size:13px;color:var(--ink-muted);margin-top:24px}
@media (max-width:420px){
  .page-shell{padding:10px}
  .hero-card,.question-card{padding:13px}
  .mcq-options{grid-template-columns:1fr}
  .triggle-tex .katex{font-size:1em}
  .worked-step{grid-template-columns:24px minmax(0,1fr);gap:8px}
  .step-circle{width:23px;height:23px;font-size:11.5px}
}
`.trim();
}

function createRenderer(rt) {
  const { window: win } = rt;

  const tr = (x, lang) => (x && typeof x === 'object' ? (x[lang] || x.en || '') : String(x || ''));
  const isG9Geom = item => item.classNum === 9 && item.chapter === '4' && /^4\.[1-7]$/.test(item.exercise);
  const isG10Geom = item => item.classNum === 10 && item.chapter === '4' && ['4.1', '4.2', '4.3', '4.4', '4.5', '4.unit'].includes(item.exercise);
  const isGeom = item => isG9Geom(item) || isG10Geom(item);
  const g9Pres = item => (item.notationSource === 'authored' ? undefined : win.TriggleG9Math?.get(item));
  const englishInTamil = (text, lang) => lang === 'ta' && /[a-z]{2}/i.test(text) && !/\p{Script=Tamil}/u.test(text);

  function renderMath(val, grade, chapterNumber, lang) {
    const alignCoefficientPowers = grade === 10 && String(chapterNumber) === '2';
    const raw = win.TriggleNotation
      ? win.TriggleNotation.render(val, { alignCoefficientPowers })
      : escText(val?.fallback ?? val);
    // Make display formulas keyboard-focusable for accessible horizontal scrolling without JS.
    const scrollLabel = escAttr(UI[lang].scrollableMath);
    return raw.replace(
      /<span class="triggle-tex triggle-tex-display"/g,
      `<span class="triggle-tex triggle-tex-display" tabindex="0" role="group" aria-label="${scrollLabel}"`
    );
  }

  function renderWorkedMath(val, item, grade, chapterNumber, lang) {
    const localized = lang === 'ta' && item.kind !== 'practice'
      ? (win.TriggleTamilFormulaLabels?.translate(val) ?? val)
      : val;
    return renderMath(localized, grade, chapterNumber, lang);
  }

  function renderDataTableHtml(dt, grade, chapterNumber, lang) {
    let resolved = dt;
    if (lang === 'ta' && dt?.ta) resolved = { ...dt, ...dt.ta };
    if (!resolved || !Array.isArray(resolved.headers) || !Array.isArray(resolved.rows)) return '';
    const captionHtml = resolved.caption ? `<caption>${escText(resolved.caption)}</caption>` : '';
    const ths = resolved.headers.map(h => `<th scope="col">${escText(h)}</th>`).join('');
    const trs = resolved.rows.map(row => {
      const cells = row.map((cell, cIdx) => {
        const body = cell && typeof cell === 'object' && cell.latex
          ? renderMath(cell, grade, chapterNumber, lang)
          : /^\d+(?:\.\d+)?$/.test(String(cell).trim())
            ? renderMath({ latex: String(cell).trim(), fallback: String(cell).trim() }, grade, chapterNumber, lang)
            : escText(cell);
        return cIdx === 0 ? `<th scope="row">${body}</th>` : `<td>${body}</td>`;
      }).join('');
      return `<tr>${cells}</tr>`;
    }).join('');
    const aria = escAttr(resolved.caption || UI[lang].scrollableTable);
    return `<div class="triggle-table-wrap" role="region" tabindex="0" aria-label="${aria}"><table class="triggle-data-table">${captionHtml}<thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
  }

  function resolveFigureSpec(item, lang) {
    const figures = win.TriggleFrontierFigureTamil?.[item.id];
    const override = lang === 'ta' ? figures : figures?.en;
    if (ch1SvgFigures[item.id]) {
      const spec = ch1SvgFigures[item.id];
      return {
        src: lang === 'ta' && spec.srcTa ? spec.srcTa : spec.src,
        alt: { en: spec.alt, ta: spec.altTa || spec.alt },
        caption: { en: spec.caption, ta: spec.captionTa || spec.caption },
        override,
      };
    }
    if (item.figureSrc) {
      return {
        src: override?.src || (lang === 'ta' && item.figureSrcTa ? item.figureSrcTa : item.figureSrc),
        alt: item.figureAlt,
        caption: item.figureCaption,
        override,
      };
    }
    return null;
  }

  function hasUsefulDiagram(item) {
    const d = item.diagram;
    if (!d) return false;
    const kind = typeof d === 'object' ? d.kind : d;
    if (['identity', 'symbolic', 'symbolic-x', 'stats', 'area', 'sets'].includes(kind)) return false;
    return ['triangle', 'two-triangles', 'two-right', 'kite', 'tree', 'unitcircle', 'complement-pairs', 'tower', 'circle', 'wave', 'inverse', 'real-number-line', 'real-number-arrows'].includes(kind);
  }

  function namespaceSvgIds(svgHtml, itemId) {
    const prefix = itemId.replace(/[^a-zA-Z0-9_-]/g, '_') + '_';
    return svgHtml
      .replace(/\bid="([^"]+)"/g, (_, idVal) => `id="${prefix}${idVal}"`)
      .replace(/url\(#([^)]+)\)/g, (_, idVal) => `url(#${prefix}${idVal})`)
      .replace(/aria-labelledby="([^"]+)"/g, (_, idVal) => `aria-labelledby="${prefix}${idVal}"`)
      .replace(/href="#([^"]+)"/g, (_, idVal) => `href="#${prefix}${idVal}"`);
  }

  function renderFigureHtml(item, lang, siteRelPrefix) {
    const spec = resolveFigureSpec(item, lang);
    const desc = spec?.override?.description || tr(item.figureAlt, lang) || tr(spec?.alt, lang) || `${tr(item.label, lang)} figure`;

    // 1. Coordinate / angle plot figures (DiagramGuard / CoordinateFigures)
    if (win.TriggleCoordinateFigures?.mount) {
      const box = new MiniNode('div');
      if (win.TriggleCoordinateFigures.mount(box, item.id, desc, lang)) {
        const svgHtml = box.innerHTML;
        if (svgHtml.includes('<svg')) {
          const plottedCap = box.querySelector('svg[data-dg-caption]')?.dataset?.dgCaption;
          const caption = plottedCap || spec?.override?.caption || tr(spec?.caption, lang) || UI[lang].inlineFigureNote;
          return { html: `<figure class="question-figure" data-figure-type="coordinate">${namespaceSvgIds(svgHtml, item.id)}<figcaption>${escText(caption)}</figcaption></figure>`, type: 'coordinate', assetSrc: null };
        }
      }
    }

    // 2. DiagramGuard rectangle special figure
    if (item.id === 'c10-4-ex4-3-q4' && win.TriggleG10DiagramGuard?.rectangle) {
      const box = new MiniNode('div');
      win.TriggleG10DiagramGuard.rectangle(box, desc);
      const caption = spec?.override?.caption || tr(spec?.caption, lang) || UI[lang].textbookFigure;
      return { html: `<figure class="question-figure" data-figure-type="diagramguard">${namespaceSvgIds(box.innerHTML, item.id)}<figcaption>${escText(caption)}</figcaption></figure>`, type: 'diagramguard', assetSrc: null };
    }

    // 3. Static SVG textbook figure image
    if (spec?.src) {
      const cleanRel = spec.src.replace(/^\.\//, '');
      const imgSrc = siteRelPrefix + encodeURI(cleanRel);
      const alt = spec.override?.description || tr(spec.alt, lang) || `${tr(item.label, lang)} textbook figure`;
      const caption = spec.override?.caption || tr(spec.caption, lang) || UI[lang].textbookFigure;
      return {
        html: `<figure class="question-figure" data-figure-type="svg-img"><img src="${escAttr(imgSrc)}" alt="${escAttr(alt)}" loading="lazy"><figcaption>${escText(caption)}</figcaption></figure>`,
        type: 'svg-img',
        assetSrc: cleanRel,
      };
    }

    // 4. Generated Venn or Sightline SVG
    const generated = win.TriggleSetVenn?.render?.(item, lang) || win.TriggleSightlineExercises?.render?.({ item, lang });
    if (generated?.html) {
      const caption = generated.caption || UI[lang].inlineFigureNote;
      return { html: `<figure class="question-figure" data-figure-type="generated-svg">${namespaceSvgIds(generated.html, item.id)}<figcaption>${escText(caption)}</figcaption></figure>`, type: 'generated-svg', assetSrc: null };
    }

    // 5. Grade 9 Geometry Construction SVG (static complete construction figure)
    if (item.geometryConstruction && win.TriggleGeometryConstruction?.mount) {
      const host = new MiniNode('div');
      win.TriggleGeometryConstruction.mount(host, item.geometryConstruction, item.steps, lang);
      const buttons = host.querySelectorAll('button');
      const nextBtn = buttons[1];
      if (nextBtn && typeof nextBtn.onclick === 'function') {
        for (let step = 0; step < (item.steps?.length || 5) - 1; step++) {
          if (!nextBtn.disabled) nextBtn.onclick();
        }
      }
      const svgMatch = host.innerHTML.match(/<svg[\s\S]*?<\/svg>/);
      if (svgMatch) {
        const caption = lang === 'ta' ? 'வடிவியல் வரைபட அமைப்பு (முழு வரைபடம்)' : 'Geometric construction diagram (completed figure)';
        return { html: `<figure class="question-figure" data-figure-type="construction">${namespaceSvgIds(svgMatch[0], item.id)}<figcaption>${escText(caption)}</figcaption></figure>`, type: 'construction', assetSrc: null };
      }
    }

    // 6. Classic diagram object
    if (hasUsefulDiagram(item) && item.diagram && typeof item.diagram === 'object' && win.TriggleDraw?.drawClassic) {
      const svg = win.TriggleDraw.drawClassic({ demo: item.diagram, ref: tr(item.label, lang), title: tr(item.title, lang) });
      if (svg && svg.includes('<svg')) {
        return { html: `<figure class="question-figure" data-figure-type="classic-svg">${namespaceSvgIds(svg, item.id)}<figcaption>${escText(UI[lang].inlineFigureNote)}</figcaption></figure>`, type: 'classic-svg', assetSrc: null };
      }
    }

    return null;
  }

  function renderMcqOptionsHtml(item, grade, chapterNumber, lang) {
    if (!Array.isArray(item.choices) || item.choices.length === 0) return '';
    const markersEn = ['(1)', '(2)', '(3)', '(4)', '(5)'];
    const markersG10En = ['(A)', '(B)', '(C)', '(D)', '(E)'];
    const markersG10Ta = ['(அ)', '(ஆ)', '(இ)', '(ஈ)', '(உ)'];
    const itemsHtml = item.choices.map((choice, idx) => {
      const val = choice[lang] ?? choice.en ?? '';
      const plain = Array.isArray(val)
        ? val.map(v => (typeof v === 'object' ? (v.fallback || '') : String(v))).join('')
        : (typeof val === 'object' ? (val.fallback || '') : String(val));
      const alreadyNumbered = /^\s*\((?:[1-5]|[A-Ea-e]|அ|ஆ|இ|ஈ|உ)\)/.test(plain);
      const rendered = renderMath(val, grade, chapterNumber, lang);
      const fallbackMarker = grade === 10
        ? (lang === 'ta' ? markersG10Ta[idx] : markersG10En[idx])
        : markersEn[idx];
      const prefix = alreadyNumbered ? '' : `<span class="mcq-marker">${escText(fallbackMarker || `(${idx + 1})`)}</span>`;
      return `<li class="mcq-option" data-choice-index="${idx}">${prefix}${rendered}</li>`;
    }).join('');
    return `<div class="mcq-options-wrap" role="group" aria-label="${escAttr(UI[lang].mcqOptionsLabel)}"><p class="mcq-options-label">${escText(UI[lang].mcqOptionsLabel)}</p><ol class="mcq-options" role="list">${itemsHtml}</ol></div>`;
  }

  function renderQuestionArticle(item, idx, grade, chapter, lang, siteRelPrefix) {
    const t = UI[lang];
    const chNum = chapter.number;
    const rawLabel = tr(item.label, lang)
      .replace(/^Triggle Practice ·/, 'Practice ·')
      .replace(/^Triggle பயிற்சி ·/, 'பயிற்சி ·');
    const groupLabel = t.exerciseLabel(item.exercise);
    const shortHead = rawLabel.startsWith(groupLabel + ' · ')
      ? rawLabel.slice(groupLabel.length + 3)
      : rawLabel;

    // Question math resolution (exact match with app.js line 778)
    const questionMath = g9Pres(item)?.questionMath
      || item.questionMath
      || win.TriggleChapter1Math?.getQuestion?.(item, lang)
      || (!isGeom(item) && win.TriggleG10RemainingMath?.getQuestion?.(item, lang));

    const ex82TamilPrompt = lang === 'ta' && grade === 10 && item.chapter === '8' && item.exercise === '8.2' && !!item.q?.ta;
    let promptHtml = ex82TamilPrompt
      ? renderMath(questionMath?.ta || item.q.ta, grade, chNum, lang)
      : renderMath(questionMath?.[lang] || item.q?.[lang] || questionMath?.en || tr(item.q, lang), grade, chNum, lang);

    // Complete static dataTable rendering (exact match with app.js lines 810-829)
    let hasRenderedTable = false;
    if (item.dataTable) {
      const tableHtml = renderDataTableHtml(item.dataTable, grade, chNum, lang);
      hasRenderedTable = tableHtml.includes('<table');
      const sourcePrompt = item.dataTable.sourcePrompt?.[lang];
      const rawQ = tr(item.q, lang);
      const tableSplit = lang === 'ta' && item.dataTable.replaceRegexTa
        ? item.dataTable.replaceRegexTa
        : item.dataTable.replaceRegex;
      if (sourcePrompt) {
        promptHtml = renderMath(sourcePrompt.before, grade, chNum, lang)
          + tableHtml
          + renderMath(sourcePrompt.after || '', grade, chNum, lang);
      } else if (tableSplit) {
        const rx = new RegExp(tableSplit);
        if (rx.test(rawQ)) {
          const [before = '', after = ''] = rawQ.split(rx);
          const rawParts = questionMath?.[lang] || questionMath?.en;
          if (Array.isArray(rawParts)) {
            const fallbackRx = lang === 'ta' && item.dataTable.replaceRegexTa
              ? /பணிப்பெண்கள் வகை[\s\S]*?(?=சமவாய்ப்பு முறையில்)/
              : /Type of maids[\s\S]*?(?=A family is selected)/i;
            const renderedParts = renderMath(rawParts, grade, chNum, lang);
            promptHtml = fallbackRx.test(renderedParts)
              ? renderedParts.replace(fallbackRx, tableHtml)
              : renderMath(before, grade, chNum, lang) + tableHtml + renderMath(after, grade, chNum, lang);
          } else {
            promptHtml = renderMath(before, grade, chNum, lang) + tableHtml + renderMath(after, grade, chNum, lang);
          }
        } else {
          promptHtml += tableHtml;
        }
      } else {
        promptHtml += tableHtml;
      }
    }

    const mcqHtml = renderMcqOptionsHtml(item, grade, chNum, lang);
    const figure = renderFigureHtml(item, lang, siteRelPrefix);

    // Difficulty badge
    const difficulty = win.TriggleDifficulty?.get?.(item);
    const diffBadge = difficulty?.level && t.difficulty[difficulty.level]
      ? `<span class="diff-badge" data-level="${escAttr(difficulty.level)}">${escText(t.difficulty[difficulty.level])}</span>`
      : '';

    // Hint (authored or exercise-level)
    const authoredHint = item.hint || (isG9Geom(item) && win.TriggleGrade9Geometry?.preservedHints?.[item.id.slice(9)]);
    const hintObj = (authoredHint?.en && authoredHint?.ta)
      ? authoredHint
      : win.TriggleExerciseHints?.forExercise?.(grade, item.exercise);
    const hintHtml = hintObj
      ? `<details class="question-hint"><summary>${escText(t.hint)}</summary><p>${escText(tr(hintObj, lang))}</p></details>`
      : '';

    // Teaching bridge (if any)
    const bridge = win.TriggleG10Ch2Bridge?.get?.(item, lang);
    const bridgeHtml = bridge
      ? `<div class="teaching-bridge"><strong>${escText(bridge.title)}</strong><p>${escText(bridge.explain)}</p><div>${renderMath(bridge.math, grade, chNum, lang)}</div></div>`
      : '';

    // Steps (exact match with app.js lines 519-539)
    const stepsHtml = (item.steps || []).map((rawStep, sIdx) => {
      let s = { ...rawStep, ...g9Pres(item)?.steps?.[sIdx] };
      const ch1Math = win.TriggleChapter1Math?.getStep?.(item, sIdx);
      if (ch1Math) s = { ...s, math: ch1Math };
      if (!s.math && !isGeom(item)) {
        const remMath = win.TriggleG10RemainingMath?.getStep?.(item, sIdx)
          || win.TriggleG10Ch2FractionMath?.getStep?.(item, sIdx);
        if (remMath) s = { ...s, math: remMath };
      }
      const reasonText = tr(s, lang);
      const reasonLangAttr = englishInTamil(reasonText, lang) ? ' lang="en"' : '';
      const reasonHtml = s.reasonMath
        ? renderMath(s.reasonMath[lang] || s[lang] || s.reasonMath.en, grade, chNum, lang)
        : escText(reasonText);
      const stepMath = lang === 'ta' && s.mathTa ? s.mathTa : s.math;
      let eqHtml = '';
      if (stepMath) {
        eqHtml = renderWorkedMath(stepMath, item, grade, chNum, lang);
      } else {
        const fragments = String(s.eq || '').split(/\s+;\s+/);
        if (fragments.length > 1 && fragments.length <= 8) {
          eqHtml = fragments.map(f => `<span class="math-part">${renderWorkedMath(f, item, grade, chNum, lang)}</span>`).join('');
        } else {
          eqHtml = renderWorkedMath(s.eq || '', item, grade, chNum, lang);
        }
      }
      return `<li class="worked-step"><span class="step-circle" aria-label="${escAttr(t.stepLabel(sIdx + 1))}">${sIdx + 1}</span><div class="step-body"><div class="step-reason"${reasonLangAttr}>${reasonHtml}</div>${eqHtml ? `<div class="step-equation">${eqHtml}</div>` : ''}</div></li>`;
    }).join('');

    // Final Answer (exact match with app.js lines 589-599)
    const localizedAnswer = tr(lang === 'ta' && item.answerTa ? item.answerTa : item.answer, lang) || '';
    const answerParts = String(localizedAnswer).split(/\s+;\s+/);
    const g9Ans = g9Pres(item)?.answerMath;
    const possibleAnsMath = (grade === 9 && item.answerMath?.[lang])
      || (g9Ans?.[lang] || g9Ans?.en || g9Ans)
      || item.answerMath
      || win.TriggleChapter1Math?.getAnswer?.(item)
      || (!isGeom(item) && win.TriggleG10RemainingMath?.getAnswer?.(item))
      || win.TriggleG10Ch2FractionMath?.getAnswer?.(item);
    const selectedAnsMath = possibleAnsMath?.[lang] || possibleAnsMath?.en || possibleAnsMath;
    const answerMath = lang === 'ta' && typeof item.answer?.ta === 'string' && selectedAnsMath?.fallback === item.answer.en
      ? { ...selectedAnsMath, fallback: localizedAnswer }
      : selectedAnsMath;
    const canGrid = !answerMath && answerParts.length > 1 && answerParts.length <= 8 && answerParts.every(v => v.length < 60);
    const answerHtml = answerMath
      ? renderWorkedMath(answerMath, item, grade, chNum, lang)
      : canGrid
        ? answerParts.map(v => `<span class="answer-part">${renderWorkedMath(v, item, grade, chNum, lang)}</span>`).join('')
        : renderWorkedMath(localizedAnswer, item, grade, chNum, lang);
    const ansLangAttr = englishInTamil(localizedAnswer, lang) ? ' lang="en"' : '';

    const taQuery = lang === 'ta' ? '&lang=ta' : '';
    const pwaQuestionLink = `${siteRelPrefix}?class=${grade}&question=${encodeURIComponent(item.id)}${taQuery}`;
    const promptLangAttr = englishInTamil(tr(item.q, lang), lang) ? ' lang="en"' : '';

    const html = `<article class="question-card" id="${escAttr(item.id)}" data-question-index="${idx + 1}">
  <header class="question-head">
    <h2>${escText(shortHead)}</h2>
    <div class="question-badges">${diffBadge}<a class="deep-link" href="${escAttr(pwaQuestionLink)}">${escText(t.openQuestionInteractive)} ↗</a></div>
  </header>
  <div class="question-prompt"${promptLangAttr}>${promptHtml}</div>
  ${mcqHtml}
  ${figure ? figure.html : ''}
  ${hintHtml}
  <details class="solution-block" open>
    <summary><span>${escText(t.solution)}</span><span>${(item.steps || []).length} ${lang === 'ta' ? 'படிகள்' : 'steps'}</span></summary>
    ${bridgeHtml}
    <ol class="steps">${stepsHtml}</ol>
    <div class="final-answer"><span class="final-answer-label">∴ ${escText(t.finalAnswer)}</span><div class="final-answer-value"${ansLangAttr}>${answerHtml}</div></div>
  </details>
</article>`;

    return {
      html,
      shortHead,
      hasTable: hasRenderedTable,
      hasMcqChoices: Array.isArray(item.choices) && item.choices.length > 0,
      choiceCount: Array.isArray(item.choices) ? item.choices.length : 0,
      figureType: figure?.type || null,
      assetSrc: figure?.assetSrc || null,
    };
  }

  function renderExercisePage(exRecord, lang, prevEx, nextEx) {
    const { grade, chapter, exercise, items, enRoute, taRoute } = exRecord;
    const route = lang === 'ta' ? taRoute : enRoute;
    const altRoute = lang === 'ta' ? enRoute : taRoute;
    const t = UI[lang];
    const exTitle = t.exerciseLabel(exercise);
    const chTitle = tr(chapter.title, lang);
    const taParam = lang === 'ta' ? '&lang=ta' : '';
    const homeHref = `${route.siteRelPrefix}${lang === 'ta' ? '?lang=ta' : ''}`;
    const classHref = `${route.siteRelPrefix}?class=${grade}${taParam}`;
    const chapterHref = `${route.siteRelPrefix}?class=${grade}&chapter=${encodeURIComponent(chapter.id)}${taParam}`;
    const chapterExercisesHref = `${route.siteRelPrefix}?class=${grade}&chapter=${encodeURIComponent(chapter.id)}&section=exercises${taParam}`;
    const firstQuestionHref = `${route.siteRelPrefix}?class=${grade}&question=${encodeURIComponent(items[0].id)}${taParam}`;
    const siblingHref = route.siteRelPrefix + altRoute.relPath;

    const pageTitle = lang === 'ta'
      ? `${exTitle} — ${chTitle} | ${t.classLabel(grade)} கணிதம் | சமச்சீர் கல்வி`
      : `${exTitle} Solutions — ${chTitle} | Class ${grade} Samacheer Kalvi Maths`;
    const metaDesc = lang === 'ta'
      ? `சமச்சீர் கல்வி ${t.classLabel(grade)} கணிதம் அத்தியாயம் ${chapter.number} (${chTitle}) — ${exTitle}: அனைத்து ${items.length} வினாக்களுக்கும் படிப்படியான தீர்வுகள், படங்கள் மற்றும் இறுதி விடைகள்.`
      : `Free Samacheer Kalvi Class ${grade} Maths Chapter ${chapter.number} (${chTitle}) ${exTitle} step-by-step solutions for all ${items.length} questions with diagrams and final answers.`;

    const renderedQuestions = items.map((item, i) =>
      renderQuestionArticle(item, i, grade, chapter, lang, route.siteRelPrefix)
    );

    const tocHtml = items.length > 1
      ? `<nav class="question-toc" aria-label="${escAttr(t.jumpToQuestion)}">${renderedQuestions.map((q, i) =>
        `<a href="#${escAttr(items[i].id)}">${escText(q.shortHead.replace(/^(?:Question|வினா)\s*/i, 'Q'))}</a>`
      ).join('')}</nav>`
      : '';

    const pagerParts = [];
    if (prevEx) {
      const pRoute = lang === 'ta' ? prevEx.taRoute : prevEx.enRoute;
      pagerParts.push(`<a class="pager-link" href="${escAttr(route.siteRelPrefix + pRoute.relPath)}"><small>← ${escText(t.prevExercise)}</small><strong>${escText(t.exerciseLabel(prevEx.exercise))}</strong></a>`);
    }
    if (nextEx) {
      const nRoute = lang === 'ta' ? nextEx.taRoute : nextEx.enRoute;
      pagerParts.push(`<a class="pager-link" href="${escAttr(route.siteRelPrefix + nRoute.relPath)}"><small>${escText(t.nextExercise)} →</small><strong>${escText(t.exerciseLabel(nextEx.exercise))}</strong></a>`);
    }
    const pagerHtml = pagerParts.length
      ? `<nav class="exercise-pager" aria-label="${escAttr(t.allChapterExercises)}">${pagerParts.join('')}</nav>`
      : '';

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.brand, item: PUBLIC_BASE + (lang === 'ta' ? '?lang=ta' : '') },
            { '@type': 'ListItem', position: 2, name: t.classLabel(grade), item: `${PUBLIC_BASE}?class=${grade}${taParam}` },
            { '@type': 'ListItem', position: 3, name: `${t.chapterLabel(chapter.number)}: ${chTitle}`, item: `${PUBLIC_BASE}?class=${grade}&chapter=${chapter.id}${taParam}` },
            { '@type': 'ListItem', position: 4, name: exTitle, item: route.canonicalUrl },
          ],
        },
        {
          '@type': 'LearningResource',
          name: pageTitle,
          description: metaDesc,
          url: route.canonicalUrl,
          inLanguage: lang,
          educationalLevel: `Class ${grade}`,
          learningResourceType: exRecord.isUnitExercise ? 'Unit Exercise Solutions' : 'Exercise Solutions',
          isAccessibleForFree: true,
          publisher: { '@type': 'Organization', name: 'VER labs', url: 'https://samacheermaths.in/' },
        },
      ],
    };

    const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex, nofollow" data-lighthouse-private-preview="true">
<title>${escText(pageTitle)}</title>
<meta name="description" content="${escAttr(metaDesc)}">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="${escAttr(route.siteRelPrefix)}icons/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="canonical" href="${escAttr(route.canonicalUrl)}">
<link rel="alternate" hreflang="en" href="${escAttr(enRoute.canonicalUrl)}">
<link rel="alternate" hreflang="ta" href="${escAttr(taRoute.canonicalUrl)}">
<link rel="alternate" hreflang="x-default" href="${escAttr(enRoute.canonicalUrl)}">
<link rel="stylesheet" href="${escAttr(route.siteRelPrefix)}assets/vendor/katex/katex.min.css?v=0.16.22">
<style>${buildPageCss(route.siteRelPrefix)}</style>
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head>
<body class="${lang === 'ta' ? 'lang-ta' : 'lang-en'}">
<a class="skip-link" href="#exercise-content">${escText(t.skipToContent)}</a>
<div class="preview-banner" role="note">${escText(t.previewBanner)}</div>
<header class="site-header">
  <div class="header-inner">
    <a class="brand-link" href="${escAttr(homeHref)}"><img src="${escAttr(route.siteRelPrefix)}icons/icon-80.png" width="28" height="28" alt=""><span>${escText(t.brand)}</span></a>
    <div class="header-actions">
      <a class="pill-link" href="${escAttr(siblingHref)}" hreflang="${lang === 'ta' ? 'en' : 'ta'}">${escText(t.switchLang)}</a>
      <a class="pill-link primary" href="${escAttr(firstQuestionHref)}">${escText(t.openInteractive)}</a>
    </div>
  </div>
</header>
<div class="page-shell">
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <a href="${escAttr(homeHref)}">${escText(t.home)}</a><span class="sep" aria-hidden="true">›</span>
    <a href="${escAttr(classHref)}">${escText(t.classLabel(grade))}</a><span class="sep" aria-hidden="true">›</span>
    <a href="${escAttr(chapterHref)}">${escText(t.chapterLabel(chapter.number))}: ${escText(chTitle)}</a><span class="sep" aria-hidden="true">›</span>
    <span aria-current="page">${escText(exTitle)}</span>
  </nav>
  <main id="exercise-content">
    <section class="hero-card">
      <p class="hero-eyebrow">${escText(t.classLabel(grade))} · ${escText(t.chapterLabel(chapter.number))}</p>
      <h1>${escText(exTitle)} — ${escText(chTitle)}</h1>
      <p class="hero-sub">${escText(metaDesc)}</p>
      <div class="hero-meta">
        <span class="meta-chip">${escText(t.questionsCount(items.length))}</span>
        <a class="pill-link" href="${escAttr(chapterExercisesHref)}">${escText(t.allChapterExercises)}</a>
      </div>
      ${tocHtml}
    </section>
    ${renderedQuestions.map(q => q.html).join('\n')}
    ${pagerHtml}
    <aside class="provenance-card" aria-label="${escAttr(t.provenanceTitle)}">
      <h2>${escText(t.provenanceTitle)}</h2>
      <p>${escText(t.provenanceNote)}</p>
    </aside>
  </main>
</div>
<footer class="site-footer">${escText(t.footerCopy)}</footer>
</body>
</html>
`;

    return {
      html,
      route,
      altRoute,
      pageTitle,
      metaDesc,
      questionStats: renderedQuestions,
    };
  }

  return { renderExercisePage };
}

function generateAllPages(outDir = DEFAULT_OUT_DIR) {
  const startMs = Date.now();
  const rt = loadCurriculumRuntime();
  const { renderExercisePage } = createRenderer(rt);

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  // Symlink read-only static assets from site/ so local HTTP preview & Playwright
  // resolve KaTeX CSS/fonts, icons, and SVG figures without duplicating site/.
  for (const sub of ['assets', 'icons', 'index.html', 'manifest.webmanifest']) {
    const target = path.join(SITE_ROOT, sub);
    const link = path.join(outDir, sub);
    if (fs.existsSync(target) && !fs.existsSync(link)) {
      fs.symlinkSync(target, link);
    }
  }

  // Group exercises by chapter for intra-chapter prev/next linking
  const byChapter = new Map();
  for (const ex of rt.exercises) {
    if (!byChapter.has(ex.chapter.id)) byChapter.set(ex.chapter.id, []);
    byChapter.get(ex.chapter.id).push(ex);
  }

  const pages = [];
  for (const ex of rt.exercises) {
    const siblings = byChapter.get(ex.chapter.id);
    const idx = siblings.indexOf(ex);
    const prevEx = idx > 0 ? siblings[idx - 1] : null;
    const nextEx = idx < siblings.length - 1 ? siblings[idx + 1] : null;

    for (const lang of ['en', 'ta']) {
      const result = renderExercisePage(ex, lang, prevEx, nextEx);
      const outPath = path.join(outDir, result.route.filePath);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, result.html, 'utf8');

      const rawBytes = Buffer.byteLength(result.html, 'utf8');
      const gzipBytes = zlib.gzipSync(result.html, { level: 9 }).length;
      const mainMatch = result.html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
      const bodyHash = crypto.createHash('sha256').update(mainMatch ? mainMatch[1] : result.html).digest('hex').slice(0, 16);

      pages.push({
        key: `${ex.key}-${lang}`,
        grade: ex.grade,
        chapterId: ex.chapter.id,
        chapterNumber: ex.chapter.number,
        chapterTitleEn: ex.chapter.title.en,
        chapterTitleTa: ex.chapter.title.ta,
        exercise: ex.exercise,
        isUnitExercise: ex.isUnitExercise,
        lang,
        relPath: result.route.relPath,
        filePath: result.route.filePath,
        canonicalUrl: result.route.canonicalUrl,
        alternateUrl: result.altRoute.canonicalUrl,
        questionCount: ex.items.length,
        questionIds: ex.items.map(i => i.id),
        dataTableCount: result.questionStats.filter(q => q.hasTable).length,
        mcqStructuredCount: result.questionStats.filter(q => q.hasMcqChoices).length,
        mcqTotalChoices: result.questionStats.reduce((a, q) => a + q.choiceCount, 0),
        figureCount: result.questionStats.filter(q => q.figureType).length,
        figureTypes: [...new Set(result.questionStats.map(q => q.figureType).filter(Boolean))],
        rawBytes,
        gzipBytes,
        bodyHash,
      });
    }
  }

  // Write private QA preview directory index (noindex, nofollow)
  const indexRows = pages.map(p =>
    `<tr><td>Class ${p.grade}</td><td>${escText(p.chapterId)}</td><td>${escText(p.exercise)}</td><td>${p.lang.toUpperCase()}</td><td>${p.questionCount}</td><td><a href="./${escAttr(p.relPath)}">${escText(p.relPath)}</a></td><td>${(p.rawBytes / 1024).toFixed(1)} KB</td></tr>`
  ).join('\n');
  fs.writeFileSync(path.join(outDir, 'lighthouse-v2-preview-index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Lighthouse V2.1 Private Preview Index (258 Pages)</title>
<style>body{font-family:system-ui,sans-serif;max-width:1100px;margin:24px auto;padding:0 16px}table{border-collapse:collapse;width:100%;font-size:13.5px}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left}th{background:#f1f5f9}</style></head>
<body><h1>Project Lighthouse V2.1 — Private Preview Index (${pages.length} Pages)</h1>
<p>All pages carry <code>noindex, nofollow</code>. Production 40-URL sitemap is unchanged.</p>
<table><thead><tr><th>Grade</th><th>Chapter</th><th>Exercise</th><th>Lang</th><th>Qs</th><th>Preview Route</th><th>Size</th></tr></thead><tbody>${indexRows}</tbody></table></body></html>\n`);

  const elapsedMs = Date.now() - startMs;
  const summary = {
    generatedAt: new Date().toISOString(),
    elapsedMs,
    exerciseSections: rt.exercises.length,
    totalPages: pages.length,
    totalRenderedQuestions: pages.reduce((a, p) => a + p.questionCount, 0),
    katexTelemetry: {
      totalCalls: rt.katexTelemetry.totalCalls,
      currencyNormalized: rt.katexTelemetry.currencyNormalized,
      strictWarningsCount: rt.katexTelemetry.strictWarnings.length,
      metricWarningsCount: rt.katexTelemetry.metricWarnings.length,
      parseErrorsCount: rt.katexTelemetry.parseErrors.length,
    },
    pages,
  };

  fs.writeFileSync(path.join(outDir, 'build-manifest.json'), JSON.stringify(summary, null, 2));
  return summary;
}

if (require.main === module) {
  const outDir = process.argv[2] ? path.resolve(process.argv[2]) : DEFAULT_OUT_DIR;
  const summary = generateAllPages(outDir);
  console.log(`Generated ${summary.totalPages} static exercise pages (${summary.exerciseSections} sections x 2 languages) in ${summary.elapsedMs}ms`);
  console.log('KaTeX telemetry:', summary.katexTelemetry);
  if (summary.katexTelemetry.strictWarningsCount || summary.katexTelemetry.metricWarningsCount || summary.katexTelemetry.parseErrorsCount) {
    console.error('FAIL: Non-zero KaTeX warnings/errors detected!');
    process.exitCode = 1;
  }
}

module.exports = { generateAllPages, DEFAULT_OUT_DIR };
