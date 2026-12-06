/* Original responsive SVG diagrams for Grade 9 worked examples (Chapters 1, 2, 4, 5, 6, 7). */
(() => {
  'use strict';

  const ink = '#252744';
  const edge = '#354e94';
  const accent = '#925025';
  const shade = 'rgba(53, 78, 148, 0.22)';
  const shadeAlt = 'rgba(146, 80, 37, 0.20)';

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);

  const svgWrap = (height, title, body) =>
    `<div class="diagram-wrap"><svg class="g10-worked-example-figure" viewBox="0 0 360 ${height}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">` +
    `<title>${esc(title)}</title><g fill="none" stroke="${edge}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</g>` +
    `<style>.g10-worked-example-figure text{fill:${ink};stroke:#fff;stroke-width:3.5;paint-order:stroke;font:600 14px system-ui,sans-serif;text-anchor:middle;dominant-baseline:central}</style></svg></div>`;

  const txt = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${esc(s)}</text>`;
  const line = (x1, y1, x2, y2, attrs = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attrs}/>`;
  const circle = (cx, cy, r, attrs = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" ${attrs}/>`;
  const rect = (x, y, w, h, attrs = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${attrs}/>`;

  function twoCircleVenn(title, { leftLabel = 'A', rightLabel = 'B', leftText = '', midText = '', rightText = '', outText = '', disjoint = false, shadeMode = 'none' }) {
    let body = rect(24, 16, 312, 176, 'rx="10" fill="#fafbff" stroke="#9aa8c7" stroke-width="1.5"');
    body += txt(320, 32, 'U');
    if (disjoint) {
      body += circle(112, 108, 52, `fill="${shadeMode === 'both' ? shade : 'none'}"`) + txt(112, 44, leftLabel);
      body += circle(248, 108, 52, `fill="${shadeMode === 'both' ? shade : 'none'}"`) + txt(248, 44, rightLabel);
      if (leftText) body += txt(112, 108, leftText);
      if (rightText) body += txt(248, 108, rightText);
    } else {
      const uid = 'v' + Math.random().toString(36).slice(2, 7);
      if (shadeMode === 'outer') {
        body += rect(24, 16, 312, 176, `rx="10" fill="${shade}" stroke="none"`);
        body += circle(142, 108, 58, 'fill="#fafbff" stroke="none"') + circle(218, 108, 58, 'fill="#fafbff" stroke="none"');
      } else if (shadeMode === 'symdiff') {
        body += circle(142, 108, 58, `fill="${shade}" stroke="none"`) + circle(218, 108, 58, `fill="${shade}" stroke="none"`);
        body += `<clipPath id="${uid}"><circle cx="142" cy="108" r="58"/></clipPath><circle cx="218" cy="108" r="58" fill="#fafbff" stroke="none" clip-path="url(#${uid})"/>`;
      } else if (shadeMode === 'compA') {
        body += rect(24, 16, 312, 176, `rx="10" fill="${shade}" stroke="none"`);
        body += circle(142, 108, 58, 'fill="#fafbff" stroke="none"');
      } else if (shadeMode === 'compAminusB') {
        body += rect(24, 16, 312, 176, `rx="10" fill="${shade}" stroke="none"`);
        body += circle(142, 108, 58, 'fill="#fafbff" stroke="none"');
        body += circle(218, 108, 58, `fill="${shade}" stroke="none"`);
      }
      body += circle(142, 108, 58) + txt(98, 44, leftLabel);
      body += circle(218, 108, 58) + txt(262, 44, rightLabel);
      if (leftText) body += txt(112, 108, leftText);
      if (midText) body += txt(180, 108, midText);
      if (rightText) body += txt(248, 108, rightText);
    }
    if (outText) body += txt(62, 174, outText);
    return svgWrap(208, title, body);
  }

  function threeCircleVenn(title, { labels = ['A', 'B', 'C'], vals = {}, shadeMode = 'none' }) {
    let body = rect(24, 14, 312, 206, 'rx="10" fill="#fafbff" stroke="#9aa8c7" stroke-width="1.5"');
    body += txt(320, 28, 'U');
    const uid = 't' + Math.random().toString(36).slice(2, 7);
    if (shadeMode === 'AcapBuc') {
      body += `<clipPath id="${uid}A"><circle cx="180" cy="86" r="52"/></clipPath>`;
      body += `<circle cx="144" cy="144" r="52" fill="${shade}" stroke="none" clip-path="url(#${uid}A)"/>`;
      body += `<circle cx="216" cy="144" r="52" fill="${shade}" stroke="none" clip-path="url(#${uid}A)"/>`;
    } else if (shadeMode === 'AminusBuc') {
      body += `<circle cx="180" cy="86" r="52" fill="${shade}" stroke="none"/>`;
      body += `<circle cx="144" cy="144" r="52" fill="#fafbff" stroke="none"/>`;
      body += `<circle cx="216" cy="144" r="52" fill="#fafbff" stroke="none"/>`;
    }
    body += circle(180, 86, 52) + txt(180, 26, labels[0]);
    body += circle(144, 144, 52) + txt(84, 166, labels[1]);
    body += circle(216, 144, 52) + txt(276, 166, labels[2]);
    if (vals.a !== undefined) body += txt(180, 62, vals.a);
    if (vals.b !== undefined) body += txt(120, 156, vals.b);
    if (vals.c !== undefined) body += txt(240, 156, vals.c);
    if (vals.ab !== undefined) body += txt(150, 108, vals.ab);
    if (vals.ac !== undefined) body += txt(210, 108, vals.ac);
    if (vals.bc !== undefined) body += txt(180, 158, vals.bc);
    if (vals.abc !== undefined) body += txt(180, 122, vals.abc);
    if (vals.out !== undefined) body += txt(64, 200, vals.out);
    return svgWrap(232, title, body);
  }

  function rightTriangleFig(title, lang, { A, B, C, hyp, opp, adj, thetaAt, angleLabel = 'θ' }) {
    const u = (s) => lang === 'ta' ? s.replace('cm', 'செ.மீ') : s;
    let body = `<polygon points="72,166 268,166 268,42" fill="rgba(53,78,148,0.06)" stroke="${edge}"/>`;
    body += `<polyline points="252,166 252,150 268,150" stroke="${ink}"/>`;
    body += txt(58, 172, A) + txt(280, 172, B) + txt(278, 34, C);
    if (thetaAt === 'A') {
      body += `<path d="M104,166 A32,32 0 0,0 99,149" stroke="${accent}"/>` + txt(124, 152, angleLabel);
    }
    if (adj) body += txt(170, 184, u(adj));
    if (opp) body += txt(302, 104, u(opp));
    if (hyp) body += txt(154, 92, u(hyp));
    return svgWrap(204, title, body);
  }

  function render({ item, lang }) {
    const id = item?.id;
    const ta = lang === 'ta';
    if (!id || !id.startsWith('c9-')) return null;

    // Chapter 1 Venn diagrams
    if (id === 'c9-1-example-1-8') {
      const title = ta ? 'வெட்டாக் கணங்கள் A மற்றும் B' : 'Disjoint sets A and B';
      return { html: twoCircleVenn(title, { leftLabel: 'A', rightLabel: 'B', leftText: '20, 22, 23, 24', rightText: '25, 30, 40, 45', disjoint: true }), caption: title };
    }
    if (id === 'c9-1-example-1-11') {
      const title = ta ? 'P ∪ Q வென்படம்' : 'Venn diagram for P ∪ Q';
      return { html: twoCircleVenn(title, { leftLabel: 'P', rightLabel: 'Q', leftText: 'n', midText: 'm', rightText: 'i, j', shadeMode: 'none' }), caption: title };
    }
    if (id === 'c9-1-example-1-16') {
      const title = ta ? 'A Δ B = (A − B) ∪ (B − A) வென்படம்' : 'Venn diagram for A Δ B = (A − B) ∪ (B − A)';
      return { html: twoCircleVenn(title, { shadeMode: 'symdiff' }), caption: title };
    }
    if (id === 'c9-1-example-1-17') {
      const title = ta ? 'வென்படம் U, A, B' : 'Venn diagram with elements of A, B, and U';
      return { html: twoCircleVenn(title, { leftText: 'a, i, u', midText: 'e, o', rightText: 'b, c', outText: 'd, g' }), caption: title };
    }
    if (id === 'c9-1-example-1-18') {
      const title = ta ? 'A′, (A − B)′ மற்றும் (A ∪ B)′ வென்படங்கள்' : 'Venn diagrams for A′, (A − B)′, and (A ∪ B)′';
      return {
        html: twoCircleVenn(ta ? '(i) A′' : '(i) A′', { shadeMode: 'compA' }) +
          twoCircleVenn(ta ? '(ii) (A − B)′' : '(ii) (A − B)′', { shadeMode: 'compAminusB' }) +
          twoCircleVenn(ta ? '(iii) (A ∪ B)′' : '(iii) (A ∪ B)′', { shadeMode: 'outer' }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-22') {
      const title = ta ? 'A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) வென்படம்' : 'Venn diagram for A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)';
      return { html: threeCircleVenn(title, { shadeMode: 'AcapBuc' }), caption: title };
    }
    if (id === 'c9-1-example-1-23') {
      const title = ta ? 'A − (B ∪ C) = (A − B) ∩ (A − C) வென்படம்' : 'Venn diagram for A − (B ∪ C) = (A − B) ∩ (A − C)';
      return { html: threeCircleVenn(title, { shadeMode: 'AminusBuc' }), caption: title };
    }
    if (id === 'c9-1-example-1-25') {
      const title = ta ? '(A ∪ B)′ = A′ ∩ B′ வென்படம்' : 'Venn diagram for (A ∪ B)′ = A′ ∩ B′';
      return { html: twoCircleVenn(title, { shadeMode: 'outer' }), caption: title };
    }
    if (id === 'c9-1-example-1-27') {
      const title = ta ? 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B) வென்படம்' : 'Venn diagram verifying n(A ∪ B) = n(A) + n(B) − n(A ∩ B)';
      return { html: twoCircleVenn(title, { leftText: '5, 15', midText: '10, 20', rightText: '30, 40, 50' }), caption: title };
    }
    if (id === 'c9-1-example-1-30') {
      const title = ta ? 'வளைகோல்பந்தாட்டம் (H) மற்றும் மட்டைப்பந்து (C)' : 'Hockey (H) and Cricket (C) Venn diagram';
      return { html: twoCircleVenn(title, { leftLabel: 'H', rightLabel: 'C', leftText: '190', midText: '110', rightText: '140' }), caption: title };
    }
    if (id === 'c9-1-example-1-31') {
      const title = ta ? 'வெண்ணிலா (V) மற்றும் சாக்லேட் (C)' : 'Vanilla (V) and Chocolate (C) Venn diagram';
      return { html: twoCircleVenn(title, { leftLabel: 'V', rightLabel: 'C', leftText: '35 − x', midText: 'x = 5', rightText: '30 − x' }), caption: title };
    }
    if (id === 'c9-1-example-1-32') {
      const title = ta ? 'கல்லூரி விளையாட்டுகள்: C, F, H' : 'College sports Venn diagram: C, F, H';
      return { html: threeCircleVenn(title, { labels: ['C', 'F', 'H'], vals: { a: '174', b: '116', c: '102', ab: '26', ac: '24', bc: '22', abc: '16' } }), caption: title };
    }
    if (id === 'c9-1-example-1-33') {
      const title = ta ? 'வாகனங்கள்: S, C, B (n(U)=600)' : 'Vehicles Venn diagram: S, C, B (n(U)=600)';
      return { html: threeCircleVenn(title, { labels: ['S', 'C', 'B'], vals: { a: '230', b: '74', c: '54', ab: '40', ac: '10', bc: '6', abc: '80', out: '106' } }), caption: title };
    }
    if (id === 'c9-1-example-1-35') {
      const title = ta ? 'இதழ்கள்: A, B, C (n(U)=200)' : 'Magazines Venn diagram: A, B, C (n(U)=200)';
      return { html: threeCircleVenn(title, { labels: ['A', 'B', 'C'], vals: { a: 'a', b: 'b', c: 'c', ab: 'x', ac: 'z', bc: 'y', abc: 'r = 50' } }), caption: title };
    }

    // Chapter 2 Number lines & √9.3 construction
    if (id === 'c9-2-example-2-13') {
      const title = ta ? 'எண்கோட்டில் √9.3 வரைதல்' : 'Geometric construction of √9.3 on a number line';
      let body = line(28, 146, 336, 146, `stroke="${ink}"`);
      body += '<path d="M52,146 A108,108 0 0,1 268,146" stroke="' + edge + '"/>';
      body += line(246, 146, 246, 80, `stroke="${accent}"`) + '<path d="M246,80 A66,66 0 0,1 312,146" stroke-dasharray="5 4" stroke="' + accent + '"/>';
      body += txt(52, 164, 'A') + txt(160, 164, 'O') + txt(246, 164, 'B (0)') + txt(268, 164, 'C (1)') + txt(314, 164, 'E (√9.3)') + txt(246, 66, 'D');
      body += txt(150, 134, ta ? '9.3 செ.மீ' : '9.3 cm') + txt(218, 110, '√9.3');
      return { html: svgWrap(186, title, body), caption: title };
    }
    if (id === 'c9-2-example-2-14' || id === 'c9-2-example-2-15') {
      const is14 = id === 'c9-2-example-2-14';
      const title = ta ? 'தொடர் உருப்பெருக்க எண்கோடு' : 'Successive magnification number line';
      const stages = is14
        ? [['4', '4.8', '4.9', '5'], ['4.80', '4.86', '4.87', '4.90'], ['4.860', '4.863', '4.865', '4.870']]
        : [['3', '3.4', '3.5', '4'], ['3.40', '3.45', '3.46', '3.50'], ['3.4540', '3.4545', '3.4547', '3.4550']];
      let body = '';
      stages.forEach((row, idx) => {
        const y = 36 + idx * 54;
        body += line(36, y, 324, y, `stroke="${edge}"`);
        [36, 160, 224, 324].forEach((x, j) => {
          body += line(x, y - 6, x, y + 6, `stroke="${j === 1 && idx === 2 ? accent : ink}"`);
          body += txt(x, y + 18, row[j]);
        });
      });
      return { html: svgWrap(180, title, body), caption: title };
    }

    // Chapter 4 Geometry & Constructions
    if (id.startsWith('c9-4-example-4-')) {
      const n = Number(id.split('-').pop());
      const title = ta ? `வடிவியல் படம் 4.${n}` : `Geometry diagram 4.${n}`;
      if (n <= 4) {
        let body = `<polygon points="88,48 296,48 256,156 48,156" fill="${shade}" stroke="${edge}"/>`;
        body += txt(76, 36, 'A') + txt(308, 36, 'B') + txt(266, 170, 'C') + txt(38, 170, 'D');
        if (n === 1) body += line(88, 48, 180, 108, `stroke="${accent}"`) + line(296, 48, 180, 108, `stroke="${accent}"`) + txt(180, 122, 'P (90°)');
        if (n === 2) body += line(192, 48, 152, 156, `stroke="${accent}"`) + line(88, 48, 256, 156) + txt(192, 34, 'P') + txt(152, 170, 'Q');
        if (n === 3) body += line(88, 48, 256, 156, `stroke="${accent}"`) + txt(106, 70, '60°');
        if (n === 4) body += line(88, 48, 256, 156) + line(296, 48, 48, 156) + txt(172, 102, 'O') + txt(110, 130, 'P') + txt(234, 74, 'Q');
        return { html: svgWrap(192, title, body), caption: title };
      }
      if (n >= 5 && n <= 11) {
        let body = circle(180, 104, 68, `stroke="${edge}"`) + circle(180, 104, 2.5, `fill="${ink}"`) + txt(180, 92, 'O');
        if (n === 5) body += line(122, 140, 238, 140, `stroke="${accent}"`) + line(180, 104, 180, 140) + line(180, 104, 122, 140) + txt(112, 146, 'A') + txt(248, 146, 'B') + txt(180, 154, 'C') + txt(140, 114, '12');
        else if (n === 6) body += circle(180, 104, 42, `stroke="${accent}"`) + line(122, 132, 238, 132) + line(180, 104, 180, 132, 'stroke-dasharray="4 3"') + txt(112, 136, 'A') + txt(146, 144, 'C') + txt(180, 144, 'M') + txt(214, 144, 'D') + txt(248, 136, 'B');
        else if (n >= 7 && n <= 9) body += line(180, 104, 124, 142) + line(180, 104, 236, 142) + line(180, 36, 124, 142, `stroke="${accent}"`) + line(180, 36, 236, 142, `stroke="${accent}"`) + txt(180, 24, n === 9 ? 'P' : 'B/Q') + txt(114, 148, n === 9 ? 'Q' : 'A') + txt(246, 148, n === 9 ? 'R' : 'C');
        else body += `<polygon points="124,64 236,64 244,138 118,144" fill="${shade}" stroke="${accent}"/>` + txt(114, 54, 'P') + txt(246, 54, 'Q') + txt(254, 144, 'R') + txt(108, 148, 'S');
        return { html: svgWrap(200, title, body), caption: title };
      }
      // Constructions 4.12–4.15
      let body = `<polygon points="72,162 288,162 196,42" fill="${shade}" stroke="${edge}"/>`;
      const labels = n <= 13 ? ['P', 'Q', 'R'] : ['A', 'B', 'C'];
      body += txt(58, 168, labels[0]) + txt(302, 168, labels[1]) + txt(196, 28, labels[2]);
      if (n === 12) body += line(72, 162, 242, 102, `stroke="${accent}"`) + line(196, 42, 180, 162, `stroke="${accent}"`) + circle(185, 122, 3.5, `fill="${accent}"`) + txt(198, 126, 'G');
      if (n === 13) body += line(196, 42, 196, 162, `stroke="${accent}"`) + line(72, 162, 232, 90, `stroke="${accent}"`) + circle(196, 106, 3.5, `fill="${accent}"`) + txt(210, 106, 'H');
      if (n === 14) body += circle(180, 114, 108, `stroke="${accent}" stroke-dasharray="5 4"`) + circle(180, 114, 3.5, `fill="${accent}"`) + txt(194, 114, 'S');
      if (n === 15) body += circle(186, 124, 38, `stroke="${accent}"`) + circle(186, 124, 3.5, `fill="${accent}"`) + txt(198, 122, 'I');
      return { html: svgWrap(210, title, body), caption: title };
    }

    // Chapter 5 geometry diagrams (5.13, 5.14, 5.20)
    if (id === 'c9-5-example-5-13') {
      const title = ta ? 'இணைகரம் ABCD மூலைவிட்டங்கள்' : 'Parallelogram ABCD with vertices';
      let body = `<polygon points="96,46 284,46 244,146 56,146" fill="${shade}" stroke="${edge}"/>` +
        line(96, 46, 244, 146, 'stroke-dasharray="4 3"') + line(284, 46, 56, 146, 'stroke-dasharray="4 3"') +
        txt(82, 32, 'A(x, 3)') + txt(298, 32, 'B(6, y)') + txt(258, 162, 'C(8, 2)') + txt(44, 162, 'D(9, 4)');
      return { html: svgWrap(184, title, body), caption: title };
    }
    if (id === 'c9-5-example-5-14') {
      const title = ta ? 'AB-ஐ நான்கு சமபாகங்களாகப் பிரிக்கும் புள்ளிகள்' : 'Four equal parts of segment AB';
      let body = line(40, 82, 320, 82, `stroke="${edge}"`);
      [['A(−11,4)', 40], ['P(−6,5)', 110], ['Q(−1,6)', 180], ['R(4,7)', 250], ['B(9,8)', 320]].forEach(([lbl, x], i) => {
        body += circle(x, 82, 3.5, `fill="${i === 0 || i === 4 ? edge : accent}"`) + txt(x, i % 2 ? 58 : 106, lbl);
      });
      return { html: svgWrap(140, title, body), caption: title };
    }
    if (id === 'c9-5-example-5-20') {
      const title = ta ? 'முக்கோணம் ABC-இன் நடுக்கோட்டு மையம் G(8, −1)' : 'Centroid G(8, −1) of triangle ABC';
      let body = `<polygon points="78,150 282,150 196,42" fill="${shade}" stroke="${edge}"/>` +
        circle(185, 114, 3.5, `fill="${accent}"`) + txt(198, 114, 'G(8, −1)') +
        txt(62, 164, 'A(6, −1)') + txt(296, 164, 'B(8, 3)') + txt(196, 26, 'C(10, −5)');
      return { html: svgWrap(184, title, body), caption: title };
    }

    // Chapter 6 Trigonometry triangles
    if (id === 'c9-6-example-6-1') return { html: rightTriangleFig(ta ? 'செங்கோண △PQR' : 'Right triangle PQR', lang, { A: 'Q', B: 'P', C: 'R', adj: '12', opp: '35', hyp: '37', thetaAt: 'A' }), caption: ta ? 'செங்கோண △PQR' : 'Right triangle PQR' };
    if (id === 'c9-6-example-6-2') return { html: rightTriangleFig(ta ? 'செங்கோண △ABC' : 'Right triangle ABC', lang, { A: 'B', B: 'A', C: 'C', adj: '24', opp: '7', hyp: '25', thetaAt: 'A' }), caption: ta ? 'செங்கோண △ABC' : 'Right triangle ABC' };
    if (id === 'c9-6-example-6-3') return { html: rightTriangleFig(ta ? 'tan A = 2/3' : 'Right triangle for tan A = 2/3', lang, { A: 'A', B: 'B', C: 'C', adj: '3', opp: '2', hyp: '√13', thetaAt: 'A', angleLabel: 'A' }), caption: 'tan A = 2/3' };
    if (id === 'c9-6-example-6-4') return { html: rightTriangleFig(ta ? 'sec θ = 13/5' : 'Right triangle for sec θ = 13/5', lang, { A: 'B', B: 'A', C: 'C', adj: '5', opp: '12', hyp: '13', thetaAt: 'A' }), caption: 'sec θ = 13/5' };
    if (id === 'c9-6-example-6-16') return { html: rightTriangleFig(ta ? 'செங்கோண △ABC (48°30′)' : 'Right triangle ABC (48°30′)', lang, { A: 'C', B: 'B', C: 'A', hyp: '5 cm', thetaAt: 'A', angleLabel: '48°30′' }), caption: '48°30′, 5 cm' };

    // Chapter 7 Mensuration
    if (id === 'c9-7-example-7-2') {
      const title = ta ? 'சம சுற்றளவு கொண்ட மூன்று முக்கோண மனைகள்' : 'Three triangular plots of perimeter 120 m';
      const tri = (pts, labels) => `<polygon points="${pts}" fill="${shade}" stroke="${edge}"/>` + labels.map(([x, y, t]) => txt(x, y, t)).join('');
      let body = tri('24,126 104,126 104,46', [[64, 140, '30'], [118, 86, '40'], [54, 78, '50']]) +
        tri('140,126 226,126 176,48', [[183, 140, '35'], [148, 82, '40'], [212, 82, '45']]) +
        tri('254,126 336,126 295,55', [[295, 140, '40'], [264, 86, '40'], [326, 86, '40']]);
      return { html: svgWrap(164, title, body), caption: title };
    }
    if (id === 'c9-7-example-7-3') {
      const title = ta ? 'சாய்சதுர வயல் (பக்கம் 100 மீ, மூலைவிட்டம் 120 மீ)' : 'Rhombus field (side 100 m, diagonal 120 m)';
      let body = `<polygon points="180,32 292,102 180,172 68,102" fill="${shade}" stroke="${edge}"/>` +
        line(68, 102, 292, 102, `stroke="${accent}"`) +
        txt(180, 90, ta ? '120 மீ' : '120 m') + txt(110, 56, ta ? '100 மீ' : '100 m') + txt(250, 56, ta ? '100 மீ' : '100 m');
      return { html: svgWrap(192, title, body), caption: title };
    }
    if (id === 'c9-7-example-7-4' || id === 'c9-7-example-7-6' || id === 'c9-7-example-7-8' || id === 'c9-7-example-7-13') {
      const title = ta ? 'கனசதுரம் / கனசெவ்வகப் படம்' : 'Cuboid / Cube diagram';
      let body = rect(88, 68, 148, 92, `fill="${shade}" stroke="${edge}"`) +
        `<polyline points="88,68 128,36 276,36 276,128 236,160" stroke="${edge}"/>` +
        line(236, 68, 276, 36, `stroke="${edge}"`);
      if (id === 'c9-7-example-7-4') body += txt(162, 174, ta ? '7.5 மீ' : '7.5 m') + txt(268, 152, ta ? '3 மீ' : '3 m') + txt(68, 114, ta ? '5 மீ' : '5 m');
      if (id === 'c9-7-example-7-6') body += txt(162, 174, ta ? '5 செ.மீ' : '5 cm') + txt(68, 114, ta ? '5 செ.மீ' : '5 cm');
      if (id === 'c9-7-example-7-8') body += line(162, 68, 162, 160, 'stroke-dasharray="4 3"') + txt(125, 174, '7') + txt(199, 174, '7') + txt(68, 114, '7');
      if (id === 'c9-7-example-7-13') body += txt(162, 174, ta ? '10 செ.மீ' : '10 cm') + txt(64, 114, ta ? '10 செ.மீ' : '10 cm');
      return { html: svgWrap(194, title, body), caption: title };
    }

    const plot = window.TriggleG9WorkedExamplePlots?.get(item?.id);
    if (plot) {
      const desc = plot.description?.[lang] || plot.description?.en || '';
      return { html: '', caption: desc };
    }

    return null;
  }

  window.TriggleG9WorkedExampleFigures = {
    supports: (item) => !!render({ item, lang: 'en' }),
    render
  };
})();
