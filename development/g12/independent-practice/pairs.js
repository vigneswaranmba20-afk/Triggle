/* Canonical Grade 12 practice pairs. The locators are printed/PDF question-page evidence. */
window.SocratesGrade12Practice = Object.freeze({
  'g12-ch1-ex1.1-q1-i': {
    target: 'g12-ch1-ex1.1-q1-ii',
    kind: 'paper',
    pages: {en:[15,23], ta:[16,24]},
    check: {en:'Multiply the given matrix by your adjoint. Check that the result is its determinant times the identity matrix.',
            ta:'கொடுத்த அணியை நீங்கள் கண்ட சேர்ப்பு அணியால் பெருக்குங்கள். பெருக்கல், கொடுத்த அணியின் அணிக்கோவை மடங்கு சமனி அணியாக உள்ளதா என்று சரிபாருங்கள்.'},
    hints: [
      {en:'For each entry, delete its row and column. The determinant of the remaining square gives its minor.',
       ta:'ஒவ்வோர் உறுப்புக்கும் அதன் நிரையையும் நிரலையும் நீக்குங்கள். மீதமுள்ள சதுர அணியின் அணிக்கோவை அந்த உறுப்பின் சிற்றணிக்கோவை.'},
      {en:'Apply alternating cofactor signs, starting with plus at the top left. Transpose the completed cofactor matrix.',
       ta:'மேல் இடப்புறத்தில் கூட்டல் குறியுடன் தொடங்கி, இணைக்காரணிகளுக்குக் குறிகளை மாற்றி மாற்றி இடுங்கள். பின்னர் இணைக்காரணி அணியின் நிரை நிரல்களை இடமாற்றுங்கள்.'},
    ],
  },
  'g12-ch2-ex2.1-q1': {
    target: 'g12-ch2-ex2.1-q2',
    kind: 'paper',
    pages: {en:[54,62], ta:[60,68]},
    check: {en:'Multiply your simplified negative power by the corresponding positive power. The two should multiply to one.',
            ta:'சுருக்கிய எதிர்க்குறி அடுக்கை அதற்குரிய நேர்க்குறி அடுக்கால் பெருக்குங்கள். பெருக்கல் ஒன்று ஆக வேண்டும்.'},
    hints: [
      {en:'The powers of i repeat every four steps. Find the remainder of each exponent upon division by four.',
       ta:'i-இன் அடுக்குகள் நான்கு படிகளுக்கு ஒருமுறை மீண்டும் வருகின்றன. ஒவ்வோர் அடுக்கையும் நான்கால் வகுத்து மீதியைக் காணுங்கள்.'},
      {en:'Choose a remainder between zero and three even for the negative exponent. Then subtract the corresponding power as written.',
       ta:'எதிர்க்குறி அடுக்கிற்கும் பூச்சியத்திலிருந்து மூன்று வரையிலான மீதியைத் தேர்ந்தெடுங்கள். பின்னர் வினாவில் உள்ளபடி அதற்குரிய அடுக்கின் மதிப்பைக் கழியுங்கள்.'},
    ],
  },
  'g12-ch3-ex3.1-q2-i': {
    target: 'g12-ch3-ex3.1-q2-ii',
    kind: 'paper',
    pages: {en:[106,114], ta:[114,122]},
    check: {en:'Substitute each distinct root into your polynomial. Then check the repeated root using the factorization.',
            ta:'வெவ்வேறு மூலங்களை ஒவ்வொன்றாகப் பல்லுறுப்புக்கோவையில் பிரதியிடுங்கள். பின்னர் இருமுறை வரும் மூலத்தைக் காரணிப்படுத்தல் மூலம் சரிபாருங்கள்.'},
    hints: [
      {en:'Turn each listed root into a linear factor. A repeated root contributes the same factor twice.',
       ta:'கொடுக்கப்பட்ட ஒவ்வொரு மூலத்திற்கும் ஒரு நேரிய காரணியை எழுதுங்கள். ஒரு மூலம் இருமுறை வந்தால் அதற்குரிய காரணியையும் இருமுறை எழுதுங்கள்.'},
      {en:'Expand the product and set it equal to zero. Check that the repeated factor appears twice before expansion.',
       ta:'காரணிகளின் பெருக்கலை விரித்து, பூச்சியத்திற்குச் சமப்படுத்துங்கள். விரிப்பதற்கு முன், மீண்டும் வரும் காரணி இருமுறை உள்ளதா என்று சரிபாருங்கள்.'},
    ],
  },
  'g12-ch4-ex4.1-q2-i': {
    target: 'g12-ch4-ex4.1-q2-ii',
    kind: 'paper',
    pages: {en:[137,145], ta:[151,159]},
    check: {en:'Check that adding your period to x preserves the sine values. Use the largest absolute output to check the amplitude.',
            ta:'x-உடன் நீங்கள் கண்ட காலத்தைக் கூட்டும்போது சைன் மதிப்புகள் மாறாமல் உள்ளனவா என்று பாருங்கள். மிகப்பெரிய தனிமதிப்பைக் கொண்டு வீச்சைச் சரிபாருங்கள்.'},
    hints: [
      {en:'Distinguish the multiplier outside the sine from the coefficient of x inside its angle.',
       ta:'சைன் சார்புக்கு வெளியே உள்ள பெருக்கியையும், கோணத்திற்குள் உள்ள x-இன் கெழுவையும் தனித்தனியாகக் கவனியுங்கள்.'},
      {en:'Take the absolute value of the outside multiplier for the amplitude. Choose the smallest positive change in x that adds one full turn to the angle.',
       ta:'வீச்சுக்கு வெளிப்புறப் பெருக்கியின் தனிமதிப்பை எடுங்கள். கோணம் ஒரு முழுச் சுற்று அதிகரிக்கும்படி x-இன் மிகச்சிறிய மிகை மாற்றத்தைக் காணுங்கள்.'},
    ],
  },
  'g12-ch5-ex5.1-q2': {
    target: 'g12-ch5-ex5.1-q4',
    kind: 'paper',
    pages: {en:[182,190], ta:[200,208]},
    check: {en:'Substitute your intersection into both line equations and then into your circle equation.',
            ta:'நீங்கள் கண்ட வெட்டுப்புள்ளியை இரு கோட்டுச் சமன்பாடுகளிலும் பின்னர் வட்டச் சமன்பாட்டிலும் பிரதியிட்டுச் சரிபாருங்கள்.'},
    hints: [
      {en:'Solve the two line equations together to locate the point on the circle.',
       ta:'வட்டத்தின் மேல் உள்ள புள்ளியைக் காண இரு கோட்டுச் சமன்பாடுகளையும் சேர்த்துத் தீருங்கள்.'},
      {en:'Find the squared distance from that point to the given centre. Use it as the squared radius in the standard equation.',
       ta:'அந்தப் புள்ளிக்கும் கொடுக்கப்பட்ட மையத்திற்கும் இடையிலான தொலைவின் வர்க்கத்தைக் காணுங்கள். அதை வட்டத்தின் திட்டச் சமன்பாட்டில் ஆரத்தின் வர்க்கமாகப் பயன்படுத்துங்கள்.'},
    ],
  },
  'g12-ch6-ex6.1-q1': {
    target: 'g12-ch6-ex6.1-q2',
    kind: 'paper',
    pages: {en:[231,239], ta:[251,259]},
    check: {en:'Check that your dot product vanishes because the two equal side lengths cancel after squaring.',
            ta:'சம நீளமுள்ள இரு பக்கங்களின் வர்க்கங்கள் ஒன்றையொன்று நீக்குவதால் திசையிலிப் பெருக்கல் பூச்சியமாகிறதா என்று பாருங்கள்.'},
    hints: [
      {en:'Use the apex as the origin. Draw vectors from it to the two base vertices. Those vectors have equal lengths.',
       ta:'உச்சியை ஆதியாகக் கொண்டு, அடிப்பக்கத்தின் இரு முனைகளுக்கும் வெக்டர்களை வரையுங்கள். இரு வெக்டர்களின் நீளங்களும் சமம்.'},
      {en:'Write the median vector as half the sum and the base vector as a difference. Expand their dot product.',
       ta:'நடுக்கோட்டு வெக்டரை கூட்டுத்தொகையின் பாதியாகவும், அடிப்பக்க வெக்டரை வித்தியாசமாகவும் எழுதுங்கள். இரு வெக்டர்களின் திசையிலிப் பெருக்கலை விரியுங்கள்.'},
    ],
  },
  'g12-ch7-ex7.1-q4': {
    target: 'g12-ch7-ex7.1-q5',
    kind: 'paper',
    pages: {en:[8,12], ta:[8,12]},
    check: {en:'Check that both rates are positive and that the rate is smaller at the longer length.',
            ta:'இரு மாறுவீதங்களும் மிகையாகவும், அதிக நீளத்தில் மாறுவீதம் குறைவாகவும் உள்ளதா என்று சரிபாருங்கள்.'},
    hints: [
      {en:'Rewrite the square root as a power of one half. Find the derivative with respect to the rod’s length.',
       ta:'வர்க்கமூலத்தை அரை அடுக்காக எழுதுங்கள். கம்பியின் நீளத்தைப் பொறுத்த வகைக்கெழுவைக் காணுங்கள்.'},
      {en:'Account for the factor of 3 inside the square root. Substitute each given length into the derivative and express the result in kilograms per metre.',
       ta:'வர்க்கமூலத்திற்குள் உள்ள 3 என்ற காரணியைக் கவனியுங்கள். கொடுக்கப்பட்ட ஒவ்வொரு நீளத்தையும் வகைக்கெழுவில் பிரதியிட்டு, விடையைக் கிலோகிராம்/மீட்டரில் எழுதுங்கள்.'},
    ],
  },
  'g12-ch8-ex8.1-q2-i': {
    target: 'g12-ch8-ex8.1-q2-ii',
    kind: 'paper',
    pages: {en:[64,68], ta:[67,71]},
    check: {en:'The base point is to the right of the target and the fourth root is increasing. Check that your correction has the right sign.',
            ta:'அடிப்புள்ளி இலக்கு மதிப்பின் வலப்புறத்தில் உள்ளது. நான்காம் மூலச் சார்பு வளர்கிறது. எனவே உங்கள் திருத்தத்தின் குறியைச் சரிபாருங்கள்.'},
    hints: [
      {en:'Choose a nearby fourth power where both the fourth root and its derivative are easy to evaluate.',
       ta:'நான்காம் மூலத்தையும் அதன் வகைக்கெழுவையும் எளிதில் காணக்கூடிய அருகிலுள்ள ஒரு நான்காம் அடுக்கு எண்ணைத் தேர்ந்தெடுங்கள்.'},
      {en:'Multiply the derivative at the chosen point by the signed difference between 15 and that point. Add this change to the known fourth root.',
       ta:'தேர்ந்தெடுத்த புள்ளியிலுள்ள வகைக்கெழுவை, 15-க்கும் அப்புள்ளிக்கும் இடையிலான குறியுடனான வித்தியாசத்தால் பெருக்குங்கள். கிடைக்கும் மாற்றத்தைத் தெரிந்த நான்காம் மூலத்துடன் கூட்டுங்கள்.'},
    ],
  },
  'g12-ch9-ex9.1-q1': {
    target: 'g12-ch9-ex9.1-q2',
    kind: 'paper',
    pages: {en:[96,100], ta:[100,104]},
    check: {en:'Check that the five rectangle widths add up to the length of the integration interval.',
            ta:'ஐந்து செவ்வகங்களின் அகலங்களின் கூட்டுத்தொகை தொகையீட்டு இடைவெளியின் நீளத்திற்குச் சமமா என்று பாருங்கள்.'},
    hints: [
      {en:'Include the integral’s lower bound as the first partition point. Each rectangle uses the right endpoint of its subinterval.',
       ta:'தொகையீட்டின் கீழ் எல்லையை முதல் பிரிவினைப் புள்ளியாகச் சேருங்கள். ஒவ்வொரு செவ்வகத்திற்கும் அந்தப் பகுதி இடைவெளியின் வலது முனையைப் பயன்படுத்துங்கள்.'},
      {en:'Square the five right endpoint values before adding them. Multiply the sum by the common width.',
       ta:'ஐந்து வலது முனை மதிப்புகளையும் வர்க்கப்படுத்திக் கூட்டுங்கள். கூட்டுத்தொகையைப் பொது அகலத்தால் பெருக்குங்கள்.'},
    ],
  },
  'g12-ch9-ex9.2-q1-i': {
    target: 'g12-ch9-ex9.2-q1-ii',
    kind: 'paper',
    pages: {en:[98,102], ta:[102,106]},
    check: {en:'Check the sign of your result against the square in the integrand.',
            ta:'தொகையிடும் சார்பில் வர்க்கம் உள்ளதைக் கொண்டு உங்கள் விடையின் குறியைச் சரிபாருங்கள்.'},
    hints: [
      {en:'Start the partition at the lower limit. Write the right endpoint of the ith interval in terms of i and the number of intervals.',
       ta:'கீழ் எல்லையிலிருந்து பிரிவினையைத் தொடங்குங்கள். i-ஆவது பகுதி இடைவெளியின் வலது முனையை i மற்றும் இடைவெளிகளின் எண்ணிக்கையைப் பயன்படுத்தி எழுதுங்கள்.'},
      {en:'Substitute that endpoint into the integrand. Expand the square before applying the formulas for the sum of integers and the sum of their squares.',
       ta:'அந்த முனையைத் தொகையிடும் சார்பில் பிரதியிடுங்கள். முழு எண்களின் கூட்டுத்தொகை மற்றும் அவற்றின் வர்க்கங்களின் கூட்டுத்தொகைக்கான சூத்திரங்களைப் பயன்படுத்தும் முன் வர்க்கத்தை விரியுங்கள்.'},
    ],
  },
  'g12-ch10-ex10.1-q1-iv': {
    target: 'g12-ch10-ex10.1-q1-vi',
    kind: 'paper',
    pages: {en:[148,152], ta:[156,160]},
    check: {en:'Identify the highest derivative in your equation and check that your squared equation retains the original sign restriction.',
            ta:'உங்கள் சமன்பாட்டில் மிக உயர்ந்த வரிசை வகைக்கெழுவைக் கண்டறியுங்கள். வர்க்கப்படுத்திய சமன்பாட்டில் முதலில் இருந்த குறி நிபந்தனையைப் பாதுகாத்துள்ளீர்களா என்று பாருங்கள்.'},
    hints: [
      {en:'Identify the highest derivative first. Then isolate the square root so the sign condition can be seen before squaring.',
       ta:'முதலில் மிக உயர்ந்த வரிசை வகைக்கெழுவைக் கண்டறியுங்கள். பின்னர் வர்க்கமூலத்தைத் தனிமைப்படுத்தி, வர்க்கப்படுத்துவதற்கு முன் குறிக்கான நிபந்தனையைக் கவனியுங்கள்.'},
      {en:'The radicand is at least one, so the isolated derivative term has a strict sign. Keep that condition when you read the degree from the squared equation.',
       ta:'வர்க்கமூலத்தினுள் உள்ள கோவை குறைந்தது ஒன்று. ஆகவே தனிமைப்படுத்தப்பட்ட வகைக்கெழு உறுப்பின் குறி கண்டிப்பானது. வர்க்கப்படுத்திய சமன்பாட்டிலிருந்து படியைக் காணும்போது அந்த நிபந்தனையைப் பாதுகாக்கவும்.'},
    ],
  },
  'g12-ch11-ex11.1-q1': {
    target: 'g12-ch11-ex11.1-q4',
    kind: 'paper',
    pages: {en:[184,188], ta:[195,199]},
    check: {en:'Add your counts over all possible sums. Compare that total with the number of ordered throws.',
            ta:'எல்லாக் கூட்டுத்தொகைகளுக்கும் உரிய எண்ணிக்கைகளைக் கூட்டுங்கள். அந்த மொத்தத்தைப் பகடைகள் தரும் வரிசைப்படுத்தப்பட்ட விளைவுகளின் எண்ணிக்கையுடன் ஒப்பிடுங்கள்.'},
    hints: [
      {en:'Count ordered pairs of die faces. Faces that carry the same label are still distinct outcomes.',
       ta:'பகடையின் முகங்களின் வரிசைச் சோடிகளை எண்ணுங்கள். ஒரே எண் குறிக்கப்பட்ட முகங்களும் தனித்தனி விளைவுகளாகும்.'},
      {en:'For each attainable sum, list the ordered pairs of labels that give it. Multiply the number of faces with the first label by the number with the second label.',
       ta:'கிடைக்கக்கூடிய ஒவ்வொரு கூட்டுத்தொகைக்கும் அதைத் தரும் எண்களின் வரிசைச் சோடிகளை எழுதுங்கள். முதல் எண் உள்ள முகங்களின் எண்ணிக்கையை இரண்டாம் எண் உள்ள முகங்களின் எண்ணிக்கையால் பெருக்குங்கள்.'},
    ],
  },
  'g12-ch12-ex12.1-q8-i': {
    target: 'g12-ch12-ex12.1-q8-ii',
    kind: 'paper',
    pages: {en:[236,240], ta:[251,255]},
    check: {en:'Look at every position where your result is one. Check that both input entries at that position are one.',
            ta:'விடை ஒன்றாக உள்ள ஒவ்வொரு இடத்தையும் பாருங்கள். அந்த இடத்தில் இரு உள்ளீட்டு உறுப்புகளும் ஒன்றாக உள்ளனவா என்று சரிபாருங்கள்.'},
    hints: [
      {en:'Compare entries in the same row and column of the two matrices.',
       ta:'இரு அணிகளிலும் ஒரே நிரை மற்றும் நிரலில் உள்ள உறுப்புகளை ஒப்பிடுங்கள்.'},
      {en:'For Boolean AND, the result is one at a position only if both entries at that position are one.',
       ta:'பூலியன் “மற்றும்” செயலியில், ஓர் இடத்தின் இரு உறுப்புகளும் ஒன்று என்றால் மட்டுமே அந்த இடத்தின் விடை ஒன்று.'},
    ],
  },
  'g12-ch9-ex9.6-q1-ii': {
    target: 'g12-ch9-ex9.6-q1-iv',
    kind: 'paper',
    pages: {en:[120,124], ta:[125,129] },
    check: {en:'Check the order of the new endpoints when using cosine. The resulting value must be positive.',
            ta:'கொசைனைப் பதிலிடும்போது புதிய எல்லைகளின் வரிசையைச் சரிபாருங்கள். கிடைக்கும் மதிப்பு மிகையாக இருக்க வேண்டும்.' },
    hints: [
      {en:'Use an angle substitution to make the sine argument a single variable. Convert both limits and keep the factor from the differential.',
       ta:'சைன் கோணம் ஒரே மாறியாக அமையப் பதிலிடுங்கள். இரு எல்லைகளையும் மாற்றி, வகையீட்டில் வரும் காரணியைப் பாதுகாத்துக்கொள்ளுங்கள்.' },
      {en:'Separate one sine factor and rewrite the remaining even power using cosine. Then substitute cosine in the new integral.',
       ta:'ஒரு சைன் காரணியைப் பிரித்து, மீதமுள்ள இரட்டை அடுக்கைக் கொசைன் மூலம் எழுதுங்கள். பின்னர் புதிய தொகையீட்டில் கொசைனைப் பதிலிடுங்கள்.' },
    ],
  },
  'g12-ch9-ex9.9-q1': {
    target: 'g12-ch9-ex9.9-q4',
    kind: 'paper',
    pages: {en:[139,143], ta:[146,150] },
    check: {en:'At both intersections the radii should agree, so your washer area should vanish there.',
            ta:'இரு வெட்டுப்புள்ளிகளிலும் ஆரங்கள் சமமாக இருக்க வேண்டும். எனவே அங்கு வளையத் தகட்டின் பரப்பளவு பூச்சியமாக வேண்டும்.' },
    hints: [
      {en:'Find both intersections and compare the heights of the curves between them.',
       ta:'இரு வெட்டுப்புள்ளிகளையும் காணுங்கள். அவற்றுக்கு இடையில் இரு வளைவுகளின் உயரங்களையும் ஒப்பிடுங்கள்.' },
      {en:'A vertical strip rotates into a washer. From its area, subtract the square of the inner radius from the square of the outer radius and multiply by pi.',
       ta:'ஒரு செங்குத்துப் பட்டை சுழன்று வளையத் தகடாகிறது. வெளி ஆரத்தின் வர்க்கத்திலிருந்து உள் ஆரத்தின் வர்க்கத்தைக் கழித்து பை மடங்காக்குங்கள்.' },
    ],
  },
  'g12-ch10-ex10.3-q3': {
    target: 'g12-ch10-ex10.3-q5',
    kind: 'paper',
    pages: {en:[154,158], ta:[162,166] },
    check: {en:'Substitute the vertex into the resulting differential equation. It should remain valid there.',
            ta:'கிடைத்த வகைக்கெழுச் சமன்பாட்டில் முனையைப் பிரதியிடுங்கள். சமன்பாடு அங்கும் பொருந்த வேண்டும்.' },
    hints: [
      {en:'Start with the standard equation of a parabola whose axis is vertical. Shift the vertex down by one unit.',
       ta:'செங்குத்து அச்சுள்ள பரவளையத்தின் திட்டச் சமன்பாட்டில் தொடங்குங்கள். முனையை ஓர் அலகு கீழே நகர்த்துங்கள்.' },
      {en:'Differentiate with respect to x. Eliminate the focal parameter using both equations without dividing by x.',
       ta:'x-ஐப் பொறுத்து வகையிடுங்கள். x-ஆல் வகுக்காமல் இரு சமன்பாடுகளையும் பயன்படுத்திக் குவிய அளவுருவை நீக்குங்கள்.' },
    ],
  },
  'g12-ch10-ex10.4-q2-i': {
    target: 'g12-ch10-ex10.4-q2-ii',
    kind: 'paper',
    pages: {en:[157,161], ta:[166,170] },
    check: {en:'Check your candidate values in the quadratic. The original differential equation may accept two distinct parameter values.',
            ta:'கிடைத்த மதிப்புகளை இருபடிச் சமன்பாட்டில் பிரதியிட்டுச் சரிபாருங்கள். மூல வகைக்கெழுச் சமன்பாடு இரு வெவ்வேறு அளவுரு மதிப்புகளை ஏற்கக்கூடும்.' },
    hints: [
      {en:'Differentiate the given exponential twice. Keep the same exponential as a common factor in all terms.',
       ta:'கொடுத்த அடுக்குச் சார்பை இருமுறை வகையிடுங்கள். அதே அடுக்குச் சார்பை எல்லா உறுப்புகளிலும் பொதுக் காரணியாக வைத்திருங்கள்.' },
      {en:'Cancel the nonzero exponential, then solve the resulting quadratic in the exponent parameter.',
       ta:'பூச்சியமற்ற அடுக்குச் சார்பை நீக்கிவிட்டு, அடுக்கு அளவுருவில் கிடைக்கும் இருபடிச் சமன்பாட்டைத் தீருங்கள்.' },
    ],
  },
  'g12-ch10-ex10.7-q3': {
    target: 'g12-ch10-ex10.7-q4',
    kind: 'paper',
    pages: {en:[169,173], ta:[179,183] },
    check: {en:'Differentiate the product of your solution and its integrating factor. It should reproduce the right side before division.',
            ta:'உங்கள் தீர்வையும் அதன் தொகையீட்டுக் காரணியையும் பெருக்கி வகையிடுங்கள். வகுக்கும் முன் இருந்த வலப்பக்கம் கிடைக்க வேண்டும்.' },
    hints: [
      {en:'Put the equation into linear standard form. Look for the logarithmic derivative of the original positive coefficient.',
       ta:'சமன்பாட்டை நேரிய திட்ட வடிவில் எழுதுங்கள். முதலில் வகைக்கெழுவுடன் இருந்த மிகைக் கெழுவின் மடக்கை வகைக்கெழுவைக் கவனியுங்கள்.' },
      {en:'Multiply through by the integrating factor and recognize the product derivative. The remaining integral is the standard square root of a quadratic.',
       ta:'தொகையீட்டுக் காரணியால் பெருக்கிப் பெருக்கல் வகைக்கெழுவை அடையாளம் காணுங்கள். மீதமுள்ள தொகையீட்டில் இருபடிக் கோவையின் வர்க்கமூலம் உள்ளது.' },
    ],
  },
  'g12-ch11-ex11.2-q2-i': {
    target: 'g12-ch11-ex11.2-q2-ii',
    kind: 'paper',
    pages: {en:[194,198], ta:[205,209] },
    check: {en:'The cumulative values must be nondecreasing, start at zero below the smallest score and reach one at the largest score.',
            ta:'திரள் மதிப்புகள் குறையாமல் இருக்க வேண்டும். மிகச்சிறிய புள்ளிக்குக் கீழே பூச்சியமாகத் தொடங்கி, பெரிய புள்ளியில் ஒன்றை அடைய வேண்டும்.' },
    hints: [
      {en:'Re-use the total-score distribution under independent fair-face throws. Sort the attainable scores.',
       ta:'சார்பற்ற எறிதலில் ஒவ்வொரு முகத்துக்கும் சம வாய்ப்பு எனக் கொண்டு மொத்தப் புள்ளிகளின் பரவலைப் பயன்படுத்துங்கள். கிடைக்கக்கூடிய புள்ளிகளை வரிசைப்படுத்துங்கள்.' },
      {en:'At each score, add its mass to the running probability and include that score at the left endpoint of its new interval.',
       ta:'ஒவ்வொரு புள்ளியிலும் அதன் நிகழ்தகவை அதுவரையிலான கூட்டுத்தொகையுடன் சேருங்கள். அப்புள்ளியைப் புதிய இடைவெளியின் இடது முனையில் சேர்த்துக் கொள்ளுங்கள்.' },
    ],
  },
  'g12-ch11-ex11.3-q2-i': {
    target: 'g12-ch11-ex11.3-q2-iii',
    kind: 'paper',
    pages: {en:[202,206], ta:[214,218] },
    check: {en:'The density is symmetric about its midpoint. Check that the two portions of this particular interval have equal areas.',
            ta:'அடர்த்தி அதன் நடுப்புள்ளியைப் பொறுத்துச் சமச்சீராக உள்ளது. இந்த இடைவெளியின் இரு பகுதிகளின் பரப்புகளும் சமமா என்று பாருங்கள்.' },
    hints: [
      {en:'Mark the value where the density expression changes. The requested interval crosses that boundary.',
       ta:'நிகழ்தகவு அடர்த்திக் கோவை மாறும் மதிப்பைக் குறியுங்கள். கேட்கப்பட்ட இடைவெளி அந்த எல்லையைக் கடக்கிறது.' },
      {en:'Split the integral there and use the corresponding formula over each subinterval. Add the two areas.',
       ta:'அங்கே தொகையீட்டைப் பிரித்து, ஒவ்வொரு துணை இடைவெளிக்கும் உரிய கோவையைப் பயன்படுத்துங்கள். இரு பரப்புகளையும் கூட்டுங்கள்.' },
    ],
  },
  'g12-ch11-ex11.4-q1-i': {
    target: 'g12-ch11-ex11.4-q1-ii',
    kind: 'paper',
    pages: {en:[210,214], ta:[222,226] },
    check: {en:'Independently calculate the weighted squared deviations from your mean. They should add up to the same variance.',
            ta:'உங்கள் சராசரியிலிருந்து விலகல்களின் வர்க்கங்களை அந்தந்த நிகழ்தகவால் பெருக்கிக் கூட்டுங்கள். அதே பரவற்படி கிடைக்க வேண்டும்.' },
    hints: [
      {en:'List the mass at each stated value. Check that their total is one before finding the moments.',
       ta:'குறிப்பிட்ட ஒவ்வொரு மதிப்பிற்கும் நிகழ்தகவை எழுதுங்கள். திருப்புத்திறன்களைக் காணுமுன் அவற்றின் மொத்தம் ஒன்றா என்று சரிபாருங்கள்.' },
      {en:'For the first moment, weight each value by its mass. For the second, weight each squared value, then subtract the square of the mean.',
       ta:'முதல் திருப்புத்திறனுக்கு ஒவ்வொரு மதிப்பையும் அதன் நிகழ்தகவால் பெருக்குங்கள். இரண்டாவதற்கு மதிப்பின் வர்க்கத்தை அதன் நிகழ்தகவால் பெருக்கி, பின்னர் சராசரியின் வர்க்கத்தைக் கழியுங்கள்.' },
    ],
  },
  'g12-ch12-ex12.1-q1-iii': {
    target: 'g12-ch12-ex12.1-q2',
    kind: 'paper',
    pages: {en:[235,239], ta:[250,254] },
    check: {en:'One well-defined noninteger result for an integer pair is enough to disprove closure. Verify your example without relying on an undefined power.',
            ta:'முழு எண் சோடிக்கு வரையறுக்கப்பட்ட முழு எண்ணல்லாத ஒரு விடை கிடைத்தாலே அடைவை மறுக்கப் போதும். வரையறுக்கப்படாத அடுக்கைப் பயன்படுத்தாமல் உங்கள் எடுத்துக்காட்டைச் சரிபாருங்கள்.' },
    hints: [
      {en:'A binary operation on the integers must give a defined integer for every ordered pair of integers.',
       ta:'முழு எண்கள் மீதான ஈருறுப்புச் செயல், முழு எண்களின் ஒவ்வொரு வரிசைச் சோடிக்கும் வரையறுக்கப்பட்ட ஒரு முழு எண்ணைத் தர வேண்டும்.' },
      {en:'Try a positive base greater than one and a negative integer exponent. Check both terms of the sum for the same pair.',
       ta:'ஒன்றைவிடப் பெரிய மிகை அடியையும் ஒரு குறை முழு எண் அடுக்கையும் முயலுங்கள். அதே சோடிக்குக் கூட்டுத்தொகையின் இரு உறுப்புகளையும் சரிபாருங்கள்.' },
    ],
  },
  'g12-ch12-ex12.2-q1-i': {
    target: 'g12-ch12-ex12.2-q1-v',
    kind: 'paper',
    pages: {en:[248,252], ta:[264,268] },
    check: {en:'Swap the two simple statements in your wording. Both conditional directions should still be included.',
            ta:'உங்கள் சொற்றொடரில் இரு எளிய கூற்றுகளையும் இடமாற்றுங்கள். அப்போதும் இரு திசை நிபந்தனைகளும் இடம்பெற வேண்டும்.' },
    hints: [
      {en:'Read each simple statement separately. The double arrow expresses two conditional directions.',
       ta:'ஒவ்வொரு எளிய கூற்றையும் தனியாகப் படியுங்கள். இருபுற அம்புக்குறி இரு திசை நிபந்தனைகளைக் குறிக்கிறது.' },
      {en:'Translate the statement first in the forward direction and then in the reverse direction. Join the two conditions in one sentence.',
       ta:'முதலில் கூற்றை முன்னோக்கித் திசையிலும் பின்னர் பின்னோக்கித் திசையிலும் சொற்றொடராக எழுதுங்கள். இரு நிபந்தனைகளையும் ஒரே வாக்கியத்தில் இணைக்கவும்.' },
    ],
  },
  'g12-ch12-ex12.2-q6-i': {
    target: 'g12-ch12-ex12.2-q6-iii',
    kind: 'paper',
    pages: {en:[248,252], ta:[265,269] },
    check: {en:'Regroup the disjunction and inspect the statement that is paired with its own negation. Compare with the last column.',
            ta:'பிரிகூற்றை மீண்டும் தொகுத்து, தன் மறுப்புடன் இணைக்கப்பட்டுள்ள கூற்றைக் கவனியுங்கள். கடைசி நிரலுடன் ஒப்பிடுங்கள்.' },
    hints: [
      {en:'Use all four ordered truth-value pairs. Form a column for the expression inside parentheses and another for the negated statement.',
       ta:'நான்கு உண்மை மதிப்புச் சோடிகளையும் பயன்படுத்துங்கள். அடைப்புக்குறிக்குள் உள்ள கோவைக்கும் மறுக்கப்பட்ட கூற்றுக்கும் தனித்தனி நிரல்களை அமைக்கவும்.' },
      {en:'Apply OR to those two columns on every row. Look at what happens whenever the original second statement is false.',
       ta:'ஒவ்வொரு நிரையிலும் அந்த இரு நிரல்களுக்கும் “அல்லது” செயலைச் செய்யுங்கள். அசல் இரண்டாம் கூற்று பொய்யானபோது என்ன நடக்கிறது என்று பாருங்கள்.' },
    ],
  },
  'g12-ch1-ex1.3-q1-i': {
    "target": "g12-ch1-ex1.3-q1-ii",
    "kind": "paper",
    "pages": {
      "en": [
        33,
        41
      ],
      "ta": [
        36,
        44
      ]
    },
    "check": {
      "en": "Substitute both values into each of the two original equations. Both equalities must hold.",
      "ta": "இரு மதிப்புகளையும் கொடுக்கப்பட்ட இரு சமன்பாடுகளிலும் பிரதியிடுங்கள். இரண்டு சமன்களும் பொருந்த வேண்டும்."
    },
    "hints": [
      {
        "en": "Put the coefficients of the first equation in the first row and those of the second in the next row. Keep each negative sign.",
        "ta": "முதல் சமன்பாட்டின் கெழுக்களை முதல் நிரையிலும், இரண்டாம் சமன்பாட்டின் கெழுக்களை அடுத்த நிரையிலும் எழுதுங்கள். எதிர்க்குறிகளைப் பாதுகாத்துக்கொள்ளுங்கள்."
      },
      {
        "en": "Check that the determinant is nonzero. Form the inverse, then multiply it on the right by the column of constants.",
        "ta": "அணிக்கோவை பூச்சியமல்ல என்று சரிபாருங்கள். நேர்மாறு அணியைக் கண்டு, அதன் வலப்புறம் மாறிலிகளின் நிரல் அணியால் பெருக்குங்கள்."
      }
    ]
  },
  'g12-ch1-ex1.4-q2': {
    "target": "g12-ch1-ex1.4-q3",
    "kind": "paper",
    "pages": {
      "en": [
        35,
        43
      ],
      "ta": [
        39,
        47
      ]
    },
    "check": {
      "en": "Check that the volumes total ten litres and that the combined amount of pure acid is forty percent of that total.",
      "ta": "கன அளவுகளின் கூட்டுத்தொகை பத்து லிட்டரா என்றும் தூய அமிலத்தின் அளவு அதில் நாற்பது சதவீதமா என்றும் சரிபாருங்கள்."
    },
    "hints": [
      {
        "en": "Let the unknowns be the two volumes in litres. One equation comes from the total volume.",
        "ta": "இரு கரைசல்களின் லிட்டர் அளவுகளைத் தெரியாத மாறிகளாகக் கொள்ளுங்கள். மொத்தக் கன அளவிலிருந்து ஒரு சமன்பாடு கிடைக்கும்."
      },
      {
        "en": "For the other equation, convert each percentage to a fraction and multiply it by the corresponding volume. Use the two coefficient columns to form Cramer’s determinants.",
        "ta": "மற்ற சமன்பாட்டிற்கு ஒவ்வொரு சதவீதத்தையும் பின்னமாக மாற்றி அதற்குரிய கன அளவால் பெருக்குங்கள். இரு கெழு நிரல்களிலிருந்து கிராமர் அணிக்கோவைகளை அமைக்குங்கள்."
      }
    ]
  },
  'g12-ch2-ex2.4-q3': {
    "target": "g12-ch2-ex2.4-q4",
    "kind": "paper",
    "pages": {
      "en": [
        65,
        73
      ],
      "ta": [
        71,
        79
      ]
    },
    "check": {
      "en": "Multiply your proposed result by the sum of the two reciprocals. The product should be one.",
      "ta": "நீங்கள் கண்ட விடையை இரு பெருக்கல் நேர்மாறுகளின் கூட்டுத்தொகையால் பெருக்குங்கள். பெருக்கல் ஒன்று ஆக வேண்டும்."
    },
    "hints": [
      {
        "en": "To find either reciprocal, multiply its numerator and denominator by the conjugate of its denominator.",
        "ta": "ஒவ்வொரு பெருக்கல் நேர்மாறையும் காண, அதன் தொகுதியையும் பகுதியையும் பகுதியின் இணை கலப்பெண்ணால் பெருக்குங்கள்."
      },
      {
        "en": "Add the two rectangular forms, then take the reciprocal of that sum using the same method.",
        "ta": "இரு செவ்வக வடிவங்களையும் கூட்டுங்கள். அதே முறையைப் பயன்படுத்திக் கூட்டுத்தொகையின் பெருக்கல் நேர்மாறைக் காணுங்கள்."
      }
    ]
  },
  'g12-ch2-ex2.4-q2-ii': {
    "target": "g12-ch2-ex2.4-q2-iii",
    "kind": "paper",
    "pages": {
      "en": [
        65,
        73
      ],
      "ta": [
        71,
        79
      ]
    },
    "check": {
      "en": "After removing the imaginary unit, your answer should depend on the imaginary part of the input and the constant term only.",
      "ta": "கற்பனை அலகை நீக்கிய பின், விடையில் உள்ளீட்டின் கற்பனைப் பகுதியும் மாறிலி உறுப்பும் மட்டுமே இருக்க வேண்டும்."
    },
    "hints": [
      {
        "en": "Write the given complex number and its conjugate separately. The real part stays the same and the imaginary part changes sign.",
        "ta": "கொடுக்கப்பட்ட கலப்பெண்ணையும் அதன் இணை கலப்பெண்ணையும் தனித்தனியாக எழுதுங்கள். மெய்ப்பகுதி மாறாது. கற்பனைப் பகுதியின் குறி மாறும்."
      },
      {
        "en": "Expand the expression and collect all terms containing the imaginary unit. Read off its coefficient.",
        "ta": "கோவையை விரித்து, கற்பனை அலகு கொண்ட உறுப்புகளைச் சேருங்கள். அதன் கெழுவை எடுத்துக்கொள்ளுங்கள்."
      }
    ]
  },
  'g12-ch3-ex3.3-q6-i': {
    "target": "g12-ch3-ex3.3-q6-ii",
    "kind": "paper",
    "pages": {
      "en": [
        117,
        125
      ],
      "ta": [
        128,
        136
      ]
    },
    "check": {
      "en": "Expand the three linear factors up to the leading coefficient and compare all coefficients with the original cubic.",
      "ta": "முதன்மைக் கெழுவுடன் மூன்று நேரிய காரணிகளையும் பெருக்கி விரியுங்கள். எல்லாக் கெழுக்களையும் கொடுத்த முப்படிக் கோவையுடன் ஒப்பிடுங்கள்."
    },
    "hints": [
      {
        "en": "List possible rational roots by dividing signed factors of the constant term by positive factors of the leading coefficient.",
        "ta": "மாறிலி உறுப்பின் காரணிகளுக்கு இரு குறிகளையும் இட்டு, அவற்றை முதன்மைக் கெழுவின் மிகைக் காரணிகளால் வகுத்து விகிதமுறு மூல வேட்புகளை எழுதுங்கள்."
      },
      {
        "en": "Test convenient candidates first. After finding one root, divide out the corresponding linear factor and factor the resulting quadratic.",
        "ta": "எளிய வேட்புகளை முதலில் பிரதியிடுங்கள். ஒரு மூலம் கிடைத்ததும் அதற்குரிய நேரிய காரணியால் வகுத்து, கிடைக்கும் இருபடிக் கோவையைக் காரணிப்படுத்துங்கள்."
      }
    ]
  },
  'g12-ch3-ex3.5-q5-i': {
    "target": "g12-ch3-ex3.5-q7",
    "kind": "paper",
    "pages": {
      "en": [
        124,
        132
      ],
      "ta": [
        135,
        143
      ]
    },
    "check": {
      "en": "Your four roots should split into two pairs. Each pair multiplies to one.",
      "ta": "நான்கு மூலங்களும் இரண்டு சோடிகளாக அமைய வேண்டும். ஒவ்வொரு சோடியின் பெருக்கலும் ஒன்று."
    },
    "hints": [
      {
        "en": "Read the coefficients in forward and reverse order. This symmetry pairs every nonzero root with its reciprocal.",
        "ta": "கெழுக்களை முன்னும் பின்னும் வரிசையாக வாசியுங்கள். இந்தச் சமச்சீர் ஒவ்வொரு பூச்சியமற்ற மூலத்திற்கும் அதன் பெருக்கல் நேர்மாறைத் தருகிறது."
      },
      {
        "en": "Take the reciprocal of the supplied root. Divide by the two known linear factors and solve the quadratic that remains.",
        "ta": "கொடுத்த மூலத்தின் பெருக்கல் நேர்மாறைக் காணுங்கள். தெரிந்த இரு நேரிய காரணிகளால் வகுத்து, மீதமுள்ள இருபடிச் சமன்பாட்டைத் தீருங்கள்."
      }
    ]
  },
  'g12-ch4-ex4.2-q6-ii': {
    "target": "g12-ch4-ex4.2-q6-i",
    "kind": "paper",
    "pages": {
      "en": [
        143,
        151
      ],
      "ta": [
        157,
        165
      ]
    },
    "check": {
      "en": "Your domain should be symmetric about zero. Substitute both endpoints and verify that neither inverse-function input lies outside its allowed interval.",
      "ta": "சார்பகம் பூச்சியத்தைப் பொறுத்துச் சமச்சீராக இருக்க வேண்டும். இரு முனைகளையும் பிரதியிட்டு, எந்த நேர்மாறு சார்பின் உள்ளீடும் அதன் அனுமதிக்கப்பட்ட இடைவெளிக்கு வெளியே செல்லவில்லை என்று பாருங்கள்."
    },
    "hints": [
      {
        "en": "Each inverse function has a real value only when its input lies between negative one and one, including both endpoints.",
        "ta": "ஒவ்வொரு நேர்மாறு சார்பிற்கும் உள்ளீடு குறை ஒன்று முதல் ஒன்று வரை இரு முனைகளையும் சேர்த்து இருந்தால் மட்டுமே மெய் மதிப்பு கிடைக்கும்."
      },
      {
        "en": "Treat the absolute value as a single nonnegative quantity. Find the intersection of the two allowed ranges for this quantity, then convert back to the original variable.",
        "ta": "தனி மதிப்பைப் பூச்சியத்திற்குக் குறையாத ஓர் அளவாகக் கொள்ளுங்கள். அதற்குரிய இரு அனுமதிக்கப்பட்ட இடைவெளிகளின் வெட்டைக் கண்டு, மீண்டும் மூல மாறிக்கு மாற்றுங்கள்."
      }
    ]
  },
  'g12-ch4-ex4.3-q4-ii': {
    "target": "g12-ch4-ex4.3-q4-iii",
    "kind": "paper",
    "pages": {
      "en": [
        148,
        156
      ],
      "ta": [
        163,
        171
      ]
    },
    "check": {
      "en": "The cosine of the difference of these acute angles must be positive and no greater than one.",
      "ta": "இந்தக் குறுங்கோணங்களின் வித்தியாசத்தின் கொசைன் மிகையாகவும் ஒன்றுக்கு மிகாமலும் இருக்க வேண்டும்."
    },
    "hints": [
      {
        "en": "Both principal angles in the expression are acute. Draw a right triangle for each given ratio.",
        "ta": "கோவையிலுள்ள இரு முதன்மைக் கோணங்களும் குறுங்கோணங்கள். கொடுக்கப்பட்ட ஒவ்வொரு விகிதத்திற்கும் ஒரு செங்கோண முக்கோணத்தை வரையுங்கள்."
      },
      {
        "en": "Find the missing side in each triangle. Use the cosine difference identity with the sine and cosine of both angles.",
        "ta": "ஒவ்வொரு முக்கோணத்திலும் தெரியாத பக்கத்தைக் காணுங்கள். இரு கோணங்களின் சைன், கொசைன் மதிப்புகளைக் கொண்டு கொசைன் வித்தியாச முற்றொருமையைப் பயன்படுத்துங்கள்."
      }
    ]
  },
  'g12-ch5-ex5.3-q3': {
    "target": "g12-ch5-ex5.3-q4",
    "kind": "paper",
    "pages": {
      "en": [
        199,
        207
      ],
      "ta": [
        217,
        225
      ]
    },
    "check": {
      "en": "A real circle must have a positive squared radius. Expand your standard equation and compare it with the printed one.",
      "ta": "மெய் வட்டத்தின் ஆரத்தின் வர்க்கம் மிகையாக இருக்க வேண்டும். திட்டச் சமன்பாட்டை விரித்து அச்சிட்ட சமன்பாட்டுடன் ஒப்பிடுங்கள்."
    },
    "hints": [
      {
        "en": "Compare the coefficients of the squared terms. Check whether a mixed term is present.",
        "ta": "வர்க்க உறுப்புகளின் கெழுக்களை ஒப்பிடுங்கள். கலப்பு உறுப்பு உள்ளதா என்று பாருங்கள்."
      },
      {
        "en": "Group the terms in each variable. Complete both squares and read the centre and radius from the standard form.",
        "ta": "ஒவ்வொரு மாறியின் உறுப்புகளையும் தொகுத்து, இரு தொகுதிகளையும் முழு வர்க்கங்களாக்குங்கள். திட்ட வடிவிலிருந்து மையத்தையும் ஆரத்தையும் காணுங்கள்."
      }
    ]
  },
  'g12-ch6-ex6.2-q2': {
    "target": "g12-ch6-ex6.2-q3",
    "kind": "paper",
    "pages": {
      "en": [
        237,
        245
      ],
      "ta": [
        258,
        266
      ]
    },
    "check": {
      "en": "The two candidates should give opposite signed determinants with the same absolute value.",
      "ta": "இரு மதிப்புகளுக்கும் அணிக்கோவைகள் எதிரெதிர் குறிகளைக் கொண்டிருக்க வேண்டும். அவற்றின் தனிமதிப்புகள் சமமாக இருக்க வேண்டும்."
    },
    "hints": [
      {
        "en": "Write the three edge vectors in a scalar triple product. Keep the unknown as a component of its original vector.",
        "ta": "மூன்று விளிம்பு வெக்டர்களைக் கலப்புப் பெருக்கலாக எழுதுங்கள். தெரியாத அளவை அதன் மூல வெக்டரின் கூறாகவே வைத்துக்கொள்ளுங்கள்."
      },
      {
        "en": "Expand the determinant. Volume is the absolute value of this determinant, so solve one equation for each sign.",
        "ta": "அணிக்கோவையை விரியுங்கள். அதன் தனிமதிப்பே கன அளவு. ஆகவே இரு குறிகளுக்கும் தனித்தனியாகச் சமன்பாட்டைத் தீருங்கள்."
      }
    ]
  },
  'g12-ch7-ex7.3-q2-i': {
    "target": "g12-ch7-ex7.3-q2-iii",
    "kind": "paper",
    "pages": {
      "en": [
        21,
        25
      ],
      "ta": [
        22,
        26
      ]
    },
    "check": {
      "en": "Your point must lie strictly between the endpoints. Substitution into the derivative should give zero.",
      "ta": "உங்கள் புள்ளி இரு முனைகளுக்கும் இடையில் இருக்க வேண்டும். வகைக்கெழுவில் அதைப் பிரதியிட்டால் பூச்சியம் கிடைக்க வேண்டும்."
    },
    "hints": [
      {
        "en": "Check the function at the two endpoints. Rolle’s theorem requires continuity on the closed interval and differentiability in its interior.",
        "ta": "இரு முனைகளிலும் சார்பின் மதிப்பைக் கணக்கிடுங்கள். ரோலின் தேற்றத்திற்கு மூடிய இடைவெளியில் தொடர்ச்சியும் அதன் உட்பகுதியில் வகைமையும் தேவை."
      },
      {
        "en": "For a horizontal tangent, set the derivative to zero. Solve for the positive square root first, then square to recover the input.",
        "ta": "கிடைமட்டத் தொடுகோட்டுக்காக வகைக்கெழுவைப் பூச்சியத்திற்குச் சமப்படுத்துங்கள். முதலில் மிகை வர்க்கமூலத்தைக் கண்டு, அதை வர்க்கப்படுத்தி உள்ளீட்டைக் காணுங்கள்."
      }
    ]
  },
  'g12-ch8-ex8.3-q5-i': {
    "target": "g12-ch8-ex8.3-q5-ii",
    "kind": "paper",
    "pages": {
      "en": [
        73,
        77
      ],
      "ta": [
        77,
        81
      ]
    },
    "check": {
      "en": "Try a positive path coefficient and its negative. Your two limiting values should have equal magnitudes and opposite signs.",
      "ta": "பாதைக் கெழுவாக ஒரு மிகை எண்ணையும் அதன் எதிரெண்ணையும் எடுத்துக்கொள்ளுங்கள். இரு எல்லை மதிப்புகளும் சம தனிமதிப்புகளையும் எதிரெதிர் குறிகளையும் கொண்டிருக்க வேண்டும்."
    },
    "hints": [
      {
        "en": "Use the parabolic path to write the second variable as a constant multiple of the square of the first variable.",
        "ta": "பரவளையப் பாதையைப் பயன்படுத்தி இரண்டாம் மாறியை முதல் மாறியின் வர்க்கத்தின் ஒரு மாறிலி மடங்காக எழுதுங்கள்."
      },
      {
        "en": "After substitution, factor the same power of the first variable from numerator and denominator. Cancel only at points away from the origin.",
        "ta": "பிரதியிட்ட பின், முதல் மாறியின் ஒரே அடுக்கைத் தொகுதியிலும் பகுதியிலும் பொதுக்காரணியாக எடுங்கள். ஆதியிலிருந்து வேறான புள்ளிகளில் மட்டும் அதை நீக்குங்கள்."
      }
    ]
  },
  'g12-ch1-ex1.4-q1-i': {
    "target": "g12-ch1-ex1.4-q1-ii",
    "kind": "paper",
    "pages": {
      "en": [
        35,
        43
      ],
      "ta": [
        39,
        47
      ]
    },
    "check": {
      "en": "Substitute your result into both printed equations. The first unknown must be nonzero.",
      "ta": "விடையை அச்சிட்ட இரு சமன்பாடுகளிலும் பிரதியிடுங்கள். முதல் மாறி பூச்சியமல்லாமல் இருக்க வேண்டும்."
    },
    "hints": [
      {
        "en": "Treat the reciprocal of the first unknown as a new variable to make the system linear.",
        "ta": "முதல் மாறியின் பெருக்கல் நேர்மாறைப் புதிய மாறியாகக் கொண்டு அமைப்பை நேரியதாக மாற்றுங்கள்."
      },
      {
        "en": "Apply Cramer’s rule to the two linear equations. Recover the original variable by taking the reciprocal only after solving.",
        "ta": "இரு நேரிய சமன்பாடுகளுக்கும் கிராமர் விதியைப் பயன்படுத்துங்கள். தீர்வு கண்ட பிறகு பெருக்கல் நேர்மாறு மூலம் மூல மாறியை மீட்டெடுங்கள்."
      }
    ]
  },
  'g12-ch2-ex2.4-q6-i': {
    "target": "g12-ch2-ex2.4-q6-ii",
    "kind": "paper",
    "pages": {
      "en": [
        65,
        73
      ],
      "ta": [
        71,
        79
      ]
    },
    "check": {
      "en": "Your candidate has zero real part. Check the smaller positive exponents to confirm it is the first.",
      "ta": "கிடைத்த அடுக்கின் மெய்ப்பகுதி பூச்சியம். அதற்கும் குறைவான மிகை அடுக்குகள் எதுவும் பொருந்தவில்லை என்று சரிபாருங்கள்."
    },
    "hints": [
      {
        "en": "Write the complex number in polar form and find its first-quadrant argument.",
        "ta": "கலப்பெண்ணைத் துருவ வடிவில் எழுதி, முதல் கால்பகுதியிலுள்ள அதன் வீச்சுக் கோணத்தைக் காணுங்கள்."
      },
      {
        "en": "Multiplying the argument by the exponent rotates the power. Find the first strictly positive exponent that lands on the imaginary axis.",
        "ta": "வீச்சுக் கோணத்தை அடுக்கால் பெருக்கும்போது கலப்பெண்ணின் அடுக்கு சுழல்கிறது. கற்பனை அச்சில் அமையும் முதல் மிகை அடுக்கைக் காணுங்கள்."
      }
    ]
  },
  'g12-ch3-ex3.3-q2': {
    "target": "g12-ch3-ex3.3-q3",
    "kind": "paper",
    "pages": {
      "en": [
        117,
        125
      ],
      "ta": [
        127,
        135
      ]
    },
    "check": {
      "en": "Check the ratios of successive roots and multiply the resulting factors to recover the original cubic.",
      "ta": "அடுத்தடுத்த மூலங்களின் விகிதங்களைச் சரிபாருங்கள். காரணிகளைப் பெருக்கி மூல முப்படிக் கோவை கிடைக்கிறதா என்று பாருங்கள்."
    },
    "hints": [
      {
        "en": "Write three geometric-progression roots using a middle term and a nonzero common ratio.",
        "ta": "நடுஉறுப்பையும் பூச்சியமற்ற பொது விகிதத்தையும் கொண்டு பெருக்குத்தொடரின் மூன்று மூலங்களை எழுதுங்கள்."
      },
      {
        "en": "Use the constant term and leading coefficient to find the product of the roots. This determines the middle term. Factor out that root to find the others.",
        "ta": "மாறிலி உறுப்பையும் முதன்மைக் கெழுவையும் கொண்டு மூலங்களின் பெருக்கலைக் காணுங்கள். அதிலிருந்து நடுஉறுப்பு கிடைக்கும். அதன் காரணியை நீக்கி மற்ற மூலங்களைக் காணுங்கள்."
      }
    ]
  },
  'g12-ch4-ex4.2-q4': {
    "target": "g12-ch4-ex4.2-q5-i",
    "kind": "paper",
    "pages": {
      "en": [
        142,
        150
      ],
      "ta": [
        157,
        165
      ]
    },
    "check": {
      "en": "Check each individual angle by taking its cosine or sine before adding.",
      "ta": "கூட்டுவதற்கு முன் ஒவ்வொரு கோணத்தின் கொசைன் அல்லது சைனைக் கணக்கிட்டு அக்கோணத்தைச் சரிபாருங்கள்."
    },
    "hints": [
      {
        "en": "Find each principal angle separately. Use the range of inverse cosine for one angle and the range of inverse sine for the other.",
        "ta": "ஒவ்வொரு முதன்மைக் கோணத்தையும் தனித்தனியாகக் காணுங்கள். ஒன்றுக்கு நேர்மாறு கொசைனின் வீச்சகத்தையும் மற்றொன்றுக்கு நேர்மாறு சைனின் வீச்சகத்தையும் பயன்படுத்துங்கள்."
      },
      {
        "en": "Double the inverse-cosine angle as written, then add the inverse-sine angle in radians.",
        "ta": "கொடுக்கப்பட்டபடி நேர்மாறு கொசைன் கோணத்தை இரட்டிப்பாக்குங்கள். பின்னர் ஆரையனில் நேர்மாறு சைன் கோணத்தைக் கூட்டுங்கள்."
      }
    ]
  },
  'g12-ch5-ex5.2-q1-i': {
    "target": "g12-ch5-ex5.2-q1-iii",
    "kind": "paper",
    "pages": {
      "en": [
        196,
        204
      ],
      "ta": [
        214,
        222
      ]
    },
    "check": {
      "en": "Substitute the vertex into your equation. Read back the focus from the signed shift along the axis.",
      "ta": "முனையை உங்கள் சமன்பாட்டில் பிரதியிடுங்கள். அச்சு வழியிலான குறியுள்ள இடமாற்றத்திலிருந்து குவியத்தைக் காணுங்கள்."
    },
    "hints": [
      {
        "en": "The focus and vertex have the same vertical coordinate. Decide which way the parabola opens.",
        "ta": "குவியத்திற்கும் முனைக்கும் ஒரே செங்குத்து ஆயம் உள்ளது. பரவளையம் எந்தத் திசையில் திறக்கிறது என்று முடிவு செய்யுங்கள்."
      },
      {
        "en": "Start from the form for a horizontal parabola. Shift the origin to the given vertex and use the distance to the focus.",
        "ta": "கிடைமட்டப் பரவளையத்தின் வடிவத்தில் தொடங்குங்கள். ஆதியைக் கொடுத்த முனைக்கு மாற்றி, குவியம் வரையிலான தொலைவைப் பயன்படுத்துங்கள்."
      }
    ]
  },
  'g12-ch5-ex5.2-q2-i': {
    "target": "g12-ch5-ex5.2-q2-iv",
    "kind": "paper",
    "pages": {
      "en": [
        196,
        204
      ],
      "ta": [
        214,
        222
      ]
    },
    "check": {
      "en": "Use the axes you found to recompute both the distance between the foci and the latus rectum length.",
      "ta": "கண்ட அச்சுகளைக் கொண்டு குவியங்களுக்கு இடையிலான தொலைவையும் குவிய நாணின் நீளத்தையும் மீண்டும் கணக்கிடுங்கள்."
    },
    "hints": [
      {
        "en": "Use half the distance between the foci for the focal distance from the centre. The larger denominator belongs under the vertical coordinate.",
        "ta": "குவியங்களுக்கு இடையிலான தொலைவின் பாதியை மையத்திலிருந்து குவியத் தொலைவாக எடுங்கள். பெரிய பகுதி செங்குத்து ஆயத்தின் வர்க்கத்திற்குக் கீழே வரும்."
      },
      {
        "en": "Write the latus rectum length in terms of both semiaxes. Use the difference of their squares to eliminate the smaller semiaxis.",
        "ta": "குவிய நாணின் நீளத்தை இரு அரை அச்சுகளால் எழுதுங்கள். அவற்றின் வர்க்க வித்தியாசத்தைப் பயன்படுத்திச் சிறிய அரை அச்சை நீக்குங்கள்."
      }
    ]
  },
  'g12-ch6-ex6.2-q6': {
    "target": "g12-ch6-ex6.2-q7",
    "kind": "paper",
    "pages": {
      "en": [
        237,
        245
      ],
      "ta": [
        259,
        267
      ]
    },
    "check": {
      "en": "Substitute the value back and confirm the determinant vanishes.",
      "ta": "கிடைத்த மதிப்பை மீண்டும் பிரதியிட்டு அணிக்கோவை பூச்சியமாகிறதா என்று பாருங்கள்."
    },
    "hints": [
      {
        "en": "For three coplanar vectors the scalar triple product is zero. Substitute the two known components first.",
        "ta": "மூன்று ஒருதள வெக்டர்களின் கலப்புப் பெருக்கல் பூச்சியம். முதலில் தெரிந்த இரு கூறுகளையும் பிரதியிடுங்கள்."
      },
      {
        "en": "Use the two zero coordinates in the second vector to shorten the determinant expansion.",
        "ta": "இரண்டாம் வெக்டரின் இரு பூச்சியக் கூறுகளைப் பயன்படுத்தி அணிக்கோவை விரிவைச் சுருக்குங்கள்."
      }
    ]
  },
  'g12-ch6-ex6.4-q1': {
    "target": "g12-ch6-ex6.4-q2",
    "kind": "paper",
    "pages": {
      "en": [
        249,
        257
      ],
      "ta": [
        272,
        280
      ]
    },
    "check": {
      "en": "Your direction must be proportional to the printed line’s direction. The given point should be obtained at parameter zero.",
      "ta": "உங்கள் திசை அச்சிட்ட கோட்டின் திசைக்கு விகிதத்திலிருக்க வேண்டும். துணையலகு பூச்சியமாகும்போது கொடுத்த புள்ளி கிடைக்க வேண்டும்."
    },
    "hints": [
      {
        "en": "Rewrite the last ratio so its numerator starts with the vertical coordinate. Keep track of the resulting change of sign.",
        "ta": "கடைசி விகிதத்தின் தொகுதி செங்குத்து ஆயத்துடன் தொடங்கும்படி எழுதுங்கள். அதனால் வரும் குறி மாற்றத்தைக் கவனியுங்கள்."
      },
      {
        "en": "Reuse the resulting direction for the parallel line. Replace the original point with the given point in the parametric form.",
        "ta": "கிடைத்த திசையை இணைகோட்டிற்குப் பயன்படுத்துங்கள். துணையலகு வடிவில் மூலப் புள்ளிக்குப் பதிலாகக் கொடுத்த புள்ளியை இடுங்கள்."
      }
    ]
  },
  'g12-ch7-ex7.2-q2': {
    "target": "g12-ch7-ex7.2-q3",
    "kind": "paper",
    "pages": {
      "en": [
        14,
        18
      ],
      "ta": [
        15,
        19
      ]
    },
    "check": {
      "en": "For each point, check both the curve equation and that the product of tangent and normal slopes equals negative one.",
      "ta": "ஒவ்வொரு புள்ளிக்கும் வளைவின் சமன்பாடு பொருந்துகிறதா என்றும் தொடுகோடு, செங்குத்துக்கோடு சாய்வுகளின் பெருக்கல் குறை ஒன்றா என்றும் சரிபாருங்கள்."
    },
    "hints": [
      {
        "en": "Find the slope of the given straight line. A parallel normal has the same slope.",
        "ta": "கொடுத்த நேர்க்கோட்டின் சாய்வைக் காணுங்கள். அதற்கு இணையான செங்குத்துக்கோட்டிற்கும் அதே சாய்வு உண்டு."
      },
      {
        "en": "Use perpendicularity to get the tangent slope. Set the derivative equal to that slope and substitute each input into the curve.",
        "ta": "செங்குத்துத் தன்மையைப் பயன்படுத்தித் தொடுகோட்டின் சாய்வைக் காணுங்கள். வகைக்கெழுவை அந்தச் சாய்விற்குச் சமப்படுத்தி, கிடைத்த ஒவ்வோர் உள்ளீட்டையும் வளைவின் சமன்பாட்டில் பிரதியிடுங்கள்."
      }
    ]
  },
  'g12-ch7-ex7.4-q2': {
    "target": "g12-ch7-ex7.4-q3",
    "kind": "paper",
    "pages": {
      "en": [
        25,
        29
      ],
      "ta": [
        26,
        30
      ]
    },
    "check": {
      "en": "At the centre, your polynomial and its first two derivatives should match the corresponding values of the sine function.",
      "ta": "மையத்தில் உங்கள் பல்லுறுப்புக்கோவையும் அதன் முதல் இரு வகைக்கெழுக்களும் சைன் சார்பின் அதற்குரிய மதிப்புகளுடன் பொருந்த வேண்டும்."
    },
    "hints": [
      {
        "en": "Use the centre given in the question. Evaluate the function and its first two derivatives there.",
        "ta": "வினாவில் கொடுத்த மைய மதிப்பைப் பயன்படுத்துங்கள். அங்கு சார்பையும் அதன் முதல் இரு வகைக்கெழுக்களையும் கணக்கிடுங்கள்."
      },
      {
        "en": "Use powers of the difference from the centre. Divide the second-derivative coefficient by two factorial.",
        "ta": "மையத்திலிருந்து உள்ள வித்தியாசத்தின் அடுக்குகளைப் பயன்படுத்துங்கள். இரண்டாம் வகைக்கெழுக் கெழுவை இரண்டு காரணியால் வகுங்கள்."
      }
    ]
  },
  'g12-ch8-ex8.4-q1-i': {
    "target": "g12-ch8-ex8.4-q1-ii",
    "kind": "paper",
    "pages": {
      "en": [
        79,
        83
      ],
      "ta": [
        83,
        87
      ]
    },
    "check": {
      "en": "Check each derivative against the slope when varying only its own coordinate near the given point.",
      "ta": "கொடுத்த புள்ளியின் அருகில் அந்தந்த ஆயத்தை மட்டும் மாற்றும்போது கிடைக்கும் சாய்வுடன் ஒவ்வொரு வகைக்கெழுவையும் ஒப்பிடுங்கள்."
    },
    "hints": [
      {
        "en": "To find the first partial derivative, hold the second variable constant. Reverse the roles for the other derivative.",
        "ta": "முதல் பகுதி வகைக்கெழுவுக்கு இரண்டாம் மாறியை மாறிலியாகக் கொள்ளுங்கள். மற்ற வகைக்கெழுவுக்கு மாறிகளின் பங்குகளை மாற்றுங்கள்."
      },
      {
        "en": "Differentiate the terms separately. Substitute both coordinates only after obtaining the derivative expressions.",
        "ta": "உறுப்புகளைத் தனித்தனியாக வகையிடுங்கள். வகைக்கெழுக் கோவைகள் கிடைத்த பின்பே இரு ஆயங்களையும் பிரதியிடுங்கள்."
      }
    ]
  },
  'g12-ch8-ex8.4-q5-i': {
    "target": "g12-ch8-ex8.4-q5-ii",
    "kind": "paper",
    "pages": {
      "en": [
        79,
        83
      ],
      "ta": [
        83,
        87
      ]
    },
    "check": {
      "en": "The two mixed derivatives should be equal. Both pure second derivatives should be negative wherever the logarithm is defined.",
      "ta": "இரு கலப்புப் பகுதி வகைக்கெழுக்களும் சமமாக இருக்க வேண்டும். மடக்கை வரையறுக்கப்படும் இடங்களில் ஒரே மாறியைப் பொறுத்த இரண்டாம் வகைக்கெழுக்கள் இரண்டும் குறையாக இருக்க வேண்டும்."
    },
    "hints": [
      {
        "en": "The logarithm is defined where its linear argument is positive. Use the chain rule for each first partial derivative.",
        "ta": "மடக்கையின் நேரிய உள்ளீடு மிகையாக இருக்கும்போது அது வரையறுக்கப்படுகிறது. ஒவ்வொரு முதல் பகுதி வகைக்கெழுவுக்கும் சங்கிலி விதியைப் பயன்படுத்துங்கள்."
      },
      {
        "en": "Differentiate each reciprocal again. For the mixed derivative, multiply by the coefficient of the other variable before applying the negative sign.",
        "ta": "ஒவ்வொரு பெருக்கல் நேர்மாறையும் மீண்டும் வகையிடுங்கள். கலப்புப் பகுதி வகைக்கெழுவுக்கு மற்ற மாறியின் கெழுவால் பெருக்கி எதிர்க்குறியை இடுங்கள்."
      }
    ]
  }
});
