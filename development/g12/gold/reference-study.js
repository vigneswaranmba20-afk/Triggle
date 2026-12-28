'use strict';
// Original reference illustrations. The route map doubles as the ZEN MICRO inventory.
window.ReferenceStudy = (() => {
  const {integerControl, disclosure} = ChapterTwoLibrary;
  const routes = {
    'library-2/definitions/imaginary-unit': 'turn',
    'library-2/formulas/powers-of-i': 'turn',
    'library-2/definitions/rectangular-form': 'point',
    'library-2/definitions/equality': 'equal',
    'library-2/definitions/circle-locus': 'circle',
    'library-2/definitions/argand-plane': 'point',
    'library-2/definitions/conjugate': 'reflect',
    'library-2/formulas/conjugation': 'reflect',
    'library-2/definitions/modulus': 'length',
    'library-2/formulas/modulus': 'length',
    'library-2/formulas/complex-arithmetic': 'arithmetic',
    'library-2/theorems/multiplicative-inverse': 'inverse',
    'library-2/theorems/conjugate-sum-product': 'laws',
    'library-2/theorems/conjugate-real-imaginary': 'axes',
    'library-2/theorems/modulus-product-quotient': 'scale',
    'library-2/theorems/de-moivre-corollaries': 'angles',
    'library-2/theorems/triangle-inequality': 'triangle',
    'library-3/formulas/conjugate': 'conjugate',
    'library-3/theorems/conjugate': 'conjugate',
    'library-3/definitions/signs': 'signs',
    'library-3/formulas/signs': 'signs',
    'library-3/theorems/signs': 'signs',
    'library-3/definitions/polynomial': 'eq-polynomial',
    'library-3/definitions/coefficients': 'eq-coefficients',
    'library-3/formulas/complete': 'eq-complete',
    'library-3/theorems/complete': 'eq-complete',
    'library-3/definitions/surds': 'eq-surds',
    'library-3/formulas/surd': 'eq-surd',
    'library-3/theorems/surd': 'eq-surd',
    'library-3/formulas/radicals': 'eq-radicals',
    'library-3/theorems/radicals': 'eq-radicals',
    'library-3/formulas/structure': 'eq-structure',
    'library-3/formulas/geometry': 'eq-geometry',
    'library-3/formulas/progressions': 'eq-progressions',
    'library-3/formulas/rational': 'eq-rational',
    'library-3/theorems/rational': 'eq-rational',
    'library-3/definitions/reciprocal': 'eq-reciprocal',
    'library-3/formulas/reciprocal': 'eq-reciprocal',
    'library-3/theorems/reciprocal': 'eq-reciprocal',
    'library-3/formulas/constraints': 'eq-constraints',
    'library-3/definitions/multiplicity': 'factors',
    'library-3/formulas/multiplicity': 'factors',
    'library-3/theorems/multiplicity': 'factors',
    'library-3/formulas/vieta': 'coefficients',
    'library-3/theorems/vieta': 'coefficients',
    'library-3/formulas/discriminant': 'discriminant',
    'library-3/theorems/discriminant': 'discriminant',
    'library-3/formulas/transform': 'shift'
  };
  const memory = new Map();
  const tex = String.raw;
  const term = (n, unit='') => n ? (n>0?'+':'-') + (unit && Math.abs(n)===1?'':Math.abs(n)) + unit : '';
  const complex = (a,b) => a ? a + term(b,'i') : term(b,'i').replace(/^\+/,'') || '0';
  const factor = r => r ? `(x${term(-r)})` : 'x';
  const radical = n => Number.isInteger(Math.sqrt(n)) ? String(Math.sqrt(n)) : tex`\sqrt{${n}}`;
  const pair = (x,y) => `(${x},${y})`;
  const origin = [0,0];
  const anchors = [[2,1],origin,[-2,-1]];

  // Keep zero placeholders visible, but compare each sign to the last nonzero one.
  function variations(coefficients) {
    let previous = 0, count = 0;
    const cells = coefficients.map(value => {
      const sign = Math.sign(value);
      const changed = sign * previous < 0;
      if (changed) count++;
      if (sign) previous = sign;
      return {sign, changed};
    });
    return {cells, count};
  }

  function signTable(b,c) {
    const table = el('div','','variation-table');
    for (const [label, middle] of [['P(x)',b],['P(−x)',-b]]) {
      const {cells,count} = variations([1,middle,c]);
      const row = el('div','','variation-row');
      row.append(el('strong',label));
      for (const {sign,changed} of cells) {
        const cell = el('span', sign ? (sign>0 ? '+' : '−') : '0',
          changed ? 'change' : sign ? 'same' : 'omitted');
        row.append(cell);
      }
      const possible = count===2 ? T('2 or 0','2 அல்லது 0') : String(count);
      row.append(el('span',count+' → '+possible,'possible'));
      table.append(row);
    }
    return table;
  }

  // The scale never follows the data. Invert y only at the SVG boundary.
  // Chapter 3 uses the shared range controls, language state and prediction cycle.
  // Each field is [symbol, minimum, maximum, initial value].
  function equationLesson(route,kind) {
    if (!kind.startsWith('eq-')) return null;
    const proof = route.includes('/theorems/');
    const definition = route.includes('/definitions/');
    const lessons = {
      polynomial: [
        T('What is the highest power with a nonzero coefficient?', 'எந்த மிகப்பெரிய அடுக்கின் கெழு பூச்சியமல்ல?'),
        'P(x)=ax^3+bx+1', [['a',-3,3,2],['b',-3,3,-1]]],
      coefficients: [
        T('Does making the equation monic move its root?', 'தலைமைக் கெழுவை 1 ஆக்கினால் மூலம் மாறுமா?'),
        'ax-b=0', [['a',1,4,2],['b',-3,3,1]]],
      complete: [
        proof ? T('How can two points account for degree 2m?', '2m படிக்கு இரு புள்ளிகள் எப்படிப் போதும்?')
          : T('Count the factors at each point.', 'ஒவ்வொரு புள்ளியிலும் காரணிகளை எண்ணுக.'),
        'P(x)=(x^2+1)^m', [['m',1,4,proof?3:2]]],
      surds: [
        T('When is the square root rational?', 'வர்க்கமூலம் எப்போது விகிதமுறு எண்?'),
        tex`x=\sqrt q`, [['q',1,12,2]]],
      surd: [
        proof ? T('Why must the other sign also work?', 'மற்ற குறியும் ஏன் பொருந்த வேண்டும்?')
          : T('Where is the second root?', 'இரண்டாவது மூலம் எங்கே?'),
        tex`x=p\pm\sqrt q`, [['p',-2,2,1],['q',2,5,2]]],
      radicals: [
        proof ? T('When can the four-sign rule fail?', 'நான்கு குறி விதி எப்போது பொருந்தாது?')
          : T('Where do the four sign choices land?', 'நான்கு குறித் தேர்வுகள் தரும் புள்ளிகள் எவை?'),
        tex`x=\pm\sqrt2\pm\sqrt q`, [['q',3,8,proof?8:3]]],
      structure: [
        T('Which values of y give real roots?', 'எந்த y மதிப்புகள் மெய் மூலங்களைத் தரும்?'),
        tex`(x^2-a)(x^2-4)=0`, [['a',-3,5,1]]],
      geometry: [
        T('How often does the line meet the circle?', 'நேர்க்கோடு வட்டத்தை எத்தனை புள்ளிகளில் சந்திக்கும்?'),
        tex`x^2+y^2=R^2,\quad y=c`, [['R',1,4,3],['c',-5,5,2]]],
      progressions: [
        T('Which test identifies the middle root m?', 'நடு மூலம் m ஐ எந்தச் சோதனை காட்டும்?'),
        tex`r<m<s`, [['m',2,4,3]], ['AP','GP','HP']],
      rational: [
        proof ? T('Can a candidate p/q still fail?', 'சாத்தியமான p/q மதிப்பு மூலமாக இல்லாமல் இருக்குமா?')
          : T('Which fractions p/q pass the root test?', 'எந்த p/q பின்னங்கள் மூலச் சோதனையில் தேறும்?'),
        tex`P(x)=2x^2-x-3`, [['p',-3,3,proof?1:3],['q',1,2,2]]],
      reciprocal: [
        definition ? T('Which coefficients match after reversal?', 'தலைகீழாக்கிய பின் எந்தக் கெழுக்கள் பொருந்தும்?')
          : proof ? T('Switch to Type II. Why is 1 a root?', 'வகை II ஐத் தேர்க. 1 ஏன் ஒரு மூலம்?')
          : T('If k is a root, what is its partner?', 'k ஒரு மூலமெனில் அதன் இணை எது?'),
        tex`Q(x)=(x-k)(kx-1)`, [['k',1,5,2]], [T('Type I','வகை I'),T('Type II','வகை II')]],
      constraints: [
        T('Can this value be a cosine?', 'இந்த மதிப்பு கோசைன் மதிப்பாகுமா?'),
        tex`\cos x=k/2,\quad 0\le x<2\pi`, [['k',-3,3,1]]]
    };
    const [prompt,rule,fields,options] = lessons[kind.slice(3)];
    return {prompt,rule,fields,options};
  }

  function plane(kind, values, operation) {
    const [a,b] = values;
    const polynomial = ['factors','coefficients','discriminant','shift','signs'].includes(kind);
    const unit = kind==='eq-constraints' || kind==='turn' || kind==='angles' ? 64 : 17;
    const xy = ([x,y]) => [150+x*unit,96-y*unit];
    const line = (p,q,style='') => `<path class="${style}" d="M${xy(p)}L${xy(q)}"/>`;
    const label = (x,y,t) => `<text x="${x}" y="${y}">${t}</text>`;
    const mark = (p,ring=false) => {
      const [x,y] = xy(p);
      return `<circle class="${ring?'ring':'point'}" cx="${x}" cy="${y}" r="${ring?8:4.5}"/>`;
    };
    const vector = (p,q,style='') => {
      const [x,y] = xy(q), [u,v] = xy(p);
      if (x===u && y===v) return '';
      const angle = Math.atan2(y-v,x-u)*180/Math.PI;
      return line(p,q,style)+`<path class="${style}" transform="translate(${x} ${y}) rotate(${angle})" d="M-9 -5L0 0L-9 5"/>`;
    };
    let drawing = '', result, reason;
    if (kind.startsWith('eq-')) {
      const fraction = (p,q) => {
        if (p%q===0) return String(p/q);
        let x=Math.abs(p), y=q;
        while (y) [x,y]=[y,x%y];
        return tex`${p<0?'-':''}\frac{${Math.abs(p)/x}}{${q/x}}`;
      };
      // A one-dimensional plot keeps the scale fixed while the controls move.
      function axis(points,low=-5,high=5) {
        const x = n => 26+248*(n-low)/(high-low);
        const ticks = Array.from({length:high-low+1},(_,i)=>low+i);
        const step = 248/(high-low);
        return '<path class="axes" d="M12 96H288"/>' +
          ticks.map(i=>`<path class="axes" d="M${x(i)} 91v10"/>`+label(x(i),124,i)).join('')+
          points.map((v,i)=>`<circle class="${i?'ring':'point'}" cx="${x(v)}" cy="96" r="${i?Math.min(6,step/4):4}"/>`).join('');
      }
      function bars(values) {
        const size = 66/Math.max(1,...values.map(Math.abs));
        return '<path class="axes" d="M12 90H288"/>'+values.map((v,i)=>{
          const x=150+(i-(values.length-1)/2)*66, h=Math.abs(v)*size;
          return `<rect class="${v<0?'negative-bar':'positive-bar'}" x="${x-18}" y="${v>0?90-h:90}" width="36" height="${h}" rx="3"/>`+
            label(x,v>0?84-h:108+h,v)+label(x,186,['1','x','x²','x³'][values.length-i-1]);
        }).join('');
      }
      const circle = (r,scale=unit) => `<circle class="guide" cx="150" cy="96" r="${scale*r}"/>`;
      const grid = '<path class="axes" d="M12 96H288M150 6V186"/>';
      switch (kind.slice(3)) {
        case 'polynomial': {
          const degree = a?3:b?1:0;
          drawing = bars([a,0,b,1]);
          const terms = [term(a,'x^3'),term(b,'x'),'+1'].join('').replace(/^\+/,'');
          result = [`P(x)=${terms}`,tex`\deg P=${degree}`];
          reason = a ? T('The missing square term has coefficient zero.', 'விடுபட்ட இருபடி உறுப்பின் கெழு பூச்சியம்.')
            : b ? T('The cubic term vanished. The linear term remains.', 'முப்படி உறுப்பு நீங்கியது. நேரிய உறுப்பு உள்ளது.')
            : T('A nonzero constant has degree zero.', 'பூச்சியமற்ற மாறிலியின் படி பூச்சியம்.');
          break;
        }
        case 'coefficients': {
          const r = b/a;
          drawing = grid+line([-5,-5*a-b],[5,5*a-b])+line([-5,-5-r],[5,5-r],'guide')+
            mark([r,0],true)+label(280,116,'x')+label(130,16,'y');
          result = [tex`${a===1?'':a}x${term(-b)}=0\iff x=${fraction(b,a)}`,
            tex`${b?'x'+(b<0?'+':'-')+fraction(Math.abs(b),a):'x'}=0`];
          reason = b%a ? T('Same intercept. The monic form needs a noninteger rational coefficient.', 'வெட்டுப்புள்ளி மாறாது. புதிய மாறிலி உறுப்பு முழு எண் அல்லாத விகிதமுறு எண்.')
            : T('Dividing by a keeps the root and gives integer coefficients here.', 'a ஆல் வகுத்தாலும் மூலம் மாறாது. இங்கு கெழுக்கள் முழு எண்கள்.');
          break;
        }
        case 'complete': {
          drawing = grid+label(279,115,'Re')+label(130,16,'Im');
          for (const sign of [-1,1]) {
            const y=96-42*sign;
            drawing+=label(112,y+5,sign===1?'i':'−i')+label(202,y+5,'× '+a);
            for(let m=1;m<=a;m++) drawing+=`<circle class="accent" cx="150" cy="${y}" r="${m*6}"/>`;
          }
          result = [tex`P(x)=(x-i)^{${a}}(x+i)^{${a}}`,tex`\deg P=${a}+${a}=${2*a}`];
          reason = T('Two distinct roots. Each ring counts one copy of a factor.', 'இரு வெவ்வேறு மூலங்கள். ஒவ்வொரு வளையமும் ஒரு காரணியின் ஒரு பிரதியைக் குறிக்கும்.');
          break;
        }
        case 'surds': {
          const r=Math.sqrt(a), n=Math.floor(r);
          drawing=axis([r],0,4);
          result=[r===n?tex`\sqrt{${a}}=${n}`:tex`${n}<\sqrt{${a}}<${n+1}`];
          reason = r===n ? T('A perfect square gives an integer.', 'முழு வர்க்கத்தின் வர்க்கமூலம் ஒரு முழு எண்.')
            : T('This positive integer is not a square. Its square root is irrational.', 'இந்த மிகை முழு எண் முழு வர்க்கமல்ல. இதன் வர்க்கமூலம் விகிதமுறா எண்.');
          break;
        }
        case 'surd': {
          const d=Math.sqrt(b);
          drawing=axis([a,a-d,a+d])+label(150+a*24.8,69,'p');
          result=[tex`${factor(a)}^2=${b}`,tex`x^2${term(-2*a,'x')}${term(a*a-b)}=0`];
          reason = b===4 ? T('Both roots here are rational. One alone would not force the other.', 'இங்கு இரண்டும் விகிதமுறு மூலங்கள். ஒன்றால் மற்றொன்று கட்டாயமாகாது.')
            : T('The two rings are equally far from p. Their irrational parts cancel.', 'இரு வளையங்களும் p இலிருந்து சமத் தொலைவில் உள்ளன. விகிதமுறாப் பகுதிகள் நீங்குகின்றன.');
          break;
        }
        case 'radicals': {
          const u=Math.sqrt(2),v=Math.sqrt(a);
          drawing=axis([-u-v,u-v,v-u,u+v]);
          result=[tex`(x^2-${2+a})^2=${8*a}`,tex`x^4${term(-2*(2+a),'x^2')}${term((2-a)**2)}=0`];
          reason = a===8 ? T('√8 = 2√2. All four solve this quartic, but the theorem cannot force all four.', '√8 = 2√2. இந்நான்குபடிக்கு நான்கும் மூலங்கள். தேற்றம் இங்கு பொருந்தாது.')
            : a===4 ? T('√4 is rational. The four-sign theorem does not apply.', '√4 விகிதமுறு எண். நான்கு குறி விதி பொருந்தாது.')
            : T('The radicals and their ratio are irrational. All four signs are forced.', 'இரு வர்க்கமூலங்களும் அவற்றின் விகிதமும் விகிதமுறாதவை. நான்கும் மூலங்கள்.');
          break;
        }
        case 'structure': {
          const xs=[-2,2];
          if(a>=0 && a!==4) xs.push(...new Set([-Math.sqrt(a),Math.sqrt(a)]));
          drawing=axis(xs,-3,3);
          result=[tex`y=x^2,\quad y\in\{${a===4?'4':a+',4'}\}`,
            'x=\\pm2'+(a>0 && a!==4?',\\ \\pm '+radical(a):a===0?',\\ 0':'')];
          reason = a<0 ? T('Reject negative y for real x.', 'மெய் x க்கு எதிர்ம y ஐ நீக்குக.')
            : a===0 ? T('Zero is a double root. It occupies one point.', 'பூச்சியம் இரட்டை மூலம். அது ஒரே புள்ளி.')
            : a===4 ? T('Each root occurs twice.', 'ஒவ்வொரு மூலமும் இருமுறை வருகிறது.')
            : T('Each positive y gives two real roots.', 'ஒவ்வொரு மிகை y க்கும் இரு மெய் மூலங்கள்.');
          break;
        }
        case 'geometry': {
          const d=a*a-b*b;
          drawing=grid+circle(a)+line([-7,b],[7,b],'accent')+label(279,115,'x')+label(131,16,'y');
          if(d>=0) for(const x of new Set([-Math.sqrt(d),Math.sqrt(d)])) drawing+=mark([x,b]);
          result=[tex`x^2=${a*a}-${b*b}=${d}`];
          if(d>=0) result.push(d?'x=\\pm '+radical(d):'x=0');
          reason = d<0 ? T('No real intersection. The line misses the circle.', 'மெய் வெட்டுப்புள்ளி இல்லை. நேர்க்கோடு வட்டத்திற்கு வெளியே உள்ளது.')
            : d===0 ? T('One point. The line is tangent.', 'ஒரே புள்ளி. இந்நேர்க்கோடு ஒரு தொடுகோடு.')
            : T('Two points with opposite x coordinates.', 'இரு புள்ளிகளின் x ஆயங்கள் ஒன்றுக்கொன்று எதிரெண்கள்.');
          break;
        }
        case 'progressions': {
          const [r,s]=[[a-1,a+1],[a/2,2*a],[2*a/3,2*a]][operation];
          drawing=axis([a,r,s],0,9)+label(26+a*248/9,66,'m');
          result=[tex`(r,m,s)=\left(${[a-1,fraction(a,2),fraction(2*a,3)][operation]},${a},${s}\right)`,
            [tex`r+s=2m=${2*a}`,tex`rs=m^2=${a*a}`,tex`\frac1r+\frac1s=\frac2m`][operation]];
          reason = [T('Arithmetic progression. Equal gaps.', 'கூட்டுத் தொடர். சம வித்தியாசங்கள்.'),
            T('Geometric progression. Each term doubles.', 'பெருக்குத் தொடர். ஒவ்வோர் உறுப்பும் இரட்டிக்கிறது.'),
            T('Harmonic progression. Reciprocals have equal gaps.', 'இசைத் தொடர். தலைகீழ்களின் வித்தியாசங்கள் சமம்.')][operation];
          break;
        }
        case 'rational': {
          const d=2*a*a-a*b-3*b*b, reduced=b===1 || a%2!==0;
          const candidate=reduced && a!==0 && 3%a===0;
          drawing=axis([-1,1.5],-3,3)+markAtCandidate();
          function markAtCandidate() {
            return `<circle class="accent" cx="${150+248*a/(6*b)}" cy="96" r="10"/>`;
          }
          result=[tex`x=\frac{${a}}{${b}},\quad P(x)=${fraction(d,b*b)}`];
          reason = !reduced ? T('Reduce the fraction before testing divisibility.', 'வகுபடு சோதனைக்கு முன் பின்னத்தைச் சுருக்குக.')
            : !candidate ? T('The numerator must divide 3.', 'தொகுதி 3 ஐ வகுக்க வேண்டும்.')
            : d ? T('A candidate only. Substitution gives a nonzero value.', 'சாத்தியமான மதிப்பு. பிரதியிட்டால் பூச்சியம் கிடைக்கவில்லை.')
            : T('A root. The large ring meets a solution.', 'இது ஒரு மூலம். பெரிய வளையம் ஒரு தீர்வில் அமைந்துள்ளது.');
          break;
        }
        case 'reciprocal': {
          const middle=-(a*a+1);
          const coeffs=operation?[a,middle-a,a-middle,-a]:[a,middle,a];
          drawing=bars(coeffs);
          result=[operation?tex`P(x)=(x-1)Q(x)`:tex`P(x)=Q(x)`,
            tex`x\in\{${[...new Set([String(a),fraction(1,a),...(operation?['1']:[])])].join(',')}\}`];
          reason = a===1 ? (operation ? T('One root at 1, counted three times.', '1 என்ற ஒரே மூலம் மும்முறை வருகிறது.') : T('The root 1 is its own reciprocal and occurs twice.', '1 இன் தலைகீழ் 1. இது இரட்டை மூலம்.'))
            : operation ? T('Reversal negates every coefficient. The extra factor forces root 1.', 'தலைகீழாக்கினால் கெழுக்களின் குறிகள் மாறும். கூடுதல் காரணி 1 ஐ மூலமாக்கும்.')
            : T('Reversal preserves the coefficients. The roots multiply to 1.', 'தலைகீழாக்கினாலும் கெழுக்கள் மாறாது. மூலங்களின் பெருக்கற்பலன் 1.');
          break;
        }
        case 'constraints': {
          const t=a/2, y=Math.sqrt(Math.max(0,1-t*t));
          drawing=grid+circle(1,64)+line([t,-1.3],[t,1.3],'accent')+
            label(86,119,'−1')+label(214,119,'1');
          if(Math.abs(t)<=1) for(const h of new Set([y,-y])) drawing+=mark([t,h]);
          result=[tex`\cos x=${fraction(a,2)}`];
          const angles=['\\pi','2\\pi/3,4\\pi/3','\\pi/2,3\\pi/2','\\pi/3,5\\pi/3','0'];
          if(Math.abs(t)<=1) result.push('x='+angles[a+2]);
          reason = Math.abs(t)>1 ? T('Outside [−1, 1]. No angle works.', '[−1, 1] இடைவெளிக்கு வெளியே உள்ளது. தீர்வு இல்லை.')
            : Math.abs(t)===1 ? T('One angle in this interval. Exclude 2π.', 'இந்த இடைவெளியில் ஒரே கோணம். 2π சேராது.')
            : T('Both points have the same horizontal coordinate.', 'இரு புள்ளிகளின் கிடைமட்ட ஆயமும் ஒன்றே.');
          break;
        }
      }
      return {drawing:`<svg viewBox="0 0 300 192" role="img">${drawing}</svg>`,result,reason};
    }
    if (kind==='turn') {
      const r = ((a%4)+4)%4, q = (a-r)/4;
      const points = [[1,0],[0,1],[-1,0],[0,-1]];
      const names = ['1','i','-1','-i'];
      const sign = Math.sign(a);
      drawing = '<circle class="guide" cx="150" cy="96" r="64"/>' +
        label(227,85,'1') + label(166,24,'i') + label(68,85,'−1') + label(169,174,'−i') +
        points.map(p=>mark(p)).join('') + line(origin,points[r]) + mark(points[r],true);
      // Trace the last signed step, including the return at a multiple of four.
      if (sign) drawing += `<g transform="rotate(${-90*r} 150 96)"><path class="accent" d="M150 ${96+64*sign}A64 64 0 0 ${sign<0?1:0} 214 96 M201 ${96+27*sign}L211 ${96+20*sign}L214 ${96+31*sign}"/></g>`;
      result = [tex`${a}=4\cdot(${q})+${r}`,tex`i^{${a}}=${a===r?'':`i^{${r}}=`}${names[r]}`];
      reason = a<0 ? T(`Quarter turns clockwise · ${-a}`,`கடிகாரத் திசையில் ${-a} கால் சுற்றுகள்.`)
        : a ? T(`Quarter turns anticlockwise · ${a}`,`கடிகார எதிர்த்திசையில் ${a} கால் சுற்றுகள்.`)
          : T('Zero turns. Start at 1.','சுற்றுகள் இல்லை. தொடக்கம் 1.');
    } else if (kind==='inverse') {
      const d = a*a+b*b;
      drawing = line(origin,values) + mark(values);
      result = [tex`z=${complex(a,b)},\quad |z|^2=${d}`];
      if (d) {
        const q = [a/d,-b/d];
        drawing += line(origin,q,'accent') + mark(q,true);
        result.push(tex`z^{-1}=\frac{${complex(a,-b)}}{${d}},\quad zz^{-1}=1`);
        reason = T('The ring reverses the angle and has reciprocal length.',
          'வளையத்தின் கோணம் எதிர்க்குறி பெறும். நீளம் தலைகீழ் மதிப்பாகும்.');
      } else {
        reason = T('Zero has no inverse. No product with zero is 1.',
          'பூச்சியத்திற்கு நேர்மாறு இல்லை. பூச்சியத்தால் பெருக்கினால் 1 கிடைக்காது.');
      }
    } else if (kind==='laws') {
      const [x,y] = operation ? [a-b,a+b] : [a+1,b+1];
      const expr = operation ? 'zw' : 'z+w';
      drawing = line([x,y],[x,-y],'guide') + mark([x,y]) + mark([x,-y],true);
      result = [tex`z=${complex(a,b)},\quad ${expr}=${complex(x,y)}`,
        tex`\overline{${expr}}=\bar z${operation?'':'+'}\bar w=${complex(x,-y)}`];
      reason = y ? T('Reflect the dot or combine the reflections. Both reach the ring.',
        'புள்ளியைப் பிரதிபலித்தாலும் முதலில் பிரதிபலித்துச் செயல்பட்டாலும் ஒரே விடை.')
        : T('The result is real. Reflection leaves it fixed.',
          'விடை மெய்யெண். பிரதிபலித்தாலும் அது மாறாது.');
    } else if (kind==='axes') {
      drawing = line(values,[a,-b],'guide') + mark(values) + mark([a,-b],true);
      result = [tex`z=${complex(a,b)},\quad \bar z=${complex(a,-b)}`,
        tex`\bar z${b?'\\ne ':'='}z,\quad \bar z${a?'\\ne ':'='}-z`];
      reason = !a && !b ? T('Zero lies on both axes. Both tests hold.','பூச்சியம் இரு அச்சுகளிலும் உள்ளது. இரு சமன்பாடுகளும் பொருந்தும்.')
        : !b ? T('Real axis. The ring stays on the dot.','மெய் அச்சு. வளையமும் புள்ளியும் ஒன்றிணைகின்றன.')
        : !a ? T('Imaginary axis. The ring is opposite the dot.','கற்பனை அச்சு. வளையம் எதிர்ப்புறம் உள்ளது.')
        : T('Off both axes. Try a = 0 or b = 0.','எந்த அச்சிலும் இல்லை. a = 0 அல்லது b = 0 என மாற்றுக.');
    } else if (kind==='scale') {
      const d = a*a+b*b;
      drawing = line(origin,[1,1]) + mark([1,1]);
      result = [tex`w=${complex(a,b)},\quad |w|=${radical(d)}`];
      if (operation && !d) {
        reason = T('Division by zero is undefined. Change a or b.',
          'பூச்சியத்தால் வகுக்க இயலாது. a அல்லது b ஐ மாற்றுக.');
      } else {
        const q = operation ? [(a+b)/d,(a-b)/d] : [a-b,a+b];
        drawing += line(origin,q,'accent') + mark(q,true);
        result.push(operation ? tex`|z/w|=\frac{|z|}{|w|}=\frac{\sqrt{2}}{${radical(d)}}`
          : tex`|zw|=|z||w|=${radical(2*d)}`);
        reason = operation ? T('Divide the dot’s distance by |w| to reach the ring’s distance.',
          'புள்ளியின் தொலைவை |w| ஆல் வகுத்தால் வளையத்தின் தொலைவு கிடைக்கும்.')
          : T('Multiply the dot’s distance by |w| to get the ring’s distance.',
            'புள்ளியின் தொலைவை |w| ஆல் பெருக்கினால் வளையத்தின் தொலைவு கிடைக்கும்.');
      }
    } else if (kind==='angles') {
      const theta = 30*a;
      const angle = b*[-theta,-theta,theta,90-theta][operation];
      const polar = degrees => [Math.cos(degrees*Math.PI/180),Math.sin(degrees*Math.PI/180)];
      const q = polar(angle);
      drawing = '<circle class="guide" cx="150" cy="96" r="64"/>' +
        line(origin,polar(theta)) + mark(polar(theta)) + line(origin,q,'accent') + mark(q,true);
      const expr = [tex`\bar u^n`,tex`u^{-n}`,tex`\bar u^{-n}`,tex`(i\bar u)^n`][operation];
      result = [tex`\theta=${theta}^\circ,\quad n=${b}`,
        tex`${expr}=\operatorname{cis}(${angle}^\circ)`];
      reason = operation===3 ? T('Swapping sine and cosine gives 90° − θ. Multiply that angle by n.',
        'சைன், கோசைனை மாற்றினால் கோணம் 90° − θ. அதை n ஆல் பெருக்குக.')
        : operation===2 ? T('Two reversals cancel. The angle is nθ.', 'இருமுறை திசை மாறுவதால் கோணம் nθ.')
        : T('One reversal gives −nθ. Compare (1) and (2).','ஒருமுறை திசை மாறுவதால் கோணம் −nθ. (1), (2) ஐ ஒப்பிடுக.');
    } else if (kind==='equal' || kind==='circle') {
      const target = anchors[operation], [c,d] = target;
      const point = [a,b], dx = a-c, dy = b-d;
      const [cx,cy] = xy(target);
      if (kind==='equal') {
        drawing = line(target,[a,d],'guide') + line([a,d],point,'guide') +
          mark(target,true) + mark(point);
        const compare = (x,y) => x + (x===y ? '=' : '\\ne ') + y;
        result = [tex`z=${complex(a,b)},\quad w=${complex(c,d)}`,
          tex`${compare(a,c)},\quad ${compare(b,d)}\implies z${dx||dy?'\\ne ':'='}w`];
        reason = dx && dy ? T('Both parts differ.','இரு பகுதிகளும் வேறுபடுகின்றன.')
          : dx ? T('Only the imaginary parts match. Change a.','கற்பனைப் பகுதிகள் மட்டுமே சமம். a ஐ மாற்றுக.')
          : dy ? T('Only the real parts match. Change b.','மெய்ப் பகுதிகள் மட்டுமே சமம். b ஐ மாற்றுக.')
          : T('Both parts match. The points coincide.','இரு பகுதிகளும் சமம். புள்ளிகள் ஒன்றிணைகின்றன.');
      } else {
        const r = values[2], squared = dx*dx + dy*dy;
        const relation = squared===r*r ? '=' : squared<r*r ? '<' : '>';
        drawing = `<circle class="accent" cx="${cx}" cy="${cy}" r="${r*unit}"/>` +
          line(target,point,'guide') + mark(target,true) + mark(point);
        result = [tex`z=${complex(a,b)},\quad z_0=${complex(c,d)}`,
          tex`|z-z_0|=${radical(squared)}${relation}${r}`];
        reason = relation==='=' ? T('On the circle. Distance equals radius.','வட்டத்தின் மீது. தொலைவு ஆரத்திற்குச் சமம்.')
          : relation==='<' ? T('Inside. Distance is less than the radius.','உள்ளே. தொலைவு ஆரத்தை விடக் குறைவு.')
          : T('Outside. Distance exceeds the radius.','வெளியே. தொலைவு ஆரத்தை விட அதிகம்.');
      }
    } else if (polynomial) {
      const shift = kind==='shift', disc = kind==='discriminant';
      // Exact quadratic Bézier for x² + bx + c over [-5,5]. The middle control
      // is at the intersection of the two endpoint tangents.
      function curve(b,c,style='') {
        const y = x => x*x+b*x+c;
        return `<path class="${style}" d="M${xy([-5,y(-5)])}Q${xy([0,c-25])} ${xy([5,y(5)])}"/>`;
      }
      if (kind==='signs') {
        const [linear,constant] = values;
        const D = linear*linear - 4*constant;
        const roots = D<0 ? [] : [-1,1].map(sign => (-linear+sign*Math.sqrt(D))/2);
        const positive = roots.filter(x=>x>0).length, negative = roots.filter(x=>x<0).length;
        const zero = roots.length-positive-negative;
        drawing = curve(linear,constant);
        for (const x of new Set(roots)) drawing += mark([x,0],true);
        result = [tex`P(x)=x^2${term(linear,'x')}${term(constant)},\quad D=${D}`];
        const counts = T(`Positive ${positive} · Negative ${negative} · Zero ${zero}`,
          `மிகை ${positive} · குறை ${negative} · பூச்சியம் ${zero}`);
        reason = counts + '. ' + (D===0
          ? T('Count the double root twice.', 'இரட்டை மூலத்தை இருமுறை எண்ணுக.')
          : D<0 ? T('No real roots.', 'மெய் மூலங்கள் இல்லை.')
          : T('Each crossing gives one root.', 'ஒவ்வொரு வெட்டிலும் ஒரு மூலம்.'));
      } else if (disc) {
        drawing = curve(0,a) + mark([0,a]);
        if (a<=0) drawing += mark([-Math.sqrt(-a),0],true) + (a ? mark([Math.sqrt(-a),0],true) : '');
        const root = a ? tex`\pm ${a===1?'':radical(Math.abs(a))}${a>0?'i':''}` : '0';
        result = [tex`P(x)=x^2${term(a)},\quad D=${-4*a}`, tex`x^2=${-a}\implies x=${root}`];
        reason = a>0 ? T('No real intercepts. Two nonreal roots.','மெய் வெட்டுப்புள்ளி இல்லை. இரு மெய்யற்ற மூலங்கள்.')
          : a ? T('Two crossings, two real roots.','இரு வெட்டுப்புள்ளிகள், இரு மெய் மூலங்கள்.')
            : T('One contact, a double root.','ஒரு தொடுபுள்ளி, இரட்டை மூலம்.');
      } else {
        const r = shift ? a-1 : -1, s = shift ? a+2 : a;
        const sum = r+s, product = r*s;
        if (shift && a) drawing += curve(-1,-2,'guide');
        drawing += curve(-sum,product) + mark([r,0]) + mark([s,0],true);
        const factors = r===s ? `${factor(r)}^2` : factor(r)+factor(s);
        const expanded = `x^2${term(-sum,'x')}${term(product)}`;
        result = [shift ? `P(x${term(-a)})=${factors}` : `P(x)=${factors}`, `=${expanded}`,
          shift ? tex`(-1,2)\to ${pair(r,s)}` : tex`r+s=${sum},\quad rs=${product}`];
        reason = shift ? T('Both roots move by h. The gap stays 3.','இரு மூலங்களும் h அளவு நகரும். இடைவெளி 3.')
          : r===s ? T('Double root at −1. The curve turns back.','−1 இரட்டை மூலம். வளைவு திரும்புகிறது.')
          : T('The dot stays at −1. The ring marks s.','புள்ளி −1 இல் நிலைக்கும். வளையம் s ஐக் குறிக்கும்.');
      }
    } else if (kind==='triangle') {
      const p = [2,0], end = [2+a,b];
      const direct = radical((a+2)**2+b*b), second = radical(a*a+b*b);
      drawing = line(origin,end,'direct') + vector(origin,p) + vector(p,end,'accent') + mark(end,true);
      result = [tex`|z+w|\le |z|+|w|`,tex`${direct}${!b && a>=0?'=':'<'}2+${second}`];
      reason = b ? T('The bent path is longer.','வளைந்த பாதை நீளமானது.')
        : a<0 ? T('Backtracking makes the path longer.','எதிர்த்திசையில் செல்வதால் பாதை நீள்கிறது.')
        : a ? T('Same direction gives equality.','ஒரே திசையில் சமம்.')
        : T('A zero step also gives equality.','ஓர் அடி பூச்சியமானாலும் சமம்.');
    } else {
      const p = [a,b], z = complex(a,b);
      drawing = line(origin,[a,0],'guide')+line([a,0],p,'guide')+vector(origin,p)+mark(p);
      result = [tex`z=${z}\ \longleftrightarrow\ ${pair(a,b)}`];
      reason = T('Read a across, then b vertically.','கிடைமட்டமாக a, செங்குத்தாக b.');
      if (kind==='length') {
        const n = a*a+b*b;
        result.push(tex`|z|=\sqrt{${a*a}+${b*b}}=${radical(n)}`);
        reason = T('Distance from zero is nonnegative.','ஆதியிலிருந்து தொலைவு எதிரற்றது.');
      }
      if (kind==='reflect' || kind==='conjugate' || kind==='arithmetic') {
        const reflect = kind!=='arithmetic';
        const [expr,x,y] = reflect ? [tex`\bar z`,a,-b] : [
          ['z+i',a,b+1],['z-i',a,b-1],['iz',-b,a],[tex`\dfrac{z}{i}`,b,-a]
        ][operation];
        drawing += vector(reflect || operation>=2 ? origin : p,[x,y],'accent') + mark([x,y],true);
        result.push(tex`${expr}=${complex(x,y)}`);
        reason = reflect ? T('The ring shows the reflection in the real axis.','வளையம் மெய் அச்சில் எதிரொளித்த புள்ளி.')
          : [T('Move up one unit.','ஓரலகு மேலே நகர்க.'),T('Move down one unit.','ஓரலகு கீழே நகர்க.'),
            T('Turn 90° anticlockwise.','கடிகார எதிர்த்திசையில் 90° திருப்புக.'),T('Turn 90° clockwise.','கடிகாரத் திசையில் 90° திருப்புக.')][operation];
      }
      if (kind==='conjugate') {
        // The dot and ring come from the same reflection as the Chapter 2 lab.
        result = [tex`z=${z},\quad \bar z=${complex(a,-b)}`,
          tex`P(x)=x^2${term(-2*a,'x')}${term(a*a+b*b)}`];
        reason = b ? T('The ring is the conjugate. The imaginary terms cancel in the product.',
          'வளையம் இணை மூலத்தைக் காட்டுகிறது. பெருக்கும்போது கற்பனை உறுப்புகள் நீங்குகின்றன.')
          : T('The points coincide. This product has a double root.',
            'புள்ளிகள் ஒன்றிணைகின்றன. இப்பெருக்கலில் இரட்டை மூலம் கிடைக்கிறது.');
      }
    }
    const grid = Array.from({length:15},(_,k)=>k-7).map(k=>
      line([k,-5],[k,5])+(Math.abs(k)<=5 ? line([-7,k],[7,k]) : '')).join('');
    const axes = '<path class="axes" d="M12 96H288M150 6V186"/>' +
      label(282,114,polynomial?'x':'Re') + label(polynomial ? 17 : 135,13,polynomial?'P(x)':'Im');
    const ticks = kind==='turn' || kind==='angles' ? '' : [-4,-2,0,2,4].map(x=>label(150+x*unit,187,String(x))).join('') +
      [-4,-2,2,4].map(y=>label(16,101-y*unit,String(y))).join('');
    return {drawing:`<svg viewBox="0 0 300 192" role="img"><g class="grid">${grid}</g>${axes}${drawing}${ticks}</svg>`,result,reason};
  }

  // Each prompt varies one relationship. A prediction removes the whole answer
  // (including the graph and MathML) while keeping inputs and the question.
  function instrument(route, kind) {
    const lesson = equationLesson(route,kind);
    const prompts = {
      inverse: T('Where is the inverse of the dot?', 'புள்ளியின் பெருக்கல் நேர்மாறு எங்கே?'),
      laws: T('Does reflecting first change the answer?', 'முதலில் பிரதிபலித்தால் விடை மாறுமா?'),
      axes: T('When does the reflection equal z or −z?', 'பிரதிபலிப்பு எப்போது z அல்லது −z ஆகும்?'),
      scale: T('How does the distance from zero change?', 'ஆதியிலிருந்து தொலைவு எப்படி மாறும்?'),
      angles: T('The dot starts at θ. Where will the ring land?', 'புள்ளியின் கோணம் θ. வளையம் எங்கே அமையும்?'),
      equal: T('Match the dot to the ring. Which parts must agree?', 'புள்ளியை வளையத்தில் பொருத்துக. எந்தப் பகுதிகள் சமமாக வேண்டும்?'),
      circle: T('Move the dot. Is it inside, on or outside the circle?', 'புள்ளியை நகர்த்துக. வட்டத்தின் உள்ளே, மீது அல்லது வெளியே உள்ளதா?'),
      turn: T('Where does the power of i land?','i இன் அடுக்கு எந்தப் புள்ளியைத் தரும்?'),
      point: T('Where is the point a + bi?','a + bi என்ற புள்ளி எங்கே?'),
      reflect: T('Which coordinate changes sign?','எந்த ஆயத்தின் குறி மாறும்?'),
      length: T('How far is a + bi from zero?','ஆதியிலிருந்து a + bi இன் தொலைவு என்ன?'),
      arithmetic: T('How does i move the point?','i ஆல் புள்ளி எவ்வாறு நகரும்?'),
      triangle: T('When is the direct path just as long?','நேர்ப் பாதையின் நீளம் எப்போது சமம்?'),
      conjugate: route.includes('/formulas/')
        ? T('Which monic real quadratic has these roots?', 'இம்மூலங்களைக் கொண்ட தலைஒற்றை மெய்க்கெழு இருபடி எது?')
        : T('Where is the conjugate for real coefficients?', 'மற்ற இணை மூலம் எங்கே அமையும்?'),
      signs: route.includes('/definitions/')
        ? T('Which signs change when you skip zeros?', 'பூச்சியங்களை நீக்கினால் எங்கு குறி மாறும்?')
        : route.includes('/formulas/')
          ? T('Predict positive and negative root counts.', 'மிகை, குறை மூலங்களின் எண்ணிக்கையைக் கணிக்கவும்.')
          : T('Do two changes guarantee two positive roots?', 'இரு குறி மாற்றங்கள் இரு மிகை மூலங்களை உறுதி செய்யுமா?'),
      factors: T('When do the roots coincide?','மூலங்கள் எப்போது ஒன்றாகும்?'),
      coefficients: T('How does s change the coefficients?','s மாறினால் கெழுக்கள் எப்படி மாறும்?'),
      discriminant: T('How many real zeros?','எத்தனை மெய்ப் பூச்சியங்கள்?'),
      shift: T('Where do the roots move?','மூலங்கள் எங்கே நகரும்?')
    };
    const fields = lesson?.fields || {
      angles: [['k',-6,6,1],['n',-3,3,2]],
      laws: [['a',-2,2,1],['b',-2,2,1]],
      scale: [['a',-2,2,2],['b',-2,2,0]],
      circle: [['a',-3,3,2],['b',-3,3,-2],['r',1,3,3]],
      equal: [['a',-3,3,2],['b',-3,3,-1]],
      turn: [['n',-16,16,route.includes('powers')?-1:1]],
      triangle: [['a',-3,3,1],['b',-3,3,2]],
      conjugate: [['a',-3,3,2],['b',-3,3,1]],
      signs: [['b',-3,3,-3],['c',-3,3,2]],
      factors: [['s',-3,3,2]], coefficients: [['s',-3,3,2]],
      discriminant: [['c',-4,4,-1]], shift: [['h',-2,2,1]]
    }[kind] || [['a',-3,3,2],['b',-3,3,-1]];
    const state = memory.get(route) || {values:fields.map(f=>f[3]), predict:false, operation:0};
    memory.set(route,state);
    const panel = disclosure(route+'/study',T('Explore','ஆராய்க'),'reference-panel');
    const box = el('div','','reference-study');
    box.dataset.studyKind = kind;
    const question = el('div',lesson?.prompt || prompts[kind],'study-prompt');
    const rule = lesson?.rule || {
      inverse: tex`z=a+bi,\quad z^{-1}=\frac{\bar z}{|z|^2}\ (z\ne0)`,
      laws: 'z=a+bi,\\quad w=1+i',
      axes: tex`z=a+bi,\quad \bar z=a-bi`,
      scale: 'z=1+i,\\quad w=a+bi',
      angles: tex`\theta=30^\circ k,\quad u=\operatorname{cis}\theta`,
      equal: 'z=a+bi,\\quad w=c+di',
      circle: 'z=a+bi,\\quad |z-z_0|=r',
      turn: tex`i^4=1,\quad n=4q+r,\quad 0\le r<4`,
      point: tex`a+bi\longleftrightarrow(a,b)`,
      length: tex`|z|^2=a^2+b^2`,
      reflect: tex`z=a+bi,\quad \bar z=a-bi`,
      arithmetic: 'z=a+bi',
      triangle: tex`z=2,\quad w=a+bi`,
      conjugate: tex`z=a+bi,\quad \bar z=a-bi`,
      signs: 'P(x)=x^2+bx+c',
      factors: 'P(x)=(x+1)(x-s)',
      coefficients: 'x^2-(r+s)x+rs,\\quad r=-1',
      discriminant: 'P(x)=x^2+c,\\quad D=-4c',
      shift: 'P(x)=(x+1)(x-2)'
    }[kind];
    const buttons = el('div','','study-actions');
    const predict = el('button'), reset = el('button',T('Reset','மீட்டமை'));
    predict.type = reset.type = 'button';
    buttons.append(predict,reset);
    const controls = fields.map(([name,min,max,initial],i)=>{
      const control = integerControl(name,name,min,max,initial);
      control.input.value = state.values[i];
      control.input.dispatchEvent(new Event('input'));
      control.input.oninput = () => {
        state.values[i] = control.input.valueAsNumber;
        update();
      };
      return control;
    });
    const operations = el('div','','study-actions');
    if (kind==='equal' || kind==='circle') {
      const title = kind==='equal' ? T('Target w','இலக்கு w') : T('Centre z₀','மையம் z₀');
      operations.setAttribute('role','group');
      operations.setAttribute('aria-label',title);
      operations.append(el('span',title));
      anchors.forEach(([x,y],i)=>{
        const button = el('button',complex(x,y));
        button.type = 'button';
        button.onclick = () => { state.operation=i; update(); };
        operations.append(button);
      });
    }
    const theorem = ['inverse','laws','axes','scale','angles'].includes(kind);
    const options = lesson?.options || {
      arithmetic: ['+ i','− i','× i','÷ i'],
      laws: ['z + w','zw'],
      scale: ['zw','z / w'],
      angles: ['(1) ūⁿ','(2) u⁻ⁿ','(3) ū⁻ⁿ','(4) (iū)ⁿ']
    }[kind];
    if (options) {
      for (const [i,sign] of options.entries()) {
        const button = el('button',sign);
        button.type = 'button';
        button.onclick = () => { state.operation=i; update(); };
        operations.append(button);
      }
    }
    const plot = el('div','','study-plot');
    const live = el('div','','study-result');
    live.setAttribute('aria-live','polite');
    live.setAttribute('aria-atomic','true');
    function update() {
      [...operations.querySelectorAll('button')].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===state.operation)));
      predict.textContent = state.predict ? T('Reveal','காண்க') : T('Predict','கணிக்க');
      predict.setAttribute('aria-expanded',String(!state.predict));
      if (state.predict) {
        plot.replaceChildren();
        live.replaceChildren(T('Try it on paper, then reveal whenever you like.','தாளில் முயன்று விரும்பும்போது விடையைக் காண்க.'));
      } else {
        const {drawing,result,reason} = plane(kind,state.values,state.operation);
        plot.innerHTML = drawing;
        plot.firstChild.setAttribute('aria-label',reason);
        live.replaceChildren(...result.map(x=>math(x)),el('div',reason));
        if (kind==='signs') {
          const key = el('div',T('Changes → possible counts','மாற்றங்கள் → சாத்திய எண்ணிக்கை'),'variation-key');
          live.insertBefore(key,live.lastChild);
          live.insertBefore(signTable(...state.values),live.lastChild);
        }
      }
      queueFormulaLayout();
    }
    predict.onclick = () => { state.predict=!state.predict; update(); };
    reset.onclick = () => {
      state.predict=false;
      state.operation=0;
      for (const {input} of controls) {
        input.value=input.dataset.initial;
        input.dispatchEvent(new Event('input'));
      }
    };
    box.append(question,math(rule),...controls.map(c=>c.row),operations,plot,live,buttons);
    if (kind==='equal' || kind==='circle') panel.classList.add('coordinate-lab');
    if (kind==='conjugate' || kind==='signs') panel.classList.add('root-lab');
    if (lesson) panel.classList.add('root-lab','equation-lab');
    if (theorem) panel.classList.add('theorem-lab');
    panel.append(box);
    const support = {
      'eq-polynomial': [T('Read the bars from the highest power. Set a to zero, then b too.',
        'பெரிய அடுக்கிலிருந்து தொடங்குக. முதலில் a ஐயும் பிறகு b ஐயும் பூச்சியமாக்குக.'),'a=b=0\\implies P(x)=1'],
      'eq-coefficients': [T('The dashed line is the original line divided by a. Look for their shared zero.',
        'கோடிட்ட கோடு a ஆல் வகுத்த பின் கிடைக்கும். இரண்டும் x அச்சை எங்கு வெட்டுகின்றன?'),tex`2x-1=0\iff x-\tfrac12=0`],
      'eq-complete': [T('Factor one copy first. Each extra copy repeats both roots.',
        'முதலில் ஒரு காரணியைப் பிரிக்கவும். ஒவ்வொரு கூடுதல் காரணியும் இரு மூலங்களையும் மீண்டும் தரும்.'),'x^2+1=(x-i)(x+i)'],
      'eq-surds': [T('Find the nearest perfect squares on either side of q. Compare 8 with 9.',
        'q இன் இருபுறமும் உள்ள அருகிலுள்ள முழு வர்க்கங்களைக் காண்க. 8 ஐ 9 உடன் ஒப்பிடுக.'),'2^2<8<3^2'],
      'eq-surd': [T('For rational coefficients the rational and irrational parts must vanish separately. Compare q = 2 and 4.',
        'விகிதமுறு கெழுக்களுக்கு விகிதமுறு, விகிதமுறாப் பகுதிகள் தனித்தனியே பூச்சியமாக வேண்டும். q = 2, 4 ஐ ஒப்பிடுக.'),tex`(x-p)^2-q=0`],
      'eq-radicals': [T('Square once to isolate the product. Test whether q and 2q are squares before applying the theorem.',
        'பெருக்கலைத் தனிப்படுத்த ஒருமுறை வர்க்கப்படுத்துக. q, 2q முழு வர்க்கங்களா எனச் சோதிக்கவும்.'),tex`x^2-2-q=\pm2\sqrt{2q}`],
      'eq-structure': [T('Replace each square by y. Try a negative value, zero and 4.',
        'ஒவ்வொரு வர்க்கத்தையும் y என மாற்றுக. a க்கு எதிர்ம எண், பூச்சியம், 4 ஆகியவற்றை முயல்க.'),tex`y=x^2\ge0`],
      'eq-geometry': [T('Compare the distance of the line from the centre with the radius.',
        'மையத்திலிருந்து கோட்டின் தொலைவை ஆரத்துடன் ஒப்பிடுக.'),tex`|c|=R\implies x=0`],
      'eq-progressions': [T('Read the roots from left to right. For HP take reciprocals before comparing gaps.',
        'இடமிருந்து வலமாக மூலங்களைப் படிக்கவும். இசைத் தொடரில் தலைகீழ்களின் வித்தியாசங்களை ஒப்பிடுக.'),tex`\mathrm{AP}:\ m-r=s-m`],
      'eq-rational': [T('Reduce first. Test each candidate by substitution. The large ring marks your fraction.',
        'முதலில் சுருக்குக. பின் பிரதியிட்டுச் சோதிக்கவும். பெரிய வளையம் உங்கள் பின்னத்தைக் குறிக்கும்.'),tex`p\mid 3,\quad q\mid 2`],
      'eq-reciprocal': [T('Compare the bars from the two ends. For Type II multiply Q by x − 1.',
        'இரு முனைகளிலிருந்து பட்டைகளை ஒப்பிடுக. வகை II க்கு Q ஐ x − 1 ஆல் பெருக்குக.'),tex`Q(k)=Q(1/k)=0`],
      'eq-constraints': [T('Cosine is the horizontal coordinate on the unit circle. Count the intersections.',
        'அலகு வட்டத்தில் கிடைமட்ட ஆயமே கோசைன் மதிப்பு. வெட்டுப்புள்ளிகளை எண்ணுக.'),tex`-1\le\cos x\le1`],
      inverse: [T('Reflect in the real axis, then divide both coordinates by the squared length. Try a = b = 0.',
        'மெய் அச்சில் பிரதிபலித்து இரு ஆயங்களையும் நீளத்தின் வர்க்கத்தால் வகுக்கவும். a = b = 0 என முயல்க.'),tex`(1+i)^{-1}=\frac{1-i}{2}`],
      laws: [T('The dot is the sum or product. Its reflection is the ring. Check by conjugating each number first.',
        'புள்ளி கூடுதல் அல்லது பெருக்கற்பலன். வளையம் அதன் பிரதிபலிப்பு. முதலில் தனித்தனியே இணைக் கலப்பெண்களைக் கண்டு சரிபார்க்கவும்.'),tex`\overline{1+i}=1-i`],
      axes: [T('The ring changes only the sign of b. Negating z changes both signs. Try zero.',
        'வளையத்தில் b இன் குறி மட்டும் மாறும். −z இல் இரு குறிகளும் மாறும். பூச்சியத்தை முயல்க.'),tex`-z=-a-bi`],
      scale: [T('The dot is z. The ring is the product or quotient. Try w = i and then w = 0.',
        'புள்ளி z. வளையம் பெருக்கற்பலன் அல்லது ஈவு. w = i, பின்னர் w = 0 என முயல்க.'),tex`|1+i|=\sqrt{2}`],
      angles: [T('cis means cosine plus i times sine. In (4) interchange sine and cosine before taking the power.',
        'cis என்பது கோசைனுடன் சைனின் i மடங்கைக் கூட்டுவது. (4) இல் அடுக்கேற்றுமுன் சைன், கோசைனை இடமாற்றுக.'),tex`\sin\theta+i\cos\theta=i\bar u`],
      equal: [T('The ring marks w = c + di. Match a to c horizontally, then b to d vertically.',
        'வளையம் w = c + di ஐக் குறிக்கும். கிடைமட்டத்தில் a ஐ c உடனும் செங்குத்தாக b ஐ d உடனும் பொருத்துக.'),tex`2-i\ne 2+i`],
      circle: [T('The ring marks the centre. Count horizontal and vertical steps from it. Use Pythagoras to find the distance.',
        'வளையம் மையத்தைக் குறிக்கும். அங்கிருந்து கிடைமட்ட, செங்குத்து நகர்வுகளைக் கொண்டு பிதாகரஸ் தேற்றத்தால் தொலைவைக் காண்க.'),tex`|z-(2+i)|=\sqrt{(a-2)^2+(b-1)^2}`],
      turn: [T('One step back divides by i. Check by multiplying back.', 'ஓரடி பின்னே செல்ல i ஆல் வகுக்கவும். மீண்டும் பெருக்கிச் சரிபார்க்கவும்.'),tex`i(-i)=-i^2=1`],
      arithmetic: [T('Multiplication by i swaps the coordinates and reverses the sign of the new real part.', 'i ஆல் பெருக்கினால் ஆயங்கள் இடம் மாறும். புதிய மெய்ப் பகுதியின் குறி மாறும்.'),tex`i(a+bi)=-b+ai`],
      triangle: [T('Make b zero. Compare positive, negative and zero values of a. The ring marks the end of the second step.', 'b ஐப் பூச்சியமாக்கி a இன் மிகை, குறை, பூச்சிய மதிப்புகளை ஒப்பிடுக. வளையம் இரண்டாம் அடியின் முடிவு.'),tex`|2+a|\le 2+|a|`],
      conjugate: [T('Move b towards zero. The two factors are x − z and x − z̄. Their product is a difference of squares.',
        'b ஐப் பூச்சியத்தை நோக்கி நகர்த்துக. x − z, x − z̄ ஆகிய காரணிகளின் பெருக்கற்பலன் இரு வர்க்கங்களின் வேறுபாடு.'),
        tex`(x-a)^2-(bi)^2=(x-a)^2+b^2`],
      signs: [T('Read P(x) for positive roots and P(−x) for negative roots. Skip zero coefficients. Subtract pairs from each count of changes until the next result would be negative.',
        'மிகை மூலங்களுக்கு P(x), குறை மூலங்களுக்கு P(−x) பயன்படுத்துக. பூச்சியக் கெழுக்களைத் தவிர்க்கவும். குறி மாற்றங்களின் எண்ணிக்கையிலிருந்து 2 வீதம் கழித்து எதிர்ம மதிப்புக்கு முன் நிறுத்துக.'),
        tex`D=b^2-4c`],
      factors: [T('Set s to −1. Two copies of one factor give just one distinct root.', 's க்கு −1 இடுக. ஒரே காரணி இருமுறை வந்தாலும் ஒரே ஒரு வேறுபட்ட மூலம் கிடைக்கும்.'),tex`(x+1)(x+1)=(x+1)^2`],
      coefficients: [T('Multiply the brackets. Combine the two linear terms before reading the coefficient.', 'அடைப்புக்குறிகளைப் பெருக்கி நேரிய உறுப்புகளைச் சேர்த்த பின் கெழுவைக் காண்க.'),tex`-sx-rx=-(r+s)x`],
      discriminant: [T('Only c changes. The vertex moves through the axis when c reaches zero.', 'c மட்டுமே மாறும். c பூச்சியமாகும்போது உச்சிப்புள்ளி அச்சில் அமையும்.'),tex`D=0^2-4(1)c=-4c`],
      shift: [T('The dashed curve is the original. To recover the old input, subtract the shift.', 'கோடிட்ட வளைவு தொடக்க வரைபடம். பழைய உள்ளீட்டைப் பெற நகர்வைக் கழிக்கவும்.'),tex`x-h=r\iff x=r+h`]
    }[kind];
    if (support) {
      const step = disclosure(route+'/support',T('Need a starting point?','எப்படித் தொடங்குவது?'));
      step.className = 'reference-step';
      step.append(el('p',support[0]),math(support[1]));
      panel.append(step);
    }
    update();
    return panel;
  }

  // Optional original paper tasks. Hints stay independent of the answer.
  function practice(id) {
    const tasks = {
      inverse: [T('Find the inverse and check the product.','பெருக்கல் நேர்மாறைக் கண்டு சரிபார்க்கவும்.'),'z=2-i',
        T('Use the conjugate and the squared length.','இணைக் கலப்பெண்ணையும் நீளத்தின் வர்க்கத்தையும் பயன்படுத்துக.'),
        tex`z^{-1}=\frac{2+i}{5},\quad zz^{-1}=1`],
      laws: [T('Find the conjugate of the product.','பெருக்கற்பலனின் இணைக் கலப்பெண்ணைக் காண்க.'),'z=1+2i,\\quad w=i',
        T('Conjugate both factors first.','முதலில் இரு காரணிகளின் இணைக் கலப்பெண்களைக் காண்க.'),
        tex`(1-2i)(-i)=-2-i`],
      axes: [T('Which real x makes this true?', 'எந்த மெய்யெண் x இதை நிறைவு செய்யும்?'),tex`z=x+3i,\quad \bar z=-z`,
        T('Compare the real parts.','மெய்ப் பகுதிகளை ஒப்பிடுக.'),tex`x=-x\iff x=0`],
      scale: [T('Find the modulus of the quotient.','ஈவின் மட்டு மதிப்பைக் காண்க.'),tex`z=3+4i,\quad w=2i`,
        T('Divide the lengths, not the coordinates.','நீளங்களை வகுக்கவும்.'),tex`|z/w|=5/2`],
      angles: [T('Find the direction after cubing.','மூன்றாம் அடுக்கின் திசையைக் காண்க.'),tex`(\sin 30^\circ+i\cos 30^\circ)^3`,
        T('The starting angle is 90° − 30°.','தொடக்கக் கோணம் 90° − 30°.'),tex`\operatorname{cis}(3\cdot60^\circ)=-1`],
      equal: [
        T('Find the real numbers x and y.','மெய் எண்கள் x, y ஐக் காண்க.'),tex`(x+1)+(2y)i=3-4i`,
        T('Match the coefficients of i, including the minus sign.','குறை குறியையும் சேர்த்து i இன் கெழுக்களைச் சமப்படுத்துக.'),
        tex`x=3-1=2,\quad y=-4/2=-2`],
      circle: [
        T('Does the point lie on this circle?','இப்புள்ளி வட்டத்தின் மீது உள்ளதா?'),tex`z=2+4i,\quad |z-(2+i)|=3`,
        T('Subtract the centre before measuring.','தொலைவைக் காணும் முன் மையத்தின் கலப்பெண்ணைக் கழிக்கவும்.'),
        tex`|(2+4i)-(2+i)|=|3i|=3`],
      turn: [
        T('Find the power without the circle.','வட்டமின்றி மதிப்பைக் காண்க.'),'i^{-11}',
        T('Use a nonnegative remainder. Dividing by i reverses the turn.','எதிரற்ற மீதியைப் பயன்படுத்துக. i ஆல் வகுத்தால் சுழற்சித் திசை மாறும்.'),
        tex`-11=4(-3)+1,\quad i^{-11}=i`],
      point: [
        T('Find the two real coordinates.','இரு மெய் ஆயங்களையும் காண்க.'),'z=-5-4i',
        T('The imaginary part is the real coefficient of i.','i இன் மெய்க் கெழுவே கற்பனைப் பகுதி.'),
        tex`(\Re z,\Im z)=(-5,-4)`],
      reflect: [
        T('When do reflection and negation agree?','இணைக் கலப்பெண்ணும் எதிரெண்ணும் எப்போது சமம்?'),'\\bar z=-z',
        T('Compare the real parts first.','முதலில் மெய்ப் பகுதிகளை ஒப்பிடுக.'),
        tex`a=-a\iff a=0,\quad b\in\mathbb R`],
      length: [
        T('Find the distance to zero.','ஆதியிலிருந்து தொலைவைக் காண்க.'),'z=-5+12i',
        T('The sum of squares gives the squared distance.','வர்க்கங்களின் கூடுதல் தொலைவின் வர்க்கம்.'),
        tex`|z|=\sqrt{25+144}=13`],
      arithmetic: [
        T('Divide and check by multiplying back.','வகுத்து, மீண்டும் பெருக்கிச் சரிபார்க்கவும்.'),tex`\dfrac{4-5i}{i}`,
        T('The reciprocal of i is −i.','i இன் பெருக்கல் நேர்மாறு −i.'),
        tex`\dfrac{4-5i}{i}=-5-4i`],
      triangle: [
        T('Are both bounds equalities?','இரு எல்லைகளிலும் சமம் வருமா?'),'z=3i,\\quad w=-2i',
        T('Opposite directions give the lower bound. If either vector is zero, both bounds agree.','எதிர்த்திசைகளில் கீழ் எல்லை கிடைக்கும். ஏதேனும் ஒரு திசையன் பூச்சியமானால் இரு எல்லைகளும் சமம்.'),
        tex`|3-2|=|3i-2i|=1<5`],
      factors: [
        T('Find each root and its multiplicity.','ஒவ்வொரு மூலத்தையும் அதன் மடங்கெண்ணையும் காண்க.'),'P(x)=(x-4)^3(x+2)',
        T('Count copies of each factor. Even multiplicity turns back. Odd multiplicity crosses.','ஒவ்வொரு காரணியும் எத்தனை முறை வருகிறது என எண்ணுக. இரட்டை மடங்கெண்ணில் வளைவு திரும்பும். ஒற்றை மடங்கெண்ணில் கடக்கும்.'),
        tex`r=4,\ m=3;\quad r=-2,\ m=1`],
      coefficients: [
        T('Recover both roots. Check by expansion.','இரு மூலங்களையும் கண்டு விரித்துச் சரிபார்க்கவும்.'),'x^2+7x+10=0',
        T('The sum is −7. A positive product means equal signs here.','கூடுதல் −7. பெருக்கற்பலன் மிகை என்பதால் இரண்டுக்கும் ஒரே குறி.'),
        tex`(x+2)(x+5)=0\implies x=-2,-5`],
      discriminant: [
        T('Predict the real intersections, then solve.','மெய் வெட்டுப்புள்ளிகளைக் கணித்துத் தீர்க்கவும்.'),'x^2-4x+5=0',
        T('Complete the square. A graph can miss nonreal roots.','முழு வர்க்கமாக்குக. மெய்யற்ற மூலங்கள் மெய் வரைபடத்தில் தெரியாது.'),
        tex`(x-2)^2=-1\implies x=2\pm i`],
      shift: [
        T('Shift both roots three units left.','இரு மூலங்களையும் மூன்று அலகுகள் இடப்புறம் நகர்த்துக.'),'P(x)=x(x-4)',
        T('To move left, add 3 inside the argument.','இடப்புறம் நகர்த்த x உடன் 3 ஐக் கூட்டுக.'),
        tex`P(x+3)=(x+3)(x-1)`],
      complete: [
        T('Count distinct roots and then count with multiplicity.','வெவ்வேறு மூலங்களையும் மடங்கெண்களுடன் மூலங்களையும் எண்ணுக.'),'(x^2+1)^3=0',
        T('Factor over the complex numbers first.','முதலில் கலப்பெண்களில் காரணிப்படுத்துக.'),
        tex`(x-i)^3(x+i)^3=0,\quad 3+3=6`],
      rational: [
        T('Is this candidate a root?','இந்த மதிப்பு ஒரு மூலமா?'),'P(x)=2x^2+x-3,\\quad x=-1',
        T('Divisibility suggests candidates. Substitution decides.','வகுபடும் தன்மை வாய்ப்புகளைத் தரும். பிரதியிட்டு முடிவு செய்க.'),
        tex`P(-1)=2-1-3=-2\ne0`],
      signs: [
        T('Do two changes force two positive roots?','இரு குறி மாற்றங்கள் இருந்தால் இரு மிகை மூலங்கள் கட்டாயமா?'),'x^2-4x+8=0',
        T('Sign changes give an upper bound. Check the discriminant.','குறி மாற்றங்கள் மேல் எல்லையைத் தரும். D ஐச் சரிபார்க்கவும்.'),
        tex`D=16-32=-16<0`],
      conjugate: [
        T('Build a monic real quadratic with this root.','இம்மூலம் கொண்ட தலைஒற்றை மெய்க்கெழு இருபடிக் கோவையை அமைக்கவும்.'),'r=1+3i',
        T('Real coefficients require the conjugate root too.','மெய்க் கெழுக்களுக்கு இணைக் கலப்பெண்ணும் மூலமாகும்.'),
        tex`(x-1)^2+9=x^2-2x+10`],
      reciprocal: [
        T('Find the other root.','மற்ற மூலத்தைக் காண்க.'),'3x^2-10x+3=0,\\quad r=3',
        T('Check the product of the two roots.','இரு மூலங்களின் பெருக்கற்பலனைச் சரிபார்க்கவும்.'),
        tex`rs=1,\quad s=\dfrac13`]
    };
    return tasks[id];
  }

  function rootCheck(route) {
    const [question,example,answer,related] = {
      'definitions/polynomial': [
        T('What happens when the leading terms cancel?', 'தலைமை உறுப்புகள் நீங்கினால் படி என்ன?'),
        tex`x^3+2x-x^3=2x`,
        T('Combine like powers first. The cubic coefficient becomes zero, so the highest remaining power is 1.',
          'ஒத்த உறுப்புகளை முதலில் சேர்க்கவும். முப்படி உறுப்பின் கெழு பூச்சியம். எஞ்சிய மிகப்பெரிய அடுக்கு 1.'), 'definitions/coefficients'],
      'definitions/multiplicity': [
        T('Does a triple root give three different points?', 'மும்மடங்கு மூலம் மூன்று வெவ்வேறு புள்ளிகளைத் தருமா?'),
        tex`P(x)=(x-2)^3`,
        T('All three factors vanish at 2. The graph crosses the axis at just one point because the exponent is odd.',
          'மூன்று காரணிகளும் 2 இல் பூச்சியமாகின்றன. அடுக்கு ஒற்றை எண் என்பதால் வரைபடம் ஒரே புள்ளியில் அச்சைக் கடக்கிறது.'), 'formulas/complete'],
      'definitions/coefficients': [
        T('Can an integer polynomial have a fractional root?', 'முழு எண் கெழுக்களுள்ள கோவைக்குப் பின்னம் மூலமாகுமா?'),
        tex`3x+2=0\implies x=-\tfrac23`,
        T('Yes. Dividing through by 3 gives a monic equation with the same root. Its constant term is now 2/3.',
          'ஆம். 3 ஆல் வகுத்தால் தலைமைக் கெழு 1 ஆகிறது. மூலம் மாறாது. புதிய மாறிலி உறுப்பு 2/3.'), 'theorems/rational'],
      'definitions/surds': [
        T('Is every expression with a square root irrational?', 'வர்க்கமூலம் உள்ள எல்லாக் கோவைகளும் விகிதமுறாதவையா?'),
        tex`\sqrt{8}-2\sqrt{2}=0`,
        T('Factor 8 as 4 times 2. The two equal surds cancel, leaving a rational number.',
          '8 ஐ 4 மற்றும் 2 இன் பெருக்கலாக எழுதுக. சமமான இரு கரணிகள் நீங்கி விகிதமுறு எண்ணான பூச்சியம் கிடைக்கும்.'), 'formulas/surd'],
      'definitions/reciprocal': [
        T('Can a missing term break the symmetry?', 'விடுபட்ட உறுப்பு சமச்சீரைக் கெடுக்குமா?'),
        tex`x^3+2x+1\;\to\;(1,0,2,1)`,
        T('Include the zero for the square term. The outside pair matches but the inside pair differs, so neither type applies.',
          'இருபடி உறுப்புக்குப் பூச்சியம் இடுக. வெளி இணை சமம். உள் இணை சமமல்ல. எனவே இரு வகைகளிலும் இது அடங்காது.'), 'formulas/reciprocal'],
      'formulas/multiplicity': [
        T('How do you know when to stop dividing?', 'எப்போது வகுப்பதை நிறுத்துவது?'),
        tex`P(x)=(x+1)^2(x+3)`,
        T('After two divisions by x + 1 the quotient is x + 3. At −1 it equals 2, so a third division would leave a remainder.',
          'x + 1 ஆல் இருமுறை வகுத்தால் ஈவு x + 3. அதன் மதிப்பு −1 இல் 2. மூன்றாம் முறை வகுத்தால் மீதி உண்டு.'), 'theorems/multiplicity'],
      'formulas/vieta': [
        T('Can you form the equation without finding the roots?', 'மூலங்களைக் காணாமல் சமன்பாட்டை அமைக்க முடியுமா?'),
        tex`x^2-5x+6=0`,
        T('For sum 5 and product 6, negate the sum to get the linear coefficient. The product gives the constant in the monic quadratic.',
          'கூடுதல் 5, பெருக்கற்பலன் 6 என்க. தலைமைக் கெழு 1 எனில் நேரிய உறுப்பின் கெழு −5. மாறிலி உறுப்பு 6.'), 'formulas/transform'],
      'formulas/discriminant': [
        T('Can the constant alone change the root type?', 'மாறிலி உறுப்பு மட்டும் மாறினால் மூலங்களின் தன்மை மாறுமா?'),
        tex`x^2-4x+c=0,\quad D=16-4c`,
        T('For c equal to 3, 4 and 5, the discriminants are 4, 0 and −4. The two real roots meet at 2 and then become nonreal.',
          'c இன் மதிப்புகள் 3, 4, 5 எனில் பண்புகாட்டிகள் 4, 0, −4. இரு மெய் மூலங்கள் 2 இல் ஒன்றாகிப் பின் மெய்யற்றவையாகின்றன.'), 'formulas/conjugate'],
      'formulas/complete': [
        T('Where are the three roots if only one is real?', 'ஒரே மெய் மூலம் எனில் மீதி இரு மூலங்கள் எவை?'),
        tex`x^3+x=x(x-i)(x+i)`,
        T('The factor x gives 0. The other two factors give i and −i. Only 0 lies on the real axis.',
          'x என்ற காரணி 0 ஐத் தரும். மற்ற இரு காரணிகள் i, −i ஐத் தரும். 0 மட்டுமே மெய் அச்சில் உள்ளது.'), 'theorems/conjugate'],
      'formulas/transform': [
        T('Why subtract 3 to move roots to the right?', 'மூலங்களை வலப்புறம் நகர்த்த ஏன் 3 ஐக் கழிக்கிறோம்?'),
        tex`y=x+3\implies x=y-3`,
        T('Recover the old input before evaluating P. If P vanishes at 2, then P(y − 3) vanishes at 5 because 5 − 3 = 2.',
          'P இல் பழைய மதிப்பைப் பிரதியிட வேண்டும். P இன் மூலம் 2 எனில் P(y − 3) இன் மூலம் 5. ஏனெனில் 5 − 3 = 2.'), 'formulas/vieta'],
      'formulas/surd': [
        T('Which equation has roots 3 ± √5?', '3 ± √5 ஐ மூலங்களாகக் கொண்ட சமன்பாடு எது?'),
        tex`(x-3)^2=5\iff x^2-6x+4=0`,
        T('Subtract 3 before squaring. Expanding gives constant term 9 − 5 = 4. Substituting either sign gives the same square.',
          'வர்க்கப்படுத்தும் முன் 3 ஐக் கழிக்கவும். விரித்தால் மாறிலி உறுப்பு 9 − 5 = 4. இரு குறிகளுக்கும் ஒரே வர்க்கம் கிடைக்கும்.'), 'theorems/surd'],
      'formulas/radicals': [
        T('Why does squaring once leave a radical?', 'ஒருமுறை வர்க்கப்படுத்தியும் கரணி எஞ்சுவது ஏன்?'),
        tex`(\sqrt2+\sqrt3)^2=5+2\sqrt6`,
        T('The cross term is twice the product. Subtract 5 and square again to get 24. Check the signs in the original expression.',
          'குறுக்கு உறுப்பு பெருக்கற்பலனின் இருமடங்கு. 5 ஐக் கழித்து மீண்டும் வர்க்கப்படுத்தினால் 24 கிடைக்கும். தொடக்கக் கோவையில் குறிகளைச் சரிபார்க்கவும்.'), 'theorems/radicals'],
      'formulas/structure': [
        T('How can you spot a useful pairing?', 'எந்தக் காரணிகளை இணைப்பது?'),
        tex`(x-1)(x-4)=x^2-5x+4`,
        T('Pair 1 with 4 and 2 with 3. Both sums are 5, so both products contain the same quadratic part. Only the constants differ.',
          '1, 4 மற்றும் 2, 3 என இணைக்கவும். இரு கூடுதல்களும் 5. இரு பெருக்கல்களிலும் இருபடி, நேரிய உறுப்புகள் ஒரே மாதிரி. மாறிலிகள் மட்டும் வேறு.'), 'formulas/vieta'],
      'formulas/geometry': [
        T('Does a double root mean two intersections?', 'இரட்டை மூலம் என்றால் இரண்டு வெட்டுப்புள்ளிகளா?'),
        tex`x^2+5^2=25\implies x^2=0`,
        T('The line y = 5 touches the circle at (0, 5). Both copies of the root give the same point.',
          'y = 5 என்ற கோடு வட்டத்தை (0, 5) இல் தொடுகிறது. மூலத்தின் இரு பிரதிகளும் ஒரே புள்ளியைத் தருகின்றன.'), 'formulas/discriminant'],
      'formulas/progressions': [
        T('How do you check a harmonic progression?', 'இசைத் தொடரை எப்படிச் சரிபார்ப்பது?'),
        tex`\tfrac12,\ \tfrac13,\ \tfrac16`,
        T('These are the reciprocals of 2, 3 and 6. Each step subtracts 1/6, so the reciprocals form an arithmetic progression.',
          'இவை 2, 3, 6 இன் தலைகீழ்கள். ஒவ்வொரு படியிலும் 1/6 குறைகிறது. எனவே தலைகீழ்கள் கூட்டுத் தொடரில் உள்ளன.'), 'formulas/vieta'],
      'formulas/rational': [
        T('Why test both signs of a fraction?', 'பின்னத்தின் இரு குறிகளையும் ஏன் சோதிக்க வேண்டும்?'),
        tex`P(x)=2x+3,\quad P(-\tfrac32)=0`,
        T('Both 3 and −3 divide the constant, and 2 divides the leading coefficient. The positive candidate gives 6, so only the negative one works.',
          '3, −3 இரண்டும் மாறிலி உறுப்பை வகுக்கும். 2 தலைமைக் கெழுவை வகுக்கும். மிகை மதிப்பைப் பிரதியிட்டால் 6 கிடைக்கும். குறை மதிப்பே மூலம்.'), 'theorems/rational'],
      'formulas/reciprocal': [
        T('How do you express the sum of squares in terms of y?', 'வர்க்கங்களின் கூட்டலை y ஆல் எப்படி எழுதுவது?'),
        tex`x^2+x^{-2}=y^2-2`,
        T('Square y = x + 1/x. The cross term is 2 because x times its reciprocal is 1. Subtract that 2.',
          'y = x + 1/x ஐ வர்க்கப்படுத்துக. x மற்றும் அதன் தலைகீழின் பெருக்கற்பலன் 1 என்பதால் குறுக்கு உறுப்பு 2. அதை நீக்குக.'), 'theorems/reciprocal'],
      'formulas/constraints': [
        T('Why keep only one angle at the endpoint?', 'எல்லை மதிப்பில் ஒரே கோணத்தை ஏன் எடுக்க வேண்டும்?'),
        tex`\cos x=1,\quad 0\le x<2\pi`,
        T('The angles 0 and 2π give the same cosine. The interval includes 0 and excludes 2π, so only 0 remains.',
          '0, 2π இரண்டிற்கும் ஒரே கோசைன் மதிப்பு. இடைவெளியில் 0 உண்டு. 2π இல்லை. எனவே 0 மட்டுமே தீர்வு.'), 'formulas/structure'],
      'theorems/multiplicity': [
        T('Why does the remainder equal P(r)?', 'மீதி ஏன் P(r) ஆகும்?'),
        tex`P(r)=(r-r)S(r)+R=R`,
        T('The divisor is linear, so the remainder is constant. Setting x equal to r removes the entire quotient term.',
          'வகுப்பான் நேரிய கோவை. எனவே மீதி ஒரு மாறிலி. x க்கு r இடும்போது ஈவைக் கொண்ட உறுப்பு முழுவதும் நீங்கும்.'), 'definitions/multiplicity'],
      'theorems/vieta': [
        T('Why does the pair sum carry a plus sign?', 'விரிவில் இரட்டைப் பெருக்கல்களின் கூடுதலுக்கு மிகைக் குறி ஏன்?'),
        tex`(-\alpha)(-\beta)x=\alpha\beta x`,
        T('In a monic cubic, choose a root term from two brackets and x from the third. Two minus signs cancel. The products themselves can still be negative.',
          'தலைமைக் கெழு 1 உள்ள முப்படியில் இரு அடைப்புகளிலிருந்து மூல உறுப்புகளையும் மூன்றாவதிலிருந்து x ஐயும் எடுக்கவும். இரு குறைக் குறிகள் நீங்கும். பெருக்கற்பலன் குறையாகவும் இருக்கலாம்.'), 'formulas/vieta'],
      'theorems/discriminant': [
        T('Why is completing the square reversible?', 'முழு வர்க்கமாக்குவதை ஏன் பின்னோக்கிச் செய்யலாம்?'),
        tex`4aP(x)=(2ax+b)^2-D`,
        T('Multiplying by 4a leaves the zeros unchanged because a is nonzero. Expanding the right side recovers the original quadratic multiplied by 4a.',
          'a பூச்சியமல்ல. எனவே 4a ஆல் பெருக்கினாலும் மூலங்கள் மாறாது. வலப்பக்கத்தை விரித்தால் தொடக்க இருபடிக் கோவையின் 4a மடங்கு கிடைக்கும்.'), 'formulas/discriminant'],
      'theorems/complete': [
        T('How does one zero lead to the full count?', 'ஒரு மூலத்திலிருந்து எல்லா மூலங்களையும் எப்படி எண்ணுவது?'),
        tex`P(x)=(x-r)Q(x)`,
        T('Division removes exactly one degree. Apply existence again to each nonconstant quotient, even when the same root returns. After n divisions a nonzero constant remains.',
          'ஒவ்வொரு வகுத்தலிலும் படி ஒன்று குறையும். ஒரே மூலம் மீண்டும் கிடைத்தாலும் மாறிலியல்லாத ஒவ்வோர் ஈவிற்கும் தேற்றத்தைப் பயன்படுத்துக. n வகுத்தல்களுக்குப் பின் பூச்சியமற்ற மாறிலி எஞ்சும்.'), 'definitions/multiplicity'],
      'theorems/surd': [
        T('What goes wrong when q is a square?', 'q முழு வர்க்கமெனில் எந்தப் படி தவறும்?'),
        tex`2-\sqrt4=0,\quad 2+\sqrt4=4`,
        T('When the radical is rational, the two terms can cancel without either being zero. Reversing the sign need no longer preserve zero.',
          'கரணி விகிதமுறு எண்ணாகும்போது பூச்சியமற்ற இரு உறுப்புகளின் கூடுதல் பூச்சியமாகலாம். குறியை மாற்றினால் பூச்சியம் கிடைக்க வேண்டியதில்லை.'), 'definitions/surds'],
      'theorems/radicals': [
        T('Why must the ratio be irrational?', 'விகிதமும் ஏன் விகிதமுறாததாக இருக்க வேண்டும்?'),
        tex`\sqrt2+\sqrt8=3\sqrt2`,
        T('The sum solves x² − 18 = 0. Reversing just the second sign gives −√2, whose square is 2. The two radicals are rational multiples here.',
          'கூடுதல் x² − 18 = 0 இன் மூலம். இரண்டாம் குறியை மட்டும் மாற்றினால் −√2 கிடைக்கும். அதன் வர்க்கம் 2. இங்கு இரண்டாம் கரணி முதலாவதன் இருமடங்கு.'), 'formulas/surd'],
      'theorems/rational': [
        T('Why reduce the fraction before testing?', 'சோதனைக்கு முன் பின்னத்தை ஏன் சுருக்க வேண்டும்?'),
        tex`\tfrac46=\tfrac23,\quad 3x-2=0`,
        T('The root 4/6 looks impossible because 6 does not divide 3. After cancelling 2 the denominator is 3 and the numerator divides 2.',
          '6 ஆனது 3 ஐ வகுக்காது என்பதால் 4/6 தவறெனத் தோன்றும். 2 ஆல் சுருக்கினால் பகுதி 3. தொகுதி 2 ஆனது மாறிலி உறுப்பை வகுக்கும்.'), 'definitions/coefficients'],
      'theorems/reciprocal': [
        T('Why is 1 always a Type II root?', 'வகை II இல் 1 எப்போதும் மூலமாவது ஏன்?'),
        tex`P(1)=-P(1)\implies 2P(1)=0`,
        T('At 1 the reciprocal is also 1. Reversal must negate the value, so the value has to be zero. Thus x − 1 is a factor.',
          '1 இன் தலைகீழும் 1. தலைகீழாக்கும்போது மதிப்பின் குறி மாற வேண்டும். எனவே மதிப்பு பூச்சியம். ஆகவே x − 1 ஒரு காரணி.'), 'theorems/multiplicity'],
      'formulas/conjugate': [
        T('Why is the constant term positive here?', 'இங்கு மாறிலி உறுப்பு ஏன் மிகை?'),
        tex`(2+i)(2-i)=4-i^2=5`,
        T('The constant is the product of the roots. It equals the squared distance from zero.',
          'மாறிலி உறுப்பு மூலங்களின் பெருக்கற்பலன். இது ஆதியிலிருந்து உள்ள தொலைவின் வர்க்கம்.'), 'formulas/vieta'],
      'theorems/conjugate': [
        T('What if a coefficient is nonreal?', 'ஒரு கெழு மெய்யெண் இல்லையெனில் என்ன ஆகும்?'),
        tex`P(x)=x-i,\quad P(-i)=-2i`,
        T('Here i is a root but −i is not. Real coefficients ensure conjugation leaves every coefficient unchanged.',
          'இங்கு i ஒரு மூலம். ஆனால் −i மூலமல்ல. மெய்க் கெழுக்களின் இணை அவற்றையே தரும்.'), 'theorems/complete'],
      'definitions/signs': [
        T('How do we handle a missing term?', 'விடுபட்ட உறுப்பை எவ்வாறு கையாள்வது?'),
        tex`x^2-4\quad (+,0,-)\to (+,-)`,
        T('Skip the zero coefficient of x. The change from positive to negative counts once.',
          'x இன் பூச்சியக் கெழுவை நீக்குக. மிகையிலிருந்து குறைக்கு ஒரு குறி மாற்றம்.'), 'definitions/polynomial'],
      'formulas/signs': [
        T('How do we count negative roots?', 'குறை மூலங்களை எவ்வாறு எண்ணுவது?'),
        tex`P(x)=x^2+3x+2`,
        T('Replace x by −x. Only odd powers change sign. Two changes allow two or zero negative roots. Factoring gives −1 and −2.',
          'x க்கு −x இடுக. ஒற்றை அடுக்குகளின் குறி மட்டும் மாறும். இரு மாற்றங்களுக்கு 2 அல்லது 0 குறை மூலங்கள் அமையலாம். காரணிப்படுத்தினால் −1, −2 கிடைக்கும்.'), 'formulas/discriminant'],
      'theorems/signs': [
        T('Can the same signs give different counts?', 'ஒரே குறி வரிசையில் மூல எண்ணிக்கை மாறுமா?'),
        tex`P(x)=x^2-3x+c`,
        T('Try c = 2, then 3. The signs stay + − +. The roots 1 and 2 disappear from the real axis as the discriminant turns negative.',
          'c = 2, பின்னர் 3 என முயல்க. குறிகள் + − + எனவே உள்ளன. பண்புகாட்டி குறையாகும்போது 1, 2 என்ற இரு மெய் மூலங்களுக்குப் பதில் மெய்யற்ற மூலங்கள் கிடைக்கும்.'), 'theorems/multiplicity']
    }[route.slice('library-3/'.length)];
    const card = disclosure(route+'/root-check',question,'root-check ch2-prediction');
    const [group,id] = related.split('/');
    const target = GoldBooks[3].find(item=>item.id===id && Object.hasOwn(item.groups,group));
    const label = T('Read next · ','அடுத்து வாசிக்க · ') + T(target.title.en,target.title.ta);
    card.append(math(example),el('p',answer),link(label,'library-3/'+related,'glee-link-pill'));
    return card;
  }

  // Angles stay in radians. Use integer tenths for exact product/sign tests.
  function angleLabResult(sine, values, mode, subtract) {
    const [x,y] = values, pi = Math.PI, half = pi/2;
    const label = (x,y,t) => `<text x="${x}" y="${y}">${t}</text>`;
    const dot = (x,y,ring=false) => `<circle class="${ring?'ring':'point'}" cx="${x}" cy="${y}" r="${ring?7:4}"/>`;
    const svg = (body,height) => `<svg viewBox="0 0 300 ${height}" role="img">${body}</svg>`;
    function angle(a) {
      const n = Math.round(12*a/pi);
      if (Math.abs(a-n*pi/12)>1e-9) return tex`\approx ${Number(a.toFixed(3))}`;
      if (!n) return '=0';
      const d = [12,6,4,3,2,1].find(v=>n%v===0);
      return tex`=${n<0?'-':''}${Math.abs(n)===d?'':Math.abs(n)/d}\pi${d===12?'':'/'+12/d}`;
    }
    if (sine) {
      // Adapt the INFINITY inverse model's paired curves without its teacher runtime.
      const xy = (a,b) => [150+52*a,100-52*b];
      const points = Array.from({length:101},(_,i)=>{
        const t = (i-50)*pi/100;
        return [t,Math.sin(t)];
      });
      const curve = flip => `<polyline class="${flip?'':'accent'}" points="${points.map(([a,b])=>flip?xy(b,a):xy(a,b)).join(' ')}"/>`;
      let body = '<path class="axes" d="M22 100H278M150 5V195"/><path class="guide" d="M57 193L243 7"/>'+
        curve(false)+curve(true)+label(272,120,'x')+label(136,15,'y')+
        label(98,120,'−1')+label(202,120,'1')+label(119,24,'π/2')+label(182,187,'−π/2');
      if (Math.abs(x)>1) return {drawing:svg(body+`<path class="guide" d="M${xy(x,0)[0]} 9v182"/>`,200),
        result:['|x|>1'], reason:T('No real angle. The vertical line misses the inverse curve.',
          'மெய்க் கோணம் இல்லை. செங்குத்துக் கோடு நேர்மாறு வளைவை வெட்டாது.')};
      const a = Math.asin(x);
      body += `<path class="guide" d="M${xy(x,0)}L${xy(x,a)}L${xy(a,x)}"/>`+
        dot(...xy(a,x),true)+dot(...xy(x,a));
      return {drawing:svg(body,200),result:[tex`\sin^{-1}(${x})${angle(a)}`],
        reason: x===0 ? T('Both points meet at the origin.', 'இரு புள்ளிகளும் ஆதியில் ஒன்றாகின்றன.')
          : Math.abs(x)===1 ? T('This endpoint belongs to the principal interval.', 'இந்த எல்லை முதன்மை இடைவெளியில் அடங்கும்.')
          : T('Swap the coordinates of the ring to get the dot on the inverse curve.',
            'வளையத்தின் ஆயங்களை இடமாற்றினால் நேர்மாறு வளைவில் உள்ள புள்ளி கிடைக்கும்.')};
    }

    const sign = subtract ? -1 : 1, op = subtract ? '-' : '+';
    const [name,fn,lo,hi] = [['S',Math.asin,-half,half],['C',Math.acos,0,pi],['T',Math.atan,-half,half]][mode];
    const a = Math.round(x*10), b = Math.round(y*10);
    if (mode!==2 && Math.max(Math.abs(a),Math.abs(b))>10) {
      return {drawing:'',result:['-1\\le x,y\\le 1'],reason:T('Move both inputs into the interval to get real angles.',
        'மெய்க் கோணங்கள் கிடைக்க இரு உள்ளீடுகளையும் இடைவெளிக்குள் நகர்த்துக.')};
    }
    const total = fn(x)+sign*fn(y);
    const denominator = 100-sign*a*b, numerator = a+sign*b;
    const direct = mode===0 ? sign*a*b<=0 || a*a+b*b<=100 :
      mode===1 ? (subtract?a<=b:a+b>=0) : denominator>0;
    const xPos = t => 150+63*t/pi;
    const ticks = [[-2*pi,'−2π'],[-pi,'−π'],[-half,'−π/2'],[0,'0'],[half,'π/2'],[pi,'π'],[2*pi,'2π']];
    const ends = [lo,hi].map(t=>`<circle cx="${xPos(t)}" cy="51" r="4" fill="${mode===2?'white':'#166353'}"/>`).join('');
    const body = '<path class="axes" d="M14 51H286"/>'+
      `<path stroke-width="7" d="M${xPos(lo)} 51H${xPos(hi)}"/>`+ends+
      ticks.map(([t,s])=>label(xPos(t),t===half||t===-half?92:73,s)).join('')+
      `<path class="accent" d="M${xPos(total)} 18v24l-5 -7m5 7l5 -7"/>`;
    let reason = direct ? T('Inside the green interval. Use the formula directly.',
      'பச்சை இடைவெளிக்குள் உள்ளது. சூத்திரத்தை நேரடியாகப் பயன்படுத்துக.')
      : T('Outside the green interval. The inverse would return a different angle.',
        'பச்சை இடைவெளிக்கு வெளியே உள்ளது. நேர்மாறு வேறு கோணத்தைத் தரும்.');
    const result = [`${name}(${x})${op}${name}(${y})${angle(total)}`];
    if (mode===2) {
      result.push(`N=${numerator/10},\\quad D=${denominator/100}`);
      if (!denominator) reason = T('D is zero. Use the sign of N to choose ±π/2.',
        'D பூச்சியம். N இன் குறிக்கு ஏற்ப ±π/2 ஐத் தேர்க.');
      else if (denominator<0) reason = numerator>0
        ? T('D < 0 and N > 0. Add π to T(N/D).','D < 0, N > 0. T(N/D) உடன் π கூட்டுக.')
        : T('D < 0 and N < 0. Subtract π from T(N/D).','D < 0, N < 0. T(N/D) இலிருந்து π கழிக்கவும்.');
    } else if (mode===0) result.push(`x^2+y^2=${(a*a+b*b)/100}`);
    else result.push(subtract ? `x${direct?'\\le': '>'} y` : `x+y=${(a+b)/10}`);
    return {drawing:svg(body,102),result,reason};
  }

  // Each entry supplies an opening investigation, a second starting point for
  // the companion page, and an independent transfer question.
  function branchLesson(route) {
    const [,group,id] = route.split('/');
    const lessons = {
      periodicity: [1,3,T('How many cycles fit from −π to π?', '−π முதல் π வரை எத்தனை சுற்றுகள் உள்ளன?'),
        T('What if b doubles?', 'b இருமடங்கானால் என்ன ஆகும்?'),tex`p(2b)=\tfrac12 p(b)`,
        T('The angle advances twice as fast. The height stays fixed.', 'கோணம் இருமடங்கு வேகத்தில் மாறும். உயரம் மாறாது.'),'definitions/parity'],
      parity: [1,1,T('Compare cosine at opposite inputs.', 'எதிரெண் உள்ளீடுகளின் கொசைன் மதிப்புகளை ஒப்பிடுக.'),
        T('Is sine also even?', 'சைனும் இரட்டைச் சார்பா?'),tex`\sin(-\pi/2)=-1\ne\sin(\pi/2)`,
        T('Reflection across the horizontal axis reverses the height. Sine is odd.', 'கிடைமட்ட அச்சில் பிரதிபலிக்க உயரத்தின் குறி மாறும். சைன் ஒற்றைச் சார்பு.'),'formulas/reflection'],
      inverse: [0.5,0.5,T('How does swapping the coordinates undo sine?', 'ஆயங்களை இடமாற்றினால் சைனின் நேர்மாறு எவ்வாறு கிடைக்கும்?'),
        T('Does inverse mean reciprocal?', 'நேர்மாறு என்பது தலைகீழ் மதிப்பா?'),tex`\sin^{-1}1=\pi/2,\quad 1/\sin(\pi/2)=1`,
        T('Inverse sine returns an angle. A reciprocal divides one by a value.', 'நேர்மாறு சைன் கோணத்தைத் தரும். தலைகீழ் மதிப்புக்கு ஒன்றை அந்த மதிப்பால் வகுக்கிறோம்.'),'definitions/sine'],
      cosine: [0.5,-0.5,T('Where does a negative cosine put the angle?', 'கொசைன் குறையெனில் கோணம் எங்கு அமையும்?'),
        T('Why exclude the negative angle?', 'எதிர்மக் கோணத்தை ஏன் தவிர்க்கிறோம்?'),tex`\cos(-\pi/3)=\cos(\pi/3)=1/2`,
        T('Only the positive choice here belongs to [0, π].', 'இங்கு மிகைக் கோணம் மட்டுமே [0, π] இல் உள்ளது.'),'formulas/reflection'],
      tangent: [1,-1,T('Can the angle reach a vertical direction?', 'கோணம் செங்குத்துத் திசையை அடையுமா?'),
        T('Why exclude π/2?', 'π/2 ஐ ஏன் தவிர்க்கிறோம்?'),tex`\cos(\pi/2)=0`,
        T('Tangent divides by cosine. Division by zero is undefined.', 'டான் காணக் கொசைனால் வகுக்கிறோம். பூச்சியத்தால் வகுக்க இயலாது.'),'formulas/twice-tangent'],
      cosecant: [-2,1,T('When can 1/x be a sine value?', 'எந்த உள்ளீடுகளுக்கு 1/x சைன் மதிப்பாகும்?'),
        T('Can x be 0.5?', 'x இன் மதிப்பு 0.5 ஆகலாமா?'),tex`1/0.5=2>1`,
        T('No sine exceeds one. Exclude the gap between −1 and 1.', 'சைன் ஒன்றை மீறாது. −1, 1 இடையே உள்ள மதிப்புகளை நீக்குக.'),'formulas/reciprocals'],
      secant: [2,-2,T('Which side of π/2 contains the angle?', 'கோணம் π/2 இன் எப்பக்கம் உள்ளது?'),
        T('Why is π/2 missing?', 'π/2 ஏன் இல்லை?'),tex`\cos(\pi/2)=0`,
        T('No finite nonzero input has reciprocal zero.', 'பூச்சியமற்ற எந்த மெய்யெண்ணின் தலைகீழ் மதிப்பும் பூச்சியம் ஆகாது.'),'formulas/complements'],
      cotangent: [0,-1,T('Where is the angle when x crosses zero?', 'x பூச்சியத்தைக் கடக்கையில் கோணம் எங்கு உள்ளது?'),
        T('Why is −π/4 rejected for −1?', '−1 க்கு −π/4 ஏன் பொருந்தாது?'),tex`\cot(3\pi/4)=-1`,
        T('Add π to keep the cotangent and enter (0, π).', 'π கூட்டினால் கோடான் மாறாது. கோணம் (0, π) இல் அமையும்.'),'theorems/reciprocals'],
      'recover-angle': [5,-2,T('Set θ in sixths of π. Do you get θ back?', 'θ ஐ π/6 இன் மடங்காக அமைக்க. அதே θ கிடைக்குமா?'),
        T('Does cosine remember the sign?', 'கொசைன் குறியை நினைவில் கொள்ளுமா?'),tex`\cos^{-1}(\cos(-\pi/3))=\pi/3`,
        T('Opposite angles have equal cosines. Choose the angle in [0, π].', 'எதிரெண் கோணங்களின் கொசைன் சமம். [0, π] இல் உள்ளதைத் தேர்க.'),'formulas/recover-input'],
      'recover-input': [0.5,-1,T('Can cosine return every input?', 'எல்லா உள்ளீடுகளையும் கொசைன் திருப்பித் தருமா?'),
        T('What fails at x = 2?', 'x = 2 இல் எது பொருந்தாது?'),tex`-1\le\cos y\le1`,
        T('The inner inverse has no real value, so the composition cannot start.', 'உள்ளிருக்கும் நேர்மாறுக்கு மெய் மதிப்பில்லை. எனவே தொடர முடியாது.'),'theorems/recover-angle'],
      reciprocals: [-1,1,T('When do the two angles differ by π?', 'எப்போது இரு கோணங்களின் வித்தியாசம் π?'),
        T('What happens at zero?', 'பூச்சியத்தில் என்ன நடக்கும்?'),tex`\cot^{-1}0=\pi/2`,
        T('The angle exists but 1/x is undefined. The reciprocal rule stops here.', 'கோணம் உண்டு. ஆனால் 1/x வரையறுக்கப்படாது. இங்கு தலைகீழ் விதி பொருந்தாது.'),'definitions/cotangent'],
      reflection: [0.5,-1,T('At which x do the two angles agree?', 'இரு கோணங்களும் எங்கு சந்திக்கின்றன?'),
        T('Does tangent follow the same rule?', 'டானுக்கும் இதே விதியா?'),tex`\tan^{-1}(-1)=-\pi/4`,
        T('Inverse tangent reflects about zero. Inverse cosine reflects about π/2.', 'நேர்மாறு டானுக்கு மையம் பூச்சியம். நேர்மாறு கொசைனுக்கு மையம் π/2.'),'definitions/parity'],
      complements: [-0.5,1,T('Change x. What stays fixed?', 'x ஐ மாற்றுக. எது மாறாமல் உள்ளது?'),
        T('Can one angle be negative?', 'ஒரு கோணம் எதிர்மமாகலாமா?'),tex`-\pi/6+2\pi/3=\pi/2`,
        T('At −0.5 the negative sine angle offsets the obtuse cosine angle.', '−0.5 இல் எதிர்ம சைன் கோணம் விரிகோணமான கொசைன் கோணத்தின் மிகுதியைக் குறைக்கிறது.'),'formulas/reflection'],
      'twice-tangent': [0.5,1.5,T('Compare the doubled angle with its principal value.', 'இரட்டைக் கோணத்தையும் முதன்மை மதிப்பையும் ஒப்பிடுக.'),
        T('Why stop at x = 1?', 'x = 1 இல் ஏன் நிறுத்த வேண்டும்?'),tex`2\tan^{-1}1=\pi/2`,
        T('The doubled angle exists. Its tangent would require division by zero.', 'இரட்டைக் கோணம் உண்டு. அதன் டான் காணப் பூச்சியத்தால் வகுக்க வேண்டிவரும்.'),'formulas/sums'],
      'twice-sine': [0.6,-0.8,T('When does doubling leave the sine branch?', 'இருமடங்காக்கினால் எப்போது சைன் கிளையை விட்டு விலகும்?'),
        T('What happens at the join?', 'கிளைகள் சந்திக்கையில் என்ன நடக்கும்?'),tex`x=1/\sqrt2,\quad 2\sin^{-1}x=\pi/2`,
        T('Both inverse angles equal π/4 here. Either double gives π/2.', 'இரு நேர்மாறு கோணங்களும் இங்கு π/4. இருமடங்கு π/2.'),'formulas/triples'],
      conversions: [-0.5,0.8,T('Can cosine alone preserve the sign?', 'கொசைன் மட்டும் குறியைக் காக்குமா?'),
        T('What fails at x = 1?', 'x = 1 இல் எது பொருந்தாது?'),tex`u=\sqrt{1-1^2}=0`,
        T('The ratio x/u is undefined. The cosine form still gives π/2.', 'x/u வரையறுக்கப்படாது. கொசைன் வடிவம் π/2 தரும்.'),'formulas/complements'],
      triples: [0.5,0.4,T('When does tripling change the branch?', 'மும்மடங்காக்கினால் எப்போது கிளை மாறும்?'),
        T('What happens at x = 1?', 'x = 1 இல் என்ன நடக்கும்?'),tex`3\sin^{-1}1=3\pi/2\ne-\pi/2`,
        T('The sine is −1. Its principal angle is −π/2, a full turn below.', 'சைன் மதிப்பு −1. முதன்மைக் கோணம் ஒரு முழுச்சுற்று குறைந்து −π/2 ஆகும்.'),'theorems/twice-sine']
    };
    const [first,second,question,...check] = lessons[id];
    const companion = group==='theorems' || (group==='formulas' &&
      GoldBooks[4].some(item=>item.id===id && 'definitions' in item.groups));
    const start = companion ? second : first;
    const [min,max,step,symbol] = id==='periodicity' ? [1,4,1,'b'] :
      id==='recover-angle' ? [-12,12,1,'n'] : [-2,2,0.1,'x'];
    const cosineTriple = id==='triples' && group==='theorems';
    if (cosineTriple) {
      check.splice(0,3,T('Why is 0.5 the boundary?', '0.5 ஏன் எல்லை மதிப்பு?'),
        tex`3\cos^{-1}(0.5)=3\cdot\frac{\pi}{3}=\pi`,
        T('A smaller input gives a larger angle. Tripling then takes it beyond π.',
          'உள்ளீடு குறைந்தால் கோணம் அதிகரிக்கும். மும்மடங்கு π ஐத் தாண்டும்.'));
    }
    return {id,question,check,start,min,max,step,symbol,cosineTriple};
  }

  function branchResult(id,x,cosineTriple=false) {
    const {PI:p,asin,acos,atan,atan2,sin,cos,sqrt,abs,round} = Math;
    const half=p/2, magnitude=abs(x);
    const num = a=>Number(a.toFixed(3));
    function value(a) {
      const n=round(a*12/p);
      if (abs(a-n*p/12)>1e-8) return tex`\approx ${num(a)}`;
      if (!n) return '=0';
      const d=[12,6,4,3,2,1].find(k=>n%k===0);
      const top=(abs(n)===d?'':abs(n)/d)+'\\pi';
      return '='+(n<0?'-':'')+(d===12?top:tex`\frac{${top}}{${12/d}}`);
    }
    const label=(u,v,t)=>`<text x="${u}" y="${v}">${t}</text>`;
    const dot=(u,v,ring=false)=>`<circle cx="${u}" cy="${v}" r="${ring?7:4}" class="${ring?'ring':'point'}"/>`;
    const view=(body,result,reason)=>({drawing:`<svg viewBox="0 0 300 134" role="img">${body}</svg>`,result,reason});
    const axes='<path class="axes" d="M14 67H286M150 8V126"/>';
    if (id==='periodicity' || id==='parity') {
      const wave=id==='periodicity';
      const pts=Array.from({length:201},(_,i)=>{
        const t=p*(i/100-1);
        return [150+130*t/p,67-40*(wave?sin(x*t):cos(t))];
      });
      let body=axes+`<polyline points="${pts.join(' ')}"/>`+label(20,125,'−π')+label(280,125,'π');
      if (wave) {
        body+=`<path class="accent" d="M20 21v-9h${260/x}v9"/>`+label(20+130/x,17,'p');
        return view(body,[tex`y=2\sin(bx),\quad p${value(2*p/x)}`],
          T('The bracket spans one cycle. The amplitude stays at 2.', 'அடைப்புக்குறி ஒரு சுற்றைக் காட்டும். வீச்சு 2 ஆகவே இருக்கும்.'));
      }
      const y=67-40*cos(x);
      body+=`<path class="guide" d="M${150-130*x/p} 67V${y}H${150+130*x/p}V67"/>`+dot(150-130*x/p,y,true)+dot(150+130*x/p,y);
      return view(body,[tex`\cos(-x)=\cos x\approx ${num(cos(x))}`],
        T('The two points have the same height.', 'இரு புள்ளிகளும் ஒரே உயரத்தில் உள்ளன.'));
    }
    if (id==='inverse') return angleLabResult(true,[x]);
    function gap(outer) {
      const path=outer?'M30 67H90M210 67H270':'M90 67H210';
      return view('<path class="axes" d="M20 67H280"/><path class="direct" d="'+path+'"/>'+
        dot(150+60*x,67,true)+label(90,94,'−1')+label(210,94,'1')+label(150,94,'0'),
        [outer?'|x|<1':'|x|>1'],outer?
          T('No real angle. Move the ring to |x| ≥ 1.', 'மெய்க் கோணம் இல்லை. வளையத்தை |x| ≥ 1 பகுதிக்கு நகர்த்துக.'):
          T('No real angle. Move the ring between −1 and 1, including the ends.', 'மெய்க் கோணம் இல்லை. வளையத்தை −1 முதல் 1 வரை நகர்த்துக.'));
    }
    const reciprocal=['secant','cosecant'].includes(id);
    if (reciprocal && magnitude<1) return gap(true);
    if (magnitude>1 && ['cosine','recover-input','reflection','complements','twice-sine','conversions','triples'].includes(id)) return gap(false);
    const functions={
      cosine:['\\cos',acos], tangent:['\\tan',atan], cotangent:['\\cot',a=>atan2(1,a)],
      secant:['\\sec',a=>acos(1/a)], cosecant:['\\operatorname{cosec}',a=>asin(1/a)]
    };
    if (functions[id] || id==='recover-input') {
      const [name,fn]=functions[id] || functions.cosine;
      const a=fn(x), u=150+52*cos(a), v=67-52*sin(a);
      const vertical=id==='cosecant';
      const arc = a===0?'':`<path d="M171 67A21 21 0 0 ${a<0?1:0} ${150+21*cos(a)} ${67-21*sin(a)}"/>`;
      const body=axes+'<circle class="grid" cx="150" cy="67" r="52"/>'+
        `<path class="accent" d="M150 67L${u} ${v}"/><path class="guide" d="M${u} ${v}L${vertical?150:u} ${vertical?v:67}"/>`+
        arc+dot(u,v)+label(242,55,'0 rad');
      const lines=[tex`y=${name}^{-1}(${x})${value(a)}`];
      if (id==='recover-input') lines.push(tex`\cos y=${x}`);
      else if (reciprocal) lines.push(tex`${vertical?'\\sin':'\\cos'} y=\frac1x`);
      return view(body,lines,id==='tangent'?T('The ray stays in the right half. Its slope is x.', 'கதிர் வலப்பாதியில் உள்ளது. அதன் சாய்வு x.'):
        id==='cotangent'?T('On the upper semicircle, divide the horizontal coordinate by the vertical one.', 'மேல் அரைவட்டத்தில் கிடை ஆயத்தைச் செங்குத்து ஆயத்தால் வகுக்க.'):
        vertical?T('The height is 1/x. Choose the right semicircle.', 'உயரம் 1/x. வலது அரைவட்டத்தைத் தேர்க.'):
        T('Read the horizontal coordinate on the upper semicircle.', 'மேல் அரைவட்டத்தில் கிடை ஆயத்தைக் காண்க.'));
    }
    // Use a common linear scale, so angles one turn apart remain distinct.
    function compare(a,b,left,right,reason) {
      const span=Math.max(1,Math.ceil(Math.max(abs(a),abs(b))/p-1e-9));
      const pos=t=>160+110*t/(span*p);
      const body='<path class="axes" d="M50 40H270M50 90H270"/><path class="guide" d="M160 20V105"/>'+
        label(22,45,'P')+label(22,95,'Q')+label(160,125,'0')+
        label(50,125,span===1?'−π':'−'+span+'π')+label(270,125,span===1?'π':span+'π')+
        `<path class="accent" d="M160 40H${pos(a)}"/><path d="M160 90H${pos(b)}"/>`+
        dot(pos(a),40,true)+dot(pos(b),90);
      return view(body,['P='+left+value(a),'Q='+right+value(b)],reason);
    }
    if (id==='recover-angle') {
      const a=x*p/6;
      return compare(a,acos(cos(a)),tex`\theta`,tex`\cos^{-1}(\cos\theta)`,
        x>=0 && x<=6?T('θ is in [0, π]. Both marks align.', 'θ ஆனது [0, π] இல் உள்ளது. குறிகள் நேர்கோட்டில் உள்ளன.'):
        T('Keep the cosine and return to [0, π].', 'கொசைன் மாறாமல் [0, π] க்குத் திரும்புக.'));
    }
    if (id==='reciprocals') {
      if (!x) return view(axes+dot(150,15),[tex`\cot^{-1}0=\pi/2`],
        T('1/x is undefined at zero. Try either side.', 'பூச்சியத்தில் 1/x வரையறுக்கப்படாது. இருபுறமும் முயல்க.'));
      return compare(atan2(1,x),atan(1/x),tex`\cot^{-1}x`,tex`\tan^{-1}(1/x)`,x<0?
        T('Subtract π from P to enter the tangent branch.', 'டான் கிளைக்குச் செல்ல P இலிருந்து π கழிக்க.'):
        T('Both angles are in the first quadrant.', 'இரு கோணங்களும் முதல் கால்பகுதியில் உள்ளன.'));
    }
    if (id==='reflection') return compare(acos(x),acos(-x),tex`\cos^{-1}x`,tex`\cos^{-1}(-x)`,
      T('P and Q lie equally far from π/2. Their sum is π.', 'P, Q இரண்டும் π/2 இலிருந்து சம தொலைவில் உள்ளன. கூடுதல் π.'));
    if (id==='complements') return compare(asin(x),acos(x),tex`\sin^{-1}x`,tex`\cos^{-1}x`,
      T('P + Q = π/2. Whatever P gains, Q loses.', 'P + Q = π/2. P அதிகரிக்கும் அளவுக்கு Q குறையும்.'));
    if (id==='conversions') return compare(asin(x),acos(sqrt(1-x*x)),tex`\sin^{-1}x`,tex`\cos^{-1}u`,
      x<0?T('Cosine gives the magnitude. Negate Q to get P.', 'கொசைன் அளவைத் தரும். Q இன் குறியை மாற்றினால் P கிடைக்கும்.'):
      T('Both angles lie in [0, π/2]. No sign change is needed.', 'இரு கோணங்களும் [0, π/2] இல் உள்ளன. குறி மாற்றம் தேவையில்லை.'));
    if (id==='twice-tangent') {
      const a=2*atan(x);
      if (magnitude===1) return view(axes+`<path class="accent" d="M150 67v${-52*x}"/>`+dot(150,67-52*x),[tex`2\tan^{-1}x${value(a)}`,tex`1-x^2=0`],
        T('The ray is vertical. Its tangent is undefined.', 'கதிர் செங்குத்தாக உள்ளது. அதன் டான் வரையறுக்கப்படாது.'));
      return compare(a,atan(2*x/(1-x*x)),tex`2\tan^{-1}x`,tex`\tan^{-1}\frac{2x}{1-x^2}`,
        magnitude<1?T('The doubled angle is inside the tangent branch.', 'இரட்டைக் கோணம் டான் கிளையில் உள்ளது.'):
        x>0?T('Add π to Q to recover P.', 'P பெற Q உடன் π கூட்டுக.'):T('Subtract π from Q to recover P.', 'P பெற Q இலிருந்து π கழிக்க.'));
    }
    if (id==='triples' && cosineTriple) {
      const a=3*acos(x), b=acos(Math.min(1,Math.max(-1,4*x**3-3*x)));
      return compare(a,b,tex`3\cos^{-1}x`,tex`\cos^{-1}(\cos P)`,x>=0.5?
        T('P lies in [0, π]. The marks align.', 'P ஆனது [0, π] இல் உள்ளது. குறிகள் நேர்கோட்டில் உள்ளன.'):
        T('P exceeds π. Only Q is in the cosine branch.', 'P ஆனது π ஐ விடப் பெரியது. Q மட்டுமே கொசைன் கிளையில் உள்ளது.'));
    }
    const triple=id==='triples', factor=triple?3:2;
    const a=factor*asin(x), sine=triple?3*x-4*x**3:2*x*sqrt(1-x*x);
    const b=asin(Math.min(1,Math.max(-1,sine)));
    return compare(a,b,tex`${factor}\sin^{-1}x`,tex`\sin^{-1}(\sin P)`,
      abs(a)<=half+1e-9?T('P lies in [−π/2, π/2]. Both marks align.', 'P ஆனது [−π/2, π/2] இல் உள்ளது. குறிகள் நேர்கோட்டில் உள்ளன.'):
      triple?T('Same sine, different angles. Only Q lies in the principal interval.', 'சைன் சமம். கோணங்கள் வேறு. Q மட்டுமே முதன்மை இடைவெளியில் உள்ளது.'):
      x>0?T('Fold back at π/2. Q equals twice the inverse cosine.', 'π/2 இல் மடக்குக. Q என்பது நேர்மாறு கொசைனின் இருமடங்கு.'):
      T('Reflect through zero first. Q is −2 times the inverse cosine of |x|.', 'முதலில் குறியை மாற்றுக. Q என்பது |x| இன் நேர்மாறு கொசைனின் −2 மடங்கு.'));
  }

  // Only these five student routes use the conic models. The teacher runtime
  // and its access rules stay independent of the offline reference reader.
  const conicRoutes = new Set([
    'library-5/definitions/conic','library-5/formulas/conic',
    'library-5/definitions/parabola','library-5/formulas/parabola','library-5/theorems/parabola'
  ]);

  function conicLesson(route) {
    const definition=route.includes('/definitions/');
    if (route.endsWith('/conic')) return {
      symbol:'e',min:0.5,max:1.5,step:0.25,start:definition?0.75:1.25,
      question:definition?T('Move e through 1. When does PF equal PM?',
        'e ஐ 1 வழியே மாற்றுக. எந்த வளைவில் தொலைவுகள் சமம்?'):
        T('M is the perpendicular foot. How does PF compare with PM?',
          'M என்பது செங்குத்தின் அடி. PF ஐ PM உடன் ஒப்பிடுக.'),
      hint:tex`F=(1,0),\quad L:x=-1`,draw:e=>conicView('ratio',e),
      check:definition?[T('What if PF is half of PM?', 'PF என்பது PM இன் பாதி எனில்?'),
        tex`e=\frac{PF}{PM}=\frac12<1`,
        T('The point is closer to the focus than to the line. The curve is an ellipse.',
          'கோட்டைவிடக் குவியத்திற்கு அருகில் புள்ளி உள்ளது. வளைவு நீள்வட்டம்.'),'formulas/conic']:
        [T('If PF = PM, what changes?', 'PF = PM எனில் என்ன மாறும்?'),tex`e=1,\quad y^2=4x`,
          T('With this focus and line, equal distances give a parabola with vertex at the origin.',
            'இக்குவியத்திற்கும் கோட்டிற்கும் தொலைவுகள் சமமெனில் ஆதியை முனையாகக் கொண்ட பரவளையம் கிடைக்கும்.'),'definitions/parabola']
    };
    if (route.includes('/theorems/')) return {
      symbol:'a',min:0.5,max:3,step:0.5,start:2,
      question:T('Move the focus. How long is the chord AB through it?',
        'குவியத்தை நகர்த்துக. அதன் வழி செல்லும் நாண் AB இன் நீளம் என்ன?'),
      hint:tex`x=a\Rightarrow y=\pm2a`,draw:a=>conicView('chord',a),
      check:[T('Can you recover a from AB = 12?', 'AB = 12 எனில் a என்ன?'),
        tex`4a=12\Rightarrow a=3`,
        T('The endpoints lie six units above and below the axis. The focus is three units from the vertex.',
          'முனைப்புள்ளிகள் அச்சுக்கு மேலும் கீழும் ஆறு அலகுகளில் உள்ளன. குவியம் முனையிலிருந்து மூன்று அலகுகள் தொலைவில் உள்ளது.'),'formulas/parabola']
    };
    return {
      symbol:'y',min:-3,max:3,step:0.5,start:definition?2:-2,
      question:definition?T('M is the foot on L. Move P. Do PF and PM stay equal?', 'L இல் செங்குத்தின் அடி M. P ஐ நகர்த்துக. PF, PM சமமாகவே உள்ளனவா?'):
        T('Reverse the sign of y. Does x change?', 'y இன் குறியை மாற்றுக. x மாறுகிறதா?'),
      hint:tex`a=1,\quad x=\frac{y^2}{4}`,draw:y=>conicView('point',y),
      check:definition?[T('Where is P when y = 0?', 'y = 0 எனில் P எங்கே?'),
        tex`P=(0,0),\quad PF=PM=1`,
        T('The vertex is halfway between the focus and its perpendicular foot on the directrix.',
          'குவியத்திற்கும் இயக்குவரையில் அதன் செங்குத்தின் அடிக்கும் நடுவே முனை உள்ளது.'),'formulas/parabola']:
        [T('Which points have x = 1?', 'x = 1 கொண்ட புள்ளிகள் எவை?'),tex`y^2=4\Rightarrow y=\pm2`,
          T('Both points lie on the vertical line through F. Their separation is four units.',
            'இரு புள்ளிகளும் F வழிச் செல்லும் செங்குத்துக் கோட்டில் உள்ளன. அவற்றின் இடைத்தொலைவு நான்கு அலகுகள்.'),'theorems/parabola']
    };
  }

  // Adapt INFINITY's conicEccentricity and parabola models. Translate the
  // polar focus one unit right so e=1 coincides with the a=1 parabola.
  function conicView(kind,value) {
    const ratio=kind==='ratio', chord=kind==='chord';
    const e=ratio?value:1, a=chord?value:1;
    const scale=chord?13:!ratio?26:e===0.5?48:e===0.75?31:e===1?26:16;
    const ox=chord?116:e===0.75?76:e>1?172:112;
    const xy=(x,y)=>[ox+x*scale,104-y*scale];
    const line=(p,q,c)=>`<path class="${c}" d="M${xy(...p)}L${xy(...q)}"/>`;
    const mark=(x,y,name,dx,dy)=>{
      const [u,v]=xy(x,y);
      return `<circle class="point" cx="${u}" cy="${v}" r="3"/><text x="${u+dx}" y="${v+dy}">${name}</text>`;
    };
    const curve=(from,to,fn)=> {
      const points=Array.from({length:161},(_,i)=>xy(...fn(from+(to-from)*i/160)));
      return `<polyline points="${points.join(' ')}"/>`;
    };
    let body='<path class="axes" d="M8 104H292"/>'+
      line([-a,-95/scale],[-a,95/scale],'guide')+
      `<text x="${ox-a*scale-13}" y="21">L</text>`;
    if (e===1) body+=curve(-99/scale,99/scale,y=>[y*y/(4*a),y]);
    else {
      const polar=t=>{
        const r=2*e/(1-e*Math.cos(t));
        return [1+r*Math.cos(t),r*Math.sin(t)];
      };
      if (e<1) body+=curve(0,2*Math.PI,polar);
      else {
        // Separate paths across polar singularities. Negative radii trace
        // the second branch, including its vertex at x = −9 for e = 1.25.
        const cut=Math.acos(1/e);
        body+=curve(cut+0.045,2*Math.PI-cut-0.045,polar)+curve(-cut+0.045,cut-0.045,polar);
      }
    }
    let result,reason;
    if (chord) {
      body+=line([a,2*a],[a,-2*a],'accent')+mark(a,2*a,'A',16,-5)+mark(a,-2*a,'B',16,13);
      result=[tex`AB=${2*a}-(-${2*a})=${4*a}`,tex`4a=4\times${a}=${4*a}`];
      reason=T('F bisects AB. Each half measures 2a.', 'F என்பது AB இன் நடுப்புள்ளி. ஒவ்வொரு பாதியின் நீளமும் 2a.');
    } else {
      const y=ratio?2*e:value, x=ratio?1:y*y/4;
      const p=[x,y], foot=[-1,y], sign=y<0?-1:1;
      body+=line(foot,p,'direct')+line([1,0],p,'accent');
      if (y) {
        const d=7/scale;
        body+=line([-1+d,y],[-1+d,y-sign*d],'axes')+line([-1+d,y-sign*d],[-1,y-sign*d],'axes');
      }
      body+=mark(-1,y,'M',-15,5)+mark(x,y,'P',14,-6*sign);
      if (ratio) {
        result=[tex`e=\frac{PF}{PM}=\frac{${2*e}}{2}=${e}`];
        reason=e<1?T('Ellipse · PF is shorter than PM.', 'நீள்வட்டம் · PF ஆனது PM ஐ விடக் குறைவு.'):
          e===1?T('Parabola · PF equals PM.', 'பரவளையம் · PF, PM சமம்.'):
          T('Hyperbola · PF is longer than PM.', 'அதிபரவளையம் · PF ஆனது PM ஐ விட அதிகம்.');
      } else {
        result=[tex`P=(${x},${y})`,tex`PF=PM=${x+1}`];
        reason=!y?T('At the vertex, P lies halfway from M to F.', 'முனையில் P என்பது MF இன் நடுப்புள்ளி.'):
          Math.abs(y)===2?T('P lies directly above or below F.', 'P ஆனது F க்கு நேர் மேலே அல்லது கீழே உள்ளது.'):
          T('Squaring y keeps x unchanged when the sign flips.', 'y ஐ வர்க்கமாக்குவதால் குறி மாறினாலும் x மாறாது.');
      }
    }
    body+=mark(a,0,'F',15,!chord && value<0?-9:19);
    if (ratio) {
      // The view zooms to include both branches. A fixed one-unit key
      // makes changes of scale explicit, while PM is always two units.
      body+=`<path class="axes" d="M116 191v5h${scale}v-5"/><text x="${116+scale/2}" y="186">1</text>`;
    }
    return {drawing:`<svg viewBox="0 0 300 208" overflow="hidden" role="img">${body}</svg>`,result,reason};
  }


  // Same reader and controls as the five conic prototypes. The route map
  // deliberately excludes the ellipse, hyperbola and general tangent pages.
  const circleRoutes = new Set(['circle','pencil','diameter','position','tangents','outside']
    .flatMap(id=>['formulas','theorems',...(['circle','tangents'].includes(id)?['definitions']:[])]
      .map(group=>'library-5/'+group+'/'+id)));

  function circleLesson(route) {
    const [,group,id]=route.split('/');
    const theorem=group==='theorems', definition=group==='definitions';
    const activities={
      circle: definition
        ? ['r',1,4,0.5,3,tex`C=(0,0),\quad CP=r`,
          T('Change the radius. Which distance stays equal to r?', 'ஆரத்தை மாற்றுக. எந்தத் தொலைவு r க்குச் சமமாக உள்ளது?')]
        : ['h',-3,3,0.5,theorem?-2:1,tex`(x-h)^2+y^2=9`,
          T('Move the centre. Which sign appears inside the bracket?', 'மையத்தை நகர்த்துக. அடைப்புக்குறிக்குள் எந்தக் குறி வரும்?')],
      pencil:['λ',-4,4,0.5,theorem?-2:2,tex`x^2+y^2-4+\lambda y=0`,
        T('Change λ. Which two points stay on every circle?', 'λ ஐ மாற்றுக. எந்த இரு புள்ளிகள் எல்லா வட்டங்களிலும் உள்ளன?')],
      diameter:['θ',15,165,15,theorem?120:60,tex`A=(0,0),\quad B=(4,0)`,
        T('Move P along the semicircle. Watch the angle at P.', 'அரைவட்டத்தில் P ஐ நகர்த்துக. P இல் உள்ள கோணத்தைக் கவனிக்க.')],
      position:['x',-5,5,0.5,theorem?-3:2,tex`P=(x,0),\quad r=3`,
        T('Where does the sign of S change?', 'S இன் குறி எங்கே மாறுகிறது?')],
      tangents:['θ',0,360,15,definition?45:theorem?90:0,tex`x^2+y^2=9`,
        T('Turn the radius. When is the tangent vertical?', 'ஆரத்தைச் சுழற்றுக. தொடுகோடு எப்போது செங்குத்தாகும்?')],
      outside:['d',0,7,0.5,theorem?3:5,tex`OP=d,\quad OT=3`,
        T('Move P towards O. How many tangents remain?', 'P ஐ O நோக்கி நகர்த்துக. எத்தனை தொடுகோடுகள் உள்ளன?')]
    };
    const checks={
      circle:[T('Where is the centre?', 'மையம் எங்கே?'),tex`(x+2)^2+(y-1)^2=9`,
        T('Set both brackets to zero. The centre is (−2, 1) and the radius is 3.',
          'இரு அடைப்புக்குறிகளையும் பூச்சியமாக்குக. மையம் (−2, 1), ஆரம் 3.'),'formulas/position'],
      pencil:[T('Why do the endpoints stay fixed?', 'முனைப்புள்ளிகள் ஏன் மாறுவதில்லை?'),tex`y=0\Rightarrow x^2=4`,
        T('The term containing λ vanishes. Both (−2, 0) and (2, 0) remain.',
          'λ கொண்ட உறுப்பு பூச்சியமாகும். (−2, 0), (2, 0) இரண்டும் மாறா.'),'theorems/diameter'],
      diameter:[T('What if P reaches A?', 'P ஆனது A ஐ அடைந்தால்?'),tex`\overrightarrow{PA}\cdot\overrightarrow{PB}=0`,
        T('The angle is undefined there. The zero vector still makes the dot product zero.',
          'அங்கு கோணம் வரையறுக்கப்படாது. பூச்சியத் திசையனால் புள்ளிப் பெருக்கல் பூச்சியமாகும்.'),'formulas/circle'],
      position:[T('Does multiplying by −1 change the circle?', '−1 ஆல் பெருக்கினால் வட்டம் மாறுமா?'),tex`9-x^2-y^2=0`,
        T('The circle stays the same. Divide by −1 before using the sign test.',
          'வட்டம் மாறாது. குறிச் சோதனைக்கு முன் −1 ஆல் வகுக்க.'),'theorems/outside'],
      tangents:[T('At the top, which line is normal?', 'உச்சியில் எது செங்கோடு?'),tex`P=(0,3)\Rightarrow x=0`,
        T('The vertical radius gives the normal. The tangent is horizontal at y = 3.',
          'செங்குத்து ஆரம் செங்கோட்டைத் தரும். தொடுகோடு y = 3 என்ற கிடைமட்டக் கோடு.'),'formulas/outside'],
      outside:[T('If OP = 5, why is PT not 2?', 'OP = 5 எனில் PT ஏன் 2 அல்ல?'),tex`PT=\sqrt{5^2-3^2}=4`,
        T('OP is the hypotenuse. Subtract the squares before taking the square root.',
          'OP என்பது கர்ணம். வர்க்கங்களைக் கழித்த பிறகு வர்க்கமூலம் காண்க.'),'definitions/tangents']
    };
    // Use a transfer question distinct from the companion formula page.
    if (definition && id==='circle') checks.circle=[
      T('What if the radius doubles?', 'ஆரம் இருமடங்கானால் என்ன ஆகும்?'),
      tex`r=2\Rightarrow r^2=4,\quad 4^2=16`,
      T('The radius doubles from 2 to 4. Its square becomes four times as large.',
        'ஆரம் 2 இலிருந்து 4 ஆகிறது. அதன் வர்க்கம் நான்கு மடங்காகிறது.'),'formulas/circle'];
    if (definition && id==='tangents') checks.tangents=[
      T('Does the tangent pass through C?', 'தொடுகோடு C வழியாகச் செல்லுமா?'),tex`CP=r>0`,
      T('No. The radius is the perpendicular distance from C to the tangent.',
        'இல்லை. C இலிருந்து தொடுகோட்டிற்கான செங்குத்துத் தொலைவு ஆரம்.'),'formulas/tangents'];
    if (theorem) Object.assign(checks,{
      circle:[T('What if the squared radius vanishes?', 'ஆரத்தின் வர்க்கம் பூச்சியமானால்?'),
        tex`(x-1)^2+(y+2)^2=0`,
        T('Both squares must vanish. Only (1, −2) remains.', 'இரு வர்க்கங்களும் பூச்சியமாக வேண்டும். (1, −2) மட்டுமே எஞ்சும்.'),'formulas/position'],
      pencil:[T('Which circle has AB as diameter?', 'எந்த வட்டத்திற்கு AB விட்டம்?'),
        tex`\lambda=0\Rightarrow x^2+y^2=4`,
        T('Only this centre is the midpoint of AB.', 'இந்த மையம் மட்டுமே AB இன் நடுப்புள்ளி.'),'theorems/diameter'],
      diameter:[T('Why does the midpoint matter?', 'நடுப்புள்ளி ஏன் முக்கியம்?'),
        tex`PM^2-MA^2=0\Rightarrow PM=MA`,
        T('M is the midpoint. Equal distances put P on the circle centred at M.',
          'M நடுப்புள்ளி. தொலைவுகள் சமம் என்பதால் P ஆனது M ஐ மையமாகக் கொண்ட வட்டத்தில் உள்ளது.'),'definitions/circle'],
      position:[T('Which factor determines the sign?', 'எந்தக் காரணி குறியைத் தீர்மானிக்கிறது?'),
        tex`S(P)=(CP-r)(CP+r)`,
        T('The sum is positive, so only CP − r can change the sign.',
          'கூடுதல் நேர்மம். எனவே CP − r மட்டுமே குறியை மாற்றும்.'),'theorems/outside'],
      tangents:[T('What happens at the leftmost point?', 'இடக்கோடிப் புள்ளியில் என்ன ஆகும்?'),
        tex`P=(-3,0)\Rightarrow -3x=9`,
        T('The tangent is x = −3. The horizontal normal is y = 0.',
          'தொடுகோடு x = −3. கிடைமட்டச் செங்கோடு y = 0.'),'formulas/tangents'],
      outside:[T('Why are the two lengths equal?', 'இரு நீளங்களும் ஏன் சமம்?'),
        tex`PT^2=OP^2-9=PU^2`,
        T('The right triangles share a hypotenuse and have equal radii. Take positive roots.',
          'இரு செங்கோண முக்கோணங்களுக்கும் கர்ணம் ஒன்று. ஆரங்கள் சமம். நேர்ம வர்க்கமூலங்களை எடுக்க.'),'theorems/position']
    });
    const [symbol,min,max,step,start,hint,question]=activities[id];
    return {symbol,min,max,step,start,hint,question,check:checks[id],draw:v=>circleView(id,symbol,v)};
  }

  function circleView(id,symbol,v) {
    const scale={circle:20,pencil:18,diameter:40,position:24,tangents:24,outside:22}[id];
    const ox=id==='outside'?101:id==='diameter'?70:150;
    const xy=([x,y])=>[ox+scale*x,104-scale*y];
    let body='<path class="axes" d="M8 104H292"/>';
    let result,reason;
    const line=(p,q,c='')=>{body+=`<path class="${c}" d="M${xy(p)}L${xy(q)}"/>`;};
    const dot=(p,name,dx=0,dy=19)=>{
      const [x,y]=xy(p);
      body+=`<circle class="point" cx="${x}" cy="${y}" r="3"/><text x="${x+dx}" y="${y+dy}">${name}</text>`;
    };
    const ring=(p,r)=>{
      const [x,y]=xy(p);
      body+=`<circle cx="${x}" cy="${y}" r="${r*scale}"/>`;
    };
    const shift=([x,y],[u,w],t)=>[x+t*u,y+t*w];
    const right=(p,u,w)=>{
      const d=9/scale, a=shift(p,u,d), b=shift(p,w,d), q=shift(a,w,d);
      line(a,q,'accent'); line(q,b,'accent');
    };
    const O=[0,0];
    // INFINITY circleTangent: rotate a unit radius through 90 degrees.
    // This also works at the vertical tangents, with no division by slope.
    const angle=v*Math.PI/180, n=[Math.cos(angle),Math.sin(angle)];
    const tangent=[-n[1],n[0]];
    if (id==='circle') {
      const h=symbol==='h'?v:0, r=symbol==='r'?v:3;
      const C=[h,0], P=[h+r*0.6,r*0.8];
      ring(C,r); line(C,P,'accent'); dot(C,'C',-12,12); dot(P,'P',14,-4);
      const x=h===0?'x':`(x${h>0?'-':'+'}${Math.abs(h)})`;
      result=[tex`C=(${h},0),\quad r=${r}`,tex`${x}^2+y^2=${r*r}`];
      reason=symbol==='r'?T('CP is the radius. Its square is on the right.', 'CP என்பது ஆரம். அதன் வர்க்கம் வலப்புறம் உள்ளது.'):
        T('Subtract the centre coordinate h from x.', 'x இலிருந்து மையத்தின் ஆயம் h ஐக் கழிக்க.');
    } else if (id==='pencil') {
      const k=-v/2;
      ring([0,k],Math.hypot(2,k)); line([-2,0],[2,0],'accent');
      dot([-2,0],'A',-13,18); dot([2,0],'B',13,18); dot([0,k],'C',13,k>0?-7:17);
      result=[tex`C=(0,${k}),\quad r^2=${4+k*k}`,tex`y=0\Rightarrow x=\pm2`];
      reason=v===0?T('The chord now passes through C. It is a diameter.', 'நாண் இப்போது C வழியே செல்கிறது. இது விட்டம்.'):
        T('The centre moves along the bisector. AB stays fixed.', 'மையம் இருசமவெட்டியில் நகரும். AB மாறாது.');
    } else if (id==='diameter') {
      const A=O,B=[4,0],P=shift([2,0],n,2);
      const unit=q=>q.map((x,i)=>(x-P[i])/Math.hypot(q[0]-P[0],q[1]-P[1]));
      ring([2,0],2); line(A,P); line(B,P); line(A,B,'accent'); right(P,unit(A),unit(B));
      dot(A,'A'); dot(B,'B'); dot(P,'P',n[0]>0?13:-13,-6);
      result=[tex`\theta=${v}^\circ,\quad\angle APB=90^\circ`,tex`\overrightarrow{PA}\cdot\overrightarrow{PB}=0`];
      reason=T('θ is measured at the centre from the right. The angle at P stays fixed.',
        'θ என்பது மையத்தில் வலப்புறத்திலிருந்து அளக்கப்படும் கோணம். P இல் கோணம் மாறாது.');
    } else if (id==='position') {
      ring(O,3); line(O,[v,0],'accent'); dot(O,'C'); dot([v,0],'P',0,-10);
      const s=v*v-9;
      result=[tex`S(P)=${Math.abs(v)}^2-3^2=${s}`];
      reason=s<0?T('Inside · CP is shorter than the radius.', 'உள்ளே · CP ஆரத்தை விடக் குறைவு.'):
        s===0?T('On the circle · CP equals the radius.', 'வட்டத்தின் மீது · CP ஆரத்திற்குச் சமம்.'):
        T('Outside · CP exceeds the radius.', 'வெளியே · CP ஆரத்தை விட அதிகம்.');
    } else if (id==='tangents') {
      const P=shift(O,n,3);
      ring(O,3); line(shift(O,n,-4),shift(O,n,4),'guide');
      line(shift(P,tangent,-6),shift(P,tangent,6),'accent');
      right(P,n.map(x=>-x),tangent); dot(O,'C',14*tangent[0],14*tangent[1]+4);
      dot(P,'P',17*n[0],-16*n[1]+4);
      result=[tex`\theta=${v}^\circ,\quad CP=3`,v%180===0?`x=${3*n[0]}`:
        v%90===0?`y=${3*n[1]}`:tex`x\cos\theta+y\sin\theta=3`];
      reason=T('The purple tangent is perpendicular to the dashed normal CP.',
        'ஊதா நிறத் தொடுகோடு கோடிட்ட செங்கோடு CP க்குச் செங்குத்து.');
    } else {
      const P=[v,0];
      ring(O,3); line(O,P,'guide'); dot(O,'O'); dot(P,'P',v===3?14:0,-10);
      if (v>3) {
        const x=9/v, y=Math.sqrt(9-x*x), length=Math.sqrt(v*v-9);
        for (const sign of [-1,1]) {
          const Q=[x,sign*y];
          line(O,Q); line(P,Q,'accent');
          right(Q,Q.map(c=>-c/3),Q.map((c,i)=>(P[i]-c)/length));
          dot(Q,sign>0?'T':'U',12,-sign*8+4);
        }
        const square=v*v-9;
        result=[tex`PT=PU=\sqrt{${square}}`+(Number.isInteger(length)?'='+length:'')];
        reason=T('Two contacts. Both right triangles share OP.', 'இரு தொடுபுள்ளிகள். இரு செங்கோண முக்கோணங்களுக்கும் OP பொதுவானது.');
      } else if (v===3) {
        line([3,-4],[3,4],'accent'); result=['OP=3'];
        reason=T('One tangent at P. The contacts coincide.', 'P இல் ஒரே தொடுகோடு. தொடுபுள்ளிகள் ஒன்றாகின்றன.');
      } else {
        result=['OP<3']; reason=T('Inside the circle there is no real tangent from P.', 'வட்டத்திற்குள் உள்ள P இலிருந்து மெய்த் தொடுகோடு இல்லை.');
      }
    }
    return {drawing:`<svg viewBox="0 0 300 208" overflow="hidden" role="img">${body}</svg>`,result,reason};
  }

  const focalRoutes = new Set(['ellipse','hyperbola','classify','focal-equation']
    .flatMap(id=>(id==='focal-equation'?['formulas','theorems']:['definitions','formulas','theorems'])
      .map(group=>'library-5/'+group+'/'+id)));

  function focalLesson(route) {
    const [,group,id]=route.split('/');
    const theorem=group==='theorems', formula=group==='formulas';
    const checks={
      'definitions/ellipse':[T('What happens at the top vertex?', 'மேல் முனையில் என்ன நிகழும்?'),
        tex`PF_1=PF_2=\sqrt{4^2+3^2}=5`,
        T('The two distances are equal here. Their sum is still 10.', 'இங்கு இரு தொலைவுகளும் சமம். அவற்றின் கூடுதல் 10 ஆகவே உள்ளது.'),'formulas/ellipse'],
      'formulas/ellipse':[T('Can a focus lie beyond the vertex?', 'குவியம் முனைக்கு அப்பால் இருக்குமா?'),
        tex`c^2=25-9=16<25`,
        T('Here c is 4 and a is 5. Both foci are inside the ellipse.', 'இங்கு c என்பது 4, a என்பது 5. இரு குவியங்களும் நீள்வட்டத்திற்குள் உள்ளன.'),'theorems/ellipse'],
      'theorems/ellipse':[T('If one distance is 7, what is the other?', 'ஒரு தொலைவு 7 எனில் மற்றது என்ன?'),
        tex`2a-7=10-7=3`,
        T('Every unit gained on one side is lost on the other.', 'ஒரு தொலைவு ஓர் அலகு கூடினால் மற்றது ஓர் அலகு குறையும்.'),'theorems/hyperbola'],
      'definitions/hyperbola':[T('Why take the absolute value?', 'ஏன் மட்டு எடுக்க வேண்டும்?'),
        tex`|2-8|=|8-2|=6`,
        T('Changing branches swaps the nearer focus. The distance difference changes sign.', 'கிளை மாறும்போது அருகிலுள்ள குவியம் மாறும். தொலைவுகளின் வித்தியாசத்தின் குறியும் மாறும்.'),'formulas/hyperbola'],
      'formulas/hyperbola':[T('Is an asymptote part of the curve?', 'அணுகுகோடு வளைவின் பகுதியா?'),
        tex`y=\frac43x\Rightarrow \frac{x^2}{9}-\frac{y^2}{16}=0`,
        T('The curve requires 1. The line approaches the branch but never meets it.', 'வளைவுக்கு மதிப்பு 1 வேண்டும். கோடு கிளையை நெருங்கும். வெட்டாது.'),'theorems/hyperbola'],
      'theorems/hyperbola':[T('If the nearer focus is 4 units away?', 'அருகிலுள்ள குவியத்தின் தொலைவு 4 எனில்?'),
        tex`4+2a=4+6=10`,
        T('Add the constant difference to find the farther distance.', 'தொலைவிலுள்ள குவியத்தின் தூரம் காண மாறாத வித்தியாசத்தைக் கூட்டுக.'),'theorems/ellipse'],
      'formulas/focal-equation':[T('If a = 3 and c = 5, which sign?', 'a = 3, c = 5 எனில் எந்தக் குறி?'),
        tex`e=\frac53>1,\quad b^2=25-9=16`,
        T('The focus is beyond the vertex. Subtract the squared y term.', 'குவியம் முனைக்கு அப்பால் உள்ளது. y இன் வர்க்க உறுப்பைக் கழிக்க.'),'formulas/hyperbola'],
      'theorems/focal-equation':[T('Why exclude e = 1 here?', 'இங்கு e = 1 ஐ ஏன் விலக்குகிறோம்?'),
        tex`1-e^2=0`,
        T('We cannot divide by zero. Derive the parabola directly from equal distances.', 'பூச்சியத்தால் வகுக்க இயலாது. சமத் தொலைவுகளிலிருந்து பரவளையச் சமன்பாட்டைப் பெறுக.'),'theorems/parabola'],
      'definitions/classify':[T('What if the cut misses the apex and is horizontal?', 'உச்சி வழியே செல்லாத கிடைமட்ட வெட்டு எது?'),
        tex`z=1\Rightarrow x^2+y^2=1`,
        T('The plane is perpendicular to the cone axis. The section is a circle.', 'தளம் கூம்பின் அச்சுக்குச் செங்குத்து. வெட்டுமுகம் வட்டம்.'),'definitions/circle'],
      'formulas/classify':[T('Does a negative discriminant guarantee an ellipse?', 'பாகுபாட்டெண் எதிர்மம் எனில் எப்போதும் நீள்வட்டமா?'),
        tex`x^2+y^2=-1,\quad\Delta=-4`,
        T('No real point satisfies this equation. Check the constant after completing squares.', 'மெய்ப் புள்ளி எதுவும் இச்சமன்பாட்டை நிறைவு செய்யாது. வர்க்கத்தை நிறைவு செய்தபின் மாறிலியைச் சரிபார்க்க.'),'theorems/classify'],
      'theorems/classify':[T('Why do two straight lines appear?', 'இரு நேர்கோடுகள் ஏன் தோன்றுகின்றன?'),
        tex`x^2-y^2=(x-y)(x+y)=0`,
        T('Either factor may vanish. Both lines pass through the origin.', 'ஏதேனும் ஒரு காரணி பூச்சியமாகலாம். இரு கோடுகளும் ஆதி வழியே செல்கின்றன.'),'definitions/classify']
    };
    const check=checks[group+'/'+id];
    if (id==='focal-equation') return {
      check,symbol:'e',min:0.5,max:1.5,step:0.25,start:theorem?1.25:0.75,
      question:T('Keep F and L fixed. When can we divide by 1 − e²?',
        'F, L ஐ நிலையாக வைக்க. எப்போது 1 − e² ஆல் வகுக்கலாம்?'),
      hint:tex`F=(1,0),\quad L:x=-1`,
      draw:e=>{
        const view=conicView('ratio',e);
        view.result.push(tex`1-e^2=${1-e*e}`);
        if (e===1) view.reason=T('Parabola. The divisor is zero. Use PF = PM directly.',
          'பரவளையம். வகுத்தி பூச்சியம். PF = PM ஐ நேரடியாகப் பயன்படுத்துக.');
        return view;
      }
    };
    if (id==='classify') return {
      check,symbol:formula?'k':'m',min:formula?-2:0,max:2,step:formula?1:0.25,start:theorem?1.5:formula?-1:0.5,
      question:formula?T('When does the curve split into lines?', 'வளைவு எப்போது கோடுகளாகப் பிரியும்?'):
        theorem?T('Tilt the plane through the apex. Count the lines.', 'உச்சி வழியே செல்லும் தளத்தைச் சாய்க்க. கோடுகளை எண்ணுக.'):
        T('Tilt the cut. Compare the side view with the section.', 'வெட்டுத் தளத்தைச் சாய்க்க. பக்கத் தோற்றத்தையும் வெட்டுமுகத்தையும் ஒப்பிடுக.'),
      hint:formula?tex`x^2+ky^2=1`:tex`x^2+y^2=z^2,\quad z=mx${theorem?'':'+1'}`,
      draw:v=>sectionView(v,formula,theorem)
    };
    const ellipse=id==='ellipse';
    return {
      check,symbol:ellipse?'θ':'y',min:ellipse?0:-6,max:ellipse?360:6,step:ellipse?15:0.5,
      start:ellipse?(formula?0:theorem?60:90):(formula?5:theorem?-3:0),
      question:ellipse?T('Vary θ in degrees. What stays fixed as P moves?', 'θ ஐப் பாகைகளில் மாற்றுக. P நகரும்போது எது மாறாது?'):
        theorem?T('On the left branch, which focus is nearer?', 'இடது கிளையில் எந்தக் குவியம் அருகில் உள்ளது?'):
        T('Move P on the right branch. Compare the two distances.', 'வலது கிளையில் P ஐ நகர்த்துக. இரு தொலைவுகளையும் ஒப்பிடுக.'),
      hint:ellipse?tex`P=(5\cos\theta,3\sin\theta)`:tex`\frac{x^2}{9}-\frac{y^2}{16}=1`,
      draw:v=>focalView(ellipse,theorem?-1:1,v)
    };
  }

  // Extend the existing 5-3-4 and 3-4-5 textbook figures. F1 is always
  // the positive focus. Distances are measured before display rounding.
  function focalView(ellipse,side,v) {
    const c=ellipse?4:5, scale=ellipse?22:14, angle=v*Math.PI/180;
    const x=ellipse?5*Math.cos(angle):side*3*Math.hypot(1,v/4);
    const y=ellipse?3*Math.sin(angle):v;
    const xy=(u,w)=>[150+scale*u,104-scale*w];
    let body='<path class="axes" d="M8 104H292M150 8V200"/>';
    if (ellipse) body+='<ellipse cx="150" cy="104" rx="110" ry="66"/>';
    else for (const sign of [-1,1]) {
      const points=Array.from({length:141},(_,i)=>{
        const h=(i-70)/10;
        return xy(sign*3*Math.hypot(1,h/4),h);
      });
      body+=`<polyline points="${points.join(' ')}"/><path class="guide" d="M78 ${104-96*sign}L222 ${104+96*sign}"/>`;
    }
    const [px,py]=xy(x,y);
    const dist=[];
    for (const sign of [1,-1]) {
      const fx=xy(sign*c,0)[0];
      dist.push(Math.hypot(x-sign*c,y));
      body+=`<path class="${sign===1?'accent':'guide'}" d="M${fx} 104L${px} ${py}"/><circle class="point" cx="${fx}" cy="104" r="3"/><text x="${fx}" y="${y<0?88:125}">${sign===1?'F₁':'F₂'}</text>`;
    }
    body+=`<circle class="point" cx="${px}" cy="${py}" r="4"/><text x="${px+(x>=0?14:-14)}" y="${py+4}">P</text>`;
    const show=(d,i)=>tex`PF_${i+1}${Math.abs(d-Math.round(d))<1e-10?'=':'\\approx '}${Number(d.toFixed(2))}`;
    const result=[...dist.map(show),ellipse?tex`PF_1+PF_2=10`:tex`|PF_1-PF_2|=6`];
    const reason=ellipse?T('One distance grows as the other shrinks. Their sum is 2a.', 'ஒரு தொலைவு கூடும்போது மற்றது குறையும். கூடுதல் 2a.'):
      side>0?T('F₁ is nearer. Subtract PF₁ from PF₂.', 'F₁ அருகில் உள்ளது. PF₂ இலிருந்து PF₁ ஐக் கழிக்க.'):
      T('F₂ is nearer. The absolute difference is still 2a.', 'F₂ அருகில் உள்ளது. வித்தியாசத்தின் மட்டு இங்கும் 2a.');
    return {drawing:`<svg viewBox="0 0 300 208" role="img">${body}</svg>`,result,reason};
  }

  function sectionView(v,formula,apex) {
    const names={
      point:T('Single point','ஒரு புள்ளி'),line:T('Repeated line','இரட்டைக் கோடு'),
      lines:T('Intersecting lines','வெட்டும் கோடுகள்'),parallel:T('Parallel lines','இணைக் கோடுகள்'),
      circle:T('Circle','வட்டம்'),ellipse:T('Ellipse','நீள்வட்டம்'),
      parabola:T('Parabola','பரவளையம்'),hyperbola:T('Hyperbola','அதிபரவளையம்')
    };
    let body='',kind,result;
    const curve=(a,b,fn)=>{
      const points=Array.from({length:121},(_,i)=>fn(a+(b-a)*i/120));
      body+=`<polyline points="${points.join(' ')}"/>`;
    };
    if (formula) {
      body='<path class="axes" d="M16 96H284M150 6V186"/>';
      if (v>0) curve(0,2*Math.PI,t=>[150+62*Math.cos(t),96-62*Math.sin(t)/Math.sqrt(v)]);
      else for (const sign of [-1,1]) curve(-1.5,1.5,y=>[150+sign*54*Math.sqrt(1-v*y*y),96-54*y]);
      kind=v===0?'parallel':v<0?'hyperbola':v===1?'circle':'ellipse';
      result=[tex`\Delta=-4k=${-4*v}`,v===0?tex`x^2=1\Rightarrow x=\pm1`:tex`A=1,\ B=0,\ C=${v}`];
    } else {
      // INFINITY coneSlice in true in-plane distances u,v. The left panel
      // looks along the y axis. The right looks normal to the cutting plane.
      const h=apex?0:1, m=v, factor=Math.hypot(1,m);
      kind=apex?(m<1?'point':m===1?'line':'lines'):
        m===0?'circle':m<1?'ellipse':m===1?'parabola':'hyperbola';
      body='<path class="axes" d="M8 24L136 152M8 152L136 24M72 8V168M148 6V186"/>';
      const lo=Math.max(-64,(-78-20*h)/(m||0.01)),hi=Math.min(64,(78-20*h)/(m||0.01));
      body+=`<path class="accent" d="M${72+lo} ${88-20*h-m*lo}L${72+hi} ${88-20*h-m*hi}"/><circle cx="72" cy="88" class="point" r="3"/>`;
      const limit=m>1 && !apex?8:5;
      const bounds=[-limit,limit];
      if (apex) bounds.push(0);
      else for (const d of [1-m,-1-m]) {
        if (!d) continue;
        const root=factor/d;
        if (Math.abs(root)<limit) bounds.push(root);
      }
      bounds.sort((a,b)=>a-b);
      const square=u=>(h+m*u/factor)**2-(u/factor)**2;
      // Fit both branches in the same frame without joining across gaps.
      const centre=!apex && m<1?factor*m/(1-m*m):0;
      const unit=!apex && m<1?59*(1-m*m)/factor:65/limit;
      if (kind==='point') body+='<circle class="point" cx="224" cy="88" r="4"/>';
      else for (let i=1;i<bounds.length;i++) {
        const a=bounds[i-1],b=bounds[i];
        if (square((a+b)/2)<0) continue;
        for (const sign of kind==='line'?[1]:[1,-1]) curve(a,b,u=>
          [224+unit*(u-centre),88-sign*unit*Math.sqrt(Math.max(0,square(u)))]);
      }
      body+=`<text x="72" y="184">${T('Side','பக்கம்')}</text><text x="224" y="184">${T('Section','வெட்டு')}</text>`;
      result=[tex`m=${m}${m===1?'=':m<1?'<':'>'}1`];
    }
    const reason=names[kind]+(kind==='parallel'?T(' · Check degeneracy before naming a parabola.', ' · பரவளையம் எனக் கூறுமுன் சிதைவைச் சரிபார்க்க.'):
      apex?T(' · The cut passes through the apex.', ' · தளம் உச்சி வழியே செல்கிறது.'):
      kind==='parabola'?T(' · The cut is parallel to a generator.', ' · தளம் ஆக்கிக்கு இணையாக உள்ளது.'):'');
    return {drawing:`<svg viewBox="0 0 300 194" role="img">${body}</svg>`,result,reason};
  }

  const contactRoutes = new Set(['parameters','normals','central','slope','perpendicular','contact-count','reflection']
    .flatMap(id=>(id==='parameters'?['definitions','formulas','theorems']:['formulas','theorems'])
      .map(group=>'library-5/'+group+'/'+id)));

  function contactLesson(route) {
    const [,group,id]=route.split('/');
    const theorem=group==='theorems', key=group+'/'+id;
    const parabola=tex`y^2=4x,\quad P=(t^2,2t)`;
    const ellipse=tex`P=(5\cos\theta,3\sin\theta)`;
    const activities={
      'definitions/parameters':['t',-2,2,0.25,1,parabola,T('How does one number move both coordinates?', 'ஓர் எண் இரு ஆயங்களையும் எவ்வாறு மாற்றுகிறது?')],
      'formulas/parameters':['θ',0,360,15,60,ellipse,T('Turn θ in degrees. Which coordinate reaches 5?', 'θ ஐப் பாகைகளில் மாற்றுக. எந்த ஆயம் 5 ஐ அடையும்?')],
      'theorems/parameters':['t',-2,2,0.25,-1.5,parabola,T('Reverse t. Does P still satisfy the equation?', 't இன் குறியை மாற்றுக. P சமன்பாட்டை இன்னும் நிறைவு செய்யுமா?')],
      'formulas/normals':['t',-2,2,0.25,1,parabola,T('When is the normal horizontal?', 'செங்கோடு எப்போது கிடைமட்டமாகும்?')],
      'theorems/normals':['k',-3,3,0.25,0,tex`Q=(5,k),\quad t^3-3t=k`,T('How many normals pass through Q?', 'Q வழியே எத்தனை செங்கோடுகள் செல்லும்?')],
      'formulas/central':['θ',0,360,15,30,ellipse,T('Move θ in degrees. Does the normal always pass through O?', 'θ ஐப் பாகைகளில் மாற்றுக. செங்கோடு எப்போதும் O வழியே செல்லுமா?')],
      'theorems/central':['y',-5,5,0.5,2,tex`\frac{x^2}{9}-\frac{y^2}{16}=1`,T('Move P to the right vertex. Which line is vertical?', 'P ஐ வலது முனைக்கு நகர்த்துக. எந்தக் கோடு செங்குத்தாகும்?')],
      'formulas/slope':['m',-2,2,0.5,1,tex`y^2=4x,\quad y=mx+c`,T('Try a zero slope. Can this tangent exist?', 'சாய்வைப் பூச்சியமாக்குக. இத்தொடுகோடு அமையுமா?')],
      'theorems/slope':['t',-2,2,0.25,0,tex`ty=x+t^2`,T('What happens to the slope at the vertex?', 'முனையில் சாய்வுக்கு என்ன நிகழும்?')],
      'formulas/perpendicular':['k',-1.5,1.5,0.25,0,tex`Q=(-1,k),\quad y^2=4x`,T('Move Q on the directrix. Does the angle change?', 'இயக்குவரையில் Q ஐ நகர்த்துக. கோணம் மாறுமா?')],
      'theorems/perpendicular':['k',-1.5,1.5,0.25,1,tex`t^2-kt-1=0`,T('Compare the slopes of the two tangents from Q.', 'Q இலிருந்து வரையும் இரு தொடுகோடுகளின் சாய்வுகளை ஒப்பிடுக.')],
      'formulas/contact-count':['h',-4,2,0.5,-1,tex`Q=(h,0),\quad y^2=4x`,T('Move Q through the vertex. Count the contacts.', 'முனை வழியே Q ஐ நகர்த்துக. தொடுபுள்ளிகளை எண்ணுக.')],
      'theorems/contact-count':['h',-3,3,0.25,0,tex`\frac{x^2}{4}+y^2=1,\quad Q=(h,0)`,T('Do four normal contacts give four lines?', 'நான்கு தொடுபுள்ளிகள் நான்கு செங்கோடுகளைத் தருமா?')],
      'formulas/reflection':['t',-1.75,1.75,0.25,1,parabola,T('Where does a horizontal ray go after hitting P?', 'கிடைமட்டக் கதிர் P இல் பட்டபின் எங்கு செல்கிறது?')],
      'theorems/reflection':['θ',15,165,15,75,ellipse,T('Move θ in degrees. Follow the ray from F₁.', 'θ ஐப் பாகைகளில் மாற்றுக. F₁ இலிருந்து வரும் கதிரைப் பின்தொடர்க.')]
    };
    const checks={
      'definitions/parameters':[T('What changes at t = −2?', 't = −2 எனில் என்ன மாறும்?'),tex`P=(4,-4)`,
        T('The square keeps x positive. The height changes sign.', 'வர்க்கத்தால் x நேர்மமாகும். உயரத்தின் குறி மாறும்.'),'theorems/parameters'],
      'formulas/parameters':[T('Where is P at a quarter turn?', 'கால் சுற்றில் P எங்கே?'),tex`P=(5\cdot0,3\cdot1)=(0,3)`,
        T('Cosine vanishes and sine reaches one.', 'கொசைன் பூச்சியமாகும். சைன் ஒன்றை அடையும்.'),'formulas/ellipse'],
      'theorems/parameters':[T('Can you recover t from the height?', 'உயரத்திலிருந்து t ஐக் காணலாமா?'),tex`y=2t\Rightarrow t=\frac y2`,
        T('The height keeps the sign that squaring loses.', 'வர்க்கமாக்கும்போது மறையும் குறியை உயரம் காட்டும்.'),'formulas/normals'],
      'formulas/normals':[T('At t = 0, what is the normal?', 't = 0 எனில் செங்கோடு எது?'),tex`y+0x=0\Rightarrow y=0`,
        T('The tangent is vertical, so the normal is the horizontal axis.', 'தொடுகோடு செங்குத்து. எனவே கிடை அச்சே செங்கோடு.'),'theorems/slope'],
      'theorems/normals':[T('Why only two lines at k = 2?', 'k = 2 இல் ஏன் இரு கோடுகள் மட்டும்?'),tex`(t-2)(t+1)^2=0`,
        T('The repeated root −1 gives the same line twice.', 'மீண்டும் வரும் மூலம் −1 ஒரே கோட்டை இருமுறை தரும்.'),'theorems/contact-count'],
      'formulas/central':[T('Which normal passes through the right vertex?', 'வலது முனை வழியே செல்லும் செங்கோடு எது?'),tex`P=(5,0)\Rightarrow y=0`,
        T('The tangent is x = 5. Its perpendicular is horizontal.', 'தொடுகோடு x = 5. அதற்குச் செங்குத்தான கோடு கிடைமட்டம்.'),'theorems/central'],
      'theorems/central':[T('Why avoid division by the height?', 'உயரத்தால் வகுப்பதை ஏன் தவிர்க்கிறோம்?'),tex`P=(3,0),\quad x=3`,
        T('The height is zero but the vertex tangent still exists.', 'உயரம் பூச்சியம். எனினும் முனையில் தொடுகோடு உண்டு.'),'formulas/slope'],
      'formulas/slope':[T('Where does slope −1 touch?', 'சாய்வு −1 எனில் தொடுபுள்ளி எது?'),tex`y=-x-1,\quad P=(1,-2)`,
        T('The point satisfies both the line and the parabola.', 'புள்ளி கோடு, பரவளையம் ஆகிய இரண்டிலும் உள்ளது.'),'theorems/slope'],
      'theorems/slope':[T('Is zero slope the same as vertical?', 'பூச்சியச் சாய்வும் செங்குத்தும் ஒன்றா?'),tex`t=0\Rightarrow x=0`,
        T('A vertical line has undefined slope. Zero slope means horizontal.', 'செங்குத்துக் கோட்டின் சாய்வு வரையறுக்கப்படாது. பூச்சியச் சாய்வு கிடைமட்டம்.'),'formulas/normals'],
      'formulas/perpendicular':[T('What happens at k = 0?', 'k = 0 எனில் என்ன நிகழும்?'),tex`t^2=1\Rightarrow t=\pm1`,
        T('The contacts have opposite heights and equal x coordinates.', 'தொடுபுள்ளிகளின் உயரங்கள் எதிரெண்கள். x ஆயங்கள் சமம்.'),'theorems/perpendicular'],
      'theorems/perpendicular':[T('Why does the angle stay fixed?', 'கோணம் ஏன் மாறுவதில்லை?'),tex`m_1m_2=\frac1{t_1t_2}=-1`,
        T('The constant term fixes the product even as the roots move.', 'மூலங்கள் மாறினாலும் மாறிலி உறுப்பு பெருக்கற்பலனை நிர்ணயிக்கும்.'),'formulas/contact-count'],
      'formulas/contact-count':[T('Why one contact at the origin?', 'ஆதியில் ஏன் ஒரு தொடுபுள்ளி மட்டும்?'),tex`t^2=0\Rightarrow t=0`,
        T('Both roots give the vertex and the same vertical tangent.', 'இரு மூலங்களும் ஒரே முனையையும் செங்குத்துத் தொடுகோட்டையும் தருகின்றன.'),'theorems/normals'],
      'theorems/contact-count':[T('At the centre, how many normal lines?', 'மையத்தில் எத்தனை செங்கோடுகள்?'),tex`x=0,\quad y=0`,
        T('Opposite vertices share a line. Four contacts give two axes.', 'எதிர் முனைகளுக்கு ஒரே கோடு. நான்கு தொடுபுள்ளிகள் இரு அச்சுகளைத் தரும்.'),'formulas/central'],
      'formulas/reflection':[T('What if the light starts at F?', 'ஒளி F இலிருந்து புறப்பட்டால்?'),tex`F=(1,0)`,
        T('Reverse the path. The outgoing beam is parallel to the axis.', 'பாதையைத் திருப்புக. வெளிச்செல்லும் கதிர் அச்சுக்கு இணையாகும்.'),'theorems/reflection'],
      'theorems/reflection':[T('Does the total path length change?', 'மொத்தப் பாதை நீளம் மாறுமா?'),tex`F_1P+PF_2=2a=10`,
        T('The ellipse keeps the sum fixed at every contact.', 'நீள்வட்டத்தில் ஒவ்வொரு தொடுபுள்ளியிலும் கூடுதல் மாறாது.'),'theorems/ellipse']
    };
    const [symbol,min,max,step,start,hint,question]=activities[key];
    return {symbol,min,max,step,start,hint,question,check:checks[key],draw:v=>contactView(id,theorem,symbol,v)};
  }

  // At Q=(5,k) the normal cubic is t³−3t=k. Count each repeated
  // parameter once, and avoid a numerical root search near a double root.
  function normalRoots(k) {
    if (Math.abs(k)===2) return k>0?[-1,2]:[-2,1];
    if (Math.abs(k)>2) return [Math.sign(k)*2*Math.cosh(Math.acosh(Math.abs(k)/2)/3)];
    return [0,1,2].map(i=>2*Math.cos((Math.acos(k/2)+2*i*Math.PI)/3));
  }

  function contactView(id,theorem,symbol,v) {
    const central=id==='central', reflect=id==='reflection', count=id==='contact-count';
    const ellipse=symbol==='θ', small=count && theorem;
    const rad=v*Math.PI/180, round=x=>Number(x.toFixed(2));
    const E=[5*Math.cos(rad),3*Math.sin(rad)];
    const coordinates=([x,y])=>{
      const exact=[x,y].every(z=>Math.abs(z-round(z))<1e-10);
      return tex`P${exact?'=':'\\approx '}(${round(x)},${round(y)})`;
    };
    if (id==='parameters' && ellipse) {
      const view=focalView(true,1,v);
      view.result=[coordinates(E),tex`\frac{x^2}{25}+\frac{y^2}{9}=1`];
      view.reason=T('The horizontal reach is 5. The vertical reach is 3.', 'கிடைத் திசையில் அதிகபட்சத் தொலைவு 5. செங்குத்துத் திசையில் 3.');
      return view;
    }
    const scale=small?36:ellipse?21:17, ox=central||small||ellipse?150:105;
    const xy=([x,y])=>[ox+scale*x,104-scale*y];
    const move=([x,y],[u,w],k)=>[x+k*u,y+k*w];
    const unit=d=>d.map(x=>x/Math.hypot(...d));
    const rotate=([x,y])=>[-y,x];
    let body=`<path class="axes" d="M5 104H295M${ox} 5V203"/>`;
    const segment=(p,q,c='')=>{body+=`<path class="${c}" d="M${xy(p)}L${xy(q)}"/>`;};
    const line=(p,d,c)=>segment(move(p,d,-24),move(p,d,24),c);
    const mark=(p,label='',dx=12,dy=-7)=>{
      const [x,y]=xy(p);
      body+=`<circle class="point" cx="${x}" cy="${y}" r="3.5"/>`;
      if (label) body+=`<text x="${x+dx}" y="${y+dy}">${label}</text>`;
    };
    const ray=(p,q,c)=>{
      segment(p,q,c);
      const d=unit([q[0]-p[0],q[1]-p[1]]), tip=move(p,[q[0]-p[0],q[1]-p[1]],0.56);
      for (const s of [-1,1]) segment(tip,move(move(tip,d,-0.32),rotate(d),s*0.18),c);
    };
    const curve=fn=>{
      const pts=Array.from({length:161},(_,i)=>xy(fn((i-80)/80)));
      body+=`<polyline points="${pts.join(' ')}"/>`;
    };
    const par=t=>[t*t,2*t];
    const finish=(result,reason)=>({drawing:`<svg viewBox="0 0 300 208" overflow="hidden" role="img">${body}</svg>`,result,reason});
    if (ellipse||small) body+=`<ellipse cx="150" cy="104" rx="${scale*(small?2:5)}" ry="${scale*(small?1:3)}"/>`;
    else if (central) for (const sign of [-1,1]) curve(t=>[sign*3*Math.hypot(1,1.5*t),6*t]);
    else curve(t=>par(3*t));

    if (small) {
      // For k=0 the normal condition factors as v(4h−3u)=0.
      const u=4*v/3, y=Math.sqrt(Math.max(0,1-u*u/4));
      line([0,0],[1,0],'accent');
      mark([-2,0]); mark([2,0]);
      if (y>0) for (const sign of [-1,1]) {
        const p=[u,sign*y];
        line(p,[u/4,sign*y],'accent'); mark(p);
      }
      mark([v,0],'Q',0,21);
      const lines=y===0?1:v===0?2:3;
      return finish([tex`v(${4*v}-3u)=0`],T(
        `${y?4:2} contacts, ${lines} distinct normal ${lines===1?'line':'lines'}. Both horizontal vertices share one line.`,
        `${y?4:2} தொடுபுள்ளிகள், ${lines} வெவ்வேறு செங்கோடுகள். கிடை முனைகளுக்கு ஒரே செங்கோடு.`));
    }
    if (central) {
      const p=ellipse?E:[3*Math.hypot(1,v/4),v];
      const normal=ellipse?[p[0]/25,p[1]/9]:[p[0]/9,-p[1]/16];
      line(p,unit(normal),'guide'); line(p,unit(rotate(normal)),'accent');
      mark([0,0],'O',-12,17); mark(p,'P',p[0]<0?-14:14,p[1]<0?12:-7);
      return finish([coordinates(p),Math.abs(p[1])<1e-9?`x=${round(p[0])}`:
        ellipse?tex`\frac{ux}{25}+\frac{vy}{9}=1`:tex`\frac{ux}{9}-\frac{vy}{16}=1`],
        T('P = (u, v). The purple tangent meets the dashed normal at 90°.', 'P = (u, v). ஊதா தொடுகோடும் கோடிட்ட செங்கோடும் 90° கோணத்தில் சந்திக்கும்.'));
    }
    if (reflect) {
      const p=ellipse?E:par(v), from=ellipse?[4,0]:[9,p[1]], to=ellipse?[-4,0]:[1,0];
      const normal=unit(ellipse?[p[0]/25,p[1]/9]:[1,-v]);
      line(p,normal,'guide'); ray(from,p,''); ray(p,to,'accent');
      mark(p,'P',-12,p[1]<0?14:-10);
      if (ellipse) mark(from,'F₁',0,20);
      mark(to,ellipse?'F₂':'F',0,20);
      const incoming=unit([p[0]-from[0],p[1]-from[1]]);
      const cosine=Math.abs(incoming[0]*normal[0]+incoming[1]*normal[1]);
      const angle=round(Math.acos(Math.min(1,cosine))*180/Math.PI);
      return finish([angle===0?tex`i=r=0^\circ`:tex`i=r\approx ${angle}^\circ`],
        T('Measure both angles from the dashed normal. Purple shows the reflected ray.',
          'இரு கோணங்களையும் கோடிட்ட செங்கோட்டிலிருந்து அளக்க. ஊதா நிறம் பிரதிபலித்த கதிரைக் காட்டும்.'));
    }
    if (id==='normals' && theorem) {
      const roots=normalRoots(v);
      for (const t of roots) {line(par(t),[1,-t],'accent'); mark(par(t));}
      mark([5,v],'Q',15,-8);
      return finish([tex`t^3-3t=${v}`],roots.length===3?T('Three distinct roots give three normals.', 'மூன்று வெவ்வேறு மூலங்கள் மூன்று செங்கோடுகளைத் தரும்.'):
        roots.length===2?T('Two normals. Count the repeated root once.', 'இரு செங்கோடுகள். இரட்டை மூலத்தை ஒருமுறை எண்ணுக.'):
          T('One real root gives one normal.', 'ஒரு மெய் மூலம் ஒரு செங்கோட்டைத் தரும்.'));
    }
    if (count || id==='perpendicular') {
      const h=count?v:-1, k=count?0:v, D=k*k-4*h;
      const roots=D<0?[]:D===0?[k/2]:[(k+Math.sqrt(D))/2,(k-Math.sqrt(D))/2];
      if (!count) line([-1,0],[0,1],'guide');
      for (const t of roots) {
        line(par(t),[t,1],'accent');
        mark(par(t),count?'':t>0?'A':'B',12,t>0?-6:14);
      }
      mark([h,k],'Q',-13,-8);
      if (count) return finish([tex`t^2=${-h}`],D<0?T('No real contacts.', 'மெய்த் தொடுபுள்ளிகள் இல்லை.'):
        D===0?T('One contact at the vertex.', 'முனையில் ஒரு தொடுபுள்ளி.'):T('Two distinct contacts.', 'இரு வெவ்வேறு தொடுபுள்ளிகள்.'));
      return finish([tex`t_1t_2=-1,\quad m_1m_2=-1`,tex`\angle AQB=90^\circ`],
        T('The two contacts A and B stay on the parabola. Q stays on the directrix.',
          'A, B தொடுபுள்ளிகள் பரவளையத்திலும் Q இயக்குவரையிலும் உள்ளன.'));
    }
    if (symbol==='m' && !v) return finish(['m=0'],T('No horizontal tangent. The vertex tangent is vertical.',
      'கிடைமட்டத் தொடுகோடு இல்லை. முனையில் தொடுகோடு செங்குத்து.'));
    const t=symbol==='m'?1/v:v, p=par(t);
    if (id==='parameters') {
      segment([p[0],0],p,'guide');segment([0,p[1]],p,'guide');mark(p,'P');
      return finish([`P=(${p[0]},${p[1]})`,tex`y^2=4x=${4*p[0]}`],
        T('The sign of t determines the sign of y. The square keeps x nonnegative.',
          't இன் குறியே y இன் குறி. வர்க்கத்தால் x எதிரற்றதாகும்.'));
    }
    line(p,[t,1],'accent');
    if (id==='normals') line(p,[1,-t],'guide');
    mark(p,'P');
    if (id==='normals') return finish([tex`m_n=${-t}`,tex`y+tx=${2*t+t**3}`],
      T('The dashed normal has slope −t. The purple line is the tangent.', 'கோடிட்ட செங்கோட்டின் சாய்வு −t. ஊதா கோடு தொடுகோடு.'));
    return finish([coordinates(p),!t?'x=0':tex`m${Math.abs(round(1/t)-1/t)<1e-10?'=':'\\approx '}${round(1/t)},\quad c\approx ${round(t)}`],
      !t?T('The tangent is vertical. Its slope is undefined.', 'தொடுகோடு செங்குத்து. சாய்வு வரையறுக்கப்படாது.'):
        T('The slope and intercept are reciprocals here.', 'இங்கு சாய்வும் வெட்டுத்துண்டும் ஒன்றுக்கொன்று தலைகீழ் மதிப்புகள்.'));
  }

  const foundationRoutes = new Set([
    ...['vector','work','torque'].flatMap(id=>['definitions','formulas'].map(g=>'library-6/'+g+'/'+id)),
    ...['laws','triangle'].flatMap(id=>['formulas','theorems'].map(g=>'library-6/'+g+'/'+id))
  ]);
  const tripleRoutes = new Set(['library-6/definitions/determinant',
    ...['determinant','cyclic','linear','flat','dependent','scale'].flatMap(id=>
      ['formulas','theorems'].map(group=>'library-6/'+group+'/'+id))
  ]);

  function tripleLesson(route) {
    const [,group,id]=route.split('/');
    const [start,question,...check]={
      'definitions/determinant':[-1,T('Move h through zero. Can volume be negative?', 'h ஐப் பூச்சியம் வழியே நகர்த்துக. கனஅளவு எதிர்மமாகுமா?'),
        T('Why take the absolute value?', 'ஏன் தனிமதிப்பு எடுக்கிறோம்?'),tex`V=|-6|=6`,
        T('The sign tells us which side of the base the edge reaches.', 'விளிம்பு அடித்தளத்தின் எப்பக்கம் செல்கிறது என்பதைக் குறி காட்டும்.'),'formulas/determinant'],
      'formulas/determinant':[2,T('What does one extra unit of h add to the product?', 'h ஒன்று அதிகரித்தால் முப்பெருக்கல் எவ்வளவு கூடும்?'),
        T('Where does six come from?', 'ஆறு எங்கிருந்து வந்தது?'),tex`|2\hat i\times3\hat j|=2(3)=6`,
        T('The perpendicular base edges form a rectangle.', 'செங்குத்தான அடிவிளிம்புகள் செவ்வகத்தை உருவாக்கும்.'),'theorems/determinant'],
      'theorems/determinant':[1,T('Which determinant row changes with h?', 'h உடன் அணிக்கோவையின் எந்த நிரை மாறும்?'),
        T('Which cofactor multiplies h?', 'h ஐப் பெருக்கும் இணைக்காரணி எது?'),tex`C_{33}=2(3)-0(0)=6`,
        T('Delete row three and column three to see the base determinant.', 'மூன்றாம் நிரையையும் மூன்றாம் நிரலையும் நீக்கினால் அடித்தள அணிக்கோவை கிடைக்கும்.'),'formulas/cyclic'],
      'formulas/cyclic':[1,T('Try orders 1 to 3. Does the sign change?', '1 முதல் 3 வரை முயல்க. குறி மாறுமா?'),
        T('Where does the first vector go in a cycle?', 'சுழற்சியில் முதல் வெக்டர் எங்கே செல்லும்?'),tex`[a,b,c]=[b,c,a]`,
        T('Move it to the end and keep the other two in order.', 'மற்ற இரண்டின் வரிசையை மாற்றாமல் முதலாவதைக் கடைசிக்கு நகர்த்துக.'),'theorems/cyclic'],
      'theorems/cyclic':[4,T('Compare orders 1 and 4. Which pair swapped?', '1, 4 வரிசைகளில் எந்த இரு வெக்டர்கள் இடம் மாறின?'),
        T('Why do two swaps restore the sign?', 'இருமுறை மாற்றினால் பழைய குறி வருவது ஏன்?'),tex`(-1)(-1)=1`,
        T('Each row exchange multiplies the determinant by minus one.', 'ஒவ்வொரு நிரை மாற்றத்திலும் அணிக்கோவை மதிப்பை எதிர் ஒன்றால் பெருக்குகிறோம்.'),'definitions/determinant'],
      'formulas/linear':[1,T('Which t cancels the initial height?', 'எந்த t தொடக்க உயரத்தைப் பூச்சியமாக்கும்?'),
        T('Why does the horizontal part add nothing?', 'கிடைக் கூறு ஏன் பங்களிப்பதில்லை?'),tex`[\hat i,\hat j,\hat i]=0`,
        T('Two rows are identical.', 'இரு நிரைகளும் ஒரே மாதிரியானவை.'),'theorems/linear'],
      'theorems/linear':[-1,T('Increase t by one. How much does the product grow?', 't ஒன்றால் கூடினால் முப்பெருக்கல் எவ்வளவு கூடும்?'),
        T('Which two rows stay fixed?', 'எந்த இரு நிரைகள் மாறாது?'),tex`L(c)=[\hat i,\hat j,c]`,
        T('The first two stay fixed, so the third row has constant cofactors.', 'முதல் இரு நிரைகள் மாறாததால் மூன்றாம் நிரையின் இணைக்காரணிகள் மாறா.'),'formulas/flat'],
      'formulas/flat':[0,T('When does the solid collapse into a plane?', 'எப்போது திண்மம் ஒரே தளத்தில் அமையும்?'),
        T('Must an edge be zero?', 'ஒரு விளிம்பு பூச்சியமாக வேண்டுமா?'),tex`[\hat i,\hat j,\hat i+\hat j]=0`,
        T('No. A diagonal of the base is already in its plane.', 'இல்லை. அடித்தளத்தின் மூலைவிட்டம் அதே தளத்தில் உள்ளது.'),'theorems/flat'],
      'theorems/flat':[-2,T('Below the base, are the edges coplanar?', 'விளிம்பு அடித்தளத்திற்குக் கீழே சென்றால் மூன்றும் ஒருதளத்தில் அமையுமா?'),
        T('What if the base edges are parallel?', 'அடிவிளிம்புகள் இணையாக இருந்தால்?'),tex`a\times b=\vec0`,
        T('The base area is then zero for every height.', 'எந்த உயரத்திற்கும் அடிப்பரப்பு பூச்சியம்.'),'formulas/dependent'],
      'formulas/dependent':[0,T('When does c equal a plus b?', 'எப்போது c என்பது a, b இன் கூடுதலாகும்?'),
        T('Which coefficients give zero then?', 'அப்போது எந்தக் கெழுக்கள் பூச்சியத்தைத் தரும்?'),tex`a+b-c=\vec0`,
        T('At least one coefficient must be nonzero.', 'குறைந்தது ஒரு கெழுவாவது பூச்சியமற்றதாக வேண்டும்.'),'theorems/dependent'],
      'theorems/dependent':[1,T('Can a and b alone produce a vertical step?', 'a, b மட்டும் செங்குத்து நகர்வைத் தருமா?'),
        T('What forces the coefficient of c to vanish?', 'c இன் கெழு ஏன் பூச்சியமாக வேண்டும்?'),tex`th=0,\ h\ne0\Rightarrow t=0`,
        T('Only c has a vertical part when h is nonzero.', 'h பூச்சியமற்றபோது c இல் மட்டுமே செங்குத்துக் கூறு உள்ளது.'),'formulas/scale'],
      'formulas/scale':[2,T('Compare t = 2 and −2. What stays equal?', 't மதிப்புகள் 2, −2 எனில் எது மாறாது?'),
        T('Which factor scales physical volume?', 'கனஅளவை மாற்றும் காரணி எது?'),tex`V'=|\det M|V`,
        T('A negative factor also reverses orientation.', 'எதிர்மக் காரணி அமைவுத் திசையையும் மாற்றும்.'),'theorems/scale'],
      'theorems/scale':[0,T('Set t to zero. Why does the volume vanish?', 't ஐப் பூச்சியமாக்குக. கனஅளவு ஏன் மறைகிறது?'),
        T('Can a flat original become solid this way?', 'தட்டையான அமைப்பு இம்முறையில் திண்மமாகுமா?'),tex`\det(M)\cdot0=0`,
        T('Combinations of coplanar edges stay in their plane.', 'ஒருதள விளிம்புகளின் நேரியல் சேர்க்கைகள் அதே தளத்தில் அமையும்.'),'definitions/determinant']
    }[group+'/'+id];
    const [symbol,min,max,hint]={
      determinant:['h',-3,3,tex`a=2\hat i,\ b=3\hat j,\ c=h\hat k`],
      cyclic:['n',1,6,tex`a=\hat i,\ b=\hat j,\ c=\hat k`],
      linear:['t',-3,2,tex`c=\hat i+(1+t)\hat k`],
      flat:['h',-3,3,tex`a=\hat i,\ b=\hat j,\ c=a+b+h\hat k`],
      dependent:['h',-3,3,tex`a=\hat i,\ b=\hat j,\ c=a+b+h\hat k`],
      scale:['t',-2,2,tex`a=\hat i,\ b=\hat j,\ c=2t\hat k`]
    }[id];
    return {id,start,question,check,symbol,min,max,hint,step:1,draw:v=>tripleView(id,v)};
  }

  function tripleView(id,v) {
    const order=['abc','bca','cab','bac','acb','cba'];
    const cyclic=id==='cyclic', scale=id==='scale', linear=id==='linear';
    const diagonal=id==='flat'||id==='dependent';
    const h=cyclic?1:scale?2*v:linear?1+v:v;
    const base=id==='determinant'?6:1;
    const signed=cyclic && v>3?-1:base*h;
    const names=cyclic?order[v-1]:'abc';
    // Oblique projection, with the same right-handed axes as the volume figure.
    const a=base===6?[42,28]:[36,24], b=base===6?[132,0]:[78,0];
    const add=([x,y],[u,w])=>[x+u,y+w];
    const foot=diagonal?add(a,b):linear?a:[0,0];
    const c=add(foot,[0,-h*(cyclic?64:scale?16:22)]);
    const corners=[[0,0],a,add(a,b),b];
    const face=shift=>corners.map(p=>add(p,shift).join(',')).join(' ');
    const stroke=(p,q,cls)=>`<path class="${cls}" d="M${p}L${q}"/>`;
    const label=([x,y],name,dx,dy)=>`<text x="${x+dx}" y="${y+dy}">${name}</text>`;
    const mark=k=>cyclic?(names.indexOf(k)+1)+'.'+k:k;
    const ox=150-(a[0]+b[0]+foot[0])/2, oy=100-(a[1]+foot[1]+c[1])/2;
    const drawing=`<svg role="img" viewBox="0 0 300 200"><g transform="translate(${ox} ${oy})">
      <polygon points="${face([0,0])}" fill="#d9eee6"/>
      ${h?`<polygon points="${face(c)}" fill="#f2e3ef" fill-opacity=".55" class="accent"/>
        ${corners.map(p=>stroke(p,add(p,c),'axes')).join('')}`:''}
      ${h&&(linear||diagonal)?stroke(foot,c,'guide'):''}
      ${stroke([0,0],c,'accent')}<circle cx="0" cy="0" r="3" class="point"/>
      <circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#793974" stroke="none"/>
      ${label(a,mark('a'),-10,17)}${label(b,mark('b'),15,4)}
      ${label(c,mark('c'),linear||diagonal?16:-18,4)}
      </g></svg>`;
    let result=[tex`S=6(${h})=${signed}`,tex`V=|S|=${Math.abs(signed)}`];
    let reason=h===0?T('Zero height, zero volume.', 'உயரமும் கனஅளவும் பூச்சியம்.'):
      h<0?T('Below the base. The product is negative.', 'அடித்தளத்திற்குக் கீழே. முப்பெருக்கல் எதிர்மம்.'):
      T('Above the base. The product is positive.', 'அடித்தளத்திற்கு மேலே. முப்பெருக்கல் நேர்மம்.');
    if(cyclic){
      result=[tex`[${names.split('').join(',')}] =${signed}`,tex`V=1`];
      reason=v<=3?T('Cyclic order preserves orientation.', 'சுழற்சி வரிசையில் அமைவுத் திசை மாறாது.'):
        T('One swap from abc reverses the sign.', 'abc இல் ஒரு பரிமாற்றம் குறியை மாற்றும்.');
    }else if(linear){
      result=[tex`[\hat i,\hat j,c]=1+(${v})=${h}`,tex`V=${Math.abs(h)}`];
      reason=T('With i and j fixed, only height contributes.', 'i, j மாறாதபோது உயரம் மட்டுமே பங்களிக்கும்.');
    }else if(diagonal){
      result=[id==='flat'?tex`[a,b,c]=${h}`:tex`c-a-b=${h}\hat k`,tex`V=${Math.abs(h)}`];
      reason=h?T('The third edge leaves the plane. Independent.', 'மூன்றாம் விளிம்பு தளத்தில் இல்லை. நேரியல் சார்பற்றவை.'):
        T('The third edge is the base diagonal. Dependent.', 'மூன்றாம் விளிம்பு அடித்தள மூலைவிட்டம். நேரியல் சார்புடையவை.');
    }else if(scale){
      result=[tex`S'=(${v})(2)=${h}`,tex`V'=${Math.abs(h)}`];
      reason=T('Scale the original third edge 2k by t.', 'மூன்றாம் விளிம்பு 2k ஐ t ஆல் பெருக்குக.');
    }
    return {drawing,result,reason};
  }


  const identityRoutes = new Set(['library-6/definitions/nested',
    ...['nested','expansion','jacobi','lagrange'].flatMap(id=>
      ['formulas','theorems'].map(group=>'library-6/'+group+'/'+id))
  ]);

  function identityLesson(route) {
    const [,group,id]=route.split('/');
    const [start,question,...check]={
      'definitions/nested':[1,T('Move t. When do both groupings agree?', 't ஐ மாற்றுக. இரு அடைப்புக்குறி முறைகளும் எப்போது ஒரே விடை தரும்?'),
        T('Which operation comes first?', 'எந்தச் செயலை முதலில் செய்வது?'),
        tex`b\times c=\hat i\times\hat j=\hat k`,
        T('In the right grouping, cross b with c first.', 'வலப்புற அடைப்புக்குறியில் முதலில் b, c இன் குறுக்குப் பெருக்கலைக் காண்க.'),'formulas/nested'],
      'formulas/nested':[-2,T('Which grouping stays fixed as t changes?', 't மாறும்போது எந்த விடை மாறாது?'),
        T('Why does the left grouping stay fixed?', 'இடப்புற அடைப்புக்குறியின் விடை ஏன் மாறாது?'),
        tex`(t\hat i+\hat j)\times\hat i=-\hat k`,
        T('Crossing i with itself removes the term containing t.', 'i ஐ அதனுடனேயே குறுக்குப் பெருக்குவதால் t உள்ள உறுப்பு நீங்கும்.'),'formulas/expansion'],
      'theorems/nested':[2,T('Increase t by one. Which component changes?', 't ஐ ஒன்றால் கூட்டுக. எந்தக் கூறு மாறும்?'),
        T('What does one extra i contribute?', 'கூடுதலான ஓர் i இன் பங்கு என்ன?'),
        tex`\hat i\times(\hat i\times\hat j)=-\hat j`,
        T('With the inner pair fixed, the extra term adds separately.', 'உள் சோடி நிலையாக இருக்கும்போது கூடுதல் உறுப்பின் பங்கைத் தனியே கூட்டலாம்.'),'theorems/expansion'],
      'formulas/expansion':[2,T('Which term turns the arrow downwards?', 'எந்த உறுப்பு அம்பைக் கீழ்நோக்கித் திருப்புகிறது?'),
        T('Which dot product multiplies b?', 'எந்தப் புள்ளிப் பெருக்கல் b இன் கெழு?'),
        tex`a\cdot c=(t,1,0)\cdot(0,1,0)=1`,
        T('Keep b and take the dot product of the other two vectors.', 'b ஐ வைத்துக்கொண்டு மற்ற இரு வெக்டர்களின் புள்ளிப் பெருக்கலைக் காண்க.'),'theorems/expansion'],
      'theorems/expansion':[-1,T('Can the result have a k component?', 'விடையில் k திசைக் கூறு இருக்கலாமா?'),
        T('Why is the result perpendicular to a?', 'விடை ஏன் a க்குச் செங்குத்து?'),
        tex`(t,1,0)\cdot(1,-t,0)=t-t=0`,
        T('The two contributions cancel for every t.', 'எல்லா t மதிப்புகளுக்கும் இரு உறுப்புகளும் ஒன்றையொன்று நீக்கும்.'),'formulas/jacobi'],
      'formulas/jacobi':[2,T('Follow P, Q, R. Where do you finish?', 'P, Q, R வழியே செல்க. எங்கு முடிகிறது?'),
        T('Does every term have to vanish?', 'ஒவ்வோர் உறுப்பும் பூச்சியமாக வேண்டுமா?'),
        tex`t=0:\quad\hat i+\vec0-\hat i=\vec0`,
        T('Only the sum must vanish.', 'கூடுதல் மட்டும் பூச்சியமாக வேண்டும்.'),'theorems/jacobi'],
      'theorems/jacobi':[-2,T('Reverse t. Which two vertical parts cancel?', 't இன் குறியை மாற்றுக. எந்த இரு செங்குத்துக் கூறுகள் நீங்குகின்றன?'),
        T('What cancels the horizontal step?', 'கிடை நகர்வை எது நீக்குகிறது?'),
        tex`P_x+Q_x+R_x=1+0-1=0`,
        T('R returns the unit step taken by P.', 'P இன் ஓரலகு நகர்வை R எதிர்த்திசையில் ஈடு செய்கிறது.'),'theorems/nested'],
      'formulas/lagrange':[-1,T('When do the two normals point opposite ways?', 'இரு செங்குத்து வெக்டர்களும் எப்போது எதிர்த்திசையில் அமையும்?'),
        T('Can this dot product be negative?', 'இப்புள்ளிப் பெருக்கல் எதிர்மமாகுமா?'),
        tex`(-\hat k)\cdot(2\hat k)=-2`,
        T('Yes. The two cross products can point in opposite directions.', 'ஆம். இரு குறுக்குப் பெருக்கல்களும் எதிர்த்திசைகளில் அமையலாம்.'),'theorems/lagrange'],
      'theorems/lagrange':[2,T('Repeat the pair. Can the result be negative?', 'அதே சோடியை மீண்டும் எடுக்கவும். விடை எதிர்மமாகுமா?'),
        T('What happens when the edges coincide?', 'விளிம்புகள் ஒன்றும்போது என்ன நிகழும்?'),
        tex`t=0\Rightarrow 1(1)-1^2=0`,
        T('The parallelogram collapses to a line.', 'இணைகரம் ஒரு கோடாகச் சுருங்கும்.'),'formulas/laws']
    }[group+'/'+id];
    const repeat=group==='theorems';
    const hint=id==='lagrange' ? (repeat?tex`a=c=\hat i,\ b=d=\hat i+t\hat j`:
      tex`\begin{gathered}a=c=\hat i\\ b=\hat i+t\hat j,\ d=\hat i+2\hat j\end{gathered}`) :
      tex`a=t\hat i+\hat j,\ b=\hat i,\ c=\hat j`;
    return {id,start,question,check,hint,symbol:'t',min:-3,max:3,step:1,
      draw:t=>identityView(id,t,repeat)};
  }

  function identityView(id,t,repeat) {
    const label=(x,y,name)=>`<text x="${x}" y="${y}">${name}</text>`;
    const arrow=(x,y,u,v,color='#166353')=>!u&&!v?'':
      `<g transform="translate(${x} ${y}) rotate(${Math.atan2(v,u)*180/Math.PI})" stroke="${color}">
        <path d="M0 0H${Math.hypot(u,v)}m-7 -4l7 4-7 4"/></g>`;
    const view=(body,result,reason)=>({drawing:`<svg role="img" viewBox="0 0 300 186">${body}</svg>`,result,reason});
    const plum='#793974', gold='#985500';
    if(id==='lagrange'){
      const panel=(x,h,name)=>`<path d="M${x} 93h24l24 ${-24*h}h-24Z" fill="#d9eee6" stroke-width="1"/>
        ${arrow(x,93,24,-24*h,plum)}${arrow(x,93,24,0)}
        ${label(x+24,h>=0?116:80,name)}`;
      const u=repeat?t:2;
      return view(panel(51,t,'a, b')+panel(201,u,'c, d'),
        [repeat?tex`b\cdot b=1+(${t})^2=${1+t*t}`:tex`b\cdot d=1+2(${t})=${1+2*t}`,
          tex`1(${1+t*u})-1(1)=${t*u}`],
        !t?T('The first pair has zero area.', 'முதல் சோடியின் பரப்பளவு பூச்சியம்.'):
        repeat?T('The result is the square of the area.', 'விடை பரப்பளவின் வர்க்கம்.'):
        t<0?T('Opposite normals give a negative dot product.', 'எதிர்த்திசைச் செங்குத்துகளின் புள்ளிப் பெருக்கல் எதிர்மம்.'):
          T('Both normals point out of the page.', 'இரு செங்குத்துகளும் தாளிலிருந்து வெளியே நோக்குகின்றன.'));
    }
    // In the i,j plane a=(t,1). The screen y direction is reversed.
    const unit=24;
    const dy=unit*t;
    const origin=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" class="point"/>`;
    if(id==='nested'){
      return view(`<path class="guide" d="M38 93h24M62 93v${dy}"/>`+
        arrow(38,93,unit,dy,plum)+origin(38,93)+label(57+unit,98+dy,'R')+
        arrow(186,93,unit,0)+origin(186,93)+label(205+unit,98,'L'),
        [tex`R=a\times(b\times c)=(1,${-t},0)`,tex`L=(a\times b)\times c=(1,0,0)`],
        t?T('Different vertical components.', 'செங்குத்துக் கூறுகள் வேறுபடுகின்றன.'):
          T('Both give i at zero.', 'பூச்சியத்தில் இரண்டின் விடையும் i.'));
    }
    const left=150-unit/2, right=150+unit/2, y=93-dy/2;
    if(id==='expansion'){
      return view(arrow(left,y,unit,0)+arrow(right,y,0,dy,gold)+arrow(left,y,unit,dy,plum)+
        label(left-15,y+5,'O')+label(right+17,y+dy+5,'V'),
        [tex`a\cdot c=1,\quad a\cdot b=${t}`,tex`V=b-(${t})c=(1,${-t},0)`],
        t?T('One step right, then the signed vertical step.', 'வலப்புறம் ஓரலகு. அடுத்து குறிக்கேற்ப செங்குத்து நகர்வு.'):
          T('The second term vanishes.', 'இரண்டாம் உறுப்பு பூச்சியம்.'));
    }
    return view(arrow(left,y,unit,dy,plum)+arrow(right,y+dy,0,-dy,gold)+arrow(right,y,-unit,0)+origin(left,y)+
      label(132,dy?98:74,'P')+label(right+30,98,t?'Q':'Q = 0')+label(150,y+(t>0?-12:22),'R'),
      [tex`P=(1,${-t}),\ Q=(0,${t})`,tex`R=(-1,0),\ P+Q+R=\vec0`],
      T('The arrows close. All third components are zero.', 'அம்புகள் தொடக்கத்திற்குத் திரும்புகின்றன. மூன்றாம் கூறுகள் பூச்சியம்.'));
  }


  const lineRoutes = new Set(['line','two-points','line-angle','coplanar','parallel','skew'].flatMap(id=>
    (['line','coplanar','skew'].includes(id)?['definitions','formulas','theorems']:['formulas','theorems'])
      .map(group=>'library-6/'+group+'/'+id)));

  function lineLesson(route) {
    const [,group,id]=route.split('/');
    const proof=group==='theorems';
    const [start,question,...check]={
      'definitions/line':[0,T('Move P. Which coordinate never changes?', 'P ஐ நகர்த்துக. எந்த ஆயம் மாறாது?'),
        T('Where does the journey start?', 'பயணம் எங்கே தொடங்குகிறது?'),tex`t=0\Rightarrow P=(1,2,3)`,
        T('Zero steps leave P at the base point A.', 'பூச்சிய அடிகள் எனில் P தொடக்கப் புள்ளி A இல் இருக்கும்.'),'formulas/line'],
      'formulas/line':[2,T('What happens for negative t?', 't எதிர்மமானால் என்ன நடக்கும்?'),
        T('Why keep y separate?', 'y ஐ ஏன் தனியாக வைக்கிறோம்?'),tex`y=2+t(0)=2`,
        T('The direction has zero y component. Never divide by it.', 'திசையின் y கூறு பூச்சியம். அதனால் வகுக்க முடியாது.'),'theorems/line'],
      'theorems/line':[-1,T('Increase t by one. How does P move?', 't ஐ ஒன்றால் கூட்டுக. P எப்படி நகரும்?'),
        T('Which sum stays fixed?', 'எந்தக் கூடுதல் மாறாது?'),tex`x+z=(1+t)+(3-t)=4`,
        T('Each gain in x cancels the loss in z.', 'x இன் அதிகரிப்பும் z இன் குறைவும் சமம்.'),'formulas/two-points'],
      'formulas/two-points':[0.5,T('Which t places P halfway?', 'எந்த t மதிப்பில் P நடுவில் இருக்கும்?'),
        T('What is the midpoint?', 'நடுப்புள்ளி எது?'),tex`M=(2,1,0)`,
        T('Average each pair of coordinates.', 'ஒத்த ஆயங்களின் சராசரியைக் காண்க.'),'theorems/two-points'],
      'theorems/two-points':[1.5,T('Can P move beyond B?', 'P ஆனது B ஐத் தாண்டிச் செல்லுமா?'),
        T('Which values trace just the segment?', 'கோட்டுத்துண்டை மட்டும் தரும் மதிப்புகள் எவை?'),tex`0\le t\le1`,
        T('Zero gives A and one gives B. The line continues both ways.', 'பூச்சியம் A ஐயும் ஒன்று B ஐயும் தரும். கோடு இருபுறமும் நீளும்.'),'definitions/line'],
      'formulas/line-angle':[120,T('Compare 60° and 120°. What stays equal?', '60°, 120° இல் எது மாறாது?'),
        T('Which angle do we report?', 'எந்தக் கோணத்தை எடுப்போம்?'),tex`\min(120^\circ,60^\circ)=60^\circ`,
        T('Choose the smaller angle between the lines.', 'கோடுகளுக்கு இடையேயான சிறிய கோணத்தை எடுக்கவும்.'),'theorems/line-angle'],
      'theorems/line-angle':[180,T('Reverse one arrow. Does the line turn?', 'ஓர் அம்பைத் திருப்பினால் கோடு திரும்புமா?'),
        T('Why use the absolute value?', 'ஏன் தனிமதிப்பு எடுக்கிறோம்?'),tex`|\cos180^\circ|=1`,
        T('Reversal changes the sign of the dot product, but preserves its magnitude.', 'திசை மாறினால் புள்ளிப் பெருக்கலின் குறி மாறும். தனிமதிப்பு மாறாது.'),'definitions/coplanar'],
      'definitions/coplanar':[0,T('Lift the second line. Do they still meet?', 'இரண்டாம் கோட்டை உயர்த்துக. இன்னும் சந்திக்குமா?'),
        T('Where do they meet at zero height?', 'உயரம் பூச்சியமானால் எங்கு சந்திக்கும்?'),tex`s=t=0\Rightarrow(0,0,0)`,
        T('All three coordinates must agree.', 'மூன்று ஆயங்களும் சமமாக வேண்டும்.'),'formulas/coplanar'],
      'formulas/coplanar':[2,T('When does the triple product vanish?', 'முப்பெருக்கல் எப்போது பூச்சியமாகும்?'),
        T('Why does only height matter here?', 'இங்கு உயரம் மட்டும் ஏன் முக்கியம்?'),tex`\hat i\times\hat j=\hat k`,
        T('The common normal picks out the vertical component.', 'பொதுச் செங்குத்து செங்குத்துக் கூறை மட்டும் தருகிறது.'),'theorems/coplanar'],
      'theorems/coplanar':[-1,T('Does a negative height allow intersection?', 'எதிர்ம உயரத்தில் வெட்டுப்புள்ளி கிடைக்குமா?'),
        T('Would the same test prove parallel lines meet?', 'இதே சோதனை இணைக் கோடுகள் சந்திப்பதை நிரூபிக்குமா?'),tex`\hat i\times\hat i=\vec0`,
        T('No. Their triple product is always zero.', 'இல்லை. அவற்றின் முப்பெருக்கல் எப்போதும் பூச்சியம்.'),'formulas/parallel'],
      'formulas/parallel':[2,T('Move the upper line through the lower one.', 'மேல் கோட்டைக் கீழ்க் கோட்டின் வழியே நகர்த்துக.'),
        T('Can the distance be negative?', 'தொலைவு எதிர்மமாகுமா?'),tex`h=-2\Rightarrow\delta=|-2|=2`,
        T('Height has a sign. Distance is a length.', 'உயரத்திற்குக் குறி உண்டு. தொலைவு ஒரு நீளம்.'),'theorems/parallel'],
      'theorems/parallel':[2,T('Slide Q along the x direction. When is PQ shortest?', 'Q ஐ x திசையில் நகர்த்துக. PQ எப்போது மிகச் சிறியது?'),
        T('When is the slant removed?', 'சாய்வு எப்போது நீங்கும்?'),tex`t=0\Rightarrow PQ=5`,
        T('The perpendicular has no component along the line.', 'செங்குத்திற்கு கோட்டின் திசையில் கூறு இல்லை.'),'definitions/skew'],
      'definitions/skew':[3,T('Can a crossing on screen hide a gap?', 'படத்தில் கோடுகள் வெட்டினாலும் இடைவெளி இருக்குமா?'),
        T('What changes at zero height?', 'உயரம் பூச்சியமானால் என்ன மாறும்?'),tex`h=0\Rightarrow\delta=0`,
        T('The lines intersect and are no longer skew.', 'கோடுகள் சந்திப்பதால் ஒரே தளத்தில் அமையும்.'),'formulas/skew'],
      'formulas/skew':[-3,T('Compare equal heights above and below.', 'மேலும் கீழும் சம உயரங்களை ஒப்பிடுக.'),
        T('What changes sign?', 'எதன் குறி மாறும்?'),tex`|-3|=|3|=3`,
        T('The signed projection reverses. Distance stays fixed.', 'வீழலின் குறி மாறும். தொலைவு மாறாது.'),'theorems/skew'],
      'theorems/skew':[2,T('Slide P. Can the gap be less than three?', 'P ஐ நகர்த்துக. இடைவெளி மூன்றைவிடக் குறையுமா?'),
        T('Why is the perpendicular shortest?', 'செங்குத்து ஏன் மிகச் சிறியது?'),tex`PQ^2=s^2+9\ge9`,
        T('Every nonzero sideways step adds a positive square.', 'பூச்சியமற்ற ஒவ்வொரு பக்க நகர்வும் நேர்ம வர்க்கத்தைக் கூட்டும்.'),'formulas/coplanar']
    }[group+'/'+id];
    const [symbol,min,max,step,hint]={
      line:['t',-3,3,1,tex`P=(1,2,3)+t(1,0,-1)`],
      'two-points':['t',-1,2,0.5,tex`A=(0,0,0),\ B=(4,2,0)`],
      'line-angle':['φ°',0,180,1,tex`\theta=\min(\phi,180^\circ-\phi)`],
      coplanar:['h',-3,3,1,tex`(s,0,0),\ (0,t,h)`],
      parallel:proof?['t',-3,3,1,tex`P=(0,0,0),\ Q=(t,3,4)`]:['h',-3,3,1,tex`(s,0,0),\ (t,h,0)`],
      skew:proof?['s',-3,3,1,tex`P=(s,0,0),\ Q=(0,0,3)`]:['h',-3,3,1,tex`(s,0,0),\ (0,t,h)`]
    }[id];
    return {id,start,question,check,symbol,min,max,step,hint,draw:v=>lineView(id,v,proof)};
  }

  function lineView(id,v,proof) {
    const line=(x,y,u,w,cls='')=>`<path class="${cls}" d="M${x} ${y}L${u} ${w}"/>`;
    const text=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`;
    const point=(x,y,t,dy=-12)=>`<circle cx="${x}" cy="${y}" r="5" fill="#793974" stroke="none"/>`+text(x,y+dy,t);
    const view=(body,result,reason)=>({drawing:`<svg role="img" viewBox="0 0 300 192">${body}</svg>`,result,reason});
    if(id==='line'){
      const x=150+21*v,y=96+21*v;
      return view(line(68,14,232,178)+line(150,96,x,96,'guide')+line(x,96,x,y,'guide')+
        (v?point(150,96,'A',v>0?21:-13):'')+point(x,y,v?'P':'A = P'),
        [tex`P=(${1+v},2,${3-v})`,tex`x+z=${1+v}+(${3-v})=4`],
        T('View along the y axis. The y coordinate stays at two.', 'y அச்சு வழிக் காட்சி. y ஆயம் இரண்டாகவே இருக்கும்.'));
    }
    if(id==='two-points'){
      const x=110+80*v,y=116-40*v;
      return view(line(10,166,290,26,'axes')+line(110,116,190,76)+
        (v===0?'':point(110,116,'A',22))+(v===1?'':point(190,76,'B',22))+point(x,y,v===0?'A = P':v===1?'B = P':'P'),
        [tex`P=A+t(B-A)`,tex`P=(${4*v},${2*v},0)`],
        v<0?T('Before A.', 'A க்கு முன்.'):v>1?T('Beyond B.', 'B க்கு அப்பால்.'):T('On the segment AB.', 'AB கோட்டுத்துண்டில் உள்ளது.'));
    }
    if(id==='line-angle'){
      const a=v*Math.PI/180, x=Math.cos(a), y=Math.sin(a), side=v>90?-1:1;
      const angle=Math.min(v,180-v);
      return view(line(24,96,276,96)+line(150-76*x,96+76*y,150+76*x,96-76*y,'accent')+
        `<path class="accent" d="M150 96l${76*x} ${-76*y}l${-9*x-4*y} ${9*y-4*x}m${8*y} ${8*x}l${9*x-4*y} ${-9*y-4*x}"/>
        <path d="M276 96l-8 -4v8Z"/>`+
        (angle?`<path d="M${150+32*side} 96A32 32 0 0 ${side<0?1:0} ${150+32*x} ${96-32*y}"/>`:'')+
        text(150-side*94,24,'θ = '+angle+'°'),
        [tex`\phi=${v}^\circ`,tex`\theta=${angle}^\circ`],
        v>90?T('Use the supplement.', 'மிகைநிரப்புக் கோணத்தை எடுக்கவும்.'):T('The arrow angle is already at most 90°.', 'அம்புகளின் கோணம் 90° ஐத் தாண்டவில்லை.'));
    }
    // INFINITY closestLines, specialized to unit axes. Parallel lines use
    // the perpendicular remainder. For i,j the unit normal is k.
    const parallel=id==='parallel', slide=proof&&(parallel||id==='skew');
    const h=slide?(parallel?5:3):v;
    const y=96+11*h, z=96-11*h;
    const px=150+(!parallel&&slide?22*v:0), qx=150+(parallel&&slide?22*v:0);
    // A small break at an apparent crossing distinguishes skew lines from a shared point.
    const crossing=150-90*(y-z)/39;
    const first=!parallel && h && crossing>60 && crossing<240
      ?line(24,y,crossing-9,y)+line(crossing+9,y,276,y):line(24,y,276,y);
    const corner=h?`<path stroke="#985500" stroke-width="1.6" d="M150 ${y-8*Math.sign(h)}h8v${8*Math.sign(h)}"/>`:'';
    const plot=first+(parallel?line(24,z,276,z,'accent'):line(60,z+39,240,z-39,'accent'))+corner+
      line(150,y,150,z,'guide')+(slide?line(px,y,qx,z,'axes'):'')+
      (h?point(px,y,'P',h>0?21:-13)+point(qx,z,'Q',h>0?-13:21):point(150,96,'P = Q',-18));
    if(slide) return view(plot,[tex`PQ^2=(${v})^2+${h*h}=${v*v+h*h}`,tex`\delta=${h}`],
      v?T('The sloping connector is longer.', 'சாய்வான இணைப்பு நீளமானது.'):T('The connector is perpendicular to both lines.', 'இணைப்பு இரு கோடுகளுக்கும் செங்குத்து.'));
    const reason=parallel?(h?T('Distinct parallel lines.', 'வெவ்வேறு இணைக் கோடுகள்.'):T('The lines coincide.', 'கோடுகள் ஒன்றுகின்றன.')):
      h?T('Skew lines in different horizontal planes.', 'வெவ்வேறு கிடைத் தளங்களில் ஒருதளம் அமையாக் கோடுகள்.'):T('The lines meet at the origin.', 'கோடுகள் ஆதியில் சந்திக்கின்றன.');
    return view(plot,[parallel?tex`Q=(0,${h},0)`:tex`[h\hat k,\hat i,\hat j]=${h}`,tex`\delta=|${h}|=${Math.abs(h)}`],reason);
  }

  const planeRoutes = new Set(['library-6/definitions/normal',
    ...['normal','cartesian','three','contained','planes','coefficients','inclination']
      .flatMap(id=>['formulas','theorems'].map(group=>'library-6/'+group+'/'+id))
  ]);

  function planeLesson(route) {
    const [,group,id]=route.split('/');
    const proof=group==='theorems';
    const [start,question,...check]={
      'definitions/normal':[2,T('Move the plane. Which way does its normal point?', 'தளத்தை நகர்த்துக. அதன் செங்குத்து வெக்டர் எத்திசையில் உள்ளது?'),
        T('What happens at zero distance?', 'தொலைவு பூச்சியமானால் என்ன ஆகும்?'),tex`p=0\Rightarrow z=0`,
        T('The plane contains the origin. Either normal orientation works.', 'தளம் ஆதி வழியே செல்கிறது. இரு செங்குத்துத் திசைகளும் பொருந்தும்.'),'formulas/normal'],
      'formulas/normal':[4,T('Which coordinate must equal p?', 'எந்த ஆயம் p க்குச் சமம்?'),
        T('Why do x and y disappear?', 'x, y ஏன் நீங்குகின்றன?'),tex`(x,y,z)\cdot(0,0,1)=z`,
        T('The first two components of the normal are zero.', 'செங்குத்து வெக்டரின் முதல் இரு கூறுகள் பூச்சியம்.'),'theorems/normal'],
      'theorems/normal':[-2,T('Slide P sideways. Does its projection change?', 'P ஐப் பக்கவாட்டில் நகர்த்துக. வீழல் மாறுமா?'),
        T('Why is the projection fixed?', 'வீழல் ஏன் மாறாது?'),tex`(x,0,0)\cdot\hat k=0`,
        T('A sideways step has no vertical component.', 'பக்கவாட்டு நகர்வில் செங்குத்துக் கூறு இல்லை.'),'formulas/cartesian'],
      'formulas/cartesian':[1,T('Double t. Which intercepts double?', 't ஐ இரட்டிப்பாக்குக. எந்த வெட்டுத்துண்டுகள் இரட்டிப்பாகும்?'),
        T('How do we find the x intercept?', 'x அச்சு வெட்டுத்துண்டைக் காண்பது எப்படி?'),tex`y=z=0\Rightarrow 3x=6t`,
        T('On the x axis both other coordinates vanish.', 'x அச்சில் மற்ற இரு ஆயங்களும் பூச்சியம்.'),'theorems/cartesian'],
      'theorems/cartesian':[0,T('Why does intercept form fail at zero?', 'பூச்சியத்தில் வெட்டுத்துண்டு வடிவம் ஏன் பொருந்தாது?'),
        T('Is there still a plane?', 'அப்போதும் தளம் உண்டா?'),tex`3x+2y+z=0`,
        T('Yes. The normal is nonzero and the plane contains the origin.', 'ஆம். செங்குத்து வெக்டர் பூச்சியமல்ல. தளம் ஆதி வழியே செல்லும்.'),'formulas/three'],
      'formulas/three':[2,T('Move C onto AB. Is the plane unique?', 'C ஐ AB மீது நகர்த்துக. ஒரே ஒரு தளம் கிடைக்குமா?'),
        T('What happens to the cross product?', 'குறுக்குப் பெருக்கல் என்ன ஆகும்?'),tex`h=0\Rightarrow\overrightarrow{AB}\times\overrightarrow{AC}=\vec0`,
        T('The two directions become parallel.', 'இரு திசைகளும் இணையாகின்றன.'),'theorems/three'],
      'theorems/three':[-2,T('Move C across AB. Does the plane change?', 'C ஐ AB இன் மறுபக்கம் நகர்த்துக. தளம் மாறுமா?'),
        T('Does reversing a normal change this plane?', 'செங்குத்துத் திசையை மாற்றினால் இத்தளம் மாறுமா?'),tex`-z=0\iff z=0`,
        T('The same points satisfy both equations.', 'ஒரே புள்ளிகள் இரு சமன்பாடுகளையும் நிறைவு செய்கின்றன.'),'definitions/normal'],
      'formulas/contained':[1,T('Slide the line vertically. When is it in the plane?', 'கோட்டைச் செங்குத்தாக நகர்த்துக. எப்போது அது தளத்தில் அமையும்?'),
        T('Is a parallel direction sufficient?', 'இணையான திசை மட்டும் போதுமா?'),tex`(t,0,1)\notin\{z=0\}`,
        T('A base point must also lie in the plane.', 'கோட்டின் தொடக்கப் புள்ளியும் தளத்தில் இருக்க வேண்டும்.'),'theorems/contained'],
      'theorems/contained':[0,T('Tilt the line through the origin. How many points remain?', 'ஆதி வழிச் செல்லும் கோட்டைச் சாய்க்கவும். தளத்தில் எத்தனை புள்ளிகள் எஞ்சும்?'),
        T('What if the slope is nonzero?', 'சாய்வு பூச்சியமல்ல எனில்?'),tex`mt=0,\ m\ne0\Rightarrow t=0`,
        T('Only the origin remains on the plane.', 'ஆதி மட்டும் தளத்தில் இருக்கும்.'),'formulas/inclination'],
      'formulas/planes':[120,T('Compare normal angles of 60° and 120°.', 'செங்குத்து வெக்டர்களின் 60°, 120° கோணங்களை ஒப்பிடுக.'),
        T('Why take the absolute value?', 'தனிமதிப்பு ஏன் தேவை?'),tex`|\cos120^\circ|=\cos60^\circ`,
        T('Reversing a normal leaves the plane unchanged.', 'செங்குத்துத் திசையை மாற்றினாலும் தளம் மாறாது.'),'theorems/planes'],
      'theorems/planes':[45,T('Compare the solid traces and dashed normals.', 'திடக் கோடுகளையும் செங்குத்தான துண்டுக் கோடுகளையும் ஒப்பிடுக.'),
        T('Why do the smaller angles match?', 'சிறிய கோணங்கள் ஏன் சமம்?'),tex`(\phi+90^\circ)-90^\circ=\phi`,
        T('Rotate both traces through the same right angle.', 'இரு கோடுகளையும் ஒரே திசையில் செங்கோணம் அளவு சுழற்றுக.'),'formulas/coefficients'],
      'formulas/coefficients':[2,T('Move the second plane. Does the angle change?', 'இரண்டாம் தளத்தை நகர்த்துக. கோணம் மாறுமா?'),
        T('Which coefficients give the second normal?', 'எந்தக் கெழுக்கள் இரண்டாம் செங்குத்து வெக்டரைத் தரும்?'),tex`x-y=d\Rightarrow n_2=(1,-1,0)`,
        T('Read the coefficients of x, y and z.', 'x, y, z இன் கெழுக்களைப் படிக்கவும்.'),'theorems/coefficients'],
      'theorems/coefficients':[0,T('What moves when only d changes?', 'd மட்டும் மாறும்போது எது நகரும்?'),
        T('Which calculation ignores the constants?', 'எந்தக் கணக்கில் மாறிலிகள் தேவையில்லை?'),tex`n_1\cdot n_2=1-1+0=0`,
        T('The normals remain perpendicular as the intersection moves.', 'வெட்டுக்கோடு நகர்ந்தாலும் செங்குத்து வெக்டர்கள் ஒன்றுக்கொன்று செங்குத்தாகவே இருக்கும்.'),'formulas/planes'],
      'formulas/inclination':[30,T('When is the line perpendicular to the plane?', 'கோடு எப்போது தளத்திற்குச் செங்குத்தாகும்?'),
        T('What if it follows the normal?', 'கோடு செங்குத்து வெக்டரின் திசையில் அமைந்தால்?'),tex`\phi=0^\circ\Rightarrow\theta=90^\circ`,
        T('The line makes a right angle with the plane.', 'கோடு தளத்துடன் செங்கோணம் அமைக்கும்.'),'theorems/inclination'],
      'theorems/inclination':[90,T('As the normal angle grows, what shrinks?', 'செங்குத்து வெக்டருடனான கோணம் வளரும்போது எது குறையும்?'),
        T('Why use sine for inclination?', 'சாய்வுக் கோணத்திற்கு ஏன் சைன் பயன்படுத்துகிறோம்?'),tex`\sin\theta=\cos(90^\circ-\theta)`,
        T('The normal and plane are perpendicular.', 'செங்குத்து வெக்டர் தளத்திற்குச் செங்குத்தானது.'),'formulas/contained']
    }[group+'/'+id];
    const [symbol,min,max,hint]={
      normal:proof?['x',-3,3,tex`P=(x,0,3),\quad\hat d=\hat k`]:['p',0,5,tex`\hat d=\hat k,\quad\vec r\cdot\hat d=p`],
      cartesian:['t',-2,2,tex`3x+2y+z=6t`],
      three:['h',-3,3,tex`\begin{gathered}A=(0,0,0),\ B=(2,0,0)\\ C=(1,h,0)\end{gathered}`],
      contained:proof?['m',-3,3,tex`(t,0,mt),\quad z=0`]:['h',-3,3,tex`(t,0,h),\quad z=0`],
      planes:['φ°',0,180,tex`\cos\theta=|\cos\phi|`],
      coefficients:['d',-4,4,tex`x+y=2,\quad x-y=d`],
      inclination:['φ°',0,90,tex`\theta+\phi=90^\circ`]
    }[id];
    return {id,start,question,check,symbol,min,max,hint,step:1,draw:v=>planeView(id,v,proof)};
  }

  function planeDrawing() {
    const path=(d,cls='')=>`<path class="${cls}" d="${d}"/>`;
    const label=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`;
    const point=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" stroke="none" fill="#793974"/>`;
    const face=d=>`<path fill="#d9eee6" stroke-width="1.5" d="${d}Z"/>`;
    const view=(body,result,reason)=>({drawing:`<svg role="img" viewBox="0 0 300 196">${body}</svg>`,result,reason});
    return {path,label,point,face,view};
  }

  function planeView(id,v,proof) {
    const {path,label,point,face,view}=planeDrawing();
    if(id==='normal'){
      const p=proof?3:v,y=158-23*p,x=150+(proof?26*v:0);
      return view(face(`M30 ${y+17}h190l50 -34H80`)+path(`M150 158V${y}`,'guide')+
        path(`M150 ${y}v-26m-5 8l5 -8 5 8`,'accent')+point(150,158)+point(x,y)+
        label(150,184,p?'O':'O = P')+(p?label(x+14,y+6,'P'):''),
        [tex`P=(${proof?v:0},0,${p})`,tex`P\cdot\hat k=${p}`],
        p?T('The normal measures vertical height.', 'செங்குத்து வெக்டர் உயரத்தை அளக்கிறது.'):T('The plane passes through O.', 'தளம் O வழியே செல்கிறது.'));
    }
    if(id==='cartesian'){
      const X=[150-24*v,98+18*v],Y=[150+53*v,98],Z=[150,98-35*v];
      return view(path('M78 152L222 44M21 98H279M150 12V184','axes')+
        (v?face(`M${X}L${Y}L${Z}`):face('M49 169L203 133L251 27L97 63'))+
        point(150,98)+label(137,90,'O')+label(68,164,'x')+label(282,93,'y')+label(164,17,'z')+
        (v?[X,Y,Z].map(([x,y])=>point(x,y)).join(''):''),
        [tex`3x+2y+z=${6*v}`,tex`(A,B,C)=(${2*v},${3*v},${6*v})`],
        v?T('Set two coordinates to zero for each intercept.', 'ஒவ்வொரு வெட்டுக்கும் இரு ஆயங்களைப் பூச்சியமாக்குக.'):
          T('All intercepts meet at O. Do not divide by zero.', 'மூன்றும் ஆதியில் சந்திக்கும். பூச்சியத்தால் வகுக்கக் கூடாது.'));
    }
    if(id==='three'){
      const y=98-22*v;
      return view((v?face(`M128 98H172L150 ${y}`):'')+path('M30 98H270','axes')+
        point(128,98)+point(172,98)+point(150,y)+label(113,118,'A')+label(187,118,'B')+label(150,y+(v<0?20:-12),'C'),
        [tex`\overrightarrow{AC}=(1,${v},0)`,tex`\overrightarrow{AB}\times\overrightarrow{AC}=${2*v}\hat k`],
        v?T('Top view. The unique plane is z = 0.', 'மேல் பார்வை. ஒரே தளம் z = 0.'):
          T('Collinear points lie in infinitely many planes.', 'ஒரே கோட்டில் உள்ள புள்ளிகள் எண்ணற்ற தளங்களில் அமையும்.'));
    }
    if(id==='contained'){
      // Specialize INFINITY linePlane to n=k and p=0.
      const h=proof?0:v,m=proof?v:0,y=98-22*h,w=proof?72/Math.max(1,Math.abs(m)):115;
      return view(face('M18 118H231L282 78H69')+path('M24 98H276','guide')+
        path(`M${150-w} ${y+w*m}L${150+w} ${y-w*m}`,'accent')+point(150,y)+label(246,136,'z = 0'),
        [tex`a\cdot\hat k=${h}`,tex`b\cdot\hat k=${m}`],
        m?T('Only the origin lies on both.', 'ஆதி மட்டுமே இரண்டிலும் உள்ளது.'):
        h?T('Parallel and disjoint.', 'இணையானவை. பொதுப்புள்ளி இல்லை.'):T('Every point of the line is in the plane.', 'கோட்டின் அனைத்துப் புள்ளிகளும் தளத்தில் உள்ளன.'));
    }
    if(id==='coefficients'){
      // INFINITY twoPlanes with normals (1,1,0) and (1,-1,0).
      const x=1+v/2,y=1-v/2,X=150+16*x,Y=98-16*y;
      return view(path('M25 98H275M150 12V184','axes')+path('M104 20L260 176')+
        path(`M${X-140+Y} 140L${X-32+Y} 32`,'accent')+point(X,Y)+label(X+17,Y,'P'),
        [tex`P=(${x},${y},0)`,tex`\theta=90^\circ`],
        T('Top view. P moves while the angle stays fixed.', 'மேல் பார்வை. P நகர்கிறது. கோணம் மாறாது.'));
    }
    const planes=id==='planes',theta=planes?Math.min(v,180-v):90-v;
    const ray=(a,r,cls)=>{
      const x=r*Math.cos(a*Math.PI/180),y=r*Math.sin(a*Math.PI/180);
      return path(`M${150-x} ${98+y}l${2*x} ${-2*y}`,cls);
    };
    const tip=(a,r)=>`<g transform="translate(150 98) rotate(${-a})"><path d="M${r-7} -4l7 4 -7 4"/></g>`;
    const side=planes&&v>90?-1:1, rad=theta*Math.PI/180;
    const arc=theta?path(`M${150+34*side} 98A34 34 0 0 ${side<0?1:0} ${150+34*side*Math.cos(rad)} ${98-34*Math.sin(rad)}`):'';
    return view(ray(0,120,'')+ray(90,82,'guide')+ray(planes?v:theta,78,'accent')+
      (planes?ray(90+v,60,'guide')+tip(90+v,60):'')+tip(90,82)+arc+point(150,98)+label(246,32,'θ = '+theta+'°'),
      [tex`\phi=${v}^\circ`,tex`\theta=${theta}^\circ`],
      planes?T('In this section φ is between the dashed normal arrows.', 'குறுக்குவெட்டில் செங்குத்து அம்புகளுக்கு இடையேயான கோணம் φ.'):
        T('Measure φ from the dashed normal and θ from the plane.', 'φ ஐத் துண்டுக் கோட்டிலிருந்தும் θ ஐத் தளத்திலிருந்தும் அளக்கவும்.'));
  }


  const distanceRoutes = new Set(['point-plane','separation','family','mirror','meeting']
    .flatMap(id=>['formulas','theorems'].map(group=>'library-6/'+group+'/'+id)));

  function distanceLesson(route) {
    const [,group,id]=route.split('/');
    const proof=group==='theorems';
    const [symbol,min,max,start,hint,question,...check]={
      'formulas/point-plane':['k',-3,3,2,tex`O=(0,0,0),\quad 3x+4y=5k`,
        T('Reverse the sign of k. Does the distance change?', 'k இன் குறியை மாற்றுக. தொலைவு மாறுமா?'),
        T('Why divide by five?', 'ஐந்தால் ஏன் வகுக்கிறோம்?'),tex`|(3,4,0)|=\sqrt{9+16}=5`,
        T('Dividing by the normal length converts the equation value to a distance.', 'செங்குத்து வெக்டரின் நீளத்தால் வகுத்தால் தொலைவு கிடைக்கும்.'),'theorems/point-plane'],
      'theorems/point-plane':['x',-3,3,2,tex`P=(x,0,3),\quad Q=(0,0,1)`,
        T('Slide P. When is Q the nearest point on z = 1?', 'P ஐ நகர்த்துக. எப்போது z = 1 தளத்தில் Q மிக அருகில் இருக்கும்?'),
        T('Why is the perpendicular shortest?', 'செங்குத்து ஏன் மிகச் சிறியது?'),tex`PQ^2=x^2+4\ge4`,
        T('Any sideways displacement adds a positive square.', 'பக்கவாட்டில் நகர்ந்தால் நேர்ம வர்க்கம் கூடும்.'),'formulas/separation'],
      'formulas/separation':['h',0,6,5,tex`x=3,\quad 2x=2h`,
        T('When do the two planes coincide?', 'இரு தளங்களும் எப்போது ஒன்றும்?'),
        T('Why compare 3 with h?', '3 ஐ ஏன் h உடன் ஒப்பிடுகிறோம்?'),tex`2x=2h\Rightarrow x=h`,
        T('Divide both sides by two to match the normals.', 'செங்குத்து வெக்டர்கள் சமமாக இரு பக்கங்களையும் இரண்டால் வகுக்கவும்.'),'theorems/separation'],
      'theorems/separation':['y',-3,3,1,tex`x=3,\quad x=5,\quad P=(3,y,0)`,
        T('Move P along the first plane. Does the gap change?', 'முதல் தளத்தில் P ஐ நகர்த்துக. இடைவெளி மாறுமா?'),
        T('Which coordinate controls the distance?', 'எந்த ஆயம் தொலைவைத் தீர்மானிக்கிறது?'),tex`\delta=|5-3|=2`,
        T('Only the step along the common normal counts.', 'பொதுச் செங்குத்துத் திசையில் உள்ள நகர்வு மட்டுமே தேவை.'),'formulas/point-plane'],
      'formulas/family':['λ',-4,4,2,tex`F_1=x,\ F_2=y,\quad x+\lambda y=0`,
        T('Rotate the plane. Which line stays inside it?', 'தளத்தைச் சுழற்றுக. எந்தக் கோடு அதில் நிலைத்திருக்கும்?'),
        T('Does every height work?', 'எல்லா உயரங்களும் பொருந்துமா?'),tex`(0,0,z)\Rightarrow 0+\lambda(0)=0`,
        T('Every point on the z axis satisfies every equation.', 'z அச்சின் ஒவ்வொரு புள்ளியும் எல்லாச் சமன்பாடுகளையும் நிறைவு செய்யும்.'),'theorems/family'],
      'theorems/family':['α',-4,4,0,tex`\alpha x+y=0,\quad\beta=1`,
        T('At α = 0, which original plane returns?', 'α = 0 எனில் எந்த மூலத் தளம் கிடைக்கும்?'),
        T('Why keep the second plane separately?', 'இரண்டாம் தளத்தை ஏன் தனியே வைக்கிறோம்?'),tex`\lambda=\dfrac1\alpha,\quad\alpha\ne0`,
        T('Division by zero would lose the plane y = 0.', 'பூச்சியத்தால் வகுக்க முடியாது. எனவே y = 0 தளத்தைத் தனியே சேர்க்கவும்.'),'formulas/family'],
      'formulas/mirror':['h',-2,4,3,tex`U=(2,0,h),\quad z=1`,
        T('Move U across the mirror. Where does V go?', 'U ஐத் தளத்தின் மறுபக்கம் நகர்த்துக. பிம்பம் V எங்கே செல்லும்?'),
        T('Which point stays fixed?', 'எந்தப் புள்ளி மாறாது?'),tex`h=1\Rightarrow U=V=(2,0,1)`,
        T('A point on the mirror is its own image.', 'தளத்திலுள்ள புள்ளியே அதன் பிம்பம்.'),'theorems/mirror'],
      'theorems/mirror':['p',0,4,2,tex`U=(2,0,3),\quad z=p`,
        T('Raise the mirror one unit. How far does V move?', 'தளத்தை ஓரலகு உயர்த்துக. V எவ்வளவு நகரும்?'),
        T('Why does V rise two units?', 'V ஏன் இரு அலகுகள் உயரும்?'),tex`z_V=2p-3`,
        T('The moving foot must remain the midpoint.', 'நகரும் செங்குத்தின் அடி நடுப்புள்ளியாகவே இருக்க வேண்டும்.'),'formulas/point-plane'],
      'formulas/meeting':['m',-2,2,1,tex`(t,0,1+mt),\quad z=0`,
        T('Flatten the line. Can it still reach z = 0?', 'கோட்டின் சாய்வைப் பூச்சியமாக்குக. அது z = 0 தளத்தைச் சந்திக்குமா?'),
        T('Which step gives the meeting point?', 'எந்த மதிப்பில் வெட்டுப்புள்ளி கிடைக்கும்?'),tex`1+mt=0\Rightarrow t=-\dfrac1m,\quad m\ne0`,
        T('Substitute this value into all three coordinates.', 'இந்த மதிப்பை மூன்று ஆயங்களிலும் பிரதியிடுக.'),'theorems/meeting'],
      'theorems/meeting':['m',-2,2,0,tex`(t,0,mt),\quad z=0`,
        T('This line starts on the plane. What if m is zero?', 'கோடு தளத்தில் தொடங்குகிறது. m பூச்சியமானால் என்ன ஆகும்?'),
        T('Why are there infinitely many common points?', 'எண்ணற்ற பொதுப்புள்ளிகள் ஏன் உள்ளன?'),tex`m=0\Rightarrow mt=0\quad\forall t`,
        T('The base is on the plane and the direction has no vertical component.', 'தொடக்கப் புள்ளி தளத்தில் உள்ளது. திசையில் செங்குத்துக் கூறு இல்லை.'),'theorems/contained']
    }[group+'/'+id];
    return {id,symbol,min,max,start,hint,question,check,step:1,draw:v=>distanceView(id,v,proof)};
  }

  function distanceView(id,v,proof) {
    const {path,label,point,face,view}=planeDrawing();
    const horizontal=y=>face(`M24 ${y+12}H232L276 ${y-12}H68`);
    const vertical=x=>path(`M${x} 16V180`);
    if(id==='point-plane' && !proof){
      // In the xy section the foot is k times the unit normal (3/5,4/5).
      const x=150+15*v,y=98-20*v;
      return view(path(`M${x-44} ${y-33}l88 66`)+path(`M150 98L${x} ${y}`,'guide')+
        point(150,98)+point(x,y)+label(v?130:115,98,v?'O':'O = H')+(v?label(x+15,y-9,'H'):''),
        [tex`3x+4y=${5*v}`,tex`\delta=\dfrac{|${5*v}|}{5}=${Math.abs(v)}`],
        v?T('Top view. OH is perpendicular to the plane.', 'மேல் பார்வை. OH தளத்திற்குச் செங்குத்து.'):
          T('The plane contains the origin.', 'தளம் ஆதி வழியே செல்கிறது.'));
    }
    if(id==='point-plane'){
      const x=150+28*v;
      return view(horizontal(134)+path(`M150 134L${x} 78`,'axes')+path(`M${x} 78V134`,'guide')+
        point(x,78)+point(x,134)+point(150,134)+label(x,62,'P')+label(150,164,v?'Q':'Q = H')+(v?label(x,164,'H'):''),
        [tex`PQ^2=${v*v}+4=${v*v+4}`,tex`PH=3-1=2`],
        v?T('H is the foot. PQ is longer than PH.', 'H செங்குத்தின் அடி. PQ இன் நீளம் PH ஐ விட அதிகம்.'):
          T('Q is now the foot H.', 'இப்போது Q செங்குத்தின் அடி H ஆகும்.'));
    }
    if(id==='separation'){
      const x=proof?210:150+30*(v-3),y=proof?98-20*v:98;
      return view(vertical(150)+path(`M${x} 16V180`,'accent')+path(`M150 ${y}H${x}`,'guide')+
        point(150,y)+point(x,y)+label(136,y-8,'P')+(x===150?'':label(x+12,y-8,'H')),
        [proof?tex`H=(5,${v},0)`:tex`2x=${2*v}\Rightarrow x=${v}`,
         proof?tex`PH=|5-3|=2`:tex`\delta=|3-${v}|=${Math.abs(3-v)}`],
        x===150?T('Both equations give the same plane.', 'இரு சமன்பாடுகளும் ஒரே தளத்தைத் தருகின்றன.'):
          T('Top view. PH follows the common normal.', 'மேல் பார்வை. PH பொதுச் செங்குத்தின் திசையில் உள்ளது.'));
    }
    if(id==='family'){
      const a=proof?v:1,b=proof?1:v,k=79/Math.hypot(a,b);
      const x=-b*k,y=-a*k;
      return view(path('M24 98H276M150 12V184','axes')+
        path(`M${150-x} ${98-y}l${2*x} ${2*y}`,'accent')+point(150,98)+label(286,103,'x')+label(166,16,'y'),
        [tex`\vec n=(${a},${b},0)`,tex`\vec n\cdot\hat k=0`],
        proof&&!v?T('The second plane y = 0 appears.', 'இரண்டாம் தளம் y = 0 கிடைக்கிறது.'):
          T('Looking down the z axis, the common line appears as a dot.', 'z அச்சின் வழியே பார்க்கும்போது பொதுக்கோடு ஒரு புள்ளியாகத் தெரியும்.'));
    }
    if(id==='mirror'){
      const h=proof?3:v,p=proof?v:1,image=2*p-h;
      const Y=z=>116-18*z;
      return view(horizontal(Y(p))+path(`M150 ${Y(h)}V${Y(image)}`,'guide')+
        point(150,Y(h))+point(150,Y(p))+point(150,Y(image))+
        (h===p?label(150,Y(p)-20,'U = H = V'):label(130,Y(h)+5,'U')+label(172,Y(p)+5,'H')+label(130,Y(image)+5,'V')),
        [tex`t=${p}-(${h})=${p-h}`,tex`V=(2,0,${image})`],
        h===p?T('The point is on the mirror.', 'புள்ளி தளத்தில் உள்ளது.'):
          T('H is halfway between U and V.', 'U, V இன் நடுப்புள்ளி H ஆகும்.'));
    }
    // INFINITY linePlane with unit normal k. Check the denominator first.
    const h=proof?0:1,y=98-32*h,w=v?62/Math.abs(v):112;
    const t=v?-h/v:null;
    const step=Math.abs(t)===0.5?(t<0?'-':'')+tex`\dfrac12`:t;
    return view(horizontal(98)+path(`M${150-w} ${y+v*w}L${150+w} ${y-v*w}`,'accent')+
      point(150,y)+(t===null?'':point(150+32*t,98)+label(150+32*t+(v<0?18:-18),86,'U'))+
      label(248,134,'z = 0'),
      [tex`\vec b\cdot\hat k=${v}`,t===null?(h?tex`1\ne0`:tex`0=0`):
        tex`U=(${step},0,0),\quad t=${step}`],
      t!==null?T('U is the only intersection.', 'U மட்டுமே வெட்டுப்புள்ளி.'):
      h?T('Parallel and disjoint. No solution.', 'இணையானவை. பொதுப்புள்ளி இல்லை.'):
        T('Every point of the line lies in the plane.', 'கோட்டின் எல்லாப் புள்ளிகளும் தளத்தில் உள்ளன.'));
  }


  const vectorRoutes = new Set([
    ...distanceRoutes,
    ...planeRoutes,
    ...lineRoutes,
    ...identityRoutes,
    ...tripleRoutes,
    ...foundationRoutes,
    'library-6/definitions/products','library-6/formulas/products','library-6/theorems/products',
    'library-6/definitions/projection','library-6/formulas/projection'
  ]);

  function foundationLesson(route) {
    const [,group,id]=route.split('/');
    const theorem=group==='theorems';
    const [symbol,min,max,hint]={
      vector:['t',-3,3,tex`\vec v=t(3,4,0)`],
      laws:['x',-3,3,tex`\vec a=2\hat i,\quad\vec b=\hat i+x\hat j`],
      triangle:['A°',15,165,tex`b=3,\quad c=4`],
      work:['θ°',0,180,tex`F=3\,\mathrm N,\quad d=2\,\mathrm m`],
      torque:['y',-4,4,tex`\vec r=2\hat i\,\mathrm m,\quad\vec F=y\hat j\,\mathrm N`]
    }[id];
    const [start,question,...check]={
      'definitions/vector':[1,T('Change the sign of t. What happens to the arrow?', 't இன் குறியை மாற்றுக. அம்பு என்ன ஆகும்?'),
        T('Can opposite arrows have equal lengths?', 'எதிர்த்திசை அம்புகளின் நீளங்கள் சமமாகுமா?'),
        tex`|-\vec v|=|\vec v|`,T('Yes. Squaring each component removes its sign.', 'ஆம். ஒவ்வொரு கூறையும் வர்க்கமாக்கும்போது குறி மறையும்.'),'formulas/vector'],
      'formulas/vector':[-2,T('Can you make a unit vector at zero?', 'பூச்சியத்தில் அலகு வெக்டர் கிடைக்குமா?'),
        T('Why divide by length?', 'நீளத்தால் ஏன் வகுக்கிறோம்?'),
        tex`|\hat v|=\dfrac{|\vec v|}{|\vec v|}=1`,T('For a nonzero vector the length becomes one and direction stays fixed.', 'பூச்சியமற்ற வெக்டரின் நீளம் ஒன்றாகும். திசை மாறாது.'),'definitions/projection'],
      'formulas/laws':[2,T('Change x. Which product stays fixed?', 'x ஐ மாற்றுக. எந்தப் பெருக்கல் மாறாது?'),
        T('When are both cross products zero?', 'இரு குறுக்குப் பெருக்கல்களும் எப்போது பூச்சியமாகும்?'),
        tex`x=0\Rightarrow\vec b=\hat i`,T('Both arrows then lie along the horizontal axis.', 'அப்போது இரு அம்புகளும் கிடை அச்சில் அமையும்.'),'theorems/laws'],
      'theorems/laws':[-2,T('Why do the two cross products cancel?', 'இரு குறுக்குப் பெருக்கல்களும் ஏன் நீங்குகின்றன?'),
        T('What if both factors are the same?', 'இரு காரணிகளும் ஒன்றெனில் என்ன ஆகும்?'),
        tex`\vec u\times\vec u=\vec0`,T('The two copies enclose zero area.', 'ஒரே வெக்டரின் இரு பிரதிகள் தரும் பரப்பளவு பூச்சியம்.'),'definitions/products'],
      'formulas/triangle':[30,T('Compare 30° and 150°. Is the area equal?', '30°, 150° இல் பரப்பளவு சமமா?'),
        T('Why is the opposite side longer at 150°?', '150° இல் எதிர்ப்பக்கம் ஏன் நீளமாகிறது?'),
        tex`\cos150^\circ=-\cos30^\circ`,T('Subtracting a negative term increases the squared length.', 'எதிர்ம உறுப்பைக் கழிக்கும்போது நீளத்தின் வர்க்கம் அதிகரிக்கும்.'),'theorems/triangle'],
      'theorems/triangle':[90,T('Which angle gives the greatest height?', 'எக்கோணத்தில் உயரம் மிக அதிகம்?'),
        T('Why halve the parallelogram area?', 'இணைகரப் பரப்பளவை ஏன் பாதியாக்குகிறோம்?'),
        tex`2K=bc\sin A`,T('A diagonal makes two congruent triangles.', 'ஒரு மூலைவிட்டம் இரு சர்வசம முக்கோணங்களைத் தரும்.'),'formulas/triangle'],
      'definitions/work':[60,T('When does the force do no work?', 'எப்போது விசை செய்யும் வேலை பூச்சியம்?'),
        T('Can the object still move?', 'அப்போதும் பொருள் நகருமா?'),
        tex`W=3(2)\cos90^\circ=0`,T('Yes. This force has no component along the motion.', 'ஆம். இயக்கத் திசையில் இவ்விசைக்குக் கூறு இல்லை.'),'formulas/work'],
      'formulas/work':[120,T('When does work become negative?', 'வேலை எப்போது எதிர்மமாகும்?'),
        T('What if the force points directly back?', 'விசை நேரெதிராக இருந்தால் என்ன ஆகும்?'),
        tex`W=6\cos180^\circ=-6\,\mathrm J`,T('The entire force opposes the displacement.', 'முழு விசையும் இடப்பெயர்ச்சிக்கு எதிராக உள்ளது.'),'definitions/torque'],
      'definitions/torque':[3,T('Reverse the force. Which way will the arm turn?', 'விசையை எதிராக்குக. தண்டு எத்திசையில் சுழலும்?'),
        T('What if the force acts through the pivot?', 'விசையின் செயல்கோடு மையம் வழிச் சென்றால்?'),
        tex`d_\perp=0\Rightarrow\vec\tau=\vec0`,T('The perpendicular distance is zero.', 'செங்குத்துத் தொலைவு பூச்சியம்.'),'formulas/torque'],
      'formulas/torque':[-2,T('Double y. What happens to the torque?', 'y ஐ இரட்டிப்பாக்குக. திருப்புத்திறன் என்ன ஆகும்?'),
        T('Why does order matter?', 'வரிசை ஏன் முக்கியம்?'),
        tex`\vec F\times\vec r=-\vec\tau`,T('Use position first. Swapping reverses nonzero torque.', 'முதலில் நிலை வெக்டரை இடுக. வரிசை மாறினால் பூச்சியமற்ற திருப்புத்திறனின் திசை மாறும்.'),'formulas/laws']
    }[group+'/'+id];
    return {id,symbol,min,max,hint,start,question,check,step:1,
      draw:v=>foundationDiagram(id,v,theorem)};
  }

  function foundationDiagram(id,v,theorem) {
    const line=(x,y,u,w,cls='guide')=>`<path class="${cls}" d="M${x} ${y}L${u} ${w}"/>`;
    const label=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`;
    const arrow=(x,y,dx,dy,color='#166353')=>!dx&&!dy?'':`<g transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})" stroke="${color}">
      <path d="M0 0H${Math.hypot(dx,dy)}m-8 -4l8 4-8 4"/></g>`;
    const dot=(x,y)=>`<circle class="point" cx="${x}" cy="${y}" r="3"/>`;
    const plum='#793974';
    const show=n=>(Math.abs(n-Math.round(n))<1e-9?'=':tex`\approx `)+Number(n.toFixed(2));
    const view=(body,result,reason)=>({drawing:`<svg role="img" viewBox="0 0 300 170">${body}</svg>`,result,reason});
    if(id==='vector'){
      const x=150+18*v,y=85-24*v;
      return view(line(25,85,275,85,'axes')+line(150,7,150,163,'axes')+
        line(x,85,x,y)+arrow(150,85,x-150,y-85)+dot(150,85)+label(x+23,y+5,v?'v':'0'),
        [tex`\vec v=(${3*v},${4*v},0),\quad|\vec v|=${5*Math.abs(v)}`,
          ...(v?[tex`\hat v=\dfrac{1}{5}(${3*Math.sign(v)},${4*Math.sign(v)},0)`]:[])],
        !v?T('Zero length. Division by zero is undefined.', 'நீளம் பூச்சியம். பூச்சியத்தால் வகுக்க முடியாது.'):
          v<0?T('Negative t reverses direction.', 'எதிர்ம t திசையை மாற்றும்.'):T('Positive t preserves direction.', 'நேர்ம t திசையை மாற்றாது.'));
    }
    if(id==='laws'){
      const y=85-22*v;
      return view(`<path fill="#e0eee5" stroke-width="1" d="M117 85L139 ${y}h44L161 85Z"/>`+
        arrow(117,85,44,0)+arrow(117,85,22,y-85,plum)+label(175,90,'a')+label(127,v?y+5:67,'b'),
        [tex`\vec a\times\vec b=${2*v}\hat k`,tex`\vec b\times\vec a=${-2*v}\hat k`,
          theorem?tex`(${2*v})+(${-2*v})=0`:tex`\vec a\cdot\vec b=\vec b\cdot\vec a=2`],
        theorem?T('The two signed coefficients add to zero.', 'இரு கெழுக்களின் கூடுதல் பூச்சியம்.'):
          T('Only the vertical component changes.', 'செங்குத்துக் கூறு மட்டுமே மாறும்.'));
    }
    if(id==='torque'){
      return view(line(46,85,200,85,'axes')+dot(46,85)+dot(200,85)+label(46,106,'O')+
        label(122,76,'2 m')+arrow(200,85,0,-17*v,plum)+label(223,90-17*v,'F'),
        [tex`\tau_z=2(${v})=${2*v}\,\mathrm{N\,m}`],
        v>0?T('Anticlockwise, out of the page.', 'கடிகார எதிர்த்திசை. தாளிலிருந்து வெளியே.'):
        v<0?T('Clockwise, into the page.', 'கடிகாரத் திசை. தாளின் உள்ளே.'):T('No force, no turning effect.', 'விசை இல்லை. சுழல் விளைவு இல்லை.'));
    }
    const a=v*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    const x=130+102*c,y=136-102*s;
    if(id==='work'){
      return view(line(12,136,288,136,'axes')+line(x,y,x,136)+arrow(130,136,x-130,y-136,plum)+
        arrow(130,136,68,0)+label(x,y-10,'F')+label(198,156,'d')+label(130,156,'0'),
        [tex`W=6\cos ${v}^\circ${show(6*c)}\,\mathrm J`],
        v===90?T('Perpendicular force does zero work.', 'செங்குத்து விசை செய்யும் வேலை பூச்சியம்.'):
        v<90?T('The force helps the motion.', 'விசை இயக்கத்திற்கு உதவுகிறது.'):T('The force opposes the motion.', 'விசை இயக்கத்தை எதிர்க்கிறது.'));
    }
    return view(line(12,136,288,136,'axes')+`<path fill="#e0eee5" d="M130 136H266L${x} ${y}Z"/>`+
      line(x,y,x,136)+label(130,157,'A')+label(266,157,'B')+label(x,y-9,'C'),
      [tex`a=\sqrt{25-24\cos ${v}^\circ}${show(Math.sqrt(25-24*c))}`,
       tex`K=6\sin ${v}^\circ${show(6*s)}`],
      v===90?T('Maximum height and area.', 'உயரமும் பரப்பளவும் உச்சம்.'):
      v>90?T('The altitude meets the extended base.', 'குத்துயரம் நீட்டிய அடிப்பக்கத்தைச் சந்திக்கும்.'):
      T('The altitude meets the base inside AB.', 'குத்துயரம் AB இல் விழுகிறது.'));
  }


  function vectorLesson(route) {
    if (distanceRoutes.has(route)) return distanceLesson(route);
    if (planeRoutes.has(route)) return planeLesson(route);
    if (lineRoutes.has(route)) return lineLesson(route);
    if (identityRoutes.has(route)) return identityLesson(route);
    if (tripleRoutes.has(route)) return tripleLesson(route);
    if (foundationRoutes.has(route)) return foundationLesson(route);
    const [,group,id] = route.split('/');
    const projection = id === 'projection', theorem = group === 'theorems';
    const [start,question,...check] = {
      'definitions/products':[60,
        T('At 90°, which product vanishes?', '90° இல் எந்தப் பெருக்கல் பூச்சியமாகும்?'),
        T('What happens at 180°?', '180° இல் என்ன நிகழும்?'),
        tex`\vec a\cdot\vec b=-6,\quad\vec a\times\vec b=\vec0`,
        T('Opposite arrows give a negative dot product and enclose no area.', 'எதிர்த்திசைகளில் புள்ளிப் பெருக்கல் எதிரெண். பரப்பளவு பூச்சியம்.'),
        'formulas/products'],
      'formulas/products':[30,
        T('Compare 30° and 150°. What stays equal?', '30°, 150° இல் எது மாறாது?'),
        T('Does reversing the order change the area?', 'வரிசை மாறினால் பரப்பளவு மாறுமா?'),
        tex`\vec b\times\vec a=-(\vec a\times\vec b)`,
        T('The nonzero normal reverses. Its length stays fixed.', 'பூச்சியமற்ற குறுக்குப் பெருக்கலின் திசை மாறும். நீளம் மாறாது.'),
        'theorems/products'],
      'theorems/products':[90,
        T('Why is the sum of squares fixed?', 'வர்க்கங்களின் கூடுதல் ஏன் மாறவில்லை?'),
        T('Which identity explains the sum?', 'கூடுதலை விளக்கும் முற்றொருமை எது?'),
        tex`36(\cos^2\theta+\sin^2\theta)=36`,
        T('Both products use the same lengths. Squaring removes the sign.', 'இரு பெருக்கல்களிலும் அதே நீளங்கள் வருகின்றன. வர்க்கத்தில் குறி மறையும்.'),
        'definitions/projection'],
      'definitions/projection':[3,
        T('Move left of zero. Which way does p point?', 'பூச்சியத்திற்கு இடப்புறம் நகர்த்துக. p எத்திசையில் அமையும்?'),
        T('Can a nonzero vector have zero projection?', 'பூச்சியமற்ற வெக்டரின் வீழல் பூச்சியமாகுமா?'),
        tex`(0,3,0)\cdot(2,0,0)=0`,
        T('Yes. A perpendicular arrow has no component along the axis.', 'ஆம். செங்குத்தான வெக்டருக்கு அச்சின் திசையில் கூறு இல்லை.'),
        'formulas/projection'],
      'formulas/projection':[-2,
        T('The length of b is two. What is s?', 'b இன் நீளம் இரண்டு. s இன் மதிப்பு என்ன?'),
        T('Reverse the axis. What changes?', 'அச்சுத் திசையை மாற்றினால் எது மாறும்?'),
        tex`(-s)(-\hat b)=s\hat b`,
        T('The signed length and unit direction both reverse. The projected vector stays fixed.', 'குறியும் அலகுத் திசையும் மாறும். வெக்டர் வீழல் மாறாது.'),
        'definitions/products']
    }[group+'/'+id];
    return {id,question,check,step:1,start,
      symbol:projection?'x':'θ°', min:projection?-4:0, max:projection?4:180,
      hint:projection?tex`\vec a=(x,3,0),\quad\vec b=2\hat i`:
        tex`|\vec a|=2,\quad|\vec b|=3`,
      draw(value) {
        const angle=value*Math.PI/180;
        const x=projection?value:3*Math.cos(angle);
        const y=projection?3:3*Math.sin(angle);
        const scale=projection?30:32, o=projection?150:116;
        const X=o+scale*x, Y=126-scale*y, end=o+2*scale;
        const arrow=(dx,dy,colour)=>`<g transform="translate(${o} 126) rotate(${Math.atan2(dy,dx)*180/Math.PI})" stroke="${colour}">
          <path d="M0 0H${Math.hypot(dx,dy)}m-9 -4l9 4-9 4"/></g>`;
        const drawing=`<svg viewBox="0 0 300 158" role="img">
          <path class="axes" d="M8 126H292"/>
          ${projection?'':`<path fill="#e0eee5" stroke-width="1" d="M${o} 126L${X} ${Y}h64L${end} 126Z"/>`}
          <path class="guide" d="M${X} ${Y}V126"/>
          ${arrow(X-o,Y-126,'#793974')}${arrow(end-o,0,'#166353')}
          <text x="${X}" y="${Y-10}">${projection?'a':'b'}</text>
          <text x="${end}" y="148">${projection?'b':'a'}</text>
          <text x="${o}" y="148">0</text>
          ${projection && value?`<path stroke="#994600" d="M${o} 119H${X}l${-7*Math.sign(x)} -4m0 8l${7*Math.sign(x)} -4"/>
          <text x="${(X+o)/2}" y="109">p</text>`:''}
          </svg>`;
        if (projection) return {drawing,result:[
          tex`s=\dfrac{${2*x}}{2}=${x},\quad\vec p=(${x},0,0)`],
          reason:x===0?T('Perpendicular. The projection is zero.','செங்குத்து. வீழல் பூச்சியம்.'):
            x<0?T('The projection points opposite to b.', 'வீழல் b க்கு எதிர்த்திசையில் உள்ளது.'):
            T('The projection points along b.', 'வீழல் b இன் திசையில் உள்ளது.')};
        const show=n=> (Math.abs(n-Math.round(n))<1e-9?'=':tex`\approx `)+Number(n.toFixed(2));
        const result=[tex`\vec a\cdot\vec b=6\cos${value}^\circ${show(2*x)}`,
          tex`|\vec a\times\vec b|=6\sin${value}^\circ${show(2*y)}`];
        if (theorem) result.push(tex`36(\cos^2\theta+\sin^2\theta)=36`);
        return {drawing,result,reason:value===90?
          T('Zero dot product, maximum area.', 'புள்ளிப் பெருக்கல் பூச்சியம். பரப்பளவு உச்சம்.'):
          value===0||value===180?T('Parallel arrows enclose no area.', 'இணை வெக்டர்களின் இணைகரப் பரப்பளவு பூச்சியம்.'):
          value<90?T('Foot on the right. Positive dot product.', 'பாதம் வலப்புறம். புள்ளிப் பெருக்கல் மிகை.'):
          T('Foot on the left. Negative dot product.', 'பாதம் இடப்புறம். புள்ளிப் பெருக்கல் குறை.')};
      }};
  }

  function anglePanels(route,lesson=null) {
    const sine = route.endsWith('/sine');
    const start = lesson ? {values:[lesson.start],mode:0} : sine ? {values:[route.includes('/definitions/')?0.5:-1],mode:0}
      : route.includes('/theorems/') ? {values:[2,2],mode:2} : {values:[0.6,0.8],mode:0};
    const initial = () => ({values:start.values.slice(),mode:start.mode,subtract:false,predict:false});
    const state = memory.get(route) || initial();
    memory.set(route,state);
    const panel = disclosure(route+'/study',T('Explore','ஆராய்க'),'reference-panel angle-lab');
    const box = el('div','','reference-study');
    const question = el('div',lesson ? lesson.question : sine ? T('Which angle gives this sine?','இந்த சைன் மதிப்பைத் தரும் கோணம் எது?')
      : T('Can we use the formula directly?','சூத்திரத்தை நேரடியாகப் பயன்படுத்தலாமா?'),'study-prompt');
    const plot = el('div','','study-plot');
    const live = el('div','','study-result');
    live.setAttribute('aria-live','polite');
    live.setAttribute('aria-atomic','true');
    const operations = el('div','','study-actions');
    const rule = el('div');
    if (lesson) {
      const hint = lesson.hint ?? {'recover-angle':tex`\theta=n\pi/6`,conversions:tex`u=\sqrt{1-x^2}`,
        triples:lesson.cosineTriple?tex`\cos P=4x^3-3x`:tex`\sin P=3x-4x^3`,'twice-sine':tex`\sin P=2x\sqrt{1-x^2}`}[lesson.id];
      if (hint) rule.append(math(hint));
    }
    const button = (title,action) => {
      const b = el('button',title);
      b.type='button';
      b.onclick=()=>{action(); update();};
      return b;
    };
    if (!sine && !lesson) {
      ['sin⁻¹','cos⁻¹','tan⁻¹'].forEach((name,i)=>{
        operations.append(button(name,()=>{state.mode=i;}));
      });
      for (const [i,name] of ['+','−'].entries()) {
        const choice = button(name,()=>{state.subtract=Boolean(i);});
        choice.setAttribute('aria-label',i ? T('Difference','வித்தியாசம்') : T('Sum','கூடுதல்'));
        operations.append(choice);
      }
    }
    const limit = sine ? 1.2 : 2;
    const controls = start.values.map((value,i)=>{
      const symbol = lesson ? lesson.symbol : i?'y':'x';
      const control = integerControl(symbol,symbol,lesson?.min ?? -limit,lesson?.max ?? limit,value);
      control.input.step=lesson?.step ?? '0.1';
      control.input.value=state.values[i];
      control.input.dispatchEvent(new Event('input'));
      control.input.oninput=()=>{
        state.values[i]=control.input.valueAsNumber;
        update();
      };
      return control;
    });
    const actions = el('div','','study-actions');
    const predict = button('',()=>{state.predict=!state.predict;});
    actions.append(predict,button(T('Reset','மீட்டமை'),()=>{
      Object.assign(state,initial());
      controls.forEach(({input},i)=>{
        input.value=state.values[i];
        input.dispatchEvent(new Event('input'));
      });
    }));
    function update() {
      [...operations.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state.mode || i===3+Number(state.subtract))));
      if (!sine && !lesson) {
        const op = state.subtract?'-':'+';
        rule.replaceChildren(math(state.mode===2 ? `N=x${op}y,\\quad D=1${state.subtract?'+':'-'}xy` :
          state.mode===0 ? 'S(x)'+op+'S(y)' : 'C(x)'+op+'C(y)'));
      }
      predict.textContent = state.predict ? T('Reveal','காண்க') : T('Predict','கணிக்க');
      predict.setAttribute('aria-expanded',String(!state.predict));
      if (state.predict) {
        plot.replaceChildren();
        live.replaceChildren(lesson ? T('Predict the result, then reveal.', 'முடிவைக் கணித்த பின் விடையைக் காண்க.') : T('Predict the angle in radians, then reveal.', 'கோணத்தை ரேடியனில் கணித்த பின் விடையைக் காண்க.'));
      } else {
        const {drawing,result,reason} = lesson?.draw ? lesson.draw(state.values[0]) :
          lesson ? branchResult(lesson.id,state.values[0],lesson.cosineTriple) : angleLabResult(sine,state.values,state.mode,state.subtract);
        plot.innerHTML=drawing;
        plot.firstChild?.setAttribute('aria-label',reason);
        live.replaceChildren(...result.map(t=>math(t)),el('div',reason));
      }
      queueFormulaLayout();
    }
    box.append(question,operations,rule,...controls.map(c=>c.row),plot,live,actions);
    panel.append(box);
    update();

    const [prompt,example,answer,target] = lesson?.check ?? {
      'definitions/sine':[T('Why exclude 5π/6?', '5π/6 ஐ ஏன் தவிர்க்கிறோம்?'),
        tex`\sin^{-1}(\sin(5\pi/6))=\pi/6`,
        T('Both angles have sine 1/2. Only π/6 lies between −π/2 and π/2.',
          'இரு கோணங்களின் சைன் மதிப்பும் 1/2. π/6 மட்டுமே −π/2 முதல் π/2 வரை உள்ளது.'),'formulas/recover-angle'],
      'formulas/sine':[T('What changes if the sign flips?', 'குறி மாறினால் என்ன மாறும்?'),
        tex`\sin^{-1}(-1/2)=-\pi/6`,
        T('Reflect π/6 through zero. The new angle stays in range and its sine changes sign.',
          'π/6 ஐ பூச்சியத்தைப் பொறுத்துப் பிரதிபலிக்கவும். புதிய கோணம் வீச்சகத்திலேயே இருக்கும். சைன் மதிப்பின் குறி மாறும்.'),'formulas/reflection'],
      'formulas/sums':[T('Can two valid inputs fall outside the sum rule?', 'இரு சரியான உள்ளீடுகளுக்குக் கூட்டல் விதி பொருந்தாமல் போகுமா?'),
        tex`S(1)+S(1)=\pi\ne S(0)`,
        T('Each angle is π/2. Their sum is outside the sine branch. Its sine is zero, but inverse sine returns zero.',
          'ஒவ்வொரு கோணமும் π/2. கூடுதல் சைனின் முதன்மை இடைவெளிக்கு வெளியே உள்ளது. அதன் சைன் பூச்சியம். நேர்மாறு சைனும் பூச்சியத்தையே தரும்.'),'theorems/sums'],
      'theorems/sums':[T('Why add π when x = y = 2?', 'x = y = 2 எனில் ஏன் π கூட்ட வேண்டும்?'),
        tex`N=4,\quad D=-3`,
        T('Positive sine and negative cosine place the sum in quadrant II. T(−4/3) is negative. Adding π restores the required angle.',
          'சைன் மிகை, கொசைன் குறை. எனவே கூடுதல் இரண்டாம் கால்பகுதியில் உள்ளது. T(−4/3) குறை. π கூட்டினால் உரிய கோணம் கிடைக்கும்.'),'formulas/twice-tangent']
    }[route.slice('library-4/'.length)];
    const check = disclosure(route+'/check',prompt,'ch2-prediction angle-check');
    const chapter = Number(route.split('/')[0].slice(8));
    const related = GoldBooks[chapter].find(item=>item.id===target.split('/')[1]);
    check.append(math(example),el('p',answer),link(T('Read next · ','அடுத்து வாசிக்க · ')+
      T(related.title.en,related.title.ta),'library-'+chapter+'/'+target,'glee-link-pill'));
    return [panel,check];
  }

  function panels(route) {
    if (!G12Release.public.some(chapter => route.startsWith('library-' + chapter + '/'))) return [];
    if (vectorRoutes.has(route)) return anglePanels(route,vectorLesson(route));
    if (contactRoutes.has(route)) return anglePanels(route,contactLesson(route));
    if (focalRoutes.has(route)) return anglePanels(route,focalLesson(route));
    if (circleRoutes.has(route)) return anglePanels(route,circleLesson(route));
    if (conicRoutes.has(route)) return anglePanels(route,conicLesson(route));
    if (/^library-4\/(?:(?:definitions|formulas)\/sine|(?:formulas|theorems)\/sums)$/.test(route)) return anglePanels(route);
    if (route.startsWith('library-4/')) return anglePanels(route,branchLesson(route));
    const id = route.split('/').pop();
    const kind = routes[route];
    const panels = [];
    if (kind) panels.push(instrument(route,kind));
    if (kind && route.startsWith('library-3/')) panels.push(rootCheck(route));
    const unity = ['roots-of-unity','roots-and-unity','nth-roots-and-unity'].includes(id);
    if (unity || id==='complete' || id==='polynomial') {
      const bridge = disclosure(route+'/bridge',T('One equation, two viewpoints','ஒரு சமன்பாடு, இரு பார்வைகள்'));
      bridge.append(
        el('p',T('Four quarter turns give the fourth roots of unity. Each point supplies a linear factor.',
          'கால் சுற்றுகளால் ஒன்றின் நான்காம் படிமூலங்கள் கிடைக்கும். ஒவ்வொரு புள்ளியும் ஒரு நேரிய காரணியைத் தரும்.')),
        math(tex`w^4=1,\quad w=1,i,-1,-i`),
        math(tex`w^4-1=(w-1)(w+1)(w-i)(w+i)`),
        el('p',T('The real graph has only two crossings. The complex plane shows all four roots.',
          'மெய் வரைபடம் இரு இடங்களில் மட்டுமே அச்சைக் கடக்கும். கலப்பெண் தளத்தில் நான்கு மூலங்களும் தெரியும்.')));
      if (G12Release.public.includes(unity ? 3 : 2)) bridge.append(
        link(unity ? T('Count roots in Chapter 3 →','அத்தியாயம் 3 · மூலங்களை எண்ணுக →')
          : T('See the square in Chapter 2 →','அத்தியாயம் 2 · சதுரத்தைக் காண்க →'),
          unity ? 'library-3/theorems/complete' : 'library-2/definitions/roots-of-unity','glee-link-pill'));
      panels.push(bridge);
    }
    const task = practice(kind?.startsWith('eq-') ? id : kind || (route.startsWith('library-3/') && id));
    if (task) {
      const [prompt,given,help,answer] = task;
      const panel = disclosure(route+'/practice',T('Try on paper','தாளில் முயல்க'),'reference-practice');
      const hint = disclosure(route+'/hint',T('A hint','சிறு குறிப்பு'));
      const check = disclosure(route+'/check',T('Check your work','சரிபார்க்க'));
      // Nested steps keep their own state on language changes.
      hint.className = check.className = 'reference-step';
      hint.append(el('p',help));
      check.append(math(answer));
      panel.append(el('p',prompt),math(given),hint,check);
      panels.push(panel);
    }
    return panels;
  }
  return {routes, panels, conicRoutes, circleRoutes, focalRoutes, contactRoutes, vectorRoutes};
})();
