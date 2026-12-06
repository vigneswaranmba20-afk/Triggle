/* Class 10 · Chapter 4 · Geometry: TN SCERT 2025 textbook worked examples 4.1–4.34.
 * Authored for Project EUREKA V1.0 with ChatGPT-style KaTeX notation and bilingual EN/TA steps.
 */
(() => {
  'use strict';
  const grade = window.TRIGGLE_CLASSES && window.TRIGGLE_CLASSES[10];
  const chapter = window.TRIGGLE_CURRICULUM && window.TRIGGLE_CURRICULUM.grades &&
    window.TRIGGLE_CURRICULUM.grades.find(g => g.grade === 10)?.chapters?.find(c => String(c.number) === '4');
  if (!grade || !chapter) return;

  const items = [
  {
    "id": "c10-4-example-4-1",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.1",
      "ta": "எடுத்துக்காட்டு 4.1"
    },
    "title": {
      "en": "Proving Triangle Similarity by SAS Criterion",
      "ta": "SAS விதிமுறைப்படி முக்கோணங்களின் வடிவொத்தமையை நிரூபித்தல்"
    },
    "q": {
      "en": "Show that △PST ~ △PQR in each figure: (i) S lies on PQ and T lies on PR with PS = 2, SQ = 1, PT = 4, TR = 2; (ii) S lies on PQ and T lies on PR with PS = 2, SQ = 3, PT = 2, TR = 3.",
      "ta": "பின்வரும் இரு படங்களிலும் △PST ~ △PQR எனக் காட்டுக: (i) PQ-இன் மீது S மற்றும் PR-இன் மீது T அமையுமாறு PS = 2, SQ = 1, PT = 4, TR = 2; (ii) PQ-இன் மீது S மற்றும் PR-இன் மீது T அமையுமாறு PS = 2, SQ = 3, PT = 2, TR = 3."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compare the side ratios PS/PQ and PT/PR in both figures, note that ∠P is common to △PST and △PQR, and conclude similarity by the SAS criterion.",
        "ta": "விரைவுத் தீர்வு: இரு படங்களிலும் PS/PQ மற்றும் PT/PR என்ற பக்க விகிதங்களை ஒப்பிட்டு, ∠P பொதுக் கோணம் என்பதைக் குறிப்பிட்டு, SAS வடிவொத்தமை விதிமுறைப்படி நிரூபிக்கவும்.",
        "eq": "PS/PQ = PT/PR and ∠P is common ⇒ △PST ~ △PQR",
        "math": {
          "latex": "\\dfrac{PS}{PQ} = \\dfrac{PT}{PR} \\text{ and } \\angle P \\text{ is common} \\implies \\triangle PST \\sim \\triangle PQR",
          "display": true,
          "fallback": "PS/PQ = PT/PR and ∠P is common ⇒ △PST ~ △PQR"
        }
      },
      {
        "en": "In part (i), find the full side lengths PQ = PS + SQ = 2 + 1 = 3 and PR = PT + TR = 4 + 2 = 6, then compute both ratios.",
        "ta": "பகுதி (i)-இல், முழு பக்க நீளங்கள் PQ = PS + SQ = 2 + 1 = 3 மற்றும் PR = PT + TR = 4 + 2 = 6 எனக் கணக்கிட்டு இரு விகிதங்களையும் காண்க.",
        "eq": "PS/PQ = 2/(2+1) = 2/3, PT/PR = 4/(4+2) = 4/6 = 2/3",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{PS}{PQ} &= \\dfrac{2}{2 + 1} = \\dfrac{2}{3} \\\\ \\dfrac{PT}{PR} &= \\dfrac{4}{4 + 2} = \\dfrac{4}{6} = \\dfrac{2}{3} \\end{aligned}",
          "display": true,
          "fallback": "PS/PQ = 2/(2+1) = 2/3, PT/PR = 4/(4+2) = 4/6 = 2/3"
        }
      },
      {
        "en": "In part (i), PS/PQ = PT/PR = 2/3 and ∠P is the included common angle, so by SAS similarity, △PST ~ △PQR.",
        "ta": "பகுதி (i)-இல், PS/PQ = PT/PR = 2/3 மற்றும் அவற்றிற்கு இடைப்பட்ட ∠P பொதுக் கோணம் என்பதால், SAS விதிமுறைப்படி △PST ~ △PQR ஆகும்.",
        "eq": "PS/PQ = PT/PR = 2/3, ∠P common ⇒ △PST ~ △PQR (SAS)",
        "math": {
          "latex": "\\dfrac{PS}{PQ} = \\dfrac{PT}{PR} = \\dfrac{2}{3}, \\quad \\angle P \\text{ common} \\implies \\triangle PST \\sim \\triangle PQR",
          "display": true,
          "fallback": "PS/PQ = PT/PR = 2/3, ∠P common ⇒ △PST ~ △PQR (SAS)"
        }
      },
      {
        "en": "In part (ii), compute PQ = 2 + 3 = 5 and PR = 2 + 3 = 5. Again both ratios equal 2/5 and ∠P is common, so △PST ~ △PQR by SAS similarity.",
        "ta": "பகுதி (ii)-இல், PQ = 2 + 3 = 5 மற்றும் PR = 2 + 3 = 5 ஆகும். மீண்டும் இரு விகிதங்களும் 2/5 எனச் சமமாகவும் ∠P பொதுக் கோணமாகவும் உள்ளதால், SAS விதிமுறைப்படி △PST ~ △PQR ஆகும்.",
        "eq": "PS/PQ = 2/(2+3) = 2/5, PT/PR = 2/(2+3) = 2/5 ⇒ △PST ~ △PQR (SAS)",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{PS}{PQ} &= \\dfrac{2}{2 + 3} = \\dfrac{2}{5}, \\quad \\dfrac{PT}{PR} = \\dfrac{2}{2 + 3} = \\dfrac{2}{5} \\\\ &\\implies \\triangle PST \\sim \\triangle PQR \\text{ (by SAS similarity)} \\end{aligned}",
          "display": true,
          "fallback": "PS/PQ = 2/(2+3) = 2/5, PT/PR = 2/(2+3) = 2/5 ⇒ △PST ~ △PQR (SAS)"
        }
      },
      {
        "en": "Understand Deeply — SAS Similarity Requires the Included Angle: Checking two equal side ratios alone is not enough unless the equal angle lies directly between those two pairs of sides. Here ∠P sits between PS and PT in △PST and between PQ and PR in △PQR, which also implies ST ∥ QR.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — SAS விதிக்கு இடைப்பட்ட கோணம் அவசியம்: இரு பக்க விகிதங்கள் சமமாக இருப்பது மட்டும் போதாது; சமமான கோணம் அந்த இரு பக்கங்களுக்கு இடையில் அமைய வேண்டும். இங்கு ∠P ஆனது இரு முக்கோணங்களிலும் அந்த இரு பக்கங்களுக்கு இடையில் உள்ளதால் வடிவொத்தமை உறுதியாகிறது (மேலும் ST ∥ QR ஆகும்).",
        "eq": "Included angle ∠P between (PS, PT) and (PQ, PR) guarantees ST ∥ QR",
        "math": {
          "latex": "\\dfrac{PS}{PQ} = \\dfrac{PT}{PR} \\text{ with included } \\angle P \\implies ST \\parallel QR",
          "display": true,
          "fallback": "Included angle ∠P between (PS, PT) and (PQ, PR) guarantees ST ∥ QR"
        }
      }
    ],
    "answer": "In both (i) and (ii), △PST ~ △PQR by SAS similarity",
    "answerTa": "(i) மற்றும் (ii) இரண்டிலும் SAS விதிமுறைப்படி △PST ~ △PQR என நிரூபிக்கப்பட்டது",
    "answerMath": {
      "latex": "\\triangle PST \\sim \\triangle PQR \\text{ in both (i) and (ii)}",
      "display": true,
      "fallback": "In both (i) and (ii), △PST ~ △PQR by SAS similarity"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct ratio computation and single-step SAS similarity verification."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 165 / PDF p. 171, Tamil printed p. 170 / PDF p. 176.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-2",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.2",
      "ta": "எடுத்துக்காட்டு 4.2"
    },
    "title": {
      "en": "Testing Whether Two Triangles Are Similar",
      "ta": "இரு முக்கோணங்கள் வடிவொத்தவையா எனச் சோதித்தல்"
    },
    "q": {
      "en": "Is △ABC ~ △PQR, given AB = 6, BC = 10 in △ABC and PQ = 3, QR = 4 in △PQR?",
      "ta": "△ABC-இல் AB = 6, BC = 10 மற்றும் △PQR-இல் PQ = 3, QR = 4 எனில், △ABC ~ △PQR ஆக இருக்குமா?"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compare the ratios of the corresponding sides PQ/AB and QR/BC; if the ratios are unequal, the triangles cannot be similar.",
        "ta": "விரைவுத் தீர்வு: ஒத்த பக்கங்களின் விகிதங்களான PQ/AB மற்றும் QR/BC ஆகியவற்றை ஒப்பிடுக; விகிதங்கள் சமமில்லையெனில் முக்கோணங்கள் வடிவொத்தவை அல்ல.",
        "eq": "Compare PQ/AB with QR/BC",
        "math": {
          "latex": "\\text{Compare } \\dfrac{PQ}{AB} \\text{ and } \\dfrac{QR}{BC}",
          "display": true,
          "fallback": "Compare PQ/AB with QR/BC"
        }
      },
      {
        "en": "Compute each ratio of corresponding sides from the given lengths.",
        "ta": "கொடுக்கப்பட்ட நீளங்களிலிருந்து ஒத்த பக்கங்களின் விகிதங்களைக் கணக்கிடுக.",
        "eq": "PQ/AB = 3/6 = 1/2; QR/BC = 4/10 = 2/5",
        "math": {
          "latex": "\\dfrac{PQ}{AB} = \\dfrac{3}{6} = \\dfrac{1}{2}, \\qquad \\dfrac{QR}{BC} = \\dfrac{4}{10} = \\dfrac{2}{5}",
          "display": true,
          "fallback": "PQ/AB = 3/6 = 1/2; QR/BC = 4/10 = 2/5"
        }
      },
      {
        "en": "Compare the two simplified fractions: 1/2 ≠ 2/5, so the corresponding sides are not proportional. Hence △ABC is not similar to △PQR.",
        "ta": "சுருக்கப்பட்ட இரு பின்னங்களையும் ஒப்பிட, 1/2 ≠ 2/5 ஆகும். எனவே ஒத்த பக்கங்கள் விகிதசமமாக இல்லை; △ABC ஆனது △PQR-க்கு வடிவொத்ததாக அமையாது.",
        "eq": "1/2 ≠ 2/5 ⇒ PQ/AB ≠ QR/BC ⇒ △ABC is not similar to △PQR",
        "math": {
          "latex": "\\dfrac{1}{2} \\neq \\dfrac{2}{5} \\implies \\dfrac{PQ}{AB} \\neq \\dfrac{QR}{BC} \\implies \\triangle ABC \\nsim \\triangle PQR",
          "display": true,
          "fallback": "1/2 ≠ 2/5 ⇒ PQ/AB ≠ QR/BC ⇒ △ABC is not similar to △PQR"
        }
      },
      {
        "en": "Understand Deeply — Necessary Condition for Similarity: Similar triangles must have the exact same scale factor across every pair of corresponding sides. Changing just one length (for instance, making QR = 5 or BC = 8) would make both ratios equal to 1/2.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வடிவொத்தமைக்கான அவசிய நிபந்தனை: வடிவொத்த முக்கோணங்களில் அனைத்து ஒத்த பக்க இணைகளும் ஒரே அளவுக் காரணியைப் பெற்றிருக்க வேண்டும். கொடுக்கப்பட்ட நான்கு நீளங்களில் ஒன்றை மட்டும் (எ.கா. QR = 5 அல்லது BC = 8 என) மாற்றினால் இரு விகிதங்களும் 1/2 எனச் சமமாகும்.",
        "eq": "If QR = 5, then QR/BC = 5/10 = 1/2 = PQ/AB",
        "math": {
          "latex": "\\text{If } QR = 5,\\; \\dfrac{QR}{BC} = \\dfrac{5}{10} = \\dfrac{1}{2} = \\dfrac{PQ}{AB}",
          "display": true,
          "fallback": "If QR = 5, then QR/BC = 5/10 = 1/2 = PQ/AB"
        }
      }
    ],
    "answer": "No, △ABC is not similar to △PQR",
    "answerTa": "இல்லை, △ABC ஆனது △PQR-க்கு வடிவொத்ததாக அமையாது",
    "answerMath": {
      "latex": "\\text{No, } \\triangle ABC \\nsim \\triangle PQR",
      "display": true,
      "fallback": "No, △ABC is not similar to △PQR"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Single comparison of two side ratios to disprove similarity."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 165 / PDF p. 171, Tamil printed p. 170 / PDF p. 176.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-3",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.3",
      "ta": "எடுத்துக்காட்டு 4.3"
    },
    "title": {
      "en": "Finding an Unknown Angle Using SSS Similarity",
      "ta": "SSS வடிவொத்தமையைப் பயன்படுத்தி கோணம் காணுதல்"
    },
    "q": {
      "en": "Observe Fig. 4.18 and find ∠P, given that in △ABC, AB = 3 cm, BC = 6 cm, CA = 3√3 cm, ∠A = 90°, ∠B = 60°, and in △PQR, RQ = 6 cm, QP = 12 cm, PR = 6√3 cm.",
      "ta": "படம் 4.18-லிருந்து ∠P-ஐக் காண்க. (△ABC-இல் AB = 3 செ.மீ, BC = 6 செ.மீ, CA = 3√3 செ.மீ, ∠A = 90°, ∠B = 60°; △PQR-இல் RQ = 6 செ.மீ, QP = 12 செ.மீ, PR = 6√3 செ.மீ.)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Match sides by size to verify SSS similarity △BAC ~ △QRP, identify that ∠P corresponds to ∠C, and use the angle-sum property of △ABC to compute ∠C.",
        "ta": "விரைவுத் தீர்வு: பக்க நீளங்களின் வரிசைப்படி SSS வடிவொத்தமை △BAC ~ △QRP என்பதைச் சரிபார்த்து, ∠P = ∠C என அறிந்து, △ABC-இன் கோணங்களின் கூடுதல் பண்பால் ∠C-ஐக் காண்க.",
        "eq": "AB/RQ = BC/QP = CA/PR = 1/2 ⇒ △BAC ~ △QRP ⇒ ∠P = ∠C",
        "math": {
          "latex": "\\dfrac{AB}{RQ} = \\dfrac{BC}{QP} = \\dfrac{CA}{PR} = \\dfrac{1}{2} \\implies \\triangle BAC \\sim \\triangle QRP \\implies \\angle P = \\angle C",
          "display": true,
          "fallback": "AB/RQ = BC/QP = CA/PR = 1/2 ⇒ △BAC ~ △QRP ⇒ ∠P = ∠C"
        }
      },
      {
        "en": "Compute the three ratios of corresponding sides between △BAC and △QRP.",
        "ta": "△BAC மற்றும் △QRP ஆகியவற்றின் ஒத்த பக்கங்களின் மூன்று விகிதங்களையும் கணக்கிடுக.",
        "eq": "AB/RQ = 3/6 = 1/2; BC/QP = 6/12 = 1/2; CA/PR = (3√3)/(6√3) = 1/2",
        "math": {
          "latex": "\\dfrac{AB}{RQ} = \\dfrac{3}{6} = \\dfrac{1}{2}, \\qquad \\dfrac{BC}{QP} = \\dfrac{6}{12} = \\dfrac{1}{2}, \\qquad \\dfrac{CA}{PR} = \\dfrac{3\\sqrt{3}}{6\\sqrt{3}} = \\dfrac{1}{2}",
          "display": true,
          "fallback": "AB/RQ = 3/6 = 1/2; BC/QP = 6/12 = 1/2; CA/PR = (3√3)/(6√3) = 1/2"
        }
      },
      {
        "en": "Since all three pairs of corresponding sides are in the same ratio 1/2, by SSS similarity △BAC ~ △QRP, so corresponding angles are equal: ∠P = ∠C.",
        "ta": "மூன்று ஒத்த பக்க இணைகளும் 1/2 என்ற ஒரே விகிதத்தில் உள்ளதால், SSS விதிமுறைப்படி △BAC ~ △QRP ஆகும். எனவே ஒத்த கோணங்கள் சமம்: ∠P = ∠C.",
        "eq": "AB/RQ = BC/QP = CA/PR ⇒ △BAC ~ △QRP (SSS) ⇒ ∠P = ∠C",
        "math": {
          "latex": "\\dfrac{AB}{RQ} = \\dfrac{BC}{QP} = \\dfrac{CA}{PR} \\implies \\triangle BAC \\sim \\triangle QRP \\implies \\angle P = \\angle C",
          "display": true,
          "fallback": "AB/RQ = BC/QP = CA/PR ⇒ △BAC ~ △QRP (SSS) ⇒ ∠P = ∠C"
        }
      },
      {
        "en": "Use the angle sum of △ABC (where ∠A = 90° and ∠B = 60°) to find ∠C and hence ∠P.",
        "ta": "△ABC-இல் ∠A = 90° மற்றும் ∠B = 60° என்பதால், முக்கோணத்தின் கோணங்களின் கூடுதல் 180° என்ற பண்பால் ∠C மற்றும் ∠P-ஐக் காண்க.",
        "eq": "∠P = ∠C = 180° − (∠A + ∠B) = 180° − (90° + 60°) = 30°",
        "math": {
          "latex": "\\begin{aligned} \\angle P = \\angle C &= 180^\\circ - (\\angle A + \\angle B) \\\\ &= 180^\\circ - (90^\\circ + 60^\\circ) \\\\ &= 180^\\circ - 150^\\circ = 30^\\circ \\end{aligned}",
          "display": true,
          "fallback": "∠P = ∠C = 180° − (∠A + ∠B) = 180° − (90° + 60°) = 30°"
        }
      },
      {
        "en": "Understand Deeply — Vertex Correspondence Matters: Always pair the shortest side with the shortest side (3 cm with 6 cm) and the longest side with the longest side (6 cm with 12 cm). Writing △BAC ~ △QRP (not △PQR) keeps corresponding vertices aligned so you immediately read off ∠B = ∠Q, ∠A = ∠R, and ∠C = ∠P.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — உச்சிகளின் ஒத்த வரிசை முக்கியம்: சிறிய பக்கத்தைச் சிறிய பக்கத்துடனும் (3 செ.மீ உடன் 6 செ.மீ) பெரிய பக்கத்தை பெரிய பக்கத்துடனும் (6 செ.மீ உடன் 12 செ.மீ) பொருத்த வேண்டும். △BAC ~ △QRP எனச் சரியான வரிசையில் எழுதினால் ∠B = ∠Q, ∠A = ∠R, ∠C = ∠P என்பது உடனடியாகத் தெளிவாகும்.",
        "eq": "B ↔ Q, A ↔ R, C ↔ P ⇒ ∠P = ∠C = 30°",
        "math": {
          "latex": "B \\leftrightarrow Q,\\; A \\leftrightarrow R,\\; C \\leftrightarrow P \\implies \\angle P = \\angle C = 30^\\circ",
          "display": true,
          "fallback": "B ↔ Q, A ↔ R, C ↔ P ⇒ ∠P = ∠C = 30°"
        }
      }
    ],
    "answer": "∠P = 30°",
    "answerTa": "∠P = 30°",
    "answerMath": {
      "latex": "\\angle P = 30^\\circ",
      "display": true,
      "fallback": "∠P = 30°"
    },
    "difficulty": {
      "level": "easy",
      "basis": "SSS ratio check with radicals followed by triangle angle-sum calculation."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 166 / PDF p. 172, Tamil printed p. 170 / PDF p. 176.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-4",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.4",
      "ta": "எடுத்துக்காட்டு 4.4"
    },
    "title": {
      "en": "Length of a Shadow Using Similar Right Triangles",
      "ta": "வடிவொத்த செங்கோண முக்கோணங்கள் மூலம் நிழலின் நீளம் காணுதல்"
    },
    "q": {
      "en": "A boy of height 90 cm is walking away from the base of a lamp post at a speed of 1.2 m/sec. If the lamp post is 3.6 m above the ground, find the length of his shadow cast after 4 seconds.",
      "ta": "90 செ.மீ உயரமுள்ள ஒரு சிறுவன் விளக்குக் கம்பத்தின் அடியிலிருந்து 1.2 மீ/வினாடி வேகத்தில் நடந்து செல்கிறான். தரையிலிருந்து விளக்குக் கம்பத்தின் உயரம் 3.6 மீ எனில், 4 வினாடிகள் கழித்துச் சிறுவனுடைய நிழலின் நீளத்தைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Convert all lengths to metres, find how far the boy walks in 4 seconds, then equate side ratios from the similar right triangles △ABE ~ △CDE to solve for the shadow length x.",
        "ta": "விரைவுத் தீர்வு: அனைத்து அளவுகளையும் மீட்டருக்கு மாற்றி, 4 வினாடிகளில் சிறுவன் கடந்த தொலைவைக் கணக்கிட்டு, வடிவொத்த செங்கோண முக்கோணங்கள் △ABE ~ △CDE மூலம் நிழலின் நீளம் x-ஐக் காண்க.",
        "eq": "BD = 1.2 × 4 = 4.8 m; (4.8 + x)/x = 3.6/0.9",
        "math": {
          "latex": "BD = 1.2 \\times 4 = 4.8\\text{ m}, \\qquad \\dfrac{4.8 + x}{x} = \\dfrac{3.6}{0.9}",
          "display": true,
          "fallback": "BD = 1.2 × 4 = 4.8 m; (4.8 + x)/x = 3.6/0.9"
        }
      },
      {
        "en": "Convert the boy's height to metres and calculate the distance BD walked in 4 seconds.",
        "ta": "சிறுவனின் உயரத்தை மீட்டராக மாற்றி, 4 வினாடிகளில் நடந்த தொலைவு BD-ஐக் கணக்கிடுக.",
        "eq": "CD = 90 cm = 0.9 m; AB = 3.6 m; BD = speed × time = 1.2 × 4 = 4.8 m",
        "math": {
          "latex": "\\begin{aligned} CD &= 90\\text{ cm} = 0.9\\text{ m}, \\quad AB = 3.6\\text{ m} \\\\ BD &= \\text{speed} \\times \\text{time} = 1.2 \\times 4 = 4.8\\text{ m} \\end{aligned}",
          "display": true,
          "fallback": "CD = 90 cm = 0.9 m; AB = 3.6 m; BD = speed × time = 1.2 × 4 = 4.8 m"
        }
      },
      {
        "en": "Let DE = x m be the shadow length. Both the lamp post AB and the boy CD stand perpendicular to the ground (∠B = ∠D = 90°), and ∠E is common, so △ABE ~ △CDE by AA similarity.",
        "ta": "நிழலின் நீளம் DE = x மீ என்க. விளக்குக் கம்பம் AB மற்றும் சிறுவன் CD ஆகிய இரண்டும் தரைக்குச் செங்குத்தாக உள்ளதால் ∠B = ∠D = 90°; மேலும் ∠E பொதுக் கோணம். ஆகவே AA விதிமுறைப்படி △ABE ~ △CDE ஆகும்.",
        "eq": "BE/DE = AB/CD ⇒ (4.8 + x)/x = 3.6/0.9 = 4",
        "math": {
          "latex": "\\dfrac{BE}{DE} = \\dfrac{AB}{CD} \\implies \\dfrac{4.8 + x}{x} = \\dfrac{3.6}{0.9} = 4",
          "display": true,
          "fallback": "BE/DE = AB/CD ⇒ (4.8 + x)/x = 3.6/0.9 = 4"
        }
      },
      {
        "en": "Solve the resulting linear equation for x.",
        "ta": "கிடைத்த நேரியல் சமன்பாட்டைத் தீர்த்து x-இன் மதிப்பைக் காண்க.",
        "eq": "4.8 + x = 4x ⇒ 3x = 4.8 ⇒ x = 1.6 m",
        "math": {
          "latex": "\\begin{aligned} 4.8 + x &= 4x \\\\ 3x &= 4.8 \\\\ x &= \\dfrac{4.8}{3} = 1.6\\text{ m} \\end{aligned}",
          "display": true,
          "fallback": "4.8 + x = 4x ⇒ 3x = 4.8 ⇒ x = 1.6 m"
        }
      },
      {
        "en": "Understand Deeply — Unit Consistency & Physical Check: Converting 90 cm to 0.9 m first avoids a 100× scaling mistake. Because the lamp post is 4 times as tall as the boy, the total base BE = 4.8 + 1.6 = 6.4 m is 4 times the shadow DE = 1.6 m.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — அலகு ஒருமைப்பாடு மற்றும் சரிபார்ப்பு: 90 செ.மீ-ஐ 0.9 மீ என முன்பே மாற்றுவது 100 மடங்கு தவறைத் தவிர்க்கும். கம்பத்தின் உயரம் சிறுவனின் உயரத்தை விட 4 மடங்கு என்பதால், மொத்த அடிப்பக்கம் BE = 4.8 + 1.6 = 6.4 மீ என்பது நிழலின் நீளம் 1.6 மீ-இன் 4 மடங்காகச் சரியாகப் பொருந்துகிறது.",
        "eq": "BE = 4.8 + 1.6 = 6.4 m = 4 × 1.6 m",
        "math": {
          "latex": "\\dfrac{BE}{DE} = \\dfrac{6.4}{1.6} = 4 = \\dfrac{3.6}{0.9}",
          "display": true,
          "fallback": "BE = 4.8 + 1.6 = 6.4 m = 4 × 1.6 m"
        }
      }
    ],
    "answer": "Length of the shadow = 1.6 m",
    "answerTa": "சிறுவனுடைய நிழலின் நீளம் = 1.6 மீ",
    "answerMath": {
      "latex": "DE = 1.6\\text{ m}",
      "display": true,
      "fallback": "Length of the shadow = 1.6 m"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Real-world modeling with unit conversion, motion formula, and AA triangle similarity."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 166 / PDF p. 172, Tamil printed p. 171 / PDF p. 177.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-5",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.5",
      "ta": "எடுத்துக்காட்டு 4.5"
    },
    "title": {
      "en": "Proving AA Similarity and Finding a Side Length",
      "ta": "AA வடிவொத்தமையை நிரூபித்து பக்க நீளம் காணுதல்"
    },
    "q": {
      "en": "In Fig. 4.20, ∠A = ∠CED, AB = 9 cm, CD = 8 cm, DA = 7 cm, CE = 10 cm, EB = 2 cm, and DE = x. Prove that △CAB ~ △CED and find the value of x.",
      "ta": "படம் 4.20-இல் ∠A = ∠CED, AB = 9 செ.மீ, CD = 8 செ.மீ, DA = 7 செ.மீ, CE = 10 செ.மீ, EB = 2 செ.மீ மற்றும் DE = x எனில், △CAB ~ △CED என நிரூபிக்கவும். மேலும் x-இன் மதிப்பு காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Use the common angle ∠C and the given equal angles ∠A = ∠CED to establish △CAB ~ △CED by AA similarity, then equate corresponding side ratios to find x.",
        "ta": "விரைவுத் தீர்வு: பொதுக் கோணம் ∠C மற்றும் கொடுக்கப்பட்ட ∠A = ∠CED ஆகியவற்றைக் கொண்டு AA விதிமுறைப்படி △CAB ~ △CED என நிரூபித்து, ஒத்த பக்க விகிதங்களால் x-ஐக் காண்க.",
        "eq": "∠C common, ∠A = ∠CED ⇒ △CAB ~ △CED (AA) ⇒ AB/DE = CB/CD",
        "math": {
          "latex": "\\angle C \\text{ common},\\; \\angle A = \\angle CED \\implies \\triangle CAB \\sim \\triangle CED \\implies \\dfrac{AB}{DE} = \\dfrac{CB}{CD}",
          "display": true,
          "fallback": "∠C common, ∠A = ∠CED ⇒ △CAB ~ △CED (AA) ⇒ AB/DE = CB/CD"
        }
      },
      {
        "en": "In △CAB and △CED, ∠C is common and ∠A = ∠CED is given. Therefore, by the AA criterion of similarity, △CAB ~ △CED.",
        "ta": "△CAB மற்றும் △CED-இல், ∠C பொதுவானது மற்றும் ∠A = ∠CED எனக் கொடுக்கப்பட்டுள்ளது. எனவே AA வடிவொத்தமை விதிமுறைப்படி △CAB ~ △CED ஆகும்.",
        "eq": "△CAB ~ △CED (by AA similarity) ⇒ CA/CE = AB/DE = CB/CD",
        "math": {
          "latex": "\\triangle CAB \\sim \\triangle CED \\implies \\dfrac{CA}{CE} = \\dfrac{AB}{DE} = \\dfrac{CB}{CD}",
          "display": true,
          "fallback": "△CAB ~ △CED (by AA similarity) ⇒ CA/CE = AB/DE = CB/CD"
        }
      },
      {
        "en": "Substitute AB = 9 cm, DE = x, CB = CE + EB = 10 + 2 = 12 cm, and CD = 8 cm into AB/DE = CB/CD and solve for x.",
        "ta": "AB = 9 செ.மீ, DE = x, CB = CE + EB = 10 + 2 = 12 செ.மீ மற்றும் CD = 8 செ.மீ ஆகியவற்றை AB/DE = CB/CD சமன்பாட்டில் பிரதியிட்டு x-ஐக் காண்க.",
        "eq": "9/x = (10 + 2)/8 = 12/8 ⇒ x = (8 × 9)/12 = 6 cm",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{AB}{DE} &= \\dfrac{CB}{CD} \\\\ \\dfrac{9}{x} &= \\dfrac{10 + 2}{8} = \\dfrac{12}{8} \\\\ x &= \\dfrac{8 \\times 9}{12} = 6\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "9/x = (10 + 2)/8 = 12/8 ⇒ x = (8 × 9)/12 = 6 cm"
        }
      },
      {
        "en": "Understand Deeply — Careful Correspondence When Sides Are Flipped: Notice that E lies on CB while D lies on CA, yet ∠A = ∠CED flips the pairing so CA pairs with CE and CB pairs with CD! Check the third ratio: CA/CE = (8 + 7)/10 = 15/10 = 3/2, matching CB/CD = 12/8 = 3/2.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — எதிரெதிர் ஒத்த பக்கங்களைக் கவனித்தல்: D ஆனது CA-இன் மீதும் E ஆனது CB-இன் மீதும் இருந்தாலும், ∠A = ∠CED என்பதால் CA ஆனது CE-உடனும் CB ஆனது CD-உடனும் பொருந்துகிறது. சரிபார்ப்பு: CA/CE = (8+7)/10 = 3/2 = 12/8 = CB/CD.",
        "eq": "CA/CE = 15/10 = 3/2 = CB/CD = 12/8 = AB/DE = 9/6",
        "math": {
          "latex": "\\dfrac{CA}{CE} = \\dfrac{15}{10} = \\dfrac{3}{2} = \\dfrac{12}{8} = \\dfrac{CB}{CD} = \\dfrac{9}{6}",
          "display": true,
          "fallback": "CA/CE = 15/10 = 3/2 = CB/CD = 12/8 = AB/DE = 9/6"
        }
      }
    ],
    "answer": "△CAB ~ △CED (proved); x = 6 cm",
    "answerTa": "△CAB ~ △CED (நிரூபிக்கப்பட்டது); x = 6 செ.மீ",
    "answerMath": {
      "latex": "\\triangle CAB \\sim \\triangle CED,\\qquad x = 6\\text{ cm}",
      "display": true,
      "fallback": "△CAB ~ △CED (proved); x = 6 cm"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Non-parallel flipped AA similarity requiring careful vertex correspondence."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 166 / PDF p. 172, Tamil printed p. 171 / PDF p. 177.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-6",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.6",
      "ta": "எடுத்துக்காட்டு 4.6"
    },
    "title": {
      "en": "Finding a Perpendicular Segment Using Similar Triangles",
      "ta": "வடிவொத்த முக்கோணங்கள் மூலம் செங்குத்துப் பக்க நீளம் காணுதல்"
    },
    "q": {
      "en": "In Fig. 4.21, QA and PB are perpendiculars to AB. If AO = 10 cm, BO = 6 cm, and PB = 9 cm, find AQ.",
      "ta": "படம் 4.21-இல், QA மற்றும் PB ஆனது AB-க்கு செங்குத்தாகும். AO = 10 செ.மீ, BO = 6 செ.மீ மற்றும் PB = 9 செ.மீ எனில், AQ-ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Prove △AOQ ~ △BOP using right angles and vertically opposite angles (AA similarity), then set up AO/BO = AQ/BP to find AQ.",
        "ta": "விரைவுத் தீர்வு: செங்கோணங்கள் மற்றும் குத்தெதிர் கோணங்களைக் கொண்டு AA விதிமுறைப்படி △AOQ ~ △BOP என நிரூபித்து, AO/BO = AQ/BP மூலம் AQ-ஐக் காண்க.",
        "eq": "△AOQ ~ △BOP (AA) ⇒ AO/BO = AQ/BP",
        "math": {
          "latex": "\\triangle AOQ \\sim \\triangle BOP \\implies \\dfrac{AO}{BO} = \\dfrac{AQ}{BP}",
          "display": true,
          "fallback": "△AOQ ~ △BOP (AA) ⇒ AO/BO = AQ/BP"
        }
      },
      {
        "en": "In △AOQ and △BOP, ∠OAQ = ∠OBP = 90° (since QA ⊥ AB and PB ⊥ AB) and ∠AOQ = ∠BOP (vertically opposite angles). By AA similarity, △AOQ ~ △BOP.",
        "ta": "△AOQ மற்றும் △BOP-இல், ∠OAQ = ∠OBP = 90° (ஏனெனில் QA ⊥ AB, PB ⊥ AB) மற்றும் ∠AOQ = ∠BOP (குத்தெதிர் கோணங்கள்). எனவே AA விதிமுறைப்படி △AOQ ~ △BOP ஆகும்.",
        "eq": "∠OAQ = ∠OBP = 90°, ∠AOQ = ∠BOP ⇒ △AOQ ~ △BOP",
        "math": {
          "latex": "\\angle OAQ = \\angle OBP = 90^\\circ,\\quad \\angle AOQ = \\angle BOP \\implies \\triangle AOQ \\sim \\triangle BOP",
          "display": true,
          "fallback": "∠OAQ = ∠OBP = 90°, ∠AOQ = ∠BOP ⇒ △AOQ ~ △BOP"
        }
      },
      {
        "en": "Equate the corresponding side ratios and substitute AO = 10 cm, BO = 6 cm, BP = 9 cm to solve for AQ.",
        "ta": "ஒத்த பக்கங்களின் விகிதங்களைச் சமப்படுத்தி AO = 10 செ.மீ, BO = 6 செ.மீ, BP = 9 செ.மீ எனப் பிரதியிட்டு AQ-ஐக் காண்க.",
        "eq": "AO/BO = AQ/BP ⇒ 10/6 = AQ/9 ⇒ AQ = (10 × 9)/6 = 15 cm",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{AO}{BO} &= \\dfrac{AQ}{BP} \\\\ \\dfrac{10}{6} &= \\dfrac{AQ}{9} \\\\ AQ &= \\dfrac{10 \\times 9}{6} = 15\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "AO/BO = AQ/BP ⇒ 10/6 = AQ/9 ⇒ AQ = (10 × 9)/6 = 15 cm"
        }
      },
      {
        "en": "Understand Deeply — Bow-Tie (Hourglass) Similarity: Whenever two segments perpendicular to a common transversal meet at an interior crossing point O, the two triangles form a classic 'bow-tie' configuration with parallel bases (QA ∥ PB). Here the scale factor from △BOP to △AOQ is 10/6 = 5/3, so AQ = (5/3) × 9 = 15 cm.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இருபுற வடிவொத்த முக்கோண அமைப்பு: ஒரு பொதுக்கோட்டிற்குச் செங்குத்தாக உள்ள இரு கோட்டுத்துண்டுகள் O புள்ளியில் வெட்டும்போது, இரு முக்கோணங்களும் இணையான அடிப்பக்கங்களுடன் (QA ∥ PB) வடிவொத்தவையாகும். இங்கு அளவுக் காரணி 10/6 = 5/3 என்பதால் AQ = (5/3) × 9 = 15 செ.மீ ஆகும்.",
        "eq": "Scale factor k = 10/6 = 5/3 ⇒ AQ = (5/3) × 9 = 15 cm",
        "math": {
          "latex": "k = \\dfrac{10}{6} = \\dfrac{5}{3} \\implies AQ = \\dfrac{5}{3} \\times 9 = 15\\text{ cm}",
          "display": true,
          "fallback": "Scale factor k = 10/6 = 5/3 ⇒ AQ = (5/3) × 9 = 15 cm"
        }
      }
    ],
    "answer": "AQ = 15 cm",
    "answerTa": "AQ = 15 செ.மீ",
    "answerMath": {
      "latex": "AQ = 15\\text{ cm}",
      "display": true,
      "fallback": "AQ = 15 cm"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Standard AA similarity with right angles and vertically opposite angles."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 167 / PDF p. 173, Tamil printed p. 171 / PDF p. 177.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-7",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.7",
      "ta": "எடுத்துக்காட்டு 4.7"
    },
    "title": {
      "en": "Finding a Side Length from Perimeters of Similar Triangles",
      "ta": "வடிவொத்த முக்கோணங்களின் சுற்றளவுகளிலிருந்து பக்க நீளம் காணுதல்"
    },
    "q": {
      "en": "The perimeters of two similar triangles ABC and PQR are respectively 36 cm and 24 cm. If PQ = 10 cm, find AB.",
      "ta": "வடிவொத்த முக்கோணங்கள் ABC மற்றும் PQR-இன் சுற்றளவுகள் முறையே 36 செ.மீ மற்றும் 24 செ.மீ ஆகும். PQ = 10 செ.மீ எனில், AB-ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Use the property that the ratio of corresponding sides of two similar triangles equals the ratio of their perimeters, then solve AB/PQ = 36/24.",
        "ta": "விரைவுத் தீர்வு: வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்களின் விகிதம் அவற்றின் சுற்றளவுகளின் விகிதத்திற்குச் சமம் என்ற பண்பைப் பயன்படுத்தி AB/PQ = 36/24-ஐத் தீர்க்கவும்.",
        "eq": "AB/PQ = Perimeter(△ABC)/Perimeter(△PQR) = 36/24",
        "math": {
          "latex": "\\dfrac{AB}{PQ} = \\dfrac{\\text{Perimeter}(\\triangle ABC)}{\\text{Perimeter}(\\triangle PQR)} = \\dfrac{36}{24}",
          "display": true,
          "fallback": "AB/PQ = Perimeter(△ABC)/Perimeter(△PQR) = 36/24"
        }
      },
      {
        "en": "Since △ABC ~ △PQR, every pair of corresponding sides has the same ratio as the ratio of the perimeters.",
        "ta": "△ABC ~ △PQR என்பதால், ஒவ்வொரு ஒத்த பக்க இணையின் விகிதமும் சுற்றளவுகளின் விகிதத்திற்குச் சமம்.",
        "eq": "AB/PQ = BC/QR = AC/PR = 36/24 = 3/2",
        "math": {
          "latex": "\\dfrac{AB}{PQ} = \\dfrac{BC}{QR} = \\dfrac{AC}{PR} = \\dfrac{36}{24} = \\dfrac{3}{2}",
          "display": true,
          "fallback": "AB/PQ = BC/QR = AC/PR = 36/24 = 3/2"
        }
      },
      {
        "en": "Substitute PQ = 10 cm and solve for AB.",
        "ta": "PQ = 10 செ.மீ எனப் பிரதியிட்டு AB-ஐக் காண்க.",
        "eq": "AB/10 = 36/24 ⇒ AB = (36 × 10)/24 = 15 cm",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{AB}{10} &= \\dfrac{36}{24} \\\\ AB &= \\dfrac{36 \\times 10}{24} = 15\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "AB/10 = 36/24 ⇒ AB = (36 × 10)/24 = 15 cm"
        }
      },
      {
        "en": "Understand Deeply — Why Perimeters Share the Linear Scale Factor: If AB = k·PQ, BC = k·QR, and AC = k·PR, then adding all three equations gives AB + BC + AC = k(PQ + QR + PR). Thus perimeter scales linearly by k (here k = 3/2), unlike area which scales by k².",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சுற்றளவும் ஒரே நேரியல் விகிதத்தில் மாறும் காரணம்: AB = k·PQ, BC = k·QR, AC = k·PR எனில், மூன்றையும் கூட்டும்போது AB + BC + AC = k(PQ + QR + PR) கிடைக்கும். எனவே சுற்றளவு k மடங்காக (இங்கு k = 3/2) மாறும்; பரப்பளவு போல் k² ஆக மாறாது.",
        "eq": "(AB + BC + AC)/(PQ + QR + PR) = k = 3/2",
        "math": {
          "latex": "\\dfrac{AB + BC + AC}{PQ + QR + PR} = \\dfrac{k(PQ + QR + PR)}{PQ + QR + PR} = k = \\dfrac{3}{2}",
          "display": true,
          "fallback": "(AB + BC + AC)/(PQ + QR + PR) = k = 3/2"
        }
      }
    ],
    "answer": "AB = 15 cm",
    "answerTa": "AB = 15 செ.மீ",
    "answerMath": {
      "latex": "AB = 15\\text{ cm}",
      "display": true,
      "fallback": "AB = 15 cm"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct application of the perimeter ratio theorem for similar triangles."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 167 / PDF p. 173, Tamil printed p. 171 / PDF p. 177.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-8",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.8",
      "ta": "எடுத்துக்காட்டு 4.8"
    },
    "title": {
      "en": "Area of a Similar Triangle from Side Lengths",
      "ta": "வடிவொத்த முக்கோணங்களின் பக்கங்களிலிருந்து பரப்பளவு காணுதல்"
    },
    "q": {
      "en": "If △ABC is similar to △DEF such that BC = 3 cm, EF = 4 cm, and area of △ABC = 54 cm², find the area of △DEF.",
      "ta": "△ABC ஆனது △DEF-க்கு வடிவொத்தவை. மேலும் BC = 3 செ.மீ, EF = 4 செ.மீ மற்றும் முக்கோணம் ABC-இன் பரப்பு = 54 செ.மீ² எனில், △DEF-இன் பரப்பைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply the area ratio theorem for similar triangles — Area(△ABC)/Area(△DEF) = BC²/EF² — and solve for Area(△DEF).",
        "ta": "விரைவுத் தீர்வு: இரு வடிவொத்த முக்கோணங்களின் பரப்புகளின் விகிதம் ஒத்த பக்கங்களின் வர்க்கங்களின் விகிதத்திற்குச் சமம் என்ற தேற்றத்தைப் பயன்படுத்தி △DEF-இன் பரப்பைக் காண்க.",
        "eq": "Area(△ABC)/Area(△DEF) = BC²/EF²",
        "math": {
          "latex": "\\dfrac{\\text{Area}(\\triangle ABC)}{\\text{Area}(\\triangle DEF)} = \\dfrac{BC^2}{EF^2}",
          "display": true,
          "fallback": "Area(△ABC)/Area(△DEF) = BC²/EF²"
        }
      },
      {
        "en": "Substitute Area(△ABC) = 54 cm², BC = 3 cm, and EF = 4 cm into the area ratio formula.",
        "ta": "△ABC-இன் பரப்பு = 54 செ.மீ², BC = 3 செ.மீ மற்றும் EF = 4 செ.மீ ஆகியவற்றைப் பிரதியிடுக.",
        "eq": "54 / Area(△DEF) = 3² / 4² = 9 / 16",
        "math": {
          "latex": "\\dfrac{54}{\\text{Area}(\\triangle DEF)} = \\dfrac{3^2}{4^2} = \\dfrac{9}{16}",
          "display": true,
          "fallback": "54 / Area(△DEF) = 3² / 4² = 9 / 16"
        }
      },
      {
        "en": "Cross-multiply and simplify to obtain Area(△DEF).",
        "ta": "குறுக்குப் பெருக்கல் செய்து சுருக்கி △DEF-இன் பரப்பளவைக் காண்க.",
        "eq": "Area(△DEF) = (16 × 54)/9 = 16 × 6 = 96 cm²",
        "math": {
          "latex": "\\text{Area}(\\triangle DEF) = \\dfrac{16 \\times 54}{9} = 16 \\times 6 = 96\\text{ cm}^2",
          "display": true,
          "fallback": "Area(△DEF) = (16 × 54)/9 = 16 × 6 = 96 cm²"
        }
      },
      {
        "en": "Understand Deeply — Why Area Scales as the Square of the Side Ratio: Both the base and the corresponding height of △DEF are 4/3 times those of △ABC, so the area (1/2 × base × height) multiplies by (4/3) × (4/3) = 16/9, never just 4/3.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பரப்பளவு பக்க விகிதத்தின் வர்க்கமாக மாறும் காரணம்: △DEF-இன் அடிப்பக்கமும் குத்துயரமும் △ABC-ஐ விட 4/3 மடங்கு என்பதால், பரப்பளவு (1/2 × அடிப்பக்கம் × உயரம்) ஆனது (4/3)² = 16/9 மடங்காக உயரும்.",
        "eq": "54 × (4/3)² = 54 × (16/9) = 96 cm²",
        "math": {
          "latex": "54 \\times \\left(\\dfrac{4}{3}\\right)^2 = 54 \\times \\dfrac{16}{9} = 96\\text{ cm}^2",
          "display": true,
          "fallback": "54 × (4/3)² = 54 × (16/9) = 96 cm²"
        }
      }
    ],
    "answer": "Area(△DEF) = 96 cm²",
    "answerTa": "△DEF-இன் பரப்பளவு = 96 செ.மீ²",
    "answerMath": {
      "latex": "\\text{Area}(\\triangle DEF) = 96\\text{ cm}^2",
      "display": true,
      "fallback": "Area(△DEF) = 96 cm²"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct substitution into the squared-ratio area theorem for similar triangles."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 167 / PDF p. 173, Tamil printed p. 172 / PDF p. 178.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-9",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.9",
      "ta": "எடுத்துக்காட்டு 4.9"
    },
    "title": {
      "en": "Height of Intersection of Crossed Lines Between Two Poles",
      "ta": "இரு தூண்களின் குறுக்குக் கோடுகள் சந்திக்கும் புள்ளியின் உயரம்"
    },
    "q": {
      "en": "Two poles of height 'a' metres and 'b' metres are 'p' metres apart. Prove that the height of the point of intersection of the lines joining the top of each pole to the foot of the opposite pole is given by ab/(a + b) metres.",
      "ta": "p மீட்டர் இடைவெளியில் a மீட்டர் மற்றும் b மீட்டர் உயரமுள்ள இரண்டு தூண்கள் உள்ளன. தூண்களின் உச்சியிலிருந்து எதிரேயுள்ள தூண்களின் அடிக்கு வரையப்படும் கோடுகள் சந்திக்கும் புள்ளியின் உயரமானது ab/(a + b) மீட்டர் என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Drop perpendicular OL = h from the intersection point O to the ground AC = p, split AC into CL = x and LA = y, express x and y via two AA similar triangle pairs, and add them to eliminate p.",
        "ta": "விரைவுத் தீர்வு: சந்திக்கும் புள்ளி O-விலிருந்து தரை AC = p-க்கு செங்குத்து OL = h வரைந்து, CL = x, LA = y எனக் கொண்டு, இரு AA வடிவொத்த முக்கோண இணைகளால் x, y மதிப்புகளைக் கூட்டி h-ஐ நிரூபிக்கவும்.",
        "eq": "x = ph/a, y = ph/b and x + y = p ⇒ h = ab/(a + b)",
        "math": {
          "latex": "x = \\dfrac{ph}{a},\\quad y = \\dfrac{ph}{b},\\quad x + y = p \\implies h = \\dfrac{ab}{a + b}",
          "display": true,
          "fallback": "x = ph/a, y = ph/b and x + y = p ⇒ h = ab/(a + b)"
        }
      },
      {
        "en": "Let poles AB = a m and CD = b m stand vertically at distance AC = p m apart. Let AD and BC intersect at O, with OL ⊥ AC, OL = h, CL = x, and LA = y, so x + y = p.",
        "ta": "AB = a மீ மற்றும் CD = b மீ உயரமுள்ள இரு தூண்கள் AC = p மீ இடைவெளியில் செங்குத்தாக உள்ளன என்க. AD மற்றும் BC சந்திக்கும் புள்ளி O-விலிருந்து OL ⊥ AC வரைக. OL = h, CL = x, LA = y எனில் x + y = p ஆகும்.",
        "eq": "x + y = p",
        "math": {
          "latex": "CL + LA = x + y = p",
          "display": true,
          "fallback": "x + y = p"
        }
      },
      {
        "en": "In △CAB and △CLO, ∠CAB = ∠CLO = 90° and ∠C is common, so △CAB ~ △CLO (AA similarity). Equate corresponding sides to express x in terms of p, h, and a.",
        "ta": "△CAB மற்றும் △CLO-இல் ∠CAB = ∠CLO = 90° மற்றும் ∠C பொதுவானது; எனவே AA விதிமுறைப்படி △CAB ~ △CLO ஆகும். ஒத்த பக்க விகிதத்திலிருந்து x-ஐக் காண்க.",
        "eq": "CA/CL = AB/LO ⇒ p/x = a/h ⇒ x = ph/a  ...(1)",
        "math": {
          "latex": "\\dfrac{CA}{CL} = \\dfrac{AB}{LO} \\implies \\dfrac{p}{x} = \\dfrac{a}{h} \\implies x = \\dfrac{ph}{a} \\quad \\text{--- (1)}",
          "display": true,
          "fallback": "CA/CL = AB/LO ⇒ p/x = a/h ⇒ x = ph/a  ...(1)"
        }
      },
      {
        "en": "Similarly, in △ALO and △ACD, ∠ALO = ∠ACD = 90° and ∠A is common, so △ALO ~ △ACD (AA similarity). Express y in terms of p, h, and b.",
        "ta": "இதேபோல் △ALO மற்றும் △ACD-இல் ∠ALO = ∠ACD = 90° மற்றும் ∠A பொதுவானது; எனவே AA விதிமுறைப்படி △ALO ~ △ACD ஆகும். இதிலிருந்து y-ஐக் காண்க.",
        "eq": "AL/AC = OL/DC ⇒ y/p = h/b ⇒ y = ph/b  ...(2)",
        "math": {
          "latex": "\\dfrac{AL}{AC} = \\dfrac{OL}{DC} \\implies \\dfrac{y}{p} = \\dfrac{h}{b} \\implies y = \\dfrac{ph}{b} \\quad \\text{--- (2)}",
          "display": true,
          "fallback": "AL/AC = OL/DC ⇒ y/p = h/b ⇒ y = ph/b  ...(2)"
        }
      },
      {
        "en": "Add equations (1) and (2), substitute x + y = p, cancel p ≠ 0, and solve for h.",
        "ta": "சமன்பாடுகள் (1) மற்றும் (2)-ஐக் கூட்டி, x + y = p எனப் பிரதியிட்டு, p-ஐ நீக்கி h-இன் மதிப்பைப் பெறுக.",
        "eq": "p = ph(1/a + 1/b) ⇒ 1 = h(a + b)/(ab) ⇒ h = ab/(a + b) m",
        "math": {
          "latex": "\\begin{aligned} x + y &= \\dfrac{ph}{a} + \\dfrac{ph}{b} \\\\ p &= ph\\left(\\dfrac{1}{a} + \\dfrac{1}{b}\\right) \\\\ 1 &= h\\left(\\dfrac{a + b}{ab}\\right) \\implies h = \\dfrac{ab}{a + b}\\text{ m} \\end{aligned}",
          "display": true,
          "fallback": "p = ph(1/a + 1/b) ⇒ 1 = h(a + b)/(ab) ⇒ h = ab/(a + b) m"
        }
      },
      {
        "en": "Understand Deeply — Independent of the Distance p: Remarkably, p cancels out completely! Whether the two poles are 2 metres or 200 metres apart, the crossing height is always half the harmonic mean of a and b, satisfying 1/h = 1/a + 1/b.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இடைவெளி p-ஐச் சார்ந்து இல்லை: இறுதிச் சமன்பாட்டில் p முழுமையாக நீக்கப்படுகிறது. இரு தூண்கள் 2 மீ அல்லது 200 மீ இடைவெளியில் இருந்தாலும் சந்திக்கும் உயரம் மாறாது; அது எப்போதும் 1/h = 1/a + 1/b என்ற இசைச்சராசரி உறவை நிறைவு செய்யும்.",
        "eq": "1/h = 1/a + 1/b ⇒ h = ab/(a + b) (independent of p)",
        "math": {
          "latex": "\\dfrac{1}{h} = \\dfrac{1}{a} + \\dfrac{1}{b} \\implies h = \\dfrac{ab}{a + b}",
          "display": true,
          "fallback": "1/h = 1/a + 1/b ⇒ h = ab/(a + b) (independent of p)"
        }
      }
    ],
    "answer": "Height of the point of intersection h = ab/(a + b) metres (proved)",
    "answerTa": "சந்திக்கும் புள்ளியின் உயரம் h = ab/(a + b) மீட்டர் (நிரூபிக்கப்பட்டது)",
    "answerMath": {
      "latex": "h = \\dfrac{ab}{a + b}\\text{ m}",
      "display": true,
      "fallback": "Height of the point of intersection h = ab/(a + b) metres (proved)"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Symbolic geometric proof combining two AA similarity pairs and algebraic elimination of p."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 167 / PDF p. 173, Tamil printed p. 172 / PDF p. 178.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-10",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.10",
      "ta": "எடுத்துக்காட்டு 4.10"
    },
    "title": {
      "en": "Constructing a Similar Triangle with Scale Factor 3/5 (< 1)",
      "ta": "அளவு காரணி 3/5 (< 1) கொண்ட வடிவொத்த முக்கோணம் வரைதல்"
    },
    "q": {
      "en": "Construct a triangle similar to a given triangle PQR with its sides equal to 3/5 of the corresponding sides of the triangle PQR (scale factor 3/5 < 1).",
      "ta": "கொடுக்கப்பட்ட முக்கோணம் PQR-க்கு ஒத்த பக்கங்களின் விகிதம் 3/5 என அமையுமாறு ஒரு வடிவொத்த முக்கோணம் வரைக. (அளவு காரணி 3/5 < 1)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Draw any △PQR, mark 5 equal divisions on an acute ray QX opposite to P, join Q5 to R, draw Q3R′ ∥ Q5R, and then draw R′P′ ∥ RP to obtain the reduced similar triangle △P′QR′.",
        "ta": "விரைவுத் தீர்வு: ஏதேனும் △PQR வரைந்து, P-க்கு எதிர் திசையில் QX கதிரில் 5 சம பாகங்களைக் குறித்து, Q5R-ஐ இணைத்து, Q3R′ ∥ Q5R மற்றும் R′P′ ∥ RP வரைந்து சிறிய வடிவொத்த முக்கோணம் △P′QR′-ஐ அமைக்கவும்.",
        "eq": "Scale factor = 3/5 < 1 ⇒ △P′QR′ lies inside △PQR",
        "math": {
          "latex": "\\text{Scale factor } = \\dfrac{3}{5} < 1 \\implies \\triangle P'QR' \\sim \\triangle PQR",
          "display": true,
          "fallback": "Scale factor = 3/5 < 1 ⇒ △P′QR′ lies inside △PQR"
        }
      },
      {
        "en": "Steps 1–3 (Base triangle and equal divisions): (1) Construct △PQR with any convenient measurements. (2) Draw a ray QX making an acute angle with QR on the side opposite to vertex P. (3) Using a compass, locate 5 points (the greater of 3 and 5) Q1, Q2, Q3, Q4, Q5 on QX such that QQ1 = Q1Q2 = Q2Q3 = Q3Q4 = Q4Q5.",
        "ta": "படிகள் 1–3 (அடிப்படை முக்கோணம் மற்றும் சம பிரிவுகள்): (1) ஏதேனும் ஓர் அளவைக் கொண்டு △PQR வரைக. (2) QR-உடன் குறுங்கோணம் ஏற்படுத்துமாறு P-க்கு எதிர் திசையில் QX கதிர் வரைக. (3) கவராயத்தால் QX-இன் மீது 5 சம தொலைவுப் புள்ளிகள் (3, 5-இல் பெரியது 5) Q1, Q2, Q3, Q4, Q5 ஆகியவற்றை QQ1 = Q1Q2 = Q2Q3 = Q3Q4 = Q4Q5 எனக் குறிக்கவும்.",
        "eq": "QQ1 = Q1Q2 = Q2Q3 = Q3Q4 = Q4Q5 ⇒ QQ3/QQ5 = 3/5",
        "math": {
          "latex": "QQ_1 = Q_1Q_2 = Q_2Q_3 = Q_3Q_4 = Q_4Q_5 \\implies \\dfrac{QQ_3}{QQ_5} = \\dfrac{3}{5}",
          "display": true,
          "fallback": "QQ1 = Q1Q2 = Q2Q3 = Q3Q4 = Q4Q5 ⇒ QQ3/QQ5 = 3/5"
        }
      },
      {
        "en": "Steps 4–5 (Parallel lines to form △P′QR′): (4) Join Q5R, and through Q3 draw a line parallel to Q5R (by copying ∠QQ5R at Q3) intersecting QR at R′. (5) Through R′, draw a line parallel to RP (by copying ∠QRP at R′) intersecting QP at P′. Then △P′QR′ is the required triangle.",
        "ta": "படிகள் 4–5 (இணை கோடுகள் மூலம் △P′QR′ அமைத்தல்): (4) Q5R-ஐ இணைத்து, Q3 வழியே Q5R-க்கு இணையாக ஒரு கோடு வரைக; இது QR-ஐ R′-இல் சந்திக்கும். (5) R′ வழியே RP-க்கு இணையாக வரைந்த கோடு QP-ஐ P′-இல் சந்திக்கும். △P′QR′ என்பது தேவையான வடிவொத்த முக்கோணம் ஆகும்.",
        "eq": "Q3R′ ∥ Q5R and R′P′ ∥ RP ⇒ QR′/QR = QP′/QP = P′R′/PR = 3/5",
        "math": {
          "latex": "Q_3R' \\parallel Q_5R \\text{ and } R'P' \\parallel RP \\implies \\dfrac{QR'}{QR} = \\dfrac{QP'}{QP} = \\dfrac{P'R'}{PR} = \\dfrac{3}{5}",
          "display": true,
          "fallback": "Q3R′ ∥ Q5R and R′P′ ∥ RP ⇒ QR′/QR = QP′/QP = P′R′/PR = 3/5"
        }
      },
      {
        "en": "Understand Deeply — Mathematical Justification via BPT: Because Q3R′ ∥ Q5R in △QQ5R, the Basic Proportionality Theorem gives QR′/QR = QQ3/QQ5 = 3/5. Then R′P′ ∥ RP gives ∠QP′R′ = ∠QPR and ∠QR′P′ = ∠QRP, so △P′QR′ ~ △PQR with exact scale factor 3/5.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — அடிப்படை விகிதசம தேற்ற நியாயம்: △QQ5R-இல் Q3R′ ∥ Q5R என்பதால் QR′/QR = QQ3/QQ5 = 3/5 கிடைக்கும். மேலும் R′P′ ∥ RP என்பதால் ஒத்த கோணங்கள் சமமாகி △P′QR′ ~ △PQR என்ற வடிவொத்த முக்கோணம் சரியாக 3/5 அளவுக் காரணியுடன் அமைகிறது.",
        "eq": "△P′QR′ ~ △PQR with side ratio 3/5",
        "math": {
          "latex": "\\dfrac{QP'}{QP} = \\dfrac{QR'}{QR} = \\dfrac{P'R'}{PR} = \\dfrac{3}{5}",
          "display": true,
          "fallback": "△P′QR′ ~ △PQR with side ratio 3/5"
        }
      }
    ],
    "answer": "△P′QR′ is the required similar triangle with scale factor 3/5",
    "answerTa": "△P′QR′ என்பது 3/5 அளவுக் காரணியுடன் தேவையான வடிவொத்த முக்கோணம் ஆகும்",
    "answerMath": {
      "latex": "\\triangle P'QR' \\sim \\triangle PQR,\\quad \\text{scale factor } = \\dfrac{3}{5}",
      "display": true,
      "fallback": "△P′QR′ is the required similar triangle with scale factor 3/5"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Ruler-and-compass geometric construction using equal ray divisions and parallel lines."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 169 / PDF p. 175, Tamil printed p. 174 / PDF p. 180.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-11",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.11",
      "ta": "எடுத்துக்காட்டு 4.11"
    },
    "title": {
      "en": "Constructing a Similar Triangle with Scale Factor 7/4 (> 1)",
      "ta": "அளவு காரணி 7/4 (> 1) கொண்ட வடிவொத்த முக்கோணம் வரைதல்"
    },
    "q": {
      "en": "Construct a triangle similar to a given triangle PQR with its sides equal to 7/4 of the corresponding sides of the triangle PQR (scale factor 7/4 > 1).",
      "ta": "கொடுக்கப்பட்ட முக்கோணம் PQR-க்கு ஒத்த பக்கங்களின் விகிதம் 7/4 என அமையுமாறு ஒரு வடிவொத்த முக்கோணம் வரைக. (அளவு காரணி 7/4 > 1)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Draw any △PQR, mark 7 equal divisions on an acute ray QX, join Q4 to R, draw Q7R′ ∥ Q4R to meet extended QR at R′, and draw R′P′ ∥ RP to meet extended QP at P′.",
        "ta": "விரைவுத் தீர்வு: △PQR வரைந்து, QX கதிரில் 7 சம பாகங்களைக் குறித்து, Q4-ஐ R-உடன் இணைத்து, Q7 வழியே Q4R-க்கு இணையாகக் கோடு வரைந்து நீட்டிக்கப்பட்ட QR-ஐ R′-இல் சந்திக்கச் செய்து, R′P′ ∥ RP வரைந்து △P′QR′-ஐப் பெறுக.",
        "eq": "Scale factor = 7/4 > 1 ⇒ △P′QR′ encloses △PQR",
        "math": {
          "latex": "\\text{Scale factor } = \\dfrac{7}{4} > 1 \\implies \\triangle P'QR' \\sim \\triangle PQR",
          "display": true,
          "fallback": "Scale factor = 7/4 > 1 ⇒ △P′QR′ encloses △PQR"
        }
      },
      {
        "en": "Steps 1–3 (Base triangle and 7 equal divisions): (1) Construct △PQR with any measurement. (2) Draw a ray QX making an acute angle with QR on the side opposite to P. (3) Mark 7 equal-spaced points (the greater of 7 and 4) Q1, Q2, ..., Q7 on QX so that QQ1 = Q1Q2 = ... = Q6Q7.",
        "ta": "படிகள் 1–3 (அடிப்படை முக்கோணம் மற்றும் 7 சம பிரிவுகள்): (1) ஏதேனும் அளவில் △PQR வரைக. (2) P-க்கு எதிர் திசையில் QR-உடன் குறுங்கோணம் ஏற்படுத்துமாறு QX கதிர் வரைக. (3) QX-இன் மீது 7 சம தொலைவுப் புள்ளிகள் (7, 4-இல் பெரியது 7) Q1, Q2, ..., Q7 ஆகியவற்றை QQ1 = Q1Q2 = ... = Q6Q7 எனக் குறிக்கவும்.",
        "eq": "QQ1 = Q1Q2 = Q2Q3 = Q3Q4 = Q4Q5 = Q5Q6 = Q6Q7 ⇒ QQ7/QQ4 = 7/4",
        "math": {
          "latex": "QQ_1 = Q_1Q_2 = \\dots = Q_6Q_7 \\implies \\dfrac{QQ_7}{QQ_4} = \\dfrac{7}{4}",
          "display": true,
          "fallback": "QQ1 = Q1Q2 = Q2Q3 = Q3Q4 = Q4Q5 = Q5Q6 = Q6Q7 ⇒ QQ7/QQ4 = 7/4"
        }
      },
      {
        "en": "Steps 4–5 (Extending sides with parallels): (4) Join Q4 (denominator 4) to R, and through Q7 (numerator 7) draw a line parallel to Q4R meeting the extended ray QR at R′. (5) Through R′, draw a line parallel to RP meeting the extended ray QP at P′. Then △P′QR′ is the required enlarged triangle.",
        "ta": "படிகள் 4–5 (இணை கோடுகள் மூலம் நீட்டித்தல்): (4) Q4-ஐ (பகுதி 4) R-உடன் இணைத்து, Q7 (தொகுதி 7) வழியே Q4R-க்கு இணையாக வரைந்த கோடு நீட்டிக்கப்பட்ட QR-ஐ R′-இல் சந்திக்கும். (5) R′ வழியே RP-க்கு இணையாக வரைந்த கோடு நீட்டிக்கப்பட்ட QP-ஐ P′-இல் சந்திக்கும். △P′QR′ தேவையான முக்கோணம் ஆகும்.",
        "eq": "Q7R′ ∥ Q4R and R′P′ ∥ RP ⇒ QR′/QR = QP′/QP = P′R′/PR = 7/4",
        "math": {
          "latex": "Q_7R' \\parallel Q_4R \\text{ and } R'P' \\parallel RP \\implies \\dfrac{QR'}{QR} = \\dfrac{QP'}{QP} = \\dfrac{P'R'}{PR} = \\dfrac{7}{4}",
          "display": true,
          "fallback": "Q7R′ ∥ Q4R and R′P′ ∥ RP ⇒ QR′/QR = QP′/QP = P′R′/PR = 7/4"
        }
      },
      {
        "en": "Understand Deeply — Denominator Always Connects to R: Whether the scale factor m/n is less than 1 or greater than 1, always connect Qn (the denominator) to R, and draw the parallel through Qm (the numerator). When m > n, R′ and P′ fall beyond R and P on the extended sides.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பகுதி எப்போதும் R-உடன் இணையும்: அளவு காரணி m/n எதுவாக இருந்தாலும், பகுதி n-க்கான புள்ளி Qn-ஐ எப்போதும் R-உடன் இணைத்து, தொகுதி m-க்கான Qm வழியே இணை கோடு வரைய வேண்டும். m > n எனில் R′ மற்றும் P′ நீட்டிக்கப்பட்ட பக்கங்களில் அமையும்.",
        "eq": "Connect Q_denominator to R; draw parallel through Q_numerator",
        "math": {
          "latex": "\\dfrac{QR'}{QR} = \\dfrac{QQ_7}{QQ_4} = \\dfrac{7}{4}",
          "display": true,
          "fallback": "Connect Q_denominator to R; draw parallel through Q_numerator"
        }
      }
    ],
    "answer": "△P′QR′ is the required similar triangle with scale factor 7/4",
    "answerTa": "△P′QR′ என்பது 7/4 அளவுக் காரணியுடன் தேவையான வடிவொத்த முக்கோணம் ஆகும்",
    "answerMath": {
      "latex": "\\triangle P'QR' \\sim \\triangle PQR,\\quad \\text{scale factor } = \\dfrac{7}{4}",
      "display": true,
      "fallback": "△P′QR′ is the required similar triangle with scale factor 7/4"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Ruler-and-compass enlargement construction with scale factor greater than 1."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 169 / PDF p. 175, Tamil printed p. 174 / PDF p. 180.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-12",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.12",
      "ta": "எடுத்துக்காட்டு 4.12"
    },
    "title": {
      "en": "Finding Side Lengths Using Thales Theorem (BPT)",
      "ta": "தேல்ஸ் தேற்றத்தைப் பயன்படுத்தி பக்க நீளங்களைக் காணுதல்"
    },
    "q": {
      "en": "In △ABC, if DE ∥ BC, AD = x, DB = x − 2, AE = x + 2, and EC = x − 1, then find the lengths of the sides AB and AC.",
      "ta": "△ABC-இல் DE ∥ BC, AD = x, DB = x − 2, AE = x + 2 மற்றும் EC = x − 1 எனில், பக்கங்கள் AB மற்றும் AC-இன் நீளங்களைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply Thales Theorem (Basic Proportionality Theorem) AD/DB = AE/EC to solve for x, then compute AB = AD + DB and AC = AE + EC.",
        "ta": "விரைவுத் தீர்வு: தேல்ஸ் தேற்றம் AD/DB = AE/EC மூலம் x-ஐக் கண்டுபிடித்து, பின்னர் AB = AD + DB மற்றும் AC = AE + EC ஆகியவற்றைக் கணக்கிடுக.",
        "eq": "AD/DB = AE/EC ⇒ x/(x − 2) = (x + 2)/(x − 1)",
        "math": {
          "latex": "\\dfrac{AD}{DB} = \\dfrac{AE}{EC} \\implies \\dfrac{x}{x - 2} = \\dfrac{x + 2}{x - 1}",
          "display": true,
          "fallback": "AD/DB = AE/EC ⇒ x/(x − 2) = (x + 2)/(x − 1)"
        }
      },
      {
        "en": "Cross-multiply and expand both sides of the proportion.",
        "ta": "விகிதசமத்தைக் குறுக்குப் பெருக்கல் செய்து இரு பக்கங்களையும் விரித்தெழுதுக.",
        "eq": "x(x − 1) = (x − 2)(x + 2) ⇒ x² − x = x² − 4",
        "math": {
          "latex": "\\begin{aligned} x(x - 1) &= (x - 2)(x + 2) \\\\ x^2 - x &= x^2 - 4 \\end{aligned}",
          "display": true,
          "fallback": "x(x − 1) = (x − 2)(x + 2) ⇒ x² − x = x² − 4"
        }
      },
      {
        "en": "Cancel x² from both sides to obtain x = 4, then substitute x = 4 into each segment.",
        "ta": "இரு பக்கங்களிலிருந்தும் x²-ஐ நீக்கி x = 4 எனப் பெற்று, ஒவ்வொரு துண்டின் நீளத்தையும் காண்க.",
        "eq": "−x = −4 ⇒ x = 4; AD = 4, DB = 2, AE = 6, EC = 3",
        "math": {
          "latex": "\\begin{aligned} x &= 4 \\\\ AD &= 4,\\quad DB = 4 - 2 = 2 \\\\ AE &= 4 + 2 = 6,\\quad EC = 4 - 1 = 3 \\end{aligned}",
          "display": true,
          "fallback": "−x = −4 ⇒ x = 4; AD = 4, DB = 2, AE = 6, EC = 3"
        }
      },
      {
        "en": "Add the segments along each side to find AB and AC.",
        "ta": "ஒவ்வொரு பக்கத்தின் இரு துண்டுகளையும் கூட்டி AB மற்றும் AC-ஐக் காண்க.",
        "eq": "AB = AD + DB = 4 + 2 = 6; AC = AE + EC = 6 + 3 = 9",
        "math": {
          "latex": "\\begin{aligned} AB &= AD + DB = 4 + 2 = 6 \\\\ AC &= AE + EC = 6 + 3 = 9 \\end{aligned}",
          "display": true,
          "fallback": "AB = AD + DB = 4 + 2 = 6; AC = AE + EC = 6 + 3 = 9"
        }
      },
      {
        "en": "Understand Deeply — Verify Proportionality & Positivity: Always check that every segment length is positive (here 4, 2, 6, 3 > 0) and that the ratio holds: AD/DB = 4/2 = 2 and AE/EC = 6/3 = 2.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மிகை மதிப்பு மற்றும் விகித சரிபார்ப்பு: அனைத்து பக்கத் துண்டுகளும் மிகை எண்களாக (4, 2, 6, 3 > 0) உள்ளதா என்பதையும், AD/DB = 4/2 = 2 மற்றும் AE/EC = 6/3 = 2 என விகிதம் சமமாக உள்ளதா என்பதையும் சரிபார்க்கவும்.",
        "eq": "AD/DB = 4/2 = 2 = 6/3 = AE/EC",
        "math": {
          "latex": "\\dfrac{AD}{DB} = \\dfrac{4}{2} = 2 = \\dfrac{6}{3} = \\dfrac{AE}{EC}",
          "display": true,
          "fallback": "AD/DB = 4/2 = 2 = 6/3 = AE/EC"
        }
      }
    ],
    "answer": "AB = 6, AC = 9",
    "answerTa": "AB = 6, AC = 9",
    "answerMath": {
      "latex": "AB = 6,\\qquad AC = 9",
      "display": true,
      "fallback": "AB = 6, AC = 9"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Algebraic application of Basic Proportionality Theorem where quadratic terms cancel."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 176 / PDF p. 182, Tamil printed p. 182 / PDF p. 188.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-13",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.13",
      "ta": "எடுத்துக்காட்டு 4.13"
    },
    "title": {
      "en": "Proving Lines Parallel Using the Converse of BPT",
      "ta": "அடிப்படை விகிதசம தேற்றத்தின் மறுதலையால் இணை கோடுகள் நிரூபித்தல்"
    },
    "q": {
      "en": "D and E are respectively the points on the sides AB and AC of a △ABC such that AB = 5.6 cm, AD = 1.4 cm, AC = 7.2 cm, and AE = 1.8 cm. Show that DE ∥ BC.",
      "ta": "△ABC-இன் பக்கங்கள் AB மற்றும் AC-இல் அமைந்த புள்ளிகள் முறையே D மற்றும் E. மேலும் AB = 5.6 செ.மீ, AD = 1.4 செ.மீ, AC = 7.2 செ.மீ மற்றும் AE = 1.8 செ.மீ எனில், DE ∥ BC எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Subtract to find the remaining segments DB and EC, compare AD/DB with AE/EC, and invoke the converse of the Basic Proportionality Theorem.",
        "ta": "விரைவுத் தீர்வு: கழித்தல் மூலம் DB மற்றும் EC நீளங்களைக் கண்டு, AD/DB மற்றும் AE/EC விகிதங்களை ஒப்பிட்டு, அடிப்படை விகிதசம தேற்றத்தின் மறுதலையால் DE ∥ BC என நிரூபிக்கவும்.",
        "eq": "Find DB = AB − AD, EC = AC − AE; verify AD/DB = AE/EC",
        "math": {
          "latex": "DB = AB - AD,\\quad EC = AC - AE \\implies \\text{check } \\dfrac{AD}{DB} = \\dfrac{AE}{EC}",
          "display": true,
          "fallback": "Find DB = AB − AD, EC = AC − AE; verify AD/DB = AE/EC"
        }
      },
      {
        "en": "Calculate the remaining segments BD and EC.",
        "ta": "மீதமுள்ள பக்கத் துண்டுகள் BD மற்றும் EC-ஐக் கணக்கிடுக.",
        "eq": "BD = AB − AD = 5.6 − 1.4 = 4.2 cm; EC = AC − AE = 7.2 − 1.8 = 5.4 cm",
        "math": {
          "latex": "\\begin{aligned} BD &= AB - AD = 5.6 - 1.4 = 4.2\\text{ cm} \\\\ EC &= AC - AE = 7.2 - 1.8 = 5.4\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "BD = AB − AD = 5.6 − 1.4 = 4.2 cm; EC = AC − AE = 7.2 − 1.8 = 5.4 cm"
        }
      },
      {
        "en": "Compute the ratios AD/DB and AE/EC and compare them.",
        "ta": "AD/DB மற்றும் AE/EC விகிதங்களைக் கணக்கிட்டு ஒப்பிடுக.",
        "eq": "AD/DB = 1.4/4.2 = 1/3; AE/EC = 1.8/5.4 = 1/3 ⇒ AD/DB = AE/EC",
        "math": {
          "latex": "\\dfrac{AD}{DB} = \\dfrac{1.4}{4.2} = \\dfrac{1}{3}, \\qquad \\dfrac{AE}{EC} = \\dfrac{1.8}{5.4} = \\dfrac{1}{3}",
          "display": true,
          "fallback": "AD/DB = 1.4/4.2 = 1/3; AE/EC = 1.8/5.4 = 1/3 ⇒ AD/DB = AE/EC"
        }
      },
      {
        "en": "Since AD/DB = AE/EC, by the converse of the Basic Proportionality Theorem, DE is parallel to BC.",
        "ta": "AD/DB = AE/EC என்பதால், அடிப்படை விகிதசம தேற்றத்தின் மறுதலையின்படி DE ஆனது BC-க்கு இணை ஆகும்.",
        "eq": "AD/DB = AE/EC ⇒ DE ∥ BC",
        "math": {
          "latex": "\\dfrac{AD}{DB} = \\dfrac{AE}{EC} \\implies DE \\parallel BC",
          "display": true,
          "fallback": "AD/DB = AE/EC ⇒ DE ∥ BC"
        }
      },
      {
        "en": "Understand Deeply — Equivalent Whole-Side Ratio Form: You can also check the corollary directly without subtracting: AD/AB = 1.4/5.6 = 1/4 and AE/AC = 1.8/7.2 = 1/4. Both forms are algebraically equivalent and prove DE ∥ BC.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — முழு பக்க விகித சரிபார்ப்பு: கழிக்காமலேயே AD/AB = 1.4/5.6 = 1/4 மற்றும் AE/AC = 1.8/7.2 = 1/4 எனச் சரிபார்த்தாலும் அதே முடிவு கிடைக்கும்.",
        "eq": "AD/AB = 1.4/5.6 = 1/4 = 1.8/7.2 = AE/AC",
        "math": {
          "latex": "\\dfrac{AD}{AB} = \\dfrac{1.4}{5.6} = \\dfrac{1}{4} = \\dfrac{1.8}{7.2} = \\dfrac{AE}{AC}",
          "display": true,
          "fallback": "AD/AB = 1.4/5.6 = 1/4 = 1.8/7.2 = AE/AC"
        }
      }
    ],
    "answer": "DE ∥ BC (proved by the converse of BPT)",
    "answerTa": "DE ∥ BC (அடிப்படை விகிதசம தேற்றத்தின் மறுதலையால் நிரூபிக்கப்பட்டது)",
    "answerMath": {
      "latex": "DE \\parallel BC",
      "display": true,
      "fallback": "DE ∥ BC (proved by the converse of BPT)"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two decimal subtractions and ratio equality check for the converse of BPT."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 176 / PDF p. 182, Tamil printed p. 182 / PDF p. 188.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-14",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.14",
      "ta": "எடுத்துக்காட்டு 4.14"
    },
    "title": {
      "en": "Chaining Two Applications of Basic Proportionality Theorem",
      "ta": "அடிப்படை விகிதசம தேற்றத்தை இருமுறை பயன்படுத்தி நிரூபித்தல்"
    },
    "q": {
      "en": "In Fig. 4.38 (triangle ABP with D on AB, C on BP, and E on BC), DE ∥ AC and DC ∥ AP. Prove that BE/EC = BC/CP.",
      "ta": "படம் 4.38-இல் (△ABP-இல் AB மீது D, BP மீது C, BC மீது E), DE ∥ AC மற்றும் DC ∥ AP எனில், BE/EC = BC/CP என நிறுவுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply the Basic Proportionality Theorem once in △BPA (using DC ∥ AP) and once in △BCA (using DE ∥ AC), then equate both ratios through their common ratio BD/DA.",
        "ta": "விரைவுத் தீர்வு: △BPA-இல் DC ∥ AP-க்கும், △BCA-இல் DE ∥ AC-க்கும் அடிப்படை விகிதசம தேற்றத்தை இருமுறை பயன்படுத்தி, பொது விகிதம் BD/DA வழியாக BE/EC = BC/CP என நிறுவுக.",
        "eq": "BC/CP = BD/DA and BE/EC = BD/DA ⇒ BE/EC = BC/CP",
        "math": {
          "latex": "\\dfrac{BC}{CP} = \\dfrac{BD}{DA} \\text{ and } \\dfrac{BE}{EC} = \\dfrac{BD}{DA} \\implies \\dfrac{BE}{EC} = \\dfrac{BC}{CP}",
          "display": true,
          "fallback": "BC/CP = BD/DA and BE/EC = BD/DA ⇒ BE/EC = BC/CP"
        }
      },
      {
        "en": "In △BPA, since DC ∥ AP, the Basic Proportionality Theorem gives equation (1).",
        "ta": "△BPA-இல் DC ∥ AP என்பதால், அடிப்படை விகிதசம தேற்றத்தின்படி சமன்பாடு (1) கிடைக்கும்.",
        "eq": "BC/CP = BD/DA  ...(1)",
        "math": {
          "latex": "\\dfrac{BC}{CP} = \\dfrac{BD}{DA} \\quad \\text{--- (1)}",
          "display": true,
          "fallback": "BC/CP = BD/DA  ...(1)"
        }
      },
      {
        "en": "In △BCA, since DE ∥ AC, the Basic Proportionality Theorem gives equation (2).",
        "ta": "△BCA-இல் DE ∥ AC என்பதால், அடிப்படை விகிதசம தேற்றத்தின்படி சமன்பாடு (2) கிடைக்கும்.",
        "eq": "BE/EC = BD/DA  ...(2)",
        "math": {
          "latex": "\\dfrac{BE}{EC} = \\dfrac{BD}{DA} \\quad \\text{--- (2)}",
          "display": true,
          "fallback": "BE/EC = BD/DA  ...(2)"
        }
      },
      {
        "en": "Comparing equations (1) and (2), both left-hand sides equal BD/DA, so BE/EC = BC/CP. Hence proved.",
        "ta": "சமன்பாடுகள் (1) மற்றும் (2)-ஐ ஒப்பிட, இரு இடது பக்கங்களும் BD/DA-க்குச் சமம் என்பதால் BE/EC = BC/CP என நிரூபிக்கப்பட்டது.",
        "eq": "BE/EC = BC/CP",
        "math": {
          "latex": "\\dfrac{BE}{EC} = \\dfrac{BC}{CP}",
          "display": true,
          "fallback": "BE/EC = BC/CP"
        }
      },
      {
        "en": "Understand Deeply — Identifying the Shared Bridge Side: In nested parallel-line proofs, spot the side shared by both triangles (here BA, split at D into BD and DA). Using BD/DA as the 'bridge' links ratios on two different segments (BC and BP).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொதுப் பக்கத்தைப் பாலமாகப் பயன்படுத்துதல்: அடுத்தடுத்த இணை கோடுகள் உள்ள நிரூபணங்களில் இரு முக்கோணங்களுக்கும் பொதுவான பக்கத்தை (இங்கு D-இல் பிரியும் BA) அடையாளம் காண்பதே முக்கியம். BD/DA என்ற பொது விகிதம் இரு வேறு விகிதங்களை இணைக்கிறது.",
        "eq": "Shared side BA split at D bridges △BPA and △BCA",
        "math": {
          "latex": "\\dfrac{BE}{EC} = \\underbrace{\\dfrac{BD}{DA}}_{\\text{common bridge}} = \\dfrac{BC}{CP}",
          "display": true,
          "fallback": "Shared side BA split at D bridges △BPA and △BCA"
        }
      }
    ],
    "answer": "BE/EC = BC/CP (proved)",
    "answerTa": "BE/EC = BC/CP (நிரூபிக்கப்பட்டது)",
    "answerMath": {
      "latex": "\\dfrac{BE}{EC} = \\dfrac{BC}{CP}",
      "display": true,
      "fallback": "BE/EC = BC/CP (proved)"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Two-step deductive proof chaining BPT across two nested triangles."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 177 / PDF p. 183, Tamil printed p. 183 / PDF p. 189.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-15",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.15",
      "ta": "எடுத்துக்காட்டு 4.15"
    },
    "title": {
      "en": "Finding a Side Using the Angle Bisector Theorem",
      "ta": "கோண இருசமவெட்டித் தேற்றத்தைப் பயன்படுத்தி பக்க நீளம் காணுதல்"
    },
    "q": {
      "en": "In Fig. 4.39, AD is the bisector of ∠A in △ABC. If BD = 4 cm, DC = 3 cm, and AB = 6 cm, find AC.",
      "ta": "படம் 4.39-இல் △ABC-இல் ∠A-இன் இருசமவெட்டி AD ஆகும். BD = 4 செ.மீ, DC = 3 செ.மீ மற்றும் AB = 6 செ.மீ எனில், AC-ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply the Angle Bisector Theorem BD/DC = AB/AC, substitute the three given lengths, and solve for AC.",
        "ta": "விரைவுத் தீர்வு: கோண இருசமவெட்டித் தேற்றம் BD/DC = AB/AC-இல் கொடுக்கப்பட்ட மூன்று நீளங்களையும் பிரதியிட்டு AC-ஐக் காண்க.",
        "eq": "BD/DC = AB/AC ⇒ 4/3 = 6/AC",
        "math": {
          "latex": "\\dfrac{BD}{DC} = \\dfrac{AB}{AC} \\implies \\dfrac{4}{3} = \\dfrac{6}{AC}",
          "display": true,
          "fallback": "BD/DC = AB/AC ⇒ 4/3 = 6/AC"
        }
      },
      {
        "en": "In △ABC, AD is the internal bisector of ∠A, so by the Angle Bisector Theorem, BD/DC = AB/AC.",
        "ta": "△ABC-இல் ∠A-இன் உட்புற இருசமவெட்டி AD என்பதால், கோண இருசமவெட்டித் தேற்றத்தின்படி BD/DC = AB/AC ஆகும்.",
        "eq": "BD/DC = AB/AC",
        "math": {
          "latex": "\\dfrac{BD}{DC} = \\dfrac{AB}{AC}",
          "display": true,
          "fallback": "BD/DC = AB/AC"
        }
      },
      {
        "en": "Substitute BD = 4 cm, DC = 3 cm, and AB = 6 cm and solve for AC.",
        "ta": "BD = 4 செ.மீ, DC = 3 செ.மீ மற்றும் AB = 6 செ.மீ எனப் பிரதியிட்டு AC-ஐக் காண்க.",
        "eq": "4/3 = 6/AC ⇒ 4·AC = 18 ⇒ AC = 18/4 = 9/2 = 4.5 cm",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{4}{3} &= \\dfrac{6}{AC} \\\\ 4\\,AC &= 18 \\\\ AC &= \\dfrac{18}{4} = \\dfrac{9}{2} = 4.5\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "4/3 = 6/AC ⇒ 4·AC = 18 ⇒ AC = 18/4 = 9/2 = 4.5 cm"
        }
      },
      {
        "en": "Understand Deeply — Matching Each Segment to Its Adjacent Side: Always pair the segment on the left of D (BD) with the side on the left (AB), and the segment on the right (DC) with the side on the right (AC). Because BD > DC (4 > 3), we expect AB > AC, and indeed 6 > 4.5.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — அடுத்துள்ள பக்கங்களைச் சரியாகப் பொருத்துதல்: D-க்கு இடதுபுறம் உள்ள BD-ஐ இடது பக்கமான AB-உடனும், வலதுபுறம் உள்ள DC-ஐ வலது பக்கமான AC-உடனும் பொருத்த வேண்டும். BD > DC (4 > 3) என்பதால் AB > AC (6 > 4.5) என அமைவது விடையை உறுதிப்படுத்துகிறது.",
        "eq": "BD > DC (4 > 3) matches AB > AC (6 > 4.5)",
        "math": {
          "latex": "\\dfrac{4}{3} = \\dfrac{6}{4.5}",
          "display": true,
          "fallback": "BD > DC (4 > 3) matches AB > AC (6 > 4.5)"
        }
      }
    ],
    "answer": "AC = 4.5 cm",
    "answerTa": "AC = 4.5 செ.மீ",
    "answerMath": {
      "latex": "AC = 4.5\\text{ cm}",
      "display": true,
      "fallback": "AC = 4.5 cm"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct single-step substitution into the Angle Bisector Theorem."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 177 / PDF p. 183, Tamil printed p. 183 / PDF p. 189.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-16",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.16",
      "ta": "எடுத்துக்காட்டு 4.16"
    },
    "title": {
      "en": "Splitting the Opposite Side Using the Angle Bisector Theorem",
      "ta": "கோண இருசமவெட்டித் தேற்றத்தால் எதிர்ப்பக்கப் பிரிவுகளைக் காணுதல்"
    },
    "q": {
      "en": "In Fig. 4.40, AD is the bisector of ∠BAC in △ABC. If AB = 10 cm, AC = 14 cm, and BC = 6 cm, find BD and DC.",
      "ta": "படம் 4.40-இல், AD என்பது △ABC-இல் ∠BAC-இன் இருசமவெட்டியாகும். AB = 10 செ.மீ, AC = 14 செ.மீ மற்றும் BC = 6 செ.மீ எனில், BD மற்றும் DC-ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let BD = x cm so DC = (6 − x) cm, apply the Angle Bisector Theorem AB/AC = BD/DC, and solve the linear equation for x.",
        "ta": "விரைவுத் தீர்வு: BD = x செ.மீ எனில் DC = (6 − x) செ.மீ ஆகும். கோண இருசமவெட்டித் தேற்றம் AB/AC = BD/DC மூலம் x-ஐக் கண்டு BD, DC-ஐக் கணக்கிடுக.",
        "eq": "AB/AC = BD/DC ⇒ 10/14 = x/(6 − x)",
        "math": {
          "latex": "\\dfrac{AB}{AC} = \\dfrac{BD}{DC} \\implies \\dfrac{10}{14} = \\dfrac{x}{6 - x}",
          "display": true,
          "fallback": "AB/AC = BD/DC ⇒ 10/14 = x/(6 − x)"
        }
      },
      {
        "en": "Let BD = x cm. Since D lies on BC and BC = 6 cm, we have DC = (6 − x) cm. Apply the Angle Bisector Theorem and simplify 10/14 to 5/7.",
        "ta": "BD = x செ.மீ என்க. BC = 6 செ.மீ என்பதால் DC = (6 − x) செ.மீ ஆகும். கோண இருசமவெட்டித் தேற்றத்தைப் பயன்படுத்தி 10/14-ஐ 5/7 எனச் சுருக்குக.",
        "eq": "10/14 = x/(6 − x) ⇒ 5/7 = x/(6 − x)",
        "math": {
          "latex": "\\dfrac{10}{14} = \\dfrac{x}{6 - x} \\implies \\dfrac{5}{7} = \\dfrac{x}{6 - x}",
          "display": true,
          "fallback": "10/14 = x/(6 − x) ⇒ 5/7 = x/(6 − x)"
        }
      },
      {
        "en": "Cross-multiply and solve for x to obtain BD, then subtract from 6 cm to get DC.",
        "ta": "குறுக்குப் பெருக்கல் செய்து x (BD) மதிப்பைக் கண்டு, 6 செ.மீ-இலிருந்து கழித்து DC-ஐக் காண்க.",
        "eq": "5(6 − x) = 7x ⇒ 30 = 12x ⇒ x = 2.5 cm; DC = 6 − 2.5 = 3.5 cm",
        "math": {
          "latex": "\\begin{aligned} 5(6 - x) &= 7x \\\\ 30 - 5x &= 7x \\implies 12x = 30 \\\\ x &= \\dfrac{30}{12} = 2.5\\text{ cm} \\\\ BD &= 2.5\\text{ cm}, \\quad DC = 6 - 2.5 = 3.5\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "5(6 − x) = 7x ⇒ 30 = 12x ⇒ x = 2.5 cm; DC = 6 − 2.5 = 3.5 cm"
        }
      },
      {
        "en": "Understand Deeply — Proportional Partition Shortcut: The bisector divides BC = 6 cm in the ratio AB : AC = 10 : 14 = 5 : 7 (total 12 parts). Thus BD = (5/12) × 6 = 2.5 cm and DC = (7/12) × 6 = 3.5 cm, and their sum is 2.5 + 3.5 = 6 cm.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — விகிதப் பங்கீட்டுச் சரிபார்ப்பு: கோண இருசமவெட்டி BC = 6 செ.மீ-ஐ 10 : 14 = 5 : 7 என்ற விகிதத்தில் (மொத்தம் 12 பங்குகள்) பிரிக்கிறது. எனவே BD = (5/12) × 6 = 2.5 செ.மீ, DC = (7/12) × 6 = 3.5 செ.மீ; கூடுதல் 6 செ.மீ எனச் சரியாகிறது.",
        "eq": "BD = (5/12) × 6 = 2.5 cm; DC = (7/12) × 6 = 3.5 cm",
        "math": {
          "latex": "BD = \\dfrac{5}{12} \\times 6 = 2.5\\text{ cm}, \\qquad DC = \\dfrac{7}{12} \\times 6 = 3.5\\text{ cm}",
          "display": true,
          "fallback": "BD = (5/12) × 6 = 2.5 cm; DC = (7/12) × 6 = 3.5 cm"
        }
      }
    ],
    "answer": "BD = 2.5 cm, DC = 3.5 cm",
    "answerTa": "BD = 2.5 செ.மீ, DC = 3.5 செ.மீ",
    "answerMath": {
      "latex": "BD = 2.5\\text{ cm},\\qquad DC = 3.5\\text{ cm}",
      "display": true,
      "fallback": "BD = 2.5 cm, DC = 3.5 cm"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Angle Bisector Theorem with a total base split into x and (6 − x)."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 177 / PDF p. 183, Tamil printed p. 183 / PDF p. 189.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-17",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.17",
      "ta": "எடுத்துக்காட்டு 4.17"
    },
    "title": {
      "en": "Constructing a Triangle Given Base, Vertical Angle, and Median",
      "ta": "அடிப்பக்கம், உச்சிக்கோணம் மற்றும் நடுக்கோடு தரப்பட்டால் முக்கோணம் வரைதல்"
    },
    "q": {
      "en": "Construct a △PQR in which PQ = 8 cm, ∠R = 60°, and the median RG from R to PQ is 5.8 cm. Find the length of the altitude from R to PQ.",
      "ta": "PQ = 8 செ.மீ, ∠R = 60°, உச்சி R-லிருந்து PQ-க்கு வரையப்பட்ட நடுக்கோட்டின் நீளம் RG = 5.8 செ.மீ என இருக்குமாறு △PQR வரைக. R-லிருந்து PQ-க்கு வரையப்பட்ட குத்துக்கோட்டின் நீளம் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Construct the circumcircle segment on base PQ = 8 cm containing the 60° angle using the Alternate Segment Theorem, cut arcs of radius 5.8 cm from midpoint G of PQ to locate R, join △PQR, and measure altitude RM ⊥ PQ.",
        "ta": "விரைவுத் தீர்வு: PQ = 8 செ.மீ அடிப்பக்கத்தின் மீது 60° கோணம் கொண்ட வட்டத்துண்டை மாற்று வட்டத்துண்டு தேற்றத்தால் அமைத்து, PQ-இன் நடுப்புள்ளி G-யிலிருந்து 5.8 செ.மீ ஆரவில் வெட்டி R-ஐக் குறித்து, △PQR வரைந்து குத்துக்கோடு RM-இன் நீளத்தை அளவிடுக.",
        "eq": "Base PQ = 8 cm, ∠R = 60°, median RG = 5.8 cm ⇒ altitude RM ≈ 3.8 cm",
        "math": {
          "latex": "PQ = 8\\text{ cm},\\quad \\angle R = 60^\\circ,\\quad RG = 5.8\\text{ cm} \\implies RM \\approx 3.8\\text{ cm}",
          "display": true,
          "fallback": "Base PQ = 8 cm, ∠R = 60°, median RG = 5.8 cm ⇒ altitude RM ≈ 3.8 cm"
        }
      },
      {
        "en": "Steps 1–5 (Circle segment containing ∠R = 60°): (1) Draw line segment PQ = 8 cm. (2) At P, draw ray PE below PQ such that ∠QPE = 60°. (3) At P, draw ray PF perpendicular to PE (∠EPF = 90°). (4) Draw the perpendicular bisector of PQ, intersecting PF at O and PQ at its midpoint G. (5) With O as centre and OP as radius, draw a circle.",
        "ta": "படிகள் 1–5 (∠R = 60° கொண்ட வட்டத்துண்டு அமைத்தல்): (1) PQ = 8 செ.மீ கோட்டுத்துண்டு வரைக. (2) P வழியே ∠QPE = 60° என PE வரைக. (3) P வழியே ∠EPF = 90° என PF வரைக. (4) PQ-இன் மையக்குத்துக் கோடு வரைக; அது PF-ஐ O-விலும் PQ-ஐ நடுப்புள்ளி G-யிலும் சந்திக்கும். (5) O-வை மையமாகவும் OP-யை ஆரமாகவும் கொண்டு வட்டம் வரைக.",
        "eq": "∠QPE = 60°, PF ⊥ PE, O on perpendicular bisector of PQ ⇒ circle radius OP",
        "math": {
          "latex": "\\angle QPE = 60^\\circ,\\quad PF \\perp PE,\\quad OG \\perp PQ,\\quad PG = GQ = 4\\text{ cm}",
          "display": true,
          "fallback": "∠QPE = 60°, PF ⊥ PE, O on perpendicular bisector of PQ ⇒ circle radius OP"
        }
      },
      {
        "en": "Steps 6–9 (Locating vertex R and measuring altitude RM): (6) With midpoint G as centre and radius 5.8 cm, draw arcs cutting the major arc of the circle at R and S. (7) Join PR and RQ; △PQR is the required triangle (△PQS is also valid). (8) From R, draw a perpendicular RN to PQ (extended if needed) meeting PQ at M. (9) Measure the altitude: RM = 3.8 cm.",
        "ta": "படிகள் 6–9 (உச்சி R குறித்தல் மற்றும் குத்துக்கோடு RM அளவிடுதல்): (6) G-யிலிருந்து 5.8 செ.மீ ஆரமுள்ள வில்களை வட்டத்தின் பெரிய வில்லின் மீது வெட்டுமாறு வரைந்து R மற்றும் S எனக் குறிக்கவும். (7) PR, RQ-ஐ இணைக்க △PQR தேவையான முக்கோணம் (△PQS-உம் சரியானதே). (8) R-லிருந்து PQ-க்கு செங்குத்துக்கோடு RM வரைக. (9) அளவிட, குத்துக்கோடு RM = 3.8 செ.மீ.",
        "eq": "GR = 5.8 cm; RM ⊥ PQ ⇒ RM = 3.8 cm",
        "math": {
          "latex": "GR = 5.8\\text{ cm}, \\quad RM \\perp PQ \\implies RM \\approx 3.8\\text{ cm}",
          "display": true,
          "fallback": "GR = 5.8 cm; RM ⊥ PQ ⇒ RM = 3.8 cm"
        }
      },
      {
        "en": "Understand Deeply — Analytical Check of the Construction: By the Alternate Segment Theorem, PE is tangent to the circle at P, so every point R on the major arc subtends ∠PRQ = ∠QPE = 60°. Analytically, O sits at height 4/√3 above G and the exact altitude is RM = (5.8² − 4²)·√3/8 = 17.64√3/8 ≈ 3.82 cm, confirming the ruler measurement of 3.8 cm!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வரைதலின் கணிதச் சரிபார்ப்பு: மாற்று வட்டத்துண்டு தேற்றப்படி PE தொடுகோடாக உள்ளதால் பெரிய வில்லின் எந்தப் புள்ளி R-உம் ∠PRQ = 60° கோணத்தைத் தாங்கும். பகுமுறைக் கணக்கீட்டின்படி சரியான குத்துயரம் RM = (5.8² − 4²)·√3/8 ≈ 3.82 செ.மீ; இது அளவுகோல் அளவீடான 3.8 செ.மீ-ஐ உறுதிப்படுத்துகிறது.",
        "eq": "RM = (5.8² − 4²)√3 / 8 ≈ 3.82 cm ≈ 3.8 cm",
        "math": {
          "latex": "RM = \\dfrac{(5.8^2 - 4^2)\\sqrt{3}}{8} = \\dfrac{17.64\\sqrt{3}}{8} \\approx 3.82\\text{ cm} \\approx 3.8\\text{ cm}",
          "display": true,
          "fallback": "RM = (5.8² − 4²)√3 / 8 ≈ 3.82 cm ≈ 3.8 cm"
        }
      }
    ],
    "answer": "△PQR constructed; length of the altitude RM = 3.8 cm",
    "answerTa": "△PQR வரையப்பட்டது; குத்துக்கோடு RM-இன் நீளம் = 3.8 செ.மீ",
    "answerMath": {
      "latex": "RM = 3.8\\text{ cm}",
      "display": true,
      "fallback": "△PQR constructed; length of the altitude RM = 3.8 cm"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Multi-step circumcircle construction using Alternate Segment Theorem, median arc, and altitude measurement."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 179 / PDF p. 185, Tamil printed p. 185 / PDF p. 191.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-18",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.18",
      "ta": "எடுத்துக்காட்டு 4.18"
    },
    "title": {
      "en": "Constructing a Triangle Given Base, Vertical Angle, and Altitude",
      "ta": "அடிப்பக்கம், உச்சிக்கோணம் மற்றும் குத்துக்கோடு தரப்பட்டால் முக்கோணம் வரைதல்"
    },
    "q": {
      "en": "Construct a triangle △PQR such that QR = 5 cm, ∠P = 30°, and the altitude from P to QR is of length 4.2 cm.",
      "ta": "QR = 5 செ.மீ, ∠P = 30° மற்றும் P-யிலிருந்து QR-க்கு வரையப்பட்ட குத்துக்கோட்டின் நீளம் 4.2 செ.மீ கொண்ட △PQR வரைக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Build the circumcircle on base QR = 5 cm containing ∠P = 30° using the Alternate Segment Theorem, mark M at distance 4.2 cm along the perpendicular bisector XY from midpoint G, draw a line AB ∥ QR through M to cut the circle at P, and join △PQR.",
        "ta": "விரைவுத் தீர்வு: QR = 5 செ.மீ அடிப்பக்கத்தின் மீது ∠P = 30° கொண்ட வட்டத்துண்டை அமைத்து, மையக்குத்துக் கோடு XY-இல் G-யிலிருந்து 4.2 செ.மீ தொலைவில் M-ஐக் குறித்து, M வழியே QR-க்கு இணையாகக் கோடு வரைந்து வட்டத்தை P-இல் வெட்டச் செய்து △PQR-ஐப் பெறுக.",
        "eq": "QR = 5 cm, ∠P = 30°, altitude GM = 4.2 cm",
        "math": {
          "latex": "QR = 5\\text{ cm},\\qquad \\angle P = 30^\\circ,\\qquad GM = 4.2\\text{ cm}",
          "display": true,
          "fallback": "QR = 5 cm, ∠P = 30°, altitude GM = 4.2 cm"
        }
      },
      {
        "en": "Steps 1–5 (Circle segment containing ∠P = 30°): (1) Draw line segment QR = 5 cm. (2) At Q, draw ray QE below QR such that ∠RQE = 30°. (3) At Q, draw ray QF perpendicular to QE (∠EQF = 90°). (4) Draw the perpendicular bisector XY of QR, meeting QF at O and QR at G. (5) With O as centre and OQ as radius, draw a circle.",
        "ta": "படிகள் 1–5 (∠P = 30° கொண்ட வட்டத்துண்டு): (1) QR = 5 செ.மீ கோட்டுத்துண்டு வரைக. (2) புள்ளி Q வழியே ∠RQE = 30° என QE வரைக. (3) Q வழியே ∠EQF = 90° என QF வரைக. (4) QR-இன் மையக்குத்துக் கோடு XY வரைக; அது QF-ஐ O-விலும் QR-ஐ G-யிலும் சந்திக்கும். (5) O-வை மையமாகவும் OQ-வை ஆரமாகவும் கொண்டு வட்டம் வரைக.",
        "eq": "∠RQE = 30°, QF ⊥ QE, XY ⊥ QR at midpoint G ⇒ circumcircle (O, OQ)",
        "math": {
          "latex": "\\angle RQE = 30^\\circ,\\quad QF \\perp QE,\\quad XY \\perp QR,\\quad QG = GR = 2.5\\text{ cm}",
          "display": true,
          "fallback": "∠RQE = 30°, QF ⊥ QE, XY ⊥ QR at midpoint G ⇒ circumcircle (O, OQ)"
        }
      },
      {
        "en": "Steps 6–9 (Parallel line at altitude 4.2 cm): (6) From G, mark an arc on the perpendicular bisector XY at M (on the major-arc side) such that GM = 4.2 cm. (7) Through M, draw line AB parallel to QR (perpendicular to XY). (8) AB intersects the circle at P and S. (9) Join QP and RP; △PQR is the required triangle (△SQR is also a valid solution).",
        "ta": "படிகள் 6–9 (4.2 செ.மீ குத்துயரத்தில் இணை கோடு): (6) G-யிலிருந்து மையக்குத்துக் கோடு XY-இல் GM = 4.2 செ.மீ இருக்குமாறு M-ஐக் குறிக்கவும். (7) M வழியே QR-க்கு இணையாக AB என்ற கோடு வரைக. (8) AB ஆனது வட்டத்தை P மற்றும் S-இல் சந்திக்கும். (9) QP, RP-ஐ இணைக்க △PQR தேவையான முக்கோணம் (△SQR-உம் சரியானதே).",
        "eq": "GM = 4.2 cm, AB ∥ QR ⇒ P on circle at height 4.2 cm above QR",
        "math": {
          "latex": "GM = 4.2\\text{ cm},\\quad AB \\parallel QR \\implies \\text{altitude from } P \\text{ to } QR = 4.2\\text{ cm}",
          "display": true,
          "fallback": "GM = 4.2 cm, AB ∥ QR ⇒ P on circle at height 4.2 cm above QR"
        }
      },
      {
        "en": "Understand Deeply — Why Two Symmetric Solutions Exist: Every point on line AB lies at perpendicular distance 4.2 cm from base QR, while every point on the major arc subtends 30° on QR. Their intersection yields two symmetric triangles △PQR and △SQR because 4.2 cm is less than the maximum possible height (which is 2.5(√3 + 2) ≈ 9.33 cm).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு சமச்சீர் தீர்வுகள்: AB கோட்டின் எல்லாப் புள்ளிகளும் QR-லிருந்து 4.2 செ.மீ செங்குத்துத் தொலைவிலும், பெரிய வில்லின் எல்லாப் புள்ளிகளும் 30° கோணத்திலும் அமைகின்றன. 4.2 செ.மீ என்பது அதிகபட்ச உயரத்தை (≈ 9.33 செ.மீ) விடக் குறைவு என்பதால் இரு சமச்சீர் முக்கோணங்கள் △PQR, △SQR கிடைக்கின்றன.",
        "eq": "Intersection of parallel line (height 4.2 cm) and major arc (angle 30°) gives P and S",
        "math": {
          "latex": "\\angle QPR = \\angle QSR = 30^\\circ,\\qquad h = GM = 4.2\\text{ cm}",
          "display": true,
          "fallback": "Intersection of parallel line (height 4.2 cm) and major arc (angle 30°) gives P and S"
        }
      }
    ],
    "answer": "△PQR is the required triangle with QR = 5 cm, ∠P = 30°, and altitude 4.2 cm",
    "answerTa": "QR = 5 செ.மீ, ∠P = 30° மற்றும் குத்துயரம் 4.2 செ.மீ கொண்ட தேவையான முக்கோணம் △PQR வரையப்பட்டது",
    "answerMath": {
      "latex": "\\triangle PQR:\\; QR = 5\\text{ cm},\\; \\angle P = 30^\\circ,\\; h = 4.2\\text{ cm}",
      "display": true,
      "fallback": "△PQR is the required triangle with QR = 5 cm, ∠P = 30°, and altitude 4.2 cm"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Ruler-and-compass circumcircle construction with altitude parallel locus."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 180 / PDF p. 186, Tamil printed p. 186 / PDF p. 192.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-19",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.19",
      "ta": "எடுத்துக்காட்டு 4.19"
    },
    "title": {
      "en": "Constructing a Triangle Given Base, Vertical Angle, and Angle-Bisector Foot",
      "ta": "அடிப்பக்கம், உச்சிக்கோணம் மற்றும் கோண இருசமவெட்டிப் புள்ளி தரப்பட்டால் முக்கோணம் வரைதல்"
    },
    "q": {
      "en": "Draw a triangle ABC of base BC = 8 cm, ∠A = 60°, and the bisector of ∠A meets BC at D such that BD = 6 cm.",
      "ta": "அடிப்பக்கம் BC = 8 செ.மீ, ∠A = 60° மற்றும் ∠A-இன் இருசமவெட்டியானது BC-ஐ D என்ற புள்ளியில் BD = 6 செ.மீ என்றவாறு சந்திக்கிறது எனில், முக்கோணம் ABC வரைக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Construct the circumcircle on BC = 8 cm containing ∠A = 60°, mark D on BC with BD = 6 cm, locate the lower intersection I of the perpendicular bisector of BC with the circle, extend ID to cut the major arc at A, and join AB and AC.",
        "ta": "விரைவுத் தீர்வு: BC = 8 செ.மீ அடிப்பக்கத்தில் ∠A = 60° கொண்ட வட்டத்தை வரைந்து, BC-இன் மீது BD = 6 செ.மீ என D-ஐக் குறித்து, மையக்குத்துக் கோடு வட்டத்தைக் கீழே வெட்டும் புள்ளி I வழியே ID-ஐ நீட்டி வட்டத்தை A-இல் வெட்டச் செய்து △ABC-ஐ அமைக்கவும்.",
        "eq": "BC = 8 cm, ∠A = 60°, BD = 6 cm ⇒ extend ID to meet circle at A",
        "math": {
          "latex": "BC = 8\\text{ cm},\\qquad \\angle A = 60^\\circ,\\qquad BD = 6\\text{ cm}",
          "display": true,
          "fallback": "BC = 8 cm, ∠A = 60°, BD = 6 cm ⇒ extend ID to meet circle at A"
        }
      },
      {
        "en": "Steps 1–5 (Circle segment containing ∠A = 60°): (1) Draw line segment BC = 8 cm. (2) At B, draw ray BE below BC such that ∠CBE = 60°. (3) At B, draw ray BF perpendicular to BE (∠EBF = 90°). (4) Draw the perpendicular bisector of BC intersecting BF at O and BC at G. (5) With O as centre and OB as radius, draw a circle.",
        "ta": "படிகள் 1–5 (∠A = 60° கொண்ட வட்டம்): (1) BC = 8 செ.மீ கோட்டுத்துண்டு வரைக. (2) B வழியே ∠CBE = 60° என BE வரைக. (3) B வழியே ∠EBF = 90° என BF வரைக. (4) BC-இன் மையக்குத்துக் கோடு BF-ஐ O-விலும் BC-ஐ G-யிலும் சந்திக்கும். (5) O-வை மையமாகவும் OB-யை ஆரமாகவும் கொண்டு வட்டம் வரைக.",
        "eq": "∠CBE = 60°, BF ⊥ BE, O on perpendicular bisector of BC",
        "math": {
          "latex": "\\angle CBE = 60^\\circ,\\quad BF \\perp BE,\\quad OG \\perp BC,\\quad BG = GC = 4\\text{ cm}",
          "display": true,
          "fallback": "∠CBE = 60°, BF ⊥ BE, O on perpendicular bisector of BC"
        }
      },
      {
        "en": "Steps 6–8 (Using arc midpoint I to construct the angle bisector): (6) From B, mark an arc of radius 6 cm on BC at D (so BD = 6 cm). (7) Let I be the point where the perpendicular bisector of BC meets the minor arc of the circle (below BC); join ID. (8) Produce ID upwards to meet the major arc of the circle at A. Join AB and AC; △ABC is the required triangle.",
        "ta": "படிகள் 6–8 (வில்லின் நடுப்புள்ளி I மூலம் கோண இருசமவெட்டி): (6) B-யிலிருந்து BC-இன் மீது BD = 6 செ.மீ இருக்குமாறு D-ஐக் குறிக்கவும். (7) BC-இன் மையக்குத்துக் கோடு சிறிய வில்லை வெட்டும் புள்ளியை I எனக் குறித்து ID-ஐ இணைக்கவும். (8) ID-ஐ நீட்டி பெரிய வில்லை A-இல் வெட்டச் செய்து AB, AC-ஐ இணைக்க △ABC தேவையான முக்கோணம் ஆகும்.",
        "eq": "BD = 6 cm; ray ID meets major arc at A ⇒ AD bisects ∠BAC",
        "math": {
          "latex": "BD = 6\\text{ cm},\\quad \\text{arc } BI = \\text{arc } IC \\implies \\angle BAI = \\angle CAI = 30^\\circ",
          "display": true,
          "fallback": "BD = 6 cm; ray ID meets major arc at A ⇒ AD bisects ∠BAC"
        }
      },
      {
        "en": "Understand Deeply — Why Ray ID Always Bisects ∠BAC: Because I lies on the perpendicular bisector of chord BC, I is the exact midpoint of minor arc BC (arc BI = arc IC). Equal arcs subtend equal inscribed angles at any point A on the major arc, so ∠BAD = ∠CAD = 30°, guaranteeing that AD is the internal bisector of ∠A!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — ID கதிர் ஏன் ∠BAC-ஐ இருசமக்கூறிடுகிறது: I புள்ளி நாண் BC-இன் மையக்குத்துக் கோட்டில் உள்ளதால் அது சிறிய வில் BC-இன் நடுப்புள்ளியாகும் (வில் BI = வில் IC). சம வில்கள் பெரிய வில்லின் A புள்ளியில் சம கோணங்களைத் தாங்கும்; எனவே ∠BAD = ∠CAD = 30° ஆகி AD சரியாக ∠A-இன் இருசமவெட்டியாக அமைகிறது.",
        "eq": "arc(BI) = arc(IC) ⇒ ∠BAI = ∠CAI = (1/2)∠BAC = 30°",
        "math": {
          "latex": "\\widehat{BI} = \\widehat{IC} \\implies \\angle BAD = \\angle CAD = \\dfrac{60^\\circ}{2} = 30^\\circ",
          "display": true,
          "fallback": "arc(BI) = arc(IC) ⇒ ∠BAI = ∠CAI = (1/2)∠BAC = 30°"
        }
      }
    ],
    "answer": "△ABC is the required triangle with BC = 8 cm, ∠A = 60°, and BD = 6 cm",
    "answerTa": "BC = 8 செ.மீ, ∠A = 60° மற்றும் BD = 6 செ.மீ கொண்ட தேவையான முக்கோணம் △ABC வரையப்பட்டது",
    "answerMath": {
      "latex": "\\triangle ABC:\\; BC = 8\\text{ cm},\\; \\angle A = 60^\\circ,\\; BD = 6\\text{ cm}",
      "display": true,
      "fallback": "△ABC is the required triangle with BC = 8 cm, ∠A = 60°, and BD = 6 cm"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Circumcircle construction leveraging the midpoint of the minor arc to enforce the angle-bisector locus."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 181 / PDF p. 187, Tamil printed p. 187 / PDF p. 193.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-20",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.20",
      "ta": "எடுத்துக்காட்டு 4.20"
    },
    "title": {
      "en": "Insect Crawling Towards a Lamp Post (Pythagoras Theorem)",
      "ta": "விளக்குக் கம்பத்தை நோக்கி நகரும் பூச்சி (பிதாகரஸ் தேற்றம்)"
    },
    "q": {
      "en": "An insect 8 m away initially from the foot of a lamp post which is 6 m tall crawls towards it moving through a distance. If its distance from the top of the lamp post is equal to the distance it has moved, how far is the insect away from the foot of the lamp post?",
      "ta": "ஒரு விளக்குக் கம்பத்தின் உயரம் 6 மீ. அதன் அடியிலிருந்து 8 மீ தொலைவில் உள்ள ஒரு பூச்சி, கம்பத்தை நோக்கி ஒரு குறிப்பிட்ட தொலைவு நகர்கிறது. கம்பத்தின் உச்சிக்கும் தற்பொழுது பூச்சி இருக்கும் இடத்திற்கும் இடைப்பட்ட தொலைவு, பூச்சி கம்பத்தை நோக்கி நகர்ந்த தொலைவிற்குச் சமம் எனில், கம்பத்தின் அடியிலிருந்து பூச்சி தற்பொழுது எவ்வளவு தொலைவில் உள்ளது?"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let the distance crawled be x m so the hypotenuse AC = x m and remaining base BC = (8 − x) m, apply Pythagoras Theorem in right △ABC to find x, and compute BC = 8 − x.",
        "ta": "விரைவுத் தீர்வு: பூச்சி நகர்ந்த தொலைவு x மீ எனக் கொண்டால் கர்ணம் AC = x மீ, அடிப்பக்கம் BC = (8 − x) மீ ஆகும். செங்கோண △ABC-இல் பிதாகரஸ் தேற்றத்தால் x-ஐக் கண்டு BC = 8 − x-ஐக் கணக்கிடுக.",
        "eq": "AC² = AB² + BC² ⇒ x² = 6² + (8 − x)²",
        "math": {
          "latex": "AC^2 = AB^2 + BC^2 \\implies x^2 = 6^2 + (8 - x)^2",
          "display": true,
          "fallback": "AC² = AB² + BC² ⇒ x² = 6² + (8 − x)²"
        }
      },
      {
        "en": "Let lamp post height AB = 6 m and initial distance BD = 8 m. After crawling CD = x m to point C, we are given AC = CD = x m, and the remaining distance from the foot is BC = 8 − x m.",
        "ta": "விளக்குக் கம்பத்தின் உயரம் AB = 6 மீ, ஆரம்பத் தொலைவு BD = 8 மீ என்க. பூச்சி CD = x மீ நகர்ந்து C-க்கு வந்தபின், AC = CD = x மீ மற்றும் அடிப்பக்கத் தொலைவு BC = 8 − x மீ ஆகும்.",
        "eq": "AB = 6 m, AC = x m, BC = (8 − x) m, ∠B = 90°",
        "math": {
          "latex": "AB = 6\\text{ m},\\quad AC = x\\text{ m},\\quad BC = (8 - x)\\text{ m},\\quad \\angle B = 90^\\circ",
          "display": true,
          "fallback": "AB = 6 m, AC = x m, BC = (8 − x) m, ∠B = 90°"
        }
      },
      {
        "en": "Apply Pythagoras Theorem to right triangle △ABC and solve for x.",
        "ta": "செங்கோண முக்கோணம் △ABC-இல் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்தி x-ஐக் காண்க.",
        "eq": "x² = 36 + 64 − 16x + x² ⇒ 16x = 100 ⇒ x = 6.25 m",
        "math": {
          "latex": "\\begin{aligned} x^2 &= 6^2 + (8 - x)^2 \\\\ x^2 &= 36 + 64 - 16x + x^2 \\\\ 16x &= 100 \\implies x = \\dfrac{100}{16} = 6.25\\text{ m} \\end{aligned}",
          "display": true,
          "fallback": "x² = 36 + 64 − 16x + x² ⇒ 16x = 100 ⇒ x = 6.25 m"
        }
      },
      {
        "en": "Subtract x from 8 m to find the insect's present distance BC from the foot of the lamp post.",
        "ta": "8 மீட்டரிலிருந்து x-ஐக் கழித்து கம்பத்தின் அடியிலிருந்து பூச்சியின் தற்போதைய தொலைவு BC-ஐக் காண்க.",
        "eq": "BC = 8 − x = 8 − 6.25 = 1.75 m",
        "math": {
          "latex": "BC = 8 - x = 8 - 6.25 = 1.75\\text{ m}",
          "display": true,
          "fallback": "BC = 8 − x = 8 − 6.25 = 1.75 m"
        }
      },
      {
        "en": "Understand Deeply — Verify the Right Triangle & Don't Stop at x: Many students stop after finding x = 6.25 m, which is the distance moved, not the distance from the foot! Check the Pythagorean triple scaled by 1/4: (1.75, 6, 6.25) = (7/4, 24/4, 25/4), since 7² + 24² = 25².",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — x-உடன் நிறுத்திவிடாமல் BC-ஐக் காணுதல்: x = 6.25 மீ என்பது பூச்சி நகர்ந்த தொலைவே தவிர கம்பத்தின் அடியிலிருந்தான தொலைவு அல்ல! சரிபார்ப்பு: (1.75, 6, 6.25) = (7/4, 24/4, 25/4) என்பது 7² + 24² = 25² என்ற பிதாகரஸ் மூன்றெண் தொகுதியின் 1/4 மடங்கு ஆகும்.",
        "eq": "1.75² + 6² = 3.0625 + 36 = 39.0625 = 6.25²",
        "math": {
          "latex": "1.75^2 + 6^2 = 3.0625 + 36 = 39.0625 = 6.25^2",
          "display": true,
          "fallback": "1.75² + 6² = 3.0625 + 36 = 39.0625 = 6.25²"
        }
      }
    ],
    "answer": "The insect is 1.75 m away from the foot of the lamp post",
    "answerTa": "கம்பத்தின் அடியிலிருந்து பூச்சி 1.75 மீ தொலைவில் உள்ளது",
    "answerMath": {
      "latex": "BC = 1.75\\text{ m}",
      "display": true,
      "fallback": "The insect is 1.75 m away from the foot of the lamp post"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Word problem setting up an algebraic Pythagoras equation where x² cancels."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 185 / PDF p. 191, Tamil printed p. 191 / PDF p. 197.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-21",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.21",
      "ta": "எடுத்துக்காட்டு 4.21"
    },
    "title": {
      "en": "Midpoint Median Identity in a Right Triangle",
      "ta": "செங்கோண முக்கோணத்தின் நடுக்கோடுகளுக்கான முற்றொருமை"
    },
    "q": {
      "en": "P and Q are the mid-points of the sides CA and CB respectively of a △ABC, right angled at C. Prove that 4(AQ² + BP²) = 5AB².",
      "ta": "△ABC-இல் C ஆனது செங்கோணம் ஆகும். பக்கங்கள் CA மற்றும் CB-இன் நடுப்புள்ளிகள் முறையே P மற்றும் Q எனில், 4(AQ² + BP²) = 5AB² என நிறுவுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply Pythagoras Theorem to the three right triangles △AQC, △BPC, and △ABC, add the first two equations, multiply by 4, and substitute 2QC = BC and 2CP = AC.",
        "ta": "விரைவுத் தீர்வு: △AQC, △BPC, △ABC ஆகிய மூன்று செங்கோண முக்கோணங்களுக்கும் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்தி, முதல் இரு சமன்பாடுகளைக் கூட்டி 4-ஆல் பெருக்கி 2QC = BC, 2CP = AC எனப் பிரதியிடவும்.",
        "eq": "AQ² = AC² + QC², BP² = BC² + CP², AB² = AC² + BC²",
        "math": {
          "latex": "AQ^2 = AC^2 + QC^2,\\quad BP^2 = BC^2 + CP^2,\\quad AB^2 = AC^2 + BC^2",
          "display": true,
          "fallback": "AQ² = AC² + QC², BP² = BC² + CP², AB² = AC² + BC²"
        }
      },
      {
        "en": "Write the Pythagorean relation in each of the three right triangles with right angle at C.",
        "ta": "C-இல் செங்கோணம் கொண்ட மூன்று முக்கோணங்களுக்கும் பிதாகரஸ் தேற்றத்தை எழுதுக.",
        "eq": "AQ² = AC² + QC² ...(1); BP² = BC² + CP² ...(2); AB² = AC² + BC² ...(3)",
        "math": {
          "latex": "\\begin{aligned} AQ^2 &= AC^2 + QC^2 \\quad \\text{--- (1)} \\\\ BP^2 &= BC^2 + CP^2 \\quad \\text{--- (2)} \\\\ AB^2 &= AC^2 + BC^2 \\quad \\text{--- (3)} \\end{aligned}",
          "display": true,
          "fallback": "AQ² = AC² + QC² ...(1); BP² = BC² + CP² ...(2); AB² = AC² + BC² ...(3)"
        }
      },
      {
        "en": "Add (1) and (2), then multiply both sides by 4 so that 4QC² = (2QC)² and 4CP² = (2CP)².",
        "ta": "(1) மற்றும் (2)-ஐக் கூட்டி இரு பக்கங்களையும் 4-ஆல் பெருக்கவும்.",
        "eq": "4(AQ² + BP²) = 4AC² + (2QC)² + 4BC² + (2CP)²",
        "math": {
          "latex": "\\begin{aligned} AQ^2 + BP^2 &= AC^2 + QC^2 + BC^2 + CP^2 \\\\ 4(AQ^2 + BP^2) &= 4AC^2 + 4QC^2 + 4BC^2 + 4CP^2 \\\\ &= 4AC^2 + (2QC)^2 + 4BC^2 + (2CP)^2 \\end{aligned}",
          "display": true,
          "fallback": "4(AQ² + BP²) = 4AC² + (2QC)² + 4BC² + (2CP)²"
        }
      },
      {
        "en": "Since P and Q are midpoints of CA and CB, we have 2CP = AC and 2QC = BC. Substitute these and then use (3) to replace AC² + BC² with AB².",
        "ta": "P மற்றும் Q நடுப்புள்ளிகள் என்பதால் 2CP = AC மற்றும் 2QC = BC எனப் பிரதியிட்டு, சமன்பாடு (3)-இன் மூலம் AC² + BC² = AB² என மாற்றுக.",
        "eq": "4(AQ² + BP²) = 4AC² + BC² + 4BC² + AC² = 5(AC² + BC²) = 5AB²",
        "math": {
          "latex": "\\begin{aligned} 4(AQ^2 + BP^2) &= 4AC^2 + BC^2 + 4BC^2 + AC^2 \\\\ &= 5(AC^2 + BC^2) \\\\ &= 5AB^2 \\end{aligned}",
          "display": true,
          "fallback": "4(AQ² + BP²) = 4AC² + BC² + 4BC² + AC² = 5(AC² + BC²) = 5AB²"
        }
      },
      {
        "en": "Understand Deeply — Geometric Meaning of the Factor 5/4: Dividing by 4 gives AQ² + BP² = (5/4)AB². Because the median to the hypotenuse is (1/2)AB, its square is (1/4)AB², so the sum of squares of all three medians is (6/4)AB² = (3/2)AB² — a special case of Apollonius's theorem.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — 5/4 காரணியின் வடிவியல் பொருள்: 4-ஆல் வகுத்தால் AQ² + BP² = (5/4)AB² கிடைக்கும். கர்ணத்திற்கு வரையப்படும் மூன்றாவது நடுக்கோட்டின் வர்க்கம் (1/4)AB² என்பதால் மூன்று நடுக்கோடுகளின் வர்க்கங்களின் கூடுதல் (3/2)AB² ஆகும்.",
        "eq": "AQ² + BP² = (5/4)AB²",
        "math": {
          "latex": "AQ^2 + BP^2 = \\dfrac{5}{4}AB^2",
          "display": true,
          "fallback": "AQ² + BP² = (5/4)AB²"
        }
      }
    ],
    "answer": "4(AQ² + BP²) = 5AB² (proved)",
    "answerTa": "4(AQ² + BP²) = 5AB² (நிரூபிக்கப்பட்டது)",
    "answerMath": {
      "latex": "4(AQ^2 + BP^2) = 5AB^2",
      "display": true,
      "fallback": "4(AQ² + BP²) = 5AB² (proved)"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Algebraic geometric proof combining three right-triangle Pythagoras equations with midpoint substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 186 / PDF p. 192, Tamil printed p. 192 / PDF p. 198.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-22",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.22",
      "ta": "எடுத்துக்காட்டு 4.22"
    },
    "title": {
      "en": "Length of a Ladder Against a Wall (Pythagoras Theorem)",
      "ta": "சுவரில் சாய்க்கப்பட்ட ஏணியின் நீளம் (பிதாகரஸ் தேற்றம்)"
    },
    "q": {
      "en": "What length of ladder is needed to reach a height of 7 ft along the wall when the base of the ladder is 4 ft from the wall? Round off your answer to the next tenth place.",
      "ta": "சுவரின் அடியிலிருந்து 4 அடி தொலைவில் உள்ள ஏணியானது சுவரின் உச்சியை 7 அடி உயரத்தில் தொடுமெனில் தேவையான ஏணியின் நீளத்தைக் காண்க. விடையை ஒரு தசம இடத்திருத்தமாகத் தருக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Model the wall, ground, and ladder as a right triangle with legs 7 ft and 4 ft, apply Pythagoras Theorem to find x = √65, and round to the nearest tenth.",
        "ta": "விரைவுத் தீர்வு: சுவர், தரை மற்றும் ஏணி அமைக்கும் செங்கோண முக்கோணத்தில் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்தி x = √65 எனக் கண்டு ஒரு தசம இடத்திற்குத் திருத்தவும்.",
        "eq": "x² = 7² + 4² = 65 ⇒ x = √65 ≈ 8.1 ft",
        "math": {
          "latex": "x^2 = 7^2 + 4^2 = 65 \\implies x = \\sqrt{65} \\approx 8.1\\text{ ft}",
          "display": true,
          "fallback": "x² = 7² + 4² = 65 ⇒ x = √65 ≈ 8.1 ft"
        }
      },
      {
        "en": "Let AB = x ft be the length of the ladder, AC = 7 ft the height on the wall, and BC = 4 ft the horizontal distance from the wall. By Pythagoras Theorem in right △ACB:",
        "ta": "ஏணியின் நீளம் AB = x அடி, சுவரின் உயரம் AC = 7 அடி, தரையில் உள்ள தொலைவு BC = 4 அடி என்க. செங்கோண △ACB-இல் பிதாகரஸ் தேற்றப்படி:",
        "eq": "AB² = AC² + BC² ⇒ x² = 7² + 4² = 49 + 16 = 65 ⇒ x = √65",
        "math": {
          "latex": "\\begin{aligned} AB^2 &= AC^2 + BC^2 \\\\ x^2 &= 7^2 + 4^2 = 49 + 16 = 65 \\\\ x &= \\sqrt{65} \\end{aligned}",
          "display": true,
          "fallback": "AB² = AC² + BC² ⇒ x² = 7² + 4² = 49 + 16 = 65 ⇒ x = √65"
        }
      },
      {
        "en": "Estimate √65 to one decimal place by checking consecutive tenths: 8² = 64 < 65 < 65.61 = 8.1², and √65 ≈ 8.062, which rounds to 8.1 ft.",
        "ta": "√65-இன் மதிப்பை ஒரு தசம இடத்திற்குக் கணக்கிட, 8² = 64 < 65 < 65.61 = 8.1² ஆகும். √65 ≈ 8.062 என்பதால் ஒரு தசம இடத்திற்குத் திருத்த 8.1 அடி கிடைக்கும்.",
        "eq": "8² = 64 < 65 < 65.61 = 8.1²; √65 ≈ 8.062 ≈ 8.1 ft",
        "math": {
          "latex": "8^2 = 64 < 65 < 65.61 = 8.1^2 \\implies \\sqrt{65} \\approx 8.062 \\approx 8.1\\text{ ft}",
          "display": true,
          "fallback": "8² = 64 < 65 < 65.61 = 8.1²; √65 ≈ 8.062 ≈ 8.1 ft"
        }
      },
      {
        "en": "Understand Deeply — Rounding Up for Practical Safety: Even if √65 had been slightly below 8.05, a physical ladder of 8.0 ft would fall short of the 7 ft mark since √(8² − 4²) = √48 ≈ 6.93 ft < 7 ft. Rounding to the next tenth (8.1 ft) ensures the ladder reaches the full 7 ft height.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — நடைமுறைப் பாதுகாப்பு: 8.0 அடி ஏணி சுவரில் √(8² − 4²) = √48 ≈ 6.93 அடி உயரத்தை மட்டுமே எட்டும் (7 அடியை எட்டாது). அடுத்த தசம இடமான 8.1 அடி என எடுப்பது 7 அடி உயரத்தை உறுதியாக எட்ட உதவும்.",
        "eq": "With 8.1 ft ladder: √(8.1² − 4²) = √49.61 ≈ 7.04 ft ≥ 7 ft",
        "math": {
          "latex": "\\sqrt{8.1^2 - 4^2} = \\sqrt{49.61} \\approx 7.04\\text{ ft} \\ge 7\\text{ ft}",
          "display": true,
          "fallback": "With 8.1 ft ladder: √(8.1² − 4²) = √49.61 ≈ 7.04 ft ≥ 7 ft"
        }
      }
    ],
    "answer": "Length of the ladder ≈ 8.1 ft",
    "answerTa": "ஏணியின் நீளம் ≈ 8.1 அடி",
    "answerMath": {
      "latex": "x = \\sqrt{65} \\approx 8.1\\text{ ft}",
      "display": true,
      "fallback": "Length of the ladder ≈ 8.1 ft"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct Pythagoras calculation with radical estimation to one decimal place."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 186 / PDF p. 192, Tamil printed p. 192 / PDF p. 198.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-23",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.23",
      "ta": "எடுத்துக்காட்டு 4.23"
    },
    "title": {
      "en": "Distance Between Two Aeroplanes Flying North and West",
      "ta": "வடக்கு மற்றும் மேற்கு நோக்கிப் பறக்கும் இரு விமானங்களுக்கு இடைப்பட்ட தொலைவு"
    },
    "q": {
      "en": "An aeroplane after take off from an airport flies due north at a speed of 1000 km/hr. At the same time, another aeroplane takes off from the same airport and flies due west at a speed of 1200 km/hr. How far apart will the two planes be after 1½ hours?",
      "ta": "ஒரு விமானம் விமான நிலையத்தை விட்டு மேலெழுந்து வடக்கு நோக்கி 1000 கி.மீ/மணி வேகத்தில் பறக்கிறது. அதே நேரத்தில் மற்றொரு விமானம் அதே விமான நிலையத்தை விட்டு மேலெழுந்து மேற்கு நோக்கி 1200 கி.மீ/மணி வேகத்தில் பறக்கிறது. 1½ மணி நேரத்திற்குப் பிறகு இரு விமானங்களுக்கு இடைப்பட்ட தொலைவு எவ்வளவு இருக்கும்?"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Calculate each plane's distance in 3/2 hours using Distance = Speed × Time, then apply Pythagoras Theorem to the north–west right triangle △AOB and simplify the radical.",
        "ta": "விரைவுத் தீர்வு: தொலைவு = வேகம் × நேரம் மூலம் 3/2 மணி நேரத்தில் ஒவ்வொரு விமானமும் கடந்த தொலைவைக் கணக்கிட்டு, வடக்கு–மேற்கு செங்கோண △AOB-இல் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்திச் சுருக்கவும்.",
        "eq": "OA = 1500 km, OB = 1800 km ⇒ AB = √(1500² + 1800²)",
        "math": {
          "latex": "OA = 1500\\text{ km},\\quad OB = 1800\\text{ km} \\implies AB = \\sqrt{1500^2 + 1800^2}",
          "display": true,
          "fallback": "OA = 1500 km, OB = 1800 km ⇒ AB = √(1500² + 1800²)"
        }
      },
      {
        "en": "Compute the distances OA (due north) and OB (due west) covered in t = 1½ = 3/2 hours.",
        "ta": "t = 1½ = 3/2 மணி நேரத்தில் வடக்கு நோக்கி OA மற்றும் மேற்கு நோக்கி OB கடந்த தொலைவுகளைக் கணக்கிடுக.",
        "eq": "OA = 1000 × (3/2) = 1500 km; OB = 1200 × (3/2) = 1800 km",
        "math": {
          "latex": "\\begin{aligned} OA &= 1000 \\times \\dfrac{3}{2} = 1500\\text{ km} \\\\ OB &= 1200 \\times \\dfrac{3}{2} = 1800\\text{ km} \\end{aligned}",
          "display": true,
          "fallback": "OA = 1000 × (3/2) = 1500 km; OB = 1200 × (3/2) = 1800 km"
        }
      },
      {
        "en": "Since due north and due west are perpendicular (∠AOB = 90°), apply Pythagoras Theorem and factor out 300² = 100² × 3² to simplify cleanly.",
        "ta": "வடக்கும் மேற்கும் செங்குத்தான திசைகள் (∠AOB = 90°) என்பதால் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்தி 100² × 9 என்ற பொதுக் காரணியை வெளியே எடுத்துச் சுருக்குக.",
        "eq": "AB² = 1500² + 1800² = 100²(15² + 18²) = 100² × 549 = 100² × 9 × 61 ⇒ AB = 300√61 km",
        "math": {
          "latex": "\\begin{aligned} AB^2 &= OA^2 + OB^2 = 1500^2 + 1800^2 \\\\ &= 100^2(15^2 + 18^2) = 100^2(225 + 324) \\\\ &= 100^2 \\times 549 = 100^2 \\times 9 \\times 61 \\\\ AB &= 100 \\times 3 \\times \\sqrt{61} = 300\\sqrt{61}\\text{ km} \\end{aligned}",
          "display": true,
          "fallback": "AB² = 1500² + 1800² = 100²(15² + 18²) = 100² × 549 = 100² × 9 × 61 ⇒ AB = 300√61 km"
        }
      },
      {
        "en": "Understand Deeply — Factor Out the GCD First to Avoid Huge Numbers: Notice gcd(1500, 1800) = 300, so 1500 = 300 × 5 and 1800 = 300 × 6. Immediately, AB = 300√(5² + 6²) = 300√(25 + 36) = 300√61 km (≈ 2343 km) with almost zero arithmetic!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மீ.பொ.வ-ஐ முதலில் வெளியே எடுத்தல்: 1500 = 300 × 5 மற்றும் 1800 = 300 × 6 என 300-ஐப் பொதுவாக வெளியே எடுத்தால் AB = 300√(5² + 6²) = 300√61 கி.மீ (≈ 2343 கி.மீ) எனப் பெரிய எண்கள் இல்லாமலேயே உடனே கணக்கிடலாம்.",
        "eq": "1500 = 300×5, 1800 = 300×6 ⇒ AB = 300√(5² + 6²) = 300√61 km",
        "math": {
          "latex": "AB = 300\\sqrt{5^2 + 6^2} = 300\\sqrt{25 + 36} = 300\\sqrt{61}\\text{ km}",
          "display": true,
          "fallback": "1500 = 300×5, 1800 = 300×6 ⇒ AB = 300√(5² + 6²) = 300√61 km"
        }
      }
    ],
    "answer": "Distance between the two aeroplanes = 300√61 km",
    "answerTa": "இரு விமானங்களுக்கு இடைப்பட்ட தொலைவு = 300√61 கி.மீ",
    "answerMath": {
      "latex": "AB = 300\\sqrt{61}\\text{ km}",
      "display": true,
      "fallback": "Distance between the two aeroplanes = 300√61 km"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Speed-time-distance combined with Pythagoras Theorem and radical factorization."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 186 / PDF p. 192, Tamil printed p. 192 / PDF p. 198.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-24",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.24",
      "ta": "எடுத்துக்காட்டு 4.24"
    },
    "title": {
      "en": "Length of a Tangent from an External Point",
      "ta": "வெளிப்புறப் புள்ளியிலிருந்து வட்டத்திற்கு வரையப்பட்ட தொடுகோட்டின் நீளம்"
    },
    "q": {
      "en": "Find the length of the tangent drawn from a point whose distance from the centre of a circle is 5 cm and radius of the circle is 3 cm.",
      "ta": "3 செ.மீ ஆரமுள்ள வட்டத்தின் மையத்திலிருந்து 5 செ.மீ தொலைவில் உள்ள புள்ளியிலிருந்து வட்டத்திற்கு வரையப்பட்ட தொடுகோட்டின் நீளம் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Use the tangent–radius perpendicularity theorem (∠OTP = 90°) and apply Pythagoras Theorem in right △OTP with hypotenuse OP = 5 cm and radius OT = 3 cm.",
        "ta": "விரைவுத் தீர்வு: தொடுகோடு ஆரத்திற்குச் செங்குத்து (∠OTP = 90°) என்பதால், செங்கோண △OTP-இல் OP = 5 செ.மீ, OT = 3 செ.மீ கொண்டு பிதாகரஸ் தேற்றத்தால் PT-ஐக் காண்க.",
        "eq": "OP² = OT² + PT² ⇒ 5² = 3² + PT²",
        "math": {
          "latex": "OP^2 = OT^2 + PT^2 \\implies 5^2 = 3^2 + PT^2",
          "display": true,
          "fallback": "OP² = OT² + PT² ⇒ 5² = 3² + PT²"
        }
      },
      {
        "en": "Let O be the centre, OT = 3 cm the radius to the point of contact T, and OP = 5 cm. Since a tangent is perpendicular to the radius at the point of contact, ∠OTP = 90°.",
        "ta": "வட்ட மையம் O, தொடுபுள்ளி T-க்கு ஆரம் OT = 3 செ.மீ மற்றும் OP = 5 செ.மீ என்க. தொடுபுள்ளியில் தொடுகோடு ஆரத்திற்குச் செங்குத்து என்பதால் ∠OTP = 90° ஆகும்.",
        "eq": "OT ⊥ PT ⇒ ∠OTP = 90° in △OTP",
        "math": {
          "latex": "OT \\perp PT \\implies \\angle OTP = 90^\\circ",
          "display": true,
          "fallback": "OT ⊥ PT ⇒ ∠OTP = 90° in △OTP"
        }
      },
      {
        "en": "Apply Pythagoras Theorem in right triangle △OTP to solve for PT.",
        "ta": "செங்கோண முக்கோணம் △OTP-இல் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்தி PT-ஐக் காண்க.",
        "eq": "PT² = OP² − OT² = 5² − 3² = 25 − 9 = 16 ⇒ PT = 4 cm",
        "math": {
          "latex": "\\begin{aligned} PT^2 &= OP^2 - OT^2 \\\\ &= 5^2 - 3^2 = 25 - 9 = 16 \\\\ PT &= \\sqrt{16} = 4\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "PT² = OP² − OT² = 5² − 3² = 25 − 9 = 16 ⇒ PT = 4 cm"
        }
      },
      {
        "en": "Understand Deeply — Which Side Is the Hypotenuse?: The right angle is always at the point of contact T (not at the centre O), so the segment OP from the centre to the external point is always the hypotenuse — and here (3, 4, 5) is the classic Pythagorean triple.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — எது கர்ணம்?: செங்கோணம் எப்போதும் தொடுபுள்ளி T-இல் அமையும் (மையம் O-வில் அல்ல); எனவே மையத்திலிருந்து வெளிப்புறப் புள்ளிக்கு உள்ள OP-தான் கர்ணம். இங்கு (3, 4, 5) என்பது அடிப்படை பிதாகரஸ் மூன்றெண் தொகுதியாகும்.",
        "eq": "Hypotenuse = OP = 5 cm > radius OT = 3 cm; (3, 4, 5) triple",
        "math": {
          "latex": "OT = 3\\text{ cm},\\quad PT = 4\\text{ cm},\\quad OP = 5\\text{ cm}",
          "display": true,
          "fallback": "Hypotenuse = OP = 5 cm > radius OT = 3 cm; (3, 4, 5) triple"
        }
      }
    ],
    "answer": "Length of the tangent PT = 4 cm",
    "answerTa": "தொடுகோட்டின் நீளம் PT = 4 செ.மீ",
    "answerMath": {
      "latex": "PT = 4\\text{ cm}",
      "display": true,
      "fallback": "Length of the tangent PT = 4 cm"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct tangent-radius right triangle (3-4-5 Pythagorean triple)."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 191 / PDF p. 197, Tamil printed p. 198 / PDF p. 204.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "circle"
    }
  },
  {
    "id": "c10-4-example-4-25",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.25",
      "ta": "எடுத்துக்காட்டு 4.25"
    },
    "title": {
      "en": "Length of Tangents at the Endpoints of a Chord",
      "ta": "ஒரு நாணின் முனைகளில் வரையப்படும் தொடுகோடுகளின் நீளம்"
    },
    "q": {
      "en": "PQ is a chord of length 8 cm to a circle of radius 5 cm. The tangents at P and Q intersect at a point T. Find the length of the tangent TP.",
      "ta": "5 செ.மீ ஆரமுள்ள வட்டத்தில் PQ ஆனது 8 செ.மீ நீளமுள்ள நாண் ஆகும். P மற்றும் Q-வின் வழியே செல்லும் தொடுகோடுகள் T என்ற புள்ளியில் சந்திக்கின்றன எனில், TP என்ற தொடுகோட்டின் நீளம் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Note that OT is the perpendicular bisector of chord PQ at R (so PR = 4 cm), find OR = 3 cm in right △ORP, let TR = y, combine Pythagoras in △PRT and △OPT to solve for y, and then compute TP.",
        "ta": "விரைவுத் தீர்வு: OT ஆனது நாண் PQ-இன் செங்குத்து இருசமவெட்டி (PR = 4 செ.மீ) என்பதால் △ORP-இல் OR = 3 செ.மீ எனக் கண்டு, TR = y எனக் கொண்டு △PRT மற்றும் △OPT-இல் பிதாகரஸ் தேற்றத்தால் y மற்றும் TP-ஐக் காண்க.",
        "eq": "PR = 4 cm, OR = 3 cm, OT = 3 + y; (3 + y)² = y² + 4² + 5²",
        "math": {
          "latex": "PR = 4\\text{ cm},\\quad OR = 3\\text{ cm},\\quad (3 + y)^2 = y^2 + 4^2 + 5^2",
          "display": true,
          "fallback": "PR = 4 cm, OR = 3 cm, OT = 3 + y; (3 + y)² = y² + 4² + 5²"
        }
      },
      {
        "en": "Join OT intersecting chord PQ at R. Since TP = TQ and OP = OQ, OT is the perpendicular bisector of PQ, so PR = QR = 8/2 = 4 cm and ∠ORP = 90°. Find OR in right △ORP.",
        "ta": "OT ஆனது PQ-ஐ R-இல் வெட்டுக. TP = TQ மற்றும் OP = OQ என்பதால் OT ஆனது PQ-இன் செங்குத்து இருசமவெட்டி; ஆகவே PR = QR = 4 செ.மீ மற்றும் ∠ORP = 90°. செங்கோண △ORP-இல் OR-ஐக் காண்க.",
        "eq": "OR² = OP² − PR² = 5² − 4² = 25 − 16 = 9 ⇒ OR = 3 cm",
        "math": {
          "latex": "\\begin{aligned} PR &= QR = \\dfrac{8}{2} = 4\\text{ cm} \\\\ OR^2 &= OP^2 - PR^2 = 5^2 - 4^2 = 25 - 16 = 9 \\\\ OR &= 3\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "OR² = OP² − PR² = 5² − 4² = 25 − 16 = 9 ⇒ OR = 3 cm"
        }
      },
      {
        "en": "Let TR = y cm, so OT = OR + RT = 3 + y ...(1). In right △PRT, TP² = TR² + PR² = y² + 4² ...(2). In right △OPT (since OP ⊥ TP), OT² = TP² + OP². Substitute (1) and (2) to solve for y.",
        "ta": "TR = y செ.மீ என்க; எனவே OT = 3 + y ...(1). செங்கோண △PRT-இல் TP² = y² + 4² ...(2). செங்கோண △OPT-இல் OT² = TP² + OP² ஆகும். (1) மற்றும் (2)-ஐப் பிரதியிட்டு y-ஐக் காண்க.",
        "eq": "(3 + y)² = y² + 16 + 25 ⇒ 9 + 6y + y² = y² + 41 ⇒ 6y = 32 ⇒ y = 16/3 cm",
        "math": {
          "latex": "\\begin{aligned} OT^2 &= TP^2 + OP^2 = (TR^2 + PR^2) + OP^2 \\\\ (3 + y)^2 &= y^2 + 4^2 + 5^2 \\\\ 9 + 6y + y^2 &= y^2 + 16 + 25 \\\\ 6y &= 41 - 9 = 32 \\implies y = \\dfrac{16}{3}\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "(3 + y)² = y² + 16 + 25 ⇒ 9 + 6y + y² = y² + 41 ⇒ 6y = 32 ⇒ y = 16/3 cm"
        }
      },
      {
        "en": "Substitute y = 16/3 into equation (2) to compute TP.",
        "ta": "y = 16/3 என்பதை சமன்பாடு (2)-இல் பிரதியிட்டு TP-ஐக் காண்க.",
        "eq": "TP² = (16/3)² + 4² = 256/9 + 16 = 400/9 ⇒ TP = 20/3 cm",
        "math": {
          "latex": "\\begin{aligned} TP^2 &= \\left(\\dfrac{16}{3}\\right)^2 + 4^2 = \\dfrac{256}{9} + 16 = \\dfrac{256 + 144}{9} = \\dfrac{400}{9} \\\\ TP &= \\sqrt{\\dfrac{400}{9}} = \\dfrac{20}{3}\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "TP² = (16/3)² + 4² = 256/9 + 16 = 400/9 ⇒ TP = 20/3 cm"
        }
      },
      {
        "en": "Understand Deeply — Fast Similarity Alternative: Because △OPT and △ORP share ∠POT and both have a 90° angle, △OPT ~ △ORP (AA similarity)! This gives TP/PR = OP/OR immediately: TP/4 = 5/3 ⇒ TP = 20/3 cm, confirming our Pythagoras derivation in one line.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வடிவொத்தமை மூலம் விரைவுச் சரிபார்ப்பு: △OPT மற்றும் △ORP ஆகியவை ∠POT-ஐப் பொதுவாகக் கொண்டு செங்கோண முக்கோணங்களாக உள்ளதால் △OPT ~ △ORP (AA) ஆகும். இதனால் TP/PR = OP/OR ⇒ TP/4 = 5/3 ⇒ TP = 20/3 செ.மீ என ஒரே வரியில் உறுதிசெய்யலாம்.",
        "eq": "△OPT ~ △ORP ⇒ TP/4 = 5/3 ⇒ TP = 20/3 cm",
        "math": {
          "latex": "\\triangle OPT \\sim \\triangle ORP \\implies \\dfrac{TP}{PR} = \\dfrac{OP}{OR} \\implies \\dfrac{TP}{4} = \\dfrac{5}{3} \\implies TP = \\dfrac{20}{3}\\text{ cm}",
          "display": true,
          "fallback": "△OPT ~ △ORP ⇒ TP/4 = 5/3 ⇒ TP = 20/3 cm"
        }
      }
    ],
    "answer": "Length of the tangent TP = 20/3 cm",
    "answerTa": "தொடுகோடு TP-இன் நீளம் = 20/3 செ.மீ",
    "answerMath": {
      "latex": "TP = \\dfrac{20}{3}\\text{ cm}",
      "display": true,
      "fallback": "Length of the tangent TP = 20/3 cm"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Multi-triangle circle-tangent problem coupling three right triangles and fractional Pythagoras."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 192 / PDF p. 198, Tamil printed p. 198 / PDF p. 204.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "circle"
    }
  },
  {
    "id": "c10-4-example-4-26",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.26",
      "ta": "எடுத்துக்காட்டு 4.26"
    },
    "title": {
      "en": "Central Angle from Tangent–Chord Angle",
      "ta": "தொடுகோடு–நாண் கோணத்திலிருந்து மையக்கோணம் காணுதல்"
    },
    "q": {
      "en": "In Fig. 4.64, O is the centre of a circle. PQ is a chord and the tangent PR at P makes an angle of 50° with PQ. Find ∠POQ.",
      "ta": "படம் 4.64-இல், O ஆனது வட்டத்தின் மையம். PQ ஆனது ஒரு நாண் ஆகும். தொடுகோடு PR ஆனது நாண் PQ-உடன் P-இல் 50° கோணத்தை ஏற்படுத்தினால், ∠POQ காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Subtract 50° from 90° (radius ⊥ tangent) to get ∠OPQ = 40°, use isosceles △OPQ (OP = OQ) to get ∠OQP = 40°, and use the triangle angle sum to find ∠POQ.",
        "ta": "விரைவுத் தீர்வு: ஆரம் ⊥ தொடுகோடு என்பதால் ∠OPQ = 90° − 50° = 40° எனக் கண்டு, இருசமபக்க △OPQ (OP = OQ) மூலம் ∠OQP = 40° எனப் பெற்று, முக்கோணக் கோணக் கூடுதலால் ∠POQ-ஐக் காண்க.",
        "eq": "∠OPQ = 90° − 50° = 40°; ∠POQ = 180° − 2(40°) = 100°",
        "math": {
          "latex": "\\angle OPQ = 90^\\circ - 50^\\circ = 40^\\circ \\implies \\angle POQ = 180^\\circ - 2(40^\\circ) = 100^\\circ",
          "display": true,
          "fallback": "∠OPQ = 90° − 50° = 40°; ∠POQ = 180° − 2(40°) = 100°"
        }
      },
      {
        "en": "Since radius OP is perpendicular to tangent PR at the point of contact P, ∠OPR = 90°. Subtract ∠QPR = 50° to find ∠OPQ.",
        "ta": "தொடுபுள்ளி P-இல் ஆரம் OP தொடுகோடு PR-க்கு செங்குத்து என்பதால் ∠OPR = 90°. இதிலிருந்து ∠QPR = 50°-ஐக் கழித்து ∠OPQ-ஐக் காண்க.",
        "eq": "∠OPQ = 90° − 50° = 40°",
        "math": {
          "latex": "\\angle OPQ = 90^\\circ - 50^\\circ = 40^\\circ",
          "display": true,
          "fallback": "∠OPQ = 90° − 50° = 40°"
        }
      },
      {
        "en": "In △OPQ, OP = OQ (radii of the same circle), so △OPQ is isosceles and the base angles are equal: ∠OQP = ∠OPQ = 40°. Use the angle-sum property of △OPQ to find ∠POQ.",
        "ta": "△OPQ-இல் OP = OQ (ஒரே வட்டத்தின் ஆரங்கள்) என்பதால் △OPQ இருசமபக்க முக்கோணம்; ஆகவே ∠OQP = ∠OPQ = 40°. முக்கோணத்தின் கோணங்களின் கூடுதல் 180° என்பதால் ∠POQ-ஐக் காண்க.",
        "eq": "∠POQ = 180° − ∠OPQ − ∠OQP = 180° − 40° − 40° = 100°",
        "math": {
          "latex": "\\begin{aligned} \\angle OQP &= \\angle OPQ = 40^\\circ \\\\ \\angle POQ &= 180^\\circ - \\angle OPQ - \\angle OQP \\\\ &= 180^\\circ - 40^\\circ - 40^\\circ = 100^\\circ \\end{aligned}",
          "display": true,
          "fallback": "∠POQ = 180° − ∠OPQ − ∠OQP = 180° − 40° − 40° = 100°"
        }
      },
      {
        "en": "Understand Deeply — Double-Angle Shortcut: For any acute tangent–chord angle θ, the base angles of isosceles △OPQ are both (90° − θ), so the central angle is always 180° − 2(90° − θ) = 2θ! Here 2 × 50° = 100°, which also agrees with the Alternate Segment Theorem (inscribed angle = 50°, central angle = 2 × 50° = 100°).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இருமடங்குக் கோண விதி: எந்த ஒரு குறுங்கோணத் தொடுகோடு–நாண் கோணம் θ-க்கும் மையக்கோணம் எப்போதும் 180° − 2(90° − θ) = 2θ ஆகும். இங்கு 2 × 50° = 100° என்பது மாற்று வட்டத்துண்டு தேற்றத்துடனும் சரியாகப் பொருந்துகிறது.",
        "eq": "∠POQ = 2 × ∠QPR = 2 × 50° = 100°",
        "math": {
          "latex": "\\angle POQ = 2\\angle QPR = 2 \\times 50^\\circ = 100^\\circ",
          "display": true,
          "fallback": "∠POQ = 2 × ∠QPR = 2 × 50° = 100°"
        }
      }
    ],
    "answer": "∠POQ = 100°",
    "answerTa": "∠POQ = 100°",
    "answerMath": {
      "latex": "\\angle POQ = 100^\\circ",
      "display": true,
      "fallback": "∠POQ = 100°"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Tangent-radius perpendicularity combined with an isosceles triangle of radii."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 192 / PDF p. 198, Tamil printed p. 199 / PDF p. 205.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "circle"
    }
  },
  {
    "id": "c10-4-example-4-27",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.27",
      "ta": "எடுத்துக்காட்டு 4.27"
    },
    "title": {
      "en": "Finding a Side of a Triangle Circumscribing a Circle",
      "ta": "வட்டத்தைத் தொட்டுச் சுற்றி அமையும் முக்கோணத்தின் பக்க நீளம் காணுதல்"
    },
    "q": {
      "en": "In Fig. 4.65, △ABC is circumscribing a circle touching AB at N, AC at M, and BC at L, with AN = 3 cm, BN = 4 cm, and AC = 9 cm. Find the length of BC.",
      "ta": "அருகிலுள்ள படம் 4.65-இல், △ABC ஆனது ஒரு வட்டத்தை AB-இல் N, AC-இல் M, BC-இல் L ஆகிய புள்ளிகளில் தொட்டுக்கொண்டு வட்டத்தைச் சுற்றி அமைந்துள்ளது. AN = 3 செ.மீ, BN = 4 செ.மீ மற்றும் AC = 9 செ.மீ எனில், BC-இன் நீளத்தைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Use the equal-tangents theorem from each vertex (AN = AM, BN = BL, CL = CM), find CM = AC − AM, and add BL + CL to get BC.",
        "ta": "விரைவுத் தீர்வு: ஒரே வெளிப்புறப் புள்ளியிலிருந்து வரையப்படும் தொடுகோடுகள் சமம் (AN = AM, BN = BL, CL = CM) என்ற தேற்றத்தைப் பயன்படுத்தி CM = AC − AM எனக் கண்டு BC = BL + CL-ஐக் கணக்கிடுக.",
        "eq": "AM = AN = 3 cm, BL = BN = 4 cm, CL = CM = 9 − 3 = 6 cm ⇒ BC = 10 cm",
        "math": {
          "latex": "AM = AN = 3\\text{ cm},\\quad BL = BN = 4\\text{ cm},\\quad CL = CM = 6\\text{ cm} \\implies BC = 10\\text{ cm}",
          "display": true,
          "fallback": "AM = AN = 3 cm, BL = BN = 4 cm, CL = CM = 9 − 3 = 6 cm ⇒ BC = 10 cm"
        }
      },
      {
        "en": "Tangents drawn from the same external point to a circle are equal in length. Apply this at vertices A and B.",
        "ta": "ஒரே வெளிப்புறப் புள்ளியிலிருந்து வட்டத்திற்கு வரையப்படும் இரு தொடுகோடுகளின் நீளங்கள் சமம். இதனை A மற்றும் B உச்சிகளில் பயன்படுத்துக.",
        "eq": "AN = AM = 3 cm; BN = BL = 4 cm",
        "math": {
          "latex": "AN = AM = 3\\text{ cm}, \\qquad BN = BL = 4\\text{ cm}",
          "display": true,
          "fallback": "AN = AM = 3 cm; BN = BL = 4 cm"
        }
      },
      {
        "en": "Subtract AM from AC = 9 cm to find CM, equate CL = CM, and add BL + CL to obtain BC.",
        "ta": "AC = 9 செ.மீ-இலிருந்து AM-ஐக் கழித்து CM (= CL)-ஐக் கண்டு, BL + CL கூட்டி BC-ஐப் பெறுக.",
        "eq": "CL = CM = AC − AM = 9 − 3 = 6 cm; BC = BL + CL = 4 + 6 = 10 cm",
        "math": {
          "latex": "\\begin{aligned} CL &= CM = AC - AM = 9 - 3 = 6\\text{ cm} \\\\ BC &= BL + CL = 4 + 6 = 10\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "CL = CM = AC − AM = 9 − 3 = 6 cm; BC = BL + CL = 4 + 6 = 10 cm"
        }
      },
      {
        "en": "Understand Deeply — Semi-Perimeter Connection: Notice that the three tangent-segment lengths from A, B, C are x = 3, y = 4, z = 6, giving sides AB = 7, BC = 10, AC = 9 and semi-perimeter s = x + y + z = 13 cm (with x = s − BC, y = s − AC, z = s − AB).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — அரைச்சுற்றளவுத் தொடர்பு: A, B, C-லிருந்து உள்ள தொடுகோட்டுத் துண்டுகள் x = 3, y = 4, z = 6 எனில், முக்கோணப் பக்கங்கள் AB = 7, BC = 10, AC = 9 மற்றும் அரைச்சுற்றளவு s = 3 + 4 + 6 = 13 செ.மீ என அமையும்.",
        "eq": "AB = 7 cm, AC = 9 cm, BC = 10 cm; semi-perimeter s = 3 + 4 + 6 = 13 cm",
        "math": {
          "latex": "s = 3 + 4 + 6 = 13\\text{ cm},\\qquad BC = s - AN = 13 - 3 = 10\\text{ cm}",
          "display": true,
          "fallback": "AB = 7 cm, AC = 9 cm, BC = 10 cm; semi-perimeter s = 3 + 4 + 6 = 13 cm"
        }
      }
    ],
    "answer": "BC = 10 cm",
    "answerTa": "BC = 10 செ.மீ",
    "answerMath": {
      "latex": "BC = 10\\text{ cm}",
      "display": true,
      "fallback": "BC = 10 cm"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Three direct applications of equal tangent segments from external vertices."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 192 / PDF p. 198, Tamil printed p. 199 / PDF p. 205.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "circle"
    }
  },
  {
    "id": "c10-4-example-4-28",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.28",
      "ta": "எடுத்துக்காட்டு 4.28"
    },
    "title": {
      "en": "Chord of Larger Concentric Circle Tangent to Smaller Circle",
      "ta": "பொதுமைய வட்டங்களில் சிறிய வட்டத்தின் தொடுகோடாக அமையும் பெரிய வட்டத்தின் நாண்"
    },
    "q": {
      "en": "If radii of two concentric circles are 4 cm and 5 cm, then find the length of the chord of one circle which is a tangent to the other circle.",
      "ta": "இரண்டு பொதுமைய வட்டங்களின் ஆரங்கள் 4 செ.மீ, 5 செ.மீ ஆகும். ஒரு வட்டத்தின் நாணானது மற்றொரு வட்டத்திற்குத் தொடுகோடாக அமைந்தால் அவ்வட்டத்தின் நாணின் நீளம் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Join the common centre O to the point of tangency A (OA = 4 cm ⊥ BC) and to a chord endpoint B (OB = 5 cm), find half-chord AB by Pythagoras Theorem, and double it for BC.",
        "ta": "விரைவுத் தீர்வு: பொது மையம் O-விலிருந்து தொடுபுள்ளி A (OA = 4 செ.மீ ⊥ BC) மற்றும் நாண் முனை B (OB = 5 செ.மீ) ஆகியவற்றை இணைத்து, பிதாகரஸ் தேற்றத்தால் AB-ஐக் கண்டு, இருமடங்காக்கி BC-ஐப் பெறுக.",
        "eq": "OA = 4 cm, OB = 5 cm, OA ⊥ BC ⇒ AB = √(5² − 4²) = 3 cm ⇒ BC = 6 cm",
        "math": {
          "latex": "AB = \\sqrt{OB^2 - OA^2} = \\sqrt{5^2 - 4^2} = 3\\text{ cm} \\implies BC = 2AB = 6\\text{ cm}",
          "display": true,
          "fallback": "OA = 4 cm, OB = 5 cm, OA ⊥ BC ⇒ AB = √(5² − 4²) = 3 cm ⇒ BC = 6 cm"
        }
      },
      {
        "en": "Let O be the common centre, BC be the chord of the larger circle (radius OB = 5 cm) touching the smaller circle (radius OA = 4 cm) at A. Since the radius to a point of contact is perpendicular to the tangent, OA ⊥ BC.",
        "ta": "பொது மையம் O என்க. பெரிய வட்டத்தின் (ஆரம் OB = 5 செ.மீ) நாண் BC ஆனது சிறிய வட்டத்தை (ஆரம் OA = 4 செ.மீ) A-இல் தொடுகிறது. தொடுபுள்ளியில் ஆரம் தொடுகோட்டிற்குச் செங்குத்து என்பதால் OA ⊥ BC ஆகும்.",
        "eq": "OA = 4 cm, OB = 5 cm, ∠OAB = 90°",
        "math": {
          "latex": "OA = 4\\text{ cm},\\qquad OB = 5\\text{ cm},\\qquad OA \\perp BC",
          "display": true,
          "fallback": "OA = 4 cm, OB = 5 cm, ∠OAB = 90°"
        }
      },
      {
        "en": "Apply Pythagoras Theorem in right triangle △OAB to find AB, then double AB since a perpendicular from the centre bisects the chord.",
        "ta": "செங்கோண முக்கோணம் △OAB-இல் பிதாகரஸ் தேற்றத்தால் AB-ஐக் கண்டு, மையத்திலிருந்து நாணிற்கு வரையப்படும் செங்குத்து நாணை இருசமக்கூறிடும் என்பதால் BC = 2AB எனக் கணக்கிடுக.",
        "eq": "OB² = OA² + AB² ⇒ 5² = 4² + AB² ⇒ AB² = 9 ⇒ AB = 3 cm; BC = 2(3) = 6 cm",
        "math": {
          "latex": "\\begin{aligned} OB^2 &= OA^2 + AB^2 \\\\ 5^2 &= 4^2 + AB^2 \\implies AB^2 = 25 - 16 = 9 \\\\ AB &= 3\\text{ cm} \\\\ BC &= 2AB = 2 \\times 3 = 6\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "OB² = OA² + AB² ⇒ 5² = 4² + AB² ⇒ AB² = 9 ⇒ AB = 3 cm; BC = 2(3) = 6 cm"
        }
      },
      {
        "en": "Understand Deeply — Why Two Circle Theorems Work Together Here: First, the tangent theorem guarantees OA ⊥ BC on the inner circle; second, the chord-bisector theorem on the outer circle guarantees that this perpendicular OA cuts BC into two equal halves AB = AC = 3 cm. In general, chord length = 2√(R² − r²).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு வட்டத் தேற்றங்களின் இணைப்பு: உள் வட்டத்தில் தொடுகோட்டுத் தேற்றம் OA ⊥ BC என்பதைத் தருகிறது; வெளி வட்டத்தில் மையத்திலிருந்து வரையப்படும் செங்குத்து நாணை இருசமக்கூறிடும் என்பதால் AB = AC = 3 செ.மீ ஆகும். பொதுச் சூத்திரம்: நாணின் நீளம் = 2√(R² − r²).",
        "eq": "Chord length = 2√(R² − r²) = 2√(5² − 4²) = 6 cm",
        "math": {
          "latex": "\\text{Chord length} = 2\\sqrt{R^2 - r^2} = 2\\sqrt{5^2 - 4^2} = 6\\text{ cm}",
          "display": true,
          "fallback": "Chord length = 2√(R² − r²) = 2√(5² − 4²) = 6 cm"
        }
      }
    ],
    "answer": "Length of the chord BC = 6 cm",
    "answerTa": "நாணின் நீளம் BC = 6 செ.மீ",
    "answerMath": {
      "latex": "BC = 6\\text{ cm}",
      "display": true,
      "fallback": "Length of the chord BC = 6 cm"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Concentric circles right triangle using tangent perpendicularity and chord bisection."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 193 / PDF p. 199, Tamil printed p. 199 / PDF p. 205.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "circle"
    }
  },
  {
    "id": "c10-4-example-4-29",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.29",
      "ta": "எடுத்துக்காட்டு 4.29"
    },
    "title": {
      "en": "Constructing a Tangent to a Circle Using Its Centre",
      "ta": "வட்ட மையத்தைப் பயன்படுத்தி வட்டத்திற்குத் தொடுகோடு வரைதல்"
    },
    "q": {
      "en": "Draw a circle of radius 3 cm. Take a point P on this circle and draw a tangent at P.",
      "ta": "3 செ.மீ ஆரமுள்ள வட்டம் வரைக. வட்டத்தின் மேல் P என்ற புள்ளியைக் குறித்து அப்புள்ளி வழியே தொடுகோடு வரைக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Draw a circle of radius 3 cm centred at O, join O to a point P on the circle, and construct a line TT′ perpendicular to radius OP through P.",
        "ta": "விரைவுத் தீர்வு: O-வை மையமாகக் கொண்டு 3 செ.மீ ஆரமுள்ள வட்டம் வரைந்து, வட்டத்தின் மேல் P-ஐக் குறித்து OP-ஐ இணைத்து, P வழியே OP-க்கு செங்குத்தாகத் தொடுகோடு TT′ வரைக.",
        "eq": "Circle (O, r = 3 cm); draw TT′ ⊥ OP at P",
        "math": {
          "latex": "r = 3\\text{ cm},\\qquad TT' \\perp OP \\text{ at } P",
          "display": true,
          "fallback": "Circle (O, r = 3 cm); draw TT′ ⊥ OP at P"
        }
      },
      {
        "en": "Steps 1–2 (Circle and radius): (1) Mark a point O and, with O as centre and compass opened to 3 cm, draw a circle. (2) Take any point P on the circumference of the circle and join OP with a ruler.",
        "ta": "படிகள் 1–2 (வட்டம் மற்றும் ஆரம்): (1) O-வை மையமாகக் கொண்டு 3 செ.மீ ஆரமுள்ள வட்டம் வரைக. (2) வட்டத்தின் மேல் ஏதேனும் ஒரு புள்ளி P-ஐக் குறித்து அளவுகோலால் OP-ஐ இணைக்கவும்.",
        "eq": "OP = r = 3 cm",
        "math": {
          "latex": "OP = r = 3\\text{ cm}",
          "display": true,
          "fallback": "OP = r = 3 cm"
        }
      },
      {
        "en": "Steps 3–4 (Perpendicular at P): (3) Using a compass (or set square), construct a line TT′ passing through P perpendicular to OP (∠OPT = ∠OPT′ = 90°): draw a small semicircle centred at P cutting OP (extended) at M and N, then draw intersecting arcs from M and N to locate the perpendicular line. (4) TT′ is the required tangent at P.",
        "ta": "படிகள் 3–4 (P வழியே செங்குத்துக்கோடு): (3) P-இல் OP-க்குச் செங்குத்தாக (∠OPT = 90°) TT′ என்ற கோட்டைக் கவராயம் கொண்டு வரைக (P-ஐ மையமாகக் கொண்டு OP-இன் இருபுறமும் M, N வில்கள் வெட்டி, M, N-லிருந்து சம ஆர வில்கள் வெட்டி இணைக்கவும்). (4) TT′ ஆனது தேவையான தொடுகோடு ஆகும்.",
        "eq": "∠OPT = ∠OPT′ = 90° ⇒ TT′ is the tangent at P",
        "math": {
          "latex": "\\angle OPT = \\angle OPT' = 90^\\circ \\implies TT' \\text{ is the required tangent}",
          "display": true,
          "fallback": "∠OPT = ∠OPT′ = 90° ⇒ TT′ is the tangent at P"
        }
      },
      {
        "en": "Understand Deeply — Why Perpendicularity Guarantees Tangency: For any other point Q on TT′ (Q ≠ P), △OPQ is a right triangle with hypotenuse OQ, so OQ > OP = 3 cm. Hence every point of TT′ except P lies strictly outside the circle, proving TT′ touches the circle at P alone.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — செங்குத்துக்கோடு ஏன் தொடுகோடாகிறது: TT′-இன் மீது P தவிர்த்த எந்தப் புள்ளி Q-க்கும் △OPQ செங்கோண முக்கோணத்தின் கர்ணம் OQ > OP = 3 செ.மீ ஆகும். எனவே P தவிர மற்ற எல்லாப் புள்ளிகளும் வட்டத்திற்கு வெளியே உள்ளதால் TT′ ஒரு புள்ளியில் மட்டுமே தொடும் தொடுகோடாகும்.",
        "eq": "For Q ∈ TT′, Q ≠ P: OQ = √(OP² + PQ²) > OP = r",
        "math": {
          "latex": "\\forall\\, Q \\in TT' \\setminus \\{P\\}:\\; OQ = \\sqrt{OP^2 + PQ^2} > OP = r",
          "display": true,
          "fallback": "For Q ∈ TT′, Q ≠ P: OQ = √(OP² + PQ²) > OP = r"
        }
      }
    ],
    "answer": "TT′ drawn perpendicular to radius OP at P is the required tangent",
    "answerTa": "P வழியே ஆரம் OP-க்குச் செங்குத்தாக வரையப்பட்ட TT′ தேவையான தொடுகோடு ஆகும்",
    "answerMath": {
      "latex": "TT' \\perp OP \\text{ at } P",
      "display": true,
      "fallback": "TT′ drawn perpendicular to radius OP at P is the required tangent"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Basic ruler-and-compass tangent construction using radius-tangent perpendicularity."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 193 / PDF p. 199, Tamil printed p. 200 / PDF p. 206.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "circle"
    }
  },
  {
    "id": "c10-4-example-4-30",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.30",
      "ta": "எடுத்துக்காட்டு 4.30"
    },
    "title": {
      "en": "Constructing a Tangent Using the Alternate Segment Theorem",
      "ta": "மாற்று வட்டத்துண்டு தேற்றத்தைப் பயன்படுத்தி தொடுகோடு வரைதல்"
    },
    "q": {
      "en": "Draw a circle of radius 4 cm. At a point L on it, draw a tangent to the circle using the alternate segment.",
      "ta": "4 செ.மீ ஆரமுள்ள வட்டம் வரைக. வட்டத்தின் மீதுள்ள L என்ற புள்ளி வழியாக மாற்று வட்டத்துண்டு தேற்றத்தைப் பயன்படுத்தி வட்டத்திற்குத் தொடுகோடு வரைக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Draw a circle of radius 4 cm, draw any chord LM from L and pick a third point N on the circle to form inscribed △LMN, then copy ∠MNL at L on the opposite side of chord LM to get tangent TT′.",
        "ta": "விரைவுத் தீர்வு: 4 செ.மீ ஆரமுள்ள வட்டம் வரைந்து, L வழியே நாண் LM வரைந்து வட்டத்தின் மேல் N-ஐக் குறித்து △LMN அமைத்து, ∠TLM = ∠MNL என அமையுமாறு L வழியே தொடுகோடு TT′ வரைக.",
        "eq": "r = 4 cm; construct ∠TLM = ∠MNL ⇒ TT′ is the tangent at L",
        "math": {
          "latex": "r = 4\\text{ cm},\\qquad \\angle TLM = \\angle MNL \\implies TT' \\text{ is the tangent at } L",
          "display": true,
          "fallback": "r = 4 cm; construct ∠TLM = ∠MNL ⇒ TT′ is the tangent at L"
        }
      },
      {
        "en": "Steps 1–3 (Circle and inscribed triangle △LMN): (1) With O as centre, draw a circle of radius 4 cm. (2) Mark a point L on the circle and draw any chord LM through L. (3) Pick a point N distinct from L and M on the circle (with L, M, N in anti-clockwise order) and join LN and NM.",
        "ta": "படிகள் 1–3 (வட்டம் மற்றும் உள்வரைந்த முக்கோணம் △LMN): (1) O-வை மையமாகக் கொண்டு 4 செ.மீ ஆரமுள்ள வட்டம் வரைக. (2) வட்டத்தின் மேல் L-ஐக் குறித்து L வழியே ஏதேனும் ஒரு நாண் LM வரைக. (3) L, M தவிர்த்து வட்டத்தின் மேல் N என்ற புள்ளியை (L, M, N எதிர் கடிகாரத் திசையில்) குறித்து LN, NM-ஐ இணைக்கவும்.",
        "eq": "Chord LM and inscribed point N form ∠MNL in the alternate segment",
        "math": {
          "latex": "\\text{Inscribed angle } \\angle MNL \\text{ subtended by chord } LM",
          "display": true,
          "fallback": "Chord LM and inscribed point N form ∠MNL in the alternate segment"
        }
      },
      {
        "en": "Steps 4–5 (Copying ∠MNL at L): (4) Using a compass, copy the angle ∠MNL at vertex L on the side of chord LM opposite to N: draw an equal-radius arc at N cutting NL and NM, draw the same-radius arc at L cutting LM, transfer the chord width of the arc, and draw line TT′ through L so that ∠TLM = ∠MNL. (5) TT′ is the required tangent at L.",
        "ta": "படிகள் 4–5 (L-இல் ∠MNL கோணத்தைப் பிரதிபலித்தல்): (4) கவராயத்தைப் பயன்படுத்தி நாண் LM-க்கு N-இன் எதிர்ப்புறத்தில் ∠TLM = ∠MNL என அமையுமாறு L வழியே TT′ என்ற நேர்க்கோட்டை வரைக. (5) TT′ என்பது தேவையான தொடுகோடு ஆகும்.",
        "eq": "∠TLM = ∠MNL ⇒ TT′ is the required tangent at L",
        "math": {
          "latex": "\\angle TLM = \\angle MNL \\implies TT' \\text{ is the required tangent at } L",
          "display": true,
          "fallback": "∠TLM = ∠MNL ⇒ TT′ is the required tangent at L"
        }
      },
      {
        "en": "Understand Deeply — Why This Works Even Without Knowing the Centre: The converse of the Alternate Segment Theorem states that if a line through an endpoint L of a chord LM makes an angle equal to the inscribed angle in the alternate segment, that line must be tangent to the circle at L — a technique that works even if the circle's centre O is unknown!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வட்ட மையம் தெரியாவிட்டாலும் தொடுகோடு வரையலாம்: மாற்று வட்டத்துண்டு தேற்றத்தின் மறுதலையின்படி, நாண் LM-இன் முனை L வழியே செல்லும் கோடு மாற்று வட்டத்துண்டின் கோணத்திற்குச் சமமான கோணத்தை உருவாக்கினால் அதுவே தொடுகோடு ஆகும். இதற்கு வட்ட மையம் O தேவையில்லை!",
        "eq": "Converse of Alternate Segment Theorem: ∠TLM = ∠MNL ⇒ TT′ tangent at L",
        "math": {
          "latex": "\\angle TLM = \\angle MNL \\iff TT' \\text{ is tangent to the circle at } L",
          "display": true,
          "fallback": "Converse of Alternate Segment Theorem: ∠TLM = ∠MNL ⇒ TT′ tangent at L"
        }
      }
    ],
    "answer": "TT′ constructed with ∠TLM = ∠MNL is the required tangent at L",
    "answerTa": "∠TLM = ∠MNL என அமையுமாறு L வழியே வரையப்பட்ட TT′ தேவையான தொடுகோடு ஆகும்",
    "answerMath": {
      "latex": "\\angle TLM = \\angle MNL \\implies TT' \\text{ is tangent at } L",
      "display": true,
      "fallback": "TT′ constructed with ∠TLM = ∠MNL is the required tangent at L"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Compass angle-copying construction justified by the converse of the Alternate Segment Theorem."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 194 / PDF p. 200, Tamil printed p. 200 / PDF p. 206.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "circle"
    }
  },
  {
    "id": "c10-4-example-4-31",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.31",
      "ta": "எடுத்துக்காட்டு 4.31"
    },
    "title": {
      "en": "Constructing a Pair of Tangents from an External Point",
      "ta": "வெளிப்புறப் புள்ளியிலிருந்து வட்டத்திற்கு இரு தொடுகோடுகள் வரைதல்"
    },
    "q": {
      "en": "Draw a circle of diameter 6 cm. From a point P which is 8 cm away from its centre, draw the two tangents PA and PB to the circle and measure their lengths.",
      "ta": "6 செ.மீ விட்டமுள்ள வட்டம் வரைந்து, வட்டத்தின் மையத்திலிருந்து 8 செ.மீ தொலைவில் P என்ற புள்ளியைக் குறிக்கவும். அப்புள்ளியிலிருந்து PA மற்றும் PB என்ற இரு தொடுகோடுகள் வரைந்து அவற்றின் நீளங்களை அளவிடுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Halve the diameter to get radius r = 3 cm, draw the circle and segment OP = 8 cm, bisect OP at M, draw the Thales circle centred at M with radius MO to cut the original circle at A and B, join PA and PB, and verify PA = PB = √55 ≈ 7.4 cm.",
        "ta": "விரைவுத் தீர்வு: விட்டம் 6 செ.மீ என்பதால் ஆரம் r = 3 செ.மீ கொண்டு வட்டம் வரைந்து, OP = 8 செ.மீ வரைந்து அதன் நடுப்புள்ளி M-ஐக் மையமாகவும் MO-வை ஆரமாகவும் கொண்டு வட்டம் வரைந்து A, B வெட்டுப்புள்ளிகளை P-உடன் இணைத்து PA = PB ≈ 7.4 செ.மீ எனச் சரிபார்க்கவும்.",
        "eq": "r = 6/2 = 3 cm, OP = 8 cm ⇒ PA = PB = √(8² − 3²) = √55 ≈ 7.4 cm",
        "math": {
          "latex": "r = \\dfrac{6}{2} = 3\\text{ cm},\\quad OP = 8\\text{ cm} \\implies PA = PB = \\sqrt{8^2 - 3^2} = \\sqrt{55} \\approx 7.4\\text{ cm}",
          "display": true,
          "fallback": "r = 6/2 = 3 cm, OP = 8 cm ⇒ PA = PB = √(8² − 3²) = √55 ≈ 7.4 cm"
        }
      },
      {
        "en": "Steps 1–3 (Given circle and midpoint of OP): Given diameter d = 6 cm, radius r = 6/2 = 3 cm. (1) With centre O, draw a circle of radius 3 cm. (2) Draw a line segment OP = 8 cm from O to external point P. (3) Draw the perpendicular bisector of OP to locate its midpoint M.",
        "ta": "படிகள் 1–3 (வட்டம் மற்றும் OP-இன் நடுப்புள்ளி): விட்டம் d = 6 செ.மீ என்பதால் ஆரம் r = 3 செ.மீ. (1) O-வை மையமாகக் கொண்டு 3 செ.மீ ஆரமுள்ள வட்டம் வரைக. (2) OP = 8 செ.மீ கோட்டுத்துண்டு வரைக. (3) OP-க்கு மையக்குத்துக் கோடு வரைந்து அது OP-ஐ வெட்டும் நடுப்புள்ளி M-ஐக் குறிக்கவும்.",
        "eq": "r = 3 cm, OP = 8 cm, OM = MP = 4 cm",
        "math": {
          "latex": "r = 3\\text{ cm},\\qquad OP = 8\\text{ cm},\\qquad OM = MP = 4\\text{ cm}",
          "display": true,
          "fallback": "r = 3 cm, OP = 8 cm, OM = MP = 4 cm"
        }
      },
      {
        "en": "Steps 4–5 (Thales circle and tangents): (4) With M as centre and MO (= 4 cm) as radius, draw a circle intersecting the given circle at A and B. (5) Join PA and PB; these are the two required tangents. Measuring with a ruler gives PA = PB = 7.4 cm.",
        "ta": "படிகள் 4–5 (துணை வட்டம் மற்றும் தொடுகோடுகள்): (4) M-ஐ மையமாகவும் MO (= 4 செ.மீ)-ஐ ஆரமாகவும் கொண்டு வரையும் வட்டம் முந்தைய வட்டத்தை A மற்றும் B-இல் வெட்டும். (5) PA மற்றும் PB-ஐ இணைக்க அவை தேவையான இரு தொடுகோடுகள் ஆகும். அளவிட, PA = PB = 7.4 செ.மீ.",
        "eq": "PA = PB = 7.4 cm (measured)",
        "math": {
          "latex": "PA = PB \\approx 7.4\\text{ cm}",
          "display": true,
          "fallback": "PA = PB = 7.4 cm (measured)"
        }
      },
      {
        "en": "Verification by Pythagoras Theorem: In right △OAP (right-angled at A), compute PA = √(OP² − OA²) to verify the measured length.",
        "ta": "பிதாகரஸ் தேற்றச் சரிபார்ப்பு: செங்கோண △OAP-இல் PA = √(OP² − OA²) எனக் கணக்கிட்டு அளவிட்ட நீளத்தைச் சரிபார்க்கவும்.",
        "eq": "PA² = OP² − OA² = 8² − 3² = 64 − 9 = 55 ⇒ PA = √55 ≈ 7.4 cm",
        "math": {
          "latex": "\\begin{aligned} PA^2 &= OP^2 - OA^2 = 8^2 - 3^2 = 64 - 9 = 55 \\\\ PA &= \\sqrt{55} \\approx 7.416\\text{ cm} \\approx 7.4\\text{ cm} \\end{aligned}",
          "display": true,
          "fallback": "PA² = OP² − OA² = 8² − 3² = 64 − 9 = 55 ⇒ PA = √55 ≈ 7.4 cm"
        }
      },
      {
        "en": "Understand Deeply — Why the Circle on Diameter OP Guarantees Tangency: Because OP is the diameter of the second circle centred at M, the angle in a semicircle theorem gives ∠OAP = 90° and ∠OBP = 90°. Since OA and OB are radii of the original circle perpendicular to PA and PB at A and B, PA and PB are exact tangents!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — அரைவட்டக் கோணத் தேற்றம்: இரண்டாவது வட்டத்தின் விட்டம் OP என்பதால் அரைவட்டத்தில் அமையும் கோணங்கள் ∠OAP = 90° மற்றும் ∠OBP = 90° ஆகும். ஆரங்கள் OA, OB-க்கு செங்குத்தாக உள்ளதால் PA, PB சரியான தொடுகோடுகளாகும்.",
        "eq": "OP is diameter of circle (M, MO) ⇒ ∠OAP = ∠OBP = 90°",
        "math": {
          "latex": "\\angle OAP = \\angle OBP = 90^\\circ \\text{ (angle in a semicircle)}",
          "display": true,
          "fallback": "OP is diameter of circle (M, MO) ⇒ ∠OAP = ∠OBP = 90°"
        }
      }
    ],
    "answer": "Tangents PA and PB constructed; length PA = PB = 7.4 cm (exact: √55 cm)",
    "answerTa": "PA மற்றும் PB தொடுகோடுகள் வரையப்பட்டன; நீளம் PA = PB = 7.4 செ.மீ (சரியான மதிப்பு: √55 செ.மீ)",
    "answerMath": {
      "latex": "PA = PB = \\sqrt{55}\\text{ cm} \\approx 7.4\\text{ cm}",
      "display": true,
      "fallback": "Tangents PA and PB constructed; length PA = PB = 7.4 cm (exact: √55 cm)"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Standard external-point tangent construction using a Thales circle and Pythagoras verification."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 194 / PDF p. 200, Tamil printed p. 201 / PDF p. 207.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "circle"
    }
  },
  {
    "id": "c10-4-example-4-32",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.32",
      "ta": "எடுத்துக்காட்டு 4.32"
    },
    "title": {
      "en": "Proving Medians of a Triangle Are Concurrent Using Ceva's Theorem",
      "ta": "சீவாஸ் தேற்றத்தைப் பயன்படுத்தி முக்கோணத்தின் நடுக்கோடுகள் ஒரு புள்ளி வழிச் செல்லும் என நிரூபித்தல்"
    },
    "q": {
      "en": "Show that in a triangle, the medians are concurrent.",
      "ta": "ஒரு முக்கோணத்தின் நடுக்கோடுகள் ஒரு புள்ளி வழிச் செல்லும் எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Treat the three medians AD, BE, CF as cevians meeting the midpoints D, E, F of BC, CA, AB respectively; each ratio BD/DC, CE/EA, AF/FB equals 1, so their product is 1, proving concurrency by Ceva's Theorem.",
        "ta": "விரைவுத் தீர்வு: BC, CA, AB-இன் நடுப்புள்ளிகள் D, E, F-க்கு வரையப்படும் நடுக்கோடுகள் AD, BE, CF சீவியன்களாகும். BD/DC = CE/EA = AF/FB = 1 என்பதால் அவற்றின் பெருக்கற்பலன் 1 ஆகி சீவாஸ் தேற்றப்படி நடுக்கோடுகள் ஒரு புள்ளி வழிச் செல்லும்.",
        "eq": "(BD/DC) × (CE/EA) × (AF/FB) = 1 × 1 × 1 = 1",
        "math": {
          "latex": "\\dfrac{BD}{DC} \\times \\dfrac{CE}{EA} \\times \\dfrac{AF}{FB} = 1 \\times 1 \\times 1 = 1",
          "display": true,
          "fallback": "(BD/DC) × (CE/EA) × (AF/FB) = 1 × 1 × 1 = 1"
        }
      },
      {
        "en": "In △ABC, let D, E, F be the midpoints of sides BC, CA, and AB respectively. Then the medians AD, BE, and CF are cevians from vertices A, B, and C.",
        "ta": "△ABC-இல் பக்கங்கள் BC, CA, AB-இன் நடுப்புள்ளிகள் முறையே D, E, F என்க. ஒவ்வொரு உச்சியையும் எதிர்ப்பக்க நடுப்புள்ளியுடன் இணைக்கும் நடுக்கோடுகள் AD, BE, CF ஆகியவை சீவியன்கள் ஆகும்.",
        "eq": "BD = DC, CE = EA, AF = FB",
        "math": {
          "latex": "BD = DC,\\qquad CE = EA,\\qquad AF = FB",
          "display": true,
          "fallback": "BD = DC, CE = EA, AF = FB"
        }
      },
      {
        "en": "Write each midpoint equality as a unit ratio.",
        "ta": "ஒவ்வொரு நடுப்புள்ளிச் சமன்பாட்டையும் 1-க்குச் சமமான விகிதமாக எழுதுக.",
        "eq": "BD/DC = 1 ...(1); CE/EA = 1 ...(2); AF/FB = 1 ...(3)",
        "math": {
          "latex": "\\dfrac{BD}{DC} = 1 \\text{ --- (1)}, \\qquad \\dfrac{CE}{EA} = 1 \\text{ --- (2)}, \\qquad \\dfrac{AF}{FB} = 1 \\text{ --- (3)}",
          "display": true,
          "fallback": "BD/DC = 1 ...(1); CE/EA = 1 ...(2); AF/FB = 1 ...(3)"
        }
      },
      {
        "en": "Multiply equations (1), (2), and (3). Since the product equals 1, Ceva's Theorem is satisfied, so the three medians AD, BE, and CF are concurrent (their point of concurrence is the centroid).",
        "ta": "சமன்பாடுகள் (1), (2), (3)-ஐப் பெருக்கினால் பெருக்கற்பலன் 1 கிடைக்கிறது. எனவே சீவாஸ் தேற்றம் நிறைவு பெறுகிறது; ஆகவே முக்கோணத்தின் நடுக்கோடுகள் ஒரு புள்ளி வழிச் செல்லும் (அப்புள்ளி நடுக்கோட்டு மையம் ஆகும்).",
        "eq": "(BD/DC) × (CE/EA) × (AF/FB) = 1 × 1 × 1 = 1 ⇒ medians are concurrent",
        "math": {
          "latex": "\\dfrac{BD}{DC} \\times \\dfrac{CE}{EA} \\times \\dfrac{AF}{FB} = 1 \\times 1 \\times 1 = 1 \\implies \\text{medians are concurrent}",
          "display": true,
          "fallback": "(BD/DC) × (CE/EA) × (AF/FB) = 1 × 1 × 1 = 1 ⇒ medians are concurrent"
        }
      },
      {
        "en": "Understand Deeply — Cycling Around the Triangle Consistently: In Ceva's product, always walk around the triangle in one continuous direction (B → D → C → E → A → F → B) so every segment appears once as numerator and once as denominator in cyclic order. Here all three ratios are 1 regardless of the triangle's shape, proving every triangle has a centroid!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரே சுழற்சி வரிசையில் விகிதங்களை எழுதுதல்: சீவாஸ் தேற்றத்தில் B → D → C → E → A → F → B என ஒரே திசையில் சுற்றி விகிதங்களை எழுத வேண்டும். முக்கோணத்தின் வடிவம் எதுவாக இருந்தாலும் மூன்று விகிதங்களும் 1 என்பதால் எல்லா முக்கோணங்களிலும் நடுக்கோட்டு மையம் அமையும்.",
        "eq": "Cyclic walk B → D → C → E → A → F → B gives product 1 for every △ABC",
        "math": {
          "latex": "\\left(\\dfrac{BD}{DC}\\right)\\left(\\dfrac{CE}{EA}\\right)\\left(\\dfrac{AF}{FB}\\right) = 1",
          "display": true,
          "fallback": "Cyclic walk B → D → C → E → A → F → B gives product 1 for every △ABC"
        }
      }
    ],
    "answer": "The medians of a triangle are concurrent (proved by Ceva's Theorem)",
    "answerTa": "முக்கோணத்தின் நடுக்கோடுகள் ஒரு புள்ளி வழிச் செல்லும் (சீவாஸ் தேற்றத்தால் நிரூபிக்கப்பட்டது)",
    "answerMath": {
      "latex": "\\dfrac{BD}{DC} \\cdot \\dfrac{CE}{EA} \\cdot \\dfrac{AF}{FB} = 1 \\implies \\text{concurrent}",
      "display": true,
      "fallback": "The medians of a triangle are concurrent (proved by Ceva's Theorem)"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct application of Ceva's Theorem to midpoint ratios."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 196 / PDF p. 202, Tamil printed p. 203 / PDF p. 209.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-33",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.33",
      "ta": "எடுத்துக்காட்டு 4.33"
    },
    "title": {
      "en": "Finding Side Segments Using Ceva's Theorem",
      "ta": "சீவாஸ் தேற்றத்தைப் பயன்படுத்தி பக்கப் பிரிவுகளைக் காணுதல்"
    },
    "q": {
      "en": "In △ABC, points D, E, F lie on BC, CA, AB respectively such that the cevians AD, BE, CF are concurrent. Suppose AB, AC, and BC have lengths 13, 14, and 15 respectively. If AF/FB = 2/5 and CE/EA = 5/8, find BD and DC.",
      "ta": "△ABC-இல் D, E, F ஆகிய புள்ளிகள் முறையே BC, CA, AB மீது உள்ளன (AD, BE, CF ஒரு புள்ளி வழிச் செல்கின்றன). AB, AC மற்றும் BC ஆகியவற்றின் நீளங்கள் முறையே 13, 14 மற்றும் 15 ஆகும். AF/FB = 2/5 மற்றும் CE/EA = 5/8 எனில், BD மற்றும் DC காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Substitute AF/FB = 2/5 and CE/EA = 5/8 into Ceva's Theorem (BD/DC)(CE/EA)(AF/FB) = 1 to get BD/DC = 4, then combine with BD + DC = BC = 15 to find BD and DC.",
        "ta": "விரைவுத் தீர்வு: சீவாஸ் தேற்றம் (BD/DC)(CE/EA)(AF/FB) = 1-இல் AF/FB = 2/5 மற்றும் CE/EA = 5/8 எனப் பிரதியிட்டு BD/DC = 4 எனப் பெற்று, BD + DC = 15-உடன் தீர்த்து BD, DC-ஐக் காண்க.",
        "eq": "(x/y) × (5/8) × (2/5) = 1 ⇒ x = 4y; x + y = 15",
        "math": {
          "latex": "\\dfrac{x}{y} \\times \\dfrac{5}{8} \\times \\dfrac{2}{5} = 1 \\implies x = 4y,\\qquad x + y = 15",
          "display": true,
          "fallback": "(x/y) × (5/8) × (2/5) = 1 ⇒ x = 4y; x + y = 15"
        }
      },
      {
        "en": "Let BD = x and DC = y. By Ceva's Theorem for concurrent cevians AD, BE, CF:",
        "ta": "BD = x மற்றும் DC = y என்க. சீவாஸ் தேற்றத்தின்படி:",
        "eq": "(BD/DC) × (CE/EA) × (AF/FB) = 1  ...(1)",
        "math": {
          "latex": "\\dfrac{BD}{DC} \\times \\dfrac{CE}{EA} \\times \\dfrac{AF}{FB} = 1 \\quad \\text{--- (1)}",
          "display": true,
          "fallback": "(BD/DC) × (CE/EA) × (AF/FB) = 1  ...(1)"
        }
      },
      {
        "en": "Substitute CE/EA = 5/8 and AF/FB = 2/5 into (1) and simplify to find the relation between x and y.",
        "ta": "CE/EA = 5/8 மற்றும் AF/FB = 2/5 ஆகியவற்றை (1)-இல் பிரதியிட்டுச் சுருக்கி x, y தொடர்பைப் பெறுக.",
        "eq": "(x/y) × (5/8) × (2/5) = 1 ⇒ (x/y) × (1/4) = 1 ⇒ x = 4y  ...(2)",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{x}{y} \\times \\dfrac{5}{8} \\times \\dfrac{2}{5} &= 1 \\\\ \\dfrac{x}{y} \\times \\dfrac{10}{40} &= 1 \\implies \\dfrac{x}{y} \\times \\dfrac{1}{4} = 1 \\\\ x &= 4y \\quad \\text{--- (2)} \\end{aligned}",
          "display": true,
          "fallback": "(x/y) × (5/8) × (2/5) = 1 ⇒ (x/y) × (1/4) = 1 ⇒ x = 4y  ...(2)"
        }
      },
      {
        "en": "Since BC = BD + DC = 15, we have x + y = 15 ...(3). Substitute x = 4y into (3) to solve for y and x.",
        "ta": "BC = BD + DC = 15 என்பதால் x + y = 15 ...(3) ஆகும். இதில் x = 4y எனப் பிரதியிட்டு y மற்றும் x-ஐக் காண்க.",
        "eq": "4y + y = 15 ⇒ 5y = 15 ⇒ y = 3; x = 15 − 3 = 12 ⇒ BD = 12, DC = 3",
        "math": {
          "latex": "\\begin{aligned} x + y &= 15 \\quad \\text{--- (3)} \\\\ 4y + y &= 15 \\implies 5y = 15 \\implies y = 3 \\\\ x &= 15 - 3 = 12 \\\\ \\therefore\\; BD &= 12, \\qquad DC = 3 \\end{aligned}",
          "display": true,
          "fallback": "4y + y = 15 ⇒ 5y = 15 ⇒ y = 3; x = 15 − 3 = 12 ⇒ BD = 12, DC = 3"
        }
      },
      {
        "en": "Understand Deeply — Extra Information & Ratio Check: Notice that AB = 13 and AC = 14 are not needed because the ratios AF/FB and CE/EA are already given directly! Always verify your answer in Ceva's product: (12/3) × (5/8) × (2/5) = 4 × (1/4) = 1.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கூடுதல் தரவும் சரிபார்ப்பும்: AF/FB மற்றும் CE/EA விகிதங்கள் நேரடியாகக் கொடுக்கப்பட்டுள்ளதால் AB = 13, AC = 14 தேவைப்படவில்லை. சரிபார்ப்பு: (12/3) × (5/8) × (2/5) = 4 × (1/4) = 1.",
        "eq": "(12/3) × (5/8) × (2/5) = 4 × (1/4) = 1",
        "math": {
          "latex": "\\dfrac{12}{3} \\times \\dfrac{5}{8} \\times \\dfrac{2}{5} = 4 \\times \\dfrac{1}{4} = 1",
          "display": true,
          "fallback": "(12/3) × (5/8) × (2/5) = 4 × (1/4) = 1"
        }
      }
    ],
    "answer": "BD = 12, DC = 3",
    "answerTa": "BD = 12, DC = 3",
    "answerMath": {
      "latex": "BD = 12,\\qquad DC = 3",
      "display": true,
      "fallback": "BD = 12, DC = 3"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Application of Ceva's Theorem coupled with a linear sum constraint."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 197 / PDF p. 203, Tamil printed p. 203 / PDF p. 209.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-4-example-4-34",
    "classNum": 10,
    "chapter": "4",
    "exercise": "4.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Geometry",
      "ta": "வடிவியல்"
    },
    "label": {
      "en": "Example 4.34",
      "ta": "எடுத்துக்காட்டு 4.34"
    },
    "title": {
      "en": "Testing Collinearity of Three Trees Using Menelaus's Theorem",
      "ta": "மெனிலாஸ் தேற்றத்தைப் பயன்படுத்தி மூன்று மரங்கள் ஒரே நேர்க்கோட்டில் அமையுமா எனச் சோதித்தல்"
    },
    "q": {
      "en": "In a garden containing several trees, three particular trees P, Q, R are located in the following way: BP = 2 m, CQ = 3 m, RA = 10 m, PC = 6 m, QA = 5 m, RB = 2 m, where A, B, C are points such that P lies on BC, Q lies on AC, and R lies on AB (or its extension). Check whether the trees P, Q, R lie on the same straight line.",
      "ta": "பல மரங்களைக் கொண்ட ஒரு தோட்டத்தில் P, Q, R என்ற மூன்று மரங்கள் பின்வருமாறு அமைந்துள்ளன. ABC என்ற முக்கோணத்தில் BC-இன் மீது P-யும், AC-இன் மீது Q-வும், AB-இன் மீது R-உம் புள்ளிகளாக உள்ளன. மேலும் BP = 2 மீ, CQ = 3 மீ, RA = 10 மீ, PC = 6 மீ, QA = 5 மீ, RB = 2 மீ ஆகும். மரங்கள் P, Q, R ஒரே நேர்க்கோட்டில் அமையுமா எனச் சோதிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply Menelaus's Theorem by computing the product (BP/PC) × (CQ/QA) × (RA/RB) from the given lengths; if the product equals 1, the three trees P, Q, R are collinear.",
        "ta": "விரைவுத் தீர்வு: மெனிலாஸ் தேற்றத்தின்படி (BP/PC) × (CQ/QA) × (RA/RB) என்ற பெருக்கற்பலனைக் கணக்கிடுக; மதிப்பு 1 எனில் P, Q, R ஆகிய மூன்று மரங்களும் ஒரே நேர்க்கோட்டில் அமையும்.",
        "eq": "Check if (BP/PC) × (CQ/QA) × (RA/RB) = 1",
        "math": {
          "latex": "\\text{Check } \\dfrac{BP}{PC} \\times \\dfrac{CQ}{QA} \\times \\dfrac{RA}{RB} = 1",
          "display": true,
          "fallback": "Check if (BP/PC) × (CQ/QA) × (RA/RB) = 1"
        }
      },
      {
        "en": "State Menelaus's collinearity condition and list the six given lengths.",
        "ta": "மெனிலாஸ் தேற்ற நிபந்தனையையும் கொடுக்கப்பட்ட ஆறு நீளங்களையும் எழுதுக.",
        "eq": "BP = 2 m, PC = 6 m, CQ = 3 m, QA = 5 m, RA = 10 m, RB = 2 m",
        "math": {
          "latex": "\\begin{aligned} BP &= 2\\text{ m},\\quad PC = 6\\text{ m},\\quad CQ = 3\\text{ m} \\\\ QA &= 5\\text{ m},\\quad RA = 10\\text{ m},\\quad RB = 2\\text{ m} \\end{aligned}",
          "display": true,
          "fallback": "BP = 2 m, PC = 6 m, CQ = 3 m, QA = 5 m, RA = 10 m, RB = 2 m"
        }
      },
      {
        "en": "Substitute the values into the Menelaus product and simplify.",
        "ta": "மதிப்புகளை மெனிலாஸ் பெருக்கற்பலனில் பிரதியிட்டுச் சுருக்குக.",
        "eq": "(BP/PC) × (CQ/QA) × (RA/RB) = (2/6) × (3/5) × (10/2) = 60/60 = 1",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{BP}{PC} \\times \\dfrac{CQ}{QA} \\times \\dfrac{RA}{RB} &= \\dfrac{2}{6} \\times \\dfrac{3}{5} \\times \\dfrac{10}{2} \\\\ &= \\dfrac{60}{60} = 1 \\end{aligned}",
          "display": true,
          "fallback": "(BP/PC) × (CQ/QA) × (RA/RB) = (2/6) × (3/5) × (10/2) = 60/60 = 1"
        }
      },
      {
        "en": "Since the product equals 1, by Menelaus's Theorem the three trees P, Q, and R lie on the same straight line (are collinear).",
        "ta": "பெருக்கற்பலனின் மதிப்பு 1 என அமைந்ததால், மெனிலாஸ் தேற்றத்தின்படி P, Q, R ஆகிய மூன்று மரங்களும் ஒரே நேர்க்கோட்டின் மீது அமைந்துள்ளன.",
        "eq": "Product = 1 ⇒ P, Q, R are collinear",
        "math": {
          "latex": "\\dfrac{BP}{PC} \\times \\dfrac{CQ}{QA} \\times \\dfrac{RA}{RB} = 1 \\implies P, Q, R \\text{ are collinear}",
          "display": true,
          "fallback": "Product = 1 ⇒ P, Q, R are collinear"
        }
      },
      {
        "en": "Understand Deeply — Directed vs. Unsigned Segments in Menelaus's Theorem: In directed-segment form, Menelaus's product is −1 because a line cutting two interior sides of △ABC must meet the third side externally (here R lies on AB produced, with RA = 10 m and RB = 2 m, so AR is reversed to RA). Reversing one directed ratio flips −1 to +1, giving the unsigned form (BP/PC)(CQ/QA)(RA/RB) = 1 used in the textbook.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — திசையுள்ள மற்றும் திசையற்ற கோட்டுத்துண்டுகள்: திசையுள்ள வடிவில் மெனிலாஸ் பெருக்கற்பலன் −1 ஆகும்; ஏனெனில் முக்கோணத்தின் இரு பக்கங்களை உட்புறமாக வெட்டும் கோடு மூன்றாவது பக்கத்தை (இங்கு AB-இன் நீட்டிப்பில் R) வெளிப்புறமாக வெட்டும். AR-ஐ RA என மாற்றி எழுதுவதால் பாடநூலில் உள்ளபடி பெருக்கற்பலன் +1 ஆகிறது.",
        "eq": "Reversing AR to RA flips directed product −1 to unsigned product +1",
        "math": {
          "latex": "\\dfrac{BP}{PC} \\times \\dfrac{CQ}{QA} \\times \\dfrac{AR}{RB} = -1 \\iff \\dfrac{BP}{PC} \\times \\dfrac{CQ}{QA} \\times \\dfrac{RA}{RB} = 1",
          "display": true,
          "fallback": "Reversing AR to RA flips directed product −1 to unsigned product +1"
        }
      }
    ],
    "answer": "Yes, the trees P, Q, R lie on the same straight line",
    "answerTa": "ஆம், மரங்கள் P, Q, R ஒரே நேர்க்கோட்டின் மீது அமைந்துள்ளன",
    "answerMath": {
      "latex": "\\dfrac{BP}{PC} \\cdot \\dfrac{CQ}{QA} \\cdot \\dfrac{RA}{RB} = 1 \\implies \\text{collinear}",
      "display": true,
      "fallback": "Yes, the trees P, Q, R lie on the same straight line"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct numerical substitution into Menelaus's Theorem to test collinearity."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 197 / PDF p. 203, Tamil printed p. 204 / PDF p. 210.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  }
];

  const existingIds = new Set((grade.items || []).map(x => x.id));
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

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
