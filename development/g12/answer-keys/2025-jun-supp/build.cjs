'use strict';
// Builds the unofficial June 2025 supplementary answer-key PDFs (English + Tamil).
//   node development/g12/answer-keys/2025-jun-supp/build.cjs
const fs = require('fs');
const path = require('path');
const REPO = path.resolve(__dirname, '../../../..');
const katex = require(path.join(REPO, 'site/assets/vendor/katex/katex.min.js'));
const { part1, part2, part3 } = require('./content.cjs');
const { part4 } = require('./content4.cjs');

const OUT = path.join(REPO, 'site/exam-papers/answer-keys');
const KATEX_DIR = path.join(REPO, 'site/assets/vendor/katex');
const TAMIL_FONT = path.join(REPO, 'site/assets/vendor/noto-sans-tamil/tamil.woff2');
const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const tex = (src, display) => katex.renderToString(src, { displayMode: !!display, throwOnError: true, strict: 'error', trust: false, output: 'htmlAndMathml' });
const rich = str => String(str).split(/\$((?:[^$\\]|\\.)*)\$/s).map((p, i) => (i % 2 ? tex(p) : esc(p))).join('');

const L = {
  en: {
    lang: 'en',
    title: ['Higher Secondary Second Year — Mathematics', 'June 2025 Supplementary Examination', 'Suggested Answer Key & Marking Scheme'],
    disclaimer: 'Independently prepared by Samacheermaths — VER labs. This is not an official DGE answer key.',
    meta: 'Paper code 8712 · Part III Mathematics (Tamil & English Version) · 27 June 2025 · Maximum marks 90 · Time 3 hours',
    answer: 'Answer', marks: 'Marks', q: 'Q.', or: 'OR', compulsory: 'Compulsory', choice: 'Choice',
    parts: ['Part I — Multiple choice questions (20 × 1 = 20)', 'Part II — Answer any 7 questions; Q.30 is compulsory (7 × 2 = 14)', 'Part III — Answer any 7 questions; Q.40 is compulsory (7 × 3 = 21)', 'Part IV — Answer all questions; each has an internal choice (7 × 5 = 35)'],
    notes: ['Marks shown against each step are suggested allocations. Full marks are awarded for any other correct method; award marks proportionally for correct partial working.',
      'All questions and both alternatives of every internal choice are answered below. Candidates answer only the required number of questions in Parts II and III.',
      'In Part I the option letters follow the printed paper; the English letter (a)–(d) corresponds to the Tamil (அ)–(ஈ).'],
    notesTitle: 'Marking notes',
    optLetter: l => `(${l})`,
    summary: [['Part I', 'Q.1 – 20', '20'], ['Part II', 'Q.21 – 30', '14'], ['Part III', 'Q.31 – 40', '21'], ['Part IV', 'Q.41 – 47', '35'], ['Total', '', '90']],
    summaryHead: ['Part', 'Questions', 'Marks'],
    footer: 'Samacheermaths — VER labs · Unofficial suggested answer key · Paper 8712 (June 2025 Supplementary)',
    verified: 'Every answer was independently recomputed and cross-checked symbolically.',
  },
  ta: require('./i18n_ta.cjs'),
};
const TA_LETTER = { a: 'அ', b: 'ஆ', c: 'இ', d: 'ஈ' };

function stepRows(steps, lang) {
  return steps.map(st => {
    const txt = st[lang];
    return `<div class="step"><div class="body">${txt ? `<p>${rich(txt)}</p>` : ''}${st.tex ? `<div class="eq">${tex(st.tex, true)}</div>` : ''}</div><div class="m">${st.m}</div></div>`;
  }).join('');
}
const sum = steps => steps.reduce((a, b) => a + b.m, 0);

function render(lang) {
  const t = L[lang];
  const ta = lang === 'ta';
  const h = [];
  const qLabel = n => (ta ? `${t.q}${n}` : `${t.q}${n}`);
  h.push(`<section class="cover"><h1>${t.title.map((x, i) => `<span class="t${i}">${esc(x)}</span>`).join('')}</h1>`);
  if (ta) h.push(`<p class="engtitle" lang="en">${t.engTitle.map(esc).join(' · ')}</p>`);
  h.push(`<p class="meta">${esc(t.meta)}</p>`);
  h.push(`<div class="disclaimer" role="note"><strong lang="en">${esc(t.disclaimer)}</strong>${ta ? `<br>${esc(t.disclaimerTa)}` : ''}</div>`);
  h.push(`<table class="summary"><thead><tr>${t.summaryHead.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${t.summary.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
  h.push(`<div class="notes"><h2>${esc(t.notesTitle)}</h2><ul>${t.notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></section>`);

  // Part I
  h.push(`<h2 class="part">${esc(t.parts[0])}</h2><div class="mcqs">`);
  for (const q of part1) {
    const letter = ta ? `(${TA_LETTER[q.opt]}) / (${q.opt})` : `(${q.opt})`;
    h.push(`<div class="mcq"><div class="qn">${q.n}.</div><div class="mb"><p class="ans"><b>${esc(t.answer)}:</b> <span class="opt">${letter}</span> <span class="val">${tex(q.val)}</span></p><p class="why">${rich(q[lang])}</p>${q.note ? `<p class="vnote">${esc(q.note[lang])}</p>` : ''}</div><div class="m">1</div></div>`);
  }
  h.push('</div>');
  const blockQ = (q, stepsHtml, labelHtml = '', qtext, extra = '', total) => `<div class="q"><div class="qh"><div class="qn">${qLabel(q.n)}${labelHtml}</div><div class="qt">${rich(qtext)}${q.compulsory ? ` <span class="tag">${esc(t.compulsory)}</span>` : ''}</div><div class="m">${total}</div></div>${extra}<div class="steps">${stepsHtml}</div></div>`;
  const parts = [[part2, 1], [part3, 2]];
  for (const [list, idx] of parts) {
    h.push(`<h2 class="part">${esc(t.parts[idx])}</h2>`);
    for (const q of list) {
      if (sum(q.steps) !== q.marks) throw new Error('Marks mismatch Q' + q.n);
      h.push(blockQ(q, stepRows(q.steps, lang), '', ta ? q.qta : q.qen, '', q.marks));
    }
  }
  h.push(`<h2 class="part">${esc(t.parts[3])}</h2>`);
  for (const q of part4) {
    q.choice.forEach((c, i) => {
      if (sum(c.steps) !== q.marks) throw new Error(`Marks mismatch Q${q.n}${c.label}`);
      const lbl = ta ? `(${TA_LETTER[c.label]})` : `(${c.label})`;
      if (i) h.push(`<div class="or">${esc(t.or)}</div>`);
      const fig = c.svg ? `<figure class="fig">${c.svg}</figure>` : '';
      h.push(blockQ(q, stepRows(c.steps, lang), i ? ` ${lbl}` : ` ${lbl}`, ta ? c.qta : c.qen, fig, q.marks));
    });
  }
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(L.en.title.join(' — '))} (${ta ? 'Tamil' : 'English'})</title><style>${css()}</style></head><body class="${lang}">${h.join('\n')}</body></html>`;
}

function css() {
  const k = fs.readFileSync(path.join(KATEX_DIR, 'katex.min.css'), 'utf8').replace(/url\((['"]?)(?:\.\/)?fonts\//g, `url($1file://${KATEX_DIR}/fonts/`);
  return `${k}
@font-face{font-family:"Noto Sans Tamil Local";src:url("file://${TAMIL_FONT}") format("woff2");font-weight:100 900;}
@page{size:A4;margin:15mm 15mm 17mm 15mm}
*{box-sizing:border-box}
body{font:10.4pt/1.42 "Liberation Serif","Noto Sans Tamil Local","Times New Roman",serif;color:#111;margin:0}
body.ta{font-family:"Noto Sans Tamil Local","Liberation Serif",serif;font-size:9.8pt;line-height:1.55}
p{margin:0}
.katex{font-size:1.02em}
.katex-display{margin:.25em 0}
.cover{border-bottom:2px solid #1d3b6f;padding-bottom:8pt;margin-bottom:8pt;break-after:avoid}
h1{margin:0 0 6pt;text-align:center;color:#1d3b6f;font-weight:700}
h1 span{display:block}
h1 .t0{font-size:15pt}h1 .t1{font-size:14pt}h1 .t2{font-size:16pt;margin-top:2pt}
.engtitle{text-align:center;font-size:8.8pt;color:#444;margin:-2pt 0 4pt;font-family:"Liberation Serif",serif}
.meta{text-align:center;font-size:9pt;color:#333;margin-bottom:6pt}
.disclaimer{border:1.4px solid #8a2d12;background:#fff4ee;color:#5a1b08;padding:5pt 8pt;text-align:center;font-size:10pt;margin:6pt 0;border-radius:3pt}
.summary{border-collapse:collapse;margin:6pt auto;font-size:9.4pt}
.summary th,.summary td{border:1px solid #888;padding:2pt 12pt;text-align:center}
.summary th{background:#e8eef9}.summary tr:last-child td{font-weight:700;background:#f4f4f4}
.notes h2{font-size:10.4pt;margin:6pt 0 2pt;color:#1d3b6f}.notes ul{margin:0;padding-left:14pt;font-size:9.2pt}
h2.part{font-size:11pt;background:#1d3b6f;color:#fff;padding:3pt 7pt;margin:12pt 0 6pt;break-after:avoid;border-radius:2pt}
.mcq{display:grid;grid-template-columns:22pt 1fr 22pt;gap:4pt;padding:3.5pt 0;border-bottom:.6pt solid #ccc;break-inside:avoid}
.mcq .qn,.q .qn{font-weight:700}
.mcq .opt{font-weight:700;color:#0b4a8f}
.mcq .why{font-size:9.2pt;color:#333;margin-top:1pt}
.vnote{font-size:8.6pt;color:#8a2d12;margin-top:1pt}
.m{text-align:center;font-weight:700;color:#1d3b6f;white-space:nowrap}
.q{break-inside:avoid;margin:0 0 7pt;border:.8pt solid #b9c3d6;border-radius:3pt;overflow:hidden}
.qh{display:grid;grid-template-columns:auto 1fr 28pt;gap:6pt;background:#eef2fa;padding:3.5pt 6pt;break-after:avoid;align-items:start}
.qt{font-size:9.4pt;color:#222}
.tag{font-size:7.6pt;border:.8pt solid #8a2d12;color:#8a2d12;padding:0 3pt;border-radius:2pt}
.steps{padding:0 6pt}
.step{display:grid;grid-template-columns:1fr 28pt;gap:6pt;padding:3pt 0;border-top:.5pt dotted #bbb;break-inside:avoid}
.step:first-child{border-top:0}
.eq{overflow:visible;padding:0 2pt}
.eq .katex-display{text-align:left}
.eq .katex-display>.katex{text-align:left;white-space:normal}
.or{text-align:center;font-weight:700;margin:6pt 0;letter-spacing:2pt;break-after:avoid}
.fig{margin:4pt auto 2pt;text-align:center;break-inside:avoid}
.fig svg{width:210pt;height:auto}
.steps .step:last-child{border-bottom:0}
`;
}

(async () => {
  const { chromium } = require('playwright');
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = path.join(__dirname, '.build');
  fs.mkdirSync(tmp, { recursive: true });
  const exe = ['/opt/ms-playwright/chromium-1255/chrome-linux64/chrome'].find(p => fs.existsSync(p));
  const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: 'chromium' });
  for (const lang of ['en', 'ta']) {
    const file = path.join(tmp, `${lang}.html`);
    fs.writeFileSync(file, render(lang));
    const page = await browser.newPage();
    await page.goto('file://' + file);
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(OUT, `tn-g12-2025-jun-supp-maths-answer-key-unofficial-${lang}.pdf`);
    await page.pdf({
      path: out, format: 'A4', printBackground: true, displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:7.5pt Liberation Serif,serif;color:#444;padding:0 15mm;display:flex;justify-content:space-between"><span>${L[lang].footer}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`,
      margin: { top: '15mm', bottom: '17mm', left: '15mm', right: '15mm' }, preferCSSPageSize: false,
    });
    await page.close();
    console.log('wrote', path.relative(REPO, out), fs.statSync(out).size);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
