/* Class 9 · Chapter 8 · Statistics: TN SCERT 2025 Worked Examples 8.1–8.18.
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
      .chapters.find((c) => String(c.number) === '8');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const TOPIC = { en: 'Statistics', ta: 'புள்ளியியல்' };

  const step = (en, ta, eq, latex, mathTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (mathTa) out.mathTa = mathTa;
    return out;
  };

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 8.1
    {
      n: 1,
      ref: makeRef(273, 279, 289, 295),
      title: { en: 'Mean of Grouped Data by Direct Method', ta: 'நேரடி முறையில் தொகுக்கப்பட்ட தரவின் சராசரி' },
      q: {
        en: 'The following data gives the number of residents in an area based on their age. Find the average age of the residents.',
        ta: 'ஒரு பகுதியில் வசிப்பவர்களின் வயது அடிப்படையிலான எண்ணிக்கை கொடுக்கப்பட்டுள்ளது. அங்கு வசிப்பவர்களின் சராசரி வயதைக் காண்க.'
      },
      dataTable: {
        headers: ['Age', '0–10', '10–20', '20–30', '30–40', '40–50', '50–60'],
        ta: { headers: ["வயது", "0–10", "10–20", "20–30", "30–40", "40–50", "50–60"], rows: [["குடியிருப்போர் எண்ணிக்கை (f)", 2, 6, 9, 7, 4, 2]] },
        rows: [['Number of Residents (f)', 2, 6, 9, 7, 4, 2]]
      },
      difficulty: { level: 'easy', basis: 'Computing class midvalues x, products fx, and ∑fx / ∑f.' },
      steps: [
        step(
          'Quick Solution Plan: Find each class midvalue x = (lower + upper)/2, multiply by frequency f to get fx, then divide ∑fx by ∑f.',
          'விரைவுத் தீர்வு: ஒவ்வொரு பிரிவின் மைய மதிப்பு x கண்டு, f-ஆல் பெருக்கி fx பெறுக; பின்னர் ∑fx-ஐ ∑f-ஆல் வகுக்கவும்.',
          'Mean X̄ = ∑fx / ∑f',
          '\\overline{X} = \\dfrac{\\sum fx}{\\sum f}'
        ),
        step(
          'Compute fx for each interval: 2(5)=10, 6(15)=90, 9(25)=225, 7(35)=245, 4(45)=180, 2(55)=110. Sum: ∑f = 30, ∑fx = 860.',
          'fx மதிப்புகள்: 10, 90, 225, 245, 180, 110. கூடுதல்: ∑f = 30, ∑fx = 860.',
          '∑f = 30, ∑fx = 860',
          '\\begin{aligned} \\sum f &= 2 + 6 + 9 + 7 + 4 + 2 = 30 \\\\ \\sum fx &= 10 + 90 + 225 + 245 + 180 + 110 = 860 \\end{aligned}'
        ),
        step(
          'Divide ∑fx by ∑f: Mean = 860 / 30 ≈ 28.67.',
          'சராசரி = 860 / 30 ≈ 28.67.',
          'X̄ = 860/30 ≈ 28.67',
          '\\overline{X} = \\dfrac{860}{30} = \\dfrac{86}{3} \\approx 28.67'
        ),
        step(
          'Understand Deeply — Using class midpoints assumes values in each interval are evenly spread around its centre.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பிரிவு இடைவெளிகளின் மைய மதிப்புகளைப் பயன்படுத்துவதால் தொகுக்கப்பட்ட தரவின் சராசரி எளிதாகக் கணக்கிடப்படுகிறது.',
          '28.67 years',
          '\\overline{X} \\approx 28.67'
        )
      ],
      answer: 'Average age = 28.67',
      answerTa: 'சராசரி வயது = 28.67',
      answerLatex: '\\overline{X} \\approx 28.67'
    },

    // Example 8.2
    {
      n: 2,
      ref: makeRef(274, 280, 290, 296),
      title: { en: 'Mean by Assumed Mean Method', ta: 'ஊகச் சராசரி முறையில் சராசரி காணுதல்' },
      q: {
        en: 'Find the mean for the following frequency table using the Assumed Mean Method.',
        ta: 'ஊகச் சராசரி முறையில் பின்வரும் நிகழ்வெண் அட்டவணையின் சராசரியைக் காண்க.'
      },
      dataTable: {
        headers: ['Class Interval', '100–120', '120–140', '140–160', '160–180', '180–200', '200–220', '220–240'],
        ta: { headers: ["பிரிவு இடைவெளி", "100–120", "120–140", "140–160", "160–180", "180–200", "200–220", "220–240"], rows: [["நிகழ்வெண்", 10, 8, 4, 4, 3, 1, 2]] },
        rows: [['Frequency', 10, 8, 4, 4, 3, 1, 2]]
      },
      difficulty: { level: 'medium', basis: 'Computing deviations d = x − 170 and applying A + ∑fd / ∑f.' },
      steps: [
        step(
          'Quick Solution Plan: Take assumed mean A = 170 (midpoint of 160–180), compute d = x − 170 and fd for each class, then use X̄ = A + ∑fd / ∑f.',
          'விரைவுத் தீர்வு: ஊகச் சராசரி A = 170 எனக் கொண்டு d = x − 170 மற்றும் fd கணக்கிட்டு X̄ = A + ∑fd / ∑f காண்க.',
          'A = 170; X̄ = A + ∑fd / ∑f',
          '\\overline{X} = A + \\dfrac{\\sum fd}{\\sum f}, \\qquad A = 170'
        ),
        step(
          'Sum frequencies and fd: ∑f = 32, and ∑fd = (−600 − 320 − 80 + 0 + 60 + 40 + 120) = −780.',
          '∑f = 32 மற்றும் ∑fd = −600 − 320 − 80 + 0 + 60 + 40 + 120 = −780.',
          '∑f = 32, ∑fd = −780',
          '\\sum f = 32, \\qquad \\sum fd = -600 - 320 - 80 + 0 + 60 + 40 + 120 = -780'
        ),
        step(
          'Compute X̄ = 170 + (−780)/32 = 170 − 24.375 = 145.625.',
          'X̄ = 170 − 780/32 = 170 − 24.375 = 145.625.',
          'X̄ = 170 − 24.375 = 145.625',
          '\\overline{X} = 170 + \\dfrac{-780}{32} = 170 - 24.375 = 145.625'
        ),
        step(
          'Understand Deeply — Subtracting A = 170 turns three-digit midvalues (110..230) into smaller signed numbers (−60..+60), keeping arithmetic manageable.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — A = 170-ஐக் கழிப்பதால் பெரிய மைய மதிப்புகள் சிறிய எண்களாக மாறிப் பெருக்கல் எளிதாகிறது.',
          '145.625',
          '\\overline{X} = 145.625'
        )
      ],
      answer: '145.625',
      answerTa: '145.625',
      answerLatex: '145.625'
    },

    // Example 8.3
    {
      n: 3,
      ref: makeRef(275, 281, 291, 297),
      title: { en: 'Mean by Step Deviation Method', ta: 'படி விலக்க முறையில் சராசரி காணுதல்' },
      q: {
        en: 'Find the mean of the following distribution using Step Deviation Method.',
        ta: 'படி விலக்க முறையில் பின்வரும் பரவலின் சராசரியைக் காண்க.'
      },
      dataTable: {
        headers: ['Class Interval', '0–8', '8–16', '16–24', '24–32', '32–40', '40–48'],
        ta: { headers: ["பிரிவு இடைவெளி", "0–8", "8–16", "16–24", "24–32", "32–40", "40–48"], rows: [["நிகழ்வெண் (f)", 10, 20, 14, 16, 18, 22]] },
        rows: [['Frequency (f)', 10, 20, 14, 16, 18, 22]]
      },
      difficulty: { level: 'medium', basis: 'Using d = (x − 28)/8 and computing A + (∑fd / ∑f) × c.' },
      steps: [
        step(
          'Quick Solution Plan: Take assumed mean A = 28 and class width c = 8. Compute d = (x − 28)/8 and fd, then apply X̄ = A + (∑fd / ∑f) × c.',
          'விரைவுத் தீர்வு: ஊகச் சராசரி A = 28 மற்றும் பிரிவு அகலம் c = 8 எனக் கொண்டு d = (x − 28)/8 மற்றும் fd கணக்கிட்டு X̄ = A + (∑fd / ∑f) × c காண்க.',
          'A = 28, c = 8; d = (x − 28)/8',
          '\\overline{X} = A + \\left(\\dfrac{\\sum fd}{\\sum f}\\right) \\times c, \\qquad A = 28,\\ c = 8'
        ),
        step(
          'Values of d are −3, −2, −1, 0, 1, 2, giving fd = −30, −40, −14, 0, 18, 44. Thus ∑f = 100 and ∑fd = −22.',
          'd மதிப்புகள் −3, −2, −1, 0, 1, 2; fd மதிப்புகள் −30, −40, −14, 0, 18, 44. எனவே ∑f = 100, ∑fd = −22.',
          '∑f = 100, ∑fd = −22',
          '\\sum f = 100, \\qquad \\sum fd = -30 - 40 - 14 + 0 + 18 + 44 = -22'
        ),
        step(
          'Compute X̄ = 28 + (−22 / 100) × 8 = 28 − 1.76 = 26.24.',
          'X̄ = 28 + (−22 / 100) × 8 = 28 − 1.76 = 26.24.',
          'X̄ = 28 − 1.76 = 26.24',
          '\\overline{X} = 28 + \\left(\\dfrac{-22}{100}\\right) \\times 8 = 28 - 1.76 = 26.24'
        ),
        step(
          'Understand Deeply — Step deviation shrinks deviations by dividing by c = 8, then restores the scale by multiplying by c = 8 at the end.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இடையே c = 8-ஆல் வகுத்துச் சிறிய எண்களாக்கி, இறுதியில் c = 8-ஆல் பெருக்கித் துல்லியச் சராசரி பெறப்படுகிறது.',
          '26.24',
          '\\overline{X} = 26.24'
        )
      ],
      answer: '26.24',
      answerTa: '26.24',
      answerLatex: '26.24'
    },

    // Example 8.4
    {
      n: 4,
      ref: makeRef(276, 282, 292, 298),
      title: { en: 'Sum of Deviations from the Arithmetic Mean', ta: 'கூட்டுச் சராசரியிலிருந்து விலக்கங்களின் கூடுதல்' },
      q: {
        en: 'Find the sum of the deviations from the arithmetic mean for the following observations: 21, 30, 22, 16, 24, 28, 18, 17.',
        ta: '21, 30, 22, 16, 24, 28, 18, 17 என்ற தரவுகளின் கூட்டுச் சராசரியிலிருந்து அவற்றின் விலக்கங்களின் கூடுதலைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Computing mean = 22 and summing (xᵢ − 22) = 0.' },
      steps: [
        step(
          'Quick Solution Plan: Find the arithmetic mean X̄, subtract X̄ from each observation, and add all 8 deviations.',
          'விரைவுத் தீர்வு: கூட்டுச் சராசரி X̄-ஐக் கண்டு, ஒவ்வொரு தரவிலிருந்தும் X̄-ஐக் கழித்து விலக்கங்களைக் கூட்டவும்.',
          'X̄ = (21+30+22+16+24+28+18+17)/8 = 176/8 = 22',
          '\\overline{X} = \\dfrac{21+30+22+16+24+28+18+17}{8} = \\dfrac{176}{8} = 22'
        ),
        step(
          'Sum deviations: (21−22) + (30−22) + (22−22) + (16−22) + (24−22) + (28−22) + (18−22) + (17−22) = −1 + 8 + 0 − 6 + 2 + 6 − 4 − 5 = 16 − 16 = 0.',
          'விலக்கங்களின் கூடுதல் = −1 + 8 + 0 − 6 + 2 + 6 − 4 − 5 = 16 − 16 = 0.',
          '∑(xᵢ − X̄) = 16 − 16 = 0',
          '\\sum_{i=1}^{8}(x_i - \\overline{X}) = (-1) + 8 + 0 + (-6) + 2 + 6 + (-4) + (-5) = 16 - 16 = 0'
        ),
        step(
          'Understand Deeply — For any dataset, the sum of deviations from its arithmetic mean is always 0, because the mean is the balance point of the data.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — எந்தத் தரவிற்கும் கூட்டுச் சராசரியிலிருந்து எடுக்கப்படும் விலக்கங்களின் கூடுதல் எப்போதும் 0 ஆகும்.',
          '0',
          '0'
        )
      ],
      answer: '0',
      answerTa: '0',
      answerLatex: '0'
    },

    // Example 8.5
    {
      n: 5,
      ref: makeRef(276, 282, 292, 298),
      title: { en: 'Effect of Adding a Constant to Each Observation on the Mean', ta: 'ஒவ்வொரு மதிப்புடனும் 4-ஐக் கூட்டும்போது புதிய சராசரி' },
      q: {
        en: 'The arithmetic mean of 6 values is 45 and if each value is increased by 4, then find the arithmetic mean of new set of values.',
        ta: '6 மதிப்புகளின் கூட்டுச் சராசரி 45 ஆகும். ஒவ்வொரு மதிப்புடனும் 4-ஐக் கூட்டினால் கிடைக்கும் புதிய மதிப்புகளின் கூட்டுச் சராசரியைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Using linearity of the mean: X̄_new = X̄ + 4.' },
      steps: [
        step(
          'Quick Solution Plan: Increasing each of the 6 values by 4 increases their sum by 6 × 4 = 24, so the mean increases by 24/6 = 4.',
          'விரைவுத் தீர்வு: 6 மதிப்புகளிலும் 4 கூட்டும்போது கூடுதல் 6 × 4 = 24 அதிகரிக்கிறது; எனவே சராசரி 4 அதிகரிக்கும்.',
          'New Mean = (∑xᵢ + 6×4)/6 = ∑xᵢ/6 + 4',
          '\\overline{X}_{\\text{new}} = \\dfrac{\\sum_{i=1}^6 (x_i + 4)}{6} = \\dfrac{\\sum_{i=1}^6 x_i}{6} + \\dfrac{24}{6}'
        ),
        step(
          'Compute New Mean = 45 + 4 = 49.',
          'புதிய சராசரி = 45 + 4 = 49.',
          '45 + 4 = 49',
          '\\overline{X}_{\\text{new}} = 45 + 4 = 49'
        ),
        step(
          'Understand Deeply — Adding any constant k to every observation shifts the arithmetic mean by +k.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு தரவு மதிப்புடனும் k-ஐக் கூட்டினால் சராசரியும் k அளவு அதிகரிக்கும்.',
          '49',
          '49'
        )
      ],
      answer: '49',
      answerTa: '49',
      answerLatex: '49'
    },

    // Example 8.6
    {
      n: 6,
      ref: makeRef(276, 282, 292, 298),
      title: { en: 'Effect of Dividing Each Observation by 3 on the Mean', ta: 'ஒவ்வொரு மதிப்பையும் 3-ஆல் வகுக்கும்போது புதிய சராசரி' },
      q: {
        en: 'If the arithmetic mean of 7 values is 30 and if each value is divided by 3, then find the arithmetic mean of new set of values.',
        ta: '7 மதிப்புகளின் கூட்டுச் சராசரி 30. ஒவ்வொரு மதிப்பையும் 3-ஆல் வகுத்தால் கிடைக்கும் புதிய மதிப்புகளின் கூட்டுச் சராசரியைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Using scaling property of the mean: X̄_new = X̄ / 3.' },
      steps: [
        step(
          'Quick Solution Plan: First find the original sum of the 7 values from the mean (sum = n × X̄), then divide the sum by 3 and divide by 7 to get the new mean.',
          'விரைவுத் தீர்வு: முதலில் 7 மதிப்புகளின் கூடுதலைக் (கூடுதல் = n × X̄) கண்டறிந்து, அதை 3-ஆல் வகுத்து, 7-ஆல் வகுத்தால் புதிய சராசரி கிடைக்கும்.',
          '∑xᵢ = 7 × 30 = 210',
          '\\sum_{i=1}^7 x_i = 7 \\times 30 = 210'
        ),
        step(
          'Since each value is divided by 3, the new sum is 210 / 3 = 70, so the new arithmetic mean is 70 / 7 = 10.',
          'ஒவ்வொரு மதிப்பையும் 3-ஆல் வகுக்கும்போது புதிய கூடுதல் 210 / 3 = 70 ஆகும்; எனவே புதிய கூட்டுச் சராசரி 70 / 7 = 10.',
          'New mean = (210 / 3) / 7 = 70 / 7 = 10',
          '\\overline{X}_{\\text{new}} = \\dfrac{210 / 3}{7} = \\dfrac{70}{7} = 10'
        ),
        step(
          'Understand Deeply — Scaling every observation by a non-zero constant (×k or ÷k) scales the arithmetic mean by the exact same factor.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு மதிப்பையும் k-ஆல் பெருக்கினால் அல்லது வகுத்தால் சராசரியும் k-ஆல் பெருக்கப்படும் அல்லது வகுபடும்.',
          '10',
          '10'
        )
      ],
      answer: '10',
      answerTa: '10',
      answerLatex: '10'
    },

    // Example 8.7
    {
      n: 7,
      ref: makeRef(277, 283, 293, 299),
      title: { en: 'Correcting a Misread Entry in the Mean', ta: 'தவறாகப் படிக்கப்பட்ட மதிப்பைச் சரிசெய்து சரியான சராசரி காணுதல்' },
      q: {
        en: 'The average mark of 25 students was found to be 78.4. Later on, it was found that score of 96 was misread as 69. Find the correct mean of the marks.',
        ta: '25 மாணவர்களின் சராசரி மதிப்பெண் 78.4 எனக் கணக்கிடப்பட்டது. பின்னர் 96 என்ற மதிப்பெண் 69 எனத் தவறாகப் படிக்கப்பட்டது தெரியவந்தது எனில், சரியான சராசரியைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Subtracting wrong entry 69, adding correct entry 96, and dividing by 25.' },
      steps: [
        step(
          'Quick Solution Plan: Find the incorrect total (25 × 78.4 = 1960), subtract the wrong score 69, add the correct score 96, and divide by 25.',
          'விரைவுத் தீர்வு: தவறான கூடுதல் = 25 × 78.4 = 1960. இதிலிருந்து 69-ஐக் கழித்து 96-ஐக் கூட்டி 25-ஆல் வகுக்கவும்.',
          'Incorrect ∑x = 25 × 78.4 = 1960',
          '\\text{Incorrect } \\sum x = 25 \\times 78.4 = 1960'
        ),
        step(
          'Correct ∑x = 1960 − 69 + 96 = 1987, so Correct Mean = 1987 / 25 = 79.48.',
          'சரியான ∑x = 1960 − 69 + 96 = 1987; எனவே சரியான சராசரி = 1987 / 25 = 79.48.',
          'Correct Mean = 1987 / 25 = 79.48',
          '\\begin{aligned} \\text{Correct } \\sum x &= 1960 - 69 + 96 = 1987 \\\\ \\text{Correct } \\overline{X} &= \\dfrac{1987}{25} = 79.48 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Net change in sum is +27 (96 − 69), which adds 27/25 = +1.08 directly to 78.4: 78.4 + 1.08 = 79.48!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கூடுதலில் ஏற்பட்ட நிகர மாற்றம் +27 என்பதால் சராசரியில் 27/25 = +1.08 கூடி 79.48 கிடைக்கிறது.',
          '79.48',
          '79.48'
        )
      ],
      answer: '79.48',
      answerTa: '79.48',
      answerLatex: '79.48'
    },

    // Example 8.8
    {
      n: 8,
      ref: makeRef(279, 285, 296, 302),
      title: { en: 'Median of Odd Number of Ungrouped Observations', ta: 'ஒற்றை எண்ணிக்கைத் தரவுகளின் இடைநிலை அளவு' },
      q: {
        en: 'The following are scores obtained by 11 players in a cricket match: 7, 21, 45, 12, 56, 35, 25, 0, 58, 66, 29. Find the median score.',
        ta: 'ஒரு மட்டைப்பந்துப் போட்டியில் 11 வீரர்கள் எடுத்த ஓட்டங்கள்: 7, 21, 45, 12, 56, 35, 25, 0, 58, 66, 29. இடைநிலை அளவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Sorting 11 values and picking the (11+1)/2 = 6th value.' },
      steps: [
        step(
          'Quick Solution Plan: Sort the 11 scores in ascending order and pick the ((11 + 1)/2)th = 6th value.',
          'விரைவுத் தீர்வு: 11 மதிப்புகளையும் ஏறுவரிசையில் எழுதி ((11 + 1)/2) = 6-ஆவது மதிப்பைக் காண்க.',
          'Sorted: 0, 7, 12, 21, 25, 29, 35, 45, 56, 58, 66',
          '0,\\ 7,\\ 12,\\ 21,\\ 25,\\ 29,\\ 35,\\ 45,\\ 56,\\ 58,\\ 66'
        ),
        step(
          'Since n = 11 is odd, Median = ((11 + 1)/2)th value = 6th value = 29.',
          'n = 11 (ஒற்றை எண்) என்பதால் இடைநிலை = 6-ஆவது மதிப்பு = 29.',
          '6th value = 29',
          '\\text{Median} = \\left(\\dfrac{11 + 1}{2}\\right)^{\\text{th}} \\text{ value} = 6^{\\text{th}} \\text{ value} = 29'
        ),
        step(
          'Understand Deeply — Five scores lie below 29 and five scores lie above 29, so 29 sits at the exact middle.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 29-க்குக் கீழ் 5 மதிப்புகளும் மேல் 5 மதிப்புகளும் உள்ளன.',
          '29',
          '29'
        )
      ],
      answer: '29',
      answerTa: '29',
      answerLatex: '29'
    },

    // Example 8.9
    {
      n: 9,
      ref: makeRef(280, 286, 296, 302),
      title: { en: 'Median of Even Number of Ungrouped Observations', ta: 'இரட்டை எண்ணிக்கைத் தரவுகளின் இடைநிலை அளவு' },
      q: {
        en: 'For the following ungrouped data 10, 17, 16, 21, 13, 18, 12, 10, 19, 22, find the median.',
        ta: '10, 17, 16, 21, 13, 18, 12, 10, 19, 22 என்ற தொகுக்கப்படாத தரவின் இடைநிலை அளவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Sorting 10 values and averaging the 5th and 6th values.' },
      steps: [
        step(
          'Quick Solution Plan: Sort the 10 values in ascending order and average the 5th and 6th values.',
          'விரைவுத் தீர்வு: 10 மதிப்புகளையும் ஏறுவரிசையில் எழுதி 5-ஆவது மற்றும் 6-ஆவது மதிப்புகளின் சராசரியைக் காண்க.',
          'Sorted: 10, 10, 12, 13, 16, 17, 18, 19, 21, 22',
          '10,\\ 10,\\ 12,\\ 13,\\ 16,\\ 17,\\ 18,\\ 19,\\ 21,\\ 22'
        ),
        step(
          'Median = average of 5th (16) and 6th (17) values = (16 + 17)/2 = 16.5.',
          'இடைநிலை = (16 + 17)/2 = 33/2 = 16.5.',
          '(16 + 17)/2 = 16.5',
          '\\text{Median} = \\dfrac{16 + 17}{2} = \\dfrac{33}{2} = 16.5'
        ),
        step(
          'Understand Deeply — Remember to keep duplicates (both 10s) when sorting; dropping a duplicate would shift the middle position!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வரிசைப்படுத்தும்போது மீண்டும் வரும் மதிப்புகளையும் (இரு 10-களையும்) கட்டாயம் சேர்த்து எழுத வேண்டும்.',
          '16.5',
          '16.5'
        )
      ],
      answer: '16.5',
      answerTa: '16.5',
      answerLatex: '16.5'
    },

    // Example 8.10
    {
      n: 10,
      ref: makeRef(280, 286, 296, 302),
      title: { en: 'Comparing Achievement in Two Subjects Using Medians', ta: 'இடைநிலை அளவுகள் மூலம் இரு பாடங்களின் அடைவு நிலையை ஒப்பிடுதல்' },
      q: {
        en: 'The table represents the marks obtained by 12 students in Mathematics and Science. Indicate in which subject the level of achievement is higher.',
        ta: '12 மாணவர்கள் கணிதம் மற்றும் அறிவியல் பாடங்களில் பெற்ற மதிப்பெண்கள் கொடுக்கப்பட்டுள்ளன. எந்தப் பாடத்தில் அடைவு நிலை அதிகமாக உள்ளது?'
      },
      dataTable: {
        headers: ['Subject', 'Marks'],
        ta: { headers: ["பாடம்", "மதிப்பெண்கள்"], rows: [["கணிதம்", "52, 55, 32, 30, 60, 44, 28, 25, 50, 75, 33, 62"], ["அறிவியல்", "54, 42, 48, 49, 27, 25, 24, 19, 28, 58, 42, 69"]] },
        rows: [
          ['Mathematics', '52, 55, 32, 30, 60, 44, 28, 25, 50, 75, 33, 62'],
          ['Science', '54, 42, 48, 49, 27, 25, 24, 19, 28, 58, 42, 69']
        ]
      },
      difficulty: { level: 'easy', basis: 'Sorting both 12-mark lists and comparing their medians (47 vs 42).' },
      steps: [
        step(
          'Quick Solution Plan: Sort each list of 12 marks in ascending order and compute the median (average of 6th and 7th values) for both subjects.',
          'விரைவுத் தீர்வு: இரு பாட மதிப்பெண்களையும் ஏறுவரிசையில் எழுதி 6-ஆவது மற்றும் 7-ஆவது மதிப்புகளின் சராசரியாக இடைநிலை கண்டு ஒப்பிடுக.',
          'n = 12 ⇒ average of 6th and 7th values',
          '\\text{Median} = \\dfrac{6^{\\text{th}} + 7^{\\text{th}}}{2}'
        ),
        step(
          'Maths sorted: 25, 28, 30, 32, 33, 44, 50, 52, 55, 60, 62, 75 ⇒ Median = (44 + 50)/2 = 47. Science sorted: 19, 24, 25, 27, 28, 42, 42, 48, 49, 54, 58, 69 ⇒ Median = (42 + 42)/2 = 42.',
          'கணித இடைநிலை = (44 + 50)/2 = 47; அறிவியல் இடைநிலை = (42 + 42)/2 = 42.',
          'Median(Maths) = 47, Median(Science) = 42',
          '\\text{Median (Maths)} = \\dfrac{44+50}{2} = 47, \\qquad \\text{Median (Science)} = \\dfrac{42+42}{2} = 42'
        ),
        step(
          'Understand Deeply — Since 47 > 42, the median achievement in Mathematics is higher than in Science.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 47 > 42 என்பதால் கணிதத்தில் அடைவு நிலை அதிகமாக உள்ளது.',
          'Mathematics (47 > 42)',
          '47 > 42 \\implies \\text{Mathematics}'
        )
      ],
      answer: 'Achievement is higher in Mathematics (median 47 vs 42 in Science).',
      answerTa: 'கணிதத்தில் அடைவு நிலை அதிகம் (இடைநிலை 47 > அறிவியல் 42).',
      answerLatex: '\\text{Mathematics (median } 47 > 42\\text{)}'
    },

    // Example 8.11
    {
      n: 11,
      ref: makeRef(281, 287, 297, 303),
      title: { en: 'Median of an Ungrouped Frequency Distribution', ta: 'தொகுக்கப்படாத நிகழ்வெண் பரவலின் இடைநிலை அளவு' },
      q: {
        en: 'Calculate the median for the following data: Heights (cm) 160, 150, 152, 161, 156, 154, 155 with frequencies 12, 8, 4, 4, 3, 3, 7 respectively.',
        ta: 'பின்வரும் தரவின் இடைநிலை அளவைக் காண்க: உயரம் (செ.மீ) 160, 150, 152, 161, 156, 154, 155; மாணவர்கள் எண்ணிக்கை 12, 8, 4, 4, 3, 3, 7.'
      },
      dataTable: {
        headers: ['Height (cm)', '150', '152', '154', '155', '156', '160', '161'],
        ta: { headers: ["உயரம் (செ.மீ)", "150", "152", "154", "155", "156", "160", "161"], rows: [["மாணவர்களின் எண்ணிக்கை", 8, 4, 3, 7, 3, 12, 4]] },
        rows: [['No. of Students', 8, 4, 3, 7, 3, 12, 4]]
      },
      difficulty: { level: 'easy', basis: 'Sorting heights, forming cumulative frequency, and locating the 21st item.' },
      steps: [
        step(
          'Quick Solution Plan: Arrange heights in ascending order, compute cumulative frequencies (cf) up to N = 41, and locate the ((41 + 1)/2)th = 21st item.',
          'விரைவுத் தீர்வு: உயரங்களை ஏறுவரிசையில் எழுதி குவிவு நிகழ்வெண் (cf) கண்டு, ((41 + 1)/2) = 21-ஆவது மதிப்பைக் காண்க.',
          'N = 41 ⇒ (41 + 1)/2 = 21st value',
          'N = 41 \\implies \\text{Median} = \\left(\\dfrac{41+1}{2}\\right)^{\\text{th}} = 21^{\\text{st}} \\text{ value}'
        ),
        step(
          'Cumulative frequencies: 8 (150), 12 (152), 15 (154), 22 (155). Since the 16th through 22nd students all have height 155 cm, the 21st value is 155 cm.',
          'குவிவு நிகழ்வெண்கள்: 8 (150), 12 (152), 15 (154), 22 (155). 16 முதல் 22 வரையுள்ள மாணவர்களின் உயரம் 155 செ.மீ என்பதால் 21-ஆவது மதிப்பு 155 செ.மீ.',
          'cf just ≥ 21 is 22 ⇒ Median = 155 cm',
          '\\text{cf} = 22 \\ge 21 \\implies \\text{Median} = 155\\text{ cm}'
        ),
        step(
          'Understand Deeply — Always sort the heights (150, 152, 154, 155, 156, 160, 161) before accumulating frequencies!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — குவிவு நிகழ்வெண் கணக்கிடும் முன் உயரங்களை ஏறுவரிசையில் அமைப்பது கட்டாயம்.',
          '155 cm',
          '155\\text{ cm}'
        )
      ],
      answer: '155 cm',
      answerTa: '155 செ.மீ',
      answerLatex: '155\\text{ cm}'
    },

    // Example 8.12
    {
      n: 12,
      ref: makeRef(282, 288, 299, 305),
      title: { en: 'Median of Grouped Data (Weekly Expenditure)', ta: 'தொகுக்கப்பட்ட தரவின் இடைநிலை அளவு (வாராந்திரச் செலவு)' },
      q: {
        en: 'The following table gives the weekly expenditure of 200 families. Find the median of the weekly expenditure.',
        ta: '200 குடும்பங்களின் வாராந்திரச் செலவு விவரம் அட்டவணையில் கொடுக்கப்பட்டுள்ளது. வாராந்திரச் செலவின் இடைநிலை அளவைக் காண்க.'
      },
      dataTable: {
        headers: ['Weekly expenditure (₹)', '0–1000', '1000–2000', '2000–3000', '3000–4000', '4000–5000'],
        ta: { headers: ["வாரச் செலவு (₹)", "0–1000", "1000–2000", "2000–3000", "3000–4000", "4000–5000"], rows: [["குடும்பங்கள் (f)", 28, 46, 54, 42, 30]] },
        rows: [['Families (f)', 28, 46, 54, 42, 30]]
      },
      difficulty: { level: 'medium', basis: 'Locating median class 2000–3000 and applying l + ((N/2 − m)/f) × c.' },
      steps: [
        step(
          'Quick Solution Plan: Build cumulative frequencies (28, 74, 128, 170, 200), locate N/2 = 100 in class 2000–3000, and apply Median = l + ((N/2 − m)/f) × c.',
          'விரைவுத் தீர்வு: குவிவு நிகழ்வெண்கள் (28, 74, 128, 170, 200) கண்டு N/2 = 100 அமையும் இடைநிலை பிரிவு 2000–3000-இல் சூத்திரத்தைப் பயன்படுத்துக.',
          'N/2 = 100 ⇒ median class 2000–3000; l = 2000, m = 74, f = 54, c = 1000',
          'l = 2000,\\quad \\dfrac{N}{2} = 100,\\quad m = 74,\\quad f = 54,\\quad c = 1000'
        ),
        step(
          'Substitute into the grouped median formula and simplify.',
          'சூத்திரத்தில் பிரதியிட்டுச் சுருக்கவும்.',
          'Median = 2000 + ((100 − 74)/54) × 1000 = 2000 + 481.48 = ₹2,481.48',
          '\\text{Median} = 2000 + \\left(\\dfrac{100 - 74}{54}\\right) \\times 1000 = 2000 + \\dfrac{26000}{54} \\approx 2000 + 481.48 = \\text{Rs. }2481.48'
        ),
        step(
          'Understand Deeply — Sanity check: the result ₹2,481.48 lies squarely inside the median class [2000, 3000].',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — விடை ₹2,481.48 இடைநிலை பிரிவான [2000, 3000]-க்குள்ளேயே அமைந்துள்ளது.',
          '₹2,481.48',
          '\\text{Rs. }2481.48'
        )
      ],
      answer: '₹2,481.48',
      answerTa: '₹2,481.48',
      answerLatex: '\\text{Rs. }2481.48'
    },

    // Example 8.13
    {
      n: 13,
      ref: makeRef(283, 289, 300, 306),
      title: { en: 'Finding Missing Frequency x from Given Median', ta: 'கொடுக்கப்பட்ட இடைநிலையிலிருந்து விடுபட்ட நிகழ்வெண் x காணுதல்' },
      q: {
        en: 'The Median of the following data is 24. Find the value of x.',
        ta: 'பின்வரும் தரவின் இடைநிலை அளவு 24 எனில், x-இன் மதிப்பைக் காண்க.'
      },
      dataTable: {
        headers: ['Class Interval', '0–10', '10–20', '20–30', '30–40', '40–50'],
        ta: { headers: ["பிரிவு இடைவெளி", "0–10", "10–20", "20–30", "30–40", "40–50"], rows: [["நிகழ்வெண் (f)", 6, 24, "x", 16, 9]] },
        rows: [['Frequency (f)', 6, 24, 'x', 16, 9]]
      },
      difficulty: { level: 'medium', basis: 'Using median = 24 to identify class 20–30 and solving for x.' },
      steps: [
        step(
          'Quick Solution Plan: Since Median = 24, the median class is 20–30 (l = 20, m = 30, f = x, c = 10, N = 55 + x). Substitute into the median formula and solve for x.',
          'விரைவுத் தீர்வு: இடைநிலை = 24 என்பதால் இடைநிலை பிரிவு 20–30 (l = 20, m = 30, f = x, c = 10, N = 55 + x). சூத்திரத்தில் பிரதியிட்டு x காண்க.',
          'l = 20, m = 30, f = x, c = 10, N = 55 + x',
          'l = 20,\\quad m = 30,\\quad f = x,\\quad c = 10,\\quad N = 55 + x'
        ),
        step(
          'Solve 24 = 20 + (((55 + x)/2 − 30) / x) × 10.',
          '24 = 20 + (((55 + x)/2 − 30) / x) × 10 என்ற சமன்பாட்டைத் தீர்க்கவும்.',
          '4 = 5(x − 5)/x ⇒ 4x = 5x − 25 ⇒ x = 25',
          '\\begin{aligned} 24 &= 20 + \\left(\\dfrac{\\frac{55+x}{2} - 30}{x}\\right) \\times 10 \\\\ 4 &= \\dfrac{5(x - 5)}{x} \\implies 4x = 5x - 25 \\implies x = 25 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Check: with x = 25, N = 80, N/2 = 40, and 20 + ((40 − 30)/25)×10 = 20 + 4 = 24.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: x = 25 எனில் N = 80, N/2 = 40; 20 + (10/25)×10 = 24.',
          'x = 25',
          'x = 25'
        )
      ],
      answer: 'x = 25',
      answerTa: 'x = 25',
      answerLatex: 'x = 25'
    },

    // Example 8.14
    {
      n: 14,
      ref: makeRef(285, 291, 302, 308),
      title: { en: 'Mode of Ungrouped Wages Data', ta: 'தொகுக்கப்படாத கூலித் தரவின் முகடு' },
      q: {
        en: 'In a rice mill, seven labours are receiving the daily wages of ₹500, ₹600, ₹600, ₹800, ₹800, ₹800 and ₹1000, find the modal wage.',
        ta: 'ஒரு அரிசி ஆலையில் 7 தொழிலாளர்கள் பெறும் தினக்கூலி ₹500, ₹600, ₹600, ₹800, ₹800, ₹800 மற்றும் ₹1000 எனில், முகடுக் கூலியைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Identifying the most frequently occurring value (₹800).' },
      steps: [
        step(
          'Quick Solution Plan: List each distinct daily wage and count how many workers receive it; the most frequent wage is the mode.',
          'விரைவுத் தீர்வு: ஒவ்வொரு தினக்கூலி மதிப்பும் எத்தனை முறை வருகிறது என எண்ணி, அதிக முறை வரும் மதிப்பை முகடாகத் தேர்ந்தெடுக்கவும்.',
          'Wages: ₹500, ₹600, ₹600, ₹800, ₹800, ₹800, ₹1000',
          '\\text{Data: } \\text{Rs. }500,\\ \\text{Rs. }600,\\ \\text{Rs. }600,\\ \\text{Rs. }800,\\ \\text{Rs. }800,\\ \\text{Rs. }800,\\ \\text{Rs. }1000'
        ),
        step(
          'Count the frequencies: ₹500 occurs 1 time, ₹600 occurs 2 times, ₹800 occurs 3 times, and ₹1000 occurs 1 time.',
          'நிகழ்வெண்கள்: ₹500 (1 முறை), ₹600 (2 முறை), ₹800 (3 முறை), ₹1000 (1 முறை) என வருகின்றன.',
          '₹500 (1×), ₹600 (2×), ₹800 (3×), ₹1000 (1×)',
          '\\text{Frequency of } \\text{Rs. }800 = 3 \\text{ (highest)}'
        ),
        step(
          'Understand Deeply — ₹800 occurs three times (more than any other wage), so the modal wage is ₹800.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ₹800 அதிகபட்சமாக 3 முறை வருவதால் முகடு ₹800 ஆகும்.',
          'Mode = ₹800',
          '\\text{Mode} = \\text{Rs. }800'
        )
      ],
      answer: '₹800',
      answerTa: '₹800',
      answerLatex: '\\text{Rs. }800'
    },

    // Example 8.15
    {
      n: 15,
      ref: makeRef(285, 291, 302, 308),
      title: { en: 'Trimodal Distribution (Multiple Modes)', ta: 'மும்முகடுப் பரவல் (பல முகடுகள்)' },
      q: {
        en: 'Find the mode for the set of values 17, 18, 20, 20, 21, 21, 22, 22.',
        ta: '17, 18, 20, 20, 21, 21, 22, 22 என்ற தரவின் முகட்டைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Identifying three tied highest-frequency values 20, 21, 22.' },
      steps: [
        step(
          'Quick Solution Plan: Arrange and count the frequency of each value; every value tied for the highest frequency is a mode.',
          'விரைவுத் தீர்வு: ஒவ்வொரு மதிப்பும் எத்தனை முறை வருகிறது என எண்ணி, அதிகபட்ச சம நிகழ்வெண் கொண்ட அனைத்து மதிப்புகளையும் முகடுகளாகத் தேர்ந்தெடுக்கவும்.',
          '17 (1×), 18 (1×), 20 (2×), 21 (2×), 22 (2×)',
          '17\\ (1\\times),\\ 18\\ (1\\times),\\ 20\\ (2\\times),\\ 21\\ (2\\times),\\ 22\\ (2\\times)'
        ),
        step(
          'The highest frequency is 2, and the values 20, 21, and 22 each occur 2 times.',
          '20, 21, 22 ஆகிய மூன்றும் அதிகபட்சமாகத் தலா 2 முறை வருகின்றன.',
          '20, 21, and 22 each occur twice',
          '\\text{Modes} = 20,\\ 21,\\ 22 \\text{ (each occurs 2 times)}'
        ),
        step(
          'Understand Deeply — A dataset can have more than one mode: here there are three modes, so it is a trimodal distribution.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரு தரவிற்கு ஒன்றுக்கு மேற்பட்ட முகடுகள் இருக்கலாம்; இங்கு மூன்று முகடுகள் உள்ளதால் இது மும்முகடுப் பரவலாகும்.',
          '20, 21, 22',
          '20,\\ 21,\\ 22'
        )
      ],
      answer: '20, 21, and 22 (three modes).',
      answerTa: '20, 21 மற்றும் 22 (மும்முகடு).',
      answerLatex: '20,\\ 21,\\ 22'
    },

    // Example 8.16
    {
      n: 16,
      ref: makeRef(285, 291, 303, 309),
      title: { en: 'Mode of an Ungrouped Frequency Distribution', ta: 'தொகுக்கப்படாத நிகழ்வெண் பரவலின் முகடு' },
      q: {
        en: 'A set of numbers consists of five 4’s, four 5’s, nine 6’s, and six 9’s. What is the mode?',
        ta: 'ஒரு எண் தொகுப்பில் ஐந்து 4-கள், நான்கு 5-கள், ஒன்பது 6-கள் மற்றும் ஆறு 9-கள் உள்ளன எனில், முகடு என்ன?'
      },
      dataTable: {
        headers: ['Size of item', '4', '5', '6', '9'],
        ta: { headers: ["மதிப்பு", "4", "5", "6", "9"], rows: [["நிகழ்வெண்", 5, 4, 9, 6]] },
        rows: [['Frequency', 5, 4, 9, 6]]
      },
      difficulty: { level: 'easy', basis: 'Selecting the value 6 with maximum frequency 9.' },
      steps: [
        step(
          'Quick Solution Plan: Compare the frequencies (5, 4, 9, 6) from the table and pick the item whose frequency is largest.',
          'விரைவுத் தீர்வு: அட்டவணையிலுள்ள நிகழ்வெண்களை (5, 4, 9, 6) ஒப்பிட்டு அதிகபட்ச நிகழ்வெண் கொண்ட மதிப்பைத் தேர்ந்தெடுக்கவும்.',
          'Frequencies: f(4)=5, f(5)=4, f(6)=9, f(9)=6',
          'f(4)=5,\\quad f(5)=4,\\quad f(6)=9,\\quad f(9)=6'
        ),
        step(
          'The highest frequency is 9, which corresponds to the item 6.',
          'அதிகபட்ச நிகழ்வெண் 9 ஆகும்; அதற்குரிய மதிப்பு 6 ஆகும்.',
          'Max frequency = 9 for item 6',
          '\\max f = 9 \\quad (\\text{for } x = 6)'
        ),
        step(
          'Understand Deeply — Do not confuse the maximum frequency (9) with the mode itself (6): the mode is the data value 6.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — அதிகபட்ச நிகழ்வெண்ணான 9-ஐ முகடு எனத் தவறாக எழுதக்கூடாது; அதன் மதிப்பான 6 என்பதே முகடாகும்.',
          'Mode = 6',
          '\\text{Mode} = 6'
        )
      ],
      answer: '6',
      answerTa: '6',
      answerLatex: '6'
    },

    // Example 8.17
    {
      n: 17,
      ref: makeRef(286, 292, 303, 309),
      title: { en: 'Mode of Grouped Data with Discontinuous Class Intervals', ta: 'தொடர்ச்சியற்ற பிரிவு இடைவெளிகளின் முகடு காணுதல்' },
      q: {
        en: 'Find the mode for the following data.',
        ta: 'பின்வரும் தரவின் முகட்டைக் காண்க.'
      },
      dataTable: {
        headers: ['Marks', '1–5', '6–10', '11–15', '16–20', '21–25'],
        ta: { headers: ["மதிப்பெண்கள்", "1–5", "6–10", "11–15", "16–20", "21–25"], rows: [["மாணவர்களின் எண்ணிக்கை", 7, 10, 16, 32, 24]] },
        rows: [['No. of students', 7, 10, 16, 32, 24]]
      },
      difficulty: { level: 'medium', basis: 'Converting to continuous intervals (15.5–20.5) and applying the grouped mode formula.' },
      steps: [
        step(
          'Quick Solution Plan: Convert discontinuous intervals to continuous ones by subtracting 0.5 from lower limits and adding 0.5 to upper limits. The modal class is 15.5–20.5 (f = 32).',
          'விரைவுத் தீர்வு: தொடர்ச்சியான பிரிவுகளாக மாற்றக் கீழ் எல்லையிலிருந்து 0.5 கழித்து மேல் எல்லையுடன் 0.5 கூட்டவும். முகடு பிரிவு 15.5–20.5 (f = 32).',
          'l = 15.5, f = 32, f₁ = 16, f₂ = 24, c = 5',
          'l = 15.5,\\quad f = 32,\\quad f_1 = 16,\\quad f_2 = 24,\\quad c = 5'
        ),
        step(
          'Substitute into Mode = l + ((f − f₁) / (2f − f₁ − f₂)) × c.',
          'முகடு சூத்திரத்தில் பிரதியிட்டுச் சுருக்கவும்.',
          'Mode = 15.5 + ((32 − 16) / (64 − 16 − 24)) × 5 = 15.5 + (16/24) × 5 = 15.5 + 3.33 = 18.83',
          '\\text{Mode} = 15.5 + \\left(\\dfrac{32 - 16}{2(32) - 16 - 24}\\right) \\times 5 = 15.5 + \\dfrac{16}{24} \\times 5 = 15.5 + 3.33 = 18.83'
        ),
        step(
          'Understand Deeply — Adjusting class boundaries by ±0.5 is essential so that l = 15.5 (not 16) and class width c = 5 (not 4).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ±0.5 சரிசெய்தால் மட்டுமே l = 15.5 மற்றும் பிரிவு அகலம் c = 5 சரியாகக் கிடைக்கும்.',
          '18.83',
          '18.83'
        )
      ],
      answer: '18.83',
      answerTa: '18.83',
      answerLatex: '18.83'
    },

    // Example 8.18
    {
      n: 18,
      ref: makeRef(287, 293, 304, 310),
      title: { en: 'Finding Median Using the Empirical Relation', ta: 'அனுபவத் தொடர்பு மூலம் இடைநிலை காணுதல்' },
      q: {
        en: 'In a distribution, the mean and mode are 66 and 60 respectively. Calculate the median.',
        ta: 'ஒரு பரவலின் சராசரி மற்றும் முகடு முறையே 66 மற்றும் 60 எனில், இடைநிலை அளவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Estimating the median with the textbook’s empirical relationship.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute Mean = 66 and Mode = 60 into the empirical relationship for a nearly symmetric distribution.',
          'விரைவுத் தீர்வு: ஏறத்தாழச் சமச்சீரான பரவலுக்கான அனுபவத் தொடர்பில் சராசரி = 66, முகடு = 60 எனப் பிரதியிடுக.',
          'Mode ≈ 3 Median − 2 Mean',
          '\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}'
        ),
        step(
          'Write M for the median. Add twice the mean to the mode and divide by three.',
          'இடைநிலையை M என்க. முகட்டுடன் சராசரியின் இருமடங்கைக் கூட்டி மூன்றால் வகுக்கவும்.',
          'Median ≈ 192 / 3 = 64',
          '\\begin{aligned} 3M &\\approx 60+2(66)=192 \\\\ M &\\approx \\dfrac{192}{3}=64 \\end{aligned}'
        ),
        step(
          'Understand Deeply — For this estimate, the median is two units below the mean and four units above the mode. The empirical relationship is approximate, so an exact median would require the data.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இந்த மதிப்பீட்டில் இடைநிலை சராசரியை விட 2 குறைவு, முகட்டை விட 4 அதிகம். அனுபவத் தொடர்பு தோராயமானது. துல்லியமான இடைநிலைக்குத் தரவுகள் தேவை.',
          'M ≈ 64',
          'M \\approx 64'
        )
      ],
      answer: 'Median ≈ 64',
      answerTa: 'இடைநிலை ≈ 64',
      answerLatex: 'M \\approx 64'
    }
  ];

  const records = examples.map((ex) => {
    const id = `c9-8-example-8-${ex.n}`;
    chapter.textbookQuestionIds.push(id);
    const out = {
      id,
      classNum: 9,
      chapter: 8,
      kind: 'textbook-example',
      exercise: '8.examples',
      label: {
        en: `Example 8.${ex.n}`,
        ta: `எடுத்துக்காட்டு 8.${ex.n}`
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
