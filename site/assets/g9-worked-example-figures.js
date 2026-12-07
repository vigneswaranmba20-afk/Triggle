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
