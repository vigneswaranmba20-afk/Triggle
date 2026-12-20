'use strict';

window.InfinityReview = (() => {
  const {lessons, legacyConcepts = [], items: originalItems, textbookHolds,
    textbookMeta = {}, conceptChecks = {}, revision = {}} = window.InfinityContent;
  const byConcept = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const byLegacy = new Map(legacyConcepts.map(entry => [entry.id, entry]));
  const byAnyConcept = new Map([...byConcept, ...byLegacy]);
  const assessedConcepts = new Set(originalItems.map(item => item.concept));
  const heldQuestions = new Set(textbookHolds);
  const storageKey = 'g12-infinity-practice-v1';
  const sessions = new Map();
  const previousResults = new Map();
  let viewingPrevious = null;
  const preferences = new Map();
  const allowedLimits = [5, 10, 15];
  let spatialModule;

  function title(chapter) {
    if (chapter === 1) return T('Applications of Matrices and Determinants', 'அணிகள் மற்றும் அணிக்கோவைகளின் பயன்பாடுகள்');
    if (chapter === 2) return T('Complex Numbers', 'கலப்பு எண்கள்');
    return chapterTitles[chapter][lang];
  }

  function text(pair) {
    return paragraph(pair);
  }

  function panel(heading, ...children) {
    const section = el('section', '', 'card infinity-panel');
    if (heading) section.append(el('h2', heading));
    section.append(...children);
    return section;
  }

  function button(label, action) {
    const node = el('button', label, 'link');
    node.type = 'button';
    node.onclick = action;
    return node;
  }

  function route(chapter, concept) {
    return concept ? 'practice/' + concept : 'practice/' + chapter;
  }

  function conceptHash(id) {
    if (byLegacy.has(id)) return byLegacy.get(id).route;
    return 'concept/' + id;
  }

  function journey(chapter) {
    if (window.PrismFusion?.journey(chapter).length) return window.PrismFusion.journey(chapter);
    return [...legacyConcepts, ...lessons].filter(entry => entry.chapter === chapter).map(entry => ({
      ...entry, route: conceptHash(entry.id)
    }));
  }

  function chapterLinks(chapter) {
    root.dataset.study = 'chapter';
    const section = root.querySelector('.chapter-block');
    const exampleCount = questions.filter(q => chapterOf(q) === chapter && q.kind === 'textbook-example').length;
    const paths = el('div', '', 'hub-tiles study-paths');
    if (chapter === 2 && window.ChapterTwoLibrary) {
      ChapterTwoLibrary.tiles(paths, exampleCount, bank(chapter).items.length);
      section.append(paths);
      return;
    }
    if (window.GoldBooks?.[chapter]) {
      GoldLibrary.tiles(chapter, paths, exampleCount, bank(chapter).items.length);
      section.append(paths);
      return;
    }
    const count = journey(chapter).length;
    const practiceCount = bank(chapter).items.length;
    const conceptsTile = hubTile('concepts-' + chapter, BOOK_ICON, T('Concepts', 'கருத்துகள்'),
      T(count + ' concepts', count + ' கருத்துகள்'));
    const examplesTile = exampleCount ? hubTile('examples-' + chapter, TriggleGlyph.icon('papers'),
      T('Worked Examples', 'தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்'),
      T(exampleCount + ' examples', exampleCount + ' எடுத்துக்காட்டுகள்')) : null;
    const practiceTile = hubTile(route(chapter), CHECKLIST_ICON, T('MCQ Practice', 'பலவுள் தெரிவுப் பயிற்சி'),
      questionCount(practiceCount));
    if(window.G12Review&&!G12Review.teacher)conceptsTile.querySelector('small')?.replaceChildren(G12Review.lockIcon());
    conceptsTile.classList.add('study-concepts');
    if (examplesTile) examplesTile.classList.add('study-examples');
    practiceTile.classList.add('study-practice');
    const library = chapter === 1 && window.ChapterOneLibrary;
    if (library) library.tiles(paths);
    else paths.append(conceptsTile);
    if (!library && window.TriggleStudy) {
      const revisionTile = hubTile('', TriggleGlyph.icon('sigma'), T('Formulas & Revision', 'சூத்திரங்களும் மீள்பார்வையும்'), '');
      revisionTile.href = './revision/index.html?grade=12&chapter=' + chapter + '&lang=' + lang;
      paths.append(revisionTile);
    }
    if (examplesTile) paths.append(examplesTile);
    paths.append(practiceTile);
    section.querySelector('.section-links')?.remove();
    section.querySelector('h2.section').before(paths);
  }

  function routeEnhance(id) {
    const target = id.startsWith('workshop/') ? 'lab-' + id.split('/')[1] : id;
    const fusion = window.PrismFusion?.find(id);
    if (!byLegacy.has(target) && !fusion) return;
    const lesson = byConcept.get(fusion?.practiceConcept ?? fusion?.id);
    if (!assessedConcepts.has(target) && !assessedConcepts.has(fusion?.practiceConcept ?? fusion?.id) && !lesson) return;
    const navigation = root.querySelector('.concept-nav-bottom');
    if (!navigation) return;
    const actions = el('div', '', 'infinity-actions');
    const conceptId = fusion?.practiceConcept ?? fusion?.id ?? target;
    if (assessedConcepts.has(conceptId)) {
      actions.append(link(T('Practice concept MCQs', 'கருத்தின் பலவுள் தெரிவுப் பயிற்சி'), route(null, conceptId), 'link next'));
    }
    if (lesson) {
      const exercise = fusion?.exercise ?? lesson.exercise;
      actions.append(link(T('Open Exercise ', 'பயிற்சியைத் திறக்க ') + exercise, 'ex-' + exercise));
    }
    if (revision[conceptId]) navigation.before(revisionPanel(conceptId));
    navigation.before(actions);
  }

  function crumbs(chapter, intermediate) {
    return breadcrumb([
      {label: T('Class 12', 'வகுப்பு 12'), hash: 'home'},
      {label: T('Chapter ', 'அத்தியாயம் ') + chapter, hash: 'chapter-' + chapter},
      ...(intermediate ? [intermediate] : [])
    ]);
  }

  function chapterMotif(chapter, canonical = false) {
    const mark = el('span', '', 'study-chapter-mark');
    const glyph = window.TriggleGlyph;
    mark.innerHTML = canonical ? glyph.origami : glyph.chapter('g12-ch' + chapter) || glyph.origami;
    return mark;
  }

  function concepts(chapter) {
    const heading = T('Concepts', 'கருத்துகள்');
    root.dataset.study = 'index';
    const entries = journey(chapter);
    const titleRow = el('div', '', 'study-index-title');
    titleRow.append(el('h1', heading), chapterMotif(chapter));
    const count = T(entries.length + ' concepts', entries.length + ' கருத்துகள்');
    root.append(crumbs(chapter), titleRow, el('p', title(chapter), 'concept-subtitle'),
      el('p', count, 'study-caption'));
    const list = el('ol', '', 'concept-index');
    list.setAttribute('aria-label', heading);
    list.setAttribute('role', 'list');
    for (const [index, entry] of entries.entries()) {
      const row = el('li');
      row.append(conceptIndexCard(entry.route, index, entry.title[lang],
        entry.sections ? T('Textbook § ', 'பாடநூல் § ') + entry.sections.join(', ') : ''));
      list.append(row);
    }
    root.append(list);
    if (chapter === 1) root.append(link(T('Interactive matrix workshop', 'ஊடாடும் அணிப் பயிற்சிக்கூடம்'), 'workshop', 'link workshop-cta'));
    if (chapter === 2) root.append(link(T('Complex number symbol guide', 'கலப்பெண் குறியீட்டு வழிகாட்டி'), 'complex-glossary', 'link workshop-cta'));
  }

  function mountScene(container, id) {
    const options = {el, math, T, lang};
    if (!id.startsWith('spatial')) {
      window.InfinityModels.mount(container, id, options);
      return;
    }
    if (!spatialModule) {
      spatialModule = new Promise((resolve, reject) => {
        const script = el('script');
        script.src = releaseAsset('infinity-spatial.js');
        script.onload = () => resolve(window.InfinitySpatial);
        script.onerror = () => {
          script.remove();
          spatialModule = null;
          reject(new Error('Spatial model unavailable'));
        };
        document.head.append(script);
      });
    }
    spatialModule.then(module => {
      if (container.isConnected) module.mount(container, id, options);
    }, () => {
      if (!container.isConnected) return;
      if (id === 'spatialProjection') window.InfinityModels.mount(container, 'projection', options);
      else container.append(el('p', T(
        'The interactive diagram is unavailable. Use the explanation and formulas below.',
        'ஊடாடும் படம் கிடைக்கவில்லை. கீழுள்ள விளக்கத்தையும் சூத்திரங்களையும் பயன்படுத்துக.')));
    });
  }

  function revisionPanel(id) {
    const entry = revision[id];
    const lesson = byConcept.get(id);
    const notes = el('details', '', 'infinity-revision');
    notes.append(el('summary', T('Quick revision', 'விரைவு மீள்பார்வை')));
    whenOpened(notes, () => {
      notes.append(...(entry.formulas ?? lesson.rules).map(rule => math(rule)));
      const method = el('dl', '', 'infinity-revision-method');
      for (const [label, body] of [
        [T('Method', 'செய்முறை'), entry.method],
        [T('Verify', 'சரிபார்க்க'), entry.verify],
        [T('Common mistake', 'பொதுவான பிழை'), entry.caution ?? lesson?.caution]
      ]) {
        if (!body) continue;
        const dd = el('dd');
        dd.append(text(body));
        method.append(el('dt', label), dd);
      }
      notes.append(method);
      const practiceLinks = el('div', '', 'infinity-actions');
      practiceLinks.append(
        link(T('Exercise ', 'பயிற்சி ') + entry.exercise, 'ex-' + entry.exercise),
        link(T('Practice concept MCQs', 'கருத்தின் பலவுள் தெரிவுப் பயிற்சி'), route(null, id))
      );
      notes.append(practiceLinks);
    });
    return panel('', notes);
  }

  // These boundaries identify exact bilingual passages in the authored
  // lessons. The remaining lessons render their original content intact.
  const lessonSections = {
    'g12-ch5-focus-and-directrix': {
      reasoning: [
        [['Focus, directrix and conic sections', 'குவியம், இயக்குவரை, கூம்பு வெட்டுமுகங்கள்']],
        [['Identify a conic from its equation', 'சமன்பாட்டிலிருந்து கூம்பு வளைவரையை அறிதல்'],
          ['With no «xy» term', '«xy» உறுப்பு இல்லாவிட்டால்']]
      ]
    },
    'g12-ch5-circle-tangent-normal': {
      reasoning: [
        [['Centre, radius and tangent', 'மையம், ஆரம், தொடுகோடு']],
        [['Trace a circle by angle', 'கோணத்தைக் கொண்டு வட்டத்தை வரைதல்'],
          ['A circle with centre', 'மையம் «(h,k)»']]
      ]
    },
    'g12-ch5-ellipse-hyperbola-parameters': {
      reasoning: [
        [['Parametric equations and tangents', 'அளபுருச் சமன்பாடுகளும் தொடுகோடுகளும்']],
        [['Normals to ellipses and hyperbolas', 'நீள்வட்டம் மற்றும் அதிபரவளையத்திற்கான செங்கோடுகள்'],
          ['The tangent formulas for the ellipse', 'நீள்வட்டம், அதிபரவளையம் ஆகியவற்றின் தொடுகோட்டுச் சூத்திரங்களிலிருந்து']]
      ]
    },
    'g12-ch6-vector-projection': {
      reasoning: [
        [['Signed scalar and vector projections', 'குறியுடனான திசையிலி வீழலும் வெக்டர் வீழலும்']],
        [['Cosine rule and work', 'கொசைன் விதியும் வேலையும்'],
          ['Two direct applications of the dot product', 'புள்ளிப் பெருக்கலின் இரண்டு நேரடிப் பயன்பாடுகள்']]
      ]
    },
    'g12-ch6-lines-planes-and-reflection': {
      reasoning: [
        [['Angles, distances and plane families', 'கோணங்கள், தொலைவுகள், தளக் குடும்பங்கள்']],
        [['Forms of a line equation', 'கோட்டுச் சமன்பாட்டின் வடிவங்கள்'],
          ['The three forms of a line', 'ஒரு கோட்டின் மூன்று வடிவங்களும்']],
        [['Forms of a plane equation', 'தளச் சமன்பாட்டின் வடிவங்கள்'],
          ['The plane through', '«\\mathbf a» வழியாகச் செல்லும் தளத்தில்']]
      ]
    },
    'g12-ch6-cross-and-triple-products': {
      reasoning: [
        [['Scalar triple product', 'திசையிலி முப்பெருக்கல்']],
        [['Vector triple product and Jacobi’s identity', 'வெக்டர் முப்பெருக்கலும் ஜக்கோபி முற்றொருமையும்'],
          ['Expanding the vector triple product', 'வெக்டர் முப்பெருக்கலைக் கூறுகளால்']],
        [['Lagrange’s identity', 'லாக்ராஞ்சி முற்றொருமை'],
          ['For Lagrange’s identity', 'லாக்ராஞ்சி முற்றொருமைக்கு']],
        [['Torque about a pivot', 'சுழல் மையத்தைப் பொறுத்த திருப்புத்திறன்'],
          ['Torque uses the cross product', 'திருப்புத்திறனைக் காணக் குறுக்குப் பெருக்கல்']]
      ],
      application: [
        [['Volume from three edges', 'மூன்று விளிம்புகளிலிருந்து கனஅளவு'], null, [
          [null, ['Given edges and signed product', 'கொடுக்கப்பட்ட விளிம்புகளும் குறியுடனான பெருக்கலும்']],
          [['The parallelepiped volume', 'இணைகரத் திண்மத்தின் கனஅளவு'], ['Parallelepiped', 'இணைகரத் திண்மம்']],
          [['A tetrahedron', 'அதே விளிம்புகளைக் கொண்ட நான்முகியின்'], ['Tetrahedron', 'நான்முகி']]
        ]]
      ]
    },
    'g12-ch7-secant-to-tangent': {
      reasoning: [
        [['Instantaneous rates and slopes', 'கணநேர வீதங்களும் சாய்வுகளும்']],
        [['Tangents, normals and curve intersections', 'தொடுகோடுகள், செங்கோடுகள், வளைவரைகளின் வெட்டு'],
          ['The tangent to', '«y=f(x)»-க்கு']]
      ]
    },
    'g12-ch10-differential-equation-families': {
      reasoning: [
        [['Order, degree and formation', 'வரிசை, படி, உருவாக்குதல்']],
        [['Ordinary and partial equations', 'சாதாரண மற்றும் பகுதி வகைக்கெழுச் சமன்பாடுகள்'],
          ['An ordinary differential equation', 'ஒரு சாராமாறியைச் சார்ந்த']]
      ]
    },
    'g12-ch11-random-variables-and-mass': {
      reasoning: [
        [['Mass and cumulative probability', 'நிறையும் குவிவு நிகழ்தகவும்']],
        [['Discrete and continuous random variables', 'தனிநிலை மற்றும் தொடர் சமவாய்ப்பு மாறிகள்'],
          ['A discrete random variable', 'தனிநிலை சமவாய்ப்பு மாறியின்']]
      ]
    },
    'g12-ch10-first-order-ode-methods': {
      reasoning: [
        [['Separation of variables', 'மாறிகளைப் பிரித்தல்']],
        [['Homogeneous equations', 'சமபடித்தான சமன்பாடுகள்'], ['For a homogeneous equation', "«y'=F("]],
        [['Linear equations', 'நேரியல் சமன்பாடுகள்'], ['For linear equations', 'நேரியல் சமன்பாட்டில்']],
        [['Modelling', 'மாதிரியாக்கம்'], ['In §10.8 modelling', '§10.8 பயன்பாடுகள்']]
      ],
      application: [
        [['Newton’s law of cooling', 'நியூட்டனின் குளிர்தல் விதி'], null, [
          [null, ['Given temperatures and rate constant', 'கொடுக்கப்பட்ட வெப்பநிலைகளும் வீத மாறிலியும்']],
          [['follows «T(t)', 'வீதத்தில் «T(t)'], ['Solution', 'தீர்வு']],
          [['approaching the equilibrium', 'எனக் குளிர்ந்து'], ['Equilibrium', 'சமநிலை']]
        ]],
        [['Tank mixture', 'தொட்டிக் கலவை'], ['Mixture example:', 'கலவை எடுத்துக்காட்டு:'], [
          [null, ['Inflow and outflow', 'உள்வரவும் வெளியேற்றமும்']],
          [['satisfies «x', "«x'+"], ['Differential equation', 'வகைக்கெழுச் சமன்பாடு']],
          [['whose integrating factor', 'தொகையீட்டுக் காரணி'], ['Integrating factor and solution', 'தொகையீட்டுக் காரணியும் தீர்வும்']]
        ]]
      ]
    }
  };

  // Multi-case applications use the existing names and exact passage starts.
  // Single applications can stay concise or expose their authored steps.
  const applicationSections = {
    'g12-ch1-determinant-area': [
      [['Reversed orientation', 'தலைகீழ் திசையமைப்பு']],
      [['Singular transformation', 'நேர்மாற்றில்லா உருமாற்றம்'], ['For «a=0»', '«a=0» எனில்']]
    ],
    'g12-ch2-complex-rotation': [
      [['Multiply by i', 'i-ஆல் பெருக்குதல்'], null, [
        [null, ['First rotation', 'முதல் சுழற்சி']],
        [['Multiplying again', 'மீண்டும் பெருக்கினால்'], ['Second rotation', 'இரண்டாம் சுழற்சி']],
        [['Both points', 'இரு புள்ளிகளும்'], ['Distance from the origin', 'ஆதியிலிருந்து தொலைவு']]
      ]]
    ],
    'g12-ch3-vieta-transformations': [
      [['Shift both roots', 'இரு மூலங்களையும் நகர்த்துதல்']],
      [['Roots in arithmetic progression', 'கூட்டுத் தொடர் மூலங்கள்'], ['For «x^3', 'கூட்டுத் தொடர் மூலங்கள் கொண்ட']]
    ],
    'g12-ch3-higher-degree-equations': [
      [['Pair the factors', 'காரணிகளை இணைத்தல்']],
      [['Substitute for the square', 'வர்க்கத்திற்குப் பதிலீடு'], ['For «x^4', '«x^4']]
    ],
    'g12-ch4-principal-inverse-branches': [
      [['Endpoint values', 'முனை மதிப்புகள்']],
      [['Choose the principal value', 'முதன்மை மதிப்பைத் தேர்ந்தெடுத்தல்'], ['For «', '«\\sin^{-1}(\\sin']]
    ],
    'g12-ch4-inverse-trig-identities': [
      [['Sum of two inverse tangents', 'இரு நேர்மாறு டேன்ஜென்ட்களின் கூடுதல்'], null, [
        [null, ['Determine the interval', 'இடைவெளியைக் கண்டறிதல்']],
        [['Its tangent is', 'அதன் டேன்ஜென்ட்'], ['Recover the angle', 'கோணத்தைக் கண்டறிதல்']]
      ]]
    ],
    'g12-ch5-circle-tangent-normal': [
      [['Tangent to a circle', 'வட்டத்தின் தொடுகோடு'], null, [
        [null, ['Equation of the tangent', 'தொடுகோட்டின் சமன்பாடு']],
        [['Its distance', 'ஆதியிலிருந்து அதன் தொலைவு'], ['Distance from the origin', 'ஆதியிலிருந்து தொலைவு']]
      ]]
    ],
    'g12-ch5-ellipse-hyperbola-parameters': [
      [['Parabolic reflector', 'பரவளைய ஆடி']],
      [['Elliptical whispering gallery', 'நீள்வட்ட எதிரொலி அரங்கு'], ['an elliptical whispering gallery', 'நீள்வட்ட எதிரொலி அரங்கில்']],
      [['Hyperbolic mirror and conic profiles', 'அதிபரவளைய ஆடியும் கூம்பு வளைவரைகளும்'], ['a hyperbolic mirror', 'அதிபரவளைய ஆடி']]
    ],
    'g12-ch6-vector-projection': [
      [['Projection onto a vector', 'வெக்டர் மீதான வீழல்'], null, [
        [null, ['Dot product and squared length', 'புள்ளிப் பெருக்கலும் நீளத்தின் வர்க்கமும்']],
        [['The projection is', 'வீழல் «'], ['Projection', 'வீழல்']],
        [['The leftover', 'மீதமுள்ள'], ['Perpendicular component', 'செங்குத்துக் கூறு']]
      ]]
    ],
    'g12-ch6-lines-planes-and-reflection': [
      [['Foot and reflection in a plane', 'தளத்தில் செங்குத்து அடியும் பிம்பமும்']],
      [['Distance between parallel planes', 'இணைத் தளங்களுக்கு இடைப்பட்ட தொலைவு'], ['For parallel planes', '«2x-y+2z=3»']]
    ],
    'g12-ch7-secant-to-tangent': [
      [['Rate of change of a circle’s area', 'வட்டப் பரப்பின் மாற்ற வீதம்'], null, [
        [null, ['Area and rate formula', 'பரப்பும் வீதச் சூத்திரமும்']],
        [['At radius', 'ஆரம் 4 செ.மீ.'], ['Use the given radius and rate', 'கொடுத்த ஆரத்தையும் வீதத்தையும் பயன்படுத்துதல்']]
      ]]
    ],
    'g12-ch7-mean-value-theorem': [
      [['Apply the mean value theorem', 'சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துதல்'], null, [
        [null, ['Slope of the chord', 'இணைப்புக் கோட்டின் சாய்வு']],
        [['Solve «2c=5»', '«2c=5»'], ['Find and check c', 'c-ஐக் கண்டறிந்து சரிபார்த்தல்']]
      ]]
    ],
    'g12-ch7-extrema-and-curve-sketching': [
      [['Asymptotes and local extrema', 'தொலைத்தொடுகோடுகளும் உள்ளூர் உகமங்களும்'], null, [
        [null, ['Vertical asymptote', 'செங்குத்துத் தொலைத்தொடுகோடு']],
        [['As «x', '«x\\to\\pm\\infty»'], ['Oblique asymptote', 'சாய்வுத் தொலைத்தொடுகோடு']],
        [['Solving «', '«f\'('], ['Local maximum and minimum', 'உள்ளூர்ப் பெருமமும் சிறுமமும்']]
      ]],
      [['Extrema on a closed interval', 'மூடிய இடைவெளியில் உகமங்கள்'], ['For constrained optimization', '«[0,3]»']]
    ],
    'g12-ch8-differentials-and-linearization': [
      [['Linearization of the square', 'வர்க்கச் சார்பின் நேரியலாக்கம்']],
      [['Change in a rectangle’s area', 'செவ்வகப் பரப்பின் மாற்றம்'], ['For a rectangle', '«A=xy»']]
    ],
    'g12-ch8-partial-derivative-slices': [
      [['Partial derivatives along a path', 'பாதையில் பகுதி வகைக்கெழுக்கள்']],
      [['Homogeneous function', 'சமபடித்தான சார்பு'], ['For «u=', '«u=']]
    ],
    'g12-ch9-rectangles-to-integral': [
      [['Two rectangles for the square function', 'வர்க்கச் சார்புக்கு இரு செவ்வகங்கள்'], null, [
        [null, ['Widths and left heights', 'அகலங்களும் இடது உயரங்களும்']],
        [['The left sum', 'இடது கூடுதல்'], ['Left sum', 'இடது கூடுதல்']],
        [['Right heights', 'வலது உயரங்கள்'], ['Right sum', 'வலது கூடுதல்']],
        [['The exact integral', 'துல்லியத் தொகை'], ['Compare with the integral', 'தொகையுடன் ஒப்பிடுதல்']]
      ]]
    ],
    'g12-ch9-signed-area-and-definite-integral': [
      [['Signed integral and geometric area', 'குறியுடனான தொகையும் வடிவியல் பரப்பும்'], null, [
        [null, ['Signed pieces', 'குறியுடனான பகுதிகள்']],
        [['They cancel', 'தொகையில் அவை'], ['Evaluate the integral', 'தொகையைக் காணுதல்']],
        [['Add their magnitudes', 'தனிமதிப்புகளைக் கூட்டினால்'], ['Find the geometric area', 'வடிவியல் பரப்பைக் காணுதல்']]
      ]]
    ],
    'g12-ch9-improper-reduction-gamma-integrals': [
      [['Sine reduction', 'சைன் குறைப்பு']],
      [['Gamma recurrence', 'காமா மீள்வரு தொடர்பு'], ['From «', '«\\Gamma(1)=1»']],
      [['Improper integrals', 'தகா தொகையீடுகள்'], ['Meanwhile «', '«\\int_1^\\infty']]
    ],
    'g12-ch9-area-between-curves-and-volume': [
      [['Area by horizontal slices', 'கிடைத் துண்டுகளால் பரப்பு']],
      [['Washer volume', 'துளை வில்லைக் கனஅளவு'], ['Rotating «', '«[0,1]»']]
    ],
    'g12-ch10-differential-equation-families': [
      [['Fit the initial condition', 'தொடக்க நிபந்தனையை நிறைவு செய்தல்'], null, [
        [null, ['Differentiate the family', 'சமன்பாட்டுக் குடும்பத்தை வகையிடுதல்']],
        [['If «y(0)=3»', '«y(0)=3»'], ['Use the initial condition', 'தொடக்க நிபந்தனையைப் பயன்படுத்துதல்']],
        [['Substitution verifies', 'பதிலீட்டால்'], ['Verify by substitution', 'பதிலீட்டால் சரிபார்த்தல்']]
      ]]
    ],
    'g12-ch11-density-and-cumulative-probability': [
      [['PDF to CDF', 'PDF-இலிருந்து CDF']],
      [['CDF to PDF', 'CDF-இலிருந்து PDF'], ['CDF → PDF:', 'CDF → PDF:']]
    ],
    'g12-ch11-expectation-and-variance': [
      [['Mean and spread', 'சராசரியும் பரவலும்'], null, [
        [null, ['Expected values and variance', 'எதிர்பார்ப்பு மதிப்புகளும் பரவற்படியும்']],
        [['Its standard deviation', 'திட்ட விலக்கம்'], ['Standard deviation', 'திட்ட விலக்கம்']]
      ]]
    ],
    'g12-ch12-binary-operations-and-modular-arithmetic': [
      [['Addition modulo 5', 'மட்டு 5 கூட்டல்']],
      [['Multiplication modulo 5', 'மட்டு 5 பெருக்கல்'], ['Under multiplication', '«\\mathbb Z_5\\setminus']]
    ],
    'g12-ch12-truth-tables-and-equivalence': [
      [['Conditional, contrapositive and converse', 'நிபந்தனை, நேர்மாறு, மறுதலை']],
      [['Duality', 'இருமைக் கொள்கை'], ['Duality turns', 'இருமைக் கொள்கை']]
    ]
  };

  function splitPassages(source, starts) {
    const boundaries = [0, ...starts.map(start => source.indexOf(T(...start))), source.length];
    if (boundaries.some((boundary, index) => index && boundary <= boundaries[index - 1])) return null;
    return boundaries.slice(0, -1).map((start, index) => source.slice(start, boundaries[index + 1]).trim());
  }

  function lessonPassages(lesson, kind) {
    const layout = lessonSections[lesson.id]?.[kind] ?? (kind === 'application' ? applicationSections[lesson.id] : null);
    if (!layout) return [text(lesson[kind])];
    const passages = splitPassages(lesson[kind][lang], layout.slice(1).map(([, start]) => start));
    if (!passages) return [text(lesson[kind])];
    return layout.map(([label, , steps], index) => {
      const node = el('section', '', 'study-passage');
      node.append(el('h3', T(...label)));
      const excerpt = value => text({[lang]: value});
      const paragraphs = steps && splitPassages(passages[index], steps.slice(1).map(([start]) => start));
      if (paragraphs) {
        const list = el('ol', '', 'study-worked-steps');
        paragraphs.forEach((part, i) => {
          const item = el('li');
          item.append(el('h4', T(...steps[i][1])), excerpt(part));
          list.append(item);
        });
        node.append(list);
      } else node.append(excerpt(passages[index]));
      return node;
    });
  }

  function concept(lesson) {
    const {chapter} = lesson;
    const introduction = panel(T('Understand', 'புரிந்துகொள்க'), text(lesson.intuition));
    const rules = panel(T('Mathematical rule', 'கணித விதி'), ...lesson.rules.map(rule => math(rule)));
    rules.classList.add('study-rule');
    root.append(conceptHeading(chapter, lesson.id, lesson.title[lang]), introduction);
    const mediaRoute = conceptHash(lesson.id);
    const videos = window.PrismFusionMedia?.[mediaRoute];
    if (videos) window.PrismLessons?.mount(root, mediaRoute, lang, videos);
    if (lesson.rules.length) root.append(rules);
    if (lesson.scene && window.InfinityModels) {
      const exploration = panel(T('Explore', 'ஆராய்க'));
      exploration.dataset.studyScene='true';
      root.append(exploration);
      mountScene(exploration, lesson.scene);
    }
    if (lesson.extraScene) {
      const detail = el('details', '', 'infinity-spatial-details');
      const titles = {
        motion: ['Explore position and speed', 'இடத்தையும் வேகத்தையும் ஆராய்க'],
        curveShape: ['Explore the derivative signs', 'வகைக்கெழுக்களின் குறிகளை ஆராய்க'],
        gammaRecurrence: ['Explore the Gamma recurrence', 'காமா மீள்வரு தொடர்பை ஆராய்க'],
        horizontalSlices: ['Explore horizontal slices', 'கிடைத் துண்டுகளை ஆராய்க'],
        spatialConic: ['Explore the double cone', 'இரட்டைக் கூம்பை ஆராய்க'],
        spatialSurface: ['Explore the surface and tangent plane', 'பரப்பையும் தொடுதளத்தையும் ஆராய்க'],
        population: ['Explore growth and decay', 'வளர்ச்சியையும் சிதைவையும் ஆராய்க'],
        booleanProduct: ['Explore Boolean matrix multiplication', 'பூலிய அணி பெருக்கலை ஆராய்க']
      };
      const topic = T(...titles[lesson.extraScene]);
      detail.append(el('summary', topic));
      whenOpened(detail, () => mountScene(detail, lesson.extraScene));
      root.append(panel('', detail));
    }
    root.append(panel(T('Why it works', 'ஏன் இவ்வாறு அமைகிறது?'), ...lessonPassages(lesson, 'reasoning')),
      panel(T('Apply the idea', 'கருத்தைப் பயன்படுத்துக'), ...lessonPassages(lesson, 'application')));
    if (revision[lesson.id]) root.append(revisionPanel(lesson.id));
    const actions = el('div', '', 'infinity-actions');
    if (assessedConcepts.has(lesson.id)) {
      actions.append(link(T('Practice concept MCQs', 'கருத்தின் பலவுள் தெரிவுப் பயிற்சி'), route(chapter, lesson.id), 'link next'));
    }
    actions.append(link(T('Open Exercise ', 'பயிற்சியைத் திறக்க ') + lesson.exercise, 'ex-' + lesson.exercise));
    root.append(actions, conceptNavigation(chapter, lesson.id));
  }

  // Textbook options preserve printed order. Question-local choice IDs are
  // derived from the canonical question ID and the original source number.
  function disputed(question) {
    // The student build has no Infinity metadata. Accept the verified pair
    // directly from this exercise without releasing other disputed keys.
    const twoAngles = question.id === 'g12-ch1-ex1.8-q22' && question.correct.join(',') === '2,4';
    return heldQuestions.has(question.id) || question.correctByLanguage || (question.correct.length !== 1 && !twoAngles);
  }

  function textbookItem(question) {
    const key = choice => question.id + '-source-' + choice;
    const meta = textbookMeta[question.id] || {};
    const check = conceptChecks[meta.concept] || null;
    const ungraded = disputed(question);
    const twoAngles = !ungraded && question.correct.length === 2;
    const [first] = question.quick;
    // Keep the reviewed exercise intact. In practice show stacked fractions
    // and the key discrepancy first, then expand the canonical determinant proof.
    const explanation = twoAngles ? [
      {...first, math: [first.math[0], String.raw`\theta\in\left\{\dfrac{\pi}{4},\dfrac{3\pi}{4}\right\}`]},
      question.deep[0]
    ] : [first];
    return {
      id: question.id,
      chapter: chapterOf(question),
      origin: 'textbook',
      concept: meta.concept || null,
      difficulty: question.difficulty || null,
      hint: meta.hint || null,
      stem: question.prompt,
      figure: question.figure?.placement === 'prompt' ? question.figure : null,
      ungraded,
      accepted: question.correct.map(key),
      options: question.options.map((option, index) => ({
        ...option,
        id: key(index + 1),
        feedback: question.correct.includes(index + 1)
          ? {
              en: 'Matches the verified derivation and governing condition for this question.',
              ta: 'இவ்வினாவுக்கான சரிபார்க்கப்பட்ட வருவிப்பு மற்றும் நிபந்தனையுடன் பொருந்துகிறது.'
            }
          : check
            ? {
                en: 'Does not satisfy the verified relation for this problem. ' + check.en,
                ta: 'இக்கணக்கின் சரிபார்க்கப்பட்ட தொடர்பை நிறைவு செய்யவில்லை. ' + check.ta
              }
            : null
      })),
      explanation,
      solution: twoAngles ? question.derivations[1] : ungraded ? [...question.quick, ...question.deep] : question.quick
    };
  }

  function bank(chapter) {
    const textbookQuestions = questions.filter(question => chapterOf(question) === chapter && question.options);
    return {
      items: [
        ...originalItems.filter(item => item.chapter === chapter),
        // Keep the complete exercise in source order, including the ungraded
        // conditional questions 1 and 19. Other exercises retain their exclusions.
        ...textbookQuestions.filter(question => question.exercise === '1.8' || !disputed(question)).map(textbookItem)
      ],
      exceptions: textbookQuestions.filter(disputed)
    };
  }

  function select(name, options, change) {
    const label = el('label', name);
    const control = el('select', '', 'infinity-control');
    for (const [value, caption] of options) {
      const option = el('option', caption);
      option.value = value;
      control.append(option);
    }
    control.onchange = change;
    label.append(control);
    return [label, control];
  }

  function sessionItems(items, limit) {
    if (limit === 'all') return items;
    const groups = new Map();
    for (const item of items) {
      const group = item.concept ?? 'textbook';
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(item);
    }
    const included = new Set();
    const size = Math.min(Number(limit), items.length);
    for (let index = 0; included.size < size; index++) {
      for (const queue of groups.values()) {
        if (queue[index]) included.add(queue[index].id);
        if (included.size === size) break;
      }
    }
    return items.filter(item => included.has(item.id));
  }

  function storeSession(key, state) {
    sessions.set(key, state);
    save(storageKey + ':' + key, JSON.stringify(state));
  }

  function restore(key, items) {
    if (sessions.has(key)) return sessions.get(key);
    const record = readSession(storageKey + ':' + key, items);
    sessions.set(key, record);
    return record;
  }

  function readSession(key, items) {
    try {
      const record = JSON.parse(read(key, 'null'));
      if (!record || !['learn', 'exam'].includes(record.mode) || !Array.isArray(record.ids) ||
          !record.ids.length || record.ids.length > items.size ||
          new Set(record.ids).size !== record.ids.length ||
          !Number.isInteger(record.index) || record.index < 0 || record.index >= record.ids.length ||
          typeof record.finished !== 'boolean' ||
          !record.selected || typeof record.selected !== 'object' || Array.isArray(record.selected) ||
          !record.checked || typeof record.checked !== 'object' || Array.isArray(record.checked)) return null;
      for (const id of record.ids) {
        const item = items.get(id);
        if (!item) return null;
        if (Object.hasOwn(record.selected, id) &&
            !item.options.some(option => option.id === record.selected[id])) return null;
        if (Object.hasOwn(record.checked, id) && (record.checked[id] !== true || !record.selected[id])) return null;
      }
      // V1 records used a positional cursor and could interleave textbook items.
      // Preserve membership, selections and checks, then display in bank order.
      const current = record.ids[record.index];
      const included = new Set(record.ids);
      record.ids = [...items.keys()].filter(id => included.has(id));
      record.index = record.ids.indexOf(current);
      record.flags = Object.fromEntries(record.ids.filter(id => record.flags?.[id] === true).map(id => [id, true]));
      return record;
    } catch {
      return null;
    }
  }

  function newSession(items, mode) {
    return {mode, ids: items.map(item => item.id), index: 0, selected: {}, checked: {}, flags: {}, finished: false};
  }

  function questionCount(count) {
    return T(count === 1 ? '1 question' : count + ' questions', count + ' வினாக்கள்');
  }

  function settings(chapter, targetConcept, items, key) {
    const form = el('form', '', 'study-setup');
    const any = T('All', 'அனைத்தும்');
    const chapterConcepts = journey(chapter).filter(entry => assessedConcepts.has(entry.id));
    const saved = preferences.get(key) ?? [];
    const modes = [
      ['learn', T('Learn', 'கற்றல்')], ['exam', T('Exam', 'தேர்வு')]
    ];
    let mode = modes.some(([value]) => value === saved[3]) ? saved[3] : 'learn';
    let limit = saved[4] ?? 'all';
    let starting = false;
    const [originLabel, origin] = select(T('Question source', 'வினா மூலம்'), [
      ['', any], ['original', T('Original practice', 'சுயமாக உருவாக்கிய பயிற்சி')], ['textbook', T('Textbook', 'பாடநூல்')]
    ], update);
    const [topicLabel, topic] = select(T('Concept', 'கருத்து'), [
      ['', any], ...chapterConcepts.map(entry => [entry.id, entry.title[lang]])
    ], update);
    const [difficultyLabel, difficulty] = select(T('Difficulty', 'கடினநிலை'), [
      ['', any], ...window.TriggleGrade12Question.levels.map(value => [value, window.TriggleGrade12Question.label(value, lang)])
    ], update);
    const filterValues = [origin, topic, difficulty];
    filterValues.forEach((control, i) => {
      if ([...control.options].some(option => option.value === saved[i])) control.value = saved[i];
    });
    const available = el('p', '', 'infinity-counter');
    const matrix = el('fieldset', '', 'study-matrix');
    const visibleChoices = el('div', '', 'study-setup-fallback');
    const selection = el('p', '', 'study-setup-selection');
    selection.setAttribute('role', 'status');
    const explanation = el('p', '', 'study-caption study-mode-description');
    const start = el('button', '', 'link practice-primary study-start');
    start.type = 'submit';
    const filters = el('details', '', 'practice-filters');
    const filterHeading = el('summary', '', 'study-filter-heading');
    const filterControls = el('div', '', 'infinity-form');
    if (!targetConcept) filterControls.append(originLabel, topicLabel);
    filterControls.append(difficultyLabel);
    const reset = button(T('Reset filters', 'வடிகட்டிகளை மீட்டமைக்க'), () => {
      filterValues.forEach(control => { control.value = ''; });
      update();
    });
    filters.append(filterHeading, filterControls, reset);
    filters.open = filterValues.some(control => control.value);

    function eligible() {
      return items.filter(item =>
        (!origin.value || (item.origin ?? 'original') === origin.value) &&
        (!topic.value || item.concept === topic.value) &&
        (!difficulty.value || window.TriggleGrade12Question.level(item.difficulty) === difficulty.value));
    }

    function radio(name, value, caption, accessibleName, action) {
      const label = el('label', '', 'study-choice');
      const input = el('input');
      input.type = 'radio';
      input.name = name;
      input.value = value;
      input.setAttribute('aria-label', accessibleName);
      input.onchange = action;
      label.append(input, el('span', caption, 'study-choice-text'));
      return label;
    }

    function selectionChanged() {
      const size = eligible().length;
      for (const input of form.querySelectorAll('.study-choice input')) {
        input.checked = input.value === ({combination: mode + ':' + limit, mode, length: limit})[input.name];
      }
      const count = limit === 'all' ? size : Number(limit);
      const modeName = modes.find(([value]) => value === mode)[1];
      selection.textContent = size ? modeName + ' · ' + questionCount(count) :
        T('No questions match these filters.', 'இந்த வடிகட்டிகளுக்குப் பொருந்தும் வினாக்கள் இல்லை.');
      explanation.textContent = size ? mode === 'learn'
        ? T('Feedback as you practise.', 'பயிற்சியின்போது பின்னூட்டம் கிடைக்கும்.')
        : T('Review answers after submission.', 'சமர்ப்பித்த பின் விடைகளை மீள்பார்க்கலாம்.') : '';
      start.textContent = (mode === 'learn' ? T('Start practice', 'பயிற்சியைத் தொடங்குக') :
        T('Start exam', 'தேர்வைத் தொடங்குக')) + (size ? ' · ' + count : '');
      start.disabled = !size;
      preferences.set(key, [...filterValues.map(control => control.value), mode, limit]);
    }

    function fieldset(caption) {
      const group = el('fieldset');
      group.append(el('legend', caption));
      return group;
    }

    function update() {
      const size = eligible().length;
      const lengths = size ? [...allowedLimits.filter(count => count < size).map(String), 'all'] : [];
      if (!lengths.includes(limit)) limit = 'all';
      const active = filterValues.filter(control => control.value).length;
      filterHeading.textContent = T('Filters', 'வடிகட்டிகள்') + (active ? ' (' + active + ')' : '');
      const filterIcon = Jade.glyph('filter');
      filterIcon.classList.add('study-filter-icon');
      filterIcon.setAttribute('aria-hidden', 'true');
      filterHeading.prepend(filterIcon);
      reset.disabled = !active;
      available.textContent = T(questionCount(size) + ' available', questionCount(size) + ' உள்ளன');
      if (chapter === 1 && !targetConcept && !active && originalItems.length) {
        const textbook = items.filter(item => item.origin === 'textbook').length;
        available.append(el('br'), T(textbook + ' textbook · ' + (size - textbook) + ' original',
          textbook + ' பாடநூல் வினாக்கள் · ' + (size - textbook) + ' சுயப் பயிற்சி வினாக்கள்'));
      }
      matrix.hidden = !size;
      visibleChoices.hidden = !size;
      const instruction = T('Choose a mode and question count', 'பயிற்சி முறையையும் வினா எண்ணிக்கையையும் தேர்க');
      const grid = el('div', '', 'study-matrix-grid');
      grid.style.setProperty('--study-columns', lengths.length);
      const values = el('div', '', 'study-matrix-values');
      const headings = el('div', '', 'study-matrix-headings');
      for (const value of lengths) {
        headings.append(el('span', value === 'all' ? any : value));
      }
      const labels = el('div', '', 'study-matrix-modes');
      const modeOptions = fieldset(T('Mode', 'பயிற்சி முறை'));
      const lengthOptions = fieldset(T('Question count', 'வினா எண்ணிக்கை'));
      const changeMode = value => { mode = value; selectionChanged(); };
      const changeLength = value => { limit = value; selectionChanged(); };
      for (const [value, caption] of modes) {
        labels.append(el('span', caption));
        modeOptions.append(radio('mode', value, caption, caption, () => changeMode(value)));
        for (const count of lengths) {
          const availableCount = count === 'all' ? size : Number(count);
          const label = caption + ' · ' + (count === 'all' ? any + ' · ' : '') + questionCount(availableCount);
          values.append(radio('combination', value + ':' + count, String(availableCount), label, () => {
            mode = value;
            limit = count;
            selectionChanged();
          }));
        }
      }
      for (const value of lengths) {
        const caption = value === 'all' ? any + ' · ' + size : value;
        lengthOptions.append(radio('length', value, caption, caption, () => changeLength(value)));
      }
      grid.append(headings, labels, values);
      matrix.replaceChildren(el('legend', instruction, 'visually-hidden'), grid);
      visibleChoices.replaceChildren(modeOptions, lengthOptions);
      selectionChanged();
    }

    const heading = el('div', '', 'study-setup-intro');
    heading.append(chapterMotif(chapter, true), available);
    form.append(heading, matrix, visibleChoices, selection, explanation, filters, start);
    form.onsubmit = event => {
      event.preventDefault();
      if (starting || !form.isConnected) return;
      const selected = sessionItems(eligible(), limit);
      if (!selected.length) return;
      starting = true;
      start.disabled = true;
      storeSession(key, newSession(selected, mode));
      refresh();
    };
    update();
    root.append(form);
  }

  function refresh() {
    render();
    const active = root.querySelector('.infinity-summary h2, .practice-questions .practice-question-number') ||
      root.querySelector('h1');
    if (active) {
      active.tabIndex = -1;
      active.focus();
    }
  }

  function setAndRefresh(key, state) {
    storeSession(key, state);
    refresh();
  }

  function isCorrect(item, choice) {
    return item.accepted ? item.accepted.includes(choice) : choice === item.correct;
  }

  function answerState(item, choice) {
    if (item.ungraded) return T('Ungraded', 'மதிப்பீட்டில் சேராது');
    if (!choice) return T('Unanswered', 'விடையளிக்கவில்லை');
    return isCorrect(item, choice) ? T('Correct', 'சரி') : T('Incorrect', 'தவறு');
  }

  function optionContent(item, option) {
    return item.origin === 'textbook' ? text(option) : math(option.math, isChapter9Integral(option.math));
  }

  function feedback(item, choice) {
    const answer = item.options.find(option => option.id === item.correct);
    const used = item.options.find(option => option.id === choice);
    const out = el('div', '', 'infinity-result');
    out.append(el('p', answerState(item, choice), 'visually-hidden'));
    if (!item.ungraded && !isCorrect(item, choice) && used?.feedback) out.append(text(used.feedback));
    if (item.origin === 'textbook') {
      out.append(...item.explanation.map(text));
    } else if (answer.feedback) {
      out.append(text(answer.feedback));
    }
    const disclosure = el('details', '', 'practice-reasoning');
    disclosure.append(el('summary', T('Worked reasoning', 'தீர்வுக்கான காரணம்')));
    whenOpened(disclosure, () => {
      const q = item.origin === 'textbook' && hasRasipuramDetail(item) &&
        questions.find(question => question.id === item.id);
      if (q && window.SocratesGrade12?.[q.id]) appendPracticeWorking(disclosure, q);
      else disclosure.append(...[item.solution].flat().map(text));
    });
    out.append(disclosure);
    if (item.origin === 'textbook') {
      out.append(link(T('Open textbook solution', 'பாடநூல் தீர்வைக் காண்க'), item.id));
    }
    if (item.concept && byAnyConcept.has(item.concept)) {
      out.append(link(T('Review concept', 'கருத்தை மீள்பார்க்க'), conceptHash(item.concept)));
    }
    return out;
  }

  function whenOpened(details, populate) {
    const onToggle = () => {
      if (!details.open) return;
      details.removeEventListener('toggle', onToggle);
      populate();
    };
    details.addEventListener('toggle', onToggle);
  }

  function optionStates(options, item, choice) {
    for (const label of options.children) {
      const radio = label.querySelector('input');
      radio.disabled = true;
      if (item.ungraded) continue;
      const correct = isCorrect(item, radio.value);
      if (!correct && radio.value !== choice) continue;
      label.classList.add(correct ? 'is-correct' : 'is-incorrect');
      const badge = el('span', '', 'option-state');
      const icon = el('span', correct ? '✓' : '×');
      icon.setAttribute('aria-hidden', 'true');
      badge.append(icon, document.createTextNode(correct ? T('Correct', 'சரி') : T('Incorrect', 'தவறு')));
      label.append(badge);
    }
  }

  function questionView(item, index, state, onSelect, onCheck) {
    const choice = state.selected[item.id];
    const fieldset = el('fieldset', '', 'infinity-fieldset');
    const legend = el('legend', '', 'infinity-question');
    const heading = el('span', state.finished ? T('Question ', 'வினா ') + (index + 1) :
      T('Question ' + (index + 1) + ' of ' + state.ids.length, state.ids.length + ' வினாக்களில் வினா ' + (index + 1)),
    'practice-question-number');
    heading.tabIndex = -1;
    if (state.finished) {
      legend.classList.add('visually-hidden');
      legend.append(heading);
    } else {
      legend.append(window.TriggleGrade12Question.heading(item.chapter, heading, item.difficulty, lang));
    }
    fieldset.append(legend);
    if (item.ungraded) fieldset.append(el('p', T(
      'Ungraded. The printed question needs an extra assumption.',
      'இவ்வினா மதிப்பீட்டில் சேராது. அச்சிட்ட வினாவுக்குக் கூடுதல் நிபந்தனை தேவை.'), 'study-caption'));
    const stem = el('div', '', 'practice-stem');
    stem.id = 'stem-' + item.id;
    stem.append(...[item.stem].flat().map(block => paragraph(block, {displayIntegrals: true,route:item.id})));
    fieldset.setAttribute('aria-describedby', stem.id);
    fieldset.append(stem);
    if (item.figure) {
      const figure = el('figure', '', 'question-figure');
      const image = el('img');
      image.src = releaseAsset(item.figure.src);
      image.alt = item.figure.alt[lang];
      image.loading = 'lazy';
      const caption = el('figcaption');
      caption.append(text(item.figure.caption));
      figure.append(image, caption);
      fieldset.append(figure);
    }
    const options = el('div', '', 'infinity-options');
    const check = onCheck && button(item.ungraded ? T('See reasoning', 'தீர்வைக் காண்க') :
      T('Check answer', 'விடையைச் சரிபார்க்க'), () => {
      if (state.checked[item.id] || !state.selected[item.id]) return;
      onCheck(item.id);
      reveal();
    });
    if (check) check.classList.add('practice-check', 'practice-primary');
    item.options.forEach((option, i) => {
      const label = el('label', '', 'infinity-option');
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'choice-' + item.id;
      radio.value = option.id;
      radio.checked = choice === option.id;
      radio.onchange = () => {
        if (check) check.disabled = false;
        onSelect(item.id, radio.value);
      };
      const content = el('span', '', 'option-content');
      const rendered = optionContent(item, option);
      // A textbook option can contain a display equation or prose blocks.
      if (item.origin === 'textbook') {
        rendered.classList.add('option-content');
        label.append(radio, el('span', '(' + (i + 1) + ')'), rendered);
      } else {
        content.append(rendered);
        label.append(radio, el('span', '(' + (i + 1) + ')'), content);
      }
      options.append(label);
    });
    fieldset.append(options);
    window.TriggleStudy?.fitChoices?.(options);
    const section = panel('', fieldset);
    section.classList.add('practice-question');
    section.dataset.questionId = item.id;
    const announcement = el('span', '', 'visually-hidden');
    if (!state.finished) {
      announcement.setAttribute('role', 'status');
      fieldset.append(announcement);
    }
    if (check) {
      if (item.hint) {
        const hint = el('details', '', 'practice-hint');
        const label = el('summary', T('Hint', 'குறிப்பு'));
        label.insertAdjacentHTML('afterbegin', window.TriggleGlyph.icon('hint'));
        hint.append(label);
        whenOpened(hint, () => hint.append(text(item.hint)));
        section.append(hint);
      }
      check.disabled = !choice;
      section.append(check);
    }

    function reveal() {
      const selected = state.selected[item.id];
      optionStates(options, item, selected);
      if (check) check.setAttribute('aria-disabled', 'true');
      announcement.textContent = answerState(item, selected);
      section.append(feedback(item, selected));
    }
    if (state.finished || (check && state.checked[item.id])) reveal();
    return section;
  }

  function practiceDialog(id, heading) {
    const dialog = el('dialog', '', 'practice-dialog');
    dialog.classList.add(id);
    const label = el('h2', heading);
    label.id = id + '-title';
    dialog.setAttribute('aria-labelledby', label.id);
    dialog.append(label);
    return dialog;
  }

  function statusTotals(state) {
    const total = state.ids.length;
    const answered = state.ids.filter(id => state.selected[id]).length;
    const flagged = state.ids.filter(id => state.flags[id]).length;
    return {total, answered, unanswered: total - answered, flagged};
  }

  function countsList(entries, className) {
    const list = el('dl', '', className);
    for (const [label, value, tone, symbol] of entries) {
      const row = el('div', '', tone);
      const term = el('dt', label);
      if (symbol) {
        const icon = el('span', symbol, 'practice-state-icon');
        icon.setAttribute('aria-hidden', 'true');
        term.prepend(icon);
      }
      row.append(term, el('dd', String(value)));
      list.append(row);
    }
    return list;
  }

  function practicePage(state, byId, key, chapter) {
    const saveSession = () => storeSession(key, state);
    const progress = el('p', '', 'infinity-counter');
    progress.setAttribute('role', 'status');
    const meter = el('progress', '', 'practice-meter');
    meter.max = state.ids.length;
    meter.setAttribute('aria-label', T('Answered questions', 'விடையளித்த வினாக்கள்'));

    const navigator = practiceDialog('practice-jump', T('Questions', 'வினாக்கள்'));
    const grid = el('div', '', 'practice-jump-links');
    const close = button(T('Close navigator', 'வினா பட்டியலை மூடுக'), () => navigator.close());
    const legend = el('p', T('✓ Answered · ○ Unanswered · ⚑ Review later · outlined current question',
      '✓ விடையளித்தவை · ○ விடையளிக்காதவை · ⚑ மீள்பார்வை · விளிம்புடன் தற்போதைய வினா'), 'study-caption');
    navigator.append(legend, grid, close);
    const jump = button(T('Questions', 'வினாக்கள்'), () => {
      populateNavigator();
      navigator.showModal();
      grid.children[state.index].focus();
    });
    jump.setAttribute('aria-haspopup', 'dialog');

    const confirmation = practiceDialog('practice-confirmation',
      state.mode === 'exam' ? T('End test?', 'தேர்வை முடிக்கலாமா?') : T('Finish practice?', 'பயிற்சியை முடிக்கலாமா?'));
    const end = button(T('Finish', 'முடிக்க'), openConfirmation);
    end.setAttribute('aria-haspopup', 'dialog');
    const position = el('span', '', 'study-practice-position');
    const header = el('div', '', 'study-practice-top');
    header.append(position, chapterMotif(chapter), end);
    const tools = el('div', '', 'practice-tools');
    tools.append(jump);
    const bar = el('div', '', 'practice-progress');
    bar.append(progress, tools);
    const toolbar = panel('', header, meter, bar);
    toolbar.classList.add('practice-toolbar');

    const list = el('div', '', 'practice-questions');
    const previous = button(T('Previous', 'முந்தையது'), () => moveTo(state.index - 1));
    const next = button(T('Next', 'அடுத்தது'), () => moveTo(state.index + 1));
    previous.prepend(Jade.glyph('previous'));
    next.append(Jade.glyph('next'));
    const navigation = el('nav', '', 'practice-navigation');
    navigation.setAttribute('aria-label', T('Question navigation', 'வினா வழிசெலுத்தல்'));
    const center = el('div', '', 'practice-rail-center');
    navigation.append(previous, center, next);
    root.append(toolbar, list, navigation, navigator, confirmation);
    showQuestion();

    function updateCount() {
      const {answered, total} = statusTotals(state);
      progress.textContent = T(answered + ' of ' + total + ' answered', total + ' வினாக்களில் ' + answered + ' விடையளித்தவை');
      meter.value = answered;
    }

    function showQuestion() {
      const id = state.ids[state.index];
      const question = questionView(byId.get(id), state.index, state, (itemId, value) => {
        state.selected[itemId] = value;
        saveSession();
        updateCount();
      }, state.mode === 'learn' ? itemId => {
        state.checked[itemId] = true;
        saveSession();
      } : null);
      const flag = button(T('Review later', 'பின்னர் மீள்பார்க்க'), () => {
        if (state.flags[id]) delete state.flags[id];
        else state.flags[id] = true;
        updateFlag();
        saveSession();
      });
      flag.classList.add('practice-flag');
      const flagIcon = el('span');
      flagIcon.setAttribute('aria-hidden', 'true');
      flag.prepend(flagIcon);
      function updateFlag() {
        const marked = Boolean(state.flags[id]);
        flag.setAttribute('aria-pressed', String(marked));
        flagIcon.textContent = marked ? '⚑ ' : '⚐ ';
      }
      updateFlag();
      const actions = el('div', '', 'study-question-actions');
      const hint = question.querySelector('.practice-hint');
      if (hint) actions.append(hint);
      actions.append(flag);
      question.querySelector('fieldset').after(actions);
      const check = question.querySelector('.practice-check');
      center.replaceChildren(...(check ? [check] : []));
      list.replaceChildren(question);
      position.textContent = String(state.index + 1).padStart(2, '0') + ' / ' + state.ids.length;
      position.setAttribute('aria-hidden', 'true');
      previous.disabled = state.index === 0;
      next.disabled = state.index === state.ids.length - 1;
      updateCount();
    }

    function moveTo(index) {
      if (index < 0 || index >= state.ids.length) return;
      state.index = index;
      saveSession();
      showQuestion();
      const heading = list.querySelector('.practice-question-number');
      heading.focus({preventScroll: true});
      toolbar.scrollIntoView({block: 'start'});
    }

    function populateNavigator() {
      grid.replaceChildren(...state.ids.map((id, index) => {
        const answered = Boolean(state.selected[id]);
        const flagged = Boolean(state.flags[id]);
        const current = index === state.index;
        const pageNumber = String(index + 1);
        const control = button(pageNumber, () => {
          navigator.close();
          moveTo(index);
        });
        if (current) control.setAttribute('aria-current', 'step');
        control.classList.toggle('is-answered', answered);
        control.classList.toggle('is-flagged', flagged);
        const icon = el('span', (answered ? '✓' : '○') + (flagged ? ' ⚑' : ''), 'practice-jump-state');
        icon.setAttribute('aria-hidden', 'true');
        control.append(icon);
        control.setAttribute('aria-label', T('Question ', 'வினா ') + pageNumber + ' · ' +
          (answered ? T('answered', 'விடையளிக்கப்பட்டது') : T('unanswered', 'விடையளிக்கவில்லை')) +
          (flagged ? T(' · marked for review', ' · மீள்பார்வைக்குக் குறிக்கப்பட்டது') : ''));
        return control;
      }));
    }

    function openConfirmation() {
      if (state.finished) return;
      const {total, answered, unanswered, flagged} = statusTotals(state);
      const counts = countsList([
        [T('Answered', 'விடையளித்தவை'), answered],
        [T('Unanswered', 'விடையளிக்காதவை'), unanswered],
        [T('Marked', 'குறித்தவை'), flagged]
      ], 'practice-confirmation-counts');
      const context = el('p', T('Chapter ', 'அத்தியாயம் ') + chapter + ' · ' + questionCount(total), 'study-caption');
      const emblem = el('div', '', 'study-pause-mark');
      emblem.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false">' +
        '<path d="M8 6h20L8 30h20Z" fill="#DCE6D6" stroke="#374E3C" stroke-linejoin="round"/>' +
        '<path d="M18 18l10 12H18Z" fill="#A2B69C"/></svg>';
      const message = el('p', !answered
        ? T('You have not attempted any questions. Continue to try a question, or end this session without answering.',
          'எந்த வினாவுக்கும் விடையளிக்கவில்லை. வினாக்களை முயலத் தொடரலாம் அல்லது விடையளிக்காமல் முடிக்கலாம்.')
        : unanswered
          ? T(unanswered === 1 ? '1 question is unanswered.' : unanswered + ' questions are unanswered.',
            unanswered + ' வினாக்களுக்கு விடையளிக்கவில்லை.')
          : T('All questions have been answered.', 'அனைத்து வினாக்களுக்கும் விடையளித்துள்ளீர்கள்.'));
      message.id = 'practice-confirmation-message';
      confirmation.setAttribute('aria-describedby', message.id);
      const keepGoing = button(state.mode === 'exam' ? T('Continue Test', 'தேர்வைத் தொடர்க') :
        T('Continue Practice', 'பயிற்சியைத் தொடர்க'), () => confirmation.close());
      keepGoing.autofocus = Boolean(unanswered);
      const submit = button(!answered ? T('End without answering', 'விடையளிக்காமல் முடிக்க') :
        state.mode === 'exam' ? T('Submit Test', 'தேர்வைச் சமர்ப்பிக்க') :
          T('Submit Practice', 'பயிற்சியைச் சமர்ப்பிக்க'), () => {
        if (state.finished) return;
        submit.disabled = true;
        state.finished = true;
        confirmation.close();
        setAndRefresh(key, state);
      });
      submit.autofocus = !unanswered;
      const primary = unanswered ? keepGoing : submit;
      primary.classList.add('practice-primary');
      const actions = el('div', '', 'infinity-actions');
      actions.append(...(unanswered ? [keepGoing, submit] : [submit, keepGoing]));
      confirmation.replaceChildren(confirmation.querySelector('h2'), emblem, context, counts, message, actions);
      confirmation.showModal();
      primary.focus();
    }
  }

  function rememberResult(key, state) {
    previousResults.set(key, state);
    save(storageKey + ':previous:' + key, JSON.stringify(state));
  }

  function openPrevious(key) {
    return button(T('Previous results', 'முந்தைய பயிற்சி முடிவுகள்'), () => {
      viewingPrevious = key;
      refresh();
    });
  }

  function scoreArcs(counts, total) {
    const namespace = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(namespace, 'svg');
    svg.setAttribute('viewBox', '0 0 120 120');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    let used = 0;
    for (const [index, count] of counts.entries()) {
      if (!count) continue;
      const segment = document.createElementNS(namespace, 'circle');
      segment.setAttribute('class', ['study-ring-correct', 'study-ring-incorrect', 'study-ring-unanswered'][index]);
      const fraction = count * 100 / total;
      const gap = count === total ? 0 : Math.min(.7, fraction / 3);
      const attributes = {cx: 60, cy: 60, r: 52, pathLength: 100, fill: 'none',
        'stroke-width': 8, 'stroke-dasharray': (fraction - gap) + ' ' + (100 - fraction + gap),
        'stroke-dashoffset': -used, transform: 'rotate(-90 60 60)'};
      for (const [name, value] of Object.entries(attributes)) segment.setAttribute(name, value);
      svg.append(segment);
      used += fraction;
    }
    return svg;
  }

  function summary(state, byId, key, chapter, archived) {
    const {ids, selected} = state;
    const results = ids.map((id, index) => {
      const item = byId.get(id);
      const choice = selected[id];
      const status = item.ungraded ? 'ungraded' : !choice ? 'unanswered' :
        isCorrect(item, choice) ? 'correct' : 'incorrect';
      return {item, index, choice, status};
    });
    const graded = results.filter(result => !result.item.ungraded);
    const total = graded.length;
    const ungraded = results.length - total;
    const answered = graded.filter(result => result.choice).length;
    const unanswered = total - answered;
    const correct = graded.filter(result => result.status === 'correct').length;
    const incorrect = answered - correct;
    const missed = graded.filter(result => result.status !== 'correct').map(result => result.item);
    const percent = (part, whole) => Number((100 * part / whole).toFixed(1)) + '%';
    const score = correct + ' / ' + total;
    const statusLabels = {
      correct: T('Correct', 'சரி'),
      incorrect: T('Incorrect', 'தவறு'),
      unanswered: T('Unanswered', 'விடை இல்லை')
    };
    const section = panel(T('Session results', 'பயிற்சி முடிவுகள்'));
    section.classList.add('infinity-summary');

    const dashboard = el('div', '', 'practice-dashboard');
    const ring = el('div', '', 'practice-score-ring');
    const face = el('div', '', 'practice-score-face');
    const caption = el('span', T('Score ' + score, 'மதிப்பெண் ' + score), 'visually-hidden');
    if (answered) {
      const display = el('div', '', 'study-score-display');
      display.setAttribute('aria-hidden', 'true');
      display.append(el('strong', String(correct)), el('span', T('out of ' + total, total + ' இல்')));
      face.append(display, caption);
    } else face.append(el('strong', T('Not attempted', 'முயலவில்லை')));
    ring.append(scoreArcs([correct, incorrect, unanswered], total), face);
    dashboard.append(ring, countsList([
      [statusLabels.correct, correct, 'practice-correct', '✓'],
      [statusLabels.incorrect, incorrect, 'practice-incorrect', '×'],
      [statusLabels.unanswered, unanswered, 'practice-unanswered', '○']
    ], 'practice-result-counts'));
    const accuracy = T('Attempted accuracy', 'விடையளித்த வினாக்களின் துல்லியம்');
    const attempted = answered
      ? accuracy + ' · ' + correct + ' / ' + answered + ' (' + percent(correct, answered) + ')'
      : accuracy + ' · ' + T('Not applicable', 'பொருந்தாது');
    const feedbackText = !answered && ungraded
      ? T('No scored questions attempted.', 'மதிப்பிடப்படும் வினாக்கள் எதையும் முயலவில்லை.')
      : !answered
      ? T('No questions attempted. Start a new practice when you’re ready.',
        'எந்த வினாவுக்கும் விடையளிக்கவில்லை. தயாரானதும் புதிய பயிற்சியைத் தொடங்கலாம்.')
      : !missed.length
        ? T('You answered every question correctly.', 'அனைத்து வினாக்களுக்கும் சரியாக விடையளித்துள்ளீர்கள்.')
        : !incorrect
          ? T('Every answer you gave was correct. Try the remaining questions when you’re ready.',
            'அளித்த விடைகள் அனைத்தும் சரி. தயாரானதும் மீதமுள்ள வினாக்களை முயலுங்கள்.')
          : T('Review your answers to see where to focus next.',
            'அடுத்து எதில் கவனம் செலுத்த வேண்டும் என்பதை அறிய உங்கள் விடைகளை மீள்பாருங்கள்.');
    section.append(dashboard, el('p', attempted, 'practice-accuracy'), el('p', feedbackText));

    if (ungraded) section.append(el('p', T(
      ungraded + ' ungraded. Only scored questions count towards accuracy.',
      ungraded + ' வினாக்கள் மதிப்பீட்டில் சேராது. மதிப்பிடப்பட்ட வினாக்களுக்கு மட்டுமே துல்லியம் கணக்கிடப்படும்.'
    ), 'study-caption'));
    const actions = el('div', '', 'infinity-actions practice-result-actions');
    if (archived) {
      const back = button(T('Back to current practice', 'தற்போதைய பயிற்சிக்குத் திரும்புக'), () => {
        viewingPrevious = null;
        refresh();
      });
      back.classList.add('practice-primary');
      actions.append(back);
    } else {
      if (answered && missed.length) {
        const retry = button(T('Retry missed questions', 'தவறிய வினாக்களை மீண்டும் முயல்க'), () => {
          rememberResult(key, state);
          setAndRefresh(key, newSession(missed, state.mode));
        });
        retry.classList.add('practice-primary');
        actions.append(retry);
      }
    }

    const review = el('details', '', 'practice-review');
    review.id = 'practice-answer-review';
    review.hidden = true;
    const reviewTitle = el('summary', T('Answer review', 'விடை மீள்பார்வை'));
    review.append(reviewTitle);
    const openReview = button(T('Review answers', 'விடைகளை மீள்பார்க்க'), () => {
      review.hidden = false;
      review.open = true;
      reviewTitle.focus();
    });
    openReview.setAttribute('aria-controls', review.id);
    actions.append(openReview);
    if (!archived) {
      const start = button(T('Start new practice', 'புதிய பயிற்சியைத் தொடங்குக'), () => {
        rememberResult(key, state);
        setAndRefresh(key, null);
      });
      if (!answered || !missed.length) {
        start.classList.add('practice-primary');
        actions.prepend(start);
      } else actions.append(start);
    }
    actions.append(link(T('Back to chapter', 'அத்தியாயத்திற்குத் திரும்புக'), 'chapter-' + chapter, 'link'));
    section.append(actions);

    const topics = el('details', '', 'practice-topics');
    topics.append(el('summary', T('Topic-wise analysis', 'தலைப்புவாரிப் பகுப்பாய்வு')));
    whenOpened(topics, () => {
      if (!answered) {
        topics.append(el('p', T('No attempted questions to analyse.', 'பகுப்பாய்வு செய்ய முயன்ற வினாக்கள் இல்லை.')));
        return;
      }
      const progress = new Map();
      for (const {item, status} of graded) {
        const id = item.concept ?? 'textbook';
        if (!progress.has(id)) progress.set(id, {correct: 0, incorrect: 0, unanswered: 0});
        progress.get(id)[status]++;
      }
      const rows = el('dl', '', 'practice-topic-rows');
      for (const [id, counts] of progress) {
        const target = byAnyConcept.get(id);
        const term = el('dt');
        term.append(target ? link(target.title[lang], conceptHash(id)) :
          document.createTextNode(T('Textbook questions', 'பாடநூல் வினாக்கள்')));
        const countsText = counts.correct + ' ' + statusLabels.correct + ' · ' +
          counts.incorrect + ' ' + statusLabels.incorrect + ' · ' + counts.unanswered + ' ' + statusLabels.unanswered;
        const label = counts.correct + counts.incorrect ? countsText :
          T('Not attempted', 'முயலவில்லை') + ' · ' + counts.unanswered + ' ' + statusLabels.unanswered;
        const row = el('div');
        row.append(term, el('dd', label));
        rows.append(row);
      }
      topics.append(rows);
    });
    section.append(topics, review);

    whenOpened(review, () => {
      const list = el('div', '', 'practice-review-list');
      const status = el('p', '', 'visually-hidden');
      status.setAttribute('role', 'status');
      const entries = results.map(({item, index, choice, status: result}) => {
        const detail = el('details', '', 'practice-review-item practice-' + result);
        detail.dataset.reviewId = item.id;
        detail.dataset.result = result;
        const summary = el('summary');
        const label = T('Question ', 'வினா ') + (index + 1);
        summary.append(window.TriggleGrade12Question.heading(item.chapter, label, item.difficulty, lang),
          ' · ' + answerState(item, choice));
        detail.append(summary);
        whenOpened(detail, () => detail.append(questionView(item, index, state)));
        list.append(detail);
        return detail;
      });
      const [label, filter] = select(T('Show answers', 'விடைகளைக் காண்க'), [
        ['all', T('All', 'அனைத்தும்') + ' (' + results.length + ')'],
        ...(ungraded ? [['ungraded', T('Ungraded', 'மதிப்பீட்டில் சேராதவை') + ' (' + ungraded + ')']] : []),
        ['incorrect', statusLabels.incorrect + ' (' + incorrect + ')'],
        ['unanswered', statusLabels.unanswered + ' (' + unanswered + ')'],
        ['correct', statusLabels.correct + ' (' + correct + ')']
      ], () => {
        const visible = entries.filter(detail => {
          detail.hidden = filter.value !== 'all' && detail.dataset.result !== filter.value;
          return !detail.hidden;
        }).length;
        status.textContent = questionCount(visible);
      });
      label.classList.add('practice-review-filter');
      review.append(label, status, list);
    });
    root.append(section);
  }

  function exceptions(items) {
    if (!items.length) return;
    const details = el('details');
    details.className = 'study-source-notes';
    details.append(el('summary', items[0].exercise === '1.8' ? T(
      items.length + ' textbook questions included without scoring',
      items.length + ' பாடநூல் வினாக்கள் மதிப்பீடின்றிச் சேர்க்கப்பட்டுள்ளன') : T(
      items.length + ' textbook questions excluded due to source discrepancies',
      'மூல முரண்பாட்டால் ' + items.length + ' பாடநூல் வினாக்கள் விலக்கப்பட்டுள்ளன')));
    const list = el('ul', '', 'infinity-review-list');
    for (const item of items) {
      const row = el('li');
      const questionLink = link('', item.id);
      questionLink.append(textbookQuestionHeading(item), ' · ' + T('Exercise ', 'பயிற்சி ') + item.exercise);
      row.append(questionLink);
      list.append(row);
    }
    details.append(list);
    root.append(details);
  }

  function practice(chapter, targetConcept) {
    const key = targetConcept?.id ?? String(chapter);
    const all = bank(chapter);
    const items = targetConcept ? all.items.filter(item => item.concept === targetConcept.id) : all.items;
    const byId = new Map(items.map(item => [item.id, item]));
    const heading = T('MCQ Practice', 'பலவுள் தெரிவுப் பயிற்சி');
    const state = restore(key, byId);
    const active = state && !state.finished && viewingPrevious !== key;
    root.dataset.study = active ? 'fold' : state || viewingPrevious === key ? 'balance' : 'matrix';
    const mode = active ? {label: T(state.mode === 'exam' ? 'Exam' : 'Learn',
      state.mode === 'exam' ? 'தேர்வு' : 'கற்றல்')} : null;
    root.append(crumbs(chapter, mode ?? (targetConcept ?
      {label: targetConcept.title[lang], hash: conceptHash(targetConcept.id)} : null)), el('h1', heading));
    if (active && targetConcept) root.append(link(targetConcept.title[lang], conceptHash(targetConcept.id), 'study-caption'));
    const previous = previousResults.get(key) ?? readSession(storageKey + ':previous:' + key, byId);
    if (viewingPrevious === key && previous?.finished) {
      summary(previous, byId, key, chapter, true);
      return;
    }
    if (!state) {
      if (!targetConcept) root.append(el('p', title(chapter), 'concept-subtitle'));
      const savedState = read(storageKey + ':' + key, 'null');
      if (savedState !== 'null') root.append(el('p', T(
        'The saved practice is unavailable. You can start a new session.',
        'சேமித்த பயிற்சி கிடைக்கவில்லை. புதிய பயிற்சியைத் தொடங்கலாம்.'), 'study-caption'));
      settings(chapter, targetConcept, items, key);
      if (!targetConcept) exceptions(all.exceptions);
    } else if (state.finished) {
      summary(state, byId, key, chapter, false);
    } else {
      practicePage(state, byId, key, chapter);
    }
    if (previous?.finished) {
      const history = el('div', '', 'infinity-actions study-history');
      history.append(openPrevious(key));
      root.append(history);
    }
  }

  function renderRoute(id) {
    if (!id.startsWith('practice/')) viewingPrevious = null;
    if (window.GoldLibrary?.accepts(id)) {
      GoldLibrary.render(id);
      return true;
    }
    if (window.ChapterOneLibrary?.accepts(id)) {
      ChapterOneLibrary.render(id);
      return true;
    }
    if (window.ChapterTwoLibrary?.accepts(id)) {
      ChapterTwoLibrary.render(id);
      return true;
    }
    if (id === 'labs' || id === 'complex-labs') {
      root.dataset.route = id;
      concepts(id === 'labs' ? 1 : 2);
      return true;
    }
    const lab = id.match(/^concepts-(\d{1,2})$/);
    if (lab && lessons.some(entry => entry.chapter === Number(lab[1]))) {
      concepts(Number(lab[1]));
      return true;
    }
    if (id.startsWith('concept/')) {
      const lesson = byConcept.get(id.slice(8));
      if (!lesson) return false;
      concept(lesson);
      return true;
    }
    if (id.startsWith('practice/')) {
      let key = id.slice(9);
      if (/^workshop\/([0-8])$/.test(key)) key = 'lab-' + key.split('/')[1];
      const targetConcept = byAnyConcept.get(key);
      const chapter = targetConcept?.chapter ?? (/^\d{1,2}$/.test(key) ? Number(key) : 0);
      if (chapter < 1 || chapter > 12 || (targetConcept && !assessedConcepts.has(key))) return false;
      practice(chapter, targetConcept);
      return true;
    }
    return false;
  }

  return {chapterLinks, journey, routeEnhance, render: renderRoute};
})();
