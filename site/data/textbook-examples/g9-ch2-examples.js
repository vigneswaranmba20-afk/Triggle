/* Class 9 · Chapter 2 · Real Numbers: TN SCERT 2025 Worked Examples 2.1–2.31.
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
      .chapters.find((c) => String(c.number) === '2');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const TOPIC = { en: 'Real Numbers', ta: 'மெய்யெண்கள்' };

  const step = (en, ta, eq, latex, mathTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (mathTa) out.mathTa = mathTa;
    return out;
  };

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 2.1
    {
      n: 1,
      ref: makeRef(43, 49, 45, 51),
      title: {
        en: 'Finding Rational Numbers Between Two Fractions',
        ta: 'இரு விகிதமுறு எண்களுக்கு இடையே விகிதமுறு எண்கள் காணுதல்'
      },
      q: {
        en: 'Find any two rational numbers between 1/2 and 2/3.',
        ta: '1/2 மற்றும் 2/3 ஆகியவற்றிற்கு இடையே உள்ள ஏதேனும் இரண்டு விகிதமுறு எண்களைக் காண்க.'
      },
      questionMath: {
        en: { latex: '\\text{Find any two rational numbers between } \\dfrac{1}{2} \\text{ and } \\dfrac{2}{3}.', display: true, fallback: 'Find any two rational numbers between 1/2 and 2/3.' },
        ta: { latex: '\\dfrac{1}{2} \\text{ மற்றும் } \\dfrac{2}{3} \\text{ இடையே இரண்டு விகிதமுறு எண்கள் காண்க.}', display: true, fallback: '1/2 மற்றும் 2/3 இடையே இரண்டு விகிதமுறு எண்கள் காண்க.' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Applying the midpoint average (a + b)/2 twice to generate intermediate rationals.'
      },
      steps: [
        step(
          'Quick Solution Plan: Use the midpoint formula (a + b)/2 to find a rational number halfway between 1/2 and 2/3, then take the midpoint between 1/2 and that new number.',
          'விரைவுத் தீர்வு: (a + b)/2 என்ற நடுப்புள்ளி சூத்திரத்தைப் பயன்படுத்தி 1/2 மற்றும் 2/3-க்கு இடையே முதல் விகிதமுறு எண்ணையும், பின்னர் 1/2-க்கும் அதற்கும் இடையே இரண்டாவது எண்ணையும் காண்க.',
          'Midpoint of a and b is (1/2)(a + b)',
          '\\text{Midpoint}(a, b) = \\dfrac{1}{2}(a + b)'
        ),
        step(
          'Find the first rational number between 1/2 and 2/3 by taking their average.',
          '1/2 மற்றும் 2/3 ஆகியவற்றின் சராசரியை எடுத்து முதல் விகிதமுறு எண்ணைக் காண்க.',
          '(1/2)(1/2 + 2/3) = (1/2)(7/6) = 7/12',
          '\\dfrac{1}{2}\\left(\\dfrac{1}{2} + \\dfrac{2}{3}\\right) = \\dfrac{1}{2}\\left(\\dfrac{3 + 4}{6}\\right) = \\dfrac{1}{2} \\cdot \\dfrac{7}{6} = \\dfrac{7}{12}'
        ),
        step(
          'Find a second rational number between 1/2 and 7/12 using the same midpoint rule.',
          'இதே நடுப்புள்ளி முறையில் 1/2 மற்றும் 7/12-க்கு இடையே உள்ள மற்றொரு விகிதமுறு எண்ணைக் காண்க.',
          '(1/2)(1/2 + 7/12) = (1/2)(13/12) = 13/24',
          '\\dfrac{1}{2}\\left(\\dfrac{1}{2} + \\dfrac{7}{12}\\right) = \\dfrac{1}{2}\\left(\\dfrac{6 + 7}{12}\\right) = \\dfrac{1}{2} \\cdot \\dfrac{13}{12} = \\dfrac{13}{24}'
        ),
        step(
          'Understand Deeply — Because the average of two distinct rational numbers always lies strictly between them, this process can be repeated endlessly (denseness of rational numbers).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு வெவ்வேறு விகிதமுறு எண்களின் சராசரி எப்போதும் அவற்றுக்கு இடையிலேயே அமையும்; எனவே இவ்வாறு எண்ணற்ற விகிதமுறு எண்களைக் காண முடியும்.',
          '1/2 < 13/24 < 7/12 < 2/3',
          '\\dfrac{1}{2} < \\dfrac{13}{24} < \\dfrac{7}{12} < \\dfrac{2}{3}'
        )
      ],
      answer: '7/12 and 13/24',
      answerTa: '7/12 மற்றும் 13/24',
      answerLatex: '\\dfrac{7}{12} \\quad \\text{and} \\quad \\dfrac{13}{24}'
    },

    // Example 2.2
    {
      n: 2,
      ref: makeRef(45, 51, 47, 53),
      title: {
        en: 'Converting Rational Numbers to Recurring Decimals',
        ta: 'விகிதமுறு எண்களைச் சுழல் தசம வடிவில் எழுதுதல்'
      },
      q: {
        en: 'Represent the following as decimal form: (i) −4/11 (ii) 11/75.',
        ta: 'பின்வருவனவற்றைத் தசம வடிவில் எழுதுக: (i) −4/11 (ii) 11/75.'
      },
      questionMath: {
        en: { latex: '\\text{(i) }-\\dfrac{4}{11} \\qquad \\text{(ii) }\\dfrac{11}{75}', display: true, fallback: '(i) -4/11  (ii) 11/75' },
        ta: { latex: '\\text{(i) }-\\dfrac{4}{11} \\qquad \\text{(ii) }\\dfrac{11}{75}', display: true, fallback: '(i) -4/11  (ii) 11/75' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Long division identifying repeating remainders and bar notation.'
      },
      steps: [
        step(
          'Quick Solution Plan: Perform long division of numerator by denominator until remainders repeat, then mark the repeating block with a bar (vinculum).',
          'விரைவுத் தீர்வு: தொகுதியை பகுதியால் நீள் வகுத்தல் செய்து மீதி மீண்டும் வரும் வரை கணக்கிட்டு, சுழலும் இலக்கங்களின் மேல் கோடு (பார்) இடவும்.',
          'Long division reveals repeating digits',
          '\\text{Long division} \\implies \\text{repeating block}'
        ),
        step(
          '(i) Divide 4 by 11: 4.0000 ÷ 11 gives quotient 0.3636… because remainders alternate 4, 7, 4, 7. Attach the negative sign.',
          '(i) 4-ஐ 11-ஆல் வகுக்க 0.3636… கிடைக்கிறது (மீதிகள் 4, 7 எனத் தொடர்ந்து வருகின்றன). எதிர் குறியைச் சேர்க்கவும்.',
          '−4/11 = −0.3636… = −0.3̅6̅',
          '-\\dfrac{4}{11} = -0.3636\\ldots = -0.\\overline{36}'
        ),
        step(
          '(ii) Divide 11 by 75: 11.0000 ÷ 75 gives 0.1466… because remainder 50 repeats after the second decimal place.',
          '(ii) 11-ஐ 75-ஆல் வகுக்க 0.1466… கிடைக்கிறது (இரண்டாம் தசம இடத்திற்குப் பிறகு மீதி 50 மீண்டும் வருகிறது).',
          '11/75 = 0.1466… = 0.146̅',
          '\\dfrac{11}{75} = 0.1466\\ldots = 0.14\\overline{6}'
        ),
        step(
          'Understand Deeply — In −0.3̅6̅ both 3 and 6 repeat, while in 0.146̅ only the digit 6 repeats (since 75 = 3 × 5², the factor 5² produces two non-repeating digits and 3 causes the repeat).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — −0.3̅6̅-இல் 3, 6 இரண்டும் சுழலும்; ஆனால் 0.146̅-இல் 6 மட்டுமே சுழலும்.',
          '−4/11 = −0.3̅6̅, 11/75 = 0.146̅',
          '-\\dfrac{4}{11} = -0.\\overline{36}, \\qquad \\dfrac{11}{75} = 0.14\\overline{6}'
        )
      ],
      answer: '(i) −0.3̅6̅; (ii) 0.146̅.',
      answerTa: '(i) −0.3̅6̅; (ii) 0.146̅.',
      answerLatex: '\\text{(i) } -0.\\overline{36}, \\qquad \\text{(ii) } 0.14\\overline{6}'
    },

    // Example 2.3
    {
      n: 3,
      ref: makeRef(48, 54, 50, 56),
      title: {
        en: 'Using 1/3 = 0.3̅ to Express 1/27 and 59/27 as Decimals',
        ta: '1/3 = 0.3̅-ஐப் பயன்படுத்தி 1/27 மற்றும் 59/27-ஐத் தசம வடிவில் எழுதுதல்'
      },
      q: {
        en: 'Express the rational number 1/27 in recurring decimal form by using the recurring decimal expansion of 1/3. Hence write 59/27 in recurring decimal form.',
        ta: '1/3-இன் சுழல் தசம விரிவைப் பயன்படுத்தி 1/27 என்ற விகிதமுறு எண்ணைச் சுழல் தசம வடிவில் எழுதுக. இதன் மூலம் 59/27-ஐச் சுழல் தசம வடிவில் எழுதுக.'
      },
      questionMath: {
        en: { latex: '\\text{Using } \\dfrac{1}{3} = 0.\\overline{3}, \\text{ express } \\dfrac{1}{27} \\text{ and } \\dfrac{59}{27} \\text{ in recurring decimal form.}', display: true, fallback: 'Using 1/3 = 0.3̅, express 1/27 and 59/27 in recurring decimal form.' },
        ta: { latex: '\\dfrac{1}{3} = 0.\\overline{3} \\text{ பயன்படுத்தி } \\dfrac{1}{27} \\text{ மற்றும் } \\dfrac{59}{27} \\text{ காண்க.}', display: true, fallback: '1/3 = 0.3̅ பயன்படுத்தி 1/27 மற்றும் 59/27 காண்க.' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Dividing 0.333... by 9 and writing 59/27 as 2 + 5(1/27).'
      },
      steps: [
        step(
          'Quick Solution Plan: Write 1/27 = (1/9) × (1/3) = (1/9) × 0.333…, and decompose 59/27 = 2 + 5 × (1/27).',
          'விரைவுத் தீர்வு: 1/27 = (1/9) × (1/3) எனப் பிரித்து 0.333…-ஐ 9-ஆல் வகுக்கவும்; பின்னர் 59/27 = 2 + 5 × (1/27) எனக் கணக்கிடுக.',
          '1/3 = 0.3̅ = 0.333…',
          '\\dfrac{1}{3} = 0.\\overline{3} = 0.333\\ldots'
        ),
        step(
          'Divide 0.333333… by 9 to obtain 1/27 = 0.037037… = 0.0̅3̅7̅.',
          '0.333333…-ஐ 9-ஆல் வகுக்க 1/27 = 0.037037… = 0.0̅3̅7̅ கிடைக்கும்.',
          '1/27 = (1/9) × (1/3) = (1/9) × 0.333… = 0.037037… = 0.0̅3̅7̅',
          '\\dfrac{1}{27} = \\dfrac{1}{9} \\times \\dfrac{1}{3} = \\dfrac{1}{9} \\times 0.333333\\ldots = 0.037037\\ldots = 0.\\overline{037}'
        ),
        step(
          'Write 59/27 as a mixed number 2 + 5/27, then multiply 0.037037… by 5.',
          '59/27 = 2 + 5/27 என எழுதி, 0.037037…-ஐ 5-ஆல் பெருக்கி 2-உடன் கூட்டவும்.',
          '59/27 = 2 + 5(1/27) = 2 + 5(0.037037…) = 2 + 0.185185… = 2.1̅8̅5̅',
          '\\begin{aligned} \\dfrac{59}{27} &= 2\\dfrac{5}{27} = 2 + 5\\left(\\dfrac{1}{27}\\right) \\\\ &= 2 + 5(0.037037\\ldots) = 2 + 0.185185\\ldots = 2.\\overline{185} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice 3 × 37 = 111, so 1/27 = 37/999 = 0.037037… cleanly repeats in blocks of 3 digits, and multiplying by 5 gives 5 × 37 = 185.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 3 × 37 = 111 என்பதால் 1/27 = 37/999 = 0.037037… என 3 இலக்கங்கள் சுழல்கின்றன; 5 × 37 = 185.',
          '1/27 = 0.0̅3̅7̅, 59/27 = 2.1̅8̅5̅',
          '\\dfrac{1}{27} = 0.\\overline{037}, \\qquad \\dfrac{59}{27} = 2.\\overline{185}'
        )
      ],
      answer: '1/27 = 0.0̅3̅7̅ and 59/27 = 2.1̅8̅5̅.',
      answerTa: '1/27 = 0.0̅3̅7̅ மற்றும் 59/27 = 2.1̅8̅5̅.',
      answerLatex: '\\dfrac{1}{27} = 0.\\overline{037}, \\qquad \\dfrac{59}{27} = 2.\\overline{185}'
    },

    // Example 2.4
    {
      n: 4,
      ref: makeRef(48, 54, 51, 57),
      title: {
        en: 'Converting Terminating Decimals to p/q Form',
        ta: 'முடிவுறு தசம எண்களை p/q வடிவில் மாற்றுதல்'
      },
      q: {
        en: 'Convert the following decimal numbers in the form of p/q, where p and q are integers and q ≠ 0: (i) 0.35 (ii) 2.176 (iii) −0.0028.',
        ta: 'பின்வரும் தசம எண்களை p/q வடிவில் (p, q ∈ ℤ மற்றும் q ≠ 0) எழுதுக: (i) 0.35 (ii) 2.176 (iii) −0.0028.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Writing terminating decimals over powers of 10 and reducing to lowest terms.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write each terminating decimal as an integer divided by 10ᵏ (where k is the number of decimal places), then cancel common factors.',
          'விரைவுத் தீர்வு: தசமப் புள்ளிக்குப் பிறகு உள்ள இலக்கங்களின் எண்ணிக்கைக்கு ஏற்ப 10ᵏ-ஆல் வகுத்து, பொதுக் காரணிகளை நீக்கி எளிய வடிவில் எழுதுக.',
          'k decimal places ⇒ divide by 10ᵏ and simplify',
          '\\text{Divide by } 10^k \\text{ and reduce to lowest terms}'
        ),
        step(
          '(i) 0.35 has 2 decimal places: divide 35 by 100, then divide numerator and denominator by 5.',
          '(i) 0.35-இல் 2 தசம இலக்கங்கள் உள்ளன: 35/100 என எழுதி 5-ஆல் சுருக்கவும்.',
          '0.35 = 35/100 = 7/20',
          '0.35 = \\dfrac{35}{100} = \\dfrac{7}{20}'
        ),
        step(
          '(ii) 2.176 has 3 decimal places: divide 2176 by 1000, then divide numerator and denominator by 8.',
          '(ii) 2.176-இல் 3 தசம இலக்கங்கள் உள்ளன: 2176/1000 என எழுதி 8-ஆல் சுருக்கவும்.',
          '2.176 = 2176/1000 = 272/125',
          '2.176 = \\dfrac{2176}{1000} = \\dfrac{272}{125}'
        ),
        step(
          '(iii) −0.0028 has 4 decimal places: divide −28 by 10000, then divide numerator and denominator by 4.',
          '(iii) −0.0028-இல் 4 தசம இலக்கங்கள் உள்ளன: −28/10000 என எழுதி 4-ஆல் சுருக்கவும்.',
          '−0.0028 = −28/10000 = −7/2500',
          '-0.0028 = -\\dfrac{28}{10000} = -\\dfrac{7}{2500}'
        ),
        step(
          'Understand Deeply — Every reduced denominator (20 = 2²×5, 125 = 5³, 2500 = 2²×5⁴) has only prime factors 2 and 5, which is why all three decimals terminate.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சுருக்கப்பட்ட பகுதிகளான 20, 125, 2500 ஆகியவை 2 மற்றும் 5 ஆகிய பகாக் காரணிகளை மட்டுமே கொண்டுள்ளதால் இவை முடிவுறு தசமங்களாகும்.',
          '7/20, 272/125, −7/2500',
          '\\dfrac{7}{20}, \\quad \\dfrac{272}{125}, \\quad -\\dfrac{7}{2500}'
        )
      ],
      answer: '(i) 7/20; (ii) 272/125; (iii) −7/2500.',
      answerTa: '(i) 7/20; (ii) 272/125; (iii) −7/2500.',
      answerLatex: '\\text{(i) } \\dfrac{7}{20}, \\qquad \\text{(ii) } \\dfrac{272}{125}, \\qquad \\text{(iii) } -\\dfrac{7}{2500}'
    },

    // Example 2.5
    {
      n: 5,
      ref: makeRef(49, 55, 52, 58),
      title: {
        en: 'Converting Recurring Decimals to p/q Form',
        ta: 'சுழல் தசம எண்களை p/q வடிவில் மாற்றுதல்'
      },
      q: {
        en: 'Convert the following decimal numbers in the form of p/q (p, q ∈ ℤ and q ≠ 0): (i) 0.3̅ (ii) 2.1̅2̅4̅ (iii) 0.45̅ (iv) 0.56̅8̅.',
        ta: 'பின்வரும் தசம எண்களை p/q வடிவில் (p, q ∈ ℤ மற்றும் q ≠ 0) மாற்றுக: (i) 0.3̅ (ii) 2.1̅2̅4̅ (iii) 0.45̅ (iv) 0.56̅8̅.'
      },
      questionMath: {
        en: { latex: '\\text{(i) }0.\\overline{3} \\qquad \\text{(ii) }2.\\overline{124} \\qquad \\text{(iii) }0.4\\overline{5} \\qquad \\text{(iv) }0.5\\overline{68}', display: true, fallback: '(i) 0.3̅  (ii) 2.1̅2̅4̅  (iii) 0.45̅  (iv) 0.56̅8̅' },
        ta: { latex: '\\text{(i) }0.\\overline{3} \\qquad \\text{(ii) }2.\\overline{124} \\qquad \\text{(iii) }0.4\\overline{5} \\qquad \\text{(iv) }0.5\\overline{68}', display: true, fallback: '(i) 0.3̅  (ii) 2.1̅2̅4̅  (iii) 0.45̅  (iv) 0.56̅8̅' }
      },
      difficulty: {
        level: 'medium',
        basis: 'Shifting decimal points by powers of 10 to align and cancel the repeating tail.'
      },
      steps: [
        step(
          'Quick Solution Plan: Set x equal to the decimal, shift the decimal point by powers of 10 so two equations have the exact same repeating tail, and subtract to eliminate the infinite tail.',
          'விரைவுத் தீர்வு: கொடுக்கப்பட்ட தசமத்தை x எனக் கொண்டு, இரு சமன்பாடுகளின் தசமப் புள்ளிக்குப் பிறகு ஒரே சுழல் பகுதி வருமாறு 10-இன் அடுக்குகளால் பெருக்கி கழிக்கவும்.',
          'Align repeating tails and subtract',
          '\\text{Align the repeating decimal tail, then subtract}'
        ),
        step(
          '(i) Period = 1: Let x = 0.3333…, so 10x = 3.3333…. Subtracting gives 9x = 3 ⇒ x = 1/3.',
          '(i) சுழல் நீளம் 1: x = 0.3333… மற்றும் 10x = 3.3333…; கழிக்க 9x = 3 ⇒ x = 1/3.',
          '10x − x = 3 ⇒ 9x = 3 ⇒ x = 1/3',
          '\\begin{aligned} x &= 0.3333\\ldots \\\\ 10x &= 3.3333\\ldots \\\\ 9x &= 3 \\implies x = \\dfrac{3}{9} = \\dfrac{1}{3} \\end{aligned}'
        ),
        step(
          '(ii) Period = 3: Let x = 2.124124…, so 1000x = 2124.124124…. Subtracting gives 999x = 2122 ⇒ x = 2122/999.',
          '(ii) சுழல் நீளம் 3: x = 2.124124… மற்றும் 1000x = 2124.124124…; கழிக்க 999x = 2122 ⇒ x = 2122/999.',
          '1000x − x = 2122 ⇒ x = 2122/999',
          '\\begin{aligned} x &= 2.124124\\ldots \\\\ 1000x &= 2124.124124\\ldots \\\\ 999x &= 2122 \\implies x = \\dfrac{2122}{999} \\end{aligned}'
        ),
        step(
          '(iii) Mixed recurring: x = 0.4555…. Multiply by 10 (10x = 4.555…) and by 10 again (100x = 45.555…), then subtract.',
          '(iii) கலப்பு சுழல் தசமம்: x = 0.4555… ⇒ 10x = 4.555… மற்றும் 100x = 45.555…; கழிக்க 90x = 41 ⇒ x = 41/90.',
          '100x − 10x = 45.555… − 4.555… ⇒ 90x = 41 ⇒ x = 41/90',
          '\\begin{aligned} 10x &= 4.5555\\ldots \\\\ 100x &= 45.5555\\ldots \\\\ 90x &= 41 \\implies x = \\dfrac{41}{90} \\end{aligned}'
        ),
        step(
          '(iv) Mixed recurring: x = 0.56868…. Multiply by 10 (10x = 5.6868…) and by 100 (1000x = 568.6868…), then subtract.',
          '(iv) கலப்பு சுழல் தசமம்: x = 0.56868… ⇒ 10x = 5.6868… மற்றும் 1000x = 568.6868…; கழிக்க 990x = 563 ⇒ x = 563/990.',
          '1000x − 10x = 563 ⇒ x = 563/990',
          '\\begin{aligned} 10x &= 5.6868\\ldots \\\\ 1000x &= 568.6868\\ldots \\\\ 990x &= 563 \\implies x = \\dfrac{563}{990} \\end{aligned}'
        ),
        step(
          'Understand Deeply — For mixed recurring decimals, first shift past the non-repeating digits (×10) and then shift by one full period so the infinite tails match before subtracting.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கலப்பு சுழல் தசமங்களில், சுழலாத இலக்கங்களைத் தாண்ட ஒருமுறையும், சுழல் பகுதியின் நீளத்திற்கு ஏற்ப ஒருமுறையும் பெருக்கிக் கழித்தால் முடிவுறா தசமப் பகுதி நீங்கிவிடும்.',
          '1/3, 2122/999, 41/90, 563/990',
          '\\dfrac{1}{3}, \\quad \\dfrac{2122}{999}, \\quad \\dfrac{41}{90}, \\quad \\dfrac{563}{990}'
        )
      ],
      answer: '(i) 1/3; (ii) 2122/999; (iii) 41/90; (iv) 563/990.',
      answerTa: '(i) 1/3; (ii) 2122/999; (iii) 41/90; (iv) 563/990.',
      answerLatex: '\\text{(i) } \\dfrac{1}{3}, \\quad \\text{(ii) } \\dfrac{2122}{999}, \\quad \\text{(iii) } \\dfrac{41}{90}, \\quad \\text{(iv) } \\dfrac{563}{990}'
    },

    // Example 2.6
    {
      n: 6,
      ref: makeRef(51, 57, 54, 60),
      title: {
        en: 'Classifying Decimal Expansions Without Division',
        ta: 'வகுத்தல் இன்றித் தசம விரிவுகளை வகைப்படுத்துதல்'
      },
      q: {
        en: 'Without actual division, classify the decimal expansion of the following numbers as terminating or non-terminating and recurring: (i) 13/64 (ii) −71/125 (iii) 43/375 (iv) 31/400.',
        ta: 'வகுத்தல் செயலைச் செய்யாமலேயே பின்வரும் எண்களின் தசம விரிவு முடிவுறுமா அல்லது முடிவுறாச் சுழல் தசமமா என வகைப்படுத்துக: (i) 13/64 (ii) −71/125 (iii) 43/375 (iv) 31/400.'
      },
      questionMath: {
        en: { latex: '\\text{(i) }\\dfrac{13}{64} \\qquad \\text{(ii) }-\\dfrac{71}{125} \\qquad \\text{(iii) }\\dfrac{43}{375} \\qquad \\text{(iv) }\\dfrac{31}{400}', display: true, fallback: '(i) 13/64  (ii) -71/125  (iii) 43/375  (iv) 31/400' },
        ta: { latex: '\\text{(i) }\\dfrac{13}{64} \\qquad \\text{(ii) }-\\dfrac{71}{125} \\qquad \\text{(iii) }\\dfrac{43}{375} \\qquad \\text{(iv) }\\dfrac{31}{400}', display: true, fallback: '(i) 13/64  (ii) -71/125  (iii) 43/375  (iv) 31/400' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Prime factorisation of reduced denominators to test for 2ᵐ × 5ⁿ.'
      },
      steps: [
        step(
          'Quick Solution Plan: Factorise each reduced denominator into primes. A fraction p/q in lowest terms terminates if and only if q = 2ᵐ × 5ⁿ.',
          'விரைவுத் தீர்வு: சுருக்கப்பட்ட பின்னத்தின் பகுதியைப் பகாக் காரணிகளாகப் பிரிக்கவும். பகுதி 2ᵐ × 5ⁿ வடிவில் இருந்தால் மட்டுமே தசம விரிவு முடிவுறும்.',
          'q = 2ᵐ × 5ⁿ ⇒ terminating; otherwise non-terminating recurring',
          'q = 2^m \\times 5^n \\implies \\text{terminating}'
        ),
        step(
          'Check (i) 13/64 and (ii) −71/125: 64 = 2⁶ and 125 = 5³ contain only 2s and 5s, so both terminate.',
          '(i) 13/64 மற்றும் (ii) −71/125: 64 = 2⁶ மற்றும் 125 = 5³ ஆகியவை 2, 5-ஐ மட்டுமே கொண்டுள்ளதால் இரண்டும் முடிவுறும் தசம விரிவு கொண்டவை.',
          '13/64 = 13/2⁶ (terminating); −71/125 = −71/5³ (terminating)',
          '\\begin{aligned} \\text{(i) } \\dfrac{13}{64} &= \\dfrac{13}{2^6} \\implies \\text{terminating} \\\\ \\text{(ii) } -\\dfrac{71}{125} &= -\\dfrac{71}{5^3} \\implies \\text{terminating} \\end{aligned}'
        ),
        step(
          'Check (iii) 43/375 and (iv) 31/400: 375 = 3¹ × 5³ has a prime factor 3 (not cancelling with 43), so it is non-terminating recurring; 400 = 2⁴ × 5², so it terminates.',
          '(iii) 43/375: 375 = 3¹ × 5³ என்பதில் 3 என்ற காரணி உள்ளதால் முடிவுறாச் சுழல் தசமம். (iv) 31/400: 400 = 2⁴ × 5² என்பதால் முடிவுறும் தசமம்.',
          '43/375 = 43/(3 × 5³) (non-terminating recurring); 31/400 = 31/(2⁴ × 5²) (terminating)',
          '\\begin{aligned} \\text{(iii) } \\dfrac{43}{375} &= \\dfrac{43}{3^1 \\times 5^3} \\implies \\text{non-terminating recurring} \\\\ \\text{(iv) } \\dfrac{31}{400} &= \\dfrac{31}{2^4 \\times 5^2} \\implies \\text{terminating} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Always ensure the fraction is in lowest terms first; here 43 is not divisible by 3, so the factor 3 in 375 guarantees a repeating decimal.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முதலில் பின்னம் எளிய வடிவில் உள்ளதா எனப் பார்க்க வேண்டும்; 43 ஆனது 3-ஆல் வகுபடாததால் 375-இல் உள்ள 3 சுழல் தசமத்தை உறுதி செய்கிறது.',
          '(i), (ii), (iv) terminating; (iii) non-terminating recurring',
          '\\text{(i), (ii), (iv): terminating; (iii): non-terminating recurring}'
        )
      ],
      answer: '(i) Terminating; (ii) Terminating; (iii) Non-terminating recurring; (iv) Terminating.',
      answerTa: '(i) முடிவுறும் தசமம்; (ii) முடிவுறும் தசமம்; (iii) முடிவுறாச் சுழல் தசமம்; (iv) முடிவுறும் தசமம்.',
      answerLatex: '\\text{(i) Terminating, (ii) Terminating, (iii) Non-terminating recurring, (iv) Terminating}'
    },

    // Example 2.7
    {
      n: 7,
      ref: makeRef(51, 57, 54, 60),
      title: {
        en: 'Verifying 1 = 0.9̅',
        ta: '1 = 0.9̅ என்பதைச் சரிபார்த்தல்'
      },
      q: {
        en: 'Verify that 1 = 0.9̅.',
        ta: '1 = 0.9̅ என்பதைச் சரிபார்க்கவும்.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Algebraic conversion of 0.9999… to p/q form.'
      },
      steps: [
        step(
          'Quick Solution Plan: Set x = 0.99999…, multiply by 10 to shift one digit left, and subtract the original equation from the shifted one.',
          'விரைவுத் தீர்வு: x = 0.99999… எனக் கொண்டு, 10-ஆல் பெருக்கி 10x = 9.99999… பெற்று, இரண்டையும் கழிக்கவும்.',
          'x = 0.9̅ = 0.99999…',
          'x = 0.\\overline{9} = 0.99999\\ldots \\quad \\text{--- (1)}'
        ),
        step(
          'Multiply (1) by 10 and subtract (1) from (2).',
          'சமன்பாடு (1)-ஐ 10-ஆல் பெருக்கி (2)-இலிருந்து (1)-ஐக் கழிக்கவும்.',
          '10x = 9.99999…; 10x − x = 9 ⇒ 9x = 9 ⇒ x = 1',
          '\\begin{aligned} 10x &= 9.99999\\ldots \\quad \\text{--- (2)} \\\\ (2) - (1):\\quad 9x &= 9 \\implies x = 1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — There is no real number strictly between 0.999… and 1, so 0.9̅ and 1 are two decimal representations of the exact same real number.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 0.999… மற்றும் 1 ஆகியவற்றிற்கு இடையே வேறு எந்த மெய்யெண்ணும் இல்லை; எனவே இரண்டும் ஒரே மெய்யெண்ணைக் குறிக்கின்றன.',
          '0.9̅ = 1',
          '0.\\overline{9} = 1'
        )
      ],
      answer: 'Verified: 0.9̅ = 1.',
      answerTa: 'சரிபார்க்கப்பட்டது: 0.9̅ = 1.',
      answerLatex: '0.\\overline{9} = 1'
    },

    // Example 2.8
    {
      n: 8,
      ref: makeRef(53, 59, 56, 62),
      title: {
        en: 'Decimal Expansion of √3 by Long Division',
        ta: 'நீள் வகுத்தல் முறையில் √3-இன் தசம விரிவு'
      },
      q: {
        en: 'Find the decimal expansion of √3.',
        ta: '√3-இன் தசம விரிவைக் காண்க.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Pairing decimal digits after 3 and iteratively finding square-root digits.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write 3 as 3.00 00 00 00… in pairs of zeros and apply the long-division square root method step by step.',
          'விரைவுத் தீர்வு: 3-ஐ 3.00 00 00… என இரு பூஜ்ஜிய இணைகளாக எழுதி, நீள் வகுத்தல் வர்க்கமூல முறையில் ஒவ்வொரு தசம இலக்கத்தையும் காண்க.',
          '3 = 3.00,00,00,00,…',
          '\\sqrt{3} = \\sqrt{3.00\\,00\\,00\\,00\\ldots}'
        ),
        step(
          'First integer digit: 1² = 1 ≤ 3 < 2², remainder 2. Bring down 00 to get 200; double 1 to get 2_, and 27 × 7 = 189 ≤ 200 (remainder 11).',
          'முதல் இலக்கம்: 1² = 1 ≤ 3, மீதி 2. அடுத்த இரு பூஜ்ஜியங்களை இறக்க 200; 1-இன் இருமடங்கு 2_, 27 × 7 = 189 (மீதி 11).',
          '1.7… (since 27 × 7 = 189)',
          '\\begin{aligned} 1^2 &= 1,\\quad 3 - 1 = 2 \\\\ 27 \\times 7 &= 189,\\quad 200 - 189 = 11 \\end{aligned}'
        ),
        step(
          'Continue bringing down pairs of zeros: 343 × 3 = 1029 (rem 71), 3462 × 2 = 6924 (rem 176), 346405 × 5 = 1732025, 34641008 × 8 = 277128064.',
          'தொடர்ந்து பூஜ்ஜிய இணைகளை இறக்கி கணக்கிடும்போது இலக்கங்கள் 3, 2, 0, 5, 0, 8… எனக் கிடைக்கின்றன.',
          '√3 = 1.7320508…',
          '\\sqrt{3} = 1.7320508\\ldots'
        ),
        step(
          'Understand Deeply — Because the decimal neither terminates nor repeats, √3 is irrational; 1.732 is only a convenient 3-decimal-place approximation.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இத்தசம விரிவு முடிவுறாமலும் சுழலாமலும் தொடர்வதால் √3 ஒரு விகிதமுறா எண்ணாகும்; 1.732 என்பது தோராய மதிப்பு மட்டுமே.',
          '√3 = 1.7320508… ≈ 1.732',
          '\\sqrt{3} = 1.7320508\\ldots \\approx 1.732'
        )
      ],
      answer: '√3 = 1.7320508…',
      answerTa: '√3 = 1.7320508…',
      answerLatex: '\\sqrt{3} = 1.7320508\\ldots'
    },

    // Example 2.9
    {
      n: 9,
      ref: makeRef(53, 59, 56, 62),
      title: {
        en: 'Classifying Numbers as Rational or Irrational',
        ta: 'எண்களை விகிதமுறு அல்லது விகிதமுறா எண்களாக வகைப்படுத்துதல்'
      },
      q: {
        en: 'Classify the numbers as rational or irrational: (i) √10 (ii) √49 (iii) 0.025 (iv) 0.76̅ (v) 2.505500555… (vi) √2 / 2.',
        ta: 'பின்வரும் எண்களை விகிதமுறு அல்லது விகிதமுறா எண்களாக வகைப்படுத்துக: (i) √10 (ii) √49 (iii) 0.025 (iv) 0.76̅ (v) 2.505500555… (vi) √2 / 2.'
      },
      questionMath: {
        en: { latex: '\\text{(i) }\\sqrt{10} \\quad \\text{(ii) }\\sqrt{49} \\quad \\text{(iii) }0.025 \\quad \\text{(iv) }0.7\\overline{6} \\quad \\text{(v) }2.505500555\\ldots \\quad \\text{(vi) }\\dfrac{\\sqrt{2}}{2}', display: true, fallback: '(i) √10  (ii) √49  (iii) 0.025  (iv) 0.76̅  (v) 2.505500555…  (vi) √2/2' },
        ta: { latex: '\\text{(i) }\\sqrt{10} \\quad \\text{(ii) }\\sqrt{49} \\quad \\text{(iii) }0.025 \\quad \\text{(iv) }0.7\\overline{6} \\quad \\text{(v) }2.505500555\\ldots \\quad \\text{(vi) }\\dfrac{\\sqrt{2}}{2}', display: true, fallback: '(i) √10  (ii) √49  (iii) 0.025  (iv) 0.76̅  (v) 2.505500555…  (vi) √2/2' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Applying definitions of perfect squares, terminating/recurring decimals, and non-recurring decimals.'
      },
      steps: [
        step(
          'Quick Solution Plan: Check whether each number can be written as p/q with integers p, q (q ≠ 0), or equivalently whether its decimal form terminates or recurs.',
          'விரைவுத் தீர்வு: ஒவ்வொரு எண்ணும் முழுக்கள் p, q கொண்டு p/q வடிவில் எழுத முடியுமா (முடிவுறும் அல்லது சுழல் தசமமா) எனச் சரிபார்க்கவும்.',
          'Rational = terminating or recurring; Irrational = non-terminating non-recurring',
          '\\mathbb{Q}: \\text{terminating/recurring}, \\qquad \\mathbb{R}\\setminus\\mathbb{Q}: \\text{non-terminating non-recurring}'
        ),
        step(
          '(i) √10 is irrational (10 is not a perfect square). (ii) √49 = 7 = 7/1 is rational (49 is a perfect square).',
          '(i) √10 விகிதமுறா எண் (10 நிறைவர்க்கம் அல்ல). (ii) √49 = 7 = 7/1 விகிதமுறு எண்.',
          '(i) √10 irrational; (ii) √49 = 7 rational',
          '\\text{(i) } \\sqrt{10} \\text{ irrational}, \\qquad \\text{(ii) } \\sqrt{49} = 7 \\text{ rational}'
        ),
        step(
          '(iii) 0.025 is rational (terminating decimal). (iv) 0.76̅ = 0.7666… is rational (non-terminating recurring decimal).',
          '(iii) 0.025 விகிதமுறு எண் (முடிவுறு தசமம்). (iv) 0.76̅ = 0.7666… விகிதமுறு எண் (சுழல் தசமம்).',
          '(iii) 0.025 rational; (iv) 0.76̅ rational',
          '\\text{(iii) } 0.025 \\text{ rational}, \\qquad \\text{(iv) } 0.7\\overline{6} \\text{ rational}'
        ),
        step(
          '(v) 2.505500555… is irrational (non-terminating, non-recurring). (vi) √2/2 = 1/√2 is irrational (√2 is not an integer, so √2/2 is not p/q).',
          '(v) 2.505500555… விகிதமுறா எண் (முடிவுறா சுழலாத தசமம்). (vi) √2/2 = 1/√2 விகிதமுறா எண் (√2 முழு எண் அல்ல).',
          '(v) 2.505500555… irrational; (vi) √2/2 = 1/√2 irrational',
          '\\text{(v) } 2.505500555\\ldots \\text{ irrational}, \\qquad \\text{(vi) } \\dfrac{\\sqrt{2}}{2} = \\dfrac{1}{\\sqrt{2}} \\text{ irrational}'
        ),
        step(
          'Understand Deeply — Do not mistake √2/2 for a p/q fraction: in p/q, both p and q must be integers.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — √2/2 என்பதை p/q வடிவம் எனத் தவறாகக் கருதக்கூடாது; ஏனெனில் p மற்றும் q இரண்டும் முழுக்களாக இருக்க வேண்டும்.',
          '√2 ∉ ℤ ⇒ √2/2 ∉ ℚ',
          '\\sqrt{2} \\notin \\mathbb{Z} \\implies \\dfrac{\\sqrt{2}}{2} \\notin \\mathbb{Q}'
        )
      ],
      answer: '(i) Irrational; (ii) Rational; (iii) Rational; (iv) Rational; (v) Irrational; (vi) Irrational.',
      answerTa: '(i) விகிதமுறா எண்; (ii) விகிதமுறு எண்; (iii) விகிதமுறு எண்; (iv) விகிதமுறு எண்; (v) விகிதமுறா எண்; (vi) விகிதமுறா எண்.',
      answerLatex: '\\text{(i) Irrational, (ii) Rational, (iii) Rational, (iv) Rational, (v) Irrational, (vi) Irrational}'
    },

    // Example 2.10
    {
      n: 10,
      ref: makeRef(53, 59, 57, 63),
      title: {
        en: 'Finding Three Irrational Numbers Between 0.12 and 0.13',
        ta: '0.12 மற்றும் 0.13-க்கு இடையே மூன்று விகிதமுறா எண்கள் காணுதல்'
      },
      q: {
        en: 'Find any 3 irrational numbers between 0.12 and 0.13.',
        ta: '0.12 மற்றும் 0.13 ஆகியவற்றிற்கு இடையே உள்ள ஏதேனும் 3 விகிதமுறா எண்களைக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Constructing non-terminating non-recurring decimals starting with 0.12…'
      },
      steps: [
        step(
          'Quick Solution Plan: Write non-terminating, non-recurring decimals that start with 0.12 (so they are > 0.12 and < 0.13) using a growing block of zeros.',
          'விரைவுத் தீர்வு: 0.12-க்குப் பிறகு இலக்கங்கள் சுழலாமல் (பூஜ்ஜியங்களின் எண்ணிக்கை அதிகரிக்கும்படி) முடிவுறாமல் தொடரும் மூன்று தசம எண்களை எழுதுக.',
          '0.12 < 0.12010010001… < 0.13',
          '0.12 < 0.12010010001\\ldots < 0.13'
        ),
        step(
          'Construct three distinct non-repeating patterns: 0.12010010001…, 0.12040040004…, and 0.12070070007….',
          'சுழலாத மூன்று வெவ்வேறு அமைப்புகளை எழுதுக: 0.12010010001…, 0.12040040004…, 0.12070070007….',
          '0.12010010001…, 0.12040040004…, 0.12070070007…',
          '0.12010010001\\ldots,\\quad 0.12040040004\\ldots,\\quad 0.12070070007\\ldots'
        ),
        step(
          'Understand Deeply — Each extra zero between consecutive non-zero digits prevents any fixed repeating block, guaranteeing the number is irrational.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு முறையும் இடையில் சேர்க்கப்படும் கூடுதல் பூஜ்ஜியம் சுழல் உருவாவதைத் தடுப்பதால் இவை நிச்சயம் விகிதமுறா எண்களாகும்.',
          'Non-terminating & non-recurring ⇒ irrational',
          '\\text{Non-terminating and non-recurring} \\implies \\text{irrational}'
        )
      ],
      answer: '0.12010010001…, 0.12040040004…, 0.12070070007…',
      answerTa: '0.12010010001…, 0.12040040004…, 0.12070070007…',
      answerLatex: '0.12010010001\\ldots,\\quad 0.12040040004\\ldots,\\quad 0.12070070007\\ldots'
    },

    // Example 2.11
    {
      n: 11,
      ref: makeRef(54, 60, 57, 63),
      title: {
        en: 'Finding Rational Numbers Between Two Irrational Numbers',
        ta: 'இரு விகிதமுறா எண்களுக்கு இடையே விகிதமுறு எண்கள் காணுதல்'
      },
      q: {
        en: 'Give any two rational numbers lying between 0.5151151115… and 0.5353353335….',
        ta: '0.5151151115… மற்றும் 0.5353353335… ஆகியவற்றிற்கு இடையே உள்ள ஏதேனும் இரண்டு விகிதமுறு எண்களைத் தருக.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Choosing terminating decimals strictly between two given non-terminating decimals.'
      },
      steps: [
        step(
          'Quick Solution Plan: Compare the first few decimal digits (0.5151… and 0.5353…) and pick any terminating decimals that lie strictly between them.',
          'விரைவுத் தீர்வு: முதல் சில தசம இலக்கங்களை (0.5151… மற்றும் 0.5353…) ஒப்பிட்டு, அவற்றுக்கு இடையே அமையும் இரு முடிவுறு தசம எண்களை எழுதுக.',
          '0.5151… < 0.5152 < 0.5352 < 0.5353…',
          '0.5151151115\\ldots < 0.5152 < 0.5352 < 0.5353353335\\ldots'
        ),
        step(
          'Since 0.5152 > 0.5151… and 0.5352 < 0.5353…, both 0.5152 and 0.5352 are terminating decimals (hence rational) lying between the two given numbers.',
          '0.5152 > 0.5151… மற்றும் 0.5352 < 0.5353… என்பதால், 0.5152 மற்றும் 0.5352 ஆகிய இரண்டும் அவற்றுக்கு இடையே உள்ள முடிவுறு (விகிதமுறு) எண்களாகும்.',
          '0.5152 = 5152/10000, 0.5352 = 5352/10000',
          '0.5152 = \\dfrac{5152}{10000}, \\qquad 0.5352 = \\dfrac{5352}{10000}'
        ),
        step(
          'Understand Deeply — Every terminating decimal is a rational number, and between any two distinct real numbers there exist infinitely many both rational and irrational numbers.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — எந்த ஒரு முடிவுறு தசமமும் விகிதமுறு எண்ணே; இரு வெவ்வேறு மெய்யெண்களுக்கு இடையே எண்ணற்ற விகிதமுறு மற்றும் விகிதமுறா எண்கள் உள்ளன.',
          '0.5152 and 0.5352',
          '0.5152 \\quad \\text{and} \\quad 0.5352'
        )
      ],
      answer: '0.5152 and 0.5352 (many other answers such as 0.52 and 0.53 are also valid).',
      answerTa: '0.5152 மற்றும் 0.5352 (0.52, 0.53 போன்ற பிற விடைகளும் சரியானவையே).',
      answerLatex: '0.5152 \\quad \\text{and} \\quad 0.5352'
    },

    // Example 2.12
    {
      n: 12,
      ref: makeRef(54, 60, 57, 63),
      title: {
        en: 'Operations on Irrational Numbers: Rational or Irrational?',
        ta: 'விகிதமுறா எண்களின் மீதான செயல்கள்: விகிதமுறு அல்லது விகிதமுறா?'
      },
      q: {
        en: 'Find whether x and y are rational or irrational in the following: (i) a = 2 + √3, b = 2 − √3; x = a + b, y = a − b (ii) a = √2 + 7, b = √2 − 7; x = a + b, y = a − b (iii) a = √75, b = √3; x = ab, y = a/b (iv) a = √18, b = √3; x = ab, y = a/b.',
        ta: 'பின்வருவனவற்றில் x மற்றும் y என்பவை விகிதமுறு எண்களா அல்லது விகிதமுறா எண்களா எனக் காண்க: (i) a = 2 + √3, b = 2 − √3; x = a + b, y = a − b (ii) a = √2 + 7, b = √2 − 7; x = a + b, y = a − b (iii) a = √75, b = √3; x = ab, y = a/b (iv) a = √18, b = √3; x = ab, y = a/b.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Simplifying sums, differences, products, and quotients of surds to classify results.'
      },
      steps: [
        step(
          'Quick Solution Plan: Substitute a and b into x and y in each part, simplify the surds, and classify the simplified result as rational or irrational.',
          'விரைவுத் தீர்வு: ஒவ்வொரு பகுதியிலும் a, b மதிப்புகளை x, y-இல் பிரதியிட்டு சுருக்கி, கிடைக்கும் எண் விகிதமுறு எண்ணா அல்லது விகிதமுறா எண்ணா எனக் காண்க.',
          'Sum/difference/product/quotient of irrationals can be either rational or irrational',
          '\\text{Compute } x \\text{ and } y, \\text{ then classify}'
        ),
        step(
          '(i) x = (2 + √3) + (2 − √3) = 4 (rational); y = (2 + √3) − (2 − √3) = 2√3 (irrational).',
          '(i) x = (2 + √3) + (2 − √3) = 4 (விகிதமுறு எண்); y = (2 + √3) − (2 − √3) = 2√3 (விகிதமுறா எண்).',
          '(i) x = 4 (rational), y = 2√3 (irrational)',
          '\\begin{aligned} x &= (2 + \\sqrt{3}) + (2 - \\sqrt{3}) = 4 \\text{ (rational)} \\\\ y &= (2 + \\sqrt{3}) - (2 - \\sqrt{3}) = 2\\sqrt{3} \\text{ (irrational)} \\end{aligned}'
        ),
        step(
          '(ii) x = (√2 + 7) + (√2 − 7) = 2√2 (irrational); y = (√2 + 7) − (√2 − 7) = 14 (rational).',
          '(ii) x = (√2 + 7) + (√2 − 7) = 2√2 (விகிதமுறா எண்); y = (√2 + 7) − (√2 − 7) = 14 (விகிதமுறு எண்).',
          '(ii) x = 2√2 (irrational), y = 14 (rational)',
          '\\begin{aligned} x &= (\\sqrt{2} + 7) + (\\sqrt{2} - 7) = 2\\sqrt{2} \\text{ (irrational)} \\\\ y &= (\\sqrt{2} + 7) - (\\sqrt{2} - 7) = 14 \\text{ (rational)} \\end{aligned}'
        ),
        step(
          '(iii) x = √75 × √3 = √225 = 15 (rational); y = √75 / √3 = √25 = 5 (rational).',
          '(iii) x = √75 × √3 = √225 = 15 (விகிதமுறு எண்); y = √75 / √3 = √25 = 5 (விகிதமுறு எண்).',
          '(iii) x = 15 (rational), y = 5 (rational)',
          '\\begin{aligned} x &= \\sqrt{75} \\times \\sqrt{3} = \\sqrt{225} = 15 \\text{ (rational)} \\\\ y &= \\dfrac{\\sqrt{75}}{\\sqrt{3}} = \\sqrt{25} = 5 \\text{ (rational)} \\end{aligned}'
        ),
        step(
          '(iv) x = √18 × √3 = √54 = 3√6 (irrational); y = √18 / √3 = √6 (irrational).',
          '(iv) x = √18 × √3 = √54 = 3√6 (விகிதமுறா எண்); y = √18 / √3 = √6 (விகிதமுறா எண்).',
          '(iv) x = 3√6 (irrational), y = √6 (irrational)',
          '\\begin{aligned} x &= \\sqrt{18} \\times \\sqrt{3} = \\sqrt{54} = 3\\sqrt{6} \\text{ (irrational)} \\\\ y &= \\dfrac{\\sqrt{18}}{\\sqrt{3}} = \\sqrt{6} \\text{ (irrational)} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Irrational numbers are not closed under +, −, ×, or ÷: the result can be rational if the radical parts cancel or combine into a perfect square.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — விகிதமுறா எண்களின் கூட்டல், கழித்தல், பெருக்கல், வகுத்தல் ஆகியவை விகிதமுறு எண்ணாகவோ அல்லது விகிதமுறா எண்ணாகவோ அமையலாம்.',
          '(i) R, I; (ii) I, R; (iii) R, R; (iv) I, I',
          '\\text{(i) } x \\in \\mathbb{Q}, y \\notin \\mathbb{Q};\\ \\text{(ii) } x \\notin \\mathbb{Q}, y \\in \\mathbb{Q};\\ \\text{(iii) } x,y \\in \\mathbb{Q};\\ \\text{(iv) } x,y \\notin \\mathbb{Q}'
        )
      ],
      answer: '(i) x rational, y irrational; (ii) x irrational, y rational; (iii) x rational, y rational; (iv) x irrational, y irrational.',
      answerTa: '(i) x விகிதமுறு, y விகிதமுறா; (ii) x விகிதமுறா, y விகிதமுறு; (iii) x விகிதமுறு, y விகிதமுறு; (iv) x விகிதமுறா, y விகிதமுறா.',
      answerLatex: '\\text{(i) } x\\text{ rat, }y\\text{ irrat; (ii) } x\\text{ irrat, }y\\text{ rat; (iii) } x,y\\text{ rat; (iv) } x,y\\text{ irrat}'
    },

    // Example 2.13
    {
      n: 13,
      ref: makeRef(54, 60, 58, 64),
      title: {
        en: 'Representing √9.3 on a Number Line',
        ta: 'எண்கோட்டில் √9.3-ஐக் குறித்தல்'
      },
      q: {
        en: 'Represent √9.3 on a number line.',
        ta: 'எண்கோட்டில் √9.3-ஐக் குறிக்கவும்.'
      },
      diagram: { kind: 'construction', example: '2.13' },
      difficulty: {
        level: 'medium',
        basis: 'Geometric semicircle construction of √9.3 using AB = 9.3 cm and BC = 1 cm.'
      },
      steps: [
        step(
          'Quick Solution Plan: Mark AB = 9.3 cm and BC = 1 cm on a line, draw a semicircle on diameter AC with centre O, erect BD ⊥ AC to meet the semicircle at D, then transfer BD = √9.3 onto the number line.',
          'விரைவுத் தீர்வு: AB = 9.3 செ.மீ, BC = 1 செ.மீ எனக் குறித்து AC-ஐ விட்டமாகக் கொண்டு அரைவட்டம் வரைந்து, B-இல் BD ⊥ AC வரையவும்; BD = √9.3-ஐ எண்கோட்டில் குறிக்கவும்.',
          'AB = 9.3 cm, BC = 1 cm ⇒ AC = 10.3 cm, OC = 5.15 cm',
          'AB = 9.3\\text{ cm}, \\quad BC = 1\\text{ cm} \\implies AC = 10.3\\text{ cm}'
        ),
        step(
          'Draw a line with A, B, C such that AB = 9.3 cm and BC = 1 cm. Find the midpoint O of AC (perpendicular bisector) and draw a semicircle with centre O and radius OA = OC = 5.15 cm.',
          'ஒரு கோட்டில் AB = 9.3 செ.மீ, BC = 1 செ.மீ எனக் குறித்து AC-இன் நடுப்புள்ளி O-வைக் கண்டு, O-வை மையமாகவும் OA = OC = 5.15 செ.மீ ஆரமாகவும் கொண்டு அரைவட்டம் வரைக.',
          'OA = OC = OD = (9.3 + 1)/2 = 5.15 cm; OB = 5.15 − 1 = 4.15 cm',
          'OA = OC = OD = 5.15\\text{ cm}, \\qquad OB = 4.15\\text{ cm}'
        ),
        step(
          'Draw BD ⊥ AB at B meeting the semicircle at D. With B as centre and BD as radius, draw an arc cutting the number line at E; then BE = BD = √9.3.',
          'B-இல் AB-க்குச் செங்குத்தாக BD வரைந்து அரைவட்டத்தை D-இல் சந்திக்கச் செய்க. B-ஐ மையமாகவும் BD-ஐ ஆரமாகவும் கொண்டு எண்கோட்டை E-இல் வெட்டுமாறு வில் வரைக.',
          'BD² = OD² − OB² = 5.15² − 4.15² = (5.15 + 4.15)(5.15 − 4.15) = 9.3 × 1 = 9.3 ⇒ BD = √9.3',
          'BD^2 = 5.15^2 - 4.15^2 = (9.3)(1) = 9.3 \\implies BD = BE = \\sqrt{9.3}'
        ),
        step(
          'Understand Deeply — By Pythagoras’ theorem in right triangle OBD, BD² = ((x+1)/2)² − ((x−1)/2)² = x for any x > 0, so BD = √x.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — செங்கோண முக்கோணம் OBD-இல் பிதாகரஸ் தேற்றப்படி BD² = ((x+1)/2)² − ((x−1)/2)² = x என்பதால் BD = √9.3 ஆகிறது.',
          'BE = BD = √9.3 ≈ 3.05',
          'BE = BD = \\sqrt{9.3} \\approx 3.05'
        )
      ],
      answer: 'Constructed on the number line: BE = BD = √9.3 (≈ 3.05).',
      answerTa: 'எண்கோட்டில் குறிக்கப்பட்டது: BE = BD = √9.3 (≈ 3.05).',
      answerLatex: 'BE = BD = \\sqrt{9.3} \\approx 3.05'
    },

    // Example 2.14
    {
      n: 14,
      ref: makeRef(56, 62, 59, 65),
      title: {
        en: 'Representing 4.863 on the Number Line (Successive Magnification)',
        ta: 'தொடர் உருப்பெருக்க முறையில் எண்கோட்டில் 4.863-ஐக் குறித்தல்'
      },
      q: {
        en: 'Represent 4.863 on the number line.',
        ta: 'எண்கோட்டில் 4.863-ஐக் குறிக்கவும்.'
      },
      diagram: { kind: 'magnification', example: '2.14' },
      difficulty: {
        level: 'easy',
        basis: 'Three-stage successive magnification between 4 and 5.'
      },
      steps: [
        step(
          'Quick Solution Plan: Locate 4.863 by zooming in three times: [4, 5] → [4.8, 4.9] → [4.86, 4.87], dividing each interval into 10 equal parts.',
          'விரைவுத் தீர்வு: [4, 5] → [4.8, 4.9] → [4.86, 4.87] என மூன்று நிலைகளில் ஒவ்வொரு இடைவெளியையும் 10 சமபாகங்களாகப் பிரித்து 4.863-ஐக் குறிக்கவும்.',
          '4 < 4.8 < 4.86 < 4.863 < 4.87 < 4.9 < 5',
          '4 < 4.8 < 4.86 < 4.863 < 4.87 < 4.9 < 5'
        ),
        step(
          'Stage 1: Divide [4, 5] into 10 equal parts (4.0, 4.1, …, 5.0) and locate [4.8, 4.9]. Stage 2: Divide [4.8, 4.9] into 10 parts (4.80, 4.81, …, 4.90) and locate [4.86, 4.87].',
          'நிலை 1: [4, 5]-ஐ 10 சமபாகங்களாகப் பிரித்து [4.8, 4.9]-ஐக் கண்டறிக. நிலை 2: [4.8, 4.9]-ஐ 10 சமபாகங்களாகப் பிரித்து [4.86, 4.87]-ஐக் கண்டறிக.',
          '[4, 5] → [4.8, 4.9] → [4.86, 4.87]',
          '[4, 5] \\to [4.8, 4.9] \\to [4.86, 4.87]'
        ),
        step(
          'Stage 3: Divide [4.86, 4.87] into 10 equal parts (4.860, 4.861, …, 4.870) and mark 4.863 (3rd division right of 4.86).',
          'நிலை 3: [4.86, 4.87]-ஐ 10 சமபாகங்களாகப் பிரித்து, 4.86-க்கு வலப்புறம் 3-ஆவது பிரிவான 4.863-ஐக் குறிக்கவும்.',
          '4.863 is marked on [4.86, 4.87]',
          '4.863 \\in [4.86, 4.87]'
        ),
        step(
          'Understand Deeply — Each decimal digit narrows the interval by a factor of 10, so any terminating decimal is located exactly in finitely many zoom steps.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு தசம இலக்கமும் இடைவெளியை 10 மடங்கு சுருக்குவதால், முடிவுறு தசமங்களைச் சில படிகளிலேயே துல்லியமாகக் குறிக்கலாம்.',
          '4.863',
          '4.863'
        )
      ],
      answer: '4.863 is located by successive magnification: [4, 5] → [4.8, 4.9] → [4.86, 4.87] → 4.863.',
      answerTa: 'தொடர் உருப்பெருக்க முறையில் 4.863 குறிக்கப்பட்டது: [4, 5] → [4.8, 4.9] → [4.86, 4.87] → 4.863.',
      answerLatex: '[4, 5] \\to [4.8, 4.9] \\to [4.86, 4.87] \\to 4.863'
    },

    // Example 2.15
    {
      n: 15,
      ref: makeRef(56, 62, 60, 66),
      title: {
        en: 'Representing 3.4̅5̅ up to 4 Decimal Places on the Number Line',
        ta: 'எண்கோட்டில் 3.4̅5̅-ஐ 4 தசம இடங்களுக்குக் குறித்தல்'
      },
      q: {
        en: 'Represent 3.4̅5̅ on the number line up to 4 decimal places.',
        ta: 'எண்கோட்டில் 3.4̅5̅-ஐ 4 தசம இடத் திருத்தமாகக் குறிக்கவும்.'
      },
      diagram: { kind: 'magnification', example: '2.15' },
      difficulty: {
        level: 'easy',
        basis: 'Rounding 3.454545… to 3.4545 and magnifying in four stages.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write 3.4̅5̅ = 3.454545… ≈ 3.4545 (to 4 decimal places), then zoom in four times: [3, 4] → [3.4, 3.5] → [3.45, 3.46] → [3.454, 3.455].',
          'விரைவுத் தீர்வு: 3.4̅5̅ = 3.454545… ≈ 3.4545 (4 தசம இடங்களுக்கு) என எழுதி, [3, 4] → [3.4, 3.5] → [3.45, 3.46] → [3.454, 3.455] என நான்கு நிலைகளில் உருப்பெருக்கம் செய்க.',
          '3.4̅5̅ = 3.454545… ≈ 3.4545',
          '3.\\overline{45} = 3.454545\\ldots \\approx 3.4545'
        ),
        step(
          'Zoom through [3, 4] → [3.4, 3.5] → [3.45, 3.46] → [3.454, 3.455], dividing each interval into 10 equal parts.',
          '[3, 4] → [3.4, 3.5] → [3.45, 3.46] → [3.454, 3.455] என ஒவ்வொரு இடைவெளியையும் 10 சமபாகங்களாகப் பிரிக்கவும்.',
          '[3, 4] → [3.4, 3.5] → [3.45, 3.46] → [3.454, 3.455]',
          '[3, 4] \\to [3.4, 3.5] \\to [3.45, 3.46] \\to [3.454, 3.455]'
        ),
        step(
          'Divide [3.454, 3.455] into 10 equal parts (3.4540 to 3.4550) and mark 3.4545 at the 5th division.',
          '[3.454, 3.455]-ஐ 10 சமபாகங்களாகப் பிரித்து 5-ஆவது பிரிவான 3.4545-ஐக் குறிக்கவும்.',
          'Mark 3.4545 on [3.454, 3.455]',
          '3.4545 \\in [3.454, 3.455]'
        ),
        step(
          'Understand Deeply — Because 3.4̅5̅ is non-terminating, we truncate/round to 4 decimal places (next digit is 4 < 5, so 3.4545) to represent it at 10⁻⁴ precision.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 3.4̅5̅ முடிவுறா தசமம் என்பதால், அடுத்த இலக்கம் 4 < 5 ஆக இருப்பதால் 4 தசம இடங்களுக்கு 3.4545 எனக் குறிக்கிறோம்.',
          '3.4̅5̅ ≈ 3.4545',
          '3.\\overline{45} \\approx 3.4545'
        )
      ],
      answer: '3.4̅5̅ ≈ 3.4545 located via [3, 4] → [3.4, 3.5] → [3.45, 3.46] → [3.454, 3.455] → 3.4545.',
      answerTa: '3.4̅5̅ ≈ 3.4545 என்பது [3, 4] → [3.4, 3.5] → [3.45, 3.46] → [3.454, 3.455] → 3.4545 வழியாகக் குறிக்கப்பட்டது.',
      answerLatex: '3.\\overline{45} \\approx 3.4545'
    },

    // Example 2.16
    {
      n: 16,
      ref: makeRef(60, 66, 64, 70),
      title: {
        en: 'Expressing Numbers in the Form 2ⁿ',
        ta: 'எண்களை 2ⁿ வடிவில் எழுதுதல்'
      },
      q: {
        en: 'Express the following in the form 2ⁿ: (i) 8 (ii) 32 (iii) 1/4 (iv) √2 (v) √8.',
        ta: 'பின்வருவனவற்றை 2ⁿ வடிவில் எழுதுக: (i) 8 (ii) 32 (iii) 1/4 (iv) √2 (v) √8.'
      },
      questionMath: {
        en: { latex: '\\text{(i) }8 \\quad \\text{(ii) }32 \\quad \\text{(iii) }\\dfrac{1}{4} \\quad \\text{(iv) }\\sqrt{2} \\quad \\text{(v) }\\sqrt{8}', display: true, fallback: '(i) 8  (ii) 32  (iii) 1/4  (iv) √2  (v) √8' },
        ta: { latex: '\\text{(i) }8 \\quad \\text{(ii) }32 \\quad \\text{(iii) }\\dfrac{1}{4} \\quad \\text{(iv) }\\sqrt{2} \\quad \\text{(v) }\\sqrt{8}', display: true, fallback: '(i) 8  (ii) 32  (iii) 1/4  (iv) √2  (v) √8' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Rewriting powers, reciprocals, and square roots with base 2.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write each number as a power of 2 using 1/2ᵏ = 2⁻ᵏ and √(2ᵏ) = 2^(k/2).',
          'விரைவுத் தீர்வு: 1/2ᵏ = 2⁻ᵏ மற்றும் √(2ᵏ) = 2^(k/2) என்ற அடுக்கு விதிகளைப் பயன்படுத்தி ஒவ்வொரு எண்ணையும் 2ⁿ வடிவில் எழுதுக.',
          '1/2ᵏ = 2⁻ᵏ, √(2ᵏ) = 2^(k/2)',
          '\\dfrac{1}{2^k} = 2^{-k}, \\qquad \\sqrt{2^k} = 2^{k/2}'
        ),
        step(
          '(i) 8 = 2 × 2 × 2 = 2³. (ii) 32 = 2 × 2 × 2 × 2 × 2 = 2⁵. (iii) 1/4 = 1/2² = 2⁻².',
          '(i) 8 = 2³. (ii) 32 = 2⁵. (iii) 1/4 = 1/2² = 2⁻².',
          '8 = 2³, 32 = 2⁵, 1/4 = 2⁻²',
          '\\text{(i) } 8 = 2^3, \\qquad \\text{(ii) } 32 = 2^5, \\qquad \\text{(iii) } \\dfrac{1}{4} = \\dfrac{1}{2^2} = 2^{-2}'
        ),
        step(
          '(iv) √2 = 2^(1/2). (v) √8 = √(2³) = (2³)^(1/2) = 2^(3/2).',
          '(iv) √2 = 2^(1/2). (v) √8 = √(2³) = (2³)^(1/2) = 2^(3/2).',
          '√2 = 2^(1/2), √8 = 2^(3/2)',
          '\\text{(iv) } \\sqrt{2} = 2^{1/2}, \\qquad \\text{(v) } \\sqrt{8} = \\left(2^3\\right)^{1/2} = 2^{3/2}'
        ),
        step(
          'Understand Deeply — Fractional exponents turn roots into rational powers, allowing radicals and fractions to share the same exponent laws as integers.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பின்ன அடுக்குகள் மூலங்களை விகிதமுறு அடுக்குகளாக மாற்றுவதால் ஒரே அடுக்கு விதிகளைப் பயன்படுத்த முடிகிறது.',
          '2³, 2⁵, 2⁻², 2^(1/2), 2^(3/2)',
          '2^3,\\ 2^5,\\ 2^{-2},\\ 2^{1/2},\\ 2^{3/2}'
        )
      ],
      answer: '(i) 2³; (ii) 2⁵; (iii) 2⁻²; (iv) 2^(1/2); (v) 2^(3/2).',
      answerTa: '(i) 2³; (ii) 2⁵; (iii) 2⁻²; (iv) 2^(1/2); (v) 2^(3/2).',
      answerLatex: '\\text{(i) } 2^3,\\ \\text{(ii) } 2^5,\\ \\text{(iii) } 2^{-2},\\ \\text{(iv) } 2^{1/2},\\ \\text{(v) } 2^{3/2}'
    },

    // Example 2.17
    {
      n: 17,
      ref: makeRef(61, 67, 65, 71),
      title: {
        en: 'Evaluating Fractional and Negative Exponents',
        ta: 'பின்ன மற்றும் எதிர் அடுக்குகளின் மதிப்பு காணுதல்'
      },
      q: {
        en: 'Find the value of (i) 81^(5/4) (ii) 64^(−2/3).',
        ta: 'மதிப்பு காண்க: (i) 81^(5/4) (ii) 64^(−2/3).'
      },
      questionMath: {
        en: { latex: '\\text{(i) } 81^{5/4} \\qquad \\text{(ii) } 64^{-2/3}', display: true, fallback: '(i) 81^(5/4)  (ii) 64^(-2/3)' },
        ta: { latex: '\\text{(i) } 81^{5/4} \\qquad \\text{(ii) } 64^{-2/3}', display: true, fallback: '(i) 81^(5/4)  (ii) 64^(-2/3)' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Rewriting bases 81 = 3⁴ and 64 = 4³ to cancel fractional exponents.'
      },
      steps: [
        step(
          'Quick Solution Plan: Express each base as a power matching the denominator of its exponent (81 = 3⁴, 64 = 4³) so the fractional denominator cancels cleanly.',
          'விரைவுத் தீர்வு: அடுக்கின் பகுதியுடன் நீங்குமாறு 81 = 3⁴ மற்றும் 64 = 4³ என அடிமானத்தை மாற்றி சுருக்கவும்.',
          '81 = 3⁴, 64 = 4³',
          '81 = 3^4, \\qquad 64 = 4^3'
        ),
        step(
          '(i) Substitute 81 = 3⁴: (3⁴)^(5/4) = 3^(4 × 5/4) = 3⁵ = 243.',
          '(i) 81 = 3⁴ எனப் பிரதியிட: (3⁴)^(5/4) = 3⁵ = 243.',
          '81^(5/4) = (3⁴)^(5/4) = 3⁵ = 243',
          '81^{5/4} = (3^4)^{5/4} = 3^5 = 3 \\times 3 \\times 3 \\times 3 \\times 3 = 243'
        ),
        step(
          '(ii) Use a⁻ᵐ = 1/aᵐ and 64 = 4³: 64^(−2/3) = 1 / 64^(2/3) = 1 / (4³)^(2/3) = 1 / 4² = 1/16.',
          '(ii) a⁻ᵐ = 1/aᵐ மற்றும் 64 = 4³ எனப் பிரதியிட: 64^(−2/3) = 1 / 4² = 1/16.',
          '64^(−2/3) = 1 / (4³)^(2/3) = 1 / 4² = 1/16',
          '64^{-2/3} = \\dfrac{1}{64^{2/3}} = \\dfrac{1}{(4^3)^{2/3}} = \\dfrac{1}{4^2} = \\dfrac{1}{16}'
        ),
        step(
          'Understand Deeply — Taking the root first (⁴√81 = 3, ³√64 = 4) keeps intermediate numbers small before raising to the numerator power.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முதலில் மூலம் (⁴√81 = 3, ³√64 = 4) எடுத்த பின் அடுக்கைக் கணக்கிட்டால் எண்கள் சிறியதாகவே இருக்கும்.',
          '(i) 243, (ii) 1/16',
          '\\text{(i) } 243, \\qquad \\text{(ii) } \\dfrac{1}{16}'
        )
      ],
      answer: '(i) 243; (ii) 1/16.',
      answerTa: '(i) 243; (ii) 1/16.',
      answerLatex: '\\text{(i) } 243, \\qquad \\text{(ii) } \\dfrac{1}{16}'
    },

    // Example 2.18
    {
      n: 18,
      ref: makeRef(62, 68, 66, 72),
      title: {
        en: 'Reducing Surds to the Same Order',
        ta: 'முறுடுகளை ஒரே வரிசையில் மாற்றுதல்'
      },
      q: {
        en: 'Can you reduce the following numbers to surds of same order: (i) √3 (ii) ⁴√3 (iii) ³√3.',
        ta: 'பின்வரும் எண்களை ஒரே வரிசையுடைய முறுடுகளாக மாற்ற முடியுமா: (i) √3 (ii) ⁴√3 (iii) ³√3.'
      },
      questionMath: {
        en: { latex: '\\text{(i) }\\sqrt{3} \\qquad \\text{(ii) }\\sqrt[4]{3} \\qquad \\text{(iii) }\\sqrt[3]{3}', display: true, fallback: '(i) √3  (ii) ⁴√3  (iii) ³√3' },
        ta: { latex: '\\text{(i) }\\sqrt{3} \\qquad \\text{(ii) }\\sqrt[4]{3} \\qquad \\text{(iii) }\\sqrt[3]{3}', display: true, fallback: '(i) √3  (ii) ⁴√3  (iii) ³√3' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Finding LCM of radical orders 2, 4, 3 and rewriting with denominator 12.'
      },
      steps: [
        step(
          'Quick Solution Plan: The orders are 2, 4, and 3, whose LCM is 12. Rewrite each fractional exponent with denominator 12, then convert back to a 12th root.',
          'விரைவுத் தீர்வு: முறுடுகளின் வரிசைகள் 2, 4, 3 ஆகியவற்றின் மீ.பொ.ம 12 ஆகும். ஒவ்வொரு பின்ன அடுக்கையும் பகுதி 12 வருமாறு மாற்றி 12-ஆம் படி மூலமாக எழுதுக.',
          'LCM(2, 4, 3) = 12',
          '\\text{LCM}(2, 4, 3) = 12'
        ),
        step(
          'Convert each surd to order 12 by multiplying numerator and denominator of its fractional exponent.',
          'ஒவ்வொரு முறுடையும் வரிசை 12 கொண்ட முறுடாக மாற்றுக.',
          '√3 = 3^(6/12) = ¹²√729; ⁴√3 = 3^(3/12) = ¹²√27; ³√3 = 3^(4/12) = ¹²√81',
          '\\begin{aligned} \\sqrt{3} &= 3^{1/2} = 3^{6/12} = \\sqrt[12]{3^6} = \\sqrt[12]{729} \\\\ \\sqrt[4]{3} &= 3^{1/4} = 3^{3/12} = \\sqrt[12]{3^3} = \\sqrt[12]{27} \\\\ \\sqrt[3]{3} &= 3^{1/3} = 3^{4/12} = \\sqrt[12]{3^4} = \\sqrt[12]{81} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Now all three share order 12, making them easy to compare: ⁴√3 < ³√3 < √3 because 27 < 81 < 729.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இப்போது மூன்றுமே 12-ஆம் வரிசையில் உள்ளதால் ஒப்பிடுவது எளிது: 27 < 81 < 729 என்பதால் ⁴√3 < ³√3 < √3.',
          '¹²√729, ¹²√27, ¹²√81',
          '\\sqrt[12]{729}, \\quad \\sqrt[12]{27}, \\quad \\sqrt[12]{81}'
        )
      ],
      answer: 'Yes: ¹²√729, ¹²√27, and ¹²√81 (all of order 12).',
      answerTa: 'ஆம்: ¹²√729, ¹²√27 மற்றும் ¹²√81 (அனைத்தும் வரிசை 12).',
      answerLatex: '\\sqrt[12]{729}, \\qquad \\sqrt[12]{27}, \\qquad \\sqrt[12]{81}'
    },

    // Example 2.19
    {
      n: 19,
      ref: makeRef(63, 69, 67, 73),
      title: {
        en: 'Simplest Form of Surds and Comparing ³√7 and ⁴√5',
        ta: 'முறுடுகளின் எளிய வடிவம் மற்றும் ³√7, ⁴√5 ஒப்பீடு'
      },
      q: {
        en: '1. Express the surds in the simplest form: (i) √8 (ii) ³√192. 2. Show that ³√7 > ⁴√5.',
        ta: '1. எளிய வடிவில் எழுதுக: (i) √8 (ii) ³√192. 2. ³√7 > ⁴√5 எனக் காட்டுக.'
      },
      questionMath: {
        en: { latex: '\\text{1. (i) }\\sqrt{8},\\ \\text{(ii) }\\sqrt[3]{192} \\qquad \\text{2. Show } \\sqrt[3]{7} > \\sqrt[4]{5}', display: true, fallback: '1. (i) √8, (ii) ³√192  2. Show ³√7 > ⁴√5' },
        ta: { latex: '\\text{1. (i) }\\sqrt{8},\\ \\text{(ii) }\\sqrt[3]{192} \\qquad \\text{2. } \\sqrt[3]{7} > \\sqrt[4]{5} \\text{ எனக் காட்டுக}', display: true, fallback: '1. (i) √8, (ii) ³√192  2. ³√7 > ⁴√5 எனக் காட்டுக' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Factoring out perfect squares/cubes and comparing surds via LCM order 12.'
      },
      steps: [
        step(
          'Quick Solution Plan: For (1), pull out the largest perfect square or cube factor; for (2), convert both surds to common order LCM(3, 4) = 12 and compare radicands.',
          'விரைவுத் தீர்வு: (1)-க்கு வர்க்க/கன காரணிகளை வெளியே எடுக்கவும்; (2)-க்கு வரிசை 12-க்கு மாற்றி மூலத்தினுள் உள்ள எண்களை ஒப்பிடவும்.',
          'LCM(3, 4) = 12',
          '\\text{LCM}(3, 4) = 12'
        ),
        step(
          '1. (i) √8 = √(4 × 2) = 2√2. (ii) ³√192 = ³√(64 × 3) = ³√(4³ × 3) = 4 ³√3.',
          '1. (i) √8 = √(4 × 2) = 2√2. (ii) ³√192 = ³√(4³ × 3) = 4 ³√3.',
          '√8 = 2√2, ³√192 = 4 ³√3',
          '\\begin{aligned} \\text{(i) } \\sqrt{8} &= \\sqrt{4 \\times 2} = 2\\sqrt{2} \\\\ \\text{(ii) } \\sqrt[3]{192} &= \\sqrt[3]{4 \\times 4 \\times 4 \\times 3} = 4\\sqrt[3]{3} \\end{aligned}'
        ),
        step(
          '2. Convert ³√7 and ⁴√5 to order 12: ³√7 = ¹²√(7⁴) = ¹²√2401 and ⁴√5 = ¹²√(5³) = ¹²√125.',
          '2. ³√7 மற்றும் ⁴√5-ஐ வரிசை 12-க்கு மாற்ற: ³√7 = ¹²√2401 மற்றும் ⁴√5 = ¹²√125.',
          '³√7 = ¹²√2401, ⁴√5 = ¹²√125; 2401 > 125 ⇒ ³√7 > ⁴√5',
          '\\begin{aligned} \\sqrt[3]{7} &= 7^{4/12} = \\sqrt[12]{7^4} = \\sqrt[12]{2401} \\\\ \\sqrt[4]{5} &= 5^{3/12} = \\sqrt[12]{5^3} = \\sqrt[12]{125} \\\\ \\because 2401 > 125,&\\quad \\sqrt[12]{2401} > \\sqrt[12]{125} \\implies \\sqrt[3]{7} > \\sqrt[4]{5} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Since the 12th-root function increases with its radicand, comparing 2401 and 125 settles the inequality immediately.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரே வரிசை 12-இல் உள்ளதால் 2401 > 125 என்பதைக் கொண்டே ³√7 > ⁴√5 என எளிதில் நிறுவலாம்.',
          '1. (i) 2√2, (ii) 4 ³√3; 2. ³√7 > ⁴√5',
          '\\sqrt[3]{7} > \\sqrt[4]{5}'
        )
      ],
      answer: '1. (i) 2√2, (ii) 4 ³√3; 2. Shown that ³√7 > ⁴√5 (¹²√2401 > ¹²√125).',
      answerTa: '1. (i) 2√2, (ii) 4 ³√3; 2. ³√7 > ⁴√5 எனக் காட்டப்பட்டது (¹²√2401 > ¹²√125).',
      answerLatex: '\\text{1. (i) } 2\\sqrt{2},\\ \\text{(ii) } 4\\sqrt[3]{3}; \\qquad \\text{2. } \\sqrt[3]{7} > \\sqrt[4]{5}'
    },

    // Example 2.20
    {
      n: 20,
      ref: makeRef(63, 69, 67, 73),
      title: {
        en: 'Arranging Surds in Ascending Order',
        ta: 'முறுடுகளை ஏறுவரிசையில் எழுதுதல்'
      },
      q: {
        en: 'Arrange in ascending order: ³√2, √4, ⁴√3.',
        ta: 'ஏறுவரிசையில் எழுதுக: ³√2, √4, ⁴√3.'
      },
      questionMath: {
        en: { latex: '\\sqrt[3]{2},\\ \\sqrt{4},\\ \\sqrt[4]{3}', display: true, fallback: '³√2, √4, ⁴√3' },
        ta: { latex: '\\sqrt[3]{2},\\ \\sqrt{4},\\ \\sqrt[4]{3}', display: true, fallback: '³√2, √4, ⁴√3' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Converting orders 3, 2, 4 to LCM 12 and sorting radicands.'
      },
      steps: [
        step(
          'Quick Solution Plan: Find LCM(3, 2, 4) = 12, rewrite each surd as a 12th root, and sort by the radicands.',
          'விரைவுத் தீர்வு: 3, 2, 4 ஆகியவற்றின் மீ.பொ.ம 12 ஆகும். மூன்றையும் 12-ஆம் வரிசை முறுடுகளாக மாற்றி ஏறுவரிசையில் எழுதுக.',
          'Orders are 3, 2, 4; LCM(3, 2, 4) = 12',
          '\\text{LCM}(3, 2, 4) = 12'
        ),
        step(
          'Rewrite each surd with order 12: ³√2 = ¹²√16, √4 = ¹²√4096, ⁴√3 = ¹²√27.',
          'ஒவ்வொரு முறுடையும் வரிசை 12-இல் எழுதுக: ³√2 = ¹²√16, √4 = ¹²√4096, ⁴√3 = ¹²√27.',
          '³√2 = ¹²√16, √4 = ¹²√4096, ⁴√3 = ¹²√27',
          '\\begin{aligned} \\sqrt[3]{2} &= 2^{4/12} = \\sqrt[12]{2^4} = \\sqrt[12]{16} \\\\ \\sqrt{4} &= 4^{6/12} = \\sqrt[12]{4^6} = \\sqrt[12]{4096} \\\\ \\sqrt[4]{3} &= 3^{3/12} = \\sqrt[12]{3^3} = \\sqrt[12]{27} \\end{aligned}'
        ),
        step(
          'Order the radicands: 16 < 27 < 4096, so ³√2 < ⁴√3 < √4.',
          '16 < 27 < 4096 என்பதால் ஏறுவரிசை ³√2, ⁴√3, √4 ஆகும்.',
          '¹²√16 < ¹²√27 < ¹²√4096 ⇒ ³√2 < ⁴√3 < √4',
          '\\sqrt[12]{16} < \\sqrt[12]{27} < \\sqrt[12]{4096} \\implies \\sqrt[3]{2},\\ \\sqrt[4]{3},\\ \\sqrt{4}'
        ),
        step(
          'Understand Deeply — Notice √4 = 2 directly, while ³√2 ≈ 1.26 and ⁴√3 ≈ 1.32, which confirms ³√2 < ⁴√3 < √4.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — √4 = 2, ³√2 ≈ 1.26, ⁴√3 ≈ 1.32 என்பதால் ³√2 < ⁴√3 < √4 என்பது உறுதியாகிறது.',
          '³√2, ⁴√3, √4',
          '\\sqrt[3]{2} < \\sqrt[4]{3} < \\sqrt{4}'
        )
      ],
      answer: '³√2, ⁴√3, √4',
      answerTa: '³√2, ⁴√3, √4',
      answerLatex: '\\sqrt[3]{2},\\ \\sqrt[4]{3},\\ \\sqrt{4}'
    },

    // Example 2.21
    {
      n: 21,
      ref: makeRef(63, 69, 68, 74),
      title: {
        en: 'Order, Radicand, and Coefficient of Simplified Surds',
        ta: 'எளிய வடிவ முறுடுகளின் வரிசை, அடிமானம் மற்றும் கெழு'
      },
      q: {
        en: 'Express each of the following surds in its simplest form: (i) ³√108 (ii) (1024)^(−2/3) and find its order, radicand and coefficient.',
        ta: 'பின்வரும் முறுடுகளை எளிய வடிவில் எழுதி அதன் வரிசை, அடிமானம் மற்றும் கெழுவைக் காண்க: (i) ³√108 (ii) (1024)^(−2/3).'
      },
      questionMath: {
        en: { latex: '\\text{(i) }\\sqrt[3]{108} \\qquad \\text{(ii) }(1024)^{-2/3}', display: true, fallback: '(i) ³√108  (ii) (1024)^(-2/3)' },
        ta: { latex: '\\text{(i) }\\sqrt[3]{108} \\qquad \\text{(ii) }(1024)^{-2/3}', display: true, fallback: '(i) ³√108  (ii) (1024)^(-2/3)' }
      },
      difficulty: {
        level: 'medium',
        basis: 'Prime factorising 108 and 1024 to extract cube roots and identify surd parts.'
      },
      steps: [
        step(
          'Quick Solution Plan: Prime factorise 108 and 1024, extract all perfect cubes out of the cube root, then read order, radicand, and coefficient from c · ⁿ√a.',
          'விரைவுத் தீர்வு: 108 மற்றும் 1024-ஐப் பகாக் காரணிகளாகப் பிரித்து முழுக் கனங்களை வெளியே எடுத்து c · ⁿ√a வடிவில் வரிசை, அடிமானம், கெழு காண்க.',
          'In c · ⁿ√a: order = n, radicand = a, coefficient = c',
          '\\text{In } c\\sqrt[n]{a}: \\text{order} = n,\\ \\text{radicand} = a,\\ \\text{coefficient} = c'
        ),
        step(
          '(i) 108 = 27 × 4 = 3³ × 4, so ³√108 = 3 ³√4. Here order = 3, radicand = 4, coefficient = 3.',
          '(i) 108 = 27 × 4 = 3³ × 4 என்பதால் ³√108 = 3 ³√4. வரிசை = 3, அடிமானம் = 4, கெழு = 3.',
          '³√108 = 3 ³√4 (order = 3, radicand = 4, coefficient = 3)',
          '\\sqrt[3]{108} = \\sqrt[3]{3^3 \\times 4} = 3\\sqrt[3]{4} \\implies \\text{order} = 3,\\ \\text{radicand} = 4,\\ \\text{coefficient} = 3'
        ),
        step(
          '(ii) 1024 = 2¹⁰ = (2³)³ × 2 = 8³ × 2. With exponent −2/3: (1024)^(−2/3) = (8³ × 2)^(−2/3) = 8⁻² × 2^(−2/3) = (1/64) × ³√(1/4).',
          '(ii) 1024 = 2¹⁰ = 8³ × 2. அடுக்கு −2/3 என்பதால் (1024)^(−2/3) = (1/64) ³√(1/4). வரிசை = 3, அடிமானம் = 1/4, கெழு = 1/64.',
          '(1024)^(−2/3) = (1/64) ³√(1/4) (order = 3, radicand = 1/4, coefficient = 1/64)',
          '\\begin{aligned} 1024 &= 2^{10} = (2^3)^3 \\times 2 = 8^3 \\times 2 \\\\ (1024)^{-2/3} &= \\left(8\\sqrt[3]{2}\\right)^{-2} = \\dfrac{1}{8^2} \\cdot \\dfrac{1}{\\sqrt[3]{2^2}} = \\dfrac{1}{64}\\sqrt[3]{\\dfrac{1}{4}} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Note that ³√(1/4) can also be written as (1/2) ³√2 if rationalised, giving (1/128) ³√2, which equals the same value; the textbook keeps radicand 1/4 and coefficient 1/64.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பகுதியை விகிதமுறுப்படுத்தினால் (1/128) ³√2 எனவும் எழுதலாம்; பாடநூலில் (1/64) ³√(1/4) எனக் கொடுக்கப்பட்டுள்ளது.',
          'order = 3, radicand = 1/4, coefficient = 1/64',
          '\\text{order} = 3,\\ \\text{radicand} = \\dfrac{1}{4},\\ \\text{coefficient} = \\dfrac{1}{64}'
        )
      ],
      answer: '(i) 3 ³√4 (order = 3, radicand = 4, coefficient = 3); (ii) (1/64) ³√(1/4) (order = 3, radicand = 1/4, coefficient = 1/64).',
      answerTa: '(i) 3 ³√4 (வரிசை = 3, அடிமானம் = 4, கெழு = 3); (ii) (1/64) ³√(1/4) (வரிசை = 3, அடிமானம் = 1/4, கெழு = 1/64).',
      answerLatex: '\\text{(i) } 3\\sqrt[3]{4}\\ (3, 4, 3); \\qquad \\text{(ii) } \\dfrac{1}{64}\\sqrt[3]{\\dfrac{1}{4}}\\ \\left(3, \\dfrac{1}{4}, \\dfrac{1}{64}\\right)'
    },

    // Example 2.22
    {
      n: 22,
      ref: makeRef(64, 70, 69, 75),
      title: {
        en: 'Adding and Subtracting Like Surds',
        ta: 'ஒத்த முறுடுகளைக் கூட்டுதல் மற்றும் கழித்தல்'
      },
      q: {
        en: '(i) Add 3√7 and 5√7. Check whether the sum is rational or irrational. (ii) Subtract 4√5 from 7√5. Is the answer rational or irrational?',
        ta: '(i) 3√7 மற்றும் 5√7 ஆகியவற்றைக் கூட்டுக. கிடைக்கும் விடை விகிதமுறு எண்ணா அல்லது விகிதமுறா எண்ணா? (ii) 7√5-இலிருந்து 4√5-ஐக் கழிக்க. விடை விகிதமுறு எண்ணா அல்லது விகிதமுறா எண்ணா?'
      },
      difficulty: {
        level: 'easy',
        basis: 'Combining like surds by adding or subtracting their coefficients.'
      },
      steps: [
        step(
          'Quick Solution Plan: Like surds have the same order and same radicand, so combine their coefficients just like algebraic terms (a√k ± b√k = (a ± b)√k).',
          'விரைவுத் தீர்வு: ஒத்த முறுடுகளின் கெழுக்களை மட்டும் கூட்டி அல்லது கழித்து முறுடுப் பகுதியை அப்படியே எழுதுக.',
          'a√k ± b√k = (a ± b)√k',
          'a\\sqrt{k} \\pm b\\sqrt{k} = (a \\pm b)\\sqrt{k}'
        ),
        step(
          '(i) 3√7 + 5√7 = (3 + 5)√7 = 8√7, which is irrational because √7 is irrational.',
          '(i) 3√7 + 5√7 = (3 + 5)√7 = 8√7; √7 விகிதமுறா எண் என்பதால் விடை விகிதமுறா எண்ணாகும்.',
          '3√7 + 5√7 = 8√7 (irrational)',
          '3\\sqrt{7} + 5\\sqrt{7} = (3 + 5)\\sqrt{7} = 8\\sqrt{7} \\text{ (irrational)}'
        ),
        step(
          '(ii) 7√5 − 4√5 = (7 − 4)√5 = 3√5, which is irrational because √5 is irrational.',
          '(ii) 7√5 − 4√5 = (7 − 4)√5 = 3√5; √5 விகிதமுறா எண் என்பதால் விடை விகிதமுறா எண்ணாகும்.',
          '7√5 − 4√5 = 3√5 (irrational)',
          '7\\sqrt{5} - 4\\sqrt{5} = (7 - 4)\\sqrt{5} = 3\\sqrt{5} \\text{ (irrational)}'
        ),
        step(
          'Understand Deeply — A non-zero rational multiple of an irrational surd is always irrational.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பூஜ்ஜியமற்ற விகிதமுறு எண்ணுடன் ஒரு விகிதமுறா முறுடைப் பெருக்கினால் எப்போதும் விகிதமுறா எண்ணே கிடைக்கும்.',
          '(i) 8√7 (irrational); (ii) 3√5 (irrational)',
          '8\\sqrt{7}, \\quad 3\\sqrt{5}'
        )
      ],
      answer: '(i) 8√7 (irrational); (ii) 3√5 (irrational).',
      answerTa: '(i) 8√7 (விகிதமுறா எண்); (ii) 3√5 (விகிதமுறா எண்).',
      answerLatex: '\\text{(i) } 8\\sqrt{7}\\text{ (irrational)}, \\qquad \\text{(ii) } 3\\sqrt{5}\\text{ (irrational)}'
    },

    // Example 2.23
    {
      n: 23,
      ref: makeRef(64, 70, 69, 75),
      title: {
        en: 'Simplifying Sums of Surds by Reducing to Like Surds',
        ta: 'ஒத்த முறுடுகளாக மாற்றிச் சுருக்குதல்'
      },
      q: {
        en: 'Simplify the following: (i) √63 − √175 + √28 (ii) 2 ³√40 + 3 ³√625 − 4 ³√320.',
        ta: 'சுருக்குக: (i) √63 − √175 + √28 (ii) 2 ³√40 + 3 ³√625 − 4 ³√320.'
      },
      questionMath: {
        en: { latex: '\\text{(i) }\\sqrt{63} - \\sqrt{175} + \\sqrt{28} \\qquad \\text{(ii) }2\\sqrt[3]{40} + 3\\sqrt[3]{625} - 4\\sqrt[3]{320}', display: true, fallback: '(i) √63 - √175 + √28  (ii) 2 ³√40 + 3 ³√625 - 4 ³√320' },
        ta: { latex: '\\text{(i) }\\sqrt{63} - \\sqrt{175} + \\sqrt{28} \\qquad \\text{(ii) }2\\sqrt[3]{40} + 3\\sqrt[3]{625} - 4\\sqrt[3]{320}', display: true, fallback: '(i) √63 - √175 + √28  (ii) 2 ³√40 + 3 ³√625 - 4 ³√320' }
      },
      difficulty: {
        level: 'medium',
        basis: 'Factoring out perfect squares/cubes to reveal common radicands √7 and ³√5.'
      },
      steps: [
        step(
          'Quick Solution Plan: Simplify each radical to its lowest radicand so like surds appear, then combine coefficients.',
          'விரைவுத் தீர்வு: ஒவ்வொரு முறுடிலிருந்தும் வர்க்க/கன காரணிகளை வெளியே எடுத்து ஒத்த முறுடுகளாக மாற்றி கெழுக்களைக் கூட்டி கழிக்கவும்.',
          'Reduce to like surds, then combine',
          '\\text{Simplify each radical first}'
        ),
        step(
          '(i) Factor out perfect squares: √63 = 3√7, √175 = 5√7, √28 = 2√7. Then 3√7 − 5√7 + 2√7 = 0.',
          '(i) √63 = 3√7, √175 = 5√7, √28 = 2√7. எனவே 3√7 − 5√7 + 2√7 = 0.',
          '3√7 − 5√7 + 2√7 = 5√7 − 5√7 = 0',
          '\\begin{aligned} \\sqrt{63} - \\sqrt{175} + \\sqrt{28} &= \\sqrt{9 \\times 7} - \\sqrt{25 \\times 7} + \\sqrt{4 \\times 7} \\\\ &= 3\\sqrt{7} - 5\\sqrt{7} + 2\\sqrt{7} = (3 - 5 + 2)\\sqrt{7} = 0 \\end{aligned}'
        ),
        step(
          '(ii) Factor out perfect cubes: ³√40 = 2 ³√5, ³√625 = 5 ³√5, ³√320 = 4 ³√5. Combine coefficients.',
          '(ii) ³√40 = 2 ³√5, ³√625 = 5 ³√5, ³√320 = 4 ³√5. கெழுக்களைச் சுருக்க 3 ³√5 கிடைக்கும்.',
          '4 ³√5 + 15 ³√5 − 16 ³√5 = 3 ³√5',
          '\\begin{aligned} 2\\sqrt[3]{40} + 3\\sqrt[3]{625} - 4\\sqrt[3]{320} &= 2\\sqrt[3]{8 \\times 5} + 3\\sqrt[3]{125 \\times 5} - 4\\sqrt[3]{64 \\times 5} \\\\ &= 4\\sqrt[3]{5} + 15\\sqrt[3]{5} - 16\\sqrt[3]{5} \\\\ &= (4 + 15 - 16)\\sqrt[3]{5} = 3\\sqrt[3]{5} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice in (i) that three irrational surds cancelled completely to give the rational number 0!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (i)-இல் மூன்று விகிதமுறா முறுடுகளும் ஒன்றையொன்று நீக்கி 0 என்ற விகிதமுறு எண்ணைத் தந்துள்ளன.',
          '(i) 0, (ii) 3 ³√5',
          '\\text{(i) } 0, \\qquad \\text{(ii) } 3\\sqrt[3]{5}'
        )
      ],
      answer: '(i) 0; (ii) 3 ³√5.',
      answerTa: '(i) 0; (ii) 3 ³√5.',
      answerLatex: '\\text{(i) } 0, \\qquad \\text{(ii) } 3\\sqrt[3]{5}'
    },

    // Example 2.24
    {
      n: 24,
      ref: makeRef(65, 71, 70, 76),
      title: {
        en: 'Multiplying Cube-Root Surds',
        ta: 'முப்படி முறுடுகளைப் பெருக்குதல்'
      },
      q: {
        en: 'Multiply ³√40 and ³√16.',
        ta: '³√40 மற்றும் ³√16 ஆகியவற்றைப் பெருக்குக.'
      },
      questionMath: {
        en: { latex: '\\sqrt[3]{40} \\times \\sqrt[3]{16}', display: true, fallback: '³√40 × ³√16' },
        ta: { latex: '\\sqrt[3]{40} \\times \\sqrt[3]{16}', display: true, fallback: '³√40 × ³√16' }
      },
      difficulty: {
        level: 'easy',
        basis: 'Factorising radicands and grouping triples of 2 under the cube root.'
      },
      steps: [
        step(
          'Quick Solution Plan: Both surds have order 3, so factorise 40 = 2³ × 5 and 16 = 2⁴ under one cube root and pull out pairs of 2³.',
          'விரைவுத் தீர்வு: இரண்டும் வரிசை 3 கொண்ட முறுடுகள் என்பதால் 40 = 2³ × 5 மற்றும் 16 = 2⁴ எனப் பிரித்து ஒரே முப்படி மூலத்திற்குள் பெருக்கி முழுக் கனங்களை வெளியே எடுக்கவும்.',
          '³√a × ³√b = ³√(ab)',
          '\\sqrt[3]{a} \\times \\sqrt[3]{b} = \\sqrt[3]{ab}'
        ),
        step(
          'Write 40 = 2 × 2 × 2 × 5 and 16 = 2 × 2 × 2 × 2, then extract 2 × 2 = 4 from the cube root.',
          '40 = 2³ × 5 மற்றும் 16 = 2³ × 2 என எழுதி, 2 × 2 = 4-ஐ வெளியே எடுக்கவும்.',
          '³√40 × ³√16 = ³√(2³ × 5) × ³√(2³ × 2) = 2 ³√5 × 2 ³√2 = 4 ³√10',
          '\\begin{aligned} \\sqrt[3]{40} \\times \\sqrt[3]{16} &= \\sqrt[3]{2^3 \\times 5} \\times \\sqrt[3]{2^3 \\times 2} \\\\ &= 2\\sqrt[3]{5} \\times 2\\sqrt[3]{2} = 4\\sqrt[3]{10} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Factorising before multiplying avoids computing 40 × 16 = 640 and then hunting for its cube factor 64.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முதலில் பகாக் காரணிகளாகப் பிரிப்பதால் 40 × 16 = 640 எனப் பெருக்குவதைத் தவிர்த்து எளிதாக 4 ³√10 பெற முடிகிறது.',
          '4 ³√10',
          '4\\sqrt[3]{10}'
        )
      ],
      answer: '4 ³√10',
      answerTa: '4 ³√10',
      answerLatex: '4\\sqrt[3]{10}'
    },

    // Example 2.25
    {
      n: 25,
      ref: makeRef(66, 72, 71, 77),
      title: {
        en: 'Multiplying Mixed Surds in Simplest Form',
        ta: 'கலப்பு முறுடுகளைப் பெருக்கி எளிய வடிவில் எழுதுதல்'
      },
      q: {
        en: 'Compute and give the answer in the simplest form: 2√72 × 5√32 × 3√50.',
        ta: 'கணக்கிட்டு எளிய வடிவில் விடை தருக: 2√72 × 5√32 × 3√50.'
      },
      questionMath: {
        en: { latex: '2\\sqrt{72} \\times 5\\sqrt{32} \\times 3\\sqrt{50}', display: true, fallback: '2√72 × 5√32 × 3√50' },
        ta: { latex: '2\\sqrt{72} \\times 5\\sqrt{32} \\times 3\\sqrt{50}', display: true, fallback: '2√72 × 5√32 × 3√50' }
      },
      difficulty: {
        level: 'medium',
        basis: 'Simplifying each square root to a multiple of √2 before multiplying.'
      },
      steps: [
        step(
          'Quick Solution Plan: Simplify √72, √32, and √50 first, then multiply all integer coefficients together and the remaining √2 factors together.',
          'விரைவுத் தீர்வு: முதலில் √72, √32, √50 ஆகியவற்றைச் சுருக்கி, முழு எண் கெழுக்களைத் தனியாகவும் √2 காரணிகளைத் தனியாகவும் பெருக்கவும்.',
          '√72 = 6√2, √32 = 4√2, √50 = 5√2',
          '\\sqrt{72} = 6\\sqrt{2}, \\quad \\sqrt{32} = 4\\sqrt{2}, \\quad \\sqrt{50} = 5\\sqrt{2}'
        ),
        step(
          'Substitute the simplified radicals and group rational coefficients and √2 factors.',
          'சுருக்கிய முறுடுகளைப் பிரதியிட்டு முழு எண்களையும் √2-களையும் தனித்தனியாகப் பெருக்கவும்.',
          '2(6√2) × 5(4√2) × 3(5√2) = (2×5×3×6×4×5) × (√2 × √2 × √2) = 3600 × 2√2 = 7200√2',
          '\\begin{aligned} 2\\sqrt{72} \\times 5\\sqrt{32} \\times 3\\sqrt{50} &= 2(6\\sqrt{2}) \\times 5(4\\sqrt{2}) \\times 3(5\\sqrt{2}) \\\\ &= (2 \\times 5 \\times 3 \\times 6 \\times 4 \\times 5) \\times (\\sqrt{2} \\times \\sqrt{2} \\times \\sqrt{2}) \\\\ &= 3600 \\times 2\\sqrt{2} = 7200\\sqrt{2} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Since √2 × √2 = 2, two of the three √2 factors pair up into 2, leaving 3600 × 2 × √2 = 7200√2.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — √2 × √2 = 2 என்பதால் மூன்று √2-களில் இரண்டு சேர்ந்து 2 ஆகிறது; எனவே 3600 × 2 × √2 = 7200√2.',
          '7200√2',
          '7200\\sqrt{2}'
        )
      ],
      answer: '7200√2',
      answerTa: '7200√2',
      answerLatex: '7200\\sqrt{2}'
    },

    // Example 2.26
    {
      n: 26,
      ref: makeRef(66, 72, 71, 77),
      title: {
        en: 'Dividing Surds of Different Orders',
        ta: 'வெவ்வேறு வரிசையுடைய முறுடுகளை வகுத்தல்'
      },
      q: {
        en: 'Divide ⁹√8 by ⁶√6.',
        ta: '⁹√8-ஐ ⁶√6-ஆல் வகுக்கவும்.'
      },
      questionMath: {
        en: { latex: '\\dfrac{\\sqrt[9]{8}}{\\sqrt[6]{6}}', display: true, fallback: '⁹√8 ÷ ⁶√6' },
        ta: { latex: '\\dfrac{\\sqrt[9]{8}}{\\sqrt[6]{6}}', display: true, fallback: '⁹√8 ÷ ⁶√6' }
      },
      difficulty: {
        level: 'medium',
        basis: 'Converting orders 9 and 6 to LCM 18 before dividing.'
      },
      steps: [
        step(
          'Quick Solution Plan: Find LCM(9, 6) = 18, rewrite both surds to order 18 so they can be combined under one 18th root, and simplify.',
          'விரைவுத் தீர்வு: 9 மற்றும் 6-இன் மீ.பொ.ம 18 ஆகும். இரண்டையும் வரிசை 18-க்கு மாற்றி ஒரே மூலத்திற்குள் வகுத்துச் சுருக்கவும்.',
          'LCM(9, 6) = 18',
          '\\text{LCM}(9, 6) = 18'
        ),
        step(
          'Write ⁹√8 / ⁶√6 = 8^(1/9) / 6^(1/6) = 8^(2/18) / 6^(3/18) = ¹⁸√(8² / 6³).',
          '⁹√8 / ⁶√6 = 8^(2/18) / 6^(3/18) = ¹⁸√(8² / 6³) என எழுதுக.',
          '8² / 6³ = (2³)² / (2 × 3)³ = 2⁶ / (2³ × 3³) = 2³ / 3³ = (2/3)³',
          '\\begin{aligned} \\dfrac{\\sqrt[9]{8}}{\\sqrt[6]{6}} &= \\dfrac{8^{1/9}}{6^{1/6}} = \\dfrac{8^{2/18}}{6^{3/18}} = \\left(\\dfrac{8^2}{6^3}\\right)^{1/18} \\\\ &= \\left(\\dfrac{8 \\times 8}{6 \\times 6 \\times 6}\\right)^{1/18} = \\left(\\dfrac{8}{27}\\right)^{1/18} = \\left(\\left(\\dfrac{2}{3}\\right)^3\\right)^{1/18} \\end{aligned}'
        ),
        step(
          'Cancel the factor 3 in the exponent 3/18 = 1/6 to obtain the final simplified surd.',
          'அடுக்கு 3/18 = 1/6 எனச் சுருக்கி இறுதி விடையைப் பெறுக.',
          '(2/3)^(3/18) = (2/3)^(1/6) = ⁶√(2/3)',
          '\\left(\\dfrac{2}{3}\\right)^{3/18} = \\left(\\dfrac{2}{3}\\right)^{1/6} = \\sqrt[6]{\\dfrac{2}{3}}'
        ),
        step(
          'Understand Deeply — Notice 8² / 6³ = 64/216 = 8/27 = (2/3)³, which drops the order back down from 18 to 6!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 8² / 6³ = 8/27 = (2/3)³ என்பதால் அடுக்கு 3/18 என்பது 1/6 ஆகச் சுருங்கி எளிய ⁶√(2/3) கிடைக்கிறது.',
          '⁶√(2/3)',
          '\\sqrt[6]{\\dfrac{2}{3}}'
        )
      ],
      answer: '⁶√(2/3)',
      answerTa: '⁶√(2/3)',
      answerLatex: '\\sqrt[6]{\\dfrac{2}{3}}'
    },

    // Example 2.27
    {
      n: 27,
      ref: makeRef(69, 75, 74, 80),
      title: {
        en: 'Rationalising the Denominator',
        ta: 'பகுதியை விகிதமுறுப்படுத்துதல்'
      },
      q: {
        en: 'Rationalise the denominator of (i) 7 / √14 (ii) (5 + √3) / (5 − √3).',
        ta: 'பகுதியை விகிதமுறுப்படுத்துக: (i) 7 / √14 (ii) (5 + √3) / (5 − √3).'
      },
      questionMath: {
        en: { latex: '\\text{(i) }\\dfrac{7}{\\sqrt{14}} \\qquad \\text{(ii) }\\dfrac{5 + \\sqrt{3}}{5 - \\sqrt{3}}', display: true, fallback: '(i) 7/√14  (ii) (5+√3)/(5-√3)' },
        ta: { latex: '\\text{(i) }\\dfrac{7}{\\sqrt{14}} \\qquad \\text{(ii) }\\dfrac{5 + \\sqrt{3}}{5 - \\sqrt{3}}', display: true, fallback: '(i) 7/√14  (ii) (5+√3)/(5-√3)' }
      },
      difficulty: {
        level: 'medium',
        basis: 'Multiplying by √14 in (i) and by the conjugate (5 + √3) in (ii).'
      },
      steps: [
        step(
          'Quick Solution Plan: Multiply numerator and denominator by √14 in (i), and by the conjugate 5 + √3 in (ii) to eliminate radicals from the denominator.',
          'விரைவுத் தீர்வு: (i)-இல் தொகுதி, பகுதியை √14-ஆலும், (ii)-இல் பகுதியின் இணையான 5 + √3-ஆலும் பெருக்கிப் பகுதியை விகிதமுறு எண்ணாக மாற்றவும்.',
          '(a − √b)(a + √b) = a² − b',
          '(a - \\sqrt{b})(a + \\sqrt{b}) = a^2 - b'
        ),
        step(
          '(i) Multiply top and bottom by √14, then cancel 7 with 14.',
          '(i) தொகுதி மற்றும் பகுதியை √14-ஆல் பெருக்கி 7-ஆல் சுருக்கவும்.',
          '7/√14 = (7√14)/14 = √14 / 2',
          '\\dfrac{7}{\\sqrt{14}} = \\dfrac{7}{\\sqrt{14}} \\times \\dfrac{\\sqrt{14}}{\\sqrt{14}} = \\dfrac{7\\sqrt{14}}{14} = \\dfrac{\\sqrt{14}}{2}'
        ),
        step(
          '(ii) Multiply top and bottom by the conjugate (5 + √3), expand (5 + √3)² = 25 + 3 + 10√3 = 28 + 10√3, and divide by 5² − (√3)² = 22.',
          '(ii) தொகுதி மற்றும் பகுதியை (5 + √3)-ஆல் பெருக்கி, பகுதியை 5² − (√3)² = 22 எனச் சுருக்கி 2-ஆல் வகுக்கவும்.',
          '(5+√3)² / (25 − 3) = (28 + 10√3)/22 = (14 + 5√3)/11',
          '\\begin{aligned} \\dfrac{5 + \\sqrt{3}}{5 - \\sqrt{3}} &= \\dfrac{5 + \\sqrt{3}}{5 - \\sqrt{3}} \\times \\dfrac{5 + \\sqrt{3}}{5 + \\sqrt{3}} = \\dfrac{(5 + \\sqrt{3})^2}{5^2 - (\\sqrt{3})^2} \\\\ &= \\dfrac{25 + 3 + 10\\sqrt{3}}{25 - 3} = \\dfrac{28 + 10\\sqrt{3}}{22} = \\dfrac{2(14 + 5\\sqrt{3})}{22} = \\dfrac{14 + 5\\sqrt{3}}{11} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Multiplying (5 − √3) by its conjugate (5 + √3) uses (a − b)(a + b) = a² − b² to square away the radical in the denominator.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (5 − √3)-ஐ அதன் இணையான (5 + √3)-ஆல் பெருக்கும்போது (a − b)(a + b) = a² − b² முற்றொருமையால் பகுதியில் உள்ள முறுடு நீங்குகிறது.',
          '(i) √14 / 2, (ii) (14 + 5√3)/11',
          '\\text{(i) } \\dfrac{\\sqrt{14}}{2}, \\qquad \\text{(ii) } \\dfrac{14 + 5\\sqrt{3}}{11}'
        )
      ],
      answer: '(i) √14 / 2; (ii) (14 + 5√3) / 11.',
      answerTa: '(i) √14 / 2; (ii) (14 + 5√3) / 11.',
      answerLatex: '\\text{(i) } \\dfrac{\\sqrt{14}}{2}, \\qquad \\text{(ii) } \\dfrac{14 + 5\\sqrt{3}}{11}'
    },

    // Example 2.28
    {
      n: 28,
      ref: makeRef(71, 77, 76, 82),
      title: {
        en: 'Expressing Numbers in Scientific Notation',
        ta: 'எண்களை அறிவியல் குறியீட்டில் எழுதுதல்'
      },
      q: {
        en: 'Express in scientific notation: (i) 9768854 (ii) 0.04567891 (iii) 72006865.48.',
        ta: 'அறிவியல் குறியீட்டில் எழுதுக: (i) 9768854 (ii) 0.04567891 (iii) 72006865.48.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Shifting decimal point to produce a × 10ⁿ with 1 ≤ a < 10.'
      },
      steps: [
        step(
          'Quick Solution Plan: Move the decimal point so exactly one non-zero digit sits to its left (1 ≤ a < 10). Moving left by k places gives 10ᵏ; moving right by k places gives 10⁻ᵏ.',
          'விரைவுத் தீர்வு: தசமப் புள்ளிக்கு இடப்புறம் ஒரே ஒரு பூஜ்ஜியமற்ற இலக்கம் இருக்குமாறு புள்ளியை நகர்த்தவும். இடப்புறம் நகர்த்தினால் 10ᵏ, வலப்புறம் நகர்த்தினால் 10⁻ᵏ வரும்.',
          'a × 10ⁿ with 1 ≤ a < 10',
          'a \\times 10^n \\quad (1 \\le a < 10,\\ n \\in \\mathbb{Z})'
        ),
        step(
          '(i) Move decimal 6 places left: 9768854 = 9.768854 × 10⁶.',
          '(i) தசமப் புள்ளியை 6 இடங்கள் இடப்புறம் நகர்த்த: 9768854 = 9.768854 × 10⁶.',
          '9768854 = 9.768854 × 10⁶',
          '9768854 = 9.768854 \\times 10^6'
        ),
        step(
          '(ii) Move decimal 2 places right: 0.04567891 = 4.567891 × 10⁻².',
          '(ii) தசமப் புள்ளியை 2 இடங்கள் வலப்புறம் நகர்த்த: 0.04567891 = 4.567891 × 10⁻².',
          '0.04567891 = 4.567891 × 10⁻²',
          '0.04567891 = 4.567891 \\times 10^{-2}'
        ),
        step(
          '(iii) Move decimal 7 places left: 72006865.48 = 7.200686548 × 10⁷.',
          '(iii) தசமப் புள்ளியை 7 இடங்கள் இடப்புறம் நகர்த்த: 72006865.48 = 7.200686548 × 10⁷.',
          '72006865.48 = 7.200686548 × 10⁷',
          '72006865.48 = 7.200686548 \\times 10^7'
        ),
        step(
          'Understand Deeply — Numbers ≥ 10 have positive exponents of 10, while numbers between 0 and 1 have negative exponents of 10.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 10-ஐ விடப் பெரிய எண்களுக்கு மிகை அடுக்கும், 0-க்கும் 1-க்கும் இடைப்பட்ட எண்களுக்கு குறை அடுக்கும் கிடைக்கும்.',
          '9.768854 × 10⁶, 4.567891 × 10⁻², 7.200686548 × 10⁷',
          '9.768854 \\times 10^6,\\quad 4.567891 \\times 10^{-2},\\quad 7.200686548 \\times 10^7'
        )
      ],
      answer: '(i) 9.768854 × 10⁶; (ii) 4.567891 × 10⁻²; (iii) 7.200686548 × 10⁷.',
      answerTa: '(i) 9.768854 × 10⁶; (ii) 4.567891 × 10⁻²; (iii) 7.200686548 × 10⁷.',
      answerLatex: '\\text{(i) } 9.768854 \\times 10^6,\\ \\text{(ii) } 4.567891 \\times 10^{-2},\\ \\text{(iii) } 7.200686548 \\times 10^7'
    },

    // Example 2.29
    {
      n: 29,
      ref: makeRef(72, 78, 77, 83),
      title: {
        en: 'Converting Scientific Notation to Decimal Form',
        ta: 'அறிவியல் குறியீட்டைத் தசம வடிவில் எழுதுதல்'
      },
      q: {
        en: 'Write the following numbers in decimal form: (i) 6.34 × 10⁴ (ii) 2.00367 × 10⁻⁵.',
        ta: 'பின்வரும் எண்களைத் தசம வடிவில் எழுதுக: (i) 6.34 × 10⁴ (ii) 2.00367 × 10⁻⁵.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Shifting decimal point right for positive exponent and left for negative exponent.'
      },
      steps: [
        step(
          'Quick Solution Plan: For 10ⁿ with n > 0, move the decimal point n places right; for 10⁻ⁿ, move it n places left, padding with zeros as needed.',
          'விரைவுத் தீர்வு: 10ⁿ (n > 0) எனில் தசமப் புள்ளியை n இடங்கள் வலப்புறமும், 10⁻ⁿ எனில் n இடங்கள் இடப்புறமும் நகர்த்தித் தேவையான பூஜ்ஜியங்களைச் சேர்க்கவும்.',
          '× 10⁴ → 4 places right; × 10⁻⁵ → 5 places left',
          '\\times 10^4 \\to 4\\text{ right}, \\qquad \\times 10^{-5} \\to 5\\text{ left}'
        ),
        step(
          '(i) Move the decimal point 4 places right (appending two zeros): 6.34 × 10⁴ = 63400.',
          '(i) தசமப் புள்ளியை 4 இடங்கள் வலப்புறம் நகர்த்த (இரு பூஜ்ஜியங்கள் சேர்க்க): 6.34 × 10⁴ = 63400.',
          '6.34 × 10⁴ = 63400',
          '6.34 \\times 10^4 = 63400'
        ),
        step(
          '(ii) Move the decimal point 5 places left (inserting four leading zeros after the decimal point): 2.00367 × 10⁻⁵ = 0.0000200367.',
          '(ii) தசமப் புள்ளியை 5 இடங்கள் இடப்புறம் நகர்த்த (நான்கு பூஜ்ஜியங்கள் சேர்க்க): 2.00367 × 10⁻⁵ = 0.0000200367.',
          '2.00367 × 10⁻⁵ = 0.0000200367',
          '2.00367 \\times 10^{-5} = 0.0000200367'
        ),
        step(
          'Understand Deeply — Notice why there are 4 zeros after the decimal point in 0.0000200367: moving past the digit 2 uses 1 place, leaving 4 more places to fill with zeros.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 0.0000200367-இல் 2-ஐத் தாண்ட 1 இடமும் மீதி 4 இடங்களுக்கு 4 பூஜ்ஜியங்களும் வருகின்றன.',
          '63400 and 0.0000200367',
          '63400 \\quad \\text{and} \\quad 0.0000200367'
        )
      ],
      answer: '(i) 63400; (ii) 0.0000200367.',
      answerTa: '(i) 63400; (ii) 0.0000200367.',
      answerLatex: '\\text{(i) } 63400, \\qquad \\text{(ii) } 0.0000200367'
    },

    // Example 2.30
    {
      n: 30,
      ref: makeRef(72, 78, 77, 83),
      title: {
        en: 'Adding Numbers in Scientific Notation',
        ta: 'அறிவியல் குறியீட்டில் உள்ள எண்களைக் கூட்டுதல்'
      },
      q: {
        en: 'The mass of the Earth is 5.97 × 10²⁴ kg and that of the Moon is 0.073 × 10²⁴ kg. What is their total mass?',
        ta: 'பூமியின் நிறை 5.97 × 10²⁴ கி.கி மற்றும் நிலவின் நிறை 0.073 × 10²⁴ கி.கி எனில், அவற்றின் மொத்த நிறை என்ன?'
      },
      difficulty: {
        level: 'easy',
        basis: 'Factoring out the common power 10²⁴ and adding coefficients.'
      },
      steps: [
        step(
          'Quick Solution Plan: Since both masses already have the same power 10²⁴, add their decimal coefficients directly and keep × 10²⁴ kg.',
          'விரைவுத் தீர்வு: இரு நிறைகளும் 10²⁴ என்ற ஒரே அடுக்கைக் கொண்டுள்ளதால், தசமக் கெழுக்களை மட்டும் கூட்டி × 10²⁴ கி.கி என எழுதுக.',
          'Total mass = 5.97 × 10²⁴ + 0.073 × 10²⁴',
          '\\text{Total mass} = 5.97 \\times 10^{24} + 0.073 \\times 10^{24}'
        ),
        step(
          'Factor out 10²⁴ and add 5.97 + 0.073 = 6.043.',
          '10²⁴-ஐப் பொதுவாக எடுத்து 5.97 + 0.073 = 6.043 எனக் கூட்டுக.',
          '(5.97 + 0.073) × 10²⁴ kg = 6.043 × 10²⁴ kg',
          '(5.97 + 0.073) \\times 10^{24}\\text{ kg} = 6.043 \\times 10^{24}\\text{ kg}'
        ),
        step(
          'Understand Deeply — Matching the exponent of 10 first is just like aligning place values before adding ordinary decimals.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 10-இன் அடுக்கைச் சமமாக வைத்திருப்பது சாதாரண தசமங்களைக் கூட்டும்போது இலக்க இடங்களை நேராக்குவதற்குச் சமம்.',
          '6.043 × 10²⁴ kg',
          '6.043 \\times 10^{24}\\text{ kg}'
        )
      ],
      answer: '6.043 × 10²⁴ kg',
      answerTa: '6.043 × 10²⁴ கி.கி',
      answerLatex: '6.043 \\times 10^{24}\\text{ kg}'
    },

    // Example 2.31
    {
      n: 31,
      ref: makeRef(72, 78, 78, 84),
      title: {
        en: 'Powers, Products, and Quotients in Scientific Notation',
        ta: 'அறிவியல் குறியீட்டில் அடுக்கு, பெருக்கல் மற்றும் வகுத்தல்'
      },
      q: {
        en: 'Write the following in scientific notation: (i) (50000000)⁴ (ii) (0.00000005)³ (iii) (300000)³ × (2000)⁴ (iv) (4000000)³ ÷ (0.00002)⁴.',
        ta: 'அறிவியல் குறியீட்டில் எழுதுக: (i) (50000000)⁴ (ii) (0.00000005)³ (iii) (300000)³ × (2000)⁴ (iv) (4000000)³ ÷ (0.00002)⁴.'
      },
      questionMath: {
        en: { latex: '\\text{(i) }(50000000)^4 \\quad \\text{(ii) }(0.00000005)^3 \\quad \\text{(iii) }(300000)^3 \\times (2000)^4 \\quad \\text{(iv) }(4000000)^3 \\div (0.00002)^4', display: true, fallback: '(i) (50000000)^4  (ii) (0.00000005)^3  (iii) (300000)^3 × (2000)^4  (iv) (4000000)^3 ÷ (0.00002)^4' },
        ta: { latex: '\\text{(i) }(50000000)^4 \\quad \\text{(ii) }(0.00000005)^3 \\quad \\text{(iii) }(300000)^3 \\times (2000)^4 \\quad \\text{(iv) }(4000000)^3 \\div (0.00002)^4', display: true, fallback: '(i) (50000000)^4  (ii) (0.00000005)^3  (iii) (300000)^3 × (2000)^4  (iv) (4000000)^3 ÷ (0.00002)^4' }
      },
      difficulty: {
        level: 'medium',
        basis: 'Converting large/small bases to scientific notation, applying exponent laws, and normalising.'
      },
      steps: [
        step(
          'Quick Solution Plan: Rewrite each base in scientific notation first, apply (a × 10ⁿ)ᵏ = aᵏ × 10ⁿᵏ, then adjust the leading coefficient to lie in [1, 10).',
          'விரைவுத் தீர்வு: முதலில் ஒவ்வொரு அடிமானத்தையும் அறிவியல் குறியீட்டில் எழுதி, (a × 10ⁿ)ᵏ = aᵏ × 10ⁿᵏ விதியைப் பயன்படுத்தி, இறுதி எண்ணை [1, 10) இடைவெளியில் சரிசெய்யவும்.',
          '(a × 10ⁿ)ᵏ = aᵏ × 10ⁿᵏ',
          '(a \\times 10^n)^k = a^k \\times 10^{nk}'
        ),
        step(
          '(i) (5.0 × 10⁷)⁴ = 625 × 10²⁸ = 6.25 × 10² × 10²⁸ = 6.25 × 10³⁰.',
          '(i) (5.0 × 10⁷)⁴ = 625 × 10²⁸ = 6.25 × 10³⁰.',
          '(5.0 × 10⁷)⁴ = 6.25 × 10³⁰',
          '(5.0 \\times 10^7)^4 = 5^4 \\times 10^{28} = 625 \\times 10^{28} = 6.25 \\times 10^{30}'
        ),
        step(
          '(ii) (5.0 × 10⁻⁸)³ = 125 × 10⁻²⁴ = 1.25 × 10² × 10⁻²⁴ = 1.25 × 10⁻²².',
          '(ii) (5.0 × 10⁻⁸)³ = 125 × 10⁻²⁴ = 1.25 × 10⁻²².',
          '(5.0 × 10⁻⁸)³ = 1.25 × 10⁻²²',
          '(5.0 \\times 10^{-8})^3 = 5^3 \\times 10^{-24} = 125 \\times 10^{-24} = 1.25 \\times 10^{-22}'
        ),
        step(
          '(iii) (3 × 10⁵)³ × (2 × 10³)⁴ = (27 × 10¹⁵) × (16 × 10¹²) = (2.7 × 10¹⁶) × (1.6 × 10¹³) = 4.32 × 10²⁹.',
          '(iii) (3 × 10⁵)³ × (2 × 10³)⁴ = 27 × 16 × 10²⁷ = 432 × 10²⁷ = 4.32 × 10²⁹.',
          '(3 × 10⁵)³ × (2 × 10³)⁴ = 4.32 × 10²⁹',
          '(3 \\times 10^5)^3 \\times (2 \\times 10^3)^4 = 27 \\times 10^{15} \\times 16 \\times 10^{12} = 432 \\times 10^{27} = 4.32 \\times 10^{29}'
        ),
        step(
          '(iv) (4 × 10⁶)³ ÷ (2 × 10⁻⁵)⁴ = (64 × 10¹⁸) ÷ (16 × 10⁻²⁰) = (64/16) × 10¹⁸⁻⁽⁻²⁰⁾ = 4.0 × 10³⁸.',
          '(iv) (4 × 10⁶)³ ÷ (2 × 10⁻⁵)⁴ = (64 × 10¹⁸) ÷ (16 × 10⁻²⁰) = 4.0 × 10³⁸.',
          '(4 × 10⁶)³ ÷ (2 × 10⁻⁵)⁴ = 4.0 × 10³⁸',
          '\\dfrac{(4 \\times 10^6)^3}{(2 \\times 10^{-5})^4} = \\dfrac{64 \\times 10^{18}}{16 \\times 10^{-20}} = 4.0 \\times 10^{18 - (-20)} = 4.0 \\times 10^{38}'
        ),
        step(
          'Understand Deeply — Dividing by 10⁻²⁰ adds 20 to the exponent (18 − (−20) = 38), because dividing by a tiny number makes the result much larger.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 10⁻²⁰-ஆல் வகுக்கும்போது அடுக்கு 18 − (−20) = 38 ஆக அதிகரிக்கிறது.',
          '6.25×10³⁰, 1.25×10⁻²², 4.32×10²⁹, 4.0×10³⁸',
          '6.25 \\times 10^{30},\\ 1.25 \\times 10^{-22},\\ 4.32 \\times 10^{29},\\ 4.0 \\times 10^{38}'
        )
      ],
      answer: '(i) 6.25 × 10³⁰; (ii) 1.25 × 10⁻²²; (iii) 4.32 × 10²⁹; (iv) 4.0 × 10³⁸.',
      answerTa: '(i) 6.25 × 10³⁰; (ii) 1.25 × 10⁻²²; (iii) 4.32 × 10²⁹; (iv) 4.0 × 10³⁸.',
      answerLatex: '\\text{(i) } 6.25 \\times 10^{30},\\ \\text{(ii) } 1.25 \\times 10^{-22},\\ \\text{(iii) } 4.32 \\times 10^{29},\\ \\text{(iv) } 4.0 \\times 10^{38}'
    }
  ];

  const records = examples.map((ex) => {
    const id = `c9-2-example-2-${ex.n}`;
    chapter.textbookQuestionIds.push(id);
    const out = {
      id,
      classNum: 9,
      chapter: 2,
      kind: 'textbook-example',
      exercise: '2.examples',
      label: {
        en: `Example 2.${ex.n}`,
        ta: `எடுத்துக்காட்டு 2.${ex.n}`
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
