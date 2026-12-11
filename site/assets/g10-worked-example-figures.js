/* Original diagrams keyed to the bilingual Grade 10 textbook examples. */
(() => {
  'use strict';

  const ink = '#252744';
  const edge = '#354e94';
  const highlight = '#925025';
  const escape = value => String(value).replace(/[&<>"']/g, char =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[char]);
  const move = (start, end, t) => start.map((value, i) => value + (end[i] - value) * t);
  const add = (a, b) => a.map((value, i) => value + b[i]);
  const unit = (start, end) => {
    const delta = end.map((value, i) => value - start[i]);
    const length = Math.hypot(...delta);
    return delta.map(value => value / length);
  };
  const scaled = (point, factor) => point.map(value => value * factor);
  const radians = angle => angle * Math.PI / 180;
  const tan = degrees => Math.tan(radians(degrees));
  const coords = point => point.map(value => Number(value.toFixed(3))).join(' ');

  function panel({vertices, edges, labels, sides = [], angles = [], squares = [], reference = [],
    circles = [], ticks = []}, title, lang, part) {
    const points = [...Object.values(vertices),...circles.flatMap(([center,radius]) => {
      const [x,y] = vertices[center];
      return [[x-radius,y-radius],[x+radius,y+radius]];
    })];
    const minX = Math.min(...points.map(point => point[0]));
    const minY = Math.min(...points.map(point => point[1]));
    const maxX = Math.max(...points.map(point => point[0]));
    const maxY = Math.max(...points.map(point => point[1]));
    const scale = Math.min(248 / (maxX - minX), 140 / (maxY - minY));
    const height = Math.ceil((maxY - minY) * scale) + 92;
    const left = (360 - (maxX - minX) * scale) / 2;
    const location = ([x, y]) => [left + (x - minX) * scale, height - 46 - (y - minY) * scale];
    const p = Object.fromEntries(Object.entries(vertices).map(([name, point]) => [name, location(point)]));
    const text = (point, value) =>
      `<text x="${point[0]}" y="${point[1]}" text-anchor="middle" dominant-baseline="central">${escape(value)}</text>`;
    const path = (points, attrs = '') =>
      `<path d="M${points.map(coords).join(' L')}" ${attrs}/>`;
    let body = reference.map(([a, b]) => path([p[a], p[b]], 'stroke-dasharray="5 5"')).join('');
    for (const [center,radius,construction] of circles) {
      const [x,y] = p[center];
      body += `<circle cx="${x}" cy="${y}" r="${radius*scale}"${construction?' stroke-dasharray="5 4"':''}/>`;
    }
    body += edges.map(([a,b,role]) => path([p[a],p[b]], role === 'marked' ? `stroke="${highlight}"` : '')).join('');
    for (const [center, a, b] of squares) {
      const v = p[center];
      const u = scaled(unit(v,p[a]),11);
      const w = scaled(unit(v,p[b]),11);
      body += path([add(v,u), add(add(v,u),w), add(v,w)], `stroke="${ink}" data-right-angle="${center}"`);
    }
    for (const [center, a, b, label, radius, nudge = [0,0]] of angles) {
      const v = p[center];
      const u = unit(v,p[a]);
      const w = unit(v,p[b]);
      const start = add(v,scaled(u,radius));
      const end = add(v,scaled(w,radius));
      const sweep = Number(u[0]*w[1]-u[1]*w[0] > 0);
      body += `<path d="M${coords(start)} A${radius} ${radius} 0 0 ${sweep} ${coords(end)}" stroke="${highlight}"/>`;
      body += text(add(add(v,scaled(unit([0,0],add(u,w)),radius+15)),nudge),label);
    }
    for (const [name,previous] of ticks) {
      const [x,y] = unit(p[previous],p[name]);
      const offset = [-y*4,x*4];
      body += path([add(p[name],offset), add(p[name],scaled(offset,-1))]);
    }
    if (part) body += text([24,20],part);
    for (const [key,x,y,custom] of labels) body += text(add(p[key],[x,y]),custom || key);
    const units = {cm:'செ.மீ',m:'மீ',km:'கி.மீ',ft:'அடி'};
    for (const [a,b,value,x,y] of sides) {
      const measurement = lang === 'ta' ? value.replace(/\b(cm|km|m|ft)\b/g, unit => units[unit]) : value;
      body += text(add(move(p[a],p[b],0.5),[x,y]),measurement);
    }
    return `<svg class="g10-worked-example-figure" viewBox="0 0 360 ${height}" role="img" aria-label="${escape(title)}" xmlns="http://www.w3.org/2000/svg">
      <title>${escape(title)}</title>
      <g fill="none" stroke="${edge}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${body}</g>
      <style>.g10-worked-example-figure text{fill:${ink};stroke:#fff;stroke-width:3.8;paint-order:stroke;font:600 15px system-ui,sans-serif}</style>
    </svg>`;
  }

  function nestedTriangle(q, r, fraction, measurements) {
    const vertices = {P:[0,0], Q:q, R:r, S:scaled(q,fraction), T:scaled(r,fraction)};
    const ray = (left,mid,right,first,second,nudge) => [
      [left,mid,first,...nudge],[mid,right,second,...nudge]
    ];
    return {
      vertices, edges:[['P','Q'],['P','R'],['Q','R'],['S','T','marked']],
      labels:[['P',0,-17],['Q',-10,15],['R',11,15],['S',-15,0],['T',9,-13]],
      sides:[...ray('P','S','Q',measurements[0],measurements[1],[-15,0]),
        ...ray('P','T','R',measurements[2],measurements[3],[11,-11])]
    };
  }

  function rightTriangle({horizontal, vertical, corner, left, top, sides, angle, mirror = false, markRight = true}) {
    const direction = mirror ? -1 : 1;
    return {
      vertices:{[corner]:[0,0], [left]:[-direction*horizontal,0], [top]:[0,vertical]},
      edges:[[left,corner],[corner,top],[left,top,'marked']],
      labels:[[left,-10*direction,15],[corner,10*direction,15],[top,10*direction,-14]],
      sides:sides || [], squares:markRight ? [[corner,left,top]] : [],
      angles:angle ? [[left,corner,top,angle,22]] : []
    };
  }

  function fourPointSightlines({top, ground, targetA, targetB, height, distanceA, distanceB, angles,
      givenSide, horizontal}) {
    const vertices = {[top]:[0,height], [ground]:[0,0], [targetA]:[distanceA,0],
      [targetB]:[distanceB,0]};
    if (horizontal) vertices.X = [distanceB,height];
    const direction = Math.sign(distanceA);
    return {
      vertices, edges:[[top,ground],[ground,targetB],[top,targetA,'marked'],[top,targetB,'marked']],
      labels:[[top,-12*direction,-12],[ground,-10*direction,15],[targetA,0,15],[targetB,10*direction,15]],
      reference:horizontal ? [[top,'X']] : [],
      sides:givenSide || [], squares:[[ground,top,targetB]],
      angles:angles.map(([target,label]) => [target,ground,top,label,20])
    };
  }

  function similarConstruction(newDivisions, oldDivisions) {
    const rayStep = [1.32,-.63];
    const vertices = {Q:[0,0],P:[2.8,4],R:[6,0],S:scaled([2.8,4],newDivisions/oldDivisions),
      T:[6*newDivisions/oldDivisions,0],X:scaled(rayStep,Math.max(newDivisions,oldDivisions)+.8)};
    const ticks = [];
    const labels = [['Q',-10,6],['P',0,-12],['R',9,-13],['S',-5,-13,'P′'],['T',9,-13,'R′'],['X',10,8]];
    const subscripts = ['','₁','₂','₃','₄','₅','₆','₇'];
    for (let i=1; i<=Math.max(newDivisions,oldDivisions); i++) {
      const name = 'Q'+i;
      vertices[name] = scaled(rayStep,i);
      ticks.push([name,'Q']);
      labels.push([name,i%2?6:-5,i%2?-17:17,'Q'+subscripts[i]]);
    }
    return {vertices,labels,ticks,edges:[['Q','P'],['P','R'],['Q','R'],['Q','S'],['S','T','marked'],['Q','T']],
      reference:[['Q','X'],['Q'+oldDivisions,'R'],['Q'+newDivisions,'T']]};
  }

  function bisectorPanel(leftLeg, rightLeg, base, labels) {
    const x = (leftLeg**2-rightLeg**2+base**2)/(2*base);
    const vertices = {B:[0,0],C:[base,0],A:[x,Math.sqrt(leftLeg**2-x**2)],
      D:[base*leftLeg/(leftLeg+rightLeg),0]};
    return {vertices,edges:[['A','B'],['A','C'],['B','C'],['A','D','marked']],
      labels:[['A',0,-15],['B',-10,14],['C',10,14],['D',0,14]], sides:labels,
      angles:[['A','B','D','α',21,[-4,6]],['A','D','C','α',39,[4,-1]]]};
  }

  function geometryConstructions() {
    const center17 = 4/tan(60), radius17 = 8/Math.sqrt(3);
    const height17 = (5.8**2+center17**2-radius17**2)/(2*center17);
    const offset17 = Math.sqrt(5.8**2-height17**2);
    const center18 = 2.5/tan(30), radius18 = 5;
    const offset18 = Math.sqrt(radius18**2-(4.2-center18)**2);
    const lower19 = -4/tan(60);
    const director19 = [2,-lower19];
    const intersection19 = -4*lower19*director19[1]/(director19[0]**2+director19[1]**2);
    return {
      'c10-4-example-4-10': {
        en:'The outer triangle is PQR. Mark five equal divisions on QX, join Q₅ to R, and draw Q₃R′ parallel to Q₅R. P′R′ is parallel to PR, giving scale factor 3/5.',
        ta:'வெளிப்புற முக்கோணம் PQR. QX-இல் ஐந்து சமப் பிரிவுகளைக் குறித்து Q₅R-ஐ இணைக்கவும். Q₃R′ ∥ Q₅R, P′R′ ∥ PR; அளவுக் காரணி 3/5.',
        panels:[similarConstruction(3,5)]
      },
      'c10-4-example-4-11': {
        en:'Mark seven equal divisions on QX. Join Q₄ to R and draw Q₇R′ parallel to Q₄R. P′R′ is parallel to PR, giving scale factor 7/4.',
        ta:'QX-இல் ஏழு சமப் பிரிவுகளைக் குறித்து Q₄R-ஐ இணைக்கவும். Q₇R′ ∥ Q₄R, P′R′ ∥ PR; அளவுக் காரணி 7/4.',
        panels:[similarConstruction(7,4)]
      },
      'c10-4-example-4-12': {
        en:'In triangle ABC, D and E are on AB and AC. DE is parallel to BC. The parts on AB are x and x − 2, and those on AC are x + 2 and x − 1.',
        ta:'ABC முக்கோணத்தில் D, E முறையே AB, AC மீது உள்ளன. DE ∥ BC. AB-இன் பகுதிகள் x, x − 2; AC-இன் பகுதிகள் x + 2, x − 1.',
        panels:[{
          vertices:{A:[0,0],B:[-3,-Math.sqrt(27)],C:[4,-Math.sqrt(65)],
            D:scaled([-3,-Math.sqrt(27)],2/3),E:scaled([4,-Math.sqrt(65)],2/3)},
          edges:[['A','B'],['A','C'],['B','C'],['D','E','marked']],
          labels:[['A',0,-14],['D',-13,1],['E',14,0],['B',-10,15],['C',10,15]],
          sides:[['A','D','x',-17,-4],['D','B','x − 2',-29,10],['A','E','x + 2',21,-5],['E','C','x − 1',23,5]]
        }]
      },
      'c10-4-example-4-13': {
        en:'D is on AB with AD = 1.4 cm and AB = 5.6 cm. E is on AC with AE = 1.8 cm and AC = 7.2 cm.',
        ta:'D என்பது AB மீது உள்ளது; AD = 1.4 செ.மீ, AB = 5.6 செ.மீ. E என்பது AC மீது உள்ளது; AE = 1.8 செ.மீ, AC = 7.2 செ.மீ.',
        panels:[{
          vertices:{A:[0,0],B:[0,-5.6],C:[7.2*Math.cos(radians(40)),-7.2*Math.sin(radians(40))],
            D:[0,-1.4],E:[1.8*Math.cos(radians(40)),-1.8*Math.sin(radians(40))]},
          edges:[['A','B'],['A','C'],['B','C'],['D','E','marked']],
          labels:[['A',-8,-13],['D',-12,3],['E',15,6],['B',-9,14],['C',12,10]],
          sides:[['A','D','1.4 cm',-29,-3],['A','E','1.8 cm',23,-17]]
        }]
      },
      'c10-4-example-4-14': {
        en:'In triangle ABP, D is on AB and E and C lie on BP, in the order B, E, C, P. DE is parallel to AC and DC is parallel to AP.',
        ta:'ABP முக்கோணத்தில் D என்பது AB மீது உள்ளது. BP-இல் B, E, C, P என்ற வரிசை அமைகிறது. DE ∥ AC மற்றும் DC ∥ AP.',
        panels:[{
          vertices:{B:[0,0],E:[1.5,0],C:[3,0],P:[6,0],A:[4,4],D:[2,2]},
          edges:[['B','A'],['A','P'],['B','P'],['A','C'],['D','E','marked'],['D','C','marked']],
          labels:[['B',-9,14],['E',0,15],['C',0,15],['P',10,14],['A',5,-13],['D',-11,-9]]
        }]
      },
      'c10-4-example-4-15': {
        en:'AD bisects the angle at A and meets BC at D. BD = 4 cm, DC = 3 cm, and AB = 6 cm.',
        ta:'AD என்பது A-இன் கோண இருசமவெட்டி; BC-ஐ D-இல் சந்திக்கிறது. BD = 4 செ.மீ, DC = 3 செ.மீ, AB = 6 செ.மீ.',
        panels:[bisectorPanel(6,4.5,7,[['B','D','4 cm',0,17],['D','C','3 cm',0,17],['A','B','6 cm',-23,-10]])]
      },
      'c10-4-example-4-16': {
        en:'AD bisects the angle at A. The three side lengths are AB = 10 cm, AC = 14 cm, and BC = 6 cm.',
        ta:'AD என்பது A-இன் கோண இருசமவெட்டி. AB = 10 செ.மீ, AC = 14 செ.மீ, BC = 6 செ.மீ.',
        panels:[bisectorPanel(10,14,6,[['B','C','6 cm',0,35],['A','B','10 cm',-25,0],['A','C','14 cm',26,-8]])]
      },
      'c10-4-example-4-17': {
        en:'PQ is 8 cm and G is its midpoint. R is an intersection of the construction circle and the arc of radius 5.8 cm about G. M is the foot of the altitude from R.',
        ta:'PQ = 8 செ.மீ; G அதன் நடுப்புள்ளி. வடிவமைப்பு வட்டமும் G-ஐ மையமாகக் கொண்ட 5.8 செ.மீ ஆர வில்லும் R-இல் வெட்டுகின்றன. R-இலிருந்து வரையப்பட்ட குத்துக்கோட்டின் அடி M.',
        panels:[{
          vertices:{P:[-4,0],Q:[4,0],G:[0,0],O:[0,center17],R:[-offset17,height17],M:[-offset17,0]},
          edges:[['P','Q'],['P','R'],['Q','R']],reference:[['R','G'],['R','M'],['M','P'],['G','O']],
          labels:[['P',9,14],['Q',9,14],['G',2,14],['O',12,-2],['R',-15,-9],['M',-11,14]],
          sides:[['R','G','5.8 cm',-22,-19],['P','Q','8 cm',35,24]],
          circles:[['O',radius17,true]], squares:[['M','R','P']], angles:[['R','P','Q','60°',24,[9,0]]]
        }]
      },
      'c10-4-example-4-18': {
        en:'QR is 5 cm. The horizontal line through P is 4.2 cm above QR and meets the construction circle at P. The angle at P is 30°.',
        ta:'QR = 5 செ.மீ. P வழியாகச் செல்லும் கிடைமட்டக் கோடு QR-க்கு மேல் 4.2 செ.மீ உயரத்தில் உள்ளது; அது வடிவமைப்பு வட்டத்தை P-இல் சந்திக்கிறது. P-இல் கோணம் 30°.',
        panels:[{
          vertices:{Q:[-2.5,0],R:[2.5,0],G:[0,0],O:[0,center18],P:[-offset18,4.2],M:[0,4.2],S:[offset18,4.2]},
          edges:[['Q','R'],['P','Q'],['P','R']],reference:[['P','S'],['G','O']],
          labels:[['Q',-9,13],['R',9,13],['P',-13,-11],['G',0,14],['M',11,-9],['O',23,-15]],
          sides:[['M','G','4.2 cm',42,7],['Q','R','5 cm',9,34]],
          circles:[['O',radius18,true]], angles:[['P','Q','R','30°',24,[3,4]]]
        }]
      },
      'c10-4-example-4-19': {
        en:'BC is 8 cm and D is 6 cm from B. I is the lower intersection of the perpendicular bisector with the construction circle. The line ID meets the circle again at A and bisects angle BAC.',
        ta:'BC = 8 செ.மீ; B-இலிருந்து D 6 செ.மீ தொலைவில் உள்ளது. செங்குத்து இருசமவெட்டி வடிவமைப்பு வட்டத்தை கீழே I-இல் சந்திக்கிறது. ID கோடு வட்டத்தை மீண்டும் A-இல் சந்தித்து BAC கோணத்தை இருசமமாகப் பிரிக்கிறது.',
        panels:[{
          vertices:{B:[-4,0], C:[4,0], D:[2,0], G:[0,0], O:[0,-lower19], I:[0,lower19],
            A:add([0,lower19],scaled(director19,intersection19))},
          edges:[['B','C'],['A','B'],['A','C'],['A','D','marked']],reference:[['G','O'],['G','I'],['I','D']],
          labels:[['A',12,-12],['B',-10,14],['C',9,14],['D',7,16],['G',-9,14],['O',11,-4],['I',-3,13]],
          sides:[['B','D','6 cm',-11,-19],['B','C','8 cm',42,38]],
          circles:[['O',8/Math.sqrt(3),true]], angles:[['A','B','D','30°',24,[-5,-1]],['A','D','C','30°',32,[20,-12]]]
        }]
      }
    };
  }

  function additionalSightlines() {
    const bearing = radians(24);
    const onward = radians(11);
    const H = [250*Math.sin(bearing),250*Math.cos(bearing)];
    const J = add(H,[180*Math.cos(onward),180*Math.sin(onward)]);
    const acrossCanal = 20*tan(30)/(tan(58)-tan(30));
    const treeDistance = 20*Math.cos(radians(40));
    const buildingRise = 140*tan(30);
    const smallTreeHeight = 50-50*tan(30);
    const poleHeight = 5/(tan(60)-1);
    return {
      'c10-6-example-6-23': {
        en:'A is the top of the tower, B its foot, C the opposite bank, and D is 20 m beyond C. The angles to A at C and D are 58° and 30°.',
        ta:'A கோபுரத்தின் உச்சி, B அதன் அடி, C மறு கரை, D என்பது C-க்கு அப்பால் 20 மீ. C, D இலிருந்து A-ஐ நோக்கிய கோணங்கள் 58°, 30°.',
        panels:[fourPointSightlines({top:'A',ground:'B',targetA:'C',targetB:'D',height:acrossCanal*tan(58),
          distanceA:-acrossCanal,distanceB:-acrossCanal-20,angles:[['C','58°'],['D','30°']],
          givenSide:[['C','D','20 m',0,16]]})]
      },
      'c10-6-example-6-24': {
        en:'GH is 250 km, 24° east of north. HJ is 180 km after a clockwise turn of 55°. HJ is 11° north of east.',
        ta:'GH என்பது வடக்கிலிருந்து கிழக்கே 24° கோணத்தில் 250 கி.மீ. வலஞ்சுழியாக 55° திசை மாறிய பின் HJ என்பது 180 கி.மீ. HJ கிழக்கிலிருந்து வடக்கே 11°.',
        panels:[{
          vertices:{G:[0,0], H, J, O:[0,H[1]], I:[J[0],H[1]],
            N:[0,H[1]+40], U:add(H,[60*Math.sin(bearing),60*Math.cos(bearing)])},
          edges:[['G','H','marked'],['H','J','marked'],['G','O'],['O','I'],['I','J']],
          reference:[['H','U'],['O','N']],
          labels:[['G',-4,14],['O',-13,1],['H',-2,-13],['I',13,3],['J',10,-9],['N',0,-10]],
          sides:[['G','H','250 km',17,0],['H','J','180 km',48,38]],
          angles:[['G','O','H','24°',21,[9,3]],['H','U','J','55°',26,[3,-8]],['H','I','J','11°',34,[-6,21]]],
          squares:[['O','G','H'],['I','H','J']]
        }]
      },
      'c10-6-example-6-25': {
        en:'From X the tops D and B are on the same line at a 40° elevation. CX is 8 m along the ground and BD is 20 m along the sightline.',
        ta:'X இலிருந்து D, B ஆகிய மர உச்சிகள் ஒரே 40° ஏற்றக் கோட்டில் உள்ளன. தரையில் CX = 8 மீ; பார்வைக் கோட்டில் BD = 20 மீ.',
        panels:[{
          vertices:{X:[0,0],C:[-8,0],D:[-8,8*tan(40)],A:[-8-treeDistance,0],B:[-8-treeDistance,(8+treeDistance)*tan(40)]},
          edges:[['A','X'],['A','B'],['C','D'],['B','X','marked']],
          labels:[['X',12,14],['A',-10,14],['B',-10,-13],['C',0,14],['D',8,-13]],
          sides:[['C','X','8 m',3,14],['B','D','20 m',16,-13]],
          angles:[['X','C','D','40°',20]], squares:[['C','D','X']]
        }]
      },
      'c10-6-example-6-26': {
        en:'The ball is at A. Tower BC is 20 m tall. The angle from the horizontal through C down to A is 60°.',
        ta:'பந்து A-இல் உள்ளது. BC கோபுரத்தின் உயரம் 20 மீ. C வழியாகச் செல்லும் கிடைமட்டத்திலிருந்து A வரையிலான இறக்கக்கோணம் 60°.',
        panels:[{
          vertices:{A:[-20/tan(60),0],B:[0,0],C:[0,20],X:[-20/tan(60),20]},
          edges:[['A','B'],['B','C'],['A','C','marked']], reference:[['X','C']],
          labels:[['A',-10,15],['B',10,15],['C',10,-12],['X',-10,-10]],
          sides:[['B','C','20 m',24,0]], angles:[['C','X','A','60°',24]], squares:[['B','C','A']]
        }]
      },
      'c10-6-example-6-27': {
        en:'The first building AB is 60 m tall and is 140 m from the second building. From the top C of the second building, the depression to A is 30°.',
        ta:'முதல் கட்டடம் AB 60 மீ உயரம்; இரண்டாம் கட்டடத்திலிருந்து 140 மீ தொலைவில் உள்ளது. இரண்டாம் கட்டடத்தின் உச்சி C-இலிருந்து A-ஐ நோக்கிய இறக்கக்கோணம் 30°.',
        panels:[{
          vertices:{A:[0,60],B:[0,0],C:[140,60+buildingRise],D:[140,0],M:[140,60],X:[0,60+buildingRise]},
          edges:[['B','A'],['D','C'],['B','D'],['C','A','marked']], reference:[['X','C'],['A','M']],
          labels:[['A',-12,0],['B',-10,14],['C',10,-13],['D',10,14],['M',13,0],['X',-12,-8]],
          sides:[['A','B','60 m',-22,0],['B','D','140 m',0,16]],
          angles:[['C','X','A','30°',23,[3,4]]], squares:[['M','A','C']]
        }]
      },
      'c10-6-example-6-28': {
        en:'From the top A of tower AB = 50 m, the depression to the top C of the tree is 30° and to its foot D is 45°.',
        ta:'50 மீ உயரமுள்ள AB கோபுரத்தின் உச்சி A-இலிருந்து மரத்தின் உச்சி C-க்கான இறக்கக்கோணம் 30°, அடி D-க்கான இறக்கக்கோணம் 45°.',
        panels:[{
          vertices:{A:[50,50],B:[50,0],C:[0,smallTreeHeight],D:[0,0],M:[50,smallTreeHeight],X:[0,50]},
          edges:[['A','B'],['C','D'],['D','B'],['A','C','marked'],['A','D','marked']], reference:[['X','A'],['C','M']],
          labels:[['A',9,-12],['B',10,15],['C',-12,0],['D',-10,15],['M',13,0],['X',-10,-9]],
          sides:[['A','B','50 m',23,-10]],
          angles:[['A','X','C','30°',30,[2,-10]],['A','X','D','45°',57,[0,11]]], squares:[['M','A','C']]
        }]
      },
      'c10-6-example-6-29': {
        en:'The lighthouse CD is 60 m tall. Both ships are on the same side. B is nearer with a depression of 45°, and A is farther with a depression of 28°.',
        ta:'CD கலங்கரை விளக்கம் 60 மீ உயரம். இரு கப்பல்களும் ஒரே புறத்தில் உள்ளன. அருகிலுள்ள B-க்கு 45°, தொலைவிலுள்ள A-க்கு 28° இறக்கக்கோணம்.',
        panels:[fourPointSightlines({top:'D',ground:'C',targetA:'B',targetB:'A',height:60,
          distanceA:60,distanceB:60/tan(28),angles:[['B','45°'],['A','28°']],horizontal:true,
          givenSide:[['D','C','60 m',-22,0]]})]
      },
      'c10-6-example-6-30': {
        en:'The boat moves from C to D. Its initial distance from B is 200 m. The depression from A changes from 60° to 45°.',
        ta:'படகு C இலிருந்து D-க்குச் செல்கிறது. B இலிருந்து அதன் தொடக்கத் தொலைவு 200 மீ. A இலிருந்து இறக்கக்கோணம் 60° இலிருந்து 45° ஆக மாறுகிறது.',
        panels:[fourPointSightlines({top:'A',ground:'B',targetA:'C',targetB:'D',height:200*tan(60),
          distanceA:-200,distanceB:-200*tan(60),angles:[['C','60°'],['D','45°']],horizontal:true,
          givenSide:[['C','B','200 m',0,16]]})]
      },
      'c10-6-example-6-31': {
        en:'O is 12 m above the ground. From O, the elevation to P is 60° and the depression to P′ is 30°. OM is horizontal.',
        ta:'O தரையிலிருந்து 12 மீ உயரத்தில் உள்ளது. O இலிருந்து P-க்கு 60° ஏற்றக்கோணம், P′-க்கு 30° இறக்கக்கோணம். OM கிடைமட்டமானது.',
        panels:[{
          vertices:{O:[0,12], A:[0,0], P:[12/tan(30),48], F:[12/tan(30),0], M:[12/tan(30),12]},
          edges:[['A','O'],['P','F'],['A','F'],['O','P','marked'],['O','F','marked']], reference:[['O','M']],
          labels:[['O',-12,0],['A',-9,14],['P',8,-14],['F',10,15,'P′'],['M',13,0]],
          sides:[['O','A','12 m',-35,7]],
          angles:[['O','M','P','60°',25,[2,-3]],['O','M','F','30°',36,[5,7]]], squares:[['M','O','P']]
        }]
      },
      'c10-6-example-6-32': {
        en:'The pole CD is 5 m high and stands above tower BC. From A, the elevations to C and D are 45° and 60°.',
        ta:'5 மீ உயரமுள்ள CD கம்பம் BC கோபுரத்தின் மேலுள்ளது. A இலிருந்து C, D ஆகியவற்றின் ஏற்றக்கோணங்கள் 45°, 60°.',
        panels:[{
          vertices:{A:[poleHeight,0],B:[0,0],C:[0,poleHeight],D:[0,poleHeight+5],X:[poleHeight,poleHeight]},
          edges:[['A','B'],['B','C'],['C','D'],['A','C','marked'],['A','D','marked']], reference:[['C','X']],
          labels:[['A',10,15],['B',-8,15],['C',-13,0],['D',-8,-13],['X',9,-11]],
          sides:[['C','D','5 m',-22,0]],
          angles:[['A','B','C','45°',19,[0,6]],['A','B','D','60°',44,[0,-13]]], squares:[['B','A','C']]
        }]
      },
      'c10-6-example-6-33': {
        en:'W is a window at height h. The opposite house has top P and foot Q. WA is horizontal. Angles θ₁ and θ₂ are the elevation to P and depression to Q.',
        ta:'W என்பது h உயரத்தில் உள்ள சன்னல். எதிர் வீட்டின் உச்சி P, அடி Q. WA கிடைமட்டமானது. P-க்கான ஏற்றக்கோணம் θ₁, Q-க்கான இறக்கக்கோணம் θ₂.',
        panels:[{
          vertices:{W:[0,3],R:[0,0],P:[5,7],Q:[5,0],A:[5,3]},
          edges:[['W','R'],['R','Q'],['P','Q'],['W','P','marked'],['W','Q','marked']], reference:[['W','A']],
          labels:[['W',-13,0],['R',-9,15],['P',10,-13],['Q',10,15],['A',12,0]],
          sides:[['W','R','h',-16,0]],
          angles:[['W','A','P','θ₁',24,[1,-5]],['W','A','Q','θ₂',30,[4,10]]], squares:[['A','P','W']]
        }]
      }
    };
  }

  function geometryApplications() {
    const insectDistance = 1.75;
    const diagonalPoint = scaled([Math.cos(radians(50)),Math.sin(radians(50))],4*Math.sin(radians(50)));
    const apexHeight = Math.sqrt(49-3.4**2);
    const incircle = 5*apexHeight/13;
    const endA = [3.4,apexHeight], endB = [0,0], endC = [10,0];
    const lips = Math.sqrt(9-(9/8)**2);
    const face = [6.6,11.2];
    const gardenTop = [4,Math.sqrt(48)];
    const M = scaled([Math.cos(radians(65)),Math.sin(radians(65))],4);
    return {
      'c10-4-example-4-20': {
        en:'AB is a 6 m lamp post. The insect moves x metres from D to C, with BD = 8 m and AC = CD.',
        ta:'AB என்பது 6 மீ உயரமுள்ள விளக்குக் கம்பம். பூச்சி D இலிருந்து C-க்கு x மீ நகர்கிறது. BD = 8 மீ; AC = CD.',
        panels:[{
          vertices:{A:[0,6],B:[0,0],C:[insectDistance,0],D:[8,0]},
          edges:[['A','B'],['B','D'],['A','C','marked']],reference:[['A','D']],
          labels:[['A',-9,-13],['B',-9,14],['C',0,14],['D',9,14]],
          sides:[['A','B','6 m',-21,0],['A','C','x',19,0],['B','D','8 m',0,29],['C','D','x',0,16]],
          squares:[['B','A','C']]
        }]
      },
      'c10-4-example-4-21': {
        en:'ABC is right-angled at C. P is the midpoint of CA and Q is the midpoint of CB. Join AQ and BP.',
        ta:'ABC முக்கோணத்தில் C-இல் செங்கோணம். P என்பது CA-இன் நடுப்புள்ளி; Q என்பது CB-இன் நடுப்புள்ளி. AQ, BP ஆகியவற்றை இணைக்கவும்.',
        panels:[{
          vertices:{A:[4,5],B:[0,0],C:[4,0],P:[4,2.5],Q:[2,0]},
          edges:[['A','C'],['A','B'],['B','C'],['A','Q','marked'],['B','P','marked']],
          labels:[['A',9,-13],['B',-10,14],['C',9,14],['P',12,0],['Q',0,14]], squares:[['C','P','Q']]
        }]
      },
      'c10-4-example-4-22': {
        en:'The ladder AB rests against the wall AC. Its foot B is 4 ft from the wall, and A is 7 ft above C.',
        ta:'AB ஏணி AC சுவரில் சாய்ந்துள்ளது. ஏணியின் அடி B சுவரிலிருந்து 4 அடி தொலைவில் உள்ளது. A என்பது C-க்கு மேல் 7 அடி உயரத்தில் உள்ளது.',
        panels:[rightTriangle({horizontal:4,vertical:7,corner:'C',left:'B',top:'A',
          sides:[['B','C','4 ft',0,17],['C','A','7 ft',22,0],['A','B','x',-18,-4]]})]
      },
      'c10-4-example-4-23': {
        en:'Both aircraft leave O. In one and a half hours, A is 1,500 km north of O and B is 1,800 km west of O.',
        ta:'இரு விமானங்களும் O இலிருந்து புறப்படுகின்றன. ஒன்றரை மணி நேரத்தில் A வடக்கே 1,500 கி.மீ, B மேற்கே 1,800 கி.மீ தொலைவில் உள்ளன.',
        panels:[rightTriangle({horizontal:1800,vertical:1500,corner:'O',left:'B',top:'A',
          sides:[['O','A','1,500 km',35,0],['O','B','1,800 km',0,17]]})]
      },
      'c10-4-example-4-24': {
        en:'The circle has centre O and radius OT = 3 cm. The external point P is 5 cm from O. PT is tangent at T.',
        ta:'வட்டத்தின் மையம் O; ஆரம் OT = 3 செ.மீ. வெளிப்புள்ளி P என்பது O-இலிருந்து 5 செ.மீ தொலைவில் உள்ளது. PT என்பது T-இல் தொடுகோடு.',
        panels:[{
          vertices:{O:[0,0],P:[5,0],T:[9/5,12/5]},
          edges:[['O','T'],['O','P'],['P','T','marked']],circles:[['O',3]],
          labels:[['O',-10,14],['P',12,0],['T',0,-15]],
          sides:[['O','T','3 cm',-18,-11],['O','P','5 cm',3,16]], squares:[['T','O','P']]
        }]
      },
      'c10-4-example-4-25': {
        en:'PQ is a chord of length 8 cm. R is its midpoint on OT. OP = OQ = 5 cm. The tangents from T touch the circle at P and Q.',
        ta:'PQ என்பது 8 செ.மீ நீளமுள்ள நாண். OT மீதுள்ள R அதன் நடுப்புள்ளி. OP = OQ = 5 செ.மீ. T இலிருந்து வரையப்பட்ட தொடுகோடுகள் P, Q ஆகிய புள்ளிகளில் வட்டத்தைத் தொடுகின்றன.',
        panels:[{
          vertices:{O:[0,0],P:[3,4],Q:[3,-4],R:[3,0],T:[25/3,0]},
          edges:[['P','Q'],['O','T'],['O','P'],['O','Q'],['T','P','marked'],['T','Q','marked']],circles:[['O',5]],
          labels:[['O',-10,13],['P',6,-14],['Q',6,13],['R',11,0],['T',10,0]],
          sides:[['P','R','4 cm',34,0],['R','Q','4 cm',34,0],['O','P','5 cm',-15,-9]],
          squares:[['P','O','T'],['Q','O','T']]
        }]
      },
      'c10-4-example-4-26': {
        en:'PR is tangent at P. The chord PQ makes a 50° angle with it. O is the centre of the circle.',
        ta:'PR என்பது P-இல் தொடுகோடு. PQ நாண் தொடுகோட்டுடன் 50° கோணத்தை உருவாக்குகிறது. O வட்டத்தின் மையம்.',
        panels:[{
          vertices:{P:[0,0],Q:diagonalPoint,O:[0,2],R:[3.3,0]},
          edges:[['P','O'],['Q','O'],['P','Q','marked'],['P','R']],circles:[['O',2]],
          labels:[['P',-9,15],['Q',13,0],['O',-11,-9],['R',12,1]],
          angles:[['P','R','Q','50°',21]],squares:[['P','O','R']]
        }]
      },
      'c10-4-example-4-27': {
        en:'An incircle touches AB at N, AC at M, and BC at L. The given lengths are AN = 3 cm, BN = 4 cm, and AC = 9 cm.',
        ta:'உள்வட்டம் AB-ஐ N-இலும் AC-ஐ M-இலும் BC-ஐ L-இலும் தொடுகிறது. AN = 3 செ.மீ, BN = 4 செ.மீ, AC = 9 செ.மீ.',
        panels:[{
          vertices:{A:endA,B:endB,C:endC,O:[4,incircle],L:[4,0],N:move(endB,endA,4/7),M:move(endC,endA,6/9)},
          edges:[['A','B'],['A','C'],['B','C']],circles:[['O',incircle]],
          labels:[['A',0,-15],['B',-10,14],['C',10,14],['N',8,10],['M',-5,13],['L',0,14]],
          sides:[['A','N','3 cm',-25,-9],['B','N','4 cm',-26,-7],['A','C','9 cm',20,-4]]
        }]
      },
      'c10-4-example-4-28': {
        en:'The concentric circles have radii OA = 4 cm and OB = 5 cm. Chord BC of the larger circle touches the smaller one at A.',
        ta:'ஒரே மையமுள்ள வட்டங்களின் ஆரங்கள் OA = 4 செ.மீ, OB = 5 செ.மீ. பெரிய வட்டத்தின் நாண் BC, சிறிய வட்டத்தை A-இல் தொடுகிறது.',
        panels:[{
          vertices:{O:[0,0],A:[0,-4],B:[-3,-4],C:[3,-4]},
          edges:[['O','A'],['O','B'],['B','C','marked']], circles:[['O',4],['O',5]],
          labels:[['O',9,-13],['A',0,14],['B',-12,14],['C',10,14]],
          sides:[['O','B','5 cm',-20,-7],['O','A','4 cm',19,0]], squares:[['A','O','C']]
        }]
      },
      'c10-4-example-4-29': {
        en:'Radius OP is 3 cm. Construct the tangent TT′ perpendicular to OP at P.',
        ta:'ஆரம் OP = 3 செ.மீ. P-இல் OP-க்குச் செங்குத்தாக TT′ தொடுகோட்டை வரையவும்.',
        panels:[{
          vertices:{O:[0,0],P:[3,0],T:[3,2.6],U:[3,-2.6]},
          edges:[['O','P'],['T','U','marked']], circles:[['O',3]],
          labels:[['O',-10,11],['P',11,0],['T',10,-11],['U',10,11,'T′']],
          sides:[['O','P','3 cm',0,-15]], squares:[['P','O','T']]
        }]
      },
      'c10-4-example-4-30': {
        en:'L, M and N lie on a circle of radius 4 cm. The tangent TT′ at L makes angle TLM equal to the angle MNL in the alternate segment.',
        ta:'L, M, N ஆகியவை 4 செ.மீ ஆரமுள்ள வட்டத்தின் மீதுள்ளன. L-இல் உள்ள TT′ தொடுகோட்டால் உருவாகும் TLM கோணம் மாற்று வட்டத் துண்டிலுள்ள MNL கோணத்திற்குச் சமம்.',
        panels:[{
          vertices:{O:[0,0],L:[0,-4],M,N:[-4,0],T:[3,-4],U:[-3,-4]},
          edges:[['O','L'],['L','M'],['M','N'],['N','L'],['T','U','marked']],circles:[['O',4]],
          labels:[['O',-11,-11],['L',-1,13],['M',10,-12],['N',-12,0],['T',12,12],['U',-11,12,'T′']],
          sides:[['O','L','4 cm',-17,-4]], angles:[['L','T','M','α',17,[3,3]],['N','L','M','α',22,[2,3]]]
        }]
      },
      'c10-4-example-4-31': {
        en:'The circle at O has diameter 6 cm, and OP is 8 cm. The auxiliary circle uses OP as a diameter. Its intersections A and B give the tangency points.',
        ta:'O மைய வட்டத்தின் விட்டம் 6 செ.மீ; OP = 8 செ.மீ. துணை வட்டத்தில் OP விட்டமாகும். இரு வட்டங்கள் வெட்டும் A, B தொடுபுள்ளிகள்.',
        panels:[{
          vertices:{O:[0,0],P:[8,0],M:[4,0],A:[9/8,lips],B:[9/8,-lips]},
          edges:[['O','P'],['O','A'],['O','B'],['P','A','marked'],['P','B','marked']],circles:[['O',3],['M',4,true]],
          labels:[['O',-10,12],['P',11,0],['M',0,13],['A',-5,-14],['B',-5,13]],
          sides:[['O','P','8 cm',10,-15]], squares:[['A','O','P'],['B','O','P']]
        }]
      },
      'c10-4-example-4-32': {
        en:'D, E and F are the midpoints of BC, CA and AB respectively. The medians AD, BE and CF meet at the centroid.',
        ta:'D, E, F ஆகியவை முறையே BC, CA, AB ஆகியவற்றின் நடுப்புள்ளிகள். AD, BE, CF ஆகிய நடுக்கோடுகள் மையத்திலே சந்திக்கின்றன.',
        panels:[{
          vertices:{A:[1,4],B:[-3,0],C:[4,0],D:[.5,0],E:[2.5,2],F:[-1,2]},
          edges:[['A','B'],['B','C'],['C','A'],['A','D','marked'],['B','E','marked'],['C','F','marked']],
          labels:[['A',0,-13],['B',-10,14],['C',10,14],['D',0,14],['E',14,-3],['F',-14,-5]]
        }]
      },
      'c10-4-example-4-33': {
        en:'D lies on BC, E on CA and F on AB. AD, BE and CF meet at one point. BD = x and DC = y.',
        ta:'D என்பது BC மீதும் E என்பது CA மீதும் F என்பது AB மீதும் உள்ளது. AD, BE, CF ஒரே புள்ளியில் சந்திக்கின்றன. BD = x, DC = y.',
        panels:[{
          vertices:{A:face,B:[0,0],C:[15,0],D:[12,0],E:move([15,0],face,5/13),F:move(face,[0,0],2/7)},
          edges:[['A','B'],['B','C'],['C','A'],['A','D','marked'],['B','E','marked'],['C','F','marked']],
          labels:[['A',0,-14],['B',-10,14],['C',10,14],['D',0,14],['E',12,-7],['F',-13,-9]],
          sides:[['B','D','x',0,17],['D','C','y',0,17]]
        }]
      },
      'c10-4-example-4-34': {
        en:'P lies between B and C, Q between C and A, and R beyond B on the extension of AB. The highlighted line passes through the three trees.',
        ta:'P என்பது B, C இடையே; Q என்பது C, A இடையே; R என்பது AB-இன் நீட்சியில் B-க்கு அப்பால் உள்ளது. குறிக்கப்பட்ட கோடு மூன்று மரங்கள் வழியாகவும் செல்கிறது.',
        panels:[{
          vertices:{A:[0,0],B:[8,0],C:gardenTop,R:[10,0],P:move([8,0],gardenTop,1/4),Q:move(gardenTop,[0,0],3/8)},
          edges:[['A','B'],['A','C'],['B','C'],['B','R'],['Q','R','marked']],
          labels:[['A',-10,14],['B',-3,14],['C',0,-14],['R',10,14],['P',-4,-13],['Q',-13,-7]]
        }]
      }
    };
  }

  const figures = {
    'c10-3-example-3-37': {
      en:'The 17 ft ladder AC rests 8 ft from the wall at B. The wall AB is vertical, and AC reaches the wall at A.',
      ta:'17 அடி நீளமுள்ள AC ஏணியின் அடி, சுவரின் அடியான B-இலிருந்து 8 அடி தொலைவில் உள்ளது. AB செங்குத்துச் சுவர்.',
      panels:[rightTriangle({horizontal:8,vertical:15,corner:'B',left:'C',top:'A',mirror:true,
        sides:[['A','B','x',-15,0],['B','C','x − 7',0,18],['A','C','17 ft',25,-4]]})]
    },
    'c10-4-example-4-1': {
      en:'In (i), PS = 2, SQ = 1, PT = 4 and TR = 2. In (ii), PS = PT = 2 and SQ = TR = 3. S and T lie on the sides from P.',
      ta:'(i) PS = 2, SQ = 1, PT = 4, TR = 2. (ii) PS = PT = 2, SQ = TR = 3. S, T ஆகியவை P இலிருந்து செல்லும் பக்கங்களில் உள்ளன.',
      panels:[
        nestedTriangle([0.2,-Math.sqrt(8.96)],[Math.sqrt(30.24),-2.4],2/3,['2','1','4','2']),
        nestedTriangle([-2.4,-Math.sqrt(19.24)],[3,-4],2/5,['2','3','2','3'])
      ],
      parts:true
    },
    'c10-4-example-4-2': {
      en:'Triangle ABC has AB = 6 and BC = 10. Triangle PQR has PQ = 3 and QR = 4.',
      ta:'ABC முக்கோணத்தில் AB = 6, BC = 10. PQR முக்கோணத்தில் PQ = 3, QR = 4.',
      panels:[
        rightTriangle({horizontal:10,vertical:6,corner:'B',left:'C',top:'A',mirror:true,markRight:false,
          sides:[['B','C','10',0,15],['B','A','6',-15,0]]}),
        rightTriangle({horizontal:4,vertical:3,corner:'Q',left:'R',top:'P',mirror:true,markRight:false,
          sides:[['Q','R','4',0,15],['Q','P','3',-15,0]]})
      ]
    },
    'c10-4-example-4-3': {
      en:'Triangle ABC is right-angled at A, with AB = 3 cm, BC = 6 cm, AC = 3√3 cm and angle B = 60°. Triangle PQR has RQ = 6 cm, QP = 12 cm, and PR = 6√3 cm.',
      ta:'ABC முக்கோணத்தில் A-இல் செங்கோணம்; AB = 3 செ.மீ, BC = 6 செ.மீ, AC = 3√3 செ.மீ, B-இல் கோணம் 60°. PQR முக்கோணத்தில் RQ = 6 செ.மீ, QP = 12 செ.மீ, PR = 6√3 செ.மீ.',
      panels:[
        {
          ...rightTriangle({horizontal:3*Math.sqrt(3),vertical:3,corner:'A',left:'C',top:'B',mirror:true,
            sides:[['A','B','3 cm',-26,0],['A','C','3√3 cm',0,17],['B','C','6 cm',16,-17]]}),
          angles:[['B','A','C','60°',17,[7,-2]]]
        },
        rightTriangle({horizontal:6*Math.sqrt(3),vertical:6,corner:'R',left:'P',top:'Q',
          sides:[['R','Q','6 cm',28,0],['R','P','6√3 cm',0,17],['P','Q','12 cm',-15,-15]]})
      ]
    },
    'c10-4-example-4-4': {
      en:'The lamp post AB is 3.6 m high. The boy CD is 0.9 m high at a distance BD of 4.8 m from the post. The ray from A through C reaches the shadow tip E.',
      ta:'விளக்குக் கம்பம் AB 3.6 மீ உயரம். சிறுவன் CD 0.9 மீ உயரம்; கம்பத்திலிருந்து BD = 4.8 மீ. A இலிருந்து C வழியாகச் செல்லும் கதிர் நிழலின் நுனி E-ஐ அடைகிறது.',
      panels:[{
        vertices:{A:[0,3.6],B:[0,0],C:[4.8,0.9],D:[4.8,0],E:[6.4,0]},
        edges:[['A','B'],['B','E'],['C','D'],['A','E','marked']],
        labels:[['A',-9,-12],['B',-9,14],['C',9,-13],['D',-1,14],['E',10,14]],
        sides:[['A','B','3.6 m',-25,0],['C','D','0.9 m',18,-9],['B','D','4.8 m',0,16],['D','E','x',0,16]],
        squares:[['B','A','E'],['D','C','E']]
      }]
    },
    'c10-4-example-4-5': {
      en:'D is on AC and E is on BC. CD = 8 cm, DA = 7 cm, CE = 10 cm, EB = 2 cm, and AB = 9 cm. DE is x.',
      ta:'D என்பது AC மீதும் E என்பது BC மீதும் உள்ளது. CD = 8 செ.மீ, DA = 7 செ.மீ, CE = 10 செ.மீ, EB = 2 செ.மீ, AB = 9 செ.மீ. DE = x.',
      panels:[{
        vertices:{A:[0,0],B:[9,0],C:[9,12],D:[4.2,5.6],E:[9,2]},
        edges:[['A','B'],['B','C'],['C','A'],['D','E','marked']],
        labels:[['A',-10,15],['B',10,14],['C',9,-12],['D',-13,-1],['E',-9,12]],
        sides:[['C','E','10 cm',27,0],['E','B','2 cm',25,1],['C','D','8 cm',-24,-13],
          ['D','A','7 cm',-25,-12],['A','B','9 cm',0,16],['D','E','x',0,-15]],
        angles:[['A','B','D','α',25,[1,0]],['E','C','D','α',24,[-3,-4]]]
      }]
    },
    'c10-4-example-4-6': {
      en:'A, O and B lie on the same line. Q, O and P lie on the other line. AQ and BP are perpendicular to AB. AO = 10 cm, BO = 6 cm and BP = 9 cm.',
      ta:'A, O, B ஒரே கோட்டில் உள்ளன. Q, O, P மற்றொரு கோட்டில் உள்ளன. AQ, BP ஆகியவை AB-க்குச் செங்குத்தானவை. AO = 10 செ.மீ, BO = 6 செ.மீ, BP = 9 செ.மீ.',
      panels:[{
        vertices:{A:[0,0],Q:[0,15],O:[10,0],B:[16,0],P:[16,-9]},
        edges:[['Q','A'],['A','B'],['B','P'],['Q','P','marked']],
        labels:[['A',-11,12],['Q',-8,-13],['O',-2,-14],['B',12,-13],['P',9,13]],
        sides:[['A','O','10 cm',5,25],['O','B','6 cm',-6,-34],['B','P','9 cm',30,2]],
        squares:[['A','Q','O'],['B','O','P']]
      }]
    },
    'c10-4-example-4-7': {
      en:'Similar triangles ABC and PQR have perimeters 36 cm and 24 cm. The corresponding sides are AB and PQ, where PQ = 10 cm.',
      ta:'வடிவொத்த ABC, PQR முக்கோணங்களின் சுற்றளவுகள் 36 செ.மீ, 24 செ.மீ. AB-க்கு ஒத்த பக்கம் PQ; PQ = 10 செ.மீ.',
      panels:[[15,'A','B','C','AB'],[10,'P','Q','R','10 cm']].map(([base,a,b,c,measure]) => ({
        vertices:{[a]:[0,0],[b]:[base,0],[c]:[base/2,base*Math.sqrt(24)/10]},
        edges:[[a,b,'marked'],[a,c],[c,b]], labels:[[a,-10,14],[b,10,14],[c,0,-14]],
        sides:[[a,b,measure,0,17]]
      }))
    },
    'c10-4-example-4-9': {
      en:'Poles AB and CD have heights a and b. The feet A and C are p metres apart. Their diagonals meet at O, h metres above L. The distances CL and LA are x and y.',
      ta:'AB, CD கம்பங்களின் உயரங்கள் முறையே a, b. அவற்றின் அடிகள் A, C இடையே p மீ. மூலைவிட்டங்கள் L-க்கு மேல் h உயரத்தில் O-இல் வெட்டுகின்றன. CL, LA தொலைவுகள் x, y.',
      panels:[{
        vertices:{A:[5,0],B:[5,2],C:[0,0],D:[0,3],O:[3,1.2],L:[3,0]},
        edges:[['C','A'],['A','B'],['C','D'],['D','A','marked'],['C','B','marked']], reference:[['O','L']],
        labels:[['A',11,15],['B',10,-12],['C',-12,15],['D',-10,-12],['O',3,-13],['L',2,15]],
        sides:[['A','B','a',16,0],['C','D','b',-17,0],['C','L','x',0,15],['L','A','y',0,15],
          ['C','A','p',-4,30],['O','L','h',15,0]]
      }]
    },
    'c10-6-example-6-18': {
      en:'Both triangles are right-angled at B. In (i), AB = 5 cm and BC = 4 cm. In (ii), AB = 3 cm and BC = 8 cm. The angle to find is at A.',
      ta:'இரு முக்கோணங்களிலும் B-இல் செங்கோணம். (i) AB = 5 செ.மீ, BC = 4 செ.மீ. (ii) AB = 3 செ.மீ, BC = 8 செ.மீ. A-இல் உள்ள கோணத்தைக் காண வேண்டும்.',
      panels:[[5,4],[3,8]].map(([horizontal,vertical]) => rightTriangle({
        horizontal,vertical,corner:'B',left:'A',top:'C',angle:'θ',mirror:true,
        sides:[['B','A',horizontal+' cm',0,18],['B','C',vertical+' cm',-24,0]]
      })),
      parts:true
    },
    'c10-6-example-6-19': {
      en:'PQ is the tower. R is 48 m from Q on level ground, with a 30° angle of elevation to P.',
      ta:'PQ கோபுரம். தரையில் Q இலிருந்து 48 மீ தொலைவில் R உள்ளது. P-ஐ நோக்கிய ஏற்றக்கோணம் 30°.',
      panels:[rightTriangle({horizontal:48,vertical:48*tan(30),corner:'Q',left:'R',top:'P',angle:'30°',
        sides:[['R','Q','48 m',0,16],['P','Q','h',15,0]]})]
    },
    'c10-6-example-6-20': {
      en:'The kite is at A, 75 m vertically above B. The string AC makes a 60° angle with the ground at C.',
      ta:'பட்டம் A-இல், B-க்கு மேல் 75 மீ உயரத்தில் உள்ளது. C-இல் நூல் AC தரையுடன் 60° கோணத்தை உருவாக்குகிறது.',
      panels:[rightTriangle({horizontal:75/tan(60),vertical:75,corner:'B',left:'C',top:'A',angle:'60°',mirror:true,
        sides:[['B','A','75 m',-21,0]]})]
    },
    'c10-6-example-6-21': {
      en:'Lighthouse AB is 200 m high. Ships C and D are on opposite sides of A. Their angles of elevation to B are 30° and 45°.',
      ta:'கலங்கரை விளக்கம் AB-இன் உயரம் 200 மீ. கப்பல்கள் C, D ஆகியவை A-இன் இரு புறங்களிலும் உள்ளன. B-ஐ நோக்கிய ஏற்றக்கோணங்கள் 30°, 45°.',
      panels:[{
        vertices:{A:[0,0],B:[0,200],C:[-200/tan(30),0],D:[200,0]},
        edges:[['C','D'],['A','B'],['C','B','marked'],['D','B','marked']],
        labels:[['A',0,16],['B',0,-16],['C',-10,16],['D',10,16]],
        sides:[['A','B','200 m',25,5]],
        squares:[['A','C','B'],['A','D','B']],
        angles:[['C','A','B','30°',21],['D','A','B','45°',21]]
      }]
    },
    'c10-6-example-6-22': {
      en:'Building AB is 30 m high and tower AC stands on its roof. The angles from P to A and C are 45° and 60°.',
      ta:'AB கட்டடத்தின் உயரம் 30 மீ. அதன் மேல் AC கோபுரம் உள்ளது. P இலிருந்து A, C ஆகியவற்றின் ஏற்றக்கோணங்கள் 45°, 60°.',
      panels:[{
        vertices:{A:[0,30],B:[0,0],C:[0,30*tan(60)],P:[30,0]},
        edges:[['B','P'],['B','A'],['A','C'],['A','P','marked'],['C','P','marked']],
        labels:[['A',-14,-4],['B',-9,15],['C',-9,-14],['P',10,15]],
        sides:[['B','A','30 m',-25,1]],
        squares:[['B','P','A']],
        angles:[['P','B','A','45°',19,[0,6]],['P','B','C','60°',44,[0,-13]]]
      }]
    },
    ...additionalSightlines(),
    ...geometryConstructions(),
    ...geometryApplications()
  };

  function supports(item) {
    return item?.kind === 'textbook-example' && Number(item.classNum) === 10 &&
      (Object.hasOwn(figures,item.id) || Boolean(window.TriggleG10WorkedExamplePlots?.get(item.id)) ||
        Boolean(window.TriggleG10WorkedExampleVisuals?.supports(item.id)));
  }

  function render({item,lang}) {
    if (!supports(item)) return null;
    const figure = figures[item.id];
    const plot = window.TriggleG10WorkedExamplePlots?.get(item.id);
    if (!figure) {
      const visual = window.TriggleG10WorkedExampleVisuals?.render(item.id,lang);
      return {html:visual?.html || '',caption:[visual?.caption,plot?.[lang] || plot?.en].filter(Boolean).join(' ')};
    }
    return renderPanels(figure,lang);
  }

  function renderPanels(figure,lang) {
    const caption = figure[lang] || figure.en;
    const part = index => figure.parts ? ['(i)', '(ii)'][index] : '';
    const html = figure.panels.map((spec,index) => `<div class="diagram-wrap">${panel(spec,[part(index),caption].filter(Boolean).join(' '),lang,part(index))}</div>`).join('');
    return {html,caption};
  }

  window.TriggleG10WorkedExampleFigures = Object.freeze({supports,render,renderPanels});
})();
