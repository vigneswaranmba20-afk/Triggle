/* Grade 10 SOCRATES X — Trigonometry. Source and checks in ch6-review.md. */
window.TriggleG10SocratesChapter6 = {
  'c10-6-example-6-23': {
    understand: {
      en: "C is directly across the canal and D is 20 m farther from the tower on the same line. Both sight lines reach the same height AB.",
      ta: "கால்வாயின் மறுகரையில் B-க்கு நேரெதிரே C உள்ளது. அதே நேர்க்கோட்டில் கோபுரத்திலிருந்து மேலும் 20 மீ தொலைவில் D உள்ளது. இரு பார்வைக்கோடுகளும் AB உயரத்தை அடைகின்றன."
    },
    plan: {
      en: "Write tangent equations with horizontal distances BC and BC + 20. Divide the equations to eliminate AB, then substitute the canal width back into the first equation.",
      ta: "BC, BC + 20 ஆகிய கிடைமட்டத் தொலைவுகளைப் பயன்படுத்தி இரு tan சமன்பாடுகளை எழுதுக. ஒன்றை மற்றொன்றால் வகுத்து AB-ஐ நீக்குக. கிடைத்த கால்வாய் அகலத்தை முதல் சமன்பாட்டில் பிரதியிடுக."
    },
    verify: {
      en: "At the rounded answers, 18.07/11.29 is about 1.6005 and 18.07/31.29 is about 0.5775. These agree with the two given angles at the precision of the distances.",
      ta: "முழுமையாக்கிய விடைகளில் 18.07/11.29 சுமார் 1.6005, 18.07/31.29 சுமார் 0.5775. தொலைவுகளின் துல்லிய அளவில் இவை கொடுக்கப்பட்ட இரு கோணங்களுக்குப் பொருந்துகின்றன."
    },
    working: {
      "3": {
        "en": "The textbook substitutes the already rounded width 11.29 m and obtains 18.07 m. Retaining the width before rounding gives approximately 18.0649 m, which rounds to 18.06 m.",
        "ta": "பாடநூல், முழுமையாக்கிய அகலமான 11.29 மீ-ஐப் பிரதியிட்டு 18.07 மீ பெறுகிறது. அகலத்தை முன்கூட்டியே முழுமையாக்காமல் கணக்கிட்டால் சுமார் 18.0649 மீ கிடைக்கும். அது நூறில் ஒரு பங்கு வரை 18.06 மீ ஆகும்."
      }
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Use the nearer point", ta: "அருகிலுள்ள புள்ளியைப் பயன்படுத்துக" } },
      { indexes: [1], marks: 1 },
      { indexes: [2, 3], marks: 2 },
      { indexes: [4], marks: 1 }
    ]
  },
  'c10-6-example-6-24': {
    understand: {
      en: "The first leg is 24° east of north. The diagram shows the 55° turn clockwise, so the second leg is 79° east of north, or 11° north of east.",
      ta: "முதல் பயணம் வடக்கிலிருந்து கிழக்கு நோக்கி 24° கோணத்தில் உள்ளது. படத்தில் 55° திருப்பம் கடிகாரத் திசையில் உள்ளது. எனவே அடுத்த பயணம் வடக்கிலிருந்து 79°, அதாவது கிழக்கிலிருந்து வடக்கு நோக்கி 11° கோணத்தில் உள்ளது."
    },
    plan: {
      en: "Resolve the 250 km leg using the angle from north. Then resolve the 180 km leg using the angle from east and use the supplied trigonometric values.",
      ta: "வடக்கிலிருந்து அளந்த கோணத்தால் 250 கி.மீ பாதையின் கூறுகளைக் காண்க. கிழக்கிலிருந்து அளந்த கோணத்தால் 180 கி.மீ பாதையின் கூறுகளைக் கணக்கிடுக. கொடுத்துள்ள முக்கோணவியல் விகிதங்களைப் பயன்படுத்துக."
    },
    verify: {
      en: "On the first leg the northern component is larger. On the second leg the eastern component is larger. The component squares on each leg also sum approximately to its length squared.",
      ta: "முதல் பாதையில் வடக்குக் கூறு பெரியது. இரண்டாம் பாதையில் கிழக்குக் கூறு பெரியது. ஒவ்வொரு பாதையின் கூறுகளின் வர்க்கங்களைக் கூட்டினால் அப்பாதை நீளத்தின் வர்க்கம் தோராயமாகக் கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Set the two bearings", ta: "இரு திசைக் கோணங்களையும் குறிக்கவும்" } },
      { indexes: [1], marks: 2 },
      { indexes: [2], marks: 2 },
      { indexes: [3], marks: 1 }
    ]
  },
  'c10-6-example-6-25': {
    understand: {
      en: "From X the two tree tops lie on the same 40° line in the figure. The smaller tree is 8 m away horizontally and the segment between the tops is 20 m.",
      ta: "படத்தில் X-இலிருந்து இரு மர உச்சிகளும் 40° பார்வைக்கோட்டில் உள்ளன. சிறிய மரம் கிடைமட்டமாக 8 மீ தொலைவில் உள்ளது. இரு உச்சிகளுக்கு இடையிலான நீளம் 20 மீ."
    },
    plan: {
      en: "Use the cosine of 40° for the sight distance to the smaller tree. For the second part, apply the same cosine to the longer triangle and subtract the initial horizontal span.",
      ta: "சிறிய மரத்தின் உச்சி வரையிலான பார்வைத் தொலைவை cos 40° கொண்டு காண்க. அடுத்த பகுதிக்கு, பெரிய முக்கோணத்தில் இதே cos விகிதத்தைப் பயன்படுத்தி முதல் கிடைமட்டத் தொலைவைக் கழிக்கவும்."
    },
    verify: {
      en: "Since the two tops share the sight line, their ground separation also equals the horizontal projection 20 cos 40° = 15.32 m using the supplied cosine.",
      ta: "இரு உச்சிகளும் ஒரே பார்வைக்கோட்டில் உள்ளன. எனவே கொடுத்துள்ள cos மதிப்பைப் பயன்படுத்தினால் அவற்றின் கிடைமட்ட இடைவெளி 20 cos 40° = 15.32 மீ ஆகும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Identify the shared sight line", ta: "பொதுவான பார்வைக்கோட்டை அறிக" } },
      { indexes: [1], marks: 1 },
      { indexes: [2], marks: 2 },
      { indexes: [3], marks: 1 }
    ]
  },
  'c10-6-example-6-26': {
    understand: {
      en: "The 60° depression is measured from the horizontal at C. The horizontal ground is parallel to that line, so the angle at the ball is also 60°.",
      ta: "C-இல் உள்ள கிடைமட்டக் கோட்டிலிருந்து 60° இறக்கக்கோணம் அளக்கப்படுகிறது. தரை அந்தக் கோட்டிற்கு இணை என்பதால் பந்து உள்ள இடத்திலும் 60° கோணம் கிடைக்கிறது."
    },
    plan: {
      en: "In the right triangle, use the 20 m height as the opposite side and the required distance AB as the adjacent side. Solve tan 60° = 20/AB.",
      ta: "செங்கோண முக்கோணத்தில் 20 மீ உயரம் எதிர்ப்பக்கம், தேடும் தொலைவு AB அடுத்துள்ள பக்கம். tan 60° = 20/AB சமன்பாட்டைத் தீர்க்கவும்."
    },
    verify: {
      en: "Using the rounded length, 20/11.55 is about 1.732, consistent with tan 60°.",
      ta: "முழுமையாக்கிய நீளத்தைப் பயன்படுத்தினால் 20/11.55 சுமார் 1.732. இது tan 60° மதிப்புடன் பொருந்துகிறது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Transfer the angle to the ground", ta: "கோணத்தைத் தரை மட்டத்திற்கு மாற்றுக" } },
      { indexes: [1], marks: 1 },
      { indexes: [2], marks: 1 }
    ]
  },
  'c10-6-example-6-27': {
    understand: {
      en: "M is on the taller building at the same level as A, the top of the 60 m building. The 140 m span is AM and the height difference is CM.",
      ta: "60 மீ உயரமுள்ள கட்டடத்தின் உச்சி A. உயர்ந்த கட்டடத்தில் அதே மட்டத்திலுள்ள புள்ளி M. AM என்ற கிடைமட்டத் தொலைவு 140 மீ, CM உயர வேறுபாடு."
    },
    plan: {
      en: "Transfer the 30° depression at C to the equal elevation at A. Find CM with tangent and add the 60 m below M.",
      ta: "C-இல் உள்ள 30° இறக்கக்கோணத்துக்கு இணையான A-இன் ஏற்றக்கோணத்தைப் பயன்படுத்துக. tan விகிதத்தால் CM-ஐக் கண்டு, M-க்குக் கீழுள்ள 60 மீ-ஐக் கூட்டுக."
    },
    verify: {
      en: "The difference 140.83 − 60 = 80.83 m over the 140 m horizontal span gives about 0.5774, agreeing with tan 30°.",
      ta: "உயர வேறுபாடு 140.83 − 60 = 80.83 மீ. அதை 140 மீ கிடைமட்டத் தொலைவால் வகுத்தால் சுமார் 0.5774 கிடைக்கும். இது tan 30°-க்குப் பொருந்துகிறது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Draw the horizontal at the lower roof", ta: "தாழ்ந்த கட்டட உச்சியில் கிடைமட்டம் வரைக" } },
      { indexes: [1], marks: 2 },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-28': {
    understand: {
      en: "Both sight lines are measured from the 50 m tower top. The 45° line reaches the foot of the tree, and the 30° line reaches its top.",
      ta: "50 மீ கோபுரத்தின் உச்சியிலிருந்து இரு பார்வைக்கோடுகளும் தொடங்குகின்றன. 45° பார்வைக்கோடு மரத்தின் அடியையும் 30° கோடு அதன் உச்சியையும் அடைகின்றன."
    },
    plan: {
      en: "Use 45° to find the horizontal separation. Then use 30° and the same separation to find the drop to the tree top. Subtract that drop from 50 m.",
      ta: "45° கோணத்தால் கிடைமட்ட இடைவெளியைக் காண்க. அதே இடைவெளியையும் 30° கோணத்தையும் பயன்படுத்தி மர உச்சி வரையிலான உயரக் குறைவைக் கணக்கிடுக. அதை 50 மீ-லிருந்து கழிக்கவும்."
    },
    verify: {
      en: "For a 21.13 m tree, the drop from the tower top is 28.87 m. The two ratios are 50/50 = 1 and 28.87/50 ≈ 0.5774.",
      ta: "மரத்தின் உயரம் 21.13 மீ எனில் கோபுர உச்சிக்கும் மர உச்சிக்கும் உள்ள உயர வேறுபாடு 28.87 மீ. இரு விகிதங்கள் 50/50 = 1, 28.87/50 ≈ 0.5774."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the ground separation", ta: "தரையிலுள்ள இடைவெளியைக் காண்க" } },
      { indexes: [1], marks: 2 },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-29': {
    understand: {
      en: "Both ships lie on the same side along one line from the 60 m lighthouse. The 45° sight line reaches the nearer ship B.",
      ta: "60 மீ கலங்கரை விளக்கத்திலிருந்து ஒரே பக்கத்தில் ஒரே நேர்க்கோட்டில் இரு கப்பல்களும் உள்ளன. 45° பார்வைக்கோடு அருகிலுள்ள B கப்பலை அடைகிறது."
    },
    plan: {
      en: "Convert each depression angle to its equal angle of elevation and use tangent to find the ground-level distances from C. Subtract the nearer distance from the farther one.",
      ta: "ஒவ்வொரு இறக்கக்கோணத்திற்கும் சமமான ஏற்றக்கோணத்தைப் பயன்படுத்துக. tan விகிதங்களால் C-இலிருந்து தரை மட்டத் தொலைவுகளைக் கண்டு, அதிகத் தொலைவிலிருந்து குறைந்த தொலைவைக் கழிக்கவும்."
    },
    verify: {
      en: "The 45° triangle has equal 60 m legs. Adding the rounded gap of 52.85 m gives 112.85 m, whose height-to-distance ratio agrees with tan 28°.",
      ta: "45° முக்கோணத்தின் இரு செங்குத்துப் பக்கங்களும் 60 மீ. அதனுடன் 52.85 மீ இடைவெளியைக் கூட்டினால் 112.85 மீ கிடைக்கும். அதற்கான உயரம்–தொலைவு விகிதம் tan 28°-க்குப் பொருந்துகிறது."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the nearer ship", ta: "அருகிலுள்ள கப்பலின் தொலைவைக் காண்க" } },
      { indexes: [1], marks: 2 },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-30': {
    understand: {
      en: "The boat first lies 200 m horizontally from the tower foot. After 10 seconds it is farther along the same line in the diagram.",
      ta: "முதலில் படகு கோபுர அடியிலிருந்து கிடைமட்டமாக 200 மீ தொலைவில் உள்ளது. படத்தில் 10 வினாடிகளுக்குப் பிறகு அதே நேர்க்கோட்டில் மேலும் விலகிச் செல்கிறது."
    },
    plan: {
      en: "Use the 60° position to find the observer’s height and the 45° position to find the second distance from the tower. Subtract, divide by 10 seconds and convert metres per second to kilometres per hour.",
      ta: "60° நிலையிலிருந்து பார்வையாளரின் உயரத்தையும் 45° நிலையிலிருந்து கோபுரத்திற்கான இரண்டாம் தொலைவையும் காண்க. தொலைவுகளைக் கழித்து 10 வினாடிகளால் வகுத்து, மீ/வி-ஐ கி.மீ/மணி ஆக மாற்றுக."
    },
    verify: {
      en: "Converting 52.704 km/h back gives 14.64 m/s. In 10 seconds that is 146.4 m, matching the change in the boat’s distance from the tower.",
      ta: "52.704 கி.மீ/மணியை மாற்றினால் 14.64 மீ/வி கிடைக்கும். 10 வினாடிகளில் இது 146.4 மீ. கோபுரத்திலிருந்து படகின் தொலைவில் ஏற்பட்ட மாற்றம் இதுவே."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the observer’s height", ta: "பார்வையாளரின் உயரத்தைக் காண்க" } },
      { indexes: [1], marks: 2 },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-6-example-6-31': {
    understand: {
      en: "The observation point O is 12 m above ground. The horizontal OM cuts the tower so MP′ = 12 m and MP = h − 12.",
      ta: "பார்வைப் புள்ளி O தரையிலிருந்து 12 மீ உயரத்தில் உள்ளது. கிடைமட்டக் கோடு OM கோபுரத்தை M-இல் சந்திக்கிறது. எனவே MP′ = 12 மீ, MP = h − 12."
    },
    plan: {
      en: "Use tangent in the two triangles above and below OM. Both give the same horizontal span, so equate the two expressions and solve for h.",
      ta: "OM-க்கு மேலேயும் கீழேயும் உள்ள முக்கோணங்களில் tan விகிதத்தைப் பயன்படுத்துக. இரண்டிலும் கிடைமட்டத் தொலைவு ஒன்றே என்பதால் இரு கோவைகளையும் சமப்படுத்தி h-ஐக் காண்க."
    },
    verify: {
      en: "With OM = 12√3 m, the upper rise is 36 m and the lower drop is 12 m. Their ratios to OM give tan 60° and tan 30° respectively.",
      ta: "OM = 12√3 மீ எனில் மேலுள்ள உயரம் 36 மீ, கீழுள்ள உயரம் 12 மீ. இவற்றை OM-ஆல் வகுக்கும்போது முறையே tan 60°, tan 30° கிடைக்கின்றன."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 2, title: { en: "Mark the common horizontal span", ta: "பொதுவான கிடைமட்டத் தொலைவைக் குறிக்கவும்" } },
      { indexes: [1], marks: 2 },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-32': {
    understand: {
      en: "Point A sees the tower top C at 45° and the pole top D at 60°. The two vertical heights are x and x + 5, with the same ground distance y.",
      ta: "A-இலிருந்து கோபுர உச்சி C-ஐ 45° கோணத்திலும் கம்ப உச்சி D-ஐ 60° கோணத்திலும் காணலாம். செங்குத்து உயரங்கள் x, x + 5. இரண்டுக்கும் y என்ற பொதுக் கிடைமட்டத் தொலைவு உள்ளது."
    },
    plan: {
      en: "Use 45° to show x = y. Substitute into the tangent equation for 60°, solve for x and rationalise before using √3 ≈ 1.732.",
      ta: "45° கோணத்தால் x = y எனக் காண்க. அதை 60°-க்கான tan சமன்பாட்டில் பிரதியிட்டு x-ஐக் காண்க. பகுதியை விகிதமுறு எண்ணாக்கிய பிறகு √3 ≈ 1.732 பயன்படுத்துக."
    },
    verify: {
      en: "The rounded value x = 6.83 m gives (x + 5)/x ≈ 1.732. The height excluding the pole equals the ground distance, as the 45° ratio requires.",
      ta: "தோராய மதிப்பு x = 6.83 மீ எனில் (x + 5)/x ≈ 1.732. 45° விகிதத்தின்படி கம்பமற்ற கோபுர உயரமும் கிடைமட்டத் தொலைவும் சமம்."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 2, title: { en: "Use the 45° sight line", ta: "45° பார்வைக்கோட்டைப் பயன்படுத்துக" } },
      { indexes: [1], marks: 2 },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-33': {
    understand: {
      en: "The window W is h metres above level ground. Segment AW is horizontal, so AQ = h and PA = x is the extra height of the opposite house above the window.",
      ta: "சன்னல் W சமமான தரையிலிருந்து h மீ உயரத்தில் உள்ளது. AW கிடைமட்டம் என்பதால் AQ = h. சன்னல் மட்டத்திற்கு மேல் எதிர் வீட்டின் உயரம் PA = x."
    },
    plan: {
      en: "Write the street width AW in terms of the elevation angle θ₁ and again in terms of the depression angle θ₂. Equate them to find x, then add h.",
      ta: "தெரு அகலம் AW-ஐ ஏற்றக்கோணம் θ₁ மூலமும் இறக்கக்கோணம் θ₂ மூலமும் எழுதுக. அவற்றைச் சமப்படுத்தி x-ஐக் காண்க. பின்னர் h-ஐக் கூட்டுக."
    },
    verify: {
      en: "Equal elevation and depression angles would place the window halfway up the opposite house. Equal cotangents reduce the formula to 2h.",
      ta: "ஏற்றக்கோணமும் இறக்கக்கோணமும் சமமாக இருந்தால் சன்னல் மட்டம் எதிர் வீட்டின் பாதி உயரத்தில் அமையும். cot மதிப்புகள் சமமாகும்போது சூத்திரம் 2h எனச் சுருங்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Express the width using the top triangle", ta: "மேல் முக்கோணத்தின் வழியே தெரு அகலத்தை எழுதுக" } },
      { indexes: [1], marks: 1 },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-6-example-6-13': {
    understand: {
      en: "The two fractions share the same cosine and sine but have different denominators. Both cos A − sin A and cos A + sin A must be nonzero.",
      ta: "இரு பின்னங்களிலும் cos A, sin A உள்ளன. அவற்றின் பகுதிகளான cos A − sin A, cos A + sin A ஆகிய இரண்டும் பூச்சியமல்ல."
    },
    plan: {
      en: "Factor the difference and sum of cubes separately. Reduce each fraction before subtracting and use cos² A + sin² A = 1.",
      ta: "கனங்களின் வித்தியாசத்தையும் கூடுதலையும் தனித்தனியாகக் காரணிப்படுத்துக. ஒவ்வொரு பின்னத்தையும் சுருக்கி, cos² A + sin² A = 1 பயன்படுத்திக் கழிக்கவும்."
    },
    verify: {
      en: "After cancellation, the first fraction contributes +sin A cos A and the second contributes −sin A cos A. The two constant terms cancel.",
      ta: "சுருக்கிய பின் முதல் பின்னத்தில் +sin A cos A, இரண்டாவதில் −sin A cos A கிடைக்கின்றன. அவற்றைக் கழிக்கும்போது மாறிலி உறுப்புகள் நீங்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Factor the cubes", ta: "கனங்களைக் காரணிப்படுத்துக" } },
      { indexes: [1, 2], marks: 2 },
      { indexes: [3], marks: 1 }
    ]
  },
  'c10-6-example-6-14': {
    understand: {
      en: "The expression contains all four ratios secant, tangent, cosecant and cotangent. Work where sin A and cos A are both nonzero.",
      ta: "கோவையில் sec A, tan A, cosec A, cot A ஆகிய நான்கு விகிதங்களும் உள்ளன. sin A, cos A இரண்டும் பூச்சியமில்லாதபோது கணக்கிடுக."
    },
    plan: {
      en: "Use a common denominator, simplify the numerator, then convert the denominator to sine and cosine. Its remaining factors form a difference of squares.",
      ta: "பொதுப் பகுதி எடுத்து தொகுதியைச் சுருக்குக. பகுதியை sin A, cos A வடிவில் மாற்றுக. எஞ்சிய காரணிகளின் பெருக்கல் வர்க்கங்களின் வித்தியாசமாகும்."
    },
    verify: {
      en: "The product of the converted denominator factors is 2 sin A cos A, the same as the converted numerator. It is nonzero on the stated domain.",
      ta: "மாற்றிய பகுதியிலுள்ள காரணிகளின் பெருக்கல் 2 sin A cos A. மாற்றிய தொகுதியும் இதுவே. குறிப்பிட்ட வரையறைப் பகுதியில் இது பூச்சியமல்ல."
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: "Combine the fractions", ta: "பின்னங்களை இணைக்கவும்" } },
      { indexes: [2, 3], marks: 2 },
      { indexes: [4], marks: 1 }
    ]
  },
  'c10-6-example-6-15': {
    understand: {
      en: "Both tan A and cot A must be defined. Also cot A cannot be 1, because 1 − cot A is a denominator.",
      ta: "tan A, cot A இரண்டும் வரையறுக்கப்பட்டிருக்க வேண்டும். 1 − cot A பகுதியாக இருப்பதால் cot A மதிப்பு 1 ஆகக் கூடாது."
    },
    plan: {
      en: "Write cot A as 1/tan A and simplify each side separately. On the right, account for the sign before squaring.",
      ta: "cot A-ஐ 1/tan A என எழுதி இரு பக்கங்களையும் தனித்தனியாகச் சுருக்குக. வலப்பக்கத்தை வர்க்கப்படுத்தும் முன் குறியைக் கவனிக்கவும்."
    },
    verify: {
      en: "The fraction inside the square equals −tan A. Squaring makes it tan² A, which matches the left side.",
      ta: "வர்க்கத்திற்குள்ளுள்ள பின்னம் −tan A. அதை வர்க்கப்படுத்த tan² A கிடைக்கிறது. இதுவே இடப்பக்கத்தின் மதிப்பு."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Use reciprocal ratios", ta: "தலைகீழ் விகிதங்களைப் பயன்படுத்துக" } },
      { indexes: [1, 2, 3], marks: 2 },
      { indexes: [4], marks: 1 }
    ]
  },
  'c10-6-example-6-16': {
    understand: {
      en: "The original expression requires nonzero sine, nonzero cosine and distinct secant and cosecant values.",
      ta: "மூலக் கோவை வரையறுக்கப்பட sin A, cos A ஆகிய இரண்டும் பூச்சியமல்லாமல் இருக்க வேண்டும். sec A, cosec A மதிப்புகள் வேறுபட வேண்டும்."
    },
    plan: {
      en: "Factor sec³ A − cosec³ A. Express the tangent, cotangent and the remaining denominator factor using sine and cosine so the common factors appear.",
      ta: "sec³ A − cosec³ A-ஐக் காரணிப்படுத்துக. பொதுக் காரணிகள் வெளிப்பட tan A, cot A மற்றும் எஞ்சிய பகுதியின் காரணியை sin A, cos A வடிவில் எழுதுக."
    },
    verify: {
      en: "The numerator introduces sec A − cosec A. The other cancelled factor is 1 + sin A cos A, which is at least 1/2 because |sin A cos A| ≤ 1/2.",
      ta: "தொகுதியில் sec A − cosec A காரணி கிடைக்கிறது. நீக்கப்பட்ட மற்றொரு காரணி 1 + sin A cos A. |sin A cos A| ≤ 1/2 என்பதால் அது குறைந்தது 1/2 ஆகும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Factor the difference of cubes", ta: "கனங்களின் வித்தியாசத்தைக் காரணிப்படுத்துக" } },
      { indexes: [1, 2, 3], marks: 3 },
      { indexes: [4], marks: 1 }
    ]
  },
  'c10-6-example-6-17': {
    understand: {
      en: "The given p and q swap sine and cosine between their numerators and denominators. Both sine and cosine must be nonzero.",
      ta: "கொடுத்துள்ள p, q விகிதங்களில் sin θ, cos θ ஆகியவை தொகுதி, பகுதிகளில் இடம் மாறுகின்றன. இரண்டும் பூச்சியமல்ல."
    },
    plan: {
      en: "Simplify p²q² first. Distribute it over p² + q² + 3 and compare the result with the cube of cos² θ + sin² θ.",
      ta: "முதலில் p²q²-ஐச் சுருக்குக. அதனை p² + q² + 3-இன் ஒவ்வோர் உறுப்புடனும் பெருக்கி, கிடைப்பதை cos² θ + sin² θ-இன் கனத்துடன் ஒப்பிடுக."
    },
    verify: {
      en: "Cubing cos² θ + sin² θ gives the two sixth powers and the cross term 3 sin² θ cos² θ, since the original sum is 1.",
      ta: "cos² θ + sin² θ = 1 என்பதால், அதன் கனத்தை விரித்தால் இரண்டு ஆறாம் அடுக்குகளுடனும் 3 sin² θ cos² θ என்ற கலப்பு உறுப்பும் கிடைக்கின்றன."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Simplify the product", ta: "பெருக்கலைச் சுருக்குக" } },
      { indexes: [1, 2], marks: 2 },
      { indexes: [3], marks: 1 }
    ]
  },
  'c10-6-example-6-18': {
    understand: {
      en: "The right angle is at B in both figures. Relative to angle A, BC is opposite and AB is adjacent.",
      ta: "இரு படங்களிலும் B-இல் செங்கோணம் உள்ளது. A கோணத்தைப் பொறுத்து BC எதிர்ப்பக்கம், AB அடுத்துள்ள பக்கம்."
    },
    plan: {
      en: "Use tan A = BC/AB in each triangle. Match the ratios to the angles using the supplied tangent values as approximations.",
      ta: "இரு முக்கோணங்களிலும் tan A = BC/AB பயன்படுத்துக. கொடுக்கப்பட்ட தோராயமான tan மதிப்புகளுடன் ஒப்பிட்டுக் கோணங்களைக் காண்க."
    },
    verify: {
      en: "Inverse tangent gives about 38.6598° and 69.4439°. Rounding to the nearest tenth gives 38.7° and 69.4° respectively.",
      ta: "தலைகீழ் tan விகிதத்தால் சுமார் 38.6598°, 69.4439° கிடைக்கின்றன. பத்தில் ஒரு பங்கு வரை முழுமையாக்கினால் முறையே 38.7°, 69.4° கிடைக்கும்."
    },
    working: {
      "1": {
        "en": "The exact ratio is 4/5. The supplied tangent near 0.8 gives an angle of about 38.7°.",
        "ta": "துல்லிய விகிதம் 4/5. கொடுத்துள்ள tan மதிப்பை 0.8 உடன் ஒப்பிடக் கோணம் சுமார் 38.7° கிடைக்கிறது.",
        "eq": "tan θ = 4/5 = 0.8 ⇒ θ ≈ 38.7°",
        "math": {
          "latex": "\\tan\\theta=\\dfrac45=0.8\\implies\\theta\\approx38.7^\\circ",
          "fallback": "tan θ = 4/5 = 0.8 ⇒ θ ≈ 38.7°",
          "display": true
        }
      },
      "2": {
        "en": "Use the exact ratio 8/3 and compare it with the supplied tangent value near 2.6604. The angle rounds to 69.4°.",
        "ta": "துல்லிய விகிதம் 8/3-ஐக் கொடுத்துள்ள தோராய tan மதிப்பு 2.6604 உடன் ஒப்பிடுக. கோணம் பத்தில் ஒரு பங்கு வரை 69.4° ஆகும்.",
        "eq": "tan θ = 8/3 ⇒ θ ≈ 69.4°",
        "math": {
          "latex": "\\tan\\theta=\\dfrac83\\implies\\theta\\approx69.4^\\circ",
          "fallback": "tan θ = 8/3 ⇒ θ ≈ 69.4°",
          "display": true
        }
      },
      "3": {
        "eq": "4/5 < 8/3 ⇒ 38.7° < 69.4°",
        "math": {
          "latex": "\\dfrac45<\\dfrac83\\implies38.7^\\circ<69.4^\\circ",
          "fallback": "4/5 < 8/3 ⇒ 38.7° < 69.4°",
          "display": true
        }
      }
    },
    answerMath: {
      "en": {
        "latex": "\\text{(i)}\\ \\angle BAC\\approx38.7^\\circ,\\qquad\\text{(ii)}\\ \\angle BAC\\approx69.4^\\circ",
        "fallback": "(i) ∠BAC ≈ 38.7°; (ii) ∠BAC ≈ 69.4°",
        "display": true
      },
      "ta": {
        "latex": "\\text{(i)}\\ \\angle BAC\\approx38.7^\\circ,\\qquad\\text{(ii)}\\ \\angle BAC\\approx69.4^\\circ",
        "fallback": "(i) ∠BAC ≈ 38.7°; (ii) ∠BAC ≈ 69.4°",
        "display": true
      }
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Identify the legs at A", ta: "A-ஐப் பொறுத்த பக்கங்களை அறிக" } },
      { indexes: [1], marks: 1 },
      { indexes: [2], marks: 1 },
      { indexes: [3], marks: 1 }
    ]
  },
  'c10-6-example-6-19': {
    understand: {
      en: "QR is the horizontal distance of 48 m. The 30° angle is at R, so the vertical height PQ is the opposite leg.",
      ta: "QR என்பது 48 மீ கிடைமட்டத் தொலைவு. 30° கோணம் R-இல் உள்ளதால் செங்குத்து உயரமான PQ எதிர்ப்பக்கமாகும்."
    },
    plan: {
      en: "Write tan 30° = PQ/QR, multiply by 48 and rationalise the result.",
      ta: "tan 30° = PQ/QR என எழுதுக. 48-ஆல் பெருக்கிக் கிடைக்கும் விடையின் பகுதியை விகிதமுறு எண்ணாக்குக."
    },
    verify: {
      en: "Dividing 16√3 by the 48 m ground distance gives √3/3 = tan 30°, the stated ratio.",
      ta: "16√3-ஐத் தரைத் தொலைவான 48-ஆல் வகுத்தால் √3/3 = tan 30° என்ற கொடுத்த விகிதம் கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Model the vertical tower", ta: "செங்குத்துக் கோபுரத்தை முக்கோணத்தில் குறிக்கவும்" } },
      { indexes: [1, 2], marks: 2 }
    ]
  },
  'c10-6-example-6-20': {
    understand: {
      en: "The taut string AC is the hypotenuse. The 75 m vertical height AB is opposite the 60° ground angle.",
      ta: "இறுக்கமான நூல் AC கர்ணம். 75 மீ செங்குத்து உயரமான AB தரையிலுள்ள 60° கோணத்திற்கு எதிர்ப்பக்கம்."
    },
    plan: {
      en: "Use sin 60° = 75/AC and isolate the hypotenuse. Rationalise the denominator to give the exact length.",
      ta: "sin 60° = 75/AC பயன்படுத்தி கர்ணம் AC-ஐத் தனிமைப்படுத்துக. துல்லிய நீளம் பெறப் பகுதியை விகிதமுறு எண்ணாக்குக."
    },
    verify: {
      en: "The string is longer than 75 m, and 75/(50√3) simplifies to √3/2, the sine of 60°.",
      ta: "நூலின் நீளம் 75 மீ-ஐ விட அதிகம். 75/(50√3)-ஐச் சுருக்கினால் sin 60°-இன் மதிப்பான √3/2 கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Identify the kite-string triangle", ta: "பட்ட நூல் அமைக்கும் முக்கோணத்தை அறிக" } },
      { indexes: [1, 2], marks: 2 }
    ]
  },
  'c10-6-example-6-21': {
    understand: {
      en: "The 200 m lighthouse gives both right triangles the same vertical leg. In the figure, the ships and the foot of the lighthouse lie on a straight line with the foot between the ships.",
      ta: "200 மீ உயரமுள்ள கலங்கரை விளக்கம் இரு செங்கோண முக்கோணங்களுக்கும் பொதுச் செங்குத்துப் பக்கமாகும். படத்தில் இரண்டு கப்பல்களும் விளக்கத்தின் அடிப்பகுதியும் ஒரே நேர்க்கோட்டில் உள்ளன. அடிப்பகுதி கப்பல்களுக்கு இடையே உள்ளது."
    },
    plan: {
      en: "Find each ship’s horizontal distance from the base using its tangent ratio. Add those distances and use the given approximation √3 ≈ 1.732.",
      ta: "ஒவ்வொரு கப்பலின் கிடைமட்டத் தொலைவையும் அதன் ஏற்றக்கோண tan விகிதத்தால் காண்க. தொலைவுகளைக் கூட்டி √3 ≈ 1.732 எனப் பயன்படுத்துக."
    },
    verify: {
      en: "The 45° triangle has equal 200 m legs. The ship at 30° is farther away, about 346.4 m from the base. Their distances add to 546.4 m.",
      ta: "45° முக்கோணத்தின் இரு செங்குத்துப் பக்கங்களும் 200 மீ. 30° கோணமுள்ள கப்பல் அடிப்பகுதியிலிருந்து சுமார் 346.4 மீ தொலைவில் உள்ளது. கூடுதல் 546.4 மீ."
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 2, title: { en: "Find the first ship’s distance", ta: "முதல் கப்பலின் தொலைவைக் காண்க" } },
      { indexes: [1], marks: 2 },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-22': {
    understand: {
      en: "The sight line at 45° reaches the top of the 30 m building. The 60° sight line reaches the top of the tower, a total height of 30 + h metres.",
      ta: "45° பார்வைக்கோடு 30 மீ உயரமுள்ள கட்டடத்தின் உச்சியை அடைகிறது. 60° பார்வைக்கோடு தரையிலிருந்து 30 + h மீ உயரமுள்ள கோபுர உச்சியை அடைகிறது."
    },
    plan: {
      en: "Use the 45° triangle to find BP. Use the same BP for the 60° triangle, then subtract the 30 m building from the total height.",
      ta: "45° முக்கோணத்திலிருந்து BP-ஐக் காண்க. அதே BP-ஐ 60° முக்கோணத்தில் பயன்படுத்தி, மொத்த உயரத்திலிருந்து 30 மீ கட்டட உயரத்தைக் கழிக்கவும்."
    },
    verify: {
      en: "Adding 21.96 m to 30 m gives 51.96 m. Dividing by BP = 30 m gives 1.732, the supplied approximation for tan 60°.",
      ta: "21.96 மீ மற்றும் 30 மீ ஆகியவற்றின் கூடுதல் 51.96 மீ. அதனை BP = 30 மீ-ஆல் வகுத்தால் tan 60°-க்குக் கொடுக்கப்பட்ட தோராய மதிப்பு 1.732 கிடைக்கும்."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the common ground distance", ta: "பொதுவான கிடைமட்டத் தொலைவைக் காண்க" } },
      { indexes: [1], marks: 1 },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-6-example-6-3': {
    understand: {
      en: "The left side contains cotangent squared and a denominator of one plus cosecant. Both cosecant and that denominator must be defined and the denominator must be nonzero.",
      ta: "இடப்பக்கத்தில் கொடேஞ்சன்டின் வர்க்கமும், ஒன்றுடன் கோசெகண்டைக் கூட்டிய பகுதியும் உள்ளன. கோசெகண்ட் வரையறுக்கப்பட வேண்டும். பகுதி பூச்சியமல்ல."
    },
    plan: {
      en: "Replace cotangent squared by cosecant squared minus one. Its factored form contains exactly the denominator as a factor, so it cancels on the common domain.",
      ta: "கொடேஞ்சன்டின் வர்க்கத்திற்குப் பதிலாகக் கோசெகண்டின் வர்க்கத்திலிருந்து 1-ஐக் கழித்த மதிப்பை இடுக. காரணிப்படுத்தும்போது பகுதியே ஒரு காரணியாகக் கிடைக்கிறது. பொது வரையறைப் பகுதியில் அதை நீக்கலாம்."
    },
    verify: {
      en: "Starting with the claimed result minus 1, multiply by the original denominator. The product is cosecant squared minus 1, the original cotangent-squared numerator.",
      ta: "கூறப்பட்ட விடையிலிருந்து 1-ஐக் கழித்து மூலப் பகுதியால் பெருக்குக. கோசெகண்டின் வர்க்கத்திலிருந்து 1-ஐக் கழித்த மதிப்பு கிடைக்கும். அது மூலத் தொகுதியான கொடேஞ்சன்டின் வர்க்கம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Factor the difference of squares", ta: "வர்க்கங்களின் வேறுபாட்டைக் காரணிப்படுத்துதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-4': {
    understand: {
      en: "Secant is the reciprocal of cosine. The identity is defined only when cosine is nonzero.",
      ta: "செகண்ட் என்பது கொசைனின் தலைகீழி. கொசைன் பூச்சியமல்லாதபோது மட்டுமே முற்றொருமை வரையறுக்கப்படுகிறது."
    },
    plan: {
      en: "Write both left-side terms over cosine. One minus cosine squared is sine squared, which can be written as sine times tangent after dividing by cosine.",
      ta: "இடப்பக்கத்தின் இரு உறுப்புகளுக்கும் கொசைனைப் பொதுப் பகுதியாக எழுதுக. ஒன்றிலிருந்து கொசைனின் வர்க்கத்தைக் கழித்தால் சைனின் வர்க்கம். அதைக் கொசைனால் வகுக்கும்போது சைன், டேஞ்சன்ட் பெருக்கல் கிடைக்கும்."
    },
    verify: {
      en: "Multiplying the original left side by cosine yields one minus cosine squared. Multiplying the right side by cosine yields sine squared. They agree by the Pythagorean identity.",
      ta: "மூல இடப்பக்கத்தைக் கொசைனால் பெருக்கினால் ஒன்றிலிருந்து கொசைனின் வர்க்கத்தைக் கழித்த மதிப்பு. வலப்பக்கத்தைக் கொசைனால் பெருக்கினால் சைனின் வர்க்கம். பித்தாகரஸ் முற்றொருமையால் அவை சமம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Write the left side over one denominator", ta: "இடப்பக்கத்தை ஒரே பகுதியுடன் எழுதுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-5': {
    understand: {
      en: "The square root is nonnegative. When extracting the square root of sine squared, use the absolute value of sine.",
      ta: "வர்க்கமூலத்தின் மதிப்பு குறையற்றது. சைனின் வர்க்கத்திலிருந்து வர்க்கமூலம் எடுக்கும்போது சைனின் தனிமதிப்பைப் பயன்படுத்த வேண்டும்."
    },
    plan: {
      en: "Multiply inside the root by the conjugate over itself. The denominator becomes sine squared. For the lesson's acute angle, sine is positive, so its absolute value equals sine.",
      ta: "வர்க்கமூலத்திற்குள் இணைக் காரணியைத் தொகுதியிலும் பகுதியிலும் பெருக்குக. பகுதி சைனின் வர்க்கமாக மாறும். இப்பாடத்தின் குறுங்கோணத்தில் சைன் மிகை. எனவே அதன் தனிமதிப்பு சைனுக்குச் சமம்."
    },
    verify: {
      en: "Recombining cosecant and cotangent gives one plus cosine over sine. Squaring it recovers the radicand, and its positive sign on the acute-angle domain selects the principal root. A negative sine would require the absolute value on the right.",
      ta: "கோசெகண்ட், கொடேஞ்சன்ட் ஆகியவற்றை ஒரே பின்னமாக எழுதினால் தொகுதி ஒன்றுடன் கொசைனைக் கூட்டிய மதிப்பு, பகுதி சைன். அதன் வர்க்கம் மூலத்தினுள் உள்ள கோவை. குறுங்கோணத்தில் மிகைக் குறி இருப்பதால் இது முதன்மை வர்க்கமூலம். சைன் குறை எனில் வலப்பக்கத்தில் தனிமதிப்பு தேவை."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Rationalize inside the square root", ta: "வர்க்கமூலத்திற்குள் பகுதியின் வடிவை மாற்றுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-6': {
    understand: {
      en: "The first term is secant divided by sine. Sine and cosine must both be nonzero.",
      ta: "முதல் உறுப்பு செகண்டைச் சைனால் வகுத்த மதிப்பு. சைனும் கொசைனும் பூச்சியமல்ல."
    },
    plan: {
      en: "Replace secant by its reciprocal form and use the product of sine and cosine as common denominator. The numerator simplifies by the Pythagorean identity.",
      ta: "செகண்டிற்குப் பதிலாக அதன் தலைகீழி வடிவைப் பயன்படுத்துக. சைன், கொசைன் பெருக்கலைப் பொதுப் பகுதியாக எழுதுக. தொகுதியைப் பித்தாகரஸ் முற்றொருமையால் சுருக்குக."
    },
    verify: {
      en: "Multiplying both sides by the common denominator gives one minus sine squared on the left and cosine squared on the right. These are equal.",
      ta: "இரு பக்கங்களையும் பொதுப் பகுதியால் பெருக்குக. இடப்பக்கம் ஒன்றிலிருந்து சைனின் வர்க்கத்தைக் கழித்த மதிப்பு, வலப்பக்கம் கொசைனின் வர்க்கம். இரண்டும் சமம்."
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Rewrite using sine and cosine", ta: "சைன், கொசைன் மூலம் மீண்டும் எழுதுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-7': {
    understand: {
      en: "Each term contains one factor from angle A and one from angle B. All four choices of a sine-square or cosine-square factor occur.",
      ta: "ஒவ்வொரு உறுப்பிலும் A கோணத்திலிருந்து ஒரு காரணியும் B கோணத்திலிருந்து ஒரு காரணியும் உள்ளது. சைன் வர்க்கம் அல்லது கொசைன் வர்க்கம் எடுக்கும் நான்கு சேர்க்கைகளும் உள்ளன."
    },
    plan: {
      en: "Group the two terms with sine squared of A, then the two with cosine squared of A. In each bracket the remaining factors add to one.",
      ta: "A-இன் சைன் வர்க்கம் உள்ள இரு உறுப்புகளையும், கொசைன் வர்க்கம் உள்ள இரு உறுப்புகளையும் தனித்தனியாகத் தொகுக்கவும். ஒவ்வோர் அடைப்புக்குறியிலும் எஞ்சிய காரணிகளின் கூட்டுத்தொகை ஒன்று."
    },
    verify: {
      en: "Multiply the sum of the two squared ratios for A by the corresponding sum for B. Expanding produces all four original terms, and each sum equals one.",
      ta: "A-க்கான இரு விகித வர்க்கங்களின் கூட்டுத்தொகையை B-க்கான அதே கூட்டுத்தொகையால் பெருக்குக. விரிக்கும்போது மூல நான்கு உறுப்புகளும் கிடைக்கும். ஒவ்வொரு கூட்டுத்தொகையும் ஒன்று."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Group the sine and cosine squares", ta: "சைன், கொசைன் வர்க்க உறுப்புகளைத் தொகுத்தல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-8': {
    understand: {
      en: "The given equation relates the sine and cosine of one angle. Cosine cannot be zero here, since the equation would then force sine to be zero as well.",
      ta: "தரப்பட்ட சமன்பாடு ஒரே கோணத்தின் சைன், கொசைனைத் தொடர்புபடுத்துகிறது. கொசைன் பூச்சியம் எனில் சமன்பாடு சைனையும் பூச்சியமாக்கும். இரண்டும் ஒரே நேரத்தில் பூச்சியமாக முடியாது."
    },
    plan: {
      en: "Square the given equality to obtain a difference of squares. Factor it and use the original equality for the sum factor before dividing.",
      ta: "தரப்பட்ட சமன்பாட்டை வர்க்கமாக்கி வர்க்கங்களின் வேறுபாட்டைப் பெறுக. காரணிப்படுத்தி, வகுக்குமுன் கூட்டுத் தொகைக் காரணிக்கு மூலச் சமன்பாட்டைப் பயன்படுத்துக."
    },
    verify: {
      en: "The given relation also writes sine as cosine times the square root of two minus one. Subtracting that factor of cosine from one leaves two minus the square root of two, equal to the square root of two times the original factor.",
      ta: "தரப்பட்ட தொடர்பிலிருந்து சைன் என்பது கொசைனை, 2-இன் வர்க்கமூலத்திலிருந்து 1-ஐக் கழித்த காரணியால் பெருக்கிய மதிப்பு. அக்காரணியை 1-இலிருந்து கழிக்கும்போது 2-இலிருந்து 2-இன் வர்க்கமூலத்தைக் கழித்த மதிப்பு கிடைக்கிறது. இது மூலக் காரணியை 2-இன் வர்க்கமூலத்தால் பெருக்கிய மதிப்புக்குச் சமம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Square the given equation and factor", ta: "தரப்பட்ட சமன்பாட்டை வர்க்கமாக்கிக் காரணிப்படுத்துதல்" } },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-6-example-6-9': {
    understand: {
      en: "The product contains three factors with reciprocal ratios. Work on the domain where sine and cosine are both nonzero.",
      ta: "பெருக்கலில் தலைகீழி விகிதங்கள் கொண்ட மூன்று காரணிகள் உள்ளன. சைனும் கொசைனும் பூச்சியமல்லாத வரையறைப் பகுதியில் கணக்கிடுக."
    },
    plan: {
      en: "Give each factor a single denominator. Replace one minus sine squared and one minus cosine squared using the Pythagorean identity, then cancel.",
      ta: "ஒவ்வொரு காரணிக்கும் ஒரு பகுதியை அமைக்கவும். ஒன்றிலிருந்து சைன் அல்லது கொசைன் வர்க்கத்தைக் கழித்த வடிவங்களைப் பித்தாகரஸ் முற்றொருமையால் மாற்றி பொதுக்காரணிகளை நீக்குக."
    },
    verify: {
      en: "The first two factors multiply to the product of sine and cosine. The third is the reciprocal of that same product, giving one.",
      ta: "முதல் இரு காரணிகளைப் பெருக்கினால் சைன், கொசைன் பெருக்கல் கிடைக்கும். மூன்றாவது அதன் தலைகீழி. மொத்தப் பெருக்கற்பலன் ஒன்று."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Convert all three factors into sine and cosine", ta: "மூன்று காரணிகளையும் சைன், கொசைன் வடிவிற்கு மாற்றுதல்" } },
      { indexes: [2, 3], marks: 2 }
    ]
  },
  'c10-6-example-6-10': {
    understand: {
      en: "Both numerators are sine. The denominators are one plus cosine and one minus cosine.",
      ta: "இரு தொகுதிகளும் சைன். பகுதிகள் ஒன்றுடன் கொசைனைக் கூட்டியதும் ஒன்றிலிருந்து கொசைனைக் கழித்ததுமாகும்."
    },
    plan: {
      en: "Combine the fractions. The conjugate denominator becomes sine squared and the opposite cross terms cancel in the numerator.",
      ta: "பின்னங்களை இணைக்கவும். இணைக் காரணிகள் உள்ள பகுதி சைனின் வர்க்கமாக மாறுகிறது. தொகுதியில் எதிர்க்குறியுள்ள குறுக்கு உறுப்புகள் நீங்குகின்றன."
    },
    verify: {
      en: "Multiplying both sides by sine squared on the common domain gives twice sine. The original denominators exclude zero sine, so the cancellation is legal.",
      ta: "பொது வரையறைப் பகுதியில் இரு பக்கங்களையும் சைனின் வர்க்கத்தால் பெருக்கினால் சைனின் இருமடங்கு கிடைக்கும். மூலப் பகுதிகளில் சைன் பூச்சியமாகும் கோணங்கள் விலக்கப்படுவதால் காரணியை நீக்கலாம்."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Put the two fractions over a common denominator", ta: "இரு பின்னங்களையும் ஒரே பகுதியுடன் எழுதுதல்" } },
      { indexes: [2, 3], marks: 1 }
    ]
  },
  'c10-6-example-6-11': {
    understand: {
      en: "P is the sum of cosecant and cotangent. Their difference multiplied by their sum equals one, so P is nonzero wherever the ratios are defined.",
      ta: "P என்பது கோசெகண்ட், கொடேஞ்சன்ட் ஆகியவற்றின் கூட்டுத்தொகை. அவற்றின் வேறுபாட்டையும் கூட்டுத்தொகையையும் பெருக்கினால் ஒன்று. எனவே விகிதங்கள் வரையறுக்கப்படும் இடத்தில் P பூச்சியமல்ல."
    },
    plan: {
      en: "Use the product of sum and difference to write the difference as the reciprocal of P. Add and subtract those two equations to isolate the two ratios, then divide cotangent by cosecant.",
      ta: "கூட்டுத்தொகை, வேறுபாடு ஆகியவற்றின் பெருக்கலைக் கொண்டு வேறுபாட்டை P-இன் தலைகீழியாக எழுதுக. இரு சமன்பாடுகளைக் கூட்டியும் கழித்தும் விகிதங்களைத் தனியாக்குக. பிறகு கொடேஞ்சன்டைக் கோசெகண்டால் வகுக்கவும்."
    },
    verify: {
      en: "The resulting ratio is cosine because the sine in the two reciprocal definitions cancels. The final denominator is one plus a real square, which is positive.",
      ta: "இரு வரையறைகளிலும் உள்ள சைன் காரணி நீங்குவதால் கிடைக்கும் விகிதம் கொசைன். இறுதிப் பகுதியில் ஒரு மெய்யெண்ணின் வர்க்கத்துடன் ஒன்று சேர்வதால் அது மிகை."
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: "Find the reciprocal relation for the difference", ta: "வேறுபாட்டிற்கான தலைகீழித் தொடர்பைக் காணுதல்" } },
      { indexes: [1, 2], marks: 2 },
      { indexes: [3, 4], marks: 2 }
    ]
  },
  'c10-6-example-6-12': {
    understand: {
      en: "The two tangent terms use different angles. The expression requires nonzero cosine for each angle.",
      ta: "இரு டேஞ்சன்ட் உறுப்புகளும் வெவ்வேறு கோணங்களைப் பயன்படுத்துகின்றன. இரு கோணங்களுக்கும் கொசைன் பூச்சியமல்ல."
    },
    plan: {
      en: "Write both terms as sine squared divided by cosine squared. Form their common denominator and replace the cosine squares in the numerator.",
      ta: "இரு உறுப்புகளையும் சைன் வர்க்கத்தைக் கொசைன் வர்க்கத்தால் வகுத்த வடிவில் எழுதுக. பொதுப் பகுதியை அமைத்துத் தொகுதியிலுள்ள கொசைன் வர்க்கங்களை மாற்றுக."
    },
    verify: {
      en: "Swapping the angles reverses the sign on both sides and leaves the denominator unchanged. With B zero, both sides reduce to tangent squared of A.",
      ta: "கோணங்களை இடம் மாற்றினால் இரு பக்கங்களின் குறிகளும் மாறும். பகுதி மாறாது. B பூச்சியம் எனில் இரு பக்கங்களும் A-இன் டேஞ்சன்ட் வர்க்கமாகச் சுருங்குகின்றன."
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: "Rewrite tangent squares with a common denominator", ta: "டேஞ்சன்ட் வர்க்கங்களை ஒரே பகுதியுடன் எழுதுதல்" } },
      { indexes: [2, 3], marks: 2 }
    ]
  },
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
  },
  'c10-6-ex6-1-q2-i': {
    understand: { en: "Both tangent and cotangent are used, and the denominator cannot vanish. This excludes zero sine, zero cosine and tangent squared equal to one.", ta: "டேஞ்சன்ட், கொடேஞ்சன்ட் இரண்டும் உள்ளன. பகுதி பூச்சியமாகக் கூடாது. எனவே சைன் அல்லது கொசைன் பூச்சியமான கோணங்களும் டேஞ்சன்ட் வர்க்கம் ஒன்று ஆகும் கோணங்களும் விலக்கப்படும்." },
    plan: { en: "Use the reciprocal relationship to express the denominator in terms of tangent squared. Cancel the shared numerator only on the stated domain.", ta: "தலைகீழித் தொடர்பால் பகுதியை டேஞ்சன்ட் வர்க்கத்தின் மூலம் எழுதுக. பொதுத் தொகுதியைச் சொல்லப்பட்ட வரையறைப் பகுதியில் மட்டும் நீக்குக." },
    verify: { en: "At 60°, tangent squared is 3 and cotangent squared is 1/3. The original fraction has numerator −2 and denominator −2/3, so it equals 3. Both negative signs cancel.", ta: "60°-இல் டேஞ்சன்ட் வர்க்கம் 3; கொடேஞ்சன்ட் வர்க்கம் 1/3. தொடக்கப் பின்னத்தின் தொகுதி −2, பகுதி −2/3. இரண்டு எதிர்மக் குறிகளும் நீங்கி, மதிப்பு 3 ஆகிறது." },
    historicalMarks: 2,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Rewrite the denominator in terms of tangent squared.", "ta": "பகுதியை டேஞ்சன்ட் வர்க்கத்தின் மூலம் மாற்றி எழுதுக."}}, {"indexes": [2, 3, 4, 5], "marks": 1}]
  },
  'c10-6-ex6-1-q3-i': {
    understand: { en: "The square root represents its nonnegative value. For the acute-angle setting, cosine is positive, so removing its square from the radical preserves the sign.", ta: "வர்க்கமூலம் எதிர்மமற்ற மதிப்பைக் குறிக்கிறது. குறுங்கோணத்தில் கொசைன் நேர்மம். ஆகவே வர்க்கமூலத்திலிருந்து அதன் வர்க்கத்தை நீக்கும்போது குறி மாறாது." },
    plan: { en: "Multiply the fraction by the conjugate factor over itself. Replace the difference of sine squares by cosine squared and take the positive root.", ta: "இணைக் காரணியைத் தொகுதி, பகுதி இரண்டிலும் பெருக்குக. சைன் வர்க்கம் சார்ந்த வர்க்க வேறுபாட்டுக்குப் பதில் கொசைன் வர்க்கத்தைக் கொண்டு நேர்ம வர்க்கமூலத்தை எடுக்கவும்." },
    verify: { en: "At 30° the radical is √3, and the sum of secant and tangent is 2/√3 + 1/√3 = √3. More generally the displayed identity extends to the defined domain with positive cosine.", ta: "30°-இல் வர்க்கமூலம் √3. சீக்கன்ட், டேஞ்சன்ட் கூடுதல் 2/√3 + 1/√3 = √3. பொதுவாகக் கொசைன் நேர்மமாக வரையறுக்கப்படும் பகுதியிலும் இந்த முற்றொருமை பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the radicand with a squared numerator.", "ta": "வர்க்கத் தொகுதியுடன் மூலத்திற்குள் உள்ள பின்னத்தை எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q3-ii': {
    understand: { en: "The two radicands are reciprocals. Each principal square root is nonnegative, and the acute-angle assumption makes cosine positive.", ta: "மூலத்திற்குள் உள்ள இரு பின்னங்களும் ஒன்றுக்கொன்று தலைகீழிகள். முதன்மை வர்க்கமூலங்கள் எதிர்மமற்றவை. குறுங்கோணம் என்ற அனுமானத்தால் கொசைன் நேர்மம்." },
    plan: { en: "Rationalize the two radicands separately. Their roots then have the same cosine denominator and opposite sine terms in the numerators.", ta: "மூலத்திற்குள் உள்ள இரு பின்னங்களையும் தனித்தனியாக இணைக்காரணியால் மாற்றுக. மூலங்களை எடுத்தால் ஒரே கொசைன் பகுதியும் தொகுதிகளில் எதிர்ச் சைன் உறுப்புகளும் கிடைக்கும்." },
    verify: { en: "At 30°, the roots are √3 and 1/√3, which add to 4/√3. Twice the secant is also 4/√3.", ta: "30°-இல் வர்க்கமூலங்கள் √3, 1/√3. கூடுதல் 4/√3. சீக்கன்டின் இருமடங்கும் 4/√3." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Express both radicals with a common cosine denominator.", "ta": "இரு வர்க்கமூலங்களையும் பொது கொசைன் பகுதியுடன் எழுதுக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-6-ex6-1-q4-i': {
    understand: { en: "The sixth powers are cubes of the squared ratios. The difference between secant squared and tangent squared is one when cosine is nonzero.", ta: "ஆறாம் அடுக்குகள் வர்க்க விகிதங்களின் கனங்கள். கொசைன் பூச்சியமல்ல எனில் சீக்கன்ட் வர்க்கம், டேஞ்சன்ட் வர்க்கம் ஆகியவற்றின் வேறுபாடு ஒன்று." },
    plan: { en: "Cube the squared-ratio identity and group the middle terms by their common product. Replace the remaining difference by one.", ta: "வர்க்க விகித முற்றொருமையைக் கனப்படுத்துக. நடு உறுப்புகளின் பொதுப் பெருக்கலைக் காரணியாக்கி மீதமுள்ள வேறுபாட்டுக்கு ஒன்று எனப் பதிலிடுக." },
    verify: { en: "At 45°, the squared ratios are 2 and 1. The left side is 8, and the terms on the right add to 1 + 6 + 1 = 8.", ta: "45°-இல் விகிதங்களின் வர்க்கங்கள் 2, 1. இடப்பக்கம் 8. வலப்பக்க உறுப்புகளின் கூடுதல் 1 + 6 + 1 = 8." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Cube the Pythagorean identity for secant and tangent.", "ta": "சீக்கன்ட், டேஞ்சன்ட் சார்ந்த பிதாகரஸ் முற்றொருமையைக் கனப்படுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q4-ii': {
    understand: { en: "Each square creates a cross term. The left and right expressions both require nonzero sine and cosine.", ta: "ஒவ்வொரு வர்க்கத்திலும் கலப்பு உறுப்பு தோன்றும். இடப்பக்க, வலப்பக்கக் கோவைகள் இரண்டிற்கும் சைனும் கொசைனும் பூச்சியமல்லாமல் இருக்க வேண்டும்." },
    plan: { en: "Expand the two squares on the left. Add sine squared and cosine squared, and combine the cross terms over a common denominator.", ta: "இடப்பக்க இரு வர்க்கங்களை விரிக்கவும். சைன், கொசைன் வர்க்கங்களைக் கூட்டி, கலப்பு உறுப்புகளைப் பொதுப் பகுதிக்கு மாற்றி இணைக்கவும்." },
    verify: { en: "The sum of tangent and cotangent is the reciprocal of the product of sine and cosine. This matches the product of secant and cosecant needed to refactor the right side.", ta: "டேஞ்சன்ட், கொடேஞ்சன்ட் கூடுதல் சைன், கொசைன் பெருக்கலின் தலைகீழி. வலப்பக்கத்தை மீண்டும் வர்க்கமாக்கத் தேவையான சீக்கன்ட், கொசீக்கன்ட் பெருக்கலுடன் இது பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Expand and collect the squares and cross terms.", "ta": "வர்க்கங்களையும் கலப்பு உறுப்புகளையும் விரித்து ஒருங்கிணைக்கவும்."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q5-i': {
    understand: { en: "The expression exists when cosine is nonzero. The fourth power of sine appears inside a difference of squares.", ta: "கொசைன் பூச்சியமல்லாதபோது கோவை வரையறுக்கப்படுகிறது. சைனின் நான்காம் அடுக்கு வர்க்கங்களின் வேறுபாட்டில் உள்ளது." },
    plan: { en: "Factor one minus sine to the fourth power. Convert secant and tangent to sine and cosine, then use the shared cosine-squared denominator.", ta: "ஒன்றிலிருந்து சைனின் நான்காம் அடுக்கைக் கழித்த கோவையைக் காரணிப்படுத்துக. சீக்கன்ட், டேஞ்சன்டை சைன், கொசைன் மூலம் மாற்றிப் பொது கொசைன் வர்க்கப் பகுதியைப் பயன்படுத்துக." },
    verify: { en: "The identity can also be checked by writing one plus sine squared as two minus cosine squared. The first product becomes two secant squared minus one, and subtracting two tangent squared leaves one.", ta: "ஒன்றுடன் சைன் வர்க்கத்தைக் கூட்டியதை இரண்டிலிருந்து கொசைன் வர்க்கத்தைக் கழித்ததாக எழுதியும் சரிபார்க்கலாம். முதல் பெருக்கல் சீக்கன்ட் வர்க்கத்தின் இருமடங்கிலிருந்து ஒன்று கழித்த மதிப்பு. அதிலிருந்து டேஞ்சன்ட் வர்க்கத்தின் இருமடங்கைக் கழித்தால் ஒன்று மீதம்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Factor the fourth-power difference.", "ta": "நான்காம் அடுக்கு வேறுபாட்டைக் காரணிப்படுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q5-ii': {
    understand: { en: "Both quotients include reciprocal ratios. On the common domain sine and cosine are nonzero, which also excludes sine equal to −1.", ta: "இரு பின்னங்களிலும் தலைகீழி விகிதங்கள் உள்ளன. பொதுப் பகுதியில் சைனும் கொசைனும் பூச்சியமல்ல. இதனால் சைன் −1 என்பதும் விலக்கப்படுகிறது." },
    plan: { en: "Write cotangent as cosine divided by sine. Factor and cancel cosine, then recognize cosecant as reciprocal sine.", ta: "கொடேஞ்சன்டை சைனால் வகுக்கப்பட்ட கொசைனாக எழுதுக. கொசைனைப் பொதுக்காரணியாக நீக்கி, சைனின் தலைகீழி கொசீக்கன்ட் என்பதைக் காண்க." },
    verify: { en: "At 30°, both sides reduce to one third. On the left the common factor cosine multiplies 2 − 1 and 2 + 1. On the right cosecant equals 2 directly.", ta: "30°-இல் இரு பக்கங்களும் மூன்றில் ஒரு பங்காகச் சுருங்குகின்றன. இடப்பக்கத்தில் கொசைன் என்ற பொதுக்காரணி 2 − 1, 2 + 1 இரண்டையும் பெருக்குகிறது. வலப்பக்கத்தில் கொசீக்கன்ட் நேரடியாக 2." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Replace cotangent and factor the same cosine from top and bottom.", "ta": "கொடேஞ்சன்டை மாற்றி, தொகுதி, பகுதியிலிருந்து ஒரே கொசைனைப் பொதுக்காரணியாக எடுக்கவும்."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q6-i': {
    understand: { en: "Both original denominators must be nonzero. The numerator after addition compares differences of sine and cosine squares at A and B.", ta: "தொடக்க இரு பகுதிகளும் பூச்சியமல்ல. கூட்டலுக்குப் பின் தொகுதி A, B-இல் சைன், கொசைன் வர்க்க வேறுபாடுகளை ஒப்பிடுகிறது." },
    plan: { en: "Use a common denominator. Factor each new numerator product as a difference of squares and group the terms by angle.", ta: "பொதுப் பகுதியைப் பயன்படுத்துக. புதிய தொகுதியின் ஒவ்வொரு பெருக்கலையும் வர்க்க வேறுபாடாக மாற்றி, கோணத்தின்படி உறுப்புகளைச் சேர்க்கவும்." },
    verify: { en: "For each angle the sine and cosine squares sum to one. The numerator is their difference, zero, independently of the allowed denominator values.", ta: "ஒவ்வொரு கோணத்திற்கும் சைன், கொசைன் வர்க்கங்களின் கூடுதல் ஒன்று. தொகுதி அவற்றின் வேறுபாடு பூச்சியம். அனுமதிக்கப்படும் பகுதி மதிப்புகள் எதுவாயினும் இது பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Combine the two fractions over a common denominator.", "ta": "இரு பின்னங்களையும் பொதுப் பகுதியுடன் கூட்டுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q6-ii': {
    understand: { en: "The two fractions use the sum and difference of sine and cosine. Each may be cancelled only when it is nonzero.", ta: "இரு பின்னங்களிலும் சைன், கொசைன் ஆகியவற்றின் கூடுதலும் வேறுபாடும் உள்ளன. அவை பூச்சியமல்லாதபோது மட்டும் நீக்கலாம்." },
    plan: { en: "Factor the cube sum and cube difference. After cancellation, add the two resulting expressions and simplify by the Pythagorean identity.", ta: "கனக் கூடுதலையும் கன வேறுபாட்டையும் காரணிப்படுத்துக. பொதுக்காரணிகளை நீக்கிய பின் கிடைக்கும் கோவைகளைக் கூட்டிப் பிதாகரஸ் முற்றொருமையால் சுருக்குக." },
    verify: { en: "At A = 0°, the first quotient is 1 and the second quotient is also 1. In general the mixed sine–cosine terms cancel and the two sums of squares contribute one each.", ta: "A = 0° எனில் முதல் பின்னம் 1, இரண்டாம் பின்னமும் 1. பொதுவாக சைன், கொசைன் கலப்பு உறுப்புகள் நீங்குகின்றன. வர்க்கக் கூடுதல்கள் தலா ஒன்று தருகின்றன." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Factor both cubic numerators.", "ta": "இரு கனத் தொகுதிகளையும் காரணிப்படுத்துக."}}, {"indexes": [1], "marks": 3}]
  },
  'c10-6-ex6-1-q8-i': {
    understand: { en: "The two definitions share the numerator cosine of alpha. Sine and cosine of beta must both be nonzero.", ta: "இரு வரையறைகளுக்கும் ஆல்ஃபாவின் கொசைன் பொதுத் தொகுதி. பீட்டாவின் சைன், கொசைன் இரண்டும் பூச்சியமல்ல." },
    plan: { en: "Square and substitute both ratios. Collect their common numerator and use a common denominator before multiplying by cosine squared of beta.", ta: "இரு விகிதங்களையும் வர்க்கப்படுத்திப் பிரதியிடுக. பொதுத் தொகுதியைத் திரட்டி, பீட்டா கொசைன் வர்க்கத்தால் பெருக்கும் முன் பொதுப் பகுதியைப் பயன்படுத்துக." },
    verify: { en: "An alternative proof uses m times cosine beta = n times sine beta. After squaring, the claimed left side is n squared multiplied by the sum of beta's sine and cosine squares.", ta: "மற்றொரு நிரூபணத்தில் m × பீட்டாவின் கொசைன் = n × பீட்டாவின் சைன். வர்க்கப்படுத்தியபின் கேட்ட இடப்பக்கம் n வர்க்கத்தைப் பீட்டாவின் சைன், கொசைன் வர்க்கங்களின் கூடுதலால் பெருக்கியதாகும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Substitute the squared definitions of m and n.", "ta": "m, n வரையறைகளை வர்க்கப்படுத்திப் பிரதியிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q8-ii': {
    understand: { en: "Read the two-thirds power as the square of the real cube root. Tangent, cotangent, and secant must all be defined.", ta: "மூன்றில் இரண்டு அடுக்கை மெய்க் கனமூலத்தின் வர்க்கமாக வாசிக்கவும். டேஞ்சன்ட், கொடேஞ்சன்ட், சீக்கன்ட் மூன்றும் வரையறுக்கப்பட வேண்டும்." },
    plan: { en: "Express x and y using sine and cosine. The two products are cubes, so recover secant and tangent by taking cube roots before squaring.", ta: "x, y-ஐ சைன், கொசைன் மூலம் எழுதுக. இரு பெருக்கல்களும் கனங்கள். எனவே வர்க்கப்படுத்தும் முன் கனமூலத்தால் சீக்கன்ட், டேஞ்சன்டைப் பெறுக." },
    verify: { en: "At 45°, x = 2 and y = 1/√2. Their products have cube roots √2 and 1. The difference of their squares is one.", ta: "45°-இல் x = 2, y = 1/√2. கேட்ட இரு பெருக்கல்களின் கனமூலங்கள் √2, 1. அவற்றின் வர்க்க வேறுபாடு ஒன்று." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Simplify x and y in sine and cosine.", "ta": "x, y-ஐ சைன், கொசைன் மூலம் சுருக்குக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q9-i': {
    understand: { en: "The variable p is the sum of two ratios and q adds their reciprocals. The common domain requires that neither original ratio be zero.", ta: "p என்பது இரு விகிதங்களின் கூடுதல். q அவற்றின் தலைகீழிகளைக் கூட்டுகிறது. பொதுப் பகுதியில் எந்தத் தொடக்க விகிதமும் பூச்சியமாகக் கூடாது." },
    plan: { en: "Expand p squared to find p squared minus one. Express q over a common denominator, then multiply and cancel the shared product.", ta: "p வர்க்கத்தை விரித்து p வர்க்கம் கழித்தல் ஒன்று என்பதைக் காண்க. q-ஐப் பொதுப் பகுதியில் எழுதி, பெருக்கும்போது பொது பெருக்கலை நீக்குக." },
    verify: { en: "At 45°, p is √2 and q is 2√2, so q times p squared minus one equals 2√2, exactly twice p.", ta: "45°-இல் p என்பது √2, q என்பது 2√2. p வர்க்கத்திலிருந்து ஒன்றைக் கழித்ததை q-ஆல் பெருக்கினால் 2√2. அது p-இன் இருமடங்கு." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Express p squared minus one and combine the reciprocals in q.", "ta": "p வர்க்கம் கழித்தல் ஒன்றை எழுதி q-இன் தலைகீழிகளை இணைக்கவும்."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q9-ii': {
    understand: { en: "The given premise allows sine to be written with a factor that depends only on cosine squared. Squaring is used to deduce the result from the premise.", ta: "கொடுத்த நிபந்தனையில் சைனுடன் கொசைன் வர்க்கத்தை மட்டும் சார்ந்த காரணியை எழுதலாம். நிபந்தனையிலிருந்து முடிவைப் பெற வர்க்கப்படுத்தப்படுகிறது." },
    plan: { en: "Replace one plus sine squared by two minus cosine squared. Square both sides, replace sine squared, and expand in powers of cosine squared.", ta: "ஒன்று கூட்டல் சைன் வர்க்கத்துக்குப் பதிலாக இரண்டு கழித்தல் கொசைன் வர்க்கத்தை எழுதுக. இருபக்கமும் வர்க்கப்படுத்தி, சைன் வர்க்கத்தை மாற்றி கொசைன் வர்க்கத்தின் அடுக்குகளில் விரிக்கவும்." },
    verify: { en: "Let u be cosine squared. The squared premise gives (1 − u)(2 − u)² = u². Expanding and collecting gives u³ − 4u² + 8u − 4 = 0, which is the target in u.", ta: "u என்பது கொசைன் வர்க்கம் என்க. வர்க்கப்படுத்திய நிபந்தனை (1 − u)(2 − u)² = u² எனத் தருகிறது. விரித்துத் திரட்டினால் u³ − 4u² + 8u − 4 = 0. இதுவே u-இல் கேட்ட வடிவம்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Rewrite the premise using a factor in cosine squared.", "ta": "கொசைன் வர்க்கக் காரணியால் நிபந்தனையை மாற்றி எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-1-q10': {
    understand: { en: "The equation gives the reciprocal of a. In its real defined domain, a is nonzero and sine cannot equal either endpoint −1 or 1.", ta: "சமன்பாடு a-இன் தலைகீழியைத் தருகிறது. வரையறுக்கப்படும் மெய்ப் பகுதியில் a பூச்சியமல்ல. சைன் −1 அல்லது 1 என்ற எல்லை மதிப்பை அடையாது." },
    plan: { en: "Invert and square the given equation. Use the cosine-squared identity and cancel the common factor, then substitute in the target quotient.", ta: "கொடுத்த சமன்பாட்டைத் தலைகீழாக்கி வர்க்கப்படுத்துக. கொசைன் வர்க்க முற்றொருமையால் பொதுக்காரணியை நீக்கி, கேட்ட பின்னத்தில் பிரதியிடுக." },
    verify: { en: "At θ = 30°, a is √3. The target ratio is (3 − 1)/(3 + 1) = 1/2, matching sine of 30°.", ta: "θ = 30° எனில் a என்பது √3. கேட்ட விகிதம் (3 − 1)/(3 + 1) = 1/2. இது 30° சைன் மதிப்புடன் பொருந்துகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find a squared in terms of sine.", "ta": "a வர்க்கத்தைச் சைன் மூலம் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-3-q1': {
    understand: { en: "The angle of depression at the top equals the angle of elevation at the car. The requested distance is horizontal.", ta: "மேலுள்ள இறக்கக்கோணம் மகிழுந்திலுள்ள ஏற்றக்கோணத்திற்குச் சமம். கேட்டது கிடைத்தளத் தொலைவு." },
    plan: { en: "Use tangent of 30° as the vertical height divided by the ground distance, then solve for the distance.", ta: "30° டேஞ்சன்டைச் செங்குத்து உயரத்தைக் கிடைத்தளத் தொலைவால் வகுத்த விகிதமாகப் பயன்படுத்தித் தொலைவைக் காண்க." },
    verify: { en: "A rise of 50√3 over a run of 150 gives √3/3, the tangent of 30°.", ta: "150 கிடைத்தளத் தொலைவில் 50√3 உயரம் எனில் விகிதம் √3/3. அதுவே 30° டேஞ்சன்ட்." },
    historicalMarks: 2,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Form the right triangle with the rock height and ground distance.", "ta": "பாறை உயரத்தையும் தரைத் தொலைவையும் கொண்டு செங்கோண முக்கோணத்தை அமைக்கவும்."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-6-ex6-3-q2': {
    understand: { en: "The two roof heights differ by the vertical leg of the sight triangle. Its horizontal leg is the 70 m building separation.", ta: "கூரை உயரங்களின் வேறுபாடே பார்வை முக்கோணத்தின் செங்குத்துப் பக்கம். அதன் கிடைத்தளப் பக்கம் கட்டடங்களுக்கு இடையிலான 70 மீ." },
    plan: { en: "At 45° the vertical drop equals the horizontal run. Subtract this drop from the taller building's height.", ta: "45°-இல் செங்குத்து இறக்கமும் கிடைத்தளத் தொலைவும் சமம். இந்த இறக்கத்தை உயரமான கட்டட உயரத்திலிருந்து கழிக்கவும்." },
    verify: { en: "The derived roof at 50 m is 70 m below the 120 m roof. The equal 70 m legs give a 45° line of sight.", ta: "பெற்ற 50 மீ கூரை, 120 மீ கூரைக்கு 70 மீ கீழே உள்ளது. சமமான 70 மீ பக்கங்கள் 45° பார்வைக்கோட்டைத் தருகின்றன." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Relate the two roof heights to the sight triangle.", "ta": "இரு கூரை உயரங்களையும் பார்வை முக்கோணத்துடன் தொடர்புபடுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-3-q3': {
    understand: { en: "Both sightings have the same horizontal distance to the post. A larger depression angle looks down to the bottom, so 60° is paired with the full tower height.", ta: "இரு பார்வைகளுக்கும் கம்பம் வரையிலான கிடைத்தளத் தொலைவு ஒன்றே. அதிக இறக்கக்கோணம் கம்பத்தின் அடியை நோக்குகிறது. 60° முழுக் கோபுர உயரத்துடன் பொருந்தும்." },
    plan: { en: "Use the bottom sighting to get horizontal distance. Use the 38° sighting to get the drop from the tower top to the post top and subtract it from 60 m.", ta: "அடிப் பார்வையிலிருந்து கிடைத்தளத் தொலைவைப் பெறுக. 38° பார்வையிலிருந்து இரு உச்சிகளுக்கிடையேயான இறக்கத்தைக் கண்டு 60 மீ-இலிருந்து கழிக்கவும்." },
    verify: { en: "The derived post height leaves a 27.07 m drop. Dividing by about 34.64 m gives 0.781 after rounding, consistent with the supplied tangent 0.7813.", ta: "பெற்ற கம்ப உயரத்தால் 27.07 மீ இறக்கம் எஞ்சுகிறது. அதைச் சுமார் 34.64 மீ-ஆல் வகுத்தால் வட்டமிடலுக்குப் பின் சுமார் 0.781. கொடுத்த டேஞ்சன்ட் 0.7813-க்கு இது பொருந்துகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find the horizontal distance with the steeper sight line.", "ta": "அதிக இறக்கமுள்ள பார்வைக்கோட்டைக் கொண்டு கிடைத்தளத் தொலைவைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-3-q4': {
    understand: { en: "Both boats are on the same side of the point below the plane in the textbook model. Their angles use the same vertical height of 1800 m.", ta: "பாடநூல் மாதிரியில் விமானத்தின் கீழுள்ள புள்ளிக்கு ஒரே பக்கத்தில் இரு படகுகளும் உள்ளன. அவற்றின் கோணங்களுக்கு ஒரே செங்குத்து உயரம் 1800 மீ." },
    plan: { en: "Find both horizontal distances with tangent, placing the 60° boat nearer. Subtract the nearer distance from the farther one.", ta: "டேஞ்சன்ட் மூலம் இரு கிடைத்தளத் தொலைவுகளையும் காண்க. 60° படகு அருகில் உள்ளது. தொலைவிலுள்ள படகின் தொலைவிலிருந்து அருகிலுள்ளதைக் கழிக்கவும்." },
    verify: { en: "The 30° run is three times the 60° run, so the gap equals twice the 60° run. This gives 1200√3 m.", ta: "30° கிடைத்தளத் தொலைவு 60° தொலைவின் மும்மடங்கு. இடைவெளி 60° தொலைவின் இருமடங்கு. ஆகவே அது 1200√3 மீ." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 3, "title": {"en": "Calculate the two distances from the point below the aircraft.", "ta": "விமானத்தின் கீழுள்ள புள்ளியிலிருந்து இரு தொலைவுகளையும் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-3-q5': {
    understand: { en: "The ships are on opposite sides of the lighthouse foot, on a line through it. Their separation is the sum of the two ground distances.", ta: "கப்பல்கள் கலங்கரை விளக்கத்தின் அடிக்கு எதிரெதிர் பக்கங்களில் ஒரே கோட்டில் உள்ளன. அவற்றுக்கிடையிலான தொலைவு இரு தரைத் தொலைவுகளின் கூடுதல்." },
    plan: { en: "Divide the lighthouse height by each tangent. Add the resulting distances using a common denominator.", ta: "கலங்கரை விளக்க உயரத்தை ஒவ்வொரு டேஞ்சன்டாலும் வகுக்கவும். கிடைக்கும் தொலைவுகளைப் பொதுப் பகுதியுடன் கூட்டுக." },
    verify: { en: "If h equals √3 m, the two runs are 3 m and 1 m. The 4 m total agrees with 4h/√3.", ta: "h என்பது √3 மீ எனில் இரு கிடைத்தளத் தொலைவுகள் 3 மீ, 1 மீ. அவற்றின் கூடுதல் 4 மீ என்பது 4h/√3 உடன் பொருந்துகிறது." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 3, "title": {"en": "Form the tangent relation on each side of the lighthouse.", "ta": "கலங்கரை விளக்கத்தின் ஒவ்வொரு பக்கத்திலும் டேஞ்சன்ட் தொடர்பை அமைக்கவும்."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-3-q6': {
    understand: { en: "The lift moves vertically, so the distance along the ground to the fountain stays fixed at 30√3 feet.", ta: "மின்தூக்கி செங்குத்தாக நகர்வதால் நீரூற்றுக்கான தரைத் தொலைவு 30√3 அடியாக மாறாமல் உள்ளது." },
    plan: { en: "Use the 30° angle to find the lift's later height. Subtract the later height from 90 feet and divide by two minutes.", ta: "30° கோணத்திலிருந்து மின்தூக்கியின் பிந்தைய உயரத்தைக் காண்க. அதை 90 அடியிலிருந்து கழித்து இரு நிமிடங்களால் வகுக்கவும்." },
    verify: { en: "At the derived speed of 30 feet per minute, the lift falls 60 feet in two minutes. A remaining height of 30 feet over 30√3 feet gives tangent 30°.", ta: "பெற்ற நிமிடத்திற்கு 30 அடி வேகத்தில் மின்தூக்கி இரண்டு நிமிடங்களில் 60 அடி இறங்கும். 30√3 அடி தரைத் தொலைவுக்கு 30 அடி மீதி உயரம் 30° டேஞ்சன்டைத் தருகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find the lift height after the angle becomes 30°.", "ta": "கோணம் 30° ஆன பின் மின்தூக்கி உயரத்தைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-4-q1': {
    understand: { en: "A horizontal line from the first treetop separates the second tree into a lower segment 13 m high and an unknown upper segment.", ta: "முதல் மர உச்சியிலிருந்து வரையும் கிடைக்கோடு இரண்டாம் மரத்தை 13 மீ உயரக் கீழ்ப்பகுதியாகவும் தெரியாத மேற்பகுதியாகவும் பிரிக்கிறது." },
    plan: { en: "Use the 30° depression to find the gap. The 45° rise equals the gap, so add it to 13 m.", ta: "30° இறக்கக்கோணத்தால் இடைவெளியைக் காண்க. 45° ஏற்றத்தின் உயரம் அந்த இடைவெளிக்குச் சமம். அதை 13 மீ-உடன் கூட்டுக." },
    verify: { en: "A 22.52 m gap gives a drop/run ratio of about 0.577 and an upper rise/run ratio of one, consistent with 30° and 45°.", ta: "22.52 மீ இடைவெளியில் இறக்கம், கிடைத்தளத் தொலைவு விகிதம் சுமார் 0.577. மேல் ஏற்றம், கிடைத்தளத் தொலைவு விகிதம் ஒன்று. இவை 30°, 45° உடன் பொருந்துகின்றன." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Write tangent relations for the downward and upward views.", "ta": "கீழ்நோக்கு, மேல்நோக்குப் பார்வைகளுக்கு டேஞ்சன்ட் தொடர்புகளை எழுதுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 1}]
  },
  'c10-6-ex6-4-q2': {
    understand: { en: "The waterline at the hill base is 40 m below the deck. The hilltop is above the deck, so its total height includes both vertical pieces.", ta: "குன்றின் அடியிலுள்ள நீர்மட்டம் கப்பல் தளத்திலிருந்து 40 மீ கீழே. குன்றின் உச்சி தளத்திற்கு மேலே உள்ளது. எனவே மொத்த உயரத்தில் இரு செங்குத்துப் பகுதிகளும் அடங்கும்." },
    plan: { en: "Use the 30° downward sight to get the horizontal distance, then multiply that distance by tangent 60° to get the rise above deck level.", ta: "30° கீழ்நோக்குப் பார்வையால் கிடைத்தளத் தொலைவைக் காண்க. தளத்திற்கு மேலுள்ள உயரத்துக்கு அந்தத் தொலைவை 60° டேஞ்சன்டால் பெருக்குக." },
    verify: { en: "A 160 m hilltop is 120 m above the deck. With distance 40√3 m, its rise/run ratio is √3 and the base drop/run ratio is 1/√3.", ta: "160 மீ குன்றின் உச்சி கப்பல் தளத்தைவிட 120 மீ மேலே. 40√3 மீ தொலைவில் ஏற்ற விகிதம் √3, அடி இறக்க விகிதம் 1/√3." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Set up both right triangles from deck level.", "ta": "கப்பல் தள மட்டத்திலிருந்து இரு செங்கோண முக்கோணங்களையும் அமைக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-6-ex6-4-q3': {
    understand: { en: "The reflection is as far below the lake surface as the cloud is above it. Both sight lines share the same horizontal run.", ta: "மேகம் ஏரிப் பரப்பிற்கு எவ்வளவு மேலே உள்ளதோ அதன் பிம்பம் அவ்வளவு கீழே உள்ளது. இரு பார்வைக்கோடுகளுக்கும் ஒரே கிடைத்தளத் தொலைவு." },
    plan: { en: "Write the upward rise as x and the downward drop as 2h + x. Equate the two forms for horizontal distance and solve for h + x.", ta: "மேல்நோக்கிய உயரத்தை x எனவும் கீழ்நோக்கிய இறக்கத்தை 2h + x எனவும் எழுதுக. கிடைத்தளத் தொலைவுக்கான இரு வடிவங்களையும் சமப்படுத்தி h + x-ஐக் காண்க." },
    verify: { en: "If the two tangents are 1/2 and 1, the height formula gives 3h. Then the rises and drops are 2h and 4h over one common run of 4h.", ta: "இரு டேஞ்சன்டுகள் 1/2, 1 எனில் சூத்திரம் 3h உயரத்தைக் கொடுக்கிறது. அப்போது ஏற்றம் 2h, இறக்கம் 4h; பொது கிடைத்தளத் தொலைவு 4h." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Express the same horizontal run from both sight lines.", "ta": "இரு பார்வைக்கோடுகளிலிருந்தும் ஒரே கிடைத்தளத் தொலைவை எழுதுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-6-ex6-4-q4': {
    understand: { en: "The separation of the two buildings is common to both right triangles. The comparison threshold 120 m is supplied by the question.", ta: "இரு கட்டடங்களுக்கிடையிலான தொலைவு இரு செங்கோண முக்கோணங்களுக்கும் பொதுவானது. ஒப்பிட வேண்டிய 120 மீ வரம்பு கேள்வியிலேயே தரப்பட்டுள்ளது." },
    plan: { en: "Use the 30° angle with the known apartment height to get the distance. Use the 60° angle and that distance for the tower height, then compare with 120 m.", ta: "தெரிந்த குடியிருப்பு உயரத்தையும் 30° கோணத்தையும் கொண்டு தொலைவைக் காண்க. அதனுடன் 60° கோணத்தைப் பயன்படுத்திக் கோபுர உயரத்தைக் கண்டு 120 மீ-உடன் ஒப்பிடுக." },
    verify: { en: "The tangent ratio between 60° and 30° is three, making the tower three times 50 m. It exceeds the problem's threshold by 30 m.", ta: "60°, 30° டேஞ்சன்டுகளின் விகிதம் மூன்று. எனவே கோபுர உயரம் 50 மீ-இன் மும்மடங்கு. கேள்வியின் வரம்பைவிட அது 30 மீ அதிகம்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Write tangent relations using the common separation.", "ta": "பொதுத் தொலைவுடன் டேஞ்சன்ட் தொடர்புகளை எழுதுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-6-ex6-4-q5-i': {
    understand: { en: "The lamp extends above the top of the apartment. Its total height equals the apartment height plus the additional rise.", ta: "விளக்குக் கம்பம் குடியிருப்பின் உச்சியை விட உயர்ந்துள்ளது. அதன் மொத்த உயரம் குடியிருப்பின் உயரத்துடன் கூடுதல் ஏற்றத்தைக் கூட்டியதாகும்." },
    plan: { en: "Find the horizontal separation using 30°. Use tangent 60° for the rise and add the apartment's 66 m.", ta: "30° மூலம் கிடைத்தளத் தொலைவைக் காண்க. 60° டேஞ்சன்டால் ஏற்றத்தைக் கணக்கிட்டு குடியிருப்பின் 66 மீ-ஐக் கூட்டுக." },
    verify: { en: "The rise is three times the drop of 66 m because both angles share a horizontal leg. The total height is therefore four times 66 m.", ta: "இரு கோணங்களுக்கும் ஒரே கிடைத்தளப் பக்கம். ஏற்றம் 66 மீ இறக்கத்தின் மும்மடங்கு. எனவே மொத்த உயரம் 66 மீ-இன் நான்கு மடங்கு." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use the lower sight line to find the separation.", "ta": "கீழ்ப் பார்வைக்கோட்டால் இடைவெளியைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-4-q5-ii': {
    understand: { en: "The difference in heights is just the lamp's rise above the roof level. The rise uses the 60° sight angle.", ta: "உயரங்களின் வேறுபாடு கூரை மட்டத்திற்கு மேலுள்ள விளக்கின் உயரம். அந்த ஏற்றத்துக்கு 60° பார்வைக்கோணம் பயன்படும்." },
    plan: { en: "Apply tangent 60° to the common horizontal leg, or subtract the apartment height from the full lamp height.", ta: "பொது கிடைத்தளப் பக்கத்துடன் 60° டேஞ்சன்டைப் பயன்படுத்துக. அல்லது முழுக் கம்ப உயரத்திலிருந்து குடியிருப்பு உயரத்தைக் கழிக்கவும்." },
    verify: { en: "Adding the difference 198 m to the 66 m apartment returns the full 264 m lamp height.", ta: "198 மீ வேறுபாட்டை 66 மீ குடியிருப்பு உயரத்துடன் கூட்டினால் முழு விளக்குக் கம்ப உயரம் 264 மீ கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the vertical rise above the apartment roof.", "ta": "குடியிருப்புக் கூரைக்கு மேலுள்ள செங்குத்து ஏற்றத்தைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-4-q5-iii': {
    understand: { en: "This part asks for the horizontal gap between the two vertical structures. The apartment supplies the 66 m vertical drop to the lamp foot.", ta: "இப்பகுதி இரு செங்குத்து அமைப்புகளுக்கிடையேயான கிடைத்தள இடைவெளியைக் கேட்கிறது. குடியிருப்பிலிருந்து கம்பத்தின் அடிவரை 66 மீ செங்குத்து இறக்கம் உள்ளது." },
    plan: { en: "Use the known drop with the 30° tangent and round the resulting horizontal length at the end.", ta: "தெரிந்த இறக்கத்துடன் 30° டேஞ்சன்டைப் பயன்படுத்துக. கிடைக்கும் கிடைத்தள நீளத்தை இறுதியில் வட்டமிடுக." },
    verify: { en: "Dividing the 66 m drop by about 114.31 m gives 0.577, the expected tangent for a 30° angle.", ta: "66 மீ இறக்கத்தைச் சுமார் 114.31 மீ-ஆல் வகுத்தால் 0.577. இது 30°-க்கான எதிர்பார்க்கப்படும் டேஞ்சன்ட்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Set the depression tangent equal to drop over run.", "ta": "இறக்கக்கோணத்தின் டேஞ்சன்டை இறக்கம் வகுத்தல் கிடைத்தளத் தொலைவு என அமைக்கவும்."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-6-ex6-4-q6-i': {
    understand: { en: "The required vertical change belongs to the A-to-B sight triangle alone. Its horizontal leg is 8 km.", ta: "தேவையான செங்குத்து வேறுபாடு A முதல் B வரையுள்ள பார்வை முக்கோணத்துக்கு மட்டும் உரியது. அதன் கிடைத்தளப் பக்கம் 8 கி.மீ." },
    plan: { en: "Multiply that horizontal leg by tangent 20° to get the vertical drop.", ta: "செங்குத்து இறக்கத்தைக் காண அந்தக் கிடைத்தளப் பக்கத்தை 20° டேஞ்சன்டால் பெருக்குக." },
    verify: { en: "Dividing the unrounded 2.912 km drop by 8 km recovers the input tangent exactly, 0.3640.", ta: "வட்டமிடாத 2.912 கி.மீ இறக்கத்தை 8 கி.மீ-ஆல் வகுத்தால் கொடுத்த டேஞ்சன்ட் 0.3640 சரியாகக் கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the tangent relation between A and B.", "ta": "A, B இடையேயான டேஞ்சன்ட் தொடர்பை எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-ex6-4-q6-ii': {
    understand: { en: "The B-to-C sight line rises at 30° over a horizontal run of 12 km. This triangle is independent of the A-to-B measurement.", ta: "B முதல் C வரையுள்ள பார்வைக்கோடு 12 கி.மீ கிடைத்தளத் தொலைவுக்கு 30° ஏறுகிறது. இந்த முக்கோணம் A முதல் B வரையிலான அளவிலிருந்து தனியானது." },
    plan: { en: "Apply the tangent of the 30° angle to the 12 km run, then simplify and round the vertical rise.", ta: "12 கி.மீ கிடைத்தளத் தொலைவுக்கு 30° டேஞ்சன்டைப் பயன்படுத்தி செங்குத்து ஏற்றத்தைச் சுருக்கி வட்டமிடுக." },
    verify: { en: "The exact ratio of the rise 4√3 km to 12 km is √3/3. That equals tangent 30° independently of decimal rounding.", ta: "4√3 கி.மீ ஏற்றத்திற்கும் 12 கி.மீ-க்கும் துல்லிய விகிதம் √3/3. தசம வட்டமிடலைச் சாராமல் அது 30° டேஞ்சன்டிற்குச் சமம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use tangent to relate the B-to-C vertical and horizontal changes.", "ta": "B, C இடையிலான செங்குத்து, கிடைத்தள வேறுபாடுகளை டேஞ்சன்டால் தொடர்புபடுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-unit-q1-i': {
    understand: { en: "The two fractions have different denominators. Work only where all ratios and both original fractions exist, so sine and cosine are nonzero.", ta: "இரு பின்னங்களுக்கும் வேறு பகுதிகள் உள்ளன. எல்லா விகிதங்களும் இரு தொடக்கப் பின்னங்களும் வரையறுக்கப்படும் பகுதியிலேயே செய்க. எனவே சைனும் கொசைனும் பூச்சியமல்ல." },
    plan: { en: "Use the product of denominators, then collapse the two conjugate products. Apply the secant and tangent identity and the sine and cosine identity to cancel the numerator.", ta: "பகுதிகளின் பெருக்கலைப் பொதுப் பகுதியாகப் பயன்படுத்தி இரு இணைக்காரணிப் பெருக்கல்களைச் சுருக்குக. சீக்கன்ட், டேஞ்சன்ட் முற்றொருமையையும் சைன், கொசைன் முற்றொருமையையும் கொண்டு தொகுதியை நீக்குக." },
    verify: { en: "The first numerator term becomes cotangent squared times tangent squared, or one. The second becomes negative secant squared times cosine squared, or minus one.", ta: "முதல் தொகுதி உறுப்பு கொடேஞ்சன்ட் வர்க்கம், டேஞ்சன்ட் வர்க்கம் ஆகியவற்றின் பெருக்கல், அதாவது ஒன்று. இரண்டாம் உறுப்பு சீக்கன்ட் வர்க்கத்தையும் கொசைன் வர்க்கத்தையும் பெருக்கி எதிர்க்குறி இட்டது, அதாவது −1." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Combine the two fractions and multiply the conjugates.", "ta": "இரு பின்னங்களையும் இணைத்து இணைக் காரணிகளைப் பெருக்குக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-unit-q1-ii': {
    understand: { en: "Tangent is defined only when cosine is nonzero. The addition of one to tangent squared makes the quotient denominator positive.", ta: "கொசைன் பூச்சியமல்லாதபோது மட்டுமே டேஞ்சன்ட் வரையறுக்கப்படுகிறது. டேஞ்சன்ட் வர்க்கத்துடன் ஒன்றைக் கூட்டுவதால் பின்னத்தின் பகுதி நேர்மம்." },
    plan: { en: "Use the same cosine-squared denominator for both halves of the complex fraction. After cancellation replace sine squared by one minus cosine squared.", ta: "கூட்டுப் பின்னத்தின் இருபகுதிகளிலும் ஒரே கொசைன் வர்க்கப் பகுதியைப் பயன்படுத்துக. நீக்கிய பின் சைன் வர்க்கத்துக்கு ஒன்று கழித்தல் கொசைன் வர்க்கம் எனப் பதிலிடுக." },
    verify: { en: "At 45°, tangent squared is one, so the left side is zero. Cosine squared is one half, giving zero on the right side too.", ta: "45°-இல் டேஞ்சன்ட் வர்க்கம் ஒன்று. எனவே இடப்பக்கம் பூச்சியம். கொசைன் வர்க்கம் அரை என்பதால் வலப்பக்கமும் பூச்சியம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Rewrite the quotient in sine and cosine.", "ta": "பின்னத்தை சைன், கொசைன் மூலம் மாற்றி எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-unit-q2': {
    understand: { en: "The whole fraction is squared. Both printed denominators must be nonzero, including the one inside the square.", ta: "முழுப் பின்னமும் வர்க்கப்படுத்தப்படுகிறது. வர்க்கத்திற்குள் உள்ள பகுதி உட்படக் கொடுக்கப்பட்ட இரு பகுதிகளும் பூச்சியமல்ல." },
    plan: { en: "Expand the numerator and denominator squares separately, use the relation between sine and cosine squares, then cancel their nonzero common factor.", ta: "தொகுதி, பகுதி வர்க்கங்களைத் தனித்தனியாக விரிக்கவும். சைன், கொசைன் வர்க்கத் தொடர்பைப் பயன்படுத்திப் பூச்சியமற்ற பொதுக்காரணியை நீக்குக." },
    verify: { en: "At 90°, sine is one and cosine is zero. The unsquared fraction is one, and the right side is also one.", ta: "90°-இல் சைன் ஒன்று, கொசைன் பூச்சியம். வர்க்கப்படுத்தாத பின்னம் ஒன்று. வலப்பக்கமும் ஒன்று." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Expand and factor the squared numerator.", "ta": "வர்க்கத் தொகுதியை விரித்துக் காரணிப்படுத்துக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-6-unit-q3': {
    understand: { en: "The textbook derivation applies when sine and cosine are both nonzero. The existing solution also checks what happens at an excluded angle.", ta: "சைனும் கொசைனும் பூச்சியமல்லாதபோது பாடநூல் நிரூபணம் பொருந்துகிறது. விலக்கப்பட்ட கோணத்தில் என்ன நடக்கும் என்பதையும் தீர்வு சரிபார்க்கிறது." },
    plan: { en: "Substitute the common value of x sine and y cosine in both terms of the first equation. Their squared coefficients add to one, leaving an equation for the common value.", ta: "முதல் சமன்பாட்டின் இரு உறுப்புகளிலும் x சைன், y கொசைன் ஆகியவற்றின் பொதுமதிப்பைப் பிரதியிடுக. அவற்றின் வர்க்கக் கெழுக்கள் ஒன்றாகக் கூடுவதால் பொதுமதிப்பிற்கான சமன்பாடு கிடைக்கும்." },
    verify: { en: "The derived pair x = cos θ, y = sin θ satisfies both conditions wherever cancellation is allowed. At zero degrees x and y can both be zero, so the conclusion requires the stated domain.", ta: "பொதுக்காரணியை நீக்க முடியும் பகுதியில் x = cos θ, y = sin θ என்ற இணை இரு நிபந்தனைகளையும் நிறைவேற்றுகிறது. பூச்சியக் கோணத்தில் x, y இரண்டும் பூச்சியமாக இருக்கலாம். எனவே சொன்ன வரையறைப் பகுதி தேவை." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Use the second equality to collect the first equation.", "ta": "இரண்டாம் சமன்பாட்டைப் பயன்படுத்தி முதல் சமன்பாட்டின் உறுப்புகளை ஒருங்கிணைக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-6-unit-q4': {
    understand: { en: "The given and target expressions have matching coefficients. Their squares cancel their opposite mixed terms when added.", ta: "கொடுத்த கோவைக்கும் தேடப்படும் கோவைக்கும் பொருந்தும் கெழுக்கள் உள்ளன. அவற்றின் வர்க்கங்களைக் கூட்டும்போது எதிர்க்குறி கலப்பு உறுப்புகள் நீங்குகின்றன." },
    plan: { en: "Add the two squares and use sine squared plus cosine squared equals one. Replace the first square by c squared and solve for both possible signs.", ta: "இரு வர்க்கங்களையும் கூட்டிச் சைன் வர்க்கம், கொசைன் வர்க்கத்தின் கூடுதல் ஒன்று என்பதைப் பயன்படுத்துக. முதல் வர்க்கத்துக்கு c வர்க்கம் என மாற்றி இரு சாத்தியக் குறிகளையும் எழுதுக." },
    verify: { en: "With a = 3, b = 4 and θ = 0°, c = 3 and the target expression is 4. This is the positive root of 9 + 16 − 9. The squared relation alone leaves the sign open.", ta: "a = 3, b = 4, θ = 0° எனில் c = 3. கேட்ட கோவையின் மதிப்பு 4. அது 9 + 16 − 9-இன் நேர்ம வர்க்கமூலம். வர்க்கச் சமன்பாடு மட்டும் குறியை முடிவு செய்யாது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Add the two squared expressions.", "ta": "இரு கோவைகளின் வர்க்கங்களையும் கூட்டுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-unit-q5': {
    understand: { en: "The bird stays 80 m above the ground and flies directly away in the textbook sight-line plane. The change in horizontal distance is the distance flown.", ta: "பறவை தரைக்கு மேல் 80 மீ உயரத்திலேயே இருந்து பாடநூல் பார்வைத்தளத்தில் நேராக விலகிப் பறக்கிறது. கிடைத்தளத் தொலைவின் மாற்றமே அது பறந்த தொலைவு." },
    plan: { en: "Find the two ranges using the tangents of 45° and 30°. Divide their difference by two seconds.", ta: "45°, 30° டேஞ்சன்டுகளைப் பயன்படுத்தி இரு தொலைவுகளைக் காண்க. அவற்றின் வேறுபாட்டை இரு வினாடிகளால் வகுக்கவும்." },
    verify: { en: "At 29.28 m/s the bird travels 58.56 m in two seconds. After adding the initial 80 m, the resulting 138.56 m agrees with 80√3 at the stated approximation.", ta: "29.28 மீ/வி வேகத்தில் பறவை இரு வினாடிகளில் 58.56 மீ செல்கிறது. தொடக்க 80 மீ-ஐக் கூட்டினால் 138.56 மீ. அது கொடுத்த தோராயத்தில் 80√3 உடன் பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find the initial and final horizontal ranges.", "ta": "தொடக்க மற்றும் இறுதிக் கிடைத்தளத் தொலைவுகளைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-unit-q6': {
    understand: { en: "The plane is at fixed height and approaches along the horizontal line in the sight-plane model. A larger elevation angle means a smaller ground range.", ta: "விமானம் மாறாத உயரத்தில் பார்வைத்தள மாதிரியின் கிடைக்கோட்டில் நெருங்குகிறது. பெரிய ஏற்றக்கோணம் குறைந்த தரைத் தொலைவைக் குறிக்கிறது." },
    plan: { en: "Divide 600 m by each tangent to find the two ranges. Subtract the final range from the initial one and divide by 175 m/s.", ta: "இரு தொலைவுகளையும் காண 600 மீ-ஐ ஒவ்வொரு டேஞ்சன்டாலும் வகுக்கவும். தொடக்கத் தொலைவிலிருந்து இறுதித் தொலைவைக் கழித்து 175 மீ/வி-ஆல் வகுக்கவும்." },
    verify: { en: "The plane covers about 344 m in about 1.97 seconds at 175 m/s. Moving that far toward the observer leaves about 452 m, consistent with the 53° sighting.", ta: "175 மீ/வி வேகத்தில் விமானம் சுமார் 1.97 வினாடிகளில் 344 மீ செல்கிறது. பார்வையாளரை நோக்கி அவ்வளவு சென்றால் சுமார் 452 மீ மீதம். அது 53° பார்வையுடன் பொருந்துகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find both horizontal distances using the supplied tangents.", "ta": "கொடுத்த டேஞ்சன்டுகளால் இரு கிடைத்தளத் தொலைவுகளையும் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-unit-q7-i': {
    understand: { en: "The bearing context puts B north and west of A. The first leg is 35° west of north, hence 55° north of west in the solution diagram.", ta: "திசைச் சூழலின்படி B, A-க்கு வடமேற்கில் உள்ளது. முதல் பாதை வடக்கிலிருந்து 35° மேற்காக, அதாவது தீர்வுப் படத்தில் மேற்கிலிருந்து 55° வடக்காக உள்ளது." },
    plan: { en: "Take the component of the 30 km leg opposite the 55° angle measured from west.", ta: "மேற்கிலிருந்து அளக்கும் 55° கோணத்திற்கு எதிரான 30 கி.மீ பாதையின் கூறைக் காண்க." },
    verify: { en: "The same north component equals 30 times cosine of 35°, because north is the adjacent direction to that angle.", ta: "அதே வடக்குக் கூறு 30-ஐ 35° கொசைனால் பெருக்கிய மதிப்பு. ஏனெனில் அந்தக் கோணத்திற்கு வடக்கு அடுத்துள்ள திசை." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Select the north component of the first leg.", "ta": "முதல் பாதையின் வடக்குக் கூறைத் தேர்ந்தெடுக்கவும்."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-6-unit-q7-ii': {
    understand: { en: "The first leg is directed northwest. This part asks for the magnitude of only its westward component.", ta: "முதல் பாதை வடமேற்கு நோக்கி உள்ளது. அதன் மேற்குக் கூறின் அளவு மட்டுமே இப்பகுதியில் கேட்கப்படுகிறது." },
    plan: { en: "Use the component adjacent to 55° when the angle is measured from west. Multiply the leg length by cosine of that angle.", ta: "மேற்கிலிருந்து கோணத்தை அளக்கும்போது 55°-க்கு அடுத்துள்ள கூறைப் பயன்படுத்துக. பாதை நீளத்தை அந்தக் கோணத்தின் கொசைனால் பெருக்குக." },
    verify: { en: "From the north axis the same component is opposite 35°, so sine of 35° is the same multiplier as cosine of 55°.", ta: "வடக்கு அச்சிலிருந்து அதே கூறு 35°-க்கு எதிரே உள்ளது. ஆகவே 35° சைனும் 55° கொசைனும் ஒரே பெருக்குக் காரணி." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Select the west component of the first leg.", "ta": "முதல் பாதையின் மேற்குக் கூறைத் தேர்ந்தெடுக்கவும்."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-6-unit-q7-iii': {
    understand: { en: "The second bearing, 48°, is measured clockwise from north. In the northeast quadrant it makes 42° with east.", ta: "இரண்டாம் திசைக்கோணம் 48° வடக்கிலிருந்து கடிகாரத் திசையில் அளக்கப்படுகிறது. வடகிழக்குப் பகுதியில் அது கிழக்குடன் 42° கோணத்தை உருவாக்குகிறது." },
    plan: { en: "Take the opposite component to 42° in the 32 km right triangle to get the northward distance.", ta: "வடக்குத் தொலைவிற்கு 32 கி.மீ செங்கோண முக்கோணத்தில் 42°-க்கு எதிரான கூறை எடுத்துக்கொள்ளவும்." },
    verify: { en: "Measuring from north instead gives the adjacent component, 32 times cosine of 48°, equal to 32 times sine of 42°.", ta: "வடக்கிலிருந்து அளந்தால் அடுத்துள்ள கூறு 32 × cos 48°. அது 32 × sin 42°-க்குச் சமம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Select the north component of the second leg.", "ta": "இரண்டாம் பாதையின் வடக்குக் கூறைத் தேர்ந்தெடுக்கவும்."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-6-unit-q7-iv': {
    understand: { en: "C lies east of B on the second leg. The 32 km path is the hypotenuse and the eastward projection is adjacent to 42°.", ta: "இரண்டாம் பாதையில் C, B-க்குக் கிழக்கில் உள்ளது. 32 கி.மீ பாதை கர்ணம். கிழக்குக் கூறு 42°-க்கு அடுத்துள்ளது." },
    plan: { en: "Multiply 32 km by cosine of 42°. Use the printed approximation and round in kilometres.", ta: "32 கி.மீ-ஐ 42° கொசைனால் பெருக்குக. கொடுத்த தோராயத்தைப் பயன்படுத்திக் கி.மீ-யில் வட்டமிடுக." },
    verify: { en: "The east and north lengths 23.78 and 21.41 give a hypotenuse of about 32 km through Pythagoras.", ta: "கிழக்கு, வடக்கு நீளங்கள் 23.78, 21.41. பிதாகரஸ் தேற்றத்தால் அவை சுமார் 32 கி.மீ கர்ணத்தைத் தருகின்றன." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Select the east component of the second leg.", "ta": "இரண்டாம் பாதையின் கிழக்குக் கூறைத் தேர்ந்தெடுக்கவும்."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-6-unit-q8': {
    understand: { en: "The lighthouse foot lies between the ships in the sight-plane model. Each distance is measured horizontally from that foot.", ta: "பார்வைத்தள மாதிரியில் கலங்கரை விளக்கத்தின் அடி இரு கப்பல்களுக்கு இடையில் உள்ளது. ஒவ்வொரு தொலைவும் அடியிலிருந்து கிடைத்தளத்தில் அளக்கப்படுகிறது." },
    plan: { en: "Use the two tangent ratios to express both distances in terms of height h. Add them and match the given separation.", ta: "இரு டேஞ்சன்ட் விகிதங்களால் இரு தொலைவுகளையும் உயரம் h மூலம் எழுதுக. அவற்றைக் கூட்டிக் கொடுத்த இடைவெளியுடன் சமப்படுத்துக." },
    verify: { en: "A 200 m lighthouse gives runs of 200 m and 200/√3 m. The sum factors into the exact separation stated.", ta: "200 மீ கலங்கரை விளக்கத்துக்கு 200 மீ, 200/√3 மீ தரைத் தொலைவுகள் கிடைக்கும். அவற்றின் கூடுதலைக் காரணிப்படுத்தினால் கொடுத்த இடைவெளி கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Write the sum of the opposite-side ground ranges.", "ta": "எதிரெதிர்ப் பக்கங்களின் தரைத் தொலைவுகளைக் கூட்டி எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-6-unit-q9': {
    understand: { en: "The horizontal sight line cuts the statue height into an upper rise and a lower drop. Both right triangles have a 35 m horizontal leg.", ta: "கிடைத்தளப் பார்வைக்கோடு சிலை உயரத்தை மேல் ஏற்றம், கீழ் இறக்கம் எனப் பிரிக்கிறது. இரு முக்கோணங்களுக்கும் 35 மீ கிடைத்தளப் பக்கம் உள்ளது." },
    plan: { en: "Multiply 35 m by each supplied tangent, add the two vertical lengths, and round the total.", ta: "35 மீ-ஐக் கொடுத்த ஒவ்வொரு டேஞ்சன்டாலும் பெருக்குக. இரு செங்குத்து நீளங்களையும் கூட்டி மொத்தத்தை வட்டமிடுக." },
    verify: { en: "The sum of the two tangent values is 1.1197. Multiplying 35 m once by this sum gives 39.1895 m, matching the separate calculation.", ta: "இரு டேஞ்சன்ட் மதிப்புகளின் கூடுதல் 1.1197. 35 மீ-ஐ இந்தக் கூடுதலால் பெருக்கினால் 39.1895 மீ. அது தனித்தனிக் கணக்குடன் பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Calculate the vertical rise and drop from roof level.", "ta": "கூரை மட்டத்திலிருந்து செங்குத்து ஏற்றம், இறக்கத்தைக் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  }
};
