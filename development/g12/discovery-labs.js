// Chapter 2 only. These pure functions also run in the independent arithmetic tests.
const pi = Math.PI, rad = pi / 180;
const clean = x => x === 0 ? 0 : x;

export function squareRoots(a, b) {
  if (!a && !b) return [[0, 0]];
  // Calculate the larger component first. Subtracting near-equal magnitudes
  // would erase the other component for points close to the real axis.
  const large = Math.sqrt((Math.hypot(a, b) + Math.abs(a)) / 2);
  const [x, y] = a >= 0 ? [large, b / (2 * large)]
    : [Math.abs(b) / (2 * large), b < 0 ? -large : large];
  return [[x, clean(y)], [clean(-x), clean(-y)]];
}

export function argument(x, y) {
  if (!x && !y) return null;
  const angle = Math.atan2(y, x);
  return angle === -pi && y === 0 ? pi : clean(angle);
}

export const rectangular = (r, theta) => [r * Math.cos(theta), r * Math.sin(theta)];
export function combine(r, theta, s, phi, divide = false) {
  if (divide && !s) return null;
  const radius = divide ? r / s : r * s;
  return [radius, radius ? (divide ? theta - phi : theta + phi) : null];
}

export function power(n) {
  // (1+i)^-1 = (1-i)/2. Keep the numerator integral and reduce powers of two.
  let x = 1, y = 0, d = 1;
  for (let k = 0; k < Math.abs(n); k++) {
    if (n < 0) {
      [x, y] = [x + y, y - x];
      d *= 2;
      if (!(x % 2 || y % 2)) { x /= 2; y /= 2; d /= 2; }
    } else [x, y] = [x - y, x + y];
  }
  return [x, y, d];
}

export function roots(r, theta, n) {
  if (!r) return [[0, 0]];
  return Array.from({length:n}, (_, k) => rectangular(r ** (1/n), (theta + 2*pi*k)/n));
}

const tex = String.raw;
const number = value => {
  const [digits, exponent] = Number(value.toPrecision(5)).toString().split('e');
  return exponent ? tex`${digits}\cdot10^{${Number(exponent)}}` : digits;
};
function complex(x, y) {
  if (!y) return number(x);
  return (x ? number(x) : '') + (y < 0 ? '-' : x ? '+' : '') +
    (Math.abs(y) === 1 ? '' : number(Math.abs(y))) + 'i';
}
const cis = (r, degrees) => r ? tex`${number(r)}\operatorname{cis}(${number(degrees)}^\circ)` : '0';
const p = (en, ta) => el('p', T(en, ta));
const eq = value => math(value);
const pos = ([x, y], scale) => [120 + scale*x, 104 - scale*y];
const green = '#166353', wine = '#862d41';
const line = (a, b, color = green) =>
  `<path d="M${a} L${b}" stroke="${color}" stroke-width="2" fill="none"/>`;
const point = ([x,y], color = green) => `<circle cx="${x}" cy="${y}" r="4" fill="${color}"/>`;
const ring = radius => `<circle cx="120" cy="104" r="${radius}" fill="none" stroke="#96aaa2" stroke-dasharray="4 3"/>`;

function arc(start, angle, radius, dashed = false) {
  if (!angle) return '';
  const at = t => pos(rectangular(radius, t), 1);
  return `<path d="M${at(start)} A${radius} ${radius} 0 0 ${angle < 0 ? 1 : 0} ${at(start+angle)}"
    stroke="${dashed ? green : wine}" stroke-width="2.5" stroke-dasharray="${dashed ? '3 2' : 'none'}" fill="none"/>`;
}

function plane(drawing, label) {
  const plot = el('div', '', 'discovery-plot');
  plot.innerHTML = `<svg class="glee-svg" role="img" viewBox="0 0 240 208">
    <path d="M16 104H224m-6 -4 6 4-6 4 M120 194V14m-4 6 4-6 4 6" fill="none" stroke="#687872"/>
    <text x="220" y="122">Re</text><text x="139" y="12">Im</text>${drawing}</svg>`;
  plot.firstChild.setAttribute('aria-label', label);
  plot.append(el('small', label));
  return plot;
}

function fold(title, ...nodes) {
  const details = el('details');
  details.append(el('summary', title), ...nodes);
  details.addEventListener('toggle', queueFormulaLayout);
  return details;
}
const why = (...nodes) => fold(T('Why does it work?', 'ஏன் இப்படி?'), ...nodes);
function challenge(prompt, ...steps) {
  const box = el('div', '', 'discovery-recall');
  box.append(el('strong', T('Try on paper', 'தாளில் முயலுங்கள்')), prompt,
    fold(T('Check your answer', 'விடையைச் சரிபாருங்கள்'), ...steps));
  return box;
}

function button(text, action) {
  const b = el('button', text);
  b.type = 'button';
  b.addEventListener('click', action);
  return b;
}

function field(parent, name, title, initial, min, max, step = 1) {
  const label = el('label');
  label.append(el('span',title));
  const input = el('input');
  Object.assign(input, {type:step === 'any' ? 'number' : 'range', name, min, max, step, value:initial});
  // The adjacent output also accepts a label. Name the input explicitly.
  input.setAttribute('aria-label',title);
  input.dataset.initial = initial;
  if (step === 'any') input.required = true;
  else label.append(el('output'));
  label.append(input);
  parent.append(label);
  return input;
}

function presets(parent, x, y, values) {
  const bar = el('div', '', 'discovery-buttons');
  const group = parent.closest('.discovery-controls') || parent;
  for (const [label, a, b] of values) {
    const choice = button(label, () => {
      x.value = a;
      if (y) y.value = b;
      x.dispatchEvent(new Event('input', {bubbles:true}));
    });
    const mark = () => choice.setAttribute('aria-pressed', String(x.valueAsNumber === a && (!y || y.valueAsNumber === b)));
    group.addEventListener('input', mark);
    group.addEventListener('reset', mark);
    mark();
    bar.append(choice);
  }
  parent.append(bar);
}

function freeControls(box) {
  const controls = fold(T('Explore freely', 'விருப்பப்படி மாற்றிப் பாருங்கள்'));
  box.append(controls);
  return controls;
}

function twoRoots(box) {
  const free = freeControls(box);
  const a = field(free, 'a', T('Real part a', 'மெய்ப் பகுதி a'), -3, -100, 100, 'any');
  const b = field(free, 'b', T('Imaginary part b', 'கற்பனைப் பகுதி b'), -4, -100, 100, 'any');
  presets(box, a, b, [['−3−4i',-3,-4], ['3+4i',3,4], ['−9',-9,0], ['9',9,0], ['0',0,0]]);
  return (ask, result, show) => {
    const A = a.valueAsNumber, B = b.valueAsNumber;
    const pairs = squareRoots(A, B);
    const [x,y] = pairs[0];
    const relation = Number.isInteger(x) && Number.isInteger(y) ? '=' : tex`\approx`;
    const rounded = [A,B].some(v => Number(v.toPrecision(5)) !== v);
    ask.append(eq(tex`w^2=z${rounded ? '\\approx' : '='}${complex(A,B)}`));
    if (!show && B) {
      ask.append(p('Which two sign pairs work?', 'எந்த இரு குறி இணைகள் பொருந்தும்?'));
      const grid = el('div', '', 'discovery-grid');
      for (const u of [x,-x]) for (const v of [Math.abs(y),-Math.abs(y)]) {
        grid.append(eq(complex(u,v)));
      }
      ask.append(grid);
    } else if (!show) ask.append(p('How many different roots? On which axis?', 'எத்தனை வெவ்வேறு மூலங்கள்? எந்த அச்சில் அமையும்?'));
    if (!show) return;
    if (pairs.length === 1) {
      result.append(plane(point([120,104]), T('One distinct root at the origin.', 'ஆதியில் ஒரே ஒரு மூலம்.')),
        eq('w=0'), eq('0^2=0'), p('Its opposite is itself.', 'பூஜ்ஜியத்தின் எதிரெண்ணும் பூஜ்ஜியமே.'));
    } else {
      const scale = 76 / Math.hypot(x,y);
      const [u,v] = pairs.map(z => pos(z, scale));
      result.append(plane(line(u,v)+point(u)+point(v,wine)+`<circle cx="${u[0]}" cy="${u[1]}" r="7" fill="none" stroke="${green}"/>`,
        T('Roots only. The circled principal root and its opposite lie equally far from the origin.',
          'மூலங்கள் மட்டும். வட்டமிட்ட முதன்மை மூலமும் அதன் எதிரெண்ணும் ஆதியிலிருந்து சம தொலைவில் உள்ளன.')),
        eq(tex`r=|z|${relation} ${number(Math.hypot(A,B))}`),
        eq(tex`\sqrt z${relation} ${complex(x,y)}`),eq(tex`w${relation}\pm(${complex(x,y)})`));
      if (B) result.append(p(B < 0 ? 'Opposite signs give a negative product.' : 'Like signs give a positive product.',
        B < 0 ? 'வெவ்வேறு குறிகள் குறைப் பெருக்கற்பலனைத் தரும்.' : 'ஒரே குறிகள் மிகைப் பெருக்கற்பலனைத் தரும்.'),
        eq(tex`2xy${rounded ? '\\approx' : '='}${number(B)}`));
      else result.append(p(A < 0 ? 'A negative real number needs imaginary roots since i² = −1.' : 'A positive real number has two real roots.',
        A < 0 ? 'i² = −1 என்பதால் குறை மெய்யெண்ணின் மூலங்கள் கற்பனை எண்கள்.' : 'மிகை மெய்யெண்ணிற்கு இரு மெய் மூலங்கள் உள்ளன.'));
      for (const [s,t] of pairs) {
        result.append(eq(tex`(${complex(s,t)})^2${relation} ${complex(s*s-t*t,2*s*t)}`));
      }
      result.append(why(eq('w=x+iy'), eq('w^2=x^2-y^2+2xyi'), eq('x^2-y^2=a'), eq('2xy=b'),
        p('Square and add. The sum of squares is nonnegative.', 'இரண்டையும் வர்க்கமாக்கிக் கூட்டுக. வர்க்கங்களின் கூடுதல் குறையெண் ஆகாது.'),
        eq('(x^2+y^2)^2=a^2+b^2'), eq('x^2+y^2=r'),
        p('Add and subtract the two equations for the squares.', 'வர்க்கங்களுக்கான இரு சமன்பாடுகளைக் கூட்டியும் கழித்தும் காண்க.'),
        eq(tex`x^2=\dfrac{r+a}{2}`), eq(tex`y^2=\dfrac{r-a}{2}`),
        p('Choose x positive for the principal root. If x is zero, take y nonnegative.',
          'முதன்மை மூலத்திற்கு x மிகையாக இருக்கட்டும். x பூஜ்ஜியமானால் y குறையற்றதாக இருக்க வேண்டும்.')));
    }
    result.append(challenge(eq('w^2=5+12i'), eq('r=13'), eq('w=\\pm(3+2i)'),
      eq('(3+2i)^2=9-4+12i'), eq('(-w)^2=w^2')));
  };
}


// These are the exact multiples of π/4 on the integer grid.
export function exactAngle(a,b) {
  if ((!a && !b) || (a && b && Math.abs(a)!==Math.abs(b))) return null;
  const eighths = Math.round(argument(a,b)*4/pi);
  const value = ['0',tex`\dfrac{\pi}{4}`,tex`\dfrac{\pi}{2}`,tex`\dfrac{3\pi}{4}`,tex`\pi`];
  return (eighths<0 ? '-' : '') + value[Math.abs(eighths)];
}

function compass(box) {
  const free = freeControls(box);
  const x = field(free, 'x', T('Real part x','மெய்ப் பகுதி x'), -1, -5, 5);
  const y = field(free, 'y', T('Imaginary part y','கற்பனைப் பகுதி y'), 1, -5, 5);
  presets(box,x,y,[['I · 1+i',1,1],['II · −1+i',-1,1],['III · −1−i',-1,-1],['IV · 1−i',1,-1]]);
  presets(free,x,y,[['+x',1,0],['−x',-1,0],['+y',0,1],['−y',0,-1],['O',0,0]]);
  return (ask, result, show) => {
    const a = +x.value, b = +y.value, theta = argument(a,b);
    ask.append(eq(`z=${complex(a,b)}`));
    if (!show) {
      ask.append(p('From the positive real axis, which way would you turn for the principal angle?',
        'முதன்மை வீச்சைக் காண மிகை மெய் அச்சிலிருந்து எந்தத் திசையில் திரும்புவீர்கள்?'));
      return;
    }
    if (theta === null) result.append(plane(point([120,104])+'<text x="98" y="119">O (0,0)</text>',
      T('The origin has no direction. Its argument is undefined.', 'ஆதிக்குத் திசை இல்லை. அதன் வீச்சு வரையறுக்கப்படாது.')));
    else {
      // A common scale on both axes, fitted to the selected vector.
      const end = pos([a,b], 74/Math.hypot(a,b));
      const ref = a && b ? Math.atan(Math.abs(b/a)) : null;
      const start = a < 0 ? Math.sign(b)*pi : 0;
      const direction = theta < 0 ? T('Clockwise', 'கடிகாரத் திசை') :
        theta > 0 ? T('Anticlockwise', 'கடிகார எதிர்த்திசை') : T('No turn', 'சுழற்சி இல்லை');
      const right = a > 0 || (!a && b < 0);
      const labelX = right ? 203 : 37;
      const labelY = b>0 ? Math.min(end[1]-14,72) : b<0 ? Math.max(end[1]+16,146) : 83;
      const labels = `<text class="glee-key" x="${labelX}" y="${labelY}">z (${a}, ${b})</text>
        <text x="${a<0 ? 131 : 109}" y="${b<0 ? 93 : 115}">O</text>`;
      const exact = exactAngle(a,b);
      result.append(plane(line([120,104],end) + point(end) + labels +
        arc(0,theta,34) + (ref ? arc(start,theta-start,53,true) : ''),
        direction + (theta ? T(' · Solid arc θ', ' · தொடர்வில் θ') : '') +
          (ref ? T(' · Dashed arc α', ' · இடைக்கோட்டு வில் α') : '')),
        eq(exact ? tex`\operatorname{Arg}(z)=${exact}=${Math.round(theta/rad)}^\circ`
          : tex`\operatorname{Arg}(z)\approx ${number(theta/rad)}^\circ`));
      if (!exact) result.append(eq(tex`\theta\approx ${number(theta)}\ \mathrm{rad}`));
      if (ref) {
        const rule = a>0 ? (b>0 ? '\\alpha' : '-\\alpha') : (b>0 ? '\\pi-\\alpha' : '\\alpha-\\pi');
        result.append(eq(tex`\alpha=\tan^{-1}\dfrac{${Math.abs(b)}}{${Math.abs(a)}}${exact ? '=\\dfrac{\\pi}{4}' : '\\approx '+number(ref/rad)+'^\\circ'}`),
          eq(tex`\theta=${rule}`));
      }
    }
    result.append(why(eq(tex`-\pi<\theta\le\pi`), eq(tex`\arg z=\theta+2k\pi`), eq(tex`k\in\mathbb Z,\ z\ne0`),
      p('Use the quadrant off the axes. On an axis read the direction directly.', 'அச்சுகளில் இல்லாதபோது கால்பகுதியைப் பயன்படுத்துக. அச்சில் திசையை நேராகக் காண்க.'),
      eq(tex`\mathrm{I}:\alpha\quad\mathrm{II}:\pi-\alpha`), eq(tex`\mathrm{III}:\alpha-\pi\quad\mathrm{IV}:-\alpha`),
      eq(tex`+x:0\quad -x:\pi`), eq(tex`+y:\dfrac\pi2\quad -y:-\dfrac\pi2`),
      p('Both slopes equal 1, but the rays point opposite ways.', 'இரு சாய்வுகளும் 1. ஆனால் கதிர்கள் எதிர்த்திசைகளில் உள்ளன.'),
      eq(tex`(1,1)\to\dfrac\pi4`), eq(tex`(-1,-1)\to-\dfrac{3\pi}4`)),
      challenge(eq(tex`\operatorname{Arg}(-\sqrt3-i)=\,?`),eq(tex`\mathrm{III}:\alpha=\dfrac\pi6`),eq(tex`\alpha-\pi=-\dfrac{5\pi}6`)));
  };
}

function polar(box, lab) {
  const free = el('div','','zen-parameters');
  box.append(free);
  const radius = field(free,'r',T('Radius r','ஆரம் r'),2,0,5,.1);
  const angle = field(free,'theta',T('Angle θ (°)','கோணம் θ (°)'),60,-180,180,1);
  presets(box,radius,angle,[['2 ∠ 60°',2,60],['2 ∠ 120°',2,120],['4 ∠ 60°',4,60]]);
  const experiment = el('div','','zen-parameters');
  const second = field(experiment,'s',T('Second radius s','இரண்டாம் ஆரம் s'),2,0,5);
  const answers = el('div','','zen-operations');
  answers.setAttribute('aria-live', 'polite');
  const operations = fold(T('Multiply or divide', 'பெருக்கல் அல்லது வகுத்தல்'),experiment,answers);
  function calculate() {
    const r = +radius.value, t = +angle.value, s = +second.value;
    answers.replaceChildren(eq('u='+cis(s,30)));
    for (const divide of [false,true]) {
      const pair = combine(r,t,s,30,divide);
      if (!pair) answers.append(p('Division by zero is undefined.', 'பூஜ்ஜியத்தால் வகுத்தல் வரையறுக்கப்படாது.'));
      else {
        const answer = divide && r && !Number.isInteger(r/s)
          ? tex`\dfrac{${number(r)}}{${s}}\operatorname{cis}(${pair[1]}^\circ)` : cis(...pair);
        answers.append(eq((divide ? tex`\dfrac zu=` : 'zu=')+answer));
        if (r && !pair[0] && !divide) answers.append(p('Zero has no argument.', 'பூஜ்ஜியத்திற்கு வீச்சு இல்லை.'));
      }
    }
  }
  operations.open = ['polar-operations','polar-property-2','polar-property-3'].includes(lab.dataset.topic);
  operations.addEventListener('toggle', () => {
    if (operations.open) { calculate(); queueFormulaLayout(); }
  });
  box.addEventListener('reset', () => { second.value = second.dataset.initial; });
  second.addEventListener('input', () => { second.previousElementSibling.value = second.value; calculate(); });
  // Keep static reasoning and recall intact between redraws. Prediction still
  // detaches all three answer regions from the document.
  const explanation = T('The dashed circle keeps r fixed. The projections give x and y.',
          'இடைக்கோட்டு வட்டத்தில் ஆரம் மாறாது. அச்சுகளின் மீதான வீழல்கள் x, y தரும்.');
  const reasoning = why(
      el('small',explanation),
      eq(tex`\operatorname{cis}\theta=\cos\theta+i\sin\theta`),
      p('For nonzero factors multiply radii and add angles. For division divide radii and subtract angles. A reciprocal must give product 1.',
        'பூஜ்ஜியமற்ற எண்களுக்குப் பெருக்கலில் ஆரங்களைப் பெருக்கி, கோணங்களைக் கூட்டுக. வகுத்தலில் ஆரங்களை வகுத்து, கோணங்களைக் கழிக்கவும். நேர்மாறுடன் பெருக்கினால் 1 கிடைக்க வேண்டும்.'),
      eq(tex`z^{-1}=\dfrac1r\operatorname{cis}(-\theta)`),eq('r>0'),
      p('Adjust by whole turns for the principal value. The opposite angle may need adjustment too.',
        'முதன்மை வீச்சைக் காண முழுச் சுற்றுகளைக் கூட்டுக அல்லது கழிக்கவும். குறி மாற்றிய கோணத்திற்கும் இது தேவைப்படலாம்.'));
  const recall = challenge(eq('z='+cis(2,120)),eq(tex`x=2\left(-\dfrac12\right)=-1`),
        eq(tex`y=2\cdot\dfrac{\sqrt3}2=\sqrt3`),eq(tex`z=-1+i\sqrt3`));
  return (ask, result, show) => {
    const r = +radius.value, t = +angle.value;
    if (!show) ask.append(p('Use r and θ to predict the real and imaginary parts.', 'r, θ கொண்டு மெய்ப் பகுதியையும் கற்பனைப் பகுதியையும் ஊகிக்கவும்.'));
    if (!show) return;
    const [x,y] = rectangular(r,t*rad).map(v => Math.abs(v)<1e-12 ? 0 : v);
    const end = pos([x,y],16);
    // A fixed 16 units per modulus step keeps the three presets comparable.
    // Only simplify the verified surds and axes. All other readouts are rounded.
    const special = [60,120].includes(Math.abs(t)) && [2,4].includes(r);
    const exact = special || t%90===0;
    const relation = exact ? '=' : tex`\approx `;
    const surd = (r===4 ? '2' : '') + '\\sqrt3';
    const sign = t<0 ? '-' : '+';
    const yi = special ? (t<0?'-':'')+surd : number(y);
    const z = special ? number(x)+sign+surd+'i' : complex(x,y);
    const description = r ? explanation
      : T('Zero has no argument. The angle is a slider setting.',
          'பூஜ்ஜியத்திற்கு வீச்சு இல்லை. கோணம் நகர்த்தியின் அமைப்பு மட்டுமே.');
    const graph = plane(r ? ring(16*r)+
      `<path d="M120 ${end[1]} H${end[0]} V104" stroke="#694d85" stroke-dasharray="3 3" fill="none"/>`+
      line([120,104],end)+arc(0,t*rad,Math.min(26,r*11))+point(end) : point([120,104]), description);
    // Keep the explanation available without separating the plot from z.
    const legend = graph.querySelector('small');
    legend.remove();
    const values = el('div','','zen-values');
    if (r) values.append(eq('z='+cis(r,t)),eq('z'+relation+z),
      eq(tex`x=r\cos\theta${relation}${number(x)}`),
      eq(tex`y=r\sin\theta${relation}${yi}`),
      eq(tex`\operatorname{Arg}(z)=${t===-180 ? 180 : t}^\circ`));
    else values.append(eq(tex`z=0,\quad x=y=0`),legend);
    result.append(graph,values);
    if (r && lab.dataset.topic==='polar-property-1')
      values.append(eq(tex`z^{-1}=\dfrac1{${r}}\operatorname{cis}(${-t}^\circ)`));
    second.previousElementSibling.value = second.value;
    if (operations.open) calculate();
    result.append(operations,reasoning,recall);
  };
}

function powers(box) {
  const input = field(freeControls(box),'n',T('Integer power n','முழு எண் அடுக்கு n'),2,-4,8);
  presets(box,input,null,[['n = −1',-1],['n = 0',0],['n = 2',2],['n = 4',4]]);
  const exact = n => {
    const [a,b,d] = power(n);
    return d===1 ? complex(a,b) : tex`\dfrac{${complex(a,b)}}{${d}}`;
  };
  return (ask, result, show) => {
    const n = +input.value;
    if (!show) ask.append(eq(`(1+i)^{${n}}=\\,?`), p('Predict the direction and length.', 'திசையையும் நீளத்தையும் ஊகிக்கவும்.'));
    if (!show) return;
    const steps = Array.from({length:Math.abs(n)+1}, (_,k) => k*Math.sign(n));
    const at = i => pos(rectangular(72,i*pi/4),1);
    const [x,y] = power(n);
    result.append(plane(ring(72)+steps.map(i => point(at(i))).join('')+
      line([120,104],at(n),wine)+point(at(n),wine),
      T('Unit directions only. Each step turns 45° forward for multiplication or backward for division.',
        'அலகுத் திசைகள் மட்டும். ஒவ்வொரு படியிலும் பெருக்கினால் 45° முன்னும் வகுத்தால் 45° பின்னும் சுழலும்.')),
      eq(`z=1+i`),eq(`z^{${n}}=${exact(n)}`),
      eq(tex`|z^n|=(\sqrt2)^{${n}}` + (n%2 ? '' : '='+number(2**(n/2)))),

      eq(tex`n\theta=${45*n}^\circ`),eq(tex`\operatorname{Arg}(z^n)=${Math.round(argument(x,y)/rad)}^\circ`),
      p('Start at 1. Multiply by 1 + i for each step up, divide by it for each step down.',
        '1-இல் தொடங்குக. அடுக்கு ஒன்று கூடும்போது 1 + i ஆல் பெருக்குக. ஒன்று குறையும்போது அதனால் வகுக்கவும்.'),
      fold(T('Successive powers','அடுத்தடுத்த அடுக்குகள்'), ...steps.map(i => eq(`z^{${i}}=${exact(i)}`))),
      why(eq(tex`z=r\operatorname{cis}\theta`),eq(tex`z^n=r^n(\cos n\theta+i\sin n\theta)`),
        p('For integer n, each factor adds its angle and multiplies the length. Zero accepts positive powers only. Fractional powers may have several values.',
          'முழு எண் அடுக்கில் ஒவ்வொரு காரணியின் கோணமும் கூடும், நீளங்கள் பெருகும். பூஜ்ஜியத்திற்கு மிகை அடுக்குகள் மட்டுமே பொருந்தும். பின்ன அடுக்கிற்குப் பல மதிப்புகள் இருக்கலாம்.'),
        eq('i^2=(-i)^2=-1')),
      challenge(eq('(1+i)^4=\\,?'),eq('(1+i)^2=2i'),eq('(2i)^2=-4')));
  };
}


function cancellation(vectors) {
  const path = [[0,0]];
  for (const [x,y] of vectors) {
    const [u,v] = path.at(-1);
    path.push([u+x,v+y]);
  }
  const xs = path.map(p => p[0]), ys = path.map(p => p[1]);
  const mx = (Math.max(...xs)+Math.min(...xs))/2, my = (Math.max(...ys)+Math.min(...ys))/2;
  const scale = 100 / Math.max(1,Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys));
  const points = path.map(([x,y]) => [104+(x-mx)*scale,64-(y-my)*scale]);
  const drawing = vectors.map(([x,y],i) => {
    const [a,b] = points[i+1];
    const head = s => [a-8*x+s*4*y,b+8*y+s*4*x];
    const color = i%2 ? wine : green;
    return line(points[i],[a,b],color)+line(head(1),[a,b],color)+line(head(-1),[a,b],color);
  });
  const fig = el('div','','discovery-plot');
  const label = T('Place each vector at the tip of the previous one. You return to the start, so the sum is zero.',
    'ஒவ்வொரு வெக்டரையும் முந்தையதன் முனையில் தொடங்குக. தொடக்கப் புள்ளிக்கே திரும்புவதால் கூடுதல் பூஜ்ஜியம்.');
  fig.innerHTML = `<svg class="glee-svg" viewBox="0 0 208 128" role="img">${drawing.join('')}${point(points[0])}</svg>`;
  fig.firstChild.setAttribute('aria-label',label);
  fig.append(el('small',label));
  return fig;
}

// The target sliders use integer radii and degrees. Test exactness by
// reversing the power, never by rounding an irrational result into equality.
export function targetLength(r, n) {
  const length = r ** (1/n);
  const candidate = Math.round(length);
  if (n === 1) return tex`|w|=${r}`;
  if (candidate ** n === r) return tex`|w|=\sqrt[${n}]{${r}}=${candidate}`;
  return tex`|w|=\sqrt[${n}]{${r}}\approx ${number(length)}`;
}

function generalRoots(order, integerControl) {
  const controls = el('div','','zen-parameters'), values = el('div','','zen-target');
  const local = integerControl('target-order', T('Order n','படி n'), +order.min, +order.max, +order.dataset.initial);
  const picker = el('div','','zen-target-picker');
  picker.append(local.row);
  const radius = field(controls,'radius',T('Radius r','ஆரம் r'),8,0,9);
  const angle = field(controls,'angle',T('Angle θ (°)','கோணம் θ (°)'),180,-180,180,15);
  const turns = field(controls,'turns',T('Extra turns','முழுச் சுற்றுகள்'),0,0,1);
  const details = fold(T('Change the target z','z-ஐ மாற்றுங்கள்'),picker,controls,values);
  values.setAttribute('aria-live','polite');
  function update() {
    const n = +order.value, r = +radius.value, t = +angle.value + 360*turns.value;
    if (local.input.value !== order.value) {
      local.input.value = order.value;
      local.input.dispatchEvent(new Event('input'));
    }
    for (const input of [radius,angle,turns]) input.previousElementSibling.value = input.value;
    values.replaceChildren(eq(`n=${n}`),eq('z='+cis(r,t)));
    if (!r) {
      values.append(plane(point([120,104]),T('One distinct root, zero, with multiplicity n and no direction.',
        'ஒரே ஒரு மூலம் பூஜ்ஜியம். அதன் மடங்கு n. அதற்குத் திசை இல்லை.')),eq('w=0'));
      return;
    }
    const points = roots(r,t*rad,n), length = r ** (1/n);
    const dots = points.map((z,i) => point(pos(z,70/length),i ? green : wine)).join('');
    values.append(plane(ring(70)+dots+line([120,104],pos(points[0],70/length),wine),
      T('The ray marks k = 0. Adding a full turn picks the next starting root and keeps the same set.',
        'கதிர் k = 0-ஐக் குறிக்கும். ஒரு முழுச் சுற்றைக் கூட்டினால் அடுத்த மூலம் தொடக்கமாகும். மூலங்களின் கணம் மாறாது.')),
      eq(targetLength(r,n)), eq(tex`180^\circ=\pi\,\mathrm{rad}`),
      eq(tex`\theta_k=\dfrac{${t}^\circ+360^\circ k}{${n}}`),
      eq(tex`k=0,\ldots,n-1`),eq(tex`w_k=\sqrt[n]r\operatorname{cis}\theta_k`),
      p('Raising to n restores the radius r and the original angle up to full turns.',
        'n-ஆம் அடுக்கிற்கு உயர்த்தினால் ஆரம் r கிடைக்கும். கோணம் முழுச் சுற்றுகளால் மட்டுமே வேறுபடும்.'));
  }
  local.input.addEventListener('input', () => {
    if (order.value === local.input.value) return;
    const top = picker.getBoundingClientRect().top;
    order.value = local.input.value;
    order.dispatchEvent(new Event('input', {bubbles:true}));
    // The unity caption above can change height. Keep the slider under the finger.
    const shift = picker.getBoundingClientRect().top - top;
    if (shift) window.scrollBy({top:shift,behavior:'instant'});
  });
  controls.addEventListener('input',update);
  order.addEventListener('input',update);
  update();
  return details;
}

function polygon(box, lab, unityFigure, integerControl) {
  // Move the existing teaching figure into the open lab and restore it on close.
  const original = lab.closest('article').querySelector('.glee-figure');
  const figure = original || unityFigure();
  const home = figure.parentElement;
  box.append(figure);
  if (home) lab.addEventListener('toggle', () => {
    (lab.open ? box : home).append(figure);
    queueFormulaLayout();
  });
  const order = figure.querySelector('input[name=order]');
  const explore = generalRoots(order, integerControl);
  box.addEventListener('reset', () => {
    for (const input of explore.querySelectorAll('.zen-parameters input')) input.value = input.dataset.initial;
    explore.querySelector('[name=radius]').dispatchEvent(new Event('input',{bubbles:true}));
  });
  return (ask,result,show) => {
    const n = +order.value;
    figure.classList.toggle('predicting',!show);
    if (!show) ask.append(p('Predict the shape, sum and product for the roots of 1.', 'ஒன்றின் மூலங்களின் வடிவம், கூடுதல், பெருக்கற்பலன் ஆகியவற்றை ஊகிக்கவும்.'));
    // Keep the slider mounted while the unity plot redraws during a drag.
    if (!show) { explore.remove(); return; }
    if (!explore.isConnected) result.after(explore);
    result.append(p('Start at 1. Move anticlockwise by one equal step each time.',
      '1-இல் தொடங்குக. கடிகார எதிர்த்திசையில் ஒவ்வொரு முறையும் சம கோணம் சுழல்க.'),
      eq(tex`\theta_k=\dfrac{2k\pi}{n}`),eq(tex`w_k=\omega^k`),
      p('Sum S and product P for the roots of unity', 'ஒன்றின் மூலங்களின் கூடுதல் S மற்றும் பெருக்கற்பலன் P'),
      eq(`S=${n===1 ? 1 : 0},\\quad P=${(-1)**(n-1)}`));
    if (n>1) result.append(cancellation(roots(1,0,n)));
    result.append(why(p('Add the angles when multiplying the roots. The index sum gives the total turn.',
      'மூலங்களைப் பெருக்கும்போது கோணங்களைக் கூட்டுக. குறியீடுகளின் கூடுதலால் மொத்தச் சுழற்சி கிடைக்கும்.'),
      eq(tex`\sum_{k=0}^{n-1}k=\dfrac{n(n-1)}2`),eq(tex`\sum_k\theta_k=(n-1)\pi`),eq('P=(-1)^{n-1}')),
      challenge(eq('w^3=-8'), eq(tex`|w|=\sqrt[3]8=2`),eq(tex`60^\circ,\ 180^\circ,\ 300^\circ`),
        eq(tex`-2,\ 1\pm i\sqrt3`)));
  };
}

export function mount(lab, id, unityFigure, integerControl) {
  const box = el('div','','discovery-controls');
  const ask = el('div','','zen-question'), result = el('div','','discovery-result');
  const actions = el('div','','discovery-buttons');
  const status = el('div','','discovery-status');
  status.setAttribute('role','status');
  result.setAttribute('aria-live','polite');
  const draw = ({9:twoRoots,10:compass,11:polar,12:powers,13:polygon})[id](box,lab,unityFigure,integerControl);
  const objectives = {
    9: ['Compare the signs of the two square roots.', 'இரு வர்க்கமூலங்களின் குறிகளை ஒப்பிடுங்கள்.'],
    10: ['Compare I and III. Both slopes are 1. How does reversing the ray change the principal angle?', 'I, III கால்பகுதிகளை ஒப்பிடுங்கள். இரு சாய்வுகளும் 1. கதிரின் திசை மாறும்போது முதன்மை வீச்சு எப்படி மாறும்?'],
    11: ['Change the radius or angle and compare the coordinates.', 'ஆரத்தையோ கோணத்தையோ மாற்றி ஆயங்களை ஒப்பிடுங்கள்.'],
    12: ['Compare the total turn with the principal angle.', 'மொத்தச் சுழற்சியையும் முதன்மை வீச்சையும் ஒப்பிடுங்கள்.'],
    13: ['See how the order sets the angle between adjacent roots.', 'படி மாறும்போது அடுத்தடுத்த மூலங்களுக்கு இடையிலான கோணம் எவ்வாறு மாறுகிறது எனப் பாருங்கள்.']
  };
  const presets = box.querySelector(':scope > .discovery-buttons');
  if (presets) box.prepend(presets);
  let show = true;
  const reveal = button('', () => {
    // Removing the answer can shorten the page and clamp the browser's scroll
    // position. Reserve the space, never the answer nodes or accessible text.
    if (show) work.style.minBlockSize = work.offsetHeight + 'px';
    show = !show;
    update();
  });
  const reset = button(T('Reset','மீட்டமை'), () => {
    show = true;
    for (const input of box.querySelectorAll('input')) {
      input.value = input.dataset.initial;
      if (input.closest('.zen-integer')) input.dispatchEvent(new Event('input'));
    }
    for (const input of result.querySelectorAll('input')) input.value = input.dataset.initial;
    box.dispatchEvent(new Event('reset'));
    update();
  });
  actions.classList.add('zen-actions');
  const titles = {9:['Square roots','வர்க்கமூலங்கள்'],10:['Direction','திசை'],11:['Polar form','துருவ வடிவம்'],
    12:['Powers','அடுக்குகள்'],13:['Roots of unity','ஒன்றின் மூலங்கள்']};
  actions.append(el('strong',T(...titles[id])),reveal,reset);
  const work = el('section','','zen-instrument');
  work.dataset.lesson = id;
  work.setAttribute('aria-label',T(...titles[id]));
  work.append(actions,box,status,ask,result);
  lab.append(p(...objectives[id]),work);
  function update() {
    ask.replaceChildren();
    result.replaceChildren();
    let invalid = false;
    for (const input of box.querySelectorAll('input')) {
      if (input.type === 'range' && !input.closest('.zen-integer')) input.previousElementSibling.value = input.value;
      const bad = !input.validity.valid || !Number.isFinite(input.valueAsNumber);
      input.setAttribute('aria-invalid', String(bad));
      invalid ||= bad;
    }
    status.textContent = invalid ? T('Enter numbers from −100 to 100 for a and b.', 'a, b இரண்டிற்கும் −100 முதல் 100 வரை எண்களை உள்ளிடுக.') : '';
    reveal.disabled = invalid;
    reveal.textContent = show ? T('Predict','ஊகிக்க') : T('Reveal','விடையைக் காட்டு');
    reveal.setAttribute('aria-expanded', String(show && !invalid));
    work.classList.toggle('zen-predict',!show);
    if (show) work.style.removeProperty('min-block-size');
    if (!invalid) draw(ask,result,show);
    // Comparison and challenge text follow the live instrument in reading order.
    if (show && !invalid && id!==11) {
      const plot = result.querySelector(':scope > .discovery-plot');
      const output = el('div','','zen-answer');
      const formulas = [...result.querySelectorAll(':scope > .formula')];
      if (id===9) output.append(...formulas.slice(0,3));
      else output.append(...formulas);
      if (id===13) {
        // The sum and product belong with the polygon, before the vector proof.
        output.insertBefore(result.children[1], output.lastChild);
        result.prepend(output);
      } else {
        plot.after(output);
        const caption = plot.querySelector('small');
        if (caption) output.after(caption);
      }
    }
    if (id===11) {
      const graph = result.querySelector('.discovery-plot');
      const values = result.querySelector('.zen-values');
      if (graph && values) {
        const output = el('div','','zen-polar-output');
        output.append(graph,values);
        result.prepend(output);
      }
    }
    queueFormulaLayout();
  }
  for (const input of box.querySelectorAll('input')) {
    input.addEventListener('input',update);
  }
  update();
}
