/* Class 9 · Chapter 3 · Algebra: TN SCERT 2025 Worked Examples 3.30–3.57.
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
      .chapters.find((c) => String(c.number) === '3');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const TOPIC = { en: 'Algebra', ta: 'இயற்கணிதம்' };

  const step = (en, ta, eq, latex, mathTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (mathTa) out.mathTa = mathTa;
    return out;
  };

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 3.30
    {
      n: 30,
      ref: makeRef(106, 112, 113, 119),
      title: { en: 'Factorising 2x² − 15x − 27', ta: '2x² − 15x − 27-ஐக் காரணிப்படுத்துதல்' },
      q: { en: 'Factorise 2x² − 15x − 27.', ta: '2x² − 15x − 27-ஐக் காரணிப்படுத்துக.' },
      difficulty: { level: 'easy', basis: 'Splitting middle term with product −54 and sum −15 (factors 3 and −18).' },
      steps: [
        step(
          'Quick Solution Plan: Find two numbers with product ac = 2(−27) = −54 and sum b = −15: they are 3 and −18.',
          'விரைவுத் தீர்வு: பெருக்கல் −54 மற்றும் கூடுதல் −15 தரும் இரு எண்கள் 3 மற்றும் −18 ஆகும்.',
          'ac = −54, b = −15 ⇒ 3 × (−18) = −54, 3 − 18 = −15',
          'ac = -54, \\quad b = -15 \\implies 3 \\text{ and } -18'
        ),
        step(
          'Split −15x as −18x + 3x and factor by grouping.',
          '−15x-ஐ −18x + 3x எனப் பிரித்துக் காரணிப்படுத்தவும்.',
          '2x² − 18x + 3x − 27 = 2x(x − 9) + 3(x − 9) = (x − 9)(2x + 3)',
          '2x^2 - 18x + 3x - 27 = 2x(x - 9) + 3(x - 9) = (x - 9)(2x + 3)'
        ),
        step(
          'Understand Deeply — Comparing Examples 3.27–3.30 shows how the signs of b and c control the signs of the two split factors.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — எடுத்துக்காட்டு 3.27–3.30 ஆகியவை b மற்றும் c-இன் குறிகள் காரணிகளின் குறிகளை எவ்வாறு தீர்மானிக்கின்றன என்பதைக் காட்டுகின்றன.',
          '(x − 9)(2x + 3)',
          '(x - 9)(2x + 3)'
        )
      ],
      answer: '(x − 9)(2x + 3)',
      answerTa: '(x − 9)(2x + 3)',
      answerLatex: '(x - 9)(2x + 3)'
    },

    // Example 3.31
    {
      n: 31,
      ref: makeRef(107, 113, 114, 120),
      title: { en: 'Factorising by Substitution: (x + y)² + 9(x + y) + 20', ta: 'பிரதியிடல் முறையில் (x + y)² + 9(x + y) + 20-ஐக் காரணிப்படுத்துதல்' },
      q: { en: 'Factorise (x + y)² + 9(x + y) + 20.', ta: '(x + y)² + 9(x + y) + 20-ஐக் காரணிப்படுத்துக.' },
      difficulty: { level: 'easy', basis: 'Substituting p = x + y to factor p² + 9p + 20.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute p = x + y to turn the expression into p² + 9p + 20, factor using 4 × 5 = 20 and 4 + 5 = 9, then substitute back.',
          'விரைவுத் தீர்வு: p = x + y எனப் பிரதியிட்டு p² + 9p + 20-ஐ (p + 4)(p + 5) எனக் காரணிப்படுத்தி மீண்டும் x + y-ஐப் பிரதியிடவும்.',
          'Let p = x + y ⇒ p² + 9p + 20',
          'p = x + y \\implies p^2 + 9p + 20'
        ),
        step(
          'Factor p² + 9p + 20 = (p + 4)(p + 5) and replace p by x + y.',
          'p² + 9p + 20 = (p + 4)(p + 5) எனக் காரணிப்படுத்தி p = x + y எனப் பிரதியிடுக.',
          '(x + y + 4)(x + y + 5)',
          'p^2 + 4p + 5p + 20 = (p + 4)(p + 5) = (x + y + 4)(x + y + 5)'
        ),
        step(
          'Understand Deeply — Substitution treats a repeated binomial (x + y) as a single variable, avoiding unnecessary expansion.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (x + y) என்பதை ஒரே மாறியாகப் பிரதியிடுவது விரித்துச் சுருக்கும் கூடுதல் வேலையைத் தவிர்க்கிறது.',
          '(x + y + 4)(x + y + 5)',
          '(x + y + 4)(x + y + 5)'
        )
      ],
      answer: '(x + y + 4)(x + y + 5)',
      answerTa: '(x + y + 4)(x + y + 5)',
      answerLatex: '(x + y + 4)(x + y + 5)'
    },

    // Example 3.32
    {
      n: 32,
      ref: makeRef(108, 114, 115, 121),
      title: { en: 'Dividing a Polynomial by a Monomial', ta: 'பல்லுறுப்புக்கோவையை ஓருறுப்புக்கோவையால் வகுத்தல்' },
      q: { en: 'Divide 4x³ − 6x² + 8x by x, where x ≠ 0.', ta: '4x³ − 6x² + 8x-ஐ x-ஆல் வகுக்கவும் (இங்கு x ≠ 0).' },
      difficulty: { level: 'easy', basis: 'Dividing each term by x separately.' },
      steps: [
        step(
          'Quick Solution Plan: Divide every term of the numerator 4x³ − 6x² + 8x by x (valid for x ≠ 0).',
          'விரைவுத் தீர்வு: தொகுதியின் ஒவ்வொரு உறுப்பையும் x-ஆல் தனித்தனியாக வகுக்கவும் (x ≠ 0).',
          '(4x³ − 6x² + 8x)/x = 4x³/x − 6x²/x + 8x/x',
          '\\dfrac{4x^3 - 6x^2 + 8x}{x} = \\dfrac{4x^3}{x} - \\dfrac{6x^2}{x} + \\dfrac{8x}{x}'
        ),
        step(
          'Simplify each fraction using xᵐ / x = xᵐ⁻¹.',
          'xᵐ / x = xᵐ⁻¹ விதியைப் பயன்படுத்திச் சுருக்கவும்.',
          '4x² − 6x + 8',
          '\\dfrac{4x^3 - 6x^2 + 8x}{x} = 4x^2 - 6x + 8 \\quad (x \\neq 0)'
        ),
        step(
          'Understand Deeply — The restriction x ≠ 0 is necessary because division by zero is undefined.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பூஜ்ஜியத்தால் வகுத்தல் வரையறுக்கப்படாததால் x ≠ 0 என்ற நிபந்தனை அவசியம்.',
          '4x² − 6x + 8',
          '4x^2 - 6x + 8'
        )
      ],
      answer: '4x² − 6x + 8',
      answerTa: '4x² − 6x + 8',
      answerLatex: '4x^2 - 6x + 8'
    },

    // Example 3.33
    {
      n: 33,
      ref: makeRef(108, 114, 115, 121),
      title: { en: 'Polynomial Long Division by a Linear Binomial', ta: 'ஒருபடி ஈருறுப்புக்கோவையால் நீள் வகுத்தல்' },
      q: { en: 'Find the quotient and the remainder when (5x² − 7x + 2) ÷ (x − 1).', ta: '(5x² − 7x + 2) ÷ (x − 1) எனும்போது ஈவு மற்றும் மீதி காண்க.' },
      difficulty: { level: 'easy', basis: 'Two-step polynomial long division.' },
      steps: [
        step(
          'Quick Solution Plan: Divide the leading term 5x² by x to get 5x, subtract 5x(x − 1), then divide the new leading term −2x by x to get −2.',
          'விரைவுத் தீர்வு: முதல் உறுப்பு 5x²-ஐ x-ஆல் வகுத்து 5x பெற்று 5x(x − 1)-ஐக் கழிக்கவும்; அடுத்து −2x-ஐ x-ஆல் வகுத்து −2 பெறவும்.',
          '(5x² − 7x + 2) ÷ (x − 1)',
          '\\dfrac{5x^2 - 7x + 2}{x - 1}'
        ),
        step(
          'Step 1: 5x² ÷ x = 5x; subtract 5x(x − 1) = 5x² − 5x from 5x² − 7x + 2 to leave −2x + 2. Step 2: (−2x) ÷ x = −2; subtract −2(x − 1) = −2x + 2 to leave remainder 0.',
          'படி 1: 5x(x − 1) = 5x² − 5x-ஐக் கழிக்க −2x + 2 கிடைக்கும். படி 2: −2(x − 1) = −2x + 2-ஐக் கழிக்க மீதி 0 கிடைக்கும்.',
          'Quotient = 5x − 2, Remainder = 0',
          '\\begin{aligned} 5x^2 - 7x + 2 &= (x - 1)(5x - 2) + 0 \\\\ \\text{Quotient} &= 5x - 2, \\quad \\text{Remainder} = 0 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Remainder 0 confirms (x − 1) is a factor of 5x² − 7x + 2.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மீதி 0 என்பதால் (x − 1) என்பது 5x² − 7x + 2-இன் காரணியாகும்.',
          'Quotient = 5x − 2, Remainder = 0',
          '\\text{Quotient} = 5x - 2, \\qquad \\text{Remainder} = 0'
        )
      ],
      answer: 'Quotient = 5x − 2, Remainder = 0.',
      answerTa: 'ஈவு = 5x − 2, மீதி = 0.',
      answerLatex: '\\text{Quotient} = 5x - 2, \\qquad \\text{Remainder} = 0'
    },

    // Example 3.34
    {
      n: 34,
      ref: makeRef(109, 115, 116, 122),
      title: { en: 'Polynomial Long Division with Non-Zero Remainders', ta: 'பூஜ்ஜியமற்ற மீதி தரும் பல்லுறுப்புக்கோவை நீள் வகுத்தல்' },
      q: {
        en: 'Find quotient and the remainder when f(x) is divided by g(x): (i) f(x) = 8x³ − 6x² + 15x − 7, g(x) = 2x + 1 (ii) f(x) = x⁴ − 3x³ + 5x² − 7, g(x) = x² + x + 1.',
        ta: 'f(x)-ஐ g(x)-ஆல் வகுக்கும்போது கிடைக்கும் ஈவு மற்றும் மீதி காண்க: (i) f(x) = 8x³ − 6x² + 15x − 7, g(x) = 2x + 1 (ii) f(x) = x⁴ − 3x³ + 5x² − 7, g(x) = x² + x + 1.'
      },
      difficulty: { level: 'medium', basis: 'Multi-step long division including missing 0x placeholder in (ii).' },
      steps: [
        step(
          'Quick Solution Plan: Write both dividend and divisor in standard form (inserting 0x for the missing x-term in (ii)), then divide term by term until deg(remainder) < deg(divisor).',
          'விரைவுத் தீர்வு: (ii)-இல் விடுபட்ட x-உறுப்பிற்கு 0x என இட்டு திட்ட வடிவில் எழுதி, மீதியின் படி வகுத்தியின் படியை விடக் குறையும் வரை வகுக்கவும்.',
          'f(x) = g(x)q(x) + r(x), deg r < deg g',
          'f(x) = g(x)q(x) + r(x)'
        ),
        step(
          '(i) Divide 8x³ − 6x² + 15x − 7 by 2x + 1: terms of quotient are 4x², −5x, +10, leaving remainder −17.',
          '(i) 8x³ − 6x² + 15x − 7-ஐ 2x + 1-ஆல் வகுக்க ஈவு 4x² − 5x + 10, மீதி −17.',
          'Quotient = 4x² − 5x + 10, Remainder = −17',
          '\\begin{aligned} 8x^3 - 6x^2 + 15x - 7 &= (2x + 1)(4x^2 - 5x + 10) - 17 \\\\ \\text{Quotient} &= 4x^2 - 5x + 10, \\quad \\text{Remainder} = -17 \\end{aligned}'
        ),
        step(
          '(ii) Write f(x) = x⁴ − 3x³ + 5x² + 0x − 7 and divide by x² + x + 1: quotient terms are x², −4x, +8, leaving remainder −4x − 15.',
          '(ii) x⁴ − 3x³ + 5x² + 0x − 7-ஐ x² + x + 1-ஆல் வகுக்க ஈவு x² − 4x + 8, மீதி −4x − 15.',
          'Quotient = x² − 4x + 8, Remainder = −4x − 15',
          '\\begin{aligned} x^4 - 3x^3 + 5x^2 - 7 &= (x^2 + x + 1)(x^2 - 4x + 8) + (-4x - 15) \\\\ \\text{Quotient} &= x^2 - 4x + 8, \\quad \\text{Remainder} = -4x - 15 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Inserting 0x in (ii) keeps like powers aligned vertically so subtraction never mixes x² and x terms.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (ii)-இல் 0x சேர்ப்பதால் ஒத்த அடுக்குகள் நேராக அமைந்து கழித்தல் பிழையின்றி நடைபெறும்.',
          '(i) Q=4x²−5x+10, R=−17; (ii) Q=x²−4x+8, R=−4x−15',
          '\\text{(i) } Q=4x^2-5x+10,\\ R=-17; \\qquad \\text{(ii) } Q=x^2-4x+8,\\ R=-4x-15'
        )
      ],
      answer: '(i) Quotient = 4x² − 5x + 10, Remainder = −17; (ii) Quotient = x² − 4x + 8, Remainder = −4x − 15.',
      answerTa: '(i) ஈவு = 4x² − 5x + 10, மீதி = −17; (ii) ஈவு = x² − 4x + 8, மீதி = −4x − 15.',
      answerLatex: '\\begin{aligned} \\text{(i) } &\\text{Quotient} = 4x^2 - 5x + 10, \\quad \\text{Remainder} = -17 \\\\ \\text{(ii) } &\\text{Quotient} = x^2 - 4x + 8, \\quad \\text{Remainder} = -4x - 15 \\end{aligned}'
    },

    // Example 3.35
    {
      n: 35,
      ref: makeRef(110, 116, 117, 123),
      title: { en: 'Synthetic Division by (x + 3)', ta: '(x + 3)-ஆல் தொகுமுறை வகுத்தல்' },
      q: {
        en: 'Find the quotient and remainder when p(x) = 3x³ − 2x² + 7x − 5 is divided by d(x) = x + 3 using synthetic division.',
        ta: 'p(x) = 3x³ − 2x² + 7x − 5-ஐ d(x) = x + 3-ஆல் தொகுமுறை வகுத்தலைப் பயன்படுத்தி ஈவு மற்றும் மீதி காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Standard synthetic division with zero −3.' },
      steps: [
        step(
          'Quick Solution Plan: Write the coefficients [3, −2, 7, −5] and use the zero of x + 3 (which is −3) in synthetic division.',
          'விரைவுத் தீர்வு: கெழுக்கள் [3, −2, 7, −5] மற்றும் வகுத்தியின் பூஜ்ஜியம் −3 கொண்டு தொகுமுறை வகுத்தல் செய்க.',
          'Zero of x + 3 is x = −3; coefficients: 3, −2, 7, −5',
          'x + 3 = 0 \\implies x = -3'
        ),
        step(
          'Perform synthetic division: bring down 3; multiply by −3 → −9, add to −2 → −11; multiply by −3 → 33, add to 7 → 40; multiply by −3 → −120, add to −5 → −125.',
          'தொகுமுறை வகுத்தல்: 3; (−3)(3) = −9, −2 − 9 = −11; (−3)(−11) = 33, 7 + 33 = 40; (−3)(40) = −120, −5 − 120 = −125.',
          'Third row: 3, −11, 40 | −125',
          '\\begin{array}{r|rrrr} -3 & 3 & -2 & 7 & -5 \\\\ & 0 & -9 & 33 & -120 \\\\ \\hline & 3 & -11 & 40 & -125 \\end{array}'
        ),
        step(
          'Understand Deeply — The first three numbers [3, −11, 40] give the quotient 3x² − 11x + 40, and the last number −125 is the remainder (matching p(−3) = −125).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முதல் மூன்று எண்கள் [3, −11, 40] ஈவு 3x² − 11x + 40-ஐயும், கடைசி எண் −125 மீதியையும் தருகின்றன.',
          'Quotient = 3x² − 11x + 40, Remainder = −125',
          '\\text{Quotient} = 3x^2 - 11x + 40, \\qquad \\text{Remainder} = -125'
        )
      ],
      answer: 'Quotient = 3x² − 11x + 40, Remainder = −125.',
      answerTa: 'ஈவு = 3x² − 11x + 40, மீதி = −125.',
      answerLatex: '\\text{Quotient} = 3x^2 - 11x + 40, \\qquad \\text{Remainder} = -125'
    },

    // Example 3.36
    {
      n: 36,
      ref: makeRef(111, 117, 118, 124),
      title: { en: 'Synthetic Division by (3x + 1)', ta: '(3x + 1)-ஆல் தொகுமுறை வகுத்தல்' },
      q: {
        en: 'Find the quotient and remainder when (3x³ − 4x² − 5) is divided by (3x + 1) using synthetic division.',
        ta: '(3x³ − 4x² − 5)-ஐ (3x + 1)-ஆல் தொகுமுறை வகுத்தலில் வகுத்து ஈவு மற்றும் மீதி காண்க.'
      },
      difficulty: { level: 'medium', basis: 'Synthetic division with fractional root −1/3 and scaling quotient by 1/3.' },
      steps: [
        step(
          'Quick Solution Plan: Insert 0x for the missing x-term: [3, −4, 0, −5]. Use the root −1/3 of 3x + 1 = 0, then divide the resulting quotient coefficients by 3.',
          'விரைவுத் தீர்வு: விடுபட்ட x-உறுப்பிற்கு 0 இட்டு [3, −4, 0, −5] என எழுதி, 3x + 1 = 0 ⇒ x = −1/3 கொண்டு தொகுமுறை வகுத்தல் செய்து ஈவை 3-ஆல் வகுக்கவும்.',
          'p(x) = 3x³ − 4x² + 0x − 5; root = −1/3',
          '3x + 1 = 0 \\implies x = -\\dfrac{1}{3}'
        ),
        step(
          'Run synthetic division with −1/3: third row gives [3, −5, 5/3 | −50/9].',
          '−1/3 கொண்டு தொகுமுறை வகுத்தல் செய்ய மூன்றாவது வரிசை [3, −5, 5/3 | −50/9] கிடைக்கும்.',
          '3x³ − 4x² − 5 = (x + 1/3)(3x² − 5x + 5/3) − 50/9',
          '3x^3 - 4x^2 - 5 = \\left(x + \\dfrac{1}{3}\\right)\\left(3x^2 - 5x + \\dfrac{5}{3}\\right) - \\dfrac{50}{9}'
        ),
        step(
          'Rewrite (x + 1/3) = (3x + 1)/3 and divide the quotient by 3: Quotient = x² − (5/3)x + 5/9, Remainder = −50/9.',
          '(x + 1/3) = (3x + 1)/3 என்பதால் ஈவை 3-ஆல் வகுக்க: ஈவு = x² − (5/3)x + 5/9, மீதி = −50/9.',
          'Quotient = x² − (5/3)x + 5/9, Remainder = −50/9',
          '3x^3 - 4x^2 - 5 = (3x + 1)\\left(x^2 - \\dfrac{5}{3}x + \\dfrac{5}{9}\\right) - \\dfrac{50}{9}'
        ),
        step(
          'Understand Deeply — Synthetic division directly divides by (x + 1/3), so when the divisor is 3(x + 1/3) = 3x + 1, we divide the quotient by 3 while the remainder −50/9 stays unchanged.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தொகுமுறை வகுத்தல் (x + 1/3)-ஆல் வகுப்பதால் கிடைக்கும் ஈவை 3-ஆல் வகுக்க வேண்டும்; ஆனால் மீதி −50/9 மாறாது.',
          'Q = x² − (5/3)x + 5/9, R = −50/9',
          '\\text{Quotient} = x^2 - \\dfrac{5}{3}x + \\dfrac{5}{9}, \\qquad \\text{Remainder} = -\\dfrac{50}{9}'
        )
      ],
      answer: 'Quotient = x² − (5/3)x + 5/9, Remainder = −50/9.',
      answerTa: 'ஈவு = x² − (5/3)x + 5/9, மீதி = −50/9.',
      answerLatex: '\\text{Quotient} = x^2 - \\dfrac{5}{3}x + \\dfrac{5}{9}, \\qquad \\text{Remainder} = -\\dfrac{50}{9}'
    },

    // Example 3.37
    {
      n: 37,
      ref: makeRef(112, 118, 119, 125),
      title: { en: 'Finding Unknown Quotient Coefficients via Synthetic Division', ta: 'தொகுமுறை வகுத்தல் மூலம் ஈவின் கெழுக்கள் காணுதல்' },
      q: {
        en: 'If the quotient on dividing x⁴ + 10x³ + 35x² + 50x + 29 by (x + 4) is x³ − ax² + bx + 6, then find the value of a, b and also remainder.',
        ta: 'x⁴ + 10x³ + 35x² + 50x + 29-ஐ (x + 4)-ஆல் வகுக்கும்போது கிடைக்கும் ஈவு x³ − ax² + bx + 6 எனில், a, b ஆகியவற்றின் மதிப்புகளையும் மீதியையும் காண்க.'
      },
      difficulty: { level: 'medium', basis: 'Synthetic division by −4 and matching coefficients.' },
      steps: [
        step(
          'Quick Solution Plan: Perform synthetic division on [1, 10, 35, 50, 29] with x = −4, then match the quotient polynomial against x³ − ax² + bx + 6.',
          'விரைவுத் தீர்வு: −4 கொண்டு [1, 10, 35, 50, 29]-ஐத் தொகுமுறை வகுத்தல் செய்து, கிடைக்கும் ஈவை x³ − ax² + bx + 6 உடன் ஒப்பிடுக.',
          'x + 4 = 0 ⇒ x = −4',
          'x + 4 = 0 \\implies x = -4'
        ),
        step(
          'Synthetic division with −4 gives third row: [1, 6, 11, 6 | 5]. So Quotient = x³ + 6x² + 11x + 6 and Remainder = 5.',
          '−4 கொண்டு வகுக்க மூன்றாவது வரிசை [1, 6, 11, 6 | 5] கிடைக்கும். எனவே ஈவு = x³ + 6x² + 11x + 6, மீதி = 5.',
          'Quotient = x³ + 6x² + 11x + 6, Remainder = 5',
          '\\begin{array}{r|rrrrr} -4 & 1 & 10 & 35 & 50 & 29 \\\\ & 0 & -4 & -24 & -44 & -24 \\\\ \\hline & 1 & 6 & 11 & 6 & 5 \\end{array}'
        ),
        step(
          'Compare x³ + 6x² + 11x + 6 with x³ − ax² + bx + 6: −a = 6 ⇒ a = −6, and b = 11.',
          'x³ + 6x² + 11x + 6-ஐ x³ − ax² + bx + 6 உடன் ஒப்பிட: −a = 6 ⇒ a = −6, மற்றும் b = 11.',
          'a = −6, b = 11, Remainder = 5',
          '-a = 6 \\implies a = -6, \\qquad b = 11, \\qquad \\text{Remainder} = 5'
        ),
        step(
          'Understand Deeply — Watch the minus sign in −ax²: matching +6x² with −ax² gives −a = 6, so a = −6.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — −ax²-இல் உள்ள எதிர் குறியைக் கவனிக்க வேண்டும்: −a = 6 என்பதால் a = −6 ஆகும்.',
          'a = −6, b = 11, remainder = 5',
          'a = -6, \\quad b = 11, \\quad \\text{remainder} = 5'
        )
      ],
      answer: 'a = −6, b = 11, and remainder = 5.',
      answerTa: 'a = −6, b = 11 மற்றும் மீதி = 5.',
      answerLatex: 'a = -6, \\qquad b = 11, \\qquad \\text{remainder} = 5'
    },

    // Example 3.38
    {
      n: 38,
      ref: makeRef(112, 118, 119, 125),
      title: { en: 'Factor Tests for (x − 1) and (x + 1)', ta: '(x − 1) மற்றும் (x + 1) காரணிகளா என நிறுவுதல்' },
      q: {
        en: '(i) Prove that (x − 1) is a factor of x³ − 7x² + 13x − 7. (ii) Prove that (x + 1) is a factor of x³ + 7x² + 13x + 7.',
        ta: '(i) x³ − 7x² + 13x − 7-க்கு (x − 1) ஒரு காரணி என நிறுவுக. (ii) x³ + 7x² + 13x + 7-க்கு (x + 1) ஒரு காரணி என நிறுவுக.'
      },
      difficulty: { level: 'easy', basis: 'Using sum-of-coefficients tests for (x − 1) and (x + 1).' },
      steps: [
        step(
          'Quick Solution Plan: (x − 1) is a factor iff the sum of all coefficients is 0; (x + 1) is a factor iff the sum of even-power coefficients equals the sum of odd-power coefficients.',
          'விரைவுத் தீர்வு: அனைத்துக் கெழுக்களின் கூடுதல் 0 எனில் (x − 1) காரணி; இரட்டைப் படை மற்றும் ஒற்றைப் படை அடுக்குகளின் கெழுக்களின் கூடுதல் சமம் எனில் (x + 1) காரணி.',
          'p(1) = sum of coefficients; p(−1) = even − odd',
          'p(1) = \\sum \\text{all coeffs}, \\qquad p(-1) = \\sum \\text{even} - \\sum \\text{odd}'
        ),
        step(
          '(i) Sum of coefficients = 1 − 7 + 13 − 7 = 0, so (x − 1) is a factor of x³ − 7x² + 13x − 7.',
          '(i) கெழுக்களின் கூடுதல் = 1 − 7 + 13 − 7 = 0; எனவே (x − 1) ஒரு காரணியாகும்.',
          '1 − 7 + 13 − 7 = 0 ⇒ (x − 1) is a factor',
          '1 - 7 + 13 - 7 = 0 \\implies (x - 1) \\text{ is a factor}'
        ),
        step(
          '(ii) Even-power + constant = 7 + 7 = 14; odd-power = 1 + 13 = 14. Since both equal 14, (x + 1) is a factor of x³ + 7x² + 13x + 7.',
          '(ii) இரட்டைப் படை மற்றும் மாறிலி = 7 + 7 = 14; ஒற்றைப் படை = 1 + 13 = 14. இரண்டும் சமம் என்பதால் (x + 1) ஒரு காரணியாகும்.',
          '7 + 7 = 14 and 1 + 13 = 14 ⇒ (x + 1) is a factor',
          '7 + 7 = 1 + 13 = 14 \\implies (x + 1) \\text{ is a factor}'
        ),
        step(
          'Understand Deeply — These two coefficient shortcuts are simply p(1) = 0 and p(−1) = 0 in disguise.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இவ்விரு குறுக்குவழிகளும் p(1) = 0 மற்றும் p(−1) = 0 என்பதன் நேரடி வடிவங்களாகும்.',
          'Proved for both (x − 1) and (x + 1)',
          '\\text{Both factors proved}'
        )
      ],
      answer: 'Proved: (i) sum of coefficients is 0, so (x − 1) is a factor; (ii) even-power and odd-power coefficient sums both equal 14, so (x + 1) is a factor.',
      answerTa: 'நிறுவப்பட்டது: (i) கெழுக்களின் கூடுதல் 0 என்பதால் (x − 1) ஒரு காரணி; (ii) இரட்டை மற்றும் ஒற்றை அடுக்கு கெழுக்களின் கூடுதல் 14 எனச் சமம் என்பதால் (x + 1) ஒரு காரணி.',
      answerLatex: '\\text{(i) } p(1)=0 \\implies (x-1)\\text{ is a factor}; \\qquad \\text{(ii) } p(-1)=0 \\implies (x+1)\\text{ is a factor}'
    },

    // Example 3.39
    {
      n: 39,
      ref: makeRef(112, 118, 119, 125),
      title: { en: 'Factorising a Cubic Polynomial x³ + 13x² + 32x + 20', ta: 'x³ + 13x² + 32x + 20 என்ற முப்படிப் பல்லுறுப்புக்கோவையைக் காரணிப்படுத்துதல்' },
      q: { en: 'Factorise x³ + 13x² + 32x + 20 into linear factors.', ta: 'x³ + 13x² + 32x + 20-ஐ ஒருபடிக் காரணிகளாகக் காரணிப்படுத்துக.' },
      difficulty: { level: 'medium', basis: 'Finding first root −1, reducing to quadratic via synthetic division, and factoring.' },
      steps: [
        step(
          'Quick Solution Plan: Test x = 1 and x = −1 first. Once a linear factor is found, use synthetic division to reduce the cubic to a quadratic, then factor the quadratic.',
          'விரைவுத் தீர்வு: x = 1 மற்றும் x = −1-ஐச் சோதித்து முதல் காரணியைக் கண்டு, தொகுமுறை வகுத்தல் மூலம் இருபடிக் கோவையாக்கி மேலும் காரணிப்படுத்தவும்.',
          'p(x) = x³ + 13x² + 32x + 20',
          'p(x) = x^3 + 13x^2 + 32x + 20'
        ),
        step(
          'Sum of all coefficients = 1 + 13 + 32 + 20 = 66 ≠ 0, so (x − 1) is not a factor. Even + constant = 13 + 20 = 33 and odd = 1 + 32 = 33, so (x + 1) is a factor.',
          'அனைத்துக் கெழுக்களின் கூடுதல் 66 ≠ 0; ஆனால் 13 + 20 = 33 மற்றும் 1 + 32 = 33 சமம் என்பதால் (x + 1) ஒரு காரணியாகும்.',
          'p(−1) = 0 ⇒ (x + 1) is a factor',
          '13 + 20 = 1 + 32 = 33 \\implies (x + 1) \\text{ is a factor}'
        ),
        step(
          'Use synthetic division with −1 to get quotient x² + 12x + 20, then factor x² + 12x + 20 = (x + 2)(x + 10).',
          '−1 கொண்டு தொகுமுறை வகுத்தல் செய்ய ஈவு x² + 12x + 20 கிடைக்கும்; அதனை (x + 2)(x + 10) எனக் காரணிப்படுத்தவும்.',
          'x³ + 13x² + 32x + 20 = (x + 1)(x² + 12x + 20) = (x + 1)(x + 2)(x + 10)',
          '\\begin{aligned} p(x) &= (x + 1)(x^2 + 12x + 20) \\\\ &= (x + 1)(x + 2)(x + 10) \\end{aligned}'
        ),
        step(
          'Understand Deeply — Product of constant terms: 1 × 2 × 10 = 20, and sum of roots: −1 − 2 − 10 = −13 (matching +13x²).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மாறிலிகளின் பெருக்கல் 1 × 2 × 10 = 20 மற்றும் கூடுதல் 1 + 2 + 10 = 13.',
          '(x + 1)(x + 2)(x + 10)',
          '(x + 1)(x + 2)(x + 10)'
        )
      ],
      answer: '(x + 1)(x + 2)(x + 10)',
      answerTa: '(x + 1)(x + 2)(x + 10)',
      answerLatex: '(x + 1)(x + 2)(x + 10)'
    },

    // Example 3.40
    {
      n: 40,
      ref: makeRef(113, 119, 120, 126),
      title: { en: 'Factorising x³ − 5x² − 2x + 24', ta: 'x³ − 5x² − 2x + 24-ஐக் காரணிப்படுத்துதல்' },
      q: { en: 'Factorise x³ − 5x² − 2x + 24.', ta: 'x³ − 5x² − 2x + 24-ஐக் காரணிப்படுத்துக.' },
      difficulty: { level: 'medium', basis: 'Trial-and-error root search among divisors of 24, then synthetic division.' },
      steps: [
        step(
          'Quick Solution Plan: Test integer divisors of 24 (±1, ±2, …) until p(r) = 0, divide out (x − r) by synthetic division, and factor the resulting quadratic.',
          'விரைவுத் தீர்வு: 24-இன் வகுத்திகளான ±1, ±2,… ஆகியவற்றைச் சோதித்து p(r) = 0 தரும் மூலத்தைக் கண்டு, தொகுமுறை வகுத்தல் மூலம் காரணிப்படுத்தவும்.',
          'p(x) = x³ − 5x² − 2x + 24',
          'p(x) = x^3 - 5x^2 - 2x + 24'
        ),
        step(
          'Test x = 1 (p(1) = 18 ≠ 0), x = −1 (p(−1) = 20 ≠ 0), x = 2 (p(2) = 0? No: 8 − 20 − 4 + 24 = 8 ≠ 0), x = −2: p(−2) = −8 − 20 + 4 + 24 = 0, so (x + 2) is a factor.',
          'x = 1, −1, 2 ஆகியவை 0 தரவில்லை; x = −2 எனப் பிரதியிட p(−2) = −8 − 20 + 4 + 24 = 0 என்பதால் (x + 2) ஒரு காரணி.',
          'p(−2) = 0 ⇒ (x + 2) is a factor',
          'p(-2) = (-2)^3 - 5(-2)^2 - 2(-2) + 24 = -8 - 20 + 4 + 24 = 0'
        ),
        step(
          'Divide by (x + 2) using synthetic division to get x² − 7x + 12, which factors as (x − 3)(x − 4).',
          '−2 கொண்டு தொகுமுறை வகுத்தல் செய்ய x² − 7x + 12 கிடைக்கும்; இது (x − 3)(x − 4) எனக் காரணிபடும்.',
          '(x + 2)(x² − 7x + 12) = (x + 2)(x − 3)(x − 4)',
          'x^3 - 5x^2 - 2x + 24 = (x + 2)(x^2 - 7x + 12) = (x + 2)(x - 3)(x - 4)'
        ),
        step(
          'Understand Deeply — Notice (+2)(−3)(−4) = +24 and roots −2, 3, 4 sum to 5 (matching −5x²).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (+2)(−3)(−4) = +24 மற்றும் மூலங்களின் கூடுதல் −2 + 3 + 4 = 5.',
          '(x + 2)(x − 3)(x − 4)',
          '(x + 2)(x - 3)(x - 4)'
        )
      ],
      answer: '(x + 2)(x − 3)(x − 4)',
      answerTa: '(x + 2)(x − 3)(x − 4)',
      answerLatex: '(x + 2)(x - 3)(x - 4)'
    },

    // Example 3.41
    {
      n: 41,
      ref: makeRef(114, 120, 121, 127),
      title: { en: 'Finding GCD of Algebraic Expressions', ta: 'இயற்கணிதக் கோவைகளின் மீ.பொ.வ (GCD) காணுதல்' },
      q: {
        en: 'Find GCD of the following: (i) 16x³y², 24xy³z (ii) (y³ + 1) and (y² − 1) (iii) 2x² − 18 and x² − 2x − 3 (iv) (a − b)², (b − c)³, (c − a)⁴.',
        ta: 'மீ.பொ.வ (GCD) காண்க: (i) 16x³y², 24xy³z (ii) (y³ + 1) மற்றும் (y² − 1) (iii) 2x² − 18 மற்றும் x² − 2x − 3 (iv) (a − b)², (b − c)³, (c − a)⁴.'
      },
      difficulty: { level: 'medium', basis: 'Factorising each expression completely and taking the product of lowest-power common factors.' },
      steps: [
        step(
          'Quick Solution Plan: Factorise each expression completely, then multiply the common factors raised to their lowest powers.',
          'விரைவுத் தீர்வு: ஒவ்வொரு கோவையையும் முழுமையாகக் காரணிப்படுத்தி, பொதுவான காரணிகளின் குறைந்தபட்ச அடுக்குகளைப் பெருக்கவும்.',
          'GCD = product of common factors with lowest exponents',
          '\\text{GCD} = \\text{product of common factors (lowest powers)}'
        ),
        step(
          '(i) 16x³y² = 2⁴x³y² and 24xy³z = 2³·3·xy³z ⇒ GCD = 2³xy² = 8xy². (ii) y³ + 1 = (y+1)(y²−y+1) and y² − 1 = (y+1)(y−1) ⇒ GCD = y + 1.',
          '(i) GCD = 2³xy² = 8xy². (ii) y³ + 1 = (y+1)(y²−y+1), y² − 1 = (y+1)(y−1) ⇒ GCD = y + 1.',
          '(i) 8xy²; (ii) y + 1',
          '\\begin{aligned} \\text{(i) } \\text{GCD} &= 2^3 xy^2 = 8xy^2 \\\\ \\text{(ii) } \\text{GCD} &= y + 1 \\end{aligned}'
        ),
        step(
          '(iii) 2x² − 18 = 2(x + 3)(x − 3) and x² − 2x − 3 = (x − 3)(x + 1) ⇒ GCD = x − 3. (iv) (a − b)², (b − c)³, (c − a)⁴ have no common factor other than 1 ⇒ GCD = 1.',
          '(iii) 2(x+3)(x−3) மற்றும் (x−3)(x+1) ⇒ GCD = x − 3. (iv) பொதுக் காரணி இல்லை என்பதால் GCD = 1.',
          '(iii) x − 3; (iv) 1',
          '\\begin{aligned} \\text{(iii) } \\text{GCD} &= x - 3 \\\\ \\text{(iv) } \\text{GCD} &= 1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Just like coprime integers, polynomials with no common non-constant factor have GCD = 1.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சார்பகா எண்களைப் போலவே, பொதுக் காரணி இல்லாத பல்லுறுப்புக்கோவைகளின் மீ.பொ.வ 1 ஆகும்.',
          '(i) 8xy², (ii) y+1, (iii) x−3, (iv) 1',
          '8xy^2,\\quad y+1,\\quad x-3,\\quad 1'
        )
      ],
      answer: '(i) 8xy²; (ii) (y + 1); (iii) (x − 3); (iv) 1.',
      answerTa: '(i) 8xy²; (ii) (y + 1); (iii) (x − 3); (iv) 1.',
      answerLatex: '\\text{(i) } 8xy^2,\\quad \\text{(ii) } (y+1),\\quad \\text{(iii) } (x-3),\\quad \\text{(iv) } 1'
    },

    // Example 3.42
    {
      n: 42,
      ref: makeRef(117, 123, 124, 130),
      title: { en: 'Drawing Graphs of Linear Equations', ta: 'நேரிய சமன்பாடுகளின் வரைபடம் வரைதல்' },
      q: { en: 'Draw the graph for the following: (i) y = 3x − 1 (ii) y = (2/3)x + 3.',
        ta: 'பின்வருவனவற்றிற்கு வரைபடம் வரைக: (i) y = 3x − 1 (ii) y = (2/3)x + 3.' },
      diagram: { kind: 'graph', example: '3.42' },
      difficulty: { level: 'easy', basis: 'Computing a table of 3 points for each line and plotting.' },
      steps: [
        step(
          'Quick Solution Plan: Choose convenient x-values (multiples of 3 in (ii) to keep y an integer), compute y, plot the ordered pairs, and draw the straight line.',
          'விரைவுத் தீர்வு: வசதியான x மதிப்புகளைத் தேர்ந்தெடுத்து ((ii)-இல் 3-இன் மடங்குகள்) y மதிப்புகளைக் கண்டு, புள்ளிகளைக் குறித்து நேர்க்கோடு வரைக.',
          '(i) y = 3x − 1; (ii) y = (2/3)x + 3',
          '\\text{(i) } y = 3x - 1, \\qquad \\text{(ii) } y = \\dfrac{2}{3}x + 3'
        ),
        step(
          '(i) For y = 3x − 1, take x = −1, 0, 1: points are (−1, −4), (0, −1), (1, 2).',
          '(i) y = 3x − 1-க்கு x = −1, 0, 1 எனில் புள்ளிகள் (−1, −4), (0, −1), (1, 2).',
          '(−1, −4), (0, −1), (1, 2)',
          'x = -1, 0, 1 \\implies (-1, -4),\\ (0, -1),\\ (1, 2)'
        ),
        step(
          '(ii) For y = (2/3)x + 3, take x = −3, 0, 3 (multiples of 3): points are (−3, 1), (0, 3), (3, 5).',
          '(ii) y = (2/3)x + 3-க்கு x = −3, 0, 3 எனில் புள்ளிகள் (−3, 1), (0, 3), (3, 5).',
          '(−3, 1), (0, 3), (3, 5)',
          'x = -3, 0, 3 \\implies (-3, 1),\\ (0, 3),\\ (3, 5)'
        ),
        step(
          'Understand Deeply — Choosing x as multiples of the denominator 3 avoids fractional y-coordinates and makes plotting exact.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பகுதி 3-இன் மடங்குகளை x ஆகத் தேர்ந்தெடுப்பதால் y முழு எண்களாகக் கிடைத்துப் புள்ளிகளைத் துல்லியமாகக் குறிக்க முடிகிறது.',
          'Straight lines plotted through the 3 points each',
          '\\text{Two straight lines plotted}'
        )
      ],
      answer: '(i) Line through (−1, −4), (0, −1), (1, 2); (ii) Line through (−3, 1), (0, 3), (3, 5).',
      answerTa: '(i) (−1, −4), (0, −1), (1, 2) வழியே செல்லும் கோடு; (ii) (−3, 1), (0, 3), (3, 5) வழியே செல்லும் கோடு.',
      answerLatex: '\\text{(i) } (-1,-4),(0,-1),(1,2); \\qquad \\text{(ii) } (-3,1),(0,3),(3,5)'
    },

    // Example 3.43
    {
      n: 43,
      ref: makeRef(120, 126, 128, 134),
      title: { en: 'Checking a Solution of Simultaneous Equations', ta: 'ஒருங்கமை சமன்பாடுகளின் தீர்வைச் சரிபார்த்தல்' },
      q: {
        en: 'Check whether (5, −1) is a solution of the simultaneous equations x − 2y = 7 and 2x + 3y = 7.',
        ta: 'x − 2y = 7 மற்றும் 2x + 3y = 7 என்ற ஒருங்கமை சமன்பாடுகளுக்கு (5, −1) ஒரு தீர்வாகுமா எனச் சரிபார்க்கவும்.'
      },
      difficulty: { level: 'easy', basis: 'Substituting x = 5, y = −1 into both equations.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute x = 5 and y = −1 into both equations; (5, −1) is a solution only if both LHS values equal 7.',
          'விரைவுத் தீர்வு: x = 5, y = −1 என இரு சமன்பாடுகளிலும் பிரதியிட்டு இரண்டும் 7 தருகிறதா எனச் சரிபார்க்கவும்.',
          'x − 2y = 7, 2x + 3y = 7 at (5, −1)',
          'x = 5, \\quad y = -1'
        ),
        step(
          'Check both equations: 5 − 2(−1) = 5 + 2 = 7 (true) and 2(5) + 3(−1) = 10 − 3 = 7 (true).',
          'இரு சமன்பாடுகளையும் சரிபார்க்க: 5 − 2(−1) = 7 மற்றும் 2(5) + 3(−1) = 7.',
          '5 − 2(−1) = 7; 2(5) + 3(−1) = 7',
          '\\begin{aligned} x - 2y &= 5 - 2(-1) = 5 + 2 = 7 \\\\ 2x + 3y &= 2(5) + 3(-1) = 10 - 3 = 7 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Both equations hold simultaneously, so (5, −1) is the common point (intersection) of the two lines.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு சமன்பாடுகளும் நிறைவு செய்யப்படுவதால் (5, −1) ஒரு தீர்வாகும்.',
          '(5, −1) is a solution',
          '(5, -1) \\text{ is a solution.}'
        )
      ],
      answer: 'Yes, (5, −1) is a solution of the given simultaneous equations.',
      answerTa: 'ஆம், (5, −1) என்பது கொடுக்கப்பட்ட சமன்பாடுகளின் தீர்வாகும்.',
      answerLatex: '\\text{Yes, } (5, -1) \\text{ is a solution.}'
    },

    // Example 3.44
    {
      n: 44,
      ref: makeRef(121, 127, 129, 135),
      title: { en: 'Graphical Solution: Intersecting Lines', ta: 'வரைபட முறைத் தீர்வு: வெட்டும் கோடுகள்' },
      q: {
        en: 'Use graphical method to solve the following system of equations: x + y = 5; 2x − y = 4.',
        ta: 'வரைபட முறையில் தீர்க்க: x + y = 5; 2x − y = 4.'
      },
      diagram: { kind: 'graph', example: '3.44' },
      difficulty: { level: 'medium', basis: 'Plotting both lines via intercepts and reading the intersection (3, 2).' },
      steps: [
        step(
          'Quick Solution Plan: Find two points (intercepts) for each line, plot both lines on the same axes, and read their intersection point.',
          'விரைவுத் தீர்வு: ஒவ்வொரு கோட்டிற்கும் இரு புள்ளிகளைக் கண்டு வரைபடத்தில் வரைந்து, அவை வெட்டும் புள்ளியைத் தீர்வாகப் படிக்கவும்.',
          'x + y = 5, 2x − y = 4',
          'x + y = 5, \\qquad 2x - y = 4'
        ),
        step(
          'For x + y = 5: (0, 5) and (5, 0). For 2x − y = 4: (0, −4) and (2, 0).',
          'x + y = 5-க்கு (0, 5), (5, 0). 2x − y = 4-க்கு (0, −4), (2, 0).',
          'Line 1: (0, 5), (5, 0); Line 2: (0, −4), (2, 0)',
          '\\text{Line 1: }(0,5),(5,0); \\qquad \\text{Line 2: }(0,-4),(2,0)'
        ),
        step(
          'The two lines intersect at (3, 2), so x = 3, y = 2.',
          'இரு கோடுகளும் (3, 2) என்ற புள்ளியில் வெட்டுகின்றன; எனவே x = 3, y = 2.',
          'Intersection = (3, 2) ⇒ x = 3, y = 2',
          '\\text{Intersection} = (3, 2) \\implies x = 3, \\quad y = 2'
        ),
        step(
          'Understand Deeply — Check: 3 + 2 = 5 and 2(3) − 2 = 4, confirming (3, 2) is the unique solution.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 3 + 2 = 5 மற்றும் 2(3) − 2 = 4.',
          'x = 3, y = 2',
          'x = 3, \\quad y = 2'
        )
      ],
      answer: 'x = 3, y = 2 (point of intersection (3, 2)).',
      answerTa: 'x = 3, y = 2 (வெட்டும் புள்ளி (3, 2)).',
      answerLatex: 'x = 3, \\qquad y = 2'
    },

    // Example 3.45
    {
      n: 45,
      ref: makeRef(122, 128, 130, 136),
      title: { en: 'Graphical Solution: Parallel Lines (No Solution)', ta: 'வரைபட முறைத் தீர்வு: இணை கோடுகள் (தீர்வு இல்லை)' },
      q: {
        en: 'Use graphical method to solve the following system of equations: 3x + 2y = 6; 6x + 4y = 8.',
        ta: 'வரைபட முறையில் தீர்க்க: 3x + 2y = 6; 6x + 4y = 8.'
      },
      diagram: { kind: 'graph', example: '3.45' },
      difficulty: { level: 'medium', basis: 'Plotting both lines and observing they are parallel.' },
      steps: [
        step(
          'Quick Solution Plan: Build tables of values for 3x + 2y = 6 and 6x + 4y = 8, plot both lines, and check whether they intersect.',
          'விரைவுத் தீர்வு: இரு சமன்பாடுகளுக்கும் மதிப்பு அட்டவணை அமைத்து வரைபடம் வரைந்து அவை வெட்டுகின்றனவா எனப் பார்க்கவும்.',
          '3x + 2y = 6, 6x + 4y = 8',
          '3x + 2y = 6, \\qquad 6x + 4y = 8'
        ),
        step(
          'Points for 3x + 2y = 6: (−2, 6), (0, 3), (2, 0). Points for 6x + 4y = 8: (−2, 5), (0, 2), (2, −1).',
          '3x + 2y = 6: (−2, 6), (0, 3), (2, 0). 6x + 4y = 8: (−2, 5), (0, 2), (2, −1).',
          'Parallel lines with no common point',
          '\\text{Line 1: }(-2,6),(0,3),(2,0); \\qquad \\text{Line 2: }(-2,5),(0,2),(2,-1)'
        ),
        step(
          'Understand Deeply — The two lines are parallel (same slope −3/2, different y-intercepts 3 and 2) and never meet, so the system has no solution.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இவ்விரு கோடுகளும் இணை கோடுகள் என்பதால் வெட்டிக்கொள்ளாது; எனவே தீர்வு இல்லை.',
          'No solution (parallel lines)',
          '\\text{No solution (parallel lines)}'
        )
      ],
      answer: 'No solution (the lines are parallel).',
      answerTa: 'தீர்வு இல்லை (இரு கோடுகளும் இணை கோடுகள்).',
      answerLatex: '\\text{No solution (parallel lines)}'
    },

    // Example 3.46
    {
      n: 46,
      ref: makeRef(122, 128, 130, 136),
      title: { en: 'Graphical Solution: Coincident Lines (Infinitely Many Solutions)', ta: 'வரைபட முறைத் தீர்வு: ஒன்றின் மீது ஒன்று பொருந்தும் கோடுகள்' },
      q: {
        en: 'Use graphical method to solve the following system of equations: y = 2x + 1; −4x + 2y = 2.',
        ta: 'வரைபட முறையில் தீர்க்க: y = 2x + 1; −4x + 2y = 2.'
      },
      diagram: { kind: 'graph', example: '3.46' },
      difficulty: { level: 'medium', basis: 'Recognizing both equations represent the same line y = 2x + 1.' },
      steps: [
        step(
          'Quick Solution Plan: Simplify −4x + 2y = 2 to y = 2x + 1, tabulate points for x = −2, −1, 0, 1, 2, and plot.',
          'விரைவுத் தீர்வு: −4x + 2y = 2-ஐ y = 2x + 1 எனச் சுருக்கி, x = −2, −1, 0, 1, 2-க்குப் புள்ளிகளைக் குறித்து வரைக.',
          '−4x + 2y = 2 ⇒ 2y = 4x + 2 ⇒ y = 2x + 1',
          '-4x + 2y = 2 \\implies y = 2x + 1'
        ),
        step(
          'Both equations produce the identical points (−2, −3), (−1, −1), (0, 1), (1, 3), (2, 5) and lie on the exact same line.',
          'இரு சமன்பாடுகளும் (−2, −3), (−1, −1), (0, 1), (1, 3), (2, 5) என்ற ஒரே புள்ளிகளைத் தந்து ஒரே நேர்க்கோட்டில் அமைகின்றன.',
          'Coincident lines ⇒ infinitely many solutions',
          '\\text{Both lines coincide} \\implies \\text{infinitely many solutions}'
        ),
        step(
          'Understand Deeply — Every point (x, 2x + 1) on the line satisfies both equations simultaneously.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கோட்டின் மீதுள்ள ஒவ்வொரு புள்ளியும் (x, 2x + 1) இரு சமன்பாடுகளுக்கும் தீர்வாக அமையும்.',
          'Infinitely many solutions',
          '\\text{Infinitely many solutions}'
        )
      ],
      answer: 'Infinitely many solutions (the two equations represent the same coincident line y = 2x + 1).',
      answerTa: 'எண்ணற்ற தீர்வுகள் (இரு சமன்பாடுகளும் y = 2x + 1 என்ற ஒரே நேர்க்கோட்டைக் குறிக்கின்றன).',
      answerLatex: '\\text{Infinitely many solutions (coincident lines)}'
    },

    // Example 3.47
    {
      n: 47,
      ref: makeRef(123, 129, 131, 137),
      title: { en: 'Rectangle Dimensions by Graphical Method', ta: 'வரைபட முறையில் செவ்வகத்தின் பரிமாணங்கள் காணுதல்' },
      q: {
        en: 'The perimeter of a rectangle is 36 metres and the length is 2 metres more than three times the width. Find the dimension of rectangle by using the method of graph.',
        ta: 'ஒரு செவ்வகத்தின் சுற்றளவு 36 மீ மற்றும் நீளமானது அகலத்தின் மூன்று மடங்கை விட 2 மீ அதிகம் எனில், வரைபட முறையில் செவ்வகத்தின் பரிமாணங்களைக் காண்க.'
      },
      diagram: { kind: 'graph', example: '3.47' },
      difficulty: { level: 'medium', basis: 'Formulating l = 18 − b and l = 3b + 2 and finding intersection (4, 14).' },
      steps: [
        step(
          'Quick Solution Plan: Let l be length and b be breadth. Form 2(l + b) = 36 ⇒ l = 18 − b and l = 3b + 2, plot both lines, and read their intersection.',
          'விரைவுத் தீர்வு: நீளம் l, அகலம் b என்க. l = 18 − b மற்றும் l = 3b + 2 ஆகிய சமன்பாடுகளை வரைந்து வெட்டும் புள்ளியைக் காண்க.',
          'l = 18 − b, l = 3b + 2',
          '2(l + b) = 36 \\implies l = 18 - b, \\qquad l = 3b + 2'
        ),
        step(
          'Plot points for l = 18 − b: (2, 16), (4, 14), (5, 13), (8, 10). Plot points for l = 3b + 2: (2, 8), (4, 14), (5, 17), (8, 26).',
          'l = 18 − b: (2, 16), (4, 14), (5, 13), (8, 10). l = 3b + 2: (2, 8), (4, 14), (5, 17), (8, 26).',
          'Common point = (4, 14)',
          '\\text{Intersection } (b, l) = (4, 14)'
        ),
        step(
          'Understand Deeply — Check: perimeter 2(14 + 4) = 36 m, and 3(4) + 2 = 14 m. Both conditions hold.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: சுற்றளவு 2(14 + 4) = 36 மீ, மற்றும் 3(4) + 2 = 14 மீ.',
          'Breadth = 4 m, Length = 14 m',
          'b = 4\\text{ m}, \\qquad l = 14\\text{ m}'
        )
      ],
      answer: 'Breadth = 4 m, Length = 14 m.',
      answerTa: 'அகலம் = 4 மீ, நீளம் = 14 மீ.',
      answerLatex: '\\text{Breadth } = 4\\text{ m}, \\qquad \\text{Length } = 14\\text{ m}'
    },

    // Example 3.48
    {
      n: 48,
      ref: makeRef(125, 131, 133, 139),
      title: { en: 'Solving Linear System by Substitution Method', ta: 'பிரதியிடல் முறையில் நேரிய சமன்பாடுகளைத் தீர்த்தல்' },
      q: {
        en: 'Solve the system of linear equations x + 3y = 16 and 2x − y = 4 by substitution method.',
        ta: 'x + 3y = 16 மற்றும் 2x − y = 4 என்ற சமன்பாடுகளைப் பிரதியிடல் முறையில் தீர்க்க.'
      },
      difficulty: { level: 'easy', basis: 'Expressing y = 2x − 4 from equation (2) and substituting into (1).' },
      steps: [
        step(
          'Quick Solution Plan: Express y in terms of x from 2x − y = 4 (y = 2x − 4), substitute into x + 3y = 16 to find x, then find y.',
          'விரைவுத் தீர்வு: 2x − y = 4-இலிருந்து y = 2x − 4 எனப் பெற்று x + 3y = 16-இல் பிரதியிட்டு x மற்றும் y காண்க.',
          'x + 3y = 16, 2x − y = 4 ⇒ y = 2x − 4',
          'y = 2x - 4'
        ),
        step(
          'Substitute y = 2x − 4 into x + 3y = 16: x + 3(2x − 4) = 16 ⇒ 7x − 12 = 16 ⇒ 7x = 28 ⇒ x = 4.',
          'x + 3(2x − 4) = 16 ⇒ 7x − 12 = 16 ⇒ 7x = 28 ⇒ x = 4.',
          'x = 4',
          'x + 3(2x - 4) = 16 \\implies 7x - 12 = 16 \\implies 7x = 28 \\implies x = 4'
        ),
        step(
          'Substitute x = 4 into y = 2x − 4: y = 2(4) − 4 = 4.',
          'x = 4 என y = 2x − 4-இல் பிரதியிட y = 4.',
          'y = 2(4) − 4 = 4',
          'y = 2(4) - 4 = 4'
        ),
        step(
          'Understand Deeply — Check: 4 + 3(4) = 16 and 2(4) − 4 = 4.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 4 + 3(4) = 16 மற்றும் 2(4) − 4 = 4.',
          'x = 4, y = 4',
          'x = 4, \\qquad y = 4'
        )
      ],
      answer: 'x = 4, y = 4.',
      answerTa: 'x = 4, y = 4.',
      answerLatex: 'x = 4, \\qquad y = 4'
    },

    // Example 3.49
    {
      n: 49,
      ref: makeRef(125, 131, 134, 140),
      title: { en: 'Two-Digit Number Problem by Substitution', ta: 'இரு இலக்க எண் கணக்கு (பிரதியிடல் முறை)' },
      q: {
        en: 'The sum of the digits of a given two-digit number is 5. If the digits are reversed, the new number is reduced by 27. Find the given number.',
        ta: 'ஓர் ஈரிலக்க எண்ணின் இலக்கங்களின் கூடுதல் 5. அதன் இலக்கங்கள் இடமாற்றப்பட்டால் கிடைக்கும் புதிய எண் கொடுக்கப்பட்ட எண்ணை விட 27 குறைவு எனில், கொடுக்கப்பட்ட எண்ணைக் காண்க.'
      },
      difficulty: { level: 'medium', basis: 'Setting up x + y = 5 and (10x + y) − (10y + x) = 27.' },
      steps: [
        step(
          'Quick Solution Plan: Let tens digit = x, units digit = y, so original number = 10x + y and reversed number = 10y + x. Solve x + y = 5 and 9(x − y) = 27.',
          'விரைவுத் தீர்வு: பத்தாம் இலக்கம் x, ஒன்றாம் இலக்கம் y என்க. x + y = 5 மற்றும் (10x + y) − (10y + x) = 27 ஆகியவற்றைத் தீர்க்கவும்.',
          'x + y = 5, (10x + y) − (10y + x) = 27 ⇒ x − y = 3',
          '\\begin{aligned} x + y &= 5 \\quad \\text{--- (1)} \\\\ 9x - 9y &= 27 \\implies x - y = 3 \\quad \\text{--- (2)} \\end{aligned}'
        ),
        step(
          'Substitute y = 5 − x into x − y = 3: x − (5 − x) = 3 ⇒ 2x = 8 ⇒ x = 4, and y = 5 − 4 = 1.',
          'y = 5 − x என x − y = 3-இல் பிரதியிட: 2x − 5 = 3 ⇒ x = 4, y = 1.',
          'x = 4, y = 1 ⇒ 10(4) + 1 = 41',
          'x - (5 - x) = 3 \\implies 2x = 8 \\implies x = 4, \\quad y = 1 \\implies 41'
        ),
        step(
          'Understand Deeply — Check: 4 + 1 = 5, and reversing 41 gives 14, with 41 − 14 = 27.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 4 + 1 = 5 மற்றும் 41 − 14 = 27.',
          '41',
          '41'
        )
      ],
      answer: 'The given two-digit number is 41.',
      answerTa: 'கொடுக்கப்பட்ட ஈரிலக்க எண் 41 ஆகும்.',
      answerLatex: '41'
    },

    // Example 3.50
    {
      n: 50,
      ref: makeRef(127, 133, 135, 141),
      title: { en: 'Solving Linear System by Elimination Method', ta: 'நீக்கல் முறையில் நேரிய சமன்பாடுகளைத் தீர்த்தல்' },
      q: {
        en: 'Given 4a + 3b = 65 and a + 2b = 35, solve by elimination method.',
        ta: '4a + 3b = 65 மற்றும் a + 2b = 35 ஆகியவற்றை நீக்கல் முறையில் தீர்க்க.'
      },
      difficulty: { level: 'easy', basis: 'Multiplying equation (2) by 4 to eliminate a.' },
      steps: [
        step(
          'Quick Solution Plan: Multiply a + 2b = 35 by 4 to match the 4a term in 4a + 3b = 65, subtract to find b, then back-substitute to find a.',
          'விரைவுத் தீர்வு: a + 2b = 35-ஐ 4-ஆல் பெருக்கி 4a-ஐ நீக்கி b-ஐயும், பின்னர் a-ஐயும் காண்க.',
          '4(a + 2b) = 4(35) ⇒ 4a + 8b = 140',
          '4a + 8b = 140, \\qquad 4a + 3b = 65'
        ),
        step(
          'Subtract: (4a + 8b) − (4a + 3b) = 140 − 65 ⇒ 5b = 75 ⇒ b = 15. Then a = 35 − 2(15) = 5.',
          'கழிக்க: 5b = 75 ⇒ b = 15. எனவே a = 35 − 30 = 5.',
          'b = 15, a = 5',
          '\\begin{aligned} 5b &= 75 \\implies b = 15 \\\\ a + 2(15) &= 35 \\implies a = 5 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Check: 4(5) + 3(15) = 20 + 45 = 65 and 5 + 2(15) = 35.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 4(5) + 3(15) = 65 மற்றும் 5 + 2(15) = 35.',
          'a = 5, b = 15',
          'a = 5, \\qquad b = 15'
        )
      ],
      answer: 'a = 5, b = 15.',
      answerTa: 'a = 5, b = 15.',
      answerLatex: 'a = 5, \\qquad b = 15'
    },

    // Example 3.51
    {
      n: 51,
      ref: makeRef(127, 133, 136, 142),
      title: { en: 'Solving Equations Reducible to Linear Form', ta: 'நேரிய வடிவிற்கு மாற்றத்தக்க சமன்பாடுகளைத் தீர்த்தல்' },
      q: {
        en: 'Solve for x and y: 8x − 3y = 5xy, 6x − 5y = −2xy by the method of elimination.',
        ta: '8x − 3y = 5xy மற்றும் 6x − 5y = −2xy ஆகிய சமன்பாடுகளை நீக்கல் முறையில் தீர்க்க.'
      },
      difficulty: { level: 'difficult', basis: 'Handling both the (0, 0) solution and dividing by xy ≠ 0 to substitute a = 1/x, b = 1/y.' },
      steps: [
        step(
          'Quick Solution Plan: First check (0, 0): x = 0, y = 0 satisfies both equations. For non-zero solutions, divide both equations by xy and substitute a = 1/x, b = 1/y.',
          'விரைவுத் தீர்வு: முதலில் (0, 0) ஒரு தீர்வு எனக் காண்க. x ≠ 0, y ≠ 0 எனில் இரு சமன்பாடுகளையும் xy-ஆல் வகுத்து a = 1/x, b = 1/y எனப் பிரதியிடுக.',
          '(0, 0) is a solution; for xy ≠ 0, divide by xy',
          '8b - 3a = 5, \\qquad 6b - 5a = -2 \\quad (a = \\tfrac{1}{x},\\ b = \\tfrac{1}{y})'
        ),
        step(
          'Eliminate a: multiply (1) by 5 (40b − 15a = 25) and (2) by 3 (18b − 15a = −6), then subtract.',
          'a-ஐ நீக்க: 5(8b − 3a) = 25 மற்றும் 3(6b − 5a) = −6 ஆகியவற்றைக் கழிக்கவும்.',
          '22b = 31 ⇒ b = 31/22 ⇒ y = 22/31',
          '\\begin{aligned} 40b - 15a &= 25 \\\\ 18b - 15a &= -6 \\\\ \\hline 22b &= 31 \\implies b = \\dfrac{31}{22} \\implies y = \\dfrac{22}{31} \\end{aligned}'
        ),
        step(
          'Back-substitute b = 31/22 into 8b − 3a = 5 to find a = 23/11, so x = 11/23.',
          'b = 31/22 எனப் பிரதியிட a = 23/11, எனவே x = 11/23.',
          'a = 23/11 ⇒ x = 11/23',
          '3a = 8\\left(\\dfrac{31}{22}\\right) - 5 = \\dfrac{124 - 55}{11} = \\dfrac{69}{11} \\implies a = \\dfrac{23}{11} \\implies x = \\dfrac{11}{23}'
        ),
        step(
          'Understand Deeply — Never divide by xy without first checking xy = 0; otherwise you would lose the valid solution (0, 0)!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — xy-ஆல் வகுப்பதற்கு முன் xy = 0 நிலையைச் சரிபார்க்காவிட்டால் (0, 0) என்ற தீர்வு விடுபட்டுவிடும்.',
          '(0, 0) and (11/23, 22/31)',
          '(0, 0) \\quad \\text{and} \\quad \\left(\\dfrac{11}{23},\\ \\dfrac{22}{31}\\right)'
        )
      ],
      answer: '(0, 0) and (11/23, 22/31).',
      answerTa: '(0, 0) மற்றும் (11/23, 22/31).',
      answerLatex: '(0, 0) \\quad \\text{and} \\quad \\left(\\dfrac{11}{23},\\ \\dfrac{22}{31}\\right)'
    },

    // Example 3.52
    {
      n: 52,
      ref: makeRef(129, 135, 137, 143),
      title: { en: 'Solving by Cross-Multiplication Method', ta: 'குறுக்குப் பெருக்கல் முறையில் தீர்த்தல்' },
      q: {
        en: 'Solve 3x − 4y = 10 and 4x + 3y = 5 by the method of cross multiplication.',
        ta: '3x − 4y = 10 மற்றும் 4x + 3y = 5 ஆகியவற்றைக் குறுக்குப் பெருக்கல் முறையில் தீர்க்க.'
      },
      difficulty: { level: 'medium', basis: 'Standard cross-multiplication formula in a₁x + b₁y + c₁ = 0 form.' },
      steps: [
        step(
          'Quick Solution Plan: Rewrite in standard form a₁x + b₁y + c₁ = 0 and apply x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁).',
          'விரைவுத் தீர்வு: 3x − 4y − 10 = 0 மற்றும் 4x + 3y − 5 = 0 எனத் திட்ட வடிவில் எழுதி குறுக்குப் பெருக்கல் சூத்திரத்தைப் பயன்படுத்துக.',
          '3x − 4y − 10 = 0, 4x + 3y − 5 = 0',
          '3x - 4y - 10 = 0, \\qquad 4x + 3y - 5 = 0'
        ),
        step(
          'Compute the three cross-products: x/(20 − (−30)) = y/(−40 − (−15)) = 1/(9 − (−16)).',
          'குறுக்குப் பெருக்கல்களைக் கணக்கிடுக: x/50 = y/(−25) = 1/25.',
          'x/50 = y/(−25) = 1/25 ⇒ x = 2, y = −1',
          '\\begin{aligned} \\dfrac{x}{(-4)(-5) - (3)(-10)} &= \\dfrac{y}{(-10)(4) - (-5)(3)} = \\dfrac{1}{(3)(3) - (4)(-4)} \\\\ \\dfrac{x}{50} &= \\dfrac{y}{-25} = \\dfrac{1}{25} \\implies x = 2, \\quad y = -1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Check: 3(2) − 4(−1) = 10 and 4(2) + 3(−1) = 5.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 3(2) − 4(−1) = 10 மற்றும் 4(2) + 3(−1) = 5.',
          'x = 2, y = −1',
          'x = 2, \\qquad y = -1'
        )
      ],
      answer: 'x = 2, y = −1.',
      answerTa: 'x = 2, y = −1.',
      answerLatex: 'x = 2, \\qquad y = -1'
    },

    // Example 3.53
    {
      n: 53,
      ref: makeRef(129, 135, 138, 144),
      title: { en: 'Cross-Multiplication Yielding y = 0', ta: 'குறுக்குப் பெருக்கல் முறை (y = 0)' },
      q: {
        en: 'Solve by cross multiplication method: 3x + 5y = 21; −7x − 6y = −49.',
        ta: 'குறுக்குப் பெருக்கல் முறையில் தீர்க்க: 3x + 5y = 21; −7x − 6y = −49.'
      },
      difficulty: { level: 'medium', basis: 'Cross-multiplication with negative coefficients.' },
      steps: [
        step(
          'Quick Solution Plan: Write as 3x + 5y − 21 = 0 and −7x − 6y + 49 = 0, then apply cross multiplication.',
          'விரைவுத் தீர்வு: 3x + 5y − 21 = 0 மற்றும் −7x − 6y + 49 = 0 என எழுதி குறுக்குப் பெருக்கல் செய்க.',
          '3x + 5y − 21 = 0, −7x − 6y + 49 = 0',
          '3x + 5y - 21 = 0, \\qquad -7x - 6y + 49 = 0'
        ),
        step(
          'Compute x/(245 − 126) = y/(147 − 147) = 1/(−18 + 35), giving x/119 = y/0 = 1/17.',
          'x/119 = y/0 = 1/17 எனக் கிடைக்கிறது; எனவே x = 7, y = 0.',
          'x = 119/17 = 7, y = 0/17 = 0',
          '\\begin{aligned} \\dfrac{x}{(5)(49) - (-6)(-21)} &= \\dfrac{y}{(-21)(-7) - (49)(3)} = \\dfrac{1}{(3)(-6) - (-7)(5)} \\\\ \\dfrac{x}{119} &= \\dfrac{y}{0} = \\dfrac{1}{17} \\implies x = 7, \\quad y = 0 \\end{aligned}'
        ),
        step(
          'Understand Deeply — In y/0 = 1/17, the 0 under y is just shorthand for y = 0 × (1/17) = 0, not division by zero.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — y/0 = 1/17 என்பது y = 0/17 = 0 என்பதையே குறிக்கிறது.',
          'x = 7, y = 0',
          'x = 7, \\qquad y = 0'
        )
      ],
      answer: 'x = 7, y = 0.',
      answerTa: 'x = 7, y = 0.',
      answerLatex: 'x = 7, \\qquad y = 0'
    },

    // Example 3.54
    {
      n: 54,
      ref: makeRef(131, 137, 140, 146),
      title: { en: 'Consistency and Number of Solutions via Ratios', ta: 'கெழு விகிதங்கள் மூலம் ஒருங்கமைவு மற்றும் தீர்வுகளின் எண்ணிக்கை' },
      q: {
        en: 'Check whether the following system of equation is consistent or inconsistent and say how many solutions we can have if it is consistent: (i) 2x − 4y = 7, x − 3y = −2 (ii) 4x + y = 3, 8x + 2y = 6 (iii) 4x + 7 = 2y, 2x + 9 = y.',
        ta: 'பின்வரும் சமன்பாட்டுத் தொகுப்புகள் ஒருங்கமைவு உடையதா எனச் சரிபார்த்து, தீர்வுகளின் எண்ணிக்கையைக் கூறுக: (i) 2x − 4y = 7, x − 3y = −2 (ii) 4x + y = 3, 8x + 2y = 6 (iii) 4x + 7 = 2y, 2x + 9 = y.'
      },
      difficulty: { level: 'medium', basis: 'Comparing a₁/a₂, b₁/b₂, and c₁/c₂ across all three cases.' },
      steps: [
        step(
          'Quick Solution Plan: Compare ratios a₁/a₂, b₁/b₂, c₁/c₂: unequal first two ⇒ unique solution (consistent); all three equal ⇒ infinitely many (consistent); first two equal ≠ third ⇒ no solution (inconsistent).',
          'விரைவுத் தீர்வு: a₁/a₂, b₁/b₂, c₁/c₂ விகிதங்களை ஒப்பிட்டு ஒரே தீர்வு, எண்ணற்ற தீர்வுகள் அல்லது தீர்வு இல்லை எனக் காண்க.',
          'Compare a₁/a₂, b₁/b₂, c₁/c₂',
          '\\text{Compare } \\dfrac{a_1}{a_2},\\ \\dfrac{b_1}{b_2},\\ \\dfrac{c_1}{c_2}'
        ),
        step(
          '(i) a₁/a₂ = 2/1 = 2, b₁/b₂ = −4/(−3) = 4/3. Since a₁/a₂ ≠ b₁/b₂, intersecting lines: consistent with a unique solution.',
          '(i) a₁/a₂ = 2 ≠ b₁/b₂ = 4/3 என்பதால் வெட்டும் கோடுகள்: ஒருங்கமைவு உடையது, ஒரே ஒரு தீர்வு.',
          '(i) Consistent, unique solution',
          '\\text{(i) } \\dfrac{2}{1} \\neq \\dfrac{-4}{-3} \\implies \\text{Consistent, unique solution}'
        ),
        step(
          '(ii) 4/8 = 1/2 = 3/6 = 1/2. All three ratios equal ⇒ coinciding lines: consistent with infinitely many solutions.',
          '(ii) 4/8 = 1/2 = 3/6 = 1/2 என்பதால் ஒன்றின் மீது ஒன்று பொருந்தும் கோடுகள்: ஒருங்கமைவு உடையது, எண்ணற்ற தீர்வுகள்.',
          '(ii) Consistent, infinitely many solutions',
          '\\text{(ii) } \\dfrac{4}{8} = \\dfrac{1}{2} = \\dfrac{3}{6} \\implies \\text{Consistent, infinitely many solutions}'
        ),
        step(
          '(iii) Rewrite as 4x − 2y + 7 = 0 and 2x − y + 9 = 0: 4/2 = (−2)/(−1) = 2 ≠ 7/9 ⇒ parallel lines: inconsistent (no solution).',
          '(iii) 4/2 = (−2)/(−1) = 2 ≠ 7/9 என்பதால் இணை கோடுகள்: ஒருங்கமைவு அற்றது (தீர்வு இல்லை).',
          '(iii) Inconsistent, no solution',
          '\\text{(iii) } \\dfrac{4}{2} = \\dfrac{-2}{-1} \\neq \\dfrac{7}{9} \\implies \\text{Inconsistent, no solution}'
        ),
        step(
          'Understand Deeply — Always align both equations in the same order (both ax + by = c or both ax + by + c = 0) before taking ratios, as in (iii).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (iii)-இல் உள்ளது போல, விகிதங்களை எடுப்பதற்கு முன் இரு சமன்பாடுகளையும் ஒரே திட்ட வடிவில் எழுத வேண்டும்.',
          '(i) Unique; (ii) Infinitely many; (iii) No solution',
          '\\text{(i) Unique, (ii) Infinitely many, (iii) No solution}'
        )
      ],
      answer: '(i) Consistent, unique solution; (ii) Consistent, infinitely many solutions; (iii) Inconsistent, no solution.',
      answerTa: '(i) ஒருங்கமைவு உடையது, ஒரே ஒரு தீர்வு; (ii) ஒருங்கமைவு உடையது, எண்ணற்ற தீர்வுகள்; (iii) ஒருங்கமைவு அற்றது, தீர்வு இல்லை.',
      answerLatex: '\\text{(i) Consistent (unique), (ii) Consistent (infinitely many), (iii) Inconsistent (no solution)}'
    },

    // Example 3.55
    {
      n: 55,
      ref: makeRef(131, 137, 141, 147),
      title: { en: 'Condition for Unique Solution: Finding k', ta: 'ஒரே ஒரு தீர்வுக்கான நிபந்தனை: k காணுதல்' },
      q: {
        en: 'Check the value of k for which the given system of equations kx + 2y = 3; 2x − 3y = 1 has a unique solution.',
        ta: 'kx + 2y = 3; 2x − 3y = 1 என்ற சமன்பாட்டுத் தொகுப்பிற்கு ஒரே ஒரு தீர்வு கிடைக்க k-இன் மதிப்பு என்னவாக இருக்க வேண்டும்?'
      },
      difficulty: { level: 'easy', basis: 'Applying a₁/a₂ ≠ b₁/b₂.' },
      steps: [
        step(
          'Quick Solution Plan: A linear system has a unique solution iff a₁/a₂ ≠ b₁/b₂.',
          'விரைவுத் தீர்வு: ஒரே ஒரு தீர்வுக்கு a₁/a₂ ≠ b₁/b₂ என்ற நிபந்தனையைப் பயன்படுத்துக.',
          'a₁ = k, b₁ = 2; a₂ = 2, b₂ = −3',
          '\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}'
        ),
        step(
          'Substitute into k/2 ≠ 2/(−3) and solve for k.',
          'k/2 ≠ 2/(−3) எனப் பிரதியிட்டு k-ஐக் காண்க.',
          'k/2 ≠ −2/3 ⇒ k ≠ −4/3',
          '\\dfrac{k}{2} \\neq \\dfrac{2}{-3} \\implies k \\neq -\\dfrac{4}{3}'
        ),
        step(
          'Understand Deeply — Every real value of k except −4/3 gives a unique solution; at k = −4/3 the lines become parallel.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — k = −4/3 தவிர மற்ற அனைத்து மெய்யெண் மதிப்புகளுக்கும் ஒரே ஒரு தீர்வு கிடைக்கும்.',
          'k ≠ −4/3 (any real number other than −4/3)',
          'k \\in \\mathbb{R} \\setminus \\left\\{-\\dfrac{4}{3}\\right\\}'
        )
      ],
      answer: 'Any real number k ≠ −4/3.',
      answerTa: 'k ≠ −4/3 என்ற எந்த ஒரு மெய்யெண்ணும்.',
      answerLatex: 'k \\neq -\\dfrac{4}{3}'
    },

    // Example 3.56
    {
      n: 56,
      ref: makeRef(132, 138, 141, 147),
      title: { en: 'Condition for Infinitely Many Solutions: Finding k', ta: 'எண்ணற்ற தீர்வுகளுக்கான நிபந்தனை: k காணுதல்' },
      q: {
        en: 'Find the value of k, for the following system of equation has infinitely many solutions: 2x − 3y = 7; (k + 2)x − (2k + 1)y = 3(2k − 1).',
        ta: '2x − 3y = 7; (k + 2)x − (2k + 1)y = 3(2k − 1) என்ற சமன்பாட்டுத் தொகுப்பிற்கு எண்ணற்ற தீர்வுகள் இருப்பின் k-இன் மதிப்பைக் காண்க.'
      },
      difficulty: { level: 'medium', basis: 'Equating a₁/a₂ = b₁/b₂ = c₁/c₂ and verifying consistency.' },
      steps: [
        step(
          'Quick Solution Plan: Set a₁/a₂ = b₁/b₂ = c₁/c₂, solve the first pair for k, and verify that the second pair gives the same k.',
          'விரைவுத் தீர்வு: a₁/a₂ = b₁/b₂ = c₁/c₂ என வைத்து k-இன் மதிப்பைக் கண்டு, இரண்டாவது ஜோடியும் அதே k-ஐத் தருவதை உறுதி செய்க.',
          '2/(k+2) = −3/(−(2k+1)) = 7/(3(2k−1))',
          '\\dfrac{2}{k+2} = \\dfrac{-3}{-(2k+1)} = \\dfrac{7}{3(2k-1)}'
        ),
        step(
          'Solve 2/(k + 2) = 3/(2k + 1): 2(2k + 1) = 3(k + 2) ⇒ 4k + 2 = 3k + 6 ⇒ k = 4.',
          '2(2k + 1) = 3(k + 2) ⇒ 4k + 2 = 3k + 6 ⇒ k = 4.',
          'k = 4',
          '2(2k + 1) = 3(k + 2) \\implies 4k + 2 = 3k + 6 \\implies k = 4'
        ),
        step(
          'Verify with the second pair: 3/(2k + 1) = 7/(3(2k − 1)) ⇒ 9(2k − 1) = 7(2k + 1) ⇒ 4k = 16 ⇒ k = 4.',
          'இரண்டாவது ஜோடியிலும் சரிபார்க்க: 9(2k − 1) = 7(2k + 1) ⇒ 4k = 16 ⇒ k = 4.',
          'k = 4 satisfies both equalities',
          '9(2k - 1) = 7(2k + 1) \\implies 18k - 9 = 14k + 7 \\implies 4k = 16 \\implies k = 4'
        ),
        step(
          'Understand Deeply — Checking both pairs is crucial: if the second pair gave a different k, no value of k could make all three ratios equal.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு ஜோடிகளும் ஒரே k = 4-ஐத் தருவதால் மட்டுமே மூன்று விகிதங்களும் சமமாகி எண்ணற்ற தீர்வுகள் கிடைக்கும்.',
          'k = 4',
          'k = 4'
        )
      ],
      answer: 'k = 4',
      answerTa: 'k = 4',
      answerLatex: 'k = 4'
    },

    // Example 3.57
    {
      n: 57,
      ref: makeRef(132, 138, 141, 147),
      title: { en: 'Condition for No Solution: Finding k', ta: 'தீர்வு இல்லாமைக்கான நிபந்தனை: k காணுதல்' },
      q: {
        en: 'Find the value of k for which the system of linear equations 8x + 5y = 9; kx + 10y = 15 has no solution.',
        ta: '8x + 5y = 9; kx + 10y = 15 என்ற சமன்பாட்டுத் தொகுப்பிற்குத் தீர்வு இல்லையெனில், k-இன் மதிப்பைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Applying a₁/a₂ = b₁/b₂ ≠ c₁/c₂.' },
      steps: [
        step(
          'Quick Solution Plan: For no solution (parallel lines), require a₁/a₂ = b₁/b₂ ≠ c₁/c₂.',
          'விரைவுத் தீர்வு: தீர்வு இல்லை (இணை கோடுகள்) என்பதால் a₁/a₂ = b₁/b₂ ≠ c₁/c₂ என்ற நிபந்தனையைப் பயன்படுத்துக.',
          '8/k = 5/10 ≠ 9/15',
          '\\dfrac{8}{k} = \\dfrac{5}{10} \\neq \\dfrac{9}{15}'
        ),
        step(
          'Notice 5/10 = 1/2 ≠ 9/15 = 3/5 already holds. Solve 8/k = 5/10 ⇒ 5k = 80 ⇒ k = 16.',
          '5/10 = 1/2 ≠ 3/5 என்பது உண்மை. 8/k = 5/10 ⇒ 5k = 80 ⇒ k = 16.',
          '5k = 80 ⇒ k = 16',
          '\\dfrac{8}{k} = \\dfrac{5}{10} \\implies 5k = 80 \\implies k = 16'
        ),
        step(
          'Understand Deeply — At k = 16, the second equation 16x + 10y = 15 is parallel to 8x + 5y = 9 (which doubles to 16x + 10y = 18 ≠ 15).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — k = 16 எனில் 16x + 10y = 15 மற்றும் 16x + 10y = 18 ஆகியவை இணை கோடுகளாகும்.',
          'k = 16',
          'k = 16'
        )
      ],
      answer: 'k = 16',
      answerTa: 'k = 16',
      answerLatex: 'k = 16'
    }
  ];

  const records = examples.map((ex) => {
    const id = `c9-3-example-3-${ex.n}`;
    chapter.textbookQuestionIds.push(id);
    const out = {
      id,
      classNum: 9,
      chapter: 3,
      kind: 'textbook-example',
      exercise: '3.examples',
      label: {
        en: `Example 3.${ex.n}`,
        ta: `எடுத்துக்காட்டு 3.${ex.n}`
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
    return out;
  });

  grade.items.push(...records);
})();
