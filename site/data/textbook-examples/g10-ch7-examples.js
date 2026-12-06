/* Class 10 · Chapter 7 · Mensuration: TN SCERT 2025 textbook worked examples 7.1–7.31.
 * Bilingual English & Tamil questions aligned to the 2025 prescribed textbooks,
 * with original step-by-step solutions, ChatGPT-style KaTeX, Quick Solution Plans,
 * Understand Deeply conceptual notes, and independent difficulty metadata.
 */
(() => {
  'use strict';

  const grade = window.TRIGGLE_CLASSES && window.TRIGGLE_CLASSES[10];
  const chapter = window.TRIGGLE_CURRICULUM && window.TRIGGLE_CURRICULUM.grades
    ?.find((g) => g.grade === 10)
    ?.chapters?.find((c) => String(c.number) === '7');

  if (!grade || !chapter) {
    throw new Error('Class 10 Chapter 7 examples: missing TRIGGLE_CLASSES[10] or curriculum chapter 7');
  }

  const SOURCE_URL = 'https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view';
  const TOPIC = { en: 'Mensuration', ta: 'அளவியல்' };

  const mkStep = (en, ta, eq, latex) => ({
    en,
    ta,
    eq,
    math: { latex, display: true, fallback: eq }
  });

  const mkRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Ten Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const mkExample = ({
    num,
    titleEn,
    titleTa,
    qEn,
    qTa,
    steps,
    answer,
    answerTa,
    answerLatex,
    difficulty,
    enP,
    enPdf,
    taP,
    taPdf
  }) => ({
    id: `c10-7-example-7-${num}`,
    classNum: 10,
    chapter: '7',
    exercise: '7.examples',
    kind: 'textbook-example',
    topic: TOPIC,
    label: { en: `Example 7.${num}`, ta: `எடுத்துக்காட்டு 7.${num}` },
    title: { en: titleEn, ta: titleTa },
    q: { en: qEn, ta: qTa },
    steps,
    answer,
    answerTa,
    answerMath: { latex: answerLatex, display: true, fallback: answer },
    difficulty,
    source: SOURCE_URL,
    reference: mkRef(enP, enPdf, taP, taPdf),
    edition: '2025',
    translationReview: 'pending'
  });

  const examples = [
    mkExample({
      num: 1,
      titleEn: 'CSA and TSA of a cylindrical drum',
      titleTa: 'உருளை வடிவப் பீப்பாயின் வளைபரப்பு மற்றும் மொத்தப் புறப்பரப்பு',
      qEn: 'A cylindrical drum has a height of 20 cm and base radius of 14 cm. Find its curved surface area and the total surface area.',
      qTa: 'ஓர் உருளை வடிவப் பீப்பாயின் உயரம் 20 செ.மீ மற்றும் அடிப்புற ஆரம் 14 செ.மீ எனில், அதன் வளைபரப்பு மற்றும் மொத்தப் புறப்பரப்பைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Substitute r = 14 cm and h = 20 cm directly into the cylinder CSA formula 2πrh and TSA formula 2πr(h + r) using π = 22/7.',
          'விரைவுத் தீர்வு: உருளையின் வளைபரப்பு 2πrh மற்றும் மொத்தப் புறப்பரப்பு 2πr(h + r) ஆகிய சூத்திரங்களில் r = 14 செ.மீ, h = 20 செ.மீ மற்றும் π = 22/7 எனப் பிரதியிட்டுக் கணக்கிடவும்.',
          'r = 14 cm, h = 20 cm; CSA = 2πrh, TSA = 2πr(h + r)',
          '\\begin{aligned} r &= 14\\text{ cm}, \\quad h = 20\\text{ cm} \\\\ \\text{CSA} &= 2\\pi r h, \\quad \\text{TSA} = 2\\pi r(h + r) \\end{aligned}'
        ),
        mkStep(
          'Compute the curved surface area (CSA) of the cylindrical drum.',
          'உருளை வடிவப் பீப்பாயின் வளைபரப்பைக் கணக்கிடுக.',
          'CSA = 2 × (22/7) × 14 × 20 = 2 × 22 × 2 × 20 = 1760 cm²',
          '\\begin{aligned} \\text{CSA} &= 2 \\times \\dfrac{22}{7} \\times 14 \\times 20 \\\\ &= 2 \\times 22 \\times 2 \\times 20 = 1760\\text{ cm}^2 \\end{aligned}'
        ),
        mkStep(
          'Compute the total surface area (TSA) by including both circular ends along with the curved wall.',
          'வளைபரப்புடன் இரு வட்ட அடிப்பரப்புகளையும் சேர்த்து மொத்தப் புறப்பரப்பைக் காண்க.',
          'TSA = 2 × (22/7) × 14 × (20 + 14) = 88 × 34 = 2992 cm²',
          '\\begin{aligned} \\text{TSA} &= 2 \\times \\dfrac{22}{7} \\times 14 \\times (20 + 14) \\\\ &= 88 \\times 34 = 2992\\text{ cm}^2 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice that TSA − CSA = 2992 − 1760 = 1232 cm², which equals 2πr² = 2 × (22/7) × 14² = 1232 cm², the combined area of the top and bottom circular lids.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மொத்தப் புறப்பரப்பிற்கும் வளைபரப்பிற்கும் உள்ள வித்தியாசம் 2992 − 1760 = 1232 ச.செ.மீ ஆகும்; இது மேல் மற்றும் கீழ் வட்டப் பரப்புகளின் கூடுதல் 2πr² = 2 × (22/7) × 14² = 1232 ச.செ.மீ-க்குச் சமம்.',
          'TSA − CSA = 2πr² = 2 × (22/7) × 14² = 1232 cm²',
          '\\text{TSA} - \\text{CSA} = 2\\pi r^2 = 2 \\times \\dfrac{22}{7} \\times 14^2 = 1232\\text{ cm}^2'
        )
      ],
      answer: 'CSA = 1760 cm² and TSA = 2992 cm²',
      answerTa: 'வளைபரப்பு = 1760 ச.செ.மீ மற்றும் மொத்தப் புறப்பரப்பு = 2992 ச.செ.மீ',
      answerLatex: '\\text{CSA} = 1760\\text{ cm}^2, \\quad \\text{TSA} = 2992\\text{ cm}^2',
      difficulty: { level: 'easy', basis: 'Direct substitution into right circular cylinder CSA and TSA formulas.' },
      enP: 271, enPdf: 277, taP: 279, taPdf: 285
    }),

    mkExample({
      num: 2,
      titleEn: 'Diameter of a cylinder from its CSA',
      titleTa: 'வளைபரப்பிலிருந்து உருளையின் விட்டம் காணுதல்',
      qEn: 'The curved surface area of a right circular cylinder of height 14 cm is 88 cm². Find the diameter of the cylinder.',
      qTa: '88 ச.செ.மீ வளைபரப்புடைய ஒரு நேர்வட்ட உருளையின் உயரம் 14 செ.மீ எனில், உருளையின் விட்டம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Write the cylinder CSA as πdh = 2πrh, substitute CSA = 88 cm² and h = 14 cm, and solve directly for the diameter d = 2r.',
          'விரைவுத் தீர்வு: உருளையின் வளைபரப்பை 2πrh = πdh என எழுதி, வளைபரப்பு 88 ச.செ.மீ மற்றும் h = 14 செ.மீ பிரதியிட்டு விட்டம் 2r-ஐ நேராகக் காண்க.',
          '2πrh = 88, h = 14 cm, find d = 2r',
          '2\\pi r h = 88, \\quad h = 14\\text{ cm}, \\quad d = 2r'
        ),
        mkStep(
          'Substitute π = 22/7 and h = 14 into 2πrh = 88 and isolate 2r.',
          '2πrh = 88 சமன்பாட்டில் π = 22/7 மற்றும் h = 14 எனப் பிரதியிட்டு 2r-ஐத் தனிமைப்படுத்துக.',
          '2r × (22/7) × 14 = 88 ⇒ 2r × 44 = 88',
          '\\begin{aligned} (2r) \\times \\dfrac{22}{7} \\times 14 &= 88 \\\\ 2r \\times 44 &= 88 \\end{aligned}'
        ),
        mkStep(
          'Divide both sides by 44 to obtain the diameter directly.',
          'இருபுறமும் 44-ஆல் வகுத்து விட்டத்தைப் பெறுக.',
          '2r = 88 / 44 = 2 cm',
          '2r = \\dfrac{88}{44} = 2\\text{ cm}'
        ),
        mkStep(
          'Understand Deeply — Because diameter d = 2r appears together in 2πrh = πdh, solving directly for 2r avoids an unnecessary divide-by-2 and multiply-by-2 step and reduces arithmetic errors.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 2πrh = πdh என்ற சூத்திரத்தில் விட்டம் 2r நேரடியாகவே உள்ளதால், முதலில் r கண்டு மீண்டும் 2-ஆல் பெருக்காமல் 2r-ஐ நேராகக் காண்பது கணக்கீட்டை எளிதாக்கும்.',
          'Check: πdh = (22/7) × 2 × 14 = 88 cm²',
          '\\pi d h = \\dfrac{22}{7} \\times 2 \\times 14 = 88\\text{ cm}^2'
        )
      ],
      answer: 'Diameter = 2 cm',
      answerTa: 'விட்டம் = 2 செ.மீ',
      answerLatex: '\\text{Diameter } d = 2\\text{ cm}',
      difficulty: { level: 'easy', basis: 'Single-step inverse equation solving for diameter from cylinder CSA.' },
      enP: 272, enPdf: 278, taP: 279, taPdf: 285
    }),

    mkExample({
      num: 3,
      titleEn: 'Area levelled by a cylindrical garden roller',
      titleTa: 'சமன்படுத்தும் உருளை சமன் செய்யும் பரப்பு',
      qEn: 'A garden roller whose length is 3 m and whose diameter is 2.8 m is rolled to level a garden. How much area will it cover in 8 revolutions?',
      qTa: 'நீளம் 3 மீ மற்றும் விட்டம் 2.8 மீ உடைய ஒரு சமன்படுத்தும் உருளையைக் கொண்டு ஒரு தோட்டம் சமன்படுத்தப்படுகிறது. 8 சுற்றுகளில் எவ்வளவு பரப்பை உருளை சமன் செய்யும்?',
      steps: [
        mkStep(
          'Quick Solution Plan: One complete revolution of a roller levels an area equal to its curved surface area 2πrh. Find r = d/2 = 1.4 m, compute one revolution, then multiply by 8.',
          'விரைவுத் தீர்வு: உருளை ஒரு சுற்றில் சமன்படுத்தும் பரப்பு அதன் வளைபரப்பு 2πrh-க்குச் சமம். ஆரம் r = 1.4 மீ கண்டு, ஒரு சுற்றின் பரப்பைக் கணக்கிட்டு 8-ஆல் பெருக்கவும்.',
          'd = 2.8 m ⇒ r = 1.4 m, h = 3 m; Area in 8 rev = 8 × 2πrh',
          '\\begin{aligned} d &= 2.8\\text{ m} \\Rightarrow r = \\dfrac{2.8}{2} = 1.4\\text{ m}, \\quad h = 3\\text{ m} \\\\ \\text{Area in 8 revolutions} &= 8 \\times 2\\pi r h \\end{aligned}'
        ),
        mkStep(
          'Find the area levelled in 1 revolution (curved surface area of the roller).',
          'ஒரு சுற்றில் உருளை சமன்படுத்தும் பரப்பை (வளைபரப்பு) கணக்கிடுக.',
          'CSA = 2 × (22/7) × 1.4 × 3 = 2 × 22 × 0.2 × 3 = 26.4 m²',
          '\\begin{aligned} \\text{Area in 1 revolution} &= 2 \\times \\dfrac{22}{7} \\times 1.4 \\times 3 \\\\ &= 2 \\times 22 \\times 0.2 \\times 3 = 26.4\\text{ m}^2 \\end{aligned}'
        ),
        mkStep(
          'Multiply the area of one revolution by 8 to find the total area levelled in 8 revolutions.',
          '8 சுற்றுகளில் சமன்படுத்தப்படும் மொத்தப் பரப்பைக் காண 26.4-ஐ 8-ஆல் பெருக்குக.',
          'Total area = 8 × 26.4 = 211.2 m²',
          '\\text{Area in 8 revolutions} = 8 \\times 26.4 = 211.2\\text{ m}^2'
        ),
        mkStep(
          'Understand Deeply — The flat circular ends of a roller never touch the ground, so only the curved surface area (never the TSA) determines the ground area levelled as the roller turns.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — உருளையின் இரு வட்ட முனைகள் தரையைத் தொடுவதில்லை; வளைபரப்பு மட்டுமே தரையில் உருள்வதால், சமன்படுத்தும் பரப்புக்கு எப்போதும் வளைபரப்பையே பயன்படுத்த வேண்டும்.',
          '1 revolution = circumference × length = (2πr) × h',
          '\\text{1 revolution} = (2\\pi r) \\times h = 8.8 \\times 3 = 26.4\\text{ m}^2'
        )
      ],
      answer: '211.2 m²',
      answerTa: '211.2 ச.மீ',
      answerLatex: '211.2\\text{ m}^2',
      difficulty: { level: 'easy', basis: 'Application of cylinder CSA multiplied by number of revolutions.' },
      enP: 272, enPdf: 278, taP: 280, taPdf: 286
    }),

    mkExample({
      num: 4,
      titleEn: 'Paint required for a hollow cylindrical tunnel',
      titleTa: 'உள்ளீடற்ற உருளை சுரங்கப்பாதைக்குத் தேவையான வர்ணம்',
      qEn: 'If one litre of paint covers 10 m², how many litres of paint is required to paint the internal and external surface areas of a cylindrical tunnel whose thickness is 2 m, internal radius is 6 m and height is 25 m?',
      qTa: 'தடிமன் 2 மீ, உட்புற ஆரம் 6 மீ மற்றும் உயரம் 25 மீ உடைய ஓர் உருளை வடிவச் சுரங்கப்பாதையின் உள் மற்றும் வெளிப்புறப் பரப்புகளுக்கு வர்ணம் பூசப்படுகிறது. ஒரு லிட்டர் வர்ணத்தைக் கொண்டு 10 ச.மீ பூச முடியுமானால், சுரங்கப்பாதைக்கு வர்ணம் பூச எத்தனை லிட்டர் வர்ணம் தேவை?',
      steps: [
        mkStep(
          'Quick Solution Plan: Find the external radius R = r + thickness = 8 m, compute the combined internal and external curved surface area 2π(R + r)h of the hollow cylinder, and divide by 10 m²/litre.',
          'விரைவுத் தீர்வு: வெளிப்புற ஆரம் R = r + தடிமன் = 8 மீ எனக் கண்டு, உள்ளீடற்ற உருளையின் வளைபரப்பு 2π(R + r)h-ஐக் கணக்கிட்டு, 10 ச.மீ/லிட்டரால் வகுக்கவும்.',
          'r = 6 m, thickness = 2 m ⇒ R = 8 m, h = 25 m',
          '\\begin{aligned} r &= 6\\text{ m}, \\quad w = 2\\text{ m} \\Rightarrow R = 6 + 2 = 8\\text{ m} \\\\ h &= 25\\text{ m} \\end{aligned}'
        ),
        mkStep(
          'Calculate the total curved surface area (internal + external) of the hollow cylindrical tunnel.',
          'சுரங்கப்பாதையின் உள் மற்றும் வெளிப்புற வளைபரப்புகளின் கூடுதலைக் கணக்கிடுக.',
          'CSA = 2π(R + r)h = 2 × (22/7) × (8 + 6) × 25 = 2 × (22/7) × 14 × 25 = 2200 m²',
          '\\begin{aligned} \\text{CSA} &= 2\\pi(R + r)h \\\\ &= 2 \\times \\dfrac{22}{7} \\times (8 + 6) \\times 25 \\\\ &= 2 \\times \\dfrac{22}{7} \\times 14 \\times 25 = 2200\\text{ m}^2 \\end{aligned}'
        ),
        mkStep(
          'Divide the total paintable area by the coverage per litre (10 m²) to find the number of litres needed.',
          'மொத்தப் பரப்பை ஒரு லிட்டர் வர்ணம் பூசும் பரப்பால் (10 ச.மீ) வகுத்துத் தேவையான வர்ணத்தின் அளவைக் காண்க.',
          'Litres of paint = 2200 / 10 = 220 litres',
          '\\text{Litres of paint} = \\dfrac{2200}{10} = 220\\text{ litres}'
        ),
        mkStep(
          'Understand Deeply — A hollow cylinder has two curved walls: outer CSA = 2πRh and inner CSA = 2πrh. Adding them gives 2π(R + r)h; the flat end rings 2π(R² − r²) are excluded because only the internal and external curved walls are painted.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — உள்ளீடற்ற உருளைக்கு வெளி வளைபரப்பு 2πRh மற்றும் உள் வளைபரப்பு 2πrh என இரு வளைபரப்புகள் உள்ளன; இவற்றின் கூடுதல் 2π(R + r)h ஆகும். முனை வளையங்களுக்கு வர்ணம் பூசப்படுவதில்லை.',
          '2πRh + 2πrh = 2π(R + r)h',
          '2\\pi R h + 2\\pi r h = 2\\pi(R + r)h'
        )
      ],
      answer: '220 litres',
      answerTa: '220 லிட்டர்',
      answerLatex: '220\\text{ litres}',
      difficulty: { level: 'medium', basis: 'Requires deriving outer radius from thickness, applying hollow cylinder CSA, and converting area to paint volume.' },
      enP: 273, enPdf: 279, taP: 281, taPdf: 287
    }),

    mkExample({
      num: 5,
      titleEn: 'Length of canvas for a conical tent',
      titleTa: 'கூம்பு வடிவக் கூடாரத்திற்குத் தேவையான கித்தானின் நீளம்',
      qEn: 'The radius of a conical tent is 7 m and the height is 24 m. Calculate the length of the canvas used to make the tent if the width of the rectangular canvas is 4 m.',
      qTa: 'கித்தானைக் கொண்டு 7 மீ ஆரமும் 24 மீ உயரமும் உடைய ஒரு கூம்பு வடிவக் கூடாரம் உருவாக்கப்படுகிறது. செவ்வக வடிவக் கித்தானின் அகலம் 4 மீ எனில், அதன் நீளம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: First compute the slant height l = √(r² + h²) of the cone, find its curved surface area πrl (which equals the area of the rectangular canvas), and divide by the width 4 m.',
          'விரைவுத் தீர்வு: முதலில் கூம்பின் சாயுயரம் l = √(r² + h²) கண்டு, வளைபரப்பு πrl (கித்தானின் பரப்பு) கணக்கிட்டு, அகலம் 4 மீ-ஆல் வகுத்து நீளம் காண்க.',
          'r = 7 m, h = 24 m; l = √(r² + h²), Length = πrl / 4',
          '\\begin{aligned} r &= 7\\text{ m}, \\quad h = 24\\text{ m} \\\\ l &= \\sqrt{r^2 + h^2}, \\quad \\text{Length} = \\dfrac{\\pi r l}{4} \\end{aligned}'
        ),
        mkStep(
          'Calculate the slant height l of the conical tent using the Pythagorean relation.',
          'பிதாகரஸ் தொடர்பின் மூலம் கூம்பின் சாயுயரம் l-ஐக் காண்க.',
          'l = √(7² + 24²) = √(49 + 576) = √625 = 25 m',
          'l = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25\\text{ m}'
        ),
        mkStep(
          'Find the curved surface area of the conical tent, which equals the area of the canvas.',
          'கூம்பின் வளைபரப்பைக் காண்க; இதுவே கித்தானின் பரப்பளவாகும்.',
          'CSA = πrl = (22/7) × 7 × 25 = 550 m²',
          '\\text{Area of canvas} = \\pi r l = \\dfrac{22}{7} \\times 7 \\times 25 = 550\\text{ m}^2'
        ),
        mkStep(
          'Divide the area of the rectangular canvas by its width (4 m) to obtain its length.',
          'கித்தானின் பரப்பளவை அதன் அகலத்தால் (4 மீ) வகுத்து நீளத்தைக் காண்க.',
          'Length = 550 / 4 = 137.5 m',
          '\\text{Length of canvas} = \\dfrac{550}{4} = 137.5\\text{ m}'
        ),
        mkStep(
          'Understand Deeply — Here (7, 24, 25) is a classic Pythagorean triple, and the tent rests on the ground without a canvas floor, so the canvas area equals the cone’s CSA (πrl), not its TSA.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (7, 24, 25) என்பது ஒரு பிதாகரஸ் மூன்றெண் தொகுதி ஆகும். கூடாரத்தின் தரைப்பகுதிக்கு கித்தான் தேவையில்லை என்பதால் வளைபரப்பு πrl மட்டுமே கணக்கில் கொள்ளப்படுகிறது.',
          '7² + 24² = 25²; Area = width × length = 4 × 137.5 = 550 m²',
          '7^2 + 24^2 = 25^2, \\quad 4 \\times 137.5 = 550\\text{ m}^2'
        )
      ],
      answer: '137.5 m',
      answerTa: '137.5 மீ',
      answerLatex: '137.5\\text{ m}',
      difficulty: { level: 'medium', basis: 'Multi-step problem combining slant height via Pythagoras, cone CSA, and rectangular area division.' },
      enP: 275, enPdf: 281, taP: 283, taPdf: 289
    }),

    mkExample({
      num: 6,
      titleEn: 'Slant height of a cone from its TSA',
      titleTa: 'மொத்தப் புறப்பரப்பிலிருந்து கூம்பின் சாயுயரம் காணுதல்',
      qEn: 'If the total surface area of a cone of radius 7 cm is 704 cm², then find its slant height.',
      qTa: '704 ச.செ.மீ மொத்தப் புறப்பரப்பு கொண்ட ஒரு கூம்பின் ஆரம் 7 செ.மீ எனில், அதன் சாயுயரம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Set the cone TSA formula πr(l + r) equal to 704 cm², substitute r = 7 cm and π = 22/7, and solve linearly for the slant height l.',
          'விரைவுத் தீர்வு: கூம்பின் மொத்தப் புறப்பரப்பு πr(l + r) = 704 என்ற சமன்பாட்டில் r = 7 செ.மீ, π = 22/7 எனப் பிரதியிட்டு சாயுயரம் l-ஐக் காண்க.',
          'πr(l + r) = 704, r = 7 cm',
          '\\pi r(l + r) = 704, \\quad r = 7\\text{ cm}'
        ),
        mkStep(
          'Substitute r = 7 and π = 22/7 so the factor of 7 cancels cleanly.',
          'r = 7 மற்றும் π = 22/7 எனப் பிரதியிட 7 எளிதாக நீங்கும்.',
          '(22/7) × 7 × (l + 7) = 704 ⇒ 22(l + 7) = 704',
          '\\begin{aligned} \\dfrac{22}{7} \\times 7 \\times (l + 7) &= 704 \\\\ 22(l + 7) &= 704 \\end{aligned}'
        ),
        mkStep(
          'Divide by 22 and subtract 7 to find the slant height l.',
          'இருபுறமும் 22-ஆல் வகுத்து, பின்னர் 7-ஐக் கழித்து l-ஐக் காண்க.',
          'l + 7 = 704 / 22 = 32 ⇒ l = 32 − 7 = 25 cm',
          '\\begin{aligned} l + 7 &= \\dfrac{704}{22} = 32 \\\\ l &= 32 - 7 = 25\\text{ cm} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Factoring TSA as πr(l + r) lets you cancel the radius and π in one division instead of first computing πr² = 154 cm², subtracting from 704 to get CSA = 550 cm², and then dividing by πr.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மொத்தப் புறப்பரப்பை πr(l + r) எனக் காரணிப்படுத்தி எழுதுவதால், அடிப்பரப்பைத் தனியாகக் கழிக்காமல் ஒரே வகுத்தலில் l + r = 32 என எளிதாகப் பெறலாம்.',
          'Check: πr² + πrl = 154 + 550 = 704 cm²',
          '\\pi r^2 + \\pi r l = 154 + 550 = 704\\text{ cm}^2'
        )
      ],
      answer: '25 cm',
      answerTa: '25 செ.மீ',
      answerLatex: 'l = 25\\text{ cm}',
      difficulty: { level: 'easy', basis: 'Direct inverse equation solving from cone TSA formula.' },
      enP: 275, enPdf: 281, taP: 283, taPdf: 289
    }),

    mkExample({
      num: 7,
      titleEn: 'TSA of a cylinder with a conical cavity hollowed out',
      titleTa: 'கூம்பு வடிவக் குழிவு கொண்ட உருளையின் மொத்தப் புறப்பரப்பு',
      qEn: 'From a solid cylinder whose height is 2.4 cm and diameter 1.4 cm, a conical cavity of the same height and base is hollowed out. Find the total surface area of the remaining solid.',
      qTa: '2.4 செ.மீ உயரமுள்ள ஒரு திண்ம உருளையின் விட்டம் 1.4 செ.மீ ஆகும். உருளையினுள் அதே ஆரமுள்ள கூம்பு வடிவக் குழிவு உருளையின் உயரத்திற்கு ஏற்படுத்தப்படுகிறது எனில், மீதமுள்ள திண்மத்தின் மொத்தப் புறப்பரப்பு காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Hollowing out a cone removes the top flat circle but exposes the inner conical wall. So TSA = cylinder CSA + cone CSA + bottom base = 2πrh + πrl + πr² = πr(2h + l + r).',
          'விரைவுத் தீர்வு: கூம்புக் குழிவு வெட்டப்படும்போது மேல் வட்டப் பரப்பு நீங்கி உள்ளே கூம்பின் வளைபரப்பு தோன்றும். எனவே மொத்தப் புறப்பரப்பு = 2πrh + πrl + πr² = πr(2h + l + r).',
          'h = 2.4 cm, d = 1.4 cm ⇒ r = 0.7 cm; TSA = πr(2h + l + r)',
          '\\begin{aligned} h &= 2.4\\text{ cm}, \\quad r = \\dfrac{1.4}{2} = 0.7\\text{ cm} \\\\ \\text{TSA} &= 2\\pi r h + \\pi r l + \\pi r^2 = \\pi r(2h + l + r) \\end{aligned}'
        ),
        mkStep(
          'Find the slant height l of the conical cavity using r = 0.7 cm and h = 2.4 cm.',
          'r = 0.7 செ.மீ மற்றும் h = 2.4 செ.மீ கொண்டு கூம்பின் சாயுயரம் l-ஐக் காண்க.',
          'l = √(0.7² + 2.4²) = √(0.49 + 5.76) = √6.25 = 2.5 cm',
          'l = \\sqrt{0.7^2 + 2.4^2} = \\sqrt{0.49 + 5.76} = \\sqrt{6.25} = 2.5\\text{ cm}'
        ),
        mkStep(
          'Substitute r = 0.7, h = 2.4, l = 2.5 and π = 22/7 into TSA = πr(2h + l + r).',
          'TSA = πr(2h + l + r) சூத்திரத்தில் r = 0.7, h = 2.4, l = 2.5 மற்றும் π = 22/7 பிரதியிட்டுக் கணக்கிடுக.',
          'TSA = (22/7) × 0.7 × [2(2.4) + 2.5 + 0.7] = 2.2 × (4.8 + 2.5 + 0.7) = 2.2 × 8 = 17.6 cm²',
          '\\begin{aligned} \\text{TSA} &= \\dfrac{22}{7} \\times 0.7 \\times \\left[2(2.4) + 2.5 + 0.7\\right] \\\\ &= 2.2 \\times (4.8 + 2.5 + 0.7) = 2.2 \\times 8 = 17.6\\text{ cm}^2 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Cutting out material reduces volume, but it actually increases surface area! The removed flat top circle (πr²) is replaced by a larger inner conical wall (πrl), because slant height l = 2.5 cm > r = 0.7 cm.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரு பகுதியை வெட்டி எடுக்கும்போது கன அளவு குறையும்; ஆனால் புறப்பரப்பு அதிகரிக்கும்! நீக்கப்பட்ட மேல் வட்டப் பரப்பு (πr²) இடத்தில் பெரிய கூம்பு வளைபரப்பு (πrl) உருவாகிறது.',
          'Gain in surface area = πr(l − r) = 2.2 × 1.8 = 3.96 cm²',
          '\\Delta\\text{TSA} = \\pi r l - \\pi r^2 = \\pi r(l - r) = 2.2 \\times 1.8 = 3.96\\text{ cm}^2'
        )
      ],
      answer: '17.6 cm²',
      answerTa: '17.6 ச.செ.மீ',
      answerLatex: '17.6\\text{ cm}^2',
      difficulty: { level: 'medium', basis: 'Combined-solid surface area requiring careful identification of exposed faces and decimal Pythagorean triple.' },
      enP: 276, enPdf: 282, taP: 284, taPdf: 290
    }),

    mkExample({
      num: 8,
      titleEn: 'Diameter of a sphere from its surface area',
      titleTa: 'புறப்பரப்பிலிருந்து கோளத்தின் விட்டம் காணுதல்',
      qEn: 'Find the diameter of a sphere whose surface area is 154 m².',
      qTa: 'ஒரு கோளத்தின் புறப்பரப்பு 154 ச.மீ எனில், அதன் விட்டம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Set the sphere surface area formula 4πr² equal to 154 m², solve for r², take the positive square root to get r, and double it for the diameter d = 2r.',
          'விரைவுத் தீர்வு: கோளத்தின் புறப்பரப்பு 4πr² = 154 என அமைத்து r² மதிப்பைக் கண்டு, வர்க்கமூலம் எடுத்து ஆரம் r பெற்று, அதை இரட்டிப்பாக்கி விட்டம் காண்க.',
          '4πr² = 154; find d = 2r',
          '4\\pi r^2 = 154, \\quad d = 2r'
        ),
        mkStep(
          'Substitute π = 22/7 into 4πr² = 154 and solve for r².',
          '4πr² = 154 சமன்பாட்டில் π = 22/7 பிரதியிட்டு r²-ஐக் காண்க.',
          '4 × (22/7) × r² = 154 ⇒ r² = (154 × 7) / (4 × 22) = 49/4',
          '\\begin{aligned} 4 \\times \\dfrac{22}{7} \\times r^2 &= 154 \\\\ r^2 &= \\dfrac{154 \\times 7}{4 \\times 22} = \\dfrac{49}{4} \\end{aligned}'
        ),
        mkStep(
          'Take the positive square root to find r and multiply by 2 to get the diameter.',
          'வர்க்கமூலம் எடுத்து ஆரம் r கண்டு, 2-ஆல் பெருக்கி விட்டம் காண்க.',
          'r = 7/2 m ⇒ d = 2r = 2 × (7/2) = 7 m',
          '\\begin{aligned} r &= \\sqrt{\\dfrac{49}{4}} = \\dfrac{7}{2}\\text{ m} \\\\ d &= 2r = 2 \\times \\dfrac{7}{2} = 7\\text{ m} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — You can also write a sphere’s surface area directly in terms of diameter as πd² = 154, giving d² = 154 × 7/22 = 49 and d = 7 m immediately.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கோளத்தின் புறப்பரப்பை விட்டத்தின் வடிவில் πd² = 154 என எழுதினால், d² = 49 என்பதிலிருந்து d = 7 மீ என உடனடியாகக் காணலாம்.',
          '4πr² = π(2r)² = πd² = 154 ⇒ d² = 49 ⇒ d = 7 m',
          '4\\pi r^2 = \\pi d^2 = 154 \\Rightarrow d^2 = 49 \\Rightarrow d = 7\\text{ m}'
        )
      ],
      answer: '7 m',
      answerTa: '7 மீ',
      answerLatex: 'd = 7\\text{ m}',
      difficulty: { level: 'easy', basis: 'Direct inverse calculation from sphere surface area formula.' },
      enP: 278, enPdf: 284, taP: 286, taPdf: 292
    }),

    mkExample({
      num: 9,
      titleEn: 'Ratio of surface areas of an expanding spherical balloon',
      titleTa: 'கோள வடிவ வளிக்கூண்டின் புறப்பரப்புகளின் விகிதம்',
      qEn: 'The radius of a spherical balloon increases from 12 cm to 16 cm as air is being pumped into it. Find the ratio of the surface areas of the balloons in the two cases.',
      qTa: 'ஒரு கோள வடிவ வளிக்கூண்டினுள் (balloon) காற்று உந்தப்படும்போது அதன் ஆரம் 12 செ.மீ-லிருந்து 16 செ.மீ ஆக உயருகிறது. இரு புறப்பரப்புகளின் விகிதம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Simplify the ratio of the radii r₁/r₂ = 12/16 = 3/4, then square it because the surface area of a sphere is proportional to r².',
          'விரைவுத் தீர்வு: ஆரங்களின் விகிதம் r₁/r₂ = 12/16 = 3/4 எனச் சுருக்கி, கோளத்தின் புறப்பரப்பு r²-க்கு நேர்விகிதத்தில் உள்ளதால் அதன் வர்க்கத்தைக் காண்க.',
          'r₁ = 12 cm, r₂ = 16 cm; S₁ / S₂ = (4πr₁²) / (4πr₂²) = (r₁ / r₂)²',
          '\\dfrac{S_1}{S_2} = \\dfrac{4\\pi r_1^2}{4\\pi r_2^2} = \\left(\\dfrac{r_1}{r_2}\\right)^2'
        ),
        mkStep(
          'Reduce the ratio of the two radii to lowest terms.',
          'இரு ஆரங்களின் விகிதத்தை எளிய வடிவிற்குச் சுருக்குக.',
          'r₁ / r₂ = 12 / 16 = 3 / 4',
          '\\dfrac{r_1}{r_2} = \\dfrac{12}{16} = \\dfrac{3}{4}'
        ),
        mkStep(
          'Square the ratio of radii to get the ratio of surface areas.',
          'ஆரங்களின் விகிதத்தை வர்க்கப்படுத்தி புறப்பரப்புகளின் விகிதத்தைப் பெறுக.',
          'S₁ / S₂ = (3 / 4)² = 9 / 16 ⇒ Ratio = 9 : 16',
          '\\dfrac{S_1}{S_2} = \\left(\\dfrac{3}{4}\\right)^2 = \\dfrac{9}{16} \\Rightarrow S_1 : S_2 = 9 : 16'
        ),
        mkStep(
          'Understand Deeply — The constant 4π cancels out completely in any ratio of sphere surface areas, so you never need to substitute π = 22/7. In general, scaling any 3D solid by factor k scales its area by k² and its volume by k³.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — விகிதம் காணும்போது 4π முழுமையாக நீங்கிவிடுவதால் π = 22/7 எனப் பிரதியிடத் தேவையில்லை. பொதுவாக, பரிமாணம் k மடங்கானால் பரப்பு k² மடங்கும், கன அளவு k³ மடங்கும் ஆகும்.',
          'r₁ : r₂ = 3 : 4 ⇒ S₁ : S₂ = 3² : 4² = 9 : 16',
          'r_1 : r_2 = 3 : 4 \\Rightarrow S_1 : S_2 = 3^2 : 4^2 = 9 : 16'
        )
      ],
      answer: '9 : 16',
      answerTa: '9 : 16',
      answerLatex: '9 : 16',
      difficulty: { level: 'easy', basis: 'Direct scaling property of sphere surface areas with radius.' },
      enP: 278, enPdf: 284, taP: 286, taPdf: 292
    }),

    mkExample({
      num: 10,
      titleEn: 'TSA of a solid hemisphere from its base area',
      titleTa: 'அடிப்பரப்பிலிருந்து திண்ம அரைக்கோளத்தின் மொத்தப் புறப்பரப்பு',
      qEn: 'If the base area of a hemispherical solid is 1386 sq. metres, then find its total surface area.',
      qTa: 'ஒரு திண்ம அரைக்கோளத்தின் அடிப்பரப்பு 1386 ச.மீ எனில், அதன் மொத்தப் புறப்பரப்பைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: A solid hemisphere has base area πr² and total surface area 3πr². Since TSA is exactly 3 times the base area, multiply 1386 by 3 without finding r.',
          'விரைவுத் தீர்வு: திண்ம அரைக்கோளத்தின் அடிப்பரப்பு πr² மற்றும் மொத்தப் புறப்பரப்பு 3πr² ஆகும். எனவே ஆரம் r காணாமலேயே 1386-ஐ 3-ஆல் பெருக்கி விடை காணலாம்.',
          'Base area = πr² = 1386 m²; TSA = 3πr²',
          '\\text{Base area} = \\pi r^2 = 1386\\text{ m}^2, \\quad \\text{TSA} = 3\\pi r^2'
        ),
        mkStep(
          'Substitute πr² = 1386 directly into TSA = 3πr².',
          'TSA = 3πr² சூத்திரத்தில் πr² = 1386 என நேரடியாகப் பிரதியிடுக.',
          'TSA = 3 × 1386 = 4158 m²',
          '\\text{TSA} = 3 \\times 1386 = 4158\\text{ m}^2'
        ),
        mkStep(
          'Understand Deeply — A hemisphere’s curved surface area is 2πr² (twice the base circle) and its flat circular base is πr², so together TSA = 2πr² + πr² = 3πr². Recognising this structural link saves solving for r = 21 m.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — அரைக்கோளத்தின் வளைபரப்பு 2πr² மற்றும் அடிப்பரப்பு πr² என்பதால் மொத்தப் புறப்பரப்பு 3πr² ஆகும். இந்தத் தொடர்பைப் புரிந்துகொண்டால் ஆரம் r = 21 மீ காண வேண்டிய அவசியமில்லை.',
          'TSA = CSA + Base area = 2πr² + πr² = 3πr²',
          '\\text{TSA} = 2\\pi r^2 + \\pi r^2 = 3\\pi r^2 = 4158\\text{ m}^2'
        )
      ],
      answer: '4158 m²',
      answerTa: '4158 ச.மீ',
      answerLatex: '4158\\text{ m}^2',
      difficulty: { level: 'easy', basis: 'Direct recognition that hemisphere TSA = 3 × base area.' },
      enP: 279, enPdf: 285, taP: 287, taPdf: 293
    }),

    mkExample({
      num: 11,
      titleEn: 'CSA and TSA of a hollow hemispherical shell',
      titleTa: 'உள்ளீடற்ற அரைக்கோள ஓட்டின் வளைபரப்பு மற்றும் மொத்தப் புறப்பரப்பு',
      qEn: 'The internal and external radii of a hollow hemispherical shell are 3 m and 5 m respectively. Find the T.S.A. and C.S.A. of the shell.',
      qTa: 'ஓர் உள்ளீடற்ற அரைக்கோள ஓட்டின் உள் மற்றும் வெளிப்புற ஆரங்கள் முறையே 3 மீ மற்றும் 5 மீ ஆகும். ஓட்டின் மொத்தப் புறப்பரப்பு மற்றும் வளைபரப்பைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Use R = 5 m and r = 3 m in the hollow hemisphere formulas: CSA = 2π(R² + r²) and TSA = π(3R² + r²).',
          'விரைவுத் தீர்வு: R = 5 மீ, r = 3 மீ என உள்ளீடற்ற அரைக்கோளத்தின் வளைபரப்பு 2π(R² + r²) மற்றும் மொத்தப் புறப்பரப்பு π(3R² + r²) சூத்திரங்களில் பிரதியிடுக.',
          'R = 5 m, r = 3 m; CSA = 2π(R² + r²), TSA = π(3R² + r²)',
          '\\begin{aligned} R &= 5\\text{ m}, \\quad r = 3\\text{ m} \\\\ \\text{CSA} &= 2\\pi(R^2 + r^2), \\quad \\text{TSA} = \\pi(3R^2 + r^2) \\end{aligned}'
        ),
        mkStep(
          'Compute the curved surface area (outer dome + inner dome) of the shell.',
          'ஓட்டின் வெளி மற்றும் உள் வளைபரப்புகளின் கூடுதலைக் கணக்கிடுக.',
          'CSA = 2 × (22/7) × (5² + 3²) = (44/7) × (25 + 9) = 1496/7 ≈ 213.71 m²',
          '\\begin{aligned} \\text{CSA} &= 2 \\times \\dfrac{22}{7} \\times (5^2 + 3^2) \\\\ &= \\dfrac{44}{7} \\times (25 + 9) = \\dfrac{1496}{7} \\approx 213.71\\text{ m}^2 \\end{aligned}'
        ),
        mkStep(
          'Compute the total surface area by adding the flat annular rim π(R² − r²) to the CSA, which simplifies to π(3R² + r²).',
          'வளைபரப்புடன் தட்டையான வளையப் பரப்பு π(R² − r²)-ஐச் சேர்த்து கிடைக்கும் π(3R² + r²) சூத்திரத்தால் மொத்தப் புறப்பரப்பைக் காண்க.',
          'TSA = (22/7) × (3 × 25 + 9) = (22/7) × 84 = 22 × 12 = 264 m²',
          '\\begin{aligned} \\text{TSA} &= \\dfrac{22}{7} \\times \\left(3(5^2) + 3^2\\right) \\\\ &= \\dfrac{22}{7} \\times (75 + 9) = \\dfrac{22}{7} \\times 84 = 264\\text{ m}^2 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice how the TSA formula comes naturally from geometry: outer dome 2πR² + inner dome 2πr² + flat ring π(R² − r²) = π(3R² + r²). Here 75 + 9 = 84 is divisible by 7, giving an exact integer TSA.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வெளி வளைபரப்பு 2πR² + உள் வளைபரப்பு 2πr² + தட்டை வளையம் π(R² − r²) = π(3R² + r²). இங்கு 84 என்பது 7-ஆல் மீதியின்றி வகுபடுவதால் மொத்தப் புறப்பரப்பு துல்லியமாக 264 ச.மீ எனக் கிடைக்கிறது.',
          '2πR² + 2πr² + π(R² − r²) = π(3R² + r²)',
          '2\\pi R^2 + 2\\pi r^2 + \\pi(R^2 - r^2) = \\pi(3R^2 + r^2)'
        )
      ],
      answer: 'CSA = 213.71 m² and TSA = 264 m²',
      answerTa: 'வளைபரப்பு = 213.71 ச.மீ மற்றும் மொத்தப் புறப்பரப்பு = 264 ச.மீ',
      answerLatex: '\\text{CSA} = 213.71\\text{ m}^2, \\quad \\text{TSA} = 264\\text{ m}^2',
      difficulty: { level: 'easy', basis: 'Direct substitution into hollow hemisphere CSA and TSA formulas.' },
      enP: 279, enPdf: 285, taP: 287, taPdf: 293
    }),

    mkExample({
      num: 12,
      titleEn: 'Ratio of curved surface areas of sphere, cylinder, and cone',
      titleTa: 'கோளம், உருளை மற்றும் கூம்பின் வளைபரப்புகளின் விகிதம்',
      qEn: 'A sphere, a cylinder, and a cone all have the same radius r, and the heights of the cylinder and cone are each equal to r (as in Fig. 7.20). Find the ratio of their curved surface areas.',
      qTa: 'ஒரு கோளம், உருளை மற்றும் கூம்பு ஆகியவற்றின் ஆரங்கள் சமம். படம் 7.20-ல் உள்ளபடி கூம்பு மற்றும் உருளையின் உயரங்கள் ஆரத்திற்குச் சமம் எனில், அவற்றின் வளைபரப்புகளின் விகிதம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Express each solid’s curved surface area in terms of the common radius r (using h = r and cone slant height l = √(r² + r²) = √2 r), then cancel the common factor πr² and simplify.',
          'விரைவுத் தீர்வு: h = r மற்றும் கூம்பின் சாயுயரம் l = √(r² + r²) = √2 r எனக் கொண்டு, மூன்று திண்மங்களின் வளைபரப்புகளையும் r-இன் வடிவில் எழுதிப் பொதுக்காரணிகளை நீக்கி விகிதம் காண்க.',
          'Common radius = r, h = r ⇒ l = √(r² + r²) = √2 r',
          'h = r \\Rightarrow l = \\sqrt{r^2 + h^2} = \\sqrt{r^2 + r^2} = \\sqrt{2}\\,r'
        ),
        mkStep(
          'Write the ratio of the curved surface areas of the sphere, cylinder, and cone.',
          'கோளம், உருளை மற்றும் கூம்பு ஆகியவற்றின் வளைபரப்புகளின் விகிதத்தை எழுதுக.',
          'CSA ratio = 4πr² : 2πrh : πrl = 4πr² : 2πr(r) : πr(√2 r)',
          '\\begin{aligned} \\text{Required ratio} &= 4\\pi r^2 : 2\\pi r h : \\pi r l \\\\ &= 4\\pi r^2 : 2\\pi r(r) : \\pi r(\\sqrt{2}\\,r) \\\\ &= 4\\pi r^2 : 2\\pi r^2 : \\sqrt{2}\\,\\pi r^2 \\end{aligned}'
        ),
        mkStep(
          'Cancel the common factor πr² and divide every term by √2 to express the ratio in simplest form.',
          'பொதுக்காரணி πr²-ஐ நீக்கி, ஒவ்வொரு உறுப்பையும் √2-ஆல் வகுத்து எளிய விகிதத்தைப் பெறுக.',
          '4 : 2 : √2 = (4/√2) : (2/√2) : 1 = 2√2 : √2 : 1',
          '\\begin{aligned} 4 : 2 : \\sqrt{2} &= \\dfrac{4}{\\sqrt{2}} : \\dfrac{2}{\\sqrt{2}} : \\dfrac{\\sqrt{2}}{\\sqrt{2}} \\\\ &= 2\\sqrt{2} : \\sqrt{2} : 1 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Because 2 = √2 × √2, dividing 4 : 2 : √2 by √2 clears the radical from the last term. Also note that the sphere’s CSA (4πr²) is always twice the cylinder’s CSA (2πr²) when h = r.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 2 = √2 × √2 என்பதால் 4 : 2 : √2-ஐ √2-ஆல் வகுக்க கடைசி உறுப்பு 1 ஆகிறது. h = r ஆக இருக்கும்போது கோளத்தின் புறப்பரப்பு உருளையின் வளைபரப்பைப் போல் இரு மடங்காகும்.',
          '4/√2 = 2√2, 2/√2 = √2, √2/√2 = 1',
          '\\dfrac{4}{\\sqrt{2}} = 2\\sqrt{2}, \\quad \\dfrac{2}{\\sqrt{2}} = \\sqrt{2}, \\quad \\dfrac{\\sqrt{2}}{\\sqrt{2}} = 1'
        )
      ],
      answer: '2√2 : √2 : 1',
      answerTa: '2√2 : √2 : 1',
      answerLatex: '2\\sqrt{2} : \\sqrt{2} : 1',
      difficulty: { level: 'medium', basis: 'Symbolic ratio across three solids requiring slant height derivation and radical simplification.' },
      enP: 279, enPdf: 285, taP: 288, taPdf: 294
    }),

    mkExample({
      num: 13,
      titleEn: 'Curved surface area of a frustum of a cone',
      titleTa: 'கூம்பின் இடைக்கண்டத்தின் வளைபரப்பு',
      qEn: 'The slant height of a frustum of a cone is 5 cm and the radii of its ends are 4 cm and 1 cm. Find its curved surface area.',
      qTa: 'ஒரு கூம்பின் இடைக்கண்டச் சாயுயரம் 5 செ.மீ ஆகும். அதன் இரு ஆரங்கள் 4 செ.மீ மற்றும் 1 செ.மீ எனில், இடைக்கண்டத்தின் வளைபரப்பைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Substitute R = 4 cm, r = 1 cm, l = 5 cm, and π = 22/7 directly into the frustum curved surface area formula π(R + r)l.',
          'விரைவுத் தீர்வு: இடைக்கண்டத்தின் வளைபரப்பு π(R + r)l என்ற சூத்திரத்தில் R = 4 செ.மீ, r = 1 செ.மீ, l = 5 செ.மீ மற்றும் π = 22/7 எனப் பிரதியிடவும்.',
          'R = 4 cm, r = 1 cm, l = 5 cm; CSA = π(R + r)l',
          'R = 4\\text{ cm}, \\quad r = 1\\text{ cm}, \\quad l = 5\\text{ cm}, \\quad \\text{CSA} = \\pi(R + r)l'
        ),
        mkStep(
          'Evaluate the curved surface area as a fraction and convert to two decimal places.',
          'வளைபரப்பைப் பின்ன வடிவிலும், பின்னர் இரண்டு தசம இடங்களுக்குத் திருத்தமாகவும் கணக்கிடுக.',
          'CSA = (22/7) × (4 + 1) × 5 = (22/7) × 25 = 550/7 ≈ 78.57 cm²',
          '\\begin{aligned} \\text{CSA} &= \\dfrac{22}{7} \\times (4 + 1) \\times 5 \\\\ &= \\dfrac{22 \\times 25}{7} = \\dfrac{550}{7} \\approx 78.57\\text{ cm}^2 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice how the frustum CSA formula π(R + r)l generalises both a cone (set r = 0 to get πRl) and a cylinder (set R = r to get 2πrl).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இடைக்கண்டத்தின் வளைபரப்பு π(R + r)l என்பது r = 0 எனில் கூம்பின் வளைபரப்பாகவும் (πRl), R = r எனில் உருளையின் வளைபரப்பாகவும் (2πrl) மாறும் பொதுச்சூத்திரமாகும்.',
          'r = 0 ⇒ πRl (cone); R = r ⇒ 2πrl (cylinder)',
          'r = 0 \\Rightarrow \\pi R l, \\qquad R = r \\Rightarrow 2\\pi r l'
        )
      ],
      answer: '78.57 cm²',
      answerTa: '78.57 ச.செ.மீ',
      answerLatex: '\\dfrac{550}{7}\\text{ cm}^2 \\approx 78.57\\text{ cm}^2',
      difficulty: { level: 'easy', basis: 'Direct substitution into frustum CSA formula.' },
      enP: 281, enPdf: 287, taP: 289, taPdf: 295
    }),

    mkExample({
      num: 14,
      titleEn: 'CSA and TSA of a frustum-shaped metallic bucket',
      titleTa: 'இடைக்கண்ட வடிவ உலோக வாளியின் வளைபரப்பு மற்றும் மொத்தப் புறப்பரப்பு',
      qEn: 'An industrial metallic bucket is in the shape of the frustum of a right circular cone whose top and bottom diameters are 10 m and 4 m and whose height is 4 m. Find the curved and total surface area of the bucket.',
      qTa: 'ஒரு தொழிற்சாலையின் உலோக வாளி, கூம்பின் இடைக்கண்ட வடிவில் உள்ளது. அதன் மேற்புற, அடிப்புற விட்டங்கள் முறையே 10 மீ மற்றும் 4 மீ ஆகும். அதன் உயரம் 4 மீ எனில், இடைக்கண்டத்தின் வளைபரப்பு மற்றும் மொத்தப் புறப்பரப்பைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Convert diameters to radii (R = 5 m, r = 2 m), compute slant height l = √(h² + (R − r)²), find CSA = π(R + r)l, and add only the closed bottom base πr² (since a bucket is open at the top) for TSA.',
          'விரைவுத் தீர்வு: விட்டங்களை ஆரங்களாக மாற்றி (R = 5 மீ, r = 2 மீ), சாயுயரம் l = √(h² + (R − r)²) கண்டு, வளைபரப்பு π(R + r)l மற்றும் திறந்த வாளியின் மொத்தப் புறப்பரப்பு π(R + r)l + πr² காண்க.',
          'R = 5 m, r = 2 m, h = 4 m; l = √(h² + (R − r)²)',
          '\\begin{aligned} R &= \\dfrac{10}{2} = 5\\text{ m}, \\quad r = \\dfrac{4}{2} = 2\\text{ m}, \\quad h = 4\\text{ m} \\\\ l &= \\sqrt{h^2 + (R - r)^2} \\end{aligned}'
        ),
        mkStep(
          'Find the slant height l of the frustum.',
          'இடைக்கண்டத்தின் சாயுயரம் l-ஐக் கணக்கிடுக.',
          'l = √(4² + (5 − 2)²) = √(16 + 9) = √25 = 5 m',
          'l = \\sqrt{4^2 + (5 - 2)^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5\\text{ m}'
        ),
        mkStep(
          'Calculate the curved surface area (CSA) of the bucket.',
          'வாளியின் வளைபரப்பைக் கணக்கிடுக.',
          'CSA = π(R + r)l = (22/7) × (5 + 2) × 5 = (22/7) × 7 × 5 = 110 m²',
          '\\begin{aligned} \\text{CSA} &= \\pi(R + r)l \\\\ &= \\dfrac{22}{7} \\times (5 + 2) \\times 5 = \\dfrac{22}{7} \\times 7 \\times 5 = 110\\text{ m}^2 \\end{aligned}'
        ),
        mkStep(
          'Calculate the total surface area of the open-top bucket by adding the circular bottom base πr² to the CSA.',
          'வாளி மேற்புறம் திறந்திருப்பதால், வளைபரப்புடன் அடிவட்டப் பரப்பு πr²-ஐ மட்டும் கூட்டி மொத்தப் புறப்பரப்பைக் காண்க.',
          'TSA = π(R + r)l + πr² = (22/7)[(5 + 2)×5 + 2²] = (22/7)(35 + 4) = 858/7 ≈ 122.57 m²',
          '\\begin{aligned} \\text{TSA} &= \\pi(R + r)l + \\pi r^2 \\\\ &= \\dfrac{22}{7}\\left[(5 + 2)\\times 5 + 2^2\\right] = \\dfrac{22}{7} \\times 39 \\\\ &= \\dfrac{858}{7} \\approx 122.57\\text{ m}^2 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — A closed solid frustum has TSA = π(R + r)l + πR² + πr², but a practical bucket is open at the wider top, so we include only πr² for the bottom. Always check whether a container is open or closed!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மூடிய இடைக்கண்டத்திற்கு இரு வட்டப் பரப்புகளும் (πR² + πr²) சேரும்; ஆனால் வாளி மேற்புறம் திறந்திருப்பதால் அடிப்பரப்பு πr² மட்டுமே சேர்க்கப்படுகிறது.',
          'Open bucket TSA = CSA + πr² = 110 + 88/7 = 858/7 ≈ 122.57 m²',
          '\\text{Open bucket TSA} = 110 + \\dfrac{88}{7} = \\dfrac{858}{7} \\approx 122.57\\text{ m}^2'
        )
      ],
      answer: 'CSA = 110 m² and TSA = 122.57 m²',
      answerTa: 'வளைபரப்பு = 110 ச.மீ மற்றும் மொத்தப் புறப்பரப்பு = 122.57 ச.மீ',
      answerLatex: '\\text{CSA} = 110\\text{ m}^2, \\quad \\text{TSA} = 122.57\\text{ m}^2',
      difficulty: { level: 'medium', basis: 'Requires converting diameters to radii, computing frustum slant height, and modelling an open-top bucket TSA.' },
      enP: 281, enPdf: 287, taP: 289, taPdf: 295
    }),

    mkExample({
      num: 15,
      titleEn: 'Volume of a cylinder from base area and height',
      titleTa: 'அடிப்பரப்பு மற்றும் உயரத்திலிருந்து உருளையின் கன அளவு',
      qEn: 'Find the volume of a cylinder whose height is 2 m and whose base area is 250 m².',
      qTa: 'உயரம் 2 மீ மற்றும் அடிப்பரப்பு 250 ச.மீ கொண்ட ஓர் உருளையின் கன அளவைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Since the volume of a cylinder is V = πr²h = (base area) × h, multiply the given base area 250 m² directly by the height 2 m.',
          'விரைவுத் தீர்வு: உருளையின் கன அளவு V = πr²h = அடிப்பரப்பு × உயரம் என்பதால், கொடுக்கப்பட்ட அடிப்பரப்பு 250 ச.மீ-ஐ உயரம் 2 மீ-ஆல் நேராகப் பெருக்கவும்.',
          'Base area = πr² = 250 m², h = 2 m; V = (base area) × h',
          '\\text{Base area} = \\pi r^2 = 250\\text{ m}^2, \\quad h = 2\\text{ m}'
        ),
        mkStep(
          'Multiply the base area by the height to obtain the volume.',
          'அடிப்பரப்பையும் உயரத்தையும் பெருக்கி கன அளவைக் காண்க.',
          'V = 250 × 2 = 500 m³',
          'V = \\pi r^2 h = 250 \\times 2 = 500\\text{ m}^3'
        ),
        mkStep(
          'Understand Deeply — Every uniform prism or cylinder has volume equal to (cross-sectional area) × (height). Thinking of volume as stacking congruent circular layers makes this formula immediate and avoids solving for r.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சீரான குறுக்குவெட்டு கொண்ட எந்த உருளை அல்லது பட்டகத்தின் கன அளவும் அடிப்பரப்பு × உயரம் ஆகும்; எனவே ஆரம் r-ஐத் தனியாகக் காணத் தேவையில்லை.',
          'V = (m²) × (m) = m³',
          'V = 250\\text{ m}^2 \\times 2\\text{ m} = 500\\text{ m}^3'
        )
      ],
      answer: '500 m³',
      answerTa: '500 க.மீ',
      answerLatex: '500\\text{ m}^3',
      difficulty: { level: 'easy', basis: 'Direct multiplication of base area and height.' },
      enP: 283, enPdf: 289, taP: 291, taPdf: 297
    }),

    mkExample({
      num: 16,
      titleEn: 'Height of a cylindrical water tank from capacity in litres',
      titleTa: 'கொள்ளளவிலிருந்து உருளை வடிவத் தண்ணீர்த் தொட்டியின் உயரம்',
      qEn: 'The volume of a cylindrical water tank is 1.078 × 10⁶ litres. If the diameter of the tank is 7 m, find its height.',
      qTa: 'ஓர் உருளை வடிவத் தண்ணீர்த் தொட்டியின் கன அளவு 1.078 × 10⁶ லிட்டர் ஆகும். தொட்டியின் விட்டம் 7 மீ எனில், அதன் உயரம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Convert the volume from litres to cubic metres using 1000 litres = 1 m³, take radius r = 7/2 m, and solve πr²h = V for h.',
          'விரைவுத் தீர்வு: 1000 லிட்டர் = 1 க.மீ என்ற தொடர்பைப் பயன்படுத்தி கன அளவை க.மீ-ஆக மாற்றி, r = 7/2 மீ என πr²h = V சமன்பாட்டில் பிரதியிட்டு உயரம் h காண்க.',
          'V = 1.078 × 10⁶ L = 1078 m³; d = 7 m ⇒ r = 7/2 m',
          '\\begin{aligned} V &= 1.078 \\times 10^6\\text{ L} = \\dfrac{1078000}{1000}\\text{ m}^3 = 1078\\text{ m}^3 \\\\ r &= \\dfrac{7}{2}\\text{ m} \\end{aligned}'
        ),
        mkStep(
          'Substitute V = 1078, π = 22/7, and r = 7/2 into the cylinder volume formula V = πr²h.',
          'உருளையின் கன அளவு சூத்திரம் πr²h = V-இல் மதிப்புகளைப் பிரதியிடுக.',
          '(22/7) × (7/2) × (7/2) × h = 1078 ⇒ (77/2) × h = 1078',
          '\\begin{aligned} \\dfrac{22}{7} \\times \\dfrac{7}{2} \\times \\dfrac{7}{2} \\times h &= 1078 \\\\ \\dfrac{77}{2} h &= 1078 \\end{aligned}'
        ),
        mkStep(
          'Solve for the height h of the tank.',
          'உயரம் h-ஐக் காண்க.',
          'h = (1078 × 2) / 77 = 14 × 2 = 28 m',
          'h = \\dfrac{1078 \\times 2}{77} = 14 \\times 2 = 28\\text{ m}'
        ),
        mkStep(
          'Understand Deeply — Always align units before substituting into a mensuration formula: because 1 m³ = 1000 litres, dividing litres by 1000 converts capacity into cubic metres so it matches the radius in metres.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சூத்திரத்தில் பிரதியிடும் முன் அலகுகளை ஒரே மாதிரியாக மாற்ற வேண்டும். 1 க.மீ = 1000 லிட்டர் என்பதால் லிட்டரை 1000-ஆல் வகுத்து க.மீ-ஆக மாற்றினோம்.',
          '1 m³ = 1000 litres; check: (77/2) × 28 = 77 × 14 = 1078 m³',
          '1\\text{ m}^3 = 1000\\text{ L}, \\quad \\dfrac{77}{2} \\times 28 = 1078\\text{ m}^3'
        )
      ],
      answer: '28 m',
      answerTa: '28 மீ',
      answerLatex: 'h = 28\\text{ m}',
      difficulty: { level: 'medium', basis: 'Requires litre-to-m³ unit conversion before solving cylinder volume equation for height.' },
      enP: 283, enPdf: 289, taP: 291, taPdf: 297
    }),
    mkExample({
      num: 17,
      titleEn: 'Volume of iron in a hollow cylinder',
      titleTa: 'உள்ளீடற்ற உருளையில் உள்ள இரும்பின் கன அளவு',
      qEn: 'Find the volume of the iron used to make a hollow cylinder of height 9 cm and whose internal and external radii are 21 cm and 28 cm respectively.',
      qTa: 'ஓர் உள்ளீடற்ற உருளையின் உயரம், உட்புற மற்றும் வெளிப்புற ஆரங்கள் முறையே 9 செ.மீ, 21 செ.மீ மற்றும் 28 செ.மீ ஆகும். உருளையை உருவாக்கத் தேவைப்படும் இரும்பின் கன அளவைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Substitute R = 28 cm, r = 21 cm, and h = 9 cm into the hollow cylinder volume formula V = π(R² − r²)h using π = 22/7.',
          'விரைவுத் தீர்வு: உள்ளீடற்ற உருளையின் கன அளவு V = π(R² − r²)h என்ற சூத்திரத்தில் R = 28 செ.மீ, r = 21 செ.மீ, h = 9 செ.மீ மற்றும் π = 22/7 எனப் பிரதியிடுக.',
          'R = 28 cm, r = 21 cm, h = 9 cm; V = π(R² − r²)h',
          'R = 28\\text{ cm}, \\quad r = 21\\text{ cm}, \\quad h = 9\\text{ cm}, \\quad V = \\pi(R^2 - r^2)h'
        ),
        mkStep(
          'Compute R² − r² (or factor as (R + r)(R − r)) and multiply by πh.',
          'R² − r² மதிப்பைக் கண்டு πh-ஆல் பெருக்குக.',
          'V = (22/7) × (28² − 21²) × 9 = (22/7) × (784 − 441) × 9 = (22/7) × 343 × 9',
          '\\begin{aligned} V &= \\dfrac{22}{7} \\times (28^2 - 21^2) \\times 9 \\\\ &= \\dfrac{22}{7} \\times (784 - 441) \\times 9 \\\\ &= \\dfrac{22}{7} \\times 343 \\times 9 \\end{aligned}'
        ),
        mkStep(
          'Cancel 343/7 = 49 and multiply to obtain the volume of iron.',
          '343/7 = 49 எனச் சுருக்கிப் பெருக்கி இரும்பின் கன அளவைக் காண்க.',
          'V = 22 × 49 × 9 = 9702 cm³',
          'V = 22 \\times 49 \\times 9 = 9702\\text{ cm}^3'
        ),
        mkStep(
          'Understand Deeply — Using the algebraic identity R² − r² = (R + r)(R − r) gives (28 + 21)(28 − 21) = 49 × 7, so the 7 cancels with the denominator of 22/7 instantly without squaring 28 and 21!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — R² − r² = (R + r)(R − r) என்ற முற்றொருமையைப் பயன்படுத்தினால் (28 + 21)(28 − 21) = 49 × 7 எனக் கிடைத்து, 22/7-இன் பகுதி 7 உடனடியாக நீங்கும்.',
          'V = (22/7) × (28 + 21)(28 − 21) × 9 = 22 × 49 × 9 = 9702 cm³',
          'V = \\dfrac{22}{7} \\times (28 + 21)(28 - 21) \\times 9 = 22 \\times 49 \\times 9 = 9702\\text{ cm}^3'
        )
      ],
      answer: '9702 cm³',
      answerTa: '9702 க.செ.மீ',
      answerLatex: '9702\\text{ cm}^3',
      difficulty: { level: 'easy', basis: 'Direct substitution into hollow cylinder volume formula.' },
      enP: 284, enPdf: 290, taP: 292, taPdf: 298
    }),

    mkExample({
      num: 18,
      titleEn: 'Comparing volumes and TSAs of two cylinders',
      titleTa: 'இரு உருளைகளின் கன அளவு மற்றும் மொத்தப் புறப்பரப்பு ஒப்பீடு',
      qEn: 'For cylinder A (diameter 7 cm, height 21 cm) and cylinder B (diameter 21 cm, height 7 cm) shown in Fig. 7.27: (i) find out the cylinder whose volume is greater; (ii) verify whether the cylinder with greater volume has greater total surface area; (iii) find the ratio of the volumes of cylinders A and B.',
      qTa: 'படம் 7.27-ல் உள்ள உருளை A (விட்டம் 7 செ.மீ, உயரம் 21 செ.மீ) மற்றும் உருளை B (விட்டம் 21 செ.மீ, உயரம் 7 செ.மீ) ஆகியவற்றில்: (i) எந்த உருளையின் கன அளவு அதிகமாக இருக்கும்? (ii) அதிகக் கன அளவு கொண்ட உருளையின் மொத்தப் புறப்பரப்பு அதிகமாக இருக்குமா எனச் சோதிக்க; (iii) உருளை A மற்றும் B-ன் கன அளவுகளின் விகிதம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Compute V = πr²h for both cylinders (with r_A = 7/2 cm, h_A = 21 cm and r_B = 21/2 cm, h_B = 7 cm), then compare their TSAs using 2πr(h + r), and finally simplify V_A : V_B.',
          'விரைவுத் தீர்வு: இரு உருளைகளுக்கும் V = πr²h கொண்டு கன அளவுகளைக் கண்டு ஒப்பிட்டு, பின்னர் 2πr(h + r) கொண்டு மொத்தப் புறப்பரப்புகளைச் சரிபார்த்து, இறுதியில் V_A : V_B விகிதம் காண்க.',
          'Cylinder A: r = 7/2 cm, h = 21 cm; Cylinder B: r = 21/2 cm, h = 7 cm',
          '\\begin{aligned} \\text{Cylinder A: } r_A &= \\dfrac{7}{2}\\text{ cm}, \\quad h_A = 21\\text{ cm} \\\\ \\text{Cylinder B: } r_B &= \\dfrac{21}{2}\\text{ cm}, \\quad h_B = 7\\text{ cm} \\end{aligned}'
        ),
        mkStep(
          '(i) Calculate the volumes of cylinders A and B and compare them.',
          '(i) உருளை A மற்றும் உருளை B ஆகியவற்றின் கன அளவுகளைக் கணக்கிட்டு ஒப்பிடுக.',
          'V_A = (22/7) × (7/2)² × 21 = 808.5 cm³; V_B = (22/7) × (21/2)² × 7 = 2425.5 cm³ ⇒ V_B > V_A',
          '\\begin{aligned} V_A &= \\dfrac{22}{7} \\times \\dfrac{7}{2} \\times \\dfrac{7}{2} \\times 21 = 808.5\\text{ cm}^3 \\\\ V_B &= \\dfrac{22}{7} \\times \\dfrac{21}{2} \\times \\dfrac{21}{2} \\times 7 = 2425.5\\text{ cm}^3 \\\\ \\therefore V_B &> V_A \\end{aligned}'
        ),
        mkStep(
          '(ii) Compute the total surface areas of cylinders A and B using TSA = 2πr(h + r) to verify which is greater.',
          '(ii) TSA = 2πr(h + r) சூத்திரத்தின் மூலம் இரு உருளைகளின் மொத்தப் புறப்பரப்புகளைக் கணக்கிட்டுச் சோதிக்க.',
          'TSA_A = 2 × (22/7) × (7/2) × (21 + 3.5) = 22 × 24.5 = 539 cm²; TSA_B = 2 × (22/7) × (21/2) × (7 + 10.5) = 66 × 17.5 = 1155 cm²',
          '\\begin{aligned} \\text{TSA}_A &= 2 \\times \\dfrac{22}{7} \\times \\dfrac{7}{2} \\times (21 + 3.5) = 22 \\times 24.5 = 539\\text{ cm}^2 \\\\ \\text{TSA}_B &= 2 \\times \\dfrac{22}{7} \\times \\dfrac{21}{2} \\times (7 + 10.5) = 66 \\times 17.5 = 1155\\text{ cm}^2 \\end{aligned}'
        ),
        mkStep(
          '(iii) Find the ratio of the volumes of cylinder A to cylinder B.',
          '(iii) உருளை A மற்றும் உருளை B ஆகியவற்றின் கன அளவுகளின் விகிதத்தைக் காண்க.',
          'V_A / V_B = 808.5 / 2425.5 = 1 / 3 ⇒ Ratio = 1 : 3',
          '\\dfrac{V_A}{V_B} = \\dfrac{808.5}{2425.5} = \\dfrac{1}{3} \\Rightarrow V_A : V_B = 1 : 3'
        ),
        mkStep(
          'Understand Deeply — Both cylinders have the exact same curved surface area (2πrh = 462 cm²) because d and h are swapped! Yet cylinder B has 3 times the volume because radius is squared in V = πr²h, and a much larger TSA because its circular bases are 9 times larger.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — விட்டம் மற்றும் உயரம் இடமாற்றப்பட்டதால் இரு உருளைகளின் வளைபரப்பும் 462 ச.செ.மீ எனச் சமமாக உள்ளது; ஆனால் V = πr²h-இல் ஆரம் வர்க்கப்படுத்தப்படுவதால் உருளை B-இன் கன அளவு 3 மடங்காகவும், அடிப்பரப்பு 9 மடங்காகவும் உள்ளது.',
          'V_A / V_B = (r_A² h_A) / (r_B² h_B) = (7/21) = 1/3',
          '\\dfrac{V_A}{V_B} = \\dfrac{r_A^2 h_A}{r_B^2 h_B} = \\dfrac{r_A}{r_B} = \\dfrac{7}{21} = \\dfrac{1}{3}'
        )
      ],
      answer: '(i) Cylinder B has greater volume (2425.5 cm³ > 808.5 cm³); (ii) Yes, Cylinder B has greater TSA (1155 cm² > 539 cm²); (iii) 1 : 3',
      answerTa: '(i) உருளை B-ன் கன அளவு அதிகம் (2425.5 க.செ.மீ > 808.5 க.செ.மீ); (ii) ஆம், உருளை B-ன் மொத்தப் புறப்பரப்பு அதிகம் (1155 ச.செ.மீ > 539 ச.செ.மீ); (iii) 1 : 3',
      answerLatex: '\\text{(i) Cylinder B } (2425.5 > 808.5\\text{ cm}^3), \\quad \\text{(ii) Yes } (1155 > 539\\text{ cm}^2), \\quad \\text{(iii) } 1 : 3',
      difficulty: { level: 'medium', basis: 'Three-part comparative analysis of cylinder volumes, total surface areas, and ratio.' },
      enP: 284, enPdf: 290, taP: 292, taPdf: 298
    }),

    mkExample({
      num: 19,
      titleEn: 'Radius of a right circular cone from its volume',
      titleTa: 'கன அளவிலிருந்து நேர்வட்டக் கூம்பின் ஆரம் காணுதல்',
      qEn: 'The volume of a solid right circular cone is 11088 cm³. If its height is 24 cm, then find the radius of the cone.',
      qTa: 'ஒரு நேர்வட்டக் கூம்பின் கன அளவு 11088 க.செ.மீ ஆகும். கூம்பின் உயரம் 24 செ.மீ எனில், அதன் ஆரம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Set the cone volume formula (1/3)πr²h equal to 11088 cm³, substitute h = 24 cm and π = 22/7, solve for r², and take the positive square root.',
          'விரைவுத் தீர்வு: கூம்பின் கன அளவு (1/3)πr²h = 11088 என்ற சமன்பாட்டில் h = 24 செ.மீ மற்றும் π = 22/7 பிரதியிட்டு r² கண்டு, வர்க்கமூலம் எடுத்து ஆரம் r காண்க.',
          '(1/3)πr²h = 11088, h = 24 cm',
          '\\dfrac{1}{3}\\pi r^2 h = 11088, \\quad h = 24\\text{ cm}'
        ),
        mkStep(
          'Substitute π = 22/7 and h = 24 and simplify the numerical coefficient of r².',
          'π = 22/7 மற்றும் h = 24 எனப் பிரதியிட்டு r²-இன் கெழுவைச் சுருக்குக.',
          '(1/3) × (22/7) × r² × 24 = 11088 ⇒ (176/7) × r² = 11088',
          '\\begin{aligned} \\dfrac{1}{3} \\times \\dfrac{22}{7} \\times r^2 \\times 24 &= 11088 \\\\ \\dfrac{22 \\times 8}{7} r^2 &= 11088 \\end{aligned}'
        ),
        mkStep(
          'Isolate r² and take its square root to find the radius r.',
          'r² மதிப்பைக் கண்டு அதன் வர்க்கமூலம் எடுத்து ஆரம் r-ஐப் பெறுக.',
          'r² = (11088 × 7) / (22 × 8) = 63 × 7 = 441 ⇒ r = √441 = 21 cm',
          '\\begin{aligned} r^2 &= \\dfrac{11088 \\times 7}{22 \\times 8} = 63 \\times 7 = 441 \\\\ r &= \\sqrt{441} = 21\\text{ cm} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Cancelling 24/3 = 8 before multiplying keeps numbers small, and recognising 441 = 21² (since 20² = 400 and units digit 1) gives the exact radius cleanly.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பெருக்குவதற்கு முன் 24/3 = 8 எனச் சுருக்குவதால் கணக்கீடு எளிதாகிறது. 441 = 21² என்பதால் ஆரம் துல்லியமாக 21 செ.மீ எனக் கிடைக்கிறது.',
          'Check: (1/3) × (22/7) × 21² × 24 = 22 × 63 × 8 = 11088 cm³',
          '\\dfrac{1}{3} \\times \\dfrac{22}{7} \\times 21^2 \\times 24 = 11088\\text{ cm}^3'
        )
      ],
      answer: '21 cm',
      answerTa: '21 செ.மீ',
      answerLatex: 'r = 21\\text{ cm}',
      difficulty: { level: 'easy', basis: 'Inverse equation solving for radius from cone volume formula.' },
      enP: 285, enPdf: 291, taP: 293, taPdf: 299
    }),

    mkExample({
      num: 20,
      titleEn: 'Ratio of radii of two cones from volume and height ratios',
      titleTa: 'கன அளவு மற்றும் உயர விகிதங்களிலிருந்து இரு கூம்புகளின் ஆரங்களின் விகிதம்',
      qEn: 'The ratio of the volumes of two cones is 2 : 3. Find the ratio of their radii if the height of the second cone is double the height of the first.',
      qTa: 'இரு கூம்புகளுடைய கன அளவுகளின் விகிதம் 2 : 3 ஆகும். இரண்டாம் கூம்பின் உயரம் முதல் கூம்பின் உயரத்தைப் போல் இரு மடங்கு எனில், அவற்றின் ஆரங்களின் விகிதம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Write V₁/V₂ = [(1/3)πr₁²h₁] / [(1/3)πr₂²h₂] = 2/3, substitute h₂ = 2h₁ so (1/3)π and h₁ cancel, solve for r₁²/r₂², and take the square root.',
          'விரைவுத் தீர்வு: V₁/V₂ = [(1/3)πr₁²h₁] / [(1/3)πr₂²h₂] = 2/3 என எழுதி, h₂ = 2h₁ பிரதியிட்டு r₁²/r₂² கண்டு, வர்க்கமூலம் எடுத்து ஆரங்களின் விகிதம் காண்க.',
          'V₁ : V₂ = 2 : 3, h₂ = 2h₁',
          '\\dfrac{V_1}{V_2} = \\dfrac{2}{3}, \\quad h_2 = 2h_1'
        ),
        mkStep(
          'Form the ratio of the two cone volumes and cancel the common factor (1/3)π.',
          'இரு கூம்புகளின் கன அளவுகளின் விகிதத்தை எழுதி (1/3)π-ஐ நீக்குக.',
          '[(1/3)πr₁²h₁] / [(1/3)πr₂²h₂] = 2/3 ⇒ (r₁² / r₂²) × (h₁ / h₂) = 2/3',
          '\\dfrac{\\frac{1}{3}\\pi r_1^2 h_1}{\\frac{1}{3}\\pi r_2^2 h_2} = \\dfrac{2}{3} \\Rightarrow \\dfrac{r_1^2}{r_2^2} \\times \\dfrac{h_1}{h_2} = \\dfrac{2}{3}'
        ),
        mkStep(
          'Substitute h₂ = 2h₁, simplify for r₁²/r₂², and take the positive square root.',
          'h₂ = 2h₁ எனப் பிரதியிட்டு r₁²/r₂² மதிப்பைக் கண்டு, வர்க்கமூலம் எடுக்கவும்.',
          '(r₁² / r₂²) × (h₁ / 2h₁) = 2/3 ⇒ r₁² / r₂² = 4/3 ⇒ r₁ / r₂ = 2 / √3',
          '\\begin{aligned} \\dfrac{r_1^2}{r_2^2} \\times \\dfrac{h_1}{2h_1} &= \\dfrac{2}{3} \\\\ \\dfrac{r_1^2}{r_2^2} &= \\dfrac{4}{3} \\\\ \\dfrac{r_1}{r_2} &= \\sqrt{\\dfrac{4}{3}} = \\dfrac{2}{\\sqrt{3}} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Even though cone II has a larger volume (3 vs 2), its height is twice as tall, so cone I must actually be wider (r₁/r₂ = 2/√3 ≈ 1.155 > 1) to reach two-thirds of cone II’s volume.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரண்டாம் கூம்பின் கன அளவு அதிகமாக இருந்தாலும் அதன் உயரம் இரு மடங்கு என்பதால், முதல் கூம்பின் ஆரம் இரண்டாம் கூம்பை விடப் பெரியதாக (2/√3 ≈ 1.155 > 1) அமைகிறது.',
          'Check: (r₁/r₂)² × (h₁/h₂) = (4/3) × (1/2) = 2/3',
          '\\left(\\dfrac{2}{\\sqrt{3}}\\right)^2 \\times \\dfrac{1}{2} = \\dfrac{4}{3} \\times \\dfrac{1}{2} = \\dfrac{2}{3}'
        )
      ],
      answer: '2 : √3',
      answerTa: '2 : √3',
      answerLatex: '2 : \\sqrt{3}',
      difficulty: { level: 'medium', basis: 'Symbolic ratio manipulation involving squared radii and an irrational ratio result.' },
      enP: 286, enPdf: 292, taP: 293, taPdf: 299
    }),

    mkExample({
      num: 21,
      titleEn: 'Radius of a carved hemisphere from its volume',
      titleTa: 'செதுக்கப்பட்ட புதிய அரைக்கோளத்தின் ஆரம் காணுதல்',
      qEn: 'The volume of a solid hemisphere is 29106 cm³. Another hemisphere whose volume is two-third of the above is carved out. Find the radius of the new hemisphere.',
      qTa: 'ஒரு திண்ம அரைக்கோளத்தின் கன அளவு 29106 க.செ.மீ. மூன்றில் இரண்டு பங்கு கன அளவுள்ள மற்றோர் அரைக்கோளம் இதிலிருந்து செதுக்கப்படுமானால் புதிய அரைக்கோளத்தின் ஆரம் என்ன?',
      steps: [
        mkStep(
          'Quick Solution Plan: Compute the volume of the new hemisphere as (2/3) × 29106 = 19404 cm³, set it equal to (2/3)πr³, solve for r³, and take the cube root.',
          'விரைவுத் தீர்வு: புதிய அரைக்கோளத்தின் கன அளவு (2/3) × 29106 = 19404 க.செ.மீ எனக் கண்டு, அதை (2/3)πr³-க்குச் சமப்படுத்தி r³ மற்றும் கனமூலம் r காண்க.',
          'V_new = (2/3) × 29106 = 19404 cm³; (2/3)πr³ = 19404',
          'V_{\\text{new}} = \\dfrac{2}{3} \\times 29106 = 19404\\text{ cm}^3'
        ),
        mkStep(
          'Substitute π = 22/7 into the hemisphere volume formula (2/3)πr³ = 19404 and solve for r³.',
          '(2/3)πr³ = 19404 சமன்பாட்டில் π = 22/7 பிரதியிட்டு r³ மதிப்பைக் காண்க.',
          '(2/3) × (22/7) × r³ = 19404 ⇒ r³ = (19404 × 3 × 7) / (2 × 22) = 441 × 21 = 9261',
          '\\begin{aligned} \\dfrac{2}{3} \\times \\dfrac{22}{7} \\times r^3 &= 19404 \\\\ r^3 &= \\dfrac{19404 \\times 3 \\times 7}{2 \\times 22} = 441 \\times 21 = 9261 \\end{aligned}'
        ),
        mkStep(
          'Take the cube root of 9261 to obtain the radius of the new hemisphere.',
          '9261-இன் கனமூலம் எடுத்து புதிய அரைக்கோளத்தின் ஆரத்தைப் பெறுக.',
          'r = ∛9261 = ∛(21³) = 21 cm',
          'r = \\sqrt[3]{9261} = \\sqrt[3]{21^3} = 21\\text{ cm}'
        ),
        mkStep(
          'Understand Deeply — Notice an even faster algebraic shortcut: (2/3)πr³ = (2/3) × 29106 lets you cancel (2/3) on both sides immediately, giving πr³ = 29106 ⇒ r³ = 29106 × 7/22 = 9261 ⇒ r = 21 cm.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (2/3)πr³ = (2/3) × 29106 என்பதில் இருபுறமும் உள்ள 2/3-ஐ உடனடியாக நீக்கினால் πr³ = 29106 எனக் கிடைத்து, r³ = 9261 ⇒ r = 21 செ.மீ என விரைவாகக் காணலாம்.',
          '(2/3)πr³ = (2/3)(29106) ⇒ πr³ = 29106 ⇒ r³ = 9261 = 21³',
          '\\dfrac{2}{3}\\pi r^3 = \\dfrac{2}{3}(29106) \\Rightarrow r^3 = \\dfrac{29106 \\times 7}{22} = 9261 = 21^3'
        )
      ],
      answer: '21 cm',
      answerTa: '21 செ.மீ',
      answerLatex: 'r = 21\\text{ cm}',
      difficulty: { level: 'medium', basis: 'Requires fractional volume scaling and extracting a perfect cube root.' },
      enP: 288, enPdf: 294, taP: 296, taPdf: 302
    }),

    mkExample({
      num: 22,
      titleEn: 'Mass of a hollow brass sphere from density and volume',
      titleTa: 'உள்ளீடற்ற பித்தளைக் கோளத்தின் நிறை காணுதல்',
      qEn: 'Calculate the mass of a hollow brass sphere if the inner diameter is 14 cm and thickness is 1 mm, and whose density is 17.3 g/cm³. (Hint: mass = density × volume)',
      qTa: 'ஓர் உள்ளீடற்ற பித்தளைக் கோளத்தின் உள்விட்டம் 14 செ.மீ, தடிமன் 1 மி.மீ மற்றும் பித்தளையின் அடர்த்தி 17.3 கிராம்/க.செ.மீ எனில், கோளத்தின் நிறையைக் கணக்கிடுக. (குறிப்பு: நிறை = அடர்த்தி × கன அளவு)',
      steps: [
        mkStep(
          'Quick Solution Plan: Convert inner diameter to r = 7 cm and thickness 1 mm = 0.1 cm to get outer radius R = 7.1 cm, find the hollow sphere volume (4/3)π(R³ − r³), and multiply by density 17.3 g/cm³.',
          'விரைவுத் தீர்வு: உள் ஆரம் r = 7 செ.மீ, தடிமன் 1 மி.மீ = 0.1 செ.மீ என்பதால் வெளி ஆரம் R = 7.1 செ.மீ எனக் கண்டு, உள்ளீடற்ற கோளத்தின் கன அளவு (4/3)π(R³ − r³)-ஐ அடர்த்தி 17.3-ஆல் பெருக்குக.',
          'r = 7 cm, thickness = 1 mm = 0.1 cm ⇒ R = 7.1 cm',
          '\\begin{aligned} r &= \\dfrac{14}{2} = 7\\text{ cm}, \\quad w = 1\\text{ mm} = \\dfrac{1}{10}\\text{ cm} = 0.1\\text{ cm} \\\\ R &= 7 + 0.1 = 7.1\\text{ cm} \\end{aligned}'
        ),
        mkStep(
          'Compute the volume of brass in the hollow sphere using V = (4/3)π(R³ − r³) (rounding 7.1³ = 357.911 to 357.91 as in the textbook).',
          'V = (4/3)π(R³ − r³) சூத்திரத்தால் பித்தளையின் கன அளவைக் காண்க (பாடநூலின்படி 7.1³ ≈ 357.91).',
          'V = (4/3) × (22/7) × (7.1³ − 7³) ≈ (88/21) × (357.91 − 343) = (88/21) × 14.91 = 62.48 cm³',
          '\\begin{aligned} V &= \\dfrac{4}{3}\\pi(R^3 - r^3) \\\\ &= \\dfrac{4}{3} \\times \\dfrac{22}{7} \\times (7.1^3 - 7^3) \\\\ &\\approx \\dfrac{88}{21} \\times (357.91 - 343) = \\dfrac{88}{21} \\times 14.91 = 62.48\\text{ cm}^3 \\end{aligned}'
        ),
        mkStep(
          'Multiply the volume by the density of brass (17.3 g/cm³) to find the total mass.',
          'கன அளவை பித்தளையின் அடர்த்தியால் (17.3 கிராம்/க.செ.மீ) பெருக்கி மொத்த நிறையைக் காண்க.',
          'Mass = density × volume = 17.3 × 62.48 = 1080.904 ≈ 1080.90 g',
          '\\text{Mass} = 17.3 \\times 62.48 = 1080.904 \\approx 1080.90\\text{ g}'
        ),
        mkStep(
          'Understand Deeply — Unit consistency is critical here: 1 mm = 0.1 cm (not 1 cm). Notice also why the textbook rounds 7.1³ = 357.911 to 357.91: 14.91 / 21 = 0.71 cleanly, yielding 62.48 cm³ and 1080.90 g (keeping full precision gives 62.484 cm³ and 1080.98 g).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 1 மி.மீ = 0.1 செ.மீ என அலகு மாற்றுவது மிக முக்கியம். பாடநூலில் 7.1³ = 357.911 என்பதை 357.91 என முழுமையாக்குவதால் 14.91/21 = 0.71 என எளிதாக வகுபட்டு 62.48 க.செ.மீ மற்றும் 1080.90 கிராம் கிடைக்கிறது.',
          '14.91 / 21 = 0.71; 88 × 0.71 = 62.48 cm³',
          '\\dfrac{14.91}{21} = 0.71, \\quad 88 \\times 0.71 = 62.48\\text{ cm}^3'
        )
      ],
      answer: '1080.90 g',
      answerTa: '1080.90 கிராம்',
      answerLatex: '1080.90\\text{ g}',
      difficulty: { level: 'difficult', basis: 'Combines mm-to-cm conversion, cubic difference for hollow sphere volume, and density-mass calculation.' },
      enP: 288, enPdf: 294, taP: 296, taPdf: 302
    }),

    mkExample({
      num: 23,
      titleEn: 'Volume of a frustum of a cone',
      titleTa: 'கூம்பின் இடைக்கண்டத்தின் கன அளவு',
      qEn: 'If the radii of the circular ends of a frustum which is 45 cm high are 28 cm and 7 cm, find the volume of the frustum.',
      qTa: '45 செ.மீ உயரமுள்ள ஓர் இடைக்கண்டத்தின் இருபுற ஆரங்கள் முறையே 28 செ.மீ மற்றும் 7 செ.மீ எனில், இடைக்கண்டத்தின் கன அளவைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Substitute R = 28 cm, r = 7 cm, h = 45 cm, and π = 22/7 into the frustum volume formula V = (1/3)πh(R² + Rr + r²).',
          'விரைவுத் தீர்வு: இடைக்கண்டத்தின் கன அளவு V = (1/3)πh(R² + Rr + r²) என்ற சூத்திரத்தில் R = 28 செ.மீ, r = 7 செ.மீ, h = 45 செ.மீ மற்றும் π = 22/7 எனப் பிரதியிடுக.',
          'R = 28 cm, r = 7 cm, h = 45 cm; V = (1/3)πh(R² + Rr + r²)',
          'R = 28\\text{ cm}, \\quad r = 7\\text{ cm}, \\quad h = 45\\text{ cm}, \\quad V = \\dfrac{1}{3}\\pi h(R^2 + Rr + r^2)'
        ),
        mkStep(
          'Evaluate the bracketed expression R² + Rr + r².',
          'அடைப்புக்குறிக்குள் உள்ள R² + Rr + r² மதிப்பைக் கணக்கிடுக.',
          'R² + Rr + r² = 28² + (28 × 7) + 7² = 784 + 196 + 49 = 1029',
          '\\begin{aligned} R^2 + Rr + r^2 &= 28^2 + (28 \\times 7) + 7^2 \\\\ &= 784 + 196 + 49 = 1029 \\end{aligned}'
        ),
        mkStep(
          'Substitute 1029, h = 45, and π = 22/7 into the volume formula and simplify.',
          '1029, h = 45 மற்றும் π = 22/7 ஆகியவற்றைப் பிரதியிட்டுச் சுருக்குக.',
          'V = (1/3) × (22/7) × 45 × 1029 = 22 × 15 × 147 = 48510 cm³',
          '\\begin{aligned} V &= \\dfrac{1}{3} \\times \\dfrac{22}{7} \\times 45 \\times 1029 \\\\ &= 22 \\times 15 \\times 147 = 48510\\text{ cm}^3 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice that 45/3 = 15 and 1029/7 = 147 cancel cleanly because both R = 28 and r = 7 are multiples of 7. Also note that setting r = 0 reduces the formula to (1/3)πR²h (cone) and setting r = R reduces it to πR²h (cylinder).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — R = 28, r = 7 இரண்டும் 7-இன் மடங்குகள் என்பதால் 1029/7 = 147 என மீதியின்றி வகுபடுகிறது. மேலும் r = 0 எனில் கூம்பின் கன அளவும், r = R எனில் உருளையின் கன அளவும் கிடைக்கும்.',
          '45/3 = 15, 1029/7 = 147; 22 × 15 × 147 = 48510 cm³',
          '\\dfrac{45}{3} = 15, \\quad \\dfrac{1029}{7} = 147, \\quad 22 \\times 15 \\times 147 = 48510\\text{ cm}^3'
        )
      ],
      answer: '48510 cm³',
      answerTa: '48510 க.செ.மீ',
      answerLatex: '48510\\text{ cm}^3',
      difficulty: { level: 'easy', basis: 'Direct substitution into frustum volume formula with clean cancellation.' },
      enP: 289, enPdf: 295, taP: 297, taPdf: 303
    }),

    mkExample({
      num: 24,
      titleEn: 'TSA of a toy (cylinder surmounted by a hemisphere)',
      titleTa: 'உருளை மற்றும் அரைக்கோளம் இணைந்த பொம்மையின் மொத்தப் புறப்பரப்பு',
      qEn: 'A toy is in the shape of a cylinder surmounted by a hemisphere. The height of the toy is 25 cm. Find the total surface area of the toy if its common diameter is 12 cm.',
      qTa: 'ஓர் உருளையின் மீது ஓர் அரைக்கோளம் இணைந்தவாறு உள்ள ஒரு பொம்மையின் மொத்த உயரம் 25 செ.மீ ஆகும். அதன் விட்டம் 12 செ.மீ எனில், பொம்மையின் மொத்தப் புறப்பரப்பைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Find the common radius r = 6 cm, subtract r from total height 25 cm to get cylinder height h = 19 cm, and sum the exposed surfaces: cylinder CSA + hemisphere CSA + cylinder base = πr(2h + 3r).',
          'விரைவுத் தீர்வு: பொது ஆரம் r = 6 செ.மீ, உருளையின் உயரம் h = 25 − 6 = 19 செ.மீ எனக் கண்டு, வெளிப்புறப் பரப்புகளின் கூடுதல் 2πrh + 2πr² + πr² = πr(2h + 3r) கணக்கிடுக.',
          'd = 12 cm ⇒ r = 6 cm; h = 25 − 6 = 19 cm',
          '\\begin{aligned} r &= \\dfrac{12}{2} = 6\\text{ cm} \\\\ h &= 25 - 6 = 19\\text{ cm} \\end{aligned}'
        ),
        mkStep(
          'Combine the three exposed surface areas into a single factored expression.',
          'வெளியில் தெரியும் மூன்று பரப்புகளையும் சேர்த்துக் காரணிப்படுத்திய சூத்திரமாக எழுதுக.',
          'TSA = 2πrh + 2πr² + πr² = 2πrh + 3πr² = πr(2h + 3r)',
          '\\begin{aligned} \\text{TSA} &= \\text{CSA}_{\\text{cyl}} + \\text{CSA}_{\\text{hemi}} + \\text{Base}_{\\text{cyl}} \\\\ &= 2\\pi r h + 2\\pi r^2 + \\pi r^2 = \\pi r(2h + 3r) \\end{aligned}'
        ),
        mkStep(
          'Substitute r = 6, h = 19, and π = 22/7 to evaluate the total surface area.',
          'r = 6, h = 19 மற்றும் π = 22/7 பிரதியிட்டு மொத்தப் புறப்பரப்பைக் கணக்கிடுக.',
          'TSA = (22/7) × 6 × (2×19 + 3×6) = (22/7) × 6 × (38 + 18) = (22/7) × 6 × 56 = 22 × 6 × 8 = 1056 cm²',
          '\\begin{aligned} \\text{TSA} &= \\dfrac{22}{7} \\times 6 \\times \\left(2(19) + 3(6)\\right) \\\\ &= \\dfrac{22}{7} \\times 6 \\times (38 + 18) \\\\ &= \\dfrac{22}{7} \\times 6 \\times 56 = 22 \\times 6 \\times 8 = 1056\\text{ cm}^2 \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — The circular face where the hemisphere sits on top of the cylinder is hidden inside the toy, so do NOT add individual TSAs! Only the outer curved cylinder wall, the outer dome, and the bottom base are exposed.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — உருளையும் அரைக்கோளமும் இணையும் வட்டப் பரப்பு உள்ளே மறைந்துவிடுவதால், இரு திண்மங்களின் தனித்தனி மொத்தப் புறப்பரப்புகளைக் கூட்டக் கூடாது; வெளியில் தெரியும் பரப்புகளை மட்டுமே கூட்ட வேண்டும்.',
          'Hidden interface = 2 × πr² omitted; Exposed TSA = 1056 cm²',
          '\\text{TSA} = 2\\pi r h + 3\\pi r^2 = 1056\\text{ cm}^2'
        )
      ],
      answer: '1056 cm²',
      answerTa: '1056 ச.செ.மீ',
      answerLatex: '1056\\text{ cm}^2',
      difficulty: { level: 'medium', basis: 'Combined-solid TSA requiring height decomposition and excluding the hidden joining circle.' },
      enP: 291, enPdf: 297, taP: 299, taPdf: 305
    }),

    mkExample({
      num: 25,
      titleEn: 'Volume of a jewel box (cuboid surmounted by a half-cylinder)',
      titleTa: 'கனச்செவ்வகம் மற்றும் அரை உருளை இணைந்த நகைப்பெட்டியின் கன அளவு',
      qEn: 'A jewel box (Fig. 7.39) is in the shape of a cuboid of dimensions 30 cm × 15 cm × 10 cm surmounted by a half part of a cylinder along its length. Find the volume of the box.',
      qTa: 'ஒரு கனச்செவ்வகத்தின் மீது அரை உருளை உள்ளவாறு ஒரு நகைப்பெட்டி (படம் 7.39) உள்ளது. கனச்செவ்வகத்தின் பரிமாணங்கள் 30 செ.மீ × 15 செ.மீ × 10 செ.மீ எனில், நகைப்பெட்டியின் கன அளவு காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Add the volume of the cuboid (l × b × h₁) and half the volume of the cylinder ((1/2)πr²h₂), where the cylinder’s diameter equals the cuboid’s breadth 15 cm (so r = 15/2 cm) and its length equals 30 cm.',
          'விரைவுத் தீர்வு: கனச்செவ்வகத்தின் கன அளவு (l × b × h₁) மற்றும் அரை உருளையின் கன அளவு (1/2)πr²h₂ ஆகியவற்றைக் கூட்டுக; உருளையின் விட்டம் 15 செ.மீ (ஆரம் r = 15/2 செ.மீ) மற்றும் நீளம் 30 செ.மீ ஆகும்.',
          'Cuboid: l = 30, b = 15, h₁ = 10 cm; Half-cylinder: r = 15/2 cm, h₂ = 30 cm',
          '\\begin{aligned} \\text{Cuboid: } l &= 30\\text{ cm}, \\; b = 15\\text{ cm}, \\; h_1 = 10\\text{ cm} \\\\ \\text{Half-cylinder: } r &= \\dfrac{15}{2}\\text{ cm}, \\; h_2 = 30\\text{ cm} \\end{aligned}'
        ),
        mkStep(
          'Calculate the volume of the cuboidal lower part.',
          'கீழ்ப்பகுதியில் உள்ள கனச்செவ்வகத்தின் கன அளவைக் காண்க.',
          'V_cuboid = l × b × h₁ = 30 × 15 × 10 = 4500 cm³',
          'V_{\\text{cuboid}} = 30 \\times 15 \\times 10 = 4500\\text{ cm}^3'
        ),
        mkStep(
          'Calculate the volume of the half-cylindrical top.',
          'மேற்பகுதியில் உள்ள அரை உருளையின் கன அளவைக் காண்க.',
          'V_half-cyl = (1/2) × (22/7) × (15/2) × (15/2) × 30 = 37125/14 ≈ 2651.79 cm³',
          '\\begin{aligned} V_{\\text{half-cyl}} &= \\dfrac{1}{2} \\times \\dfrac{22}{7} \\times \\dfrac{15}{2} \\times \\dfrac{15}{2} \\times 30 \\\\ &= \\dfrac{11 \\times 225 \\times 15}{14} = \\dfrac{37125}{14} \\approx 2651.79\\text{ cm}^3 \\end{aligned}'
        ),
        mkStep(
          'Add both volumes to obtain the total volume of the jewel box.',
          'இரு கன அளவுகளையும் கூட்டி நகைப்பெட்டியின் மொத்தக் கன அளவைப் பெறுக.',
          'V_box = 4500 + 2651.79 = 7151.79 cm³',
          'V_{\\text{box}} = 4500 + 2651.79 = 7151.79\\text{ cm}^3'
        ),
        mkStep(
          'Understand Deeply — Unlike surface area (where hidden shared faces must be subtracted), volumes of non-overlapping combined solids simply add directly. Check which edge of the cuboid forms the diameter (15 cm) and which forms the cylinder length (30 cm) from the figure.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — புறப்பரப்பைப் போல் அல்லாமல், ஒன்றின் மீது ஒன்று பொருந்தாத இணைந்த திண்மங்களின் கன அளவுகளை நேரடியாகக் கூட்டலாம். படத்தில் அகலம் 15 செ.மீ விட்டமாகவும், நீளம் 30 செ.மீ உருளையின் உயரமாகவும் அமைந்துள்ளது.',
          'V_total = V_cuboid + (1/2)V_cylinder = 7151.79 cm³',
          'V_{\\text{total}} = l b h_1 + \\dfrac{1}{2}\\pi r^2 h_2 \\approx 7151.79\\text{ cm}^3'
        )
      ],
      answer: '7151.79 cm³',
      answerTa: '7151.79 க.செ.மீ',
      answerLatex: '7151.79\\text{ cm}^3',
      difficulty: { level: 'medium', basis: 'Combined cuboid and half-cylinder volume requiring correct identification of diameter and length.' },
      enP: 291, enPdf: 297, taP: 300, taPdf: 306
    }),

    mkExample({
      num: 26,
      titleEn: 'Height of conical top of a cylindrical tent from air volume',
      titleTa: 'காற்றின் கன அளவிலிருந்து கூடாரத்தின் கூம்புப் பகுதியின் உயரம்',
      qEn: 'Arul has to make arrangements for the accommodation of 150 persons for his family function. For this purpose, he plans to build a tent which is in the shape of a cylinder surmounted by a cone. Each person occupies 4 sq. m of space on the ground and 40 cu. metres of air to breathe. What should be the height of the conical part of the tent if the height of the cylindrical part is 8 m?',
      qTa: 'அருள் தனது குடும்ப விழாவிற்கு 150 நபர்கள் தங்குவதற்கு ஒரு கூடாரம் அமைக்கிறார். கூடாரத்தின் அடிப்பகுதி உருளை வடிவிலும் மேற்பகுதி கூம்பு வடிவிலும் உள்ளது. ஒருவர் தங்குவதற்கு 4 ச.மீ அடிப்பகுதி பரப்பும் 40 க.மீ காற்றும் தேவைப்படுகிறது. கூடாரத்தில் உருளையின் உயரம் 8 மீ எனில், கூம்பின் உயரம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Find total floor area πr² = 150 × 4 = 600 m² and total air volume = 150 × 40 = 6000 m³, factor the tent volume as πr²(h₁ + h₂/3) = 6000, substitute πr² = 600 and h₁ = 8, and solve for h₂.',
          'விரைவுத் தீர்வு: மொத்த அடிப்பரப்பு πr² = 150 × 4 = 600 ச.மீ, மொத்தக் காற்றின் கன அளவு 150 × 40 = 6000 க.மீ எனக் கண்டு, πr²(h₁ + h₂/3) = 6000 சமன்பாட்டில் πr² = 600 மற்றும் h₁ = 8 பிரதியிட்டு h₂ காண்க.',
          'Base area πr² = 150 × 4 = 600 m²; Total volume = 150 × 40 = 6000 m³',
          '\\begin{aligned} \\pi r^2 &= 150 \\times 4 = 600\\text{ m}^2 \\quad \\cdots (1) \\\\ V_{\\text{total}} &= 150 \\times 40 = 6000\\text{ m}^3 \\end{aligned}'
        ),
        mkStep(
          'Express the total volume of the tent (cylinder + cone) and factor out the common base area πr².',
          'கூடாரத்தின் மொத்தக் கன அளவை (உருளை + கூம்பு) எழுதி, பொது அடிப்பரப்பு πr²-ஐக் காரணிப்படுத்துக.',
          'πr²h₁ + (1/3)πr²h₂ = 6000 ⇒ πr²(h₁ + h₂/3) = 6000',
          '\\pi r^2 h_1 + \\dfrac{1}{3}\\pi r^2 h_2 = 6000 \\Rightarrow \\pi r^2\\left(h_1 + \\dfrac{1}{3}h_2\\right) = 6000'
        ),
        mkStep(
          'Substitute πr² = 600 and h₁ = 8 m, then solve the linear equation for h₂.',
          'πr² = 600 மற்றும் h₁ = 8 மீ எனப் பிரதியிட்டு h₂-ஐக் காண்க.',
          '600(8 + h₂/3) = 6000 ⇒ 8 + h₂/3 = 10 ⇒ h₂/3 = 2 ⇒ h₂ = 6 m',
          '\\begin{aligned} 600\\left(8 + \\dfrac{1}{3}h_2\\right) &= 6000 \\\\ 8 + \\dfrac{1}{3}h_2 &= \\dfrac{6000}{600} = 10 \\\\ \\dfrac{1}{3}h_2 &= 10 - 8 = 2 \\\\ h_2 &= 6\\text{ m} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — We never needed to calculate r or use π = 22/7! Treating πr² as a single block (600 m²) turns a messy radical problem into a 3-line mental calculation: average height = 6000/600 = 10 m, so the cone contributes 2 m of average height, hence h₂ = 3 × 2 = 6 m.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஆரம் r-ஐயோ π = 22/7 மதிப்பையோ பயன்படுத்த வேண்டியதில்லை! πr² = 600 ச.மீ என்பதை ஒரே தொகுதியாகப் பிரதியிடுவதால் கணக்கு மிக எளிதாகிறது.',
          'Average height = V / Base area = 6000 / 600 = 10 m = 8 + h₂/3 ⇒ h₂ = 6 m',
          '\\dfrac{V}{\\pi r^2} = \\dfrac{6000}{600} = 10 = 8 + \\dfrac{h_2}{3} \\Rightarrow h_2 = 6\\text{ m}'
        )
      ],
      answer: '6 m',
      answerTa: '6 மீ',
      answerLatex: 'h_2 = 6\\text{ m}',
      difficulty: { level: 'medium', basis: 'Word problem combining ground-area and air-volume constraints for a composite cylinder-cone solid.' },
      enP: 292, enPdf: 298, taP: 300, taPdf: 306
    }),

    mkExample({
      num: 27,
      titleEn: 'Outer surface area of a funnel (frustum attached to cylinder)',
      titleTa: 'இடைக்கண்டம் மற்றும் உருளை இணைந்த புனலின் வெளிப்புறப் பரப்பு',
      qEn: 'A funnel consists of a frustum of a cone attached to a cylindrical portion 12 cm long attached at the bottom. If the total height is 20 cm, diameter of the cylindrical portion is 12 cm and the diameter of the top of the funnel is 24 cm, find the outer surface area of the funnel.',
      qTa: 'ஓர் உருளையின் மீது ஓர் இடைக்கண்டம் இணைந்தவாறு அமைந்த ஒரு புனலின் (funnel) மொத்த உயரம் 20 செ.மீ. உருளையின் உயரம் 12 செ.மீ மற்றும் விட்டம் 12 செ.மீ ஆகும். இடைக்கண்டத்தின் மேற்புற விட்டம் 24 செ.மீ எனில், புனலின் வெளிப்புறப் பரப்பைக் கணக்கிடுக.',
      steps: [
        mkStep(
          'Quick Solution Plan: Extract radii R = 12 cm, r = 6 cm, cylinder height h₂ = 12 cm, and frustum height h₁ = 20 − 12 = 8 cm; find slant height l = √((R − r)² + h₁²), then add the cylinder CSA and frustum CSA.',
          'விரைவுத் தீர்வு: R = 12 செ.மீ, r = 6 செ.மீ, உருளை உயரம் h₂ = 12 செ.மீ, இடைக்கண்ட உயரம் h₁ = 20 − 12 = 8 செ.மீ எனக் கண்டு, சாயுயரம் l கணக்கிட்டு இரு வளைபரப்புகளையும் கூட்டுக.',
          'R = 12 cm, r = 6 cm, h₂ = 12 cm, h₁ = 20 − 12 = 8 cm',
          '\\begin{aligned} R &= \\dfrac{24}{2} = 12\\text{ cm}, \\quad r = \\dfrac{12}{2} = 6\\text{ cm} \\\\ h_2 &= 12\\text{ cm}, \\quad h_1 = 20 - 12 = 8\\text{ cm} \\end{aligned}'
        ),
        mkStep(
          'Compute the slant height l of the frustum part.',
          'இடைக்கண்டப் பகுதியின் சாயுயரம் l-ஐக் காண்க.',
          'l = √((R − r)² + h₁²) = √((12 − 6)² + 8²) = √(36 + 64) = √100 = 10 cm',
          'l = \\sqrt{(R - r)^2 + h_1^2} = \\sqrt{(12 - 6)^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}'
        ),
        mkStep(
          'Add the curved surface areas of the cylindrical portion and the frustum portion.',
          'உருளைப் பகுதியின் வளைபரப்பையும் இடைக்கண்டப் பகுதியின் வளைபரப்பையும் கூட்டுக.',
          'Outer surface area = 2πrh₂ + π(R + r)l = π[2(6)(12) + (12 + 6)(10)] = π(144 + 180) = 324π',
          '\\begin{aligned} \\text{Outer surface area} &= 2\\pi r h_2 + \\pi(R + r)l \\\\ &= \\pi\\left[2(6)(12) + (12 + 6)(10)\\right] \\\\ &= \\pi(144 + 180) = 324\\pi \\end{aligned}'
        ),
        mkStep(
          'Substitute π = 22/7 to compute the numerical value.',
          'π = 22/7 எனப் பிரதியிட்டு எண் மதிப்பைக் கணக்கிடுக.',
          'Outer surface area = (22/7) × 324 = 7128/7 ≈ 1018.28 cm²',
          '\\text{Outer surface area} = \\dfrac{22}{7} \\times 324 = \\dfrac{7128}{7} \\approx 1018.28\\text{ cm}^2'
        ),
        mkStep(
          'Understand Deeply — A funnel is open at both the wide top and the narrow bottom spout, so neither circular end is included in the outer surface area. Note also that 7128/7 = 1018.2857…, which the textbook records as 1018.28 cm² (truncated to two decimal places).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — புனலின் மேல் மற்றும் கீழ் இரு முனைகளும் திறந்திருப்பதால் வட்டப் பரப்புகள் சேர்க்கப்படாது; இரு வளைபரப்புகளின் கூடுதல் மட்டுமே வெளிப்புறப் பரப்பாகும். (7128/7 = 1018.2857…, பாடநூலில் 1018.28 ச.செ.மீ எனக் கொடுக்கப்பட்டுள்ளது.)',
          'Open ends excluded; 7128 / 7 = 1018.2857... (textbook: 1018.28 cm²)',
          '\\dfrac{7128}{7} = 1018.2857\\ldots \\text{ cm}^2 \\; (\\text{textbook: } 1018.28\\text{ cm}^2)'
        )
      ],
      answer: '1018.28 cm²',
      answerTa: '1018.28 ச.செ.மீ',
      answerLatex: '\\dfrac{7128}{7}\\text{ cm}^2 \\approx 1018.28\\text{ cm}^2',
      difficulty: { level: 'difficult', basis: 'Composite frustum-and-cylinder outer surface area requiring height split and slant height calculation.' },
      enP: 292, enPdf: 298, taP: 301, taPdf: 307
    }),

    mkExample({
      num: 28,
      titleEn: 'Surface area of a cube with a hemispherical depression',
      titleTa: 'அரைக்கோளக் குழிவு வெட்டப்பட்ட கனச்சதுரத்தின் புறப்பரப்பு',
      qEn: 'A hemispherical section is cut out from one face of a cubical block (Fig. 7.42) such that the diameter l of the hemisphere is equal to the side length of the cube. Determine the surface area of the remaining solid.',
      qTa: 'கனச்சதுரத்தின் ஒரு பகுதியில் l அலகுகள் விட்டமுள்ள (கனச்சதுரத்தின் பக்க அளவிற்குச் சமமான) ஓர் அரைக்கோளம் (படத்தில் உள்ளதுபோல) வெட்டப்பட்டால், மீதமுள்ள திண்மத்தின் புறப்பரப்பைக் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Start with the cube’s TSA (6l²), add the newly exposed inner hemispherical dome (+2πr²), and subtract the circular hole removed from the top face (−πr²), where r = l/2.',
          'விரைவுத் தீர்வு: கனச்சதுரத்தின் மொத்தப் புறப்பரப்பு 6l² உடன் உள்ளே உருவாகும் அரைக்கோள வளைபரப்பை (+2πr²) கூட்டி, மேற்பரப்பில் நீக்கப்பட்ட வட்டப் பரப்பை (−πr²) கழிக்கவும்; இங்கு r = l/2.',
          'Cube edge = l, hemisphere diameter = l ⇒ r = l/2',
          '\\text{Edge} = l, \\quad r = \\dfrac{l}{2}'
        ),
        mkStep(
          'Write the surface area of the remaining solid and simplify the πr² terms.',
          'மீதமுள்ள திண்மத்தின் மொத்தப் புறப்பரப்பை எழுதி πr² உறுப்புகளைச் சுருக்குக.',
          'TSA = 6l² + 2πr² − πr² = 6l² + πr²',
          '\\begin{aligned} \\text{TSA} &= \\text{TSA}_{\\text{cube}} + \\text{CSA}_{\\text{hemi}} - \\text{Base}_{\\text{hemi}} \\\\ &= 6l^2 + 2\\pi r^2 - \\pi r^2 = 6l^2 + \\pi r^2 \\end{aligned}'
        ),
        mkStep(
          'Substitute r = l/2 and factor out (1/4)l² to obtain the standard form.',
          'r = l/2 எனப் பிரதியிட்டு (1/4)l²-ஐப் பொதுவாக வெளியில் எடுத்துச் சுருக்குக.',
          'TSA = 6l² + π(l/2)² = 6l² + (πl²)/4 = (1/4)(24 + π)l² sq. units',
          '\\begin{aligned} \\text{TSA} &= 6l^2 + \\pi\\left(\\dfrac{l}{2}\\right)^2 = 6l^2 + \\dfrac{\\pi l^2}{4} \\\\ &= \\dfrac{1}{4}(24 + \\pi)l^2\\text{ sq. units} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Notice that whether the hemisphere is scooped INTO the cube or placed ON TOP of the cube, the resulting total surface area is identically 6l² + πr² = (1/4)(24 + π)l²! In both cases, one flat circle πr² is lost and one dome 2πr² is gained, giving a net gain of +πr².',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — அரைக்கோளத்தை உள்ளே வெட்டி எடுத்தாலும் அல்லது மேலே பொருத்தினாலும், ஒரு வட்டப் பரப்பு (πr²) குறைந்து அரைக்கோள வளைபரப்பு (2πr²) சேர்வதால் இரு நிலைகளிலும் மொத்தப் புறப்பரப்பு 6l² + πr² = (1/4)(24 + π)l² என ஒன்றாகவே இருக்கும்.',
          'Net change = +2πr² − πr² = +πr² = +(π/4)l²',
          '+2\\pi r^2 - \\pi r^2 = +\\pi r^2 = +\\dfrac{\\pi}{4}l^2'
        )
      ],
      answer: '(1/4)(24 + π)l² sq. units',
      answerTa: '(1/4)(24 + π)l² ச. அலகுகள்',
      answerLatex: '\\dfrac{1}{4}(24 + \\pi)l^2\\text{ sq. units}',
      difficulty: { level: 'difficult', basis: 'Symbolic composite-solid surface area requiring careful face accounting and algebraic factoring.' },
      enP: 293, enPdf: 299, taP: 301, taPdf: 307
    }),

    mkExample({
      num: 29,
      titleEn: 'Number of small spheres recast from a large metallic sphere',
      titleTa: 'பெரிய கோளத்தை உருக்கிச் செய்யப்படும் சிறு கோளங்களின் எண்ணிக்கை',
      qEn: 'A metallic sphere of radius 16 cm is melted and recast into small spheres each of radius 2 cm. How many small spheres can be obtained?',
      qTa: '16 செ.மீ ஆரமுள்ள ஓர் உலோகப் பந்து, உருக்கப்பட்டு 2 செ.மீ ஆரமுள்ள சிறு பந்துகளாக்கப்பட்டால், எத்தனை பந்துகள் கிடைக்கும்?',
      steps: [
        mkStep(
          'Quick Solution Plan: Melting and recasting conserves total volume. Equate n × (4/3)πr³ to (4/3)πR³, cancel (4/3)π, and compute n = (R/r)³ = (16/2)³.',
          'விரைவுத் தீர்வு: உருக்கி வார்க்கும்போது மொத்தக் கன அளவு மாறாது. n × (4/3)πr³ = (4/3)πR³ என்பதிலிருந்து (4/3)π-ஐ நீக்கி n = (16/2)³ காண்க.',
          'R = 16 cm, r = 2 cm; n × (4/3)πr³ = (4/3)πR³',
          'R = 16\\text{ cm}, \\quad r = 2\\text{ cm}, \\quad n \\times \\dfrac{4}{3}\\pi r^3 = \\dfrac{4}{3}\\pi R^3'
        ),
        mkStep(
          'Cancel (4/3)π from both sides and substitute R = 16 and r = 2.',
          'இருபுறமும் உள்ள (4/3)π-ஐ நீக்கி R = 16, r = 2 எனப் பிரதியிடுக.',
          'n × 2³ = 16³ ⇒ 8n = 4096',
          '\\begin{aligned} n \\times \\dfrac{4}{3}\\pi(2^3) &= \\dfrac{4}{3}\\pi(16^3) \\\\ 8n &= 4096 \\end{aligned}'
        ),
        mkStep(
          'Divide 4096 by 8 (or simplify (16/2)³ = 8³) to find the number of small spheres.',
          '4096-ஐ 8-ஆல் வகுத்து (அல்லது (16/2)³ = 8³ எனச் சுருக்கி) சிறு பந்துகளின் எண்ணிக்கையைக் காண்க.',
          'n = 4096 / 8 = 512',
          'n = \\dfrac{4096}{8} = \\left(\\dfrac{16}{2}\\right)^3 = 8^3 = 512'
        ),
        mkStep(
          'Understand Deeply — Notice why the radius ratio 8 produces 8³ = 512 spheres (not 8!): volume grows as the cube of linear size, so dividing the radius by 8 splits the volume into 512 equal pieces.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஆரம் 8 மடங்கு குறையும்போது கன அளவு 8³ = 512 மடங்கு குறைவதால், ஒரு பெரிய கோளத்திலிருந்து 512 சிறு கோளங்கள் கிடைக்கும்.',
          'n = (R/r)³ = 8³ = 512',
          'n = \\left(\\dfrac{R}{r}\\right)^3 = 8^3 = 512'
        )
      ],
      answer: '512 small spheres',
      answerTa: '512 சிறு பந்துகள்',
      answerLatex: 'n = 512',
      difficulty: { level: 'easy', basis: 'Direct volume conservation between spheres of known radii.' },
      enP: 295, enPdf: 301, taP: 303, taPdf: 309
    }),

    mkExample({
      num: 30,
      titleEn: 'Height of a clay cylinder reshaped from a cone of same radius',
      titleTa: 'களிமண் கூம்பை அதே ஆரமுள்ள உருளையாக மாற்றும்போது உயரம்',
      qEn: 'A cone of height 24 cm is made up of modeling clay. A child reshapes it in the form of a cylinder of the same radius as the cone. Find the height of the cylinder.',
      qTa: 'களிமண் கொண்டு செய்யப்பட்ட 24 செ.மீ உயரமுள்ள ஒரு கூம்பை ஒரு குழந்தை அதே ஆரமுள்ள ஓர் உருளையாக மாற்றுகிறது எனில், உருளையின் உயரம் காண்க.',
      steps: [
        mkStep(
          'Quick Solution Plan: Reshaping clay preserves volume. Equate cylinder volume πr²h₂ to cone volume (1/3)πr²h₁, cancel πr², and find h₂ = h₁/3 = 24/3.',
          'விரைவுத் தீர்வு: களிமண்ணை மறுவடிவமைக்கும்போது கன அளவு மாறாது. உருளையின் கன அளவு πr²h₂ = கூம்பின் கன அளவு (1/3)πr²h₁ என்பதில் πr²-ஐ நீக்கி h₂ = 24/3 காண்க.',
          'h₁ = 24 cm, same radius r; πr²h₂ = (1/3)πr²h₁',
          'h_1 = 24\\text{ cm}, \\quad \\pi r^2 h_2 = \\dfrac{1}{3}\\pi r^2 h_1'
        ),
        mkStep(
          'Cancel the common factor πr² from both sides and substitute h₁ = 24 cm.',
          'இருபுறமும் உள்ள பொதுக்காரணி πr²-ஐ நீக்கி h₁ = 24 செ.மீ பிரதியிடுக.',
          'h₂ = (1/3) × h₁ = (1/3) × 24 = 8 cm',
          '\\begin{aligned} h_2 &= \\dfrac{1}{3} h_1 \\\\ &= \\dfrac{1}{3} \\times 24 = 8\\text{ cm} \\end{aligned}'
        ),
        mkStep(
          'Understand Deeply — Because the cylinder and cone share the same radius r, the result h₂ = h₁/3 holds for ANY positive radius r—no radius value is needed! A cone always has one-third the volume of a cylinder with the same base and height.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கூம்பும் உருளையும் ஒரே ஆரம் r கொண்டிருப்பதால், ஆரத்தின் மதிப்பு எதுவாக இருந்தாலும் πr² நீங்கி h₂ = h₁/3 = 8 செ.மீ எனக் கிடைக்கும். (சம ஆரமும் உயரமும் கொண்ட கூம்பின் கன அளவு உருளையின் கன அளவில் மூன்றில் ஒரு பங்காகும்.)',
          'V_cone = (1/3) V_cylinder (same r, h) ⇒ h₂ = h₁/3 = 8 cm',
          '\\pi r^2 h_2 = \\dfrac{1}{3}\\pi r^2 h_1 \\Rightarrow h_2 = \\dfrac{h_1}{3} = 8\\text{ cm}'
        )
      ],
      answer: '8 cm',
      answerTa: '8 செ.மீ',
      answerLatex: 'h_2 = 8\\text{ cm}',
      difficulty: { level: 'easy', basis: 'Direct volume conservation between a cone and a cylinder of equal radius.' },
      enP: 295, enPdf: 301, taP: 303, taPdf: 309
    }),

    mkExample({
      num: 31,
      titleEn: 'Number of ice-cream cones needed to empty a cylindrical container',
      titleTa: 'உருளை வடிவப் பாத்திரத்தின் பனிக்கூழை நிரப்பத் தேவையான கூம்புகளின் எண்ணிக்கை',
      qEn: 'A right circular cylindrical container of base radius 6 cm and height 15 cm is full of ice cream. The ice cream is to be filled in cones of height 9 cm and base radius 3 cm, having a hemispherical cap. Find the number of cones needed to empty the container.',
      qTa: '6 செ.மீ ஆரம் மற்றும் 15 செ.மீ உயரம் கொண்ட ஓர் உருளை வடிவப் பாத்திரம் முழுவதுமாகப் பனிக்கூழ் (Ice-cream) உள்ளது. அந்தப் பனிக்கூழானது, கூம்பு மற்றும் அரைக்கோளம் இணைந்த வடிவத்தில் நிரப்பப்படுகிறது. கூம்பின் உயரம் 9 செ.மீ மற்றும் ஆரம் 3 செ.மீ எனில், பாத்திரத்தில் உள்ள பனிக்கூழை நிரப்ப எத்தனைக் கூம்புகள் தேவை?',
      steps: [
        mkStep(
          'Quick Solution Plan: Leave π unexpanded! Express the cylindrical container’s volume as πr²h = 540π cm³, express one filled ice-cream cone (cone + hemispherical cap) as (1/3)πr₁²h₁ + (2/3)πr₁³ = 45π cm³, and divide to cancel π.',
          'விரைவுத் தீர்வு: π-ஐப் பிரதியிடாமல் வைத்திருங்கள்! உருளையின் கன அளவு πr²h = 540π க.செ.மீ மற்றும் ஒரு பனிக்கூழ்க் கூம்பின் கன அளவு (கூம்பு + அரைக்கோளம்) = 45π க.செ.மீ எனக் கண்டு வகுத்து எண்ணிக்கை காண்க.',
          'Cylinder: r = 6 cm, h = 15 cm; Cone + hemisphere: r₁ = 3 cm, h₁ = 9 cm',
          '\\begin{aligned} \\text{Cylinder: } r &= 6\\text{ cm}, \\quad h = 15\\text{ cm} \\\\ \\text{Ice-cream cone: } r_1 &= 3\\text{ cm}, \\quad h_1 = 9\\text{ cm} \\end{aligned}'
        ),
        mkStep(
          'Find the volume of ice cream in the cylindrical container (in terms of π).',
          'உருளை வடிவப் பாத்திரத்தில் உள்ள பனிக்கூழின் கன அளவை π-இன் வடிவில் காண்க.',
          'V_cylinder = πr²h = π × 6² × 15 = 540π cm³',
          'V_{\\text{cyl}} = \\pi r^2 h = \\pi \\times 6^2 \\times 15 = 540\\pi\\text{ cm}^3'
        ),
        mkStep(
          'Find the volume of one ice-cream cone (conical part + hemispherical cap).',
          'ஒரு பனிக்கூழ்க் கூம்பின் கன அளவை (கூம்பு + அரைக்கோள மூடி) கணக்கிடுக.',
          'V_cone+hemi = (1/3)πr₁²h₁ + (2/3)πr₁³ = (1/3)π(3²)(9) + (2/3)π(3³) = 27π + 18π = 45π cm³',
          '\\begin{aligned} V_{\\text{one cone}} &= \\dfrac{1}{3}\\pi r_1^2 h_1 + \\dfrac{2}{3}\\pi r_1^3 \\\\ &= \\dfrac{1}{3}\\pi(3^2)(9) + \\dfrac{2}{3}\\pi(3^3) \\\\ &= 27\\pi + 18\\pi = 45\\pi\\text{ cm}^3 \\end{aligned}'
        ),
        mkStep(
          'Divide the container volume by the volume of one ice-cream cone to find the required number of cones.',
          'உருளையின் கன அளவை ஒரு பனிக்கூழ்க் கூம்பின் கன அளவால் வகுத்துத் தேவையான கூம்புகளின் எண்ணிக்கையைக் காண்க.',
          'Number of cones = 540π / 45π = 12',
          '\\text{Number of cones} = \\dfrac{V_{\\text{cyl}}}{V_{\\text{one cone}}} = \\dfrac{540\\pi}{45\\pi} = 12'
        ),
        mkStep(
          'Understand Deeply — Keeping π symbolic until the final division completely avoids messy fractions with 22/7! Also check the composite structure: the hemisphere sits on top of the cone, sharing the exact same radius r₁ = 3 cm.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இறுதி வகுத்தல் வரை π-ஐ அப்படியே வைத்திருப்பதால் 22/7 கொண்டு பெருக்கி வகுக்கும் தேவையற்ற கணக்கீடுகள் தவிர்க்கப்பட்டு 540π / 45π = 12 எனத் துல்லியமாகக் கிடைக்கிறது.',
          'Check: 12 × 45π = 540π = V_cylinder',
          '12 \\times 45\\pi = 540\\pi = V_{\\text{cyl}}'
        )
      ],
      answer: '12 ice cream cones',
      answerTa: '12 பனிக்கூழ்க் கூம்புகள்',
      answerLatex: '12\\text{ cones}',
      difficulty: { level: 'medium', basis: 'Volume conservation dividing a cylindrical container into composite cone-plus-hemisphere units.' },
      enP: 295, enPdf: 301, taP: 303, taPdf: 309
    })
  ];

  const existingIds = new Set((grade.items || []).map((item) => item.id));
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  for (const entry of examples) {
    if (!existingIds.has(entry.id)) {
      grade.items.push(entry);
      existingIds.add(entry.id);
    }
    if (!chapter.textbookQuestionIds.includes(entry.id)) {
      chapter.textbookQuestionIds.push(entry.id);
    }
  }
})();
