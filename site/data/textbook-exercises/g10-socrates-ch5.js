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
  'c10-5-example-5-3': {
    understand: {
      en: "The three vertices are taken in order. The chapter defines this as counterclockwise, giving a positive signed double area.",
      ta: "மூன்று முனைப்புள்ளிகளும் வரிசையாக எடுக்கப்பட்டுள்ளன. இப்பாடத்தில் அது எதிர்க்கடிகார வரிசையைக் குறிக்கிறது. எனவே குறியுள்ள இருமடங்குப் பரப்பு மிகையாகும்."
    },
    plan: {
      en: "Use the area formula with the coordinates as given. Solve for the unknown horizontal coordinate and check the sign of the double area before choosing the answer.",
      ta: "தரப்பட்ட ஆயத்தொலைகளுடன் பரப்புச் சூத்திரத்தைப் பயன்படுத்துக. தெரியாத கிடைமட்ட ஆயத்தொலையைக் காண்க. விடையைத் தேர்ந்தெடுக்குமுன் இருமடங்குப் பரப்பின் குறியைச் சரிபார்க்கவும்."
    },
    verify: {
      en: "The value 5 gives signed double area 44. The value −39 gives signed double area −44 and reverses the required vertex order. Only 5 satisfies the specified orientation.",
      ta: "5 என்ற மதிப்பு குறியுள்ள இருமடங்குப் பரப்பு 44-ஐத் தருகிறது. −39 என்ற மதிப்பு −44-ஐத் தந்து தேவையான முனை வரிசையைத் திருப்புகிறது. குறிப்பிட்ட திசைக்கு 5 மட்டுமே பொருந்தும்."
    },
    working: {
      2: {
        en: "The unsigned equation produces two algebraic candidates. The counterclockwise order requires the positive signed difference, which gives 5.",
        ta: "தனிமதிப்புச் சமன்பாட்டிலிருந்து இரு மதிப்புகள் கிடைக்கின்றன. எதிர்க்கடிகார வரிசைக்கு குறியுள்ள வேறுபாடு மிகையாக வேண்டும். அதிலிருந்து 5 கிடைக்கிறது."
      },
      3: {
        en: "The clockwise value gives the same unsigned area but fails the required order.",
        ta: "கடிகாரத் திசைக்கான மதிப்பு அதே பரப்பைத் தந்தாலும், தேவையான முனை வரிசையை நிறைவு செய்யாது."
      }
    },
    answerMath: {
      en: { latex: 'k=5', fallback: 'k = 5', display: true },
      ta: { latex: 'k=5', fallback: 'k = 5', display: true }
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Set up the coordinate area", ta: "ஆயத்தொலைப் பரப்பை அமைத்தல்" } },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-5-example-5-4': {
    understand: {
      en: "The unknown point Q must lie on the line through P and R. Its two coordinates must also satisfy the equation given in the question.",
      ta: "தெரியாத Q புள்ளி P, R வழிச் செல்லும் கோட்டில் அமைய வேண்டும். அதன் இரு ஆயத்தொலைகளும் வினாவில் கொடுக்கப்பட்ட சமன்பாட்டை நிறைவு செய்ய வேண்டும்."
    },
    plan: {
      en: "Use zero triangle area to obtain one linear equation. Combine it with the given equation so the terms in c cancel.",
      ta: "முக்கோணப் பரப்பைப் பூச்சியமாக்கி ஒரு நேரியல் சமன்பாட்டைப் பெறுக. c உள்ள உறுப்புகள் நீங்குமாறு அதனுடன் தரப்பட்ட சமன்பாட்டை இணைக்கவும்."
    },
    verify: {
      en: "From P to (3, −2) the displacement is 4 across and 2 up. From P to R it is 6 across and 3 up. The ratios agree, and twice 3 minus 2 is 4.",
      ta: "(3, −2) என்பது P-இலிருந்து 4 அலகுகள் வலப்புறமும் 2 மேலுமாக அமைந்துள்ளது. R-க்கு அவை 6, 3. இரு சாய்வுகளும் சமம். 3-இன் இருமடங்கிலிருந்து 2-ஐக் கழித்தால் 4 கிடைக்கும்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Turn collinearity into an equation", ta: "ஒரு கோடமைவைச் சமன்பாடாக எழுதுதல்" } },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-5-example-5-5': {
    understand: {
      en: "The same triangular tile covers each part of the floor. Its three vertices specify the size of a single tile.",
      ta: "தரையின் ஒவ்வொரு பகுதியையும் ஒரே மாதிரியான முக்கோண ஓடு மூடுகிறது. ஓர் ஓட்டின் மூன்று முனைப்புள்ளிகள் அதன் அளவைக் குறிக்கின்றன."
    },
    plan: {
      en: "Calculate the area of a tile using its coordinates. Multiply by 110 because the tiles cover the floor without overlap.",
      ta: "ஆயத்தொலைகளிலிருந்து ஓர் ஓட்டின் பரப்பைக் கணக்கிடுக. ஓடுகள் ஒன்றின்மேல் ஒன்று அமையாமல் தரையை மூடுவதால் பரப்பை 110-ஆல் பெருக்குக."
    },
    verify: {
      en: "The horizontal base between the two upper vertices is 4 units and the third vertex is 3 units below it. The triangle area is 6, and 11 groups of 10 tiles give 660.",
      ta: "மேலுள்ள இரு முனைப்புள்ளிகளுக்கிடையே கிடைமட்ட அடிப்பக்கம் 4 அலகுகள். மூன்றாவது முனை அதற்கு 3 அலகுகள் கீழே உள்ளது. முக்கோணப் பரப்பு 6. பத்து ஓடுகள் கொண்ட 11 தொகுதிகளின் பரப்பு 660."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the area of one tile", ta: "ஓர் ஓட்டின் பரப்பைக் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-6': {
    understand: {
      en: "The four points give a quadrilateral. The polygon's boundary order matters because other connections could cross.",
      ta: "நான்கு புள்ளிகளும் ஒரு நாற்கரத்தை அமைக்கின்றன. வேறு வரிசையில் இணைத்தால் பக்கங்கள் குறுக்கிடலாம். ஆகவே எல்லை வரிசை முக்கியம்."
    },
    plan: {
      en: "Follow the figure around the boundary and form the two cross-product sums. Their absolute difference is twice the area.",
      ta: "படத்தில் காட்டப்பட்ட எல்லை வரிசையைப் பின்பற்றி இரு குறுக்குப் பெருக்கல் கூட்டுத்தொகைகளை அமைக்கவும். அவற்றின் வேறுபாட்டின் தனிமதிப்பு பரப்பின் இருமடங்கு."
    },
    verify: {
      en: "The diagonal AC splits the region into triangles with double areas 47 and 111. Half their sum is 79 square units.",
      ta: "AC மூலைவிட்டம் பகுதியை 47, 111 என்ற இருமடங்குப் பரப்புகள் கொண்ட இரு முக்கோணங்களாகப் பிரிக்கிறது. அவற்றின் கூட்டுத்தொகையில் பாதி 79 சதுர அலகுகள்."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Arrange the four boundary vertices", ta: "எல்லையில் நான்கு முனைப்புள்ளிகளை வரிசைப்படுத்துதல்" } },
      { indexes: [2], marks: 3 },
      { indexes: [3], marks: 1 }
    ]
  },
  'c10-5-example-5-7': {
    understand: {
      en: "The diagram shows the four corners of the lot. The cost rate is given for each square foot.",
      ta: "வாகன நிறுத்தத்தின் நான்கு மூலைகள் படத்தில் காட்டப்பட்டுள்ளன. ஒரு சதுர அடிக்கான செலவு தரப்பட்டுள்ளது."
    },
    plan: {
      en: "Use the vertex order in the diagram to compute the quadrilateral's area. Multiply it by the cost per square foot.",
      ta: "படத்தின் முனை வரிசையைப் பயன்படுத்தி நாற்கரத்தின் பரப்பைக் கணக்கிடுக. அதை ஒரு சதுர அடிக்கான செலவால் பெருக்கவும்."
    },
    verify: {
      en: "The surrounding 4-by-7 rectangle has area 28. Subtracting the four corner gaps leaves 16 square feet. Ten square feet cost ₹13,000 and six cost ₹7,800, for ₹20,800.",
      ta: "சுற்றியுள்ள 4 அடி அகலமும் 7 அடி உயரமும் கொண்ட செவ்வகத்தின் பரப்பு 28. நான்கு மூலை இடைவெளிகளைக் கழித்தால் 16 சதுர அடி எஞ்சும். பத்து சதுர அடிக்கு ₹13,000, ஆறு சதுர அடிக்கு ₹7,800. மொத்தம் ₹20,800."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Find the parking area's square footage", ta: "வாகன நிறுத்தத்தின் பரப்பைச் சதுர அடியில் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-8': {
    understand: {
      en: "The first part gives the inclination and asks for the slope. The second gives the slope and asks for the inclination.",
      ta: "முதல் பகுதியில் சாய்வுக்கோணம் தரப்பட்டு சாய்வு கேட்கப்படுகிறது. இரண்டாம் பகுதியில் சாய்வு தரப்பட்டு சாய்வுக்கோணம் கேட்கப்படுகிறது."
    },
    plan: {
      en: "Use tangent for the first part. For the second part, find the standard angle whose tangent equals the given positive slope.",
      ta: "முதல் பகுதிக்குச் சாய்வுக்கோணத்தின் டேஞ்சன்டைப் பயன்படுத்துக. இரண்டாம் பகுதியில் தரப்பட்ட மிகைச் சாய்வை டேஞ்சன்டாகக் கொண்ட சிறப்புக் கோணத்தைக் காண்க."
    },
    verify: {
      en: "In the standard 30–60 right triangle the legs have ratio 1 to the square root of three. Exchanging the angle exchanges opposite and adjacent legs, so the two slopes are reciprocals.",
      ta: "30, 60 பாகை கொண்ட செங்கோண முக்கோணத்தில் கர்ணம் அல்லாத இரு பக்கங்களின் விகிதம் 1 : 3-இன் வர்க்கமூலம். கோணம் மாறும்போது எதிர், அடுத்த பக்கங்கள் இடம் மாறுவதால் இரு சாய்வுகளும் ஒன்றுக்கொன்று தலைகீழிகள்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the slope for the given inclination", ta: "தரப்பட்ட சாய்வுக்கோணத்திற்கான சாய்வைக் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-9': {
    understand: {
      en: "Each part gives a distinct pair of points. The three parts include integer coordinates, fractional coordinates and equal horizontal coordinates.",
      ta: "ஒவ்வொரு பகுதியும் ஒரு தனிப் புள்ளிச் சோடியைத் தருகிறது. முழு எண் ஆயத்தொலைகள், பின்ன ஆயத்தொலைகள், சம கிடைமட்ட ஆயத்தொலைகள் ஆகிய மூன்று நிலைகள் உள்ளன."
    },
    plan: {
      en: "Subtract the coordinates in the same endpoint order, calculate rise over run, and use common denominators for fractions. If the run is zero, the line is vertical.",
      ta: "ஆயத்தொலைகளை ஒரே முனை வரிசையில் கழித்து செங்குத்து மாற்றத்தைக் கிடைமட்ட மாற்றத்தால் வகுக்கவும். பின்னங்களுக்கு பொதுப் பகுதியைப் பயன்படுத்துக. கிடைமட்ட மாற்றம் பூச்சியமெனில் கோடு செங்குத்தானது."
    },
    verify: {
      en: "The first pair moves 3 right and 1 up. The second has negative rise with positive run. In the third, both points have horizontal coordinate 14, so there is no finite slope.",
      ta: "முதற் சோடியில் வலப்புற மாற்றம் 3, மேல்நோக்கிய மாற்றம் 1. இரண்டாம் சோடியில் கிடைமட்ட மாற்றம் மிகை, செங்குத்து மாற்றம் குறை. மூன்றாம் சோடியில் இரு கிடைமட்ட ஆயத்தொலைகளும் 14 என்பதால் சாய்வு வரையறுக்கப்படவில்லை."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Calculate the first pair's slope", ta: "முதல் புள்ளிச் சோடியின் சாய்வைக் கணக்கிடுதல்" } },
      { indexes: [2], marks: 1 },
      { indexes: [3, 4], marks: 1 }
    ]
  },
  'c10-5-example-5-10': {
    understand: {
      en: "The endpoints specify two lines, and both pairs have different horizontal coordinates.",
      ta: "முனைப்புள்ளிகள் இரு கோடுகளைக் குறிக்கின்றன. இரு சோடிகளிலும் கிடைமட்ட ஆயத்தொலைகள் வேறுபடுகின்றன."
    },
    plan: {
      en: "Find the two slopes from their endpoint differences. Their product is −1 exactly when these lines are perpendicular.",
      ta: "முனை ஆயத்தொலை வேறுபாடுகளிலிருந்து இரு சாய்வுகளையும் காண்க. அவற்றின் பெருக்கற்பலன் −1 எனில் இக்கோடுகள் செங்குத்தானவை."
    },
    verify: {
      en: "The direction vectors are (7, 6) and (6, −7). Their pairwise product sum is 42 minus 42, so the directions are perpendicular.",
      ta: "திசை இடப்பெயர்ச்சிகள் (7, 6), (6, −7). ஒத்த உறுப்புப் பெருக்கல்களின் கூட்டுத்தொகை 42-இலிருந்து 42-ஐக் கழித்த பூச்சியம். எனவே திசைகள் செங்குத்தானவை."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the two finite slopes", ta: "வரையறுக்கப்பட்ட இரு சாய்வுகளைக் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-11': {
    understand: {
      en: "Compare the directions of p and q. Lines with the same slope may coincide or be distinct and parallel.",
      ta: "p, q கோடுகளின் திசைகளை ஒப்பிடுக. ஒரே சாய்வுள்ள கோடுகள் ஒன்றாகவோ வெவ்வேறாக இணையாகவோ அமையலாம்."
    },
    plan: {
      en: "Compute both slopes and compare the heights at a common horizontal coordinate to confirm the lines are distinct.",
      ta: "இரு சாய்வுகளையும் கணக்கிடுக. கோடுகள் வெவ்வேறானவை என உறுதிசெய்ய ஒரே கிடைமட்ட ஆயத்தொலையில் அவற்றின் செங்குத்து ஆயத்தொலைகளை ஒப்பிடுக."
    },
    verify: {
      en: "At horizontal coordinate 12 the lines have vertical coordinates 4 and 2. Their rise-to-run ratios are equal, so they are distinct parallel lines.",
      ta: "கிடைமட்ட ஆயத்தொலை 12-இல் கோடுகளின் செங்குத்து ஆயத்தொலைகள் 4, 2. அவற்றின் சாய்வு விகிதங்கள் சமம் என்பதால் அவை வெவ்வேறு இணைகோடுகள்."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Calculate the slope of each line", ta: "ஒவ்வொரு கோட்டின் சாய்வைக் கணக்கிடுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-12': {
    understand: {
      en: "The three points must lie on one straight line. The diagram suggests the result; the coordinates give the proof.",
      ta: "மூன்று புள்ளிகளும் ஒரே நேர்க்கோட்டில் அமைய வேண்டும். படம் முடிவைக் காட்டுகிறது. ஆயத்தொலைகளால் அதை நிறுவலாம்."
    },
    plan: {
      en: "Compare the slopes of the two segments that share B. Since each is finite, their equality places both segments on the same line.",
      ta: "B-ஐப் பொதுப் புள்ளியாகக் கொண்ட இரு கோட்டுத்துண்டுகளின் சாய்வுகளை ஒப்பிடுக. இரண்டும் வரையறுக்கப்பட்டவை. அவை சமம் எனில் இரு கோட்டுத்துண்டுகளும் ஒரே கோட்டில் அமையும்."
    },
    verify: {
      en: "The average of the coordinates of A and B is (2, 2), exactly C. Thus C actually lies halfway between the other two points.",
      ta: "A, B ஆயத்தொலைகளின் சராசரி (2, 2). அதுவே C. எனவே C மற்ற இரு புள்ளிகளுக்கு நடுவில் அமைந்துள்ளது."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Calculate slopes through the common point", ta: "பொதுப்புள்ளி வழிச் செல்லும் சாய்வுகளைக் கணக்கிடுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-13': {
    understand: {
      en: "The four points form a quadrilateral. The first two parts ask for slopes in opposite-side pairs, and the last part asks what their directions show.",
      ta: "நான்கு புள்ளிகள் ஒரு நாற்கரத்தை அமைக்கின்றன. முதலில் எதிர்ப்பக்கச் சோடிகளின் சாய்வுகளும் கடைசியில் அவற்றின் திசைகளிலிருந்து கிடைக்கும் முடிவும் கேட்கப்படுகின்றன."
    },
    plan: {
      en: "Compute both opposite pairs' slopes. Only the two horizontal sides have equal slopes, so the figure is a trapezium.",
      ta: "இரு எதிர்ப்பக்கச் சோடிகளின் சாய்வுகளையும் கணக்கிடுக. கிடைமட்ட இரு பக்கங்களுக்கு மட்டும் சாய்வுகள் சமம். எனவே உருவம் சரிவகம்."
    },
    verify: {
      en: "AB lies at height −2 and CD at height 1. The two other sides move inward by one unit as they rise by three, on opposite sides of the figure. Their slopes thus have opposite signs.",
      ta: "AB உயரம் −2-இலும் CD உயரம் 1-இலும் அமைகின்றன. மற்ற இரு பக்கங்களும் மூன்று அலகுகள் உயரும்போது உருவத்தின் எதிர் பக்கங்களில் இருந்து உள்நோக்கி ஓர் அலகு நகர்கின்றன. எனவே அவற்றின் சாய்வுகளின் குறிகள் எதிரானவை."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Calculate the horizontal pair's slopes", ta: "கிடைமட்டப் பக்கச் சோடியின் சாய்வுகளைக் கணக்கிடுதல்" } },
      { indexes: [2], marks: 1 },
      { indexes: [3, 4], marks: 1 }
    ]
  },
  'c10-5-example-5-14': {
    understand: {
      en: "The graph records year horizontally and population in crores vertically. The 2030 value is an extrapolation beyond the two given years.",
      ta: "வரைபடத்தின் கிடைமட்ட அச்சு ஆண்டையும் செங்குத்து அச்சு மக்கள்தொகையைக் கோடிகளிலும் காட்டுகிறது. 2030 மதிப்பு தரப்பட்ட இரு ஆண்டுகளுக்கு அப்பால் நீட்டித்துக் கணிக்கப்படும் மதிப்பு."
    },
    plan: {
      en: "Use the increase of 4 crores over 10 years as the slope. Continue that constant rate to 2030.",
      ta: "10 ஆண்டுகளில் 4 கோடி உயர்வு என்பதைச் சாய்வாகப் பயன்படுத்துக. அந்த மாறாத வளர்ச்சி விகிதத்தை 2030 வரை நீட்டிக்கவும்."
    },
    verify: {
      en: "From 2015 to 2030 there are 15 more years. At 0.4 crores per year this adds 6 crores to 100, giving an estimated 106.",
      ta: "2015 முதல் 2030 வரை மேலும் 15 ஆண்டுகள் உள்ளன. ஆண்டுக்கு 0.4 கோடி எனில் 100 கோடியுடன் 6 கோடி சேர்க்கப்படும். மதிப்பீடு 106 கோடி."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the annual growth rate", ta: "ஆண்டுக்கு ஏற்படும் மக்கள்தொகை வளர்ச்சியைக் காணுதல்" } },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-5-example-5-15': {
    understand: {
      en: "The problem asks for a proof using directions rather than squared side lengths.",
      ta: "வர்க்கப் பக்க நீளங்களுக்குப் பதிலாகத் திசைகளைப் பயன்படுத்தி நிறுவ வேண்டும்."
    },
    plan: {
      en: "Find the slopes of the sides meeting at A. A product of −1 shows that these two nonvertical lines are perpendicular.",
      ta: "A-இல் சந்திக்கும் பக்கங்களின் சாய்வுகளைக் காண்க. இரு கோடுகளும் செங்குத்து அச்சுத் திசையில் இல்லை. அவற்றின் சாய்வுகளின் பெருக்கற்பலன் −1 எனில் அவை ஒன்றுக்கொன்று செங்குத்தானவை."
    },
    verify: {
      en: "From A the two displacements are (1, 1) and (3, −3). Turning the first direction by a right angle gives a direction parallel to the second.",
      ta: "A-இலிருந்து இரு இடப்பெயர்ச்சிகள் (1, 1), (3, −3). முதல் திசையைச் செங்கோண அளவு திருப்பினால் இரண்டாம் திசைக்கு இணையான திசை கிடைக்கும்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Calculate the side slopes", ta: "பக்கங்களின் சாய்வுகளைக் கணக்கிடுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-16': {
    understand: {
      en: "S and T are the midpoints of two sides sharing P. The proof must show both parallel directions and a factor of one half in length.",
      ta: "P-ஐப் பொதுமுனையாகக் கொண்ட இரு பக்கங்களின் நடுப்புள்ளிகள் S, T. திசைகள் இணை என்பதையும் நீளம் பாதி என்பதையும் நிறுவ வேண்டும்."
    },
    plan: {
      en: "Average the coordinates to express S and T. Their coordinate difference is half the difference from Q to R. Use this for the direction, including the vertical case, and for the distance.",
      ta: "ஆயத்தொலைகளின் சராசரியைக் கொண்டு S, T-ஐ எழுதுக. அவற்றின் ஆயத்தொலை வேறுபாடு Q-இலிருந்து R-க்கான வேறுபாட்டில் பாதி. செங்குத்து நிலையையும் உள்ளடக்கித் திசையையும் தொலைவையும் காண இதைப் பயன்படுத்துக."
    },
    verify: {
      en: "The midpoint-to-midpoint displacement has half the horizontal and half the vertical change of QR. This makes its direction identical and its length half, including when the horizontal change is zero.",
      ta: "நடுப்புள்ளிகளுக்கு இடையிலான கிடைமட்ட, செங்குத்து மாற்றங்கள் QR-இன் உரிய மாற்றங்களில் பாதி. கிடைமட்ட மாற்றம் பூச்சியமாக இருக்கும்போதும் திசை ஒன்றே, நீளம் பாதி."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Write the side midpoint coordinates", ta: "பக்க நடுப்புள்ளிகளின் ஆயத்தொலைகளை எழுதுதல்" } },
      { indexes: [2], marks: 2 },
      { indexes: [3, 4], marks: 2 }
    ]
  },
  'c10-5-example-5-17': {
    understand: {
      en: "Both lines must contain (5, 7). A horizontal line keeps the second coordinate fixed, and a vertical line keeps the first fixed.",
      ta: "இரு கோடுகளும் (5, 7) வழியே செல்ல வேண்டும். கிடைமட்டக் கோட்டில் இரண்டாம் ஆயத்தொலை மாறாது. செங்குத்துக் கோட்டில் முதல் ஆயத்தொலை மாறாது."
    },
    plan: {
      en: "Use the point's vertical coordinate for the horizontal line and its horizontal coordinate for the vertical line.",
      ta: "கிடைமட்டக் கோட்டிற்குப் புள்ளியின் செங்குத்து ஆயத்தொலையையும் செங்குத்துக் கோட்டிற்குப் புள்ளியின் கிடைமட்ட ஆயத்தொலையையும் பயன்படுத்துக."
    },
    verify: {
      en: "The point (5, 7) satisfies both equations. The first line also contains (0, 7), while the second contains (5, 0), confirming their directions.",
      ta: "(5, 7) இரு சமன்பாடுகளையும் நிறைவு செய்கிறது. முதல் கோட்டில் (0, 7), இரண்டாம் கோட்டில் (5, 0) ஆகியவையும் அமைவதால் திசைகள் உறுதியாகின்றன."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the line parallel to the horizontal axis", ta: "கிடைமட்ட அச்சுக்கு இணையான கோட்டைக் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-18': {
    understand: {
      en: "Both parts give a vertical intercept. The first gives a slope directly, while the second gives an inclination.",
      ta: "இரு பகுதிகளிலும் செங்குத்து வெட்டுத்துண்டு தரப்பட்டுள்ளது. முதலாவது நேரடியாகச் சாய்வையும் இரண்டாவது சாய்வுக்கோணத்தையும் தருகிறது."
    },
    plan: {
      en: "Insert the slope and intercept in slope-intercept form. In the second part first take the tangent of 45 degrees.",
      ta: "சாய்வு, வெட்டுத்துண்டு ஆகியவற்றைச் சாய்வு வெட்டுத்துண்டு வடிவில் பிரதியிடுக. இரண்டாம் பகுதியில் முதலில் 45 பாகையின் டேஞ்சன்டைக் காண்க."
    },
    verify: {
      en: "The first equation has vertical intercept −9 and rises five units for one unit to the right. The second intercept is 11 and has equal rise and run, matching 45 degrees.",
      ta: "முதற் சமன்பாட்டின் செங்குத்து வெட்டுத்துண்டு −9. வலப்புறம் ஓர் அலகுக்கு ஐந்து அலகுகள் உயர்கிறது. இரண்டாம் வெட்டுத்துண்டு 11. செங்குத்து, கிடைமட்ட மாற்றங்கள் சமம் என்பதால் 45 பாகைக்குப் பொருந்துகிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Use the given slope and intercept", ta: "தரப்பட்ட சாய்வு, வெட்டுத்துண்டைப் பயன்படுத்துதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-19': {
    understand: {
      en: "The slope and vertical intercept can be read once the vertical coordinate is written by itself.",
      ta: "செங்குத்து ஆயத்தொலையைத் தனியே எழுதியபின் சாய்வையும் செங்குத்து வெட்டுத்துண்டையும் காணலாம்."
    },
    plan: {
      en: "Move the vertical term to the other side and divide by seven. The horizontal coefficient is the slope and the constant is the intercept.",
      ta: "செங்குத்து உறுப்பை மறுபக்கத்திற்கு மாற்றி ஏழால் வகுக்கவும். கிடைமட்ட ஆயத்தொலையின் கெழு சாய்வு, மாறா உறுப்பு வெட்டுத்துண்டு."
    },
    verify: {
      en: "At horizontal coordinate zero the source equation gives six sevenths. Moving seven units right then raises the vertical coordinate by eight units.",
      ta: "கிடைமட்ட ஆயத்தொலை பூச்சியம் எனில் மூலச் சமன்பாடு ஏழில் ஆறைத் தருகிறது. பின்னர் ஏழு அலகுகள் வலப்புறம் நகர்ந்தால் செங்குத்து ஆயத்தொலை எட்டு அலகுகள் அதிகரிக்கும்."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Isolate the vertical coordinate", ta: "செங்குத்து ஆயத்தொலையைத் தனியே எழுதுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-20': {
    understand: {
      en: "The horizontal axis measures Celsius and the vertical axis measures Fahrenheit. The vertical intercept is the Fahrenheit reading at zero Celsius.",
      ta: "கிடைமட்ட அச்சு செல்சியஸையும் செங்குத்து அச்சு ஃபாரன்ஹீட்டையும் அளக்கிறது. செல்சியஸ் பூச்சியமாக இருக்கும்போது கிடைக்கும் ஃபாரன்ஹீட் மதிப்பே செங்குத்து வெட்டுத்துண்டு."
    },
    plan: {
      en: "Use the two plotted points to find the change in Fahrenheit per Celsius degree. Write the conversion line and substitute 25 for Celsius.",
      ta: "ஒரு செல்சியஸ் பாகைக்கு ஏற்படும் ஃபாரன்ஹீட் மாற்றத்தைக் காண வரைபடத்தின் இரு புள்ளிகளைப் பயன்படுத்துக. மாற்றக் கோட்டின் சமன்பாட்டை எழுதி செல்சியஸுக்கு 25-ஐப் பிரதியிடுக."
    },
    verify: {
      en: "Going from 20 to 25 Celsius adds five Celsius degrees. At the computed rate it adds nine Fahrenheit degrees, giving 77 from the known value 68.",
      ta: "20 முதல் 25 செல்சியஸ் வரை ஐந்து பாகைகள் கூடுகின்றன. கணக்கிட்ட விகிதத்தில் ஃபாரன்ஹீட் ஒன்பது பாகைகள் கூடுகின்றன. தரப்பட்ட 68-இலிருந்து 77 கிடைக்கிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Find the conversion slope and intercept", ta: "மாற்றத்திற்கான சாய்வு, வெட்டுத்துண்டைக் காணுதல்" } },
      { indexes: [2], marks: 1 },
      { indexes: [3, 4], marks: 1 }
    ]
  },
  'c10-5-example-5-21': {
    understand: {
      en: "One given point fixes where the line lies, and the given negative slope fixes its direction.",
      ta: "தரப்பட்ட புள்ளி கோட்டின் இடத்தை நிர்ணயிக்கிறது. கொடுக்கப்பட்ட குறைச் சாய்வு அதன் திசையை நிர்ணயிக்கிறது."
    },
    plan: {
      en: "Substitute the coordinates and slope in the point-slope form. Multiply through by seven and collect the terms.",
      ta: "ஆயத்தொலைகளையும் சாய்வையும் புள்ளிச் சாய்வு வடிவில் பிரதியிடுக. ஏழால் பெருக்கி உறுப்புகளைத் தொகுக்கவும்."
    },
    verify: {
      en: "The equation contains (3, −4). Moving seven units right along it lowers the vertical coordinate by five, as the given slope requires.",
      ta: "சமன்பாடு (3, −4) புள்ளியை நிறைவு செய்கிறது. அதில் ஏழு அலகுகள் வலப்புறம் நகரும்போது செங்குத்து ஆயத்தொலை ஐந்து அலகுகள் குறைகிறது. இது தரப்பட்ட சாய்வுடன் பொருந்துகிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Use the point-slope form", ta: "புள்ளிச் சாய்வு வடிவைப் பயன்படுத்துதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-22': {
    understand: {
      en: "The two points B and C determine the known line. The new line must go through A and be perpendicular to that line.",
      ta: "B, C புள்ளிகள் தெரிந்த கோட்டை நிர்ணயிக்கின்றன. புதிய கோடு A வழியாகச் சென்று அக்கோட்டிற்குச் செங்குத்தாக வேண்டும்."
    },
    plan: {
      en: "Find the slope of BC and use its negative reciprocal through A. Substitute the point in point-slope form.",
      ta: "BC-இன் சாய்வைக் கண்டு அதன் குறியெதிர்த் தலைகீழியை A வழியாகச் செல்லும் கோட்டிற்குப் பயன்படுத்துக. புள்ளிச் சாய்வு வடிவில் A-ஐப் பிரதியிடுக."
    },
    verify: {
      en: "The new line contains A. The two direction vectors (1, 1) and (1, −1) have zero dot product, which checks the right angle shown in the figure.",
      ta: "புதிய கோடு A-ஐக் கொண்டுள்ளது. (1, 1), (1, −1) ஆகிய திசை இடப்பெயர்ச்சிகளின் ஒத்த உறுப்புப் பெருக்கல்களின் கூட்டுத்தொகை பூச்சியம். படத்தில் உள்ள செங்கோணம் உறுதியாகிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the perpendicular slope", ta: "செங்குத்துக் கோட்டின் சாய்வைக் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-23': {
    understand: {
      en: "The two points determine a unique line. Moving from the first to the second goes two units right and one unit down.",
      ta: "இரு புள்ளிகள் ஒரு தனித்த கோட்டை நிர்ணயிக்கின்றன. முதலிலிருந்து இரண்டாவதற்குச் செல்லும்போது வலப்புறம் இரண்டு அலகுகளும் கீழே ஓர் அலகும் நகர்கின்றன."
    },
    plan: {
      en: "Use the two-point form and keep the order of both coordinate differences consistent. Multiply to clear the denominators and rearrange.",
      ta: "இருபுள்ளி வடிவைப் பயன்படுத்துக. இரு ஆயத்தொலை வேறுபாடுகளுக்கும் ஒரே புள்ளி வரிசையைப் பின்பற்றுக. பகுதிகளைப் பெருக்கி நீக்கிச் சமன்பாட்டை மாற்றி எழுதுக."
    },
    verify: {
      en: "Both original points satisfy the resulting equation. Its direction has one unit of fall for two units of horizontal run.",
      ta: "மூலப் புள்ளிகள் இரண்டும் பெறப்பட்ட சமன்பாட்டை நிறைவு செய்கின்றன. கிடைமட்டமாக இரண்டு அலகுகள் நகரும்போது இந்தத் திசையில் ஓர் அலகு குறைகிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Substitute both endpoints in the two-point form", ta: "இரு முனைப்புள்ளிகளையும் இருபுள்ளி வடிவில் பிரதியிடுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-24': {
    understand: {
      en: "The rod is a straight segment between the two terrace points in the figure. Find the equation of the line containing that segment.",
      ta: "படத்திலுள்ள இரு மாடிப் புள்ளிகளுக்கு இடையில் கம்பி ஒரு நேர்க்கோட்டுத் துண்டு. அந்தக் கோட்டுத்துண்டு அமையும் கோட்டின் சமன்பாட்டைக் காண வேண்டும்."
    },
    plan: {
      en: "Use the two terrace coordinates in the two-point equation. The rod rises two units over eight horizontal units.",
      ta: "இரு மாடிகளின் ஆயத்தொலைகளையும் இருபுள்ளிச் சமன்பாட்டில் பிரதியிடுக. எட்டு கிடைமட்ட அலகுகளுக்கு கம்பி இரண்டு அலகுகள் உயர்கிறது."
    },
    verify: {
      en: "The first point gives 6 minus 40 plus 34. The second gives 14 minus 48 plus 34. Both equal zero, so the proposed line contains the rod.",
      ta: "முதற்புள்ளியில் 6-இலிருந்து 40 கழித்து 34 சேர்கிறது. இரண்டாம் புள்ளியில் 14-இலிருந்து 48 கழித்து 34 சேர்கிறது. இரண்டும் பூச்சியம் என்பதால் கம்பி அக்கோட்டில் அமைந்துள்ளது."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Use the two attachment points", ta: "இணைப்புப் புள்ளிகள் இரண்டையும் பயன்படுத்துதல்" } },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-5-example-5-25': {
    understand: {
      en: "The two nonzero axis intercepts are the same distance from the origin, one on the negative side of its axis and one on the positive side.",
      ta: "இரு பூச்சியமற்ற அச்சு வெட்டுத்துண்டுகளும் ஆதியிலிருந்து சம தொலைவில் உள்ளன. ஒன்று அதன் அச்சின் குறைப் பக்கத்திலும் மற்றது மிகைப் பக்கத்திலும் உள்ளது."
    },
    plan: {
      en: "Write the intercepts as a and its negative. Substitute those values in intercept form, then use (5, 7) to determine a.",
      ta: "வெட்டுத்துண்டுகளை a, அதன் எதிர்க்குறி மதிப்பு என எழுதுக. அவற்றை வெட்டுத்துண்டு வடிவில் பிரதியிட்டுப் பின்னர் (5, 7) மூலம் a-ஐக் காண்க."
    },
    verify: {
      en: "The new line goes through (5, 7). Setting the vertical coordinate to zero gives horizontal intercept −2, and setting the horizontal coordinate to zero gives vertical intercept 2.",
      ta: "புதிய கோடு (5, 7) வழியாகச் செல்கிறது. செங்குத்து ஆயத்தொலை பூச்சியம் எனில் கிடைமட்ட வெட்டுத்துண்டு −2. கிடைமட்ட ஆயத்தொலை பூச்சியம் எனில் செங்குத்து வெட்டுத்துண்டு 2."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Use intercepts with opposite signs", ta: "எதிர்க்குறி கொண்ட வெட்டுத்துண்டுகளைப் பயன்படுத்துதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-26': {
    understand: {
      en: "Each axis intercept records the coordinate where the other coordinate is zero.",
      ta: "ஒவ்வோர் அச்சின் வெட்டுத்துண்டும் மற்ற ஆயத்தொலை பூச்சியமாகும் இடத்தைக் குறிக்கிறது."
    },
    plan: {
      en: "Move the constant to the other side, then divide to give one on the right. Read the signed intercepts from the two denominators.",
      ta: "மாறா உறுப்பை மறுபக்கம் மாற்றிப் பிறகு வகுத்து வலப்பக்கத்தில் ஒன்றைப் பெறுக. இரு பகுதிகளிலிருந்து குறியுள்ள வெட்டுத்துண்டுகளைக் காண்க."
    },
    verify: {
      en: "Substitution of (−9, 0) cancels the constant with the horizontal term. Substitution of (0, 4) cancels it with the vertical term.",
      ta: "(−9, 0)-ஐப் பிரதியிடும்போது கிடைமட்ட உறுப்பு மாறா உறுப்பை நீக்குகிறது. (0, 4)-ஐப் பிரதியிடும்போது செங்குத்து உறுப்பு அதை நீக்குகிறது."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Convert to intercept form", ta: "வெட்டுத்துண்டு வடிவிற்கு மாற்றுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-27': {
    understand: {
      en: "The model gives the remaining fraction of full charge. Forty percent is 0.40, and an empty battery has remaining fraction zero.",
      ta: "முழு மின்னூட்டத்தில் மீதமுள்ள பங்கை மாதிரி தருகிறது. நாற்பது சதவீதம் 0.40. மின்னூட்டம் தீர்ந்தபின் மீதிப் பங்கு பூச்சியம்."
    },
    plan: {
      en: "Solve the same equation for elapsed hours at each of the two remaining fractions.",
      ta: "மீதிப் பங்கின் இரு மதிப்புகளையும் ஒரே சமன்பாட்டில் தனித்தனியாகப் பிரதியிட்டுக் கடந்த மணிநேரத்தைக் காண்க."
    },
    verify: {
      en: "At the constant drain of 25 percentage points per hour, using 60 percentage points takes 2.4 hours. Using all 100 takes four hours.",
      ta: "மணிக்கு 25 சதவீதப் புள்ளிகள் மாறாத வீதத்தில் குறைகின்றன. 60 சதவீதப் புள்ளிகள் குறைய 2.4 மணி. 100 சதவீதப் புள்ளிகளும் குறைய நான்கு மணி."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the time for forty percent remaining", ta: "நாற்பது சதவீதம் மீதமிருக்கும் நேரத்தைக் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-28': {
    understand: {
      en: "The horizontal and vertical intercepts are positive and add to seven. The line must also contain (−3, 8).",
      ta: "கிடைமட்ட, செங்குத்து வெட்டுத்துண்டுகள் மிகை எண்கள். அவற்றின் கூட்டுத்தொகை ஏழு. கோடு (−3, 8) வழியாகவும் செல்ல வேண்டும்."
    },
    plan: {
      en: "Express the vertical intercept as seven minus the horizontal one. Use the given point in intercept form, clear the nonzero denominators, and keep only the positive solution.",
      ta: "செங்குத்து வெட்டுத்துண்டை ஏழிலிருந்து கிடைமட்ட வெட்டுத்துண்டைக் கழித்த மதிப்பாக எழுதுக. தரப்பட்ட புள்ளியை வெட்டுத்துண்டு வடிவில் பிரதியிட்டுப் பூச்சியமற்ற பகுதிகளை நீக்குக. மிகைத் தீர்வை மட்டும் எடுத்துக்கொள்க."
    },
    verify: {
      en: "The proposed line passes through (−3, 8). Its axis crossings are 3 and 4, both positive and summing to seven.",
      ta: "கிடைத்த கோடு (−3, 8) வழியாகச் செல்கிறது. அச்சு வெட்டுத்துண்டுகள் 3, 4. இரண்டும் மிகை எண்கள்; கூட்டுத்தொகை ஏழு."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Form the quadratic from the intercept sum", ta: "வெட்டுத்துண்டுக் கூட்டுத்தொகையிலிருந்து இருபடிச் சமன்பாட்டை அமைத்தல்" } },
      { indexes: [2], marks: 1 },
      { indexes: [3, 4], marks: 2 }
    ]
  },
  'c10-5-example-5-29': {
    understand: {
      en: "East Avenue is horizontal through B and C, North Street is vertical through C, and Cross Road touches the garden at A.",
      ta: "கிழக்கு நிழற்சாலை B, C வழியே கிடைமட்டமாகவும் வடக்குத் தெரு C வழியே செங்குத்தாகவும் செல்கின்றன. குறுக்குச் சாலை தோட்டத்தை A-இல் தொடுகிறது."
    },
    plan: {
      en: "Read the constant coordinate for each axis-aligned street. Find the tangent through A using its right angle to the radius. Substitute each street's equation into the tangent equation.",
      ta: "அச்சுத் திசையிலுள்ள ஒவ்வொரு தெருவிற்கும் மாறாத ஆயத்தொலையைக் காண்க. ஆரத்திற்குச் செங்குத்தான A வழித் தொடுகோட்டைக் கண்டறிக. ஒவ்வொரு தெருச் சமன்பாட்டையும் தொடுகோட்டுச் சமன்பாட்டில் பிரதியிடுக."
    },
    verify: {
      en: "The radius toward A has length 5 and is perpendicular to Cross Road. D satisfies its equation with horizontal coordinate zero, while E satisfies it with vertical coordinate 2.",
      ta: "A நோக்கிய ஆரத்தின் நீளம் 5. அது குறுக்குச் சாலைக்குச் செங்குத்தானது. கிடைமட்ட ஆயத்தொலை பூச்சியத்துடன் D அதன் சமன்பாட்டை நிறைவு செய்கிறது. செங்குத்து ஆயத்தொலை 2 உடன் E அதைப் பூர்த்தி செய்கிறது."
    },
    working: {
      0: {
        eq: 'y = 2, x = 0, AD ⟂ MA',
        math: {
          latex: String.raw`y=2,\qquad x=0,\qquad AD\perp MA`,
          fallback: 'y = 2, x = 0, AD ⟂ MA',
          display: true
        }
      },
      1: {
        en: 'B and C have equal vertical coordinates, so East Avenue is horizontal at height 2. North Street is vertical through C, where the horizontal coordinate is zero.',
        ta: 'B, C புள்ளிகளின் செங்குத்து ஆயத்தொலைகள் சமம். எனவே கிழக்கு நிழற்சாலை உயரம் 2-இல் கிடைமட்டமாகச் செல்கிறது. C வழிச் செல்லும் வடக்குத் தெரு செங்குத்தானது. அதன் கிடைமட்ட ஆயத்தொலை பூச்சியம்.',
        eq: '(a)(i) y = 2. (a)(ii) x = 0.',
        math: {
          latex: String.raw`\begin{aligned}\text{(a)(i)}&\quad y=2\\\text{(a)(ii)}&\quad x=0\end{aligned}`,
          fallback: '(a)(i) y = 2. (a)(ii) x = 0.',
          display: true
        }
      },
      4: {
        ta: 'M(7, 7)-இலிருந்து B(7, 2) வரையிலான செங்குத்துத் தொலைவு 5. A(3, 10)-க்கான தொலைவும் 5. அந்த ஆரங்களுக்கு முறையே செங்குத்தான கிழக்கு நிழற்சாலை, குறுக்குச் சாலை இரண்டும் வட்டத்தின் தொடுகோடுகள்.'
      }
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the horizontal and vertical street equations", ta: "கிடைமட்ட, செங்குத்துத் தெருக்களின் சமன்பாடுகளைக் காணுதல்" } },
      { indexes: [2], marks: 2 },
      { indexes: [3, 4], marks: 2 }
    ]
  },
  'c10-5-example-5-30': {
    understand: {
      en: "Both variable terms are present, so the line has a well-defined slope. The constant moves the line without changing the direction.",
      ta: "இரு மாறி உறுப்புகளும் உள்ளதால் சாய்வு வரையறுக்கப்படும். மாறா உறுப்பு கோட்டின் இடத்தை மாற்றும்; திசையை மாற்றாது."
    },
    plan: {
      en: "Take the negative horizontal coefficient divided by the nonzero vertical coefficient, then reduce the fraction.",
      ta: "கிடைமட்டக் கெழுவின் குறியை மாற்றிப் பூச்சியமற்ற செங்குத்துக் கெழுவால் வகுக்கவும். பின்னத்தைச் சுருக்குக."
    },
    verify: {
      en: "An increase of four units in the horizontal coordinate adds 24 to the first term. Decreasing the vertical coordinate by three removes 24 from the second term, leaving the equation satisfied.",
      ta: "கிடைமட்ட ஆயத்தொலை நான்கு அலகுகள் அதிகரித்தால் முதல் உறுப்பில் 24 கூடும். செங்குத்து ஆயத்தொலையை மூன்று அலகுகள் குறைத்தால் இரண்டாம் உறுப்பில் 24 குறையும். சமன்பாடு தொடர்ந்து நிறைவேறும்."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0], marks: 1, title: { en: "Identify the two variable coefficients", ta: "இரு மாறிக் கெழுக்களைக் கண்டறிதல்" } },
      { indexes: [1, 2], marks: 1 }
    ]
  },
  'c10-5-example-5-31': {
    understand: {
      en: "The two parts refer to different original lines. The first asks for a parallel direction and the second for a perpendicular direction.",
      ta: "இரு பகுதிகளிலும் வெவ்வேறு மூலக் கோடுகள் தரப்பட்டுள்ளன. முதலாவது இணைத் திசையையும் இரண்டாவது செங்குத்துத் திசையையும் கேட்கின்றன."
    },
    plan: {
      en: "Find each original slope from its variable coefficients. Keep the first slope and take the negative reciprocal of the second.",
      ta: "ஒவ்வொரு மூலச் சாய்வையும் மாறிக் கெழுக்களிலிருந்து காண்க. முதல் சாய்வை அப்படியே எடுத்து, இரண்டாம் சாய்வின் குறியெதிர்த் தலைகீழியைக் காண்க."
    },
    verify: {
      en: "The parallel slope gives a rise of 3 for a run of 7. The other requested slope, negative three halves, multiplies the original two thirds to give −1.",
      ta: "இணைச் சாய்வில் கிடைமட்ட மாற்றம் 7-க்கு செங்குத்து மாற்றம் 3. மற்றொரு சாய்வான இரண்டில் குறை மூன்றை மூன்றில் இரண்டால் பெருக்கினால் −1."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the parallel slope", ta: "இணைகோட்டின் சாய்வைக் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-32': {
    understand: {
      en: "The two displayed lines have different constants. Their slopes determine whether their directions agree.",
      ta: "காட்டப்பட்ட இரு கோடுகளின் மாறா உறுப்புகள் வேறுபடுகின்றன. அவற்றின் திசைகள் ஒன்றா என்பதைச் சாய்வுகள் தீர்மானிக்கும்."
    },
    plan: {
      en: "Find both slopes from the negative ratio of the coefficients. If they agree, compare the constants after making the variable coefficients match.",
      ta: "மாறிக் கெழுக்களின் விகிதத்தின் குறியை மாற்றி இரு சாய்வுகளையும் காண்க. அவை சமமெனில் மாறிக் கெழுக்கள் ஒன்றுபடுமாறு மாற்றி மாறா உறுப்புகளை ஒப்பிடுக."
    },
    verify: {
      en: "Doubling the first equation makes its variable coefficients match the second. Its constant becomes −16, whereas the second has 18. Thus the parallel lines are distinct.",
      ta: "முதற் சமன்பாட்டை இருமடங்காக்க அதன் மாறிக் கெழுக்கள் இரண்டாவதுடன் பொருந்தும். மாறா உறுப்பு −16 ஆகும். இரண்டாவதில் 18. எனவே இவை வெவ்வேறு இணைகோடுகள்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Calculate and compare both slopes", ta: "இரு சாய்வுகளையும் கணக்கிட்டு ஒப்பிடுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-33': {
    understand: {
      en: "Both vertical-coordinate coefficients are nonzero, so the slope product test applies.",
      ta: "இரு செங்குத்து ஆயத்தொலைக் கெழுக்களும் பூச்சியமல்ல. எனவே சாய்வுப் பெருக்கற்பலன் சோதனை பொருந்தும்."
    },
    plan: {
      en: "Find both slopes and multiply them. A product of negative one verifies perpendicular directions.",
      ta: "இரு சாய்வுகளையும் கணக்கிட்டுப் பெருக்குக. பெருக்கற்பலன் −1 என்பது செங்குத்துத் திசைகளை உறுதிசெய்கிறது."
    },
    verify: {
      en: "A run of two rises one unit on the first line. A run of one descends two on the second. The displacements (2, 1) and (1, −2) have dot product zero.",
      ta: "முதற்கோட்டில் கிடைமட்ட மாற்றம் இரண்டு எனில் ஓர் அலகு உயர்கிறது. இரண்டாம் கோட்டில் ஓர் அலகு கிடைமட்ட மாற்றத்திற்கு இரண்டு அலகுகள் குறைகின்றன. (2, 1), (1, −2) இடப்பெயர்ச்சிகளின் ஒத்த உறுப்புப் பெருக்கல்களின் கூட்டுத்தொகை பூச்சியம்."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the slopes and test perpendicularity", ta: "சாய்வுகளைக் கண்டறிந்து செங்குத்துத் தன்மையைச் சோதித்தல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-34': {
    understand: {
      en: "Parallel lines have identical directions. The point (6, 4) selects the position of the new line.",
      ta: "இணைகோடுகளின் திசைகள் ஒன்றே. (6, 4) புள்ளி புதிய கோட்டின் இடத்தை நிர்ணயிக்கிறது."
    },
    plan: {
      en: "Keep the horizontal and vertical coefficients of the original line. Replace its constant with an unknown and substitute the point.",
      ta: "மூலக் கோட்டின் கிடைமட்ட, செங்குத்து ஆயத்தொலைக் கெழுக்களைத் தக்கவைக்கவும். மாறா உறுப்பைத் தெரியாத மதிப்பாக வைத்து புள்ளியைப் பிரதியிடுக."
    },
    verify: {
      en: "At (6, 4), the final expression evaluates to 18 minus 28 plus 10, or zero. Its slope agrees with that of the given line.",
      ta: "(6, 4)-இல் இறுதிக் கோவை 18-இலிருந்து 28 கழித்து 10 கூட்டிய பூச்சியத்தைத் தருகிறது. அதன் சாய்வு தரப்பட்ட கோட்டின் சாய்வுடன் சமம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Keep the variable coefficients and solve for the constant", ta: "மாறிக் கெழுக்களைத் தக்கவைத்து மாறா உறுப்பைக் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-35': {
    understand: {
      en: "The given line has a positive slope of four thirds. The new line must have a perpendicular direction and contain (7, −1).",
      ta: "தரப்பட்ட கோட்டின் மிகைச் சாய்வு மூன்றில் நான்கு. புதிய கோடு செங்குத்துத் திசையில் (7, −1) வழியாகச் செல்ல வேண்டும்."
    },
    plan: {
      en: "Use the negative reciprocal slope, or exchange the original standard-form coefficients and reverse one sign. Substitute the given point to find the constant.",
      ta: "சாய்வின் குறியெதிர்த் தலைகீழியைப் பயன்படுத்துக. அல்லது பொதுவடிவக் கெழுக்களை இடம் மாற்றி ஒன்றின் குறியை மாற்றுக. தரப்பட்ட புள்ளியைப் பிரதியிட்டு மாறா உறுப்பைக் காண்க."
    },
    verify: {
      en: "The two slopes multiply to −1. Substituting the required point into the new equation gives 21 minus 4 minus 17, or zero.",
      ta: "இரு சாய்வுகளின் பெருக்கற்பலன் −1. தேவையான புள்ளியைப் புதிய சமன்பாட்டில் பிரதியிட்டால் 21-இலிருந்து 4, 17 ஆகியவற்றைக் கழித்த பூச்சியம் கிடைக்கும்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Set up a perpendicular line family", ta: "செங்குத்தான கோடுகளின் பொது வடிவை அமைத்தல்" } },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-5-example-5-36': {
    understand: {
      en: "The required line is vertical. Only the horizontal coordinate of the intersection is needed to locate it.",
      ta: "கேட்கப்பட்ட கோடு செங்குத்தானது. அதன் இடத்தைக் காண வெட்டுப்புள்ளியின் கிடைமட்ட ஆயத்தொலை மட்டும் தேவை."
    },
    plan: {
      en: "Solve the given equations for their intersection. For a quick independent check, eliminate the vertical term directly. Set the constant horizontal coordinate to the resulting value.",
      ta: "வெட்டுப்புள்ளியைப் பெற தரப்பட்ட சமன்பாடுகளைத் தீர்க்கவும். தனியாகச் சரிபார்க்க செங்குத்து உறுப்பை நேரடியாக நீக்கவும். மாறாத கிடைமட்ட ஆயத்தொலையைப் பெறப்பட்ட மதிப்புக்குச் சமமாக அமைக்கவும்."
    },
    verify: {
      en: "The intersection satisfies both original equations. Its horizontal coordinate also satisfies the derived vertical line, regardless of vertical coordinate.",
      ta: "வெட்டுப்புள்ளி இரு மூலச் சமன்பாடுகளையும் நிறைவு செய்கிறது. அதன் கிடைமட்ட ஆயத்தொலை பெறப்பட்ட செங்குத்துக் கோட்டையும் நிறைவு செய்கிறது. செங்குத்து ஆயத்தொலை எந்த மதிப்பாகவும் இருக்கலாம்."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Find the intersection coordinates", ta: "வெட்டுப்புள்ளியின் ஆயத்தொலைகளைக் காணுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-5-example-5-37': {
    understand: {
      en: "A and B are on the tangent. The unknown contact point is where the radius from C meets that tangent at a right angle.",
      ta: "A, B தொடுகோட்டில் உள்ளன. C-இலிருந்து வரும் ஆரம் அந்தத் தொடுகோட்டைச் செங்கோணத்தில் சந்திக்கும் புள்ளியே தெரியாத தொடுபுள்ளி."
    },
    plan: {
      en: "Use A and B to write the tangent. Write the perpendicular through C using the negative reciprocal slope, then solve the two equations together.",
      ta: "A, B வழியாகச் செல்லும் தொடுகோட்டுச் சமன்பாட்டை எழுதுக. சாய்வின் குறியெதிர்த் தலைகீழியைக் கொண்டு C வழிச் செல்லும் செங்குத்துக் கோட்டை எழுதுக. இரு சமன்பாடுகளையும் ஒருங்கே தீர்க்கவும்."
    },
    verify: {
      en: "The proposed contact point has both coordinates 2.5, so their sum is 5 and difference zero. It satisfies both lines. The two directions are perpendicular as shown in the figure.",
      ta: "பெறப்பட்ட தொடுபுள்ளியின் இரு ஆயத்தொலைகளும் 2.5. அவற்றின் கூட்டுத்தொகை 5, வேறுபாடு பூச்சியம். புள்ளி இரு கோடுகளையும் நிறைவு செய்கிறது. படத்தில் உள்ளபடி இரு திசைகளும் செங்குத்தானவை."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Find the tangent through A and B", ta: "A, B வழிச் செல்லும் தொடுகோட்டைக் காணுதல்" } },
      { indexes: [2], marks: 2 },
      { indexes: [3, 4], marks: 2 }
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
  'c10-5-ex5-3-q1-i': {
    understand: {
      en: "The requested line is horizontal and passes through the midpoint, not through either given endpoint.",
      ta: "கேட்கப்பட்ட கிடைமட்டக் கோடு தரப்பட்ட இரு முனைகளில் எதன் வழியாகவும் செல்லாமல், அவற்றின் நடுப்புள்ளி வழியாகச் செல்கிறது."
    },
    plan: {
      en: "Average the corresponding endpoint coordinates, then set the vertical coordinate of the entire line to the midpoint's vertical coordinate.",
      ta: "ஒத்த முனை ஆயத்தொலைகளின் சராசரியைக் காண்க. பின்னர் கோட்டின் செங்குத்து ஆயத்தொலை முழுவதும் நடுப்புள்ளியின் செங்குத்து ஆயத்தொலைக்குச் சமம் என அமைக்கவும்."
    },
    verify: {
      en: "The two vertical coordinates −5 and 2 average to negative three halves. A line at that fixed height is parallel to the horizontal axis.",
      ta: "−5, 2 என்ற செங்குத்து ஆயத்தொலைகளின் சராசரி −1.5. அந்த உயரம் மாறாததால் கோடு கிடைமட்ட அச்சுக்கு இணையாகும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the midpoint", ta: "நடுப்புள்ளியைக் காணுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q1-ii': {
    understand: {
      en: "A line parallel to the vertical axis keeps its horizontal coordinate fixed. Here that coordinate comes from the midpoint.",
      ta: "செங்குத்து அச்சுக்கு இணையான கோட்டின் கிடைமட்ட ஆயத்தொலை மாறாது. இங்கு அந்த ஆயத்தொலை நடுப்புள்ளியிலிருந்து கிடைக்கும்."
    },
    plan: {
      en: "Average the coordinates and write the line with horizontal coordinate equal to the midpoint's horizontal coordinate.",
      ta: "ஆயத்தொலைகளின் சராசரியைக் கண்டறிக. நடுப்புள்ளியின் கிடைமட்ட ஆயத்தொலைக்கு சமமான கிடைமட்ட ஆயத்தொலையைக் கொண்ட கோட்டை எழுதுக."
    },
    verify: {
      en: "The midpoint's horizontal coordinate is 2.5. Substituting it into the proposed equation gives zero for any vertical coordinate.",
      ta: "நடுப்புள்ளியின் கிடைமட்ட ஆயத்தொலை 2.5. அதனைக் கிடைத்த சமன்பாட்டில் பிரதியிட, எந்தச் செங்குத்து ஆயத்தொலைக்கும் பூச்சியம் கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the midpoint", ta: "நடுப்புள்ளியைக் காணுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q2': {
    understand: {
      en: "The slope, inclination and vertical intercept are three features of the same line.",
      ta: "சாய்வு, சாய்வுக்கோணம், செங்குத்து வெட்டுத்துண்டு ஆகியவை ஒரே கோட்டின் மூன்று பண்புகள்."
    },
    plan: {
      en: "Isolate the vertical coordinate to read the slope and intercept. Then use the slope as the tangent of the inclination.",
      ta: "செங்குத்து ஆயத்தொலையைத் தனியே எழுதி சாய்வையும் வெட்டுத்துண்டையும் காண்க. சாய்வைச் சாய்வுக்கோணத்தின் டேஞ்சன்டாகப் பயன்படுத்துக."
    },
    verify: {
      en: "At horizontal coordinate zero the original equation gives vertical coordinate 2.5. Increasing the horizontal coordinate by one raises the vertical coordinate by one, confirming inclination 45 degrees.",
      ta: "கிடைமட்ட ஆயத்தொலை பூச்சியம் எனில் மூலச் சமன்பாட்டில் செங்குத்து ஆயத்தொலை 2.5. கிடைமட்ட ஆயத்தொலை ஒன்றால் அதிகரிக்கும்போது செங்குத்து ஆயத்தொலையும் ஒன்றால் அதிகரிக்கும். எனவே சாய்வுக்கோணம் 45 பாகை."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Write the equation in slope-intercept form", ta: "சமன்பாட்டைச் சாய்வு வெட்டுத்துண்டு வடிவில் எழுதுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-ex5-3-q3': {
    understand: {
      en: "The given intercept −3 is the vertical coordinate of the point where the line meets the vertical axis.",
      ta: "தரப்பட்ட −3 என்ற வெட்டுத்துண்டு, கோடு செங்குத்து அச்சைச் சந்திக்கும் புள்ளியின் செங்குத்து ஆயத்தொலை."
    },
    plan: {
      en: "Use the tangent of 30 degrees for the slope and put it with the intercept in slope-intercept form.",
      ta: "30 பாகையின் டேஞ்சன்டைச் சாய்வாக எடுத்துக்கொள்க. சாய்வு, வெட்டுத்துண்டு இரண்டையும் சாய்வு வெட்டுத்துண்டு வடிவில் இடுக."
    },
    verify: {
      en: "The equation contains (0, −3). An increase of a square root of three in the horizontal coordinate raises the vertical coordinate by one, as required by the tangent.",
      ta: "சமன்பாடு (0, −3) புள்ளியை நிறைவு செய்கிறது. கிடைமட்ட ஆயத்தொலை 3-இன் வர்க்கமூல அளவு அதிகரிக்கும்போது செங்குத்து ஆயத்தொலை ஒன்று அதிகரிக்கும். இது டேஞ்சன்ட் மதிப்புடன் பொருந்துகிறது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Convert inclination to slope", ta: "சாய்வுக்கோணத்திலிருந்து சாய்வைக் காணுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q4': {
    understand: {
      en: "The vertical-coordinate coefficient is nonzero. Therefore the line has a finite slope and a vertical-axis intercept.",
      ta: "செங்குத்து ஆயத்தொலையின் கெழு பூச்சியமல்ல. எனவே கோட்டின் சாய்வு வரையறுக்கப்படும். செங்குத்து அச்சில் வெட்டுத்துண்டும் கிடைக்கும்."
    },
    plan: {
      en: "Divide by the coefficient of the vertical coordinate. Rationalize the two resulting denominators by multiplying by the conjugate.",
      ta: "செங்குத்து ஆயத்தொலையின் கெழுவால் வகுக்கவும். கிடைத்த இரு பின்னங்களின் தொகுதி, பகுதியை இணைக் காரணியால் பெருக்கிப் பகுதியிலுள்ள வேரை நீக்கவும்."
    },
    verify: {
      en: "The coefficient used as divisor is negative, so the slope is positive and the intercept is negative. At horizontal coordinate zero the intercept times that divisor returns 3.",
      ta: "வகுத்த கெழு குறை எண். எனவே சாய்வு மிகை, வெட்டுத்துண்டு குறை. கிடைமட்ட ஆயத்தொலை பூச்சியம் எனில் அந்தக் கெழுவையும் வெட்டுத்துண்டையும் பெருக்க 3 கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Isolate the vertical coordinate", ta: "செங்குத்து ஆயத்தொலையைத் தனியாக்குதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-ex5-3-q5': {
    understand: {
      en: "The unknown a is the slope of the second line. Its constant term changes where it crosses the vertical axis.",
      ta: "தெரியாத a என்பது இரண்டாம் கோட்டின் சாய்வு. அதன் மாறா உறுப்பு செங்குத்து அச்சைச் சந்திக்கும் இடத்தைக் குறிக்கிறது."
    },
    plan: {
      en: "Find the first slope from its given points. For the second slope use the negative reciprocal, since the lines are perpendicular.",
      ta: "தரப்பட்ட புள்ளிகளிலிருந்து முதற்கோட்டின் சாய்வைக் காண்க. கோடுகள் செங்குத்தாக இருப்பதால் இரண்டாம் சாய்விற்குக் குறியெதிர்த் தலைகீழியைப் பயன்படுத்துக."
    },
    verify: {
      en: "The directed changes of the first line are (10, 2). A direction (1, −5) for the second line has zero dot product with it.",
      ta: "முதற்கோட்டின் திசை மாற்றங்கள் (10, 2). இரண்டாம் கோட்டின் (1, −5) திசையுடன் ஒத்த உறுப்புகளைப் பெருக்கிக் கூட்டினால் பூச்சியம் கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Calculate the slope of the known line", ta: "தெரிந்த கோட்டின் சாய்வைக் கணக்கிடுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q6': {
    understand: {
      en: "The given foot is a point on the required line. The inclination specifies the line's direction.",
      ta: "தரப்பட்ட அடிப்புள்ளி கேட்கப்பட்ட கோட்டில் உள்ளது. சாய்வுக்கோணம் கோட்டின் திசையைக் குறிக்கிறது."
    },
    plan: {
      en: "Use the tangent of the inclination to find the slope. Substitute the slope and foot coordinates in the point-slope equation.",
      ta: "சாய்வுக்கோணத்தின் டேஞ்சன்டைக் கொண்டு சாய்வைக் காண்க. சாய்வையும் அடிப்புள்ளியின் ஆயத்தொலைகளையும் புள்ளிச் சாய்வு வடிவில் பிரதியிடுக."
    },
    verify: {
      en: "The proposed line contains (19, 3). It rises one unit for each unit to the right, as a 45-degree inclination requires.",
      ta: "கிடைத்த கோடு (19, 3) வழிச் செல்கிறது. 45 பாகைச் சாய்வுக்கோணத்திற்குரியதாக வலப்புறம் ஓர் அலகு நகரும்போது உயரம் ஓர் அலகு கூடுகிறது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Write a point-slope equation", ta: "புள்ளிச் சாய்வு வடிவில் சமன்பாட்டை எழுதுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q7-i': {
    understand: {
      en: "The line goes through two distinct points with fractional coordinates. Keep the fractions exact.",
      ta: "கோடு பின்ன ஆயத்தொலைகள் கொண்ட இரு வெவ்வேறு புள்ளிகள் வழிச் செல்கிறது. பின்னங்களைத் தோராயமாக்காமல் பயன்படுத்துக."
    },
    plan: {
      en: "Find the slope with a common denominator in each difference. Substitute either point and clear all fractions.",
      ta: "ஒவ்வொரு வேறுபாட்டிலும் பொதுப் பகுதியைப் பயன்படுத்திச் சாய்வைக் காண்க. ஒரு புள்ளியைப் பிரதியிட்டுப் பின்னங்களை நீக்குக."
    },
    verify: {
      en: "Substitution gives zero at both points. The first gives 32 minus 10 minus 22, and the second gives −8 plus 30 minus 22.",
      ta: "இரு புள்ளிகளையும் பிரதியிடும்போது பூச்சியம் கிடைக்கும். முதற்புள்ளிக்கு 32-இலிருந்து 10, 22 கழிகின்றன. இரண்டாம் புள்ளிக்கு −8 உடன் 30 கூட்டப்பட்டு 22 கழிக்கப்படுகிறது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Calculate the slope from the fractional coordinates", ta: "பின்ன ஆயத்தொலைகளிலிருந்து சாய்வைக் கணக்கிடுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q7-ii': {
    understand: {
      en: "From the first point to the second, both horizontal and vertical changes are negative.",
      ta: "முதற்புள்ளியிலிருந்து இரண்டாம் புள்ளிக்குக் கிடைமட்ட, செங்குத்து மாற்றங்கள் இரண்டும் குறை எண்கள்."
    },
    plan: {
      en: "Use the same coordinate order so the two negative differences produce a positive slope. Substitute the first point to determine the line.",
      ta: "இரு குறை வேறுபாடுகள் மிகைச் சாய்வைத் தருமாறு ஆயத்தொலைகளை ஒரே வரிசையில் கழிக்கவும். கோட்டைக் காண முதற்புள்ளியைப் பிரதியிடுக."
    },
    verify: {
      en: "At (2, 3), substitution gives 8 minus 27 plus 19. At (−7, −1), it gives −28 plus 9 plus 19. Both are zero.",
      ta: "(2, 3) இல் பிரதியிட 8-இலிருந்து 27 கழித்து 19 சேர்கிறது. (−7, −1) இல் −28 உடன் 9, 19 சேர்கின்றன. இரண்டிலும் மதிப்பு பூச்சியம்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Calculate the slope from the two points", ta: "இரு புள்ளிகளிலிருந்து சாய்வைக் கணக்கிடுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q8': {
    understand: {
      en: "In an unobstructed plane the shortest path is the straight segment between the cat and the bottle. We need the equation of its supporting line.",
      ta: "தடையற்ற தளத்தில் பூனையையும் புட்டியையும் இணைக்கும் நேர்கோட்டுத்துண்டே மிகக்குறைந்த தொலைவு. அத்துண்டு அமைந்துள்ள கோட்டின் சமன்பாடு தேவை."
    },
    plan: {
      en: "Use the vertical and horizontal displacements between the two points to get slope. Then substitute either endpoint.",
      ta: "இரு புள்ளிகளுக்கிடையிலான செங்குத்து, கிடைமட்ட இடப்பெயர்ச்சிகளைக் கொண்டு சாய்வைக் காண்க. பின்னர் ஏதாவது ஒரு முனையைப் பிரதியிடுக."
    },
    verify: {
      en: "The two specified endpoints each satisfy the proposed line's equation, so the straight segment joining them lies on it.",
      ta: "தரப்பட்ட இரு புள்ளிகளும் கிடைத்த கோட்டின் சமன்பாட்டை நிறைவு செய்கின்றன. எனவே அவற்றை இணைக்கும் நேர்கோட்டுத்துண்டு அக்கோட்டில் உள்ளது."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the direction of the direct path", ta: "நேரடிப் பாதையின் திசையைக் காணுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q9-i': {
    understand: {
      en: "The median from A meets the opposite side at its midpoint. It does not in general meet that side at a right angle.",
      ta: "A-இலிருந்து வரும் நடுக்கோடு எதிர்ப்பக்கத்தை அதன் நடுப்புள்ளியில் சந்திக்கும். பொதுவாக அது அப்பக்கத்திற்குச் செங்குத்தாக இருக்க வேண்டியதில்லை."
    },
    plan: {
      en: "Average B and C, then use the midpoint and A as the two points defining the line.",
      ta: "B, C ஆயத்தொலைகளின் சராசரியை எடுக்கவும். கிடைத்த நடுப்புள்ளி, A ஆகியவற்றைக் கொண்டு நேர்க்கோட்டின் சமன்பாட்டைக் காண்க."
    },
    verify: {
      en: "Substituting A and (−2, 4) into the final equation gives zero both times. The latter point is equally far from B and C along their segment.",
      ta: "இறுதிச் சமன்பாட்டில் A, (−2, 4) ஆகிய இரு புள்ளிகளையும் பிரதியிடும்போது பூச்சியம் கிடைக்கும். இரண்டாம் புள்ளி BC கோட்டுத்துண்டில் B, C இரண்டிலிருந்தும் சம தொலைவில் உள்ளது."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the opposite side's midpoint", ta: "எதிர்ப்பக்கத்தின் நடுப்புள்ளியைக் காணுதல்" } },
      { indexes: [1], marks: 3 }
    ]
  },
  'c10-5-ex5-3-q9-ii': {
    understand: {
      en: "The altitude from A has the same starting point as the median but must be perpendicular to side BC.",
      ta: "A-இன் குத்துக்கோடு நடுக்கோட்டைப் போல A-இல் தொடங்கும். ஆனால் அது BC பக்கத்திற்குச் செங்குத்தாக அமைய வேண்டும்."
    },
    plan: {
      en: "Find the slope of BC and use its negative reciprocal for the altitude. Substitute A in the point-slope form.",
      ta: "BC-இன் சாய்வைக் கண்டறிந்து அதன் குறியெதிர்த் தலைகீழியைக் குத்துக்கோட்டின் சாய்வாகக் கொள்ளவும். A-ஐப் புள்ளிச் சாய்வு வடிவில் பிரதியிடுக."
    },
    verify: {
      en: "The proposed line contains (6, 2). Its slope times the slope of BC gives −1, confirming the required perpendicular direction.",
      ta: "கிடைத்த கோடு (6, 2) வழியாகச் செல்கிறது. அதன் சாய்வையும் BC-இன் சாய்வையும் பெருக்கினால் −1. எனவே செங்குத்துத் திசை உறுதியாகிறது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the slope of the opposite side", ta: "எதிர்ப்பக்கத்தின் சாய்வைக் காணுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-ex5-3-q10': {
    understand: {
      en: "The direction is set by the given slope. The point fixes the location of the line.",
      ta: "தரப்பட்ட சாய்வு கோட்டின் திசையை நிர்ணயிக்கிறது. புள்ளி கோட்டின் இடத்தை நிர்ணயிக்கிறது."
    },
    plan: {
      en: "Write the vertical difference from 2 as the given slope times the horizontal difference from −1. Multiply by four to clear the denominator.",
      ta: "2-இலிருந்து உள்ள செங்குத்து வேறுபாட்டை, −1-இலிருந்து உள்ள கிடைமட்ட வேறுபாட்டுக்கும் தரப்பட்ட சாய்வுக்கும் பெருக்கலாக எழுதுக. பகுதியை நீக்க நான்கால் பெருக்கவும்."
    },
    verify: {
      en: "Substitution of (−1, 2) gives −5 plus 8 minus 3, which is zero. Isolating the vertical coordinate recovers the given slope.",
      ta: "(−1, 2)-ஐப் பிரதியிட்டால் −5 உடன் 8 கூட்டி 3-ஐக் கழித்த மதிப்பு பூச்சியம். செங்குத்து ஆயத்தொலையைத் தனியே எழுதினால் தரப்பட்ட சாய்வு மீண்டும் கிடைக்கும்."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0], marks: 1, title: { en: "Substitute in the point-slope form", ta: "புள்ளிச் சாய்வு வடிவில் பிரதியிடுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q11-i': {
    understand: {
      en: "The model gives a fraction of the song still to download. A fraction alone does not give a size measured in megabytes.",
      ta: "மாதிரிச் சமன்பாடு பதிவிறக்கப்பட வேண்டிய மீதிப் பங்கைக் குறிக்கிறது. அந்தப் பங்கு மட்டும் மெகாபைட்டில் அளக்கும் கோப்பின் அளவைத் தராது."
    },
    plan: {
      en: "Set time to zero for the initial fraction. Then test whether different total sizes can have the same fraction remaining at every time.",
      ta: "தொடக்கப் பங்கைக் காண நேரத்தைப் பூச்சியமாகப் பிரதியிடுக. பின்னர் வெவ்வேறு மொத்த அளவுகளுக்குக் கூட ஒவ்வொரு நேரத்திலும் அதே மீதிப் பங்கு இருக்க முடியுமா எனச் சோதிக்கவும்."
    },
    verify: {
      en: "At five seconds a 2 MB file would have 1 MB left; a 4 MB file would have 2 MB left. Both are half complete and match the same model, establishing that the total is undetermined.",
      ta: "ஐந்து வினாடிகளில் 2 மெகாபைட் கோப்பில் 1 மெகாபைட் மீதம் இருக்கும். 4 மெகாபைட் கோப்பில் 2 மெகாபைட் மீதம் இருக்கும். இரண்டிலும் பாதி பதிவிறக்கப்பட்டுள்ளது. இரண்டும் ஒரே மாதிரிக்குப் பொருந்துவதால் மொத்த அளவைத் தீர்மானிக்க முடியாது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Interpret the initial value as a fraction", ta: "தொடக்க மதிப்பைப் பின்னமாக விளக்குதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q11-ii': {
    understand: {
      en: "Three quarters downloaded means only one quarter remains. The equation uses the remaining fraction.",
      ta: "நான்கில் மூன்று பங்கு பதிவிறக்கப்பட்டால் நான்கில் ஒரு பங்கு மீதம். சமன்பாடு மீதிப் பங்கைப் பயன்படுத்துகிறது."
    },
    plan: {
      en: "Substitute 0.25 for the fraction, then rearrange the linear equation to find elapsed seconds.",
      ta: "மீதிப் பங்கிற்கு 0.25-ஐப் பிரதியிடுக. நேரியல் சமன்பாட்டை மாற்றி எழுதி கடந்த வினாடிகளைக் காண்க."
    },
    verify: {
      en: "At 7.5 seconds the equation gives 1 minus 0.75, leaving 0.25. The downloaded fraction is therefore 0.75.",
      ta: "7.5 வினாடிகளில் சமன்பாடு 1-இலிருந்து 0.75-ஐக் கழித்த 0.25-ஐத் தருகிறது. எனவே பதிவிறக்கப்பட்ட பங்கு 0.75."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Convert downloaded percentage to remaining fraction", ta: "பதிவிறக்கச் சதவீதத்தை மீதிப் பங்காக மாற்றுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q11-iii': {
    understand: {
      en: "The download is complete when no part of the song remains.",
      ta: "பாடலில் எப்பகுதியும் பதிவிறக்கப்படாமல் மீதமில்லாத போது பதிவிறக்கம் நிறைவடைகிறது."
    },
    plan: {
      en: "Set the remaining fraction equal to zero in the equation and solve for elapsed time.",
      ta: "சமன்பாட்டில் மீதிப் பங்கைப் பூச்சியத்திற்குச் சமப்படுத்திக் கடந்த நேரத்தைக் காண்க."
    },
    verify: {
      en: "At 10 seconds the equation gives zero. The model describes the download only up to completion.",
      ta: "10 வினாடிகளில் சமன்பாடு பூச்சியத்தைத் தருகிறது. பதிவிறக்கம் நிறைவடையும் வரையிலான நேரத்திற்கே மாதிரி பொருந்தும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Set the remaining fraction to zero", ta: "மீதிப் பங்கைப் பூச்சியமாக அமைத்தல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q12-i': {
    understand: {
      en: "The line crosses the horizontal axis at positive 4 and the vertical axis at negative 6.",
      ta: "கோடு கிடைமட்ட அச்சை மிகை 4-இலும் செங்குத்து அச்சைக் குறை 6-இலும் சந்திக்கிறது."
    },
    plan: {
      en: "Divide each coordinate by its matching nonzero intercept and set their sum to one. Multiply through by 12 to clear the denominators.",
      ta: "ஒவ்வொரு ஆயத்தொலையையும் அதற்குரிய பூச்சியமற்ற வெட்டுத்துண்டால் வகுத்து கூட்டுத்தொகையை ஒன்றுக்குச் சமப்படுத்துக. பகுதிகளை நீக்க 12-ஆல் பெருக்கவும்."
    },
    verify: {
      en: "Both (4, 0) and (0, −6) make the proposed equation zero, confirming both intercepts.",
      ta: "(4, 0), (0, −6) ஆகிய இரு புள்ளிகளும் கிடைத்த சமன்பாட்டைப் பூச்சியமாக்குகின்றன. இரு வெட்டுத்துண்டுகளும் உறுதியாகின்றன."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0], marks: 1, title: { en: "Write the intercept form", ta: "வெட்டுத்துண்டு வடிவை எழுதுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q12-ii': {
    understand: {
      en: "The horizontal intercept is negative. The vertical intercept is three quarters.",
      ta: "கிடைமட்ட வெட்டுத்துண்டு குறை எண். செங்குத்து வெட்டுத்துண்டு நான்கில் மூன்று பங்கு."
    },
    plan: {
      en: "Use the intercept form and convert division by three quarters to multiplication by four thirds. Clear the remaining denominators.",
      ta: "வெட்டுத்துண்டு வடிவைப் பயன்படுத்துக. நான்கில் மூன்றால் வகுப்பதற்குப் பதிலாக மூன்றில் நான்கால் பெருக்குக. எஞ்சிய பகுதிகளை நீக்கவும்."
    },
    verify: {
      en: "At (−5, 0) the first term in the final equation is −15. For the vertical intercept its vertical term is also −15. The constant 15 cancels each exactly.",
      ta: "(−5, 0) இல் இறுதிச் சமன்பாட்டின் முதல் உறுப்பு −15. செங்குத்து வெட்டுத்துண்டில் செங்குத்து உறுப்பு −15. இரண்டிலும் மாறா உறுப்பு 15 அவற்றை நீக்குகிறது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Write the intercept form with a fractional intercept", ta: "பின்ன வெட்டுத்துண்டைக் கொண்ட வெட்டுத்துண்டு வடிவை எழுதுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q13-i': {
    understand: {
      en: "An axis intercept is found where the other coordinate is zero.",
      ta: "ஓர் அச்சின் வெட்டுத்துண்டைக் காண மற்ற ஆயத்தொலையைப் பூச்சியமாக்க வேண்டும்."
    },
    plan: {
      en: "Rearrange the equation so the constant is alone on one side. Divide by it, then read both intercepts from the denominators.",
      ta: "மாறா உறுப்பு ஒரு பக்கத்தில் தனியாக அமையுமாறு சமன்பாட்டை மாற்றுக. அதனால் வகுத்துப் பகுதிகளிலிருந்து இரு வெட்டுத்துண்டுகளையும் காண்க."
    },
    verify: {
      en: "At vertical coordinate zero the horizontal coordinate is 2. At horizontal coordinate zero the vertical coordinate is −3.",
      ta: "செங்குத்து ஆயத்தொலை பூச்சியம் எனில் கிடைமட்ட ஆயத்தொலை 2. கிடைமட்ட ஆயத்தொலை பூச்சியம் எனில் செங்குத்து ஆயத்தொலை −3."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Show the intercept form and read both values", ta: "வெட்டுத்துண்டு வடிவிலிருந்து இரு மதிப்புகளையும் காணுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q13-ii': {
    understand: {
      en: "Both intercepts can be negative because they are signed coordinates, not lengths.",
      ta: "வெட்டுத்துண்டுகள் குறியுள்ள ஆயத்தொலைகள் என்பதால் இரண்டும் குறை எண்களாக இருக்கலாம்."
    },
    plan: {
      en: "Move the constant and divide by its negative value to form a right-hand side of one. Retain both negative signs in the intercepts.",
      ta: "மாறா உறுப்பை மறுபக்கம் மாற்றி அதன் குறை மதிப்பால் வகுக்கவும். வலப்பக்கம் ஒன்று கிடைக்கும். இரு வெட்டுத்துண்டுகளின் குறைகளையும் தக்கவைக்கவும்."
    },
    verify: {
      en: "Substituting (−3, 0) gives −12 plus 12. Substituting (0, −4) also gives −12 plus 12. Both are zero.",
      ta: "(−3, 0)-ஐப் பிரதியிட −12 உடன் 12 சேர்கிறது. (0, −4)-ஐப் பிரதியிட்டாலும் −12 உடன் 12 சேர்கிறது. இரண்டும் பூச்சியம்."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0], marks: 1, title: { en: "Read the signed intercepts", ta: "குறியுடன் கூடிய வெட்டுத்துண்டுகளைக் காணுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-3-q14-i': {
    understand: {
      en: "The ratio fixes the relationship between the two nonzero intercepts, but their common scale is unknown.",
      ta: "விகிதம் பூச்சியமற்ற இரு வெட்டுத்துண்டுகளின் தொடர்பைத் தருகிறது. அவற்றின் பொது அளவுக்காரணி தெரியாது."
    },
    plan: {
      en: "Write the intercepts as two and five times a common scale. Insert the point (1, −4) into the intercept form to find that scale.",
      ta: "வெட்டுத்துண்டுகளை ஒரே அளவுக்காரணியின் இரு மடங்கு, ஐந்து மடங்கு என எழுதுக. அளவுக்காரணியைக் காண (1, −4)-ஐ வெட்டுத்துண்டு வடிவில் பிரதியிடுக."
    },
    verify: {
      en: "The equation passes through (1, −4) and gives intercepts −0.6 and −1.5, whose ratio is 2 to 5.",
      ta: "சமன்பாடு (1, −4) வழியாகச் செல்கிறது. வெட்டுத்துண்டுகள் −0.6, −1.5. அவற்றின் விகிதம் 2 : 5."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Model the two intercepts with one scale", ta: "ஒரே அளவுக்காரணியால் இரு வெட்டுத்துண்டுகளையும் எழுதுதல்" } },
      { indexes: [1, 2], marks: 2 }
    ]
  },
  'c10-5-ex5-3-q14-ii': {
    understand: {
      en: "In the chapter's intercept form, both axis intercepts are nonzero. Equal intercepts mean the two denominators are the same.",
      ta: "பாடநூலின் வெட்டுத்துண்டு வடிவில் இரு அச்சு வெட்டுத்துண்டுகளும் பூச்சியமல்ல. அவை சமமெனில் இரு பகுதிகளும் சமம்."
    },
    plan: {
      en: "Multiply the intercept form by their shared value. The passed-through point gives the sum of its two coordinates as the common intercept.",
      ta: "வெட்டுத்துண்டு வடிவைப் பொதுவான வெட்டுத்துண்டால் பெருக்கவும். கோடு வழியாகச் செல்லும் புள்ளியின் இரு ஆயத்தொலைகளின் கூட்டுத்தொகையே பொது வெட்டுத்துண்டு."
    },
    verify: {
      en: "The proposed equation contains (−8, 4), (−4, 0) and (0, −4). A line through the origin would have equal zero crossings, which the intercept form does not cover.",
      ta: "கிடைத்த சமன்பாடு (−8, 4), (−4, 0), (0, −4) ஆகியவற்றை நிறைவு செய்கிறது. ஆதிப்புள்ளி வழிக் கோடு இரு அச்சுகளையும் பூச்சியத்தில் வெட்டும். அந்நிலை வெட்டுத்துண்டு வடிவின் வரையறைக்குள் வராது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Solve for the shared nonzero intercept", ta: "சமமான பூச்சியமற்ற வெட்டுத்துண்டைக் காணுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-4-q1-i': {
    understand: {
      en: "The equation fixes the vertical coordinate and contains no horizontal-coordinate term.",
      ta: "சமன்பாடு செங்குத்து ஆயத்தொலையை நிலைநிறுத்துகிறது. கிடைமட்ட ஆயத்தொலை உறுப்பு இதில் இல்லை."
    },
    plan: {
      en: "Write zero as the coefficient of the horizontal coordinate. The slope is the negative ratio of this coefficient to the nonzero vertical coefficient.",
      ta: "கிடைமட்ட ஆயத்தொலையின் கெழுவாகப் பூச்சியத்தை எழுதுக. அந்தக் கெழுவையும் பூச்சியமல்லாத செங்குத்துக் கெழுவையும் வகுத்துக் குறியை மாற்றினால் சாய்வு கிடைக்கும்."
    },
    verify: {
      en: "Every point on the line has vertical coordinate 0.6. Any nonzero horizontal move has a vertical change of zero.",
      ta: "கோட்டின் ஒவ்வொரு புள்ளியிலும் செங்குத்து ஆயத்தொலை 0.6. கிடைமட்டமாக எவ்வளவு நகர்ந்தாலும் செங்குத்து மாற்றம் பூச்சியம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Identify the horizontal line", ta: "கிடைமட்டக் கோட்டைக் கண்டறிதல்" } }
    ]
  },
  'c10-5-ex5-4-q1-ii': {
    understand: {
      en: "The horizontal coordinate is fixed and the vertical coordinate can vary.",
      ta: "கிடைமட்ட ஆயத்தொலை மாறாது. செங்குத்து ஆயத்தொலை மாறலாம்."
    },
    plan: {
      en: "The coefficient of the vertical coordinate is zero, so do not divide by it. Read the equation as a vertical line.",
      ta: "செங்குத்து ஆயத்தொலையின் கெழு பூச்சியம். அதனால் வகுக்க இயலாது. சமன்பாடு ஒரு செங்குத்துக் கோட்டைக் குறிக்கிறது."
    },
    verify: {
      en: "Take any two points on the line with different vertical coordinates. Their horizontal difference is zero, so the slope is undefined.",
      ta: "கோட்டில் வெவ்வேறு செங்குத்து ஆயத்தொலைகளைக் கொண்ட இரு புள்ளிகளை எடுக்கவும். கிடைமட்ட வேறுபாடு பூச்சியம் என்பதால் சாய்வு வரையறுக்கப்படவில்லை."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Identify the vertical line", ta: "செங்குத்துக் கோட்டைக் கண்டறிதல்" } }
    ]
  },
  'c10-5-ex5-4-q2-i': {
    understand: {
      en: "The given equation already expresses the vertical coordinate in terms of the horizontal one.",
      ta: "தரப்பட்ட சமன்பாட்டில் செங்குத்து ஆயத்தொலை கிடைமட்ட ஆயத்தொலையின் மூலம் ஏற்கெனவே எழுதப்பட்டுள்ளது."
    },
    plan: {
      en: "Read the horizontal-coordinate coefficient as the slope. A parallel line keeps this coefficient and may have a different intercept.",
      ta: "கிடைமட்ட ஆயத்தொலையின் கெழுவே சாய்வு. இணைகோட்டில் இந்தக் கெழு மாறாது. வெட்டுத்துண்டு வேறாக இருக்கலாம்."
    },
    verify: {
      en: "For a run of ten units the given line rises seven. Another line with that same rise for the same run has the same direction.",
      ta: "கிடைமட்ட மாற்றம் பத்து அலகுகள் எனில் தரப்பட்ட கோட்டின் உயர்வு ஏழு. அதே கிடைமட்ட மாற்றத்திற்கு அதே உயர்வு கொண்ட மற்றொரு கோடும் அதே திசையில் அமையும்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Retain the given slope", ta: "தரப்பட்ட சாய்வைத் தக்கவைத்தல்" } }
    ]
  },
  'c10-5-ex5-4-q2-ii': {
    understand: {
      en: "A fixed horizontal coordinate describes a vertical line, even when the coordinate is negative.",
      ta: "கிடைமட்ட ஆயத்தொலை மாறாத கோடு செங்குத்தானது. அந்த ஆயத்தொலை குறை எண்ணாக இருந்தாலும் இது பொருந்தும்."
    },
    plan: {
      en: "A right-angle turn from the vertical direction gives the horizontal direction. The resulting slope is zero.",
      ta: "செங்குத்துத் திசையிலிருந்து செங்கோண அளவு திரும்பினால் கிடைமட்டத் திசை கிடைக்கும். அதன் சாய்வு பூச்சியம்."
    },
    verify: {
      en: "A horizontal line keeps the vertical coordinate unchanged and meets the given line at a right angle.",
      ta: "கிடைமட்டக் கோட்டில் செங்குத்து ஆயத்தொலை மாறாது. அது தரப்பட்ட கோட்டைச் செங்கோணத்தில் சந்திக்கும்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Identify the perpendicular direction", ta: "செங்குத்துத் திசையைக் கண்டறிதல்" } }
    ]
  },
  'c10-5-ex5-4-q3-i': {
    understand: {
      en: "Both vertical-coordinate coefficients are nonzero. Compare the directions independently of the intercepts.",
      ta: "இரு செங்குத்து ஆயத்தொலைக் கெழுக்களும் பூச்சியமல்ல. வெட்டுத்துண்டுகளைச் சாராமல் திசைகளை ஒப்பிடுக."
    },
    plan: {
      en: "Find the slope of each line by dividing the negative horizontal coefficient by the vertical coefficient. Equal slopes indicate parallel directions.",
      ta: "எதிர்க்குறியிட்ட கிடைமட்டக் கெழுவைச் செங்குத்துக் கெழுவால் வகுத்து ஒவ்வொரு சாய்வையும் காண்க. சமச் சாய்வுகள் இணைத் திசைகளைக் குறிக்கும்."
    },
    verify: {
      en: "After doubling the first equation, its two variable coefficients match the second but its constant differs. The parallel lines are distinct.",
      ta: "முதற் சமன்பாட்டை இருமடங்காக்க அதன் இரு மாறிக் கெழுக்களும் இரண்டாம் சமன்பாட்டுடன் பொருந்தும். மாறா உறுப்பு வேறுபடுகிறது. எனவே அவை வெவ்வேறு இணைகோடுகள்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Calculate both slopes", ta: "இரு சாய்வுகளையும் கணக்கிடுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-4-q3-ii': {
    understand: {
      en: "The sign of the vertical coefficient differs between the two lines. This changes the sign of the slope calculation.",
      ta: "இரு கோடுகளின் செங்குத்து ஆயத்தொலைக் கெழுக்கள் எதிரெதிர் குறிகளுடன் உள்ளன. சாய்வைக் கணக்கிடும்போது அந்தக் குறிகளைக் கவனிக்க வேண்டும்."
    },
    plan: {
      en: "Read both slopes, then multiply them. A product of negative one shows the lines are perpendicular.",
      ta: "இரு சாய்வுகளையும் கண்டு அவற்றைப் பெருக்குக. பெருக்கற்பலன் −1 எனில் கோடுகள் செங்குத்தானவை."
    },
    verify: {
      en: "Direction changes of (23, −5) and (5, 23) give equal products with opposite signs, so their dot product is zero.",
      ta: "(23, −5), (5, 23) ஆகிய திசை மாற்றங்களின் ஒத்த உறுப்புப் பெருக்கல்கள் சம மதிப்பில் எதிர்க்குறி கொண்டவை. அவற்றின் கூட்டுத்தொகை பூச்சியம்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Calculate the slopes and test their product", ta: "சாய்வுகளைக் கணக்கிட்டு அவற்றின் பெருக்கற்பலனைச் சோதித்தல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-4-q4': {
    understand: {
      en: "The first line's slope depends on p, while the second slope is fixed and nonzero.",
      ta: "முதற்கோட்டின் சாய்வு p-ஐப் பொறுத்தது. இரண்டாம் கோட்டின் சாய்வு நிலையானதும் பூச்சியமல்லாததும் ஆகும்."
    },
    plan: {
      en: "Read both horizontal-coordinate coefficients after isolating the vertical coordinates. Set the product of the two slopes to −1 and solve.",
      ta: "இரு சமன்பாடுகளிலும் செங்குத்து ஆயத்தொலைகளைத் தனியே எழுதி, கிடைமட்டக் கெழுக்களைக் காண்க. இரு சாய்வுகளின் பெருக்கற்பலனை −1 என அமைத்துத் தீர்க்கவும்."
    },
    verify: {
      en: "When p equals 4, the first slope is negative seven twelfths and the second is twelve sevenths. Their product is −1.",
      ta: "p-இன் மதிப்பு 4 எனில் முதல் சாய்வு பன்னிரண்டில் குறை ஏழு, இரண்டாம் சாய்வு ஏழில் பன்னிரண்டு. அவற்றின் பெருக்கற்பலன் −1."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0], marks: 1, title: { en: "Read the slope of each line", ta: "ஒவ்வொரு கோட்டின் சாய்வைக் காணுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-4-q5': {
    understand: {
      en: "Q and R determine the direction. P determines the location of the new parallel line.",
      ta: "Q, R புள்ளிகள் திசையை நிர்ணயிக்கின்றன. P புதிய இணைகோட்டின் இடத்தை நிர்ணயிக்கிறது."
    },
    plan: {
      en: "Find the slope from Q to R and use it with P in the point-slope equation. Clear the denominator to write standard form.",
      ta: "Q-இலிருந்து R-க்கான சாய்வைக் கண்டறிக. அதையும் P-ஐயும் புள்ளிச் சாய்வு வடிவில் பயன்படுத்துக. பகுதியை நீக்கிப் பொது வடிவில் எழுதுக."
    },
    verify: {
      en: "At P the left side is −15 plus 8 plus 7, which is zero. The equation's slope agrees with QR.",
      ta: "P-இல் இடப்பக்கம் −15 உடன் 8, 7 கூட்டிய மதிப்பான பூச்சியம். சமன்பாட்டின் சாய்வு QR-இன் சாய்வுடன் பொருந்துகிறது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the slope shared by the parallel lines", ta: "இணைகோடுகளின் பொதுச் சாய்வைக் காணுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-4-q6': {
    understand: {
      en: "The two given endpoints specify the original line, and the separate point specifies the requested line's location.",
      ta: "தரப்பட்ட இரு முனைப்புள்ளிகள் மூலக் கோட்டைக் குறிக்கின்றன. தனியாகத் தரப்பட்ட புள்ளி கேட்கப்பட்ட கோட்டின் இடத்தைக் குறிக்கிறது."
    },
    plan: {
      en: "Find the original slope and take its negative reciprocal. Use the resulting slope with the specified point.",
      ta: "மூலக் கோட்டின் சாய்வைக் கண்டறிந்து அதன் குறியெதிர்த் தலைகீழியை எடுக்கவும். கிடைத்த சாய்வைக் குறிப்பிட்ட புள்ளியுடன் பயன்படுத்துக."
    },
    verify: {
      en: "At (6, −2), the proposed equation gives 12 minus 10 minus 2. Its slope times that of the original line is −1.",
      ta: "(6, −2)-இல் கிடைத்த சமன்பாடு 12-இலிருந்து 10, 2 ஆகியவற்றைக் கழித்த மதிப்பைத் தருகிறது. அதன் சாய்வையும் மூலக் கோட்டின் சாய்வையும் பெருக்கினால் −1."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Calculate the perpendicular slope", ta: "செங்குத்துக் கோட்டின் சாய்வைக் கணக்கிடுதல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-ex5-4-q7': {
    understand: {
      en: "The altitude from A must be perpendicular to BC. The altitude from B must be perpendicular to AC.",
      ta: "A-இன் குத்துக்கோடு BC-க்குச் செங்குத்தாக வேண்டும். B-இன் குத்துக்கோடு AC-க்குச் செங்குத்தாக வேண்டும்."
    },
    plan: {
      en: "Find the slopes of BC and AC and take their negative reciprocals. Use A with the first new slope and B with the second.",
      ta: "BC, AC ஆகியவற்றின் சாய்வுகளைக் கண்டு அவற்றின் குறியெதிர்த் தலைகீழிகளை எடுக்கவும். முதல் புதிய சாய்வுடன் A-ஐயும் இரண்டாம் சாய்வுடன் B-ஐயும் பயன்படுத்துக."
    },
    verify: {
      en: "A and B satisfy their respective equations. The corresponding pairs of perpendicular slopes each multiply to −1.",
      ta: "A, B ஆகிய புள்ளிகள் அவற்றுக்குரிய சமன்பாடுகளை நிறைவு செய்கின்றன. ஒவ்வொரு செங்குத்துச் சாய்வுச் சோடியின் பெருக்கற்பலனும் −1."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the altitude direction through A", ta: "A வழிச் செல்லும் குத்துக்கோட்டின் திசையைக் காணுதல்" } },
      { indexes: [1], marks: 3 }
    ]
  },
  'c10-5-ex5-4-q8': {
    understand: {
      en: "The perpendicular bisector must meet the segment at its midpoint and form a right angle.",
      ta: "செங்குத்து இருசமவெட்டி கோட்டுத்துண்டை அதன் நடுப்புள்ளியில் செங்கோணத்தில் சந்திக்க வேண்டும்."
    },
    plan: {
      en: "Average the two endpoints to locate the midpoint. Take the negative reciprocal of the segment slope and use it with that midpoint.",
      ta: "இரு முனைகளின் சராசரியைக் கொண்டு நடுப்புள்ளியைக் காண்க. கோட்டுத்துண்டின் சாய்வின் குறியெதிர்த் தலைகீழியை அந்த நடுப்புள்ளியுடன் பயன்படுத்துக."
    },
    verify: {
      en: "The midpoint (1, −1) satisfies the new equation. The two slopes are negative reciprocals, confirming both conditions.",
      ta: "நடுப்புள்ளி (1, −1) புதிய சமன்பாட்டை நிறைவு செய்கிறது. இரு சாய்வுகளும் குறியெதிர்த் தலைகீழிகள். இரு நிபந்தனைகளும் நிறைவேறுகின்றன."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the midpoint and the segment slope", ta: "நடுப்புள்ளியையும் கோட்டுத்துண்டின் சாய்வையும் காணுதல்" } },
      { indexes: [1], marks: 3 }
    ]
  },
  'c10-5-ex5-4-q9': {
    understand: {
      en: "The required line is parallel to the third line and must contain the intersection of the first two.",
      ta: "கேட்கப்பட்ட கோடு மூன்றாம் கோட்டுக்கு இணையாகவும் முதல் இரு கோடுகளின் வெட்டுப்புள்ளி வழியாகவும் செல்ல வேண்டும்."
    },
    plan: {
      en: "Eliminate the vertical coordinate from the first two equations. For the new line, keep the third line's variable coefficients and find the new constant.",
      ta: "முதல் இரு சமன்பாடுகளிலிருந்து செங்குத்து ஆயத்தொலையை நீக்குக. புதிய கோட்டிற்கு மூன்றாம் கோட்டின் மாறிக் கெழுக்களைத் தக்கவைத்து புதிய மாறா உறுப்பைக் காண்க."
    },
    verify: {
      en: "The point (1, 1) satisfies the first two equations and the derived one. Matching variable coefficients gives the required parallel direction.",
      ta: "(1, 1) முதல் இரு சமன்பாடுகளையும் பெறப்பட்ட சமன்பாட்டையும் நிறைவு செய்கிறது. ஒரே மாறிக் கெழுக்கள் தேவையான இணைத் திசையைத் தருகின்றன."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the intersection the new line passes through", ta: "புதிய கோடு வழிச் செல்லும் வெட்டுப்புள்ளியைக் காணுதல்" } },
      { indexes: [1], marks: 3 }
    ]
  },
  'c10-5-ex5-4-q10': {
    understand: {
      en: "The first two lines give the point. The third gives the perpendicularity requirement.",
      ta: "முதல் இரு கோடுகளும் புள்ளியைத் தருகின்றன. மூன்றாம் கோடு செங்குத்துத் திசைக்கான நிபந்தனையைத் தருகிறது."
    },
    plan: {
      en: "Eliminate the vertical coordinate to find the common point. Use the negative reciprocal slope of the third line and adjust the constant so the new line contains that point.",
      ta: "செங்குத்து ஆயத்தொலையை நீக்கிப் பொதுப்புள்ளியைக் காண்க. மூன்றாம் கோட்டின் சாய்வின் குறியெதிர்த் தலைகீழியைப் பயன்படுத்தி, புதிய கோடு அந்தப் புள்ளி வழிச் செல்லுமாறு மாறா உறுப்பை நிர்ணயிக்கவும்."
    },
    verify: {
      en: "At the intersection the final equation gives 112 plus 44 minus 156, which is zero. The final slope is negative seven quarters, perpendicular to the original slope of four sevenths.",
      ta: "வெட்டுப்புள்ளியில் இறுதிச் சமன்பாடு 112 உடன் 44 கூட்டி 156-ஐக் கழித்த பூச்சியத்தைத் தருகிறது. இறுதிச் சாய்வு நான்கில் குறை ஏழு. மூலச் சாய்வு ஏழில் நான்கிற்கு அது செங்குத்துச் சாய்வு."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the intersection by elimination", ta: "நீக்கல் முறையில் வெட்டுப்புள்ளியைக் காணுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-ex5-4-q11': {
    understand: {
      en: "There are two independent pairs of equations. Each pair supplies one endpoint of the required line.",
      ta: "இரண்டு தனித்த சமன்பாட்டுச் சோடிகள் உள்ளன. ஒவ்வொரு சோடியும் கேட்கப்பட்ட கோட்டிற்கு ஒரு புள்ளியைத் தருகிறது."
    },
    plan: {
      en: "Solve each pair, then form the line through the two distinct intersection points. Their horizontal difference is nonzero.",
      ta: "ஒவ்வொரு சோடியையும் தீர்த்து இரு வெவ்வேறு வெட்டுப்புள்ளிகள் வழியே செல்லும் கோட்டை அமைக்கவும். அவற்றின் கிடைமட்ட வேறுபாடு பூச்சியமல்ல."
    },
    verify: {
      en: "Substituting the two computed points gives zero in the final equation. Each point also satisfies both equations in its original pair.",
      ta: "கணக்கிட்ட இரு புள்ளிகளையும் இறுதிச் சமன்பாட்டில் பிரதியிடும்போது பூச்சியம் கிடைக்கும். ஒவ்வொரு புள்ளியும் அதற்குரிய மூலச் சோடியின் இரு சமன்பாடுகளையும் நிறைவு செய்கிறது."
    },
    stages: [
      { indexes: [0], marks: 3, title: { en: "Solve for both intersection points", ta: "இரு வெட்டுப்புள்ளிகளையும் காணுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-ex5-4-q12': {
    understand: {
      en: "The line must pass through the intersection of the two given lines and through the midpoint of the stated segment.",
      ta: "கோடு தரப்பட்ட இரு கோடுகளின் வெட்டுப்புள்ளி வழியாகவும் குறிப்பிட்ட கோட்டுத்துண்டின் நடுப்புள்ளி வழியாகவும் செல்ல வேண்டும்."
    },
    plan: {
      en: "Solve the simultaneous equations for the first point. Average the segment endpoints to get the second point and use the two-point form.",
      ta: "முதல் புள்ளிக்குச் சமன்பாடுகளை ஒருங்கே தீர்க்கவும். கோட்டுத்துண்டின் முனைப்புள்ளிகளின் சராசரியால் இரண்டாம் புள்ளியைப் பெற்று இருபுள்ளி வடிவைப் பயன்படுத்துக."
    },
    verify: {
      en: "At the intersection, four times the horizontal coordinate is 9 and the vertical term is zero. At midpoint (−1, 1), the terms give −4 plus 13 minus 9, also zero.",
      ta: "வெட்டுப்புள்ளியில் கிடைமட்ட ஆயத்தொலையின் நான்கு மடங்கு 9, செங்குத்து உறுப்பு பூச்சியம். நடுப்புள்ளி (−1, 1)-இல் −4 உடன் 13 கூட்டி 9 கழித்தாலும் பூச்சியம்."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the intersection and the midpoint", ta: "வெட்டுப்புள்ளியையும் நடுப்புள்ளியையும் காணுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-unit-q1': {
    understand: {
      en: "The outer figure is a rectangle, 6 units wide and 5 units tall. The four interior points are its side midpoints.",
      ta: "வெளி உருவம் 6 அலகுகள் அகலமும் 5 அலகுகள் உயரமும் கொண்ட செவ்வகம். உட்புற நான்கு புள்ளிகள் அதன் பக்க நடுப்புள்ளிகள்."
    },
    plan: {
      en: "Calculate the midpoints. Compare the four side lengths and test whether adjacent sides form a right angle. Equal side lengths alone do not imply a square.",
      ta: "நடுப்புள்ளிகளைக் கணக்கிடுக. நான்கு பக்க நீளங்களையும் ஒப்பிட்டு அடுத்தடுத்த பக்கங்கள் செங்கோணத்தில் சந்திக்கின்றனவா எனச் சோதிக்கவும். சமப் பக்க நீளங்கள் மட்டும் சதுரத்தை நிறுவாது."
    },
    verify: {
      en: "The diagonals are horizontal and vertical and bisect each other. They have lengths 6 and 5. The equal-sided parallelogram is a rhombus with unequal diagonals, so it cannot be a square or rectangle.",
      ta: "மூலைவிட்டங்கள் கிடைமட்டமாகவும் செங்குத்தாகவும் அமைந்து ஒன்றையொன்று இருசமமாக வெட்டுகின்றன. அவற்றின் நீளங்கள் 6, 5. சமப் பக்கங்களும் சமமற்ற மூலைவிட்டங்களும் கொண்ட இச்சாய்சதுரம் சதுரமோ செவ்வகமோ ஆகாது."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the four side midpoints", ta: "நான்கு பக்க நடுப்புள்ளிகளைக் காணுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-unit-q2': {
    understand: {
      en: "Two vertices are fixed. The unknown third point must lie on the given line and give area 5.",
      ta: "இரு முனைப்புள்ளிகள் நிலையானவை. தெரியாத மூன்றாம் புள்ளி தரப்பட்ட கோட்டில் அமைந்து பரப்பு 5-ஐத் தர வேண்டும்."
    },
    plan: {
      en: "Use the absolute value of the signed area, since no orientation is specified. Substitute the given relation between the coordinates and solve both signs.",
      ta: "சுற்றும் திசை குறிப்பிடப்படவில்லை. எனவே குறியுள்ள பரப்பின் தனிமதிப்பைப் பயன்படுத்துக. தரப்பட்ட ஆயத்தொலைத் தொடர்பைப் பிரதியிட்டு இரு குறிகளுக்கும் தீர்க்கவும்."
    },
    verify: {
      en: "Both points lie on the required line. Substitution gives signed double area 10 for the first and −10 for the second. Their ordinary areas are both 5.",
      ta: "இரு புள்ளிகளும் கேட்கப்பட்ட கோட்டில் உள்ளன. பிரதியிட்டால் குறியுள்ள இருமடங்குப் பரப்பு முதல் புள்ளிக்கு 10, இரண்டாம் புள்ளிக்கு −10. இரண்டுக்கும் சாதாரணப் பரப்பு 5."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Combine the area and line conditions", ta: "பரப்பு, கோடு ஆகிய நிபந்தனைகளை இணைத்தல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-unit-q3': {
    understand: {
      en: "Three distinct pairwise intersections would form the vertices of a triangle. The problem's lines may instead share one point.",
      ta: "சோடிவாரியான மூன்று வெவ்வேறு வெட்டுப்புள்ளிகள் ஒரு முக்கோணத்தின் முனைகளாகும். இங்கு தரப்பட்ட கோடுகள் ஒரே புள்ளியில் சந்திக்கக்கூடும்."
    },
    plan: {
      en: "Find the intersection of two lines, then substitute its coordinates into the third. If all three pass through that point, they enclose no region.",
      ta: "இரு கோடுகளின் வெட்டுப்புள்ளியைக் கண்டு அதன் ஆயத்தொலைகளை மூன்றாம் கோட்டில் பிரதியிடுக. மூன்றும் அப்புள்ளி வழியாகச் சென்றால் உள்ளே ஒரு பகுதியைச் சூழாது."
    },
    verify: {
      en: "Substituting (1, −1) produces zero in all three equations. The distinct slopes confirm three different lines that meet at a single point. The degenerate area is zero.",
      ta: "(1, −1)-ஐப் பிரதியிட்டால் மூன்று சமன்பாடுகளிலும் பூச்சியம் கிடைக்கும். வெவ்வேறு சாய்வுகளைக் கொண்ட மூன்று கோடுகளும் ஒரே புள்ளியில் சந்திக்கின்றன. மூடிய பகுதி இல்லாததால் பரப்பு பூச்சியம்."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find and test a common intersection", ta: "பொது வெட்டுப்புள்ளியைக் கண்டறிந்து சோதித்தல்" } },
      { indexes: [1], marks: 1 }
    ]
  },
  'c10-5-unit-q4': {
    understand: {
      en: "The vertical coordinate of B is unknown. The area formula is valid for the simple boundary formed by joining the named vertices.",
      ta: "B-இன் செங்குத்து ஆயத்தொலை தெரியாது. பெயரிட்ட முனைகளை இணைத்துக் கிடைக்கும் குறுக்கிடாத எல்லைக்கு பரப்புச் சூத்திரம் பொருந்தும்."
    },
    plan: {
      en: "Compute the signed difference and equate its magnitude to twice the area. For each algebraic value check whether the non-adjacent sides cross.",
      ta: "குறியுள்ள வேறுபாட்டைக் கணக்கிட்டு அதன் தனிமதிப்பைப் பரப்பின் இருமடங்கிற்குச் சமப்படுத்துக. கிடைக்கும் ஒவ்வொரு மதிப்பிற்கும் அடுத்தடுத்தவை அல்லாத பக்கங்கள் குறுக்கிடுகின்றனவா எனச் சோதிக்கவும்."
    },
    verify: {
      en: "At −5 the diagonal AC splits the polygon into triangles of areas 17.5 and 54.5. Their sum is 72. At 67 the printed sides BC and DA cross inside both segments.",
      ta: "−5 எனில் AC மூலைவிட்டம் பலகோணத்தை 17.5, 54.5 பரப்புகளைக் கொண்ட இரு முக்கோணங்களாகப் பிரிக்கிறது. அவற்றின் கூட்டுத்தொகை 72. 67 எனில் அச்சிட்ட வரிசையிலுள்ள BC, DA பக்கங்கள் இரு கோட்டுத்துண்டுகளின் உள்ளேயே குறுக்கிடுகின்றன."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Find both signed-area candidates", ta: "குறியுள்ள பரப்பிலிருந்து இரு சாத்திய மதிப்புகளைக் காணுதல்" } },
      { indexes: [2], marks: 2 },
      { indexes: [3], marks: 1 }
    ]
  },
  'c10-5-unit-q5': {
    understand: {
      en: "The proof must use the direction of the sides, without calculating their lengths.",
      ta: "பக்க நீளங்களைக் கணக்கிடாமல் அவற்றின் திசைகளைப் பயன்படுத்தி நிறுவ வேண்டும்."
    },
    plan: {
      en: "Calculate each opposite pair's slopes using coordinate differences. Equal slopes in both pairs establish a parallelogram.",
      ta: "ஆயத்தொலை வேறுபாடுகளைக் கொண்டு ஒவ்வொரு எதிர்ப்பக்கச் சோடியின் சாய்வுகளைக் கணக்கிடுக. இரு சோடிகளிலும் சாய்வுகள் சமம் எனில் உருவம் இணைகரம்."
    },
    verify: {
      en: "As an independent check, adding the same displacement (6, 1) takes the first point to the second and the fourth to the third. The opposite edges have the same direction.",
      ta: "தனியாகச் சரிபார்க்க, ஒரே இடப்பெயர்ச்சி (6, 1)-ஐச் சேர்த்தால் முதல் புள்ளி இரண்டாமதாகவும் நான்காம் புள்ளி மூன்றாமதாகவும் மாறுகிறது. எதிர்ப்பக்கங்களுக்கு ஒரே திசை."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Compare slopes of opposite sides", ta: "எதிர்ப்பக்கங்களின் சாய்வுகளை ஒப்பிடுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-unit-q6': {
    understand: {
      en: "The two intercepts have sum 1 and negative product, so one is positive and one negative. Either could be on the horizontal axis.",
      ta: "இரு வெட்டுத்துண்டுகளின் கூட்டுத்தொகை 1, பெருக்கற்பலன் குறை எண். எனவே ஒன்று மிகை, மற்றொன்று குறை. இவற்றில் எதுவும் கிடைமட்ட அச்சில் அமையலாம்."
    },
    plan: {
      en: "Use the sum equation to eliminate one intercept from the product equation. Solve the quadratic and put both ordered pairs into intercept form.",
      ta: "கூட்டுத்தொகைச் சமன்பாட்டால் பெருக்கற்பலன் சமன்பாட்டிலிருந்து ஒரு வெட்டுத்துண்டை நீக்குக. இருபடிச் சமன்பாட்டைத் தீர்த்து இரு வரிசைச் சோடிகளையும் வெட்டுத்துண்டு வடிவில் பயன்படுத்துக."
    },
    verify: {
      en: "Both lines have the intercept values 3 and −2 with the axes exchanged. The sum is 1 and the product is −6 in each case.",
      ta: "இரு கோடுகளுக்கும் வெட்டுத்துண்டுகள் 3, −2. அவை அமையும் அச்சுகள் மட்டும் இடம் மாறுகின்றன. இரண்டிலும் கூட்டுத்தொகை 1, பெருக்கற்பலன் −6."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the two intercept values", ta: "இரு வெட்டுத்துண்டு மதிப்புகளைக் காணுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-unit-q7': {
    understand: {
      en: "Each observation pairs a price per litre with litres sold per week. The question assumes the same linear rate of change at the new price.",
      ta: "ஒவ்வொரு தரவும் ஒரு லிட்டருக்கான விலையையும் வாரத்திற்கு விற்கப்படும் லிட்டர்களையும் இணைக்கிறது. புதிய விலையிலும் அதே நேரியல் மாற்ற விகிதம் தொடர்வதாகக் கொள்ளப்படுகிறது."
    },
    plan: {
      en: "Divide the observed increase in litres by the increase in price. Starting at the second observation, add one rupee's worth of extra weekly litres.",
      ta: "காணப்பட்ட லிட்டர் அதிகரிப்பை விலை அதிகரிப்பால் வகுக்கவும். இரண்டாம் தரவிலிருந்து தொடங்கி, ஒரு ரூபாய் விலையேற்றத்திற்குரிய கூடுதல் வாராந்திர லிட்டர்களைச் சேர்க்கவும்."
    },
    verify: {
      en: "The given observations increase by 240 litres over 2 rupees. A rise of one more rupee therefore adds 120 litres to 1220, giving 1340 litres per week.",
      ta: "தரப்பட்ட தரவுகளில் 2 ரூபாய் விலையேற்றத்திற்கு 240 லிட்டர்கள் கூடுகின்றன. மேலும் ஒரு ரூபாய் உயர்வுக்கு 1220 உடன் 120 லிட்டர்கள் சேர்ந்து வாரத்திற்கு 1340 லிட்டர்கள் கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the change in weekly litres per rupee", ta: "ஒரு ரூபாய் மாற்றத்திற்கான வாராந்திர லிட்டர் மாற்றத்தைக் காணுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-unit-q8': {
    understand: {
      en: "The mirror is the given straight line. The image lies on the perpendicular through the object, the same distance from the mirror on the other side.",
      ta: "தரப்பட்ட நேர்க்கோடே ஆடி. பொருள் வழிச் செல்லும் செங்குத்துக் கோட்டில், ஆடியின் மறுபுறத்தில் சமத் தொலைவில் பிம்பம் அமையும்."
    },
    plan: {
      en: "Find the perpendicular and its intersection with the mirror. This foot is the midpoint of the object and image, so double its coordinates and subtract the object's.",
      ta: "செங்குத்துக் கோட்டையும் அது ஆடியைச் சந்திக்கும் புள்ளியையும் காண்க. அந்தப் புள்ளி பொருளுக்கும் பிம்பத்திற்கும் நடுப்புள்ளி. எனவே அதன் ஆயத்தொலைகளை இருமடங்காக்கிப் பொருளின் ஆயத்தொலைகளைக் கழிக்கவும்."
    },
    verify: {
      en: "The midpoint of (3, 8) and (−1, −4) is (1, 2), which satisfies the mirror equation. Their joining line has slope 3, perpendicular to the mirror.",
      ta: "(3, 8), (−1, −4) ஆகியவற்றின் நடுப்புள்ளி (1, 2). அது ஆடியின் சமன்பாட்டை நிறைவு செய்கிறது. அவற்றை இணைக்கும் கோட்டின் சாய்வு 3. அக்கோடு ஆடிக்குச் செங்குத்தானது."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the perpendicular to the mirror", ta: "ஆடிக்குச் செங்குத்தான கோட்டைக் காணுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-unit-q9': {
    understand: {
      en: "The required line goes through the intersection of two given lines. Its nonzero intercepts on the axes are equal.",
      ta: "கேட்கப்பட்ட கோடு தரப்பட்ட இரு கோடுகளின் வெட்டுப்புள்ளி வழியாகச் செல்கிறது. அதன் இரு பூச்சியமற்ற அச்சு வெட்டுத்துண்டுகளும் சமம்."
    },
    plan: {
      en: "Eliminate one variable to find the intersection. In the equal-intercept form the sum of the intersection coordinates is the common intercept.",
      ta: "வெட்டுப்புள்ளியைக் காண ஒரு மாறியை நீக்கவும். சம வெட்டுத்துண்டு வடிவில் வெட்டுப்புள்ளியின் ஆயத்தொலைகளின் கூட்டுத்தொகையே பொது வெட்டுத்துண்டு."
    },
    verify: {
      en: "The proposed equation gives 6 divided by 13 when either coordinate is set to zero. Substituting the derived intersection gives a left side of zero.",
      ta: "கிடைத்த சமன்பாட்டில் ஓர் ஆயத்தொலையைப் பூச்சியமாக்கினால் மற்றது பதின்மூன்றில் ஆறு. கண்ட வெட்டுப்புள்ளியைப் பிரதியிட்டால் இடப்பக்கம் பூச்சியம்."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the common point of the given lines", ta: "தரப்பட்ட இரு கோடுகளின் பொதுப்புள்ளியைக் காணுதல்" } },
      { indexes: [1], marks: 2 }
    ]
  },
  'c10-5-unit-q10': {
    understand: {
      en: "The person starts at the intersection of the first two paths. At a fixed travel speed the least time is achieved by the shortest distance to the target line.",
      ta: "முதல் இரு பாதைகள் சந்திக்கும் புள்ளியில் நபர் தொடங்குகிறார். பயண வேகம் மாறாவிட்டால் இலக்குக் கோட்டை அடையும் மிகக்குறைந்த நேரம் மிகக்குறைந்த தொலைவுப் பாதையில் கிடைக்கும்."
    },
    plan: {
      en: "Find the initial intersection. The shortest segment from a point to a line is perpendicular to it, so use the negative reciprocal of the target path's slope.",
      ta: "தொடக்க வெட்டுப்புள்ளியைக் காண்க. ஒரு புள்ளியிலிருந்து ஒரு கோட்டிற்கான மிகக்குறைந்த தொலைவு செங்குத்துக் கோட்டுத்துண்டு. எனவே இலக்குக் கோட்டின் சாய்வின் குறியெதிர்த் தலைகீழியைப் பயன்படுத்துக."
    },
    verify: {
      en: "The junction satisfies the derived route equation. The new slope is negative seven sixths and the target slope is six sevenths. Their product verifies the right angle.",
      ta: "சந்திப்புப் புள்ளி கிடைத்த பாதைச் சமன்பாட்டை நிறைவு செய்கிறது. புதிய சாய்வு ஆறில் குறை ஏழு, இலக்குச் சாய்வு ஏழில் ஆறு. அவற்றின் பெருக்கற்பலன் செங்கோணத்தை உறுதிசெய்கிறது."
    },
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the starting junction", ta: "தொடங்கும் சந்திப்புப் புள்ளியைக் காணுதல்" } },
      { indexes: [1], marks: 2 }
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
