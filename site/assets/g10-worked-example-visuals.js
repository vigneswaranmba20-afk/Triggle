/* Responsive textbook schematics for Grade 10 worked examples. */
(() => {
  'use strict';
  const lineColor = '#354e94';
  const accent = '#925025';
  const fill = '#e9effc';
  const ink = '#252744';
  const text = (x,y,value) => `<text x="${x}" y="${y}">${value}</text>`;
  const path = (d,attrs='') => `<path d="${d}" ${attrs}/>`;
  const ellipse = (x,y,rx,ry,attrs='') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${attrs}/>`;
  const at = (x,y) => `${Math.round(x*100)/100} ${Math.round(y*100)/100}`;
  const segment = (x1,y1,x2,y2,attrs) => path(`M${at(x1,y1)} L${at(x2,y2)}`,attrs);
  const node = (x,y) => `<circle cx="${x}" cy="${y}" r="2.7" fill="${ink}" stroke="none"/>`;
  const dashed = 'stroke-dasharray="5 5"';
  function panel(height,title,body) {
    return `<div class="diagram-wrap"><svg class="g10-worked-example-visual" viewBox="0 0 360 ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
      <title>${title}</title><g fill="none" stroke="${lineColor}" stroke-width="2" stroke-linejoin="round">${body}</g>
      <style>.g10-worked-example-visual text{font:600 16px system-ui,sans-serif;fill:${ink};stroke:#fff;stroke-width:3;paint-order:stroke;text-anchor:middle;dominant-baseline:central}</style></svg></div>`;
  }
  function arrow(x1,y1,x2,y2) {
    const length = Math.hypot(x2-x1,y2-y1);
    const dx = (x2-x1)/length, dy = (y2-y1)/length;
    const left = at(x2-8*dx+4*dy,y2-8*dy-4*dx), right = at(x2-8*dx-4*dy,y2-8*dy+4*dx);
    return path(`M${at(x1,y1)} L${at(x2,y2)} M${left} L${at(x2,y2)} ${right}`);
  }
  function relation(names,left,right,matches,title) {
    const rows = Math.max(left.length,right.length);
    const height = 55+31*rows;
    const base = height/2+12;
    const position = (items,index) => base+(index-(items.length-1)/2)*31;
    let body = '';
    for (const [col,items] of [left,right].entries()) {
      const x = col ? 255 : 105;
      body += text(x,20,names[col])+ellipse(x,base,34,items.length*15.5+7,`fill="${fill}"`);
      body += items.map((value,index)=>text(x,position(items,index),value)).join('');
    }
    for (const [start,end] of matches) {
      body += arrow(123,position(left,start),237,position(right,end));
    }
    return panel(height,title,body);
  }
  function functionTests(schematics,horizontal,title,lang) {
    const panelLabels = lang==='ta' ? ['(i)','(ii)','(iii)','(iv)'] : ['(a)','(b)','(c)','(d)'];
    return schematics.map(([curve,position,points],index)=>{
      const test = horizontal ? segment(58,position,302,position,dashed) : segment(position,32,position,181,dashed);
      const origin = horizontal && index===1 ? [194,95] : [167,123];
      const panelLabel = panelLabels[index];
      const hits = points.length===1 ? 'P' : lang==='ta' ? 'P, Q' : 'P and Q';
      const description = lang==='ta' ? `${panelLabel} ${hits} வெட்டுப்புள்ளிகள்.` : `${panelLabel} intersects at ${hits}.`;
      return panel(201,`${title} ${description}`,
        text(35,20,panelLabel)+arrow(48,111,312,111)+arrow(180,188,180,24)+
        text(322,111,'x')+text(181,13,'y')+text(...origin,'O')+test+path(curve,`stroke="${accent}"`)+
        points.map(([x,y,dx,dy],i)=>node(x,y)+text(x+dx,y+dy,'PQ'[i])).join(''));
    }).join('');
  }
  function factorTree(title) {
    const levels = [[115,32,'m'],[148,80,''],[181,128,'n'],[214,176,''],[247,224,'2']];
    let body = '';
    for (const [[x,y],[nextX,nextY],leaf] of levels.slice(0,-1).map((point,index)=>[point,levels[index+1],[2,3,5,5][index]])) {
      body += segment(x,y,x-40,nextY)+segment(x,y,nextX,nextY)+ellipse(x-40,nextY,13,13,'fill="white"')+
        text(x-40,nextY,leaf);
    }
    for (const [x,y,label] of levels) {
      body += `<rect x="${x-17}" y="${y-14}" width="34" height="28" rx="3" fill="${fill}"/>`+text(x,y,label);
    }
    return panel(248,title,body);
  }
  function mosaic(lang,title) {
    const side = 21, rise = side*Math.sqrt(3)/2;
    let body = '';
    for (let row=0; row<12; row++) {
      const y = 16+row*rise;
      for (let i=0; i<=2*row; i++) {
        const x = 180+(i-row)*side/2;
        const down = i%2;
        const top = y+(down?rise:0), base = y+(down?0:rise);
        body += `<polygon points="${at(x,top)} ${at(x-side/2,base)} ${at(x+side/2,base)}" fill="${down?'#315990':'white'}" stroke-width=".85"/>`;
      }
    }
    body += text(180,251,lang==='ta'?'12 அடி':'12 ft');
    return panel(269,title,body);
  }
  function dice(title) {
    // Lay each first-roll branch out separately so all 36 leaves stay legible.
    return Array.from({length:6},(_,i)=>{
      const first = i+1;
      const leaves = Array.from({length:6},(_,j)=>{
        const y = 23+25*j;
        return segment(116,86,245,y)+node(245,y)+text(279,y,`(${first}, ${j+1})`);
      }).join('');
      return panel(175,`${title} (${first})`,segment(51,86,116,86)+leaves+node(51,86)+node(116,86)+text(116,68,first));
    }).join('');
  }
  function dieAndCoin(lang,title) {
    const columns = lang==='ta'?['பகடை','நாணயம்']:['Die','Coin'];
    let body = text(142,21,columns[0])+text(264,21,columns[1])+node(38,155);
    for (let face=1;face<=6;face++) {
      const y = 54+40*(face-1);
      body += segment(38,155,122,y)+text(142,y,face)+
        segment(159,y,240,y-10)+segment(159,y,240,y+10)+
        text(264,y-10,'H')+text(264,y+10,'T');
    }
    return panel(284,title,body);
  }
  function spinner(title) {
    const center = [180,113], radius=91;
    const pos = (degrees,r) => [center[0]+r*Math.sin(degrees*Math.PI/180),center[1]-r*Math.cos(degrees*Math.PI/180)];
    let body = '';
    for (let i=0;i<12;i++) {
      const [x,y]=pos(i*30-15,radius), [u,v]=pos(i*30+15,radius);
      body += path(`M${at(...center)} L${at(x,y)} A${radius} ${radius} 0 0 1 ${at(u,v)} Z`,
        `fill="${i%2?fill:'white'}" stroke-width="1"`)+text(...pos(i*30,73),i||12);
    }
    body += arrow(...center,...pos(71,53))+node(...center);
    return panel(224,title,body);
  }
  function cylinder(cx,top,diameter,height) {
    const rx=diameter/2, ry=Math.min(15,rx*.19), bottom=top+height;
    return path(`M${cx-rx} ${top} V${bottom} A${rx} ${ry} 0 0 0 ${cx+rx} ${bottom} V${top}`,`fill="${fill}"`)+
      ellipse(cx,top,rx,ry,`fill="white"`)+path(`M${cx-rx} ${bottom} A${rx} ${ry} 0 0 1 ${cx+rx} ${bottom}`,dashed);
  }
  function dimension(x1,y1,x2,y2,dx,dy,label) {
    const horizontal = y1===y2;
    const [u,v] = horizontal ? [0,4] : [4,0];
    const thin = 'stroke-width="1.15"';
    return segment(x1,y1,x2,y2,thin)+segment(x1-u,y1-v,x1+u,y1+v,thin)+segment(x2-u,y2-v,x2+u,y2+v,thin)+
      text((x1+x2)/2+dx,(y1+y2)/2+dy,label);
  }
  function cylinderPair(lang,title) {
    const cm = lang==='ta'?' செ.மீ':' cm';
    return panel(230,title,cylinder(72,61,42,126)+cylinder(238,145,126,42)+
      dimension(51,46,93,46,0,-11,'7'+cm)+dimension(105,61,105,187,31,0,'21'+cm)+
      dimension(175,119,301,119,0,-11,'21'+cm)+dimension(310,145,310,187,13,0,'7'+cm)+
      text(72,211,'A')+text(238,211,'B'));
  }
  function sharedRadius(title) {
    const r=34, bottom=107;
    const cone = path('M286 73 L252 107 A34 8 0 0 0 320 107 Z',`fill="${fill}"`)+
      ellipse(286,bottom,r,8,dashed)+segment(286,73,286,bottom,dashed)+segment(286,bottom,320,bottom);
    return panel(140,title,ellipse(75,73,r,r,`fill="${fill}"`)+cylinder(180,73,2*r,r)+cone+
      [75,180,286].map((x,index)=>{
        const y = index===2 ? bottom : 73;
        return node(x,y)+segment(x,y,x+r,y)+text(x+16,y-11,'r');
      }).join('')+text(180,96,'h = r')+text(278,96,'h = r'));
  }
  function frustum(x,y,topRadius,bottomRadius,height) {
    const topDepth = Math.max(4,topRadius*.17), bottomDepth = Math.max(5,bottomRadius*.17);
    return path(`M${x-topRadius} ${y} L${x-bottomRadius} ${y+height} A${bottomRadius} ${bottomDepth} 0 0 0 ${x+bottomRadius} ${y+height} L${x+topRadius} ${y} Z`,
      `fill="${fill}"`)+ellipse(x,y,topRadius,topDepth,'fill="white"')+
      path(`M${x-bottomRadius} ${y+height} A${bottomRadius} ${bottomDepth} 0 0 1 ${x+bottomRadius} ${y+height}`,dashed);
  }
  const unit = (lang,name) => lang==='ta' ? ({cm:' செ.மீ',m:' மீ'})[name] : ' '+name;
  function roller(lang,title) {
    const m=unit(lang,'m');
    return panel(225,title,cylinder(160,66,112,120)+path('M104 126 L54 99 L54 50 L70 50',`stroke="${accent}"`)+
      dimension(104,40,216,40,0,-12,'2.8'+m)+dimension(229,66,229,186,30,0,'3'+m));
  }
  function tunnel(lang,title) {
    const m=unit(lang,'m');
    return panel(232,title,cylinder(151,47,112,175)+ellipse(151,47,42,8,`fill="${fill}"`)+
      segment(109,47,109,222,dashed)+segment(193,47,193,222,dashed)+
      dimension(151,47,193,47,0,-22,'6'+m)+dimension(193,47,207,47,22,-22,'2'+m)+
      dimension(221,47,221,222,30,0,'25'+m));
  }
  function coneCavity(lang,title) {
    const cm=unit(lang,'cm');
    return panel(233,title,cylinder(152,56,84,144)+
      path('M110 56 L152 200 L194 56',`stroke="${accent}" ${dashed}`)+
      ellipse(152,56,42,8)+dimension(110,34,194,34,0,-12,'1.4'+cm)+dimension(208,56,208,200,40,0,'2.4'+cm));
  }
  function shell(lang,title) {
    const m=unit(lang,'m');
    return panel(157,title,path('M100 56 A70 70 0 0 0 240 56',`fill="${fill}"`)+
      ellipse(170,56,70,16,`fill="${fill}"`)+ellipse(170,56,42,9.6,'fill="white"')+
      path('M128 56 A42 42 0 0 0 212 56',`stroke="${accent}" ${dashed}`)+
      dimension(170,56,240,56,10,-28,'5'+m)+dimension(170,56,128,56,-12,22,'3'+m));
  }
  function jewelBox(lang,title) {
    const cm=unit(lang,'cm');
    const crossSection = x => Array.from({length:49},(_,i)=>{
      const t = i*Math.PI/48;
      return [x-24.5*Math.cos(t),103.5+15.5*Math.cos(t)-30*Math.sin(t)];
    });
    const first = crossSection(80.5), last = crossSection(277.5);
    const ridge = first.reduce((top,point,i)=>point[1]<first[top][1]?i:top,0);
    const coordinates = points => points.map(point=>at(...point)).join(' L');
    const roof = `M${coordinates(first.slice(0,ridge+1))} L${coordinates(last.slice(0,ridge+1).reverse())} Z`;
    return panel(220,title,path('M56 119 L105 88 H302 V150 L253 181 H56 Z',`fill="${fill}"`)+
      path(roof,`fill="${fill}"`)+path(`M${coordinates(last)} Z`,'fill="white"')+
      path('M56 119 H253 L302 88 M253 119 V181')+dimension(56,195,253,195,0,13,'30'+cm)+
      dimension(45,119,45,181,-10,0,'10'+cm)+dimension(253,119,302,88,29,14,'15'+cm));
  }
  function cubeCavity(title) {
    const cube = path('M100 72 L136 43 H260 V167 L224 196 H100 Z',`fill="${fill}"`)+
      path('M100 72 H224 L260 43 M224 72 V196 M100 196 L136 167 H260 M136 43 V167',dashed);
    return panel(235,title,cube+path('M118 57 C118 139 242 139 242 57',`fill="#d6def3" stroke="${accent}"`)+
      ellipse(180,57,62,14,'fill="white"')+dimension(100,207,224,207,0,8,'ℓ'));
  }
  const visuals = {
    'c10-1-example-1-5': ['Relation from P to Q. Arrows join 5 to 3, 6 to 4, and 7 to 5.',
      'P-இலிருந்து Q-க்கு உறவு. அம்புகள் 5-ஐ 3-உடனும், 6-ஐ 4-உடனும், 7-ஐ 5-உடனும் இணைக்கின்றன.',
      (_,title)=>relation(['P','Q'],[5,6,7,8],[3,4,5],[[0,0],[1,1],[2,2]],title)],
    'c10-1-example-1-6': ['Relation R. Each of 1, 2, 3, and 4 has exactly one image. The element 10 has no incoming arrow.',
      'R உறவு. 1, 2, 3, 4 ஆகிய ஒவ்வொன்றுக்கும் ஒரே ஒரு பிம்பம் உள்ளது. 10-க்கு அம்பு வரவில்லை.',
      (_,title)=>relation(['X','Y'],[1,2,3,4],[2,4,6,8,10],[[0,0],[1,1],[2,2],[3,3]],title)],
    'c10-1-example-1-8': ['Schematic arrows for the three relations from X to Y.',
      'X-இலிருந்து Y-க்குக் கொடுக்கப்பட்டுள்ள மூன்று உறவுகளின் அம்புக்குறிப் படங்கள்.',
      (_,title)=>[[[0,0],[1,0],[2,1]],[[0,1],[1,1],[2,0],[3,2]],[[0,0],[1,0],[2,1],[3,2],[1,1]]]
        .map((connections,index)=>relation([`X · R${['₁','₂','₃'][index]}`,'Y'],['−5',1,3,4],['a','b','c'],connections,title)).join('')],
    'c10-1-example-1-10': ['Schematic curves with a vertical test line. P and Q mark intersections.',
      'செங்குத்துச் சோதனைக் கோட்டுடன் கூடிய வரைவரைகள். P, Q வெட்டுப்புள்ளிகளைக் குறிக்கின்றன.',
      (lang,title)=>functionTests([
        ['M111 98 H228 A13 13 0 0 1 228 124 H111 A13 13 0 0 1 111 98 Z',213,[[213,98,9,-12],[213,124,9,12]]],
        ['M112 49 Q180 238 248 49',225,[[225,102.1,10,-10]]],
        ['M72 50 Q288 111 72 172',143,[[143,111-61*Math.sqrt(1-71/108),10,-10],
          [143,111+61*Math.sqrt(1-71/108),10,10]]],
        ['M50 87 L82 133 114 87 146 133 178 87 210 133 242 87 274 133 306 87',232,[[232,101.4,9,-12]]]
      ],false,title,lang)],
    'c10-1-example-1-11': ['Part (i). Each element of A has one arrow. The element 14 in B receives no arrow.',
      'பகுதி (i). A-இன் ஒவ்வோர் உறுப்பிலிருந்தும் ஓர் அம்பு செல்கிறது. B-இல் 14 என்ற உறுப்புக்கு அம்பு வரவில்லை.',
      (_,title)=>relation(['A','B'],[1,2,3,4],[2,5,8,11,14],[[0,0],[1,1],[2,2],[3,3]],title)],
    'c10-1-example-1-12': ['Schematic graphs with a horizontal test line. P and Q mark intersections.',
      'கிடைமட்டச் சோதனைக் கோட்டுடன் கூடிய வரைபடங்கள். P, Q வெட்டுப்புள்ளிகளைக் குறிக்கின்றன.',
      (lang,title)=>functionTests([
        ['M131 44 L246 176',83,[[165,83,-13,-12]]],
        ['M86 120 C108 52 139 58 146 94 C154 111 159 123 167 128 C181 145 212 147 226 128 S255 95 271 79',
          128,[[167,128,-6,13],[226,128,6,13]]],
        ['M119 177 C125 121 153 119 180 106 C197 97 213 96 225 84 S244 67 248 43',84,[[225,84,8,-12]]]
      ],true,title,lang)],
    'c10-1-example-1-13': ['Arrows join 1 to 4, 2 to 5, and 3 to 6. The element 7 has no incoming arrow.',
      'அம்புகள் 1-ஐ 4-உடனும், 2-ஐ 5-உடனும், 3-ஐ 6-உடனும் இணைக்கின்றன. 7-க்கு அம்பு வரவில்லை.',
      (_,title)=>relation(['A','B'],[1,2,3],[4,5,6,7],[[0,0],[1,1],[2,2]],title)],
    'c10-2-example-2-7': ['Factor tree. The branches from m lead to 2 and the upper box. The upper box branches to 3 and n. The branches from n lead to 5 and the lower box. The lower box branches to 5 and 2.',
      'காரணி மரம். m-இலிருந்து 2 மற்றும் மேல் பெட்டிக்குக் கிளைகள் செல்கின்றன. மேல் பெட்டியிலிருந்து 3 மற்றும் n-க்குக் கிளைகள் செல்கின்றன. n-இலிருந்து 5 மற்றும் கீழ் பெட்டிக்குக் கிளைகள் செல்கின்றன. கீழ் பெட்டியிலிருந்து 5 மற்றும் 2-க்குக் கிளைகள் செல்கின்றன.',(_,title)=>factorTree(title)],
    'c10-2-example-2-37': ['Equilateral mosaic. The small triangles are 1 foot on a side, and each outer side measures 12 feet.',
      'சமபக்க முக்கோண வடிவத் தளஅலங்காரம். சிறிய முக்கோணத்தின் பக்கம் 1 அடி. வெளிப்பக்கம் ஒவ்வொன்றும் 12 அடி.',mosaic],
    'c10-7-example-7-3': ['The roller is a cylinder 3 m long and 2.8 m in diameter.',
      'தோட்ட உருளையின் நீளம் 3 மீ, விட்டம் 2.8 மீ.',roller],
    'c10-7-example-7-4': ['A hollow cylindrical tunnel 25 m long, with inner radius 6 m and wall thickness 2 m.',
      'உள்ளீடற்ற உருளைச் சுரங்கத்தின் நீளம் 25 மீ, உள் ஆரம் 6 மீ, சுவரின் தடிமன் 2 மீ.',tunnel],
    'c10-7-example-7-7': ['The cylinder and the conical cavity have the same height 2.4 cm and top diameter 1.4 cm.',
      'உருளை மற்றும் கூம்பு வடிவக் குழியின் உயரம் 2.4 செ.மீ; மேற்புற விட்டம் 1.4 செ.மீ.',coneCavity],
    'c10-7-example-7-11': ['A hollow hemispherical shell with inner radius 3 m and outer radius 5 m.',
      'உள்ளீடற்ற அரைக்கோள ஓட்டின் உள் ஆரம் 3 மீ, வெளி ஆரம் 5 மீ.',shell],
    'c10-7-example-7-12': ['The sphere, cylinder and cone have radius r. The cylinder and cone have height r.',
      'கோளம், உருளை, கூம்பு ஆகியவற்றின் ஆரம் r. உருளை மற்றும் கூம்பின் உயரம் r.',(_,title)=>sharedRadius(title)],
    'c10-7-example-7-14': ['An open bucket with top diameter 10 m, bottom diameter 4 m and perpendicular height 4 m.',
      'திறந்த வாளியின் மேற்புற விட்டம் 10 மீ, அடிப்புற விட்டம் 4 மீ, செங்குத்து உயரம் 4 மீ.',
      (lang,title)=>{const m=unit(lang,'m');return panel(166,title,frustum(157,57,70,28,56)+
        dimension(87,32,227,32,0,-10,'10'+m)+dimension(129,138,185,138,0,11,'4'+m)+dimension(239,57,239,113,22,0,'4'+m));}],
    'c10-7-example-7-18': ['Cylinder A has diameter 7 cm and height 21 cm. Cylinder B has diameter 21 cm and height 7 cm.',
      'உருளை A-இன் விட்டம் 7 செ.மீ, உயரம் 21 செ.மீ. உருளை B-இன் விட்டம் 21 செ.மீ, உயரம் 7 செ.மீ.',cylinderPair],
    'c10-7-example-7-23': ['A frustum with end radii 7 cm and 28 cm and perpendicular height 45 cm.',
      'இடைக்கண்டத்தின் வட்ட முனைகளின் ஆரங்கள் 7 செ.மீ, 28 செ.மீ; செங்குத்து உயரம் 45 செ.மீ.',
      (lang,title)=>{const cm=unit(lang,'cm');return panel(234,title,frustum(149,49,25.2,100.8,162)+
        dimension(149,49,174.2,49,25,-21,'7'+cm)+dimension(149,211,249.8,211,0,-21,'28'+cm)+dimension(262,49,262,211,36,0,'45'+cm));}],
    'c10-7-example-7-24': ['A hemisphere tops a cylinder. Their common diameter is 12 cm and the toy is 25 cm tall.',
      'ஒரு உருளையின் மேல் அரைக்கோளம் உள்ளது. பொது விட்டம் 12 செ.மீ, பொம்மையின் உயரம் 25 செ.மீ.',
      (lang,title)=>{const cm=unit(lang,'cm');return panel(224,title,cylinder(145,76,84,133)+
        path('M103 76 A42 42 0 0 1 187 76',`fill="${fill}"`)+ellipse(145,76,42,8.4)+
        dimension(103,76,187,76,0,19,'12'+cm)+dimension(204,34,204,209,39,0,'25'+cm));}],
    'c10-7-example-7-25': ['Schematic of a 30 cm by 15 cm by 10 cm cuboid with a half-cylinder lid running along the 30 cm length.',
      '30 செ.மீ நீளம், 15 செ.மீ அகலம், 10 செ.மீ உயரம் கொண்ட கனச்செவ்வகத்தின் மேல் நீளவாக்கில் அரை உருளை மூடி உள்ளது.',jewelBox],
    'c10-7-example-7-26': ['Schematic tent. The cylinder is 8 m tall, and its base and the cone share the same radius.',
      'கூடாரத்தின் உருளைப் பகுதியின் உயரம் 8 மீ. உருளைக்கும் கூம்புக்கும் பொது ஆரம் உள்ளது.',
      (lang,title)=>panel(177,title,cylinder(161,76,164,48)+
        path('M79 76 L161 40 L243 76 A82 15 0 0 1 79 76',`fill="${fill}"`)+
        dimension(258,40,258,76,26,0,'h')+dimension(258,76,258,124,26,0,'8'+unit(lang,'m')))],
    'c10-7-example-7-27': ['Open funnel with a frustum over a cylindrical spout. The radii are 12 cm and 6 cm. The vertical heights are 8 cm and 12 cm.',
      'திறந்த புனலின் இடைக்கண்டத்தின் கீழ் உருளைக் குழாய் உள்ளது. ஆரங்கள் 12 செ.மீ, 6 செ.மீ. செங்குத்து உயரங்கள் 8 செ.மீ, 12 செ.மீ.',
      (lang,title)=>{const cm=unit(lang,'cm');return panel(194,title,cylinder(148,97,72,72)+frustum(148,49,72,36,48)+
        dimension(148,49,220,49,0,-22,'12'+cm)+dimension(148,97,184,97,0,17,'6'+cm)+
        dimension(233,49,233,97,30,0,'8'+cm)+dimension(233,97,233,169,30,0,'12'+cm));}],
    'c10-7-example-7-28': ['Schematic of a cube of edge length ℓ. A hemispherical cavity of diameter ℓ opens on its top face.',
      'விளிம்பு நீளம் ℓ கொண்ட கனசதுரத்தின் மேல் முகத்தில் ℓ விட்டம் கொண்ட அரைக்கோளக் குழி உள்ளது.',(_,title)=>cubeCavity(title)],
    'c10-8-example-8-17': ['Two dice. Each of the six first-roll values leads to six possible ordered outcomes.',
      'இரு பகடைகள். முதற்பகடையின் ஆறு மதிப்புகளில் ஒவ்வொன்றிலிருந்தும் ஆறு வரிசைப்படுத்தப்பட்ட விளைவுகள் கிடைக்கும்.',(_,title)=>dice(title)],
    'c10-8-example-8-22': ['Each of six die faces branches to heads (H) and tails (T), making 12 outcomes.',
      'பகடையின் ஆறு முகங்களில் ஒவ்வொன்றும் தலை (H), பூ (T) என்று கிளை பிரிந்து 12 விளைவுகளைத் தருகிறது.',dieAndCoin],
    'c10-8-example-8-24': ['A spinner with twelve equal sectors numbered 1 to 12.',
      '1 முதல் 12 வரை எண்ணிடப்பட்ட பன்னிரண்டு சம வட்டக்கோணப் பகுதிகள் கொண்ட சுழலி.',(_,title)=>spinner(title)]
  };

  window.TriggleG10WorkedExampleVisuals = Object.freeze({
    supports:id=>Object.hasOwn(visuals,id),
    render(id,lang){
      const visual=visuals[id];
      if (!visual) return null;
      const caption=visual[lang==='ta'?1:0];
      return {caption,html:visual[2](lang,caption)};
    }
  });
})();
