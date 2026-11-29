/* Bilingual interactive Complex Numbers labs for Grade 12 Chapter 2.
   Reusable SVG + KaTeX engine designed for low-cost Android phones and offline use. */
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

  function makePlane(range = 6) {
    const size = 280, pad = 22, span = size - 2 * pad;
    const toX = x => pad + ((x + range) / (2 * range)) * span;
    const toY = y => pad + ((range - y) / (2 * range)) * span;
    const svg = svgEl('svg', { viewBox: `0 0 ${size} ${size}`, class: 'cx-svg', role: 'img' });
    svg.append(svgEl('rect', { x: 0, y: 0, width: size, height: size, rx: 10, fill: '#fbfcfe', stroke: '#d6e0ec' }));
    for (let k = -range; k <= range; k++) {
      if (k === 0) continue;
      const gx = toX(k), gy = toY(k);
      svg.append(svgEl('line', { x1: gx, y1: pad, x2: gx, y2: size - pad, stroke: '#edf2f7', 'stroke-width': 1 }));
      svg.append(svgEl('line', { x1: pad, y1: gy, x2: size - pad, y2: gy, stroke: '#edf2f7', 'stroke-width': 1 }));
    }
    svg.append(svgEl('line', { x1: pad, y1: toY(0), x2: size - pad, y2: toY(0), stroke: '#6c8096', 'stroke-width': 1.4 }));
    svg.append(svgEl('line', { x1: toX(0), y1: pad, x2: toX(0), y2: size - pad, stroke: '#6c8096', 'stroke-width': 1.4 }));
    const lblR = svgEl('text', { x: size - pad - 4, y: toY(0) - 5, 'text-anchor': 'end', fill: '#4e6177', 'font-size': 10 });
    lblR.textContent = 'Re';
    const lblI = svgEl('text', { x: toX(0) + 5, y: pad + 10, fill: '#4e6177', 'font-size': 10 });
    lblI.textContent = 'Im';
    svg.append(lblR, lblI);
    return { svg, toX, toY, size };
  }

  function addVec(plane, x1, y1, x2, y2, color, label, dashed = false, dy = -7) {
    const { svg, toX, toY } = plane;
    const X1 = toX(x1), Y1 = toY(y1), X2 = toX(x2), Y2 = toY(y2);
    svg.append(svgEl('line', {
      x1: X1, y1: Y1, x2: X2, y2: Y2, stroke: color, 'stroke-width': 2.2,
      'stroke-dasharray': dashed ? '4 3' : ''
    }));
    svg.append(svgEl('circle', { cx: X2, cy: Y2, r: 4, fill: color }));
    if (label) {
      const lx = Math.max(18, Math.min(262, X2 + (x2 >= 0 ? 6 : -6)));
      const ly = Math.max(14, Math.min(270, Y2 + dy));
      const t = svgEl('text', {
        x: lx, y: ly, fill: color, 'font-size': 11, 'font-weight': 700,
        'text-anchor': x2 >= 0 ? 'start' : 'end'
      });
      t.textContent = label;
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

  const scenes = [
    {
      title: { en: 'Powers of i and 90° rotations', ta: 'i-ன் அடுக்குகளும் 90° சுழற்சியும்' },
      desc: {
        en: 'Multiplying by i rotates by 90° counterclockwise on the unit circle. Every 4 powers return to 1, and any 4 consecutive powers sum to 0.',
        ta: 'i-ஆல் பெருக்கும்போது அலகு வட்டத்தில் 90° கடிகார எதிர்த்திசையில் சுழலும். ஒவ்வொரு 4 அடுக்குகளுக்கும் 1-க்குத் திரும்பும்; 4 தொடர்ச்சியான அடுக்குகளின் கூடுதல் 0.'
      },
      mount(host, lang, renderMath) {
        let n = 3;
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const s = slider(T(lang, 'Exponent n', 'அடுக்கு n'), -8, 12, 1, n, v => { n = v; draw(); });
        ctrl.append(s.wrap);
        host.append(ctrl, planeHost, mathHost);
        const vals = [[1, 0, '1'], [0, 1, 'i'], [-1, 0, '-1'], [0, -1, '-i']];
        function draw() {
          const r = ((n % 4) + 4) % 4;
          const [vx, vy, lbl] = vals[r];
          const pl = makePlane(2);
          pl.svg.append(svgEl('circle', { cx: pl.toX(0), cy: pl.toY(0), r: pl.toX(1) - pl.toX(0), fill: 'none', stroke: '#cbd6e2', 'stroke-width': 1.5 }));
          addVec(pl, 0, 0, vx, vy, '#1b416d', `i^${n} = ${lbl}`, false, -8);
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
      title: { en: 'Argand plane and vector addition', ta: 'ஆர்கண்ட் தளமும் வெக்டர் கூட்டலும்' },
      desc: {
        en: 'Complex numbers add like 2D vectors: z₁ + z₂ completes the parallelogram. Try the Exercise 2.2 Q2 presets to see z, iz, and z + iz.',
        ta: 'கலப்பெண்கள் 2D வெக்டர்களைப் போலக் கூடும்: z₁ + z₂ இணைகரத்தை நிறைவு செய்யும். பயிற்சி 2.2 வினா 2 நிலைகளையும் சோதிக்கலாம்.'
      },
      mount(host, lang, renderMath) {
        let x1 = 2, y1 = 3, x2 = -3, y2 = 2;
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const presets = document.createElement('div'); presets.className = 'cx-presets';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const s1 = slider('x₁', -4, 4, 1, x1, v => { x1 = v; draw(); });
        const s2 = slider('y₁', -4, 4, 1, y1, v => { y1 = v; draw(); });
        const s3 = slider('x₂', -4, 4, 1, x2, v => { x2 = v; draw(); });
        const s4 = slider('y₂', -4, 4, 1, y2, v => { y2 = v; draw(); });
        const b1 = document.createElement('button'); b1.type = 'button'; b1.textContent = 'z, iz, z+iz (Ex 2.2 Q2i)';
        b1.onclick = () => { x1 = 2; y1 = 3; x2 = -3; y2 = 2; s1.set(2); s2.set(3); s3.set(-3); s4.set(2); draw(); };
        const b2 = document.createElement('button'); b2.type = 'button'; b2.textContent = 'z, -iz, z-iz (Ex 2.2 Q2ii)';
        b2.onclick = () => { x1 = 2; y1 = 3; x2 = 3; y2 = -2; s1.set(2); s2.set(3); s3.set(3); s4.set(-2); draw(); };
        presets.append(b1, b2);
        ctrl.append(s1.wrap, s2.wrap, s3.wrap, s4.wrap);
        host.append(presets, ctrl, planeHost, mathHost);
        function draw() {
          const sx = x1 + x2, sy = y1 + y2;
          const pl = makePlane(6);
          addVec(pl, 0, 0, x1, y1, '#1b416d', 'z₁');
          addVec(pl, 0, 0, x2, y2, '#2d7a64', 'z₂');
          addVec(pl, x1, y1, sx, sy, '#9aaec2', '', true);
          addVec(pl, 0, 0, sx, sy, '#b34b22', 'z₁+z₂', false, 12);
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(
            renderMath(`z_1 = ${fmtC(x1, y1)},\\quad z_2 = ${fmtC(x2, y2)}`),
            renderMath(`z_1 + z_2 = (${x1}+${x2}) + i(${y1}+${y2}) = ${fmtC(sx, sy)}`)
          );
        }
        draw();
      }
    },
    {
      title: { en: 'Conjugation as reflection', ta: 'இணைக் கலப்பெண்ணும் பிரதிபலிப்பும்' },
      desc: {
        en: 'The conjugate z̄ = x − iy reflects z across the real axis. Real numbers stay fixed on the mirror; z·z̄ equals |z|².',
        ta: 'இணைக் கலப்பெண் z̄ = x − iy என்பது மெய் அச்சைப் பொறுத்த பிரதிபலிப்பாகும். மெய்யெண்கள் மாறாது; z·z̄ = |z|².'
      },
      mount(host, lang, renderMath) {
        let x = 3, y = 2;
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        ctrl.append(
          slider('x', -4, 4, 1, x, v => { x = v; draw(); }).wrap,
          slider('y', -4, 4, 1, y, v => { y = v; draw(); }).wrap
        );
        host.append(ctrl, planeHost, mathHost);
        function draw() {
          const pl = makePlane(5);
          addVec(pl, x, y, x, -y, '#b6c6d6', '', true);
          addVec(pl, 0, 0, x, y, '#1b416d', 'z');
          addVec(pl, 0, 0, x, -y, '#b34b22', 'z̄', false, 12);
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(
            renderMath(`z = ${fmtC(x, y)},\\quad \\bar{z} = ${fmtC(x, -y)}`),
            renderMath(`z\\bar{z} = ${x}^2 + (${y})^2 = ${x * x + y * y} = |z|^2`),
            renderMath(`\\frac{z+\\bar{z}}{2} = ${x} = \\operatorname{Re}(z),\\quad \\frac{z-\\bar{z}}{2i} = ${y} = \\operatorname{Im}(z)`)
          );
        }
        draw();
      }
    },
    {
      title: { en: 'Modulus, triangle inequality and circle locus', ta: 'மட்டு, முக்கோண சமனிலி மற்றும் வட்ட நியமப்பாதை' },
      desc: {
        en: 'Compare |z₁ + z₂| with |z₁| + |z₂| and | |z₁| − |z₂| |, and see the circle locus |z − z₁| = r.',
        ta: '|z₁ + z₂| மதிப்பை |z₁| + |z₂| மற்றும் ||z₁| − |z₂|| உடன் ஒப்பிட்டு |z − z₁| = r வட்டத்தைப் பார்க்க.'
      },
      mount(host, lang, renderMath) {
        let x1 = 2, y1 = 1, x2 = 1, y2 = 2;
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        ctrl.append(
          slider('x₁', -3, 3, 1, x1, v => { x1 = v; draw(); }).wrap,
          slider('y₁', -3, 3, 1, y1, v => { y1 = v; draw(); }).wrap,
          slider('x₂', -3, 3, 1, x2, v => { x2 = v; draw(); }).wrap,
          slider('y₂', -3, 3, 1, y2, v => { y2 = v; draw(); }).wrap
        );
        host.append(ctrl, planeHost, mathHost);
        function draw() {
          const sx = x1 + x2, sy = y1 + y2;
          const m1 = Math.hypot(x1, y1), m2 = Math.hypot(x2, y2), ms = Math.hypot(sx, sy);
          const pl = makePlane(6);
          const rPx = (2 / 12) * (280 - 44);
          pl.svg.append(svgEl('circle', { cx: pl.toX(x1), cy: pl.toY(y1), r: rPx, fill: 'none', stroke: '#9ab6d4', 'stroke-dasharray': '4 3', 'stroke-width': 1.4 }));
          addVec(pl, 0, 0, x1, y1, '#1b416d', 'z₁');
          addVec(pl, x1, y1, sx, sy, '#2d7a64', 'z₁+z₂');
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
      title: { en: 'Polar form and principal argument', ta: 'துருவ வடிவமும் முதன்மை வீச்சும்' },
      desc: {
        en: 'Explore how the quadrant of (x, y) determines the principal argument θ ∈ (−π, π] from α = tan⁻¹|y/x|.',
        ta: '(x, y) அமையும் கால்பகுதியைப் பொறுத்து α = tan⁻¹|y/x|-லிருந்து முதன்மை வீச்சு θ ∈ (−π, π] எவ்வாறு அமைகிறது எனப் பார்க்க.'
      },
      mount(host, lang, renderMath) {
        let x = -2, y = 2;
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        ctrl.append(
          slider('x', -4, 4, 1, x, v => { x = v; draw(); }).wrap,
          slider('y', -4, 4, 1, y, v => { y = v; draw(); }).wrap
        );
        host.append(ctrl, planeHost, mathHost);
        function draw() {
          const pl = makePlane(5);
          addVec(pl, 0, 0, x, y, '#1b416d', 'z');
          planeHost.replaceChildren(pl.svg);
          if (x === 0 && y === 0) {
            mathHost.replaceChildren(renderMath('z = 0:\\; r = 0,\\; \\arg(0) \\text{ undefined}'));
            return;
          }
          const r = Math.hypot(x, y), deg = Math.atan2(y, x) * 180 / Math.PI;
          const quad = x > 0 && y > 0 ? 'I (θ = α)' : x < 0 && y > 0 ? 'II (θ = π − α)' : x < 0 && y < 0 ? 'III (θ = −(π − α))' : x > 0 && y < 0 ? 'IV (θ = −α)' : 'Axis';
          mathHost.replaceChildren(
            renderMath(`z = ${fmtC(x, y)},\\quad r = ${fmt(r)}`),
            renderMath(`\\operatorname{Arg}(z) \\approx ${fmt(deg, 1)}^\\circ \\;(${fmt(Math.atan2(y, x) / Math.PI, 2)}\\pi),\\quad \\text{${quad}}`)
          );
        }
        draw();
      }
    },
    {
      title: { en: 'Multiplication as rotation and scaling', ta: 'சுழற்சியும் அளவுமாற்றமும் ஆகப் பெருக்கல்' },
      desc: {
        en: 'Multiplying z₁ = r₁ cis θ₁ by z₂ = r₂ cis θ₂ scales the radius by r₂ and rotates counterclockwise by θ₂.',
        ta: 'z₁ = r₁ cis θ₁-ஐ z₂ = r₂ cis θ₂-ஆல் பெருக்கும்போது ஆரம் r₂ மடங்காகவும் கோணம் θ₂ அளவிற்குக் கடிகார எதிர்த்திசையிலும் சுழலும்.'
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
          addVec(pl, 0, 0, r1 * Math.cos(a1), r1 * Math.sin(a1), '#1b416d', 'z₁');
          addVec(pl, 0, 0, r2 * Math.cos(a2), r2 * Math.sin(a2), '#2d7a64', 'z₂');
          addVec(pl, 0, 0, rp * Math.cos(ap), rp * Math.sin(ap), '#b34b22', 'z₁z₂', false, 12);
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(
            renderMath(`z_1 z_2 = (${fmt(r1)}\\cdot${fmt(r2)})\\operatorname{cis}(${t1}^\\circ + ${t2}^\\circ) = ${fmt(rp)}\\operatorname{cis}(${tp}^\\circ)`)
          );
        }
        draw();
      }
    },
    {
      title: { en: "De Moivre's theorem and nth roots on a circle", ta: 'டி மாய்வர் தேற்றமும் வட்டத்தில் n-ஆம் படி மூலங்களும்' },
      desc: {
        en: 'The n roots of zⁿ = w sit equally spaced by 360°/n around a circle of radius |w|^(1/n).',
        ta: 'zⁿ = w சமன்பாட்டின் n மூலங்களும் |w|^(1/n) ஆரமுள்ள வட்டத்தில் 360°/n இடைவெளியில் சமமாக அமையும்.'
      },
      mount(host, lang, renderMath) {
        let n = 3, baseAngle = 180, radius = 8;
        const ctrl = document.createElement('div'); ctrl.className = 'cx-controls';
        const presets = document.createElement('div'); presets.className = 'cx-presets';
        const planeHost = document.createElement('div');
        const mathHost = document.createElement('div'); mathHost.className = 'lab-output';
        mathHost.setAttribute('aria-live', 'polite');
        const sn = slider('n', 2, 6, 1, n, v => { n = v; draw(); });
        const sb = (lbl, nn, ang, rad) => {
          const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = lbl;
          btn.onclick = () => { n = nn; baseAngle = ang; radius = rad; sn.set(nn); draw(); };
          return btn;
        };
        presets.append(
          sb('z³ = 1 (ω)', 3, 0, 1),
          sb('z³ + 27 = 0', 3, 180, 27),
          sb('z⁴ = −1 (Ex 2.9 Q22)', 4, 180, 1)
        );
        ctrl.append(sn.wrap);
        host.append(presets, ctrl, planeHost, mathHost);
        function draw() {
          const rRoot = Math.pow(radius, 1 / n);
          const pl = makePlane(4);
          const rPx = (rRoot / 8) * (280 - 44);
          pl.svg.append(svgEl('circle', { cx: pl.toX(0), cy: pl.toY(0), r: rPx, fill: 'none', stroke: '#cbd6e2', 'stroke-width': 1.5 }));
          const pts = [];
          for (let k = 0; k < n; k++) {
            const angDeg = (baseAngle + 360 * k) / n;
            const ang = angDeg * Math.PI / 180;
            const px = rRoot * Math.cos(ang), py = rRoot * Math.sin(ang);
            pts.push([px, py, angDeg]);
            addVec(pl, 0, 0, px, py, '#1b416d', `z_${k}`);
          }
          planeHost.replaceChildren(pl.svg);
          mathHost.replaceChildren(
            renderMath(`z^${n} = ${radius}\\operatorname{cis}(${baseAngle}^\\circ) \\implies r^{1/${n}} = ${fmt(rRoot)}`),
            renderMath(pts.map(([, , d], k) => `z_${k} = ${fmt(rRoot)}\\operatorname{cis}(${fmt(d, 1)}^\\circ)`).join(',\\; '))
          );
        }
        draw();
      }
    }
  ];

  return { scenes };
})();
