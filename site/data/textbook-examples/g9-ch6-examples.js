/* Class 9 · Chapter 6 · Trigonometry: TN SCERT 2025 Worked Examples 6.1–6.16.
 * Project EUCLID IX V1.0 — bilingual (EN + TA) authored solutions with strict KaTeX math notation,
 * Quick Solution Plan, Understand Deeply insight, and independent difficulty metadata.
 * Tamil wording is marked translationReview: "pending" pending independent editorial review.
 */
(() => {
  'use strict';

  const grade = window.TRIGGLE_CLASSES && window.TRIGGLE_CLASSES[9];
  const chapter = window.TRIGGLE_CURRICULUM && window.TRIGGLE_CURRICULUM.grades &&
    window.TRIGGLE_CURRICULUM.grades.find((g) => g.grade === 9) &&
    window.TRIGGLE_CURRICULUM.grades
      .find((g) => g.grade === 9)
      .chapters.find((c) => String(c.number) === '6');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const TOPIC = { en: 'Trigonometry', ta: 'முக்கோணவியல்' };

  const step = (en, ta, eq, latex, mathTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (mathTa) out.mathTa = mathTa;
    return out;
  };

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const formula = (latex, fallback, display = true) => ({ latex, fallback, display });
  const promptWithParts = (en, ta, ...parts) => ({ en: [en, ...parts], ta: [ta, ...parts] });

  const examples = [
    // Example 6.1
    {
      n: 1,
      ref: makeRef(224, 230, 238, 244),
      title: { en: 'Computing sin θ, cos θ, and tan θ from a Right Triangle', ta: 'செங்கோண முக்கோணத்திலிருந்து sin θ, cos θ, tan θ காணுதல்' },
      q: {
        en: 'For the measures in the figure (right triangle PQR right-angled at P, PQ = 12, PR = 35, QR = 37, ∠Q = θ), compute sine, cosine and tangent ratios of the angle θ.',
        ta: 'படத்தில் உள்ள அளவுகளுக்கு (P-இல் செங்கோணம் கொண்ட △PQR, PQ = 12, PR = 35, QR = 37, ∠Q = θ), θ கோணத்தின் சைன், கொசைன் மற்றும் டேன்ஜென்ட் விகிதங்களைக் காண்க.'
      },
      diagram: { kind: 'triangle', example: '6.1' },
      difficulty: { level: 'easy', basis: 'Identifying opposite (35), adjacent (12), and hypotenuse (37) relative to θ.' },
      steps: [
        step(
          'Quick Solution Plan: Identify Opposite = PR = 35, Adjacent = PQ = 12, and Hypotenuse = QR = 37 relative to θ, then apply sin = Opp/Hyp, cos = Adj/Hyp, tan = Opp/Adj.',
          'விரைவுத் தீர்வு: கோணம் θ-க்கு எதிர்ப் பக்கம் PR = 35, அடுத்துள்ள பக்கம் PQ = 12, கர்ணம் QR = 37 எனக் கொண்டு விகிதங்களைக் காண்க.',
          'Opp = 35, Adj = 12, Hyp = 37',
          '\\text{Opposite} = PR = 35, \\quad \\text{Adjacent} = PQ = 12, \\quad \\text{Hypotenuse} = QR = 37'
        ),
        step(
          'Compute the three primary trigonometric ratios as fractions.',
          'மூன்று அடிப்படை முக்கோணவியல் விகிதங்களைப் பின்னங்களாகக் காண்க.',
          'sin θ = 35/37, cos θ = 12/37, tan θ = 35/12',
          '\\begin{aligned} \\sin\\theta &= \\dfrac{PR}{QR} = \\dfrac{35}{37} \\\\ \\cos\\theta &= \\dfrac{PQ}{QR} = \\dfrac{12}{37} \\\\ \\tan\\theta &= \\dfrac{PR}{PQ} = \\dfrac{35}{12} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice 12² + 35² = 144 + 1225 = 1369 = 37², confirming △PQR is a valid right triangle.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 12² + 35² = 144 + 1225 = 1369 = 37² என்பதால் △PQR ஒரு சரியான செங்கோண முக்கோணமாகும்.',
          'sin θ = 35/37, cos θ = 12/37, tan θ = 35/12',
          '\\sin\\theta = \\dfrac{35}{37}, \\quad \\cos\\theta = \\dfrac{12}{37}, \\quad \\tan\\theta = \\dfrac{35}{12}'
        )
      ],
      answer: 'sin θ = 35/37, cos θ = 12/37, tan θ = 35/12.',
      answerTa: 'sin θ = 35/37, cos θ = 12/37, tan θ = 35/12.',
      answerLatex: '\\sin\\theta = \\dfrac{35}{37}, \\qquad \\cos\\theta = \\dfrac{12}{37}, \\qquad \\tan\\theta = \\dfrac{35}{12}'
    },

    // Example 6.2
    {
      n: 2,
      ref: makeRef(225, 231, 239, 245),
      title: { en: 'Finding All Six Trigonometric Ratios', ta: 'ஆறு முக்கோணவியல் விகிதங்களையும் காணுதல்' },
      q: {
        en: 'Find the six trigonometric ratios of the angle θ using the given diagram (right triangle ABC right-angled at A, AC = 7, BC = 25, ∠B = θ).',
        ta: 'கொடுக்கப்பட்ட படத்திலிருந்து (A-இல் செங்கோணம் கொண்ட △ABC, AC = 7, BC = 25, ∠B = θ) கோணம் θ-இன் ஆறு முக்கோணவியல் விகிதங்களையும் காண்க.'
      },
      diagram: { kind: 'triangle', example: '6.2' },
      difficulty: { level: 'easy', basis: 'Using Pythagoras’ theorem to find AB = 24, then writing all six ratios.' },
      steps: [
        step(
          'Quick Solution Plan: First find the missing adjacent side AB using Pythagoras’ theorem (AB = √(25² − 7²) = 24), then write sin, cos, tan and their reciprocals cosec, sec, cot.',
          'விரைவுத் தீர்வு: பிதாகரஸ் தேற்றம் மூலம் AB = √(25² − 7²) = 24 எனக் கண்டு, ஆறு முக்கோணவியல் விகிதங்களையும் எழுதுக.',
          'AB = √(25² − 7²) = √576 = 24',
          'AB = \\sqrt{BC^2 - AC^2} = \\sqrt{25^2 - 7^2} = \\sqrt{625 - 49} = \\sqrt{576} = 24'
        ),
        step(
          'Write sin θ, cos θ, tan θ and their reciprocals cosec θ, sec θ, cot θ.',
          'sin θ, cos θ, tan θ மற்றும் அவற்றின் தலைகீழிகள் cosec θ, sec θ, cot θ ஆகியவற்றை எழுதுக.',
          'sin θ = 7/25, cos θ = 24/25, tan θ = 7/24; cosec θ = 25/7, sec θ = 25/24, cot θ = 24/7',
          '\\begin{aligned} \\sin\\theta &= \\dfrac{7}{25}, & \\cos\\theta &= \\dfrac{24}{25}, & \\tan\\theta &= \\dfrac{7}{24} \\\\ \\operatorname{cosec}\\theta &= \\dfrac{25}{7}, & \\sec\\theta &= \\dfrac{25}{24}, & \\cot\\theta &= \\dfrac{24}{7} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Once sin, cos, tan are known, cosec, sec, cot follow immediately by flipping each fraction.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — sin, cos, tan தெரிந்தவுடன் அவற்றின் தொகுதி-பகுதியை இடமாற்றினால் cosec, sec, cot கிடைக்கும்.',
          '7/25, 24/25, 7/24, 25/7, 25/24, 24/7',
          '\\sin\\theta=\\dfrac{7}{25},\\ \\cos\\theta=\\dfrac{24}{25},\\ \\tan\\theta=\\dfrac{7}{24},\\ \\operatorname{cosec}\\theta=\\dfrac{25}{7},\\ \\sec\\theta=\\dfrac{25}{24},\\ \\cot\\theta=\\dfrac{24}{7}'
        )
      ],
      answer: 'sin θ = 7/25, cos θ = 24/25, tan θ = 7/24, cosec θ = 25/7, sec θ = 25/24, cot θ = 24/7.',
      answerTa: 'sin θ = 7/25, cos θ = 24/25, tan θ = 7/24, cosec θ = 25/7, sec θ = 25/24, cot θ = 24/7.',
      answerLatex: '\\sin\\theta=\\dfrac{7}{25},\\ \\cos\\theta=\\dfrac{24}{25},\\ \\tan\\theta=\\dfrac{7}{24},\\ \\operatorname{cosec}\\theta=\\dfrac{25}{7},\\ \\sec\\theta=\\dfrac{25}{24},\\ \\cot\\theta=\\dfrac{24}{7}'
    },

    // Example 6.3
    {
      n: 3,
      ref: makeRef(226, 232, 240, 246),
      title: { en: 'Finding All Other Trigonometric Ratios from tan A = 2/3', ta: 'tan A = 2/3 எனில் மற்ற அனைத்து விகிதங்களும் காணுதல்' },
      q: {
        en: 'If tan A = 2/3, then find all the other trigonometric ratios.',
        ta: 'tan A = 2/3 எனில், மற்ற அனைத்து முக்கோணவியல் விகிதங்களையும் காண்க.'
      },
      questionMath: {
        en: ['If ', formula("\\tan A=\\frac{2}{3}", "tan A = 2/3", false), ', then find all the other trigonometric ratios.'],
        ta: [formula("\\tan A=\\frac{2}{3}", "tan A = 2/3", false), ' எனில், மற்ற அனைத்து முக்கோணவியல் விகிதங்களையும் காண்க.']
      },
      diagram: { kind: 'triangle', example: '6.3' },
      difficulty: { level: 'easy', basis: 'Using Opposite = 2, Adjacent = 3 to find Hypotenuse = √13.' },
      steps: [
        step(
          'Quick Solution Plan: Set Opposite BC = 2 and Adjacent AB = 3 in right △ABC, find Hypotenuse AC = √(3² + 2²) = √13, and write the remaining five ratios.',
          'விரைவுத் தீர்வு: எதிர்ப் பக்கம் BC = 2, அடுத்துள்ள பக்கம் AB = 3 எனக் கொண்டு கர்ணம் AC = √(3² + 2²) = √13 கண்டு மற்ற ஐந்து விகிதங்களை எழுதுக.',
          'AC = √(3² + 2²) = √13',
          '\\tan A = \\dfrac{2}{3} \\implies AC = \\sqrt{3^2 + 2^2} = \\sqrt{13}'
        ),
        step(
          'Write sin A, cos A, cosec A, sec A, and cot A.',
          'sin A, cos A, cosec A, sec A மற்றும் cot A ஆகியவற்றை எழுதுக.',
          'sin A = 2/√13, cos A = 3/√13, cosec A = √13/2, sec A = √13/3, cot A = 3/2',
          '\\begin{aligned} \\sin A &= \\dfrac{2}{\\sqrt{13}}, & \\cos A &= \\dfrac{3}{\\sqrt{13}}, & \\cot A &= \\dfrac{3}{2} \\\\ \\operatorname{cosec} A &= \\dfrac{\\sqrt{13}}{2}, & \\sec A &= \\dfrac{\\sqrt{13}}{3} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Ratios depend only on the angle A, not the triangle size (scaling 2, 3, √13 by any k > 0 cancels out in every ratio).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முக்கோணவியல் விகிதங்கள் பக்கங்களின் விகிதத்தை மட்டுமே சார்ந்திருப்பதால் முக்கோணத்தின் அளவு மாறினாலும் விகிதங்கள் மாறாது.',
          'sin A = 2/√13, cos A = 3/√13, cosec A = √13/2, sec A = √13/3, cot A = 3/2',
          '\\sin A=\\dfrac{2}{\\sqrt{13}},\\ \\cos A=\\dfrac{3}{\\sqrt{13}},\\ \\operatorname{cosec} A=\\dfrac{\\sqrt{13}}{2},\\ \\sec A=\\dfrac{\\sqrt{13}}{3},\\ \\cot A=\\dfrac{3}{2}'
        )
      ],
      answer: 'sin A = 2/√13, cos A = 3/√13, cosec A = √13/2, sec A = √13/3, cot A = 3/2.',
      answerTa: 'sin A = 2/√13, cos A = 3/√13, cosec A = √13/2, sec A = √13/3, cot A = 3/2.',
      answerLatex: '\\sin A=\\dfrac{2}{\\sqrt{13}},\\ \\cos A=\\dfrac{3}{\\sqrt{13}},\\ \\operatorname{cosec} A=\\dfrac{\\sqrt{13}}{2},\\ \\sec A=\\dfrac{\\sqrt{13}}{3},\\ \\cot A=\\dfrac{3}{2}'
    },

    // Example 6.4
    {
      n: 4,
      ref: makeRef(226, 232, 240, 246),
      title: { en: 'Proving a Trigonometric Identity from sec θ = 13/5', ta: 'sec θ = 13/5 எனில் முக்கோணவியல் கோவையின் மதிப்பை நிறுவுதல்' },
      q: {
        en: 'If sec θ = 13/5, then show that (2 sin θ − 3 cos θ) / (4 sin θ − 9 cos θ) = 3.',
        ta: 'sec θ = 13/5 எனில், (2 sin θ − 3 cos θ) / (4 sin θ − 9 cos θ) = 3 எனக் காட்டுக.'
      },
      questionMath: {
        en: ['If ', formula("\\sec\\theta=\\frac{13}{5}", "sec θ = 13/5", false), ', then show that ', formula("\\dfrac{2\\sin\\theta-3\\cos\\theta}{4\\sin\\theta-9\\cos\\theta}=3", "(2 sin θ − 3 cos θ) / (4 sin θ − 9 cos θ) = 3"), '.'],
        ta: [formula("\\sec\\theta=\\frac{13}{5}", "sec θ = 13/5", false), ' எனில், ', formula("\\dfrac{2\\sin\\theta-3\\cos\\theta}{4\\sin\\theta-9\\cos\\theta}=3", "(2 sin θ − 3 cos θ) / (4 sin θ − 9 cos θ) = 3"), ' எனக் காட்டுக.']
      },
      diagram: { kind: 'triangle', example: '6.4' },
      difficulty: { level: 'medium', basis: 'Finding sin θ = 12/13 and cos θ = 5/13 and simplifying the rational expression.' },
      steps: [
        step(
          'Quick Solution Plan: The textbook uses θ as an acute angle in a right triangle. Choose a hypotenuse of 13 and an adjacent side of 5. Use Pythagoras to find the opposite side and substitute the resulting ratios.',
          'விரைவுத் தீர்வு: பாடநூலில் θ ஒரு செங்கோண முக்கோணத்தின் குறுங்கோணம். கர்ணத்தின் நீளம் 13 எனவும் அடுத்துள்ள பக்கத்தின் நீளம் 5 எனவும் கொள்க. பித்தகோரஸ் தேற்றத்தால் எதிர்ப்பக்கத்தைக் கண்டு, விகிதங்களை இடப்பக்கத்தில் பிரதியிடுக.',
          'sin θ = 12/13, cos θ = 5/13',
          '\\begin{aligned} AC &= \\sqrt{13^2-5^2}=12 \\\\ \\sin\\theta &= \\dfrac{12}{13},\\quad \\cos\\theta = \\dfrac{5}{13} \\end{aligned}'
        ),
        step(
          'Multiply both the numerator and denominator by 13. The denominator becomes 3, so the division is defined.',
          'தொகுதியையும் பகுதியையும் 13 ஆல் பெருக்குக. பகுதி 3 ஆகும். எனவே வகுத்தல் வரையறுக்கப்பட்டுள்ளது.',
          'LHS = (9/13) / (3/13) = 9/3 = 3 = RHS',
          '\\begin{aligned} \\dfrac{2\\sin\\theta-3\\cos\\theta}{4\\sin\\theta-9\\cos\\theta} &= \\dfrac{2(12)-3(5)}{4(12)-9(5)} \\\\ &= \\dfrac{24-15}{48-45} \\\\ &= \\dfrac{9}{3}=3 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice the common denominator 13 cancels immediately between numerator and denominator.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தொகுதி மற்றும் பகுதி இரண்டிலும் உள்ள பொதுப் பகுதி 13 உடனடியாக நீங்கிவிடுகிறது.',
          'Shown = 3',
          '\\dfrac{2\\sin\\theta - 3\\cos\\theta}{4\\sin\\theta - 9\\cos\\theta} = 3'
        )
      ],
      answer: 'Shown: LHS = 9/3 = 3 = RHS.',
      answerTa: 'காட்டப்பட்டது: இடப்பக்கம் = 9/3 = 3 = வலப்பக்கம்.',
      answerLatex: '\\dfrac{2\\sin\\theta - 3\\cos\\theta}{4\\sin\\theta - 9\\cos\\theta} = 3'
    },

    // Example 6.5
    {
      n: 5,
      ref: makeRef(231, 237, 245, 251),
      title: { en: 'Evaluating Standard Angle Expressions', ta: 'திட்டக் கோணங்களின் முக்கோணவியல் மதிப்புகளைக் காணுதல்' },
      q: {
        en: 'Evaluate: (i) sin 30° + cos 30° (ii) tan 60° · cot 60° (iii) (tan 45° + tan 30°) / tan 60° (iv) sin² 45° + cos² 45°.',
        ta: 'மதிப்பு காண்க: (i) sin 30° + cos 30° (ii) tan 60° · cot 60° (iii) (tan 45° + tan 30°) / tan 60° (iv) sin² 45° + cos² 45°.'
      },
      questionMath: promptWithParts("Evaluate:", "மதிப்பு காண்க:",
        formula("\\text{(i)}\\quad\\sin 30^\\circ+\\cos 30^\\circ", "(i) sin 30° + cos 30°"),
        formula("\\text{(ii)}\\quad\\tan 60^\\circ\\cdot\\cot 60^\\circ", "(ii) tan 60° · cot 60°"),
        formula("\\text{(iii)}\\quad\\dfrac{\\tan 45^\\circ+\\tan 30^\\circ}{\\tan 60^\\circ}", "(iii) (tan 45° + tan 30°) / tan 60°"),
        formula("\\text{(iv)}\\quad\\sin^2 45^\\circ+\\cos^2 45^\\circ", "(iv) sin² 45° + cos² 45°.")
      ),
      difficulty: { level: 'easy', basis: 'Substituting exact trigonometric values for 30°, 45°, 60°.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute the standard angle values (sin 30° = 1/2, cos 30° = √3/2, tan 45° = 1, tan 30° = 1/√3, tan 60° = √3, sin 45° = cos 45° = 1/√2) and simplify.',
          'விரைவுத் தீர்வு: 30°, 45°, 60° ஆகிய திட்டக் கோண மதிப்புகளைப் பிரதியிட்டுச் சுருக்கவும்.',
          'Substitute standard table values',
          '\\sin 30^{\\circ}=\\tfrac{1}{2},\\ \\cos 30^{\\circ}=\\tfrac{\\sqrt{3}}{2},\\ \\tan 45^{\\circ}=1,\\ \\tan 30^{\\circ}=\\tfrac{1}{\\sqrt{3}},\\ \\tan 60^{\\circ}=\\sqrt{3}'
        ),
        step(
          '(i) 1/2 + √3/2 = (1 + √3)/2. (ii) √3 × (1/√3) = 1.',
          '(i) (1 + √3)/2. (ii) √3 × (1/√3) = 1.',
          '(i) (1+√3)/2; (ii) 1',
          '\\begin{aligned} \\text{(i) } &\\dfrac{1}{2} + \\dfrac{\\sqrt{3}}{2} = \\dfrac{1 + \\sqrt{3}}{2} \\\\ \\text{(ii) } &\\sqrt{3} \\times \\dfrac{1}{\\sqrt{3}} = 1 \\end{aligned}'
        ),
        step(
          '(iii) (1 + 1/√3) / √3 = ((√3 + 1)/√3) / √3 = (√3 + 1)/3. (iv) (1/√2)² + (1/√2)² = 1/2 + 1/2 = 1.',
          '(iii) (√3 + 1)/3. (iv) 1/2 + 1/2 = 1.',
          '(iii) (√3 + 1)/3; (iv) 1',
          '\\begin{aligned} \\text{(iii) } &\\dfrac{1 + \\dfrac{1}{\\sqrt{3}}}{\\sqrt{3}} = \\dfrac{\\sqrt{3} + 1}{3} \\\\ \\text{(iv) } &\\left(\\dfrac{1}{\\sqrt{2}}\\right)^2 + \\left(\\dfrac{1}{\\sqrt{2}}\\right)^2 = \\dfrac{1}{2} + \\dfrac{1}{2} = 1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice (ii) tan θ · cot θ = 1 and (iv) sin² θ + cos² θ = 1 are fundamental identities valid for any angle θ.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (ii) tan θ · cot θ = 1 மற்றும் (iv) sin² θ + cos² θ = 1 ஆகியவை எந்தக் கோணம் θ-க்கும் உண்மையாகும்.',
          '(1+√3)/2, 1, (√3+1)/3, 1',
          '\\dfrac{1+\\sqrt{3}}{2},\\quad 1,\\quad \\dfrac{\\sqrt{3}+1}{3},\\quad 1'
        )
      ],
      answer: '(i) (1 + √3)/2; (ii) 1; (iii) (√3 + 1)/3; (iv) 1.',
      answerTa: '(i) (1 + √3)/2; (ii) 1; (iii) (√3 + 1)/3; (iv) 1.',
      answerLatex: '\\text{(i) } \\dfrac{1+\\sqrt{3}}{2},\\quad \\text{(ii) } 1,\\quad \\text{(iii) } \\dfrac{\\sqrt{3}+1}{3},\\quad \\text{(iv) } 1'
    },

    // Example 6.6
    {
      n: 6,
      ref: makeRef(231, 237, 245, 251),
      title: { en: 'Evaluating Multi-Term Standard Angle Expressions', ta: 'பல உறுப்பு திட்டக் கோணக் கோவைகளின் மதிப்பு காணுதல்' },
      q: {
        en: 'Find the values of the following: (i) (cos 0° + sin 45° + sin 30°)(sin 90° − cos 45° + cos 60°) (ii) tan² 60° − 2 tan² 45° − cot² 30° + 2 sin² 30° + (3/4) cosec² 45°.',
        ta: 'மதிப்பு காண்க: (i) (cos 0° + sin 45° + sin 30°)(sin 90° − cos 45° + cos 60°) (ii) tan² 60° − 2 tan² 45° − cot² 30° + 2 sin² 30° + (3/4) cosec² 45°.'
      },
      questionMath: promptWithParts("Find the values of the following:", "மதிப்பு காண்க:",
        formula("\\begin{aligned}&\\text{(i)}\\quad(\\cos 0^\\circ+\\sin 45^\\circ+\\sin 30^\\circ)\\\\&\\qquad\\times(\\sin 90^\\circ-\\cos 45^\\circ+\\cos 60^\\circ)\\end{aligned}", "(i) (cos 0° + sin 45° + sin 30°)(sin 90° − cos 45° + cos 60°)"),
        formula("\\begin{aligned}&\\text{(ii)}\\quad\\tan^2 60^\\circ-2\\tan^2 45^\\circ-\\cot^2 30^\\circ\\\\&\\qquad+2\\sin^2 30^\\circ+\\tfrac34\\operatorname{cosec}^2 45^\\circ\\end{aligned}", "(ii) tan² 60° − 2 tan² 45° − cot² 30° + 2 sin² 30° + (3/4) cosec² 45°.")
      ),
      difficulty: { level: 'medium', basis: 'Substituting exact values for 0°, 30°, 45°, 60°, 90° and simplifying.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute the exact trigonometric values for 0°, 30°, 45°, 60°, and 90° into each expression and simplify step by step.',
          'விரைவுத் தீர்வு: 0°, 30°, 45°, 60°, 90° ஆகியவற்றின் துல்லிய மதிப்புகளைப் பிரதியிட்டுச் சுருக்கவும்.',
          'cos 0° = sin 90° = 1, sin 45° = cos 45° = 1/√2, sin 30° = cos 60° = 1/2',
          '\\cos 0^{\\circ} = \\sin 90^{\\circ} = 1,\\quad \\sin 45^{\\circ} = \\cos 45^{\\circ} = \\dfrac{1}{\\sqrt{2}},\\quad \\sin 30^{\\circ} = \\cos 60^{\\circ} = \\dfrac{1}{2}'
        ),
        step(
          '(i) (1 + 1/√2 + 1/2)(1 − 1/√2 + 1/2) = (3/2 + 1/√2)(3/2 − 1/√2) = (3/2)² − (1/√2)² = 9/4 − 1/2 = 7/4.',
          '(i) (3/2 + 1/√2)(3/2 − 1/√2) = (3/2)² − (1/√2)² = 9/4 − 1/2 = 7/4.',
          '9/4 − 1/2 = 7/4',
          '\\left(\\dfrac{3}{2} + \\dfrac{1}{\\sqrt{2}}\\right)\\left(\\dfrac{3}{2} - \\dfrac{1}{\\sqrt{2}}\\right) = \\left(\\dfrac{3}{2}\\right)^2 - \\left(\\dfrac{1}{\\sqrt{2}}\\right)^2 = \\dfrac{9}{4} - \\dfrac{1}{2} = \\dfrac{7}{4}'
        ),
        step(
          '(ii) Substitute tan 60° = √3, tan 45° = 1, cot 30° = √3, sin 30° = 1/2, cosec 45° = √2.',
          '(ii) tan 60° = √3, tan 45° = 1, cot 30° = √3, sin 30° = 1/2, cosec 45° = √2 எனப் பிரதியிடுக.',
          '3 − 2(1) − 3 + 2(1/4) + (3/4)(2) = −2 + 1/2 + 3/2 = 0',
          '(\\sqrt{3})^2 - 2(1)^2 - (\\sqrt{3})^2 + 2\\left(\\dfrac{1}{2}\\right)^2 + \\dfrac{3}{4}(\\sqrt{2})^2 = 3 - 2 - 3 + \\dfrac{1}{2} + \\dfrac{3}{2} = 0'
        ),
        step(
          'Understand Deeply — In (i), spotting (a + b)(a − b) = a² − b² with a = 3/2 and b = 1/√2 makes the multiplication effortless and exact: 7/4.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (i)-இல் (a + b)(a − b) = a² − b² முற்றொருமையைப் பயன்படுத்தினால் 9/4 − 1/2 = 7/4 என எளிதாகக் கிடைக்கும்.',
          '(i) 7/4, (ii) 0',
          '\\text{(i) } \\dfrac{7}{4}, \\qquad \\text{(ii) } 0'
        )
      ],
      answer: '(i) 7/4; (ii) 0.',
      answerTa: '(i) 7/4; (ii) 0.',
      answerLatex: '\\text{(i) } \\dfrac{7}{4}, \\qquad \\text{(ii) } 0'
    },

    // Example 6.7
    {
      n: 7,
      ref: makeRef(233, 239, 247, 253),
      title: { en: 'Expressing Ratios in Terms of Complementary Angles', ta: 'நிரப்புக் கோணங்களின் விகிதங்களாக எழுதுதல்' },
      q: {
        en: 'Express (i) sin 74° in terms of cosine (ii) tan 12° in terms of cotangent (iii) cosec 39° in terms of secant.',
        ta: '(i) sin 74°-ஐக் கொசைன் வடிவில், (ii) tan 12°-ஐக் கோடேன்ஜென்ட் வடிவில், (iii) cosec 39°-ஐச் சீக்கன்ட் வடிவில் எழுதுக.'
      },
      difficulty: { level: 'easy', basis: 'Using sin(90°−θ)=cos θ, tan(90°−θ)=cot θ, cosec(90°−θ)=sec θ.' },
      steps: [
        step(
          'Quick Solution Plan: Write each angle θ as 90° − (90° − θ) and apply the co-function identity.',
          'விரைவுத் தீர்வு: ஒவ்வொரு கோணத்தையும் 90° − α வடிவில் எழுதி நிரப்புக் கோண முற்றொருமையைப் பயன்படுத்துக.',
          'sin(90°−θ)=cos θ, tan(90°−θ)=cot θ, cosec(90°−θ)=sec θ',
          '\\sin(90^{\\circ}-\\theta)=\\cos\\theta,\\quad \\tan(90^{\\circ}-\\theta)=\\cot\\theta,\\quad \\operatorname{cosec}(90^{\\circ}-\\theta)=\\sec\\theta'
        ),
        step(
          '(i) sin 74° = sin(90° − 16°) = cos 16°. (ii) tan 12° = tan(90° − 78°) = cot 78°. (iii) cosec 39° = cosec(90° − 51°) = sec 51°.',
          '(i) sin 74° = cos 16°. (ii) tan 12° = cot 78°. (iii) cosec 39° = sec 51°.',
          '(i) cos 16°, (ii) cot 78°, (iii) sec 51°',
          '\\begin{aligned} \\text{(i) } \\sin 74^{\\circ} &= \\sin(90^{\\circ} - 16^{\\circ}) = \\cos 16^{\\circ} \\\\ \\text{(ii) } \\tan 12^{\\circ} &= \\tan(90^{\\circ} - 78^{\\circ}) = \\cot 78^{\\circ} \\\\ \\text{(iii) } \\operatorname{cosec} 39^{\\circ} &= \\operatorname{cosec}(90^{\\circ} - 51^{\\circ}) = \\sec 51^{\\circ} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice the prefix "co-" in cosine, cotangent, and cosecant stands for complementary angle!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு கோணங்களின் கூடுதல் 90° எனில் ஒன்று மற்றொன்றின் நிரப்புக் கோணமாகும்.',
          'cos 16°, cot 78°, sec 51°',
          '\\cos 16^{\\circ},\\quad \\cot 78^{\\circ},\\quad \\sec 51^{\\circ}'
        )
      ],
      answer: '(i) cos 16°; (ii) cot 78°; (iii) sec 51°.',
      answerTa: '(i) cos 16°; (ii) cot 78°; (iii) sec 51°.',
      answerLatex: '\\text{(i) } \\cos 16^{\\circ},\\quad \\text{(ii) } \\cot 78^{\\circ},\\quad \\text{(iii) } \\sec 51^{\\circ}'
    },

    // Example 6.8
    {
      n: 8,
      ref: makeRef(234, 240, 248, 254),
      title: { en: 'Evaluating Quotients of Complementary Ratios', ta: 'நிரப்புக் கோண விகிதங்களின் வகுத்தல் மதிப்பு' },
      q: {
        en: 'Evaluate: (i) sin 49° / cos 41° (ii) sec 63° / cosec 27°.',
        ta: 'மதிப்பு காண்க: (i) sin 49° / cos 41° (ii) sec 63° / cosec 27°.'
      },
      questionMath: promptWithParts("Evaluate:", "மதிப்பு காண்க:",
        formula("\\text{(i)}\\quad\\dfrac{\\sin 49^\\circ}{\\cos 41^\\circ}", "(i) sin 49° / cos 41°"),
        formula("\\text{(ii)}\\quad\\dfrac{\\sec 63^\\circ}{\\operatorname{cosec}27^\\circ}", "(ii) sec 63° / cosec 27°.")
      ),
      difficulty: { level: 'easy', basis: 'Converting numerator to match denominator using 90° − θ.' },
      steps: [
        step(
          'Quick Solution Plan: Since 49° + 41° = 90° and 63° + 27° = 90°, convert each numerator to its complementary co-function so numerator and denominator cancel.',
          'விரைவுத் தீர்வு: 49° + 41° = 90° மற்றும் 63° + 27° = 90° என்பதால் தொகுதியை நிரப்புக் கோண விகிதமாக மாற்றிச் சுருக்கவும்.',
          '49° + 41° = 90°, 63° + 27° = 90°',
          '49^{\\circ} + 41^{\\circ} = 90^{\\circ}, \\qquad 63^{\\circ} + 27^{\\circ} = 90^{\\circ}'
        ),
        step(
          '(i) sin 49° / cos 41° = cos 41° / cos 41° = 1. (ii) sec 63° / cosec 27° = cosec 27° / cosec 27° = 1.',
          '(i) cos 41° / cos 41° = 1. (ii) cosec 27° / cosec 27° = 1.',
          '(i) 1, (ii) 1',
          '\\begin{aligned} \\text{(i) } \\dfrac{\\sin 49^{\\circ}}{\\cos 41^{\\circ}} &= \\dfrac{\\sin(90^{\\circ} - 41^{\\circ})}{\\cos 41^{\\circ}} = \\dfrac{\\cos 41^{\\circ}}{\\cos 41^{\\circ}} = 1 \\\\ \\text{(ii) } \\dfrac{\\sec 63^{\\circ}}{\\operatorname{cosec} 27^{\\circ}} &= \\dfrac{\\sec(90^{\\circ} - 27^{\\circ})}{\\operatorname{cosec} 27^{\\circ}} = \\dfrac{\\operatorname{cosec} 27^{\\circ}}{\\operatorname{cosec} 27^{\\circ}} = 1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Whenever two complementary co-functions are divided (sin/cos, tan/cot, sec/cosec), the quotient is 1.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நிரப்புக் கோணங்களின் இணை விகிதங்களை வகுக்கும்போது எப்போதும் விடை 1 கிடைக்கும்.',
          '1 and 1',
          '1 \\quad \\text{and} \\quad 1'
        )
      ],
      answer: '(i) 1; (ii) 1.',
      answerTa: '(i) 1; (ii) 1.',
      answerLatex: '\\text{(i) } 1, \\qquad \\text{(ii) } 1'
    },

    // Example 6.9
    {
      n: 9,
      ref: makeRef(234, 240, 248, 254),
      title: { en: 'Products and Sums of Complementary Angles', ta: 'நிரப்புக் கோணங்களின் பெருக்கல் மற்றும் கூட்டல் மதிப்புகள்' },
      q: {
        en: 'Find the values of: (i) tan 7° tan 23° tan 60° tan 67° tan 83° (ii) cos 35° / sin 55° + sin 12° / cos 78° − cos 18° / sin 72°.',
        ta: 'மதிப்பு காண்க: (i) tan 7° tan 23° tan 60° tan 67° tan 83° (ii) cos 35° / sin 55° + sin 12° / cos 78° − cos 18° / sin 72°.'
      },
      questionMath: promptWithParts("Find the values of:", "மதிப்பு காண்க:",
        formula("\\begin{aligned}&\\text{(i)}\\quad\\tan 7^\\circ\\tan 23^\\circ\\tan 60^\\circ\\\\&\\qquad\\times\\tan 67^\\circ\\tan 83^\\circ\\end{aligned}", "(i) tan 7° tan 23° tan 60° tan 67° tan 83°"),
        formula("\\text{(ii)}\\quad\\dfrac{\\cos 35^\\circ}{\\sin 55^\\circ}+\\dfrac{\\sin 12^\\circ}{\\cos 78^\\circ}-\\dfrac{\\cos 18^\\circ}{\\sin 72^\\circ}", "(ii) cos 35° / sin 55° + sin 12° / cos 78° − cos 18° / sin 72°.")
      ),
      difficulty: { level: 'medium', basis: 'Pairing complementary angles (7°&83°, 23°&67°) and simplifying.' },
      steps: [
        step(
          'Quick Solution Plan: Group complementary angles in (i) so tan θ · cot θ = 1; in (ii) convert each numerator to match its denominator so each fraction equals 1.',
          'விரைவுத் தீர்வு: (i)-இல் நிரப்புக் கோணங்களை இணைத்து tan θ · cot θ = 1 எனவும், (ii)-இல் ஒவ்வொரு பின்னத்தையும் 1 எனவும் சுருக்கவும்.',
          'tan θ · tan(90° − θ) = tan θ · cot θ = 1',
          '\\tan\\theta \\cdot \\tan(90^{\\circ} - \\theta) = \\tan\\theta \\cot\\theta = 1'
        ),
        step(
          '(i) Group (tan 7° tan 83°)(tan 23° tan 67°) tan 60° = (tan 7° cot 7°)(tan 23° cot 23°) tan 60° = 1 × 1 × √3 = √3.',
          '(i) (tan 7° cot 7°)(tan 23° cot 23°) tan 60° = 1 × 1 × √3 = √3.',
          '√3',
          '(\\tan 7^{\\circ}\\cot 7^{\\circ})(\\tan 23^{\\circ}\\cot 23^{\\circ})\\tan 60^{\\circ} = (1)(1)\\sqrt{3} = \\sqrt{3}'
        ),
        step(
          '(ii) cos 35°/sin 55° + sin 12°/cos 78° − cos 18°/sin 72° = 1 + 1 − 1 = 1.',
          '(ii) sin 55°/sin 55° + cos 78°/cos 78° − sin 72°/sin 72° = 1 + 1 − 1 = 1.',
          '1 + 1 − 1 = 1',
          '\\dfrac{\\sin 55^{\\circ}}{\\sin 55^{\\circ}} + \\dfrac{\\cos 78^{\\circ}}{\\cos 78^{\\circ}} - \\dfrac{\\sin 72^{\\circ}}{\\sin 72^{\\circ}} = 1 + 1 - 1 = 1'
        ),
        step(
          'Understand Deeply — Complementary-angle pairing eliminates non-standard angles like 7°, 23°, 35°, 12°, and 18° without needing tables.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நிரப்புக் கோண இணைகள் மூலம் அட்டவணை இன்றியே 7°, 23°, 35° போன்ற கோணங்கள் நீங்கி விடை கிடைக்கிறது.',
          '(i) √3, (ii) 1',
          '\\text{(i) } \\sqrt{3}, \\qquad \\text{(ii) } 1'
        )
      ],
      answer: '(i) √3; (ii) 1.',
      answerTa: '(i) √3; (ii) 1.',
      answerLatex: '\\text{(i) } \\sqrt{3}, \\qquad \\text{(ii) } 1'
    },

    // Example 6.10
    {
      n: 10,
      ref: makeRef(235, 241, 249, 255),
      title: { en: 'Solving for Acute Angles A and B via Complementary Identities', ta: 'நிரப்புக் கோண முற்றொருமை மூலம் கோணங்கள் A, B காணுதல்' },
      q: {
        en: '(i) If cosec A = sec 34°, then find A. (ii) If tan B = cot 47°, then find B.',
        ta: '(i) cosec A = sec 34° எனில் A காண்க. (ii) tan B = cot 47° எனில் B காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Rewriting cosec A = sec(90° − A) and tan B = cot(90° − B).' },
      steps: [
        step(
          'Quick Solution Plan: Convert both sides to the same trigonometric function using 90° − θ, then equate the acute angles.',
          'விரைவுத் தீர்வு: இரு பக்கங்களையும் ஒரே முக்கோணவியல் விகிதமாக மாற்றி கோணங்களைச் சமப்படுத்தவும்.',
          'cosec A = sec(90° − A), tan B = cot(90° − B)',
          '\\operatorname{cosec} A = \\sec(90^{\\circ}-A), \\qquad \\tan B = \\cot(90^{\\circ}-B)'
        ),
        step(
          '(i) sec(90° − A) = sec 34° ⇒ 90° − A = 34° ⇒ A = 56°. (ii) cot(90° − B) = cot 47° ⇒ 90° − B = 47° ⇒ B = 43°.',
          '(i) 90° − A = 34° ⇒ A = 56°. (ii) 90° − B = 47° ⇒ B = 43°.',
          'A = 56°, B = 43°',
          '\\begin{aligned} \\text{(i) } 90^{\\circ} - A &= 34^{\\circ} \\implies A = 56^{\\circ} \\\\ \\text{(ii) } 90^{\\circ} - B &= 47^{\\circ} \\implies B = 43^{\\circ} \\end{aligned}'
        ),
        step(
          'Understand Deeply — The textbook uses acute angles here. On that interval each ratio has only one angle for a given value. Check that 56° + 34° = 90° and 43° + 47° = 90°.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இங்கு பாடநூல் குறுங்கோணங்களைக் கருதுகிறது. அந்த இடைவெளியில் ஒரு விகித மதிப்பிற்கு ஒரே ஒரு கோணம் உண்டு. 56° + 34° = 90° மற்றும் 43° + 47° = 90° எனச் சரிபார்க்கவும்.',
          'A = 56°, B = 43°',
          'A = 56^{\\circ}, \\qquad B = 43^{\\circ}'
        )
      ],
      answer: '(i) A = 56°; (ii) B = 43°.',
      answerTa: '(i) A = 56°; (ii) B = 43°.',
      answerLatex: '\\text{(i) } A = 56^{\\circ}, \\qquad \\text{(ii) } B = 43^{\\circ}'
    },

    // Example 6.11
    {
      n: 11,
      ref: makeRef(236, 242, 250, 256),
      title: { en: 'Reading sin 64°34′ from Trigonometric Tables', ta: 'முக்கோணவியல் அட்டவணையிலிருந்து sin 64°34′ காணுதல்' },
      q: {
        en: 'Find the value of sin 64°34′.',
        ta: 'sin 64°34′-இன் மதிப்பு காண்க.'
      },
      dataTable: {
        headers: ['Angle', '30′ (0.5°)', 'Mean Diff 4′'],
        ta: { headers: ["கோணம்", "30′ (0.5°)", "பொது வித்தியாசம் 4′"] },
        rows: [['64°', '0.9026', '5']]
      },
      difficulty: { level: 'easy', basis: 'Reading sin 64°30′ and adding mean difference for 4′.' },
      steps: [
        step(
          'Quick Solution Plan: Split 64°34′ = 64°30′ + 4′, read sin 64°30′ from the sine table, and ADD the mean difference for 4′.',
          'விரைவுத் தீர்வு: 64°34′ = 64°30′ + 4′ எனப் பிரித்து, சைன் அட்டவணையில் sin 64°30′ மதிப்புடன் 4′-க்கான பொது வித்தியாசத்தைக் கூட்டவும்.',
          '64°34′ = 64°30′ + 4′',
          '64^{\\circ}34\' = 64^{\\circ}30\' + 4\''
        ),
        step(
          'From the sine table: sin 64°30′ = 0.9026 and mean difference for 4′ = 0.0005. Add: 0.9026 + 0.0005 = 0.9031.',
          'அட்டவணையிலிருந்து sin 64°30′ = 0.9026 மற்றும் 4′-க்கான பொது வித்தியாசம் 5 (0.0005). கூட்ட: 0.9026 + 0.0005 = 0.9031.',
          'sin 64°34′ = 0.9026 + 0.0005 = 0.9031',
          '\\sin 64^{\\circ}34\' = 0.9026 + 0.0005 = 0.9031'
        ),
        step(
          'Understand Deeply — Because sin θ increases from 0° to 90°, the mean difference for extra minutes is always ADDED.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 0° முதல் 90° வரை sin θ அதிகரிப்பதால் பொது வித்தியாசத்தை எப்போதும் கூட்ட வேண்டும்.',
          '0.9031',
          '\\sin 64^{\\circ}34\' = 0.9031'
        )
      ],
      answer: '0.9031',
      answerTa: '0.9031',
      answerLatex: '0.9031'
    },

    // Example 6.12
    {
      n: 12,
      ref: makeRef(236, 242, 251, 257),
      title: { en: 'Reading cos 19°59′ from Trigonometric Tables', ta: 'முக்கோணவியல் அட்டவணையிலிருந்து cos 19°59′ காணுதல்' },
      q: {
        en: 'Find the value of cos 19°59′.',
        ta: 'cos 19°59′-இன் மதிப்பு காண்க.'
      },
      dataTable: {
        headers: ['Angle', '54′ (0.9°)', 'Mean Diff 5′'],
        ta: { headers: ["கோணம்", "54′ (0.9°)", "பொது வித்தியாசம் 5′"] },
        rows: [['19°', '0.9403', '5']]
      },
      difficulty: { level: 'easy', basis: 'Reading cos 19°54′ and subtracting mean difference for 5′.' },
      steps: [
        step(
          'Quick Solution Plan: Split 19°59′ = 19°54′ + 5′, read cos 19°54′ from the cosine table, and SUBTRACT the mean difference for 5′.',
          'விரைவுத் தீர்வு: 19°59′ = 19°54′ + 5′ எனப் பிரித்து, கொசைன் அட்டவணையில் cos 19°54′ மதிப்பிலிருந்து 5′-க்கான பொது வித்தியாசத்தைக் கழிக்கவும்.',
          '19°59′ = 19°54′ + 5′',
          '19^{\\circ}59\' = 19^{\\circ}54\' + 5\''
        ),
        step(
          'From the cosine table: cos 19°54′ = 0.9403 and mean difference for 5′ = 0.0005. Subtract: 0.9403 − 0.0005 = 0.9398.',
          'அட்டவணையிலிருந்து cos 19°54′ = 0.9403 மற்றும் 5′-க்கான பொது வித்தியாசம் 0.0005. கழிக்க: 0.9403 − 0.0005 = 0.9398.',
          'cos 19°59′ = 0.9403 − 0.0005 = 0.9398',
          '\\cos 19^{\\circ}59\' = 0.9403 - 0.0005 = 0.9398'
        ),
        step(
          'Understand Deeply — Because cos θ decreases from 0° to 90°, the mean difference for extra minutes is always SUBTRACTED.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 0° முதல் 90° வரை cos θ குறைவதால் பொது வித்தியாசத்தை எப்போதும் கழிக்க வேண்டும்.',
          '0.9398',
          '\\cos 19^{\\circ}59\' = 0.9398'
        )
      ],
      answer: '0.9398',
      answerTa: '0.9398',
      answerLatex: '0.9398'
    },

    // Example 6.13
    {
      n: 13,
      ref: makeRef(237, 243, 251, 257),
      title: { en: 'Reading tan 70°13′ from Trigonometric Tables', ta: 'முக்கோணவியல் அட்டவணையிலிருந்து tan 70°13′ காணுதல்' },
      q: {
        en: 'Find the value of tan 70°13′.',
        ta: 'tan 70°13′-இன் மதிப்பு காண்க.'
      },
      dataTable: {
        headers: ['Angle', '12′ (0.2°)', 'Mean Diff 1′'],
        ta: { headers: ["கோணம்", "12′ (0.2°)", "பொது வித்தியாசம் 1′"] },
        rows: [['70°', '2.7776', '26']]
      },
      difficulty: { level: 'easy', basis: 'Reading tan 70°12′ and adding mean difference for 1′.' },
      steps: [
        step(
          'Quick Solution Plan: Split 70°13′ = 70°12′ + 1′, read tan 70°12′ from the tangent table, and ADD the mean difference for 1′.',
          'விரைவுத் தீர்வு: 70°13′ = 70°12′ + 1′ எனப் பிரித்து, டேன்ஜென்ட் அட்டவணையில் tan 70°12′ மதிப்புடன் 1′-க்கான பொது வித்தியாசத்தைக் கூட்டவும்.',
          '70°13′ = 70°12′ + 1′',
          '70^{\\circ}13\' = 70^{\\circ}12\' + 1\''
        ),
        step(
          'From the tangent table: tan 70°12′ = 2.7776 and mean difference for 1′ = 0.0026. Add: 2.7776 + 0.0026 = 2.7802.',
          'அட்டவணையிலிருந்து tan 70°12′ = 2.7776 மற்றும் 1′-க்கான பொது வித்தியாசம் 0.0026. கூட்ட: 2.7776 + 0.0026 = 2.7802.',
          'tan 70°13′ = 2.7776 + 0.0026 = 2.7802',
          '\\tan 70^{\\circ}13\' = 2.7776 + 0.0026 = 2.7802'
        ),
        step(
          'Understand Deeply — Like sine, tan θ increases on (0°, 90°), so its mean difference is always added.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — sin θ-ஐப் போலவே tan θ-வும் (0°, 90°) இடைவெளியில் அதிகரிப்பதால் பொது வித்தியாசத்தைக் கூட்ட வேண்டும்.',
          '2.7802',
          '\\tan 70^{\\circ}13\' = 2.7802'
        )
      ],
      answer: '2.7802',
      answerTa: '2.7802',
      answerLatex: '2.7802'
    },

    // Example 6.14
    {
      n: 14,
      ref: makeRef(237, 243, 251, 257),
      title: { en: 'Sums and Differences Using Trigonometric Tables', ta: 'முக்கோணவியல் அட்டவணை மூலம் கூட்டல் மற்றும் கழித்தல்' },
      q: {
        en: 'Find the value of (i) sin 38°36′ + tan 12°12′ (ii) tan 60°25′ − cos 49°20′.',
        ta: 'மதிப்பு காண்க: (i) sin 38°36′ + tan 12°12′ (ii) tan 60°25′ − cos 49°20′.'
      },
      difficulty: { level: 'easy', basis: 'Looking up table values (with mean differences in (ii)) and adding/subtracting.' },
      steps: [
        step(
          'Quick Solution Plan: Look up each trigonometric value from the tables (adding mean difference for tan, subtracting for cos), then perform the addition or subtraction.',
          'விரைவுத் தீர்வு: அட்டவணையிலிருந்து ஒவ்வொரு மதிப்பையும் கண்டு ((ii)-இல் tan-க்கு கூட்டி, cos-க்கு கழித்து) கூட்டல்/கழித்தல் செய்க.',
          'Read table values, then add/subtract',
          '\\text{Lookup table values, then compute}'
        ),
        step(
          '(i) sin 38°36′ = 0.6239 and tan 12°12′ = 0.2162 ⇒ sum = 0.6239 + 0.2162 = 0.8401.',
          '(i) sin 38°36′ = 0.6239 மற்றும் tan 12°12′ = 0.2162 ⇒ கூடுதல் = 0.8401.',
          '0.6239 + 0.2162 = 0.8401',
          '\\sin 38^{\\circ}36\' + \\tan 12^{\\circ}12\' = 0.6239 + 0.2162 = 0.8401'
        ),
        step(
          '(ii) tan 60°25′ = 1.7603 + 0.0012 = 1.7615; cos 49°20′ = 0.6521 − 0.0004 = 0.6517. Difference = 1.7615 − 0.6517 = 1.1098.',
          '(ii) tan 60°25′ = 1.7603 + 0.0012 = 1.7615; cos 49°20′ = 0.6521 − 0.0004 = 0.6517. வித்தியாசம் = 1.1098.',
          '1.7615 − 0.6517 = 1.1098',
          '\\begin{aligned} \\tan 60^{\\circ}25\' &= 1.7603 + 0.0012 = 1.7615 \\\\ \\cos 49^{\\circ}20\' &= 0.6521 - 0.0004 = 0.6517 \\\\ \\tan 60^{\\circ}25\' - \\cos 49^{\\circ}20\' &= 1.7615 - 0.6517 = 1.1098 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice 60°25′ = 60°24′ + 1′ (add MD) and 49°20′ = 49°18′ + 2′ (subtract MD).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 60°25′ = 60°24′ + 1′ (கூட்டவும்), 49°20′ = 49°18′ + 2′ (கழிக்கவும்).',
          '(i) 0.8401, (ii) 1.1098',
          '0.8401, \\qquad 1.1098'
        )
      ],
      answer: '(i) 0.8401; (ii) 1.1098.',
      answerTa: '(i) 0.8401; (ii) 1.1098.',
      answerLatex: '\\text{(i) } 0.8401, \\qquad \\text{(ii) } 1.1098'
    },

    // Example 6.15
    {
      n: 15,
      ref: makeRef(237, 243, 252, 258),
      title: { en: 'Inverse Table Lookup: Finding Angle θ', ta: 'அட்டவணை மூலம் கோணம் θ காணுதல்' },
      q: {
        en: 'Find the value of θ if (i) sin θ = 0.9858 (ii) cos θ = 0.7656.',
        ta: 'θ-இன் மதிப்பு காண்க: (i) sin θ = 0.9858 (ii) cos θ = 0.7656.'
      },
      difficulty: { level: 'medium', basis: 'Reverse lookup in sine (add minutes) and cosine (add minutes for subtracted diff).' },
      steps: [
        step(
          'Quick Solution Plan: Find the closest table entry (≤ target for sine, ≥ target for cosine) and use the mean-difference column to find the extra minutes.',
          'விரைவுத் தீர்வு: அட்டவணையில் அருகிலுள்ள மதிப்பைக் கண்டு, பொது வித்தியாச அட்டவணை மூலம் கூடுதல் நிமிடங்களைக் காண்க.',
          'Reverse lookup using mean-difference minutes',
          '\\text{Locate nearest entry and match mean difference}'
        ),
        step(
          '(i) In the sine table, 0.9857 corresponds to 80°18′. Remaining difference = 0.9858 − 0.9857 = 0.0001 (MD = 1 ⇒ 2′). Thus θ = 80°18′ + 2′ = 80°20′.',
          '(i) சைன் அட்டவணையில் 0.9857 → 80°18′. மீதி 0.0001 (பொது வித்தியாசம் 1 → 2′). எனவே θ = 80°20′.',
          'θ = 80°20′',
          '0.9858 = 0.9857 + 0.0001 \\implies \\theta = 80^{\\circ}18\' + 2\' = 80^{\\circ}20\''
        ),
        step(
          '(ii) In the cosine table, 0.7660 corresponds to 40°0′. Difference to subtract = 0.7660 − 0.7656 = 0.0004 (MD = 4 ⇒ 2′). Thus θ = 40°0′ + 2′ = 40°2′.',
          '(ii) கொசைன் அட்டவணையில் 0.7660 → 40°0′. கழிக்க வேண்டிய வித்தியாசம் 0.0004 (பொது வித்தியாசம் 4 → 2′). எனவே θ = 40°2′.',
          'θ = 40°2′',
          '0.7656 = 0.7660 - 0.0004 \\implies \\theta = 40^{\\circ}0\' + 2\' = 40^{\\circ}2\''
        ),
        step(
          'Understand Deeply — For cosine, because values decrease as θ increases, we start from the slightly larger entry 0.7660 (40°0′) and ADD 2′ to reach the smaller value 0.7656.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கொசைனில் கோணம் அதிகரிக்கும்போது மதிப்பு குறைவதால், 0.7660 (40°0′)-இலிருந்து 2′ கூட்டும்போது 0.7656 கிடைக்கிறது.',
          '(i) 80°20′, (ii) 40°2′',
          '\\theta = 80^{\\circ}20\', \\qquad \\theta = 40^{\\circ}2\''
        )
      ],
      answer: '(i) θ = 80°20′; (ii) θ = 40°2′.',
      answerTa: '(i) θ = 80°20′; (ii) θ = 40°2′.',
      answerLatex: '\\text{(i) } \\theta = 80^{\\circ}20\', \\qquad \\text{(ii) } \\theta = 40^{\\circ}2\''
    },

    // Example 6.16
    {
      n: 16,
      ref: makeRef(238, 244, 252, 258),
      title: { en: 'Area of a Right-Angled Triangle Using Trigonometry', ta: 'முக்கோணவியல் மூலம் செங்கோண முக்கோணத்தின் பரப்பளவு' },
      q: {
        en: 'Find the area of the right angled triangle with hypotenuse 5 cm and one of the acute angles is 48°30′.',
        ta: 'கர்ணம் 5 செ.மீ மற்றும் ஒரு குறுங்கோணம் 48°30′ கொண்ட செங்கோண முக்கோணத்தின் பரப்பளவைக் காண்க.'
      },
      diagram: { kind: 'triangle', example: '6.16' },
      difficulty: { level: 'medium', basis: 'Finding legs via sin 48°30′ and cos 48°30′ and computing (1/2)bh.' },
      steps: [
        step(
          'Quick Solution Plan: In right △ABC (right-angled at B, AC = 5 cm, ∠C = 48°30′), find height AB = 5 sin 48°30′ and base BC = 5 cos 48°30′, then compute Area = (1/2) × BC × AB.',
          'விரைவுத் தீர்வு: செங்கோண △ABC-இல் AB = 5 sin 48°30′ மற்றும் BC = 5 cos 48°30′ எனக் கண்டு பரப்பளவு = (1/2) × BC × AB காண்க.',
          'AB = 5 sin 48°30′, BC = 5 cos 48°30′',
          'AB = 5\\sin 48^{\\circ}30\', \\qquad BC = 5\\cos 48^{\\circ}30\''
        ),
        step(
          'From tables: sin 48°30′ = 0.7490 and cos 48°30′ = 0.6626. Compute AB = 5 × 0.7490 = 3.7450 cm and BC = 5 × 0.6626 = 3.3130 cm.',
          'அட்டவணையிலிருந்து sin 48°30′ = 0.7490, cos 48°30′ = 0.6626. எனவே AB = 3.7450 செ.மீ, BC = 3.3130 செ.மீ.',
          'AB = 3.7450 cm, BC = 3.3130 cm',
          '\\begin{aligned} AB &= 5 \\times 0.7490 = 3.7450\\text{ cm} \\\\ BC &= 5 \\times 0.6626 = 3.3130\\text{ cm} \\end{aligned}'
        ),
        step(
          'Compute Area = (1/2) × 3.3130 × 3.7450 ≈ 6.2036 cm² (or 6.20 cm²).',
          'பரப்பளவு = (1/2) × 3.3130 × 3.7450 ≈ 6.2036 ச.செ.மீ (≈ 6.20 ச.செ.மீ).',
          'Area = 6.2036 cm² ≈ 6.20 cm²',
          '\\text{Area} = \\dfrac{1}{2} \\times 3.3130 \\times 3.7450 = 6.2035925 \\approx 6.20\\text{ cm}^2'
        ),
        step(
          'Understand Deeply — Check legs with Pythagoras: 3.745² + 3.313² ≈ 14.025 + 10.976 = 25.001 ≈ 5²!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 3.745² + 3.313² ≈ 25 = 5².',
          '6.20 cm²',
          '\\text{Area} \\approx 6.20\\text{ cm}^2'
        )
      ],
      answer: '6.20 cm² (6.2036 cm²)',
      answerTa: '6.20 ச.செ.மீ (6.2036 ச.செ.மீ)',
      answerLatex: '6.20\\text{ cm}^2'
    }
  ];

  const records = examples.map((ex) => {
    const id = `c9-6-example-6-${ex.n}`;
    chapter.textbookQuestionIds.push(id);
    const out = {
      id,
      classNum: 9,
      chapter: 6,
      kind: 'textbook-example',
      exercise: '6.examples',
      label: {
        en: `Example 6.${ex.n}`,
        ta: `எடுத்துக்காட்டு 6.${ex.n}`
      },
      title: ex.title,
      topic: TOPIC,
      q: ex.q,
      steps: ex.steps,
      answer: ex.answer,
      answerTa: ex.answerTa,
      answerMath: {
        latex: ex.answerLatex,
        display: true,
        fallback: ex.answer
      },
      edition: '2025',
      translationReview: 'pending',
      reference: ex.ref,
      sourceUrl: SOURCE_URL,
      difficulty: ex.difficulty
    };
    if (ex.questionMath) out.questionMath = ex.questionMath;
    if (ex.diagram) out.diagram = ex.diagram;
    if (ex.dataTable) out.dataTable = ex.dataTable;
    return out;
  });

  grade.items.push(...records);
})();
