/* Grade 9 Trigonometry. Registered 2025 English and Tamil source locators. */
(() => {
  'use strict';
  const grade = window.TRIGGLE_CLASSES[9];
  const englishBook = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const prompts = {
    'c9-exercise-6-1-q5': {
      en: 'If cos A = [[2x|1 + x²]], then find the values of sin A and tan A in terms of x.',
      ta: 'cos A = [[2x|1 + x²]] எனில், sin A மற்றும் tan A இன் மதிப்புகளை x இல் காண்க.'
    },
    'c9-exercise-6-1-q6': {
      en: 'If sin θ = [[a|√(a² + b²)]], then show that b sin θ = a cos θ.',
      ta: 'sin θ = [[a|√(a² + b²)]] எனில், b sin θ = a cos θ என நிறுவுக.'
    },
    'c9-exercise-6-1-q9': {
      en: 'From the given figure, prove that θ + φ = 90°. Also prove that there are two other right angled triangles. Find sin α, cos β and tan φ.',
      ta: 'கொடுக்கப்பட்டுள்ள படத்தில் θ + φ = 90° என மெய்ப்பிக்க. இப்படத்தில் மேலும் இரு செங்கோண முக்கோணங்கள் உள்ளன என்பதை மெய்ப்பித்து, sin α, cos β மற்றும் tan φ ஆகியவற்றின் மதிப்புகளையும் காண்க.'
    }
  };
  const conditionId = 'c9-exercise-6-1-q6';
  const equality = {
    latex: String.raw`b\sin\theta=a\cos\theta`,
    fallback: 'b sin θ = a cos θ',
    display: false
  };
  const conditionalAnswer = {
    en: ['For positive side lengths, ',equality,'. The printed equation alone does not ensure equality.'],
    ta: ['நேர்மப் பக்க நீளங்களுக்கு ',equality,'. கொடுக்கப்பட்ட சமன்பாடு மட்டும் சமத்துவத்தை உறுதி செய்யாது.']
  };
  const answerText = parts => parts.map(part => part.fallback ?? part).join('');
  const counterexample = {
    en: 'The proof uses a and b as positive lengths. The printed equation also allows b to be negative if a and b are treated as signed numbers. Take a = 3 and b = −4. For the acute angle with sine 3/5, the cosine is 4/5, so the two products have opposite signs.',
    ta: 'நிறுவலில் a, b ஆகியவை நேர்ம நீளங்கள். a, b ஆகியவற்றைக் குறியுள்ள எண்களாக எடுத்தால், கொடுக்கப்பட்ட சமன்பாட்டில் b எதிர்மமாகவும் இருக்கலாம். a = 3, b = −4 என்க. சைன் 3/5 உள்ள குறுங்கோணத்தின் கொசைன் 4/5. எனவே இரு பெருக்கற்பலன்களும் எதிரெதிர்க் குறிகளைக் கொண்டவை.',
    eq: 'b sin θ = −12/5 ≠ 12/5 = a cos θ',
    math: {latex:String.raw`b\sin\theta=-\dfrac{12}{5}\neq\dfrac{12}{5}=a\cos\theta`,fallback:'b sin θ = −12/5 ≠ 12/5 = a cos θ',display:true}
  };
  grade.items = grade.items.map(item => {
    if (!/^c9-exercise-6-[123]-q/.test(item.id) || item.id === 'c9-exercise-6-1-q2') return item;
    const question = Number(item.id.match(/-q(\d+)/)?.[1]);
    const laterTamilPage = question >= 3 || /-q2-(ii|iii)$/.test(item.id);
    const pages = {
      '6.1': [question === 10 ? 234 : 233, question >= 8 ? 248 : 247],
      '6.2': [238,laterTamilPage ? 253 : 252],
      '6.3': [241,255]
    }[item.exercise];
    const [enPage,taPage] = pages;
    const source = {
      source: englishBook,
      page: enPage,
      reference: `TN SCERT Grade 9 Mathematics, revised 2025. Exercise ${item.exercise}. English PDF p.${enPage} (printed p.${enPage-6}), Tamil PDF p.${taPage} (printed p.${taPage-6}).`
    };
    const questionText = prompts[item.id];
    const worked = item.id === conditionId ? {
      steps: [...item.steps,counterexample],
      answer: answerText(conditionalAnswer.en),
      answerTa: answerText(conditionalAnswer.ta),
      answerMath: conditionalAnswer
    } : {};
    return {...item,...source,...(questionText ? {q:questionText} : {}),...worked};
  });

  const chapter = window.TRIGGLE_CURRICULUM.grades.find(g => g.grade === 9).chapters.find(c => c.number === 6);
  const both = (en, ta) => ({en, ta});
  const tex = String.raw;
  const math = (fallback, latex, display = false) => ({fallback, latex, display});
  const step = (en, ta, eq, latex) => ({en, ta, eq, math: math(eq, latex, true)});
  const literal = parts => parts.map(part => part.fallback ?? part).join('');
  function clarify(number, title, questionMath, hint, steps, answer) {
    const id = 'c9-exercise-6-5-q' + number;
    grade.items.push({
      id, classNum: 9, chapter: '6', exercise: '6.5', kind: 'textbook', topic: chapter.title, title,
      label: both('Exercise 6.5 · Q' + number, 'பயிற்சி 6.5 · வினா ' + number),
      q: both(literal(questionMath.en), literal(questionMath.ta)), questionMath, hint, steps, answer,
      edition: '2025', notationSource: 'authored', translationReview: 'pending', source: englishBook, page: 246,
      reference: 'TN SCERT Grade 9 Mathematics, revised 2025. English printed p. 240 / PDF p. 246. Tamil printed p. 254 / PDF p. 260.',
      sourceFidelity: {status: 'page-visual-checked', sourcePdfPage: {en: 246, ta: 260}}
    });
    (chapter.textbookQuestionIds ||= []).push(id);
  }

  const doubleSine = math('2 sin 2θ = √3', tex`2\sin 2\theta=\sqrt3`);
  const angleChoices = '\n(1) 90°     (2) 30°     (3) 45°     (4) 60°';
  clarify(5, both('Two listed angles satisfy the equation', 'பட்டியலில் உள்ள இரு கோணங்கள் சமன்பாட்டைப் பூர்த்தி செய்கின்றன'),
    both(['5. If ', doubleSine, ', then the value of θ is', angleChoices],
      ['5. ', doubleSine, ' எனில், θ இன் மதிப்பு', angleChoices]),
    both('Double each listed angle before comparing its sine.', 'பட்டியலிலுள்ள ஒவ்வொரு கோணத்தையும் இரட்டிப்பாக்கிப் பின் அதன் சைன் மதிப்பை ஒப்பிடுக.'),
    [
      step('Divide by 2. The sine values at 60° and 120° are equal because those angles are supplementary.',
        '2-ஆல் வகுக்கவும். 60°, 120° ஆகிய கோணங்களின் கூடுதல் 180° என்பதால் அவற்றின் சைன் மதிப்புகள் சமம்.',
        'sin(2θ) = √3/2; sin 60° = sin 120° = √3/2',
        tex`\begin{aligned}\sin(2\theta)&=\dfrac{\sqrt3}{2}\\\sin60^\circ&=\sin120^\circ=\dfrac{\sqrt3}{2}\end{aligned}`),
      step('Halving the two angles gives 30° and 60°. The other choices double to 180° and 90°, whose sines are 0 and 1.',
        'இரு கோணங்களையும் பாதியாக்கினால் 30°, 60° கிடைக்கும். மற்ற தேர்வுகளை இரட்டிப்பாக்கினால் 180°, 90° கிடைக்கும். அவற்றின் சைன் மதிப்புகள் முறையே 0, 1.',
        'θ = 30° or 60°', tex`\theta=30^\circ\quad\text{or}\quad 60^\circ`),
      step('Restricting 2θ to an acute angle would make the key’s 30° the only listed solution. The printed question gives no such restriction.',
        '2θ குறுங்கோணம் என்ற நிபந்தனை இருந்தால் விடைக்குறிப்பிலுள்ள 30° மட்டுமே பொருந்தும். அச்சிட்ட வினாவில் இந்த நிபந்தனை தரப்படவில்லை.',
        '0° < 2θ < 90°', tex`0^\circ<2\theta<90^\circ`)
    ],
    both('Both (2) 30° and (4) 60° satisfy the equation. Both textbooks’ answer keys list (2) only.',
      '(2) 30°, (4) 60° இரண்டும் சமன்பாட்டைப் பூர்த்தி செய்கின்றன. இரு பாடநூல்களின் விடைக்குறிப்புகளிலும் (2) மட்டுமே கொடுக்கப்பட்டுள்ளது.'));

  const expression = math('3 sin 70° sec 20° + 2 sin 49° sec 51°',
    tex`\begin{aligned}&3\sin70^\circ\sec20^\circ\\&\quad+2\sin49^\circ\sec51^\circ\end{aligned}`, true);
  const valueChoices = '\n(1) 2     (2) 3     (3) 5     (4) 6';
  clarify(6, both('Check the printed angles', 'அச்சிடப்பட்ட கோணங்களைச் சரிபார்த்தல்'),
    both(['6. The value of ', expression, ' is', valueChoices],
      ['6. ', expression, ' இன் மதிப்பு', valueChoices]),
    both('Write each secant as the reciprocal of a cosine. Check which angles are complementary.',
      'ஒவ்வொரு செகண்டையும் கோசைனின் தலைகீழியாக எழுதுக. எந்தக் கோணங்களின் கூடுதல் 90° என்று சரிபார்க்கவும்.'),
    [
      step('The first pair of angles sums to 90°, so the first product equals 3. For the second pair, the complement of 51° is 39°.',
        'முதல் இரு கோணங்களின் கூடுதல் 90°. எனவே முதல் பெருக்கல் 3. இரண்டாவது பெருக்கலில் 51°-ன் நிரப்புக் கோணம் 39°.',
        '3 sin 70° sec 20° = 3; cos 51° = sin 39°',
        tex`\begin{aligned}3\sin70^\circ\sec20^\circ&=3\\\cos51^\circ&=\sin39^\circ\end{aligned}`),
      step('The sine increases on the acute-angle interval, so the remaining ratio is strictly greater than 1. Evaluating it in degrees puts the total between 5 and 6.',
        'குறுங்கோண இடைவெளியில் கோணம் அதிகரிக்கும்போது சைன் மதிப்பு அதிகரிக்கும். எனவே மீதமுள்ள விகிதம் 1-ஐ விடப் பெரியது. பாகை முறையில் கணக்கிட்டால் மொத்த மதிப்பு 5-க்கும் 6-க்கும் இடையில் உள்ளது.',
        '3 + 2 sin 49°/sin 39° ≈ 5.3985',
        tex`3+2\dfrac{\sin49^\circ}{\sin39^\circ}\approx5.3985`)
    ],
    both('The printed expression is approximately 5.3985. None of the choices is exact. Both textbooks’ answer keys give (3) 5.',
      'அச்சிட்ட கோவையின் மதிப்பு தோராயமாக 5.3985. எந்தத் தேர்வும் சரியான மதிப்பைக் கொடுக்கவில்லை. இரு பாடநூல்களின் விடைக்குறிப்புகளிலும் (3) 5 என உள்ளது.'));
})();
