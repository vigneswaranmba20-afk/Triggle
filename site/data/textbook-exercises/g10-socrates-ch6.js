/* Grade 10 SOCRATES X — Trigonometry. Source and checks in ch6-review.md. */
window.TriggleG10SocratesChapter6 = {
  'c10-6-example-6-1': {
    understand: {
      en: 'Both sides must have the same value for every angle for which tangent is defined. The superscript 2 squares the value of the ratio.',
      ta: 'டேஞ்சன்ட் வரையறுக்கப்படும் ஒவ்வொரு கோணத்திற்கும் இரு பக்கங்களின் மதிப்புகளும் சமம் எனக் காட்ட வேண்டும். மேலெழுத்து 2 என்பது விகிதத்தின் மதிப்பை வர்க்கமாக்குவதைக் குறிக்கும்.'
    },
    plan: {
      en: 'Write sine squared as tangent squared times cosine squared. This lets us take the common factor of tangent squared and use the Pythagorean identity on what remains.',
      ta: 'சைனின் வர்க்கத்தை டேஞ்சன்டின் வர்க்கம், கொசைனின் வர்க்கம் ஆகியவற்றின் பெருக்கற்பலனாக எழுதுக. டேஞ்சன்டின் வர்க்கத்தைப் பொதுக்காரணியாக எடுத்து, எஞ்சிய பகுதிக்கு பித்தாகரஸ் முற்றொருமையைப் பயன்படுத்துக.'
    },
    verify: {
      en: 'At 45 degrees, tangent squared is 1 and sine squared is one half. The left side is one half and the right side is also one half. Cosine must be nonzero: otherwise tangent is undefined.',
      ta: '45 பாகையில் டேஞ்சன்டின் வர்க்கம் 1, சைனின் வர்க்கம் அரை. இடப்பக்கமும் வலப்பக்கமும் அரைக்குச் சமம். கொசைனின் மதிப்பு பூச்சியமெனில் டேஞ்சன்ட் வரையறுக்கப்படாது.'
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Write sine squared using tangent', ta: 'சைனின் வர்க்கத்தை டேஞ்சன்ட் மூலம் எழுதுதல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Apply the Pythagorean identity', ta: 'பித்தாகரஸ் முற்றொருமையைப் பயன்படுத்துதல்' } }
    ]
  },
  'c10-6-example-6-2': {
    understand: {
      en: 'There are different denominators on the two sides. The right side already has sine as a denominator, so the common domain excludes angles with zero sine.',
      ta: 'இரு பக்கங்களின் பகுதிகளும் வேறுபட்டுள்ளன. வலப்பக்கத்தின் பகுதியில் சைன் உள்ளது. எனவே சைனின் மதிப்பு பூச்சியமாகும் கோணங்கள் பொது வரையறைப் பகுதியில் இடம்பெறாது.'
    },
    plan: {
      en: 'Multiply the left numerator and denominator by the conjugate. The two factors in the denominator have the same first term and opposite second terms. Their product becomes sine squared, so one sine factor cancels.',
      ta: 'இடப்பக்கத்தின் தொகுதியையும் பகுதியையும் பகுதியின் இணையைக் கொண்டு பெருக்குக. பகுதியின் இரண்டு காரணிகளிலும் முதல் உறுப்பு ஒன்றே, இரண்டாம் உறுப்புகளின் குறிகள் எதிரானவை. அவற்றின் பெருக்கற்பலன் சைனின் வர்க்கமாகும். அதில் ஒரு சைன் காரணியை நீக்கலாம்.'
    },
    verify: {
      en: 'Cross-multiply on the common domain. On one side the product is sine squared. On the other side the conjugate product is one minus cosine squared, which equals sine squared.',
      ta: 'பொது வரையறைப் பகுதியில் குறுக்காகப் பெருக்குக. ஒரு பக்கம் சைனின் வர்க்கம் கிடைக்கும். மறுபக்கம் இணைக் காரணிகளின் பெருக்கற்பலன் ஒன்றிலிருந்து கொசைனின் வர்க்கத்தைக் கழித்த மதிப்பு. அதுவும் சைனின் வர்க்கத்திற்குச் சமம்.'
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Multiply by the conjugate', ta: 'இணையைக் கொண்டு பெருக்குதல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Simplify the denominator and cancel', ta: 'பகுதியைச் சுருக்கிப் பொதுக்காரணியை நீக்குதல்' } }
    ]
  },
  'c10-6-ex6-1-q1-i': {
    understand: {
      en: 'The left side adds cotangent and tangent. The right side multiplies the reciprocals of cosine and sine. Both sine and cosine must be nonzero.',
      ta: 'இடப்பக்கம் கொடேஞ்சன்ட், டேஞ்சன்ட் ஆகியவற்றின் கூட்டுத்தொகை. வலப்பக்கம் கொசைன், சைன் ஆகியவற்றின் தலைகீழிகளின் பெருக்கற்பலன். சைனும் கொசைனும் பூச்சியமல்ல.'
    },
    plan: {
      en: 'Write both left-side ratios in sine and cosine. Add them with a common denominator so that the numerator becomes the sum of the two squares.',
      ta: 'இடப்பக்கத்தின் இரு விகிதங்களையும் சைன், கொசைன் மூலம் எழுதுக. ஒரே பகுதியைப் பயன்படுத்திக் கூட்டினால் தொகுதியில் இரு வர்க்கங்களின் கூட்டுத்தொகை கிடைக்கும்.'
    },
    verify: {
      en: 'Multiply both sides by the nonzero product of sine and cosine. The left side becomes the sum of their squares and the right side becomes 1.',
      ta: 'சைன் மற்றும் கொசைனின் பூச்சியமற்ற பெருக்கற்பலனால் இரு பக்கங்களையும் பெருக்குக. இடப்பக்கம் அவற்றின் வர்க்கங்களின் கூட்டுத்தொகையாகவும் வலப்பக்கம் 1 ஆகவும் மாறும்.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Add the ratios over a common denominator', ta: 'ஒரே பகுதியைக் கொண்டு விகிதங்களைக் கூட்டுதல்' } },
      { indexes: [1], marks: 1, title: { en: 'Use the identity and reciprocals', ta: 'முற்றொருமையையும் தலைகீழிகளையும் பயன்படுத்துதல்' } }
    ],
    working: {
      0: { en: 'Rewrite cotangent and tangent and add the two fractions.', ta: 'கொடேஞ்சன்ட், டேஞ்சன்ட் ஆகியவற்றைச் சைன், கொசைன் மூலம் எழுதி இரு பின்னங்களையும் கூட்டுக.' },
      1: { en: 'The numerator is 1. Separate the reciprocal factors to obtain the right side.', ta: 'தொகுதி 1. இரு தலைகீழிக் காரணிகளைப் பிரித்து எழுத வலப்பக்கம் கிடைக்கும்.' }
    }
  },
  'c10-6-ex6-1-q1-ii': {
    understand: {
      en: 'The fourth powers are squares of the squared ratios. Tangent and secant both require nonzero cosine.',
      ta: 'நான்காம் அடுக்குகள் அந்த விகிதங்களின் வர்க்கத்தின் வர்க்கங்கள். டேஞ்சன்ட், செகண்ட் இரண்டும் வரையறுக்கப்படக் கொசைன் பூச்சியமல்லாமல் இருக்க வேண்டும்.'
    },
    plan: {
      en: 'Factor out tangent squared. The remaining bracket is one plus tangent squared, which equals secant squared. The factor taken outside is secant squared minus one.',
      ta: 'டேஞ்சன்டின் வர்க்கத்தைப் பொதுக்காரணியாக எடுக்கவும். எஞ்சிய அடைப்புக்குறி டேஞ்சன்டின் வர்க்கத்துடன் 1 கூட்டிய மதிப்பு. அது செகண்டின் வர்க்கம். வெளியே எடுத்த காரணி செகண்டின் வர்க்கத்திலிருந்து 1 கழித்த மதிப்பு.'
    },
    verify: {
      en: 'Factor the right side separately. It is secant squared times secant squared minus one. Replacing the latter factor by tangent squared recovers the factored left side.',
      ta: 'வலப்பக்கத்தைத் தனியே காரணிப்படுத்துக. செகண்டின் வர்க்கத்தைச் செகண்டின் வர்க்கத்திலிருந்து 1 கழித்த மதிப்பால் பெருக்கிய வடிவம் கிடைக்கும். இரண்டாம் காரணிக்குப் பதிலாக டேஞ்சன்டின் வர்க்கத்தை இடும்போது காரணிப்படுத்திய இடப்பக்கம் கிடைக்கும்.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Factor the left side', ta: 'இடப்பக்கத்தைக் காரணிப்படுத்துதல்' } },
      { indexes: [1], marks: 1, title: { en: 'Rewrite both factors using secant', ta: 'இரு காரணிகளையும் செகண்ட் மூலம் எழுதுதல்' } }
    ],
    working: {
      0: { en: 'Take tangent squared as a common factor.', ta: 'டேஞ்சன்டின் வர்க்கத்தைப் பொதுக்காரணியாக எடுக்கவும்.' },
      1: { en: 'Substitute both secant expressions, then multiply the factors.', ta: 'செகண்ட் உள்ள இரு கோவைகளையும் பிரதியிட்டு காரணிகளைப் பெருக்குக.' }
    }
  },
  'c10-6-ex6-1-q2-ii': {
    understand: {
      en: 'The left side is one fraction. The right side is the difference of two ratios that both use cosine in the denominator.',
      ta: 'இடப்பக்கம் ஒரே பின்னம். வலப்பக்கம் இரண்டு விகிதங்களின் வேறுபாடு. அந்த இரு விகிதங்களின் பகுதிகளிலும் கொசைன் உள்ளது.'
    },
    plan: {
      en: 'Multiply the left numerator and denominator by one minus sine. The conjugate factors in the denominator multiply to cosine squared, leaving one cosine in the denominator after cancellation.',
      ta: 'இடப்பக்கத்தின் தொகுதியையும் பகுதியையும் ஒன்றிலிருந்து சைனைக் கழித்த மதிப்பால் பெருக்குக. பகுதியிலுள்ள இணைக் காரணிகளைப் பெருக்கினால் கொசைனின் வர்க்கம் கிடைக்கும். ஒரு கொசைன் காரணியை நீக்கும்போது பகுதியில் ஒரு கொசைன் எஞ்சும்.'
    },
    verify: {
      en: 'From the right side, place the ratios over their common cosine denominator. Multiplying by one plus sine gives cosine. The original identity follows on the common domain, where cosine is nonzero.',
      ta: 'வலப்பக்க விகிதங்களை ஒரே கொசைன் பகுதியுடன் எழுதுக. ஒன்றுடன் சைனைக் கூட்டிய மதிப்பால் பெருக்கினால் கொசைன் கிடைக்கும். கொசைன் பூச்சியமல்லாத பொது வரையறைப் பகுதியில் முற்றொருமை பொருந்தும்.'
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Multiply by the conjugate', ta: 'இணையைக் கொண்டு பெருக்குதல்' } },
      { indexes: [1], marks: 1, title: { en: 'Cancel and identify the right side', ta: 'பொதுக்காரணியை நீக்கி வலப்பக்கத்தைப் பெறுதல்' } }
    ],
    working: {
      0: { en: 'Multiply by the conjugate over itself.', ta: 'இணைக் காரணியைத் தொகுதியிலும் பகுதியிலும் வைத்து பெருக்குக.' },
      1: { en: 'Use cosine squared in the denominator, cancel once and split the fraction.', ta: 'பகுதியைக் கொசைனின் வர்க்கமாக எழுதி, ஒரு கொசைன் காரணியை நீக்கிப் பின்னத்தைப் பிரிக்கவும்.' }
    }
  },
  'c10-6-ex6-2-q1': {
    understand: {
      en: "The tower height is the vertical side and the 30 metres is the horizontal distance. The angle is measured at the point on the ground.",
      ta: "கோபுரத்தின் உயரம் செங்குத்துப் பக்கம். 30 மீட்டர் என்பது கிடைமட்டத் தொலைவு. தரையிலுள்ள புள்ளியில் கோணம் அளக்கப்படுகிறது."
    },
    plan: {
      en: "Tangent relates the side opposite the angle to the adjacent side. Divide the tower height by the ground distance and compare with the standard angle values.",
      ta: "டேஞ்சன்ட் என்பது கோணத்தின் எதிர்ப்பக்கத்திற்கும் அடுத்த பக்கத்திற்கும் உள்ள விகிதம். கோபுர உயரத்தைத் தரைத் தொலைவால் வகுத்து, சிறப்புக் கோணங்களின் மதிப்புகளுடன் ஒப்பிடுக."
    },
    verify: {
      en: "At 30 degrees the tangent is the reciprocal of the square root of three. Multiplying it by 30 gives ten times the square root of three, the stated height.",
      ta: "30 பாகையில் டேஞ்சன்ட் 3-இன் வர்க்கமூலத்தின் தலைகீழி. அதை 30-ஆல் பெருக்கினால் தரப்பட்ட உயரமான 3-இன் வர்க்கமூலத்தின் பத்து மடங்கு கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Form the tangent ratio", ta: "டேஞ்சன்ட் விகிதத்தை அமைத்தல்" } },
      { indexes: [1], marks: 1, title: { en: "Identify the angle of elevation", ta: "ஏற்றக்கோணத்தைக் கண்டறிதல்" } }
    ]
  },
  'c10-6-ex6-2-q2': {
    understand: {
      en: "The pedestrian stands at the midpoint. The distance to the house in view is therefore only half of the road width.",
      ta: "பாதசாரி சாலையின் நடுவில் நிற்கிறார். எனவே அவர் பார்க்கும் வீட்டிற்கான தொலைவு, சாலையின் அகலத்தில் பாதி மட்டுமே."
    },
    plan: {
      en: "Use the 30-degree tangent with the house height as the opposite side. Solve for the adjacent distance and double it for the whole road.",
      ta: "வீட்டின் உயரத்தை எதிர்ப்பக்கமாகக் கொண்டு 30 பாகைக்கான டேஞ்சன்டைப் பயன்படுத்துக. அடுத்த பக்கத் தொலைவைக் கண்டறிந்து முழுச் சாலை அகலத்திற்கு இருமடங்காக்குக."
    },
    verify: {
      en: "A width of 24 metres leaves 12 metres on each side of the median. At 30 degrees that adjacent distance gives the stated height, four times the square root of three.",
      ta: "24 மீட்டர் அகலம் எனில் நடுவிலிருந்து ஒவ்வொரு பக்கமும் 12 மீட்டர். 30 பாகையில் அந்த அடுத்த பக்கம், தரப்பட்ட 3-இன் வர்க்கமூலத்தின் நான்கு மடங்கு உயரத்தைத் தரும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the distance from the median to one house", ta: "சாலையின் நடுவிலிருந்து ஒரு வீட்டுக்கான தொலைவைக் காணுதல்" } },
      { indexes: [1], marks: 1, title: { en: "Double the half-width", ta: "அரை அகலத்தை இருமடங்காக்குதல்" } }
    ]
  },
  'c10-6-ex6-2-q3': {
    understand: {
      en: "The angles are measured from the same viewing height, with the 60-degree sightline meeting the top of the window. Both sightlines reach the same wall 5 metres away.",
      ta: "இரு கோணங்களும் ஒரே பார்வை உயரத்திலிருந்து அளக்கப்படுகின்றன. 60 பாகைப் பார்வைக்கோடு சன்னலின் மேல் விளிம்பை அடைகிறது. இரு பார்வைக்கோடுகளும் 5 மீட்டர் தொலைவிலுள்ள ஒரே சுவரை அடைகின்றன."
    },
    plan: {
      en: "Calculate the two rises above the horizontal through the observer. Their difference is the window height. Adding the 1.8-metre observer height to both rises would cancel in the subtraction.",
      ta: "பார்வையாளர் வழியே செல்லும் கிடைமட்டத்துக்கு மேலுள்ள இரு உயரங்களைக் காண்க. அவற்றின் வேறுபாடு சன்னலின் உயரம். பார்வையாளர் உயரம் 1.8 மீட்டரை இரண்டிற்கும் கூட்டினால், கழிக்கும்போது அது நீங்கிவிடும்."
    },
    verify: {
      en: "With the given approximation, the two rises are 5 and 8.66 metres. Measured from the ground, the two endpoints would instead be 6.8 and 10.46 metres, still separated by 3.66 metres.",
      ta: "தரப்பட்ட தோராய மதிப்பின்படி பார்வைக் கிடைமட்டத்திற்கு மேலுள்ள உயரங்கள் 5, 8.66 மீட்டர். தரையிலிருந்து அவை 6.8, 10.46 மீட்டர். அவற்றின் வேறுபாடும் 3.66 மீட்டர்."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the heights above the sightline baseline", ta: "கிடைமட்டப் பார்வைக்கோட்டிற்கு மேலுள்ள உயரங்களைக் காணுதல்" } },
      { indexes: [1], marks: 1, title: { en: "Subtract to find the window height", ta: "கழித்துச் சன்னலின் உயரத்தைக் காணுதல்" } }
    ]
  },
  'c10-6-ex6-2-q4': {
    understand: {
      en: "The lower sightline meets the pedestal top. The upper sightline reaches the statue top, 1.6 metres higher.",
      ta: "கீழ் பார்வைக்கோடு பீடத்தின் உச்சியைச் சந்திக்கிறது. மேல் பார்வைக்கோடு அதைவிட 1.6 மீட்டர் உயரத்திலுள்ள சிலையின் உச்சியைச் சந்திக்கிறது."
    },
    plan: {
      en: "Use the same adjacent ground distance in both tangent equations. Eliminate that distance and use the given tangent values to solve for the pedestal height.",
      ta: "இரு டேஞ்சன்ட் சமன்பாடுகளுக்கும் ஒரே அடுத்த பக்கத் தரைத் தொலைவைப் பயன்படுத்துக. அந்தத் தொலைவை நீக்கி, தரப்பட்ட டேஞ்சன்ட் மதிப்புகளால் பீடத்தின் உயரத்தைக் காண்க."
    },
    verify: {
      en: "A pedestal height of about 1.50 metres implies a ground distance about 1.79 metres from the 40-degree line. The combined height is about 3.10 metres, giving the steeper tangent near 1.732.",
      ta: "பீடத்தின் உயரம் சுமார் 1.50 மீட்டர் எனில் 40 பாகைக் கோட்டிலிருந்து தரைத் தொலைவு சுமார் 1.79 மீட்டர். மொத்த உயரம் சுமார் 3.10 மீட்டர் என்பதால் பெரிய கோணத்திற்கான டேஞ்சன்ட் 1.732-க்கு அருகில் கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Write the two tangent equations", ta: "இரு டேஞ்சன்ட் சமன்பாடுகளை எழுதுதல்" } },
      { indexes: [1], marks: 2, title: { en: "Eliminate the shared distance", ta: "பொதுவான தொலைவை நீக்குதல்" } }
    ]
  },
  'c10-6-ex6-2-q5-i': {
    understand: {
      en: "The first observation is 7 metres from the dome edge. The flagpole is vertically above the dome centre, one radius further along the ground.",
      ta: "முதல் பார்வைப் புள்ளி குவிமாடத்தின் விளிம்பிலிருந்து 7 மீட்டர் தொலைவில் உள்ளது. தரையில் மேலும் ஒரு ஆரத் தொலைவிலுள்ள மையத்திற்கு நேர்மேலே கொடிக்கம்பம் உள்ளது."
    },
    plan: {
      en: "The rise to the pole top is the dome radius plus the pole height. At 45 degrees the rise and ground distance are equal, so the radius appears on both sides and cancels.",
      ta: "கம்பத்தின் உச்சி வரையிலான உயரம் குவிமாட ஆரம், கம்ப உயரம் ஆகியவற்றின் கூட்டுத்தொகை. 45 பாகையில் செங்குத்து உயரமும் தரைத் தொலைவும் சமம். இரு பக்கங்களிலும் உள்ள ஆரம் நீங்குகிறது."
    },
    verify: {
      en: "A pole height of 7 metres makes the total rise equal to the radius plus 7 metres, exactly the horizontal distance from the first observer to the centre.",
      ta: "கம்பத்தின் உயரம் 7 மீட்டர் எனில் மொத்த உயரம் ஆரத்துடன் 7 மீட்டரைக் கூட்டிய மதிப்பு. அது முதல் பார்வையாளரிலிருந்து மையம் வரையிலான கிடைமட்டத் தொலைவுக்குச் சரியாகச் சமம்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Locate the top of the flagpole relative to the observer", ta: "பார்வையாளரிலிருந்து கொடிக்கம்பத்தின் உச்சியை அமைத்தல்" } },
      { indexes: [1], marks: 1, title: { en: "Use equal legs at 45 degrees", ta: "45 பாகையில் சம பக்கங்களைப் பயன்படுத்துதல்" } }
    ]
  },
  'c10-6-ex6-2-q5-ii': {
    understand: {
      en: "The second observer is 12 metres from the dome edge. The line of sight ends at the foot of the pole, the highest point of the dome.",
      ta: "இரண்டாம் பார்வைப் புள்ளி குவிமாடத்தின் விளிம்பிலிருந்து 12 மீட்டர் தொலைவில் உள்ளது. பார்வைக்கோடு கம்பத்தின் அடியில், அதாவது குவிமாடத்தின் உச்சியில் முடிகிறது."
    },
    plan: {
      en: "Use the radius as the rise and the radius plus 12 metres as the ground distance. The tangent is the reciprocal of the square root of three. Clear the denominator and solve for the radius.",
      ta: "ஆரத்தைச் செங்குத்து உயரமாகவும் ஆரத்துடன் 12 மீட்டரைக் கூட்டிய மதிப்பைத் தரைத் தொலைவாகவும் பயன்படுத்துக. டேஞ்சன்ட் 3-இன் வர்க்கமூலத்தின் தலைகீழி. பகுதிகளை நீக்கி ஆரத்தைக் காண்க."
    },
    verify: {
      en: "For a radius near 16.39 metres the horizontal distance is 28.39 metres. The ratio of rise to run is about 0.577, the tangent of 30 degrees.",
      ta: "ஆரம் சுமார் 16.39 மீட்டர் எனில் கிடைமட்டத் தொலைவு 28.39 மீட்டர். உயரத்திற்கும் கிடைமட்டத் தொலைவிற்கும் உள்ள விகிதம் சுமார் 0.577. அது 30 பாகைக்கான டேஞ்சன்ட்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Use the second position and the dome radius", ta: "இரண்டாம் பார்வைப் புள்ளியையும் குவிமாட ஆரத்தையும் பயன்படுத்துதல்" } },
      { indexes: [1], marks: 2, title: { en: "Solve the 30-degree tangent equation", ta: "30 பாகை டேஞ்சன்ட் சமன்பாட்டைத் தீர்த்தல்" } }
    ]
  },
  'c10-6-ex6-2-q6': {
    understand: {
      en: "The two sightlines reach the same tower top. From the pole foot the rise is 15 metres, and from the pole top it is 15 metres less the pole height.",
      ta: "இரு பார்வைக்கோடுகளும் ஒரே கோபுர உச்சியை அடைகின்றன. கம்பத்தின் அடியிலிருந்து உயரம் 15 மீட்டர். கம்பத்தின் உச்சியிலிருந்து உயரம் 15 மீட்டரிலிருந்து கம்ப உயரத்தைக் கழித்த மதிப்பு."
    },
    plan: {
      en: "Use the tangent of 60 degrees from the pole foot to find the common horizontal distance. Use the tangent of 30 degrees from the pole top to find the smaller rise.",
      ta: "கம்பத்தின் அடியிலிருந்து 60 பாகைக்கான டேஞ்சன்டைக் கொண்டு பொது கிடைமட்டத் தொலைவைக் காண்க. கம்பத்தின் உச்சியிலிருந்து 30 பாகைக்கான டேஞ்சன்டைக் கொண்டு சிறிய உயரத்தைக் காண்க."
    },
    verify: {
      en: "For the same horizontal distance, the 60-degree tangent is three times the 30-degree tangent. The smaller rise must therefore be 5 metres, which leaves a 10-metre pole.",
      ta: "ஒரே கிடைமட்டத் தொலைவுக்கு 60 பாகை டேஞ்சன்ட் 30 பாகை டேஞ்சன்டின் மூன்று மடங்கு. எனவே சிறிய உயரம் 5 மீட்டர். எஞ்சிய 10 மீட்டர் கம்பத்தின் உயரம்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the tower–pole separation", ta: "கோபுரத்திற்கும் கம்பத்திற்கும் இடையிலான தொலைவைக் காணுதல்" } },
      { indexes: [1], marks: 2, title: { en: "Find the pole height from the remaining rise", ta: "எஞ்சிய உயரத்திலிருந்து கம்பத்தின் உயரத்தைக் காணுதல்" } }
    ]
  },
  'c10-6-ex6-5-q1': {
    understand: {
      en: "We need a constant value on the domain where tangent is defined.",
      ta: "டேஞ்சன்ட் வரையறுக்கப்படும் கோணங்களில் கொடுக்கப்பட்ட கோவையின் மாறா மதிப்பைக் காண வேண்டும்."
    },
    plan: {
      en: "Rewrite one plus tangent squared as secant squared. Its reciprocal is cosine squared, so the expression becomes the sum of the sine and cosine squares.",
      ta: "டேஞ்சன்டின் வர்க்கத்துடன் 1 கூட்டிய மதிப்பைச் செகண்டின் வர்க்கமாக எழுதுக. அதன் தலைகீழி கொசைனின் வர்க்கம். கோவை சைன், கொசைன் வர்க்கங்களின் கூட்டுத்தொகையாகிறது."
    },
    verify: {
      en: "At 30 degrees the two terms are one quarter and three quarters. Their sum is 1, as the identity requires.",
      ta: "30 பாகையில் இரு உறுப்புகளும் முறையே நான்கில் ஒரு பங்கு, நான்கில் மூன்று பங்கு. முற்றொருமையின்படி கூட்டுத்தொகை 1."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Use the reciprocal of secant squared", ta: "செகண்டின் வர்க்கத்தின் தலைகீழியைப் பயன்படுத்துதல்" } }]
  },
  'c10-6-ex6-5-q2': {
    understand: {
      en: "The two terms share a tangent factor. Both sine and cosine must be nonzero for the ratios to be defined.",
      ta: "இரு உறுப்புகளிலும் டேஞ்சன்ட் பொதுக்காரணி. விகிதங்கள் வரையறுக்கப்படச் சைனும் கொசைனும் பூச்சியமல்லாமல் இருக்க வேண்டும்."
    },
    plan: {
      en: "After factoring, use cosecant squared minus one equals cotangent squared. One cotangent factor cancels with tangent.",
      ta: "காரணிப்படுத்தியபின் கோசெகண்டின் வர்க்கத்திலிருந்து 1 கழித்த மதிப்பு கொடேஞ்சன்டின் வர்க்கம் எனப் பயன்படுத்துக. டேஞ்சன்ட், ஒரு கொடேஞ்சன்ட் காரணி ஆகியவை ஒன்றையொன்று நீக்குகின்றன."
    },
    verify: {
      en: "Writing the factored expression with sine and cosine gives cosine divided by sine. That is cotangent.",
      ta: "காரணிப்படுத்திய கோவையைச் சைன், கொசைன் மூலம் எழுதும்போது கொசைனைச் சைனால் வகுத்த மதிப்பு கிடைக்கும். அதுவே கொடேஞ்சன்ட்."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Factor out tangent and apply the cosecant identity", ta: "டேஞ்சன்டைப் பொதுக்காரணியாக எடுத்து கோசெகண்ட் முற்றொருமையைப் பயன்படுத்துதல்" } }]
  },
  'c10-6-ex6-5-q3': {
    understand: {
      en: "The question asks for the constant left after the squared tangent and cotangent terms are separated.",
      ta: "டேஞ்சன்ட், கொடேஞ்சன்ட் வர்க்க உறுப்புகளைப் பிரித்தபின் எஞ்சும் மாறா எண்ணைக் காண வேண்டும்."
    },
    plan: {
      en: "Each cross-product contributes 2 because it multiplies a ratio by its reciprocal. The sum of sine squared and cosine squared contributes 1, and converting each of the remaining reciprocal squares contributes another 1.",
      ta: "இரண்டு குறுக்குப் பெருக்கல்களிலும் ஒரு விகிதம் அதன் தலைகீழியால் பெருக்கப்படுவதால் ஒவ்வொன்றும் 2 தருகிறது. சைன், கொசைன் வர்க்கங்களின் கூட்டுத்தொகை 1. எஞ்சிய தலைகீழி விகிதங்களின் வர்க்கங்களை மாற்றும்போது ஒவ்வொன்றிலும் மேலும் 1 கிடைக்கிறது."
    },
    verify: {
      en: "At 45 degrees each bracket square is 4.5, so their sum is 9. Tangent squared and cotangent squared contribute 2 in total, leaving 7.",
      ta: "45 பாகையில் ஒவ்வோர் அடைப்புக்குறியின் வர்க்கமும் 4.5. கூட்டுத்தொகை 9. டேஞ்சன்ட், கொடேஞ்சன்ட் வர்க்கங்கள் சேர்ந்து 2 தருவதால் 7 எஞ்சும்."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Expand the squares and collect the constants", ta: "வர்க்கங்களை விரித்து மாறா உறுப்புகளைத் தொகுத்தல்" } }]
  },
  'c10-6-ex6-5-q4': {
    understand: {
      en: "The given a is the sum of sine and cosine. The given b is the sum of their reciprocals.",
      ta: "தரப்பட்ட a என்பது சைன், கொசைன் கூட்டுத்தொகை. தரப்பட்ட b என்பது அவற்றின் தலைகீழிகளின் கூட்டுத்தொகை."
    },
    plan: {
      en: "Squaring the first sum leaves twice the sine–cosine product after subtracting 1. Write the reciprocal sum over that product as denominator and cancel it.",
      ta: "முதல் கூட்டுத்தொகையை வர்க்கமாக்கி 1-ஐக் கழித்தால் சைன், கொசைன் பெருக்கற்பலனின் இருமடங்கு எஞ்சும். தலைகீழிகளின் கூட்டுத்தொகைக்கு அந்தப் பெருக்கற்பலனைப் பொதுப் பகுதியாக எழுதி அதனை நீக்கவும்."
    },
    verify: {
      en: "At 45 degrees, a squared is 2 and b is twice a. The product is therefore also twice a.",
      ta: "45 பாகையில் a-இன் வர்க்கம் 2, b என்பது a-இன் இருமடங்கு. எனவே கேட்கப்பட்ட பெருக்கற்பலனும் a-இன் இருமடங்கு."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Express the two factors through sine and cosine", ta: "இரு காரணிகளையும் சைன், கொசைன் மூலம் எழுதுதல்" } }]
  },
  'c10-6-ex6-5-q5': {
    understand: {
      en: "The requested difference has the same structure as secant squared minus tangent squared, but each quantity was scaled by five.",
      ta: "கேட்கப்பட்ட வேறுபாடு செகண்டின் வர்க்கத்திலிருந்து டேஞ்சன்டின் வர்க்கத்தைக் கழிக்கும் வடிவத்தில் உள்ளது. ஆனால் தரப்பட்ட ஒவ்வொரு கோவையிலும் 5 காரணி உள்ளது."
    },
    plan: {
      en: "Substitute the two given expressions in the identity. Squaring both factors of 5 makes 25 a common factor.",
      ta: "இரு தரப்பட்ட கோவைகளையும் முற்றொருமையில் பிரதியிடுக. 5-ஐ வர்க்கமாக்குவதால் 25 பொதுக்காரணியாகிறது."
    },
    verify: {
      en: "Multiplying the second choice by 25 gives 1, the value of the trigonometric difference.",
      ta: "இரண்டாம் விருப்பத்தை 25-ஆல் பெருக்கினால் முக்கோணவியல் வேறுபாட்டின் மதிப்பான 1 கிடைக்கும்."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Substitute in the secant–tangent identity", ta: "செகண்ட், டேஞ்சன்ட் முற்றொருமையில் பிரதியிடுதல்" } }]
  },
  'c10-6-ex6-5-q6': {
    understand: {
      en: "Sine and cosine are equal, so their ratio is 1. They cannot both be zero because their squares sum to 1.",
      ta: "சைனும் கொசைனும் சமம் என்பதால் அவற்றின் விகிதம் 1. அவற்றின் வர்க்கங்களின் கூட்டுத்தொகை 1 என்பதால் இரண்டும் ஒரே நேரத்தில் பூச்சியமாக முடியாது."
    },
    plan: {
      en: "The two equal squares each account for half of 1. Substitute that value for sine squared and 1 for tangent squared.",
      ta: "சமமான இரு வர்க்கங்களில் ஒவ்வொன்றும் 1-இல் பாதி. சைனின் வர்க்கத்துக்கு அரையையும் டேஞ்சன்டின் வர்க்கத்துக்கு 1-ஐயும் பிரதியிடுக."
    },
    verify: {
      en: "Two times 1 is 2, and subtracting 1 and adding one half leaves one and a half.",
      ta: "1-இன் இருமடங்கு 2. அதிலிருந்து 1-ஐக் கழித்து அரையைக் கூட்டும்போது ஒன்றரை எஞ்சும்."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Use the equal sine and cosine values", ta: "சைன், கொசைன் சம மதிப்புகளைப் பயன்படுத்துதல்" } }]
  },
  'c10-6-ex6-5-q7': {
    understand: {
      en: "Each variable is a multiple of a trigonometric ratio. The options divide by the squares of the given constants, so those constants must be nonzero.",
      ta: "ஒவ்வொரு மாறியும் ஒரு முக்கோணவியல் விகிதத்தின் மடங்கு. விருப்பங்களில் தரப்பட்ட அளவுக்காரணிகளின் வர்க்கங்களால் வகுக்கப்படுவதால் அந்தக் காரணிகள் பூச்சியமல்ல."
    },
    plan: {
      en: "Divide out the given scale factors before squaring. The difference must place the secant term first, as secant squared minus tangent squared is 1.",
      ta: "வர்க்கமாக்குமுன் தரப்பட்ட அளவுக்காரணிகளால் வகுக்கவும். செகண்டின் வர்க்கத்திலிருந்து டேஞ்சன்டின் வர்க்கத்தைக் கழித்தால் 1 என்பதால் செகண்ட் உறுப்பை முதலில் எழுதுக."
    },
    verify: {
      en: "With angle zero, the tangent term becomes zero and the secant term becomes one. The first option remains true.",
      ta: "கோணம் பூச்சியம் எனில் டேஞ்சன்ட் உறுப்பு பூச்சியமாகவும் செகண்ட் உறுப்பு ஒன்றாகவும் மாறுகின்றன. முதல் விருப்பம் அப்போதும் பொருந்துகிறது."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Eliminate the angle using the squared identity", ta: "வர்க்க முற்றொருமையைக் கொண்டு கோணத்தை நீக்குதல்" } }]
  },
  'c10-6-ex6-5-q8': {
    understand: {
      en: "Both brackets use tangent, cotangent or a reciprocal ratio. Sine and cosine must be nonzero.",
      ta: "இரு அடைப்புக்குறிகளிலும் டேஞ்சன்ட், கொடேஞ்சன்ட் அல்லது தலைகீழி விகிதம் உள்ளது. சைனும் கொசைனும் பூச்சியமல்ல."
    },
    plan: {
      en: "Write the brackets with denominators cosine and sine. Their numerators are the same sine-plus-cosine sum increased or decreased by 1. Multiply as a difference of squares.",
      ta: "அடைப்புக்குறிகளின் பகுதிகளை முறையே கொசைன், சைன் என எழுதுக. அவற்றின் தொகுதிகள் ஒரே சைன், கொசைன் கூட்டுத்தொகையுடன் 1-ஐக் கூட்டியதும் கழித்ததுமாகும். வர்க்கங்களின் வேறுபாடாகப் பெருக்குக."
    },
    verify: {
      en: "The square of the sine-plus-cosine sum minus 1 equals twice the sine–cosine product. Cancelling that nonzero product leaves 2.",
      ta: "சைன், கொசைன் கூட்டுத்தொகையின் வர்க்கத்திலிருந்து 1-ஐக் கழித்தால் அவற்றின் பெருக்கற்பலனின் இருமடங்கு கிடைக்கும். அந்தப் பூச்சியமற்ற பெருக்கற்பலனை நீக்கினால் 2 எஞ்சும்."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Combine fractions and use a difference of squares", ta: "பின்னங்களை இணைத்து வர்க்கங்களின் வேறுபாட்டைப் பயன்படுத்துதல்" } }]
  },
  'c10-6-ex6-5-q9': {
    understand: {
      en: "The definitions of p and q use the same two ratios with the coefficients swapped. Both square expansions therefore contain the same cross term.",
      ta: "p, q ஆகியவற்றின் வரையறைகளில் அதே இரு விகிதங்களின் கெழுக்கள் இடம் மாறியுள்ளன. எனவே இரு வர்க்க விரிவுகளிலும் ஒரே குறுக்கு உறுப்பு உள்ளது."
    },
    plan: {
      en: "Subtract the squared expressions after cancelling the common cross term. Group the remaining terms by the difference of the two squared trigonometric ratios.",
      ta: "பொதுவான குறுக்கு உறுப்பை நீக்கி இரு வர்க்கக் கோவைகளையும் கழிக்கவும். எஞ்சிய உறுப்புகளை இரு முக்கோணவியல் விகிதங்களின் வர்க்க வேறுபாடு வெளிப்படுமாறு தொகுக்கவும்."
    },
    verify: {
      en: "At 90 degrees, cotangent is zero and cosecant is one. Then p becomes b and q becomes a, matching the second option.",
      ta: "90 பாகையில் கொடேஞ்சன்ட் பூச்சியம், கோசெகண்ட் ஒன்று. p என்பது b ஆகவும் q என்பது a ஆகவும் மாறுகின்றன. இது இரண்டாம் விருப்பத்துடன் பொருந்துகிறது."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Cancel the equal cross-products", ta: "சமமான குறுக்குப் பெருக்கல் உறுப்புகளை நீக்குதல்" } }]
  },
  'c10-6-ex6-5-q10': {
    understand: {
      en: "The vertical height is opposite the sun's elevation angle, while the horizontal shadow is adjacent to it.",
      ta: "கோபுரத்தின் செங்குத்து உயரம் சூரியனின் ஏற்றக்கோணத்திற்கு எதிர்ப்பக்கம். கிடைமட்ட நிழல் அடுத்த பக்கம்."
    },
    plan: {
      en: "Divide opposite by adjacent to get tangent. Match that value to a standard acute angle.",
      ta: "எதிர்ப்பக்கத்தை அடுத்த பக்கத்தால் வகுத்து டேஞ்சன்டைக் காண்க. அந்த மதிப்புடன் பொருந்தும் சிறப்புக் குறுங்கோணத்தைத் தேர்ந்தெடுக்கவும்."
    },
    verify: {
      en: "At 60 degrees the tangent is the square root of 3. The angle exceeds 45 degrees, as expected when the height is greater than the shadow length.",
      ta: "60 பாகையில் டேஞ்சன்ட் 3-இன் வர்க்கமூலம். உயரம் நிழலைவிடப் பெரியதால் கோணம் 45 பாகையைவிடப் பெரியதாக இருப்பதும் பொருந்துகிறது."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find the angle from the tangent ratio", ta: "டேஞ்சன்ட் விகிதத்திலிருந்து கோணத்தைக் காணுதல்" } }]
  },
  'c10-6-ex6-5-q11': {
    understand: {
      en: "The two observation points are vertically aligned, so both right triangles have the same horizontal span to the pole.",
      ta: "இரு பார்வைப் புள்ளிகளும் ஒரே செங்குத்துக் கோட்டில் உள்ளன. எனவே மின்கம்பம் வரை இரு செங்கோண முக்கோணங்களுக்கும் ஒரே கிடைமட்டத் தொலைவு."
    },
    plan: {
      en: "Use the 60-degree depression to find that horizontal distance from the known vertical separation. Use the 30-degree elevation at the lower point to turn the distance into the pole height.",
      ta: "தரப்பட்ட செங்குத்து இடைவெளியையும் 60 பாகை இறக்கக்கோணத்தையும் கொண்டு கிடைமட்டத் தொலைவைக் காண்க. கீழ்ப்புள்ளியிலுள்ள 30 பாகை ஏற்றக்கோணத்துடன் அந்தத் தொலைவைப் பயன்படுத்திக் கம்பத்தின் உயரத்தைக் காண்க."
    },
    verify: {
      en: "If the vertical separation is 3 metres, the horizontal distance is the square root of 3 metres and the pole height is 1 metre. Both angle ratios then match.",
      ta: "செங்குத்து இடைவெளி 3 மீட்டர் எனில் கிடைமட்டத் தொலைவு 3-இன் வர்க்கமூலம் மீட்டர், கம்பத்தின் உயரம் 1 மீட்டர். இரு கோணங்களுக்கான விகிதங்களும் பொருந்துகின்றன."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Use the shared horizontal distance", ta: "பொதுவான கிடைமட்டத் தொலைவைப் பயன்படுத்துதல்" } }]
  },
  'c10-6-ex6-5-q12': {
    understand: {
      en: "The tower height stays 60 metres. Raising the angle of elevation makes the shadow shorter.",
      ta: "கோபுரத்தின் உயரம் 60 மீட்டராகவே உள்ளது. ஏற்றக்கோணம் அதிகரிக்கும்போது நிழலின் நீளம் குறைகிறது."
    },
    plan: {
      en: "Divide the height by the tangent of each angle. Subtract the shorter 45-degree shadow from the longer 30-degree shadow.",
      ta: "ஒவ்வொரு கோணத்தின் டேஞ்சன்டாலும் உயரத்தை வகுக்கவும். 30 பாகையில் கிடைக்கும் நீண்ட நிழலிலிருந்து 45 பாகையில் கிடைக்கும் குறுகிய நிழலைக் கழிக்கவும்."
    },
    verify: {
      en: "At 45 degrees the sides are equal, giving 60 metres. At 30 degrees the shadow is about 103.92 metres. Their difference is about 43.92 metres.",
      ta: "45 பாகையில் பக்கங்கள் சமம் என்பதால் நிழல் 60 மீட்டர். 30 பாகையில் நிழல் சுமார் 103.92 மீட்டர். வேறுபாடு சுமார் 43.92 மீட்டர்."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find and subtract the two shadow lengths", ta: "இரு நிழல் நீளங்களைக் கண்டறிந்து கழித்தல்" } }]
  },
  'c10-6-ex6-5-q13': {
    understand: {
      en: "Both angles are measured from the taller building's top. The downward distances to the other roof and to the ground differ by 20 metres.",
      ta: "இரு கோணங்களும் உயரமான கட்டடத்தின் உச்சியிலிருந்து அளக்கப்படுகின்றன. மற்ற கட்டடத்தின் உச்சிக்கும் தரைக்கும் உள்ள செங்குத்து இறக்கங்களின் வேறுபாடு 20 மீட்டர்."
    },
    plan: {
      en: "Use the same horizontal span for both tangent ratios. The 60-degree angle corresponds to the entire height, and the 30-degree angle to the height difference.",
      ta: "இரு டேஞ்சன்ட் விகிதங்களுக்கும் ஒரே கிடைமட்டத் தொலைவைப் பயன்படுத்துக. 60 பாகை முழு உயரத்திற்கும், 30 பாகை உயர வேறுபாட்டிற்கும் உரியது."
    },
    verify: {
      en: "With height 30 and the proposed distance, the lower drop is 30 and the upper drop is 10. The first is three times the second, just as tangent 60 is three times tangent 30.",
      ta: "உயரம் 30 மற்றும் பெறப்பட்ட தொலைவு எனில் தரை வரையிலான இறக்கம் 30, மற்ற உச்சி வரையிலான இறக்கம் 10. டேஞ்சன்ட் 60 என்பது டேஞ்சன்ட் 30-இன் மூன்று மடங்காக இருப்பதுபோல் இவ்விரு இறக்கங்களும் 3 : 1 விகிதத்தில் உள்ளன."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Pair each depression angle with its vertical drop", ta: "ஒவ்வொரு இறக்கக்கோணத்திற்கும் உரிய செங்குத்துத் தொலைவைப் பயன்படுத்துதல்" } }]
  },
  'c10-6-ex6-5-q14': {
    understand: {
      en: "The midpoint is half the given distance from either person. The two heights are in the ratio 2 to 1.",
      ta: "நடுப்புள்ளியிலிருந்து ஒவ்வொரு நபருக்குமான கிடைமட்டத் தொலைவு தரப்பட்ட தொலைவின் பாதி. இருவரின் உயரங்களின் விகிதம் 2 : 1."
    },
    plan: {
      en: "Write each tangent using its person's height over the common half-distance. Complementary angles have reciprocal tangents, so their product is 1.",
      ta: "ஒவ்வொருவரின் உயரத்தையும் பொதுவான அரைத் தொலைவால் வகுத்து உரிய டேஞ்சன்டை எழுதுக. நிரப்புக்கோணங்களின் டேஞ்சன்ட் மதிப்புகள் ஒன்றுக்கொன்று தலைகீழிகள். அவற்றின் பெருக்கற்பலன் 1."
    },
    verify: {
      en: "The resulting shorter height divided by the half-distance is one over the square root of two. The taller person's ratio is the square root of two, which is its reciprocal.",
      ta: "கிடைத்த குறைந்த உயரத்தை அரைத் தொலைவால் வகுத்தால் 2-இன் வர்க்கமூலத்தின் தலைகீழி கிடைக்கும். உயரமான நபரின் விகிதம் 2-இன் வர்க்கமூலம். இரண்டும் ஒன்றுக்கொன்று தலைகீழிகள்."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Multiply the tangents of the complementary angles", ta: "நிரப்புக்கோணங்களின் டேஞ்சன்ட் மதிப்புகளைப் பெருக்குதல்" } }]
  },
  'c10-6-ex6-5-q15': {
    understand: {
      en: "The reflection is as far below the lake surface as the cloud is above it. Both lie on the same vertical line.",
      ta: "ஏரியின் மேற்பரப்பிலிருந்து மேகம் எவ்வளவு உயரத்தில் உள்ளதோ, அதே தொலைவில் அதன் பிம்பம் கீழே உள்ளது. இரண்டும் ஒரே செங்குத்துக் கோட்டில் உள்ளன."
    },
    plan: {
      en: "Compare the elevation and depression triangles over their common horizontal span. The 45-degree depression makes that span equal to the cloud height plus the observer height. The elevation uses the difference of those heights.",
      ta: "ஒரே கிடைமட்டத் தொலைவைக் கொண்ட ஏற்ற, இறக்க முக்கோணங்களை ஒப்பிடுக. 45 பாகை இறக்கக்கோணம் என்பதால் கிடைமட்டத் தொலைவு மேகம், பார்வையாளர் ஆகியோரின் உயரங்களின் கூட்டுத்தொகை. ஏற்றக்கோணத்திற்கு அவ்வுயரங்களின் வேறுபாடு பயன்படும்."
    },
    verify: {
      en: "The elevation must be less than 45 degrees because its vertical leg is shorter. For a tangent of one half, the formula gives a cloud height three times the observer height. The rise is then twice and the fall four times the observer height, giving tangent one half.",
      ta: "ஏற்ற முக்கோணத்தின் செங்குத்துப் பக்கம் குறைவு என்பதால் ஏற்றக்கோணம் 45 பாகையைவிடக் குறைவு. டேஞ்சன்ட் அரை எனில் சூத்திரம் பார்வையாளர் உயரத்தின் மூன்று மடங்கை மேக உயரமாகத் தருகிறது. அப்போது மேல்நோக்கித் தொலைவு இரு மடங்கும் கீழ்நோக்கித் தொலைவு நான்கு மடங்கும் என்பதால் டேஞ்சன்ட் அரை கிடைக்கிறது."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Relate the cloud and reflection heights", ta: "மேகம், அதன் பிம்பம் ஆகியவற்றின் உயரங்களைத் தொடர்புபடுத்துதல்" } }]
  }
};
