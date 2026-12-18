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

  function tiles(paths, exampleCount) {
    const items = chapterTwoExercises();
    const mcqs = items.filter(q => q.options);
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
      hubTile('ex-' + mcqs[0].exercise, CHECKLIST_ICON, T('MCQs', 'பலவுள் தெரிவு'), String(mcqs.length))
    );
    for (const tile of paths.children) tile.classList.add('book-tile');
  }

  function diagramSvg(id) {
    const reLbl = 'Re';
    const imLbl = 'Im';
    if (id === 'argand') {
      return `<svg viewBox="0 0 280 200" class="glee-svg" role="img" aria-label="${T('Argand plane showing point P(x, y), vector z = x + iy, modulus r and angle theta', 'ஆர்கண்ட் தளத்தில் புள்ளி P(x, y), வெக்டர் z = x + iy, மட்டு r மற்றும் கோணம் θ')}">
        <line x1="26" y1="162" x2="258" y2="162" stroke="#696661" stroke-width="1.4"/>
        <polygon points="258,162 251,158 251,166" fill="#696661"/>
        <line x1="62" y1="186" x2="62" y2="18" stroke="#696661" stroke-width="1.4"/>
        <polygon points="62,18 58,25 66,25" fill="#696661"/>
        <line x1="196" y1="54" x2="196" y2="162" stroke="#9aa8a1" stroke-width="1.2" stroke-dasharray="4 3"/>
        <line x1="62" y1="54" x2="196" y2="54" stroke="#9aa8a1" stroke-width="1.2" stroke-dasharray="4 3"/>
        <path d="M 98 162 A 36 36 0 0 0 90 139" fill="none" stroke="#6e2933" stroke-width="1.6"/>
        <line x1="62" y1="162" x2="196" y2="54" stroke="#166353" stroke-width="2.4"/>
        <circle cx="196" cy="54" r="4.5" fill="#166353"/>
        <text x="244" y="178" class="glee-ax">${reLbl}</text>
        <text x="70" y="28" class="glee-ax">${imLbl}</text>
        <text x="47" y="177" class="glee-ax">O</text>
        <text x="128" y="178" class="glee-lbl">x</text>
        <text x="45" y="112" class="glee-lbl">y</text>
        <text x="103" y="153" class="glee-ang">θ</text>
        <text x="114" y="96" class="glee-key">r = |z|</text>
        <text x="172" y="42" class="glee-key">P(x, y) = x + iy</text>
      </svg>`;
    }
    if (id === 'conjugate') {
      return `<svg viewBox="0 0 280 200" class="glee-svg" role="img" aria-label="${T('Complex conjugate as reflection of z across the real axis', 'மெய் அச்சைப் பொறுத்து z-இன் பிரதிபலிப்பாக இணைக் கலப்பெண்')}">
        <line x1="26" y1="100" x2="258" y2="100" stroke="#696661" stroke-width="1.4"/>
        <polygon points="258,100 251,96 251,104" fill="#696661"/>
        <line x1="68" y1="186" x2="68" y2="16" stroke="#696661" stroke-width="1.4"/>
        <polygon points="68,16 64,23 72,23" fill="#696661"/>
        <line x1="192" y1="40" x2="192" y2="160" stroke="#9aa8a1" stroke-width="1.2" stroke-dasharray="4 3"/>
        <line x1="68" y1="100" x2="192" y2="40" stroke="#166353" stroke-width="2.2"/>
        <line x1="68" y1="100" x2="192" y2="160" stroke="#694d85" stroke-width="2.2"/>
        <path d="M 102 100 A 34 34 0 0 0 98 85" fill="none" stroke="#166353" stroke-width="1.5"/>
        <path d="M 102 100 A 34 34 0 0 1 98 115" fill="none" stroke="#694d85" stroke-width="1.5"/>
        <circle cx="192" cy="40" r="4.2" fill="#166353"/>
        <circle cx="192" cy="160" r="4.2" fill="#694d85"/>
        <text x="242" y="116" class="glee-ax">${reLbl}</text>
        <text x="76" y="26" class="glee-ax">${imLbl}</text>
        <text x="54" y="114" class="glee-ax">O</text>
        <text x="108" y="92" class="glee-lbl">θ</text>
        <text x="108" y="116" class="glee-lbl">−θ</text>
        <text x="180" y="30" class="glee-key">z = x + iy</text>
        <text x="180" y="180" class="glee-alt">z̄ = x − iy</text>
      </svg>`;
    }
    if (id === 'modulus') {
      return `<svg viewBox="0 0 280 195" class="glee-svg" role="img" aria-label="${T('Right triangle OMP showing modulus |z| = sqrt(x² + y²)', 'செங்கோண முக்கோணம் OMP: மட்டு |z| = √(x² + y²)')}">
        <line x1="26" y1="158" x2="256" y2="158" stroke="#696661" stroke-width="1.4"/>
        <polygon points="256,158 249,154 249,162" fill="#696661"/>
        <line x1="60" y1="182" x2="60" y2="16" stroke="#696661" stroke-width="1.4"/>
        <polygon points="60,16 56,23 64,23" fill="#696661"/>
        <polygon points="60,158 198,158 198,48" fill="#edf5ef" stroke="none"/>
        <polyline points="186,158 186,146 198,146" fill="none" stroke="#166353" stroke-width="1.3"/>
        <line x1="60" y1="158" x2="198" y2="158" stroke="#166353" stroke-width="2"/>
        <line x1="198" y1="158" x2="198" y2="48" stroke="#1f5766" stroke-width="2"/>
        <line x1="60" y1="158" x2="198" y2="48" stroke="#6e2933" stroke-width="2.4"/>
        <circle cx="198" cy="48" r="4.2" fill="#6e2933"/>
        <text x="242" y="174" class="glee-ax">${reLbl}</text>
        <text x="68" y="26" class="glee-ax">${imLbl}</text>
        <text x="45" y="173" class="glee-ax">O</text>
        <text x="194" y="174" class="glee-ax">M</text>
        <text x="125" y="174" class="glee-lbl">x</text>
        <text x="206" y="108" class="glee-lbl">y</text>
        <text x="86" y="92" class="glee-ang">|z| = √(x² + y²)</text>
        <text x="184" y="38" class="glee-key">P(x, y)</text>
      </svg>`;
    }
    if (id === 'circle') {
      return `<svg viewBox="0 0 280 200" class="glee-svg" role="img" aria-label="${T('Circle |z - z0| = r with centre z0 and radius r on the Argand plane', 'ஆர்கண்ட் தளத்தில் மையம் z0, ஆரம் r கொண்ட வட்டம் |z - z0| = r')}">
        <line x1="22" y1="168" x2="262" y2="168" stroke="#696661" stroke-width="1.3"/>
        <polygon points="262,168 255,164 255,172" fill="#696661"/>
        <line x1="50" y1="188" x2="50" y2="16" stroke="#696661" stroke-width="1.3"/>
        <polygon points="50,16 46,23 54,23" fill="#696661"/>
        <circle cx="152" cy="96" r="56" fill="#edf5ef" stroke="#166353" stroke-width="2.2"/>
        <line x1="152" y1="96" x2="195" y2="60" stroke="#6e2933" stroke-width="2"/>
        <circle cx="152" cy="96" r="3.8" fill="#181b20"/>
        <circle cx="195" cy="60" r="4" fill="#6e2933"/>
        <text x="246" y="183" class="glee-ax">${reLbl}</text>
        <text x="58" y="26" class="glee-ax">${imLbl}</text>
        <text x="36" y="182" class="glee-ax">O</text>
        <text x="142" y="114" class="glee-key">z₀</text>
        <text x="166" y="75" class="glee-ang">r</text>
        <text x="200" y="56" class="glee-ang">z</text>
        <text x="108" y="142" class="glee-small">|z − z₀| &lt; r</text>
        <text x="198" y="148" class="glee-small">|z − z₀| &gt; r</text>
      </svg>`;
    }
    if (id === 'quadrants') {
      return `<svg viewBox="0 0 280 200" class="glee-svg" role="img" aria-label="${T('Principal argument rules in all four quadrants using acute reference angle alpha', 'குறுங்கோணம் α கொண்டு நான்கு கால்பகுதிகளிலும் முதன்மை வீச்சு விதிகள்')}">
        <line x1="20" y1="100" x2="260" y2="100" stroke="#696661" stroke-width="1.4"/>
        <line x1="140" y1="184" x2="140" y2="16" stroke="#696661" stroke-width="1.4"/>
        <line x1="140" y1="100" x2="212" y2="48" stroke="#166353" stroke-width="2"/>
        <line x1="140" y1="100" x2="68" y2="48" stroke="#1f5766" stroke-width="2"/>
        <line x1="140" y1="100" x2="68" y2="152" stroke="#694d85" stroke-width="2"/>
        <line x1="140" y1="100" x2="212" y2="152" stroke="#6e2933" stroke-width="2"/>
        <circle cx="212" cy="48" r="3.5" fill="#166353"/>
        <circle cx="68" cy="48" r="3.5" fill="#1f5766"/>
        <circle cx="68" cy="152" r="3.5" fill="#694d85"/>
        <circle cx="212" cy="152" r="3.5" fill="#6e2933"/>
        <text x="166" y="34" class="glee-key">Q I: θ = α</text>
        <text x="20" y="34" class="glee-teal">Q II: θ = π − α</text>
        <text x="16" y="176" class="glee-alt">Q III: θ = α − π</text>
        <text x="162" y="176" class="glee-ang">Q IV: θ = −α</text>
        <text x="244" y="94" class="glee-ax">${reLbl}</text>
        <text x="146" y="24" class="glee-ax">${imLbl}</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 280 200" class="glee-svg" role="img" aria-label="${T('Cube roots of unity 1, omega, omega squared forming an equilateral triangle on the unit circle', 'அலகு வட்டத்தில் சமபக்க முக்கோணம் அமைக்கும் ஒன்றின் மூன்றாம் படிமூலங்கள் 1, ω, ω²')}">
      <line x1="34" y1="100" x2="246" y2="100" stroke="#696661" stroke-width="1.3"/>
      <line x1="140" y1="186" x2="140" y2="14" stroke="#696661" stroke-width="1.3"/>
      <circle cx="140" cy="100" r="64" fill="none" stroke="#9aa8a1" stroke-width="1.4" stroke-dasharray="4 3"/>
      <g class="cube-roots">
      <polygon points="204,100 108,44.6 108,155.4" fill="#f2edf8" stroke="#694d85" stroke-width="2"/>
      <line x1="140" y1="100" x2="108" y2="44.6" stroke="#166353" stroke-width="1.4" stroke-dasharray="3 2"/>
      <path d="M 164 100 A 24 24 0 0 0 128 79.2" fill="none" stroke="#6e2933" stroke-width="1.5"/>
      <circle cx="204" cy="100" r="4.2" fill="#166353"/>
      <circle cx="108" cy="44.6" r="4.2" fill="#694d85"/>
      <circle cx="108" cy="155.4" r="4.2" fill="#694d85"/>
      <text x="212" y="95" class="glee-key">1</text>
      <text x="92" y="37" class="glee-alt">ω</text>
      <text x="86" y="172" class="glee-alt">ω²</text>
      <text x="162" y="61" class="glee-ang">2π/3</text>
      </g>
      <text x="234" y="114" class="glee-ax">${reLbl}</text>
      <text x="146" y="24" class="glee-ax">${imLbl}</text>
    </svg>`;
  }

  // Keep the original cube-root diagram as the initial view.
  function unityFigure(item) {
    const figure = el('figure', '', 'glee-figure');
    const label = el('label', T('Order n ', 'படி n '));
    const select = el('select');
    for (const n of [1, 2, 3, 4]) select.add(new Option(n, n));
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
      caption.textContent = descriptions[n];
      plot.innerHTML = diagramSvg('unity');
      if (n === 3) return;
      const svg = plot.firstElementChild;
      svg.setAttribute('aria-label', descriptions[n]);
      svg.querySelector('.cube-roots').remove();
      const points = [[204,100,216,95,'1'], [76,100,50,95,'−1'], [140,36,150,40,'i'], [140,164,150,168,'−i']];
      for (const [x,y,tx,ty,value] of points.slice(0,n)) {
        const dot = document.createElementNS(svg.namespaceURI, 'circle');
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', y);
        dot.setAttribute('r', 4.2);
        dot.setAttribute('class', 'glee-key');
        const name = document.createElementNS(svg.namespaceURI, 'text');
        name.setAttribute('x', tx);
        name.setAttribute('y', ty);
        name.setAttribute('class', 'glee-key');
        name.textContent = value;
        svg.append(dot, name);
      }
    };
    select.addEventListener('change', draw);
    draw();
    figure.append(label, plot, caption);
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
    if (item.figure === 'unity') return unityFigure(item);
    if (item.figure) {
      const figure = el('figure', '', 'glee-figure');
      figure.innerHTML = diagramSvg(item.figure);
      figure.append(el('figcaption', translate(item)));
      return figure;
    }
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
    article.append(stmt);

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

  function renderEntryPaper(group, item) {
    if (group === 'theorems') return renderTheoremPaper(item);
    const article = el('article', '', 'book-paper glee-paper glee-paper-' + group);
    const meta = el('div', '', 'glee-meta');
    if (item.badge) meta.append(el('span', translate(item.badge), 'glee-badge glee-badge-' + group));
    if (meta.childNodes.length) article.append(meta);
    for (const part of item.sections) {
      const section = el('section');
      section.append(el('h2', translate(part)), ...part.blocks.map(block));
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
    if (root.querySelector('.glee-shell')) document.title = originalTitle;
  }

  return {tiles, accepts, render, leave, layoutMath};
})();
