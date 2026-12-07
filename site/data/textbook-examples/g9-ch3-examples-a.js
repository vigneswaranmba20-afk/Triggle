/* Class 9 · Chapter 3 · Algebra: TN SCERT 2025 Worked Examples 3.1–3.29.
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
    // Example 3.1
    {
      n: 1,
      ref: makeRef(83, 89, 89, 95),
      title: { en: 'Degree of Each Term and Degree of a Polynomial', ta: 'உறுப்புகளின் படி மற்றும் பல்லுறுப்புக்கோவையின் படி' },
      q: {
        en: 'Find the degree of each term for the following polynomial and also find the degree of the polynomial: 6ab⁸ + 5a²b³c² − 7ab + 4b²c + 2.',
        ta: '6ab⁸ + 5a²b³c² − 7ab + 4b²c + 2 என்ற பல்லுறுப்புக்கோவையின் ஒவ்வொரு உறுப்பின் படியையும் பல்லுறுப்புக்கோவையின் படியையும் காண்க.'
      },
      questionMath: {
        en: { latex: '6ab^8 + 5a^2b^3c^2 - 7ab + 4b^2c + 2', display: true, fallback: '6ab⁸ + 5a²b³c² − 7ab + 4b²c + 2' },
        ta: { latex: '6ab^8 + 5a^2b^3c^2 - 7ab + 4b^2c + 2', display: true, fallback: '6ab⁸ + 5a²b³c² − 7ab + 4b²c + 2' }
      },
      difficulty: { level: 'easy', basis: 'Summing variable exponents in each term and taking the maximum.' },
      steps: [
        step(
          'Quick Solution Plan: For each term, add the exponents of all variables in that term; the highest term degree is the degree of the polynomial.',
          'விரைவுத் தீர்வு: ஒவ்வொரு உறுப்பிலும் உள்ள மாறிகளின் அடுக்குகளைக் கூட்டி அதன் படியைக் காண்க; அவற்றில் மிகப்பெரிய படியே பல்லுறுப்புக்கோவையின் படியாகும்.',
          'Degree of a term = sum of exponents of its variables',
          '\\text{Term degree} = \\sum \\text{exponents of variables}'
        ),
        step(
          'Compute the degree of each of the five terms.',
          'ஐந்து உறுப்புகளின் படிகளையும் தனித்தனியாகக் காண்க.',
          '6ab⁸: 1+8=9; 5a²b³c²: 2+3+2=7; −7ab: 1+1=2; 4b²c: 2+1=3; 2: 0',
          '\\begin{aligned} 6ab^8 &:\\ 1 + 8 = 9 \\\\ 5a^2b^3c^2 &:\\ 2 + 3 + 2 = 7 \\\\ -7ab &:\\ 1 + 1 = 2 \\\\ 4b^2c &:\\ 2 + 1 = 3 \\\\ 2 &:\\ 0 \\text{ (constant term)} \\end{aligned}'
        ),
        step(
          'Understand Deeply — The largest exponent sum among the terms is 9, so the degree of the polynomial is 9.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — உறுப்புகளின் படிகளில் மிகப்பெரியது 9 என்பதால் பல்லுறுப்புக்கோவையின் படி 9 ஆகும்.',
          'Degree of the polynomial = max(9, 7, 2, 3, 0) = 9',
          '\\text{Degree} = \\max(9, 7, 2, 3, 0) = 9'
        )
      ],
      answer: 'Term degrees: 9, 7, 2, 3, 0; Degree of the polynomial = 9.',
      answerTa: 'உறுப்புகளின் படிகள்: 9, 7, 2, 3, 0; பல்லுறுப்புக்கோவையின் படி = 9.',
      answerLatex: '\\text{Term degrees: } 9, 7, 2, 3, 0; \\qquad \\text{Degree of polynomial} = 9'
    },

    // Example 3.2
    {
      n: 2,
      ref: makeRef(84, 90, 91, 97),
      title: { en: 'Classifying Polynomials by Number of Terms', ta: 'உறுப்புகளின் எண்ணிக்கையின் அடிப்படையில் வகைப்படுத்துதல்' },
      q: {
        en: 'Classify the following polynomials based on number of terms: (i) 5t³ + 6t + 8t² (ii) y − 7 (iii) (2/3)r⁴ (iv) 6y⁵ + 3y − 7 (v) 8m² + 7m².',
        ta: 'உறுப்புகளின் எண்ணிக்கையின் அடிப்படையில் வகைப்படுத்துக: (i) 5t³ + 6t + 8t² (ii) y − 7 (iii) (2/3)r⁴ (iv) 6y⁵ + 3y − 7 (v) 8m² + 7m².'
      },
      difficulty: { level: 'easy', basis: 'Combining like terms first, then counting terms (1: monomial, 2: binomial, 3: trinomial).' },
      steps: [
        step(
          'Quick Solution Plan: Combine any like terms first, then count the remaining terms: 1 term = Monomial, 2 = Binomial, 3 = Trinomial.',
          'விரைவுத் தீர்வு: ஒத்த உறுப்புகள் இருந்தால் முதலில் கூட்டி சுருக்கிய பின் உறுப்புகளை எண்ணி ஓருறுப்பு, ஈருறுப்பு, மூவுறுப்பு என வகைப்படுத்துக.',
          '1 term: Monomial, 2 terms: Binomial, 3 terms: Trinomial',
          '1\\text{ term: Monomial},\\quad 2\\text{ terms: Binomial},\\quad 3\\text{ terms: Trinomial}'
        ),
        step(
          'Count terms in (i)–(iv): (i) 3 unlike terms (Trinomial), (ii) 2 terms (Binomial), (iii) 1 term (Monomial), (iv) 3 terms (Trinomial).',
          '(i)–(iv): (i) 3 உறுப்புகள் (மூவுறுப்பு), (ii) 2 உறுப்புகள் (ஈருறுப்பு), (iii) 1 உறுப்பு (ஓருறுப்பு), (iv) 3 உறுப்புகள் (மூவுறுப்பு).',
          '(i) Trinomial, (ii) Binomial, (iii) Monomial, (iv) Trinomial',
          '\\text{(i) 3 terms: Trinomial, (ii) 2 terms: Binomial, (iii) 1 term: Monomial, (iv) 3 terms: Trinomial}'
        ),
        step(
          'Understand Deeply — In (v), 8m² + 7m² are like terms that combine into 15m², so it has only 1 term (Monomial), not 2!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (v)-இல் 8m² + 7m² ஆகியவை ஒத்த உறுப்புகள் என்பதால் 15m² என ஒரே உறுப்பாக மாறி ஓருறுப்புக் கோவையாகிறது.',
          '8m² + 7m² = 15m² (1 term ⇒ Monomial)',
          '8m^2 + 7m^2 = 15m^2 \\implies \\text{Monomial}'
        )
      ],
      answer: '(i) Trinomial; (ii) Binomial; (iii) Monomial; (iv) Trinomial; (v) Monomial.',
      answerTa: '(i) மூவுறுப்புக்கோவை; (ii) ஈருறுப்புக்கோவை; (iii) ஓருறுப்புக்கோவை; (iv) மூவுறுப்புக்கோவை; (v) ஓருறுப்புக்கோவை.',
      answerLatex: '\\text{(i) Trinomial, (ii) Binomial, (iii) Monomial, (iv) Trinomial, (v) Monomial}'
    },

    // Example 3.3
    {
      n: 3,
      ref: makeRef(84, 90, 91, 97),
      title: { en: 'Classifying Polynomials by Degree', ta: 'படியின் அடிப்படையில் பல்லுறுப்புக்கோவைகளை வகைப்படுத்துதல்' },
      q: {
        en: 'Classify the following polynomials based on their degree: (i) ³√4 z + 7 (ii) z³ − z² + 3 (iii) √7 (iv) y² − √8.',
        ta: 'கீழ்க்காணும் பல்லுறுப்புக் கோவைகளை அவற்றின் படிகளின் அடிப்படையில் வகைப்படுத்துக: (i) ³√4 z + 7 (ii) z³ − z² + 3 (iii) √7 (iv) y² − √8.'
      },
      questionMath: (() => {
        const terms = { latex: '\\begin{aligned}\\text{(i)}\\quad &\\sqrt[3]{4}\\,z+7 \\\\ \\text{(ii)}\\quad &z^3-z^2+3 \\\\ \\text{(iii)}\\quad &\\sqrt{7} \\\\ \\text{(iv)}\\quad &y^2-\\sqrt8\\end{aligned}', display: true, fallback: '(i) ³√4 z + 7 (ii) z³ − z² + 3 (iii) √7 (iv) y² − √8' };
        return {
          en: ['Classify the following polynomials based on their degree.', terms],
          ta: ['கீழ்க்காணும் பல்லுறுப்புக் கோவைகளை அவற்றின் படிகளின் அடிப்படையில் வகைப்படுத்துக.', terms]
        };
      })(),
      difficulty: { level: 'easy', basis: 'Identifying degree 0 (constant), 1 (linear), 2 (quadratic), 3 (cubic).' },
      steps: [
        step(
          'Quick Solution Plan: Find the highest power of the variable in each polynomial: 0 = Constant, 1 = Linear, 2 = Quadratic, 3 = Cubic.',
          'விரைவுத் தீர்வு: மாறியின் உயர்ந்தபட்ச அடுக்கைக் கொண்டு 0 = மாறிலி, 1 = ஒருபடி, 2 = இருபடி, 3 = முப்படி என வகைப்படுத்துக.',
          'deg 0: Constant, deg 1: Linear, deg 2: Quadratic, deg 3: Cubic',
          '0:\\text{ Constant},\\ 1:\\text{ Linear},\\ 2:\\text{ Quadratic},\\ 3:\\text{ Cubic}'
        ),
        step(
          'Identify each degree: (i) z¹ gives degree 1 (Linear); (ii) z³ gives degree 3 (Cubic); (iii) √7 is a nonzero constant, so its degree is 0; (iv) y² gives degree 2 (Quadratic).',
          '(i) படி 1 (ஒருபடி), (ii) படி 3 (முப்படி), (iii) √7 பூச்சியமற்ற மாறிலி என்பதால் படி 0, (iv) படி 2 (இருபடி).',
          '(i) Linear (1), (ii) Cubic (3), (iii) Constant (0), (iv) Quadratic (2)',
          '\\begin{aligned} \\deg(\\sqrt[3]4\\,z+7)&=1 \\\\ \\deg(z^3-z^2+3)&=3 \\\\ \\deg(\\sqrt7)&=0 \\\\ \\deg(y^2-\\sqrt8)&=2\\end{aligned}'
        ),
        step(
          'Understand Deeply — Irrational coefficients like ³√4 or √8 do not affect the degree; only the exponents on the variable matter.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ³√4, √8 போன்ற விகிதமுறா கெழுக்கள் படியை மாற்றாது; மாறியின் அடுக்கே படியைத் தீர்மானிக்கிறது.',
          '(i) Linear, (ii) Cubic, (iii) Constant, (iv) Quadratic',
          '\\text{(i) Linear, (ii) Cubic, (iii) Constant, (iv) Quadratic}'
        )
      ],
      answer: '(i) Linear; (ii) Cubic; (iii) Constant; (iv) Quadratic.',
      answerTa: '(i) ஒருபடி; (ii) முப்படி; (iii) மாறிலி; (iv) இருபடி.',
      answerLatex: '\\begin{aligned}\\text{(i)}\\;&\\text{Linear} \\\\ \\text{(ii)}\\;&\\text{Cubic} \\\\ \\text{(iii)}\\;&\\text{Constant} \\\\ \\text{(iv)}\\;&\\text{Quadratic}\\end{aligned}',
      answerLatexTa: '\\begin{aligned}\\text{(i)}\\;&\\text{ஒருபடி} \\\\ \\text{(ii)}\\;&\\text{முப்படி} \\\\ \\text{(iii)}\\;&\\text{மாறிலி} \\\\ \\text{(iv)}\\;&\\text{இருபடி}\\end{aligned}'
    },

    // Example 3.4
    {
      n: 4,
      ref: makeRef(85, 91, 92, 98),
      title: { en: 'Addition of Two Polynomials', ta: 'இரு பல்லுறுப்புக்கோவைகளின் கூட்டல்' },
      q: {
        en: 'If p(x) = 4x² − 3x + 2x³ + 5 and q(x) = x² + 2x + 4, then find p(x) + q(x).',
        ta: 'p(x) = 4x² − 3x + 2x³ + 5 மற்றும் q(x) = x² + 2x + 4 எனில், p(x) + q(x) காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Writing in standard descending-degree order and adding like terms.' },
      steps: [
        step(
          'Quick Solution Plan: Arrange both polynomials in standard form (descending powers of x) and add the coefficients of like terms.',
          'விரைவுத் தீர்வு: இரு கோவைகளையும் திட்ட வடிவில் (இறங்கு வரிசையில்) எழுதி, ஒத்த உறுப்புகளின் கெழுக்களைக் கூட்டவும்.',
          'p(x) = 2x³ + 4x² − 3x + 5, q(x) = x² + 2x + 4',
          'p(x) = 2x^3 + 4x^2 - 3x + 5, \\qquad q(x) = x^2 + 2x + 4'
        ),
        step(
          'Group like powers of x and add their coefficients.',
          'ஒத்த அடுக்குடைய உறுப்புகளைச் சேர்த்துக் கூட்டவும்.',
          'p(x) + q(x) = 2x³ + (4+1)x² + (−3+2)x + (5+4) = 2x³ + 5x² − x + 9',
          '\\begin{aligned} p(x) + q(x) &= (2x^3 + 4x^2 - 3x + 5) + (x^2 + 2x + 4) \\\\ &= 2x^3 + (4 + 1)x^2 + (-3 + 2)x + (5 + 4) \\\\ &= 2x^3 + 5x^2 - x + 9 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Adding two polynomials always produces another polynomial, and its degree cannot exceed max(deg p, deg q).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு பல்லுறுப்புக்கோவைகளின் கூடுதல் எப்போதும் ஒரு பல்லுறுப்புக்கோவையாகவே இருக்கும்.',
          'p(x) + q(x) = 2x³ + 5x² − x + 9',
          'p(x) + q(x) = 2x^3 + 5x^2 - x + 9'
        )
      ],
      answer: '2x³ + 5x² − x + 9',
      answerTa: '2x³ + 5x² − x + 9',
      answerLatex: '2x^3 + 5x^2 - x + 9'
    },

    // Example 3.5
    {
      n: 5,
      ref: makeRef(86, 92, 93, 99),
      title: { en: 'Subtraction of Two Polynomials', ta: 'இரு பல்லுறுப்புக்கோவைகளின் கழித்தல்' },
      q: {
        en: 'If p(x) = 4x² − 3x + 2x³ + 5 and q(x) = x² + 2x + 4, then find p(x) − q(x).',
        ta: 'p(x) = 4x² − 3x + 2x³ + 5 மற்றும் q(x) = x² + 2x + 4 எனில், p(x) − q(x) காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Distributing the minus sign across q(x) and combining like terms.' },
      steps: [
        step(
          'Quick Solution Plan: Write p(x) and q(x) in standard form, negate every term of q(x), and combine like terms.',
          'விரைவுத் தீர்வு: திட்ட வடிவில் எழுதி, q(x)-இன் அனைத்து உறுப்புகளின் குறிகளையும் மாற்றி ஒத்த உறுப்புகளைச் சுருக்கவும்.',
          'p(x) = 2x³ + 4x² − 3x + 5, q(x) = x² + 2x + 4',
          'p(x) = 2x^3 + 4x^2 - 3x + 5, \\qquad q(x) = x^2 + 2x + 4'
        ),
        step(
          'Subtract each coefficient of q(x) from the corresponding coefficient of p(x).',
          'p(x)-இலிருந்து q(x)-இன் ஒத்த உறுப்புகளைக் கழிக்கவும்.',
          'p(x) − q(x) = 2x³ + (4−1)x² + (−3−2)x + (5−4) = 2x³ + 3x² − 5x + 1',
          '\\begin{aligned} p(x) - q(x) &= (2x^3 + 4x^2 - 3x + 5) - (x^2 + 2x + 4) \\\\ &= 2x^3 + (4 - 1)x^2 + (-3 - 2)x + (5 - 4) \\\\ &= 2x^3 + 3x^2 - 5x + 1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Remember to distribute the minus sign to every term of q(x), especially −(+2x) = −2x and −(+4) = −4.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கழிக்கும்போது q(x)-இன் ஒவ்வொரு உறுப்பிற்கும் எதிர் குறி இட வேண்டும்.',
          '2x³ + 3x² − 5x + 1',
          '2x^3 + 3x^2 - 5x + 1'
        )
      ],
      answer: '2x³ + 3x² − 5x + 1',
      answerTa: '2x³ + 3x² − 5x + 1',
      answerLatex: '2x^3 + 3x^2 - 5x + 1'
    },

    // Example 3.6
    {
      n: 6,
      ref: makeRef(86, 92, 93, 99),
      title: { en: 'Multiplying a Binomial by a Trinomial', ta: 'ஈருறுப்புக்கோவையை மூவுறுப்புக்கோவையால் பெருக்குதல்' },
      q: {
        en: 'Find the product of (4x − 5) and (2x² + 3x − 6).',
        ta: '(4x − 5) மற்றும் (2x² + 3x − 6) ஆகியவற்றின் பெருக்கற்பலனைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Distributing each term of (4x − 5) across (2x² + 3x − 6) and combining like terms.' },
      steps: [
        step(
          'Quick Solution Plan: Distribute 4x across (2x² + 3x − 6) and −5 across (2x² + 3x − 6), then combine like powers of x.',
          'விரைவுத் தீர்வு: 4x மற்றும் −5 ஆகிய இரண்டையும் (2x² + 3x − 6)-ஆல் தனித்தனியாகப் பெருக்கி ஒத்த உறுப்புகளைக் கூட்டவும்.',
          '(4x − 5)(2x² + 3x − 6) = 4x(2x² + 3x − 6) − 5(2x² + 3x − 6)',
          '(4x - 5)(2x^2 + 3x - 6) = 4x(2x^2 + 3x - 6) - 5(2x^2 + 3x - 6)'
        ),
        step(
          'Expand both products and combine like terms.',
          'இரு பெருக்கல்களையும் விரித்து ஒத்த உறுப்புகளைச் சுருக்கவும்.',
          '8x³ + 12x² − 24x − 10x² − 15x + 30 = 8x³ + 2x² − 39x + 30',
          '\\begin{aligned} &= (8x^3 + 12x^2 - 24x) + (-10x^2 - 15x + 30) \\\\ &= 8x^3 + (12 - 10)x^2 + (-24 - 15)x + 30 \\\\ &= 8x^3 + 2x^2 - 39x + 30 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Degree check: deg(4x − 5) = 1 and deg(2x² + 3x − 6) = 2, so their product has degree 1 + 2 = 3.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — படி சரிபார்ப்பு: படி 1 மற்றும் படி 2 கோவைகளின் பெருக்கல் படி 1 + 2 = 3 ஆகும்.',
          '8x³ + 2x² − 39x + 30',
          '8x^3 + 2x^2 - 39x + 30'
        )
      ],
      answer: '8x³ + 2x² − 39x + 30',
      answerTa: '8x³ + 2x² − 39x + 30',
      answerLatex: '8x^3 + 2x^2 - 39x + 30'
    },

    // Example 3.7
    {
      n: 7,
      ref: makeRef(90, 96, 97, 103),
      title: { en: 'Evaluating a Polynomial and Finding Its Zeros', ta: 'பல்லுறுப்புக்கோவையின் மதிப்பு மற்றும் பூஜ்ஜியங்கள் காணுதல்' },
      q: {
        en: 'If f(x) = x² − 4x + 3, then find the values of f(1), f(−1), f(2), f(3). Also find the zeros of the polynomial f(x).',
        ta: 'f(x) = x² − 4x + 3 எனில், f(1), f(−1), f(2), f(3) ஆகியவற்றின் மதிப்புகளைக் காண்க. மேலும் f(x)-இன் பூஜ்ஜியங்களைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Substituting values into f(x) and identifying inputs where f(x) = 0.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute x = 1, −1, 2, 3 into x² − 4x + 3; whichever inputs make f(x) = 0 are zeros of f(x).',
          'விரைவுத் தீர்வு: x = 1, −1, 2, 3 என f(x)-இல் பிரதியிட்டு மதிப்புகளைக் காண்க; f(x) = 0 தரும் x மதிப்புகளே பூஜ்ஜியங்கள் ஆகும்.',
          'f(x) = x² − 4x + 3',
          'f(x) = x^2 - 4x + 3'
        ),
        step(
          'Evaluate f(1), f(−1), f(2), and f(3).',
          'f(1), f(−1), f(2), f(3) மதிப்புகளைக் கணக்கிடுக.',
          'f(1) = 0, f(−1) = 8, f(2) = −1, f(3) = 0',
          '\\begin{aligned} f(1) &= 1^2 - 4(1) + 3 = 0 \\\\ f(-1) &= (-1)^2 - 4(-1) + 3 = 1 + 4 + 3 = 8 \\\\ f(2) &= 2^2 - 4(2) + 3 = 4 - 8 + 3 = -1 \\\\ f(3) &= 3^2 - 4(3) + 3 = 9 - 12 + 3 = 0 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Since f(1) = 0 and f(3) = 0, x = 1 and x = 3 are the zeros of f(x). A quadratic polynomial has at most 2 zeros.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — f(1) = 0 மற்றும் f(3) = 0 என்பதால் x = 1 மற்றும் x = 3 என்பன f(x)-இன் பூஜ்ஜியங்கள் ஆகும்.',
          'Zeros of f(x) are 1 and 3',
          '\\text{Zeros of } f(x) = 1, 3'
        )
      ],
      answer: 'f(1) = 0, f(−1) = 8, f(2) = −1, f(3) = 0; Zeros of f(x) are 1 and 3.',
      answerTa: 'f(1) = 0, f(−1) = 8, f(2) = −1, f(3) = 0; f(x)-இன் பூஜ்ஜியங்கள் 1 மற்றும் 3.',
      answerLatex: 'f(1) = 0,\\ f(-1) = 8,\\ f(2) = -1,\\ f(3) = 0; \\qquad \\text{Zeros: } 1, 3'
    },

    // Example 3.8
    {
      n: 8,
      ref: makeRef(90, 96, 98, 104),
      title: { en: 'Finding Zeros of Linear Polynomials', ta: 'ஒருபடிப் பல்லுறுப்புக்கோவைகளின் பூஜ்ஜியங்கள் காணுதல்' },
      q: {
        en: 'Find the zeros of the following polynomials: (i) f(x) = 2x + 1 (ii) f(x) = 3x − 5.',
        ta: 'பின்வரும் பல்லுறுப்புக்கோவைகளின் பூஜ்ஜியங்களைக் காண்க: (i) f(x) = 2x + 1 (ii) f(x) = 3x − 5.'
      },
      difficulty: { level: 'easy', basis: 'Solving f(x) = 0 for a linear polynomial.' },
      steps: [
        step(
          'Quick Solution Plan: Set f(x) = 0 and solve for x (or factor out the leading coefficient to read x − a).',
          'விரைவுத் தீர்வு: f(x) = 0 என வைத்து x-இன் மதிப்பைக் காண்க.',
          'f(x) = 0 ⇒ zero of f(x)',
          'f(x) = 0 \\implies x \\text{ is a zero of } f(x)'
        ),
        step(
          '(i) 2x + 1 = 0 ⇒ 2x = −1 ⇒ x = −1/2. Check: f(−1/2) = 2(−1/2) + 1 = 0.',
          '(i) 2x + 1 = 0 ⇒ 2x = −1 ⇒ x = −1/2. சரிபார்ப்பு: f(−1/2) = 0.',
          'x = −1/2',
          '2x + 1 = 0 \\implies x = -\\dfrac{1}{2}'
        ),
        step(
          '(ii) 3x − 5 = 0 ⇒ 3x = 5 ⇒ x = 5/3. Check: f(5/3) = 3(5/3) − 5 = 0.',
          '(ii) 3x − 5 = 0 ⇒ 3x = 5 ⇒ x = 5/3. சரிபார்ப்பு: f(5/3) = 0.',
          'x = 5/3',
          '3x - 5 = 0 \\implies x = \\dfrac{5}{3}'
        ),
        step(
          'Understand Deeply — For any linear polynomial ax + b (a ≠ 0), its unique zero is always −b/a.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ax + b (a ≠ 0) என்ற ஒருபடிப் பல்லுறுப்புக்கோவைக்கு ஒரே ஒரு பூஜ்ஜியம் x = −b/a மட்டுமே இருக்கும்.',
          '(i) −1/2, (ii) 5/3',
          '-\\dfrac{1}{2}, \\qquad \\dfrac{5}{3}'
        )
      ],
      answer: '(i) −1/2; (ii) 5/3.',
      answerTa: '(i) −1/2; (ii) 5/3.',
      answerLatex: '\\text{(i) } -\\dfrac{1}{2}, \\qquad \\text{(ii) } \\dfrac{5}{3}'
    },

    // Example 3.9
    {
      n: 9,
      ref: makeRef(91, 97, 98, 104),
      title: { en: 'Finding Roots of Linear Polynomial Equations', ta: 'ஒருபடிப் பல்லுறுப்புக்கோவைச் சமன்பாடுகளின் மூலங்கள்' },
      q: {
        en: 'Find the roots of the following polynomial equations: (i) 5x − 3 = 0 (ii) −7 − 4x = 0.',
        ta: 'பின்வரும் பல்லுறுப்புக்கோவைச் சமன்பாடுகளின் மூலங்களைக் காண்க: (i) 5x − 3 = 0 (ii) −7 − 4x = 0.'
      },
      difficulty: { level: 'easy', basis: 'Isolating x in linear equations.' },
      steps: [
        step(
          'Quick Solution Plan: Isolate x on one side of each equation.',
          'விரைவுத் தீர்வு: ஒவ்வொரு சமன்பாட்டிலும் x-ஐ ஒரு பக்கம் தனிமைப்படுத்தி மதிப்பு காண்க.',
          'ax + b = 0 ⇒ x = −b/a',
          'ax + b = 0 \\implies x = -\\dfrac{b}{a}'
        ),
        step(
          '(i) 5x − 3 = 0 ⇒ 5x = 3 ⇒ x = 3/5. (ii) −7 − 4x = 0 ⇒ 4x = −7 ⇒ x = −7/4.',
          '(i) 5x − 3 = 0 ⇒ x = 3/5. (ii) −7 − 4x = 0 ⇒ 4x = −7 ⇒ x = −7/4.',
          '(i) x = 3/5, (ii) x = −7/4',
          '\\begin{aligned} \\text{(i) } 5x - 3 &= 0 \\implies 5x = 3 \\implies x = \\dfrac{3}{5} \\\\ \\text{(ii) } -7 - 4x &= 0 \\implies 4x = -7 \\implies x = -\\dfrac{7}{4} \\end{aligned}'
        ),
        step(
          'Understand Deeply — A root of the equation p(x) = 0 is the exact same number as a zero of the polynomial p(x).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — p(x) = 0 என்ற சமன்பாட்டின் மூலமும், p(x) என்ற பல்லுறுப்புக்கோவையின் பூஜ்ஜியமும் ஒன்றே.',
          '3/5 and −7/4',
          '\\dfrac{3}{5} \\quad \\text{and} \\quad -\\dfrac{7}{4}'
        )
      ],
      answer: '(i) 3/5; (ii) −7/4.',
      answerTa: '(i) 3/5; (ii) −7/4.',
      answerLatex: '\\text{(i) } \\dfrac{3}{5}, \\qquad \\text{(ii) } -\\dfrac{7}{4}'
    },

    // Example 3.10
    {
      n: 10,
      ref: makeRef(91, 97, 98, 104),
      title: { en: 'Checking Zeros of x² − 9', ta: 'x² − 9-இன் பூஜ்ஜியங்களைச் சரிபார்த்தல்' },
      q: {
        en: 'Check whether −3 and 3 are zeros of the polynomial x² − 9.',
        ta: '−3 மற்றும் 3 ஆகியவை x² − 9 என்ற பல்லுறுப்புக்கோவையின் பூஜ்ஜியங்களா எனச் சரிபார்க்கவும்.'
      },
      difficulty: { level: 'easy', basis: 'Evaluating f(−3) and f(3).' },
      steps: [
        step(
          'Quick Solution Plan: Substitute x = −3 and x = 3 into f(x) = x² − 9 and check if both give 0.',
          'விரைவுத் தீர்வு: f(x) = x² − 9-இல் x = −3 மற்றும் x = 3 எனப் பிரதியிட்டு இரண்டும் 0 தருகிறதா எனப் பார்க்கவும்.',
          'f(x) = x² − 9',
          'f(x) = x^2 - 9'
        ),
        step(
          'Evaluate f(−3) = (−3)² − 9 = 9 − 9 = 0 and f(3) = 3² − 9 = 9 − 9 = 0.',
          'f(−3) = (−3)² − 9 = 0 மற்றும் f(3) = 3² − 9 = 0.',
          'f(−3) = 0, f(3) = 0',
          '\\begin{aligned} f(-3) &= (-3)^2 - 9 = 9 - 9 = 0 \\\\ f(3) &= 3^2 - 9 = 9 - 9 = 0 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Both −3 and 3 give 0, so both are zeros of x² − 9 = (x − 3)(x + 3).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — f(−3) = 0 மற்றும் f(3) = 0 என்பதால் −3 மற்றும் 3 ஆகிய இரண்டும் பூஜ்ஜியங்களாகும்.',
          '−3 and 3 are zeros of x² − 9',
          '-3 \\text{ and } 3 \\text{ are zeros of } x^2 - 9'
        )
      ],
      answer: 'Yes, both −3 and 3 are zeros of x² − 9.',
      answerTa: 'ஆம், −3 மற்றும் 3 ஆகிய இரண்டும் x² − 9-இன் பூஜ்ஜியங்கள் ஆகும்.',
      answerLatex: '\\text{Yes, both } -3 \\text{ and } 3 \\text{ are zeros of } x^2 - 9.'
    },

    // Example 3.11
    {
      n: 11,
      ref: makeRef(93, 99, 100, 106),
      title: { en: 'Remainder Theorem Applications', ta: 'மீதித் தேற்றப் பயன்பாடுகள்' },
      q: {
        en: '1. Find the remainder when f(x) = x³ + 3x² + 3x + 1 is divided by x + 1. 2. Check whether f(x) = x³ − x + 1 is a multiple of g(x) = 2 − 3x.',
        ta: '1. f(x) = x³ + 3x² + 3x + 1-ஐ x + 1-ஆல் வகுக்கக் கிடைக்கும் மீதியைக் காண்க. 2. f(x) = x³ − x + 1 என்பது g(x) = 2 − 3x-இன் மடங்காகுமா எனச் சரிபார்க்கவும்.'
      },
      difficulty: { level: 'easy', basis: 'Applying the Remainder Theorem f(a) for linear divisors.' },
      steps: [
        step(
          'Quick Solution Plan: By the Remainder Theorem, the remainder on dividing f(x) by (x − a) is f(a). If the remainder is 0, f(x) is a multiple of g(x).',
          'விரைவுத் தீர்வு: மீதித் தேற்றப்படி, f(x)-ஐ (x − a)-ஆல் வகுக்கும்போது கிடைக்கும் மீதி f(a) ஆகும். மீதி 0 எனில் அது மடங்காகும்.',
          'Remainder on dividing f(x) by ax + b is f(−b/a)',
          '\\text{Remainder} = f(-b/a)'
        ),
        step(
          '1. For g(x) = x + 1 = 0 ⇒ x = −1. Compute f(−1) = (−1)³ + 3(−1)² + 3(−1) + 1 = −1 + 3 − 3 + 1 = 0.',
          '1. x + 1 = 0 ⇒ x = −1. f(−1) = (−1)³ + 3(−1)² + 3(−1) + 1 = 0.',
          'Remainder = f(−1) = 0',
          'f(-1) = (-1)^3 + 3(-1)^2 + 3(-1) + 1 = -1 + 3 - 3 + 1 = 0'
        ),
        step(
          '2. For g(x) = 2 − 3x = 0 ⇒ x = 2/3. Compute f(2/3) = (2/3)³ − 2/3 + 1 = 8/27 − 18/27 + 27/27 = 17/27 ≠ 0.',
          '2. 2 − 3x = 0 ⇒ x = 2/3. f(2/3) = 8/27 − 2/3 + 1 = 17/27 ≠ 0.',
          'f(2/3) = 17/27 ≠ 0 ⇒ not a multiple',
          'f\\left(\\dfrac{2}{3}\\right) = \\left(\\dfrac{2}{3}\\right)^3 - \\dfrac{2}{3} + 1 = \\dfrac{8 - 18 + 27}{27} = \\dfrac{17}{27} \\neq 0'
        ),
        step(
          'Understand Deeply — Since f(2/3) ≠ 0, dividing x³ − x + 1 by 2 − 3x leaves a non-zero remainder 17/27, so it is not a multiple of 2 − 3x.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — f(2/3) = 17/27 ≠ 0 என்பதால் f(x) என்பது 2 − 3x-இன் மடங்கு அல்ல.',
          '1. Remainder = 0; 2. Not a multiple (remainder 17/27)',
          '\\text{1. Remainder } = 0; \\qquad \\text{2. Not a multiple (remainder } \\tfrac{17}{27}\\text{)}'
        )
      ],
      answer: '1. Remainder = 0; 2. No, f(x) is not a multiple of g(x) (remainder = 17/27 ≠ 0).',
      answerTa: '1. மீதி = 0; 2. இல்லை, f(x) என்பது g(x)-இன் மடங்கு அல்ல (மீதி = 17/27 ≠ 0).',
      answerLatex: '\\text{1. Remainder} = 0; \\qquad \\text{2. Not a multiple } \\left(\\text{remainder} = \\dfrac{17}{27} \\neq 0\\right)'
    },

    // Example 3.12
    {
      n: 12,
      ref: makeRef(94, 100, 101, 107),
      title: { en: 'Divisibility by x² − 3x + 2 Without Division', ta: 'வகுத்தல் இன்றி x² − 3x + 2-ஆல் வகுபடுதலை நிறுவுதல்' },
      q: {
        en: 'Without actual division, prove that f(x) = 2x⁴ − 6x³ + 3x² + 3x − 2 is exactly divisible by x² − 3x + 2.',
        ta: 'உண்மையான வகுத்தல் இன்றி f(x) = 2x⁴ − 6x³ + 3x² + 3x − 2 என்பது x² − 3x + 2-ஆல் மீதியின்றி வகுபடும் என நிறுவுக.'
      },
      difficulty: { level: 'medium', basis: 'Factoring quadratic divisor into (x − 1)(x − 2) and checking f(1) = 0, f(2) = 0.' },
      steps: [
        step(
          'Quick Solution Plan: Factorise the divisor x² − 3x + 2 = (x − 1)(x − 2), then show f(1) = 0 and f(2) = 0 by the Remainder Theorem.',
          'விரைவுத் தீர்வு: வகுக்கும் கோவை x² − 3x + 2 = (x − 1)(x − 2) எனக் காரணிப்படுத்தி, f(1) = 0 மற்றும் f(2) = 0 எனக் காட்டுக.',
          'x² − 3x + 2 = (x − 1)(x − 2)',
          'g(x) = x^2 - 3x + 2 = (x - 1)(x - 2)'
        ),
        step(
          'Evaluate f(1) = 2(1) − 6(1) + 3(1) + 3(1) − 2 = 2 − 6 + 3 + 3 − 2 = 0.',
          'f(1) = 2 − 6 + 3 + 3 − 2 = 0 எனக் கணக்கிடுக.',
          'f(1) = 0 ⇒ (x − 1) divides f(x)',
          'f(1) = 2(1)^4 - 6(1)^3 + 3(1)^2 + 3(1) - 2 = 8 - 8 = 0'
        ),
        step(
          'Evaluate f(2) = 2(16) − 6(8) + 3(4) + 3(2) − 2 = 32 − 48 + 12 + 6 − 2 = 0.',
          'f(2) = 32 − 48 + 12 + 6 − 2 = 0 எனக் கணக்கிடுக.',
          'f(2) = 0 ⇒ (x − 2) divides f(x)',
          'f(2) = 2(16) - 6(8) + 3(4) + 3(2) - 2 = 50 - 50 = 0'
        ),
        step(
          'Understand Deeply — Because (x − 1) and (x − 2) are distinct linear factors and both divide f(x), their product (x − 1)(x − 2) = x² − 3x + 2 divides f(x) exactly.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (x − 1) மற்றும் (x − 2) ஆகிய இரு வெவ்வேறு காரணிகளும் f(x)-ஐ வகுப்பதால் அவற்றின் பெருக்கலான x² − 3x + 2-ம் f(x)-ஐ மீதியின்றி வகுக்கும்.',
          'f(1) = 0 and f(2) = 0 ⇒ divisible by x² − 3x + 2',
          'f(1) = 0 \\text{ and } f(2) = 0 \\implies (x^2 - 3x + 2) \\mid f(x)'
        )
      ],
      answer: 'Proved: f(1) = 0 and f(2) = 0, so f(x) is exactly divisible by (x − 1)(x − 2) = x² − 3x + 2.',
      answerTa: 'நிறுவப்பட்டது: f(1) = 0 மற்றும் f(2) = 0 என்பதால் f(x) ஆனது x² − 3x + 2-ஆல் மீதியின்றி வகுபடும்.',
      answerLatex: 'f(1) = 0 \\text{ and } f(2) = 0 \\implies f(x) \\text{ is divisible by } x^2 - 3x + 2.'
    },

    // Example 3.13
    {
      n: 13,
      ref: makeRef(95, 101, 103, 109),
      title: { en: 'Factor Theorem: Showing (x + 2) is a Factor', ta: 'காரணித் தேற்றம்: (x + 2) ஒரு காரணி எனக் காட்டுதல்' },
      q: {
        en: 'Show that (x + 2) is a factor of x³ − 4x² − 2x + 20.',
        ta: 'x³ − 4x² − 2x + 20 என்ற பல்லுறுப்புக்கோவைக்கு (x + 2) ஒரு காரணியாகும் எனக் காட்டுக.'
      },
      difficulty: { level: 'easy', basis: 'Evaluating p(−2) using the Factor Theorem.' },
      steps: [
        step(
          'Quick Solution Plan: Set x + 2 = 0 to get x = −2, then show p(−2) = 0.',
          'விரைவுத் தீர்வு: x + 2 = 0 ⇒ x = −2 என p(x)-இல் பிரதியிட்டு p(−2) = 0 எனக் காட்டுக.',
          'p(x) = x³ − 4x² − 2x + 20',
          'p(x) = x^3 - 4x^2 - 2x + 20'
        ),
        step(
          'Compute p(−2) = (−2)³ − 4(−2)² − 2(−2) + 20 = −8 − 16 + 4 + 20 = 0.',
          'p(−2) = (−2)³ − 4(−2)² − 2(−2) + 20 = −8 − 16 + 4 + 20 = 0.',
          'p(−2) = −8 − 16 + 4 + 20 = 0',
          'p(-2) = (-2)^3 - 4(-2)^2 - 2(-2) + 20 = -8 - 16 + 4 + 20 = 0'
        ),
        step(
          'Understand Deeply — By the Factor Theorem, p(−2) = 0 proves (x + 2) divides x³ − 4x² − 2x + 20 with zero remainder.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — காரணித் தேற்றப்படி p(−2) = 0 என்பதால் (x + 2) ஒரு காரணியாகும்.',
          '(x + 2) is a factor of p(x)',
          '(x + 2) \\text{ is a factor of } x^3 - 4x^2 - 2x + 20'
        )
      ],
      answer: 'Shown: p(−2) = 0, so (x + 2) is a factor of x³ − 4x² − 2x + 20.',
      answerTa: 'காட்டப்பட்டது: p(−2) = 0 என்பதால் (x + 2) ஒரு காரணியாகும்.',
      answerLatex: 'p(-2) = 0 \\implies (x + 2) \\text{ is a factor.}'
    },

    // Example 3.14
    {
      n: 14,
      ref: makeRef(95, 101, 103, 109),
      title: { en: 'Factor Theorem with Linear Divisor (3x − 2)', ta: '(3x − 2) ஒரு காரணியா எனச் சரிபார்த்தல்' },
      q: {
        en: 'Is (3x − 2) a factor of 3x³ + x² − 20x + 12?',
        ta: '3x³ + x² − 20x + 12 என்ற பல்லுறுப்புக்கோவைக்கு (3x − 2) ஒரு காரணியா?'
      },
      difficulty: { level: 'easy', basis: 'Evaluating p(2/3) with fractional arithmetic.' },
      steps: [
        step(
          'Quick Solution Plan: Set 3x − 2 = 0 ⇒ x = 2/3, and check whether p(2/3) = 0.',
          'விரைவுத் தீர்வு: 3x − 2 = 0 ⇒ x = 2/3 என p(x)-இல் பிரதியிட்டு 0 கிடைக்கிறதா எனப் பார்க்கவும்.',
          'p(x) = 3x³ + x² − 20x + 12',
          'p(x) = 3x^3 + x^2 - 20x + 12'
        ),
        step(
          'Substitute x = 2/3 and combine fractions over denominator 9.',
          'x = 2/3 எனப் பிரதியிட்டு பகுதி 9-க்குப் பொதுவாக்கிச் சுருக்கவும்.',
          'p(2/3) = 3(8/27) + 4/9 − 40/3 + 12 = 8/9 + 4/9 − 120/9 + 108/9 = 0',
          '\\begin{aligned} p\\left(\\dfrac{2}{3}\\right) &= 3\\left(\\dfrac{8}{27}\\right) + \\dfrac{4}{9} - 20\\left(\\dfrac{2}{3}\\right) + 12 \\\\ &= \\dfrac{8}{9} + \\dfrac{4}{9} - \\dfrac{120}{9} + \\dfrac{108}{9} = \\dfrac{120 - 120}{9} = 0 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Since p(2/3) = 0, (3x − 2) is indeed a factor of 3x³ + x² − 20x + 12.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — p(2/3) = 0 என்பதால் (3x − 2) என்பது 3x³ + x² − 20x + 12-இன் காரணியாகும்.',
          '(3x − 2) is a factor',
          '(3x - 2) \\text{ is a factor of } p(x)'
        )
      ],
      answer: 'Yes, (3x − 2) is a factor because p(2/3) = 0.',
      answerTa: 'ஆம், p(2/3) = 0 என்பதால் (3x − 2) ஒரு காரணியாகும்.',
      answerLatex: '\\text{Yes, } p\\left(\\dfrac{2}{3}\\right) = 0 \\implies (3x - 2) \\text{ is a factor.}'
    },

    // Example 3.15
    {
      n: 15,
      ref: makeRef(96, 102, 104, 110),
      title: { en: 'Finding Unknown Coefficient m Using Factor Theorem', ta: 'காரணித் தேற்றம் மூலம் m-இன் மதிப்பு காணுதல்' },
      q: {
        en: 'Find the value of m, if (x − 2) is a factor of the polynomial 2x³ − 6x² + mx + 4.',
        ta: '2x³ − 6x² + mx + 4 என்ற பல்லுறுப்புக்கோவைக்கு (x − 2) ஒரு காரணி எனில், m-இன் மதிப்பைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Setting p(2) = 0 and solving the linear equation for m.' },
      steps: [
        step(
          'Quick Solution Plan: Since (x − 2) is a factor of p(x) = 2x³ − 6x² + mx + 4, the Factor Theorem gives p(2) = 0.',
          'விரைவுத் தீர்வு: (x − 2) ஒரு காரணி என்பதால் காரணித் தேற்றப்படி p(2) = 0 என வைத்து m-ஐக் காண்க.',
          'p(2) = 0',
          'p(2) = 0'
        ),
        step(
          'Substitute x = 2 and solve for m.',
          'x = 2 எனப் பிரதியிட்டு m-இன் மதிப்பைக் காண்க.',
          '2(8) − 6(4) + 2m + 4 = 0 ⇒ 16 − 24 + 2m + 4 = 0 ⇒ −4 + 2m = 0 ⇒ m = 2',
          '\\begin{aligned} 2(2)^3 - 6(2)^2 + m(2) + 4 &= 0 \\\\ 16 - 24 + 2m + 4 &= 0 \\\\ -4 + 2m &= 0 \\implies m = 2 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Substituting m = 2 gives 2x³ − 6x² + 2x + 4, and at x = 2 this evaluates to 16 − 24 + 4 + 4 = 0.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — m = 2 எனப் பிரதியிட p(2) = 16 − 24 + 4 + 4 = 0 எனச் சரிபார்க்கப்படுகிறது.',
          'm = 2',
          'm = 2'
        )
      ],
      answer: 'm = 2',
      answerTa: 'm = 2',
      answerLatex: 'm = 2'
    },

    // Example 3.16
    {
      n: 16,
      ref: makeRef(97, 103, 105, 111),
      title: { en: 'Expanding Using Standard Quadratic Identities', ta: 'இயற்கணித முற்றொருமைகளைப் பயன்படுத்தி விரித்தல்' },
      q: {
        en: 'Expand the following using identities: (i) (3x + 4y)² (ii) (2a − 3b)² (iii) (5x + 4y)(5x − 4y) (iv) (m + 5)(m − 8).',
        ta: 'முற்றொருமைகளைப் பயன்படுத்தி விரித்தெழுதுக: (i) (3x + 4y)² (ii) (2a − 3b)² (iii) (5x + 4y)(5x − 4y) (iv) (m + 5)(m − 8).'
      },
      difficulty: { level: 'easy', basis: 'Direct application of (a±b)², (a+b)(a−b), and (x+a)(x+b).' },
      steps: [
        step(
          'Quick Solution Plan: Match each expression to one of the four standard identities: (a+b)², (a−b)², (a+b)(a−b), or (x+a)(x+b).',
          'விரைவுத் தீர்வு: ஒவ்வொரு கோவைக்கும் பொருத்தமான முற்றொருமையைப் பயன்படுத்தி விரித்தெழுதுக.',
          '(a±b)² = a² ± 2ab + b², (a+b)(a−b) = a² − b²',
          '(a \\pm b)^2 = a^2 \\pm 2ab + b^2, \\qquad (a+b)(a-b) = a^2 - b^2'
        ),
        step(
          '(i) (3x + 4y)² = (3x)² + 2(3x)(4y) + (4y)² = 9x² + 24xy + 16y². (ii) (2a − 3b)² = (2a)² − 2(2a)(3b) + (3b)² = 4a² − 12ab + 9b².',
          '(i) 9x² + 24xy + 16y². (ii) 4a² − 12ab + 9b².',
          '(i) 9x² + 24xy + 16y²; (ii) 4a² − 12ab + 9b²',
          '\\begin{aligned} \\text{(i) } (3x + 4y)^2 &= 9x^2 + 24xy + 16y^2 \\\\ \\text{(ii) } (2a - 3b)^2 &= 4a^2 - 12ab + 9b^2 \\end{aligned}'
        ),
        step(
          '(iii) (5x + 4y)(5x − 4y) = (5x)² − (4y)² = 25x² − 16y². (iv) (m + 5)(m − 8) = m² + (5 − 8)m + (5)(−8) = m² − 3m − 40.',
          '(iii) 25x² − 16y². (iv) m² − 3m − 40.',
          '(iii) 25x² − 16y²; (iv) m² − 3m − 40',
          '\\begin{aligned} \\text{(iii) } (5x + 4y)(5x - 4y) &= 25x^2 - 16y^2 \\\\ \\text{(iv) } (m + 5)(m - 8) &= m^2 - 3m - 40 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice how squaring a binomial always produces a middle term ±2ab, whereas multiplying conjugates (a + b)(a − b) cancels the middle term.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (a ± b)²-இல் நடு உறுப்பு ±2ab இருக்கும்; ஆனால் (a + b)(a − b)-இல் நடு உறுப்பு நீங்கி a² − b² மட்டுமே கிடைக்கும்.',
          '9x²+24xy+16y², 4a²−12ab+9b², 25x²−16y², m²−3m−40',
          '9x^2+24xy+16y^2,\\ 4a^2-12ab+9b^2,\\ 25x^2-16y^2,\\ m^2-3m-40'
        )
      ],
      answer: '(i) 9x² + 24xy + 16y²; (ii) 4a² − 12ab + 9b²; (iii) 25x² − 16y²; (iv) m² − 3m − 40.',
      answerTa: '(i) 9x² + 24xy + 16y²; (ii) 4a² − 12ab + 9b²; (iii) 25x² − 16y²; (iv) m² − 3m − 40.',
      answerLatex: '\\begin{aligned} \\text{(i) } &9x^2 + 24xy + 16y^2 & \\text{(ii) } &4a^2 - 12ab + 9b^2 \\\\ \\text{(iii) } &25x^2 - 16y^2 & \\text{(iv) } &m^2 - 3m - 40 \\end{aligned}'
    },

    // Example 3.17
    {
      n: 17,
      ref: makeRef(98, 104, 106, 112),
      title: { en: 'Expanding (a − b + c)²', ta: '(a − b + c)²-ஐ விரித்தெழுதுதல்' },
      q: {
        en: 'Expand (a − b + c)².',
        ta: '(a − b + c)²-ஐ விரித்தெழுதுக.'
      },
      difficulty: { level: 'easy', basis: 'Replacing b with (−b) in (a + b + c)².' },
      steps: [
        step(
          'Quick Solution Plan: Use (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca and replace b by −b.',
          'விரைவுத் தீர்வு: (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca என்ற முற்றொருமையில் b-க்குப் பதிலாக −b எனப் பிரதியிடுக.',
          '(a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca',
          '(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca'
        ),
        step(
          'Substitute (−b) for b: (−b)² = b², while 2a(−b) = −2ab and 2(−b)c = −2bc.',
          'b-க்குப் பதிலாக (−b) பிரதியிட: (−b)² = b², 2a(−b) = −2ab, 2(−b)c = −2bc.',
          '(a − b + c)² = a² + b² + c² − 2ab − 2bc + 2ca',
          '(a + (-b) + c)^2 = a^2 + (-b)^2 + c^2 + 2a(-b) + 2(-b)c + 2ca = a^2 + b^2 + c^2 - 2ab - 2bc + 2ca'
        ),
        step(
          'Understand Deeply — All three squared terms stay positive, and only the cross-products containing −b once become negative.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வர்க்க உறுப்புகள் அனைத்தும் மிகையாகவே இருக்கும்; −b ஒருமுறை வரும் பெருக்குத் தொகைகள் மட்டும் குறையாகும்.',
          'a² + b² + c² − 2ab − 2bc + 2ca',
          'a^2 + b^2 + c^2 - 2ab - 2bc + 2ca'
        )
      ],
      answer: 'a² + b² + c² − 2ab − 2bc + 2ca',
      answerTa: 'a² + b² + c² − 2ab − 2bc + 2ca',
      answerLatex: 'a^2 + b^2 + c^2 - 2ab - 2bc + 2ca'
    },

    // Example 3.18
    {
      n: 18,
      ref: makeRef(98, 104, 106, 112),
      title: { en: 'Expanding (2x + 3y + 4z)²', ta: '(2x + 3y + 4z)²-ஐ விரித்தெழுதுதல்' },
      q: {
        en: 'Expand (2x + 3y + 4z)².',
        ta: '(2x + 3y + 4z)²-ஐ விரித்தெழுதுக.'
      },
      difficulty: { level: 'easy', basis: 'Substituting a = 2x, b = 3y, c = 4z into (a + b + c)².' },
      steps: [
        step(
          'Quick Solution Plan: Substitute a = 2x, b = 3y, c = 4z into (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca.',
          'விரைவுத் தீர்வு: a = 2x, b = 3y, c = 4z என (a + b + c)² முற்றொருமையில் பிரதியிடுக.',
          'a = 2x, b = 3y, c = 4z',
          'a = 2x, \\quad b = 3y, \\quad c = 4z'
        ),
        step(
          'Expand each squared term and each 2× cross-product.',
          'ஒவ்வொரு வர்க்க உறுப்பையும் இருமடங்குப் பெருக்கல்களையும் கணக்கிடுக.',
          '(2x)² + (3y)² + (4z)² + 2(2x)(3y) + 2(3y)(4z) + 2(4z)(2x) = 4x² + 9y² + 16z² + 12xy + 24yz + 16zx',
          '\\begin{aligned} (2x + 3y + 4z)^2 &= (2x)^2 + (3y)^2 + (4z)^2 + 2(2x)(3y) + 2(3y)(4z) + 2(4z)(2x) \\\\ &= 4x^2 + 9y^2 + 16z^2 + 12xy + 24yz + 16zx \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice the coefficients: 2×2×3 = 12, 2×3×4 = 24, and 2×4×2 = 16.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கெழுக்கள்: 2×2×3 = 12, 2×3×4 = 24, 2×4×2 = 16.',
          '4x² + 9y² + 16z² + 12xy + 24yz + 16zx',
          '4x^2 + 9y^2 + 16z^2 + 12xy + 24yz + 16zx'
        )
      ],
      answer: '4x² + 9y² + 16z² + 12xy + 24yz + 16zx',
      answerTa: '4x² + 9y² + 16z² + 12xy + 24yz + 16zx',
      answerLatex: '4x^2 + 9y^2 + 16z^2 + 12xy + 24yz + 16zx'
    },

    // Example 3.19
    {
      n: 19,
      ref: makeRef(99, 105, 107, 113),
      title: { en: 'Area of a Square with Side 3m + 2n − 4l', ta: '3m + 2n − 4l பக்க அளவு கொண்ட சதுரத்தின் பரப்பளவு' },
      q: {
        en: 'Find the area of square whose side length is 3m + 2n − 4l.',
        ta: '3m + 2n − 4l பக்க அளவு கொண்ட சதுரத்தின் பரப்பளவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Squaring a trinomial (3m + 2n − 4l)² using (a + b + c)².' },
      steps: [
        step(
          'Quick Solution Plan: Area of a square = (side)² = (3m + 2n − 4l)². Use (a + b + c)² with a = 3m, b = 2n, c = −4l.',
          'விரைவுத் தீர்வு: சதுரத்தின் பரப்பளவு = (பக்கம்)² = (3m + 2n − 4l)². a = 3m, b = 2n, c = −4l எனப் பிரதியிடுக.',
          'Area = (3m + 2n − 4l)²',
          '\\text{Area} = (3m + 2n - 4l)^2'
        ),
        step(
          'Substitute a = 3m, b = 2n, c = −4l into a² + b² + c² + 2ab + 2bc + 2ca and simplify.',
          'a = 3m, b = 2n, c = −4l எனப் பிரதியிட்டு சுருக்கவும்.',
          '9m² + 4n² + 16l² + 12mn − 16nl − 24lm',
          '\\begin{aligned} &= (3m)^2 + (2n)^2 + (-4l)^2 + 2(3m)(2n) + 2(2n)(-4l) + 2(-4l)(3m) \\\\ &= 9m^2 + 4n^2 + 16l^2 + 12mn - 16nl - 24lm \\end{aligned}'
        ),
        step(
          'Understand Deeply — Even though −4l is negative, its square (−4l)² = +16l² is positive.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — −4l எதிர் குறியாக இருந்தாலும் அதன் வர்க்கம் (−4l)² = +16l² மிகையாகும்.',
          '9m² + 4n² + 16l² + 12mn − 16nl − 24lm',
          '9m^2 + 4n^2 + 16l^2 + 12mn - 16nl - 24lm'
        )
      ],
      answer: '9m² + 4n² + 16l² + 12mn − 16nl − 24lm',
      answerTa: '9m² + 4n² + 16l² + 12mn − 16nl − 24lm',
      answerLatex: '9m^2 + 4n^2 + 16l^2 + 12mn - 16nl - 24lm'
    },

    // Example 3.20
    {
      n: 20,
      ref: makeRef(99, 105, 107, 113),
      title: { en: 'Expanding Triple Products (x + a)(x + b)(x + c)', ta: '(x + a)(x + b)(x + c) பெருக்கலை விரித்தெழுதுதல்' },
      q: {
        en: 'Expand the following: (i) (x + 5)(x + 6)(x + 4) (ii) (3x − 1)(3x + 2)(3x − 4).',
        ta: 'விரித்தெழுதுக: (i) (x + 5)(x + 6)(x + 4) (ii) (3x − 1)(3x + 2)(3x − 4).'
      },
      difficulty: { level: 'medium', basis: 'Applying the cubic expansion identity for three linear factors.' },
      steps: [
        step(
          'Quick Solution Plan: Use (x + a)(x + b)(x + c) = x³ + (a + b + c)x² + (ab + bc + ca)x + abc.',
          'விரைவுத் தீர்வு: (x + a)(x + b)(x + c) = x³ + (a + b + c)x² + (ab + bc + ca)x + abc என்ற முற்றொருமையைப் பயன்படுத்துக.',
          '(x+a)(x+b)(x+c) = x³ + (a+b+c)x² + (ab+bc+ca)x + abc',
          '(x+a)(x+b)(x+c) = x^3 + (a+b+c)x^2 + (ab+bc+ca)x + abc'
        ),
        step(
          '(i) Put a = 5, b = 6, c = 4: sum = 15, pairwise sum = 30 + 24 + 20 = 74, product = 120.',
          '(i) a = 5, b = 6, c = 4 எனப் பிரதியிட: x³ + 15x² + 74x + 120.',
          'x³ + (5+6+4)x² + (30+24+20)x + 5×6×4 = x³ + 15x² + 74x + 120',
          '(x+5)(x+6)(x+4) = x^3 + (5+6+4)x^2 + (30+24+20)x + (5)(6)(4) = x^3 + 15x^2 + 74x + 120'
        ),
        step(
          '(ii) Replace x by 3x, and put a = −1, b = 2, c = −4: sum = −3, pairwise sum = −2 − 8 + 4 = −6, product = 8.',
          '(ii) x-க்கு 3x மற்றும் a = −1, b = 2, c = −4 எனப் பிரதியிட: 27x³ − 27x² − 18x + 8.',
          '(3x)³ + (−3)(3x)² + (−6)(3x) + 8 = 27x³ − 27x² − 18x + 8',
          '\\begin{aligned} (3x-1)(3x+2)(3x-4) &= (3x)^3 + (-1+2-4)(3x)^2 + (-2-8+4)(3x) + (-1)(2)(-4) \\\\ &= 27x^3 - 3(9x^2) - 6(3x) + 8 = 27x^3 - 27x^2 - 18x + 8 \\end{aligned}'
        ),
        step(
          'Understand Deeply — In (ii), remember to raise 3x to the 3rd and 2nd powers: (3x)³ = 27x³ and (3x)² = 9x².',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (ii)-இல் (3x)³ = 27x³ மற்றும் (3x)² = 9x² என 3-க்கும் அடுக்கை இட மறக்கக்கூடாது.',
          '(i) x³+15x²+74x+120; (ii) 27x³−27x²−18x+8',
          'x^3 + 15x^2 + 74x + 120, \\qquad 27x^3 - 27x^2 - 18x + 8'
        )
      ],
      answer: '(i) x³ + 15x² + 74x + 120; (ii) 27x³ − 27x² − 18x + 8.',
      answerTa: '(i) x³ + 15x² + 74x + 120; (ii) 27x³ − 27x² − 18x + 8.',
      answerLatex: '\\text{(i) } x^3 + 15x^2 + 74x + 120, \\qquad \\text{(ii) } 27x^3 - 27x^2 - 18x + 8'
    },

    // Example 3.21
    {
      n: 21,
      ref: makeRef(100, 106, 108, 114),
      title: { en: 'Expanding (5a − 3b)³', ta: '(5a − 3b)³-ஐ விரித்தெழுதுதல்' },
      q: {
        en: 'Expand (5a − 3b)³.',
        ta: '(5a − 3b)³-ஐ விரித்தெழுதுக.'
      },
      difficulty: { level: 'easy', basis: 'Applying (x − y)³ = x³ − 3x²y + 3xy² − y³.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute x = 5a and y = 3b into (x − y)³ = x³ − 3x²y + 3xy² − y³.',
          'விரைவுத் தீர்வு: (x − y)³ = x³ − 3x²y + 3xy² − y³ முற்றொருமையில் x = 5a, y = 3b எனப் பிரதியிடுக.',
          '(x − y)³ = x³ − 3x²y + 3xy² − y³',
          '(x - y)^3 = x^3 - 3x^2y + 3xy^2 - y^3'
        ),
        step(
          'Substitute and simplify each term: (5a)³ = 125a³, 3(25a²)(3b) = 225a²b, 3(5a)(9b²) = 135ab², (3b)³ = 27b³.',
          'பிரதியிட்டு சுருக்க: 125a³ − 225a²b + 135ab² − 27b³.',
          '125a³ − 225a²b + 135ab² − 27b³',
          '\\begin{aligned} (5a - 3b)^3 &= (5a)^3 - 3(5a)^2(3b) + 3(5a)(3b)^2 - (3b)^3 \\\\ &= 125a^3 - 3(25a^2)(3b) + 3(5a)(9b^2) - 27b^3 \\\\ &= 125a^3 - 225a^2b + 135ab^2 - 27b^3 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice the alternating signs (+, −, +, −) because y = 3b is raised to powers 0, 1, 2, 3 with a minus sign.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — குறிகள் (+, −, +, −) என மாறி மாறி வருவதைக் கவனியுங்கள்.',
          '125a³ − 225a²b + 135ab² − 27b³',
          '125a^3 - 225a^2b + 135ab^2 - 27b^3'
        )
      ],
      answer: '125a³ − 225a²b + 135ab² − 27b³',
      answerTa: '125a³ − 225a²b + 135ab² − 27b³',
      answerLatex: '125a^3 - 225a^2b + 135ab^2 - 27b^3'
    },

    // Example 3.22
    {
      n: 22,
      ref: makeRef(100, 106, 109, 115),
      title: { en: 'Product Using a³ + b³ + c³ − 3abc Identity', ta: 'a³ + b³ + c³ − 3abc முற்றொருமை மூலம் பெருக்கல்' },
      q: {
        en: 'Find the product of (2x + 3y + 4z)(4x² + 9y² + 16z² − 6xy − 12yz − 8zx).',
        ta: '(2x + 3y + 4z)(4x² + 9y² + 16z² − 6xy − 12yz − 8zx)-இன் பெருக்கற்பலனைக் காண்க.'
      },
      difficulty: { level: 'medium', basis: 'Recognizing the (a+b+c)(a²+b²+c²−ab−bc−ca) = a³+b³+c³−3abc pattern.' },
      steps: [
        step(
          'Quick Solution Plan: Match the product to (a + b + c)(a² + b² + c² − ab − bc − ca) = a³ + b³ + c³ − 3abc with a = 2x, b = 3y, c = 4z.',
          'விரைவுத் தீர்வு: a = 2x, b = 3y, c = 4z என (a + b + c)(a² + b² + c² − ab − bc − ca) = a³ + b³ + c³ − 3abc முற்றொருமையைப் பயன்படுத்துக.',
          'a = 2x, b = 3y, c = 4z',
          '(a+b+c)(a^2+b^2+c^2-ab-bc-ca) = a^3+b^3+c^3-3abc'
        ),
        step(
          'Verify the second factor matches a² + b² + c² − ab − bc − ca and apply the identity.',
          'இரண்டாவது காரணி முற்றொருமைக்குப் பொருந்துவதைச் சரிபார்த்து விடையைக் காண்க.',
          '(2x)³ + (3y)³ + (4z)³ − 3(2x)(3y)(4z) = 8x³ + 27y³ + 64z³ − 72xyz',
          '\\begin{aligned} (2x+3y+4z)(4x^2+9y^2+16z^2-6xy-12yz-8zx) &= (2x)^3 + (3y)^3 + (4z)^3 - 3(2x)(3y)(4z) \\\\ &= 8x^3 + 27y^3 + 64z^3 - 72xyz \\end{aligned}'
        ),
        step(
          'Understand Deeply — Recognizing this 3-variable cubic identity saves 18 separate multiplications and cancellations.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இந்த முற்றொருமையைப் பயன்படுத்துவதால் 18 தனித்தனிப் பெருக்கல்களைச் செய்ய வேண்டிய அவசியம் தவிர்க்கப்படுகிறது.',
          '8x³ + 27y³ + 64z³ − 72xyz',
          '8x^3 + 27y^3 + 64z^3 - 72xyz'
        )
      ],
      answer: '8x³ + 27y³ + 64z³ − 72xyz',
      answerTa: '8x³ + 27y³ + 64z³ − 72xyz',
      answerLatex: '8x^3 + 27y^3 + 64z^3 - 72xyz'
    },

    // Example 3.23
    {
      n: 23,
      ref: makeRef(101, 107, 109, 115),
      title: { en: 'Evaluating 10³ − 15³ + 5³ Without Cubing', ta: 'கனப்படுத்தாமல் 10³ − 15³ + 5³ மதிப்பு காணுதல்' },
      q: {
        en: 'Evaluate 10³ − 15³ + 5³.',
        ta: '10³ − 15³ + 5³-இன் மதிப்பு காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Using a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc.' },
      steps: [
        step(
          'Quick Solution Plan: Write 10³ − 15³ + 5³ as 10³ + (−15)³ + 5³. Since a + b + c = 10 − 15 + 5 = 0, use a³ + b³ + c³ = 3abc.',
          'விரைவுத் தீர்வு: a = 10, b = −15, c = 5 எனில் a + b + c = 0; எனவே a³ + b³ + c³ = 3abc என்ற முற்றொருமையைப் பயன்படுத்துக.',
          'a = 10, b = −15, c = 5; a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc',
          'a + b + c = 10 + (-15) + 5 = 0 \\implies a^3 + b^3 + c^3 = 3abc'
        ),
        step(
          'Compute 3abc = 3(10)(−15)(5) = −2250.',
          '3abc = 3(10)(−15)(5) = −2250.',
          '10³ + (−15)³ + 5³ = 3(10)(−15)(5) = −2250',
          '10^3 + (-15)^3 + 5^3 = 3(10)(-15)(5) = -2250'
        ),
        step(
          'Understand Deeply — Verification: 1000 − 3375 + 125 = −2250, matching 3abc.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 1000 − 3375 + 125 = −2250.',
          '−2250',
          '-2250'
        )
      ],
      answer: '−2250',
      answerTa: '−2250',
      answerLatex: '-2250'
    },

    // Example 3.24
    {
      n: 24,
      ref: makeRef(102, 108, 111, 117),
      title: { en: 'Factorisation by Common Factor and Grouping', ta: 'பொதுக் காரணி மற்றும் குழுக்களாகப் பிரித்துக் காரணிப்படுத்துதல்' },
      q: {
        en: 'Factorise the following: (i) am + bm + cm (ii) a³ − a²b (iii) 5a − 10b − 4bc + 2ac (iv) x + y − xy − 1.',
        ta: 'காரணிப்படுத்துக: (i) am + bm + cm (ii) a³ − a²b (iii) 5a − 10b − 4bc + 2ac (iv) x + y − xy − 1.'
      },
      difficulty: { level: 'easy', basis: 'Taking out common factors and grouping terms in pairs.' },
      steps: [
        step(
          'Quick Solution Plan: Pull out the greatest common factor in (i)–(ii), and rearrange into two pairs with a shared binomial factor in (iii)–(iv).',
          'விரைவுத் தீர்வு: (i)–(ii)-இல் பொதுக் காரணியை வெளியே எடுக்கவும்; (iii)–(iv)-இல் உறுப்புகளை இரு குழுக்களாகப் பிரித்துப் பொதுக் காரணியை எடுக்கவும்.',
          'Common factor & grouping in pairs',
          '\\text{Factor out GCF or group in pairs}'
        ),
        step(
          '(i) am + bm + cm = m(a + b + c). (ii) a³ − a²b = a²(a − b).',
          '(i) am + bm + cm = m(a + b + c). (ii) a³ − a²b = a²(a − b).',
          '(i) m(a+b+c); (ii) a²(a−b)',
          '\\text{(i) } m(a + b + c), \\qquad \\text{(ii) } a^2(a - b)'
        ),
        step(
          '(iii) Group as (5a − 10b) + (2ac − 4bc) = 5(a − 2b) + 2c(a − 2b) = (a − 2b)(5 + 2c).',
          '(iii) (5a − 10b) + (2ac − 4bc) = 5(a − 2b) + 2c(a − 2b) = (a − 2b)(5 + 2c).',
          '(iii) (a − 2b)(5 + 2c)',
          '5a - 10b + 2ac - 4bc = 5(a - 2b) + 2c(a - 2b) = (a - 2b)(5 + 2c)'
        ),
        step(
          '(iv) Group as (x − xy) + (y − 1) = x(1 − y) − 1(1 − y) = (1 − y)(x − 1) (or (x − 1)(1 − y)).',
          '(iv) (x − xy) + (y − 1) = x(1 − y) − 1(1 − y) = (x − 1)(1 − y).',
          '(iv) (x − 1)(1 − y)',
          'x - xy + y - 1 = x(1 - y) - 1(1 - y) = (x - 1)(1 - y)'
        ),
        step(
          'Understand Deeply — In (iv), rewriting +(y − 1) as −(1 − y) reveals the hidden common factor (1 − y).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (iv)-இல் +(y − 1) என்பதை −(1 − y) என எழுதினால் பொதுக் காரணி (1 − y) கிடைக்கிறது.',
          '(x − 1)(1 − y)',
          '(x - 1)(1 - y)'
        )
      ],
      answer: '(i) m(a + b + c); (ii) a²(a − b); (iii) (a − 2b)(5 + 2c); (iv) (x − 1)(1 − y).',
      answerTa: '(i) m(a + b + c); (ii) a²(a − b); (iii) (a − 2b)(5 + 2c); (iv) (x − 1)(1 − y).',
      answerLatex: '\\text{(i) } m(a+b+c),\\ \\text{(ii) } a^2(a-b),\\ \\text{(iii) } (a-2b)(5+2c),\\ \\text{(iv) } (x-1)(1-y)'
    },

    // Example 3.25
    {
      n: 25,
      ref: makeRef(103, 109, 112, 118),
      title: { en: 'Factorisation Using Quadratic Identities', ta: 'இருபடி முற்றொருமைகள் மூலம் காரணிப்படுத்துதல்' },
      q: {
        en: 'Factorise the following: (i) 9x² + 12xy + 4y² (ii) 25a² − 10a + 1 (iii) 36m² − 49n² (iv) x³ − x (v) x⁴ − 16 (vi) x² + 4y² + 9z² − 4xy + 12yz − 6xz.',
        ta: 'காரணிப்படுத்துக: (i) 9x² + 12xy + 4y² (ii) 25a² − 10a + 1 (iii) 36m² − 49n² (iv) x³ − x (v) x⁴ − 16 (vi) x² + 4y² + 9z² − 4xy + 12yz − 6xz.'
      },
      difficulty: { level: 'medium', basis: 'Recognizing perfect-square trinomials, difference of squares, and trinomial squares.' },
      steps: [
        step(
          'Quick Solution Plan: Match each expression to a² ± 2ab + b² = (a ± b)², a² − b² = (a + b)(a − b), or (a + b + c)².',
          'விரைவுத் தீர்வு: ஒவ்வொரு கோவையையும் பொருத்தமான வர்க்க முற்றொருமையுடன் ஒப்பிட்டுக் காரணிப்படுத்தவும்.',
          'Reverse the square identities',
          '\\text{Factor using } (a\\pm b)^2,\\ a^2-b^2,\\ (a+b+c)^2'
        ),
        step(
          '(i) (3x + 2y)². (ii) (5a − 1)². (iii) (6m + 7n)(6m − 7n).',
          '(i) (3x + 2y)². (ii) (5a − 1)². (iii) (6m + 7n)(6m − 7n).',
          '(i) (3x+2y)²; (ii) (5a−1)²; (iii) (6m+7n)(6m−7n)',
          '\\begin{aligned} \\text{(i) } &9x^2 + 12xy + 4y^2 = (3x + 2y)^2 \\\\ \\text{(ii) } &25a^2 - 10a + 1 = (5a - 1)^2 \\\\ \\text{(iii) } &36m^2 - 49n^2 = (6m + 7n)(6m - 7n) \\end{aligned}'
        ),
        step(
          '(iv) x³ − x = x(x² − 1) = x(x + 1)(x − 1). (v) x⁴ − 16 = (x² + 4)(x² − 4) = (x² + 4)(x + 2)(x − 2).',
          '(iv) x(x + 1)(x − 1). (v) (x² + 4)(x + 2)(x − 2).',
          '(iv) x(x+1)(x−1); (v) (x²+4)(x+2)(x−2)',
          '\\begin{aligned} \\text{(iv) } &x^3 - x = x(x^2 - 1) = x(x + 1)(x - 1) \\\\ \\text{(v) } &x^4 - 16 = (x^2 + 4)(x^2 - 4) = (x^2 + 4)(x + 2)(x - 2) \\end{aligned}'
        ),
        step(
          '(vi) Notice −4xy and −6xz both contain x, while +12yz is positive, so x has the opposite sign from 2y and 3z: (−x + 2y + 3z)² (or (x − 2y − 3z)²).',
          '(vi) −4xy, −6xz ஆகியவற்றில் x வருவதால் (−x + 2y + 3z)² அல்லது (x − 2y − 3z)² ஆகும்.',
          '(x − 2y − 3z)²',
          'x^2 + 4y^2 + 9z^2 - 4xy + 12yz - 6xz = (x - 2y - 3z)^2'
        ),
        step(
          'Understand Deeply — In (v), stop at (x² + 4)(x + 2)(x − 2) because x² + 4 cannot be factored further over the real numbers.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (v)-இல் x² + 4-ஐ மெய்யெண்களில் மேலும் காரணிப்படுத்த முடியாது.',
          'All six factorisations verified',
          '\\text{All 6 factorisations complete}'
        )
      ],
      answer: '(i) (3x + 2y)²; (ii) (5a − 1)²; (iii) (6m + 7n)(6m − 7n); (iv) x(x + 1)(x − 1); (v) (x² + 4)(x + 2)(x − 2); (vi) (x − 2y − 3z)².',
      answerTa: '(i) (3x + 2y)²; (ii) (5a − 1)²; (iii) (6m + 7n)(6m − 7n); (iv) x(x + 1)(x − 1); (v) (x² + 4)(x + 2)(x − 2); (vi) (x − 2y − 3z)².',
      answerLatex: '\\begin{aligned} \\text{(i) } &(3x+2y)^2, & \\text{(ii) } &(5a-1)^2, & \\text{(iii) } &(6m+7n)(6m-7n) \\\\ \\text{(iv) } &x(x+1)(x-1), & \\text{(v) } &(x^2+4)(x+2)(x-2), & \\text{(vi) } &(x-2y-3z)^2 \\end{aligned}'
    },

    // Example 3.26
    {
      n: 26,
      ref: makeRef(104, 110, 112, 118),
      title: { en: 'Factorisation Using Cubic Identities', ta: 'முப்படி முற்றொருமைகள் மூலம் காரணிப்படுத்துதல்' },
      q: {
        en: 'Factorise the following: (i) 27x³ + 125y³ (ii) 216m³ − 343n³ (iii) 2x⁴ − 16xy³ (iv) 8x³ + 27y³ + 64z³ − 72xyz.',
        ta: 'காரணிப்படுத்துக: (i) 27x³ + 125y³ (ii) 216m³ − 343n³ (iii) 2x⁴ − 16xy³ (iv) 8x³ + 27y³ + 64z³ − 72xyz.'
      },
      difficulty: { level: 'medium', basis: 'Applying a³ ± b³ and a³ + b³ + c³ − 3abc factorisations.' },
      steps: [
        step(
          'Quick Solution Plan: Use a³ ± b³ = (a ± b)(a² ∓ ab + b²) for (i)–(iii), and a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca) for (iv).',
          'விரைவுத் தீர்வு: (i)–(iii)-க்கு a³ ± b³ முற்றொருமையையும், (iv)-க்கு a³ + b³ + c³ − 3abc முற்றொருமையையும் பயன்படுத்துக.',
          'a³ ± b³ = (a ± b)(a² ∓ ab + b²)',
          'a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)'
        ),
        step(
          '(i) (3x)³ + (5y)³ = (3x + 5y)(9x² − 15xy + 25y²). (ii) (6m)³ − (7n)³ = (6m − 7n)(36m² + 42mn + 49n²).',
          '(i) (3x + 5y)(9x² − 15xy + 25y²). (ii) (6m − 7n)(36m² + 42mn + 49n²).',
          '(i) (3x+5y)(9x²−15xy+25y²); (ii) (6m−7n)(36m²+42mn+49n²)',
          '\\begin{aligned} \\text{(i) } &27x^3 + 125y^3 = (3x + 5y)(9x^2 - 15xy + 25y^2) \\\\ \\text{(ii) } &216m^3 - 343n^3 = (6m - 7n)(36m^2 + 42mn + 49n^2) \\end{aligned}'
        ),
        step(
          '(iii) First factor out 2x: 2x(x³ − 8y³) = 2x(x − 2y)(x² + 2xy + 4y²).',
          '(iii) முதலில் 2x-ஐப் பொதுவாக எடுக்க: 2x(x − 2y)(x² + 2xy + 4y²).',
          '2x(x − 2y)(x² + 2xy + 4y²)',
          '2x^4 - 16xy^3 = 2x(x^3 - (2y)^3) = 2x(x - 2y)(x^2 + 2xy + 4y^2)'
        ),
        step(
          '(iv) (2x)³ + (3y)³ + (4z)³ − 3(2x)(3y)(4z) = (2x + 3y + 4z)(4x² + 9y² + 16z² − 6xy − 12yz − 8zx).',
          '(iv) (2x + 3y + 4z)(4x² + 9y² + 16z² − 6xy − 12yz − 8zx).',
          '(2x + 3y + 4z)(4x² + 9y² + 16z² − 6xy − 12yz − 8zx)',
          '(2x + 3y + 4z)(4x^2 + 9y^2 + 16z^2 - 6xy - 12yz - 8zx)'
        ),
        step(
          'Understand Deeply — In (iii), pulling out the common factor 2x first is essential because 2x⁴ and 16xy³ are not cubes until 2x is factored out.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (iii)-இல் 2x-ஐப் பொதுவாக எடுத்த பின்னரே x³ − (2y)³ என்ற கன வித்தியாச வடிவம் கிடைக்கிறது.',
          'All four cubic factorisations verified',
          '\\text{All 4 cubic factorisations complete}'
        )
      ],
      answer: '(i) (3x + 5y)(9x² − 15xy + 25y²); (ii) (6m − 7n)(36m² + 42mn + 49n²); (iii) 2x(x − 2y)(x² + 2xy + 4y²); (iv) (2x + 3y + 4z)(4x² + 9y² + 16z² − 6xy − 12yz − 8zx).',
      answerTa: '(i) (3x + 5y)(9x² − 15xy + 25y²); (ii) (6m − 7n)(36m² + 42mn + 49n²); (iii) 2x(x − 2y)(x² + 2xy + 4y²); (iv) (2x + 3y + 4z)(4x² + 9y² + 16z² − 6xy − 12yz − 8zx).',
      answerLatex: '\\begin{aligned} \\text{(i) } &(3x+5y)(9x^2-15xy+25y^2) \\\\ \\text{(ii) } &(6m-7n)(36m^2+42mn+49n^2) \\\\ \\text{(iii) } &2x(x-2y)(x^2+2xy+4y^2) \\\\ \\text{(iv) } &(2x+3y+4z)(4x^2+9y^2+16z^2-6xy-12yz-8zx) \\end{aligned}'
    },

    // Example 3.27
    {
      n: 27,
      ref: makeRef(105, 111, 114, 120),
      title: { en: 'Factorising 2x² + 15x + 27 by Splitting the Middle Term', ta: 'நடு உறுப்பைப் பிரித்து 2x² + 15x + 27-ஐக் காரணிப்படுத்துதல்' },
      q: {
        en: 'Factorise 2x² + 15x + 27.',
        ta: '2x² + 15x + 27-ஐக் காரணிப்படுத்துக.'
      },
      difficulty: { level: 'easy', basis: 'Splitting middle term with product ac = 54 and sum b = 15.' },
      steps: [
        step(
          'Quick Solution Plan: Find two numbers whose product is ac = 2 × 27 = 54 and whose sum is b = 15: they are 6 and 9.',
          'விரைவுத் தீர்வு: பெருக்கல் ac = 2 × 27 = 54 மற்றும் கூடுதல் b = 15 தரும் இரு எண்கள் 6 மற்றும் 9 ஆகும்.',
          'ac = 54, b = 15 ⇒ 6 × 9 = 54, 6 + 9 = 15',
          'ac = 54, \\quad b = 15 \\implies 6 \\text{ and } 9'
        ),
        step(
          'Split 15x as 6x + 9x and factor by grouping.',
          '15x-ஐ 6x + 9x எனப் பிரித்துக் குழுக்களாகக் காரணிப்படுத்தவும்.',
          '2x² + 6x + 9x + 27 = 2x(x + 3) + 9(x + 3) = (x + 3)(2x + 9)',
          '2x^2 + 6x + 9x + 27 = 2x(x + 3) + 9(x + 3) = (x + 3)(2x + 9)'
        ),
        step(
          'Understand Deeply — Check by expanding: (x + 3)(2x + 9) = 2x² + 9x + 6x + 27 = 2x² + 15x + 27.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — விரித்துச் சரிபார்த்தால் 2x² + 9x + 6x + 27 = 2x² + 15x + 27 கிடைக்கிறது.',
          '(x + 3)(2x + 9)',
          '(x + 3)(2x + 9)'
        )
      ],
      answer: '(x + 3)(2x + 9)',
      answerTa: '(x + 3)(2x + 9)',
      answerLatex: '(x + 3)(2x + 9)'
    },

    // Example 3.28
    {
      n: 28,
      ref: makeRef(106, 112, 114, 120),
      title: { en: 'Factorising 2x² − 15x + 27', ta: '2x² − 15x + 27-ஐக் காரணிப்படுத்துதல்' },
      q: {
        en: 'Factorise 2x² − 15x + 27.',
        ta: '2x² − 15x + 27-ஐக் காரணிப்படுத்துக.'
      },
      difficulty: { level: 'easy', basis: 'Splitting middle term with product 54 and sum −15 (factors −6 and −9).' },
      steps: [
        step(
          'Quick Solution Plan: Find two numbers with product ac = 54 and sum b = −15: both must be negative, −6 and −9.',
          'விரைவுத் தீர்வு: பெருக்கல் 54 மற்றும் கூடுதல் −15 தரும் இரு எண்கள் −6 மற்றும் −9 ஆகும்.',
          'ac = 54, b = −15 ⇒ −6 and −9',
          'ac = 54, \\quad b = -15 \\implies -6 \\text{ and } -9'
        ),
        step(
          'Split −15x as −6x − 9x and factor by grouping.',
          '−15x-ஐ −6x − 9x எனப் பிரித்துக் காரணிப்படுத்தவும்.',
          '2x² − 6x − 9x + 27 = 2x(x − 3) − 9(x − 3) = (x − 3)(2x − 9)',
          '2x^2 - 6x - 9x + 27 = 2x(x - 3) - 9(x - 3) = (x - 3)(2x - 9)'
        ),
        step(
          'Understand Deeply — Positive product (+54) with negative sum (−15) always requires two negative numbers.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பெருக்கல் மிகையாகவும் (+54) கூடுதல் குறையாகவும் (−15) இருந்தால் இரு எண்களும் குறை எண்களாகவே இருக்கும்.',
          '(x − 3)(2x − 9)',
          '(x - 3)(2x - 9)'
        )
      ],
      answer: '(x − 3)(2x − 9)',
      answerTa: '(x − 3)(2x − 9)',
      answerLatex: '(x - 3)(2x - 9)'
    },

    // Example 3.29
    {
      n: 29,
      ref: makeRef(106, 112, 115, 121),
      title: { en: 'Factorising 2x² + 15x − 27', ta: '2x² + 15x − 27-ஐக் காரணிப்படுத்துதல்' },
      q: {
        en: 'Factorise 2x² + 15x − 27.',
        ta: '2x² + 15x − 27-ஐக் காரணிப்படுத்துக.'
      },
      difficulty: { level: 'easy', basis: 'Splitting middle term with product −54 and sum +15 (factors −3 and 18).' },
      steps: [
        step(
          'Quick Solution Plan: Find two numbers with product ac = 2(−27) = −54 and sum b = 15: they are −3 and 18.',
          'விரைவுத் தீர்வு: பெருக்கல் −54 மற்றும் கூடுதல் +15 தரும் இரு எண்கள் −3 மற்றும் 18 ஆகும்.',
          'ac = −54, b = 15 ⇒ −3 × 18 = −54, −3 + 18 = 15',
          'ac = -54, \\quad b = 15 \\implies -3 \\text{ and } 18'
        ),
        step(
          'Split 15x as 18x − 3x and factor by grouping.',
          '15x-ஐ 18x − 3x எனப் பிரித்துக் காரணிப்படுத்தவும்.',
          '2x² + 18x − 3x − 27 = 2x(x + 9) − 3(x + 9) = (x + 9)(2x − 3)',
          '2x^2 + 18x - 3x - 27 = 2x(x + 9) - 3(x + 9) = (x + 9)(2x - 3)'
        ),
        step(
          'Understand Deeply — Negative product (−54) means one factor is positive and one is negative; positive sum (+15) means the larger-magnitude factor (18) is positive.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பெருக்கல் −54 என்பதால் எண்கள் எதிர் குறிகள் கொண்டவை; கூடுதல் +15 என்பதால் பெரிய எண் 18 மிகையாகும்.',
          '(x + 9)(2x − 3)',
          '(x + 9)(2x - 3)'
        )
      ],
      answer: '(x + 9)(2x − 3)',
      answerTa: '(x + 9)(2x − 3)',
      answerLatex: '(x + 9)(2x - 3)'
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
    if (ex.answerLatexTa) out.answerMath.ta = { latex: ex.answerLatexTa, display: true, fallback: ex.answerTa };
    if (ex.diagram) out.diagram = ex.diagram;
    return out;
  });

  grade.items.push(...records);
})();
