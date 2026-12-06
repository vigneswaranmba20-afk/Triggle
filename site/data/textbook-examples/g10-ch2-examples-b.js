/* Class 10 · Chapter 2 · Numbers and Sequences: TN SCERT 2025 Worked Examples 2.30–2.58.
 * Project EUREKA V1.0 — bilingual EN/TA solutions with ChatGPT-style KaTeX typesetting.
 * Tamil wording requires independent editorial review (translationReview: "pending").
 */
(() => {
  'use strict';

  const grade = window.TRIGGLE_CLASSES && window.TRIGGLE_CLASSES[10];
  const chapter = window.TRIGGLE_CURRICULUM && window.TRIGGLE_CURRICULUM.grades
    ?.find(g => g.grade === 10)?.chapters
    ?.find(c => String(c.number) === '2');

  if (!grade || !chapter) {
    throw new Error('Class 10 Chapter 2 examples (Part B): missing TRIGGLE_CLASSES[10] or curriculum chapter 2');
  }

  const SOURCE_URL = 'https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view';
  const TOPIC = { en: 'Numbers and Sequences', ta: 'எண்களும் தொடர்வரிசைகளும்' };

  const mkRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Ten Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const mkStep = (en, ta, eq, latex) => ({
    en,
    ta,
    eq,
    math: { latex, display: true, fallback: eq }
  });

  const mkItem = ({ n, title, q, steps, answer, answerTa, answerLatex, difficulty, ref }) => ({
    id: `c10-2-example-2-${n}`,
    classNum: 10,
    chapter: '2',
    exercise: '2.examples',
    kind: 'textbook-example',
    topic: TOPIC,
    label: { en: `Example 2.${n}`, ta: `எடுத்துக்காட்டு 2.${n}` },
    title,
    q,
    steps,
    answer,
    answerTa,
    answerMath: { latex: answerLatex, display: true, fallback: answer },
    difficulty,
    source: SOURCE_URL,
    reference: ref,
    edition: '2025',
    translationReview: 'pending'
  });

  const items = [
    // Example 2.30
    mkItem({
      n: 30,
      title: {
        en: 'Dividing ₹207 into three parts in A.P.',
        ta: '₹207-ஐக் கூட்டுத் தொடர்வரிசையில் மூன்று பாகங்களாகப் பிரித்தல்'
      },
      q: {
        en: 'A mother divides ₹207 into three parts such that the amounts are in A.P. and gives them to her three children. The product of the two least amounts that the children had is ₹4623. Find the amount received by each child.',
        ta: 'ஒரு தாய் தன்னிடம் உள்ள ₹207-ஐக் கூட்டுத் தொடர்வரிசையில் அமையும் மூன்று பாகங்களாகப் பிரித்துத் தனது மூன்று குழந்தைகளுக்கும் கொடுக்க விரும்பினார். அவற்றில் இரு சிறிய தொகைகளின் பெருக்கற்பலன் ₹4623 ஆகும். ஒவ்வொரு குழந்தையும் பெறும் தொகையினைக் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Represent three consecutive terms of an A.P. symmetrically as a − d, a, a + d (with d > 0). Use their sum to find a immediately, then use the product of the two smallest parts to solve for d.',
          'விரைவுத் தீர்வு: கூட்டுத் தொடர்வரிசையின் மூன்று அடுத்தடுத்த உறுப்புகளை a − d, a, a + d (d > 0) எனச் சமச்சீராக எடுத்துக்கொண்டு, கூடுதலிலிருந்து a-ஐயும், இரு சிறிய தொகைகளின் பெருக்கற்பலனிலிருந்து d-ஐயும் காண்க.',
          'Let parts be (a − d), a, (a + d) with d > 0',
          '\\text{Let the three parts be } (a - d),\\; a,\\; (a + d) \\quad (d > 0)'
        ),
        mkStep(
          'Set the sum of the three parts equal to ₹207. The −d and +d terms cancel out, giving the middle amount a directly.',
          'மூன்று பாகங்களின் கூடுதலை ₹207-க்குச் சமப்படுத்தவும். −d மற்றும் +d நீங்கி நடுத் தொகை a நேரடியாகக் கிடைக்கும்.',
          '(a − d) + a + (a + d) = 207 ⇒ 3a = 207 ⇒ a = 69',
          '\\begin{aligned} (a - d) + a + (a + d) &= 207 \\\\ 3a &= 207 \\\\ a &= \\dfrac{207}{3} = 69 \\end{aligned}'
        ),
        mkStep(
          'Since d > 0, the two least amounts are (a − d) and a. Substitute a = 69 into their product equal to 4623 and solve for d.',
          'd > 0 என்பதால் இரு சிறிய தொகைகள் (a − d) மற்றும் a ஆகும். அவற்றின் பெருக்கற்பலன் 4623 என்பதில் a = 69 எனப் பிரதியிட்டு d-ஐக் காண்க.',
          '(69 − d) × 69 = 4623 ⇒ 69 − d = 67 ⇒ d = 2',
          '\\begin{aligned} (a - d)a &= 4623 \\\\ (69 - d) \\cdot 69 &= 4623 \\\\ 69 - d &= \\dfrac{4623}{69} = 67 \\\\ d &= 69 - 67 = 2 \\end{aligned}'
        ),
        mkStep(
          'Substitute a = 69 and d = 2 into (a − d), a, (a + d) to get each child’s share, and check: 67 + 69 + 71 = 207 and 67 × 69 = 4623.',
          'a = 69, d = 2 என (a − d), a, (a + d)-இல் பிரதியிட்டு ஒவ்வொரு குழந்தையின் பங்கையும் காண்க. சரிபார்ப்பு: 67 + 69 + 71 = 207 மற்றும் 67 × 69 = 4623.',
          '₹(69 − 2), ₹69, ₹(69 + 2) = ₹67, ₹69, ₹71',
          '\\begin{aligned} a - d &= 69 - 2 = 67 \\\\ a &= 69 \\\\ a + d &= 69 + 2 = 71 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Why choose a − d, a, a + d instead of a, a + d, a + 2d? The symmetric choice makes the common difference cancel in the sum (3a = 207), turning a two-variable system into two simple one-step equations.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — a, a + d, a + 2d என்பதற்குப் பதிலாக a − d, a, a + d என ஏன் எடுத்துக்கொள்கிறோம்? சமச்சீர் வடிவில் கூடுதல் காணும்போது d தானாகவே நீங்கி 3a = 207 என எளிதாக a கிடைக்கிறது.',
          'Sum = 3a (independent of d); check: 67 + 69 + 71 = 207, 67 × 69 = 4623',
          '\\text{Check: } 67 + 69 + 71 = 207, \\quad 67 \\times 69 = 4623'
        )
      ],
      answer: '₹67, ₹69 and ₹71',
      answerTa: '₹67, ₹69 மற்றும் ₹71',
      answerLatex: '\\text{Rs. }67,\\; \\text{Rs. }69 \\text{ and } \\text{Rs. }71',
      difficulty: {
        level: 'easy',
        basis: 'Uses symmetric 3-term A.P. representation to isolate the middle term and common difference in two linear steps.'
      },
      ref: mkRef(61, 67, 62, 68)
    }),

    // Example 2.31
    mkItem({
      n: 31,
      title: {
        en: 'Sum of first 15 terms of a fractional A.P.',
        ta: 'பின்னக் கூட்டுத் தொடர்வரிசையின் முதல் 15 உறுப்புகளின் கூடுதல்'
      },
      q: {
        en: 'Find the sum of first 15 terms of the A.P. 8, 7 1/4, 6 1/2, 5 3/4, ...',
        ta: '8, 7 1/4, 6 1/2, 5 3/4, ... என்ற கூட்டுத் தொடர்வரிசையின் முதல் 15 உறுப்புகளின் கூடுதல் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Identify the first term a and negative fractional common difference d, then substitute n = 15 into S_n = (n/2)[2a + (n − 1)d].',
          'விரைவுத் தீர்வு: முதல் உறுப்பு a மற்றும் பின்னப் பொது வித்தியாசம் d ஆகியவற்றைக் கண்டறிந்து, S_n = (n/2)[2a + (n − 1)d] சூத்திரத்தில் n = 15 எனப் பிரதியிடவும்.',
          'a = 8, d = 7 1/4 − 8 = −3/4, n = 15',
          'a = 8, \\quad d = 7\\dfrac{1}{4} - 8 = \\dfrac{29}{4} - \\dfrac{32}{4} = -\\dfrac{3}{4}, \\quad n = 15'
        ),
        mkStep(
          'Write the sum formula for the first n terms of an A.P. and substitute a = 8, d = −3/4, and n = 15.',
          'கூட்டுத் தொடர்வரிசையின் முதல் n உறுப்புகளின் கூடுதல் சூத்திரத்தில் a = 8, d = −3/4, n = 15 எனப் பிரதியிடவும்.',
          'S_15 = (15/2)[2(8) + (15 − 1)(−3/4)]',
          '\\begin{aligned} S_n &= \\dfrac{n}{2}\\bigl[2a + (n - 1)d\\bigr] \\\\ S_{15} &= \\dfrac{15}{2}\\left[2(8) + (15 - 1)\\left(-\\dfrac{3}{4}\\right)\\right] \\end{aligned}'
        ),
        mkStep(
          'Simplify inside the brackets carefully: 14 × (−3/4) = −21/2, then subtract from 16 and multiply by 15/2.',
          'அடைப்புக்குறிக்குள் உள்ளதைச் சுருக்கவும்: 14 × (−3/4) = −21/2; பின்னர் 16-இலிருந்து கழித்து 15/2-ஆல் பெருக்கவும்.',
          'S_15 = (15/2)[16 − 21/2] = (15/2)(11/2) = 165/4',
          '\\begin{aligned} S_{15} &= \\dfrac{15}{2}\\left[16 - \\dfrac{21}{2}\\right] \\\\ &= \\dfrac{15}{2} \\times \\dfrac{32 - 21}{2} \\\\ &= \\dfrac{15}{2} \\times \\dfrac{11}{2} = \\dfrac{165}{4} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Because d = −3/4 is negative, the terms steadily decrease and eventually turn negative (t_12 = −1/4), yet the earlier positive terms outweigh the last four negative terms so S_15 = 165/4 = 41.25 stays positive.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொது வித்தியாசம் d = −3/4 குறை எண்ணாக இருப்பதால் உறுப்புகள் குறைந்து 12-வது உறுப்பிலிருந்து குறை எண்களாக மாறுகின்றன; எனினும் தொடக்க மிகை உறுப்புகள் அதிகமாக இருப்பதால் S_15 = 165/4 மிகையாகவே உள்ளது.',
          't_15 = 8 + 14(−3/4) = −5/2; S_15 = (15/2)(8 − 5/2) = 165/4',
          't_{15} = 8 + 14\\left(-\\dfrac{3}{4}\\right) = -\\dfrac{5}{2} \\implies S_{15} = \\dfrac{15}{2}\\left(8 - \\dfrac{5}{2}\\right) = \\dfrac{165}{4}'
        )
      ],
      answer: '165/4',
      answerTa: '165/4',
      answerLatex: '\\dfrac{165}{4}',
      difficulty: {
        level: 'easy',
        basis: 'Direct application of the A.P. sum formula with a negative fractional common difference.'
      },
      ref: mkRef(63, 69, 64, 70)
    }),

    // Example 2.32
    mkItem({
      n: 32,
      title: {
        en: 'Sum of a finite decimal A.P. series',
        ta: 'முடிவுறு தசமக் கூட்டுத் தொடரின் கூடுதல்'
      },
      q: {
        en: 'Find the sum of 0.40 + 0.43 + 0.46 + ... + 1.',
        ta: '0.40 + 0.43 + 0.46 + ... + 1 என்ற தொடரின் கூடுதல் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: The first term a, common difference d, and last term l are known, while n is unknown. First find n = [(l − a)/d] + 1, then compute S_n = (n/2)(a + l).',
          'விரைவுத் தீர்வு: முதல் உறுப்பு a, பொது வித்தியாசம் d, கடைசி உறுப்பு l தெரியும்; n தெரியாது. முதலில் n = [(l − a)/d] + 1 எனக் கண்டு, பின்னர் S_n = (n/2)(a + l) சூத்திரத்தைப் பயன்படுத்துக.',
          'a = 0.40, d = 0.43 − 0.40 = 0.03, l = 1',
          'a = 0.40, \\quad d = 0.43 - 0.40 = 0.03, \\quad l = 1'
        ),
        mkStep(
          'Compute the number of terms n using n = [(l − a)/d] + 1.',
          'n = [(l − a)/d] + 1 என்ற சூத்திரத்தைப் பயன்படுத்தி உறுப்புகளின் எண்ணிக்கை n-ஐக் காண்க.',
          'n = [(1 − 0.40) / 0.03] + 1 = (0.60 / 0.03) + 1 = 20 + 1 = 21',
          '\\begin{aligned} n &= \\left(\\dfrac{l - a}{d}\\right) + 1 \\\\ &= \\left(\\dfrac{1 - 0.40}{0.03}\\right) + 1 = \\dfrac{0.60}{0.03} + 1 = 20 + 1 = 21 \\end{aligned}'
        ),
        mkStep(
          'Now substitute n = 21, a = 0.40, and l = 1 into the last-term sum formula S_n = (n/2)(a + l).',
          'இப்போது n = 21, a = 0.40, l = 1 ஆகியவற்றை S_n = (n/2)(a + l) சூத்திரத்தில் பிரதியிடவும்.',
          'S_21 = (21/2)(0.40 + 1) = (21/2)(1.40) = 21 × 0.70 = 14.7',
          '\\begin{aligned} S_{21} &= \\dfrac{21}{2}(0.40 + 1) \\\\ &= \\dfrac{21}{2}(1.40) = 21 \\times 0.70 = 14.7 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice why the "+1" in n = (l − a)/d + 1 is essential: 0.60 / 0.03 = 20 counts the 20 gaps between consecutive terms, and 20 gaps connect 21 fenceposts (terms). Also, the average of every A.P. is (a + l)/2 = 0.70, so 21 × 0.70 = 14.7.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (l − a)/d = 20 என்பது உறுப்புகளுக்கு இடையேயான 20 இடைவெளிகளை மட்டுமே குறிக்கும்; இரு முனை உறுப்புகளையும் சேர்க்க "+1" கூட்டி n = 21 எனப் பெறுகிறோம். மேலும் சராசரி (a + l)/2 = 0.70 என்பதால் 21 × 0.70 = 14.7.',
          'Average term = (0.40 + 1)/2 = 0.70; Total = 21 × 0.70 = 14.7',
          '\\text{Average} = \\dfrac{0.40 + 1}{2} = 0.70 \\implies S_{21} = 21 \\times 0.70 = 14.7'
        )
      ],
      answer: '14.7',
      answerTa: '14.7',
      answerLatex: '14.7',
      difficulty: {
        level: 'easy',
        basis: 'Two-step finite A.P. sum: find term count n from the last term, then apply S_n = (n/2)(a + l).'
      },
      ref: mkRef(64, 70, 64, 70)
    }),

    // Example 2.33
    mkItem({
      n: 33,
      title: {
        en: 'Finding number of terms for a given A.P. sum',
        ta: 'கொடுக்கப்பட்ட கூடுதலுக்குத் தேவையான உறுப்புகளின் எண்ணிக்கை'
      },
      q: {
        en: 'How many terms of the series 1 + 5 + 9 + ... must be taken so that their sum is 190?',
        ta: '1 + 5 + 9 + ... என்ற தொடரில் எத்தனை உறுப்புகளைக் கூட்டினால் கூடுதல் 190 கிடைக்கும்?'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Set S_n = 190 with a = 1 and d = 4, simplify to a quadratic equation in n, factor it, and keep only the positive integer root.',
          'விரைவுத் தீர்வு: a = 1, d = 4 எனக் கொண்டு S_n = 190-இல் பிரதியிட்டு n-இல் இருபடிச் சமன்பாட்டை உருவாக்கி, காரணிப்படுத்தி மிகை முழு எண்ணை மட்டும் தேர்ந்தெடுக்கவும்.',
          'a = 1, d = 5 − 1 = 4, S_n = 190',
          'a = 1, \\quad d = 5 - 1 = 4, \\quad S_n = 190'
        ),
        mkStep(
          'Substitute a = 1 and d = 4 into S_n = (n/2)[2a + (n − 1)d] = 190 and simplify.',
          'S_n = (n/2)[2a + (n − 1)d] = 190 என்ற சமன்பாட்டில் a = 1, d = 4 எனப் பிரதியிட்டுச் சுருக்கவும்.',
          '(n/2)[2(1) + (n − 1)(4)] = 190 ⇒ n(4n − 2) = 380 ⇒ 2n² − n − 190 = 0',
          '\\begin{aligned} \\dfrac{n}{2}\\bigl[2(1) + (n - 1)(4)\\bigr] &= 190 \\\\ n(4n - 2) &= 380 \\\\ 4n^2 - 2n - 380 &= 0 \\\\ 2n^2 - n - 190 &= 0 \\end{aligned}'
        ),
        mkStep(
          'Factor 2n² − n − 190 = 0 by splitting the middle term (−20n + 19n) and solve for n.',
          '2n² − n − 190 = 0 என்பதை நடு உறுப்பைப் பிரித்து (−20n + 19n) காரணிப்படுத்தி n-ஐக் காண்க.',
          '(n − 10)(2n + 19) = 0 ⇒ n = 10 or n = −19/2',
          '\\begin{aligned} 2n^2 - 20n + 19n - 190 &= 0 \\\\ 2n(n - 10) + 19(n - 10) &= 0 \\\\ (n - 10)(2n + 19) &= 0 \\\\ n = 10 \\quad &\\text{or} \\quad n = -\\dfrac{19}{2} \\end{aligned}'
        ),
        mkStep(
          'Reject n = −19/2 because the number of terms must be a positive integer. Therefore, n = 10.',
          'உறுப்புகளின் எண்ணிக்கை மிகை முழு எண்ணாக இருக்க வேண்டும் என்பதால் n = −19/2 பொருந்தாது. எனவே n = 10.',
          'n = 10 (since n = −19/2 is impossible)',
          'n = 10 \\quad \\left(\\text{since } n \\in \\mathbb{N},\\; n \\neq -\\dfrac{19}{2}\\right)'
        ),
        mkStep(
          'Understand Deeply — Every A.P. sum S_n is quadratic in n (here S_n = 2n² − n). Because all terms of 1 + 5 + 9 + ... are positive, S_n strictly increases with n, so there is exactly one valid positive integer solution.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கூட்டுத் தொடரின் கூடுதல் S_n = 2n² − n என்பது n-இல் ஓர் இருபடிச் சார்பு. இங்கு அனைத்து உறுப்புகளும் மிகை என்பதால் கூடுதல் தொடர்ந்து அதிகரிக்கும்; ஆகவே ஒரே ஒரு மிகை முழு எண் தீர்வு (n = 10) மட்டுமே உண்டு.',
          'Check: 2(10)² − 10 = 200 − 10 = 190',
          '\\text{Check: } S_{10} = 2(10)^2 - 10 = 200 - 10 = 190'
        )
      ],
      answer: '10',
      answerTa: '10',
      answerLatex: 'n = 10',
      difficulty: {
        level: 'medium',
        basis: 'Requires forming and factoring a quadratic equation from the A.P. sum formula and filtering out the non-natural root.'
      },
      ref: mkRef(64, 70, 65, 71)
    }),

    // Example 2.34
    mkItem({
      n: 34,
      title: {
        en: 'Finding d and S_21 from t_13 and S_13',
        ta: 't_13 மற்றும் S_13-இலிருந்து d மற்றும் S_21 காணுதல்'
      },
      q: {
        en: 'The 13th term of an A.P. is 3 and the sum of first 13 terms is 234. Find the common difference and the sum of first 21 terms.',
        ta: 'ஒரு கூட்டுத் தொடர்வரிசையின் 13-வது உறுப்பு 3 மற்றும் முதல் 13 உறுப்புகளின் கூடுதல் 234 எனில், கூட்டுத் தொடர்வரிசையின் பொது வித்தியாசம் மற்றும் முதல் 21 உறுப்புகளின் கூடுதல் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Translate t_13 = 3 and S_13 = 234 into two linear equations in a and d. Solve them simultaneously for a and d, then substitute into S_21.',
          'விரைவுத் தீர்வு: t_13 = 3 மற்றும் S_13 = 234 ஆகியவற்றிலிருந்து a, d-இல் இரு நேரியல் சமன்பாடுகளை அமைத்துத் தீர்த்து, பின்னர் S_21-ஐக் காண்க.',
          't_13 = a + 12d = 3 ...(1); S_13 = (13/2)(2a + 12d) = 234',
          '\\begin{aligned} t_{13} &= a + 12d = 3 \\quad &(1) \\\\ S_{13} &= \\dfrac{13}{2}(2a + 12d) = 234 \\end{aligned}'
        ),
        mkStep(
          'Simplify the sum equation by dividing both sides by 13/2 to obtain 2a + 12d = 36.',
          'கூடுதல் சமன்பாட்டின் இருபுறமும் 13/2-ஆல் வகுத்து 2a + 12d = 36 என எளிமைப்படுத்தவும்.',
          '2a + 12d = (234 × 2) / 13 = 36 ...(2)',
          '2a + 12d = \\dfrac{234 \\times 2}{13} = 36 \\quad (2)'
        ),
        mkStep(
          'Subtract equation (1) from equation (2) to eliminate 12d and find a directly, then substitute a = 33 back into (1) to find d.',
          'சமன்பாடு (2)-இலிருந்து (1)-ஐக் கழித்து 12d-ஐ நீக்கி a-ஐக் கண்டு, அதை (1)-இல் பிரதியிட்டு d-ஐக் காண்க.',
          '(2a + 12d) − (a + 12d) = 36 − 3 ⇒ a = 33; 33 + 12d = 3 ⇒ d = −30/12 = −5/2',
          '\\begin{aligned} (2) - (1) &: \\; a = 36 - 3 = 33 \\\\ \\text{In } (1) &: \\; 33 + 12d = 3 \\implies 12d = -30 \\implies d = -\\dfrac{5}{2} \\end{aligned}'
        ),
        mkStep(
          'Compute the sum of the first 21 terms using S_21 = (21/2)[2a + 20d].',
          'S_21 = (21/2)[2a + 20d] சூத்திரத்தில் a = 33, d = −5/2 எனப் பிரதியிட்டு முதல் 21 உறுப்புகளின் கூடுதலைக் காண்க.',
          'S_21 = (21/2)[2(33) + 20(−5/2)] = (21/2)(66 − 50) = (21/2)(16) = 168',
          '\\begin{aligned} S_{21} &= \\dfrac{21}{2}\\left[2(33) + (21 - 1)\\left(-\\dfrac{5}{2}\\right)\\right] \\\\ &= \\dfrac{21}{2}(66 - 50) = \\dfrac{21}{2} \\times 16 = 168 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice a quick shortcut: S_13 = (13/2)(a + t_13) = 234 gives a + 3 = 36, so a = 33 immediately! Whenever both t_n and S_n are given for the same n, S_n = (n/2)(a + t_n) finds a in one line.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரே n-க்கு t_n மற்றும் S_n கொடுக்கப்பட்டால் S_n = (n/2)(a + t_n) சூத்திரத்தைப் பயன்படுத்துவது மிக விரைவான வழி: (13/2)(a + 3) = 234 ⇒ a = 33.',
          'Shortcut: (13/2)(a + 3) = 234 ⇒ a + 3 = 36 ⇒ a = 33',
          'S_{13} = \\dfrac{13}{2}(a + t_{13}) = 234 \\implies a + 3 = 36 \\implies a = 33'
        )
      ],
      answer: 'Common difference d = −5/2; Sum of first 21 terms S_21 = 168',
      answerTa: 'பொது வித்தியாசம் d = −5/2; முதல் 21 உறுப்புகளின் கூடுதல் S_21 = 168',
      answerLatex: 'd = -\\dfrac{5}{2}, \\quad S_{21} = 168',
      difficulty: {
        level: 'medium',
        basis: 'Solves a two-variable linear system from t_13 and S_13 before evaluating S_21.'
      },
      ref: mkRef(64, 70, 65, 71)
    }),

    // Example 2.35
    mkItem({
      n: 35,
      title: {
        en: 'Finding the 17th term from the sum formula S_n',
        ta: 'S_n சூத்திரத்திலிருந்து 17-வது உறுப்பைக் காணுதல்'
      },
      q: {
        en: 'In an A.P. the sum of first n terms is (5n²)/2 + (3n)/2. Find the 17th term.',
        ta: 'ஒரு கூட்டுத் தொடர்வரிசையில் முதல் n உறுப்புகளின் கூடுதல் (5n²)/2 + (3n)/2 எனில், 17-வது உறுப்பைக் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Use the fundamental relation t_n = S_n − S_{n−1}. Compute S_17 and S_16 from the given formula, then subtract to get t_17.',
          'விரைவுத் தீர்வு: t_n = S_n − S_{n−1} என்ற அடிப்படைத் தொடர்பைப் பயன்படுத்துக. கொடுக்கப்பட்ட சூத்திரத்தில் S_17 மற்றும் S_16 ஆகியவற்றைக் கணக்கிட்டு கழித்தால் t_17 கிடைக்கும்.',
          't_17 = S_17 − S_16, where S_n = 5n²/2 + 3n/2',
          't_{17} = S_{17} - S_{16}, \\quad S_n = \\dfrac{5n^2}{2} + \\dfrac{3n}{2}'
        ),
        mkStep(
          'Evaluate S_17 by substituting n = 17 into S_n.',
          'S_n சூத்திரத்தில் n = 17 எனப் பிரதியிட்டு S_17-ஐக் கணக்கிடுக.',
          'S_17 = [5(17²)]/2 + [3(17)]/2 = 1445/2 + 51/2 = 1496/2 = 748',
          '\\begin{aligned} S_{17} &= \\dfrac{5(17)^2}{2} + \\dfrac{3(17)}{2} \\\\ &= \\dfrac{1445}{2} + \\dfrac{51}{2} = \\dfrac{1496}{2} = 748 \\end{aligned}'
        ),
        mkStep(
          'Evaluate S_16 by substituting n = 16 into S_n.',
          'S_n சூத்திரத்தில் n = 16 எனப் பிரதியிட்டு S_16-ஐக் கணக்கிடுக.',
          'S_16 = [5(16²)]/2 + [3(16)]/2 = 1280/2 + 48/2 = 1328/2 = 664',
          '\\begin{aligned} S_{16} &= \\dfrac{5(16)^2}{2} + \\dfrac{3(16)}{2} \\\\ &= \\dfrac{1280}{2} + \\dfrac{48}{2} = \\dfrac{1328}{2} = 664 \\end{aligned}'
        ),
        mkStep(
          'Subtract S_16 from S_17 to isolate the 17th term.',
          'S_17-இலிருந்து S_16-ஐக் கழித்து 17-வது உறுப்பைப் பெறுக.',
          't_17 = S_17 − S_16 = 748 − 664 = 84',
          't_{17} = S_{17} - S_{16} = 748 - 664 = 84'
        ),
        mkStep(
          'Understand Deeply — For any S_n = An² + Bn, the general term is t_n = 2An + (B − A). Here A = 5/2 and B = 3/2, so t_n = 5n − 1, which confirms t_17 = 5(17) − 1 = 84 (and shows a = 4, d = 5).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — S_n = An² + Bn எனில், பொது உறுப்பு t_n = 2An + (B − A) ஆகும். இங்கு A = 5/2, B = 3/2 என்பதால் t_n = 5n − 1; இதனால் t_17 = 5(17) − 1 = 84 என்பது உறுதிப்படுத்தப்படுகிறது.',
          'General term: t_n = 5n − 1 ⇒ t_17 = 5(17) − 1 = 84',
          't_n = S_n - S_{n-1} = 5n - 1 \\implies t_{17} = 5(17) - 1 = 84'
        )
      ],
      answer: '84',
      answerTa: '84',
      answerLatex: 't_{17} = 84',
      difficulty: {
        level: 'easy',
        basis: 'Applies the telescoping identity t_n = S_n − S_{n−1} directly to a quadratic sum formula.'
      },
      ref: mkRef(65, 71, 65, 71)
    }),

    // Example 2.36
    mkItem({
      n: 36,
      title: {
        en: 'Sum of multiples of 7 between 300 and 600',
        ta: '300-க்கும் 600-க்கும் இடையே 7-ஆல் வகுபடும் எண்களின் கூடுதல்'
      },
      q: {
        en: 'Find the sum of all natural numbers between 300 and 600 which are divisible by 7.',
        ta: '300-க்கும் 600-க்கும் இடையே 7-ஆல் வகுபடும் அனைத்து இயல் எண்களின் கூடுதல் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Find the first multiple of 7 greater than 300 and the last multiple of 7 less than 600. Count how many terms exist with d = 7, then use S_n = (n/2)(a + l).',
          'விரைவுத் தீர்வு: 300-க்கு மேற்பட்ட முதல் 7-இன் மடங்கையும் 600-க்கு குறைவான கடைசி 7-இன் மடங்கையும் கண்டறிந்து, உறுப்புகளின் எண்ணிக்கை n-ஐக் கணக்கிட்டு S_n = (n/2)(a + l) சூத்திரத்தைப் பயன்படுத்துக.',
          '300 = 7(42) + 6 ⇒ a = 301; 600 = 7(85) + 5 ⇒ l = 595; d = 7',
          '\\begin{aligned} 300 &= 7(42) + 6 \\implies a = 301 \\\\ 600 &= 7(85) + 5 \\implies l = 595, \\quad d = 7 \\end{aligned}'
        ),
        mkStep(
          'List the resulting A.P. series and find the number of terms n using n = [(l − a)/d] + 1.',
          'கிடைக்கும் கூட்டுத் தொடரை எழுதி, n = [(l − a)/d] + 1 சூத்திரத்தின் மூலம் உறுப்புகளின் எண்ணிக்கையைக் காண்க.',
          '301 + 308 + 315 + ... + 595; n = [(595 − 301)/7] + 1 = 294/7 + 1 = 43',
          '\\begin{aligned} n &= \\left(\\dfrac{l - a}{d}\\right) + 1 \\\\ &= \\left(\\dfrac{595 - 301}{7}\\right) + 1 = \\dfrac{294}{7} + 1 = 42 + 1 = 43 \\end{aligned}'
        ),
        mkStep(
          'Apply the finite A.P. sum formula S_n = (n/2)(a + l) for n = 43.',
          'n = 43-க்கு கூட்டுத் தொடர் கூடுதல் சூத்திரம் S_n = (n/2)(a + l)-ஐப் பயன்படுத்துக.',
          'S_43 = (43/2)(301 + 595) = (43/2)(896) = 43 × 448 = 19264',
          '\\begin{aligned} S_{43} &= \\dfrac{43}{2}(301 + 595) \\\\ &= \\dfrac{43}{2}(896) = 43 \\times 448 = 19264 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice that 301 = 7 × 43 and 595 = 7 × 85, so we are summing 7 × (43 + 44 + ... + 85). The number of integers from 43 to 85 inclusive is 85 − 43 + 1 = 43, giving an instant sanity check on n.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 301 = 7 × 43 மற்றும் 595 = 7 × 85 என்பதால், 43 முதல் 85 வரை உள்ள 85 − 43 + 1 = 43 முழு எண்களின் கூடுதலை 7-ஆல் பெருக்குவதற்குச் சமம். இது n = 43 என்பதை விரைவாக உறுதிசெய்கிறது.',
          '7 × (43 + 44 + ... + 85) = 7 × 43 × 64 = 19264',
          '7\\sum_{k=43}^{85} k = 7 \\times \\dfrac{43(43 + 85)}{2} = 7 \\times 43 \\times 64 = 19264'
        )
      ],
      answer: '19264',
      answerTa: '19264',
      answerLatex: '19264',
      difficulty: {
        level: 'easy',
        basis: 'Standard divisibility-range A.P. problem requiring boundary multiples, term count, and finite sum.'
      },
      ref: mkRef(65, 71, 66, 72)
    }),

    // Example 2.37
    mkItem({
      n: 37,
      title: {
        en: 'Counting alternating triangular mosaic tiles',
        ta: 'சமபக்க முக்கோணத் தரையோடுகளின் எண்ணிக்கை காணுதல்'
      },
      q: {
        en: 'A mosaic is designed in the shape of an equilateral triangle, 12 ft on each side. Each tile in the mosaic is in the shape of an equilateral triangle of 12 inch side. The tiles alternate in colour (white upright tiles and blue inverted tiles) as shown in the figure. Find the number of tiles of each colour and total number of tiles in the mosaic.',
        ta: 'சிறிய தரையோடுகளைக் கொண்டு 12 அடி பக்க அளவுள்ள சமபக்க முக்கோணத் தரையோடுகள் (Mosaic) அமைக்கப்படுகிறது. அவற்றில் உள்ள ஒவ்வொரு தரையோடும் 12 அங்குல அளவிலான சமபக்க முக்கோண வடிவில் உள்ளது. சிறிய தரையோடுகளின் வண்ணங்கள் படத்தில் காண்பிக்கப்பட்டுள்ளது போல (வெள்ளை மற்றும் நீலம்) மாறி மாறி உள்ளன. ஒவ்வொரு வண்ணத்திலும் உள்ள தரையோடுகளின் எண்ணிக்கை மற்றும் கொடுக்கப்பட்ட அமைப்பில் உள்ள மொத்த தரையோடுகளின் எண்ணிக்கை காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Convert 12 inches to 1 foot so the 12 ft triangle has 12 horizontal rows. Count white tiles (1, 2, ..., 12) and blue tiles (0, 1, ..., 11) as two A.P.s, sum each, and add them for the total.',
          'விரைவுத் தீர்வு: 12 அங்குலம் = 1 அடி என்பதால் 12 அடி முக்கோணத்தில் 12 வரிசைகள் இருக்கும். வெள்ளை ஓடுகள் (1, 2, ..., 12) மற்றும் நீல ஓடுகள் (0, 1, ..., 11) ஆகிய இரு கூட்டுத் தொடர்களின் கூடுதலையும் மொத்தத்தையும் காண்க.',
          '12 inches = 1 ft ⇒ 12 rows; White: 1, 2, ..., 12; Blue: 0, 1, ..., 11',
          '\\text{Rows} = \\dfrac{12\\text{ ft}}{1\\text{ ft}} = 12; \\quad \\text{White: } 1,2,\\dots,12; \\quad \\text{Blue: } 0,1,\\dots,11'
        ),
        mkStep(
          'Sum the number of white (upright) tiles across the 12 rows using S_n = (n/2)(a + l).',
          '12 வரிசைகளில் உள்ள வெள்ளை நிறத் தரையோடுகளின் எண்ணிக்கையை S_n = (n/2)(a + l) மூலம் காண்க.',
          'White tiles = 1 + 2 + ... + 12 = (12/2)(1 + 12) = 6 × 13 = 78',
          '\\text{White tiles} = 1 + 2 + \\dots + 12 = \\dfrac{12}{2}(1 + 12) = 78'
        ),
        mkStep(
          'Sum the number of blue (inverted) tiles across the 12 rows (0 in row 1 up to 11 in row 12).',
          '12 வரிசைகளில் உள்ள நீல நிறத் தரையோடுகளின் எண்ணிக்கையைக் காண்க (முதல் வரிசையில் 0 முதல் 12-வது வரிசையில் 11 வரை).',
          'Blue tiles = 0 + 1 + 2 + ... + 11 = (12/2)(0 + 11) = 6 × 11 = 66',
          '\\text{Blue tiles} = 0 + 1 + 2 + \\dots + 11 = \\dfrac{12}{2}(0 + 11) = 66'
        ),
        mkStep(
          'Add the white and blue tile counts to get the total number of tiles in the mosaic.',
          'வெள்ளை மற்றும் நீல ஓடுகளின் எண்ணிக்கையைக் கூட்டி மொத்த தரையோடுகளின் எண்ணிக்கையைக் காண்க.',
          'Total tiles = 78 + 66 = 144',
          '\\text{Total tiles} = 78 + 66 = 144'
        ),
        mkStep(
          'Understand Deeply — Scaling an equilateral triangle’s side length by 12 multiplies its area by 12² = 144! That geometric area-scaling law independently confirms the total tile count 78 + 66 = 144, and row k contains k + (k − 1) = 2k − 1 tiles (odd numbers summing to 12²).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சமபக்க முக்கோணத்தின் பக்க அளவு 12 மடங்காகும்போது பரப்பளவு 12² = 144 மடங்காகும். ஒவ்வொரு k-வது வரிசையிலும் 2k − 1 ஓடுகள் (ஒற்றை எண்கள்) இருப்பதால் கூடுதல் 12² = 144 என்பது வடிவியல் ரீதியாகவும் உறுதிப்படுத்தப்படுகிறது.',
          'Area scale = (12 ft / 1 ft)² = 12² = 144 = 78 + 66',
          '\\sum_{k=1}^{12} (2k - 1) = 12^2 = 144 = 78 + 66'
        )
      ],
      answer: 'White tiles = 78, Blue tiles = 66, Total tiles = 144',
      answerTa: 'வெள்ளை தரையோடுகள் = 78, நீல தரையோடுகள் = 66, மொத்த தரையோடுகள் = 144',
      answerLatex: '\\text{White} = 78,\\; \\text{Blue} = 66,\\; \\text{Total} = 144',
      difficulty: {
        level: 'medium',
        basis: 'Requires translating a geometric tiling pattern into two paired A.P.s and verifying via area scaling.'
      },
      ref: mkRef(65, 71, 66, 72)
    }),

    // Example 2.38
    mkItem({
      n: 38,
      title: {
        en: 'Finding Senthil’s balanced house number (1 to 49)',
        ta: '1 முதல் 49 வரை கதவிலக்கங்களில் செந்திலின் வீட்டு எண் காணுதல்'
      },
      q: {
        en: 'The houses of a street are numbered from 1 to 49. Senthil’s house is numbered such that the sum of numbers of the houses prior to Senthil’s house is equal to the sum of numbers of the houses following Senthil’s house. Find Senthil’s house number.',
        ta: 'ஒரு தெருவிலுள்ள வீடுகளுக்கு 1 முதல் 49 வரை தொடர்ச்சியாகக் கதவிலக்கம் வழங்கப்பட்டுள்ளது. செந்திலின் வீட்டிற்கு முன்னதாக உள்ள வீடுகளின் கதவிலக்கங்களின் கூட்டுத்தொகையானது செந்திலின் வீட்டிற்குப் பின்னதாக உள்ள வீடுகளின் கதவிலக்கங்களின் கூட்டுத்தொகைக்குச் சமம் எனில் செந்திலின் வீட்டுக் கதவிலக்கத்தைக் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Let Senthil’s house number be x. Equate the sum 1 + 2 + ... + (x − 1) to the remaining sum (x + 1) + ... + 49 written as S_49 − S_x, and solve for x.',
          'விரைவுத் தீர்வு: செந்திலின் வீட்டு எண் x என்க. 1 முதல் (x − 1) வரையிலான கூடுதலை S_49 − S_x-க்குச் சமப்படுத்தி x-ஐக் காண்க.',
          '1 + 2 + ... + (x − 1) = (x + 1) + ... + 49 = S_49 − S_x',
          '1 + 2 + \\dots + (x - 1) = (1 + 2 + \\dots + 49) - (1 + 2 + \\dots + x)'
        ),
        mkStep(
          'Apply the sum formula S_n = n(n + 1)/2 to each of the three sums.',
          'மூன்று கூடுதல்களுக்கும் S_n = n(n + 1)/2 என்ற சூத்திரத்தைப் பிரதியிடவும்.',
          '(x − 1)x / 2 = (49 × 50) / 2 − x(x + 1) / 2',
          '\\dfrac{(x - 1)x}{2} = \\dfrac{49 \\times 50}{2} - \\dfrac{x(x + 1)}{2}'
        ),
        mkStep(
          'Multiply through by 2, expand, and combine like terms to solve for x².',
          'இருபுறமும் 2-ஆல் பெருக்கி விரிவாக்கி ஒத்த உறுப்புகளைச் சேர்த்து x²-ஐக் காண்க.',
          'x² − x = 2450 − x² − x ⇒ 2x² = 2450 ⇒ x² = 1225',
          '\\begin{aligned} x^2 - x &= 2450 - x^2 - x \\\\ 2x^2 &= 2450 \\\\ x^2 &= 1225 \\end{aligned}'
        ),
        mkStep(
          'Take the positive square root (since a house number is positive): x = √1225 = 35.',
          'வீட்டுக் கதவிலக்கம் மிகை எண் என்பதால் மிகை வர்க்கமூலத்தை எடுக்கவும்: x = √1225 = 35.',
          'x = √1225 = 35',
          'x = \\sqrt{1225} = 35'
        ),
        mkStep(
          'Understand Deeply — Notice how cleanly −x cancels on both sides, leaving 2x² = 49 × 50 = 2450! Check: houses 1 to 34 sum to 34×35/2 = 595, and houses 36 to 49 sum to 14×(36 + 49)/2 = 7 × 85 = 595.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இருபுறமும் −x நீங்கி 2x² = 49 × 50 என்ற எளிய சமன்பாடு கிடைக்கிறது. சரிபார்ப்பு: 1 முதல் 34 வரை கூடுதல் 595; 36 முதல் 49 வரை கூடுதலும் 595.',
          'Check: S_34 = 595 and (36 + 37 + ... + 49) = 595',
          '\\text{Check: } \\sum_{k=1}^{34} k = 595, \\quad \\sum_{k=36}^{49} k = \\dfrac{14(36 + 49)}{2} = 595'
        )
      ],
      answer: '35',
      answerTa: '35',
      answerLatex: 'x = 35',
      difficulty: {
        level: 'medium',
        basis: 'Sets up a split-sum A.P. equation that simplifies to a pure quadratic equation x² = 1225.'
      },
      ref: mkRef(66, 72, 66, 72)
    }),

    // Example 2.39
    mkItem({
      n: 39,
      title: {
        en: 'Proving S_3 = 3(S_2 − S_1) for an A.P.',
        ta: 'கூட்டுத் தொடரில் S_3 = 3(S_2 − S_1) என நிறுவுதல்'
      },
      q: {
        en: 'The sum of first n, 2n and 3n terms of an A.P. are S_1, S_2 and S_3 respectively. Prove that S_3 = 3(S_2 − S_1).',
        ta: 'S_1, S_2 மற்றும் S_3 என்பன முறையே ஒரு கூட்டுத் தொடர்வரிசையின் முதல் n, 2n மற்றும் 3n உறுப்புகளின் கூடுதல் ஆகும். S_3 = 3(S_2 − S_1) என நிறுவுக.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Write S_1, S_2, and S_3 using the A.P. sum formula with first term a and common difference d. Compute S_2 − S_1, then multiply by 3 to match S_3.',
          'விரைவுத் தீர்வு: முதல் உறுப்பு a, பொது வித்தியாசம் d எனக் கொண்டு S_1, S_2, S_3 ஆகியவற்றை எழுதி, S_2 − S_1-ஐக் கணக்கிட்டு 3-ஆல் பெருக்கினால் S_3 கிடைக்கும் என நிறுவுக.',
          'S_1 = (n/2)[2a + (n − 1)d]; S_2 = (2n/2)[2a + (2n − 1)d]; S_3 = (3n/2)[2a + (3n − 1)d]',
          '\\begin{aligned} S_1 &= \\dfrac{n}{2}\\bigl[2a + (n - 1)d\\bigr] \\\\ S_2 &= \\dfrac{2n}{2}\\bigl[2a + (2n - 1)d\\bigr] \\\\ S_3 &= \\dfrac{3n}{2}\\bigl[2a + (3n - 1)d\\bigr] \\end{aligned}'
        ),
        mkStep(
          'Compute S_2 − S_1 by factoring out n/2 from both expressions.',
          'இரு கோவைகளிலிருந்தும் n/2-ஐப் பொதுவாக வெளியில் எடுத்து S_2 − S_1-ஐக் காண்க.',
          'S_2 − S_1 = (n/2){2[2a + (2n − 1)d] − [2a + (n − 1)d]}',
          '\\begin{aligned} S_2 - S_1 &= \\dfrac{2n}{2}\\bigl[2a + (2n - 1)d\\bigr] - \\dfrac{n}{2}\\bigl[2a + (n - 1)d\\bigr] \\\\ &= \\dfrac{n}{2}\\Bigl[4a + (4n - 2)d - 2a - (n - 1)d\\Bigr] \\end{aligned}'
        ),
        mkStep(
          'Combine the a-terms (4a − 2a = 2a) and the d-terms ((4n − 2) − (n − 1) = 3n − 1).',
          'a உறுப்புகளையும் (4a − 2a = 2a) d உறுப்புகளையும் ((4n − 2) − (n − 1) = 3n − 1) சுருக்கவும்.',
          'S_2 − S_1 = (n/2)[2a + (3n − 1)d]',
          'S_2 - S_1 = \\dfrac{n}{2}\\bigl[2a + (3n - 1)d\\bigr]'
        ),
        mkStep(
          'Multiply both sides by 3 to obtain the exact formula for S_3.',
          'இருபுறமும் 3-ஆல் பெருக்கினால் S_3-இன் சூத்திரம் துல்லியமாகக் கிடைக்கும்.',
          '3(S_2 − S_1) = (3n/2)[2a + (3n − 1)d] = S_3',
          '3(S_2 - S_1) = \\dfrac{3n}{2}\\bigl[2a + (3n - 1)d\\bigr] = S_3'
        ),
        mkStep(
          'Understand Deeply — Split the first 3n terms into three equal blocks of n terms: B_1 = S_1, B_2 = S_2 − S_1, and B_3 = S_3 − S_2. Because each term in B_2 is n·d larger than in B_1, and each term in B_3 is n·d larger than in B_2, the three block sums B_1, B_2, B_3 themselves form an A.P., so B_1 + B_2 + B_3 = 3B_2, i.e. S_3 = 3(S_2 − S_1)!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முதல் 3n உறுப்புகளை n உறுப்புகள் கொண்ட B_1, B_2, B_3 என்ற மூன்று தொகுதிகளாகப் பிரித்தால், அவையும் ஒரு கூட்டுத் தொடர்வரிசையில் அமையும். மூன்று உறுப்புகளின் கூடுதல் நடு உறுப்பின் 3 மடங்கு என்பதால் S_3 = 3B_2 = 3(S_2 − S_1)!',
          'Block sums B_1, B_2, B_3 form an A.P. ⇒ B_1 + B_2 + B_3 = 3B_2 ⇒ S_3 = 3(S_2 − S_1)',
          'B_1 = S_1,\\; B_2 = S_2 - S_1,\\; B_3 = S_3 - S_2 \\text{ are in A.P.} \\implies S_3 = 3B_2 = 3(S_2 - S_1)'
        )
      ],
      answer: 'Proved: S_3 = 3(S_2 − S_1)',
      answerTa: 'நிறுவப்பட்டது: S_3 = 3(S_2 − S_1)',
      answerLatex: 'S_3 = 3(S_2 - S_1) \\quad (\\text{Proved})',
      difficulty: {
        level: 'medium',
        basis: 'Algebraic proof manipulating symbolic A.P. sum expressions for n, 2n, and 3n terms.'
      },
      ref: mkRef(66, 72, 67, 73)
    }),

    // Example 2.40
    mkItem({
      n: 40,
      title: {
        en: 'Testing whether sequences form a Geometric Progression',
        ta: 'தொடர்வரிசைகள் பெருக்குத் தொடர்வரிசையா எனச் சோதித்தல்'
      },
      q: {
        en: 'Which of the following sequences form a Geometric Progression? (i) 7, 14, 21, 28, ... (ii) 1/2, 1, 2, 4, ... (iii) 5, 25, 50, 75, ...',
        ta: 'பின்வரும் தொடர்வரிசைகளில் எவை பெருக்குத் தொடர்வரிசையாகும்? (i) 7, 14, 21, 28, ... (ii) 1/2, 1, 2, 4, ... (iii) 5, 25, 50, 75, ...'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: A non-zero sequence forms a G.P. if and only if the ratio of every pair of consecutive terms t_{k+1} / t_k is the same constant r.',
          'விரைவுத் தீர்வு: அடுத்தடுத்த உறுப்புகளின் விகிதம் t_{k+1} / t_k அனைத்தும் சமமான மாறிலி r ஆக இருந்தால் மட்டுமே அத்தொடர்வரிசை ஒரு பெருக்குத் தொடர்வரிசையாகும்.',
          'Check whether t_2/t_1 = t_3/t_2 = t_4/t_3',
          '\\text{G.P. test: } \\dfrac{t_2}{t_1} = \\dfrac{t_3}{t_2} = \\dfrac{t_4}{t_3} = r'
        ),
        mkStep(
          'For (i) 7, 14, 21, 28, ..., compute successive ratios: 14/7 = 2, 21/14 = 3/2, 28/21 = 4/3. The ratios are unequal, so (i) is not a G.P.',
          '(i) 7, 14, 21, 28, ...-இல் அடுத்தடுத்த விகிதங்கள்: 14/7 = 2, 21/14 = 3/2, 28/21 = 4/3. விகிதங்கள் சமமாக இல்லாததால் இது பெருக்குத் தொடர்வரிசையல்ல.',
          '(i) 14/7 = 2, 21/14 = 3/2, 28/21 = 4/3 ⇒ Not a G.P.',
          '\\text{(i) } \\dfrac{14}{7} = 2, \\quad \\dfrac{21}{14} = \\dfrac{3}{2}, \\quad \\dfrac{28}{21} = \\dfrac{4}{3} \\implies \\text{Not a G.P.}'
        ),
        mkStep(
          'For (ii) 1/2, 1, 2, 4, ..., compute successive ratios: 1/(1/2) = 2, 2/1 = 2, 4/2 = 2. All ratios equal 2, so (ii) is a G.P. with common ratio r = 2.',
          '(ii) 1/2, 1, 2, 4, ...-இல் அடுத்தடுத்த விகிதங்கள்: 1/(1/2) = 2, 2/1 = 2, 4/2 = 2. அனைத்தும் சமம் என்பதால் இது r = 2 கொண்ட பெருக்குத் தொடர்வரிசையாகும்.',
          '(ii) 1/(1/2) = 2, 2/1 = 2, 4/2 = 2 ⇒ G.P. with r = 2',
          '\\text{(ii) } \\dfrac{1}{1/2} = 2, \\quad \\dfrac{2}{1} = 2, \\quad \\dfrac{4}{2} = 2 \\implies \\text{G.P. } (r = 2)'
        ),
        mkStep(
          'For (iii) 5, 25, 50, 75, ..., compute successive ratios: 25/5 = 5, 50/25 = 2, 75/50 = 3/2. The ratios are unequal, so (iii) is not a G.P.',
          '(iii) 5, 25, 50, 75, ...-இல் அடுத்தடுத்த விகிதங்கள்: 25/5 = 5, 50/25 = 2, 75/50 = 3/2. விகிதங்கள் சமமாக இல்லாததால் இது பெருக்குத் தொடர்வரிசையல்ல.',
          '(iii) 25/5 = 5, 50/25 = 2, 75/50 = 3/2 ⇒ Not a G.P.',
          '\\text{(iii) } \\dfrac{25}{5} = 5, \\quad \\dfrac{50}{25} = 2, \\quad \\dfrac{75}{50} = \\dfrac{3}{2} \\implies \\text{Not a G.P.}'
        ),
        mkStep(
          'Understand Deeply — Sequence (i) is actually an A.P. (constant difference +7), not a G.P.; in (iii), the first step multiplies by 5 while later steps add 25. Checking at least two consecutive ratios catches non-G.P.s immediately.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (i) என்பது +7 பொது வித்தியாசம் கொண்ட கூட்டுத் தொடர்வரிசை; (iii)-இல் முதலில் 5-ஆல் பெருக்கப்பட்டு பின்னர் 25 கூட்டப்படுகிறது. எனவே குறைந்தது இரு அடுத்தடுத்த விகிதங்களைச் சரிபார்ப்பது அவசியம்.',
          'Only (ii) has constant ratio r = 2',
          '\\text{Only (ii) satisfies } \\dfrac{t_{k+1}}{t_k} = 2 \\text{ for all } k'
        )
      ],
      answer: '(i) Not a G.P.; (ii) G.P. with r = 2; (iii) Not a G.P.',
      answerTa: '(i) பெருக்குத் தொடர்வரிசையல்ல; (ii) r = 2 கொண்ட பெருக்குத் தொடர்வரிசை; (iii) பெருக்குத் தொடர்வரிசையல்ல',
      answerLatex: '\\text{(i) Not a G.P.}; \\quad \\text{(ii) G.P. } (r = 2); \\quad \\text{(iii) Not a G.P.}',
      difficulty: {
        level: 'easy',
        basis: 'Directly checks constant consecutive ratios for three given numerical sequences.'
      },
      ref: mkRef(69, 75, 70, 76)
    }),

    // Example 2.41
    mkItem({
      n: 41,
      title: {
        en: 'Writing a G.P. from first term a and common ratio r',
        ta: 'முதல் உறுப்பு a, பொது விகிதம் r கொண்டு பெருக்குத் தொடர்வரிசை அமைத்தல்'
      },
      q: {
        en: 'Find the geometric progression whose first term and common ratios are given by (i) a = −7, r = 6 (ii) a = 256, r = 0.5.',
        ta: 'பின்வருவனவற்றின் முதல் உறுப்பு மற்றும் பொது விகிதம் கொடுக்கப்பட்டுள்ளது; அதனுடைய பெருக்குத் தொடர்வரிசைகளைக் காண்க: (i) a = −7, r = 6 (ii) a = 256, r = 0.5.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Use the general form of a G.P., namely a, ar, ar², ..., by multiplying each term repeatedly by r.',
          'விரைவுத் தீர்வு: பெருக்குத் தொடர்வரிசையின் பொது வடிவம் a, ar, ar², ... ஆகும். ஒவ்வொரு உறுப்பையும் r-ஆல் தொடர்ந்து பெருக்கித் தொடர்வரிசையை எழுதுக.',
          'General G.P.: a, ar, ar², ...',
          'a,\\; ar,\\; ar^2,\\; \\dots'
        ),
        mkStep(
          'For (i) a = −7 and r = 6: compute a = −7, ar = −7 × 6 = −42, ar² = −7 × 6² = −252.',
          '(i) a = −7, r = 6 எனில்: a = −7, ar = −7 × 6 = −42, ar² = −7 × 6² = −252.',
          '(i) −7, −42, −252, ...',
          '\\begin{aligned} a &= -7 \\\\ ar &= (-7)(6) = -42 \\\\ ar^2 &= (-7)(6^2) = -252 \\end{aligned}'
        ),
        mkStep(
          'For (ii) a = 256 and r = 0.5: compute a = 256, ar = 256 × 0.5 = 128, ar² = 256 × (0.5)² = 64.',
          '(ii) a = 256, r = 0.5 எனில்: a = 256, ar = 256 × 0.5 = 128, ar² = 256 × (0.5)² = 64.',
          '(ii) 256, 128, 64, ...',
          '\\begin{aligned} a &= 256 \\\\ ar &= 256 \\times 0.5 = 128 \\\\ ar^2 &= 256 \\times (0.5)^2 = 64 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — When r > 1 and a < 0 as in (i), all terms stay negative and grow rapidly in magnitude; when 0 < r < 1 as in (ii), each term halves toward 0.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (i)-இல் a < 0, r > 1 என்பதால் அனைத்து உறுப்புகளும் குறை எண்களாக வேகமாக அதிகரிக்கின்றன; (ii)-இல் 0 < r < 1 என்பதால் ஒவ்வொரு உறுப்பும் பாதியாகக் குறைந்து 0-ஐ நோக்கிச் செல்கிறது.',
          '(i) −7, −42, −252, ...; (ii) 256, 128, 64, ...',
          '\\text{(i) } -7, -42, -252, \\dots \\qquad \\text{(ii) } 256, 128, 64, \\dots'
        )
      ],
      answer: '(i) −7, −42, −252, ...; (ii) 256, 128, 64, ...',
      answerTa: '(i) −7, −42, −252, ...; (ii) 256, 128, 64, ...',
      answerLatex: '\\text{(i) } -7,\\; -42,\\; -252,\\; \\dots \\quad \\text{(ii) } 256,\\; 128,\\; 64,\\; \\dots',
      difficulty: {
        level: 'easy',
        basis: 'Direct substitution into the general G.P. template a, ar, ar².'
      },
      ref: mkRef(70, 76, 70, 76)
    }),

    // Example 2.42
    mkItem({
      n: 42,
      title: {
        en: 'Finding the 8th term of a decreasing G.P.',
        ta: 'பெருக்குத் தொடர்வரிசையின் 8-வது உறுப்பைக் காணுதல்'
      },
      q: {
        en: 'Find the 8th term of the G.P. 9, 3, 1, ...',
        ta: '9, 3, 1, ... என்ற பெருக்குத் தொடர்வரிசையின் 8-வது உறுப்பைக் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Read a = 9 and r = t_2/t_1 = 3/9 = 1/3, then substitute n = 8 into the nth-term formula t_n = ar^{n−1}.',
          'விரைவுத் தீர்வு: முதல் உறுப்பு a = 9, பொது விகிதம் r = 3/9 = 1/3 எனக் கண்டறிந்து, t_n = ar^{n−1} சூத்திரத்தில் n = 8 எனப் பிரதியிடவும்.',
          'a = 9, r = 3/9 = 1/3, n = 8',
          'a = 9, \\quad r = \\dfrac{t_2}{t_1} = \\dfrac{3}{9} = \\dfrac{1}{3}, \\quad n = 8'
        ),
        mkStep(
          'Substitute into t_8 = ar^{8−1} = ar^7 and simplify using powers of 3.',
          't_8 = ar^{8−1} = ar^7 சூத்திரத்தில் பிரதியிட்டு 3-இன் அடுக்குகளால் சுருக்கவும்.',
          't_8 = 9 × (1/3)^7 = 3² / 3^7 = 1 / 3^5 = 1/243',
          '\\begin{aligned} t_8 &= ar^{8 - 1} = 9 \\times \\left(\\dfrac{1}{3}\\right)^7 \\\\ &= \\dfrac{3^2}{3^7} = \\dfrac{1}{3^5} = \\dfrac{1}{243} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Writing 9 = 3² avoids expanding 3^7 = 2187 unnecessarily: dividing 3² by 3^7 immediately cancels two factors of 3 to leave 1/3^5 = 1/243.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 9 = 3² என எழுதினால் 3^7 = 2187-ஐப் பெருக்காமல் நேரடியாக 3²/3^7 = 1/3^5 = 1/243 என விரைவாகவும் பிழையின்றியும் காணலாம்.',
          '9 × (1/3)^7 = 3^{2−7} = 3^{−5} = 1/243',
          '3^2 \\cdot 3^{-7} = 3^{-5} = \\dfrac{1}{243}'
        )
      ],
      answer: '1/243',
      answerTa: '1/243',
      answerLatex: '\\dfrac{1}{243}',
      difficulty: {
        level: 'easy',
        basis: 'Direct application of t_n = ar^{n−1} with integer power simplification.'
      },
      ref: mkRef(70, 76, 70, 76)
    }),

    // Example 2.43
    mkItem({
      n: 43,
      title: {
        en: 'Finding a G.P. from its 4th and 7th terms',
        ta: '4-வது மற்றும் 7-வது உறுப்புகளிலிருந்து பெருக்குத் தொடர்வரிசை காணுதல்'
      },
      q: {
        en: 'In a Geometric Progression, the 4th term is 8/9 and the 7th term is 64/243. Find the Geometric Progression.',
        ta: 'ஒரு பெருக்குத் தொடர்வரிசையின் 4-வது உறுப்பு 8/9 மற்றும் 7-வது உறுப்பு 64/243 எனில், அந்தப் பெருக்குத் தொடர்வரிசையைக் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Express t_4 = ar³ = 8/9 and t_7 = ar⁶ = 64/243. Divide the second equation by the first to cancel a and solve for r, then substitute r back to find a.',
          'விரைவுத் தீர்வு: t_4 = ar³ = 8/9 மற்றும் t_7 = ar⁶ = 64/243 என எழுதி, இரண்டாவது சமன்பாட்டை முதலாவதால் வகுத்து r-ஐயும், பின்னர் a-ஐயும் காண்க.',
          'ar³ = 8/9 ...(1); ar⁶ = 64/243 ...(2)',
          '\\begin{aligned} t_4 &= ar^3 = \\dfrac{8}{9} \\quad &(1) \\\\ t_7 &= ar^6 = \\dfrac{64}{243} \\quad &(2) \\end{aligned}'
        ),
        mkStep(
          'Divide equation (2) by equation (1) to eliminate a and obtain r³.',
          'சமன்பாடு (2)-ஐ (1)-ஆல் வகுத்து a-ஐ நீக்கி r³-இன் மதிப்பைக் காண்க.',
          'r³ = (64/243) ÷ (8/9) = (64/243) × (9/8) = 8/27 ⇒ r = 2/3',
          '\\begin{aligned} \\dfrac{ar^6}{ar^3} &= \\dfrac{64/243}{8/9} \\\\ r^3 &= \\dfrac{64}{243} \\times \\dfrac{9}{8} = \\dfrac{8}{27} = \\left(\\dfrac{2}{3}\\right)^3 \\\\ r &= \\dfrac{2}{3} \\end{aligned}'
        ),
        mkStep(
          'Substitute r = 2/3 into equation (1) to find the first term a.',
          'r = 2/3 என்பதைச் சமன்பாடு (1)-இல் பிரதியிட்டு முதல் உறுப்பு a-ஐக் காண்க.',
          'a × (2/3)³ = 8/9 ⇒ a × (8/27) = 8/9 ⇒ a = 3',
          'a \\left(\\dfrac{2}{3}\\right)^3 = \\dfrac{8}{9} \\implies a \\cdot \\dfrac{8}{27} = \\dfrac{8}{9} \\implies a = \\dfrac{8}{9} \\times \\dfrac{27}{8} = 3'
        ),
        mkStep(
          'Write the G.P. using a, ar, ar², ... with a = 3 and r = 2/3.',
          'a = 3, r = 2/3 கொண்டு a, ar, ar², ... என்ற பெருக்குத் தொடர்வரிசையை எழுதுக.',
          '3, 3(2/3), 3(2/3)², ... = 3, 2, 4/3, ...',
          'a = 3, \\quad ar = 3 \\times \\dfrac{2}{3} = 2, \\quad ar^2 = 3 \\times \\dfrac{4}{9} = \\dfrac{4}{3} \\implies 3,\\; 2,\\; \\dfrac{4}{3},\\; \\dots'
        ),
        mkStep(
          'Understand Deeply — In an A.P. we subtract two term equations to cancel a; in a G.P. we divide them! Also, because the exponent difference 7 − 4 = 3 is odd, r³ = 8/27 has a unique real root r = 2/3 (no ± ambiguity).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கூட்டுத் தொடரில் a-ஐ நீக்க சமன்பாடுகளைக் கழிப்போம்; பெருக்குத் தொடரில் வகுப்போம். மேலும் 7 − 4 = 3 ஒற்றை எண் என்பதால் r³ = 8/27-க்கு r = 2/3 என்ற ஒரே ஒரு மெய் தீர்வு மட்டுமே கிடைக்கும்.',
          'Check: t_4 = 3(2/3)³ = 8/9; t_7 = 3(2/3)⁶ = 64/243',
          '\\text{Check: } t_4 = 3\\left(\\dfrac{2}{3}\\right)^3 = \\dfrac{8}{9}, \\quad t_7 = 3\\left(\\dfrac{2}{3}\\right)^6 = \\dfrac{64}{243}'
        )
      ],
      answer: '3, 2, 4/3, ...',
      answerTa: '3, 2, 4/3, ...',
      answerLatex: '3,\\; 2,\\; \\dfrac{4}{3},\\; \\dots',
      difficulty: {
        level: 'medium',
        basis: 'Solves a multiplicative two-equation system via ratio elimination and cube root extraction.'
      },
      ref: mkRef(70, 76, 71, 77)
    }),

    // Example 2.44
    mkItem({
      n: 44,
      title: {
        en: 'Three consecutive terms of a G.P. from product and sum',
        ta: 'பெருக்கற்பலன் மற்றும் கூடுதலிலிருந்து பெருக்குத் தொடரின் மூன்று உறுப்புகள்'
      },
      q: {
        en: 'The product of three consecutive terms of a Geometric Progression is 343 and their sum is 91/3. Find the three terms.',
        ta: 'ஒரு பெருக்குத் தொடர்வரிசையின் அடுத்தடுத்த மூன்று உறுப்புகளின் பெருக்கற்பலன் 343 மற்றும் அவற்றின் கூடுதல் 91/3 எனில், அந்த மூன்று உறுப்புகளைக் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Take the three consecutive G.P. terms symmetrically as a/r, a, ar. Their product immediately cancels r to give a³ = 343, and their sum yields a quadratic equation in r.',
          'விரைவுத் தீர்வு: மூன்று அடுத்தடுத்த உறுப்புகளை a/r, a, ar என எடுத்துக்கொள்ளவும். பெருக்கற்பலனில் r நீங்கி a³ = 343 கிடைக்கும்; கூடுதலிலிருந்து r-இல் இருபடிச் சமன்பாடு அமைத்துத் தீர்க்கவும்.',
          'Let terms be a/r, a, ar; (a/r) × a × (ar) = 343 ⇒ a³ = 343 = 7³ ⇒ a = 7',
          '\\dfrac{a}{r} \\cdot a \\cdot ar = 343 \\implies a^3 = 343 = 7^3 \\implies a = 7'
        ),
        mkStep(
          'Substitute a = 7 into the sum equation a/r + a + ar = 91/3 and simplify by dividing by 7.',
          'கூடுதல் சமன்பாடு a/r + a + ar = 91/3-இல் a = 7 எனப் பிரதியிட்டு 7-ஆல் வகுத்துச் சுருக்கவும்.',
          '7(1/r + 1 + r) = 91/3 ⇒ (1 + r + r²)/r = 13/3',
          '\\begin{aligned} 7\\left(\\dfrac{1}{r} + 1 + r\\right) &= \\dfrac{91}{3} \\\\ \\dfrac{1 + r + r^2}{r} &= \\dfrac{13}{3} \\end{aligned}'
        ),
        mkStep(
          'Cross-multiply to form a quadratic equation in r and factor it.',
          'குறுக்குப் பெருக்கல் செய்து r-இல் இருபடிச் சமன்பாட்டை உருவாக்கி காரணிப்படுத்தவும்.',
          '3 + 3r + 3r² = 13r ⇒ 3r² − 10r + 3 = 0 ⇒ (3r − 1)(r − 3) = 0 ⇒ r = 3 or r = 1/3',
          '\\begin{aligned} 3r^2 + 3r + 3 &= 13r \\\\ 3r^2 - 10r + 3 &= 0 \\\\ (3r - 1)(r - 3) &= 0 \\\\ r = 3 \\quad &\\text{or} \\quad r = \\dfrac{1}{3} \\end{aligned}'
        ),
        mkStep(
          'Substitute both values of r with a = 7 into a/r, a, ar to get the two valid orderings of the three terms.',
          'a = 7 மற்றும் r = 3 அல்லது r = 1/3 ஆகியவற்றை a/r, a, ar-இல் பிரதியிட்டு மூன்று உறுப்புகளை எழுதுக.',
          'r = 3 ⇒ 7/3, 7, 21; r = 1/3 ⇒ 21, 7, 7/3',
          '\\begin{aligned} r = 3 &: \\; \\dfrac{7}{3},\\; 7,\\; 21 \\\\ r = \\dfrac{1}{3} &: \\; 21,\\; 7,\\; \\dfrac{7}{3} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice that r = 3 and r = 1/3 are reciprocals! Replacing r by 1/r simply reverses the list (a/r, a, ar) into (ar, a, a/r), which leaves both the sum and product unchanged.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — r = 3 மற்றும் r = 1/3 ஒன்றின் ஒன்று தலைகீழிகள். r-க்குப் பதிலாக 1/r போட்டால் உறுப்புகளின் வரிசை மட்டுமே தலைகீழாக மாறும்; கூடுதலும் பெருக்கற்பலனும் மாறாது.',
          'Check: (7/3)(7)(21) = 343 and 7/3 + 7 + 21 = 91/3',
          '\\text{Check: } \\dfrac{7}{3} \\times 7 \\times 21 = 343, \\quad \\dfrac{7}{3} + 7 + 21 = \\dfrac{91}{3}'
        )
      ],
      answer: '7/3, 7, 21 (or 21, 7, 7/3)',
      answerTa: '7/3, 7, 21 (அல்லது 21, 7, 7/3)',
      answerLatex: '\\dfrac{7}{3},\\; 7,\\; 21 \\quad \\left(\\text{or } 21,\\; 7,\\; \\dfrac{7}{3}\\right)',
      difficulty: {
        level: 'medium',
        basis: 'Uses symmetric G.P. terms a/r, a, ar and solves a reciprocal quadratic equation for r.'
      },
      ref: mkRef(71, 77, 71, 77)
    }),

    // Example 2.45
    mkItem({
      n: 45,
      title: {
        en: 'Depreciated value of a machine in the 6th year',
        ta: '6-வது வருடத்தில் இயந்திரத்தின் தேய்மான மதிப்பு காணுதல்'
      },
      q: {
        en: 'The present value of a machine is ₹40,000 and its value depreciates each year by 10%. Find the estimated value of the machine in the 6th year.',
        ta: 'ஓர் இயந்திரத்தின் தற்போதைய மதிப்பு ₹40,000 மற்றும் ஒவ்வொரு வருடமும் அதன் மதிப்பு 10% குறைகிறது. 6-வது வருடத்தில் இயந்திரத்தின் தோராய மதிப்பைக் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: A 10% annual depreciation leaves 90% (= 9/10) of the value each year, forming a G.P. with a = 40,000 and r = 9/10. The value in the 6th year (after 5 full years of depreciation) is t_6 = ar^5.',
          'விரைவுத் தீர்வு: ஆண்டுக்கு 10% குறைவதால் ஒவ்வொரு ஆண்டும் முந்தைய மதிப்பில் 90% (= 9/10) மீதமிருக்கும். இது a = 40,000, r = 9/10 கொண்ட பெருக்குத் தொடர்வரிசை. 6-வது வருட மதிப்பு (5 ஆண்டு முடிவில்) t_6 = ar^5 ஆகும்.',
          'a = 40,000, r = 90/100 = 9/10, n = 6',
          'a = 40000, \\quad r = \\dfrac{90}{100} = \\dfrac{9}{10}, \\quad n = 6'
        ),
        mkStep(
          'Write the sequence of machine values at the start of each year: 40,000, 40,000(9/10), 40,000(9/10)², ...',
          'ஒவ்வொரு வருடத் தொடக்கத்திலும் உள்ள இயந்திரத்தின் மதிப்புத் தொடர்வரிசையை எழுதுக: 40,000, 40,000(9/10), 40,000(9/10)², ...',
          '40,000, 40,000(9/10), 40,000(9/10)², ...',
          '40000,\\; 40000\\left(\\dfrac{9}{10}\\right),\\; 40000\\left(\\dfrac{9}{10}\\right)^2,\\; \\dots'
        ),
        mkStep(
          'Compute t_6 = a r^{6−1} = 40,000 × (9/10)^5.',
          't_6 = ar^{6−1} = 40,000 × (9/10)^5 என்பதைக் கணக்கிடுக.',
          't_6 = 40,000 × (9^5 / 10^5) = 40,000 × (59049 / 100000) = 23619.60',
          '\\begin{aligned} t_6 &= 40000 \\times \\left(\\dfrac{9}{10}\\right)^5 \\\\ &= 40000 \\times \\dfrac{59049}{100000} \\\\ &= \\dfrac{4 \\times 59049}{10} = 23619.60 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice why the exponent is 5 (not 6): "in the 6th year" means at the start of the 6th year, i.e., after 5 years of 10% depreciation. Also, 5 × 10% = 50% simple reduction would give ₹20,000, whereas compound depreciation leaves ₹23,619.60 because each 10% reduction applies to a smaller base.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 6-வது வருடத்தில் என்பது 5 ஆண்டுகள் முடிந்த நிலையே என்பதால் அடுக்கு 5 ஆகிறது. கூட்டுத் தேய்மானத்தில் ஒவ்வொரு ஆண்டும் குறைந்த மதிப்பின் மீது 10% கழிக்கப்படுவதால் மதிப்பு ₹20,000-ஐ விட அதிகமாக ₹23,619.60 என உள்ளது.',
          'Value in 6th year = ₹23,619.60',
          't_6 = \\text{Rs. }23619.60'
        )
      ],
      answer: '₹23,619.60',
      answerTa: '₹23,619.60',
      answerLatex: '\\text{Rs. }23619.60',
      difficulty: {
        level: 'medium',
        basis: 'Applies G.P. modelling to compound percentage depreciation and interprets 6th-year indexing carefully.'
      },
      ref: mkRef(72, 78, 72, 78)
    }),

    // Example 2.46
    mkItem({
      n: 46,
      title: {
        en: 'Sum of 8 terms of an alternating G.P.',
        ta: 'மாறுபடும் குறியுள்ள பெருக்குத் தொடர்வரிசையின் 8 உறுப்புகளின் கூடுதல்'
      },
      q: {
        en: 'Find the sum of 8 terms of the G.P. 1, −3, 9, −27, ...',
        ta: '1, −3, 9, −27, ... என்ற பெருக்குத் தொடர்வரிசையின் முதல் 8 உறுப்புகளின் கூடுதல் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Identify a = 1, r = −3, and n = 8, then substitute directly into S_n = a(r^n − 1)/(r − 1) (valid for all r ≠ 1).',
          'விரைவுத் தீர்வு: a = 1, r = −3, n = 8 எனக் கண்டறிந்து, r ≠ 1 என்பதால் S_n = a(r^n − 1)/(r − 1) சூத்திரத்தில் பிரதியிடவும்.',
          'a = 1, r = −3/1 = −3, n = 8',
          'a = 1, \\quad r = \\dfrac{-3}{1} = -3, \\quad n = 8'
        ),
        mkStep(
          'Substitute a = 1, r = −3, and n = 8 into the finite G.P. sum formula, noting that (−3)^8 = +6561 because 8 is even.',
          'S_n சூத்திரத்தில் a = 1, r = −3, n = 8 எனப் பிரதியிடவும். அடுக்கு 8 இரட்டை எண் என்பதால் (−3)^8 = +6561 ஆகும்.',
          'S_8 = 1 × [(−3)^8 − 1] / (−3 − 1) = (6561 − 1) / (−4) = 6560 / (−4) = −1640',
          '\\begin{aligned} S_8 &= \\dfrac{a(r^8 - 1)}{r - 1} = \\dfrac{1\\bigl((-3)^8 - 1\\bigr)}{-3 - 1} \\\\ &= \\dfrac{6561 - 1}{-4} = \\dfrac{6560}{-4} = -1640 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Watch the sign of (−3)^8 carefully! Pair consecutive terms: (1 − 3) + (9 − 27) + (81 − 243) + (729 − 2187) = −2 − 18 − 162 − 1458 = −1640, confirming why the sum is negative.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (−3)^8-இன் குறியை கவனமாகப் போட வேண்டும்! இரு இரு உறுப்புகளாகச் சேர்த்தால் (−2) + (−18) + (−162) + (−1458) = −1640 எனக் குறை எண் விடை வருவது எளிதாக உறுதிப்படுத்தப்படுகிறது.',
          '(1 − 3) + (9 − 27) + (81 − 243) + (729 − 2187) = −1640',
          '(-2) + (-18) + (-162) + (-1458) = -1640'
        )
      ],
      answer: '−1640',
      answerTa: '−1640',
      answerLatex: '-1640',
      difficulty: {
        level: 'easy',
        basis: 'Direct finite G.P. sum calculation with a negative common ratio and even exponent.'
      },
      ref: mkRef(74, 80, 74, 80)
    }),

    // Example 2.47
    mkItem({
      n: 47,
      title: {
        en: 'Finding the first term a from S_6 and r',
        ta: 'S_6 மற்றும் r-இலிருந்து முதல் உறுப்பு a காணுதல்'
      },
      q: {
        en: 'Find the first term of a G.P. in which S_6 = 4095 and r = 4.',
        ta: 'ஒரு பெருக்குத் தொடர்வரிசையில் S_6 = 4095 மற்றும் r = 4 எனில், அதன் முதல் உறுப்பைக் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Substitute S_6 = 4095, r = 4, and n = 6 into S_n = a(r^n − 1)/(r − 1) and solve the resulting linear equation for a.',
          'விரைவுத் தீர்வு: S_n = a(r^n − 1)/(r − 1) என்ற சூத்திரத்தில் S_6 = 4095, r = 4, n = 6 எனப் பிரதியிட்டு முதல் உறுப்பு a-ஐக் காண்க.',
          'S_6 = a(r^6 − 1)/(r − 1) = 4095 with r = 4',
          'S_6 = \\dfrac{a(r^6 - 1)}{r - 1} = 4095, \\quad r = 4'
        ),
        mkStep(
          'Evaluate 4^6 − 1 = 4096 − 1 = 4095 and 4 − 1 = 3, then solve for a.',
          '4^6 − 1 = 4096 − 1 = 4095 மற்றும் 4 − 1 = 3 எனக் கணக்கிட்டு a-இன் மதிப்பைக் காண்க.',
          'a(4^6 − 1)/(4 − 1) = 4095 ⇒ a × (4095/3) = 4095 ⇒ a = 3',
          '\\begin{aligned} \\dfrac{a(4^6 - 1)}{4 - 1} &= 4095 \\\\ a \\times \\dfrac{4096 - 1}{3} &= 4095 \\\\ a \\times \\dfrac{4095}{3} &= 4095 \\\\ a &= 3 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice that 4095 cancels cleanly on both sides without even dividing 4095 by 3! Checking directly: 3(1 + 4 + 16 + 64 + 256 + 1024) = 3 × 1365 = 4095.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இருபுறமும் உள்ள 4095 நேரடியாக நீங்கி a = 3 என எளிதாகக் கிடைக்கிறது. சரிபார்ப்பு: 3(1 + 4 + 16 + 64 + 256 + 1024) = 3 × 1365 = 4095.',
          'Check: 3 × (4095/3) = 4095',
          '\\text{Check: } 3(1 + 4 + 16 + 64 + 256 + 1024) = 3 \\times 1365 = 4095'
        )
      ],
      answer: '3',
      answerTa: '3',
      answerLatex: 'a = 3',
      difficulty: {
        level: 'easy',
        basis: 'Inverts the finite G.P. sum formula linearly for the first term a.'
      },
      ref: mkRef(74, 80, 74, 80)
    }),

    // Example 2.48
    mkItem({
      n: 48,
      title: {
        en: 'Finding number of terms for a given G.P. sum',
        ta: 'பெருக்குத் தொடரில் கூடுதல் 1365 பெறத் தேவையான உறுப்புகள்'
      },
      q: {
        en: 'How many terms of the series 1 + 4 + 16 + ... make the sum 1365?',
        ta: '1 + 4 + 16 + ... என்ற தொடரின் எத்தனை உறுப்புகளைக் கூட்டினால் கூடுதல் 1365 கிடைக்கும்?'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Set S_n = 1365 with a = 1 and r = 4, solve for 4^n, and match it to a power of 4 to find n.',
          'விரைவுத் தீர்வு: a = 1, r = 4 எனக் கொண்டு S_n = 1365 சமன்பாட்டிலிருந்து 4^n-இன் மதிப்பைக் கண்டு, அதை 4-இன் அடுக்காக எழுதி n-ஐக் காண்க.',
          'a = 1, r = 4/1 = 4, S_n = 1365',
          'a = 1, \\quad r = \\dfrac{4}{1} = 4, \\quad S_n = 1365'
        ),
        mkStep(
          'Substitute into S_n = a(r^n − 1)/(r − 1) = 1365 and isolate 4^n.',
          'S_n = a(r^n − 1)/(r − 1) = 1365 சூத்திரத்தில் பிரதியிட்டு 4^n-ஐத் தனிமைப்படுத்தவும்.',
          '1(4^n − 1)/(4 − 1) = 1365 ⇒ 4^n − 1 = 4095 ⇒ 4^n = 4096',
          '\\begin{aligned} \\dfrac{1(4^n - 1)}{4 - 1} &= 1365 \\\\ 4^n - 1 &= 1365 \\times 3 = 4095 \\\\ 4^n &= 4096 \\end{aligned}'
        ),
        mkStep(
          'Express 4096 as a power of 4 (4^6 = 4096) and equate exponents to get n = 6.',
          '4096-ஐ 4-இன் அடுக்காக எழுதி (4096 = 4^6) அடுக்குகளைச் சமப்படுத்தி n = 6 எனப் பெறுக.',
          '4^n = 4^6 ⇒ n = 6',
          '4^n = 4^6 \\implies n = 6'
        ),
        mkStep(
          'Understand Deeply — Notice how 4096 = 2^12 = (2²)^6 = 4^6! Converting to powers of 2 makes recognizing large powers of 4 effortless: 2^10 = 1024, so 4096 = 4 × 1024 = 2^12 = 4^6.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 2^10 = 1024 என்பதை நினைவில் கொண்டால் 4096 = 4 × 1024 = 2^12 = (2²)^6 = 4^6 என உடனடியாகக் கண்டறியலாம்.',
          'Check: 1 + 4 + 16 + 64 + 256 + 1024 = 1365 (6 terms)',
          '\\text{Check: } 1 + 4 + 16 + 64 + 256 + 1024 = 1365'
        )
      ],
      answer: '6',
      answerTa: '6',
      answerLatex: 'n = 6',
      difficulty: {
        level: 'easy',
        basis: 'Solves an exponential equation 4^n = 4096 arising from the finite G.P. sum formula.'
      },
      ref: mkRef(74, 80, 74, 80)
    }),

    // Example 2.49
    mkItem({
      n: 49,
      title: {
        en: 'Sum to infinity of a convergent G.P.',
        ta: 'முடிவுறாப் பெருக்குத் தொடரின் கூடுதல் காணுதல்'
      },
      q: {
        en: 'Find the sum 3 + 1 + 1/3 + ... to ∞.',
        ta: '3 + 1 + 1/3 + ... + ∞ என்ற தொடரின் கூடுதல் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Check that |r| < 1 so the infinite G.P. converges, then apply S_∞ = a / (1 − r).',
          'விரைவுத் தீர்வு: |r| < 1 என்பதைச் சரிபார்த்து, முடிவுறாப் பெருக்குத் தொடரின் கூடுதல் சூத்திரம் S_∞ = a / (1 − r)-ஐப் பயன்படுத்துக.',
          'a = 3, r = 1/3 (since |r| = 1/3 < 1)',
          'a = 3, \\quad r = \\dfrac{t_2}{t_1} = \\dfrac{1}{3}, \\quad |r| < 1'
        ),
        mkStep(
          'Substitute a = 3 and r = 1/3 into S_∞ = a / (1 − r) and simplify the complex fraction.',
          'S_∞ = a / (1 − r) சூத்திரத்தில் a = 3, r = 1/3 எனப் பிரதியிட்டுச் சுருக்கவும்.',
          'S_∞ = 3 / (1 − 1/3) = 3 / (2/3) = 9/2',
          'S_\\infty = \\dfrac{a}{1 - r} = \\dfrac{3}{1 - \\dfrac{1}{3}} = \\dfrac{3}{\\dfrac{2}{3}} = \\dfrac{9}{2}'
        ),
        mkStep(
          'Understand Deeply — Because r = 1/3 satisfies −1 < r < 1, the powers r^n = (1/3)^n shrink to 0 as n → ∞. Thus S_n = 3[1 − (1/3)^n]/(2/3) approaches 9/2 = 4.5 from below.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — −1 < r < 1 என்பதால் n அதிகரிக்கும்போது (1/3)^n மதிப்பு 0-ஐ நோக்கிச் சுருங்குகிறது. எனவே முடிவுறா உறுப்புகளின் கூடுதல் 9/2 = 4.5 என்ற திட்டவட்டமான மதிப்பை அணுகுகிறது.',
          'S_∞ = 9/2 = 4.5',
          '\\lim_{n \\to \\infty} S_n = \\dfrac{9}{2} = 4.5'
        )
      ],
      answer: '9/2',
      answerTa: '9/2',
      answerLatex: '\\dfrac{9}{2}',
      difficulty: {
        level: 'easy',
        basis: 'Direct application of the infinite G.P. sum formula S_∞ = a/(1 − r) with r = 1/3.'
      },
      ref: mkRef(74, 80, 75, 81)
    }),

    // Example 2.50
    mkItem({
      n: 50,
      title: {
        en: 'Converting repeating decimal 0.6666... to rational form',
        ta: '0.6666... என்ற மீள் தசம எண்ணின் விகிதமுறு வடிவம்'
      },
      q: {
        en: 'Find the rational form of the number 0.6666...',
        ta: '0.6666... என்ற எண்ணின் விகிதமுறு வடிவம் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Expand 0.6666... as an infinite geometric series 0.6 + 0.06 + 0.006 + ..., identify a = 0.6 and r = 0.1, and apply S_∞ = a / (1 − r).',
          'விரைவுத் தீர்வு: 0.6666...-ஐ 0.6 + 0.06 + 0.006 + ... என்ற முடிவுறாப் பெருக்குத் தொடராக எழுதி, a = 0.6, r = 0.1 கொண்டு S_∞ = a / (1 − r) சூத்திரத்தைப் பயன்படுத்துக.',
          '0.6666... = 0.6 + 0.06 + 0.006 + 0.0006 + ...',
          '0.6666\\dots = 0.6 + 0.06 + 0.006 + 0.0006 + \\dots'
        ),
        mkStep(
          'Identify the first term a = 0.6 and common ratio r = 0.06 / 0.6 = 0.1, confirming |r| < 1.',
          'முதல் உறுப்பு a = 0.6 மற்றும் பொது விகிதம் r = 0.06 / 0.6 = 0.1 (|r| < 1) எனக் கண்டறிக.',
          'a = 0.6, r = 0.06 / 0.6 = 0.1 (−1 < 0.1 < 1)',
          'a = 0.6, \\quad r = \\dfrac{0.06}{0.6} = 0.1, \\quad -1 < r < 1'
        ),
        mkStep(
          'Apply the infinite G.P. sum formula S_∞ = a / (1 − r) and reduce the fraction to lowest terms.',
          'முடிவுறாப் பெருக்குத் தொடர் சூத்திரம் S_∞ = a / (1 − r)-இல் பிரதியிட்டு எளிய பின்னமாகச் சுருக்கவும்.',
          '0.6666... = 0.6 / (1 − 0.1) = 0.6 / 0.9 = 6/9 = 2/3',
          '0.6666\\dots = \\dfrac{0.6}{1 - 0.1} = \\dfrac{0.6}{0.9} = \\dfrac{6}{9} = \\dfrac{2}{3}'
        ),
        mkStep(
          'Understand Deeply — Every repeating decimal is an infinite geometric series! Here each next digit sits one decimal place further right, which is multiplication by r = 1/10 = 0.1, explaining why 0.ddd... = d/9 for any single digit d.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு மீள் தசம எண்ணும் ஒரு முடிவுறாப் பெருக்குத் தொடரே! அடுத்தடுத்த இலக்கங்கள் 1/10 = 0.1 மடங்காகக் குறைவதால், எந்த ஓரிலக்க மீள் தசமம் 0.ddd...-க்கும் விகிதமுறு வடிவம் d/9 ஆகும்.',
          'General pattern: 0.ddd... = (d/10) / (1 − 1/10) = d/9 ⇒ 6/9 = 2/3',
          '0.\\overline{d} = \\dfrac{d/10}{1 - 1/10} = \\dfrac{d}{9} \\implies 0.\\overline{6} = \\dfrac{6}{9} = \\dfrac{2}{3}'
        )
      ],
      answer: '2/3',
      answerTa: '2/3',
      answerLatex: '\\dfrac{2}{3}',
      difficulty: {
        level: 'easy',
        basis: 'Rewrites a recurring decimal as a convergent infinite G.P. with r = 0.1.'
      },
      ref: mkRef(74, 80, 75, 81)
    }),

    // Example 2.51
    mkItem({
      n: 51,
      title: {
        en: 'Sum to n terms of the repunit series 5 + 55 + 555 + ...',
        ta: '5 + 55 + 555 + ... தொடரின் முதல் n உறுப்புகளின் கூடுதல்'
      },
      q: {
        en: 'Find the sum to n terms of the series 5 + 55 + 555 + ...',
        ta: '5 + 55 + 555 + ... என்ற தொடர்வரிசையின் முதல் n உறுப்புகளின் கூடுதல் காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: This series is neither an A.P. nor a G.P. Factor out 5, multiply and divide by 9 to turn 1, 11, 111, ... into 9, 99, 999, ..., rewrite each term as (10^k − 1), and split into a G.P. minus n.',
          'விரைவுத் தீர்வு: இத்தொடர் கூட்டுத் தொடருமல்ல, பெருக்குத் தொடருமல்ல. 5-ஐ வெளியில் எடுத்து 9-ஆல் பெருக்கி வகுத்து 9, 99, 999, ... என மாற்றி, (10^k − 1) வடிவில் பிரித்து பெருக்குத் தொடரின் கூடுதல் காண்க.',
          'S_n = 5(1 + 11 + 111 + ... n terms) = (5/9)(9 + 99 + 999 + ... n terms)',
          '\\begin{aligned} S_n &= 5(1 + 11 + 111 + \\dots + n\\text{ terms}) \\\\ &= \\dfrac{5}{9}(9 + 99 + 999 + \\dots + n\\text{ terms}) \\end{aligned}'
        ),
        mkStep(
          'Rewrite 9 = 10 − 1, 99 = 100 − 1, 999 = 1000 − 1, ... and group the powers of 10 separately from the n copies of (−1).',
          '9 = 10 − 1, 99 = 100 − 1, 999 = 1000 − 1 என எழுதி, 10-இன் அடுக்குகளைத் தனியாகவும் n முறை வரும் (−1)-ஐத் தனியாகவும் பிரிக்கவும்.',
          'S_n = (5/9)[(10 − 1) + (100 − 1) + (1000 − 1) + ... n terms] = (5/9)[(10 + 100 + 1000 + ... n terms) − n]',
          '\\begin{aligned} S_n &= \\dfrac{5}{9}\\bigl[(10 - 1) + (100 - 1) + (1000 - 1) + \\dots + n\\text{ terms}\\bigr] \\\\ &= \\dfrac{5}{9}\\bigl[(10 + 100 + 1000 + \\dots + n\\text{ terms}) - n\\bigr] \\end{aligned}'
        ),
        mkStep(
          'Sum the G.P. 10 + 100 + 1000 + ... (with a = 10, r = 10) using a(r^n − 1)/(r − 1), then distribute 5/9.',
          '10 + 100 + 1000 + ... என்ற பெருக்குத் தொடருக்கு (a = 10, r = 10) கூடுதல் சூத்திரத்தைப் பயன்படுத்தி 5/9-ஐ உள்ளே பெருக்கவும்.',
          'S_n = (5/9)[10(10^n − 1)/(10 − 1) − n] = 50(10^n − 1)/81 − 5n/9',
          '\\begin{aligned} S_n &= \\dfrac{5}{9}\\left[\\dfrac{10(10^n - 1)}{10 - 1} - n\\right] \\\\ &= \\dfrac{5}{9}\\left[\\dfrac{10(10^n - 1)}{9} - n\\right] \\\\ &= \\dfrac{50(10^n - 1)}{81} - \\dfrac{5n}{9} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Always test closed-form n-term formulas at n = 1 and n = 2! At n = 1: 50(9)/81 − 5/9 = 50/9 − 5/9 = 45/9 = 5. At n = 2: 50(99)/81 − 10/9 = 550/9 − 10/9 = 540/9 = 60 = 5 + 55.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — n உறுப்புகளுக்கான சூத்திரத்தை n = 1, 2 எனப் பிரதியிட்டுச் சரிபார்ப்பது சிறந்த பழக்கம்: n = 1-க்கு 50(9)/81 − 5/9 = 5; n = 2-க்கு 50(99)/81 − 10/9 = 60 = 5 + 55.',
          'Check: n = 1 ⇒ 5; n = 2 ⇒ 60 = 5 + 55',
          '\\text{Check: } n = 1 \\implies 5; \\quad n = 2 \\implies \\dfrac{50(99)}{81} - \\dfrac{10}{9} = 60 = 5 + 55'
        )
      ],
      answer: '[50(10^n − 1)]/81 − (5n)/9',
      answerTa: '[50(10^n − 1)]/81 − (5n)/9',
      answerLatex: '\\dfrac{50(10^n - 1)}{81} - \\dfrac{5n}{9}',
      difficulty: {
        level: 'difficult',
        basis: 'Requires the non-obvious ×9/9 transformation to decompose a non-G.P. repunit series into a G.P. minus a constant series.'
      },
      ref: mkRef(75, 81, 75, 81)
    }),

    // Example 2.52
    mkItem({
      n: 52,
      title: {
        en: 'Least positive integer n with 1 + 6 + 6² + ... + 6^n > 5000',
        ta: '1 + 6 + 6² + ... + 6^n > 5000 என அமையும் மிகச்சிறிய மிகை முழு n'
      },
      q: {
        en: 'Find the least positive integer n such that 1 + 6 + 6² + ... + 6^n > 5000.',
        ta: '1 + 6 + 6² + ... + 6^n > 5000 என்றவாறு அமையும் மிகச்சிறிய மிகைமுழு எண் n காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Count the terms carefully! The G.P. 1 + 6 + 6² + ... + 6^n = 6^0 + 6^1 + ... + 6^n has (n + 1) terms with a = 1 and r = 6. Compute S_{n+1} > 5000 and find the least positive integer n.',
          'விரைவுத் தீர்வு: உறுப்புகளின் எண்ணிக்கையைக் கவனமாக எண்ணுக! 1 + 6 + 6² + ... + 6^n = 6^0 + 6^1 + ... + 6^n என்பதில் (n + 1) உறுப்புகள் உள்ளன (a = 1, r = 6). S_{n+1} > 5000 எனத் தீர்த்து மிகச்சிறிய மிகை முழு n-ஐக் காண்க.',
          'a = 1, r = 6, number of terms = n + 1; S_{n+1} = (6^{n+1} − 1)/(6 − 1) = (6^{n+1} − 1)/5',
          'a = 1, \\quad r = 6, \\quad \\text{terms} = n + 1 \\implies S_{n+1} = \\dfrac{1(6^{n+1} - 1)}{6 - 1} = \\dfrac{6^{n+1} - 1}{5}'
        ),
        mkStep(
          'Set the sum greater than 5000 and isolate the power of 6.',
          'கூடுதல் 5000-ஐ விடப் பெரியது என வைத்து 6-இன் அடுக்கைத் தனிமைப்படுத்தவும்.',
          '(6^{n+1} − 1)/5 > 5000 ⇒ 6^{n+1} − 1 > 25000 ⇒ 6^{n+1} > 25001',
          '\\begin{aligned} \\dfrac{6^{n+1} - 1}{5} &> 5000 \\\\ 6^{n+1} - 1 &> 25000 \\\\ 6^{n+1} &> 25001 \\end{aligned}'
        ),
        mkStep(
          'Compare consecutive powers of 6: 6^5 = 7776 < 25001, while 6^6 = 46656 > 25001. Therefore n + 1 ≥ 6, which gives the least positive integer n = 5.',
          '6-இன் அடுக்குகளை ஒப்பிடுக: 6^5 = 7776 < 25001, ஆனால் 6^6 = 46656 > 25001. எனவே n + 1 ≥ 6; அதாவது மிகச்சிறிய மிகை முழு எண் n = 5 (மொத்தம் 6 உறுப்புகள்).',
          '6^5 = 7776 < 25001 < 46656 = 6^6 ⇒ n + 1 ≥ 6 ⇒ least n = 5',
          '6^5 = 7776 < 25001 < 46656 = 6^6 \\implies n + 1 \\ge 6 \\implies n = 5'
        ),
        mkStep(
          'Verify directly by adding terms: for n = 4, 1 + 6 + 36 + 216 + 1296 = 1555 ≤ 5000; for n = 5, 1 + 6 + 36 + 216 + 1296 + 7776 = 9331 > 5000.',
          'நேரடியாகக் கூட்டிச் சரிபார்க்கவும்: n = 4 எனில் 1 + 6 + 36 + 216 + 1296 = 1555 ≤ 5000; n = 5 எனில் 1 + 6 + 36 + 216 + 1296 + 7776 = 9331 > 5000.',
          'n = 4 ⇒ sum = 1555; n = 5 ⇒ sum = 9331 > 5000',
          '\\begin{aligned} n = 4 &: \\; 1 + 6 + 36 + 216 + 1296 = 1555 \\le 5000 \\\\ n = 5 &: \\; 1 + 6 + 36 + 216 + 1296 + 7776 = 9331 > 5000 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Important textbook note: The 2025 SCERT textbook printed solution writes S_n = (6^n − 1)/5 > 5000 and concludes n = 6, treating n as the number of terms rather than the highest exponent in 1 + 6 + ... + 6^n. Mathematically, 6 terms correspond to exponents 0 through 5, so the true least exponent is n = 5 (6 terms).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முக்கியப் பாடநூல் குறிப்பு: 2025 SCERT பாடநூல் தீர்வில் உறுப்புகளின் எண்ணிக்கையை n எனக் கருதி S_n = (6^n − 1)/5 > 5000 மூலம் n = 6 என அச்சிடப்பட்டுள்ளது. ஆனால் 6^0 முதல் 6^n வரை (n + 1) உறுப்புகள் உள்ளதால், 6 உறுப்புகள் என்பது உண்மையில் n = 5-க்கே பொருந்தும்.',
          'Exact exponent n = 5 (6 terms); textbook printed solution states n = 6 (number of terms)',
          '\\text{Exact: } n = 5 \\; (6\\text{ terms}); \\quad \\text{Textbook printed: } n = 6 \\; (\\text{using } S_n)'
        )
      ],
      answer: 'n = 5 (6 terms; note: textbook prints n = 6 using S_n)',
      answerTa: 'n = 5 (6 உறுப்புகள்; குறிப்பு: பாடநூலில் S_n கொண்டு n = 6 என அச்சிடப்பட்டுள்ளது)',
      answerLatex: 'n = 5 \\quad (\\text{6 terms; textbook prints } n = 6)',
      difficulty: {
        level: 'medium',
        basis: 'Solves an exponential G.P. sum inequality and requires careful off-by-one counting from 6^0 to 6^n.'
      },
      ref: mkRef(75, 81, 76, 82)
    }),

    // Example 2.53
    mkItem({
      n: 53,
      title: {
        en: 'Finding first-year savings from 6-year geometric total',
        ta: '6 ஆண்டு மொத்த சேமிப்பிலிருந்து முதல் ஆண்டு சேமிப்பு காணுதல்'
      },
      q: {
        en: 'A person saved money every year, half as much as he could in the previous year. If he had totally saved ₹7875 in 6 years, then how much did he save in the first year?',
        ta: 'ஒரு நபர் ஒவ்வோர் ஆண்டும் அதற்கு முந்தைய ஆண்டு சேமித்த தொகையில் பாதியைச் சேமிக்கிறார். 6 ஆண்டுகளில் அவர் ₹7875-ஐச் சேமிக்கிறார் எனில், முதல் ஆண்டில் அவர் சேமித்த தொகை எவ்வளவு?'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Each year’s saving is half the previous year’s, so the annual savings form a G.P. with r = 1/2 < 1, n = 6, and S_6 = 7875. Use S_n = a(1 − r^n)/(1 − r) to solve for a.',
          'விரைவுத் தீர்வு: ஒவ்வோர் ஆண்டும் சேமிப்பு பாதியாகக் குறைவதால் இது r = 1/2 < 1, n = 6, S_6 = 7875 கொண்ட பெருக்குத் தொடர். S_n = a(1 − r^n)/(1 − r) சூத்திரத்தின் மூலம் முதல் ஆண்டு சேமிப்பு a-ஐக் காண்க.',
          'r = 1/2 (< 1), n = 6, S_6 = 7875',
          'r = \\dfrac{1}{2} < 1, \\quad n = 6, \\quad S_6 = 7875'
        ),
        mkStep(
          'Substitute r = 1/2, n = 6, and S_6 = 7875 into S_n = a(1 − r^n)/(1 − r).',
          'S_n = a(1 − r^n)/(1 − r) சூத்திரத்தில் r = 1/2, n = 6, S_6 = 7875 எனப் பிரதியிடவும்.',
          'a[1 − (1/2)^6] / (1 − 1/2) = 7875 ⇒ a(1 − 1/64) / (1/2) = 7875',
          '\\begin{aligned} \\dfrac{a\\left(1 - \\left(\\dfrac{1}{2}\\right)^6\\right)}{1 - \\dfrac{1}{2}} &= 7875 \\\\ \\dfrac{a\\left(1 - \\dfrac{1}{64}\\right)}{\\dfrac{1}{2}} &= 7875 \\end{aligned}'
        ),
        mkStep(
          'Simplify (63/64) ÷ (1/2) = 63/32 and solve for a.',
          '(63/64) ÷ (1/2) = 63/32 எனச் சுருக்கி a-இன் மதிப்பைக் காண்க.',
          'a × (63/32) = 7875 ⇒ a = (7875 × 32) / 63 = 125 × 32 = 4000',
          '\\begin{aligned} a \\times \\dfrac{63}{32} &= 7875 \\\\ a &= \\dfrac{7875 \\times 32}{63} = 125 \\times 32 = 4000 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Verify year by year: ₹4000 + ₹2000 + ₹1000 + ₹500 + ₹250 + ₹125 = ₹7875. Notice that even if he continued saving forever, the total could never reach 2a = ₹8000 (the missing ₹125 equals the 6th year’s saving!).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஆண்டுதோறும் கூட்டிச் சரிபார்க்கவும்: ₹4000 + ₹2000 + ₹1000 + ₹500 + ₹250 + ₹125 = ₹7875. முடிவில்லாமல் சேமித்தாலும் மொத்தம் 2a = ₹8000-ஐத் தாண்டாது.',
          'Check: 4000 + 2000 + 1000 + 500 + 250 + 125 = 7875',
          '\\text{Check: } 4000 + 2000 + 1000 + 500 + 250 + 125 = 7875'
        )
      ],
      answer: '₹4000',
      answerTa: '₹4000',
      answerLatex: '\\text{Rs. }4000',
      difficulty: {
        level: 'medium',
        basis: 'Models halving annual savings as a G.P. with r = 1/2 and solves for the initial term from S_6.'
      },
      ref: mkRef(75, 81, 76, 82)
    }),

    // Example 2.54
    mkItem({
      n: 54,
      title: {
        en: 'Sum of consecutive natural numbers (from 1 and from 16)',
        ta: 'தொடர்ச்சியான இயல் எண்களின் கூடுதல் காணுதல்'
      },
      q: {
        en: 'Find the value of (i) 1 + 2 + 3 + ... + 50 (ii) 16 + 17 + 18 + ... + 75.',
        ta: 'மதிப்பு காண்க: (i) 1 + 2 + 3 + ... + 50 (ii) 16 + 17 + 18 + ... + 75.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Apply the special series formula Σk = n(n + 1)/2 directly for (i). For (ii), rewrite 16 + ... + 75 as (1 + ... + 75) − (1 + ... + 15) and apply the formula twice.',
          'விரைவுத் தீர்வு: (i)-க்கு 1 + 2 + ... + n = n(n + 1)/2 சூத்திரத்தை நேரடியாகப் பயன்படுத்துக. (ii)-க்கு (1 முதல் 75 வரை) − (1 முதல் 15 வரை) எனப் பிரித்து இருமுறை பயன்படுத்துக.',
          '1 + 2 + 3 + ... + n = n(n + 1)/2',
          '\\sum_{k=1}^{n} k = \\dfrac{n(n + 1)}{2}'
        ),
        mkStep(
          'For (i), substitute n = 50 into n(n + 1)/2.',
          '(i)-க்கு n = 50 என n(n + 1)/2 சூத்திரத்தில் பிரதியிடவும்.',
          '1 + 2 + ... + 50 = [50 × (50 + 1)] / 2 = 25 × 51 = 1275',
          '1 + 2 + 3 + \\dots + 50 = \\dfrac{50(50 + 1)}{2} = 25 \\times 51 = 1275'
        ),
        mkStep(
          'For (ii), subtract the sum of the first 15 natural numbers from the sum of the first 75 natural numbers.',
          '(ii)-க்கு முதல் 75 இயல் எண்களின் கூடுதலிலிருந்து முதல் 15 இயல் எண்களின் கூடுதலைக் கழிக்கவும்.',
          '(1 + ... + 75) − (1 + ... + 15) = [75(76)/2] − [15(16)/2] = 2850 − 120 = 2730',
          '\\begin{aligned} 16 + 17 + \\dots + 75 &= (1 + 2 + \\dots + 75) - (1 + 2 + \\dots + 15) \\\\ &= \\dfrac{75(75 + 1)}{2} - \\dfrac{15(15 + 1)}{2} \\\\ &= \\dfrac{75 \\times 76}{2} - \\dfrac{15 \\times 16}{2} \\\\ &= 2850 - 120 = 2730 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — In (ii), be careful to subtract up to 15 (not 16!), because 16 is included in the desired sum. Cross-check with the A.P. formula: there are 75 − 16 + 1 = 60 terms, so (60/2)(16 + 75) = 30 × 91 = 2730.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (ii)-இல் 16 தொடரில் உள்ளதால் 1 முதல் 15 வரையே கழிக்க வேண்டும் (16 அல்ல!). கூட்டுத் தொடர் சரிபார்ப்பு: 60 உறுப்புகள், (60/2)(16 + 75) = 30 × 91 = 2730.',
          'Check (ii): (60/2)(16 + 75) = 30 × 91 = 2730',
          '\\text{Check (ii): } \\dfrac{60}{2}(16 + 75) = 30 \\times 91 = 2730'
        )
      ],
      answer: '(i) 1275; (ii) 2730',
      answerTa: '(i) 1275; (ii) 2730',
      answerLatex: '\\text{(i) } 1275; \\quad \\text{(ii) } 2730',
      difficulty: {
        level: 'easy',
        basis: 'Applies the natural-number sum formula directly and via tail-subtraction.'
      },
      ref: mkRef(80, 86, 80, 86)
    }),

    // Example 2.55
    mkItem({
      n: 55,
      title: {
        en: 'Sums of odd and even natural number series',
        ta: 'ஒற்றை மற்றும் இரட்டை இயல் எண் தொடர்களின் கூடுதல்'
      },
      q: {
        en: 'Find the sum of (i) 1 + 3 + 5 + ... to 40 terms (ii) 2 + 4 + 6 + ... + 80 (iii) 1 + 3 + 5 + ... + 55.',
        ta: 'கூடுதல் காண்க: (i) 1 + 3 + 5 + ... 40 உறுப்புகள் வரை (ii) 2 + 4 + 6 + ... + 80 (iii) 1 + 3 + 5 + ... + 55.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Use Σ(first n odd numbers) = n² for (i) and (iii) (finding n from the last term in (iii)), and factor out 2 in (ii) to use 2 × [n(n + 1)/2] = n(n + 1).',
          'விரைவுத் தீர்வு: முதல் n ஒற்றை இயல் எண்களின் கூடுதல் n² என்பதை (i), (iii)-க்கும் (iii-இல் முதலில் n காண்க), இரட்டை எண்களுக்கு 2-ஐ வெளியில் எடுத்து n(n + 1) என்பதை (ii)-க்கும் பயன்படுத்துக.',
          'Sum of first n odds = n²; Sum of first n evens = n(n + 1)',
          '\\sum_{k=1}^{n}(2k - 1) = n^2, \\quad \\sum_{k=1}^{n} 2k = n(n + 1)'
        ),
        mkStep(
          'For (i), the number of odd terms is directly given as n = 40, so the sum is 40² = 1600.',
          '(i)-இல் ஒற்றை உறுப்புகளின் எண்ணிக்கை n = 40 என நேரடியாகக் கொடுக்கப்பட்டுள்ளதால் கூடுதல் = 40² = 1600.',
          '(i) 1 + 3 + 5 + ... (40 terms) = 40² = 1600',
          '\\text{(i) } 1 + 3 + 5 + \\dots \\text{ (40 terms)} = 40^2 = 1600'
        ),
        mkStep(
          'For (ii), factor out 2 from 2 + 4 + 6 + ... + 80 = 2(1 + 2 + ... + 40) and apply n(n + 1)/2 with n = 40.',
          '(ii)-இல் 2-ஐ வெளியில் எடுத்து 2(1 + 2 + ... + 40) என எழுதி n = 40-க்குக் கூடுதல் காண்க.',
          '(ii) 2(1 + 2 + ... + 40) = 2 × [40(41)/2] = 40 × 41 = 1640',
          '\\text{(ii) } 2 + 4 + 6 + \\dots + 80 = 2(1 + 2 + \\dots + 40) = 2 \\times \\dfrac{40(40 + 1)}{2} = 1640'
        ),
        mkStep(
          'For (iii), first find the number of terms n from l = 55, a = 1, d = 2: n = [(55 − 1)/2] + 1 = 28, then square n.',
          '(iii)-இல் முதலில் n = [(55 − 1)/2] + 1 = 28 என உறுப்புகளின் எண்ணிக்கையைக் கண்டு பின்னர் n² காண்க.',
          '(iii) n = (55 − 1)/2 + 1 = 28 ⇒ 1 + 3 + 5 + ... + 55 = 28² = 784',
          '\\begin{aligned} n &= \\dfrac{55 - 1}{2} + 1 = 28 \\\\ 1 + 3 + 5 + \\dots + 55 &= 28^2 = 784 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Compare (i) and (ii): the first 40 even numbers are each 1 larger than the first 40 odd numbers, so their sum is exactly 40 more: 1600 + 40 = 1640! And in (iii), never square 55 itself—always convert the last odd number l into the term count n = (l + 1)/2 first.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (ii)-இன் ஒவ்வொரு உறுப்பும் (i)-இன் உறுப்பை விட 1 அதிகம் என்பதால் 40 உறுப்புகளின் கூடுதல் 1600 + 40 = 1640! மேலும் (iii)-இல் கடைசி எண் 55-ஐ வர்க்கப்படுத்தாமல் n = (55 + 1)/2 = 28-ஐயே வர்க்கப்படுத்த வேண்டும்.',
          '1640 − 1600 = 40; in (iii), n = (l + 1)/2 = (55 + 1)/2 = 28',
          'n = \\dfrac{l + 1}{2} = \\dfrac{55 + 1}{2} = 28 \\implies 28^2 = 784'
        )
      ],
      answer: '(i) 1600; (ii) 1640; (iii) 784',
      answerTa: '(i) 1600; (ii) 1640; (iii) 784',
      answerLatex: '\\text{(i) } 1600; \\quad \\text{(ii) } 1640; \\quad \\text{(iii) } 784',
      difficulty: {
        level: 'easy',
        basis: 'Combines odd-sum and even-sum formulas, including converting a last odd term into term count n.'
      },
      ref: mkRef(80, 86, 80, 86)
    }),

    // Example 2.56
    mkItem({
      n: 56,
      title: {
        en: 'Sums of squares of natural numbers and multiples of 5',
        ta: 'இயல் எண்கள் மற்றும் 5-இன் மடங்குகளின் வர்க்கங்களின் கூடுதல்'
      },
      q: {
        en: 'Find the sum of (i) 1² + 2² + ... + 19² (ii) 5² + 10² + 15² + ... + 105² (iii) 15² + 16² + 17² + ... + 28².',
        ta: 'கூடுதல் காண்க: (i) 1² + 2² + ... + 19² (ii) 5² + 10² + 15² + ... + 105² (iii) 15² + 16² + 17² + ... + 28².'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Use Σk² = n(n + 1)(2n + 1)/6 directly for (i); factor out 5² = 25 in (ii); and subtract Σ_{1}^{14} k² from Σ_{1}^{28} k² in (iii).',
          'விரைவுத் தீர்வு: 1² + 2² + ... + n² = n(n + 1)(2n + 1)/6 சூத்திரத்தை (i)-க்கு நேரடியாகவும், (ii)-க்கு 5² = 25-ஐ வெளியில் எடுத்தும், (iii)-க்கு (1²..28²) − (1²..14²) எனப் பிரித்தும் பயன்படுத்துக.',
          '1² + 2² + ... + n² = n(n + 1)(2n + 1)/6',
          '\\sum_{k=1}^{n} k^2 = \\dfrac{n(n + 1)(2n + 1)}{6}'
        ),
        mkStep(
          'For (i), substitute n = 19 into n(n + 1)(2n + 1)/6.',
          '(i)-க்கு n = 19 எனப் பிரதியிட்டுச் சுருக்கவும்.',
          '(i) [19 × 20 × 39] / 6 = 19 × 10 × 13 = 2470',
          '\\text{(i) } 1^2 + 2^2 + \\dots + 19^2 = \\dfrac{19(19 + 1)(2 \\cdot 19 + 1)}{6} = \\dfrac{19 \\times 20 \\times 39}{6} = 2470'
        ),
        mkStep(
          'For (ii), factor out 5² = 25 so the bracket becomes 1² + 2² + ... + 21² (since 105 = 5 × 21), then apply the formula with n = 21.',
          '(ii)-இல் 5² = 25-ஐ வெளியில் எடுத்தால் 1² + 2² + ... + 21² கிடைக்கும்; n = 21-க்குச் சூத்திரத்தைப் பயன்படுத்துக.',
          '(ii) 5²(1² + 2² + ... + 21²) = 25 × [(21 × 22 × 43) / 6] = 25 × 3311 = 82775',
          '\\begin{aligned} 5^2 + 10^2 + \\dots + 105^2 &= 5^2(1^2 + 2^2 + \\dots + 21^2) \\\\ &= 25 \\times \\dfrac{21 \\times 22 \\times 43}{6} = 25 \\times 3311 = 82775 \\end{aligned}'
        ),
        mkStep(
          'For (iii), subtract the sum of squares from 1² to 14² from the sum of squares from 1² to 28².',
          '(iii)-இல் 1² முதல் 28² வரையிலான கூடுதலிலிருந்து 1² முதல் 14² வரையிலான கூடுதலைக் கழிக்கவும்.',
          '(iii) (28 × 29 × 57)/6 − (14 × 15 × 29)/6 = 7714 − 1015 = 6699',
          '\\begin{aligned} 15^2 + 16^2 + \\dots + 28^2 &= (1^2 + \\dots + 28^2) - (1^2 + \\dots + 14^2) \\\\ &= \\dfrac{28 \\times 29 \\times 57}{6} - \\dfrac{14 \\times 15 \\times 29}{6} \\\\ &= 7714 - 1015 = 6699 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — In (ii), remember to factor out 5² = 25 (not just 5!), because every term is squared: (5k)² = 25k². And in (iii), notice 29 is common to both fractions, so factoring 29/6 gives (29/6)(1596 − 210) = 29 × 231 = 6699.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (ii)-இல் ஒவ்வொரு உறுப்பும் வர்க்கம் என்பதால் 5 அல்ல, 5² = 25-ஐ வெளியில் எடுக்க வேண்டும். (iii)-இல் இரு பின்னங்களிலும் 29 பொதுவாக உள்ளதால் கணக்கீடு மேலும் எளிதாகிறது.',
          '(5k)² = 25k²; in (iii): 7714 − 1015 = 6699',
          '\\sum_{k=1}^{21} (5k)^2 = 25\\sum_{k=1}^{21} k^2 = 82775; \\quad 7714 - 1015 = 6699'
        )
      ],
      answer: '(i) 2470; (ii) 82775; (iii) 6699',
      answerTa: '(i) 2470; (ii) 82775; (iii) 6699',
      answerLatex: '\\text{(i) } 2470; \\quad \\text{(ii) } 82775; \\quad \\text{(iii) } 6699',
      difficulty: {
        level: 'medium',
        basis: 'Applies the sum-of-squares formula in three forms: direct, scaled by 5², and range-difference.'
      },
      ref: mkRef(80, 86, 81, 87)
    }),

    // Example 2.57
    mkItem({
      n: 57,
      title: {
        en: 'Sums of cubes of natural numbers (from 1 and from 9)',
        ta: 'இயல் எண்களின் கனங்களின் கூடுதல் காணுதல்'
      },
      q: {
        en: 'Find the sum of (i) 1³ + 2³ + 3³ + ... + 16³ (ii) 9³ + 10³ + ... + 21³.',
        ta: 'கூடுதல் காண்க: (i) 1³ + 2³ + 3³ + ... + 16³ (ii) 9³ + 10³ + ... + 21³.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Use Σk³ = [n(n + 1)/2]² directly for (i), and split (ii) as (1³ + ... + 21³) − (1³ + ... + 8³).',
          'விரைவுத் தீர்வு: 1³ + 2³ + ... + n³ = [n(n + 1)/2]² சூத்திரத்தை (i)-க்கு நேரடியாகவும், (ii)-க்கு (1³..21³) − (1³..8³) எனப் பிரித்தும் பயன்படுத்துக.',
          '1³ + 2³ + ... + n³ = [n(n + 1)/2]²',
          '\\sum_{k=1}^{n} k^3 = \\left[\\dfrac{n(n + 1)}{2}\\right]^2'
        ),
        mkStep(
          'For (i), substitute n = 16: [16 × 17 / 2]² = 136² = 18496.',
          '(i)-க்கு n = 16 எனப் பிரதியிடவும்: [16 × 17 / 2]² = 136² = 18496.',
          '(i) [16(17)/2]² = 136² = 18496',
          '\\text{(i) } 1^3 + 2^3 + \\dots + 16^3 = \\left[\\dfrac{16(16 + 1)}{2}\\right]^2 = 136^2 = 18496'
        ),
        mkStep(
          'For (ii), subtract the sum of cubes up to 8³ from the sum of cubes up to 21³.',
          '(ii)-க்கு 1³ முதல் 21³ வரையிலான கூடுதலிலிருந்து 1³ முதல் 8³ வரையிலான கூடுதலைக் கழிக்கவும்.',
          '(ii) [21(22)/2]² − [8(9)/2]² = 231² − 36² = 53361 − 1296 = 52065',
          '\\begin{aligned} 9^3 + 10^3 + \\dots + 21^3 &= (1^3 + \\dots + 21^3) - (1^3 + \\dots + 8^3) \\\\ &= \\left[\\dfrac{21(21 + 1)}{2}\\right]^2 - \\left[\\dfrac{8(8 + 1)}{2}\\right]^2 \\\\ &= 231^2 - 36^2 \\\\ &= 53361 - 1296 = 52065 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — In (ii), you can also evaluate 231² − 36² using a² − b² = (a − b)(a + b) = (195)(267) = 52065, avoiding squaring a 3-digit number! And notice Nicomachus’s theorem: the sum of the first n cubes always equals the square of the nth triangular number.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (ii)-இல் 231² − 36²-ஐ a² − b² = (231 − 36)(231 + 36) = 195 × 267 = 52065 என விரைவாகக் கணக்கிடலாம். மேலும் முதல் n இயல் எண்களின் கனங்களின் கூடுதல் எப்போதும் அவற்றின் கூடுதலின் வர்க்கமாகும்.',
          'Difference of squares check: (231 − 36)(231 + 36) = 195 × 267 = 52065',
          '231^2 - 36^2 = (231 - 36)(231 + 36) = 195 \\times 267 = 52065'
        )
      ],
      answer: '(i) 18496; (ii) 52065',
      answerTa: '(i) 18496; (ii) 52065',
      answerLatex: '\\text{(i) } 18496; \\quad \\text{(ii) } 52065',
      difficulty: {
        level: 'medium',
        basis: 'Uses the sum-of-cubes identity directly and over a truncated range with large squaring.'
      },
      ref: mkRef(81, 87, 81, 87)
    }),

    // Example 2.58
    mkItem({
      n: 58,
      title: {
        en: 'Finding n when 1 + 2 + 3 + ... + n = 666',
        ta: '1 + 2 + 3 + ... + n = 666 எனில் n-இன் மதிப்பு காணுதல்'
      },
      q: {
        en: 'If 1 + 2 + 3 + ... + n = 666, then find n.',
        ta: '1 + 2 + 3 + ... + n = 666 எனில், n-யின் மதிப்பு காண்க.'
      },
      steps: [
        mkStep(
          'Quick Solution Plan: Substitute 1 + 2 + ... + n = n(n + 1)/2 = 666, rearrange into a quadratic equation n² + n − 1332 = 0, factor it, and keep the positive natural number root.',
          'விரைவுத் தீர்வு: n(n + 1)/2 = 666 என அமைத்து n² + n − 1332 = 0 என்ற இருபடிச் சமன்பாட்டை காரணிப்படுத்தி மிகை இயல் எண் n-ஐக் காண்க.',
          'n(n + 1)/2 = 666 ⇒ n² + n − 1332 = 0',
          '\\begin{aligned} \\dfrac{n(n + 1)}{2} &= 666 \\\\ n(n + 1) &= 1332 \\\\ n^2 + n - 1332 &= 0 \\end{aligned}'
        ),
        mkStep(
          'Find two consecutive integers whose product is 1332: since 36² = 1296 is just below 1332, test 36 × 37 = 1332, and factor.',
          'பெருக்கற்பலன் 1332 தரும் அடுத்தடுத்த இரு முழு எண்களைக் காண்க: 36² = 1296 என்பதால் 36 × 37 = 1332 எனக் கண்டு காரணிப்படுத்தவும்.',
          '(n + 37)(n − 36) = 0 ⇒ n = −37 or n = 36',
          '\\begin{aligned} (n + 37)(n - 36) &= 0 \\\\ n = -37 \\quad &\\text{or} \\quad n = 36 \\end{aligned}'
        ),
        mkStep(
          'Since n is a natural number, reject n = −37 and conclude n = 36.',
          'n ஓர் இயல் எண் என்பதால் n ≠ −37; ஆகவே n = 36.',
          'n = 36 (since n ∈ N)',
          'n = 36 \\quad (\\text{since } n \\in \\mathbb{N})'
        ),
        mkStep(
          'Understand Deeply — To factor n(n + 1) = K rapidly without trial-and-error, take the floor of √K: here √1332 ≈ 36.49, so the consecutive pair MUST be 36 and 37! Checking: 36 × 37 / 2 = 18 × 37 = 666.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — n(n + 1) = K என்பதை விரைவாகத் தீர்க்க √K-இன் முழு எண் பகுதியைப் பார்த்தால் போதும்: √1332 ≈ 36.49 என்பதால் n = 36, n + 1 = 37 என உடனடியாகக் காணலாம்!',
          'Check: 36 × 37 / 2 = 18 × 37 = 666',
          '\\sqrt{1332} \\approx 36.49 \\implies 36 \\times 37 = 1332 \\implies \\dfrac{36 \\times 37}{2} = 666'
        )
      ],
      answer: '36',
      answerTa: '36',
      answerLatex: 'n = 36',
      difficulty: {
        level: 'easy',
        basis: 'Inverts the triangular number formula n(n + 1)/2 = 666 via quadratic factoring.'
      },
      ref: mkRef(81, 87, 81, 87)
    })
  ];

  const existingIds = new Set(grade.items.map(item => item.id));
  if (!Array.isArray(chapter.textbookQuestionIds)) {
    chapter.textbookQuestionIds = [];
  }

  for (const item of items) {
    if (!existingIds.has(item.id)) {
      grade.items.push(item);
      existingIds.add(item.id);
    }
    if (!chapter.textbookQuestionIds.includes(item.id)) {
      chapter.textbookQuestionIds.push(item.id);
    }
  }
})();
