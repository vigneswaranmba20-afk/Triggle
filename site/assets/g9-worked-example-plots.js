/* Textbook graph data and equations for Grade 9 worked examples (Chapters 3 & 5). */
(() => {
  'use strict';

  const lineA = '#305387';
  const lineB = '#824572';
  const bounds = (xMin, xMax, yMin, yMax) => ({ xMin, xMax, yMin, yMax });
  const colorLine = (id, coefficients, label, color = lineA) => ({ id, coefficients, label, color });
  const chart = (config, en, ta) => ({
    key: false,
    verticalAxis: true,
    labelNegativeAxes: true,
    axisNames: ['x', 'y'],
    ...config,
    description: { en, ta }
  });

  const graphs = {
    '3-example-3-42': chart({
      points: { A: [-1, -4], B: [0, -1], C: [1, 2], P: [-3, 1], Q: [0, 3], R: [3, 5] },
      key: true,
      bounds: bounds(-4.2, 4.2, -5.2, 6.2),
      gridStep: 1,
      axisTicks: { x: [-3, -1, 1, 3], y: [-4, -1, 1, 3, 5] },
      analyticLines: [
        colorLine('l1', [-3, 1, 1], 'y = 3x − 1', lineA),
        colorLine('l2', [-2, 3, -9], 'y = (2/3)x + 3', lineB)
      ]
    },
    'Lines y = 3x − 1 and y = (2/3)x + 3 plotted with their integer coordinate points.',
    'y = 3x − 1 மற்றும் y = (2/3)x + 3 ஆகிய நேர்க்கோடுகள் முழு எண் புள்ளிகளுடன் வரையப்பட்டுள்ளன.'),

    '3-example-3-44': chart({
      points: { A: [0, 5], B: [5, 0], P: [0, -4], Q: [2, 0], I: [3, 2] },
      key: true,
      bounds: bounds(-1.5, 6.5, -5, 6.5),
      gridStep: 1,
      axisTicks: { x: [2, 3, 5], y: [-4, 2, 5] },
      analyticLines: [
        colorLine('l1', [1, 1, -5], 'x + y = 5', lineA),
        colorLine('l2', [2, -1, -4], '2x − y = 4', lineB)
      ]
    },
    'The lines x + y = 5 and 2x − y = 4 intersect at I(3, 2).',
    'x + y = 5 மற்றும் 2x − y = 4 ஆகிய கோடுகள் I(3, 2) என்ற புள்ளியில் வெட்டுகின்றன.'),

    '3-example-3-45': chart({
      points: { A: [-2, 6], B: [0, 3], C: [2, 0], P: [-2, 5], Q: [0, 2], R: [2, -1] },
      key: true,
      bounds: bounds(-3.2, 3.5, -2.5, 7),
      gridStep: 1,
      axisTicks: { x: [-2, 2], y: [-1, 2, 3, 5, 6] },
      analyticLines: [
        colorLine('l1', [3, 2, -6], '3x + 2y = 6', lineA),
        colorLine('l2', [6, 4, -8], '6x + 4y = 8', lineB)
      ]
    },
    'Parallel lines 3x + 2y = 6 and 6x + 4y = 8 have no point of intersection.',
    '3x + 2y = 6 மற்றும் 6x + 4y = 8 ஆகியவை வெட்டாத இணை கோடுகளாகும்.'),

    '3-example-3-46': chart({
      points: { A: [-2, -3], B: [-1, -1], C: [0, 1], D: [1, 3], E: [2, 5] },
      key: true,
      bounds: bounds(-3, 3, -4, 6),
      gridStep: 1,
      axisTicks: { x: [-2, -1, 1, 2], y: [-3, -1, 1, 3, 5] },
      analyticLines: [colorLine('l1', [-2, 1, -1], 'y = 2x + 1', lineA)]
    },
    'Both equations y = 2x + 1 and −4x + 2y = 2 represent the same coincident line.',
    'y = 2x + 1 மற்றும் −4x + 2y = 2 ஆகிய இரண்டும் ஒரே கோட்டைக் குறிக்கின்றன.'),

    '3-example-3-47': chart({
      points: { A: [2, 16], B: [4, 14], C: [8, 10], D: [2, 8], E: [5, 17] },
      key: true,
      bounds: bounds(-0.5, 10, -1, 20),
      yToX: 0.45,
      gridStep: [2, 2],
      axisTicks: { x: [2, 4, 6, 8], y: [4, 8, 12, 14, 16, 18] },
      analyticLines: [
        colorLine('l1', [1, 1, -18], 'l = 18 − b', lineA),
        colorLine('l2', [-3, 1, -2], 'l = 3b + 2', lineB)
      ]
    },
    'Lines l = 18 − b and l = 3b + 2 intersect at B(4, 14), giving breadth 4 m and length 14 m.',
    'l = 18 − b மற்றும் l = 3b + 2 ஆகியவை B(4, 14)-இல் வெட்டுவதால் அகலம் 4 மீ, நீளம் 14 மீ.'),

    '5-example-5-2': chart({
      points: { A: [2, 4], B: [-3, 5], C: [-4, -5], D: [4, -2] },
      key: true,
      bounds: bounds(-5.5, 5.5, -6.2, 6.2),
      gridStep: 1,
      axisTicks: { x: [-4, -3, 2, 4], y: [-5, -2, 4, 5] }
    },
    'Plotted points A(2, 4), B(−3, 5), C(−4, −5), and D(4, −2) in Quadrants I–IV.',
    'I–IV கால்பகுதிகளில் குறிக்கப்பட்ட A(2, 4), B(−3, 5), C(−4, −5), D(4, −2) புள்ளிகள்.'),

    '5-example-5-3': chart({
      points: { A: [2, 1.5], B: [-2, 1.5], C: [-2, -1.5], D: [2, -1.5] },
      key: true,
      bounds: bounds(-3.2, 3.2, -2.6, 2.6),
      gridStep: 1,
      axisTicks: { x: [-2, -1, 1, 2], y: [-2, -1, 1, 2] },
      outlines: [['ABCD', '#306571', 0.2]]
    },
    'Rectangle ABCD formed by A(2, 1.5), B(−2, 1.5), C(−2, −1.5), and D(2, −1.5).',
    'A(2, 1.5), B(−2, 1.5), C(−2, −1.5), D(2, −1.5) ஆகியவற்றால் உருவாகும் செவ்வகம் ABCD.'),

    '5-example-5-13': chart({
      points: { A: [7, 3], B: [6, 1], C: [8, 2], D: [9, 4] },
      axes: false,
      key: true,
      bounds: bounds(5, 10, 0, 5),
      outlines: [['ABCD', lineA, 0.1]],
      guides: ['AC', 'BD']
    },
    'Parallelogram ABCD with A(7, 3), B(6, 1), C(8, 2), D(9, 4). The diagonals share midpoint (7.5, 2.5).',
    'A(7, 3), B(6, 1), C(8, 2), D(9, 4) முனைகள் கொண்ட இணைகரம் ABCD. இரு மூலைவிட்டங்களின் நடுப்புள்ளி (7.5, 2.5).'),

    '5-example-5-14': chart({
      points: { A: [-11, 4], P: [-6, 5], Q: [-1, 6], R: [4, 7], B: [9, 8] },
      axes: false,
      key: true,
      bounds: bounds(-13, 11, 1, 11),
      segments: ['AB']
    },
    'P(−6, 5), Q(−1, 6) and R(4, 7) divide the segment from A(−11, 4) to B(9, 8) into four equal lengths.',
    'P(−6, 5), Q(−1, 6), R(4, 7) ஆகியவை A(−11, 4) முதல் B(9, 8) வரையிலான கோட்டுத்துண்டை நான்கு சம பாகங்களாகப் பிரிக்கின்றன.'),

    '5-example-5-17': chart({
      points: { A: [3, 5], P: [6, -4], B: [8, -10] },
      key: true,
      bounds: bounds(-1, 10, -11.5, 6.5),
      yToX: 0.65,
      gridStep: [1, 2],
      axisTicks: { x: [2, 4, 6, 8], y: [-10, -4, 2, 5] },
      outlines: [['AB', '#305387', 0]]
    },
    'Point P(6, −4) divides segment AB joining A(3, 5) and B(8, −10) internally in ratio 3 : 2.',
    'A(3, 5) மற்றும் B(8, −10)-ஐ இணைக்கும் கோட்டுத்துண்டை P(6, −4) 3 : 2 விகிதத்தில் உட்பிரிவு செய்கிறது.'),

    '5-example-5-18': chart({
      points: { A: [-3, 6], P: [-2, 4], B: [1, -2] },
      key: true,
      bounds: bounds(-4, 2.5, -3.2, 7.2),
      gridStep: 1,
      axisTicks: { x: [-3, -2, 1], y: [-2, 2, 4, 6] },
      outlines: [['AB', '#305387', 0]]
    },
    'Point P(−2, 4) divides segment AB joining A(−3, 6) and B(1, −2) internally in ratio 1 : 3.',
    'A(−3, 6) மற்றும் B(1, −2)-ஐ இணைக்கும் கோட்டுத்துண்டை P(−2, 4) 1 : 3 விகிதத்தில் உட்பிரிவு செய்கிறது.'),

    '5-example-5-20': chart({
      points: { A: [6, -1], B: [8, 3], C: [10, -5], G: [8, -1] },
      constructionPoints: { M: [9, -1], N: [8, -3], P: [7, 1] },
      axes: false,
      key: true,
      bounds: bounds(4, 12, -6, 4),
      outlines: [['ABC', lineA, 0.1]],
      guides: ['AM', 'BN', 'CP']
    },
    'The medians of the triangle A(6, −1), B(8, 3), C(10, −5) meet at G(8, −1).',
    'A(6, −1), B(8, 3), C(10, −5) முக்கோணத்தின் நடுக்கோடுகள் G(8, −1)-இல் சந்திக்கின்றன.')
  };

  window.TriggleCoordinateFigures?.register('c9-', graphs);
  window.TriggleG9WorkedExamplePlots = Object.freeze({
    has: (id) => Object.hasOwn(graphs, String(id || '').replace(/^c9-/, '')),
    get: (id) => graphs[String(id || '').replace(/^c9-/, '')] || null
  });
})();
