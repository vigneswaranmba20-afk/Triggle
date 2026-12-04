'use strict';

window.InfinityModels = (() => {
  const pi = Math.PI;
  const rounded = x => Number(x.toFixed(4));
  const samples = (fn, start, end, n = 96) =>
    Array.from({length: n + 1}, (_, i) => {
      const x = start + (end - start) * i / n;
      return [x, fn(x)];
    });
  const line = (points, kind = 'primary') => ({points, kind});
  const region = (points, negative = false) => ({points, kind: negative ? 'negative-region' : 'region'});
  const param = (label, min, max, step, initial) => ({label, min, max, step, initial});
  const variable = (symbol, min, max, step, initial) => param([symbol, symbol], min, max, step, initial);
  const between = (p, q) => [p, q];
  const valuesByScene = new Map();

  const scenes = {
    determinant: {
      task: ['Change the horizontal factor and predict which way the unit square faces. Watch what happens at zero.',
        'கிடைமட்டக் காரணியை மாற்றி, அலகுச் சதுரத்தின் திசையமைப்பை ஊகிக்கவும். பூச்சியத்தில் என்ன நடக்கிறது எனக் கவனிக்கவும்.'],
      params: [variable('a', -2, 2, 0.5, 1)],
      model([a]) {
        const square = [[0, 0], [1, 0], [1, 1], [0, 1]];
        const shape = square.map(([x, y]) => [a*x + y/2, 2*y]);
        return {
          bounds: [-3, 3, -3, 3],
          polygons: [region(shape, a < 0)],
          lines: [line([...square, square[0]], 'secondary guide'), line([...shape, shape[0]])],
          points: [shape[1], shape[3]],
          equations: ['\\det A=' + rounded(2*a), '|\\det A|=' + rounded(Math.abs(2*a))],
          state: a === 0 ? ['The image lies on a line. Its area is zero.', 'உருவம் ஒரு கோட்டில் அமைகிறது. அதன் பரப்பளவு பூச்சியம்.'] :
            a < 0 ? ['Orientation reverses.', 'திசையமைப்பு தலைகீழாகிறது.'] : ['Orientation is preserved.', 'திசையமைப்பு மாறவில்லை.']
        };
      }
    },
    rotation: {
      task: ['Multiply the point 2 + i by successive powers of i. Predict its next quadrant.',
        '2 + i என்ற புள்ளியை i-ன் அடுத்தடுத்த அடுக்குகளால் பெருக்கவும். அது அடுத்து அமையும் காற்பகுதியை ஊகிக்கவும்.'],
      params: [variable('k', 0, 4, 1, 0)],
      model([k]) {
        const turns = [[2, 1], [-1, 2], [-2, -1], [1, -2]];
        const target = turns[k % 4];
        const [x, y] = target;
        return {
          bounds: [-3, 3, -3, 3],
          lines: [line([[0, 0], turns[0]], 'secondary guide'), line([[0, 0], target])],
          points: [target],
          equations: ['i^{' + k + '}(2+i)=' + x + (y > 0 ? '+' : '') + (Math.abs(y) === 1 ? (y < 0 ? '-' : '') : y) + 'i',
            '|i^{' + k + '}(2+i)|=\\sqrt{5}']
        };
      }
    },
    roots: {
      task: ['Set a negative, zero and positive k. Count where the graph meets the horizontal axis.',
        'k-க்கு குறை, பூச்சியம், மிகை மதிப்புகளை அமைக்கவும். வரைபடம் கிடை அச்சை எவ்விடங்களில் சந்திக்கிறது என எண்ணவும்.'],
      params: [variable('k', -4, 4, 1, 0)],
      model([k]) {
        const points = k > 0 ? [[-Math.sqrt(k), 0], [Math.sqrt(k), 0]] : k === 0 ? [[0, 0]] : [];
        return {
          bounds: [-3, 3, -5, 7],
          lines: [line(samples(x => x*x-k, -3, 3))],
          points,
          state: k < 0 ? ['Zero real roots. The two complex roots are conjugates.', 'மெய் மூலங்கள் இல்லை. இரு கலப்பு மூலங்களும் இணைகள்.'] :
            k === 0 ? ['One distinct real root, of multiplicity two.', 'ஒரு தனித்த மெய் மூலம் உள்ளது. அதன் மடங்கு இரண்டு.'] :
              ['Two distinct real roots.', 'இரு வெவ்வேறு மெய் மூலங்கள் உள்ளன.'],
          equations: ['y=x^2-(' + k + ')']
        };
      }
    },
    inverse: {
      task: ['Move x to either endpoint. Read the point on arcsine and its reflection on the restricted sine curve. Both axes use radians for angles.',
        'x-ஐ இரு முனைகளுக்கும் நகர்த்தவும். நேர்மாறு சைன் வளைவரையிலுள்ள புள்ளியையும் கட்டுப்படுத்திய சைன் வளைவரையில் அதன் எதிரொளிப்பையும் காண்க. கோண அலகு ரேடியன்.'],
      params: [variable('x', -1, 1, 0.25, 0.5)],
      model([x]) {
        const y = Math.asin(x);
        return {
          bounds: [-2, 2, -2, 2],
          lines: [line([[-2, -2], [2, 2]], 'secondary guide'),
            line(samples(t => Math.sin(t), -pi/2, pi/2), 'secondary'),
            line(samples(t => Math.asin(t), -1, 1))],
          points: [[x, y], [y, x]],
          equations: ['\\arcsin(' + x + ')\\approx ' + rounded(y)]
        };
      }
    },
    parabola: {
      task: ['Move the chosen point up and down. Compare its distances to the focus and the directrix.',
        'தேர்ந்தெடுத்த புள்ளியை மேலும் கீழும் நகர்த்தவும். குவியத்திற்கும் இயக்குவரைக்கும் உள்ள தொலைவுகளை ஒப்பிடுக.'],
      params: [variable('y', -3, 3, 0.5, 2)],
      model([y]) {
        const x = y*y/4;
        const point = [x, y];
        const focus = [1, 0];
        const foot = [-1, y];
        return {
          bounds: [-4, 4, -4, 4],
          lines: [line([[-1,-4],[-1,4]], 'secondary guide'),
            line(samples(t => t*t/4, -4, 4).map(([t, value]) => [value,t])),
            line(between(focus, point), 'secondary'), line(between(foot, point), 'secondary guide')],
          points: [point, focus, foot],
          labels: [{point: focus, text: 'F'}, {point, text: 'P'}],
          equations: ['PF=\\operatorname{dist}(P,\\,x=-1)=' + rounded(x+1)]
        };
      }
    },
    projection: {
      task: ['Slide the vector tip through the vertical axis. Predict when its projection onto the horizontal axis reverses direction.',
        'வெக்டரின் முனையை செங்குத்து அச்சைக் கடக்குமாறு நகர்த்துக. கிடை அச்சின் மீதான வீழல் எப்போது திசை மாறுகிறது என ஊகிக்கவும்.'],
      params: [variable('x', -3, 3, 1, 2)],
      model([x]) {
        return {
          bounds: [-4, 4, -4, 4],
          lines: [line([[0,0],[x,2]]), line([[x,2],[x,0]], 'secondary guide'), line([[0,0],[x,0]], 'secondary')],
          points: [[x,2], [x,0]],
          equations: ['\\operatorname{proj}_{\\mathbf i}\\mathbf u=' + x + '\\,\\mathbf i']
        };
      }
    },
    secant: {
      task: ['Move h toward zero from both sides. Compare the secant slope with the tangent slope at x = 1.',
        'h-ஐ இருபுறமிருந்தும் பூச்சியத்தை நோக்கி நகர்த்துக. வெட்டுக்கோட்டின் சாய்வை x = 1-இல் தொடுகோட்டின் சாய்வுடன் ஒப்பிடுக.'],
      params: [variable('h', -1, 1, .25, 1)],
      model([h]) {
        const slope = 2+h;
        return {
          bounds: [-.5,2.5,-.5,5],
          lines: [line(samples(x => 1+slope*(x-1), -.5, 2.5), h === 0 ? 'secondary' : 'secondary guide'),
            line(samples(x => x*x,-.5,2.5))],
          points: [[1,1], ...h === 0 ? [] : [[1+h, (1+h)**2]]],
          equations: [h === 0 ? 'f\'(1)=2' : '\\dfrac{f(1+h)-f(1)}{h}=' + rounded(slope)],
          state: h === 0 ? ['The tangent uses the limit. The secant quotient is undefined at zero.',
            'தொடுகோட்டுக்கு எல்லை மதிப்பு பயன்படுகிறது. பூச்சியத்தில் வெட்டுக்கோட்டின் வகுத்தல் வரையறுக்கப்படவில்லை.'] : null
        };
      }
    },
    slice: {
      task: ['Hold y fixed and move between x-slices of z = xy. Compare the sign of each slice’s slope.',
        'y-ஐ மாறிலியாக வைத்து z = xy-ன் வெட்டுத் தளங்களைப் பார்க்கவும். ஒவ்வொரு வெட்டின் சாய்வுக் குறியையும் ஒப்பிடுக.'],
      params: [variable('y', -2, 2, 1, 1)],
      model([y]) {
        return {
          bounds: [-2, 2, -4, 4],
          verticalLabel: 'z',
          lines: [line([[-2,-2*y],[2,2*y]])],
          points: [[1,y]],
          equations: ['z=(' + y + ')x', '\\dfrac{\\partial z}{\\partial x}=' + y]
        };
      }
    },
    signedArea: {
      task: ['Move the right endpoint past zero. Count the negative and positive pieces separately.',
        'வலது முனையைப் பூச்சியத்தைக் கடக்குமாறு நகர்த்துக. கீழ்ப்புற, மேற்புறப் பகுதிகளைத் தனித்தனியே கணக்கிடுக.'],
      params: [variable('b', -1, 2, .25, 1)],
      model([b]) {
        const polygons = [];
        const below = Math.min(b,0);
        polygons.push(region([[-1,0],[-1,-1],[below,below],[below,0]],true));
        if (b > 0) polygons.push(region([[0,0],[b,b],[b,0]]));
        const signed = (b*b-1)/2;
        return {
          bounds: [-2, 2, -2, 2],
          lines: [line([[-2,-2],[2,2]]), line([[b,b],[b,0]],'secondary guide')],
          polygons,
          points: [[b,b]],
          equations: ['\\int_{-1}^{' + b + '}x\\,dx=' + rounded(signed),
            '\\int_{-1}^{' + b + '}|x|\\,dx=' + rounded(b <= 0 ? -signed : (1+b*b)/2)]
        };
      }
    },
    riemann: {
      task: ['Increase the number of equal strips. Watch where the left-endpoint rectangles leave gaps beneath the curve.',
        'சம அகலத் துண்டுகளின் எண்ணிக்கையை அதிகரிக்கவும். இடது முனைச் செவ்வகங்கள் வளைவரைக்குக் கீழே விட்டுச் செல்லும் இடைவெளிகளைக் கவனிக்கவும்.'],
      params: [variable('n', 1, 12, 1, 4)],
      model([n]) {
        const polygons = Array.from({length:n}, (_, i) => {
          const left = i/n, right = (i+1)/n, height = left*left;
          return region([[left,0],[right,0],[right,height],[left,height]]);
        });
        const estimate = polygons.reduce((sum, {points}) => sum + points[2][1]/n, 0);
        return {
          bounds: [-.125,1.125,-.125,1.125],
          polygons,
          lines: [line(samples(x => x*x,0,1))],
          equations: ['L_{' + n + '}\\approx ' + rounded(estimate),
            '\\displaystyle\\int_0^1 x^2\\,dx=\\dfrac13',
            '\\dfrac13-L_{' + n + '}\\approx ' + rounded(1/3-estimate)]
        };
      }
    },
    ode: {
      task: ['Change the initial value. All curves have the same slope at each fixed x. Which one passes through x = 0 at height C?',
        'தொடக்க மதிப்பை மாற்றுக. ஒவ்வொரு x மதிப்பிலும் வளைவரைகளின் சாய்வு ஒன்றே. x = 0-இல் C உயரத்தைக் கடப்பது எது?'],
      params: [variable('C', -2, 2, 1, 1)],
      model([c]) {
        return {
          bounds: [-2,2,-3,6],
          lines: [...[-2, 0, 2].filter(k => k !== c).map(k => line(samples(x => x*x+k,-2,2),'secondary guide')),
            line(samples(x => x*x+c,-2,2))],
          points: [[0,c]],
          equations: ['y=x^2+(' + c + ')', "y'=2x", 'y(0)=' + c]
        };
      }
    },
    binomial: {
      task: ['Change the success probability. Predict how the distribution moves at 0, ½ and 1.',
        'வெற்றிக்கான நிகழ்தகவை மாற்றுக. 0, ½, 1 மதிப்புகளில் பரவல் எவ்வாறு நகரும் என ஊகிக்கவும்.'],
      params: [variable('p', 0, 1, .25, .5)],
      model([p]) {
        const probabilities = [1,3,3,1].map((choose,k) => choose * p**k * (1-p)**(3-k));
        return {
          bounds: [-.5,3.5,0,1.1],
          verticalLabel: 'P',
          polygons: probabilities.map((value,k) => region([[k-.23,0],[k+.23,0],[k+.23,value],[k-.23,value]])),
          points: probabilities.map((value,k) => [k,value]),
          table: [['k','P(X = k)'], ...probabilities.map((value,k) => [k, rounded(value)])],
          equations: ['E[X]=' + rounded(3*p), '\\operatorname{Var}(X)=' + rounded(3*p*(1-p))]
        };
      }
    },
    logic: {
      task: ['Try all four truth assignments. Find the only assignment making the implication false.',
        'நான்கு மெய்ம்மை ஒதுக்கீடுகளையும் முயல்க. உட்குறிப்பைப் பொய்யாக்கும் ஒரே ஒதுக்கீட்டைக் கண்டறிக.'],
      params: [variable('p (0 / 1)', 0, 1, 1, 1), variable('q (0 / 1)', 0, 1, 1, 0)],
      model([p,q]) {
        return {
          table: [['p','q','p → q','¬p ∨ q'], [p,q,Number(!p || q),Number(!p || q)]],
          state: ['1 means true and 0 means false.', '1 என்பது மெய். 0 என்பது பொய்.']
        };
      }
    }
  };

  function graph(model) {
    const svg = (tag, attrs) => {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
      return node;
    };
    const canvas = svg('svg', {class:'infinity-graph',viewBox:'0 0 340 344','aria-hidden':'true',focusable:'false'});
    const inner = svg('svg', {x:26,y:22,width:292,height:292,viewBox:'0 0 292 292',overflow:'hidden'});
    const [x0,x1,y0,y1] = model.bounds;
    const xy = ([x,y]) => [(x-x0)/(x1-x0)*292,(y1-y)/(y1-y0)*292];
    const path = (points, kind, polygon = false) => svg(polygon ? 'polygon' : 'polyline', {
      class:kind, points:points.map(point => xy(point).join(',')).join(' '),
      ...(polygon ? {} : {fill:'none','stroke-width':2.3,'stroke-linejoin':'round'})
    });
    for (let x = Math.ceil(x0); x <= x1; x++) {
      inner.append(path([[x,y0],[x,y1]],x === 0 ? 'axis' : 'grid-line'));
      const label = svg('text',{x:xy([x,0])[0]+26,y:331,'text-anchor':'middle'});
      label.textContent=x;
      canvas.append(label);
    }
    const dy = y1-y0 <= 2 ? .25 : (y1-y0 > 8 ? 2 : 1);
    for (let y = Math.ceil(y0/dy)*dy; y <= y1; y += dy) {
      inner.append(path([[x0,y],[x1,y]],y === 0 ? 'axis' : 'grid-line'));
      const label = svg('text',{x:22,y:xy([0,y])[1]+26,'text-anchor':'end'});
      label.textContent=y;
      canvas.append(label);
    }
    for (const polygon of model.polygons ?? []) inner.append(path(polygon.points,polygon.kind,true));
    for (const line of model.lines ?? []) inner.append(path(line.points,line.kind));
    for (const point of model.points ?? []) {
      const [cx,cy] = xy(point);
      inner.append(svg('circle',{cx,cy,r:4.6,class:'spot'}));
    }
    for (const {point,text} of model.labels ?? []) {
      const [x,y] = xy(point);
      const label = svg('text',{x:x+7,y:y-7});
      label.textContent=text;
      inner.append(label);
    }
    canvas.prepend(inner);
    const vertical = svg('text',{x:26,y:14});
    vertical.textContent=model.verticalLabel ?? 'y';
    const horizontal = svg('text',{x:326,y:331});
    horizontal.textContent=model.table ? 'k' : 'x';
    canvas.append(vertical,horizontal);
    return canvas;
  }

  function table(rows, el) {
    const result = el('table','','infinity-table');
    const head = el('thead'), body = el('tbody');
    const heading = el('tr');
    for (const cell of rows[0]) {
      const col = el('th',String(cell));
      col.scope = 'col';
      heading.append(col);
    }
    head.append(heading);
    for (const row of rows.slice(1)) {
      const tr = el('tr');
      tr.append(...row.map(cell => el('td',String(cell))));
      body.append(tr);
    }
    result.append(head,body);
    return result;
  }

  function mount(container, id, {el,math,T,lang}) {
    const scene = scenes[id];
    const actions = el('div','','infinity-scene-controls');
    const visual = el('div');
    const reading = el('div');
    reading.setAttribute('role','status');
    reading.setAttribute('aria-atomic','true');
    const outputs = [];
    const inputs = scene.params.map(({label,min,max,step,initial}, i) => {
      const wrap = el('label','','infinity-parameter');
      const caption = el('span',T(...label));
      const value = el('span','','infinity-value');
      const range = el('input','','infinity-control');
      range.type = 'range';
      Object.assign(range,{min,max,step,value:valuesByScene.get(id)?.[i] ?? initial});
      range.oninput = draw;
      range.setAttribute('aria-label',T(...label));
      outputs.push(value);
      value.setAttribute('aria-hidden','true');
      wrap.append(caption,range,value);
      actions.append(wrap);
      return range;
    });
    const reset = el('button',T('Reset','மீட்டமைக்க'),'link infinity-control');
    reset.type='button';
    reset.onclick=() => {
      inputs.forEach((input,i) => {input.value = scene.params[i].initial;});
      draw();
    };
    actions.append(reset);
    function draw() {
      const values = inputs.map(input => input.valueAsNumber);
      valuesByScene.set(id,values);
      values.forEach((value,i) => {outputs[i].textContent=String(value);});
      const model = scene.model(values);
      visual.replaceChildren(...(model.bounds ? [graph(model)] : []));
      const blocks = (model.equations ?? []).map(tex => math(tex));
      if (model.state) blocks.unshift(el('p',T(...model.state)));
      if (model.table) blocks.push(table(model.table,el));
      reading.replaceChildren(...blocks);
    }
    container.append(el('p',scene.task[lang === 'ta' ? 1 : 0]),actions,visual,reading);
    draw();
  }

  return {mount, scenes};
})();
