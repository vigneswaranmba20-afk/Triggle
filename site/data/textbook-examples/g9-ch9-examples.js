/* Class 9 · Chapter 9 · Probability: TN SCERT 2025 Worked Examples 9.1–9.5.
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
      .chapters.find((c) => String(c.number) === '9');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const TOPIC = { en: 'Probability', ta: 'நிகழ்தகவு' };

  const step = (en, ta, eq, latex, mathTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (mathTa) out.mathTa = mathTa;
    return out;
  };

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 9.1
    {
      n: 1,
      ref: makeRef(297, 303, 314, 320),
      title: { en: 'Probability of Rolling a Number Greater Than 4', ta: 'பகடையில் 4-ஐ விடப் பெரிய எண் கிடைப்பதற்கான நிகழ்தகவு' },
      q: {
        en: 'When a dice is rolled, find the probability to get the number which is greater than 4.',
        ta: 'ஒரு பகடை உருட்டப்படும்போது, 4-ஐ விடப் பெரிய எண் கிடைப்பதற்கான நிகழ்தகவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Counting favourable outcomes {5, 6} out of 6.' },
      steps: [
        step(
          'Quick Solution Plan: List the sample space S = {1, 2, 3, 4, 5, 6} and event E = {5, 6}, then compute P(E) = n(E)/n(S).',
          'விரைவுத் தீர்வு: கூறுவெளி S = {1, 2, 3, 4, 5, 6} மற்றும் நிகழ்ச்சி E = {5, 6} என எழுதி P(E) = n(E)/n(S) காண்க.',
          'S = {1, 2, 3, 4, 5, 6}, E = {5, 6}',
          'S = \\{1, 2, 3, 4, 5, 6\\}, \\qquad E = \\{5, 6\\}'
        ),
        step(
          'Compute P(E) = n(E)/n(S) = 2/6 = 1/3 ≈ 0.333.',
          'P(E) = n(E)/n(S) = 2/6 = 1/3 ≈ 0.333.',
          'P(E) = 2/6 = 1/3 ≈ 0.333',
          'P(E) = \\dfrac{n(E)}{n(S)} = \\dfrac{2}{6} = \\dfrac{1}{3} \\approx 0.333'
        ),
        step(
          'Understand Deeply — All 6 faces of a fair die are equally likely, and only 5 and 6 are strictly greater than 4 (4 itself is excluded).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 4-ஐ விடப் பெரிய எண்கள் 5 மற்றும் 6 மட்டுமே (4 சேர்க்கப்படாது).',
          '1/3 (≈ 0.333)',
          '\\dfrac{1}{3} \\approx 0.333'
        )
      ],
      answer: '1/3 (or 2/6 ≈ 0.333)',
      answerTa: '1/3 (அல்லது 2/6 ≈ 0.333)',
      answerLatex: '\\dfrac{1}{3} \\approx 0.333'
    },

    // Example 9.2
    {
      n: 2,
      ref: makeRef(297, 303, 314, 320),
      title: { en: 'Relative Frequencies of Office Commute Modes', ta: 'அலுவலகப் பணியாளர்களின் பயண முறைகளின் ஒப்புமை நிகழ்வெண்கள்' },
      q: {
        en: 'In an office, where 42 staff members work, 7 staff members use cars, 20 staff members use two-wheelers and the remaining 15 staff members use cycles. Find the relative frequencies.',
        ta: '42 பணியாளர்கள் பணிபுரியும் ஓர் அலுவலகத்தில் 7 பேர் மகிழுந்தையும், 20 பேர் இருசக்கர வாகனத்தையும், மீதமுள்ள 15 பேர் மிதிவண்டியையும் பயன்படுத்துகிறார்கள் எனில், ஒப்புமை நிகழ்வெண்களைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Dividing each category count by total 42 and simplifying.' },
      steps: [
        step(
          'Quick Solution Plan: Divide each group count (7, 20, 15) by the total number of staff (42) and simplify fractions.',
          'விரைவுத் தீர்வு: ஒவ்வொரு குழுவின் எண்ணிக்கையையும் (7, 20, 15) மொத்தப் பணியாளர்கள் 42-ஆல் வகுத்துச் சுருக்கவும்.',
          'Total = 42',
          '\\text{Relative frequency} = \\dfrac{\\text{Group count}}{42}'
        ),
        step(
          'Compute all three relative frequencies: Car = 7/42 = 1/6, Two-wheeler = 20/42 = 10/21, Cycle = 15/42 = 5/14.',
          'மகிழுந்து = 7/42 = 1/6, இருசக்கர வாகனம் = 20/42 = 10/21, மிதிவண்டி = 15/42 = 5/14.',
          '1/6, 10/21, 5/14',
          '\\text{Car} = \\dfrac{7}{42} = \\dfrac{1}{6}, \\qquad \\text{Two-wheeler} = \\dfrac{20}{42} = \\dfrac{10}{21}, \\qquad \\text{Cycle} = \\dfrac{15}{42} = \\dfrac{5}{14}'
        ),
        step(
          'Understand Deeply — Check that the relative frequencies sum to 1: 7/42 + 20/42 + 15/42 = 42/42 = 1.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒப்புமை நிகழ்வெண்களின் கூடுதல் 7/42 + 20/42 + 15/42 = 42/42 = 1 ஆகும்.',
          '1/6 + 10/21 + 5/14 = 1',
          '\\dfrac{1}{6} + \\dfrac{10}{21} + \\dfrac{5}{14} = 1'
        )
      ],
      answer: 'Car: 1/6; Two-wheeler: 10/21; Cycle: 5/14.',
      answerTa: 'மகிழுந்து: 1/6; இருசக்கர வாகனம்: 10/21; மிதிவண்டி: 5/14.',
      answerLatex: '\\text{Car: } \\dfrac{1}{6}, \\qquad \\text{Two-wheeler: } \\dfrac{10}{21}, \\qquad \\text{Cycle: } \\dfrac{5}{14}'
    },

    // Example 9.3
    {
      n: 3,
      ref: makeRef(297, 303, 314, 320),
      title: { en: 'Relative Frequency of Team I Winning in 10 Matches', ta: '10 போட்டிகளில் அணி I வெற்றி பெறுவதற்கான ஒப்புமை நிகழ்வெண்' },
      q: {
        en: 'Team I and Team II play 10 cricket matches each of 20 overs. Their total scores in each match are tabulated. What is the relative frequency of Team I winning?',
        ta: 'அணி I மற்றும் அணி II ஆகியவை தலா 20 ஓவர்கள் கொண்ட 10 மட்டைப்பந்துப் போட்டிகளில் விளையாடிப் பெற்ற ஓட்டங்கள் அட்டவணையில் கொடுக்கப்பட்டுள்ளன. அணி I வெற்றி பெறுவதற்கான ஒப்புமை நிகழ்வெண் என்ன?'
      },
      dataTable: {
        headers: ['Match', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
        ta: { headers: ["போட்டி", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["அணி I", 200, 122, 111, 88, 156, 184, 99, 199, 121, 156], ["அணி II", 143, 123, 156, 92, 164, 72, 100, 201, 98, 157]] },
        rows: [
          ['Team I', 200, 122, 111, 88, 156, 184, 99, 199, 121, 156],
          ['Team II', 143, 123, 156, 92, 164, 72, 100, 201, 98, 157]
        ]
      },
      difficulty: { level: 'easy', basis: 'Counting matches where Team I score > Team II score and dividing by 10.' },
      steps: [
        step(
          'Quick Solution Plan: Compare scores match by match to count how many times Team I scored strictly more than Team II, then divide by 10.',
          'விரைவுத் தீர்வு: ஒவ்வொரு போட்டியிலும் அணி I, அணி II-ஐ விட அதிக ஓட்டங்கள் எடுத்த போட்டிகளை எண்ணி 10-ஆல் வகுக்கவும்.',
          'Team I > Team II in Matches 1, 6, 9',
          '\\text{Team I wins when } \\text{Score}_I > \\text{Score}_{II}'
        ),
        step(
          'Team I wins Match 1 (200 > 143), Match 6 (184 > 72), and Match 9 (121 > 98) — 3 wins out of 10 matches.',
          'அணி I போட்டி 1 (200 > 143), போட்டி 6 (184 > 72), போட்டி 9 (121 > 98) ஆகிய 3 போட்டிகளில் வென்றுள்ளது.',
          'Relative frequency = 3/10 = 0.3',
          '\\text{Relative frequency} = \\dfrac{3}{10} = 0.3'
        ),
        step(
          'Understand Deeply — Empirical (experimental) probability is simply the observed relative frequency: 3 wins in 10 trials.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சோதனை நிகழ்தகவு என்பது 10 முயற்சிகளில் கிடைத்த வெற்றி விகிதம் 3/10 = 0.3 ஆகும்.',
          '3/10 (0.3)',
          '\\dfrac{3}{10} = 0.3'
        )
      ],
      answer: '3/10 (or 0.3)',
      answerTa: '3/10 (அல்லது 0.3)',
      answerLatex: '\\dfrac{3}{10} = 0.3'
    },

    // Example 9.4
    {
      n: 4,
      ref: makeRef(300, 306, 317, 323),
      title: { en: 'Complementary Event: Probability It Will Not Rain', ta: 'நிரப்பு நிகழ்ச்சி: மழை பெய்யாமல் இருப்பதற்கான நிகழ்தகவு' },
      q: {
        en: 'The probability that it will rain tomorrow is 91/100. What is the probability that it will not rain tomorrow?',
        ta: 'நாளை மழை பெய்வதற்கான நிகழ்தகவு 91/100 எனில், மழை பெய்யாமல் இருப்பதற்கான நிகழ்தகவு என்ன?'
      },
      questionMath: {
        en: ['The probability that it will rain tomorrow is ', { latex: '\\frac{91}{100}', fallback: '91/100' }, '. What is the probability that it will not rain tomorrow?'],
        ta: ['நாளை மழை பெய்வதற்கான நிகழ்தகவு ', { latex: '\\frac{91}{100}', fallback: '91/100' }, ' எனில், மழை பெய்யாமல் இருப்பதற்கான நிகழ்தகவு என்ன?']
      },
      difficulty: { level: 'easy', basis: 'Using P(E′) = 1 − P(E).' },
      steps: [
        step(
          'Quick Solution Plan: Let E be the event of rain tomorrow, so P(E) = 91/100 = 0.91. Use P(E′) = 1 − P(E).',
          'விரைவுத் தீர்வு: மழை பெய்யும் நிகழ்ச்சி E எனில் P(E) = 0.91; மழை பெய்யாத நிகழ்ச்சிக்கு P(E′) = 1 − P(E) காண்க.',
          'P(E′) = 1 − P(E)',
          'P(E\') = 1 - P(E)'
        ),
        step(
          'Compute P(E′) = 1 − 0.91 = 0.09 (or 9/100).',
          'P(E′) = 1 − 0.91 = 0.09 (அல்லது 9/100).',
          '1 − 0.91 = 0.09',
          'P(E\') = 1 - 0.91 = 0.09 = \\dfrac{9}{100}'
        ),
        step(
          'Understand Deeply — Either it rains or it does not rain tomorrow, so P(E) + P(E′) = 1.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நாளை மழை பெய்யும் அல்லது பெய்யாது என்ற இரு நிகழ்ச்சிகளின் நிகழ்தகவுகளின் கூடுதல் 1 ஆகும்.',
          '0.09 (9/100)',
          '0.09'
        )
      ],
      answer: '0.09 (or 9/100)',
      answerTa: '0.09 (அல்லது 9/100)',
      answerLatex: '0.09'
    },

    // Example 9.5
    {
      n: 5,
      ref: makeRef(301, 307, 318, 324),
      title: { en: 'Probability of Centum Scorers in Mathematics and Not in Science', ta: 'கணிதத்தில் முழு மதிப்பெண் மற்றும் அறிவியலில் முழு மதிப்பெண் அல்லாத நிகழ்தகவு' },
      q: {
        en: 'In a recent year, of the 1184 centum scorers in various subjects in tenth standard public exams, 233 were in mathematics, 125 in social science and 106 in science. If one of the students is selected at random, find the probability of that selected student (i) is a centum scorer in Mathematics (ii) is not a centum scorer in Science.',
        ta: 'பத்தாம் வகுப்பு பொதுத் தேர்வில் பல்வேறு பாடங்களில் 1184 பேர் 100-க்கு 100 மதிப்பெண்கள் பெற்றனர். அவர்களில் 233 பேர் கணிதத்திலும், 125 பேர் சமூக அறிவியலிலும், 106 பேர் அறிவியலிலும் பெற்றவர்கள். சமவாய்ப்பு முறையில் ஒரு மாணவர் தேர்ந்தெடுக்கப்பட்டால், அவர் (i) கணிதத்தில் 100 மதிப்பெண் பெற்றவராகவும், (ii) அறிவியலில் 100 மதிப்பெண் பெறாதவராகவும் இருப்பதற்கான நிகழ்தகவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Direct ratio 233/1184 and complement 1 − 106/1184 = 539/592.' },
      steps: [
        step(
          'Quick Solution Plan: Total outcomes n(S) = 1184. Use n(E₁)/n(S) for (i) and 1 − P(E₂) for (ii).',
          'விரைவுத் தீர்வு: மொத்த எண்ணிக்கை n(S) = 1184. (i)-க்கு n(E₁)/n(S) மற்றும் (ii)-க்கு 1 − P(E₂) காண்க.',
          'n(S) = 1184, n(E₁) = 233, n(E₂) = 106',
          'n(S) = 1184, \\qquad n(E_1) = 233, \\qquad n(E_2) = 106'
        ),
        step(
          '(i) P(E₁) = 233 / 1184.',
          '(i) P(E₁) = 233 / 1184.',
          'P(E₁) = 233/1184',
          'P(E_1) = \\dfrac{233}{1184}'
        ),
        step(
          '(ii) P(not Science) = 1 − 106/1184 = (1184 − 106)/1184 = 1078/1184 = 539/592.',
          '(ii) P(E₂′) = 1 − 106/1184 = 1078/1184 = 539/592.',
          'P(E₂′) = 1078/1184 = 539/592',
          'P(E_2\') = 1 - \\dfrac{106}{1184} = \\dfrac{1078}{1184} = \\dfrac{539}{592}'
        ),
        step(
          'Understand Deeply — Notice the 125 Social Science scorers are extra context; only the total 1184, Maths (233), and Science (106) are needed.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சமூக அறிவியல் 125 என்பது கூடுதல் தகவல் மட்டுமே; இங்கு மொத்தம் 1184, கணிதம் 233, அறிவியல் 106 மட்டுமே தேவை.',
          '(i) 233/1184, (ii) 539/592',
          '\\text{(i) } \\dfrac{233}{1184}, \\qquad \\text{(ii) } \\dfrac{539}{592}'
        )
      ],
      answer: '(i) 233/1184; (ii) 539/592 (or 1078/1184).',
      answerTa: '(i) 233/1184; (ii) 539/592 (அல்லது 1078/1184).',
      answerLatex: '\\text{(i) } \\dfrac{233}{1184}, \\qquad \\text{(ii) } \\dfrac{539}{592}'
    }
  ];

  const records = examples.map((ex) => {
    const id = `c9-9-example-9-${ex.n}`;
    chapter.textbookQuestionIds.push(id);
    const out = {
      id,
      classNum: 9,
      chapter: 9,
      kind: 'textbook-example',
      exercise: '9.examples',
      label: {
        en: `Example 9.${ex.n}`,
        ta: `எடுத்துக்காட்டு 9.${ex.n}`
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
