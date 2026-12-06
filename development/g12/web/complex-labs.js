/* Bilingual interactive Complex Numbers labs & 6-part foundational concepts for Grade 12 Chapter 2.
   Bond-light SVG + KaTeX engine designed for low-cost Android phones, zero dropdowns, and offline use. */
const ComplexLabs = (() => {
  const T = (lang, en, ta) => (lang === 'ta' ? ta : en);
  const svgEl = (tag, attrs = {}) => {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    return n;
  };
  const fmt = (v, d = 2) => {
    const r = Math.abs(v) < 1e-9 ? 0 : v;
    return Number.isInteger(r) ? String(r) : r.toFixed(d).replace(/\.?0+$/, '');
  };
  const fmtC = (x, y) => {
    const sx = fmt(x), sy = fmt(Math.abs(y));
    if (Math.abs(y) < 1e-9) return sx;
    if (Math.abs(x) < 1e-9) return (y < 0 ? '-' : '') + (sy === '1' ? 'i' : sy + 'i');
    return sx + (y < 0 ? ' - ' : ' + ') + (sy === '1' ? 'i' : sy + 'i');
  };

  /* Bond-light palette tokens matching PR #510 & Grade 9/10 */
  const COL = {
    bg: '#FAF8F4',
    border: '#D7D4CC',
    grid: '#ECE8DF',
    axis: '#7A7470',
    axisText: '#525B62',
    ink: '#181B20',
    maroon: '#6E2933',
    emerald: '#166353',
    gold: '#B79253',
    muted: '#9C968D'
  };

  function makePlane(range = 6) {
    const size = 280, pad = 22, span = size - 2 * pad;
    const toX = x => pad + ((x + range) / (2 * range)) * span;
    const toY = y => pad + ((range - y) / (2 * range)) * span;
    const svg = svgEl('svg', { viewBox: `0 0 ${size} ${size}`, class: 'cx-svg', role: 'img', 'aria-label': 'Argand plane diagram' });
    svg.append(svgEl('rect', { x: 0, y: 0, width: size, height: size, rx: 12, fill: COL.bg, stroke: COL.border }));
    for (let k = -range; k <= range; k++) {
      if (k === 0) continue;
      const gx = toX(k), gy = toY(k);
      svg.append(svgEl('line', { x1: gx, y1: pad, x2: gx, y2: size - pad, stroke: COL.grid, 'stroke-width': 1 }));
      svg.append(svgEl('line', { x1: pad, y1: gy, x2: size - pad, y2: gy, stroke: COL.grid, 'stroke-width': 1 }));
    }
    svg.append(svgEl('line', { x1: pad, y1: toY(0), x2: size - pad, y2: toY(0), stroke: COL.axis, 'stroke-width': 1.4 }));
    svg.append(svgEl('line', { x1: toX(0), y1: pad, x2: toX(0), y2: size - pad, stroke: COL.axis, 'stroke-width': 1.4 }));
    const lblR = svgEl('text', { x: size - pad - 4, y: toY(0) - 5, 'text-anchor': 'end', fill: COL.axisText, 'font-size': 10, 'font-weight': 700 });
    lblR.textContent = 'Re';
    const lblI = svgEl('text', { x: toX(0) + 5, y: pad + 10, fill: COL.axisText, 'font-size': 10, 'font-weight': 700 });
    lblI.textContent = 'Im';
    svg.append(lblR, lblI);
    return { svg, toX, toY, size, pad, span };
  }

  // Native SVG mathematical glyphs, including dynamic powers and indices.
  // Avoid HTML overlays/foreignObject so labels stay offline-friendly and scalable.
  function mathLabel(node, source) {
    const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺';
    const sub = '₀₁₂₃₄₅₆₇₈₉₋₊';
    const plain = '0123456789−+';
    const input = source.replace(/-/g, '−');
    node.setAttribute('data-cx-math-label', source);
    node.setAttribute('font-family', 'KaTeX_Main, Georgia, serif');
    node.setAttribute('aria-label', source);
    const tokens = input.match(/\^[−+]?\d+|_[−+]?\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+|[₀₁₂₃₄₅₆₇₈₉₋₊]+|[a-zA-Z]\u0304?|./gu) || [];
    for (const token of tokens) {
      const exponent = token[0] === '^' || sup.includes(token[0]);
      const index = token[0] === '_' || sub.includes(token[0]);
      const attrs = {};
      let value = token;
      if (exponent || index) {
        attrs['baseline-shift'] = exponent ? 'super' : 'sub';
        attrs['font-size'] = '72%';
        value = token[0] === '^' || token[0] === '_' ? token.slice(1) :
          Array.from(token, ch => plain[(exponent ? sup : sub).indexOf(ch)]).join('');
      } else if (/^[a-zA-Z]/.test(token)) {
        attrs['font-family'] = 'KaTeX_Math, Georgia, serif';
        attrs['font-style'] = 'italic';
      }
      const span = svgEl('tspan', attrs);
      span.textContent = value;
      node.append(span);
    }
  }

  function positionLabel(plane, x, y, label, dy) {
    // Reserve the full label footprint, not just its starting point.
    // This also keeps long values inside the SVG near the plot edges.
    const width = Math.min(plane.size - 10, Array.from(label.replace(/[\^_]/g, '')).length * 8 + 6);
    const bounds = plane.labelBounds || (plane.labelBounds = []);
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const preferred = x >= plane.size / 2 ? 7 : -width - 7;
    const opposite = preferred === 7 ? -width - 7 : 7;
    const offsets = [[preferred,dy],[opposite,dy],[preferred,20],[opposite,20],[preferred,-23],[opposite,-23]];
    const candidates = offsets.map(([dx, offset]) => [
      clamp(x + dx, 5, plane.size - 5 - width),
      clamp(y + offset, 18, plane.size - 8)
    ]);
    const [left, baseline] = candidates.find(([lx, ly]) =>
      bounds.every(([bx, by, bw]) => Math.abs(ly - by) >= 18 || lx >= bx + bw + 3 || bx >= lx + width + 3)
    ) || candidates[0];
    bounds.push([left, baseline, width]);
    return [left, baseline];
  }

  function addVec(plane, x1, y1, x2, y2, color, label, dashed = false, dy = -7) {
    const { svg, toX, toY } = plane;
    const X1 = toX(x1), Y1 = toY(y1), X2 = toX(x2), Y2 = toY(y2);
    svg.append(svgEl('line', {
      x1: X1, y1: Y1, x2: X2, y2: Y2, stroke: color, 'stroke-width': 2.3,
      'stroke-dasharray': dashed ? '4 3' : ''
    }));
    svg.append(svgEl('circle', { cx: X2, cy: Y2, r: 4.2, fill: color }));
    if (label) {
      const [lx, ly] = positionLabel(plane, X2, Y2, label, dy);
      const t = svgEl('text', {
        x: lx, y: ly, fill: color, 'font-size': 13,
        'text-anchor': 'start', 'paint-order': 'stroke fill',
        stroke: COL.bg, 'stroke-width': 2, 'stroke-linejoin': 'round'
      });
      mathLabel(t, label);
      svg.append(t);
    }
  }

  function slider(labelText, min, max, step, val, onChange) {
    const wrap = document.createElement('label');
    wrap.className = 'cx-ctrl';
    const head = document.createElement('span');
    const out = document.createElement('strong');
    out.textContent = String(val);
    head.append(labelText + ': ', out);
    const inp = document.createElement('input');
    inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
    inp.oninput = () => { out.textContent = inp.value; onChange(Number(inp.value)); };
    wrap.append(head, inp);
    return { wrap, set: v => { inp.value = v; out.textContent = String(v); } };
  }

  function makeChip(label, onClick, active = false) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lab-chip';
    btn.textContent = label;
    btn.setAttribute('aria-pressed', String(active));
    btn.onclick = onClick;
    return btn;
  }

  const scenes = [
    {
      section: '2.1',
      title: { en: 'Powers of i and 90° rotations', ta: 'i-ன் அடுக்குகளும் 90° சுழற்சியும்' },
      subtitle: { en: 'Section 2.1 · Introduction to complex numbers', ta: 'பிரிவு 2.1 · கலப்பெண்கள் அறிமுகம்' },
      meaning: {
        en: 'No real number squares to −1, because every real square is ≥ 0. We introduce the imaginary unit i defined by i² = −1. On a 2D plane, multiplying by i simply turns a number 90° counterclockwise.',
        ta: 'எந்த மெய்யெண்ணின் வர்க்கமும் −1 ஆகாது (மெய்யெண் வர்க்கம் ≥ 0). எனவே i² = −1 என்ற கற்பனை அலகு i அறிமுகப்படுத்தப்படுகிறது. 2D தளத்தில் i-ஆல் பெருக்குவது 90° கடிகார எதிர்த்திசைச் சுழற்சியாகும்.'
      },
      why: {
        en: 'Four 90° turns complete a full 360° circle and return to 1, so i⁴ = 1. Dividing any integer exponent n by 4 leaves a remainder r ∈ {0, 1, 2, 3}, which immediately gives iⁿ = iʳ.',
        ta: 'நான்கு 90° சுழற்சிகள் 360° முழு வட்டத்தை நிறைவு செய்து 1-க்குத் திரும்புவதால் i⁴ = 1. எந்த முழு எண் அடுக்கு n-ஐயும் 4-ஆல் வகுக்கக் கிடைக்கும் மீதி r ∈ {0, 1, 2, 3} மூலம் iⁿ = iʳ என எளிதில் காணலாம்.'
      },
      rule: 'i^1 = i,\\quad i^2 = -1,\\quad i^3 = -i,\\quad i^4 = 1,\\quad i^{4q+r} = i^r,\\quad \\sum_{k=0}^{3} i^{n+k} = 0',
      mistake: {
        en: 'Never write √(−4)·√(−9) = √36 = 6. The rule √a·√b = √(ab) fails when both a and b are negative. Always convert to i first: (2i)(3i) = 6i² = −6.',
        ta: '√(−4)·√(−9) = √36 = 6 என எழுதுவது தவறு. a, b இரண்டும் குறையெண்களாக இருக்கும்போது √a·√b = √(ab) பொருந்தாது. முதலில் i வடிவில் மாற்றுக: (2i)(3i) = 6i² = −6.'
      },
      remember: {
        en: 'Divide the power of i by 4 and keep only the remainder (0 → 1, 1 → i, 2 → −1, 3 → −i). Any 4 consecutive powers of i always sum to 0.',
        ta: 'i-ன் அடுக்கை 4-ஆல் வகுத்து மீதியை மட்டும் எடுத்துக்கொள்க (0 → 1, 1 → i, 2 → −1, 3 → −i). தொடர்ச்சியான எந்த 4 அடுக்குகளின் கூடுதலும் எப்போதும் 0.'
      },
      check: {
        prompt: { en: 'What is the value of i¹⁹⁴⁷ + i¹⁹⁴⁸ + i¹⁹⁴⁹ + i¹⁹⁵⁰?', ta: 'i¹⁹⁴⁷ + i¹⁹⁴⁸ + i¹⁹⁴⁹ + i¹⁹⁵⁰ என்பதன் மதிப்பு என்ன?' },
        options: [
          { en: '0', ta: '0' },
          { en: '2i', ta: '2i' },
          { en: '−2', ta: '−2' }
        ],
        correct: 0,
        explain: {
          en: 'Four consecutive powers of i cycle through {−i, 1, i, −1}, whose sum is always 0.',
          ta: 'தொடர்ச்சியான நான்கு i-ன் அடுக்குகள் {−i, 1, i, −1} ஆக வருவதால் அவற்றின் கூடுதல் எப்போதும் 0.'
        }
      },
      mount(host, lang, renderMath) {
        let n = 3;
        const presets = document.createElement('div'); presets.className = 'cx-presets';
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const s = slider(T(lang, 'Exponent n', 'அடுக்கு n'), -8, 12, 1, n, v => { n = v; syncChips(); draw(); });
        const chipVals = [[-1, 'i⁻¹'], [1, 'i¹'], [2, 'i²'], [3, 'i³'], [4, 'i⁴'], [7, 'i⁷']];
        const chips = chipVals.map(([val, lbl]) => makeChip(lbl, () => { n = val; s.set(val); syncChips(); draw(); }, val === n));
        function syncChips() { chips.forEach((c, idx) => c.setAttribute('aria-pressed', String(chipVals[idx][0] === n))); }
        presets.append(...chips);
        ctrl.append(s.wrap);
        host.append(presets, ctrl, planeHost, mathHost);
        const vals = [[1, 0, '1'], [0, 1, 'i'], [-1, 0, '-1'], [0, -1, '-i']];
        function draw() {
          const r = ((n % 4) + 4) % 4;
          const [vx, vy, lbl] = vals[r];
          const pl = makePlane(2);
          pl.svg.append(svgEl('circle', { cx: pl.toX(0), cy: pl.toY(0), r: pl.toX(1) - pl.toX(0), fill: 'none', stroke: COL.gold, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
          addVec(pl, 0, 0, vx, vy, COL.maroon, `i^${n} = ${lbl}`, false, -8);
          planeHost.replaceChildren(pl.svg);
          const q = Math.floor(n / 4);
          mathHost.replaceChildren(
            renderMath(`${n} = 4(${q}) + ${r}`),
            renderMath(`i^{${n}} = (i^4)^{${q}} \\cdot i^{${r}} = ${lbl}`),
            renderMath(`i^{${n}} + i^{${n+1}} + i^{${n+2}} + i^{${n+3}} = 0`)
          );
        }
        draw();
      }
    },
    {
      section: '2.2',
      title: { en: 'Argand plane and vector addition', ta: 'ஆர்கண்ட் தளமும் வெக்டர் கூட்டலும்' },
      subtitle: { en: 'Section 2.2 · Rectangular form z = x + iy', ta: 'பிரிவு 2.2 · செவ்வக வடிவம் z = x + iy' },
      meaning: {
        en: 'Every complex number z = x + iy is a pair of real coordinates (x, y) plotted on the Argand plane: horizontal axis for Re(z) = x, vertical axis for Im(z) = y. Adding z₁ + z₂ joins their arrows tip-to-tail.',
        ta: 'ஒவ்வொரு கலப்பெண் z = x + iy-உம் ஆர்கண்ட் தளத்தில் (x, y) என்ற புள்ளியாகக் குறிக்கப்படும்: கிடைமட்ட அச்சு Re(z) = x, செங்குத்து அச்சு Im(z) = y. z₁ + z₂ கூட்டல் வெக்டர்களின் இணைகர விதிப்படி அமையும்.'
      },
      why: {
        en: 'Because real parts add only with real parts and imaginary parts only with imaginary parts, (x₁ + iy₁) + (x₂ + iy₂) = (x₁ + x₂) + i(y₁ + y₂), which is identical to 2D vector addition.',
        ta: 'மெய்ப்பகுதிகள் மெய்ப்பகுதிகளுடனும் கற்பனைப் பகுதிகள் கற்பனைப் பகுதிகளுடனும் மட்டுமே கூடுவதால் (x₁ + iy₁) + (x₂ + iy₂) = (x₁ + x₂) + i(y₁ + y₂) என்பது 2D வெக்டர் கூட்டலுக்குச் சமம்.'
      },
      rule: 'z = x + iy \\leftrightarrow (x, y),\\quad z_1 + z_2 = (x_1 + x_2) + i(y_1 + y_2),\\quad iz = -y + ix',
      mistake: {
        en: 'Writing Im(3 − 5i) = −5i is wrong. Both Re(z) and Im(z) are real numbers without i: here Re(z) = 3 and Im(z) = −5.',
        ta: 'Im(3 − 5i) = −5i என எழுதுவது தவறு. Re(z) மற்றும் Im(z) இரண்டும் i இல்லாத மெய்யெண்கள்: இங்கு Re(z) = 3, Im(z) = −5.'
      },
      remember: {
        en: 'Two complex numbers are equal if and only if their real parts match AND their imaginary parts match. Multiplying z by i rotates its point 90° counterclockwise.',
        ta: 'இரு கலப்பெண்கள் சமமாக இருக்க அவற்றின் மெய்ப்பகுதிகளும் கற்பனைப் பகுதிகளும் தனித்தனியாகச் சமமாக இருக்க வேண்டும். z-ஐ i-ஆல் பெருக்கினால் 90° சுழலும்.'
      },
      check: {
        prompt: { en: 'For z = 5 − 7i, what is Im(z)?', ta: 'z = 5 − 7i எனில், Im(z)-ன் மதிப்பு என்ன?' },
        options: [
          { en: '−7i', ta: '−7i' },
          { en: '−7', ta: '−7' },
          { en: '7', ta: '7' }
        ],
        correct: 1,
        explain: {
          en: 'In z = x + iy = 5 + (−7)i, the imaginary part is the real coefficient y = −7.',
          ta: 'z = x + iy = 5 + (−7)i என்பதில் கற்பனைப் பகுதி i-ன் மெய் கெழு y = −7 ஆகும்.'
        }
      },
      mount(host, lang, renderMath) {
        let x = 2, y = 3, x2 = -3, y2 = 2;
        let mode = 'plot', relation = 'plus';
        const tr = (en, ta) => T(lang, en, ta);
        const text = (tag, value, cls = '') => {
          const n = document.createElement(tag);
          n.textContent = value; n.className = cls; return n;
        };
        const stages = text('div', '', 'cx-presets nexus-stages');
        stages.setAttribute('role', 'group'); stages.setAttribute('aria-label', tr('Exploration step', 'ஆய்வுப் படி'));
        const choices = text('div', '', 'nexus-relation');
        choices.setAttribute('role', 'group'); choices.setAttribute('aria-label', tr('Rotation or addition type', 'சுழற்சி அல்லது கூட்டல் வகை'));
        const guide = text('p', '', 'nexus-guide');
        const ctrl = text('div', '', 'cx-controls');
        const planeHost = document.createElement('div');
        const mathHost = text('div', '', 'lab-output');
        mathHost.setAttribute('aria-live', 'polite');
        const task = text('div', '', 'nexus-task');
        const taskCopy = text('p', '', 'nexus-guide');
        const exercise = text('a', '', 'link');
        const reset = makeChip(tr('Reset example', 'எடுத்துக்காட்டை மீட்டமை'), () => {
          x = 2; y = 3; x2 = -3; y2 = 2;
          sx.set(x); sy.set(y); sx2.set(x2); sy2.set(y2); draw();
        });
        reset.removeAttribute('aria-pressed');
        const sx = slider(tr('Real part x', 'மெய்ப்பகுதி x'), -4, 4, 1, x, v => { x = v; draw(); });
        const sy = slider(tr('Imaginary part y', 'கற்பனைப் பகுதி y'), -4, 4, 1, y, v => { y = v; draw(); });
        const sx2 = slider(tr('Second real part x₂', 'இரண்டாம் மெய்ப்பகுதி x₂'), -4, 4, 1, x2, v => { x2 = v; draw(); });
        const sy2 = slider(tr('Second imaginary part y₂', 'இரண்டாம் கற்பனைப் பகுதி y₂'), -4, 4, 1, y2, v => { y2 = v; draw(); });
        const stageButtons = new Map([
          ['plot', tr('1. Plot', '1. குறிக்கவும்')],
          ['rotate', tr('2. Rotate', '2. சுழற்றவும்')],
          ['add', tr('3. Add', '3. கூட்டவும்')]
        ].map(([key, label]) => {
          const b = makeChip(label, () => selectMode(key));
          b.dataset.mode = key; stages.append(b); return [key, b];
        }));
        const relationButtons = new Map([
          ['plus', tr('Multiply by i', 'i-ஆல் பெருக்குக')],
          ['minus', tr('Multiply by −i', '−i-ஆல் பெருக்குக')],
          ['free', tr('Any two numbers', 'ஏதேனும் இரு எண்கள்')]
        ].map(([key, label]) => {
          const b = makeChip(label, () => selectMode(mode, key));
          b.dataset.relation = key; choices.append(b); return [key, b];
        }));
        task.append(taskCopy, exercise);
        host.append(stages, choices, guide, ctrl, planeHost, mathHost, reset, task);

        function selectMode(next, nextRelation = relation) {
          if (!stageButtons.has(next)) return;
          mode = next;
          relation = relationButtons.has(nextRelation) ? nextRelation : 'plus';
          if (mode !== 'add' && relation === 'free') relation = 'plus';
          host.dataset.nexusMode = mode;
          host.dataset.nexusRelation = relation;
          stageButtons.forEach((b, key) => b.setAttribute('aria-pressed', String(key === mode)));
          relationButtons.forEach((b, key) => {
            b.hidden = key === 'free' && mode !== 'add';
            b.setAttribute('aria-pressed', String(key === relation));
            if (key === 'plus' || key === 'minus') b.textContent = mode === 'add'
              ? (key === 'plus' ? 'z + iz' : 'z − iz')
              : (key === 'plus' ? tr('Multiply by i', 'i-ஆல் பெருக்குக') : tr('Multiply by −i', '−i-ஆல் பெருக்குக'));
          });
          choices.hidden = mode === 'plot';
          ctrl.replaceChildren(sx.wrap, sy.wrap, ...(mode === 'add' && relation === 'free' ? [sx2.wrap, sy2.wrap] : []));
          draw();
        }
        host.addEventListener('prism-explore', e => {
          if (e.detail?.mode) selectMode(e.detail.mode, e.detail.relation || 'plus');
        });

        function draw() {
          const free = mode === 'add' && relation === 'free';
          const negative = relation === 'minus';
          const bx = free ? x2 : (negative ? y : -y);
          const by = free ? y2 : (negative ? -x : x);
          const sumX = x + bx, sumY = y + by;
          const first = free ? 'z_1' : 'z';
          const second = free ? 'z_2' : negative ? '-iz' : 'iz';
          const sum = free ? 'z_1+z_2' : negative ? 'z-iz' : 'z+iz';
          const pl = makePlane(Math.max(4, Math.abs(x), Math.abs(y), mode === 'plot' ? 0 : Math.abs(bx), mode === 'plot' ? 0 : Math.abs(by), mode === 'add' ? Math.abs(sumX) : 0, mode === 'add' ? Math.abs(sumY) : 0));
          function vector(a, b, color, label, offset = -7) {
            addVec(pl, 0, 0, a, b, color, label, false, offset);
            if (a === 0 && b === 0) return;
            const X = pl.toX(a), Y = pl.toY(b), dx = X-pl.toX(0), dy = Y-pl.toY(0);
            const len = Math.hypot(dx, dy), ux = dx/len, uy = dy/len;
            pl.svg.append(svgEl('path', { d: 'M '+(X-8*ux+4*uy)+' '+(Y-8*uy-4*ux)+' L '+X+' '+Y+' L '+(X-8*ux-4*uy)+' '+(Y-8*uy+4*ux), fill: 'none', stroke: color, 'stroke-width': 2 }));
          }
          const label1 = free ? 'z₁' : 'z';
          const label2 = free ? 'z₂' : negative ? '−iz' : 'iz';
          const labelSum = free ? 'z₁+z₂' : negative ? 'z−iz' : 'z+iz';
          vector(x, y, COL.ink, label1);
          const formulas = [renderMath(first+' = '+fmtC(x,y))];
          if (mode !== 'plot') {
            if (x !== 0 || y !== 0 || free && (bx !== 0 || by !== 0)) vector(bx, by, COL.emerald, label2, 14);
            formulas.push(renderMath(second+' = '+fmtC(bx,by)));
          }
          if (mode === 'add') {
            addVec(pl, x, y, sumX, sumY, COL.muted, '', true);
            addVec(pl, bx, by, sumX, sumY, COL.muted, '', true);
            if (sumX !== 0 || sumY !== 0) vector(sumX, sumY, COL.maroon, labelSum, 14);
            formulas.push(renderMath(sum+' = ('+x+'+('+bx+')) + i('+y+'+('+by+'))'));
            formulas.push(renderMath('= '+fmtC(sumX,sumY)));
          }
          if (mode === 'plot') {
            guide.textContent = tr('Move x or y. The horizontal coordinate is the real part; the vertical coordinate is the imaginary part.', 'x அல்லது y-ஐ மாற்றுக. கிடைமட்ட ஆயம் மெய்ப்பகுதி; செங்குத்து ஆயம் கற்பனைப் பகுதி.');
            formulas.push(renderMath('(\\operatorname{Re}(z),\\operatorname{Im}(z))=('+x+','+y+')'));
          } else if (free) {
            guide.textContent = tr('Move either number. Follow the dashed lines to the sum: add the real parts and then the imaginary parts.', 'இரு எண்களில் எதையேனும் மாற்றுக. கோடிட்ட கோடுகளைப் பின்பற்றி மெய்ப்பகுதிகளையும் கற்பனைப் பகுதிகளையும் தனித்தனியாகக் கூட்டுக.');
          } else if (mode === 'rotate') {
            guide.textContent = negative
              ? tr('The green arrow is z turned 90° clockwise. Move x or y: the rotated number updates automatically.', 'பச்சை அம்பு z-இன் 90° கடிகாரத் திசைச் சுழற்சி. x அல்லது y மாறினால் சுழன்ற எண்ணும் தானாக மாறும்.')
              : tr('The green arrow is z turned 90° anticlockwise. Move x or y: the rotated number updates automatically.', 'பச்சை அம்பு z-இன் 90° கடிகார எதிர்த்திசைச் சுழற்சி. x அல்லது y மாறினால் சுழன்ற எண்ணும் தானாக மாறும்.');
          } else {
            guide.textContent = tr('Add the original black arrow and the rotated green arrow. The maroon arrow is their sum. Only z needs sliders.', 'கருப்பு அம்பையும் சுழன்ற பச்சை அம்பையும் கூட்டுக. அரக்கு நிற அம்பு அவற்றின் கூடுதல். z-க்கு மட்டுமே நகர்த்திகள் தேவை.');
          }
          if (!free && mode !== 'plot' && x === 0 && y === 0) guide.textContent += tr(' At zero, all points coincide at the origin.', ' பூச்சியத்தில் அனைத்துப் புள்ளிகளும் ஆதியில் ஒன்றாகும்.');
          task.hidden = mode !== 'add' || free;
          taskCopy.textContent = tr('The textbook starts with z = 2 + 3i. Reset the example, then try plotting all three points on paper.', 'பாடநூலில் z = 2 + 3i. எடுத்துக்காட்டை மீட்டமைத்து மூன்று புள்ளிகளையும் தாளில் குறிக்க முயல்க.');
          exercise.href = '#g12-ch2-ex2.2-q2-'+(negative ? 'ii' : 'i');
          exercise.textContent = tr('Try Exercise 2.2 Q2'+(negative ? '(ii)' : '(i)'), 'பயிற்சி 2.2 வினா 2'+(negative ? '(ii)' : '(i)'));
          pl.svg.setAttribute('aria-label', tr('Argand plane: ', 'ஆர்கண்ட் தளம்: ')+formulas.map(n=>n.querySelector('annotation')?.textContent || '').join('; '));
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(...formulas);
        }
        selectMode('plot');
      }
    },
    {
      section: '2.3',
      title: { en: 'Algebraic properties and inverses', ta: 'இயற்கணிதப் பண்புகளும் நேர்மாறுகளும்' },
      subtitle: { en: 'Section 2.3 · Closure, additive & multiplicative inverse', ta: 'பிரிவு 2.3 · கூட்டல் மற்றும் பெருக்கல் நேர்மாறு' },
      meaning: {
        en: 'Complex numbers form a complete arithmetic system (a field): addition and multiplication are closed, commutative, associative, and distributive. Every z has an additive inverse −z, and every nonzero z has a multiplicative inverse z⁻¹.',
        ta: 'கலப்பெண்கள் கூட்டல் மற்றும் பெருக்கலுக்கு அடைவு, பரிமாற்று, சேர்ப்பு மற்றும் பங்கீட்டுப் பண்புகளை நிறைவு செய்யும். ஒவ்வொரு z-க்கும் கூட்டல் நேர்மாறு −z உம், பூச்சியமற்ற z-க்கும் பெருக்கல் நேர்மாறு z⁻¹ உம் உண்டு.'
      },
      why: {
        en: 'To find z⁻¹ = 1/(x + iy), multiply top and bottom by (x − iy). The denominator becomes the positive real number x² + y², giving z⁻¹ = (x − iy)/(x² + y²) so that z · z⁻¹ = 1.',
        ta: 'z⁻¹ = 1/(x + iy) காணத் தொகுதி மற்றும் பகுதியை (x − iy)-ஆல் பெருக்கினால் பகுதி x² + y² என்ற மிகை மெய்யெண்ணாகும்; இதனால் z⁻¹ = (x − iy)/(x² + y²) மற்றும் z · z⁻¹ = 1.'
      },
      rule: '-z = -x - iy,\\qquad z^{-1} = \\dfrac{x - iy}{x^2 + y^2} = \\dfrac{\\bar{z}}{|z|^2} \\;(z \\neq 0)',
      mistake: {
        en: 'Never invert real and imaginary parts separately: (x + iy)⁻¹ is NOT (1/x) + (1/iy). Always divide the conjugate x − iy by x² + y².',
        ta: 'மெய் மற்றும் கற்பனைப் பகுதிகளைத் தனித்தனியாகத் தலைகீழாக்குவது தவறு: (x + iy)⁻¹ ≠ 1/x + 1/(iy). எப்போதும் (x − iy)/(x² + y²) சூத்திரத்தைப் பயன்படுத்துக.'
      },
      remember: {
        en: 'Additive inverse −z reflects z through the origin; multiplicative inverse z⁻¹ exists for every z ≠ 0 and satisfies z · z⁻¹ = 1.',
        ta: 'கூட்டல் நேர்மாறு −z ஆதியைப் பொறுத்து எதிர்த்திசையில் அமையும்; பூச்சியமற்ற ஒவ்வொரு z-க்கும் பெருக்கல் நேர்மாறு z⁻¹ = z̄/|z|² உண்டு.'
      },
      check: {
        prompt: { en: 'What is the multiplicative inverse of z = 1 + i?', ta: 'z = 1 + i என்பதன் பெருக்கல் நேர்மாறு என்ன?' },
        options: [
          { en: '1 − i', ta: '1 − i' },
          { en: '(1 − i) / 2', ta: '(1 − i) / 2' },
          { en: '−1 − i', ta: '−1 − i' }
        ],
        correct: 1,
        explain: {
          en: 'Here x² + y² = 1² + 1² = 2, so z⁻¹ = (1 − i)/2. Check: (1 + i)(1 − i)/2 = (1 + 1)/2 = 1.',
          ta: 'இங்கு x² + y² = 1² + 1² = 2, எனவே z⁻¹ = (1 − i)/2. சரிபார்ப்பு: (1 + i)(1 − i)/2 = 2/2 = 1.'
        }
      },
      mount(host, lang, renderMath) {
        let x = 2, y = 1;
        const presets = document.createElement('div'); presets.className = 'cx-presets';
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const sx = slider('x', -3, 3, 1, x, v => { x = v; draw(); });
        const sy = slider('y', -3, 3, 1, y, v => { y = v; draw(); });
        const presetData = [
          ['1 + i', 1, 1],
          ['2 + i', 2, 1],
          ['−2 + 2i', -2, 2],
          ['0 (no z⁻¹)', 0, 0]
        ];
        const chips = presetData.map(([lbl, px, py], idx) => makeChip(lbl, () => {
          x = px; y = py; sx.set(px); sy.set(py);
          chips.forEach((c, j) => c.setAttribute('aria-pressed', String(j === idx)));
          draw();
        }, idx === 1));
        presets.append(...chips);
        ctrl.append(sx.wrap, sy.wrap);
        host.append(presets, ctrl, planeHost, mathHost);
        function draw() {
          const pl = makePlane(4);
          pl.svg.append(svgEl('circle', { cx: pl.toX(0), cy: pl.toY(0), r: pl.toX(1) - pl.toX(0), fill: 'none', stroke: COL.gold, 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }));
          if (x === 0 && y === 0) {
            addVec(pl, 0, 0, 0, 0, COL.ink, '0');
            planeHost.replaceChildren(pl.svg);
            mathHost.replaceChildren(
              renderMath('z = 0,\\quad -z = 0'),
              renderMath(T(lang, 'z^{-1} \\text{ does not exist for } z = 0', 'z = 0 \\text{-க்கு } z^{-1} \\text{ இல்லை}'))
            );
            return;
          }
          const d = x * x + y * y;
          const ix = x / d, iy = -y / d;
          addVec(pl, 0, 0, x, y, COL.ink, 'z');
          addVec(pl, 0, 0, -x, -y, COL.emerald, '−z', true, 12);
          addVec(pl, 0, 0, ix, iy, COL.maroon, 'z⁻¹', false, 12);
          planeHost.replaceChildren(pl.svg);
          const sign = iy < 0 ? '-' : '+';
          mathHost.replaceChildren(
            renderMath(`z = ${fmtC(x, y)},\\quad -z = ${fmtC(-x, -y)}`),
            renderMath(`z^{-1} = \\dfrac{${fmtC(x, -y)}}{${d}} = \\dfrac{${x}}{${d}} ${sign} \\dfrac{${Math.abs(y)}}{${d}}i`),
            renderMath(`z \\cdot z^{-1} = \\dfrac{(${x})^2 + (${y})^2}{${d}} = 1`)
          );
        }
        draw();
      }
    },
    {
      section: '2.4',
      title: { en: 'Conjugation as reflection', ta: 'இணைக் கலப்பெண்ணும் பிரதிபலிப்பும்' },
      subtitle: { en: 'Section 2.4 · Conjugate z̄ = x − iy', ta: 'பிரிவு 2.4 · இணைக் கலப்பெண் z̄ = x − iy' },
      meaning: {
        en: 'The conjugate z̄ = x − iy keeps the real part unchanged and flips the sign of the imaginary part. On the Argand plane, z̄ is the mirror image of z across the real axis.',
        ta: 'இணைக் கலப்பெண் z̄ = x − iy மெய்ப்பகுதியை மாற்றாமல் கற்பனைப் பகுதியின் குறியை மட்டும் மாற்றும். ஆர்கண்ட் தளத்தில் இது மெய் அச்சைப் பொறுத்த பிரதிபலிப்பாகும்.'
      },
      why: {
        en: 'Multiplying z and z̄ cancels the cross-term ixy: (x + iy)(x − iy) = x² − i²y² = x² + y² = |z|², a purely real number. That is why conjugates rationalize complex denominators.',
        ta: 'z மற்றும் z̄-ஐப் பெருக்கும்போது கற்பனை உறுப்புகள் நீங்கி (x + iy)(x − iy) = x² + y² = |z|² என்ற மெய்யெண் கிடைக்கும். எனவே பின்னப் பகுதியை மெய்யாக்க இணைக் கலப்பெண் பயன்படுகிறது.'
      },
      rule: '\\bar{z} = x - iy,\\quad z\\bar{z} = |z|^2,\\quad \\operatorname{Re}(z)=\\dfrac{z+\\bar{z}}{2},\\quad \\operatorname{Im}(z)=\\dfrac{z-\\bar{z}}{2i}',
      mistake: {
        en: 'Do not flip the sign of the real part. The conjugate of −3 + 2i is −3 − 2i (NOT 3 − 2i).',
        ta: 'மெய்ப்பகுதியின் குறியை மாற்றக் கூடாது. −3 + 2i-ன் இணைக் கலப்பெண் −3 − 2i ஆகும் (3 − 2i அல்ல).'
      },
      remember: {
        en: 'z is purely real ⇔ z = z̄; z is purely imaginary ⇔ z = −z̄. Conjugation distributes over +, −, × and ÷.',
        ta: 'z முழுவதும் மெய் ⇔ z = z̄; z முழுவதும் கற்பனை ⇔ z = −z̄. இணை எடுத்தல் +, −, ×, ÷ அனைத்திலும் பகிர்ந்து கொள்ளும்.'
      },
      check: {
        prompt: { en: 'If z = z̄, where must z lie on the Argand plane?', ta: 'z = z̄ எனில், ஆர்கண்ட் தளத்தில் z எங்கே அமையும்?' },
        options: [
          { en: 'On the real axis (y = 0)', ta: 'மெய் அச்சில் (y = 0)' },
          { en: 'On the imaginary axis (x = 0)', ta: 'கற்பனை அச்சில் (x = 0)' },
          { en: 'Only at the origin', ta: 'ஆதியில் மட்டும்' }
        ],
        correct: 0,
        explain: {
          en: 'x + iy = x − iy implies 2iy = 0, so y = 0. Every point on the real axis is its own mirror image.',
          ta: 'x + iy = x − iy ⇒ 2iy = 0 ⇒ y = 0. மெய் அச்சில் உள்ள அனைத்துப் புள்ளிகளும் தமக்குத் தாமே பிரதிபலிப்பு.'
        }
      },
      mount(host, lang, renderMath) {
        let x = 3, y = 2;
        const presets = document.createElement('div'); presets.className = 'cx-presets';
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const sx = slider('x', -4, 4, 1, x, v => { x = v; draw(); });
        const sy = slider('y', -4, 4, 1, y, v => { y = v; draw(); });
        const presetData = [['3 + 2i', 3, 2], ['−3 + 2i', -3, 2], ['3 (real)', 3, 0], ['2i (imag)', 0, 2]];
        const chips = presetData.map(([lbl, px, py], idx) => makeChip(lbl, () => {
          x = px; y = py; sx.set(px); sy.set(py);
          chips.forEach((c, j) => c.setAttribute('aria-pressed', String(j === idx)));
          draw();
        }, idx === 0));
        presets.append(...chips);
        ctrl.append(sx.wrap, sy.wrap);
        host.append(presets, ctrl, planeHost, mathHost);
        function draw() {
          const pl = makePlane(5);
          addVec(pl, x, y, x, -y, COL.muted, '', true);
          addVec(pl, 0, 0, x, y, COL.ink, 'z');
          addVec(pl, 0, 0, x, -y, COL.maroon, 'z̄', false, 12);
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(
            renderMath(`z = ${fmtC(x, y)},\\quad \\bar{z} = ${fmtC(x, -y)}`),
            renderMath(`z\\bar{z} = (${x})^2 + (${y})^2 = ${x * x + y * y} = |z|^2`),
            renderMath(`\\dfrac{z+\\bar{z}}{2} = ${x} = \\operatorname{Re}(z),\\quad \\dfrac{z-\\bar{z}}{2i} = ${y} = \\operatorname{Im}(z)`)
          );
        }
        draw();
      }
    },
    {
      section: '2.5',
      title: { en: 'Modulus and triangle inequality', ta: 'மட்டு மதிப்பும் முக்கோண சமனிலியும்' },
      subtitle: { en: 'Section 2.5 · Length |z| = √(x² + y²) & bounds', ta: 'பிரிவு 2.5 · நீளம் |z| = √(x² + y²) மற்றும் வரம்புகள்' },
      meaning: {
        en: 'The modulus |z| = √(x² + y²) is the straight-line distance from the origin to z. The distance between z₁ and z₂ is |z₁ − z₂|. Because a straight line is the shortest path between two points, |z₁ + z₂| never exceeds |z₁| + |z₂|.',
        ta: 'மட்டு மதிப்பு |z| = √(x² + y²) என்பது ஆதியிலிருந்து z-க்கு உள்ள நேர்க்கோட்டுத் தொலைவு. இரு புள்ளிகளுக்கு இடைப்பட்ட தொலைவு |z₁ − z₂|. முக்கோணத்தின் ஒரு பக்கம் மற்ற இரு பக்கங்களின் கூடுதலை விட மிகாது என்பதே முக்கோண சமனிலி.'
      },
      why: {
        en: 'In the vector triangle formed by 0, z₁, and z₁ + z₂, the side lengths are |z₁|, |z₂|, and |z₁ + z₂|. Geometry forces ||z₁| − |z₂|| ≤ |z₁ + z₂| ≤ |z₁| + |z₂|.',
        ta: '0, z₁, z₁ + z₂ ஆகியவை உருவாக்கும் முக்கோணத்தின் பக்க நீளங்கள் |z₁|, |z₂|, |z₁ + z₂|. வடிவியல்படி ||z₁| − |z₂|| ≤ |z₁ + z₂| ≤ |z₁| + |z₂|.'
      },
      rule: '|z| = \\sqrt{x^2+y^2},\\quad |z_1 z_2| = |z_1||z_2|,\\quad \\big||z_1| - |z_2|\\big| \\le |z_1 + z_2| \\le |z_1| + |z_2|',
      mistake: {
        en: 'The upper bound is attained when the two nonzero vectors point in the same direction or either vector is zero. Keep the outer modulus signs on the lower bound ||z₁| − |z₂||.',
        ta: 'இரு பூச்சியமற்ற வெக்டர்களும் ஒரே திசையில் இருந்தாலோ அவற்றில் ஒன்று பூச்சியமாக இருந்தாலோ மேல் வரம்பு கிடைக்கும். கீழ் வரம்பு ||z₁| − |z₂||-இல் வெளி மட்டுக் குறிகளையும் எழுதுக.'
      },
      remember: {
        en: 'Modulus distributes over products, quotients with nonzero denominators, and powers where defined. Addition and subtraction obey the triangle inequalities.',
        ta: 'பெருக்கல், பூச்சியமற்ற பகுதியைக் கொண்ட வகுத்தல், வரையறுக்கப்பட்ட அடுக்குகள் ஆகியவற்றில் மட்டு மதிப்பைப் பகிரலாம். கூட்டல், கழித்தலில் முக்கோணச் சமனிலிகள் பயன்படும்.'
      },
      check: {
        prompt: { en: 'If |z₁| = 3 and |z₂| = 5, what is the least possible value of |z₁ + z₂|?', ta: '|z₁| = 3 மற்றும் |z₂| = 5 எனில், |z₁ + z₂|-ன் மீச்சிறு மதிப்பு என்ன?' },
        options: [
          { en: '8', ta: '8' },
          { en: '2', ta: '2' },
          { en: '−2', ta: '−2' }
        ],
        correct: 1,
        explain: {
          en: 'By the reverse triangle inequality, |z₁ + z₂| ≥ ||z₁| − |z₂|| = |3 − 5| = 2 (a modulus can never be negative).',
          ta: 'முக்கோண சமனிலியின்படி |z₁ + z₂| ≥ ||z₁| − |z₂|| = |3 − 5| = 2 (மட்டு மதிப்பு எப்போதும் குறையற்றது).'
        }
      },
      mount(host, lang, renderMath) {
        let x1 = 2, y1 = 1, x2 = 1, y2 = 2;
        const presets = document.createElement('div'); presets.className = 'cx-presets';
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const s1 = slider('x₁', -3, 3, 1, x1, v => { x1 = v; draw(); });
        const s2 = slider('y₁', -3, 3, 1, y1, v => { y1 = v; draw(); });
        const s3 = slider('x₂', -3, 3, 1, x2, v => { x2 = v; draw(); });
        const s4 = slider('y₂', -3, 3, 1, y2, v => { y2 = v; draw(); });
        const presetData = [
          [T(lang, 'Triangle', 'முக்கோணம்'), 2, 1, 1, 2],
          [T(lang, 'Same direction (= max)', 'ஒரே திசை (பெருமம்)'), 2, 1, 2, 1],
          [T(lang, 'Opposite (= min)', 'எதிர்த்திசை (சிறுமம்)'), 3, 0, -2, 0]
        ];
        const chips = presetData.map(([lbl, a, b, c, d], idx) => makeChip(lbl, () => {
          x1 = a; y1 = b; x2 = c; y2 = d; s1.set(a); s2.set(b); s3.set(c); s4.set(d);
          chips.forEach((ch, j) => ch.setAttribute('aria-pressed', String(j === idx)));
          draw();
        }, idx === 0));
        presets.append(...chips);
        ctrl.append(s1.wrap, s2.wrap, s3.wrap, s4.wrap);
        host.append(presets, ctrl, planeHost, mathHost);
        function draw() {
          const sx = x1 + x2, sy = y1 + y2;
          const m1 = Math.hypot(x1, y1), m2 = Math.hypot(x2, y2), ms = Math.hypot(sx, sy);
          const pl = makePlane(6);
          addVec(pl, 0, 0, x1, y1, COL.ink, 'z₁');
          addVec(pl, x1, y1, sx, sy, COL.emerald, 'z₁+z₂');
          addVec(pl, 0, 0, sx, sy, COL.maroon, '', true);
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(
            renderMath(`|z_1| = ${fmt(m1)},\\quad |z_2| = ${fmt(m2)},\\quad |z_1+z_2| = ${fmt(ms)}`),
            renderMath(`${fmt(Math.abs(m1 - m2))} \\le ${fmt(ms)} \\le ${fmt(m1 + m2)}`)
          );
        }
        draw();
      }
    },
    {
      section: '2.6',
      title: { en: 'Geometry and locus of complex numbers', ta: 'கலப்பெண்களின் வடிவியலும் நியமப்பாதையும்' },
      subtitle: { en: 'Section 2.6 · Circles |z − z₀| = r & perpendicular bisectors', ta: 'பிரிவு 2.6 · வட்டம் |z − z₀| = r மற்றும் செங்குத்து இருசமவெட்டி' },
      meaning: {
        en: 'A locus is the set of all points z satisfying a geometric condition. For r > 0, |z − z₀| = r is the circle of points at distance r from z₀. For distinct z₁ and z₂, |z − z₁| = |z − z₂| is their perpendicular bisector.',
        ta: 'ஒரு வடிவியல் நிபந்தனையை நிறைவு செய்யும் அனைத்து z புள்ளிகளின் தொகுப்பே நியமப்பாதை. r > 0 எனில் |z − z₀| = r என்பது z₀-லிருந்து r தொலைவிலுள்ள வட்டம். z₁, z₂ வெவ்வேறு புள்ளிகள் எனில் |z − z₁| = |z − z₂| என்பது அவற்றை இணைக்கும் கோட்டுத்துண்டின் செங்குத்து இருசமவெட்டி.'
      },
      why: {
        en: 'Substituting z = x + iy and squaring both sides converts distance formulas directly into Cartesian equations: (x − x₀)² + (y − y₀)² = r² for a circle, or a linear equation ax + by + c = 0 for a perpendicular bisector.',
        ta: 'z = x + iy எனப் பிரதியிட்டு இருபுறமும் வர்க்கப்படுத்தினால் கார்ட்டீசியன் சமன்பாடு கிடைக்கும்: வட்டத்திற்கு (x − x₀)² + (y − y₀)² = r², செங்குத்து இருசமவெட்டிக்கு நேர்க்கோட்டுச் சமன்பாடு.'
      },
      rule: '|z - z_0| = r \\iff (x - x_0)^2 + (y - y_0)^2 = r^2,\\qquad |z - z_1| = |z - z_2| \\text{ (bisector)}',
      mistake: {
        en: 'Watch the minus sign and coefficient of z! In |3z − 6 + 12i| = 8, divide by 3 first to get |z − (2 − 4i)| = 8/3; the center is (2, −4) and radius is 8/3.',
        ta: 'z-ன் கெழு 1 ஆகவும் மையத்திற்கு முன் கழித்தல் குறியும் இருக்க வேண்டும்! |3z − 6 + 12i| = 8-ஐ 3-ஆல் வகுத்தால் |z − (2 − 4i)| = 8/3; மையம் (2, −4), ஆரம் 8/3.'
      },
      remember: {
        en: '|z − z₀| = r is the circle boundary, |z − z₀| < r is the open interior disk, and |z − z₀| > r is the exterior region.',
        ta: '|z − z₀| = r என்பது வட்ட எல்லை, |z − z₀| < r என்பது வட்டத்தின் உட்பகுதி, |z − z₀| > r என்பது வெளிப்பகுதி.'
      },
      check: {
        prompt: { en: 'What are the center and radius of the circle |z − 2 − i| = 3?', ta: '|z − 2 − i| = 3 என்ற வட்டத்தின் மையம் மற்றும் ஆரம் என்ன?' },
        options: [
          { en: 'Center (−2, −1), radius 3', ta: 'மையம் (−2, −1), ஆரம் 3' },
          { en: 'Center (2, 1), radius 3', ta: 'மையம் (2, 1), ஆரம் 3' },
          { en: 'Center (2, −1), radius 9', ta: 'மையம் (2, −1), ஆரம் 9' }
        ],
        correct: 1,
        explain: {
          en: 'Rewrite as |z − (2 + i)| = 3, so z₀ = 2 + i gives center (2, 1) and radius r = 3.',
          ta: '|z − (2 + i)| = 3 என எழுதினால் z₀ = 2 + i; எனவே மையம் (2, 1), ஆரம் r = 3.'
        }
      },
      mount(host, lang, renderMath) {
        let mode = 'circle', cx = 2, cy = 1, rad = 2;
        const presets = document.createElement('div'); presets.className = 'cx-presets';
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const sx = slider(T(lang, 'Center x₀', 'மையம் x₀'), -2, 2, 1, cx, v => { cx = v; adjustCircle(); });
        const sy = slider(T(lang, 'Center y₀', 'மையம் y₀'), -2, 2, 1, cy, v => { cy = v; adjustCircle(); });
        const sr = slider(T(lang, 'Radius r', 'ஆரம் r'), 1, 3, 1, rad, v => { rad = v; adjustCircle(); });
        const modes = [
          ['circle', T(lang, 'Circle |z − z₀| = r', 'வட்டம் |z − z₀| = r')],
          ['bisector', T(lang, 'Bisector |z − 2| = |z + 2|', 'இருசமவெட்டி |z − 2| = |z + 2|')],
          ['ex26', T(lang, 'Ex 2.6 Q4(i) |z−2−i|=3', 'பயிற்சி 2.6 வினா 4(i)')]
        ];
        const chips = modes.map(([m, lbl], idx) => makeChip(lbl, () => {
          mode = m;
          if (m === 'ex26') { cx = 2; cy = 1; rad = 3; sx.set(2); sy.set(1); sr.set(3); }
          else if (m === 'circle') { cx = 1; cy = 1; rad = 2; sx.set(1); sy.set(1); sr.set(2); }
          draw();
        }, idx === 0));
        presets.append(...chips);
        ctrl.append(sx.wrap, sy.wrap, sr.wrap);
        host.append(presets, ctrl, planeHost, mathHost);
        function adjustCircle() {
          mode = 'circle';
          draw();
        }
        function draw() {
          chips.forEach((chip, i) => chip.setAttribute('aria-pressed', String(modes[i][0] === mode)));
          ctrl.hidden = mode === 'bisector';
          const pl = makePlane(6);
          if (mode === 'bisector') {
            pl.svg.append(svgEl('line', { x1: pl.toX(0), y1: pl.pad, x2: pl.toX(0), y2: pl.size - pl.pad, stroke: COL.maroon, 'stroke-width': 2.5 }));
            addVec(pl, 0, 0, 2, 0, COL.ink, 'z₁ = 2', false, -10);
            addVec(pl, 0, 0, -2, 0, COL.emerald, 'z₂ = −2', false, -10);
            planeHost.replaceChildren(pl.svg);
            mathHost.replaceChildren(
              renderMath('|z - 2| = |z + 2| \\iff (x-2)^2 + y^2 = (x+2)^2 + y^2'),
              renderMath(T(lang, 'x = 0 \\;(\\text{imaginary axis})', 'x = 0 \\;(\\text{கற்பனை அச்சு})'))
            );
            return;
          }
          const rPx = (rad / 12) * pl.span;
          pl.svg.append(svgEl('circle', { cx: pl.toX(cx), cy: pl.toY(cy), r: rPx, fill: 'none', stroke: COL.maroon, 'stroke-width': 2.2 }));
          pl.svg.append(svgEl('circle', { cx: pl.toX(cx), cy: pl.toY(cy), r: 3.8, fill: COL.ink }));
          pl.svg.append(svgEl('line', { x1: pl.toX(cx), y1: pl.toY(cy), x2: pl.toX(cx + rad), y2: pl.toY(cy), stroke: COL.emerald, 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }));
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(
            renderMath(`|z - (${fmtC(cx, cy)})| = ${rad}`),
            renderMath(`(x - (${cx}))^2 + (y - (${cy}))^2 = ${rad * rad}`)
          );
        }
        draw();
      }
    },
    {
      section: '2.7',
      title: { en: 'Polar form and principal argument', ta: 'துருவ வடிவமும் முதன்மை வீச்சும்' },
      subtitle: { en: 'Section 2.7 · Modulus r and principal angle Arg(z) ∈ (−π, π]', ta: 'பிரிவு 2.7 · மட்டு r மற்றும் முதன்மை வீச்சு Arg(z) ∈ (−π, π]' },
      meaning: {
        en: 'Instead of Cartesian steps (x, y), polar form describes a nonzero complex number by its distance r = |z| from the origin and its angle θ from the positive real axis: z = r(cos θ + i sin θ) = r cis θ = r e^(iθ).',
        ta: 'கார்ட்டீசியன் (x, y) முறைக்குப் பதிலாக ஆதியிலிருந்து தொலைவு r = |z| மற்றும் மிகை மெய் அச்சிலிருந்து கோணம் θ மூலம் z = r(cos θ + i sin θ) = r e^(iθ) என எழுதுவதே துருவ வடிவம்.'
      },
      why: {
        en: 'Off the axes, α = tan⁻¹|y/x| is acute. The quadrant determines the principal argument in (−π, π]: I: α, II: π − α, III: −(π − α), IV: −α.',
        ta: 'அச்சுகளில் அமையாத புள்ளிக்கு α = tan⁻¹|y/x| ஒரு குறுங்கோணம். (−π, π] இடைவெளியிலுள்ள முதன்மை வீச்சைக் கால்பகுதி நிர்ணயிக்கிறது: I: α, II: π − α, III: −(π − α), IV: −α.'
      },
      rule: 'z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta},\\quad r = \\sqrt{x^2+y^2},\\quad \\operatorname{Arg}(z) \\in (-\\pi, \\pi]',
      mistake: {
        en: 'Never use θ = tan⁻¹(y/x) blindly! For z = −1 − i (Quadrant III), tan⁻¹(1) = π/4 is in Quadrant I; the true principal argument is −3π/4.',
        ta: 'θ = tan⁻¹(y/x) என நேரடியாகப் பயன்படுத்தக் கூடாது! z = −1 − i (3-ஆம் கால்பகுதி) என்பதன் முதன்மை வீச்சு π/4 அல்ல, −3π/4 ஆகும்.'
      },
      remember: {
        en: 'On the positive and negative real axes the arguments are 0 and π. On the positive and negative imaginary axes they are π/2 and −π/2. The argument at the origin is undefined.',
        ta: 'மிகை, குறை மெய் அச்சுகளில் வீச்சுகள் முறையே 0, π. மிகை, குறை கற்பனை அச்சுகளில் முறையே π/2, −π/2. ஆதியில் வீச்சு வரையறுக்கப்படவில்லை.'
      },
      check: {
        prompt: { en: 'What is the principal argument Arg(−1 − i)?', ta: '−1 − i என்பதன் முதன்மை வீச்சு Arg(−1 − i) என்ன?' },
        options: [
          { en: 'π / 4', ta: 'π / 4' },
          { en: '−3π / 4', ta: '−3π / 4' },
          { en: '5π / 4', ta: '5π / 4' }
        ],
        correct: 1,
        explain: {
          en: '(−1, −1) lies in Quadrant III with α = π/4, so Arg(z) = −(π − π/4) = −3π/4 ∈ (−π, π].',
          ta: '(−1, −1) மூன்றாம் கால்பகுதியில் உள்ளதால் α = π/4 ⇒ Arg(z) = −(π − π/4) = −3π/4 ∈ (−π, π].'
        }
      },
      mount(host, lang, renderMath) {
        let x = -2, y = 2;
        const presets = document.createElement('div'); presets.className = 'cx-presets';
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const sx = slider('x', -4, 4, 1, x, v => { x = v; draw(); });
        const sy = slider('y', -4, 4, 1, y, v => { y = v; draw(); });
        const presetData = [['Q-I (2+2i)', 2, 2], ['Q-II (−2+2i)', -2, 2], ['Q-III (−2−2i)', -2, -2], ['Q-IV (2−2i)', 2, -2]];
        const chips = presetData.map(([lbl, px, py], idx) => makeChip(lbl, () => {
          x = px; y = py; sx.set(px); sy.set(py);
          chips.forEach((c, j) => c.setAttribute('aria-pressed', String(j === idx)));
          draw();
        }, idx === 1));
        presets.append(...chips);
        ctrl.append(sx.wrap, sy.wrap);
        host.append(presets, ctrl, planeHost, mathHost);
        function draw() {
          const pl = makePlane(5);
          addVec(pl, 0, 0, x, y, COL.maroon, 'z');
          planeHost.replaceChildren(pl.svg);
          if (x === 0 && y === 0) {
            mathHost.replaceChildren(renderMath(T(lang, 'z = 0:\\; r = 0,\\; \\arg(0) \\text{ undefined}', 'z = 0:\\; r = 0,\\; \\arg(0) \\text{ வரையறுக்கப்படவில்லை}')));
            return;
          }
          const r = Math.hypot(x, y), deg = Math.atan2(y, x) * 180 / Math.PI;
          const quad = x > 0 && y > 0 ? 'I (θ = α)' : x < 0 && y > 0 ? 'II (θ = π − α)' : x < 0 && y < 0 ? 'III (θ = −(π − α))' : x > 0 && y < 0 ? 'IV (θ = −α)' : T(lang, 'Axis', 'அச்சு');
          mathHost.replaceChildren(
            renderMath(`z = ${fmtC(x, y)},\\quad r = ${fmt(r)}`),
            renderMath(`\\operatorname{Arg}(z) \\approx ${fmt(deg, 1)}^\\circ \\;(${fmt(Math.atan2(y, x) / Math.PI, 2)}\\pi),\\quad \\text{${quad}}`)
          );
        }
        draw();
      }
    },
    {
      section: '2.7',
      title: { en: 'Multiplication as rotation and scaling', ta: 'சுழற்சியும் அளவுமாற்றமும் ஆகப் பெருக்கல்' },
      subtitle: { en: 'Section 2.7 · Euler form & geometric product z₁z₂', ta: 'பிரிவு 2.7 · ஆய்லர் வடிவமும் பெருக்கலின் வடிவியலும்' },
      meaning: {
        en: 'For a nonzero multiplier z₂ = r₂e^(iθ₂), multiplication scales length by r₂ and rotates through the signed angle θ₂. Positive angles turn counterclockwise. Dividing by z₂ scales length by 1/r₂ and rotates through −θ₂.',
        ta: 'பூச்சியமற்ற z₂ = r₂e^(iθ₂)-ஆல் பெருக்கும்போது நீளம் r₂ மடங்காகி, குறியுடன் கூடிய கோணம் θ₂ அளவுக்குச் சுழலும். மிகைக் கோணம் கடிகார எதிர்த்திசையைக் குறிக்கும். z₂-ஆல் வகுக்கும்போது நீளம் 1/r₂ மடங்காகி, −θ₂ அளவுக்குச் சுழலும்.'
      },
      why: {
        en: 'Using e^(iθ₁)·e^(iθ₂) = e^(i(θ₁+θ₂)) (or the cos/sin addition identities), moduli multiply (r₁r₂) while arguments add (θ₁ + θ₂). Multiplying by e^(iθ) with r = 1 is a pure rotation!',
        ta: 'e^(iθ₁)·e^(iθ₂) = e^(i(θ₁+θ₂)) விதிப்படி மட்டுகள் பெருக்கப்படும் (r₁r₂), வீச்சுகள் கூட்டப்படும் (θ₁ + θ₂). r = 1 கொண்ட e^(iθ)-ஆல் பெருக்குவது தூய சுழற்சியாகும்!'
      },
      rule: '\\begin{aligned}z_1 z_2 &= r_1 r_2\\operatorname{cis}(\\theta_1 + \\theta_2) \\\\ \\dfrac{z_1}{z_2} &= \\dfrac{r_1}{r_2}\\operatorname{cis}(\\theta_1 - \\theta_2),\\quad r_2>0\\end{aligned}',
      mistake: {
        en: 'Do not multiply the angles! In z₁z₂, radii multiply (r₁·r₂) while angles ADD (θ₁ + θ₂).',
        ta: 'கோணங்களைப் பெருக்கக் கூடாது! z₁z₂-இல் ஆரங்கள் பெருக்கப்படும் (r₁·r₂), ஆனால் கோணங்கள் கூட்டப்படும் (θ₁ + θ₂).'
      },
      remember: {
        en: 'The zero complex number has no argument. Dividing by 0 is undefined. To give a principal argument for a nonzero result, adjust the angle by a multiple of 2π into (−π, π].',
        ta: 'பூச்சியக் கலப்பெண்ணுக்கு வீச்சு இல்லை. 0-ஆல் வகுத்தல் வரையறுக்கப்படவில்லை. பூச்சியமற்ற முடிவின் முதன்மை வீச்சைக் காண, கோணத்தை 2π-இன் மடங்கைக் கூட்டியோ கழித்தோ (−π, π] இடைவெளிக்குள் கொண்டுவருக.'
      },
      check: {
        prompt: { en: 'If z₁ = 2 cis 30° and z₂ = 3 cis 60°, what is z₁z₂?', ta: 'z₁ = 2 cis 30° மற்றும் z₂ = 3 cis 60° எனில், z₁z₂ என்ன?' },
        options: [
          { en: '5 cis 90°', ta: '5 cis 90°' },
          { en: '6 cis 90° (= 6i)', ta: '6 cis 90° (= 6i)' },
          { en: '6 cis 1800°', ta: '6 cis 1800°' }
        ],
        correct: 1,
        explain: {
          en: 'Multiply moduli: 2 × 3 = 6; add angles: 30° + 60° = 90°. So z₁z₂ = 6(cos 90° + i sin 90°) = 6i.',
          ta: 'மட்டுகளைப் பெருக்க 2 × 3 = 6; கோணங்களைக் கூட்ட 30° + 60° = 90°. எனவே z₁z₂ = 6 cis 90° = 6i.'
        }
      },
      mount(host, lang, renderMath) {
        let r1 = 2, t1 = 30, r2 = 1.5, t2 = 60;
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        ctrl.append(
          slider('r₁', 1, 3, 0.5, r1, v => { r1 = v; draw(); }).wrap,
          slider('θ₁ (°)', -180, 180, 15, t1, v => { t1 = v; draw(); }).wrap,
          slider('r₂', 0.5, 2, 0.5, r2, v => { r2 = v; draw(); }).wrap,
          slider('θ₂ (°)', -180, 180, 15, t2, v => { t2 = v; draw(); }).wrap
        );
        host.append(ctrl, planeHost, mathHost);
        function draw() {
          const a1 = t1 * Math.PI / 180, a2 = t2 * Math.PI / 180;
          const rp = r1 * r2, ap = a1 + a2, tp = t1 + t2;
          const pl = makePlane(6);
          addVec(pl, 0, 0, r1 * Math.cos(a1), r1 * Math.sin(a1), COL.ink, 'z₁');
          addVec(pl, 0, 0, r2 * Math.cos(a2), r2 * Math.sin(a2), COL.emerald, 'z₂');
          addVec(pl, 0, 0, rp * Math.cos(ap), rp * Math.sin(ap), COL.maroon, 'z₁z₂', false, 12);
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(
            renderMath(`z_1 z_2 = (${fmt(r1)}\\cdot${fmt(r2)})\\operatorname{cis}(${t1}^\\circ + ${t2}^\\circ) = ${fmt(rp)}\\operatorname{cis}(${tp}^\\circ)`)
          );
        }
        draw();
      }
    },
    {
      section: '2.8',
      title: { en: "De Moivre's theorem and nth roots on a circle", ta: 'டி மாய்வர் தேற்றமும் வட்டத்தில் n-ஆம் படி மூலங்களும்' },
      subtitle: { en: "Section 2.8 · Powers (cos θ + i sin θ)ⁿ & cube/nth roots of unity", ta: 'பிரிவு 2.8 · அடுக்குகளும் ஒன்றின் n-ஆம் படி மூலங்களும்' },
      meaning: {
        en: "De Moivre's theorem turns raising a polar number to power n into multiplying its angle by n. For w ≠ 0, the n distinct roots of zⁿ = w are spaced by 360°/n on a circle of radius |w|^(1/n).",
        ta: 'டி மாய்வர் தேற்றப்படி துருவ வடிவ எண்ணை n-ஆம் அடுக்கிற்கு உயர்த்தும்போது கோணம் n-ஆல் பெருக்கப்படும். w ≠ 0 எனில், zⁿ = w-ன் n வெவ்வேறு மூலங்களும் |w|^(1/n) ஆரமுள்ள வட்டத்தில் 360°/n இடைவெளியில் அமையும்.'
      },
      why: {
        en: 'Adding 2kπ to the angle before dividing by n gives θ_k = (θ + 2kπ)/n for k = 0, 1, …, n − 1. For unity (z³ = 1), the roots 1, ω, ω² form an equilateral triangle with 1 + ω + ω² = 0.',
        ta: 'கோணத்துடன் 2kπ கூட்டி n-ஆல் வகுத்தால் k = 0, 1, …, n − 1 என n வெவ்வேறு மூலங்கள் கிடைக்கும். ஒன்றின் முப்படி மூலங்கள் 1, ω, ω² சமபக்க முக்கோணத்தை அமைத்து 1 + ω + ω² = 0 ஆகும்.'
      },
      rule: '(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta,\\quad z_k = r^{1/n}\\operatorname{cis}\\left(\\dfrac{\\theta + 2k\\pi}{n}\\right),\\; k=0,\\dots,n-1',
      mistake: {
        en: 'Do not apply De Moivre directly to (sin θ + i cos θ)ⁿ! Convert to (cos φ + i sin φ)ⁿ first using sin θ = cos(π/2 − θ), and remember to add 2kπ before taking nth roots so you do not miss the other n − 1 roots.',
        ta: '(sin θ + i cos θ)ⁿ-க்கு நேரடியாக டி மாய்வர் தேற்றத்தைப் பயன்படுத்தக் கூடாது! முதலில் (cos φ + i sin φ)ⁿ வடிவில் மாற்றுக; n-ஆம் படி மூலம் காணும்போது 2kπ சேர்க்க மறக்காதீர்கள்.'
      },
      remember: {
        en: 'If w = 0, the only root is 0, with multiplicity n. For n ≥ 2 the sum of the nth roots of unity is 0.',
        ta: 'w = 0 எனில், 0 மட்டுமே மூலம். அதன் மடங்கு n. n ≥ 2 எனில் ஒன்றின் n-ஆம் படி மூலங்களின் கூடுதல் 0.'
      },
      check: {
        prompt: { en: 'If ω is a non-real cube root of unity, what is 1 + ω + ω²?', ta: 'ω என்பது ஒன்றின் மெய்யல்லாத முப்படி மூலம் எனில், 1 + ω + ω² என்ன?' },
        options: [
          { en: '1', ta: '1' },
          { en: '0', ta: '0' },
          { en: '3', ta: '3' }
        ],
        correct: 1,
        explain: {
          en: 'Since ω³ − 1 = (ω − 1)(1 + ω + ω²) = 0 and ω ≠ 1, we must have 1 + ω + ω² = 0.',
          ta: 'ω³ − 1 = (ω − 1)(1 + ω + ω²) = 0 மற்றும் ω ≠ 1 என்பதால் 1 + ω + ω² = 0.'
        }
      },
      mount(host, lang, renderMath) {
        let n = 3, baseAngle = 180, radius = 8;
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const presets = document.createElement('div'); presets.className = 'cx-presets';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const sn = slider('n', 2, 6, 1, n, v => { n = v; draw(); });
        const presetData = [
          ['z³ = 1 (ω)', 3, 0, 1],
          ['z³ + 27 = 0', 3, 180, 27],
          ['z⁴ = −1 (Ex 2.9 Q22)', 4, 180, 1]
        ];
        const chips = presetData.map(([lbl, nn, ang, rad]) => makeChip(lbl, () => {
          n = nn; baseAngle = ang; radius = rad; sn.set(nn);
          draw();
        }, false));
        presets.append(...chips);
        ctrl.append(sn.wrap);
        host.append(presets, ctrl, planeHost, mathHost);
        function draw() {
          const rRoot = Math.pow(radius, 1 / n);
          const pl = makePlane(Math.max(4, Math.ceil(rRoot)));
          const rPx = pl.toX(rRoot) - pl.toX(0);
          chips.forEach((chip, index) => {
            const [, degree, angle, modulus] = presetData[index];
            chip.setAttribute('aria-pressed', String(n === degree && baseAngle === angle && radius === modulus));
          });
          pl.svg.append(svgEl('circle', { cx: pl.toX(0), cy: pl.toY(0), r: rPx, fill: 'none', stroke: COL.gold, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
          const rootFormulas = [];
          for (let k = 0; k < n; k++) {
            const angDeg = (baseAngle + 360 * k) / n;
            const ang = angDeg * Math.PI / 180;
            const px = rRoot * Math.cos(ang), py = rRoot * Math.sin(ang);
            addVec(pl, 0, 0, px, py, k === 0 ? COL.maroon : COL.ink, `z_${k}`);
            rootFormulas.push(renderMath(`z_${k} = \\sqrt[${n}]{${radius}}\\operatorname{cis}\\left(\\dfrac{${baseAngle}^\\circ+${k}\\cdot360^\\circ}{${n}}\\right)`));
          }
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(
            renderMath(`z^${n} = ${radius}\\operatorname{cis}(${baseAngle}^\\circ) \\implies |z| = \\sqrt[${n}]{${radius}}`),
            ...rootFormulas
          );
        }
        draw();
      }
    }
  ];

  return { scenes };
})();
