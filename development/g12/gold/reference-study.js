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
  function plane(kind, values, operation) {
    const [a,b] = values;
    const polynomial = ['factors','coefficients','discriminant','shift','signs'].includes(kind);
    const unit = kind==='turn' || kind==='angles' ? 64 : 17;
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
    const fields = {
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
    const question = el('div',prompts[kind],'study-prompt');
    const rule = {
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
    const options = {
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
    if (theorem) panel.classList.add('theorem-lab');
    panel.append(box);
    const support = {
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
    const [question,example,answer] = {
      'formulas/conjugate': [
        T('Why is the constant term positive here?', 'இங்கு மாறிலி உறுப்பு ஏன் மிகை?'),
        tex`(2+i)(2-i)=4-i^2=5`,
        T('The constant is the product of the roots. It equals the squared distance from zero.',
          'மாறிலி உறுப்பு மூலங்களின் பெருக்கற்பலன். இது ஆதியிலிருந்து உள்ள தொலைவின் வர்க்கம்.')],
      'theorems/conjugate': [
        T('What if a coefficient is nonreal?', 'ஒரு கெழு மெய்யெண் இல்லையெனில் என்ன ஆகும்?'),
        tex`P(x)=x-i,\quad P(-i)=-2i`,
        T('Here i is a root but −i is not. Real coefficients ensure conjugation leaves every coefficient unchanged.',
          'இங்கு i ஒரு மூலம். ஆனால் −i மூலமல்ல. மெய்க் கெழுக்களின் இணை அவற்றையே தரும்.')],
      'definitions/signs': [
        T('How do we handle a missing term?', 'விடுபட்ட உறுப்பை எவ்வாறு கையாள்வது?'),
        tex`x^2-4\quad (+,0,-)\to (+,-)`,
        T('Skip the zero coefficient of x. The change from positive to negative counts once.',
          'x இன் பூச்சியக் கெழுவை நீக்குக. மிகையிலிருந்து குறைக்கு ஒரு குறி மாற்றம்.')],
      'formulas/signs': [
        T('How do we count negative roots?', 'குறை மூலங்களை எவ்வாறு எண்ணுவது?'),
        tex`P(x)=x^2+3x+2`,
        T('Replace x by −x. Only odd powers change sign. Two changes allow two or zero negative roots. Factoring gives −1 and −2.',
          'x க்கு −x இடுக. ஒற்றை அடுக்குகளின் குறி மட்டும் மாறும். இரு மாற்றங்களுக்கு 2 அல்லது 0 குறை மூலங்கள் அமையலாம். காரணிப்படுத்தினால் −1, −2 கிடைக்கும்.')],
      'theorems/signs': [
        T('Can the same signs give different counts?', 'ஒரே குறி வரிசையில் மூல எண்ணிக்கை மாறுமா?'),
        tex`P(x)=x^2-3x+c`,
        T('Try c = 2, then 3. The signs stay + − +. The roots 1 and 2 disappear from the real axis as the discriminant turns negative.',
          'c = 2, பின்னர் 3 என முயல்க. குறிகள் + − + எனவே உள்ளன. பண்புகாட்டி குறையாகும்போது 1, 2 என்ற இரு மெய் மூலங்களுக்குப் பதில் மெய்யற்ற மூலங்கள் கிடைக்கும்.')]
    }[route.slice('library-3/'.length)];
    const card = disclosure(route+'/root-check',question,'root-check');
    card.append(math(example),el('p',answer));
    return card;
  }

  function panels(route) {
    const id = route.split('/').pop();
    const kind = routes[route];
    const panels = [];
    if (kind) panels.push(instrument(route,kind));
    if (kind==='conjugate' || kind==='signs') panels.push(rootCheck(route));
    const unity = ['roots-of-unity','roots-and-unity','nth-roots-and-unity'].includes(id);
    if (unity || id==='complete' || id==='polynomial') {
      const bridge = disclosure(route+'/bridge',T('One equation, two viewpoints','ஒரு சமன்பாடு, இரு பார்வைகள்'));
      bridge.append(
        el('p',T('Four quarter turns give the fourth roots of unity. Each point supplies a linear factor.',
          'கால் சுற்றுகளால் ஒன்றின் நான்காம் படிமூலங்கள் கிடைக்கும். ஒவ்வொரு புள்ளியும் ஒரு நேரிய காரணியைத் தரும்.')),
        math(tex`w^4=1,\quad w=1,i,-1,-i`),
        math(tex`w^4-1=(w-1)(w+1)(w-i)(w+i)`),
        el('p',T('The real graph has only two crossings. The complex plane shows all four roots.',
          'மெய் வரைபடம் இரு இடங்களில் மட்டுமே அச்சைக் கடக்கும். கலப்பெண் தளத்தில் நான்கு மூலங்களும் தெரியும்.')),
        link(unity ? T('Count roots in Chapter 3 →','அத்தியாயம் 3 · மூலங்களை எண்ணுக →')
          : T('See the square in Chapter 2 →','அத்தியாயம் 2 · சதுரத்தைக் காண்க →'),
          unity ? 'library-3/theorems/complete' : 'library-2/definitions/roots-of-unity','glee-link-pill'));
      panels.push(bridge);
    }
    const task = practice(kind || (route.startsWith('library-3/') && id));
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
  return {routes, panels};
})();
