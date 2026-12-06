/* Class 10 · Chapter 3 · Algebra: TN SCERT 2025 Textbook Worked Examples 3.1–3.37 (Part A).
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
    "id": "c10-3-example-3-1",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.1",
      "ta": "எடுத்துக்காட்டு 3.1"
    },
    "title": {
      "en": "Father and Son Present Ages",
      "ta": "தந்தை மற்றும் மகனின் தற்போதைய வயதுகள்"
    },
    "q": {
      "en": "The father’s age is six times his son’s age. Six years hence, the age of father will be four times his son’s age. Find the present ages (in years) of the son and father.",
      "ta": "தந்தையின் வயதானது மகனின் வயதைப் போல ஆறு மடங்கு ஆகும். ஆறு வருடங்களுக்குப் பிறகு தந்தையின் வயதானது மகனின் வயதைப்போல் நான்கு மடங்கு அதிகம். தந்தை மற்றும் மகனின் தற்போதைய வயதை (வருடங்களில்) காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Assign variables x and y to the present ages of the father and son, translate the two age conditions into two linear equations, and solve by substitution.",
        "ta": "விரைவுத் தீர்வு: தந்தை மற்றும் மகனின் தற்போதைய வயதுகளை x, y எனக் கொண்டு, கொடுக்கப்பட்ட இரு நிபந்தனைகளையும் இரு நேரிய சமன்பாடுகளாக எழுதி பிரதியிடல் முறையில் தீர்க்கவும்.",
        "eq": "Let father's present age = x years, son's present age = y years; x = 6y and x + 6 = 4(y + 6)",
        "math": {
          "latex": "\\begin{aligned} x &= 6y && \\cdots (1) \\\\ x + 6 &= 4(y + 6) && \\cdots (2) \\end{aligned}",
          "display": true,
          "fallback": "Let father's present age = x years, son's present age = y years; x = 6y and x + 6 = 4(y + 6)"
        }
      },
      {
        "en": "Substitute x = 6y from (1) into equation (2) to eliminate x and obtain a single linear equation in y.",
        "ta": "சமன்பாடு (1)-லிருந்து x = 6y என்பதைச் சமன்பாடு (2)-இல் பிரதியிட்டு y-இல் ஒரு நேரிய சமன்பாட்டைப் பெறுக.",
        "eq": "6y + 6 = 4(y + 6) => 6y + 6 = 4y + 24 => 2y = 18 => y = 9",
        "math": {
          "latex": "\\begin{aligned} 6y + 6 &= 4(y + 6) \\\\ 6y + 6 &= 4y + 24 \\\\ 2y &= 18 \\implies y = 9 \\end{aligned}",
          "display": true,
          "fallback": "6y + 6 = 4(y + 6) => 6y + 6 = 4y + 24 => 2y = 18 => y = 9"
        }
      },
      {
        "en": "Substitute y = 9 back into equation (1) to find the father's present age, and verify in equation (2).",
        "ta": "y = 9 என்பதை (1)-இல் பிரதியிட்டு தந்தையின் தற்போதைய வயதைக் கண்டு, (2)-இல் சரிபார்க்கவும்.",
        "eq": "x = 6(9) = 54; Check: 54 + 6 = 60 = 4(9 + 6)",
        "math": {
          "latex": "\\begin{aligned} x &= 6(9) = 54 \\\\ \\text{Check: } 54 + 6 &= 60 = 4(9 + 6) \\end{aligned}",
          "display": true,
          "fallback": "x = 6(9) = 54; Check: 54 + 6 = 60 = 4(9 + 6)"
        }
      },
      {
        "en": "Understand Deeply — Because age increases by the same number of years for both people, the age difference x - y stays constant (45 years), while the ratio of ages decreases from 6:1 to 4:1 over 6 years.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இருவரின் வயதும் ஒரே அளவு ஆண்டுகள் அதிகரிப்பதால், வயது வேறுபாடு x - y எப்போதும் மாறாமல் (45 ஆண்டுகள்) இருக்கும்; ஆனால் வயதுகளின் விகிதம் 6 ஆண்டுகளில் 6:1-லிருந்து 4:1 ஆகக் குறைகிறது.",
        "eq": "x - y = 54 - 9 = 45; (x + 6) - (y + 6) = 60 - 15 = 45",
        "math": {
          "latex": "\\begin{aligned} x - y &= 54 - 9 = 45 \\\\ (x + 6) - (y + 6) &= 60 - 15 = 45 \\end{aligned}",
          "display": true,
          "fallback": "x - y = 54 - 9 = 45; (x + 6) - (y + 6) = 60 - 15 = 45"
        }
      }
    ],
    "answer": "Son's present age = 9 years, father's present age = 54 years",
    "answerTa": "மகனின் தற்போதைய வயது = 9 வருடங்கள், தந்தையின் தற்போதைய வயது = 54 வருடங்கள்",
    "answerMath": {
      "latex": "\\text{Son's age} = 9\\text{ years},\\quad \\text{Father's age} = 54\\text{ years}",
      "display": true,
      "fallback": "Son's present age = 9 years, father's present age = 54 years"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two-variable linear word problem solved directly by single substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 86 / PDF p. 92, Tamil printed p. 87 / PDF p. 93.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-2",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.2",
      "ta": "எடுத்துக்காட்டு 3.2"
    },
    "title": {
      "en": "Linear System in Two Variables by Elimination",
      "ta": "இரு மாறிகளில் அமைந்த நேரிய சமன்பாடுகளை நீக்கல் முறையில் தீர்த்தல்"
    },
    "q": {
      "en": "Solve 2x - 3y = 6, x + y = 1.",
      "ta": "தீர்க்க: 2x - 3y = 6, x + y = 1."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Label the two equations (1) and (2), multiply (2) by 2 to match the x-coefficients, subtract to solve for y, and back-substitute to find x.",
        "ta": "விரைவுத் தீர்வு: இரு சமன்பாடுகளுக்கும் (1), (2) எனப் பெயரிட்டு, x-இன் கெழுக்களைச் சமமாக்க (2)-ஐ 2-ஆல் பெருக்கிக் கழித்து y-ஐயும், பின்னர் பிரதியிட்டு x-ஐயும் காண்க.",
        "eq": "(1) 2x - 3y = 6; (2) x + y = 1",
        "math": {
          "latex": "\\begin{aligned} 2x - 3y &= 6 && \\cdots (1) \\\\ x + y &= 1 && \\cdots (2) \\end{aligned}",
          "display": true,
          "fallback": "(1) 2x - 3y = 6; (2) x + y = 1"
        }
      },
      {
        "en": "Multiply equation (2) by 2 and subtract it from equation (1) to eliminate x.",
        "ta": "சமன்பாடு (2)-ஐ 2-ஆல் பெருக்கி, அதனை (1)-லிருந்து கழித்து x-ஐ நீக்கவும்.",
        "eq": "(2x - 3y) - (2x + 2y) = 6 - 2 => -5y = 4 => y = -4/5",
        "math": {
          "latex": "\\begin{aligned} 2x - 3y &= 6 \\\\ 2x + 2y &= 2 \\\\ \\hline -5y &= 4 \\implies y = -\\dfrac{4}{5} \\end{aligned}",
          "display": true,
          "fallback": "(2x - 3y) - (2x + 2y) = 6 - 2 => -5y = 4 => y = -4/5"
        }
      },
      {
        "en": "Substitute y = -4/5 into equation (2) to find x.",
        "ta": "y = -4/5 என்பதைச் சமன்பாடு (2)-இல் பிரதியிட்டு x-இன் மதிப்பைக் காண்க.",
        "eq": "x - 4/5 = 1 => x = 1 + 4/5 = 9/5",
        "math": {
          "latex": "x - \\dfrac{4}{5} = 1 \\implies x = 1 + \\dfrac{4}{5} = \\dfrac{9}{5}",
          "display": true,
          "fallback": "x - 4/5 = 1 => x = 1 + 4/5 = 9/5"
        }
      },
      {
        "en": "Understand Deeply — Geometrically, 2x - 3y = 6 and x + y = 1 represent two non-parallel straight lines in the xy-plane that intersect at the unique point (9/5, -4/5).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வடிவியல் ரீதியாக 2x - 3y = 6 மற்றும் x + y = 1 ஆகியவை xy-தளத்தில் இணையற்ற இரு நேர்க்கோடுகள் ஆகும்; அவை (9/5, -4/5) என்ற ஒரே புள்ளியில் வெட்டுகின்றன.",
        "eq": "Intersection point: (9/5, -4/5); Check (1): 2(9/5) - 3(-4/5) = 30/5 = 6",
        "math": {
          "latex": "\\left(\\dfrac{9}{5},\\, -\\dfrac{4}{5}\\right):\\quad 2\\left(\\dfrac{9}{5}\\right) - 3\\left(-\\dfrac{4}{5}\\right) = \\dfrac{18 + 12}{5} = 6",
          "display": true,
          "fallback": "Intersection point: (9/5, -4/5); Check (1): 2(9/5) - 3(-4/5) = 30/5 = 6"
        }
      }
    ],
    "answer": "x = 9/5, y = -4/5",
    "answerTa": "x = 9/5, y = -4/5",
    "answerMath": {
      "latex": "x = \\dfrac{9}{5},\\quad y = -\\dfrac{4}{5}",
      "display": true,
      "fallback": "x = 9/5, y = -4/5"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Standard two-variable linear system yielding rational fractions."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 86 / PDF p. 92, Tamil printed p. 88 / PDF p. 94.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-3",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.3",
      "ta": "எடுத்துக்காட்டு 3.3"
    },
    "title": {
      "en": "Three-Variable Linear System with Unique Solution",
      "ta": "மூன்று மாறிகளில் ஒரேயொரு தீர்வு கொண்ட நேரிய சமன்பாட்டுத் தொகுப்பு"
    },
    "q": {
      "en": "Solve the following system of linear equations in three variables: 3x - 2y + z = 2, 2x + 3y - z = 5, x + y + z = 6.",
      "ta": "பின்வரும் மூன்று மாறிகளில் அமைந்த நேரிய சமன்பாட்டுத் தொகுப்பினைத் தீர்க்க: 3x - 2y + z = 2, 2x + 3y - z = 5, x + y + z = 6."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Eliminate z using two different pairs of equations to form a two-variable system in x and y, solve for x and y, then back-substitute to find z.",
        "ta": "விரைவுத் தீர்வு: இரு வேறு சமன்பாட்டு இணைகளிலிருந்து z-ஐ நீக்கி x, y-இல் இரு சமன்பாடுகளை உருவாக்கித் தீர்த்து, பின்னர் பிரதியிட்டு z-ஐக் காண்க.",
        "eq": "(1) 3x - 2y + z = 2; (2) 2x + 3y - z = 5; (3) x + y + z = 6",
        "math": {
          "latex": "\\begin{aligned} 3x - 2y + z &= 2 && \\cdots (1) \\\\ 2x + 3y - z &= 5 && \\cdots (2) \\\\ x + y + z &= 6 && \\cdots (3) \\end{aligned}",
          "display": true,
          "fallback": "(1) 3x - 2y + z = 2; (2) 2x + 3y - z = 5; (3) x + y + z = 6"
        }
      },
      {
        "en": "Add (1) and (2) to eliminate z, and add (2) and (3) to eliminate z again.",
        "ta": "(1) மற்றும் (2)-ஐக் கூட்டியும், (2) மற்றும் (3)-ஐக் கூட்டியும் z-ஐ நீக்கவும்.",
        "eq": "(1)+(2): 5x + y = 7 ... (4); (2)+(3): 3x + 4y = 11 ... (5)",
        "math": {
          "latex": "\\begin{aligned} (1) + (2) &: 5x + y = 7 && \\cdots (4) \\\\ (2) + (3) &: 3x + 4y = 11 && \\cdots (5) \\end{aligned}",
          "display": true,
          "fallback": "(1)+(2): 5x + y = 7 ... (4); (2)+(3): 3x + 4y = 11 ... (5)"
        }
      },
      {
        "en": "Compute 4 × (4) - (5) to eliminate y and find x, then substitute into (4) for y and (3) for z.",
        "ta": "4 × (4) - (5) மூலம் y-ஐ நீக்கி x-ஐக் கண்டு, (4)-இல் பிரதியிட்டு y-ஐயும் (3)-இல் பிரதியிட்டு z-ஐயும் காண்க.",
        "eq": "20x + 4y = 28 minus 3x + 4y = 11 => 17x = 17 => x = 1; y = 7 - 5(1) = 2; z = 6 - 1 - 2 = 3",
        "math": {
          "latex": "\\begin{aligned} 4\\times(4) - (5) &: (20x + 4y) - (3x + 4y) = 28 - 11 \\\\ 17x &= 17 \\implies x = 1 \\\\ y &= 7 - 5(1) = 2 \\\\ z &= 6 - 1 - 2 = 3 \\end{aligned}",
          "display": true,
          "fallback": "20x + 4y = 28 minus 3x + 4y = 11 => 17x = 17 => x = 1; y = 7 - 5(1) = 2; z = 6 - 1 - 2 = 3"
        }
      },
      {
        "en": "Understand Deeply — Each linear equation in x, y, z represents a plane in 3D space. Because the reduced system gave a unique value for every variable, the three planes meet at the single point (1, 2, 3).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — x, y, z-இல் உள்ள ஒவ்வொரு நேரிய சமன்பாடும் முப்பரிமாண வெளியில் ஒரு தளத்தைக் குறிக்கும். இங்கு ஒவ்வொரு மாறிக்கும் ஒரே மதிப்பு கிடைத்ததால் மூன்று தளங்களும் (1, 2, 3) என்ற ஒரே புள்ளியில் சந்திக்கின்றன.",
        "eq": "Check in (1): 3(1) - 2(2) + 3 = 2; Check in (2): 2(1) + 3(2) - 3 = 5",
        "math": {
          "latex": "\\begin{aligned} 3(1) - 2(2) + 3 &= 2 \\;\\checkmark \\\\ 2(1) + 3(2) - 3 &= 5 \\;\\checkmark \\end{aligned}",
          "display": true,
          "fallback": "Check in (1): 3(1) - 2(2) + 3 = 2; Check in (2): 2(1) + 3(2) - 3 = 5"
        }
      }
    ],
    "answer": "x = 1, y = 2, z = 3",
    "answerTa": "x = 1, y = 2, z = 3",
    "answerMath": {
      "latex": "x = 1,\\quad y = 2,\\quad z = 3",
      "display": true,
      "fallback": "x = 1, y = 2, z = 3"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Three-variable elimination requiring two reduction steps and back-substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 88 / PDF p. 94, Tamil printed p. 90 / PDF p. 96.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-4",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.4",
      "ta": "எடுத்துக்காட்டு 3.4"
    },
    "title": {
      "en": "Interschool Athletic Meet Prizes and Points",
      "ta": "தடகளப் போட்டியில் பரிசுகள் மற்றும் புள்ளிகள் கணக்கு"
    },
    "q": {
      "en": "In an interschool athletic meet, with a total of 24 individual prizes securing a total of 56 points, a first place secures 5 points, a second place secures 3 points, and a third place secures 1 point. Having as many third place finishers as first and second place finishers, find how many athletes finished in each place.",
      "ta": "பள்ளிகளுக்கிடையேயான ஒரு தடகளப் போட்டியில், மொத்த பரிசுகள் 24 கொண்ட தனிநபர் போட்டிகளில் ஒட்டுமொத்தமாக 56 புள்ளிகள் ஒதுக்கப்பட்டுள்ளது. முதலிடம் பெறுபவருக்கு 5 புள்ளிகளும், இரண்டாமிடம் பெறுபவருக்கு 3 புள்ளிகளும், மூன்றாமிடம் பெறுபவருக்கு 1 புள்ளியும் அளிக்கப்படும். மூன்றாமிடம் பெற்றவர்களின் எண்ணிக்கை முதல் மற்றும் இரண்டாம் இடங்களைப் பிடித்தவர்களின் எண்ணிக்கையின் கூடுதலுக்குச் சமம் எனில், முதல், இரண்டாம் மற்றும் மூன்றாமிடம் பெற்றவர்களின் எண்ணிக்கையைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let x, y, z be the numbers of first-, second-, and third-place finishers; form three equations from total prizes, total points, and the third-place relation, and substitute x + y = z first.",
        "ta": "விரைவுத் தீர்வு: முதல், இரண்டாம், மூன்றாம் இடங்களைப் பெற்றவர்களின் எண்ணிக்கையை முறையே x, y, z என்க. மொத்த பரிசுகள், மொத்த புள்ளிகள் மற்றும் மூன்றாமிட நிபந்தனை ஆகியவற்றிலிருந்து மூன்று சமன்பாடுகள் அமைத்து x + y = z என்பதைப் பிரதியிட்டுத் தீர்க்கவும்.",
        "eq": "(1) x + y + z = 24; (2) 5x + 3y + z = 56; (3) x + y = z",
        "math": {
          "latex": "\\begin{aligned} x + y + z &= 24 && \\cdots (1) \\\\ 5x + 3y + z &= 56 && \\cdots (2) \\\\ x + y &= z && \\cdots (3) \\end{aligned}",
          "display": true,
          "fallback": "(1) x + y + z = 24; (2) 5x + 3y + z = 56; (3) x + y = z"
        }
      },
      {
        "en": "Substitute x + y = z from (3) into (1) to find z immediately, and update (2) and (3).",
        "ta": "(3)-இலிருந்து x + y = z என்பதை (1)-இல் பிரதியிட்டு z-ஐ உடனடியாகக் காண்க; பின்னர் (2), (3)-ஐ மாற்றி எழுதுக.",
        "eq": "z + z = 24 => 2z = 24 => z = 12; x + y = 12; 5x + 3y = 56 - 12 = 44",
        "math": {
          "latex": "\\begin{aligned} z + z &= 24 \\implies z = 12 \\\\ x + y &= 12 && \\cdots (3') \\\\ 5x + 3y &= 44 && \\cdots (2') \\end{aligned}",
          "display": true,
          "fallback": "z + z = 24 => 2z = 24 => z = 12; x + y = 12; 5x + 3y = 56 - 12 = 44"
        }
      },
      {
        "en": "Subtract 3 × (3') from (2') to solve for x, then substitute x into (3') to find y.",
        "ta": "(2')-லிருந்து 3 × (3')-ஐக் கழித்து x-ஐக் கண்டு, பின்னர் (3')-இல் பிரதியிட்டு y-ஐக் காண்க.",
        "eq": "(5x + 3y) - (3x + 3y) = 44 - 36 => 2x = 8 => x = 4; y = 12 - 4 = 8",
        "math": {
          "latex": "\\begin{aligned} 5x + 3y &= 44 \\\\ 3x + 3y &= 36 \\\\ \\hline 2x &= 8 \\implies x = 4 \\\\ y &= 12 - 4 = 8 \\end{aligned}",
          "display": true,
          "fallback": "(5x + 3y) - (3x + 3y) = 44 - 36 => 2x = 8 => x = 4; y = 12 - 4 = 8"
        }
      },
      {
        "en": "Understand Deeply — Spotting that x + y = z splits the 24 prizes exactly in half (12 third-place prizes and 12 combined first/second-place prizes) simplifies the 3×3 system into a tiny 2×2 system.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — x + y = z என்பதால் மொத்த 24 பரிசுகளில் பாதி (12) மூன்றாமிடத்திற்கும், மீதி 12 முதல் மற்றும் இரண்டாம் இடங்களுக்கும் செல்வதை உடனே உணர்ந்தால் மூன்று மாறி தொகுப்பு எளிய இரு மாறி தொகுப்பாகச் சுருங்கிவிடும்.",
        "eq": "Check: 4 + 8 + 12 = 24 prizes; 5(4) + 3(8) + 1(12) = 20 + 24 + 12 = 56 points",
        "math": {
          "latex": "4 + 8 + 12 = 24,\\quad 5(4) + 3(8) + 1(12) = 56",
          "display": true,
          "fallback": "Check: 4 + 8 + 12 = 24 prizes; 5(4) + 3(8) + 1(12) = 20 + 24 + 12 = 56 points"
        }
      }
    ],
    "answer": "First place = 4, second place = 8, third place = 12",
    "answerTa": "முதலிடம் = 4, இரண்டாமிடம் = 8, மூன்றாமிடம் = 12",
    "answerMath": {
      "latex": "\\text{I place} = 4,\\quad \\text{II place} = 8,\\quad \\text{III place} = 12",
      "display": true,
      "fallback": "First place = 4, second place = 8, third place = 12"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Three-variable word problem requiring equation modeling and targeted substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 89 / PDF p. 95, Tamil printed p. 90 / PDF p. 96.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-5",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.5",
      "ta": "எடுத்துக்காட்டு 3.5"
    },
    "title": {
      "en": "Three-Variable System with Infinitely Many Solutions",
      "ta": "எண்ணற்ற தீர்வுகள் கொண்ட மூன்று மாறி நேரிய தொகுப்பு"
    },
    "q": {
      "en": "Solve x + 2y - z = 5; x - y + z = -2; -5x - 4y + z = -11.",
      "ta": "தீர்க்க: x + 2y - z = 5; x - y + z = -2; -5x - 4y + z = -11."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Eliminate z from two pairs of equations and compare the resulting equations in x and y to test whether the system is unique, dependent, or inconsistent.",
        "ta": "விரைவுத் தீர்வு: இரு சமன்பாட்டு இணைகளிலிருந்து z-ஐ நீக்கி x, y-இல் கிடைக்கும் சமன்பாடுகளை ஒப்பிட்டு தீர்வின் தன்மையைக் காண்க.",
        "eq": "(1) x + 2y - z = 5; (2) x - y + z = -2; (3) -5x - 4y + z = -11",
        "math": {
          "latex": "\\begin{aligned} x + 2y - z &= 5 && \\cdots (1) \\\\ x - y + z &= -2 && \\cdots (2) \\\\ -5x - 4y + z &= -11 && \\cdots (3) \\end{aligned}",
          "display": true,
          "fallback": "(1) x + 2y - z = 5; (2) x - y + z = -2; (3) -5x - 4y + z = -11"
        }
      },
      {
        "en": "Add (1) and (2) to eliminate z, and subtract (3) from (2) to eliminate z a second time.",
        "ta": "(1) மற்றும் (2)-ஐக் கூட்டியும், (2)-லிருந்து (3)-ஐக் கழித்தும் z-ஐ நீக்கவும்.",
        "eq": "(1)+(2): 2x + y = 3 ... (4); (2)-(3): 6x + 3y = 9 => divide by 3 => 2x + y = 3 ... (5)",
        "math": {
          "latex": "\\begin{aligned} (1) + (2) &: 2x + y = 3 && \\cdots (4) \\\\ (2) - (3) &: 6x + 3y = 9 \\implies 2x + y = 3 && \\cdots (5) \\end{aligned}",
          "display": true,
          "fallback": "(1)+(2): 2x + y = 3 ... (4); (2)-(3): 6x + 3y = 9 => divide by 3 => 2x + y = 3 ... (5)"
        }
      },
      {
        "en": "Subtract equation (5) from equation (4) to obtain the identity 0 = 0.",
        "ta": "சமன்பாடு (4)-லிருந்து சமன்பாடு (5)-ஐக் கழித்து 0 = 0 என்ற முற்றொருமையைப் பெறுக.",
        "eq": "(2x + y) - (2x + y) = 3 - 3 => 0 = 0 (identity)",
        "math": {
          "latex": "\\begin{aligned} 2x + y &= 3 \\\\ 2x + y &= 3 \\\\ \\hline 0 &= 0 \\end{aligned}",
          "display": true,
          "fallback": "(2x + y) - (2x + y) = 3 - 3 => 0 = 0 (identity)"
        }
      },
      {
        "en": "Understand Deeply — Choose any real number t for x. Equation (4) gives y = 3 − 2t. Substitute x and y into equation (2) to get z = 1 − 3t. The third equation is satisfied because it gives the same condition (5).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — x-க்கு t என்ற ஏதேனும் மெய்யெண்ணைத் தேர்ந்தெடுக்கவும். (4)-இல் y = 3 − 2t. x மற்றும் y-ஐ (2)-இல் பிரதியிட்டால் z = 1 − 3t. மூன்றாம் சமன்பாடும் அதே நிபந்தனையான (5)-ஐத் தருவதால் அது நிறைவடைகிறது.",
        "eq": "x = t, y = 3 − 2t, z = −2 − t + (3 − 2t) = 1 − 3t",
        "math": {
          "latex": "\\begin{aligned} x&=t,\\quad y=3-2t\\\\ z&=-2-t+(3-2t)=1-3t\\end{aligned}",
          "display": true,
          "fallback": "x = t, y = 3 − 2t, z = −2 − t + (3 − 2t) = 1 − 3t"
        }
      }
    ],
    "answer": "(x, y, z) = (t, 3 − 2t, 1 − 3t) for any real t.",
    "answerTa": "எந்த மெய்யெண் t-க்கும் (x, y, z) = (t, 3 − 2t, 1 − 3t).",
    "answerMath": {
      "latex": "(x,y,z)=(t,3-2t,1-3t),\\quad t\\in\\mathbb{R}",
      "display": true,
      "fallback": "(x, y, z) = (t, 3 − 2t, 1 − 3t) for any real t."
    },
    "difficulty": {
      "level": "medium",
      "basis": "Requires recognizing a dependent three-variable system through elimination to 0 = 0."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 89 / PDF p. 95, Tamil printed p. 91 / PDF p. 97.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-6",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.6",
      "ta": "எடுத்துக்காட்டு 3.6"
    },
    "title": {
      "en": "Inconsistent Three-Variable System (No Solution)",
      "ta": "தீர்வு இல்லாத மூன்று மாறி நேரிய தொகுப்பு"
    },
    "q": {
      "en": "Solve 3x + y - 3z = 1; -2x - y + 2z = 1; -x - y + z = 2.",
      "ta": "தீர்க்க: 3x + y - 3z = 1; -2x - y + 2z = 1; -x - y + z = 2."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Eliminate y from two pairs of equations to get two equations in x and z, then eliminate x and z to check consistency.",
        "ta": "விரைவுத் தீர்வு: இரு சமன்பாட்டு இணைகளிலிருந்து y-ஐ நீக்கி x, z-இல் இரு சமன்பாடுகள் அமைத்து, அவற்றைச் சுருக்கித் தொகுப்பின் ஒருங்கமைவைச் சரிபார்க்கவும்.",
        "eq": "(1) 3x + y - 3z = 1; (2) -2x - y + 2z = 1; (3) -x - y + z = 2",
        "math": {
          "latex": "\\begin{aligned} 3x + y - 3z &= 1 && \\cdots (1) \\\\ -2x - y + 2z &= 1 && \\cdots (2) \\\\ -x - y + z &= 2 && \\cdots (3) \\end{aligned}",
          "display": true,
          "fallback": "(1) 3x + y - 3z = 1; (2) -2x - y + 2z = 1; (3) -x - y + z = 2"
        }
      },
      {
        "en": "Add (1) and (2) to eliminate y, and add (1) and (3) to eliminate y again.",
        "ta": "(1) மற்றும் (2)-ஐக் கூட்டியும், (1) மற்றும் (3)-ஐக் கூட்டியும் y-ஐ நீக்கவும்.",
        "eq": "(1)+(2): x - z = 2 ... (4); (1)+(3): 2x - 2z = 3 ... (5)",
        "math": {
          "latex": "\\begin{aligned} (1) + (2) &: x - z = 2 && \\cdots (4) \\\\ (1) + (3) &: 2x - 2z = 3 && \\cdots (5) \\end{aligned}",
          "display": true,
          "fallback": "(1)+(2): x - z = 2 ... (4); (1)+(3): 2x - 2z = 3 ... (5)"
        }
      },
      {
        "en": "Compute (5) - 2 × (4) to test consistency.",
        "ta": "(5) - 2 × (4) கணக்கிட்டு ஒருங்கமைவைச் சரிபார்க்கவும்.",
        "eq": "(2x - 2z) - (2x - 2z) = 3 - 4 => 0 = -1 (contradiction)",
        "math": {
          "latex": "\\begin{aligned} 2x - 2z &= 3 \\\\ 2x - 2z &= 4 \\\\ \\hline 0 &= -1 \\end{aligned}",
          "display": true,
          "fallback": "(2x - 2z) - (2x - 2z) = 3 - 4 => 0 = -1 (contradiction)"
        }
      },
      {
        "en": "Understand Deeply — Reaching the false statement 0 = -1 proves no triple (x, y, z) can satisfy both x - z = 2 and 2x - 2z = 3 simultaneously. Hence the system is inconsistent and has no solution.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — 0 = -1 என்ற முரண்பாடு கிடைப்பதால் x - z = 2 மற்றும் 2x - 2z = 3 இரண்டையும் ஒரே நேரத்தில் நிறைவு செய்யும் (x, y, z) எதுவும் இல்லை. எனவே தொகுப்பு ஒருங்கமைவற்றது; தீர்வு இல்லை.",
        "eq": "0 != -1 => inconsistent system, no solution",
        "math": {
          "latex": "0 \\neq -1 \\implies \\text{Inconsistent system (No solution)}",
          "display": true,
          "fallback": "0 != -1 => inconsistent system, no solution"
        }
      }
    ],
    "answer": "The system is inconsistent and has no solution",
    "answerTa": "இத்தொகுப்பு ஒருங்கமைவற்றது; தீர்வு இல்லை",
    "answerMath": {
      "latex": "\\text{No solution (inconsistent)}",
      "display": true,
      "fallback": "The system is inconsistent and has no solution"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Requires elimination to a contradiction (0 = -1) to identify inconsistency."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 90 / PDF p. 96, Tamil printed p. 91 / PDF p. 97.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-7",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.7",
      "ta": "எடுத்துக்காட்டு 3.7"
    },
    "title": {
      "en": "Fractional Three-Variable Linear System",
      "ta": "பின்ன வடிவ மூன்று மாறி நேரிய சமன்பாட்டுத் தொகுப்பு"
    },
    "q": {
      "en": "Solve x/2 - 1 = y/6 + 1 = z/7 + 2; y/3 + z/2 = 13.",
      "ta": "தீர்க்க: x/2 - 1 = y/6 + 1 = z/7 + 2; y/3 + z/2 = 13."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Split the chained equality into two separate equations, clear all denominators by multiplying by each LCM, and solve the resulting integer linear system.",
        "ta": "விரைவுத் தீர்வு: தொடர் சமன்பாட்டை இரு தனிச் சமன்பாடுகளாகப் பிரித்து, மீ.சி.ம-வால் பெருக்கிப் பின்னங்களை நீக்கி, கிடைக்கும் முழு எண் நேரிய தொகுப்பைத் தீர்க்கவும்.",
        "eq": "x/2 - 1 = y/6 + 1; x/2 - 1 = z/7 + 2; y/3 + z/2 = 13",
        "math": {
          "latex": "\\dfrac{x}{2} - 1 = \\dfrac{y}{6} + 1 = \\dfrac{z}{7} + 2,\\qquad \\dfrac{y}{3} + \\dfrac{z}{2} = 13",
          "display": true,
          "fallback": "x/2 - 1 = y/6 + 1; x/2 - 1 = z/7 + 2; y/3 + z/2 = 13"
        }
      },
      {
        "en": "Clear fractions in each of the three equations to obtain integer linear equations (1), (2), and (3).",
        "ta": "மூன்று சமன்பாடுகளிலும் உள்ள பின்னங்களை நீக்கி முழு எண் சமன்பாடுகள் (1), (2), (3) ஆகியவற்றைப் பெறுக.",
        "eq": "3x - y = 12 ... (1); 7x - 2z = 42 ... (2); 2y + 3z = 78 ... (3)",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{x}{2} - \\dfrac{y}{6} = 2 &\\implies 3x - y = 12 && \\cdots (1) \\\\ \\dfrac{x}{2} - \\dfrac{z}{7} = 3 &\\implies 7x - 2z = 42 && \\cdots (2) \\\\ \\dfrac{y}{3} + \\dfrac{z}{2} = 13 &\\implies 2y + 3z = 78 && \\cdots (3) \\end{aligned}",
          "display": true,
          "fallback": "3x - y = 12 ... (1); 7x - 2z = 42 ... (2); 2y + 3z = 78 ... (3)"
        }
      },
      {
        "en": "Eliminate z using 3 × (2) + 2 × (3), then eliminate y using 4 × (1) to find x, and back-substitute for y and z.",
        "ta": "3 × (2) + 2 × (3) மூலம் z-ஐ நீக்கி, பின்னர் 4 × (1) உடன் கூட்டி y-ஐ நீக்கி x-ஐக் காண்க; தொடர்ந்து y, z மதிப்புகளைப் பெறுக.",
        "eq": "21x + 4y = 282; add 12x - 4y = 48 => 33x = 330 => x = 10; y = 30 - 12 = 18; z = (70 - 42)/2 = 14",
        "math": {
          "latex": "\\begin{aligned} 3\\times(2) + 2\\times(3) &: 21x + 4y = 282 \\\\ 4\\times(1) &: 12x - 4y = 48 \\\\ \\hline 33x &= 330 \\implies x = 10 \\\\ y &= 3(10) - 12 = 18 \\\\ 2z &= 7(10) - 42 = 28 \\implies z = 14 \\end{aligned}",
          "display": true,
          "fallback": "21x + 4y = 282; add 12x - 4y = 48 => 33x = 330 => x = 10; y = 30 - 12 = 18; z = (70 - 42)/2 = 14"
        }
      },
      {
        "en": "Understand Deeply — Notice an even faster check: substituting x = 10, y = 18, z = 14 makes every part of the chained equation equal to 4, and 18/3 + 14/2 = 6 + 7 = 13.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: x = 10, y = 18, z = 14 எனப் பிரதியிட்டால் தொடர் சமன்பாட்டின் மூன்று பகுதிகளும் 4 எனச் சமமாகும்; மேலும் 18/3 + 14/2 = 6 + 7 = 13 என நிறைவாகிறது.",
        "eq": "10/2 - 1 = 4, 18/6 + 1 = 4, 14/7 + 2 = 4; 18/3 + 14/2 = 6 + 7 = 13",
        "math": {
          "latex": "\\dfrac{10}{2}-1 = \\dfrac{18}{6}+1 = \\dfrac{14}{7}+2 = 4,\\qquad \\dfrac{18}{3}+\\dfrac{14}{2} = 6+7 = 13",
          "display": true,
          "fallback": "10/2 - 1 = 4, 18/6 + 1 = 4, 14/7 + 2 = 4; 18/3 + 14/2 = 6 + 7 = 13"
        }
      }
    ],
    "answer": "x = 10, y = 18, z = 14",
    "answerTa": "x = 10, y = 18, z = 14",
    "answerMath": {
      "latex": "x = 10,\\quad y = 18,\\quad z = 14",
      "display": true,
      "fallback": "x = 10, y = 18, z = 14"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Chained fractional equations requiring denominator clearing and multi-step elimination."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 90 / PDF p. 96, Tamil printed p. 92 / PDF p. 98.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-8",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.8",
      "ta": "எடுத்துக்காட்டு 3.8"
    },
    "title": {
      "en": "System Reducible to Linear Form by Reciprocal Substitution",
      "ta": "தலைகீழிப் பிரதியிடல் மூலம் நேரிய தொகுப்பாக மாற்றித் தீர்த்தல்"
    },
    "q": {
      "en": "Solve: 1/(2x) + 1/(4y) - 1/(3z) = 1/4; 1/x = 1/(3y); 1/x - 1/(5y) + 4/z = 2 2/15.",
      "ta": "தீர்க்க: 1/(2x) + 1/(4y) - 1/(3z) = 1/4; 1/x = 1/(3y); 1/x - 1/(5y) + 4/z = 2 2/15."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Substitute p = 1/x, q = 1/y, r = 1/z to turn the non-linear equations into linear equations, clear fractions, solve for (p, q, r), and invert to recover (x, y, z).",
        "ta": "விரைவுத் தீர்வு: p = 1/x, q = 1/y, r = 1/z எனப் பிரதியிட்டு நேரிய சமன்பாடுகளாக மாற்றி, பின்னங்களை நீக்கி (p, q, r) கண்டு, தலைகீழியாக்கி (x, y, z) பெறுக.",
        "eq": "Let p = 1/x, q = 1/y, r = 1/z; p/2 + q/4 - r/3 = 1/4; p = q/3; p - q/5 + 4r = 32/15",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{p}{2} + \\dfrac{q}{4} - \\dfrac{r}{3} &= \\dfrac{1}{4}, \\quad p = \\dfrac{q}{3}, \\quad p - \\dfrac{q}{5} + 4r = \\dfrac{32}{15} \\end{aligned}",
          "display": true,
          "fallback": "Let p = 1/x, q = 1/y, r = 1/z; p/2 + q/4 - r/3 = 1/4; p = q/3; p - q/5 + 4r = 32/15"
        }
      },
      {
        "en": "Multiply the first equation by 12, the second by 3, and the third by 15 to clear all denominators.",
        "ta": "முதல் சமன்பாட்டை 12-ஆலும், இரண்டாவதை 3-ஆலும், மூன்றாவதை 15-ஆலும் பெருக்கிப் பகுதிகளை நீக்கவும்.",
        "eq": "(1) 6p + 3q - 4r = 3; (2) q = 3p; (3) 15p - 3q + 60r = 32",
        "math": {
          "latex": "\\begin{aligned} 6p + 3q - 4r &= 3 && \\cdots (1) \\\\ 3p &= q && \\cdots (2) \\\\ 15p - 3q + 60r &= 32 && \\cdots (3) \\end{aligned}",
          "display": true,
          "fallback": "(1) 6p + 3q - 4r = 3; (2) q = 3p; (3) 15p - 3q + 60r = 32"
        }
      },
      {
        "en": "Substitute q = 3p into (1) and (3), then eliminate p to find r, p, and q.",
        "ta": "q = 3p என்பதை (1) மற்றும் (3)-இல் பிரதியிட்டு p-ஐ நீக்கி r, p, q மதிப்புகளைக் காண்க.",
        "eq": "(4) 15p - 4r = 3; (5) 3p + 30r = 16; (4) - 5*(5) => -154r = -77 => r = 1/2, p = 1/3, q = 1",
        "math": {
          "latex": "\\begin{aligned} 15p - 4r &= 3 && \\cdots (4) \\\\ 6p + 60r = 32 \\implies 3p + 30r &= 16 && \\cdots (5) \\\\ (4) - 5\\times(5) &: -154r = -77 \\implies r = \\dfrac{1}{2} \\\\ 15p - 2 = 3 &\\implies p = \\dfrac{1}{3},\\quad q = 3p = 1 \\end{aligned}",
          "display": true,
          "fallback": "(4) 15p - 4r = 3; (5) 3p + 30r = 16; (4) - 5*(5) => -154r = -77 => r = 1/2, p = 1/3, q = 1"
        }
      },
      {
        "en": "Understand Deeply — Because variables appear in the denominators, the original equations are non-linear (with x, y, z ≠ 0), yet linear in their reciprocals. Inverting p, q, r gives the final solution.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மாறிகள் பகுதிகளில் உள்ளதால் இவை நேரிய சமன்பாடுகள் அல்ல (x, y, z ≠ 0); ஆனால் அவற்றின் தலைகீழிகளில் நேரியவை. p, q, r-ஐத் தலைகீழியாக்க இறுதித் தீர்வு கிடைக்கும்.",
        "eq": "x = 1/p = 3, y = 1/q = 1, z = 1/r = 2",
        "math": {
          "latex": "x = \\dfrac{1}{p} = 3,\\quad y = \\dfrac{1}{q} = 1,\\quad z = \\dfrac{1}{r} = 2",
          "display": true,
          "fallback": "x = 1/p = 3, y = 1/q = 1, z = 1/r = 2"
        }
      }
    ],
    "answer": "x = 3, y = 1, z = 2",
    "answerTa": "x = 3, y = 1, z = 2",
    "answerMath": {
      "latex": "x = 3,\\quad y = 1,\\quad z = 2",
      "display": true,
      "fallback": "x = 3, y = 1, z = 2"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Non-linear reciprocal system requiring substitution, mixed-fraction conversion, and back-inversion."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 91 / PDF p. 97, Tamil printed p. 92 / PDF p. 98.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-9",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.9",
      "ta": "எடுத்துக்காட்டு 3.9"
    },
    "title": {
      "en": "Finding Three Unknown Numbers from Word Conditions",
      "ta": "கொடுக்கப்பட்ட நிபந்தனைகளிலிருந்து மூன்று எண்களைக் காணுதல்"
    },
    "q": {
      "en": "The sum of thrice the first number, second number and twice the third number is 5. If thrice the second number is subtracted from the sum of first number and thrice the third we get 2. If the third number is subtracted from the sum of twice the first, thrice the second, we get 1. Find the numbers.",
      "ta": "முதல் எண்ணின் மும்மடங்கு, இரண்டாம் எண் மற்றும் மூன்றாம் எண்ணின் இரு மடங்கு ஆகியவற்றின் கூடுதல் 5. முதல் எண் மற்றும் மூன்றாம் எண்ணின் மும்மடங்கு ஆகியவற்றின் கூடுதலிலிருந்து இரண்டாம் எண்ணின் மும்மடங்கைக் கழிக்க நாம் பெறுவது 2. முதல் எண்ணின் இரு மடங்கு மற்றும் இரண்டாம் எண்ணின் மும்மடங்கு ஆகியவற்றின் கூடுதலிலிருந்து மூன்றாம் எண்ணைக் கழிக்க நாம் பெறுவது 1. இவ்வாறு அமைந்த மூன்று எண்களைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let the three numbers be x, y, z, write the three linear equations carefully respecting subtraction order, eliminate x twice, and back-substitute.",
        "ta": "விரைவுத் தீர்வு: மூன்று எண்களை x, y, z என்க. கழித்தல் வரிசையைக் கவனமாகக் கொண்டு மூன்று சமன்பாடுகளை அமைத்து, x-ஐ இருமுறை நீக்கிப் பின்பிரதியிடல் மூலம் தீர்க்கவும்.",
        "eq": "(1) 3x + y + 2z = 5; (2) x - 3y + 3z = 2; (3) 2x + 3y - z = 1",
        "math": {
          "latex": "\\begin{aligned} 3x + y + 2z &= 5 && \\cdots (1) \\\\ x - 3y + 3z &= 2 && \\cdots (2) \\\\ 2x + 3y - z &= 1 && \\cdots (3) \\end{aligned}",
          "display": true,
          "fallback": "(1) 3x + y + 2z = 5; (2) x - 3y + 3z = 2; (3) 2x + 3y - z = 1"
        }
      },
      {
        "en": "Eliminate x using (1) - 3 × (2) and 2 × (1) - 3 × (3) to get two equations in y and z.",
        "ta": "(1) - 3 × (2) மற்றும் 2 × (1) - 3 × (3) ஆகியவற்றால் x-ஐ நீக்கி y, z-இல் இரு சமன்பாடுகள் பெறுக.",
        "eq": "(1) - 3*(2): 10y - 7z = -1 ... (4); 2*(1) - 3*(3): -7y + 7z = 7 ... (5)",
        "math": {
          "latex": "\\begin{aligned} (1) - 3\\times(2) &: 10y - 7z = -1 && \\cdots (4) \\\\ 2\\times(1) - 3\\times(3) &: -7y + 7z = 7 && \\cdots (5) \\end{aligned}",
          "display": true,
          "fallback": "(1) - 3*(2): 10y - 7z = -1 ... (4); 2*(1) - 3*(3): -7y + 7z = 7 ... (5)"
        }
      },
      {
        "en": "Add (4) and (5) to cancel 7z and find y, then substitute into (5) for z and into (1) for x.",
        "ta": "(4) மற்றும் (5)-ஐக் கூட்டி 7z-ஐ நீக்கி y-ஐக் காண்க; பின்னர் (5)-இல் பிரதியிட்டு z-ஐயும் (1)-இல் பிரதியிட்டு x-ஐயும் காண்க.",
        "eq": "3y = 6 => y = 2; -14 + 7z = 7 => z = 3; 3x + 2 + 6 = 5 => 3x = -3 => x = -1",
        "math": {
          "latex": "\\begin{aligned} (4) + (5) &: 3y = 6 \\implies y = 2 \\\\ -7(2) + 7z &= 7 \\implies 7z = 21 \\implies z = 3 \\\\ 3x + 2 + 2(3) &= 5 \\implies 3x = -3 \\implies x = -1 \\end{aligned}",
          "display": true,
          "fallback": "3y = 6 => y = 2; -14 + 7z = 7 => z = 3; 3x + 2 + 6 = 5 => 3x = -3 => x = -1"
        }
      },
      {
        "en": "Understand Deeply — In word problems, 'subtract A from B' always means B - A (not A - B). Checking x = -1, y = 2, z = 3 in all three sentences confirms every sign.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சொற்கணக்குகளில் 'B-லிருந்து A-ஐக் கழிக்க' என்பது எப்போதும் B - A ஆகும். x = -1, y = 2, z = 3 என்பதை மூன்று வாக்கியங்களிலும் சரிபார்த்தால் குறிகள் சரியென உறுதியாகும்.",
        "eq": "Check: 3(-1)+2+2(3)=5; (-1)+3(3)-3(2)=2; 2(-1)+3(2)-3=1",
        "math": {
          "latex": "\\begin{aligned} 3(-1) + 2 + 6 &= 5 \\;\\checkmark \\\\ -1 + 9 - 6 &= 2 \\;\\checkmark \\\\ -2 + 6 - 3 &= 1 \\;\\checkmark \\end{aligned}",
          "display": true,
          "fallback": "Check: 3(-1)+2+2(3)=5; (-1)+3(3)-3(2)=2; 2(-1)+3(2)-3=1"
        }
      }
    ],
    "answer": "x = -1, y = 2, z = 3",
    "answerTa": "x = -1, y = 2, z = 3",
    "answerMath": {
      "latex": "x = -1,\\quad y = 2,\\quad z = 3",
      "display": true,
      "fallback": "x = -1, y = 2, z = 3"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Three-variable word problem requiring careful sign translation and two-stage elimination."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 92 / PDF p. 98, Tamil printed p. 93 / PDF p. 99.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-10",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.10",
      "ta": "எடுத்துக்காட்டு 3.10"
    },
    "title": {
      "en": "GCD of Two Cubic Polynomials by Division Algorithm",
      "ta": "வகுத்தல் வழிமுறையில் இரு முப்படிப் பல்லுறுப்புக்கோவைகளின் மீ.பெ.வ"
    },
    "q": {
      "en": "Find the GCD of the polynomials x^3 + x^2 - x + 2 and 2x^3 - 5x^2 + 5x - 3.",
      "ta": "x^3 + x^2 - x + 2 மற்றும் 2x^3 - 5x^2 + 5x - 3 ஆகிய பல்லுறுப்புக்கோவைகளின் மீ.பெ.வ காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Both polynomials have degree 3, so choose the one with the larger leading coefficient as the dividend f(x) and apply the Euclidean polynomial division algorithm until the remainder is 0.",
        "ta": "விரைவுத் தீர்வு: இரு கோவைகளும் படி 3 கொண்டவை; பெரிய தலையாயக் கெழு கொண்டதை வகுபடும் கோவை f(x) என எடுத்து, மீதி 0 ஆகும் வரை பல்லுறுப்புக்கோவை வகுத்தல் வழிமுறையைப் பயன்படுத்துக.",
        "eq": "Let f(x) = 2x^3 - 5x^2 + 5x - 3 and g(x) = x^3 + x^2 - x + 2",
        "math": {
          "latex": "f(x) = 2x^3 - 5x^2 + 5x - 3,\\qquad g(x) = x^3 + x^2 - x + 2",
          "display": true,
          "fallback": "Let f(x) = 2x^3 - 5x^2 + 5x - 3 and g(x) = x^3 + x^2 - x + 2"
        }
      },
      {
        "en": "Divide f(x) by g(x): the quotient is 2 and the remainder is -7x^2 + 7x - 7 = -7(x^2 - x + 1). Drop the non-zero constant factor -7 since it does not divide g(x).",
        "ta": "f(x)-ஐ g(x)-ஆல் வகுக்க ஈவு 2 மற்றும் மீதி -7x^2 + 7x - 7 = -7(x^2 - x + 1) கிடைக்கும். -7 என்பது g(x)-இன் வகுத்தி அல்ல என்பதால் அதை நீக்கி x^2 - x + 1-ஐப் புதிய வகுத்தியாக எடுக்கவும்.",
        "eq": "2x^3 - 5x^2 + 5x - 3 = 2(x^3 + x^2 - x + 2) + (-7x^2 + 7x - 7); drop -7 => x^2 - x + 1",
        "math": {
          "latex": "\\begin{aligned} 2x^3 - 5x^2 + 5x - 3 &= 2(x^3 + x^2 - x + 2) + (-7x^2 + 7x - 7) \\\\ -7x^2 + 7x - 7 &= -7(x^2 - x + 1) \\end{aligned}",
          "display": true,
          "fallback": "2x^3 - 5x^2 + 5x - 3 = 2(x^3 + x^2 - x + 2) + (-7x^2 + 7x - 7); drop -7 => x^2 - x + 1"
        }
      },
      {
        "en": "Now divide g(x) = x^3 + x^2 - x + 2 by x^2 - x + 1. The quotient is x + 2 and the remainder is 0.",
        "ta": "இப்போது g(x) = x^3 + x^2 - x + 2 என்பதை x^2 - x + 1-ஆல் வகுக்க, ஈவு x + 2 மற்றும் மீதி 0 கிடைக்கும்.",
        "eq": "x^3 + x^2 - x + 2 = (x + 2)(x^2 - x + 1) + 0",
        "math": {
          "latex": "x^3 + x^2 - x + 2 = (x + 2)(x^2 - x + 1) + 0",
          "display": true,
          "fallback": "x^3 + x^2 - x + 2 = (x + 2)(x^2 - x + 1) + 0"
        }
      },
      {
        "en": "Understand Deeply — Dropping a non-zero constant factor (like -7) from a remainder never changes the polynomial GCD up to a constant, while keeping all coefficients integers so fractions are avoided.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மீதியிலிருந்து -7 போன்ற பூச்சியமற்ற மாறிலிக் காரணியை நீக்குவது பல்லுறுப்புக்கோவை மீ.பெ.வ-வை மாற்றாது; அதோடு பின்னங்கள் இன்றி முழு எண்களில் வகுத்தலை எளிதாக்கும்.",
        "eq": "Last non-zero divisor = x^2 - x + 1; also f(x) = (2x - 3)(x^2 - x + 1)",
        "math": {
          "latex": "\\operatorname{GCD}(f(x),\\, g(x)) = x^2 - x + 1",
          "display": true,
          "fallback": "Last non-zero divisor = x^2 - x + 1; also f(x) = (2x - 3)(x^2 - x + 1)"
        }
      }
    ],
    "answer": "x^2 - x + 1",
    "answerTa": "x^2 - x + 1",
    "answerMath": {
      "latex": "x^2 - x + 1",
      "display": true,
      "fallback": "x^2 - x + 1"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Polynomial Euclidean division with constant-factor removal between steps."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 94 / PDF p. 100, Tamil printed p. 95 / PDF p. 101.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-11",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.11",
      "ta": "எடுத்துக்காட்டு 3.11"
    },
    "title": {
      "en": "GCD of Cubic Polynomials with Common Numerical Factor",
      "ta": "பொது எண் காரணி கொண்ட முப்படிப் பல்லுறுப்புக்கோவைகளின் மீ.பெ.வ"
    },
    "q": {
      "en": "Find the GCD of 6x^3 - 30x^2 + 60x - 48 and 3x^3 - 12x^2 + 21x - 18.",
      "ta": "6x^3 - 30x^2 + 60x - 48 மற்றும் 3x^3 - 12x^2 + 21x - 18 ஆகிய பல்லுறுப்புக்கோவைகளின் மீ.பெ.வ காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Factor out the numerical content (6 and 3) first, find the GCD of the two monic cubic polynomials by repeated division, and multiply by GCD(6, 3) = 3 at the end.",
        "ta": "விரைவுத் தீர்வு: முதலில் எண் காரணிகளை (6 மற்றும் 3) வெளியே எடுத்து, மீதமுள்ள இரு முப்படிப் பல்லுறுப்புக்கோவைகளின் மீ.பெ.வ-வை வகுத்தல் முறையில் கண்டு, இறுதியில் மீ.பெ.வ(6, 3) = 3-ஆல் பெருக்கவும்.",
        "eq": "f(x) = 6(x^3 - 5x^2 + 10x - 8), g(x) = 3(x^3 - 4x^2 + 7x - 6); GCD(6, 3) = 3",
        "math": {
          "latex": "\\begin{aligned} f(x) &= 6(x^3 - 5x^2 + 10x - 8) \\\\ g(x) &= 3(x^3 - 4x^2 + 7x - 6),\\quad \\operatorname{GCD}(6, 3) = 3 \\end{aligned}",
          "display": true,
          "fallback": "f(x) = 6(x^3 - 5x^2 + 10x - 8), g(x) = 3(x^3 - 4x^2 + 7x - 6); GCD(6, 3) = 3"
        }
      },
      {
        "en": "Divide x^3 - 4x^2 + 7x - 6 by x^3 - 5x^2 + 10x - 8 to get quotient 1 and remainder x^2 - 3x + 2.",
        "ta": "x^3 - 4x^2 + 7x - 6 என்பதை x^3 - 5x^2 + 10x - 8-ஆல் வகுக்க ஈவு 1 மற்றும் மீதி x^2 - 3x + 2 கிடைக்கும்.",
        "eq": "(x^3 - 4x^2 + 7x - 6) = 1(x^3 - 5x^2 + 10x - 8) + (x^2 - 3x + 2)",
        "math": {
          "latex": "x^3 - 4x^2 + 7x - 6 = 1\\cdot(x^3 - 5x^2 + 10x - 8) + (x^2 - 3x + 2)",
          "display": true,
          "fallback": "(x^3 - 4x^2 + 7x - 6) = 1(x^3 - 5x^2 + 10x - 8) + (x^2 - 3x + 2)"
        }
      },
      {
        "en": "Divide x^3 - 5x^2 + 10x - 8 by x^2 - 3x + 2 to get remainder 2x - 4 = 2(x - 2), drop the constant 2, and divide x^2 - 3x + 2 by x - 2 to obtain remainder 0.",
        "ta": "x^3 - 5x^2 + 10x - 8 என்பதை x^2 - 3x + 2-ஆல் வகுக்க மீதி 2x - 4 = 2(x - 2) கிடைக்கும். மாறிலி 2-ஐ நீக்கி x^2 - 3x + 2-ஐ x - 2-ஆல் வகுக்க மீதி 0 கிடைக்கும்.",
        "eq": "x^3 - 5x^2 + 10x - 8 = (x - 2)(x^2 - 3x + 2) + 2(x - 2); x^2 - 3x + 2 = (x - 1)(x - 2) + 0",
        "math": {
          "latex": "\\begin{aligned} x^3 - 5x^2 + 10x - 8 &= (x - 2)(x^2 - 3x + 2) + 2(x - 2) \\\\ x^2 - 3x + 2 &= (x - 1)(x - 2) + 0 \\end{aligned}",
          "display": true,
          "fallback": "x^3 - 5x^2 + 10x - 8 = (x - 2)(x^2 - 3x + 2) + 2(x - 2); x^2 - 3x + 2 = (x - 1)(x - 2) + 0"
        }
      },
      {
        "en": "Understand Deeply — Never forget to re-attach the numerical GCD! The monic polynomial GCD is x - 2, and multiplying by GCD(6, 3) = 3 gives 3(x - 2).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — எண் கெழுக்களின் மீ.பெ.வ-வை இறுதியில் பெருக்க மறக்கக் கூடாது. பல்லுறுப்புக்கோவை மீ.பெ.வ (x - 2) உடன் மீ.பெ.வ(6, 3) = 3-ஐப் பெருக்க 3(x - 2) கிடைக்கும்.",
        "eq": "GCD = 3(x - 2)",
        "math": {
          "latex": "\\operatorname{GCD}\\bigl(f(x),\\, g(x)\\bigr) = 3(x - 2)",
          "display": true,
          "fallback": "GCD = 3(x - 2)"
        }
      }
    ],
    "answer": "3(x - 2)",
    "answerTa": "3(x - 2)",
    "answerMath": {
      "latex": "3(x - 2)",
      "display": true,
      "fallback": "3(x - 2)"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Three-stage polynomial division combined with numerical coefficient GCD."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 94 / PDF p. 100, Tamil printed p. 96 / PDF p. 102.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-12",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.12",
      "ta": "எடுத்துக்காட்டு 3.12"
    },
    "title": {
      "en": "LCM of Monomials and Polynomials by Factorization",
      "ta": "காரணிப்படுத்தல் முறையில் பல்லுறுப்புக்கோவைகளின் மீ.சி.ம"
    },
    "q": {
      "en": "Find the LCM of the following: (i) 8x^4y^2, 48x^2y^4  (ii) 5x - 10, 5x^2 - 20  (iii) x^4 - 1, x^2 - 2x + 1  (iv) x^3 - 27, (x - 3)^2, x^2 - 9.",
      "ta": "பின்வருவனவற்றிற்கு மீ.சி.ம காண்க: (i) 8x^4y^2, 48x^2y^4  (ii) 5x - 10, 5x^2 - 20  (iii) x^4 - 1, x^2 - 2x + 1  (iv) x^3 - 27, (x - 3)^2, x^2 - 9."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Factor each expression completely into numerical and irreducible polynomial factors, then multiply the highest power of every distinct factor.",
        "ta": "விரைவுத் தீர்வு: ஒவ்வொரு கோவையையும் எண் மற்றும் எளிய காரணிகளாகப் பிரித்து, அனைத்து வெவ்வேறு காரணிகளின் மிக உயர்ந்த அடுக்குகளின் பெருக்கற்பலனைக் காண்க.",
        "eq": "LCM = (LCM of coefficients) × (product of highest powers of all distinct factors)",
        "math": {
          "latex": "\\text{LCM} = \\operatorname{LCM}(\\text{coefficients}) \\times \\prod (\\text{highest power of each factor})",
          "display": true,
          "fallback": "LCM = (LCM of coefficients) × (product of highest powers of all distinct factors)"
        }
      },
      {
        "en": "Solve parts (i) and (ii) by taking LCM of coefficients and factoring using a^2 - b^2 = (a + b)(a - b).",
        "ta": "பகுதிகள் (i) மற்றும் (ii)-இல் எண் கெழுக்களின் மீ.சி.ம மற்றும் a^2 - b^2 = (a + b)(a - b) முற்றொருமையைப் பயன்படுத்தித் தீர்க்கவும்.",
        "eq": "(i) LCM(8,48)=48, LCM(x^4y^2, x^2y^4)=x^4y^4 => 48x^4y^4; (ii) 5(x-2) and 5(x+2)(x-2) => 5(x+2)(x-2)",
        "math": {
          "latex": "\\begin{aligned} \\text{(i)}\\;& \\operatorname{LCM}(8x^4y^2,\\, 48x^2y^4) = 48x^4y^4 \\\\ \\text{(ii)}\\;& 5x - 10 = 5(x - 2),\\quad 5x^2 - 20 = 5(x + 2)(x - 2) \\\\ &\\implies \\operatorname{LCM} = 5(x + 2)(x - 2) \\end{aligned}",
          "display": true,
          "fallback": "(i) LCM(8,48)=48, LCM(x^4y^2, x^2y^4)=x^4y^4 => 48x^4y^4; (ii) 5(x-2) and 5(x+2)(x-2) => 5(x+2)(x-2)"
        }
      },
      {
        "en": "Solve parts (iii) and (iv) using difference of squares, perfect squares, and difference of cubes a^3 - b^3 = (a - b)(a^2 + ab + b^2).",
        "ta": "பகுதிகள் (iii) மற்றும் (iv)-இல் வர்க்கங்களின் வேறுபாடு, முழு வர்க்கம் மற்றும் கனங்களின் வேறுபாடு a^3 - b^3 = (a - b)(a^2 + ab + b^2) ஆகியவற்றைப் பயன்படுத்தி மீ.சி.ம காண்க.",
        "eq": "(iii) (x^2+1)(x+1)(x-1) and (x-1)^2 => (x^2+1)(x+1)(x-1)^2; (iv) (x-3)(x^2+3x+9), (x-3)^2, (x+3)(x-3) => (x-3)^2(x+3)(x^2+3x+9)",
        "math": {
          "latex": "\\begin{aligned} \\text{(iii)}\\;& x^4 - 1 = (x^2 + 1)(x + 1)(x - 1),\\quad x^2 - 2x + 1 = (x - 1)^2 \\\\ &\\implies \\operatorname{LCM} = (x^2 + 1)(x + 1)(x - 1)^2 \\\\ \\text{(iv)}\\;& x^3 - 27 = (x - 3)(x^2 + 3x + 9),\\quad (x - 3)^2,\\quad x^2 - 9 = (x + 3)(x - 3) \\\\ &\\implies \\operatorname{LCM} = (x - 3)^2(x + 3)(x^2 + 3x + 9) \\end{aligned}",
          "display": true,
          "fallback": "(iii) (x^2+1)(x+1)(x-1) and (x-1)^2 => (x^2+1)(x+1)(x-1)^2; (iv) (x-3)(x^2+3x+9), (x-3)^2, (x+3)(x-3) => (x-3)^2(x+3)(x^2+3x+9)"
        }
      },
      {
        "en": "Understand Deeply — For GCD we pick the lowest power of common factors, whereas for LCM we pick the highest power of every factor appearing in any expression so that every given polynomial divides the LCM cleanly.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மீ.பெ.வ-வுக்குப் பொதுக் காரணிகளின் குறைந்த அடுக்கையும், மீ.சி.ம-வுக்கு அனைத்துக் காரணிகளின் மிக உயர்ந்த அடுக்கையும் எடுப்பதால் கொடுக்கப்பட்ட ஒவ்வொரு கோவையும் மீ.சி.ம-வை மீதியின்றி வகுக்கும்.",
        "eq": "Take max exponent for every distinct irreducible factor",
        "math": {
          "latex": "\\text{For LCM: include every factor with its maximum exponent.}",
          "display": true,
          "fallback": "Take max exponent for every distinct irreducible factor"
        }
      }
    ],
    "answer": "(i) 48x^4y^4  (ii) 5(x + 2)(x - 2)  (iii) (x^2 + 1)(x + 1)(x - 1)^2  (iv) (x - 3)^2(x + 3)(x^2 + 3x + 9)",
    "answerTa": "(i) 48x^4y^4  (ii) 5(x + 2)(x - 2)  (iii) (x^2 + 1)(x + 1)(x - 1)^2  (iv) (x - 3)^2(x + 3)(x^2 + 3x + 9)",
    "answerMath": {
      "latex": "\\begin{aligned} \\text{(i)}\\;& 48x^4y^4 \\qquad \\text{(ii)}\\; 5(x + 2)(x - 2) \\\\ \\text{(iii)}\\;& (x^2 + 1)(x + 1)(x - 1)^2 \\\\ \\text{(iv)}\\;& (x - 3)^2(x + 3)(x^2 + 3x + 9) \\end{aligned}",
      "display": true,
      "fallback": "(i) 48x^4y^4  (ii) 5(x + 2)(x - 2)  (iii) (x^2 + 1)(x + 1)(x - 1)^2  (iv) (x - 3)^2(x + 3)(x^2 + 3x + 9)"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Four sub-problems spanning monomials, difference of squares, perfect squares, and difference of cubes."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 95 / PDF p. 101, Tamil printed p. 97 / PDF p. 103.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-13",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.13",
      "ta": "எடுத்துக்காட்டு 3.13"
    },
    "title": {
      "en": "Reducing Rational Expressions to Lowest Form",
      "ta": "விகிதமுறு கோவைகளை எளிய வடிவில் சுருக்குதல்"
    },
    "q": {
      "en": "Reduce the rational expressions to their lowest form: (i) (x - 3)/(x^2 - 9)  (ii) (x^2 - 16)/(x^2 + 8x + 16).",
      "ta": "விகிதமுறு கோவைகளை எளிய வடிவில் சுருக்குக: (i) (x - 3)/(x^2 - 9)  (ii) (x^2 - 16)/(x^2 + 8x + 16)."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Factor both numerator and denominator completely using algebraic identities, then cancel their common non-zero polynomial factors.",
        "ta": "விரைவுத் தீர்வு: தொகுதி மற்றும் பகுதி இரண்டையும் இயற்கணித முற்றொருமைகளால் முழுமையாகக் காரணிப்படுத்தி, பொதுக் காரணிகளை நீக்குக.",
        "eq": "Use a^2 - b^2 = (a + b)(a - b) and a^2 + 2ab + b^2 = (a + b)^2",
        "math": {
          "latex": "a^2 - b^2 = (a + b)(a - b),\\qquad a^2 + 2ab + b^2 = (a + b)^2",
          "display": true,
          "fallback": "Use a^2 - b^2 = (a + b)(a - b) and a^2 + 2ab + b^2 = (a + b)^2"
        }
      },
      {
        "en": "For (i), factor x^2 - 9 = (x + 3)(x - 3) and cancel the common factor (x - 3).",
        "ta": "(i)-இல் x^2 - 9 = (x + 3)(x - 3) எனக் காரணிப்படுத்திப் பொதுக் காரணி (x - 3)-ஐ நீக்கவும்.",
        "eq": "(x - 3)/(x^2 - 9) = (x - 3)/((x + 3)(x - 3)) = 1/(x + 3)",
        "math": {
          "latex": "\\dfrac{x - 3}{x^2 - 9} = \\dfrac{x - 3}{(x + 3)(x - 3)} = \\dfrac{1}{x + 3}",
          "display": true,
          "fallback": "(x - 3)/(x^2 - 9) = (x - 3)/((x + 3)(x - 3)) = 1/(x + 3)"
        }
      },
      {
        "en": "For (ii), factor x^2 - 16 = (x + 4)(x - 4) and x^2 + 8x + 16 = (x + 4)^2, then cancel one factor of (x + 4).",
        "ta": "(ii)-இல் x^2 - 16 = (x + 4)(x - 4) மற்றும் x^2 + 8x + 16 = (x + 4)^2 எனக் காரணிப்படுத்தி (x + 4) காரணியை நீக்கவும்.",
        "eq": "(x^2 - 16)/(x^2 + 8x + 16) = ((x + 4)(x - 4))/(x + 4)^2 = (x - 4)/(x + 4)",
        "math": {
          "latex": "\\dfrac{x^2 - 16}{x^2 + 8x + 16} = \\dfrac{(x + 4)(x - 4)}{(x + 4)^2} = \\dfrac{x - 4}{x + 4}",
          "display": true,
          "fallback": "(x^2 - 16)/(x^2 + 8x + 16) = ((x + 4)(x - 4))/(x + 4)^2 = (x - 4)/(x + 4)"
        }
      },
      {
        "en": "Understand Deeply — You may cancel only common factors of the entire numerator and denominator, never individual added/subtracted terms (for instance, do not cancel x^2 in (x^2 - 16)/(x^2 + 8x + 16)). A cancelled factor still excludes its zero from the original domain.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — தொகுதி மற்றும் பகுதியின் முழுப் பொதுக் காரணிகளை மட்டுமே நீக்க வேண்டும்; கூட்டல் அல்லது கழித்தலில் உள்ள தனி உறுப்புகளை (உதா: x^2) ஒருபோதும் நேரடியாக நீக்கக் கூடாது. நீக்கப்பட்ட காரணியின் பூச்சிய மதிப்பும் மூலக் கோவையின் சார்பகத்தில் இடம்பெறாது.",
        "eq": "Lowest form requires GCD(numerator, denominator) = 1",
        "math": {
          "latex": "\\operatorname{GCD}(1,\\, x+3) = 1,\\qquad \\operatorname{GCD}(x-4,\\, x+4) = 1",
          "display": true,
          "fallback": "Lowest form requires GCD(numerator, denominator) = 1"
        }
      }
    ],
    "answer": "(i) 1/(x + 3)  (ii) (x - 4)/(x + 4) Conditions: (i) x ≠ −3, 3; (ii) x ≠ −4.",
    "answerTa": "(i) 1/(x + 3)  (ii) (x - 4)/(x + 4) நிபந்தனைகள்: (i) x ≠ −3, 3; (ii) x ≠ −4.",
    "answerMath": {
      "latex": "\\begin{aligned}\\text{(i)}\\quad &\\dfrac{1}{x+3},\\quad x\\ne -3,3\\\\ \\text{(ii)}\\quad &\\dfrac{x-4}{x+4},\\quad x\\ne -4\\end{aligned}",
      "display": true,
      "fallback": "(i) 1/(x + 3)  (ii) (x - 4)/(x + 4) Conditions: (i) x ≠ −3, 3; (ii) x ≠ −4."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct factoring with standard quadratic identities and cancellation."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 98 / PDF p. 104, Tamil printed p. 100 / PDF p. 106.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-14",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.14",
      "ta": "எடுத்துக்காட்டு 3.14"
    },
    "title": {
      "en": "Finding Excluded Values of Rational Expressions",
      "ta": "விகிதமுறு கோவைகளின் விலக்கப்பட்ட மதிப்புகள் காணுதல்"
    },
    "q": {
      "en": "Find the excluded values of the following expressions (if any): (i) (x + 10)/(8x)  (ii) (7p + 2)/(8p^2 + 13p + 5)  (iii) x/(x^2 + 1).",
      "ta": "பின்வரும் கோவைகளின் விலக்கப்பட்ட மதிப்பு காண்க: (i) (x + 10)/(8x)  (ii) (7p + 2)/(8p^2 + 13p + 5)  (iii) x/(x^2 + 1)."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Verify each rational expression is in lowest form, set its denominator equal to zero, and solve for the real variable values that make the denominator zero.",
        "ta": "விரைவுத் தீர்வு: ஒவ்வொரு விகிதமுறு கோவையும் எளிய வடிவில் உள்ளதை உறுதி செய்து, அதன் பகுதியை பூச்சியத்திற்குச் சமப்படுத்தி மெய் எண் தீர்வுகளைக் காண்க.",
        "eq": "Excluded values occur where denominator q(x) = 0",
        "math": {
          "latex": "\\dfrac{p(x)}{q(x)}\\text{ is undefined when } q(x) = 0",
          "display": true,
          "fallback": "Excluded values occur where denominator q(x) = 0"
        }
      },
      {
        "en": "Solve (i) and (ii) by setting 8x = 0 and factoring 8p^2 + 13p + 5 = (8p + 5)(p + 1) = 0.",
        "ta": "(i)-இல் 8x = 0 எனவும், (ii)-இல் 8p^2 + 13p + 5 = (8p + 5)(p + 1) = 0 எனவும் காரணிப்படுத்தித் தீர்க்கவும்.",
        "eq": "(i) 8x = 0 => x = 0; (ii) (8p + 5)(p + 1) = 0 => p = -5/8 or p = -1",
        "math": {
          "latex": "\\begin{aligned} \\text{(i)}\\;& 8x = 0 \\implies x = 0 \\\\ \\text{(ii)}\\;& 8p^2 + 13p + 5 = 0 \\implies (8p + 5)(p + 1) = 0 \\implies p = -\\dfrac{5}{8},\\; -1 \\end{aligned}",
          "display": true,
          "fallback": "(i) 8x = 0 => x = 0; (ii) (8p + 5)(p + 1) = 0 => p = -5/8 or p = -1"
        }
      },
      {
        "en": "For (iii), check the sign of x^2 + 1 for all real numbers x: since x^2 >= 0, we always have x^2 + 1 >= 1 > 0, so the denominator can never be zero.",
        "ta": "(iii)-இல் அனைத்து மெய் எண்கள் x-க்கும் x^2 >= 0 என்பதால் x^2 + 1 >= 1 > 0 ஆகும்; எனவே பகுதி ஒருபோதும் பூச்சியமாகாது.",
        "eq": "(iii) x^2 >= 0 => x^2 + 1 >= 1 != 0 for all real x => no real excluded values",
        "math": {
          "latex": "\\text{(iii)}\\; x^2 \\ge 0 \\implies x^2 + 1 \\ge 1 \\neq 0 \\quad \\forall x \\in \\mathbb{R}",
          "display": true,
          "fallback": "(iii) x^2 >= 0 => x^2 + 1 >= 1 != 0 for all real x => no real excluded values"
        }
      },
      {
        "en": "Understand Deeply — Division by zero is undefined in real arithmetic. Only the denominator (after reduction) determines excluded values; the numerator being zero is completely valid and simply makes the expression equal to 0.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பூச்சியத்தால் வகுத்தல் வரையறுக்கப்படாததால், எளிய வடிவில் உள்ள கோவையின் பகுதி பூச்சியமாகும் மதிப்புகளே விலக்கப்பட்ட மதிப்புகள்; தொகுதி பூச்சியமாவது கோவையின் மதிப்பை 0 ஆக்குமே தவிர வரையறுக்க முடியாததாக ஆக்காது.",
        "eq": "Excluded values: (i) 0; (ii) -5/8, -1; (iii) none",
        "math": {
          "latex": "\\text{(i) } 0,\\qquad \\text{(ii) } -\\dfrac{5}{8},\\, -1,\\qquad \\text{(iii) No real excluded value}",
          "display": true,
          "fallback": "Excluded values: (i) 0; (ii) -5/8, -1; (iii) none"
        }
      }
    ],
    "answer": "(i) 0  (ii) -5/8 and -1  (iii) No real excluded values",
    "answerTa": "(i) 0  (ii) -5/8 மற்றும் -1  (iii) விலக்கப்பட்ட மெய் மதிப்புகள் ஏதுமில்லை",
    "answerMath": {
      "latex": "\\text{(i)}\\; 0,\\qquad \\text{(ii)}\\; -\\dfrac{5}{8},\\, -1,\\qquad \\text{(iii)}\\; \\text{No real excluded values}",
      "display": true,
      "fallback": "(i) 0  (ii) -5/8 and -1  (iii) No real excluded values"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Denominator root-finding including a strictly positive quadratic with no real roots."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 99 / PDF p. 105, Tamil printed p. 100 / PDF p. 106.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-15",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.15",
      "ta": "எடுத்துக்காட்டு 3.15"
    },
    "title": {
      "en": "Multiplying Rational Expressions",
      "ta": "விகிதமுறு கோவைகளின் பெருக்கல்"
    },
    "q": {
      "en": "(i) Multiply x^3/(9y^2) by (27y)/(x^5).  (ii) Multiply (x^4 b^2)/(x - 1) by (x^2 - 1)/(a^4 b^3).",
      "ta": "(i) x^3/(9y^2)-ஐ (27y)/(x^5)-ஆல் பெருக்குக.  (ii) (x^4 b^2)/(x - 1)-ஐ (x^2 - 1)/(a^4 b^3)-ஆல் பெருக்குக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Multiply numerators together and denominators together, factor any polynomial expressions (such as x^2 - 1), and cancel common numerical and variable factors using laws of exponents.",
        "ta": "விரைவுத் தீர்வு: தொகுதிகளைத் தொகுதிகளுடனும் பகுதிகளைப் பகுதிகளுடனும் பெருக்கி, இயற்கணிதக் கோவைகளைக் காரணிப்படுத்தி, அடுக்கு விதிகள் மூலம் பொதுக் காரணிகளை நீக்கவும்.",
        "eq": "(p/q) * (r/s) = (p * r) / (q * s)",
        "math": {
          "latex": "\\dfrac{p(x)}{q(x)} \\times \\dfrac{r(x)}{s(x)} = \\dfrac{p(x)\\cdot r(x)}{q(x)\\cdot s(x)}",
          "display": true,
          "fallback": "(p/q) * (r/s) = (p * r) / (q * s)"
        }
      },
      {
        "en": "For (i), simplify 27/9 = 3, x^3/x^5 = 1/x^2, and y/y^2 = 1/y.",
        "ta": "(i)-இல் 27/9 = 3, x^3/x^5 = 1/x^2 மற்றும் y/y^2 = 1/y எனச் சுருக்கவும்.",
        "eq": "(x^3 / 9y^2) * (27y / x^5) = 3 / (x^2 y)",
        "math": {
          "latex": "\\dfrac{x^3}{9y^2} \\times \\dfrac{27y}{x^5} = \\dfrac{27}{9} \\cdot \\dfrac{x^3}{x^5} \\cdot \\dfrac{y}{y^2} = \\dfrac{3}{x^2 y}",
          "display": true,
          "fallback": "(x^3 / 9y^2) * (27y / x^5) = 3 / (x^2 y)"
        }
      },
      {
        "en": "For (ii), factor x^2 - 1 = (x + 1)(x - 1), cancel (x - 1), and simplify b^2/b^3 = 1/b.",
        "ta": "(ii)-இல் x^2 - 1 = (x + 1)(x - 1) எனக் காரணிப்படுத்தி (x - 1)-ஐ நீக்கி, b^2/b^3 = 1/b எனச் சுருக்கவும்.",
        "eq": "(x^4 b^2)/(x - 1) * ((x + 1)(x - 1))/(a^4 b^3) = x^4(x + 1)/(a^4 b)",
        "math": {
          "latex": "\\dfrac{x^4 b^2}{x - 1} \\times \\dfrac{x^2 - 1}{a^4 b^3} = \\dfrac{x^4 b^2}{x - 1} \\times \\dfrac{(x + 1)(x - 1)}{a^4 b^3} = \\dfrac{x^4(x + 1)}{a^4 b}",
          "display": true,
          "fallback": "(x^4 b^2)/(x - 1) * ((x + 1)(x - 1))/(a^4 b^3) = x^4(x + 1)/(a^4 b)"
        }
      },
      {
        "en": "Understand Deeply — Cancelling common factors before expanding avoids high-degree polynomials and keeps the final answer automatically in lowest form. Use the original denominators to find the excluded values before cancelling.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — விரித்துப் பெருக்குவதற்கு முன்பே பொதுக் காரணிகளை நீக்குவதால் கணக்கீடு எளிதாகி விடை தானாகவே எளிய வடிவில் கிடைக்கும். காரணிகளை நீக்கும் முன் மூலப் பகுதிகளைப் பயன்படுத்தி விலக்கப்பட்ட மதிப்புகளைக் காண்க.",
        "eq": "(i) 3/(x^2 y); (ii) x^4(x + 1)/(a^4 b)",
        "math": {
          "latex": "\\text{(i)}\\; \\dfrac{3}{x^2 y},\\qquad \\text{(ii)}\\; \\dfrac{x^4(x + 1)}{a^4 b}",
          "display": true,
          "fallback": "(i) 3/(x^2 y); (ii) x^4(x + 1)/(a^4 b)"
        }
      }
    ],
    "answer": "(i) 3/(x^2 y)  (ii) x^4(x + 1)/(a^4 b) Conditions: (i) x ≠ 0 and y ≠ 0; (ii) x ≠ 1, a ≠ 0 and b ≠ 0.",
    "answerTa": "(i) 3/(x^2 y)  (ii) x^4(x + 1)/(a^4 b) நிபந்தனைகள்: (i) x ≠ 0, y ≠ 0; (ii) x ≠ 1, a ≠ 0, b ≠ 0.",
    "answerMath": {
      "latex": "\\begin{aligned}\\text{(i)}\\quad &\\dfrac{3}{x^2y},\\quad x\\ne0,\\ y\\ne0\\\\ \\text{(ii)}\\quad &\\dfrac{x^4(x+1)}{a^4b}\\\\ &x\\ne1,\\quad a\\ne0,\\quad b\\ne0\\end{aligned}",
      "display": true,
      "fallback": "(i) 3/(x^2 y)  (ii) x^4(x + 1)/(a^4 b) Conditions: (i) x ≠ 0 and y ≠ 0; (ii) x ≠ 1, a ≠ 0 and b ≠ 0."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Rational multiplication combining exponent laws and difference-of-squares factoring."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 100 / PDF p. 106, Tamil printed p. 102 / PDF p. 108.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-16",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.16",
      "ta": "எடுத்துக்காட்டு 3.16"
    },
    "title": {
      "en": "Dividing Rational Expressions",
      "ta": "விகிதமுறு கோவைகளின் வகுத்தல்"
    },
    "q": {
      "en": "Find: (i) (14x^4)/y ÷ (7x)/(3y^4)  (ii) (x^2 - 16)/(x + 4) ÷ (x - 4)/(x + 4)  (iii) (16x^2 - 2x - 3)/(3x^2 - 2x - 1) ÷ (8x^2 + 11x + 3)/(3x^2 - 11x - 4).",
      "ta": "பின்வருவனவற்றைக் காண்க: (i) (14x^4)/y ÷ (7x)/(3y^4)  (ii) (x^2 - 16)/(x + 4) ÷ (x - 4)/(x + 4)  (iii) (16x^2 - 2x - 3)/(3x^2 - 2x - 1) ÷ (8x^2 + 11x + 3)/(3x^2 - 11x - 4)."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Convert every division into multiplication by the reciprocal of the second rational expression, factor all quadratics completely, and cancel common factors.",
        "ta": "விரைவுத் தீர்வு: ஒவ்வொரு வகுத்தலையும் இரண்டாம் கோவையின் தலைகீழியால் பெருக்கலாக மாற்றி, அனைத்து இருபடிக் கோவைகளையும் காரணிப்படுத்திப் பொதுக் காரணிகளை நீக்கவும்.",
        "eq": "(p/q) ÷ (r/s) = (p/q) × (s/r)",
        "math": {
          "latex": "\\dfrac{p(x)}{q(x)} \\div \\dfrac{r(x)}{s(x)} = \\dfrac{p(x)}{q(x)} \\times \\dfrac{s(x)}{r(x)}",
          "display": true,
          "fallback": "(p/q) ÷ (r/s) = (p/q) × (s/r)"
        }
      },
      {
        "en": "Evaluate parts (i) and (ii) by inverting the divisor and cancelling common factors.",
        "ta": "பகுதிகள் (i) மற்றும் (ii)-இல் வகுத்தியைத் தலைகீழியாக்கிப் பொதுக் காரணிகளை நீக்கவும்.",
        "eq": "(i) (14x^4/y)*(3y^4/7x) = 6x^3y^3; (ii) ((x+4)(x-4)/(x+4))*((x+4)/(x-4)) = x + 4",
        "math": {
          "latex": "\\begin{aligned} \\text{(i)}\\;& \\dfrac{14x^4}{y} \\times \\dfrac{3y^4}{7x} = 6x^3y^3 \\\\ \\text{(ii)}\\;& \\dfrac{(x + 4)(x - 4)}{x + 4} \\times \\dfrac{x + 4}{x - 4} = x + 4 \\end{aligned}",
          "display": true,
          "fallback": "(i) (14x^4/y)*(3y^4/7x) = 6x^3y^3; (ii) ((x+4)(x-4)/(x+4))*((x+4)/(x-4)) = x + 4"
        }
      },
      {
        "en": "For (iii), invert the second fraction and factor all four quadratics: 16x^2 - 2x - 3 = (8x + 3)(2x - 1), 3x^2 - 2x - 1 = (3x + 1)(x - 1), 3x^2 - 11x - 4 = (3x + 1)(x - 4), and 8x^2 + 11x + 3 = (8x + 3)(x + 1).",
        "ta": "(iii)-இல் இரண்டாம் பின்னத்தைத் தலைகீழியாக்கி நான்கு இருபடிக் கோவைகளையும் காரணிப்படுத்திப் பொதுக் காரணிகளை நீக்கவும்.",
        "eq": "((8x+3)(2x-1))/((3x+1)(x-1)) * ((3x+1)(x-4))/((8x+3)(x+1)) = ((2x-1)(x-4))/((x-1)(x+1)) = (2x^2 - 9x + 4)/(x^2 - 1)",
        "math": {
          "latex": "\\begin{aligned} \\text{(iii)}\\;& \\dfrac{16x^2 - 2x - 3}{3x^2 - 2x - 1} \\times \\dfrac{3x^2 - 11x - 4}{8x^2 + 11x + 3} \\\\ &= \\dfrac{(8x + 3)(2x - 1)}{(3x + 1)(x - 1)} \\times \\dfrac{(3x + 1)(x - 4)}{(8x + 3)(x + 1)} \\\\ &= \\dfrac{(2x - 1)(x - 4)}{(x - 1)(x + 1)} = \\dfrac{2x^2 - 9x + 4}{x^2 - 1} \\end{aligned}",
          "display": true,
          "fallback": "((8x+3)(2x-1))/((3x+1)(x-1)) * ((3x+1)(x-4))/((8x+3)(x+1)) = ((2x-1)(x-4))/((x-1)(x+1)) = (2x^2 - 9x + 4)/(x^2 - 1)"
        }
      },
      {
        "en": "Understand Deeply — In part (iii), two large factors (8x + 3) and (3x + 1) cancel across the diagonal once you invert the divisor, leaving a compact ratio of quadratics. Before taking a reciprocal, check that both original fractions are defined and that the divisor is nonzero.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பகுதி (iii)-இல் வகுத்தியைத் தலைகீழியாக்கியவுடன் (8x + 3) மற்றும் (3x + 1) ஆகிய இரு பெரிய காரணிகள் குறுக்காக நீங்கிச் சுருக்கமான விகிதமுறு கோவை கிடைக்கிறது. தலைகீழியை எடுக்கும் முன் இரு மூலப் பின்னங்களும் வரையறுக்கப்பட்டுள்ளனவா, வகுக்கும் பின்னம் பூச்சியமற்றதா எனச் சரிபார்க்கவும்.",
        "eq": "Cancelled factors in (iii): (8x + 3) and (3x + 1)",
        "math": {
          "latex": "\\dfrac{(2x - 1)(x - 4)}{(x - 1)(x + 1)} = \\dfrac{2x^2 - 9x + 4}{x^2 - 1}",
          "display": true,
          "fallback": "Cancelled factors in (iii): (8x + 3) and (3x + 1)"
        }
      }
    ],
    "answer": "(i) 6x^3 y^3  (ii) x + 4  (iii) (2x^2 - 9x + 4)/(x^2 - 1) Conditions: (i) x ≠ 0 and y ≠ 0; (ii) x ≠ −4, 4; (iii) x ≠ −1, −3/8, −1/3, 1, 4.",
    "answerTa": "(i) 6x^3 y^3  (ii) x + 4  (iii) (2x^2 - 9x + 4)/(x^2 - 1) நிபந்தனைகள்: (i) x ≠ 0, y ≠ 0; (ii) x ≠ −4, 4; (iii) x ≠ −1, −3/8, −1/3, 1, 4.",
    "answerMath": {
      "latex": "\\begin{aligned}\\text{(i)}\\quad &6x^3y^3,\\quad x\\ne0,\\ y\\ne0\\\\ \\text{(ii)}\\quad &x+4,\\quad x\\ne-4,4\\\\ \\text{(iii)}\\quad &\\dfrac{2x^2-9x+4}{x^2-1}\\\\ &x\\notin\\{-1,-\\tfrac38,-\\tfrac13,1,4\\}\\end{aligned}",
      "display": true,
      "fallback": "(i) 6x^3 y^3  (ii) x + 4  (iii) (2x^2 - 9x + 4)/(x^2 - 1) Conditions: (i) x ≠ 0 and y ≠ 0; (ii) x ≠ −4, 4; (iii) x ≠ −1, −3/8, −1/3, 1, 4."
    },
    "difficulty": {
      "level": "medium",
      "basis": "Includes four non-monic quadratic factorizations in part (iii) after reciprocal inversion."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 100 / PDF p. 106, Tamil printed p. 102 / PDF p. 108.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-17",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.17",
      "ta": "எடுத்துக்காட்டு 3.17"
    },
    "title": {
      "en": "Subtracting Rational Expressions with Like Denominators",
      "ta": "ஒத்த பகுதிகளை உடைய விகிதமுறு கோவைகளின் கழித்தல்"
    },
    "q": {
      "en": "Find (x^2 + 20x + 36)/(x^2 - 3x - 28) - (x^2 + 12x + 4)/(x^2 - 3x - 28).",
      "ta": "(x^2 + 20x + 36)/(x^2 - 3x - 28) - (x^2 + 12x + 4)/(x^2 - 3x - 28) ஐக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Because both fractions share the same denominator x^2 - 3x - 28, subtract the numerators carefully using parentheses, then factor and cancel common factors.",
        "ta": "விரைவுத் தீர்வு: இரு பின்னங்களுக்கும் x^2 - 3x - 28 என்ற ஒரே பகுதி உள்ளதால், அடைப்புக்குறிகளைப் பயன்படுத்தித் தொகுதிகளைக் கழித்து, பின்னர் காரணிப்படுத்திச் சுருக்கவும்.",
        "eq": "((x^2 + 20x + 36) - (x^2 + 12x + 4)) / (x^2 - 3x - 28)",
        "math": {
          "latex": "\\dfrac{(x^2 + 20x + 36) - (x^2 + 12x + 4)}{x^2 - 3x - 28}",
          "display": true,
          "fallback": "((x^2 + 20x + 36) - (x^2 + 12x + 4)) / (x^2 - 3x - 28)"
        }
      },
      {
        "en": "Distribute the minus sign across the second numerator and combine like terms.",
        "ta": "இரண்டாம் தொகுதியின் அனைத்து உறுப்புகளுக்கும் கழித்தல் குறியைப் பகிர்ந்து ஒத்த உறுப்புகளைச் சேர்க்கவும்.",
        "eq": "(x^2 + 20x + 36 - x^2 - 12x - 4) / (x^2 - 3x - 28) = (8x + 32) / (x^2 - 3x - 28)",
        "math": {
          "latex": "= \\dfrac{x^2 + 20x + 36 - x^2 - 12x - 4}{x^2 - 3x - 28} = \\dfrac{8x + 32}{x^2 - 3x - 28}",
          "display": true,
          "fallback": "(x^2 + 20x + 36 - x^2 - 12x - 4) / (x^2 - 3x - 28) = (8x + 32) / (x^2 - 3x - 28)"
        }
      },
      {
        "en": "Factor the numerator as 8(x + 4) and the denominator as (x - 7)(x + 4), then cancel (x + 4).",
        "ta": "தொகுதியை 8(x + 4) எனவும் பகுதியை (x - 7)(x + 4) எனவும் காரணிப்படுத்தி (x + 4)-ஐ நீக்கவும்.",
        "eq": "8(x + 4) / ((x - 7)(x + 4)) = 8 / (x - 7)",
        "math": {
          "latex": "= \\dfrac{8(x + 4)}{(x - 7)(x + 4)} = \\dfrac{8}{x - 7}",
          "display": true,
          "fallback": "8(x + 4) / ((x - 7)(x + 4)) = 8 / (x - 7)"
        }
      },
      {
        "en": "Understand Deeply — Always check if the simplified numerator shares a factor with the denominator; stopping at (8x + 32)/(x^2 - 3x - 28) would leave the answer unreduced. The original denominator is (x − 7)(x + 4), so x = −4 remains excluded after cancelling x + 4.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கழித்த பிறகு கிடைக்கும் தொகுதியும் பகுதியும் பொதுக் காரணி கொண்டுள்ளதா என எப்போதும் சரிபார்க்க வேண்டும்; காரணி நீக்காவிட்டால் விடை எளிய வடிவில் இருக்காது. மூலப் பகுதி (x − 7)(x + 4). எனவே x + 4-ஐ நீக்கிய பிறகும் x = −4 விலக்கப்படும்.",
        "eq": "Reduced answer = 8/(x - 7) (for x != 7, -4)",
        "math": {
          "latex": "\\dfrac{8}{x - 7}",
          "display": true,
          "fallback": "Reduced answer = 8/(x - 7) (for x != 7, -4)"
        }
      }
    ],
    "answer": "8/(x - 7) Conditions: x ≠ −4, 7.",
    "answerTa": "8/(x - 7) நிபந்தனைகள்: x ≠ −4, 7.",
    "answerMath": {
      "latex": "\\dfrac{8}{x-7},\\quad x\\ne-4,7",
      "display": true,
      "fallback": "8/(x - 7) Conditions: x ≠ −4, 7."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Like-denominator rational subtraction followed by quadratic factoring and cancellation."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 102 / PDF p. 108, Tamil printed p. 104 / PDF p. 110.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-18",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.18",
      "ta": "எடுத்துக்காட்டு 3.18"
    },
    "title": {
      "en": "Combining Rational Expressions with Unlike Denominators",
      "ta": "மாறுபட்ட பகுதிகளை உடைய விகிதமுறு கோவைகளைச் சுருக்குதல்"
    },
    "q": {
      "en": "Simplify 1/(x^2 - 5x + 6) + 1/(x^2 - 3x + 2) - 1/(x^2 - 8x + 15).",
      "ta": "சுருக்குக: 1/(x^2 - 5x + 6) + 1/(x^2 - 3x + 2) - 1/(x^2 - 8x + 15)."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Factor all three quadratic denominators to find their LCM, rewrite each fraction over the common denominator, combine the numerators, and cancel any common factor.",
        "ta": "விரைவுத் தீர்வு: மூன்று இருபடிக் கோவைப் பகுதிகளையும் காரணிப்படுத்தி அவற்றின் மீ.சி.ம காண்க; பொதுப் பகுதியின் கீழ் தொகுதிகளைச் சேர்த்துக் காரணிப்படுத்திச் சுருக்கவும்.",
        "eq": "x^2-5x+6=(x-2)(x-3); x^2-3x+2=(x-2)(x-1); x^2-8x+15=(x-5)(x-3); LCM=(x-1)(x-2)(x-3)(x-5)",
        "math": {
          "latex": "\\dfrac{1}{(x - 2)(x - 3)} + \\dfrac{1}{(x - 2)(x - 1)} - \\dfrac{1}{(x - 5)(x - 3)}",
          "display": true,
          "fallback": "x^2-5x+6=(x-2)(x-3); x^2-3x+2=(x-2)(x-1); x^2-8x+15=(x-5)(x-3); LCM=(x-1)(x-2)(x-3)(x-5)"
        }
      },
      {
        "en": "Combine the three fractions over the common denominator (x - 1)(x - 2)(x - 3)(x - 5).",
        "ta": "(x - 1)(x - 2)(x - 3)(x - 5) என்ற பொதுப் பகுதியின் கீழ் மூன்று பின்னங்களையும் ஒன்றிணைக்கவும்.",
        "eq": "[(x-1)(x-5) + (x-3)(x-5) - (x-1)(x-2)] / [(x-1)(x-2)(x-3)(x-5)]",
        "math": {
          "latex": "= \\dfrac{(x - 1)(x - 5) + (x - 3)(x - 5) - (x - 1)(x - 2)}{(x - 1)(x - 2)(x - 3)(x - 5)}",
          "display": true,
          "fallback": "[(x-1)(x-5) + (x-3)(x-5) - (x-1)(x-2)] / [(x-1)(x-2)(x-3)(x-5)]"
        }
      },
      {
        "en": "Expand the numerator, simplify to x^2 - 11x + 18, factor it as (x - 9)(x - 2), and cancel (x - 2).",
        "ta": "தொகுதியை விரித்து x^2 - 11x + 18 எனச் சுருக்கி, (x - 9)(x - 2) எனக் காரணிப்படுத்தி (x - 2)-ஐ நீக்கவும்.",
        "eq": "((x^2-6x+5)+(x^2-8x+15)-(x^2-3x+2))/D = (x^2-11x+18)/D = ((x-9)(x-2))/((x-1)(x-2)(x-3)(x-5)) = (x-9)/((x-1)(x-3)(x-5))",
        "math": {
          "latex": "\\begin{aligned} &= \\dfrac{(x^2 - 6x + 5) + (x^2 - 8x + 15) - (x^2 - 3x + 2)}{(x - 1)(x - 2)(x - 3)(x - 5)} \\\\ &= \\dfrac{x^2 - 11x + 18}{(x - 1)(x - 2)(x - 3)(x - 5)} \\\\ &= \\dfrac{(x - 9)(x - 2)}{(x - 1)(x - 2)(x - 3)(x - 5)} = \\dfrac{x - 9}{(x - 1)(x - 3)(x - 5)} \\end{aligned}",
          "display": true,
          "fallback": "((x^2-6x+5)+(x^2-8x+15)-(x^2-3x+2))/D = (x^2-11x+18)/D = ((x-9)(x-2))/((x-1)(x-2)(x-3)(x-5)) = (x-9)/((x-1)(x-3)(x-5))"
        }
      },
      {
        "en": "Understand Deeply — Using the LCM of the factored denominators gives a degree-4 denominator instead of multiplying all three quadratics into degree 6, and reveals the final (x - 2) cancellation cleanly. The original denominators exclude 1, 2, 3 and 5. Cancelling the factor x − 2 keeps 2 excluded.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — காரணிப்படுத்திய பகுதிகளின் மீ.சி.ம-வைப் பயன்படுத்துவதால் படி 6-க்குப் பதிலாக படி 4 கொண்ட பகுதியே போதுமானதாகி, இறுதியில் (x - 2) காரணி எளிதாக நீங்குகிறது. மூலப் பகுதிகள் 1, 2, 3, 5 ஆகியவற்றை விலக்குகின்றன. x − 2 என்ற காரணியை நீக்கிய பிறகும் 2 விலக்கப்படும்.",
        "eq": "Simplified form = (x - 9) / ((x - 1)(x - 3)(x - 5))",
        "math": {
          "latex": "\\dfrac{x - 9}{(x - 1)(x - 3)(x - 5)}",
          "display": true,
          "fallback": "Simplified form = (x - 9) / ((x - 1)(x - 3)(x - 5))"
        }
      }
    ],
    "answer": "(x - 9)/((x - 1)(x - 3)(x - 5)) Conditions: x ≠ 1, 2, 3, 5.",
    "answerTa": "(x - 9)/((x - 1)(x - 3)(x - 5)) நிபந்தனைகள்: x ≠ 1, 2, 3, 5.",
    "answerMath": {
      "latex": "\\begin{aligned}&\\dfrac{x-9}{(x-1)(x-3)(x-5)}\\\\ &x\\notin\\{1,2,3,5\\}\\end{aligned}",
      "display": true,
      "fallback": "(x - 9)/((x - 1)(x - 3)(x - 5)) Conditions: x ≠ 1, 2, 3, 5."
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Three unlike quadratic denominators requiring LCM construction, careful sign expansion, and final factoring."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 102 / PDF p. 108, Tamil printed p. 104 / PDF p. 110.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-19",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.19",
      "ta": "எடுத்துக்காட்டு 3.19"
    },
    "title": {
      "en": "Square Root of Factored Algebraic Expressions",
      "ta": "காரணிப்படுத்தப்பட்ட இயற்கணிதக் கோவைகளின் வர்க்கமூலம்"
    },
    "q": {
      "en": "Find the square root of the following expressions: (i) 256(x - a)^8 (x - b)^4 (x - c)^16 (x - d)^20  (ii) (144 a^8 b^12 c^16)/(81 f^12 g^4 h^14).",
      "ta": "கீழ்க்காணும் கோவைகளின் வர்க்கமூலம் காண்க: (i) 256(x - a)^8 (x - b)^4 (x - c)^16 (x - d)^20  (ii) (144 a^8 b^12 c^16)/(81 f^12 g^4 h^14)."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Take the positive square root of the numerical coefficient (reducing fractions first if helpful), halve every even exponent, and wrap the algebraic part in absolute value bars.",
        "ta": "விரைவுத் தீர்வு: எண் கெழுவின் மிகை வர்க்கமூலத்தைக் கண்டு, ஒவ்வொரு இரட்டை அடுக்கையும் பாதியாக்கி, இயற்கணிதப் பகுதியை மட்டு (|...|) குறியீட்டுக்குள் எழுதுக.",
        "eq": "sqrt(k^2 * u^(2m)) = |k| * |u^m|",
        "math": {
          "latex": "\\sqrt{k^2\\, u^{2m}} = |k|\\,\\left|u^m\\right|",
          "display": true,
          "fallback": "sqrt(k^2 * u^(2m)) = |k| * |u^m|"
        }
      },
      {
        "en": "For (i), sqrt(256) = 16 and halving the exponents 8, 4, 16, 20 gives 4, 2, 8, 10.",
        "ta": "(i)-இல் sqrt(256) = 16; மேலும் 8, 4, 16, 20 ஆகிய அடுக்குகளைப் பாதியாக்க 4, 2, 8, 10 கிடைக்கும்.",
        "eq": "sqrt(256(x-a)^8(x-b)^4(x-c)^16(x-d)^20) = 16|(x-a)^4(x-b)^2(x-c)^8(x-d)^10|",
        "math": {
          "latex": "\\sqrt{256(x - a)^8(x - b)^4(x - c)^{16}(x - d)^{20}} = 16\\left|(x - a)^4(x - b)^2(x - c)^8(x - d)^{10}\\right|",
          "display": true,
          "fallback": "sqrt(256(x-a)^8(x-b)^4(x-c)^16(x-d)^20) = 16|(x-a)^4(x-b)^2(x-c)^8(x-d)^10|"
        }
      },
      {
        "en": "For (ii), sqrt(144/81) = 12/9 = 4/3, and halving all exponents in numerator and denominator gives (a^4 b^6 c^8)/(f^6 g^2 h^7).",
        "ta": "(ii)-இல் sqrt(144/81) = 12/9 = 4/3; தொகுதி மற்றும் பகுதியின் அனைத்து அடுக்குகளையும் பாதியாக்க (a^4 b^6 c^8)/(f^6 g^2 h^7) கிடைக்கும்.",
        "eq": "sqrt((144 a^8 b^12 c^16)/(81 f^12 g^4 h^14)) = (4/3)|(a^4 b^6 c^8)/(f^6 g^2 h^7)|",
        "math": {
          "latex": "\\sqrt{\\dfrac{144\\,a^8 b^{12} c^{16}}{81\\,f^{12} g^4 h^{14}}} = \\dfrac{12}{9}\\left|\\dfrac{a^4 b^6 c^8}{f^6 g^2 h^7}\\right| = \\dfrac{4}{3}\\left|\\dfrac{a^4 b^6 c^8}{f^6 g^2 h^7}\\right|",
          "display": true,
          "fallback": "sqrt((144 a^8 b^12 c^16)/(81 f^12 g^4 h^14)) = (4/3)|(a^4 b^6 c^8)/(f^6 g^2 h^7)|"
        }
      },
      {
        "en": "Understand Deeply — Because the principal square root is always non-negative while variables like h^7 can be negative, writing absolute value bars |...| ensures the answer is always non-negative. In part (ii), each of f, g and h must be nonzero for the original quotient to be defined.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — முதன்மை வர்க்கமூலம் எப்போதும் குறையற்றது; ஆனால் h^7 போன்ற உறுப்புகள் குறை மதிப்பு பெறக்கூடும் என்பதால் மட்டுக் குறியீடு |...| பயன்படுத்துவது அவசியம். (ii)-இல் மூலப் பின்னம் வரையறுக்கப்பட f, g, h ஆகிய ஒவ்வொன்றும் பூச்சியமற்றதாக இருக்க வேண்டும்.",
        "eq": "Principal square root is non-negative, hence |...| is required",
        "math": {
          "latex": "\\sqrt{u^2} = |u| \\ge 0",
          "display": true,
          "fallback": "Principal square root is non-negative, hence |...| is required"
        }
      }
    ],
    "answer": "(i) 16|(x - a)^4 (x - b)^2 (x - c)^8 (x - d)^10|  (ii) (4/3)|(a^4 b^6 c^8)/(f^6 g^2 h^7)| Conditions: (ii) f ≠ 0, g ≠ 0 and h ≠ 0.",
    "answerTa": "(i) 16|(x - a)^4 (x - b)^2 (x - c)^8 (x - d)^10|  (ii) (4/3)|(a^4 b^6 c^8)/(f^6 g^2 h^7)| நிபந்தனைகள்: (ii) f ≠ 0, g ≠ 0, h ≠ 0.",
    "answerMath": {
      "latex": "\\begin{aligned}\\text{(i)}\\quad &16|(x-a)^4(x-b)^2|\\\\ &\\qquad{}\\cdot|(x-c)^8(x-d)^{10}|\\\\ \\text{(ii)}\\quad &\\dfrac43\\left|\\dfrac{a^4b^6c^8}{f^6g^2h^7}\\right|\\\\ &f\\ne0,\\quad g\\ne0,\\quad h\\ne0\\end{aligned}",
      "display": true,
      "fallback": "(i) 16|(x - a)^4 (x - b)^2 (x - c)^8 (x - d)^10|  (ii) (4/3)|(a^4 b^6 c^8)/(f^6 g^2 h^7)| Conditions: (ii) f ≠ 0, g ≠ 0 and h ≠ 0."
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct halving of even powers and simplification of perfect-square coefficients."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 104 / PDF p. 110, Tamil printed p. 106 / PDF p. 112.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-20",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.20",
      "ta": "எடுத்துக்காட்டு 3.20"
    },
    "title": {
      "en": "Square Root of Polynomials by Factorization",
      "ta": "காரணிப்படுத்தல் முறையில் பல்லுறுப்புக்கோவைகளின் வர்க்கமூலம்"
    },
    "q": {
      "en": "Find the square root of the following expressions: (i) 16x^2 + 9y^2 - 24xy + 24x - 18y + 9  (ii) (6x^2 + x - 1)(3x^2 + 2x - 1)(2x^2 + 3x + 1)  (iii) [√15 x^2 + (√3 + √10)x + √2][√5 x^2 + (2√5 + 1)x + 2][√3 x^2 + (√2 + 2√3)x + 2√2].",
      "ta": "கீழ்க்காணும் கோவைகளின் வர்க்கமூலம் காண்க: (i) 16x^2 + 9y^2 - 24xy + 24x - 18y + 9  (ii) (6x^2 + x - 1)(3x^2 + 2x - 1)(2x^2 + 3x + 1)  (iii) [√15 x^2 + (√3 + √10)x + √2][√5 x^2 + (2√5 + 1)x + 2][√3 x^2 + (√2 + 2√3)x + 2√2]."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Rewrite (i) using the three-term square identity (a + b + c)^2, and factor every quadratic factor in (ii) and (iii) into linear factors so identical factors pair up into perfect squares.",
        "ta": "விரைவுத் தீர்வு: (i)-ஐ (a + b + c)^2 முற்றொருமை வடிவில் எழுதுக; (ii) மற்றும் (iii)-இல் உள்ள ஒவ்வொரு இருபடிக் கோவையையும் நேரிய காரணிகளாகப் பிரித்து இரட்டைக் காரணிகளாக்கி வர்க்கமூலம் காண்க.",
        "eq": "(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca; sqrt(P^2) = |P|",
        "math": {
          "latex": "(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca,\\qquad \\sqrt{P^2} = |P|",
          "display": true,
          "fallback": "(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca; sqrt(P^2) = |P|"
        }
      },
      {
        "en": "For (i), match the cross-terms -24xy, -18y, and +24x to set a = 4x, b = -3y, c = 3, giving (4x - 3y + 3)^2.",
        "ta": "(i)-இல் -24xy, -18y மற்றும் +24x ஆகிய குறுக்கு உறுப்புகளைப் பொருத்தி a = 4x, b = -3y, c = 3 என எடுக்க (4x - 3y + 3)^2 கிடைக்கும்.",
        "eq": "sqrt(16x^2 + 9y^2 - 24xy + 24x - 18y + 9) = sqrt((4x - 3y + 3)^2) = |4x - 3y + 3|",
        "math": {
          "latex": "\\begin{aligned} \\sqrt{16x^2 + 9y^2 - 24xy + 24x - 18y + 9} &= \\sqrt{(4x)^2 + (-3y)^2 + 3^2 + 2(4x)(-3y) + 2(-3y)(3) + 2(4x)(3)} \\\\ &= \\sqrt{(4x - 3y + 3)^2} = |4x - 3y + 3| \\end{aligned}",
          "display": true,
          "fallback": "sqrt(16x^2 + 9y^2 - 24xy + 24x - 18y + 9) = sqrt((4x - 3y + 3)^2) = |4x - 3y + 3|"
        }
      },
      {
        "en": "For (ii), factor each quadratic: 6x^2 + x - 1 = (3x - 1)(2x + 1), 3x^2 + 2x - 1 = (3x - 1)(x + 1), and 2x^2 + 3x + 1 = (2x + 1)(x + 1). Each linear factor appears twice.",
        "ta": "(ii)-இல் ஒவ்வொரு இருபடிக் கோவையையும் காரணிப்படுத்த ஒவ்வொரு நேரிய காரணியும் இருமுறை தோன்றுகிறது.",
        "eq": "sqrt((3x-1)(2x+1)(3x-1)(x+1)(2x+1)(x+1)) = |(3x - 1)(2x + 1)(x + 1)|",
        "math": {
          "latex": "\\begin{aligned} &\\sqrt{(6x^2 + x - 1)(3x^2 + 2x - 1)(2x^2 + 3x + 1)} \\\\ &= \\sqrt{(3x - 1)^2(2x + 1)^2(x + 1)^2} = \\left|(3x - 1)(2x + 1)(x + 1)\\right| \\end{aligned}",
          "display": true,
          "fallback": "sqrt((3x-1)(2x+1)(3x-1)(x+1)(2x+1)(x+1)) = |(3x - 1)(2x + 1)(x + 1)|"
        }
      },
      {
        "en": "For (iii), expand each middle term and factor by grouping: the three quadratics factor into (√5 x + 1)(√3 x + √2), (√5 x + 1)(x + 2), and (x + 2)(√3 x + √2), so each linear factor again appears twice.",
        "ta": "(iii)-இல் நடு உறுப்பைப் பிரித்துத் தொகுத்துக் காரணிப்படுத்த, மூன்று கோவைகளும் (√5 x + 1)(√3 x + √2), (√5 x + 1)(x + 2), (x + 2)(√3 x + √2) எனக் காரணிகளாகின்றன.",
        "eq": "sqrt((√5 x+1)^2 (√3 x+√2)^2 (x+2)^2) = |(√5 x + 1)(√3 x + √2)(x + 2)|",
        "math": {
          "latex": "\\begin{aligned} \\sqrt{15}\\,x^2 + (\\sqrt{3}+\\sqrt{10})x + \\sqrt{2} &= (\\sqrt{5}\\,x + 1)(\\sqrt{3}\\,x + \\sqrt{2}) \\\\ \\sqrt{5}\\,x^2 + (2\\sqrt{5}+1)x + 2 &= (\\sqrt{5}\\,x + 1)(x + 2) \\\\ \\sqrt{3}\\,x^2 + (\\sqrt{2}+2\\sqrt{3})x + 2\\sqrt{2} &= (x + 2)(\\sqrt{3}\\,x + \\sqrt{2}) \\\\ \\implies \\text{Square root} &= \\left|(\\sqrt{5}\\,x + 1)(\\sqrt{3}\\,x + \\sqrt{2})(x + 2)\\right| \\end{aligned}",
          "display": true,
          "fallback": "sqrt((√5 x+1)^2 (√3 x+√2)^2 (x+2)^2) = |(√5 x + 1)(√3 x + √2)(x + 2)|"
        }
      },
      {
        "en": "Understand Deeply — In (i), only the terms containing y are negative (-24xy and -18y), which immediately tells you that 3y carries the minus sign while 4x and 3 share the same sign.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (i)-இல் y இடம்பெறும் உறுப்புகள் மட்டுமே (-24xy, -18y) குறைக் குறி கொண்டிருப்பதால், 3y மட்டுமே குறைக் குறியும் 4x, 3 இரண்டும் ஒரே குறியும் கொண்டிருக்கும் என உடனே அறியலாம்.",
        "eq": "Sign check: (4x)(-3y) < 0, (-3y)(3) < 0, (4x)(3) > 0",
        "math": {
          "latex": "(4x)(-3y) < 0,\\quad (-3y)(3) < 0,\\quad (4x)(3) > 0",
          "display": true,
          "fallback": "Sign check: (4x)(-3y) < 0, (-3y)(3) < 0, (4x)(3) > 0"
        }
      }
    ],
    "answer": "(i) |4x - 3y + 3|  (ii) |(3x - 1)(2x + 1)(x + 1)|  (iii) |(√5 x + 1)(√3 x + √2)(x + 2)|",
    "answerTa": "(i) |4x - 3y + 3|  (ii) |(3x - 1)(2x + 1)(x + 1)|  (iii) |(√5 x + 1)(√3 x + √2)(x + 2)|",
    "answerMath": {
      "latex": "\\begin{aligned} \\text{(i)}\\;& |4x - 3y + 3| \\qquad \\text{(ii)}\\; |(3x - 1)(2x + 1)(x + 1)| \\\\ \\text{(iii)}\\;& \\left|(\\sqrt{5}\\,x + 1)(\\sqrt{3}\\,x + \\sqrt{2})(x + 2)\\right| \\end{aligned}",
      "display": true,
      "fallback": "(i) |4x - 3y + 3|  (ii) |(3x - 1)(2x + 1)(x + 1)|  (iii) |(√5 x + 1)(√3 x + √2)(x + 2)|"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Combines trinomial square recognition with quadratic factoring involving irrational radical coefficients."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 104 / PDF p. 110, Tamil printed p. 106 / PDF p. 112.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-21",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.21",
      "ta": "எடுத்துக்காட்டு 3.21"
    },
    "title": {
      "en": "Square Root of a Quartic Polynomial by Division Method",
      "ta": "வகுத்தல் முறையில் நான்காம் படி பல்லுறுப்புக்கோவையின் வர்க்கமூலம்"
    },
    "q": {
      "en": "Find the square root of 64x^4 - 16x^3 + 17x^2 - 2x + 1.",
      "ta": "64x^4 - 16x^3 + 17x^2 - 2x + 1 என்பதின் வர்க்கமூலம் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Verify the polynomial is in descending powers of x, then apply the long-division square-root algorithm term by term starting from sqrt(64x^4) = 8x^2.",
        "ta": "விரைவுத் தீர்வு: கோவை x-இன் இறங்கு வரிசையில் உள்ளதை உறுதி செய்து, sqrt(64x^4) = 8x^2 என்பதிலிருந்து தொடங்கி வகுத்தல் முறையில் வர்க்கமூலம் காண்க.",
        "eq": "P(x) = 64x^4 - 16x^3 + 17x^2 - 2x + 1; first root term = 8x^2",
        "math": {
          "latex": "P(x) = 64x^4 - 16x^3 + 17x^2 - 2x + 1,\\qquad \\sqrt{64x^4} = 8x^2",
          "display": true,
          "fallback": "P(x) = 64x^4 - 16x^3 + 17x^2 - 2x + 1; first root term = 8x^2"
        }
      },
      {
        "en": "Subtract (8x^2)^2 = 64x^4 to leave -16x^3 + 17x^2. Double 8x^2 to get 16x^2, divide -16x^3 by 16x^2 to obtain the second term -x, and subtract (-x)(16x^2 - x) = -16x^3 + x^2.",
        "ta": "(8x^2)^2 = 64x^4-ஐக் கழிக்க -16x^3 + 17x^2 கிடைக்கும். 8x^2-ஐ இரட்டித்து 16x^2 எனக் கொண்டு -16x^3 / 16x^2 = -x என்பதை இரண்டாம் உறுப்பாகப் பெற்று (-x)(16x^2 - x)-ஐக் கழிக்கவும்.",
        "eq": "Remainder 1: (-16x^3 + 17x^2) - (-16x^3 + x^2) = 16x^2",
        "math": {
          "latex": "\\begin{aligned} (-16x^3 + 17x^2) - (-x)(16x^2 - x) &= (-16x^3 + 17x^2) - (-16x^3 + x^2) \\\\ &= 16x^2 \\end{aligned}",
          "display": true,
          "fallback": "Remainder 1: (-16x^3 + 17x^2) - (-16x^3 + x^2) = 16x^2"
        }
      },
      {
        "en": "Bring down -2x + 1 to form 16x^2 - 2x + 1. Double (8x^2 - x) to get 16x^2 - 2x, divide 16x^2 by 16x^2 to get the third term +1, and subtract 1(16x^2 - 2x + 1) to reach remainder 0.",
        "ta": "-2x + 1-ஐக் கீழே இறக்கி 16x^2 - 2x + 1 பெறவும். (8x^2 - x)-ஐ இரட்டித்து 16x^2 - 2x எனக் கொண்டு மூன்றாம் உறுப்பு +1-ஐப் பெற்று 1(16x^2 - 2x + 1)-ஐக் கழிக்க மீதி 0 கிடைக்கும்.",
        "eq": "(16x^2 - 2x + 1) - 1(16x^2 - 2x + 1) = 0 => sqrt(P(x)) = |8x^2 - x + 1|",
        "math": {
          "latex": "\\begin{aligned} (16x^2 - 2x + 1) - 1\\cdot(16x^2 - 2x + 1) &= 0 \\\\ \\implies \\sqrt{64x^4 - 16x^3 + 17x^2 - 2x + 1} &= \\left|8x^2 - x + 1\\right| \\end{aligned}",
          "display": true,
          "fallback": "(16x^2 - 2x + 1) - 1(16x^2 - 2x + 1) = 0 => sqrt(P(x)) = |8x^2 - x + 1|"
        }
      },
      {
        "en": "Understand Deeply — Every step of polynomial square-root division mirrors the identity (A + B)^2 = A^2 + (2A + B)B, which is why we double the current partial root A to form the trial divisor 2A.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வர்க்கமூல வகுத்தல் முறையின் ஒவ்வொரு படியும் (A + B)^2 = A^2 + (2A + B)B என்ற முற்றொருமையின் அடிப்படையில் செயல்படுவதால், தற்போதைய ஈவு A-ஐ இரட்டித்து 2A என வகுத்தியாக எடுக்கிறோம்.",
        "eq": "Check: (8x^2 - x + 1)^2 = 64x^4 - 16x^3 + 17x^2 - 2x + 1",
        "math": {
          "latex": "(8x^2 - x + 1)^2 = 64x^4 - 16x^3 + 17x^2 - 2x + 1",
          "display": true,
          "fallback": "Check: (8x^2 - x + 1)^2 = 64x^4 - 16x^3 + 17x^2 - 2x + 1"
        }
      }
    ],
    "answer": "|8x^2 - x + 1|",
    "answerTa": "|8x^2 - x + 1|",
    "answerMath": {
      "latex": "\\left|8x^2 - x + 1\\right|",
      "display": true,
      "fallback": "|8x^2 - x + 1|"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Standard three-term polynomial square-root division algorithm."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 105 / PDF p. 111, Tamil printed p. 107 / PDF p. 113.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-22",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.22",
      "ta": "எடுத்துக்காட்டு 3.22"
    },
    "title": {
      "en": "Finding Unknown Coefficients in a Perfect-Square Polynomial",
      "ta": "முழுவர்க்கப் பல்லுறுப்புக்கோவையில் தெரியாத கெழுக்களைக் காணுதல்"
    },
    "q": {
      "en": "If 9x^4 + 12x^3 + 28x^2 + ax + b is a perfect square, find the values of a and b.",
      "ta": "9x^4 + 12x^3 + 28x^2 + ax + b ஆனது ஒரு முழுவர்க்கம் எனில், a, b ஆகியவற்றின் மதிப்புகளைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply the polynomial square-root division method to 9x^4 + 12x^3 + 28x^2 + ax + b and equate the final remainder (a - 16)x + (b - 16) identically to zero.",
        "ta": "விரைவுத் தீர்வு: 9x^4 + 12x^3 + 28x^2 + ax + b-க்கு வகுத்தல் முறையில் வர்க்கமூலம் காணும் செயல்முறையைப் பயன்படுத்தி, இறுதி மீதி (a - 16)x + (b - 16)-ஐப் பூச்சியத்திற்குச் சமப்படுத்தி a, b மதிப்புகளைக் காண்க.",
        "eq": "First term = sqrt(9x^4) = 3x^2; subtract 9x^4 => 12x^3 + 28x^2",
        "math": {
          "latex": "\\sqrt{9x^4} = 3x^2,\\qquad (9x^4 + 12x^3 + 28x^2) - (3x^2)^2 = 12x^3 + 28x^2",
          "display": true,
          "fallback": "First term = sqrt(9x^4) = 3x^2; subtract 9x^4 => 12x^3 + 28x^2"
        }
      },
      {
        "en": "Double 3x^2 to get 6x^2, divide 12x^3 by 6x^2 to get +2x, and subtract 2x(6x^2 + 2x) = 12x^3 + 4x^2, leaving 24x^2 + ax + b.",
        "ta": "3x^2-ஐ இரட்டித்து 6x^2 எனக் கொண்டு 12x^3 / 6x^2 = +2x பெற்று, 2x(6x^2 + 2x) = 12x^3 + 4x^2-ஐக் கழிக்க 24x^2 + ax + b கிடைக்கும்.",
        "eq": "(12x^3 + 28x^2) - (12x^3 + 4x^2) = 24x^2; bring down + ax + b => 24x^2 + ax + b",
        "math": {
          "latex": "(12x^3 + 28x^2) - 2x(6x^2 + 2x) = 24x^2 \\implies \\text{next dividend: } 24x^2 + ax + b",
          "display": true,
          "fallback": "(12x^3 + 28x^2) - (12x^3 + 4x^2) = 24x^2; bring down + ax + b => 24x^2 + ax + b"
        }
      },
      {
        "en": "Double (3x^2 + 2x) to get 6x^2 + 4x, divide 24x^2 by 6x^2 to get +4, and subtract 4(6x^2 + 4x + 4) = 24x^2 + 16x + 16. Set the remainder to zero.",
        "ta": "(3x^2 + 2x)-ஐ இரட்டித்து 6x^2 + 4x எனக் கொண்டு 24x^2 / 6x^2 = +4 பெற்று, 4(6x^2 + 4x + 4) = 24x^2 + 16x + 16-ஐக் கழித்து மீதியை பூச்சியமாக்குக.",
        "eq": "Remainder = (a - 16)x + (b - 16) = 0 => a - 16 = 0 and b - 16 = 0 => a = 16, b = 16",
        "math": {
          "latex": "\\begin{aligned} (24x^2 + ax + b) - 4(6x^2 + 4x + 4) &= (a - 16)x + (b - 16) \\\\ \\text{Perfect square} \\implies a - 16 = 0,\\; b - 16 = 0 &\\implies a = 16,\\quad b = 16 \\end{aligned}",
          "display": true,
          "fallback": "Remainder = (a - 16)x + (b - 16) = 0 => a - 16 = 0 and b - 16 = 0 => a = 16, b = 16"
        }
      },
      {
        "en": "Understand Deeply — Because a and b sit on the lowest-degree terms (x and constant), keeping the polynomial in descending powers pushes both unknowns to the very last subtraction, making them trivial to read off.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — a, b ஆகியவை குறைந்த அடுக்கு உறுப்புகளில் உள்ளதால் இறங்கு வரிசையில் வகுத்தால் அவை கடைசிப் படியில் மட்டுமே தோன்றி எளிதாகத் தீர்வு தரும்.",
        "eq": "Check: (3x^2 + 2x + 4)^2 = 9x^4 + 12x^3 + 28x^2 + 16x + 16",
        "math": {
          "latex": "(3x^2 + 2x + 4)^2 = 9x^4 + 12x^3 + 28x^2 + 16x + 16",
          "display": true,
          "fallback": "Check: (3x^2 + 2x + 4)^2 = 9x^4 + 12x^3 + 28x^2 + 16x + 16"
        }
      }
    ],
    "answer": "a = 16, b = 16",
    "answerTa": "a = 16, b = 16",
    "answerMath": {
      "latex": "a = 16,\\quad b = 16",
      "display": true,
      "fallback": "a = 16, b = 16"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Applies square-root division with unknown linear and constant coefficients."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 105 / PDF p. 111, Tamil printed p. 108 / PDF p. 114.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-23",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.23",
      "ta": "எடுத்துக்காட்டு 3.23"
    },
    "title": {
      "en": "Finding Zeroes of a Quadratic Expression",
      "ta": "இருபடிக் கோவையின் பூச்சியங்களைக் காணுதல்"
    },
    "q": {
      "en": "Find the zeroes of the quadratic expression x^2 + 8x + 12.",
      "ta": "x^2 + 8x + 12 என்ற இருபடிக் கோவையின் பூச்சியங்களைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Factor x^2 + 8x + 12 by finding two integers whose product is 12 and sum is 8, then identify the values of x that make each factor zero.",
        "ta": "விரைவுத் தீர்வு: பெருக்கற்பலன் 12-ம் கூடுதல் 8-ம் தரும் இரு எண்களைக் கொண்டு x^2 + 8x + 12-ஐக் காரணிப்படுத்தி, ஒவ்வொரு காரணியையும் பூச்சியமாக்கும் x மதிப்புகளைக் காண்க.",
        "eq": "Let p(x) = x^2 + 8x + 12 = (x + 2)(x + 6)",
        "math": {
          "latex": "p(x) = x^2 + 8x + 12 = (x + 2)(x + 6)",
          "display": true,
          "fallback": "Let p(x) = x^2 + 8x + 12 = (x + 2)(x + 6)"
        }
      },
      {
        "en": "Set p(x) = 0 and verify by direct substitution that x = -2 and x = -6 make p(x) equal to 0.",
        "ta": "p(x) = 0 என எடுத்து x = -2 மற்றும் x = -6 ஆகியவை p(x)-ஐ பூச்சியமாக்குகின்றன என்பதைப் பிரதியிட்டுச் சரிபார்க்கவும்.",
        "eq": "p(-2) = (-2)^2 + 8(-2) + 12 = 4 - 16 + 12 = 0; p(-6) = (-6)^2 + 8(-6) + 12 = 36 - 48 + 12 = 0",
        "math": {
          "latex": "\\begin{aligned} p(-2) &= (-2)^2 + 8(-2) + 12 = 4 - 16 + 12 = 0 \\\\ p(-6) &= (-6)^2 + 8(-6) + 12 = 36 - 48 + 12 = 0 \\end{aligned}",
          "display": true,
          "fallback": "p(-2) = (-2)^2 + 8(-2) + 12 = 4 - 16 + 12 = 0; p(-6) = (-6)^2 + 8(-6) + 12 = 36 - 48 + 12 = 0"
        }
      },
      {
        "en": "Understand Deeply — A zero of a polynomial p(x) is an x-intercept of the graph y = p(x). Notice the sign flip: the factor (x + 2) gives the zero x = -2, and (x + 6) gives x = -6.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — p(x) என்ற பல்லுறுப்புக்கோவையின் பூச்சியங்கள் y = p(x) வரைபடத்தின் x-வெட்டுத்துண்டுகள் ஆகும். (x + 2) காரணி x = -2 என்ற பூச்சியத்தையும், (x + 6) காரணி x = -6 என்ற பூச்சியத்தையும் தரும்.",
        "eq": "Zeroes of x^2 + 8x + 12 are -2 and -6",
        "math": {
          "latex": "x = -2,\\quad x = -6",
          "display": true,
          "fallback": "Zeroes of x^2 + 8x + 12 are -2 and -6"
        }
      }
    ],
    "answer": "-2 and -6",
    "answerTa": "-2 மற்றும் -6",
    "answerMath": {
      "latex": "-2,\\; -6",
      "display": true,
      "fallback": "-2 and -6"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Elementary monic quadratic factorization with positive coefficients."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 108 / PDF p. 114, Tamil printed p. 110 / PDF p. 116.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-24",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.24",
      "ta": "எடுத்துக்காட்டு 3.24"
    },
    "title": {
      "en": "Forming Quadratic Equations from Sum and Product of Roots",
      "ta": "மூலங்களின் கூடுதல் மற்றும் பெருக்கற்பலனிலிருந்து இருபடிச் சமன்பாடு அமைத்தல்"
    },
    "q": {
      "en": "Write down the quadratic equation in general form for which sum and product of the roots are given below: (i) 9, 14  (ii) -7/2, 5/2  (iii) -3/5, -1/2.",
      "ta": "மூலங்களின் கூடுதல் மற்றும் பெருக்கல் கீழ்க்காணுமாறு கொடுக்கப்பட்டுள்ளன எனில், அவற்றுக்குத் தகுந்த இருபடிச் சமன்பாடுகளைக் கண்டறிக: (i) 9, 14  (ii) -7/2, 5/2  (iii) -3/5, -1/2."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Substitute the given sum S and product P into the standard template x^2 - Sx + P = 0, then clear any denominators to write each equation with integer coefficients.",
        "ta": "விரைவுத் தீர்வு: கொடுக்கப்பட்ட கூடுதல் S மற்றும் பெருக்கற்பலன் P ஆகியவற்றை x^2 - Sx + P = 0 என்ற வடிவில் பிரதியிட்டு, பின்னங்களை நீக்கி முழு எண் கெழுக்களில் எழுதுக.",
        "eq": "x^2 - (sum of roots)x + (product of roots) = 0",
        "math": {
          "latex": "x^2 - (\\text{sum of roots})x + (\\text{product of roots}) = 0",
          "display": true,
          "fallback": "x^2 - (sum of roots)x + (product of roots) = 0"
        }
      },
      {
        "en": "Apply the formula to (i) and (ii), multiplying (ii) by 2 to clear denominators.",
        "ta": "(i) மற்றும் (ii)-இல் சூத்திரத்தைப் பயன்படுத்தி, (ii)-ஐ 2-ஆல் பெருக்கிப் பகுதிகளை நீக்கவும்.",
        "eq": "(i) x^2 - 9x + 14 = 0; (ii) x^2 - (-7/2)x + 5/2 = 0 => 2x^2 + 7x + 5 = 0",
        "math": {
          "latex": "\\begin{aligned} \\text{(i)}\\;& x^2 - 9x + 14 = 0 \\\\ \\text{(ii)}\\;& x^2 - \\left(-\\dfrac{7}{2}\\right)x + \\dfrac{5}{2} = 0 \\implies 2x^2 + 7x + 5 = 0 \\end{aligned}",
          "display": true,
          "fallback": "(i) x^2 - 9x + 14 = 0; (ii) x^2 - (-7/2)x + 5/2 = 0 => 2x^2 + 7x + 5 = 0"
        }
      },
      {
        "en": "Apply the formula to (iii) and multiply through by LCM(5, 2) = 10 to clear fractions.",
        "ta": "(iii)-இல் சூத்திரத்தைப் பயன்படுத்தி, மீ.சி.ம(5, 2) = 10-ஆல் பெருக்கிப் பின்னங்களை நீக்கவும்.",
        "eq": "(iii) x^2 - (-3/5)x + (-1/2) = 0 => x^2 + (3/5)x - 1/2 = 0 => 10x^2 + 6x - 5 = 0",
        "math": {
          "latex": "\\text{(iii)}\\; x^2 - \\left(-\\dfrac{3}{5}\\right)x + \\left(-\\dfrac{1}{2}\\right) = 0 \\implies \\dfrac{10x^2 + 6x - 5}{10} = 0 \\implies 10x^2 + 6x - 5 = 0",
          "display": true,
          "fallback": "(iii) x^2 - (-3/5)x + (-1/2) = 0 => x^2 + (3/5)x - 1/2 = 0 => 10x^2 + 6x - 5 = 0"
        }
      },
      {
        "en": "Understand Deeply — Notice the minus sign in front of the sum term in x^2 - Sx + P = 0: when the sum of roots is negative (as in (ii) and (iii)), -(-S)x becomes positive!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — x^2 - Sx + P = 0 வடிவில் கூடுதலுக்கு முன் கழித்தல் குறி உள்ளதால், மூலங்களின் கூடுதல் குறை எண்ணாக இருக்கும்போது (பகுதி (ii), (iii)) நடு உறுப்பு மிகைக் குறி பெறும்.",
        "eq": "Negative sum => positive middle term in ax^2 + bx + c = 0 (for a > 0)",
        "math": {
          "latex": "S < 0 \\implies -Sx > 0",
          "display": true,
          "fallback": "Negative sum => positive middle term in ax^2 + bx + c = 0 (for a > 0)"
        }
      }
    ],
    "answer": "(i) x^2 - 9x + 14 = 0  (ii) 2x^2 + 7x + 5 = 0  (iii) 10x^2 + 6x - 5 = 0",
    "answerTa": "(i) x^2 - 9x + 14 = 0  (ii) 2x^2 + 7x + 5 = 0  (iii) 10x^2 + 6x - 5 = 0",
    "answerMath": {
      "latex": "\\begin{aligned} \\text{(i)}\\;& x^2 - 9x + 14 = 0 \\qquad \\text{(ii)}\\; 2x^2 + 7x + 5 = 0 \\\\ \\text{(iii)}\\;& 10x^2 + 6x - 5 = 0 \\end{aligned}",
      "display": true,
      "fallback": "(i) x^2 - 9x + 14 = 0  (ii) 2x^2 + 7x + 5 = 0  (iii) 10x^2 + 6x - 5 = 0"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct application of Vieta's quadratic template with fraction clearing."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 108 / PDF p. 114, Tamil printed p. 110 / PDF p. 116.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-25",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.25",
      "ta": "எடுத்துக்காட்டு 3.25"
    },
    "title": {
      "en": "Sum and Product of Roots of Quadratic Equations",
      "ta": "இருபடிச் சமன்பாடுகளின் மூலங்களின் கூடுதல் மற்றும் பெருக்கற்பலன்"
    },
    "q": {
      "en": "Find the sum and product of the roots for each of the following quadratic equations: (i) x^2 + 8x - 65 = 0  (ii) 2x^2 + 5x + 7 = 0  (iii) kx^2 - k^2 x - 2k^3 = 0.",
      "ta": "கீழேக் கொடுக்கப்பட்டுள்ள இருபடிச் சமன்பாடுகளின் மூலங்களின் கூடுதல் மற்றும் பெருக்கற்பலன் ஆகியவற்றைக் காண்க: (i) x^2 + 8x - 65 = 0  (ii) 2x^2 + 5x + 7 = 0  (iii) kx^2 - k^2 x - 2k^3 = 0."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compare each equation with ax^2 + bx + c = 0 to read off a, b, c, then apply Vieta's relations α + β = -b/a and αβ = c/a.",
        "ta": "விரைவுத் தீர்வு: ஒவ்வொரு சமன்பாட்டையும் ax^2 + bx + c = 0 உடன் ஒப்பிட்டு a, b, c மதிப்புகளை எடுத்து, α + β = -b/a மற்றும் αβ = c/a சூத்திரங்களைப் பயன்படுத்துக.",
        "eq": "For ax^2 + bx + c = 0 (a != 0): α + β = -b/a, αβ = c/a",
        "math": {
          "latex": "\\alpha + \\beta = -\\dfrac{b}{a},\\qquad \\alpha\\beta = \\dfrac{c}{a}",
          "display": true,
          "fallback": "For ax^2 + bx + c = 0 (a != 0): α + β = -b/a, αβ = c/a"
        }
      },
      {
        "en": "Compute sum and product of roots for parts (i) and (ii).",
        "ta": "பகுதிகள் (i) மற்றும் (ii)-க்கான மூலங்களின் கூடுதல் மற்றும் பெருக்கற்பலனைக் கணக்கிடுக.",
        "eq": "(i) a=1, b=8, c=-65 => α+β = -8, αβ = -65; (ii) a=2, b=5, c=7 => α+β = -5/2, αβ = 7/2",
        "math": {
          "latex": "\\begin{aligned} \\text{(i)}\\;& a = 1,\\; b = 8,\\; c = -65 \\implies \\alpha + \\beta = -8,\\quad \\alpha\\beta = -65 \\\\ \\text{(ii)}\\;& a = 2,\\; b = 5,\\; c = 7 \\implies \\alpha + \\beta = -\\dfrac{5}{2},\\quad \\alpha\\beta = \\dfrac{7}{2} \\end{aligned}",
          "display": true,
          "fallback": "(i) a=1, b=8, c=-65 => α+β = -8, αβ = -65; (ii) a=2, b=5, c=7 => α+β = -5/2, αβ = 7/2"
        }
      },
      {
        "en": "For (iii), identify a = k (k ≠ 0), b = -k^2, c = -2k^3 and cancel the common factor k.",
        "ta": "(iii)-இல் a = k (k ≠ 0), b = -k^2, c = -2k^3 என எடுத்து பொதுக் காரணி k-ஐ நீக்கவும்.",
        "eq": "(iii) α+β = -(-k^2)/k = k; αβ = (-2k^3)/k = -2k^2",
        "math": {
          "latex": "\\text{(iii)}\\; a = k,\\; b = -k^2,\\; c = -2k^3 \\implies \\alpha + \\beta = -\\dfrac{-k^2}{k} = k,\\quad \\alpha\\beta = \\dfrac{-2k^3}{k} = -2k^2",
          "display": true,
          "fallback": "(iii) α+β = -(-k^2)/k = k; αβ = (-2k^3)/k = -2k^2"
        }
      },
      {
        "en": "Understand Deeply — Vieta's formulas give the exact sum and product of roots even when the roots are complex (as in (ii), where b^2 - 4ac = 25 - 56 < 0) without ever solving for α and β individually.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மூலங்களைத் தனித்தனியே காணாமலேயே (பகுதி (ii) போல் மெய் மூலங்கள் இல்லாதபோதும் கூட) α + β = -b/a, αβ = c/a ஆகியவை மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் துல்லியமாகத் தருகின்றன.",
        "eq": "Vieta's formulas hold for all real or complex roots whenever a != 0",
        "math": {
          "latex": "\\text{In (ii): } \\Delta = 5^2 - 4(2)(7) = -31 < 0,\\text{ yet } \\alpha+\\beta = -\\dfrac{5}{2},\\; \\alpha\\beta = \\dfrac{7}{2}",
          "display": true,
          "fallback": "Vieta's formulas hold for all real or complex roots whenever a != 0"
        }
      }
    ],
    "answer": "(i) α + β = -8, αβ = -65  (ii) α + β = -5/2, αβ = 7/2  (iii) α + β = k, αβ = -2k^2",
    "answerTa": "(i) α + β = -8, αβ = -65  (ii) α + β = -5/2, αβ = 7/2  (iii) α + β = k, αβ = -2k^2",
    "answerMath": {
      "latex": "\\begin{aligned} \\text{(i)}\\;& \\alpha+\\beta = -8,\\; \\alpha\\beta = -65 \\qquad \\text{(ii)}\\; \\alpha+\\beta = -\\dfrac{5}{2},\\; \\alpha\\beta = \\dfrac{7}{2} \\\\ \\text{(iii)}\\;& \\alpha+\\beta = k,\\; \\alpha\\beta = -2k^2 \\end{aligned}",
      "display": true,
      "fallback": "(i) α + β = -8, αβ = -65  (ii) α + β = -5/2, αβ = 7/2  (iii) α + β = k, αβ = -2k^2"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct coefficient extraction and substitution into Vieta's sum/product formulas."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 108 / PDF p. 114, Tamil printed p. 111 / PDF p. 117.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-26",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.26",
      "ta": "எடுத்துக்காட்டு 3.26"
    },
    "title": {
      "en": "Solving a Quadratic with Radical Middle Term by Factorization",
      "ta": "வர்க்கமூல நடு உறுப்பு கொண்ட இருபடிச் சமன்பாட்டைக் காரணிப்படுத்தித் தீர்த்தல்"
    },
    "q": {
      "en": "Solve 2x^2 - 2√6 x + 3 = 0.",
      "ta": "தீர்க்க: 2x^2 - 2√6 x + 3 = 0."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Split the middle term -2√6 x into -√6 x - √6 x so their product equals 2 × 3 = 6, factor by grouping using 2 = (√2)^2 and 3 = (√3)^2, and solve the repeated linear factor.",
        "ta": "விரைவுத் தீர்வு: நடு உறுப்பு -2√6 x-ஐ -√6 x - √6 x எனப் பிரித்து (பெருக்கற்பலன் 2 × 3 = 6), 2 = (√2)^2, 3 = (√3)^2 எனக் கொண்டு காரணிப்படுத்தித் தீர்க்கவும்.",
        "eq": "2x^2 - 2√6 x + 3 = 2x^2 - √6 x - √6 x + 3",
        "math": {
          "latex": "2x^2 - 2\\sqrt{6}\\,x + 3 = 2x^2 - \\sqrt{6}\\,x - \\sqrt{6}\\,x + 3",
          "display": true,
          "fallback": "2x^2 - 2√6 x + 3 = 2x^2 - √6 x - √6 x + 3"
        }
      },
      {
        "en": "Factor √2 x from the first pair and -√3 from the second pair to obtain a perfect square.",
        "ta": "முதல் இரு உறுப்புகளிலிருந்து √2 x-ஐயும், அடுத்த இரு உறுப்புகளிலிருந்து -√3-ஐயும் பொதுவாக எடுத்து முழு வர்க்க வடிவைப் பெறுக.",
        "eq": "√2 x(√2 x - √3) - √3(√2 x - √3) = (√2 x - √3)(√2 x - √3) = (√2 x - √3)^2",
        "math": {
          "latex": "\\begin{aligned} &= \\sqrt{2}\\,x(\\sqrt{2}\\,x - \\sqrt{3}) - \\sqrt{3}(\\sqrt{2}\\,x - \\sqrt{3}) \\\\ &= (\\sqrt{2}\\,x - \\sqrt{3})^2 \\end{aligned}",
          "display": true,
          "fallback": "√2 x(√2 x - √3) - √3(√2 x - √3) = (√2 x - √3)(√2 x - √3) = (√2 x - √3)^2"
        }
      },
      {
        "en": "Equate the repeated factor to zero and solve for x.",
        "ta": "சம காரணியை பூச்சியத்திற்குச் சமப்படுத்தி x-இன் மதிப்பைக் காண்க.",
        "eq": "(√2 x - √3)^2 = 0 => √2 x - √3 = 0 => x = √3/√2",
        "math": {
          "latex": "(\\sqrt{2}\\,x - \\sqrt{3})^2 = 0 \\implies \\sqrt{2}\\,x = \\sqrt{3} \\implies x = \\dfrac{\\sqrt{3}}{\\sqrt{2}}",
          "display": true,
          "fallback": "(√2 x - √3)^2 = 0 => √2 x - √3 = 0 => x = √3/√2"
        }
      },
      {
        "en": "Understand Deeply — Because the discriminant is (-2√6)^2 - 4(2)(3) = 24 - 24 = 0, the quadratic has a real and equal (repeated) root x = √3/√2 (which can also be written as √6/2 after rationalizing).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — தன்மைக்காட்டி (-2√6)^2 - 4(2)(3) = 24 - 24 = 0 என்பதால் சமன்பாட்டிற்கு x = √3/√2 என்ற இரு சம மெய் மூலங்கள் உள்ளன (பகுதியை விகிதமுறு எண்ணாக்கினால் √6/2).",
        "eq": "x = √3/√2 = √6/2 (repeated root)",
        "math": {
          "latex": "x = \\dfrac{\\sqrt{3}}{\\sqrt{2}} = \\dfrac{\\sqrt{6}}{2}",
          "display": true,
          "fallback": "x = √3/√2 = √6/2 (repeated root)"
        }
      }
    ],
    "answer": "x = √3/√2",
    "answerTa": "x = √3/√2",
    "answerMath": {
      "latex": "x = \\dfrac{\\sqrt{3}}{\\sqrt{2}}",
      "display": true,
      "fallback": "x = √3/√2"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Requires recognizing 2 = (√2)^2, 3 = (√3)^2, and √6 = √2·√3 when factoring."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 110 / PDF p. 116, Tamil printed p. 112 / PDF p. 118.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-27",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.27",
      "ta": "எடுத்துக்காட்டு 3.27"
    },
    "title": {
      "en": "Solving a Non-Monic Quadratic Equation by Factorization",
      "ta": "காரணிப்படுத்தல் முறையில் இருபடிச் சமன்பாட்டைத் தீர்த்தல்"
    },
    "q": {
      "en": "Solve 2m^2 + 19m + 30 = 0.",
      "ta": "தீர்க்க: 2m^2 + 19m + 30 = 0."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Find two integers whose product is a·c = 2 × 30 = 60 and whose sum is b = 19 (namely 4 and 15), split 19m = 4m + 15m, factor by grouping, and set each factor to zero.",
        "ta": "விரைவுத் தீர்வு: பெருக்கற்பலன் 2 × 30 = 60 மற்றும் கூடுதல் 19 தரும் இரு எண்கள் (4, 15) மூலம் 19m = 4m + 15m எனப் பிரித்துக் காரணிப்படுத்தித் தீர்க்கவும்.",
        "eq": "ac = 60, b = 19 => 4 × 15 = 60 and 4 + 15 = 19",
        "math": {
          "latex": "2m^2 + 19m + 30 = 2m^2 + 4m + 15m + 30",
          "display": true,
          "fallback": "ac = 60, b = 19 => 4 × 15 = 60 and 4 + 15 = 19"
        }
      },
      {
        "en": "Factor 2m from the first two terms and 15 from the last two terms.",
        "ta": "முதல் இரு உறுப்புகளிலிருந்து 2m-ஐயும் கடைசி இரு உறுப்புகளிலிருந்து 15-ஐயும் பொதுவாக எடுக்கவும்.",
        "eq": "2m(m + 2) + 15(m + 2) = (m + 2)(2m + 15) = 0",
        "math": {
          "latex": "2m(m + 2) + 15(m + 2) = (m + 2)(2m + 15) = 0",
          "display": true,
          "fallback": "2m(m + 2) + 15(m + 2) = (m + 2)(2m + 15) = 0"
        }
      },
      {
        "en": "Equate each linear factor to zero to find both roots.",
        "ta": "ஒவ்வொரு காரணியையும் பூச்சியத்திற்குச் சமப்படுத்தி இரு மூலங்களையும் காண்க.",
        "eq": "m + 2 = 0 => m = -2; 2m + 15 = 0 => m = -15/2",
        "math": {
          "latex": "m + 2 = 0 \\implies m = -2 \\qquad \\text{or} \\qquad 2m + 15 = 0 \\implies m = -\\dfrac{15}{2}",
          "display": true,
          "fallback": "m + 2 = 0 => m = -2; 2m + 15 = 0 => m = -15/2"
        }
      },
      {
        "en": "Understand Deeply — Checking by Vieta's formulas: (-2) + (-15/2) = -19/2 = -b/a and (-2)(-15/2) = 15 = 30/2 = c/a, confirming both roots instantly.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: (-2) + (-15/2) = -19/2 = -b/a மற்றும் (-2)(-15/2) = 15 = 30/2 = c/a என இரு மூலங்களும் உடனே உறுதியாகின்றன.",
        "eq": "Sum = -19/2, Product = 15",
        "math": {
          "latex": "-2 + \\left(-\\dfrac{15}{2}\\right) = -\\dfrac{19}{2},\\qquad (-2)\\left(-\\dfrac{15}{2}\\right) = 15 = \\dfrac{30}{2}",
          "display": true,
          "fallback": "Sum = -19/2, Product = 15"
        }
      }
    ],
    "answer": "m = -2, -15/2",
    "answerTa": "m = -2, -15/2",
    "answerMath": {
      "latex": "m = -2,\\; -\\dfrac{15}{2}",
      "display": true,
      "fallback": "m = -2, -15/2"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Standard AC-method middle-term splitting for a non-monic quadratic."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 110 / PDF p. 116, Tamil printed p. 112 / PDF p. 118.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-28",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.28",
      "ta": "எடுத்துக்காட்டு 3.28"
    },
    "title": {
      "en": "Solving a Biquadratic Equation by Substitution",
      "ta": "பிரதியிடல் முறையில் நான்காம் படி சமன்பாட்டைத் தீர்த்தல்"
    },
    "q": {
      "en": "Solve x^4 - 13x^2 + 42 = 0.",
      "ta": "தீர்க்க: x^4 - 13x^2 + 42 = 0."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Substitute a = x^2 to reduce the degree-4 equation into a quadratic in a, factor to solve for a, and take square roots to obtain all four real roots for x.",
        "ta": "விரைவுத் தீர்வு: a = x^2 எனப் பிரதியிட்டு நான்காம் படி சமன்பாட்டை a-இல் இருபடிச் சமன்பாடாக மாற்றித் தீர்த்து, பின்னர் வர்க்கமூலம் எடுத்து x-இன் நான்கு மூலங்களையும் காண்க.",
        "eq": "Let x^2 = a => a^2 - 13a + 42 = 0",
        "math": {
          "latex": "\\text{Let } x^2 = a \\implies a^2 - 13a + 42 = 0",
          "display": true,
          "fallback": "Let x^2 = a => a^2 - 13a + 42 = 0"
        }
      },
      {
        "en": "Factor a^2 - 13a + 42 = (a - 7)(a - 6) = 0 to find a = 7 or a = 6.",
        "ta": "a^2 - 13a + 42 = (a - 7)(a - 6) = 0 எனக் காரணிப்படுத்தி a = 7 அல்லது a = 6 எனப் பெறுக.",
        "eq": "(a - 7)(a - 6) = 0 => a = 7 or a = 6",
        "math": {
          "latex": "(a - 7)(a - 6) = 0 \\implies a = 7 \\text{ or } a = 6",
          "display": true,
          "fallback": "(a - 7)(a - 6) = 0 => a = 7 or a = 6"
        }
      },
      {
        "en": "Back-substitute a = x^2 and take both positive and negative square roots.",
        "ta": "a = x^2 என மீண்டும் பிரதியிட்டு மிகை மற்றும் குறை வர்க்கமூலங்களை எடுக்கவும்.",
        "eq": "x^2 = 7 => x = ±√7; x^2 = 6 => x = ±√6",
        "math": {
          "latex": "x^2 = 7 \\implies x = \\pm\\sqrt{7},\\qquad x^2 = 6 \\implies x = \\pm\\sqrt{6}",
          "display": true,
          "fallback": "x^2 = 7 => x = ±√7; x^2 = 6 => x = ±√6"
        }
      },
      {
        "en": "Understand Deeply — A degree-4 equation can have up to 4 roots. Because both values of x^2 (7 and 6) are positive, we get two pairs of opposite real roots: +√7, -√7, +√6, -√6.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — நான்காம் படி சமன்பாட்டிற்கு அதிகபட்சம் 4 மூலங்கள் இருக்கலாம். இங்கு x^2-இன் இரு மதிப்புகளும் (7, 6) மிகை என்பதால் ±√7, ±√6 என நான்கு மெய் மூலங்கள் கிடைக்கின்றன.",
        "eq": "Four real roots: +√7, -√7, +√6, -√6",
        "math": {
          "latex": "x \\in \\left\\{\\sqrt{7},\\, -\\sqrt{7},\\, \\sqrt{6},\\, -\\sqrt{6}\\right\\}",
          "display": true,
          "fallback": "Four real roots: +√7, -√7, +√6, -√6"
        }
      }
    ],
    "answer": "x = ±√7, ±√6",
    "answerTa": "x = ±√7, ±√6",
    "answerMath": {
      "latex": "x = \\pm\\sqrt{7},\\; \\pm\\sqrt{6}",
      "display": true,
      "fallback": "x = ±√7, ±√6"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Quartic equation reducible to quadratic form via x^2 substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 110 / PDF p. 116, Tamil printed p. 112 / PDF p. 118.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-29",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.29",
      "ta": "எடுத்துக்காட்டு 3.29"
    },
    "title": {
      "en": "Solving a Reciprocal Rational Equation by Substitution",
      "ta": "தலைகீழி விகிதமுறு சமன்பாட்டைப் பிரதியிடல் மூலம் தீர்த்தல்"
    },
    "q": {
      "en": "Solve x/(x - 1) + (x - 1)/x = 2 1/2.",
      "ta": "தீர்க்க: x/(x - 1) + (x - 1)/x = 2 1/2."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Notice the two fractions are reciprocals; let y = x/(x - 1) so the equation becomes y + 1/y = 5/2, solve the quadratic for y, and then solve for x.",
        "ta": "விரைவுத் தீர்வு: இரு பின்னங்களும் ஒன்றுக்கொன்று தலைகீழிகள்; y = x/(x - 1) எனப் பிரதியிட்டு y + 1/y = 5/2 என்ற இருபடிச் சமன்பாட்டைத் தீர்த்து, பின்னர் x-ஐக் காண்க.",
        "eq": "Let y = x/(x - 1), then 1/y = (x - 1)/x; y + 1/y = 5/2 (x != 0, 1)",
        "math": {
          "latex": "\\text{Let } y = \\dfrac{x}{x - 1} \\implies y + \\dfrac{1}{y} = 2\\dfrac{1}{2} = \\dfrac{5}{2}",
          "display": true,
          "fallback": "Let y = x/(x - 1), then 1/y = (x - 1)/x; y + 1/y = 5/2 (x != 0, 1)"
        }
      },
      {
        "en": "Multiply by 2y to form a quadratic equation in y and factor it.",
        "ta": "2y-ஆல் பெருக்கி y-இல் இருபடிச் சமன்பாடு அமைத்து அதைக் காரணிப்படுத்தவும்.",
        "eq": "2y^2 - 5y + 2 = 0 => (2y - 1)(y - 2) = 0 => y = 1/2 or y = 2",
        "math": {
          "latex": "2y^2 - 5y + 2 = 0 \\implies (2y - 1)(y - 2) = 0 \\implies y = \\dfrac{1}{2} \\text{ or } y = 2",
          "display": true,
          "fallback": "2y^2 - 5y + 2 = 0 => (2y - 1)(y - 2) = 0 => y = 1/2 or y = 2"
        }
      },
      {
        "en": "Substitute each value of y back into y = x/(x - 1) to find x.",
        "ta": "y-இன் ஒவ்வொரு மதிப்பையும் y = x/(x - 1)-இல் பிரதியிட்டு x மதிப்புகளைக் காண்க.",
        "eq": "x/(x - 1) = 1/2 => 2x = x - 1 => x = -1; x/(x - 1) = 2 => x = 2x - 2 => x = 2",
        "math": {
          "latex": "\\begin{aligned} \\dfrac{x}{x - 1} = \\dfrac{1}{2} &\\implies 2x = x - 1 \\implies x = -1 \\\\ \\dfrac{x}{x - 1} = 2 &\\implies x = 2x - 2 \\implies x = 2 \\end{aligned}",
          "display": true,
          "fallback": "x/(x - 1) = 1/2 => 2x = x - 1 => x = -1; x/(x - 1) = 2 => x = 2x - 2 => x = 2"
        }
      },
      {
        "en": "Understand Deeply — Whenever a rational equation has the form u + 1/u = a + 1/a (here 2 + 1/2), its solutions are immediately u = a or u = 1/a (2 or 1/2). Also verify neither root makes a denominator zero (x ≠ 0, 1).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — u + 1/u = a + 1/a (இங்கு 2 + 1/2) வடிவச் சமன்பாட்டிற்கு u = 2 அல்லது u = 1/2 என்பது உடனடித் தீர்வாகும்; மேலும் x = -1, 2 இரண்டும் பகுதிகளை பூச்சியமாக்கவில்லை.",
        "eq": "Check: (-1)/(-2) + (-2)/(-1) = 1/2 + 2 = 5/2; 2/1 + 1/2 = 5/2",
        "math": {
          "latex": "\\dfrac{-1}{-2} + \\dfrac{-2}{-1} = \\dfrac{5}{2}\\;\\checkmark,\\qquad \\dfrac{2}{1} + \\dfrac{1}{2} = \\dfrac{5}{2}\\;\\checkmark",
          "display": true,
          "fallback": "Check: (-1)/(-2) + (-2)/(-1) = 1/2 + 2 = 5/2; 2/1 + 1/2 = 5/2"
        }
      }
    ],
    "answer": "x = -1, 2",
    "answerTa": "x = -1, 2",
    "answerMath": {
      "latex": "x = -1,\\; 2",
      "display": true,
      "fallback": "x = -1, 2"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Rational equation reduced to quadratic via reciprocal substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 110 / PDF p. 116, Tamil printed p. 113 / PDF p. 119.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-30",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.30",
      "ta": "எடுத்துக்காட்டு 3.30"
    },
    "title": {
      "en": "Solving a Monic Quadratic by Completing the Square",
      "ta": "வர்க்கப் பூர்த்தி முறையில் இருபடிச் சமன்பாட்டைத் தீர்த்தல்"
    },
    "q": {
      "en": "Solve x^2 - 3x - 2 = 0 by completing the square method.",
      "ta": "வர்க்கப் பூர்த்தி முறையில் x^2 - 3x - 2 = 0-ஐத் தீர்க்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Move the constant term -2 to the RHS, add the square of half the x-coefficient, (3/2)^2, to both sides, write the LHS as a perfect square, and take square roots.",
        "ta": "விரைவுத் தீர்வு: மாறிலி உறுப்பு -2-ஐ வலப்புறம் மாற்றி, x-இன் கெழுவில் பாதியின் வர்க்கமான (3/2)^2-ஐ இருபுறமும் கூட்டி முழு வர்க்கமாக்கி வர்க்கமூலம் எடுக்கவும்.",
        "eq": "x^2 - 3x = 2; half of coefficient of x is -3/2, square is (3/2)^2 = 9/4",
        "math": {
          "latex": "x^2 - 3x = 2",
          "display": true,
          "fallback": "x^2 - 3x = 2; half of coefficient of x is -3/2, square is (3/2)^2 = 9/4"
        }
      },
      {
        "en": "Add (3/2)^2 to both sides and express the LHS as a complete square.",
        "ta": "இருபுறமும் (3/2)^2-ஐக் கூட்டி இடப்புறத்தை முழு வர்க்கமாக எழுதுக.",
        "eq": "x^2 - 3x + (3/2)^2 = 2 + (3/2)^2 => (x - 3/2)^2 = 2 + 9/4 = 17/4",
        "math": {
          "latex": "\\begin{aligned} x^2 - 3x + \\left(\\dfrac{3}{2}\\right)^2 &= 2 + \\left(\\dfrac{3}{2}\\right)^2 \\\\ \\left(x - \\dfrac{3}{2}\\right)^2 &= 2 + \\dfrac{9}{4} = \\dfrac{17}{4} \\end{aligned}",
          "display": true,
          "fallback": "x^2 - 3x + (3/2)^2 = 2 + (3/2)^2 => (x - 3/2)^2 = 2 + 9/4 = 17/4"
        }
      },
      {
        "en": "Take the square root of both sides and isolate x.",
        "ta": "இருபுறமும் வர்க்கமூலம் எடுத்து x-இன் மதிப்புகளைக் காண்க.",
        "eq": "x - 3/2 = ±√17/2 => x = (3 + √17)/2 or x = (3 - √17)/2",
        "math": {
          "latex": "x - \\dfrac{3}{2} = \\pm\\dfrac{\\sqrt{17}}{2} \\implies x = \\dfrac{3 + \\sqrt{17}}{2},\\; \\dfrac{3 - \\sqrt{17}}{2}",
          "display": true,
          "fallback": "x - 3/2 = ±√17/2 => x = (3 + √17)/2 or x = (3 - √17)/2"
        }
      },
      {
        "en": "Understand Deeply — Completing the square works for every quadratic, even when middle-term splitting fails because the roots are irrational (like (3 ± √17)/2). In fact, the quadratic formula itself is derived by this exact method.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (3 ± √17)/2 போன்ற விகிதமுறா மூலங்கள் வரும்போது சாதாரண காரணிப்படுத்தல் இயலாது; ஆனால் வர்க்கப் பூர்த்தி முறை எல்லா இருபடிச் சமன்பாடுகளுக்கும் செயல்படும்.",
        "eq": "Irrational conjugate roots: (3 + √17)/2 and (3 - √17)/2",
        "math": {
          "latex": "x = \\dfrac{3 \\pm \\sqrt{17}}{2}",
          "display": true,
          "fallback": "Irrational conjugate roots: (3 + √17)/2 and (3 - √17)/2"
        }
      }
    ],
    "answer": "x = (3 + √17)/2, (3 - √17)/2",
    "answerTa": "x = (3 + √17)/2, (3 - √17)/2",
    "answerMath": {
      "latex": "x = \\dfrac{3 + \\sqrt{17}}{2},\\; \\dfrac{3 - \\sqrt{17}}{2}",
      "display": true,
      "fallback": "x = (3 + √17)/2, (3 - √17)/2"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Completing the square with an odd linear coefficient producing fractions and radicals."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 111 / PDF p. 117, Tamil printed p. 114 / PDF p. 120.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-31",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.31",
      "ta": "எடுத்துக்காட்டு 3.31"
    },
    "title": {
      "en": "Completing the Square When Leading Coefficient Is Not 1",
      "ta": "x^2-இன் கெழு 1 அல்லாதபோது வர்க்கப் பூர்த்தி முறையில் தீர்த்தல்"
    },
    "q": {
      "en": "Solve 2x^2 - x - 1 = 0 by completing the square method.",
      "ta": "வர்க்கப் பூர்த்தி முறையில் 2x^2 - x - 1 = 0-ஐத் தீர்க்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: First divide the entire equation by 2 so the coefficient of x^2 becomes 1, move the constant to the RHS, add (1/4)^2 to both sides, and take square roots.",
        "ta": "விரைவுத் தீர்வு: முதலில் x^2-இன் கெழுவை 1 ஆக்கச் சமன்பாட்டை 2-ஆல் வகுத்து, மாறிலியை வலப்புறம் மாற்றி, இருபுறமும் (1/4)^2 கூட்டி வர்க்கமூலம் காண்க.",
        "eq": "2x^2 - x - 1 = 0 => x^2 - x/2 - 1/2 = 0 => x^2 - x/2 = 1/2",
        "math": {
          "latex": "2x^2 - x - 1 = 0 \\implies x^2 - \\dfrac{x}{2} - \\dfrac{1}{2} = 0 \\implies x^2 - \\dfrac{x}{2} = \\dfrac{1}{2}",
          "display": true,
          "fallback": "2x^2 - x - 1 = 0 => x^2 - x/2 - 1/2 = 0 => x^2 - x/2 = 1/2"
        }
      },
      {
        "en": "Half the coefficient of x is -1/4; add (1/4)^2 = 1/16 to both sides and write the LHS as a perfect square.",
        "ta": "x-இன் கெழுவான -1/2-இன் பாதி -1/4; எனவே (1/4)^2 = 1/16-ஐ இருபுறமும் கூட்டி முழு வர்க்கமாக்குக.",
        "eq": "x^2 - x/2 + (1/4)^2 = 1/2 + (1/4)^2 => (x - 1/4)^2 = 9/16 = (3/4)^2",
        "math": {
          "latex": "\\begin{aligned} x^2 - \\dfrac{x}{2} + \\left(\\dfrac{1}{4}\\right)^2 &= \\dfrac{1}{2} + \\left(\\dfrac{1}{4}\\right)^2 \\\\ \\left(x - \\dfrac{1}{4}\\right)^2 &= \\dfrac{8 + 1}{16} = \\dfrac{9}{16} = \\left(\\dfrac{3}{4}\\right)^2 \\end{aligned}",
          "display": true,
          "fallback": "x^2 - x/2 + (1/4)^2 = 1/2 + (1/4)^2 => (x - 1/4)^2 = 9/16 = (3/4)^2"
        }
      },
      {
        "en": "Take the square root of both sides and solve for the two values of x.",
        "ta": "இருபுறமும் வர்க்கமூலம் எடுத்து x-இன் இரு மதிப்புகளையும் காண்க.",
        "eq": "x - 1/4 = ±3/4 => x = 1/4 + 3/4 = 1 or x = 1/4 - 3/4 = -1/2",
        "math": {
          "latex": "x - \\dfrac{1}{4} = \\pm\\dfrac{3}{4} \\implies x = 1 \\text{ or } x = -\\dfrac{1}{2}",
          "display": true,
          "fallback": "x - 1/4 = ±3/4 => x = 1/4 + 3/4 = 1 or x = 1/4 - 3/4 = -1/2"
        }
      },
      {
        "en": "Understand Deeply — Dividing by the leading coefficient a = 2 first is essential so that x^2 + px + (p/2)^2 = (x + p/2)^2 applies cleanly. Because 9/16 is a perfect square, the roots are rational.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — முதலில் தலையாயக் கெழு a = 2-ஆல் வகுப்பதால் x^2 + px + (p/2)^2 = (x + p/2)^2 முற்றொருமையைப் பயன்படுத்த முடிகிறது; 9/16 முழு வர்க்கம் என்பதால் மூலங்கள் விகிதமுறு எண்களாகக் கிடைத்தன.",
        "eq": "Check: 2(1)^2 - 1 - 1 = 0; 2(-1/2)^2 - (-1/2) - 1 = 1/2 + 1/2 - 1 = 0",
        "math": {
          "latex": "2(1)^2 - 1 - 1 = 0\\;\\checkmark,\\qquad 2\\left(-\\dfrac{1}{2}\\right)^2 - \\left(-\\dfrac{1}{2}\\right) - 1 = 0\\;\\checkmark",
          "display": true,
          "fallback": "Check: 2(1)^2 - 1 - 1 = 0; 2(-1/2)^2 - (-1/2) - 1 = 1/2 + 1/2 - 1 = 0"
        }
      }
    ],
    "answer": "x = 1, -1/2",
    "answerTa": "x = 1, -1/2",
    "answerMath": {
      "latex": "x = 1,\\; -\\dfrac{1}{2}",
      "display": true,
      "fallback": "x = 1, -1/2"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Non-monic completing the square requiring initial normalization by dividing by 2."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 112 / PDF p. 118, Tamil printed p. 114 / PDF p. 120.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-32",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.32",
      "ta": "எடுத்துக்காட்டு 3.32"
    },
    "title": {
      "en": "Quadratic Formula Method with Simplifiable Radical",
      "ta": "சூத்திர முறையில் இருபடிச் சமன்பாட்டைத் தீர்த்தல் (வர்க்கமூலச் சுருக்கம்)"
    },
    "q": {
      "en": "Solve x^2 + 2x - 2 = 0 by formula method.",
      "ta": "சூத்திர முறையில் x^2 + 2x - 2 = 0-ஐத் தீர்க்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compare x^2 + 2x - 2 = 0 with ax^2 + bx + c = 0 to identify a = 1, b = 2, c = -2, substitute into the quadratic formula, and simplify √12 = 2√3.",
        "ta": "விரைவுத் தீர்வு: ax^2 + bx + c = 0 உடன் ஒப்பிட்டு a = 1, b = 2, c = -2 என எடுத்து, இருபடிச் சூத்திரத்தில் பிரதியிட்டு √12 = 2√3 எனச் சுருக்கவும்.",
        "eq": "a = 1, b = 2, c = -2; x = (-b ± √(b^2 - 4ac)) / (2a)",
        "math": {
          "latex": "a = 1,\\quad b = 2,\\quad c = -2,\\qquad x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
          "display": true,
          "fallback": "a = 1, b = 2, c = -2; x = (-b ± √(b^2 - 4ac)) / (2a)"
        }
      },
      {
        "en": "Substitute a, b, c into the formula and evaluate the discriminant.",
        "ta": "a, b, c மதிப்புகளைச் சூத்திரத்தில் பிரதியிட்டுத் தன்மைக்காட்டியைக் கணக்கிடுக.",
        "eq": "x = (-2 ± √(2^2 - 4(1)(-2))) / (2(1)) = (-2 ± √(4 + 8)) / 2 = (-2 ± √12) / 2",
        "math": {
          "latex": "x = \\dfrac{-2 \\pm \\sqrt{(2)^2 - 4(1)(-2)}}{2(1)} = \\dfrac{-2 \\pm \\sqrt{12}}{2}",
          "display": true,
          "fallback": "x = (-2 ± √(2^2 - 4(1)(-2))) / (2(1)) = (-2 ± √(4 + 8)) / 2 = (-2 ± √12) / 2"
        }
      },
      {
        "en": "Rewrite √12 = 2√3 and divide numerator and denominator by 2.",
        "ta": "√12 = 2√3 என எழுதி, தொகுதி மற்றும் பகுதியை 2-ஆல் வகுத்துச் சுருக்கவும்.",
        "eq": "x = (-2 ± 2√3)/2 = -1 ± √3 => x = -1 + √3, -1 - √3",
        "math": {
          "latex": "x = \\dfrac{-2 \\pm 2\\sqrt{3}}{2} = -1 \\pm \\sqrt{3}",
          "display": true,
          "fallback": "x = (-2 ± 2√3)/2 = -1 ± √3 => x = -1 + √3, -1 - √3"
        }
      },
      {
        "en": "Understand Deeply — Always check if the number inside the square root has a perfect-square factor (12 = 4 × 3) so you can cancel common factors with the denominator 2a.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வர்க்கமூலத்திற்குள் உள்ள எண்ணில் முழு வர்க்கக் காரணி (12 = 4 × 3) உள்ளதா என எப்போதும் சரிபார்த்தால் பகுதி 2a உடன் பொதுக் காரணியை நீக்கி எளிய வடிவைப் பெறலாம்.",
        "eq": "Roots: -1 + √3 and -1 - √3 (sum = -2, product = 1 - 3 = -2)",
        "math": {
          "latex": "(-1 + \\sqrt{3}) + (-1 - \\sqrt{3}) = -2,\\qquad (-1 + \\sqrt{3})(-1 - \\sqrt{3}) = 1 - 3 = -2",
          "display": true,
          "fallback": "Roots: -1 + √3 and -1 - √3 (sum = -2, product = 1 - 3 = -2)"
        }
      }
    ],
    "answer": "x = -1 + √3, -1 - √3",
    "answerTa": "x = -1 + √3, -1 - √3",
    "answerMath": {
      "latex": "x = -1 + \\sqrt{3},\\; -1 - \\sqrt{3}",
      "display": true,
      "fallback": "x = -1 + √3, -1 - √3"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct quadratic formula application with one radical simplification √12 = 2√3."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 112 / PDF p. 118, Tamil printed p. 114 / PDF p. 120.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-33",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.33",
      "ta": "எடுத்துக்காட்டு 3.33"
    },
    "title": {
      "en": "Quadratic Formula Method with Non-Simplifiable Radical",
      "ta": "சூத்திர முறையில் 2x^2 - 3x - 3 = 0-ஐத் தீர்த்தல்"
    },
    "q": {
      "en": "Solve 2x^2 - 3x - 3 = 0 by formula method.",
      "ta": "சூத்திர முறையைப் பயன்படுத்தி 2x^2 - 3x - 3 = 0-ஐத் தீர்க்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compare 2x^2 - 3x - 3 = 0 with ax^2 + bx + c = 0 to get a = 2, b = -3, c = -3, and substitute carefully into the quadratic formula paying attention to negative signs.",
        "ta": "விரைவுத் தீர்வு: ax^2 + bx + c = 0 உடன் ஒப்பிட்டு a = 2, b = -3, c = -3 என எடுத்து, குறைக் குறிகளில் கவனத்துடன் இருபடிச் சூத்திரத்தில் பிரதியிட்டுத் தீர்க்கவும்.",
        "eq": "a = 2, b = -3, c = -3; x = (-b ± √(b^2 - 4ac)) / (2a)",
        "math": {
          "latex": "a = 2,\\quad b = -3,\\quad c = -3,\\qquad x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
          "display": true,
          "fallback": "a = 2, b = -3, c = -3; x = (-b ± √(b^2 - 4ac)) / (2a)"
        }
      },
      {
        "en": "Substitute a = 2, b = -3, c = -3 into the formula and simplify the discriminant (-3)^2 - 4(2)(-3) = 9 + 24 = 33.",
        "ta": "a = 2, b = -3, c = -3 எனப் பிரதியிட்டுத் தன்மைக்காட்டி (-3)^2 - 4(2)(-3) = 9 + 24 = 33 எனக் கணக்கிடுக.",
        "eq": "x = (-(-3) ± √((-3)^2 - 4(2)(-3))) / (2(2)) = (3 ± √33) / 4",
        "math": {
          "latex": "x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 4(2)(-3)}}{2(2)} = \\dfrac{3 \\pm \\sqrt{33}}{4}",
          "display": true,
          "fallback": "x = (-(-3) ± √((-3)^2 - 4(2)(-3))) / (2(2)) = (3 ± √33) / 4"
        }
      },
      {
        "en": "Understand Deeply — Because 33 = 3 × 11 has no perfect-square factor other than 1, √33 cannot be simplified further, leaving the two irrational roots (3 + √33)/4 and (3 - √33)/4.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — 33 = 3 × 11 என்பதில் 1-ஐத் தவிர முழு வர்க்கக் காரணி இல்லாததால் √33-ஐ மேலும் சுருக்க இயலாது; எனவே (3 + √33)/4 மற்றும் (3 - √33)/4 ஆகிய இரு விகிதமுறா மூலங்கள் கிடைக்கின்றன.",
        "eq": "x = (3 + √33)/4, (3 - √33)/4",
        "math": {
          "latex": "x = \\dfrac{3 + \\sqrt{33}}{4},\\; \\dfrac{3 - \\sqrt{33}}{4}",
          "display": true,
          "fallback": "x = (3 + √33)/4, (3 - √33)/4"
        }
      }
    ],
    "answer": "x = (3 + √33)/4, (3 - √33)/4",
    "answerTa": "x = (3 + √33)/4, (3 - √33)/4",
    "answerMath": {
      "latex": "x = \\dfrac{3 + \\sqrt{33}}{4},\\; \\dfrac{3 - \\sqrt{33}}{4}",
      "display": true,
      "fallback": "x = (3 + √33)/4, (3 - √33)/4"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct quadratic formula substitution with negative b and c coefficients."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 113 / PDF p. 119, Tamil printed p. 115 / PDF p. 121. Note: In the Tamil 2025 PDF (printed p. 115 / PDF p. 121), the example number 3.33 is omitted from extractable text after 'எடுத்துக்காட்டு' (rendered as outlines); numbering 3.33 is preserved.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-34",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.34",
      "ta": "எடுத்துக்காட்டு 3.34"
    },
    "title": {
      "en": "Quadratic Formula Method with Radical Coefficient",
      "ta": "வர்க்கமூலக் கெழு கொண்ட இருபடிச் சமன்பாட்டைச் சூத்திர முறையில் தீர்த்தல்"
    },
    "q": {
      "en": "Solve 3p^2 + 2√5 p - 5 = 0 by formula method.",
      "ta": "3p^2 + 2√5 p - 5 = 0-ஐ சூத்திர முறையில் தீர்க்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Compare 3p^2 + 2√5 p - 5 = 0 with ap^2 + bp + c = 0 to read a = 3, b = 2√5, c = -5, apply the quadratic formula for p, and simplify √80 = 4√5.",
        "ta": "விரைவுத் தீர்வு: ap^2 + bp + c = 0 உடன் ஒப்பிட்டு a = 3, b = 2√5, c = -5 என எடுத்து, p-க்கான இருபடிச் சூத்திரத்தில் பிரதியிட்டு √80 = 4√5 எனச் சுருக்கவும்.",
        "eq": "a = 3, b = 2√5, c = -5; p = (-b ± √(b^2 - 4ac)) / (2a)",
        "math": {
          "latex": "a = 3,\\quad b = 2\\sqrt{5},\\quad c = -5,\\qquad p = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
          "display": true,
          "fallback": "a = 3, b = 2√5, c = -5; p = (-b ± √(b^2 - 4ac)) / (2a)"
        }
      },
      {
        "en": "Compute the discriminant (2√5)^2 - 4(3)(-5) = 20 + 60 = 80 and simplify √80 = 4√5.",
        "ta": "தன்மைக்காட்டி (2√5)^2 - 4(3)(-5) = 20 + 60 = 80 எனக் கணக்கிட்டு √80 = 4√5 எனச் சுருக்கவும்.",
        "eq": "p = (-2√5 ± √80) / 6 = (-2√5 ± 4√5) / 6 = (-√5 ± 2√5) / 3",
        "math": {
          "latex": "\\begin{aligned} p &= \\dfrac{-2\\sqrt{5} \\pm \\sqrt{(2\\sqrt{5})^2 - 4(3)(-5)}}{2(3)} \\\\ &= \\dfrac{-2\\sqrt{5} \\pm \\sqrt{80}}{6} = \\dfrac{-2\\sqrt{5} \\pm 4\\sqrt{5}}{6} = \\dfrac{-\\sqrt{5} \\pm 2\\sqrt{5}}{3} \\end{aligned}",
          "display": true,
          "fallback": "p = (-2√5 ± √80) / 6 = (-2√5 ± 4√5) / 6 = (-√5 ± 2√5) / 3"
        }
      },
      {
        "en": "Evaluate both the plus and minus branches to get the two roots for p.",
        "ta": "கூட்டல் மற்றும் கழித்தல் குறிகளைத் தனித்தனியே கணக்கிட்டு p-இன் இரு மூலங்களைக் காண்க.",
        "eq": "p = (-√5 + 2√5)/3 = √5/3 or p = (-√5 - 2√5)/3 = -3√5/3 = -√5",
        "math": {
          "latex": "p = \\dfrac{-\\sqrt{5} + 2\\sqrt{5}}{3} = \\dfrac{\\sqrt{5}}{3} \\qquad \\text{or} \\qquad p = \\dfrac{-\\sqrt{5} - 2\\sqrt{5}}{3} = -\\sqrt{5}",
          "display": true,
          "fallback": "p = (-√5 + 2√5)/3 = √5/3 or p = (-√5 - 2√5)/3 = -3√5/3 = -√5"
        }
      },
      {
        "en": "Understand Deeply — Because √80 = 4√5 is a like radical with -2√5, the two terms combine cleanly instead of staying as a compound radical. Also note that the equation's unknown is p (not x).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — √80 = 4√5 என்பது -2√5 உடன் ஒத்த வர்க்கமூலமாக இருப்பதால் இரு உறுப்புகளையும் நேரடியாகக் கூட்டவும் கழிக்கவும் முடிந்தது. மேலும் சமன்பாட்டின் மாறி p என்பதைக் கவனிக்கவும்.",
        "eq": "Check p = -√5: 3(5) + 2√5(-√5) - 5 = 15 - 10 - 5 = 0",
        "math": {
          "latex": "3(-\\sqrt{5})^2 + 2\\sqrt{5}(-\\sqrt{5}) - 5 = 15 - 10 - 5 = 0\\;\\checkmark",
          "display": true,
          "fallback": "Check p = -√5: 3(5) + 2√5(-√5) - 5 = 15 - 10 - 5 = 0"
        }
      }
    ],
    "answer": "p = √5/3, -√5",
    "answerTa": "p = √5/3, -√5",
    "answerMath": {
      "latex": "p = \\dfrac{\\sqrt{5}}{3},\\; -\\sqrt{5}",
      "display": true,
      "fallback": "p = √5/3, -√5"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Quadratic formula with radical coefficient requiring √80 = 4√5 simplification and combining like radicals."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 113 / PDF p. 119, Tamil printed p. 115 / PDF p. 121. Note: In the Tamil 2025 PDF (printed p. 115 / PDF p. 121), the example number 3.34 is omitted from extractable text after 'எடுத்துக்காட்டு' (rendered as outlines); numbering 3.34 is preserved. Both 2025 PDFs print 'x =' in the final line as a minor typo for variable 'p'; corrected to 'p ='.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-35",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.35",
      "ta": "எடுத்துக்காட்டு 3.35"
    },
    "title": {
      "en": "Solving a Literal Quadratic Equation by Formula Method",
      "ta": "எழுத்துக் கெழுக்கள் கொண்ட இருபடிச் சமன்பாட்டைச் சூத்திர முறையில் தீர்த்தல்"
    },
    "q": {
      "en": "Solve pqx^2 - (p + q)^2 x + (p + q)^2 = 0.",
      "ta": "தீர்க்க: pqx^2 - (p + q)^2 x + (p + q)^2 = 0."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Apply the quadratic formula when pq is nonzero. If pq is zero, simplify the original equation before dividing.",
        "ta": "விரைவுத் தீர்வு: pq பூச்சியமல்ல எனில் இருபடிச் சூத்திரத்தைப் பயன்படுத்தவும். pq பூச்சியம் எனில், வகுப்பதற்கு முன் கொடுக்கப்பட்ட சமன்பாட்டைச் சுருக்கவும்.",
        "eq": "a = pq, b = -(p + q)^2, c = (p + q)^2",
        "math": {
          "latex": "a=pq,\\qquad b=-(p+q)^2,\\qquad c=(p+q)^2",
          "display": true,
          "fallback": "a = pq, b = -(p + q)^2, c = (p + q)^2"
        }
      },
      {
        "en": "When pq is nonzero, expand the discriminant and use the identity for the square of the difference.",
        "ta": "pq பூச்சியமல்ல எனில், தன்மைக்காட்டியை விரித்து இரு எண்களின் வித்தியாசத்தின் வர்க்க முற்றொருமையைப் பயன்படுத்தவும்.",
        "eq": "Δ = (p + q)^4 - 4pq(p + q)^2 = (p + q)^2[(p + q)^2 - 4pq] = (p + q)^2(p - q)^2",
        "math": {
          "latex": "\\begin{aligned}\\Delta&=(p+q)^4-4pq(p+q)^2\\\\&=(p+q)^2\\bigl((p+q)^2-4pq\\bigr)\\\\&=(p+q)^2(p-q)^2\\end{aligned}",
          "display": true,
          "fallback": "Δ = (p + q)^4 - 4pq(p + q)^2 = (p + q)^2[(p + q)^2 - 4pq] = (p + q)^2(p - q)^2"
        }
      },
      {
        "en": "The square root is the absolute value of the product. Taking both signs gives the same pair of numerators whether the product is positive or negative. Simplifying gives the two roots.",
        "ta": "வர்க்க மூலமானது பெருக்கற்பலனின் தனி மதிப்பு. பெருக்கற்பலன் மிகையாகவோ குறையாகவோ இருந்தாலும், இரு குறிகளையும் எடுத்தால் அதே இரண்டு தொகுதிகள் கிடைக்கும். அவற்றைச் சுருக்கி இரு மூலங்களையும் பெறலாம்.",
        "eq": "√Δ = |(p + q)(p - q)|; x = ((p + q)^2 ± |(p + q)(p - q)|)/(2pq); roots: (p + q)/q, (p + q)/p",
        "math": {
          "latex": "\\begin{aligned}\\sqrt{\\Delta}&=|(p+q)(p-q)|\\\\x&=\\dfrac{(p+q)^2\\pm|(p+q)(p-q)|}{2pq}\\\\x&=\\dfrac{p+q}{q},\\quad \\dfrac{p+q}{p}\\end{aligned}",
          "display": true,
          "fallback": "√Δ = |(p + q)(p - q)|; x = ((p + q)^2 ± |(p + q)(p - q)|)/(2pq); roots: (p + q)/q, (p + q)/p"
        }
      },
      {
        "en": "Understand Deeply — When pq is zero, the equation becomes (p + q)²(1 − x) = 0. If precisely one parameter is zero, x = 1. If both are zero, every real x satisfies the equation.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — pq பூச்சியம் எனில் சமன்பாடு (p + q)²(1 − x) = 0 ஆகும். p, q இவற்றுள் ஒன்று மட்டும் பூச்சியம் எனில் x = 1. இரண்டுமே பூச்சியம் எனில் அனைத்து மெய்யெண்களும் இச்சமன்பாட்டை நிறைவு செய்யும்.",
        "eq": "pq = 0 ⇒ (p + q)^2(1 - x) = 0; x = 1 if p + q ≠ 0; x ∈ ℝ if p = q = 0",
        "math": {
          "latex": "\\begin{aligned}pq=0 &\\implies (p+q)^2(1-x)=0\\\\p+q\\ne0 &\\implies x=1\\\\p=q=0 &\\implies x\\in\\mathbb R\\end{aligned}",
          "display": true,
          "fallback": "pq = 0 ⇒ (p + q)^2(1 - x) = 0; x = 1 if p + q ≠ 0; x ∈ ℝ if p = q = 0"
        }
      }
    ],
    "answer": "If pq ≠ 0: x = (p + q)/q or (p + q)/p. If pq = 0 and p + q ≠ 0: x = 1. If p = q = 0: all real x.",
    "answerTa": "pq ≠ 0 எனில் x = (p + q)/q அல்லது (p + q)/p. pq = 0, p + q ≠ 0 எனில் x = 1. p = q = 0 எனில் x அனைத்து மெய்யெண்களையும் குறிக்கும்.",
    "answerMath": {
      "latex": "\\begin{cases}x=\\dfrac{p+q}{q},\\ \\dfrac{p+q}{p} & pq\\ne0\\\\x=1 & pq=0,\\ p+q\\ne0\\\\x\\in\\mathbb R & p=q=0\\end{cases}",
      "display": true,
      "fallback": "If pq ≠ 0: x = (p + q)/q or (p + q)/p. If pq = 0 and p + q ≠ 0: x = 1. If p = q = 0: all real x.",
      "ta": {
        "latex": "\\begin{cases}x=\\dfrac{p+q}{q},\\ \\dfrac{p+q}{p} & pq\\ne0\\\\x=1 & pq=0,\\ p+q\\ne0\\\\x\\in\\mathbb R & p=q=0\\end{cases}",
        "display": true,
        "fallback": "pq ≠ 0 எனில் x = (p + q)/q அல்லது (p + q)/p. pq = 0, p + q ≠ 0 எனில் x = 1. p = q = 0 எனில் x அனைத்து மெய்யெண்களையும் குறிக்கும்."
      }
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Symbolic quadratic formula requiring discriminant factoring with the identity (p+q)^2 - 4pq = (p-q)^2."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 113 / PDF p. 119, Tamil printed p. 115 / PDF p. 121.",
    "edition": "2025",
    "translationReview": "pending",
    "questionMath": {
      "en": [
        "Solve",
        {
          "latex": "pqx^2-(p+q)^2x+(p+q)^2=0",
          "display": true,
          "fallback": "pqx^2 - (p + q)^2 x + (p + q)^2 = 0"
        }
      ],
      "ta": [
        "தீர்க்க:",
        {
          "latex": "pqx^2-(p+q)^2x+(p+q)^2=0",
          "display": true,
          "fallback": "pqx^2 - (p + q)^2 x + (p + q)^2 = 0"
        }
      ]
    }
  },
  {
    "id": "c10-3-example-3-36",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.36",
      "ta": "எடுத்துக்காட்டு 3.36"
    },
    "title": {
      "en": "Age Word Problem Leading to a Quadratic Equation",
      "ta": "இருபடிச் சமன்பாட்டுக்கு வழிவகுக்கும் வயதுக் கணக்கு"
    },
    "q": {
      "en": "The product of Kumaran’s age (in years) two years ago and his age four years from now is one more than twice his present age. What is his present age?",
      "ta": "குமரனின் தற்போதைய வயதின் இருமடங்கோடு ஒன்றைக் கூட்டினால் கிடைப்பது, குமரனின் இரண்டாண்டுகளுக்கு முந்தைய வயதையும் அவரின் 4 ஆண்டுகளுக்குப் பிந்தைய வயதையும் பெருக்கக் கிடைப்பதற்குச் சமம் எனில், அவரின் தற்போதைய வயதைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let Kumaran's present age be x years, write his past and future ages as (x - 2) and (x + 4), equate their product to 2x + 1, and solve the resulting quadratic equation.",
        "ta": "விரைவுத் தீர்வு: குமரனின் தற்போதைய வயதை x என்க. 2 ஆண்டுகளுக்கு முந்தைய வயது (x - 2), 4 ஆண்டுகளுக்குப் பிந்தைய வயது (x + 4) ஆகியவற்றின் பெருக்கற்பலனை 2x + 1-க்குச் சமப்படுத்தித் தீர்க்கவும்.",
        "eq": "(x - 2)(x + 4) = 1 + 2x",
        "math": {
          "latex": "(x - 2)(x + 4) = 1 + 2x",
          "display": true,
          "fallback": "(x - 2)(x + 4) = 1 + 2x"
        }
      },
      {
        "en": "Expand the LHS and move all terms to one side to simplify the quadratic equation.",
        "ta": "இடப்புறத்தை விரித்து அனைத்து உறுப்புகளையும் ஒருபுறம் கொண்டு வந்து சுருக்கவும்.",
        "eq": "x^2 + 2x - 8 = 1 + 2x => x^2 - 9 = 0 => (x - 3)(x + 3) = 0",
        "math": {
          "latex": "\\begin{aligned} x^2 + 2x - 8 &= 1 + 2x \\\\ x^2 - 9 &= 0 \\\\ (x - 3)(x + 3) &= 0 \\implies x = \\pm 3 \\end{aligned}",
          "display": true,
          "fallback": "x^2 + 2x - 8 = 1 + 2x => x^2 - 9 = 0 => (x - 3)(x + 3) = 0"
        }
      },
      {
        "en": "Reject the negative root x = -3 since age cannot be negative, so Kumaran's present age is 3 years.",
        "ta": "வயது குறை எண்ணாக இருக்க முடியாது என்பதால் x = -3-ஐ நீக்க, குமரனின் தற்போதைய வயது 3 ஆண்டுகள் ஆகும்.",
        "eq": "x = 3 (rejecting x = -3)",
        "math": {
          "latex": "x = 3 \\quad (\\text{since age } > 0)",
          "display": true,
          "fallback": "x = 3 (rejecting x = -3)"
        }
      },
      {
        "en": "Understand Deeply — In applied quadratic problems, algebra gives every mathematical root (±3), but real-world constraints (age > 0) filter out physically meaningless roots. Quick check: (3 - 2)(3 + 4) = 1 × 7 = 7 = 2(3) + 1.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — நடைமுறைக் கணக்குகளில் இயற்கணிதம் அனைத்து மூலங்களையும் (±3) தரும்; ஆனால் வயது மிகை எண் என்ற நிபந்தனையால் பொருத்தமான தீர்வைத் தேர்ந்தெடுக்கிறோம். சரிபார்ப்பு: (3 - 2)(3 + 4) = 7 = 2(3) + 1.",
        "eq": "Check: (3 - 2)(3 + 4) = 7 and 2(3) + 1 = 7",
        "math": {
          "latex": "(3 - 2)(3 + 4) = 1 \\times 7 = 7 = 2(3) + 1\\;\\checkmark",
          "display": true,
          "fallback": "Check: (3 - 2)(3 + 4) = 7 and 2(3) + 1 = 7"
        }
      }
    ],
    "answer": "Kumaran's present age is 3 years",
    "answerTa": "குமரனின் தற்போதைய வயது 3 ஆண்டுகள்",
    "answerMath": {
      "latex": "\\text{Present age} = 3\\text{ years}",
      "display": true,
      "fallback": "Kumaran's present age is 3 years"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Word problem reducing to pure quadratic x^2 - 9 = 0 with domain filtering."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 115 / PDF p. 121, Tamil printed p. 117 / PDF p. 123.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-3-example-3-37",
    "classNum": 10,
    "chapter": "3",
    "exercise": "3.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Algebra",
      "ta": "இயற்கணிதம்"
    },
    "label": {
      "en": "Example 3.37",
      "ta": "எடுத்துக்காட்டு 3.37"
    },
    "title": {
      "en": "Ladder Against a Wall (Pythagorean Quadratic Word Problem)",
      "ta": "சுவரில் சாய்ந்த ஏணி (பித்தாகரஸ் இருபடிச் சமன்பாட்டுக் கணக்கு)"
    },
    "q": {
      "en": "A ladder 17 feet long is leaning against a wall. If the ladder, vertical wall and the floor from the bottom of the wall to the ladder form a right triangle, find the height of the wall where the top of the ladder meets if the distance between bottom of the wall to bottom of the ladder is 7 feet less than the height of the wall.",
      "ta": "17 அடி நீளமுள்ள ஓர் ஏணி ஒரு சுவரின் மீது சாய்ந்துள்ளது. தரை, ஏணி மற்றும் செங்குத்துச் சுவர் மூன்றும் ஒரு செங்கோண முக்கோணத்தை உருவாக்குகின்றன. சுவரின் அடியிலிருந்து ஏணியின் அடி முனை வரை உள்ள தூரம் ஏணியின் மேல் முனை சுவரைத் தொடும் உயரத்தைவிட 7 அடி குறைவு எனில், சுவரின் உயரம் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let the height of the wall be AB = x feet, so the base distance is BC = (x - 7) feet and the hypotenuse (ladder) is AC = 17 feet; apply Pythagoras' theorem to form and solve a quadratic equation.",
        "ta": "விரைவுத் தீர்வு: சுவரின் உயரம் AB = x அடி எனக் கொண்டால், தரைத் தூரம் BC = (x - 7) அடி மற்றும் கர்ணம் (ஏணி) AC = 17 அடி ஆகும்; பித்தாகரஸ் தேற்றத்தைப் பயன்படுத்தி இருபடிச் சமன்பாடு அமைத்துத் தீர்க்கவும்.",
        "eq": "AC^2 = AB^2 + BC^2 => 17^2 = x^2 + (x - 7)^2",
        "math": {
          "latex": "AC^2 = AB^2 + BC^2 \\implies 17^2 = x^2 + (x - 7)^2",
          "display": true,
          "fallback": "AC^2 = AB^2 + BC^2 => 17^2 = x^2 + (x - 7)^2"
        }
      },
      {
        "en": "Expand and simplify into standard quadratic form, then divide by 2.",
        "ta": "விரித்துத் திட்ட இருபடிச் சமன்பாட்டு வடிவிற்குச் சுருக்கி, 2-ஆல் வகுக்கவும்.",
        "eq": "289 = x^2 + x^2 - 14x + 49 => 2x^2 - 14x - 240 = 0 => x^2 - 7x - 120 = 0",
        "math": {
          "latex": "\\begin{aligned} 289 &= x^2 + x^2 - 14x + 49 \\\\ 2x^2 - 14x - 240 &= 0 \\\\ x^2 - 7x - 120 &= 0 \\end{aligned}",
          "display": true,
          "fallback": "289 = x^2 + x^2 - 14x + 49 => 2x^2 - 14x - 240 = 0 => x^2 - 7x - 120 = 0"
        }
      },
      {
        "en": "Factor x^2 - 7x - 120 = (x - 15)(x + 8) = 0 and reject the negative root x = -8 since height must be positive.",
        "ta": "x^2 - 7x - 120 = (x - 15)(x + 8) = 0 எனக் காரணிப்படுத்தி, உயரம் குறை எண்ணாக இருக்க இயலாது என்பதால் x = -8-ஐ நீக்க x = 15 அடி கிடைக்கும்.",
        "eq": "(x - 15)(x + 8) = 0 => x = 15 or x = -8 => height AB = 15 feet",
        "math": {
          "latex": "(x - 15)(x + 8) = 0 \\implies x = 15 \\text{ or } x = -8 \\implies AB = 15\\text{ ft}",
          "display": true,
          "fallback": "(x - 15)(x + 8) = 0 => x = 15 or x = -8 => height AB = 15 feet"
        }
      },
      {
        "en": "Understand Deeply — The resulting side lengths (8, 15, 17) form a famous Pythagorean triple: 8^2 + 15^2 = 64 + 225 = 289 = 17^2, and 15 - 8 = 7 feet as required.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கிடைத்த பக்க நீளங்கள் (8, 15, 17) ஒரு பிரபலமான பித்தாகரஸ் மும்மை ஆகும்: 8^2 + 15^2 = 64 + 225 = 289 = 17^2 மற்றும் 15 - 8 = 7 அடி எனச் சரியாகப் பொருந்துகிறது.",
        "eq": "Pythagorean triple check: 8^2 + 15^2 = 64 + 225 = 289 = 17^2",
        "math": {
          "latex": "8^2 + 15^2 = 64 + 225 = 289 = 17^2\\;\\checkmark",
          "display": true,
          "fallback": "Pythagorean triple check: 8^2 + 15^2 = 64 + 225 = 289 = 17^2"
        }
      }
    ],
    "answer": "Height of the wall = 15 feet",
    "answerTa": "சுவரின் உயரம் = 15 அடி",
    "answerMath": {
      "latex": "\\text{Height of the wall} = 15\\text{ ft}",
      "display": true,
      "fallback": "Height of the wall = 15 feet"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Geometry word problem combining Pythagoras' theorem with quadratic factoring and root filtering."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 115 / PDF p. 121, Tamil printed p. 117 / PDF p. 123.",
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
