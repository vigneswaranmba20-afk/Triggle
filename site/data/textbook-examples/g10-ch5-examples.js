/* Class 10 · Chapter 5 · Coordinate Geometry: TN SCERT 2025 Worked Examples 5.1–5.37.
 * Bilingual (English + Tamil) with authored ChatGPT-style KaTeX math notation,
 * Quick Solution Plan, Understand Deeply checks, and independent difficulty metadata.
 */
(() => {
  'use strict';
  const grade = window.TRIGGLE_CLASSES?.[10];
  const chapter = window.TRIGGLE_CURRICULUM?.grades
    ?.find((g) => g.grade === 10)
    ?.chapters?.find((c) => String(c.number) === '5');
  if (!grade || !Array.isArray(grade.items)) return;

  const items = [
  {
    "id": "c10-5-example-5-1",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.1",
      "ta": "எடுத்துக்காட்டு 5.1"
    },
    "title": {
      "en": "Area of a triangle from three vertices",
      "ta": "மூன்று முனைப் புள்ளிகள் கொண்ட முக்கோணத்தின் பரப்பு"
    },
    "q": {
      "en": "Find the area of the triangle whose vertices are (-3, 5), (5, 6) and (5, -2).",
      "ta": "(-3, 5), (5, 6) மற்றும் (5, -2) ஆகியவற்றை முனைப் புள்ளிகளாகக் கொண்ட முக்கோணத்தின் பரப்பைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Order the three vertices counter-clockwise as A(x1, y1), B(x2, y2), C(x3, y3) and apply the determinant (shoelace) triangle area formula.",
        "ta": "விரைவுத் தீர்வு: மூன்று முனைப் புள்ளிகளையும் கடிகார எதிர் திசையில் A(x1, y1), B(x2, y2), C(x3, y3) என வரிசைப்படுத்தி, முக்கோணப் பரப்பு சூத்திரத்தைப் பயன்படுத்துக.",
        "eq": "Area = (1/2)[(x1*y2 + x2*y3 + x3*y1) - (x2*y1 + x3*y2 + x1*y3)]",
        "math": {
          "latex": "\\text{Area of } \\triangle ABC = \\dfrac{1}{2}\\Big[(x_1 y_2 + x_2 y_3 + x_3 y_1) - (x_2 y_1 + x_3 y_2 + x_1 y_3)\\Big]",
          "display": true,
          "fallback": "Area = (1/2)[(x1*y2 + x2*y3 + x3*y1) - (x2*y1 + x3*y2 + x1*y3)]"
        }
      },
      {
        "en": "Plot the points mentally and arrange them in counter-clockwise order: A(-3, 5), B(5, -2), and C(5, 6).",
        "ta": "புள்ளிகளைக் கடிகார எதிர் திசையில் வரிசைப்படுத்துக: A(-3, 5), B(5, -2) மற்றும் C(5, 6).",
        "eq": "A(-3, 5), B(5, -2), C(5, 6)",
        "math": {
          "latex": "(x_1, y_1) = (-3, 5), \\quad (x_2, y_2) = (5, -2), \\quad (x_3, y_3) = (5, 6)",
          "display": true,
          "fallback": "A(-3, 5), B(5, -2), C(5, 6)"
        }
      },
      {
        "en": "Substitute the coordinates into the area formula and evaluate both diagonal product sums.",
        "ta": "ஆயத்தொலைகளை முக்கோணப் பரப்பு சூத்திரத்தில் பிரதியிட்டு இரு கூடுதல்களையும் கணக்கிடுக.",
        "eq": "Area = (1/2)[(6 + 30 + 25) - (25 - 10 - 18)] = (1/2)[61 - (-3)] = (1/2)(64) = 32 sq. units",
        "math": {
          "latex": "\\begin{aligned} \\text{Area} &= \\dfrac{1}{2}\\Big[\\big((-3)(-2) + (5)(6) + (5)(5)\\big) - \\big((5)(5) + (5)(-2) + (-3)(6)\\big)\\Big] \\\\ &= \\dfrac{1}{2}\\big[(6 + 30 + 25) - (25 - 10 - 18)\\big] \\\\ &= \\dfrac{1}{2}\\big[61 - (-3)\\big] = \\dfrac{1}{2}(64) = 32\\text{ sq. units} \\end{aligned}",
          "display": true,
          "fallback": "Area = (1/2)[(6 + 30 + 25) - (25 - 10 - 18)] = (1/2)[61 - (-3)] = (1/2)(64) = 32 sq. units"
        }
      },
      {
        "en": "Understand Deeply — Vertical base geometry check: Notice B(5, -2) and C(5, 6) share x = 5, forming a vertical base of length 6 - (-2) = 8, while the horizontal height from A(-3, 5) to x = 5 is 5 - (-3) = 8; thus (1/2) * 8 * 8 = 32 confirms our answer.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — செங்குத்து அடிப்பக்க சரிபார்ப்பு: B(5, -2) மற்றும் C(5, 6) ஆகிய இரண்டும் x = 5 கோட்டில் உள்ளதால் அடிப்பக்கம் 6 - (-2) = 8; A(-3, 5) இலிருந்து x = 5 கோட்டிற்கான செங்குத்து உயரம் 5 - (-3) = 8; எனவே (1/2) × 8 × 8 = 32 என விடை உறுதியாகிறது.",
        "eq": "Check: (1/2) * base * height = (1/2) * 8 * 8 = 32",
        "math": {
          "latex": "\\text{Check: } \\dfrac{1}{2} \\times \\text{base} \\times \\text{height} = \\dfrac{1}{2} \\times \\big(6 - (-2)\\big) \\times \\big(5 - (-3)\\big) = \\dfrac{1}{2} \\times 8 \\times 8 = 32",
          "display": true,
          "fallback": "Check: (1/2) * base * height = (1/2) * 8 * 8 = 32"
        }
      }
    ],
    "answer": "32 sq. units",
    "answerTa": "32 சதுர அலகுகள்",
    "answerMath": {
      "latex": "32\\text{ sq. units}",
      "display": true,
      "fallback": "32 sq. units"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct substitution of three integer vertices into the shoelace triangle area formula."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 208 / PDF p. 214, Tamil printed p. 214 / PDF p. 220.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-2",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.2",
      "ta": "எடுத்துக்காட்டு 5.2"
    },
    "title": {
      "en": "Showing three points are collinear using area",
      "ta": "பரப்பு மூலம் மூன்று புள்ளிகள் ஒரு கோடமைந்தவை எனக் காட்டுதல்"
    },
    "q": {
      "en": "Show that the points P(-1.5, 3), Q(6, -2), R(-3, 4) are collinear.",
      "ta": "P(-1.5, 3), Q(6, -2), R(-3, 4) ஆகிய புள்ளிகள் ஒரு கோடமைந்தவை எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Three points are collinear if and only if the area of the triangle formed by them equals 0.",
        "ta": "விரைவுத் தீர்வு: மூன்று புள்ளிகள் அமைக்கும் முக்கோணத்தின் பரப்பு 0 ஆக இருந்தால் மட்டுமே அவை ஒரு கோடமைந்த புள்ளிகள் ஆகும்.",
        "eq": "Collinear <=> Area(triangle PQR) = 0",
        "math": {
          "latex": "P, Q, R \\text{ are collinear} \\iff \\text{Area of } \\triangle PQR = 0",
          "display": true,
          "fallback": "Collinear <=> Area(triangle PQR) = 0"
        }
      },
      {
        "en": "Label the coordinates P(-1.5, 3), Q(6, -2), and R(-3, 4) and substitute them into the triangle area formula.",
        "ta": "P(-1.5, 3), Q(6, -2), R(-3, 4) ஆகிய புள்ளிகளின் ஆயத்தொலைகளை முக்கோணப் பரப்பு சூத்திரத்தில் பிரதியிடுக.",
        "eq": "Area = (1/2)[((-1.5)(-2) + 6(4) + (-3)(3)) - (6(3) + (-3)(-2) + (-1.5)(4))]",
        "math": {
          "latex": "\\begin{aligned} \\text{Area of } \\triangle PQR &= \\dfrac{1}{2}\\Big[\\big((-1.5)(-2) + (6)(4) + (-3)(3)\\big) \\\\ &\\qquad\\quad - \\big((6)(3) + (-3)(-2) + (-1.5)(4)\\big)\\Big] \\end{aligned}",
          "display": true,
          "fallback": "Area = (1/2)[((-1.5)(-2) + 6(4) + (-3)(3)) - (6(3) + (-3)(-2) + (-1.5)(4))]"
        }
      },
      {
        "en": "Simplify both bracketed sums; since their difference is 0, the area vanishes and the points are collinear.",
        "ta": "இரு அடைப்புக்குறிகளின் மதிப்புகளையும் சுருக்குக; அவற்றின் வேறுபாடு 0 என்பதால் பரப்பு 0 ஆகி, புள்ளிகள் ஒரு கோடமைந்தவை என நிரூபணமாகிறது.",
        "eq": "Area = (1/2)[(3 + 24 - 9) - (18 + 6 - 6)] = (1/2)[18 - 18] = 0",
        "math": {
          "latex": "\\begin{aligned} \\text{Area of } \\triangle PQR &= \\dfrac{1}{2}\\big[(3 + 24 - 9) - (18 + 6 - 6)\\big] \\\\ &= \\dfrac{1}{2}(18 - 18) = 0 \\end{aligned}",
          "display": true,
          "fallback": "Area = (1/2)[(3 + 24 - 9) - (18 + 6 - 6)] = (1/2)[18 - 18] = 0"
        }
      },
      {
        "en": "Understand Deeply — Zero area means zero altitude: Because triangle PQR has zero area, no vertex lies off the line joining the other two. Indeed, both segments PQ and QR have slope -2/3, confirming all three lie on the same straight line.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பூஜ்ஜியப் பரப்பின் பொருள்: முக்கோணப் பரப்பு 0 என்பது எந்த ஒரு புள்ளியும் மற்ற இரு புள்ளிகளை இணைக்கும் கோட்டிற்கு வெளியே இல்லை என்பதைக் குறிக்கிறது. PQ மற்றும் QR இரண்டின் சாய்வும் -2/3 ஆகச் சமமாக இருப்பதும் இதை உறுதிப்படுத்துகிறது.",
        "eq": "Slope(PQ) = (-2 - 3)/(6 - (-1.5)) = -5/7.5 = -2/3 = Slope(QR)",
        "math": {
          "latex": "m_{PQ} = \\dfrac{-2 - 3}{6 - (-1.5)} = \\dfrac{-5}{7.5} = -\\dfrac{2}{3}, \\qquad m_{QR} = \\dfrac{4 - (-2)}{-3 - 6} = \\dfrac{6}{-9} = -\\dfrac{2}{3}",
          "display": true,
          "fallback": "Slope(PQ) = (-2 - 3)/(6 - (-1.5)) = -5/7.5 = -2/3 = Slope(QR)"
        }
      }
    ],
    "answer": "Area of triangle PQR = 0; hence P, Q, and R are collinear.",
    "answerTa": "முக்கோணம் PQR-இன் பரப்பு = 0; எனவே P, Q மற்றும் R ஆகியவை ஒரு கோடமைந்த புள்ளிகள் ஆகும்.",
    "answerMath": {
      "latex": "\\text{Area of } \\triangle PQR = 0 \\implies P, Q, R \\text{ are collinear}",
      "display": true,
      "fallback": "Area of triangle PQR = 0; hence P, Q, and R are collinear."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Standard collinearity check by evaluating a zero triangle area with one decimal coordinate."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 208 / PDF p. 214, Tamil printed p. 215 / PDF p. 221.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-3",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.3",
      "ta": "எடுத்துக்காட்டு 5.3"
    },
    "title": {
      "en": "Finding an unknown vertex coordinate from triangle area",
      "ta": "முக்கோணப் பரப்பிலிருந்து தெரியாத ஆயத்தொலையைக் காணுதல்"
    },
    "q": {
      "en": "If the area of the triangle formed by the vertices A(-1, 2), B(k, -2) and C(7, 4) (taken in order) is 22 sq. units, find the value of k.",
      "ta": "A(-1, 2), B(k, -2) மற்றும் C(7, 4) ஆகியவற்றை வரிசையாக முனைப் புள்ளிகளாகக் கொண்ட முக்கோணத்தின் பரப்பு 22 சதுர அலகுகள் எனில், k-இன் மதிப்பைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Substitute the vertices taken in counter-clockwise order into the triangle area formula, equate to 22, and solve the linear equation for k.",
        "ta": "விரைவுத் தீர்வு: வரிசையாகக் கொடுக்கப்பட்ட முனைப் புள்ளிகளை முக்கோணப் பரப்பு சூத்திரத்தில் பிரதியிட்டு 22-க்குச் சமப்படுத்தி k-இன் மதிப்பைக் காண்க.",
        "eq": "(1/2)[(x1*y2 + x2*y3 + x3*y1) - (x2*y1 + x3*y2 + x1*y3)] = 22",
        "math": {
          "latex": "\\dfrac{1}{2}\\Big[(x_1 y_2 + x_2 y_3 + x_3 y_1) - (x_2 y_1 + x_3 y_2 + x_1 y_3)\\Big] = 22",
          "display": true,
          "fallback": "(1/2)[(x1*y2 + x2*y3 + x3*y1) - (x2*y1 + x3*y2 + x1*y3)] = 22"
        }
      },
      {
        "en": "Plug in A(-1, 2), B(k, -2), and C(7, 4) and expand both sums carefully.",
        "ta": "A(-1, 2), B(k, -2), C(7, 4) ஆகியவற்றைப் பிரதியிட்டு இரு கோவைகளையும் விரிவுபடுத்துக.",
        "eq": "(1/2)[(2 + 4k + 14) - (2k - 14 - 4)] = 22",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{1}{2}\\Big[\\big((-1)(-2) + (k)(4) + (7)(2)\\big) - \\big((k)(2) + (7)(-2) + (-1)(4)\\big)\\Big] &= 22 \\\\ \\dfrac{1}{2}\\big[(2 + 4k + 14) - (2k - 14 - 4)\\big] &= 22 \\end{aligned}",
          "display": true,
          "fallback": "(1/2)[(2 + 4k + 14) - (2k - 14 - 4)] = 22"
        }
      },
      {
        "en": "Simplify inside the brackets, multiply both sides by 2, and solve for k.",
        "ta": "அடைப்புக்குறிக்குள் உள்ள உறுப்புகளைச் சுருக்கி, இருபுறமும் 2-ஆல் பெருக்கி k-க்குத் தீர்வு காண்க.",
        "eq": "(1/2)(2k + 34) = 22 => 2k + 34 = 44 => 2k = 10 => k = 5",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{1}{2}\\big[(4k + 16) - (2k - 18)\\big] &= 22 \\\\ 2k + 34 &= 44 \\\\ 2k &= 10 \\implies k = 5 \\end{aligned}",
          "display": true,
          "fallback": "(1/2)(2k + 34) = 22 => 2k + 34 = 44 => 2k = 10 => k = 5"
        }
      },
      {
        "en": "Understand Deeply — Why 'taken in order' gives a unique k: Saying the vertices are taken in counter-clockwise order fixes the sign of the determinant as +22 (giving k = 5). Without fixed orientation, the signed area could also be -22, which would place B on the opposite side of line AC.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — 'வரிசையாக' என்பதன் முக்கியத்துவம்: முனைகள் கடிகார எதிர் திசையில் வரிசையாக எடுக்கப்பட்டுள்ளதால் பரப்பின் குறி +22 என உறுதியாகிறது (k = 5). வரிசை குறிப்பிடப்படாவிட்டால் -22 என்ற சாத்தியமும் ஏற்பட்டு B புள்ளி AC கோட்டின் மறுபுறம் அமைய வாய்ப்புண்டு.",
        "eq": "Check at k = 5: (1/2)(2(5) + 34) = 44/2 = 22",
        "math": {
          "latex": "\\text{Check at } k = 5: \\quad \\dfrac{1}{2}\\big(2(5) + 34\\big) = \\dfrac{44}{2} = 22",
          "display": true,
          "fallback": "Check at k = 5: (1/2)(2(5) + 34) = 44/2 = 22"
        }
      }
    ],
    "answer": "k = 5",
    "answerTa": "k = 5",
    "answerMath": {
      "latex": "k = 5",
      "display": true,
      "fallback": "k = 5"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Sets up and solves a single linear equation from the triangle area formula."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 208 / PDF p. 214, Tamil printed p. 215 / PDF p. 221.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-4",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.4",
      "ta": "எடுத்துக்காட்டு 5.4"
    },
    "title": {
      "en": "Finding two unknowns from collinearity and a linear relation",
      "ta": "ஒரு கோடமைவு மற்றும் நேரியல் சமன்பாட்டிலிருந்து b, c காணுதல்"
    },
    "q": {
      "en": "If the points P(-1, -4), Q(b, c) and R(5, -1) are collinear and if 2b + c = 4, then find the values of b and c.",
      "ta": "P(-1, -4), Q(b, c) மற்றும் R(5, -1) ஆகிய புள்ளிகள் ஒரு கோடமைந்தவை மற்றும் 2b + c = 4 எனில், b மற்றும் c-இன் மதிப்புகளைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Set the area of triangle PQR equal to 0 to obtain a linear equation in b and c, then solve it simultaneously with 2b + c = 4.",
        "ta": "விரைவுத் தீர்வு: முக்கோணம் PQR-இன் பரப்பை 0-க்குச் சமப்படுத்தி b, c-இல் ஒரு நேரியல் சமன்பாட்டைப் பெற்று, அதனை 2b + c = 4 உடன் சேர்த்துத் தீர்க்கவும்.",
        "eq": "Area(triangle PQR) = 0 and 2b + c = 4",
        "math": {
          "latex": "\\text{Area of } \\triangle PQR = 0 \\quad \\text{and} \\quad 2b + c = 4",
          "display": true,
          "fallback": "Area(triangle PQR) = 0 and 2b + c = 4"
        }
      },
      {
        "en": "Substitute P(-1, -4), Q(b, c), and R(5, -1) into the zero-area condition and simplify to obtain equation (1).",
        "ta": "P(-1, -4), Q(b, c), R(5, -1) ஆகியவற்றை பூஜ்ஜியப் பரப்பு நிபந்தனையில் பிரதியிட்டு சமன்பாடு (1)-ஐப் பெறுக.",
        "eq": "(1/2)[(-c - b - 20) - (-4b + 5c + 1)] = 0 => 3b - 6c - 21 = 0 => b - 2c = 7",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{1}{2}\\Big[\\big((-1)(c) + (b)(-1) + (5)(-4)\\big) - \\big((b)(-4) + (5)(c) + (-1)(-1)\\big)\\Big] &= 0 \\\\ (-c - b - 20) - (-4b + 5c + 1) &= 0 \\\\ 3b - 6c - 21 &= 0 \\\\ b - 2c &= 7 \\qquad \\text{--- (1)} \\end{aligned}",
          "display": true,
          "fallback": "(1/2)[(-c - b - 20) - (-4b + 5c + 1)] = 0 => 3b - 6c - 21 = 0 => b - 2c = 7"
        }
      },
      {
        "en": "Solve equation (1) b - 2c = 7 together with equation (2) 2b + c = 4 by elimination.",
        "ta": "சமன்பாடு (1) b - 2c = 7 மற்றும் சமன்பாடு (2) 2b + c = 4 ஆகியவற்றை நீக்கல் முறையில் தீர்க்கவும்.",
        "eq": "(1) + 2*(2): (b - 2c) + (4b + 2c) = 7 + 8 => 5b = 15 => b = 3; then c = 4 - 2(3) = -2",
        "math": {
          "latex": "\\begin{aligned} (1) + 2 \\times (2): \\quad (b - 2c) + (4b + 2c) &= 7 + 8 \\\\ 5b &= 15 \\implies b = 3 \\\\ \\text{From (2):} \\quad 2(3) + c = 4 &\\implies c = -2 \\end{aligned}",
          "display": true,
          "fallback": "(1) + 2*(2): (b - 2c) + (4b + 2c) = 7 + 8 => 5b = 15 => b = 3; then c = 4 - 2(3) = -2"
        }
      },
      {
        "en": "Understand Deeply — Geometric meaning of solving the system: Collinearity constrains Q(b, c) to lie on the line PR (whose equation is x - 2y = 7), while 2b + c = 4 places Q on a second line. Their unique intersection (3, -2) satisfies both conditions.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வடிவியல் பொருள்: ஒரு கோடமைவு நிபந்தனை Q(b, c) புள்ளியை PR கோட்டின் (x - 2y = 7) மீது கட்டுப்படுத்துகிறது; 2b + c = 4 என்பது இரண்டாவது கோட்டைத் தருகிறது. இரு கோடுகளின் வெட்டுப்புள்ளி (3, -2) மட்டுமே இரு நிபந்தனைகளையும் நிறைவு செய்கிறது.",
        "eq": "Check: 2(3) + (-2) = 4 and slope(PQ) = (-2 - (-4))/(3 - (-1)) = 2/4 = 1/2 = slope(PR)",
        "math": {
          "latex": "\\text{Check: } m_{PQ} = \\dfrac{-2 - (-4)}{3 - (-1)} = \\dfrac{2}{4} = \\dfrac{1}{2}, \\quad m_{PR} = \\dfrac{-1 - (-4)}{5 - (-1)} = \\dfrac{3}{6} = \\dfrac{1}{2}",
          "display": true,
          "fallback": "Check: 2(3) + (-2) = 4 and slope(PQ) = (-2 - (-4))/(3 - (-1)) = 2/4 = 1/2 = slope(PR)"
        }
      }
    ],
    "answer": "b = 3, c = -2",
    "answerTa": "b = 3, c = -2",
    "answerMath": {
      "latex": "b = 3, \\quad c = -2",
      "display": true,
      "fallback": "b = 3, c = -2"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Combines the collinearity area condition with solving a 2x2 linear system."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 209 / PDF p. 215, Tamil printed p. 215 / PDF p. 221.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-5",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.5",
      "ta": "எடுத்துக்காட்டு 5.5"
    },
    "title": {
      "en": "Floor area covered by identical triangular tiles",
      "ta": "ஒரே மாதிரியான முக்கோண ஓடுகளால் மூடப்பட்ட தளத்தின் பரப்பு"
    },
    "q": {
      "en": "The floor of a hall is covered with identical tiles which are in the shapes of triangles. One such triangle has the vertices at (-3, 2), (-1, -1) and (1, 2). If the floor of the hall is completely covered by 110 tiles, find the area of the floor.",
      "ta": "ஓர் அறையின் தளமானது ஒரே மாதிரியான முக்கோண வடிவத் தரை ஓடுகளைக் கொண்டு அமைக்கப்படுகிறது. அதில் ஓர் ஓட்டின் முனைகள் (-3, 2), (-1, -1) மற்றும் (1, 2) ஆகும். தரைத்தளத்தை முழுமையாக அமைக்க 110 ஓடுகள் தேவைப்படுகின்றன எனில், தளத்தின் பரப்பைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compute the area of one triangular tile using the three given vertices in counter-clockwise order, then multiply by 110.",
        "ta": "விரைவுத் தீர்வு: கொடுக்கப்பட்ட மூன்று முனைகளைக் கொண்டு ஒரு முக்கோண ஓட்டின் பரப்பைக் கணக்கிட்டு, அதை 110-ஆல் பெருக்கவும்.",
        "eq": "Area of floor = 110 * Area of one triangular tile",
        "math": {
          "latex": "\\text{Area of floor} = 110 \\times \\text{Area of one triangular tile}",
          "display": true,
          "fallback": "Area of floor = 110 * Area of one triangular tile"
        }
      },
      {
        "en": "Take the vertices in counter-clockwise order as A(-3, 2), B(-1, -1), C(1, 2) and compute the area of one tile.",
        "ta": "A(-3, 2), B(-1, -1), C(1, 2) ஆகியவற்றைக் கடிகார எதிர் திசையில் எடுத்து ஒரு ஓட்டின் பரப்பைக் கணக்கிடுக.",
        "eq": "Area of 1 tile = (1/2)[(3 - 2 + 2) - (-2 - 1 - 6)] = (1/2)[3 - (-9)] = 6 sq. units",
        "math": {
          "latex": "\\begin{aligned} \\text{Area of one tile} &= \\dfrac{1}{2}\\Big[\\big((-3)(-1) + (-1)(2) + (1)(2)\\big) \\\\ &\\qquad\\quad - \\big((-1)(2) + (1)(-1) + (-3)(2)\\big)\\Big] \\\\ &= \\dfrac{1}{2}\\big[(3 - 2 + 2) - (-2 - 1 - 6)\\big] \\\\ &= \\dfrac{1}{2}\\big[3 - (-9)\\big] = \\dfrac{12}{2} = 6\\text{ sq. units} \\end{aligned}",
          "display": true,
          "fallback": "Area of 1 tile = (1/2)[(3 - 2 + 2) - (-2 - 1 - 6)] = (1/2)[3 - (-9)] = 6 sq. units"
        }
      },
      {
        "en": "Multiply the area of one tile by 110 identical tiles to get the total floor area.",
        "ta": "110 ஒரே மாதிரியான ஓடுகள் தளத்தை முழுமையாக மூடுவதால், ஒரு ஓட்டின் பரப்பை 110-ஆல் பெருக்கி மொத்தப் பரப்பைக் காண்க.",
        "eq": "Area of floor = 110 * 6 = 660 sq. units",
        "math": {
          "latex": "\\text{Area of floor} = 110 \\times 6 = 660\\text{ sq. units}",
          "display": true,
          "fallback": "Area of floor = 110 * 6 = 660 sq. units"
        }
      },
      {
        "en": "Understand Deeply — Horizontal base shortcut: Notice A(-3, 2) and C(1, 2) lie on the horizontal line y = 2, giving base = 1 - (-3) = 4, and B(-1, -1) is 2 - (-1) = 3 units below y = 2. Hence (1/2) * 4 * 3 = 6 sq. units per tile, verifying 110 * 6 = 660.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கிடைமட்ட அடிப்பக்கச் சரிபார்ப்பு: A(-3, 2) மற்றும் C(1, 2) இரண்டும் y = 2 கிடைமட்டக் கோட்டில் இருப்பதால் அடிப்பக்கம் 1 - (-3) = 4, உயரம் 2 - (-1) = 3. எனவே ஒரு ஓட்டின் பரப்பு (1/2) × 4 × 3 = 6 ச. அலகுகள்; 110 × 6 = 660 என்பது உறுதியாகிறது.",
        "eq": "Check: (1/2) * 4 * 3 = 6; 110 * 6 = 660",
        "math": {
          "latex": "\\text{Check: } \\dfrac{1}{2} \\times 4 \\times 3 = 6, \\qquad 110 \\times 6 = 660\\text{ sq. units}",
          "display": true,
          "fallback": "Check: (1/2) * 4 * 3 = 6; 110 * 6 = 660"
        }
      }
    ],
    "answer": "660 sq. units",
    "answerTa": "660 சதுர அலகுகள்",
    "answerMath": {
      "latex": "660\\text{ sq. units}",
      "display": true,
      "fallback": "660 sq. units"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct triangle area calculation followed by multiplication by the tile count."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 209 / PDF p. 215, Tamil printed p. 216 / PDF p. 222.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-6",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.6",
      "ta": "எடுத்துக்காட்டு 5.6"
    },
    "title": {
      "en": "Area of a quadrilateral from four vertices",
      "ta": "நான்கு முனைப் புள்ளிகள் கொண்ட நாற்கரத்தின் பரப்பு"
    },
    "q": {
      "en": "Find the area of the quadrilateral formed by the points (8, 6), (5, 11), (-5, 12) and (-4, 3).",
      "ta": "(8, 6), (5, 11), (-5, 12) மற்றும் (-4, 3) ஆகிய புள்ளிகளை முனைகளாகக் கொண்ட நாற்கரத்தின் பரப்பைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Verify that the four points are listed in counter-clockwise order around the boundary, then apply the 4-vertex shoelace formula.",
        "ta": "விரைவுத் தீர்வு: நான்கு புள்ளிகளும் கடிகார எதிர் திசையில் வரிசையாக உள்ளதை உறுதி செய்து, நாற்கரப் பரப்பு சூத்திரத்தைப் பயன்படுத்துக.",
        "eq": "Area = (1/2)[(x1*y2 + x2*y3 + x3*y4 + x4*y1) - (x2*y1 + x3*y2 + x4*y3 + x1*y4)]",
        "math": {
          "latex": "\\text{Area} = \\dfrac{1}{2}\\Big[(x_1 y_2 + x_2 y_3 + x_3 y_4 + x_4 y_1) - (x_2 y_1 + x_3 y_2 + x_4 y_3 + x_1 y_4)\\Big]",
          "display": true,
          "fallback": "Area = (1/2)[(x1*y2 + x2*y3 + x3*y4 + x4*y1) - (x2*y1 + x3*y2 + x4*y3 + x1*y4)]"
        }
      },
      {
        "en": "Plotting the points confirms A(8, 6), B(5, 11), C(-5, 12), and D(-4, 3) already follow counter-clockwise order.",
        "ta": "புள்ளிகளை வரைபடத்தில் குறித்தால் A(8, 6), B(5, 11), C(-5, 12), D(-4, 3) ஆகியவை கடிகார எதிர் திசையிலேயே அமைந்துள்ளன.",
        "eq": "A(8, 6), B(5, 11), C(-5, 12), D(-4, 3)",
        "math": {
          "latex": "A(8, 6), \\quad B(5, 11), \\quad C(-5, 12), \\quad D(-4, 3)",
          "display": true,
          "fallback": "A(8, 6), B(5, 11), C(-5, 12), D(-4, 3)"
        }
      },
      {
        "en": "Compute the downward and upward cross-product sums and take half their difference.",
        "ta": "இரு குறுக்குப் பெருக்கல் கூடுதல்களையும் கணக்கிட்டு அவற்றின் வேறுபாட்டின் பாதியைக் காண்க.",
        "eq": "Area = (1/2)[(88 + 60 - 15 - 24) - (30 - 55 - 48 + 24)] = (1/2)[109 - (-49)] = 79 sq. units",
        "math": {
          "latex": "\\begin{aligned} \\text{Area of } ABCD &= \\dfrac{1}{2}\\Big[\\big((8)(11) + (5)(12) + (-5)(3) + (-4)(6)\\big) \\\\ &\\qquad\\quad - \\big((5)(6) + (-5)(11) + (-4)(12) + (8)(3)\\big)\\Big] \\\\ &= \\dfrac{1}{2}\\big[(88 + 60 - 15 - 24) - (30 - 55 - 48 + 24)\\big] \\\\ &= \\dfrac{1}{2}\\big[109 - (-49)\\big] = \\dfrac{158}{2} = 79\\text{ sq. units} \\end{aligned}",
          "display": true,
          "fallback": "Area = (1/2)[(88 + 60 - 15 - 24) - (30 - 55 - 48 + 24)] = (1/2)[109 - (-49)] = 79 sq. units"
        }
      },
      {
        "en": "Understand Deeply — Why vertex order is essential for quadrilaterals: Unlike a triangle (where reversing order only flips the sign), scrambling four vertices can produce a self-intersecting bowtie whose shoelace value is wrong. Splitting ABCD along AC gives Area(ABC) + Area(ACD) = 23.5 + 55.5 = 79, confirming the convex boundary.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — நாற்கரத்தில் முனை வரிசையின் அவசியம்: நான்கு முனைகளின் வரிசையை மாற்றி எடுத்தால் வெட்டும் மூலைவிட்டங்கள் உருவாகி தவறான பரப்பு வரும். AC மூலைவிட்டத்தால் பிரித்தால் பரப்பு(ABC) + பரப்பு(ACD) = 23.5 + 55.5 = 79 எனச் சரியாகப் பொருந்துகிறது.",
        "eq": "Area(ABC) + Area(ACD) = 23.5 + 55.5 = 79",
        "math": {
          "latex": "\\text{Area}(\\triangle ABC) + \\text{Area}(\\triangle ACD) = \\dfrac{47}{2} + \\dfrac{111}{2} = \\dfrac{158}{2} = 79\\text{ sq. units}",
          "display": true,
          "fallback": "Area(ABC) + Area(ACD) = 23.5 + 55.5 = 79"
        }
      }
    ],
    "answer": "79 sq. units",
    "answerTa": "79 சதுர அலகுகள்",
    "answerMath": {
      "latex": "79\\text{ sq. units}",
      "display": true,
      "fallback": "79 sq. units"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct application of the 4-vertex quadrilateral area formula with mixed signs."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 209 / PDF p. 215, Tamil printed p. 216 / PDF p. 222.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-7",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.7",
      "ta": "எடுத்துக்காட்டு 5.7"
    },
    "title": {
      "en": "Total construction cost of a quadrilateral parking lot",
      "ta": "நாற்கர வடிவ வாகன நிறுத்தம் அமைக்கும் மொத்தச் செலவு"
    },
    "q": {
      "en": "The given diagram shows a plan for constructing a new parking lot at a campus (a quadrilateral with vertices A(2, 2), B(5, 5), C(4, 9), and D(1, 7) in feet). It is estimated that such construction would cost ₹1300 per square feet. What will be the total cost for making the parking lot?",
      "ta": "கொடுக்கப்பட்ட படமானது ஒரு வளாகத்தில் புதிய வாகன நிறுத்தம் ஏற்படுத்த அமைக்கப்பட்ட பகுதியைக் காட்டுகிறது (முனைகள் A(2, 2), B(5, 5), C(4, 9), D(1, 7) அடி அளவில்). இதை அமைப்பதற்கு ஒரு சதுர அடிக்கு ₹1300 செலவாகும் என மதிப்பிடப்படுகிறது எனில், வாகன நிறுத்தம் ஏற்படுத்துவதற்குத் தேவையான மொத்தச் செலவைக் கணக்கிடவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Find the area of quadrilateral ABCD using the four counter-clockwise vertices from the diagram, then multiply by the unit cost of ₹1300 per sq. ft.",
        "ta": "விரைவுத் தீர்வு: படத்தில் உள்ள கடிகார எதிர் திசை முனைகள் A, B, C, D கொண்டு நாற்கரப் பரப்பைக் கணக்கிட்டு, ஒரு சதுர அடிக்கான செலவு ₹1300-ஆல் பெருக்கவும்.",
        "eq": "Total cost = Area(ABCD) * 1300",
        "math": {
          "latex": "\\text{Total Cost} = \\text{Area}(ABCD) \\times 1300",
          "display": true,
          "fallback": "Total cost = Area(ABCD) * 1300"
        }
      },
      {
        "en": "Substitute A(2, 2), B(5, 5), C(4, 9), and D(1, 7) into the quadrilateral area formula.",
        "ta": "A(2, 2), B(5, 5), C(4, 9), D(1, 7) ஆகியவற்றை நாற்கரப் பரப்பு சூத்திரத்தில் பிரதியிடுக.",
        "eq": "Area = (1/2)[(10 + 45 + 28 + 2) - (10 + 20 + 9 + 14)] = (1/2)[85 - 53] = 16 sq. ft",
        "math": {
          "latex": "\\begin{aligned} \\text{Area of } ABCD &= \\dfrac{1}{2}\\Big[\\big((2)(5) + (5)(9) + (4)(7) + (1)(2)\\big) \\\\ &\\qquad\\quad - \\big((5)(2) + (4)(5) + (1)(9) + (2)(7)\\big)\\Big] \\\\ &= \\dfrac{1}{2}\\big[(10 + 45 + 28 + 2) - (10 + 20 + 9 + 14)\\big] \\\\ &= \\dfrac{1}{2}(85 - 53) = \\dfrac{32}{2} = 16\\text{ sq. ft} \\end{aligned}",
          "display": true,
          "fallback": "Area = (1/2)[(10 + 45 + 28 + 2) - (10 + 20 + 9 + 14)] = (1/2)[85 - 53] = 16 sq. ft"
        }
      },
      {
        "en": "Multiply the area of 16 sq. ft by the construction rate of ₹1300 per sq. ft.",
        "ta": "வாகன நிறுத்தத்தின் பரப்பு 16 சதுர அடியை ஒரு சதுர அடிக்கான செலவு ₹1300-ஆல் பெருக்குக.",
        "eq": "Total cost = 16 * 1300 = Rs. 20,800",
        "math": {
          "latex": "\\text{Total Cost} = 16 \\times 1300 = \\text{Rs. }\\,20{,}800",
          "display": true,
          "fallback": "Total cost = 16 * 1300 = Rs. 20,800"
        }
      },
      {
        "en": "Understand Deeply — Bounding-box sanity check: All four points fit inside the rectangle from x = 1 to 5 (width 4) and y = 2 to 9 (height 7), which has area 4 * 7 = 28 sq. ft. Removing the four corner right triangles around ABCD leaves 28 - (4.5 + 2 + 3 + 2.5) = 16 sq. ft, confirming our result.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — செவ்வக எல்லைச் சரிபார்ப்பு: நான்கு புள்ளிகளும் x = 1 முதல் 5 (அகலம் 4) மற்றும் y = 2 முதல் 9 (உயரம் 7) கொண்ட 28 ச. அடி செவ்வகத்திற்குள் அடங்கும். நான்கு மூலை முக்கோணங்களின் பரப்பைக் கழித்தால் 28 - 12 = 16 ச. அடி என உறுதியாகிறது.",
        "eq": "28 - (4.5 + 2 + 3 + 2.5) = 16 sq. ft",
        "math": {
          "latex": "\\text{Check: } 4 \\times 7 - (4.5 + 2 + 3 + 2.5) = 28 - 12 = 16\\text{ sq. ft}",
          "display": true,
          "fallback": "28 - (4.5 + 2 + 3 + 2.5) = 16 sq. ft"
        }
      }
    ],
    "answer": "₹20,800",
    "answerTa": "₹20,800",
    "answerMath": {
      "latex": "\\text{Rs. }\\,20{,}800",
      "display": true,
      "fallback": "₹20,800"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Word problem combining the quadrilateral area formula with a unit-rate cost multiplication."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 210 / PDF p. 216, Tamil printed p. 217 / PDF p. 223.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-8",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.8",
      "ta": "எடுத்துக்காட்டு 5.8"
    },
    "title": {
      "en": "Relating slope and angle of inclination",
      "ta": "சாய்வு மற்றும் சாய்வுக் கோணத்திற்கு இடையேயான தொடர்பு"
    },
    "q": {
      "en": "(i) What is the slope of a line whose inclination is 30°? (ii) What is the inclination of a line whose slope is √3?",
      "ta": "(i) சாய்வுக் கோணம் 30° கொண்ட நேர்க்கோட்டின் சாய்வு என்ன? (ii) சாய்வு √3 கொண்ட நேர்க்கோட்டின் சாய்வுக் கோணம் என்ன?"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Use the fundamental relation m = tan(theta) between the slope m and the angle of inclination theta (with 0° <= theta < 180°).",
        "ta": "விரைவுத் தீர்வு: நேர்க்கோட்டின் சாய்வு m மற்றும் சாய்வுக் கோணம் θ ஆகியவற்றை இணைக்கும் m = tan θ என்ற சூத்திரத்தைப் பயன்படுத்துக.",
        "eq": "m = tan(theta)",
        "math": {
          "latex": "m = \\tan\\theta \\qquad (0^\\circ \\le \\theta < 180^\\circ)",
          "display": true,
          "fallback": "m = tan(theta)"
        }
      },
      {
        "en": "For part (i), substitute theta = 30° into m = tan(theta).",
        "ta": "பகுதி (i)-க்கு θ = 30° என m = tan θ-இல் பிரதியிடுக.",
        "eq": "m = tan(30°) = 1/sqrt(3)",
        "math": {
          "latex": "m = \\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}",
          "display": true,
          "fallback": "m = tan(30°) = 1/sqrt(3)"
        }
      },
      {
        "en": "For part (ii), set tan(theta) = sqrt(3) and identify the standard acute angle in [0°, 180°).",
        "ta": "பகுதி (ii)-க்கு tan θ = √3 என அமைத்து, 0° ≤ θ < 180° வரம்பில் உள்ள கோணத்தைக் காண்க.",
        "eq": "tan(theta) = sqrt(3) => theta = 60°",
        "math": {
          "latex": "\\tan\\theta = \\sqrt{3} \\implies \\theta = 60^\\circ",
          "display": true,
          "fallback": "tan(theta) = sqrt(3) => theta = 60°"
        }
      },
      {
        "en": "Understand Deeply — How inclination is measured: Inclination theta is always measured counter-clockwise from the positive X-axis to the line. Positive slopes correspond to acute angles (0° < theta < 90°), whereas negative slopes correspond to obtuse angles (90° < theta < 180°).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சாய்வுக் கோணம் அளவிடும் விதம்: சாய்வுக் கோணம் θ எப்போதும் X-அச்சின் மிகைத் திசையிலிருந்து கடிகார எதிர் திசையில் அளவிடப்படும். மிகை சாய்வுகள் குறுங்கோணங்களையும் (0° < θ < 90°), குறை சாய்வுகள் விரிகோணங்களையும் (90° < θ < 180°) தரும்.",
        "eq": "0 < m => 0° < theta < 90°; m = 1/sqrt(3) -> 30°, m = sqrt(3) -> 60°",
        "math": {
          "latex": "\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}} < \\tan 60^\\circ = \\sqrt{3}",
          "display": true,
          "fallback": "0 < m => 0° < theta < 90°; m = 1/sqrt(3) -> 30°, m = sqrt(3) -> 60°"
        }
      }
    ],
    "answer": "(i) 1/√3; (ii) 60°",
    "answerTa": "(i) 1/√3; (ii) 60°",
    "answerMath": {
      "latex": "\\text{(i) } m = \\dfrac{1}{\\sqrt{3}}, \\qquad \\text{(ii) } \\theta = 60^\\circ",
      "display": true,
      "fallback": "(i) 1/√3; (ii) 60°"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct evaluation of standard tangent values for 30° and 60°."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 217 / PDF p. 223, Tamil printed p. 224 / PDF p. 230.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-9",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.9",
      "ta": "எடுத்துக்காட்டு 5.9"
    },
    "title": {
      "en": "Slope of a line joining two points (three cases)",
      "ta": "இரு புள்ளிகளை இணைக்கும் நேர்க்கோட்டின் சாய்வு"
    },
    "q": {
      "en": "Find the slope of a line joining the given points: (i) (-6, 1) and (-3, 2) (ii) (-1/3, 1/2) and (2/7, 3/7) (iii) (14, 10) and (14, -6).",
      "ta": "கொடுக்கப்பட்ட புள்ளிகளை இணைக்கும் நேர்க்கோட்டின் சாய்வைக் காண்க: (i) (-6, 1) மற்றும் (-3, 2) (ii) (-1/3, 1/2) மற்றும் (2/7, 3/7) (iii) (14, 10) மற்றும் (14, -6)."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply the two-point slope formula m = (y2 - y1)/(x2 - x1) for each pair, watching for fraction arithmetic in (ii) and a zero denominator in (iii).",
        "ta": "விரைவுத் தீர்வு: ஒவ்வொரு இணைக்கும் இரு புள்ளி சாய்வு சூத்திரம் m = (y2 - y1)/(x2 - x1)-ஐப் பயன்படுத்துக; (ii)-இல் பின்னக் கணக்கீட்டையும் (iii)-இல் பகுதி பூஜ்ஜியமாவதையும் கவனிக்கவும்.",
        "eq": "m = (y2 - y1)/(x2 - x1), x2 != x1",
        "math": {
          "latex": "m = \\dfrac{y_2 - y_1}{x_2 - x_1} \\qquad (x_2 \\neq x_1)",
          "display": true,
          "fallback": "m = (y2 - y1)/(x2 - x1), x2 != x1"
        }
      },
      {
        "en": "For (i) (-6, 1) and (-3, 2), compute the rise over run.",
        "ta": "(i) (-6, 1) மற்றும் (-3, 2) புள்ளிகளுக்கு சாய்வைக் கணக்கிடுக.",
        "eq": "m = (2 - 1)/(-3 - (-6)) = 1/3",
        "math": {
          "latex": "\\text{(i) } m = \\dfrac{2 - 1}{-3 - (-6)} = \\dfrac{1}{-3 + 6} = \\dfrac{1}{3}",
          "display": true,
          "fallback": "m = (2 - 1)/(-3 - (-6)) = 1/3"
        }
      },
      {
        "en": "For (ii) (-1/3, 1/2) and (2/7, 3/7), simplify the numerator and denominator fractions separately before dividing.",
        "ta": "(ii) (-1/3, 1/2) மற்றும் (2/7, 3/7) புள்ளிகளுக்கு தொகுதி மற்றும் பகுதி பின்னங்களைத் தனித்தனியாகச் சுருக்கி வகுக்கவும்.",
        "eq": "m = (3/7 - 1/2)/(2/7 - (-1/3)) = (-1/14)/(13/21) = (-1/14)*(21/13) = -3/26",
        "math": {
          "latex": "\\begin{aligned} \\text{(ii) } m &= \\dfrac{\\dfrac{3}{7} - \\dfrac{1}{2}}{\\dfrac{2}{7} - \\left(-\\dfrac{1}{3}\\right)} = \\dfrac{\\dfrac{6 - 7}{14}}{\\dfrac{6 + 7}{21}} \\\\ &= \\dfrac{-1}{14} \\times \\dfrac{21}{13} = -\\dfrac{3}{26} \\end{aligned}",
          "display": true,
          "fallback": "m = (3/7 - 1/2)/(2/7 - (-1/3)) = (-1/14)/(13/21) = (-1/14)*(21/13) = -3/26"
        }
      },
      {
        "en": "For (iii) (14, 10) and (14, -6), the x-coordinates are equal, making the denominator 0, so the slope is undefined.",
        "ta": "(iii) (14, 10) மற்றும் (14, -6) புள்ளிகளில் x-ஆயத்தொலைகள் சமம் என்பதால் பகுதி 0 ஆகிறது; எனவே சாய்வு வரையறுக்கப்படவில்லை.",
        "eq": "m = (-6 - 10)/(14 - 14) = -16/0 (undefined)",
        "math": {
          "latex": "\\text{(iii) } m = \\dfrac{-6 - 10}{14 - 14} = \\dfrac{-16}{0} \\implies \\text{slope is undefined}",
          "display": true,
          "fallback": "m = (-6 - 10)/(14 - 14) = -16/0 (undefined)"
        }
      },
      {
        "en": "Understand Deeply — Geometric meaning of undefined slope: Any two points with identical x-coordinates (here x = 14) lie on a vertical line parallel to the Y-axis. Its inclination is 90°, and tan 90° is undefined.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வரையறுக்கப்படாத சாய்வின் பொருள்: ஒரே x-ஆயத்தொலை (இங்கு x = 14) கொண்ட புள்ளிகள் Y-அச்சிற்கு இணையான செங்குத்துக் கோட்டில் அமையும்; அதன் சாய்வுக் கோணம் 90° என்பதால் tan 90° வரையறுக்கப்படவில்லை.",
        "eq": "x = 14 is vertical => theta = 90° => tan(90°) undefined",
        "math": {
          "latex": "x = 14 \\text{ (vertical line)} \\implies \\theta = 90^\\circ \\implies \\tan 90^\\circ \\text{ is undefined}",
          "display": true,
          "fallback": "x = 14 is vertical => theta = 90° => tan(90°) undefined"
        }
      }
    ],
    "answer": "(i) 1/3; (ii) -3/26; (iii) undefined",
    "answerTa": "(i) 1/3; (ii) -3/26; (iii) வரையறுக்கப்படவில்லை",
    "answerMath": {
      "latex": "\\text{(i) } \\dfrac{1}{3}, \\qquad \\text{(ii) } -\\dfrac{3}{26}, \\qquad \\text{(iii) undefined}",
      "display": true,
      "fallback": "(i) 1/3; (ii) -3/26; (iii) undefined"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Applies the two-point slope formula across integer, fractional, and vertical-line cases."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 217 / PDF p. 223, Tamil printed p. 224 / PDF p. 230.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-10",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.10",
      "ta": "எடுத்துக்காட்டு 5.10"
    },
    "title": {
      "en": "Testing whether two lines are perpendicular",
      "ta": "இரு நேர்க்கோடுகள் செங்குத்தானவையா எனச் சரிபார்த்தல்"
    },
    "q": {
      "en": "The line r passes through the points (-2, 2) and (5, 8) and the line s passes through the points (-8, 7) and (-2, 0). Is the line r perpendicular to s?",
      "ta": "(-2, 2) மற்றும் (5, 8) ஆகிய புள்ளிகள் வழிச் செல்லும் நேர்க்கோடு r மற்றும் (-8, 7) மற்றும் (-2, 0) ஆகிய புள்ளிகள் வழிச் செல்லும் நேர்க்கோடு s ஆகும். நேர்க்கோடு r ஆனது s-க்குச் செங்குத்தாக அமையுமா?"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compute the slopes m1 of line r and m2 of line s, then check whether their product m1 * m2 equals -1.",
        "ta": "விரைவுத் தீர்வு: நேர்க்கோடு r-இன் சாய்வு m1 மற்றும் s-இன் சாய்வு m2 ஆகியவற்றைக் கணக்கிட்டு, அவற்றின் பெருக்கல் m1 × m2 = -1 ஆகிறதா எனச் சரிபார்க்கவும்.",
        "eq": "r perpendicular to s <=> m1 * m2 = -1",
        "math": {
          "latex": "r \\perp s \\iff m_1 \\cdot m_2 = -1",
          "display": true,
          "fallback": "r perpendicular to s <=> m1 * m2 = -1"
        }
      },
      {
        "en": "Find the slopes of lines r and s using the two-point slope formula.",
        "ta": "இரு புள்ளி சாய்வு சூத்திரத்தைப் பயன்படுத்தி r மற்றும் s கோடுகளின் சாய்வுகளைக் காண்க.",
        "eq": "m1 = (8 - 2)/(5 - (-2)) = 6/7; m2 = (0 - 7)/(-2 - (-8)) = -7/6",
        "math": {
          "latex": "\\begin{aligned} m_1 &= \\dfrac{8 - 2}{5 - (-2)} = \\dfrac{6}{7} \\\\ m_2 &= \\dfrac{0 - 7}{-2 - (-8)} = \\dfrac{-7}{6} = -\\dfrac{7}{6} \\end{aligned}",
          "display": true,
          "fallback": "m1 = (8 - 2)/(5 - (-2)) = 6/7; m2 = (0 - 7)/(-2 - (-8)) = -7/6"
        }
      },
      {
        "en": "Multiply the two slopes; because m1 * m2 = -1, line r is perpendicular to line s.",
        "ta": "இரு சாய்வுகளையும் பெருக்குக; m1 × m2 = -1 கிடைப்பதால் நேர்க்கோடு r ஆனது s-க்குச் செங்குத்தானது.",
        "eq": "m1 * m2 = (6/7) * (-7/6) = -1 => r is perpendicular to s",
        "math": {
          "latex": "m_1 \\cdot m_2 = \\dfrac{6}{7} \\times \\left(-\\dfrac{7}{6}\\right) = -1 \\implies r \\perp s",
          "display": true,
          "fallback": "m1 * m2 = (6/7) * (-7/6) = -1 => r is perpendicular to s"
        }
      },
      {
        "en": "Understand Deeply — Negative reciprocals: Rotating a right triangle with (run, rise) = (7, 6) by 90° turns it into (-6, 7) or (6, -7), flipping rise and run and reversing the sign. That is why non-vertical perpendicular lines always have negative-reciprocal slopes.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — எதிர் தலைகீழி: (7, 6) என்ற கிடைமட்ட–செங்குத்து நகர்வை 90° சுழற்றும்போது (6, -7) ஆக மாறி, தொகுதி–பகுதி இடமாறி குறியும் எதிர்மறையாகிறது. எனவே செங்குத்துக் கோடுகளின் சாய்வுகள் ஒன்றுக்கொன்று எதிர் தலைகீழிகளாக இருக்கும்.",
        "eq": "m2 = -1/m1 = -7/6",
        "math": {
          "latex": "m_2 = -\\dfrac{1}{m_1} = -\\dfrac{7}{6}",
          "display": true,
          "fallback": "m2 = -1/m1 = -7/6"
        }
      }
    ],
    "answer": "Yes, line r is perpendicular to line s (since m1 * m2 = -1).",
    "answerTa": "ஆம், நேர்க்கோடு r ஆனது நேர்க்கோடு s-க்குச் செங்குத்தானது (m1 × m2 = -1).",
    "answerMath": {
      "latex": "m_1 m_2 = -1 \\implies r \\perp s",
      "display": true,
      "fallback": "Yes, line r is perpendicular to line s (since m1 * m2 = -1)."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two slope computations followed by the perpendicularity product test m1 * m2 = -1."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 218 / PDF p. 224, Tamil printed p. 224 / PDF p. 230.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-11",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.11",
      "ta": "எடுத்துக்காட்டு 5.11"
    },
    "title": {
      "en": "Testing whether two lines are parallel",
      "ta": "இரு நேர்க்கோடுகள் இணையானவையா எனச் சரிபார்த்தல்"
    },
    "q": {
      "en": "The line p passes through the points (3, -2), (12, 4) and the line q passes through the points (6, -2) and (12, 2). Is p parallel to q?",
      "ta": "(3, -2), (12, 4) என்ற புள்ளிகள் வழிச் செல்லும் நேர்க்கோடு p மற்றும் (6, -2), (12, 2) என்ற புள்ளிகள் வழிச் செல்லும் நேர்க்கோடு q ஆகும். p ஆனது q-க்கு இணையாகுமா?"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Calculate the slopes m1 of line p and m2 of line q; two non-vertical lines are parallel if and only if m1 = m2.",
        "ta": "விரைவுத் தீர்வு: நேர்க்கோடு p-இன் சாய்வு m1 மற்றும் q-இன் சாய்வு m2-ஐக் கணக்கிட்டு, அவை சமமாக (m1 = m2) உள்ளதா எனச் சரிபார்க்கவும்.",
        "eq": "p parallel to q <=> m1 = m2",
        "math": {
          "latex": "p \\parallel q \\iff m_1 = m_2",
          "display": true,
          "fallback": "p parallel to q <=> m1 = m2"
        }
      },
      {
        "en": "Find the slope of line p through (3, -2) and (12, 4), and line q through (6, -2) and (12, 2).",
        "ta": "p மற்றும் q கோடுகளின் சாய்வுகளை இரு புள்ளி சூத்திரம் மூலம் கணக்கிடுக.",
        "eq": "m1 = (4 - (-2))/(12 - 3) = 6/9 = 2/3; m2 = (2 - (-2))/(12 - 6) = 4/6 = 2/3",
        "math": {
          "latex": "\\begin{aligned} m_1 &= \\dfrac{4 - (-2)}{12 - 3} = \\dfrac{6}{9} = \\dfrac{2}{3} \\\\ m_2 &= \\dfrac{2 - (-2)}{12 - 6} = \\dfrac{4}{6} = \\dfrac{2}{3} \\end{aligned}",
          "display": true,
          "fallback": "m1 = (4 - (-2))/(12 - 3) = 6/9 = 2/3; m2 = (2 - (-2))/(12 - 6) = 4/6 = 2/3"
        }
      },
      {
        "en": "Compare the slopes: since m1 = m2 = 2/3, line p is parallel to line q.",
        "ta": "சாய்வுகளை ஒப்பிடுக: m1 = m2 = 2/3 எனச் சமமாக இருப்பதால், நேர்க்கோடு p ஆனது q-க்கு இணையானது.",
        "eq": "m1 = m2 = 2/3 => p || q",
        "math": {
          "latex": "m_1 = m_2 = \\dfrac{2}{3} \\implies p \\parallel q",
          "display": true,
          "fallback": "m1 = m2 = 2/3 => p || q"
        }
      },
      {
        "en": "Understand Deeply — Parallel versus coincident: Both lines have the same slope 2/3, so they make the exact same angle with the positive X-axis. Notice at x = 12, line p is at y = 4 while line q is at y = 2, so they are distinct parallel lines 2 vertical units apart.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இணை மற்றும் ஒன்றிய கோடுகள்: இரு கோடுகளுக்கும் ஒரே சாய்வு 2/3 இருப்பதால் X-அச்சுடன் ஒரே கோணத்தை உருவாக்குகின்றன. x = 12-இல் p-இன் y = 4 மற்றும் q-இன் y = 2 என்பதால் இவை வெவ்வேறான இணைக் கோடுகள் ஆகும்.",
        "eq": "At x = 12: y_p = 4 != y_q = 2",
        "math": {
          "latex": "\\text{At } x = 12: \\quad y_p = 4 \\neq 2 = y_q \\implies \\text{distinct parallel lines}",
          "display": true,
          "fallback": "At x = 12: y_p = 4 != y_q = 2"
        }
      }
    ],
    "answer": "Yes, line p is parallel to line q (both have slope 2/3).",
    "answerTa": "ஆம், நேர்க்கோடு p ஆனது நேர்க்கோடு q-க்கு இணையானது (இரு சாய்வுகளும் 2/3).",
    "answerMath": {
      "latex": "m_1 = m_2 = \\dfrac{2}{3} \\implies p \\parallel q",
      "display": true,
      "fallback": "Yes, line p is parallel to line q (both have slope 2/3)."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Compares two reduced rational slopes to verify parallelism."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 218 / PDF p. 224, Tamil printed p. 225 / PDF p. 231.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-12",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.12",
      "ta": "எடுத்துக்காட்டு 5.12"
    },
    "title": {
      "en": "Showing collinearity of three points using slopes",
      "ta": "சாய்வுகள் மூலம் மூன்று புள்ளிகள் ஒரு கோடமைந்தவை எனக் காட்டுதல்"
    },
    "q": {
      "en": "Show that the points (-2, 5), (6, -1) and (2, 2) are collinear.",
      "ta": "(-2, 5), (6, -1) மற்றும் (2, 2) ஆகிய புள்ளிகள் ஒரு கோடமைந்த புள்ளிகள் எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Label the points A(-2, 5), B(6, -1), C(2, 2) and show that Slope(AB) = Slope(BC); sharing vertex B with equal slopes proves collinearity.",
        "ta": "விரைவுத் தீர்வு: A(-2, 5), B(6, -1), C(2, 2) எனப் பெயரிட்டு, AB-யின் சாய்வு = BC-யின் சாய்வு எனக் காட்டி ஒரு கோடமைந்தவை என நிரூபிக்கவும்.",
        "eq": "Collinear <=> Slope(AB) = Slope(BC)",
        "math": {
          "latex": "m_{AB} = m_{BC} \\text{ with common point } B \\implies A, B, C \\text{ are collinear}",
          "display": true,
          "fallback": "Collinear <=> Slope(AB) = Slope(BC)"
        }
      },
      {
        "en": "Compute the slope of AB and the slope of BC.",
        "ta": "AB மற்றும் BC கோட்டுத்துண்டுகளின் சாய்வுகளைக் கணக்கிடுக.",
        "eq": "Slope(AB) = (-1 - 5)/(6 - (-2)) = -6/8 = -3/4; Slope(BC) = (2 - (-1))/(2 - 6) = 3/(-4) = -3/4",
        "math": {
          "latex": "\\begin{aligned} m_{AB} &= \\dfrac{-1 - 5}{6 - (-2)} = \\dfrac{-6}{8} = -\\dfrac{3}{4} \\\\ m_{BC} &= \\dfrac{2 - (-1)}{2 - 6} = \\dfrac{3}{-4} = -\\dfrac{3}{4} \\end{aligned}",
          "display": true,
          "fallback": "Slope(AB) = (-1 - 5)/(6 - (-2)) = -6/8 = -3/4; Slope(BC) = (2 - (-1))/(2 - 6) = 3/(-4) = -3/4"
        }
      },
      {
        "en": "Since Slope(AB) = Slope(BC) = -3/4 and B is a common point, A, B, and C lie on the same straight line.",
        "ta": "AB-யின் சாய்வு = BC-யின் சாய்வு = -3/4 மற்றும் B பொதுப் புள்ளி என்பதால், A, B, C ஒரே நேர்க்கோட்டில் அமைகின்றன.",
        "eq": "Slope(AB) = Slope(BC) = -3/4 => A, B, C are collinear",
        "math": {
          "latex": "m_{AB} = m_{BC} = -\\dfrac{3}{4} \\implies A, B, C \\text{ are collinear}",
          "display": true,
          "fallback": "Slope(AB) = Slope(BC) = -3/4 => A, B, C are collinear"
        }
      },
      {
        "en": "Understand Deeply — Why a shared point matters: Equal slopes alone only show two segments are parallel. Because AB and BC share the point B, they cannot be separate parallel lines—they must lie on one straight line. In fact, C(2, 2) is the exact midpoint of A(-2, 5) and B(6, -1).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொதுப் புள்ளியின் அவசியம்: சம சாய்வுகள் மட்டும் கோடுகள் இணை என்பதைக் காட்டும்; ஆனால் B பொதுப் புள்ளியாக இருப்பதால் AB மற்றும் BC ஒரே நேர்க்கோட்டில் அமைய வேண்டும். மேலும் C(2, 2) என்பது AB-யின் மையப்புள்ளியாகும்.",
        "eq": "Midpoint of AB = ((-2+6)/2, (5-1)/2) = (2, 2) = C",
        "math": {
          "latex": "\\text{Midpoint of } AB = \\left(\\dfrac{-2 + 6}{2},\\, \\dfrac{5 + (-1)}{2}\\right) = (2, 2) = C",
          "display": true,
          "fallback": "Midpoint of AB = ((-2+6)/2, (5-1)/2) = (2, 2) = C"
        }
      }
    ],
    "answer": "Slope of AB = Slope of BC = -3/4; hence the points are collinear.",
    "answerTa": "AB-யின் சாய்வு = BC-யின் சாய்வு = -3/4; எனவே கொடுக்கப்பட்ட புள்ளிகள் ஒரு கோடமைந்தவை.",
    "answerMath": {
      "latex": "m_{AB} = m_{BC} = -\\dfrac{3}{4} \\implies \\text{collinear}",
      "display": true,
      "fallback": "Slope of AB = Slope of BC = -3/4; hence the points are collinear."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two straightforward slope calculations to prove collinearity."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 218 / PDF p. 224, Tamil printed p. 225 / PDF p. 231.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-13",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.13",
      "ta": "எடுத்துக்காட்டு 5.13"
    },
    "title": {
      "en": "Classifying a quadrilateral using side slopes",
      "ta": "பக்கங்களின் சாய்வுகள் மூலம் நாற்கரத்தின் வகையைக் கண்டறிதல்"
    },
    "q": {
      "en": "Let A(1, -2), B(6, -2), C(5, 1) and D(2, 1) be four points. (i) Find the slope of the line segments (a) AB (b) CD. (ii) Find the slope of the line segments (a) BC (b) AD. (iii) What can you deduce from your answer?",
      "ta": "A(1, -2), B(6, -2), C(5, 1) மற்றும் D(2, 1) என்பன நான்கு புள்ளிகள் எனில், (i) (a) AB (b) CD என்ற கோட்டுத்துண்டுகளின் சாய்வுகளைக் காண்க. (ii) (a) BC (b) AD என்ற கோட்டுத்துண்டுகளின் சாய்வுகளைக் காண்க. (iii) விடைகளிலிருந்து நீங்கள் அறிவது என்ன?"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compute the slopes of both pairs of opposite sides (AB vs. CD and BC vs. AD) and classify quadrilateral ABCD by how many pairs of opposite sides are parallel.",
        "ta": "விரைவுத் தீர்வு: எதிரெதிர் பக்க இணைகளின் சாய்வுகளைக் (AB, CD மற்றும் BC, AD) கணக்கிட்டு, எத்தனை இணைகள் இணையாக உள்ளன என்பதைக் கொண்டு நாற்கரத்தின் வகையைத் தீர்மானிக்கவும்.",
        "eq": "m = (y2 - y1)/(x2 - x1) for AB, CD, BC, AD",
        "math": {
          "latex": "m = \\dfrac{y_2 - y_1}{x_2 - x_1} \\text{ for opposite pairs } (AB, CD) \\text{ and } (BC, AD)",
          "display": true,
          "fallback": "m = (y2 - y1)/(x2 - x1) for AB, CD, BC, AD"
        }
      },
      {
        "en": "For part (i), compute the slopes of AB and CD.",
        "ta": "பகுதி (i)-க்கு AB மற்றும் CD கோட்டுத்துண்டுகளின் சாய்வுகளைக் காண்க.",
        "eq": "(a) Slope(AB) = (-2 - (-2))/(6 - 1) = 0; (b) Slope(CD) = (1 - 1)/(2 - 5) = 0",
        "math": {
          "latex": "\\begin{aligned} \\text{(i)(a) } m_{AB} &= \\dfrac{-2 - (-2)}{6 - 1} = \\dfrac{0}{5} = 0 \\\\ \\text{(i)(b) } m_{CD} &= \\dfrac{1 - 1}{2 - 5} = \\dfrac{0}{-3} = 0 \\end{aligned}",
          "display": true,
          "fallback": "(a) Slope(AB) = (-2 - (-2))/(6 - 1) = 0; (b) Slope(CD) = (1 - 1)/(2 - 5) = 0"
        }
      },
      {
        "en": "For part (ii), compute the slopes of BC and AD.",
        "ta": "பகுதி (ii)-க்கு BC மற்றும் AD கோட்டுத்துண்டுகளின் சாய்வுகளைக் காண்க.",
        "eq": "(a) Slope(BC) = (1 - (-2))/(5 - 6) = 3/(-1) = -3; (b) Slope(AD) = (1 - (-2))/(2 - 1) = 3/1 = 3",
        "math": {
          "latex": "\\begin{aligned} \\text{(ii)(a) } m_{BC} &= \\dfrac{1 - (-2)}{5 - 6} = \\dfrac{3}{-1} = -3 \\\\ \\text{(ii)(b) } m_{AD} &= \\dfrac{1 - (-2)}{2 - 1} = \\dfrac{3}{1} = 3 \\end{aligned}",
          "display": true,
          "fallback": "(a) Slope(BC) = (1 - (-2))/(5 - 6) = 3/(-1) = -3; (b) Slope(AD) = (1 - (-2))/(2 - 1) = 3/1 = 3"
        }
      },
      {
        "en": "For part (iii), since m_AB = m_CD = 0, AB is parallel to CD; since m_BC = -3 != 3 = m_AD, BC and AD are not parallel. Therefore, quadrilateral ABCD is a trapezium.",
        "ta": "பகுதி (iii)-க்கு, AB மற்றும் CD-இன் சாய்வுகள் 0 எனச் சமமாக இருப்பதால் AB || CD; ஆனால் BC மற்றும் AD-இன் சாய்வுகள் (-3, 3) சமமில்லாததால் அவை இணையல்ல. எனவே நாற்கரம் ABCD ஒரு சரிவகம் ஆகும்.",
        "eq": "AB || CD and BC not || AD => ABCD is a trapezium",
        "math": {
          "latex": "m_{AB} = m_{CD} = 0 \\implies AB \\parallel CD; \\qquad m_{BC} \\neq m_{AD} \\implies ABCD \\text{ is a trapezium}",
          "display": true,
          "fallback": "AB || CD and BC not || AD => ABCD is a trapezium"
        }
      },
      {
        "en": "Understand Deeply — Symmetry bonus (isosceles trapezium): Both AB (on y = -2) and CD (on y = 1) are horizontal, and the non-parallel legs have opposite slopes +3 and -3 with equal lengths sqrt(10), so ABCD is in fact an isosceles trapezium.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இருசமபக்க சரிவகம்: AB (y = -2) மற்றும் CD (y = 1) கிடைமட்ட இணைப்பக்கங்கள்; இணையற்ற பக்கங்களின் சாய்வுகள் +3, -3 ஆகவும் நீளங்கள் √10 எனச் சமமாகவும் இருப்பதால் ABCD ஒரு இருசமபக்க சரிவகம் ஆகும்.",
        "eq": "AD = sqrt((2-1)^2 + (1+2)^2) = sqrt(10) = BC",
        "math": {
          "latex": "AD = \\sqrt{(2-1)^2 + (1+2)^2} = \\sqrt{10} = BC",
          "display": true,
          "fallback": "AD = sqrt((2-1)^2 + (1+2)^2) = sqrt(10) = BC"
        }
      }
    ],
    "answer": "(i)(a) 0, (b) 0; (ii)(a) -3, (b) 3; (iii) Quadrilateral ABCD is a trapezium.",
    "answerTa": "(i)(a) 0, (b) 0; (ii)(a) -3, (b) 3; (iii) நாற்கரம் ABCD ஒரு சரிவகம் ஆகும்.",
    "answerMath": {
      "latex": "\\text{(i) } 0,\\; 0; \\quad \\text{(ii) } -3,\\; 3; \\quad \\text{(iii) } ABCD \\text{ is a trapezium}",
      "display": true,
      "fallback": "(i)(a) 0, (b) 0; (ii)(a) -3, (b) 3; (iii) Quadrilateral ABCD is a trapezium."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Four slope calculations and geometric classification of a trapezium."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 218 / PDF p. 224, Tamil printed p. 225 / PDF p. 231.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-14",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.14",
      "ta": "எடுத்துக்காட்டு 5.14"
    },
    "title": {
      "en": "Estimating population growth from a linear graph",
      "ta": "நேர்க்கோட்டு வரைபடத்திலிருந்து மக்கள் தொகை மதிப்பீடு"
    },
    "q": {
      "en": "Consider the graph representing growth of population (in crores), where the line AB passes through A(2005, 96) and B(2015, 100). Find the slope of the line AB and hence estimate the population in the year 2030.",
      "ta": "மக்கள் தொகைப் பெருக்கம் (கோடிகளில்) மற்றும் ஆண்டிற்கான வரைபடத்தில் நேர்க்கோடு AB ஆனது A(2005, 96) மற்றும் B(2015, 100) வழிச் செல்கிறது. AB என்ற நேர்க்கோட்டின் சாய்வைக் காண்க. மேலும் 2030-ஆம் ஆண்டிற்கான மக்கள் தொகையையும் கணக்கிடுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compute the slope of AB from A(2005, 96) and B(2015, 100), then equate Slope(AC) to Slope(AB) for C(2030, k) to find k.",
        "ta": "விரைவுத் தீர்வு: A(2005, 96) மற்றும் B(2015, 100) கொண்டு AB-யின் சாய்வைக் கணக்கிட்டு, C(2030, k) புள்ளிக்கு AC-யின் சாய்வு = AB-யின் சாய்வு என அமைத்து k-ஐக் காண்க.",
        "eq": "Slope(AC) = Slope(AB) for C(2030, k)",
        "math": {
          "latex": "m_{AC} = m_{AB} \\quad \\text{for } C(2030, k)",
          "display": true,
          "fallback": "Slope(AC) = Slope(AB) for C(2030, k)"
        }
      },
      {
        "en": "Calculate the slope of line AB.",
        "ta": "AB என்ற நேர்க்கோட்டின் சாய்வைக் கணக்கிடுக.",
        "eq": "Slope(AB) = (100 - 96)/(2015 - 2005) = 4/10 = 2/5",
        "math": {
          "latex": "m_{AB} = \\dfrac{100 - 96}{2015 - 2005} = \\dfrac{4}{10} = \\dfrac{2}{5}",
          "display": true,
          "fallback": "Slope(AB) = (100 - 96)/(2015 - 2005) = 4/10 = 2/5"
        }
      },
      {
        "en": "Let the estimated population in 2030 be k crores so that C(2030, k) lies on line AB. Equate Slope(AC) to 2/5 and solve for k.",
        "ta": "2030-இல் மக்கள் தொகை k கோடிகள் என்க. C(2030, k) புள்ளி AB கோட்டின் மீது உள்ளதால் AC-யின் சாய்வை 2/5-க்குச் சமப்படுத்தி k காண்க.",
        "eq": "(k - 96)/(2030 - 2005) = 2/5 => (k - 96)/25 = 2/5 => k - 96 = 10 => k = 106",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{k - 96}{2030 - 2005} &= \\dfrac{2}{5} \\\\ \\dfrac{k - 96}{25} &= \\dfrac{2}{5} \\\\ k - 96 &= 25 \\times \\dfrac{2}{5} = 10 \\implies k = 106 \\end{aligned}",
          "display": true,
          "fallback": "(k - 96)/(2030 - 2005) = 2/5 => (k - 96)/25 = 2/5 => k - 96 = 10 => k = 106"
        }
      },
      {
        "en": "Understand Deeply — Slope as rate of change: The slope 2/5 = 0.4 crores/year means the population grows by 0.4 crores each year (4 crores per decade). Over 25 years from 2005 to 2030, the increase is 25 * 0.4 = 10 crores, lifting 96 to 106 crores.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மாறுவீதமாக சாய்வு: சாய்வு 2/5 = 0.4 கோடி/ஆண்டு என்பது ஆண்டிற்கு 0.4 கோடி (பத்தாண்டுக்கு 4 கோடி) வளர்ச்சியைக் குறிக்கிறது. 2005 முதல் 2030 வரையிலான 25 ஆண்டுகளில் 25 × 0.4 = 10 கோடி அதிகரித்து 96 + 10 = 106 கோடிகள் ஆகிறது.",
        "eq": "96 + 25 * 0.4 = 106 crores",
        "math": {
          "latex": "96 + 25 \\times \\dfrac{2}{5} = 96 + 10 = 106\\text{ crores}",
          "display": true,
          "fallback": "96 + 25 * 0.4 = 106 crores"
        }
      }
    ],
    "answer": "Slope of AB = 2/5; estimated population in 2030 = 106 crores.",
    "answerTa": "AB-யின் சாய்வு = 2/5; 2030-ஆம் ஆண்டின் மதிப்பிடப்பட்ட மக்கள் தொகை = 106 கோடிகள்.",
    "answerMath": {
      "latex": "m_{AB} = \\dfrac{2}{5}, \\qquad \\text{Population in } 2030 = 106\\text{ crores}",
      "display": true,
      "fallback": "Slope of AB = 2/5; estimated population in 2030 = 106 crores."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Real-life linear extrapolation using equal slopes along a straight line."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 219 / PDF p. 225, Tamil printed p. 226 / PDF p. 232.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-15",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.15",
      "ta": "எடுத்துக்காட்டு 5.15"
    },
    "title": {
      "en": "Proving a right-angled triangle using slopes",
      "ta": "சாய்வுகள் மூலம் செங்கோண முக்கோணம் என நிரூபித்தல்"
    },
    "q": {
      "en": "Without using Pythagoras theorem, show that the points (1, -4), (2, -3) and (4, -7) form a right angled triangle.",
      "ta": "பிதாகரஸ் தேற்றத்தைப் பயன்படுத்தாமல் (1, -4), (2, -3) மற்றும் (4, -7) என்ற புள்ளிகள் ஒரு செங்கோண முக்கோணத்தை அமைக்கும் எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Label the points A(1, -4), B(2, -3), C(4, -7), compute the slopes of all three sides, and show that two sides have slope product -1.",
        "ta": "விரைவுத் தீர்வு: A(1, -4), B(2, -3), C(4, -7) ஆகிய மூன்று பக்கங்களின் சாய்வுகளையும் கணக்கிட்டு, இரு பக்கங்களின் சாய்வுப் பெருக்கல் -1 எனக் காட்டுக.",
        "eq": "Right angle at a vertex <=> product of slopes of adjacent sides = -1",
        "math": {
          "latex": "m_1 \\cdot m_2 = -1 \\implies \\text{included angle is } 90^\\circ",
          "display": true,
          "fallback": "Right angle at a vertex <=> product of slopes of adjacent sides = -1"
        }
      },
      {
        "en": "Find the slopes of sides AB, BC, and AC.",
        "ta": "AB, BC மற்றும் AC பக்கங்களின் சாய்வுகளைக் கணக்கிடுக.",
        "eq": "Slope(AB) = (-3 + 4)/(2 - 1) = 1; Slope(BC) = (-7 + 3)/(4 - 2) = -2; Slope(AC) = (-7 + 4)/(4 - 1) = -1",
        "math": {
          "latex": "\\begin{aligned} m_{AB} &= \\dfrac{-3 - (-4)}{2 - 1} = \\dfrac{1}{1} = 1 \\\\ m_{BC} &= \\dfrac{-7 - (-3)}{4 - 2} = \\dfrac{-4}{2} = -2 \\\\ m_{AC} &= \\dfrac{-7 - (-4)}{4 - 1} = \\dfrac{-3}{3} = -1 \\end{aligned}",
          "display": true,
          "fallback": "Slope(AB) = (-3 + 4)/(2 - 1) = 1; Slope(BC) = (-7 + 3)/(4 - 2) = -2; Slope(AC) = (-7 + 4)/(4 - 1) = -1"
        }
      },
      {
        "en": "Multiply the slopes of AB and AC: (1)(-1) = -1. Therefore AB is perpendicular to AC, so angle A = 90° and triangle ABC is right angled.",
        "ta": "AB மற்றும் AC-யின் சாய்வுகளைப் பெருக்குக: (1)(-1) = -1. எனவே AB ⊥ AC மற்றும் ∠A = 90° என்பதால் △ABC ஒரு செங்கோண முக்கோணம் ஆகும்.",
        "eq": "Slope(AB) * Slope(AC) = (1)(-1) = -1 => AB perpendicular to AC => angle A = 90°",
        "math": {
          "latex": "m_{AB} \\cdot m_{AC} = (1)(-1) = -1 \\implies AB \\perp AC \\implies \\angle A = 90^\\circ",
          "display": true,
          "fallback": "Slope(AB) * Slope(AC) = (1)(-1) = -1 => AB perpendicular to AC => angle A = 90°"
        }
      },
      {
        "en": "Understand Deeply — Advantage of the slope method: Finding slopes avoids square roots completely and immediately pinpoints which vertex holds the 90° angle (here vertex A, the shared endpoint of AB and AC). Note that if a side were vertical, we would check for a horizontal partner instead of m1 * m2 = -1.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சாய்வு முறையின் சிறப்பு: வர்க்கமூலம் இன்றி எளிதாகச் செங்கோணம் அமைந்த முனையைக் (இங்கு AB மற்றும் AC-இன் பொது முனை A) கண்டறியலாம். ஒரு பக்கம் செங்குத்தாக இருந்தால் மட்டும் மற்ற பக்கம் கிடைமட்டமா எனப் பார்க்க வேண்டும்.",
        "eq": "Shared vertex of AB and AC is A => right angle at A(1, -4)",
        "math": {
          "latex": "AB \\perp AC \\implies \\text{right angle at } A(1, -4)",
          "display": true,
          "fallback": "Shared vertex of AB and AC is A => right angle at A(1, -4)"
        }
      }
    ],
    "answer": "Since m(AB) * m(AC) = (1)(-1) = -1, ∠A = 90° and △ABC is a right-angled triangle.",
    "answerTa": "m(AB) × m(AC) = (1)(-1) = -1 என்பதால் ∠A = 90°; எனவே △ABC ஒரு செங்கோண முக்கோணம் ஆகும்.",
    "answerMath": {
      "latex": "m_{AB} \\cdot m_{AC} = -1 \\implies \\angle A = 90^\\circ \\implies \\triangle ABC \\text{ is right-angled}",
      "display": true,
      "fallback": "Since m(AB) * m(AC) = (1)(-1) = -1, ∠A = 90° and △ABC is a right-angled triangle."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Computes three side slopes and identifies the perpendicular pair."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 219 / PDF p. 225, Tamil printed p. 226 / PDF p. 232.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-16",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.16",
      "ta": "எடுத்துக்காட்டு 5.16"
    },
    "title": {
      "en": "Analytic proof of the triangle midpoint theorem",
      "ta": "முக்கோண மையப்புள்ளி தேற்றத்தின் பகுமுறை நிரூபணம்"
    },
    "q": {
      "en": "Prove analytically that the line segment joining the mid-points of two sides of a triangle is parallel to the third side and is equal to half of its length.",
      "ta": "ஒரு முக்கோணத்தின் இரு பக்கங்களின் மையப்புள்ளிகளை இணைக்கும் கோட்டுத்துண்டானது, மூன்றாவது பக்கத்திற்கு இணையாகவும் மூன்றாவது பக்கத்தின் பாதியாகவும் இருக்கும் எனத் தொலைவு மற்றும் சாய்வு கருத்தைப் பயன்படுத்தி நிரூபிக்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Assign general coordinates P(a, b), Q(c, d), R(e, f) to the triangle vertices, find midpoints S of PQ and T of PR, then compare slopes and distances of ST and QR.",
        "ta": "விரைவுத் தீர்வு: முக்கோண முனைகளை P(a, b), Q(c, d), R(e, f) என எடுத்து, PQ, PR-இன் மையப்புள்ளிகள் S, T ஆகியவற்றைக் கண்டு, ST மற்றும் QR-இன் சாய்வுகளையும் நீளங்களையும் ஒப்பிடுக.",
        "eq": "Show Slope(ST) = Slope(QR) and ST = (1/2)QR",
        "math": {
          "latex": "\\text{To prove: } m_{ST} = m_{QR} \\quad \\text{and} \\quad ST = \\dfrac{1}{2}QR",
          "display": true,
          "fallback": "Show Slope(ST) = Slope(QR) and ST = (1/2)QR"
        }
      },
      {
        "en": "Find the coordinates of S (midpoint of PQ) and T (midpoint of PR) using the midpoint formula.",
        "ta": "மையப்புள்ளி சூத்திரத்தைப் பயன்படுத்தி PQ-இன் மையப்புள்ளி S மற்றும் PR-இன் மையப்புள்ளி T-ஐக் காண்க.",
        "eq": "S = ((a+c)/2, (b+d)/2), T = ((a+e)/2, (b+f)/2)",
        "math": {
          "latex": "S = \\left(\\dfrac{a + c}{2},\\, \\dfrac{b + d}{2}\\right), \\qquad T = \\left(\\dfrac{a + e}{2},\\, \\dfrac{b + f}{2}\\right)",
          "display": true,
          "fallback": "S = ((a+c)/2, (b+d)/2), T = ((a+e)/2, (b+f)/2)"
        }
      },
      {
        "en": "Compare the slopes of ST and QR: the terms a and b cancel, leaving identical slopes, so ST is parallel to QR.",
        "ta": "ST மற்றும் QR-இன் சாய்வுகளை ஒப்பிடுக: a, b உறுப்புகள் நீங்கி இரு சாய்வுகளும் சமமாகின்றன; எனவே ST || QR.",
        "eq": "Slope(ST) = ((b+f)/2 - (b+d)/2) / ((a+e)/2 - (a+c)/2) = (f - d)/(e - c) = Slope(QR) => ST || QR",
        "math": {
          "latex": "\\begin{aligned} m_{ST} &= \\dfrac{\\dfrac{b + f}{2} - \\dfrac{b + d}{2}}{\\dfrac{a + e}{2} - \\dfrac{a + c}{2}} = \\dfrac{\\dfrac{f - d}{2}}{\\dfrac{e - c}{2}} = \\dfrac{f - d}{e - c} \\\\ m_{QR} &= \\dfrac{f - d}{e - c} \\implies m_{ST} = m_{QR} \\implies ST \\parallel QR \\end{aligned}",
          "display": true,
          "fallback": "Slope(ST) = ((b+f)/2 - (b+d)/2) / ((a+e)/2 - (a+c)/2) = (f - d)/(e - c) = Slope(QR) => ST || QR"
        }
      },
      {
        "en": "Compute the length ST using the distance formula and factor out 1/2 to show ST = (1/2)QR.",
        "ta": "தொலைவு சூத்திரத்தைப் பயன்படுத்தி ST-இன் நீளத்தைக் கணக்கிட்டு 1/2-ஐப் பொதுவாக எடுத்து ST = (1/2)QR எனக் காட்டுக.",
        "eq": "ST = sqrt(((e-c)/2)^2 + ((f-d)/2)^2) = (1/2)*sqrt((e-c)^2 + (f-d)^2) = (1/2)QR",
        "math": {
          "latex": "\\begin{aligned} ST &= \\sqrt{\\left(\\dfrac{a + e}{2} - \\dfrac{a + c}{2}\\right)^2 + \\left(\\dfrac{b + f}{2} - \\dfrac{b + d}{2}\\right)^2} \\\\ &= \\sqrt{\\left(\\dfrac{e - c}{2}\\right)^2 + \\left(\\dfrac{f - d}{2}\\right)^2} \\\\ &= \\dfrac{1}{2}\\sqrt{(e - c)^2 + (f - d)^2} = \\dfrac{1}{2}QR \\end{aligned}",
          "display": true,
          "fallback": "ST = sqrt(((e-c)/2)^2 + ((f-d)/2)^2) = (1/2)*sqrt((e-c)^2 + (f-d)^2) = (1/2)QR"
        }
      },
      {
        "en": "Understand Deeply — Generality of coordinate proofs: Because P(a, b), Q(c, d), R(e, f) are completely arbitrary, the proof holds for every triangle in the plane. Even if QR is vertical (e = c), both ST and QR have x-difference 0, so both are vertical and hence still parallel.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பகுமுறை நிரூபணத்தின் பொதுமை: P, Q, R ஆகியவை எந்தவொரு பொதுப் புள்ளிகளாகவும் இருப்பதால் இந்த நிரூபணம் அனைத்து முக்கோணங்களுக்கும் பொருந்தும். QR செங்குத்தாக (e = c) இருந்தாலும் ST-ம் செங்குத்தாக அமைந்து இணையாகவே இருக்கும்.",
        "eq": "ST || QR and ST = (1/2)QR for all triangles PQR",
        "math": {
          "latex": "ST \\parallel QR \\quad \\text{and} \\quad ST = \\dfrac{1}{2}QR",
          "display": true,
          "fallback": "ST || QR and ST = (1/2)QR for all triangles PQR"
        }
      }
    ],
    "answer": "Proved: ST || QR and ST = (1/2)QR.",
    "answerTa": "நிரூபிக்கப்பட்டது: ST || QR மற்றும் ST = (1/2)QR.",
    "answerMath": {
      "latex": "ST \\parallel QR \\quad \\text{and} \\quad ST = \\dfrac{1}{2}QR",
      "display": true,
      "fallback": "Proved: ST || QR and ST = (1/2)QR."
    },
    "difficulty": {
      "level": "medium",
      "basis": "Symbolic analytic geometry proof using general coordinates, midpoints, slopes, and distances."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 220 / PDF p. 226, Tamil printed p. 226 / PDF p. 232.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-17",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.17",
      "ta": "எடுத்துக்காட்டு 5.17"
    },
    "title": {
      "en": "Lines through a point parallel to the coordinate axes",
      "ta": "ஆய அச்சுகளுக்கு இணையான நேர்க்கோடுகளின் சமன்பாடுகள்"
    },
    "q": {
      "en": "Find the equation of a straight line passing through (5, 7) and is (i) parallel to X axis (ii) parallel to Y axis.",
      "ta": "(5, 7) என்ற புள்ளி வழிச் செல்லும் மற்றும் (i) X-அச்சுக்கு இணையான (ii) Y-அச்சுக்கு இணையான நேர்க்கோட்டின் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Every line parallel to the X-axis has the form y = b, and every line parallel to the Y-axis has the form x = c. Match the constant to the given point (5, 7).",
        "ta": "விரைவுத் தீர்வு: X-அச்சுக்கு இணையான கோட்டின் சமன்பாடு y = b; Y-அச்சுக்கு இணையான கோட்டின் சமன்பாடு x = c. கொடுக்கப்பட்ட புள்ளி (5, 7)-ஐப் பிரதியிட்டு மாறிலிகளைக் காண்க.",
        "eq": "Parallel to X-axis: y = b; Parallel to Y-axis: x = c",
        "math": {
          "latex": "\\text{Parallel to } X\\text{-axis: } y = b, \\qquad \\text{Parallel to } Y\\text{-axis: } x = c",
          "display": true,
          "fallback": "Parallel to X-axis: y = b; Parallel to Y-axis: x = c"
        }
      },
      {
        "en": "For part (i), since the horizontal line y = b passes through (5, 7), we have b = 7, giving y = 7.",
        "ta": "பகுதி (i)-க்கு, y = b என்ற கோடு (5, 7) வழிச் செல்வதால் b = 7; எனவே சமன்பாடு y = 7.",
        "eq": "(i) y = 7",
        "math": {
          "latex": "\\text{(i) } y = b \\text{ passes through } (5, 7) \\implies b = 7 \\implies y = 7",
          "display": true,
          "fallback": "(i) y = 7"
        }
      },
      {
        "en": "For part (ii), since the vertical line x = c passes through (5, 7), we have c = 5, giving x = 5.",
        "ta": "பகுதி (ii)-க்கு, x = c என்ற கோடு (5, 7) வழிச் செல்வதால் c = 5; எனவே சமன்பாடு x = 5.",
        "eq": "(ii) x = 5",
        "math": {
          "latex": "\\text{(ii) } x = c \\text{ passes through } (5, 7) \\implies c = 5 \\implies x = 5",
          "display": true,
          "fallback": "(ii) x = 5"
        }
      },
      {
        "en": "Understand Deeply — Avoid swapping x and y: On a line parallel to the X-axis, x varies freely while the height y stays constant (y = 7). On a line parallel to the Y-axis, y varies freely while the horizontal position x stays constant (x = 5).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — x, y குழப்பத்தைத் தவிர்த்தல்: X-அச்சுக்கு இணையான கோட்டில் x மாறினாலும் உயரம் y = 7 மாறாது. Y-அச்சுக்கு இணையான கோட்டில் y மாறினாலும் கிடைமட்ட நிலை x = 5 மாறாது.",
        "eq": "Horizontal: y constant (y = 7); Vertical: x constant (x = 5)",
        "math": {
          "latex": "(5, 7) \\in \\{y = 7\\} \\cap \\{x = 5\\}",
          "display": true,
          "fallback": "Horizontal: y constant (y = 7); Vertical: x constant (x = 5)"
        }
      }
    ],
    "answer": "(i) y = 7; (ii) x = 5",
    "answerTa": "(i) y = 7; (ii) x = 5",
    "answerMath": {
      "latex": "\\text{(i) } y = 7, \\qquad \\text{(ii) } x = 5",
      "display": true,
      "fallback": "(i) y = 7; (ii) x = 5"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct identification of horizontal and vertical line equations through a point."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 222 / PDF p. 228, Tamil printed p. 229 / PDF p. 235.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-18",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.18",
      "ta": "எடுத்துக்காட்டு 5.18"
    },
    "title": {
      "en": "Equation of a line in slope-intercept form",
      "ta": "சாய்வு–வெட்டுத்துண்டு வடிவில் நேர்க்கோட்டின் சமன்பாடு"
    },
    "q": {
      "en": "Find the equation of a straight line whose (i) slope is 5 and y intercept is -9 (ii) inclination is 45° and y intercept is 11.",
      "ta": "(i) சாய்வு 5 மற்றும் y வெட்டுத்துண்டு -9 (ii) சாய்வுக் கோணம் 45° மற்றும் y வெட்டுத்துண்டு 11 ஆகியவற்றைக் கொண்ட நேர்க்கோடுகளின் சமன்பாடுகளைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Use the slope-intercept form y = mx + c; in part (ii), first obtain m = tan(theta) before substituting.",
        "ta": "விரைவுத் தீர்வு: சாய்வு–வெட்டுத்துண்டு வடிவம் y = mx + c-ஐப் பயன்படுத்துக; பகுதி (ii)-இல் முதலில் m = tan θ மூலம் சாய்வைக் காண்க.",
        "eq": "y = mx + c, with m = tan(theta)",
        "math": {
          "latex": "y = mx + c, \\qquad m = \\tan\\theta",
          "display": true,
          "fallback": "y = mx + c, with m = tan(theta)"
        }
      },
      {
        "en": "For part (i), substitute m = 5 and c = -9 into y = mx + c and rewrite in standard form.",
        "ta": "பகுதி (i)-க்கு, m = 5 மற்றும் c = -9 என y = mx + c-இல் பிரதியிட்டு பொது வடிவில் எழுதுக.",
        "eq": "y = 5x - 9 => 5x - y - 9 = 0",
        "math": {
          "latex": "\\text{(i) } y = 5x + (-9) \\implies y = 5x - 9 \\implies 5x - y - 9 = 0",
          "display": true,
          "fallback": "y = 5x - 9 => 5x - y - 9 = 0"
        }
      },
      {
        "en": "For part (ii), find m = tan 45° = 1, then substitute m = 1 and c = 11 into y = mx + c.",
        "ta": "பகுதி (ii)-க்கு, m = tan 45° = 1 எனக் கண்டு, c = 11 உடன் y = mx + c-இல் பிரதியிடுக.",
        "eq": "m = tan(45°) = 1 => y = x + 11 => x - y + 11 = 0",
        "math": {
          "latex": "\\begin{aligned} \\text{(ii) } m &= \\tan 45^\\circ = 1 \\\\ y &= 1\\cdot x + 11 \\implies x - y + 11 = 0 \\end{aligned}",
          "display": true,
          "fallback": "m = tan(45°) = 1 => y = x + 11 => x - y + 11 = 0"
        }
      },
      {
        "en": "Understand Deeply — Checking y-intercepts in general form: Setting x = 0 in 5x - y - 9 = 0 gives y = -9, and setting x = 0 in x - y + 11 = 0 gives y = 11, confirming both y-intercepts.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — y-வெட்டுத்துண்டு சரிபார்ப்பு: 5x - y - 9 = 0-இல் x = 0 எனில் y = -9; x - y + 11 = 0-இல் x = 0 எனில் y = 11 என இரு வெட்டுத்துண்டுகளும் உறுதியாகின்றன.",
        "eq": "At x = 0: y = -9 and y = 11",
        "math": {
          "latex": "x = 0 \\implies y = -9 \\text{ in (i)}, \\qquad y = 11 \\text{ in (ii)}",
          "display": true,
          "fallback": "At x = 0: y = -9 and y = 11"
        }
      }
    ],
    "answer": "(i) 5x - y - 9 = 0; (ii) x - y + 11 = 0",
    "answerTa": "(i) 5x - y - 9 = 0; (ii) x - y + 11 = 0",
    "answerMath": {
      "latex": "\\text{(i) } 5x - y - 9 = 0, \\qquad \\text{(ii) } x - y + 11 = 0",
      "display": true,
      "fallback": "(i) 5x - y - 9 = 0; (ii) x - y + 11 = 0"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct substitution into y = mx + c with one tangent evaluation."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 222 / PDF p. 228, Tamil printed p. 229 / PDF p. 235.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-19",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.19",
      "ta": "எடுத்துக்காட்டு 5.19"
    },
    "title": {
      "en": "Finding slope and y-intercept from general form",
      "ta": "பொது வடிவ சமன்பாட்டிலிருந்து சாய்வு மற்றும் y-வெட்டுத்துண்டு காணுதல்"
    },
    "q": {
      "en": "Calculate the slope and y intercept of the straight line 8x - 7y + 6 = 0.",
      "ta": "8x - 7y + 6 = 0 என்ற நேர்க்கோட்டின் சாய்வு மற்றும் y-வெட்டுத்துண்டு ஆகியவற்றைக் கணக்கிடுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Rearrange the given equation into slope-intercept form y = mx + c and read off the slope m and y-intercept c directly.",
        "ta": "விரைவுத் தீர்வு: கொடுக்கப்பட்ட சமன்பாட்டை y = mx + c என்ற சாய்வு–வெட்டுத்துண்டு வடிவிற்கு மாற்றி, சாய்வு m மற்றும் y-வெட்டுத்துண்டு c ஆகியவற்றை நேரிடையாகப் பெறுக.",
        "eq": "ax + by + c = 0 => y = mx + c",
        "math": {
          "latex": "8x - 7y + 6 = 0 \\longrightarrow y = mx + c",
          "display": true,
          "fallback": "ax + by + c = 0 => y = mx + c"
        }
      },
      {
        "en": "Isolate 7y on one side and divide every term by 7.",
        "ta": "7y உறுப்பைத் தனியாகப் பிரித்து அனைத்து உறுப்புகளையும் 7-ஆல் வகுக்கவும்.",
        "eq": "7y = 8x + 6 => y = (8/7)x + 6/7",
        "math": {
          "latex": "\\begin{aligned} 8x - 7y + 6 &= 0 \\\\ 7y &= 8x + 6 \\\\ y &= \\dfrac{8}{7}x + \\dfrac{6}{7} \\end{aligned}",
          "display": true,
          "fallback": "7y = 8x + 6 => y = (8/7)x + 6/7"
        }
      },
      {
        "en": "Compare y = (8/7)x + 6/7 with y = mx + c to read the slope and y-intercept.",
        "ta": "y = (8/7)x + 6/7-ஐ y = mx + c உடன் ஒப்பிட்டு சாய்வு மற்றும் y-வெட்டுத்துண்டை எழுதுக.",
        "eq": "m = 8/7, c = 6/7",
        "math": {
          "latex": "m = \\dfrac{8}{7}, \\qquad c = \\dfrac{6}{7}",
          "display": true,
          "fallback": "m = 8/7, c = 6/7"
        }
      },
      {
        "en": "Understand Deeply — Cross-check with general-form formulas: For ax + by + d = 0 (here a = 8, b = -7, d = 6), the slope is -a/b = -8/(-7) = 8/7 and the y-intercept is -d/b = -6/(-7) = 6/7, matching our rearrangement.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொது வடிவ சூத்திர சரிபார்ப்பு: ax + by + d = 0 வடிவில் a = 8, b = -7, d = 6 என்பதால் சாய்வு -a/b = 8/7 மற்றும் y-வெட்டுத்துண்டு -d/b = 6/7 என ஒரே விடை கிடைக்கிறது.",
        "eq": "m = -a/b = 8/7; c = -d/b = 6/7",
        "math": {
          "latex": "m = -\\dfrac{a}{b} = -\\dfrac{8}{-7} = \\dfrac{8}{7}, \\qquad c = -\\dfrac{d}{b} = -\\dfrac{6}{-7} = \\dfrac{6}{7}",
          "display": true,
          "fallback": "m = -a/b = 8/7; c = -d/b = 6/7"
        }
      }
    ],
    "answer": "Slope m = 8/7, y-intercept c = 6/7",
    "answerTa": "சாய்வு m = 8/7, y-வெட்டுத்துண்டு c = 6/7",
    "answerMath": {
      "latex": "m = \\dfrac{8}{7}, \\qquad c = \\dfrac{6}{7}",
      "display": true,
      "fallback": "Slope m = 8/7, y-intercept c = 6/7"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Simple algebraic rearrangement of a linear equation into y = mx + c."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 223 / PDF p. 229, Tamil printed p. 230 / PDF p. 236.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-20",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.20",
      "ta": "எடுத்துக்காட்டு 5.20"
    },
    "title": {
      "en": "Linear relation between Celsius and Fahrenheit temperatures",
      "ta": "செல்சியஸ் மற்றும் பாரன்ஹீட் வெப்பநிலைகளின் நேர்க்கோட்டுத் தொடர்பு"
    },
    "q": {
      "en": "The graph relates temperatures y (in Fahrenheit degree) to temperatures x (in Celsius degree), passing through (0, 32) and (20, 68). (a) Find the slope and y intercept. (b) Write an equation of the line. (c) What is the mean temperature of the earth in Fahrenheit degree if its mean temperature is 25° Celsius?",
      "ta": "வரைபடமானது y-அச்சில் பாரன்ஹீட் டிகிரி வெப்பநிலையையும் x-அச்சில் செல்சியஸ் டிகிரி வெப்பநிலையையும் குறிக்கிறது; கோடு (0, 32) மற்றும் (20, 68) வழிச் செல்கிறது. (a) கோட்டின் சாய்வு மற்றும் y-வெட்டுத்துண்டு காண்க. (b) கோட்டின் சமன்பாட்டை எழுதுக. (c) பூமியின் சராசரி வெப்பநிலை 25° செல்சியஸாக இருக்கும்போது பூமியின் சராசரி வெப்பநிலையைப் பாரன்ஹீட்டில் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Use the two graph points (0, 32) and (20, 68) to find the slope and y-intercept, write y = mx + c, and substitute x = 25 to get the Fahrenheit temperature.",
        "ta": "விரைவுத் தீர்வு: வரைபடப் புள்ளிகள் (0, 32) மற்றும் (20, 68) கொண்டு சாய்வு மற்றும் y-வெட்டுத்துண்டைக் கண்டு, y = mx + c சமன்பாட்டை எழுதி, x = 25 எனப் பிரதியிடுக.",
        "eq": "m = (y2 - y1)/(x2 - x1), y = mx + c, evaluate at x = 25",
        "math": {
          "latex": "m = \\dfrac{y_2 - y_1}{x_2 - x_1}, \\qquad y = mx + c",
          "display": true,
          "fallback": "m = (y2 - y1)/(x2 - x1), y = mx + c, evaluate at x = 25"
        }
      },
      {
        "en": "For part (a), compute the slope from (0, 32) and (20, 68), and read the y-intercept directly from (0, 32).",
        "ta": "பகுதி (a)-க்கு (0, 32) மற்றும் (20, 68) கொண்டு சாய்வைக் கணக்கிட்டு, (0, 32)-இலிருந்து y-வெட்டுத்துண்டு 32 எனப் பெறுக.",
        "eq": "m = (68 - 32)/(20 - 0) = 36/20 = 9/5 = 1.8; y-intercept c = 32",
        "math": {
          "latex": "\\begin{aligned} m &= \\dfrac{68 - 32}{20 - 0} = \\dfrac{36}{20} = \\dfrac{9}{5} = 1.8 \\\\ \\text{Line crosses } Y\\text{-axis at } (0, 32) &\\implies c = 32 \\end{aligned}",
          "display": true,
          "fallback": "m = (68 - 32)/(20 - 0) = 36/20 = 9/5 = 1.8; y-intercept c = 32"
        }
      },
      {
        "en": "For part (b), substitute m = 9/5 and c = 32 into y = mx + c.",
        "ta": "பகுதி (b)-க்கு m = 9/5 மற்றும் c = 32 என y = mx + c-இல் பிரதியிடுக.",
        "eq": "y = (9/5)x + 32",
        "math": {
          "latex": "y = \\dfrac{9}{5}x + 32",
          "display": true,
          "fallback": "y = (9/5)x + 32"
        }
      },
      {
        "en": "For part (c), substitute x = 25 into y = (9/5)x + 32 to find the Fahrenheit temperature.",
        "ta": "பகுதி (c)-க்கு x = 25 என y = (9/5)x + 32-இல் பிரதியிட்டு பாரன்ஹீட் வெப்பநிலையைக் காண்க.",
        "eq": "y = (9/5)(25) + 32 = 45 + 32 = 77° F",
        "math": {
          "latex": "y = \\dfrac{9}{5}(25) + 32 = 45 + 32 = 77^\\circ\\text{F}",
          "display": true,
          "fallback": "y = (9/5)(25) + 32 = 45 + 32 = 77° F"
        }
      },
      {
        "en": "Understand Deeply — Physical meaning of slope and intercept: The y-intercept 32 is the freezing point of water (0°C = 32°F), and the slope 9/5 = 1.8 means every 1°C rise equals a 1.8°F rise. Checking water's boiling point: x = 100 gives y = (9/5)(100) + 32 = 212°F.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இயற்பியல் பொருள்: y-வெட்டுத்துண்டு 32 என்பது நீரின் உறைநிலை (0°C = 32°F); சாய்வு 9/5 = 1.8 என்பது ஒவ்வொரு 1°C உயர்விற்கும் 1.8°F உயர்வைக் குறிக்கிறது. x = 100°C-இல் y = 212°F (கொதிநிலை) எனச் சரியாகப் பொருந்துகிறது.",
        "eq": "At x = 100°C: y = (9/5)(100) + 32 = 212°F",
        "math": {
          "latex": "x = 100^\\circ\\text{C} \\implies y = \\dfrac{9}{5}(100) + 32 = 212^\\circ\\text{F}",
          "display": true,
          "fallback": "At x = 100°C: y = (9/5)(100) + 32 = 212°F"
        }
      }
    ],
    "answer": "(a) Slope = 9/5 (or 1.8), y-intercept = 32; (b) y = (9/5)x + 32; (c) 77°F",
    "answerTa": "(a) சாய்வு = 9/5 (அல்லது 1.8), y-வெட்டுத்துண்டு = 32; (b) y = (9/5)x + 32; (c) 77°F",
    "answerMath": {
      "latex": "\\text{(a) } m = \\dfrac{9}{5},\\; c = 32; \\quad \\text{(b) } y = \\dfrac{9}{5}x + 32; \\quad \\text{(c) } 77^\\circ\\text{F}",
      "display": true,
      "fallback": "(a) Slope = 9/5 (or 1.8), y-intercept = 32; (b) y = (9/5)x + 32; (c) 77°F"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Three-part linear modelling application using slope-intercept form."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 223 / PDF p. 229, Tamil printed p. 230 / PDF p. 236.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-21",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.21",
      "ta": "எடுத்துக்காட்டு 5.21"
    },
    "title": {
      "en": "Equation of a line in point-slope form",
      "ta": "புள்ளி–சாய்வு வடிவில் நேர்க்கோட்டின் சமன்பாடு"
    },
    "q": {
      "en": "Find the equation of a line passing through the point (3, -4) and having slope -5/7.",
      "ta": "(3, -4) என்ற புள்ளி வழிச் செல்வதும், -5/7-ஐச் சாய்வாகக் கொண்டதுமான நேர்க்கோட்டின் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Substitute (x1, y1) = (3, -4) and m = -5/7 into the point-slope formula y - y1 = m(x - x1) and clear the denominator.",
        "ta": "விரைவுத் தீர்வு: (x1, y1) = (3, -4) மற்றும் m = -5/7 ஆகியவற்றைப் புள்ளி–சாய்வு வடிவம் y - y1 = m(x - x1)-இல் பிரதியிட்டுப் பகுதியை நீக்கிச் சுருக்குக.",
        "eq": "y - y1 = m(x - x1)",
        "math": {
          "latex": "y - y_1 = m(x - x_1)",
          "display": true,
          "fallback": "y - y1 = m(x - x1)"
        }
      },
      {
        "en": "Substitute x1 = 3, y1 = -4, and m = -5/7 carefully noting that y - (-4) = y + 4.",
        "ta": "x1 = 3, y1 = -4, m = -5/7 எனப் பிரதியிடுக; y - (-4) = y + 4 என்பதைக் கவனிக்கவும்.",
        "eq": "y + 4 = (-5/7)(x - 3)",
        "math": {
          "latex": "y - (-4) = -\\dfrac{5}{7}(x - 3) \\implies y + 4 = -\\dfrac{5}{7}(x - 3)",
          "display": true,
          "fallback": "y + 4 = (-5/7)(x - 3)"
        }
      },
      {
        "en": "Multiply both sides by 7 and collect all terms on one side.",
        "ta": "இருபுறமும் 7-ஆல் பெருக்கி அனைத்து உறுப்புகளையும் ஒரே பக்கத்தில் கொண்டு வருக.",
        "eq": "7(y + 4) = -5(x - 3) => 7y + 28 = -5x + 15 => 5x + 7y + 13 = 0",
        "math": {
          "latex": "\\begin{aligned} 7(y + 4) &= -5(x - 3) \\\\ 7y + 28 &= -5x + 15 \\\\ 5x + 7y + 13 &= 0 \\end{aligned}",
          "display": true,
          "fallback": "7(y + 4) = -5(x - 3) => 7y + 28 = -5x + 15 => 5x + 7y + 13 = 0"
        }
      },
      {
        "en": "Understand Deeply — Double verification: Plugging (3, -4) into 5x + 7y + 13 gives 15 - 28 + 13 = 0 (point confirmed), and the slope is -a/b = -5/7 (slope confirmed).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இருவழிச் சரிபார்ப்பு: 5x + 7y + 13 = 0-இல் (3, -4)-ஐப் பிரதியிட 15 - 28 + 13 = 0; மேலும் சாய்வு -a/b = -5/7 என இரு நிபந்தனைகளும் உறுதியாகின்றன.",
        "eq": "Check: 5(3) + 7(-4) + 13 = 15 - 28 + 13 = 0; m = -5/7",
        "math": {
          "latex": "\\text{Check: } 5(3) + 7(-4) + 13 = 0, \\qquad m = -\\dfrac{5}{7}",
          "display": true,
          "fallback": "Check: 5(3) + 7(-4) + 13 = 15 - 28 + 13 = 0; m = -5/7"
        }
      }
    ],
    "answer": "5x + 7y + 13 = 0",
    "answerTa": "5x + 7y + 13 = 0",
    "answerMath": {
      "latex": "5x + 7y + 13 = 0",
      "display": true,
      "fallback": "5x + 7y + 13 = 0"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct application of the point-slope form with a negative fractional slope."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 224 / PDF p. 230, Tamil printed p. 231 / PDF p. 237.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-22",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.22",
      "ta": "எடுத்துக்காட்டு 5.22"
    },
    "title": {
      "en": "Line through a point perpendicular to a segment",
      "ta": "கொடுக்கப்பட்ட புள்ளி வழிச் செல்லும் செங்குத்துக் கோட்டின் சமன்பாடு"
    },
    "q": {
      "en": "Find the equation of a line passing through the point A(1, 4) and perpendicular to the line joining points (2, 5) and (4, 7).",
      "ta": "A(1, 4) என்ற புள்ளி வழிச் செல்வதும், (2, 5) மற்றும் (4, 7) என்ற புள்ளிகளை இணைக்கும் கோட்டிற்குச் செங்குத்தானதுமான நேர்க்கோட்டின் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Find the slope of the line joining B(2, 5) and C(4, 7), take its negative reciprocal for the perpendicular slope m, and apply point-slope form at A(1, 4).",
        "ta": "விரைவுத் தீர்வு: B(2, 5) மற்றும் C(4, 7) இணைக்கும் கோட்டின் சாய்வைக் கண்டு, அதன் எதிர் தலைகீழியைச் செங்குத்துக் கோட்டின் சாய்வாக எடுத்து A(1, 4)-இல் புள்ளி–சாய்வு வடிவைப் பயன்படுத்துக.",
        "eq": "m_BC -> m = -1/m_BC -> y - y1 = m(x - x1)",
        "math": {
          "latex": "m_{BC} = \\dfrac{y_2 - y_1}{x_2 - x_1}, \\qquad m \\cdot m_{BC} = -1, \\qquad y - y_1 = m(x - x_1)",
          "display": true,
          "fallback": "m_BC -> m = -1/m_BC -> y - y1 = m(x - x1)"
        }
      },
      {
        "en": "Compute the slope of BC and deduce the slope m of the required perpendicular line.",
        "ta": "BC-யின் சாய்வைக் கணக்கிட்டு, அதற்குச் செங்குத்தான கோட்டின் சாய்வு m-ஐக் காண்க.",
        "eq": "Slope(BC) = (7 - 5)/(4 - 2) = 2/2 = 1; m * 1 = -1 => m = -1",
        "math": {
          "latex": "\\begin{aligned} m_{BC} &= \\dfrac{7 - 5}{4 - 2} = \\dfrac{2}{2} = 1 \\\\ m \\cdot 1 &= -1 \\implies m = -1 \\end{aligned}",
          "display": true,
          "fallback": "Slope(BC) = (7 - 5)/(4 - 2) = 2/2 = 1; m * 1 = -1 => m = -1"
        }
      },
      {
        "en": "Use the point-slope form with A(1, 4) and m = -1.",
        "ta": "A(1, 4) மற்றும் m = -1 கொண்டு புள்ளி–சாய்வு வடிவில் சமன்பாட்டை எழுதுக.",
        "eq": "y - 4 = -1(x - 1) => y - 4 = -x + 1 => x + y - 5 = 0",
        "math": {
          "latex": "\\begin{aligned} y - 4 &= -1(x - 1) \\\\ y - 4 &= -x + 1 \\\\ x + y - 5 &= 0 \\end{aligned}",
          "display": true,
          "fallback": "y - 4 = -1(x - 1) => y - 4 = -x + 1 => x + y - 5 = 0"
        }
      },
      {
        "en": "Understand Deeply — Geometric verification: Line BC has inclination 45° (slope +1), so any line perpendicular to BC has inclination 135° (slope -1). All points on x + y = 5 satisfy this slope, and A(1, 4) satisfies 1 + 4 = 5.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வடிவியல் சரிபார்ப்பு: BC கோட்டின் சாய்வு +1 (45° கோணம்) என்பதால் அதற்குச் செங்குத்துக் கோட்டின் சாய்வு -1 (135° கோணம்). x + y = 5-இல் A(1, 4) பிரதியிட 1 + 4 = 5 எனப் பொருந்துகிறது.",
        "eq": "Check: 1 + 4 - 5 = 0 and m = -1",
        "math": {
          "latex": "\\text{Check: } 1 + 4 - 5 = 0 \\quad \\text{and} \\quad m = -1 \\implies m \\cdot m_{BC} = -1",
          "display": true,
          "fallback": "Check: 1 + 4 - 5 = 0 and m = -1"
        }
      }
    ],
    "answer": "x + y - 5 = 0",
    "answerTa": "x + y - 5 = 0",
    "answerMath": {
      "latex": "x + y - 5 = 0",
      "display": true,
      "fallback": "x + y - 5 = 0"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Combines two-point slope, perpendicularity condition, and point-slope form."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 224 / PDF p. 230, Tamil printed p. 231 / PDF p. 237.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-23",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.23",
      "ta": "எடுத்துக்காட்டு 5.23"
    },
    "title": {
      "en": "Equation of a line in two-point form",
      "ta": "இரு புள்ளி வடிவில் நேர்க்கோட்டின் சமன்பாடு"
    },
    "q": {
      "en": "Find the equation of a straight line passing through (5, -3) and (7, -4).",
      "ta": "(5, -3) மற்றும் (7, -4) என்ற இரு புள்ளிகள் வழிச் செல்லும் நேர்க்கோட்டின் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Substitute (x1, y1) = (5, -3) and (x2, y2) = (7, -4) into the two-point form (y - y1)/(y2 - y1) = (x - x1)/(x2 - x1) and cross-multiply.",
        "ta": "விரைவுத் தீர்வு: (5, -3) மற்றும் (7, -4) புள்ளிகளை இரு புள்ளி வடிவம் (y - y1)/(y2 - y1) = (x - x1)/(x2 - x1)-இல் பிரதியிட்டு குறுக்குப் பெருக்கல் செய்க.",
        "eq": "(y - y1)/(y2 - y1) = (x - x1)/(x2 - x1)",
        "math": {
          "latex": "\\dfrac{y - y_1}{y_2 - y_1} = \\dfrac{x - x_1}{x_2 - x_1}",
          "display": true,
          "fallback": "(y - y1)/(y2 - y1) = (x - x1)/(x2 - x1)"
        }
      },
      {
        "en": "Substitute the coordinates of both points and simplify the denominators.",
        "ta": "இரு புள்ளிகளின் ஆயத்தொலைகளையும் பிரதியிட்டுப் பகுதிகளைச் சுருக்குக.",
        "eq": "(y + 3)/(-4 + 3) = (x - 5)/(7 - 5) => (y + 3)/(-1) = (x - 5)/2",
        "math": {
          "latex": "\\dfrac{y - (-3)}{-4 - (-3)} = \\dfrac{x - 5}{7 - 5} \\implies \\dfrac{y + 3}{-1} = \\dfrac{x - 5}{2}",
          "display": true,
          "fallback": "(y + 3)/(-4 + 3) = (x - 5)/(7 - 5) => (y + 3)/(-1) = (x - 5)/2"
        }
      },
      {
        "en": "Cross-multiply and arrange in standard general form ax + by + c = 0.",
        "ta": "குறுக்குப் பெருக்கல் செய்து பொது வடிவம் ax + by + c = 0-இல் எழுதுக.",
        "eq": "2(y + 3) = -1(x - 5) => 2y + 6 = -x + 5 => x + 2y + 1 = 0",
        "math": {
          "latex": "\\begin{aligned} 2(y + 3) &= -1(x - 5) \\\\ 2y + 6 &= -x + 5 \\\\ x + 2y + 1 &= 0 \\end{aligned}",
          "display": true,
          "fallback": "2(y + 3) = -1(x - 5) => 2y + 6 = -x + 5 => x + 2y + 1 = 0"
        }
      },
      {
        "en": "Understand Deeply — Verify both points: Substituting (5, -3) gives 5 + 2(-3) + 1 = 0, and substituting (7, -4) gives 7 + 2(-4) + 1 = 0. Because two distinct points uniquely determine a straight line, x + 2y + 1 = 0 is guaranteed exact.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு புள்ளிச் சரிபார்ப்பு: (5, -3)-ஐப் பிரதியிட 5 - 6 + 1 = 0; (7, -4)-ஐப் பிரதியிட 7 - 8 + 1 = 0. இரு வெவ்வேறு புள்ளிகள் ஒரே ஒரு நேர்க்கோட்டைத் தீர்மானிப்பதால் விடை முற்றிலும் சரியானது.",
        "eq": "Check: 5 + 2(-3) + 1 = 0 and 7 + 2(-4) + 1 = 0",
        "math": {
          "latex": "\\text{Check: } 5 + 2(-3) + 1 = 0, \\qquad 7 + 2(-4) + 1 = 0",
          "display": true,
          "fallback": "Check: 5 + 2(-3) + 1 = 0 and 7 + 2(-4) + 1 = 0"
        }
      }
    ],
    "answer": "x + 2y + 1 = 0",
    "answerTa": "x + 2y + 1 = 0",
    "answerMath": {
      "latex": "x + 2y + 1 = 0",
      "display": true,
      "fallback": "x + 2y + 1 = 0"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct application of the two-point straight-line equation formula."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 224 / PDF p. 230, Tamil printed p. 232 / PDF p. 238.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-24",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.24",
      "ta": "எடுத்துக்காட்டு 5.24"
    },
    "title": {
      "en": "Equation of a rod joining two building terraces",
      "ta": "இரு கட்டடங்களின் மேற்புறங்களை இணைக்கும் கம்பியின் சமன்பாடு"
    },
    "q": {
      "en": "Two buildings of different heights are located at opposite sides of each other. If a heavy rod is attached joining the terrace of the buildings from (6, 10) to (14, 12), find the equation of the rod joining the buildings.",
      "ta": "வெவ்வேறு உயரங்கள் கொண்ட இரண்டு கட்டடங்கள் ஒன்றுக்கொன்று எதிரெதிராக உள்ளன. ஒரு கனமான கம்பியானது கட்டடங்களின் மேற்புறங்களை (6, 10) என்ற புள்ளியிலிருந்து (14, 12) என்ற புள்ளி வரை இணைக்கிறது எனில், கம்பியின் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Model the rod as the straight line through A(6, 10) and B(14, 12), and apply the two-point form.",
        "ta": "விரைவுத் தீர்வு: கம்பியை A(6, 10) மற்றும் B(14, 12) புள்ளிகள் வழிச் செல்லும் நேர்க்கோடாகக் கருதி இரு புள்ளி வடிவைப் பயன்படுத்துக.",
        "eq": "(y - y1)/(y2 - y1) = (x - x1)/(x2 - x1)",
        "math": {
          "latex": "\\dfrac{y - y_1}{y_2 - y_1} = \\dfrac{x - x_1}{x_2 - x_1}",
          "display": true,
          "fallback": "(y - y1)/(y2 - y1) = (x - x1)/(x2 - x1)"
        }
      },
      {
        "en": "Substitute A(6, 10) and B(14, 12) into the two-point equation and simplify denominators.",
        "ta": "A(6, 10) மற்றும் B(14, 12)-ஐ இரு புள்ளி சமன்பாட்டில் பிரதியிட்டுப் பகுதிகளைச் சுருக்குக.",
        "eq": "(y - 10)/(12 - 10) = (x - 6)/(14 - 6) => (y - 10)/2 = (x - 6)/8",
        "math": {
          "latex": "\\dfrac{y - 10}{12 - 10} = \\dfrac{x - 6}{14 - 6} \\implies \\dfrac{y - 10}{2} = \\dfrac{x - 6}{8}",
          "display": true,
          "fallback": "(y - 10)/(12 - 10) = (x - 6)/(14 - 6) => (y - 10)/2 = (x - 6)/8"
        }
      },
      {
        "en": "Multiply both sides by 8 (or cancel 2 first) and write the equation in general form.",
        "ta": "இருபுறமும் 8-ஆல் பெருக்கி (அல்லது 2-ஆல் சுருக்கி) பொது வடிவில் எழுதுக.",
        "eq": "4(y - 10) = x - 6 => 4y - 40 = x - 6 => x - 4y + 34 = 0",
        "math": {
          "latex": "\\begin{aligned} 4(y - 10) &= x - 6 \\\\ 4y - 40 &= x - 6 \\\\ x - 4y + 34 &= 0 \\end{aligned}",
          "display": true,
          "fallback": "4(y - 10) = x - 6 => 4y - 40 = x - 6 => x - 4y + 34 = 0"
        }
      },
      {
        "en": "Understand Deeply — Checking both terrace endpoints: At A(6, 10), 6 - 4(10) + 34 = 0; at B(14, 12), 14 - 4(12) + 34 = 0. The slope is 1/4, showing the rod rises 1 unit vertically for every 4 units horizontally across the gap.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு முனைச் சரிபார்ப்பு: A(6, 10)-இல் 6 - 40 + 34 = 0; B(14, 12)-இல் 14 - 48 + 34 = 0. சாய்வு 1/4 என்பது ஒவ்வொரு 4 அலகு கிடைமட்டத் தொலைவிற்கும் கம்பி 1 அலகு உயர்கிறது என்பதைக் காட்டுகிறது.",
        "eq": "Check: 6 - 40 + 34 = 0 and 14 - 48 + 34 = 0",
        "math": {
          "latex": "\\text{Check: } 6 - 4(10) + 34 = 0, \\qquad 14 - 4(12) + 34 = 0",
          "display": true,
          "fallback": "Check: 6 - 40 + 34 = 0 and 14 - 48 + 34 = 0"
        }
      }
    ],
    "answer": "x - 4y + 34 = 0",
    "answerTa": "x - 4y + 34 = 0",
    "answerMath": {
      "latex": "x - 4y + 34 = 0",
      "display": true,
      "fallback": "x - 4y + 34 = 0"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Word-problem application of the two-point straight-line equation."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 225 / PDF p. 231, Tamil printed p. 232 / PDF p. 238.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-25",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.25",
      "ta": "எடுத்துக்காட்டு 5.25"
    },
    "title": {
      "en": "Line with intercepts equal in magnitude and opposite in sign",
      "ta": "சம அளவும் எதிர்க்குறியும் கொண்ட வெட்டுத்துண்டுகள் உள்ள நேர்க்கோடு"
    },
    "q": {
      "en": "Find the equation of a line which passes through (5, 7) and makes intercepts on the axes equal in magnitude but opposite in sign.",
      "ta": "(5, 7) என்ற புள்ளி வழிச் செல்வதும், ஆய அச்சுகளின் மீது சம அளவும் எதிர்க்குறியும் கொண்ட வெட்டுத்துண்டுகளை ஏற்படுத்துவதுமான நேர்க்கோட்டின் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Use intercept form x/a + y/b = 1 with b = -a, simplify to x - y = a, and substitute (5, 7) to find a.",
        "ta": "விரைவுத் தீர்வு: வெட்டுத்துண்டு வடிவம் x/a + y/b = 1-இல் b = -a எனப் பிரதியிட்டு x - y = a எனப் பெற்று, (5, 7) வழியாக a-இன் மதிப்பைக் காண்க.",
        "eq": "x/a + y/(-a) = 1 => x - y = a",
        "math": {
          "latex": "\\dfrac{x}{a} + \\dfrac{y}{b} = 1 \\quad \\text{with } b = -a \\implies \\dfrac{x}{a} - \\dfrac{y}{a} = 1 \\implies x - y = a",
          "display": true,
          "fallback": "x/a + y/(-a) = 1 => x - y = a"
        }
      },
      {
        "en": "Since the line x - y = a passes through (5, 7), substitute x = 5 and y = 7 to determine a.",
        "ta": "x - y = a என்ற கோடு (5, 7) வழிச் செல்வதால் x = 5, y = 7 எனப் பிரதியிட்டு a காண்க.",
        "eq": "5 - 7 = a => a = -2",
        "math": {
          "latex": "5 - 7 = a \\implies a = -2",
          "display": true,
          "fallback": "5 - 7 = a => a = -2"
        }
      },
      {
        "en": "Substitute a = -2 back into x - y = a and rewrite in general form.",
        "ta": "a = -2 என்பதை x - y = a-இல் பிரதியிட்டு பொது வடிவில் எழுதுக.",
        "eq": "x - y = -2 => x - y + 2 = 0",
        "math": {
          "latex": "x - y = -2 \\implies x - y + 2 = 0",
          "display": true,
          "fallback": "x - y = -2 => x - y + 2 = 0"
        }
      },
      {
        "en": "Understand Deeply — Intercept verification: Setting y = 0 gives x-intercept a = -2; setting x = 0 gives y-intercept b = +2. They have equal magnitude 2 and opposite signs, and every such line has slope +1 (inclination 45°).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வெட்டுத்துண்டுச் சரிபார்ப்பு: y = 0 எனில் x-வெட்டுத்துண்டு a = -2; x = 0 எனில் y-வெட்டுத்துண்டு b = +2. இரண்டும் சம அளவு (2) மற்றும் எதிர்க்குறி கொண்டவை; இத்தகைய கோடுகளின் சாய்வு எப்போதும் +1 ஆகும்.",
        "eq": "x-intercept = -2, y-intercept = +2; |a| = |b| = 2, b = -a",
        "math": {
          "latex": "\\dfrac{x}{-2} + \\dfrac{y}{2} = 1 \\implies a = -2,\\; b = 2",
          "display": true,
          "fallback": "x-intercept = -2, y-intercept = +2; |a| = |b| = 2, b = -a"
        }
      }
    ],
    "answer": "x - y + 2 = 0",
    "answerTa": "x - y + 2 = 0",
    "answerMath": {
      "latex": "x - y + 2 = 0",
      "display": true,
      "fallback": "x - y + 2 = 0"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Applies intercept form with the relation b = -a and one point substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 226 / PDF p. 232, Tamil printed p. 233 / PDF p. 239.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-26",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.26",
      "ta": "எடுத்துக்காட்டு 5.26"
    },
    "title": {
      "en": "Finding x- and y-intercepts from general form",
      "ta": "பொது வடிவ சமன்பாட்டிலிருந்து x மற்றும் y வெட்டுத்துண்டுகள் காணுதல்"
    },
    "q": {
      "en": "Find the intercepts made by the line 4x - 9y + 36 = 0 on the coordinate axes.",
      "ta": "4x - 9y + 36 = 0 என்ற நேர்க்கோடு ஆய அச்சுகளின் மீது ஏற்படுத்தும் வெட்டுத்துண்டுகளைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Move the constant term to the right-hand side and divide both sides by it to rewrite the equation in intercept form x/a + y/b = 1.",
        "ta": "விரைவுத் தீர்வு: மாறிலி உறுப்பை வலப்பக்கம் கொண்டு சென்று, அந்த மாறிலியால் இருபுறமும் வகுத்து x/a + y/b = 1 என்ற வெட்டுத்துண்டு வடிவிற்கு மாற்றுக.",
        "eq": "4x - 9y = -36 -> x/a + y/b = 1",
        "math": {
          "latex": "4x - 9y + 36 = 0 \\longrightarrow \\dfrac{x}{a} + \\dfrac{y}{b} = 1",
          "display": true,
          "fallback": "4x - 9y = -36 -> x/a + y/b = 1"
        }
      },
      {
        "en": "Move 36 to the right-hand side and divide every term by -36 so the right-hand side becomes 1.",
        "ta": "36-ஐ வலப்பக்கம் மாற்றி, அனைத்து உறுப்புகளையும் -36-ஆல் வகுத்து வலப்பக்கத்தை 1 ஆக்குக.",
        "eq": "4x - 9y = -36 => 4x/(-36) - 9y/(-36) = 1 => x/(-9) + y/4 = 1",
        "math": {
          "latex": "\\begin{aligned} 4x - 9y &= -36 \\\\ \\dfrac{4x}{-36} - \\dfrac{9y}{-36} &= \\dfrac{-36}{-36} \\\\ \\dfrac{x}{-9} + \\dfrac{y}{4} &= 1 \\end{aligned}",
          "display": true,
          "fallback": "4x - 9y = -36 => 4x/(-36) - 9y/(-36) = 1 => x/(-9) + y/4 = 1"
        }
      },
      {
        "en": "Compare with x/a + y/b = 1 to read the x-intercept and y-intercept.",
        "ta": "x/a + y/b = 1 உடன் ஒப்பிட்டு x-வெட்டுத்துண்டு மற்றும் y-வெட்டுத்துண்டை எழுதுக.",
        "eq": "x-intercept a = -9; y-intercept b = 4",
        "math": {
          "latex": "x\\text{-intercept } a = -9, \\qquad y\\text{-intercept } b = 4",
          "display": true,
          "fallback": "x-intercept a = -9; y-intercept b = 4"
        }
      },
      {
        "en": "Understand Deeply — Quick axis-substitution check: On the X-axis, y = 0 gives 4x + 36 = 0 => x = -9. On the Y-axis, x = 0 gives -9y + 36 = 0 => y = 4. Both methods agree immediately.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — விரைவுச் சரிபார்ப்பு: X-அச்சில் y = 0 எனப் பிரதியிட 4x + 36 = 0 ⇒ x = -9; Y-அச்சில் x = 0 எனப் பிரதியிட -9y + 36 = 0 ⇒ y = 4 என உடனே சரிபார்க்கலாம்.",
        "eq": "y = 0 => x = -9; x = 0 => y = 4",
        "math": {
          "latex": "y = 0 \\implies x = -9; \\qquad x = 0 \\implies y = 4",
          "display": true,
          "fallback": "y = 0 => x = -9; x = 0 => y = 4"
        }
      }
    ],
    "answer": "x-intercept = -9, y-intercept = 4",
    "answerTa": "x-வெட்டுத்துண்டு = -9, y-வெட்டுத்துண்டு = 4",
    "answerMath": {
      "latex": "a = -9, \\qquad b = 4",
      "display": true,
      "fallback": "x-intercept = -9, y-intercept = 4"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Standard conversion of a linear equation into intercept form x/a + y/b = 1."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 226 / PDF p. 232, Tamil printed p. 233 / PDF p. 239.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-27",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.27",
      "ta": "எடுத்துக்காட்டு 5.27"
    },
    "title": {
      "en": "Linear battery-drain model and intercepts",
      "ta": "அலைபேசி மின்கல சக்தி குறையும் நேர்க்கோட்டு மாதிரி"
    },
    "q": {
      "en": "A mobile phone is put to use when the battery power is 100%. The percent of battery power 'y' (in decimal) remaining after using the mobile phone for x hours is assumed as y = -0.25x + 1. (i) Find the number of hours elapsed if the battery power is 40%. (ii) How much time does it take so that the battery has no power?",
      "ta": "ஓர் அலைபேசி மின்கலத்தின் சக்தி 100% இருக்கும்போது அலைபேசியைப் பயன்படுத்தத் தொடங்குகிறோம். x மணி நேரம் பயன்படுத்திய பிறகு மீதி இருக்கும் மின்கலத்தின் சக்தி y சதவீதம் (தசமத்தில்) ஆனது y = -0.25x + 1 ஆகும். (i) எத்தனை மணி நேரத்திற்குப் பிறகு மின்கலத்தின் சக்தி 40% ஆகக் குறைந்திருக்கும் எனக் காண்க. (ii) மின்கலம் தனது முழுச் சக்தியை இழக்க எடுத்துக்கொள்ளும் கால அளவு எவ்வளவு?"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Substitute the decimal battery fraction y = 0.40 for part (i) and y = 0 for part (ii) into y = -0.25x + 1 and solve each linear equation for x.",
        "ta": "விரைவுத் தீர்வு: y = -0.25x + 1 என்ற சமன்பாட்டில் பகுதி (i)-க்கு y = 0.40 எனவும், பகுதி (ii)-க்கு y = 0 எனவும் பிரதியிட்டு x-இன் மதிப்புகளைக் காண்க.",
        "eq": "y = -0.25x + 1; solve for x at y = 0.40 and y = 0",
        "math": {
          "latex": "y = -0.25x + 1",
          "display": true,
          "fallback": "y = -0.25x + 1; solve for x at y = 0.40 and y = 0"
        }
      },
      {
        "en": "For part (i), 40% in decimal form is y = 0.40. Substitute and solve for x.",
        "ta": "பகுதி (i)-க்கு, 40% என்பதைத் தசமத்தில் y = 0.40 எனப் பிரதியிட்டு x காண்க.",
        "eq": "0.40 = -0.25x + 1 => 0.25x = 0.60 => x = 0.60/0.25 = 2.4 hours",
        "math": {
          "latex": "\\begin{aligned} 0.40 &= -0.25x + 1 \\\\ 0.25x &= 1 - 0.40 = 0.60 \\\\ x &= \\dfrac{0.60}{0.25} = \\dfrac{60}{25} = 2.4\\text{ hours} \\end{aligned}",
          "display": true,
          "fallback": "0.40 = -0.25x + 1 => 0.25x = 0.60 => x = 0.60/0.25 = 2.4 hours"
        }
      },
      {
        "en": "For part (ii), no battery power corresponds to y = 0 (the x-intercept). Solve for x.",
        "ta": "பகுதி (ii)-க்கு, மின்கலச் சக்தி முழுவதும் தீரும்போது y = 0 (x-வெட்டுத்துண்டு) எனப் பிரதியிட்டு x காண்க.",
        "eq": "0 = -0.25x + 1 => 0.25x = 1 => x = 1/0.25 = 4 hours",
        "math": {
          "latex": "\\begin{aligned} 0 &= -0.25x + 1 \\\\ 0.25x &= 1 \\\\ x &= \\dfrac{1}{0.25} = 4\\text{ hours} \\end{aligned}",
          "display": true,
          "fallback": "0 = -0.25x + 1 => 0.25x = 1 => x = 1/0.25 = 4 hours"
        }
      },
      {
        "en": "Understand Deeply — Meaning of slope and both intercepts: The y-intercept 1 represents 100% starting charge, the negative slope -0.25 means the battery drains by 25% per hour, and the x-intercept 4 hours is the complete discharge time (and 2.4 hours = 2 hours 24 minutes).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சாய்வு மற்றும் வெட்டுத்துண்டுகளின் பொருள்: y-வெட்டுத்துண்டு 1 என்பது தொடக்க 100% சக்தியையும், சாய்வு -0.25 என்பது மணிக்கு 25% குறைவதையும், x-வெட்டுத்துண்டு 4 மணி என்பது முழுமையாகத் தீரும் நேரத்தையும் குறிக்கிறது (2.4 மணி = 2 மணி 24 நிமிடம்).",
        "eq": "Drain rate = 25%/hour => 60% used in 60/25 = 2.4 h; 100% used in 100/25 = 4 h",
        "math": {
          "latex": "\\text{Time to lose } 60\\% = \\dfrac{60}{25} = 2.4\\text{ h}, \\qquad \\text{Time to lose } 100\\% = \\dfrac{100}{25} = 4\\text{ h}",
          "display": true,
          "fallback": "Drain rate = 25%/hour => 60% used in 60/25 = 2.4 h; 100% used in 100/25 = 4 h"
        }
      }
    ],
    "answer": "(i) 2.4 hours; (ii) 4 hours",
    "answerTa": "(i) 2.4 மணி; (ii) 4 மணி",
    "answerMath": {
      "latex": "\\text{(i) } 2.4\\text{ hours}, \\qquad \\text{(ii) } 4\\text{ hours}",
      "display": true,
      "fallback": "(i) 2.4 hours; (ii) 4 hours"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two direct linear evaluations from a given decimal slope-intercept model."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 226 / PDF p. 232, Tamil printed p. 233 / PDF p. 239.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-28",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.28",
      "ta": "எடுத்துக்காட்டு 5.28"
    },
    "title": {
      "en": "Line through a point with positive intercepts of given sum",
      "ta": "வெட்டுத்துண்டுகளின் கூடுதல் கொடுக்கப்பட்ட நேர்க்கோட்டின் சமன்பாடு"
    },
    "q": {
      "en": "A line makes positive intercepts on coordinate axes whose sum is 7 and it passes through (-3, 8). Find its equation.",
      "ta": "ஆய அச்சுகளின் மீது மிகை வெட்டுத்துண்டுகளை ஏற்படுத்தும் ஒரு நேர்க்கோட்டின் வெட்டுத்துண்டுகளின் கூடுதல் 7 மற்றும் அக்கோடு (-3, 8) என்ற புள்ளி வழிச் செல்கிறது எனில், அதன் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Write b = 7 - a in the intercept form x/a + y/b = 1, substitute (-3, 8) to form a quadratic equation in a, keep only the positive root a > 0, and simplify the line equation.",
        "ta": "விரைவுத் தீர்வு: வெட்டுத்துண்டு வடிவம் x/a + y/b = 1-இல் b = 7 - a என அமைத்து, (-3, 8)-ஐப் பிரதியிட்டு a-இல் இருபடிச் சமன்பாட்டைத் தீர்த்து, மிகை மதிப்பான a > 0-ஐ மட்டும் தேர்ந்தெடுக்கவும்.",
        "eq": "a + b = 7 => b = 7 - a; x/a + y/(7 - a) = 1",
        "math": {
          "latex": "a + b = 7 \\implies b = 7 - a, \\qquad \\dfrac{x}{a} + \\dfrac{y}{7 - a} = 1",
          "display": true,
          "fallback": "a + b = 7 => b = 7 - a; x/a + y/(7 - a) = 1"
        }
      },
      {
        "en": "Substitute the point (-3, 8) into x/a + y/(7 - a) = 1 and clear the denominators.",
        "ta": "(-3, 8) என்ற புள்ளியை x/a + y/(7 - a) = 1-இல் பிரதியிட்டுப் பகுதிகளை நீக்குக.",
        "eq": "-3/a + 8/(7 - a) = 1 => -3(7 - a) + 8a = a(7 - a) => a^2 + 4a - 21 = 0",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{-3}{a} + \\dfrac{8}{7 - a} &= 1 \\\\ -3(7 - a) + 8a &= a(7 - a) \\\\ -21 + 3a + 8a &= 7a - a^2 \\\\ a^2 + 4a - 21 &= 0 \\end{aligned}",
          "display": true,
          "fallback": "-3/a + 8/(7 - a) = 1 => -3(7 - a) + 8a = a(7 - a) => a^2 + 4a - 21 = 0"
        }
      },
      {
        "en": "Factor the quadratic equation and select the positive intercept a > 0.",
        "ta": "இருபடிச் சமன்பாட்டைக் காரணிப்படுத்தி மிகை வெட்டுத்துண்டு a > 0-ஐத் தேர்ந்தெடுக்கவும்.",
        "eq": "(a - 3)(a + 7) = 0 => a = 3 or a = -7; since a > 0, a = 3 and b = 7 - 3 = 4",
        "math": {
          "latex": "(a - 3)(a + 7) = 0 \\implies a = 3 \\text{ or } a = -7 \\implies a = 3,\\; b = 7 - 3 = 4 \\quad (\\text{since } a > 0)",
          "display": true,
          "fallback": "(a - 3)(a + 7) = 0 => a = 3 or a = -7; since a > 0, a = 3 and b = 7 - 3 = 4"
        }
      },
      {
        "en": "Substitute a = 3 and b = 4 into the intercept form and multiply by 12 to obtain the general form.",
        "ta": "a = 3 மற்றும் b = 4-ஐ வெட்டுத்துண்டு வடிவில் பிரதியிட்டு 12-ஆல் பெருக்கிப் பொது வடிவைப் பெறுக.",
        "eq": "x/3 + y/4 = 1 => 4x + 3y - 12 = 0",
        "math": {
          "latex": "\\dfrac{x}{3} + \\dfrac{y}{4} = 1 \\implies 4x + 3y = 12 \\implies 4x + 3y - 12 = 0",
          "display": true,
          "fallback": "x/3 + y/4 = 1 => 4x + 3y - 12 = 0"
        }
      },
      {
        "en": "Understand Deeply — Why a = -7 is rejected: If a = -7, then b = 14 gives a valid line through (-3, 8) with sum a + b = 7, but its x-intercept is negative, violating 'positive intercepts'. For 4x + 3y - 12 = 0, both intercepts (3 and 4) are positive and 4(-3) + 3(8) - 12 = 0.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — a = -7 ஏன் தவிர்க்கப்படுகிறது: a = -7, b = 14 எடுத்தாலும் (-3, 8) வழியாகச் செல்லும் கோடு கிடைக்கும்; ஆனால் x-வெட்டுத்துண்டு குறை எண்ணாகி 'மிகை வெட்டுத்துண்டுகள்' என்ற நிபந்தனையை மீறும். 4x + 3y - 12 = 0-இல் 3, 4 இரண்டும் மிகை மற்றும் 4(-3) + 3(8) - 12 = 0.",
        "eq": "Check: 4(-3) + 3(8) - 12 = -12 + 24 - 12 = 0; a = 3 > 0, b = 4 > 0",
        "math": {
          "latex": "\\text{Check: } 4(-3) + 3(8) - 12 = 0, \\qquad a = 3 > 0,\\; b = 4 > 0",
          "display": true,
          "fallback": "Check: 4(-3) + 3(8) - 12 = -12 + 24 - 12 = 0; a = 3 > 0, b = 4 > 0"
        }
      }
    ],
    "answer": "4x + 3y - 12 = 0",
    "answerTa": "4x + 3y - 12 = 0",
    "answerMath": {
      "latex": "4x + 3y - 12 = 0",
      "display": true,
      "fallback": "4x + 3y - 12 = 0"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Forms and factors a quadratic equation in the x-intercept and filters using the positivity constraint."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 227 / PDF p. 233, Tamil printed p. 234 / PDF p. 240.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-29",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.29",
      "ta": "எடுத்துக்காட்டு 5.29"
    },
    "title": {
      "en": "Equations and intersections of roads around a circular garden",
      "ta": "வட்ட வடிவத் தோட்டத்தைச் சூழ்ந்த சாலைகளின் சமன்பாடுகள் மற்றும் வெட்டுப்புள்ளிகள்"
    },
    "q": {
      "en": "A circular garden with centre M(7, 7) is bounded by East Avenue (joining C(0, 2) and B(7, 2)) and Cross Road. Cross Road intersects North Street (the vertical line through C(0, 2)) at D and East Avenue at E. AD is tangential to the circular garden at A(3, 10). Using the figure: (a) Find the equation of (i) East Avenue (ii) North Street (iii) Cross Road. (b) Where does the Cross Road intersect (i) North Street (ii) East Avenue?",
      "ta": "M(7, 7)-ஐ மையமாகக் கொண்ட ஒரு வட்ட வடிவத் தோட்டம் கிழக்கு நிழற்சாலை (C(0, 2) மற்றும் B(7, 2)-ஐ இணைக்கும் கோடு) மற்றும் குறுக்குச் சாலைகளால் சூழப்பட்டுள்ளது. குறுக்குச் சாலையானது வடக்குத் தெருவை (C(0, 2) வழிச் செல்லும் செங்குத்துக் கோடு) D-யிலும், கிழக்கு நிழற்சாலையை E-யிலும் சந்திக்கிறது. தோட்டத்திற்கு A(3, 10) என்ற புள்ளியில் AD ஆனது தொடுகோடாக அமைகிறது. படத்தைப் பயன்படுத்தி (a) பின்வருவனவற்றின் சமன்பாட்டைக் காண்க: (i) கிழக்கு நிழற்சாலை (ii) வடக்குத் தெரு (iii) குறுக்குச் சாலை. (b) குறுக்குச் சாலை கீழ்க்காண்பனவற்றைச் சந்திக்கும் புள்ளியைக் காண்க: (i) வடக்குத் தெரு (ii) கிழக்கு நிழற்சாலை."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Write East Avenue (horizontal through y = 2) and North Street (vertical through x = 0); find Cross Road as the line through A(3, 10) perpendicular to radius MA; finally substitute x = 0 and y = 2 into Cross Road to get D and E.",
        "ta": "விரைவுத் தீர்வு: கிழக்கு நிழற்சாலை (y = 2) மற்றும் வடக்குத் தெரு (x = 0) சமன்பாடுகளை எழுதுக; ஆரம் MA-க்குச் செங்குத்தாக A(3, 10) வழிச் செல்லும் தொடுகோடாக குறுக்குச் சாலையைக் கண்டு, அதில் x = 0 மற்றும் y = 2 பிரதியிட்டு D, E புள்ளிகளைக் காண்க.",
        "eq": "East Avenue: y = 2; North Street: x = 0; Cross Road perpendicular to MA at A(3, 10)",
        "math": {
          "latex": "\\text{East Avenue: } y = 2, \\qquad \\text{North Street: } x = 0, \\qquad \\text{Cross Road} \\perp MA \\text{ at } A(3, 10)",
          "display": true,
          "fallback": "East Avenue: y = 2; North Street: x = 0; Cross Road perpendicular to MA at A(3, 10)"
        }
      },
      {
        "en": "For (a)(i) and (a)(ii): East Avenue joins C(0, 2) and B(7, 2), so its equation is y = 2. North Street runs vertically through C(0, 2) along the Y-axis, so its equation is x = 0.",
        "ta": "(a)(i) கிழக்கு நிழற்சாலை C(0, 2) மற்றும் B(7, 2) வழிச் செல்வதால் y = 2. (a)(ii) வடக்குத் தெரு C(0, 2) வழியே Y-அச்சில் செங்குத்தாக அமைவதால் x = 0.",
        "eq": "(a)(i) (y - 2)/(2 - 2) = (x - 0)/(7 - 0) => y = 2; (a)(ii) x = 0",
        "math": {
          "latex": "\\begin{aligned} \\text{(a)(i) East Avenue: } & \\dfrac{y - 2}{2 - 2} = \\dfrac{x - 0}{7 - 0} \\implies y = 2 \\\\ \\text{(a)(ii) North Street: } & x = 0 \\end{aligned}",
          "display": true,
          "fallback": "(a)(i) (y - 2)/(2 - 2) = (x - 0)/(7 - 0) => y = 2; (a)(ii) x = 0"
        }
      },
      {
        "en": "For (a)(iii): Find slope m1 of radius MA joining M(7, 7) and A(3, 10). Since tangent Cross Road is perpendicular to radius MA, its slope is m2 = -1/m1 = 4/3. Apply point-slope form at A(3, 10).",
        "ta": "(a)(iii) ஆரம் MA-இன் சாய்வு m1-ஐக் காண்க. தொடுகோடு ஆரத்திற்குச் செங்குத்தாதலால் குறுக்குச் சாலையின் சாய்வு m2 = 4/3; A(3, 10)-இல் புள்ளி–சாய்வு வடிவைப் பயன்படுத்துக.",
        "eq": "m1 = (10 - 7)/(3 - 7) = -3/4 => m2 = 4/3 => y - 10 = (4/3)(x - 3) => 4x - 3y + 18 = 0",
        "math": {
          "latex": "\\begin{aligned} m_1 &= \\dfrac{10 - 7}{3 - 7} = -\\dfrac{3}{4} \\implies m_2 = -\\dfrac{1}{m_1} = \\dfrac{4}{3} \\\\ y - 10 &= \\dfrac{4}{3}(x - 3) \\\\ 3y - 30 &= 4x - 12 \\implies 4x - 3y + 18 = 0 \\end{aligned}",
          "display": true,
          "fallback": "m1 = (10 - 7)/(3 - 7) = -3/4 => m2 = 4/3 => y - 10 = (4/3)(x - 3) => 4x - 3y + 18 = 0"
        }
      },
      {
        "en": "For (b)(i) and (b)(ii): Intersect Cross Road 4x - 3y + 18 = 0 with North Street (x = 0) to find D, and with East Avenue (y = 2) to find E.",
        "ta": "(b)(i) குறுக்குச் சாலை 4x - 3y + 18 = 0-இல் x = 0 பிரதியிட்டு D-யையும், (b)(ii) y = 2 பிரதியிட்டு E-யையும் காண்க.",
        "eq": "At x = 0: -3k + 18 = 0 => k = 6 => D(0, 6); at y = 2: 4q - 6 + 18 = 0 => q = -3 => E(-3, 2)",
        "math": {
          "latex": "\\begin{aligned} \\text{(b)(i) } x = 0: &\\quad 4(0) - 3k + 18 = 0 \\implies k = 6 \\implies D(0, 6) \\\\ \\text{(b)(ii) } y = 2: &\\quad 4q - 3(2) + 18 = 0 \\implies 4q = -12 \\implies q = -3 \\implies E(-3, 2) \\end{aligned}",
          "display": true,
          "fallback": "At x = 0: -3k + 18 = 0 => k = 6 => D(0, 6); at y = 2: 4q - 6 + 18 = 0 => q = -3 => E(-3, 2)"
        }
      },
      {
        "en": "Understand Deeply — Tangent–radius theorem in coordinates: The radius from M(7, 7) to B(7, 2) has length 5 (vertical), and the distance from M(7, 7) to A(3, 10) is sqrt(4^2 + 3^2) = 5, confirming both East Avenue and Cross Road are tangent to the circle of radius 5 centred at M(7, 7).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — தொடுகோடு–ஆரத் தேற்றம்: M(7, 7)-இலிருந்து B(7, 2) மற்றும் A(3, 10) ஆகிய இரண்டின் தொலைவும் √(4² + 3²) = 5 அலகுகள்; எனவே கிழக்கு நிழற்சாலையும் குறுக்குச் சாலையும் ஆரம் 5 கொண்ட வட்டத்தின் தொடுகோடுகள் என்பது உறுதியாகிறது.",
        "eq": "MA = sqrt((3-7)^2 + (10-7)^2) = sqrt(16 + 9) = 5 = MB",
        "math": {
          "latex": "MA = \\sqrt{(3 - 7)^2 + (10 - 7)^2} = \\sqrt{16 + 9} = 5 = MB",
          "display": true,
          "fallback": "MA = sqrt((3-7)^2 + (10-7)^2) = sqrt(16 + 9) = 5 = MB"
        }
      }
    ],
    "answer": "(a)(i) y = 2, (ii) x = 0, (iii) 4x - 3y + 18 = 0; (b)(i) D(0, 6), (ii) E(-3, 2)",
    "answerTa": "(a)(i) y = 2, (ii) x = 0, (iii) 4x - 3y + 18 = 0; (b)(i) D(0, 6), (ii) E(-3, 2)",
    "answerMath": {
      "latex": "\\text{(a) } y = 2,\\; x = 0,\\; 4x - 3y + 18 = 0; \\qquad \\text{(b) } D(0, 6),\\; E(-3, 2)",
      "display": true,
      "fallback": "(a)(i) y = 2, (ii) x = 0, (iii) 4x - 3y + 18 = 0; (b)(i) D(0, 6), (ii) E(-3, 2)"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Multi-step geometric application combining circle tangent-radius perpendicularity, three line equations, and two intersections."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 227 / PDF p. 233, Tamil printed p. 234 / PDF p. 240.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-30",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.30",
      "ta": "எடுத்துக்காட்டு 5.30"
    },
    "title": {
      "en": "Slope of a line in general form ax + by + c = 0",
      "ta": "பொது வடிவ நேர்க்கோட்டின் சாய்வு காணுதல்"
    },
    "q": {
      "en": "Find the slope of the straight line 6x + 8y + 7 = 0.",
      "ta": "6x + 8y + 7 = 0 என்ற நேர்க்கோட்டின் சாய்வைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply the general-form slope formula m = -(coefficient of x)/(coefficient of y) = -a/b.",
        "ta": "விரைவுத் தீர்வு: பொது வடிவ நேர்க்கோட்டின் சாய்வு சூத்திரம் m = -(x-இன் கெழு)/(y-இன் கெழு) = -a/b-ஐப் பயன்படுத்துக.",
        "eq": "m = -a/b",
        "math": {
          "latex": "m = -\\dfrac{\\text{coefficient of } x}{\\text{coefficient of } y} = -\\dfrac{a}{b}",
          "display": true,
          "fallback": "m = -a/b"
        }
      },
      {
        "en": "Identify a = 6 and b = 8 from 6x + 8y + 7 = 0, substitute into m = -a/b, and reduce to lowest terms.",
        "ta": "6x + 8y + 7 = 0-இல் a = 6, b = 8 என எடுத்து m = -a/b-இல் பிரதியிட்டுச் சுருக்குக.",
        "eq": "m = -6/8 = -3/4",
        "math": {
          "latex": "m = -\\dfrac{6}{8} = -\\dfrac{3}{4}",
          "display": true,
          "fallback": "m = -6/8 = -3/4"
        }
      },
      {
        "en": "Understand Deeply — Why the constant term 7 does not affect slope: Rewriting as y = (-3/4)x - 7/8 shows that the constant 7 only shifts the line vertically (changing the y-intercept), leaving the tilt (slope -3/4) untouched.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மாறிலி உறுப்பு சாய்வை மாற்றாது: y = (-3/4)x - 7/8 என எழுதும்போது, மாறிலி 7 என்பது y-வெட்டுத்துண்டை மட்டுமே மாற்றும்; கோட்டின் சாய்வை (-3/4) மாற்றாது.",
        "eq": "6x + 8y + 7 = 0 <=> y = (-3/4)x - 7/8",
        "math": {
          "latex": "6x + 8y + 7 = 0 \\iff y = -\\dfrac{3}{4}x - \\dfrac{7}{8}",
          "display": true,
          "fallback": "6x + 8y + 7 = 0 <=> y = (-3/4)x - 7/8"
        }
      }
    ],
    "answer": "-3/4",
    "answerTa": "-3/4",
    "answerMath": {
      "latex": "m = -\\dfrac{3}{4}",
      "display": true,
      "fallback": "-3/4"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct single-step evaluation of m = -a/b."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 231 / PDF p. 237, Tamil printed p. 239 / PDF p. 245.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-31",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.31",
      "ta": "எடுத்துக்காட்டு 5.31"
    },
    "title": {
      "en": "Slopes of lines parallel and perpendicular to given lines",
      "ta": "கொடுக்கப்பட்ட கோடுகளுக்கு இணை மற்றும் செங்குத்துக் கோடுகளின் சாய்வுகள்"
    },
    "q": {
      "en": "Find the slope of the line which is (i) parallel to 3x - 7y = 11 (ii) perpendicular to 2x - 3y + 8 = 0.",
      "ta": "(i) 3x - 7y = 11-க்கு இணையான (ii) 2x - 3y + 8 = 0-க்குச் செங்குத்தான நேர்க்கோட்டின் சாய்வைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Find the slope m = -a/b of each given line; a parallel line has the same slope m, while a perpendicular line has slope -1/m.",
        "ta": "விரைவுத் தீர்வு: கொடுக்கப்பட்ட கோடுகளின் சாய்வு m = -a/b-ஐக் காண்க; இணைக் கோட்டின் சாய்வு அதே m ஆகவும், செங்குத்துக் கோட்டின் சாய்வு -1/m ஆகவும் இருக்கும்.",
        "eq": "Parallel: m_par = m; Perpendicular: m_perp = -1/m",
        "math": {
          "latex": "m_{\\parallel} = m, \\qquad m_{\\perp} = -\\dfrac{1}{m}",
          "display": true,
          "fallback": "Parallel: m_par = m; Perpendicular: m_perp = -1/m"
        }
      },
      {
        "en": "For part (i), rewrite 3x - 7y = 11 as 3x - 7y - 11 = 0, compute its slope m = -3/(-7) = 3/7, so any parallel line also has slope 3/7.",
        "ta": "பகுதி (i)-க்கு, 3x - 7y - 11 = 0-இன் சாய்வு m = -3/(-7) = 3/7; எனவே அதற்கு இணையான கோட்டின் சாய்வும் 3/7 ஆகும்.",
        "eq": "(i) m = -3/(-7) = 3/7 => parallel slope = 3/7",
        "math": {
          "latex": "\\text{(i) } m = -\\dfrac{3}{-7} = \\dfrac{3}{7} \\implies m_{\\parallel} = \\dfrac{3}{7}",
          "display": true,
          "fallback": "(i) m = -3/(-7) = 3/7 => parallel slope = 3/7"
        }
      },
      {
        "en": "For part (ii), compute the slope of 2x - 3y + 8 = 0 as m = -2/(-3) = 2/3, then take its negative reciprocal -3/2 for any perpendicular line.",
        "ta": "பகுதி (ii)-க்கு, 2x - 3y + 8 = 0-இன் சாய்வு m = -2/(-3) = 2/3; எனவே அதற்குச் செங்குத்தான கோட்டின் சாய்வு -1/(2/3) = -3/2 ஆகும்.",
        "eq": "(ii) m = -2/(-3) = 2/3 => perpendicular slope = -1/(2/3) = -3/2",
        "math": {
          "latex": "\\text{(ii) } m = -\\dfrac{2}{-3} = \\dfrac{2}{3} \\implies m_{\\perp} = -\\dfrac{1}{2/3} = -\\dfrac{3}{2}",
          "display": true,
          "fallback": "(ii) m = -2/(-3) = 2/3 => perpendicular slope = -1/(2/3) = -3/2"
        }
      },
      {
        "en": "Understand Deeply — Quick sign check: In ax + by + c = 0, watch the sign of b carefully: here b is negative in both equations (-7 and -3), so -a/b is positive; then flipping and negating 2/3 gives -3/2 whose product with 2/3 is indeed -1.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — குறிச் சரிபார்ப்பு: இரு சமன்பாடுகளிலும் y-இன் கெழு b குறை எண்ணாக (-7, -3) இருப்பதால் -a/b மிகையாகிறது; (2/3) × (-3/2) = -1 எனச் செங்குத்து நிபந்தனை உறுதியாகிறது.",
        "eq": "(2/3) * (-3/2) = -1",
        "math": {
          "latex": "\\dfrac{2}{3} \\times \\left(-\\dfrac{3}{2}\\right) = -1",
          "display": true,
          "fallback": "(2/3) * (-3/2) = -1"
        }
      }
    ],
    "answer": "(i) 3/7; (ii) -3/2",
    "answerTa": "(i) 3/7; (ii) -3/2",
    "answerMath": {
      "latex": "\\text{(i) } \\dfrac{3}{7}, \\qquad \\text{(ii) } -\\dfrac{3}{2}",
      "display": true,
      "fallback": "(i) 3/7; (ii) -3/2"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Applies m = -a/b together with parallel and perpendicular slope rules."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 231 / PDF p. 237, Tamil printed p. 239 / PDF p. 245.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-32",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.32",
      "ta": "எடுத்துக்காட்டு 5.32"
    },
    "title": {
      "en": "Showing two general-form straight lines are parallel",
      "ta": "இரு நேர்க்கோடுகள் இணையானவை எனக் காட்டுதல்"
    },
    "q": {
      "en": "Show that the straight lines 2x + 3y - 8 = 0 and 4x + 6y + 18 = 0 are parallel.",
      "ta": "2x + 3y - 8 = 0 மற்றும் 4x + 6y + 18 = 0 ஆகிய நேர்க்கோடுகள் இணையானவை எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compute the slopes m1 and m2 of both lines using m = -a/b and verify that m1 = m2.",
        "ta": "விரைவுத் தீர்வு: இரு கோடுகளின் சாய்வுகள் m1 மற்றும் m2-ஐ m = -a/b மூலம் கணக்கிட்டு m1 = m2 எனக் காட்டுக.",
        "eq": "Lines are parallel <=> m1 = m2",
        "math": {
          "latex": "m_1 = m_2 \\implies \\text{lines are parallel}",
          "display": true,
          "fallback": "Lines are parallel <=> m1 = m2"
        }
      },
      {
        "en": "Find the slope of each straight line.",
        "ta": "ஒவ்வொரு நேர்க்கோட்டின் சாய்வையும் கணக்கிடுக.",
        "eq": "m1 = -2/3; m2 = -4/6 = -2/3",
        "math": {
          "latex": "\\begin{aligned} m_1 &= -\\dfrac{2}{3} \\\\ m_2 &= -\\dfrac{4}{6} = -\\dfrac{2}{3} \\end{aligned}",
          "display": true,
          "fallback": "m1 = -2/3; m2 = -4/6 = -2/3"
        }
      },
      {
        "en": "Since m1 = m2 = -2/3, the two straight lines have equal slopes and are therefore parallel.",
        "ta": "m1 = m2 = -2/3 என இரு சாய்வுகளும் சமமாக உள்ளதால், கொடுக்கப்பட்ட இரு நேர்க்கோடுகளும் இணையானவை.",
        "eq": "m1 = m2 = -2/3 => parallel",
        "math": {
          "latex": "m_1 = m_2 = -\\dfrac{2}{3} \\implies \\text{the two lines are parallel}",
          "display": true,
          "fallback": "m1 = m2 = -2/3 => parallel"
        }
      },
      {
        "en": "Understand Deeply — Coefficient-ratio alternative: Equivalently, a1/a2 = 2/4 = 1/2 equals b1/b2 = 3/6 = 1/2, while c1/c2 = -8/18 = -4/9 != 1/2. Equal x,y-ratios with a different constant ratio confirm the lines are distinct and parallel.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கெழு விகித மாற்று முறை: a1/a2 = 2/4 = 1/2 மற்றும் b1/b2 = 3/6 = 1/2 சமமாகவும், c1/c2 = -8/18 வேறுபட்டும் இருப்பதால் இவை வெவ்வேறான இணைக் கோடுகள் என உறுதியாகிறது.",
        "eq": "a1/a2 = b1/b2 = 1/2 != c1/c2 = -4/9",
        "math": {
          "latex": "\\dfrac{a_1}{a_2} = \\dfrac{2}{4} = \\dfrac{1}{2} = \\dfrac{3}{6} = \\dfrac{b_1}{b_2} \\neq \\dfrac{-8}{18}",
          "display": true,
          "fallback": "a1/a2 = b1/b2 = 1/2 != c1/c2 = -4/9"
        }
      }
    ],
    "answer": "Since m1 = m2 = -2/3, the two straight lines are parallel.",
    "answerTa": "m1 = m2 = -2/3 என்பதால் இரு நேர்க்கோடுகளும் இணையானவை.",
    "answerMath": {
      "latex": "m_1 = m_2 = -\\dfrac{2}{3} \\implies \\text{parallel}",
      "display": true,
      "fallback": "Since m1 = m2 = -2/3, the two straight lines are parallel."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Compares two slopes from general-form linear equations."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 232 / PDF p. 238, Tamil printed p. 239 / PDF p. 245.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-33",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.33",
      "ta": "எடுத்துக்காட்டு 5.33"
    },
    "title": {
      "en": "Showing two general-form straight lines are perpendicular",
      "ta": "இரு நேர்க்கோடுகள் செங்குத்தானவை எனக் காட்டுதல்"
    },
    "q": {
      "en": "Show that the straight lines x - 2y + 3 = 0 and 6x + 3y + 8 = 0 are perpendicular.",
      "ta": "x - 2y + 3 = 0 மற்றும் 6x + 3y + 8 = 0 ஆகிய நேர்க்கோடுகள் செங்குத்தானவை எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Find the slopes m1 and m2 using m = -a/b and show that their product m1 * m2 equals -1.",
        "ta": "விரைவுத் தீர்வு: இரு கோடுகளின் சாய்வுகள் m1 மற்றும் m2-ஐ m = -a/b மூலம் கணக்கிட்டு m1 × m2 = -1 எனக் காட்டுக.",
        "eq": "Lines are perpendicular <=> m1 * m2 = -1",
        "math": {
          "latex": "m_1 \\cdot m_2 = -1 \\implies \\text{lines are perpendicular}",
          "display": true,
          "fallback": "Lines are perpendicular <=> m1 * m2 = -1"
        }
      },
      {
        "en": "Compute m1 for x - 2y + 3 = 0 and m2 for 6x + 3y + 8 = 0.",
        "ta": "x - 2y + 3 = 0-இன் சாய்வு m1 மற்றும் 6x + 3y + 8 = 0-இன் சாய்வு m2 ஆகியவற்றைக் காண்க.",
        "eq": "m1 = -1/(-2) = 1/2; m2 = -6/3 = -2",
        "math": {
          "latex": "\\begin{aligned} m_1 &= -\\dfrac{1}{-2} = \\dfrac{1}{2} \\\\ m_2 &= -\\dfrac{6}{3} = -2 \\end{aligned}",
          "display": true,
          "fallback": "m1 = -1/(-2) = 1/2; m2 = -6/3 = -2"
        }
      },
      {
        "en": "Multiply m1 and m2: (1/2)(-2) = -1, proving the two straight lines are perpendicular.",
        "ta": "m1 × m2 = (1/2)(-2) = -1 கிடைப்பதால் இரு நேர்க்கோடுகளும் ஒன்றுக்கொன்று செங்குத்தானவை.",
        "eq": "m1 * m2 = (1/2) * (-2) = -1 => perpendicular",
        "math": {
          "latex": "m_1 \\cdot m_2 = \\dfrac{1}{2} \\times (-2) = -1 \\implies \\text{the two lines are perpendicular}",
          "display": true,
          "fallback": "m1 * m2 = (1/2) * (-2) = -1 => perpendicular"
        }
      },
      {
        "en": "Understand Deeply — Normal-vector dot-product check (a1*a2 + b1*b2 = 0): Here a1 = 1, b1 = -2 and a2 = 6, b2 = 3, so a1*a2 + b1*b2 = (1)(6) + (-2)(3) = 6 - 6 = 0. This check works even when one of the lines is vertical!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கெழு நிபந்தனை (a1a2 + b1b2 = 0): இங்கு a1a2 + b1b2 = (1)(6) + (-2)(3) = 6 - 6 = 0. ஒரு கோடு செங்குத்தாக (சாய்வு வரையறுக்கப்படாததாக) இருந்தாலும் இந்த நிபந்தனை தடையின்றிப் பயன்படும்.",
        "eq": "a1*a2 + b1*b2 = (1)(6) + (-2)(3) = 0",
        "math": {
          "latex": "a_1 a_2 + b_1 b_2 = (1)(6) + (-2)(3) = 6 - 6 = 0",
          "display": true,
          "fallback": "a1*a2 + b1*b2 = (1)(6) + (-2)(3) = 0"
        }
      }
    ],
    "answer": "Since m1 * m2 = (1/2)(-2) = -1, the two straight lines are perpendicular.",
    "answerTa": "m1 × m2 = (1/2)(-2) = -1 என்பதால் இரு நேர்க்கோடுகளும் செங்குத்தானவை.",
    "answerMath": {
      "latex": "m_1 m_2 = \\dfrac{1}{2}(-2) = -1 \\implies \\text{perpendicular}",
      "display": true,
      "fallback": "Since m1 * m2 = (1/2)(-2) = -1, the two straight lines are perpendicular."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Computes two slopes from general form and checks m1 * m2 = -1."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 232 / PDF p. 238, Tamil printed p. 239 / PDF p. 245.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-34",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.34",
      "ta": "எடுத்துக்காட்டு 5.34"
    },
    "title": {
      "en": "Equation of a line parallel to a given line through a point",
      "ta": "கொடுக்கப்பட்ட கோட்டிற்கு இணையான நேர்க்கோட்டின் சமன்பாடு"
    },
    "q": {
      "en": "Find the equation of a straight line which is parallel to the line 3x - 7y = 12 and passing through the point (6, 4).",
      "ta": "3x - 7y = 12 என்ற நேர்க்கோட்டிற்கு இணையாகவும், (6, 4) என்ற புள்ளி வழிச் செல்வதுமான நேர்க்கோட்டின் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Any line parallel to 3x - 7y - 12 = 0 has the same x,y terms: 3x - 7y + k = 0. Substitute (6, 4) to solve for k.",
        "ta": "விரைவுத் தீர்வு: 3x - 7y - 12 = 0-க்கு இணையான எந்தக் கோட்டின் சமன்பாடும் 3x - 7y + k = 0 வடிவில் இருக்கும். (6, 4)-ஐப் பிரதியிட்டு k காண்க.",
        "eq": "Parallel to ax + by + c = 0 => ax + by + k = 0",
        "math": {
          "latex": "\\text{Line parallel to } 3x - 7y - 12 = 0 \\text{ is } 3x - 7y + k = 0",
          "display": true,
          "fallback": "Parallel to ax + by + c = 0 => ax + by + k = 0"
        }
      },
      {
        "en": "Substitute the point (6, 4) into 3x - 7y + k = 0 and solve for k.",
        "ta": "(6, 4) என்ற புள்ளியை 3x - 7y + k = 0-இல் பிரதியிட்டு k-இன் மதிப்பைக் காண்க.",
        "eq": "3(6) - 7(4) + k = 0 => 18 - 28 + k = 0 => k = 10",
        "math": {
          "latex": "\\begin{aligned} 3(6) - 7(4) + k &= 0 \\\\ 18 - 28 + k &= 0 \\implies k = 10 \\end{aligned}",
          "display": true,
          "fallback": "3(6) - 7(4) + k = 0 => 18 - 28 + k = 0 => k = 10"
        }
      },
      {
        "en": "Substitute k = 10 back into 3x - 7y + k = 0 to get the required equation.",
        "ta": "k = 10 என்பதை 3x - 7y + k = 0-இல் பிரதியிட்டுத் தேவையான சமன்பாட்டை எழுதுக.",
        "eq": "3x - 7y + 10 = 0",
        "math": {
          "latex": "3x - 7y + 10 = 0",
          "display": true,
          "fallback": "3x - 7y + 10 = 0"
        }
      },
      {
        "en": "Understand Deeply — Why keeping 3x - 7y works instantly: Parallel lines share the same ratio a:b, so keeping 3x - 7y unchanged automatically guarantees slope 3/7 without ever computing fractions; only the constant shift k changes to pass through (6, 4).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — 3x - 7y-ஐ அப்படியே வைப்பதன் எளிமை: இணைக் கோடுகளின் x, y கெழுக்கள் ஒரே விகிதத்தில் இருப்பதால் 3x - 7y-ஐ மாற்றாமல் வைத்தாலே சாய்வு 3/7 தானாகப் பொருந்தும்; பின்னக் கணக்கீடு இன்றி k-ஐ மட்டும் கண்டால் போதும்.",
        "eq": "Check: 3(6) - 7(4) + 10 = 18 - 28 + 10 = 0; m = 3/7",
        "math": {
          "latex": "\\text{Check: } 3(6) - 7(4) + 10 = 0, \\qquad m = -\\dfrac{3}{-7} = \\dfrac{3}{7}",
          "display": true,
          "fallback": "Check: 3(6) - 7(4) + 10 = 18 - 28 + 10 = 0; m = 3/7"
        }
      }
    ],
    "answer": "3x - 7y + 10 = 0",
    "answerTa": "3x - 7y + 10 = 0",
    "answerMath": {
      "latex": "3x - 7y + 10 = 0",
      "display": true,
      "fallback": "3x - 7y + 10 = 0"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Uses the parallel-line template ax + by + k = 0 with one point substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 232 / PDF p. 238, Tamil printed p. 240 / PDF p. 246.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-35",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.35",
      "ta": "எடுத்துக்காட்டு 5.35"
    },
    "title": {
      "en": "Equation of a line perpendicular to a given line through a point",
      "ta": "கொடுக்கப்பட்ட கோட்டிற்குச் செங்குத்தான நேர்க்கோட்டின் சமன்பாடு"
    },
    "q": {
      "en": "Find the equation of a straight line perpendicular to the line y = (4/3)x - 7 and passing through the point (7, -1).",
      "ta": "y = (4/3)x - 7 என்ற நேர்க்கோட்டிற்குச் செங்குத்தாகவும், (7, -1) என்ற புள்ளி வழிச் செல்வதுமான நேர்க்கோட்டின் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Rewrite y = (4/3)x - 7 in general form 4x - 3y - 21 = 0, write the perpendicular template 3x + 4y + k = 0, and substitute (7, -1) to find k.",
        "ta": "விரைவுத் தீர்வு: y = (4/3)x - 7-ஐப் பொது வடிவம் 4x - 3y - 21 = 0 என மாற்றி, செங்குத்துக் கோட்டின் வடிவம் 3x + 4y + k = 0-இல் (7, -1) பிரதியிட்டு k காண்க.",
        "eq": "Perpendicular to ax + by + c = 0 => bx - ay + k = 0",
        "math": {
          "latex": "y = \\dfrac{4}{3}x - 7 \\implies 4x - 3y - 21 = 0 \\implies \\text{perp. line: } 3x + 4y + k = 0",
          "display": true,
          "fallback": "Perpendicular to ax + by + c = 0 => bx - ay + k = 0"
        }
      },
      {
        "en": "Clear the fraction in y = (4/3)x - 7 and form the perpendicular equation by swapping coefficients of x and y and reversing one sign.",
        "ta": "y = (4/3)x - 7-இல் பகுதியை நீக்கிப் பொது வடிவாக்கி, x மற்றும் y கெழுக்களை இடமாற்றி ஒரு குறியை மாற்றிச் செங்குத்துக் கோட்டின் வடிவை எழுதுக.",
        "eq": "3y = 4x - 21 => 4x - 3y - 21 = 0; perpendicular line: 3x + 4y + k = 0",
        "math": {
          "latex": "\\begin{aligned} 3y &= 4x - 21 \\implies 4x - 3y - 21 = 0 \\\\ \\text{Perpendicular line:} &\\quad 3x + 4y + k = 0 \\end{aligned}",
          "display": true,
          "fallback": "3y = 4x - 21 => 4x - 3y - 21 = 0; perpendicular line: 3x + 4y + k = 0"
        }
      },
      {
        "en": "Substitute the point (7, -1) into 3x + 4y + k = 0 to determine k, then write the final equation.",
        "ta": "(7, -1) புள்ளியை 3x + 4y + k = 0-இல் பிரதியிட்டு k மதிப்பைக் கண்டு சமன்பாட்டை எழுதுக.",
        "eq": "3(7) + 4(-1) + k = 0 => 21 - 4 + k = 0 => k = -17 => 3x + 4y - 17 = 0",
        "math": {
          "latex": "\\begin{aligned} 3(7) + 4(-1) + k &= 0 \\\\ 21 - 4 + k &= 0 \\implies k = -17 \\\\ \\therefore\\; 3x + 4y - 17 &= 0 \\end{aligned}",
          "display": true,
          "fallback": "3(7) + 4(-1) + k = 0 => 21 - 4 + k = 0 => k = -17 => 3x + 4y - 17 = 0"
        }
      },
      {
        "en": "Understand Deeply — Slope product check: The given line has slope m1 = 4/3, and 3x + 4y - 17 = 0 has slope m2 = -3/4. Their product is (4/3)(-3/4) = -1, and 3(7) + 4(-1) - 17 = 0 confirms it passes through (7, -1).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சாய்வுப் பெருக்கல் சரிபார்ப்பு: கொடுக்கப்பட்ட கோட்டின் சாய்வு 4/3, நமது கோட்டின் சாய்வு -3/4; பெருக்கல் (4/3)(-3/4) = -1 மற்றும் (7, -1)-இல் 21 - 4 - 17 = 0 எனப் பொருந்துகிறது.",
        "eq": "m1 * m2 = (4/3)*(-3/4) = -1; 3(7) + 4(-1) - 17 = 0",
        "math": {
          "latex": "m_1 m_2 = \\dfrac{4}{3} \\times \\left(-\\dfrac{3}{4}\\right) = -1, \\qquad 3(7) + 4(-1) - 17 = 0",
          "display": true,
          "fallback": "m1 * m2 = (4/3)*(-3/4) = -1; 3(7) + 4(-1) - 17 = 0"
        }
      }
    ],
    "answer": "3x + 4y - 17 = 0",
    "answerTa": "3x + 4y - 17 = 0",
    "answerMath": {
      "latex": "3x + 4y - 17 = 0",
      "display": true,
      "fallback": "3x + 4y - 17 = 0"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Converts slope-intercept form to general form and applies the perpendicular-line template."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 233 / PDF p. 239, Tamil printed p. 240 / PDF p. 246.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-36",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.36",
      "ta": "எடுத்துக்காட்டு 5.36"
    },
    "title": {
      "en": "Vertical line through the intersection of two lines",
      "ta": "இரு கோடுகளின் வெட்டுப்புள்ளி வழியே Y-அச்சுக்கு இணையான கோடு"
    },
    "q": {
      "en": "Find the equation of a straight line parallel to Y axis and passing through the point of intersection of the lines 4x + 5y = 13 and x - 8y + 9 = 0.",
      "ta": "4x + 5y = 13 மற்றும் x - 8y + 9 = 0 ஆகிய நேர்க்கோடுகளின் வெட்டுப்புள்ளி வழிச் செல்வதும், Y-அச்சுக்கு இணையானதுமான நேர்க்கோட்டின் சமன்பாட்டைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Solve the two linear equations simultaneously to find their point of intersection (x, y), then write the vertical line through that point as x = c.",
        "ta": "விரைவுத் தீர்வு: கொடுக்கப்பட்ட இரு நேர்க்கோட்டுச் சமன்பாடுகளையும் தீர்த்து வெட்டுப்புள்ளி (x, y)-ஐக் கண்டு, அதன் வழியே Y-அச்சுக்கு இணையான கோட்டை x = c என எழுதுக.",
        "eq": "Solve 4x + 5y - 13 = 0 and x - 8y + 9 = 0 -> vertical line x = x0",
        "math": {
          "latex": "\\begin{cases} 4x + 5y - 13 = 0 \\\\ x - 8y + 9 = 0 \\end{cases} \\longrightarrow \\text{line } x = x_0",
          "display": true,
          "fallback": "Solve 4x + 5y - 13 = 0 and x - 8y + 9 = 0 -> vertical line x = x0"
        }
      },
      {
        "en": "Solve 4x + 5y - 13 = 0 (1) and x - 8y + 9 = 0 (2) by cross-multiplication (or elimination) to get the intersection coordinates.",
        "ta": "சமன்பாடு (1) 4x + 5y - 13 = 0 மற்றும் (2) x - 8y + 9 = 0 ஆகியவற்றைக் குறுக்குப் பெருக்கல் முறையில் தீர்த்து வெட்டுப்புள்ளியைக் காண்க.",
        "eq": "x/(45 - 104) = y/(-13 - 36) = 1/(-32 - 5) => x/(-59) = y/(-49) = 1/(-37) => x = 59/37, y = 49/37",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{x}{(5)(9) - (-8)(-13)} &= \\dfrac{y}{(-13)(1) - (9)(4)} = \\dfrac{1}{(4)(-8) - (1)(5)} \\\\ \\dfrac{x}{45 - 104} &= \\dfrac{y}{-13 - 36} = \\dfrac{1}{-32 - 5} \\\\ \\dfrac{x}{-59} &= \\dfrac{y}{-49} = \\dfrac{1}{-37} \\implies x = \\dfrac{59}{37},\\; y = \\dfrac{49}{37} \\end{aligned}",
          "display": true,
          "fallback": "x/(45 - 104) = y/(-13 - 36) = 1/(-32 - 5) => x/(-59) = y/(-49) = 1/(-37) => x = 59/37, y = 49/37"
        }
      },
      {
        "en": "A line parallel to the Y-axis has the form x = c. Since it passes through (59/37, 49/37), we have c = 59/37, giving 37x - 59 = 0.",
        "ta": "Y-அச்சுக்கு இணையான கோட்டின் சமன்பாடு x = c. இது (59/37, 49/37) வழிச் செல்வதால் c = 59/37; எனவே 37x - 59 = 0.",
        "eq": "x = 59/37 => 37x - 59 = 0",
        "math": {
          "latex": "x = \\dfrac{59}{37} \\implies 37x - 59 = 0",
          "display": true,
          "fallback": "x = 59/37 => 37x - 59 = 0"
        }
      },
      {
        "en": "Understand Deeply — Elimination shortcut: Since we only need the x-coordinate for a vertical line x = c, eliminating y directly via 8*(1) + 5*(2) gives 32x + 5x - 104 + 45 = 0 => 37x - 59 = 0 in one line—an instant verification!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — நேரடி நீக்கல் குறுக்குவழி: Y-அச்சுக்கு இணையான கோட்டிற்கு x-ஆயத்தொலை மட்டுமே போதும் என்பதால் 8×(1) + 5×(2) என y-ஐ நீக்கினால் 37x - 59 = 0 என ஒரே அடியில் சரிபார்க்கலாம்!",
        "eq": "8(4x + 5y - 13) + 5(x - 8y + 9) = 37x - 59 = 0",
        "math": {
          "latex": "8(4x + 5y - 13) + 5(x - 8y + 9) = 37x - 59 = 0",
          "display": true,
          "fallback": "8(4x + 5y - 13) + 5(x - 8y + 9) = 37x - 59 = 0"
        }
      }
    ],
    "answer": "37x - 59 = 0",
    "answerTa": "37x - 59 = 0",
    "answerMath": {
      "latex": "37x - 59 = 0",
      "display": true,
      "fallback": "37x - 59 = 0"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Solves a 2x2 linear system with fractional intersection coordinates and constructs a vertical line."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 233 / PDF p. 239, Tamil printed p. 240 / PDF p. 246.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-5-example-5-37",
    "classNum": 10,
    "chapter": "5",
    "exercise": "5.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Coordinate Geometry",
      "ta": "ஆயத்தொலை வடிவியல்"
    },
    "label": {
      "en": "Example 5.37",
      "ta": "எடுத்துக்காட்டு 5.37"
    },
    "title": {
      "en": "Tangent line, perpendicular through centre, and point of contact",
      "ta": "வட்டத்தின் தொடுகோடு, மையம் வழிச் செங்குத்து மற்றும் தொடுபுள்ளி"
    },
    "q": {
      "en": "The line joining the points A(0, 5) and B(4, 1) is a tangent to a circle whose centre C is at the point (4, 4). Find (i) the equation of the line AB, (ii) the equation of the line through C which is perpendicular to the line AB, (iii) the coordinates of the point of contact of tangent line AB with the circle.",
      "ta": "A(0, 5) மற்றும் B(4, 1) ஆகிய புள்ளிகளை இணைக்கும் கோடானது C(4, 4)-ஐ மையமாகக் கொண்ட வட்டத்தின் தொடுகோடு எனில், (i) AB என்ற கோட்டின் சமன்பாட்டைக் காண்க. (ii) C வழியாகவும் AB என்ற கோட்டிற்குச் செங்குத்தாகவும் உள்ள நேர்க்கோட்டின் சமன்பாட்டைக் காண்க. (iii) AB என்ற கோடானது வட்டத்தைத் தொடும் புள்ளியைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Find line AB using two-point form, write the perpendicular through centre C(4, 4) using the swapped-coefficient template, and intersect both lines to get the point of contact P.",
        "ta": "விரைவுத் தீர்வு: இரு புள்ளி வடிவில் AB-யின் சமன்பாட்டைக் கண்டு, C(4, 4) வழியாக AB-க்குச் செங்குத்தான கோட்டை எழுதி, இரு கோடுகளின் வெட்டுப்புள்ளியாக தொடுபுள்ளி P-ஐக் காண்க.",
        "eq": "Line AB -> perpendicular through C(4, 4) -> intersection P",
        "math": {
          "latex": "\\text{(i) Line } AB \\longrightarrow \\text{(ii) } CP \\perp AB \\text{ through } C(4, 4) \\longrightarrow \\text{(iii) } P = AB \\cap CP",
          "display": true,
          "fallback": "Line AB -> perpendicular through C(4, 4) -> intersection P"
        }
      },
      {
        "en": "For part (i), apply two-point form to A(0, 5) and B(4, 1).",
        "ta": "பகுதி (i)-க்கு, A(0, 5) மற்றும் B(4, 1) புள்ளிகளுக்கு இரு புள்ளி வடிவைப் பயன்படுத்துக.",
        "eq": "(y - 5)/(1 - 5) = (x - 0)/(4 - 0) => (y - 5)/(-4) = x/4 => y - 5 = -x => x + y - 5 = 0",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{y - 5}{1 - 5} &= \\dfrac{x - 0}{4 - 0} \\\\ \\dfrac{y - 5}{-4} &= \\dfrac{x}{4} \\implies y - 5 = -x \\\\ \\therefore\\; x + y - 5 &= 0 \\end{aligned}",
          "display": true,
          "fallback": "(y - 5)/(1 - 5) = (x - 0)/(4 - 0) => (y - 5)/(-4) = x/4 => y - 5 = -x => x + y - 5 = 0"
        }
      },
      {
        "en": "For part (ii), any line perpendicular to x + y - 5 = 0 has the form x - y + k = 0. Substitute C(4, 4) to get k = 0.",
        "ta": "பகுதி (ii)-க்கு, x + y - 5 = 0-க்குச் செங்குத்தான கோடு x - y + k = 0 ஆகும். C(4, 4)-ஐப் பிரதியிட k = 0 கிடைக்கும்.",
        "eq": "4 - 4 + k = 0 => k = 0 => x - y = 0",
        "math": {
          "latex": "\\begin{aligned} x - y + k &= 0 \\\\ \\text{At } C(4, 4): \\quad 4 - 4 + k = 0 &\\implies k = 0 \\\\ \\therefore\\; x - y &= 0 \\end{aligned}",
          "display": true,
          "fallback": "4 - 4 + k = 0 => k = 0 => x - y = 0"
        }
      },
      {
        "en": "For part (iii), solve x + y - 5 = 0 and x - y = 0 simultaneously to find the point of contact P.",
        "ta": "பகுதி (iii)-க்கு, x + y - 5 = 0 மற்றும் x - y = 0 ஆகிய இரு சமன்பாடுகளையும் தீர்த்து தொடுபுள்ளி P-ஐக் காண்க.",
        "eq": "Add equations: 2x - 5 = 0 => x = 5/2; since x = y, y = 5/2 => P(5/2, 5/2)",
        "math": {
          "latex": "\\begin{aligned} (x + y - 5) + (x - y) &= 0 \\\\ 2x = 5 &\\implies x = \\dfrac{5}{2} \\\\ \\text{From } x - y = 0: &\\quad y = \\dfrac{5}{2} \\implies P\\left(\\dfrac{5}{2},\\, \\dfrac{5}{2}\\right) \\end{aligned}",
          "display": true,
          "fallback": "Add equations: 2x - 5 = 0 => x = 5/2; since x = y, y = 5/2 => P(5/2, 5/2)"
        }
      },
      {
        "en": "Understand Deeply — Why the foot of the perpendicular is the point of contact: A tangent to a circle is always perpendicular to the radius at the point of contact, so P is the unique foot of the perpendicular from centre C(4, 4) onto line AB. The circle's radius is CP = sqrt((4 - 5/2)^2 + (4 - 5/2)^2) = (3/2)sqrt(2).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — செங்குத்து அடி ஏன் தொடுபுள்ளி: வட்டத்தின் தொடுகோடு தொடுபுள்ளியில் ஆரத்திற்குச் செங்குத்தாக இருக்கும்; எனவே மையம் C(4, 4)-இலிருந்து AB கோட்டிற்கு வரையப்பட்ட செங்குத்தின் அடியே தொடுபுள்ளி P ஆகும். வட்டத்தின் ஆரம் CP = (3/2)√2.",
        "eq": "Radius CP = sqrt((3/2)^2 + (3/2)^2) = (3/2)*sqrt(2)",
        "math": {
          "latex": "r = CP = \\sqrt{\\left(4 - \\dfrac{5}{2}\\right)^2 + \\left(4 - \\dfrac{5}{2}\\right)^2} = \\dfrac{3\\sqrt{2}}{2}",
          "display": true,
          "fallback": "Radius CP = sqrt((3/2)^2 + (3/2)^2) = (3/2)*sqrt(2)"
        }
      }
    ],
    "answer": "(i) x + y - 5 = 0; (ii) x - y = 0; (iii) P(5/2, 5/2)",
    "answerTa": "(i) x + y - 5 = 0; (ii) x - y = 0; (iii) P(5/2, 5/2)",
    "answerMath": {
      "latex": "\\text{(i) } x + y - 5 = 0, \\quad \\text{(ii) } x - y = 0, \\quad \\text{(iii) } P\\left(\\dfrac{5}{2},\\, \\dfrac{5}{2}\\right)",
      "display": true,
      "fallback": "(i) x + y - 5 = 0; (ii) x - y = 0; (iii) P(5/2, 5/2)"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Three-part coordinate geometry synthesis: two-point line, perpendicular through centre, and intersection."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 233 / PDF p. 239, Tamil printed p. 241 / PDF p. 247.",
    "edition": "2025",
    "translationReview": "pending"
  }
];

  const existingIds = new Set(grade.items.map((item) => item.id));
  const chapterIds = chapter && Array.isArray(chapter.textbookQuestionIds)
    ? chapter.textbookQuestionIds
    : null;
  const chapterIdSet = chapterIds ? new Set(chapterIds) : null;

  for (const item of items) {
    if (!existingIds.has(item.id)) {
      grade.items.push(item);
      existingIds.add(item.id);
    }
    if (chapterIds && !chapterIdSet.has(item.id)) {
      chapterIds.push(item.id);
      chapterIdSet.add(item.id);
    }
  }
})();
