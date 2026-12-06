/* Class 10 · Chapter 8 · Statistics and Probability: TN SCERT 2025 Worked Examples 8.1–8.31.
 * Project EUREKA V1.0 — bilingual (EN + TA) step-by-step solutions with ChatGPT-style KaTeX.
 * Tamil wording is marked translationReview: "pending" pending independent editorial review.
 */
(() => {
  'use strict';

  const grade = window.TRIGGLE_CLASSES && window.TRIGGLE_CLASSES[10];
  const chapter = window.TRIGGLE_CURRICULUM && window.TRIGGLE_CURRICULUM.grades
    ?.find(g => g.grade === 10)?.chapters?.find(c => String(c.number) === '8');
  if (!grade || !chapter) return;

  const SOURCE = 'https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view';
  const TOPIC = { en: 'Statistics and Probability', ta: 'புள்ளியியலும் நிகழ்தகவும்' };

  const step = (en, ta, eq, latex) => ({
    en,
    ta,
    eq,
    math: { latex, display: true, fallback: eq }
  });

  const ref = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Ten Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const makeItem = (n, cfg) => {
    const item = {
      id: `c10-8-example-8-${n}`,
      classNum: 10,
      chapter: '8',
      exercise: '8.examples',
      kind: 'textbook-example',
      topic: TOPIC,
      label: { en: `Example 8.${n}`, ta: `எடுத்துக்காட்டு 8.${n}` },
      title: cfg.title,
      q: cfg.q,
      steps: cfg.steps,
      answer: cfg.answer,
      answerTa: cfg.answerTa,
      answerMath: { latex: cfg.answerLatex, display: true, fallback: cfg.answer },
      difficulty: cfg.difficulty,
      source: SOURCE,
      reference: cfg.reference,
      edition: '2025',
      translationReview: 'pending'
    };
    if (cfg.dataTable) item.dataTable = cfg.dataTable;
    return item;
  };

  const items = [
    // Example 8.1
    makeItem(1, {
      title: {
        en: 'Range and coefficient of range of ungrouped data',
        ta: 'தொகுக்கப்படாத தரவின் வீச்சு மற்றும் வீச்சுக்கெழு'
      },
      q: {
        en: 'Find the range and coefficient of range of the following data: 25, 67, 48, 53, 18, 39, 44.',
        ta: 'கொடுக்கப்பட்ட தரவுப் புள்ளிகளுக்கு வீச்சு மற்றும் வீச்சுக்கெழு ஆகியவற்றைக் காண்க: 25, 67, 48, 53, 18, 39, 44.'
      },
      steps: [
        step(
          'Quick Solution Plan: Identify the largest value L and smallest value S from the data, then compute R = L − S and Coefficient of range = (L − S) / (L + S).',
          'விரைவுத் தீர்வு: தரவில் உள்ள மிகப் பெரிய மதிப்பு L மற்றும் மிகச் சிறிய மதிப்பு S ஆகியவற்றைக் கண்டறிந்து, வீச்சு R = L − S மற்றும் வீச்சுக்கெழு = (L − S) / (L + S) ஆகியவற்றைக் கணக்கிடுக.',
          'L = 67, S = 18',
          String.raw`L = 67, \quad S = 18`
        ),
        step(
          'Subtract the smallest value from the largest value to obtain the range R.',
          'மிகப் பெரிய மதிப்பிலிருந்து மிகச் சிறிய மதிப்பைக் கழித்து வீச்சு R-ஐக் காண்க.',
          'R = L − S = 67 − 18 = 49',
          String.raw`\begin{aligned} R &= L - S \\ &= 67 - 18 = 49 \end{aligned}`
        ),
        step(
          'Divide the difference (L − S) by the sum (L + S) to obtain the coefficient of range.',
          'வேறுபாடு (L − S)-ஐ கூடுதல் (L + S)-ஆல் வகுத்து வீச்சுக்கெழுவைக் காண்க.',
          'Coefficient of range = (67 − 18) / (67 + 18) = 49 / 85 ≈ 0.576',
          String.raw`\begin{aligned} \text{Coefficient of range} &= \dfrac{L - S}{L + S} \\ &= \dfrac{67 - 18}{67 + 18} = \dfrac{49}{85} \approx 0.576 \end{aligned}`
        ),
        step(
          'Understand Deeply — Range measures absolute spread in the original units, whereas the coefficient of range is a unit-free relative measure between 0 and 1 (for positive data) that lets us compare spread across different datasets.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வீச்சு என்பது தரவின் அலகிலேயே பரவலை அளக்கும் தனித்த அளவை; வீச்சுக்கெழு என்பது அலகற்ற ஒப்பீட்டு அளவையாகும் (மிகை எண்களுக்கு 0 முதல் 1 வரை). இதனால் வெவ்வேறு அலகுகள் கொண்ட தரவுகளின் பரவலை ஒப்பிட முடியும்.',
          '0 ≤ (L − S) / (L + S) < 1 for positive data',
          String.raw`0 \leq \dfrac{L - S}{L + S} < 1`
        )
      ],
      answer: 'Range = 49; Coefficient of range = 0.576',
      answerTa: 'வீச்சு = 49; வீச்சுக்கெழு = 0.576',
      answerLatex: String.raw`R = 49, \quad \text{Coefficient of range} = \dfrac{49}{85} \approx 0.576`,
      difficulty: { level: 'easy', basis: 'Direct substitution of extreme values L and S into two basic dispersion formulas.' },
      reference: ref(304, 310, 312, 318)
    }),

    // Example 8.2
    makeItem(2, {
      title: {
        en: 'Range of a grouped frequency distribution',
        ta: 'தொகுக்கப்பட்ட நிகழ்வெண் பரவலின் வீச்சு'
      },
      q: {
        en: 'Find the range of the following distribution.',
        ta: 'கொடுக்கப்பட்ட பரவலின் வீச்சு காண்க.'
      },
      dataTable: {
        headers: ['Age (in years)', '16–18', '18–20', '20–22', '22–24', '24–26', '26–28'],
        rows: [['Number of students', 0, 4, 6, 8, 2, 2]],
        ta: {
          headers: ['வயது (வருடங்களில்)', '16–18', '18–20', '20–22', '22–24', '24–26', '26–28'],
          rows: [['மாணவர்களின் எண்ணிக்கை', 0, 4, 6, 8, 2, 2]]
        }
      },
      steps: [
        step(
          'Quick Solution Plan: Find the first and last intervals with students in them. The difference between their outer boundaries gives the range estimated from the grouped data.',
          'விரைவுத் தீர்வு: மாணவர்கள் உள்ள முதல் மற்றும் இறுதி இடைவெளிகளைக் காண்க. அவற்றின் வெளி எல்லைகளின் வேறுபாடு தொகுக்கப்பட்ட தரவிலிருந்து பெறும் தோராய வீச்சு.',
          'L = 28, S = 18',
          String.raw`L = 28, \quad S = 18`
        ),
        step(
          'The 16–18 interval has zero students, so the occupied intervals begin at 18 and extend to 28.',
          '16–18 இடைவெளியில் மாணவர்கள் இல்லை. எனவே மாணவர்கள் உள்ள இடைவெளிகள் 18-இல் தொடங்கி 28 வரை உள்ளன.',
          'R ≈ 28 − 18 = 10 years',
          String.raw`R \approx L - S = 28 - 18 = 10\text{ years}`
        ),
        step(
          'Understand Deeply — The exact range needs the youngest and oldest ages, which the intervals do not give. The worked calculation printed in the textbook spans every listed class, giving 12 years. The note immediately after it instructs the reader to skip the empty first class, which gives the 10-year estimate.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — துல்லியமான வீச்சுக்கு மிகக் குறைந்த, மிக அதிக வயதுகள் தேவை. இடைவெளிகளிலிருந்து அவற்றை அறிய முடியாது. பாடநூலில் அச்சிடப்பட்ட கணக்கீடு பட்டியலின் எல்லா வகுப்புகளையும் கொண்டு 12 வருடங்கள் எனத் தருகிறது. அதற்கடுத்த குறிப்பு மாணவர்கள் இல்லாத முதல் வகுப்பைத் தவிர்க்கச் சொல்கிறது; அதன்படி தோராய வீச்சு 10 வருடங்கள்.',
          'All listed classes span 28 − 16 = 12 years. Occupied classes span 28 − 18 = 10 years.',
          String.raw`\begin{aligned}\text{All classes} &:\ 28-16=12\text{ years}\\ \text{Occupied classes} &:\ 28-18=10\text{ years}\end{aligned}`
        )
      ],
      answer: 'Estimated range: 10 years from the occupied class boundaries.',
      answerTa: 'மாணவர்கள் உள்ள வகுப்பு எல்லைகளிலிருந்து தோராய வீச்சு 10 வருடங்கள்.',
      answerLatex: String.raw`R \approx 10\text{ years}`,
      difficulty: { level: 'easy', basis: 'Single subtraction of class boundaries from a grouped frequency table.' },
      reference: ref(304, 310, 312, 318)
    }),

    // Example 8.3
    makeItem(3, {
      title: {
        en: 'Finding the smallest value from range and largest value',
        ta: 'வீச்சு மற்றும் மிகப் பெரிய மதிப்பிலிருந்து மிகச் சிறிய மதிப்பைக் காணுதல்'
      },
      q: {
        en: 'The range of a set of data is 13.67 and the largest value is 70.08. Find the smallest value.',
        ta: 'ஒரு தரவின் வீச்சு 13.67 மற்றும் மிகப் பெரிய மதிப்பு 70.08 எனில், மிகச் சிறிய மதிப்பைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Rearrange the range formula R = L − S to solve for S = L − R, and substitute the given decimals.',
          'விரைவுத் தீர்வு: வீச்சு சூத்திரம் R = L − S-ஐ S = L − R என மாற்றி, கொடுக்கப்பட்ட தசம மதிப்புகளைப் பிரதியிடுக.',
          'R = 13.67, L = 70.08',
          String.raw`R = 13.67, \quad L = 70.08`
        ),
        step(
          'Substitute R and L into R = L − S and solve for S.',
          'R = L − S சூத்திரத்தில் R மற்றும் L மதிப்புகளைப் பிரதியிட்டு S-ஐக் காண்க.',
          '13.67 = 70.08 − S ⇒ S = 70.08 − 13.67 = 56.41',
          String.raw`\begin{aligned} R &= L - S \\ 13.67 &= 70.08 - S \\ S &= 70.08 - 13.67 = 56.41 \end{aligned}`
        ),
        step(
          'Understand Deeply — Checking by adding back confirms the answer: S + R = 56.41 + 13.67 = 70.08 = L. Because range is the distance between extremes on the number line, subtracting R from L always lands on S.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: S + R = 56.41 + 13.67 = 70.08 = L. வீச்சு என்பது எண்கோட்டில் மிகச் சிறிய மற்றும் மிகப் பெரிய மதிப்புகளுக்கு இடையேயான தூரம் என்பதால், L-இலிருந்து R-ஐக் கழித்தால் S கிடைக்கும்.',
          'Check: 56.41 + 13.67 = 70.08',
          String.raw`56.41 + 13.67 = 70.08`
        )
      ],
      answer: '56.41',
      answerTa: '56.41',
      answerLatex: String.raw`S = 56.41`,
      difficulty: { level: 'easy', basis: 'One-step linear rearrangement of R = L − S with decimal subtraction.' },
      reference: ref(304, 310, 313, 319)
    }),

    // Example 8.4
    makeItem(4, {
      title: {
        en: 'Standard deviation by direct method',
        ta: 'நேரடி முறையில் திட்ட விலக்கம் காணுதல்'
      },
      q: {
        en: 'The number of televisions sold in each day of a week are 13, 8, 4, 9, 7, 12, 10. Find its standard deviation.',
        ta: 'ஒரு வாரத்தின் ஒவ்வொரு நாளிலும் விற்கப்பட்ட தொலைக்காட்சிப் பெட்டிகளின் எண்ணிக்கை 13, 8, 4, 9, 7, 12, 10. இந்தத் தரவின் திட்ட விலக்கம் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: With n = 7 small integers, use the direct method: compute Σxᵢ and Σxᵢ², then apply σ = √(Σxᵢ² / n − (Σxᵢ / n)²).',
          'விரைவுத் தீர்வு: n = 7 சிறிய முழு எண்கள் உள்ளதால் நேரடி முறையைப் பயன்படுத்தி Σxᵢ மற்றும் Σxᵢ² கணக்கிட்டு, σ = √(Σxᵢ² / n − (Σxᵢ / n)²) சூத்திரத்தைப் பயன்படுத்துக.',
          'n = 7; xᵢ: 13, 8, 4, 9, 7, 12, 10',
          String.raw`n = 7, \quad \sigma = \sqrt{\dfrac{\sum x_i^2}{n} - \left(\dfrac{\sum x_i}{n}\right)^2}`
        ),
        step(
          'Sum the observations Σxᵢ and the squares Σxᵢ².',
          'தரவுப் புள்ளிகளின் கூடுதல் Σxᵢ மற்றும் அவற்றின் வர்க்கங்களின் கூடுதல் Σxᵢ² ஆகியவற்றைக் காண்க.',
          'Σxᵢ = 13 + 8 + 4 + 9 + 7 + 12 + 10 = 63; Σxᵢ² = 169 + 64 + 16 + 81 + 49 + 144 + 100 = 623',
          String.raw`\begin{aligned} \sum x_i &= 13 + 8 + 4 + 9 + 7 + 12 + 10 = 63 \\ \sum x_i^2 &= 169 + 64 + 16 + 81 + 49 + 144 + 100 = 623 \end{aligned}`
        ),
        step(
          'Substitute Σxᵢ = 63, Σxᵢ² = 623, and n = 7 into the direct-method formula for standard deviation.',
          'Σxᵢ = 63, Σxᵢ² = 623, n = 7 ஆகியவற்றை நேரடி முறை திட்ட விலக்கச் சூத்திரத்தில் பிரதியிடுக.',
          'σ = √(623/7 − (63/7)²) = √(89 − 81) = √8 ≈ 2.83',
          String.raw`\begin{aligned} \sigma &= \sqrt{\dfrac{623}{7} - \left(\dfrac{63}{7}\right)^2} \\ &= \sqrt{89 - 9^2} = \sqrt{89 - 81} = \sqrt{8} \approx 2.83 \end{aligned}`
        ),
        step(
          'Understand Deeply — Notice that the direct formula equals √(mean of squares − square of mean). Sorting the data is not required because addition is commutative.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நேரடிச் சூத்திரம் √(வர்க்கங்களின் சராசரி − சராசரியின் வர்க்கம்) என்பதற்குச் சமம். கூட்டலுக்குப் பரிமாற்றுப் பண்பு உள்ளதால் தரவை ஏறுவரிசையில் எழுத வேண்டிய அவசியமில்லை.',
          'σ = √(89 − 81) = 2√2 ≈ 2.83',
          String.raw`\sigma = \sqrt{8} = 2\sqrt{2} \approx 2.83`
        )
      ],
      answer: '2.83 (approximately)',
      answerTa: '2.83 (தோராயமாக)',
      answerLatex: String.raw`\sigma = \sqrt{8} \approx 2.83`,
      difficulty: { level: 'easy', basis: 'Direct-method standard deviation on 7 small integers with exact integer mean 9.' },
      reference: ref(306, 312, 314, 320)
    }),

    // Example 8.5
    makeItem(5, {
      title: {
        en: 'Standard deviation by mean method (decimal rainfall data)',
        ta: 'கூட்டுச் சராசரி முறையில் திட்ட விலக்கம் காணுதல்'
      },
      q: {
        en: 'The amount of rainfall in a particular season for 6 days are given as 17.8 cm, 19.2 cm, 16.3 cm, 12.5 cm, 12.8 cm and 11.4 cm. Find its standard deviation.',
        ta: 'ஒரு குறிப்பிட்ட பருவத்தில் 6 நாள்களில் பெய்யும் மழையின் அளவானது 17.8 செ.மீ, 19.2 செ.மீ, 16.3 செ.மீ, 12.5 செ.மீ, 12.8 செ.மீ, 11.4 செ.மீ எனில், இந்தத் தரவிற்குத் திட்ட விலக்கம் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Find the arithmetic mean x̄ first. Since x̄ = 15 is an exact integer, use the mean method: compute deviations dᵢ = xᵢ − 15, square them, and evaluate σ = √(Σdᵢ² / n).',
          'விரைவுத் தீர்வு: முதலில் சராசரி x̄-ஐக் காண்க. x̄ = 15 ஒரு முழு எண்ணாக இருப்பதால் கூட்டுச் சராசரி முறையில் dᵢ = xᵢ − 15 மற்றும் dᵢ² கணக்கிட்டு σ = √(Σdᵢ² / n) காண்க.',
          'n = 6; x̄ = (11.4 + 12.5 + 12.8 + 16.3 + 17.8 + 19.2) / 6 = 90 / 6 = 15',
          String.raw`\bar{x} = \dfrac{11.4 + 12.5 + 12.8 + 16.3 + 17.8 + 19.2}{6} = \dfrac{90}{6} = 15`
        ),
        step(
          'Compute each deviation dᵢ = xᵢ − 15 and its square dᵢ² (after arranging in ascending order).',
          'தரவை ஏறுவரிசையில் எழுதி ஒவ்வொரு விலகல் dᵢ = xᵢ − 15 மற்றும் அதன் வர்க்கம் dᵢ²-ஐக் கணக்கிடுக.',
          'dᵢ: −3.6, −2.5, −2.2, 1.3, 2.8, 4.2; dᵢ²: 12.96, 6.25, 4.84, 1.69, 7.84, 17.64',
          String.raw`\begin{aligned} d_i &: -3.6,\; -2.5,\; -2.2,\; 1.3,\; 2.8,\; 4.2 \\ \sum d_i^2 &= 12.96 + 6.25 + 4.84 + 1.69 + 7.84 + 17.64 = 51.22 \end{aligned}`
        ),
        step(
          'Divide Σdᵢ² by n = 6 and take the positive square root to get the standard deviation.',
          'Σdᵢ²-ஐ n = 6-ஆல் வகுத்து மிகை வர்க்கமூலம் எடுத்துத் திட்ட விலக்கத்தைக் காண்க.',
          'σ = √(51.22 / 6) = √8.5367 ≈ 2.92 cm (textbook: √8.53 ≈ 2.9 cm)',
          String.raw`\begin{aligned} \sigma &= \sqrt{\dfrac{\sum d_i^2}{n}} = \sqrt{\dfrac{51.22}{6}} \\ &\approx \sqrt{8.54} \approx 2.9\text{ cm} \end{aligned}`
        ),
        step(
          'Understand Deeply — Notice Σdᵢ = (−3.6 − 2.5 − 2.2) + (1.3 + 2.8 + 4.2) = −8.3 + 8.3 = 0, which always serves as a quick arithmetic check for deviations from the true mean. Note that 51.22 / 6 = 8.5366… gives σ ≈ 2.92 cm, which rounds to 2.9 cm to one decimal place.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — உண்மையான சராசரியிலிருந்து கணக்கிடப்பட்ட விலகல்களின் கூடுதல் எப்போதும் பூச்சியம் ஆகும்: Σdᵢ = −8.3 + 8.3 = 0. இது கணக்கீட்டைச் சரிபார்க்க உதவும். 51.22 / 6 = 8.5366… என்பதால் σ ≈ 2.92 செ.மீ (ஒரு தசம இடத்தில் 2.9 செ.மீ).',
          'Σ(xᵢ − x̄) = 0; σ = 2.9217… ≈ 2.9 cm',
          String.raw`\sum (x_i - \bar{x}) = 0, \quad \sigma \approx 2.9\text{ cm}`
        )
      ],
      answer: '2.9 cm (approximately)',
      answerTa: '2.9 செ.மீ (தோராயமாக)',
      answerLatex: String.raw`\sigma \approx 2.9\text{ cm}`,
      difficulty: { level: 'medium', basis: 'Requires decimal squaring and mean-method standard deviation.' },
      reference: ref(306, 312, 315, 321)
    }),

    // Example 8.6
    makeItem(6, {
      title: {
        en: 'Standard deviation by assumed mean method',
        ta: 'ஊகச் சராசரி முறையில் திட்ட விலக்கம் காணுதல்'
      },
      q: {
        en: 'The marks scored by 10 students in a class test are 25, 29, 30, 33, 35, 37, 38, 40, 44, 48. Find the standard deviation.',
        ta: 'ஒரு வகுப்புத் தேர்வில் 10 மாணவர்களின் மதிப்பெண்கள் 25, 29, 30, 33, 35, 37, 38, 40, 44, 48 ஆகும். மாணவர்கள் பெற்ற மதிப்பெண்களின் திட்ட விலக்கத்தைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: The mean is 35.9 (not an integer), so choose an assumed mean A = 35 near the middle, form integer deviations dᵢ = xᵢ − 35, and use σ = √(Σdᵢ² / n − (Σdᵢ / n)²).',
          'விரைவுத் தீர்வு: சராசரி 35.9 ஒரு முழு எண் அல்ல என்பதால் நடுமதிப்பான ஊகச் சராசரி A = 35 என எடுத்து, dᵢ = xᵢ − 35 கணக்கிட்டு σ = √(Σdᵢ² / n − (Σdᵢ / n)²) சூத்திரத்தைப் பயன்படுத்துக.',
          'n = 10, A = 35',
          String.raw`n = 10, \quad A = 35, \quad d_i = x_i - 35`
        ),
        step(
          'Calculate dᵢ = xᵢ − 35 and dᵢ² for all 10 marks, then find Σdᵢ and Σdᵢ².',
          'அனைத்து 10 மதிப்பெண்களுக்கும் dᵢ = xᵢ − 35 மற்றும் dᵢ² கணக்கிட்டு, Σdᵢ மற்றும் Σdᵢ² காண்க.',
          'dᵢ: −10, −6, −5, −2, 0, 2, 3, 5, 9, 13 ⇒ Σdᵢ = 9; Σdᵢ² = 100+36+25+4+0+4+9+25+81+169 = 453',
          String.raw`\begin{aligned} \sum d_i &= -10 - 6 - 5 - 2 + 0 + 2 + 3 + 5 + 9 + 13 = 9 \\ \sum d_i^2 &= 100 + 36 + 25 + 4 + 0 + 4 + 9 + 25 + 81 + 169 = 453 \end{aligned}`
        ),
        step(
          'Substitute Σdᵢ = 9, Σdᵢ² = 453, and n = 10 into the assumed-mean formula.',
          'Σdᵢ = 9, Σdᵢ² = 453, n = 10 ஆகியவற்றை ஊகச் சராசரி சூத்திரத்தில் பிரதியிடுக.',
          'σ = √(453/10 − (9/10)²) = √(45.3 − 0.81) = √44.49 ≈ 6.67',
          String.raw`\begin{aligned} \sigma &= \sqrt{\dfrac{\sum d_i^2}{n} - \left(\dfrac{\sum d_i}{n}\right)^2} \\ &= \sqrt{\dfrac{453}{10} - \left(\dfrac{9}{10}\right)^2} = \sqrt{45.3 - 0.81} = \sqrt{44.49} \approx 6.67 \end{aligned}`
        ),
        step(
          'Understand Deeply — Subtracting any constant A shifts every value by the same amount without changing spread, so the standard deviation of dᵢ equals the standard deviation of xᵢ while avoiding tedious decimal squares.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு மதிப்பிலிருந்தும் மாறிலி A-ஐக் கழிப்பது பரவலை மாற்றாது. எனவே dᵢ-இன் திட்ட விலக்கம் xᵢ-இன் திட்ட விலக்கத்திற்குச் சமமாக இருக்கும்; தசம வர்க்கக் கணக்கீடும் தவிர்க்கப்படும்.',
          'σ(xᵢ − A) = σ(xᵢ) ≈ 6.67',
          String.raw`\sigma(x_i - A) = \sigma(x_i) \approx 6.67`
        )
      ],
      answer: '6.67 (approximately)',
      answerTa: '6.67 (தோராயமாக)',
      answerLatex: String.raw`\sigma \approx 6.67`,
      difficulty: { level: 'medium', basis: 'Assumed mean method with 10 data points and signed deviations.' },
      reference: ref(308, 314, 316, 322)
    }),

    // Example 8.7
    makeItem(7, {
      title: {
        en: 'Standard deviation by step deviation method',
        ta: 'படி விலக்க முறையில் திட்ட விலக்கம் காணுதல்'
      },
      q: {
        en: 'The amount that the children have spent for purchasing some eatables in a one day trip of a school are 5, 10, 15, 20, 25, 30, 35, 40. Using step deviation method, find the standard deviation of the amount they have spent.',
        ta: 'ஒரு பள்ளிச் சுற்றுலாவில் குழந்தைகள் தின்பண்டங்கள் வாங்குவதற்காகச் செலவு செய்த தொகையானது முறையே 5, 10, 15, 20, 25, 30, 35, 40 ஆகும். படி விலக்க முறையைப் பயன்படுத்தி அவர்கள் செய்த செலவிற்குத் திட்ட விலக்கம் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Every observation is a multiple of c = 5. Choose assumed mean A = 20, compute scaled deviations dᵢ = (xᵢ − 20) / 5, and multiply the standard deviation of dᵢ by c = 5.',
          'விரைவுத் தீர்வு: அனைத்துத் தரவுப் புள்ளிகளும் c = 5-ஆல் வகுபடும். ஊகச் சராசரி A = 20 என எடுத்து dᵢ = (xᵢ − 20) / 5 கணக்கிட்டு, அதன் திட்ட விலக்கத்தை c = 5-ஆல் பெருக்குக.',
          'n = 8, A = 20, c = 5, dᵢ = (xᵢ − 20) / 5',
          String.raw`n = 8, \quad A = 20, \quad c = 5, \quad d_i = \dfrac{x_i - 20}{5}`
        ),
        step(
          'List the step deviations dᵢ and their squares dᵢ², then sum both.',
          'படி விலக்கங்கள் dᵢ மற்றும் அவற்றின் வர்க்கங்கள் dᵢ² ஆகியவற்றைக் கணக்கிட்டுக் கூடுதல் காண்க.',
          'dᵢ: −3, −2, −1, 0, 1, 2, 3, 4 ⇒ Σdᵢ = 4; Σdᵢ² = 9+4+1+0+1+4+9+16 = 44',
          String.raw`\begin{aligned} \sum d_i &= -3 - 2 - 1 + 0 + 1 + 2 + 3 + 4 = 4 \\ \sum d_i^2 &= 9 + 4 + 1 + 0 + 1 + 4 + 9 + 16 = 44 \end{aligned}`
        ),
        step(
          'Apply the step deviation formula σ = c × √(Σdᵢ² / n − (Σdᵢ / n)²).',
          'படி விலக்கச் சூத்திரம் σ = c × √(Σdᵢ² / n − (Σdᵢ / n)²)-ஐப் பயன்படுத்துக.',
          'σ = 5 × √(44/8 − (4/8)²) = 5 × √5.25 ≈ 11.46',
          String.raw`\begin{aligned} \sigma &= c \sqrt{\dfrac{\sum d_i^2}{n} - \left(\dfrac{\sum d_i}{n}\right)^2} \\ &= 5 \sqrt{\dfrac{44}{8} - \left(\dfrac{4}{8}\right)^2} \\ &= 5\sqrt{5.25} \approx 11.46 \end{aligned}`
        ),
        step(
          'Understand Deeply — Dividing all deviations by c shrinks the spread by a factor of c, so multiplying back by c restores the exact standard deviation. Using unrounded √5.25 = 2.2913… gives 11.46, while the textbook rounds √5.25 to 2.29 first to get 11.45.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — விலகல்களை c-ஆல் வகுத்தால் பரவல் c மடங்கு குறையும்; இறுதியில் c-ஆல் பெருக்குவதால் சரியான திட்ட விலக்கம் மீளக் கிடைக்கும். முழுத் துல்லியத்தில் 5√5.25 ≈ 11.46 (பாடநூலில் 2.29 × 5 = 11.45 எனக் கொடுக்கப்பட்டுள்ளது).',
          'Exact: 5√5.25 = (5√21)/2 ≈ 11.456; textbook: 11.45',
          String.raw`\sigma = 5\sqrt{5.25} = \dfrac{5\sqrt{21}}{2} \approx 11.46`
        )
      ],
      answer: '11.46 (approximately)',
      answerTa: '11.46 (தோராயமாக)',
      answerLatex: String.raw`\sigma \approx 11.46`,
      difficulty: { level: 'medium', basis: 'Step deviation method requiring scaling by common factor c = 5.' },
      reference: ref(309, 315, 317, 323)
    }),

    // Example 8.8
    makeItem(8, {
      title: {
        en: 'Effect of adding a constant on standard deviation',
        ta: 'ஒவ்வொரு மதிப்புடனும் மாறிலியைக் கூட்டும்போது திட்ட விலக்கத்தின் மாற்றம்'
      },
      q: {
        en: 'Find the standard deviation of the following data 7, 4, 8, 10, 11. Add 3 to all the values then find the standard deviation for the new values.',
        ta: 'கொடுக்கப்பட்ட தரவிற்குத் திட்ட விலக்கம் காண்க: 7, 4, 8, 10, 11. இதன் எல்லா மதிப்புகளுடனும் 3-ஐக் கூட்டும்போது கிடைக்கும் புதிய தரவிற்குத் திட்ட விலக்கம் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Compute the standard deviation of the original 5 values using the direct method, then add 3 to every value and recompute to verify that the standard deviation stays unchanged.',
          'விரைவுத் தீர்வு: மூல 5 மதிப்புகளின் திட்ட விலக்கத்தை நேரடி முறையில் கணக்கிட்டு, ஒவ்வொரு மதிப்புடனும் 3-ஐக் கூட்டி புதிய தரவிற்கும் கணக்கிட்டு இரண்டும் சமம் என்பதைச் சரிபார்க்கவும்.',
          'Original (ascending): 4, 7, 8, 10, 11 (n = 5)',
          String.raw`\text{Original data: } 4,\; 7,\; 8,\; 10,\; 11 \quad (n = 5)`
        ),
        step(
          'Compute Σxᵢ, Σxᵢ², and σ for the original data 4, 7, 8, 10, 11.',
          'மூலத் தரவு 4, 7, 8, 10, 11 ஆகியவற்றிற்கு Σxᵢ, Σxᵢ² மற்றும் σ காண்க.',
          'Σxᵢ = 40, Σxᵢ² = 16+49+64+100+121 = 350; σ = √(350/5 − (40/5)²) = √(70 − 64) = √6 ≈ 2.45',
          String.raw`\begin{aligned} \sum x_i &= 40, \quad \sum x_i^2 = 350 \\ \sigma &= \sqrt{\dfrac{350}{5} - \left(\dfrac{40}{5}\right)^2} = \sqrt{70 - 64} = \sqrt{6} \approx 2.45 \end{aligned}`
        ),
        step(
          'Add 3 to every observation to get 7, 10, 11, 13, 14, and compute its standard deviation.',
          'ஒவ்வொரு மதிப்புடனும் 3-ஐக் கூட்டக் கிடைக்கும் 7, 10, 11, 13, 14 என்ற புதிய தரவிற்குத் திட்ட விலக்கம் காண்க.',
          'Σxᵢ = 55, Σxᵢ² = 49+100+121+169+196 = 635; σ = √(635/5 − (55/5)²) = √(127 − 121) = √6 ≈ 2.45',
          String.raw`\begin{aligned} \sum x_i &= 55, \quad \sum x_i^2 = 635 \\ \sigma &= \sqrt{\dfrac{635}{5} - \left(\dfrac{55}{5}\right)^2} = \sqrt{127 - 121} = \sqrt{6} \approx 2.45 \end{aligned}`
        ),
        step(
          'Understand Deeply — Adding a constant k shifts both every data point and the mean by k, so each deviation (xᵢ + k) − (x̄ + k) = xᵢ − x̄ is unchanged. Therefore, standard deviation is invariant under addition or subtraction of a constant.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு மதிப்புடனும் மாறிலி k-ஐக் கூட்டினால் சராசரியும் k அளவு உயரும். இதனால் விலகல் (xᵢ + k) − (x̄ + k) = xᵢ − x̄ மாறாது. எனவே திட்ட விலக்கம் மாறாது.',
          'σ(x + k) = σ(x) = √6 ≈ 2.45',
          String.raw`\sigma(x + k) = \sigma(x) = \sqrt{6} \approx 2.45`
        )
      ],
      answer: 'Original SD ≈ 2.45; New SD ≈ 2.45 (unchanged)',
      answerTa: 'மூலத் தரவின் திட்ட விலக்கம் ≈ 2.45; புதிய தரவின் திட்ட விலக்கம் ≈ 2.45 (மாறாது)',
      answerLatex: String.raw`\sigma_{\text{old}} = \sigma_{\text{new}} = \sqrt{6} \approx 2.45`,
      difficulty: { level: 'easy', basis: 'Two direct-method standard deviation calculations demonstrating shift invariance.' },
      reference: ref(309, 315, 318, 324)
    }),

    // Example 8.9
    makeItem(9, {
      title: {
        en: 'Effect of multiplying by a constant on standard deviation',
        ta: 'ஒவ்வொரு மதிப்பையும் மாறிலியால் பெருக்கும்போது திட்ட விலக்கத்தின் மாற்றம்'
      },
      q: {
        en: 'Find the standard deviation of the data 2, 3, 5, 7, 8. Multiply each data by 4. Find the standard deviation of the new values.',
        ta: 'கொடுக்கப்பட்ட தரவின் திட்ட விலக்கம் காண்க: 2, 3, 5, 7, 8. ஒவ்வொரு தரவுப் புள்ளியையும் 4-ஆல் பெருக்கினால் கிடைக்கும் புதிய தரவின் மதிப்பிற்குத் திட்ட விலக்கம் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Compute σ for 2, 3, 5, 7, 8 by the direct method, then multiply every value by 4 to get 8, 12, 20, 28, 32 and recompute σ to confirm it scales by 4.',
          'விரைவுத் தீர்வு: 2, 3, 5, 7, 8 தரவின் திட்ட விலக்கத்தை நேரடி முறையில் கண்டு, ஒவ்வொரு மதிப்பையும் 4-ஆல் பெருக்கக் கிடைக்கும் 8, 12, 20, 28, 32 தரவின் திட்ட விலக்கத்தைக் கணக்கிட்டு 4 மடங்காவதைச் சரிபார்க்கவும்.',
          'Original: 2, 3, 5, 7, 8 (n = 5); New: 8, 12, 20, 28, 32',
          String.raw`\text{Original: } 2, 3, 5, 7, 8 \xrightarrow{\times 4} 8, 12, 20, 28, 32`
        ),
        step(
          'Compute Σxᵢ, Σxᵢ², and σ for the original data 2, 3, 5, 7, 8.',
          'மூலத் தரவு 2, 3, 5, 7, 8 ஆகியவற்றிற்கு Σxᵢ, Σxᵢ² மற்றும் σ காண்க.',
          'Σxᵢ = 25, Σxᵢ² = 4+9+25+49+64 = 151; σ₁ = √(151/5 − (25/5)²) = √(30.2 − 25) = √5.2 ≈ 2.28',
          String.raw`\begin{aligned} \sum x_i &= 25, \quad \sum x_i^2 = 151 \\ \sigma_1 &= \sqrt{\dfrac{151}{5} - \left(\dfrac{25}{5}\right)^2} = \sqrt{30.2 - 25} = \sqrt{5.2} \approx 2.28 \end{aligned}`
        ),
        step(
          'Compute Σxᵢ, Σxᵢ², and σ for the scaled data 8, 12, 20, 28, 32.',
          '4-ஆல் பெருக்கப்பட்ட புதிய தரவு 8, 12, 20, 28, 32 ஆகியவற்றிற்கு Σxᵢ, Σxᵢ² மற்றும் σ காண்க.',
          'Σxᵢ = 100, Σxᵢ² = 64+144+400+784+1024 = 2416; σ₂ = √(2416/5 − 20²) = √83.2 = 4√5.2 ≈ 9.12',
          String.raw`\begin{aligned} \sum x_i &= 100, \quad \sum x_i^2 = 2416 \\ \sigma_2 &= \sqrt{\dfrac{2416}{5} - \left(\dfrac{100}{5}\right)^2} = \sqrt{483.2 - 400} \\ &= \sqrt{83.2} = \sqrt{16 \times 5.2} = 4\sqrt{5.2} \approx 9.12 \end{aligned}`
        ),
        step(
          'Understand Deeply — Multiplying every observation by a positive constant k stretches every deviation from the mean by k, so variance multiplies by k² and standard deviation multiplies by k: σ(kx) = |k|σ(x).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு தரவுப் புள்ளியையும் மிகை மாறிலி k-ஆல் பெருக்கினால் சராசரியிலிருந்தான விலகலும் k மடங்காகும்; எனவே விலக்க வர்க்கச் சராசரி k² மடங்கும், திட்ட விலக்கம் k மடங்கும் அதிகரிக்கும்.',
          'σ(4x) = 4 σ(x) = 4√5.2 ≈ 9.12',
          String.raw`\sigma(kx) = |k|\,\sigma(x) \implies \sigma(4x) = 4\sqrt{5.2} \approx 9.12`
        )
      ],
      answer: 'Original SD ≈ 2.28; New SD ≈ 9.12',
      answerTa: 'மூலத் தரவின் திட்ட விலக்கம் ≈ 2.28; புதிய தரவின் திட்ட விலக்கம் ≈ 9.12',
      answerLatex: String.raw`\sigma_1 \approx 2.28, \quad \sigma_2 \approx 9.12`,
      difficulty: { level: 'easy', basis: 'Direct-method calculations verifying the scaling property σ(kx) = kσ(x).' },
      reference: ref(310, 316, 318, 324)
    }),

    // Example 8.10
    makeItem(10, {
      title: {
        en: 'Mean and variance of the first n natural numbers',
        ta: 'முதல் n இயல் எண்களின் சராசரி மற்றும் விலக்க வர்க்கச் சராசரி'
      },
      q: {
        en: 'Find the mean and variance of the first n natural numbers.',
        ta: 'முதல் n இயல் எண்களின் சராசரி மற்றும் விலக்க வர்க்கச் சராசரிகளைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Use the standard summation identities Σi = n(n + 1)/2 and Σi² = n(n + 1)(2n + 1)/6 to compute the mean x̄ = Σxᵢ / n and variance σ² = Σxᵢ² / n − x̄².',
          'விரைவுத் தீர்வு: Σi = n(n + 1)/2 மற்றும் Σi² = n(n + 1)(2n + 1)/6 ஆகிய கூடுதல் சூத்திரங்களைப் பயன்படுத்தி சராசரி x̄ = Σxᵢ / n மற்றும் விலக்க வர்க்கச் சராசரி σ² = Σxᵢ² / n − x̄² ஆகியவற்றைக் காண்க.',
          'Data: 1, 2, 3, ..., n',
          String.raw`\sum_{i=1}^{n} i = \dfrac{n(n+1)}{2}, \quad \sum_{i=1}^{n} i^2 = \dfrac{n(n+1)(2n+1)}{6}`
        ),
        step(
          'Compute the mean x̄ of the first n natural numbers.',
          'முதல் n இயல் எண்களின் சராசரி x̄-ஐக் கணக்கிடுக.',
          'x̄ = (1 + 2 + ... + n) / n = [n(n + 1) / 2] / n = (n + 1) / 2',
          String.raw`\bar{x} = \dfrac{1 + 2 + \cdots + n}{n} = \dfrac{n(n+1)}{2n} = \dfrac{n+1}{2}`
        ),
        step(
          'Substitute Σxᵢ² and x̄ into the variance formula σ² = Σxᵢ² / n − x̄² and simplify over the common denominator 12.',
          'Σxᵢ² மற்றும் x̄ ஆகியவற்றை விலக்க வர்க்கச் சராசரி சூத்திரம் σ² = Σxᵢ² / n − x̄²-இல் பிரதியிட்டுப் பொதுப் பகுதி 12-இல் சுருக்குக.',
          'σ² = (n+1)(2n+1)/6 − ((n+1)/2)² = (2n²+3n+1)/6 − (n²+2n+1)/4 = (n² − 1)/12',
          String.raw`\begin{aligned} \sigma^2 &= \dfrac{\sum x_i^2}{n} - \left(\dfrac{\sum x_i}{n}\right)^2 \\ &= \dfrac{n(n+1)(2n+1)}{6n} - \left(\dfrac{n+1}{2}\right)^2 \\ &= \dfrac{2n^2 + 3n + 1}{6} - \dfrac{n^2 + 2n + 1}{4} \\ &= \dfrac{4n^2 + 6n + 2 - 3n^2 - 6n - 3}{12} = \dfrac{n^2 - 1}{12} \end{aligned}`
        ),
        step(
          'Understand Deeply — Test the formula on n = 1 (data {1}): x̄ = 1 and σ² = (1 − 1)/12 = 0, as expected for a single value. This formula also gives the variance of any n consecutive integers since shifting by a constant does not change variance.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — n = 1 ({1}) எனப் பிரதியிட்டால் x̄ = 1, σ² = 0 எனச் சரியாக வருகிறது. மாறிலியைக் கூட்டுவது பரவலை மாற்றாது என்பதால், எந்த n தொடர்ச்சியான முழு எண்களின் விலக்க வர்க்கச் சராசரியும் (n² − 1)/12 ஆகும்.',
          'For n = 1: x̄ = 1, σ² = 0; for any n consecutive integers: σ² = (n² − 1)/12',
          String.raw`\sigma = \sqrt{\dfrac{n^2 - 1}{12}}`
        )
      ],
      answer: 'Mean = (n + 1)/2; Variance = (n² − 1)/12',
      answerTa: 'சராசரி = (n + 1)/2; விலக்க வர்க்கச் சராசரி = (n² − 1)/12',
      answerLatex: String.raw`\bar{x} = \dfrac{n+1}{2}, \quad \sigma^2 = \dfrac{n^2 - 1}{12}`,
      difficulty: { level: 'medium', basis: 'Symbolic derivation combining series sum formulas with algebraic simplification.' },
      reference: ref(310, 316, 319, 325)
    }),

    // Example 8.11
    makeItem(11, {
      title: {
        en: 'Standard deviation of discrete grouped data (mean method)',
        ta: 'தனித்த தொகுக்கப்பட்ட தரவின் திட்ட விலக்கம் (சராசரி முறை)'
      },
      q: {
        en: '48 students were asked to write the total number of hours per week they spent on watching television. With this information find the standard deviation of hours spent for watching television.',
        ta: 'ஒரு குறிப்பிட்ட வாரத்தில் 48 மாணவர்கள் தொலைக்காட்சி பார்ப்பதற்காகச் செலவிட்ட நேரம் கேட்டறியப்பட்டது. அந்தத் தகவலின் அடிப்படையில் கீழ்க்காணும் தரவின் திட்ட விலக்கம் காண்க.'
      },
      dataTable: {
        headers: ['x', 6, 7, 8, 9, 10, 11, 12],
        rows: [['f', 3, 6, 9, 13, 8, 5, 4]],
        ta: {
          headers: ['x', 6, 7, 8, 9, 10, 11, 12],
          rows: [['f', 3, 6, 9, 13, 8, 5, 4]]
        }
      },
      steps: [
        step(
          'Quick Solution Plan: Compute N = Σfᵢ and Σxᵢfᵢ to find the mean x̄. Because x̄ = 9 is an integer, compute dᵢ = xᵢ − 9 and fᵢdᵢ², then use σ = √(Σfᵢdᵢ² / N).',
          'விரைவுத் தீர்வு: N = Σfᵢ மற்றும் Σxᵢfᵢ கணக்கிட்டு சராசரி x̄-ஐக் காண்க. x̄ = 9 முழு எண்ணாக இருப்பதால் dᵢ = xᵢ − 9 மற்றும் fᵢdᵢ² கணக்கிட்டு σ = √(Σfᵢdᵢ² / N) காண்க.',
          'N = 3+6+9+13+8+5+4 = 48; Σxᵢfᵢ = 18+42+72+117+80+55+48 = 432',
          String.raw`\begin{aligned} N &= \sum f_i = 48 \\ \sum x_i f_i &= 18 + 42 + 72 + 117 + 80 + 55 + 48 = 432 \\ \bar{x} &= \dfrac{\sum x_i f_i}{N} = \dfrac{432}{48} = 9 \end{aligned}`
        ),
        step(
          'Find deviations dᵢ = xᵢ − 9, square them, and multiply by their respective frequencies fᵢ.',
          'விலகல்கள் dᵢ = xᵢ − 9 மற்றும் அவற்றின் வர்க்கங்களைக் கணக்கிட்டு தொடர்புடைய நிகழ்வெண் fᵢ-ஆல் பெருக்குக.',
          'dᵢ: −3, −2, −1, 0, 1, 2, 3; fᵢdᵢ²: 27, 24, 9, 0, 8, 20, 36 ⇒ Σfᵢdᵢ² = 124',
          String.raw`\begin{aligned} d_i &: -3,\; -2,\; -1,\; 0,\; 1,\; 2,\; 3 \\ f_i d_i^2 &: 27,\; 24,\; 9,\; 0,\; 8,\; 20,\; 36 \\ \sum f_i d_i^2 &= 27 + 24 + 9 + 0 + 8 + 20 + 36 = 124 \end{aligned}`
        ),
        step(
          'Substitute Σfᵢdᵢ² = 124 and N = 48 into the grouped mean-method standard deviation formula.',
          'Σfᵢdᵢ² = 124 மற்றும் N = 48 ஆகியவற்றைச் சராசரி முறை திட்ட விலக்கச் சூத்திரத்தில் பிரதியிடுக.',
          'σ = √(124 / 48) = √(31 / 12) ≈ √2.58 ≈ 1.6 hours',
          String.raw`\begin{aligned} \sigma &= \sqrt{\dfrac{\sum f_i d_i^2}{N}} = \sqrt{\dfrac{124}{48}} \\ &= \sqrt{\dfrac{31}{12}} \approx \sqrt{2.58} \approx 1.6 \end{aligned}`
        ),
        step(
          'Understand Deeply — In a frequency table, each squared deviation dᵢ² occurs fᵢ times, so we weight it by fᵢ and divide by the total student count N = 48 (not by the number of table columns 7).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நிகழ்வெண் அட்டவணையில் ஒவ்வொரு வர்க்க விலகலும் fᵢ முறை தோன்றுவதால் fᵢ-ஆல் பெருக்கி, அட்டவணை நெடுவரிசைகளின் எண்ணிக்கையால் (7) அல்லாமல் மொத்த மாணவர் எண்ணிக்கை N = 48-ஆல் வகுக்க வேண்டும்.',
          'N = Σfᵢ = 48 (not 7); σ ≈ 1.61 ≈ 1.6',
          String.raw`N = \sum f_i = 48, \quad \sigma \approx 1.6`
        )
      ],
      answer: '1.6 hours (approximately)',
      answerTa: '1.6 மணி நேரம் (தோராயமாக)',
      answerLatex: String.raw`\sigma \approx 1.6`,
      difficulty: { level: 'medium', basis: 'Discrete frequency distribution requiring weighted mean and weighted sum of squared deviations.' },
      reference: ref(311, 317, 319, 325)
    }),

    // Example 8.12
    makeItem(12, {
      title: {
        en: 'Standard deviation of discrete grouped data (assumed mean method)',
        ta: 'தனித்த தொகுக்கப்பட்ட தரவின் திட்ட விலக்கம் (ஊகச் சராசரி முறை)'
      },
      q: {
        en: 'The marks scored by the students in a slip test are given below. Find the standard deviation of their marks.',
        ta: 'வகுப்புத் தேர்வில் மாணவர்கள் பெற்ற மதிப்பெண்கள் கீழே கொடுக்கப்பட்டுள்ளன. அவர்களின் மதிப்பெண்ணிற்குத் திட்ட விலக்கம் காண்க.'
      },
      dataTable: {
        headers: ['x', 4, 6, 8, 10, 12],
        rows: [['f', 7, 3, 5, 9, 5]],
        ta: {
          headers: ['x', 4, 6, 8, 10, 12],
          rows: [['f', 7, 3, 5, 9, 5]]
        }
      },
      steps: [
        step(
          'Quick Solution Plan: Choose the middle value A = 8 as assumed mean, compute dᵢ = xᵢ − 8, fᵢdᵢ, and fᵢdᵢ², then apply σ = √(Σfᵢdᵢ² / N − (Σfᵢdᵢ / N)²).',
          'விரைவுத் தீர்வு: நடுமதிப்பு A = 8-ஐ ஊகச் சராசரியாக எடுத்து dᵢ = xᵢ − 8, fᵢdᵢ மற்றும் fᵢdᵢ² கணக்கிட்டு σ = √(Σfᵢdᵢ² / N − (Σfᵢdᵢ / N)²) சூத்திரத்தைப் பயன்படுத்துக.',
          'A = 8; N = 7 + 3 + 5 + 9 + 5 = 29',
          String.raw`A = 8, \quad N = \sum f_i = 7 + 3 + 5 + 9 + 5 = 29`
        ),
        step(
          'Compute dᵢ = xᵢ − 8, fᵢdᵢ, and fᵢdᵢ² for each mark and total them.',
          'ஒவ்வொரு மதிப்பெண்ணிற்கும் dᵢ = xᵢ − 8, fᵢdᵢ மற்றும் fᵢdᵢ² கணக்கிட்டு அவற்றின் கூடுதலைக் காண்க.',
          'dᵢ: −4, −2, 0, 2, 4; fᵢdᵢ: −28, −6, 0, 18, 20 ⇒ Σfᵢdᵢ = 4; fᵢdᵢ²: 112, 12, 0, 36, 80 ⇒ Σfᵢdᵢ² = 240',
          String.raw`\begin{aligned} \sum f_i d_i &= -28 - 6 + 0 + 18 + 20 = 4 \\ \sum f_i d_i^2 &= 112 + 12 + 0 + 36 + 80 = 240 \end{aligned}`
        ),
        step(
          'Substitute N = 29, Σfᵢdᵢ = 4, and Σfᵢdᵢ² = 240 into the assumed-mean standard deviation formula.',
          'N = 29, Σfᵢdᵢ = 4 மற்றும் Σfᵢdᵢ² = 240 ஆகியவற்றை ஊகச் சராசரி திட்ட விலக்கச் சூத்திரத்தில் பிரதியிடுக.',
          'σ = √(240/29 − (4/29)²) = √((6960 − 16) / 29²) = √(6944) / 29 ≈ 2.87',
          String.raw`\begin{aligned} \sigma &= \sqrt{\dfrac{\sum f_i d_i^2}{N} - \left(\dfrac{\sum f_i d_i}{N}\right)^2} \\ &= \sqrt{\dfrac{240}{29} - \left(\dfrac{4}{29}\right)^2} = \sqrt{\dfrac{240 \times 29 - 16}{29 \times 29}} \\ &= \dfrac{\sqrt{6944}}{29} \approx 2.87 \end{aligned}`
        ),
        step(
          'Understand Deeply — Combining over the common denominator 29² lets you pull 29 outside the square root cleanly: √(6944 / 29²) = √6944 / 29 ≈ 83.33 / 29 ≈ 2.87, avoiding rounding errors from dividing twice by 29.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொதுப் பகுதி 29²-இல் இணைத்தால் 29-ஐ வர்க்கமூலத்திற்கு வெளியே கொண்டு வரலாம்: √6944 / 29 ≈ 83.33 / 29 ≈ 2.87. இதனால் இடைநிலை தசமப் பிழைகள் தவிர்க்கப்படும்.',
          'σ = √6944 / 29 ≈ 83.3307 / 29 ≈ 2.87',
          String.raw`\sigma = \dfrac{\sqrt{6944}}{29} \approx 2.87`
        )
      ],
      answer: '2.87 (approximately)',
      answerTa: '2.87 (தோராயமாக)',
      answerLatex: String.raw`\sigma \approx 2.87`,
      difficulty: { level: 'medium', basis: 'Grouped assumed-mean calculation with non-integer mean (236/29).' },
      reference: ref(311, 317, 320, 326)
    }),

    // Example 8.13
    makeItem(13, {
      title: {
        en: 'Standard deviation of continuous frequency distribution (step deviation)',
        ta: 'தொடர் நிகழ்வெண் பரவலின் திட்ட விலக்கம் (படி விலக்க முறை)'
      },
      q: {
        en: 'Marks of the students in a particular subject of a class are given below. Find its standard deviation.',
        ta: 'ஒரு வகுப்பிலுள்ள மாணவர்கள் குறிப்பிட்ட பாடத்தில் பெற்ற மதிப்பெண்கள் கீழ்க்காணுமாறு கொடுக்கப்பட்டுள்ளன. இத்தரவிற்குத் திட்ட விலக்கம் காண்க.'
      },
      dataTable: {
        headers: ['Marks', '0–10', '10–20', '20–30', '30–40', '40–50', '50–60', '60–70'],
        rows: [['Number of students', 8, 12, 17, 14, 9, 7, 4]],
        ta: {
          headers: ['மதிப்பெண்கள்', '0–10', '10–20', '20–30', '30–40', '40–50', '50–60', '60–70'],
          rows: [['மாணவர்களின் எண்ணிக்கை', 8, 12, 17, 14, 9, 7, 4]]
        }
      },
      steps: [
        step(
          'Quick Solution Plan: Find each class midpoint xᵢ, choose assumed mean A = 35 with uniform class width c = 10, compute dᵢ = (xᵢ − 35) / 10, and apply σ = c × √(Σfᵢdᵢ² / N − (Σfᵢdᵢ / N)²).',
          'விரைவுத் தீர்வு: ஒவ்வொரு பிரிவின் மைய மதிப்பு xᵢ-ஐக் கண்டு, ஊகச் சராசரி A = 35 மற்றும் பிரிவு அகலம் c = 10 என எடுத்து dᵢ = (xᵢ − 35) / 10 கணக்கிட்டு σ = c × √(Σfᵢdᵢ² / N − (Σfᵢdᵢ / N)²) காண்க.',
          'Midpoints xᵢ: 5, 15, 25, 35, 45, 55, 65; A = 35, c = 10; N = 8+12+17+14+9+7+4 = 71',
          String.raw`A = 35, \quad c = 10, \quad N = \sum f_i = 71`
        ),
        step(
          'Compute step deviations dᵢ = (xᵢ − 35) / 10, products fᵢdᵢ, and fᵢdᵢ² for all 7 classes.',
          'அனைத்து 7 பிரிவுகளுக்கும் படி விலக்கங்கள் dᵢ = (xᵢ − 35) / 10, fᵢdᵢ மற்றும் fᵢdᵢ² ஆகியவற்றைக் கணக்கிட்டுக் கூடுதல் காண்க.',
          'dᵢ: −3, −2, −1, 0, 1, 2, 3; fᵢdᵢ: −24, −24, −17, 0, 9, 14, 12 ⇒ Σfᵢdᵢ = −30; fᵢdᵢ²: 72, 48, 17, 0, 9, 28, 36 ⇒ Σfᵢdᵢ² = 210',
          String.raw`\begin{aligned} \sum f_i d_i &= -24 - 24 - 17 + 0 + 9 + 14 + 12 = -30 \\ \sum f_i d_i^2 &= 72 + 48 + 17 + 0 + 9 + 28 + 36 = 210 \end{aligned}`
        ),
        step(
          'Substitute c = 10, N = 71, Σfᵢdᵢ = −30, and Σfᵢdᵢ² = 210 into the step deviation formula.',
          'c = 10, N = 71, Σfᵢdᵢ = −30 மற்றும் Σfᵢdᵢ² = 210 ஆகியவற்றை படி விலக்கச் சூத்திரத்தில் பிரதியிடுக.',
          'σ = 10 × √(210/71 − (−30/71)²) = 10 × √(210/71 − 900/5041) = 10 × √2.779 ≈ 16.67',
          String.raw`\begin{aligned} \sigma &= c \sqrt{\dfrac{\sum f_i d_i^2}{N} - \left(\dfrac{\sum f_i d_i}{N}\right)^2} \\ &= 10 \sqrt{\dfrac{210}{71} - \left(\dfrac{-30}{71}\right)^2} = 10 \sqrt{\dfrac{210}{71} - \dfrac{900}{5041}} \\ &= 10 \sqrt{2.779} \approx 16.67 \end{aligned}`
        ),
        step(
          'Understand Deeply — Notice that squaring (−30/71) makes it positive (+900/5041), which is subtracted from 210/71. Always keep the minus sign outside the square so the correction term is never accidentally added.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (−30/71)-ஐ வர்க்கப்படுத்தும்போது மிகை (+900/5041) ஆகும்; அதனை 210/71-இலிருந்து கழிக்க வேண்டும். கழித்தல் குறியை வர்க்கத்திற்கு வெளியே வைத்திருப்பது முக்கியம்.',
          '210/71 − 900/5041 = 14010 / 5041 ≈ 2.7792; 10√2.7792 ≈ 16.67',
          String.raw`10\sqrt{\dfrac{14010}{5041}} \approx 16.67`
        )
      ],
      answer: '16.67 (approximately)',
      answerTa: '16.67 (தோராயமாக)',
      answerLatex: String.raw`\sigma \approx 16.67`,
      difficulty: { level: 'medium', basis: 'Full continuous grouped step-deviation table with negative Σfᵢdᵢ.' },
      reference: ref(312, 318, 321, 327)
    }),

    // Example 8.14
    makeItem(14, {
      title: {
        en: 'Correcting mean and standard deviation after fixing an observation',
        ta: 'தவறான தரவுப் புள்ளியைத் திருத்திய பின் சராசரி மற்றும் திட்ட விலக்கம் காணுதல்'
      },
      q: {
        en: 'The mean and standard deviation of 15 observations are found to be 10 and 5 respectively. On rechecking it was found that one of the observations with value 8 was incorrect. Calculate the correct mean and standard deviation if the correct observation value was 23.',
        ta: '15 தரவுப் புள்ளிகளின் சராசரி மற்றும் திட்ட விலக்கம் முறையே 10, 5 எனக் கண்டறியப்பட்டுள்ளது. அதைச் சரிபார்க்கும்போது கொடுக்கப்பட்டுள்ள ஒரு தரவுப் புள்ளி 8 எனத் தவறுதலாகக் குறிக்கப்பட்டுள்ளது. அதன் சரியான தரவுப் புள்ளி 23 என இருந்தால் சரியான தரவின் சராசரி மற்றும் திட்ட விலக்கம் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Recover the incorrect Σx and Σx² from the given n = 15, x̄ = 10, and σ = 5; subtract the wrong entry (8 and 8²) and add the correct entry (23 and 23²), then recompute x̄ and σ.',
          'விரைவுத் தீர்வு: n = 15, x̄ = 10, σ = 5 ஆகியவற்றிலிருந்து தவறான Σx மற்றும் Σx²-ஐக் கண்டறிந்து, தவறான மதிப்பை (8, 8²) நீக்கிச் சரியான மதிப்பை (23, 23²) சேர்த்துப் புதிய x̄ மற்றும் σ காண்க.',
          'Incorrect Σx = 15 × 10 = 150; Correct Σx = 150 − 8 + 23 = 165; Correct x̄ = 165 / 15 = 11',
          String.raw`\begin{aligned} \text{Incorrect } \sum x &= 15 \times 10 = 150 \\ \text{Correct } \sum x &= 150 - 8 + 23 = 165 \\ \text{Correct } \bar{x} &= \dfrac{165}{15} = 11 \end{aligned}`
        ),
        step(
          'Use the incorrect standard deviation σ = 5 and mean x̄ = 10 to recover the incorrect Σx².',
          'தவறான திட்ட விலக்கம் σ = 5 மற்றும் சராசரி x̄ = 10 கொண்டு தவறான Σx² மதிப்பைக் காண்க.',
          '5² = Σx² / 15 − 10² ⇒ Σx² / 15 = 25 + 100 = 125 ⇒ Incorrect Σx² = 1875',
          String.raw`\begin{aligned} 5 &= \sqrt{\dfrac{\sum x^2}{15} - 10^2} \\ 25 &= \dfrac{\sum x^2}{15} - 100 \implies \dfrac{\sum x^2}{15} = 125 \\ \text{Incorrect } \sum x^2 &= 125 \times 15 = 1875 \end{aligned}`
        ),
        step(
          'Replace 8² with 23² in Σx² and compute the corrected standard deviation with the new mean 11.',
          'Σx² மதிப்பிலிருந்து 8²-ஐக் கழித்து 23²-ஐக் கூட்டி, புதிய சராசரி 11 கொண்டு திருத்தப்பட்ட திட்ட விலக்கத்தைக் காண்க.',
          'Correct Σx² = 1875 − 64 + 529 = 2340; σ = √(2340/15 − 11²) = √(156 − 121) = √35 ≈ 5.9',
          String.raw`\begin{aligned} \text{Correct } \sum x^2 &= 1875 - 8^2 + 23^2 = 1875 - 64 + 529 = 2340 \\ \sigma &= \sqrt{\dfrac{2340}{15} - 11^2} = \sqrt{156 - 121} = \sqrt{35} \approx 5.9 \end{aligned}`
        ),
        step(
          'Understand Deeply — A common mistake is to subtract 8 and add 23 inside Σx² instead of subtracting 8² = 64 and adding 23² = 529, or to reuse the old mean 10 instead of the corrected mean 11. Both Σx and Σx² must be updated consistently.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — Σx²-இல் 8 மற்றும் 23-ஐ அல்ல, அவற்றின் வர்க்கங்களான 8² = 64 மற்றும் 23² = 529 ஆகியவற்றையே கழித்துக் கூட்ட வேண்டும்; மேலும் புதிய சராசரி 11-ஐப் பயன்படுத்த வேண்டும்.',
          'Correct x̄ = 11; Correct σ = √35 ≈ 5.92 (textbook: 5.9)',
          String.raw`\bar{x} = 11, \quad \sigma = \sqrt{35} \approx 5.9`
        )
      ],
      answer: 'Correct mean = 11; Correct standard deviation ≈ 5.9',
      answerTa: 'திருத்தப்பட்ட சராசரி = 11; திருத்தப்பட்ட திட்ட விலக்கம் ≈ 5.9',
      answerLatex: String.raw`\bar{x} = 11, \quad \sigma = \sqrt{35} \approx 5.9`,
      difficulty: { level: 'difficult', basis: 'Multi-step inverse calculation reconstructing Σx and Σx², updating both, and recomputing σ.' },
      reference: ref(312, 318, 321, 327)
    }),

    // Example 8.15
    makeItem(15, {
      title: {
        en: 'Finding standard deviation from mean and coefficient of variation',
        ta: 'சராசரி மற்றும் மாறுபாட்டுக் கெழுவிலிருந்து திட்ட விலக்கம் காணுதல்'
      },
      q: {
        en: 'The mean of a data is 25.6 and its coefficient of variation is 18.75. Find the standard deviation.',
        ta: 'தரவின் சராசரியானது 25.6 மற்றும் அதன் மாறுபாட்டுக் கெழுவானது 18.75 எனில், அதன் திட்ட விலக்கத்தைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Substitute x̄ = 25.6 and C.V. = 18.75 into C.V. = (σ / x̄) × 100 and solve directly for σ.',
          'விரைவுத் தீர்வு: C.V. = (σ / x̄) × 100 சூத்திரத்தில் x̄ = 25.6 மற்றும் C.V. = 18.75 ஆகியவற்றைப் பிரதியிட்டு σ-ஐக் காண்க.',
          'x̄ = 25.6, C.V. = 18.75',
          String.raw`\bar{x} = 25.6, \quad \text{C.V.} = 18.75, \quad \text{C.V.} = \dfrac{\sigma}{\bar{x}} \times 100\%`
        ),
        step(
          'Rearrange the formula and evaluate σ.',
          'சூத்திரத்தை மாற்றி σ மதிப்பைக் கணக்கிடுக.',
          '18.75 = (σ / 25.6) × 100 ⇒ σ = (18.75 × 25.6) / 100 = 480 / 100 = 4.8',
          String.raw`\begin{aligned} 18.75 &= \dfrac{\sigma}{25.6} \times 100 \\ \sigma &= \dfrac{18.75 \times 25.6}{100} = \dfrac{480}{100} = 4.8 \end{aligned}`
        ),
        step(
          'Understand Deeply — C.V. = 18.75% means the standard deviation is 18.75% of the mean. Since 18.75% = 3/16, we can verify mentally: (3/16) × 25.6 = 3 × 1.6 = 4.8.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மாறுபாட்டுக் கெழு 18.75% என்பது திட்ட விலக்கம் சராசரியில் 18.75% (= 3/16) என்பதைக் குறிக்கும். சரிபார்ப்பு: (3/16) × 25.6 = 3 × 1.6 = 4.8.',
          'Check: (3 / 16) × 25.6 = 4.8',
          String.raw`\dfrac{3}{16} \times 25.6 = 4.8`
        )
      ],
      answer: '4.8',
      answerTa: '4.8',
      answerLatex: String.raw`\sigma = 4.8`,
      difficulty: { level: 'easy', basis: 'Direct rearrangement of the coefficient of variation formula.' },
      reference: ref(315, 321, 325, 331)
    }),

    // Example 8.16
    makeItem(16, {
      title: {
        en: 'Comparing variability of heights and weights using C.V.',
        ta: 'மாறுபாட்டுக் கெழு மூலம் உயரம் மற்றும் எடைகளின் மாறுபாட்டை ஒப்பிடுதல்'
      },
      q: {
        en: 'The following table gives the values of mean and variance of heights and weights of the 10th standard students of a school. Which is more varying than the other?',
        ta: 'பின்வரும் அட்டவணையில் ஒரு பள்ளியின் பத்தாம் வகுப்பு மாணவர்களின் உயரம் மற்றும் எடைகளின் சராசரி மற்றும் விலக்க வர்க்கச் சராசரி ஆகிய மதிப்புகள் கொடுக்கப்பட்டுள்ளன. இவற்றில் எது அதிக நிலைப்புத் தன்மை உடையது?'
      },
      dataTable: {
        headers: ['Measure', 'Height', 'Weight'],
        rows: [
          ['Mean', '155 cm', '46.50 kg'],
          ['Variance', '72.25 cm²', '28.09 kg²']
        ],
        ta: {
          headers: ['அளவை', 'உயரம்', 'எடை'],
          rows: [
            ['சராசரி', '155 செ.மீ', '46.50 கி.கி'],
            ['விலக்க வர்க்கச் சராசரி', '72.25 செ.மீ²', '28.09 கி.கி²']
          ]
        }
      },
      steps: [
        step(
          'Quick Solution Plan: Heights (cm) and weights (kg) have different units, so take square roots of both variances to get σ₁ and σ₂, then compare their unit-free coefficients of variation C.V.₁ and C.V.₂.',
          'விரைவுத் தீர்வு: உயரம் (செ.மீ) மற்றும் எடை (கி.கி) வெவ்வேறு அலகுகளில் உள்ளதால், விலக்க வர்க்கச் சராசரிகளின் வர்க்கமூலம் எடுத்து σ₁, σ₂ கண்டு, அலகற்ற மாறுபாட்டுக் கெழுக்கள் C.V.₁, C.V.₂ ஆகியவற்றை ஒப்பிடுக.',
          'Height: x̄₁ = 155 cm, σ₁² = 72.25 cm²; Weight: x̄₂ = 46.50 kg, σ₂² = 28.09 kg²',
          String.raw`\bar{x}_1 = 155,\; \sigma_1^2 = 72.25 \quad\text{and}\quad \bar{x}_2 = 46.50,\; \sigma_2^2 = 28.09`
        ),
        step(
          'Compute the standard deviation and coefficient of variation for heights.',
          'உயரங்களின் திட்ட விலக்கம் மற்றும் மாறுபாட்டுக் கெழுவைக் கணக்கிடுக.',
          'σ₁ = √72.25 = 8.5 cm; C.V.₁ = (8.5 / 155) × 100% ≈ 5.48%',
          String.raw`\begin{aligned} \sigma_1 &= \sqrt{72.25} = 8.5\text{ cm} \\ \text{C.V.}_1 &= \dfrac{\sigma_1}{\bar{x}_1} \times 100\% = \dfrac{8.5}{155} \times 100\% \approx 5.48\% \end{aligned}`
        ),
        step(
          'Compute the standard deviation and coefficient of variation for weights.',
          'எடைகளின் திட்ட விலக்கம் மற்றும் மாறுபாட்டுக் கெழுவைக் கணக்கிடுக.',
          'σ₂ = √28.09 = 5.3 kg; C.V.₂ = (5.3 / 46.50) × 100% ≈ 11.40%',
          String.raw`\begin{aligned} \sigma_2 &= \sqrt{28.09} = 5.3\text{ kg} \\ \text{C.V.}_2 &= \dfrac{\sigma_2}{\bar{x}_2} \times 100\% = \dfrac{5.3}{46.50} \times 100\% \approx 11.40\% \end{aligned}`
        ),
        step(
          'Understand Deeply — Comparing C.V.₁ = 5.48% and C.V.₂ = 11.40% shows that weights have a larger C.V., so weight is more varying while height is more consistent. Notice that even though height has a larger raw standard deviation (8.5 > 5.3), its much larger mean makes it relatively far less variable.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — C.V.₁ = 5.48% < C.V.₂ = 11.40% என்பதால் எடை அதிக மாறுபாடுடையது மற்றும் உயரம் அதிக நிலைப்புத் தன்மை உடையது. உயரத்தின் திட்ட விலக்கம் (8.5) எடையை விடப் பெரியதாக இருந்தாலும் அதன் சராசரி மிகப் பெரியது என்பதால் ஒப்பீட்டளவில் உயரம் அதிக நிலைப்புத் தன்மை கொண்டது.',
          'C.V.₁ = 5.48% < C.V.₂ = 11.40% ⇒ Weight is more varying; Height is more consistent',
          String.raw`\text{C.V.}_1 = 5.48\% < \text{C.V.}_2 = 11.40\%`
        )
      ],
      answer: 'Weight is more varying (C.V. = 11.40% > 5.48%); Height is more consistent',
      answerTa: 'உயரம் அதிக நிலைப்புத் தன்மை உடையது (C.V.₁ = 5.48% < C.V.₂ = 11.40%; எடை அதிக மாறுபாடுடையது)',
      answerLatex: String.raw`\text{C.V.}_1 = 5.48\% < \text{C.V.}_2 = 11.40\%`,
      difficulty: { level: 'medium', basis: 'Requires converting variance to SD for two datasets and interpreting C.V. for relative variability.' },
      reference: ref(315, 321, 325, 331)
    }),

    // Example 8.17
    makeItem(17, {
      title: {
        en: 'Sample space for rolling two dice using a tree diagram',
        ta: 'மர வரைபடம் மூலம் இரண்டு பகடைகள் உருட்டப்படுவதன் கூறுவெளி'
      },
      q: {
        en: 'Express the sample space for rolling two dice using a tree diagram.',
        ta: 'மர வரைபடத்தைப் பயன்படுத்தி இரண்டு பகடைகள் உருட்டப்படும்போது கிடைக்கும் கூறுவெளியை எழுதுக.'
      },
      steps: [
        step(
          'Quick Solution Plan: Branch the first die into its 6 outcomes {1, 2, 3, 4, 5, 6}; from each of those 6 branches, draw 6 sub-branches for the second die to list all 6 × 6 = 36 ordered pairs.',
          'விரைவுத் தீர்வு: முதல் பகடையின் 6 விளைவுகள் {1, 2, 3, 4, 5, 6} ஒவ்வொன்றிலிருந்தும் இரண்டாவது பகடையின் 6 கிளைகளை வரைந்து மொத்தம் 6 × 6 = 36 வரிசைச் சோடிகளைப் பட்டியலிடுக.',
          'Die 1: 6 outcomes × Die 2: 6 outcomes = 36 ordered pairs',
          String.raw`\text{First die: } \{1,2,3,4,5,6\} \;\longrightarrow\; \text{Second die: } \{1,2,3,4,5,6\} \implies n(S) = 6 \times 6 = 36`
        ),
        step(
          'Follow every root-to-leaf path in the tree diagram to write the complete sample space S of 36 ordered pairs.',
          'மர வரைபடத்தின் ஒவ்வொரு பாதையையும் படித்து 36 வரிசைச் சோடிகளையும் கொண்ட முழு கூறுவெளி S-ஐ எழுதுக.',
          'S = {(1,1)..(1,6), (2,1)..(2,6), (3,1)..(3,6), (4,1)..(4,6), (5,1)..(5,6), (6,1)..(6,6)}',
          String.raw`\begin{aligned} S = \big\{ &(1,1),(1,2),(1,3),(1,4),(1,5),(1,6), \\ &(2,1),(2,2),(2,3),(2,4),(2,5),(2,6), \\ &(3,1),(3,2),(3,3),(3,4),(3,5),(3,6), \\ &(4,1),(4,2),(4,3),(4,4),(4,5),(4,6), \\ &(5,1),(5,2),(5,3),(5,4),(5,5),(5,6), \\ &(6,1),(6,2),(6,3),(6,4),(6,5),(6,6)\big\} \end{aligned}`
        ),
        step(
          'Understand Deeply — Outcomes are ordered pairs, so (1, 2) and (2, 1) are two distinct outcomes (first die = 1, second die = 2 vs. first die = 2, second die = 1). Keeping order ensures all 36 outcomes are equally likely.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — விளைவுகள் வரிசைச் சோடிகள் என்பதால் (1, 2) மற்றும் (2, 1) வெவ்வேறு விளைவுகளாகும். வரிசையைக் கருதுவதால் 36 விளைவுகளும் சமவாய்ப்புள்ளவையாக அமைகின்றன.',
          'n(S) = 36 equally likely ordered outcomes',
          String.raw`n(S) = 6 \times 6 = 36`
        )
      ],
      answer: 'S = {(1,1), (1,2), ..., (6,6)} with n(S) = 36',
      answerTa: 'S = {(1,1), (1,2), ..., (6,6)}, n(S) = 36',
      answerLatex: String.raw`S = \{(a,b) \mid a, b \in \{1,2,3,4,5,6\}\}, \quad n(S) = 36`,
      difficulty: { level: 'easy', basis: 'Systematic enumeration of the 6 × 6 Cartesian product via a two-stage tree.' },
      reference: ref(317, 323, 327, 333)
    }),

    // Example 8.18
    makeItem(18, {
      title: {
        en: 'Probability of an event and its complement (drawing a ball)',
        ta: 'நிகழ்ச்சி மற்றும் அதன் நிரப்பு நிகழ்ச்சியின் நிகழ்தகவு'
      },
      q: {
        en: 'A bag contains 5 blue balls and 4 green balls. A ball is drawn at random from the bag. Find the probability that the ball drawn is (i) blue (ii) not blue.',
        ta: 'ஒரு பையில் 5 நீல நிறப் பந்துகளும், 4 பச்சை நிறப் பந்துகளும் உள்ளன. பையிலிருந்து சமவாய்ப்பு முறையில் ஒரு பந்து எடுக்கப்படுகிறது. எடுக்கப்படும் பந்தானது (i) நீலமாக (ii) நீலமாக இல்லாமல் இருப்பதற்கான நிகழ்தகவைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Count total balls n(S) = 5 + 4 = 9. Find P(blue) = n(A) / n(S), then use the complement rule P(Ā) = 1 − P(A) for "not blue".',
          'விரைவுத் தீர்வு: மொத்தப் பந்துகள் n(S) = 5 + 4 = 9. நீலப் பந்தின் நிகழ்தகவு P(A) = n(A) / n(S) கண்டு, நிரப்பு விதி P(Ā) = 1 − P(A) மூலம் நீலமாக இல்லாத நிகழ்தகவைக் காண்க.',
          'n(S) = 5 + 4 = 9',
          String.raw`n(S) = 5 + 4 = 9`
        ),
        step(
          '(i) Let A be the event of drawing a blue ball. Since there are 5 blue balls, n(A) = 5.',
          '(i) A என்பது நீல நிறப் பந்தைப் பெறுவதற்கான நிகழ்ச்சி என்க. n(A) = 5.',
          'P(A) = n(A) / n(S) = 5 / 9',
          String.raw`P(A) = \dfrac{n(A)}{n(S)} = \dfrac{5}{9}`
        ),
        step(
          '(ii) The event of not drawing a blue ball is the complement Ā, so subtract P(A) from 1.',
          '(ii) நீல நிறப் பந்து கிடைக்காமல் இருக்கும் நிகழ்ச்சி Ā என்பதால் 1-இலிருந்து P(A)-ஐக் கழிக்கவும்.',
          'P(Ā) = 1 − P(A) = 1 − 5/9 = 4/9',
          String.raw`P(\overline{A}) = 1 - P(A) = 1 - \dfrac{5}{9} = \dfrac{4}{9}`
        ),
        step(
          'Understand Deeply — An event A and its complement Ā are mutually exclusive and exhaustive, so P(A) + P(Ā) = 1. Here "not blue" also matches the 4 green balls directly: 4/9.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நிகழ்ச்சி A மற்றும் அதன் நிரப்பு Ā ஆகியவை ஒன்றையொன்று விலக்கும் மற்றும் நிறைவு செய் நிகழ்ச்சிகள் என்பதால் P(A) + P(Ā) = 1. இங்கு நீலமாக இல்லாதது என்பது 4 பச்சைப் பந்துகளுக்குச் சமம்: 4/9.',
          'P(A) + P(Ā) = 5/9 + 4/9 = 1',
          String.raw`P(A) + P(\overline{A}) = \dfrac{5}{9} + \dfrac{4}{9} = 1`
        )
      ],
      answer: '(i) 5/9  (ii) 4/9',
      answerTa: '(i) 5/9  (ii) 4/9',
      answerLatex: String.raw`\text{(i) } \dfrac{5}{9}, \quad \text{(ii) } \dfrac{4}{9}`,
      difficulty: { level: 'easy', basis: 'Basic classical probability ratio and complement rule.' },
      reference: ref(320, 326, 330, 336)
    }),

    // Example 8.19
    makeItem(19, {
      title: {
        en: 'Probability of sums when rolling two dice',
        ta: 'இரண்டு பகடைகளை உருட்டும்போது முக மதிப்புகளின் கூடுதலுக்கான நிகழ்தகவு'
      },
      q: {
        en: 'Two dice are rolled. Find the probability that the sum of outcomes is (i) equal to 4 (ii) greater than 10 (iii) less than 13.',
        ta: 'இரண்டு பகடைகள் உருட்டப்படுகின்றன. கிடைக்கப்பெறும் முக மதிப்புகளின் கூடுதல் (i) 4-க்குச் சமமாக (ii) 10-ஐ விடப் பெரிதாக (iii) 13-ஐ விடக் குறைவாக இருப்பதற்கான நிகழ்தகவு காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Use the 36-outcome sample space S for two dice, list the favourable pairs for each sum condition, and divide each count by n(S) = 36.',
          'விரைவுத் தீர்வு: இரண்டு பகடைகளின் கூறுவெளி n(S) = 36-இல் ஒவ்வொரு நிபந்தனைக்கும் சாதகமான சோடிகளைப் பட்டியலிட்டு 36-ஆல் வகுக்கவும்.',
          'n(S) = 6 × 6 = 36',
          String.raw`n(S) = 6 \times 6 = 36`
        ),
        step(
          '(i) Let A be the event of getting a sum equal to 4. List the pairs summing to 4 and find P(A).',
          '(i) A என்பது முக மதிப்புகளின் கூடுதல் 4-ஆக இருப்பதற்கான நிகழ்ச்சி என்க. சாதகமான சோடிகளை எழுதி P(A) காண்க.',
          'A = {(1,3), (2,2), (3,1)}, n(A) = 3; P(A) = 3/36 = 1/12',
          String.raw`A = \{(1,3), (2,2), (3,1)\}, \quad P(A) = \dfrac{3}{36} = \dfrac{1}{12}`
        ),
        step(
          '(ii) Let B be the event of getting a sum greater than 10 (i.e., 11 or 12). List the pairs and find P(B).',
          '(ii) B என்பது கூடுதல் 10-ஐ விடப் பெரிதாக (அதாவது 11 அல்லது 12) இருப்பதற்கான நிகழ்ச்சி என்க. P(B) காண்க.',
          'B = {(5,6), (6,5), (6,6)}, n(B) = 3; P(B) = 3/36 = 1/12',
          String.raw`B = \{(5,6), (6,5), (6,6)\}, \quad P(B) = \dfrac{3}{36} = \dfrac{1}{12}`
        ),
        step(
          '(iii) Let C be the event of getting a sum less than 13. Since the maximum sum on two dice is 6 + 6 = 12 < 13, every outcome is favourable (C = S).',
          '(iii) C என்பது கூடுதல் 13-ஐ விடக் குறைவாக இருப்பதற்கான நிகழ்ச்சி என்க. அதிகபட்ச கூடுதல் 6 + 6 = 12 < 13 என்பதால் C = S.',
          'n(C) = n(S) = 36; P(C) = 36/36 = 1',
          String.raw`C = S \implies n(C) = 36, \quad P(C) = \dfrac{36}{36} = 1`
        ),
        step(
          'Understand Deeply — Event C is a certain (sure) event because its probability is 1. Always read strict inequalities carefully: "greater than 10" excludes 10 and includes only sums 11 and 12.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நிகழ்தகவு 1 என்பதால் C ஓர் உறுதியான நிகழ்ச்சி. "10-ஐ விடப் பெரிதாக" என்றால் 10 சேராது; 11 மற்றும் 12 மட்டுமே சேரும் என்பதைக் கவனிக்க வேண்டும்.',
          'Sums on two dice lie in {2, 3, ..., 12}, so sum < 13 is a certain event',
          String.raw`2 \leq a + b \leq 12 < 13 \implies P(C) = 1`
        )
      ],
      answer: '(i) 1/12  (ii) 1/12  (iii) 1',
      answerTa: '(i) 1/12  (ii) 1/12  (iii) 1',
      answerLatex: String.raw`\text{(i) } \dfrac{1}{12}, \quad \text{(ii) } \dfrac{1}{12}, \quad \text{(iii) } 1`,
      difficulty: { level: 'easy', basis: 'Enumerating favourable ordered pairs in a 36-element two-dice sample space.' },
      reference: ref(320, 326, 330, 336)
    }),

    // Example 8.20
    makeItem(20, {
      title: {
        en: 'Probability of different faces when tossing two coins',
        ta: 'இரண்டு நாணயங்களைச் சுண்டும்போது வெவ்வேறு முகங்கள் கிடைக்கும் நிகழ்தகவு'
      },
      q: {
        en: 'Two coins are tossed together. What is the probability of getting different faces on the coins?',
        ta: 'இரண்டு நாணயங்கள் ஒன்றாகச் சுண்டப்படுகின்றன. இரண்டு நாணயங்களிலும் வெவ்வேறு முகங்கள் கிடைப்பதற்கான நிகழ்தகவு என்ன?'
      },
      steps: [
        step(
          'Quick Solution Plan: Write the 4-outcome sample space S = {HH, HT, TH, TT}, identify the outcomes with different faces {HT, TH}, and divide n(A) by n(S).',
          'விரைவுத் தீர்வு: கூறுவெளி S = {HH, HT, TH, TT} எழுதி, வெவ்வேறு முகங்கள் கொண்ட {HT, TH} விளைவுகளைத் தேர்ந்தெடுத்து n(A) / n(S) காண்க.',
          'S = {HH, HT, TH, TT}, n(S) = 4',
          String.raw`S = \{HH, HT, TH, TT\}, \quad n(S) = 4`
        ),
        step(
          'List the event A of getting different faces (one head and one tail) and compute P(A).',
          'வெவ்வேறு முகங்கள் (ஒரு தலை மற்றும் ஒரு பூ) கிடைக்கும் நிகழ்ச்சி A-ஐ எழுதி P(A) காண்க.',
          'A = {HT, TH}, n(A) = 2; P(A) = 2/4 = 1/2',
          String.raw`\begin{aligned} A &= \{HT, TH\}, \quad n(A) = 2 \\ P(A) &= \dfrac{n(A)}{n(S)} = \dfrac{2}{4} = \dfrac{1}{2} \end{aligned}`
        ),
        step(
          'Understand Deeply — Whatever face the first coin shows, the second coin has a 1/2 chance of showing the opposite face. Distinguishing HT from TH is essential because there are two distinct ways to get one head and one tail.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முதல் நாணயத்தில் எந்த முகம் வந்தாலும் இரண்டாவது நாணயத்தில் அதற்கு எதிரான முகம் வர 1/2 வாய்ப்பு உள்ளது. HT மற்றும் TH இரண்டும் வெவ்வேறு விளைவுகள் என்பதை நினைவில் கொள்க.',
          'P(different faces) = 1 − P(same faces) = 1 − 2/4 = 1/2',
          String.raw`P(\text{different}) = 1 - \dfrac{2}{4} = \dfrac{1}{2}`
        )
      ],
      answer: '1/2',
      answerTa: '1/2',
      answerLatex: String.raw`P(A) = \dfrac{1}{2}`,
      difficulty: { level: 'easy', basis: 'Direct probability calculation on a 4-outcome two-coin sample space.' },
      reference: ref(320, 326, 331, 337)
    }),

    // Example 8.21
    makeItem(21, {
      title: {
        en: 'Probability of 53 Saturdays in a leap year',
        ta: 'ஒரு நெட்டாண்டில் 53 சனிக்கிழமைகள் கிடைப்பதற்கான நிகழ்தகவு'
      },
      q: {
        en: 'What is the probability that a leap year selected at random will contain 53 Saturdays?',
        ta: 'ஒரு நெட்டாண்டில் (leap year) 53 சனிக்கிழமைகள் கிடைப்பதற்கான நிகழ்தகவு என்ன?'
      },
      steps: [
        step(
          'Quick Solution Plan: Split 366 days into 52 full weeks plus 2 consecutive extra days. Those 2 extra days can form 7 equally likely consecutive pairs; count how many pairs include Saturday.',
          'விரைவுத் தீர்வு: 366 நாள்களை 52 முழு வாரங்கள் + மீதமுள்ள 2 தொடர்ச்சியான நாள்கள் எனப் பிரித்து, 7 சாத்தியமான சோடிகளில் சனிக்கிழமை இடம்பெறும் சோடிகளை எண்ணுக.',
          '366 = 52 × 7 + 2 (52 full weeks and 2 remaining days)',
          String.raw`366 = 52 \times 7 + 2`
        ),
        step(
          'Write the sample space S for the 2 consecutive remaining days.',
          'மீதமுள்ள 2 தொடர்ச்சியான நாள்களுக்கான கூறுவெளி S-ஐ எழுதுக.',
          'S = {Sun–Mon, Mon–Tue, Tue–Wed, Wed–Thu, Thu–Fri, Fri–Sat, Sat–Sun}, n(S) = 7',
          String.raw`S = \{\text{Sun-Mon},\; \text{Mon-Tue},\; \text{Tue-Wed},\; \text{Wed-Thu},\; \text{Thu-Fri},\; \text{Fri-Sat},\; \text{Sat-Sun}\}, \quad n(S) = 7`
        ),
        step(
          'Identify the event A of getting a 53rd Saturday and compute P(A).',
          '53-வது சனிக்கிழமை கிடைக்கும் நிகழ்ச்சி A-ஐ எழுதி P(A) காண்க.',
          'A = {Fri–Sat, Sat–Sun}, n(A) = 2; P(A) = 2/7',
          String.raw`\begin{aligned} A &= \{\text{Fri-Sat},\; \text{Sat-Sun}\}, \quad n(A) = 2 \\ P(A) &= \dfrac{n(A)}{n(S)} = \dfrac{2}{7} \end{aligned}`
        ),
        step(
          'Understand Deeply — Every full year already contains 52 Saturdays inside its 52 full weeks. Only the leftover days matter: a leap year has 2 leftover days (giving 2/7), whereas a non-leap year has 365 = 52×7 + 1 day (giving 1/7).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 52 முழு வாரங்களில் 52 சனிக்கிழமைகள் நிச்சயமாக இருக்கும். மீதமுள்ள நாள்களே 53-வது சனிக்கிழமையைத் தீர்மானிக்கும்: நெட்டாண்டில் 2 மீத நாள்கள் (2/7), சாதாரண ஆண்டில் 1 மீத நாள் (1/7).',
          'Leap year: 2/7; Non-leap year: 1/7',
          String.raw`P(\text{53 Saturdays in a leap year}) = \dfrac{2}{7}`
        )
      ],
      answer: '2/7',
      answerTa: '2/7',
      answerLatex: String.raw`P(A) = \dfrac{2}{7}`,
      difficulty: { level: 'easy', basis: 'Modular division of 366 days by 7 and counting favourable consecutive day pairs.' },
      reference: ref(321, 327, 332, 338)
    }),

    // Example 8.22
    makeItem(22, {
      title: {
        en: 'Rolling a die and tossing a coin simultaneously',
        ta: 'ஒரு பகடை மற்றும் ஒரு நாணயத்தை ஒரே நேரத்தில் இயக்குதல்'
      },
      q: {
        en: 'A die is rolled and a coin is tossed simultaneously. Find the probability that the die shows an odd number and the coin shows a head.',
        ta: 'ஒரு பகடை உருட்டப்படும் அதே நேரத்தில் ஒரு நாணயமும் சுண்டப்படுகிறது. பகடையில் ஒற்றைப்படை எண் கிடைப்பதற்கும், நாணயத்தில் தலை கிடைப்பதற்குமான நிகழ்தகவைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Pair each of the 6 die faces with H and T to get 6 × 2 = 12 outcomes, select those with an odd number and H, and divide by 12.',
          'விரைவுத் தீர்வு: பகடையின் 6 முகங்கள் ஒவ்வொன்றையும் H மற்றும் T உடன் இணைத்து 6 × 2 = 12 விளைவுகளை எழுதி, ஒற்றைப்படை எண் மற்றும் H உள்ள விளைவுகளை எண்ணி 12-ஆல் வகுக்கவும்.',
          'S = {1H, 1T, 2H, 2T, 3H, 3T, 4H, 4T, 5H, 5T, 6H, 6T}, n(S) = 12',
          String.raw`S = \{1H, 1T, 2H, 2T, 3H, 3T, 4H, 4T, 5H, 5T, 6H, 6T\}, \quad n(S) = 12`
        ),
        step(
          'List event A (odd number on die and head on coin) and compute P(A).',
          'பகடையில் ஒற்றைப்படை எண் மற்றும் நாணயத்தில் தலை கிடைக்கும் நிகழ்ச்சி A-ஐ எழுதி P(A) காண்க.',
          'A = {1H, 3H, 5H}, n(A) = 3; P(A) = 3/12 = 1/4',
          String.raw`\begin{aligned} A &= \{1H, 3H, 5H\}, \quad n(A) = 3 \\ P(A) &= \dfrac{n(A)}{n(S)} = \dfrac{3}{12} = \dfrac{1}{4} \end{aligned}`
        ),
        step(
          'Understand Deeply — Because the die roll and coin toss are independent, P(odd and H) = P(odd) × P(H) = (3/6) × (1/2) = 1/4, which confirms our sample-space count.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பகடையும் நாணயமும் சார்பற்ற சோதனைகள் என்பதால் P(ஒற்றை மற்றும் தலை) = P(ஒற்றை) × P(தலை) = (3/6) × (1/2) = 1/4 எனச் சரிபார்க்கலாம்.',
          'Check: (3/6) × (1/2) = 1/4',
          String.raw`\dfrac{3}{6} \times \dfrac{1}{2} = \dfrac{1}{4}`
        )
      ],
      answer: '1/4',
      answerTa: '1/4',
      answerLatex: String.raw`P(A) = \dfrac{1}{4}`,
      difficulty: { level: 'easy', basis: 'Combined 12-outcome sample space of a die and a coin.' },
      reference: ref(321, 327, 332, 338)
    }),

    // Example 8.23
    makeItem(23, {
      title: {
        en: 'Finding unknown ball counts using probability ratios',
        ta: 'நிகழ்தகவுத் தொடர்பைப் பயன்படுத்தி அறியாத பந்துகளின் எண்ணிக்கையைக் காணுதல்'
      },
      q: {
        en: 'A bag contains 6 green balls, some black and red balls. Number of black balls is twice the number of red balls. Probability of getting a green ball is thrice the probability of getting a red ball. Find (i) number of black balls (ii) total number of balls.',
        ta: 'ஒரு பையில் 6 பச்சை நிறப் பந்துகளும், சில கருப்பு மற்றும் சிவப்பு நிறப் பந்துகளும் உள்ளன. கருப்புப் பந்துகளின் எண்ணிக்கை சிவப்புப் பந்துகளைப் போல் இருமடங்காகும். பச்சைப் பந்து கிடைப்பதற்கான நிகழ்தகவு சிவப்புப் பந்து கிடைப்பதற்கான நிகழ்தகவைப் போல் மூன்று மடங்காகும். இவ்வாறெனில், (i) கருப்புப் பந்துகளின் எண்ணிக்கை (ii) மொத்தப் பந்துகளின் எண்ணிக்கை ஆகியவற்றைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Let the number of red balls be x; then black balls = 2x and total balls n(S) = 6 + 3x. Translate P(G) = 3 P(R) into an equation and solve for x.',
          'விரைவுத் தீர்வு: சிவப்புப் பந்துகள் = x எனில் கருப்புப் பந்துகள் = 2x மற்றும் மொத்தப் பந்துகள் n(S) = 6 + 3x. P(G) = 3 P(R) என்ற சமன்பாட்டைத் தீர்த்து x-ஐக் காண்க.',
          'n(G) = 6, n(R) = x, n(B) = 2x ⇒ n(S) = 6 + x + 2x = 6 + 3x',
          String.raw`n(G) = 6, \quad n(R) = x, \quad n(B) = 2x \implies n(S) = 6 + 3x`
        ),
        step(
          'Use the given condition P(G) = 3 × P(R) and solve for x.',
          'கொடுக்கப்பட்ட நிபந்தனை P(G) = 3 × P(R)-ஐப் பயன்படுத்தி x மதிப்பைக் காண்க.',
          '6 / (6 + 3x) = 3 × [x / (6 + 3x)] ⇒ 3x = 6 ⇒ x = 2',
          String.raw`\begin{aligned} P(G) &= 3\,P(R) \\ \dfrac{6}{6 + 3x} &= 3 \times \dfrac{x}{6 + 3x} \\ 3x &= 6 \implies x = 2 \end{aligned}`
        ),
        step(
          'Substitute x = 2 to find (i) the number of black balls and (ii) the total number of balls.',
          'x = 2-ஐப் பிரதியிட்டு (i) கருப்புப் பந்துகளின் எண்ணிக்கை மற்றும் (ii) மொத்தப் பந்துகளின் எண்ணிக்கையைக் காண்க.',
          '(i) n(B) = 2x = 2(2) = 4; (ii) n(S) = 6 + 3(2) = 12',
          String.raw`\begin{aligned} \text{(i) Number of black balls} &= 2x = 2(2) = 4 \\ \text{(ii) Total number of balls} &= 6 + 3x = 6 + 3(2) = 12 \end{aligned}`
        ),
        step(
          'Understand Deeply — Because both probabilities share the same positive denominator n(S) = 6 + 3x, P(G) = 3 P(R) directly means n(G) = 3 n(R). Verification: P(G) = 6/12 = 1/2 and P(R) = 2/12 = 1/6, indeed 1/2 = 3 × (1/6).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு நிகழ்தகவுகளுக்கும் ஒரே பகுதி n(S) = 6 + 3x உள்ளதால் P(G) = 3 P(R) என்பது நேரடியாக n(G) = 3 n(R) எனக் கொடுக்கும். சரிபார்ப்பு: P(G) = 6/12 = 1/2 = 3 × (2/12).',
          'Check: P(G) = 6/12 = 1/2 = 3 × (2/12) = 3 P(R)',
          String.raw`P(G) = \dfrac{6}{12} = 3 \times \dfrac{2}{12} = 3\,P(R)`
        )
      ],
      answer: '(i) 4 black balls  (ii) 12 balls in total',
      answerTa: '(i) கருப்புப் பந்துகள் = 4  (ii) மொத்தப் பந்துகள் = 12',
      answerLatex: String.raw`\text{(i) } n(B) = 4, \quad \text{(ii) } n(S) = 12`,
      difficulty: { level: 'medium', basis: 'Requires setting up algebraic expressions for counts and solving a probability ratio equation.' },
      reference: ref(321, 327, 333, 339)
    }),

    // Example 8.24
    makeItem(24, {
      title: {
        en: 'Probability on a 12-sector number spinner',
        ta: '1 முதல் 12 எண்கள் கொண்ட சுழலும் அம்புக்குறி விளையாட்டின் நிகழ்தகவு'
      },
      q: {
        en: 'A game of chance consists of spinning an arrow which is equally likely to come to rest pointing to one of the numbers 1, 2, 3, ..., 12. What is the probability that it will point to (i) 7 (ii) a prime number (iii) a composite number?',
        ta: 'படத்தில் காட்டியுள்ள அம்புக்குறி சுழற்றும் விளையாட்டில் 1, 2, 3, ..., 12 என்ற எண்கள் சமவாய்ப்பு முறையில் கிடைக்க வாய்ப்புள்ளது. அம்புக்குறியானது (i) 7 (ii) பகா எண் (iii) பகு எண் ஆகியவற்றில் நிற்பதற்கான நிகழ்தகவுகளைக் கண்டறிக.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write the sample space S = {1, 2, ..., 12} with n(S) = 12, classify each number carefully (remembering that 1 is neither prime nor composite), and divide each event count by 12.',
          'விரைவுத் தீர்வு: கூறுவெளி S = {1, 2, ..., 12}, n(S) = 12 என எழுதி, 1 என்பது பகா எண்ணும் அல்ல பகு எண்ணும் அல்ல என்பதை நினைவில் கொண்டு ஒவ்வொரு நிகழ்ச்சியின் நிகழ்தகவையும் காண்க.',
          'S = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12}, n(S) = 12',
          String.raw`S = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12\}, \quad n(S) = 12`
        ),
        step(
          '(i) Event A: arrow points to 7. There is only 1 favourable outcome.',
          '(i) நிகழ்ச்சி A: அம்புக்குறி 7-இல் நிற்றல். ஒரே ஒரு சாதகமான விளைவு உள்ளது.',
          'A = {7}, n(A) = 1 ⇒ P(A) = 1/12',
          String.raw`A = \{7\}, \quad P(A) = \dfrac{1}{12}`
        ),
        step(
          '(ii) Event B: arrow points to a prime number. List primes from 1 to 12 and find P(B).',
          '(ii) நிகழ்ச்சி B: பகா எண்ணில் நிற்றல். 1 முதல் 12 வரை உள்ள பகா எண்களைப் பட்டியலிட்டு P(B) காண்க.',
          'B = {2, 3, 5, 7, 11}, n(B) = 5 ⇒ P(B) = 5/12',
          String.raw`B = \{2, 3, 5, 7, 11\}, \quad P(B) = \dfrac{5}{12}`
        ),
        step(
          '(iii) Event C: arrow points to a composite number. List composite numbers from 1 to 12 and find P(C).',
          '(iii) நிகழ்ச்சி C: பகு எண்ணில் நிற்றல். 1 முதல் 12 வரை உள்ள பகு எண்களைப் பட்டியலிட்டு P(C) காண்க.',
          'C = {4, 6, 8, 9, 10, 12}, n(C) = 6 ⇒ P(C) = 6/12 = 1/2',
          String.raw`C = \{4, 6, 8, 9, 10, 12\}, \quad P(C) = \dfrac{6}{12} = \dfrac{1}{2}`
        ),
        step(
          'Understand Deeply — Notice that P(B) + P(C) = 5/12 + 6/12 = 11/12 ≠ 1 because the number 1 is neither prime nor composite! That missing 1/12 corresponds to {1}.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — P(B) + P(C) = 5/12 + 6/12 = 11/12 ≠ 1, ஏனெனில் எண் 1 பகா எண்ணும் அல்ல, பகு எண்ணும் அல்ல! விடுபட்ட 1/12 என்பது {1}-க்கு உரியது.',
          'P({1}) + P(prime) + P(composite) = 1/12 + 5/12 + 6/12 = 1',
          String.raw`\dfrac{1}{12} + \dfrac{5}{12} + \dfrac{6}{12} = 1`
        )
      ],
      answer: '(i) 1/12  (ii) 5/12  (iii) 1/2',
      answerTa: '(i) 1/12  (ii) 5/12  (iii) 1/2',
      answerLatex: String.raw`\text{(i) } \dfrac{1}{12}, \quad \text{(ii) } \dfrac{5}{12}, \quad \text{(iii) } \dfrac{1}{2}`,
      difficulty: { level: 'easy', basis: 'Classifying integers 1–12 into primes and composites to compute probabilities.' },
      reference: ref(322, 328, 333, 339)
    }),

    // Example 8.25
    makeItem(25, {
      title: {
        en: 'Addition theorem of probability (direct substitution)',
        ta: 'நிகழ்தகவின் கூட்டல் தேற்றம் (நேரடிப் பிரதியிடல்)'
      },
      q: {
        en: 'If P(A) = 0.37, P(B) = 0.42, P(A ∩ B) = 0.09 then find P(A ∪ B).',
        ta: 'P(A) = 0.37, P(B) = 0.42, P(A ∩ B) = 0.09 எனில், P(A ∪ B)-ஐக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Apply the addition theorem of probability P(A ∪ B) = P(A) + P(B) − P(A ∩ B) directly with the three given values.',
          'விரைவுத் தீர்வு: நிகழ்தகவின் கூட்டல் தேற்றம் P(A ∪ B) = P(A) + P(B) − P(A ∩ B) சூத்திரத்தில் கொடுக்கப்பட்ட மூன்று மதிப்புகளையும் பிரதியிடுக.',
          'P(A) = 0.37, P(B) = 0.42, P(A ∩ B) = 0.09',
          String.raw`P(A) = 0.37, \quad P(B) = 0.42, \quad P(A \cap B) = 0.09`
        ),
        step(
          'Substitute into the addition theorem and evaluate.',
          'கூட்டல் தேற்றத்தில் பிரதியிட்டு மதிப்பைக் காண்க.',
          'P(A ∪ B) = 0.37 + 0.42 − 0.09 = 0.79 − 0.09 = 0.7',
          String.raw`\begin{aligned} P(A \cup B) &= P(A) + P(B) - P(A \cap B) \\ &= 0.37 + 0.42 - 0.09 = 0.7 \end{aligned}`
        ),
        step(
          'Understand Deeply — Subtracting P(A ∩ B) removes the overlap that was counted twice when adding P(A) and P(B). Also check that 0 ≤ 0.7 ≤ 1 and P(A ∪ B) ≥ max(P(A), P(B)).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — P(A) மற்றும் P(B) ஆகியவற்றைக் கூட்டும்போது பொதுப்பகுதி P(A ∩ B) இருமுறை எண்ணப்படுவதால் அதை ஒருமுறை கழிக்கிறோம். மேலும் 0 ≤ 0.7 ≤ 1 எனச் சரிபார்க்கலாம்.',
          '0 ≤ P(A ∪ B) = 0.7 ≤ 1',
          String.raw`0 \leq P(A \cup B) = 0.7 \leq 1`
        )
      ],
      answer: '0.7',
      answerTa: '0.7',
      answerLatex: String.raw`P(A \cup B) = 0.7`,
      difficulty: { level: 'easy', basis: 'Direct one-line substitution into the two-event addition theorem.' },
      reference: ref(326, 332, 338, 344)
    }),

    // Example 8.26
    makeItem(26, {
      title: {
        en: 'Addition theorem for mutually exclusive events (flowers in a basket)',
        ta: 'ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகளின் கூட்டல் தேற்றம்'
      },
      q: {
        en: 'A flower is selected at random from a basket containing 80 yellow, 70 red and 50 white flowers. Find the probability of selecting a yellow or red flower.',
        ta: 'ஒரு கூடையிலுள்ள 80 மஞ்சள், 70 சிவப்பு மற்றும் 50 வெள்ளைப் பூக்களிலிருந்து சமவாய்ப்பு முறையில் ஒரு பூ தேர்ந்தெடுக்கப்படும்போது அது மஞ்சள் அல்லது சிவப்பு நிறப் பூவாக இருக்க நிகழ்தகவு என்ன?'
      },
      steps: [
        step(
          'Quick Solution Plan: Find total flowers n(S) = 80 + 70 + 50 = 200. Since a single flower cannot be both yellow and red, events Y and R are mutually exclusive, so P(Y ∪ R) = P(Y) + P(R).',
          'விரைவுத் தீர்வு: மொத்தப் பூக்கள் n(S) = 80 + 70 + 50 = 200. ஒரு பூ ஒரே நேரத்தில் மஞ்சளாகவும் சிவப்பாகவும் இருக்க முடியாது என்பதால் Y, R ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகள்; எனவே P(Y ∪ R) = P(Y) + P(R).',
          'n(S) = 80 + 70 + 50 = 200; n(Y) = 80, n(R) = 70',
          String.raw`n(S) = 80 + 70 + 50 = 200, \quad P(Y) = \dfrac{80}{200}, \quad P(R) = \dfrac{70}{200}`
        ),
        step(
          'Add P(Y) and P(R) using the addition rule for mutually exclusive events and reduce the fraction.',
          'ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகளுக்கான கூட்டல் விதியைப் பயன்படுத்தி P(Y ∪ R) கண்டு சுருக்குக.',
          'P(Y ∪ R) = P(Y) + P(R) = 80/200 + 70/200 = 150/200 = 3/4',
          String.raw`\begin{aligned} P(Y \cup R) &= P(Y) + P(R) \\ &= \dfrac{80}{200} + \dfrac{70}{200} = \dfrac{150}{200} = \dfrac{3}{4} \end{aligned}`
        ),
        step(
          'Understand Deeply — Because Y ∩ R = ∅, P(Y ∩ R) = 0, so the general addition theorem simplifies to P(Y ∪ R) = P(Y) + P(R). Complement check: P(not white) = 1 − 50/200 = 3/4.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — Y ∩ R = ∅ என்பதால் P(Y ∩ R) = 0 ஆகி, பொதுக் கூட்டல் தேற்றம் P(Y ∪ R) = P(Y) + P(R) எனச் சுருங்குகிறது. நிரப்பு சரிபார்ப்பு: 1 − 50/200 = 3/4.',
          'Check: 1 − P(white) = 1 − 50/200 = 3/4',
          String.raw`1 - \dfrac{50}{200} = \dfrac{3}{4}`
        )
      ],
      answer: '3/4',
      answerTa: '3/4',
      answerLatex: String.raw`P(Y \cup R) = \dfrac{3}{4}`,
      difficulty: { level: 'easy', basis: 'Mutually exclusive union probability with fraction simplification.' },
      reference: ref(326, 332, 338, 344)
    }),

    // Example 8.27
    makeItem(27, {
      title: {
        en: 'Probability of a doublet or sum 4 when rolling two dice',
        ta: 'இரண்டு பகடைகளில் ஒரே முக மதிப்பு அல்லது கூடுதல் 4 கிடைப்பதற்கான நிகழ்தகவு'
      },
      q: {
        en: 'Two dice are rolled together. Find the probability of getting a doublet or sum of faces as 4.',
        ta: 'இரண்டு பகடைகள் உருட்டப்படுகின்றன. இரண்டு முக மதிப்புகளும் சமமாக இருக்க அல்லது முக மதிப்புகளின் கூடுதல் 4-ஆக இருப்பதற்கான நிகழ்தகவைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: With n(S) = 36, list event A (doublets), event B (sum = 4), and their overlap A ∩ B = {(2, 2)}, then apply P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
          'விரைவுத் தீர்வு: n(S) = 36 கூறுவெளியில் நிகழ்ச்சி A (ஒரே முக மதிப்புகள்), நிகழ்ச்சி B (கூடுதல் 4), மற்றும் பொது உறுப்பு A ∩ B = {(2, 2)} ஆகியவற்றை எழுதி P(A ∪ B) = P(A) + P(B) − P(A ∩ B) காண்க.',
          'n(S) = 36; A = {(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)}; B = {(1,3),(2,2),(3,1)}',
          String.raw`\begin{aligned} n(S) &= 36 \\ A &= \{(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)\}, \quad n(A) = 6 \\ B &= \{(1,3),(2,2),(3,1)\}, \quad n(B) = 3 \end{aligned}`
        ),
        step(
          'Find the intersection A ∩ B and write the three individual probabilities.',
          'வெட்டு A ∩ B-ஐக் கண்டு மூன்று நிகழ்தகவுகளையும் எழுதுக.',
          'A ∩ B = {(2,2)}, n(A ∩ B) = 1; P(A) = 6/36, P(B) = 3/36, P(A ∩ B) = 1/36',
          String.raw`A \cap B = \{(2,2)\} \implies P(A) = \dfrac{6}{36},\; P(B) = \dfrac{3}{36},\; P(A \cap B) = \dfrac{1}{36}`
        ),
        step(
          'Apply the addition theorem of probability and simplify.',
          'நிகழ்தகவின் கூட்டல் தேற்றத்தைப் பயன்படுத்திச் சுருக்குக.',
          'P(A ∪ B) = 6/36 + 3/36 − 1/36 = 8/36 = 2/9',
          String.raw`\begin{aligned} P(A \cup B) &= P(A) + P(B) - P(A \cap B) \\ &= \dfrac{6}{36} + \dfrac{3}{36} - \dfrac{1}{36} = \dfrac{8}{36} = \dfrac{2}{9} \end{aligned}`
        ),
        step(
          'Understand Deeply — The outcome (2, 2) is both a doublet AND has face sum 4. If you forgot to subtract P(A ∩ B) = 1/36, you would double-count (2, 2) and get the wrong answer 9/36 = 1/4.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (2, 2) என்பது ஒரே முக மதிப்பாகவும் உள்ளது, கூடுதல் 4-ஆகவும் உள்ளது. P(A ∩ B) = 1/36-ஐக் கழிக்க மறந்தால் (2, 2) இருமுறை எண்ணப்பட்டுத் தவறான விடை கிடைக்கும்.',
          'Distinct favourable outcomes = 6 + 3 − 1 = 8 out of 36',
          String.raw`n(A \cup B) = 6 + 3 - 1 = 8 \implies P(A \cup B) = \dfrac{8}{36} = \dfrac{2}{9}`
        )
      ],
      answer: '2/9',
      answerTa: '2/9',
      answerLatex: String.raw`P(A \cup B) = \dfrac{2}{9}`,
      difficulty: { level: 'medium', basis: 'Requires identifying the non-empty overlap {(2,2)} in a two-dice union problem.' },
      reference: ref(326, 332, 338, 344)
    }),

    // Example 8.28
    makeItem(28, {
      title: {
        en: 'Union probability and De Morgan complement rule',
        ta: 'சேர்ப்பு நிகழ்தகவு மற்றும் டீ மார்கன் நிரப்பு விதி'
      },
      q: {
        en: 'If A and B are two events such that P(A) = 1/4, P(B) = 1/2 and P(A and B) = 1/8, find (i) P(A or B) (ii) P(not A and not B).',
        ta: 'A மற்றும் B ஆகியவை P(A) = 1/4, P(B) = 1/2 மற்றும் P(A மற்றும் B) = 1/8 என இருக்குமாறு அமையும் இரண்டு நிகழ்ச்சிகள் எனில், பின்வருவனவற்றைக் காண்க: (i) P(A அல்லது B) (ii) P(A-ம் இல்லை மற்றும் B-ம் இல்லை).'
      },
      steps: [
        step(
          'Quick Solution Plan: Use P(A ∪ B) = P(A) + P(B) − P(A ∩ B) for part (i), and De Morgan’s law P(Ā ∩ B̄) = P(overline{A ∪ B}) = 1 − P(A ∪ B) for part (ii).',
          'விரைவுத் தீர்வு: பகுதி (i)-க்கு P(A ∪ B) = P(A) + P(B) − P(A ∩ B) சூத்திரத்தையும், பகுதி (ii)-க்கு டீ மார்கன் விதி P(Ā ∩ B̄) = 1 − P(A ∪ B)-ஐயும் பயன்படுத்துக.',
          'P(A) = 1/4, P(B) = 1/2, P(A ∩ B) = 1/8',
          String.raw`P(A) = \dfrac{1}{4}, \quad P(B) = \dfrac{1}{2}, \quad P(A \cap B) = \dfrac{1}{8}`
        ),
        step(
          '(i) Compute P(A or B) = P(A ∪ B) using a common denominator of 8.',
          '(i) பொதுப் பகுதி 8 கொண்டு P(A அல்லது B) = P(A ∪ B) காண்க.',
          'P(A ∪ B) = 1/4 + 1/2 − 1/8 = 2/8 + 4/8 − 1/8 = 5/8',
          String.raw`\begin{aligned} P(A \cup B) &= P(A) + P(B) - P(A \cap B) \\ &= \dfrac{1}{4} + \dfrac{1}{2} - \dfrac{1}{8} = \dfrac{2 + 4 - 1}{8} = \dfrac{5}{8} \end{aligned}`
        ),
        step(
          '(ii) Apply De Morgan’s law: "not A and not B" is the exact complement of "A or B".',
          '(ii) டீ மார்கன் விதியைப் பயன்படுத்துக: "A-ம் இல்லை மற்றும் B-ம் இல்லை" என்பது "A அல்லது B" என்பதன் நிரப்பு நிகழ்ச்சியாகும்.',
          'P(Ā ∩ B̄) = P(overline{A ∪ B}) = 1 − P(A ∪ B) = 1 − 5/8 = 3/8',
          String.raw`\begin{aligned} P(\overline{A} \cap \overline{B}) &= P(\overline{A \cup B}) \\ &= 1 - P(A \cup B) = 1 - \dfrac{5}{8} = \dfrac{3}{8} \end{aligned}`
        ),
        step(
          'Understand Deeply — In a Venn diagram, "not A and not B" is the region outside both circles A and B, which is immediately 1 minus the union A ∪ B. Never multiply P(Ā) and P(B̄) unless independence is given.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வென் படத்தில் "A-ம் இல்லை மற்றும் B-ம் இல்லை" என்பது இரு வட்டங்களுக்கும் வெளியே உள்ள பகுதி; இது 1 − P(A ∪ B) ஆகும். சார்பற்ற நிகழ்ச்சிகள் எனக் கொடுக்கப்படாதபோது P(Ā) × P(B̄) எனப் பெருக்கக் கூடாது.',
          'P(A ∪ B) + P(Ā ∩ B̄) = 5/8 + 3/8 = 1',
          String.raw`P(A \cup B) + P(\overline{A} \cap \overline{B}) = \dfrac{5}{8} + \dfrac{3}{8} = 1`
        )
      ],
      answer: '(i) 5/8  (ii) 3/8',
      answerTa: '(i) 5/8  (ii) 3/8',
      answerLatex: String.raw`\text{(i) } \dfrac{5}{8}, \quad \text{(ii) } \dfrac{3}{8}`,
      difficulty: { level: 'easy', basis: 'Addition theorem followed by De Morgan complement identity.' },
      reference: ref(327, 333, 339, 345)
    }),

    // Example 8.29
    makeItem(29, {
      title: {
        en: 'Addition theorem for three events (even, square, or cube door numbers)',
        ta: 'மூன்று நிகழ்ச்சிகளுக்கான கூட்டல் தேற்றம் (இரட்டை, முழு வர்க்கம், முழு கனம்)'
      },
      q: {
        en: 'In an apartment, in selecting a house from door numbers 1 to 100 randomly, find the probability of getting the door number of the house to be an even number or a perfect square number or a perfect cube number.',
        ta: 'ஒரு குடியிருப்பில் 1 முதல் 100 வரை உள்ள கதவு எண் கொண்ட வீடுகளிலிருந்து சமவாய்ப்பு முறையில் ஒன்றைத் தேர்ந்தெடுக்கும்போது, அந்த வீட்டின் கதவு எண் ஓர் இரட்டை எண் அல்லது முழு வர்க்க எண் அல்லது முழு கன எண்ணாகக் கிடைப்பதற்கான நிகழ்தகவு காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Define A (even), B (perfect square), and C (perfect cube) inside {1, ..., 100}, count each set, all pairwise intersections, and the triple intersection, then apply the three-event inclusion–exclusion theorem.',
          'விரைவுத் தீர்வு: {1, ..., 100}-இல் A (இரட்டை), B (முழு வர்க்கம்), C (முழு கனம்) ஆகிய கணங்களையும் அவற்றின் இரு-வெட்டு மற்றும் முக்கண வெட்டுகளையும் எண்ணி மூன்று நிகழ்ச்சிகளுக்கான கூட்டல் தேற்றத்தைப் பயன்படுத்துக.',
          'n(S) = 100; A = {2, 4, ..., 100} ⇒ n(A) = 50; B = {1, 4, 9, 16, 25, 36, 49, 64, 81, 100} ⇒ n(B) = 10; C = {1, 8, 27, 64} ⇒ n(C) = 4',
          String.raw`\begin{aligned} n(S) &= 100 \\ P(A) &= \dfrac{50}{100}, \quad P(B) = \dfrac{10}{100}, \quad P(C) = \dfrac{4}{100} \end{aligned}`
        ),
        step(
          'Find the pairwise intersections A ∩ B, B ∩ C, A ∩ C, and the triple intersection A ∩ B ∩ C.',
          'இரு-வெட்டு கணங்கள் A ∩ B, B ∩ C, A ∩ C மற்றும் முக்கண வெட்டு A ∩ B ∩ C ஆகியவற்றைக் காண்க.',
          'A ∩ B = {4, 16, 36, 64, 100} (5); B ∩ C = {1, 64} (2); A ∩ C = {8, 64} (2); A ∩ B ∩ C = {64} (1)',
          String.raw`\begin{aligned} P(A \cap B) &= \dfrac{5}{100}, \quad P(B \cap C) = \dfrac{2}{100} \\ P(A \cap C) &= \dfrac{2}{100}, \quad P(A \cap B \cap C) = \dfrac{1}{100} \end{aligned}`
        ),
        step(
          'Substitute all seven probabilities into the three-event addition theorem and simplify.',
          'ஏழு நிகழ்தகவுகளையும் மூன்று நிகழ்ச்சிகளுக்கான கூட்டல் தேற்றத்தில் பிரதியிட்டுச் சுருக்குக.',
          'P(A ∪ B ∪ C) = (50 + 10 + 4 − 5 − 2 − 2 + 1) / 100 = (65 − 9) / 100 = 56 / 100 = 14 / 25',
          String.raw`\begin{aligned} P(A \cup B \cup C) &= P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(A \cap C) + P(A \cap B \cap C) \\ &= \dfrac{50}{100} + \dfrac{10}{100} + \dfrac{4}{100} - \dfrac{5}{100} - \dfrac{2}{100} - \dfrac{2}{100} + \dfrac{1}{100} \\ &= \dfrac{65 - 9}{100} = \dfrac{56}{100} = \dfrac{14}{25} \end{aligned}`
        ),
        step(
          'Understand Deeply — Direct verification: all 50 even numbers are included, plus the odd squares {1, 9, 25, 49, 81} (5 new numbers) and the odd non-square cube {27} (1 new number), giving 50 + 5 + 1 = 56 numbers out of 100 = 14/25. Notice how 64 = 2⁶ = 8² = 4³ sits in all three sets!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நேரடிச் சரிபார்ப்பு: 50 இரட்டை எண்கள் + ஒற்றை முழு வர்க்கங்கள் {1, 9, 25, 49, 81} (5 எண்கள்) + ஒற்றை முழு கனம் {27} (1 எண்) = 56 எண்கள்; 56/100 = 14/25. 64 = 8² = 4³ மூன்று கணங்களிலும் உள்ளது!',
          'Check: 50 even + 5 odd squares + 1 odd cube (27) = 56 ⇒ 56/100 = 14/25',
          String.raw`\dfrac{50 + 5 + 1}{100} = \dfrac{56}{100} = \dfrac{14}{25}`
        )
      ],
      answer: '14/25',
      answerTa: '14/25',
      answerLatex: String.raw`P(A \cup B \cup C) = \dfrac{14}{25}`,
      difficulty: { level: 'difficult', basis: 'Three-event inclusion–exclusion requiring exact identification of all pairwise and triple intersections.' },
      reference: ref(327, 333, 339, 345)
    }),

    // Example 8.30
    makeItem(30, {
      title: {
        en: 'Probability of "only A", "only B", and "exactly one" (NCC & NSS)',
        ta: 'NCC மட்டும், NSS மட்டும் மற்றும் ஒன்றே ஒன்றில் மட்டும் சேர்வதற்கான நிகழ்தகவு'
      },
      q: {
        en: 'In a class of 50 students, 28 opted for NCC, 30 opted for NSS and 18 opted both NCC and NSS. One of the students is selected at random. Find the probability that (i) the student opted for NCC but not NSS (ii) the student opted for NSS but not NCC (iii) the student opted for exactly one of them.',
        ta: '50 மாணவர்கள் உள்ள ஒரு வகுப்பில் 28 பேர் NCC-யிலும், 30 பேர் NSS-லும் மற்றும் 18 பேர் NCC மற்றும் NSS-லும் சேர்கிறார்கள். ஒரு மாணவர் சமவாய்ப்பு முறையில் தேர்ந்தெடுக்கப்படுகிறார். அவர் (i) NCC-யில் இருந்து, ஆனால் NSS-இல் இல்லாமல் (ii) NSS-இல் இருந்து, ஆனால் NCC-யில் இல்லாமல் (iii) ஒன்றே ஒன்றில் மட்டும் சேர்ந்து இருப்பதற்கான நிகழ்தகவுகளைக் காண்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Let A = NCC and B = NSS with n(S) = 50. Compute P(A), P(B), and P(A ∩ B), then use P(A ∩ B̄) = P(A) − P(A ∩ B), P(Ā ∩ B) = P(B) − P(A ∩ B), and add these two mutually exclusive probabilities for "exactly one".',
          'விரைவுத் தீர்வு: A = NCC, B = NSS மற்றும் n(S) = 50 என்க. P(A), P(B), P(A ∩ B) கண்டு, P(A ∩ B̄) = P(A) − P(A ∩ B), P(Ā ∩ B) = P(B) − P(A ∩ B) ஆகியவற்றைக் கணக்கிட்டு இரண்டையும் கூட்டுக.',
          'n(S) = 50, n(A) = 28, n(B) = 30, n(A ∩ B) = 18 ⇒ P(A) = 28/50, P(B) = 30/50, P(A ∩ B) = 18/50',
          String.raw`P(A) = \dfrac{28}{50}, \quad P(B) = \dfrac{30}{50}, \quad P(A \cap B) = \dfrac{18}{50}`
        ),
        step(
          '(i) Probability that the student opted for NCC but not NSS: P(A ∩ B̄) = P(A) − P(A ∩ B).',
          '(i) NCC-யில் சேர்ந்து NSS-இல் சேராமல் உள்ள மாணவரைத் தேர்ந்தெடுப்பதற்கான நிகழ்தகவு P(A ∩ B̄).',
          'P(A ∩ B̄) = 28/50 − 18/50 = 10/50 = 1/5',
          String.raw`P(A \cap \overline{B}) = P(A) - P(A \cap B) = \dfrac{28}{50} - \dfrac{18}{50} = \dfrac{10}{50} = \dfrac{1}{5}`
        ),
        step(
          '(ii) Probability that the student opted for NSS but not NCC: P(Ā ∩ B) = P(B) − P(A ∩ B).',
          '(ii) NSS-இல் சேர்ந்து NCC-யில் சேராமல் உள்ள மாணவரைத் தேர்ந்தெடுப்பதற்கான நிகழ்தகவு P(Ā ∩ B).',
          'P(Ā ∩ B) = 30/50 − 18/50 = 12/50 = 6/25',
          String.raw`P(\overline{A} \cap B) = P(B) - P(A \cap B) = \dfrac{30}{50} - \dfrac{18}{50} = \dfrac{12}{50} = \dfrac{6}{25}`
        ),
        step(
          '(iii) Since "only NCC" (A ∩ B̄) and "only NSS" (Ā ∩ B) are mutually exclusive, add their probabilities to get "exactly one of them".',
          '(iii) (A ∩ B̄) மற்றும் (Ā ∩ B) ஆகியவை ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகள் என்பதால் அவற்றின் நிகழ்தகவுகளைக் கூட்டுக.',
          'P(exactly one) = P(A ∩ B̄) + P(Ā ∩ B) = 1/5 + 6/25 = 5/25 + 6/25 = 11/25',
          String.raw`\begin{aligned} P\big((A \cap \overline{B}) \cup (\overline{A} \cap B)\big) &= P(A \cap \overline{B}) + P(\overline{A} \cap B) \\ &= \dfrac{1}{5} + \dfrac{6}{25} = \dfrac{5 + 6}{25} = \dfrac{11}{25} \end{aligned}`
        ),
        step(
          'Understand Deeply — Partitioning the 50 students into disjoint Venn regions gives: 10 (only NCC), 18 (both), 12 (only NSS), and 10 (neither), summing cleanly to 10 + 18 + 12 + 10 = 50.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 50 மாணவர்களை வென் படப் பகுதிகளாகப் பிரித்தால்: 10 (NCC மட்டும்) + 18 (இரண்டும்) + 12 (NSS மட்டும்) + 10 (எதுவுமில்லை) = 50 என முழுமையாகப் பொருந்தும்.',
          'Venn partition: 10 + 18 + 12 + 10 = 50',
          String.raw`10 + 18 + 12 + 10 = 50`
        )
      ],
      answer: '(i) 1/5  (ii) 6/25  (iii) 11/25',
      answerTa: '(i) 1/5  (ii) 6/25  (iii) 11/25',
      answerLatex: String.raw`\text{(i) } \dfrac{1}{5}, \quad \text{(ii) } \dfrac{6}{25}, \quad \text{(iii) } \dfrac{11}{25}`,
      difficulty: { level: 'medium', basis: 'Applies set-difference probability identities and mutually exclusive union for exact-one event.' },
      reference: ref(328, 334, 340, 346)
    }),

    // Example 8.31
    makeItem(31, {
      title: {
        en: 'Proving an upper bound on probability using P(A ∪ B) ≤ 1',
        ta: 'P(A ∪ B) ≤ 1 பண்பைப் பயன்படுத்தி நிகழ்தகவின் அதிகபட்ச வரம்பை நிரூபித்தல்'
      },
      q: {
        en: 'A and B are two candidates seeking admission to IIT. The probability that A getting selected is 0.5 and the probability that both A and B getting selected is 0.3. Prove that the probability of B being selected is at most 0.8.',
        ta: 'A மற்றும் B ஆகிய இரு விண்ணப்பதாரர்கள் IIT-யில் சேர்வதற்காகக் காத்திருப்பவர்கள். இவர்களில் A தேர்ந்தெடுக்கப்படுவதற்கான நிகழ்தகவு 0.5, A மற்றும் B இருவரும் தேர்ந்தெடுக்கப்படுவதற்கான நிகழ்தகவு 0.3 எனில், B தேர்ந்தெடுக்கப்படுவதற்கான அதிகபட்ச நிகழ்தகவு 0.8 என நிரூபிக்க.'
      },
      steps: [
        step(
          'Quick Solution Plan: Every probability satisfies P(A ∪ B) ≤ 1. Expand P(A ∪ B) via the addition theorem, substitute P(A) = 0.5 and P(A ∩ B) = 0.3, and solve the inequality for P(B).',
          'விரைவுத் தீர்வு: எந்த ஒரு நிகழ்ச்சியின் நிகழ்தகவும் 1-ஐ விட அதிகமாகாது, எனவே P(A ∪ B) ≤ 1. இதில் கூட்டல் தேற்றத்தைப் பயன்படுத்தி P(A) = 0.5, P(A ∩ B) = 0.3 பிரதியிட்டு P(B)-க்கு அசமன்பாட்டைத் தீர்க்கவும்.',
          'P(A) = 0.5, P(A ∩ B) = 0.3; P(A ∪ B) ≤ 1',
          String.raw`P(A) = 0.5, \quad P(A \cap B) = 0.3, \quad P(A \cup B) \leq 1`
        ),
        step(
          'Apply the addition theorem P(A ∪ B) = P(A) + P(B) − P(A ∩ B) inside the inequality P(A ∪ B) ≤ 1.',
          'P(A ∪ B) ≤ 1 என்ற அசமன்பாட்டில் கூட்டல் தேற்றத்தைப் பிரதியிட்டுத் தீர்க்கவும்.',
          '0.5 + P(B) − 0.3 ≤ 1 ⇒ 0.2 + P(B) ≤ 1 ⇒ P(B) ≤ 1 − 0.2 = 0.8',
          String.raw`\begin{aligned} P(A) + P(B) - P(A \cap B) &\leq 1 \\ 0.5 + P(B) - 0.3 &\leq 1 \\ P(B) + 0.2 &\leq 1 \\ P(B) &\leq 1 - 0.2 = 0.8 \end{aligned}`
        ),
        step(
          'Understand Deeply — Notice that A ∩ B ⊆ B also forces a lower bound P(B) ≥ P(A ∩ B) = 0.3. Combining both probability axioms pins down the exact feasible range 0.3 ≤ P(B) ≤ 0.8.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — A ∩ B ⊆ B என்பதால் P(B) ≥ P(A ∩ B) = 0.3 என்ற கீழ் எல்லையும் கிடைக்கும். இரு நிகழ்தகவு விதிகளையும் இணைத்தால் 0.3 ≤ P(B) ≤ 0.8 என்ற துல்லியமான வரம்பு கிடைக்கும்.',
          '0.3 ≤ P(B) ≤ 0.8; hence P(B) is at most 0.8',
          String.raw`0.3 \leq P(B) \leq 0.8`
        )
      ],
      answer: 'P(B) ≤ 0.8 (Proved)',
      answerTa: 'P(B) ≤ 0.8 (நிரூபிக்கப்பட்டது)',
      answerLatex: String.raw`P(B) \leq 0.8`,
      difficulty: { level: 'medium', basis: 'Combines the probability axiom P(A ∪ B) ≤ 1 with the addition theorem to prove an inequality.' },
      reference: ref(328, 334, 341, 347)
    })
  ];

  const existing = new Set((grade.items || []).map(x => x.id));
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  for (const item of items) {
    if (!existing.has(item.id)) {
      grade.items.push(item);
      existing.add(item.id);
    }
    if (!chapter.textbookQuestionIds.includes(item.id)) {
      chapter.textbookQuestionIds.push(item.id);
    }
  }
})();
