/* Grade 10 · Chapter 6 · Trigonometry: TN SCERT 2025 Worked Examples 6.1–6.33.
 * Authored for Project EUREKA V1.0 with ChatGPT-style KaTeX notation and bilingual EN/TA steps.
 * Tamil wording is aligned to the 2025 Tamil medium textbook; independent editorial review remains pending.
 */
(() => {
  'use strict';
  const grade = window.TRIGGLE_CLASSES?.[10];
  const chapter = window.TRIGGLE_CURRICULUM?.grades
    ?.find(g => g.grade === 10)?.chapters
    ?.find(c => String(c.number) === '6');
  if (!grade || !chapter) return;

  const items = [
  {
    "id": "c10-6-example-6-1",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.1",
      "ta": "எடுத்துக்காட்டு 6.1"
    },
    "title": {
      "en": "Difference of squares of tangent and sine",
      "ta": "டேன்ஜென்ட் மற்றும் சைன் வர்க்கங்களின் வேறுபாடு"
    },
    "q": {
      "en": "Prove that tan²θ − sin²θ = tan²θ sin²θ.",
      "ta": "tan²θ − sin²θ = tan²θ sin²θ என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Rewrite sin²θ in terms of tan²θ and cos²θ, factor out tan²θ, and apply 1 − cos²θ = sin²θ.",
        "ta": "விரைவுத் தீர்வு: sin²θ-ஐ tan²θ மற்றும் cos²θ வடிவில் மாற்றி, tan²θ-ஐப் பொதுவாக எடுத்து 1 − cos²θ = sin²θ முற்றொருமையைப் பயன்படுத்துக.",
        "eq": "LHS = tan²θ − sin²θ; use sin²θ = tan²θ · cos²θ",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\tan^2\\theta - \\sin^2\\theta \\\\ \\sin^2\\theta &= \\dfrac{\\sin^2\\theta}{\\cos^2\\theta}\\cdot\\cos^2\\theta = \\tan^2\\theta\\cos^2\\theta\\end{aligned}",
          "display": true,
          "fallback": "LHS = tan²θ − sin²θ; use sin²θ = tan²θ · cos²θ"
        }
      },
      {
        "en": "Substitute sin²θ = (sin²θ / cos²θ) · cos²θ = tan²θ cos²θ into the left-hand side and factor out tan²θ.",
        "ta": "இடப்பக்கத்தில் sin²θ = (sin²θ / cos²θ) · cos²θ = tan²θ cos²θ எனப் பிரதியிட்டு tan²θ-ஐப் பொதுக் காரணியாக எடுக்கவும்.",
        "eq": "LHS = tan²θ − tan²θ cos²θ = tan²θ(1 − cos²θ)",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\tan^2\\theta - \\dfrac{\\sin^2\\theta}{\\cos^2\\theta}\\cdot\\cos^2\\theta \\\\ &= \\tan^2\\theta - \\tan^2\\theta\\cos^2\\theta \\\\ &= \\tan^2\\theta(1 - \\cos^2\\theta)\\end{aligned}",
          "display": true,
          "fallback": "LHS = tan²θ − tan²θ cos²θ = tan²θ(1 − cos²θ)"
        }
      },
      {
        "en": "Apply the Pythagorean identity 1 − cos²θ = sin²θ to obtain the right-hand side.",
        "ta": "பிதாகரஸ் முற்றொருமை 1 − cos²θ = sin²θ என்பதைப் பயன்படுத்தினால் வலப்பக்கம் கிடைக்கும்.",
        "eq": "LHS = tan²θ sin²θ = RHS",
        "math": {
          "latex": "\\text{LHS} = \\tan^2\\theta\\sin^2\\theta = \\text{RHS}",
          "display": true,
          "fallback": "LHS = tan²θ sin²θ = RHS"
        }
      },
      {
        "en": "Understand Deeply — Because tan θ = sin θ / cos θ, multiplying tan²θ by cos²θ recovers sin²θ cleanly. This lets a difference of two squares collapse into a product via 1 − cos²θ = sin²θ.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — tan θ = sin θ / cos θ என்பதால், tan²θ உடன் cos²θ-ஐப் பெருக்கினால் sin²θ கிடைக்கும். இதனால் இரு வர்க்கங்களின் வேறுபாடு 1 − cos²θ = sin²θ வழியாகப் பெருக்கலாகச் சுருங்குகிறது.",
        "eq": "tan²θ − sin²θ = tan²θ(1 − cos²θ) = tan²θ sin²θ",
        "math": {
          "latex": "\\tan^2\\theta - \\sin^2\\theta = \\tan^2\\theta(1 - \\cos^2\\theta) = \\tan^2\\theta\\sin^2\\theta",
          "display": true,
          "fallback": "tan²θ − sin²θ = tan²θ(1 − cos²θ) = tan²θ sin²θ"
        }
      }
    ],
    "answer": "Proved: tan²θ − sin²θ = tan²θ sin²θ",
    "answerTa": "நிரூபிக்கப்பட்டது: tan²θ − sin²θ = tan²θ sin²θ",
    "answerMath": {
      "latex": "\\tan^2\\theta - \\sin^2\\theta = \\tan^2\\theta\\sin^2\\theta",
      "display": true,
      "fallback": "Proved: tan²θ − sin²θ = tan²θ sin²θ"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Single factoring step using tan θ = sin θ / cos θ and 1 − cos²θ = sin²θ."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 244 / PDF p. 250, Tamil printed p. 252 / PDF p. 258.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-2",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.2",
      "ta": "எடுத்துக்காட்டு 6.2"
    },
    "title": {
      "en": "Conjugate rationalization with 1 + cos A",
      "ta": "1 + cos A-இன் இணைக் கோவையால் பகுதியை மாற்றுதல்"
    },
    "q": {
      "en": "Prove that sin A / (1 + cos A) = (1 − cos A) / sin A.",
      "ta": "sin A / (1 + cos A) = (1 − cos A) / sin A என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Multiply numerator and denominator of the LHS by the conjugate (1 − cos A) of (1 + cos A), then use 1 − cos²A = sin²A.",
        "ta": "விரைவுத் தீர்வு: இடப்பக்கத்தின் தொகுதி மற்றும் பகுதியை (1 + cos A)-இன் இணைக் கோவையான (1 − cos A)-ஆல் பெருக்கி, 1 − cos²A = sin²A என்பதைப் பயன்படுத்துக.",
        "eq": "LHS = sin A / (1 + cos A) × (1 − cos A) / (1 − cos A)",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\sin A}{1 + \\cos A} \\times \\dfrac{1 - \\cos A}{1 - \\cos A}",
          "display": true,
          "fallback": "LHS = sin A / (1 + cos A) × (1 − cos A) / (1 − cos A)"
        }
      },
      {
        "en": "Simplify the denominator using the difference-of-squares identity (1 + cos A)(1 − cos A) = 1 − cos²A.",
        "ta": "பகுதியில் (a + b)(a − b) = a² − b² சூத்திரத்தைப் பயன்படுத்தி (1 + cos A)(1 − cos A) = 1 − cos²A எனச் சுருக்கவும்.",
        "eq": "LHS = sin A(1 − cos A) / (1 − cos²A)",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\sin A(1 - \\cos A)}{(1 + \\cos A)(1 - \\cos A)} = \\dfrac{\\sin A(1 - \\cos A)}{1 - \\cos^2 A}",
          "display": true,
          "fallback": "LHS = sin A(1 − cos A) / (1 − cos²A)"
        }
      },
      {
        "en": "Replace 1 − cos²A with sin²A and cancel a common factor of sin A.",
        "ta": "1 − cos²A-க்கு பதிலாக sin²A எனப் பிரதியிட்டு தொகுதி மற்றும் பகுதியில் உள்ள பொதுக் காரணி sin A-ஐ நீக்கவும்.",
        "eq": "LHS = sin A(1 − cos A) / sin²A = (1 − cos A) / sin A = RHS",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\sin A(1 - \\cos A)}{\\sin^2 A} = \\dfrac{1 - \\cos A}{\\sin A} = \\text{RHS}",
          "display": true,
          "fallback": "LHS = sin A(1 − cos A) / sin²A = (1 − cos A) / sin A = RHS"
        }
      },
      {
        "en": "Understand Deeply — Whenever a denominator has 1 ± cos A or 1 ± sin A, multiplying by its conjugate creates 1 − cos²A = sin²A or 1 − sin²A = cos²A, turning a two-term denominator into a single squared term.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — பகுதியில் 1 ± cos A அல்லது 1 ± sin A இருந்தால், அதன் இணைக் கோவையால் பெருக்குவது 1 − cos²A = sin²A அல்லது 1 − sin²A = cos²A உருவாக்கி இரு உறுப்புப் பகுதியை ஒற்றை வர்க்க உறுப்பாக மாற்றும்.",
        "eq": "(1 + cos A)(1 − cos A) = 1 − cos²A = sin²A",
        "math": {
          "latex": "(1 + \\cos A)(1 - \\cos A) = 1 - \\cos^2 A = \\sin^2 A",
          "display": true,
          "fallback": "(1 + cos A)(1 − cos A) = 1 − cos²A = sin²A"
        }
      }
    ],
    "answer": "Proved: sin A / (1 + cos A) = (1 − cos A) / sin A",
    "answerTa": "நிரூபிக்கப்பட்டது: sin A / (1 + cos A) = (1 − cos A) / sin A",
    "answerMath": {
      "latex": "\\dfrac{\\sin A}{1 + \\cos A} = \\dfrac{1 - \\cos A}{\\sin A}",
      "display": true,
      "fallback": "Proved: sin A / (1 + cos A) = (1 − cos A) / sin A"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct conjugate multiplication and Pythagorean identity substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 244 / PDF p. 250, Tamil printed p. 252 / PDF p. 258.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-3",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.3",
      "ta": "எடுத்துக்காட்டு 6.3"
    },
    "title": {
      "en": "Identity linking cot²θ and cosec θ",
      "ta": "cot²θ மற்றும் cosec θ இணைக்கும் முற்றொருமை"
    },
    "q": {
      "en": "Prove that 1 + cot²θ / (1 + cosec θ) = cosec θ.",
      "ta": "1 + cot²θ / (1 + cosec θ) = cosec θ என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Replace cot²θ by cosec²θ − 1, factor it as a difference of squares, and cancel (cosec θ + 1).",
        "ta": "விரைவுத் தீர்வு: cot²θ-க்கு பதிலாக cosec²θ − 1 எனப் பிரதியிட்டு, வர்க்கங்களின் வேறுபாடாகக் காரணிப்படுத்தி (cosec θ + 1)-ஐ நீக்குக.",
        "eq": "cot²θ = cosec²θ − 1",
        "math": {
          "latex": "\\cot^2\\theta = \\operatorname{cosec}^2\\theta - 1",
          "display": true,
          "fallback": "cot²θ = cosec²θ − 1"
        }
      },
      {
        "en": "Substitute cot²θ = cosec²θ − 1 into the left-hand side and factor cosec²θ − 1 = (cosec θ + 1)(cosec θ − 1).",
        "ta": "இடப்பக்கத்தில் cot²θ = cosec²θ − 1 எனப் பிரதியிட்டு, cosec²θ − 1 = (cosec θ + 1)(cosec θ − 1) எனக் காரணிப்படுத்தவும்.",
        "eq": "LHS = 1 + (cosec²θ − 1)/(cosec θ + 1) = 1 + (cosec θ + 1)(cosec θ − 1)/(cosec θ + 1)",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= 1 + \\dfrac{\\operatorname{cosec}^2\\theta - 1}{\\operatorname{cosec}\\theta + 1} \\\\ &= 1 + \\dfrac{(\\operatorname{cosec}\\theta + 1)(\\operatorname{cosec}\\theta - 1)}{\\operatorname{cosec}\\theta + 1}\\end{aligned}",
          "display": true,
          "fallback": "LHS = 1 + (cosec²θ − 1)/(cosec θ + 1) = 1 + (cosec θ + 1)(cosec θ − 1)/(cosec θ + 1)"
        }
      },
      {
        "en": "Cancel the common factor (cosec θ + 1) and simplify.",
        "ta": "பொதுக் காரணியான (cosec θ + 1)-ஐ நீக்கிச் சுருக்கவும்.",
        "eq": "LHS = 1 + (cosec θ − 1) = cosec θ = RHS",
        "math": {
          "latex": "\\text{LHS} = 1 + (\\operatorname{cosec}\\theta - 1) = \\operatorname{cosec}\\theta = \\text{RHS}",
          "display": true,
          "fallback": "LHS = 1 + (cosec θ − 1) = cosec θ = RHS"
        }
      },
      {
        "en": "Understand Deeply — Converting cot²θ directly into cosec²θ − 1 avoids taking a common denominator and immediately exposes (cosec θ + 1) as a cancelling factor.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — cot²θ-ஐ நேரடியாக cosec²θ − 1 என மாற்றுவதால் மீ.பொ.ம எடுக்காமலேயே (cosec θ + 1) என்ற பொதுக் காரணி உடனடியாக நீங்குகிறது.",
        "eq": "1 + (cosec²θ − 1)/(1 + cosec θ) = 1 + (cosec θ − 1) = cosec θ",
        "math": {
          "latex": "1 + \\dfrac{\\operatorname{cosec}^2\\theta - 1}{1 + \\operatorname{cosec}\\theta} = 1 + (\\operatorname{cosec}\\theta - 1) = \\operatorname{cosec}\\theta",
          "display": true,
          "fallback": "1 + (cosec²θ − 1)/(1 + cosec θ) = 1 + (cosec θ − 1) = cosec θ"
        }
      }
    ],
    "answer": "Proved: 1 + cot²θ / (1 + cosec θ) = cosec θ",
    "answerTa": "நிரூபிக்கப்பட்டது: 1 + cot²θ / (1 + cosec θ) = cosec θ",
    "answerMath": {
      "latex": "1 + \\dfrac{\\cot^2\\theta}{1 + \\operatorname{cosec}\\theta} = \\operatorname{cosec}\\theta",
      "display": true,
      "fallback": "Proved: 1 + cot²θ / (1 + cosec θ) = cosec θ"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct application of cosec²θ − 1 = cot²θ and algebraic factoring."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 244 / PDF p. 250, Tamil printed p. 252 / PDF p. 258.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-4",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.4",
      "ta": "எடுத்துக்காட்டு 6.4"
    },
    "title": {
      "en": "Expressing sec θ − cos θ as a product",
      "ta": "sec θ − cos θ-ஐப் பெருக்கலாக எழுதுதல்"
    },
    "q": {
      "en": "Prove that sec θ − cos θ = tan θ sin θ.",
      "ta": "sec θ − cos θ = tan θ sin θ என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Write sec θ as 1/cos θ, combine into a single fraction, use 1 − cos²θ = sin²θ, and split sin²θ/cos θ.",
        "ta": "விரைவுத் தீர்வு: sec θ = 1/cos θ என மாற்றி ஒரே பின்னமாக்கி, 1 − cos²θ = sin²θ பயன்படுத்தி sin²θ/cos θ-ஐப் பிரிக்கவும்.",
        "eq": "LHS = sec θ − cos θ = 1/cos θ − cos θ = (1 − cos²θ)/cos θ",
        "math": {
          "latex": "\\text{LHS} = \\sec\\theta - \\cos\\theta = \\dfrac{1}{\\cos\\theta} - \\cos\\theta = \\dfrac{1 - \\cos^2\\theta}{\\cos\\theta}",
          "display": true,
          "fallback": "LHS = sec θ − cos θ = 1/cos θ − cos θ = (1 − cos²θ)/cos θ"
        }
      },
      {
        "en": "Use the identity 1 − cos²θ = sin²θ in the numerator.",
        "ta": "தொகுதியில் 1 − cos²θ = sin²θ என்ற முற்றொருமையைப் பயன்படுத்தவும்.",
        "eq": "LHS = sin²θ / cos θ",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\sin^2\\theta}{\\cos\\theta}",
          "display": true,
          "fallback": "LHS = sin²θ / cos θ"
        }
      },
      {
        "en": "Split sin²θ as sin θ × sin θ and recognize sin θ / cos θ = tan θ.",
        "ta": "sin²θ-ஐ sin θ × sin θ எனப் பிரித்து, sin θ / cos θ = tan θ என எழுதவும்.",
        "eq": "LHS = (sin θ / cos θ) × sin θ = tan θ sin θ = RHS",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\sin\\theta}{\\cos\\theta} \\times \\sin\\theta = \\tan\\theta\\sin\\theta = \\text{RHS}",
          "display": true,
          "fallback": "LHS = (sin θ / cos θ) × sin θ = tan θ sin θ = RHS"
        }
      },
      {
        "en": "Understand Deeply — Rewriting reciprocal functions (sec, cosec, cot) in terms of sin and cos is a reliable first move when the target side contains tan and sin.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வலப்பக்கத்தில் tan மற்றும் sin இருக்கும்போது, தலைகீழ் விகிதங்களை (sec, cosec, cot) முதலில் sin, cos வடிவிற்கு மாற்றுவது எளிய பாதுகாப்பான வழி.",
        "eq": "sec θ − cos θ = sin²θ / cos θ = tan θ sin θ",
        "math": {
          "latex": "\\sec\\theta - \\cos\\theta = \\dfrac{\\sin^2\\theta}{\\cos\\theta} = \\tan\\theta\\sin\\theta",
          "display": true,
          "fallback": "sec θ − cos θ = sin²θ / cos θ = tan θ sin θ"
        }
      }
    ],
    "answer": "Proved: sec θ − cos θ = tan θ sin θ",
    "answerTa": "நிரூபிக்கப்பட்டது: sec θ − cos θ = tan θ sin θ",
    "answerMath": {
      "latex": "\\sec\\theta - \\cos\\theta = \\tan\\theta\\sin\\theta",
      "display": true,
      "fallback": "Proved: sec θ − cos θ = tan θ sin θ"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two-step simplification using sec θ = 1/cos θ and 1 − cos²θ = sin²θ."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 245 / PDF p. 251, Tamil printed p. 253 / PDF p. 259.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-5",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.5",
      "ta": "எடுத்துக்காட்டு 6.5"
    },
    "title": {
      "en": "Square-root trigonometric identity with 1 ± cos θ",
      "ta": "1 ± cos θ கொண்ட வர்க்கமூல முக்கோணவியல் முற்றொருமை"
    },
    "q": {
      "en": "Prove that √((1 + cos θ) / (1 − cos θ)) = cosec θ + cot θ.",
      "ta": "√((1 + cos θ) / (1 − cos θ)) = cosec θ + cot θ என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Multiply numerator and denominator inside the square root by (1 + cos θ) so both become perfect squares.",
        "ta": "விரைவுத் தீர்வு: வர்க்கமூலத்திற்குள் தொகுதி மற்றும் பகுதியை (1 + cos θ)-ஆல் பெருக்கி இரண்டையும் முழு வர்க்கங்களாக மாற்றவும்.",
        "eq": "LHS = √(((1 + cos θ)/(1 − cos θ)) × ((1 + cos θ)/(1 + cos θ)))",
        "math": {
          "latex": "\\text{LHS} = \\sqrt{\\dfrac{1 + \\cos\\theta}{1 - \\cos\\theta} \\times \\dfrac{1 + \\cos\\theta}{1 + \\cos\\theta}}",
          "display": true,
          "fallback": "LHS = √(((1 + cos θ)/(1 − cos θ)) × ((1 + cos θ)/(1 + cos θ)))"
        }
      },
      {
        "en": "Simplify the denominator using 1 − cos²θ = sin²θ and take the square root of numerator and denominator (for acute θ, 1 + cos θ > 0 and sin θ > 0).",
        "ta": "பகுதியில் 1 − cos²θ = sin²θ எனப் பிரதியிட்டு தொகுதி மற்றும் பகுதியின் வர்க்கமூலம் எடுக்கவும்.",
        "eq": "LHS = √((1 + cos θ)² / (1 − cos²θ)) = (1 + cos θ) / √(sin²θ) = (1 + cos θ) / sin θ",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\sqrt{\\dfrac{(1 + \\cos\\theta)^2}{1 - \\cos^2\\theta}} \\\\ &= \\dfrac{1 + \\cos\\theta}{\\sqrt{\\sin^2\\theta}} = \\dfrac{1 + \\cos\\theta}{\\sin\\theta}\\end{aligned}",
          "display": true,
          "fallback": "LHS = √((1 + cos θ)² / (1 − cos²θ)) = (1 + cos θ) / √(sin²θ) = (1 + cos θ) / sin θ"
        }
      },
      {
        "en": "Split the fraction into two terms to get cosec θ + cot θ.",
        "ta": "பின்னத்தை இரு உறுப்புகளாகப் பிரித்தால் cosec θ + cot θ கிடைக்கும்.",
        "eq": "LHS = 1/sin θ + cos θ/sin θ = cosec θ + cot θ = RHS",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{1}{\\sin\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta} = \\operatorname{cosec}\\theta + \\cot\\theta = \\text{RHS}",
          "display": true,
          "fallback": "LHS = 1/sin θ + cos θ/sin θ = cosec θ + cot θ = RHS"
        }
      },
      {
        "en": "Understand Deeply — Multiplying by the conjugate of the denominator under a radical simultaneously makes the numerator a square (1 + cos θ)² and converts the denominator to sin²θ, clearing the square root cleanly.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வர்க்கமூலத்திற்குள் பகுதியின் இணைக் கோவையால் பெருக்குவதால் தொகுதி (1 + cos θ)² எனவும் பகுதி sin²θ எனவும் முழு வர்க்கங்களாகி வர்க்கமூலம் எளிதாக நீங்குகிறது.",
        "eq": "√((1 + cos θ)/(1 − cos θ)) = (1 + cos θ)/sin θ = cosec θ + cot θ",
        "math": {
          "latex": "\\sqrt{\\dfrac{1 + \\cos\\theta}{1 - \\cos\\theta}} = \\dfrac{1 + \\cos\\theta}{\\sin\\theta} = \\operatorname{cosec}\\theta + \\cot\\theta",
          "display": true,
          "fallback": "√((1 + cos θ)/(1 − cos θ)) = (1 + cos θ)/sin θ = cosec θ + cot θ"
        }
      }
    ],
    "answer": "Proved: √((1 + cos θ) / (1 − cos θ)) = cosec θ + cot θ",
    "answerTa": "நிரூபிக்கப்பட்டது: √((1 + cos θ) / (1 − cos θ)) = cosec θ + cot θ",
    "answerMath": {
      "latex": "\\sqrt{\\dfrac{1 + \\cos\\theta}{1 - \\cos\\theta}} = \\operatorname{cosec}\\theta + \\cot\\theta",
      "display": true,
      "fallback": "Proved: √((1 + cos θ) / (1 − cos θ)) = cosec θ + cot θ"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Standard conjugate rationalization under a square root."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 245 / PDF p. 251, Tamil printed p. 253 / PDF p. 259.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-6",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.6",
      "ta": "எடுத்துக்காட்டு 6.6"
    },
    "title": {
      "en": "Subtracting trigonometric fractions to get cot θ",
      "ta": "முக்கோணவியல் பின்னங்களின் கழித்தல் மூலம் cot θ பெறுதல்"
    },
    "q": {
      "en": "Prove that sec θ / sin θ − sin θ / cos θ = cot θ.",
      "ta": "sec θ / sin θ − sin θ / cos θ = cot θ என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Express sec θ as 1/cos θ, combine the two fractions over the common denominator sin θ cos θ, and simplify with 1 − sin²θ = cos²θ.",
        "ta": "விரைவுத் தீர்வு: sec θ = 1/cos θ என மாற்றி, sin θ cos θ என்ற பொதுப் பகுதியின் கீழ் இணைத்து 1 − sin²θ = cos²θ பயன்படுத்தவும்.",
        "eq": "LHS = (1/cos θ)/sin θ − sin θ/cos θ = 1/(sin θ cos θ) − sin θ/cos θ",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\frac{1}{\\cos\\theta}}{\\sin\\theta} - \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{1}{\\sin\\theta\\cos\\theta} - \\dfrac{\\sin\\theta}{\\cos\\theta}",
          "display": true,
          "fallback": "LHS = (1/cos θ)/sin θ − sin θ/cos θ = 1/(sin θ cos θ) − sin θ/cos θ"
        }
      },
      {
        "en": "Take sin θ cos θ as the common denominator and combine the numerators.",
        "ta": "sin θ cos θ-ஐப் பொதுப் பகுதியாக எடுத்துத் தொகுதிகளைக் கழிக்கவும்.",
        "eq": "LHS = (1 − sin²θ) / (sin θ cos θ)",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{1 - \\sin^2\\theta}{\\sin\\theta\\cos\\theta}",
          "display": true,
          "fallback": "LHS = (1 − sin²θ) / (sin θ cos θ)"
        }
      },
      {
        "en": "Substitute 1 − sin²θ = cos²θ and cancel one factor of cos θ.",
        "ta": "1 − sin²θ = cos²θ எனப் பிரதியிட்டு ஒரு cos θ காரணியை நீக்கவும்.",
        "eq": "LHS = cos²θ / (sin θ cos θ) = cos θ / sin θ = cot θ = RHS",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{\\cos\\theta}{\\sin\\theta} = \\cot\\theta = \\text{RHS}",
          "display": true,
          "fallback": "LHS = cos²θ / (sin θ cos θ) = cos θ / sin θ = cot θ = RHS"
        }
      },
      {
        "en": "Understand Deeply — Notice that sec θ / sin θ = 1/(sin θ cos θ) already contains cos θ in its denominator, so the second term only needs multiplying by sin θ/sin θ to match denominators.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — sec θ / sin θ = 1/(sin θ cos θ) பகுதியில் ஏற்கனவே cos θ உள்ளதால், இரண்டாவது பின்னத்தை sin θ/sin θ ஆல் பெருக்கினால் போதும்; உடனே 1 − sin²θ = cos²θ கிடைக்கும்.",
        "eq": "sec θ / sin θ − sin θ / cos θ = cos²θ / (sin θ cos θ) = cot θ",
        "math": {
          "latex": "\\dfrac{\\sec\\theta}{\\sin\\theta} - \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{\\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\cot\\theta",
          "display": true,
          "fallback": "sec θ / sin θ − sin θ / cos θ = cos²θ / (sin θ cos θ) = cot θ"
        }
      }
    ],
    "answer": "Proved: sec θ / sin θ − sin θ / cos θ = cot θ",
    "answerTa": "நிரூபிக்கப்பட்டது: sec θ / sin θ − sin θ / cos θ = cot θ",
    "answerMath": {
      "latex": "\\dfrac{\\sec\\theta}{\\sin\\theta} - \\dfrac{\\sin\\theta}{\\cos\\theta} = \\cot\\theta",
      "display": true,
      "fallback": "Proved: sec θ / sin θ − sin θ / cos θ = cot θ"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Straightforward conversion to sin/cos and common denominator."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 245 / PDF p. 251, Tamil printed p. 253 / PDF p. 259.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-7",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.7",
      "ta": "எடுத்துக்காட்டு 6.7"
    },
    "title": {
      "en": "Grouping a four-term two-angle identity",
      "ta": "இரு கோணங்கள் கொண்ட நான்கு உறுப்பு முற்றொருமை"
    },
    "q": {
      "en": "Prove that sin²A cos²B + cos²A sin²B + cos²A cos²B + sin²A sin²B = 1.",
      "ta": "sin²A cos²B + cos²A sin²B + cos²A cos²B + sin²A sin²B = 1 என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Rearrange and group terms by sin²A and cos²A, then apply sin²B + cos²B = 1 and sin²A + cos²A = 1.",
        "ta": "விரைவுத் தீர்வு: sin²A மற்றும் cos²A உள்ள உறுப்புகளைத் தனித்தனியாகக் குழுவாக்கி, sin²B + cos²B = 1 மற்றும் sin²A + cos²A = 1 ஆகியவற்றைப் பயன்படுத்தவும்.",
        "eq": "LHS = (sin²A cos²B + sin²A sin²B) + (cos²A sin²B + cos²A cos²B)",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\sin^2 A\\cos^2 B + \\sin^2 A\\sin^2 B \\\\ &\\quad + \\cos^2 A\\sin^2 B + \\cos^2 A\\cos^2 B\\end{aligned}",
          "display": true,
          "fallback": "LHS = (sin²A cos²B + sin²A sin²B) + (cos²A sin²B + cos²A cos²B)"
        }
      },
      {
        "en": "Factor sin²A from the first pair and cos²A from the second pair.",
        "ta": "முதல் இரு உறுப்புகளிலிருந்து sin²A-ஐயும், அடுத்த இரு உறுப்புகளிலிருந்து cos²A-ஐயும் பொதுவாக எடுக்கவும்.",
        "eq": "LHS = sin²A(cos²B + sin²B) + cos²A(sin²B + cos²B)",
        "math": {
          "latex": "\\text{LHS} = \\sin^2 A(\\cos^2 B + \\sin^2 B) + \\cos^2 A(\\sin^2 B + \\cos^2 B)",
          "display": true,
          "fallback": "LHS = sin²A(cos²B + sin²B) + cos²A(sin²B + cos²B)"
        }
      },
      {
        "en": "Use sin²B + cos²B = 1, then sin²A + cos²A = 1.",
        "ta": "sin²B + cos²B = 1 எனவும், பின்னர் sin²A + cos²A = 1 எனவும் பிரதியிடவும்.",
        "eq": "LHS = sin²A(1) + cos²A(1) = sin²A + cos²A = 1 = RHS",
        "math": {
          "latex": "\\text{LHS} = \\sin^2 A(1) + \\cos^2 A(1) = \\sin^2 A + \\cos^2 A = 1 = \\text{RHS}",
          "display": true,
          "fallback": "LHS = sin²A(1) + cos²A(1) = sin²A + cos²A = 1 = RHS"
        }
      },
      {
        "en": "Understand Deeply — The four terms are simply the full expansion of (sin²A + cos²A)(sin²B + cos²B) = 1 × 1 = 1! Recognizing this product structure makes the identity instant.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இந்த நான்கு உறுப்புகளும் (sin²A + cos²A)(sin²B + cos²B) = 1 × 1 = 1 என்பதன் விரிவாக்கமே! இந்தப் பெருக்கல் அமைப்பை உணர்ந்தால் நிரூபணம் மிக எளிது.",
        "eq": "(sin²A + cos²A)(sin²B + cos²B) = 1 × 1 = 1",
        "math": {
          "latex": "(\\sin^2 A + \\cos^2 A)(\\sin^2 B + \\cos^2 B) = 1 \\times 1 = 1",
          "display": true,
          "fallback": "(sin²A + cos²A)(sin²B + cos²B) = 1 × 1 = 1"
        }
      }
    ],
    "answer": "Proved: sin²A cos²B + cos²A sin²B + cos²A cos²B + sin²A sin²B = 1",
    "answerTa": "நிரூபிக்கப்பட்டது: sin²A cos²B + cos²A sin²B + cos²A cos²B + sin²A sin²B = 1",
    "answerMath": {
      "latex": "\\sin^2 A\\cos^2 B + \\cos^2 A\\sin^2 B + \\cos^2 A\\cos^2 B + \\sin^2 A\\sin^2 B = 1",
      "display": true,
      "fallback": "Proved: sin²A cos²B + cos²A sin²B + cos²A cos²B + sin²A sin²B = 1"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Factoring by grouping with two Pythagorean identities."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 245 / PDF p. 251, Tamil printed p. 253 / PDF p. 259.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-8",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.8",
      "ta": "எடுத்துக்காட்டு 6.8"
    },
    "title": {
      "en": "Conditional identity with cos θ ± sin θ",
      "ta": "cos θ ± sin θ சார்ந்த நிபந்தனை முற்றொருமை"
    },
    "q": {
      "en": "If cos θ + sin θ = √2 cos θ, then prove that cos θ − sin θ = √2 sin θ.",
      "ta": "cos θ + sin θ = √2 cos θ எனில், cos θ − sin θ = √2 sin θ என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Square both sides of cos θ + sin θ = √2 cos θ, rearrange to isolate cos²θ − sin²θ, factor as (cos θ + sin θ)(cos θ − sin θ), and substitute the given relation.",
        "ta": "விரைவுத் தீர்வு: cos θ + sin θ = √2 cos θ-இன் இருபுறமும் வர்க்கப்படுத்தி, cos²θ − sin²θ-ஐத் தனிமைப்படுத்தி காரணிப்படுத்தி கொடுக்கப்பட்ட சமன்பாட்டைப் பிரதியிடவும்.",
        "eq": "(cos θ + sin θ)² = (√2 cos θ)² ⇒ cos²θ + sin²θ + 2 sin θ cos θ = 2 cos²θ",
        "math": {
          "latex": "\\begin{aligned}(\\cos\\theta + \\sin\\theta)^2 &= (\\sqrt{2}\\cos\\theta)^2 \\\\ \\cos^2\\theta + \\sin^2\\theta + 2\\sin\\theta\\cos\\theta &= 2\\cos^2\\theta\\end{aligned}",
          "display": true,
          "fallback": "(cos θ + sin θ)² = (√2 cos θ)² ⇒ cos²θ + sin²θ + 2 sin θ cos θ = 2 cos²θ"
        }
      },
      {
        "en": "Move cos²θ and sin²θ to the right side so that cos²θ − sin²θ equals 2 sin θ cos θ.",
        "ta": "cos²θ மற்றும் sin²θ உறுப்புகளை வலப்புறம் கொண்டு சென்று சுருக்கவும்.",
        "eq": "2 cos²θ − cos²θ − sin²θ = 2 sin θ cos θ ⇒ cos²θ − sin²θ = 2 sin θ cos θ",
        "math": {
          "latex": "\\begin{aligned}2\\cos^2\\theta - \\cos^2\\theta - \\sin^2\\theta &= 2\\sin\\theta\\cos\\theta \\\\ \\cos^2\\theta - \\sin^2\\theta &= 2\\sin\\theta\\cos\\theta\\end{aligned}",
          "display": true,
          "fallback": "2 cos²θ − cos²θ − sin²θ = 2 sin θ cos θ ⇒ cos²θ − sin²θ = 2 sin θ cos θ"
        }
      },
      {
        "en": "Factor cos²θ − sin²θ = (cos θ + sin θ)(cos θ − sin θ) and substitute cos θ + sin θ = √2 cos θ.",
        "ta": "cos²θ − sin²θ = (cos θ + sin θ)(cos θ − sin θ) எனக் காரணிப்படுத்தி, cos θ + sin θ = √2 cos θ எனப் பிரதியிடவும்.",
        "eq": "(cos θ + sin θ)(cos θ − sin θ) = 2 sin θ cos θ ⇒ cos θ − sin θ = (2 sin θ cos θ)/(√2 cos θ) = √2 sin θ",
        "math": {
          "latex": "\\begin{aligned}(\\cos\\theta + \\sin\\theta)(\\cos\\theta - \\sin\\theta) &= 2\\sin\\theta\\cos\\theta \\\\ \\cos\\theta - \\sin\\theta &= \\dfrac{2\\sin\\theta\\cos\\theta}{\\cos\\theta + \\sin\\theta} \\\\ &= \\dfrac{2\\sin\\theta\\cos\\theta}{\\sqrt{2}\\cos\\theta} = \\sqrt{2}\\sin\\theta\\end{aligned}",
          "display": true,
          "fallback": "(cos θ + sin θ)(cos θ − sin θ) = 2 sin θ cos θ ⇒ cos θ − sin θ = (2 sin θ cos θ)/(√2 cos θ) = √2 sin θ"
        }
      },
      {
        "en": "Understand Deeply — Another neat check: (cos θ + sin θ)² + (cos θ − sin θ)² = 2(cos²θ + sin²θ) = 2. Substituting (cos θ + sin θ)² = 2 cos²θ gives (cos θ − sin θ)² = 2 − 2 cos²θ = 2 sin²θ.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (cos θ + sin θ)² + (cos θ − sin θ)² = 2(cos²θ + sin²θ) = 2 என்பதையும் கவனிக்கலாம். இதில் (cos θ + sin θ)² = 2 cos²θ பிரதியிட்டால் (cos θ − sin θ)² = 2(1 − cos²θ) = 2 sin²θ என உடனே சரிபார்க்கலாம்.",
        "eq": "(cos θ − sin θ)² = 2 − 2 cos²θ = 2 sin²θ",
        "math": {
          "latex": "(\\cos\\theta - \\sin\\theta)^2 = 2 - 2\\cos^2\\theta = 2\\sin^2\\theta",
          "display": true,
          "fallback": "(cos θ − sin θ)² = 2 − 2 cos²θ = 2 sin²θ"
        }
      }
    ],
    "answer": "Proved: cos θ − sin θ = √2 sin θ",
    "answerTa": "நிரூபிக்கப்பட்டது: cos θ − sin θ = √2 sin θ",
    "answerMath": {
      "latex": "\\cos\\theta - \\sin\\theta = \\sqrt{2}\\sin\\theta",
      "display": true,
      "fallback": "Proved: cos θ − sin θ = √2 sin θ"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Requires squaring, rearranging to a difference of squares, and substituting the given condition."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 245 / PDF p. 251, Tamil printed p. 254 / PDF p. 260.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-9",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.9",
      "ta": "எடுத்துக்காட்டு 6.9"
    },
    "title": {
      "en": "Product of three trigonometric factors equalling 1",
      "ta": "மூன்று முக்கோணவியல் காரணிகளின் பெருக்கற்பலன் 1"
    },
    "q": {
      "en": "Prove that (cosec θ − sin θ)(sec θ − cos θ)(tan θ + cot θ) = 1.",
      "ta": "(cosec θ − sin θ)(sec θ − cos θ)(tan θ + cot θ) = 1 என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Convert every ratio in all three brackets to sin θ and cos θ, combine each bracket into a single fraction, and cancel common factors.",
        "ta": "விரைவுத் தீர்வு: மூன்று அடைப்புக்குறிகளிலும் உள்ள அனைத்து விகிதங்களையும் sin θ, cos θ வடிவிற்கு மாற்றி, ஒவ்வொரு அடைப்பையும் ஒரே பின்னமாக்கி பொதுக் காரணிகளை நீக்கவும்.",
        "eq": "LHS = (1/sin θ − sin θ)(1/cos θ − cos θ)(sin θ/cos θ + cos θ/sin θ)",
        "math": {
          "latex": "\\text{LHS} = \\left(\\dfrac{1}{\\sin\\theta} - \\sin\\theta\\right)\\left(\\dfrac{1}{\\cos\\theta} - \\cos\\theta\\right)\\left(\\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta}\\right)",
          "display": true,
          "fallback": "LHS = (1/sin θ − sin θ)(1/cos θ − cos θ)(sin θ/cos θ + cos θ/sin θ)"
        }
      },
      {
        "en": "Take common denominators inside each of the three parentheses.",
        "ta": "ஒவ்வொரு அடைப்புக்குறிக்குள்ளும் பொதுப் பகுதி எடுத்துச் சுருக்கவும்.",
        "eq": "LHS = ((1 − sin²θ)/sin θ) × ((1 − cos²θ)/cos θ) × ((sin²θ + cos²θ)/(sin θ cos θ))",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{1 - \\sin^2\\theta}{\\sin\\theta} \\times \\dfrac{1 - \\cos^2\\theta}{\\cos\\theta} \\times \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}",
          "display": true,
          "fallback": "LHS = ((1 − sin²θ)/sin θ) × ((1 − cos²θ)/cos θ) × ((sin²θ + cos²θ)/(sin θ cos θ))"
        }
      },
      {
        "en": "Apply 1 − sin²θ = cos²θ, 1 − cos²θ = sin²θ, and sin²θ + cos²θ = 1, then cancel.",
        "ta": "1 − sin²θ = cos²θ, 1 − cos²θ = sin²θ மற்றும் sin²θ + cos²θ = 1 எனப் பிரதியிட்டு சுருக்கவும்.",
        "eq": "LHS = (cos²θ · sin²θ · 1) / (sin²θ cos²θ) = 1 = RHS",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\cos^2\\theta\\sin^2\\theta \\times 1}{\\sin^2\\theta\\cos^2\\theta} = 1 = \\text{RHS}",
          "display": true,
          "fallback": "LHS = (cos²θ · sin²θ · 1) / (sin²θ cos²θ) = 1 = RHS"
        }
      },
      {
        "en": "Understand Deeply — All three Pythagorean forms appear together in one product: 1 − sin²θ, 1 − cos²θ, and sin²θ + cos²θ, and their numerators match the combined denominator sin²θ cos²θ exactly.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — மூன்று பிதாகரஸ் வடிவங்களும் (1 − sin²θ, 1 − cos²θ, sin²θ + cos²θ) ஒரே பெருக்கலில் தோன்றி தொகுதியும் பகுதியும் sin²θ cos²θ ஆகச் சமமாகி 1-ஐத் தருகின்றன.",
        "eq": "(cos²θ/sin θ)(sin²θ/cos θ)(1/(sin θ cos θ)) = 1",
        "math": {
          "latex": "\\dfrac{\\cos^2\\theta}{\\sin\\theta}\\cdot\\dfrac{\\sin^2\\theta}{\\cos\\theta}\\cdot\\dfrac{1}{\\sin\\theta\\cos\\theta} = 1",
          "display": true,
          "fallback": "(cos²θ/sin θ)(sin²θ/cos θ)(1/(sin θ cos θ)) = 1"
        }
      }
    ],
    "answer": "Proved: (cosec θ − sin θ)(sec θ − cos θ)(tan θ + cot θ) = 1",
    "answerTa": "நிரூபிக்கப்பட்டது: (cosec θ − sin θ)(sec θ − cos θ)(tan θ + cot θ) = 1",
    "answerMath": {
      "latex": "(\\operatorname{cosec}\\theta - \\sin\\theta)(\\sec\\theta - \\cos\\theta)(\\tan\\theta + \\cot\\theta) = 1",
      "display": true,
      "fallback": "Proved: (cosec θ − sin θ)(sec θ − cos θ)(tan θ + cot θ) = 1"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Uniform conversion to sin/cos and cancellation via Pythagorean identities."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 246 / PDF p. 252, Tamil printed p. 254 / PDF p. 260.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-10",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.10",
      "ta": "எடுத்துக்காட்டு 6.10"
    },
    "title": {
      "en": "Sum of conjugate fractions with 1 ± cos A",
      "ta": "1 ± cos A பகுதிகள் கொண்ட பின்னங்களின் கூடுதல்"
    },
    "q": {
      "en": "Prove that sin A / (1 + cos A) + sin A / (1 − cos A) = 2 cosec A.",
      "ta": "sin A / (1 + cos A) + sin A / (1 − cos A) = 2 cosec A என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Combine the two fractions using the common denominator (1 + cos A)(1 − cos A) = 1 − cos²A = sin²A.",
        "ta": "விரைவுத் தீர்வு: (1 + cos A)(1 − cos A) என்ற பொதுப் பகுதியின் கீழ் இரு பின்னங்களையும் கூட்டி 1 − cos²A = sin²A பயன்படுத்தவும்.",
        "eq": "LHS = [sin A(1 − cos A) + sin A(1 + cos A)] / [(1 + cos A)(1 − cos A)]",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\sin A(1 - \\cos A) + \\sin A(1 + \\cos A)}{(1 + \\cos A)(1 - \\cos A)}",
          "display": true,
          "fallback": "LHS = [sin A(1 − cos A) + sin A(1 + cos A)] / [(1 + cos A)(1 − cos A)]"
        }
      },
      {
        "en": "Expand the numerator so the ± sin A cos A terms cancel, and write the denominator as 1 − cos²A.",
        "ta": "தொகுதியை விரிவுபடுத்தி ± sin A cos A உறுப்புகளை நீக்கி, பகுதியை 1 − cos²A என எழுதவும்.",
        "eq": "LHS = (sin A − sin A cos A + sin A + sin A cos A) / (1 − cos²A) = 2 sin A / (1 − cos²A)",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\dfrac{\\sin A - \\sin A\\cos A + \\sin A + \\sin A\\cos A}{1 - \\cos^2 A} \\\\ &= \\dfrac{2\\sin A}{1 - \\cos^2 A}\\end{aligned}",
          "display": true,
          "fallback": "LHS = (sin A − sin A cos A + sin A + sin A cos A) / (1 − cos²A) = 2 sin A / (1 − cos²A)"
        }
      },
      {
        "en": "Replace 1 − cos²A with sin²A and simplify to 2 cosec A.",
        "ta": "1 − cos²A = sin²A எனப் பிரதியிட்டு 2 cosec A எனச் சுருக்கவும்.",
        "eq": "LHS = 2 sin A / sin²A = 2 / sin A = 2 cosec A = RHS",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{2\\sin A}{\\sin^2 A} = \\dfrac{2}{\\sin A} = 2\\operatorname{cosec} A = \\text{RHS}",
          "display": true,
          "fallback": "LHS = 2 sin A / sin²A = 2 / sin A = 2 cosec A = RHS"
        }
      },
      {
        "en": "Understand Deeply — Because the two denominators (1 + cos A) and (1 − cos A) are conjugates, taking their product immediately yields sin²A while the cross-terms in the numerator cancel by symmetry.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (1 + cos A) மற்றும் (1 − cos A) ஆகியவை இணைக் கோவைகள் என்பதால், அவற்றின் பெருக்கல் உடனே sin²A ஆகிறது; சமச்சீரால் தொகுதியின் குறுக்கு உறுப்புகள் நீங்குகின்றன.",
        "eq": "sin A/(1 + cos A) + sin A/(1 − cos A) = 2 sin A / sin²A = 2 cosec A",
        "math": {
          "latex": "\\dfrac{\\sin A}{1 + \\cos A} + \\dfrac{\\sin A}{1 - \\cos A} = \\dfrac{2\\sin A}{\\sin^2 A} = 2\\operatorname{cosec} A",
          "display": true,
          "fallback": "sin A/(1 + cos A) + sin A/(1 − cos A) = 2 sin A / sin²A = 2 cosec A"
        }
      }
    ],
    "answer": "Proved: sin A / (1 + cos A) + sin A / (1 − cos A) = 2 cosec A",
    "answerTa": "நிரூபிக்கப்பட்டது: sin A / (1 + cos A) + sin A / (1 − cos A) = 2 cosec A",
    "answerMath": {
      "latex": "\\dfrac{\\sin A}{1 + \\cos A} + \\dfrac{\\sin A}{1 - \\cos A} = 2\\operatorname{cosec} A",
      "display": true,
      "fallback": "Proved: sin A / (1 + cos A) + sin A / (1 − cos A) = 2 cosec A"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Adding two fractions with conjugate denominators."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 246 / PDF p. 252, Tamil printed p. 254 / PDF p. 260.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-11",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.11",
      "ta": "எடுத்துக்காட்டு 6.11"
    },
    "title": {
      "en": "Finding cos θ from cosec θ + cot θ = P",
      "ta": "cosec θ + cot θ = P என்பதிலிருந்து cos θ காணுதல்"
    },
    "q": {
      "en": "If cosec θ + cot θ = P, then prove that cos θ = (P² − 1) / (P² + 1).",
      "ta": "cosec θ + cot θ = P எனில், cos θ = (P² − 1) / (P² + 1) என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Use cosec²θ − cot²θ = 1 to get cosec θ − cot θ = 1/P, then add and subtract with cosec θ + cot θ = P to find 2 cosec θ and 2 cot θ, and divide.",
        "ta": "விரைவுத் தீர்வு: cosec²θ − cot²θ = 1 முற்றொருமை மூலம் cosec θ − cot θ = 1/P எனப் பெற்று, கொடுக்கப்பட்ட சமன்பாட்டுடன் கூட்டி மற்றும் கழித்து 2 cosec θ, 2 cot θ கண்டு வகுக்கவும்.",
        "eq": "cosec θ + cot θ = P ...(1); cosec²θ − cot²θ = 1 ⇒ cosec θ − cot θ = 1/P ...(2)",
        "math": {
          "latex": "\\begin{aligned}\\operatorname{cosec}\\theta + \\cot\\theta &= P \\qquad \\dots(1) \\\\ \\operatorname{cosec}^2\\theta - \\cot^2\\theta &= 1 \\\\ \\Rightarrow \\operatorname{cosec}\\theta - \\cot\\theta &= \\dfrac{1}{\\operatorname{cosec}\\theta + \\cot\\theta} = \\dfrac{1}{P} \\qquad \\dots(2)\\end{aligned}",
          "display": true,
          "fallback": "cosec θ + cot θ = P ...(1); cosec²θ − cot²θ = 1 ⇒ cosec θ − cot θ = 1/P ...(2)"
        }
      },
      {
        "en": "Add equations (1) and (2) to express 2 cosec θ in terms of P.",
        "ta": "சமன்பாடுகள் (1) மற்றும் (2)-ஐக் கூட்டி 2 cosec θ-ஐ P வடிவில் எழுதவும்.",
        "eq": "2 cosec θ = P + 1/P = (P² + 1)/P ...(3)",
        "math": {
          "latex": "2\\operatorname{cosec}\\theta = P + \\dfrac{1}{P} = \\dfrac{P^2 + 1}{P} \\qquad \\dots(3)",
          "display": true,
          "fallback": "2 cosec θ = P + 1/P = (P² + 1)/P ...(3)"
        }
      },
      {
        "en": "Subtract equation (2) from equation (1) to express 2 cot θ in terms of P.",
        "ta": "சமன்பாடு (1)-இலிருந்து (2)-ஐக் கழித்து 2 cot θ-ஐ P வடிவில் எழுதவும்.",
        "eq": "2 cot θ = P − 1/P = (P² − 1)/P ...(4)",
        "math": {
          "latex": "2\\cot\\theta = P - \\dfrac{1}{P} = \\dfrac{P^2 - 1}{P} \\qquad \\dots(4)",
          "display": true,
          "fallback": "2 cot θ = P − 1/P = (P² − 1)/P ...(4)"
        }
      },
      {
        "en": "Divide equation (4) by equation (3) and simplify cot θ / cosec θ = cos θ.",
        "ta": "சமன்பாடு (4)-ஐ (3)-ஆல் வகுத்து, cot θ / cosec θ = cos θ எனச் சுருக்கவும்.",
        "eq": "(2 cot θ) / (2 cosec θ) = ((P² − 1)/P) × (P/(P² + 1)) ⇒ cos θ = (P² − 1)/(P² + 1)",
        "math": {
          "latex": "\\dfrac{2\\cot\\theta}{2\\operatorname{cosec}\\theta} = \\dfrac{P^2 - 1}{P} \\times \\dfrac{P}{P^2 + 1} \\Rightarrow \\cos\\theta = \\dfrac{P^2 - 1}{P^2 + 1}",
          "display": true,
          "fallback": "(2 cot θ) / (2 cosec θ) = ((P² − 1)/P) × (P/(P² + 1)) ⇒ cos θ = (P² − 1)/(P² + 1)"
        }
      },
      {
        "en": "Understand Deeply — Because (cosec θ + cot θ)(cosec θ − cot θ) = 1, the sum and difference are exact reciprocals (P and 1/P). The same reciprocal trick works for sec θ ± tan θ.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (cosec θ + cot θ)(cosec θ − cot θ) = 1 என்பதால், கூட்டலும் கழித்தலும் ஒன்றின் தலைகீழியாக (P மற்றும் 1/P) அமைகின்றன. இதே உத்தி sec θ ± tan θ கணக்குகளுக்கும் பயன்படும்.",
        "eq": "cot θ / cosec θ = (cos θ / sin θ) / (1 / sin θ) = cos θ",
        "math": {
          "latex": "\\dfrac{\\cot\\theta}{\\operatorname{cosec}\\theta} = \\dfrac{\\frac{\\cos\\theta}{\\sin\\theta}}{\\frac{1}{\\sin\\theta}} = \\cos\\theta",
          "display": true,
          "fallback": "cot θ / cosec θ = (cos θ / sin θ) / (1 / sin θ) = cos θ"
        }
      }
    ],
    "answer": "Proved: cos θ = (P² − 1) / (P² + 1)",
    "answerTa": "நிரூபிக்கப்பட்டது: cos θ = (P² − 1) / (P² + 1)",
    "answerMath": {
      "latex": "\\cos\\theta = \\dfrac{P^2 - 1}{P^2 + 1}",
      "display": true,
      "fallback": "Proved: cos θ = (P² − 1) / (P² + 1)"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Multi-step elimination using the reciprocal pair cosec θ ± cot θ."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 246 / PDF p. 252, Tamil printed p. 254 / PDF p. 260.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-12",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.12",
      "ta": "எடுத்துக்காட்டு 6.12"
    },
    "title": {
      "en": "Difference of squared tangents of two angles",
      "ta": "இரு கோணங்களின் டேன்ஜென்ட் வர்க்க வேறுபாடு"
    },
    "q": {
      "en": "Prove that tan²A − tan²B = (sin²A − sin²B) / (cos²A cos²B).",
      "ta": "tan²A − tan²B = (sin²A − sin²B) / (cos²A cos²B) என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Write tan²A and tan²B in terms of sin and cos, combine over cos²A cos²B, and replace cos²A and cos²B in the numerator using 1 − sin².",
        "ta": "விரைவுத் தீர்வு: tan²A, tan²B ஆகியவற்றை sin, cos வடிவில் எழுதி பொதுப் பகுதி எடுத்து, தொகுதியில் உள்ள cos²A, cos²B-ஐ 1 − sin² வடிவில் மாற்றவும்.",
        "eq": "LHS = sin²A/cos²A − sin²B/cos²B = (sin²A cos²B − sin²B cos²A) / (cos²A cos²B)",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\tan^2 A - \\tan^2 B = \\dfrac{\\sin^2 A}{\\cos^2 A} - \\dfrac{\\sin^2 B}{\\cos^2 B} \\\\ &= \\dfrac{\\sin^2 A\\cos^2 B - \\sin^2 B\\cos^2 A}{\\cos^2 A\\cos^2 B}\\end{aligned}",
          "display": true,
          "fallback": "LHS = sin²A/cos²A − sin²B/cos²B = (sin²A cos²B − sin²B cos²A) / (cos²A cos²B)"
        }
      },
      {
        "en": "Substitute cos²B = 1 − sin²B and cos²A = 1 − sin²A in the numerator.",
        "ta": "தொகுதியில் cos²B = 1 − sin²B மற்றும் cos²A = 1 − sin²A எனப் பிரதியிடவும்.",
        "eq": "LHS = [sin²A(1 − sin²B) − sin²B(1 − sin²A)] / (cos²A cos²B)",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\sin^2 A(1 - \\sin^2 B) - \\sin^2 B(1 - \\sin^2 A)}{\\cos^2 A\\cos^2 B}",
          "display": true,
          "fallback": "LHS = [sin²A(1 − sin²B) − sin²B(1 − sin²A)] / (cos²A cos²B)"
        }
      },
      {
        "en": "Expand the numerator and cancel the opposite terms −sin²A sin²B and +sin²A sin²B.",
        "ta": "தொகுதியை விரிவுபடுத்தி −sin²A sin²B மற்றும் +sin²A sin²B உறுப்புகளை நீக்கவும்.",
        "eq": "LHS = (sin²A − sin²A sin²B − sin²B + sin²A sin²B) / (cos²A cos²B) = (sin²A − sin²B) / (cos²A cos²B) = RHS",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\dfrac{\\sin^2 A - \\sin^2 A\\sin^2 B - \\sin^2 B + \\sin^2 A\\sin^2 B}{\\cos^2 A\\cos^2 B} \\\\ &= \\dfrac{\\sin^2 A - \\sin^2 B}{\\cos^2 A\\cos^2 B} = \\text{RHS}\\end{aligned}",
          "display": true,
          "fallback": "LHS = (sin²A − sin²A sin²B − sin²B + sin²A sin²B) / (cos²A cos²B) = (sin²A − sin²B) / (cos²A cos²B) = RHS"
        }
      },
      {
        "en": "Understand Deeply — Because the RHS numerator contains only sin²A and sin²B while the denominator keeps cos²A cos²B, converting only the numerator's cos² factors to 1 − sin² matches the target directly.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வலப்பக்கத் தொகுதியில் sin²A, sin²B மட்டுமே இருப்பதால், தொகுதியிலுள்ள cos² உறுப்புகளை மட்டும் 1 − sin² என மாற்றினால் குறுக்கு உறுப்பு நீங்கி நேரடியாக விடை கிடைக்கும்.",
        "eq": "sin²A(1 − sin²B) − sin²B(1 − sin²A) = sin²A − sin²B",
        "math": {
          "latex": "\\sin^2 A(1 - \\sin^2 B) - \\sin^2 B(1 - \\sin^2 A) = \\sin^2 A - \\sin^2 B",
          "display": true,
          "fallback": "sin²A(1 − sin²B) − sin²B(1 − sin²A) = sin²A − sin²B"
        }
      }
    ],
    "answer": "Proved: tan²A − tan²B = (sin²A − sin²B) / (cos²A cos²B)",
    "answerTa": "நிரூபிக்கப்பட்டது: tan²A − tan²B = (sin²A − sin²B) / (cos²A cos²B)",
    "answerMath": {
      "latex": "\\tan^2 A - \\tan^2 B = \\dfrac{\\sin^2 A - \\sin^2 B}{\\cos^2 A\\cos^2 B}",
      "display": true,
      "fallback": "Proved: tan²A − tan²B = (sin²A − sin²B) / (cos²A cos²B)"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two-angle fraction subtraction with cos² = 1 − sin² substitution."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 247 / PDF p. 253, Tamil printed p. 255 / PDF p. 261.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-13",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.13",
      "ta": "எடுத்துக்காட்டு 6.13"
    },
    "title": {
      "en": "Simplifying sum and difference of cubes of cos A and sin A",
      "ta": "cos³A ± sin³A கன முற்றொருமை சுருக்குதல்"
    },
    "q": {
      "en": "Prove that ((cos³A − sin³A) / (cos A − sin A)) − ((cos³A + sin³A) / (cos A + sin A)) = 2 sin A cos A.",
      "ta": "((cos³A − sin³A) / (cos A − sin A)) − ((cos³A + sin³A) / (cos A + sin A)) = 2 sin A cos A என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Factor both numerators using a³ − b³ = (a − b)(a² + b² + ab) and a³ + b³ = (a + b)(a² + b² − ab), cancel the denominators, and use cos²A + sin²A = 1.",
        "ta": "விரைவுத் தீர்வு: இரு தொகுதிகளையும் a³ − b³ மற்றும் a³ + b³ சூத்திரங்களால் காரணிப்படுத்தி, பகுதிகளை நீக்கி cos²A + sin²A = 1 பயன்படுத்தவும்.",
        "eq": "a³ − b³ = (a − b)(a² + b² + ab); a³ + b³ = (a + b)(a² + b² − ab)",
        "math": {
          "latex": "\\begin{aligned}a^3 - b^3 &= (a - b)(a^2 + b^2 + ab) \\\\ a^3 + b^3 &= (a + b)(a^2 + b^2 - ab)\\end{aligned}",
          "display": true,
          "fallback": "a³ − b³ = (a − b)(a² + b² + ab); a³ + b³ = (a + b)(a² + b² − ab)"
        }
      },
      {
        "en": "Apply both cube identities to the two fractions in the left-hand side.",
        "ta": "இடப்பக்கத்தில் உள்ள இரு பின்னங்களிலும் கன முற்றொருமைகளைப் பிரதியிடவும்.",
        "eq": "LHS = [(cos A − sin A)(cos²A + sin²A + cos A sin A)/(cos A − sin A)] − [(cos A + sin A)(cos²A + sin²A − cos A sin A)/(cos A + sin A)]",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\dfrac{(\\cos A - \\sin A)(\\cos^2 A + \\sin^2 A + \\cos A\\sin A)}{\\cos A - \\sin A} \\\\ &\\quad - \\dfrac{(\\cos A + \\sin A)(\\cos^2 A + \\sin^2 A - \\cos A\\sin A)}{\\cos A + \\sin A}\\end{aligned}",
          "display": true,
          "fallback": "LHS = [(cos A − sin A)(cos²A + sin²A + cos A sin A)/(cos A − sin A)] − [(cos A + sin A)(cos²A + sin²A − cos A sin A)/(cos A + sin A)]"
        }
      },
      {
        "en": "Cancel (cos A − sin A) in the first fraction and (cos A + sin A) in the second, then substitute cos²A + sin²A = 1.",
        "ta": "முதல் பின்னத்தில் (cos A − sin A)-ஐயும் இரண்டாவதில் (cos A + sin A)-ஐயும் நீக்கி cos²A + sin²A = 1 எனப் பிரதியிடவும்.",
        "eq": "LHS = (1 + cos A sin A) − (1 − cos A sin A) = 2 sin A cos A = RHS",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= (1 + \\cos A\\sin A) - (1 - \\cos A\\sin A) \\\\ &= 1 + \\cos A\\sin A - 1 + \\cos A\\sin A \\\\ &= 2\\sin A\\cos A = \\text{RHS}\\end{aligned}",
          "display": true,
          "fallback": "LHS = (1 + cos A sin A) − (1 − cos A sin A) = 2 sin A cos A = RHS"
        }
      },
      {
        "en": "Understand Deeply — Factoring each fraction separately before subtracting avoids messy cross-multiplication and turns each fraction into 1 ± sin A cos A.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கழிப்பதற்கு முன்பே ஒவ்வொரு பின்னத்தையும் தனித்தனியாகக் காரணிப்படுத்துவதால் குறுக்குப் பெருக்கல் தவிர்க்கப்பட்டு, இரு பின்னங்களும் 1 ± sin A cos A என எளிமையாகின்றன.",
        "eq": "(1 + sin A cos A) − (1 − sin A cos A) = 2 sin A cos A",
        "math": {
          "latex": "(1 + \\sin A\\cos A) - (1 - \\sin A\\cos A) = 2\\sin A\\cos A",
          "display": true,
          "fallback": "(1 + sin A cos A) − (1 − sin A cos A) = 2 sin A cos A"
        }
      }
    ],
    "answer": "Proved: ((cos³A − sin³A)/(cos A − sin A)) − ((cos³A + sin³A)/(cos A + sin A)) = 2 sin A cos A",
    "answerTa": "நிரூபிக்கப்பட்டது: ((cos³A − sin³A)/(cos A − sin A)) − ((cos³A + sin³A)/(cos A + sin A)) = 2 sin A cos A",
    "answerMath": {
      "latex": "\\left(\\dfrac{\\cos^3 A - \\sin^3 A}{\\cos A - \\sin A}\\right) - \\left(\\dfrac{\\cos^3 A + \\sin^3 A}{\\cos A + \\sin A}\\right) = 2\\sin A\\cos A",
      "display": true,
      "fallback": "Proved: ((cos³A − sin³A)/(cos A − sin A)) − ((cos³A + sin³A)/(cos A + sin A)) = 2 sin A cos A"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Combines algebraic sum/difference of cubes with sin²A + cos²A = 1."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 247 / PDF p. 253, Tamil printed p. 255 / PDF p. 261.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-14",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.14",
      "ta": "எடுத்துக்காட்டு 6.14"
    },
    "title": {
      "en": "Symmetric fractions with sec A + tan A − 1 and cosec A + cot A − 1",
      "ta": "sec A + tan A − 1 மற்றும் cosec A + cot A − 1 கொண்ட சமச்சீர் பின்னங்கள்"
    },
    "q": {
      "en": "Prove that sin A / (sec A + tan A − 1) + cos A / (cosec A + cot A − 1) = 1.",
      "ta": "sin A / (sec A + tan A − 1) + cos A / (cosec A + cot A − 1) = 1 என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Combine the two fractions over a common denominator, simplify the numerator to 2 using reciprocal products, then rewrite the denominator in sin A and cos A and apply (x + y)(x − y) = x² − y².",
        "ta": "விரைவுத் தீர்வு: இரு பின்னங்களையும் பொதுப் பகுதியின் கீழ் சேர்த்து, தொகுதியை 2 எனச் சுருக்கி, பகுதியை sin A, cos A வடிவில் மாற்றி (x + y)(x − y) = x² − y² பயன்படுத்தவும்.",
        "eq": "LHS = [sin A(cosec A + cot A − 1) + cos A(sec A + tan A − 1)] / [(sec A + tan A − 1)(cosec A + cot A − 1)]",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\sin A(\\operatorname{cosec} A + \\cot A - 1) + \\cos A(\\sec A + \\tan A - 1)}{(\\sec A + \\tan A - 1)(\\operatorname{cosec} A + \\cot A - 1)}",
          "display": true,
          "fallback": "LHS = [sin A(cosec A + cot A − 1) + cos A(sec A + tan A − 1)] / [(sec A + tan A − 1)(cosec A + cot A − 1)]"
        }
      },
      {
        "en": "Expand the numerator using sin A cosec A = 1, sin A cot A = cos A, cos A sec A = 1, and cos A tan A = sin A.",
        "ta": "தொகுதியை விரிவுபடுத்தி sin A cosec A = 1, sin A cot A = cos A, cos A sec A = 1, cos A tan A = sin A ஆகியவற்றைப் பிரதியிடவும்.",
        "eq": "Numerator = (1 + cos A − sin A) + (1 + sin A − cos A) = 2",
        "math": {
          "latex": "\\begin{aligned}\\text{Numerator} &= \\sin A\\operatorname{cosec} A + \\sin A\\cot A - \\sin A \\\\ &\\quad + \\cos A\\sec A + \\cos A\\tan A - \\cos A \\\\ &= 1 + \\cos A - \\sin A + 1 + \\sin A - \\cos A = 2\\end{aligned}",
          "display": true,
          "fallback": "Numerator = (1 + cos A − sin A) + (1 + sin A − cos A) = 2"
        }
      },
      {
        "en": "Rewrite the denominator in terms of sin A and cos A and invert sin A cos A to the numerator.",
        "ta": "பகுதியை sin A, cos A வடிவிற்கு மாற்றி sin A cos A-ஐத் தொகுதிக்கு கொண்டு செல்லவும்.",
        "eq": "LHS = 2 / [((1 + sin A − cos A)/cos A)((1 + cos A − sin A)/sin A)] = 2 sin A cos A / [(1 + sin A − cos A)(1 + cos A − sin A)]",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\dfrac{2}{\\left(\\dfrac{1}{\\cos A} + \\dfrac{\\sin A}{\\cos A} - 1\\right)\\left(\\dfrac{1}{\\sin A} + \\dfrac{\\cos A}{\\sin A} - 1\\right)} \\\\ &= \\dfrac{2}{\\left(\\dfrac{1 + \\sin A - \\cos A}{\\cos A}\\right)\\left(\\dfrac{1 + \\cos A - \\sin A}{\\sin A}\\right)} \\\\ &= \\dfrac{2\\sin A\\cos A}{(1 + \\sin A - \\cos A)(1 + \\cos A - \\sin A)}\\end{aligned}",
          "display": true,
          "fallback": "LHS = 2 / [((1 + sin A − cos A)/cos A)((1 + cos A − sin A)/sin A)] = 2 sin A cos A / [(1 + sin A − cos A)(1 + cos A − sin A)]"
        }
      },
      {
        "en": "Group the denominator as [1 + (sin A − cos A)][1 − (sin A − cos A)] = 1 − (sin A − cos A)² and simplify.",
        "ta": "பகுதியை [1 + (sin A − cos A)][1 − (sin A − cos A)] = 1 − (sin A − cos A)² என எழுதிச் சுருக்கவும்.",
        "eq": "LHS = 2 sin A cos A / [1 − (sin²A + cos²A − 2 sin A cos A)] = 2 sin A cos A / (1 − 1 + 2 sin A cos A) = 1 = RHS",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\dfrac{2\\sin A\\cos A}{[1 + (\\sin A - \\cos A)][1 - (\\sin A - \\cos A)]} \\\\ &= \\dfrac{2\\sin A\\cos A}{1 - (\\sin A - \\cos A)^2} \\\\ &= \\dfrac{2\\sin A\\cos A}{1 - (\\sin^2 A + \\cos^2 A - 2\\sin A\\cos A)} \\\\ &= \\dfrac{2\\sin A\\cos A}{1 - (1 - 2\\sin A\\cos A)} = \\dfrac{2\\sin A\\cos A}{2\\sin A\\cos A} = 1 = \\text{RHS}\\end{aligned}",
          "display": true,
          "fallback": "LHS = 2 sin A cos A / [1 − (sin²A + cos²A − 2 sin A cos A)] = 2 sin A cos A / (1 − 1 + 2 sin A cos A) = 1 = RHS"
        }
      },
      {
        "en": "Understand Deeply — Grouping (1 + sin A − cos A)(1 + cos A − sin A) as [1 + (sin A − cos A)][1 − (sin A − cos A)] avoids a 9-term expansion and immediately exposes 1 − (1 − 2 sin A cos A) = 2 sin A cos A.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (1 + sin A − cos A)(1 + cos A − sin A)-ஐ [1 + (sin A − cos A)][1 − (sin A − cos A)] எனக் குழுவாக்குவதால் 9 உறுப்பு விரிவாக்கம் தவிர்க்கப்பட்டு, உடனே 2 sin A cos A கிடைக்கிறது.",
        "eq": "1 − (sin A − cos A)² = 1 − (1 − 2 sin A cos A) = 2 sin A cos A",
        "math": {
          "latex": "1 - (\\sin A - \\cos A)^2 = 1 - (1 - 2\\sin A\\cos A) = 2\\sin A\\cos A",
          "display": true,
          "fallback": "1 − (sin A − cos A)² = 1 − (1 − 2 sin A cos A) = 2 sin A cos A"
        }
      }
    ],
    "answer": "Proved: sin A / (sec A + tan A − 1) + cos A / (cosec A + cot A − 1) = 1",
    "answerTa": "நிரூபிக்கப்பட்டது: sin A / (sec A + tan A − 1) + cos A / (cosec A + cot A − 1) = 1",
    "answerMath": {
      "latex": "\\dfrac{\\sin A}{\\sec A + \\tan A - 1} + \\dfrac{\\cos A}{\\operatorname{cosec} A + \\cot A - 1} = 1",
      "display": true,
      "fallback": "Proved: sin A / (sec A + tan A − 1) + cos A / (cosec A + cot A − 1) = 1"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Multi-stage algebraic simplification combining reciprocal products and difference-of-squares grouping."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 247 / PDF p. 253, Tamil printed p. 255 / PDF p. 261.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-15",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.15",
      "ta": "எடுத்துக்காட்டு 6.15"
    },
    "title": {
      "en": "Showing both sides equal tan²A",
      "ta": "இரு பக்கங்களும் tan²A-க்கு சமம் எனக் காட்டுதல்"
    },
    "q": {
      "en": "Show that (1 + tan²A) / (1 + cot²A) = ((1 − tan A) / (1 − cot A))².",
      "ta": "(1 + tan²A) / (1 + cot²A) = ((1 − tan A) / (1 − cot A))² எனக் காட்டுக."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Simplify the LHS and RHS separately by writing cot A = 1/tan A and show that both equal tan²A.",
        "ta": "விரைவுத் தீர்வு: இடப்பக்கம் மற்றும் வலப்பக்கம் இரண்டிலும் cot A = 1/tan A எனப் பிரதியிட்டு, இரண்டும் tan²A-க்கு சமம் எனக் காட்டுக.",
        "eq": "Replace cot A = 1/tan A on both sides and compare with tan²A",
        "math": {
          "latex": "\\cot A = \\dfrac{1}{\\tan A}, \\qquad \\cot^2 A = \\dfrac{1}{\\tan^2 A}",
          "display": true,
          "fallback": "Replace cot A = 1/tan A on both sides and compare with tan²A"
        }
      },
      {
        "en": "Simplify the LHS by replacing cot²A with 1/tan²A.",
        "ta": "இடப்பக்கத்தில் cot²A = 1/tan²A எனப் பிரதியிட்டு சுருக்கவும்.",
        "eq": "LHS = (1 + tan²A) / (1 + 1/tan²A) = (1 + tan²A) / ((tan²A + 1)/tan²A) = tan²A ...(1)",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\dfrac{1 + \\tan^2 A}{1 + \\cot^2 A} = \\dfrac{1 + \\tan^2 A}{1 + \\dfrac{1}{\\tan^2 A}} \\\\ &= \\dfrac{1 + \\tan^2 A}{\\dfrac{\\tan^2 A + 1}{\\tan^2 A}} = \\tan^2 A \\qquad \\dots(1)\\end{aligned}",
          "display": true,
          "fallback": "LHS = (1 + tan²A) / (1 + 1/tan²A) = (1 + tan²A) / ((tan²A + 1)/tan²A) = tan²A ...(1)"
        }
      },
      {
        "en": "Simplify the RHS by replacing cot A with 1/tan A, noting that (1 − tan A)/(tan A − 1) = −1.",
        "ta": "வலப்பக்கத்தில் cot A = 1/tan A எனப் பிரதியிட்டு, (1 − tan A)/(tan A − 1) = −1 என்பதைப் பயன்படுத்தவும்.",
        "eq": "RHS = ((1 − tan A) / (1 − 1/tan A))² = ((1 − tan A) / ((tan A − 1)/tan A))² = (−tan A)² = tan²A ...(2)",
        "math": {
          "latex": "\\begin{aligned}\\text{RHS} &= \\left(\\dfrac{1 - \\tan A}{1 - \\cot A}\\right)^2 = \\left(\\dfrac{1 - \\tan A}{1 - \\dfrac{1}{\\tan A}}\\right)^2 \\\\ &= \\left(\\dfrac{1 - \\tan A}{\\dfrac{\\tan A - 1}{\\tan A}}\\right)^2 = (-\\tan A)^2 = \\tan^2 A \\qquad \\dots(2)\\end{aligned}",
          "display": true,
          "fallback": "RHS = ((1 − tan A) / (1 − 1/tan A))² = ((1 − tan A) / ((tan A − 1)/tan A))² = (−tan A)² = tan²A ...(2)"
        }
      },
      {
        "en": "Compare equations (1) and (2) to conclude LHS = RHS.",
        "ta": "சமன்பாடுகள் (1) மற்றும் (2)-லிருந்து இடப்பக்கம் = வலப்பக்கம் என நிறுவப்படுகிறது.",
        "eq": "From (1) and (2), (1 + tan²A)/(1 + cot²A) = ((1 − tan A)/(1 − cot A))²",
        "math": {
          "latex": "\\dfrac{1 + \\tan^2 A}{1 + \\cot^2 A} = \\left(\\dfrac{1 - \\tan A}{1 - \\cot A}\\right)^2 = \\tan^2 A",
          "display": true,
          "fallback": "From (1) and (2), (1 + tan²A)/(1 + cot²A) = ((1 − tan A)/(1 − cot A))²"
        }
      },
      {
        "en": "Understand Deeply — Notice the sign flip on the RHS: (1 − tan A)/(tan A − 1) = −1, so inside the bracket we get −tan A, and squaring turns (−tan A)² into +tan²A.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — வலப்பக்கத்தில் (1 − tan A)/(tan A − 1) = −1 என்ற குறி மாற்றம் வருகிறது; அடைப்புக்குள் −tan A கிடைத்தாலும் வர்க்கப்படுத்தும்போது (−tan A)² = +tan²A ஆகிறது.",
        "eq": "(1 − tan A) / (tan A − 1) = −1 ⇒ (−tan A)² = tan²A",
        "math": {
          "latex": "\\dfrac{1 - \\tan A}{\\tan A - 1} = -1 \\implies (-\\tan A)^2 = \\tan^2 A",
          "display": true,
          "fallback": "(1 − tan A) / (tan A − 1) = −1 ⇒ (−tan A)² = tan²A"
        }
      }
    ],
    "answer": "Shown: both sides equal tan²A",
    "answerTa": "நிரூபிக்கப்பட்டது: இரு பக்கங்களும் tan²A-க்கு சமம்",
    "answerMath": {
      "latex": "\\dfrac{1 + \\tan^2 A}{1 + \\cot^2 A} = \\left(\\dfrac{1 - \\tan A}{1 - \\cot A}\\right)^2 = \\tan^2 A",
      "display": true,
      "fallback": "Shown: both sides equal tan²A"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Independent simplification of both sides with sign-reversal care."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 248 / PDF p. 254, Tamil printed p. 256 / PDF p. 262.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-16",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.16",
      "ta": "எடுத்துக்காட்டு 6.16"
    },
    "title": {
      "en": "Identity with sec³A − cosec³A in the denominator",
      "ta": "பகுதியில் sec³A − cosec³A கொண்ட முற்றொருமை"
    },
    "q": {
      "en": "Prove that (1 + cot A + tan A)(sin A − cos A) / (sec³A − cosec³A) = sin²A cos²A.",
      "ta": "(1 + cot A + tan A)(sin A − cos A) / (sec³A − cosec³A) = sin²A cos²A என்பதை நிரூபிக்கவும்."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Write cot A and tan A in terms of sin A and cos A in the numerator, factor sec³A − cosec³A using a³ − b³, and cancel the matching factors.",
        "ta": "விரைவுத் தீர்வு: தொகுதியில் cot A, tan A-ஐ sin A, cos A வடிவில் மாற்றி, பகுதியில் sec³A − cosec³A-ஐ a³ − b³ சூத்திரத்தால் காரணிப்படுத்திப் பொதுக் காரணிகளை நீக்கவும்.",
        "eq": "LHS = (1 + cos A/sin A + sin A/cos A)(sin A − cos A) / [(sec A − cosec A)(sec²A + sec A cosec A + cosec²A)]",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\left(1 + \\dfrac{\\cos A}{\\sin A} + \\dfrac{\\sin A}{\\cos A}\\right)(\\sin A - \\cos A)}{(\\sec A - \\operatorname{cosec} A)(\\sec^2 A + \\sec A\\operatorname{cosec} A + \\operatorname{cosec}^2 A)}",
          "display": true,
          "fallback": "LHS = (1 + cos A/sin A + sin A/cos A)(sin A − cos A) / [(sec A − cosec A)(sec²A + sec A cosec A + cosec²A)]"
        }
      },
      {
        "en": "Combine the fractions in the numerator and convert the second denominator factor to sin A and cos A.",
        "ta": "தொகுதியில் உள்ள பின்னத்தை இணைத்து, பகுதியின் இரண்டாவது காரணியை sin A, cos A வடிவிற்கு மாற்றவும்.",
        "eq": "LHS = [(sin A cos A + cos²A + sin²A)(sin A − cos A) / (sin A cos A)] / [(sec A − cosec A)(1/cos²A + 1/(cos A sin A) + 1/sin²A)]",
        "math": {
          "latex": "\\text{LHS} = \\dfrac{\\dfrac{(\\sin A\\cos A + \\cos^2 A + \\sin^2 A)(\\sin A - \\cos A)}{\\sin A\\cos A}}{(\\sec A - \\operatorname{cosec} A)\\left(\\dfrac{1}{\\cos^2 A} + \\dfrac{1}{\\cos A\\sin A} + \\dfrac{1}{\\sin^2 A}\\right)}",
          "display": true,
          "fallback": "LHS = [(sin A cos A + cos²A + sin²A)(sin A − cos A) / (sin A cos A)] / [(sec A − cosec A)(1/cos²A + 1/(cos A sin A) + 1/sin²A)]"
        }
      },
      {
        "en": "Use sin²A + cos²A = 1, distribute 1/(sin A cos A) across (sin A − cos A) to form (sec A − cosec A), and combine the denominator fraction over sin²A cos²A.",
        "ta": "sin²A + cos²A = 1 எனப் பிரதியிட்டு, (sin A − cos A)/(sin A cos A) = sec A − cosec A எனவும், பகுதியை sin²A cos²A-இன் கீழ் இணைத்தும் எழுதவும்.",
        "eq": "LHS = [(sin A cos A + 1)(sec A − cosec A)] / [(sec A − cosec A)((1 + sin A cos A)/(sin²A cos²A))]",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\dfrac{(\\sin A\\cos A + 1)\\left(\\dfrac{\\sin A}{\\sin A\\cos A} - \\dfrac{\\cos A}{\\sin A\\cos A}\\right)}{(\\sec A - \\operatorname{cosec} A)\\left(\\dfrac{\\sin^2 A + \\sin A\\cos A + \\cos^2 A}{\\sin^2 A\\cos^2 A}\\right)} \\\\ &= \\dfrac{(\\sin A\\cos A + 1)(\\sec A - \\operatorname{cosec} A)}{(\\sec A - \\operatorname{cosec} A)(1 + \\sin A\\cos A)} \\times \\sin^2 A\\cos^2 A\\end{aligned}",
          "display": true,
          "fallback": "LHS = [(sin A cos A + 1)(sec A − cosec A)] / [(sec A − cosec A)((1 + sin A cos A)/(sin²A cos²A))]"
        }
      },
      {
        "en": "Cancel both (1 + sin A cos A) and (sec A − cosec A) to obtain sin²A cos²A.",
        "ta": "(1 + sin A cos A) மற்றும் (sec A − cosec A) ஆகிய இரு பொதுக் காரணிகளையும் நீக்கினால் sin²A cos²A கிடைக்கும்.",
        "eq": "LHS = sin²A cos²A = RHS",
        "math": {
          "latex": "\\text{LHS} = \\sin^2 A\\cos^2 A = \\text{RHS}",
          "display": true,
          "fallback": "LHS = sin²A cos²A = RHS"
        }
      },
      {
        "en": "Understand Deeply — Splitting (sin A − cos A)/(sin A cos A) = 1/cos A − 1/sin A = sec A − cosec A is the key bridge that cancels the linear factor from sec³A − cosec³A cleanly.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — (sin A − cos A)/(sin A cos A) = 1/cos A − 1/sin A = sec A − cosec A எனப் பிரிப்பது, sec³A − cosec³A-இன் முதல் காரணியை நேரடியாக நீக்கும் முக்கியப் பாலமாகும்.",
        "eq": "(sin A − cos A) / (sin A cos A) = sec A − cosec A",
        "math": {
          "latex": "\\dfrac{\\sin A - \\cos A}{\\sin A\\cos A} = \\dfrac{1}{\\cos A} - \\dfrac{1}{\\sin A} = \\sec A - \\operatorname{cosec} A",
          "display": true,
          "fallback": "(sin A − cos A) / (sin A cos A) = sec A − cosec A"
        }
      }
    ],
    "answer": "Proved: (1 + cot A + tan A)(sin A − cos A) / (sec³A − cosec³A) = sin²A cos²A",
    "answerTa": "நிரூபிக்கப்பட்டது: (1 + cot A + tan A)(sin A − cos A) / (sec³A − cosec³A) = sin²A cos²A",
    "answerMath": {
      "latex": "\\dfrac{(1 + \\cot A + \\tan A)(\\sin A - \\cos A)}{\\sec^3 A - \\operatorname{cosec}^3 A} = \\sin^2 A\\cos^2 A",
      "display": true,
      "fallback": "Proved: (1 + cot A + tan A)(sin A − cos A) / (sec³A − cosec³A) = sin²A cos²A"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Requires cubic factoring, nested fraction simplification, and dual factor cancellation."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 248 / PDF p. 254, Tamil printed p. 256 / PDF p. 262.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-17",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.17",
      "ta": "எடுத்துக்காட்டு 6.17"
    },
    "title": {
      "en": "Eliminating θ in p²q²(p² + q² + 3) = 1",
      "ta": "p²q²(p² + q² + 3) = 1 என θ-ஐ நீக்கி நிரூபித்தல்"
    },
    "q": {
      "en": "If cos²θ / sin θ = p and sin²θ / cos θ = q, then prove that p²q²(p² + q² + 3) = 1.",
      "ta": "cos²θ / sin θ = p மற்றும் sin²θ / cos θ = q எனில், p²q²(p² + q² + 3) = 1 என நிரூபிக்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Substitute p = cos²θ/sin θ and q = sin²θ/cos θ into p²q²(p² + q² + 3), simplify p²q² = sin²θ cos²θ, and apply a³ + b³ = (a + b)³ − 3ab(a + b).",
        "ta": "விரைவுத் தீர்வு: p²q²(p² + q² + 3)-இல் p, q மதிப்புகளைப் பிரதியிட்டு, p²q² = sin²θ cos²θ எனச் சுருக்கி a³ + b³ = (a + b)³ − 3ab(a + b) சூத்திரத்தைப் பயன்படுத்துக.",
        "eq": "p = cos²θ / sin θ ...(1), q = sin²θ / cos θ ...(2); p²q² = (cos⁴θ/sin²θ)(sin⁴θ/cos²θ) = cos²θ sin²θ",
        "math": {
          "latex": "\\begin{aligned}p &= \\dfrac{\\cos^2\\theta}{\\sin\\theta}, \\quad q = \\dfrac{\\sin^2\\theta}{\\cos\\theta} \\\\ p^2 q^2 &= \\left(\\dfrac{\\cos^2\\theta}{\\sin\\theta}\\right)^2\\left(\\dfrac{\\sin^2\\theta}{\\cos\\theta}\\right)^2 = \\dfrac{\\cos^4\\theta}{\\sin^2\\theta}\\cdot\\dfrac{\\sin^4\\theta}{\\cos^2\\theta} = \\cos^2\\theta\\sin^2\\theta\\end{aligned}",
          "display": true,
          "fallback": "p = cos²θ / sin θ ...(1), q = sin²θ / cos θ ...(2); p²q² = (cos⁴θ/sin²θ)(sin⁴θ/cos²θ) = cos²θ sin²θ"
        }
      },
      {
        "en": "Substitute p² and q² into p²q²(p² + q² + 3) and combine the expression inside the bracket over sin²θ cos²θ.",
        "ta": "p²q²(p² + q² + 3)-இல் பிரதியிட்டு, அடைப்புக்குறிக்குள் உள்ள உறுப்புகளுக்கு sin²θ cos²θ பொதுப் பகுதி எடுக்கவும்.",
        "eq": "LHS = (cos²θ sin²θ) × [(cos⁴θ/sin²θ) + (sin⁴θ/cos²θ) + 3] = cos⁶θ + sin⁶θ + 3 sin²θ cos²θ",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= \\left(\\cos^2\\theta\\sin^2\\theta\\right)\\left[\\dfrac{\\cos^4\\theta}{\\sin^2\\theta} + \\dfrac{\\sin^4\\theta}{\\cos^2\\theta} + 3\\right] \\\\ &= \\left(\\cos^2\\theta\\sin^2\\theta\\right)\\left[\\dfrac{\\cos^6\\theta + \\sin^6\\theta + 3\\sin^2\\theta\\cos^2\\theta}{\\sin^2\\theta\\cos^2\\theta}\\right] \\\\ &= \\cos^6\\theta + \\sin^6\\theta + 3\\sin^2\\theta\\cos^2\\theta\\end{aligned}",
          "display": true,
          "fallback": "LHS = (cos²θ sin²θ) × [(cos⁴θ/sin²θ) + (sin⁴θ/cos²θ) + 3] = cos⁶θ + sin⁶θ + 3 sin²θ cos²θ"
        }
      },
      {
        "en": "Write cos⁶θ + sin⁶θ as (cos²θ)³ + (sin²θ)³ and apply a³ + b³ = (a + b)³ − 3ab(a + b) with a = cos²θ and b = sin²θ.",
        "ta": "cos⁶θ + sin⁶θ-ஐ (cos²θ)³ + (sin²θ)³ என எழுதி, a³ + b³ = (a + b)³ − 3ab(a + b) முற்றொருமையைப் பயன்படுத்தவும்.",
        "eq": "LHS = [(cos²θ + sin²θ)³ − 3 cos²θ sin²θ(cos²θ + sin²θ)] + 3 sin²θ cos²θ = 1 − 3 cos²θ sin²θ(1) + 3 cos²θ sin²θ = 1 = RHS",
        "math": {
          "latex": "\\begin{aligned}\\text{LHS} &= (\\cos^2\\theta)^3 + (\\sin^2\\theta)^3 + 3\\sin^2\\theta\\cos^2\\theta \\\\ &= \\left[(\\cos^2\\theta + \\sin^2\\theta)^3 - 3\\cos^2\\theta\\sin^2\\theta(\\cos^2\\theta + \\sin^2\\theta)\\right] + 3\\sin^2\\theta\\cos^2\\theta \\\\ &= 1^3 - 3\\cos^2\\theta\\sin^2\\theta(1) + 3\\cos^2\\theta\\sin^2\\theta = 1 = \\text{RHS}\\end{aligned}",
          "display": true,
          "fallback": "LHS = [(cos²θ + sin²θ)³ − 3 cos²θ sin²θ(cos²θ + sin²θ)] + 3 sin²θ cos²θ = 1 − 3 cos²θ sin²θ(1) + 3 cos²θ sin²θ = 1 = RHS"
        }
      },
      {
        "en": "Understand Deeply — Since cos²θ + sin²θ = 1, cubing both sides directly gives cos⁶θ + sin⁶θ + 3 sin²θ cos²θ(cos²θ + sin²θ) = 1, which matches cos⁶θ + sin⁶θ + 3 sin²θ cos²θ = 1 immediately.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — cos²θ + sin²θ = 1 என்பதன் இருபுறமும் கனப்படுத்தினால் cos⁶θ + sin⁶θ + 3 sin²θ cos²θ(1) = 1 என நேரடியாகவே இந்த முற்றொருமை உருவாகிறது.",
        "eq": "(cos²θ + sin²θ)³ = cos⁶θ + sin⁶θ + 3 sin²θ cos²θ = 1",
        "math": {
          "latex": "(\\cos^2\\theta + \\sin^2\\theta)^3 = \\cos^6\\theta + \\sin^6\\theta + 3\\sin^2\\theta\\cos^2\\theta = 1",
          "display": true,
          "fallback": "(cos²θ + sin²θ)³ = cos⁶θ + sin⁶θ + 3 sin²θ cos²θ = 1"
        }
      }
    ],
    "answer": "Proved: p²q²(p² + q² + 3) = 1",
    "answerTa": "நிரூபிக்கப்பட்டது: p²q²(p² + q² + 3) = 1",
    "answerMath": {
      "latex": "p^2 q^2(p^2 + q^2 + 3) = 1",
      "display": true,
      "fallback": "Proved: p²q²(p² + q² + 3) = 1"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Elimination problem requiring sixth-power trigonometric expansion and cubic identity."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 249 / PDF p. 255, Tamil printed p. 257 / PDF p. 263.",
    "edition": "2025",
    "translationReview": "pending"
  },
  {
    "id": "c10-6-example-6-18",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.18",
      "ta": "எடுத்துக்காட்டு 6.18"
    },
    "title": {
      "en": "Finding ∠BAC from opposite and adjacent sides",
      "ta": "எதிர்பக்கம் மற்றும் அடுத்துள்ள பக்கத்திலிருந்து ∠BAC காணுதல்"
    },
    "q": {
      "en": "Calculate ∠BAC in the given right-angled triangles (right-angled at B): (i) BC = 4 cm, AB = 5 cm; (ii) BC = 8 cm, AB = 3 cm. (tan 38.7° = 0.8011, tan 69.4° = 2.6604)",
      "ta": "கொடுக்கப்பட்ட செங்கோண முக்கோணங்களில் (B-இல் செங்கோணம்) ∠BAC-ஐக் காண்க: (i) BC = 4 செ.மீ, AB = 5 செ.மீ; (ii) BC = 8 செ.மீ, AB = 3 செ.மீ. (tan 38.7° = 0.8011, tan 69.4° = 2.6604)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: In each right-angled △ABC (right-angled at B), take ∠BAC = θ, compute tan θ = opposite / adjacent = BC / AB, and match with the given tangent table values.",
        "ta": "விரைவுத் தீர்வு: ஒவ்வொரு செங்கோண △ABC-இலும் (B-இல் செங்கோணம்) ∠BAC = θ எனக் கொண்டு tan θ = எதிர்பக்கம் / அடுத்துள்ள பக்கம் = BC / AB கணக்கிட்டு கொடுக்கப்பட்ட tan மதிப்புகளுடன் ஒப்பிடுக.",
        "eq": "tan θ = opposite side / adjacent side = BC / AB",
        "math": {
          "latex": "\\tan\\theta = \\dfrac{\\text{opposite side}}{\\text{adjacent side}} = \\dfrac{BC}{AB}",
          "display": true,
          "fallback": "tan θ = opposite side / adjacent side = BC / AB"
        }
      },
      {
        "en": "For triangle (i), substitute BC = 4 cm and AB = 5 cm to get tan θ = 0.8, which matches tan 38.7° = 0.8011.",
        "ta": "முக்கோணம் (i)-இல் BC = 4 செ.மீ, AB = 5 செ.மீ எனப் பிரதியிட tan θ = 0.8 கிடைக்கும்; இது tan 38.7° = 0.8011-க்கு நெருக்கமானது.",
        "eq": "(i) tan θ = 4/5 = 0.8 ⇒ θ = 38.7° (since tan 38.7° = 0.8011) ⇒ ∠BAC = 38.7°",
        "math": {
          "latex": "\\begin{aligned}\\text{(i)}\\quad \\tan\\theta &= \\dfrac{4}{5} = 0.8 \\\\ &\\Rightarrow \\theta \\approx 38.7^\\circ \\quad (\\because \\tan 38.7^\\circ = 0.8011) \\\\ \\therefore\\ \\angle BAC &= 38.7^\\circ\\end{aligned}",
          "display": true,
          "fallback": "(i) tan θ = 4/5 = 0.8 ⇒ θ = 38.7° (since tan 38.7° = 0.8011) ⇒ ∠BAC = 38.7°"
        }
      },
      {
        "en": "For triangle (ii), substitute BC = 8 cm and AB = 3 cm to get tan θ = 8/3 ≈ 2.66, which matches tan 69.4° = 2.6604.",
        "ta": "முக்கோணம் (ii)-இல் BC = 8 செ.மீ, AB = 3 செ.மீ எனப் பிரதியிட tan θ = 8/3 ≈ 2.66 கிடைக்கும்; இது tan 69.4° = 2.6604-க்கு நெருக்கமானது.",
        "eq": "(ii) tan θ = 8/3 ≈ 2.66 ⇒ θ = 69.4° (since tan 69.4° = 2.6604) ⇒ ∠BAC = 69.4°",
        "math": {
          "latex": "\\begin{aligned}\\text{(ii)}\\quad \\tan\\theta &= \\dfrac{8}{3} \\approx 2.66 \\\\ &\\Rightarrow \\theta \\approx 69.4^\\circ \\quad (\\because \\tan 69.4^\\circ = 2.6604) \\\\ \\therefore\\ \\angle BAC &= 69.4^\\circ\\end{aligned}",
          "display": true,
          "fallback": "(ii) tan θ = 8/3 ≈ 2.66 ⇒ θ = 69.4° (since tan 69.4° = 2.6604) ⇒ ∠BAC = 69.4°"
        }
      },
      {
        "en": "Understand Deeply — Tangent connects the two perpendicular legs directly without needing the hypotenuse. A larger ratio BC/AB means a steeper line of sight and therefore a larger angle of elevation.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — கர்ணம் தேவையில்லாமல் இரு செங்குத்துப் பக்கங்களையும் நேரடியாக இணைப்பது tan விகிதம். BC/AB விகிதம் அதிகரிக்கும்போது பார்வைக் கோடு செங்குத்தாகி ஏற்றக்கோணமும் அதிகரிக்கிறது.",
        "eq": "BC/AB = 0.8 < 2.66 ⇒ 38.7° < 69.4°",
        "math": {
          "latex": "\\dfrac{4}{5} = 0.8 < 2.66 \\approx \\dfrac{8}{3} \\implies 38.7^\\circ < 69.4^\\circ",
          "display": true,
          "fallback": "BC/AB = 0.8 < 2.66 ⇒ 38.7° < 69.4°"
        }
      }
    ],
    "answer": "(i) ∠BAC = 38.7°; (ii) ∠BAC = 69.4°",
    "answerTa": "(i) ∠BAC = 38.7°; (ii) ∠BAC = 69.4°",
    "answerMath": {
      "latex": "\\text{(i)}\\ \\angle BAC = 38.7^\\circ, \\qquad \\text{(ii)}\\ \\angle BAC = 69.4^\\circ",
      "display": true,
      "fallback": "(i) ∠BAC = 38.7°; (ii) ∠BAC = 69.4°"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Direct tangent ratio calculation and lookup from given table values."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 252 / PDF p. 258, Tamil printed p. 261 / PDF p. 267.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-6-example-6-19",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.19",
      "ta": "எடுத்துக்காட்டு 6.19"
    },
    "title": {
      "en": "Height of a vertical tower from 30° angle of elevation",
      "ta": "30° ஏற்றக்கோணத்திலிருந்து கோபுரத்தின் உயரம் காணுதல்"
    },
    "q": {
      "en": "A tower stands vertically on the ground. From a point on the ground, which is 48 m away from the foot of the tower, the angle of elevation of the top of the tower is 30°. Find the height of the tower.",
      "ta": "ஒரு கோபுரம் தரைக்குச் செங்குத்தாக உள்ளது. கோபுரத்தின் அடிப்பகுதியிலிருந்து தரையில் 48 மீ தொலைவில் உள்ள ஒரு புள்ளியிலிருந்து கோபுர உச்சியின் ஏற்றக்கோணம் 30° எனில், கோபுரத்தின் உயரத்தைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Model the tower PQ = h and horizontal distance QR = 48 m as right-angled △PQR with ∠PRQ = 30°, and use tan 30° = PQ / QR.",
        "ta": "விரைவுத் தீர்வு: கோபுரத்தின் உயரம் PQ = h, கிடைமட்டத் தொலைவு QR = 48 மீ, ∠PRQ = 30° கொண்ட செங்கோண △PQR-இல் tan 30° = PQ / QR பயன்படுத்துக.",
        "eq": "In right △PQR: PQ = h, QR = 48 m, ∠PRQ = 30°; tan 30° = PQ / QR",
        "math": {
          "latex": "\\tan 30^\\circ = \\dfrac{PQ}{QR} = \\dfrac{h}{48}",
          "display": true,
          "fallback": "In right △PQR: PQ = h, QR = 48 m, ∠PRQ = 30°; tan 30° = PQ / QR"
        }
      },
      {
        "en": "Substitute tan 30° = 1/√3 and solve for h by rationalizing the denominator.",
        "ta": "tan 30° = 1/√3 எனப் பிரதியிட்டு பகுதியை விகிதமுறு எண்ணாக்கி h-ஐக் காண்க.",
        "eq": "1/√3 = h/48 ⇒ h = 48/√3 = (48√3)/3 = 16√3 m",
        "math": {
          "latex": "\\begin{aligned}\\dfrac{1}{\\sqrt{3}} &= \\dfrac{h}{48} \\\\ h &= \\dfrac{48}{\\sqrt{3}} = \\dfrac{48\\sqrt{3}}{3} = 16\\sqrt{3}\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "1/√3 = h/48 ⇒ h = 48/√3 = (48√3)/3 = 16√3 m"
        }
      },
      {
        "en": "Understand Deeply — In a 30°–60°–90° right triangle, the side opposite 30° is always 1/√3 times the adjacent side. Since no decimal value of √3 is given, leaving the exact surd 16√3 m is standard.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — 30°–60°–90° செங்கோண முக்கோணத்தில் 30°-க்கு எதிர்ப்பக்கம் எப்போதும் அடுத்துள்ள பக்கத்தின் 1/√3 மடங்காகும். √3-க்கு தசம மதிப்பு கொடுக்கப்படாததால் 16√3 மீ என்ற துல்லிய வடிவமே முழுமையான விடை.",
        "eq": "Height of the tower = 16√3 m",
        "math": {
          "latex": "h = 16\\sqrt{3}\\text{ m}",
          "display": true,
          "fallback": "Height of the tower = 16√3 m"
        }
      }
    ],
    "answer": "16√3 m",
    "answerTa": "16√3 மீ",
    "answerMath": {
      "latex": "16\\sqrt{3}\\text{ m}",
      "display": true,
      "fallback": "16√3 m"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Single right-triangle tangent equation with standard 30° ratio."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 253 / PDF p. 259, Tamil printed p. 261 / PDF p. 267.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-20",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.20",
      "ta": "எடுத்துக்காட்டு 6.20"
    },
    "title": {
      "en": "Length of a taut kite string at 60° inclination",
      "ta": "60° சாய்வுக் கோணத்தில் பறக்கும் பட்டத்தின் நூல் நீளம்"
    },
    "q": {
      "en": "A kite is flying at a height of 75 m above the ground. The string attached to the kite is temporarily tied to a point on the ground. The inclination of the string with the ground is 60°. Find the length of the string, assuming that there is no slack in the string.",
      "ta": "தரையிலிருந்து ஒரு பட்டம் 75 மீ உயரத்தில் பறக்கிறது. ஒரு நூல் கொண்டு தற்காலிகமாகத் தரையின் ஒரு புள்ளியில் பட்டம் கட்டப்பட்டுள்ளது. நூல் தரையுடன் ஏற்படுத்தும் சாய்வுக் கோணம் 60° எனில், நூலின் நீளம் காண்க. (நூலை ஒரு நேர்க்கோடாக எடுத்துக்கொள்ளவும்)."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let AB = 75 m be the vertical height of the kite and AC be the taut string (hypotenuse) making ∠ACB = 60° with the ground; use sin 60° = AB / AC.",
        "ta": "விரைவுத் தீர்வு: பட்டத்தின் உயரம் AB = 75 மீ, நூலின் நீளம் (கர்ணம்) AC, ∠ACB = 60° எனக் கொண்டு செங்கோண △ABC-இல் sin 60° = AB / AC பயன்படுத்துக.",
        "eq": "In right △ABC: AB = 75 m, ∠ACB = 60°; sin 60° = AB / AC",
        "math": {
          "latex": "\\sin 60^\\circ = \\dfrac{AB}{AC} = \\dfrac{75}{AC}",
          "display": true,
          "fallback": "In right △ABC: AB = 75 m, ∠ACB = 60°; sin 60° = AB / AC"
        }
      },
      {
        "en": "Substitute sin 60° = √3 / 2 and solve for AC by rationalizing the denominator.",
        "ta": "sin 60° = √3 / 2 எனப் பிரதியிட்டு பகுதியை விகிதமுறு எண்ணாக்கி AC-ஐக் காண்க.",
        "eq": "√3 / 2 = 75 / AC ⇒ AC = 150 / √3 = (150√3) / 3 = 50√3 m",
        "math": {
          "latex": "\\begin{aligned}\\dfrac{\\sqrt{3}}{2} &= \\dfrac{75}{AC} \\\\ AC &= \\dfrac{150}{\\sqrt{3}} = \\dfrac{150\\sqrt{3}}{3} = 50\\sqrt{3}\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "√3 / 2 = 75 / AC ⇒ AC = 150 / √3 = (150√3) / 3 = 50√3 m"
        }
      },
      {
        "en": "Understand Deeply — Because we know the opposite side (height = 75 m) and want the hypotenuse (string length), sine is the right ratio rather than tangent. Assuming no slack guarantees the string forms a straight line segment.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — எதிர்பக்கம் (உயரம் = 75 மீ) தெரிந்து கர்ணம் (நூல் நீளம்) கேட்கப்படுவதால் tan அல்லாமல் sin விகிதமே சரியான தேர்வு. நூல் தளர்வில்லாமல் இருப்பதால் நேர்க்கோடாகிறது.",
        "eq": "Length of the string = 50√3 m",
        "math": {
          "latex": "AC = 50\\sqrt{3}\\text{ m}",
          "display": true,
          "fallback": "Length of the string = 50√3 m"
        }
      }
    ],
    "answer": "50√3 m",
    "answerTa": "50√3 மீ",
    "answerMath": {
      "latex": "50\\sqrt{3}\\text{ m}",
      "display": true,
      "fallback": "50√3 m"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Single right-triangle sine equation with standard 60° ratio."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 253 / PDF p. 259, Tamil printed p. 261 / PDF p. 267.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-6-example-6-21",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.21",
      "ta": "எடுத்துக்காட்டு 6.21"
    },
    "title": {
      "en": "Distance between two ships on opposite sides of a lighthouse",
      "ta": "கலங்கரை விளக்கத்தின் இரு பக்கங்களிலும் உள்ள இரு கப்பல்களின் தொலைவு"
    },
    "q": {
      "en": "Two ships are sailing in the sea on either sides of a lighthouse. The angle of elevation of the top of the lighthouse as observed from the ships are 30° and 45° respectively. If the lighthouse is 200 m high, find the distance between the two ships. (√3 = 1.732)",
      "ta": "இரு கப்பல்கள் கலங்கரை விளக்கத்தின் இரு பக்கங்களிலும் கடலில் பயணம் செய்கின்றன. இரு கப்பல்களிலிருந்து கலங்கரை விளக்கத்தின் உச்சியின் ஏற்றக்கோணங்கள் முறையே 30° மற்றும் 45° ஆகும். கலங்கரை விளக்கத்தின் உயரம் 200 மீ எனில், இரு கப்பல்களுக்கு இடையே உள்ள தொலைவைக் காண்க. (√3 = 1.732)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let AB = 200 m be the lighthouse and C, D be the ships on opposite sides with ∠ACB = 30° and ∠ADB = 45°. Find AC and AD from right triangles △BAC and △BAD, then add CD = AC + AD.",
        "ta": "விரைவுத் தீர்வு: கலங்கரை விளக்கம் AB = 200 மீ, இரு பக்கங்களிலும் உள்ள கப்பல்கள் C, D எனக் கொண்டு ∠ACB = 30°, ∠ADB = 45° மூலம் AC, AD கண்டு CD = AC + AD எனக் கூட்டுக.",
        "eq": "In right △BAC: tan 30° = AB/AC ⇒ 1/√3 = 200/AC ⇒ AC = 200√3 m ...(1)",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle BAC:\\quad \\tan 30^\\circ &= \\dfrac{AB}{AC} \\\\ \\dfrac{1}{\\sqrt{3}} &= \\dfrac{200}{AC} \\Rightarrow AC = 200\\sqrt{3}\\text{ m} \\qquad \\dots(1)\\end{aligned}",
          "display": true,
          "fallback": "In right △BAC: tan 30° = AB/AC ⇒ 1/√3 = 200/AC ⇒ AC = 200√3 m ...(1)"
        }
      },
      {
        "en": "Use right-angled △BAD with ∠ADB = 45° to find AD.",
        "ta": "செங்கோண △BAD-இல் ∠ADB = 45° பயன்படுத்தி AD-ஐக் காண்க.",
        "eq": "In right △BAD: tan 45° = AB/AD ⇒ 1 = 200/AD ⇒ AD = 200 m ...(2)",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle BAD:\\quad \\tan 45^\\circ &= \\dfrac{AB}{AD} \\\\ 1 &= \\dfrac{200}{AD} \\Rightarrow AD = 200\\text{ m} \\qquad \\dots(2)\\end{aligned}",
          "display": true,
          "fallback": "In right △BAD: tan 45° = AB/AD ⇒ 1 = 200/AD ⇒ AD = 200 m ...(2)"
        }
      },
      {
        "en": "Add AC and AD since the ships are on opposite sides of the lighthouse, and substitute √3 = 1.732.",
        "ta": "கப்பல்கள் இரு எதிர்ப்பக்கங்களிலும் உள்ளதால் AC மற்றும் AD-ஐக் கூட்டி √3 = 1.732 எனப் பிரதியிடவும்.",
        "eq": "CD = AC + AD = 200√3 + 200 = 200(√3 + 1) = 200 × 2.732 = 546.4 m",
        "math": {
          "latex": "\\begin{aligned}CD &= AC + AD = 200\\sqrt{3} + 200 \\\\ &= 200(\\sqrt{3} + 1) = 200 \\times 2.732 = 546.4\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "CD = AC + AD = 200√3 + 200 = 200(√3 + 1) = 200 × 2.732 = 546.4 m"
        }
      },
      {
        "en": "Understand Deeply — Always check whether the two objects are on opposite sides (add distances: AC + AD) or on the same side (subtract distances: AC − AD) of the vertical structure.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு பொருட்களும் கலங்கரை விளக்கத்தின் எதிரெதிர் பக்கங்களில் இருந்தால் தொலைவுகளைக் கூட்ட வேண்டும் (AC + AD); ஒரே பக்கத்தில் இருந்தால் கழிக்க வேண்டும் (AC − AD).",
        "eq": "Opposite sides ⇒ CD = AC + AD = 546.4 m",
        "math": {
          "latex": "CD = AC + AD = 200(\\sqrt{3} + 1) = 546.4\\text{ m}",
          "display": true,
          "fallback": "Opposite sides ⇒ CD = AC + AD = 546.4 m"
        }
      }
    ],
    "answer": "546.4 m",
    "answerTa": "546.4 மீ",
    "answerMath": {
      "latex": "546.4\\text{ m}",
      "display": true,
      "fallback": "546.4 m"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two independent right triangles sharing a common vertical side."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 253 / PDF p. 259, Tamil printed p. 262 / PDF p. 268.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-22",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.22",
      "ta": "எடுத்துக்காட்டு 6.22"
    },
    "title": {
      "en": "Height of a tower fixed atop a 30 m building",
      "ta": "30 மீ கட்டிடத்தின் மேல் உள்ள கோபுரத்தின் உயரம்"
    },
    "q": {
      "en": "From a point on the ground, the angles of elevation of the bottom and top of a tower fixed at the top of a 30 m high building are 45° and 60° respectively. Find the height of the tower. (√3 = 1.732)",
      "ta": "தரையின்மீது ஒரு புள்ளியிலிருந்து 30 மீ உயரமுள்ள கட்டடத்தின் மேலுள்ள ஒரு கோபுரத்தின் அடி மற்றும் உச்சியின் ஏற்றக்கோணங்கள் முறையே 45° மற்றும் 60° எனில், கோபுரத்தின் உயரத்தைக் காண்க. (√3 = 1.732)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let building AB = 30 m, tower AC = h m, and observation point P on the ground. Use △ABP (45°) to find the base BP = 30 m, then use △CBP (60°) to find h.",
        "ta": "விரைவுத் தீர்வு: கட்டடம் AB = 30 மீ, கோபுரம் AC = h மீ, தரையிலுள்ள புள்ளி P என்க. △ABP (45°) மூலம் BP = 30 மீ கண்டு, △CBP (60°) வழியாக h-ஐக் காண்க.",
        "eq": "In right △ABP: tan 45° = AB / BP ⇒ 1 = 30 / BP ⇒ BP = 30 m ...(1)",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle ABP:\\quad \\tan 45^\\circ &= \\dfrac{AB}{BP} \\\\ 1 &= \\dfrac{30}{BP} \\Rightarrow BP = 30\\text{ m} \\qquad \\dots(1)\\end{aligned}",
          "display": true,
          "fallback": "In right △ABP: tan 45° = AB / BP ⇒ 1 = 30 / BP ⇒ BP = 30 m ...(1)"
        }
      },
      {
        "en": "In right-angled △CBP, the total vertical height is BC = AB + AC = 30 + h and ∠CPB = 60°.",
        "ta": "செங்கோண △CBP-இல் மொத்த உயரம் BC = AB + AC = 30 + h மற்றும் ∠CPB = 60° ஆகும்.",
        "eq": "In right △CBP: tan 60° = BC / BP = (30 + h) / BP ⇒ √3 = (30 + h) / BP ...(2)",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle CBP:\\quad \\tan 60^\\circ &= \\dfrac{BC}{BP} = \\dfrac{AB + AC}{BP} \\\\ \\sqrt{3} &= \\dfrac{30 + h}{BP} \\qquad \\dots(2)\\end{aligned}",
          "display": true,
          "fallback": "In right △CBP: tan 60° = BC / BP = (30 + h) / BP ⇒ √3 = (30 + h) / BP ...(2)"
        }
      },
      {
        "en": "Substitute BP = 30 m from (1) into (2) and solve for h using √3 = 1.732.",
        "ta": "(1)-இலிருந்து BP = 30 மீ என்பதை (2)-இல் பிரதியிட்டு √3 = 1.732 கொண்டு h-ஐக் கணக்கிடுக.",
        "eq": "√3 = (30 + h)/30 ⇒ h = 30(√3 − 1) = 30(1.732 − 1) = 30(0.732) = 21.96 m",
        "math": {
          "latex": "\\begin{aligned}\\sqrt{3} &= \\dfrac{30 + h}{30} \\\\ 30 + h &= 30\\sqrt{3} \\\\ h &= 30(\\sqrt{3} - 1) = 30(1.732 - 1) = 30(0.732) = 21.96\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "√3 = (30 + h)/30 ⇒ h = 30(√3 − 1) = 30(1.732 − 1) = 30(0.732) = 21.96 m"
        }
      },
      {
        "en": "Understand Deeply — Both right triangles share the same horizontal base BP, which makes BP the bridge between the 45° triangle and the 60° triangle. Never apply tan 15° to the non-right triangle △CPA.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு செங்கோண முக்கோணங்களுக்கும் பொதுவான கிடைமட்ட அடிப்பக்கம் BP ஆகும். △CPA செங்கோண முக்கோணம் அல்லாததால் 60° − 45° = 15° என நேரடியாக tan பயன்படுத்தக் கூடாது.",
        "eq": "h = 30(√3 − 1) = 21.96 m",
        "math": {
          "latex": "h = 30(\\sqrt{3} - 1) = 21.96\\text{ m}",
          "display": true,
          "fallback": "h = 30(√3 − 1) = 21.96 m"
        }
      }
    ],
    "answer": "21.96 m",
    "answerTa": "21.96 மீ",
    "answerMath": {
      "latex": "21.96\\text{ m}",
      "display": true,
      "fallback": "21.96 m"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two overlapping right triangles sharing a common base."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 254 / PDF p. 260, Tamil printed p. 262 / PDF p. 268.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-23",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.23",
      "ta": "எடுத்துக்காட்டு 6.23"
    },
    "title": {
      "en": "Height of a TV tower and width of a canal",
      "ta": "தொலைக்காட்சிக் கோபுரத்தின் உயரம் மற்றும் கால்வாயின் அகலம்"
    },
    "q": {
      "en": "A TV tower stands vertically on a bank of a canal. The tower is watched from a point on the other bank directly opposite to it. The angle of elevation of the top of the tower is 58°. From another point 20 m away from this point on the line joining this point to the foot of the tower, the angle of elevation of the top of the tower is 30°. Find the height of the tower and the width of the canal. (tan 58° = 1.6003)",
      "ta": "ஒரு கால்வாயின் கரையில் ஒரு தொலைக்காட்சிக் கோபுரம் செங்குத்தாக உள்ளது. கால்வாயின் மறு கரையில் உள்ள ஒரு புள்ளியிலிருந்து காணும்பொழுது கோபுர உச்சியின் ஏற்றக்கோணம் 58° ஆக உள்ளது. அப்புள்ளியிலிருந்து விலகி ஒரே நேர்க்கோட்டில் 20 மீ தொலைவில் சென்றவுடன் கோபுர உச்சியின் ஏற்றக்கோணம் 30° எனில், கோபுரத்தின் உயரத்தையும், கால்வாயின் அகலத்தையும் காண்க. (tan 58° = 1.6003)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let AB be the TV tower height, BC be the canal width, and CD = 20 m. Write tangent equations for △ABC (58°) and △ABD (30°), divide to eliminate AB and find BC, then compute AB.",
        "ta": "விரைவுத் தீர்வு: கோபுர உயரம் AB, கால்வாய் அகலம் BC, CD = 20 மீ என்க. △ABC (58°) மற்றும் △ABD (30°) ஆகியவற்றின் tan சமன்பாடுகளை வகுத்து BC-ஐயும் பின்னர் AB-ஐயும் காண்க.",
        "eq": "In right △ABC: tan 58° = AB/BC ⇒ 1.6003 = AB/BC ...(1)",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle ABC:\\quad \\tan 58^\\circ &= \\dfrac{AB}{BC} \\\\ 1.6003 &= \\dfrac{AB}{BC} \\qquad \\dots(1)\\end{aligned}",
          "display": true,
          "fallback": "In right △ABC: tan 58° = AB/BC ⇒ 1.6003 = AB/BC ...(1)"
        }
      },
      {
        "en": "In right-angled △ABD, the total horizontal base is BD = BC + CD = BC + 20 m and ∠ADB = 30°.",
        "ta": "செங்கோண △ABD-இல் மொத்த அடிப்பக்கம் BD = BC + CD = BC + 20 மீ மற்றும் ∠ADB = 30° ஆகும்.",
        "eq": "In right △ABD: tan 30° = AB/(BC + 20) ⇒ 1/√3 = AB/(BC + 20) ...(2)",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle ABD:\\quad \\tan 30^\\circ &= \\dfrac{AB}{BD} = \\dfrac{AB}{BC + CD} \\\\ \\dfrac{1}{\\sqrt{3}} &= \\dfrac{AB}{BC + 20} \\qquad \\dots(2)\\end{aligned}",
          "display": true,
          "fallback": "In right △ABD: tan 30° = AB/(BC + 20) ⇒ 1/√3 = AB/(BC + 20) ...(2)"
        }
      },
      {
        "en": "Divide equation (1) by equation (2) to eliminate AB and solve for BC using √3 = 1.732.",
        "ta": "சமன்பாடு (1)-ஐ (2)-ஆல் வகுத்து AB-ஐ நீக்கி √3 = 1.732 பயன்படுத்தி BC-ஐக் காண்க.",
        "eq": "(1.6003)/(1/√3) = (BC + 20)/BC ⇒ 1.6003 × 1.732 = 1 + 20/BC ⇒ 2.7717 − 1 = 20/BC ⇒ BC = 20/1.7717 ≈ 11.29 m",
        "math": {
          "latex": "\\begin{aligned}\\dfrac{1.6003}{\\dfrac{1}{\\sqrt{3}}} &= \\dfrac{BC + 20}{BC} \\\\ 1.6003\\sqrt{3} &= 1 + \\dfrac{20}{BC} \\\\ 2.7717 - 1 &= \\dfrac{20}{BC} \\\\ BC &= \\dfrac{20}{1.7717} \\approx 11.29\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "(1.6003)/(1/√3) = (BC + 20)/BC ⇒ 1.6003 × 1.732 = 1 + 20/BC ⇒ 2.7717 − 1 = 20/BC ⇒ BC = 20/1.7717 ≈ 11.29 m"
        }
      },
      {
        "en": "Substitute BC = 11.29 m back into equation (1) to find the height AB of the TV tower.",
        "ta": "BC = 11.29 மீ என்பதை சமன்பாடு (1)-இல் பிரதியிட்டு கோபுரத்தின் உயரம் AB-ஐக் காண்க.",
        "eq": "AB = 1.6003 × 11.29 ≈ 18.07 m",
        "math": {
          "latex": "AB = 1.6003 \\times 11.29 \\approx 18.07\\text{ m}",
          "display": true,
          "fallback": "AB = 1.6003 × 11.29 ≈ 18.07 m"
        }
      },
      {
        "en": "Understand Deeply — Dividing the two tangent equations cancels the unknown height AB immediately because both right triangles share the same vertical side AB. Moving 20 m further away lowers the elevation angle from 58° to 30°.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு செங்கோண முக்கோணங்களுக்கும் செங்குத்துப் பக்கம் AB பொதுவானதால், இரு சமன்பாடுகளையும் வகுத்தால் AB உடனே நீங்கி கால்வாயின் அகலம் BC நேரடியாகக் கிடைக்கிறது.",
        "eq": "Height AB = 18.07 m; width BC = 11.29 m",
        "math": {
          "latex": "AB = 18.07\\text{ m}, \\qquad BC = 11.29\\text{ m}",
          "display": true,
          "fallback": "Height AB = 18.07 m; width BC = 11.29 m"
        }
      }
    ],
    "answer": "Height of the tower = 18.07 m; width of the canal = 11.29 m",
    "answerTa": "கோபுரத்தின் உயரம் = 18.07 மீ; கால்வாயின் அகலம் = 11.29 மீ",
    "answerMath": {
      "latex": "\\text{Height} = 18.07\\text{ m}, \\qquad \\text{Width} = 11.29\\text{ m}",
      "display": true,
      "fallback": "Height of the tower = 18.07 m; width of the canal = 11.29 m"
    },
    "difficulty": {
      "level": "medium",
      "basis": "System of two tangent equations solved by elimination with non-special angle 58°."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 254 / PDF p. 260, Tamil printed p. 263 / PDF p. 269.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-24",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.24",
      "ta": "எடுத்துக்காட்டு 6.24"
    },
    "title": {
      "en": "North and East displacements of an aeroplane using bearings",
      "ta": "திசைக்கோணம் மூலம் விமானத்தின் வடக்கு மற்றும் கிழக்குத் தொலைவுகள்"
    },
    "q": {
      "en": "An aeroplane sets off from G on a bearing of 24° towards H, a point 250 km away. At H it changes course and heads towards J deviates further by 55° and a distance of 180 km away. (i) How far is H to the North of G? (ii) How far is H to the East of G? (iii) How far is J to the North of H? (iv) How far is J to the East of H? (sin 24° = 0.4067, cos 24° = 0.9135, sin 11° = 0.1908, cos 11° = 0.9816)",
      "ta": "ஒரு விமானம் G-யிலிருந்து 24° கோணத்தைத் தாங்கி 250 கி.மீ தொலைவிலுள்ள H-ஐ நோக்கிச் செல்கிறது. மேலும் H-லிருந்து 55° விலகி 180 கி.மீ தொலைவிலுள்ள J-ஐ நோக்கிச் செல்கிறது எனில், (i) G-ன் வடக்கு திசையிலிருந்து H-ன் தொலைவு என்ன? (ii) G-ன் கிழக்கு திசையிலிருந்து H-ன் தொலைவு என்ன? (iii) H-ன் வடக்கு திசையிலிருந்து J-ன் தொலைவு என்ன? (iv) H-ன் கிழக்கு திசையிலிருந்து J-ன் தொலைவு என்ன? (sin 24° = 0.4067, cos 24° = 0.9135, sin 11° = 0.1908, cos 11° = 0.9816)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Resolve each flight leg into North and East components using right triangles △GOH (hypotenuse GH = 250 km, angle 24° with North) and △HIJ (hypotenuse HJ = 180 km, angle 11° with East).",
        "ta": "விரைவுத் தீர்வு: முதல் பயணத்தை △GOH (GH = 250 கி.மீ, வடக்குடன் 24°) மூலமும், இரண்டாவது பயணத்தை △HIJ (HJ = 180 கி.மீ, கிழக்குடன் 11°) மூலமும் வடக்கு மற்றும் கிழக்குக் கூறுகளாகப் பிரிக்கவும்.",
        "eq": "Leg 1: GH = 250 km, ∠OGH = 24°; Leg 2: bearing = 24° + 55° = 79° from North ⇒ 90° − 79° = 11° North of East",
        "math": {
          "latex": "\\begin{aligned}\\text{Leg 1: } GH &= 250\\text{ km},\\quad \\angle OGH = 24^\\circ \\\\ \\text{Leg 2: } HJ &= 180\\text{ km},\\quad \\angle JHI = 90^\\circ - (24^\\circ + 55^\\circ) = 11^\\circ\\end{aligned}",
          "display": true,
          "fallback": "Leg 1: GH = 250 km, ∠OGH = 24°; Leg 2: bearing = 24° + 55° = 79° from North ⇒ 90° − 79° = 11° North of East"
        }
      },
      {
        "en": "Find (i) North displacement OG and (ii) East displacement OH of H from G in right-angled △GOH.",
        "ta": "செங்கோண △GOH-இல் (i) வடக்குத் தொலைவு OG மற்றும் (ii) கிழக்குத் தொலைவு OH காண்க.",
        "eq": "(i) cos 24° = OG/250 ⇒ OG = 250 × 0.9135 = 228.375 ≈ 228.38 km; (ii) sin 24° = OH/250 ⇒ OH = 250 × 0.4067 = 101.675 ≈ 101.68 km",
        "math": {
          "latex": "\\begin{aligned}\\text{(i)}\\quad \\cos 24^\\circ &= \\dfrac{OG}{250} \\Rightarrow OG = 250 \\times 0.9135 = 228.375 \\approx 228.38\\text{ km} \\\\ \\text{(ii)}\\quad \\sin 24^\\circ &= \\dfrac{OH}{250} \\Rightarrow OH = 250 \\times 0.4067 = 101.675 \\approx 101.68\\text{ km}\\end{aligned}",
          "display": true,
          "fallback": "(i) cos 24° = OG/250 ⇒ OG = 250 × 0.9135 = 228.375 ≈ 228.38 km; (ii) sin 24° = OH/250 ⇒ OH = 250 × 0.4067 = 101.675 ≈ 101.68 km"
        }
      },
      {
        "en": "Find (iii) North displacement IJ and (iv) East displacement HI of J from H in right-angled △HIJ with ∠JHI = 11°.",
        "ta": "செங்கோண △HIJ-இல் ∠JHI = 11° கொண்டு (iii) வடக்குத் தொலைவு IJ மற்றும் (iv) கிழக்குத் தொலைவு HI காண்க.",
        "eq": "(iii) sin 11° = IJ/180 ⇒ IJ = 180 × 0.1908 = 34.344 ≈ 34.34 km; (iv) cos 11° = HI/180 ⇒ HI = 180 × 0.9816 = 176.688 ≈ 176.69 km",
        "math": {
          "latex": "\\begin{aligned}\\text{(iii)}\\quad \\sin 11^\\circ &= \\dfrac{IJ}{180} \\Rightarrow IJ = 180 \\times 0.1908 = 34.344 \\approx 34.34\\text{ km} \\\\ \\text{(iv)}\\quad \\cos 11^\\circ &= \\dfrac{HI}{180} \\Rightarrow HI = 180 \\times 0.9816 = 176.688 \\approx 176.69\\text{ km}\\end{aligned}",
          "display": true,
          "fallback": "(iii) sin 11° = IJ/180 ⇒ IJ = 180 × 0.1908 = 34.344 ≈ 34.34 km; (iv) cos 11° = HI/180 ⇒ HI = 180 × 0.9816 = 176.688 ≈ 176.69 km"
        }
      },
      {
        "en": "Understand Deeply — Bearings are measured clockwise from North. Deviating further clockwise by 55° from 24° gives a new bearing of 79° from North, which is 90° − 79° = 11° above the East direction.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — திசைக்கோணம் வடக்கிலிருந்து கடிகாரத் திசையில் அளக்கப்படுகிறது. 24°-இலிருந்து மேலும் 55° விலகும்போது வடக்கிலிருந்து 79° ஆகிறது; எனவே கிழக்குத் திசையிலிருந்து 90° − 79° = 11° கோணம் உருவாகிறது.",
        "eq": "24° + 55° = 79° from North ⇒ 90° − 79° = 11° from East",
        "math": {
          "latex": "24^\\circ + 55^\\circ = 79^\\circ \\implies 90^\\circ - 79^\\circ = 11^\\circ",
          "display": true,
          "fallback": "24° + 55° = 79° from North ⇒ 90° − 79° = 11° from East"
        }
      }
    ],
    "answer": "(i) 228.38 km; (ii) 101.68 km; (iii) 34.34 km; (iv) 176.69 km",
    "answerTa": "(i) 228.38 கி.மீ; (ii) 101.68 கி.மீ; (iii) 34.34 கி.மீ; (iv) 176.69 கி.மீ",
    "answerMath": {
      "latex": "\\text{(i)}\\ 228.38\\text{ km},\\ \\text{(ii)}\\ 101.68\\text{ km},\\ \\text{(iii)}\\ 34.34\\text{ km},\\ \\text{(iv)}\\ 176.69\\text{ km}",
      "display": true,
      "fallback": "(i) 228.38 km; (ii) 101.68 km; (iii) 34.34 km; (iv) 176.69 km"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Bearing geometry plus four sine/cosine component calculations across two right triangles."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 255 / PDF p. 261, Tamil printed p. 264 / PDF p. 270.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-6-example-6-25",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.25",
      "ta": "எடுத்துக்காட்டு 6.25"
    },
    "title": {
      "en": "Two collinear tree tops along a 40° line of sight",
      "ta": "40° ஏற்றக்கோணத்தில் ஒரே நேர்க்கோட்டில் உள்ள இரு மர உச்சிகள்"
    },
    "q": {
      "en": "Two trees are standing on flat ground. The angle of elevation of the top of both the trees from a point X on the ground is 40°. If the horizontal distance between X and the smaller tree is 8 m and the distance between the tops of the two trees is 20 m, calculate (i) the distance between the point X and the top of the smaller tree, and (ii) the horizontal distance between the two trees. (cos 40° = 0.7660)",
      "ta": "ஒரு சமதளத் தரையில் இரண்டு மரங்கள் உள்ளன. தரையில் உள்ள X என்ற புள்ளியிலிருந்து இரு மர உச்சிகளின் ஏற்றக்கோணமும் 40° ஆகும். புள்ளி X-லிருந்து சிறிய மரத்திற்கான கிடைமட்டத் தொலைவு 8 மீ மற்றும் இரண்டு மரங்களின் உச்சிகளுக்கிடையே உள்ள தொலைவு 20 மீ எனில், (i) புள்ளி X-க்கும் சிறிய மரத்தின் உச்சிக்கும் இடைப்பட்ட தொலைவு, (ii) இரண்டு மரங்களுக்கும் இடையேயுள்ள கிடைமட்டத் தொலைவு ஆகியவற்றைக் கணக்கிடுக. (cos 40° = 0.7660)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let AB be the bigger tree, CD the smaller tree, CX = 8 m, and BD = 20 m along the same 40° line of sight. Use cos 40° in △XCD for XD, then in △XAB for AC.",
        "ta": "விரைவுத் தீர்வு: பெரிய மரம் AB, சிறிய மரம் CD, CX = 8 மீ, BD = 20 மீ என்க. முதலில் △XCD-இல் cos 40° பயன்படுத்தி XD-ஐயும், பின்னர் △XAB-இல் cos 40° பயன்படுத்தி AC-ஐயும் காண்க.",
        "eq": "In right △XCD: cos 40° = CX / XD ⇒ 0.7660 = 8 / XD",
        "math": {
          "latex": "\\text{In right }\\triangle XCD:\\quad \\cos 40^\\circ = \\dfrac{CX}{XD} = \\dfrac{8}{XD}",
          "display": true,
          "fallback": "In right △XCD: cos 40° = CX / XD ⇒ 0.7660 = 8 / XD"
        }
      },
      {
        "en": "Solve for XD, the distance between point X and the top D of the smaller tree.",
        "ta": "புள்ளி X-க்கும் சிறிய மரத்தின் உச்சி D-க்கும் இடையேயுள்ள தொலைவு XD-ஐக் கணக்கிடுக.",
        "eq": "XD = 8 / 0.7660 ≈ 10.44 m",
        "math": {
          "latex": "XD = \\dfrac{8}{0.7660} \\approx 10.44\\text{ m}",
          "display": true,
          "fallback": "XD = 8 / 0.7660 ≈ 10.44 m"
        }
      },
      {
        "en": "In right-angled △XAB, AX = AC + CX = AC + 8 and BX = BD + DX = 20 + 10.44 = 30.44 m. Apply cos 40° = AX / BX.",
        "ta": "செங்கோண △XAB-இல் AX = AC + 8 மற்றும் BX = 20 + 10.44 = 30.44 மீ எனக் கொண்டு cos 40° = AX / BX பயன்படுத்துக.",
        "eq": "0.7660 = (AC + 8) / (20 + 10.44) ⇒ AC + 8 = 0.7660 × 30.44 ≈ 23.32 ⇒ AC = 23.32 − 8 = 15.32 m",
        "math": {
          "latex": "\\begin{aligned}\\cos 40^\\circ &= \\dfrac{AX}{BX} = \\dfrac{AC + CX}{BD + DX} \\\\ 0.7660 &= \\dfrac{AC + 8}{20 + 10.44} \\\\ AC + 8 &= 0.7660 \\times 30.44 \\approx 23.32 \\\\ AC &= 23.32 - 8 = 15.32\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "0.7660 = (AC + 8) / (20 + 10.44) ⇒ AC + 8 = 0.7660 × 30.44 ≈ 23.32 ⇒ AC = 23.32 − 8 = 15.32 m"
        }
      },
      {
        "en": "Understand Deeply — Because X, D, and B lie on the same straight line of sight at 40°, the horizontal distance AC between the two trees is simply the horizontal projection of segment BD: AC = BD cos 40° = 20 × 0.7660 = 15.32 m!",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — X, D, B ஆகியவை ஒரே 40° பார்வைக் கோட்டில் உள்ளதால், இரு மரங்களுக்கு இடையேயான கிடைமட்டத் தொலைவு AC என்பது BD-இன் கிடைமட்டக் கூறான 20 × cos 40° = 20 × 0.7660 = 15.32 மீ-க்குச் சமமாகும்.",
        "eq": "Check: AC = BD cos 40° = 20 × 0.7660 = 15.32 m",
        "math": {
          "latex": "AC = BD\\cos 40^\\circ = 20 \\times 0.7660 = 15.32\\text{ m}",
          "display": true,
          "fallback": "Check: AC = BD cos 40° = 20 × 0.7660 = 15.32 m"
        }
      }
    ],
    "answer": "(i) 10.44 m; (ii) 15.32 m",
    "answerTa": "(i) 10.44 மீ; (ii) 15.32 மீ",
    "answerMath": {
      "latex": "\\text{(i)}\\ 10.44\\text{ m}, \\qquad \\text{(ii)}\\ 15.32\\text{ m}",
      "display": true,
      "fallback": "(i) 10.44 m; (ii) 15.32 m"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Nested similar right triangles using cosine ratio along a shared line of sight."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 256 / PDF p. 262, Tamil printed p. 264 / PDF p. 270.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "triangle"
    }
  },
  {
    "id": "c10-6-example-6-26",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.26",
      "ta": "எடுத்துக்காட்டு 6.26"
    },
    "title": {
      "en": "Distance of a ball from a 20 m tower using angle of depression",
      "ta": "இறக்கக்கோணம் மூலம் 20 மீ கோபுரத்திலிருந்து பந்தின் தொலைவு"
    },
    "q": {
      "en": "A player sitting on the top of a tower of height 20 m observes the angle of depression of a ball lying on the ground as 60°. Find the distance between the foot of the tower and the ball. (√3 = 1.732)",
      "ta": "20 மீ உயரமுள்ள கட்டிடத்தின் உச்சியில் ஒரு விளையாட்டு வீரர் அமர்ந்துகொண்டு தரையிலுள்ள ஒரு பந்தை 60° இறக்கக்கோணத்தில் காண்கிறார் எனில், கட்டிட அடிப்பகுதிக்கும் பந்திற்கும் இடையேயுள்ள தொலைவைக் காண்க. (√3 = 1.732)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let BC = 20 m be the tower height and AB = x m be the ground distance to the ball A. Convert the 60° angle of depression to the alternate interior angle ∠CAB = 60°, then apply tan 60° = BC / AB.",
        "ta": "விரைவுத் தீர்வு: உயரம் BC = 20 மீ, பந்தின் தொலைவு AB = x மீ என்க. 60° இறக்கக்கோணத்தை ஒன்றுவிட்ட உட்கோணம் ∠CAB = 60° என மாற்றி tan 60° = BC / AB பயன்படுத்துக.",
        "eq": "BC = 20 m, ∠XCA = ∠CAB = 60° (alternate interior angles); tan 60° = BC / AB",
        "math": {
          "latex": "\\angle XCA = \\angle CAB = 60^\\circ, \\qquad \\tan 60^\\circ = \\dfrac{BC}{AB} = \\dfrac{20}{x}",
          "display": true,
          "fallback": "BC = 20 m, ∠XCA = ∠CAB = 60° (alternate interior angles); tan 60° = BC / AB"
        }
      },
      {
        "en": "Substitute tan 60° = √3, rationalize the denominator, and substitute √3 = 1.732.",
        "ta": "tan 60° = √3 எனப் பிரதியிட்டு பகுதியை விகிதமுறு எண்ணாக்கி √3 = 1.732 எனப் பிரதியிடவும்.",
        "eq": "√3 = 20/x ⇒ x = 20/√3 = (20√3)/3 = (20 × 1.732)/3 ≈ 11.55 m",
        "math": {
          "latex": "\\begin{aligned}\\sqrt{3} &= \\dfrac{20}{x} \\\\ x &= \\dfrac{20}{\\sqrt{3}} = \\dfrac{20\\sqrt{3}}{3} = \\dfrac{20 \\times 1.732}{3} \\approx 11.55\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "√3 = 20/x ⇒ x = 20/√3 = (20√3)/3 = (20 × 1.732)/3 ≈ 11.55 m"
        }
      },
      {
        "en": "Understand Deeply — The horizontal line of sight CX at the top is parallel to the ground AB, so the angle of depression ∠XCA always equals the angle of elevation ∠CAB at the ball. Rationalizing 20/√3 to (20√3)/3 makes dividing by 3 much easier than dividing by 1.732.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — உச்சியில் உள்ள கிடைமட்டக் கோடு CX தரைக்கு இணையாக இருப்பதால், இறக்கக்கோணம் ∠XCA எப்போதும் ஏற்றக்கோணம் ∠CAB-க்கு சமம். 20/√3-ஐ (20√3)/3 என மாற்றுவது 1.732-ஆல் வகுப்பதை விட எளிது.",
        "eq": "x = 20√3 / 3 ≈ 11.55 m",
        "math": {
          "latex": "x = \\dfrac{20\\sqrt{3}}{3} \\approx 11.55\\text{ m}",
          "display": true,
          "fallback": "x = 20√3 / 3 ≈ 11.55 m"
        }
      }
    ],
    "answer": "11.55 m",
    "answerTa": "11.55 மீ",
    "answerMath": {
      "latex": "11.55\\text{ m}",
      "display": true,
      "fallback": "11.55 m"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Single right triangle formed via alternate-interior angle of depression."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 258 / PDF p. 264, Tamil printed p. 266 / PDF p. 272.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-27",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.27",
      "ta": "எடுத்துக்காட்டு 6.27"
    },
    "title": {
      "en": "Height of a taller building from 30° angle of depression",
      "ta": "30° இறக்கக்கோணத்திலிருந்து இரண்டாவது கட்டடத்தின் உயரம்"
    },
    "q": {
      "en": "The horizontal distance between two buildings is 140 m. The angle of depression of the top of the first building when seen from the top of the second building is 30°. If the height of the first building is 60 m, find the height of the second building. (√3 = 1.732)",
      "ta": "இரண்டு கட்டடங்களுக்கு இடையேயுள்ள கிடைமட்டத் தொலைவு 140 மீ. இரண்டாவது கட்டடத்தின் உச்சியிலிருந்து முதல் கட்டடத்தின் உச்சிக்கு உள்ள இறக்கக்கோணம் 30° ஆகும். முதல் கட்டடத்தின் உயரம் 60 மீ எனில் இரண்டாவது கட்டடத்தின் உயரத்தைக் காண்க. (√3 = 1.732)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let first building AB = 60 m, second building CD = h m, and distance BD = 140 m. Draw horizontal AM ⊥ CD so AM = 140 m and MD = 60 m; use tan 30° in △AMC to find CM, then add MD.",
        "ta": "விரைவுத் தீர்வு: முதல் கட்டடம் AB = 60 மீ, இரண்டாவது கட்டடம் CD = h மீ, BD = 140 மீ என்க. AM ⊥ CD வரைந்தால் AM = 140 மீ, MD = 60 மீ; △AMC-இல் tan 30° மூலம் CM கண்டு 60-உடன் கூட்டுக.",
        "eq": "AM = BD = 140 m, MD = AB = 60 m, ∠XCA = ∠CAM = 30°; tan 30° = CM / AM",
        "math": {
          "latex": "\\angle XCA = \\angle CAM = 30^\\circ, \\qquad \\tan 30^\\circ = \\dfrac{CM}{AM} = \\dfrac{CM}{140}",
          "display": true,
          "fallback": "AM = BD = 140 m, MD = AB = 60 m, ∠XCA = ∠CAM = 30°; tan 30° = CM / AM"
        }
      },
      {
        "en": "Substitute tan 30° = 1/√3, rationalize, and compute CM using √3 = 1.732.",
        "ta": "tan 30° = 1/√3 எனப் பிரதியிட்டு விகிதமுறு எண்ணாக்கி √3 = 1.732 கொண்டு CM-ஐக் கணக்கிடுக.",
        "eq": "1/√3 = CM/140 ⇒ CM = 140/√3 = (140√3)/3 = (140 × 1.732)/3 ≈ 80.83 m",
        "math": {
          "latex": "\\begin{aligned}\\dfrac{1}{\\sqrt{3}} &= \\dfrac{CM}{140} \\\\ CM &= \\dfrac{140}{\\sqrt{3}} = \\dfrac{140\\sqrt{3}}{3} = \\dfrac{140 \\times 1.732}{3} \\approx 80.83\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "1/√3 = CM/140 ⇒ CM = 140/√3 = (140√3)/3 = (140 × 1.732)/3 ≈ 80.83 m"
        }
      },
      {
        "en": "Add the height MD = 60 m of the first building to CM to obtain the total height h of the second building.",
        "ta": "இரண்டாவது கட்டடத்தின் மொத்த உயரம் பெற CM உடன் MD = 60 மீ-ஐக் கூட்டுக.",
        "eq": "h = CD = CM + MD = 80.83 + 60 = 140.83 m",
        "math": {
          "latex": "h = CD = CM + MD = 80.83 + 60 = 140.83\\text{ m}",
          "display": true,
          "fallback": "h = CD = CM + MD = 80.83 + 60 = 140.83 m"
        }
      },
      {
        "en": "Understand Deeply — Because the observer at the second building looks down (angle of depression) at the top of the first building, the second building must be taller than 60 m; CM is only the height difference, so remembering to add 60 m is crucial.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரண்டாவது கட்டட உச்சியிலிருந்து முதல் கட்டட உச்சியைக் கீழ்நோக்கிப் (இறக்கக்கோணம்) பார்ப்பதால் இரண்டாவது கட்டடம் உயரமானது; CM என்பது உயர வேறுபாடு மட்டுமே, எனவே 60 மீ-ஐக் கூட்ட மறக்கக் கூடாது.",
        "eq": "CD = CM + AB = 80.83 + 60 = 140.83 m",
        "math": {
          "latex": "CD = CM + AB = 80.83 + 60 = 140.83\\text{ m}",
          "display": true,
          "fallback": "CD = CM + AB = 80.83 + 60 = 140.83 m"
        }
      }
    ],
    "answer": "140.83 m",
    "answerTa": "140.83 மீ",
    "answerMath": {
      "latex": "140.83\\text{ m}",
      "display": true,
      "fallback": "140.83 m"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Single right triangle above a horizontal reference line plus height addition."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 258 / PDF p. 264, Tamil printed p. 267 / PDF p. 273.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-28",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.28",
      "ta": "எடுத்துக்காட்டு 6.28"
    },
    "title": {
      "en": "Height of a tree observed from a 50 m tower",
      "ta": "50 மீ கோபுரத்திலிருந்து காணப்படும் மரத்தின் உயரம்"
    },
    "q": {
      "en": "From the top of a tower 50 m high, the angles of depression of the top and bottom of a tree are observed to be 30° and 45° respectively. Find the height of the tree. (√3 = 1.732)",
      "ta": "50 மீ உயரமுள்ள ஒரு கோபுரத்தின் உச்சியிலிருந்து ஒரு மரத்தின் உச்சி மற்றும் அடி ஆகியவற்றின் இறக்கக்கோணங்கள் முறையே 30° மற்றும் 45° எனில், மரத்தின் உயரத்தைக் காண்க. (√3 = 1.732)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let tower AB = 50 m, tree CD = y m, and horizontal separation BD = x m. Find x from △ABD (45°), then find the upper vertical part AM from △AMC (30°), and subtract y = 50 − AM.",
        "ta": "விரைவுத் தீர்வு: கோபுரம் AB = 50 மீ, மரம் CD = y மீ, அடித்தொலைவு BD = x மீ என்க. △ABD (45°) மூலம் x கண்டு, △AMC (30°) மூலம் AM கண்டு, y = 50 − AM எனக் கழிக்கவும்.",
        "eq": "∠XAD = ∠ADB = 45°; in right △ABD: tan 45° = 50/x ⇒ 1 = 50/x ⇒ x = 50 m",
        "math": {
          "latex": "\\begin{aligned}\\angle XAD &= \\angle ADB = 45^\\circ \\\\ \\text{In right }\\triangle ABD:\\quad \\tan 45^\\circ &= \\dfrac{AB}{BD} \\Rightarrow 1 = \\dfrac{50}{x} \\Rightarrow x = 50\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "∠XAD = ∠ADB = 45°; in right △ABD: tan 45° = 50/x ⇒ 1 = 50/x ⇒ x = 50 m"
        }
      },
      {
        "en": "Draw CM ⊥ AB so CM = BD = 50 m and ∠ACM = ∠XAC = 30°. Use right-angled △AMC to find AM.",
        "ta": "CM ⊥ AB என வரைந்தால் CM = BD = 50 மீ மற்றும் ∠ACM = 30°. செங்கோண △AMC-இல் AM காண்க.",
        "eq": "In right △AMC: tan 30° = AM/50 ⇒ 1/√3 = AM/50 ⇒ AM = 50/√3 = (50 × 1.732)/3 ≈ 28.87 m",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle AMC:\\quad \\tan 30^\\circ &= \\dfrac{AM}{CM} \\\\ \\dfrac{1}{\\sqrt{3}} &= \\dfrac{AM}{50} \\\\ AM &= \\dfrac{50}{\\sqrt{3}} = \\dfrac{50\\sqrt{3}}{3} = \\dfrac{50 \\times 1.732}{3} \\approx 28.87\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "In right △AMC: tan 30° = AM/50 ⇒ 1/√3 = AM/50 ⇒ AM = 50/√3 = (50 × 1.732)/3 ≈ 28.87 m"
        }
      },
      {
        "en": "Subtract AM from the tower height AB = 50 m to get the height of the tree CD = MB.",
        "ta": "கோபுர உயரம் AB = 50 மீ-இலிருந்து AM-ஐக் கழித்தால் மரத்தின் உயரம் CD = MB கிடைக்கும்.",
        "eq": "Height of the tree = CD = MB = AB − AM = 50 − 28.87 = 21.13 m",
        "math": {
          "latex": "\\text{Height of the tree} = CD = AB - AM = 50 - 28.87 = 21.13\\text{ m}",
          "display": true,
          "fallback": "Height of the tree = CD = MB = AB − AM = 50 − 28.87 = 21.13 m"
        }
      },
      {
        "en": "Understand Deeply — A steeper depression angle (45°) always points to the lower target (bottom of the tree), while the shallower angle (30°) points to the higher target (top of the tree).",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — அதிக இறக்கக்கோணம் (45°) எப்போதும் கீழேயுள்ள புள்ளியையும் (மரத்தின் அடி), குறைந்த இறக்கக்கோணம் (30°) மேலேயுள்ள புள்ளியையும் (மரத்தின் உச்சி) குறிக்கும்.",
        "eq": "Tree height = 50(1 − 1/√3) ≈ 21.13 m",
        "math": {
          "latex": "CD = 50\\left(1 - \\dfrac{1}{\\sqrt{3}}\\right) \\approx 21.13\\text{ m}",
          "display": true,
          "fallback": "Tree height = 50(1 − 1/√3) ≈ 21.13 m"
        }
      }
    ],
    "answer": "21.13 m",
    "answerTa": "21.13 மீ",
    "answerMath": {
      "latex": "21.13\\text{ m}",
      "display": true,
      "fallback": "21.13 m"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Two right triangles linked by horizontal distance using two depression angles."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 259 / PDF p. 265, Tamil printed p. 267 / PDF p. 273.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-29",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.29",
      "ta": "எடுத்துக்காட்டு 6.29"
    },
    "title": {
      "en": "Distance between two ships on the same side of a lighthouse",
      "ta": "கலங்கரை விளக்கத்தின் ஒரே பக்கத்தில் உள்ள இரு கப்பல்களின் தொலைவு"
    },
    "q": {
      "en": "As observed from the top of a 60 m high lighthouse from the sea level, the angles of depression of two ships are 28° and 45°. If one ship is exactly behind the other on the same side of the lighthouse, find the distance between the two ships. (tan 28° = 0.5317)",
      "ta": "60 மீ உயரமுள்ள கலங்கரை விளக்கத்தின் உச்சியிலிருந்து ஒருவர் கடல்மட்டத்திலுள்ள இரு கப்பல்களை முறையே 28° மற்றும் 45° இறக்கக்கோணத்தில் பார்க்கிறார். ஒரு கப்பல் மற்றொரு கப்பலுக்குப் பின்னால் ஒரே திசையில் கலங்கரை விளக்கத்துடன் நேர்க்கோட்டில் உள்ளது எனில், இரண்டு கப்பல்களுக்கும் இடையேயுள்ள தொலைவைக் காண்க. (tan 28° = 0.5317)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let lighthouse CD = 60 m and ships be at B (nearer, 45°) and A (farther, 28°) on the same side. Find BC from △DCB and AC from △DCA, then subtract AB = AC − BC.",
        "ta": "விரைவுத் தீர்வு: கலங்கரை விளக்கம் CD = 60 மீ, ஒரே பக்கத்தில் உள்ள கப்பல்கள் B (அருகில், 45°), A (தொலைவில், 28°) என்க. △DCB மூலம் BC-ஐயும் △DCA மூலம் AC-ஐயும் கண்டு AB = AC − BC எனக் கழிக்கவும்.",
        "eq": "∠XDB = ∠DBC = 45°, ∠XDA = ∠DAC = 28°; in right △DCB: tan 45° = 60/BC ⇒ BC = 60 m",
        "math": {
          "latex": "\\begin{aligned}\\angle XDB &= \\angle DBC = 45^\\circ, \\qquad \\angle XDA = \\angle DAC = 28^\\circ \\\\ \\text{In right }\\triangle DCB:\\quad \\tan 45^\\circ &= \\dfrac{DC}{BC} \\Rightarrow 1 = \\dfrac{60}{BC} \\Rightarrow BC = 60\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "∠XDB = ∠DBC = 45°, ∠XDA = ∠DAC = 28°; in right △DCB: tan 45° = 60/BC ⇒ BC = 60 m"
        }
      },
      {
        "en": "Use right-angled △DCA with ∠DAC = 28° and tan 28° = 0.5317 to find AC.",
        "ta": "செங்கோண △DCA-இல் ∠DAC = 28° மற்றும் tan 28° = 0.5317 பயன்படுத்தி AC காண்க.",
        "eq": "In right △DCA: tan 28° = 60/AC ⇒ 0.5317 = 60/AC ⇒ AC = 60/0.5317 ≈ 112.85 m",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle DCA:\\quad \\tan 28^\\circ &= \\dfrac{DC}{AC} \\\\ 0.5317 &= \\dfrac{60}{AC} \\Rightarrow AC = \\dfrac{60}{0.5317} \\approx 112.85\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "In right △DCA: tan 28° = 60/AC ⇒ 0.5317 = 60/AC ⇒ AC = 60/0.5317 ≈ 112.85 m"
        }
      },
      {
        "en": "Subtract BC from AC since both ships are on the same side of the lighthouse.",
        "ta": "இரு கப்பல்களும் ஒரே பக்கத்தில் உள்ளதால் AC-இலிருந்து BC-ஐக் கழிக்கவும்.",
        "eq": "Distance between the two ships = AB = AC − BC = 112.85 − 60 = 52.85 m",
        "math": {
          "latex": "AB = AC - BC = 112.85 - 60 = 52.85\\text{ m}",
          "display": true,
          "fallback": "Distance between the two ships = AB = AC − BC = 112.85 − 60 = 52.85 m"
        }
      },
      {
        "en": "Understand Deeply — Notice why the nearer ship B has the larger angle (45°) and the farther ship A has the smaller angle (28°): as an object moves away from a tower, its angle of depression decreases.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — அருகிலுள்ள கப்பல் B-க்கு பெரிய இறக்கக்கோணமும் (45°), தொலைவிலுள்ள கப்பல் A-க்கு சிறிய இறக்கக்கோணமும் (28°) இருக்கும்; கோபுரத்திலிருந்து விலகிச் செல்லச் செல்ல கோணம் குறையும்.",
        "eq": "Same side ⇒ AB = AC − BC = 52.85 m",
        "math": {
          "latex": "AB = AC - BC = 112.85 - 60 = 52.85\\text{ m}",
          "display": true,
          "fallback": "Same side ⇒ AB = AC − BC = 52.85 m"
        }
      }
    ],
    "answer": "52.85 m",
    "answerTa": "52.85 மீ",
    "answerMath": {
      "latex": "52.85\\text{ m}",
      "display": true,
      "fallback": "52.85 m"
    },
    "difficulty": {
      "level": "easy",
      "basis": "Two right triangles on the same side of a lighthouse with one non-special angle."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 260 / PDF p. 266, Tamil printed p. 268 / PDF p. 274.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-30",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.30",
      "ta": "எடுத்துக்காட்டு 6.30"
    },
    "title": {
      "en": "Speed of a boat moving away from a tower",
      "ta": "கோபுரத்திலிருந்து விலகிச் செல்லும் படகின் வேகம்"
    },
    "q": {
      "en": "A man is watching a boat speeding away from the top of a tower. The boat makes an angle of depression of 60° with the man's eye when at a distance of 200 m from the tower. After 10 seconds, the angle of depression becomes 45°. What is the approximate speed of the boat (in km/hr), assuming that it is sailing in still water? (√3 = 1.732)",
      "ta": "ஒருவர், கோபுரத்திலிருந்து விலகி கடலில் சென்று கொண்டிருக்கும் படகு ஒன்றை, கோபுரத்தின் உச்சியிலிருந்து பார்க்கிறார். கோபுரத்தின் அடியிலிருந்து 200 மீ தொலைவில் படகு இருக்கும்போது, படகை அவர் 60° இறக்கக்கோணத்தில் காண்கிறார். 10 வினாடிகள் கழித்து இறக்கக்கோணம் 45° ஆக மாறுகிறது எனில், படகு செல்லும் வேகத்தினைத் (கி.மீ/மணியில்) தோராயமாகக் கணக்கிடுக. மேலும் படகு நிலையான தண்ணீரில் செல்கிறது எனக் கருதுக. (√3 = 1.732)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let tower be AB, initial boat position C (BC = 200 m, ∠ACB = 60°), and position after 10 s be D (∠ADB = 45°). Find tower height AB, then BD, then distance CD = BD − BC, and convert speed from m/s to km/hr.",
        "ta": "விரைவுத் தீர்வு: கோபுரம் AB, படகின் தொடக்க நிலை C (BC = 200 மீ, ∠ACB = 60°), 10 வினாடிகளுக்குப் பின் நிலை D (∠ADB = 45°) என்க. AB, BD கண்டு CD = BD − BC-இன் வழியாக வேகத்தை கி.மீ/மணியில் மாற்றுக.",
        "eq": "In right △ABC: tan 60° = AB/200 ⇒ √3 = AB/200 ⇒ AB = 200√3 m ...(1)",
        "math": {
          "latex": "\\begin{aligned}\\angle XAC &= \\angle ACB = 60^\\circ, \\qquad \\angle XAD = \\angle ADB = 45^\\circ \\\\ \\text{In right }\\triangle ABC:\\quad \\tan 60^\\circ &= \\dfrac{AB}{BC} \\Rightarrow \\sqrt{3} = \\dfrac{AB}{200} \\Rightarrow AB = 200\\sqrt{3}\\text{ m} \\qquad \\dots(1)\\end{aligned}",
          "display": true,
          "fallback": "In right △ABC: tan 60° = AB/200 ⇒ √3 = AB/200 ⇒ AB = 200√3 m ...(1)"
        }
      },
      {
        "en": "In right-angled △ABD, use tan 45° = AB / BD to find BD, then subtract BC to get distance CD travelled in 10 seconds.",
        "ta": "செங்கோண △ABD-இல் tan 45° = AB / BD மூலம் BD கண்டு, BC-ஐக் கழித்து 10 வினாடிகளில் படகு கடந்த தொலைவு CD-ஐக் காண்க.",
        "eq": "tan 45° = 200√3 / BD ⇒ BD = 200√3 m; CD = BD − BC = 200(√3 − 1) = 200(0.732) = 146.4 m",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle ABD:\\quad \\tan 45^\\circ &= \\dfrac{AB}{BD} \\Rightarrow 1 = \\dfrac{200\\sqrt{3}}{BD} \\Rightarrow BD = 200\\sqrt{3}\\text{ m} \\\\ CD &= BD - BC = 200\\sqrt{3} - 200 = 200(\\sqrt{3} - 1) \\\\ &= 200(1.732 - 1) = 146.4\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "tan 45° = 200√3 / BD ⇒ BD = 200√3 m; CD = BD − BC = 200(√3 − 1) = 200(0.732) = 146.4 m"
        }
      },
      {
        "en": "Compute the speed in m/s using speed = distance / time, then multiply by 3600/1000 (= 18/5) to convert to km/hr.",
        "ta": "வேகம் = தொலைவு / காலம் மூலம் மீ/வினாடியில் வேகம் கண்டு, 3600/1000-ஆல் பெருக்கி கி.மீ/மணியாக மாற்றுக.",
        "eq": "Speed = 146.4 / 10 = 14.64 m/s = 14.64 × (3600/1000) = 52.704 km/hr",
        "math": {
          "latex": "\\begin{aligned}\\text{Speed} &= \\dfrac{\\text{distance}}{\\text{time}} = \\dfrac{146.4}{10} = 14.64\\text{ m/s} \\\\ &= 14.64 \\times \\dfrac{3600}{1000}\\text{ km/hr} = 52.704\\text{ km/hr}\\end{aligned}",
          "display": true,
          "fallback": "Speed = 146.4 / 10 = 14.64 m/s = 14.64 × (3600/1000) = 52.704 km/hr"
        }
      },
      {
        "en": "Understand Deeply — Remember the unit conversion factor: 1 m/s = 3600 m / 3600 s = 3.6 km/hr (= 18/5 km/hr). Also verify that BD = 200√3 > BC = 200 because the boat is moving away from the tower.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — அலகு மாற்றம்: 1 மீ/வி = 3.6 கி.மீ/மணி (= 18/5 கி.மீ/மணி). படகு கோபுரத்திலிருந்து விலகிச் செல்வதால் BD = 200√3 > BC = 200 என்பது பொருத்தமாக உள்ளது.",
        "eq": "14.64 m/s × 3.6 = 52.704 km/hr",
        "math": {
          "latex": "14.64\\text{ m/s} \\times \\dfrac{18}{5} = 52.704\\text{ km/hr}",
          "display": true,
          "fallback": "14.64 m/s × 3.6 = 52.704 km/hr"
        }
      }
    ],
    "answer": "52.704 km/hr",
    "answerTa": "52.704 கி.மீ/மணி",
    "answerMath": {
      "latex": "52.704\\text{ km/hr}",
      "display": true,
      "fallback": "52.704 km/hr"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Combines two depression-angle right triangles with speed calculation and m/s to km/hr conversion."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 260 / PDF p. 266, Tamil printed p. 268 / PDF p. 274.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-31",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.31",
      "ta": "எடுத்துக்காட்டு 6.31"
    },
    "title": {
      "en": "Height of a cable tower using both elevation and depression",
      "ta": "ஏற்றக்கோணம் மற்றும் இறக்கக்கோணம் மூலம் மின்கோபுரத்தின் உயரம்"
    },
    "q": {
      "en": "From the top of a 12 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 30°. Determine the height of the tower.",
      "ta": "12 மீ உயரமுள்ள கட்டிடத்தின் உச்சியிலிருந்து மின்சாரக் கோபுர உச்சியின் ஏற்றக்கோணம் 60° மற்றும் அதன் அடியின் இறக்கக்கோணம் 30° எனில், மின்சாரக் கோபுரத்தின் உயரத்தைக் காண்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let building OA = 12 m and cable tower PP′ = h m. Draw horizontal OM ⊥ PP′ so MP′ = 12 m and MP = h − 12. Express OM from △OMP (60°) and △OMP′ (30°), then equate them.",
        "ta": "விரைவுத் தீர்வு: கட்டிடம் OA = 12 மீ, மின்கோபுரம் PP′ = h மீ என்க. OM ⊥ PP′ வரைந்தால் MP′ = 12 மீ, MP = h − 12. △OMP (60°) மற்றும் △OMP′ (30°) ஆகியவற்றிலிருந்து OM-ஐக் கண்டு சமப்படுத்துக.",
        "eq": "OM ⊥ PP′ ⇒ MP′ = OA = 12 m, MP = h − 12; in right △OMP: tan 60° = (h − 12)/OM ⇒ OM = (h − 12)/√3 ...(1)",
        "math": {
          "latex": "\\begin{aligned}MP' &= OA = 12\\text{ m}, \\qquad MP = h - 12 \\\\ \\text{In right }\\triangle OMP:\\quad \\tan 60^\\circ &= \\dfrac{MP}{OM} \\Rightarrow \\sqrt{3} = \\dfrac{h - 12}{OM} \\\\ OM &= \\dfrac{h - 12}{\\sqrt{3}} \\qquad \\dots(1)\\end{aligned}",
          "display": true,
          "fallback": "OM ⊥ PP′ ⇒ MP′ = OA = 12 m, MP = h − 12; in right △OMP: tan 60° = (h − 12)/OM ⇒ OM = (h − 12)/√3 ...(1)"
        }
      },
      {
        "en": "In right-angled △OMP′, use the angle of depression ∠MOP′ = 30° to find OM.",
        "ta": "செங்கோண △OMP′-இல் இறக்கக்கோணம் ∠MOP′ = 30° பயன்படுத்தி OM காண்க.",
        "eq": "In right △OMP′: tan 30° = MP′/OM ⇒ 1/√3 = 12/OM ⇒ OM = 12√3 m ...(2)",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle OMP':\\quad \\tan 30^\\circ &= \\dfrac{MP'}{OM} \\\\ \\dfrac{1}{\\sqrt{3}} &= \\dfrac{12}{OM} \\Rightarrow OM = 12\\sqrt{3}\\text{ m} \\qquad \\dots(2)\\end{aligned}",
          "display": true,
          "fallback": "In right △OMP′: tan 30° = MP′/OM ⇒ 1/√3 = 12/OM ⇒ OM = 12√3 m ...(2)"
        }
      },
      {
        "en": "Equate the two expressions for OM from (1) and (2) and solve for h.",
        "ta": "சமன்பாடுகள் (1) மற்றும் (2)-இலிருந்து OM மதிப்புகளைச் சமப்படுத்தி h-ஐக் காண்க.",
        "eq": "(h − 12)/√3 = 12√3 ⇒ h − 12 = 12 × 3 = 36 ⇒ h = 48 m",
        "math": {
          "latex": "\\begin{aligned}\\dfrac{h - 12}{\\sqrt{3}} &= 12\\sqrt{3} \\\\ h - 12 &= 12\\sqrt{3} \\times \\sqrt{3} = 36 \\\\ h &= 36 + 12 = 48\\text{ m}\\end{aligned}",
          "display": true,
          "fallback": "(h − 12)/√3 = 12√3 ⇒ h − 12 = 12 × 3 = 36 ⇒ h = 48 m"
        }
      },
      {
        "en": "Understand Deeply — Here √3 cancels completely into an exact integer! Since tan 60° / tan 30° = √3 / (1/√3) = 3, the upper section MP is exactly 3 times the lower section MP′ = 12 m, giving total height 4 × 12 = 48 m.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — tan 60° / tan 30° = 3 என்பதால் மேல் பகுதி MP எப்போதும் கீழ் பகுதி MP′ = 12 மீ-இன் 3 மடங்காகும்; எனவே மொத்த உயரம் 12 + 36 = 48 மீ என்ற முழு எண்ணாகிறது.",
        "eq": "MP = 3 × MP′ = 36 m ⇒ h = 12 + 36 = 48 m",
        "math": {
          "latex": "\\dfrac{MP}{MP'} = \\dfrac{\\tan 60^\\circ}{\\tan 30^\\circ} = 3 \\implies h = 12 + 3(12) = 48\\text{ m}",
          "display": true,
          "fallback": "MP = 3 × MP′ = 36 m ⇒ h = 12 + 36 = 48 m"
        }
      }
    ],
    "answer": "48 m",
    "answerTa": "48 மீ",
    "answerMath": {
      "latex": "48\\text{ m}",
      "display": true,
      "fallback": "48 m"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Two right triangles sharing a horizontal line of sight from one observation point."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 262 / PDF p. 268, Tamil printed p. 270 / PDF p. 276.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-32",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.32",
      "ta": "எடுத்துக்காட்டு 6.32"
    },
    "title": {
      "en": "Height of a tower supporting a 5 m pole",
      "ta": "5 மீ கம்பம் பொருத்தப்பட்ட கோபுரத்தின் உயரம்"
    },
    "q": {
      "en": "A pole 5 m high is fixed on the top of a tower. The angle of elevation of the top of the pole observed from a point 'A' on the ground is 60° and the angle of depression to the point 'A' from the top of the tower is 45°. Find the height of the tower. (√3 = 1.732)",
      "ta": "ஒரு கோபுர உச்சியின் மீது 5 மீ உயரமுள்ள கம்பம் பொருத்தி வைக்கப்பட்டுள்ளது. தரையில் உள்ள 'A' என்ற புள்ளியிலிருந்து கம்பத்தின் உச்சியை 60° ஏற்றக்கோணத்திலும், கோபுரத்தின் உச்சியிலிருந்து 'A' என்ற புள்ளியை 45° இறக்கக்கோணத்திலும் பார்த்தால், கோபுரத்தின் உயரத்தைக் காண்க. (√3 = 1.732)"
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let tower BC = x, pole CD = 5 m, and horizontal base AB = y. Convert the 45° depression angle to ∠BAC = 45° to get x = y, then use △ABD (60°) and rationalize to solve for x.",
        "ta": "விரைவுத் தீர்வு: கோபுரம் BC = x, கம்பம் CD = 5 மீ, அடித்தொலைவு AB = y என்க. 45° இறக்கக்கோணம் ∠BAC = 45° மூலம் x = y எனப் பெற்று, △ABD (60°) வழியாக x-ஐக் காண்க.",
        "eq": "∠XCA = ∠BAC = 45°; in right △ABC: tan 45° = x/y ⇒ 1 = x/y ⇒ x = y ...(1)",
        "math": {
          "latex": "\\begin{aligned}\\angle XCA &= \\angle BAC = 45^\\circ \\\\ \\text{In right }\\triangle ABC:\\quad \\tan 45^\\circ &= \\dfrac{BC}{AB} \\Rightarrow 1 = \\dfrac{x}{y} \\Rightarrow x = y \\qquad \\dots(1)\\end{aligned}",
          "display": true,
          "fallback": "∠XCA = ∠BAC = 45°; in right △ABC: tan 45° = x/y ⇒ 1 = x/y ⇒ x = y ...(1)"
        }
      },
      {
        "en": "In right-angled △ABD, BD = BC + CD = x + 5 and ∠BAD = 60°; apply tan 60° = BD / AB and substitute y = x.",
        "ta": "செங்கோண △ABD-இல் BD = x + 5 மற்றும் ∠BAD = 60° எனக் கொண்டு tan 60° = BD / AB பயன்படுத்தி y = x பிரதியிடவும்.",
        "eq": "tan 60° = (x + 5)/y ⇒ √3 y = x + 5 ⇒ √3 x = x + 5 ⇒ x(√3 − 1) = 5",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle ABD:\\quad \\tan 60^\\circ &= \\dfrac{BD}{AB} = \\dfrac{x + 5}{y} \\\\ \\sqrt{3}y &= x + 5 \\\\ \\sqrt{3}x &= x + 5 \\quad [\\text{from }(1)] \\\\ x(\\sqrt{3} - 1) &= 5\\end{aligned}",
          "display": true,
          "fallback": "tan 60° = (x + 5)/y ⇒ √3 y = x + 5 ⇒ √3 x = x + 5 ⇒ x(√3 − 1) = 5"
        }
      },
      {
        "en": "Rationalize the denominator of x = 5/(√3 − 1) using (√3 + 1)/(√3 + 1) and substitute √3 = 1.732.",
        "ta": "x = 5/(√3 − 1)-இன் பகுதியை (√3 + 1)-ஆல் பெருக்கி விகிதமுறு எண்ணாக்கி √3 = 1.732 பிரதியிடவும்.",
        "eq": "x = 5/(√3 − 1) × (√3 + 1)/(√3 + 1) = 5(1.732 + 1)/2 = 5(2.732)/2 = 6.83 m",
        "math": {
          "latex": "x = \\dfrac{5}{\\sqrt{3} - 1} \\times \\dfrac{\\sqrt{3} + 1}{\\sqrt{3} + 1} = \\dfrac{5(\\sqrt{3} + 1)}{3 - 1} = \\dfrac{5(1.732 + 1)}{2} = 6.83\\text{ m}",
          "display": true,
          "fallback": "x = 5/(√3 − 1) × (√3 + 1)/(√3 + 1) = 5(1.732 + 1)/2 = 5(2.732)/2 = 6.83 m"
        }
      },
      {
        "en": "Understand Deeply — Rationalizing 5/(√3 − 1) to 5(√3 + 1)/2 turns division by 0.732 into simple division by 2, avoiding rounding error and giving the exact decimal 6.83 m.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — 5/(√3 − 1)-ஐ 5(√3 + 1)/2 என விகிதமுறு எண்ணாக்குவதால் 0.732-ஆல் வகுப்பதற்குப் பதிலாக 2-ஆல் எளிதாக வகுத்து 6.83 மீ என்ற துல்லிய விடை கிடைக்கிறது.",
        "eq": "5 / (√3 − 1) = 5(√3 + 1) / 2 = 6.83 m",
        "math": {
          "latex": "\\dfrac{5}{\\sqrt{3} - 1} = \\dfrac{5(\\sqrt{3} + 1)}{2} = 6.83\\text{ m}",
          "display": true,
          "fallback": "5 / (√3 − 1) = 5(√3 + 1) / 2 = 6.83 m"
        }
      }
    ],
    "answer": "6.83 m",
    "answerTa": "6.83 மீ",
    "answerMath": {
      "latex": "6.83\\text{ m}",
      "display": true,
      "fallback": "6.83 m"
    },
    "difficulty": {
      "level": "medium",
      "basis": "Two right triangles with conjugate surd rationalization to isolate unknown height."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 263 / PDF p. 269, Tamil printed p. 270 / PDF p. 276.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
    }
  },
  {
    "id": "c10-6-example-6-33",
    "classNum": 10,
    "chapter": "6",
    "exercise": "6.examples",
    "kind": "textbook-example",
    "topic": {
      "en": "Trigonometry",
      "ta": "முக்கோணவியல்"
    },
    "label": {
      "en": "Example 6.33",
      "ta": "எடுத்துக்காட்டு 6.33"
    },
    "title": {
      "en": "Symbolic height of an opposite house from a window",
      "ta": "சன்னலிலிருந்து எதிர்ப் பக்க வீட்டின் உயரத்திற்கான பொதுச் சூத்திரம்"
    },
    "q": {
      "en": "From a window (h metres high above the ground) of a house in a street, the angles of elevation and depression of the top and the foot of another house on the opposite side of the street are θ₁ and θ₂ respectively. Show that the height of the opposite house is h(1 + cot θ₂ / cot θ₁).",
      "ta": "ஒரு தெருவில் உள்ள ஒரு வீட்டின் சன்னலிலிருந்து (சன்னல் தரைக்கு மேல் h மீ உயரத்தில் உள்ளது) தெருவின் எதிர்ப் பக்கத்தில் உள்ள மற்றொரு வீட்டின் உச்சி, அடி ஆகியவற்றின் ஏற்றக்கோணம், இறக்கக்கோணம் முறையே θ₁ மற்றும் θ₂ எனில், எதிர்ப்பக்கத்தில் அமைந்த வீட்டின் உயரம் h(1 + cot θ₂ / cot θ₁) என நிரூபிக்க."
    },
    "steps": [
      {
        "en": "Quick Solution Plan: Let window W be at height WR = AQ = h m, opposite house be PQ with upper part PA = x m, and street width be WA. Express WA in terms of cot θ₁ and cot θ₂ from △PAW and △QAW, equate them to find x, and add h.",
        "ta": "விரைவுத் தீர்வு: சன்னல் உயரம் WR = AQ = h மீ, எதிர்ப்பக்க வீடு PQ, அதன் மேல் பகுதி PA = x மீ, தெரு அகலம் WA என்க. △PAW மற்றும் △QAW மூலம் WA-ஐ cot θ₁, cot θ₂ வடிவில் எழுதிச் சமப்படுத்தி x கண்டு h-உடன் கூட்டுக.",
        "eq": "In right △PAW: tan θ₁ = x / AW ⇒ AW = x / tan θ₁ = x cot θ₁ ...(1)",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle PAW:\\quad \\tan\\theta_1 &= \\dfrac{AP}{AW} = \\dfrac{x}{AW} \\\\ AW &= \\dfrac{x}{\\tan\\theta_1} = x\\cot\\theta_1 \\qquad \\dots(1)\\end{aligned}",
          "display": true,
          "fallback": "In right △PAW: tan θ₁ = x / AW ⇒ AW = x / tan θ₁ = x cot θ₁ ...(1)"
        }
      },
      {
        "en": "In right-angled △QAW, use the angle of depression θ₂ to express the same street width AW in terms of h and cot θ₂.",
        "ta": "செங்கோண △QAW-இல் இறக்கக்கோணம் θ₂ பயன்படுத்தி அதே தெரு அகலம் AW-ஐ h மற்றும் cot θ₂ வடிவில் எழுதுக.",
        "eq": "In right △QAW: tan θ₂ = h / AW ⇒ AW = h / tan θ₂ = h cot θ₂ ...(2)",
        "math": {
          "latex": "\\begin{aligned}\\text{In right }\\triangle QAW:\\quad \\tan\\theta_2 &= \\dfrac{AQ}{AW} = \\dfrac{h}{AW} \\\\ AW &= \\dfrac{h}{\\tan\\theta_2} = h\\cot\\theta_2 \\qquad \\dots(2)\\end{aligned}",
          "display": true,
          "fallback": "In right △QAW: tan θ₂ = h / AW ⇒ AW = h / tan θ₂ = h cot θ₂ ...(2)"
        }
      },
      {
        "en": "Equate (1) and (2) to solve for x, then add AQ = h to get the total height PQ of the opposite house.",
        "ta": "(1) மற்றும் (2)-ஐச் சமப்படுத்தி x கண்டு, AQ = h-உடன் கூட்டி எதிர்ப்பக்க வீட்டின் மொத்த உயரம் PQ-ஐப் பெறுக.",
        "eq": "x cot θ₁ = h cot θ₂ ⇒ x = h (cot θ₂ / cot θ₁); PQ = x + h = h(1 + cot θ₂ / cot θ₁)",
        "math": {
          "latex": "\\begin{aligned}x\\cot\\theta_1 &= h\\cot\\theta_2 \\implies x = h\\dfrac{\\cot\\theta_2}{\\cot\\theta_1} \\\\ PQ &= PA + AQ = x + h = h\\dfrac{\\cot\\theta_2}{\\cot\\theta_1} + h \\\\ &= h\\left(1 + \\dfrac{\\cot\\theta_2}{\\cot\\theta_1}\\right)\\end{aligned}",
          "display": true,
          "fallback": "x cot θ₁ = h cot θ₂ ⇒ x = h (cot θ₂ / cot θ₁); PQ = x + h = h(1 + cot θ₂ / cot θ₁)"
        }
      },
      {
        "en": "Understand Deeply — This symbolic formula generalizes Example 6.31! Check it with h = 12 m, θ₁ = 60°, θ₂ = 30°: cot 30° / cot 60° = √3 / (1/√3) = 3, giving 12(1 + 3) = 48 m.",
        "ta": "ஆழமாகப் புரிந்துகொள்ளுங்கள் — இந்தப் பொதுச் சூத்திரம் எடுத்துக்காட்டு 6.31-இன் பொதுவடிவமாகும்! h = 12 மீ, θ₁ = 60°, θ₂ = 30° பிரதியிட்டால் cot 30° / cot 60° = 3 ஆகி, 12(1 + 3) = 48 மீ எனச் சரியாகப் பொருந்துகிறது.",
        "eq": "Check with Example 6.31: 12(1 + cot 30° / cot 60°) = 12(1 + 3) = 48 m",
        "math": {
          "latex": "12\\left(1 + \\dfrac{\\cot 30^\\circ}{\\cot 60^\\circ}\\right) = 12(1 + 3) = 48\\text{ m}",
          "display": true,
          "fallback": "Check with Example 6.31: 12(1 + cot 30° / cot 60°) = 12(1 + 3) = 48 m"
        }
      }
    ],
    "answer": "Shown: height of the opposite house = h(1 + cot θ₂ / cot θ₁)",
    "answerTa": "நிரூபிக்கப்பட்டது: எதிர்ப்பக்க வீட்டின் உயரம் = h(1 + cot θ₂ / cot θ₁)",
    "answerMath": {
      "latex": "h\\left(1 + \\dfrac{\\cot\\theta_2}{\\cot\\theta_1}\\right)",
      "display": true,
      "fallback": "Shown: height of the opposite house = h(1 + cot θ₂ / cot θ₁)"
    },
    "difficulty": {
      "level": "difficult",
      "basis": "Symbolic derivation eliminating street width using cotangent ratios for general angles θ₁, θ₂."
    },
    "source": "https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view",
    "reference": "TN SCERT Standard Ten Mathematics, revised 2025, English printed p. 263 / PDF p. 269, Tamil printed p. 271 / PDF p. 277.",
    "edition": "2025",
    "translationReview": "pending",
    "diagram": {
      "kind": "tower"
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
