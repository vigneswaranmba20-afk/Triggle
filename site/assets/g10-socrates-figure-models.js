/* Original solution figures derived from the question and its verified working. */
(() => {
  'use strict';

  const labelled = (en, ta, vertices, edges, labels, details = {}) =>
    ({en, ta, panels:[{vertices, edges, labels, ...details}]});
  const divide = (a, b, fraction) => a.map((value, index) => value + fraction * (b[index] - value));
  const length = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const incenter = (A, B, C) => {
    const weights = [length(B,C), length(C,A), length(A,B)];
    return [0,1].map(i => (A[i]*weights[0]+B[i]*weights[1]+C[i]*weights[2]) / weights.reduce((sum,w)=>sum+w,0));
  };
  const bisectorFoot = (center, a, b) => divide(a,b,length(center,a)/(length(center,a)+length(center,b)));
  const right = Math.sqrt(3);

  const bisectors = {A:[2,6], B:[0,0], C:[8,0]};
  bisectors.I = incenter(bisectors.A,bisectors.B,bisectors.C);
  bisectors.D = bisectorFoot(bisectors.A,bisectors.B,bisectors.C);
  bisectors.E = bisectorFoot(bisectors.B,bisectors.C,bisectors.A);
  bisectors.F = bisectorFoot(bisectors.C,bisectors.A,bisectors.B);

  const ceva = {A:[3,6], B:[0,0], C:[9,0], O:[4,2]};
  ceva.D = bisectorFoot(ceva.O,ceva.A,ceva.B);
  ceva.E = bisectorFoot(ceva.O,ceva.B,ceva.C);
  ceva.F = bisectorFoot(ceva.O,ceva.C,ceva.A);

  function frustum({r,R,h,lower=0,en,ta}) {
    const vertices = {O:[0,0], A:[-r,0], B:[r,0], C:[-R,h], D:[R,h], M:[0,h], H:[r,h]};
    const edges = [['C','D'],['A','B'],['A','C'],['B','D','marked']];
    if(lower){
      vertices.E=[-r,-lower]; vertices.F=[r,-lower];
      edges.push(['A','E'],['B','F'],['E','F']);
    }
    return labelled(en,ta,vertices,edges,[['O',-13,-3],['M',-10,-10],['D',10,-13]],{
      reference:[['O','M'],['B','H']], squares:[['H','B','D']],
      sides:[['O','B',r+' cm',4,20],['M','D',R+' cm',3,-13],['O','M',h+' cm',-27,0],
        ...(lower?[['B','F',lower+' cm',68,10]]:[])]
    });
  }

  const models = {
    'base-trisection': labelled(
      'The common height PS makes two right triangles. QS is three times SR.',
      'பொது உயரம் PS இரு செங்கோண முக்கோணங்களை உருவாக்குகிறது. QS என்பது SR-இன் மூன்று மடங்கு.',
      {P:[6,5],Q:[0,0],S:[6,0],R:[8,0]},
      [['P','Q'],['P','R'],['Q','R'],['P','S','marked']], [['P',0,-13],['Q',-12,12],['S',0,15],['R',14,13]],
      {squares:[['S','Q','P']],sides:[['Q','S','3t',0,14],['S','R','t',0,14]]}
    ),
    'radius-from-tangent': labelled(
      'The radius to the point of contact is perpendicular to the 24 cm tangent. The line to the centre is 25 cm.',
      'தொடுபுள்ளியில் ஆரம் 24 செ.மீ தொடுகோட்டுக்குச் செங்குத்து. மையத்திற்கான கோட்டின் நீளம் 25 செ.மீ.',
      {O:[0,0],T:[0,7],P:[24,7]}, [['O','T'],['O','P'],['T','P','marked']],
      [['O',-10,13],['T',-10,-12],['P',12,-10]],
      {circles:[['O',7]],squares:[['T','O','P']],sides:[['O','P','25 cm',12,16],['T','P','24 cm',0,-14]]}
    ),
    'right-triangle-incircle': labelled(
      'The 6 cm and 8 cm legs meet at L. The incircle is tangent to all three sides.',
      '6 செ.மீ, 8 செ.மீ பக்கங்கள் L-இல் சந்திக்கின்றன. உள்வட்டம் மூன்று பக்கங்களையும் தொடுகிறது.',
      {L:[0,0],M:[6,0],N:[0,8],O:[2,2],U:[2,0]},
      [['L','M'],['M','N'],['N','L'],['O','U','marked']],
      [['L',-13,12],['M',11,12],['N',-12,-12],['O',18,-8]],
      {circles:[['O',2]],squares:[['L','M','N']],sides:[['L','M','6 cm',0,15],['L','N','8 cm',-23,0]]}
    ),
    'diameter-and-tangent': labelled(
      'Q, O and R lie on the diameter. The tangent at Q is perpendicular to OQ, and ∠POR is 120°.',
      'Q, O, R விட்டத்தின் மீது உள்ளன. Q-இல் தொடுகோடு OQ-க்கு செங்குத்து. ∠POR என்பது 120°.',
      {O:[0,0],Q:[4,0],R:[-4,0],P:[4,4*right]},
      [['R','Q'],['P','O'],['P','Q','marked']], [['O',0,15],['Q',12,10],['R',-11,12],['P',11,-10]],
      {circles:[['O',4]],squares:[['Q','O','P']],angles:[['O','R','P','120°',23]]}
    ),
    'chord-and-tangent': labelled(
      'The chord AB and tangent BT form 65° at B. Connect A and B to O to see the central angle.',
      'AB நாணும் BT தொடுகோடும் B-இல் 65° கோணத்தை உருவாக்குகின்றன. மையக்கோணத்தைக் காண A, B ஆகியவற்றை O-வுடன் இணைக்கவும்.',
      {O:[0,0],A:[4*Math.cos(130*Math.PI/180),4*Math.sin(130*Math.PI/180)],B:[4,0],S:[4,-4.7],T:[4,5.5]},
      [['O','A'],['O','B'],['A','B'],['S','T','marked']], [['O',0,14],['A',-12,-9],['B',13,7],['S',12,5],['T',11,-10]],
      {circles:[['O',4]],squares:[['B','O','S']],angles:[['B','A','T','65°',21,[0,-6]]]}
    ),
    'concentric-chord': labelled(
      'The 6 cm inner radius is perpendicular to the chord and bisects it into two 8 cm segments.',
      '6 செ.மீ உள்வட்ட ஆரம் நாணுக்குச் செங்குத்தாக இருந்து, நாணை 8 செ.மீ நீளமுள்ள இரு பகுதிகளாகப் பிரிக்கிறது.',
      {O:[0,0],M:[0,6],A:[-8,6],B:[8,6]},
      [['A','B','marked'],['O','M'],['O','B']], [['O',-8,25],['M',0,-13],['A',-14,-9],['B',13,-8]],
      {circles:[['O',10],['O',6]],squares:[['M','A','O']],sides:[['O','M','6',-14,15],['A','M','8 cm',0,13],['M','B','8 cm',8,13]]}
    ),
    'orthogonal-circles': labelled(
      'OP and O′P are perpendicular. OO′ bisects the common chord PQ at M.',
      'OP, O′P ஒன்றுக்கொன்று செங்குத்து. OO′ பொது நாண் PQ-ஐ M-இல் இருசமமாகப் பிரிக்கிறது.',
      {O:[0,0],X:[5,0],P:[1.8,2.4],Q:[1.8,-2.4],M:[1.8,0]},
      [['O','X'],['P','Q','marked'],['O','P'],['P','X']], [['O',-8,13],['X',12,12,'O′'],['P',0,-13],['Q',0,15],['M',12,14]],
      {circles:[['O',3],['X',4]],squares:[['P','O','X'],['M','O','Q']],sides:[['O','P','3 cm',-16,0],['X','P','4 cm',9,-9]]}
    ),
    'concurrent-bisectors': labelled(
      'The three angle bisectors AD, BE and CF meet at I.',
      'AD, BE, CF ஆகிய மூன்று கோண இருசமவெட்டிகள் I-இல் சந்திக்கின்றன.',
      bisectors,[['A','B'],['B','C'],['C','A'],['A','D','marked'],['B','E','marked'],['C','F','marked']],
      [['A',0,-13],['B',-12,13],['C',12,13],['D',0,15],['E',13,-6],['F',-12,-5],['I',1,15]]
    ),
    'ceva-ratios': labelled(
      'The three bisectors from O meet AB, BC and CA at D, E and F, respectively.',
      'O-லிருந்து வரும் மூன்று கோண இருசமவெட்டிகள் AB, BC, CA பக்கங்களை முறையே D, E, F-இல் சந்திக்கின்றன.',
      ceva,[['A','B'],['B','C'],['C','A'],['O','D','marked'],['O','E','marked'],['O','F','marked']],
      [['A',0,-14],['B',-12,13],['C',13,13],['D',-16,-3],['E',0,14],['F',14,-7],['O',12,12]],
      {reference:[['O','A'],['O','B'],['O','C']]}
    ),
    'median-and-altitude': labelled(
      'D is the midpoint and AE is the altitude. This sketch places E left of D. The proof uses a signed coordinate so it works on either side.',
      'D நடுப்புள்ளி, AE குத்துயரம். இங்கு E, D-க்கு இடப்புறம் உள்ளது. குறியுள்ள ஆயத்தொலைவு இரு பக்கங்களுக்கும் பொருந்தும்.',
      {A:[2.2,6],B:[0,0],C:[9,0],D:[4.5,0],E:[2.2,0]},
      [['A','B'],['A','C'],['B','C'],['A','D','marked'],['A','E']],
      [['A',0,-14],['B',-12,12],['E',0,15],['D',0,15],['C',12,12]],
      {squares:[['E','B','A']],sides:[['A','E','h',-12,0],['A','D','p',16,2],['E','D','x',0,15]]}
    ),
    'mirror-height': labelled(
      'The sightlines meet the horizontal mirror at B. Compare the right triangles on its two sides.',
      'பார்வைக் கோடுகள் கிடைமட்டக் கண்ணாடியை B-இல் சந்திக்கின்றன. அதன் இருபுறச் செங்கோண முக்கோணங்களை ஒப்பிடுக.',
      {A:[0,0],T:[0,10],B:[20,0],C:[24,0],E:[24,2]},
      [['A','T'],['A','C'],['T','B','marked'],['B','E','marked'],['C','E']],
      [['A',-8,12],['T',-8,-12],['B',-9,16],['C',10,13],['E',13,-10]],
      {squares:[['A','B','T'],['C','B','E']],sides:[['A','B','20 m',0,14],['B','C','4 m',2,30],['C','E','2 m',23,0]]}
    ),
    'shadow-triangles': labelled(
      'The pillar, the emu and the shadow tip share one light ray. The two right triangles are similar.',
      'தூண் உச்சி, ஈமுவின் உச்சி, நிழலின் முனை ஆகியவை ஒரே ஒளிக்கோட்டில் உள்ளன. இரு செங்கோண முக்கோணங்களும் வடிவொத்தவை.',
      {A:[0,0],B:[0,30],C:[11,0],D:[11,8],E:[15,0]},
      [['A','B'],['A','E'],['B','E','marked'],['C','D']],
      [['A',-10,13],['B',-9,-12],['C',-11,13],['D',16,-10],['E',11,12]],
      {squares:[['A','E','B'],['C','A','D']],sides:[['A','B','30 ft',-30,0],['C','D','8 ft',-17,0]]}
    ),
    'secants-and-tangent': labelled(
      'P, A, C and P, B, D lie on two secants. The chord CD and the tangent at P are parallel.',
      'P, A, C மற்றும் P, B, D இரு வெட்டுக்கோடுகளில் உள்ளன. CD நாணும் P-இல் தொடுகோடும் இணையானவை.',
      {O:[0,0],Z:[6,0],P:[-5,0],A:[3,4],B:[3,-4],C:[4.6,4.8],D:[4.6,-4.8],U:[-5,5.5],V:[-5,-5.5]},
      [['P','C'],['P','D'],['C','D','marked'],['U','V','marked']],
      [['P',-13,5],['A',-10,-13],['B',-10,13],['C',12,-10],['D',12,13],['U',-12,2,'t']],
      {circles:[['O',5],['Z',5]]}
    ),
    'two-observation-heights': labelled(
      'The horizontal distance is shared by the 30° elevation and 60° depression triangles.',
      '30° ஏற்றக்கோண முக்கோணமும் 60° இறக்கக்கோண முக்கோணமும் ஒரே கிடைமட்டத் தொலைவைப் பகிர்கின்றன.',
      {A:[0,0],B:[0,3],C:[right,0],T:[right,1],D:[right,3]},
      [['A','B'],['A','C'],['C','T'],['A','T','marked'],['B','C','marked']],
      [['A',-10,12],['B',-12,-11],['C',12,11],['T',14,0]],
      {reference:[['B','D']],angles:[['A','C','T','30°',20,[14,-9]],['B','D','C','60°',20,[24,-8]]],sides:[['A','B','b',-13,0]]}
    ),
    'building-depression': labelled(
      'The lower and upper targets are on the same vertical building. Their sightlines make 60° and 30° with the horizontal.',
      'கீழ், மேல் இலக்குகள் ஒரே குத்துக் கட்டடத்தில் உள்ளன. பார்வைக் கோடுகள் கிடைமட்டத்துடன் 60°, 30° கோணங்களை உருவாக்குகின்றன.',
      {A:[0,0],B:[0,30],C:[10*right,0],D:[10*right,20],H:[10*right,30]},
      [['A','B'],['A','C'],['C','D'],['B','C','marked'],['B','D','marked']],
      [['A',-12,12],['B',-10,-12],['C',11,13],['D',13,-7]],
      {reference:[['B','H']],angles:[['B','H','D','30°',36,[14,-12]],['B','H','C','60°',56,[-6,8]]],sides:[['C','D','20 m',28,3]]}
    ),
    'cloud-reflection': labelled(
      'The cloud C and its reflection R are equally far above and below the lake. The lower sightline has a 45° depression.',
      'மேகம் C, அதன் பிம்பம் R இரண்டும் ஏரிக்கு மேலும் கீழும் சமத்தொலைவில் உள்ளன. கீழ்ப் பார்வைக் கோட்டின் இறக்கக்கோணம் 45°.',
      {B:[0,0],A:[0,2],M:[7,0],C:[7,5],R:[7,-5],H:[7,2]},
      [['A','B'],['B','M'],['A','C','marked'],['A','R','marked']],
      [['A',-15,-6],['B',-12,10],['M',13,4],['C',13,-8],['R',13,8]],
      {reference:[['A','H'],['C','R']],angles:[['A','H','C','β',43,[5,-7]],['A','H','R','45°',55,[13,7]]],sides:[['A','B','h',-15,0]]}
    ),
    'cone-tent-section': labelled(
      'The vertical height is 24 m and the floor radius is 7 m. The slant height is the hypotenuse.',
      'குத்துயரம் 24 மீ, தரை ஆரம் 7 மீ. சாயுயரம் செங்கோண முக்கோணத்தின் கர்ணம்.',
      {A:[-7,0],B:[7,0],O:[0,0],P:[0,24]}, [['A','P'],['P','B','marked'],['A','B']],
      [['P',0,-14],['O',-6,14]],
      {reference:[['O','P']],squares:[['O','B','P']],sides:[['O','B','7 m',0,15],['O','P','24 m',-19,0],['P','B','ℓ',15,-3]]}
    ),
    'open-frustum-section': frustum({r:8,R:20,h:16,
      en:'The axial section shows both radii. The 16 cm height and the difference of the radii form the slant-height triangle.',
      ta:'அச்சு வழி வெட்டுமுகத்தில் இரு ஆரங்களும் உள்ளன. 16 செ.மீ உயரமும் ஆரங்களின் வேறுபாடும் சாயுயர முக்கோணத்தை உருவாக்குகின்றன.'}),
    'funnel-section': frustum({r:4,R:9,h:12,lower:10,
      en:'The funnel is open at both ends. Its frustum is 12 cm high and joins a cylinder of radius 4 cm.',
      ta:'புனல் இரு முனைகளிலும் திறந்துள்ளது. 12 செ.மீ உயரமுள்ள இடைக்கண்டம், 4 செ.மீ ஆரமுள்ள உருளையுடன் இணைகிறது.'})
  };

  const intervals = {
    en:'At −2 use the middle rule. At 3 use the right-hand rule. The open circles exclude the endpoints from the intervals they touch.',
    ta:'−2-க்கு நடு விதியையும் 3-க்கு வலப்புற விதியையும் பயன்படுத்துக. வெற்று வட்டம் அந்த இடைவெளியில் முனைப்புள்ளி சேராது என்பதைக் காட்டுகிறது.'
  };

  function intervalLine(lang) {
    const caption = intervals[lang];
    const formula = (x,y,content) => `<text x="${x}" y="${y}">${content}</text>`;
    const endpoint = (x,y,included) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${included?'currentColor':'white'}" data-included="${included}"/>`;
    return {caption,html:`<svg class="g10-solution-number-line" viewBox="0 0 360 120" role="img" aria-label="${caption}" xmlns="http://www.w3.org/2000/svg">
      <g fill="none" stroke="currentColor" stroke-width="2" color="#354e94">
        <path d="M21 103 H339 M29 97 L21 103 L29 109 M331 97 L339 103 L331 109 M108 97 V109 M232 97 V109"/>
        <path d="M20 26 H108 M27 21 L20 26 L27 31 M108 49 H232 M232 72 H340 M333 67 L340 72 L333 77"/>
        ${endpoint(108,26,false)}${endpoint(108,49,true)}${endpoint(232,49,false)}${endpoint(232,72,true)}
      </g>
      <g fill="#252744" text-anchor="middle" style="font:600 15px system-ui,sans-serif">
        ${formula(66,17,'2x + 7')}${formula(170,40,'x² − 2')}${formula(284,63,'3x − 2')}
        ${formula(108,91,'−2')}${formula(232,91,'3')}${formula(345,108,'x')}
      </g>
    </svg>`};
  }

  function render(id,lang) {
    if(id==='function-intervals') return intervalLine(lang);
    const model = models[id];
    return model ? window.TriggleG10WorkedExampleFigures.renderPanels(model,lang) : null;
  }

  window.TriggleG10SolutionFigureModels = Object.freeze({models, render});
})();
