/* Equal-scale Cartesian constructions shared by the main site and Class 12 reader. */
(function (root) {
  'use strict';

  const sum = ([ax, ay], [bx, by]) => [ax + bx, ay + by];
  const midpoint = ([ax, ay], [bx, by]) => [(ax + bx) / 2, (ay + by) / 2];
  const rotate = ([x, y], clockwise = false) => clockwise ? [y, -x] : [-y, x];
  const samePoint = ([ax, ay], [bx, by]) => ax === bx && ay === by;
  const inDomain = (point, limit) => point?.length === 2 && point.every(n => Number.isInteger(n) && Math.abs(n) <= limit);
  const snap = (n, limit) => Math.max(-limit, Math.min(limit, Math.sign(n) * Math.round(Math.abs(n)))) || 0;
  const pair = point => '(' + point.join(', ') + ')';
  const tr = (lang, en, ta) => lang === 'ta' ? ta : en;

  function svgNode(tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    return node;
  }

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function cartesian(range) {
    const scale = 128 / range;
    return {
      scale,
      toGraph: ([x, y]) => [160 + x * scale, 160 - y * scale],
      fromGraph: ([x, y]) => [(x - 160) / scale, (160 - y) / scale]
    };
  }

  // Bind to the persistent host so an existing renderer may replace its SVG during a drag.
  function bindParameterDrag(host, fromEvent, onChange) {
    let active;
    function apply(event) {
      if (active?.pointer !== event.pointerId) return;
      const coordinate = fromEvent(event);
      if (coordinate) onChange(active.handle, coordinate);
    }
    host.addEventListener('pointerdown', event => {
      const handle = event.target.getAttribute?.('data-nexus-parameter');
      if (handle == null || active || !event.isPrimary || event.button !== 0) return;
      active = {handle:Number(handle), pointer:event.pointerId};
      host.setPointerCapture(event.pointerId);
    });
    host.addEventListener('pointermove', apply);
    host.addEventListener('pointerup', event => {
      apply(event);
      if (active?.pointer === event.pointerId) active = null;
    });
    for (const type of ['pointercancel','lostpointercapture']) host.addEventListener(type, event => {
      if (active?.pointer === event.pointerId) active = null;
    });
  }

  function stepped(value, {min,max,step}) {
    if (!Number.isFinite(value)) return null;
    const index = Math.round((Math.max(min,Math.min(max,value))-min)/step);
    return Number((min+index*step).toFixed(10));
  }

  function pointFromEvent(svg, event, fromGraph, limit) {
    const matrix = svg.getScreenCTM();
    if (!matrix) return null;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const values = fromGraph([p.x, p.y]);
    return values.every(Number.isFinite) ? values.map(n => snap(n, limit)) : null;
  }

  function dragHandle(index) {
    const hit = node('span', '', 'nexus-hit');
    hit.dataset.nexusParameter = index;
    hit.setAttribute('aria-hidden','true');
    return hit;
  }

  function positionHandle(hit, x, y, width, height) {
    hit.style.left = (100*x/width)+'%';
    hit.style.top = (100*y/height)+'%';
  }

  function plane(range, labels, title, vectors, onPlot, onMove) {
    const {toGraph, fromGraph, scale} = cartesian(range);
    const svg = svgNode('svg', {viewBox:'0 0 320 320', class:'nexus-plane', role:'img', 'aria-label':title});
    const wrapper = node('div', '', 'nexus-graph-wrap');
    wrapper.append(svg);
    const surface = svgNode('rect', {x:32, y:32, width:256, height:256, class:'nexus-surface'});
    svg.append(surface);
    function line(parent, x1, y1, x2, y2, cls) {
      const element = svgNode('line', {x1, y1, x2, y2, class:cls});
      parent.append(element);
      return element;
    }
    function label(x, y, text, cls, anchor = 'middle') {
      const element = svgNode('text', {x, y, 'text-anchor':anchor, class:cls});
      element.textContent = text;
      svg.append(element);
    }
    for (let n = -range; n <= range; n++) {
      const [x,y] = toGraph([n,n]);
      line(svg,x,32,x,288,n ? 'nexus-grid' : 'nexus-axis');
      line(svg,32,y,288,y,n ? 'nexus-grid' : 'nexus-axis');
      if (n && (range < 7 || n % 2 === 0)) {
        label(x, 306, n, 'nexus-tick');
        label(21, y + 4, n, 'nexus-tick');
      }
    }
    label(300, 155, labels[0], 'nexus-axis-name');
    label(160, 22, labels[1], 'nexus-axis-name');
    const lines = Array.from({length:5}, () => line(svg,0,0,0,0,'nexus-edge'));
    const arrowheads = vectors ? lines.slice(0,3).map(() => {
      const head = svgNode('path',{class:'nexus-arrow'});
      svg.append(head);
      return head;
    }) : [];
    const points = Array.from({length:3}, (_,i) => {
      const mark = svgNode('g', {class:'nexus-mark nexus-mark-'+i});
      const hit = dragHandle(i);
      wrapper.append(hit);
      const dot = svgNode(i === 2 ? 'rect' : 'circle', i === 2
        ? {x:-4,y:-4,width:8,height:8,class:'nexus-dot'} : {r:i === 1 ? 5 : 7,class:'nexus-dot'});
      const text = svgNode('text', {class:'nexus-point-label'});
      mark.append(dot, text);
      svg.append(mark);
      return {mark,hit,text};
    });
    const attempt = svgNode('circle', {r:5, class:'nexus-attempt', visibility:'hidden'});
    svg.append(attempt);
    let gesture;
    let canPlot;
    let editable;
    let limit;
    let plotLimit;
    let locations = [];

    wrapper.addEventListener('pointerdown', event => {
      if (gesture || event.button !== 0 || !event.isPrimary) return;
      let index = Number(event.target.dataset.nexusParameter);
      const start = pointFromEvent(svg, event, fromGraph, range);
      const graph = svg.getScreenCTM();
      if (!start || !graph) return;
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(graph.inverse());
      if (!(index < editable) && (!canPlot || p.x < 32 || p.x > 288 || p.y < 32 || p.y > 288)) return;
      // Resolve overlapping touch hit areas by distance, then use the precision controls for coincident inputs.
      if (index < editable) {
        const distance = point => {
          const [x,y] = toGraph(point);
          return Math.hypot(p.x-x,p.y-y);
        };
        index = locations.slice(0,editable).reduce((closest, point, i) =>
          distance(point) < distance(locations[closest]) ? i : closest, index);
        wrapper.setPointerCapture(event.pointerId);
      }
      gesture = {id:event.pointerId,index,x:event.clientX,y:event.clientY};
    });

    wrapper.addEventListener('pointermove', event => {
      if (gesture?.id !== event.pointerId || !(gesture.index < editable)) return;
      const point = pointFromEvent(svg, event, fromGraph, limit);
      if (point) onMove(gesture.index, point);
    });

    wrapper.addEventListener('pointerup', event => {
      if (gesture?.id !== event.pointerId) return;
      const current = gesture;
      gesture = null;
      if (current.index < editable) {
        const point = pointFromEvent(svg, event, fromGraph, limit);
        if (point) onMove(current.index, point);
      } else if (canPlot && Math.hypot(current.x-event.clientX,current.y-event.clientY) < 12) {
        const point = pointFromEvent(svg, event, fromGraph, plotLimit);
        if (point) onPlot(point);
      }
    });

    for (const eventName of ['pointercancel','lostpointercapture','pointerleave']) {
      wrapper.addEventListener(eventName, event => {
        if (gesture?.id === event.pointerId && (eventName !== 'pointerleave' || !(gesture.index < editable))) gesture = null;
      });
    }

    return {
      svg, wrapper, scale,
      paint({marks, edges, names, movable, plotting, inputLimit, guess, derivedIndex}) {
        editable = movable;
        canPlot = plotting;
        limit = inputLimit;
        plotLimit = range;
        locations = marks;
        points.forEach(({mark,hit,text}, i) => {
          const point = marks[i];
          mark.setAttribute('visibility', point ? 'visible' : 'hidden');
          hit.hidden = i >= movable;
          if (!point) return;
          const [x,y] = toGraph(point);
          positionHandle(hit,x,y,320,320);
          mark.setAttribute('transform', 'translate('+x+' '+y+')');
          text.setAttribute('x', i === 1 || x > 262 ? '-9' : '9');
          text.setAttribute('text-anchor', i === 1 || x > 262 ? 'end' : 'start');
          text.setAttribute('y', i === 1 ? '17' : i === 2 ? '-23' : '-9');
          text.textContent = names[i];
          mark.classList.toggle('nexus-derived', i === derivedIndex);
        });
        lines.forEach((line,i) => {
          const edge = edges[i];
          line.setAttribute('visibility', edge ? 'visible' : 'hidden');
          const head = arrowheads[i];
          if (head) head.setAttribute('visibility','hidden');
          if (!edge) return;
          const [[x1,y1],[x2,y2]] = edge.slice(0,2).map(toGraph);
          for (const [key,value] of Object.entries({x1,y1,x2,y2})) line.setAttribute(key,value);
          line.classList.toggle('nexus-guide-edge', Boolean(edge[2]));
          const length = Math.hypot(x2-x1,y2-y1);
          if (!head || !length) return;
          const ux = (x2-x1)/length;
          const uy = (y2-y1)/length;
          const bx = x2-11*ux;
          const by = y2-11*uy;
          head.setAttribute('d',`M ${bx+4*uy} ${by-4*ux} L ${x2} ${y2} L ${bx-4*uy} ${by+4*ux}`);
          head.setAttribute('visibility','visible');
        });
        attempt.setAttribute('visibility', guess ? 'visible' : 'hidden');
        if (guess) {
          const [x,y] = toGraph(guess);
          attempt.setAttribute('cx',x);
          attempt.setAttribute('cy',y);
        }
      }
    };
  }

  function mount(host, activity, lang, renderMath) {
    const T = (en, ta) => tr(lang, en, ta);
    const L = copy => copy[lang === 'ta' ? 1 : 0];
    const {names, inputs, derive, range = 8, limit = 4, id} = activity;
    const target = [...inputs, derive(...inputs)];
    const derivedIndex = inputs.length;
    const card = node('section', '', 'nexus-card');
    card.dataset.nexusActivity = id;
    card.setAttribute('aria-label', L(activity.title));
    const title = node('h3', L(activity.title), 'nexus-title');
    const tools = node('div', '', 'nexus-actions');
    const prompt = node('p', '', 'nexus-prompt');
    const status = node('p', '', 'nexus-feedback');
    status.setAttribute('role', 'status');
    const output = node('div', '', 'nexus-result');
    const precision = node('details', '', 'nexus-precision');
    precision.append(node('summary', T('Enter coordinates', 'ஆயங்களை உள்ளிடுக')));
    const form = node('form');
    precision.append(form);
    const makeButton = (label, onClick) => {
      const button = node('button', label);
      button.type = 'button';
      button.addEventListener('click', onClick);
      return button;
    };
    const construct = makeButton(T('Plot yourself','நீங்களே குறிக்கவும்'), () => show('construct'));
    const explore = makeButton(T('Explore','ஆராய்க'), () => show('explore'));
    const reset = makeButton(T('Restart','மீண்டும் தொடங்குக'), () => {
      step = 0;
      hintLevel = 0;
      state = inputs.map(point => [...point]);
      clearGuess();
      redraw();
    });
    const hint = makeButton(T('Hint','குறிப்பு'), () => {
      const hints = activity.hints?.[step] || [
        [T('Use the first coordinate on the horizontal axis.', 'முதல் ஆயத்தை கிடைமட்ட அச்சில் பயன்படுத்துக.')],
        [T('The second coordinate measures up or down from zero.', 'இரண்டாம் ஆயம் பூச்சியத்திலிருந்து மேலே அல்லது கீழே உள்ள தொலைவைக் குறிக்கும்.')]
      ];
      const copy = hints[Math.min(hintLevel++, hints.length-1)];
      status.textContent = copy[lang === 'ta' ? 1 : 0] || copy[0];
    });
    const reveal = makeButton(T('Show explanation','விளக்கத்தைக் காண்க'), () => {
      step = target.length;
      clearGuess();
      redraw();
    });
    const actions = node('div', '', 'nexus-actions');
    actions.append(hint, reveal);
    tools.append(construct, explore, reset);
    const progressKey = 'triggle:nexus:v1:'+id;
    let step = 0;
    try {
      const stored = Number(localStorage.getItem(progressKey));
      if (Number.isInteger(stored) && stored >= 0 && stored <= target.length) step = stored;
    } catch {
      // Construction still works when browser storage is unavailable.
    }
    let hintLevel = 0;
    let mode = 'construct';
    let state = inputs.map(point => [...point]);
    let guess;
    const graph = plane(range, activity.axes || ['x','y'], L(activity.title), activity.vectors, submit, move);
    const controls = Array.from({length: inputs.length}, (_, i) => {
      const row = node('fieldset');
      row.append(node('legend'));
      const fields = (activity.axes || ['x','y']).map(axis => {
        const label = node('label', axis);
        const field = node('input');
        field.type = 'number';
        field.step = '1';
        field.required = true;
        label.append(field);
        row.append(label);
        return field;
      });
      return {row, fields, index:i};
    });
    const check = node('button', T('Check point','புள்ளியைச் சரிபார்க்கவும்'));
    check.type = 'submit';
    form.append(...controls.map(control => control.row), check);
    form.addEventListener('submit', event => {
      event.preventDefault();
      submit(controls[0].fields.map(field => field.valueAsNumber));
    });
    controls.forEach(({fields,index}) => fields.forEach(field => field.addEventListener('input', () => {
      if (mode === 'explore') {
        const point = fields.map(input => input.valueAsNumber);
        if (inDomain(point,limit)) move(index,point);
      }
    })));

    function clearGuess() {
      guess = null;
      status.textContent = '';
      controls[0].fields.forEach(field => { field.value = ''; });
    }

    function show(next) {
      if (mode === next) return;
      mode = next;
      clearGuess();
      redraw();
    }

    function submit(point) {
      if (mode !== 'construct' || step === target.length || !inDomain(point,range)) return;
      const expected = target[step];
      if (!samePoint(point, expected)) {
        guess = point;
        status.textContent = pair(point) + ' · ' + (point[0] !== expected[0]
          ? T('Check the horizontal coordinate.', 'கிடைமட்ட ஆயத்தைச் சரிபார்க்கவும்.')
          : T('The horizontal coordinate is correct. Check the vertical coordinate.', 'கிடைமட்ட ஆயம் சரி. செங்குத்து ஆயத்தைச் சரிபார்க்கவும்.'));
        paint();
        return;
      }
      step++;
      hintLevel = 0;
      clearGuess();
      status.textContent = T('Correct.', 'சரி.') + ' ' + names[step-1] + ' ' + pair(point);
      redraw();
    }

    function move(index,point) {
      if (mode !== 'explore' || !state[index] || samePoint(state[index],point) || !inDomain(point,limit)) return;
      state[index] = point;
      controls[index].fields.forEach((field, axis) => {
        if (field.valueAsNumber !== point[axis]) field.value = point[axis];
      });
      paint();
    }

    function paint() {
      const exploring = mode === 'explore';
      const complete = step === target.length;
      const marks = exploring ? [...state,derive(...state)] : target.slice(0,step);
      const edges = activity.edges?.(marks) || [];
      const description = marks.map((p,i) => names[i]+' '+(activity.describe?.(p,i) || pair(p))).join(' · ');
      graph.svg.setAttribute('aria-label', description ? L(activity.title)+' · '+description : L(activity.title));
      graph.paint({marks, edges, names, movable:exploring ? inputs.length : 0, plotting:!exploring&&!complete, inputLimit:limit, guess, derivedIndex});
      output.hidden = !(complete || exploring);
      if (output.hidden) return;
      output.replaceChildren(node('p',description));
      if (complete && !exploring) output.append(node('p',L(activity.reason)));
      const note = activity.exploreNote?.(marks);
      if (note) output.append(node('p', L(note)));
      for (const formula of activity.formulas(marks)) output.append(renderMath(formula));
    }

    function redraw() {
      try { localStorage.setItem(progressKey,String(step)); } catch {
        // A private session can still use the current construction.
      }
      const exploring = mode === 'explore';
      const complete = step === target.length;
      card.dataset.stage = exploring ? 'explore' : complete ? 'discover' : step === inputs.length ? 'predict' : 'construct';
      construct.setAttribute('aria-pressed', String(!exploring));
      explore.setAttribute('aria-pressed', String(exploring));
      prompt.textContent = exploring ? T('Drag a point or enter coordinates.', 'புள்ளியை இழுக்கவும் அல்லது ஆயங்களை உள்ளிடவும்.')
        : complete ? T('Check how the result follows from your points.', 'உங்கள் புள்ளிகளிலிருந்து விடை எவ்வாறு கிடைக்கிறது எனக் காண்க.')
        : L(activity.prompts[step]);
      hint.hidden = reveal.hidden = exploring || complete;
      precision.hidden = !exploring && complete;
      check.hidden = exploring;
      controls.forEach(({row,fields,index}) => {
        row.hidden = !exploring && index > 0;
        row.firstElementChild.textContent = exploring ? names[index] : (names[step] || '');
        fields.forEach((field,axis) => {
          field.disabled = row.hidden;
          field.min = exploring ? -limit : -range;
          field.max = exploring ? limit : range;
          field.value = exploring ? state[index][axis] : '';
        });
      });
      paint();
    }

    card.append(title,tools,prompt,graph.wrapper,precision,actions,status,output);
    host.append(card);
    redraw();
    return {show};
  }

  const api = Object.freeze({mount, cartesian, snap, inDomain, sum, midpoint, rotate, samePoint, bindParameterDrag, stepped, dragHandle, positionHandle});
  if (typeof module === 'object') module.exports = api;
  else root.TriggleNexus = api;
})(globalThis);
