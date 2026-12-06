/* Class 10 · Chapter 2 · Numbers and Sequences: TN SCERT 2025 Worked Examples 2.1–2.29 (Part A).
 * Bilingual (English + Tamil) with Quick Solution Plan, step-by-step working,
 * Understand Deeply conceptual insight, and ChatGPT-style KaTeX math notation.
 * Tamil wording requires independent editorial review (translationReview: "pending").
 */
(() => {
  'use strict';

  const grade = window.TRIGGLE_CLASSES?.[10];
  const chapter = window.TRIGGLE_CURRICULUM?.grades
    ?.find((g) => g.grade === 10)
    ?.chapters?.find((c) => String(c.number) === '2');

  if (!grade || !chapter) return;

  const SOURCE = 'https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view';
  const TOPIC = { en: 'Numbers and Sequences', ta: 'எண்களும் தொடர்வரிசைகளும்' };

  const step = (en, ta, eq, latex) => ({
    en,
    ta,
    eq,
    math: { latex, display: true, fallback: eq }
  });

  const ref = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Ten Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const rawExamples = [
    {
      n: 1,
      title: { en: 'Packing cakes using Euclid’s Division Lemma', ta: 'யூக்ளிடின் வகுத்தல் துணைத் தேற்றம் மூலம் கேக்குகளைப் பெட்டிகளில் வைத்தல்' },
      q: {
        en: 'We have 34 cakes. Each box can hold 5 cakes only. How many boxes do we need to pack and how many cakes are unpacked?',
        ta: 'நம்மிடம் 34 கேக் துண்டுகள் உள்ளன. ஒவ்வொரு பெட்டியிலும் 5 கேக்குகள் மட்டுமே வைக்க இயலுமெனில், கேக்குகளை வைக்க எத்தனை பெட்டிகள் தேவை மற்றும் எத்தனை கேக்குகள் மீதமிருக்கும் எனக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Apply Euclid’s Division Lemma a = bq + r with dividend a = 34 and divisor b = 5 to read off the quotient (full boxes) and remainder (unpacked cakes).',
          'விரைவுத் தீர்வு: வகுபடும் எண் a = 34 மற்றும் வகுக்கும் எண் b = 5 கொண்டு யூக்ளிடின் வகுத்தல் துணைத் தேற்றம் a = bq + r பயன்படுத்தி ஈவு (பெட்டிகளின் எண்ணிக்கை) மற்றும் மீதியை (மீதமுள்ள கேக்குகள்) காண்க.',
          'a = bq + r, 0 ≤ r < b  with  a = 34, b = 5',
          'a = bq + r,\\quad 0 \\le r < b \\quad (a = 34,\\; b = 5)'
        ),
        step(
          'Divide 34 by 5: the largest multiple of 5 not exceeding 34 is 5 × 6 = 30, leaving 34 − 30 = 4.',
          '34-ஐ 5-ஆல் வகுக்கவும்: 34-க்கு மிகாமல் உள்ள 5-இன் மிகப்பெரிய மடங்கு 5 × 6 = 30; மீதி 34 − 30 = 4 ஆகும்.',
          '34 = 5 × 6 + 4, with 0 ≤ 4 < 5',
          '\\begin{aligned} 34 &= 5 \\times 6 + 4 \\\\ q &= 6,\\quad r = 4 \\quad (0 \\le 4 < 5) \\end{aligned}'
        ),
        step(
          'Interpret the quotient and remainder in context: 6 boxes are needed to pack 30 cakes, and 4 cakes remain unpacked.',
          'ஈவு மற்றும் மீதியைச் சூழலுக்கு ஏற்ப விளக்கவும்: 30 கேக்குகளை வைக்க 6 பெட்டிகள் தேவைப்படுகின்றன, மேலும் 4 கேக்குகள் மீதமிருக்கும்.',
          'Boxes needed = 6; Unpacked cakes = 4',
          '\\text{Boxes needed} = 6,\\qquad \\text{Unpacked cakes} = 4'
        ),
        step(
          'Understand Deeply — Euclid’s Division Lemma is simply a formal statement of long division: every whole-number packing splits the total uniquely into complete groups (quotient q) and a strictly smaller leftover (0 ≤ r < b).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — யூக்ளிடின் வகுத்தல் துணைத் தேற்றம் என்பது நீள் வகுத்தலின் கணித வடிவமே ஆகும். எந்தவொரு பகிர்விலும் மொத்த எண்ணிக்கை தனித்த முழு தொகுப்புகள் (ஈவு q) மற்றும் வகுக்கும் எண்ணை விடச் சிறிய மீதி (0 ≤ r < b) எனப் பிரியும்.',
          'Dividend = Divisor × Quotient + Remainder',
          '\\text{Dividend } (a) = \\text{Divisor } (b) \\times \\text{Quotient } (q) + \\text{Remainder } (r)'
        )
      ],
      answer: '6 boxes are needed and 4 cakes are unpacked',
      answerTa: '6 பெட்டிகள் தேவை; 4 கேக்குகள் மீதமிருக்கும்',
      answerLatex: '\\text{Boxes} = 6,\\quad \\text{Unpacked cakes} = 4',
      difficulty: { level: 'easy', basis: 'Direct single-step integer division illustrating Euclid’s Division Lemma.' },
      reference: ref(38, 44, 38, 44)
    },
    {
      n: 2,
      title: { en: 'Quotient and remainder for signed integers', ta: 'குறியிடப்பட்ட முழுக்களின் ஈவு மற்றும் மீதி' },
      q: {
        en: 'Find the quotient and remainder when a is divided by b in the following cases: (i) a = −12, b = 5  (ii) a = 17, b = −3  (iii) a = −19, b = −4.',
        ta: 'பின்வரும் ஒவ்வொன்றிலும் a-யை b-ஆல் வகுக்கும்போது கிடைக்கும் ஈவு மற்றும் மீதியைக் காண்க: (i) a = −12, b = 5  (ii) a = 17, b = −3  (iii) a = −19, b = −4.'
      },
      steps: [
        step(
          'Quick Solution Plan: Use the generalised Euclid’s Division Lemma a = bq + r where the remainder MUST be non-negative and strictly less than |b| (0 ≤ r < |b|).',
          'விரைவுத் தீர்வு: பொதுமைப்படுத்தப்பட்ட யூக்ளிடின் வகுத்தல் துணைத் தேற்றம் a = bq + r (0 ≤ r < |b|) என்பதைப் பயன்படுத்தவும்; மீதி எப்போதும் குறையற்றதாகவும் |b|-ஐ விடக் குறைவாகவும் இருக்க வேண்டும்.',
          'a = bq + r,  0 ≤ r < |b|',
          'a = bq + r,\\quad 0 \\le r < |b|'
        ),
        step(
          'For (i) a = −12, b = 5: choose q = −3 so that 5(−3) = −15 is just below −12, giving a non-negative remainder r = −12 − (−15) = 3.',
          '(i) a = −12, b = 5: 5(−3) = −15 என்பது −12-க்குக் கீழே உள்ள மிக அருகிலுள்ள மடங்கு என்பதால் q = −3 என எடுக்க, மீதி r = −12 − (−15) = 3 கிடைக்கும்.',
          '−12 = 5 × (−3) + 3  (0 ≤ 3 < |5|) ⇒ q = −3, r = 3',
          '\\begin{aligned} -12 &= 5 \\times (-3) + 3 \\quad (0 \\le 3 < |5|) \\\\ \\implies q &= -3,\\quad r = 3 \\end{aligned}'
        ),
        step(
          'For (ii) a = 17, b = −3: choose q = −5 so that (−3)(−5) = 15 ≤ 17, giving remainder r = 17 − 15 = 2 with 0 ≤ 2 < |−3| = 3.',
          '(ii) a = 17, b = −3: (−3)(−5) = 15 ≤ 17 என்பதால் q = −5 என எடுக்க, 0 ≤ 2 < |−3| எனும்படி மீதி r = 2 கிடைக்கும்.',
          '17 = (−3) × (−5) + 2  (0 ≤ 2 < |−3|) ⇒ q = −5, r = 2',
          '\\begin{aligned} 17 &= (-3) \\times (-5) + 2 \\quad (0 \\le 2 < |-3|) \\\\ \\implies q &= -5,\\quad r = 2 \\end{aligned}'
        ),
        step(
          'For (iii) a = −19, b = −4: choose q = 5 so that (−4)(5) = −20 ≤ −19, giving remainder r = −19 − (−20) = 1 with 0 ≤ 1 < |−4| = 4.',
          '(iii) a = −19, b = −4: (−4)(5) = −20 ≤ −19 என்பதால் q = 5 என எடுக்க, 0 ≤ 1 < |−4| எனும்படி மீதி r = 1 கிடைக்கும்.',
          '−19 = (−4) × 5 + 1  (0 ≤ 1 < |−4|) ⇒ q = 5, r = 1',
          '\\begin{aligned} -19 &= (-4) \\times 5 + 1 \\quad (0 \\le 1 < |-4|) \\\\ \\implies q &= 5,\\quad r = 1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — A common error with negative dividends is writing −12 = 5(−2) − 2; that violates 0 ≤ r < |b| because remainders in Euclid’s lemma can never be negative. Always pick bq ≤ a so that r = a − bq ≥ 0.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — குறை எண்களை வகுக்கும்போது −12 = 5(−2) − 2 என எழுதுவது பொதுவான தவறாகும்; யூக்ளிடின் துணைத் தேற்றத்தில் மீதி ஒருபோதும் குறை எண்ணாக இருக்க முடியாது. எனவே எப்போதும் bq ≤ a எனத் தேர்ந்தெடுத்து r = a − bq ≥ 0 பெற வேண்டும்.',
          'bq ≤ a < bq + |b|  ⇔  0 ≤ a − bq < |b|',
          'bq \\le a < bq + |b| \\iff 0 \\le a - bq < |b|'
        )
      ],
      answer: '(i) q = −3, r = 3; (ii) q = −5, r = 2; (iii) q = 5, r = 1',
      answerTa: '(i) q = −3, r = 3; (ii) q = −5, r = 2; (iii) q = 5, r = 1',
      answerLatex: '\\text{(i) } q = -3,\\; r = 3;\\quad \\text{(ii) } q = -5,\\; r = 2;\\quad \\text{(iii) } q = 5,\\; r = 1',
      difficulty: { level: 'easy', basis: 'Applies generalised Euclidean division with non-negative remainder condition 0 ≤ r < |b|.' },
      reference: ref(38, 44, 39, 45)
    },
    {
      n: 3,
      title: { en: 'Form of the square of an odd integer', ta: 'ஒற்றை முழுக்களின் வர்க்க வடிவம்' },
      q: {
        en: 'Show that the square of an odd integer is of the form 4q + 1, for some integer q.',
        ta: 'ஒற்றை முழுக்களின் வர்க்கமானது 4q + 1 (இங்கு q என்பது முழுக்கள்) என்ற வடிவில் அமையும் எனக் காட்டுக.'
      },
      steps: [
        step(
          'Quick Solution Plan: Express an arbitrary odd integer as x = 2k + 1 (k ∈ Z), square it, and factor out 4 from the terms containing k.',
          'விரைவுத் தீர்வு: எந்தவொரு ஒற்றை முழுவையும் x = 2k + 1 (k ∈ Z) என எழுதி, அதனை வர்க்கப்படுத்தி k உள்ள உறுப்புகளிலிருந்து 4-ஐப் பொதுவாக எடுக்கவும்.',
          'Let x = 2k + 1, where k is an integer',
          'x = 2k + 1,\\quad k \\in \\mathbb{Z}'
        ),
        step(
          'Square both sides using the identity (a + b)² = a² + 2ab + b².',
          '(a + b)² = a² + 2ab + b² என்ற முற்றொருமையைப் பயன்படுத்தி இருபுறமும் வர்க்கப்படுத்தவும்.',
          'x² = (2k + 1)² = 4k² + 4k + 1',
          'x^2 = (2k + 1)^2 = 4k^2 + 4k + 1'
        ),
        step(
          'Factor 4k out of the first two terms and set q = k(k + 1). Since k is an integer, q is also an integer, giving x² = 4q + 1.',
          'முதல் இரு உறுப்புகளிலிருந்து 4k-ஐப் பொதுவாக எடுத்து q = k(k + 1) என்க. k ஒரு முழு என்பதால் q-உம் ஒரு முழுவாகும்; எனவே x² = 4q + 1.',
          'x² = 4k(k + 1) + 1 = 4q + 1, where q = k(k + 1) ∈ Z',
          '\\begin{aligned} x^2 &= 4k(k + 1) + 1 \\\\ &= 4q + 1,\\quad \\text{where } q = k(k + 1) \\in \\mathbb{Z} \\end{aligned}'
        ),
        step(
          'Understand Deeply — In fact, k(k + 1) is the product of two consecutive integers, so it is always even! Thus the square of every odd integer is not only of the form 4q + 1, but even stronger: 8m + 1.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — உண்மையில் k(k + 1) என்பது அடுத்தடுத்த இரு முழுக்களின் பெருக்கற்பலன் என்பதால் அது எப்போதும் இரட்டை எண்ணாகும். எனவே ஒற்றை முழுவின் வர்க்கம் 4q + 1 மட்டுமல்ல, மேலும் வலுவாக 8m + 1 என்ற வடிவிலும் அமையும்.',
          'k(k + 1) = 2m ⇒ x² = 8m + 1 = 4(2m) + 1',
          'k(k + 1) = 2m \\implies x^2 = 8m + 1 = 4(2m) + 1'
        )
      ],
      answer: 'x² = 4q + 1, where q = k(k + 1) is an integer (Hence proved)',
      answerTa: 'x² = 4q + 1, இங்கு q = k(k + 1) ஒரு முழு எண் (நிரூபிக்கப்பட்டது)',
      answerLatex: 'x^2 = 4q + 1,\\quad q = k(k + 1) \\in \\mathbb{Z}',
      difficulty: { level: 'easy', basis: 'Standard algebraic parity proof using x = 2k + 1.' },
      reference: ref(39, 45, 40, 46)
    },
    {
      n: 4,
      title: { en: 'Linear expression for HCF of 210 and 55', ta: '210 மற்றும் 55-இன் மீ.பொ.வ-விற்கான நேரியல் வடிவம்' },
      q: {
        en: 'If the Highest Common Factor of 210 and 55 is expressible in the form 55x − 325, find x.',
        ta: '210 மற்றும் 55 ஆகியவற்றின் மீப்பெரு பொது வகுத்தியை 55x − 325 என்ற வடிவில் எழுதினால் x-யின் மதிப்புக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Compute HCF(210, 55) via Euclid’s Division Algorithm, then equate it to 55x − 325 and solve the resulting linear equation for x.',
          'விரைவுத் தீர்வு: யூக்ளிடின் வகுத்தல் வழிமுறை மூலம் 210 மற்றும் 55-இன் மீ.பொ.வ-வைக் கண்டு, அதனை 55x − 325-க்குச் சமப்படுத்தி x-ஐத் தீர்க்கவும்.',
          'Find HCF(210, 55), then solve 55x − 325 = HCF(210, 55)',
          '\\text{HCF}(210, 55) = 55x - 325'
        ),
        step(
          'Apply Euclid’s Division Algorithm repeatedly to 210 and 55 until the remainder becomes 0.',
          'மீதி 0 வரும் வரை 210 மற்றும் 55-க்கு யூக்ளிடின் வகுத்தல் வழிமுறையைத் தொடர்ந்து பயன்படுத்தவும்.',
          '210 = 55 × 3 + 45; 55 = 45 × 1 + 10; 45 = 10 × 4 + 5; 10 = 5 × 2 + 0',
          '\\begin{aligned} 210 &= 55 \\times 3 + 45 \\\\ 55 &= 45 \\times 1 + 10 \\\\ 45 &= 10 \\times 4 + 5 \\\\ 10 &= 5 \\times 2 + 0 \\end{aligned}'
        ),
        step(
          'The last non-zero divisor is 5, so HCF(210, 55) = 5. Equate 55x − 325 = 5 and solve for x.',
          'கடைசிப் படிநிலையின் பூச்சியமற்ற வகுத்தி 5 என்பதால் மீ.பொ.வ(210, 55) = 5. இதனை 55x − 325 = 5 எனச் சமப்படுத்தி x காண்க.',
          '55x − 325 = 5 ⇒ 55x = 330 ⇒ x = 330 / 55 = 6',
          '\\begin{aligned} 55x - 325 &= 5 \\\\ 55x &= 330 \\\\ x &= \\dfrac{330}{55} = 6 \\end{aligned}'
        ),
        step(
          'Understand Deeply — By Bézout’s identity, HCF(a, b) can always be written as ax + by for integers x, y. Here 5 = 55(6) − 325 (and also 5 = 55(−19) + 210(5)). Checking: 55 × 6 − 325 = 330 − 325 = 5.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பெசூட் (Bézout) முற்றொருமையின்படி, இரு எண்களின் மீ.பொ.வ-வை அவற்றின் நேரியல் சேர்க்கையாக எழுத முடியும். சரிபார்ப்பு: 55 × 6 − 325 = 330 − 325 = 5, இது சரியான மீ.பொ.வ ஆகும்.',
          'Check: 55(6) − 325 = 330 − 325 = 5 = HCF(210, 55)',
          '55(6) - 325 = 330 - 325 = 5 = \\text{HCF}(210, 55)'
        )
      ],
      answer: 'x = 6',
      answerTa: 'x = 6',
      answerLatex: 'x = 6',
      difficulty: { level: 'easy', basis: 'Four-step Euclidean algorithm followed by a one-step linear equation.' },
      reference: ref(40, 46, 41, 47)
    },
    {
      n: 5,
      title: { en: 'Greatest divisor leaving given remainders', ta: 'கொடுக்கப்பட்ட மீதிகளைத் தரும் மிகப்பெரிய வகுத்தி' },
      q: {
        en: 'Find the greatest number that will divide 445 and 572 leaving remainders 4 and 5 respectively.',
        ta: '445 மற்றும் 572-ஐ ஒரு குறிப்பிட்ட எண்ணால் வகுக்கும்போது முறையே மீதி 4 மற்றும் 5-ஐத் தரக்கூடிய மிகப்பெரிய எண்ணைக் கண்டறிக.'
      },
      steps: [
        step(
          'Quick Solution Plan: Subtract each remainder from its dividend to get exact multiples of the required divisor, then find their HCF using Euclid’s Division Algorithm.',
          'விரைவுத் தீர்வு: ஒவ்வொரு வகுபடும் எண்ணிலிருந்தும் அதன் மீதியைக் கழித்து மீதியின்றி வகுபடும் எண்களைப் பெற்று, அவற்றின் மீ.பொ.வ-வை யூக்ளிடின் வகுத்தல் வழிமுறையால் காண்க.',
          'Required number = HCF(445 − 4, 572 − 5) = HCF(441, 567)',
          '\\text{Required number} = \\text{HCF}(445 - 4,\\; 572 - 5) = \\text{HCF}(441, 567)'
        ),
        step(
          'Apply Euclid’s Division Algorithm to 567 and 441.',
          '567 மற்றும் 441 ஆகிய எண்களுக்கு யூக்ளிடின் வகுத்தல் வழிமுறையைப் பயன்படுத்தவும்.',
          '567 = 441 × 1 + 126; 441 = 126 × 3 + 63; 126 = 63 × 2 + 0',
          '\\begin{aligned} 567 &= 441 \\times 1 + 126 \\\\ 441 &= 126 \\times 3 + 63 \\\\ 126 &= 63 \\times 2 + 0 \\end{aligned}'
        ),
        step(
          'Since the remainder reaches 0 with divisor 63, HCF(441, 567) = 63. Verify that 63 is greater than both remainders 4 and 5.',
          'வகுத்தி 63-இல் மீதி 0 ஆவதால், மீ.பொ.வ(441, 567) = 63 ஆகும். மேலும் 63 > 4 மற்றும் 63 > 5 என்பது சரிபார்க்கப்படுகிறது.',
          'HCF(441, 567) = 63; Check: 445 = 63 × 7 + 4, 572 = 63 × 9 + 5',
          '\\begin{aligned} \\text{HCF}(441, 567) &= 63 \\\\ 445 &= 63 \\times 7 + 4,\\quad 572 = 63 \\times 9 + 5 \\end{aligned}'
        ),
        step(
          'Understand Deeply — If d divides a leaving remainder r, then a = dq + r means a − r = dq is an exact multiple of d. We must always check that the resulting HCF exceeds every given remainder; here 63 > 5 confirms validity.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — d என்பது a-ஐ வகுத்து r மீதி தந்தால், a − r என்பது d-இன் முழு மடங்காகும். கிடைக்கும் மீ.பொ.வ கொடுக்கப்பட்ட எல்லா மீதிகளையும் விடப் பெரியதாக இருக்க வேண்டும்; இங்கு 63 > 5 என்பதால் விடை முற்றிலும் சரியானது.',
          'd | (445 − 4) and d | (572 − 5) with d > max(4, 5) = 5',
          'd \\mid (445 - 4) \\;\\text{ and }\\; d \\mid (572 - 5),\\quad d > 5'
        )
      ],
      answer: '63',
      answerTa: '63',
      answerLatex: '63',
      difficulty: { level: 'easy', basis: 'Standard remainder-subtraction reduction to a two-number HCF.' },
      reference: ref(41, 47, 42, 48)
    },
    {
      n: 6,
      title: { en: 'HCF of three numbers by Euclid’s Algorithm', ta: 'யூக்ளிடின் வழிமுறையில் மூன்று எண்களின் மீ.பொ.வ' },
      q: {
        en: 'Find the HCF of 396, 504, 636.',
        ta: '396, 504, 636 ஆகியவற்றின் மீ.பொ.வ காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Use the associative property HCF(a, b, c) = HCF(HCF(a, b), c) — first compute HCF(396, 504), then find the HCF of that result with 636.',
          'விரைவுத் தீர்வு: மீ.பொ.வ(a, b, c) = மீ.பொ.வ(மீ.பொ.வ(a, b), c) என்ற பண்பைப் பயன்படுத்தி, முதலில் 396 மற்றும் 504-இன் மீ.பொ.வ-வைக் கண்டு, பின்னர் அதற்கும் 636-க்கும் மீ.பொ.வ காண்க.',
          'HCF(396, 504, 636) = HCF(HCF(396, 504), 636)',
          '\\text{HCF}(396, 504, 636) = \\text{HCF}\\bigl(\\text{HCF}(396, 504),\\; 636\\bigr)'
        ),
        step(
          'Apply Euclid’s Division Algorithm to 504 and 396 until the remainder is 0.',
          '504 மற்றும் 396-க்கு மீதி 0 வரும் வரை யூக்ளிடின் வகுத்தல் வழிமுறையைப் பயன்படுத்தவும்.',
          '504 = 396 × 1 + 108; 396 = 108 × 3 + 72; 108 = 72 × 1 + 36; 72 = 36 × 2 + 0 ⇒ HCF(396, 504) = 36',
          '\\begin{aligned} 504 &= 396 \\times 1 + 108 \\\\ 396 &= 108 \\times 3 + 72 \\\\ 108 &= 72 \\times 1 + 36 \\\\ 72 &= 36 \\times 2 + 0 \\implies \\text{HCF}(396, 504) = 36 \\end{aligned}'
        ),
        step(
          'Now apply Euclid’s Division Algorithm to 636 and 36.',
          'இப்போது 636 மற்றும் 36-க்கு யூக்ளிடின் வகுத்தல் வழிமுறையைப் பயன்படுத்தவும்.',
          '636 = 36 × 17 + 24; 36 = 24 × 1 + 12; 24 = 12 × 2 + 0 ⇒ HCF(636, 36) = 12',
          '\\begin{aligned} 636 &= 36 \\times 17 + 24 \\\\ 36 &= 24 \\times 1 + 12 \\\\ 24 &= 12 \\times 2 + 0 \\implies \\text{HCF}(636, 36) = 12 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Any common divisor of 396, 504, and 636 must divide HCF(396, 504) = 36 as well as 636, so pairing two numbers first never loses any common factor. Verification: 396 = 12 × 33, 504 = 12 × 42, 636 = 12 × 53, and gcd(33, 42, 53) = 1.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 396, 504, 636 ஆகிய மூன்றின் பொது வகுத்தி எதுவும் முதலில் 396 மற்றும் 504-இன் மீ.பொ.வ-வான 36-ஐயும் 636-ஐயும் வகுக்க வேண்டும். சரிபார்ப்பு: 396 = 12 × 33, 504 = 12 × 42, 636 = 12 × 53; இங்கு 33, 42, 53-க்குப் பொதுக்காரணி 1 மட்டுமே.',
          '396 = 12 × 33, 504 = 12 × 42, 636 = 12 × 53',
          '396 = 12 \\times 33,\\quad 504 = 12 \\times 42,\\quad 636 = 12 \\times 53'
        )
      ],
      answer: '12',
      answerTa: '12',
      answerLatex: '\\text{HCF}(396, 504, 636) = 12',
      difficulty: { level: 'medium', basis: 'Two chained runs of Euclid’s Division Algorithm across three integers.' },
      reference: ref(42, 48, 43, 49)
    },
    {
      n: 7,
      title: { en: 'Finding missing numbers in a prime factor tree', ta: 'பகா காரணி மரத்தில் விடுபட்ட எண்களைக் காணுதல்' },
      q: {
        en: 'In the given factorisation tree (Fig. 2.3), m splits into 2 and an upper box; that box splits into 3 and n; n splits into 5 and a lower box; the lower box splits into 5 and 2. Find the numbers m and n.',
        ta: 'கொடுக்கப்பட்ட காரணி பிரித்தலில் (படம் 2.3), m என்பது 2 மற்றும் மேல் பெட்டியாகவும், அந்தப் பெட்டி 3 மற்றும் n ஆகவும், n என்பது 5 மற்றும் கீழ் பெட்டியாகவும், கீழ் பெட்டி 5 மற்றும் 2 ஆகவும் பிரிகிறது. m மற்றும் n என்ற எண்களைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Work bottom-up in the factor tree — multiply each pair of child branches to obtain their parent node until reaching n and then m.',
          'விரைவுத் தீர்வு: காரணி மரத்தில் கீழிருந்து மேல் நோக்கிச் சென்று ஒவ்வொரு கிளை இணையின் பெருக்கற்பலனைக் கணக்கிட்டு முதலில் n-ஐயும் பின்னர் m-ஐயும் காண்க.',
          'Bottom box → n → Upper box → m',
          '\\text{Lower box} \\longrightarrow n \\longrightarrow \\text{Upper box} \\longrightarrow m'
        ),
        step(
          'Find the value of the lower box and then n by multiplying the bottom branches.',
          'கீழிருந்து முதல் பெட்டியின் மதிப்பையும் அதன் மூலம் n-இன் மதிப்பையும் கணக்கிடவும்.',
          'Lower box = 5 × 2 = 10; n = 5 × 10 = 50',
          '\\begin{aligned} \\text{Value of first box from bottom} &= 5 \\times 2 = 10 \\\\ n &= 5 \\times 10 = 50 \\end{aligned}'
        ),
        step(
          'Find the value of the upper box and then m by continuing upward.',
          'மேல் நோக்கித் தொடர்ந்து இரண்டாம் பெட்டியின் மதிப்பையும் பின்னர் m-இன் மதிப்பையும் காண்க.',
          'Upper box = 3 × 50 = 150; m = 2 × 150 = 300',
          '\\begin{aligned} \\text{Value of second box from bottom} &= 3 \\times 50 = 150 \\\\ m &= 2 \\times 150 = 300 \\end{aligned}'
        ),
        step(
          'Understand Deeply — By the Fundamental Theorem of Arithmetic, multiplying all prime leaves of a factor tree reconstructs the top number uniquely: m = 2 × 3 × 5 × 5 × 2 = 2² × 3 × 5² = 300, and the subtree for n gives n = 5 × 5 × 2 = 50.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — அடிப்படை எண் கணிதத் தேற்றத்தின்படி, காரணி மரத்தின் அனைத்து பகா இலைகளின் பெருக்கற்பலன் உச்சி எண்ணைத் தனித்தன்மையுடன் தரும்: m = 2² × 3 × 5² = 300 மற்றும் n = 2 × 5² = 50.',
          'm = 2 × 3 × 5 × 5 × 2 = 2² × 3 × 5² = 300; n = 5 × 5 × 2 = 50',
          'm = 2^2 \\times 3 \\times 5^2 = 300,\\qquad n = 2 \\times 5^2 = 50'
        )
      ],
      answer: 'm = 300, n = 50',
      answerTa: 'm = 300, n = 50',
      answerLatex: 'm = 300,\\quad n = 50',
      difficulty: { level: 'easy', basis: 'Straightforward bottom-up multiplication along a prime factor tree.' },
      reference: ref(45, 51, 45, 51)
    },
    {
      n: 8,
      title: { en: 'Checking whether 6ⁿ can end with the digit 5', ta: '6ⁿ என்ற எண் 5 என்ற இலக்கத்தில் முடியுமா?' },
      q: {
        en: 'Can the number 6ⁿ, n being a natural number, end with the digit 5? Give reason for your answer.',
        ta: '6ⁿ ஆனது (n ஓர் இயல் எண்) என்ற வடிவில் அமையும் எண்கள் 5 என்ற இலக்கத்தைக் கொண்டு முடியுமா? உனது விடைக்குக் காரணம் கூறுக.'
      },
      steps: [
        step(
          'Quick Solution Plan: Prime-factorise 6ⁿ = 2ⁿ × 3ⁿ and compare its parity (and prime factors) against any number ending in the digit 5.',
          'விரைவுத் தீர்வு: 6ⁿ = 2ⁿ × 3ⁿ எனப் பகா காரணிப்படுத்தி, அதன் இரட்டைப்படைத் தன்மையை 5-இல் முடியும் எண்களின் ஒற்றைப்படைத் தன்மையுடன் ஒப்பிடுக.',
          '6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ, n ∈ N',
          '6^n = (2 \\times 3)^n = 2^n \\times 3^n,\\quad n \\in \\mathbb{N}'
        ),
        step(
          'Since n ≥ 1, 2 is always a prime factor of 6ⁿ, which means 6ⁿ is always an even number.',
          'n ≥ 1 என்பதால் 2 எப்போதும் 6ⁿ-இன் ஒரு காரணியாக இருக்கும்; எனவே 6ⁿ எப்போதும் இரட்டைப்படை எண்ணாகும்.',
          '2 | 6ⁿ for all n ∈ N ⇒ 6ⁿ is always even',
          '2 \\mid 6^n \\;\\forall n \\in \\mathbb{N} \\implies 6^n \\text{ is always even}'
        ),
        step(
          'However, any natural number whose last digit is 5 is odd (and also divisible by 5, whereas 5 does not divide 6ⁿ). Therefore, 6ⁿ can never end with the digit 5.',
          'ஆனால் 5 என்ற இலக்கத்தில் முடியும் எந்தவொரு இயல் எண்ணும் ஒற்றைப்படை எண்ணாகும் (மேலும் 5-ஆல் வகுபடும்). எனவே 6ⁿ-இன் கடைசி இலக்கம் ஒருபோதும் 5 ஆக இருக்க வாய்ப்பில்லை.',
          'Last digit 5 ⇒ odd number ≠ even number ⇒ 6ⁿ cannot end with 5',
          '6^n \\text{ is even, while numbers ending in } 5 \\text{ are odd} \\implies 6^n \\text{ cannot end with } 5'
        ),
        step(
          'Understand Deeply — By the Fundamental Theorem of Arithmetic, the unique prime factors of 6ⁿ are 2 and 3; since 5 is absent, 6ⁿ is never divisible by 5. Even better, 6¹ = 6, 6² = 36, 6³ = 216, … — every positive power of 6 always ends with the digit 6!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — அடிப்படை எண் கணிதத் தேற்றத்தின்படி 6ⁿ-இன் பகா காரணிகள் 2 மற்றும் 3 மட்டுமே; 5 இல்லாததால் 6ⁿ ஒருபோதும் 5-ஆல் வகுபடாது. மேலும் 6¹ = 6, 6² = 36, 6³ = 216, … என 6-இன் அனைத்து இயல் எண் அடுக்குகளும் எப்போதும் 6 என்ற இலக்கத்திலேயே முடியும்.',
          '6ⁿ ≡ 6 (mod 10) for all n ≥ 1',
          '6^n \\equiv 6 \\pmod{10} \\quad \\forall n \\in \\mathbb{N}'
        )
      ],
      answer: 'No, 6ⁿ cannot end with the digit 5 (6ⁿ is always even, whereas numbers ending in 5 are odd)',
      answerTa: 'இல்லை, 6ⁿ-இன் கடைசி இலக்கம் 5 என முடிய வாய்ப்பில்லை (6ⁿ எப்போதும் இரட்டைப்படை எண்; 5-இல் முடியும் எண்கள் ஒற்றைப்படை எண்கள்)',
      answerLatex: '\\text{No; } 6^n = 2^n \\times 3^n \\text{ is always even, so it cannot end with } 5',
      difficulty: { level: 'easy', basis: 'Uses prime factorisation and parity to prove impossibility.' },
      reference: ref(45, 51, 46, 52)
    },
    {
      n: 9,
      title: { en: 'Testing compositeness by factoring out a common factor', ta: 'பொதுக்காரணி எடுத்து பகு எண் என நிரூபித்தல்' },
      q: {
        en: 'Is 7 × 5 × 3 × 2 + 3 a composite number? Justify your answer.',
        ta: '7 × 5 × 3 × 2 + 3 என்பது ஒரு பகு எண்ணா? உனது விடையை நியாயப்படுத்துக.'
      },
      steps: [
        step(
          'Quick Solution Plan: Notice that 3 appears in both terms of the sum; factor out 3 to display the expression as a product of two integers greater than 1.',
          'விரைவுத் தீர்வு: கூட்டலின் இரு உறுப்புகளிலும் 3 பொதுவாக உள்ளதைக் கவனித்து, 3-ஐப் பொதுவாக எடுத்து 1-ஐ விடப் பெரிய இரு எண்களின் பெருக்கற்பலனாக எழுதுக.',
          '7 × 5 × 3 × 2 + 3 = 3 × (7 × 5 × 2 + 1)',
          '7 \\times 5 \\times 3 \\times 2 + 3 = 3 \\times (7 \\times 5 \\times 2 + 1)'
        ),
        step(
          'Simplify the bracketed expression: 7 × 5 × 2 + 1 = 70 + 1 = 71.',
          'அடைப்புக்குறிக்குள் உள்ள மதிப்பைச் சுருக்கவும்: 7 × 5 × 2 + 1 = 70 + 1 = 71.',
          '3 × (70 + 1) = 3 × 71 = 213',
          '\\begin{aligned} 7 \\times 5 \\times 3 \\times 2 + 3 &= 3 \\times (70 + 1) \\\\ &= 3 \\times 71 = 213 \\end{aligned}'
        ),
        step(
          'Since 213 = 3 × 71 has factors other than 1 and itself (specifically the two primes 3 and 71), it is a composite number.',
          '213 = 3 × 71 என்பது 1 மற்றும் தன்னையும் தவிர இரு பகா காரணிகளைப் பெற்றுள்ளதால், இது ஒரு பகு எண்ணாகும்.',
          '213 = 3 × 71 (product of two primes > 1) ⇒ Composite',
          '213 = 3 \\times 71 \\implies \\text{Composite number}'
        ),
        step(
          'Understand Deeply — Factoring out a common prime is far faster and safer than multiplying everything out and trial-dividing. Whenever an expression has the form k·M + k = k(M + 1) with k > 1 and M ≥ 1, it is automatically composite.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முழுமையாகப் பெருக்கி வகுத்துப் பார்ப்பதை விட, பொதுக்காரணியை வெளியே எடுப்பது மிக எளிது. k > 1 மற்றும் M ≥ 1 எனில் k·M + k = k(M + 1) என்பது எப்போதும் பகு எண்ணாகவே இருக்கும்.',
          'k·M + k = k(M + 1) is composite for k > 1, M ≥ 1',
          'kM + k = k(M + 1) \\quad (k > 1,\\; M \\ge 1) \\text{ is always composite}'
        )
      ],
      answer: 'Yes, it is a composite number because 7 × 5 × 3 × 2 + 3 = 3 × 71 = 213',
      answerTa: 'ஆம், இது ஒரு பகு எண்ணாகும்; ஏனெனில் 7 × 5 × 3 × 2 + 3 = 3 × 71 = 213',
      answerLatex: '\\text{Yes; } 7 \\times 5 \\times 3 \\times 2 + 3 = 3 \\times 71 = 213 \\text{ (composite)}',
      difficulty: { level: 'easy', basis: 'Direct common-factor extraction demonstrating compositeness.' },
      reference: ref(45, 51, 46, 52)
    },
    {
      n: 10,
      title: { en: 'Solving aᵇ × bᵃ = 800 by prime factorisation', ta: 'பகா காரணிப்படுத்தல் மூலம் aᵇ × bᵃ = 800 தீர்த்தல்' },
      q: {
        en: '‘a’ and ‘b’ are two positive integers such that aᵇ × bᵃ = 800. Find ‘a’ and ‘b’.',
        ta: 'aᵇ × bᵃ = 800 என்றவாறு அமையும் இரு மிகை முழுக்கள் ‘a’ மற்றும் ‘b’-ஐக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: First check whether either base is 1. Then use the number of factors of 5 in the prime factorisation to constrain the smaller base.',
          'விரைவுத் தீர்வு: முதலில் ஓர் அடிமானம் 1 எனக் கொண்டு சரிபார்க்கவும். பிறகு பகா காரணிப்படுத்தலில் உள்ள 5 என்ற காரணிகளின் எண்ணிக்கையைக் கொண்டு சிறிய அடிமானத்தைக் கண்டறிக.',
          'Check the case where a base is 1, then factorise 800.',
          'a^b \\times b^a = 800'
        ),
        step(
          'Factorise 800 completely into prime powers: 800 = 8 × 100 = 2³ × (2² × 5²) = 2⁵ × 5².',
          '800-ஐ முழுமையாகப் பகா எண்களின் அடுக்குகளாகப் பிரிக்கவும்: 800 = 2 × 2 × 2 × 2 × 2 × 5 × 5 = 2⁵ × 5².',
          '800 = 2 × 2 × 2 × 2 × 2 × 5 × 5 = 2⁵ × 5²',
          '800 = 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 5 \\times 5 = 2^5 \\times 5^2'
        ),
        step(
          'The equation is unchanged when a and b are exchanged, so first take a ≤ b. If a = 1, the equation becomes b = 800. If a ≥ 3, both exponents are at least 3. One base must have a factor of 5, which would give at least three factors of 5 in the product. As 800 has exactly two, the only remaining possibility is a = 2.',
          'a மற்றும் b-ஐ மாற்றினாலும் சமன்பாடு மாறாது; முதலில் a ≤ b எனக் கொள்க. a = 1 எனில் b = 800. a ≥ 3 எனில் இரண்டு அடுக்குகளும் குறைந்தது 3. ஓர் அடிமானம் 5-இன் மடங்கு என்பதால் பெருக்கற்பலனில் குறைந்தது மூன்று 5 காரணிகள் வரும். 800-இல் இரண்டு 5 காரணிகள் மட்டுமே உள்ளதால் எஞ்சிய வாய்ப்பு a = 2.',
          'a = 1 ⇒ b = 800. If a ≥ 3 and a ≤ b, then 5³ divides aᵇ × bᵃ, but 5³ does not divide 800.',
          '\\begin{aligned}a=1&\\implies b=800\\\\ 3\\le a\\le b&\\implies 5^3\\mid a^b b^a,\\quad 5^3\\nmid 800\\end{aligned}'
        ),
        step(
          'Understand Deeply — If a = 2, the factor b² must supply the factors of 5, so b is a multiple of 5. The factor 2ᵇ gives b ≤ 5, since there are only five factors of 2 in 800. Hence b = 5. Both ordered pairs and their reversals satisfy the original equation. The textbook lists the solutions with both bases greater than 1.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — a = 2 எனில் b²-இலிருந்தே 5 காரணிகள் வர வேண்டும். எனவே b என்பது 5-இன் மடங்கு. 800-இல் ஐந்து 2 காரணிகள் மட்டுமே உள்ளதால் 2ᵇ என்ற காரணி வழியாக b ≤ 5 எனக் கிடைக்கிறது. எனவே b = 5. இரு வரிசைச் சோடிகளும் அவற்றின் தலைகீழ் வரிசைகளும் சமன்பாட்டைப் பூர்த்தி செய்கின்றன. இரு அடிமானங்களும் 1-ஐ விடப் பெரிய தீர்வுகளைப் பாடநூல் தருகிறது.',
          '2⁵ × 5² = 800 and 1⁸⁰⁰ × 800¹ = 800',
          '2^5\\times5^2=800,\\qquad1^{800}\\times800^1=800'
        )
      ],
      answer: '(a, b) = (1, 800), (800, 1), (2, 5), or (5, 2)',
      answerTa: '(a, b) = (1, 800), (800, 1), (2, 5) அல்லது (5, 2)',
      answerLatex: '\\begin{aligned}(a,b)\\in\\{&(1,800),(800,1),\\\\ &(2,5),(5,2)\\}\\end{aligned}',
      difficulty: { level: 'easy', basis: 'Direct prime factorisation of 800 with symmetric exponent matching.' },
      reference: ref(45, 51, 46, 52)
    },
    {
      n: 11,
      title: { en: 'Finding remainders modulo 7 using congruence', ta: 'மட்டு ஒருங்கிசைவு மூலம் 7-ஆல் வகுக்கும்போது கிடைக்கும் மீதி' },
      q: {
        en: 'Find the remainders when 70004 and 778 are divided by 7.',
        ta: '70004 மற்றும் 778 ஆகிய எண்களை 7-ஆல் வகுக்கக் கிடைக்கும் மீதியைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Split each number into an obvious multiple of 7 plus a small leftover, then apply modular addition (mod 7).',
          'விரைவுத் தீர்வு: ஒவ்வொரு எண்ணையும் எளிதில் தெரியும் 7-இன் மடங்கு மற்றும் சிறிய மீதி எனப் பிரித்து மட்டு 7 கூட்டலைப் பயன்படுத்துக.',
          'Write n = 7k + r ⇒ n ≡ r (mod 7)',
          'n = 7k + r \\implies n \\equiv r \\pmod{7}'
        ),
        step(
          'For 70004: since 70000 = 7 × 10000 is divisible by 7, add 4 to both sides modulo 7.',
          '70004-க்கு: 70000 என்பது 7-ஆல் வகுபடும் என்பதால் இருபுறமும் 4 கூட்டவும்.',
          '70000 ≡ 0 (mod 7) ⇒ 70000 + 4 ≡ 0 + 4 (mod 7) ⇒ 70004 ≡ 4 (mod 7)',
          '\\begin{aligned} 70000 &\\equiv 0 \\pmod{7} \\\\ 70000 + 4 &\\equiv 0 + 4 \\pmod{7} \\\\ 70004 &\\equiv 4 \\pmod{7} \\end{aligned}'
        ),
        step(
          'For 778: since 777 = 7 × 111 is divisible by 7, add 1 to both sides modulo 7.',
          '778-க்கு: 777 என்பது 7-ஆல் வகுபடும் என்பதால் இருபுறமும் 1 கூட்டவும்.',
          '777 ≡ 0 (mod 7) ⇒ 777 + 1 ≡ 0 + 1 (mod 7) ⇒ 778 ≡ 1 (mod 7)',
          '\\begin{aligned} 777 &\\equiv 0 \\pmod{7} \\\\ 777 + 1 &\\equiv 0 + 1 \\pmod{7} \\\\ 778 &\\equiv 1 \\pmod{7} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Congruence preserves addition: if a ≡ b (mod m), then a + c ≡ b + c (mod m). Peeling off obvious multiples of the modulus lets you find remainders mentally without long division.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மட்டு ஒருங்கிசைவு கூட்டலைப் பாதுகாக்கும்: a ≡ b (மட்டு m) எனில் a + c ≡ b + c (மட்டு m). வகுக்கும் எண்ணின் எளிய மடங்குகளைப் பிரித்தெடுப்பதன் மூலம் நீள் வகுத்தல் இன்றியே மீதியைக் காணலாம்.',
          'Remainders: 4 (for 70004) and 1 (for 778)',
          '70004 \\equiv 4 \\pmod{7},\\qquad 778 \\equiv 1 \\pmod{7}'
        )
      ],
      answer: 'Remainder for 70004 is 4; remainder for 778 is 1',
      answerTa: '70004-ஐ 7-ஆல் வகுக்கக் கிடைக்கும் மீதி 4; 778-ஐ 7-ஆல் வகுக்கக் கிடைக்கும் மீதி 1',
      answerLatex: '70004 \\equiv 4 \\pmod{7},\\quad 778 \\equiv 1 \\pmod{7}',
      difficulty: { level: 'easy', basis: 'Basic additive property of modular congruence mod 7.' },
      reference: ref(49, 55, 49, 55)
    },
    {
      n: 12,
      title: { en: 'Determining possible moduli d in 15 ≡ 3 (mod d)', ta: '15 ≡ 3 (மட்டு d) எனில் d-யின் மதிப்புகளைத் தீர்மானித்தல்' },
      q: {
        en: 'Determine the value of d such that 15 ≡ 3 (mod d).',
        ta: '15 ≡ 3 (மட்டு d) என்றவாறு அமையும் d-யின் மதிப்பைத் தீர்மானிக்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Rewrite the congruence 15 ≡ 3 (mod d) as a divisibility statement d | (15 − 3), list all positive divisors of 12, and select those strictly greater than the remainder 3.',
          'விரைவுத் தீர்வு: 15 ≡ 3 (மட்டு d) என்பதை d ஆனது (15 − 3)-ஐ வகுக்கும் என மாற்றி, 12-இன் வகுத்திகளைப் பட்டியலிட்டு மீதி 3-ஐ விடப் பெரிய மதிப்புகளைத் தேர்ந்தெடுக்கவும்.',
          '15 ≡ 3 (mod d) ⇒ 15 − 3 = kd ⇒ 12 = kd',
          '15 \\equiv 3 \\pmod{d} \\implies 15 - 3 = kd \\implies 12 = kd \\quad (k \\in \\mathbb{Z})'
        ),
        step(
          'Since 12 = kd, d must be a positive divisor of 12. List all positive divisors of 12.',
          '12 = kd என்பதால் d ஆனது 12-இன் வகுத்தியாக இருக்க வேண்டும். 12-இன் அனைத்து மிகை வகுத்திகளையும் எழுதுக.',
          'Divisors of 12: 1, 2, 3, 4, 6, 12',
          '\\text{Divisors of } 12 = \\{1,\\; 2,\\; 3,\\; 4,\\; 6,\\; 12\\}'
        ),
        step(
          'Because 3 is treated as the remainder on dividing 15 by d, the divisor d must be strictly greater than 3 (d > 3). Thus the possible values of d are 4, 6, and 12.',
          'மீதி 3 என வந்துள்ளதால் வகுக்கும் எண் d ஆனது 3-ஐ விட அதிகமாக (d > 3) இருக்க வேண்டும். எனவே d-க்குச் சாத்தியமான மதிப்புகள் 4, 6, 12 ஆகும்.',
          'd > 3 and d | 12 ⇒ d = 4, 6, 12',
          'd > 3 \\;\\text{ and }\\; d \\mid 12 \\implies d \\in \\{4,\\; 6,\\; 12\\}'
        ),
        step(
          'Understand Deeply — Notice the distinction between general congruence and remainder form: in abstract number theory 15 ≡ 3 (mod d) holds for all divisors of 12 (even d = 1, 2, 3, since 15 − 3 = 12), whereas the TN textbook interprets 3 as the canonical Euclidean remainder (0 ≤ 3 < d), restricting d to 4, 6, and 12.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொது ஒருங்கிசைவில் 12-இன் எந்த வகுத்தியும் 15 − 3-ஐ வகுக்கும்; ஆனால் பாடநூலில் 3 என்பது வகுத்தலின் மீதியாகக் கருதப்படுவதால் 0 ≤ 3 < d என்ற நிபந்தனையால் d = 4, 6, 12 மட்டுமே தேர்ந்தெடுக்கப்படுகிறது.',
          'Check: 15 = 4×3 + 3 = 6×2 + 3 = 12×1 + 3',
          '15 = 4 \\times 3 + 3 = 6 \\times 2 + 3 = 12 \\times 1 + 3'
        )
      ],
      answer: 'd = 1, 2, 3, 4, 6, or 12. If 3 is required as the remainder, d = 4, 6, or 12.',
      answerTa: 'd = 1, 2, 3, 4, 6 அல்லது 12. மீதி 3 என வேண்டுமெனில் d = 4, 6 அல்லது 12.',
      answerLatex: '\\begin{aligned}d&\\in\\{1,2,3,4,6,12\\}\\\\ d&\\in\\{4,6,12\\}\\quad\\text{if the remainder is 3}.\\end{aligned}',
      difficulty: { level: 'easy', basis: 'Converts congruence to divisibility and filters divisors exceeding the remainder.' },
      reference: ref(49, 55, 50, 56)
    },
    {
      n: 13,
      title: { en: 'Least positive x in linear congruences', ta: 'மட்டு ஒருங்கிசைவில் குறைந்தபட்ச மிகை x-ஐக் காணுதல்' },
      q: {
        en: 'Find the least positive value of x such that (i) 67 + x ≡ 1 (mod 4)  (ii) 98 ≡ (x + 4) (mod 5).',
        ta: 'பின்வருவனவற்றிற்குப் பொருந்தக்கூடிய குறைந்தபட்ச மிகை x-ஐக் காண்க: (i) 67 + x ≡ 1 (மட்டு 4)  (ii) 98 ≡ (x + 4) (மட்டு 5).'
      },
      steps: [
        step(
          'Quick Solution Plan: Rewrite each congruence a ≡ b (mod m) as a − b = mn, then pick the smallest positive integer x that makes the expression a multiple of m.',
          'விரைவுத் தீர்வு: ஒவ்வொரு ஒருங்கிசைவையும் a − b = mn என்ற வடிவில் மாற்றி, அதனை m-இன் மடங்காக மாற்றும் மிகச்சிறிய மிகை முழு x-ஐக் காண்க.',
          'a ≡ b (mod m) ⇔ a − b = mn  (n ∈ Z)',
          'a \\equiv b \\pmod{m} \\iff a - b = mn \\quad (n \\in \\mathbb{Z})'
        ),
        step(
          'For (i) 67 + x ≡ 1 (mod 4): subtract 1 to get 66 + x = 4n. The nearest multiple of 4 greater than 66 is 68, so the least positive x is 68 − 66 = 2.',
          '(i) 67 + x ≡ 1 (மட்டு 4): 67 + x − 1 = 4n ⇒ 66 + x = 4n. 66-ஐ விட அதிகமான 4-இன் மிக அருகிலுள்ள மடங்கு 68 என்பதால், x-இன் குறைந்தபட்ச மிகை மதிப்பு 2 ஆகும்.',
          '66 + x = 4n; nearest multiple > 66 is 68 ⇒ x = 68 − 66 = 2',
          '\\begin{aligned} 67 + x - 1 &= 4n \\implies 66 + x = 4n \\\\ 66 + 2 &= 68 = 4 \\times 17 \\implies x = 2 \\end{aligned}'
        ),
        step(
          'For (ii) 98 ≡ x + 4 (mod 5): rewrite as 98 − (x + 4) = 5n ⇒ 94 − x = 5n. The nearest multiple of 5 less than 94 is 90, so the least positive x is 94 − 90 = 4.',
          '(ii) 98 ≡ x + 4 (மட்டு 5): 98 − (x + 4) = 5n ⇒ 94 − x = 5n. 94-ஐ விடக் குறைவான 5-இன் மிக அருகிலுள்ள மடங்கு 90 என்பதால், x-இன் குறைந்தபட்ச மிகை மதிப்பு 4 ஆகும்.',
          '94 − x = 5n; nearest multiple < 94 is 90 ⇒ x = 94 − 90 = 4',
          '\\begin{aligned} 98 - (x + 4) &= 5n \\implies 94 - x = 5n \\\\ 94 - 4 &= 90 = 5 \\times 18 \\implies x = 4 \\end{aligned}'
        ),
        step(
          'Understand Deeply — A linear congruence has infinitely many integer solutions spaced by the modulus (here x = 2, 6, 10, … for (i) and x = 4, 9, 14, … for (ii)); asking for the "least positive" value picks the unique smallest member of that arithmetic progression.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மட்டு ஒருங்கிசைவுச் சமன்பாடுகளுக்கு எண்ணற்ற தீர்வுகள் உண்டு (இங்கு (i)-க்கு 2, 6, 10, … மற்றும் (ii)-க்கு 4, 9, 14, …). "குறைந்தபட்ச மிகை x" என்பது அந்தத் தொடரில் உள்ள மிகச்சிறிய மிகை முழுவைத் தேர்ந்தெடுக்கிறது.',
          '(i) x ≡ 2 (mod 4) ⇒ min positive x = 2; (ii) x ≡ 4 (mod 5) ⇒ min positive x = 4',
          '\\text{(i) } x \\equiv 2 \\pmod{4} \\implies x_{\\min} = 2;\\quad \\text{(ii) } x \\equiv 4 \\pmod{5} \\implies x_{\\min} = 4'
        )
      ],
      answer: '(i) x = 2; (ii) x = 4',
      answerTa: '(i) x = 2; (ii) x = 4',
      answerLatex: '\\text{(i) } x = 2;\\qquad \\text{(ii) } x = 4',
      difficulty: { level: 'easy', basis: 'Simple one-variable linear congruences solved by nearest multiples.' },
      reference: ref(49, 55, 50, 56)
    },
    {
      n: 14,
      title: { en: 'Solving the linear congruence 8x ≡ 1 (mod 11)', ta: '8x ≡ 1 (மட்டு 11) என்ற ஒருங்கிசைவைத் தீர்த்தல்' },
      q: {
        en: 'Solve 8x ≡ 1 (mod 11).',
        ta: 'தீர்க்க: 8x ≡ 1 (மட்டு 11).'
      },
      steps: [
        step(
          'Quick Solution Plan: Rewrite 8x ≡ 1 (mod 11) as 8x − 1 = 11k, isolate x = (11k + 1)/8, and find integers k for which 11k + 1 is divisible by 8.',
          'விரைவுத் தீர்வு: 8x ≡ 1 (மட்டு 11) என்பதை 8x − 1 = 11k என எழுதி x = (11k + 1)/8 எனப் பிரித்து, 11k + 1 என்பது 8-ஆல் வகுபடும் k மதிப்புகளைக் காண்க.',
          '8x − 1 = 11k ⇒ x = (11k + 1) / 8,  k ∈ Z',
          '8x - 1 = 11k \\implies x = \\dfrac{11k + 1}{8},\\quad k \\in \\mathbb{Z}'
        ),
        step(
          'Test small non-negative integers k = 0, 1, 2, 3, 4, 5: for k = 5, 11(5) + 1 = 56, which is divisible by 8. Subsequent valid k values increase by 8: k = 5, 13, 21, 29, …',
          'k = 0, 1, 2, 3, 4, 5 எனச் சோதிக்க, k = 5 எனில் 11(5) + 1 = 56 என்பது 8-ஆல் வகுபடுகிறது. அடுத்து 8 கூட்டிக் கொண்டே செல்ல k = 5, 13, 21, 29, … கிடைக்கும்.',
          'k = 5 ⇒ x = (11×5 + 1)/8 = 56/8 = 7; k = 13 ⇒ x = (11×13 + 1)/8 = 144/8 = 18',
          '\\begin{aligned} k = 5 &\\implies x = \\dfrac{11 \\times 5 + 1}{8} = \\dfrac{56}{8} = 7 \\\\ k = 13 &\\implies x = \\dfrac{11 \\times 13 + 1}{8} = \\dfrac{144}{8} = 18 \\end{aligned}'
        ),
        step(
          'Since each step of +8 in k increases x by 11, the positive integer solutions form the arithmetic progression 7, 18, 29, 40, … (equivalently x ≡ 7 (mod 11)).',
          'k மதிப்பு 8 அதிகரிக்கும்போது x மதிப்பு 11 அதிகரிப்பதால், தீர்வுகள் 7, 18, 29, 40, … (அதாவது x ≡ 7 (மட்டு 11)) ஆகும்.',
          'x = 7, 18, 29, 40, …  (i.e. x ≡ 7 (mod 11))',
          'x = 7,\\; 18,\\; 29,\\; 40,\\; \\dots \\quad \\bigl(x \\equiv 7 \\pmod{11}\\bigr)'
        ),
        step(
          'Understand Deeply — Because gcd(8, 11) = 1, 8 has a unique multiplicative inverse modulo 11, namely 7 (since 8 × 7 = 56 = 5 × 11 + 1 ≡ 1 (mod 11)). Adding any multiple of 11 to 7 produces another solution.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மீ.பொ.வ(8, 11) = 1 என்பதால், மட்டு 11-இல் 8-க்குத் தனித்த பெருக்கல் நேர்மாறு 7 உள்ளது (8 × 7 = 56 ≡ 1 (மட்டு 11)). 7-உடன் 11-இன் எந்த மடங்கைக் கூட்டினாலும் அதுவும் தீர்வாகும்.',
          'Check: 8 × 7 = 56 ≡ 1 (mod 11); 8 × 18 = 144 = 13×11 + 1 ≡ 1 (mod 11)',
          '8 \\times 7 = 56 \\equiv 1 \\pmod{11},\\qquad 8 \\times 18 = 144 \\equiv 1 \\pmod{11}'
        )
      ],
      answer: 'x = 7, 18, 29, 40, … (i.e., x ≡ 7 (mod 11))',
      answerTa: 'x = 7, 18, 29, 40, … (அதாவது x ≡ 7 (மட்டு 11))',
      answerLatex: 'x = 7,\\; 18,\\; 29,\\; 40,\\; \\dots',
      difficulty: { level: 'medium', basis: 'Requires finding a modular multiplicative inverse / Diophantine integer parameter k.' },
      reference: ref(50, 56, 50, 56)
    },
    {
      n: 15,
      title: { en: 'Modular exponentiation of 10⁴ modulo 19', ta: '10⁴-ஐ மட்டு 19-இல் சுருக்குதல்' },
      q: {
        en: 'Compute x, such that 10⁴ ≡ x (mod 19).',
        ta: '10⁴ ≡ x (மட்டு 19) என்றவாறு அமையும் x மதிப்பைக் கணக்கிடுக.'
      },
      steps: [
        step(
          'Quick Solution Plan: Reduce 10² = 100 modulo 19 first, then square the smaller remainder and reduce modulo 19 again.',
          'விரைவுத் தீர்வு: முதலில் 10² = 100-ஐ மட்டு 19-இல் சுருக்கி, கிடைக்கும் சிறிய மீதியை வர்க்கப்படுத்தி மீண்டும் மட்டு 19-இல் சுருக்குக.',
          '10⁴ = (10²)²; reduce 10² mod 19 first',
          '10^4 = (10^2)^2'
        ),
        step(
          'Since 100 = 19 × 5 + 5, we have 10² ≡ 5 (mod 19).',
          '100 = 19 × 5 + 5 என்பதால் 10² ≡ 5 (மட்டு 19) ஆகும்.',
          '10² = 100 ≡ 5 (mod 19)',
          '10^2 = 100 \\equiv 5 \\pmod{19}'
        ),
        step(
          'Square both sides modulo 19 and reduce 25 = 19 × 1 + 6 modulo 19 to get x = 6.',
          'இருபுறமும் வர்க்கப்படுத்தி 25 = 19 × 1 + 6 என்பதால் மட்டு 19-இல் சுருக்க x = 6 கிடைக்கும்.',
          '10⁴ = (10²)² ≡ 5² = 25 ≡ 6 (mod 19) ⇒ x = 6',
          '\\begin{aligned} 10^4 &= (10^2)^2 \\equiv 5^2 \\pmod{19} \\\\ 10^4 &\\equiv 25 \\pmod{19} \\\\ 10^4 &\\equiv 6 \\pmod{19} \\implies x = 6 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Repeated squaring with modular reduction keeps intermediate numbers tiny (5² = 25 instead of 10000). Check directly: 10000 = 19 × 526 + 6, confirming x = 6.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு படியிலும் மட்டு சுருக்கம் செய்வதால் பெரிய எண்களை (10000) வகுக்காமல் சிறிய எண்களிலேயே (5² = 25) விரைவாக விடை காணலாம். நேரடிச் சரிபார்ப்பு: 10000 = 19 × 526 + 6.',
          'Check: 10000 = 19 × 526 + 6 ⇒ 10⁴ ≡ 6 (mod 19)',
          '10000 = 19 \\times 526 + 6 \\implies 10^4 \\equiv 6 \\pmod{19}'
        )
      ],
      answer: 'x = 6',
      answerTa: 'x = 6',
      answerLatex: 'x = 6',
      difficulty: { level: 'easy', basis: 'Two-step modular squaring avoiding direct division of 10000.' },
      reference: ref(50, 56, 51, 57)
    },
    {
      n: 16,
      title: { en: 'Congruence with no integer solutions', ta: 'முழு எண் தீர்வு இல்லாத மட்டு ஒருங்கிசைவு' },
      q: {
        en: 'Find the number of integer solutions of 3x ≡ 1 (mod 15).',
        ta: '3x ≡ 1 (மட்டு 15) என்ற சமன்பாட்டிற்கு எத்தனை முழு எண் தீர்வுகள் உள்ளன எனக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Rewrite 3x ≡ 1 (mod 15) as 3x − 1 = 15k, solve for x, and inspect whether the right-hand side can ever be an integer.',
          'விரைவுத் தீர்வு: 3x ≡ 1 (மட்டு 15) என்பதை 3x − 1 = 15k என எழுதி x-ஐத் தனிமைப்படுத்தி, வலதுபுறம் ஒரு முழு எண்ணாக இருக்க முடியுமா எனச் சோதிக்கவும்.',
          '3x ≡ 1 (mod 15) ⇒ 3x − 1 = 15k  (k ∈ Z)',
          '3x \\equiv 1 \\pmod{15} \\implies 3x - 1 = 15k \\quad (k \\in \\mathbb{Z})'
        ),
        step(
          'Isolate x by adding 1 and dividing both sides by 3.',
          'இருபுறமும் 1 கூட்டி 3-ஆல் வகுத்து x-ஐத் தனிமைப்படுத்தவும்.',
          '3x = 15k + 1 ⇒ x = (15k + 1)/3 = 5k + 1/3',
          '\\begin{aligned} 3x &= 15k + 1 \\\\ x &= \\dfrac{15k + 1}{3} = 5k + \\dfrac{1}{3} \\end{aligned}'
        ),
        step(
          'Since k is an integer, 5k is always an integer, so 5k + 1/3 can never be an integer. Hence there are 0 (no) integer solutions.',
          'k ஒரு முழு என்பதால் 5k எப்போதும் முழு எண்ணாகும்; ஆகவே 5k + 1/3 ஒருபோதும் முழு எண்ணாக இருக்க முடியாது. எனவே முழு எண் தீர்வுகள் இல்லை (0 தீர்வுகள்).',
          '5k ∈ Z ⇒ 5k + 1/3 ∉ Z ⇒ No integer solution (0 solutions)',
          '5k \\in \\mathbb{Z} \\implies 5k + \\dfrac{1}{3} \\notin \\mathbb{Z} \\implies \\text{No integer solution } (0)'
        ),
        step(
          'Understand Deeply — In general, the linear congruence ax ≡ b (mod m) has an integer solution if and only if gcd(a, m) divides b. Here gcd(3, 15) = 3, and 3 does not divide 1, so no solution can exist.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொதுவாக ax ≡ b (மட்டு m) என்பதற்கு முழு எண் தீர்வு இருக்க வேண்டுமெனில் மீ.பொ.வ(a, m) ஆனது b-ஐ வகுக்க வேண்டும். இங்கு மீ.பொ.வ(3, 15) = 3 என்பது 1-ஐ வகுக்காததால் தீர்வு இல்லை.',
          'gcd(3, 15) = 3 and 3 ∤ 1 ⇒ 0 integer solutions',
          '\\gcd(3, 15) = 3 \\;\\text{ and }\\; 3 \\nmid 1 \\implies 0 \\text{ integer solutions}'
        )
      ],
      answer: 'No integer solution (0 solutions)',
      answerTa: 'முழு எண் தீர்வு இல்லை (0 தீர்வுகள்)',
      answerLatex: '\\text{No integer solution } (0)',
      difficulty: { level: 'easy', basis: 'Shows insolvability directly via fractional contradiction and gcd condition.' },
      reference: ref(50, 56, 51, 57)
    },
    {
      n: 17,
      title: { en: 'Train arrival time using modulo 24 arithmetic', ta: 'மட்டு 24 கணக்கீட்டில் இரயில் சென்றடையும் நேரம்' },
      q: {
        en: 'A man starts his journey from Chennai to Delhi by train. He starts at 22.30 hours on Wednesday. If it takes 32 hours of travelling time and assuming that the train is not late, when will he reach Delhi?',
        ta: 'ஒருவர் சென்னையிலிருந்து டெல்லிக்குச் செல்ல இரயிலில் புறப்படுகிறார். அவர் தனது பயணத்தை புதன்கிழமை 22.30 மணிக்குத் தொடங்குகிறார். எந்தவிதத் தாமதமுமின்றி இரயில் செல்வதாகக் கொண்டால் மொத்தப் பயண நேரம் 32 மணி நேரம் ஆகும். அவர் எப்பொழுது டெல்லியைச் சென்றடைவார்?'
      },
      steps: [
        step(
          'Quick Solution Plan: Use modulo 24 arithmetic for the 24-hour clock — add 32 hours to 22.30, count the number of complete 24-hour days elapsed, and read off the remaining clock time.',
          'விரைவுத் தீர்வு: 24 மணி நேரக் கடிகாரத்திற்கு மட்டு 24 கணக்கீட்டைப் பயன்படுத்தி 22.30 உடன் 32 மணி நேரத்தைக் கூட்டி, கடந்த முழு நாள்களையும் மீதமுள்ள கடிகார நேரத்தையும் காண்க.',
          'Starting time = 22.30 (Wednesday); Travel time = 32 hours; Modulus = 24',
          '\\text{Start} = 22.30 \\text{ (Wed)},\\quad \\Delta t = 32\\text{ h},\\quad \\text{mod } 24'
        ),
        step(
          'Add 32 hours to 22.30 hours to get 54.30 hours, then reduce modulo 24: since 54.30 = 2 × 24 + 6.30, two full days pass and the clock shows 6.30 hours.',
          '22.30 மணியுடன் 32 மணி நேரத்தைக் கூட்ட 54.30 மணி கிடைக்கும். 54.30 = 2 × 24 + 6.30 என்பதால் 2 முழு நாள்கள் கடந்து கடிகாரம் 6.30 மணியைக் காட்டும்.',
          '22.30 + 32 = 54.30 = 2 × 24 + 6.30 ≡ 6.30 (mod 24)',
          '\\begin{aligned} 22.30 + 32 &\\equiv 54.30 \\pmod{24} \\\\ 54.30 &= 2 \\times 24 + 6.30 \\equiv 6.30 \\pmod{24} \\end{aligned}'
        ),
        step(
          'Advance the weekday by 2 days from Wednesday: Wednesday + 1 day = Thursday, Wednesday + 2 days = Friday. Therefore, he reaches Delhi on Friday at 6.30 hours.',
          'புதன்கிழமையிலிருந்து 2 நாள்கள் முன்னே செல்ல: புதன் + 1 நாள் = வியாழன், புதன் + 2 நாள்கள் = வெள்ளி. எனவே அவர் வெள்ளிக்கிழமை காலை 6.30 மணிக்கு டெல்லி சென்றடைவார்.',
          'Wednesday + 2 days = Friday; Arrival = Friday at 6.30 hours',
          '\\text{Wednesday} + 2\\text{ days} = \\text{Friday at } 6.30\\text{ hours}'
        ),
        step(
          'Understand Deeply — Notice why it is 2 calendar days forward even though 32 hours is only 1 day and 8 hours: starting at 22.30 means crossing midnight after just 1.5 hours (into Thursday), then crossing midnight a second time 24 hours later (into Friday). The quotient of 54.30 ÷ 24 automatically counts midnight crossings!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பயண நேரம் 32 மணி நேரம் (1 நாள் 8 மணி) மட்டுமே என்றாலும், 22.30-க்குத் தொடங்குவதால் 1.5 மணி நேரத்தில் முதல் நள்ளிரவும் (வியாழன்), அடுத்து 24 மணி நேரத்தில் இரண்டாம் நள்ளிரவும் (வெள்ளி) கடக்கப்படுகின்றன. 54.30 ÷ 24-இன் ஈவு 2 இதனைத் துல்லியமாகக் கணக்கிடுகிறது.',
          '22.30 Wed + 24 h = 22.30 Thu; + 8 h = 6.30 Fri',
          '\\text{Wed } 22.30 \\xrightarrow{+24\\text{ h}} \\text{Thu } 22.30 \\xrightarrow{+8\\text{ h}} \\text{Fri } 6.30'
        )
      ],
      answer: 'Friday at 6.30 hours',
      answerTa: 'வெள்ளிக்கிழமை காலை 6.30 மணி',
      answerLatex: '\\text{Friday at } 6.30\\text{ hours}',
      difficulty: { level: 'easy', basis: 'Real-life clock arithmetic modulo 24 with day-rollover tracking.' },
      reference: ref(50, 56, 51, 57)
    },
    {
      n: 18,
      title: { en: 'Finding a past weekday using modulo 7 arithmetic', ta: 'மட்டு 7 கணக்கீட்டில் கடந்த கிழமையைக் காணுதல்' },
      q: {
        en: 'Kala and Vani are friends. Kala says, “Today is my birthday” and she asks Vani, “When will you celebrate your birthday?” Vani replies, “Today is Monday and I celebrated my birthday 75 days ago”. Find the day when Vani celebrated her birthday.',
        ta: 'கலா மற்றும் வாணி இருவரும் நண்பர்கள். “இன்று எனது பிறந்தநாள்” எனக் கலா கூறினாள். வாணியிடம், “உனது பிறந்தநாளை எப்போது நீ கொண்டாடினாய்?” எனக் கேட்டாள். அதற்கு வாணி, “இன்று திங்கள்கிழமை, நான் என்னுடைய பிறந்தநாளை 75 நாள்களுக்கு முன் கொண்டாடினேன்” எனப் பதிலளித்தாள். வாணியின் பிறந்தநாள் எந்தக் கிழமையில் வந்திருக்கும் எனக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Assign 0, 1, 2, 3, 4, 5, 6 to Sunday through Saturday respectively, subtract 75 from Monday’s code (1), and find its least non-negative residue modulo 7.',
          'விரைவுத் தீர்வு: ஞாயிறு முதல் சனி வரை 0, 1, 2, 3, 4, 5, 6 என எண்கள் கொடுத்து, திங்கள்கிழமையின் எண் 1-இலிருந்து 75-ஐக் கழித்து மட்டு 7-இல் குறையற்ற மீதியைக் காண்க.',
          'Sun = 0, Mon = 1, Tue = 2, Wed = 3, Thu = 4, Fri = 5, Sat = 6',
          '\\text{Sun}=0,\\; \\text{Mon}=1,\\; \\text{Tue}=2,\\; \\text{Wed}=3,\\; \\text{Thu}=4,\\; \\text{Fri}=5,\\; \\text{Sat}=6'
        ),
        step(
          'Compute 1 − 75 = −74 and reduce −74 modulo 7: since −74 = 7(−11) + 3 (equivalently −74 ≡ −4 ≡ 7 − 4 = 3 (mod 7)), the residue is 3.',
          '1 − 75 = −74 என்பதை மட்டு 7-இல் சுருக்கவும்: −74 ≡ −4 ≡ 7 − 4 ≡ 3 (மட்டு 7) ஆகும்.',
          '1 − 75 = −74 ≡ −4 ≡ 7 − 4 ≡ 3 (mod 7)',
          '\\begin{aligned} 1 - 75 &= -74 \\\\ -74 &\\equiv -4 \\pmod{7} \\\\ &\\equiv 7 - 4 \\equiv 3 \\pmod{7} \\end{aligned}'
        ),
        step(
          'Match the residue 3 to our weekday table: 3 corresponds to Wednesday. Therefore, Vani celebrated her birthday on Wednesday.',
          'மீதி 3-க்கு உரிய கிழமை புதன்கிழமை ஆகும். எனவே வாணியின் பிறந்தநாள் புதன்கிழமையில் வந்திருக்கும்.',
          'Code 3 ⇒ Wednesday',
          '1 - 75 \\equiv 3 \\pmod{7} \\implies \\text{Wednesday}'
        ),
        step(
          'Understand Deeply — Alternatively, 75 = 10 × 7 + 5, meaning 10 complete weeks plus 5 extra days ago. Going back 10 weeks returns to Monday, and going back 5 more days from Monday (Sun, Sat, Fri, Thu, Wed) lands cleanly on Wednesday.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மாற்று முறையாக 75 = 10 × 7 + 5, அதாவது 10 முழு வாரங்களும் 5 நாள்களும் முன்பு. 10 வாரம் முன்பு மீண்டும் திங்கள்; அதிலிருந்து 5 நாள்கள் பின்னோக்கி எண்ணினால் (ஞாயிறு, சனி, வெள்ளி, வியாழன், புதன்) புதன்கிழமை கிடைக்கும்.',
          '75 = 10 × 7 + 5; Monday − 5 days = Wednesday',
          '75 = 10 \\times 7 + 5 \\implies \\text{Monday} - 5\\text{ days} = \\text{Wednesday}'
        )
      ],
      answer: 'Wednesday',
      answerTa: 'புதன்கிழமை',
      answerLatex: '\\text{Wednesday}',
      difficulty: { level: 'easy', basis: 'Calendar application of negative modular reduction modulo 7.' },
      reference: ref(51, 57, 51, 57)
    },
    {
      n: 19,
      title: { en: 'Finding the next three terms of given sequences', ta: 'தொடர்வரிசைகளின் அடுத்த மூன்று உறுப்புகளைக் காணுதல்' },
      q: {
        en: 'Find the next three terms of the sequences: (i) 1/2, 1/6, 1/10, 1/14, …  (ii) 5, 2, −1, −4, …  (iii) 1, 0.1, 0.01, …',
        ta: 'பின்வரும் தொடர்வரிசைகளின் அடுத்த மூன்று உறுப்புகளைக் காண்க: (i) 1/2, 1/6, 1/10, 1/14, …  (ii) 5, 2, −1, −4, …  (iii) 1, 0.1, 0.01, …'
      },
      steps: [
        step(
          'Quick Solution Plan: Identify the step-to-step pattern in each sequence (constant denominator increment, constant subtraction, or constant division by 10) and apply it three times.',
          'விரைவுத் தீர்வு: ஒவ்வொரு தொடர்வரிசையிலும் அடுத்தடுத்த உறுப்புகளுக்கு இடையிலான அமைப்பைக் கண்டறிந்து (பகுதியில் +4, உறுப்பில் −3, அல்லது 10-ஆல் வகுத்தல்) அதனை மூன்று முறை தொடர்க.',
          '(i) Denominator +4;  (ii) Term −3;  (iii) Term ÷ 10',
          '\\text{(i) denominator } +4;\\quad \\text{(ii) term } -3;\\quad \\text{(iii) term } \\div 10'
        ),
        step(
          'For (i) 1/2, 1/6, 1/10, 1/14, …: the numerator stays 1 while each denominator increases by 4, giving a₅ = 1/18, a₆ = 1/22, a₇ = 1/26.',
          '(i) 1/2, 1/6, 1/10, 1/14, …: தொகுதி 1 ஆக மாறாமல் இருக்க, பகுதி 4 அதிகரிப்பதால் அடுத்த மூன்று உறுப்புகள் 1/18, 1/22, 1/26 ஆகும்.',
          'a₅ = 1/(14+4) = 1/18; a₆ = 1/(18+4) = 1/22; a₇ = 1/(22+4) = 1/26',
          '\\begin{aligned} a_5 &= \\dfrac{1}{14 + 4} = \\dfrac{1}{18} \\\\ a_6 &= \\dfrac{1}{18 + 4} = \\dfrac{1}{22} \\\\ a_7 &= \\dfrac{1}{22 + 4} = \\dfrac{1}{26} \\end{aligned}'
        ),
        step(
          'For (ii) 5, 2, −1, −4, …: each term decreases by 3, giving a₅ = −7, a₆ = −10, a₇ = −13. For (iii) 1, 0.1, 0.01, …: each term is divided by 10, giving a₄ = 0.001, a₅ = 0.0001, a₆ = 0.00001.',
          '(ii) 5, 2, −1, −4, …: ஒவ்வோர் உறுப்பும் 3 குறைவதால் −7, −10, −13 கிடைக்கும். (iii) 1, 0.1, 0.01, …: ஒவ்வோர் உறுப்பும் 10-ஆல் வகுபடுவதால் 0.001, 0.0001, 0.00001 கிடைக்கும்.',
          '(ii) −7, −10, −13;  (iii) 0.001, 0.0001, 0.00001',
          '\\begin{aligned} \\text{(ii) } & a_5 = -4 - 3 = -7,\\quad a_6 = -10,\\quad a_7 = -13 \\\\ \\text{(iii) } & a_4 = \\dfrac{0.01}{10} = 0.001,\\quad a_5 = 0.0001,\\quad a_6 = 0.00001 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice the three classic sequence families showcased here: (i) is a harmonic-type sequence (reciprocals of an AP), (ii) is an Arithmetic Progression with d = −3, and (iii) is a Geometric Progression with r = 1/10.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இங்கு மூன்று முக்கியத் தொடர்வரிசை வகைகள் அறிமுகமாகின்றன: (i) கூட்டுத் தொடர்வரிசையின் தலைகீழி, (ii) பொது வித்தியாசம் d = −3 கொண்ட கூட்டுத் தொடர்வரிசை, (iii) பொது விகிதம் r = 1/10 கொண்ட பெருக்குத் தொடர்வரிசை.',
          '(i) 1/(4n−2);  (ii) 8 − 3n;  (iii) 10^(1−n)',
          '\\text{(i) } a_n = \\dfrac{1}{4n - 2};\\quad \\text{(ii) } a_n = 8 - 3n;\\quad \\text{(iii) } a_n = 10^{1-n}'
        )
      ],
      answer: '(i) 1/18, 1/22, 1/26; (ii) −7, −10, −13; (iii) 0.001, 0.0001, 0.00001',
      answerTa: '(i) 1/18, 1/22, 1/26; (ii) −7, −10, −13; (iii) 0.001, 0.0001, 0.00001',
      answerLatex: '\\text{(i) } \\dfrac{1}{18},\\; \\dfrac{1}{22},\\; \\dfrac{1}{26};\\quad \\text{(ii) } -7,\\; -10,\\; -13;\\quad \\text{(iii) } 0.001,\\; 0.0001,\\; 0.00001',
      difficulty: { level: 'easy', basis: 'Pattern recognition and three-step continuation for three basic sequences.' },
      reference: ref(53, 59, 54, 60)
    },
    {
      n: 20,
      title: { en: 'Finding the general (nth) term of sequences', ta: 'தொடர்வரிசைகளின் பொது உறுப்பு காணுதல்' },
      q: {
        en: 'Find the general term for the following sequences: (i) 3, 6, 9, …  (ii) 1/2, 2/3, 3/4, …  (iii) 5, −25, 125, …',
        ta: 'பின்வரும் தொடர்வரிசைகளின் பொது உறுப்பு காண்க: (i) 3, 6, 9, …  (ii) 1/2, 2/3, 3/4, …  (iii) 5, −25, 125, …'
      },
      steps: [
        step(
          'Quick Solution Plan: Relate each term aₙ directly to its position index n ∈ N — check multiples, numerator/denominator offsets, and alternating sign powers (−1)ⁿ⁺¹.',
          'விரைவுத் தீர்வு: ஒவ்வொரு உறுப்பு aₙ-ஐயும் அதன் நிலை எண் n ∈ N உடன் தொடர்புபடுத்தி (மடங்குகள், தொகுதி/பகுதி வேறுபாடு, மாறும் குறிகள்) பொது உறுப்பை எழுதுக.',
          'Express aₙ as a formula in n (n ∈ N)',
          'a_n = f(n),\\quad n \\in \\mathbb{N}'
        ),
        step(
          'For (i) 3, 6, 9, …: the terms are consecutive positive multiples of 3, so aₙ = 3n, n ∈ N. For (ii) 1/2, 2/3, 3/4, …: the numerator is n and the denominator is n + 1, so aₙ = n/(n + 1), n ∈ N.',
          '(i) 3, 6, 9, …: உறுப்புகள் 3-இன் மடங்குகளாக உள்ளதால் aₙ = 3n, n ∈ N. (ii) 1/2, 2/3, 3/4, …: தொகுதி n ஆகவும் பகுதி n + 1 ஆகவும் உள்ளதால் aₙ = n/(n + 1), n ∈ N.',
          '(i) aₙ = 3n, n ∈ N;  (ii) aₙ = n/(n + 1), n ∈ N',
          '\\begin{aligned} \\text{(i) } & a_n = 3n,\\quad n \\in \\mathbb{N} \\\\ \\text{(ii) } & a_n = \\dfrac{n}{n + 1},\\quad n \\in \\mathbb{N} \\end{aligned}'
        ),
        step(
          'For (iii) 5, −25, 125, …: the magnitudes are 5¹, 5², 5³, … = 5ⁿ and the signs alternate +, −, +, … starting with +. Using (−1)ⁿ⁺¹ gives +1 for odd n and −1 for even n, so aₙ = (−1)ⁿ⁺¹ 5ⁿ, n ∈ N.',
          '(iii) 5, −25, 125, …: மதிப்புகள் 5-இன் அடுக்குகளாகவும் (5ⁿ), குறிகள் +, −, + என மாறி மாறியும் வருவதால் (−1)ⁿ⁺¹ சேர்த்து aₙ = (−1)ⁿ⁺¹ 5ⁿ, n ∈ N என எழுதலாம்.',
          '(iii) a₁ = (+1)5¹ = 5, a₂ = (−1)5² = −25, a₃ = (+1)5³ = 125 ⇒ aₙ = (−1)ⁿ⁺¹ 5ⁿ, n ∈ N',
          'a_n = (-1)^{n+1} 5^n,\\quad n \\in \\mathbb{N}'
        ),
        step(
          'Understand Deeply — Always check your general-term formula by substituting n = 1, 2, 3 back in! For alternating signs starting with +, use (−1)ⁿ⁺¹ (or (−1)ⁿ⁻¹); for alternating signs starting with −, use (−1)ⁿ.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொது உறுப்பு சூத்திரம் சரியா என்பதை n = 1, 2, 3 பிரதியிட்டு எப்போதும் சரிபார்க்கவும். + குறியுடன் தொடங்கி மாறும் தொடருக்கு (−1)ⁿ⁺¹-உம், − குறியுடன் தொடங்கினால் (−1)ⁿ-உம் பயன்படும்.',
          'Check (iii): n=1 → 5; n=2 → −25; n=3 → 125',
          'n=1 \\Rightarrow 5,\\quad n=2 \\Rightarrow -25,\\quad n=3 \\Rightarrow 125'
        )
      ],
      answer: '(i) aₙ = 3n, n ∈ N; (ii) aₙ = n/(n + 1), n ∈ N; (iii) aₙ = (−1)ⁿ⁺¹ 5ⁿ, n ∈ N',
      answerTa: '(i) aₙ = 3n, n ∈ N; (ii) aₙ = n/(n + 1), n ∈ N; (iii) aₙ = (−1)ⁿ⁺¹ 5ⁿ, n ∈ N',
      answerLatex: '\\text{(i) } a_n = 3n;\\quad \\text{(ii) } a_n = \\dfrac{n}{n+1};\\quad \\text{(iii) } a_n = (-1)^{n+1} 5^n \\quad (n \\in \\mathbb{N})',
      difficulty: { level: 'easy', basis: 'Direct closed-form pattern deduction including alternating-sign factor.' },
      reference: ref(54, 60, 54, 60)
    },
    {
      n: 21,
      title: { en: 'Evaluating a piecewise-defined sequence', ta: 'துண்டுவாரியாக வரையறுக்கப்பட்ட தொடர்வரிசையின் உறுப்புகள்' },
      q: {
        en: 'The general term of a sequence is defined as aₙ = n(n + 3) if n ∈ N is odd, and aₙ = n² + 1 if n ∈ N is even. Find the eleventh and eighteenth terms.',
        ta: 'ஒரு தொடர்வரிசையின் பொது உறுப்பு n ∈ N ஒற்றை எண் எனில் aₙ = n(n + 3) எனவும், n ∈ N இரட்டை எண் எனில் aₙ = n² + 1 எனவும் வரையறுக்கப்படுகிறது. 11-வது உறுப்பு மற்றும் 18-வது உறுப்புக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Check the parity (odd or even) of each requested index n = 11 and n = 18 first, then substitute into the matching branch of the piecewise definition.',
          'விரைவுத் தீர்வு: கேட்கப்பட்டுள்ள n = 11 மற்றும் n = 18 ஆகியவை ஒற்றை எண்ணா இரட்டை எண்ணா எனப் பார்த்து, பொருத்தமான சூத்திரத்தில் பிரதியிடவும்.',
          'aₙ = n(n + 3) for odd n;  aₙ = n² + 1 for even n',
          'a_n = \\begin{cases} n(n + 3), & n \\in \\mathbb{N} \\text{ is odd} \\\\ n^2 + 1, & n \\in \\mathbb{N} \\text{ is even} \\end{cases}'
        ),
        step(
          'To find the 11th term a₁₁: since 11 is odd, substitute n = 11 into aₙ = n(n + 3).',
          '11-வது உறுப்பு a₁₁ காண: 11 என்பது ஒற்றை எண் என்பதால் aₙ = n(n + 3)-இல் n = 11 எனப் பிரதியிடவும்.',
          'a₁₁ = 11(11 + 3) = 11 × 14 = 154',
          'a_{11} = 11(11 + 3) = 11 \\times 14 = 154'
        ),
        step(
          'To find the 18th term a₁₈: since 18 is even, substitute n = 18 into aₙ = n² + 1.',
          '18-வது உறுப்பு a₁₈ காண: 18 என்பது இரட்டை எண் என்பதால் aₙ = n² + 1-இல் n = 18 எனப் பிரதியிடவும்.',
          'a₁₈ = 18² + 1 = 324 + 1 = 325',
          'a_{18} = 18^2 + 1 = 324 + 1 = 325'
        ),
        step(
          'Understand Deeply — A sequence is simply a function from N to R, so it can have piecewise rules just like any other function. Always verify the domain condition (odd vs. even) before plugging in n.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தொடர்வரிசை என்பது இயல் எண்களிலிருந்து மெய் எண்களுக்கான ஒரு சார்பாகும்; எனவே பிற சார்புகளைப் போலவே இதுவும் துண்டுவாரியாக வரையறுக்கப்படலாம். பிரதியிடும் முன் n ஒற்றையா இரட்டையா என உறுதிப்படுத்த வேண்டும்.',
          '11 (odd) → 154;  18 (even) → 325',
          'a_{11} = 154,\\qquad a_{18} = 325'
        )
      ],
      answer: 'a₁₁ = 154, a₁₈ = 325',
      answerTa: 'a₁₁ = 154, a₁₈ = 325',
      answerLatex: 'a_{11} = 154,\\quad a_{18} = 325',
      difficulty: { level: 'easy', basis: 'Branch selection by parity and direct numerical substitution.' },
      reference: ref(54, 60, 55, 61)
    },
    {
      n: 22,
      title: { en: 'First five terms of a recursively defined sequence', ta: 'மீள்நிகழ்வுத் தொடர்வரிசையின் முதல் ஐந்து உறுப்புகள்' },
      q: {
        en: 'Find the first five terms of the following sequence: a₁ = 1, a₂ = 1, aₙ = aₙ₋₁ / (aₙ₋₂ + 3); n ≥ 3, n ∈ N.',
        ta: 'பின்வரும் தொடர்வரிசையின் முதல் ஐந்து உறுப்புகளைக் காண்க: a₁ = 1, a₂ = 1, aₙ = aₙ₋₁ / (aₙ₋₂ + 3); n ≥ 3, n ∈ N.'
      },
      steps: [
        step(
          'Quick Solution Plan: Starting from a₁ = 1 and a₂ = 1, compute a₃, a₄, and a₅ sequentially using the recurrence aₙ = aₙ₋₁ / (aₙ₋₂ + 3), simplifying each compound fraction carefully.',
          'விரைவுத் தீர்வு: a₁ = 1, a₂ = 1 ஆகியவற்றிலிருந்து தொடங்கி aₙ = aₙ₋₁ / (aₙ₋₂ + 3) என்ற விதியில் n = 3, 4, 5 என வரிசையாகப் பிரதியிட்டுப் பின்னங்களைச் சுருக்குக.',
          'a₁ = 1, a₂ = 1, aₙ = aₙ₋₁ / (aₙ₋₂ + 3) for n ≥ 3',
          'a_1 = 1,\\quad a_2 = 1,\\quad a_n = \\dfrac{a_{n-1}}{a_{n-2} + 3} \\quad (n \\ge 3)'
        ),
        step(
          'Put n = 3 to find a₃ using a₂ = 1 and a₁ = 1, then put n = 4 to find a₄ using a₃ = 1/4 and a₂ = 1.',
          'n = 3 எனப் பிரதியிட்டு a₃-ஐயும், பின்னர் n = 4 எனப் பிரதியிட்டு a₄-ஐயும் கணக்கிடவும்.',
          'a₃ = a₂/(a₁ + 3) = 1/(1 + 3) = 1/4; a₄ = a₃/(a₂ + 3) = (1/4)/(1 + 3) = 1/16',
          '\\begin{aligned} a_3 &= \\dfrac{a_2}{a_1 + 3} = \\dfrac{1}{1 + 3} = \\dfrac{1}{4} \\\\[6pt] a_4 &= \\dfrac{a_3}{a_2 + 3} = \\dfrac{\\dfrac{1}{4}}{1 + 3} = \\dfrac{1}{4} \\times \\dfrac{1}{4} = \\dfrac{1}{16} \\end{aligned}'
        ),
        step(
          'Put n = 5 to find a₅ using a₄ = 1/16 and a₃ = 1/4: first combine 1/4 + 3 = 13/4, then multiply by its reciprocal 4/13.',
          'n = 5 எனப் பிரதியிட்டு a₅ காண்க: முதலில் 1/4 + 3 = 13/4 எனச் சுருக்கி, அதன் தலைகீழி 4/13-ஆல் பெருக்கவும்.',
          'a₅ = a₄/(a₃ + 3) = (1/16)/(1/4 + 3) = (1/16) × (4/13) = 1/52',
          'a_5 = \\dfrac{a_4}{a_3 + 3} = \\dfrac{\\dfrac{1}{16}}{\\dfrac{1}{4} + 3} = \\dfrac{\\dfrac{1}{16}}{\\dfrac{13}{4}} = \\dfrac{1}{16} \\times \\dfrac{4}{13} = \\dfrac{1}{52}'
        ),
        step(
          'Understand Deeply — Because each term depends on the previous two terms (a second-order recurrence, like the Fibonacci sequence), you cannot jump straight to a₅ without computing a₃ and a₄ first. Always simplify compound fractions by multiplying by the reciprocal of the denominator.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு உறுப்பும் முந்தைய இரண்டு உறுப்புகளைச் சார்ந்துள்ளதால் (பிபோனாச்சி தொடரைப் போல), a₃ மற்றும் a₄ காணாமல் நேரடியாக a₅ காண முடியாது. கூட்டுப் பின்னங்களைப் பகுதியின் தலைகீழியால் பெருக்கிச் சுருக்குவது பிழைகளைத் தவிர்க்கும்.',
          'First five terms: 1, 1, 1/4, 1/16, 1/52',
          '1,\\; 1,\\; \\dfrac{1}{4},\\; \\dfrac{1}{16},\\; \\dfrac{1}{52}'
        )
      ],
      answer: '1, 1, 1/4, 1/16, 1/52',
      answerTa: '1, 1, 1/4, 1/16, 1/52',
      answerLatex: '1,\\; 1,\\; \\dfrac{1}{4},\\; \\dfrac{1}{16},\\; \\dfrac{1}{52}',
      difficulty: { level: 'medium', basis: 'Second-order rational recurrence requiring careful compound-fraction simplification.' },
      reference: ref(54, 60, 55, 61)
    },
    {
      n: 23,
      title: { en: 'Checking whether sequences are in A.P.', ta: 'கொடுக்கப்பட்ட தொடர்வரிசைகள் கூட்டுத் தொடர்வரிசையா எனச் சோதித்தல்' },
      q: {
        en: 'Check whether the following sequences are in A.P. or not: (i) x + 2, 2x + 3, 3x + 4, …  (ii) 2, 4, 8, 16, …  (iii) 3√2, 5√2, 7√2, 9√2, …',
        ta: 'பின்வரும் தொடர்வரிசைகள் கூட்டுத் தொடர்வரிசையா, இல்லையா எனச் சோதிக்க: (i) x + 2, 2x + 3, 3x + 4, …  (ii) 2, 4, 8, 16, …  (iii) 3√2, 5√2, 7√2, 9√2, …'
      },
      steps: [
        step(
          'Quick Solution Plan: A sequence is an Arithmetic Progression (A.P.) if and only if the difference tₙ − tₙ₋₁ between every pair of consecutive terms is constant.',
          'விரைவுத் தீர்வு: அடுத்தடுத்த உறுப்புகளின் வித்தியாசம் tₙ − tₙ₋₁ எப்போதும் சமமாக இருந்தால் மட்டுமே அது கூட்டுத் தொடர்வரிசையாகும்; ஒவ்வொரு தொடரிலும் இந்த வித்தியாசங்களைச் சோதிக்கவும்.',
          'Check whether t₂ − t₁ = t₃ − t₂ = …',
          't_2 - t_1 = t_3 - t_2 = t_4 - t_3 = \\cdots'
        ),
        step(
          'For (i) x + 2, 2x + 3, 3x + 4, …: compute t₂ − t₁ and t₃ − t₂. Both equal x + 1, so the sequence is in A.P.',
          '(i) x + 2, 2x + 3, 3x + 4, …: t₂ − t₁ மற்றும் t₃ − t₂ இரண்டும் x + 1 எனச் சமமாக உள்ளதால் இது கூட்டுத் தொடர்வரிசையாகும்.',
          't₂ − t₁ = (2x + 3) − (x + 2) = x + 1; t₃ − t₂ = (3x + 4) − (2x + 3) = x + 1 ⇒ In A.P.',
          '\\begin{aligned} t_2 - t_1 &= (2x + 3) - (x + 2) = x + 1 \\\\ t_3 - t_2 &= (3x + 4) - (2x + 3) = x + 1 \\\\ t_2 - t_1 &= t_3 - t_2 \\implies \\text{In A.P.} \\end{aligned}'
        ),
        step(
          'For (ii) 2, 4, 8, 16, …: t₂ − t₁ = 2 whereas t₃ − t₂ = 4, so the differences are unequal and it is NOT in A.P. For (iii) 3√2, 5√2, 7√2, 9√2, …: every consecutive difference equals 2√2, so it IS in A.P.',
          '(ii) 2, 4, 8, 16, …: t₂ − t₁ = 2 ≠ 4 = t₃ − t₂ என்பதால் கூட்டுத் தொடர்வரிசை அல்ல. (iii) 3√2, 5√2, 7√2, 9√2, …: அனைத்து அடுத்தடுத்த வித்தியாசங்களும் 2√2 எனச் சமமாக உள்ளதால் இது கூட்டுத் தொடர்வரிசையாகும்.',
          '(ii) 4 − 2 = 2 ≠ 4 = 8 − 4 ⇒ Not A.P.; (iii) 5√2 − 3√2 = 7√2 − 5√2 = 9√2 − 7√2 = 2√2 ⇒ In A.P.',
          '\\begin{aligned} \\text{(ii) } & t_2 - t_1 = 4 - 2 = 2 \\neq 4 = 8 - 4 = t_3 - t_2 \\implies \\text{Not in A.P.} \\\\ \\text{(iii) } & 5\\sqrt{2} - 3\\sqrt{2} = 7\\sqrt{2} - 5\\sqrt{2} = 9\\sqrt{2} - 7\\sqrt{2} = 2\\sqrt{2} \\implies \\text{In A.P.} \\end{aligned}'
        ),
        step(
          'Understand Deeply — The common difference d of an A.P. does not need to be a plain integer: it can be an algebraic expression like x + 1 (fixed for a given x) or an irrational number like 2√2. Meanwhile, (ii) 2, 4, 8, 16, … multiplies by 2 each step — a Geometric Progression, not an A.P.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கூட்டுத் தொடர்வரிசையின் பொது வித்தியாசம் d என்பது முழு எண்ணாக மட்டுமே இருக்க வேண்டியதில்லை; அது x + 1 போன்ற இயற்கணிதக் கோவையாகவோ 2√2 போன்ற விகிதமுறா எண்ணாகவோ இருக்கலாம். (ii) ஒவ்வொரு படியிலும் 2-ஆல் பெருக்கப்படுவதால் அது பெருக்குத் தொடர்வரிசையாகும்.',
          '(i) A.P. (d = x + 1); (ii) Not A.P.; (iii) A.P. (d = 2√2)',
          '\\text{(i) A.P. } (d = x + 1);\\quad \\text{(ii) Not A.P.};\\quad \\text{(iii) A.P. } (d = 2\\sqrt{2})'
        )
      ],
      answer: '(i) In A.P.; (ii) Not in A.P.; (iii) In A.P.',
      answerTa: '(i) கூட்டுத் தொடர்வரிசை; (ii) கூட்டுத் தொடர்வரிசை அல்ல; (iii) கூட்டுத் தொடர்வரிசை',
      answerLatex: '\\text{(i) In A.P.};\\quad \\text{(ii) Not in A.P.};\\quad \\text{(iii) In A.P.}',
      difficulty: { level: 'easy', basis: 'Checks consecutive differences across algebraic, geometric, and surd sequences.' },
      reference: ref(57, 63, 58, 64)
    },
    {
      n: 24,
      title: { en: 'Writing an A.P. from first term and common difference', ta: 'முதல் உறுப்பு மற்றும் பொது வித்தியாசத்திலிருந்து கூட்டுத் தொடர்வரிசை எழுதுதல்' },
      q: {
        en: 'Write an A.P. whose first term is 20 and common difference is 8.',
        ta: 'முதல் உறுப்பு 20 ஆகவும் பொது வித்தியாசம் 8 ஆகவும் கொண்ட கூட்டுத் தொடர்வரிசையை எழுதவும்.'
      },
      steps: [
        step(
          'Quick Solution Plan: Substitute a = 20 and d = 8 into the standard form of an Arithmetic Progression: a, a + d, a + 2d, a + 3d, …',
          'விரைவுத் தீர்வு: கூட்டுத் தொடர்வரிசையின் பொது வடிவம் a, a + d, a + 2d, a + 3d, … என்பதில் a = 20 மற்றும் d = 8 எனப் பிரதியிடவும்.',
          'a = 20, d = 8; Standard form: a, a + d, a + 2d, a + 3d, …',
          'a = 20,\\quad d = 8;\\qquad a,\\; a + d,\\; a + 2d,\\; a + 3d,\\; \\dots'
        ),
        step(
          'Compute the first four terms by adding multiples of d = 8 to a = 20.',
          'a = 20 உடன் d = 8-இன் மடங்குகளைக் கூட்டி முதல் நான்கு உறுப்புகளைக் கணக்கிடவும்.',
          '20, 20 + 8, 20 + 2(8), 20 + 3(8), … = 20, 28, 36, 44, …',
          '\\begin{aligned} t_1 &= 20 \\\\ t_2 &= 20 + 8 = 28 \\\\ t_3 &= 20 + 2(8) = 36 \\\\ t_4 &= 20 + 3(8) = 44 \\end{aligned}'
        ),
        step(
          'Write out the required Arithmetic Progression clearly with ellipsis to indicate it continues indefinitely.',
          'தேவையான கூட்டுத் தொடர்வரிசையை முடிவற்ற தொடராக எழுதுக.',
          'Required A.P.: 20, 28, 36, 44, …',
          '20,\\; 28,\\; 36,\\; 44,\\; \\dots'
        ),
        step(
          'Understand Deeply — An entire A.P. is uniquely determined by just two numbers: its starting point a and its constant step size d. Its general term here is tₙ = 20 + (n − 1)8 = 8n + 12.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முதல் உறுப்பு a மற்றும் பொது வித்தியாசம் d என்ற இரு எண்களே ஒரு முழு கூட்டுத் தொடர்வரிசையைத் தனித்தன்மையுடன் நிர்ணயிக்கின்றன. இதன் பொது உறுப்பு tₙ = 8n + 12 ஆகும்.',
          'tₙ = 20 + (n − 1)8 = 8n + 12',
          't_n = 20 + (n - 1)8 = 8n + 12'
        )
      ],
      answer: '20, 28, 36, 44, …',
      answerTa: '20, 28, 36, 44, …',
      answerLatex: '20,\\; 28,\\; 36,\\; 44,\\; \\dots',
      difficulty: { level: 'easy', basis: 'Direct substitution into the standard A.P. template.' },
      reference: ref(58, 64, 59, 65)
    },
    {
      n: 25,
      title: { en: 'Finding specific terms and general term of an A.P.', ta: 'கூட்டுத் தொடர்வரிசையின் குறிப்பிட்ட உறுப்புகள் மற்றும் பொது உறுப்பு' },
      q: {
        en: 'Find the 15th, 24th and nth term (general term) of an A.P. given by 3, 15, 27, 39, …',
        ta: '3, 15, 27, 39, … என்ற கூட்டுத் தொடர்வரிசையின் 15-வது, 24-வது மற்றும் n-வது உறுப்பு (பொது உறுப்பு) காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Read a = 3 and d = 15 − 3 = 12 from the A.P., then apply tₙ = a + (n − 1)d for n = 15, n = 24, and general n.',
          'விரைவுத் தீர்வு: a = 3 மற்றும் d = 15 − 3 = 12 எனக் கண்டறிந்து, tₙ = a + (n − 1)d சூத்திரத்தில் n = 15, n = 24 மற்றும் பொது n-க்கு மதிப்பு காண்க.',
          'a = 3, d = 15 − 3 = 12; tₙ = a + (n − 1)d',
          'a = 3,\\quad d = 15 - 3 = 12;\\qquad t_n = a + (n - 1)d'
        ),
        step(
          'Calculate the 15th term t₁₅ and the 24th term t₂₄.',
          '15-வது உறுப்பு t₁₅ மற்றும் 24-வது உறுப்பு t₂₄ ஆகியவற்றைக் கணக்கிடவும்.',
          't₁₅ = 3 + 14(12) = 171;  t₂₄ = 3 + 23(12) = 279',
          '\\begin{aligned} t_{15} &= a + (15 - 1)d = 3 + 14(12) = 3 + 168 = 171 \\\\ t_{24} &= a + (24 - 1)d = 3 + 23(12) = 3 + 276 = 279 \\end{aligned}'
        ),
        step(
          'Find the general (nth) term by expanding tₙ = 3 + (n − 1)12.',
          'tₙ = 3 + (n − 1)12 என்பதை விரித்துச் சுருக்கி பொது உறுப்பைக் காண்க.',
          'tₙ = 3 + 12n − 12 = 12n − 9',
          '\\begin{aligned} t_n &= 3 + (n - 1)12 \\\\ &= 3 + 12n - 12 = 12n - 9 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice that the general term of any A.P. is a linear expression in n whose coefficient of n is always the common difference d (here 12). Cross-check: t₁₅ = 12(15) − 9 = 171 and t₂₄ = 12(24) − 9 = 279.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — எந்தவொரு கூட்டுத் தொடர்வரிசையின் பொது உறுப்பும் n-இல் ஒரு நேரியல் கோவையாகும்; அதில் n-இன் கெழு எப்போதும் பொது வித்தியாசம் d (இங்கு 12) ஆகும். சரிபார்ப்பு: 12(15) − 9 = 171, 12(24) − 9 = 279.',
          'Check: 12(15) − 9 = 171; 12(24) − 9 = 279',
          '12(15) - 9 = 171,\\qquad 12(24) - 9 = 279'
        )
      ],
      answer: 't₁₅ = 171, t₂₄ = 279, tₙ = 12n − 9',
      answerTa: 't₁₅ = 171, t₂₄ = 279, tₙ = 12n − 9',
      answerLatex: 't_{15} = 171,\\quad t_{24} = 279,\\quad t_n = 12n - 9',
      difficulty: { level: 'easy', basis: 'Direct application of the A.P. nth-term formula.' },
      reference: ref(58, 64, 59, 65)
    },
    {
      n: 26,
      title: { en: 'Counting the number of terms in a finite A.P.', ta: 'முடிவுறு கூட்டுத் தொடர்வரிசையில் உள்ள உறுப்புகளின் எண்ணிக்கை' },
      q: {
        en: 'Find the number of terms in the A.P. 3, 6, 9, 12, …, 111.',
        ta: '3, 6, 9, 12, …, 111 என்ற கூட்டுத் தொடர்வரிசையில் உள்ள உறுப்புகளின் எண்ணிக்கையைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Identify the first term a = 3, common difference d = 3, and last term l = 111, then substitute into n = (l − a)/d + 1.',
          'விரைவுத் தீர்வு: முதல் உறுப்பு a = 3, பொது வித்தியாசம் d = 3, கடைசி உறுப்பு l = 111 என எடுத்து n = (l − a)/d + 1 என்ற சூத்திரத்தைப் பயன்படுத்துக.',
          'a = 3, d = 6 − 3 = 3, l = 111; n = (l − a)/d + 1',
          'a = 3,\\quad d = 6 - 3 = 3,\\quad l = 111;\\qquad n = \\dfrac{l - a}{d} + 1'
        ),
        step(
          'Substitute a = 3, d = 3, and l = 111 into the formula.',
          'சூத்திரத்தில் a = 3, d = 3, l = 111 எனப் பிரதியிட்டுச் சுருக்கவும்.',
          'n = (111 − 3)/3 + 1 = 108/3 + 1 = 36 + 1 = 37',
          'n = \\dfrac{111 - 3}{3} + 1 = \\dfrac{108}{3} + 1 = 36 + 1 = 37'
        ),
        step(
          'Therefore, the given A.P. contains 37 terms.',
          'எனவே, இந்தக் கூட்டுத் தொடர்வரிசையில் 37 உறுப்புகள் உள்ளன.',
          'n = 37 terms',
          'n = 37'
        ),
        step(
          'Understand Deeply — Why the "+ 1" in n = (l − a)/d + 1? Because (l − a)/d counts the number of gaps between consecutive terms (36 gaps), and counting both endpoints always adds 1 (just like 36 gaps between 37 fence posts). Here 3, 6, …, 111 = 3×1, 3×2, …, 3×37 confirms 37 terms instantly.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (l − a)/d என்பது உறுப்புகளுக்கு இடையிலான இடைவெளிகளின் எண்ணிக்கையை (36) மட்டுமே தரும்; முதல் மற்றும் கடைசி இரு உறுப்புகளையும் சேர்த்து எண்ண +1 கூட்டப்படுகிறது. மேலும் 111 = 3 × 37 என்பதும் 37 உறுப்புகளை உறுதிப்படுத்துகிறது.',
          '3 × 1, 3 × 2, …, 3 × 37 ⇒ 37 terms',
          '3 \\times 1,\\; 3 \\times 2,\\; \\dots,\\; 3 \\times 37 \\implies 37 \\text{ terms}'
        )
      ],
      answer: '37 terms',
      answerTa: '37 உறுப்புகள்',
      answerLatex: 'n = 37',
      difficulty: { level: 'easy', basis: 'Direct substitution into the finite A.P. term-count formula.' },
      reference: ref(59, 65, 60, 66)
    },
    {
      n: 27,
      title: { en: 'General term of an A.P. from two given terms', ta: 'இரு உறுப்புகள் கொடுக்கப்படும்போது கூட்டுத் தொடர்வரிசையின் பொது உறுப்பு' },
      q: {
        en: 'Determine the general term of an A.P. whose 7th term is −1 and 16th term is 17.',
        ta: 'ஒரு கூட்டுத் தொடர்வரிசையின் 7-வது உறுப்பு −1 மற்றும் 16-வது உறுப்பு 17 எனில், அதன் பொது உறுப்பைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Translate t₇ = −1 and t₁₆ = 17 into two linear equations in a and d using tₙ = a + (n − 1)d, solve simultaneously for d and a, then build tₙ.',
          'விரைவுத் தீர்வு: tₙ = a + (n − 1)d சூத்திரம் மூலம் t₇ = −1 மற்றும் t₁₆ = 17 ஆகியவற்றை a, d-இல் இரு நேரியல் சமன்பாடுகளாக எழுதி, அவற்றைத் தீர்த்து tₙ காண்க.',
          't₇ = a + 6d = −1  ...(1);   t₁₆ = a + 15d = 17  ...(2)',
          '\\begin{aligned} t_7 &= a + (7 - 1)d = a + 6d = -1 &&\\text{--- (1)} \\\\ t_{16} &= a + (16 - 1)d = a + 15d = 17 &&\\text{--- (2)} \\end{aligned}'
        ),
        step(
          'Subtract equation (1) from equation (2) to eliminate a and find d, then substitute d = 2 back into (1) to find a.',
          'சமன்பாடு (2)-இலிருந்து (1)-ஐக் கழித்து d-ஐயும், அதனை (1)-இல் பிரதியிட்டு a-ஐயும் காண்க.',
          '(2) − (1) ⇒ 9d = 18 ⇒ d = 2;  a + 6(2) = −1 ⇒ a = −13',
          '\\begin{aligned} (2) - (1):\\quad 9d &= 18 \\implies d = 2 \\\\ \\text{From (1):}\\quad a + 6(2) &= -1 \\implies a = -13 \\end{aligned}'
        ),
        step(
          'Substitute a = −13 and d = 2 into tₙ = a + (n − 1)d to get the general term.',
          'tₙ = a + (n − 1)d என்பதில் a = −13 மற்றும் d = 2 எனப் பிரதியிட்டுப் பொது உறுப்பைக் காண்க.',
          'tₙ = −13 + (n − 1)(2) = −13 + 2n − 2 = 2n − 15',
          '\\begin{aligned} t_n &= a + (n - 1)d \\\\ &= -13 + (n - 1)2 = 2n - 15 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice the quick shortcut for d between any two terms of an A.P.: d = (t₁₆ − t₇)/(16 − 7) = (17 − (−1))/9 = 2, just like the slope of a straight line through (7, −1) and (16, 17). Check: t₇ = 2(7) − 15 = −1 and t₁₆ = 2(16) − 15 = 17.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நேர்க்கோட்டின் சாய்வு போலவே, கூட்டுத் தொடர்வரிசையின் பொது வித்தியாசத்தை d = (t₁₆ − t₇)/(16 − 7) = 18/9 = 2 என உடனே காணலாம். சரிபார்ப்பு: t₇ = 2(7) − 15 = −1 மற்றும் t₁₆ = 2(16) − 15 = 17.',
          'd = (t₁₆ − t₇)/(16 − 7) = 18/9 = 2; Check: t₇ = −1, t₁₆ = 17',
          'd = \\dfrac{t_{16} - t_7}{16 - 7} = \\dfrac{17 - (-1)}{9} = 2'
        )
      ],
      answer: 'tₙ = 2n − 15',
      answerTa: 'tₙ = 2n − 15',
      answerLatex: 't_n = 2n - 15',
      difficulty: { level: 'medium', basis: 'Solves a 2×2 linear system for (a, d) and simplifies the general term.' },
      reference: ref(59, 65, 60, 66)
    },
    {
      n: 28,
      title: { en: 'Cyclic identities for the lth, mth, and nth terms of an A.P.', ta: 'கூட்டுத் தொடர்வரிசையின் l, m, n-வது உறுப்புகளுக்கான சுழற்சி முற்றொருமைகள்' },
      q: {
        en: 'If the lth, mth and nth terms of an A.P. are x, y, z respectively, then show that (i) x(m − n) + y(n − l) + z(l − m) = 0  (ii) (x − y)n + (y − z)l + (z − x)m = 0.',
        ta: 'ஒரு கூட்டுத் தொடர்வரிசையின் l, m மற்றும் n-ஆவது உறுப்புகள் முறையே x, y மற்றும் z எனில், பின்வருவனவற்றை நிரூபிக்க: (i) x(m − n) + y(n − l) + z(l − m) = 0  (ii) (x − y)n + (y − z)l + (z − x)m = 0.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write x, y, z in terms of the first term a and common difference d, then group the coefficients of a and d in (i) and take pairwise differences x − y, y − z, z − x in (ii) to observe complete cyclic cancellation.',
          'விரைவுத் தீர்வு: முதல் உறுப்பு a மற்றும் பொது வித்தியாசம் d கொண்டு x, y, z-ஐ எழுதி, (i)-இல் a, d-இன் கெழுக்களைத் தொகுத்தும், (ii)-இல் x − y, y − z, z − x வேறுபாடுகளைப் பிரதியிட்டும் சுழற்சி நீக்கத்தைக் காட்டுக.',
          'x = a + (l − 1)d  ...(1);  y = a + (m − 1)d  ...(2);  z = a + (n − 1)d  ...(3)',
          '\\begin{aligned} x &= a + (l - 1)d &&\\text{--- (1)} \\\\ y &= a + (m - 1)d &&\\text{--- (2)} \\\\ z &= a + (n - 1)d &&\\text{--- (3)} \\end{aligned}'
        ),
        step(
          'For (i), substitute (1), (2), (3) into x(m − n) + y(n − l) + z(l − m) and separate the a-terms and d-terms; both brackets telescope to 0.',
          '(i)-க்கு (1), (2), (3)-ஐப் பிரதியிட்டு a மற்றும் d உறுப்புகளைத் தனித்தனியே தொகுக்க, இரு அடைப்புகளும் 0 ஆகின்றன.',
          'a[(m−n)+(n−l)+(l−m)] + d[(l−1)(m−n)+(m−1)(n−l)+(n−1)(l−m)] = a(0) + d(0) = 0',
          '\\begin{aligned} &x(m - n) + y(n - l) + z(l - m) \\\\ &= a\\bigl[(m - n) + (n - l) + (l - m)\\bigr] \\\\ &\\quad + d\\bigl[(l - 1)(m - n) + (m - 1)(n - l) + (n - 1)(l - m)\\bigr] \\\\ &= a(0) + d\\bigl[lm - ln - m + n + mn - ml - n + l + nl - nm - l + m\\bigr] \\\\ &= a(0) + d(0) = 0 \\end{aligned}'
        ),
        step(
          'For (ii), subtract (2) from (1), (3) from (2), and (1) from (3) to eliminate a: x − y = (l − m)d, y − z = (m − n)d, z − x = (n − l)d. Substitute into the LHS.',
          '(ii)-க்கு (1)−(2), (2)−(3), (3)−(1) எனக் கழித்து x − y = (l − m)d, y − z = (m − n)d, z − x = (n − l)d எனப் பெற்று இடதுபுறத்தில் பிரதியிடவும்.',
          '(x − y)n + (y − z)l + (z − x)m = [(l − m)n + (m − n)l + (n − l)m]d = [ln − mn + ml − nl + nm − lm]d = 0',
          '\\begin{aligned} (x - y)n + (y - z)l + (z - x)m &= \\bigl[(l - m)n + (m - n)l + (n - l)m\\bigr]d \\\\ &= (ln - mn + ml - nl + nm - lm)d = 0 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Geometrically, the points (l, x), (m, y), (n, z) lie on a single straight line because an A.P. is a linear function of its index! Both expressions (i) and (ii) are simply expanded forms of the zero area (collinearity determinant) of the triangle formed by those three collinear points.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வடிவியல் ரீதியாக (l, x), (m, y), (n, z) ஆகிய மூன்று புள்ளிகளும் ஒரே நேர்க்கோட்டில் அமைகின்றன. எனவே (i) மற்றும் (ii) ஆகிய இரண்டும் அம்மூன்று ஒருகோட்டுப் புள்ளிகள் உருவாக்கும் முக்கோணத்தின் பூச்சியப் பரப்பளவையே குறிக்கின்றன.',
          'Collinear points (l, x), (m, y), (n, z) ⇒ triangle area = 0',
          '\\text{Area}\\bigl((l, x),\\; (m, y),\\; (n, z)\\bigr) = 0'
        )
      ],
      answer: '(i) x(m − n) + y(n − l) + z(l − m) = 0 and (ii) (x − y)n + (y − z)l + (z − x)m = 0 (Hence proved)',
      answerTa: '(i) x(m − n) + y(n − l) + z(l − m) = 0 மற்றும் (ii) (x − y)n + (y − z)l + (z − x)m = 0 (நிரூபிக்கப்பட்டது)',
      answerLatex: '\\text{(i) } x(m - n) + y(n - l) + z(l - m) = 0;\\quad \\text{(ii) } (x - y)n + (y - z)l + (z - x)m = 0',
      difficulty: { level: 'difficult', basis: 'Symbolic multi-variable A.P. proof requiring cyclic grouping and cancellation.' },
      reference: ref(59, 65, 60, 66)
    },
    {
      n: 29,
      title: { en: 'Four consecutive terms of an A.P. from sum and sum of squares', ta: 'கூடுதல் மற்றும் வர்க்கங்களின் கூடுதலிலிருந்து கூட்டுத் தொடர்வரிசையின் நான்கு உறுப்புகள்' },
      q: {
        en: 'In an A.P., the sum of four consecutive terms is 28 and the sum of their squares is 276. Find the four numbers.',
        ta: 'ஒரு கூட்டுத் தொடர்வரிசையில் அடுத்தடுத்த நான்கு உறுப்புகளின் கூடுதல் 28 மற்றும் அவற்றின் வர்க்கங்களின் கூடுதல் 276. அந்த நான்கு எண்களைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Choose the four consecutive terms symmetrically as a − 3d, a − d, a + d, a + 3d (common difference 2d) so that d cancels immediately in the sum and cross-terms cancel in the sum of squares.',
          'விரைவுத் தீர்வு: அடுத்தடுத்த நான்கு உறுப்புகளை a − 3d, a − d, a + d, a + 3d (பொது வித்தியாசம் 2d) எனச் சமச்சீராக எடுத்துக்கொண்டால் கூடுதலில் d உடனே நீங்கி a கிடைக்கும்; வர்க்கங்களின் கூடுதலில் ad உறுப்புகள் நீங்கி d கிடைக்கும்.',
          'Let the four terms be a − 3d, a − d, a + d, a + 3d',
          '(a - 3d),\\; (a - d),\\; (a + d),\\; (a + 3d)'
        ),
        step(
          'Use the sum condition to find a directly.',
          'நான்கு உறுப்புகளின் கூடுதல் 28 என்ற நிபந்தனையிலிருந்து a-இன் மதிப்பைக் காண்க.',
          '(a − 3d) + (a − d) + (a + d) + (a + 3d) = 28 ⇒ 4a = 28 ⇒ a = 7',
          '\\begin{aligned} (a - 3d) + (a - d) + (a + d) + (a + 3d) &= 28 \\\\ 4a &= 28 \\implies a = 7 \\end{aligned}'
        ),
        step(
          'Expand the sum of squares, note that −6ad, −2ad, +2ad, +6ad cancel out, substitute a = 7, and solve for d.',
          'வர்க்கங்களின் கூடுதல் 276 என்பதை விரித்து, −6ad, −2ad, +2ad, +6ad நீங்கிய பின் a = 7 பிரதியிட்டு d காண்க.',
          '4a² + 20d² = 276 ⇒ 4(49) + 20d² = 276 ⇒ 20d² = 80 ⇒ d² = 4 ⇒ d = ±2',
          '\\begin{aligned} (a - 3d)^2 + (a - d)^2 + (a + d)^2 + (a + 3d)^2 &= 276 \\\\ 4a^2 + 20d^2 &= 276 \\\\ 4(7)^2 + 20d^2 &= 276 \\implies 196 + 20d^2 = 276 \\\\ 20d^2 &= 80 \\implies d^2 = 4 \\implies d = \\pm 2 \\end{aligned}'
        ),
        step(
          'Substitute a = 7 and d = 2 (giving 1, 5, 9, 13) or d = −2 (giving 13, 9, 5, 1) — the same four numbers in ascending or descending order.',
          'a = 7, d = 2 எனில் 1, 5, 9, 13 எனவும், d = −2 எனில் 13, 9, 5, 1 எனவும் அதே நான்கு எண்கள் கிடைக்கும்.',
          'd = 2 ⇒ 1, 5, 9, 13;  d = −2 ⇒ 13, 9, 5, 1',
          '\\begin{aligned} d = 2 &: 7 - 6,\\; 7 - 2,\\; 7 + 2,\\; 7 + 6 \\implies 1,\\; 5,\\; 9,\\; 13 \\\\ d = -2 &: 13,\\; 9,\\; 5,\\; 1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Choosing symmetric terms with step 2d (for an even count of terms) avoids messy quadratic systems. Always double-check both given conditions: 1 + 5 + 9 + 13 = 28 and 1² + 5² + 9² + 13² = 1 + 25 + 81 + 169 = 276.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரட்டை எண்ணிக்கையிலான அடுத்தடுத்த உறுப்புகளுக்கு 2d இடைவெளியில் சமச்சீர் உறுப்புகளைத் தேர்ந்தெடுப்பது கணக்கீட்டைப் பெரிதும் எளிதாக்கும். சரிபார்ப்பு: 1 + 5 + 9 + 13 = 28 மற்றும் 1² + 5² + 9² + 13² = 1 + 25 + 81 + 169 = 276.',
          'Check: 1 + 5 + 9 + 13 = 28;  1 + 25 + 81 + 169 = 276',
          '1 + 5 + 9 + 13 = 28,\\qquad 1^2 + 5^2 + 9^2 + 13^2 = 1 + 25 + 81 + 169 = 276'
        )
      ],
      answer: '1, 5, 9 and 13',
      answerTa: '1, 5, 9 மற்றும் 13',
      answerLatex: '1,\\; 5,\\; 9,\\; 13',
      difficulty: { level: 'medium', basis: 'Symmetric 4-term A.P. parameterization reducing a quadratic system to a pure square.' },
      reference: ref(60, 66, 61, 67)
    }
  ];

  const existingIds = new Set(grade.items.map((item) => item.id));

  for (const ex of rawExamples) {
    const id = `c10-2-example-2-${ex.n}`;
    const item = {
      id,
      classNum: 10,
      chapter: '2',
      exercise: '2.examples',
      kind: 'textbook-example',
      topic: TOPIC,
      label: { en: `Example 2.${ex.n}`, ta: `எடுத்துக்காட்டு 2.${ex.n}` },
      title: ex.title,
      q: ex.q,
      steps: ex.steps,
      answer: ex.answer,
      answerTa: ex.answerTa,
      answerMath: { latex: ex.answerLatex, display: true, fallback: ex.answer },
      difficulty: ex.difficulty,
      source: SOURCE,
      reference: ex.reference,
      edition: '2025',
      translationReview: 'pending'
    };

    if (!existingIds.has(id)) {
      grade.items.push(item);
      existingIds.add(id);
    }
    if (!chapter.textbookQuestionIds.includes(id)) {
      chapter.textbookQuestionIds.push(id);
    }
  }
})();
