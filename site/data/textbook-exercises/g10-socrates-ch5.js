/* Grade 10 SOCRATES X — Coordinate Geometry. Source and checks in ch5-review.md. */
window.TriggleG10SocratesChapter5 = {
  'c10-5-example-5-1': {
    understand: {
      en: 'The three coordinate pairs give the vertices, with horizontal position first and vertical position second. Two vertices already share a vertical line.',
      ta: 'மூன்று ஆயத்தொலைச் சோடிகளும் முக்கோணத்தின் முனைப்புள்ளிகளைக் குறிக்கின்றன. ஒவ்வொரு சோடியிலும் முதல் உறுப்பு கிடைமட்ட நிலையையும் இரண்டாம் உறுப்பு செங்குத்து நிலையையும் குறிக்கும். இரு முனைப்புள்ளிகள் ஒரே செங்குத்துக் கோட்டில் உள்ளன.'
    },
    plan: {
      en: 'Walk around the triangle counterclockwise as in Figure 5.10. Pair each horizontal coordinate with the next vertical coordinate, then reverse the pairing. Half the difference of the two sums gives the area in this order.',
      ta: 'படம் 5.10-இல் உள்ளதுபோல் முனைப்புள்ளிகளை எதிர்க்கடிகார வரிசையில் எடுத்துக்கொள்க. ஒவ்வொரு கிடைமட்ட ஆயத்தொலையையும் அடுத்த செங்குத்து ஆயத்தொலையுடன் பெருக்கிக் கூட்டுக. எதிர் திசையில் அவ்வாறே பெறும் கூட்டுத்தொகையைக் கழிக்கவும். வேறுபாட்டில் பாதி முக்கோணத்தின் பரப்பு.'
    },
    verify: {
      en: 'Use the vertical side as the base. Its length is 8 units, and the horizontal distance from the other vertex to that line is also 8 units. Half their product is 32 square units.',
      ta: 'செங்குத்துப் பக்கத்தை அடிப்பக்கமாக எடுத்துக்கொள்க. அதன் நீளம் 8 அலகுகள். மற்ற முனைப்புள்ளியிலிருந்து அக்கோட்டுக்குக் கிடைமட்டத் தொலைவும் 8 அலகுகள். அவற்றின் பெருக்கற்பலனில் பாதி 32 சதுர அலகுகள்.'
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Set up the coordinate area formula', ta: 'ஆயத்தொலைப் பரப்புச் சூத்திரத்தை அமைத்தல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Find the area', ta: 'பரப்பைக் காணுதல்' } }
    ]
  },
  'c10-5-example-5-2': {
    understand: {
      en: 'Collinear points lie on one straight line. The question asks whether the third point lies on the line through the other two.',
      ta: 'ஒரு கோடமைந்த புள்ளிகள் ஒரே நேர்க்கோட்டில் அமையும். இரு புள்ளிகள் வழியே செல்லும் நேர்க்கோட்டில் மூன்றாவது புள்ளியும் அமைகிறதா எனக் காண வேண்டும்.'
    },
    plan: {
      en: 'Treat the points as triangle vertices. Their triangle has zero area precisely when the perpendicular height from one point to the line through the other two is zero.',
      ta: 'இப்புள்ளிகளை முக்கோணத்தின் முனைகளாகக் கருதுக. இரு புள்ளிகள் வழியே செல்லும் கோட்டிலிருந்து மற்ற புள்ளியின் செங்குத்துத் தொலைவு பூச்சியமாக இருக்கும்போதுதான் பரப்பும் பூச்சியமாகும்.'
    },
    verify: {
      en: 'The slope from P to Q is the vertical change of −5 divided by the horizontal change of 7.5. From R to P the changes are −1 and 1.5. The two slopes agree, which confirms collinearity.',
      ta: 'P-இலிருந்து Q வரை செங்குத்து மாற்றம் −5, கிடைமட்ட மாற்றம் 7.5. R-இலிருந்து P வரை அவை முறையே −1, 1.5. இரு சாய்வுகளும் சமம் என்பதால் புள்ளிகள் ஒரு கோடமைந்தவை.'
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Set up the zero-area test', ta: 'பூச்சியப் பரப்புச் சோதனையை அமைத்தல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Show the three points lie on one line', ta: 'மூன்று புள்ளிகளும் ஒரே கோட்டில் அமைவதைக் காட்டுதல்' } }
    ]
  },
  'c10-5-ex5-1-q1-i': {
    understand: {
      en: 'The exercise gives three vertices of a triangle and asks for its area in square units. The negative coordinates locate points to the left of or below the origin.',
      ta: 'முக்கோணத்தின் மூன்று முனைப்புள்ளிகளின் ஆயத்தொலைகள் தரப்பட்டுள்ளன. பரப்பைச் சதுர அலகுகளில் காண வேண்டும். குறை ஆயத்தொலைகள் புள்ளியின் ஆதியிலிருந்து இடப்புற அல்லது கீழ்ப்புற நிலையைக் குறிக்கின்றன.'
    },
    plan: {
      en: 'Use the coordinate area formula. Label the points in the given counterclockwise order and multiply coordinates across adjacent pairs, returning to the first point after the third.',
      ta: 'ஆயத்தொலைப் பரப்புச் சூத்திரத்தைப் பயன்படுத்துக. கொடுக்கப்பட்ட எதிர்க்கடிகார வரிசையில் புள்ளிகளைக் குறிக்கவும். அடுத்தடுத்த புள்ளிகளின் ஆயத்தொலைகளைக் குறுக்காகப் பெருக்கி, மூன்றாம் புள்ளிக்குப் பிறகு முதற்புள்ளிக்குத் திரும்புக.'
    },
    verify: {
      en: 'From the first vertex the two side displacements are (−5, 7) and (−4, −4). Their cross-products are 20 and −28, so their difference is 48. Half of 48 is 24.',
      ta: 'முதற்புள்ளியிலிருந்து மற்ற இரு முனைகளுக்குரிய இடப்பெயர்ச்சிகள் (−5, 7), (−4, −4). அவற்றின் குறுக்குப் பெருக்கற்பலன்கள் 20, −28. அவற்றின் வேறுபாடு 48. அதன் பாதி 24.'
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Set up the coordinate area formula', ta: 'ஆயத்தொலைப் பரப்புச் சூத்திரத்தை அமைத்தல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Evaluate the two sums and the area', ta: 'இரு கூட்டுத்தொகைகளையும் பரப்பையும் கணக்கிடுதல்' } }
    ],
    working: {
      0: { en: 'Apply the triangle area formula to the coordinates.', ta: 'ஆயத்தொலைகளுக்கு முக்கோணப் பரப்புச் சூத்திரத்தைப் பயன்படுத்துக.' },
      1: { en: 'Label the vertices in the given order.', ta: 'கொடுக்கப்பட்ட வரிசையில் முனைப்புள்ளிகளைக் குறிக்கவும்.' },
      2: { en: 'Compute the two sums of cross-products.', ta: 'இரு குறுக்குப் பெருக்கல் கூட்டுத்தொகைகளைக் காண்க.' },
      3: { en: 'Take half the absolute difference.', ta: 'வேறுபாட்டின் தனிமதிப்பில் பாதியை எடுக்கவும்.' }
    }
  },
  'c10-5-ex5-1-q1-ii': {
    understand: {
      en: 'All three vertices lie in the third quadrant. A negative coordinate records a position relative to the origin, while the area is positive.',
      ta: 'மூன்று முனைப்புள்ளிகளும் மூன்றாம் காற்பகுதியில் உள்ளன. குறை ஆயத்தொலை ஆதியிலிருந்து புள்ளியின் நிலையைக் குறிக்கிறது. முக்கோணத்தின் பரப்பு நேர்மறையானது.'
    },
    plan: {
      en: 'Start with the leftmost point, then visit the bottom-right point and the top point. Taking the absolute value means reversing this order would give the same area.',
      ta: 'இடக்கோடிப் புள்ளியில் தொடங்கி, கீழ் வலப்புறப் புள்ளியையும் பிறகு மேலுள்ள புள்ளியையும் எடுத்துக்கொள்க. தனிமதிப்பைப் பயன்படுத்துவதால் எதிர் வரிசையில் எடுத்தாலும் அதே பரப்பு கிடைக்கும்.'
    },
    verify: {
      en: 'Subtract the first vertex from the other two in the order given in the question. The displacements are (2, 3) and (7, −1), and the signed double area is −23. Its magnitude is 23, so the area is 11.5 square units.',
      ta: 'வினாவில் கொடுக்கப்பட்ட வரிசையில் மற்ற இரு முனைகளிலிருந்து முதற்புள்ளியைக் கழிக்கவும். இடப்பெயர்ச்சிகள் (2, 3), (7, −1). குறியுடன் கூடிய இருமடங்குப் பரப்பு −23. அதன் தனிமதிப்பு 23 என்பதால் பரப்பு 11.5 சதுர அலகுகள்.'
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Set up the coordinate area formula', ta: 'ஆயத்தொலைப் பரப்புச் சூத்திரத்தை அமைத்தல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Evaluate the two sums and the area', ta: 'இரு கூட்டுத்தொகைகளையும் பரப்பையும் கணக்கிடுதல்' } }
    ],
    working: {
      0: { en: 'Use the coordinate area formula with an absolute value.', ta: 'தனிமதிப்புடன் கூடிய ஆயத்தொலைப் பரப்புச் சூத்திரத்தைப் பயன்படுத்துக.' },
      1: { en: 'Label the points in counterclockwise order.', ta: 'புள்ளிகளை எதிர்க்கடிகார வரிசையில் குறிக்கவும்.' },
      2: { en: 'Both factors in each product are negative, so all the products are positive.', ta: 'ஒவ்வொரு பெருக்கலிலும் இரு காரணிகளும் குறை எண்கள். எனவே எல்லாப் பெருக்கற்பலன்களும் மிகை எண்கள்.' },
      3: { en: 'Take half the difference of the two sums.', ta: 'இரு கூட்டுத்தொகைகளின் வேறுபாட்டில் பாதியை எடுக்கவும்.' }
    }
  },
  'c10-5-ex5-1-q2-i': {
    understand: {
      en: 'The question asks whether all three given points lie on one straight line. The first point is half a unit to the left of the vertical axis.',
      ta: 'கொடுக்கப்பட்ட மூன்று புள்ளிகளும் ஒரே நேர்க்கோட்டில் உள்ளனவா எனக் காண வேண்டும். முதல் புள்ளி செங்குத்து அச்சிலிருந்து அரை அலகு இடப்புறத்தில் உள்ளது.'
    },
    plan: {
      en: 'Compute the area of the triangle formed by the points. If the two cross-product sums are equal, the area is zero and the three points lie on one line.',
      ta: 'புள்ளிகள் அமைக்கும் முக்கோணத்தின் பரப்பைக் கணக்கிடுக. இரு குறுக்குப் பெருக்கல் கூட்டுத்தொகைகளும் சமம் எனில் பரப்பு பூச்சியம். எனவே புள்ளிகள் ஒரே கோட்டில் அமையும்.'
    },
    verify: {
      en: 'Moving from the first point to the second changes the horizontal and vertical coordinates by −4.5 and 3. Moving from the second to the third changes them by −3 and 2. Both moves have the same slope.',
      ta: 'முதற்புள்ளியிலிருந்து இரண்டாம் புள்ளிக்குச் செல்லும்போது கிடைமட்ட, செங்குத்து மாற்றங்கள் முறையே −4.5, 3. இரண்டாம் புள்ளியிலிருந்து மூன்றாம் புள்ளிக்கு அவை முறையே −3, 2. இரு நகர்வுகளுக்கும் சாய்வு சமம்.'
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Set up the collinearity test', ta: 'ஒரு கோடமைவுக்கான சோதனையை அமைத்தல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Show that the area vanishes', ta: 'பரப்பு பூச்சியம் எனக் காட்டுதல்' } }
    ],
    working: {
      0: { en: 'Check whether the coordinate area formula gives zero.', ta: 'ஆயத்தொலைப் பரப்புச் சூத்திரம் பூச்சியத்தைத் தருகிறதா எனச் சோதிக்கவும்.' },
      1: { en: 'Write the coordinate pairs, keeping the negative half in the first position.', ta: 'ஆயத்தொலைச் சோடிகளை எழுதுக. முதற்சோடியின் முதல் உறுப்பு குறை அரை என்பதை கவனிக்கவும்.' },
      2: { en: 'Compute the cross-product sums, keeping the signs of the fractional products.', ta: 'பின்னம் இடம்பெறும் பெருக்கல்களின் குறிகளைக் கவனித்து இரு குறுக்குப் பெருக்கல் கூட்டுத்தொகைகளைக் காண்க.' },
      3: { en: 'Since both sums are −67, the area is zero and the points are collinear.', ta: 'இரு கூட்டுத்தொகைகளும் −67. எனவே பரப்பு பூச்சியம், புள்ளிகள் ஒரு கோடமைந்தவை.' }
    }
  },
  'c10-5-ex5-1-q2-ii': {
    understand: {
      en: 'Each horizontal coordinate is one of the three parameters. Its vertical coordinate is the sum of the other two.',
      ta: 'ஒவ்வொரு கிடைமட்ட ஆயத்தொலையும் கொடுக்கப்பட்ட மூன்று மாறிலிகளில் ஒன்று. அதற்குரிய செங்குத்து ஆயத்தொலை மற்ற இரண்டின் கூட்டுத்தொகை.'
    },
    plan: {
      en: 'Write out the two cross-product sums and expand their brackets. Terms may appear in a different order, so compare them after collecting like terms.',
      ta: 'இரு குறுக்குப் பெருக்கல் கூட்டுத்தொகைகளையும் எழுதி அடைப்புக்குறிகளை விரிக்கவும். உறுப்புகள் வெவ்வேறு வரிசையில் வரலாம். ஒத்த உறுப்புகளைத் தொகுத்துப் பின்னர் ஒப்பிடுக.'
    },
    verify: {
      en: 'For every point, adding its two coordinates gives the same constant, the sum of all three parameters. All three points therefore satisfy one straight-line equation, even if some of them coincide.',
      ta: 'எந்தப் புள்ளியின் இரு ஆயத்தொலைகளைக் கூட்டினாலும் மூன்று மாறிலிகளின் கூட்டுத்தொகை கிடைக்கும். ஆகவே புள்ளிகள் ஒன்றின்மேல் ஒன்று அமைந்தாலும் மூன்றும் ஒரே நேர்க்கோட்டுச் சமன்பாட்டை நிறைவு செய்கின்றன.'
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Set up the area with symbolic coordinates', ta: 'குறியீட்டு ஆயத்தொலைகளைக் கொண்டு பரப்பை அமைத்தல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Cancel matching terms and conclude', ta: 'ஒத்த உறுப்புகளை நீக்கி முடிவுக்கு வருதல்' } }
    ],
    working: {
      0: { en: 'Use zero area as the test for collinearity.', ta: 'புள்ளிகள் ஒரே கோட்டில் உள்ளனவா என அறியப் பரப்பு பூச்சியமா என்று சோதிக்கவும்.' },
      1: { en: 'Assign each given coordinate pair to its vertex.', ta: 'கொடுக்கப்பட்ட ஒவ்வொரு ஆயத்தொலைச் சோடியையும் அதற்குரிய முனைப்புள்ளிக்குக் குறிக்கவும்.' },
      2: { en: 'Distribute multiplication over the terms inside each bracket.', ta: 'ஒவ்வோர் அடைப்புக்குறிக்குள்ளும் உள்ள உறுப்புகளைத் தனித்தனியே பெருக்குக.' },
      3: { en: 'The expanded polynomials agree, so the area is zero.', ta: 'விரித்த பல்லுறுப்புக்கோவைகள் சமம். எனவே பரப்பு பூச்சியம்.' }
    }
  },
  'c10-5-ex5-1-q3-i': {
    understand: {
      en: "One vertex is the origin. The unknown horizontal coordinate belongs to the vertex at height 8. In this chapter, vertices “taken in order” are taken counterclockwise.",
      ta: "ஒரு முனைப்புள்ளி ஆதிப்புள்ளி. உயரம் 8 உடைய முனைப்புள்ளியின் கிடைமட்ட ஆயத்தொலை தெரியாது. பாடநூலில் முனைப்புள்ளிகள் “வரிசையாக” அமைந்தவை என்பது எதிர்க்கடிகார வரிசையைக் குறிக்கிறது."
    },
    plan: {
      en: "In the coordinate formula every product involving a coordinate of the origin is zero. The remaining signed expression must equal the positive area 20.",
      ta: "ஆயத்தொலைப் பரப்புச் சூத்திரத்தில் ஆதிப்புள்ளியின் ஆயத்தொலை இடம்பெறும் பெருக்கல்கள் அனைத்தும் பூச்சியம். எஞ்சிய குறியுள்ள கோவை மிகைப் பரப்பு 20-க்குச் சமம்."
    },
    verify: {
      en: "At 44 the two remaining products are 88 and 48. Their difference is positive 40, giving area 20 and the required orientation.",
      ta: "44 எனப் பிரதியிட எஞ்சிய பெருக்கற்பலன்கள் 88, 48. அவற்றின் வேறுபாடு மிகை 40. எனவே பரப்பு 20, வரிசை எதிர்க்கடிகாரத் திசையில் உள்ளது."
    },
    working: {
      2: {
        en: "The two signed equations give the candidates 44 and 4. Keep 44: the problem's counterclockwise order requires a positive signed double area.",
        ta: "குறியுள்ள இரு சமன்பாடுகளும் 44, 4 ஆகிய மதிப்புகளைத் தருகின்றன. வினாவில் உள்ள எதிர்க்கடிகார வரிசையில் குறியுள்ள இருமடங்குப் பரப்பு மிகையாக இருக்க வேண்டும். எனவே 44-ஐ எடுத்துக்கொள்க."
      }
    },
    answerMath: {
      en: { latex: 'p=44', fallback: 'p = 44', display: true },
      ta: { latex: 'p=44', fallback: 'p = 44', display: true }
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Set up the signed area", ta: "குறியுடன் கூடிய பரப்பை அமைத்தல்" } },
      { indexes: [2], marks: 2, title: { en: "Solve for the horizontal coordinate", ta: "கிடைமட்ட ஆயத்தொலையைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-1-q3-ii': {
    understand: {
      en: "The two points with horizontal coordinate 5 form a vertical base. The first point has the same unknown value for both coordinates.",
      ta: "கிடைமட்ட ஆயத்தொலை 5 கொண்ட இரு புள்ளிகள் செங்குத்து அடிப்பக்கத்தை அமைக்கின்றன. முதற்புள்ளியின் இரு ஆயத்தொலைகளும் ஒரே தெரியாத மதிப்பு."
    },
    plan: {
      en: "Use the textbook's counterclockwise convention for vertices taken in order. The signed coordinate area is positive, so equate it to 32.",
      ta: "வரிசையாக அமைந்த முனைப்புள்ளிகளுக்குப் பாடநூலின் எதிர்க்கடிகார மரபைப் பயன்படுத்துக. குறியுள்ள ஆயத்தொலைப் பரப்பு மிகை என்பதால் அதை 32-க்குச் சமப்படுத்துக."
    },
    verify: {
      en: "The vertical base has length 8 and p = 13 makes the perpendicular distance 8 on the required side. Half their product is 32.",
      ta: "செங்குத்து அடிப்பக்கத்தின் நீளம் 8. p-இன் மதிப்பு 13 எனில் தேவையான பக்கத்தில் செங்குத்துத் தொலைவு 8. அவற்றின் பெருக்கற்பலனில் பாதி 32."
    },
    working: {
      2: {
        en: "The two signed equations give the candidates 13 and -3. Keep 13: the problem's counterclockwise order requires a positive signed double area.",
        ta: "குறியுள்ள இரு சமன்பாடுகளும் 13, −3 ஆகிய மதிப்புகளைத் தருகின்றன. வினாவில் உள்ள எதிர்க்கடிகார வரிசையில் குறியுள்ள இருமடங்குப் பரப்பு மிகையாக இருக்க வேண்டும். எனவே 13-ஐ எடுத்துக்கொள்க."
      }
    },
    answerMath: {
      en: { latex: 'p=13', fallback: 'p = 13', display: true },
      ta: { latex: 'p=13', fallback: 'p = 13', display: true }
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Substitute the three vertices", ta: "மூன்று முனைப்புள்ளிகளையும் பிரதியிடுதல்" } },
      { indexes: [2], marks: 2, title: { en: "Solve for the common coordinate", ta: "இரு இடங்களிலும் உள்ள ஒரே ஆயத்தொலையைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-1-q4-i': {
    understand: {
      en: "The point with horizontal coordinate 4 must lie on the straight line through the two fixed points.",
      ta: "கிடைமட்ட ஆயத்தொலை 4 உடைய புள்ளி, தரப்பட்ட இரு நிலையான புள்ளிகள் வழியே செல்லும் கோட்டில் அமைய வேண்டும்."
    },
    plan: {
      en: "Set the coordinate area of the three points equal to zero. This leaves a linear equation in the unknown vertical coordinate.",
      ta: "மூன்று புள்ளிகளின் ஆயத்தொலைப் பரப்பைப் பூச்சியத்திற்குச் சமப்படுத்துக. தெரியாத செங்குத்து ஆயத்தொலையில் ஓர் நேரியல் சமன்பாடு கிடைக்கும்."
    },
    verify: {
      en: "The horizontal coordinate 4 is halfway between 2 and 6. The matching vertical coordinate is halfway between 3 and −3, which is 0.",
      ta: "கிடைமட்ட ஆயத்தொலை 4 என்பது 2-க்கும் 6-க்கும் நடுவில் உள்ளது. அதற்குரிய செங்குத்து ஆயத்தொலை 3-க்கும் −3-க்கும் நடுவிலுள்ள 0."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Set up zero triangle area", ta: "முக்கோணப் பரப்பைப் பூச்சியமாக அமைத்தல்" } },
      { indexes: [2], marks: 1, title: { en: "Find the middle point's ordinate", ta: "நடுப்புள்ளியின் செங்குத்து ஆயத்தொலையைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-1-q4-ii': {
    understand: {
      en: "All three points move with the same parameter. A valid value places them on one line, including the case when two of the points coincide.",
      ta: "மூன்று புள்ளிகளும் ஒரே அளவுருவைப் பொறுத்து மாறுகின்றன. பொருந்தும் மதிப்பு அவற்றை ஒரே கோட்டில் அமைக்கும். இரண்டு புள்ளிகள் ஒன்றின்மேல் ஒன்று அமைவதும் இதில் அடங்கும்."
    },
    plan: {
      en: "Compute the two cyclic product sums and equate them for zero triangle area. The squared terms leave a quadratic, so factor it to check both solutions.",
      ta: "இரு சுற்றுச் சுழற்சிப் பெருக்கல் கூட்டுத்தொகைகளையும் கணக்கிடுக. முக்கோணப் பரப்பு பூச்சியம் எனில் அவை சமம். வர்க்க உறுப்புகளால் இருபடிச் சமன்பாடு கிடைக்கிறது. காரணிப்படுத்தி இரு தீர்வுகளையும் காண்க."
    },
    verify: {
      en: "At one half the first two points coincide. At −1, the three points are (−1, 4), (2, −2), (−3, 8). Each satisfies the line with vertical coordinate equal to negative twice the horizontal coordinate plus 2.",
      ta: "அரை எனில் முதல் இரு புள்ளிகளும் ஒன்றாகின்றன. −1 எனில் புள்ளிகள் (−1, 4), (2, −2), (−3, 8). கிடைமட்ட ஆயத்தொலையின் குறை இருமடங்குடன் 2-ஐக் கூட்டினால் செங்குத்து ஆயத்தொலை கிடைக்கும் ஒரே கோட்டில் அவை அமைகின்றன."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Set up the collinearity condition", ta: "ஒரு கோடமைவு நிபந்தனையை அமைத்தல்" } },
      { indexes: [1, 2], marks: 2, title: { en: "Expand both coordinate sums", ta: "இரு ஆயத்தொலைக் கூட்டுத்தொகைகளையும் விரித்தல்" } },
      { indexes: [3], marks: 1, title: { en: "Factor the quadratic", ta: "இருபடிச் சமன்பாட்டைக் காரணிப்படுத்துதல்" } }
    ]
  },
  'c10-5-ex5-1-q5-i': {
    understand: {
      en: "The points specify the corners but do not list them in boundary order. The diagram shows the quadrilateral with uncrossed sides.",
      ta: "புள்ளிகள் மூலைகளைக் குறிக்கின்றன. அவை எல்லையின் வரிசையில் தரப்படவில்லை. ஒன்றையொன்று வெட்டாத பக்கங்களுடன் நாற்கரம் படத்தில் காட்டப்பட்டுள்ளது."
    },
    plan: {
      en: "Follow the diagram around the perimeter before applying the coordinate formula. A diagonal that jumps ahead would change the enclosed polygon.",
      ta: "ஆயத்தொலைச் சூத்திரத்தைப் பயன்படுத்துமுன் படத்தில் சுற்றெல்லையைப் பின்தொடர்க. இடையில் ஒரு பக்கத்தைத் தவிர்த்து மூலைவிட்டத்தில் சென்றால் சூழப்படும் பலகோணம் மாறிவிடும்."
    },
    verify: {
      en: "Split the ordered quadrilateral along its diagonal AC. The two triangles have double areas 19 and 51, giving the same total area 35.",
      ta: "வரிசைப்படுத்திய நாற்கரத்தை AC மூலைவிட்டம் வழியாகப் பிரிக்கவும். இரு முக்கோணங்களின் இருமடங்குப் பரப்புகள் 19, 51. அவற்றிலிருந்து அதே மொத்தப் பரப்பு 35 கிடைக்கும்."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Arrange the vertices around the boundary", ta: "முனைப்புள்ளிகளை எல்லையைச் சுற்றி வரிசைப்படுத்துதல்" } },
      { indexes: [2], marks: 2, title: { en: "Calculate the paired product sums", ta: "குறுக்குப் பெருக்கல் கூட்டுத்தொகைகளைக் கணக்கிடுதல்" } },
      { indexes: [3], marks: 2, title: { en: "Find the enclosed area", ta: "சூழப்பட்ட பரப்பைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-1-q5-ii': {
    understand: {
      en: "The leftmost vertex lies on the horizontal axis. Use the picture to follow the other three vertices around the outside.",
      ta: "இடக்கோடியில் உள்ள முனைப்புள்ளி கிடைமட்ட அச்சில் உள்ளது. மற்ற மூன்று முனைப்புள்ளிகளையும் வெளி எல்லையில் படத்தின்படி வரிசைப்படுத்துக."
    },
    plan: {
      en: "Use the cycle that begins at the leftmost point and goes to the lower point next. Calculate the two cross-product sums and take half their absolute difference.",
      ta: "இடக்கோடிப் புள்ளியில் தொடங்கி அடுத்ததாகக் கீழ்ப்புள்ளிக்குச் செல்லும் சுற்றுவரிசையைப் பயன்படுத்துக. இரு குறுக்குப் பெருக்கல் கூட்டுத்தொகைகளைக் கணக்கிட்டு அவற்றின் வேறுபாட்டின் தனிமதிப்பில் பாதியை எடுக்கவும்."
    },
    verify: {
      en: "The diagonal from the leftmost point to the rightmost point divides the quadrilateral into triangles with double areas 18 and 50. Their areas sum to 34.",
      ta: "இடக்கோடிப் புள்ளியிலிருந்து வலக்கோடிப் புள்ளிக்குச் செல்லும் மூலைவிட்டம் நாற்கரத்தை இரு முக்கோணங்களாகப் பிரிக்கிறது. அவற்றின் இருமடங்குப் பரப்புகள் 18, 50. பரப்புகளின் கூட்டுத்தொகை 34."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Arrange the vertices around the boundary", ta: "முனைப்புள்ளிகளை எல்லையைச் சுற்றி வரிசைப்படுத்துதல்" } },
      { indexes: [2], marks: 2, title: { en: "Calculate both product sums", ta: "இரு பெருக்கல் கூட்டுத்தொகைகளையும் காணுதல்" } },
      { indexes: [3], marks: 2, title: { en: "Take half the signed difference in magnitude", ta: "வேறுபாட்டின் தனிமதிப்பில் பாதியைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-1-q6': {
    understand: {
      en: "The second vertex has unknown vertical coordinate k. The four vertices are taken in the order specified, so use the counterclockwise boundary convention.",
      ta: "இரண்டாம் முனைப்புள்ளியின் செங்குத்து ஆயத்தொலை k தெரியாது. நான்கு முனைப்புள்ளிகளும் குறிப்பிட்ட வரிசையில் உள்ளதால் எதிர்க்கடிகாரச் சுற்றெல்லை மரபைப் பயன்படுத்துக."
    },
    plan: {
      en: "Write the signed coordinate area in the given order, then solve for both signs of double area. Check the vertex order and require a perimeter with no crossed sides.",
      ta: "தரப்பட்ட வரிசையில் குறியுள்ள ஆயத்தொலைப் பரப்பை எழுதுக. இருமடங்குப் பரப்பின் இரு குறிகளுக்கும் தீர்வு காண்க. முனைகளின் வரிசையைச் சோதித்து, பக்கங்கள் குறுக்கிடாத சுற்றெல்லையைத் தேர்ந்தெடுக்கவும்."
    },
    verify: {
      en: "With k equal to −5, the second and fourth vertices are on opposite sides of the horizontal diagonal. It splits the figure into triangles with base 7 and heights 3 and 5, giving area 28. The opposite sign would give a crossing boundary.",
      ta: "k-இன் மதிப்பு −5 எனில் இரண்டாவது, நான்காவது முனைகள் கிடைமட்ட மூலைவிட்டத்தின் இருபுறமும் அமையும். அது நாற்கரத்தை அடிப்பக்கம் 7, உயரங்கள் 3, 5 கொண்ட இரு முக்கோணங்களாகப் பிரிக்கிறது. மொத்தப் பரப்பு 28. எதிர்க்குறியை எடுத்தால் ஒன்றையொன்று வெட்டும் பக்கங்கள் கிடைக்கும்."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Find the potential values from the area", ta: "பரப்பிலிருந்து சாத்தியமான மதிப்புகளைக் காணுதல்" } },
      { indexes: [2], marks: 2, title: { en: "Reject the crossed boundary", ta: "பக்கங்கள் குறுக்கிடும் எல்லையை நீக்குதல்" } },
      { indexes: [3], marks: 1, title: { en: "Verify the valid coordinate", ta: "பொருந்தும் ஆயத்தொலையைச் சரிபார்த்தல்" } }
    ]
  },
  'c10-5-ex5-1-q7': {
    understand: {
      en: "The unknown point must lie on the line through the two fixed points. Its coordinates must also sum to one.",
      ta: "தெரியாத புள்ளி தரப்பட்ட இரு நிலையான புள்ளிகள் வழிச் செல்லும் கோட்டில் அமைய வேண்டும். அதன் ஆயத்தொலைகளின் கூட்டுத்தொகை ஒன்றாகவும் இருக்க வேண்டும்."
    },
    plan: {
      en: "Set the triangle area to zero to turn the first condition into a linear equation. Subtract the given sum equation to eliminate the second coordinate.",
      ta: "முதல் நிபந்தனையை நேரியல் சமன்பாடாக மாற்ற முக்கோணப் பரப்பைப் பூச்சியமாக்குக. இரண்டாவது ஆயத்தொலையை நீக்கத் தரப்பட்ட கூட்டுத்தொகைச் சமன்பாட்டைக் கழிக்கவும்."
    },
    verify: {
      en: "The point (2, −1) has coordinate sum 1. From A to this point the changes are (5, −10), and from it to C they are (2, −4). Both slopes are −2.",
      ta: "(2, −1) புள்ளியின் ஆயத்தொலைகளின் கூட்டுத்தொகை 1. A-இலிருந்து இப்புள்ளிக்கான மாற்றங்கள் (5, −10). அங்கிருந்து C-க்கான மாற்றங்கள் (2, −4). இரு சாய்வுகளும் −2."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0, 1, 2], marks: 1, title: { en: "Translate collinearity to a linear equation", ta: "ஒரு கோடமைவை நேரியல் சமன்பாடாக எழுதுதல்" } },
      { indexes: [3], marks: 1, title: { en: "Solve the two conditions together", ta: "இரு நிபந்தனைகளையும் சேர்த்துத் தீர்த்தல்" } }
    ]
  },
  'c10-5-ex5-1-q8': {
    understand: {
      en: "The given points are side midpoints, not vertices of the larger triangle. Each midpoint is the average of its two endpoints.",
      ta: "தரப்பட்ட புள்ளிகள் பெரிய முக்கோணத்தின் முனைகள் அல்ல, அதன் பக்க நடுப்புள்ளிகள். ஒவ்வொரு நடுப்புள்ளியும் அதற்குரிய இரு முனைகளின் சராசரி."
    },
    plan: {
      en: "For a particular vertex, add the two midpoints of sides meeting at it and subtract the remaining midpoint. Do this in each coordinate, then calculate the two areas.",
      ta: "ஒரு முனைக்குரிய இரு பக்கங்களின் நடுப்புள்ளிகளைக் கூட்டி, மற்ற பக்கத்தின் நடுப்புள்ளியைக் கழிக்கவும். இரு ஆயத்தொலைகளுக்கும் இதைச் செய்து பின்னர் பரப்புகளைக் கணக்கிடுக."
    },
    verify: {
      en: "Averaging the recovered endpoints returns all three given midpoints. The inner triangle formed by joining those midpoints has sides half as long, so its area is one fourth of 24.",
      ta: "பெறப்பட்ட முனைப்புள்ளிகளின் சராசரி தரப்பட்ட மூன்று நடுப்புள்ளிகளையும் மீண்டும் தருகிறது. நடுப்புள்ளிகளை இணைத்த முக்கோணத்தின் பக்கங்கள் பாதி நீளம். எனவே அதன் பரப்பு 24-இல் நான்கில் ஒரு பங்கு."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Recover each vertex from side midpoints", ta: "பக்க நடுப்புள்ளிகளிலிருந்து ஒவ்வொரு முனையையும் பெறுதல்" } },
      { indexes: [1, 2], marks: 2, title: { en: "Calculate the vertex coordinates", ta: "முனைப்புள்ளிகளின் ஆயத்தொலைகளைக் கணக்கிடுதல்" } },
      { indexes: [3, 4], marks: 2, title: { en: "Compare the two triangle areas", ta: "இரு முக்கோணப் பரப்புகளை ஒப்பிடுதல்" } }
    ]
  },
  'c10-5-ex5-1-q9': {
    understand: {
      en: "The concrete patio is the region inside the outer quadrilateral and outside the inner pool.",
      ta: "வெளி நாற்கரத்திற்குள், உட்புற நீச்சல் குளத்திற்கு வெளியே உள்ள பகுதியே தளமிட்ட உள்முற்றம்."
    },
    plan: {
      en: "Follow each closed boundary in the diagram and apply the coordinate area formula separately. Subtract the pool from the whole region.",
      ta: "படத்தில் ஒவ்வொரு மூடிய எல்லையையும் தனித்தனியாகப் பின்தொடர்ந்து ஆயத்தொலைப் பரப்புச் சூத்திரத்தைப் பயன்படுத்துக. முழுப் பரப்பிலிருந்து குளத்தின் பரப்பைக் கழிக்கவும்."
    },
    verify: {
      en: "Splitting the outer quadrilateral along AC gives triangle areas 88 and 124. The pool sides at E are perpendicular and each has squared length 90, giving pool area 90. The difference is 122.",
      ta: "வெளி நாற்கரத்தை AC வழியாகப் பிரித்தால் முக்கோணப் பரப்புகள் 88, 124. E-இல் குளத்தின் இரு பக்கங்கள் செங்குத்தானவை. ஒவ்வொன்றின் நீள வர்க்கம் 90 என்பதால் குளத்தின் பரப்பு 90. வேறுபாடு 122."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Identify the patio as an area difference", ta: "உள்முற்றத்தைப் பரப்புகளின் வேறுபாடாகக் குறித்தல்" } },
      { indexes: [1, 2], marks: 3, title: { en: "Calculate the outer and inner areas", ta: "வெளிப்புற, உட்புறப் பரப்புகளைக் கணக்கிடுதல்" } },
      { indexes: [3], marks: 1, title: { en: "Subtract the pool area", ta: "நீச்சல் குளத்தின் பரப்பைக் கழித்தல்" } }
    ]
  },
  'c10-5-ex5-1-q10': {
    understand: {
      en: "The glass is one triangular surface. Each bucket covers six square feet with one coat.",
      ta: "கண்ணாடி ஒரே முக்கோண வடிவப் பரப்பு. ஒரு வாளி வண்ணத்தால் ஆறு சதுர அடி பரப்புக்கு ஒரு முறை பூசலாம்."
    },
    plan: {
      en: "Calculate the area from the three vertices, then divide by the coverage of one bucket. Round up only if the division leaves a remainder.",
      ta: "மூன்று முனைப்புள்ளிகளிலிருந்து பரப்பைக் கணக்கிடுக. பின்னர் ஒரு வாளியால் பூச முடியும் பரப்பால் வகுக்கவும். மீதி இருந்தால் மட்டும் அடுத்த முழு எண்ணை எடுக்கவும்."
    },
    verify: {
      en: "AC is horizontal, with length 12 feet. B is ten feet above that line. Half their product is 60 square feet, exactly the coverage of ten buckets.",
      ta: "AC கிடைமட்டமானது, அதன் நீளம் 12 அடி. B அக்கோட்டிலிருந்து பத்து அடி மேலே உள்ளது. அவற்றின் பெருக்கற்பலனில் பாதி 60 சதுர அடி. அது பத்து வாளிகள் பூசும் பரப்பிற்குச் சரியாகச் சமம்."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Find the glass area", ta: "கண்ணாடியின் பரப்பைக் காணுதல்" } },
      { indexes: [2], marks: 1, title: { en: "Convert area to buckets for one coat", ta: "ஒரு முறை பூசுவதற்குத் தேவையான வாளிகளைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-1-q11-i': {
    understand: {
      en: "Only the portion labelled AGF is requested. Its top side AF lies on the horizontal line through vertical coordinate 3.",
      ta: "AGF எனக் குறிக்கப்பட்ட பகுதியே கேட்கப்பட்டுள்ளது. அதன் மேல்பக்கம் AF செங்குத்து ஆயத்தொலை 3 வழியே செல்லும் கிடைமட்டக் கோட்டில் உள்ளது."
    },
    plan: {
      en: "Read A, G and F from the grid in perimeter order, then substitute their coordinates into the triangle-area formula.",
      ta: "கட்டத்தில் A, G, F ஆகியவற்றைச் சுற்றெல்லை வரிசையில் அடையாளம் கண்டு, அவற்றின் ஆயத்தொலைகளை முக்கோணப் பரப்புச் சூத்திரத்தில் பிரதியிடுக."
    },
    verify: {
      en: "The horizontal base AF is 3 units long. G is 2.5 units below it. Half their product is 3.75 square units.",
      ta: "கிடைமட்ட அடிப்பக்கம் AF-இன் நீளம் 3 அலகுகள். G அதிலிருந்து 2.5 அலகுகள் கீழே உள்ளது. பெருக்கற்பலனில் பாதி 3.75 சதுர அலகுகள்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Read the three selected vertices", ta: "குறிக்கப்பட்ட மூன்று முனைப்புள்ளிகளைக் கண்டறிதல்" } },
      { indexes: [1, 2], marks: 1, title: { en: "Calculate the triangle area", ta: "முக்கோணப் பரப்பைக் கணக்கிடுதல்" } }
    ]
  },
  'c10-5-ex5-1-q11-ii': {
    understand: {
      en: "The requested triangle is FED. F and D are at the same vertical coordinate and E is below their joining line.",
      ta: "கேட்கப்பட்ட முக்கோணம் FED. F, D ஆகியவற்றின் செங்குத்து ஆயத்தொலை ஒன்றே. E அவற்றை இணைக்கும் கோட்டிற்குக் கீழே உள்ளது."
    },
    plan: {
      en: "Use only those three marked points in the coordinate area formula. The horizontal top side also gives a way to check the result.",
      ta: "குறிக்கப்பட்ட அந்த மூன்று புள்ளிகளை மட்டும் ஆயத்தொலைப் பரப்புச் சூத்திரத்தில் பயன்படுத்துக. கிடைமட்ட மேல்பக்கத்தைக் கொண்டும் விடையைச் சரிபார்க்கலாம்."
    },
    verify: {
      en: "The side FD spans 3 units and the vertical distance down to E is 2 units. The base-height area is 3 square units.",
      ta: "FD பக்கத்தின் நீளம் 3 அலகுகள். அங்கிருந்து E வரையிலான கீழ்நோக்கிய செங்குத்துத் தொலைவு 2 அலகுகள். அடிப்பக்கம், உயரம் மூலம் பெறும் பரப்பு 3 சதுர அலகுகள்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Read vertices F, E and D", ta: "F, E, D முனைப்புள்ளிகளைக் கண்டறிதல்" } },
      { indexes: [1, 2], marks: 1, title: { en: "Calculate the triangle area", ta: "முக்கோணப் பரப்பைக் கணக்கிடுதல்" } }
    ]
  },
  'c10-5-ex5-1-q11-iii': {
    understand: {
      en: "The lower quadrilateral follows B, C, E and G around the boundary. The triangles above it do not count toward its area.",
      ta: "கீழுள்ள நாற்கரத்தின் எல்லை B, C, E, G வழியே செல்கிறது. அதற்கு மேலுள்ள முக்கோணங்கள் அதன் பரப்பில் சேராது."
    },
    plan: {
      en: "Use the four indicated vertices in boundary order. Keep the decimal coordinates through the multiplication and round only the final area if needed.",
      ta: "குறிக்கப்பட்ட நான்கு முனைப்புள்ளிகளையும் எல்லை வரிசையில் எடுத்துக்கொள்க. பெருக்கல்களில் தசம ஆயத்தொலைகளை அப்படியே பயன்படுத்துக. தேவையெனில் இறுதிப் பரப்பை மட்டும் முழுமையாக்குக."
    },
    verify: {
      en: "Split the quadrilateral along BE. The double areas of the two triangles are 12.5 and 15.25. Their half-sum is exactly 13.875 square units.",
      ta: "BE வழியாக நாற்கரத்தைப் பிரிக்கவும். இரு முக்கோணங்களின் இருமடங்குப் பரப்புகள் 12.5, 15.25. அவற்றின் கூட்டுத்தொகையில் பாதி சரியாக 13.875 சதுர அலகுகள்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Read the four boundary vertices", ta: "எல்லையிலுள்ள நான்கு முனைப்புள்ளிகளைக் கண்டறிதல்" } },
      { indexes: [1, 2], marks: 1, title: { en: "Calculate the quadrilateral area", ta: "நாற்கரத்தின் பரப்பைக் கணக்கிடுதல்" } }
    ]
  },
  'c10-5-ex5-2-q1-i': {
    understand: {
      en: "An inclination of 90 degrees puts the line perpendicular to the horizontal axis.",
      ta: "90 பாகைச் சாய்வுக்கோணம் கொண்ட கோடு கிடைமட்ட அச்சுக்குச் செங்குத்தானது."
    },
    plan: {
      en: "Use tangent of the inclination. At 90 degrees sine is one and cosine is zero, so the tangent is undefined.",
      ta: "சாய்வுக்கோணத்தின் டேஞ்சன்டைப் பயன்படுத்துக. 90 பாகையில் சைன் ஒன்று, கொசைன் பூச்சியம். எனவே டேஞ்சன்ட் வரையறுக்கப்படவில்லை."
    },
    verify: {
      en: "Two distinct points on a vertical line have equal horizontal coordinates, so the denominator in rise over run is zero.",
      ta: "செங்குத்துக் கோட்டின் இரு வெவ்வேறு புள்ளிகளின் கிடைமட்ட ஆயத்தொலைகள் சமம். எனவே செங்குத்து மாற்றத்தைக் கிடைமட்ட மாற்றத்தால் வகுக்கும் விகிதத்தின் பகுதி பூச்சியம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the slope of the vertical line", ta: "செங்குத்துக் கோட்டின் சாய்வைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-2-q1-ii': {
    understand: {
      en: "An inclination of zero degrees means the line runs in the horizontal direction.",
      ta: "பூச்சிய பாகைச் சாய்வுக்கோணம் எனில் கோடு கிடைமட்டத் திசையில் அமையும்."
    },
    plan: {
      en: "Take the tangent of the given inclination. Sine is zero and cosine is one.",
      ta: "கொடுக்கப்பட்ட சாய்வுக்கோணத்தின் டேஞ்சன்டைக் காண்க. சைன் பூச்சியம், கொசைன் ஒன்று."
    },
    verify: {
      en: "Moving between distinct points on this line changes the horizontal coordinate only. The rise is zero, giving zero slope.",
      ta: "இக்கோட்டின் வெவ்வேறு புள்ளிகளுக்கு இடையே நகரும்போது கிடைமட்ட ஆயத்தொலை மட்டுமே மாறும். செங்குத்து மாற்றம் பூச்சியம். எனவே சாய்வு பூச்சியம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the slope of the horizontal line", ta: "கிடைமட்டக் கோட்டின் சாய்வைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-2-q2-i': {
    understand: {
      en: "A slope of zero means the vertical coordinate does not change along the line.",
      ta: "சாய்வு பூச்சியம் எனில் கோட்டில் செல்லும் போது செங்குத்து ஆயத்தொலை மாறாது."
    },
    plan: {
      en: "Find the inclination whose tangent is zero. In the chapter’s interval from zero up to, but excluding, 180 degrees, that angle is zero degrees.",
      ta: "டேஞ்சன்ட் பூச்சியமாக உள்ள சாய்வுக்கோணத்தைக் காண்க. பாடநூலின் வரையறைப்படி 0 பாகை முதல் 180 பாகைக்கு உட்பட்ட கோணங்களில் அந்த மதிப்பு 0 பாகை."
    },
    verify: {
      en: "A horizontal line runs parallel to the horizontal axis. Its inclination measured from the positive horizontal direction is zero.",
      ta: "கிடைமட்டக் கோடு கிடைமட்ட அச்சுக்கு இணையாக அமைகிறது. அதன் மிகைத் திசையிலிருந்து அளக்கப்படும் சாய்வுக்கோணம் பூச்சியம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Identify the inclination for zero slope", ta: "பூச்சியச் சாய்வுக்கான சாய்வுக்கோணத்தைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-2-q2-ii': {
    understand: {
      en: "Slope one means one unit of rise per unit of horizontal movement to the right.",
      ta: "சாய்வு ஒன்று எனில் வலப்புறம் கிடைமட்டமாக ஓர் அலகு நகரும்போது மேல்நோக்கி ஓர் அலகு நகரும்."
    },
    plan: {
      en: "Use the acute angle from an isosceles right triangle whose two shorter sides are equal.",
      ta: "இருசமபக்கச் செங்கோண முக்கோணத்தில் சம நீளமுள்ள இரு பக்கங்களுக்குரிய குறுங்கோணத்தைப் பயன்படுத்துக."
    },
    verify: {
      en: "The two acute angles are equal and sum to 90 degrees. Each is therefore 45 degrees.",
      ta: "இரு குறுங்கோணங்களும் சமம்; அவற்றின் கூட்டுத்தொகை 90 பாகை. எனவே ஒவ்வொன்றும் 45 பாகை."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Identify the angle whose tangent is one", ta: "டேஞ்சன்ட் ஒன்று ஆகும் கோணத்தைக் காணுதல்" } }
    ]
  },
  'c10-5-ex5-2-q3-i': {
    understand: {
      en: "The origin is the starting point and both coordinates of the other point are positive.",
      ta: "ஆதிப்புள்ளியைத் தொடக்கமாக எடுத்துக்கொள்க. மற்ற புள்ளியின் இரு ஆயத்தொலைகளும் மிகை எண்கள்."
    },
    plan: {
      en: "Divide its vertical coordinate by its horizontal coordinate, since both coordinates at the origin are zero.",
      ta: "ஆதிப்புள்ளியின் இரு ஆயத்தொலைகளும் பூச்சியம் என்பதால் மற்ற புள்ளியின் செங்குத்து ஆயத்தொலையைக் கிடைமட்ட ஆயத்தொலையால் வகுக்கவும்."
    },
    verify: {
      en: "Multiplying the reciprocal of the square root of five by a run of five gives a rise of the square root of five.",
      ta: "5-இன் வர்க்கமூலத்தின் தலைகீழியை 5 என்ற கிடைமட்ட மாற்றத்தால் பெருக்கினால் 5-இன் வர்க்கமூலம் என்ற செங்குத்து மாற்றம் கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Use vertical change over horizontal change", ta: "செங்குத்து மாற்றம், கிடைமட்ட மாற்றத்தின் விகிதத்தைப் பயன்படுத்துதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q3-ii': {
    understand: {
      en: "The coordinates of the two points have opposite signs in both positions. Their midpoint is the origin.",
      ta: "இரு புள்ளிகளின் ஒவ்வொரு ஆயத்தொலையும் எதிரெதிர் குறிகளுடன் உள்ளது. அவற்றின் நடுப்புள்ளி ஆதிப்புள்ளி."
    },
    plan: {
      en: "Subtraction doubles each signed coordinate. Cancel the common factor of two and keep the restriction that the horizontal difference must be nonzero.",
      ta: "கழிக்கும்போது குறியுடன் கூடிய ஒவ்வொரு ஆயத்தொலையும் இருமடங்காகிறது. பொதுக்காரணி இரண்டை நீக்குக. கிடைமட்ட வேறுபாடு பூச்சியமல்ல என்ற நிபந்தனையைக் கவனிக்கவும்."
    },
    verify: {
      en: "The slope from the origin to the first point is negative cosine divided by sine. When sine is zero, the pair instead forms a vertical line and the slope is undefined.",
      ta: "ஆதிப்புள்ளியிலிருந்து முதற்புள்ளிக்கான சாய்வு குறைக் கொசைனைச் சைனால் வகுத்த மதிப்பு. சைன் பூச்சியம் எனில் இரு புள்ளிகளும் செங்குத்துக் கோட்டை அமைக்கின்றன. அப்போது சாய்வு வரையறுக்கப்படவில்லை."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Subtract the two coordinates in the same order", ta: "இரு ஆயத்தொலைகளையும் ஒரே வரிசையில் கழித்தல்" } },
      { indexes: [2], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q4': {
    understand: {
      en: "Point P is specified indirectly as a midpoint. We need the direction perpendicular to the segment AP.",
      ta: "P புள்ளி ஒரு நடுப்புள்ளியாகத் தரப்பட்டுள்ளது. AP கோட்டுத்துண்டிற்குச் செங்குத்தான திசையின் சாய்வைக் காண வேண்டும்."
    },
    plan: {
      en: "Average the corresponding endpoint coordinates to find P. Use A and P for a slope, then take its negative reciprocal.",
      ta: "ஒத்த ஆயத்தொலைகளின் சராசரியைக் கொண்டு P-ஐக் காண்க. A, P புள்ளிகளைக் கொண்டு சாய்வைக் கணக்கிட்டு அதன் குறியெதிர்த் தலைகீழியை எடுக்கவும்."
    },
    verify: {
      en: "The directed changes from A to P are −6 and 2. A perpendicular direction can have changes 1 and 3, whose dot product with the first direction is zero.",
      ta: "A-இலிருந்து P-க்கான மாற்றங்கள் −6, 2. செங்குத்துத் திசைக்கு 1, 3 என்ற மாற்றங்களை எடுக்கலாம். அவற்றின் ஒத்த மாற்றங்களைப் பெருக்கிக் கூட்டினால் பூச்சியம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the midpoint and the perpendicular slope", ta: "நடுப்புள்ளியையும் செங்குத்துக் கோட்டின் சாய்வையும் காணுதல்" } },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-5-ex5-2-q5': {
    understand: {
      en: "The middle point must lie on the same straight line as the first and last points.",
      ta: "நடுவில் தரப்பட்ட புள்ளி முதல், கடைசிப் புள்ளிகள் வழியே செல்லும் அதே நேர்க்கோட்டில் அமைய வேண்டும்."
    },
    plan: {
      en: "Calculate the slopes from the first point to the second and from the second to the third. Equal slopes for distinct points joined at the second point give one line.",
      ta: "முதற்புள்ளியிலிருந்து இரண்டாம் புள்ளிக்கும், அங்கிருந்து மூன்றாம் புள்ளிக்கும் உள்ள சாய்வுகளைக் காண்க. பொதுப் புள்ளியைக் கொண்ட இவ்விரு கோட்டுத்துண்டுகளின் சாய்வுகள் சமமெனில் அவை ஒரே கோட்டில் அமையும்."
    },
    verify: {
      en: "The first displacement is (10, 6) and the second is (5, 3). The first is twice the second, confirming identical directions.",
      ta: "முதல் இடப்பெயர்ச்சி (10, 6), இரண்டாவது (5, 3). முதலாவது இரண்டாவதன் இருமடங்கு. எனவே திசைகள் ஒன்றே."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Compare the two consecutive slopes", ta: "அடுத்தடுத்த இரு சாய்வுகளை ஒப்பிடுதல்" } },
      { indexes: [1, 2], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q6': {
    understand: {
      en: "Two points are fully known. The third has vertical coordinate 3 and unknown horizontal coordinate a.",
      ta: "இரு புள்ளிகள் முழுமையாகத் தரப்பட்டுள்ளன. மூன்றாம் புள்ளியின் செங்குத்து ஆயத்தொலை 3; கிடைமட்ட ஆயத்தொலை a தெரியாது."
    },
    plan: {
      en: "Find the slope between the known points. The segment from either of those points to the unknown point must have the same slope.",
      ta: "தெரிந்த இரு புள்ளிகளுக்கிடையிலான சாய்வைக் காண்க. அவற்றில் ஒன்றிலிருந்து தெரியாத புள்ளிக்குச் செல்லும் கோட்டுத்துண்டுக்கும் அதே சாய்வு இருக்க வேண்டும்."
    },
    verify: {
      en: "For a equal to 7, subtracting the horizontal coordinate from the vertical coordinate gives −4 at all three points. They lie on one line.",
      ta: "a-இன் மதிப்பு 7 எனில் மூன்று புள்ளிகளிலும் செங்குத்து ஆயத்தொலையிலிருந்து கிடைமட்ட ஆயத்தொலையைக் கழித்தால் −4. ஆகவே அவை ஒரே கோட்டில் அமையும்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Use a fixed line to find the unknown coordinate", ta: "நிலையான கோட்டிலிருந்து தெரியாத ஆயத்தொலையைக் காணுதல்" } },
      { indexes: [2], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q7': {
    understand: {
      en: "The horizontal change from the first point to the second is 11. The vertical change depends on a.",
      ta: "முதற்புள்ளியிலிருந்து இரண்டாம் புள்ளிக்குக் கிடைமட்ட மாற்றம் 11. செங்குத்து மாற்றம் a-ஐப் பொறுத்தது."
    },
    plan: {
      en: "Set rise divided by run equal to negative one half. Multiply both sides by the nonzero denominators and solve for a.",
      ta: "செங்குத்து மாற்றத்தைக் கிடைமட்ட மாற்றத்தால் வகுத்த மதிப்பைக் குறை அரைக்குச் சமப்படுத்துக. இரு பக்கங்களையும் பூச்சியமற்ற பகுதிகளால் பெருக்கி a-ஐக் காண்க."
    },
    verify: {
      en: "At a equal to 8.5, moving 11 units right produces a decrease of 5.5 units. The slope is negative one half.",
      ta: "a-இன் மதிப்பு 8.5 எனில் வலப்புறம் 11 அலகுகள் நகரும்போது உயரம் 5.5 அலகுகள் குறையும். சாய்வு குறை அரை."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0], marks: 1, title: { en: "Use the given negative slope", ta: "கொடுக்கப்பட்ட குறைச் சாய்வைப் பயன்படுத்துதல்" } },
      { indexes: [1, 2], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q8': {
    understand: {
      en: "The first line is fixed and has a finite, nonzero slope. The second line has a fixed vertical change of 12 and unknown horizontal change.",
      ta: "முதல் கோட்டின் வரையறுக்கப்பட்ட சாய்வு பூச்சியமல்ல. இரண்டாம் கோட்டில் செங்குத்து மாற்றம் 12. கிடைமட்ட மாற்றம் தெரியாது."
    },
    plan: {
      en: "Find the two slopes using their endpoint differences. Their product must be −1, so derive and solve an equation for the unknown horizontal coordinate.",
      ta: "முனைப்புள்ளிகளின் ஆயத்தொலை வேறுபாடுகளைக் கொண்டு இரு சாய்வுகளையும் கணக்கிடுக. அவற்றின் பெருக்கற்பலன் −1 என அமைத்துத் தெரியாத கிடைமட்ட ஆயத்தொலையைக் காண்க."
    },
    verify: {
      en: "With x equal to 4 the two direction changes are (6, 2) and (−4, 12). Their dot product is −24 plus 24, which is zero.",
      ta: "x-இன் மதிப்பு 4 எனில் இரு திசை மாற்றங்கள் (6, 2), (−4, 12). ஒத்த உறுப்புகளின் பெருக்கல்களைக் கூட்டினால் −24 உடன் 24 சேர்ந்து பூச்சியமாகிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Apply the perpendicular slope condition", ta: "செங்குத்துக் கோடுகளின் சாய்வு நிபந்தனையைப் பயன்படுத்துதல்" } },
      { indexes: [2], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q9-i': {
    understand: {
      en: "The task is to locate a pair of triangle sides meeting at a right angle.",
      ta: "முக்கோணத்தின் இரு பக்கங்கள் செங்கோணத்தில் சந்திக்கும் முனையைக் கண்டறிய வேண்டும்."
    },
    plan: {
      en: "Compare the slopes of AB and AC, which both start at A. Their product of −1 proves perpendicularity.",
      ta: "A-இல் தொடங்கும் AB, AC பக்கங்களின் சாய்வுகளை ஒப்பிடுக. அவற்றின் பெருக்கற்பலன் −1 எனில் அவை செங்குத்தானவை."
    },
    verify: {
      en: "The squared lengths of AB and AC are 2 and 18. Their sum 20 is the squared length of BC, verifying the right angle at A.",
      ta: "AB, AC நீளங்களின் வர்க்கங்கள் 2, 18. அவற்றின் கூட்டுத்தொகை 20 என்பது BC நீளத்தின் வர்க்கம். எனவே A-இல் செங்கோணம் உறுதியாகிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Find the right angle at A", ta: "A-இல் செங்கோணம் இருப்பதைக் காட்டுதல்" } },
      { indexes: [2], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q9-ii': {
    understand: {
      en: "Sides MN and LN meet at N. Their directions can be compared without first finding their lengths.",
      ta: "MN, LN பக்கங்கள் N-இல் சந்திக்கின்றன. பக்க நீளங்களைக் கணக்கிடாமலேயே அவற்றின் திசைகளை ஒப்பிடலாம்."
    },
    plan: {
      en: "Use the coordinate differences for both sides. Negative reciprocal slopes put the right angle at their common vertex.",
      ta: "இரு பக்கங்களுக்கும் ஆயத்தொலை வேறுபாடுகளைப் பயன்படுத்துக. சாய்வுகள் குறியெதிர்த் தலைகீழிகள் எனில் பொதுவான முனையில் செங்கோணம் அமையும்."
    },
    verify: {
      en: "The squared lengths of MN and LN are 40 and 90. Their sum 130 is the squared length of LM, confirming the right angle at N.",
      ta: "MN, LN நீளங்களின் வர்க்கங்கள் 40, 90. கூட்டுத்தொகை 130 என்பது LM நீளத்தின் வர்க்கம். எனவே N-இல் செங்கோணம் உறுதியாகிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Find the right angle at N", ta: "N-இல் செங்கோணம் இருப்பதைக் காட்டுதல்" } },
      { indexes: [2], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q10': {
    understand: {
      en: "The named quadrilateral has two distinct pairs of opposite sides. Both pairs must be parallel.",
      ta: "கொடுக்கப்பட்ட நாற்கரத்தில் இரு வெவ்வேறு எதிர்ப்பக்கச் சோடிகள் உள்ளன. இரு சோடிகளும் இணையாக இருக்க வேண்டும்."
    },
    plan: {
      en: "Compare AB with CD and BC with DA. Each pair of equal slopes gives one pair of parallel opposite sides.",
      ta: "AB-ஐ CD-உடனும் BC-ஐ DA-உடனும் ஒப்பிடுக. சமச் சாய்வுகளைக் கொண்ட ஒவ்வொரு சோடியும் இணையான எதிர்ப்பக்கங்களைத் தருகிறது."
    },
    verify: {
      en: "The diagonals AC and BD both have midpoint (2.5, 0.5). This independent midpoint test also confirms a parallelogram.",
      ta: "AC, BD மூலைவிட்டங்கள் இரண்டிற்கும் நடுப்புள்ளி (2.5, 0.5). இந்தத் தனியான நடுப்புள்ளிச் சோதனையும் அது இணைகரம் என்பதை உறுதிசெய்கிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Show both pairs of opposite sides are parallel", ta: "இரு எதிர்ப்பக்கச் சோடிகளும் இணை எனக் காட்டுதல்" } },
      { indexes: [2], marks: 2 }
    ]
  },
  'c10-5-ex5-2-q11': {
    understand: {
      en: "The three known vertices specify two endpoints of AC and one endpoint of BD.",
      ta: "தெரிந்த மூன்று முனைப்புள்ளிகள் AC-இன் இரு முனைகளையும் BD-இன் ஒரு முனையையும் தருகின்றன."
    },
    plan: {
      en: "The diagonals of a parallelogram bisect one another. Set their two midpoint coordinates equal and solve one equation for each missing coordinate.",
      ta: "இணைகரத்தின் மூலைவிட்டங்கள் ஒன்றையொன்று இருசமமாக வெட்டும். இரு நடுப்புள்ளிகளின் ஒத்த ஆயத்தொலைகளைச் சமப்படுத்தி ஒவ்வொரு தெரியாத ஆயத்தொலைக்கும் தீர்வு காண்க."
    },
    verify: {
      en: "With D at (5, 2), AD and BC are both rightward horizontal displacements of 3. AB and DC both have displacement (−4, −5).",
      ta: "D என்பது (5, 2) எனில் AD, BC இரண்டும் வலப்புறம் 3 அலகுகள் நகர்கின்றன. AB, DC இரண்டிற்கும் இடப்பெயர்ச்சி (−4, −5)."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Equate the diagonal midpoints and solve", ta: "மூலைவிட்ட நடுப்புள்ளிகளைச் சமப்படுத்தித் தீர்த்தல்" } },
      { indexes: [2], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q12': {
    understand: {
      en: "AB and CD are horizontal. The printed vertex order also needs checking: a trapezium has a simple boundary with no crossing sides.",
      ta: "AB, CD கிடைமட்டமானவை. அச்சிட்ட முனை வரிசையையும் சோதிக்க வேண்டும். சரிவகத்தின் பக்கங்கள் ஒன்றையொன்று குறுக்கிடாமல் எளிய எல்லையை அமைக்க வேண்டும்."
    },
    plan: {
      en: "Compare horizontal sides first. Solve for the intersection of BC and DA in the printed order. Then check the nonparallel legs in the simple order ABDC.",
      ta: "முதலில் கிடைமட்டப் பக்கங்களை ஒப்பிடுக. அச்சிட்ட வரிசையில் BC, DA-வின் வெட்டுப்புள்ளியைக் காண்க. பிறகு குறுக்கிடாத ABDC வரிசையில் மற்ற இரு பக்கங்களும் இணையற்றவை எனச் சோதிக்கவும்."
    },
    verify: {
      en: "The intersection has horizontal coordinate 6, strictly inside both printed crossing segments. Connecting the right-hand top and right-hand bottom points in ABDC avoids the crossing.",
      ta: "வெட்டுப்புள்ளியின் கிடைமட்ட ஆயத்தொலை 6. அது குறுக்கிடும் இரு கோட்டுத்துண்டுகளின் உள்ளேயும் உள்ளது. ABDC வரிசையில் வலப்புற மேல், கீழ்ப் புள்ளிகளை இணைத்தால் குறுக்கீடு நீங்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Check the printed order and the corrected boundary", ta: "அச்சிட்ட வரிசையையும் திருத்தப்பட்ட எல்லையையும் சோதித்தல்" } },
      { indexes: [1], marks: 1 },
      { indexes: [2], marks: 1 }
    ]
  },
  'c10-5-ex5-2-q13': {
    understand: {
      en: "The new quadrilateral is formed by joining the midpoints of four consecutive sides of the original quadrilateral.",
      ta: "மூல நாற்கரத்தின் அடுத்தடுத்த நான்கு பக்கங்களின் நடுப்புள்ளிகளை இணைத்துப் புதிய நாற்கரம் அமைக்கப்படுகிறது."
    },
    plan: {
      en: "Average the endpoint coordinates for each side. Then compare the slopes of opposite sides of the new quadrilateral.",
      ta: "ஒவ்வொரு பக்கத்திற்கும் முனைப்புள்ளி ஆயத்தொலைகளின் சராசரியைக் காண்க. பிறகு புதிய நாற்கரத்தின் எதிர்ப்பக்கங்களின் சாய்வுகளை ஒப்பிடுக."
    },
    verify: {
      en: "By the triangle midpoint theorem, PQ and SR are each parallel to AC, and QR and PS are each parallel to BD. This gives the same two pairs of parallel sides.",
      ta: "முக்கோண நடுப்புள்ளித் தேற்றத்தின்படி PQ, SR இரண்டும் AC-க்கு இணை. QR, PS இரண்டும் BD-க்கு இணை. எனவே அதே இரு இணை எதிர்ப்பக்கச் சோடிகள் கிடைக்கின்றன."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Find the midpoints and compare opposite directions", ta: "நடுப்புள்ளிகளைக் கண்டறிந்து எதிர்ப்பக்கத் திசைகளை ஒப்பிடுதல்" } },
      { indexes: [2], marks: 2 }
    ]
  },
  'c10-5-ex5-5-q1': {
    understand: {
      en: "Two vertices lie on the horizontal axis and the third is five units below it.",
      ta: "இரு முனைப்புள்ளிகள் கிடைமட்ட அச்சில் உள்ளன. மூன்றாவது முனைப்புள்ளி அச்சிற்கு ஐந்து அலகுகள் கீழே உள்ளது."
    },
    plan: {
      en: "Join the two points on the axis to form a base. Use their horizontal separation and the third point's perpendicular distance.",
      ta: "அச்சிலுள்ள இரு புள்ளிகளையும் இணைத்து அடிப்பக்கத்தை அமைக்கவும். அவற்றின் கிடைமட்டத் தொலைவையும் மூன்றாம் புள்ளியின் செங்குத்துத் தொலைவையும் பயன்படுத்துக."
    },
    verify: {
      en: "A rectangle of width 10 and height 5 has area 50. The triangle with the same base and height occupies half that area.",
      ta: "அகலம் 10, உயரம் 5 கொண்ட செவ்வகத்தின் பரப்பு 50. அதே அடிப்பக்கமும் உயரமும் கொண்ட முக்கோணத்தின் பரப்பு அதில் பாதி."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find the triangle's area", ta: "முக்கோணத்தின் பரப்பைக் காணுதல்" } }]
  },
  'c10-5-ex5-5-q2': {
    understand: {
      en: "The vertical axis represents the wall. The shortest distance from a point to it is the magnitude of the point's horizontal coordinate.",
      ta: "செங்குத்து அச்சு சுவரைக் குறிக்கிறது. ஒரு புள்ளியிலிருந்து சுவருக்கு மிகக்குறைந்த தொலைவு அப்புள்ளியின் கிடைமட்ட ஆயத்தொலையின் தனிமதிப்பு."
    },
    plan: {
      en: "Moving along one side of the wall at a constant distance keeps the horizontal coordinate fixed. Compare the proposed lines to find the one ten units away.",
      ta: "சுவரின் ஒரு பக்கத்தில் மாறாத தொலைவில் செல்லும்போது கிடைமட்ட ஆயத்தொலை மாறாது. சுவரிலிருந்து பத்து அலகுகள் தொலைவிலுள்ள நேர்க்கோட்டை விருப்பங்களிலிருந்து தேர்ந்தெடுக்கவும்."
    },
    verify: {
      en: "On the first option every point is 10 units from the wall. There is another possible path at horizontal coordinate −10 on the other side of the wall; it is absent from the choices.",
      ta: "முதல் விருப்பத்திலுள்ள எல்லாப் புள்ளிகளும் சுவரிலிருந்து 10 அலகுகள் தொலைவில் உள்ளன. சுவரின் மறுபுறத்தில் கிடைமட்ட ஆயத்தொலை −10 உடைய மற்றொரு பாதையும் சாத்தியம். அது விருப்பங்களில் இல்லை."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Identify the path at a fixed distance from the wall", ta: "சுவரிலிருந்து மாறாத தொலைவில் உள்ள பாதையைக் காணுதல்" } }]
  },
  'c10-5-ex5-5-q3': {
    understand: {
      en: "The number 11 fixes the horizontal coordinate. The vertical coordinate is unrestricted.",
      ta: "11 என்ற எண் கிடைமட்ட ஆயத்தொலையை நிலைநிறுத்துகிறது. செங்குத்து ஆயத்தொலை எந்த மதிப்பாகவும் இருக்கலாம்."
    },
    plan: {
      en: "Choose two points with horizontal coordinate 11 and different vertical coordinates. The segment joining them is vertical.",
      ta: "கிடைமட்ட ஆயத்தொலை 11 ஆகவும் செங்குத்து ஆயத்தொலைகள் வெவ்வேறாகவும் உள்ள இரு புள்ளிகளைத் தேர்ந்தெடுக்கவும். அவற்றை இணைக்கும் கோட்டுத்துண்டு செங்குத்தானது."
    },
    verify: {
      en: "The points (11, 0) and (11, 2) lie on the line. They align vertically as points on the vertical axis do.",
      ta: "(11, 0), (11, 2) ஆகிய புள்ளிகள் இக்கோட்டில் உள்ளன. செங்குத்து அச்சிலுள்ள புள்ளிகளைப் போல அவையும் செங்குத்தாக அமைந்துள்ளன."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Read the equation as a fixed horizontal coordinate", ta: "சமன்பாட்டை மாறாத கிடைமட்ட ஆயத்தொலையாகக் கருதுதல்" } }]
  },
  'c10-5-ex5-5-q4': {
    understand: {
      en: "All three points lie on a single line. The two known points fix its direction.",
      ta: "மூன்று புள்ளிகளும் ஒரே நேர்க்கோட்டில் உள்ளன. தெரிந்த இரு புள்ளிகள் அதன் திசையை நிர்ணயிக்கின்றன."
    },
    plan: {
      en: "Find the slope from the two fully specified points. The segment to the unknown point must have the same slope.",
      ta: "முழுமையாகத் தரப்பட்ட இரு புள்ளிகளிலிருந்து சாய்வைக் காண்க. தெரியாத புள்ளிக்குச் செல்லும் கோட்டுத்துண்டுக்கும் அதே சாய்வு இருக்க வேண்டும்."
    },
    verify: {
      en: "For p equal to 9, every point has coordinate sum 12. This is the equation of one straight line.",
      ta: "p-இன் மதிப்பு 9 எனில் ஒவ்வொரு புள்ளியின் ஆயத்தொலைகளின் கூட்டுத்தொகையும் 12. இது ஒரே நேர்க்கோட்டின் சமன்பாடு."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Match the slopes of two segments", ta: "இரு கோட்டுத்துண்டுகளின் சாய்வுகளைச் சமப்படுத்துதல்" } }]
  },
  'c10-5-ex5-5-q5': {
    understand: {
      en: "The intersection is a coordinate pair that satisfies both equations.",
      ta: "வெட்டுப்புள்ளி என்பது இரு சமன்பாடுகளையும் நிறைவு செய்யும் ஓர் ஆயத்தொலைச் சோடி."
    },
    plan: {
      en: "The vertical-coordinate terms have opposite coefficients. Add the equations to eliminate them, solve for the horizontal coordinate and substitute back.",
      ta: "செங்குத்து ஆயத்தொலை உறுப்புகளின் கெழுக்கள் எதிரெதிர் குறிகளுடன் உள்ளன. சமன்பாடுகளைக் கூட்டி அவற்றை நீக்கிக் கிடைமட்ட ஆயத்தொலையைக் காண்க. அதை மீண்டும் பிரதியிடுக."
    },
    verify: {
      en: "At (3, 5) the first left side is 9 minus 5, and the second is 3 plus 5. These give 4 and 8 as required.",
      ta: "(3, 5) இல் முதல் இடப்பக்கம் 9-இலிருந்து 5-ஐக் கழித்த மதிப்பு. இரண்டாம் இடப்பக்கம் 3, 5 ஆகியவற்றின் கூட்டுத்தொகை. அவை முறையே தேவையான 4, 8 தருகின்றன."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Eliminate the vertical coordinate and substitute", ta: "செங்குத்து ஆயத்தொலையை நீக்கிப் பிரதியிடுதல்" } }]
  },
  'c10-5-ex5-5-q6': {
    understand: {
      en: "The two points have horizontal coordinates 12 and 4, and the slope is positive.",
      ta: "இரு புள்ளிகளின் கிடைமட்ட ஆயத்தொலைகள் 12, 4. சாய்வு நேர்மறையானது."
    },
    plan: {
      en: "Use the same point order for the numerator and denominator. From the first point to the second, the run is −8, so the rise must be negative as well.",
      ta: "தொகுதியிலும் பகுதியிலும் புள்ளிகளை ஒரே வரிசையில் எழுதுக. முதற்புள்ளியிலிருந்து இரண்டாம் புள்ளிக்கு கிடைமட்ட மாற்றம் −8. எனவே செங்குத்து மாற்றமும் குறையாக இருக்க வேண்டும்."
    },
    verify: {
      en: "The proposed vertical coordinate 2 gives a rise of −1 over a run of −8, which gives the stated positive slope.",
      ta: "கிடைத்த செங்குத்து ஆயத்தொலை 2 எனில் செங்குத்து மாற்றம் −1, கிடைமட்ட மாற்றம் −8. அவற்றின் விகிதம் கொடுக்கப்பட்ட மிகைச் சாய்வைத் தருகிறது."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Use rise over run to find the missing vertical coordinate", ta: "செங்குத்து, கிடைமட்ட மாற்றங்களின் விகிதத்தால் தெரியாத ஆயத்தொலையைக் காணுதல்" } }]
  },
  'c10-5-ex5-5-q7': {
    understand: {
      en: "The line through the two points moves eight units left and eight units up. We need the slope of a perpendicular line.",
      ta: "இரு புள்ளிகள் வழியே செல்லும் கோடு எட்டு அலகுகள் இடப்புறமும் எட்டு அலகுகள் மேலுமாக நகர்கிறது. அதற்குச் செங்குத்தான கோட்டின் சாய்வு தேவை."
    },
    plan: {
      en: "Compute the first slope as rise divided by run. The product of the two finite, nonzero perpendicular slopes is −1.",
      ta: "செங்குத்து மாற்றத்தைக் கிடைமட்ட மாற்றத்தால் வகுத்து முதல் சாய்வைக் காண்க. செங்குத்தான இரு கோடுகளின் வரையறுக்கப்பட்ட பூச்சியமற்ற சாய்வுகளின் பெருக்கற்பலன் −1."
    },
    verify: {
      en: "Rotating the displacement (−8, 8) by a right angle gives a direction with equal horizontal and vertical displacement. Its slope is 1.",
      ta: "(−8, 8) என்ற இடப்பெயர்ச்சியை ஒரு செங்கோண அளவு சுழற்றினால் கிடைமட்ட, செங்குத்து மாற்றங்கள் சமமாக உள்ள திசை கிடைக்கும். அதன் சாய்வு 1."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find the negative reciprocal of the given slope", ta: "கொடுக்கப்பட்ட சாய்வின் குறியெதிர்த் தலைகீழியைக் காணுதல்" } }]
  },
  'c10-5-ex5-5-q8': {
    understand: {
      en: "A perpendicular bisector passes through the midpoint of the segment and meets it at a right angle. Only its slope is requested.",
      ta: "செங்குத்து இருசமவெட்டி கோட்டுத்துண்டின் நடுப்புள்ளி வழியாகச் சென்று அதைச் செங்கோணத்தில் சந்திக்கும். அதன் சாய்வு மட்டும் கேட்கப்படுகிறது."
    },
    plan: {
      en: "Take the reciprocal of the given nonzero slope and reverse its sign. Moving a perpendicular line through the midpoint does not change that slope.",
      ta: "கொடுக்கப்பட்ட பூச்சியமற்ற சாய்வின் தலைகீழியை எடுத்து குறியை மாற்றுக. செங்குத்துக் கோட்டை நடுப்புள்ளி வழியாக நகர்த்தினாலும் சாய்வு மாறாது."
    },
    verify: {
      en: "The slope of PQ is positive, so its perpendicular slope is negative. The product of the proposed slope and the given slope is −1.",
      ta: "PQ-இன் சாய்வு நேர்மறையானது. எனவே அதன் செங்குத்துக் கோட்டின் சாய்வு எதிர்மறையானது. கிடைத்த சாய்வையும் கொடுக்கப்பட்ட சாய்வையும் பெருக்கினால் −1."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find the perpendicular bisector's slope", ta: "செங்குத்து இருசமவெட்டியின் சாய்வைக் காணுதல்" } }]
  },
  'c10-5-ex5-5-q9': {
    understand: {
      en: "A lies on the vertical axis and B lies on the horizontal axis. Their respective coordinates are (0, 8) and (5, 0).",
      ta: "A செங்குத்து அச்சிலும் B கிடைமட்ட அச்சிலும் உள்ளன. அவற்றின் ஆயத்தொலைகள் முறையே (0, 8), (5, 0)."
    },
    plan: {
      en: "Use the two nonzero intercepts in the intercept form of a line. Clear the denominators by multiplying by 40.",
      ta: "பூச்சியமற்ற இரு வெட்டுத்துண்டுகளையும் நேர்க்கோட்டின் வெட்டுத்துண்டு வடிவில் பயன்படுத்துக. 40-ஆல் பெருக்கிப் பகுதிகளை நீக்குக."
    },
    verify: {
      en: "At A the vertical term contributes 40 and at B the horizontal term contributes 40. The first option contains both points.",
      ta: "A-இல் செங்குத்து உறுப்பு 40 தருகிறது. B-இல் கிடைமட்ட உறுப்பு 40 தருகிறது. முதல் விருப்பத்தில் இரு புள்ளிகளும் இடம்பெறுகின்றன."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Write the equation from its axis intercepts", ta: "அச்சு வெட்டுத்துண்டுகளிலிருந்து சமன்பாட்டை எழுதுதல்" } }]
  },
  'c10-5-ex5-5-q10': {
    understand: {
      en: "The new line must meet one direction condition and one point condition. It is perpendicular to the given line and contains the origin.",
      ta: "புதிய கோடு ஒரு திசை நிபந்தனையையும் ஒரு புள்ளி நிபந்தனையையும் நிறைவு செய்ய வேண்டும். அது தரப்பட்ட கோட்டிற்குச் செங்குத்தானது, ஆதிப்புள்ளி வழியாகச் செல்கிறது."
    },
    plan: {
      en: "Rewrite the given line to identify its slope. Use the negative reciprocal for the new slope and a zero vertical intercept.",
      ta: "கொடுக்கப்பட்ட கோட்டை மாற்றி எழுதி அதன் சாய்வைக் காண்க. புதிய சாய்வுக்குக் குறியெதிர்த் தலைகீழியையும் செங்குத்து வெட்டுத்துண்டுக்குப் பூச்சியத்தையும் பயன்படுத்துக."
    },
    verify: {
      en: "The third option vanishes at the origin. Its slope is negative three sevenths. Multiplying it by the given slope of seven thirds gives −1.",
      ta: "ஆதிப்புள்ளியை மூன்றாம் விருப்பத்தில் பிரதியிட்டால் பூச்சியம் கிடைக்கும். அதன் சாய்வு ஏழில் குறை மூன்று. அதைக் கொடுக்கப்பட்ட மூன்றில் ஏழு என்ற சாய்வால் பெருக்கினால் −1."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find a perpendicular line through the origin", ta: "ஆதிப்புள்ளி வழிச் செல்லும் செங்குத்துக் கோட்டைக் காணுதல்" } }]
  },
  'c10-5-ex5-5-q11': {
    understand: {
      en: "Each option states whether a pair of the four lines is parallel or perpendicular.",
      ta: "ஒவ்வொரு விருப்பமும் நான்கு கோடுகளில் ஒரு சோடி இணையாகவோ செங்குத்தாகவோ உள்ளதாகக் கூறுகிறது."
    },
    plan: {
      en: "Isolate the vertical coordinate in each equation. Compare the resulting slopes. Equal slopes give parallel directions, and a product of −1 gives perpendicular directions here.",
      ta: "ஒவ்வொரு சமன்பாட்டிலும் செங்குத்து ஆயத்தொலையைத் தனியே எழுதுக. கிடைத்த சாய்வுகளை ஒப்பிடுக. சமச் சாய்வுகள் இணைத் திசைகளைத் தரும். இங்கு பெருக்கற்பலன் −1 எனில் திசைகள் செங்குத்தானவை."
    },
    verify: {
      en: "The four slopes are all distinct. Only the listed pair consisting of the second and fourth lines has a slope product of −1.",
      ta: "நான்கு சாய்வுகளும் வெவ்வேறானவை. விருப்பங்களில் இரண்டாம், நான்காம் கோடுகள் அடங்கிய சோடியின் சாய்வுகளுக்கு மட்டுமே பெருக்கற்பலன் −1."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Compare the four slopes", ta: "நான்கு சாய்வுகளையும் ஒப்பிடுதல்" } }]
  },
  'c10-5-ex5-5-q12': {
    understand: {
      en: "The line's vertical intercept is where the horizontal coordinate is zero. The decimal values in the choices are given to one decimal place.",
      ta: "கிடைமட்ட ஆயத்தொலை பூச்சியமாக இருக்கும் இடத்தில் செங்குத்து வெட்டுத்துண்டு கிடைக்கும். விருப்பங்களிலுள்ள தசம எண்கள் ஓரிடத் தசமத்தில் கொடுக்கப்பட்டுள்ளன."
    },
    plan: {
      en: "Divide the whole equation by eight. The horizontal-coordinate coefficient gives the slope and the constant gives the vertical intercept.",
      ta: "முழுச் சமன்பாட்டையும் எட்டால் வகுக்கவும். கிடைமட்ட ஆயத்தொலையின் கெழு சாய்வையும் மாறா உறுப்பு செங்குத்து வெட்டுத்துண்டையும் தரும்."
    },
    verify: {
      en: "The intercept is exactly 2.625 because eight times 2.625 is 21. Rounding to one decimal place gives 2.6, the value shown in the first option.",
      ta: "2.625-ஐ எட்டால் பெருக்கினால் 21 என்பதால் சரியான வெட்டுத்துண்டு 2.625. ஓரிடத் தசமத்திற்கு முழுமையாக்கினால் முதல் விருப்பத்திலுள்ள 2.6 கிடைக்கும்."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Read the exact slope and intercept", ta: "சரியான சாய்வையும் வெட்டுத்துண்டையும் காணுதல்" } }]
  },
  'c10-5-ex5-5-q13': {
    understand: {
      en: "The question uses the textbook definition of a trapezium. It concerns pairs of opposite sides.",
      ta: "வினா பாடநூலில் உள்ள சரிவக வரையறையைப் பயன்படுத்துகிறது. அது எதிர்ப்பக்கச் சோடிகளைப் பற்றியது."
    },
    plan: {
      en: "Identify one parallel pair of opposite sides, then confirm that the other opposite pair is nonparallel.",
      ta: "இணையான ஒரு எதிர்ப்பக்கச் சோடியைக் கண்டறிக. பிறகு மற்ற எதிர்ப்பக்கச் சோடி இணையாக இல்லை என உறுதிசெய்க."
    },
    verify: {
      en: "A parallelogram also has two parallel sides, so showing only one parallel pair does not establish the chapter's exclusive trapezium condition. The second option specifies the second pair as well.",
      ta: "இணைகரத்திலும் இரண்டு இணைப்பக்கங்கள் உள்ளன. எனவே ஒரு இணைச் சோடியை மட்டும் காட்டுவது பாடநூலின் சரிவக நிபந்தனையை நிறுவாது. இரண்டாம் விருப்பம் மற்ற சோடியைப் பற்றியும் குறிப்பிடுகிறது."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Identify the textbook's trapezium condition", ta: "பாடநூலின் சரிவக நிபந்தனையைக் கண்டறிதல்" } }]
  },
  'c10-5-ex5-5-q14': {
    understand: {
      en: "The test must show that each opposite side is parallel to its partner.",
      ta: "ஒவ்வொரு எதிர்ப்பக்கமும் அதற்குரிய மற்ற பக்கத்துக்கு இணை எனக் காட்ட வேண்டும்."
    },
    plan: {
      en: "Compare the slopes within each opposite pair. For vertical sides compare their common vertical direction, since vertical slope is undefined.",
      ta: "ஒவ்வோர் எதிர்ப்பக்கச் சோடியிலும் சாய்வுகளை ஒப்பிடுக. செங்குத்துக் கோட்டிற்குச் சாய்வு வரையறுக்கப்படாததால் செங்குத்துப் பக்கங்களின் ஒரே செங்குத்துத் திசையைக் கொண்டு இணையை அறியலாம்."
    },
    verify: {
      en: "Checking only one opposite pair would also permit a trapezium. The second option calls for the directions of both opposite pairs.",
      ta: "ஓர் எதிர்ப்பக்கச் சோடியை மட்டும் சோதித்தால் சரிவகமாகவும் இருக்கலாம். இரண்டாம் விருப்பம் இரு எதிர்ப்பக்கச் சோடிகளின் திசைகளையும் சோதிக்கிறது."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Compare both pairs of opposite sides", ta: "இரு எதிர்ப்பக்கச் சோடிகளையும் ஒப்பிடுதல்" } }]
  },
  'c10-5-ex5-5-q15': {
    understand: {
      en: "The point must lie on both lines in one of the listed pairs.",
      ta: "கொடுக்கப்பட்ட விருப்பங்களில் ஒரு சோடியின் இரு கோடுகளிலும் அப்புள்ளி அமைய வேண்டும்."
    },
    plan: {
      en: "Substitute the two coordinates into both equations in each candidate pair. A true equation in only one line is insufficient.",
      ta: "ஒவ்வொரு விருப்பத்திலும் ஆயத்தொலைகளை இரு சமன்பாடுகளிலும் பிரதியிடுக. ஒரு கோட்டின் சமன்பாட்டை மட்டும் நிறைவு செய்வது போதாது."
    },
    verify: {
      en: "The equations in the second option give 2 plus 1 and three times 2 plus 1, matching 3 and 7. Their slopes differ, so the intersection is unique.",
      ta: "இரண்டாம் விருப்பத்தின் சமன்பாடுகள் 2 உடன் 1-ஐக் கூட்டியதும், 2-இன் மூன்று மடங்குடன் 1-ஐக் கூட்டியதுமாகும். அவை 3, 7 உடன் பொருந்துகின்றன. சாய்வுகள் வேறுபடுவதால் ஒரே வெட்டுப்புள்ளி கிடைக்கும்."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Test the point in both equations", ta: "புள்ளியை இரு சமன்பாடுகளிலும் சோதித்தல்" } }]
  }
};
