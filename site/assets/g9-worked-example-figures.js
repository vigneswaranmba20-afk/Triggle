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

  const svgWrap = (height, title, body, viewBox = `0 0 360 ${height}`) =>
    `<div class="diagram-wrap"><svg class="g10-worked-example-figure" viewBox="${viewBox}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">` +
    `<title>${esc(title)}</title><g fill="none" stroke="${edge}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</g>` +
    `<style>.g10-worked-example-figure text{fill:${ink};stroke:#fff;stroke-width:3.5;paint-order:stroke;font:600 14px system-ui,sans-serif;text-anchor:middle;dominant-baseline:central}</style></svg></div>`;

  const txt = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${esc(s)}</text>`;
  const line = (x1, y1, x2, y2, attrs = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attrs}/>`;
  const circle = (cx, cy, r, attrs = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" ${attrs}/>`;
  const rect = (x, y, w, h, attrs = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${attrs}/>`;

  /* SOCRATES Junior palette (aligned with Grade 12 SOCRATES ink/jade/wine/gold) */
  const SOC = {
    paper: '#FBFAF6',
    frame: '#8C918E',
    divider: '#DDD7CB',
    ink: '#3D4546',
    muted: '#5F6667',
    jade: '#166353',
    jadeFill: '#CFE5DC',
    wine: '#792D40',
    wineFill: '#EED8DD',
    gold: '#936324',
    goldFill: '#EFE3CA'
  };

  let s9Seq = 0;
  const nextUid = (tag) => `s9v-${tag}-${++s9Seq}`;

  const socratesWrap = (viewBox, title, desc, body) => {
    const uid = nextUid('fig');
    return `<div class="diagram-wrap"><svg class="g10-worked-example-figure socrates-g9-venn" viewBox="${viewBox}" role="img" aria-labelledby="${uid}-t ${uid}-d" xmlns="http://www.w3.org/2000/svg">` +
      `<title id="${uid}-t">${esc(title)}</title><desc id="${uid}-d">${esc(desc || title)}</desc>` +
      `<style>.socrates-g9-venn text{fill:${SOC.ink};stroke:${SOC.paper};stroke-width:3.6;paint-order:stroke;stroke-linejoin:round;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-weight:650;font-size:14px;text-anchor:middle;dominant-baseline:central}.socrates-g9-venn .venn-label{font-weight:750;font-size:15px}.socrates-g9-venn .venn-u{fill:${SOC.muted};font-weight:750;font-size:14px}.socrates-g9-venn .venn-sub{fill:${SOC.ink};font-weight:700;font-size:13.5px}.socrates-g9-venn .venn-foot{fill:${SOC.muted};font-weight:600;font-size:12.5px;stroke:none}.socrates-g9-venn .venn-sm{font-size:12.5px;font-weight:650}</style>` +
      `${body}</svg></div>`;
  };

  const sText = (x, y, s, cls = '', fill = '') =>
    `<text x="${x}" y="${y}"${cls ? ` class="${cls}"` : ''}${fill ? ` fill="${fill}"` : ''}>${esc(s)}</text>`;

  const sLines = (x, y, lines, dy = 18, cls = '', fill = '') => {
    const arr = Array.isArray(lines) ? lines : (lines ? [lines] : []);
    if (!arr.length) return '';
    const start = y - ((arr.length - 1) * dy) / 2;
    return arr.map((item, idx) => sText(x, +(start + idx * dy).toFixed(1), item, cls, fill)).join('');
  };

  /* Boolean-exact uniform shading mask for a 2-circle Venn inside a frame */
  function twoSetMask(id, fx, fy, fw, fh, cxA, cxB, cy, r, mode) {
    const cA = (f) => `<circle cx="${cxA}" cy="${cy}" r="${r}" fill="${f}"/>`;
    const cB = (f) => `<circle cx="${cxB}" cy="${cy}" r="${r}" fill="${f}"/>`;
    const bg = (f) => `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="${f}"/>`;
    if (mode === 'union') return `<mask id="${id}">${bg('#000')}${cA('#fff')}${cB('#fff')}</mask>`;
    if (mode === 'inter') return `<clipPath id="${id}-ca"><circle cx="${cxA}" cy="${cy}" r="${r}"/></clipPath><mask id="${id}">${bg('#000')}<circle cx="${cxB}" cy="${cy}" r="${r}" fill="#fff" clip-path="url(#${id}-ca)"/></mask>`;
    if (mode === 'onlyA') return `<mask id="${id}">${bg('#000')}${cA('#fff')}${cB('#000')}</mask>`;
    if (mode === 'onlyB') return `<mask id="${id}">${bg('#000')}${cB('#fff')}${cA('#000')}</mask>`;
    if (mode === 'symdiff') return `<clipPath id="${id}-ca"><circle cx="${cxA}" cy="${cy}" r="${r}"/></clipPath><mask id="${id}">${bg('#000')}${cA('#fff')}${cB('#fff')}<circle cx="${cxB}" cy="${cy}" r="${r}" fill="#000" clip-path="url(#${id}-ca)"/></mask>`;
    if (mode === 'setA') return `<mask id="${id}">${bg('#000')}${cA('#fff')}</mask>`;
    if (mode === 'compA') return `<mask id="${id}">${bg('#fff')}${cA('#000')}</mask>`;
    if (mode === 'compB') return `<mask id="${id}">${bg('#fff')}${cB('#000')}</mask>`;
    if (mode === 'compAminusB') return `<mask id="${id}">${bg('#fff')}${cA('#000')}${cB('#fff')}</mask>`;
    if (mode === 'compUnion') return `<mask id="${id}">${bg('#fff')}${cA('#000')}${cB('#000')}</mask>`;
    return '';
  }

  /* Boolean-exact uniform shading mask for a 3-circle Venn (A top-left, B top-right, C bottom) */
  function threeSetMask(id, fx, fy, fw, fh, c1, c2, c3, r, mode) {
    const bg = (f) => `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="${f}"/>`;
    const circ = (c, f, extra = '') => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${f}"${extra}/>`;
    const clipA = `<clipPath id="${id}-ca"><circle cx="${c1[0]}" cy="${c1[1]}" r="${r}"/></clipPath>`;
    if (mode === 'BuC') return `<mask id="${id}">${bg('#000')}${circ(c2, '#fff')}${circ(c3, '#fff')}</mask>`;
    if (mode === 'AcapB') return `${clipA}<mask id="${id}">${bg('#000')}${circ(c2, '#fff', ` clip-path="url(#${id}-ca)"`)}</mask>`;
    if (mode === 'AcapC') return `${clipA}<mask id="${id}">${bg('#000')}${circ(c3, '#fff', ` clip-path="url(#${id}-ca)"`)}</mask>`;
    if (mode === 'AcapBuC') return `${clipA}<mask id="${id}">${bg('#000')}${circ(c2, '#fff', ` clip-path="url(#${id}-ca)"`)}${circ(c3, '#fff', ` clip-path="url(#${id}-ca)"`)}</mask>`;
    if (mode === 'AminusB') return `<mask id="${id}">${bg('#000')}${circ(c1, '#fff')}${circ(c2, '#000')}</mask>`;
    if (mode === 'AminusC') return `<mask id="${id}">${bg('#000')}${circ(c1, '#fff')}${circ(c3, '#000')}</mask>`;
    if (mode === 'AminusBuC') return `<mask id="${id}">${bg('#000')}${circ(c1, '#fff')}${circ(c2, '#000')}${circ(c3, '#000')}</mask>`;
    if (mode === 'triple') return `${clipA}<clipPath id="${id}-cb"><circle cx="${c2[0]}" cy="${c2[1]}" r="${r}"/></clipPath><mask id="${id}">${bg('#000')}<g clip-path="url(#${id}-ca)">${circ(c3, '#fff', ` clip-path="url(#${id}-cb)"`)}</g></mask>`;
    return '';
  }

  /* Single-circle complement Venn (Example 1.10) */
  function socratesOneSetVenn(title, desc, { uLabel = 'U', setLabel = 'A', inLines = [], outTL = [], outBR = [], shadeOutside = true, footer = '' }) {
    const uid = nextUid('one');
    const h = footer ? 240 : 220;
    const fx = 16, fy = 14, fw = 348, fh = 192;
    const cx = 190, cy = 110, r = 62;
    let body = `<rect width="380" height="${h}" rx="12" fill="${SOC.paper}"/>`;
    body += `<defs><mask id="${uid}-m"><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#000"/></mask></defs>`;
    body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="${SOC.paper}" stroke="${SOC.frame}" stroke-width="1.6"/>`;
    if (shadeOutside) {
      body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="${SOC.jadeFill}" mask="url(#${uid}-m)"/>`;
      body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="none" stroke="${SOC.frame}" stroke-width="1.6"/>`;
    }
    body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SOC.paper}" stroke="${SOC.jade}" stroke-width="2.4"/>`;
    body += sText(346, 30, uLabel, 'venn-u');
    body += sText(132, 48, setLabel, 'venn-label', SOC.jade);
    body += sText(62, 42, "A′", 'venn-label', SOC.wine);
    body += sLines(cx, cy, inLines, 20);
    body += sLines(68, 114, outTL, 22);
    body += sLines(312, 114, outBR, 22);
    if (footer) body += sText(190, 224, footer, 'venn-foot');
    return socratesWrap(`0 0 380 ${h}`, title, desc, body);
  }

  /* Single 2-set Venn diagram (overlapping or disjoint) */
  function socratesTwoSetVenn(title, desc, {
    uLabel = 'U', showU = true, leftLabel = 'A', rightLabel = 'B',
    leftLines = [], midLines = [], rightLines = [], outBL = [], outBR = [],
    disjoint = false, disjointNote = '', shadeMode = 'none', shadeFill = SOC.jadeFill, footer = ''
  }) {
    const uid = nextUid('two');
    const h = footer ? 242 : 220;
    const fx = 16, fy = 14, fw = 348, fh = 192;
    const cy = 112;
    let body = `<rect width="380" height="${h}" rx="12" fill="${SOC.paper}"/>`;
    if (disjoint) {
      const cxA = 108, cxB = 272, r = 56;
      body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="${SOC.paper}" stroke="${SOC.frame}" stroke-width="1.6"/>`;
      if (showU) body += sText(348, 30, uLabel, 'venn-u');
      body += `<circle cx="${cxA}" cy="${cy}" r="${r}" fill="${SOC.jadeFill}" fill-opacity="0.35" stroke="${SOC.jade}" stroke-width="2.4"/>`;
      body += `<circle cx="${cxB}" cy="${cy}" r="${r}" fill="${SOC.wineFill}" fill-opacity="0.35" stroke="${SOC.wine}" stroke-width="2.4"/>`;
      body += sText(cxA, 42, leftLabel, 'venn-label', SOC.jade);
      body += sText(cxB, 42, rightLabel, 'venn-label', SOC.wine);
      body += sLines(cxA, cy, leftLines, 20);
      body += sLines(cxB, cy, rightLines, 20);
      if (disjointNote) body += sText(190, 184, disjointNote, 'venn-sm', SOC.gold);
    } else {
      const cxA = 148, cxB = 232, r = 64;
      const defs = shadeMode !== 'none' ? `<defs>${twoSetMask(uid, fx, fy, fw, fh, cxA, cxB, cy, r, shadeMode)}</defs>` : '';
      body += defs;
      body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="${SOC.paper}" stroke="${SOC.frame}" stroke-width="1.6"/>`;
      if (shadeMode !== 'none') {
        body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="${shadeFill}" mask="url(#${uid})"/>`;
        body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="none" stroke="${SOC.frame}" stroke-width="1.6"/>`;
      }
      body += `<circle cx="${cxA}" cy="${cy}" r="${r}" fill="none" stroke="${SOC.jade}" stroke-width="2.4"/>`;
      body += `<circle cx="${cxB}" cy="${cy}" r="${r}" fill="none" stroke="${SOC.wine}" stroke-width="2.4"/>`;
      if (showU) body += uLabel === 'U'
        ? sText(348, 30, uLabel, 'venn-u')
        : sText(330, 186, uLabel, 'venn-u');
      body += sText(82, 42, leftLabel, 'venn-label', SOC.jade);
      body += sText(298, 42, rightLabel, 'venn-label', SOC.wine);
      body += sLines(120, cy, leftLines, 20);
      body += sLines(190, cy, midLines, 20);
      body += sLines(260, cy, rightLines, 20);
      if (outBL.length) body += sLines(44, 186, outBL, 18);
      if (outBR.length) body += sLines(336, 186, outBR, 18);
    }
    if (footer) body += sText(190, 224, footer, 'venn-foot');
    return socratesWrap(`0 0 380 ${h}`, title, desc, body);
  }

  /* Single 3-set Venn diagram (2-top A, B and 1-bottom C, matching TN 2025 Figs. 1.37-1.39) */
  function socratesThreeSetVenn(title, desc, {
    uLabel = '', labels = ['A', 'B', 'C'], vals = {}, shadeMode = 'none', shadeFill = SOC.goldFill, footer = ''
  }) {
    const uid = nextUid('three');
    const h = footer ? 286 : 264;
    const fx = 14, fy = 12, fw = 352, fh = 240;
    const c1 = [150, 102], c2 = [230, 102], c3 = [190, 170], r = 64;
    let body = `<rect width="380" height="${h}" rx="12" fill="${SOC.paper}"/>`;
    if (shadeMode !== 'none') {
      body += `<defs>${threeSetMask(uid, fx, fy, fw, fh, c1, c2, c3, r, shadeMode)}</defs>`;
    }
    body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="${SOC.paper}" stroke="${SOC.frame}" stroke-width="1.6"/>`;
    if (shadeMode !== 'none') {
      body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="${shadeFill}" mask="url(#${uid})"/>`;
      body += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10" fill="none" stroke="${SOC.frame}" stroke-width="1.6"/>`;
    }
    body += `<circle cx="${c1[0]}" cy="${c1[1]}" r="${r}" fill="none" stroke="${SOC.jade}" stroke-width="2.3"/>`;
    body += `<circle cx="${c2[0]}" cy="${c2[1]}" r="${r}" fill="none" stroke="${SOC.wine}" stroke-width="2.3"/>`;
    body += `<circle cx="${c3[0]}" cy="${c3[1]}" r="${r}" fill="none" stroke="${SOC.gold}" stroke-width="2.3"/>`;
    if (uLabel) body += sText(324, 28, uLabel, 'venn-u');
    body += sText(64, 38, labels[0], 'venn-label', SOC.jade);
    body += sText(316, uLabel ? 50 : 38, labels[1], 'venn-label', SOC.wine);
    body += sText(286, 232, labels[2], 'venn-label', SOC.gold);
    if (vals.a !== undefined) body += sLines(122, 86, vals.a, 16);
    if (vals.b !== undefined) body += sLines(258, 86, vals.b, 16);
    if (vals.c !== undefined) body += sLines(190, 204, vals.c, 16);
    if (vals.ab !== undefined) body += sLines(190, 84, vals.ab, 15);
    if (vals.ac !== undefined) body += sLines(154, 146, vals.ac, 15);
    if (vals.bc !== undefined) body += sLines(226, 146, vals.bc, 15);
    if (vals.abc !== undefined) body += sLines(190, 125, vals.abc, 15, '', SOC.wine);
    if (vals.out !== undefined) body += sLines(58, 230, vals.out, 16, 'venn-sm', SOC.muted);
    if (footer) body += sText(190, 270, footer, 'venn-foot');
    return socratesWrap(`0 0 380 ${h}`, title, desc, body);
  }

  /* Compact mini-panel helper for multi-stage Venn proofs (2-set and 3-set) */
  function miniTwoPanel(x, y, w, h, { shadeMode, fill = SOC.jadeFill, caption, tag = '', leftLines = [], midLines = [], rightLines = [] }) {
    const uid = nextUid('m2');
    const r = Math.min(w * 0.235, h * 0.36);
    const cy = y + h * 0.52;
    const cxA = x + w * 0.37, cxB = x + w * 0.63;
    let out = shadeMode && shadeMode !== 'none'
      ? `<defs>${twoSetMask(uid, x, y, w, h, cxA, cxB, cy, r, shadeMode)}</defs>`
      : '';
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${SOC.paper}" stroke="${SOC.frame}" stroke-width="1.3"/>`;
    if (shadeMode && shadeMode !== 'none') {
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" mask="url(#${uid})"/>`;
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="${SOC.frame}" stroke-width="1.3"/>`;
    }
    out += `<circle cx="${cxA}" cy="${cy}" r="${r}" fill="none" stroke="${SOC.jade}" stroke-width="2"/>`;
    out += `<circle cx="${cxB}" cy="${cy}" r="${r}" fill="none" stroke="${SOC.wine}" stroke-width="2"/>`;
    out += sText(x + w - 12, y + 13, 'U', 'venn-sm', SOC.muted);
    out += sText(cxA - r * 0.85, cy - r * 0.82, 'A', 'venn-sm', SOC.jade);
    out += sText(cxB + r * 0.85, cy - r * 0.82, 'B', 'venn-sm', SOC.wine);
    if (leftLines.length) out += sLines(cxA - r * 0.42, cy, leftLines, 15, 'venn-sm');
    if (midLines.length) out += sLines((cxA + cxB) / 2, cy, midLines, 15, 'venn-sm');
    if (rightLines.length) out += sLines(cxB + r * 0.42, cy, rightLines, 15, 'venn-sm');
    if (caption) out += sText(x + w / 2, y + h + 15, caption, 'venn-sub');
    if (tag) out += sText(x + w + 18, cy, tag, 'venn-sub', SOC.wine);
    return out;
  }

  function miniThreePanel(x, y, w, h, { shadeMode, fill = SOC.jadeFill, caption, tag = '' }) {
    const uid = nextUid('m3');
    const r = Math.min(w * 0.24, h * 0.285);
    const cx = x + w / 2;
    const c1 = [cx - r * 0.62, y + h * 0.39];
    const c2 = [cx + r * 0.62, y + h * 0.39];
    const c3 = [cx, y + h * 0.39 + r * 1.07];
    let out = `<defs>${threeSetMask(uid, x, y, w, h, c1, c2, c3, r, shadeMode)}</defs>`;
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${SOC.paper}" stroke="${SOC.frame}" stroke-width="1.2"/>`;
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" mask="url(#${uid})"/>`;
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="${SOC.frame}" stroke-width="1.2"/>`;
    out += `<circle cx="${c1[0]}" cy="${c1[1]}" r="${r}" fill="none" stroke="${SOC.jade}" stroke-width="1.8"/>`;
    out += `<circle cx="${c2[0]}" cy="${c2[1]}" r="${r}" fill="none" stroke="${SOC.wine}" stroke-width="1.8"/>`;
    out += `<circle cx="${c3[0]}" cy="${c3[1]}" r="${r}" fill="none" stroke="${SOC.gold}" stroke-width="1.8"/>`;
    out += sText(c1[0] - r * 0.85, c1[1] - r * 0.72, 'A', 'venn-sm', SOC.jade);
    out += sText(c2[0] + r * 0.85, c2[1] - r * 0.72, 'B', 'venn-sm', SOC.wine);
    out += sText(c3[0] + r * 0.92, c3[1] + r * 0.72, 'C', 'venn-sm', SOC.gold);
    if (caption) out += sText(x + w / 2, y + h + 15, caption, 'venn-sub');
    if (tag) out += sText(x + w + 16, y + h / 2, tag, 'venn-sub', SOC.wine);
    return out;
  }

  /* 5-panel visual proof layout (2 top panels for LHS (1), 3 bottom panels for RHS (2)) */
  function socratesFivePanelProof(title, desc, { threeSet = false, lhs, rhs, lhsLabel, rhsLabel }) {
    const W = 468, H = threeSet ? 382 : 350;
    const topH = threeSet ? 132 : 116;
    const botH = threeSet ? 132 : 116;
    const draw = threeSet ? miniThreePanel : miniTwoPanel;
    let body = `<rect width="${W}" height="${H}" rx="12" fill="${SOC.paper}"/>`;
    body += sText(56, 16, lhsLabel, 'venn-sm', SOC.jade);
    body += draw(42, 26, 168, topH, lhs[0]);
    body += sText(226, 26 + topH / 2, '→', 'venn-label', SOC.muted);
    body += draw(242, 26, 168, topH, { ...lhs[1], tag: '(1)' });
    const divY = 26 + topH + 34;
    body += `<line x1="18" y1="${divY}" x2="${W - 18}" y2="${divY}" stroke="${SOC.divider}" stroke-width="1.3"/>`;
    body += sText(56, divY + 14, rhsLabel, 'venn-sm', SOC.wine);
    const botY = divY + 24;
    body += draw(14, botY, 132, botH, rhs[0]);
    body += draw(156, botY, 132, botH, rhs[1]);
    body += draw(298, botY, 132, botH, { ...rhs[2], tag: '(2)' });
    return socratesWrap(`0 0 ${W} ${H}`, title, desc, body);
  }


  function rightTriangleFig(title, lang, { A, B, C, hyp, opp, adj, thetaAt, angleLabel = 'θ' }) {
    const u = (s) => lang === 'ta' ? s.replace('cm', 'செ.மீ') : s;
    const adjacent = parseFloat(adj) || (angleLabel === '48°30′' ? 5 * Math.cos(degrees(48.5)) : 1);
    const opposite = parseFloat(opp) || (angleLabel === '48°30′' ? 5 * Math.sin(degrees(48.5)) : 1);
    const scale = Math.min(195 / adjacent, 119 / opposite);
    const a = [72, 160], b = [a[0] + adjacent * scale, a[1]], c = [b[0], b[1] - opposite * scale];
    let body = polygon([a,b,c]) + `<path d="M${b[0]-12},160v-12h12" stroke="${ink}"/>`;
    body += at(a,-12,10,A) + at(b,12,10,B) + at(c,8,-11,C);
    if (thetaAt === 'A') {
      const angle = Math.atan2(opposite, adjacent) * 180 / Math.PI;
      const end = offset(a,26,angle);
      body += `<path d="M98,160 A26,26 0 0,0 ${end.join(',')}" stroke="${accent}"/>`;
      body += txt(...offset(a,angleLabel.length > 2 ? 61 : 42,angle/2),angleLabel);
    }
    if (adj) body += at(midpoint(a,b),0,20,u(adj));
    if (opp) body += at(midpoint(b,c),28,0,u(opp));
    if (hyp) body += at(midpoint(a,c),-18,-12,u(hyp));
    return svgWrap(204, title, body);
  }

  const polygon = (points, fill = shade) => `<polygon points="${points.join(' ')}" fill="${fill}"/>`;
  const segment = (a, b, attrs) => line(...a, ...b, attrs);
  const midpoint = (a, b) => a.map((x, i) => (x + b[i]) / 2);
  const degrees = n => n * Math.PI / 180;
  const offset = ([x, y], r, angle) => [x + r * Math.cos(degrees(angle)), y - r * Math.sin(degrees(angle))];
  const at = (point, dx, dy, label) => txt(point[0] + dx, point[1] + dy, label);
  const construction = `stroke="${accent}" stroke-dasharray="5 4"`;

  function angleCircle(pointsByAngle, edges, annotations) {
    const origin = [180, 106];
    const points = { O: origin };
    let body = circle(...origin, 73);
    for (const [label, angle] of Object.entries(pointsByAngle)) {
      points[label] = offset(origin, 73, angle);
      if (!label.startsWith('_')) body += txt(...offset(origin, 87, angle), label);
    }
    for (const [from, to] of edges) body += segment(points[from], points[to]);
    for (const [x, y, label] of annotations) body += txt(x, y, label);
    return body;
  }

  function geometryFigure(n, ta) {
    const title = ta ? `வடிவியல் படம் 4.${n}` : `Geometry diagram 4.${n}`;
    const unit = value => value + (ta ? ' செ.மீ' : ' cm');
    let body;
    if (n <= 4) {
      const a = [70, 154], b = [252, 154], d = [130, 154 - 60 * Math.sqrt(3)], c = [312, d[1]];
      const vertices = n === 4 ? [d,c,b,a] : [a,b,c,d];
      const [A,B,C,D] = vertices;
      body = polygon(vertices, 'none');
      body += at(A,-12,12,'A') + at(B,12,12,'B') + at(C,12,-12,'C') + at(D,-12,-12,'D');
      if (n === 1) {
        const p = offset(a, (b[0]-a[0]) * Math.cos(degrees(30)), 30);
        body += segment(a,p) + segment(b,p) + at(p,0,-15,'P');
      }
      if (n === 2) {
        const p = midpoint(a,b), q = midpoint(d,c);
        body += polygon([a,p,c,q]) + at(p,0,13,'P') + at(q,0,-13,'Q');
      }
      if (n === 3) {
        // The horizontal base and the 60° ray from A meet at C.
        const A = [124,154], B = [244,154], C = [184,154-60*Math.sqrt(3)], D = [64,C[1]];
        body = polygon([A,B,C,D]) + segment(A,C);
        body += at(A,-12,13,'A')+at(B,12,13,'B')+at(C,12,-12,'C')+at(D,-12,-12,'D');
        body += at(A,-23,-38,'60°')+at(A,35,-11,'60°');
      }
      if (n === 4) {
        const p = D.map((x,i)=>x+(x-B[i])*.15);
        const q = B.map((x,i)=>x+(x-D[i])*.15);
        const o = midpoint(A,C);
        body += polygon([A,p,C,q], 'none') + segment(p,q) + segment(A,C,construction);
        body += at(p,-5,12,'P') + at(q,5,-12,'Q') + at(o,0,-14,'O');
      }
      return svgWrap(196,title,body);
    }
    if (n === 5 || n === 6) {
      const o=[180,99], radius=72, distance=n===5 ? 12*Math.sqrt(11) : 29;
      const y=o[1]+distance, half=Math.sqrt(radius**2-distance**2);
      const a=[o[0]-half,y], b=[o[0]+half,y];
      body=circle(...o,radius)+segment(a,b)+line(o[0],o[1],o[0],y,construction);
      body+=at(o,0,-12,'O')+at(a,-11,12,'A')+at(b,11,12,'B');
      body+=`<path d="M180,${y-9}h-9v9"/>`;
      if(n===5){
        body+=segment(o,a)+txt(180,y+14,'C')+txt(141,106,unit('12'))+txt(230,119,unit('2√11'));
      }else{
        const inner=49, inside=Math.sqrt(inner**2-distance**2);
        body+=circle(...o,inner)+txt(180-inside,y+14,'C')+txt(180+inside,y+14,'D')+txt(180,y+14,'M');
      }
      return svgWrap(194,title,body);
    }
    if (n === 7) {
      return [
        [{P:195,Q:66,R:295},[['P','Q'],['Q','R'],['P','O'],['R','O']],[[176,94,'O'],[201,64,'50°'],[182,134,'x°']]],
        [{M:220,N:270,L:320},[['M','N'],['N','L'],['M','O'],['L','O']],[[180,92,'O'],[180,66,'260°'],[180,148,'x°']]],
        [{X:143,Y:323,Z:89},[['X','Y'],['Y','Z'],['Z','X']],[[178,119,'O'],[142,76,'63°'],[218,132,'x°']]],
        [{A:140,B:250,C:0},[['A','C'],['B','C'],['A','O'],['B','O'],['C','O']],[[169,99,'O'],[144,71,'20°'],[167,146,'35°'],[230,94,'x°']]]
      ].map(([points,edges,labels], i)=> svgWrap(205,`${title} (${i+1})`,
        txt(94,26,`(${i+1})`)+angleCircle(points,edges,labels),'82 4 196 204')).join('');
    }
    if (n === 8) body=angleCircle({A:180,B:352,C:240},
      [['A','B'],['C','B'],['A','O'],['C','O']],[[188,94,'O'],[230,118,'30°']]);
    if (n === 9) body=angleCircle({P:90,Q:228,R:312},
      [['P','Q'],['P','R'],['Q','R'],['Q','O'],['R','O']],[[180,94,'O'],[150,151,'48°']]);
    if (n === 10) body=angleCircle({P:250,Q:310,R:30,S:150},
      [['P','Q'],['Q','R'],['R','S'],['S','P'],['P','R']],[[140,93,'70°'],[170,153,'40°']]);
    if (n === 11) {
      // Rotate the source's label-free exterior-angle quadrilateral to keep both
      // side extensions entirely within the figure.
      const origin=[180,106], a=offset(origin,73,160), b=offset(origin,73,20);
      const c=offset(origin,73,-40), d=offset(origin,73,-100);
      const extend=(p,q)=>p.map((x,i)=>x+.25*(x-q[i]));
      body=circle(...origin,73)+polygon([a,b,c,d],'none')+segment(a,c)+
        segment(b,extend(b,a))+segment(c,extend(c,b))+
        txt(276,62,'100°')+txt(254,172,'60°')+txt(121,91,'x°')+txt(137,111,'30°')+txt(177,155,'y°');
    }
    if (n <= 11) return svgWrap(205,title,body);

    const size = n===12 ? 8 : n===14 ? 5 : 6;
    const scale = n===14 ? 19 : 24;
    const A=[180-size*scale/2,n===14 ? 173 : 184], B=[A[0]+size*scale,A[1]];
    let C, center;
    if(n===12){
      const x=(7**2+8**2-6**2)/16;
      C=[A[0]+scale*x,A[1]-scale*Math.sqrt(7**2-x**2)];
      const m=midpoint(A,B), t=midpoint(B,C);
      center=A.map((x,i)=>(x+B[i]+C[i])/3);
      body=segment(C,m,construction)+segment(A,t,construction)+at(m,0,13,'M')+at(t,12,0,'N');
      body+=at(A,0,14,'P')+at(B,0,14,'Q')+at(C,0,-12,'R')+at(center,12,0,'G');
      body+=at(midpoint(A,B),0,32,unit('8'))+at(midpoint(B,C),37,-13,unit('6'))+at(midpoint(A,C),-28,-6,unit('7'));
    }else if(n===13){
      C=offset(B,7*scale,120);
      const foot=[C[0],A[1]];
      const point=offset(B,size*scale/2,120);
      center=[C[0],A[1]-(C[0]-A[0])/Math.sqrt(3)];
      body=segment(C,foot,construction)+segment(A,point,construction);
      body+=at(A,0,14,'P')+at(B,0,14,'Q')+at(C,0,-12,'R')+at(center,12,0,'H');
      body+=at(midpoint(A,B),0,17,unit('6'))+at(midpoint(B,C),28,0,unit('7'))+at(B,-22,-12,'60°');
    }else if(n===14){
      const radius=size*scale/(2*Math.sin(degrees(40)));
      center=[180,A[1]-Math.sqrt(radius**2-(size*scale/2)**2)];
      C=offset(A,size*scale*Math.sin(degrees(80))/Math.sin(degrees(40)),60);
      body=circle(...center,radius)+segment(center,midpoint(A,C),construction)+segment(center,midpoint(B,C),construction);
      body+=at(center,10,0,'S')+at(A,-11,13,'A')+at(B,11,13,'B')+at(C,8,-11,'C');
      body+=at(midpoint(A,B),0,18,unit('5'))+at(A,16,-9,'60°')+at(B,-15,-13,'80°');
    }else{
      const length=size*Math.cos(degrees(65))+Math.sqrt(7**2-(size*Math.sin(degrees(65)))**2);
      C=offset(B,length*scale,115);
      const perimeter=length+7+size;
      center=A.map((x,i)=>(length*x+7*B[i]+size*C[i])/perimeter);
      body=circle(...center,A[1]-center[1])+segment(A,center,construction)+segment(B,center,construction);
      body+=at(center,11,-10,'I')+at(A,-9,13,'A')+at(B,9,13,'B')+at(C,0,-13,'C');
      body+=at(midpoint(A,B),0,17,unit('6'))+at(midpoint(A,C),-30,-6,unit('7'))+at(B,-20,-12,'65°');
    }
    body=polygon([A,B,C],'none')+body+circle(...center,2.5,`fill="${accent}"`);
    return svgWrap(229,title,body);
  }

  function render({ item, lang }) {
    const id = item?.id;
    const ta = lang === 'ta';
    if (!id || !id.startsWith('c9-')) return null;

    // Chapter 1 Venn diagrams — SOCRATES Junior Edition V1.0 (22 source-aligned diagrams)
    if (id === 'c9-1-example-1-6') {
      const title = ta ? 'உட்கணம் ⊆ மற்றும் உட்கணமல்ல ⊈ ஒப்பீடு' : 'Subset (⊆) versus not a subset (⊈)';
      const desc = ta
        ? '(i) {10, 20, 30} முழுவதும் {10, 20, 30, 40}-க்குள் அடங்கும்; (ii) {p, q, r} மற்றும் {w, x, y, z} தனித்தனியானவை.'
        : '(i) {10, 20, 30} lies entirely inside {10, 20, 30, 40}; (ii) {p, q, r} shares no elements with {w, x, y, z}.';
      let body = `<rect width="480" height="230" rx="12" fill="${SOC.paper}"/>`;
      // Panel (i): nested circles
      body += `<rect x="14" y="14" width="220" height="178" rx="10" fill="${SOC.paper}" stroke="${SOC.frame}" stroke-width="1.4"/>`;
      body += `<circle cx="124" cy="106" r="68" fill="${SOC.wineFill}" fill-opacity="0.45" stroke="${SOC.wine}" stroke-width="2.2"/>`;
      body += `<circle cx="112" cy="112" r="42" fill="${SOC.jadeFill}" stroke="${SOC.jade}" stroke-width="2.2"/>`;
      body += sLines(112, 112, ['10, 20', '30'], 18, 'venn-sm');
      body += sText(169, 86, '40', 'venn-sm', SOC.wine);
      body += sText(124, 210, '(i) {10,20,30} ⊆ {10,20,30,40}', 'venn-sm', SOC.jade);
      // Panel (ii): disjoint circles
      body += `<rect x="246" y="14" width="220" height="178" rx="10" fill="${SOC.paper}" stroke="${SOC.frame}" stroke-width="1.4"/>`;
      body += `<circle cx="308" cy="106" r="44" fill="${SOC.jadeFill}" fill-opacity="0.55" stroke="${SOC.jade}" stroke-width="2.2"/>`;
      body += `<circle cx="404" cy="106" r="44" fill="${SOC.wineFill}" fill-opacity="0.45" stroke="${SOC.wine}" stroke-width="2.2"/>`;
      body += sLines(308, 106, ['p, q', 'r'], 18, 'venn-sm');
      body += sLines(404, 106, ['w, x', 'y, z'], 18, 'venn-sm');
      body += sText(356, 210, '(ii) {p, q, r} ⊈ {w, x, y, z}', 'venn-sm', SOC.wine);
      return { html: socratesWrap('0 0 480 230', title, desc, body), caption: title };
    }
    if (id === 'c9-1-example-1-8') {
      const title = ta ? 'வெட்டாக் கணங்கள் A மற்றும் B (A ∩ B = ∅)' : 'Disjoint sets A and B (A ∩ B = ∅)';
      const desc = ta
        ? 'கணம் A = {20, 22, 23, 24} மற்றும் கணம் B = {25, 30, 40, 45} ஆகியவை பொது உறுப்புகள் இல்லாமல் தனித்தனி வட்டங்களாக உள்ளன.'
        : 'Set A = {20, 22, 23, 24} and set B = {25, 30, 40, 45} are separate non-overlapping circles inside U.';
      return {
        html: socratesTwoSetVenn(title, desc, {
          leftLabel: 'A', rightLabel: 'B',
          leftLines: ['20, 22', '23, 24'], rightLines: ['25, 30', '40, 45'],
          disjoint: true, disjointNote: 'A ∩ B = ∅',
          footer: ta ? 'பொது உறுப்புகள் இல்லை ⇒ வெட்டாக் கணங்கள்' : 'No common elements ⇒ disjoint sets'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-10') {
      const title = ta ? 'நிரப்பிக் கணம் A′ = U − A வென்படம்' : 'Complement A′ = U − A Venn diagram';
      const desc = ta
        ? 'அனைத்துக் கணம் U-இல் A = {c, d, g, j} தவிர வெளியில் உள்ள நிழலிட்ட பகுதி A′ = {e, f, h, i}.'
        : 'Inside universal set U, circle A holds {c, d, g, j} and the shaded exterior holds A′ = {e, f, h, i}.';
      return {
        html: socratesOneSetVenn(title, desc, {
          inLines: ['c, d', 'g, j'], outTL: ['e', 'f'], outBR: ['h', 'i'],
          footer: 'A′ = U − A = {e, f, h, i}'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-11') {
      const title = ta ? 'P ∪ Q = {m, n, i, j} வென்படம்' : 'Venn diagram for P ∪ Q = {m, n, i, j}';
      const desc = ta
        ? 'P-இல் மட்டும் n, பொதுப் பகுதி P ∩ Q-இல் m, Q-இல் மட்டும் i, j; இரு வட்டங்களும் நிழலிடப்பட்டு P ∪ Q குறிக்கப்படுகிறது.'
        : 'Shaded union P ∪ Q: n in P only, shared element m in P ∩ Q, and i, j in Q only.';
      return {
        html: socratesTwoSetVenn(title, desc, {
          leftLabel: 'P', rightLabel: 'Q',
          leftLines: ['n'], midLines: ['m'], rightLines: ['i', 'j'],
          shadeMode: 'union', shadeFill: SOC.jadeFill,
          footer: 'P ∪ Q = {n, m, i, j}'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-12') {
      const title = ta ? 'A ∩ B = {6, 12} வென்படம்' : 'Venn diagram for A ∩ B = {6, 12}';
      const desc = ta
        ? 'A − B-இல் 2, 4, 8, 10; நிழலிட்ட வெட்டுப் பகுதி A ∩ B-இல் 6, 12; B − A-இல் 3, 9.'
        : 'A only has 2, 4, 8, 10; shaded intersection A ∩ B has 6, 12; B only has 3, 9.';
      return {
        html: socratesTwoSetVenn(title, desc, {
          leftLines: ['2, 4', '8, 10'], midLines: ['6', '12'], rightLines: ['3', '9'],
          shadeMode: 'inter', shadeFill: SOC.goldFill,
          footer: 'A ∩ B = {6, 12}'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-14') {
      const title = ta ? 'கண வித்தியாசங்கள் A − B மற்றும் B − A ஒப்பீடு' : 'Comparing set differences A − B and B − A';
      const desc = ta
        ? 'இடது படத்தில் A − B = {−3, −2} நிழலிடப்பட்டுள்ளது; வலது படத்தில் B − A = {0, 2} நிழலிடப்பட்டுள்ளது; பொது உறுப்புகள் 1, 4.'
        : 'Left panel shades A − B = {−3, −2}; right panel shades B − A = {0, 2}; shared elements 1, 4 sit in the overlap.';
      let body = `<rect width="440" height="206" rx="12" fill="${SOC.paper}"/>`;
      body += miniTwoPanel(12, 14, 200, 154, {
        shadeMode: 'onlyA', fill: SOC.jadeFill,
        leftLines: ['−3', '−2'], midLines: ['1', '4'], rightLines: ['0', '2'],
        caption: '(i) A − B = {−3, −2}'
      });
      body += miniTwoPanel(228, 14, 200, 154, {
        shadeMode: 'onlyB', fill: SOC.wineFill,
        leftLines: ['−3', '−2'], midLines: ['1', '4'], rightLines: ['0', '2'],
        caption: '(ii) B − A = {0, 2}'
      });
      return { html: socratesWrap('0 0 440 206', title, desc, body), caption: title };
    }
    if (id === 'c9-1-example-1-15') {
      const title = ta ? 'சமச்சீர் வித்தியாசம் A Δ B = {6, 7, 9, 10, 12}' : 'Symmetric difference A Δ B = {6, 7, 9, 10, 12}';
      const desc = ta
        ? 'நிழலிட்ட இரு பிறைப் பகுதிகளில் A − B = {6, 7, 9} மற்றும் B − A = {10, 12}; நிழலிடப்படாத நடுப்பகுதியில் பொது உறுப்பு 8.'
        : 'Both crescents are shaded: A − B = {6, 7, 9} and B − A = {10, 12}; common element 8 stays unshaded in the overlap.';
      return {
        html: socratesTwoSetVenn(title, desc, {
          leftLines: ['6, 7', '9'], midLines: ['8'], rightLines: ['10', '12'],
          shadeMode: 'symdiff', shadeFill: SOC.jadeFill,
          footer: 'A Δ B = (A − B) ∪ (B − A) = {6, 7, 9, 10, 12}'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-16') {
      const title = ta ? 'A Δ B = (A − B) ∪ (B − A) படிப்படியான வென்படங்கள்' : 'Step-by-step Venn diagrams for A Δ B = (A − B) ∪ (B − A)';
      const desc = ta
        ? 'மேல் இடது: A − B; மேல் வலது: B − A; கீழ் நடு: இரண்டையும் சேர்த்த சமச்சீர் வித்தியாசம் A Δ B = (A − B) ∪ (B − A).'
        : 'Top-left shades A − B; top-right shades B − A; bottom combines both crescents into A Δ B = (A − B) ∪ (B − A).';
      let body = `<rect width="430" height="316" rx="12" fill="${SOC.paper}"/>`;
      body += miniTwoPanel(14, 14, 188, 122, { shadeMode: 'onlyA', fill: SOC.jadeFill, caption: 'A − B' });
      body += sText(215, 75, '∪', 'venn-label', SOC.gold);
      body += miniTwoPanel(228, 14, 188, 122, { shadeMode: 'onlyB', fill: SOC.wineFill, caption: 'B − A' });
      body += `<line x1="20" y1="162" x2="410" y2="162" stroke="${SOC.divider}" stroke-width="1.3"/>`;
      body += miniTwoPanel(106, 174, 218, 114, { shadeMode: 'symdiff', fill: SOC.goldFill, caption: 'A Δ B = (A − B) ∪ (B − A)' });
      return { html: socratesWrap('0 0 430 316', title, desc, body), caption: title };
    }
    if (id === 'c9-1-example-1-17') {
      const title = ta ? 'கொடுக்கப்பட்ட வென்படம் (U, A, B)' : 'Given Venn diagram (U, A, B)';
      const desc = ta
        ? 'A-இல் மட்டும் a, i, u; பொதுப் பகுதி A ∩ B-இல் e, o; B-இல் மட்டும் b, c; இரு வட்டங்களுக்கும் வெளியே U-இல் d, g.'
        : 'Inside U: A only has a, i, u; overlap A ∩ B has e, o; B only has b, c; outside both circles lie d and g.';
      return {
        html: socratesTwoSetVenn(title, desc, {
          leftLines: ['a', 'i', 'u'], midLines: ['e', 'o'], rightLines: ['b', 'c'],
          outBL: ['d'], outBR: ['g']
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-18') {
      const title = ta ? 'நிரப்பிக் கணங்கள்: (i) A′, (ii) (A − B)′, (iii) (A ∪ B)′' : 'Complement regions: (i) A′, (ii) (A − B)′, (iii) (A ∪ B)′';
      const desc = ta
        ? 'ஒவ்வொரு வரிசையும் மூலக் கணத்தை இடதுபுறமும் அதன் நிரப்பியை வலதுபுறமும் சீரான நிழலுடன் காட்டுகிறது: (i) A → A′, (ii) A − B → (A − B)′, (iii) A ∪ B → (A ∪ B)′.'
        : 'Each row contrasts a base set on the left with its uniformly shaded complement on the right: (i) A → A′, (ii) A − B → (A − B)′, (iii) A ∪ B → (A ∪ B)′.';
      let body = `<rect width="430" height="378" rx="12" fill="${SOC.paper}"/>`;
      const rows = [
        ['(i)', 'setA', 'A', 'compA', 'A′', SOC.jadeFill],
        ['(ii)', 'onlyA', 'A − B', 'compAminusB', '(A − B)′', SOC.wineFill],
        ['(iii)', 'union', 'A ∪ B', 'compUnion', '(A ∪ B)′', SOC.goldFill]
      ];
      rows.forEach(([num, baseMode, baseCap, compMode, compCap, fill], idx) => {
        const y = 12 + idx * 124;
        if (idx > 0) body += `<line x1="16" y1="${y - 6}" x2="414" y2="${y - 6}" stroke="${SOC.divider}" stroke-width="1.2"/>`;
        body += sText(22, y + 48, num, 'venn-label', SOC.ink);
        body += miniTwoPanel(42, y, 162, 92, { shadeMode: baseMode, fill: SOC.divider, caption: baseCap });
        body += sText(224, y + 46, '→', 'venn-label', SOC.muted);
        body += miniTwoPanel(244, y, 168, 92, { shadeMode: compMode, fill, caption: compCap });
      });
      return { html: socratesWrap('0 0 430 378', title, desc, body), caption: title };
    }
    if (id === 'c9-1-example-1-22') {
      const title = ta ? 'A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) — ஐந்து-பட வென்படச் சரிபார்ப்பு' : 'Five-panel Venn proof: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)';
      const desc = ta
        ? 'மேல் வரிசை (1): B ∪ C பின்னர் A ∩ (B ∪ C). கீழ் வரிசை (2): A ∩ B, A ∩ C பின்னர் (A ∩ B) ∪ (A ∩ C). இறுதி நிழலிட்ட பகுதிகள் (1) மற்றும் (2) முற்றிலும் சமம்.'
        : 'Top row (1): B ∪ C then A ∩ (B ∪ C). Bottom row (2): A ∩ B, A ∩ C then (A ∩ B) ∪ (A ∩ C). Final shaded regions (1) and (2) match identically.';
      return {
        html: socratesFivePanelProof(title, desc, {
          threeSet: true,
          lhsLabel: ta ? 'இடப்பக்கம் (1)' : 'LHS (1)',
          rhsLabel: ta ? 'வலப்பக்கம் (2)' : 'RHS (2)',
          lhs: [
            { shadeMode: 'BuC', fill: SOC.goldFill, caption: 'B ∪ C' },
            { shadeMode: 'AcapBuC', fill: SOC.jadeFill, caption: 'A ∩ (B ∪ C)' }
          ],
          rhs: [
            { shadeMode: 'AcapB', fill: SOC.goldFill, caption: 'A ∩ B' },
            { shadeMode: 'AcapC', fill: SOC.wineFill, caption: 'A ∩ C' },
            { shadeMode: 'AcapBuC', fill: SOC.jadeFill, caption: '(A ∩ B) ∪ (A ∩ C)' }
          ]
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-23') {
      const title = ta ? 'A − (B ∪ C) = (A − B) ∩ (A − C) — ஐந்து-பட வென்படச் சரிபார்ப்பு' : 'Five-panel Venn proof: A − (B ∪ C) = (A − B) ∩ (A − C)';
      const desc = ta
        ? 'மேல் வரிசை (1): B ∪ C பின்னர் A − (B ∪ C). கீழ் வரிசை (2): A − B, A − C பின்னர் (A − B) ∩ (A − C). இறுதி நிழலிட்ட பகுதிகள் (1) மற்றும் (2) முற்றிலும் சமம்.'
        : 'Top row (1): B ∪ C then A − (B ∪ C). Bottom row (2): A − B, A − C then (A − B) ∩ (A − C). Final shaded regions (1) and (2) match identically.';
      return {
        html: socratesFivePanelProof(title, desc, {
          threeSet: true,
          lhsLabel: ta ? 'இடப்பக்கம் (1)' : 'LHS (1)',
          rhsLabel: ta ? 'வலப்பக்கம் (2)' : 'RHS (2)',
          lhs: [
            { shadeMode: 'BuC', fill: SOC.goldFill, caption: 'B ∪ C' },
            { shadeMode: 'AminusBuC', fill: SOC.jadeFill, caption: 'A − (B ∪ C)' }
          ],
          rhs: [
            { shadeMode: 'AminusB', fill: SOC.goldFill, caption: 'A − B' },
            { shadeMode: 'AminusC', fill: SOC.wineFill, caption: 'A − C' },
            { shadeMode: 'AminusBuC', fill: SOC.jadeFill, caption: '(A − B) ∩ (A − C)' }
          ]
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-25') {
      const title = ta ? '(A ∪ B)′ = A′ ∩ B′ — ஐந்து-பட வென்படச் சரிபார்ப்பு' : 'Five-panel Venn proof: (A ∪ B)′ = A′ ∩ B′';
      const desc = ta
        ? 'மேல் வரிசை (1): A ∪ B பின்னர் (A ∪ B)′. கீழ் வரிசை (2): A′, B′ பின்னர் A′ ∩ B′. இறுதி நிழலிட்ட வெளிப்பகுதிகள் (1) மற்றும் (2) முற்றிலும் சமம்.'
        : 'Top row (1): A ∪ B then (A ∪ B)′. Bottom row (2): A′, B′ then A′ ∩ B′. Final shaded exterior regions (1) and (2) match identically.';
      return {
        html: socratesFivePanelProof(title, desc, {
          threeSet: false,
          lhsLabel: ta ? 'இடப்பக்கம் (1)' : 'LHS (1)',
          rhsLabel: ta ? 'வலப்பக்கம் (2)' : 'RHS (2)',
          lhs: [
            { shadeMode: 'union', fill: SOC.goldFill, caption: 'A ∪ B' },
            { shadeMode: 'compUnion', fill: SOC.jadeFill, caption: '(A ∪ B)′' }
          ],
          rhs: [
            { shadeMode: 'compA', fill: SOC.goldFill, caption: 'A′' },
            { shadeMode: 'compB', fill: SOC.wineFill, caption: 'B′' },
            { shadeMode: 'compUnion', fill: SOC.jadeFill, caption: 'A′ ∩ B′' }
          ]
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-27') {
      const title = ta ? 'வென்படம்: n(A ∪ B) = n(A) + n(B) − n(A ∩ B)' : 'Venn diagram verifying n(A ∪ B) = n(A) + n(B) − n(A ∩ B)';
      const desc = ta
        ? 'A-இல் மட்டும் 5, 15; பொதுப் பகுதி A ∩ B-இல் 10, 20; B-இல் மட்டும் 30, 40, 50. மொத்த உறுப்புகள் 7 = 4 + 5 − 2.'
        : 'A only has 5, 15; highlighted overlap A ∩ B has 10, 20; B only has 30, 40, 50. Total 7 = 4 + 5 − 2.';
      return {
        html: socratesTwoSetVenn(title, desc, {
          leftLines: ['5', '15'], midLines: ['10', '20'], rightLines: ['30', '40', '50'],
          shadeMode: 'inter', shadeFill: SOC.goldFill,
          footer: 'n(A) = 4 · n(B) = 5 · n(A ∩ B) = 2 · n(A ∪ B) = 7'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-28') {
      const title = ta ? 'கணங்களின் ஆதி எண்களைக் காட்டும் வென்படம்: n(U) = 63, n(A ∩ B) = 6' : 'Cardinality Venn diagram: n(U) = 63, n(A ∩ B) = 6';
      const desc = ta
        ? 'U(63)-இல் A மட்டும் 30, A ∩ B = 6, B மட்டும் 4, இரு வட்டங்களுக்கும் வெளியே 23 (மொத்தம் 30 + 6 + 4 + 23 = 63).'
        : 'Inside U(63): A only = 30, highlighted overlap A ∩ B = 6, B only = 4, and outside both = 23 (sum = 63).';
      return {
        html: socratesTwoSetVenn(title, desc, {
          uLabel: 'U (63)', leftLabel: 'A (36)', rightLabel: 'B (10)',
          leftLines: ['30'], midLines: ['6'], rightLines: ['4'], outBL: ['23'],
          shadeMode: 'inter', shadeFill: SOC.goldFill,
          footer: '30 + 6 + 4 + 23 = 63 = n(U)'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-29') {
      const title = ta ? 'வென்படம்: n(A − B) = n(A) − n(A ∩ B)' : 'Venn diagram for n(A − B) = n(A) − n(A ∩ B)';
      const desc = ta
        ? 'நிழலிட்ட A − B-இல் b, d, g (3 உறுப்புகள்); A ∩ B-இல் e, h (2 உறுப்புகள்); B − A-இல் a, c.'
        : 'Shaded A − B contains b, d, g (3 elements); A ∩ B contains e, h (2 elements); B − A contains a, c.';
      return {
        html: socratesTwoSetVenn(title, desc, {
          leftLabel: 'A (5)', rightLabel: 'B (4)',
          leftLines: ['b, d', 'g'], midLines: ['e', 'h'], rightLines: ['a', 'c'],
          shadeMode: 'onlyA', shadeFill: SOC.jadeFill,
          footer: 'n(A − B) = 3 = 5 − 2 = n(A) − n(A ∩ B)'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-30') {
      const title = ta ? 'வளைகோல்பந்தாட்டம் H(300) மற்றும் மட்டைப்பந்து C(250)' : 'Hockey H(300) and Cricket C(250) Venn diagram';
      const desc = ta
        ? 'H மட்டும் 300 − 110 = 190, இரண்டும் 110, C மட்டும் 250 − 110 = 140; மொத்தம் 440 மாணவர்கள்.'
        : 'Only Hockey = 300 − 110 = 190, Both = 110, Only Cricket = 250 − 110 = 140; total = 440 students.';
      return {
        html: socratesTwoSetVenn(title, desc, {
          showU: false, leftLabel: 'H (300)', rightLabel: 'C (250)',
          leftLines: ['190'], midLines: ['110'], rightLines: ['140'],
          shadeMode: 'inter', shadeFill: SOC.goldFill,
          footer: 'n(H ∪ C) = 190 + 110 + 140 = 440'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-31') {
      const title = ta ? 'வெண்ணிலா V(35) மற்றும் சாக்லேட் C(30) வென்படம்' : 'Vanilla V(35) and Chocolate C(30) Venn diagram';
      const desc = ta
        ? 'V மட்டும் 35 − x = 30, இரண்டும் x = 5, C மட்டும் 30 − x = 25; மொத்தம் 60 பேர்.'
        : 'Only Vanilla = 35 − x = 30, Both = x = 5, Only Chocolate = 30 − x = 25; total = 60 people.';
      return {
        html: socratesTwoSetVenn(title, desc, {
          showU: false, leftLabel: 'V (35)', rightLabel: 'C (30)',
          leftLines: ['35 − x', '= 30'], midLines: ['x', '= 5'], rightLines: ['30 − x', '= 25'],
          shadeMode: 'inter', shadeFill: SOC.goldFill,
          footer: '30 + 5 + 25 = 60 = n(V ∪ C)'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-32') {
      const title = ta ? 'கல்லூரி விளையாட்டுகள்: C(240), F(180), H(164)' : 'College sports Venn diagram: C(240), F(180), H(164)';
      const desc = ta
        ? 'C மட்டும் 174, F மட்டும் 116, H மட்டும் 102; இரு விளையாட்டுகள் மட்டும் 26, 24, 22; மூன்றும் 16; மொத்தம் 480.'
        : 'Only C = 174, only F = 116, only H = 102; pairwise only = 26 (C&F), 24 (C&H), 22 (F&H); all three = 16; total = 480.';
      return {
        html: socratesThreeSetVenn(title, desc, {
          labels: ['C (240)', 'F (180)', 'H (164)'],
          vals: { a: '174', b: '116', c: '102', ab: '26', ac: '24', bc: '22', abc: '16' },
          shadeMode: 'triple', shadeFill: SOC.goldFill,
          footer: ta ? 'மொத்தம் = 480 · ஒரு விளையாட்டு மட்டும் = 392' : 'Total = 480 · Only one game = 392'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-33') {
      const title = ta ? 'வாகனங்கள்: S(360), C(200), B(150), U(600)' : 'Vehicles Venn diagram: S(360), C(200), B(150), U(600)';
      const desc = ta
        ? 'U(600)-இல் S மட்டும் 230, C மட்டும் 74, B மட்டும் 54; இரு வாகனங்கள் மட்டும் 40, 10, 6; மூன்றும் 80; வெளியே 106.'
        : 'Inside U(600): only S = 230, only C = 74, only B = 54; pairwise only = 40 (S&C), 10 (S&B), 6 (C&B); all three = 80; none = 106.';
      return {
        html: socratesThreeSetVenn(title, desc, {
          uLabel: 'U (600)',
          labels: ['S (360)', 'C (200)', 'B (150)'],
          vals: { a: '230', b: '74', c: '54', ab: '40', ac: '10', bc: '6', abc: '80', out: '106' },
          shadeMode: 'triple', shadeFill: SOC.goldFill,
          footer: ta ? 'குறைந்தது இரண்டு = 136 · வாகனமில்லை = 106' : 'At least two = 136 · No vehicle = 106'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-34') {
      const title = ta ? 'மொழிகள் வென்படம்: தமிழ் A(85), ஆங்கிலம் B(40), பிரெஞ்சு C(20)' : 'Languages Venn diagram: Tamil A(85), English B(40), French C(20)';
      const desc = ta
        ? 'A மட்டும் 53, B மட்டும் 5, C மட்டும் 7; இரு மொழிகள் மட்டும் 22 (A&B), 0 (A&C), 3 (B&C); மூன்றும் 10; மொத்தம் 100.'
        : 'Only Tamil = 53, only English = 5, only French = 7; pairwise only = 22 (A&B), 0 (A&C), 3 (B&C); all three = 10; total = 100.';
      return {
        html: socratesThreeSetVenn(title, desc, {
          labels: ['A (85)', 'B (40)', 'C (20)'],
          vals: { a: '53', b: '5', c: '7', ab: '22', ac: '0', bc: '3', abc: '10' },
          shadeMode: 'triple', shadeFill: SOC.goldFill,
          footer: ta ? 'n(A ∪ B ∪ C) = 100 · மூன்றும் பேசுபவர்கள் = 10' : 'n(A ∪ B ∪ C) = 100 · All three languages = 10'
        }),
        caption: title
      };
    }
    if (id === 'c9-1-example-1-35') {
      const title = ta ? 'இதழ்கள் வென்படம்: A(125), B(100), C(150), U(200)' : 'Magazines Venn diagram: A(125), B(100), C(150), U(200)';
      const desc = ta
        ? 'ஒன்று மட்டும் a, b, c; சரியாக இரண்டு x, y, z; மூன்றும் r. தீர்வு: r = 50, x + y + z = 75, a + b + c = 75.'
        : 'Only one regions a, b, c; exactly two regions x, y, z; all three region r. Solved values: r = 50, x + y + z = 75, a + b + c = 75.';
      return {
        html: socratesThreeSetVenn(title, desc, {
          uLabel: 'U (200)',
          labels: ['A (125)', 'B (100)', 'C (150)'],
          vals: { a: 'a', b: 'b', c: 'c', ab: 'x', ac: 'z', bc: 'y', abc: 'r' },
          shadeMode: 'triple', shadeFill: SOC.goldFill,
          footer: 'r = 50 · x + y + z = 75 · a + b + c = 75'
        }),
        caption: title
      };
    }

    // Chapter 2 Number lines & √9.3 construction
    if (id === 'c9-2-example-2-13') {
      const title = ta ? 'எண்கோட்டில் √9.3 வரைதல்' : 'Geometric construction of √9.3 on a number line';
      const y = 143, a = 33, scale = 22;
      const b = a + 9.3 * scale, c = b + scale, o = (a + c) / 2;
      const radius = (c - a) / 2, h = Math.sqrt(9.3) * scale, e = b + h;
      const cm = ta ? ' செ.மீ' : ' cm';
      let body = line(19, y, 337, y, `stroke="${ink}"`);
      body += `<path d="M${a},${y} A${radius},${radius} 0 0,1 ${c},${y}"/>`;
      body += line(b, y, b, y-h, `stroke="${accent}"`);
      body += `<path d="M${b},${y-h} A${h},${h} 0 0,1 ${e},${y}" ${construction}/>`;
      body += txt(a, y+15, 'A') + txt(o, y+15, 'O') + txt(b-4, y+15, 'B (0)');
      body += txt(c, y+35, 'C (1)') + txt(e, y+15, 'E (√9.3)') + txt(b, y-h-13, 'D');
      body += txt(o-4, y-15, '9.3'+cm) + txt((b+c)/2+15, y-18, '1'+cm);
      return { html: svgWrap(194, title, body), caption: title };
    }
    if (id === 'c9-2-example-2-14' || id === 'c9-2-example-2-15') {
      const is14 = id === 'c9-2-example-2-14';
      const title = ta ? 'தொடர் உருப்பெருக்க எண்கோடு' : 'Successive magnification number line';
      // Each row divides its interval into ten equal parts. Label only the
      // endpoints and the selected subinterval so the labels fit on phones.
      const stages = is14
        ? [[4,0,8,9], [4.8,1,6,7], [4.86,2,3]]
        : [[3,0,4,5], [3.4,1,5,6], [3.45,2,4,5], [3.454,3,5]];
      let body = '';
      stages.forEach(([start, decimals, ...selection], idx) => {
        const y = 33 + idx * 62;
        const x = tick => 36 + 28.8 * tick;
        body += line(x(0), y, x(10), y);
        if (selection.length === 2) body += line(x(selection[0]),y,x(selection[1]),y,`stroke="${accent}" stroke-width="4"`);
        for (let tick = 0; tick <= 10; tick++) {
          const selected = selection.includes(tick);
          body += line(x(tick), y-5, x(tick), y+5, `stroke="${selected ? accent : ink}"`);
          if (tick === 0 || tick === 10 || selected) {
            const value = (start + tick * 10 ** (-decimals-1)).toFixed(decimals+1);
            const labelY = selected && (tick === selection[1] || tick >= 8) ? y-17 : y+19;
            body += txt(x(tick),labelY,value);
          }
        }
      });
      return { html: svgWrap(stages.length * 62, title, body), caption: title };
    }

    const geometryExample = /^c9-4-example-4-([1-9]|1[0-5])$/.exec(id);
    if (geometryExample) {
      const n = Number(geometryExample[1]);
      const caption = ta ? `வடிவியல் படம் 4.${n}` : `Geometry diagram 4.${n}`;
      return { html: geometryFigure(n, ta), caption };
    }

    // Chapter 6 Trigonometry triangles
    if (id === 'c9-6-example-6-1') return { html: rightTriangleFig(ta ? 'செங்கோண △PQR' : 'Right triangle PQR', lang, { A: 'Q', B: 'P', C: 'R', adj: '12', opp: '35', hyp: '37', thetaAt: 'A' }), caption: ta ? 'செங்கோண △PQR' : 'Right triangle PQR' };
    if (id === 'c9-6-example-6-2') return { html: rightTriangleFig(ta ? 'செங்கோண △ABC' : 'Right triangle ABC', lang, { A: 'B', B: 'A', C: 'C', adj: '24', opp: '7', hyp: '25', thetaAt: 'A' }), caption: ta ? 'செங்கோண △ABC' : 'Right triangle ABC' };
    if (id === 'c9-6-example-6-3') return { html: rightTriangleFig(ta ? 'tan A = 2/3' : 'Right triangle for tan A = 2/3', lang, { A: 'A', B: 'B', C: 'C', adj: '3', opp: '2', hyp: '√13', thetaAt: 'A', angleLabel: 'A' }), caption: 'tan A = 2/3' };
    if (id === 'c9-6-example-6-4') return { html: rightTriangleFig(ta ? 'sec θ = 13/5' : 'Right triangle for sec θ = 13/5', lang, { A: 'B', B: 'A', C: 'C', adj: '5', opp: '12', hyp: '13', thetaAt: 'A' }), caption: 'sec θ = 13/5' };
    if (id === 'c9-6-example-6-16') return { html: rightTriangleFig(ta ? 'செங்கோண △ABC (48°30′)' : 'Right triangle ABC (48°30′)', lang, { A: 'C', B: 'B', C: 'A', hyp: '5 cm', thetaAt: 'A', angleLabel: '48°30′' }), caption: '48°30′, 5 cm' };

    // Chapter 7 Mensuration
    if (id === 'c9-7-example-7-2') {
      const title = ta ? '120 மீ சுற்றளவு கொண்ட மூன்று முக்கோண மனைகள். பக்கங்களின் நீளம் மீட்டரில்.'
        : 'Three triangular plots of perimeter 120 m. Side lengths in metres.';
      const scale = 2;
      const baseY = 116;
      const plot = (center, base, left, right) => {
        // Recover the apex by intersecting circles of radii left and right.
        const run = (base ** 2 + left ** 2 - right ** 2) / (2 * base);
        const height = Math.sqrt(left ** 2 - run ** 2);
        const a = [center - scale * base / 2, baseY];
        const b = [center + scale * base / 2, baseY];
        const c = [a[0] + scale * run, baseY - scale * height];
        return polygon([a, b, c]) + at(midpoint(a, b), 0, 17, base)
          + at(midpoint(a, c), -12, 1, left) + at(midpoint(b, c), 12, -5, right);
      };
      const body = plot(62, 40, 30, 50) + plot(180, 40, 35, 45) + plot(298, 40, 40, 40);
      return { html: svgWrap(152, title, body), caption: title };
    }
    if (id === 'c9-7-example-7-3') {
      const title = ta ? 'சாய்சதுர வயல் ABCD' : 'Rhombus field ABCD';
      const unit = ta ? ' மீ' : ' m';
      // The bisected diagonals make a 60–80–100 right triangle at each corner.
      const a = [114, 109], b = [180, 197], c = [246, 109], d = [180, 21];
      const body = polygon([a, b, c, d]) + segment(a, c, `stroke="${accent}"`)
        + at(a, -15, 0, 'A') + at(b, 0, 14, 'B') + at(c, 15, 0, 'C') + at(d, 0, -13, 'D')
        + at(midpoint(a, c), 0, -13, '120' + unit) + at(midpoint(a, b), -26, 5, '100' + unit);
      return { html: svgWrap(239, title, body, '0 -12 360 239'), caption: title };
    }
    if (/^c9-7-example-7-(?:4|6|8|12|13)$/.test(id)) {
      const carton = id === 'c9-7-example-7-12';
      const title = carton
        ? (ta ? 'அட்டைப்பெட்டியின் அளவுகள்' : 'Dimensions of the carton')
        : (ta ? 'கனசதுரம் / கனசெவ்வகப் படம்' : 'Cuboid / Cube diagram');
      let body = rect(88, 68, 148, 92, `fill="${shade}" stroke="${edge}"`) +
        `<polyline points="88,68 128,36 276,36 276,128 236,160" stroke="${edge}"/>` +
        line(236, 68, 276, 36, `stroke="${edge}"`);
      if (id === 'c9-7-example-7-4') body += txt(162, 174, ta ? '7.5 மீ' : '7.5 m') + txt(268, 152, ta ? '3 மீ' : '3 m') + txt(68, 114, ta ? '5 மீ' : '5 m');
      if (id === 'c9-7-example-7-6') body += txt(162, 174, ta ? '5 செ.மீ' : '5 cm') + txt(68, 114, ta ? '5 செ.மீ' : '5 cm');
      if (id === 'c9-7-example-7-8') body += line(162, 68, 162, 160, 'stroke-dasharray="4 3"') + txt(125, 174, '7') + txt(199, 174, '7') + txt(68, 114, '7');
      if (carton) body += txt(162, 174, ta ? '1 மீ' : '1 m') +
        txt(280, 153, ta ? '88 செ.மீ' : '88 cm') + txt(49, 114, ta ? '63 செ.மீ' : '63 cm');
      if (id === 'c9-7-example-7-13') body += txt(162, 174, ta ? '10 செ.மீ' : '10 cm') + txt(64, 114, ta ? '10 செ.மீ' : '10 cm');
      const scaleNote = ta ? 'அளவுப்படி வரையப்படவில்லை.' : 'Diagram not drawn to scale.';
      return { html: svgWrap(194, title, body), caption: title + ' · ' + scaleNote };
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
