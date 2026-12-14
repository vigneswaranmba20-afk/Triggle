'use strict';

window.SocratesReview = (() => {
  const p = (en, ta) => ({en, ta});
  const tex = String.raw;
  const pilots = new Map([
    ['complex-lab-0', window.SocratesComplex({p, tex})],
    ['concept/g12-ch3-polynomial-roots', window.SocratesRoots({p, tex})],
  ]);

  const graphs = {
    argand: {
      x: [-2, 4], y: [-3, 3], xStep: 1, yStep: 1, xUnit: 32, yUnit: 32,
      axes: ['Re', 'Im'],
      points: [[3, 2, 'A'], [-1, -2, 'B'], [2, 0, 'C']],
      projections: true,
    },
    line: {
      x: [0, 5], y: [-3, 3], xStep: 1, yStep: 1, xUnit: 38, yUnit: 27,
      curves: [x => x - 3],
      points: [[2, -1], [3, 0], [4, 1]],
    },
    parity: {
      x: [-1.6, 1.6], y: [-1.6, 2.6], xStep: 1, yStep: 1, xUnit: 55, yUnit: 40,
      curves: [x => x, x => x * x],
      points: [[0, 0], [-1, -1], [-1, 1], [1, 1]],
    },
    cubic: {
      x: [-2.2, 3.65], y: [-11, 12], xStep: 1, yStep: 5, xUnit: 34, yUnit: 8,
      curves: [x => (x + 1) ** 2 * (x - 3)],
      points: [[-1, 0], [3, 0]],
    },
  };

  function drawGraph(key, caption) {
    const {x, y, xStep, yStep, xUnit, yUnit, axes = ['x', 'y'],
      points, curves = [], projections} = graphs[key];
    const left = 37;
    const top = 30;
    const plotWidth = (x[1] - x[0]) * xUnit;
    const plotHeight = (y[1] - y[0]) * yUnit;
    const xPos = value => left + (value - x[0]) * xUnit;
    const yPos = value => top + (y[1] - value) * yUnit;
    const label = value => String(value).replace('-', '−');
    const figure = el('figure', '', 'socrates-graph');
    const svg = (tag, attrs, content = '') => {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
      node.textContent = content;
      return node;
    };
    const chart = svg('svg', {
      viewBox: `0 0 ${left + plotWidth + 32} ${top + plotHeight + 23}`,
      'aria-hidden': 'true',
      focusable: 'false',
      'data-graph': key,
    });
    const line = (cx, cy, dx, dy, cls) => svg('line', {x1: cx, y1: cy, x2: dx, y2: dy, class: cls});
    const text = (px, py, value, anchor = 'middle') =>
      svg('text', {x: px, y: py, 'text-anchor': anchor}, value);
    for (let value = Math.ceil(x[0] / xStep) * xStep; value <= x[1]; value += xStep) {
      const px = xPos(value);
      chart.append(line(px, top, px, top + plotHeight, 'gridline'));
      if (value) chart.append(text(px, yPos(0) + 15, label(value)));
    }
    for (let value = Math.ceil(y[0] / yStep) * yStep; value <= y[1]; value += yStep) {
      const py = yPos(value);
      chart.append(line(left, py, left + plotWidth, py, 'gridline'));
      if (value) chart.append(text(xPos(0) - 6, py + 4, label(value), 'end'));
    }
    chart.append(
      line(left, yPos(0), left + plotWidth + 5, yPos(0), 'axis'),
      line(xPos(0), top - 4, xPos(0), top + plotHeight, 'axis'),
      text(xPos(0) - 6, yPos(0) + 15, '0', 'end'),
      text(left + plotWidth + 9, yPos(0) + 4, axes[0], 'start'),
      text(xPos(0), top - 12, axes[1]),
    );
    // The inner SVG clips curves to the displayed domain and range.
    const curvesLayer = svg('svg', {x: left, y: top, width: plotWidth, height: plotHeight,
      viewBox: `${left} ${top} ${plotWidth} ${plotHeight}`, overflow: 'hidden'});
    curves.forEach((fn, index) => {
      const samples = 180;
      const path = Array.from({length: samples + 1}, (_, step) => {
        const value = x[0] + (x[1] - x[0]) * step / samples;
        return `${step ? 'L' : 'M'}${xPos(value).toFixed(3)},${yPos(fn(value)).toFixed(3)}`;
      }).join(' ');
      curvesLayer.append(svg('path', {d: path, class: index ? 'curve second' : 'curve'}));
    });
    chart.append(curvesLayer);
    const marks = svg('g', {});
    for (const [a, b] of points) {
      if (!projections || !b) continue;
      marks.append(
        line(xPos(0), yPos(0), xPos(a), yPos(0), 'projection'),
        line(xPos(a), yPos(0), xPos(a), yPos(b), 'projection'),
      );
    }
    for (const [a, b, name] of points) {
      const px = xPos(a);
      const py = yPos(b);
      marks.append(svg('circle', {cx: px, cy: py, r: 4, class: 'point', 'data-point': `${a},${b}`}));
      if (name) marks.append(text(px + 8, py - 8, name, 'start'));
    }
    chart.append(marks);
    const explanation = el('figcaption');
    explanation.append(paragraph(caption));
    figure.append(chart, explanation);
    return figure;
  }

  const stateKey = 'g12-socrates-v1:';
  function readState(route) {
    try { return JSON.parse(sessionStorage.getItem(stateKey + route)) ?? {}; }
    catch { return {}; }
  }

  function saveState(route, state) {
    try { sessionStorage.setItem(stateKey + route, JSON.stringify(state)); }
    catch { /* Practice remains usable when session storage is blocked. */ }
  }

  function numberAnswer(value) {
    const normalized = value.trim().replace(/^−/, '-').replace(/[௦-௯]/g, digit =>
      String(digit.codePointAt(0) - '௦'.codePointAt(0)));
    return /^[+-]?\d+$/.test(normalized) ? Number(normalized) : NaN;
  }

  function practice(spec, state, save) {
    const form = el('form', '', 'socrates-practice');
    const result = el('div', '', 'socrates-result');
    result.setAttribute('role', 'status');
    const responses = state.answers ??= {values: [], checked: false};
    function feedback() {
      const messages = fields.map(({field, value}) => {
        const answer = value();
        if (!answer.trim()) return T('Enter an answer for this field.', 'இந்த இடத்தில் விடையை உள்ளிடுங்கள்.');
        const decoded = field.choices ? answer : numberAnswer(answer);
        if (decoded === field.answer) return field.correct[lang];
        return (field.mistakes?.[decoded] ?? field.hint)[lang];
      });
      const list = el('ul');
      for (const message of messages) list.append(el('li', message));
      result.replaceChildren(list);
    }
    const fields = spec.fields.map((field, index) => {
      const id = 'socrates-answer-' + index;
      const row = el(field.choices ? 'fieldset' : 'div', '', 'socrates-field');
      const controls = [];
      if (field.choices) {
        row.append(el('legend', field.label[lang]));
        for (const [value, title] of field.choices) {
          const label = el('label', '', 'socrates-choice');
          const radio = el('input');
          radio.type = 'radio';
          radio.name = id;
          radio.value = value;
          radio.checked = value === responses.values[index];
          label.append(radio, el('span', title[lang]));
          row.append(label);
          controls.push(radio);
        }
      } else {
        const label = el('label', field.label[lang]);
        label.htmlFor = id;
        const input = el('input');
        input.id = id;
        input.type = 'text';
        input.autocomplete = 'off';
        input.spellcheck = false;
        input.value = responses.values[index] ?? '';
        row.append(label, input);
        controls.push(input);
      }
      const value = () => field.choices
        ? controls.find(control => control.checked)?.value ?? ''
        : controls[0].value;
      const clear = () => {
        for (const control of controls) {
          if (field.choices) control.checked = false;
          else control.value = '';
        }
      };
      row.addEventListener('input', () => {
        responses.values[index] = value();
        responses.checked = false;
        result.replaceChildren();
        save();
      });
      form.append(row);
      return {field, value, clear, first: controls[0]};
    });
    const check = el('button', T('Check answers', 'விடைகளைச் சரிபார்க்கவும்'), 'link next');
    check.type = 'submit';
    const reset = el('button', T('Clear answers', 'விடைகளை அழிக்கவும்'), 'link');
    reset.type = 'reset';
    const actions = el('div', '', 'socrates-actions');
    actions.append(check, reset);
    form.append(actions, result);
    form.addEventListener('submit', event => {
      event.preventDefault();
      responses.checked = true;
      feedback();
      save();
    });
    form.addEventListener('reset', event => {
      event.preventDefault();
      for (const field of fields) field.clear();
      responses.values = [];
      responses.checked = false;
      result.replaceChildren();
      save();
      fields[0].first.focus();
    });
    if (responses.checked) feedback();
    return form;
  }

  function render(lesson) {
    const pilot = pilots.get(lesson.route);
    if (!pilot) return false;
    const state = readState(lesson.route);
    const revealed = state.revealed ??= {};
    const save = () => saveState(lesson.route, state);
    const header = conceptHeading(lesson.chapter, lesson.id, pilot.title[lang]);
    header.classList.add('socrates-heading');
    header.querySelector('.concept-nav-top')?.remove();
    header.querySelector('.concept-counter')?.remove();
    root.append(header);
    const path = el('article', '', 'socrates-path');
    path.append(paragraph(pilot.lead));
    const appendBody = (container, body = []) => {
      for (const line of body) container.append(paragraph(line));
    };
    for (const stage of pilot.stages) {
      if (stage.id === 'video' && stage.video && window.TriggleFeatureFlags?.learnThroughVisuals !== true) continue;
      const section = el('section', '', 'card infinity-panel socrates-stage');
      section.dataset.stage = stage.id;
      if (stage.title) section.append(el('h2', stage.title[lang]));
      appendBody(section, stage.body);
      if (stage.diagram) section.append(drawGraph(...stage.diagram));
      if (stage.video) {
        window.PrismLessons?.mount(section, lesson.route, lang, window.PrismFusionMedia?.[lesson.route] ?? []);
      }
      if (stage.practice) section.append(practice(stage.practice, state, save));
      if (stage.reveal) {
        const details = el('details');
        details.open = revealed[stage.id] === true;
        details.addEventListener('toggle', () => {
          revealed[stage.id] = details.open;
          save();
        });
        details.append(el('summary', stage.reveal.label[lang]));
        appendBody(details, stage.reveal.body);
        if (stage.reveal.diagram) details.append(drawGraph(...stage.reveal.diagram));
        if (stage.powers) details.append(fusionPowers());
        appendBody(details, stage.reveal.end);
        section.append(details);
      }
      appendBody(section, stage.end);
      path.append(section);
    }
    root.append(path, conceptNavigation(lesson.chapter, lesson.id));
    return true;
  }

  return {render};
})();
