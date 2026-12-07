/* Class 9 · Chapter 7 · Mensuration: TN SCERT 2025 Worked Examples 7.1–7.15.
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
      .chapters.find((c) => String(c.number) === '7');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const TOPIC = { en: 'Mensuration', ta: 'அளவியல்' };

  const step = (en, ta, eq, latex, mathTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (mathTa) out.mathTa = mathTa;
    return out;
  };

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 7.1
    {
      n: 1,
      ref: makeRef(249, 255, 263, 269),
      title: { en: 'Area of a Triangular Field and Cost of Levelling (Heron’s Formula)', ta: 'முக்கோண வயலின் பரப்பளவு மற்றும் சமப்படுத்தும் செலவு (ஹெரான் சூத்திரம்)' },
      q: {
        en: 'The lengths of sides of a triangular field are 28 m, 15 m and 41 m. Calculate the area of the field. Find the cost of levelling the field at the rate of ₹ 20 per m².',
        ta: 'ஒரு முக்கோண வடிவிலான வயலின் பக்க நீளங்கள் 28 மீ, 15 மீ மற்றும் 41 மீ எனில், வயலின் பரப்பளவைக் கணக்கிடுக. மேலும் சதுர மீட்டருக்கு ₹ 20 வீதம் வயலைச் சமப்படுத்த ஆகும் செலவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Direct application of Heron’s formula and multiplication by unit cost.' },
      steps: [
        step(
          'Quick Solution Plan: Compute the semi-perimeter s = (a + b + c)/2, apply Heron’s formula √(s(s − a)(s − b)(s − c)), then multiply the area by ₹20.',
          'விரைவுத் தீர்வு: அரைச் சுற்றளவு s = (a + b + c)/2 கண்டு ஹெரான் சூத்திரம் மூலம் பரப்பளவைக் கணக்கிட்டு ₹20-ஆல் பெருக்கவும்.',
          'a = 28 m, b = 15 m, c = 41 m ⇒ s = (28 + 15 + 41)/2 = 42 m',
          's = \\dfrac{a + b + c}{2} = \\dfrac{28 + 15 + 41}{2} = \\dfrac{84}{2} = 42\\text{ m}'
        ),
        step(
          'Substitute into Heron’s formula and factorise under the square root.',
          'ஹெரான் சூத்திரத்தில் பிரதியிட்டுப் பரப்பளவைக் காண்க.',
          'Area = √(42 × 14 × 27 × 1) = √(14×3 × 14 × 3×9) = 14 × 9 = 126 m²',
          '\\begin{aligned} \\text{Area} &= \\sqrt{s(s-a)(s-b)(s-c)} = \\sqrt{42(42-28)(42-15)(42-41)} \\\\ &= \\sqrt{42 \\times 14 \\times 27 \\times 1} = \\sqrt{(14 \\times 3) \\times 14 \\times (3 \\times 9)} = 14 \\times 3 \\times 3 = 126\\text{ m}^2 \\end{aligned}'
        ),
        step(
          'Multiply the area by ₹20 per m²: Cost = 126 × 20 = ₹2,520.',
          'சதுர மீட்டருக்கு ₹20 வீதம் செலவு = 126 × 20 = ₹2,520.',
          'Cost = 126 × 20 = ₹2,520',
          '\\text{Cost} = 126 \\times 20 = \\text{Rs. }2,520'
        ),
        step(
          'Understand Deeply — Factoring 42 × 14 × 27 into pairs (14² × 3² × 3²) avoids multiplying out 15,876 before taking the square root.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 42 × 14 × 27-ஐ 14² × 9² எனப் பிரிப்பதால் 15,876-க்கு வர்க்கமூலம் எடுப்பதைத் தவிர்க்கலாம்.',
          'Area = 126 m², Cost = ₹2,520',
          '\\text{Area} = 126\\text{ m}^2, \\qquad \\text{Cost} = \\text{Rs. }2,520'
        )
      ],
      answer: 'Area = 126 m², Cost of levelling = ₹2,520.',
      answerTa: 'பரப்பளவு = 126 ச.மீ, சமப்படுத்த ஆகும் செலவு = ₹2,520.',
      answerLatex: '\\text{Area} = 126\\text{ m}^2, \\qquad \\text{Cost} = \\text{Rs. }2,520'
    },

    // Example 7.2
    {
      n: 2,
      ref: makeRef(250, 256, 264, 270),
      title: { en: 'Comparing Areas of Triangular Plots with Equal Perimeter', ta: 'சம சுற்றளவு கொண்ட முக்கோண மனைகளின் பரப்பளவுகளை ஒப்பிடுதல்' },
      q: {
        en: 'Three different triangular plots are available for sale in a locality. Each plot has a perimeter of 120 m. The side lengths are: Right-angled (30 m, 40 m, 50 m), Acute-angled (35 m, 40 m, 45 m), Equilateral (40 m, 40 m, 40 m). Help the buyer to decide which among these will be more spacious.',
        ta: 'ஒரே சுற்றளவு 120 மீ கொண்ட மூன்று வெவ்வேறு முக்கோண மனைகள் உள்ளன: செங்கோண முக்கோணம் (30, 40, 50 மீ), குறுங்கோண முக்கோணம் (35, 40, 45 மீ), சமபக்க முக்கோணம் (40, 40, 40 மீ). இவற்றில் எது அதிக இடவசதி கொண்டது எனத் தீர்மானிக்க உதவுக.'
      },
      diagram: { kind: 'mensuration', example: '7.2' },
      dataTable: {
        headers: ['Shape of plot', 'Perimeter', 'Length of sides'],
        ta: { headers: ["மனையின் வடிவம்", "சுற்றளவு", "பக்கங்களின் நீளம்"], rows: [["செங்கோண முக்கோணம்", "120 மீ", "30 மீ, 40 மீ, 50 மீ"], ["குறுங்கோண முக்கோணம்", "120 மீ", "35 மீ, 40 மீ, 45 மீ"], ["சமபக்க முக்கோணம்", "120 மீ", "40 மீ, 40 மீ, 40 மீ"]] },
        rows: [
          ['Right angled triangle', '120 m', '30 m, 40 m, 50 m'],
          ['Acute angled triangle', '120 m', '35 m, 40 m, 45 m'],
          ['Equilateral triangle', '120 m', '40 m, 40 m, 40 m']
        ]
      },
      difficulty: { level: 'medium', basis: 'Applying Heron’s formula to three triangles with s = 60 m and comparing areas.' },
      steps: [
        step(
          'Quick Solution Plan: All three plots have perimeter 120 m, so s = 60 m for each. Call the areas of the right-angled, acute-angled, and equilateral plots A₁, A₂, and A₃, respectively. Apply Heron’s formula.',
          'விரைவுத் தீர்வு: மூன்று மனைகளுக்கும் சுற்றளவு 120 மீ என்பதால் அரைச் சுற்றளவு s = 60 மீ. செங்கோண, குறுங்கோண, சமபக்க மனைகளின் பரப்பளவுகளை முறையே A₁, A₂, A₃ எனக் கொள்க. ஹெரான் சூத்திரத்தைப் பயன்படுத்துக.',
          's = 120/2 = 60 m for all three plots',
          's = \\dfrac{120}{2} = 60\\text{ m}'
        ),
        step(
          'Right-angled plot (30, 40, 50): Area = √(60 × 30 × 20 × 10) = 600 m². Acute-angled plot (35, 40, 45): Area = √(60 × 25 × 20 × 15) = 300√5 ≈ 670.82 m².',
          'செங்கோண மனை: 600 ச.மீ. குறுங்கோண மனை: 300√5 ≈ 670.82 ச.மீ.',
          'Right = 600 m², Acute = 300√5 ≈ 670.82 m²',
          '\\begin{aligned} A_1 &= \\sqrt{60\\times30\\times20\\times10} \\\\ &= 600\\,\\mathrm{m}^2 \\\\[.3em] A_2 &= \\sqrt{60\\times25\\times20\\times15} \\\\ &= 300\\sqrt5\\,\\mathrm{m}^2 \\\\ &\\approx 670.82\\,\\mathrm{m}^2\\end{aligned}'
        ),
        step(
          'Equilateral plot (40, 40, 40): Area = √(60 × 20 × 20 × 20) = 400√3 ≈ 692.82 m².',
          'சமபக்க மனை: 400√3 ≈ 692.82 ச.மீ.',
          'Equilateral = 400√3 ≈ 692.82 m²',
          '\\begin{aligned} A_3 &= \\sqrt{60\\times20\\times20\\times20} \\\\ &= 400\\sqrt3\\,\\mathrm{m}^2 \\\\ &\\approx 692.82\\,\\mathrm{m}^2\\end{aligned}'
        ),
        step(
          'Understand Deeply — Among all triangles of a given fixed perimeter, the equilateral triangle always encloses the maximum area!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கொடுக்கப்பட்ட சுற்றளவிற்குள் சமபக்க முக்கோணமே எப்போதும் அதிகபட்ச பரப்பளவைப் பெற்றிருக்கும்.',
          'Equilateral plot (692.82 m²) is most spacious',
          '692.82\\text{ m}^2 > 670.82\\text{ m}^2 > 600\\text{ m}^2'
        )
      ],
      answer: 'The equilateral triangular plot (40 m, 40 m, 40 m) with area 400√3 ≈ 692.82 m² is the most spacious.',
      answerTa: 'சமபக்க முக்கோண மனை (40 மீ, 40 மீ, 40 மீ) பரப்பளவு 400√3 ≈ 692.82 ச.மீ கொண்டு அதிக இடவசதி உடையதாகும்.',
      answerLatex: '\\begin{aligned} A_3 &= 400\\sqrt3\\,\\mathrm{m}^2 \\\\ &\\approx 692.82\\,\\mathrm{m}^2 \\\\ A_3 &> A_2 > A_1\\end{aligned}'
    },

    // Example 7.3
    {
      n: 3,
      ref: makeRef(252, 258, 266, 272),
      title: { en: 'Area of a Rhombus Field Using Heron’s Formula', ta: 'சாய்சதுர வயலின் பரப்பளவு (ஹெரான் சூத்திரம்)' },
      q: {
        en: 'A farmer has a field in the shape of a rhombus. The perimeter of the field is 400 m and one of its diagonals is 120 m. He wants to divide the field into two equal parts to grow two different types of vegetables. Find the area of the field.',
        ta: 'ஒரு விவசாயியிடம் சாய்சதுர வடிவிலான வயல் உள்ளது. அந்த வயலின் சுற்றளவு 400 மீ மற்றும் அதன் ஒரு மூலைவிட்டத்தின் நீளம் 120 மீ ஆகும். இரு வேறு வகையான காய்கறிகளைப் பயிரிட அவர் வயலை இரு சம பகுதிகளாகப் பிரிக்க விரும்புகிறார் எனில், முழு வயலின் பரப்பளவைக் காண்க.'
      },
      diagram: { kind: 'mensuration', example: '7.3' },
      difficulty: { level: 'easy', basis: 'Finding side 100 m, computing area of one triangle via Heron’s formula, and doubling.' },
      steps: [
        step(
          'Quick Solution Plan: Divide perimeter 400 m by 4 to get side 100 m. Diagonal AC = 120 m splits the rhombus into two congruent triangles of sides 100, 100, 120 m.',
          'விரைவுத் தீர்வு: சுற்றளவு 400 மீ என்பதால் ஒரு பக்கம் = 100 மீ. மூலைவிட்டம் 120 மீ சாய்சதுரத்தை 100, 100, 120 மீ பக்கங்கள் கொண்ட இரு சர்வசம முக்கோணங்களாகப் பிரிக்கிறது.',
          'Side = 400/4 = 100 m; s = (100 + 100 + 120)/2 = 160 m',
          '\\begin{aligned} AB &= \\dfrac{400}{4}\\,\\mathrm{m}=100\\,\\mathrm{m} \\\\ s &= \\dfrac{100+100+120}{2}\\,\\mathrm{m} \\\\ &= 160\\,\\mathrm{m}\\end{aligned}'
        ),
        step(
          'Use Heron’s formula for the area [ABC] of triangle ABC.',
          'முக்கோணம் ABC-இன் பரப்பளவு [ABC] ஐக் காண ஹெரான் சூத்திரத்தைப் பயன்படுத்துக.',
          'Area(△ABC) = 4800 m²',
          '\\begin{aligned} [ABC] &= \\sqrt{160\\times60\\times60\\times40}\\,\\mathrm{m}^2 \\\\ &= 60\\times80\\,\\mathrm{m}^2 \\\\ &= 4800\\,\\mathrm{m}^2\\end{aligned}'
        ),
        step(
          'Double the triangle area to get the total area of the rhombus field: 2 × 4,800 = 9,600 m².',
          'முழு சாய்சதுர வயலின் பரப்பளவு = 2 × 4,800 = 9,600 ச.மீ.',
          'Total Area = 2 × 4800 = 9,600 m²',
          '\\text{Total Area} = 2 \\times 4800 = 9600\\text{ m}^2'
        ),
        step(
          'Understand Deeply — Each half (vegetable plot) has area 4,800 m², and the other diagonal is 2 × √(100² − 60²) = 160 m, giving (1/2) × 120 × 160 = 9,600 m².',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மற்றொரு மூலைவிட்டம் 160 மீ என்பதால் (1/2) × 120 × 160 = 9,600 ச.மீ எனவும் சரிபார்க்கலாம்.',
          '9,600 m²',
          '9600\\text{ m}^2'
        )
      ],
      answer: '9,600 m²',
      answerTa: '9,600 ச.மீ',
      answerLatex: '9600\\text{ m}^2'
    },

    // Example 7.4
    {
      n: 4,
      ref: makeRef(254, 260, 269, 275),
      title: { en: 'TSA and LSA of a Cuboid', ta: 'கனசெவ்வகத்தின் மொத்தப் புறப்பரப்பு மற்றும் பக்கப் புறப்பரப்பு' },
      q: {
        en: 'Find the TSA and LSA of a cuboid whose length, breadth and height are 7.5 m, 3 m and 5 m respectively.',
        ta: 'நீளம் 7.5 மீ, அகலம் 3 மீ மற்றும் உயரம் 5 மீ கொண்ட ஒரு கனசெவ்வகத்தின் மொத்தப் புறப்பரப்பு (TSA) மற்றும் பக்கப் புறப்பரப்பு (LSA) காண்க.'
      },
      diagram: { kind: 'mensuration', example: '7.4' },
      difficulty: { level: 'easy', basis: 'Direct substitution into 2(lb + bh + lh) and 2(l + b)h.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute l = 7.5 m, b = 3 m, h = 5 m into TSA = 2(lb + bh + lh) and LSA = 2(l + b)h.',
          'விரைவுத் தீர்வு: l = 7.5 மீ, b = 3 மீ, h = 5 மீ என TSA = 2(lb + bh + lh) மற்றும் LSA = 2(l + b)h சூத்திரங்களில் பிரதியிடுக.',
          'l = 7.5 m, b = 3 m, h = 5 m',
          'l = 7.5\\text{ m}, \\quad b = 3\\text{ m}, \\quad h = 5\\text{ m}'
        ),
        step(
          'Compute TSA = 2(7.5×3 + 3×5 + 7.5×5) = 2(22.5 + 15 + 37.5) = 2(75) = 150 m².',
          'TSA = 2(22.5 + 15 + 37.5) = 2(75) = 150 ச.மீ.',
          'TSA = 150 m²',
          '\\text{TSA} = 2(7.5 \\times 3 + 3 \\times 5 + 7.5 \\times 5) = 2(22.5 + 15 + 37.5) = 2(75) = 150\\text{ m}^2'
        ),
        step(
          'Compute LSA = 2(7.5 + 3) × 5 = 2(10.5) × 5 = 105 m².',
          'LSA = 2(7.5 + 3) × 5 = 21 × 5 = 105 ச.மீ.',
          'LSA = 105 m²',
          '\\text{LSA} = 2(l + b)h = 2(7.5 + 3) \\times 5 = 21 \\times 5 = 105\\text{ m}^2'
        ),
        step(
          'Understand Deeply — Notice TSA − LSA = 150 − 105 = 45 m², which is exactly the area of the top and bottom faces: 2lb = 2(7.5)(3) = 45 m².',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — TSA − LSA = 150 − 105 = 45 ச.மீ என்பது மேல் மற்றும் அடிப்பக்கங்களின் பரப்பளவான 2lb = 45 ச.மீ-க்குச் சமம்.',
          'TSA = 150 m², LSA = 105 m²',
          '\\text{TSA} = 150\\text{ m}^2, \\qquad \\text{LSA} = 105\\text{ m}^2'
        )
      ],
      answer: 'TSA = 150 m², LSA = 105 m².',
      answerTa: 'மொத்தப் புறப்பரப்பு (TSA) = 150 ச.மீ, பக்கப் புறப்பரப்பு (LSA) = 105 ச.மீ.',
      answerLatex: '\\text{TSA} = 150\\text{ m}^2, \\qquad \\text{LSA} = 105\\text{ m}^2'
    },

    // Example 7.5
    {
      n: 5,
      ref: makeRef(255, 261, 269, 275),
      title: { en: 'Cost of Renovating Floor and Four Walls of a Hall', ta: 'கூடத்தின் தரை மற்றும் நான்கு சுவர்களைப் புதுப்பிக்க ஆகும் செலவு' },
      q: {
        en: 'The length, breadth and height of a hall are 25 m, 15 m and 5 m respectively. Find the cost of renovating its floor and four walls at the rate of ₹80 per m².',
        ta: 'ஒரு கூடத்தின் நீளம், அகலம், உயரம் முறையே 25 மீ, 15 மீ, 5 மீ ஆகும். அதன் தரை மற்றும் நான்கு சுவர்களைச் சதுர மீட்டருக்கு ₹80 வீதம் புதுப்பிக்க ஆகும் செலவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Adding LSA (four walls) and floor area (lb), then multiplying by ₹80.' },
      steps: [
        step(
          'Quick Solution Plan: Total renovating area = LSA (four walls) + lb (floor), excluding the ceiling; then multiply by ₹80.',
          'விரைவுத் தீர்வு: மொத்தப் பரப்பளவு = நான்கு சுவர்களின் பரப்பு (LSA) + தரையின் பரப்பு (lb); அதனை ₹80-ஆல் பெருக்கவும்.',
          'l = 25 m, b = 15 m, h = 5 m',
          'l = 25\\text{ m}, \\quad b = 15\\text{ m}, \\quad h = 5\\text{ m}'
        ),
        step(
          'Compute Area of four walls = 2(25 + 15) × 5 = 400 m², and Area of floor = 25 × 15 = 375 m².',
          'நான்கு சுவர்களின் பரப்பு = 400 ச.மீ மற்றும் தரையின் பரப்பு = 375 ச.மீ.',
          'Total area = 400 + 375 = 775 m²',
          '\\begin{aligned} \\text{LSA} &= 2(25 + 15) \\times 5 = 400\\text{ m}^2 \\\\ \\text{Floor} &= 25 \\times 15 = 375\\text{ m}^2 \\\\ \\text{Total area} &= 400 + 375 = 775\\text{ m}^2 \\end{aligned}'
        ),
        step(
          'Multiply by ₹80 per m²: Cost = 775 × 80 = ₹62,000.',
          'சதுர மீட்டருக்கு ₹80 வீதம் செலவு = 775 × 80 = ₹62,000.',
          'Cost = 775 × 80 = ₹62,000',
          '\\text{Cost} = 775 \\times 80 = \\text{Rs. }62,000'
        ),
        step(
          'Understand Deeply — Always check which faces are included: here the ceiling is NOT renovated, so we use LSA + lb instead of TSA = LSA + 2lb.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இங்கு கூரை சேர்க்கப்படாததால் TSA-க்குப் பதிலாக LSA + lb மட்டுமே எடுக்கப்படுகிறது.',
          '₹62,000',
          '\\text{Rs. }62,000'
        )
      ],
      answer: '₹62,000',
      answerTa: '₹62,000',
      answerLatex: '\\text{Rs. }62,000'
    },

    // Example 7.6
    {
      n: 6,
      ref: makeRef(256, 262, 271, 277),
      title: { en: 'TSA and LSA of a Cube', ta: 'கனசதுரத்தின் மொத்தப் புறப்பரப்பு மற்றும் பக்கப் புறப்பரப்பு' },
      q: {
        en: 'Find the Total Surface Area and Lateral Surface Area of the cube, whose side is 5 cm.',
        ta: '5 செ.மீ பக்க அளவு கொண்ட கனசதுரத்தின் மொத்தப் புறப்பரப்பு மற்றும் பக்கப் புறப்பரப்பைக் காண்க.'
      },
      diagram: { kind: 'mensuration', example: '7.6' },
      difficulty: { level: 'easy', basis: 'Direct substitution into 6a² and 4a².' },
      steps: [
        step(
          'Quick Solution Plan: A cube of side a = 5 cm has 6 square faces total (TSA = 6a²) and 4 lateral faces (LSA = 4a²).',
          'விரைவுத் தீர்வு: பக்கம் a = 5 செ.மீ கொண்ட கனசதுரத்திற்கு TSA = 6a² மற்றும் LSA = 4a².',
          'a = 5 cm',
          'a = 5\\text{ cm}'
        ),
        step(
          'Compute TSA = 6(5²) = 6 × 25 = 150 cm² and LSA = 4(5²) = 4 × 25 = 100 cm².',
          'TSA = 6 × 25 = 150 ச.செ.மீ மற்றும் LSA = 4 × 25 = 100 ச.செ.மீ.',
          'TSA = 150 cm², LSA = 100 cm²',
          '\\text{TSA} = 6(5)^2 = 150\\text{ cm}^2, \\qquad \\text{LSA} = 4(5)^2 = 100\\text{ cm}^2'
        ),
        step(
          'Understand Deeply — Notice LSA is always 4/6 = 2/3 of TSA for any cube.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — எந்தக் கனசதுரத்திற்கும் LSA எப்போதும் TSA-இல் 2/3 பங்காகும்.',
          '150 cm², 100 cm²',
          '150\\text{ cm}^2, \\quad 100\\text{ cm}^2'
        )
      ],
      answer: 'TSA = 150 cm², LSA = 100 cm².',
      answerTa: 'மொத்தப் புறப்பரப்பு = 150 ச.செ.மீ, பக்கப் புறப்பரப்பு = 100 ச.செ.மீ.',
      answerLatex: '\\text{TSA} = 150\\text{ cm}^2, \\qquad \\text{LSA} = 100\\text{ cm}^2'
    },

    // Example 7.7
    {
      n: 7,
      ref: makeRef(256, 262, 271, 277),
      title: { en: 'Finding LSA of a Cube from Its TSA', ta: 'கனசதுரத்தின் TSA-இலிருந்து LSA காணுதல்' },
      q: {
        en: 'A cube has the Total Surface Area of 486 cm². Find its lateral surface area.',
        ta: 'ஒரு கனசதுரத்தின் மொத்தப் புறப்பரப்பு 486 ச.செ.மீ எனில், அதன் பக்கப் புறப்பரப்பைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Solving 6a² = 486 for a = 9 cm, then computing 4a² = 324 cm².' },
      steps: [
        step(
          'Quick Solution Plan: Set 6a² = 486 to find a² = 81 (so a = 9 cm), then compute LSA = 4a².',
          'விரைவுத் தீர்வு: 6a² = 486 என்பதிலிருந்து a² = 81 (a = 9 செ.மீ) எனக் கண்டு LSA = 4a² காண்க.',
          '6a² = 486 ⇒ a² = 81 ⇒ a = 9 cm',
          '6a^2 = 486 \\implies a^2 = \\dfrac{486}{6} = 81 \\implies a = 9\\text{ cm}'
        ),
        step(
          'Compute LSA = 4a² = 4 × 81 = 324 cm².',
          'LSA = 4a² = 4 × 81 = 324 ச.செ.மீ.',
          'LSA = 4 × 81 = 324 cm²',
          '\\text{LSA} = 4a^2 = 4 \\times 81 = 324\\text{ cm}^2'
        ),
        step(
          'Understand Deeply — Notice we didn’t even need a = 9 to compute 4a², since LSA = (4/6) × 486 = (2/3) × 486 = 324 cm²!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 4/6 = 2/3 என்பதால் (2/3) × 486 = 324 ச.செ.மீ என நேரடியாகவும் காணலாம்.',
          '324 cm²',
          '324\\text{ cm}^2'
        )
      ],
      answer: '324 cm²',
      answerTa: '324 ச.செ.மீ',
      answerLatex: '324\\text{ cm}^2'
    },

    // Example 7.8
    {
      n: 8,
      ref: makeRef(257, 263, 271, 277),
      title: { en: 'Surface Area of a Cuboid Formed by Joining Two Cubes', ta: 'இரு கனசதுரங்களை இணைத்து உருவாகும் கனசெவ்வகத்தின் புறப்பரப்பு' },
      q: {
        en: 'Two identical cubes of side 7 cm are joined end to end. Find the Total and Lateral surface area of the new resulting cuboid.',
        ta: '7 செ.மீ பக்க அளவு கொண்ட இரு ஒரே மாதிரியான கனசதுரங்கள் பக்கவாட்டில் இணைக்கப்படுகின்றன. உருவாகும் புதிய கனசெவ்வகத்தின் மொத்தப் புறப்பரப்பு மற்றும் பக்கப் புறப்பரப்பைக் காண்க.'
      },
      diagram: { kind: 'mensuration', example: '7.8' },
      difficulty: { level: 'easy', basis: 'Recognizing l = 14, b = 7, h = 7 and computing TSA and LSA.' },
      steps: [
        step(
          'Quick Solution Plan: Joining two 7 cm cubes end to end doubles only the length: l = 14 cm, b = 7 cm, h = 7 cm.',
          'விரைவுத் தீர்வு: இரு 7 செ.மீ கனசதுரங்களை இணைக்கும்போது நீளம் மட்டும் இருமடங்காகும்: l = 14 செ.மீ, b = 7 செ.மீ, h = 7 செ.மீ.',
          'l = 7 + 7 = 14 cm, b = 7 cm, h = 7 cm',
          'l = 14\\text{ cm}, \\quad b = 7\\text{ cm}, \\quad h = 7\\text{ cm}'
        ),
        step(
          'Compute TSA = 2(14×7 + 7×7 + 14×7) = 2(98 + 49 + 98) = 2(245) = 490 cm².',
          'TSA = 2(98 + 49 + 98) = 2(245) = 490 ச.செ.மீ.',
          'TSA = 490 cm²',
          '\\text{TSA} = 2(14 \\times 7 + 7 \\times 7 + 14 \\times 7) = 2(245) = 490\\text{ cm}^2'
        ),
        step(
          'Compute LSA = 2(14 + 7) × 7 = 2(21) × 7 = 294 cm².',
          'LSA = 2(14 + 7) × 7 = 42 × 7 = 294 ச.செ.மீ.',
          'LSA = 294 cm²',
          '\\text{LSA} = 2(14 + 7) \\times 7 = 294\\text{ cm}^2'
        ),
        step(
          'Understand Deeply — Two separate cubes have 12 faces of area 49 cm² (588 cm²), and joining them hides 2 inner faces (2 × 49 = 98 cm²), leaving 588 − 98 = 490 cm²!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு தனி கனசதுரங்களின் 12 முகங்களில் 2 முகங்கள் இணைப்பால் மறைவதால் 10 முகங்களின் பரப்பு 10 × 49 = 490 ச.செ.மீ கிடைக்கிறது.',
          'TSA = 490 cm², LSA = 294 cm²',
          '\\text{TSA} = 490\\text{ cm}^2, \\qquad \\text{LSA} = 294\\text{ cm}^2'
        )
      ],
      answer: 'TSA = 490 cm², LSA = 294 cm².',
      answerTa: 'மொத்தப் புறப்பரப்பு = 490 ச.செ.மீ, பக்கப் புறப்பரப்பு = 294 ச.செ.மீ.',
      answerLatex: '\\text{TSA} = 490\\text{ cm}^2, \\qquad \\text{LSA} = 294\\text{ cm}^2'
    },

    // Example 7.9
    {
      n: 9,
      ref: makeRef(259, 265, 274, 280),
      title: { en: 'Volume of 10 Cuboids with Unit Conversion', ta: 'அலகு மாற்றத்துடன் 10 கனசெவ்வகங்களின் கனஅளவு' },
      q: {
        en: 'The length, breadth and height of a cuboid is 120 mm, 10 cm and 8 cm respectively. Find the volume of 10 such cuboids.',
        ta: 'ஒரு கனசெவ்வகத்தின் நீளம், அகலம், உயரம் முறையே 120 மி.மீ, 10 செ.மீ மற்றும் 8 செ.மீ எனில், அத்தகைய 10 கனசெவ்வகங்களின் கனஅளவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Converting 120 mm to 12 cm before multiplying l × b × h × 10.' },
      steps: [
        step(
          'Quick Solution Plan: Convert l = 120 mm = 12 cm so all dimensions are in cm, compute volume l × b × h, then multiply by 10.',
          'விரைவுத் தீர்வு: l = 120 மி.மீ = 12 செ.மீ என மாற்றி, ஒரு கனசெவ்வகத்தின் கனஅளவு l × b × h கண்டு 10-ஆல் பெருக்கவும்.',
          'l = 120 mm = 12 cm, b = 10 cm, h = 8 cm',
          'l = \\dfrac{120}{10} = 12\\text{ cm}, \\quad b = 10\\text{ cm}, \\quad h = 8\\text{ cm}'
        ),
        step(
          'Volume of one cuboid = 12 × 10 × 8 = 960 cm³; volume of 10 cuboids = 10 × 960 = 9,600 cm³.',
          'ஒரு கனசெவ்வகத்தின் கனஅளவு = 12 × 10 × 8 = 960 க.செ.மீ; 10 கனசெவ்வகங்களின் கனஅளவு = 9,600 க.செ.மீ.',
          '10 × 960 = 9,600 cm³',
          '\\text{Volume of 10 cuboids} = 10 \\times (12 \\times 10 \\times 8) = 10 \\times 960 = 9600\\text{ cm}^3'
        ),
        step(
          'Understand Deeply — Never multiply mixed units (mm × cm × cm); converting 10 mm = 1 cm first keeps the result in cm³.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வெவ்வேறு அலகுகளை (மி.மீ, செ.மீ) நேரடியாகப் பெருக்கக்கூடாது; ஒரே அலகிற்கு மாற்றிய பின்னரே கணக்கிட வேண்டும்.',
          '9,600 cm³',
          '9600\\text{ cm}^3'
        )
      ],
      answer: '9,600 cm³',
      answerTa: '9,600 க.செ.மீ',
      answerLatex: '9600\\text{ cm}^3'
    },

    // Example 7.10
    {
      n: 10,
      ref: makeRef(259, 265, 274, 280),
      title: { en: 'Dimensions of a Cuboid from Ratio 7 : 5 : 2 and Volume', ta: '7 : 5 : 2 விகிதம் மற்றும் கனஅளவிலிருந்து கனசெவ்வகத்தின் பரிமாணங்கள்' },
      q: {
        en: 'The length, breadth and height of a cuboid are in the ratio 7 : 5 : 2. Its volume is 35840 cm³. Find its dimensions.',
        ta: 'ஒரு கனசெவ்வகத்தின் நீளம், அகலம், உயரம் ஆகியவை 7 : 5 : 2 என்ற விகிதத்தில் உள்ளன. அதன் கனஅளவு 35840 க.செ.மீ எனில், அதன் பரிமாணங்களைக் காண்க.'
      },
      difficulty: { level: 'medium', basis: 'Setting l = 7x, b = 5x, h = 2x and solving 70x³ = 35840.' },
      steps: [
        step(
          'Quick Solution Plan: Let l = 7x, b = 5x, h = 2x. Set (7x)(5x)(2x) = 35840, solve for x, and multiply back to get l, b, h.',
          'விரைவுத் தீர்வு: l = 7x, b = 5x, h = 2x என்க. (7x)(5x)(2x) = 35840 என வைத்து x-ஐக் கண்டு பரிமாணங்களைக் காண்க.',
          '70x³ = 35840',
          '(7x)(5x)(2x) = 70x^3 = 35840'
        ),
        step(
          'Divide by 70: x³ = 35840 / 70 = 512 = 8³, so x = 8 cm.',
          'x³ = 35840 / 70 = 512 = 8³ ⇒ x = 8 செ.மீ.',
          'x = 8 cm',
          'x^3 = \\dfrac{35840}{70} = 512 = 8^3 \\implies x = 8\\text{ cm}'
        ),
        step(
          'Compute the three dimensions: l = 7(8) = 56 cm, b = 5(8) = 40 cm, h = 2(8) = 16 cm.',
          'பரிமாணங்கள்: நீளம் = 56 செ.மீ, அகலம் = 40 செ.மீ, உயரம் = 16 செ.மீ.',
          'l = 56 cm, b = 40 cm, h = 16 cm',
          'l = 56\\text{ cm}, \\qquad b = 40\\text{ cm}, \\qquad h = 16\\text{ cm}'
        ),
        step(
          'Understand Deeply — Check: 56 × 40 × 16 = 35,840 cm³, and 56 : 40 : 16 simplifies to 7 : 5 : 2.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 56 × 40 × 16 = 35,840 க.செ.மீ.',
          '56 cm, 40 cm, 16 cm',
          '56\\text{ cm} \\times 40\\text{ cm} \\times 16\\text{ cm}'
        )
      ],
      answer: 'Length = 56 cm, Breadth = 40 cm, Height = 16 cm.',
      answerTa: 'நீளம் = 56 செ.மீ, அகலம் = 40 செ.மீ, உயரம் = 16 செ.மீ.',
      answerLatex: 'l = 56\\text{ cm}, \\qquad b = 40\\text{ cm}, \\qquad h = 16\\text{ cm}'
    },

    // Example 7.11
    {
      n: 11,
      ref: makeRef(260, 266, 275, 281),
      title: { en: 'Capacity of a Fish Tank in Litres', ta: 'மீன் தொட்டியின் கொள்ளளவை லிட்டரில் காணுதல்' },
      q: {
        en: 'The dimensions of a fish tank are 3.8 m × 2.5 m × 1.6 m. How many litres of water can it hold?',
        ta: 'ஒரு மீன் தொட்டியின் பரிமாணங்கள் 3.8 மீ × 2.5 மீ × 1.6 மீ ஆகும். இத்தொட்டி எத்தனை லிட்டர் நீரைக் கொள்ளும்?'
      },
      difficulty: { level: 'easy', basis: 'Computing volume in m³ and multiplying by 1000 litres/m³.' },
      steps: [
        step(
          'Quick Solution Plan: Find the volume in m³ using V = l × b × h, then convert m³ to litres using 1 m³ = 1000 litres.',
          'விரைவுத் தீர்வு: V = l × b × h மூலம் க.மீ-இல் கனஅளவைக் கண்டு, 1 க.மீ = 1000 லிட்டர் என்பதால் 1000-ஆல் பெருக்கவும்.',
          'V = 3.8 × 2.5 × 1.6 m³; 1 m³ = 1000 litres',
          'V = 3.8 \\times 2.5 \\times 1.6'
        ),
        step(
          'Notice 2.5 × 1.6 = 4, so V = 3.8 × 4 = 15.2 m³. Convert to litres: 15.2 × 1000 = 15,200 litres.',
          '2.5 × 1.6 = 4 என்பதால் V = 3.8 × 4 = 15.2 க.மீ. லிட்டரில் = 15.2 × 1000 = 15,200 லிட்டர்கள்.',
          '15.2 × 1000 = 15,200 litres',
          'V = 15.2\\text{ m}^3 = 15.2 \\times 1000 = 15200\\text{ litres}'
        ),
        step(
          'Understand Deeply — Pairing 2.5 × 1.6 = 4 first makes the decimal multiplication mental and error-free.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 2.5 × 1.6 = 4 என முதலில் பெருக்குவதால் 3.8 × 4 = 15.2 என எளிதாகக் கணக்கிட முடிகிறது.',
          '15,200 litres',
          '15200\\text{ litres}'
        )
      ],
      answer: '15,200 litres',
      answerTa: '15,200 லிட்டர்கள்',
      answerLatex: '15200\\text{ litres}'
    },

    // Example 7.12
    {
      n: 12,
      ref: makeRef(260, 266, 275, 281),
      title: { en: 'Number of Sweet Boxes Packed in a Carton', ta: 'அட்டைப்பெட்டியில் அடுக்கப்படும் இனிப்புப் பெட்டிகளின் எண்ணிக்கை' },
      q: {
        en: 'The dimensions of a sweet box are 22 cm × 18 cm × 10 cm. How many such boxes can be packed in a carton of dimensions 1 m × 88 cm × 63 cm?',
        ta: 'ஒரு இனிப்புப் பெட்டியின் பரிமாணங்கள் 22 செ.மீ × 18 செ.மீ × 10 செ.மீ ஆகும். 1 மீ × 88 செ.மீ × 63 செ.மீ பரிமாணமுள்ள அட்டைப்பெட்டியில் அத்தகைய எத்தனை இனிப்புப் பெட்டிகளை அடுக்கலாம்?'
      },
      difficulty: { level: 'easy', basis: 'Converting 1 m = 100 cm and dividing carton volume by box volume.' },
      steps: [
        step(
          'Quick Solution Plan: Convert 1 m = 100 cm, then divide the carton volume by one sweet box volume to get the textbook’s capacity by volume.',
          'விரைவுத் தீர்வு: 1 மீ = 100 செ.மீ என மாற்றி, அட்டைப்பெட்டியின் கனஅளவை ஒரு இனிப்புப் பெட்டியின் கனஅளவால் வகுத்து, கனஅளவின் அடிப்படையிலான கொள்ளளவைக் காண்க.',
          'Volume ratio = (100 × 88 × 63) / (22 × 18 × 10)',
          '\\text{Volume ratio} = \\dfrac{100 \\times 88 \\times 63}{22 \\times 18 \\times 10}'
        ),
        step(
          'Cancel the common factors to obtain the volume ratio. Let N be the number of boxes packed with their faces parallel to the carton walls.',
          'பொதுக் காரணிகளை நீக்கிக் கனஅளவுகளின் விகிதத்தைக் காண்க. அட்டைப்பெட்டியின் பக்கங்களுக்கு இணையாக அடுக்கப்படும் பெட்டிகளின் எண்ணிக்கை N என்க.',
          '10 × 4 × (7/2) = 140',
          '\\dfrac{100 \\times 88 \\times 63}{22 \\times 18 \\times 10} = 10 \\times 4 \\times \\dfrac{7}{2} = 140'
        ),
        step(
          'Understand Deeply — The volume ratio gives an upper bound. To fit 140 boxes, they would have to fill the entire carton. If the boxes are aligned with the carton walls, a line from the bottom to the top through the boxes crosses lengths of 10, 18 or 22 cm. These even lengths cannot add up to the carton height of 63 cm.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கனஅளவுகளின் விகிதம் அதிகபட்ச வரம்பைத் தருகிறது. 140 பெட்டிகள் பொருந்தினால் அவை முழு அட்டைப்பெட்டியையும் நிரப்ப வேண்டும். பெட்டிகளை அட்டைப்பெட்டியின் பக்கங்களுக்கு இணையாக அடுக்கினால், அடியிலிருந்து மேல் வரை செல்லும் ஒரு கோடு 10, 18 அல்லது 22 செ.மீ நீளமுள்ள பகுதிகளைக் கடக்கும். இந்த இரட்டை எண்களின் கூட்டுத்தொகை 63 செ.மீ ஆக முடியாது.',
          '63 is odd; 10, 18 and 22 are even.',
          '63=2\\cdot31+1'
        )
      ],
      answer: 'The textbook’s volume ratio is 140. In a wall-aligned arrangement, fewer than 140 boxes fit.',
      answerTa: 'பாடநூலில் கொடுக்கப்பட்ட கனஅளவுகளின் விகிதம் 140. பக்கங்களுக்கு இணையாக அடுக்கும்போது 140-ஐ விடக் குறைவான பெட்டிகளே பொருந்தும்.',
      answerLatex: 'N<140'
    },

    // Example 7.13
    {
      n: 13,
      ref: makeRef(261, 267, 276, 282),
      title: { en: 'Volume of a Cube of Side 10 cm', ta: '10 செ.மீ பக்க அளவு கொண்ட கனசதுரத்தின் கனஅளவு' },
      q: {
        en: 'Find the volume of a cube whose side is 10 cm.',
        ta: '10 செ.மீ பக்க அளவு கொண்ட ஒரு கனசதுரத்தின் கனஅளவைக் காண்க.'
      },
      diagram: { kind: 'mensuration', example: '7.13' },
      difficulty: { level: 'easy', basis: 'Direct substitution into V = a³.' },
      steps: [
        step(
          'Quick Solution Plan: Use V = a³ with a = 10 cm.',
          'விரைவுத் தீர்வு: கனசதுரத்தின் கனஅளவு V = a³-இல் a = 10 செ.மீ எனப் பிரதியிடுக.',
          'V = a³ = 10³',
          'V = a^3 = 10^3'
        ),
        step(
          'Compute 10 × 10 × 10 = 1,000 cm³.',
          '10 × 10 × 10 = 1,000 க.செ.மீ.',
          'V = 1,000 cm³',
          'V = 10 \\times 10 \\times 10 = 1000\\text{ cm}^3'
        ),
        step(
          'Understand Deeply — Notice 1,000 cm³ is exactly 1 litre — a 10 cm cube holds 1 litre of water!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 1,000 க.செ.மீ என்பது சரியாக 1 லிட்டருக்குச் சமம்.',
          '1,000 cm³',
          '1000\\text{ cm}^3'
        )
      ],
      answer: '1,000 cm³',
      answerTa: '1,000 க.செ.மீ',
      answerLatex: '1000\\text{ cm}^3'
    },

    // Example 7.14
    {
      n: 14,
      ref: makeRef(261, 267, 276, 282),
      title: { en: 'Side Length of a Cubical Tank Holding 64,000 Litres', ta: '64,000 லிட்டர் கொள்ளளவு கொண்ட கனசதுரத் தொட்டியின் பக்க அளவு' },
      q: {
        en: 'A cubical tank can hold 64,000 litres of water. Find the length of its side in metres.',
        ta: 'ஒரு கனசதுரத் தொட்டியானது 64,000 லிட்டர் தண்ணீரைக் கொள்ளும் எனில், அந்தத் தொட்டியின் பக்க நீளத்தை மீட்டரில் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Converting 64,000 L = 64 m³ and taking cube root ³√64 = 4 m.' },
      steps: [
        step(
          'Quick Solution Plan: Convert 64,000 litres to cubic metres using 1000 litres = 1 m³, then take the cube root of the volume.',
          'விரைவுத் தீர்வு: 1000 லிட்டர் = 1 க.மீ என்பதால் 64,000 லிட்டரை 64 க.மீ என மாற்றி, கனமூலம் எடுத்துப் பக்க அளவைக் காண்க.',
          'a³ = 64,000 / 1000 = 64 m³',
          'a^3 = \\dfrac{64000}{1000} = 64\\text{ m}^3'
        ),
        step(
          'Take the cube root: a = ³√64 = 4 m.',
          'கனமூலம் எடுக்க: a = ³√64 = 4 மீ.',
          'a = ³√64 = 4 m',
          'a = \\sqrt[3]{64} = 4\\text{ m}'
        ),
        step(
          'Understand Deeply — Check: a 4 m × 4 m × 4 m tank has volume 64 m³ = 64,000 litres.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 4 × 4 × 4 = 64 க.மீ = 64,000 லிட்டர்கள்.',
          '4 m',
          '4\\text{ m}'
        )
      ],
      answer: '4 m',
      answerTa: '4 மீ',
      answerLatex: '4\\text{ m}'
    },

    // Example 7.15
    {
      n: 15,
      ref: makeRef(261, 267, 277, 283),
      title: { en: 'Melting a Metallic Cube into a Cuboid', ta: 'உலோகக் கனசதுரத்தை உருக்கி கனசெவ்வகமாக மாற்றுதல்' },
      q: {
        en: 'The side of a metallic cube is 12 cm. It is melted and formed into a cuboid whose length and breadth are 18 cm and 16 cm respectively. Find the height of the cuboid.',
        ta: '12 செ.மீ பக்க அளவுள்ள ஓர் உலோகக் கனசதுரம் உருக்கப்பட்டு 18 செ.மீ நீளமும் 16 செ.மீ அகலமும் கொண்ட கனசெவ்வகமாக மாற்றப்படுகிறது எனில், அக்கனசெவ்வகத்தின் உயரம் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Equating Volume(cuboid) = Volume(cube) and solving 18 × 16 × h = 12³.' },
      steps: [
        step(
          'Quick Solution Plan: Melting and recasting conserves volume, so l × b × h = a³. Solve 18 × 16 × h = 12 × 12 × 12.',
          'விரைவுத் தீர்வு: உலோகத்தை உருக்கி மாற்றும்போது கனஅளவு மாறாது என்பதால் l × b × h = a³ என வைத்து h-ஐக் காண்க.',
          '18 × 16 × h = 12 × 12 × 12',
          'l \\times b \\times h = a^3 \\implies 18 \\times 16 \\times h = 12 \\times 12 \\times 12'
        ),
        step(
          'Solve for h by dividing and cancelling common factors.',
          'பொதுக் காரணிகளை நீக்கி h-ஐக் காண்க.',
          'h = (12 × 12 × 12) / (18 × 16) = 6 cm',
          'h = \\dfrac{12 \\times 12 \\times 12}{18 \\times 16} = \\dfrac{1728}{288} = 6\\text{ cm}'
        ),
        step(
          'Understand Deeply — Check: 18 × 16 × 6 = 1,728 cm³ = 12³ cm³.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 18 × 16 × 6 = 1,728 க.செ.மீ = 12³.',
          'h = 6 cm',
          'h = 6\\text{ cm}'
        )
      ],
      answer: '6 cm',
      answerTa: '6 செ.மீ',
      answerLatex: '6\\text{ cm}'
    }
  ];

  const records = examples.map((ex) => {
    const id = `c9-7-example-7-${ex.n}`;
    chapter.textbookQuestionIds.push(id);
    const out = {
      id,
      classNum: 9,
      chapter: 7,
      kind: 'textbook-example',
      exercise: '7.examples',
      label: {
        en: `Example 7.${ex.n}`,
        ta: `எடுத்துக்காட்டு 7.${ex.n}`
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
