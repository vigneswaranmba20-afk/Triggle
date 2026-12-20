'use strict';

window.InfinitySpatial = (() => {
  const origin = [0, 0, 0];
  const axis = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const add = (a, b) => a.map((value, i) => value + b[i]);
  const subtract = (a, b) => a.map((value, i) => value - b[i]);
  const times = (k, a) => a.map(value => k * value);
  const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
  const cross = ([x, y, z], [a, b, c]) => [y*c-z*b, z*a-x*c, x*b-y*a];
  const norm = a => Math.hypot(...a);
  // These inputs are small integers. Roundoff occurs only after division.
  const nearZero = x => Math.abs(x) < 1e-9;

  function projection(a, b) {
    const squared = dot(b, b);
    return squared ? times(dot(a, b) / squared, b) : null;
  }

  function vectorRelations(a, b, c = origin) {
    const normal = cross(a, b);
    const product = dot(a, b);
    const area = norm(normal);
    const triple = dot(normal, c);
    return {
      sum: add(a, b), difference: subtract(a, b), product,
      angle: norm(a) && norm(b) ? Math.atan2(area, product) * 180 / Math.PI : null,
      onto: projection(a, b), normal, area, triple, volume: Math.abs(triple),
      nested: cross(a, cross(b, c))
    };
  }

  function closestLines(a, u, b, v) {
    const aa = dot(u, u), bb = dot(v, v);
    if (!aa || !bb) return {kind: 'invalid'};
    const delta = subtract(b, a);
    const uv = dot(u, v);
    const normal = cross(u, v);
    const squared = dot(normal, normal);
    const du = dot(delta, u), dv = dot(delta, v);
    if (!squared) {
      const point = add(a, times(du / aa, u));
      const distance = norm(subtract(b, point));
      return {kind: nearZero(distance) ? 'coincident' : 'parallel', point, other: b, distance};
    }
    const point = add(a, times((bb*du - uv*dv) / squared, u));
    const other = add(b, times((uv*du - aa*dv) / squared, v));
    const distance = Math.abs(dot(delta, normal)) / Math.sqrt(squared);
    return {kind: nearZero(distance) ? 'intersecting' : 'skew', point, other, distance};
  }

  function linePlane(point, direction, normal, offset) {
    if (!norm(direction) || !norm(normal)) return {kind: 'invalid'};
    const denominator = dot(direction, normal);
    const difference = offset - dot(point, normal);
    if (!denominator) return {kind: difference ? 'parallel' : 'contained'};
    const t = difference / denominator;
    return {kind: 'point', point: add(point, times(t, direction)), t};
  }

  function twoPlanes(n1, d1, n2, d2) {
    const squared1 = dot(n1, n1);
    if (!squared1 || !norm(n2)) return {kind: 'invalid'};
    const direction = cross(n1, n2);
    const squared = dot(direction, direction);
    if (!squared) {
      const ratio = dot(n2, n1) / squared1;
      const difference = d2 - ratio*d1;
      return {kind: nearZero(difference) ? 'coincident' : 'parallel',
        distance: Math.abs(difference) / norm(n2)};
    }
    const point = times(1 / squared, add(times(d1, cross(n2, direction)), times(d2, cross(direction, n1))));
    return {kind: 'line', point, direction};
  }

  function reflection(point, normal, offset) {
    const squared = dot(normal, normal);
    if (!squared) return null;
    const displacement = times((dot(point, normal) - offset) / squared, normal);
    return {foot: subtract(point, displacement), image: subtract(point, times(2, displacement)),
      distance: norm(displacement)};
  }

  function planePatch(normal, offset, center = times(offset / dot(normal, normal), normal)) {
    const unitNormal = times(1 / norm(normal), normal);
    const ref = Math.abs(unitNormal[0]) < .8 ? axis[0] : axis[1];
    const tangent = cross(unitNormal, ref);
    const u = times(3 / norm(tangent), tangent);
    const v = cross(unitNormal, u);
    return [add(center, add(u, v)), add(center, subtract(v, u)),
      subtract(center, add(u, v)), add(center, subtract(u, v))];
  }

  function viewPoint([x, y, z], [yaw, pitch]) {
    const yr = yaw*Math.PI/180, pr = pitch*Math.PI/180;
    const across = Math.cos(yr)*x - Math.sin(yr)*y;
    const depth = Math.sin(yr)*x + Math.cos(yr)*y;
    return [across, Math.cos(pr)*z - Math.sin(pr)*depth];
  }

  function svgNode(tag, attributes) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }

  function drawGeometry(svg, model, camera, zoom) {
    const {faces = [], lines = [], points = []} = model;
    const radius = Math.max(4, ...faces.flatMap(face => face.vertices.map(norm)),
      ...lines.flatMap(line => [norm(line.from), norm(line.to)]), ...points.map(point => norm(point.at)));
    const extent = [
      ...faces.flatMap(face => face.vertices),
      ...lines.flatMap(line => [line.from, line.to]),
      ...points.map(point => point.at),
      ...axis.flatMap(v => [times(-.72 * radius, v), times(.72 * radius, v)])
    ].map(p => viewPoint(p, camera));
    const xs = extent.map(([x]) => x);
    const ys = extent.map(([, y]) => y);
    const left = Math.min(...xs), right = Math.max(...xs);
    const bottom = Math.min(...ys), top = Math.max(...ys);
    const fit = Math.min(300 / (right - left), 206 / (top - bottom));
    const scale = fit * (.78 + (zoom - 1) * .38);
    const xy = p => {
      const [x, y] = viewPoint(p, camera);
      return [170 + scale*(x - (left + right)/2), 122 - scale*(y - (bottom + top)/2)];
    };
    const segment = (from, to, tone, arrow = false) => {
      const [x1, y1] = xy(from), [x2, y2] = xy(to);
      svg.append(svgNode('line', {x1, y1, x2, y2, class: 'spatial-line ' + tone}));
      if (arrow && Math.hypot(x2-x1, y2-y1) >= 6) {
        const theta = Math.atan2(y2-y1, x2-x1);
        const tip = [[x2, y2], [x2-8*Math.cos(theta-.35), y2-8*Math.sin(theta-.35)],
          [x2-8*Math.cos(theta+.35), y2-8*Math.sin(theta+.35)]];
        svg.append(svgNode('polygon', {points: tip.map(p => p.join(',')).join(' '), class: 'spatial-tip ' + tone}));
      }
    };
    const labels = [];
    const label = (p, caption, tone, dx = 5, dy = -5) => {
      const [x, y] = xy(p);
      const width = caption.length * 8;
      const candidates = [[dx, dy], [-width - 4, dy], [5, 15], [-width - 4, 15], [8, -21]];
      const positions = candidates.map(([ox, oy]) => [
        Math.max(3, Math.min(337 - width, x + ox)),
        Math.max(13, Math.min(241, y + oy))
      ]);
      const [left, baseline] = positions.find(([left, baseline]) => labels.every(([lx, ly, lw]) =>
        Math.abs(baseline - ly) >= 15 || left >= lx + lw + 3 || lx >= left + width + 3)) ?? positions[0];
      labels.push([left, baseline, width]);
      const node = svgNode('text', {x: left, y: baseline, class: 'spatial-label ' + tone});
      node.textContent = caption;
      svg.append(node);
    };
    svg.replaceChildren();
    for (const face of faces) {
      svg.append(svgNode('polygon', {
        points: face.vertices.map(p => xy(p).join(',')).join(' '),
        class: 'spatial-face ' + face.tone
      }));
    }
    axis.forEach((v, i) => {
      const tip = times(.72 * radius, v);
      if (Math.hypot(...viewPoint(tip, camera)) * scale < 2) return;
      segment(times(-.72 * radius, v), tip, 'axis-' + i, true);
      label(tip, ['x', 'y', 'z'][i], 'axis-' + i);
    });
    for (const {from, to, tone, name, arrow} of lines) {
      segment(from, to, tone, arrow);
      if (name) label(to, name, tone);
    }
    for (const {at, name, tone, dy} of points) {
      const [cx, cy] = xy(at);
      svg.append(svgNode('circle', {cx, cy, r: 3.4, class: 'spatial-dot ' + tone}));
      label(at, name, tone, 5, dy);
    }
  }

  const scalar = x => String(Number(x.toFixed(4)));
  const precision = (...values) => values.every(value => nearZero(value - Number(scalar(value)))) ? '=' : '\\approx ';
  const coordinates = vector => '\\bigl(' + vector.map(scalar).join(',') + '\\bigr)';
  const edge = (from, to, tone, name) => ({from, to, tone, name, arrow: Boolean(name)});
  const dotLabel = (at, name, tone, dy) => ({at, name, tone, dy});

  function projectionPicture([a, b], T) {
    const {sum, difference, product, angle, onto} = vectorRelations(a, b);
    const lines = [edge(origin, a, 'a', 'a'), edge(origin, b, 'b', 'b'), edge(b, sum, 'guide'),
      edge(a, sum, 'guide')];
    if (onto !== null) lines.push(edge(origin, onto, 'c', 'p'), edge(onto, a, 'measure'));
    const equations = [
      '\\mathbf a=' + coordinates(a) + ',\\quad \\mathbf b=' + coordinates(b),
      '\\mathbf a+\\mathbf b=' + coordinates(sum) + ',\\quad \\mathbf a-\\mathbf b=' + coordinates(difference),
      '\\mathbf a\\cdot\\mathbf b=' + scalar(product),
      ...(angle === null ? [] : ['\\theta' + precision(angle) + scalar(angle) + '^\\circ']),
      ...(onto === null ? [] : ['\\mathbf p=\\dfrac{\\mathbf a\\cdot\\mathbf b}{\\mathbf b\\cdot\\mathbf b}\\mathbf b' + precision(...onto) + coordinates(onto)])
    ];
    const messages = [];
    if (onto === null) messages.push(T('Projection is undefined because the direction vector b is zero.',
      'திசை வெக்டர் b பூச்சியம் என்பதால் அதன் மீதான வீழல் வரையறுக்கப்படவில்லை.'));
    else messages.push(T('The dashed segment from p to the tip of a is perpendicular to b whenever its length is positive.',
      'p-லிருந்து a-வின் முனைக்குச் செல்லும் கோட்டுத்துண்டு, அதன் நீளம் பூச்சியத்தைவிட அதிகமாக இருக்கும்போது b-க்குச் செங்குத்தானது.'));
    if (angle === null) messages.push(T('An angle requires two nonzero vectors.',
      'கோணத்தைக் காண இரண்டு பூச்சியமற்ற வெக்டர்கள் தேவை.'));
    return {lines, equations, messages};
  }

  function productPicture([a, b, c], T) {
    const {normal, area, triple, volume, nested} = vectorRelations(a, b, c);
    const sum = add(a, b);
    const base = [origin, a, sum, b];
    const upper = base.map(point => add(point, c));
    const faces = area ? [{vertices: base, tone: 'a'}, {vertices: upper, tone: 'c'}] : [];
    const lines = [edge(origin, a, 'a', 'a'), edge(origin, b, 'b', 'b'), edge(origin, c, 'c', 'c')];
    for (let i = 0; i < base.length; i++) {
      lines.push(edge(base[i], base[(i+1)%4], 'guide'), edge(base[i], upper[i], 'guide'),
        edge(upper[i], upper[(i+1)%4], 'guide'));
    }
    if (area) {
      lines.push(edge(origin, times(2 / area, normal), 'measure', 'n'));
      const up = projection(c, normal);
      lines.push(edge(up, c, 'guide'), edge(origin, up, 'measure'));
    }
    const equations = [
      '\\mathbf a\\times\\mathbf b=' + coordinates(normal) + ',\\quad A' + precision(area) + scalar(area),
      '(\\mathbf a\\times\\mathbf b)\\cdot\\mathbf c=' + scalar(triple) + ',\\quad V=' + scalar(volume),
      '\\mathbf a\\times(\\mathbf b\\times\\mathbf c)=' + coordinates(nested)
    ];
    const messages = [area ? T('A is the base area. The n arrow shows the normal direction and the dashed height gives the signed volume with that base.',
      'A என்பது அடிப்பரப்பு. n அம்பு செங்குத்துத் திசையைக் காட்டுகிறது. கோடிட்ட உயரமும் அடிப்பரப்பும் குறியுடனான கனஅளவைத் தருகின்றன.')
      : T('The base collapses because a and b are parallel or one is zero.',
        'a, b இணையாக இருப்பதால் அல்லது அவற்றில் ஒன்று பூச்சியம் என்பதால் அடிப்பரப்பு மறைகிறது.')];
    if (!triple) messages.push(T('The three vectors are coplanar. They enclose zero volume.',
      'மூன்று வெக்டர்களும் ஒரே தளத்தில் உள்ளன. அவை அடைக்கும் கனஅளவு பூச்சியம்.'));
    const metrics = [
      [T('Base area', 'அடிப்பரப்பு'), scalar(area)],
      [T('Signed height', 'குறியுடனான உயரம்'), area ? scalar(triple / area) : T('Undefined', 'வரையறுக்கப்படவில்லை')],
      [T('Signed triple product', 'குறியுடனான முப்பெருக்கல்'), scalar(triple)],
      [T('Volume', 'கனஅளவு'), scalar(volume)]
    ];
    return {faces, lines, equations, messages, metrics, normal};
  }

  function lineSegment(center, direction, tone) {
    const step = times(3.6 / norm(direction), direction);
    return edge(subtract(center, step), add(center, step), tone);
  }

  function linesPicture(mode, height, slope, T) {
    const z = axis[2];
    const plane = {vertices: planePatch(z, height), tone: 'a'};
    const messages = [];
    const equations = [];
    const faces = [];
    const lines = [];
    const points = [];
    if (mode === 'lines') {
      const a = [-2,0,0], u = axis[0], b = [0,1,height], v = [1,slope,0];
      const result = closestLines(a, u, b, v);
      lines.push(lineSegment(result.point, u, 'a'), lineSegment(result.other, v, 'b'));
      if (result.distance) {
        lines.push(edge(result.point, result.other, 'measure'));
        points.push(dotLabel(result.point, 'P', 'a'), dotLabel(result.other, 'Q', 'b'));
      } else {
        points.push(dotLabel(result.point, 'P', 'a'));
      }
      equations.push('L_1=(-2,0,0)+s(1,0,0)', 'L_2=' + coordinates(b) + '+t' + coordinates(v),
        'd(L_1,L_2)' + precision(result.distance) + scalar(result.distance));
      const description = {
        intersecting: ['The lines meet at P.', 'இரு கோடுகளும் P-இல் சந்திக்கின்றன.'],
        parallel: ['The lines are parallel. PQ is perpendicular to both.',
          'இரு கோடுகளும் இணையானவை. PQ இரண்டிற்கும் செங்குத்தானது.'],
        skew: ['The lines are skew. PQ joins the nearest points and is perpendicular to both.',
          'இவை வெட்டாக் கோடுகள். PQ மிக அருகிலுள்ள புள்ளிகளை இணைத்து இரண்டிற்கும் செங்குத்தாக உள்ளது.']
      };
      messages.push(T(...description[result.kind]));
    } else if (mode === 'line-plane') {
      const a = [0,-1,1], u = [1,0,slope];
      const result = linePlane(a, u, z, height);
      const center = result.point ?? a;
      faces.push({vertices: planePatch(z, height, [center[0],center[1],height]), tone: 'a'});
      lines.push(lineSegment(center, u, 'b'));
      equations.push('z=' + height, 'L=(0,-1,1)+t' + coordinates(u));
      if (result.kind === 'point') {
        points.push(dotLabel(result.point, 'P', 'b'));
        equations.push('t=' + scalar(result.t) + ',\\quad P=' + coordinates(result.point));
        messages.push(T('The line meets the plane at P. Substitute P into both equations to check.',
          'கோடு P-இல் தளத்தை வெட்டுகிறது. இரு சமன்பாடுகளிலும் P-ஐப் பிரதியிட்டுச் சரிபார்க்கவும்.'));
      } else if (result.kind === 'contained') {
        messages.push(T('Every point of the line lies in the plane.', 'கோட்டின் அனைத்துப் புள்ளிகளும் தளத்தில் உள்ளன.'));
      } else {
        messages.push(T('The line is parallel to the plane and has no meeting point.',
          'கோடு தளத்திற்கு இணையானது. வெட்டுப்புள்ளி இல்லை.'));
      }
    } else if (mode === 'planes') {
      const n = [slope,0,1], offset = 1;
      const result = twoPlanes(z, height, n, offset);
      const center = result.point;
      faces.push(center ? {vertices: planePatch(z, height, center), tone: 'a'} : plane,
        {vertices: planePatch(n, offset, center), tone: 'b'});
      equations.push('\\Pi_1:z=' + height, '\\Pi_2:' + (slope === 0 ? '' : scalar(slope) + 'x+') + 'z=1');
      if (result.kind === 'line') {
        lines.push(lineSegment(result.point, result.direction, 'measure'));
        equations.push('L=' + coordinates(result.point) + '+t' + coordinates(result.direction));
        messages.push(T('The highlighted line belongs to both planes. Its direction is perpendicular to both normals.',
          'குறிக்கப்பட்ட கோடு இரு தளங்களிலும் உள்ளது. அதன் திசை இரு செங்குத்து வெக்டர்களுக்கும் செங்குத்தானது.'));
      } else if (result.kind === 'coincident') {
        messages.push(T('The two equations describe the same plane.',
          'இரு சமன்பாடுகளும் ஒரே தளத்தைக் குறிக்கின்றன.'));
      } else {
        equations.push('d(\\Pi_1,\\Pi_2)=' + scalar(result.distance));
        messages.push(T('The planes are distinct and parallel.', 'தளங்கள் வெவ்வேறானவை, இணையானவை.'));
      }
    } else {
      const point = [1,-1,slope];
      const {foot, image, distance} = reflection(point, z, height);
      faces.push(plane);
      if (distance) {
        lines.push(edge(point, image, 'measure'));
        points.push(dotLabel(point, 'P', 'a', -12), dotLabel(image, 'P′', 'b', 15));
      }
      points.push(dotLabel(foot, distance ? 'F' : 'P = F = P′', 'c'));
      equations.push('z=' + height + ',\\quad P=' + coordinates(point),
        'F=' + coordinates(foot) + ',\\quad P^\\prime=' + coordinates(image),
        'd(P,\\Pi)=' + scalar(distance));
      messages.push(T('F is the perpendicular foot and the midpoint of P and its image. A point on the plane maps to itself.',
        'F என்பது செங்குத்து அடி. அது P மற்றும் அதன் பிம்பத்தின் நடுப்புள்ளி. தளத்திலுள்ள புள்ளியின் பிம்பம் அதே புள்ளியாகும்.'));
    }
    return {faces, lines, points, equations, messages};
  }

  const sample = (a, b, count = 40) => Array.from({length: count + 1}, (_, i) => a + (b-a)*i/count);
  const path = (values, transform, tone) => values.slice(1).map((value, i) =>
    edge(transform(values[i]), transform(value), tone));
  const flatLine = (points, kind = 'primary') => ({points, kind});

  function coneSlice(slope, height) {
    const factor = Math.hypot(1, slope);
    const flatToSpace = ([u,v]) => [u/factor,v,height+slope*u/factor];
    const square = u => {
      const [x,,z] = flatToSpace([u,0]);
      return z*z-x*x;
    };
    const magnitude = Math.abs(slope);
    const classification = height === 0
      ? magnitude < 1 ? 'point' : magnitude === 1 ? 'line' : 'lines'
      : magnitude === 0 ? 'circle' : magnitude < 1 ? 'ellipse' : magnitude === 1 ? 'parabola' : 'hyperbola';
    const boundaries = [-5,5];
    for (const divisor of [1-slope, -1-slope]) {
      const root = height*factor/divisor;
      if (root > -5 && root < 5) boundaries.push(root);
    }
    boundaries.sort((a,b) => a-b);
    const curves = [];
    for (let i=1; i<boundaries.length; i++) {
      const left=boundaries[i-1], right=boundaries[i];
      if (left === right || square((left+right)/2) < 0) continue;
      for (const sign of classification === 'line' ? [1] : [1,-1]) {
        curves.push(sample(left,right).map(u => [u,sign*Math.sqrt(Math.max(0,square(u)))]));
      }
    }
    return {classification, curves, square, flatToSpace};
  }

  function conePicture([slope, height], T) {
    const {classification, curves, flatToSpace} = coneSlice(slope,height);
    const cone = [];
    const turn = sample(0,2*Math.PI,20);
    for (const radius of [1.5,3,4.5]) {
      for (const sign of [-1,1]) {
        cone.push(...path(turn, t => [radius*Math.cos(t),radius*Math.sin(t),sign*radius], 'guide'));
      }
    }
    for (const t of turn.filter((_, i) => i % 4 === 0)) {
      const tip = [4.5*Math.cos(t),4.5*Math.sin(t),4.5];
      cone.push(edge(times(-1,tip),tip,'guide'));
    }
    const a = Math.hypot(1,slope);
    const edges = curves.flatMap(curve => path(curve,flatToSpace,'measure'));
    const names = {
      point: T('A single point', 'ஒரே புள்ளி'), line: T('One generator line', 'ஒரு பிறப்பாக்குக் கோடு'),
      lines: T('Two generator lines', 'இரு பிறப்பாக்குக் கோடுகள்'), circle: T('Circle', 'வட்டம்'),
      ellipse: T('Ellipse', 'நீள்வட்டம்'), parabola: T('Parabola', 'பரவளையம்'),
      hyperbola: T('Hyperbola', 'அதிபரவளையம்')
    };
    return {
      faces: [{tone:'b', vertices:[[-5,-4],[5,-4],[5,4],[-5,4]].map(flatToSpace)}],
      lines: [...cone,...edges],
      points: classification === 'point' ? [dotLabel(origin,'O','measure')] : [],
      chart: {bounds:[-5,5,-5,5],horizontalLabel:'u',verticalLabel:'v',
        lines:curves.map(curve => flatLine(curve)),points:classification === 'point' ? [[0,0]] : []},
      equations: [
        'x^2+y^2=z^2,\\quad z=' + scalar(height) + (slope ? '+' + scalar(slope) + 'x' : ''),
        'v^2=\\left(' + scalar(height) + '+\\dfrac{' + scalar(slope) + 'u}{\\sqrt{' + scalar(a*a) +
          '}}\\right)^2-\\dfrac{u^2}{' + scalar(a*a) + '}'
      ],
      messages:[names[classification] + ' · ' + T('The lower graph uses orthonormal coordinates u and v in the cutting plane. Open curves continue beyond the picture.',
        'கீழுள்ள வரைபடத்தில் வெட்டுத் தளத்தின் செங்குத்து அலகு ஆயத்தொலைவுகள் u, v பயன்படுத்தப்பட்டுள்ளன. திறந்த வளைவுகள் படத்திற்கு வெளியேயும் நீள்கின்றன.')]
    };
  }

  function surfacePicture([x,y], T) {
    const value = (a,b) => (a*a+b*b)/4;
    const z = value(x,y);
    const dx = x/2, dy = y/2;
    const plane = (a,b) => z + dx*(a-x) + dy*(b-y);
    const xy = sample(-3,3,16);
    const grid = [];
    for (const u of sample(-3,3,8)) {
      grid.push(...path(xy,v => [u,v,value(u,v)], 'guide'), ...path(xy,v => [v,u,value(v,u)], 'guide'));
    }
    grid.push(...path(xy,u => [u,y,value(u,y)],'a'), ...path(xy,v => [x,v,value(x,v)],'b'));
    const at = [x,y,z];
    const local = [[x-1,y-1],[x+1,y-1],[x+1,y+1],[x-1,y+1]];
    for (const [a,b] of local) {
      const start = [a,b,plane(a,b)], end = [a,b,value(a,b)];
      grid.push(edge(start,end,'measure'));
    }
    const contours = [1,2,3].map(r => flatLine(sample(0,2*Math.PI,52).map(t => [r*Math.cos(t),r*Math.sin(t)])));
    return {
      lines: grid, faces: [{tone:'c', vertices:local.map(([a,b]) => [a,b,plane(a,b)])}],
      points: [dotLabel(at,'P','measure')],
      chart: {bounds:[-3.5,3.5,-3.5,3.5], horizontalLabel:'x', verticalLabel:'y', lines:[
        ...contours, flatLine([[-3,y],[3,y]],'primary'), flatLine([[x,-3],[x,3]],'secondary')
      ], points:[[x,y]]},
      equations: [
        'f(x,y)=\\dfrac{x^2+y^2}{4},\\quad P=' + coordinates(at),
        'f_x(P)=' + scalar(dx) + ',\\quad f_y(P)=' + scalar(dy),
        'f(x+\\Delta x,y+\\Delta y)-L=\\dfrac{(\\Delta x)^2+(\\Delta y)^2}{4}',
        'x f_x+y f_y=2f='+scalar(2*z),
        '\\left.\\dfrac{d}{dt}f(x+t,y+t)\\right|_{t=0}=f_x+f_y='+scalar(dx+dy)
      ],
      messages: [T('The blue section keeps y fixed and the orange section keeps x fixed. The shaded patch is the tangent plane. Its linear estimate lies below this bowl.',
        'நீலக் குறுக்குவெட்டில் y மாறாது. ஆரஞ்சுக் குறுக்குவெட்டில் x மாறாது. நிறமிட்ட பகுதி தொடுதளம். அதன் நேரியல் தோராயம் இப்பரப்பிற்குக் கீழே உள்ளது.'),
        T('Euler’s identity uses degree 2. Along the path (x+t, y+t) both coordinates have rate 1, so the chain rule adds the two partial derivatives.',
          'ஆய்லர் முற்றொருமையில் படி 2. (x+t, y+t) பாதையில் இரு ஆயத்தொலைவுகளின் வீதமும் 1. எனவே சங்கிலி விதி இரு பகுதி வகைக்கெழுக்களையும் கூட்டுகிறது.')]
    };
  }

  function pathLimit(x, y) {
    return x || y ? x*y/(x*x+y*y) : null;
  }

  function limitsPicture([t], T) {
    const grid = [];
    for (const u of sample(-2,2,10)) {
      if (!u) continue;
      const steps=sample(-2,2,24);
      grid.push(...path(steps,v=>[u,v,pathLimit(u,v)],'guide'),
        ...path(steps,v=>[v,u,pathLimit(v,u)],'guide'));
    }
    grid.push(edge([.05,0,0],[2,0,0],'a'),edge([.05,.05,.5],[2,2,.5],'b'));
    return {
      lines:grid, points:[dotLabel([t,0,0],'A','a'),dotLabel([t,t,.5],'B','b')],
      chart:{bounds:[0,2,-1,1],horizontalLabel:'t',verticalLabel:'f',
        lines:[flatLine([[.02,0],[2,0]]),flatLine([[.02,.5],[2,.5]],'secondary')],points:[[t,0],[t,.5]]},
      equations:['f(x,y)=\\dfrac{xy}{x^2+y^2},\\quad (x,y)\\ne(0,0)',
        't=' + scalar(t) + ',\\quad f(t,0)=0,\\qquad f(t,t)=\\tfrac12'],
      messages:[T('The two values remain different as t tends to zero, so the limit fails to exist. Agreement on a few paths cannot prove that a limit exists.',
        't பூச்சியத்தை நெருங்கும்போதும் மதிப்புகள் வேறுபடுகின்றன. எனவே எல்லை இல்லை. சில பாதைகளில் மதிப்புகள் சமமாக இருப்பது எல்லை உள்ளதை நிறுவாது.')]
    };
  }

  function washerVolume(radius, length, slope) {
    return Math.PI * (radius*radius*length - slope*slope*length**3/3);
  }

  function volumePicture([radius,length,slope], T) {
    const angles = sample(0,2*Math.PI,20);
    const ring = (x,r) => theta => [x-1.5,r*Math.cos(theta),r*Math.sin(theta)];
    const lines = [];
    for (const x of sample(0,length,5)) {
      lines.push(...path(angles,ring(x,radius),'a'));
      if (slope && x) lines.push(...path(angles,ring(x,slope*x),'b'));
    }
    for (const theta of angles.filter((_,i)=>i%5===0)) {
      lines.push(edge(ring(0,radius)(theta),ring(length,radius)(theta),'guide'));
      if (slope) lines.push(edge(ring(0,0)(theta),ring(length,slope*length)(theta),'b'));
    }
    const x = length/2;
    lines.push(...path(angles,ring(x,radius),'measure'));
    if (slope) lines.push(...path(angles,ring(x,slope*x),'measure'));
    return {
      lines, chart:{bounds:[0,4,0,4],lines:[flatLine([[0,radius],[length,radius]]),
        flatLine([[0,0],[length,slope*length]],'secondary'),flatLine([[x,slope*x],[x,radius]],'guide')],
        polygons:[{kind:'region',points:[[0,0],[0,radius],[length,radius],[length,slope*length]]}]},
      equations:['A(x)=\\pi(' + scalar(radius**2) + '-' + scalar(slope**2) + 'x^2)',
        'V=\\int_0^{' + scalar(length) + '}A(x)\\,dx\\approx ' + scalar(washerVolume(radius,length,slope))],
      messages:[T('The shaded region spins about the x-axis. Each vertical slice makes a disc when the inner radius is zero and a washer otherwise. The dashed ring marks the middle slice.',
        'நிறமிட்ட பகுதி x-அச்சைச் சுற்றுகிறது. உட்புற ஆரம் பூச்சியம் என்றால் ஒவ்வொரு செங்குத்துத் துண்டும் வட்டத்தட்டாகும். இல்லையேல் வளையத்தட்டாகும். கோடிட்ட வளையம் நடுத்துண்டைக் குறிக்கிறது.')]
    };
  }

  const advanced = {
    spatialConic: {
      task:['Predict which conic appears when the plane tilts past the cone wall.',
        'வெட்டுத்தளம் கூம்பின் சாய்வைக் கடக்கும்போது எந்த வளைவு தோன்றும் என ஊகிக்கவும்.'],
      inputs:[['Plane slope','தளத்தின் சாய்வு',0,2,.5,0],['Plane height','தளத்தின் உயரம்',0,2,1,1]],
      picture:conePicture
    },
    spatialSurface: {
      task:['Predict which slope changes if you move only in the x direction.',
        'x திசையில் மட்டும் நகரும்போது எந்தச் சாய்வு மாறும் என ஊகிக்கவும்.'],
      inputs:[['Point x','புள்ளியின் x',-2,2,.5,1],['Point y','புள்ளியின் y',-2,2,.5,1]],
      picture:surfacePicture
    },
    spatialLimits: {
      task:['Move toward the origin along both paths. Can the same limit describe their heights?',
        'இரு பாதைகளிலும் ஆதியை நெருங்கவும். அவற்றின் உயரங்களுக்கு ஒரே எல்லை இருக்குமா?'],
      inputs:[['Approach parameter','அணுகும் அளபுரு',.25,2,.25,1.5]],
      picture:limitsPicture
    },
    spatialVolume: {
      task:['Predict how the volume changes when the inner radius increases.',
        'உட்புற ஆரம் அதிகரிக்கும்போது கனஅளவு எவ்வாறு மாறும் என ஊகிக்கவும்.'],
      inputs:[['Outer radius','வெளிப்புற ஆரம்',2,3,.5,2],['Length','நீளம்',1,3,.5,2],
        ['Inner radius coefficient','உட்புற ஆரக் கெழு',0,.5,.25,.5]],
      picture:volumePicture
    }
  };

  const defaults = {
    spatialProjection: [[2,3,2], [3,0,1]],
    spatialProducts: [[2,0,0], [1,3,0], [1,1,2]]
  };
  const sceneState = new Map();
  const defaultCamera = [-35, 29];
  const modes = [
    ['lines', 'Two lines', 'இரு கோடுகள்'],
    ['line-plane', 'Line and plane', 'கோடும் தளமும்'],
    ['planes', 'Two planes', 'இரு தளங்கள்'],
    ['reflection', 'Projection and reflection', 'வீழலும் எதிரொளிப்பும்']
  ];

  function mount(container, id, {el, math, T, lang}) {
    const vectorDefaults = defaults[id];
    const extra = advanced[id];
    const state = sceneState.get(id) ?? {
      vectors: vectorDefaults?.map(vector => [...vector]), values: extra?.inputs.map(param => param[5]),
      mode: 'lines', height: 2, slope: 1, camera: [...defaultCamera], zoom: 1
    };
    sceneState.set(id, state);
    const task = extra ? T(...extra.task) : vectorDefaults
      ? id === 'spatialProjection' ? T('Predict what happens to p when b points the other way. Change the coordinates to check.',
        'b எதிர்த் திசையில் அமையும்போது p என்னவாகும் என ஊகிக்கவும். கூறுகளை மாற்றிச் சரிபார்க்கவும்.')
        : T('Predict the volume when the third edge lies in the base plane. Change c to check.',
          'மூன்றாவது விளிம்பு அடித்தளத்தில் இருக்கும்போது கனஅளவு என்னவாகும் என ஊகிக்கவும். c-ஐ மாற்றிச் சரிபார்க்கவும்.')
      : T('Predict what changes when the direction or height is zero. Rotate the diagram to see the perpendicular relationships.',
        'திசை அல்லது உயரம் பூச்சியமானால் என்ன மாறும் என ஊகிக்கவும். செங்குத்துத் தொடர்புகளைக் காண படத்தைச் சுழற்றவும்.');
    const canvas = svgNode('svg', {class: 'infinity-spatial-graph', viewBox: '0 0 340 244',
      'aria-hidden': 'true', focusable: 'false'});
    const chart = el('div');
    const workspace = el('div', '', 'study-workspace study-spatial');
    workspace.dataset.scene = id;
    const live = el('div', '', 'zen-reading');
    live.setAttribute('aria-live','polite');
    const bar = el('div', '', 'study-workspace-actions');
    const metrics = el('dl', '', 'study-scene-metrics');
    const status = el('div', '', 'infinity-spatial-values');
    const viewButtons = [];
    const vectorSummaries = [];
    const presets = el('div', '', 'study-scene-presets');
    const presetButtons = [];
    let presetAxis = -1;
    const inputs = el('div', '', 'infinity-spatial-inputs');
    const views = el('div', '', 'infinity-spatial-views');
    let picture;
    let pointer = null;
    let frame = 0;
    const readouts = [];
    const range = (parent, label, min, max, step, get, set, redraw) => {
      const field = el('label', '', 'infinity-parameter');
      const name = el('span', label);
      const control = el('input', '', 'infinity-control');
      control.type = 'range';
      Object.assign(control, {min, max, step, value: get()});
      control.setAttribute('aria-label', label);
      const output = el('span', String(get()));
      output.setAttribute('aria-hidden', 'true');
      control.oninput = () => {
        set(control.valueAsNumber);
        output.textContent = control.value;
        redraw();
      };
      readouts.push(() => { control.value = get(); output.textContent = control.value; });
      field.append(name, control, output);
      parent.append(field);
      return name;
    };
    if (extra) {
      extra.inputs.forEach(([en,ta,min,max,step], i) => {
        range(inputs,T(en,ta),min,max,step,() => state.values[i],value => {state.values[i]=value;},draw);
      });
    } else if (vectorDefaults) {
      state.vectors.forEach((vector, index) => {
        const group = el('details', '', 'infinity-spatial-vector');
        const letter = ['a','b','c'][index];
        group.open = index === 0;
        group.addEventListener('toggle', () => {
          if (group.open) for (const other of inputs.children) if (other !== group) other.open = false;
        });
        const summary = el('summary', T('Vector ', 'வெக்டர் ') + letter);
        const coordinatesLabel = el('span', '', 'study-vector-coordinates');
        summary.append(coordinatesLabel);
        vectorSummaries.push(coordinatesLabel);
        group.append(summary);
        vector.forEach((_, i) => {
          const label = T(letter + ' component ' + ['x','y','z'][i], letter + ' கூறு ' + ['x','y','z'][i]);
          range(group, label, -3, 3, 1, () => state.vectors[index][i],
            value => {state.vectors[index][i] = value;}, draw).textContent = ['x','y','z'][i];
        });
        inputs.append(group);
      });
    } else {
      const label = el('label', T('Geometry', 'வடிவியல்'));
      const choose = el('select', '', 'infinity-control');
      for (const [value, en, ta] of modes) {
        const option = el('option', T(en, ta));
        option.value = value;
        choose.append(option);
      }
      choose.value = state.mode;
      label.append(choose);
      inputs.append(label);
      const height = range(inputs, T('Height or plane offset', 'உயரம் அல்லது தள இடப்பெயர்ச்சி'), -2, 3, 1,
        () => state.height, value => {state.height = value;}, draw);
      const slope = range(inputs, T('Direction or point height', 'திசை அல்லது புள்ளியின் உயரம்'), -2, 2, 1,
        () => state.slope, value => {state.slope = value;}, draw);
      const updateLabels = () => {
        const names = state.mode === 'lines' ? [T('Second line height', 'இரண்டாவது கோட்டின் உயரம்'),
          T('Second line direction', 'இரண்டாவது கோட்டின் திசை')]
          : [T('Plane height', 'தளத்தின் உயரம்'), state.mode === 'reflection'
            ? T('Point height', 'புள்ளியின் உயரம்')
            : state.mode === 'planes' ? T('Second plane tilt', 'இரண்டாவது தளத்தின் சாய்வு')
              : T('Line slope', 'கோட்டின் சாய்வு')];
        for (const [node, name] of [[height,names[0]], [slope,names[1]]]) {
          node.textContent = name;
          node.nextElementSibling.setAttribute('aria-label', name);
        }
      };
      choose.onchange = () => {state.mode = choose.value; updateLabels(); draw();};
      readouts.push(() => {choose.value = state.mode; updateLabels();});
      updateLabels();
    }
    function button(parent, label, click) {
      const node = el('button', label, 'link');
      node.type = 'button';
      node.onclick = click;
      parent.append(node);
      return node;
    }
    if (id === 'spatialProducts') {
      for (const [value, en, ta] of [
        [-2, 'Below the base', 'அடித்தளத்திற்குக் கீழே'],
        [0, 'Coplanar', 'ஒரே தளத்தில்'],
        [2, 'Above the base', 'அடித்தளத்திற்கு மேலே']
      ]) {
        const control = button(presets, T(en, ta), () => {
          if (presetAxis < 0) return;
          state.vectors[2][presetAxis] = Math.sign(picture.normal[presetAxis]) * value;
          readouts.forEach(update => update());
          draw();
        });
        control.setAttribute('aria-label', control.textContent);
        control.textContent = ['−', '0', '+'][1 + value/2];
        presetButtons.push([control, value]);
      }
    }
    for (const [name, angles] of [
      [T('3D view', 'முப்பரிமாணக் காட்சி'), defaultCamera], [T('Top (xy)', 'மேற்பார்வை (xy)'), [0,90]],
      [T('Front (xz)', 'முன்பார்வை (xz)'), [0,0]], [T('Side (yz)', 'பக்கப்பார்வை (yz)'), [90,0]]
    ]) {
      const view = button(views, name, () => {state.camera = [...angles]; render();});
      view.setAttribute('aria-label', name);
      view.textContent = ['3D','xy','xz','yz'][viewButtons.length];
      viewButtons.push([view, angles]);
    }
    const cameraControls = el('div', '', 'infinity-spatial-camera');
    range(cameraControls, T('Zoom diagram', 'படத்தைப் பெரிதாக்குக'), .75, 1.5, .25,
      () => state.zoom, value => {state.zoom = value;}, render);
    button(bar, T('Reset', 'மீட்டமைக்க'), () => {
      state.vectors = vectorDefaults?.map(vector => [...vector]);
      state.values = extra?.inputs.map(param => param[5]);
      Object.assign(state, {mode: 'lines', height: 2, slope: 1, camera: [...defaultCamera], zoom: 1});
      readouts.forEach(update => update());
      draw();
    });

    canvas.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      pointer = [event.clientX, event.clientY];
    });
    canvas.addEventListener('pointermove', event => {
      if (!pointer || !event.isPrimary) return;
      state.camera[0] = (state.camera[0] + .55*(event.clientX-pointer[0])) % 360;
      state.camera[1] = Math.max(-90, Math.min(90, state.camera[1] + .55*(event.clientY-pointer[1])));
      pointer = [event.clientX,event.clientY];
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        if (canvas.isConnected) render();
      });
    });
    canvas.addEventListener('lostpointercapture', () => {pointer = null;});

    function render() {
      canvas.dataset.yaw = String(state.camera[0]);
      canvas.dataset.pitch = String(state.camera[1]);
      for (const [view, angles] of viewButtons) {
        view.setAttribute('aria-pressed', String(angles.every((angle, i) => state.camera[i] === angle)));
      }
      drawGeometry(canvas, picture, state.camera, state.zoom);
    }
    function draw() {
      picture = extra ? extra.picture(state.values,T) : vectorDefaults
        ? (id === 'spatialProjection' ? projectionPicture : productPicture)(state.vectors,T)
        : linesPicture(state.mode,state.height,state.slope,T);
      chart.replaceChildren(...(picture.chart ? [window.InfinityModels.graph(picture.chart)] : []));
      if (presetButtons.length) {
        const normal = picture.normal;
        presetAxis = normal.filter(value => value !== 0).length === 1 ? normal.findIndex(value => value !== 0) : -1;
        presets.hidden = presetAxis < 0;
        for (const [control, value] of presetButtons) {
          control.setAttribute('aria-pressed', String(presetAxis >= 0 &&
            state.vectors[2][presetAxis] * Math.sign(normal[presetAxis]) === value));
        }
      }
      vectorSummaries.forEach((summary, index) => {
        summary.textContent = '(' + state.vectors[index].join(', ') + ')';
      });
      metrics.replaceChildren(...(picture.metrics ?? []).map(([label, value], i) => {
        const row = el('div');
        const term = el('dt', ['A','h','(a × b) · c','V'][i]);
        term.setAttribute('aria-label',label);
        term.title = label;
        row.append(term, el('dd', value));
        return row;
      }));
      // A compact live value precedes the full derivation and companion plot.
      if (id === 'spatialProjection') {
        const {onto,angle} = vectorRelations(...state.vectors);
        live.replaceChildren(onto ? math('p' + precision(...onto) + coordinates(onto))
          : el('span',T('b = 0, projection undefined','b = 0, வீழல் வரையறுக்கப்படாது')),
          angle === null ? el('span',T('No angle','கோணம் இல்லை')) : math('\\theta' + precision(angle) + scalar(angle) + '^\\circ'));
      } else if (id === 'spatialConic') {
        live.textContent = picture.messages[0].split(' · ')[0];
      } else if (extra) {
        live.replaceChildren(math(picture.equations[1]));
      } else if (!vectorDefaults) {
        live.textContent = picture.messages[0].split('. ')[0];
        if (picture.equations.length > 2) live.append(math(picture.equations.at(-1)));
      }
      status.replaceChildren(...(picture.metrics ? [el('p',picture.metrics.map(([label], i) =>
        ['A','h','(a × b) · c','V'][i] + ' = ' + label).join(' · '))] : []), ...picture.messages.map(message => el('p', message)),
        ...picture.equations.map(eq => math(eq)));
      render();
    }
    const visual = el('div', '', 'study-scene-visual');
    visual.append(canvas);
    const editor = el('div', '', 'study-scene-editor');
    editor.append(cameraControls, metrics);
    if (presetButtons.length) editor.append(presets);
    editor.append(inputs, status, chart);
    bar.prepend(views);
    workspace.append(el('p', task, 'study-scene-task'), bar, visual, live, editor);
    container.append(workspace);
    window.TriggleOrigami.expandWorkspace(workspace, T('Explore the diagram', 'படத்தை ஆராய்க'), lang === 'ta');
    const expand = bar.querySelector('.study-expand');
    if (expand) workspace.querySelector('.study-scene-task').append(expand);
    draw();
  }

  return {mount, vectorRelations, closestLines, linePlane, twoPlanes, reflection, viewPoint, coneSlice, pathLimit, washerVolume};
})();
