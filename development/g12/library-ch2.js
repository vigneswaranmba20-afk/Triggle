'use strict';
window.ChapterTwoLibrary = (() => {
  const base = 'library-2/';
  const originalTitle = document.title;
  const positions = new Map();
  const proofModes = new Map();

  const groups = {
    definitions: [
      'Definitions', 'வரையறைகள்',
      'All definitions', 'அனைத்து வரையறைகள்'
    ],
    formulas: [
      'Formulas', 'சூத்திரங்கள்',
      'All formulas', 'அனைத்துச் சூத்திரங்கள்'
    ],
    theorems: [
      'Theorems', 'தேற்றங்கள்',
      'All theorems', 'அனைத்துத் தேற்றங்கள்'
    ]
  };

  const translate = item => item[lang];
  const label = group => T(groups[group][0], groups[group][1]);
  const url = (group, item) => base + group + (item ? '/' + item.id : '');

  function tiles(paths, exampleCount, practiceCount) {
    const items = chapterTwoExercises();
    const icons = {
      definitions: BOOK_ICON,
      formulas: TriggleGlyph.icon('sigma'),
      theorems: TriggleGlyph.icon('papers')
    };
    for (const group of Object.keys(groups)) {
      const tile = hubTile(url(group), icons[group], label(group), String(ChapterTwoBook[group].length));
      tile.classList.add('glee-tile', 'glee-' + group);
      paths.append(tile);
    }
    paths.append(
      hubTile('examples-2', TriggleGlyph.icon('explain'), T('Worked Examples', 'எடுத்துக்காட்டுகள்'), String(exampleCount)),
      hubTile(url('exercises'), TriggleGlyph.icon('exercises'), T('Exercises', 'பயிற்சிகள்'),
        String(new Set(items.map(q => q.exercise)).size)),
      hubTile('practice/2', CHECKLIST_ICON, T('MCQ Practice', 'பலவுள் தெரிவுப் பயிற்சி'), String(practiceCount))
    );
    for (const tile of paths.children) tile.classList.add('book-tile');
  }

  // Use a common viewBox. Offsets are measured from the feature being labelled,
  // so resizing the plot scales the label and its clearance together.
  function labelAt([x, y], dx, dy, value, kind = 'lbl') {
    return `<text x="${x + dx}" y="${y + dy}" class="glee-${kind}">${value}</text>`;
  }

  function dot([x, y], kind, r = 4.2) {
    return `<circle cx="${x}" cy="${y}" r="${r}" class="glee-${kind}"/>`;
  }

  function axes(origin, oy = 15) {
    const [x, y] = origin;
    return `<g class="glee-axes">
      <line x1="20" y1="${y}" x2="260" y2="${y}" stroke="#696661" stroke-width="1.4"/>
      <polygon points="260,${y} 253,${y-4} 253,${y+4}" fill="#696661"/>
      <line x1="${x}" y1="186" x2="${x}" y2="14" stroke="#696661" stroke-width="1.4"/>
      <polygon points="${x},14 ${x-4},21 ${x+4},21" fill="#696661"/>
      ${labelAt([260, y], -12, 16, 'Re', 'ax')}
      ${labelAt([x, 14], 17, 4, 'Im', 'ax')}
      ${labelAt(origin, -12, oy, 'O', 'ax')}
      ${dot(origin, 'lbl', 2.5)}
    </g>`;
  }

  // Positive mathematical angles turn anticlockwise (SVG y increases down).
  const turn = 2 * Math.PI;
  const polarPoint = ([x, y], r, a) => [x + r * Math.cos(a), y - r * Math.sin(a)];
  function angleArc(origin, r, angle, stroke) {
    const arc = a => `A ${r} ${r} 0 0 ${a < 0 ? 1 : 0} ${polarPoint(origin, r, a)}`;
    // A single SVG arc with coincident endpoints would disappear at n = 1.
    const path = angle === turn ? arc(Math.PI) + arc(turn) : arc(angle);
    return `<path class="glee-turn" d="M ${polarPoint(origin, r, 0)} ${path}" fill="none" stroke="${stroke}" stroke-width="1.6"/>`;
  }

  function diagramSvg(id, n) {
    const svg = (origin, drawing, fill = '', oy) => `<svg viewBox="0 0 280 200" preserveAspectRatio="xMidYMid meet" class="glee-svg" role="img">
      ${fill}
      ${axes(origin, oy)}
      ${drawing}
    </svg>`;
    const o = [60, 158], p = [198, 48];
    if (id === 'argand') {
      return svg(o, `
        <path d="M 60 48 H 198 V 158" stroke="#9aa8a1" stroke-width="1.2" stroke-dasharray="4 3" fill="none"/>
        ${angleArc(o, 34, Math.atan2(o[1]-p[1], p[0]-o[0]), '#6e2933')}
        <line x1="60" y1="158" x2="198" y2="48" stroke="#166353" stroke-width="2.4"/>
        ${dot(p, 'key', 4.5)}
        ${labelAt(p, 0, -21, 'P(x, y)   ·   z = x + iy', 'key')}
        ${labelAt([p[0], o[1]], 0, 17, 'x')}
        ${labelAt([o[0], p[1]], -17, 0, 'y')}
        ${labelAt(o, 52, -17, 'θ', 'ang')}
        ${labelAt(o, 39, -66, 'r = |z|', 'key')}`);
    }
    if (id === 'conjugate') {
      const origin = [68, 100], angle = Math.atan2(60, 124);
      return svg(origin, `
        <line x1="192" y1="40" x2="192" y2="160" stroke="#9aa8a1" stroke-width="1.2" stroke-dasharray="4 3"/>
        <line x1="68" y1="100" x2="192" y2="40" stroke="#166353" stroke-width="2.2"/>
        <line x1="68" y1="100" x2="192" y2="160" stroke="#694d85" stroke-width="2.2"/>
        ${angleArc(origin, 34, angle, '#166353')}
        ${angleArc(origin, 34, -angle, '#694d85')}
        ${dot([192,40], 'key')}
        ${dot([192,160], 'alt')}
        ${labelAt(origin, 64, -14, 'θ')}
        ${labelAt(origin, 64, 14, '−θ')}
        ${labelAt([192,40], 0, -19, 'z = x + iy', 'key')}
        ${labelAt([192,160], 0, 19, 'z̄ = x − iy', 'alt')}`);
    }
    if (id === 'modulus') {
      const m = [198, 158];
      return svg(o, `
        <polyline points="186,158 186,146 198,146" fill="none" stroke="#166353" stroke-width="1.3"/>
        <line x1="60" y1="158" x2="198" y2="158" stroke="#166353" stroke-width="2"/>
        <line x1="198" y1="158" x2="198" y2="48" stroke="#1f5766" stroke-width="2"/>
        <line x1="60" y1="158" x2="198" y2="48" stroke="#6e2933" stroke-width="2.4"/>
        ${dot(p, 'ang')}
        ${labelAt(p, 0, -20, 'P(x, y)', 'key')}
        ${labelAt(m, 0, 17, 'M', 'ax')}
        ${labelAt(m, -69, 17, '|x|', 'key')}
        ${labelAt(m, 19, -55, '|y|', 'teal')}
        ${labelAt(o, 44, -64, '|z|', 'ang')}`,
      `<polygon points="${o} ${m} ${p}" fill="#edf5ef"/>`);
    }
    if (id === 'circle') {
      const centre = [146, 94], r = 56;
      const a = [118, 94], b = [centre[0] + 4*r/5, centre[1] - 3*r/5], c = [225, 124];
      return svg([50,168], `
        <line x1="146" y1="94" x2="${b[0]}" y2="${b[1]}" stroke="#6e2933" stroke-width="2"/>
        ${dot(centre, 'lbl', 3.8)}
        ${dot(a, 'key', 4)}${dot(b, 'ang', 4)}${dot(c, 'alt', 4)}
        ${labelAt(centre, 0, 18, 'z₀', 'key')}
        ${labelAt(centre, 12, -26, 'r', 'ang')}
        ${labelAt(a, 0, -16, 'A', 'key')}
        ${labelAt(b, 16, -11, 'B', 'ang')}
        ${labelAt(c, 15, 0, 'C', 'alt')}`,
      `<circle cx="${centre[0]}" cy="${centre[1]}" r="${r}" fill="#edf5ef" stroke="#166353" stroke-width="2.2"/>`);
    }
    const origin = [140, 100];
    if (id === 'equal-modulus') {
      // One radius unit is 13 SVG units: sqrt(3²+4²)=5.
      const points = [[3,4],[-3,4],[-3,-4],[3,-4]].map(([x,y]) => [140+x*13,100-y*13]);
      const names = ['3 + 4i','−3 + 4i','−3 − 4i','3 − 4i'];
      return svg(origin, `
        ${points.map(([x,y]) => '<line x1="140" y1="100" x2="'+x+'" y2="'+y+'" stroke="#166353" stroke-width="1.5"/>').join('')}
        ${points.map((point,k)=>dot(point,'key',3.4)+labelAt(point, k===0||k===3?42:-42,k<2?-22:22,names[k],'key')).join('')}`,
        '<circle cx="140" cy="100" r="65" fill="#edf5ef" stroke="#9aa8a1" stroke-width="1.5"/>', 39);
    }
    if (id === 'quadrants') {
      return svg(origin, `
        <line x1="140" y1="100" x2="212" y2="48" stroke="#166353" stroke-width="2"/>
        <line x1="140" y1="100" x2="68" y2="48" stroke="#1f5766" stroke-width="2"/>
        <line x1="140" y1="100" x2="68" y2="152" stroke="#694d85" stroke-width="2"/>
        <line x1="140" y1="100" x2="212" y2="152" stroke="#6e2933" stroke-width="2"/>
        ${dot([212,48], 'key', 3.5)}${dot([68,48], 'teal', 3.5)}
        ${dot([68,152], 'alt', 3.5)}${dot([212,152], 'ang', 3.5)}
        ${labelAt([212,48], 0, -21, 'I · θ = α', 'key')}
        ${labelAt([68,48], 0, -21, 'II · θ = π − α', 'teal')}
        ${labelAt([68,152], 0, 21, 'III · θ = α − π', 'alt')}
        ${labelAt([212,152], 0, 21, 'IV · θ = −α', 'ang')}`, '', 32);
    }
    if (n > 4) {
      const vertices = Array.from({length:n}, (_,k) => polarPoint(origin,64,k*turn/n));
      const tags = vertices.map((v,k) => {
        const loc = polarPoint(origin,83,k*turn/n);
        return dot(v,k?'alt':'key') + labelAt(loc,0,0,k?'k='+k:'1','key');
      });
      return `<svg viewBox="0 0 280 200" class="glee-svg" role="img">
        <circle cx="140" cy="100" r="64" fill="none" stroke="#9aa8a1"/>
        <polygon points="${vertices.join(' ')}" fill="#f2edf8" stroke="#694d85" stroke-width="2"/>
        <path d="M204 100H140L${vertices[1]}" stroke="#166353" fill="none"/>
        ${angleArc(origin,30,turn/n,'#6e2933')}${tags.join('')}</svg>`;
    }
    const labels = {1: ['1'], 2: ['1', '−1'], 3: ['1', 'ω', 'ω²'], 4: ['1', 'i', '−1', '−i']};
    const offsets = {'1': [14,-14], '−1': [-17,-14], i: [31,-7], '−i': [31,7], ω: [-16,-12], 'ω²': [-18,12]};
    const points = labels[n].map((_, k) => polarPoint(origin, 64, k * turn / n));
    const polygon = n >= 3 ? `<polygon points="${points.join(' ')}" fill="#f2edf8" stroke="#694d85" stroke-width="2"/>` : '';
    return svg(origin, `
      <circle cx="140" cy="100" r="64" fill="none" stroke="#9aa8a1" stroke-width="1.4" stroke-dasharray="4 3"/>
      ${n === 2 ? '<line x1="76" x2="204" y1="100" y2="100" stroke="#694d85" stroke-width="2"/>' : ''}
      ${n === 3 ? `<line x1="140" y1="100" x2="${points[1][0]}" y2="${points[1][1]}" stroke="#166353" stroke-width="1.4" stroke-dasharray="3 2"/>` : ''}
      ${angleArc(origin, n === 3 ? 29 : 34, turn/n, '#6e2933')}
      ${labelAt(origin, 11, -11, 'θ', 'ang')}
      ${points.map((point, k) => {
        const name = labels[n][k], kind = k ? 'alt' : 'key';
        return dot(point, kind) + labelAt(point, ...offsets[name], name, kind);
      }).join('')}`, polygon, 11);
  }

  function drawDiagram(plot, id, description, n) {
    plot.innerHTML = diagramSvg(id, n);
    plot.firstElementChild.setAttribute('aria-label', description);
  }

  function unityFigure() {
    const item = ChapterTwoBook.definitions.find(d => d.id === 'roots-of-unity')
      .sections.flatMap(section => section.blocks).find(b => b.figure === 'unity');
    const figure = el('figure', '', 'glee-figure');
    const label = el('label', T('Order n ', 'படி n '));
    const select = el('select');
    const angles = ['2\\pi', '\\pi', '\\dfrac{2\\pi}{3}', '\\dfrac{\\pi}{2}'];
    for (let n = 1; n <= 12; n++) select.add(new Option(n, n));
    select.value = '3';
    label.append(select);
    const plot = el('div');
    const caption = el('figcaption');
    caption.setAttribute('aria-live', 'polite');
    const draw = () => {
      const n = Number(select.value);
      const descriptions = {
        1: T('Only 1. A full turn returns to the start, so ω = 1.', 'ஒரே மூலம் 1. ஒரு முழுச் சுற்றில் தொடக்கப் புள்ளிக்குத் திரும்புவதால் ω = 1.'),
        2: T('A half-turn gives ω = −1. Both roots are real.', 'அரைச் சுற்றில் ω = −1 கிடைக்கும். இரு மூலங்களும் மெய் எண்கள்.'),
        3: translate(item),
        4: T('A quarter-turn gives ω = i. The four roots form a square.', 'கால் சுற்றில் ω = i கிடைக்கும். நான்கு மூலங்களும் சதுரத்தின் உச்சிகளாக அமையும்.')
      };
      if (n > 4) {
        descriptions[n] = T(`Regular polygon with ${n} vertices. Count k anticlockwise from 1.`,
          `${n} உச்சிகளுள்ள ஒழுங்குப் பலகோணம். 1-இலிருந்து கடிகார எதிர்த்திசையில் k-ஐ எண்ணுக.`);
        drawDiagram(plot, 'unity', descriptions[n], n);
        caption.replaceChildren(math(String.raw`\theta=\dfrac{2\pi}{${n}}=\dfrac{360^\circ}{${n}}`), descriptions[n]);
        return;
      }
      drawDiagram(plot, 'unity', descriptions[n], n);
      caption.replaceChildren(math(`\\theta = ${angles[n-1]} = ${360/n}^\\circ`), descriptions[n]);
    };
    select.addEventListener('change', draw);
    draw();
    figure.append(label, plot, caption);
    return figure;
  }

  function staticFigure(item) {
    const figure = el('figure', '', 'glee-figure');
    drawDiagram(figure, item.figure, translate(item));
    const caption = el('figcaption', translate(item));
    if (item.figure === 'modulus') {
      caption.append(math('OM=|x|,\\quad MP=|y|'), math('OP=|z|=\\sqrt{x^2+y^2}'));
    }
    if (item.figure === 'circle') {
      caption.append(math('r>0'));
      for (const [point, region, relation] of [
        ['A', T('Inside', 'உட்புறம்'), '<'],
        ['B', T('On the circle', 'வட்டத்தின் மீது'), '='],
        ['C', T('Outside', 'வெளிப்புறம்'), '>']
      ]) {
        const row = el('div', `${point} · ${region}`, 'glee-region');
        row.append(math(`|z-z_0|${relation}r`, false));
        caption.append(row);
      }
    }
    figure.append(caption);
    return figure;
  }

  // Presentation variants only. Keep the original MathML and TeX annotation
  // for accessibility, copying, and the full-width rendering.
  function stackedTex(tex, compact) {
    const raw = String.raw;
    const stack = rows => raw`\begin{gathered}${rows.join(raw`\\`)}\end{gathered}`;
    const aligned = tex.startsWith(raw`\begin{aligned}`);
    if (aligned) {
      // Only the single-chain proofs can move their first equality down.
      // Keep the authored steps, matrices, cases and other tables intact.
      if (!/^\\begin\{aligned\}(?:\(\\cos|z_1z_2|\\dfrac\{z_1\}\{z_2\})/.test(tex) ||
          !tex.includes(raw`\\&=`)) return;
      tex = tex.replace(raw`\begin{aligned}`, raw`\begin{aligned}&`).replace('&=', raw`\\&=`);
    } else if (tex.includes(raw`\begin`)) return;

    // Keep the two long Cartesian terms within their enclosing brackets
    // or numerator, including in the polar product and quotient proofs.
    const terms = /\(\\cos\\theta_1\\cos\\theta_2[^()]+\)\+i\(\\sin\\theta_1\\cos\\theta_2[^()]+\)/;
    if (terms.test(tex)) {
      tex = tex.replace(terms, pair => stack(pair.split(/(?=\+i\()/)))
        .replace(raw`\bigl[`, raw`\left[`).replace(raw`\bigr]`, raw`\right]`);
    }
    if (aligned) return tex.replace(raw`\times`, raw`\\&{}\times`);

    // If moving the equality was insufficient, keep both trigonometric
    // terms under the same pair of extensible delimiters (including nth roots).
    if (compact) {
      tex = tex.replace(/(?:\\left|\\bigl)?\((\\cos(?:[^()=]|\([^()]*\))+?)([+-]i\\sin(?:[^()=]|\([^()]*\))+?)(?:\\right|\\bigr)?\)(?=$|[,^]|\\q)/,
        (_, real, imaginary) => raw`\left(${stack([real, imaginary])}\right)`);
    }

    // Prefer breaks between independent clauses to breaks within identities.
    // Ignore all operators nested in braces, fractions, powers or brackets.
    const groups = [[raw`\qquad`], [raw`\quad`], [raw`\iff`, raw`\implies`, raw`\land`],
      [raw`\times`, raw`\cdot`], ['=']];
    const cuts = groups.map(() => []);
    let depth = 0;
    for (const match of tex.matchAll(/\\[a-zA-Z]+|\\.|[{}()[\]=]/g)) {
      const token = match[0];
      if ('{(['.includes(token)) ++depth;
      else if ('})]'.includes(token)) --depth;
      else if (!depth && match.index) {
        const group = groups.findIndex(tokens => tokens.includes(token));
        if (group < 0) continue;
        const space = token.endsWith('quad');
        if (space && tex[match.index-1] === ':') continue;
        cuts[group].push({at:match.index, end:match.index + (space ? token.length : 0)});
      }
    }
    if (depth) return;
    let use = cuts.find(list => list.length);
    if (!use) return;
    if (compact) {
      use = cuts.flat().sort((a,b) => a.at-b.at);
    } else if (use === cuts[1] && use.length > 1) {
      // Balance a list of short identities across two rows.
      use = [use[Math.floor((use.length-1)/2)]];
    }
    const rows = [];
    let start = 0;
    for (const cut of use) {
      // Preserve escaped TeX spaces immediately before a line break.
      rows.push(tex.slice(start, cut.at));
      start = cut.end;
    }
    rows.push(tex.slice(start));
    return stack(rows);
  }

  const layouts = new WeakMap();
  function layoutMath() {
    const formulas = root.querySelectorAll('.glee-paper :is(.formula,.formula-inline)');
    // Restore first, then measure as a batch after resize, font load or reveal.
    for (const node of formulas) {
      const saved = layouts.get(node);
      if (saved) node.querySelector('.katex-html').replaceWith(saved.original);
    }
    const overflows = node => node.clientWidth && node.scrollWidth > node.clientWidth + 1;
    let wide = [...formulas].filter(overflows);
    for (const variant of ['stacked', 'compact']) {
      for (const node of wide) {
        const saved = layouts.get(node) || {original:node.querySelector('.katex-html')};
        if (!saved[variant]) {
          const tex = stackedTex(node.querySelector('annotation').textContent, variant === 'compact');
          if (!tex || tex === saved.tex) continue;
          const temp = document.createElement('span');
          katex.render(tex, temp, {displayMode:node.classList.contains('formula'), output:'html', trust:false});
          saved[variant] = temp.querySelector('.katex-html');
          saved[variant].classList.add('glee-stacked');
          saved.tex = tex;
          layouts.set(node, saved);
        }
        node.querySelector('.katex-html').replaceWith(saved[variant]);
      }
      if (variant === 'stacked') wide = wide.filter(overflows);
    }
  }

  function block(item) {
    if (item.tex) {
      const node = math(item.tex);
      if (item.primary) node.classList.add('book-key');
      return node;
    }
    if (item.figure === 'unity') return unityFigure();
    if (item.figure) return staticFigure(item);
    if (item.why) {
      const details = el('details', '', 'glee-why');
      details.append(el('summary', translate(item)));
      const body = el('div', '', 'glee-why-body');
      body.append(...item.blocks.map(block));
      details.append(body);
      return details;
    }
    const node = el('p');
    translate(item).split(/@(\d+)/).forEach((part, i) => {
      node.append(i % 2 ? math(item.slots[Number(part)], false) : part);
    });
    return node;
  }

  function problemLinks(links) {
    if (!links || !links.length) return null;
    const wrap = el('div', '', 'glee-links');
    for (const ref of links) {
      const a = link(translate(ref), ref.id, 'glee-link-pill');
      wrap.append(a);
    }
    return wrap;
  }

  function reviewNotice() {
    return el('p', T(
      'Chapter 2 reference library · Pending teacher review.',
      'அத்தியாயம் 2 குறிப்பு நூலகம் · ஆசிரியர் மதிப்பாய்வு நிலுவையில் உள்ளது.'
    ), 'glee-review-note');
  }

  function index(group, entries) {
    const list = el('nav', '', 'book-list');
    list.setAttribute('aria-label', label(group));
    entries.forEach((item, i) => {
      const row = link('', url(group, item), 'book-row glee-row');
      const number = String(i + 1).padStart(2, '0');
      const arrow = Jade.glyph('chevron');
      arrow.setAttribute('aria-hidden', 'true');
      const textWrap = el('span', '', 'glee-row-body');
      textWrap.append(el('span', translate(item), 'glee-row-title'));
      const tag = item.badge || item.kind;
      if (tag) textWrap.append(el('small', translate(tag), 'glee-row-meta'));
      row.append(el('span', number, 'book-number'), textWrap, arrow);
      row.addEventListener('click', () => positions.set(group, window.scrollY));
      list.append(row);
    });
    return list;
  }

  function adjacent(group, entries, i) {
    const nav = el('nav', '', 'book-pages');
    nav.setAttribute('aria-label', T('Adjacent entries', 'அடுத்தடுத்த பகுதிகள்'));
    for (const offset of [-1, 1]) {
      const item = entries[i + offset];
      if (!item) continue;
      const next = offset === 1;
      const a = link('', url(group, item), 'book-page');
      a.rel = next ? 'next' : 'prev';
      a.append(el('small', next ? T('Next →', 'அடுத்து →') : T('← Previous', '← முந்தையது')), translate(item));
      nav.append(a);
    }
    return nav;
  }

  function renderTheoremPaper(item) {
    const article = el('article', '', 'book-paper glee-paper glee-paper-theorems');
    const meta = el('div', '', 'glee-meta');
    meta.append(el('span', translate(item.kind), 'glee-badge glee-badge-theorem'));
    article.append(meta);

    const stmt = el('section');
    stmt.append(el('h2', T('Statement', 'கூற்று')), ...item.statement.map(block));
    stmt.append(...eurekaCards('theorems', item));
    article.append(stmt);
    if (item.insight) {
      const insight = el('section');
      insight.append(el('h2', translate(item.insight)), ...item.insight.blocks.map(block));
      article.append(insight);
    }

    const proofSec = el('section', '', 'glee-proof-section');
    const head = el('div', '', 'glee-proof-head');
    head.append(el('h2', T('Proof', 'நிரூபணம்')));
    const mode = proofModes.get(item.id) || 'exam';
    const switcher = el('div', '', 'glee-mode-switch');
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', T('Proof mode', 'நிரூபண முறை'));
    const examBtn = el('button', T('Exam Mode', 'தேர்வு முறை'), 'glee-mode-btn');
    const guruBtn = el('button', T('Detailed Mode', 'விரிவான முறை'), 'glee-mode-btn');
    examBtn.type = 'button';
    guruBtn.type = 'button';
    examBtn.dataset.proofMode = 'exam';
    guruBtn.dataset.proofMode = 'detailed';

    const examPanel = el('div', '', 'glee-proof-panel');
    examPanel.dataset.proofPanel = 'exam';
    examPanel.append(...item.examProof.map(block));

    const guruPanel = el('div', '', 'glee-proof-panel glee-guru-panel');
    guruPanel.dataset.proofPanel = 'detailed';
    for (const part of item.guruProof) {
      const sub = el('div', '', 'glee-guru-part');
      sub.append(el('h3', translate(part)), ...part.blocks.map(block));
      guruPanel.append(sub);
    }

    const applyMode = next => {
      proofModes.set(item.id, next);
      examBtn.setAttribute('aria-pressed', String(next === 'exam'));
      guruBtn.setAttribute('aria-pressed', String(next === 'detailed'));
      examPanel.hidden = next !== 'exam';
      guruPanel.hidden = next !== 'detailed';
      if (typeof queueFormulaLayout === 'function') queueFormulaLayout();
    };
    examBtn.addEventListener('click', () => applyMode('exam'));
    guruBtn.addEventListener('click', () => applyMode('detailed'));
    applyMode(mode);

    switcher.append(examBtn, guruBtn);
    head.append(switcher);
    proofSec.append(head, examPanel, guruPanel);
    article.append(proofSec);

    if (item.helps) {
      const helpsSec = el('section', '', 'glee-helps');
      helpsSec.append(el('h2', T('Where it helps', 'எங்கு பயன்படும்?')), block(item.helps));
      const linksNode = problemLinks(item.links);
      if (linksNode) helpsSec.append(linksNode);
      article.append(helpsSec);
    }
    article.append(el('p', translate(item.ref), 'glee-ref'));
    return article;
  }


  // EUREKA: replace only the imaginary-unit arrow array in the renderer.
  // The authored TeX is retained as the original nonvisual reference.
  function eurekaQuarterTurn() {
    const figure = el('figure', '', 'glee-figure glee-quarter-turn');
    const caption = T('Every multiplication by i turns 90° anticlockwise about 0. Four quarter-turns return to 1.',
      'ஒவ்வொரு முறையும் i-ஆல் பெருக்கும்போது 0-ஐ மையமாகக் கொண்டு கடிகாரச் சுழற்சிக்கு எதிராக 90° சுழலும். நான்கு கால் சுற்றுகளுக்குப் பிறகு 1-ஐ மீண்டும் அடையும்.');
    const origin = [180,155], radius = 92;
    const point = a => polarPoint(origin, radius, a);
    const steps = [0,1,2,3].map(j => {
      const start = j*Math.PI/2+.09, end = (j+1)*Math.PI/2-.09;
      const [x,y] = point(end), [a,b] = point(start);
      const tip = [x,y];
      const tangent = [-Math.sin(end),-Math.cos(end)];
      const normal = [-tangent[1],tangent[0]];
      const wings = [1,-1].map(sign => [x-9*tangent[0]+sign*4*normal[0],y-9*tangent[1]+sign*4*normal[1]]);
      const middle = (j+.5)*Math.PI/2;
      return `<path class="eureka-arc" d="M ${a} ${b} A92 92 0 0 0 ${x} ${y}" fill="none" stroke="#216b59" stroke-width="2.8" stroke-linecap="round"/>
        <polygon points="${[tip,...wings].map(p=>p.join(',')).join(' ')}" fill="#216b59"/>
        <text x="${180+60*Math.cos(middle)}" y="${159-60*Math.sin(middle)}" font-size="15" font-weight="600" fill="#216b59" text-anchor="middle">× i</text>`;
    }).join('');
    figure.innerHTML = `<svg class="glee-quarter-turn-svg" viewBox="0 0 360 310" role="img" font-family="system-ui,Tamil,sans-serif">
      <rect width="360" height="310" rx="14" fill="#fafcf9"/>
      <g fill="none" stroke="#9eaea6" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M28 155H331m-7-4 7 4-7 4M180 282V28m-4 7 4-7 4 7"/>
        <circle cx="180" cy="155" r="92" stroke="#dce5de" stroke-dasharray="2 4"/>
      </g>
      <g fill="#52665d" font-size="13">
        <text x="191" y="25">${T('Imaginary','கற்பனை அச்சு')}</text>
        <text x="331" y="140" text-anchor="end">${T('Real','மெய் அச்சு')}</text>
        <text x="190" y="175">0</text>
      </g>
      ${steps}
      <path d="M180 139H196V155" fill="none" stroke="#216b59" stroke-width="1.3"/>
      <text x="200" y="137" fill="#216b59" font-size="12">90°</text>
      <g fill="#216b59" stroke="#fafcf9" stroke-width="1.4">
        ${[0,1,2,3].map(j=>{const [x,y]=point(j*Math.PI/2);return `<circle cx="${x}" cy="${y}" r="4.5"/>`;}).join('')}
      </g>
      <circle cx="180" cy="155" r="2.8" fill="#183f35"/>
      <g fill="#183f35" font-family="serif" font-size="21">
        <text x="285" y="178">1</text><text x="193" y="55" font-style="italic">i</text>
        <text x="76" y="178" text-anchor="end">−1</text><text x="192" y="272" font-style="italic">−i</text>
      </g>
    </svg>`;
    figure.firstElementChild.setAttribute('aria-label', caption + ' 1 → i → −1 → −i → 1.');
    const note = el('figcaption', caption);
    note.append(math(String.raw`1\xrightarrow{\times i}i\xrightarrow{\times i}-1`),
      math(String.raw`-1\xrightarrow{\times i}-i\xrightarrow{\times i}1`));
    figure.append(note);
    return figure;
  }

  // EUREKA: a single source file can support more than one relevant route.
  // English on-screen content; do not mislabel it as Tamil.
  const eurekaAssets = [
    {
      "src": "imaginary-unit-v5.mp4",
      "title": "The Mystery of −1",
      "duration": "2:31"
    },
    {
      "src": "eureka-02-rectangular-form.mp4",
      "title": "Rectangular Form & Argand Plane",
      "duration": "3:18"
    },
    {
      "src": "eureka-03-equality-gold.mp4",
      "title": "Equality of Complex Numbers",
      "duration": "3:23"
    },
    {
      "src": "eureka-04-addition-subtraction-revised.mp4",
      "title": "Complex Addition & Subtraction",
      "duration": "3:51"
    },
    {
      "src": "eureka-05-multiplication-division-inverse.mp4",
      "title": "Complex Multiplication, Division & Inverse",
      "duration": "5:34"
    },
    {
      "src": "eureka-06-conjugate.mp4",
      "title": "Conjugate — The Mirror Effect",
      "duration": "3:23"
    },
    {
      "src": "eureka-07-modulus.mp4",
      "title": "Modulus — The Distance from Zero",
      "duration": "3:30"
    },
    {
      "src": "eureka-08-triangle-inequalities.mp4",
      "title": "Triangle & Reverse Triangle Inequalities",
      "duration": "3:35"
    }
  ];
  const eurekaRoutes = {
    "definitions/imaginary-unit": [
      0
    ],
    "definitions/rectangular-form": [
      1
    ],
    "definitions/argand-plane": [
      1
    ],
    "definitions/equality": [
      2
    ],
    "formulas/complex-arithmetic": [
      3,
      4
    ],
    "theorems/multiplicative-inverse": [
      4
    ],
    "definitions/conjugate": [5],
    "formulas/conjugation": [5],
    "theorems/conjugate-real-imaginary": [5],
    "definitions/modulus": [6],
    "formulas/modulus": [6,7],
    "theorems/triangle-inequality": [7]
  };

  function eurekaVideo(asset) {
    const details = el('details', '', 'glee-eureka-video');
    const summary = el('summary');
    const play = el('span', '▶', 'glee-eureka-play');
    play.setAttribute('aria-hidden','true');
    const text = el('span', '', 'glee-eureka-title');
    text.append(el('strong',asset.title),el('small','Silent Mathematics · '+asset.duration));
    summary.append(play,text);
    const video = el('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.setAttribute('aria-label',asset.title+' — silent mathematics animation in English');
    const error = el('p','Video unavailable. Please try reopening the lesson.','glee-eureka-error');
    error.hidden = true;
    video.addEventListener('error',()=>{error.hidden=false;});
    details.append(summary,video,error);
    details.addEventListener('toggle',()=>{
      if (details.open && !video.hasAttribute('src')) video.src = asset.src;
      if (!details.open) video.pause();
    });
    return details;
  }

  function eurekaCards(group, item) {
    if (window.G12Release?.eurekaVideos !== true) return [];
    const route = group + '/' + item.id;
    const asset = G12Release.discovery?.find(a => a.routes.includes(base + route));
    if (!asset) return lang === 'en'
      ? (eurekaRoutes[route] || []).map(i => eurekaVideo(eurekaAssets[i])) : [];

    const lab = el('details', '', 'glee-lab');
    lab.dataset.lesson = asset.id;
    lab.append(el('summary', T('Try it yourself', 'நீங்களே முயலுங்கள்')));
    lab.addEventListener('toggle', async () => {
      if (!lab.open || lab.childElementCount > 1) return;
      try {
        const {mount} = await import(releaseAsset('./discovery-labs.js'));
        if (lab.isConnected && lab.open && lab.childElementCount === 1) {
          mount(lab, asset.id, unityFigure);
        }
      } catch (error) {
        lab.append(el('p', T('Lab unavailable. Continue with the explanation below.',
          'பயிற்சியைத் திறக்க இயலவில்லை. கீழே உள்ள விளக்கத்தைப் படிக்கவும்.')));
        console.error(error);
      }
    });
    return lang === 'en' ? [eurekaVideo(asset), lab] : [lab];
  }

  function renderEntryPaper(group, item) {
    if (group === 'theorems') return renderTheoremPaper(item);
    const article = el('article', '', 'book-paper glee-paper glee-paper-' + group);
    const meta = el('div', '', 'glee-meta');
    if (item.badge) meta.append(el('span', translate(item.badge), 'glee-badge glee-badge-' + group));
    if (meta.childNodes.length) article.append(meta);
    let placed = false;
    const cards = eurekaCards(group,item);
    // Video 08 belongs with the combined bounds, not the modulus definition.
    const boundsCards = group === 'formulas' && item.id === 'modulus' ? cards.splice(1) : [];
    for (const part of item.sections) {
      const section = el('section');
      const imaginary = group === 'definitions' && item.id === 'imaginary-unit';
      section.append(el('h2', translate(part)));
      for (const b of part.blocks) {
        section.append(imaginary && part.en === 'A quarter-turn' && b.tex?.startsWith(String.raw`\begin{array}{ccccc}`)
          ? eurekaQuarterTurn() : block(b));
        // Definition/key formula → discovery video → explanation.
        if (!placed && b.primary && cards.length) {
          section.append(...cards);
          placed = true;
        }
        if (boundsCards.length && part.en === 'Summary properties (1)–(8)' && b === part.blocks[part.blocks.length-1]) section.append(...boundsCards);
      }
      article.append(section);
    }
    const linksNode = problemLinks(item.links);
    if (linksNode) {
      const sec = el('section', '', 'glee-helps');
      sec.append(el('h2', T('Apply in Chapter 2', 'அத்தியாயம் 2-இல் பயன்படுத்துக')), linksNode);
      article.append(sec);
    }
    article.append(el('p', translate(item.ref), 'glee-ref'));
    return article;
  }

  function render(route) {
    const [, group, id] = route.split('/');
    if (group === 'exercises') {
      const shell = el('section', '', 'book-shell glee-shell');
      const heading = T('Exercises', 'பயிற்சிகள்');
      shell.append(link('← ' + T('Chapter 2', 'அத்தியாயம் 2'), 'chapter-2', 'book-back'),
        el('h1', heading), chapterTwoExerciseGrid());
      root.append(shell);
      document.title = heading + ' · ' + T('Chapter 2', 'அத்தியாயம் 2') + ' · Samacheer Maths';
      return;
    }
    const entries = ChapterTwoBook[group];
    const i = entries.findIndex(item => item.id === id);
    const item = entries[i];
    const heading = item ? translate(item) : label(group);
    const shell = el('div', '', 'book-shell glee-shell glee-group-' + group);
    const top = el('div', '', 'book-top');
    const back = item ? T(groups[group][2], groups[group][3]) : T('Chapter 2', 'அத்தியாயம் 2');
    top.append(link('← ' + back, item ? url(group) : 'chapter-2', 'book-back'));
    if (item) top.append(el('span', (i + 1) + ' / ' + entries.length, 'book-number'));
    shell.append(top, el('h1', heading), reviewNotice());
    if (item) {
      shell.append(renderEntryPaper(group, item), adjacent(group, entries, i));
    } else {
      shell.append(index(group, entries));
    }
    root.append(shell);
    document.title = heading + ' · ' + T('Chapter 2', 'அத்தியாயம் 2') + ' · Samacheer Maths';
    if (!item && positions.has(group)) {
      requestAnimationFrame(() => {
        if (shell.isConnected) window.scrollTo(0, positions.get(group));
      });
    }
  }

  function accepts(route) {
    return route === url('exercises') || /^library-2\/(?:definitions|formulas|theorems)(?:\/[^/]*)?$/.test(route);
  }

  function leave() {
    root.querySelectorAll('.glee-eureka-video video').forEach(video=>video.pause());
    if (root.querySelector('.glee-shell')) document.title = originalTitle;
  }

  return {tiles, accepts, render, leave, layoutMath};
})();
