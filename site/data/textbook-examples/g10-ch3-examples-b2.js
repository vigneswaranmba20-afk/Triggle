/* Class 10 · Chapter 3 · Algebra: TN SCERT 2025 Textbook Worked Examples 3.56–3.73 (Part B2 — Matrices).
 * Independently verified with SymPy; ChatGPT-style KaTeX typesetting with plain-text fallbacks.
 * Tamil wording requires independent editorial review (translationReview: "pending").
 */
(() => {
  'use strict';
  const grade = window.TRIGGLE_CLASSES?.[10];
  const chapter = window.TRIGGLE_CURRICULUM?.grades
    ?.find(g => g.grade === 10)?.chapters
    ?.find(c => String(c.number) === '3');
  if (!grade || !chapter) return;

  const examples = [
  {
    "id": "c10-3-example-3-56",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.56",
      "ta": "எடுத்துக்காட்டு 3.56"
    },
    "title": {
      "en": "Representing Worker Data as a Matrix",
      "ta": "தொழிலாளர் தரவை அணியாகக் குறித்தல்"
    },
    "q": {
      "en": "Three factories I, II, and III employ men and women workers as follows: Factory I has 23 men and 18 women; Factory II has 47 men and 36 women; Factory III has 15 men and 16 women. Write this data in matrix form and state what the entry in row 2, column 1 represents.",
      "ta": "I, II, III ஆகிய மூன்று தொழிற்சாலைகளில் உள்ள ஆண், பெண் பணியாளர்கள்: தொழிற்சாலை I-இல் 23 ஆண்கள், 18 பெண்கள்; தொழிற்சாலை II-இல் 47 ஆண்கள், 36 பெண்கள்; தொழிற்சாலை III-இல் 15 ஆண்கள், 16 பெண்கள். இத்தகவலை அணியாக எழுதி, 2-ஆம் நிரை 1-ஆம் நிரல் உறுப்பு எதைக் குறிக்கிறது எனக் கூறுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Assign each factory to a row (3 rows) and each worker category (Men, Women) to a column (2 columns) to build a 3 × 2 matrix, then read entry a_21.",
        "ta": "விரைவுத் தீர்வு: மூன்று தொழிற்சாலைகளை 3 நிரைகளாகவும், ஆண்-பெண் பிரிவுகளை 2 நிரல்களாகவும் கொண்டு 3 × 2 அணியை அமைத்து, a_21 உறுப்பை வாசிக்கவும்.",
        "eq": "Order of matrix = (number of factories) x (number of categories) = 3 x 2",
        "math": {
          "latex": "\\text{Order} = 3 \\times 2 \\quad (\\text{3 factories as rows, 2 categories as columns})",
          "display": true,
          "fallback": "Order of matrix = (number of factories) x (number of categories) = 3 x 2"
        }
      },
      {
        "en": "Place the counts for Factories I, II, and III into rows 1, 2, and 3 respectively, with Men in column 1 and Women in column 2.",
        "ta": "தொழிற்சாலைகள் I, II, III-இன் எண்ணிக்கைகளை முறையே 1, 2, 3-ஆம் நிரைகளிலும், ஆண்களை 1-ஆம் நிரலிலும் பெண்களை 2-ஆம் நிரலிலும் எழுதுக.",
        "eq": "A = [[23, 18], [47, 36], [15, 16]]",
        "math": {
          "latex": "A = \\begin{pmatrix} 23 & 18 \\\\ 47 & 36 \\\\ 15 & 16 \\end{pmatrix}_{3 \\times 2}",
          "display": true,
          "fallback": "A = [[23, 18], [47, 36], [15, 16]]"
        }
      },
      {
        "en": "Locate the entry at the intersection of the second row (Factory II) and the first column (Men): this is a_21 = 47.",
        "ta": "இரண்டாம் நிரை (தொழிற்சாலை II) மற்றும் முதலாவது நிரல் (ஆண்கள்) சந்திக்கும் இடத்தில் உள்ள உறுப்பு a_21 = 47 ஆகும்.",
        "eq": "a_21 = 47 (47 men workers in Factory II)",
        "math": {
          "latex": "a_{21} = 47 \\implies \\text{47 men workers in Factory II}",
          "display": true,
          "fallback": "a_21 = 47 (47 men workers in Factory II)"
        }
      },
      {
        "en": "Understand Deeply — In index notation a_ij, the first subscript i always selects the row and the second subscript j selects the column. Swapping them (a_12 = 18) refers to a completely different cell (women in Factory I).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — a_ij என்ற குறியீட்டில் முதல் கீழொட்டு i எப்போதும் நிரையையும், இரண்டாம் கீழொட்டு j நிரலையும் குறிக்கும். அவற்றை மாற்றினால் (a_12 = 18) வேறொரு தரவுப் புள்ளியைக் குறிக்கும்.",
        "eq": "a_21 = 47 != a_12 = 18",
        "math": {
          "latex": "a_{21} = 47 \\neq a_{12} = 18",
          "display": true,
          "fallback": "a_21 = 47 != a_12 = 18"
        }
      }
    ],
    "answer": "A = [[23, 18], [47, 36], [15, 16]]; the entry a_21 = 47 represents 47 men workers in Factory II.",
    "answerTa": "A = [[23, 18], [47, 36], [15, 16]]; a_21 = 47 என்பது தொழிற்சாலை II-இல் உள்ள 47 ஆண் தொழிலாளர்களைக் குறிக்கிறது.",
    "answerMath": {
      "latex": "A = \\begin{pmatrix} 23 & 18 \\\\ 47 & 36 \\\\ 15 & 16 \\end{pmatrix}, \\quad a_{21} = 47\\text{ (men workers in Factory II)}",
      "display": true,
      "fallback": "A = [[23, 18], [47, 36], [15, 16]]; the entry a_21 = 47 represents 47 men workers in Factory II."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct tabular-to-matrix encoding and reading a single indexed entry."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 142 / PDF p. 148, Tamil printed p. 145 / PDF p. 151.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-57",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.57",
      "ta": "எடுத்துக்காட்டு 3.57"
    },
    "title": {
      "en": "Possible Orders of a 16-Element Matrix",
      "ta": "16 உறுப்புகள் கொண்ட அணியின் சாத்தியமான வரிசைகள்"
    },
    "q": {
      "en": "Find all possible orders of a matrix that contains exactly 16 elements.",
      "ta": "16 உறுப்புகளைக் கொண்ட ஓர் அணிக்கு அமையக்கூடிய அனைத்து வரிசைகளையும் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: A matrix of order m × n contains mn elements, so list every ordered pair (m, n) of positive integers whose product is 16.",
        "ta": "விரைவுத் தீர்வு: m × n வரிசையுடைய அணியில் mn உறுப்புகள் இருக்கும். எனவே பெருக்கற்பலன் 16 தரும் அனைத்து இயல் எண் வரிசைச் சோடிகள் (m, n)-ஐப் பட்டியலிடவும்.",
        "eq": "m * n = 16 where m, n are positive integers",
        "math": {
          "latex": "m \\times n = 16, \\quad m, n \\in \\mathbb{N}",
          "display": true,
          "fallback": "m * n = 16 where m, n are positive integers"
        }
      },
      {
        "en": "Find all positive divisors of 16 (namely 1, 2, 4, 8, 16) and pair each divisor m with its cofactor n = 16 / m.",
        "ta": "16-இன் அனைத்து நேர் வகுத்திகளையும் (1, 2, 4, 8, 16) எடுத்து, ஒவ்வொன்றையும் n = 16 / m உடன் இணைக்கவும்.",
        "eq": "(1, 16), (2, 8), (4, 4), (8, 2), (16, 1)",
        "math": {
          "latex": "\\begin{aligned} 1 \\times 16 &= 16, \\quad 16 \\times 1 = 16 \\\\ 2 \\times 8 &= 16, \\quad 8 \\times 2 = 16 \\\\ 4 \\times 4 &= 16 \\end{aligned}",
          "display": true,
          "fallback": "(1, 16), (2, 8), (4, 4), (8, 2), (16, 1)"
        }
      },
      {
        "en": "Write each ordered pair as a matrix order m × n. There are 5 distinct possible orders.",
        "ta": "ஒவ்வொரு வரிசைச் சோடியையும் m × n என்ற அணி வரிசையாக எழுதவும். மொத்தம் 5 வெவ்வேறு வரிசைகள் கிடைக்கும்.",
        "eq": "Possible orders: 1 x 16, 16 x 1, 2 x 8, 8 x 2, 4 x 4",
        "math": {
          "latex": "1 \\times 16,\\; 16 \\times 1,\\; 2 \\times 8,\\; 8 \\times 2,\\; 4 \\times 4",
          "display": true,
          "fallback": "Possible orders: 1 x 16, 16 x 1, 2 x 8, 8 x 2, 4 x 4"
        }
      },
      {
        "en": "Understand Deeply — The number of possible orders equals the number of positive divisors of the element count. Since 16 = 2^4 is a perfect square, it has an odd number of divisors (4 + 1 = 5), including one square order (4 × 4).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சாத்தியமான வரிசைகளின் எண்ணிக்கை, உறுப்பு எண்ணிக்கையின் நேர் வகுத்திகளின் எண்ணிக்கைக்குச் சமம். 16 = 2^4 ஒரு முழு வர்க்கம் என்பதால், ஒற்றைப்படை எண்ணிக்கையில் (5) வரிசைகளும் அதில் ஒரு சதுர அணியும் (4 × 4) அமையும்.",
        "eq": "16 = 2^4 => number of divisors = 4 + 1 = 5",
        "math": {
          "latex": "16 = 2^4 \\implies \\text{Number of orders} = 4 + 1 = 5",
          "display": true,
          "fallback": "16 = 2^4 => number of divisors = 4 + 1 = 5"
        }
      }
    ],
    "answer": "1 × 16, 16 × 1, 2 × 8, 8 × 2, and 4 × 4",
    "answerTa": "1 × 16, 16 × 1, 2 × 8, 8 × 2 மற்றும் 4 × 4",
    "answerMath": {
      "latex": "1 \\times 16,\\; 16 \\times 1,\\; 2 \\times 8,\\; 8 \\times 2,\\; 4 \\times 4",
      "display": true,
      "fallback": "1 × 16, 16 × 1, 2 × 8, 8 × 2, and 4 × 4"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Listing ordered factor pairs of a small integer."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 143 / PDF p. 149, Tamil printed p. 145 / PDF p. 151.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-58",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.58",
      "ta": "எடுத்துக்காட்டு 3.58"
    },
    "title": {
      "en": "Constructing a 3 × 3 Matrix from a Formula",
      "ta": "சூத்திரத்திலிருந்து 3 × 3 அணியை அமைத்தல்"
    },
    "q": {
      "en": "Construct a 3 × 3 matrix A = (a_ij) whose entries are defined by a_ij = i^2 j^2.",
      "ta": "a_ij = i^2 j^2 என்ற விதியால் வரையறுக்கப்படும் 3 × 3 வரிசையுடைய அணி A = (a_ij)-ஐ அமைக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Write the general 3 × 3 template with indices i, j in {1, 2, 3}, evaluate a_ij = i^2 j^2 for all nine index pairs, and assemble the matrix.",
        "ta": "விரைவுத் தீர்வு: i, j ∈ {1, 2, 3} எனும் பொதுவான 3 × 3 அணி வடிவத்தை எழுதி, ஒன்பது உறுப்புகளையும் a_ij = i^2 j^2 மூலம் கணக்கிட்டு அணியை அமைக்கவும்.",
        "eq": "A = [[a_11, a_12, a_13], [a_21, a_22, a_23], [a_31, a_32, a_33]], a_ij = i^2 * j^2",
        "math": {
          "latex": "A = \\begin{pmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{pmatrix}, \\quad a_{ij} = i^2 j^2",
          "display": true,
          "fallback": "A = [[a_11, a_12, a_13], [a_21, a_22, a_23], [a_31, a_32, a_33]], a_ij = i^2 * j^2"
        }
      },
      {
        "en": "Compute Row 1 (i = 1), Row 2 (i = 2), and Row 3 (i = 3) by multiplying i^2 by j^2 for j = 1, 2, 3.",
        "ta": "நிரை 1 (i = 1), நிரை 2 (i = 2), நிரை 3 (i = 3) ஆகியவற்றிற்கு j = 1, 2, 3 எனப் பிரதியிட்டு i^2 j^2 மதிப்புகளைக் கணக்கிடுக.",
        "eq": "Row 1: 1, 4, 9; Row 2: 4, 16, 36; Row 3: 9, 36, 81",
        "math": {
          "latex": "\\begin{aligned} a_{11} &= 1^2 \\cdot 1^2 = 1, & a_{12} &= 1^2 \\cdot 2^2 = 4, & a_{13} &= 1^2 \\cdot 3^2 = 9 \\\\ a_{21} &= 2^2 \\cdot 1^2 = 4, & a_{22} &= 2^2 \\cdot 2^2 = 16, & a_{23} &= 2^2 \\cdot 3^2 = 36 \\\\ a_{31} &= 3^2 \\cdot 1^2 = 9, & a_{32} &= 3^2 \\cdot 2^2 = 36, & a_{33} &= 3^2 \\cdot 3^2 = 81 \\end{aligned}",
          "display": true,
          "fallback": "Row 1: 1, 4, 9; Row 2: 4, 16, 36; Row 3: 9, 36, 81"
        }
      },
      {
        "en": "Place the computed values into their respective positions to obtain the required 3 × 3 matrix.",
        "ta": "கணக்கிட்ட மதிப்புகளை அந்தந்த இடங்களில் எழுதி தேவையான 3 × 3 அணியைப் பெறுக.",
        "eq": "A = [[1, 4, 9], [4, 16, 36], [9, 36, 81]]",
        "math": {
          "latex": "A = \\begin{pmatrix} 1 & 4 & 9 \\\\ 4 & 16 & 36 \\\\ 9 & 36 & 81 \\end{pmatrix}",
          "display": true,
          "fallback": "A = [[1, 4, 9], [4, 16, 36], [9, 36, 81]]"
        }
      },
      {
        "en": "Understand Deeply — Because i^2 j^2 = j^2 i^2, swapping i and j leaves every entry unchanged (a_ij = a_ji). That guarantees A is a symmetric matrix (A^T = A), and each row is simply a scalar multiple of (1, 4, 9).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — i^2 j^2 = j^2 i^2 என்பதால் i மற்றும் j-ஐ மாற்றினாலும் உறுப்பு மாறாது (a_ij = a_ji). எனவே A ஒரு சமச்சீர் அணி (A^T = A) ஆகும்.",
        "eq": "a_ij = i^2 j^2 = j^2 i^2 = a_ji => A^T = A",
        "math": {
          "latex": "a_{ij} = i^2 j^2 = j^2 i^2 = a_{ji} \\implies A^T = A",
          "display": true,
          "fallback": "a_ij = i^2 j^2 = j^2 i^2 = a_ji => A^T = A"
        }
      }
    ],
    "answer": "A = [[1, 4, 9], [4, 16, 36], [9, 36, 81]]",
    "answerTa": "A = [[1, 4, 9], [4, 16, 36], [9, 36, 81]]",
    "answerMath": {
      "latex": "A = \\begin{pmatrix} 1 & 4 & 9 \\\\ 4 & 16 & 36 \\\\ 9 & 36 & 81 \\end{pmatrix}",
      "display": true,
      "fallback": "A = [[1, 4, 9], [4, 16, 36], [9, 36, 81]]"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct evaluation of an entrywise formula for nine index pairs."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 143 / PDF p. 149, Tamil printed p. 146 / PDF p. 152.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-59",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.59",
      "ta": "எடுத்துக்காட்டு 3.59"
    },
    "title": {
      "en": "Solving for Unknowns Using Equal Matrices",
      "ta": "சம அணிகள் மூலம் தெரியாத மதிப்புகளைக் காணுதல்"
    },
    "q": {
      "en": "Find the values of a, b, c, and d from the matrix equation [[a - b, 2a + c], [2a - b, 3c + d]] = [[1, 5], [0, 2]].",
      "ta": "[[a - b, 2a + c], [2a - b, 3c + d]] = [[1, 5], [0, 2]] என்ற அணிச் சமன்பாட்டிலிருந்து a, b, c, d மதிப்புகளைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Equate corresponding entries of the two equal 2 × 2 matrices to get four linear equations, solve the coupled pair in a and b first, then find c and d sequentially.",
        "ta": "விரைவுத் தீர்வு: இரு சம 2 × 2 அணிகளின் ஒத்த உறுப்புகளைச் சமப்படுத்தி நான்கு நேரிய சமன்பாடுகளைப் பெற்று, முதலில் a, b-ஐயும் பின்னர் c, d-ஐயும் தீர்க்கவும்.",
        "eq": "a - b = 1 (1), 2a + c = 5 (2), 2a - b = 0 (3), 3c + d = 2 (4)",
        "math": {
          "latex": "\\begin{pmatrix} a - b & 2a + c \\\\ 2a - b & 3c + d \\end{pmatrix} = \\begin{pmatrix} 1 & 5 \\\\ 0 & 2 \\end{pmatrix} \\implies \\begin{aligned} a - b &= 1 && (1) \\\\ 2a + c &= 5 && (2) \\\\ 2a - b &= 0 && (3) \\\\ 3c + d &= 2 && (4) \\end{aligned}",
          "display": true,
          "fallback": "a - b = 1 (1), 2a + c = 5 (2), 2a - b = 0 (3), 3c + d = 2 (4)"
        }
      },
      {
        "en": "Subtract equation (1) from equation (3) to eliminate b immediately and find a, then substitute back into (3) to get b.",
        "ta": "சமன்பாடு (3)-இலிருந்து சமன்பாடு (1)-ஐக் கழித்து b-ஐ நீக்கி a மதிப்பைக் கண்டு, பின்னர் (3)-இல் பிரதியிட்டு b-ஐப் பெறுக.",
        "eq": "(2a - b) - (a - b) = 0 - 1 => a = -1; b = 2a = -2",
        "math": {
          "latex": "\\begin{aligned} (2a - b) - (a - b) &= 0 - 1 \\implies a = -1 \\\\ b &= 2a = 2(-1) = -2 \\end{aligned}",
          "display": true,
          "fallback": "(2a - b) - (a - b) = 0 - 1 => a = -1; b = 2a = -2"
        }
      },
      {
        "en": "Substitute a = -1 into equation (2) to find c, and substitute c into equation (4) to find d.",
        "ta": "a = -1 என்பதை (2)-இல் பிரதியிட்டு c-ஐயும், c மதிப்பை (4)-இல் பிரதியிட்டு d-ஐயும் கணக்கிடுக.",
        "eq": "2(-1) + c = 5 => c = 7; 3(7) + d = 2 => d = -19",
        "math": {
          "latex": "\\begin{aligned} 2(-1) + c &= 5 \\implies c = 7 \\\\ 3(7) + d &= 2 \\implies d = 2 - 21 = -19 \\end{aligned}",
          "display": true,
          "fallback": "2(-1) + c = 5 => c = 7; 3(7) + d = 2 => d = -19"
        }
      },
      {
        "en": "Understand Deeply — Always verify the four values in the original matrix: (-1) - (-2) = 1, 2(-1) + 7 = 5, 2(-1) - (-2) = 0, and 3(7) + (-19) = 2. Every cell matches, confirming no sign error occurred.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கிடைத்த மதிப்புகளை மூல அணியில் சரிபார்க்கவும்: (-1) - (-2) = 1, 2(-1) + 7 = 5, 2(-1) - (-2) = 0, 3(7) - 19 = 2. அனைத்து உறுப்புகளும் துல்லியமாகப் பொருந்துகின்றன.",
        "eq": "Check: [[-1 - (-2), -2 + 7], [-2 - (-2), 21 - 19]] = [[1, 5], [0, 2]]",
        "math": {
          "latex": "\\begin{pmatrix} -1 - (-2) & 2(-1) + 7 \\\\ 2(-1) - (-2) & 3(7) + (-19) \\end{pmatrix} = \\begin{pmatrix} 1 & 5 \\\\ 0 & 2 \\end{pmatrix}",
          "display": true,
          "fallback": "Check: [[-1 - (-2), -2 + 7], [-2 - (-2), 21 - 19]] = [[1, 5], [0, 2]]"
        }
      }
    ],
    "answer": "a = -1, b = -2, c = 7, d = -19",
    "answerTa": "a = -1, b = -2, c = 7, d = -19",
    "answerMath": {
      "latex": "a = -1,\\quad b = -2,\\quad c = 7,\\quad d = -19",
      "display": true,
      "fallback": "a = -1, b = -2, c = 7, d = -19"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Equating entries of equal 2 × 2 matrices yields a simple triangular linear system."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 143 / PDF p. 149, Tamil printed p. 146 / PDF p. 152.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-60",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.60",
      "ta": "எடுத்துக்காட்டு 3.60"
    },
    "title": {
      "en": "Addition of Two 3 × 3 Matrices",
      "ta": "இரு 3 × 3 அணிகளின் கூட்டல்"
    },
    "q": {
      "en": "Given A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]] and B = [[1, 7, 0], [1, 3, 1], [2, 4, 0]], find A + B.",
      "ta": "A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]] மற்றும் B = [[1, 7, 0], [1, 3, 1], [2, 4, 0]] எனில், A + B-ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Verify that both A and B have the same order (3 × 3), then add each pair of corresponding entries a_ij + b_ij.",
        "ta": "விரைவுத் தீர்வு: A மற்றும் B இரண்டும் ஒரே 3 × 3 வரிசையைக் கொண்டிருப்பதை உறுதி செய்து, ஒத்த உறுப்புகள் a_ij + b_ij-ஐக் கூட்டவும்.",
        "eq": "Order of A = 3 x 3, Order of B = 3 x 3 => A + B is defined of order 3 x 3",
        "math": {
          "latex": "\\text{Order}(A) = \\text{Order}(B) = 3 \\times 3 \\implies A + B \\text{ is defined}",
          "display": true,
          "fallback": "Order of A = 3 x 3, Order of B = 3 x 3 => A + B is defined of order 3 x 3"
        }
      },
      {
        "en": "Add corresponding entries row by row across all nine positions.",
        "ta": "ஒன்பது இடங்களிலும் உள்ள ஒத்த உறுப்புகளை நிரை வாரியாகக் கூட்டவும்.",
        "eq": "A + B = [[1+1, 2+7, 3+0], [4+1, 5+3, 6+1], [7+2, 8+4, 9+0]]",
        "math": {
          "latex": "A + B = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{pmatrix} + \\begin{pmatrix} 1 & 7 & 0 \\\\ 1 & 3 & 1 \\\\ 2 & 4 & 0 \\end{pmatrix} = \\begin{pmatrix} 1+1 & 2+7 & 3+0 \\\\ 4+1 & 5+3 & 6+1 \\\\ 7+2 & 8+4 & 9+0 \\end{pmatrix}",
          "display": true,
          "fallback": "A + B = [[1+1, 2+7, 3+0], [4+1, 5+3, 6+1], [7+2, 8+4, 9+0]]"
        }
      },
      {
        "en": "Simplify each sum to obtain the final 3 × 3 matrix.",
        "ta": "ஒவ்வொரு கூட்டலையும் சுருக்கி இறுதி 3 × 3 அணியைப் பெறுக.",
        "eq": "A + B = [[2, 9, 3], [5, 8, 7], [9, 12, 9]]",
        "math": {
          "latex": "A + B = \\begin{pmatrix} 2 & 9 & 3 \\\\ 5 & 8 & 7 \\\\ 9 & 12 & 9 \\end{pmatrix}",
          "display": true,
          "fallback": "A + B = [[2, 9, 3], [5, 8, 7], [9, 12, 9]]"
        }
      },
      {
        "en": "Understand Deeply — A quick arithmetic check is comparing the sum of all entries: the entries of A sum to 45 and those of B sum to 19, so the entries of A + B must sum to 45 + 19 = 64 (and 2+9+3+5+8+7+9+12+9 = 64).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — விரைவுச் சரிபார்ப்பாக அனைத்து உறுப்புகளின் கூட்டுத்தொகையை ஒப்பிடலாம்: A-இன் கூட்டுத்தொகை 45, B-இன் கூட்டுத்தொகை 19; எனவே A + B-இன் கூட்டுத்தொகை 45 + 19 = 64 ஆக இருக்க வேண்டும்.",
        "eq": "Sum(A) + Sum(B) = 45 + 19 = 64 = Sum(A + B)",
        "math": {
          "latex": "\\sum a_{ij} + \\sum b_{ij} = 45 + 19 = 64 = \\sum (a_{ij} + b_{ij})",
          "display": true,
          "fallback": "Sum(A) + Sum(B) = 45 + 19 = 64 = Sum(A + B)"
        }
      }
    ],
    "answer": "A + B = [[2, 9, 3], [5, 8, 7], [9, 12, 9]]",
    "answerTa": "A + B = [[2, 9, 3], [5, 8, 7], [9, 12, 9]]",
    "answerMath": {
      "latex": "A + B = \\begin{pmatrix} 2 & 9 & 3 \\\\ 5 & 8 & 7 \\\\ 9 & 12 & 9 \\end{pmatrix}",
      "display": true,
      "fallback": "A + B = [[2, 9, 3], [5, 8, 7], [9, 12, 9]]"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct entrywise addition of two same-order integer matrices."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 145 / PDF p. 151, Tamil printed p. 148 / PDF p. 154.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-61",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.61",
      "ta": "எடுத்துக்காட்டு 3.61"
    },
    "title": {
      "en": "Combining Exam Marks Using Matrix Addition",
      "ta": "அணிக் கூட்டல் மூலம் தேர்வு மதிப்பெண்களை ஒருங்கிணைத்தல்"
    },
    "q": {
      "en": "Average marks of Groups 1, 2, and 3 in Tamil, English, Science, and Mathematics across two examinations are given by A = [[22, 15, 14, 23], [50, 62, 21, 30], [53, 80, 32, 40]] and B = [[20, 38, 15, 40], [18, 12, 17, 80], [81, 47, 52, 18]]. Find the matrix of combined marks for all three groups.",
      "ta": "குழு 1, 2, 3 மாணவர்கள் தமிழ், ஆங்கிலம், அறிவியல், கணிதம் ஆகிய பாடங்களில் இரு தேர்வுகளில் பெற்ற சராசரி மதிப்பெண்கள் A = [[22, 15, 14, 23], [50, 62, 21, 30], [53, 80, 32, 40]] மற்றும் B = [[20, 38, 15, 40], [18, 12, 17, 80], [81, 47, 52, 18]] எனக் கொடுக்கப்பட்டுள்ளன. இரு தேர்வுகளின் மொத்த மதிப்பெண் அணியைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Both A and B are 3 × 4 matrices with matching rows (Groups 1–3) and columns (Tamil, English, Science, Mathematics), so compute A + B entrywise.",
        "ta": "விரைவுத் தீர்வு: A மற்றும் B இரண்டும் ஒரே நிரை (குழு 1–3) மற்றும் நிரல் (நான்கு பாடங்கள்) அமைப்புடைய 3 × 4 அணிகள் என்பதால், A + B-ஐ உறுப்பு வாரியாகக் கூட்டவும்.",
        "eq": "Total marks matrix = A + B (order 3 x 4)",
        "math": {
          "latex": "\\text{Total Marks} = A + B \\quad (\\text{both of order } 3 \\times 4)",
          "display": true,
          "fallback": "Total marks matrix = A + B (order 3 x 4)"
        }
      },
      {
        "en": "Add corresponding subject scores for each group across the two examinations.",
        "ta": "ஒவ்வொரு குழுவிற்கும் அந்தந்த பாடங்களின் இரு தேர்வு மதிப்பெண்களைக் கூட்டவும்.",
        "eq": "A + B = [[22+20, 15+38, 14+15, 23+40], [50+18, 62+12, 21+17, 30+80], [53+81, 80+47, 32+52, 40+18]]",
        "math": {
          "latex": "A + B = \\begin{pmatrix} 22+20 & 15+38 & 14+15 & 23+40 \\\\ 50+18 & 62+12 & 21+17 & 30+80 \\\\ 53+81 & 80+47 & 32+52 & 40+18 \\end{pmatrix}",
          "display": true,
          "fallback": "A + B = [[22+20, 15+38, 14+15, 23+40], [50+18, 62+12, 21+17, 30+80], [53+81, 80+47, 32+52, 40+18]]"
        }
      },
      {
        "en": "Evaluate all twelve sums to obtain the combined marks matrix.",
        "ta": "பன்னிரண்டு கூட்டல்களையும் கணக்கிட்டு மொத்த மதிப்பெண் அணியை எழுதுக.",
        "eq": "A + B = [[42, 53, 29, 63], [68, 74, 38, 110], [134, 127, 84, 58]]",
        "math": {
          "latex": "A + B = \\begin{pmatrix} 42 & 53 & 29 & 63 \\\\ 68 & 74 & 38 & 110 \\\\ 134 & 127 & 84 & 58 \\end{pmatrix}",
          "display": true,
          "fallback": "A + B = [[42, 53, 29, 63], [68, 74, 38, 110], [134, 127, 84, 58]]"
        }
      },
      {
        "en": "Understand Deeply — Matrix addition is meaningful in data tables only when both matrices share not just the same dimensions (3 × 4), but also the exact same row and column labels in the same order.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — தரவு அட்டவணைகளில் அணிக் கூட்டல் பொருளுடையதாக இருக்க, இரு அணிகளும் ஒரே வரிசையைப் பெற்றிருப்பதுடன் நிரை, நிரல் தலைப்புகளும் ஒரே வரிசையில் ஒத்திருக்க வேண்டும்.",
        "eq": "Row 3 (Group 3) totals: Tamil 134, English 127, Science 84, Maths 58",
        "math": {
          "latex": "\\text{Group 3 totals: } (134,\\; 127,\\; 84,\\; 58)",
          "display": true,
          "fallback": "Row 3 (Group 3) totals: Tamil 134, English 127, Science 84, Maths 58"
        }
      }
    ],
    "answer": "A + B = [[42, 53, 29, 63], [68, 74, 38, 110], [134, 127, 84, 58]]",
    "answerTa": "A + B = [[42, 53, 29, 63], [68, 74, 38, 110], [134, 127, 84, 58]]",
    "answerMath": {
      "latex": "A + B = \\begin{pmatrix} 42 & 53 & 29 & 63 \\\\ 68 & 74 & 38 & 110 \\\\ 134 & 127 & 84 & 58 \\end{pmatrix}",
      "display": true,
      "fallback": "A + B = [[42, 53, 29, 63], [68, 74, 38, 110], [134, 127, 84, 58]]"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Applied entrywise addition of two 3 × 4 data matrices."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 145 / PDF p. 151, Tamil printed p. 148 / PDF p. 154.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-62",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.62",
      "ta": "எடுத்துக்காட்டு 3.62"
    },
    "title": {
      "en": "Checking Order Compatibility for Matrix Addition",
      "ta": "அணிக் கூட்டலுக்கான வரிசைப் பொருத்தத்தை ஆராய்தல்"
    },
    "q": {
      "en": "Given A = [[1, 3, -2], [5, -4, 6], [-3, 2, 9]] and B = [[1, 8], [3, 4], [9, 6]], find A + B if possible.",
      "ta": "A = [[1, 3, -2], [5, -4, 6], [-3, 2, 9]] மற்றும் B = [[1, 8], [3, 4], [9, 6]] எனில், A + B-ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Determine the order (rows × columns) of A and B first; matrix addition is defined only when both matrices have identical orders.",
        "ta": "விரைவுத் தீர்வு: முதலில் A மற்றும் B அணிகளின் வரிசைகளைக் காண்க; இரு அணிகளும் ஒரே வரிசையைப் பெற்றிருந்தால் மட்டுமே கூட்டல் வரையறுக்கப்படும்.",
        "eq": "Order of A = 3 x 3; Order of B = 3 x 2",
        "math": {
          "latex": "A = \\begin{pmatrix} 1 & 3 & -2 \\\\ 5 & -4 & 6 \\\\ -3 & 2 & 9 \\end{pmatrix}_{3 \\times 3}, \\quad B = \\begin{pmatrix} 1 & 8 \\\\ 3 & 4 \\\\ 9 & 6 \\end{pmatrix}_{3 \\times 2}",
          "display": true,
          "fallback": "Order of A = 3 x 3; Order of B = 3 x 2"
        }
      },
      {
        "en": "Compare the dimensions: A has 3 rows and 3 columns (3 × 3), whereas B has 3 rows and only 2 columns (3 × 2). Because 3 × 3 ≠ 3 × 2, the third column of A has no matching entries in B.",
        "ta": "வரிசைகளை ஒப்பிடுகையில் A-க்கு 3 நிரைகள், 3 நிரல்கள் (3 × 3) உள்ளன; ஆனால் B-க்கு 3 நிரைகள், 2 நிரல்கள் (3 × 2) மட்டுமே உள்ளன. எனவே A-இன் 3-ஆம் நிரலுக்கு B-இல் ஒத்த உறுப்புகள் இல்லை.",
        "eq": "3 x 3 != 3 x 2 => A + B is not possible",
        "math": {
          "latex": "\\text{Order}(A) = 3 \\times 3 \\neq 3 \\times 2 = \\text{Order}(B) \\implies A + B \\text{ is not defined}",
          "display": true,
          "fallback": "3 x 3 != 3 x 2 => A + B is not possible"
        }
      },
      {
        "en": "Understand Deeply — Notice that although A + B is impossible here, the product AB IS defined because the number of columns of A (3) equals the number of rows of B (3). Addition requires identical orders, whereas multiplication matches inner dimensions.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இங்கு A + B சாத்தியமில்லை என்றாலும், A-இன் நிரல் எண்ணிக்கை (3) B-இன் நிரை எண்ணிக்கைக்கு (3) சமமாக இருப்பதால் பெருக்கல் AB வரையறுக்கப்படும். கூட்டலுக்கு முழு வரிசையும் சமமாக இருக்க வேண்டும்.",
        "eq": "Addition needs m1 = m2 and n1 = n2; here n1 = 3 != n2 = 2",
        "math": {
          "latex": "\\text{Addition requires } (m_1, n_1) = (m_2, n_2),\\text{ here } (3, 3) \\neq (3, 2)",
          "display": true,
          "fallback": "Addition needs m1 = m2 and n1 = n2; here n1 = 3 != n2 = 2"
        }
      }
    ],
    "answer": "A + B is not possible because A (3 × 3) and B (3 × 2) have different orders.",
    "answerTa": "A (3 × 3) மற்றும் B (3 × 2) ஆகியவை வெவ்வேறு வரிசைகளைக் கொண்டிருப்பதால் A + B காண இயலாது.",
    "answerMath": {
      "latex": "A + B \\text{ is not possible } (3 \\times 3 \\neq 3 \\times 2)",
      "display": true,
      "fallback": "A + B is not possible because A (3 × 3) and B (3 × 2) have different orders."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Conceptual check on dimension compatibility for matrix addition."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 146 / PDF p. 152, Tamil printed p. 148 / PDF p. 154.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-63",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.63",
      "ta": "எடுத்துக்காட்டு 3.63"
    },
    "title": {
      "en": "Scalar Multiplication Combined with Matrix Addition",
      "ta": "திசையிலி பெருக்கல் மற்றும் அணிக் கூட்டல்"
    },
    "q": {
      "en": "Given A = [[7, 8, 6], [1, 3, 9], [-4, 3, -1]] and B = [[4, 11, -3], [-1, 2, 4], [7, 5, 0]], compute 2A + B.",
      "ta": "A = [[7, 8, 6], [1, 3, 9], [-4, 3, -1]] மற்றும் B = [[4, 11, -3], [-1, 2, 4], [7, 5, 0]] எனில், 2A + B-ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Confirm both A and B are 3 × 3 matrices, multiply every entry of A by the scalar 2 to form 2A, and then add B entrywise.",
        "ta": "விரைவுத் தீர்வு: A, B இரண்டும் 3 × 3 அணிகள் என்பதை உறுதி செய்து, A-இன் ஒவ்வொரு உறுப்பையும் 2-ஆல் பெருக்கி 2A-ஐப் பெற்று, பின்னர் B உடன் கூட்டவும்.",
        "eq": "2A = [[14, 16, 12], [2, 6, 18], [-8, 6, -2]]",
        "math": {
          "latex": "2A = 2\\begin{pmatrix} 7 & 8 & 6 \\\\ 1 & 3 & 9 \\\\ -4 & 3 & -1 \\end{pmatrix} = \\begin{pmatrix} 14 & 16 & 12 \\\\ 2 & 6 & 18 \\\\ -8 & 6 & -2 \\end{pmatrix}",
          "display": true,
          "fallback": "2A = [[14, 16, 12], [2, 6, 18], [-8, 6, -2]]"
        }
      },
      {
        "en": "Add the scaled matrix 2A to matrix B by summing corresponding entries.",
        "ta": "கிடைத்த 2A அணியுடன் B அணியின் ஒத்த உறுப்புகளைக் கூட்டவும்.",
        "eq": "2A + B = [[14+4, 16+11, 12-3], [2-1, 6+2, 18+4], [-8+7, 6+5, -2+0]]",
        "math": {
          "latex": "2A + B = \\begin{pmatrix} 14 & 16 & 12 \\\\ 2 & 6 & 18 \\\\ -8 & 6 & -2 \\end{pmatrix} + \\begin{pmatrix} 4 & 11 & -3 \\\\ -1 & 2 & 4 \\\\ 7 & 5 & 0 \\end{pmatrix} = \\begin{pmatrix} 14+4 & 16+11 & 12-3 \\\\ 2-1 & 6+2 & 18+4 \\\\ -8+7 & 6+5 & -2+0 \\end{pmatrix}",
          "display": true,
          "fallback": "2A + B = [[14+4, 16+11, 12-3], [2-1, 6+2, 18+4], [-8+7, 6+5, -2+0]]"
        }
      },
      {
        "en": "Simplify each entry to obtain the final 3 × 3 matrix.",
        "ta": "ஒவ்வொரு உறுப்பையும் சுருக்கி இறுதி அணியை எழுதுக.",
        "eq": "2A + B = [[18, 27, 9], [1, 8, 22], [-1, 11, -2]]",
        "math": {
          "latex": "2A + B = \\begin{pmatrix} 18 & 27 & 9 \\\\ 1 & 8 & 22 \\\\ -1 & 11 & -2 \\end{pmatrix}",
          "display": true,
          "fallback": "2A + B = [[18, 27, 9], [1, 8, 22], [-1, 11, -2]]"
        }
      },
      {
        "en": "Understand Deeply — Scalar multiplication acts uniformly on every entry without changing the order of the matrix, so any linear combination pA + qB is defined whenever A and B have the same order.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — திசையிலி பெருக்கல் அணியின் வரிசையை மாற்றாமல் அனைத்து உறுப்புகளையும் ஒரே எண்ணால் பெருக்கும். எனவே A, B ஒரே வரிசையில் இருந்தால் எந்த நேரிய சேர்க்கை pA + qB-ம் வரையறுக்கப்படும்.",
        "eq": "(2A + B)_ij = 2a_ij + b_ij for all i, j in {1, 2, 3}",
        "math": {
          "latex": "(2A + B)_{ij} = 2a_{ij} + b_{ij} \\quad (1 \\le i, j \\le 3)",
          "display": true,
          "fallback": "(2A + B)_ij = 2a_ij + b_ij for all i, j in {1, 2, 3}"
        }
      }
    ],
    "answer": "2A + B = [[18, 27, 9], [1, 8, 22], [-1, 11, -2]]",
    "answerTa": "2A + B = [[18, 27, 9], [1, 8, 22], [-1, 11, -2]]",
    "answerMath": {
      "latex": "2A + B = \\begin{pmatrix} 18 & 27 & 9 \\\\ 1 & 8 & 22 \\\\ -1 & 11 & -2 \\end{pmatrix}",
      "display": true,
      "fallback": "2A + B = [[18, 27, 9], [1, 8, 22], [-1, 11, -2]]"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Single integer scalar multiplication followed by 3 × 3 matrix addition."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 146 / PDF p. 152, Tamil printed p. 149 / PDF p. 155.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-64",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.64",
      "ta": "எடுத்துக்காட்டு 3.64"
    },
    "title": {
      "en": "Linear Combination with Fractions and Radicals",
      "ta": "பின்னங்கள் மற்றும் வர்க்கமூலங்களுடன் அணிக் கழித்தல்"
    },
    "q": {
      "en": "Given A = [[5, 4, -2], [1/2, 3/4, sqrt(2)], [1, 9, 4]] and B = [[-7, 4, -3], [1/4, 7/2, 3], [5, -6, 9]], find 4A - 3B.",
      "ta": "A = [[5, 4, -2], [1/2, 3/4, sqrt(2)], [1, 9, 4]] மற்றும் B = [[-7, 4, -3], [1/4, 7/2, 3], [5, -6, 9]] எனில், 4A - 3B-ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Since A and B are both 3 × 3 matrices, compute 4A and -3B separately by scalar multiplication, then add corresponding entries carefully keeping fractions and radicals exact.",
        "ta": "விரைவுத் தீர்வு: A, B இரண்டும் 3 × 3 அணிகள் என்பதால், முதலில் 4A மற்றும் -3B அணிகளைத் தனித்தனியாகக் கணக்கிட்டு, பின்னர் பின்னங்கள் மற்றும் வர்க்கமூலங்களைத் துல்லியமாகக் கூட்டவும்.",
        "eq": "4A = [[20, 16, -8], [2, 3, 4*sqrt(2)], [4, 36, 16]]",
        "math": {
          "latex": "4A = 4\\begin{pmatrix} 5 & 4 & -2 \\\\ \\dfrac{1}{2} & \\dfrac{3}{4} & \\sqrt{2} \\\\ 1 & 9 & 4 \\end{pmatrix} = \\begin{pmatrix} 20 & 16 & -8 \\\\ 2 & 3 & 4\\sqrt{2} \\\\ 4 & 36 & 16 \\end{pmatrix}",
          "display": true,
          "fallback": "4A = [[20, 16, -8], [2, 3, 4*sqrt(2)], [4, 36, 16]]"
        }
      },
      {
        "en": "Multiply every entry of B by -3 so that subtracting 3B becomes adding -3B, reducing sign mistakes.",
        "ta": "கழித்தலில் குறிப் பிழை ஏற்படாமல் இருக்க B-இன் ஒவ்வொரு உறுப்பையும் -3-ஆல் பெருக்கி -3B அணியைப் பெறுக.",
        "eq": "-3B = [[21, -12, 9], [-3/4, -21/2, -9], [-15, 18, -27]]",
        "math": {
          "latex": "-3B = -3\\begin{pmatrix} -7 & 4 & -3 \\\\ \\dfrac{1}{4} & \\dfrac{7}{2} & 3 \\\\ 5 & -6 & 9 \\end{pmatrix} = \\begin{pmatrix} 21 & -12 & 9 \\\\ -\\dfrac{3}{4} & -\\dfrac{21}{2} & -9 \\\\ -15 & 18 & -27 \\end{pmatrix}",
          "display": true,
          "fallback": "-3B = [[21, -12, 9], [-3/4, -21/2, -9], [-15, 18, -27]]"
        }
      },
      {
        "en": "Add 4A and -3B entrywise, using common denominators for the fractional entries in Row 2: 2 - 3/4 = 5/4 and 3 - 21/2 = -15/2.",
        "ta": "4A மற்றும் -3B அணிகளின் ஒத்த உறுப்புகளைக் கூட்டவும்; இரண்டாம் நிரையில் 2 - 3/4 = 5/4 மற்றும் 3 - 21/2 = -15/2 எனப் பொதுப் பகுதியுடன் சுருக்கவும்.",
        "eq": "4A - 3B = [[41, 4, 1], [5/4, -15/2, 4*sqrt(2) - 9], [-11, 54, -11]]",
        "math": {
          "latex": "\\begin{aligned} 4A - 3B &= \\begin{pmatrix} 20+21 & 16-12 & -8+9 \\\\ 2-\\dfrac{3}{4} & 3-\\dfrac{21}{2} & 4\\sqrt{2}-9 \\\\ 4-15 & 36+18 & 16-27 \\end{pmatrix} \\\\ &= \\begin{pmatrix} 41 & 4 & 1 \\\\ \\dfrac{5}{4} & -\\dfrac{15}{2} & 4\\sqrt{2}-9 \\\\ -11 & 54 & -11 \\end{pmatrix} \\end{aligned}",
          "display": true,
          "fallback": "4A - 3B = [[41, 4, 1], [5/4, -15/2, 4*sqrt(2) - 9], [-11, 54, -11]]"
        }
      },
      {
        "en": "Understand Deeply — Converting 4A - 3B into 4A + (-3B) handles double negatives cleanly (such as 4(-2) - 3(-3) = -8 + 9 = 1). Leave irrational entries like 4√2 - 9 in exact radical form.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — 4A - 3B என்பதை 4A + (-3B) என மாற்றிச் செய்வதால் இரட்டைக் கழித்தல் குறிப் பிழைகள் தவிர்க்கப்படும். 4√2 - 9 போன்ற விகிதமுறா உறுப்புகளைத் துல்லிய வடிவத்திலேயே வைத்திருக்க வேண்டும்.",
        "eq": "Row 2 checks: 2 - 3/4 = (8 - 3)/4 = 5/4; 3 - 21/2 = (6 - 21)/2 = -15/2",
        "math": {
          "latex": "2 - \\dfrac{3}{4} = \\dfrac{8 - 3}{4} = \\dfrac{5}{4}, \\qquad 3 - \\dfrac{21}{2} = \\dfrac{6 - 21}{2} = -\\dfrac{15}{2}",
          "display": true,
          "fallback": "Row 2 checks: 2 - 3/4 = (8 - 3)/4 = 5/4; 3 - 21/2 = (6 - 21)/2 = -15/2"
        }
      }
    ],
    "answer": "4A - 3B = [[41, 4, 1], [5/4, -15/2, 4√2 - 9], [-11, 54, -11]]",
    "answerTa": "4A - 3B = [[41, 4, 1], [5/4, -15/2, 4√2 - 9], [-11, 54, -11]]",
    "answerMath": {
      "latex": "4A - 3B = \\begin{pmatrix} 41 & 4 & 1 \\\\ \\dfrac{5}{4} & -\\dfrac{15}{2} & 4\\sqrt{2}-9 \\\\ -11 & 54 & -11 \\end{pmatrix}",
      "display": true,
      "fallback": "4A - 3B = [[41, 4, 1], [5/4, -15/2, 4√2 - 9], [-11, 54, -11]]"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Linear combination of 3 × 3 matrices involving fractions, negative signs, and a surd."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 146 / PDF p. 152, Tamil printed p. 149 / PDF p. 155.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-65",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.65",
      "ta": "எடுத்துக்காட்டு 3.65"
    },
    "title": {
      "en": "Solving a Matrix Addition Equation for Four Unknowns",
      "ta": "அணிக் கூட்டல் சமன்பாட்டிலிருந்து நான்கு மாறிகளைக் காணுதல்"
    },
    "q": {
      "en": "Determine a, b, c, and d from the matrix equation [[d, 8], [3b, a]] + [[3, a], [-2, -4]] = [[2, 2a], [b, 4c]] + [[0, 1], [-5, 0]].",
      "ta": "[[d, 8], [3b, a]] + [[3, a], [-2, -4]] = [[2, 2a], [b, 4c]] + [[0, 1], [-5, 0]] என்ற அணிச் சமன்பாட்டிலிருந்து a, b, c, d மதிப்புகளைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Combine the matrix sums on both the left-hand side and right-hand side into single 2 × 2 matrices, then equate corresponding cells to solve four linear equations.",
        "ta": "விரைவுத் தீர்வு: இடது மற்றும் வலது பக்கங்களில் உள்ள அணிகளை முதலில் கூட்டி ஒற்றை 2 × 2 அணிகளாக எழுதி, பின்னர் ஒத்த உறுப்புகளைச் சமப்படுத்தி நான்கு நேரிய சமன்பாடுகளைத் தீர்க்கவும்.",
        "eq": "[[d+3, 8+a], [3b-2, a-4]] = [[2, 2a+1], [b-5, 4c]]",
        "math": {
          "latex": "\\begin{pmatrix} d+3 & 8+a \\\\ 3b-2 & a-4 \\end{pmatrix} = \\begin{pmatrix} 2 & 2a+1 \\\\ b-5 & 4c \\end{pmatrix}",
          "display": true,
          "fallback": "[[d+3, 8+a], [3b-2, a-4]] = [[2, 2a+1], [b-5, 4c]]"
        }
      },
      {
        "en": "Equate the first three pairs of corresponding entries to solve directly for d, a, and b.",
        "ta": "முதல் மூன்று ஒத்த உறுப்புகளைச் சமப்படுத்தி d, a, b ஆகியவற்றை நேரடியாகக் காண்க.",
        "eq": "d + 3 = 2 => d = -1; 8 + a = 2a + 1 => a = 7; 3b - 2 = b - 5 => 2b = -3 => b = -3/2",
        "math": {
          "latex": "\\begin{aligned} d + 3 &= 2 \\implies d = -1 \\\\ 8 + a &= 2a + 1 \\implies a = 7 \\\\ 3b - 2 &= b - 5 \\implies 2b = -3 \\implies b = -\\dfrac{3}{2} \\end{aligned}",
          "display": true,
          "fallback": "d + 3 = 2 => d = -1; 8 + a = 2a + 1 => a = 7; 3b - 2 = b - 5 => 2b = -3 => b = -3/2"
        }
      },
      {
        "en": "Equate the bottom-right entries (a - 4 = 4c) and substitute a = 7 to obtain c.",
        "ta": "கீழ்-வலது உறுப்புகளை (a - 4 = 4c) சமப்படுத்தி, a = 7 எனப் பிரதியிட்டு c-ஐக் காண்க.",
        "eq": "a - 4 = 4c => 7 - 4 = 4c => 4c = 3 => c = 3/4",
        "math": {
          "latex": "a - 4 = 4c \\implies 7 - 4 = 4c \\implies c = \\dfrac{3}{4}",
          "display": true,
          "fallback": "a - 4 = 4c => 7 - 4 = 4c => 4c = 3 => c = 3/4"
        }
      },
      {
        "en": "Understand Deeply — Notice that each cell equation either isolates one variable immediately (d, a, b) or links to a variable already solved (c via a). Simplifying each side into a single matrix before equating entries prevents missing any constant terms.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒத்த உறுப்புகளைச் சமப்படுத்துவதற்கு முன்பு இரு பக்கங்களையும் ஒற்றை அணிகளாகக் கூட்டிச் சுருக்குவதால் மாறிலி உறுப்புகள் விடுபடும் பிழை தவிர்க்கப்படும்.",
        "eq": "Check LHS = RHS = [[2, 15], [-13/2, 3]]",
        "math": {
          "latex": "\\text{Check: } \\begin{pmatrix} -1+3 & 8+7 \\\\ -\\dfrac{9}{2}-2 & 7-4 \\end{pmatrix} = \\begin{pmatrix} 2 & 15 \\\\ -\\dfrac{13}{2} & 3 \\end{pmatrix}",
          "display": true,
          "fallback": "Check LHS = RHS = [[2, 15], [-13/2, 3]]"
        }
      }
    ],
    "answer": "a = 7, b = -3/2, c = 3/4, d = -1",
    "answerTa": "a = 7, b = -3/2, c = 3/4, d = -1",
    "answerMath": {
      "latex": "a = 7,\\quad b = -\\dfrac{3}{2},\\quad c = \\dfrac{3}{4},\\quad d = -1",
      "display": true,
      "fallback": "a = 7, b = -3/2, c = 3/4, d = -1"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Requires combining matrix sums first and solving four decoupled linear equations with fractional solutions."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 147 / PDF p. 153, Tamil printed p. 150 / PDF p. 156.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-66",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.66",
      "ta": "எடுத்துக்காட்டு 3.66"
    },
    "title": {
      "en": "Linear Combinations of Three 3 × 3 Matrices",
      "ta": "மூன்று 3 × 3 அணிகளின் நேரிய சேர்க்கைகள்"
    },
    "q": {
      "en": "Let A = [[1, 8, 3], [3, 5, 0], [8, 7, 6]], B = [[8, -6, -4], [2, 11, -3], [0, 1, 5]], and C = [[5, 3, 0], [-1, -7, 2], [1, 4, 3]]. Compute (i) 3A + 2B - C and (ii) (1/2)A - (3/2)B.",
      "ta": "A = [[1, 8, 3], [3, 5, 0], [8, 7, 6]], B = [[8, -6, -4], [2, 11, -3], [0, 1, 5]], C = [[5, 3, 0], [-1, -7, 2], [1, 4, 3]] எனில், (i) 3A + 2B - C மற்றும் (ii) (1/2)A - (3/2)B ஆகியவற்றைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: All three matrices have order 3 × 3. For (i), scale A by 3, B by 2, and C by -1 and sum entrywise. For (ii), factor out 1/2 to compute A - 3B with integers first, then divide every entry by 2.",
        "ta": "விரைவுத் தீர்வு: மூன்று அணிகளும் 3 × 3 வரிசையுடையவை. (i)-க்கு 3A, 2B, -C ஆகியவற்றைக் கூட்டுக. (ii)-க்கு 1/2-ஐப் பொதுவாக எடுத்து முதலில் A - 3B-ஐ முழு எண்களில் கணக்கிட்டுப் பின்னர் 2-ஆல் வகுக்கவும்.",
        "eq": "(i) 3A = [[3, 24, 9], [9, 15, 0], [24, 21, 18]]; 2B = [[16, -12, -8], [4, 22, -6], [0, 2, 10]]; -C = [[-5, -3, 0], [1, 7, -2], [-1, -4, -3]]",
        "math": {
          "latex": "3A + 2B - C = \\begin{pmatrix} 3 & 24 & 9 \\\\ 9 & 15 & 0 \\\\ 24 & 21 & 18 \\end{pmatrix} + \\begin{pmatrix} 16 & -12 & -8 \\\\ 4 & 22 & -6 \\\\ 0 & 2 & 10 \\end{pmatrix} + \\begin{pmatrix} -5 & -3 & 0 \\\\ 1 & 7 & -2 \\\\ -1 & -4 & -3 \\end{pmatrix}",
          "display": true,
          "fallback": "(i) 3A = [[3, 24, 9], [9, 15, 0], [24, 21, 18]]; 2B = [[16, -12, -8], [4, 22, -6], [0, 2, 10]]; -C = [[-5, -3, 0], [1, 7, -2], [-1, -4, -3]]"
        }
      },
      {
        "en": "Sum the three scaled matrices entrywise to finish part (i).",
        "ta": "மூன்று அணிகளின் ஒத்த உறுப்புகளைக் கூட்டிப் பகுதி (i)-இன் விடையைப் பெறுக.",
        "eq": "3A + 2B - C = [[14, 9, 1], [14, 44, -8], [23, 19, 25]]",
        "math": {
          "latex": "3A + 2B - C = \\begin{pmatrix} 3+16-5 & 24-12-3 & 9-8+0 \\\\ 9+4+1 & 15+22+7 & 0-6-2 \\\\ 24+0-1 & 21+2-4 & 18+10-3 \\end{pmatrix} = \\begin{pmatrix} 14 & 9 & 1 \\\\ 14 & 44 & -8 \\\\ 23 & 19 & 25 \\end{pmatrix}",
          "display": true,
          "fallback": "3A + 2B - C = [[14, 9, 1], [14, 44, -8], [23, 19, 25]]"
        }
      },
      {
        "en": "For part (ii), factor out 1/2: (1/2)A - (3/2)B = (1/2)(A - 3B). Compute A + (-3B) first, then divide each entry by 2.",
        "ta": "பகுதி (ii)-க்கு 1/2-ஐப் பொதுவாக எடுத்து (1/2)(A - 3B) என எழுதி, முதலில் A + (-3B)-ஐக் கண்டு ஒவ்வொரு உறுப்பையும் 2-ஆல் வகுக்கவும்.",
        "eq": "(1/2)(A - 3B) = (1/2)[[-23, 26, 15], [-3, -28, 9], [8, 4, -9]] = [[-23/2, 13, 15/2], [-3/2, -14, 9/2], [4, 2, -9/2]]",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{1}{2}A - \\dfrac{3}{2}B &= \\dfrac{1}{2}(A - 3B) \\\\ &= \\dfrac{1}{2}\\left[\\begin{pmatrix} 1 & 8 & 3 \\\\ 3 & 5 & 0 \\\\ 8 & 7 & 6 \\end{pmatrix} + \\begin{pmatrix} -24 & 18 & 12 \\\\ -6 & -33 & 9 \\\\ 0 & -3 & -15 \\end{pmatrix}\\right] \\\\ &= \\dfrac{1}{2}\\begin{pmatrix} -23 & 26 & 15 \\\\ -3 & -28 & 9 \\\\ 8 & 4 & -9 \\end{pmatrix} = \\begin{pmatrix} -\\dfrac{23}{2} & 13 & \\dfrac{15}{2} \\\\ -\\dfrac{3}{2} & -14 & \\dfrac{9}{2} \\\\ 4 & 2 & -\\dfrac{9}{2} \\end{pmatrix} \\end{aligned}",
          "display": true,
          "fallback": "(1/2)(A - 3B) = (1/2)[[-23, 26, 15], [-3, -28, 9], [8, 4, -9]] = [[-23/2, 13, 15/2], [-3/2, -14, 9/2], [4, 2, -9/2]]"
        }
      },
      {
        "en": "Understand Deeply — Factoring out the common fractional scalar 1/2 before subtracting keeps all intermediate arithmetic in integers, which is faster and far less error-prone than working with fractions across eighteen entries.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொதுப் பின்னக் காரணியான 1/2-ஐ முதலிலேயே வெளியில் எடுத்துச் செய்வதால் இடைநிலைக் கணக்கீடுகள் முழு எண்களாகவே அமைந்து பிழைகள் குறையும்.",
        "eq": "pA + qB = (1/2)(A - 3B) when p = 1/2, q = -3/2",
        "math": {
          "latex": "\\dfrac{1}{2}A - \\dfrac{3}{2}B = \\dfrac{1}{2}(A - 3B)",
          "display": true,
          "fallback": "pA + qB = (1/2)(A - 3B) when p = 1/2, q = -3/2"
        }
      }
    ],
    "answer": "(i) [[14, 9, 1], [14, 44, -8], [23, 19, 25]]; (ii) [[-23/2, 13, 15/2], [-3/2, -14, 9/2], [4, 2, -9/2]]",
    "answerTa": "(i) [[14, 9, 1], [14, 44, -8], [23, 19, 25]]; (ii) [[-23/2, 13, 15/2], [-3/2, -14, 9/2], [4, 2, -9/2]]",
    "answerMath": {
      "latex": "\\text{(i) } \\begin{pmatrix} 14 & 9 & 1 \\\\ 14 & 44 & -8 \\\\ 23 & 19 & 25 \\end{pmatrix}, \\qquad \\text{(ii) } \\begin{pmatrix} -\\dfrac{23}{2} & 13 & \\dfrac{15}{2} \\\\ -\\dfrac{3}{2} & -14 & \\dfrac{9}{2} \\\\ 4 & 2 & -\\dfrac{9}{2} \\end{pmatrix}",
      "display": true,
      "fallback": "(i) [[14, 9, 1], [14, 44, -8], [23, 19, 25]]; (ii) [[-23/2, 13, 15/2], [-3/2, -14, 9/2], [4, 2, -9/2]]"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Two-part linear combination of 3 × 3 matrices including fractional scalars."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 148 / PDF p. 154, Tamil printed p. 151 / PDF p. 157.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-67",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.67",
      "ta": "எடுத்துக்காட்டு 3.67"
    },
    "title": {
      "en": "Product of a 2 × 3 Matrix and a 3 × 3 Matrix",
      "ta": "2 × 3 மற்றும் 3 × 3 அணிகளின் பெருக்கல்"
    },
    "q": {
      "en": "Given A = [[1, 2, 0], [3, 1, 5]] and B = [[8, 3, 1], [2, 4, 1], [5, 3, 1]], find the matrix product AB.",
      "ta": "A = [[1, 2, 0], [3, 1, 5]] மற்றும் B = [[8, 3, 1], [2, 4, 1], [5, 3, 1]] எனில், AB-ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Check inner dimensions — A is 2 × 3 and B is 3 × 3, so their inner dimensions match (3 = 3) and AB will be a 2 × 3 matrix formed by row-by-column dot products.",
        "ta": "விரைவுத் தீர்வு: A-இன் வரிசை 2 × 3, B-இன் வரிசை 3 × 3. A-இன் நிரல் எண்ணிக்கையும் B-இன் நிரை எண்ணிக்கையும் சமம் (3 = 3) என்பதால் AB-இன் வரிசை 2 × 3 ஆகும்; நிரை-நிரல் பெருக்கல் மூலம் கணக்கிடவும்.",
        "eq": "Order of A = 2 x 3, Order of B = 3 x 3 => Order of AB = 2 x 3",
        "math": {
          "latex": "A_{2 \\times 3} \\cdot B_{3 \\times 3} = (AB)_{2 \\times 3}",
          "display": true,
          "fallback": "Order of A = 2 x 3, Order of B = 3 x 3 => Order of AB = 2 x 3"
        }
      },
      {
        "en": "Multiply each row of A by each column of B, summing the three pairwise products for each of the six entries.",
        "ta": "A-இன் ஒவ்வொரு நிரையையும் B-இன் ஒவ்வொரு நிரலுடனும் பெருக்கிக் கூட்டி ஆறு உறுப்புகளையும் எழுதுக.",
        "eq": "AB = [[1*8+2*2+0*5, 1*3+2*4+0*3, 1*1+2*1+0*1], [3*8+1*2+5*5, 3*3+1*4+5*3, 3*1+1*1+5*1]]",
        "math": {
          "latex": "\\begin{aligned} AB &= \\begin{pmatrix} 1 & 2 & 0 \\\\ 3 & 1 & 5 \\end{pmatrix} \\begin{pmatrix} 8 & 3 & 1 \\\\ 2 & 4 & 1 \\\\ 5 & 3 & 1 \\end{pmatrix} \\\\ &= \\begin{pmatrix} 1(8)+2(2)+0(5) & 1(3)+2(4)+0(3) & 1(1)+2(1)+0(1) \\\\ 3(8)+1(2)+5(5) & 3(3)+1(4)+5(3) & 3(1)+1(1)+5(1) \\end{pmatrix} \\end{aligned}",
          "display": true,
          "fallback": "AB = [[1*8+2*2+0*5, 1*3+2*4+0*3, 1*1+2*1+0*1], [3*8+1*2+5*5, 3*3+1*4+5*3, 3*1+1*1+5*1]]"
        }
      },
      {
        "en": "Simplify each sum to get the 2 × 3 product matrix AB.",
        "ta": "ஒவ்வொரு கூட்டலையும் சுருக்கி 2 × 3 பெருக்கல் அணி AB-ஐப் பெறுக.",
        "eq": "AB = [[8+4+0, 3+8+0, 1+2+0], [24+2+25, 9+4+15, 3+1+5]] = [[12, 11, 3], [51, 28, 9]]",
        "math": {
          "latex": "AB = \\begin{pmatrix} 8+4+0 & 3+8+0 & 1+2+0 \\\\ 24+2+25 & 9+4+15 & 3+1+5 \\end{pmatrix} = \\begin{pmatrix} 12 & 11 & 3 \\\\ 51 & 28 & 9 \\end{pmatrix}",
          "display": true,
          "fallback": "AB = [[8+4+0, 3+8+0, 1+2+0], [24+2+25, 9+4+15, 3+1+5]] = [[12, 11, 3], [51, 28, 9]]"
        }
      },
      {
        "en": "Understand Deeply — Notice that BA is NOT defined here because B is 3 × 3 and A is 2 × 3 (3 ≠ 2). Also notice Column 3 of B is all 1s, so Column 3 of AB simply equals the row sums of A: 1 + 2 + 0 = 3 and 3 + 1 + 5 = 9.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — B-இன் வரிசை 3 × 3, A-இன் வரிசை 2 × 3 (3 ≠ 2) என்பதால் BA வரையறுக்கப்படாது. மேலும் B-இன் 3-ஆம் நிரல் முழுவதும் 1 என்பதால் AB-இன் 3-ஆம் நிரல் A-இன் நிரை கூட்டுத்தொகைகளான 3 மற்றும் 9 ஆக அமைகிறது.",
        "eq": "Column 3 check: 1 + 2 + 0 = 3, 3 + 1 + 5 = 9",
        "math": {
          "latex": "\\text{Row sums of } A: \\quad 1+2+0 = 3, \\quad 3+1+5 = 9",
          "display": true,
          "fallback": "Column 3 check: 1 + 2 + 0 = 3, 3 + 1 + 5 = 9"
        }
      }
    ],
    "answer": "AB = [[12, 11, 3], [51, 28, 9]]",
    "answerTa": "AB = [[12, 11, 3], [51, 28, 9]]",
    "answerMath": {
      "latex": "AB = \\begin{pmatrix} 12 & 11 & 3 \\\\ 51 & 28 & 9 \\end{pmatrix}",
      "display": true,
      "fallback": "AB = [[12, 11, 3], [51, 28, 9]]"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Non-square matrix multiplication (2 × 3 by 3 × 3) requiring six 3-term dot products."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 150 / PDF p. 156, Tamil printed p. 153 / PDF p. 159.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-68",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.68",
      "ta": "எடுத்துக்காட்டு 3.68"
    },
    "title": {
      "en": "Non-Commutativity of Matrix Multiplication",
      "ta": "அணிப் பெருக்கலின் பரிமாற்றின்மை"
    },
    "q": {
      "en": "Given A = [[2, 1], [1, 3]] and B = [[2, 0], [1, 3]], find AB and BA, and check whether AB = BA.",
      "ta": "A = [[2, 1], [1, 3]] மற்றும் B = [[2, 0], [1, 3]] எனில், AB மற்றும் BA ஆகியவற்றைக் கண்டு AB = BA என்பது சரியா என ஆராய்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Both A and B are 2 × 2 square matrices, so both products AB and BA exist as 2 × 2 matrices. Compute each product separately and compare corresponding entries.",
        "ta": "விரைவுத் தீர்வு: A, B இரண்டும் 2 × 2 சதுர அணிகள் என்பதால் AB மற்றும் BA இரண்டும் 2 × 2 அணிகளாகக் கிடைக்கும். இரண்டையும் தனித்தனியாகக் கணக்கிட்டு ஒப்பிடவும்.",
        "eq": "AB = [[2*2+1*1, 2*0+1*3], [1*2+3*1, 1*0+3*3]] = [[5, 3], [5, 9]]",
        "math": {
          "latex": "AB = \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix} \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix} = \\begin{pmatrix} 4+1 & 0+3 \\\\ 2+3 & 0+9 \\end{pmatrix} = \\begin{pmatrix} 5 & 3 \\\\ 5 & 9 \\end{pmatrix}",
          "display": true,
          "fallback": "AB = [[2*2+1*1, 2*0+1*3], [1*2+3*1, 1*0+3*3]] = [[5, 3], [5, 9]]"
        }
      },
      {
        "en": "Now multiply in the reverse order to compute BA.",
        "ta": "இப்போது வரிசையை மாற்றி BA பெருக்கலைக் கணக்கிடுக.",
        "eq": "BA = [[2*2+0*1, 2*1+0*3], [1*2+3*1, 1*1+3*3]] = [[4, 2], [5, 10]]",
        "math": {
          "latex": "BA = \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix} \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix} = \\begin{pmatrix} 4+0 & 2+0 \\\\ 2+3 & 1+9 \\end{pmatrix} = \\begin{pmatrix} 4 & 2 \\\\ 5 & 10 \\end{pmatrix}",
          "display": true,
          "fallback": "BA = [[2*2+0*1, 2*1+0*3], [1*2+3*1, 1*1+3*3]] = [[4, 2], [5, 10]]"
        }
      },
      {
        "en": "Compare AB and BA entry by entry: even the very first entry differs (5 ≠ 4), so AB ≠ BA.",
        "ta": "AB மற்றும் BA அணிகளின் ஒத்த உறுப்புகளை ஒப்பிடும்போது முதல் உறுப்பே வேறுபடுகிறது (5 ≠ 4); எனவே AB ≠ BA.",
        "eq": "[[5, 3], [5, 9]] != [[4, 2], [5, 10]] => AB != BA",
        "math": {
          "latex": "\\begin{pmatrix} 5 & 3 \\\\ 5 & 9 \\end{pmatrix} \\neq \\begin{pmatrix} 4 & 2 \\\\ 5 & 10 \\end{pmatrix} \\implies AB \\neq BA",
          "display": true,
          "fallback": "[[5, 3], [5, 9]] != [[4, 2], [5, 10]] => AB != BA"
        }
      },
      {
        "en": "Understand Deeply — Unlike real numbers, matrix multiplication is NOT commutative in general. Because AB ≠ BA, algebraic identities like (A + B)^2 = A^2 + AB + BA + B^2 cannot be simplified to A^2 + 2AB + B^2 unless A and B specifically commute.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மெய் எண்களைப் போலன்றி அணிப் பெருக்கல் பொதுவாகப் பரிமாற்றுப் பண்பை நிறைவு செய்யாது. AB ≠ BA என்பதால் (A + B)^2 = A^2 + AB + BA + B^2 என்பதைப் பொதுவாக A^2 + 2AB + B^2 என எழுத முடியாது.",
        "eq": "In general AB != BA; here tr(AB) = 5 + 9 = 14 = 4 + 10 = tr(BA) even though AB != BA",
        "math": {
          "latex": "\\operatorname{tr}(AB) = 5 + 9 = 14 = 4 + 10 = \\operatorname{tr}(BA), \\quad \\text{yet } AB \\neq BA",
          "display": true,
          "fallback": "In general AB != BA; here tr(AB) = 5 + 9 = 14 = 4 + 10 = tr(BA) even though AB != BA"
        }
      }
    ],
    "answer": "AB = [[5, 3], [5, 9]], BA = [[4, 2], [5, 10]]; therefore AB ≠ BA.",
    "answerTa": "AB = [[5, 3], [5, 9]], BA = [[4, 2], [5, 10]]; எனவே AB ≠ BA.",
    "answerMath": {
      "latex": "AB = \\begin{pmatrix} 5 & 3 \\\\ 5 & 9 \\end{pmatrix}, \\quad BA = \\begin{pmatrix} 4 & 2 \\\\ 5 & 10 \\end{pmatrix} \\implies AB \\neq BA",
      "display": true,
      "fallback": "AB = [[5, 3], [5, 9]], BA = [[4, 2], [5, 10]]; therefore AB ≠ BA."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two 2 × 2 matrix products demonstrating non-commutativity."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 151 / PDF p. 157, Tamil printed p. 154 / PDF p. 160.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-69",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.69",
      "ta": "எடுத்துக்காட்டு 3.69"
    },
    "title": {
      "en": "Verifying Commutative Property for Two Matrices",
      "ta": "இரு அணிகளுக்குப் பெருக்கல் பரிமாற்று விதியைச் சரிபார்த்தல்"
    },
    "q": {
      "en": "Given A = [[2, -2*sqrt(2)], [sqrt(2), 2]] and B = [[2, 2*sqrt(2)], [-sqrt(2), 2]], show that AB = BA.",
      "ta": "A = [[2, -2*sqrt(2)], [sqrt(2), 2]] மற்றும் B = [[2, 2*sqrt(2)], [-sqrt(2), 2]] எனில், அணிகளின் பெருக்கலைப் பொறுத்து A, B ஆகியவை பரிமாற்று விதியை நிறைவு செய்யும் (AB = BA) எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compute LHS = AB and RHS = BA independently using √2 · √2 = 2, and verify that both products yield the exact same 2 × 2 matrix.",
        "ta": "விரைவுத் தீர்வு: √2 · √2 = 2 என்பதைப் பயன்படுத்தி இடப்பக்கம் AB மற்றும் வலப்பக்கம் BA ஆகியவற்றைத் தனித்தனியாகக் கணக்கிட்டு இரண்டும் சமம் எனக் காட்டுக.",
        "eq": "LHS = AB = [[4 + 4, 4*sqrt(2) - 4*sqrt(2)], [2*sqrt(2) - 2*sqrt(2), 4 + 4]] = [[8, 0], [0, 8]]",
        "math": {
          "latex": "\\begin{aligned} \\text{LHS} = AB &= \\begin{pmatrix} 2 & -2\\sqrt{2} \\\\ \\sqrt{2} & 2 \\end{pmatrix} \\begin{pmatrix} 2 & 2\\sqrt{2} \\\\ -\\sqrt{2} & 2 \\end{pmatrix} \\\\ &= \\begin{pmatrix} 4 + 2\\sqrt{2}\\cdot\\sqrt{2} & 4\\sqrt{2} - 4\\sqrt{2} \\\\ 2\\sqrt{2} - 2\\sqrt{2} & 2\\sqrt{2}\\cdot\\sqrt{2} + 4 \\end{pmatrix} \\\\ &= \\begin{pmatrix} 4+4 & 0 \\\\ 0 & 4+4 \\end{pmatrix} = \\begin{pmatrix} 8 & 0 \\\\ 0 & 8 \\end{pmatrix} \\end{aligned}",
          "display": true,
          "fallback": "LHS = AB = [[4 + 4, 4*sqrt(2) - 4*sqrt(2)], [2*sqrt(2) - 2*sqrt(2), 4 + 4]] = [[8, 0], [0, 8]]"
        }
      },
      {
        "en": "Compute RHS = BA by multiplying B on the left and A on the right.",
        "ta": "வலப்பக்கம் BA-ஐக் கணக்கிடுக.",
        "eq": "RHS = BA = [[4 + 4, -4*sqrt(2) + 4*sqrt(2)], [-2*sqrt(2) + 2*sqrt(2), 4 + 4]] = [[8, 0], [0, 8]]",
        "math": {
          "latex": "\\begin{aligned} \\text{RHS} = BA &= \\begin{pmatrix} 2 & 2\\sqrt{2} \\\\ -\\sqrt{2} & 2 \\end{pmatrix} \\begin{pmatrix} 2 & -2\\sqrt{2} \\\\ \\sqrt{2} & 2 \\end{pmatrix} \\\\ &= \\begin{pmatrix} 4 + 4 & -4\\sqrt{2} + 4\\sqrt{2} \\\\ -2\\sqrt{2} + 2\\sqrt{2} & 4 + 4 \\end{pmatrix} = \\begin{pmatrix} 8 & 0 \\\\ 0 & 8 \\end{pmatrix} \\end{aligned}",
          "display": true,
          "fallback": "RHS = BA = [[4 + 4, -4*sqrt(2) + 4*sqrt(2)], [-2*sqrt(2) + 2*sqrt(2), 4 + 4]] = [[8, 0], [0, 8]]"
        }
      },
      {
        "en": "Since both LHS and RHS equal [[8, 0], [0, 8]], we conclude AB = BA; thus A and B commute under matrix multiplication.",
        "ta": "இடப்பக்கம் மற்றும் வலப்பக்கம் இரண்டும் [[8, 0], [0, 8]] என்பதால் AB = BA; எனவே A மற்றும் B பரிமாற்று விதியை நிறைவு செய்கின்றன.",
        "eq": "AB = BA = [[8, 0], [0, 8]] = 8I_2",
        "math": {
          "latex": "AB = BA = \\begin{pmatrix} 8 & 0 \\\\ 0 & 8 \\end{pmatrix} = 8I_2",
          "display": true,
          "fallback": "AB = BA = [[8, 0], [0, 8]] = 8I_2"
        }
      },
      {
        "en": "Understand Deeply — Notice why AB = BA = 8I_2 happens here: B is actually the adjugate of A (and det(A) = 2(2) - (-2√2)(√2) = 4 + 4 = 8). Every invertible matrix commutes with its adjugate and inverse!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இங்கு AB = BA = 8I_2 என ஒரு திசையிலி அணி கிடைத்ததற்குக் காரணம், B என்பது A-இன் சேர்ப்பு அணியாக (adjugate) இருப்பதுதான். எந்த அணியும் அதன் நேர்மாறு அணியுடன் பரிமாற்றுப் பண்பை நிறைவு செய்யும்.",
        "eq": "A * B = 8 * I_2 => (1/8)B is the multiplicative inverse of A",
        "math": {
          "latex": "AB = BA = 8I_2 \\implies A^{-1} = \\dfrac{1}{8}B",
          "display": true,
          "fallback": "A * B = 8 * I_2 => (1/8)B is the multiplicative inverse of A"
        }
      }
    ],
    "answer": "AB = BA = [[8, 0], [0, 8]]; hence A and B satisfy the commutative property.",
    "answerTa": "AB = BA = [[8, 0], [0, 8]]; எனவே A மற்றும் B பெருக்கல் பரிமாற்று விதியை நிறைவு செய்கின்றன.",
    "answerMath": {
      "latex": "AB = BA = \\begin{pmatrix} 8 & 0 \\\\ 0 & 8 \\end{pmatrix} \\implies \\text{Commutative property verified}",
      "display": true,
      "fallback": "AB = BA = [[8, 0], [0, 8]]; hence A and B satisfy the commutative property."
    },
    "difficulty": {
      "level": "medium",
      "basis": "Matrix multiplication with square roots and sign cancellations verifying AB = BA."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 151 / PDF p. 157, Tamil printed p. 154 / PDF p. 160.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-70",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.70",
      "ta": "எடுத்துக்காட்டு 3.70"
    },
    "title": {
      "en": "Solving a Linear System Written in Matrix Form",
      "ta": "அணி வடிவ நேரிய சமன்பாட்டுத் தொகுப்பைத் தீர்த்தல்"
    },
    "q": {
      "en": "Solve for x and y: [[2, 1], [1, 2]] * [[x], [y]] = [[4], [5]].",
      "ta": "[[2, 1], [1, 2]] * [[x], [y]] = [[4], [5]] என்ற அணிச் சமன்பாட்டைத் தீர்த்து x, y மதிப்புகளைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Multiply the 2 × 2 coefficient matrix by the 2 × 1 column vector to form two linear equations in x and y, then solve by elimination.",
        "ta": "விரைவுத் தீர்வு: 2 × 2 கெழு அணியை 2 × 1 நிரல் அணியுடன் பெருக்கி x, y-இல் இரு நேரிய சமன்பாடுகளைப் பெற்று நீக்கல் முறையில் தீர்க்கவும்.",
        "eq": "[[2x + y], [x + 2y]] = [[4], [5]] => 2x + y = 4 (1), x + 2y = 5 (2)",
        "math": {
          "latex": "\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 2x + y \\\\ x + 2y \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix} \\implies \\begin{aligned} 2x + y &= 4 && (1) \\\\ x + 2y &= 5 && (2) \\end{aligned}",
          "display": true,
          "fallback": "[[2x + y], [x + 2y]] = [[4], [5]] => 2x + y = 4 (1), x + 2y = 5 (2)"
        }
      },
      {
        "en": "Multiply equation (2) by 2 to get 2x + 4y = 10, and subtract it from equation (1) to eliminate x and solve for y.",
        "ta": "சமன்பாடு (2)-ஐ 2-ஆல் பெருக்கி 2x + 4y = 10 எனப் பெற்று, அதை (1)-இலிருந்து கழித்து y மதிப்பைக் காண்க.",
        "eq": "(2x + y) - (2x + 4y) = 4 - 10 => -3y = -6 => y = 2",
        "math": {
          "latex": "\\begin{aligned} (2x + y) - 2(x + 2y) &= 4 - 2(5) \\\\ -3y &= -6 \\implies y = 2 \\end{aligned}",
          "display": true,
          "fallback": "(2x + y) - (2x + 4y) = 4 - 10 => -3y = -6 => y = 2"
        }
      },
      {
        "en": "Substitute y = 2 back into equation (1) to find x, and check in equation (2).",
        "ta": "y = 2 என்பதை (1)-இல் பிரதியிட்டு x மதிப்பைக் கண்டு (2)-இல் சரிபார்க்கவும்.",
        "eq": "2x + 2 = 4 => 2x = 2 => x = 1; Check: 1 + 2(2) = 5",
        "math": {
          "latex": "\\begin{aligned} 2x + 2 &= 4 \\implies x = 1 \\\\ \\text{Check: } 1 + 2(2) &= 5 \\end{aligned}",
          "display": true,
          "fallback": "2x + 2 = 4 => 2x = 2 => x = 1; Check: 1 + 2(2) = 5"
        }
      },
      {
        "en": "Understand Deeply — Because the coefficient matrix is symmetric with equal diagonal entries (2, 2) and equal off-diagonal entries (1, 1), you can also add and subtract (1) and (2) directly: 3(x + y) = 9 gives x + y = 3, and x - y = -1 immediately yields x = 1, y = 2.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கெழு அணி சமச்சீராக உள்ளதால் (1) மற்றும் (2)-ஐக் கூட்டினால் 3(x + y) = 9 ⇒ x + y = 3 என்றும், கழித்தால் x - y = -1 என்றும் உடனடியாக x = 1, y = 2 கிடைக்கும்.",
        "eq": "x + y = 3 and x - y = -1 => x = 1, y = 2",
        "math": {
          "latex": "\\begin{aligned} (1)+(2):\\; 3(x+y) &= 9 \\implies x+y = 3 \\\\ (1)-(2):\\; x-y &= -1 \\implies x = 1,\\; y = 2 \\end{aligned}",
          "display": true,
          "fallback": "x + y = 3 and x - y = -1 => x = 1, y = 2"
        }
      }
    ],
    "answer": "x = 1, y = 2",
    "answerTa": "x = 1, y = 2",
    "answerMath": {
      "latex": "x = 1, \\quad y = 2",
      "display": true,
      "fallback": "x = 1, y = 2"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Matrix-vector multiplication converting a 2 × 2 matrix equation into two linear equations."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 151 / PDF p. 157, Tamil printed p. 155 / PDF p. 161.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-71",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.71",
      "ta": "எடுத்துக்காட்டு 3.71"
    },
    "title": {
      "en": "Verifying Associativity of Matrix Multiplication",
      "ta": "அணிப் பெருக்கலின் சேர்ப்பு விதியைச் சரிபார்த்தல்"
    },
    "q": {
      "en": "Let A = [[1, -1, 2]], B = [[1, -1], [2, 1], [1, 3]], and C = [[1, 2], [2, -1]]. Verify that (AB)C = A(BC).",
      "ta": "A = [[1, -1, 2]], B = [[1, -1], [2, 1], [1, 3]] மற்றும் C = [[1, 2], [2, -1]] எனில், (AB)C = A(BC) எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Check dimensions — A is 1 × 3, B is 3 × 2, and C is 2 × 2, so both (AB)C and A(BC) produce a 1 × 2 row matrix. Compute LHS = (AB)C first, then RHS = A(BC), and compare.",
        "ta": "விரைவுத் தீர்வு: A (1 × 3), B (3 × 2), C (2 × 2) என்பதால் (AB)C மற்றும் A(BC) இரண்டும் 1 × 2 நிரை அணிகளாகும். முதலில் இடப்பக்கம் (AB)C, பின்னர் வலப்பக்கம் A(BC) கணக்கிட்டு ஒப்பிடவும்.",
        "eq": "AB = [[1*1 + (-1)*2 + 2*1, 1*(-1) + (-1)*1 + 2*3]] = [[1, 4]]",
        "math": {
          "latex": "\\begin{aligned} AB &= \\begin{pmatrix} 1 & -1 & 2 \\end{pmatrix}_{1 \\times 3} \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\\\ 1 & 3 \\end{pmatrix}_{3 \\times 2} \\\\ &= \\begin{pmatrix} 1 - 2 + 2 & -1 - 1 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 4 \\end{pmatrix} \\end{aligned}",
          "display": true,
          "fallback": "AB = [[1*1 + (-1)*2 + 2*1, 1*(-1) + (-1)*1 + 2*3]] = [[1, 4]]"
        }
      },
      {
        "en": "Multiply the 1 × 2 result AB by the 2 × 2 matrix C to complete the left-hand side.",
        "ta": "கிடைத்த 1 × 2 அணி AB-ஐ 2 × 2 அணி C உடன் பெருக்கி இடப்பக்கத்தை நிறைவு செய்க.",
        "eq": "LHS = (AB)C = [[1, 4]] * [[1, 2], [2, -1]] = [[1 + 8, 2 - 4]] = [[9, -2]]",
        "math": {
          "latex": "\\text{LHS} = (AB)C = \\begin{pmatrix} 1 & 4 \\end{pmatrix} \\begin{pmatrix} 1 & 2 \\\\ 2 & -1 \\end{pmatrix} = \\begin{pmatrix} 1 + 8 & 2 - 4 \\end{pmatrix} = \\begin{pmatrix} 9 & -2 \\end{pmatrix} \\quad \\cdots (1)",
          "display": true,
          "fallback": "LHS = (AB)C = [[1, 4]] * [[1, 2], [2, -1]] = [[1 + 8, 2 - 4]] = [[9, -2]]"
        }
      },
      {
        "en": "For the right-hand side, compute the 3 × 2 product BC first, then multiply A on the left by BC.",
        "ta": "வலப்பக்கத்திற்கு முதலில் 3 × 2 பெருக்கல் அணி BC-ஐக் கண்டு, பின்னர் A-ஐ இடப்புறம் பெருக்கவும்.",
        "eq": "BC = [[-1, 3], [4, 3], [7, -1]]; RHS = A(BC) = [[-1 - 4 + 14, 3 - 3 - 2]] = [[9, -2]]",
        "math": {
          "latex": "\\begin{aligned} BC &= \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\\\ 1 & 3 \\end{pmatrix} \\begin{pmatrix} 1 & 2 \\\\ 2 & -1 \\end{pmatrix} = \\begin{pmatrix} 1-2 & 2+1 \\\\ 2+2 & 4-1 \\\\ 1+6 & 2-3 \\end{pmatrix} = \\begin{pmatrix} -1 & 3 \\\\ 4 & 3 \\\\ 7 & -1 \\end{pmatrix} \\\\ \\text{RHS} = A(BC) &= \\begin{pmatrix} 1 & -1 & 2 \\end{pmatrix} \\begin{pmatrix} -1 & 3 \\\\ 4 & 3 \\\\ 7 & -1 \\end{pmatrix} = \\begin{pmatrix} -1-4+14 & 3-3-2 \\end{pmatrix} = \\begin{pmatrix} 9 & -2 \\end{pmatrix} \\quad \\cdots (2) \\end{aligned}",
          "display": true,
          "fallback": "BC = [[-1, 3], [4, 3], [7, -1]]; RHS = A(BC) = [[-1 - 4 + 14, 3 - 3 - 2]] = [[9, -2]]"
        }
      },
      {
        "en": "Understand Deeply — Both parenthesizations give (9, -2), verifying associativity. Notice that computing (AB)C required only 10 scalar multiplications, whereas A(BC) required 18! Choosing the smarter grouping saves work in multi-matrix products without changing the answer.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (1) மற்றும் (2)-இலிருந்து (AB)C = A(BC) = (9, -2) எனச் சேர்ப்பு விதி சரிபார்க்கப்பட்டது. (AB)C கணக்கிட 10 எண் பெருக்கல்களே தேவைப்பட்டன; ஆனால் A(BC)-க்கு 18 பெருக்கல்கள் தேவைப்பட்டன. சரியான சேர்ப்பு வரிசை நேரத்தை மிச்சப்படுத்தும்.",
        "eq": "From (1) and (2): (AB)C = A(BC) = [[9, -2]]",
        "math": {
          "latex": "(AB)C = A(BC) = \\begin{pmatrix} 9 & -2 \\end{pmatrix}",
          "display": true,
          "fallback": "From (1) and (2): (AB)C = A(BC) = [[9, -2]]"
        }
      }
    ],
    "answer": "(AB)C = A(BC) = (9  -2); hence verified.",
    "answerTa": "(AB)C = A(BC) = (9  -2); எனவே சரிபார்க்கப்பட்டது.",
    "answerMath": {
      "latex": "(AB)C = A(BC) = \\begin{pmatrix} 9 & -2 \\end{pmatrix}",
      "display": true,
      "fallback": "(AB)C = A(BC) = (9  -2); hence verified."
    },
    "difficulty": {
      "level": "medium",
      "basis": "Multi-step rectangular matrix multiplication verifying associativity across three different shapes."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 152 / PDF p. 158, Tamil printed p. 155 / PDF p. 161.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-72",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.72",
      "ta": "எடுத்துக்காட்டு 3.72"
    },
    "title": {
      "en": "Verifying Left Distributive Law of Matrix Multiplication",
      "ta": "அணிப் பெருக்கலின் பங்கீட்டு விதியைச் சரிபார்த்தல்"
    },
    "q": {
      "en": "For the 2 × 2 matrices A = [[1, 1], [-1, 3]], B = [[1, 2], [-4, 2]], and C = [[-7, 6], [3, 2]], verify the distributive identity A(B + C) = AB + AC.",
      "ta": "A = [[1, 1], [-1, 3]], B = [[1, 2], [-4, 2]], C = [[-7, 6], [3, 2]] ஆகிய 2 × 2 அணிகளுக்கு A(B + C) = AB + AC என்ற பங்கீட்டு விதியைச் சரிபார்க்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Evaluate the left side by adding B and C first and multiplying on the left by A; then evaluate the right side by computing AB and AC separately and summing them.",
        "ta": "விரைவுத் தீர்வு: இடப்பக்கத்தில் முதலில் B + C-ஐக் கூட்டி A உடன் பெருக்கவும்; வலப்பக்கத்தில் AB மற்றும் AC ஆகியவற்றைத் தனித்தனியாகக் கணக்கிட்டுக் கூட்டி இரு பக்கங்களும் சமம் எனச் சரிபார்க்கவும்.",
        "eq": "B + C = [[-6, 8], [-1, 4]]; LHS = A(B + C) = [[-7, 12], [3, 4]]",
        "math": {
          "latex": "\\begin{aligned} B + C &= \\begin{pmatrix} 1 & 2 \\\\ -4 & 2 \\end{pmatrix} + \\begin{pmatrix} -7 & 6 \\\\ 3 & 2 \\end{pmatrix} = \\begin{pmatrix} -6 & 8 \\\\ -1 & 4 \\end{pmatrix} \\\\ \\text{LHS} = A(B + C) &= \\begin{pmatrix} 1 & 1 \\\\ -1 & 3 \\end{pmatrix}\\begin{pmatrix} -6 & 8 \\\\ -1 & 4 \\end{pmatrix} = \\begin{pmatrix} -7 & 12 \\\\ 3 & 4 \\end{pmatrix} \\quad \\cdots (1) \\end{aligned}",
          "display": true,
          "fallback": "B + C = [[-6, 8], [-1, 4]]; LHS = A(B + C) = [[-7, 12], [3, 4]]"
        }
      },
      {
        "en": "Compute the two separate matrix products AB and AC for the right-hand side.",
        "ta": "வலப்பக்கத்திற்காக AB மற்றும் AC ஆகிய இரு பெருக்கல் அணிகளையும் தனித்தனியாகக் கணக்கிடுக.",
        "eq": "AB = [[-3, 4], [-13, 4]]; AC = [[-4, 8], [16, 0]]",
        "math": {
          "latex": "\\begin{aligned} AB &= \\begin{pmatrix} 1 & 1 \\\\ -1 & 3 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ -4 & 2 \\end{pmatrix} = \\begin{pmatrix} -3 & 4 \\\\ -13 & 4 \\end{pmatrix} \\\\ AC &= \\begin{pmatrix} 1 & 1 \\\\ -1 & 3 \\end{pmatrix}\\begin{pmatrix} -7 & 6 \\\\ 3 & 2 \\end{pmatrix} = \\begin{pmatrix} -4 & 8 \\\\ 16 & 0 \\end{pmatrix} \\end{aligned}",
          "display": true,
          "fallback": "AB = [[-3, 4], [-13, 4]]; AC = [[-4, 8], [16, 0]]"
        }
      },
      {
        "en": "Add AB and AC entrywise to obtain the right-hand side, and compare with equation (1).",
        "ta": "AB மற்றும் AC அணிகளை உறுப்பு வாரியாகக் கூட்டி வலப்பக்கத்தைப் பெற்று, சமன்பாடு (1)-உடன் ஒப்பிடுக.",
        "eq": "RHS = AB + AC = [[-7, 12], [3, 4]] = LHS",
        "math": {
          "latex": "\\text{RHS} = AB + AC = \\begin{pmatrix} -3 & 4 \\\\ -13 & 4 \\end{pmatrix} + \\begin{pmatrix} -4 & 8 \\\\ 16 & 0 \\end{pmatrix} = \\begin{pmatrix} -7 & 12 \\\\ 3 & 4 \\end{pmatrix} \\quad \\cdots (2)",
          "display": true,
          "fallback": "RHS = AB + AC = [[-7, 12], [3, 4]] = LHS"
        }
      },
      {
        "en": "Understand Deeply — Notice the factor A stays strictly on the left in both AB and AC. Because matrix multiplication is not commutative, writing BA + CA instead of AB + AC would generally produce a different result.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — AB + AC என்பதில் A எப்போதும் இடதுபுறத்திலேயே இருக்க வேண்டும். அணிப் பெருக்கலுக்குப் பரிமாற்றுப் பண்பு பொதுவாக இல்லாததால், BA + CA என இடமாற்றி எழுதினால் வேறு விடை வரலாம்.",
        "eq": "From (1) and (2): A(B + C) = AB + AC = [[-7, 12], [3, 4]]",
        "math": {
          "latex": "A(B + C) = AB + AC = \\begin{pmatrix} -7 & 12 \\\\ 3 & 4 \\end{pmatrix}",
          "display": true,
          "fallback": "From (1) and (2): A(B + C) = AB + AC = [[-7, 12], [3, 4]]"
        }
      }
    ],
    "answer": "A(B + C) = AB + AC = [[-7, 12], [3, 4]]; hence verified.",
    "answerTa": "A(B + C) = AB + AC = [[-7, 12], [3, 4]]; எனவே சரிபார்க்கப்பட்டது.",
    "answerMath": {
      "latex": "A(B + C) = AB + AC = \\begin{pmatrix} -7 & 12 \\\\ 3 & 4 \\end{pmatrix}",
      "display": true,
      "fallback": "A(B + C) = AB + AC = [[-7, 12], [3, 4]]; hence verified."
    },
    "difficulty": {
      "level": "medium",
      "basis": "Combines matrix addition and three 2 × 2 matrix products to verify distributivity."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 152 / PDF p. 158, Tamil printed p. 156 / PDF p. 162.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-73",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.73",
      "ta": "எடுத்துக்காட்டு 3.73"
    },
    "title": {
      "en": "Verifying the Transpose Reversal Law (AB)^T = B^T A^T",
      "ta": "நிரை நிரல் மாற்று விதி (AB)^T = B^T A^T சரிபார்த்தல்"
    },
    "q": {
      "en": "For the rectangular matrices A = [[1, 2, 1], [2, -1, 1]] (2 × 3) and B = [[2, -1], [-1, 4], [0, 2]] (3 × 2), show that (AB)^T = B^T A^T.",
      "ta": "A = [[1, 2, 1], [2, -1, 1]] மற்றும் B = [[2, -1], [-1, 4], [0, 2]] எனில், (AB)^T = B^T A^T என்பதைச் சரிபார்க்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: For the left side, multiply A (2 × 3) by B (3 × 2) to get a 2 × 2 matrix AB, then swap its rows and columns to get (AB)^T. For the right side, find B^T (2 × 3) and A^T (3 × 2) first, then multiply B^T A^T.",
        "ta": "விரைவுத் தீர்வு: இடப்பக்கத்திற்கு முதலில் AB (2 × 2) பெருக்கலைக் கண்டு அதன் நிரை-நிரல் மாற்று அணி (AB)^T-ஐ எழுதுக. வலப்பக்கத்திற்கு B^T மற்றும் A^T ஆகியவற்றைக் கண்டு B^T A^T பெருக்கலைக் கணக்கிடுக.",
        "eq": "AB = [[0, 9], [5, -4]]; LHS = (AB)^T = [[0, 5], [9, -4]]",
        "math": {
          "latex": "\\begin{aligned} AB &= \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & -1 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & -1 \\\\ -1 & 4 \\\\ 0 & 2 \\end{pmatrix} = \\begin{pmatrix} 0 & 9 \\\\ 5 & -4 \\end{pmatrix} \\\\ \\text{LHS} = (AB)^T &= \\begin{pmatrix} 0 & 9 \\\\ 5 & -4 \\end{pmatrix}^T = \\begin{pmatrix} 0 & 5 \\\\ 9 & -4 \\end{pmatrix} \\quad \\cdots (1) \\end{aligned}",
          "display": true,
          "fallback": "AB = [[0, 9], [5, -4]]; LHS = (AB)^T = [[0, 5], [9, -4]]"
        }
      },
      {
        "en": "Form the transposes B^T (order 2 × 3) and A^T (order 3 × 2) by turning each row into a column.",
        "ta": "ஒவ்வொரு நிரையையும் நிரலாக மாற்றி B^T (2 × 3) மற்றும் A^T (3 × 2) அணிகளை எழுதுக.",
        "eq": "B^T = [[2, -1, 0], [-1, 4, 2]], A^T = [[1, 2], [2, -1], [1, 1]]",
        "math": {
          "latex": "B^T = \\begin{pmatrix} 2 & -1 & 0 \\\\ -1 & 4 & 2 \\end{pmatrix}, \\qquad A^T = \\begin{pmatrix} 1 & 2 \\\\ 2 & -1 \\\\ 1 & 1 \\end{pmatrix}",
          "display": true,
          "fallback": "B^T = [[2, -1, 0], [-1, 4, 2]], A^T = [[1, 2], [2, -1], [1, 1]]"
        }
      },
      {
        "en": "Multiply B^T (2 × 3) by A^T (3 × 2) to compute the right-hand side and compare with equation (1).",
        "ta": "B^T (2 × 3) அணியை A^T (3 × 2) அணியுடன் பெருக்கி வலப்பக்கத்தைப் பெற்று சமன்பாடு (1)-உடன் ஒப்பிடுக.",
        "eq": "RHS = B^T A^T = [[0, 5], [9, -4]] = LHS",
        "math": {
          "latex": "\\text{RHS} = B^T A^T = \\begin{pmatrix} 2 & -1 & 0 \\\\ -1 & 4 & 2 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ 2 & -1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & 5 \\\\ 9 & -4 \\end{pmatrix} \\quad \\cdots (2)",
          "display": true,
          "fallback": "RHS = B^T A^T = [[0, 5], [9, -4]] = LHS"
        }
      },
      {
        "en": "Understand Deeply — Notice why the order MUST reverse in (AB)^T = B^T A^T: here A^T is 3 × 2 and B^T is 2 × 3, so A^T B^T would be a 3 × 3 matrix instead of 2 × 2! Transposing swaps row-column roles, so the factors reverse order just like putting on socks then shoes and taking them off in reverse.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (AB)^T = B^T A^T என்பதில் வரிசை மாறுவது கட்டாயம்: இங்கு A^T B^T-இன் வரிசை 3 × 3 ஆக மாறிவிடும், ஆனால் (AB)^T மற்றும் B^T A^T இரண்டும் 2 × 2 வரிசையில் சமமாக உள்ளன.",
        "eq": "From (1) and (2): (AB)^T = B^T A^T = [[0, 5], [9, -4]]",
        "math": {
          "latex": "(AB)^T = B^T A^T = \\begin{pmatrix} 0 & 5 \\\\ 9 & -4 \\end{pmatrix}",
          "display": true,
          "fallback": "From (1) and (2): (AB)^T = B^T A^T = [[0, 5], [9, -4]]"
        }
      }
    ],
    "answer": "(AB)^T = B^T A^T = [[0, 5], [9, -4]]; hence proved.",
    "answerTa": "(AB)^T = B^T A^T = [[0, 5], [9, -4]]; என நிரூபிக்கப்பட்டது.",
    "answerMath": {
      "latex": "(AB)^T = B^T A^T = \\begin{pmatrix} 0 & 5 \\\\ 9 & -4 \\end{pmatrix}",
      "display": true,
      "fallback": "(AB)^T = B^T A^T = [[0, 5], [9, -4]]; hence proved."
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Combines rectangular matrix multiplication with transposition and verifies the reversal law (AB)^T = B^T A^T."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 153 / PDF p. 159, Tamil printed p. 156 / PDF p. 162.",
    "edition": "2025",
    "translationReview": "pending"
  }
];

  const existingIds = new Set(grade.items.map(item => item.id));
  for (const item of examples) {
    if (!existingIds.has(item.id)) {
      grade.items.push(item);
      existingIds.add(item.id);
    }
    if (Array.isArray(chapter.textbookQuestionIds) && !chapter.textbookQuestionIds.includes(item.id)) {
      chapter.textbookQuestionIds.push(item.id);
    }
  }
})();
