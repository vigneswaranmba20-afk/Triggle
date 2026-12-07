/* Class 9 · Chapter 5 · Coordinate Geometry: TN SCERT 2025 Worked Examples 5.1–5.21.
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
      .chapters.find((c) => String(c.number) === '5');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const TOPIC = { en: 'Coordinate Geometry', ta: 'ஆயத்தொலை வடிவியல்' };

  const step = (en, ta, eq, latex, mathTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (mathTa) out.mathTa = mathTa;
    return out;
  };

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 5.1
    {
      n: 1,
      ref: makeRef(191, 197, 203, 209),
      title: { en: 'Identifying Quadrants of Given Points', ta: 'கொடுக்கப்பட்ட புள்ளிகளின் கால்பகுதியைக் கண்டறிதல்' },
      q: {
        en: 'In which quadrant do the following points lie? (a) (3, −8) (b) (−1, −3) (c) (2, 5) (d) (−7, 3).',
        ta: 'பின்வரும் புள்ளிகள் எந்தக் கால்பகுதியில் அமையும்? (a) (3, −8) (b) (−1, −3) (c) (2, 5) (d) (−7, 3).'
      },
      difficulty: { level: 'easy', basis: 'Determining quadrant from signs of (x, y).' },
      steps: [
        step(
          'Quick Solution Plan: Check the signs of x and y: (+, +) → I, (−, +) → II, (−, −) → III, (+, −) → IV.',
          'விரைவுத் தீர்வு: x மற்றும் y ஆயத்தொலைகளின் குறிகளைச் சரிபார்க்கவும்: (+, +) → I, (−, +) → II, (−, −) → III, (+, −) → IV.',
          'I:(+,+), II:(−,+), III:(−,−), IV:(+,−)',
          '\\text{I}:(+,+),\\quad \\text{II}:(-,+),\\quad \\text{III}:(-,-),\\quad \\text{IV}:(+,-)'
        ),
        step(
          '(a) (3, −8): x > 0, y < 0 ⇒ IV quadrant. (b) (−1, −3): x < 0, y < 0 ⇒ III quadrant. (c) (2, 5): x > 0, y > 0 ⇒ I quadrant. (d) (−7, 3): x < 0, y > 0 ⇒ II quadrant.',
          '(a) (3, −8): IV கால்பகுதி. (b) (−1, −3): III கால்பகுதி. (c) (2, 5): I கால்பகுதி. (d) (−7, 3): II கால்பகுதி.',
          '(a) IV, (b) III, (c) I, (d) II',
          '\\begin{aligned} \\text{(a) } (3, -8) &: (+,-) \\implies \\text{IV quadrant} \\\\ \\text{(b) } (-1, -3) &: (-,-) \\implies \\text{III quadrant} \\\\ \\text{(c) } (2, 5) &: (+,+) \\implies \\text{I quadrant} \\\\ \\text{(d) } (-7, 3) &: (-,+) \\implies \\text{II quadrant} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Quadrants are numbered I to IV counter-clockwise starting from the top-right (+, +) region.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கால்பகுதிகள் மேல்-வலது (+, +) பகுதியிலிருந்து இடஞ்சுழியாக I, II, III, IV என எண்ணப்படுகின்றன.',
          '(a) IV, (b) III, (c) I, (d) II',
          '\\text{(a) IV, (b) III, (c) I, (d) II}'
        )
      ],
      answer: '(a) IV quadrant; (b) III quadrant; (c) I quadrant; (d) II quadrant.',
      answerTa: '(a) IV கால்பகுதி; (b) III கால்பகுதி; (c) I கால்பகுதி; (d) II கால்பகுதி.',
      answerLatex: '\\text{(a) IV,\\quad (b) III,\\quad (c) I,\\quad (d) II}'
    },

    // Example 5.2
    {
      n: 2,
      ref: makeRef(191, 197, 203, 209),
      title: { en: 'Plotting Points in the Cartesian Plane', ta: 'கார்ட்டீசியன் தளத்தில் புள்ளிகளைக் குறித்தல்' },
      q: {
        en: 'Plot the points A(2, 4), B(−3, 5), C(−4, −5), D(4, −2) in the Cartesian plane.',
        ta: 'A(2, 4), B(−3, 5), C(−4, −5), D(4, −2) ஆகிய புள்ளிகளைக் கார்ட்டீசியன் தளத்தில் குறிக்கவும்.'
      },
      diagram: { kind: 'plot', example: '5.2' },
      difficulty: { level: 'easy', basis: 'Locating points by horizontal x-step and vertical y-step.' },
      steps: [
        step(
          'Quick Solution Plan: For each point (x, y), move x units along the x-axis from the origin and y units parallel to the y-axis.',
          'விரைவுத் தீர்வு: ஒவ்வொரு புள்ளி (x, y)-க்கும் ஆதிப்புள்ளியிலிருந்து x-அச்சு வழியே x அலகுகளும் y-அச்சுக்கு இணையாக y அலகுகளும் நகர்ந்து புள்ளியைக் குறிக்கவும்.',
          'A(2, 4), B(−3, 5), C(−4, −5), D(4, −2)',
          'A(2,4),\\quad B(-3,5),\\quad C(-4,-5),\\quad D(4,-2)'
        ),
        step(
          'Plot each point: A(2, 4) in Quadrant I, B(−3, 5) in Quadrant II, C(−4, −5) in Quadrant III, and D(4, −2) in Quadrant IV.',
          'புள்ளிகளைக் குறிக்க: A(2, 4) (I), B(−3, 5) (II), C(−4, −5) (III), D(4, −2) (IV).',
          'A ∈ Q I, B ∈ Q II, C ∈ Q III, D ∈ Q IV',
          'A \\in \\text{I},\\quad B \\in \\text{II},\\quad C \\in \\text{III},\\quad D \\in \\text{IV}'
        ),
        step(
          'Understand Deeply — The x-coordinate (abscissa) gives the horizontal distance from the y-axis, and the y-coordinate (ordinate) gives the vertical distance from the x-axis.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — x-ஆயத்தொலை y-அச்சிலிருந்தான கிடைமட்டத் தொலைவையும், y-ஆயத்தொலை x-அச்சிலிருந்தான செங்குத்துத் தொலைவையும் குறிக்கின்றன.',
          'Plotted A, B, C, D in Quadrants I–IV',
          '\\text{Plotted } A, B, C, D'
        )
      ],
      answer: 'A(2, 4) in I, B(−3, 5) in II, C(−4, −5) in III, D(4, −2) in IV.',
      answerTa: 'A(2, 4) (I), B(−3, 5) (II), C(−4, −5) (III), D(4, −2) (IV).',
      answerLatex: 'A(2,4)\\text{ (I)},\\ B(-3,5)\\text{ (II)},\\ C(-4,-5)\\text{ (III)},\\ D(4,-2)\\text{ (IV)}'
    },

    // Example 5.3
    {
      n: 3,
      ref: makeRef(192, 198, 205, 211),
      title: { en: 'Plotting Vertices and Identifying a Rectangle', ta: 'புள்ளிகளைக் குறித்து உருவாகும் வடிவத்தைக் கண்டறிதல்' },
      q: {
        en: 'Plot the following points A(2, 1.5), B(−2, 1.5), C(−2, −1.5), D(2, −1.5) in the Cartesian plane. Discuss the type of the diagram by joining all the points taken in order.',
        ta: 'A(2, 1.5), B(−2, 1.5), C(−2, −1.5), D(2, −1.5) ஆகிய புள்ளிகளைக் கார்ட்டீசியன் தளத்தில் குறித்து வரிசையாக இணைக்கும்போது கிடைக்கும் வடிவத்தின் வகையைக் கூறுக.'
      },
      diagram: { kind: 'plot', example: '5.3' },
      difficulty: { level: 'easy', basis: 'Plotting symmetric points in all four quadrants to form a rectangle.' },
      steps: [
        step(
          'Quick Solution Plan: Plot A, B, C, D in Quadrants I, II, III, IV respectively and join A–B–C–D–A.',
          'விரைவுத் தீர்வு: A, B, C, D ஆகியவற்றை முறையே I, II, III, IV கால்பகுதிகளில் குறித்து வரிசையாக இணைக்கவும்.',
          'A(2, 1.5), B(−2, 1.5), C(−2, −1.5), D(2, −1.5)',
          'A(2,1.5),\\ B(-2,1.5),\\ C(-2,-1.5),\\ D(2,-1.5)'
        ),
        step(
          'AB and CD are horizontal segments of length 2 − (−2) = 4 units; BC and DA are vertical segments of length 1.5 − (−1.5) = 3 units, meeting at right angles.',
          'AB = CD = 4 அலகுகள் (கிடைமட்டம்) மற்றும் BC = DA = 3 அலகுகள் (செங்குத்து) என்பதால் கோணங்கள் 90° ஆகும்.',
          'AB = CD = 4, BC = DA = 3 ⇒ ABCD is a rectangle',
          'AB = CD = 4, \\qquad BC = DA = 3 \\implies ABCD \\text{ is a rectangle}'
        ),
        step(
          'Understand Deeply — Because horizontal and vertical segments are perpendicular and opposite sides are equal (4 ≠ 3), ABCD is a rectangle of area 4 × 3 = 12 sq. units.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கிடைமட்ட மற்றும் செங்குத்துக் கோடுகள் செங்குத்தாக வெட்டுவதாலும், 4 ≠ 3 என்பதாலும் ABCD ஒரு செவ்வகம் ஆகும் (பரப்பு = 12 ச.அ).',
          'ABCD is a rectangle',
          'ABCD \\text{ is a rectangle}'
        )
      ],
      answer: 'ABCD is a rectangle (length = 4 units, breadth = 3 units).',
      answerTa: 'ABCD ஒரு செவ்வகம் ஆகும் (நீளம் = 4 அலகுகள், அகலம் = 3 அலகுகள்).',
      answerLatex: 'ABCD \\text{ is a rectangle (length } 4, \\text{ breadth } 3\\text{).}'
    },

    // Example 5.4
    {
      n: 4,
      ref: makeRef(198, 204, 212, 218),
      title: { en: 'Distance Between (−4, 3) and (2, −3)', ta: '(−4, 3) மற்றும் (2, −3) புள்ளிகளுக்கு இடைப்பட்ட தொலைவு' },
      q: {
        en: 'Find the distance between the points (−4, 3) and (2, −3).',
        ta: '(−4, 3) மற்றும் (2, −3) ஆகிய புள்ளிகளுக்கு இடையே உள்ள தொலைவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Direct substitution into the distance formula.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute (x₁, y₁) = (−4, 3) and (x₂, y₂) = (2, −3) into d = √((x₂ − x₁)² + (y₂ − y₁)²).',
          'விரைவுத் தீர்வு: d = √((x₂ − x₁)² + (y₂ − y₁)²) என்ற தொலைவுச் சூத்திரத்தில் (−4, 3) மற்றும் (2, −3) ஆகியவற்றைப் பிரதியிடுக.',
          'd = √((x₂ − x₁)² + (y₂ − y₁)²)',
          'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'
        ),
        step(
          'Compute Δx = 2 − (−4) = 6 and Δy = −3 − 3 = −6, then simplify √(36 + 36) = √72 = 6√2.',
          'Δx = 2 − (−4) = 6 மற்றும் Δy = −3 − 3 = −6; எனவே d = √(36 + 36) = 6√2.',
          'd = √(6² + (−6)²) = √72 = 6√2',
          'd = \\sqrt{(2 - (-4))^2 + (-3 - 3)^2} = \\sqrt{6^2 + (-6)^2} = \\sqrt{36 \\times 2} = 6\\sqrt{2}'
        ),
        step(
          'Understand Deeply — Squaring (−6)² gives +36, so distance is always non-negative.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (−6)² = +36 என்பதால் தொலைவு எப்போதும் குறையற்றதாகவே இருக்கும்.',
          '6√2 units',
          '6\\sqrt{2}'
        )
      ],
      answer: '6√2',
      answerTa: '6√2',
      answerLatex: '6\\sqrt{2}'
    },

    // Example 5.5
    {
      n: 5,
      ref: makeRef(198, 204, 212, 218),
      title: { en: 'Collinearity Using Distance Formula', ta: 'தொலைவுச் சூத்திரம் மூலம் ஒரே நேர்க்கோட்டில் அமையும் புள்ளிகள்' },
      q: {
        en: 'Show that the points A(3, 1), B(6, 4) and C(8, 6) lie on a straight line.',
        ta: 'A(3, 1), B(6, 4) மற்றும் C(8, 6) ஆகிய புள்ளிகள் ஒரே நேர்க்கோட்டில் அமையும் எனக் காட்டுக.'
      },
      difficulty: { level: 'easy', basis: 'Showing AB + BC = AC using simplified surds 3√2 + 2√2 = 5√2.' },
      steps: [
        step(
          'Quick Solution Plan: Compute AB, BC, and AC using the distance formula and verify that the two shorter distances add up to the longest distance.',
          'விரைவுத் தீர்வு: AB, BC, AC ஆகிய தொலைவுகளைக் கண்டு AB + BC = AC எனக் காட்டுக.',
          'Collinear iff AB + BC = AC',
          '\\text{Collinear} \\iff AB + BC = AC'
        ),
        step(
          'Compute all three distances: AB = √18 = 3√2, BC = √8 = 2√2, AC = √50 = 5√2.',
          'AB = √18 = 3√2, BC = √8 = 2√2, AC = √50 = 5√2.',
          'AB = 3√2, BC = 2√2, AC = 5√2',
          '\\begin{aligned} AB &= \\sqrt{(6-3)^2 + (4-1)^2} = \\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt{2} \\\\ BC &= \\sqrt{(8-6)^2 + (6-4)^2} = \\sqrt{4 + 4} = \\sqrt{8} = 2\\sqrt{2} \\\\ AC &= \\sqrt{(8-3)^2 + (6-1)^2} = \\sqrt{25 + 25} = \\sqrt{50} = 5\\sqrt{2} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Since AB + BC = 3√2 + 2√2 = 5√2 = AC, there is no triangle bending at B; A, B, and C lie on one straight line.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — AB + BC = 3√2 + 2√2 = 5√2 = AC என்பதால் A, B, C ஒரே நேர்க்கோட்டில் அமைகின்றன.',
          'AB + BC = AC ⇒ collinear',
          'AB + BC = 3\\sqrt{2} + 2\\sqrt{2} = 5\\sqrt{2} = AC'
        )
      ],
      answer: 'Shown: AB + BC = 3√2 + 2√2 = 5√2 = AC, so A, B, and C lie on a straight line.',
      answerTa: 'காட்டப்பட்டது: AB + BC = 3√2 + 2√2 = 5√2 = AC என்பதால் A, B, C ஒரே நேர்க்கோட்டில் அமைகின்றன.',
      answerLatex: 'AB + BC = AC = 5\\sqrt{2} \\implies \\text{collinear.}'
    },

    // Example 5.6
    {
      n: 6,
      ref: makeRef(199, 205, 212, 218),
      title: { en: 'Verifying a Right-Angled Triangle', ta: 'செங்கோண முக்கோணத்தின் முனைகள் எனக் காட்டுதல்' },
      q: {
        en: 'Show that the points A(7, 10), B(−2, 5), C(3, −4) are the vertices of a right-angled triangle.',
        ta: 'A(7, 10), B(−2, 5), C(3, −4) ஆகிய புள்ளிகள் ஒரு செங்கோண முக்கோணத்தின் முனைகள் எனக் காட்டுக.'
      },
      difficulty: { level: 'medium', basis: 'Computing AB², BC², AC² and verifying AB² + BC² = AC².' },
      steps: [
        step(
          'Quick Solution Plan: Compute AB², BC², and AC² using the distance formula, then check the converse of Pythagoras’ theorem.',
          'விரைவுத் தீர்வு: AB², BC², AC² ஆகியவற்றைக் கணக்கிட்டு பிதாகரஸ் தேற்ற மறுதலையைச் சரிபார்க்கவும்.',
          'd² = (x₂ − x₁)² + (y₂ − y₁)²',
          'd^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2'
        ),
        step(
          'Compute AB² = (−9)² + (−5)² = 106, BC² = 5² + (−9)² = 106, and AC² = (−4)² + (−14)² = 16 + 196 = 212.',
          'AB² = 81 + 25 = 106, BC² = 25 + 81 = 106, AC² = 16 + 196 = 212.',
          'AB² = 106, BC² = 106, AC² = 212',
          '\\begin{aligned} AB^2 &= (-2 - 7)^2 + (5 - 10)^2 = 81 + 25 = 106 \\\\ BC^2 &= (3 - (-2))^2 + (-4 - 5)^2 = 25 + 81 = 106 \\\\ AC^2 &= (3 - 7)^2 + (-4 - 10)^2 = 16 + 196 = 212 \\end{aligned}'
        ),
        step(
          'Check: AB² + BC² = 106 + 106 = 212 = AC², so ∠B = 90°.',
          'AB² + BC² = 106 + 106 = 212 = AC² என்பதால் ∠B = 90°.',
          'AB² + BC² = AC² ⇒ right-angled at B',
          'AB^2 + BC^2 = 106 + 106 = 212 = AC^2 \\implies \\angle B = 90^{\\circ}'
        ),
        step(
          'Understand Deeply — Notice AB = BC = √106 as well, so △ABC is an isosceles right-angled triangle at B.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — AB = BC = √106 என்பதால் △ABC ஓர் இருசமபக்கச் செங்கோண முக்கோணமாகும்.',
          '△ABC is right-angled at B',
          '\\triangle ABC \\text{ is right-angled at } B'
        )
      ],
      answer: 'Shown: AB² + BC² = 106 + 106 = 212 = AC², so △ABC is a right-angled triangle at B.',
      answerTa: 'காட்டப்பட்டது: AB² + BC² = 212 = AC² என்பதால் △ABC ஒரு செங்கோண முக்கோணமாகும்.',
      answerLatex: 'AB^2 + BC^2 = AC^2 \\implies \\triangle ABC \\text{ is right-angled at } B.'
    },

    // Example 5.7
    {
      n: 7,
      ref: makeRef(200, 206, 213, 219),
      title: { en: 'Verifying Vertices of a Parallelogram', ta: 'இணைகரத்தின் முனைகள் எனக் காட்டுதல்' },
      q: {
        en: 'Show that the points A(−4, −3), B(3, 1), C(3, 6), D(−4, 2) taken in that order form the vertices of a parallelogram.',
        ta: 'A(−4, −3), B(3, 1), C(3, 6), D(−4, 2) ஆகிய புள்ளிகள் வரிசையாக ஓர் இணைகரத்தின் முனைகளாகும் எனக் காட்டுக.'
      },
      difficulty: { level: 'medium', basis: 'Computing all four side lengths to verify AB = CD and BC = DA.' },
      steps: [
        step(
          'Quick Solution Plan: Compute the four side lengths AB, BC, CD, and DA; if opposite sides are equal (AB = CD and BC = DA), ABCD is a parallelogram.',
          'விரைவுத் தீர்வு: AB, BC, CD, DA ஆகிய நான்கு பக்க அளவுகளையும் கண்டு AB = CD மற்றும் BC = DA எனக் காட்டுக.',
          'Opposite sides equal ⇒ parallelogram',
          'AB = CD \\text{ and } BC = DA \\implies \\text{parallelogram}'
        ),
        step(
          'Compute each side length using the distance formula.',
          'தொலைவுச் சூத்திரம் மூலம் நான்கு பக்கங்களின் நீளங்களைக் காண்க.',
          'AB = √65, BC = 5, CD = √65, DA = 5',
          '\\begin{aligned} AB &= \\sqrt{(3+4)^2 + (1+3)^2} = \\sqrt{49 + 16} = \\sqrt{65} \\\\ BC &= \\sqrt{(3-3)^2 + (6-1)^2} = \\sqrt{0 + 25} = 5 \\\\ CD &= \\sqrt{(-4-3)^2 + (2-6)^2} = \\sqrt{49 + 16} = \\sqrt{65} \\\\ DA &= \\sqrt{(-4+4)^2 + (2+3)^2} = \\sqrt{0 + 25} = 5 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Since AB = CD = √65 and BC = DA = 5, opposite sides are equal (and the points are not collinear), so ABCD is a parallelogram.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — AB = CD = √65 மற்றும் BC = DA = 5 என எதிர்ப் பக்கங்கள் சமமாக உள்ளதால் ABCD ஓர் இணைகரம் ஆகும்.',
          'AB = CD and BC = DA ⇒ parallelogram',
          'AB = CD \\quad \\text{and} \\quad BC = DA'
        )
      ],
      answer: 'Shown: AB = CD = √65 and BC = DA = 5, so ABCD is a parallelogram.',
      answerTa: 'காட்டப்பட்டது: AB = CD = √65 மற்றும் BC = DA = 5 என்பதால் ABCD ஓர் இணைகரம் ஆகும்.',
      answerLatex: 'AB = CD = \\sqrt{65}, \\quad BC = DA = 5 \\implies ABCD \\text{ is a parallelogram.}'
    },

    // Example 5.8
    {
      n: 8,
      ref: makeRef(200, 206, 213, 219),
      title: { en: 'Distance from (7, 3) to a Point on the x-Axis', ta: '(7, 3)-க்கும் x-அச்சின் மீதுள்ள புள்ளிக்கும் இடைப்பட்ட தொலைவு' },
      q: {
        en: 'Calculate the distance between the points A(7, 3) and B which lies on the x-axis whose abscissa is 11.',
        ta: 'A(7, 3) மற்றும் x-அச்சின் மீது அமைந்து, கிடைத்தொலைவு (abscissa) 11 கொண்ட புள்ளி B ஆகியவற்றிற்கு இடையே உள்ள தொலைவைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Recognizing B = (11, 0) and applying distance formula.' },
      steps: [
        step(
          'Quick Solution Plan: Every point on the x-axis has y-coordinate 0, so B = (11, 0). Apply the distance formula to A(7, 3) and B(11, 0).',
          'விரைவுத் தீர்வு: x-அச்சின் மீதுள்ள புள்ளியின் y-ஆயத்தொலை 0 என்பதால் B = (11, 0). இப்போது A(7, 3), B(11, 0) இடையேயான தொலைவைக் காண்க.',
          'B = (11, 0)',
          'B = (11, 0)'
        ),
        step(
          'Compute AB = √((11 − 7)² + (0 − 3)²) = √(4² + (−3)²) = √(16 + 9) = √25 = 5.',
          'AB = √((11 − 7)² + (0 − 3)²) = √(16 + 9) = √25 = 5.',
          'AB = 5',
          'AB = \\sqrt{(11 - 7)^2 + (0 - 3)^2} = \\sqrt{4^2 + (-3)^2} = \\sqrt{25} = 5'
        ),
        step(
          'Understand Deeply — Notice the 3-4-5 Pythagorean triple (Δx = 4, |Δy| = 3 ⇒ distance = 5).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இங்கு (3, 4, 5) பிதாகரஸ் மூன்றன் தொகுதி உருவாகிறது.',
          '5 units',
          'AB = 5'
        )
      ],
      answer: '5',
      answerTa: '5',
      answerLatex: '5'
    },

    // Example 5.9
    {
      n: 9,
      ref: makeRef(201, 207, 214, 220),
      title: { en: 'Finding Unknown Coordinate from Equal Distances PQ = QR', ta: 'PQ = QR எனில் தெரியாத ஆயத்தொலை a காணுதல்' },
      q: {
        en: 'Find the value of ‘a’ such that PQ = QR where P, Q, and R are the points whose coordinates are (6, −1), (1, 3) and (a, 8) respectively.',
        ta: 'P(6, −1), Q(1, 3), R(a, 8) ஆகிய புள்ளிகளுக்கு PQ = QR எனில், ‘a’-இன் மதிப்பைக் காண்க.'
      },
      difficulty: { level: 'medium', basis: 'Equating PQ² = QR² and solving (a − 1)² = 16 for both roots.' },
      steps: [
        step(
          'Quick Solution Plan: Compute PQ and QR using the distance formula, set PQ = QR, square both sides, and solve for both values of a.',
          'விரைவுத் தீர்வு: PQ மற்றும் QR தொலைவுகளைக் கண்டு PQ = QR என வைத்து இருபுறமும் வர்க்கப்படுத்தி a-இன் இரு மதிப்புகளையும் காண்க.',
          'PQ = √41, QR = √((a − 1)² + 25)',
          'PQ = \\sqrt{(1-6)^2 + (3+1)^2} = \\sqrt{41}, \\qquad QR = \\sqrt{(a-1)^2 + (8-3)^2} = \\sqrt{(a-1)^2 + 25}'
        ),
        step(
          'Equate and square: (a − 1)² + 25 = 41 ⇒ (a − 1)² = 16 ⇒ a − 1 = ±4.',
          'இருபுறமும் வர்க்கப்படுத்த: (a − 1)² + 25 = 41 ⇒ (a − 1)² = 16 ⇒ a − 1 = ±4.',
          'a = 1 + 4 = 5 or a = 1 − 4 = −3',
          '\\begin{aligned} (a - 1)^2 + 25 &= 41 \\\\ (a - 1)^2 &= 16 \\implies a - 1 = \\pm 4 \\\\ a &= 5 \\quad \\text{or} \\quad a = -3 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Geometrically, there are two points on the horizontal line y = 8 at distance √41 from Q(1, 3): one 4 units right (5, 8) and one 4 units left (−3, 8).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — Q(1, 3)-இலிருந்து √41 தொலைவில் y = 8 என்ற கோட்டில் இரு புள்ளிகள் (5, 8) மற்றும் (−3, 8) அமைகின்றன.',
          'a = 5 or a = −3',
          'a = 5 \\quad \\text{or} \\quad a = -3'
        )
      ],
      answer: 'a = 5 or a = −3.',
      answerTa: 'a = 5 அல்லது a = −3.',
      answerLatex: 'a = 5 \\quad \\text{or} \\quad a = -3'
    },

    // Example 5.10
    {
      n: 10,
      ref: makeRef(201, 207, 214, 220),
      title: { en: 'Point on Positive x-Axis Dividing AB in Ratio 1 : 2', ta: 'AB-ஐ 1 : 2 என்ற விகிதத்தில் பிரிக்கும் x-அச்சுப் புள்ளி' },
      q: {
        en: 'Let A(2, 2), B(8, −4) be two given points in a plane. If a point P lies on the X-axis (in positive side), and divides AB in the ratio 1 : 2, then find the coordinates of P.',
        ta: 'A(2, 2), B(8, −4) ஆகிய இரு புள்ளிகளை இணைக்கும் கோட்டுத்துண்டை மிகை x-அச்சின் மீதுள்ள P என்ற புள்ளி 1 : 2 என்ற விகிதத்தில் பிரித்தால், P-இன் ஆயத்தொலைகளைக் காண்க.'
      },
      difficulty: { level: 'medium', basis: 'Using AP/PB = 1/2 ⇒ 4AP² = BP² and selecting the positive root x = 4.' },
      steps: [
        step(
          'Quick Solution Plan: Let P = (x, 0) with x > 0. Since AP : PB = 1 : 2, we have 2AP = BP ⇒ 4AP² = BP². Solve for x > 0.',
          'விரைவுத் தீர்வு: P = (x, 0) (x > 0) என்க. AP : PB = 1 : 2 என்பதால் 2AP = BP ⇒ 4AP² = BP² என வைத்து x > 0 காண்க.',
          'P = (x, 0), 2AP = BP ⇒ 4AP² = BP²',
          'P = (x, 0), \\qquad 4AP^2 = BP^2'
        ),
        step(
          'Substitute AP² = (x − 2)² + 4 = x² − 4x + 8 and BP² = (x − 8)² + 16 = x² − 16x + 80.',
          'AP² = x² − 4x + 8 மற்றும் BP² = x² − 16x + 80 எனப் பிரதியிடுக.',
          '4(x² − 4x + 8) = x² − 16x + 80 ⇒ 3x² − 48 = 0 ⇒ x² = 16 ⇒ x = ±4',
          '\\begin{aligned} 4(x^2 - 4x + 8) &= x^2 - 16x + 80 \\\\ 4x^2 - 16x + 32 &= x^2 - 16x + 80 \\\\ 3x^2 &= 48 \\implies x^2 = 16 \\implies x = \\pm 4 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Because P lies on the positive x-axis, x = +4 (rejecting −4), giving P(4, 0). Notice P(4, 0) also matches the section formula ((1·8 + 2·2)/3, (1·(−4) + 2·2)/3) = (4, 0).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — P மிகை x-அச்சில் உள்ளதால் x = +4 மட்டுமே ஏற்புடையது; எனவே P(4, 0).',
          'P = (4, 0)',
          'P = (4, 0)'
        )
      ],
      answer: 'P(4, 0)',
      answerTa: 'P(4, 0)',
      answerLatex: 'P(4, 0)'
    },

    // Example 5.11
    {
      n: 11,
      ref: makeRef(202, 208, 215, 221),
      title: { en: 'Showing (4, 3) is the Centre of a Circle', ta: '(4, 3) ஒரு வட்டத்தின் மையம் எனக் காட்டுதல்' },
      q: {
        en: 'Show that (4, 3) is the centre of the circle passing through the points (9, 3), (7, −1), (−1, 3). Also find its radius.',
        ta: '(9, 3), (7, −1), (−1, 3) ஆகிய புள்ளிகள் வழியே செல்லும் வட்டத்தின் மையம் (4, 3) எனக் காட்டுக. மேலும் அதன் ஆரத்தைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Verifying PA = PB = PC = 5.' },
      steps: [
        step(
          'Quick Solution Plan: Let P(4, 3), A(9, 3), B(7, −1), C(−1, 3). Compute PA, PB, and PC; if all three are equal, P is the centre and that common distance is the radius.',
          'விரைவுத் தீர்வு: PA, PB, PC ஆகிய தொலைவுகளைக் கணக்கிடுக; மூன்றும் சமமாக இருந்தால் P வட்ட மையம் மற்றும் அந்தத் தொலைவு ஆரமாகும்.',
          'PA = PB = PC ⇒ P is the centre',
          'PA = PB = PC = r'
        ),
        step(
          'Compute all three distances: PA = 5, PB = 5, PC = 5.',
          'PA = 5, PB = 5, PC = 5 எனக் கணக்கிடுக.',
          'PA = √25 = 5, PB = √25 = 5, PC = √25 = 5',
          '\\begin{aligned} PA &= \\sqrt{(4-9)^2 + (3-3)^2} = \\sqrt{25 + 0} = 5 \\\\ PB &= \\sqrt{(4-7)^2 + (3+1)^2} = \\sqrt{9 + 16} = 5 \\\\ PC &= \\sqrt{(4+1)^2 + (3-3)^2} = \\sqrt{25 + 0} = 5 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Three non-collinear points uniquely determine a circle; since PA = PB = PC = 5, (4, 3) is its centre and the radius is 5 units.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மூன்று புள்ளிகளும் (4, 3)-இலிருந்து சம தொலைவு 5-இல் உள்ளதால் (4, 3) வட்ட மையம் மற்றும் ஆரம் = 5 ஆகும்.',
          'Centre = (4, 3), Radius = 5',
          '\\text{Centre } = (4, 3), \\qquad \\text{Radius } = 5'
        )
      ],
      answer: 'Shown: PA = PB = PC = 5, so (4, 3) is the centre and radius = 5.',
      answerTa: 'காட்டப்பட்டது: PA = PB = PC = 5 என்பதால் (4, 3) வட்ட மையம் மற்றும் ஆரம் = 5.',
      answerLatex: 'PA = PB = PC = 5 \\implies \\text{radius } = 5.'
    },

    // Example 5.12
    {
      n: 12,
      ref: makeRef(205, 211, 219, 225),
      title: { en: 'Finding One Endpoint of a Diameter from Centre and Other End', ta: 'வட்ட மையம் மற்றும் விட்டத்தின் ஒரு முனையிலிருந்து மறு முனை காணுதல்' },
      q: {
        en: 'The point (3, −4) is the centre of a circle. If AB is a diameter of the circle and B is (5, −6), find the coordinates of A.',
        ta: '(3, −4) என்பது ஒரு வட்டத்தின் மையம். AB என்பது வட்டத்தின் விட்டம் மற்றும் B என்பது (5, −6) எனில், A-இன் ஆயத்தொலைகளைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Using midpoint formula ((x₁+5)/2, (y₁−6)/2) = (3, −4).' },
      steps: [
        step(
          'Quick Solution Plan: The centre (3, −4) is the midpoint of diameter AB. Set ((x₁ + 5)/2, (y₁ − 6)/2) = (3, −4) and solve for (x₁, y₁).',
          'விரைவுத் தீர்வு: வட்ட மையம் (3, −4) என்பது விட்டம் AB-இன் நடுப்புள்ளி என்பதால் நடுப்புள்ளிச் சூத்திரத்தில் பிரதியிட்டு A(x₁, y₁) காண்க.',
          'Midpoint of AB = (3, −4)',
          '\\left(\\dfrac{x_1 + 5}{2},\\ \\dfrac{y_1 - 6}{2}\\right) = (3, -4)'
        ),
        step(
          'Equate x- and y-coordinates: (x₁ + 5)/2 = 3 ⇒ x₁ = 1, and (y₁ − 6)/2 = −4 ⇒ y₁ = −2.',
          'x மற்றும் y ஆயத்தொலைகளைச் சமப்படுத்த: x₁ + 5 = 6 ⇒ x₁ = 1; y₁ − 6 = −8 ⇒ y₁ = −2.',
          'x₁ = 1, y₁ = −2 ⇒ A = (1, −2)',
          '\\begin{aligned} \\dfrac{x_1 + 5}{2} &= 3 \\implies x_1 = 6 - 5 = 1 \\\\ \\dfrac{y_1 - 6}{2} &= -4 \\implies y_1 = -8 + 6 = -2 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Check midpoint of (1, −2) and (5, −6): ((1+5)/2, (−2−6)/2) = (3, −4).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: (1, −2) மற்றும் (5, −6)-இன் நடுப்புள்ளி (3, −4).',
          'A(1, −2)',
          'A(1, -2)'
        )
      ],
      answer: 'A(1, −2)',
      answerTa: 'A(1, −2)',
      answerLatex: 'A(1, -2)'
    },

    // Example 5.13
    {
      n: 13,
      ref: makeRef(206, 212, 219, 225),
      title: { en: 'Finding Missing Coordinates in a Parallelogram', ta: 'இணைகரத்தின் முனைகளில் தெரியாத x, y காணுதல்' },
      q: {
        en: 'If (x, 3), (6, y), (8, 2) and (9, 4) are the vertices of a parallelogram taken in order, then find the value of x and y.',
        ta: '(x, 3), (6, y), (8, 2) மற்றும் (9, 4) என்பன வரிசையாக ஓர் இணைகரத்தின் முனைகள் எனில், x மற்றும் y-இன் மதிப்புகளைக் காண்க.'
      },
      diagram: { kind: 'geometry', example: '5.13' },
      difficulty: { level: 'easy', basis: 'Equating midpoints of diagonals AC and BD.' },
      steps: [
        step(
          'Quick Solution Plan: In parallelogram ABCD, diagonals AC and BD bisect each other, so Midpoint(AC) = Midpoint(BD).',
          'விரைவுத் தீர்வு: இணைகரத்தின் மூலைவிட்டங்கள் ஒன்றையொன்று இருசமக்கூறிடும் என்பதால் AC-இன் நடுப்புள்ளி = BD-இன் நடுப்புள்ளி எனக் கொண்டு x, y காண்க.',
          'Midpoint(AC) = Midpoint(BD)',
          '\\left(\\dfrac{x + 8}{2},\\ \\dfrac{3 + 2}{2}\\right) = \\left(\\dfrac{6 + 9}{2},\\ \\dfrac{y + 4}{2}\\right)'
        ),
        step(
          'Equate x-coordinates and y-coordinates: x + 8 = 15 ⇒ x = 7, and 5 = y + 4 ⇒ y = 1.',
          'ஆயத்தொலைகளைச் சமப்படுத்த: x + 8 = 15 ⇒ x = 7 மற்றும் 5 = y + 4 ⇒ y = 1.',
          'x = 7, y = 1',
          'x + 8 = 15 \\implies x = 7, \\qquad y + 4 = 5 \\implies y = 1'
        ),
        step(
          'Understand Deeply — Both diagonals meet at their common midpoint (7.5, 2.5).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு மூலைவிட்டங்களும் (7.5, 2.5) என்ற ஒரே நடுப்புள்ளியில் சந்திக்கின்றன.',
          'x = 7, y = 1',
          'x = 7, \\qquad y = 1'
        )
      ],
      answer: 'x = 7, y = 1.',
      answerTa: 'x = 7, y = 1.',
      answerLatex: 'x = 7, \\qquad y = 1'
    },

    // Example 5.14
    {
      n: 14,
      ref: makeRef(206, 212, 220, 226),
      title: { en: 'Dividing a Line Segment into Four Equal Parts', ta: 'ஒரு கோட்டுத்துண்டை நான்கு சமபாகங்களாகப் பிரிக்கும் புள்ளிகள்' },
      q: {
        en: 'Find the points which divide the line segment joining A(−11, 4) and B(9, 8) into four equal parts.',
        ta: 'A(−11, 4) மற்றும் B(9, 8) ஆகிய புள்ளிகளை இணைக்கும் கோட்டுத்துண்டை நான்கு சமபாகங்களாகப் பிரிக்கும் புள்ளிகளைக் காண்க.'
      },
      diagram: { kind: 'geometry', example: '5.14' },
      difficulty: { level: 'easy', basis: 'Applying the midpoint formula three times (Q = mid(AB), P = mid(AQ), R = mid(QB)).' },
      steps: [
        step(
          'Quick Solution Plan: Let P, Q, R divide AB into 4 equal parts. Then Q is the midpoint of AB, P is the midpoint of AQ, and R is the midpoint of QB.',
          'விரைவுத் தீர்வு: P, Q, R என்பன AB-ஐ 4 சமபாகங்களாகப் பிரிக்கின்றன எனில், Q என்பது AB-இன் நடுப்புள்ளி, P என்பது AQ-இன் நடுப்புள்ளி, R என்பது QB-இன் நடுப்புள்ளி ஆகும்.',
          'Q = mid(AB), P = mid(AQ), R = mid(QB)',
          'Q = \\text{mid}(AB), \\quad P = \\text{mid}(AQ), \\quad R = \\text{mid}(QB)'
        ),
        step(
          'Find Q = ((−11 + 9)/2, (4 + 8)/2) = (−1, 6).',
          'Q = ((−11 + 9)/2, (4 + 8)/2) = (−1, 6).',
          'Q = (−1, 6)',
          'Q = \\left(\\dfrac{-11 + 9}{2},\\ \\dfrac{4 + 8}{2}\\right) = (-1, 6)'
        ),
        step(
          'Find P = midpoint of A(−11, 4) and Q(−1, 6), and R = midpoint of Q(−1, 6) and B(9, 8).',
          'P = AQ-இன் நடுப்புள்ளி மற்றும் R = QB-இன் நடுப்புள்ளி காண்க.',
          'P = (−6, 5), R = (4, 7)',
          '\\begin{aligned} P &= \\left(\\dfrac{-11 + (-1)}{2},\\ \\dfrac{4 + 6}{2}\\right) = (-6, 5) \\\\ R &= \\left(\\dfrac{-1 + 9}{2},\\ \\dfrac{6 + 8}{2}\\right) = (4, 7) \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice the arithmetic progression from A to B: x increases by +5 each step (−11, −6, −1, 4, 9) and y increases by +1 each step (4, 5, 6, 7, 8).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒவ்வொரு படியிலும் x மதிப்பு +5 எனவும் (−11, −6, −1, 4, 9) y மதிப்பு +1 எனவும் (4, 5, 6, 7, 8) சமமாக உயர்கிறது.',
          '(−6, 5), (−1, 6), (4, 7)',
          '(-6, 5), \\quad (-1, 6), \\quad (4, 7)'
        )
      ],
      answer: '(−6, 5), (−1, 6), and (4, 7).',
      answerTa: '(−6, 5), (−1, 6) மற்றும் (4, 7).',
      answerLatex: '(-6, 5), \\quad (-1, 6), \\quad (4, 7)'
    },

    // Example 5.15
    {
      n: 15,
      ref: makeRef(207, 213, 221, 227),
      title: { en: 'Finding Vertices of a Triangle from Its Midpoints', ta: 'பக்கங்களின் நடுப்புள்ளிகளிலிருந்து முக்கோணத்தின் முனைகள் காணுதல்' },
      q: {
        en: 'The mid-points of the sides of a triangle are (5, 1), (3, −5) and (−5, −1). Find the coordinates of the vertices of the triangle.',
        ta: 'ஒரு முக்கோணத்தின் பக்கங்களின் நடுப்புள்ளிகள் (5, 1), (3, −5) மற்றும் (−5, −1) எனில், அம்முக்கோணத்தின் முனைகளின் ஆயத்தொலைகளைக் காண்க.'
      },
      difficulty: { level: 'difficult', basis: 'Solving two 3×3 systems for x₁, x₂, x₃ and y₁, y₂, y₃.' },
      steps: [
        step(
          'Quick Solution Plan: Write the three midpoint equations for x-coordinates and three for y-coordinates, add all three to find the total sum, then subtract each pair.',
          'விரைவுத் தீர்வு: x மற்றும் y ஆயத்தொலைகளுக்கு மும்மூன்று நடுப்புள்ளிச் சமன்பாடுகளை எழுதி, மூன்றையும் கூட்டிப் பின்னர் ஒவ்வொரு சமன்பாட்டையும் கழித்து முனைகளைக் காண்க.',
          'x₁+x₂=10, x₂+x₃=6, x₃+x₁=−10; y₁+y₂=2, y₂+y₃=−10, y₃+y₁=−2',
          '\\begin{aligned} x_1 + x_2 &= 10, & x_2 + x_3 &= 6, & x_3 + x_1 &= -10 \\\\ y_1 + y_2 &= 2, & y_2 + y_3 &= -10, & y_3 + y_1 &= -2 \\end{aligned}'
        ),
        step(
          'Add the three x-equations: 2(x₁ + x₂ + x₃) = 6 ⇒ x₁ + x₂ + x₃ = 3. Subtract each pair to get x₃ = −7, x₁ = −3, x₂ = 13.',
          'x-சமன்பாடுகளைக் கூட்ட: x₁ + x₂ + x₃ = 3. எனவே x₃ = −7, x₁ = −3, x₂ = 13.',
          'x₁ = −3, x₂ = 13, x₃ = −7',
          'x_1 + x_2 + x_3 = 3 \\implies x_1 = -3, \\quad x_2 = 13, \\quad x_3 = -7'
        ),
        step(
          'Add the three y-equations: 2(y₁ + y₂ + y₃) = −10 ⇒ y₁ + y₂ + y₃ = −5. Subtract each pair to get y₃ = −7, y₁ = 5, y₂ = −3.',
          'y-சமன்பாடுகளைக் கூட்ட: y₁ + y₂ + y₃ = −5. எனவே y₃ = −7, y₁ = 5, y₂ = −3.',
          'y₁ = 5, y₂ = −3, y₃ = −7',
          'y_1 + y_2 + y_3 = -5 \\implies y_1 = 5, \\quad y_2 = -3, \\quad y_3 = -7'
        ),
        step(
          'Understand Deeply — Notice the vertices are A(−3, 5), B(13, −3), C(−7, −7). Check midpoint of BC: ((13−7)/2, (−3−7)/2) = (3, −5).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முனைகள் A(−3, 5), B(13, −3), C(−7, −7). சரிபார்ப்பு: BC நடுப்புள்ளி = (3, −5).',
          'A(−3, 5), B(13, −3), C(−7, −7)',
          'A(-3, 5), \\qquad B(13, -3), \\qquad C(-7, -7)'
        )
      ],
      answer: 'The vertices are (−3, 5), (13, −3), and (−7, −7).',
      answerTa: 'முக்கோணத்தின் முனைகள் (−3, 5), (13, −3) மற்றும் (−7, −7) ஆகும்.',
      answerLatex: '(-3, 5), \\qquad (13, -3), \\qquad (-7, -7)'
    },

    // Example 5.16
    {
      n: 16,
      ref: makeRef(210, 216, 224, 230),
      title: { en: 'Points of Trisection of a Line Segment', ta: 'கோட்டுத்துண்டின் முப்பிரிவுப் புள்ளிகள்' },
      q: {
        en: 'Find the points of trisection of the line segment joining (−2, −1) and (4, 8).',
        ta: '(−2, −1) மற்றும் (4, 8) ஆகிய புள்ளிகளை இணைக்கும் கோட்டுத்துண்டின் முப்பிரிவுப் புள்ளிகளைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Applying section formula in ratios 1 : 2 and 2 : 1.' },
      steps: [
        step(
          'Quick Solution Plan: The two trisection points P and Q divide AB in ratios 1 : 2 and 2 : 1 respectively.',
          'விரைவுத் தீர்வு: முப்பிரிவுப் புள்ளிகள் P மற்றும் Q என்பன AB-ஐ முறையே 1 : 2 மற்றும் 2 : 1 என்ற விகிதங்களில் பிரிக்கும்.',
          'P divides AB in 1 : 2; Q divides AB in 2 : 1',
          'P: \\left(\\dfrac{x_2 + 2x_1}{3},\\ \\dfrac{y_2 + 2y_1}{3}\\right), \\qquad Q: \\left(\\dfrac{2x_2 + x_1}{3},\\ \\dfrac{2y_2 + y_1}{3}\\right)'
        ),
        step(
          'Compute P (1 : 2) and Q (2 : 1) for A(−2, −1) and B(4, 8).',
          'A(−2, −1) மற்றும் B(4, 8)-க்கு P மற்றும் Q புள்ளிகளைக் காண்க.',
          'P = (0, 2), Q = (2, 5)',
          '\\begin{aligned} P &= \\left(\\dfrac{4 + 2(-2)}{3},\\ \\dfrac{8 + 2(-1)}{3}\\right) = (0, 2) \\\\ Q &= \\left(\\dfrac{2(4) + (-2)}{3},\\ \\dfrac{2(8) + (-1)}{3}\\right) = (2, 5) \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice the equal steps along AB: (−2, −1) → (0, 2) → (2, 5) → (4, 8), adding (+2, +3) at each third.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (−2, −1) → (0, 2) → (2, 5) → (4, 8) என ஒவ்வொரு படியிலும் (+2, +3) சீராகக் கூடுகிறது.',
          '(0, 2) and (2, 5)',
          '(0, 2) \\quad \\text{and} \\quad (2, 5)'
        )
      ],
      answer: '(0, 2) and (2, 5).',
      answerTa: '(0, 2) மற்றும் (2, 5).',
      answerLatex: '(0, 2) \\quad \\text{and} \\quad (2, 5)'
    },

    // Example 5.17
    {
      n: 17,
      ref: makeRef(212, 218, 226, 232),
      title: { en: 'Section Formula: Internal Division in Ratio 3 : 2', ta: 'பிரிவுச் சூத்திரம்: 3 : 2 விகிதத்தில் உட்பிரிவு' },
      q: {
        en: 'Find the coordinates of the point which divides the line segment joining the points (3, 5) and (8, −10) internally in the ratio 3 : 2.',
        ta: '(3, 5) மற்றும் (8, −10) ஆகிய புள்ளிகளை இணைக்கும் கோட்டுத்துண்டை 3 : 2 என்ற விகிதத்தில் உட்புறமாகப் பிரிக்கும் புள்ளியின் ஆயத்தொலைகளைக் காண்க.'
      },
      diagram: { kind: 'plot', example: '5.17' },
      difficulty: { level: 'easy', basis: 'Direct substitution into the internal section formula.' },
      steps: [
        step(
          'Quick Solution Plan: Substitute (x₁, y₁) = (3, 5), (x₂, y₂) = (8, −10), and m : n = 3 : 2 into ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)).',
          'விரைவுத் தீர்வு: பிரிவுச் சூத்திரம் ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n))-இல் m = 3, n = 2 எனப் பிரதியிடுக.',
          'm = 3, n = 2',
          'P(x, y) = \\left(\\dfrac{mx_2 + nx_1}{m + n},\\ \\dfrac{my_2 + ny_1}{m + n}\\right)'
        ),
        step(
          'Compute P = ((3(8) + 2(3))/(3 + 2), (3(−10) + 2(5))/(3 + 2)) = (30/5, −20/5) = (6, −4).',
          'P = ((24 + 6)/5, (−30 + 10)/5) = (30/5, −20/5) = (6, −4).',
          'P = (6, −4)',
          'P = \\left(\\dfrac{3(8) + 2(3)}{3 + 2},\\ \\dfrac{3(-10) + 2(5)}{3 + 2}\\right) = \\left(\\dfrac{30}{5},\\ \\dfrac{-20}{5}\\right) = (6, -4)'
        ),
        step(
          'Understand Deeply — Notice m = 3 weights the farther endpoint B(8, −10) more heavily than n = 2 weights A(3, 5), placing P(6, −4) closer to B.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — m = 3 > n = 2 என்பதால் P(6, −4) புள்ளி B(8, −10)-க்கு அருகில் அமைகிறது.',
          '(6, −4)',
          '(6, -4)'
        )
      ],
      answer: '(6, −4)',
      answerTa: '(6, −4)',
      answerLatex: '(6, -4)'
    },

    // Example 5.18
    {
      n: 18,
      ref: makeRef(213, 219, 227, 233),
      title: { en: 'Finding the Ratio of Internal Division', ta: 'உட்புறமாகப் பிரிக்கும் விகிதம் காணுதல்' },
      q: {
        en: 'In what ratio does the point P(−2, 4) divide the line segment joining the points A(−3, 6) and B(1, −2) internally?',
        ta: 'A(−3, 6) மற்றும் B(1, −2) ஆகிய புள்ளிகளை இணைக்கும் கோட்டுத்துண்டை P(−2, 4) என்ற புள்ளி எந்த விகிதத்தில் உட்புறமாகப் பிரிக்கிறது?'
      },
      diagram: { kind: 'plot', example: '5.18' },
      difficulty: { level: 'easy', basis: 'Equating the x-coordinate of the section formula to −2.' },
      steps: [
        step(
          'Quick Solution Plan: Let P(−2, 4) divide AB in the ratio m : n. Equate the x-coordinate from the section formula to −2 and solve for m/n.',
          'விரைவுத் தீர்வு: P(−2, 4) என்பது AB-ஐ m : n என்ற விகிதத்தில் பிரிக்கிறது எனக் கொண்டு, x-ஆயத்தொலையை −2-க்குச் சமப்படுத்தி m : n காண்க.',
          '(m(1) + n(−3))/(m + n) = −2',
          '\\left(\\dfrac{m(1) + n(-3)}{m + n},\\ \\dfrac{m(-2) + n(6)}{m + n}\\right) = (-2, 4)'
        ),
        step(
          'Solve (m − 3n)/(m + n) = −2: m − 3n = −2m − 2n ⇒ 3m = n ⇒ m/n = 1/3.',
          '(m − 3n)/(m + n) = −2 ⇒ m − 3n = −2m − 2n ⇒ 3m = n ⇒ m : n = 1 : 3.',
          'm : n = 1 : 3',
          'm - 3n = -2m - 2n \\implies 3m = n \\implies \\dfrac{m}{n} = \\dfrac{1}{3} \\implies m : n = 1 : 3'
        ),
        step(
          'Understand Deeply — Check with the y-coordinate: (1(−2) + 3(6))/(1 + 3) = 16/4 = 4, confirming P(−2, 4) lies on AB.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — y-ஆயத்தொலைச் சரிபார்ப்பு: (1(−2) + 3(6))/4 = 16/4 = 4.',
          '1 : 3',
          '1 : 3'
        )
      ],
      answer: '1 : 3',
      answerTa: '1 : 3',
      answerLatex: '1 : 3'
    },

    // Example 5.19
    {
      n: 19,
      ref: makeRef(213, 219, 227, 233),
      title: { en: 'Finding Endpoint B from Section Point P and Ratio 1 : 6', ta: 'பிரிவுப் புள்ளி மற்றும் விகிதம் கொண்டு B-இன் ஆயத்தொலை காணுதல்' },
      q: {
        en: 'What are the coordinates of B if point P(−2, 3) divides the line segment joining A(−3, 5) and B internally in the ratio 1 : 6?',
        ta: 'A(−3, 5) மற்றும் B ஆகிய புள்ளிகளை இணைக்கும் கோட்டுத்துண்டை P(−2, 3) என்ற புள்ளி 1 : 6 என்ற விகிதத்தில் உட்புறமாகப் பிரித்தால், B-இன் ஆயத்தொலைகள் என்ன?'
      },
      difficulty: { level: 'easy', basis: 'Equating section formula with m=1, n=6 to (−2, 3) to solve for B(x₂, y₂).' },
      steps: [
        step(
          'Quick Solution Plan: Let B = (x₂, y₂). Apply the section formula with A(−3, 5) and ratio 1 : 6, equate to (−2, 3), and solve for x₂ and y₂.',
          'விரைவுத் தீர்வு: B = (x₂, y₂) என்க. A(−3, 5) மற்றும் விகிதம் 1 : 6 கொண்டு பிரிவுச் சூத்திரத்தை (−2, 3)-க்குச் சமப்படுத்தி x₂, y₂ காண்க.',
          '((x₂ − 18)/7, (y₂ + 30)/7) = (−2, 3)',
          '\\left(\\dfrac{1(x_2) + 6(-3)}{1 + 6},\\ \\dfrac{1(y_2) + 6(5)}{1 + 6}\\right) = (-2, 3)'
        ),
        step(
          'Solve (x₂ − 18)/7 = −2 ⇒ x₂ = 4, and (y₂ + 30)/7 = 3 ⇒ y₂ = −9.',
          '(x₂ − 18)/7 = −2 ⇒ x₂ = 4 மற்றும் (y₂ + 30)/7 = 3 ⇒ y₂ = −9.',
          'B = (4, −9)',
          '\\begin{aligned} \\dfrac{x_2 - 18}{7} &= -2 \\implies x_2 - 18 = -14 \\implies x_2 = 4 \\\\ \\dfrac{y_2 + 30}{7} &= 3 \\implies y_2 + 30 = 21 \\implies y_2 = -9 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Going from A(−3, 5) to P(−2, 3) steps by (+1, −2), which is 1/7 of the way to B; stepping 7 times (+1, −2) from A lands at (−3 + 7, 5 − 14) = (4, −9)!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — A-இலிருந்து P-க்கு நகர்வு (+1, −2) என்பது மொத்தத் தொலைவில் 1/7 பங்கு; எனவே 7 மடங்கு நகர்ந்தால் (−3 + 7, 5 − 14) = (4, −9) கிடைக்கும்.',
          'B(4, −9)',
          'B(4, -9)'
        )
      ],
      answer: 'B(4, −9)',
      answerTa: 'B(4, −9)',
      answerLatex: 'B(4, -9)'
    },

    // Example 5.20
    {
      n: 20,
      ref: makeRef(216, 222, 230, 236),
      title: { en: 'Centroid of a Triangle', ta: 'முக்கோணத்தின் நடுக்கோட்டு மையம் காணுதல்' },
      q: {
        en: 'Find the centroid of the triangle whose vertices are A(6, −1), B(8, 3) and C(10, −5).',
        ta: 'A(6, −1), B(8, 3) மற்றும் C(10, −5) ஆகியவற்றை முனைகளாகக் கொண்ட முக்கோணத்தின் நடுக்கோட்டு மையத்தைக் காண்க.'
      },
      diagram: { kind: 'geometry', example: '5.20' },
      difficulty: { level: 'easy', basis: 'Averaging the three vertices using the centroid formula.' },
      steps: [
        step(
          'Quick Solution Plan: Use G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).',
          'விரைவுத் தீர்வு: நடுக்கோட்டு மையம் G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3) என்ற சூத்திரத்தைப் பயன்படுத்துக.',
          'G = ((6 + 8 + 10)/3, (−1 + 3 − 5)/3)',
          'G = \\left(\\dfrac{x_1 + x_2 + x_3}{3},\\ \\dfrac{y_1 + y_2 + y_3}{3}\\right)'
        ),
        step(
          'Compute G = (24/3, −3/3) = (8, −1).',
          'G = (24/3, −3/3) = (8, −1).',
          'G = (8, −1)',
          'G = \\left(\\dfrac{6 + 8 + 10}{3},\\ \\dfrac{-1 + 3 - 5}{3}\\right) = \\left(\\dfrac{24}{3},\\ \\dfrac{-3}{3}\\right) = (8, -1)'
        ),
        step(
          'Understand Deeply — The centroid is the centre of mass (balance point) of a uniform triangular plate, found by averaging its three vertices.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நடுக்கோட்டு மையம் என்பது முக்கோணத்தின் மூன்று முனைகளின் சராசரியும், அதன் ஈர்ப்பு மையமும் ஆகும்.',
          'G(8, −1)',
          'G(8, -1)'
        )
      ],
      answer: '(8, −1)',
      answerTa: '(8, −1)',
      answerLatex: '(8, -1)'
    },

    // Example 5.21
    {
      n: 21,
      ref: makeRef(217, 223, 231, 237),
      title: { en: 'Finding Third Vertex of a Triangle from Centroid', ta: 'நடுக்கோட்டு மையத்திலிருந்து மூன்றாவது முனை காணுதல்' },
      q: {
        en: 'If the centroid of a triangle is at (−2, 1) and two of its vertices are (1, −6) and (−5, 2), then find the third vertex of the triangle.',
        ta: 'ஒரு முக்கோணத்தின் நடுக்கோட்டு மையம் (−2, 1) மற்றும் இரு முனைகள் (1, −6), (−5, 2) எனில், மூன்றாவது முனையைக் காண்க.'
      },
      difficulty: { level: 'easy', basis: 'Equating centroid formula to (−2, 1) to solve for (x₃, y₃).' },
      steps: [
        step(
          'Quick Solution Plan: Let C = (x₃, y₃). Set ((1 − 5 + x₃)/3, (−6 + 2 + y₃)/3) = (−2, 1) and solve for x₃ and y₃.',
          'விரைவுத் தீர்வு: மூன்றாவது முனை C(x₃, y₃) என்க. நடுக்கோட்டு மையச் சூத்திரத்தை (−2, 1)-க்குச் சமப்படுத்தி x₃, y₃ காண்க.',
          '(1 − 5 + x₃)/3 = −2, (−6 + 2 + y₃)/3 = 1',
          '\\left(\\dfrac{1 - 5 + x_3}{3},\\ \\dfrac{-6 + 2 + y_3}{3}\\right) = (-2, 1)'
        ),
        step(
          'Solve (−4 + x₃)/3 = −2 ⇒ −4 + x₃ = −6 ⇒ x₃ = −2, and (−4 + y₃)/3 = 1 ⇒ −4 + y₃ = 3 ⇒ y₃ = 7.',
          '(−4 + x₃)/3 = −2 ⇒ x₃ = −2 மற்றும் (−4 + y₃)/3 = 1 ⇒ y₃ = 7.',
          'C = (−2, 7)',
          '\\begin{aligned} \\dfrac{-4 + x_3}{3} &= -2 \\implies -4 + x_3 = -6 \\implies x_3 = -2 \\\\ \\dfrac{-4 + y_3}{3} &= 1 \\implies -4 + y_3 = 3 \\implies y_3 = 7 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Check: (1 − 5 − 2)/3 = −2 and (−6 + 2 + 7)/3 = 1.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: (1 − 5 − 2)/3 = −2 மற்றும் (−6 + 2 + 7)/3 = 1.',
          '(−2, 7)',
          '(-2, 7)'
        )
      ],
      answer: '(−2, 7)',
      answerTa: '(−2, 7)',
      answerLatex: '(-2, 7)'
    }
  ];

  const records = examples.map((ex) => {
    const id = `c9-5-example-5-${ex.n}`;
    chapter.textbookQuestionIds.push(id);
    const out = {
      id,
      classNum: 9,
      chapter: 5,
      kind: 'textbook-example',
      exercise: '5.examples',
      label: {
        en: `Example 5.${ex.n}`,
        ta: `எடுத்துக்காட்டு 5.${ex.n}`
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
