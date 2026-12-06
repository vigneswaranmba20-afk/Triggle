/* Class 10 · Chapter 3 · Algebra: TN SCERT 2025 Textbook Worked Examples 3.38–3.55 (Part B1).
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
      "id": "c10-3-example-3-38",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.38",
        "ta": "எடுத்துக்காட்டு 3.38"
      },
      "title": {
        "en": "Total Swans in a Flock",
        "ta": "கூட்டத்தில் உள்ள மொத்த அன்னங்கள்"
      },
      "q": {
        "en": "A flock of swans contained x² members. As clouds gathered, 10x swans went to a lake and one-eighth of the flock flew away to a garden. The remaining three pairs played in the water. Find the total number of swans.",
        "ta": "ஒரு கூட்டத்தில் x² அன்னங்கள் இருந்தன. மேகங்கள் திரண்டதால் 10x அன்னங்கள் ஏரிக்குச் சென்றன; கூட்டத்தின் எட்டில் ஒரு பங்கு தோட்டத்திற்குப் பறந்தன. மீதமுள்ள மூன்று ஜோடிகள் நீரில் விளையாடின எனில், மொத்த அன்னங்களின் எண்ணிக்கையைக் காண்க."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Account for every subgroup of the x² swans (lake, garden, and 3 pairs = 6 in the water), clear the fraction 1/8 to form a standard quadratic equation, solve for x, reject the negative root, and square x to get the total count.",
          "ta": "விரைவுத் தீர்வு: மொத்த x² அன்னங்களை ஏரி, தோட்டம் மற்றும் நீரில் உள்ள 3 ஜோடிகள் (= 6) எனப் பிரித்து சமன்பாடு அமைத்து, பின்னம் 1/8-ஐ நீக்கி இருபடிச் சமன்பாட்டைத் தீர்த்து, மிகை x-இன் வர்க்கத்தைக் காண்க.",
          "eq": "x^2 - 10x - (1/8)x^2 = 6 => (7/8)x^2 - 10x - 6 = 0 => 7x^2 - 80x - 48 = 0",
          "math": {
            "latex": "\\begin{aligned} x^2 - 10x - \\dfrac{1}{8}x^2 &= 6 \\\\ \\dfrac{7}{8}x^2 - 10x - 6 &= 0 \\\\ 7x^2 - 80x - 48 &= 0 \\end{aligned}",
            "display": true,
            "fallback": "x^2 - 10x - (1/8)x^2 = 6 => (7/8)x^2 - 10x - 6 = 0 => 7x^2 - 80x - 48 = 0"
          }
        },
        {
          "en": "Apply the quadratic formula to 7x² − 80x − 48 = 0 with a = 7, b = −80, and c = −48.",
          "ta": "a = 7, b = −80, c = −48 எனக் கொண்டு 7x² − 80x − 48 = 0 என்ற சமன்பாட்டிற்கு இருபடிச் சூத்திரத்தைப் பயன்படுத்தவும்.",
          "eq": "x = [80 ± sqrt((-80)^2 - 4(7)(-48))] / 14 = [80 ± sqrt(6400 + 1344)] / 14 = (80 ± 88) / 14",
          "math": {
            "latex": "\\begin{aligned} x &= \\dfrac{-(-80) \\pm \\sqrt{(-80)^2 - 4(7)(-48)}}{2(7)} \\\\ &= \\dfrac{80 \\pm \\sqrt{6400 + 1344}}{14} \\\\ &= \\dfrac{80 \\pm \\sqrt{7744}}{14} = \\dfrac{80 \\pm 88}{14} \\end{aligned}",
            "display": true,
            "fallback": "x = [80 ± sqrt((-80)^2 - 4(7)(-48))] / 14 = [80 ± sqrt(6400 + 1344)] / 14 = (80 ± 88) / 14"
          }
        },
        {
          "en": "Evaluate both roots, discard the negative fractional value because 10x must be a positive whole count of swans, and compute x².",
          "ta": "இரு மூலங்களையும் கணக்கிட்டு, அன்னங்களின் எண்ணிக்கை குறையாகவோ பின்னமாகவோ இருக்க முடியாது என்பதால் மிகை முழு எண் x = 12-ஐத் தேர்ந்தெடுத்து x²-ஐக் காண்க.",
          "eq": "x = 168/14 = 12 or x = -8/14 = -4/7 (rejected); Total swans = x^2 = 12^2 = 144",
          "math": {
            "latex": "\\begin{aligned} x &= \\dfrac{80 + 88}{14} = 12 \\quad \\text{or} \\quad x = \\dfrac{80 - 88}{14} = -\\dfrac{4}{7} \\; (\\text{rejected}) \\\\ \\text{Total swans} &= x^2 = 12^2 = 144 \\end{aligned}",
            "display": true,
            "fallback": "x = 168/14 = 12 or x = -8/14 = -4/7 (rejected); Total swans = x^2 = 12^2 = 144"
          }
        },
        {
          "en": "Understand Deeply — Notice that the question asks for the total flock size x², not just x. Checking each subgroup with 144 confirms the partition: 120 went to the lake, 18 flew to the garden, and 6 (3 pairs) stayed in the water.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கேள்வி x-ஐ அல்ல, மொத்த கூட்டமான x²-ஐக் கேட்கிறது. 144 அன்னங்களில் ஏரிக்கு 120, தோட்டத்திற்கு 18, நீரில் 6 எனக் கூட்டினால் 120 + 18 + 6 = 144 எனத் துல்லியமாகச் சரிபார்க்கப்படுகிறது.",
          "eq": "10(12) + (1/8)(144) + 6 = 120 + 18 + 6 = 144",
          "math": {
            "latex": "10(12) + \\dfrac{1}{8}(144) + 6 = 120 + 18 + 6 = 144\\;\\checkmark",
            "display": true,
            "fallback": "10(12) + (1/8)(144) + 6 = 120 + 18 + 6 = 144"
          }
        }
      ],
      "answer": "Total number of swans = 144",
      "answerTa": "மொத்த அன்னங்களின் எண்ணிக்கை = 144",
      "answerMath": {
        "latex": "\\text{Total number of swans} = 144",
        "display": true,
        "fallback": "Total number of swans = 144"
      },
      "difficulty": {
        "level": "medium",
        "basis": "Quadratic word problem with fractional coefficient, large discriminant (7744 = 88^2), and final step requiring x^2."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 115 / PDF p. 121, Tamil printed p. 117 / PDF p. 123.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-39",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.39",
        "ta": "எடுத்துக்காட்டு 3.39"
      },
      "title": {
        "en": "Average Speeds of Passenger and Express Trains",
        "ta": "பயணிகள் மற்றும் விரைவு தொடர்வண்டிகளின் சராசரி வேகங்கள்"
      },
      "q": {
        "en": "A passenger train takes 1 hour more than an express train to travel a distance of 240 km from Chennai to Virudhachalam. If the speed of the express train is 20 km/hr more than that of the passenger train, find the average speed of both trains.",
        "ta": "சென்னையிலிருந்து விருதாச்சலத்திற்கு 240 கி.மீ தூரத்தைக் கடக்க ஒரு பயணிகள் தொடர்வண்டிக்கு, ஒரு விரைவு தொடர்வண்டியைவிட 1 மணி நேரம் கூடுதலாகத் தேவைப்படுகிறது. விரைவு தொடர்வண்டியின் வேகம் பயணிகள் தொடர்வண்டியின் வேகத்தைவிட 20 கி.மீ/மணி அதிகம் எனில், இரு தொடர்வண்டிகளின் சராசரி வேகங்களைக் காண்க."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Let the passenger train's speed be x km/hr and the express train's speed be (x + 20) km/hr. Equate the difference of their travel times (distance / speed) to 1 hour and solve the resulting quadratic equation.",
          "ta": "விரைவுத் தீர்வு: பயணிகள் தொடர்வண்டியின் வேகம் x கி.மீ/மணி மற்றும் விரைவு தொடர்வண்டியின் வேகம் (x + 20) கி.மீ/மணி எனக் கொண்டு, இரு பயண நேரங்களின் வித்தியாசத்தை 1 மணிக்குச் சமப்படுத்தி இருபடிச் சமன்பாட்டைத் தீர்க்கவும்.",
          "eq": "240/x - 240/(x + 20) = 1",
          "math": {
            "latex": "\\dfrac{240}{x} - \\dfrac{240}{x + 20} = 1",
            "display": true,
            "fallback": "240/x - 240/(x + 20) = 1"
          }
        },
        {
          "en": "Combine the fractions over the common denominator x(x + 20) and rearrange into standard quadratic form.",
          "ta": "x(x + 20) என்ற பொதுப் பகுதியைக் கொண்டு பின்னங்களை இணைத்து திட்ட இருபடி வடிவிற்கு மாற்றவும்.",
          "eq": "240[(x + 20 - x) / (x(x + 20))] = 1 => 4800 = x^2 + 20x => x^2 + 20x - 4800 = 0",
          "math": {
            "latex": "\\begin{aligned} 240\\left(\\dfrac{(x + 20) - x}{x(x + 20)}\\right) &= 1 \\\\ \\dfrac{4800}{x^2 + 20x} &= 1 \\\\ x^2 + 20x - 4800 &= 0 \\end{aligned}",
            "display": true,
            "fallback": "240[(x + 20 - x) / (x(x + 20))] = 1 => 4800 = x^2 + 20x => x^2 + 20x - 4800 = 0"
          }
        },
        {
          "en": "Factorise x² + 20x − 4800 = 0 using the factor pair (+80, −60) and retain the positive speed.",
          "ta": "(+80, −60) என்ற காரணிகளைப் பயன்படுத்தி x² + 20x − 4800 = 0-ஐக் காரணிப்படுத்தி, வேகம் மிகையாக இருக்க வேண்டும் என்பதால் x = 60-ஐத் தேர்ந்தெடுக்கவும்.",
          "eq": "(x + 80)(x - 60) = 0 => x = 60 (rejecting x = -80); Express speed = 60 + 20 = 80 km/hr",
          "math": {
            "latex": "\\begin{aligned} (x + 80)(x - 60) &= 0 \\implies x = 60 \\; (\\text{rejecting } x = -80) \\\\ \\text{Passenger speed} &= 60\\text{ km/hr}, \\quad \\text{Express speed} = 60 + 20 = 80\\text{ km/hr} \\end{aligned}",
            "display": true,
            "fallback": "(x + 80)(x - 60) = 0 => x = 60 (rejecting x = -80); Express speed = 60 + 20 = 80 km/hr"
          }
        },
        {
          "en": "Understand Deeply — Because speed and time are inversely related for a fixed 240 km trip, the slower train (60 km/hr) takes 4 hours while the faster train (80 km/hr) takes 3 hours, matching the 1-hour difference exactly.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — 240 கி.மீ என்ற மாறாத தூரத்திற்கு வேகமும் நேரமும் எதிர்விகிதத்தில் உள்ளதால், 60 கி.மீ/மணி வேகத்திற்கு 4 மணியும் 80 கி.மீ/மணி வேகத்திற்கு 3 மணியும் ஆகிறது; வித்தியாசம் சரியாக 1 மணி நேரம்.",
          "eq": "240/60 - 240/80 = 4 - 3 = 1 hr",
          "math": {
            "latex": "\\dfrac{240}{60} - \\dfrac{240}{80} = 4 - 3 = 1\\text{ hr}\\;\\checkmark",
            "display": true,
            "fallback": "240/60 - 240/80 = 4 - 3 = 1 hr"
          }
        }
      ],
      "answer": "Passenger train = 60 km/hr, Express train = 80 km/hr",
      "answerTa": "பயணிகள் தொடர்வண்டி = 60 கி.மீ/மணி, விரைவு தொடர்வண்டி = 80 கி.மீ/மணி",
      "answerMath": {
        "latex": "\\text{Passenger train} = 60\\text{ km/hr},\\quad \\text{Express train} = 80\\text{ km/hr}",
        "display": true,
        "fallback": "Passenger train = 60 km/hr, Express train = 80 km/hr"
      },
      "difficulty": {
        "level": "medium",
        "basis": "Rational speed-time-distance equation reducing to a factorisable quadratic with sign filtering."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 116 / PDF p. 122, Tamil printed p. 118 / PDF p. 124.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-40",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.40",
        "ta": "எடுத்துக்காட்டு 3.40"
      },
      "title": {
        "en": "Nature of Roots Using the Discriminant",
        "ta": "தன்மைகாட்டி மூலம் மூலங்களின் தன்மை காணுதல்"
      },
      "q": {
        "en": "Determine the nature of roots for the following quadratic equations: (i) x² − x − 20 = 0 (ii) 9x² − 24x + 16 = 0 (iii) 2x² − 2x + 9 = 0.",
        "ta": "பின்வரும் இருபடிச் சமன்பாடுகளின் மூலங்களின் தன்மையைக் காண்க: (i) x² − x − 20 = 0 (ii) 9x² − 24x + 16 = 0 (iii) 2x² − 2x + 9 = 0."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: For each quadratic ax² + bx + c = 0, compute the discriminant Δ = b² − 4ac and classify the roots by the sign of Δ (Δ > 0: real and unequal; Δ = 0: real and equal; Δ < 0: no real roots).",
          "ta": "விரைவுத் தீர்வு: ஒவ்வொரு ax² + bx + c = 0 சமன்பாட்டிற்கும் தன்மைகாட்டி Δ = b² − 4ac-ஐக் கணக்கிட்டு, அதன் குறியின் அடிப்படையில் மூலங்களின் தன்மையைத் தீர்மானிக்கவும்.",
          "eq": "Delta = b^2 - 4ac: > 0 (real & unequal), = 0 (real & equal), < 0 (no real roots)",
          "math": {
            "latex": "\\Delta = b^2 - 4ac \\implies \\begin{cases} \\Delta > 0 & \\text{real and unequal} \\\\ \\Delta = 0 & \\text{real and equal} \\\\ \\Delta < 0 & \\text{no real roots} \\end{cases}",
            "display": true,
            "fallback": "Delta = b^2 - 4ac: > 0 (real & unequal), = 0 (real & equal), < 0 (no real roots)"
          }
        },
        {
          "en": "Compute Δ for part (i) x² − x − 20 = 0 and part (ii) 9x² − 24x + 16 = 0.",
          "ta": "(i) x² − x − 20 = 0 மற்றும் (ii) 9x² − 24x + 16 = 0 ஆகியவற்றிற்கு Δ-ஐக் கணக்கிடவும்.",
          "eq": "(i) a=1, b=-1, c=-20 => Delta = (-1)^2 - 4(1)(-20) = 81 > 0; (ii) a=9, b=-24, c=16 => Delta = (-24)^2 - 4(9)(16) = 576 - 576 = 0",
          "math": {
            "latex": "\\begin{aligned} \\text{(i) } \\Delta &= (-1)^2 - 4(1)(-20) = 1 + 80 = 81 > 0 \\implies \\text{real and unequal} \\\\ \\text{(ii) } \\Delta &= (-24)^2 - 4(9)(16) = 576 - 576 = 0 \\implies \\text{real and equal} \\end{aligned}",
            "display": true,
            "fallback": "(i) a=1, b=-1, c=-20 => Delta = (-1)^2 - 4(1)(-20) = 81 > 0; (ii) a=9, b=-24, c=16 => Delta = (-24)^2 - 4(9)(16) = 576 - 576 = 0"
          }
        },
        {
          "en": "Compute Δ for part (iii) 2x² − 2x + 9 = 0.",
          "ta": "(iii) 2x² − 2x + 9 = 0 என்பதற்கு Δ-ஐக் கணக்கிடவும்.",
          "eq": "(iii) a=2, b=-2, c=9 => Delta = (-2)^2 - 4(2)(9) = 4 - 72 = -68 < 0 => no real roots",
          "math": {
            "latex": "\\text{(iii) } \\Delta = (-2)^2 - 4(2)(9) = 4 - 72 = -68 < 0 \\implies \\text{no real roots}",
            "display": true,
            "fallback": "(iii) a=2, b=-2, c=9 => Delta = (-2)^2 - 4(2)(9) = 4 - 72 = -68 < 0 => no real roots"
          }
        },
        {
          "en": "Understand Deeply — In the quadratic formula, Δ sits inside √Δ: a positive value produces two distinct real roots (here 81 = 9² even gives rational roots 5 and −4), zero collapses both roots into a single repeated root (4/3 for (3x − 4)² = 0), and a negative value has no real square root.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இருபடிச் சூத்திரத்தில் Δ ஆனது √Δ-இன் உள்ளே உள்ளது: Δ = 81 > 0 என்பதால் இரு வெவ்வேறு மெய் மூலங்கள் (5, −4), Δ = 0 என்பதால் (3x − 4)² = 0 என ஒரே சம மூலம் (4/3), மற்றும் Δ = −68 < 0 என்பதால் மெய் மூலங்கள் இல்லை.",
          "eq": "(i) (x - 5)(x + 4) = 0; (ii) (3x - 4)^2 = 0; (iii) 2(x - 1/2)^2 + 17/2 > 0",
          "math": {
            "latex": "\\begin{aligned} \\text{(i) } & (x - 5)(x + 4) = 0 \\\\ \\text{(ii) } & (3x - 4)^2 = 0 \\\\ \\text{(iii) } & 2\\left(x - \\dfrac{1}{2}\\right)^2 + \\dfrac{17}{2} > 0 \\; \\forall x \\in \\mathbb{R} \\end{aligned}",
            "display": true,
            "fallback": "(i) (x - 5)(x + 4) = 0; (ii) (3x - 4)^2 = 0; (iii) 2(x - 1/2)^2 + 17/2 > 0"
          }
        }
      ],
      "answer": "(i) Real and unequal roots; (ii) Real and equal roots; (iii) No real roots",
      "answerTa": "(i) மெய் மற்றும் சமமில்லாத மூலங்கள்; (ii) மெய் மற்றும் சமமான மூலங்கள்; (iii) மெய் மூலங்கள் இல்லை",
      "answerMath": {
        "latex": "\\begin{aligned} \\text{(i) } & \\Delta = 81 > 0 \\; (\\text{real and unequal}) \\\\ \\text{(ii) } & \\Delta = 0 \\; (\\text{real and equal}) \\\\ \\text{(iii) } & \\Delta = -68 < 0 \\; (\\text{no real roots}) \\end{aligned}",
        "display": true,
        "fallback": "(i) Real and unequal roots; (ii) Real and equal roots; (iii) No real roots"
      },
      "difficulty": {
        "level": "easy",
        "basis": "Direct evaluation of the discriminant b^2 - 4ac across all three sign cases."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 117 / PDF p. 123, Tamil printed p. 119 / PDF p. 125.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-41",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.41",
        "ta": "எடுத்துக்காட்டு 3.41"
      },
      "title": {
        "en": "Finding Parameter k from Root Conditions",
        "ta": "மூலங்களின் தன்மையிலிருந்து k-இன் மதிப்பு காணுதல்"
      },
      "q": {
        "en": "(i) Find the values of k for which the quadratic equation kx² − (8k + 4)x + 81 = 0 has real and equal roots. (ii) Find the values of k such that the quadratic equation (k + 9)x² + (k + 1)x + 1 = 0 has no real roots.",
        "ta": "(i) kx² − (8k + 4)x + 81 = 0 என்ற இருபடிச் சமன்பாட்டின் மூலங்கள் மெய் மற்றும் சமம் எனில், k-இன் மதிப்புகளைக் காண்க. (ii) (k + 9)x² + (k + 1)x + 1 = 0 என்ற இருபடிச் சமன்பாட்டிற்கு மெய் மூலங்கள் இல்லை எனில், k-இன் மதிப்புகளைக் காண்க."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Set Δ = 0 in part (i) to get a quadratic equation in k, and set Δ < 0 in part (ii) to get a quadratic inequality in k.",
          "ta": "விரைவுத் தீர்வு: (i)-இல் மெய் மற்றும் சம மூலங்களுக்கு Δ = 0 எனவும், (ii)-இல் மெய் மூலங்கள் இல்லாததற்கு Δ < 0 எனவும் அமைத்து k-க்குத் தீர்வு காண்க.",
          "eq": "(i) b^2 - 4ac = 0; (ii) b^2 - 4ac < 0",
          "math": {
            "latex": "\\text{(i) } \\Delta = b^2 - 4ac = 0, \\qquad \\text{(ii) } \\Delta = b^2 - 4ac < 0",
            "display": true,
            "fallback": "(i) b^2 - 4ac = 0; (ii) b^2 - 4ac < 0"
          }
        },
        {
          "en": "For (i), substitute a = k, b = −(8k + 4), c = 81 into Δ = 0, simplify by dividing by 4, and factorise.",
          "ta": "(i)-இல் a = k, b = −(8k + 4), c = 81 ஆகியவற்றை Δ = 0-இல் பிரதியிட்டு 4-ஆல் வகுத்துக் காரணிப்படுத்தவும்.",
          "eq": "[-(8k + 4)]^2 - 4(k)(81) = 0 => 64k^2 + 64k + 16 - 324k = 0 => 64k^2 - 260k + 16 = 0 => 16k^2 - 65k + 4 = 0 => (16k - 1)(k - 4) = 0 => k = 1/16 or k = 4",
          "math": {
            "latex": "\\begin{aligned} [-(8k + 4)]^2 - 4(k)(81) &= 0 \\\\ 64k^2 + 64k + 16 - 324k &= 0 \\\\ 64k^2 - 260k + 16 &= 0 \\\\ 16k^2 - 65k + 4 &= 0 \\\\ (16k - 1)(k - 4) &= 0 \\implies k = \\dfrac{1}{16} \\text{ or } k = 4 \\end{aligned}",
            "display": true,
            "fallback": "[-(8k + 4)]^2 - 4(k)(81) = 0 => 64k^2 + 64k + 16 - 324k = 0 => 64k^2 - 260k + 16 = 0 => 16k^2 - 65k + 4 = 0 => (16k - 1)(k - 4) = 0 => k = 1/16 or k = 4"
          }
        },
        {
          "en": "For (ii), substitute a = k + 9, b = k + 1, c = 1 into Δ < 0, factorise the quadratic in k, and write the open interval between the two critical values.",
          "ta": "(ii)-இல் a = k + 9, b = k + 1, c = 1 ஆகியவற்றை Δ < 0-இல் பிரதியிட்டு காரணிப்படுத்தி, இரு எல்லை மதிப்புகளுக்கு இடைப்பட்ட திறந்த இடைவெளியை எழுதவும்.",
          "eq": "(k + 1)^2 - 4(k + 9)(1) < 0 => k^2 + 2k + 1 - 4k - 36 < 0 => k^2 - 2k - 35 < 0 => (k + 5)(k - 7) < 0 => -5 < k < 7",
          "math": {
            "latex": "\\begin{aligned} (k + 1)^2 - 4(k + 9)(1) &< 0 \\\\ k^2 + 2k + 1 - 4k - 36 &< 0 \\\\ k^2 - 2k - 35 &< 0 \\\\ (k + 5)(k - 7) &< 0 \\implies -5 < k < 7 \\end{aligned}",
            "display": true,
            "fallback": "(k + 1)^2 - 4(k + 9)(1) < 0 => k^2 + 2k + 1 - 4k - 36 < 0 => k^2 - 2k - 35 < 0 => (k + 5)(k - 7) < 0 => -5 < k < 7"
          }
        },
        {
          "en": "Understand Deeply — An upward-opening quadratic (k + 5)(k − 7) is negative strictly between its roots −5 and 7. Also verify leading coefficients stay nonzero: k = 1/16, 4 are both nonzero in (i), and k = −9 lies outside (−5, 7) in (ii).",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (k + 5)(k − 7) என்ற மேல்நோக்கிய பரவளையம் அதன் மூலங்களான −5 மற்றும் 7-க்கு இடையில் மட்டுமே குறை மதிப்பைப் பெறும். மேலும் (i)-இல் k ≠ 0 மற்றும் (ii)-இல் k = −9 என்பது (−5, 7)-க்கு வெளியே உள்ளதால் இருபடித் தன்மை பாதுகாக்கப்படுகிறது.",
          "eq": "k = 0 in (-5, 7): 9x^2 + x + 1 = 0 has Delta = 1 - 36 = -35 < 0",
          "math": {
            "latex": "\\text{Test } k = 0 \\in (-5, 7): \\quad 9x^2 + x + 1 = 0 \\implies \\Delta = 1 - 36 = -35 < 0\\;\\checkmark",
            "display": true,
            "fallback": "k = 0 in (-5, 7): 9x^2 + x + 1 = 0 has Delta = 1 - 36 = -35 < 0"
          }
        }
      ],
      "answer": "(i) k = 1/16 or k = 4; (ii) -5 < k < 7",
      "answerTa": "(i) k = 1/16 அல்லது k = 4; (ii) -5 < k < 7",
      "answerMath": {
        "latex": "\\text{(i) } k = \\dfrac{1}{16} \\text{ or } k = 4; \\qquad \\text{(ii) } -5 < k < 7",
        "display": true,
        "fallback": "(i) k = 1/16 or k = 4; (ii) -5 < k < 7"
      },
      "difficulty": {
        "level": "medium",
        "basis": "Requires solving both a discriminant equation and a quadratic sign inequality for parameter k."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 118 / PDF p. 124, Tamil printed p. 120 / PDF p. 126.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-42",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.42",
        "ta": "எடுத்துக்காட்டு 3.42"
      },
      "title": {
        "en": "Discriminant Proof for a Parametric Quadratic",
        "ta": "அளவுரு இருபடிச் சமன்பாட்டின் தன்மைகாட்டி நிரூபணம்"
      },
      "q": {
        "en": "Prove that the equation x²(p² + q²) + 2x(pr + qs) + (r² + s²) = 0 has no real roots (when ps ≠ qr). If ps = qr, then show that the roots are real and equal.",
        "ta": "x²(p² + q²) + 2x(pr + qs) + (r² + s²) = 0 என்ற சமன்பாட்டிற்கு மெய் மூலங்கள் இல்லை (ps ≠ qr எனில்) எனக் காட்டுக. மேலும் ps = qr எனில், மூலங்கள் மெய்யானவை மற்றும் சமம் என நிறுவுக."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Identify a = p² + q², b = 2(pr + qs), and c = r² + s², expand the discriminant Δ = b² − 4ac, and group the surviving terms as −4 times a perfect square.",
          "ta": "விரைவுத் தீர்வு: a = p² + q², b = 2(pr + qs), c = r² + s² எனக் கொண்டு Δ = b² − 4ac-ஐ விரிவாக்கி, எஞ்சும் உறுப்புகளை −4 பெருக்கல் ஒரு முழு வர்க்கமாக எழுதவும்.",
          "eq": "a = p^2 + q^2, b = 2(pr + qs), c = r^2 + s^2; Delta = [2(pr + qs)]^2 - 4(p^2 + q^2)(r^2 + s^2)",
          "math": {
            "latex": "\\begin{aligned} a &= p^2 + q^2, \\quad b = 2(pr + qs), \\quad c = r^2 + s^2 \\\\ \\Delta &= [2(pr + qs)]^2 - 4(p^2 + q^2)(r^2 + s^2) \\end{aligned}",
            "display": true,
            "fallback": "a = p^2 + q^2, b = 2(pr + qs), c = r^2 + s^2; Delta = [2(pr + qs)]^2 - 4(p^2 + q^2)(r^2 + s^2)"
          }
        },
        {
          "en": "Expand both products inside the common factor 4, cancel p²r² and q²s², and factor out −1 to reveal (ps − qr)².",
          "ta": "பொதுக் காரணி 4-ஐ வெளியில் எடுத்து இரு பெருக்கல்களையும் விரிவாக்கி, p²r² மற்றும் q²s² உறுப்புகளை நீக்கி −4(ps − qr)² எனச் சுருக்கவும்.",
          "eq": "Delta = 4[p^2r^2 + 2pqrs + q^2s^2 - p^2r^2 - p^2s^2 - q^2r^2 - q^2s^2] = -4(p^2s^2 - 2pqrs + q^2r^2) = -4(ps - qr)^2",
          "math": {
            "latex": "\\begin{aligned} \\Delta &= 4\\left[(p^2r^2 + 2pqrs + q^2s^2) - (p^2r^2 + p^2s^2 + q^2r^2 + q^2s^2)\\right] \\\\ &= 4(-p^2s^2 + 2pqrs - q^2r^2) \\\\ &= -4(ps - qr)^2 \\end{aligned}",
            "display": true,
            "fallback": "Delta = 4[p^2r^2 + 2pqrs + q^2s^2 - p^2r^2 - p^2s^2 - q^2r^2 - q^2s^2] = -4(p^2s^2 - 2pqrs + q^2r^2) = -4(ps - qr)^2"
          }
        },
        {
          "en": "When p² + q² > 0 this is a quadratic. If ps ≠ qr, then Δ < 0 and there are no real roots. If ps = qr, then Δ = 0 and the two roots coincide.",
          "ta": "p² + q² > 0 எனில் இது இருபடிச் சமன்பாடு. ps ≠ qr எனில் Δ < 0; மெய் மூலங்கள் இல்லை. ps = qr எனில் Δ = 0; இரண்டு மூலங்களும் சமம்.",
          "eq": "If ps != qr, (ps - qr)^2 > 0 => Delta < 0 (no real roots); if ps = qr, Delta = 0 (real and equal roots)",
          "math": {
            "latex": "\\begin{aligned} ps \\neq qr &\\implies (ps - qr)^2 > 0 \\implies \\Delta = -4(ps - qr)^2 < 0 \\; (\\text{no real roots}) \\\\ ps = qr &\\implies \\Delta = -4(0)^2 = 0 \\; (\\text{real and equal roots}) \\end{aligned}",
            "display": true,
            "fallback": "If ps != qr, (ps - qr)^2 > 0 => Delta < 0 (no real roots); if ps = qr, Delta = 0 (real and equal roots)"
          }
        },
        {
          "en": "Understand Deeply — The left side is a sum of squares. It vanishes only if px + r and qx + s both vanish. Multiply the first equation by q and the second by p to get qr = ps without dividing by either coefficient. If p = q = 0, the equation is r² + s² = 0, so every real x works when r = s = 0 and otherwise none works.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இடப்பக்கம் இரு வர்க்கங்களின் கூடுதல். px + r, qx + s இரண்டும் பூச்சியமானால் மட்டுமே அது பூச்சியம். முதல் சமன்பாட்டை q-ஆலும் இரண்டாவதை p-ஆலும் பெருக்கினால் வகுத்தலின்றி qr = ps கிடைக்கும். p = q = 0 எனில் சமன்பாடு r² + s² = 0. r = s = 0 எனில் எல்லா மெய்யெண்களும் தீர்வுகள்; இல்லையெனில் தீர்வு இல்லை.",
          "eq": "x^2(p^2 + q^2) + 2x(pr + qs) + (r^2 + s^2) = (px + r)^2 + (qx + s)^2 = 0",
          "math": {
            "latex": "x^2(p^2 + q^2) + 2x(pr + qs) + (r^2 + s^2) = (px + r)^2 + (qx + s)^2 = 0",
            "display": true,
            "fallback": "x^2(p^2 + q^2) + 2x(pr + qs) + (r^2 + s^2) = (px + r)^2 + (qx + s)^2 = 0"
          }
        }
      ],
      "answer": "For p² + q² > 0, the roots are real and equal if ps = qr. Otherwise there are no real roots.",
      "answerTa": "p² + q² > 0 எனில், ps = qr ஆகும்போது மெய் மற்றும் சம மூலங்கள் உள்ளன. மற்றபடி மெய் மூலங்கள் இல்லை.",
      "answerMath": {
        "latex": "\\begin{aligned}p^2+q^2&>0,\\quad\\Delta=-4(ps-qr)^2\\\\ ps\\ne qr&\\implies\\Delta<0\\\\ ps=qr&\\implies\\Delta=0\\end{aligned}",
        "display": true,
        "fallback": "For p² + q² > 0, the roots are real and equal if ps = qr. Otherwise there are no real roots."
      },
      "difficulty": {
        "level": "difficult",
        "basis": "Symbolic multi-variable discriminant proof requiring algebraic cancellation and perfect-square recognition."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 118 / PDF p. 124, Tamil printed p. 120 / PDF p. 126.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-43",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.43",
        "ta": "எடுத்துக்காட்டு 3.43"
      },
      "title": {
        "en": "Finding Constant k from Difference of Roots",
        "ta": "மூலங்களின் வித்தியாசத்திலிருந்து k காணுதல்"
      },
      "q": {
        "en": "If the difference between the roots of the equation x² − 13x + k = 0 is 17, find the value of k.",
        "ta": "x² − 13x + k = 0 என்ற சமன்பாட்டின் மூலங்களின் வித்தியாசம் 17 எனில், k-இன் மதிப்பைக் காண்க."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Let α and β be the roots. Combine Vieta's sum relation α + β = 13 with the given difference α − β = 17 to find α and β, then compute k = αβ.",
          "ta": "விரைவுத் தீர்வு: α, β ஆகியவை மூலங்கள் என்க. மூலங்களின் கூடுதல் α + β = 13 மற்றும் வித்தியாசம் α − β = 17 ஆகிய இரு சமன்பாடுகளைத் தீர்த்து α, β-ஐக் கண்டு, k = αβ-ஐக் கணக்கிடவும்.",
          "eq": "a = 1, b = -13, c = k => alpha + beta = 13 (1); alpha - beta = 17 (2); alpha*beta = k",
          "math": {
            "latex": "\\begin{aligned} \\alpha + \\beta &= -\\dfrac{b}{a} = 13 && \\cdots (1) \\\\ \\alpha - \\beta &= 17 && \\cdots (2) \\\\ \\alpha\\beta &= \\dfrac{c}{a} = k && \\cdots (3) \\end{aligned}",
            "display": true,
            "fallback": "a = 1, b = -13, c = k => alpha + beta = 13 (1); alpha - beta = 17 (2); alpha*beta = k"
          }
        },
        {
          "en": "Add equations (1) and (2) to eliminate β and find α, then substitute back into (1) to get β.",
          "ta": "(1) மற்றும் (2)-ஐக் கூட்டி α-ஐக் கண்டு, அதை (1)-இல் பிரதியிட்டு β-ஐப் பெறுக.",
          "eq": "2*alpha = 30 => alpha = 15; 15 + beta = 13 => beta = -2",
          "math": {
            "latex": "\\begin{aligned} (1) + (2): \\quad 2\\alpha &= 30 \\implies \\alpha = 15 \\\\ 15 + \\beta &= 13 \\implies \\beta = -2 \\end{aligned}",
            "display": true,
            "fallback": "2*alpha = 30 => alpha = 15; 15 + beta = 13 => beta = -2"
          }
        },
        {
          "en": "Multiply the two roots to obtain k = αβ.",
          "ta": "இரு மூலங்களையும் பெருக்கி k = αβ-இன் மதிப்பைக் காண்க.",
          "eq": "k = alpha * beta = 15 * (-2) = -30",
          "math": {
            "latex": "k = \\alpha\\beta = 15 \\times (-2) = -30",
            "display": true,
            "fallback": "k = alpha * beta = 15 * (-2) = -30"
          }
        },
        {
          "en": "Understand Deeply — You can also find k directly without finding individual roots using the identity (α − β)² = (α + β)² − 4αβ: 17² = 13² − 4k gives 289 = 169 − 4k, so 4k = −120 and k = −30.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனித்தனி மூலங்களைக் காணாமலேயே (α − β)² = (α + β)² − 4αβ என்ற முற்றொருமையால் 17² = 13² − 4k ⇒ 4k = −120 ⇒ k = −30 என நேரடியாகவும் பெறலாம்.",
          "eq": "(alpha - beta)^2 = (alpha + beta)^2 - 4*alpha*beta => 289 = 169 - 4k => k = -30",
          "math": {
            "latex": "(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta \\implies 289 = 169 - 4k \\implies k = -30\\;\\checkmark",
            "display": true,
            "fallback": "(alpha - beta)^2 = (alpha + beta)^2 - 4*alpha*beta => 289 = 169 - 4k => k = -30"
          }
        }
      ],
      "answer": "k = -30",
      "answerTa": "k = -30",
      "answerMath": {
        "latex": "k = -30",
        "display": true,
        "fallback": "k = -30"
      },
      "difficulty": {
        "level": "easy",
        "basis": "Straightforward linear system using Vieta's sum and product of roots."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 120 / PDF p. 126, Tamil printed p. 122 / PDF p. 128.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-44",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.44",
        "ta": "எடுத்துக்காட்டு 3.44"
      },
      "title": {
        "en": "Symmetric and Power Expressions of Roots",
        "ta": "மூலங்களின் சமச்சீர் மற்றும் அடுக்குக் கோவைகள்"
      },
      "q": {
        "en": "If α and β are the roots of x² + 7x + 10 = 0, find the values of: (i) α − β (ii) α² + β² (iii) α³ − β³ (iv) α⁴ + β⁴ (v) α/β + β/α (vi) α²/β + β²/α.",
        "ta": "x² + 7x + 10 = 0 என்ற சமன்பாட்டின் மூலங்கள் α மற்றும் β எனில், பின்வருவனவற்றின் மதிப்புகளைக் காண்க: (i) α − β (ii) α² + β² (iii) α³ − β³ (iv) α⁴ + β⁴ (v) α/β + β/α (vi) α²/β + β²/α."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Read off the sum α + β = −7 and product αβ = 10 from x² + 7x + 10 = 0, then rewrite all six target expressions in terms of (α + β), (α − β), and αβ.",
          "ta": "விரைவுத் தீர்வு: x² + 7x + 10 = 0-இலிருந்து α + β = −7 மற்றும் αβ = 10 எனக் கண்டறிந்து, ஆறு கோவைகளையும் (α + β), (α − β), αβ வடிவில் மாற்றி மதிப்பு காண்க.",
          "eq": "a = 1, b = 7, c = 10 => alpha + beta = -7, alpha*beta = 10",
          "math": {
            "latex": "\\alpha + \\beta = -\\dfrac{7}{1} = -7, \\qquad \\alpha\\beta = \\dfrac{10}{1} = 10",
            "display": true,
            "fallback": "a = 1, b = 7, c = 10 => alpha + beta = -7, alpha*beta = 10"
          }
        },
        {
          "en": "Evaluate parts (i), (ii), and (iii) using algebraic identities (taking α > β so α − β > 0).",
          "ta": "இயற்கணித முற்றொருமைகளைப் பயன்படுத்தி (α > β எனக் கொண்டு) (i), (ii), (iii) ஆகியவற்றின் மதிப்புகளைக் காண்க.",
          "eq": "(i) alpha - beta = sqrt((-7)^2 - 4(10)) = sqrt(9) = 3; (ii) alpha^2 + beta^2 = (-7)^2 - 2(10) = 29; (iii) alpha^3 - beta^3 = 3^3 + 3(10)(3) = 117",
          "math": {
            "latex": "\\begin{aligned} \\text{(i) } \\alpha - \\beta &= \\sqrt{(\\alpha + \\beta)^2 - 4\\alpha\\beta} = \\sqrt{(-7)^2 - 4(10)} = \\sqrt{9} = 3 \\\\ \\text{(ii) } \\alpha^2 + \\beta^2 &= (\\alpha + \\beta)^2 - 2\\alpha\\beta = (-7)^2 - 2(10) = 29 \\\\ \\text{(iii) } \\alpha^3 - \\beta^3 &= (\\alpha - \\beta)^3 + 3\\alpha\\beta(\\alpha - \\beta) = 3^3 + 3(10)(3) = 27 + 90 = 117 \\end{aligned}",
            "display": true,
            "fallback": "(i) alpha - beta = sqrt((-7)^2 - 4(10)) = sqrt(9) = 3; (ii) alpha^2 + beta^2 = (-7)^2 - 2(10) = 29; (iii) alpha^3 - beta^3 = 3^3 + 3(10)(3) = 117"
          }
        },
        {
          "en": "Evaluate parts (iv), (v), and (vi) by reusing α² + β² = 29 and the sum-of-cubes identity α³ + β³ = (α + β)³ − 3αβ(α + β).",
          "ta": "α² + β² = 29 மற்றும் α³ + β³ = (α + β)³ − 3αβ(α + β) ஆகியவற்றைப் பயன்படுத்தி (iv), (v), (vi) மதிப்புகளைக் கணக்கிடவும்.",
          "eq": "(iv) alpha^4 + beta^4 = 29^2 - 2(10^2) = 641; (v) (alpha^2 + beta^2)/(alpha*beta) = 29/10; (vi) (alpha^3 + beta^3)/(alpha*beta) = [(-7)^3 - 3(10)(-7)]/10 = -133/10",
          "math": {
            "latex": "\\begin{aligned} \\text{(iv) } \\alpha^4 + \\beta^4 &= (\\alpha^2 + \\beta^2)^2 - 2(\\alpha\\beta)^2 = 29^2 - 2(10)^2 = 841 - 200 = 641 \\\\ \\text{(v) } \\dfrac{\\alpha}{\\beta} + \\dfrac{\\beta}{\\alpha} &= \\dfrac{\\alpha^2 + \\beta^2}{\\alpha\\beta} = \\dfrac{29}{10} \\\\ \\text{(vi) } \\dfrac{\\alpha^2}{\\beta} + \\dfrac{\\beta^2}{\\alpha} &= \\dfrac{\\alpha^3 + \\beta^3}{\\alpha\\beta} = \\dfrac{(\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)}{\\alpha\\beta} = \\dfrac{-343 + 210}{10} = -\\dfrac{133}{10} \\end{aligned}",
            "display": true,
            "fallback": "(iv) alpha^4 + beta^4 = 29^2 - 2(10^2) = 641; (v) (alpha^2 + beta^2)/(alpha*beta) = 29/10; (vi) (alpha^3 + beta^3)/(alpha*beta) = [(-7)^3 - 3(10)(-7)]/10 = -133/10"
          }
        },
        {
          "en": "Understand Deeply — Factoring gives roots −2 and −5. The textbook takes α = −2 and β = −5. If the labels are reversed, the two differences in (i) and (iii) change sign. The other four expressions have the same value in either order.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — காரணிப்படுத்தினால் −2, −5 ஆகிய மூலங்கள் கிடைக்கும். பாடநூல் α = −2, β = −5 என எடுக்கிறது. பெயர்களை மாற்றினால் (i), (iii) ஆகிய இரு வேறுபாடுகளின் குறி மாறும். மற்ற நான்கு கோவைகளின் மதிப்புகள் மாறாது.",
          "eq": "alpha = -2, beta = -5 => alpha - beta = 3, (-2)^2 + (-5)^2 = 29, (-2)^3 - (-5)^3 = -8 + 125 = 117",
          "math": {
            "latex": "\\alpha = -2, \\; \\beta = -5 \\implies \\alpha - \\beta = 3, \\; (-2)^2 + (-5)^2 = 29, \\; (-2)^3 - (-5)^3 = 117\\;\\checkmark",
            "display": true,
            "fallback": "alpha = -2, beta = -5 => alpha - beta = 3, (-2)^2 + (-5)^2 = 29, (-2)^3 - (-5)^3 = -8 + 125 = 117"
          }
        }
      ],
      "answer": "(i) ±3, (ii) 29, (iii) ±117 with the sign in (i), (iv) 641, (v) 29/10, (vi) −133/10.",
      "answerTa": "(i) ±3, (ii) 29, (iii) (i)-இல் உள்ள அதே குறியுடன் ±117, (iv) 641, (v) 29/10, (vi) −133/10.",
      "answerMath": {
        "latex": "\\begin{aligned}&\\text{(i) }\\pm3,\\quad\\text{(ii) }29,\\quad\\text{(iii) }\\pm117\\\\ &\\text{(iv) }641,\\quad\\text{(v) }\\tfrac{29}{10},\\quad\\text{(vi) }-\\tfrac{133}{10}\\end{aligned}",
        "display": true,
        "fallback": "(i) ±3, (ii) 29, (iii) ±117 with the sign in (i), (iv) 641, (v) 29/10, (vi) −133/10."
      },
      "difficulty": {
        "level": "medium",
        "basis": "Multi-part application of symmetric polynomial identities built from Vieta's relations."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 120 / PDF p. 126, Tamil printed p. 122 / PDF p. 128.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-45",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.45",
        "ta": "எடுத்துக்காட்டு 3.45"
      },
      "title": {
        "en": "Rational Symmetric Expressions of Quadratic Roots",
        "ta": "இருபடி மூலங்களின் விகிதமுறு சமச்சீர் கோவைகள்"
      },
      "q": {
        "en": "If α and β are the roots of the equation 3x² + 7x − 2 = 0, find the values of: (i) α/β + β/α (ii) α²/β + β²/α.",
        "ta": "3x² + 7x − 2 = 0 என்ற சமன்பாட்டின் மூலங்கள் α மற்றும் β எனில், பின்வருவனவற்றின் மதிப்புகளைக் காண்க: (i) α/β + β/α (ii) α²/β + β²/α."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Extract α + β = −7/3 and αβ = −2/3 from 3x² + 7x − 2 = 0, express both fractions over the common denominator αβ, and substitute using power-sum identities.",
          "ta": "விரைவுத் தீர்வு: 3x² + 7x − 2 = 0-இலிருந்து α + β = −7/3 மற்றும் αβ = −2/3 என எடுத்து, இரு கோவைகளையும் பொதுப் பகுதி αβ-இல் மாற்றி அடுக்கு-கூடுதல் முற்றொருமைகளில் பிரதியிடவும்.",
          "eq": "a = 3, b = 7, c = -2 => alpha + beta = -7/3, alpha*beta = -2/3",
          "math": {
            "latex": "\\alpha + \\beta = -\\dfrac{7}{3}, \\qquad \\alpha\\beta = -\\dfrac{2}{3}",
            "display": true,
            "fallback": "a = 3, b = 7, c = -2 => alpha + beta = -7/3, alpha*beta = -2/3"
          }
        },
        {
          "en": "For (i), rewrite α/β + β/α as [(α + β)² − 2αβ] / (αβ) and simplify the fractions carefully.",
          "ta": "(i)-க்கு α/β + β/α = [(α + β)² − 2αβ] / (αβ) என எழுதி பின்னங்களைச் சுருக்கவும்.",
          "eq": "alpha/beta + beta/alpha = [(-7/3)^2 - 2(-2/3)] / (-2/3) = (49/9 + 4/3) / (-2/3) = (61/9) * (-3/2) = -61/6",
          "math": {
            "latex": "\\begin{aligned} \\dfrac{\\alpha}{\\beta} + \\dfrac{\\beta}{\\alpha} &= \\dfrac{(\\alpha + \\beta)^2 - 2\\alpha\\beta}{\\alpha\\beta} \\\\ &= \\dfrac{\\left(-\\dfrac{7}{3}\\right)^2 - 2\\left(-\\dfrac{2}{3}\\right)}{-\\dfrac{2}{3}} = \\dfrac{\\dfrac{49}{9} + \\dfrac{12}{9}}{-\\dfrac{2}{3}} \\\\ &= \\dfrac{61}{9} \\times \\left(-\\dfrac{3}{2}\\right) = -\\dfrac{61}{6} \\end{aligned}",
            "display": true,
            "fallback": "alpha/beta + beta/alpha = [(-7/3)^2 - 2(-2/3)] / (-2/3) = (49/9 + 4/3) / (-2/3) = (61/9) * (-3/2) = -61/6"
          }
        },
        {
          "en": "For (ii), rewrite α²/β + β²/α as [(α + β)³ − 3αβ(α + β)] / (αβ) and simplify.",
          "ta": "(ii)-க்கு α²/β + β²/α = [(α + β)³ − 3αβ(α + β)] / (αβ) என எழுதி மதிப்பைச் சுருக்கவும்.",
          "eq": "alpha^2/beta + beta^2/alpha = [(-7/3)^3 - 3(-2/3)(-7/3)] / (-2/3) = (-343/27 - 14/3) / (-2/3) = (-469/27) * (-3/2) = 469/18",
          "math": {
            "latex": "\\begin{aligned} \\dfrac{\\alpha^2}{\\beta} + \\dfrac{\\beta^2}{\\alpha} &= \\dfrac{(\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)}{\\alpha\\beta} \\\\ &= \\dfrac{\\left(-\\dfrac{7}{3}\\right)^3 - 3\\left(-\\dfrac{2}{3}\\right)\\left(-\\dfrac{7}{3}\\right)}{-\\dfrac{2}{3}} = \\dfrac{-\\dfrac{343}{27} - \\dfrac{126}{27}}{-\\dfrac{2}{3}} \\\\ &= -\\dfrac{469}{27} \\times \\left(-\\dfrac{3}{2}\\right) = \\dfrac{469}{18} \\end{aligned}",
            "display": true,
            "fallback": "alpha^2/beta + beta^2/alpha = [(-7/3)^3 - 3(-2/3)(-7/3)] / (-2/3) = (-343/27 - 14/3) / (-2/3) = (-469/27) * (-3/2) = 469/18"
          }
        },
        {
          "en": "Understand Deeply — Because Δ = 49 + 24 = 73 is not a perfect square, the individual roots (−7 ± √73)/6 are irrational, yet every symmetric expression in α and β collapses to an exact rational number via Vieta's formulas.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — Δ = 73 முழு வர்க்கம் இல்லாததால் தனித்தனி மூலங்கள் விகிதமுறா எண்கள்; ஆயினும் α, β-இல் அமைந்த சமச்சீர் கோவைகள் வியெட்டா உறவுகளால் துல்லியமான விகிதமுறு எண்களாகக் கிடைக்கின்றன.",
          "eq": "Delta = 7^2 - 4(3)(-2) = 73 (irrational roots), yet both symmetric sums are rational",
          "math": {
            "latex": "\\Delta = 7^2 - 4(3)(-2) = 73 \\; (\\text{irrational roots}), \\quad \\text{yet } -\\dfrac{61}{6}, \\dfrac{469}{18} \\in \\mathbb{Q}",
            "display": true,
            "fallback": "Delta = 7^2 - 4(3)(-2) = 73 (irrational roots), yet both symmetric sums are rational"
          }
        }
      ],
      "answer": "(i) -61/6, (ii) 469/18",
      "answerTa": "(i) -61/6, (ii) 469/18",
      "answerMath": {
        "latex": "\\text{(i) } -\\dfrac{61}{6}, \\qquad \\text{(ii) } \\dfrac{469}{18}",
        "display": true,
        "fallback": "(i) -61/6, (ii) 469/18"
      },
      "difficulty": {
        "level": "medium",
        "basis": "Fractional Vieta arithmetic involving cubes and careful sign handling with negative rational fractions."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 121 / PDF p. 127, Tamil printed p. 123 / PDF p. 129.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-46",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.46",
        "ta": "எடுத்துக்காட்டு 3.46"
      },
      "title": {
        "en": "Forming New Quadratic Equations from Transformed Roots",
        "ta": "மாற்றியமைக்கப்பட்ட மூலங்களிலிருந்து புதிய இருபடிச் சமன்பாடுகள் அமைத்தல்"
      },
      "q": {
        "en": "If α and β are the roots of the equation 2x² − x − 1 = 0, form the quadratic equation whose roots are: (i) 1/α, 1/β (ii) α²β, β²α (iii) 2α + β, 2β + α.",
        "ta": "2x² − x − 1 = 0 என்ற சமன்பாட்டின் மூலங்கள் α மற்றும் β எனில், கீழே கொடுக்கப்பட்ட மூலங்களையுடைய இருபடிச் சமன்பாடுகளை அமைக்க: (i) 1/α, 1/β (ii) α²β, β²α (iii) 2α + β, 2β + α."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: From 2x² − x − 1 = 0, find α + β = 1/2 and αβ = −1/2. For each pair of new roots, calculate their sum S and product P, then form x² − Sx + P = 0 and clear denominators.",
          "ta": "விரைவுத் தீர்வு: 2x² − x − 1 = 0-இலிருந்து α + β = 1/2 மற்றும் αβ = −1/2 எனக் காண்க. ஒவ்வொரு புதிய மூல ஜோடிக்கும் கூடுதல் S, பெருக்கற்பலன் P கண்டு x² − Sx + P = 0 எனச் சமன்பாடு அமைக்கவும்.",
          "eq": "alpha + beta = 1/2, alpha*beta = -1/2; Required equation: x^2 - Sx + P = 0",
          "math": {
            "latex": "\\alpha + \\beta = \\dfrac{1}{2}, \\qquad \\alpha\\beta = -\\dfrac{1}{2}, \\qquad x^2 - Sx + P = 0",
            "display": true,
            "fallback": "alpha + beta = 1/2, alpha*beta = -1/2; Required equation: x^2 - Sx + P = 0"
          }
        },
        {
          "en": "For (i) roots 1/α and 1/β, compute S₁ and P₁ and form the equation.",
          "ta": "(i) மூலங்கள் 1/α மற்றும் 1/β ஆகியவற்றிற்கு கூடுதல் S₁, பெருக்கற்பலன் P₁ கண்டு சமன்பாடு அமைக்கவும்.",
          "eq": "S1 = (alpha + beta)/(alpha*beta) = (1/2)/(-1/2) = -1; P1 = 1/(alpha*beta) = -2 => x^2 + x - 2 = 0",
          "math": {
            "latex": "\\begin{aligned} S_1 &= \\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta} = \\dfrac{\\frac{1}{2}}{-\\frac{1}{2}} = -1 \\\\ P_1 &= \\dfrac{1}{\\alpha\\beta} = -2 \\\\ x^2 - (-1)x + (-2) &= 0 \\implies x^2 + x - 2 = 0 \\end{aligned}",
            "display": true,
            "fallback": "S1 = (alpha + beta)/(alpha*beta) = (1/2)/(-1/2) = -1; P1 = 1/(alpha*beta) = -2 => x^2 + x - 2 = 0"
          }
        },
        {
          "en": "For (ii) roots α²β and β²α, factor out αβ in the sum and simplify the product to (αβ)³.",
          "ta": "(ii) மூலங்கள் α²β மற்றும் β²α ஆகியவற்றிற்கு கூடுதல் S₂ மற்றும் பெருக்கற்பலன் P₂ கணக்கிட்டு சமன்பாடு அமைக்கவும்.",
          "eq": "S2 = alpha*beta*(alpha + beta) = (-1/2)(1/2) = -1/4; P2 = (alpha*beta)^3 = -1/8 => x^2 + (1/4)x - 1/8 = 0 => 8x^2 + 2x - 1 = 0",
          "math": {
            "latex": "\\begin{aligned} S_2 &= \\alpha^2\\beta + \\beta^2\\alpha = \\alpha\\beta(\\alpha + \\beta) = \\left(-\\dfrac{1}{2}\\right)\\left(\\dfrac{1}{2}\\right) = -\\dfrac{1}{4} \\\\ P_2 &= (\\alpha^2\\beta)(\\beta^2\\alpha) = (\\alpha\\beta)^3 = \\left(-\\dfrac{1}{2}\\right)^3 = -\\dfrac{1}{8} \\\\ x^2 + \\dfrac{1}{4}x - \\dfrac{1}{8} &= 0 \\implies 8x^2 + 2x - 1 = 0 \\end{aligned}",
            "display": true,
            "fallback": "S2 = alpha*beta*(alpha + beta) = (-1/2)(1/2) = -1/4; P2 = (alpha*beta)^3 = -1/8 => x^2 + (1/4)x - 1/8 = 0 => 8x^2 + 2x - 1 = 0"
          }
        },
        {
          "en": "For (iii) roots 2α + β and 2β + α, simplify S₃ = 3(α + β) and expand P₃ = 2(α + β)² + αβ.",
          "ta": "(iii) மூலங்கள் 2α + β மற்றும் 2β + α ஆகியவற்றிற்கு S₃ = 3(α + β) மற்றும் P₃ = 2(α + β)² + αβ எனக் கணக்கிட்டு சமன்பாடு அமைக்கவும்.",
          "eq": "S3 = 3(alpha + beta) = 3/2; P3 = 2(alpha^2 + beta^2) + 5*alpha*beta = 2(alpha + beta)^2 + alpha*beta = 2(1/4) - 1/2 = 0 => 2x^2 - 3x = 0",
          "math": {
            "latex": "\\begin{aligned} S_3 &= (2\\alpha + \\beta) + (2\\beta + \\alpha) = 3(\\alpha + \\beta) = \\dfrac{3}{2} \\\\ P_3 &= (2\\alpha + \\beta)(2\\beta + \\alpha) = 2(\\alpha^2 + \\beta^2) + 5\\alpha\\beta = 2(\\alpha + \\beta)^2 + \\alpha\\beta \\\\ &= 2\\left(\\dfrac{1}{4}\\right) + \\left(-\\dfrac{1}{2}\\right) = 0 \\\\ x^2 - \\dfrac{3}{2}x + 0 &= 0 \\implies 2x^2 - 3x = 0 \\end{aligned}",
            "display": true,
            "fallback": "S3 = 3(alpha + beta) = 3/2; P3 = 2(alpha^2 + beta^2) + 5*alpha*beta = 2(alpha + beta)^2 + alpha*beta = 2(1/4) - 1/2 = 0 => 2x^2 - 3x = 0"
          }
        },
        {
          "en": "Understand Deeply — Notice the shortcut in (i): reversing the coefficients of ax² + bx + c = 0 to cx² + bx + a = 0 immediately produces the equation with reciprocal roots (−x² − x + 2 = 0, i.e., x² + x − 2 = 0). Also in (iii), P₃ = 0 because one of the transformed roots is 2(−1/2) + 1 = 0!",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (i)-இல் மூலங்களின் தலைகீழிகளுக்கான சமன்பாட்டை ax² + bx + c = 0-இன் கெழுக்களைத் தலைகீழாக மாற்றி cx² + bx + a = 0 என உடனடியாகப் பெறலாம். மேலும் (iii)-இல் ஒரு புதிய மூலம் 2(−1/2) + 1 = 0 என்பதால் மாறிலி உறுப்பு P₃ = 0 ஆகிறது.",
          "eq": "2x^2 - x - 1 = 0 => roots are 1, -1/2; 2(-1/2) + 1 = 0 and 2(1) - 1/2 = 3/2",
          "math": {
            "latex": "\\alpha = 1, \\; \\beta = -\\dfrac{1}{2} \\implies 2\\beta + \\alpha = 0, \\; 2\\alpha + \\beta = \\dfrac{3}{2} \\implies 2x^2 - 3x = 0\\;\\checkmark",
            "display": true,
            "fallback": "2x^2 - x - 1 = 0 => roots are 1, -1/2; 2(-1/2) + 1 = 0 and 2(1) - 1/2 = 3/2"
          }
        }
      ],
      "answer": "(i) x^2 + x - 2 = 0; (ii) 8x^2 + 2x - 1 = 0; (iii) 2x^2 - 3x = 0",
      "answerTa": "(i) x² + x − 2 = 0; (ii) 8x² + 2x − 1 = 0; (iii) 2x² − 3x = 0",
      "answerMath": {
        "latex": "\\text{(i) } x^2 + x - 2 = 0, \\quad \\text{(ii) } 8x^2 + 2x - 1 = 0, \\quad \\text{(iii) } 2x^2 - 3x = 0",
        "display": true,
        "fallback": "(i) x^2 + x - 2 = 0; (ii) 8x^2 + 2x - 1 = 0; (iii) 2x^2 - 3x = 0"
      },
      "difficulty": {
        "level": "medium",
        "basis": "Three root-transformation constructions requiring algebraic manipulation of S and P."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 121 / PDF p. 127, Tamil printed p. 123 / PDF p. 129.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-47",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.47",
        "ta": "எடுத்துக்காட்டு 3.47"
      },
      "title": {
        "en": "Direct Variation Graph: Diameter vs. Circumference",
        "ta": "நேர்மாறுபாடு வரைபடம்: விட்டம் மற்றும் சுற்றளவு"
      },
      "q": {
        "en": "Varshika drew 6 circles of different sizes. The approximate diameter x (cm) and circumference y (cm) for five circles are (1, 3.1), (2, 6.2), (3, 9.3), (4, 12.4), and (5, 15.5). Draw a graph for this relationship and use it to find the circumference when the diameter is 6 cm.",
        "ta": "வர்ஷிகா வெவ்வேறு அளவுகளில் 6 வட்டங்களை வரைந்தாள். ஐந்து வட்டங்களின் விட்டம் x (செ.மீ) மற்றும் தோராய சுற்றளவு y (செ.மீ) மதிப்புகள் (1, 3.1), (2, 6.2), (3, 9.3), (4, 12.4), (5, 15.5) என உள்ளன. இத்தொடர்புக்கு வரைபடம் வரைந்து, விட்டம் 6 செ.மீ ஆக இருக்கும்போது வட்டத்தின் சுற்றளவைக் காண்க."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Verify that the ratio y/x is constant across all table pairs to confirm direct variation y = kx, plot the straight line through the origin, and read y at x = 6.",
          "ta": "விரைவுத் தீர்வு: அனைத்து அட்டவணை மதிப்புகளுக்கும் y/x விகிதம் மாறிலியாக இருப்பதை உறுதிசெய்து நேர்மாறுபாடு y = kx என நிறுவி, ஆதிப்புள்ளி வழியே நேர்க்கோடு வரைந்து x = 6-க்கு y-ஐப் படிக்கவும்.",
          "eq": "k = y/x = 3.1/1 = 6.2/2 = 9.3/3 = 12.4/4 = 15.5/5 = 3.1 => y = 3.1x",
          "math": {
            "latex": "\\begin{aligned} k &= \\dfrac{y}{x} = \\dfrac{3.1}{1} = \\dfrac{6.2}{2} = \\dfrac{9.3}{3} = \\dfrac{12.4}{4} = \\dfrac{15.5}{5} = 3.1 \\\\ \\implies y &= 3.1x \\; (\\text{direct variation}) \\end{aligned}",
            "display": true,
            "fallback": "k = y/x = 3.1/1 = 6.2/2 = 9.3/3 = 12.4/4 = 15.5/5 = 3.1 => y = 3.1x"
          }
        },
        {
          "en": "Plot the ordered pairs (1, 3.1), (2, 6.2), (3, 9.3), (4, 12.4), and (5, 15.5) on a coordinate grid (scale: x-axis 1 cm = 1 unit, y-axis 1 cm = 1 unit) and draw the straight line passing through the origin.",
          "ta": "வரைபடத் தாளில் (அளவு திட்டம்: x-அச்சு 1 செ.மீ = 1 அலகு, y-அச்சு 1 செ.மீ = 1 அலகு) (1, 3.1), (2, 6.2), (3, 9.3), (4, 12.4), (5, 15.5) புள்ளிகளைக் குறித்து ஆதிப்புள்ளி வழியே செல்லும் நேர்க்கோட்டை வரையவும்.",
          "eq": "Points: (1, 3.1), (2, 6.2), (3, 9.3), (4, 12.4), (5, 15.5) lie on the line y = 3.1x",
          "math": {
            "latex": "\\begin{array}{c|ccccc} x\\text{ (cm)} & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y\\text{ (cm)} & 3.1 & 6.2 & 9.3 & 12.4 & 15.5 \\end{array}",
            "display": true,
            "fallback": "Points: (1, 3.1), (2, 6.2), (3, 9.3), (4, 12.4), (5, 15.5) lie on the line y = 3.1x"
          }
        },
        {
          "en": "Extend the line to x = 6 and read off the corresponding y-coordinate, verifying with y = 3.1x.",
          "ta": "நேர்க்கோட்டை x = 6 வரை நீட்டி அதற்கான y-ஆயத்தொலைவைப் படித்து, y = 3.1x சமன்பாட்டால் சரிபார்க்கவும்.",
          "eq": "At x = 6, y = 3.1 * 6 = 18.6 cm",
          "math": {
            "latex": "x = 6 \\implies y = 3.1 \\times 6 = 18.6\\text{ cm}",
            "display": true,
            "fallback": "At x = 6, y = 3.1 * 6 = 18.6 cm"
          }
        },
        {
          "en": "Understand Deeply — Geometrically, circumference C = πd is directly proportional to diameter d, so the slope k = 3.1 of this straight line is a one-decimal approximation to π ≈ 3.14159.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வடிவியல்படி சுற்றளவு C = πd என்பது விட்டம் d-க்கு நேர்விகிதத்தில் உள்ளது; எனவே இந்நேர்க்கோட்டின் சாய்வு k = 3.1 என்பது π ≈ 3.14159-இன் ஒரு தசம இடத் தோராய மதிப்பாகும்.",
          "eq": "C = pi * d; slope k = 3.1 approximates pi",
          "math": {
            "latex": "C = \\pi d \\implies \\text{slope } k = 3.1 \\approx \\pi",
            "display": true,
            "fallback": "C = pi * d; slope k = 3.1 approximates pi"
          }
        }
      ],
      "answer": "Circumference when diameter is 6 cm = 18.6 cm (direct variation, y = 3.1x)",
      "answerTa": "விட்டம் 6 செ.மீ ஆக இருக்கும்போது சுற்றளவு = 18.6 செ.மீ (நேர்மாறுபாடு, y = 3.1x)",
      "answerMath": {
        "latex": "y = 3.1x, \\qquad x = 6\\text{ cm} \\implies y = 18.6\\text{ cm}",
        "display": true,
        "fallback": "Circumference when diameter is 6 cm = 18.6 cm (direct variation, y = 3.1x)"
      },
      "difficulty": {
        "level": "easy",
        "basis": "Direct-variation table verification, straight-line plotting, and single linear interpolation."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 125 / PDF p. 131, Tamil printed p. 127 / PDF p. 133.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-48",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.48",
        "ta": "எடுத்துக்காட்டு 3.48"
      },
      "title": {
        "en": "Time–Distance Graph for Uniform Speed",
        "ta": "சீரான வேகத்திற்கான நேரம் – தூரம் வரைபடம்"
      },
      "q": {
        "en": "A bus travels at a uniform speed of 50 km/hr. Draw the time–distance graph (with time x in minutes and distance y in km) and hence find: (i) the constant of variation, (ii) the distance travelled in 90 minutes, and (iii) the time required to cover 300 km.",
        "ta": "ஒரு பேருந்து 50 கி.மீ/மணி என்ற சீரான வேகத்தில் பயணிக்கிறது. இத்தொடர்பிற்கான நேரம் – தூரம் வரைபடம் (நேரம் x நிமிடங்களில், தூரம் y கி.மீ-இல்) வரைந்து பின்வருவனவற்றைக் காண்க: (i) விகிதசம மாறிலி, (ii) 90 நிமிடங்களில் பயணிக்கும் தூரம், (iii) 300 கி.மீ தூரத்தை பயணிக்க ஆகும் நேரம்."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Build a table of (time in minutes, distance in km) using 50 km per 60 minutes, identify the direct-variation constant k = y/x, plot the straight line, and read off y at x = 90 and x at y = 300.",
          "ta": "விரைவுத் தீர்வு: 60 நிமிடங்களுக்கு 50 கி.மீ என்ற வீதத்தில் (நேரம் நிமிடங்களில், தூரம் கி.மீ-இல்) அட்டவணை அமைத்து, நேர்மாறுபாடு மாறிலி k = y/x கண்டு நேர்க்கோடு வரைந்து (ii) மற்றும் (iii) மதிப்புகளைப் பெறுக.",
          "eq": "Table: (60, 50), (120, 100), (180, 150), (240, 200); k = y/x = 50/60 = 5/6 => y = (5/6)x",
          "math": {
            "latex": "\\begin{array}{c|cccc} x\\text{ (min)} & 60 & 120 & 180 & 240 \\\\ \\hline y\\text{ (km)} & 50 & 100 & 150 & 200 \\end{array} \\qquad k = \\dfrac{y}{x} = \\dfrac{50}{60} = \\dfrac{5}{6}",
            "display": true,
            "fallback": "Table: (60, 50), (120, 100), (180, 150), (240, 200); k = y/x = 50/60 = 5/6 => y = (5/6)x"
          }
        },
        {
          "en": "Plot (60, 50), (120, 100), (180, 150), and (240, 200) (scale: x-axis 1 cm = 30 min, y-axis 1 cm = 50 km) and join them to form the line y = (5/6)x. For (ii), find y when x = 90 minutes.",
          "ta": "அளவு திட்டம் x-அச்சு 1 செ.மீ = 30 நிமிடங்கள், y-அச்சு 1 செ.மீ = 50 கி.மீ எனக் கொண்டு y = (5/6)x நேர்க்கோட்டை வரைந்து, (ii) x = 90 நிமிடங்களில் தூரம் y-ஐக் காண்க.",
          "eq": "When x = 90 min, y = (5/6) * 90 = 75 km",
          "math": {
            "latex": "y = \\dfrac{5}{6}x \\implies \\text{at } x = 90: \\quad y = \\dfrac{5}{6} \\times 90 = 75\\text{ km}",
            "display": true,
            "fallback": "When x = 90 min, y = (5/6) * 90 = 75 km"
          }
        },
        {
          "en": "For (iii), read off x from the graph (and verify algebraically) when y = 300 km, then convert minutes to hours.",
          "ta": "(iii) y = 300 கி.மீ எனும்போது வரைபடத்திலிருந்தும் சமன்பாட்டிலிருந்தும் x-ஐக் கண்டு மணி நேரமாக மாற்றவும்.",
          "eq": "When y = 300 km, x = (6/5) * 300 = 360 minutes = 6 hours",
          "math": {
            "latex": "y = 300 \\implies x = \\dfrac{6}{5} \\times 300 = 360\\text{ min} = 6\\text{ hours}",
            "display": true,
            "fallback": "When y = 300 km, x = (6/5) * 300 = 360 minutes = 6 hours"
          }
        },
        {
          "en": "Understand Deeply — In a time–distance graph for uniform motion, the constant of proportionality k = 5/6 km/min is simply the bus's speed expressed in km per minute (50 km / 60 min), which is the slope of the line.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — சீரான இயக்கத்திற்கான நேரம்–தூரம் வரைபடத்தில், விகிதசம மாறிலி k = 5/6 கி.மீ/நிமிடம் என்பது நிமிடத்திற்குக் கடக்கும் வேகமே ஆகும்; அதுவே நேர்க்கோட்டின் சாய்வாகவும் உள்ளது.",
          "eq": "50 km/hr = (50/60) km/min = (5/6) km/min; 6 hr * 50 km/hr = 300 km",
          "math": {
            "latex": "50\\text{ km/hr} = \\dfrac{50}{60}\\text{ km/min} = \\dfrac{5}{6}\\text{ km/min}, \\qquad 6 \\times 50 = 300\\text{ km}\\;\\checkmark",
            "display": true,
            "fallback": "50 km/hr = (50/60) km/min = (5/6) km/min; 6 hr * 50 km/hr = 300 km"
          }
        }
      ],
      "answer": "(i) k = 5/6; (ii) 75 km; (iii) 360 minutes (or 6 hours)",
      "answerTa": "(i) k = 5/6; (ii) 75 கி.மீ; (iii) 360 நிமிடங்கள் (அல்லது 6 மணி நேரம்)",
      "answerMath": {
        "latex": "\\text{(i) } k = \\dfrac{5}{6}, \\qquad \\text{(ii) } 75\\text{ km}, \\qquad \\text{(iii) } 360\\text{ min } (6\\text{ hours})",
        "display": true,
        "fallback": "(i) k = 5/6; (ii) 75 km; (iii) 360 minutes (or 6 hours)"
      },
      "difficulty": {
        "level": "easy",
        "basis": "Direct-variation graph with unit conversion between hours and minutes."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 125 / PDF p. 131, Tamil printed p. 127 / PDF p. 133.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-49",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.49",
        "ta": "எடுத்துக்காட்டு 3.49"
      },
      "title": {
        "en": "Inverse Variation Graph: Workers vs. Days",
        "ta": "எதிர்மாறுபாடு வரைபடம்: வேலையாள்கள் மற்றும் நாள்கள்"
      },
      "q": {
        "en": "A company started with 40 workers to complete a job in 150 days and later varied the workforce as shown: (workers x, days y) = (40, 150), (50, 120), (60, 100), (75, 80). (i) Graph the data and identify the type of variation. (ii) Find the number of days required for 120 workers. (iii) Find the number of workers needed to finish the job in 200 days.",
        "ta": "ஒரு நிறுவனம் 40 வேலையாள்களுடன் 150 நாள்களில் ஒரு வேலையை முடிக்கத் தொடங்கி, பின்னர் (வேலையாள்கள் x, நாள்கள் y) = (40, 150), (50, 120), (60, 100), (75, 80) என மாற்றியது. (i) இத்தரவுகளுக்கு வரைபடம் வரைந்து மாறுபாட்டின் வகையை அறிக. (ii) 120 வேலையாள்கள் வேலை செய்தால் எத்தனை நாள்கள் ஆகும்? (iii) 200 நாள்களில் வேலையை முடிக்க எத்தனை வேலையாள்கள் தேவை?"
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Observe that as x increases, y decreases with a constant product xy = k (inverse variation). Plot the smooth rectangular hyperbola xy = 6000 and read off y at x = 120 and x at y = 200.",
          "ta": "விரைவுத் தீர்வு: x அதிகரிக்கும்போது y குறைவதாலும் xy = k மாறிலியாக இருப்பதாலும் இது எதிர்மாறுபாடு ஆகும். xy = 6000 என்ற செவ்வக அதிபரவளையத்தை வரைந்து (ii) மற்றும் (iii) மதிப்புகளைப் பெறுக.",
          "eq": "k = xy = 40*150 = 50*120 = 60*100 = 75*80 = 6000 => xy = 6000 (inverse variation)",
          "math": {
            "latex": "\\begin{aligned} k &= xy = 40 \\times 150 = 50 \\times 120 = 60 \\times 100 = 75 \\times 80 = 6000 \\\\ \\implies xy &= 6000 \\; (\\text{inverse variation}) \\end{aligned}",
            "display": true,
            "fallback": "k = xy = 40*150 = 50*120 = 60*100 = 75*80 = 6000 => xy = 6000 (inverse variation)"
          }
        },
        {
          "en": "Plot the points (40, 150), (50, 120), (60, 100), and (75, 80) (scale: x-axis 1 cm = 10 workers, y-axis 1 cm = 20 days) and join them with a smooth free-hand curve (rectangular hyperbola).",
          "ta": "அளவு திட்டம் x-அச்சு 1 செ.மீ = 10 வேலையாள்கள், y-அச்சு 1 செ.மீ = 20 நாள்கள் எனக் கொண்டு (40, 150), (50, 120), (60, 100), (75, 80) புள்ளிகளைக் குறித்து இழைவான செவ்வக அதிபரவளையம் வரையவும்.",
          "eq": "Curve xy = 6000 passes through (40, 150), (50, 120), (60, 100), (75, 80)",
          "math": {
            "latex": "\\begin{array}{c|cccc} x\\text{ (workers)} & 40 & 50 & 60 & 75 \\\\ \\hline y\\text{ (days)} & 150 & 120 & 100 & 80 \\end{array}",
            "display": true,
            "fallback": "Curve xy = 6000 passes through (40, 150), (50, 120), (60, 100), (75, 80)"
          }
        },
        {
          "en": "Read from the graph and verify using xy = 6000: (ii) when x = 120 workers, y = 50 days; (iii) when y = 200 days, x = 30 workers.",
          "ta": "வரைபடத்திலிருந்தும் xy = 6000 சமன்பாட்டிலிருந்தும் (ii) x = 120 எனில் y = 50 நாள்கள், (iii) y = 200 எனில் x = 30 வேலையாள்கள் எனக் காண்க.",
          "eq": "(ii) x = 120 => y = 6000/120 = 50 days; (iii) y = 200 => x = 6000/200 = 30 workers",
          "math": {
            "latex": "\\begin{aligned} \\text{(ii) } x = 120 &\\implies y = \\dfrac{6000}{120} = 50\\text{ days} \\\\ \\text{(iii) } y = 200 &\\implies x = \\dfrac{6000}{200} = 30\\text{ workers} \\end{aligned}",
            "display": true,
            "fallback": "(ii) x = 120 => y = 6000/120 = 50 days; (iii) y = 200 => x = 6000/200 = 30 workers"
          }
        },
        {
          "en": "Understand Deeply — The constant k = 6000 represents the total effort of 6000 worker-days required for the project. Every point (x, y) on the hyperbola forms a rectangle with the axes of identical area 6000.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மாறிலி k = 6000 என்பது மொத்த வேலையான 6000 ஆள்-நாள்களைக் குறிக்கிறது. அதிபரவளையத்தின் எந்தப் புள்ளி (x, y)-உம் அச்சுகளுடன் 6000 என்ற ஒரே பரப்பளவுள்ள செவ்வகத்தை உருவாக்கும்.",
          "eq": "120 * 50 = 6000 and 30 * 200 = 6000",
          "math": {
            "latex": "120 \\times 50 = 6000, \\qquad 30 \\times 200 = 6000\\;\\checkmark",
            "display": true,
            "fallback": "120 * 50 = 6000 and 30 * 200 = 6000"
          }
        }
      ],
      "answer": "(i) Inverse variation (xy = 6000); (ii) 50 days; (iii) 30 workers",
      "answerTa": "(i) எதிர்மாறுபாடு (xy = 6000); (ii) 50 நாள்கள்; (iii) 30 வேலையாள்கள்",
      "answerMath": {
        "latex": "\\text{(i) Inverse variation } (xy = 6000), \\quad \\text{(ii) } 50\\text{ days}, \\quad \\text{(iii) } 30\\text{ workers}",
        "display": true,
        "fallback": "(i) Inverse variation (xy = 6000); (ii) 50 days; (iii) 30 workers"
      },
      "difficulty": {
        "level": "easy",
        "basis": "Standard inverse-variation recognition, rectangular hyperbola plotting, and two lookups."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 127 / PDF p. 133, Tamil printed p. 129 / PDF p. 135.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-50",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.50",
        "ta": "எடுத்துக்காட்டு 3.50"
      },
      "title": {
        "en": "Speed–Time Inverse Variation Graph (12 km Marathon)",
        "ta": "வேகம் – நேரம் எதிர்மாறுபாடு வரைபடம் (12 கி.மீ மாரத்தான்)"
      },
      "q": {
        "en": "In a 12 km marathon, Nishanth, Aradhana, Jeyanth, Sathya, and Swetha ran at uniform speeds of 12, 6, 4, 3, and 2 km/hr and finished in 1, 2, 3, 4, and 6 hours respectively. Draw the speed–time graph and use it to find the time taken by Kaushik at a speed of 2.4 km/hr.",
        "ta": "12 கி.மீ மாரத்தான் ஓட்டத்தில் நிஷாந்த், ஆராதனா, ஜெயந்த், சத்யா மற்றும் சுவேதா ஆகியோர் முறையே 12, 6, 4, 3, 2 கி.மீ/மணி சீரான வேகத்தில் ஓடி 1, 2, 3, 4, 6 மணி நேரத்தில் இலக்கை அடைந்தனர். வேகம் – நேரம் வரைபடம் வரைந்து, 2.4 கி.மீ/மணி வேகத்தில் சென்ற கௌசிக் எடுத்துக்கொண்ட நேரத்தைக் காண்க."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Tabulate speed x (km/hr) against time y (hours), verify the constant product xy = 12 (inverse variation), plot the rectangular hyperbola, and read y at x = 2.4.",
          "ta": "விரைவுத் தீர்வு: வேகம் x (கி.மீ/மணி) மற்றும் நேரம் y (மணி) மதிப்புகளை அட்டவணைப்படுத்தி, xy = 12 என்ற எதிர்மாறுபாட்டை உறுதிசெய்து, செவ்வக அதிபரவளையம் வரைந்து x = 2.4-க்கு y-ஐப் படிக்கவும்.",
          "eq": "k = xy = 12*1 = 6*2 = 4*3 = 3*4 = 2*6 = 12 => xy = 12",
          "math": {
            "latex": "\\begin{array}{c|ccccc} x\\text{ (km/hr)} & 12 & 6 & 4 & 3 & 2 \\\\ \\hline y\\text{ (hr)} & 1 & 2 & 3 & 4 & 6 \\end{array} \\qquad xy = 12",
            "display": true,
            "fallback": "k = xy = 12*1 = 6*2 = 4*3 = 3*4 = 2*6 = 12 => xy = 12"
          }
        },
        {
          "en": "Plot the points (12, 1), (6, 2), (4, 3), (3, 4), and (2, 6) (scale: x-axis 1 cm = 1 km/hr, y-axis 1 cm = 1 hr) and connect them with a smooth curve.",
          "ta": "அளவு திட்டம் x-அச்சு 1 செ.மீ = 1 அலகு, y-அச்சு 1 செ.மீ = 1 மணி எனக் கொண்டு (12, 1), (6, 2), (4, 3), (3, 4), (2, 6) புள்ளிகளைக் குறித்து இழைவான வளைவரையாக இணைக்கவும்.",
          "eq": "Smooth rectangular hyperbola y = 12/x through (12,1), (6,2), (4,3), (3,4), (2,6)",
          "math": {
            "latex": "y = \\dfrac{12}{x}, \\qquad (12,1),\\;(6,2),\\;(4,3),\\;(3,4),\\;(2,6)",
            "display": true,
            "fallback": "Smooth rectangular hyperbola y = 12/x through (12,1), (6,2), (4,3), (3,4), (2,6)"
          }
        },
        {
          "en": "Locate x = 2.4 km/hr on the x-axis, move vertically to the curve, and read off y = 5 hours; confirm algebraically with xy = 12.",
          "ta": "வரைபடத்தில் x = 2.4 கி.மீ/மணிக்கு நேராக வளைவரையில் உள்ள y-மதிப்பைப் படித்து, xy = 12 மூலம் 5 மணி என உறுதிப்படுத்தவும்.",
          "eq": "y = 12 / 2.4 = 120 / 24 = 5 hours",
          "math": {
            "latex": "x = 2.4 \\implies y = \\dfrac{12}{2.4} = \\dfrac{120}{24} = 5\\text{ hours}",
            "display": true,
            "fallback": "y = 12 / 2.4 = 120 / 24 = 5 hours"
          }
        },
        {
          "en": "Understand Deeply — Because distance = speed × time is fixed at 12 km, cutting speed to one-fifth of Nishanth's 12 km/hr (12 ÷ 5 = 2.4 km/hr) multiplies the travel time by 5 (1 × 5 = 5 hours).",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — தூரம் = வேகம் × நேரம் = 12 கி.மீ மாறாமல் உள்ளதால், நிஷாந்தின் வேகமான 12 கி.மீ/மணியின் ஐந்தில் ஒரு பங்கு வேகம் (2.4 கி.மீ/மணி) நேரத்தை ஐந்து மடங்காக (5 மணி) உயர்த்துகிறது.",
          "eq": "2.4 * 5 = 12 km",
          "math": {
            "latex": "2.4\\text{ km/hr} \\times 5\\text{ hr} = 12\\text{ km}\\;\\checkmark",
            "display": true,
            "fallback": "2.4 * 5 = 12 km"
          }
        }
      ],
      "answer": "Time taken by Kaushik = 5 hours (inverse variation, xy = 12)",
      "answerTa": "கௌசிக் எடுத்துக்கொண்ட நேரம் = 5 மணி (எதிர்மாறுபாடு, xy = 12)",
      "answerMath": {
        "latex": "xy = 12, \\qquad x = 2.4\\text{ km/hr} \\implies y = 5\\text{ hours}",
        "display": true,
        "fallback": "Time taken by Kaushik = 5 hours (inverse variation, xy = 12)"
      },
      "difficulty": {
        "level": "easy",
        "basis": "Inverse-variation graph with decimal speed lookup on a rectangular hyperbola."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 128 / PDF p. 134, Tamil printed p. 130 / PDF p. 136.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-51",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.51",
        "ta": "எடுத்துக்காட்டு 3.51"
      },
      "title": {
        "en": "Graphical Nature of Solutions of Quadratic Equations",
        "ta": "இருபடிச் சமன்பாடுகளின் தீர்வுகளின் தன்மையை வரைபடம் மூலம் ஆராய்தல்"
      },
      "q": {
        "en": "Discuss the nature of solutions of the following quadratic equations graphically: (i) x² + x − 12 = 0 (ii) x² − 8x + 16 = 0 (iii) x² + 2x + 5 = 0.",
        "ta": "பின்வரும் இருபடிச் சமன்பாடுகளின் தீர்வுகளின் தன்மையை வரைபடம் மூலம் ஆராய்க: (i) x² + x − 12 = 0 (ii) x² − 8x + 16 = 0 (iii) x² + 2x + 5 = 0."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: For each equation f(x) = 0, prepare a table of values for the parabola y = f(x), plot it, and count how many times the parabola meets the X-axis (2 points → real & unequal; 1 point of tangency → real & equal; 0 points → no real roots).",
          "ta": "விரைவுத் தீர்வு: ஒவ்வொரு f(x) = 0 சமன்பாட்டிற்கும் y = f(x) பரவளையத்தின் மதிப்புகளை அட்டவணைப்படுத்தி வரைந்து, அது X-அச்சை எத்தனை புள்ளிகளில் வெட்டுகிறது என்பதைக் கொண்டு தீர்வுகளின் தன்மையைக் காண்க.",
          "eq": "X-axis intersections: 2 => real & unequal; 1 => real & equal; 0 => no real roots",
          "math": {
            "latex": "y = ax^2 + bx + c \\cap (y = 0): \\quad 2\\text{ pts} \\to \\text{unequal},\\; 1\\text{ pt} \\to \\text{equal},\\; 0\\text{ pts} \\to \\text{no real roots}",
            "display": true,
            "fallback": "X-axis intersections: 2 => real & unequal; 1 => real & equal; 0 => no real roots"
          }
        },
        {
          "en": "For (i) y = x² + x − 12, tabulate values from x = −5 to 4. The parabola crosses the X-axis at two distinct points (−4, 0) and (3, 0), so the roots are real and unequal (−4 and 3).",
          "ta": "(i) y = x² + x − 12-க்கு x = −5 முதல் 4 வரை அட்டவணைப்படுத்தி வரைய, பரவளையம் X-அச்சை (−4, 0) மற்றும் (3, 0) என இருவேறு புள்ளிகளில் வெட்டுகிறது; எனவே மூலங்கள் மெய் மற்றும் சமமற்றவை (−4, 3).",
          "eq": "(i) y = x^2 + x - 12 meets X-axis at (-4, 0) and (3, 0) => real and unequal roots (-4, 3)",
          "math": {
            "latex": "\\begin{array}{c|cccccccccc} x & -5 & -4 & -3 & -2 & -1 & 0 & 1 & 2 & 3 & 4 \\\\ \\hline y & 8 & 0 & -6 & -10 & -12 & -12 & -10 & -6 & 0 & 8 \\end{array}",
            "display": true,
            "fallback": "(i) y = x^2 + x - 12 meets X-axis at (-4, 0) and (3, 0) => real and unequal roots (-4, 3)"
          }
        },
        {
          "en": "For (ii) y = x² − 8x + 16, tabulate values from x = −1 to 8. The parabola touches the X-axis at only one point (4, 0), so the equation has real and equal roots (4, 4).",
          "ta": "(ii) y = x² − 8x + 16-க்கு x = −1 முதல் 8 வரை அட்டவணைப்படுத்தி வரைய, பரவளையம் X-அச்சை (4, 0) என்ற ஒரே புள்ளியில் தொடுகிறது; எனவே மூலங்கள் மெய் மற்றும் சமம் (4, 4).",
          "eq": "(ii) y = x^2 - 8x + 16 touches X-axis at (4, 0) => real and equal roots (4, 4)",
          "math": {
            "latex": "\\begin{array}{c|cccccccccc} x & -1 & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\\\ \\hline y & 25 & 16 & 9 & 4 & 1 & 0 & 1 & 4 & 9 & 16 \\end{array}",
            "display": true,
            "fallback": "(ii) y = x^2 - 8x + 16 touches X-axis at (4, 0) => real and equal roots (4, 4)"
          }
        },
        {
          "en": "For (iii) y = x² + 2x + 5, tabulate values from x = −3 to 3. The lowest point (vertex) is (−1, 4), so the entire parabola stays above the X-axis and never meets it; hence there are no real roots.",
          "ta": "(iii) y = x² + 2x + 5-க்கு x = −3 முதல் 3 வரை அட்டவணைப்படுத்தி வரைய, அதன் மிகக்குறைந்த புள்ளி (−1, 4) X-அச்சிற்கு மேலே உள்ளதால் பரவளையம் X-அச்சை வெட்டவே இல்லை; எனவே மெய் மூலங்கள் இல்லை.",
          "eq": "(iii) y = x^2 + 2x + 5 has minimum y = 4 at x = -1, never meets X-axis => no real roots",
          "math": {
            "latex": "\\begin{array}{c|ccccccc} x & -3 & -2 & -1 & 0 & 1 & 2 & 3 \\\\ \\hline y & 8 & 5 & 4 & 5 & 8 & 13 & 20 \\end{array}",
            "display": true,
            "fallback": "(iii) y = x^2 + 2x + 5 has minimum y = 4 at x = -1, never meets X-axis => no real roots"
          }
        },
        {
          "en": "Understand Deeply — The visual X-axis intersection test mirrors the algebraic discriminant Δ = b² − 4ac: Δ = 49 > 0 in (i) gives two crossings, Δ = 0 in (ii) gives a vertex right on the X-axis, and Δ = −16 < 0 in (iii) lifts the vertex strictly above the X-axis.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பரவளையம் X-அச்சை வெட்டும் எண்ணிக்கை இயற்கணித தன்மைகாட்டி Δ-உடன் நேராகப் பொருந்துகிறது: (i)-இல் Δ = 49 > 0 (இரு வெட்டுப்புள்ளிகள்), (ii)-இல் Δ = 0 (ஒரு தொடுபுள்ளி), (iii)-இல் Δ = −16 < 0 (வெட்டுப்புள்ளி இல்லை).",
          "eq": "Discriminants: (i) Delta = 49 > 0; (ii) Delta = 0; (iii) Delta = -16 < 0",
          "math": {
            "latex": "\\text{(i) } \\Delta = 49 > 0, \\qquad \\text{(ii) } \\Delta = 0, \\qquad \\text{(iii) } \\Delta = -16 < 0\\;\\checkmark",
            "display": true,
            "fallback": "Discriminants: (i) Delta = 49 > 0; (ii) Delta = 0; (iii) Delta = -16 < 0"
          }
        }
      ],
      "answer": "(i) Real and unequal roots (-4, 3); (ii) Real and equal roots (4, 4); (iii) No real roots",
      "answerTa": "(i) மெய் மற்றும் சமமற்ற மூலங்கள் (-4, 3); (ii) மெய் மற்றும் சமமான மூலங்கள் (4, 4); (iii) மெய் மூலங்கள் இல்லை",
      "answerMath": {
        "latex": "\\text{(i) Real and unequal } (-4, 3); \\quad \\text{(ii) Real and equal } (4, 4); \\quad \\text{(iii) No real roots}",
        "display": true,
        "fallback": "(i) Real and unequal roots (-4, 3); (ii) Real and equal roots (4, 4); (iii) No real roots"
      },
      "difficulty": {
        "level": "medium",
        "basis": "Three complete parabola tables demonstrating all three graphical root-nature cases."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 131 / PDF p. 137, Tamil printed p. 133 / PDF p. 139.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-52",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.52",
        "ta": "எடுத்துக்காட்டு 3.52"
      },
      "title": {
        "en": "Solving 2x² − x − 6 = 0 via the Parabola y = 2x²",
        "ta": "y = 2x² வரைபடம் மூலம் 2x² − x − 6 = 0-ஐத் தீர்த்தல்"
      },
      "q": {
        "en": "Draw the graph of y = 2x² and hence solve 2x² − x − 6 = 0.",
        "ta": "y = 2x² என்ற வரைபடம் வரைந்து அதன் மூலம் 2x² − x − 6 = 0 என்ற சமன்பாட்டைத் தீர்க்க."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Plot the parabola y = 2x², subtract 2x² − x − 6 = 0 from y = 2x² to obtain the straight line y = x + 6, draw that line on the same axes, and read the x-coordinates of their intersection points.",
          "ta": "விரைவுத் தீர்வு: y = 2x² பரவளையத்தை வரைந்து, அதிலிருந்து 2x² − x − 6 = 0-ஐக் கழித்து y = x + 6 என்ற நேர்க்கோட்டைப் பெற்று, இரு வரைபடங்களும் வெட்டும் புள்ளிகளின் x-ஆயத்தொலைவுகளைக் காண்க.",
          "eq": "y = 2x^2 minus (0 = 2x^2 - x - 6) => y = x + 6",
          "math": {
            "latex": "\\begin{aligned} y &= 2x^2 \\\\ (-) \\quad 0 &= 2x^2 - x - 6 \\\\ \\hline y &= x + 6 \\end{aligned}",
            "display": true,
            "fallback": "y = 2x^2 minus (0 = 2x^2 - x - 6) => y = x + 6"
          }
        },
        {
          "en": "Prepare tables of values for the parabola y = 2x² and the straight line y = x + 6 over x ∈ {−2, −1, 0, 1, 2} and plot both on the same grid (scale: 1 cm = 1 unit on both axes).",
          "ta": "x ∈ {−2, −1, 0, 1, 2} மதிப்புகளுக்கு y = 2x² பரவளையம் மற்றும் y = x + 6 நேர்க்கோடு ஆகியவற்றின் அட்டவணைகளைத் தயாரித்து ஒரே வரைபடத் தாளில் வரையவும்.",
          "eq": "y = 2x^2: (-2,8), (-1,2), (0,0), (1,2), (2,8); y = x + 6: (-2,4), (-1,5), (0,6), (1,7), (2,8)",
          "math": {
            "latex": "\\begin{array}{c|ccccc} x & -2 & -1 & 0 & 1 & 2 \\\\ \\hline y = 2x^2 & 8 & 2 & 0 & 2 & 8 \\\\ y = x + 6 & 4 & 5 & 6 & 7 & 8 \\end{array}",
            "display": true,
            "fallback": "y = 2x^2: (-2,8), (-1,2), (0,0), (1,2), (2,8); y = x + 6: (-2,4), (-1,5), (0,6), (1,7), (2,8)"
          }
        },
        {
          "en": "Read the points of intersection of the parabola and the line: (−1.5, 4.5) and (2, 8). Their x-coordinates form the solution set {−1.5, 2}.",
          "ta": "பரவளையமும் நேர்க்கோடும் வெட்டும் புள்ளிகள் (−1.5, 4.5) மற்றும் (2, 8) ஆகும். இவற்றின் x-ஆயத்தொலைவுகளான −1.5 மற்றும் 2 என்பனவே தீர்வுகள்.",
          "eq": "Intersections: (-1.5, 4.5) and (2, 8) => Solution set = {-1.5, 2}",
          "math": {
            "latex": "\\text{Intersections: } (-1.5, 4.5),\\; (2, 8) \\implies x \\in \\{-1.5,\\; 2\\}",
            "display": true,
            "fallback": "Intersections: (-1.5, 4.5) and (2, 8) => Solution set = {-1.5, 2}"
          }
        },
        {
          "en": "Understand Deeply — At any intersection point, both equations share the same y-value, so 2x² = x + 6, which is identical to 2x² − x − 6 = (2x + 3)(x − 2) = 0, giving x = −3/2 = −1.5 and x = 2.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வெட்டும் புள்ளிகளில் இரு வரைபடங்களின் y-மதிப்பும் சமம் என்பதால் 2x² = x + 6 ⇒ (2x + 3)(x − 2) = 0 என x = −1.5, 2 என இயற்கணித முறையிலும் உறுதியாகிறது.",
          "eq": "2x^2 - x - 6 = (2x + 3)(x - 2) = 0 => x = -3/2 = -1.5, x = 2",
          "math": {
            "latex": "2x^2 - x - 6 = (2x + 3)(x - 2) = 0 \\implies x = -\\dfrac{3}{2} = -1.5 \\text{ or } x = 2\\;\\checkmark",
            "display": true,
            "fallback": "2x^2 - x - 6 = (2x + 3)(x - 2) = 0 => x = -3/2 = -1.5, x = 2"
          }
        }
      ],
      "answer": "Solution set = {-1.5, 2}",
      "answerTa": "தீர்வுக் கணம் = {-1.5, 2}",
      "answerMath": {
        "latex": "\\text{Solution set} = \\{-1.5,\\; 2\\}",
        "display": true,
        "fallback": "Solution set = {-1.5, 2}"
      },
      "difficulty": {
        "level": "medium",
        "basis": "Graphical quadratic solution using parabola-line intersection with a non-integer root (-1.5)."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 134 / PDF p. 140, Tamil printed p. 136 / PDF p. 142.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-53",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.53",
        "ta": "எடுத்துக்காட்டு 3.53"
      },
      "title": {
        "en": "Graphical Check of No Real Roots via Parabola and Line",
        "ta": "பரவளையம் மற்றும் நேர்க்கோடு மூலம் மெய் மூலங்கள் இல்லாமை அறிதல்"
      },
      "q": {
        "en": "Draw the graph of y = x² + 4x + 3 and hence find the roots of x² + x + 1 = 0.",
        "ta": "y = x² + 4x + 3-இன் வரைபடம் வரைந்து அதனைப் பயன்படுத்தி x² + x + 1 = 0 என்ற சமன்பாட்டின் தீர்வைக் காண்க."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Tabulate and plot y = x² + 4x + 3, subtract x² + x + 1 = 0 from it to get the line y = 3x + 2, draw the line on the same axes, and inspect for intersections.",
          "ta": "விரைவுத் தீர்வு: y = x² + 4x + 3 பரவளையத்தை வரைந்து, அதிலிருந்து x² + x + 1 = 0-ஐக் கழித்து y = 3x + 2 நேர்க்கோட்டைப் பெற்று ஒரே தளத்தில் வரைந்து வெட்டுப்புள்ளிகள் உள்ளதா எனப் பார்க்கவும்.",
          "eq": "y = x^2 + 4x + 3 minus (0 = x^2 + x + 1) => y = 3x + 2",
          "math": {
            "latex": "\\begin{aligned} y &= x^2 + 4x + 3 \\\\ (-) \\quad 0 &= x^2 + x + 1 \\\\ \\hline y &= 3x + 2 \\end{aligned}",
            "display": true,
            "fallback": "y = x^2 + 4x + 3 minus (0 = x^2 + x + 1) => y = 3x + 2"
          }
        },
        {
          "en": "Prepare tables of values for y = x² + 4x + 3 (x from −4 to 2) and for the straight line y = 3x + 2 (x from −2 to 2) and plot both curves (scale: x-axis 1 cm = 1 unit, y-axis 1 cm = 2 units).",
          "ta": "y = x² + 4x + 3 (x = −4 முதல் 2 வரை) மற்றும் y = 3x + 2 (x = −2 முதல் 2 வரை) ஆகியவற்றின் மதிப்பு அட்டவணைகளைத் தயாரித்து வரைபடம் வரையவும்.",
          "eq": "Parabola: (-4,3), (-3,0), (-2,-1), (-1,0), (0,3), (1,8), (2,15); Line: (-2,-4), (-1,-1), (0,2), (1,5), (2,8)",
          "math": {
            "latex": "\\begin{array}{c|ccccccc} x & -4 & -3 & -2 & -1 & 0 & 1 & 2 \\\\ \\hline y = x^2 + 4x + 3 & 3 & 0 & -1 & 0 & 3 & 8 & 15 \\\\ y = 3x + 2 & - & - & -4 & -1 & 2 & 5 & 8 \\end{array}",
            "display": true,
            "fallback": "Parabola: (-4,3), (-3,0), (-2,-1), (-1,0), (0,3), (1,8), (2,15); Line: (-2,-4), (-1,-1), (0,2), (1,5), (2,8)"
          }
        },
        {
          "en": "Observe from the plotted graph that the straight line y = 3x + 2 lies strictly below the parabola y = x² + 4x + 3 and neither intersects nor touches it. Therefore, x² + x + 1 = 0 has no real roots.",
          "ta": "வரைபடத்தில் y = 3x + 2 என்ற நேர்க்கோடு y = x² + 4x + 3 பரவளையத்தை எந்தப் புள்ளியிலும் வெட்டாமலும் தொடாமலும் கீழே செல்கிறது. ஆகவே x² + x + 1 = 0-க்கு மெய் மூலங்கள் இல்லை.",
          "eq": "Line y = 3x + 2 does not intersect or touch y = x^2 + 4x + 3 => no real roots",
          "math": {
            "latex": "(y = x^2 + 4x + 3) \\cap (y = 3x + 2) = \\varnothing \\implies \\text{no real roots}",
            "display": true,
            "fallback": "Line y = 3x + 2 does not intersect or touch y = x^2 + 4x + 3 => no real roots"
          }
        },
        {
          "en": "Understand Deeply — The vertical gap between the parabola and the line is (x² + 4x + 3) − (3x + 2) = x² + x + 1 = (x + 1/2)² + 3/4 ≥ 3/4 > 0 everywhere (and Δ = 1 − 4 = −3 < 0), proving the line can never catch up to the parabola.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பரவளையத்திற்கும் நேர்க்கோட்டிற்கும் இடையிலான செங்குத்து இடைவெளி x² + x + 1 = (x + 1/2)² + 3/4 ≥ 3/4 > 0 (மற்றும் Δ = −3 < 0) என்பதால் அவை ஒருபோதும் சந்திக்காது.",
          "eq": "x^2 + x + 1 = (x + 1/2)^2 + 3/4 >= 3/4 > 0; Delta = 1^2 - 4(1)(1) = -3 < 0",
          "math": {
            "latex": "x^2 + x + 1 = \\left(x + \\dfrac{1}{2}\\right)^2 + \\dfrac{3}{4} \\ge \\dfrac{3}{4} > 0 \\quad (\\Delta = -3 < 0)\\;\\checkmark",
            "display": true,
            "fallback": "x^2 + x + 1 = (x + 1/2)^2 + 3/4 >= 3/4 > 0; Delta = 1^2 - 4(1)(1) = -3 < 0"
          }
        }
      ],
      "answer": "No real roots",
      "answerTa": "மெய் மூலங்கள் இல்லை",
      "answerMath": {
        "latex": "\\text{No real roots}",
        "display": true,
        "fallback": "No real roots"
      },
      "difficulty": {
        "level": "medium",
        "basis": "Graphical quadratic method demonstrating a non-intersecting parabola-line pair."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 135 / PDF p. 141, Tamil printed p. 137 / PDF p. 143.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-54",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.54",
        "ta": "எடுத்துக்காட்டு 3.54"
      },
      "title": {
        "en": "Solving x² + x − 2 = 0 from Its Own Parabola",
        "ta": "y = x² + x − 2 பரவளையத்தின் மூலம் x² + x − 2 = 0-ஐத் தீர்த்தல்"
      },
      "q": {
        "en": "Draw the graph of y = x² + x − 2 and hence solve x² + x − 2 = 0.",
        "ta": "y = x² + x − 2-இன் வரைபடம் வரைந்து அதன் மூலம் x² + x − 2 = 0 என்ற சமன்பாட்டினைத் தீர்க்கவும்."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Prepare a value table for y = x² + x − 2, note that subtracting x² + x − 2 = 0 leaves y = 0 (the X-axis), plot the parabola, and read off its X-axis intercepts.",
          "ta": "விரைவுத் தீர்வு: y = x² + x − 2-க்கு மதிப்பு அட்டவணை தயாரித்து பரவளையம் வரைந்து, x² + x − 2 = 0-ஐக் கழித்தால் y = 0 (X-அச்சு) கிடைப்பதால் பரவளையம் X-அச்சை வெட்டும் புள்ளிகளின் x-மதிப்புகளைப் படிக்கவும்.",
          "eq": "y = x^2 + x - 2 minus (0 = x^2 + x - 2) => y = 0 (X-axis)",
          "math": {
            "latex": "\\begin{aligned} y &= x^2 + x - 2 \\\\ (-) \\quad 0 &= x^2 + x - 2 \\\\ \\hline y &= 0 \\; (\\text{X-axis}) \\end{aligned}",
            "display": true,
            "fallback": "y = x^2 + x - 2 minus (0 = x^2 + x - 2) => y = 0 (X-axis)"
          }
        },
        {
          "en": "Compute ordered pairs for y = x² + x − 2 from x = −3 to x = 2 and plot the smooth parabola (scale: 1 cm = 1 unit on both axes).",
          "ta": "x = −3 முதல் x = 2 வரை y = x² + x − 2-இன் மதிப்புகளைக் கணக்கிட்டு (அளவு திட்டம்: இரு அச்சுகளிலும் 1 செ.மீ = 1 அலகு) பரவளையத்தை வரையவும்.",
          "eq": "Table: (-3, 4), (-2, 0), (-1, -2), (0, -2), (1, 0), (2, 4)",
          "math": {
            "latex": "\\begin{array}{c|cccccc} x & -3 & -2 & -1 & 0 & 1 & 2 \\\\ \\hline y = x^2 + x - 2 & 4 & 0 & -2 & -2 & 0 & 4 \\end{array}",
            "display": true,
            "fallback": "Table: (-3, 4), (-2, 0), (-1, -2), (0, -2), (1, 0), (2, 4)"
          }
        },
        {
          "en": "Mark the two intersections of the parabola with the X-axis: (−2, 0) and (1, 0). Their x-coordinates −2 and 1 give the solution set {−2, 1}.",
          "ta": "பரவளையம் X-அச்சை (−2, 0) மற்றும் (1, 0) ஆகிய புள்ளிகளில் வெட்டுகிறது. இப்புள்ளிகளின் x-ஆயத்தொலைவுகளான −2 மற்றும் 1 என்பன சமன்பாட்டின் தீர்வுகள்.",
          "eq": "X-axis intercepts: (-2, 0) and (1, 0) => Solution set = {-2, 1}",
          "math": {
            "latex": "\\text{X-intercepts: } (-2, 0),\\; (1, 0) \\implies \\text{Solution set} = \\{-2,\\; 1\\}",
            "display": true,
            "fallback": "X-axis intercepts: (-2, 0) and (1, 0) => Solution set = {-2, 1}"
          }
        },
        {
          "en": "Understand Deeply — Notice the symmetry in the table: y takes identical values at x = −1 and x = 0 (both −2), at x = −2 and x = 1 (both 0), and at x = −3 and x = 2 (both 4), because the axis of symmetry lies halfway between the roots at x = (−2 + 1)/2 = −0.5.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — அட்டவணையில் (−1, −2) & (0, −2), (−2, 0) & (1, 0), (−3, 4) & (2, 4) எனச் சமச்சீராக மதிப்புகள் அமைந்துள்ளன; ஏனெனில் சமச்சீர் அச்சு இரு மூலங்களின் நடுவே x = (−2 + 1)/2 = −0.5-இல் உள்ளது.",
          "eq": "x^2 + x - 2 = (x + 2)(x - 1) = 0; axis of symmetry x = -1/2",
          "math": {
            "latex": "x^2 + x - 2 = (x + 2)(x - 1) = 0, \\qquad x_{\\text{sym}} = \\dfrac{-2 + 1}{2} = -\\dfrac{1}{2}\\;\\checkmark",
            "display": true,
            "fallback": "x^2 + x - 2 = (x + 2)(x - 1) = 0; axis of symmetry x = -1/2"
          }
        }
      ],
      "answer": "Solution set = {-2, 1}",
      "answerTa": "தீர்வுக் கணம் = {-2, 1}",
      "answerMath": {
        "latex": "\\text{Solution set} = \\{-2,\\; 1\\}",
        "display": true,
        "fallback": "Solution set = {-2, 1}"
      },
      "difficulty": {
        "level": "easy",
        "basis": "Direct graphical solution reading X-axis intercepts of the given quadratic."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 135 / PDF p. 141, Tamil printed p. 137 / PDF p. 143.",
      "edition": "2025",
      "translationReview": "pending"
    },
    {
      "id": "c10-3-example-3-55",
      "classNum": 10,
      "chapter": "3",
      "exercise": "3.examples",
      "kind": "textbook-example",
      "topic": {
        "en": "Algebra",
        "ta": "இயற்கணிதம்"
      },
      "label": {
        "en": "Example 3.55",
        "ta": "எடுத்துக்காட்டு 3.55"
      },
      "title": {
        "en": "Solving x² − 6x + 9 = 0 via Tangent Line to a Parabola",
        "ta": "பரவளையத்தின் தொடுகோடு மூலம் x² − 6x + 9 = 0-ஐத் தீர்த்தல்"
      },
      "q": {
        "en": "Draw the graph of y = x² − 4x + 3 and use it to solve x² − 6x + 9 = 0.",
        "ta": "y = x² − 4x + 3-இன் வரைபடம் வரைந்து அதன் மூலம் x² − 6x + 9 = 0 என்ற சமன்பாட்டைத் தீர்க்கவும்."
      },
      "steps": [
        {
          "en": "Quick Solution Plan: Plot y = x² − 4x + 3, subtract x² − 6x + 9 = 0 from it to find the line y = 2x − 6, draw this line on the same axes, and read the x-coordinate of the point where they meet.",
          "ta": "விரைவுத் தீர்வு: y = x² − 4x + 3 பரவளையத்தை வரைந்து, அதிலிருந்து x² − 6x + 9 = 0-ஐக் கழித்து y = 2x − 6 நேர்க்கோட்டைப் பெற்று ஒரே தளத்தில் வரைந்து அவை சந்திக்கும் புள்ளியின் x-மதிப்பைக் காண்க.",
          "eq": "y = x^2 - 4x + 3 minus (0 = x^2 - 6x + 9) => y = 2x - 6",
          "math": {
            "latex": "\\begin{aligned} y &= x^2 - 4x + 3 \\\\ (-) \\quad 0 &= x^2 - 6x + 9 \\\\ \\hline y &= 2x - 6 \\end{aligned}",
            "display": true,
            "fallback": "y = x^2 - 4x + 3 minus (0 = x^2 - 6x + 9) => y = 2x - 6"
          }
        },
        {
          "en": "Prepare tables of values for y = x² − 4x + 3 (x from −2 to 4) and for y = 2x − 6 (x from 0 to 5) and plot both on the same grid (scale: x-axis 1 cm = 1 unit, y-axis 1 cm = 2 units).",
          "ta": "y = x² − 4x + 3 (x = −2 முதல் 4 வரை) மற்றும் y = 2x − 6 (x = 0 முதல் 5 வரை) ஆகியவற்றின் மதிப்புகளை அட்டவணைப்படுத்தி வரைபடம் வரையவும்.",
          "eq": "Parabola: (-2,15), (-1,8), (0,3), (1,0), (2,-1), (3,0), (4,3); Line: (0,-6), (1,-4), (2,-2), (3,0), (4,2), (5,4)",
          "math": {
            "latex": "\\begin{array}{c|cccccccc} x & -2 & -1 & 0 & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y = x^2 - 4x + 3 & 15 & 8 & 3 & 0 & -1 & 0 & 3 & - \\\\ y = 2x - 6 & - & - & -6 & -4 & -2 & 0 & 2 & 4 \\end{array}",
            "display": true,
            "fallback": "Parabola: (-2,15), (-1,8), (0,3), (1,0), (2,-1), (3,0), (4,3); Line: (0,-6), (1,-4), (2,-2), (3,0), (4,2), (5,4)"
          }
        },
        {
          "en": "Observe that the line y = 2x − 6 touches the parabola y = x² − 4x + 3 at exactly one point, (3, 0). Hence x = 3 is the only solution (equal roots 3, 3) of x² − 6x + 9 = 0.",
          "ta": "y = 2x − 6 என்ற நேர்க்கோடு y = x² − 4x + 3 பரவளையத்தை (3, 0) என்ற ஒரே புள்ளியில் தொடுகிறது. எனவே x = 3 (சம மூலங்கள் 3, 3) என்பதே x² − 6x + 9 = 0-இன் தீர்வு ஆகும்.",
          "eq": "Single point of contact (3, 0) => x = 3 (solution set {3})",
          "math": {
            "latex": "\\text{Point of tangency: } (3, 0) \\implies x = 3 \\; (\\text{equal roots } 3,\\; 3)",
            "display": true,
            "fallback": "Single point of contact (3, 0) => x = 3 (solution set {3})"
          }
        },
        {
          "en": "Understand Deeply — Algebraically, x² − 6x + 9 = (x − 3)² = 0 has discriminant Δ = 0, which geometrically means the straight line y = 2x − 6 is tangent to the parabola y = x² − 4x + 3 at (3, 0) rather than cutting it twice.",
          "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இயற்கணிதத்தில் x² − 6x + 9 = (x − 3)² = 0-இன் தன்மைகாட்டி Δ = 0 ஆகும்; இதன் வடிவியல் பொருள், y = 2x − 6 நேர்க்கோடு பரவளையத்தை இரு புள்ளிகளில் வெட்டாமல் (3, 0)-இல் தொடுகோடாகச் செல்கிறது என்பதாகும்.",
          "eq": "x^2 - 6x + 9 = (x - 3)^2 = 0 => Delta = (-6)^2 - 4(1)(9) = 0",
          "math": {
            "latex": "x^2 - 6x + 9 = (x - 3)^2 = 0, \\qquad \\Delta = (-6)^2 - 4(1)(9) = 0\\;\\checkmark",
            "display": true,
            "fallback": "x^2 - 6x + 9 = (x - 3)^2 = 0 => Delta = (-6)^2 - 4(1)(9) = 0"
          }
        }
      ],
      "answer": "x = 3 (solution set = {3})",
      "answerTa": "x = 3 (தீர்வுக் கணம் = {3})",
      "answerMath": {
        "latex": "x = 3 \\; (\\text{solution set } = \\{3\\})",
        "display": true,
        "fallback": "x = 3 (solution set = {3})"
      },
      "difficulty": {
        "level": "medium",
        "basis": "Graphical quadratic solution illustrating a tangent line corresponding to a repeated root."
      },
      "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
      "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 136 / PDF p. 142, Tamil printed p. 138 / PDF p. 144.",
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
