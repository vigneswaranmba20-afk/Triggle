/* Class 9 · Chapter 4 · Geometry: TN SCERT 2025 Worked Examples 4.1–4.15.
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
      .chapters.find((c) => String(c.number) === '4');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const TOPIC = { en: 'Geometry', ta: 'வடிவியல்' };

  const step = (en, ta, eq, latex, mathTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (mathTa) out.mathTa = mathTa;
    return out;
  };

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 4.1
    {
      n: 1,
      ref: makeRef(155, 161, 167, 173),
      title: { en: 'Angle Between Bisectors of Consecutive Angles in a Parallelogram', ta: 'இணைகரத்தின் அடுத்துள்ள கோணங்களின் இருசமவெட்டிகளுக்கு இடைப்பட்ட கோணம்' },
      q: {
        en: 'In a parallelogram ABCD, the bisectors of the consecutive angles ∠A and ∠B intersect at P. Show that ∠APB = 90°.',
        ta: 'ABCD என்ற இணைகரத்தில், அடுத்துள்ள கோணங்கள் ∠A மற்றும் ∠B-இன் இருசமவெட்டிகள் P-இல் வெட்டிக்கொள்கின்றன எனில், ∠APB = 90° எனக் காட்டுக.'
      },
      diagram: { kind: 'geometry', example: '4.1' },
      difficulty: { level: 'easy', basis: 'Using supplementary consecutive angles of a parallelogram and triangle angle sum.' },
      steps: [
        step(
          'Quick Solution Plan: Consecutive angles of a parallelogram sum to 180°, so half of each sums to 90°; subtract from 180° in △APB.',
          'விரைவுத் தீர்வு: இணைகரத்தின் அடுத்துள்ள கோணங்களின் கூடுதல் 180° என்பதால் அவற்றின் பாதிகளின் கூடுதல் 90°; இதனை △APB-இன் கோணக் கூடுதல் 180°-இலிருந்து கழிக்கவும்.',
          '∠A + ∠B = 180° ⇒ (1/2)∠A + (1/2)∠B = 90°',
          '\\angle A + \\angle B = 180^{\\circ} \\implies \\dfrac{1}{2}\\angle A + \\dfrac{1}{2}\\angle B = 90^{\\circ}'
        ),
        step(
          'Since AP and BP bisect ∠A and ∠B, ∠PAB + ∠PBA = 90°. By angle sum property in △APB, ∠APB = 180° − 90° = 90°.',
          'AP மற்றும் BP என்பன ∠A, ∠B-இன் இருசமவெட்டிகள் என்பதால் ∠PAB + ∠PBA = 90°. △APB-இல் ∠APB = 180° − 90° = 90°.',
          '∠APB = 180° − (∠PAB + ∠PBA) = 180° − 90° = 90°',
          '\\begin{aligned} \\angle PAB + \\angle PBA &= 90^{\\circ} \\\\ \\angle APB &= 180^{\\circ} - (\\angle PAB + \\angle PBA) = 180^{\\circ} - 90^{\\circ} = 90^{\\circ} \\end{aligned}'
        ),
        step(
          'Understand Deeply — This holds for every parallelogram (no matter how slanted), because AD ∥ BC always forces ∠A + ∠B = 180°.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — எந்த ஒரு இணைகரத்திற்கும் AD ∥ BC என்பதால் ∠A + ∠B = 180° ஆக இருந்து ∠APB = 90° கிடைக்கும்.',
          '∠APB = 90°',
          '\\angle APB = 90^{\\circ}'
        )
      ],
      answer: 'Proved: ∠APB = 90°.',
      answerTa: 'நிறுவப்பட்டது: ∠APB = 90°.',
      answerLatex: '\\angle APB = 90^{\\circ}'
    },

    // Example 4.2
    {
      n: 2,
      ref: makeRef(156, 162, 167, 173),
      title: { en: 'Proving APCQ is a Parallelogram from Midpoints', ta: 'நடுப்புள்ளிகளைக் கொண்டு APCQ ஓர் இணைகரம் என நிறுவுதல்' },
      q: {
        en: 'In the figure, ABCD is a parallelogram, P and Q are the mid-points of sides AB and DC respectively. Show that APCQ is a parallelogram.',
        ta: 'படத்தில் ABCD ஓர் இணைகரம்; P மற்றும் Q என்பன முறையே AB மற்றும் DC பக்கங்களின் நடுப்புள்ளிகள் எனில், APCQ ஓர் இணைகரம் எனக் காட்டுக.'
      },
      diagram: { kind: 'geometry', example: '4.2' },
      difficulty: { level: 'easy', basis: 'Showing one pair of opposite sides (AP and QC) is both equal and parallel.' },
      steps: [
        step(
          'Quick Solution Plan: In parallelogram ABCD, AB = DC and AB ∥ DC. Take halves using midpoints P and Q to show AP = QC and AP ∥ QC.',
          'விரைவுத் தீர்வு: இணைகரம் ABCD-இல் AB = DC மற்றும் AB ∥ DC. நடுப்புள்ளிகள் P, Q கொண்டு AP = QC மற்றும் AP ∥ QC எனக் காட்டுக.',
          'AP = (1/2)AB, QC = (1/2)DC',
          'AP = \\dfrac{1}{2}AB, \\qquad QC = \\dfrac{1}{2}DC'
        ),
        step(
          'Since AB = DC, (1/2)AB = (1/2)DC ⇒ AP = QC. Also AB ∥ DC ⇒ AP ∥ QC. Since one pair of opposite sides is equal and parallel, APCQ is a parallelogram.',
          'AB = DC என்பதால் AP = QC. மேலும் AB ∥ DC என்பதால் AP ∥ QC. ஓர் இணை எதிர்ப் பக்கங்கள் சமமாகவும் இணையாகவும் உள்ளதால் APCQ ஓர் இணைகரம் ஆகும்.',
          'AP = QC and AP ∥ QC ⇒ APCQ is a parallelogram',
          'AP = QC \\quad \\text{and} \\quad AP \\parallel QC \\implies APCQ \\text{ is a parallelogram}'
        ),
        step(
          'Understand Deeply — Showing just one pair of opposite sides is both equal and parallel is sufficient to prove a quadrilateral is a parallelogram.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரு நாற்கரத்தின் ஓர் இணை எதிர்ப் பக்கங்கள் சமமாகவும் இணையாகவும் இருந்தாலே அது இணைகரம் ஆகும்.',
          'APCQ is a parallelogram',
          'APCQ \\text{ is a parallelogram}'
        )
      ],
      answer: 'Shown: AP = QC and AP ∥ QC, so APCQ is a parallelogram.',
      answerTa: 'காட்டப்பட்டது: AP = QC மற்றும் AP ∥ QC என்பதால் APCQ ஓர் இணைகரம் ஆகும்.',
      answerLatex: 'AP = QC \\text{ and } AP \\parallel QC \\implies APCQ \\text{ is a parallelogram.}'
    },

    // Example 4.3
    {
      n: 3,
      ref: makeRef(156, 162, 168, 174),
      title: { en: 'Showing a Parallelogram is a Rhombus', ta: 'இணைகரம் ஒரு சாய்சதுரம் எனக் காட்டுதல்' },
      q: {
        en: 'ABCD is a parallelogram such that ∠BAD = 120° and AC bisects ∠BAD. Show that ABCD is a rhombus.',
        ta: 'ABCD என்ற இணைகரத்தில் ∠BAD = 120° மற்றும் AC ஆனது ∠BAD-ஐ இருசமக்கூறிடுகிறது எனில், ABCD ஒரு சாய்சதுரம் எனக் காட்டுக.'
      },
      diagram: { kind: 'geometry', example: '4.3' },
      difficulty: { level: 'easy', basis: 'Using alternate interior angles to show △ABC is isosceles (AB = BC).' },
      steps: [
        step(
          'Quick Solution Plan: Since AC bisects ∠BAD = 120°, ∠BAC = ∠DAC = 60°. Use AD ∥ BC to get ∠BCA = ∠DAC = 60°, making △ABC isosceles with AB = BC.',
          'விரைவுத் தீர்வு: AC ஆனது ∠BAD = 120°-ஐ இருசமக்கூறிடுவதால் ∠BAC = ∠DAC = 60°. AD ∥ BC என்பதால் ∠BCA = 60° ஆகி AB = BC கிடைக்கும்.',
          '∠BAC = ∠DAC = 60°',
          '\\angle BAC = \\angle DAC = \\dfrac{1}{2}(120^{\\circ}) = 60^{\\circ}'
        ),
        step(
          'Since AD ∥ BC and AC is a transversal, ∠BCA = ∠DAC = 60° (alternate interior angles). In △ABC, ∠BAC = ∠BCA = 60°, so AB = BC.',
          'AD ∥ BC என்பதால் ஒன்றுவிட்ட உள்கோணங்கள் ∠BCA = ∠DAC = 60°. △ABC-இல் இரு கோணங்கள் சமம் என்பதால் AB = BC.',
          'AB = BC ⇒ all four sides of parallelogram ABCD are equal ⇒ rhombus',
          '\\angle BAC = \\angle BCA = 60^{\\circ} \\implies AB = BC \\implies ABCD \\text{ is a rhombus}'
        ),
        step(
          'Understand Deeply — In fact, △ABC and △ADC are equilateral triangles of side AB = BC = CD = DA.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — உண்மையில் △ABC மற்றும் △ADC ஆகியவை சமபக்க முக்கோணங்களாக அமைவதால் நான்கு பக்கங்களும் சமமாகின்றன.',
          'ABCD is a rhombus',
          'ABCD \\text{ is a rhombus}'
        )
      ],
      answer: 'Shown: AB = BC in parallelogram ABCD, so ABCD is a rhombus.',
      answerTa: 'காட்டப்பட்டது: இணைகரம் ABCD-இல் AB = BC என்பதால் ABCD ஒரு சாய்சதுரம் ஆகும்.',
      answerLatex: 'AB = BC \\implies ABCD \\text{ is a rhombus.}'
    },

    // Example 4.4
    {
      n: 4,
      ref: makeRef(157, 163, 168, 174),
      title: { en: 'Proving APCQ is a Parallelogram via Diagonals', ta: 'மூலைவிட்டங்கள் மூலம் APCQ ஓர் இணைகரம் என நிறுவுதல்' },
      q: {
        en: 'In a parallelogram ABCD, P and Q are the points on line DB such that PD = BQ. Show that APCQ is a parallelogram.',
        ta: 'ABCD என்ற இணைகரத்தில் DB என்ற கோட்டின் மீது PD = BQ இருக்குமாறு P மற்றும் Q புள்ளிகள் அமைந்தால், APCQ ஓர் இணைகரம் எனக் காட்டுக.'
      },
      diagram: { kind: 'geometry', example: '4.4' },
      difficulty: { level: 'easy', basis: 'Using diagonal bisection OA = OC and OB = OD to show OQ = OP.' },
      steps: [
        step(
          'Quick Solution Plan: Let diagonals AC and BD intersect at O. Since ABCD is a parallelogram, OA = OC and OB = OD. Add BQ = PD to OB = OD.',
          'விரைவுத் தீர்வு: AC மற்றும் BD வெட்டும் புள்ளி O என்க. OA = OC மற்றும் OB = OD. இவற்றுடன் BQ = PD-ஐக் கூட்டி OQ = OP எனக் காட்டுக.',
          'OA = OC, OB = OD, PD = BQ',
          'OA = OC, \\qquad OB = OD'
        ),
        step(
          'Add BQ = DP to OB = OD: OB + BQ = OD + DP ⇒ OQ = OP. Since diagonals AC and PQ bisect each other at O (OA = OC and OP = OQ), APCQ is a parallelogram.',
          'OB + BQ = OD + DP ⇒ OQ = OP. APCQ-இன் மூலைவிட்டங்கள் O-இல் ஒன்றையொன்று இருசமக்கூறிடுவதால் APCQ ஓர் இணைகரம் ஆகும்.',
          'OQ = OP and OA = OC ⇒ APCQ is a parallelogram',
          'OB + BQ = OD + DP \\implies OQ = OP \\text{ and } OA = OC \\implies APCQ \\text{ is a parallelogram}'
        ),
        step(
          'Understand Deeply — A quadrilateral whose diagonals bisect each other is always a parallelogram.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரு நாற்கரத்தின் மூலைவிட்டங்கள் ஒன்றையொன்று இருசமக்கூறிட்டால் அது எப்போதும் ஓர் இணைகரமாகும்.',
          'APCQ is a parallelogram',
          'APCQ \\text{ is a parallelogram}'
        )
      ],
      answer: 'Shown: Diagonals AC and PQ bisect each other at O, so APCQ is a parallelogram.',
      answerTa: 'காட்டப்பட்டது: மூலைவிட்டங்கள் AC மற்றும் PQ ஆகியவை O-இல் இருசமக்கூறிடுவதால் APCQ ஓர் இணைகரம் ஆகும்.',
      answerLatex: 'OA = OC \\text{ and } OP = OQ \\implies APCQ \\text{ is a parallelogram.}'
    },

    // Example 4.5
    {
      n: 5,
      ref: makeRef(163, 169, 174, 180),
      title: { en: 'Length of a Chord from Radius and Distance', ta: 'ஆரம் மற்றும் மையத்திலிருந்து தொலைவு கொண்டு நாணின் நீளம் காணுதல்' },
      q: {
        en: 'Find the length of a chord which is at a distance of 2√11 cm from the centre of a circle of radius 12 cm.',
        ta: '12 செ.மீ ஆரமுள்ள வட்டத்தின் மையத்திலிருந்து 2√11 செ.மீ தொலைவில் உள்ள நாணின் நீளத்தைக் காண்க.'
      },
      diagram: { kind: 'geometry', example: '4.5' },
      difficulty: { level: 'easy', basis: 'Applying Pythagoras’ theorem in △OAC and doubling AC.' },
      steps: [
        step(
          'Quick Solution Plan: Let C be the midpoint of chord AB, so OC ⊥ AB. Use Pythagoras’ theorem in right △OAC to find AC, then AB = 2AC.',
          'விரைவுத் தீர்வு: நாண் AB-இன் நடுப்புள்ளி C என்க (OC ⊥ AB). செங்கோண △OAC-இல் பிதாகரஸ் தேற்றம் மூலம் AC கண்டு AB = 2AC காண்க.',
          'OA = 12 cm, OC = 2√11 cm, OC ⊥ AB',
          'OA = 12\\text{ cm}, \\qquad OC = 2\\sqrt{11}\\text{ cm}'
        ),
        step(
          'In right △OAC, AC² = OA² − OC² = 12² − (2√11)² = 144 − 44 = 100 ⇒ AC = 10 cm.',
          'செங்கோண △OAC-இல் AC² = 12² − (2√11)² = 144 − 44 = 100 ⇒ AC = 10 செ.மீ.',
          'AC = √100 = 10 cm',
          'AC^2 = 12^2 - (2\\sqrt{11})^2 = 144 - 44 = 100 \\implies AC = 10\\text{ cm}'
        ),
        step(
          'Double AC to get the full chord length: AB = 2 × 10 = 20 cm.',
          'நாணின் நீளம் AB = 2 × 10 = 20 செ.மீ.',
          'AB = 2AC = 20 cm',
          'AB = 2AC = 2 \\times 10 = 20\\text{ cm}'
        ),
        step(
          'Understand Deeply — Notice (2√11)² = 4 × 11 = 44, and the perpendicular from the centre always bisects the chord.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (2√11)² = 4 × 11 = 44; வட்ட மையத்திலிருந்து நாணிற்கு வரையப்படும் செங்குத்து நாணை இருசமக்கூறிடும்.',
          '20 cm',
          'AB = 20\\text{ cm}'
        )
      ],
      answer: '20 cm',
      answerTa: '20 செ.மீ',
      answerLatex: '20\\text{ cm}'
    },

    // Example 4.6
    {
      n: 6,
      ref: makeRef(163, 169, 175, 181),
      title: { en: 'Chord in Concentric Circles: Proving AB − CD = 2AC', ta: 'பொதுமைய வட்டங்களில் AB − CD = 2AC என நிறுவுதல்' },
      q: {
        en: 'In the concentric circles, chord AB of the outer circle cuts the inner circle at C and D as shown in the diagram. Prove that AB − CD = 2AC.',
        ta: 'பொதுமைய வட்டங்களில் வெளி வட்டத்தின் நாண் AB ஆனது உள் வட்டத்தை C மற்றும் D-இல் வெட்டுகிறது எனில், AB − CD = 2AC என நிறுவுக.'
      },
      diagram: { kind: 'geometry', example: '4.6' },
      difficulty: { level: 'easy', basis: 'Drawing OM ⊥ AB to bisect both AB and CD.' },
      steps: [
        step(
          'Quick Solution Plan: Draw OM ⊥ AB from the common centre O. Since OM is perpendicular to both chords AB and CD, it bisects both: AB = 2AM and CD = 2CM.',
          'விரைவுத் தீர்வு: பொது மையம் O-விலிருந்து OM ⊥ AB வரைக. OM ஆனது AB மற்றும் CD இரண்டையும் இருசமக்கூறிடுவதால் AB = 2AM, CD = 2CM.',
          'Draw OM ⊥ AB ⇒ AM = MB and CM = MD',
          'OM \\perp AB \\implies AM = MB,\\quad CM = MD'
        ),
        step(
          'Subtract CD from AB: AB − CD = 2AM − 2CM = 2(AM − CM) = 2AC.',
          'AB − CD = 2AM − 2CM = 2(AM − CM) = 2AC.',
          'AB − CD = 2(AM − CM) = 2AC',
          'AB - CD = 2AM - 2CM = 2(AM - CM) = 2AC'
        ),
        step(
          'Understand Deeply — By symmetry about the perpendicular OM, AC = DB, so AB − CD = AC + DB = 2AC.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சமச்சீர் தன்மையால் AC = DB என்பதால் AB − CD = AC + DB = 2AC ஆகிறது.',
          'AB − CD = 2AC',
          'AB - CD = 2AC'
        )
      ],
      answer: 'Proved: AB − CD = 2AC.',
      answerTa: 'நிறுவப்பட்டது: AB − CD = 2AC.',
      answerLatex: 'AB - CD = 2AC'
    },

    // Example 4.7
    {
      n: 7,
      ref: makeRef(167, 173, 179, 185),
      title: { en: 'Central Angle and Inscribed Angle in Circles', ta: 'வட்ட மையக் கோணம் மற்றும் பரிதிக் கோணம்' },
      q: {
        en: 'Find the value of x° in the following figures: (i) ∠PQR = 50°, ∠POR = x° (ii) Reflex ∠MOL = 260°, ∠MNL = x° (iii) Diameter XY, ∠YXZ = 63°, ∠XYZ = x° (iv) Radii OA = OB = OC, ∠OAC = 20°, ∠OBC = 35°, ∠ACB = x°.',
        ta: 'பின்வரும் படங்களில் x°-இன் மதிப்பு காண்க: (i) ∠PQR = 50°, ∠POR = x° (ii) பின்வளைவு ∠MOL = 260°, ∠MNL = x° (iii) விட்டம் XY, ∠YXZ = 63°, ∠XYZ = x° (iv) ஆரங்கள் OA = OB = OC, ∠OAC = 20°, ∠OBC = 35°, ∠ACB = x°.'
      },
      diagram: { kind: 'geometry', example: '4.7' },
      difficulty: { level: 'medium', basis: 'Applying central-inscribed angle theorem, semicircle right angle, and isosceles radii triangles.' },
      steps: [
        step(
          'Quick Solution Plan: Use ∠at centre = 2 × ∠at circumference in (i)–(ii), angle in a semicircle = 90° in (iii), and equal radii forming isosceles triangles in (iv).',
          'விரைவுத் தீர்வு: (i)–(ii)-இல் மையக் கோணம் = 2 × பரிதிக் கோணம்; (iii)-இல் அரைவட்டக் கோணம் = 90°; (iv)-இல் சம ஆரங்களால் அமையும் இருசமபக்க முக்கோணங்களைப் பயன்படுத்துக.',
          'Central angle = 2 × inscribed angle',
          '\\angle_{\\text{centre}} = 2 \\angle_{\\text{circumference}}'
        ),
        step(
          '(i) ∠POR = 2∠PQR ⇒ x° = 2 × 50° = 100°. (ii) ∠MNL = (1/2) Reflex ∠MOL ⇒ x° = (1/2) × 260° = 130°.',
          '(i) x° = 2 × 50° = 100°. (ii) x° = (1/2) × 260° = 130°.',
          '(i) x° = 100°; (ii) x° = 130°',
          '\\begin{aligned}\\text{(i) } x^{\\circ} &= 2 \\times 50^{\\circ} = 100^{\\circ} \\\\ \\text{(ii) } x^{\\circ} &= \\dfrac{1}{2} \\times 260^{\\circ} = 130^{\\circ} \\end{aligned}'
        ),
        step(
          '(iii) XY is a diameter ⇒ ∠XZY = 90°. In △XYZ, x° + 63° + 90° = 180° ⇒ x° = 27°.',
          '(iii) XY விட்டம் என்பதால் ∠XZY = 90°. △XYZ-இல் x° + 63° + 90° = 180° ⇒ x° = 27°.',
          '(iii) x° = 27°',
          'x^{\\circ} + 63^{\\circ} + 90^{\\circ} = 180^{\\circ} \\implies x^{\\circ} = 27^{\\circ}'
        ),
        step(
          '(iv) OA = OC ⇒ ∠OCA = ∠OAC = 20°; OB = OC ⇒ ∠OCB = ∠OBC = 35°. Thus x° = ∠ACB = 20° + 35° = 55°.',
          '(iv) OA = OC ⇒ ∠OCA = 20°; OB = OC ⇒ ∠OCB = 35°. எனவே x° = 20° + 35° = 55°.',
          '(iv) x° = 55°',
          'x^{\\circ} = \\angle OCA + \\angle OCB = 20^{\\circ} + 35^{\\circ} = 55^{\\circ}'
        ),
        step(
          'Understand Deeply — In (iv), joining OC splits △ABC into two isosceles triangles △OAC and △OBC because all radii of a circle are equal.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (iv)-இல் OC-ஐ இணைப்பதால் ஆரங்கள் சமம் என்ற பண்பினால் இரு இருசமபக்க முக்கோணங்கள் கிடைக்கின்றன.',
          '(i) 100°, (ii) 130°, (iii) 27°, (iv) 55°',
          '100^{\\circ},\\quad 130^{\\circ},\\quad 27^{\\circ},\\quad 55^{\\circ}'
        )
      ],
      answer: '(i) 100°; (ii) 130°; (iii) 27°; (iv) 55°.',
      answerTa: '(i) 100°; (ii) 130°; (iii) 27°; (iv) 55°.',
      answerLatex: '\\begin{aligned} &\\text{(i)}\\quad 100^{\\circ} & &\\text{(ii)}\\quad 130^{\\circ} \\\\ &\\text{(iii)}\\quad 27^{\\circ} & &\\text{(iv)}\\quad 55^{\\circ} \\end{aligned}'
    },

    // Example 4.8
    {
      n: 8,
      ref: makeRef(168, 174, 179, 185),
      title: { en: 'Finding Central Angle ∠AOC from ∠ABC = 30°', ta: '∠ABC = 30° எனில் மையக் கோணம் ∠AOC காணுதல்' },
      q: {
        en: 'If O is the centre of the circle and ∠ABC = 30°, then find ∠AOC.',
        ta: 'O என்பது வட்டத்தின் மையம் மற்றும் ∠ABC = 30° எனில், ∠AOC காண்க.'
      },
      diagram: { kind: 'geometry', example: '4.8' },
      difficulty: { level: 'easy', basis: 'Direct application of ∠AOC = 2∠ABC.' },
      steps: [
        step(
          'Quick Solution Plan: The angle subtended by arc AC at the centre O is twice the angle subtended at point B on the circle.',
          'விரைவுத் தீர்வு: வட்ட வில் AC மையத்தில் தாங்கும் கோணம் ∠AOC, பரிதியில் தாங்கும் கோணம் ∠ABC-இன் இரு மடங்காகும்.',
          '∠AOC = 2∠ABC',
          '\\angle AOC = 2\\angle ABC'
        ),
        step(
          'Substitute ∠ABC = 30°: ∠AOC = 2 × 30° = 60°.',
          '∠ABC = 30° எனப் பிரதியிட: ∠AOC = 2 × 30° = 60°.',
          '∠AOC = 2 × 30° = 60°',
          '\\angle AOC = 2 \\times 30^{\\circ} = 60^{\\circ}'
        ),
        step(
          'Understand Deeply — Because OA = OC = radius, △OAC also has ∠OAC = ∠OCA = 60°, making △OAC equilateral.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — OA = OC மற்றும் ∠AOC = 60° என்பதால் △OAC ஒரு சமபக்க முக்கோணமாகும்.',
          '∠AOC = 60°',
          '\\angle AOC = 60^{\\circ}'
        )
      ],
      answer: '∠AOC = 60°',
      answerTa: '∠AOC = 60°',
      answerLatex: '\\angle AOC = 60^{\\circ}'
    },

    // Example 4.9
    {
      n: 9,
      ref: makeRef(169, 175, 180, 186),
      title: { en: 'Finding Inscribed Angle ∠P from Base Angle ∠OQR = 48°', ta: '∠OQR = 48° எனில் பரிதிக் கோணம் ∠P காணுதல்' },
      q: {
        en: 'In the given figure, O is the center of the circle. If the measure of ∠OQR = 48°, what is the measure of ∠P?',
        ta: 'படத்தில் O என்பது வட்ட மையம். ∠OQR = 48° எனில், ∠P-இன் அளவு என்ன?'
      },
      diagram: { kind: 'geometry', example: '4.9' },
      difficulty: { level: 'easy', basis: 'Using isosceles △OQR to find central angle ∠QOR, then halving it.' },
      steps: [
        step(
          'Quick Solution Plan: In △OQR, OQ = OR (radii), so ∠ORQ = ∠OQR = 48°. Find central angle ∠QOR = 180° − 2(48°) = 84°, then halve it for ∠P.',
          'விரைவுத் தீர்வு: OQ = OR என்பதால் ∠ORQ = 48°. மையக் கோணம் ∠QOR = 180° − 96° = 84°; இதில் பாதி ∠P ஆகும்.',
          'OQ = OR ⇒ ∠ORQ = 48°',
          'OQ = OR \\implies \\angle ORQ = \\angle OQR = 48^{\\circ}'
        ),
        step(
          'Find ∠QOR = 180° − (48° + 48°) = 84°, then ∠QPR = (1/2)∠QOR = (1/2)(84°) = 42°.',
          '∠QOR = 180° − 96° = 84°; எனவே ∠QPR = (1/2) × 84° = 42°.',
          '∠QOR = 84° ⇒ ∠P = 42°',
          '\\angle QOR = 180^{\\circ} - 2(48^{\\circ}) = 84^{\\circ} \\implies \\angle P = \\dfrac{1}{2}(84^{\\circ}) = 42^{\\circ}'
        ),
        step(
          'Understand Deeply — Notice ∠P + ∠OQR = 42° + 48° = 90° always holds here because ∠QPR = (180° − 2∠OQR)/2 = 90° − ∠OQR.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — எப்போதும் ∠P = 90° − ∠OQR = 90° − 48° = 42° என அமையும்.',
          '∠P = 42°',
          '\\angle P = 42^{\\circ}'
        )
      ],
      answer: '∠P = 42°',
      answerTa: '∠P = 42°',
      answerLatex: '\\angle P = 42^{\\circ}'
    },

    // Example 4.10
    {
      n: 10,
      ref: makeRef(171, 177, 183, 189),
      title: { en: 'Angles in a Cyclic Quadrilateral PQRS', ta: 'வட்ட நாற்கரம் PQRS-இன் கோணங்கள்' },
      q: {
        en: 'If PQRS is a cyclic quadrilateral in which ∠PSR = 70° and ∠QPR = 40°, then find ∠PRQ.',
        ta: 'PQRS என்ற வட்ட நாற்கரத்தில் ∠PSR = 70° மற்றும் ∠QPR = 40° எனில், ∠PRQ காண்க.'
      },
      diagram: { kind: 'geometry', example: '4.10' },
      difficulty: { level: 'easy', basis: 'Using opposite angles of cyclic quadrilateral summing to 180° and angle sum of △PQR.' },
      steps: [
        step(
          'Quick Solution Plan: Opposite angles of a cyclic quadrilateral sum to 180°, so ∠PQR = 180° − 70° = 110°. Then use the angle sum of △PQR to find ∠PRQ.',
          'விரைவுத் தீர்வு: வட்ட நாற்கரத்தின் எதிர்க் கோணங்களின் கூடுதல் 180° என்பதால் ∠PQR = 110°; பின்னர் △PQR-இல் ∠PRQ காண்க.',
          '∠PSR + ∠PQR = 180°',
          '\\angle PSR + \\angle PQR = 180^{\\circ}'
        ),
        step(
          'Compute ∠PQR = 180° − 70° = 110°, then in △PQR: 110° + ∠PRQ + 40° = 180° ⇒ ∠PRQ = 30°.',
          '∠PQR = 180° − 70° = 110°; △PQR-இல் 110° + ∠PRQ + 40° = 180° ⇒ ∠PRQ = 30°.',
          '∠PRQ = 180° − (110° + 40°) = 30°',
          '\\begin{aligned} \\angle PQR &= 180^{\\circ} - 70^{\\circ} = 110^{\\circ} \\\\ \\angle PRQ &= 180^{\\circ} - (110^{\\circ} + 40^{\\circ}) = 30^{\\circ} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Opposite angles of a cyclic quadrilateral are supplementary because the two arcs they face make a full 360° circle (half of 360° = 180°).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வட்ட நாற்கரத்தின் எதிர்க் கோணங்கள் முழு வட்டத்தின் (360°) பாதியாக 180° கூடுதலைப் பெறுகின்றன.',
          '∠PRQ = 30°',
          '\\angle PRQ = 30^{\\circ}'
        )
      ],
      answer: '∠PRQ = 30°',
      answerTa: '∠PRQ = 30°',
      answerLatex: '\\angle PRQ = 30^{\\circ}'
    },

    // Example 4.11
    {
      n: 11,
      ref: makeRef(172, 178, 184, 190),
      title: { en: 'Exterior Angle Property of a Cyclic Quadrilateral', ta: 'வட்ட நாற்கரத்தின் வெளிக்கோணப் பண்பு' },
      q: {
        en: 'In the figure given, find the value of x° and y°.',
        ta: 'கொடுக்கப்பட்ட படத்தில் x° மற்றும் y°-இன் மதிப்புகளைக் காண்க.'
      },
      diagram: { kind: 'geometry', example: '4.11' },
      difficulty: { level: 'easy', basis: 'Applying exterior angle of cyclic quadrilateral = interior opposite angle.' },
      steps: [
        step(
          'Quick Solution Plan: An exterior angle of a cyclic quadrilateral equals the interior opposite angle.',
          'விரைவுத் தீர்வு: ஒரு வட்ட நாற்கரத்தின் வெளிக்கோணம் அதன் உள்ளெதிர்க் கோணத்திற்குச் சமம்.',
          'Exterior angle = interior opposite angle',
          '\\text{Exterior angle} = \\text{interior opposite angle}'
        ),
        step(
          'Read both pairs from the figure: y° = 100° directly, and x° + 30° = 60° ⇒ x° = 30°.',
          'படத்திலிருந்து y° = 100° மற்றும் x° + 30° = 60° ⇒ x° = 30°.',
          'y° = 100°, x° = 60° − 30° = 30°',
          'y^{\\circ} = 100^{\\circ}, \\qquad x^{\\circ} + 30^{\\circ} = 60^{\\circ} \\implies x^{\\circ} = 30^{\\circ}'
        ),
        step(
          'Understand Deeply — Why does this hold? Both the exterior angle and the interior opposite angle are supplementary to the same adjacent interior angle.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வெளிக்கோணமும் உள்ளெதிர்க் கோணமும் ஒரே அடுத்துள்ள கோணத்தின் மிகை நிரப்பிகள் என்பதால் அவை சமமாகின்றன.',
          'x° = 30°, y° = 100°',
          'x^{\\circ} = 30^{\\circ}, \\qquad y^{\\circ} = 100^{\\circ}'
        )
      ],
      answer: 'x° = 30°, y° = 100°.',
      answerTa: 'x° = 30°, y° = 100°.',
      answerLatex: 'x^{\\circ} = 30^{\\circ}, \\qquad y^{\\circ} = 100^{\\circ}'
    },

    // Example 4.12
    {
      n: 12,
      ref: makeRef(175, 181, 186, 192),
      title: { en: 'Constructing the Centroid of △PQR', ta: '△PQR-இன் நடுக்கோட்டு மையம் அமைத்தல்' },
      q: {
        en: 'Construct the centroid of △PQR whose sides are PQ = 8 cm, QR = 6 cm, RP = 7 cm.',
        ta: 'PQ = 8 செ.மீ, QR = 6 செ.மீ, RP = 7 செ.மீ பக்க அளவுகள் கொண்ட △PQR-இன் நடுக்கோட்டு மையத்தை அமைக்கவும்.'
      },
      diagram: { kind: 'construction', example: '4.12' },
      difficulty: { level: 'medium', basis: 'SSS triangle construction + perpendicular bisectors for midpoints + medians meeting at G.' },
      steps: [
        step(
          'Quick Solution Plan: Construct △PQR (SSS), find the midpoints M and N of any two sides (PQ and QR) via perpendicular bisectors, and draw medians PN and RM to meet at centroid G.',
          'விரைவுத் தீர்வு: PQ = 8 செ.மீ, QR = 6 செ.மீ, RP = 7 செ.மீ அளவுகளில் △PQR வரைந்து, இரு பக்கங்களின் நடுப்புள்ளிகள் M, N வழியே நடுக்கோடுகள் PN, RM வரைந்து அவை சந்திக்கும் நடுக்கோட்டு மையம் G-ஐக் குறிக்கவும்.',
          'PQ = 8 cm, QR = 6 cm, RP = 7 cm',
          'PQ = 8\\text{ cm}, \\quad QR = 6\\text{ cm}, \\quad RP = 7\\text{ cm}'
        ),
        step(
          'Step 1: Draw PQ = 8 cm, strike arcs of 7 cm from P and 6 cm from Q to locate R, and complete △PQR. Construct perpendicular bisectors of PQ and QR to mark midpoints M and N.',
          'படி 1: PQ = 8 செ.மீ வரைந்து, P-இலிருந்து 7 செ.மீ, Q-இலிருந்து 6 செ.மீ விற்களால் R-ஐக் குறித்து △PQR அமைக்கவும். PQ, QR-க்கு மையக்குத்துக்கோடுகள் வரைந்து நடுப்புள்ளிகள் M, N குறிக்கவும்.',
          'M = midpoint(PQ), N = midpoint(QR)',
          'M = \\text{midpoint}(PQ), \\qquad N = \\text{midpoint}(QR)'
        ),
        step(
          'Step 2: Join P to N and R to M. The medians PN and RM intersect at G, which is the centroid of △PQR.',
          'படி 2: P-ஐ N-உடனும், R-ஐ M-உடனும் இணைக்கவும். நடுக்கோடுகள் PN மற்றும் RM சந்திக்கும் புள்ளி G நடுக்கோட்டு மையமாகும்.',
          'PN ∩ RM = {G} (centroid)',
          'PN \\cap RM = \\{G\\}'
        ),
        step(
          'Understand Deeply — The centroid G always lies inside the triangle and divides each median in the ratio 2 : 1 from the vertex.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — நடுக்கோட்டு மையம் G எப்போதும் முக்கோணத்தின் உள்ளேயே அமையும்; மேலும் ஒவ்வொரு நடுக்கோட்டையும் உச்சியிலிருந்து 2 : 1 என்ற விகிதத்தில் பிரிக்கும்.',
          'PG : GN = RG : GM = 2 : 1',
          'PG : GN = RG : GM = 2 : 1'
        )
      ],
      answer: 'Centroid G of △PQR is constructed as the intersection of medians PN and RM.',
      answerTa: 'நடுக்கோடுகள் PN மற்றும் RM சந்திக்கும் புள்ளி G, △PQR-இன் நடுக்கோட்டு மையமாக அமைக்கப்பட்டது.',
      answerLatex: 'G = PN \\cap RM \\text{ (centroid of } \\triangle PQR\\text{)}'
    },

    // Example 4.13
    {
      n: 13,
      ref: makeRef(176, 182, 188, 194),
      title: { en: 'Constructing the Orthocentre of △PQR', ta: '△PQR-இன் செங்கோட்டு மையம் அமைத்தல்' },
      q: {
        en: 'Construct △PQR whose sides are PQ = 6 cm, ∠Q = 60° and QR = 7 cm and locate its Orthocentre.',
        ta: 'PQ = 6 செ.மீ, ∠Q = 60°, QR = 7 செ.மீ அளவுகள் கொண்ட △PQR வரைந்து அதன் செங்கோட்டு மையத்தைக் குறிக்கவும்.'
      },
      diagram: { kind: 'construction', example: '4.13' },
      difficulty: { level: 'medium', basis: 'SAS triangle construction + two altitudes meeting at orthocentre H.' },
      steps: [
        step(
          'Quick Solution Plan: Construct △PQR (SAS: PQ = 6 cm, ∠Q = 60°, QR = 7 cm), then drop altitudes from R to PQ and from P to QR; their intersection is orthocentre H.',
          'விரைவுத் தீர்வு: PQ = 6 செ.மீ, ∠Q = 60°, QR = 7 செ.மீ கொண்டு △PQR வரைந்து, R-இலிருந்து PQ-க்கும் P-இலிருந்து QR-க்கும் குத்துக்கோடுகள் வரைந்து செங்கோட்டு மையம் H-ஐக் குறிக்கவும்.',
          'PQ = 6 cm, ∠Q = 60°, QR = 7 cm',
          'PQ = 6\\text{ cm}, \\quad \\angle Q = 60^{\\circ}, \\quad QR = 7\\text{ cm}'
        ),
        step(
          'Step 1: Draw PQ = 6 cm, construct ∠PQR = 60°, cut QR = 7 cm, and join PR. Step 2: Construct altitudes from R to PQ and from P to QR; they intersect at orthocentre H.',
          'படி 1: △PQR வரைக. படி 2: R-இலிருந்து PQ-க்கும் P-இலிருந்து QR-க்கும் குத்துக்கோடுகள் வரைக; அவை சந்திக்கும் புள்ளி H செங்கோட்டு மையமாகும்.',
          'Altitudes from R and P meet at H',
          '\\text{Altitude}_R \\cap \\text{Altitude}_P = \\{H\\}'
        ),
        step(
          'Understand Deeply — Because △PQR is acute-angled (∠Q = 60° and PQ = 6, QR = 7), its orthocentre H lies strictly inside the triangle.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — △PQR ஒரு குறுங்கோண முக்கோணம் என்பதால் அதன் செங்கோட்டு மையம் H முக்கோணத்தின் உள்ளேயே அமையும்.',
          'Orthocentre H located inside △PQR',
          'H \\text{ is the orthocentre of } \\triangle PQR'
        )
      ],
      answer: 'Orthocentre H of △PQR is located at the intersection of two altitudes.',
      answerTa: 'இரு குத்துக்கோடுகள் சந்திக்கும் புள்ளி H, △PQR-இன் செங்கோட்டு மையமாகக் குறிக்கப்பட்டது.',
      answerLatex: 'H \\text{ is the orthocentre of } \\triangle PQR.'
    },

    // Example 4.14
    {
      n: 14,
      ref: makeRef(178, 184, 190, 196),
      title: { en: 'Constructing Circumcentre and Circumcircle of △ABC', ta: '△ABC-இன் சுற்றுவட்ட மையம் மற்றும் சுற்றுவட்டம் வரைதல்' },
      q: {
        en: 'Construct the circumcentre of △ABC with AB = 5 cm, ∠A = 60° and ∠B = 80°. Also draw the circumcircle and find the circumradius of △ABC.',
        ta: 'AB = 5 செ.மீ, ∠A = 60°, ∠B = 80° அளவுகள் கொண்ட △ABC-இன் சுற்றுவட்ட மையம் அமைத்து, சுற்றுவட்டம் வரைந்து சுற்றுவட்ட ஆரத்தைக் காண்க.'
      },
      diagram: { kind: 'construction', example: '4.14' },
      difficulty: { level: 'medium', basis: 'ASA triangle construction + perpendicular bisectors meeting at S + circumradius 3.9 cm.' },
      steps: [
        step(
          'Quick Solution Plan: Construct △ABC (ASA: AB = 5 cm, ∠A = 60°, ∠B = 80°), draw perpendicular bisectors of AC and BC to meet at circumcentre S, then draw the circle with centre S and radius SA.',
          'விரைவுத் தீர்வு: △ABC வரைந்து, AC மற்றும் BC-இன் மையக்குத்துக்கோடுகள் சந்திக்கும் சுற்றுவட்ட மையம் S-ஐக் கண்டு, SA ஆரமாகக் கொண்டு சுற்றுவட்டம் வரைக.',
          'AB = 5 cm, ∠A = 60°, ∠B = 80° ⇒ ∠C = 40°',
          'AB = 5\\text{ cm}, \\quad \\angle A = 60^{\\circ}, \\quad \\angle B = 80^{\\circ}'
        ),
        step(
          'Step 1: Draw △ABC. Step 2: Construct perpendicular bisectors of AC and BC meeting at S (circumcentre). Step 3: With S as centre and SA = SB = SC as radius, draw the circumcircle and measure R.',
          'படி 1: △ABC வரைக. படி 2: AC, BC மையக்குத்துக்கோடுகள் சந்திக்கும் புள்ளி S. படி 3: S-ஐ மையமாகவும் SA ஆரமாகவும் கொண்டு சுற்றுவட்டம் வரைந்து ஆரத்தை அளக்கவும்.',
          'Circumradius R = SA = SB = SC ≈ 3.9 cm',
          'R = SA = SB = SC \\approx 3.9\\text{ cm}'
        ),
        step(
          'Understand Deeply — By the Law of Sines, R = AB / (2 sin C) = 5 / (2 sin 40°) ≈ 5 / 1.2856 ≈ 3.89 cm ≈ 3.9 cm, confirming the construction measurement!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சைன் விதிப்படி R = 5 / (2 sin 40°) ≈ 3.89 செ.மீ ≈ 3.9 செ.மீ என அளவீடு துல்லியமாகச் சரிபார்க்கப்படுகிறது.',
          'Circumradius = 3.9 cm',
          '\\text{Circumradius} = 3.9\\text{ cm}'
        )
      ],
      answer: 'Circumcentre S constructed, circumcircle drawn, and circumradius ≈ 3.9 cm.',
      answerTa: 'சுற்றுவட்ட மையம் S மற்றும் சுற்றுவட்டம் வரையப்பட்டு, சுற்றுவட்ட ஆரம் ≈ 3.9 செ.மீ எனக் காணப்பட்டது.',
      answerLatex: '\\text{Circumradius} \\approx 3.9\\text{ cm}'
    },

    // Example 4.15
    {
      n: 15,
      ref: makeRef(179, 185, 191, 197),
      title: { en: 'Constructing Incentre and Incircle of △ABC', ta: '△ABC-இன் உள்வட்ட மையம் மற்றும் உள்வட்டம் வரைதல்' },
      q: {
        en: 'Construct the incentre of △ABC with AB = 6 cm, ∠B = 65° and AC = 7 cm. Also draw the incircle and measure its radius.',
        ta: 'AB = 6 செ.மீ, ∠B = 65°, AC = 7 செ.மீ அளவுகள் கொண்ட △ABC-இன் உள்வட்ட மையம் அமைத்து, உள்வட்டம் வரைந்து அதன் ஆரத்தை அளக்கவும்.'
      },
      diagram: { kind: 'construction', example: '4.15' },
      difficulty: { level: 'medium', basis: 'SSA triangle construction + angle bisectors meeting at I + perpendicular ID + inradius 1.9 cm.' },
      steps: [
        step(
          'Quick Solution Plan: Construct △ABC (AB = 6 cm, ∠B = 65°, AC = 7 cm), draw angle bisectors of ∠A and ∠B to meet at incentre I, drop ID ⊥ AB, and draw the incircle with radius ID.',
          'விரைவுத் தீர்வு: △ABC வரைந்து, ∠A மற்றும் ∠B-இன் கோண இருசமவெட்டிகள் சந்திக்கும் உள்வட்ட மையம் I-ஐக் கண்டு, ID ⊥ AB வரைந்து ID ஆரத்தில் உள்வட்டம் வரைக.',
          'AB = 6 cm, ∠B = 65°, AC = 7 cm',
          'AB = 6\\text{ cm}, \\quad \\angle B = 65^{\\circ}, \\quad AC = 7\\text{ cm}'
        ),
        step(
          'Step 1: Draw AB = 6 cm, ray BX at ∠B = 65°, and cut AC = 7 cm from A to locate C. Step 2: Bisect ∠A and ∠B to meet at incentre I, and draw ID ⊥ AB. Step 3: Draw the incircle with centre I and radius ID; measure inradius ≈ 1.9 cm.',
          'படி 1: △ABC வரைக. படி 2: ∠A, ∠B கோண இருசமவெட்டிகள் சந்திக்கும் புள்ளி I; ID ⊥ AB வரைக. படி 3: ID ஆரத்தில் உள்வட்டம் வரைந்து அளக்க, உள்வட்ட ஆரம் ≈ 1.9 செ.மீ.',
          'Inradius r = ID ≈ 1.9 cm',
          'r = ID \\approx 1.9\\text{ cm}'
        ),
        step(
          'Understand Deeply — Every point on an angle bisector is equidistant from the two sides of that angle, so I is equidistant from all three sides AB, BC, and CA.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கோண இருசமவெட்டியின் மீதுள்ள புள்ளி இரு பக்கங்களிலிருந்தும் சம தொலைவில் இருப்பதால் I மூன்று பக்கங்களிலிருந்தும் சம தொலைவில் உள்ளது.',
          'Inradius = 1.9 cm',
          '\\text{Inradius} = 1.9\\text{ cm}'
        )
      ],
      answer: 'Incentre I constructed, incircle drawn, and inradius ≈ 1.9 cm.',
      answerTa: 'உள்வட்ட மையம் I மற்றும் உள்வட்டம் வரையப்பட்டு, உள்வட்ட ஆரம் ≈ 1.9 செ.மீ எனக் காணப்பட்டது.',
      answerLatex: '\\text{Inradius} \\approx 1.9\\text{ cm}'
    }
  ];

  const records = examples.map((ex) => {
    const id = `c9-4-example-4-${ex.n}`;
    chapter.textbookQuestionIds.push(id);
    const out = {
      id,
      classNum: 9,
      chapter: 4,
      kind: 'textbook-example',
      exercise: '4.examples',
      label: {
        en: `Example 4.${ex.n}`,
        ta: `எடுத்துக்காட்டு 4.${ex.n}`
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
