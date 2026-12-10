/* Grade 10 SOCRATES · Relations and Functions
 * Source locations and independent checks are recorded in ch1-review.md.
 */
(() => {
  'use strict';

  const bilingual = (en, ta) => ({ en, ta });
  const formula = (latex, fallback) => ({ latex, fallback, display: true });
  const stage = (indexes, marks = 1) => ({ indexes, marks });

  function mcq(understand, plan, verify, historicalMarks, ...steps) {
    const working = steps.map(([latex, fallback]) => {
      const math = formula(latex, fallback);
      return { math, mathTa: math };
    });
    return {
      understand, plan, verify, working,
      stages: [stage(steps.map((_, index) => index))],
      ...(historicalMarks ? { historicalMarks } : {})
    };
  }

  const salaryRelation = String.raw`\begin{aligned}
    R=\{&(10000,A_1),(10000,A_2),(10000,A_3),\\
        &(10000,A_4),(10000,A_5),\\
        &(25000,C_1),(25000,C_2),(25000,C_3),\\
        &(25000,C_4),(50000,M_1),(50000,M_2),\\
        &(50000,M_3),(100000,E_1),(100000,E_2)\}
  \end{aligned}`;
  const salaryPairs = 'R = {(10000, A₁), (10000, A₂), (10000, A₃), (10000, A₄), (10000, A₅), (25000, C₁), (25000, C₂), (25000, C₃), (25000, C₄), (50000, M₁), (50000, M₂), (50000, M₃), (100000, E₁), (100000, E₂)}';

  window.TriggleG10SocratesChapter1 = {
    'c10-1-1-2-q1': {
      understand: bilingual(
        'We are checking four sets of ordered pairs. A relation from A to B must have every first coordinate in A and every second coordinate in B.',
        'வரிசைச் சோடிகளின் நான்கு கணங்களைச் சோதிக்கிறோம். A-இலிருந்து B-க்கான உறவில் ஒவ்வொரு முதல் ஆயத்தொலையும் A-இலும், ஒவ்வொரு இரண்டாம் ஆயத்தொலையும் B-இலும் இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Test the two coordinates independently. For an invalid relation one counterexample pair is enough. For a valid relation every listed pair must pass.',
        'இரு ஆயத்தொலைகளையும் தனித்தனியாகச் சோதிக்கவும். ஓர் உறவு பொருந்தாது எனக் காட்ட ஒரு தவறான சோடி போதும். பொருந்தும் உறவின் அனைத்துச் சோடிகளும் சோதனையில் தேற வேண்டும்.'
      ),
      verify: bilingual(
        'Only R₃ has all its first coordinates among 1, 2, 3 and 7 and all its second coordinates among 3, 0, −1 and 7. In R₁ the output 1 is invalid, in R₂ both entries are invalid, and R₄ uses 0 as an input.',
        'R₃-இல் மட்டுமே முதல் ஆயத்தொலைகள் 1, 2, 3, 7 ஆகியவற்றிலும் இரண்டாம் ஆயத்தொலைகள் 3, 0, −1, 7 ஆகியவற்றிலும் உள்ளன. R₁-இன் வெளியீடு 1 பொருந்தாது. R₂-இன் இரு உறுப்புகளும் பொருந்தாது. R₄, 0-ஐ உள்ளீடாகக் கொண்டுள்ளது.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3]), stage([4])]
    },

    'c10-1-1-2-q2': {
      understand: bilingual(
        'The relation pairs a positive integer with its square. Both entries must be in A, so a square greater than 45 cannot occur.',
        'இந்த உறவு ஒரு நேர்ம முழு எண்ணை அதன் வர்க்கத்துடன் சோடியாக்குகிறது. இரு உறுப்புகளும் A-இல் இருக்க வேண்டும். எனவே 45-ஐ விடப் பெரிய வர்க்கம் இடம்பெறாது.'
      ),
      plan: bilingual(
        'Start at 1 and list successive squares until the first one exceeds 45. The first entries of the retained pairs make the domain, and their squares make the range.',
        '1-இலிருந்து தொடங்கி, முதன்முறையாக 45-ஐ விடப் பெரிய வர்க்கம் கிடைக்கும் வரை அடுத்தடுத்த வர்க்கங்களை எழுதுக. ஏற்றுக்கொள்ளப்பட்ட சோடிகளின் முதல் உறுப்புகள் சார்பகத்தையும் அவற்றின் வர்க்கங்கள் வீச்சகத்தையும் தரும்.'
      ),
      verify: bilingual(
        'Six squared is 36 and seven squared is 49. Squares increase for positive inputs, so six is the last eligible first coordinate and there can be no omitted pair above it.',
        '6-இன் வர்க்கம் 36, 7-இன் வர்க்கம் 49. நேர்ம உள்ளீடுகளுக்கு வர்க்கங்கள் அதிகரிப்பதால், ஏற்றுக்கொள்ளத்தக்க கடைசி முதல் ஆயத்தொலை 6. அதற்கு மேல் விடுபட்ட சோடி எதுவும் இருக்க முடியாது.'
      ),
      stages: [stage([0, 1], 2), stage([2])],
      working: {
        2: {
          math: formula(String.raw`\begin{aligned}\operatorname{Dom}(R)&=\{1,2,3,4,5,6\}\\\operatorname{Ran}(R)&=\{1,4,9,16,25,36\}\end{aligned}`,
            'Domain = {1, 2, 3, 4, 5, 6}. Range = {1, 4, 9, 16, 25, 36}.'),
          mathTa: formula(String.raw`\begin{aligned}\text{சார்பகம்}&=\{1,2,3,4,5,6\}\\\text{வீச்சகம்}&=\{1,4,9,16,25,36\}\end{aligned}`,
            'சார்பகம் = {1, 2, 3, 4, 5, 6}. வீச்சகம் = {1, 4, 9, 16, 25, 36}.')
        }
      }
    },

    'c10-1-1-2-q3': {
      understand: bilingual(
        'The six allowed values of x supply the first coordinates. The second coordinate is defined by adding 3, so zero is an allowed input with output 3.',
        'அனுமதிக்கப்பட்ட ஆறு x மதிப்புகள் முதல் ஆயத்தொலைகளைத் தருகின்றன. இரண்டாம் ஆயத்தொலை 3-ஐக் கூட்டுவதால் கிடைக்கிறது. எனவே பூச்சியம் ஓர் உள்ளீடு. அதற்குரிய வெளியீடு 3.'
      ),
      plan: bilingual(
        'Form the ordered pairs in increasing input order. Read the first coordinates for the domain and the second coordinates for the range.',
        'ஏறு வரிசையில் உள்ளீடுகளை எடுத்துச் சோடிகளை உருவாக்குக. முதல் ஆயத்தொலைகளைச் சார்பகத்திற்கும் இரண்டாம் ஆயத்தொலைகளை வீச்சகத்திற்கும் எடுத்துக்கொள்ளவும்.'
      ),
      verify: bilingual(
        'Subtract 3 from every value in the range. The result is exactly the six original inputs, so there is one output for each given input and none is missing.',
        'வீச்சகத்திலுள்ள ஒவ்வொரு மதிப்பிலிருந்தும் 3-ஐக் கழிக்கவும். கொடுக்கப்பட்ட ஆறு உள்ளீடுகளும் சரியாகக் கிடைக்கும். எனவே ஒவ்வோர் உள்ளீட்டிற்கும் ஓர் வெளியீடு உள்ளது. எதுவும் விடுபடவில்லை.'
      ),
      stages: [stage([0, 1]), stage([2])],
      historicalMarks: 2,
      working: {
        2: {
          math: formula(String.raw`\begin{aligned}\operatorname{Dom}(R)&=\{0,1,2,3,4,5\}\\\operatorname{Ran}(R)&=\{3,4,5,6,7,8\}\end{aligned}`,
            'Domain = {0, 1, 2, 3, 4, 5}. Range = {3, 4, 5, 6, 7, 8}.'),
          mathTa: formula(String.raw`\begin{aligned}\text{சார்பகம்}&=\{0,1,2,3,4,5\}\\\text{வீச்சகம்}&=\{3,4,5,6,7,8\}\end{aligned}`,
            'சார்பகம் = {0, 1, 2, 3, 4, 5}. வீச்சகம் = {3, 4, 5, 6, 7, 8}.')
        }
      }
    },

    'c10-1-1-2-q4': {
      understand: bilingual(
        'Each relation must be shown three ways. The roster names each pair, an arrow goes from the first entry to the second, and a point uses the first entry as its horizontal coordinate.',
        'ஒவ்வோர் உறவையும் மூன்று முறைகளில் காட்ட வேண்டும். பட்டியலில் ஒவ்வொரு சோடியும் எழுதப்படும். அம்பு முதல் உறுப்பிலிருந்து இரண்டாம் உறுப்பை நோக்கிச் செல்லும். வரைபடப் புள்ளியின் கிடை ஆயத்தொலையாக முதல் உறுப்பு இருக்கும்.'
      ),
      plan: bilingual(
        'For part (i), try the allowed first coordinates and keep only those giving an allowed half. For part (ii), adding 3 must still leave a natural number below 10. Once the pairs are known, make one arrow and one plotted point from each.',
        'பகுதி (i)-இல் அனுமதிக்கப்பட்ட முதல் ஆயத்தொலைகளை எடுத்துப் பாதியாக்கி, அனுமதிக்கப்பட்ட மதிப்பு கிடைப்பவற்றை மட்டும் வைத்துக்கொள்ளவும். பகுதி (ii)-இல் 3-ஐக் கூட்டிய பிறகும் 10-ஐ விடச் சிறிய இயல் எண் கிடைக்க வேண்டும். சோடிகள் தெரிந்த பிறகு ஒவ்வொன்றிற்கும் ஓர் அம்பும் ஒரு வரைபடப் புள்ளியும் அமைக்கவும்.'
      ),
      verify: bilingual(
        'The first arrow diagram and plot each contain two links or points, for (2, 1) and (4, 2). The second contains six, beginning at (1, 4) and ending at (6, 9). At input 7 the output would be 10 and is excluded.',
        'முதல் அம்புக்குறிப் படத்திலும் வரைபடத்திலும் (2, 1), (4, 2) ஆகியவற்றுக்கு இரு அம்புகள் அல்லது புள்ளிகள் உள்ளன. இரண்டாவது படத்தில் (1, 4) முதல் (6, 9) வரை ஆறு உள்ளன. உள்ளீடு 7 எனில் வெளியீடு 10. எனவே அது சேராது.'
      ),
      stages: [stage([0, 1], 2), stage([2, 3], 2)],
      working: {
        0: {
          math: formula(String.raw`y=\dfrac{x}{2},\quad x\in\{2,4\}`, 'y is half of x, with x in {2, 4}')
        }
      }
    },

    'c10-1-1-2-q5': {
      understand: bilingual(
        'The relation runs from salary to employee. Each of the four salaries can be paired with several employees, and each employee appears in exactly one category.',
        'ஊதியத்திலிருந்து பணியாளருக்கு இந்த உறவு செல்கிறது. நான்கு ஊதியங்களில் ஒவ்வொன்றும் பல பணியாளர்களுடன் சோடியாகலாம். ஒவ்வொரு பணியாளரும் ஒரே ஒரு பிரிவில் உள்ளார்.'
      ),
      plan: bilingual(
        'Read the four groups separately. Put the group salary first in every pair and the employee code second. Draw a separate arrow for every pair, beginning at the salary.',
        'நான்கு பிரிவுகளையும் தனித்தனியாகப் படிக்கவும். ஒவ்வொரு சோடியிலும் பிரிவின் ஊதியத்தை முதலிலும் பணியாளர் குறியீட்டை இரண்டாவதாகவும் எழுதுக. ஒவ்வொரு சோடிக்கும் ஊதியத்திலிருந்து ஓர் அம்பு வரைக.'
      ),
      verify: bilingual(
        'The four start nodes must have 5, 4, 3 and 2 outgoing arrows respectively, giving exactly 14 pairs. Each employee label receives one arrow from its own group salary.',
        'நான்கு தொடக்கப் புள்ளிகளிலிருந்து முறையே 5, 4, 3, 2 அம்புகள் செல்ல வேண்டும். எனவே 14 சோடிகள் கிடைக்கும். ஒவ்வொரு பணியாளர் குறியீடும் அதன் பிரிவின் ஊதியத்திலிருந்து ஓர் அம்பைப் பெறுகிறது.'
      ),
      stages: [stage([0, 1], 2), stage([2, 3], 2)],
      working: {
        0: {
          math: formula(String.raw`x\,R\,y\implies(x,y)\in R`, 'x R y implies (x, y) is in R')
        }
      },
      answerMath: {
        en: formula(salaryRelation, salaryPairs),
        ta: formula(salaryRelation, salaryPairs)
      }
    },

    'c10-1-1-3-q1': {
      understand: bilingual(
        'The relation gives each natural-number input its double. The codomain is the stated target set, while the range contains only outputs that are actually reached.',
        'ஒவ்வோர் இயல் எண் உள்ளீட்டிற்கும் அதன் இரு மடங்கை இவ்வுறவு கொடுக்கிறது. கொடுக்கப்பட்ட இலக்குக் கணம் துணைச் சார்பகம். உண்மையில் கிடைக்கும் வெளியீடுகள் மட்டும் வீச்சகத்தில் இடம்பெறுகின்றன.'
      ),
      plan: bilingual(
        'Every positive integer can be an input. Its double is an even positive integer. Conversely, halving any even positive integer gives a permitted input.',
        'ஒவ்வொரு மிகை முழு எண்ணும் உள்ளீடாகலாம். அதன் இரு மடங்கு இரட்டை மிகை முழு எண். மாறாக, எந்த இரட்டை மிகை முழு எண்ணையும் பாதியாக்கினால் அனுமதிக்கப்பட்ட ஓர் உள்ளீடு கிடைக்கும்.'
      ),
      verify: bilingual(
        'The input 1 yields 2. The target value 3 has no natural-number input because half of 3 is not a natural number. This does not affect the function rule, which supplies one output for each permitted input.',
        'உள்ளீடு 1-க்கு 2 கிடைக்கிறது. 3-இன் பாதி இயல் எண் அல்ல என்பதால் இலக்கு மதிப்பு 3-க்கு இயல் எண் உள்ளீடு இல்லை. இருப்பினும் அனுமதிக்கப்பட்ட ஒவ்வோர் உள்ளீட்டிற்கும் ஓர் வெளியீட்டை விதி கொடுப்பதால், இது சார்பு ஆகும்.'
      ),
      stages: [stage([0, 1]), stage([2, 3], 2)]
    },

    'c10-1-1-3-q2': {
      understand: bilingual(
        'Only the four members of X are inputs. To be a function into the natural numbers, each input must be assigned exactly one output in that set.',
        'X-இன் நான்கு உறுப்புகள் மட்டுமே உள்ளீடுகள். இயல் எண்களுக்கான சார்பாக இருக்க வேண்டுமெனில், ஒவ்வோர் உள்ளீட்டிற்கும் அந்தக் கணத்தில் ஒரே ஒரு வெளியீடு கிடைக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Square each permitted input and then add one. The rule gives a single number for each input, so check that each result belongs to the target set.',
        'அனுமதிக்கப்பட்ட ஒவ்வோர் உள்ளீட்டையும் வர்க்கப்படுத்திப் பிறகு ஒன்றைக் கூட்டவும். ஒவ்வோர் உள்ளீட்டிற்கும் விதி ஒரே எண்ணைக் கொடுக்கிறது. ஒவ்வொரு விடையும் இலக்குக் கணத்தில் உள்ளதா எனப் பார்க்கவும்.'
      ),
      verify: bilingual(
        'The output list 10, 17, 37 and 65 contains only positive integers. The ordered pairs use 3, 4, 6 and 8 once each as first coordinates, so the relation covers X with a unique image at every input.',
        '10, 17, 37, 65 என்ற வெளியீடுகள் அனைத்தும் மிகை முழு எண்கள். சோடிகளின் முதல் ஆயத்தொலைகளாக 3, 4, 6, 8 ஆகியவை ஒருமுறை மட்டுமே வருகின்றன. எனவே X-இன் ஒவ்வோர் உறுப்புக்கும் ஒரே நிழல் உரு கிடைக்கிறது.'
      ),
      stages: [stage([0, 1]), stage([2])]
    },

    'c10-1-1-3-q3': {
      understand: bilingual(
        'The input of a function can be an expression such as 2a or x − 1. In each of the four parts, the entire given input replaces both occurrences of the variable in the rule.',
        '2a அல்லது x − 1 போன்ற கோவையும் சார்பின் உள்ளீடாக இருக்கலாம். நான்கு பகுதிகளிலும் விதியின் மாறி தோன்றும் இரு இடங்களிலும் கொடுத்துள்ள முழு உள்ளீட்டைப் பிரதியிட வேண்டும்.'
      ),
      plan: bilingual(
        'Enclose each input in brackets before squaring or multiplying by −5. For the expression x − 1, distribute the −5 and retain the middle term when expanding the square.',
        'ஒவ்வோர் உள்ளீட்டையும் அடைப்புக்குறிக்குள் எழுதிய பின் வர்க்கப்படுத்தவும் அல்லது −5-ஆல் பெருக்கவும். x − 1-க்கு −5-ஐப் பகிர்ந்து பெருக்குக. வர்க்கத்தை விரிக்கும்போது நடு உறுப்பையும் எழுதுக.'
      ),
      verify: bilingual(
        'The original quadratic factors as the product of x − 2 and x − 3. This gives zero at 2 and twelve at −1. Substituting x − 1 into the factors gives the product of x − 3 and x − 4, which expands to the same fourth answer.',
        'முதற் கோவை x − 2, x − 3 ஆகியவற்றின் பெருக்கலாகக் காரணிப்படும். இதிலிருந்து உள்ளீடு 2-க்கு பூச்சியமும் −1-க்குப் பன்னிரண்டும் கிடைக்கின்றன. காரணிகளில் x − 1-ஐப் பிரதியிட்டால் x − 3, x − 4 ஆகியவற்றின் பெருக்கல் கிடைக்கும். இதை விரித்தால் நான்காம் விடையே கிடைக்கும்.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3]), stage([4])]
    },

    'c10-1-1-3-q4': {
      understand: bilingual(
        'The graph gives the value of f as the vertical coordinate at a chosen horizontal coordinate. For the reverse question, start from the vertical coordinate 1 and find where the graph reaches it.',
        'தேர்ந்தெடுத்த கிடை ஆயத்தொலைக்கு வரைபடத்திலுள்ள குத்து ஆயத்தொலை f-இன் மதிப்பாகும். மதிப்பு 1 ஆகும் உள்ளீட்டைக் காண, குத்து ஆயத்தொலை 1-இலிருந்து தொடங்கி வரைபடம் அடையும் இடத்தைக் காண்க.'
      ),
      plan: bilingual(
        'Read the vertices first. Use straight-line interpolation for x = 2, x = 6 and the point at height 1. The domain and range include every coordinate covered by the connected segments, including the endpoints.',
        'முதலில் கோட்டுத் துண்டுகள் சந்திக்கும் புள்ளிகளைப் படிக்கவும். x = 2, x = 6 மற்றும் உயரம் 1 ஆகியவற்றுக்கு நேர்க்கோட்டுத் துண்டுகளில் இடைப்பட்ட மதிப்புகளைக் காண்க. இணைந்த துண்டுகளில் இடம்பெறும் முனைப்புள்ளிகள் உட்பட எல்லா ஆயத்தொலைகளும் சார்பகத்திலும் வீச்சகத்திலும் சேரும்.'
      ),
      verify: bilingual(
        'The slope from (0, 9) to (4, 3) is negative three halves, so two steps right lowers the height by 3. The rising segment has slope 1. The final segment has slope −2 and reaches height 1 only halfway between x = 9 and x = 10.',
        '(0, 9)-இலிருந்து (4, 3) வரையிலான சாய்வு எதிர்மறை மூன்று அரைகள். எனவே வலப்புறம் இரண்டு அலகுகள் சென்றால் உயரம் 3 அலகுகள் குறையும். ஏறுமுகத் துண்டின் சாய்வு 1. இறுதித் துண்டின் சாய்வு −2. x = 9, x = 10 ஆகியவற்றுக்கு நடுவில் மட்டுமே அது உயரம் 1-ஐ அடையும்.'
      ),
      stages: [stage([0, 1], 2), stage([2]), stage([3]), stage([4])]
    },

    'c10-1-1-3-q5': {
      understand: bilingual(
        'The numerator compares the outputs at inputs that differ by x. The assumption x ≠ 0 ensures the quotient is defined.',
        'x அளவு வேறுபடும் இரு உள்ளீடுகளுக்கான வெளியீடுகளைத் தொகுதி ஒப்பிடுகிறது. x ≠ 0 என்னும் நிபந்தனையால் வகுத்தல் வரையறுக்கப்படுகிறது.'
      ),
      plan: bilingual(
        'Find both outputs before subtracting. Their common constant term cancels. Then divide the remaining term by the nonzero x.',
        'கழிப்பதற்கு முன் இரு வெளியீடுகளையும் காண்க. அவற்றின் பொதுவான மாறிலி உறுப்பு நீங்கும். பின்னர் எஞ்சிய உறுப்பைப் பூச்சியமற்ற x-ஆல் வகுக்கவும்.'
      ),
      verify: bilingual(
        'A step of x in the input changes this linear function by twice x. For x = −1 the output difference is −2, and dividing by −1 again gives 2.',
        'உள்ளீட்டில் x அளவு மாற்றம் ஏற்பட்டால் இந்நேரிய சார்பின் வெளியீட்டில் x-இன் இருமடங்கு மாற்றம் ஏற்படும். x = −1 எனில் வெளியீட்டு வித்தியாசம் −2. அதை −1-ஆல் வகுத்தால் மீண்டும் 2 கிடைக்கும்.'
      ),
      stages: [stage([0, 1]), stage([2])]
    },

    'c10-1-1-3-q6': {
      understand: bilingual(
        'Part (i) averages two outputs. In the other parts, the requested input must make the output equal to zero, to the input itself or to the output at 1 − x.',
        'பகுதி (i)-இல் இரு வெளியீடுகளின் சராசரி தேவை. மற்ற பகுதிகளில் வெளியீடு முறையே பூச்சியம், அதே உள்ளீடு அல்லது 1 − x-க்கான வெளியீடு ஆகியவற்றுக்குச் சமமாக அமைய வேண்டும்.'
      ),
      plan: bilingual(
        'For the average, evaluate both inputs before dividing the sum by two. Then set up a separate linear equation for each of the three output conditions.',
        'சராசரிக்கு இரு உள்ளீடுகளின் மதிப்புகளையும் கண்ட பிறகு கூட்டுத்தொகையை இரண்டால் வகுக்கவும். பிறகு வெளியீட்டுக்கான மூன்று நிபந்தனைகளுக்கும் தனித்தனி நேரிய சமன்பாட்டை அமைக்கவும்.'
      ),
      verify: bilingual(
        'The average −2 is midway between −3 and −1. The input three halves gives zero, 3 gives itself, and one half equals its reflected input 1 − x, so those two outputs agree.',
        '−3, −1 ஆகியவற்றின் நடுவில் சராசரி −2 உள்ளது. மூன்று அரைகள் உள்ளீடாகும்போது பூச்சியம் கிடைக்கும். 3 உள்ளீடாகும்போது அதே மதிப்பு கிடைக்கும். ஒரு அரைக்கு 1 − x-உம் அதே உள்ளீடு என்பதால் அவற்றின் வெளியீடுகள் சமம்.'
      ),
      stages: [stage([0]), stage([1]), stage([2]), stage([3])]
    },

    'c10-1-1-3-q7': {
      understand: bilingual(
        'The square sheet is 24 cm on each side. Each removed corner square has side x centimetres, which becomes the height after folding. The base is the central square.',
        'சதுரத் தாளின் ஒவ்வொரு பக்கமும் 24 செ.மீ. வெட்டியெடுக்கும் மூலைச் சதுரத்தின் பக்கம் x செ.மீ. மடித்த பிறகு அதுவே உயரம். நடுவிலுள்ள சதுரம் அடிப்பகுதியாகும்.'
      ),
      plan: bilingual(
        'Deduct one corner width at each end of a sheet edge. Square the remaining width to get the base area and multiply by the height. Both factors must describe positive dimensions.',
        'தாளின் ஒரு பக்கத்தின் இரு முனைகளிலும் தலா ஒரு மூலைச் சதுர அகலத்தைக் கழிக்கவும். எஞ்சிய அகலத்தை வர்க்கப்படுத்தி அடிப்பரப்பைக் காண்க. பிறகு உயரத்தால் பெருக்குக. பெட்டியின் ஒவ்வோர் அளவும் நேர்மமாக இருக்க வேண்டும்.'
      ),
      verify: bilingual(
        'A 2 cm cut leaves a 20 cm by 20 cm base, so the volume is 800 cubic centimetres. The factored and expanded formulas both give that result. At either endpoint x = 0 or x = 12, a dimension is zero and the box cannot form.',
        '2 செ.மீ வெட்டினால் அடிப்பகுதி 20 செ.மீ × 20 செ.மீ ஆகும். எனவே கன அளவு 800 கன செ.மீ. காரணியாகவும் விரிக்கப்பட்டும் உள்ள இரு வடிவங்களும் அதே விடையைக் கொடுக்கும். x = 0 அல்லது x = 12 எனில் ஓர் அளவு பூச்சியமாகி பெட்டி உருவாகாது.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3])]
    },

    'c10-1-1-3-q8': {
      understand: bilingual(
        'Squaring the input first and squaring the output after applying f are different operations. The question asks when these two results happen to agree.',
        'முதலில் உள்ளீட்டை வர்க்கப்படுத்துவதும், f-ஐச் செயல்படுத்திய பிறகு வெளியீட்டை வர்க்கப்படுத்துவதும் வேறுபட்ட செயல்கள். எந்த உள்ளீட்டில் இரு முடிவுகளும் சமம் என்பதை இவ்வினா கேட்கிறது.'
      ),
      plan: bilingual(
        'Compute both expressions separately and bring all terms to one side. The resulting quadratic is a constant times a perfect square, so solve by making its base zero.',
        'இரு கோவைகளையும் தனித்தனியாகக் கண்டு எல்லா உறுப்புகளையும் ஒரே பக்கத்திற்குக் கொண்டு வருக. கிடைக்கும் இருபடிக் கோவை ஒரு முழு வர்க்கத்தின் மாறிலி மடங்கு. எனவே வர்க்கத்தின் அடியைப் பூச்சியமாக்கித் தீர்க்கவும்.'
      ),
      verify: bilingual(
        'At x = 1 the squared input is 1 and f(1) = 1, so both operations give 1. The factorized equation has only this solution because a real square is zero only when its base is zero.',
        'x = 1 எனில் வர்க்கப்படுத்திய உள்ளீடு 1. மேலும் f(1) = 1 என்பதால் இரு செயல்களும் 1-ஐத் தருகின்றன. ஒரு மெய்யெண் வர்க்கம் அதன் அடி பூச்சியமாகும்போது மட்டுமே பூச்சியம். எனவே காரணிப்படுத்திய சமன்பாட்டுக்கு இவ்விடை மட்டுமே உள்ளது.'
      ),
      stages: [stage([0, 1]), stage([2, 3], 2)]
    },

    'c10-1-1-3-q9': {
      understand: bilingual(
        'The plane travels 500 km in each hour at constant speed. The input t measures elapsed time in hours and the output d measures distance in kilometres.',
        'மாறாத வேகத்தில் விமானம் ஒவ்வொரு மணிக்கும் 500 கி.மீ செல்கிறது. உள்ளீடு t கழிந்த நேரத்தை மணியிலும் வெளியீடு d தொலைவைக் கிலோமீட்டரிலும் அளக்கிறது.'
      ),
      plan: bilingual(
        'Multiply the constant hourly distance by the number of hours. The time may be a fraction of an hour, and it cannot be negative.',
        'ஒரு மணிக்கான மாறாத தொலைவை மணிகளின் எண்ணிக்கையால் பெருக்குக. நேரம் ஒரு மணியின் பின்னமாகவும் இருக்கலாம். அது எதிர்மறையாக இருக்க முடியாது.'
      ),
      verify: bilingual(
        'At zero hours the distance is zero. In half an hour the model gives 250 km, exactly half the distance travelled in one hour.',
        'நேரம் பூச்சிய மணி எனில் தொலைவும் பூச்சியம். அரை மணியில் 250 கி.மீ கிடைக்கிறது. இது ஒரு மணியில் செல்லும் தொலைவின் சரியான பாதி.'
      ),
      stages: [stage([0]), stage([1, 2])]
    },

    'c10-1-1-3-q10': {
      understand: bilingual(
        'Each table row pairs a forearm length in centimetres with a height in inches. A linear model has a slope in inches per centimetre and an intercept in inches.',
        'அட்டவணையின் ஒவ்வொரு வரிசையும் முன்னங்கை நீளத்தைச் சென்டிமீட்டரிலும் அதற்குரிய உயரத்தை அங்குலத்திலும் இணைக்கிறது. நேரிய மாதிரியில் சாய்வு ஒரு சென்டிமீட்டருக்கான அங்குலத்திலும் வெட்டுத்துண்டு அங்குலத்திலும் அளக்கப்படும்.'
      ),
      plan: bilingual(
        'Check that every listed input has one height. Obtain the slope from two rows and substitute one row to find the intercept. Use the rule forward for 40 cm and solve it backward for the given height 53.3 inches.',
        'ஒவ்வொரு பட்டியலிடப்பட்ட உள்ளீட்டிற்கும் ஓர் உயரம் உள்ளதா எனக் காண்க. இரு வரிசைகளிலிருந்து சாய்வைக் கண்டு, ஒரு வரிசையைப் பிரதியிட்டு வெட்டுத்துண்டைக் காண்க. 40 செ.மீ-க்கு விதியை நேரடியாகப் பயன்படுத்துக. 53.3 அங்குல உயரத்துக்கு அதே சமன்பாட்டை நீளத்திற்காகத் தீர்க்கவும்.'
      ),
      verify: bilingual(
        'Lengths 50 cm and 55 cm predict 69.5 and 74 inches, matching both rows unused for fitting. At length 32 cm the predicted height is 28.8 plus 24.5, which is the required 53.3 inches.',
        '50 செ.மீ, 55 செ.மீ நீளங்களுக்கு 69.5, 74 அங்குலம் கிடைக்கின்றன. விதியைக் காணப் பயன்படுத்தாத இரு வரிசைகளும் பொருந்துகின்றன. நீளம் 32 செ.மீ எனில் 28.8 உடன் 24.5-ஐக் கூட்டி தேவையான உயரம் 53.3 அங்குலம் கிடைக்கிறது.'
      ),
      stages: [stage([0]), stage([1, 2, 3], 2), stage([4]), stage([5])]
    },

    'c10-1-1-4-q1': {
      understand: bilingual(
        'A graph describes a function of x when each displayed x-coordinate has a unique height. Curving or changing direction vertically does not by itself decide whether the graph is a function.',
        'காட்டப்பட்ட ஒவ்வொரு x ஆயத்தொலைக்கும் ஒரே உயரம் இருந்தால் அந்த வரைபடம் x-இன் சார்பைக் குறிக்கும். வளைவதோ குத்துத் திசையில் போக்கு மாறுவதோ மட்டும் அது சார்பா என்பதைத் தீர்மானிக்காது.'
      ),
      plan: bilingual(
        'Imagine sliding a vertical line across each panel. For a negative case, one vertical line with two distinct hits is enough. For a positive case, explain why every possible slice gives at most one height.',
        'ஒவ்வொரு படத்தின் குறுக்கிலும் ஒரு குத்துக்கோட்டை நகர்த்துவதாகக் கருதுக. சார்பு அல்ல எனக் காட்ட, இரு வேறுபட்ட வெட்டுப்புள்ளிகளைக் கொண்ட ஒரு குத்துக்கோடு போதும். சார்பு எனக் காட்ட, ஒவ்வொரு குத்துக்கோட்டுக்கும் அதிகபட்சம் ஒரே உயரமே கிடைப்பதை விளக்குக.'
      ),
      verify: bilingual(
        'In (i), a vertical slice through the open side can meet the upper and lower branches. In (iii), some x-values also recur at distinct heights. In (ii), the curve progresses left to right without turning back horizontally, and (iv) is a nonvertical line.',
        '(i)-இல் திறந்த பக்கத்தின் வழியே செல்லும் குத்துக்கோடு மேல், கீழ்க் கிளைகளை வெட்டலாம். (iii)-இலும் சில x மதிப்புகள் வெவ்வேறு உயரங்களில் மீண்டும் வருகின்றன. (ii)-இல் வளைவரை இடமிருந்து வலமாகக் கிடைத் திசையில் திரும்பாமல் செல்கிறது. (iv) குத்துக்கோடு அல்லாத நேர்க்கோடு.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3]), stage([4])]
    },

    'c10-1-1-4-q2': {
      understand: bilingual(
        'A lists five permitted inputs and B lists the possible target values. The four representations must all describe the same pairs. A target such as 9 can remain unused.',
        'A ஐந்து அனுமதிக்கப்பட்ட உள்ளீடுகளையும் B இலக்காக அமையக்கூடிய மதிப்புகளையும் பட்டியலிடுகின்றன. நான்கு குறிப்பு முறைகளும் அதே சோடிகளைக் காட்ட வேண்டும். 9 போன்ற இலக்கு மதிப்பு பயன்படுத்தப்படாமலும் இருக்கலாம்.'
      ),
      plan: bilingual(
        'Halve each allowed input and subtract 1. Use the results as ordered pairs, table entries, arrow targets and plotted heights. Plot only the listed inputs.',
        'அனுமதிக்கப்பட்ட ஒவ்வோர் உள்ளீட்டையும் பாதியாக்கி 1-ஐக் கழிக்கவும். கிடைத்தவற்றை வரிசைச் சோடிகளாகவும் அட்டவணை உறுப்புகளாகவும் அம்புகளின் இலக்குகளாகவும் வரைபட உயரங்களாகவும் பயன்படுத்தவும். பட்டியலிட்ட உள்ளீடுகளை மட்டும் குறிக்கவும்.'
      ),
      verify: bilingual(
        'For input 12, half is 6 and subtracting 1 gives 5. The pair, last table column, arrow and graph point must all show 12 with 5. No allowed input gives 9 because the rule would require input 20.',
        'உள்ளீடு 12-இன் பாதி 6. அதிலிருந்து 1-ஐக் கழித்தால் 5. சோடி, அட்டவணையின் கடைசி நிரல், அம்பு, வரைபடப் புள்ளி ஆகிய அனைத்திலும் 12 உடன் 5 வர வேண்டும். விதிப்படி 9 கிடைக்க உள்ளீடு 20 தேவை. அது கொடுக்கப்பட்ட கணத்தில் இல்லை.'
      ),
      stages: [stage([0]), stage([1], 2), stage([2]), stage([3])],
      historicalMarks: 5
    },

    'c10-1-1-4-q3': {
      understand: bilingual(
        'Each given pair contains an input followed by an output. Three different inputs share output 2, which is permitted because each input still has only one output.',
        'கொடுக்கப்பட்ட ஒவ்வொரு சோடியிலும் முதலில் உள்ளீடும் பிறகு வெளியீடும் உள்ளது. மூன்று வெவ்வேறு உள்ளீடுகளுக்கு வெளியீடு 2. ஒவ்வோர் உள்ளீட்டிற்கும் ஒரே வெளியீடுதான் இருப்பதால் இது அனுமதிக்கப்படுகிறது.'
      ),
      plan: bilingual(
        'Make one arrow and one table column from each pair. Copy the same pair to the graph, with the input across and the output up. The domain has only five values, so keep the points separate.',
        'ஒவ்வொரு சோடியிலிருந்தும் ஓர் அம்பையும் அட்டவணையின் ஒரு நிரலையும் உருவாக்குக. உள்ளீட்டைக் கிடை ஆயத்தொலையாகவும் வெளியீட்டைக் குத்து ஆயத்தொலையாகவும் கொண்டு அதே சோடியை வரைபடத்தில் குறிக்கவும். சார்பகத்தில் ஐந்து மதிப்புகள் மட்டுமே உள்ளதால் புள்ளிகளைத் தனித்தனியாக வைக்கவும்.'
      ),
      verify: bilingual(
        'The arrows from 1, 2 and 3 all end at 2. The first three table columns therefore repeat 2 in the output row, and the first three graph points have the same height.',
        '1, 2, 3 ஆகியவற்றிலிருந்து செல்லும் அம்புகள் அனைத்தும் 2-இல் முடிகின்றன. எனவே அட்டவணையின் முதல் மூன்று நிரல்களில் வெளியீட்டு நிரையில் 2 மீண்டும் வருகிறது. வரைபடத்தின் முதல் மூன்று புள்ளிகளும் ஒரே உயரத்தில் உள்ளன.'
      ),
      stages: [stage([0]), stage([1]), stage([2])]
    },

    'c10-1-1-4-q4': {
      understand: bilingual(
        'One-to-one concerns whether two inputs can share an output. Onto concerns whether every element of the codomain is reached. We have to check both properties separately.',
        'இரு உள்ளீடுகளுக்கு ஒரே வெளியீடு கிடைக்குமா என்பது ஒன்றுக்கொன்றான பண்பைக் குறிக்கிறது. துணைச் சார்பகத்தின் ஒவ்வோர் உறுப்பும் அடையப்படுகிறதா என்பது மேல் சார்பின் பண்பு. இரண்டையும் தனித்தனியாகச் சோதிக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Assume two outputs are equal and simplify to compare the inputs. To test onto, look for a target natural number that cannot have a natural-number preimage.',
        'இரு வெளியீடுகள் சமம் எனக் கொண்டு சுருக்கி உள்ளீடுகளை ஒப்பிடுக. மேல் சார்பா எனச் சோதிக்க, இயல் எண் உள்ளீட்டைக் கொண்டிருக்க முடியாத ஓர் இயல் எண் இலக்கைத் தேடுக.'
      ),
      verify: bilingual(
        'Consecutive inputs produce consecutive odd outputs, two apart, so no outputs repeat. In particular, output 2 would require input three halves, which is outside the natural numbers.',
        'அடுத்தடுத்த உள்ளீடுகள் இரு அலகுகள் வேறுபடும் அடுத்தடுத்த ஒற்றை எண்களைக் கொடுக்கும். எனவே வெளியீடுகள் மீண்டும் வராது. குறிப்பாக வெளியீடு 2 கிடைக்க உள்ளீடு மூன்று அரைகள் ஆக வேண்டும். அது இயல் எண் அல்ல.'
      ),
      stages: [stage([0, 1]), stage([2])]
    },

    'c10-1-1-4-q5': {
      understand: bilingual(
        'We need to show that equal outputs force equal natural-number inputs. The two input symbols m and n may represent any pair of natural numbers.',
        'சம வெளியீடுகள் சமமான இயல் எண் உள்ளீடுகளையே தரும் எனக் காட்ட வேண்டும். உள்ளீடுகளான m, n ஆகியவை எந்த இரு இயல் எண்களாகவும் இருக்கலாம்.'
      ),
      plan: bilingual(
        'Equate the two outputs and move the terms to one side. Factor the difference of the squares and the difference of the linear terms using their common factor m − n.',
        'இரு வெளியீடுகளையும் சமப்படுத்தி உறுப்புகளை ஒரே பக்கத்திற்குக் கொண்டு வருக. வர்க்கங்களின் வித்தியாசத்தையும் நேரிய உறுப்புகளின் வித்தியாசத்தையும் அவற்றின் பொதுக் காரணி m − n கொண்டு காரணிப்படுத்துக.'
      ),
      verify: bilingual(
        'The second factor m + n + 1 is strictly positive for natural inputs. As another check, increasing m by one increases the output by 2m + 2, which is positive.',
        'இயல் எண் உள்ளீடுகளுக்கு இரண்டாம் காரணி m + n + 1 கண்டிப்பாக நேர்மம். மற்றொரு சரிபார்ப்பாக, m-ஐ ஒன்றால் அதிகரித்தால் வெளிப்பாடு 2m + 2 அளவு அதிகரிக்கிறது. இதுவும் நேர்மம்.'
      ),
      stages: [stage([0, 1]), stage([2])]
    },

    'c10-1-1-4-q6': {
      understand: bilingual(
        'There are only four permitted inputs, but the codomain contains all natural numbers. The range consists of the four cube values actually attained.',
        'நான்கு உள்ளீடுகள் மட்டுமே அனுமதிக்கப்பட்டுள்ளன. ஆனால் துணைச் சார்பகத்தில் அனைத்து இயல் எண்களும் உள்ளன. உண்மையில் கிடைக்கும் நான்கு கன மதிப்புகளே வீச்சகம்.'
      ),
      plan: bilingual(
        'Cube the four inputs individually. Compare the resulting values with each other to test one-to-one, and compare the whole range with the codomain to test onto.',
        'நான்கு உள்ளீடுகளையும் தனித்தனியாகக் கனப்படுத்துக. ஒன்றுக்கொன்றான சார்பா என அறிய வெளியீடுகளைத் தமக்குள் ஒப்பிடுக. மேல் சார்பா என அறிய வீச்சகம் முழுவதையும் துணைச் சார்பகத்துடன் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'The cubes increase strictly across the four inputs. Their range misses the natural number 2, so the function is one-to-one and into.',
        'நான்கு உள்ளீடுகளுக்கும் அடுத்தடுத்து கன மதிப்புகள் கண்டிப்பாக அதிகரிக்கின்றன. வீச்சகத்தில் இயல் எண் 2 இல்லை. எனவே இது ஒன்றுக்கொன்றான உட்சார்பு.'
      ),
      stages: [stage([0, 1]), stage([2])]
    },

    'c10-1-1-4-q7': {
      understand: bilingual(
        'A bijection has exactly one preimage for every target value. In both parts the target is the full set of real numbers.',
        'இருபுறச் சார்பில் ஒவ்வொரு இலக்கு மதிப்பிற்கும் ஒரே ஒரு முன் உரு இருக்கும். இரு பகுதிகளிலும் இலக்குக் கணம் அனைத்து மெய்யெண்களின் கணம்.'
      ),
      plan: bilingual(
        'For the linear rule, solve the output equation for its unique real input. For the quadratic rule, check whether opposite inputs produce equal values and whether outputs above its maximum are possible.',
        'நேரிய விதிக்கு, வெளியீட்டுச் சமன்பாட்டிலிருந்து ஒரே மெய்யெண் உள்ளீட்டைக் காண்க. இருபடி விதிக்கு, எதிர்க் குறியுடைய உள்ளீடுகள் சம வெளியீடுகளைக் கொடுக்கின்றனவா என்றும், மிகை மதிப்பை விடப் பெரிய வெளியீடுகள் கிடைக்குமா என்றும் பார்க்கவும்.'
      ),
      verify: bilingual(
        'For any real y, inserting the input (y − 1) divided by 2 recovers y for the first rule. The second rule sends both −1 and 1 to −1, and no input gives 4.',
        'எந்த மெய்யெண் y-க்கும், y − 1-ஐ இரண்டால் வகுத்து உள்ளீடாகப் பிரதியிட்டால் முதல் விதி y-ஐத் தரும். இரண்டாம் விதி −1, 1 ஆகிய இரண்டுக்கும் −1-ஐத் தருகிறது. எந்த உள்ளீடும் 4-ஐக் கொடுக்காது.'
      ),
      stages: [stage([0, 1], 2), stage([2, 3], 2)]
    },

    'c10-1-1-4-q8': {
      understand: bilingual(
        'Exactly two inputs must reach the two target values 0 and 2. There are two possible orders because the question does not specify which input has image zero.',
        'இரு உள்ளீடுகள் மட்டும் 0, 2 என்ற இரு இலக்கு மதிப்புகளையும் அடைய வேண்டும். எந்த உள்ளீட்டிற்கு நிழல் உரு பூச்சியம் எனக் குறிப்பிடாததால் இரு வரிசைகள் சாத்தியம்.'
      ),
      plan: bilingual(
        'The outputs at −1 and 1 are b − a and b + a. Their sum gives twice b regardless of their order. Check each order to recover a.',
        '−1, 1 ஆகிய உள்ளீடுகளுக்கான வெளியீடுகள் b − a, b + a. அவற்றின் வரிசை எதுவாயினும் கூட்டுத்தொகை b-இன் இருமடங்காகும். a-ஐக் காண இரு வரிசைகளையும் சோதிக்கவும்.'
      ),
      verify: bilingual(
        'With b = 1 and a = 1 the outputs are 0 then 2. With b = 1 and a = −1 the outputs are 2 then 0. Both choices reach all of B.',
        'b = 1, a = 1 எனில் வெளியீடுகள் வரிசையாக 0, 2. b = 1, a = −1 எனில் வரிசையாக 2, 0. இரு தேர்வுகளிலும் B-இன் அனைத்து உறுப்புகளும் அடையப்படுகின்றன.'
      ),
      stages: [stage([0, 1]), stage([2], 2)]
    },

    'c10-1-1-4-q9': {
      understand: bilingual(
        'This piecewise rule gives one formula per interval. A strict inequality excludes the boundary value. The middle branch includes both −1 and 1.',
        'இந்தப் பகுதிவாரி விதி ஒவ்வோர் இடைவெளிக்கும் ஓர் கோவையைக் கொடுக்கிறது. கண்டிப்பான சமனின்மை எல்லை மதிப்பைச் சேர்ப்பதில்லை. நடுப் பகுதியில் −1, 1 இரண்டும் சேரும்.'
      ),
      plan: bilingual(
        'Locate each input in an interval before substituting. For the sum, use the right branch at 2 and the left branch at −2, then add the two outputs.',
        'பிரதியிடுவதற்கு முன் ஒவ்வோர் உள்ளீடும் எந்த இடைவெளியில் உள்ளது எனக் காண்க. கூட்டுத்தொகைக்கு 2-இல் வலப்பகுதியையும் −2-இல் இடப்பகுதியையும் பயன்படுத்திப் பிறகு இரு வெளியீடுகளையும் கூட்டுக.'
      ),
      verify: bilingual(
        'The middle branch is the constant 2, so it gives 2 at zero. The last sum combines 4 and −3, giving 1. None of the requested inputs equals an excluded endpoint.',
        'நடுப் பகுதி மாறிலி 2 என்பதால் பூச்சியத்தில் 2 கிடைக்கும். கடைசிக் கூட்டுத்தொகையில் 4, −3 ஆகியவற்றைக் கூட்டினால் 1 கிடைக்கும். கேட்கப்பட்ட உள்ளீடுகளில் எதுவும் சேர்க்கப்படாத எல்லை மதிப்பு அல்ல.'
      ),
      stages: [stage([0]), stage([1]), stage([2]), stage([3])]
    },

    'c10-1-1-4-q10': {
      understand: bilingual(
        'The three expressions apply on different parts of the domain. The boundary 2 belongs to the squared expression, and 6 belongs to the last linear expression.',
        'சார்பகத்தின் வெவ்வேறு பகுதிகளில் மூன்று கோவைகள் பொருந்துகின்றன. எல்லை மதிப்பு 2 வர்க்கக் கோவைக்குரியது. 6 கடைசி நேரிய கோவைக்குரியது.'
      ),
      plan: bilingual(
        'Group the requested inputs by their intervals and compute each value once. Use the resulting list for the four expressions. Check that the denominator in the last expression is nonzero.',
        'கேட்கப்பட்ட உள்ளீடுகளை அவற்றின் இடைவெளிகளுக்கு ஏற்ப பிரித்து ஒவ்வொரு மதிப்பையும் ஒருமுறை கணக்கிடுக. கிடைத்த பட்டியலை நான்கு கோவைகளுக்கும் பயன்படுத்துக. கடைசிக் கோவையின் பகுதி பூச்சியமற்றதா எனச் சரிபார்க்கவும்.'
      ),
      verify: bilingual(
        'The last denominator is 79 − 11 = 68, so the quotient is defined. Multiplying the final fraction −9 over 17 by 68 gives −36, which is the numerator computed from the selected branches.',
        'கடைசிப் பகுதி 79 − 11 = 68. எனவே வகுத்தல் வரையறுக்கப்பட்டுள்ளது. கடைசிப் பின்னம் −9 வகு 17-ஐ 68-ஆல் பெருக்கினால் −36 கிடைக்கும். தேர்ந்தெடுத்த பகுதிகளிலிருந்து காணப்பட்ட தொகுதி இதுவே.'
      ),
      stages: [stage([0, 1, 2], 2), stage([3], 2), stage([4])],
      historicalMarks: 5
    },

    'c10-1-1-4-q11': {
      understand: bilingual(
        'The physical input is elapsed time, so it is nonnegative. The constant g is the positive magnitude of gravitational acceleration, and a is strictly positive.',
        'இயற்பியல் உள்ளீடு கழிந்த நேரம் என்பதால் எதிர்மறையற்றது. g என்பது புவியீர்ப்பு முடுக்கத்தின் நேர்ம அளவு. a கண்டிப்பாக நேர்மமானது.'
      ),
      plan: bilingual(
        'Compare the distance values at two different times with the later time larger. Factor their difference using the difference of squares, then check the sign of each factor.',
        'பிந்தைய நேரம் பெரியதாக இருக்கும் இரு வெவ்வேறு நேரங்களில் தொலைவு மதிப்புகளை ஒப்பிடுக. வர்க்கங்களின் வித்தியாசத்தைப் பயன்படுத்தி அந்த வித்தியாசத்தைக் காரணிப்படுத்தி ஒவ்வொரு காரணியின் குறியையும் சோதிக்கவும்.'
      ),
      verify: bilingual(
        'A strictly positive difference means the later time always gives a greater distance. The constant b cancels in the comparison. The nonnegative-time restriction matters because the same quadratic over all real times would have two sides about its vertex.',
        'வித்தியாசம் கண்டிப்பாக நேர்மம் என்பதால் பிந்தைய நேரம் எப்போதும் அதிகத் தொலைவைக் கொடுக்கும். ஒப்பீட்டில் மாறிலி b நீங்குகிறது. அனைத்து மெய்யெண் நேரங்களையும் கொண்டால் அதே இருபடிக் கோவையின் உச்சித் திருப்புப் புள்ளிக்கு இருபுறமும் மதிப்புகள் இருக்கும். எனவே எதிர்மறையற்ற நேர நிபந்தனை முக்கியமானது.'
      ),
      stages: [stage([0, 1]), stage([2])]
    },

    'c10-1-1-4-q12': {
      understand: bilingual(
        'The rule converts a Celsius input to a Fahrenheit output. Some parts ask for direct substitution, one asks us to reverse the conversion and the last asks for equal numerical readings.',
        'விதி செல்சியஸ் உள்ளீட்டைப் பாரன்ஹீட் வெளியீடாக மாற்றுகிறது. சில பகுதிகளில் நேரடியாகப் பிரதியிட வேண்டும். ஒன்றில் மாற்றத்தைத் திருப்ப வேண்டும். கடைசியில் இரு அளவீடுகளின் எண் மதிப்புகள் சமமாக இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Multiply by nine fifths before adding 32 for direct conversion. For a known Fahrenheit value, subtract 32 before dividing by nine fifths. For equal readings substitute C for F and solve the equation.',
        'நேரடி மாற்றத்தில் 32-ஐக் கூட்டுமுன் ஐந்தில் ஒன்பதால் பெருக்குக. பாரன்ஹீட் மதிப்பு தெரிந்தால் ஐந்தில் ஒன்பதால் வகுக்குமுன் 32-ஐக் கழிக்கவும். சம அளவீடுகளுக்கு F-க்குப் பதிலாக C-ஐப் பிரதியிட்டுச் சமன்பாட்டைத் தீர்க்கவும்.'
      ),
      verify: bilingual(
        'At 100 Celsius, nine fifths of 100 is 180, and adding 32 gives 212 Fahrenheit. At −40 Celsius the scaled value is −72 and adding 32 gives −40 Fahrenheit, confirming the fixed point.',
        '100 செல்சியஸுக்கு ஐந்தில் ஒன்பது மடங்கு 180. அதனுடன் 32-ஐக் கூட்டினால் 212 பாரன்ஹீட் கிடைக்கும். −40 செல்சியஸுக்கு பெருக்கிய மதிப்பு −72. 32-ஐக் கூட்டினால் −40 பாரன்ஹீட் கிடைக்கிறது. எனவே இரு அளவீடுகளின் எண் மதிப்பும் சமம்.'
      ),
      stages: [stage([0, 1], 2), stage([2]), stage([3])]
    },

    'c10-1-1-5-q1': {
      understand: bilingual(
        'In f ∘ g, g acts first. In g ∘ f, f acts first. Two functions are equal only when both their domains and their outputs on that domain agree.',
        'f ∘ g-இல் முதலில் g செயல்படும். g ∘ f-இல் முதலில் f செயல்படும். இரு சார்புகளின் சார்பகங்களும் அந்தச் சார்பகத்தில் உள்ள வெளியீடுகளும் பொருந்தும்போது மட்டுமே சார்புகள் சமம்.'
      ),
      plan: bilingual(
        'Replace the outer function’s input with the entire inner expression in each order. In part (ii), also reject inputs that make a denominator zero. Compare the simplified results part by part.',
        'ஒவ்வொரு வரிசையிலும் வெளிப்புறச் சார்பின் உள்ளீட்டுக்கு முழு உட்புறக் கோவையையும் பிரதியிடுக. பகுதி (ii)-இல் பகுதியைப் பூச்சியமாக்கும் உள்ளீடுகளைத் தவிர்க்கவும். எளிய வடிவங்களை ஒவ்வொரு பகுதியாக ஒப்பிடுக.'
      ),
      verify: bilingual(
        'At x = 0 the outputs differ in parts (i), (iii) and (v). In (ii), zero is allowed in f ∘ g but not in g ∘ f, so the functions already differ by domain. In (iv) both orders shift every real input by −1.',
        'x = 0 எனில் (i), (iii), (v) பகுதிகளில் வெளியீடுகள் வேறுபடுகின்றன. (ii)-இல் f ∘ g சார்பகம் பூச்சியத்தை அனுமதிக்கிறது. g ∘ f அனுமதிப்பதில்லை. எனவே சார்பகங்களே வேறுபடுகின்றன. (iv)-இல் இரு வரிசைகளும் ஒவ்வொரு மெய்யெண் உள்ளீட்டையும் −1 அளவு மாற்றுகின்றன.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3]), stage([4]), stage([5])]
    },

    'c10-1-1-5-q2': {
      understand: bilingual(
        'Both compositions in each part are linear expressions in x. The value k must make them equal for every input, rather than at just one input.',
        'ஒவ்வொரு பகுதியிலும் இரு தொகுப்புச் சார்புகளும் x-இன் நேரிய கோவைகள். ஒரே உள்ளீட்டிற்கு மட்டும் சமமாகாமல், அனைத்து உள்ளீடுகளுக்கும் கோவைகள் சமமாகும் வகையில் k அமைய வேண்டும்.'
      ),
      plan: bilingual(
        'Compose in both orders and collect the coefficient of x and the constant. The x coefficients already match in each part, so equate the constants to find k.',
        'இரு வரிசைகளிலும் சார்புகளைச் சேர்த்து x-இன் கெழுவையும் மாறிலியையும் தொகுக்கவும். ஒவ்வொரு பகுதியிலும் x-இன் கெழுக்கள் ஏற்கெனவே சமம். எனவே மாறிலிகளைச் சமப்படுத்தி k-ஐக் காண்க.'
      ),
      verify: bilingual(
        'For part (i), k = −5 makes each constant 17. For part (ii), k equal to negative five thirds makes each constant thirty-five thirds. The x coefficients remain 18 and 8 respectively.',
        'பகுதி (i)-இல் k = −5 எனில் இரு மாறிலிகளும் 17. பகுதி (ii)-இல் k எதிர்மறை ஐந்து மூன்றுகளாக இருக்கும்போது இரு மாறிலிகளும் முப்பத்தைந்து மூன்றுகள். x-இன் கெழுக்கள் முறையே 18, 8 ஆகவே இருக்கும்.'
      ),
      stages: [stage([0, 1], 2), stage([2, 3], 2)]
    },

    'c10-1-1-5-q3': {
      understand: bilingual(
        'We must show that either order gives back the starting input. This means both compositions are the identity function.',
        'எந்த வரிசையில் செயல்படுத்தினாலும் தொடக்க உள்ளீடே திரும்பக் கிடைக்கும் எனக் காட்ட வேண்டும். அதாவது இரு தொகுப்புச் சார்புகளும் சமனிச் சார்புகள்.'
      ),
      plan: bilingual(
        'In the first order, f cancels g’s division by two and then removes the added one. In the reverse order, g reverses the subtraction of one and then the multiplication by two.',
        'முதல் வரிசையில் f, g-இன் இரண்டால் வகுத்தலை நீக்கிப் பிறகு கூட்டிய ஒன்றைக் கழிக்கும். மறு வரிசையில் g, ஒன்றைக் கழித்ததை மாற்றிப் பிறகு இரண்டால் பெருக்கியதை நீக்கும்.'
      ),
      verify: bilingual(
        'For input 3, g gives 2 and f takes 2 back to 3. In reverse, f gives 5 and g takes 5 back to 3. The symbolic calculations show the same cancellation for every real input.',
        'உள்ளீடு 3-க்கு g, 2-ஐத் தருகிறது. f, 2-இலிருந்து மீண்டும் 3-ஐத் தருகிறது. மறு வரிசையில் f, 5-ஐயும் g, 5-இலிருந்து மீண்டும் 3-ஐயும் தருகின்றன. குறியீட்டுக் கணக்குகள் ஒவ்வொரு மெய்யெண் உள்ளீட்டிற்கும் இதையே காட்டுகின்றன.'
      ),
      stages: [stage([0]), stage([1, 2])]
    },

    'c10-1-1-5-q4': {
      understand: bilingual(
        'The notation g ∘ f means square the input and subtract 1 first, then subtract a further 2. The final output must be 1.',
        'g ∘ f என்பதில் முதலில் உள்ளீட்டை வர்க்கப்படுத்தி 1-ஐக் கழிக்க வேண்டும். பிறகு மேலும் 2-ஐக் கழிக்க வேண்டும். இறுதி வெளியீடு 1 ஆக வேண்டும்.'
      ),
      plan: bilingual(
        'Write the equation for the combined expression in a. Isolate its square and take both real square roots.',
        'a-இல் கிடைத்த தொகுப்புக் கோவைக்கான சமன்பாட்டை எழுதுக. அதன் வர்க்கத்தைத் தனிமைப்படுத்தி இரு மெய் வர்க்கமூலங்களையும் காண்க.'
      ),
      verify: bilingual(
        'Both 2 and −2 give 3 after applying f. Applying g to that 3 gives 1, so both satisfy the given condition.',
        '2, −2 ஆகிய இரண்டுக்கும் f-ஐச் செயல்படுத்தினால் 3 கிடைக்கிறது. அந்த 3-க்கு g-ஐச் செயல்படுத்தினால் 1 கிடைக்கிறது. எனவே இரு விடைகளும் நிபந்தனையை நிறைவேற்றுகின்றன.'
      ),
      stages: [stage([0]), stage([1, 2])],
      historicalMarks: 2
    },

    'c10-1-1-5-q5': {
      understand: bilingual(
        'The sets A, B and C are only specified as subsets of the natural numbers. The output of the inner function must lie in the input set of the outer function.',
        'A, B, C ஆகியவை இயல் எண்களின் உட்கணங்கள் என்று மட்டுமே கொடுக்கப்பட்டுள்ளன. உட்புறச் சார்பின் வெளியீடு வெளிப்புறச் சார்பின் உள்ளீட்டுக் கணத்தில் இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'The composition g ∘ f is defined on all of A because f always outputs an element of B. For f ∘ g, begin in B and retain exactly those inputs whose squares are in A. Then apply each formula only on its permitted inputs.',
        'f எப்போதும் B-இன் ஓர் உறுப்பை வெளியீடாகக் கொடுப்பதால் g ∘ f என்பது A முழுவதிலும் வரையறுக்கப்படுகிறது. f ∘ g-க்கு B-இலிருந்து தொடங்கி, வர்க்கம் A-இல் உள்ள உள்ளீடுகளை மட்டும் வைக்கவும். பிறகு அந்தந்த அனுமதிக்கப்பட்ட உள்ளீடுகளில் மட்டும் ஒவ்வொரு கோவையையும் பயன்படுத்துக.'
      ),
      verify: bilingual(
        'Taking A = {1}, B = {3} and C = {9}, the forward chain gives 9 from 1. The reverse chain starts at 3 and then tries to use 9 as an input to f, which is invalid. This confirms why the reverse composition can have an empty domain.',
        'A = {1}, B = {3}, C = {9} எனில் முதல் சேர்ப்பு 1-லிருந்து 9-ஐத் தருகிறது. மறு சேர்ப்பு 3-இல் தொடங்கி 9-ஐ f-இன் உள்ளீடாகப் பயன்படுத்த முயல்கிறது. அது பொருந்தாது. இதனால் மறு தொகுப்புச் சார்பின் சார்பகம் வெற்றுக் கணமாகவும் இருக்கலாம் என்பது உறுதியாகிறது.'
      ),
      stages: [stage([0]), stage([1, 2], 2), stage([3, 4])]
    },

    'c10-1-1-5-q6': {
      understand: bilingual(
        'Repeated composition means applying the same rule again to its previous result. The rule squares the entire input and then subtracts 1 each time.',
        'மீண்டும் சேர்த்தல் என்பது முந்தைய வெளியீட்டிற்கே அதே விதியை மறுபடியும் பயன்படுத்துவதாகும். ஒவ்வொரு முறையும் முழு உள்ளீட்டை வர்க்கப்படுத்திப் பிறகு 1-ஐக் கழிக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Substitute the first output into the rule to get the second. Simplify it before substituting it back into the rule a third time.',
        'இரண்டாம் வெளியீட்டைக் காண முதல் வெளியீட்டை விதியில் பிரதியிடுக. மூன்றாம் முறை மீண்டும் பிரதியிடுவதற்கு முன் அதைச் சுருக்குக.'
      ),
      verify: bilingual(
        'At x = 1, successive applications give 0, −1 and 0. The second- and third-composition formulas give −1 and 0 at this input, in agreement with direct evaluation.',
        'x = 1 எனில் அடுத்தடுத்த செயல்பாடுகள் 0, −1, 0 ஆகியவற்றைக் கொடுக்கின்றன. இரண்டாம், மூன்றாம் சேர்ப்புக் கோவைகளும் இந்த உள்ளீட்டுக்கு முறையே −1, 0 தருகின்றன. இது நேரடிக் கணக்குடன் பொருந்துகிறது.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-1-5-q7': {
      understand: bilingual(
        'A function on the reals is one-to-one when two distinct real inputs always give distinct outputs. Opposite inputs are useful for testing even powers.',
        'மெய்யெண்களில் இரு வெவ்வேறு உள்ளீடுகளுக்கு எப்போதும் வெவ்வேறு வெளியீடுகள் கிடைத்தால் சார்பு ஒன்றுக்கொன்றானது. இரட்டைப்படி அடுக்குகளைச் சோதிக்க எதிர்க் குறியுடைய உள்ளீடுகள் பயன்படும்.'
      ),
      plan: bilingual(
        'Use strict increase for the fifth power. Try the pair 1 and −1 for the fourth power. Compose by raising the fourth power to the fifth, then test the resulting exponent.',
        'ஐந்தாம் அடுக்குக்குக் கண்டிப்பான ஏற்றத்தைப் பயன்படுத்துக. நான்காம் அடுக்குக்கு 1, −1 என்ற இரு உள்ளீடுகளைச் சோதிக்கவும். நான்காம் அடுக்கை ஐந்தாம் அடுக்கிற்கு உயர்த்திச் சார்புகளைச் சேர்த்துப் பிறகு கிடைக்கும் அடுக்கைச் சோதிக்கவும்.'
      ),
      verify: bilingual(
        'The fifth powers of 1 and −1 retain opposite signs. Their fourth powers and twentieth powers are both 1, giving a counterexample to one-to-one for each even-power rule.',
        '1, −1 ஆகியவற்றின் ஐந்தாம் அடுக்குகள் எதிர்க் குறிகளைத் தக்கவைக்கின்றன. இரண்டிற்கும் நான்காம் அடுக்கும் இருபதாம் அடுக்கும் 1. எனவே ஒவ்வொரு இரட்டைப்படி அடுக்கிற்கும் ஒன்றுக்கொன்றான பண்பு இல்லை என்பதற்கு எதிர் எடுத்துக்காட்டு கிடைக்கிறது.'
      ),
      stages: [stage([0]), stage([1]), stage([2, 3])]
    },

    'c10-1-1-5-q8': {
      understand: bilingual(
        'The brackets change which composition is named first. They do not change the order in which the three functions act on x.',
        'அடைப்புக்குறிகள் எந்தத் தொகுப்புச் சார்பு முதலில் பெயரிடப்படுகிறது என்பதை மாற்றுகின்றன. x-இல் மூன்று சார்புகளும் செயல்படும் வரிசையை அவை மாற்றுவதில்லை.'
      ),
      plan: bilingual(
        'Follow each input through h, then g, then f. On the left, the combined f ∘ g acts on h(x). On the right, f acts on the combined output g(h(x)).',
        'ஒவ்வோர் உள்ளீட்டிலும் முதலில் h, பிறகு g, இறுதியாக f செயல்படுகின்றன. இடப்பக்கத்தில் h(x)-இல் f ∘ g என்ற சேர்ப்பு செயல்படும். வலப்பக்கத்தில் g(h(x)) என்ற சேர்ப்பின் வெளியீட்டில் f செயல்படும்.'
      ),
      verify: bilingual(
        'At x = 0 the three chains end at 0, 64 and 21 respectively. These values agree with the three simplified expressions. Both bracketings follow the same chain for every input.',
        'x = 0 எனில் மூன்று தொடர்களின் இறுதி மதிப்புகள் முறையே 0, 64, 21. இவை மூன்று சுருக்கிய கோவைகளுடனும் பொருந்துகின்றன. ஒவ்வோர் உள்ளீட்டிற்கும் இரு அடைப்புக்குறி அமைப்புகளும் ஒரே செயல்முறையைப் பின்பற்றுகின்றன.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3])]
    },

    'c10-1-1-5-q9': {
      understand: bilingual(
        'The function has a constant slope. One given pair has input zero, so its output directly gives the constant term.',
        'சார்பு மாறாத சாய்வைக் கொண்டது. கொடுத்துள்ள ஒரு சோடியின் உள்ளீடு பூச்சியம். ஆகவே அதன் வெளியீடு மாறிலி உறுப்பை நேரடியாகத் தருகிறது.'
      ),
      plan: bilingual(
        'Use the zero-input pair to find the intercept. Compute the slope from the first two pairs. Substitute the unused pair to confirm the rule.',
        'வெட்டுத்துண்டைக் காண பூச்சிய உள்ளீட்டுச் சோடியைப் பயன்படுத்துக. முதல் இரு சோடிகளிலிருந்து சாய்வைக் கணக்கிடுக. விதியை உறுதிப்படுத்தப் பயன்படுத்தாத சோடியைப் பிரதியிடுக.'
      ),
      verify: bilingual(
        'The rule gives 3 at −1, −1 at zero and −9 at 2. The change from −1 to −9 is −8 over two input units, independently confirming slope −4.',
        'விதி −1-க்கு 3, பூச்சியத்திற்கு −1, 2-க்கு −9 தருகிறது. இரண்டு உள்ளீட்டு அலகுகளில் வெளியீடு −1-லிருந்து −9 வரை −8 அளவு மாறுகிறது. இது சாய்வு −4 என்பதைத் தனியாக உறுதிப்படுத்துகிறது.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-1-5-q10': {
      understand: bilingual(
        'The test compares two ways of scaling and adding inputs. First combine the inputs and apply the circuit, or first apply the circuit and combine the outputs with the same weights.',
        'உள்ளீடுகளை மடங்காக்கிக் கூட்டுவதற்கான இரு முறைகளைச் சோதனை ஒப்பிடுகிறது. முதலில் உள்ளீடுகளை இணைத்துச் சுற்றைச் செயல்படுத்தலாம். அல்லது முதலில் சுற்றைச் செயல்படுத்திப் பிறகு அதே மடங்குகளைக் கொண்டு வெளியீடுகளை இணைக்கலாம்.'
      ),
      plan: bilingual(
        'Substitute the entire weighted input into C. Distribute the factor 3, then group each term as its weight times the corresponding circuit output.',
        'மடங்காக்கிக் கூட்டிய முழு உள்ளீட்டையும் C-இல் பிரதியிடுக. 3 என்ற காரணியைப் பகிர்ந்து பெருக்குக. பிறகு ஒவ்வோர் உறுப்பையும் அதன் மடங்குக்கும் உரிய சுற்றின் வெளியீட்டுக்கும் இடையிலான பெருக்கலாக அமைக்கவும்.'
      ),
      verify: bilingual(
        'The expansion works for arbitrary inputs and weights. For instance, weights 2 and −1 with inputs 4 and 1 give 21 by either calculation.',
        'விரித்தல் எந்த உள்ளீடுகளுக்கும் மடங்குகளுக்கும் பொருந்துகிறது. எடுத்துக்காட்டாக, மடங்குகள் 2, −1 ஆகவும் உள்ளீடுகள் 4, 1 ஆகவும் இருந்தால் இரு கணக்குகளிலும் 21 கிடைக்கும்.'
      ),
      stages: [stage([0, 1]), stage([2])]
    },

    'c10-1-example-1-12': {
      understand: bilingual(
        'The curves are already given as function graphs. We are checking whether each output has at most one input. A horizontal test line fixes an output.',
        'வளைவரைகள் ஏற்கெனவே சார்பு வரைபடங்களாகக் கொடுக்கப்பட்டுள்ளன. ஒவ்வொரு வெளியீட்டிற்கும் அதிகபட்சம் ஓர் உள்ளீடு உள்ளதா எனச் சோதிக்கிறோம். கிடைமட்டச் சோதனைக் கோடு ஒரு வெளியீட்டை நிலையாக வைத்திருக்கிறது.'
      ),
      plan: bilingual(
        'Slide a horizontal line up and down each panel. A repeated height at distinct horizontal positions disproves one-to-one. For the other panels, check that the graph never revisits a height.',
        'ஒவ்வொரு படத்திலும் ஒரு கிடைமட்டக் கோட்டை மேலும் கீழும் நகர்த்தவும். வேறுபட்ட கிடை இடங்களில் ஒரே உயரம் மீண்டும் வந்தால் அது ஒன்றுக்கொன்றான சார்பு அல்ல. மற்ற படங்களில் வரைபடம் ஏற்கெனவே அடைந்த உயரத்தை மீண்டும் அடைவதில்லையா எனப் பார்க்கவும்.'
      ),
      verify: bilingual(
        'The descending line and increasing curve each pass through a given height at most once. The central curve has two marked points at the same height, P and Q, with different inputs.',
        'இறங்கும் நேர்க்கோடும் ஏறுமுக வளைவரையும் கொடுத்த ஒரு உயரத்தை அதிகபட்சம் ஒருமுறை அடைகின்றன. நடு வளைவரையில் P, Q ஆகியவை ஒரே உயரத்தைக் கொண்ட இரு குறிக்கப்பட்ட புள்ளிகள். அவற்றின் உள்ளீடுகள் வேறுபடுகின்றன.'
      ),
      stages: [stage([1]), stage([2])],
      working: {
        1: { math: formula(String.raw`\bigl|\{x:f(x)=y\}\bigr|\le1`, 'At most one input reaches a given output in these panels.') },
        2: { math: formula(String.raw`y_P=y_Q,\qquad x_P\ne x_Q`, 'The two distinct inputs at P and Q have the same output.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&\text{One-to-one: 1.35(a), 1.35(c)}\\&\text{Not one-to-one: 1.35(b)}\end{aligned}`, 'Fig. 1.35(a) and Fig. 1.35(c) are one-to-one. Fig. 1.35(b) is not.'),
        ta: formula(String.raw`\begin{aligned}&\text{ஒன்றுக்கொன்றானவை: 1.35(i), 1.35(iii)}\\&\text{ஒன்றுக்கொன்றானதல்ல: 1.35(ii)}\end{aligned}`, 'படம் 1.35(i), படம் 1.35(iii) ஒன்றுக்கொன்றான சார்புகள். படம் 1.35(ii) ஒன்றுக்கொன்றானதல்ல.')
      }
    },

    'c10-1-example-1-13': {
      understand: bilingual(
        'Distinct inputs must have distinct images for one-to-one. Onto additionally requires every element of the specified target set B to have a preimage.',
        'ஒன்றுக்கொன்றான சார்பில் வெவ்வேறு உள்ளீடுகளுக்கு வெவ்வேறு நிழல் உருக்கள் வேண்டும். மேல் சார்பில் கொடுக்கப்பட்ட B இலக்குக் கணத்தின் ஒவ்வோர் உறுப்பிற்கும் ஒரு முன் உரு இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Read the images of 1, 2 and 3 from the pairs. Check whether they repeat, then compare their set with all four members of B.',
        '1, 2, 3 ஆகியவற்றின் நிழல் உருக்களைச் சோடிகளிலிருந்து படிக்கவும். அவை மீண்டும் வருகின்றனவா எனச் சோதித்துப் பிறகு அவற்றின் கணத்தை B-இன் நான்கு உறுப்புகளுடனும் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'The three arrows end at different targets 4, 5 and 6. The fourth target 7 receives no arrow. Indeed three inputs cannot cover a four-member target set.',
        'மூன்று அம்புகளும் 4, 5, 6 என்ற வெவ்வேறு இலக்குகளில் முடிகின்றன. நான்காவது இலக்கு 7 எந்த அம்பையும் பெறுவதில்லை. மூன்று உள்ளீடுகளால் நான்கு உறுப்புகள் கொண்ட இலக்குக் கணம் முழுவதையும் அடைய முடியாது.'
      ),
      stages: [stage([1]), stage([2])],
      working: {
        1: { math: formula(String.raw`f(1)=4,\quad f(2)=5,\quad f(3)=6`, 'The images 4, 5 and 6 are distinct.') },
        2: { math: formula(String.raw`7\in B,\quad 7\notin\{f(1),f(2),f(3)\}`, '7 is in B but is not an attained image.') }
      },
      answerMath: {
        en: formula(String.raw`f\text{ is one-to-one and not onto.}`, 'f is one-to-one and not onto.'),
        ta: formula(String.raw`f\text{ ஒன்றுக்கொன்றான சார்பு. மேல் சார்பு அல்ல.}`, 'f ஒன்றுக்கொன்றான சார்பு. மேல் சார்பு அல்ல.')
      }
    },

    'c10-1-example-1-14': {
      understand: bilingual(
        'B is unknown, and f is onto B. Therefore B must be exactly the set of values attained at the five allowed inputs.',
        'B தெரியாத கணம். f என்பது B-க்கு மேல் சார்பு. ஆகவே அனுமதிக்கப்பட்ட ஐந்து உள்ளீடுகளில் கிடைக்கும் மதிப்புகளின் கணமே B.'
      ),
      plan: bilingual(
        'Substitute all five values into the quadratic. Write the distinct outputs only once in B, even when different inputs give the same output.',
        'ஐந்து மதிப்புகளையும் இருபடிக் கோவையில் பிரதியிடுக. வெவ்வேறு உள்ளீடுகளுக்கு ஒரே வெளியீடு கிடைத்தாலும், B-இல் ஒவ்வொரு வேறுபட்ட வெளியீட்டையும் ஒருமுறை மட்டும் எழுதுக.'
      ),
      verify: bilingual(
        'Writing the rule as the product of x and x + 1, plus 1, shows why −1 and 0 both yield 1 and why −2 and 1 both yield 3. The remaining input 2 gives 7.',
        'விதியில் x-ஐ x + 1-ஆல் பெருக்கி 1-ஐக் கூட்டுவதாக எழுதினால், −1, 0 ஆகிய இரண்டிற்கும் ஏன் 1 கிடைக்கிறது என்றும் −2, 1 ஆகியவற்றுக்கு ஏன் 3 கிடைக்கிறது என்றும் தெரியும். எஞ்சிய உள்ளீடு 2, 7-ஐத் தருகிறது.'
      ),
      stages: [stage([1], 2), stage([2])],
      working: {
        2: { math: formula(String.raw`B=\{f(x):x\in A\}=\{1,3,7\}`, 'B equals the range {1, 3, 7}.') }
      }
    },

    'c10-1-example-1-15': {
      understand: bilingual(
        'An image is the output for a known input. A preimage is an input that gives a known output. Both the input and the target sets are the natural numbers here.',
        'தெரிந்த உள்ளீட்டின் வெளியீடு நிழல் உரு. தெரிந்த வெளியீட்டைத் தரும் உள்ளீடு முன் உரு. இங்கு உள்ளீட்டுக் கணமும் இலக்குக் கணமும் இயல் எண்களின் கணம்.'
      ),
      plan: bilingual(
        'Substitute directly for the first three images. To reverse the rule, subtract 2 from the target and divide by 3. Check the resulting numbers are natural and then test whether every natural target can occur.',
        'முதல் மூன்று நிழல் உருக்களுக்கு நேரடியாகப் பிரதியிடுக. விதியைத் திருப்ப இலக்கு மதிப்பிலிருந்து 2-ஐக் கழித்து 3-ஆல் வகுக்கவும். கிடைத்த எண்கள் இயல் எண்களா என்றும், ஒவ்வோர் இயல் எண் இலக்கும் கிடைக்குமா என்றும் சோதிக்கவும்.'
      ),
      verify: bilingual(
        'The inputs 9 and 17 yield 29 and 53. Consecutive permitted inputs give outputs differing by 3, and output 4 would require two thirds as input. Hence outputs are distinct but the target set is not fully reached.',
        '9, 17 என்ற உள்ளீடுகள் 29, 53-ஐத் தருகின்றன. அடுத்தடுத்த இயல் எண் உள்ளீடுகளுக்கு வெளியீடுகள் 3 அளவு வேறுபடும். வெளியீடு 4 கிடைக்க மூன்றில் இரண்டு உள்ளீடாக வேண்டும். எனவே வெளியீடுகள் வேறுபடுகின்றன. ஆனால் இலக்குக் கணம் முழுவதும் அடையப்படுவதில்லை.'
      ),
      stages: [stage([1]), stage([2], 2), stage([3], 2)],
      historicalMarks: 5,
      working: {
        3: { math: formula(String.raw`\begin{aligned}f(x_1)=f(x_2)&\implies 3x_1+2=3x_2+2\\&\implies x_1=x_2\\\{f(x):x\in\mathbb{N}\}&=\{5,8,11,14,\dots\}\subsetneq\mathbb{N}\end{aligned}`, 'Equal outputs give equal inputs. The range is a proper subset of the natural numbers.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&\text{(i) }5,8,11\quad\text{(ii) }9,17\\&\text{(iii) }f\text{ is one-to-one and into.}\end{aligned}`, '(i) Images: 5, 8 and 11. (ii) Preimages: 9 and 17. (iii) One-to-one and into.'),
        ta: formula(String.raw`\begin{aligned}&\text{(i) }5,8,11\quad\text{(ii) }9,17\\&\text{(iii) }f\text{ ஒன்றுக்கொன்றான உட்சார்பு.}\end{aligned}`, '(i) நிழல் உருக்கள் 5, 8, 11. (ii) முன் உருக்கள் 9, 17. (iii) ஒன்றுக்கொன்றான உட்சார்பு.')
      }
    },

    'c10-1-example-1-16': {
      understand: bilingual(
        'The model takes thigh-bone length b in centimetres and produces an estimated height in centimetres. The coefficient 2.47 is positive, so changing b changes the modeled output.',
        'இந்த மாதிரி தொடை எலும்பின் நீளம் b-ஐச் சென்டிமீட்டரில் உள்ளீடாகப் பெற்று, உயர மதிப்பீட்டைச் சென்டிமீட்டரில் தருகிறது. 2.47 என்னும் கெழு நேர்மம் என்பதால் b மாறினால் மாதிரி வெளியீடும் மாறுகிறது.'
      ),
      plan: bilingual(
        'Set two heights equal to prove the corresponding lengths must agree. For the forward calculation, replace b with 50. For the reverse calculation, subtract the intercept from the given height and divide by 2.47.',
        'பொருந்தும் நீளங்கள் சமம் எனக் காட்ட இரு உயரங்களைச் சமப்படுத்துக. நேரடிக் கணக்கில் b-க்கு 50-ஐப் பிரதியிடுக. மறு கணக்கில் கொடுத்துள்ள உயரத்திலிருந்து வெட்டுத்துண்டைக் கழித்து 2.47-ஆல் வகுக்கவும்.'
      ),
      verify: bilingual(
        'Multiplying 38 by 2.47 yields 93.86. Adding 54.10 gives 147.96 cm, the height in the reverse problem. This checks the inverse calculation within the supplied model.',
        '38-ஐ 2.47-ஆல் பெருக்கினால் 93.86 கிடைக்கும். 54.10-ஐக் கூட்டினால் மறு கணக்கில் கொடுத்துள்ள 147.96 செ.மீ உயரம் கிடைக்கும். கொடுத்த மாதிரிக்குள் மறு கணக்கை இது சரிபார்க்கிறது.'
      ),
      stages: [stage([1], 2), stage([2]), stage([3], 2)],
      working: {
        1: { math: formula(String.raw`\begin{aligned}h(b_1)=h(b_2)&\implies 2.47b_1+54.10=2.47b_2+54.10\\&\implies 2.47b_1=2.47b_2\\&\implies b_1=b_2\end{aligned}`, 'Equal heights in the model imply equal lengths.') },
        2: { mathTa: formula(String.raw`\begin{aligned}h(50)&=2.47(50)+54.10\\&=123.50+54.10=177.6\,\text{செ.மீ.}\end{aligned}`, 'h(50) = 177.6 செ.மீ.') },
        3: { mathTa: formula(String.raw`\begin{aligned}2.47b+54.10&=147.96\\2.47b&=93.86\\b&=\dfrac{93.86}{2.47}=38\,\text{செ.மீ.}\end{aligned}`, 'தொடை எலும்பின் நீளம் 38 செ.மீ.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&h\text{ is one-to-one.}\\&h(50)=177.6\,\text{cm},\quad b=38\,\text{cm}.\end{aligned}`, 'h is one-to-one. Height = 177.6 cm. Length = 38 cm.'),
        ta: formula(String.raw`\begin{aligned}&h\text{ ஒன்றுக்கொன்றான சார்பு.}\\&h(50)=177.6\,\text{செ.மீ.},\quad b=38\,\text{செ.மீ.}\end{aligned}`, 'h ஒன்றுக்கொன்றான சார்பு. உயரம் = 177.6 செ.மீ. நீளம் = 38 செ.மீ.')
      }
    },

    'c10-1-example-1-17': {
      understand: bilingual(
        'In the first pair the input is unknown but the output is 4. In the second pair the input is 1 and the output is unknown.',
        'முதல் சோடியில் உள்ளீடு தெரியாது. வெளியீடு 4. இரண்டாம் சோடியில் உள்ளீடு 1. வெளியீடு தெரியாது.'
      ),
      plan: bilingual(
        'Use the output 4 to set up a linear equation for a. Then evaluate the function at 1 to find b.',
        'வெளியீடு 4-ஐக் கொண்டு a-க்கான நேரிய சமன்பாட்டை அமைக்கவும். பிறகு 1-இல் சார்பின் மதிப்பைக் கண்டு b-ஐக் காண்க.'
      ),
      verify: bilingual(
        'The rule sends 3 to 9 − 5 = 4 and sends 1 to 3 − 5 = −2. The resulting pairs are therefore both in the function.',
        'விதி 3-க்கு 9 − 5 = 4-ஐயும் 1-க்கு 3 − 5 = −2-ஐயும் தருகிறது. எனவே கிடைத்த இரு சோடிகளும் சார்பில் இடம்பெறுகின்றன.'
      ),
      stages: [stage([1]), stage([2])]
    },

    'c10-1-example-1-18': {
      understand: bilingual(
        'The formulas partition the real line into three intervals. The sign beside a boundary tells which interval owns that input. In particular, −2 belongs to the middle interval.',
        'மூன்று கோவைகள் மெய்யெண் கோட்டை மூன்று இடைவெளிகளாகப் பிரிக்கின்றன. எல்லை மதிப்பின் அருகிலுள்ள குறி அந்த உள்ளீடு எந்த இடைவெளியில் உள்ளது எனக் காட்டுகிறது. குறிப்பாக −2 நடு இடைவெளியில் உள்ளது.'
      ),
      plan: bilingual(
        'Locate the four different inputs before evaluating. Reuse f(4) and f(1) when forming the sum and fraction. Check f(−3) separately because it is the denominator.',
        'நான்கு வெவ்வேறு உள்ளீடுகளும் எங்கு உள்ளன எனக் கண்ட பிறகு மதிப்பிடுக. கூட்டுத்தொகையிலும் பின்னத்திலும் f(4), f(1) மதிப்புகளை மீண்டும் பயன்படுத்துக. f(−3) பகுதியாக இருப்பதால் அதைத் தனியாகச் சோதிக்கவும்.'
      ),
      verify: bilingual(
        'The left formula would incorrectly give 3 at the excluded endpoint −2. The middle formula gives 2 there. In part (iv) the denominator is 1, so the fraction has the same value as its numerator −31.',
        'விலக்கப்பட்ட எல்லை −2-இல் இடப்புறக் கோவையைப் பயன்படுத்தினால் தவறாக 3 கிடைக்கும். நடுக் கோவை அங்கு 2-ஐத் தருகிறது. பகுதி (iv)-இல் பகுதி 1. எனவே பின்னத்தின் மதிப்பு அதன் தொகுதியான −31-க்கு சமம்.'
      ),
      stages: [stage([1], 2), stage([2]), stage([3], 2)]
    },

    'c10-1-example-1-19': {
      understand: bilingual(
        'The two compositions apply the same rules in opposite orders. In one, squaring happens before doubling and adding. In the other, doubling and adding happens before squaring.',
        'இரு சேர்ப்புகளும் அதே விதிகளை எதிர் வரிசையில் பயன்படுத்துகின்றன. ஒன்றில் இருமடங்காக்கிக் கூட்டுவதற்கு முன் வர்க்கப்படுத்துதல் நடக்கும். மற்றொன்றில் வர்க்கப்படுத்துவதற்கு முன் இருமடங்காக்கிக் கூட்டுதல் நடக்கும்.'
      ),
      plan: bilingual(
        'For each composition, replace the outer function’s input with the full expression from the inner function. Keep the binomial in brackets while squaring in the second order.',
        'ஒவ்வொரு சேர்ப்பிலும் வெளிப்புறச் சார்பின் உள்ளீட்டில் உட்புறச் சார்பின் முழுக் கோவையையும் பிரதியிடுக. இரண்டாம் வரிசையில் ஈருறுப்புக் கோவையை அடைப்புக்குறிக்குள் வைத்து வர்க்கப்படுத்துக.'
      ),
      verify: bilingual(
        'At x = 0, applying g then f produces −3, while applying f then g produces −1. The respective constant terms in the two simplified expressions match these results.',
        'x = 0 எனில் முதலில் g, பிறகு f செயல்பட்டால் −3 கிடைக்கும். முதலில் f, பிறகு g செயல்பட்டால் −1 கிடைக்கும். சுருக்கப்பட்ட இரு கோவைகளின் மாறிலி உறுப்புகளும் முறையே இம்முடிவுகளுடன் பொருந்துகின்றன.'
      ),
      stages: [stage([1]), stage([2])],
      historicalMarks: 2
    },

    'c10-1-example-1-20': {
      understand: bilingual(
        'The expression carries out two operations. It computes a quadratic from x and then takes a square root. The square root acts only when its input is nonnegative.',
        'கோவை இரு செயல்களைச் செய்கிறது. x-இலிருந்து இருபடிக் கோவையைக் கணக்கிட்டுப் பிறகு வர்க்கமூலம் காண்கிறது. உள்ளீடு எதிர்மறையற்றதாக இருந்தால் மட்டுமே மெய் வர்க்கமூலம் கிடைக்கும்.'
      ),
      plan: bilingual(
        'Name the quadratic the inner rule and the square root the outer rule. Compose in that order. Factor the quadratic to determine which inputs the inner rule can pass to the square root.',
        'இருபடிக் கோவையை உட்புற விதியாகவும் வர்க்கமூலத்தை வெளிப்புற விதியாகவும் பெயரிடுக. அந்த வரிசையில் சேர்க்கவும். வர்க்கமூலத்திற்கு எந்த உள்ளீடுகள் அனுப்பப்படலாம் என்பதை அறிய இருபடிக் கோவையைக் காரணிப்படுத்துக.'
      ),
      verify: bilingual(
        'The quadratic has roots at 1 and three halves, so the composition gives zero at both endpoints. At x = 0 the radicand is 3. Between the two roots the factors have opposite signs, and the real square root is undefined.',
        'இருபடிக் கோவையின் மூலங்கள் 1 மற்றும் மூன்று அரைகள். எனவே இரு முனைகளிலும் சேர்ப்பு பூச்சியத்தைத் தருகிறது. x = 0-இல் வர்க்கமூலத்தின் உட்பகுதி 3. இரு மூலங்களுக்கு இடையே காரணிகளின் குறிகள் எதிராக இருப்பதால் மெய் வர்க்கமூலம் வரையறுக்கப்படவில்லை.'
      ),
      stages: [stage([1]), stage([2]), stage([3])],
      working: {
        1: { math: formula(String.raw`f_2(x)=2x^2-5x+3,\qquad f_1(t)=\sqrt{t}\quad(t\ge0)`, 'The inner rule is the quadratic and the outer rule is the square root on nonnegative inputs.') },
        3: {
          ...bilingual('Factor the inner expression and find where its factors have a nonnegative product.',
            'உட்புறக் கோவையைக் காரணிப்படுத்தி, காரணிகளின் பெருக்கற்பலன் எதிர்மறையற்ற இடங்களைக் காண்க.'),
          math: formula(String.raw`\begin{aligned}2x^2-5x+3&=(x-1)(2x-3)\\(x-1)(2x-3)\ge0&\iff x\le1\;\text{or}\;x\ge\dfrac32\end{aligned}`, 'The domain is x at most 1 or at least three halves.'),
          mathTa: formula(String.raw`\begin{aligned}2x^2-5x+3&=(x-1)(2x-3)\\(x-1)(2x-3)\ge0&\iff x\le1\;\text{அல்லது}\;x\ge\dfrac32\end{aligned}`, 'சார்பகம்: x அதிகபட்சம் 1 அல்லது குறைந்தது மூன்று அரைகள்.')
        }
      }
    },

    'c10-1-example-1-21': {
      understand: bilingual(
        'The letter k is a constant. The equality of compositions is a statement about every x, so the two linear formulas must agree in both slope and constant term.',
        'k ஒரு மாறிலி. சேர்ப்புகளின் சமத்துவம் ஒவ்வொரு x மதிப்பிற்கும் பொருந்தும். எனவே இரண்டு நேரிய கோவைகளின் சாய்வும் மாறிலி உறுப்பும் பொருந்த வேண்டும்.'
      ),
      plan: bilingual(
        'Compute both compositions before solving. Each has coefficient 6 on x, so only the two constant expressions need to match.',
        'தீர்க்குமுன் இரு சேர்ப்புகளையும் கணக்கிடுக. இரண்டிலும் x-இன் கெழு 6. எனவே மாறிலிக் கோவைகள் மட்டும் சமமாக வேண்டும்.'
      ),
      verify: bilingual(
        'When k = −1, the first constant is 3 times −1 minus 2, and the second is −4 plus −1. Both are −5, so the two functions agree everywhere.',
        'k = −1 எனில் முதல் மாறிலி −1-இன் மும்மடங்கிலிருந்து 2-ஐக் கழித்தது. இரண்டாவது −4 உடன் −1-ஐக் கூட்டியது. இரண்டும் −5. எனவே இரு சார்புகளும் எல்லா உள்ளீடுகளிலும் பொருந்துகின்றன.'
      ),
      stages: [stage([1, 2]), stage([3])],
      historicalMarks: 2
    },

    'c10-1-example-1-22': {
      understand: bilingual(
        'The repeated rule doubles its input and subtracts 1, then does the same to the resulting value. Only the final output is required to be 5.',
        'மீண்டும் செயல்படும் விதி உள்ளீட்டை இருமடங்காக்கி 1-ஐக் கழிக்கிறது. பிறகு கிடைத்த மதிப்பிற்கு அதையே செய்கிறது. இறுதி வெளியீடு மட்டும் 5 ஆக வேண்டும்.'
      ),
      plan: bilingual(
        'Substitute the first result into the rule again, keeping it in brackets. Simplify the whole expression and solve the linear equation.',
        'முதலில் கிடைத்த மதிப்பை அடைப்புக்குறிக்குள் வைத்தே விதியில் மீண்டும் பிரதியிடுக. முழுக் கோவையையும் சுருக்கி நேரிய சமன்பாட்டைத் தீர்க்கவும்.'
      ),
      verify: bilingual(
        'Starting at 2 gives 3 after one application and 5 after the second. The simplified equation has nonzero coefficient 4, so no other input can give this result.',
        '2-இலிருந்து தொடங்கினால் முதல் செயலுக்குப் பிறகு 3, இரண்டாம் செயலுக்குப் பிறகு 5 கிடைக்கிறது. சுருக்கிய சமன்பாட்டில் பூச்சியமற்ற கெழு 4 உள்ளது. எனவே வேறு உள்ளீடு இம்முடிவைக் கொடுக்க முடியாது.'
      ),
      stages: [stage([1]), stage([2])],
      historicalMarks: 2
    },

    'c10-1-example-1-23': {
      understand: bilingual(
        'The outer rule is f and the first rule applied is h on both sides. The brackets only decide whether f is grouped with g or g with h before the final substitution.',
        'இரு பக்கங்களிலும் வெளிப்புற விதி f. முதலில் செயல்படும் விதி h. இறுதிப் பிரதியீட்டிற்கு முன் f உடன் g சேருமா அல்லது g உடன் h சேருமா என்பதை மட்டும் அடைப்புக்குறிகள் தீர்மானிக்கின்றன.'
      ),
      plan: bilingual(
        'Work out the two grouped pairs separately. Then substitute h into the first pair and substitute the second pair into f. Expand and compare both the constant and linear terms.',
        'அடைப்புக்குறியிலுள்ள இரு சேர்ப்புகளையும் தனித்தனியாகக் கணக்கிடுக. பிறகு முதல் சேர்ப்பில் h-ஐப் பிரதியிடுக. இரண்டாம் சேர்ப்பை f-இல் பிரதியிடுக. விரித்து மாறிலி, நேரிய உறுப்புகள் இரண்டையும் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'The chain triples the input, doubles it with a negative sign and adds 1, then doubles that result and adds 3. The net coefficient is −12 and the net constant is 5, independent of grouping.',
        'செயல்முறை உள்ளீட்டை மும்மடங்காக்கிப் பிறகு எதிர்க் குறியுடன் இருமடங்காக்கி 1-ஐக் கூட்டுகிறது. கடைசியில் அந்த மதிப்பை இருமடங்காக்கி 3-ஐக் கூட்டுகிறது. சேர்ப்பு முறை எதுவாயினும் மொத்தக் கெழு −12, மாறிலி 5.'
      ),
      stages: [stage([1], 2), stage([2, 3], 2)],
      working: {
        1: { math: formula(String.raw`\begin{aligned}(f\circ g)(x)&=2(1-2x)+3=5-4x\\((f\circ g)\circ h)(x)&=(f\circ g)(3x)\\&=5-4(3x)=5-12x\end{aligned}`, 'The f after g rule is 5 − 4x. Applying it to 3x gives 5 − 12x.') },
        2: { math: formula(String.raw`\begin{aligned}(g\circ h)(x)&=1-2(3x)=1-6x\\(f\circ(g\circ h))(x)&=f(1-6x)\\&=2(1-6x)+3=5-12x\end{aligned}`, 'The g after h rule is 1 − 6x. Applying f gives 5 − 12x.') }
      }
    },

    'c10-1-example-1-24': {
      understand: bilingual(
        'Read each composition from right to left. The first expression applies f twice then g, while the second applies g twice then f.',
        'ஒவ்வொரு சேர்ப்பையும் வலமிருந்து இடமாகப் படிக்கவும். முதல் கோவையில் f இருமுறையும் பிறகு g-உம் செயல்படுகின்றன. இரண்டாம் கோவையில் g இருமுறையும் பிறகு f-உம் செயல்படுகின்றன.'
      ),
      plan: bilingual(
        'Compute the two chains independently. Equate their simplified linear expressions and bring the terms in x to one side.',
        'இரு செயல்முறைகளையும் தனித்தனியாகக் கணக்கிடுக. சுருக்கிய நேரிய கோவைகளைச் சமப்படுத்தி x உள்ள உறுப்புகளை ஒரே பக்கத்திற்குக் கொண்டு வருக.'
      ),
      verify: bilingual(
        'At input 2 the first chain gives 7, then 22, then 25. The second gives 5, then 8, then 25. Both final outputs match at that input.',
        'உள்ளீடு 2 எனில் முதல் செயல்முறை 7, பிறகு 22, பிறகு 25 ஆகியவற்றைக் கொடுக்கிறது. இரண்டாவது 5, பிறகு 8, பிறகு 25 ஆகியவற்றைக் கொடுக்கிறது. அந்த உள்ளீட்டில் இரு இறுதி வெளியீடுகளும் பொருந்துகின்றன.'
      ),
      stages: [stage([1]), stage([2]), stage([3])]
    },

    'c10-1-example-1-4': {
      understand: bilingual(
        'A relation from A to B is a set of ordered pairs with first coordinates from A and second coordinates from B. One pair outside the product rejects an entire proposed relation.',
        'A-இலிருந்து B-க்கான உறவு என்பது முதல் ஆயத்தொலை A-இலிருந்தும் இரண்டாம் ஆயத்தொலை B-இலிருந்தும் வரும் வரிசைச் சோடிகளின் கணம். பெருக்கலுக்கு வெளியே ஒரு சோடி இருந்தாலே அந்தக் கணம் உறவாகாது.'
      ),
      plan: bilingual(
        'Form the Cartesian product or test coordinate membership directly. In particular, check whether outputs 12, 8 and 11 belong to B, rather than to A.',
        'கார்ட்டீசியன் பெருக்கலை அமைக்கவும் அல்லது ஒவ்வோர் ஆயத்தொலையும் உரிய கணத்தில் உள்ளதா என நேரடியாகச் சோதிக்கவும். குறிப்பாக வெளியீடுகள் 12, 8, 11 ஆகியவை B-இல் உள்ளனவா எனப் பார்க்கவும்.'
      ),
      verify: bilingual(
        'All four second coordinates of R₁ are allowed by B. R₂ fails at (4, 12). R₃ fails at (7, 8), even though 8 belongs to A, because it is in the second position.',
        'R₁-இன் நான்கு இரண்டாம் ஆயத்தொலைகளும் B-இல் உள்ளன. (4, 12) காரணமாக R₂ பொருந்தாது. (7, 8) காரணமாக R₃ பொருந்தாது. 8 என்பது A-இல் இருந்தாலும் இச்சோடியில் இரண்டாம் இடத்தில் உள்ளது.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3])],
      working: {
        0: bilingual('List the possible pairs in A × B.', 'A × B-இல் சாத்தியமான சோடிகளைப் பட்டியலிடுக.'),
        1: { math: formula(String.raw`R_1\subseteq A\times B`, 'R₁ ⊆ A × B') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&\text{Relation: }R_1\\&\text{Neither }R_2\text{ nor }R_3\text{ is a relation.}\end{aligned}`, 'R₁ is a relation from A to B. R₂ and R₃ are not.'),
        ta: formula(String.raw`\begin{aligned}&\text{உறவு: }R_1\\&R_2,\ R_3\text{ ஆகியவை உறவுகள் அல்ல.}\end{aligned}`, 'R₁ என்பது A-இலிருந்து B-க்கான உறவு. R₂, R₃ ஆகியவை உறவுகள் அல்ல.')
      }
    },

    'c10-1-example-1-5': {
      understand: bilingual(
        'Each arrow starts at an element of P and ends at an element of Q. A set-builder form names a rule. A roster form lists the pairs. The domain and range list only coordinates that actually occur.',
        'ஒவ்வோர் அம்பும் P-இன் ஓர் உறுப்பில் தொடங்கி Q-இன் ஓர் உறுப்பில் முடிகிறது. கணக்கட்டமைப்பு முறை ஒரு விதியைக் குறிப்பிடுகிறது. பட்டியல் முறை சோடிகளை எழுதுகிறது. உண்மையில் இடம்பெறும் ஆயத்தொலைகள் மட்டுமே சார்பகத்திலும் வீச்சகத்திலும் சேரும்.'
      ),
      plan: bilingual(
        'Subtract the arrow target from its starting value for each arrow. This gives the pattern, which must still use the given sets P and Q. Then read the pairs and collect distinct coordinates.',
        'ஒவ்வோர் அம்பின் தொடக்க மதிப்பிலிருந்தும் அதன் இலக்கைக் கழிக்கவும். இதனால் ஒரு முறை கிடைக்கும். அந்த விதியிலும் கொடுத்துள்ள P, Q கணங்களையே பயன்படுத்த வேண்டும். பிறகு சோடிகளைப் படித்து வெவ்வேறு ஆயத்தொலைகளைத் தொகுக்கவும்.'
      ),
      verify: bilingual(
        'The rule gives 3, 4 and 5 from 5, 6 and 7 respectively. If applied to 8 it would give 6, which lies outside Q. The absence of an arrow from 8 agrees with the set-builder restriction.',
        'விதி 5, 6, 7 ஆகியவற்றிற்கு முறையே 3, 4, 5-ஐக் கொடுக்கிறது. 8-க்குப் பயன்படுத்தினால் 6 கிடைக்கும். 6 என்பது Q-க்கு வெளியே உள்ளது. 8-இலிருந்து அம்பு இல்லாதது கணக்கட்டமைப்பின் நிபந்தனையுடன் பொருந்துகிறது.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3])],
      working: {
        0: bilingual('Read the three arrows and their common difference.', 'மூன்று அம்புகளையும் அவற்றின் பொது வித்தியாசத்தையும் படிக்கவும்.'),
        3: {
          mathTa: formula(String.raw`\begin{aligned}\text{சார்பகம்}&=\{5,6,7\}\\\text{வீச்சகம்}&=\{3,4,5\}\end{aligned}`, 'சார்பகம் = {5, 6, 7}. வீச்சகம் = {3, 4, 5}.')
        }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}R&=\{(x,y)\mid y=x-2,\ x\in P,\ y\in Q\}\\R&=\{(5,3),(6,4),(7,5)\}\\\text{Domain}&=\{5,6,7\}\\\text{Range}&=\{3,4,5\}\end{aligned}`, 'R consists of pairs with y = x − 2, x in P and y in Q. The pairs are (5, 3), (6, 4), (7, 5). Domain = {5, 6, 7}. Range = {3, 4, 5}.'),
        ta: formula(String.raw`\begin{aligned}R&=\{(x,y)\mid y=x-2,\ x\in P,\ y\in Q\}\\R&=\{(5,3),(6,4),(7,5)\}\\\text{சார்பகம்}&=\{5,6,7\}\\\text{வீச்சகம்}&=\{3,4,5\}\end{aligned}`, 'y = x − 2, x என்பது P-இல், y என்பது Q-இல் உள்ள சோடிகள் R-இல் உள்ளன. சோடிகள் (5, 3), (6, 4), (7, 5). சார்பகம் = {5, 6, 7}. வீச்சகம் = {3, 4, 5}.')
      }
    },

    'c10-1-example-1-6': {
      understand: bilingual(
        'A function must assign each member of X exactly one output in Y. The codomain is all of Y, while the range includes only the outputs listed in the relation.',
        'X-இன் ஒவ்வோர் உறுப்புக்கும் Y-இல் ஒரே ஒரு வெளியீட்டைச் சார்பு கொடுக்க வேண்டும். துணைச் சார்பகம் Y முழுவதும். உறவில் பட்டியலிடப்பட்ட வெளியீடுகள் மட்டுமே வீச்சகத்தில் இடம்பெறும்.'
      ),
      plan: bilingual(
        'Read the first coordinates to check that X is covered exactly once. Then collect the second coordinates separately and compare them with Y.',
        'X-இன் ஒவ்வோர் உறுப்பும் ஒருமுறை இடம்பெறுகிறதா என முதல் ஆயத்தொலைகளைப் படிக்கவும். பிறகு இரண்டாம் ஆயத்தொலைகளைத் தனியாகத் தொகுத்து Y-உடன் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'The diagram has one outgoing arrow from each of 1, 2, 3 and 4. It has no incoming arrow at 10. That explains why 10 is in the codomain but not in the range.',
        'படத்தில் 1, 2, 3, 4 ஆகிய ஒவ்வொன்றிலிருந்தும் ஓர் அம்பு செல்கிறது. 10-ஐ எந்த அம்பும் வந்தடையவில்லை. எனவே 10 துணைச் சார்பகத்தில் இருந்தாலும் வீச்சகத்தில் இல்லை.'
      ),
      stages: [stage([0, 1]), stage([2], 2)],
      working: {
        0: bilingual('Read the pairs as mappings from X to Y.', 'சோடிகளை X-இலிருந்து Y-க்கான பொருத்தங்களாகப் படிக்கவும்.'),
        1: { math: formula(String.raw`\forall x\in X,\quad \exists!\,y\in Y:\ (x,y)\in R`, 'Every input has exactly one output in Y.') },
        2: { mathTa: formula(String.raw`\begin{aligned}\text{சார்பகம்}&=\{1,2,3,4\}\\\text{துணைச் சார்பகம்}&=\{2,4,6,8,10\}\\\text{வீச்சகம்}&=\{2,4,6,8\}\end{aligned}`, 'சார்பகம் = {1, 2, 3, 4}. துணைச் சார்பகம் = {2, 4, 6, 8, 10}. வீச்சகம் = {2, 4, 6, 8}.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&R\text{ is a function.}\\\text{Domain}&=\{1,2,3,4\}\\\text{Codomain}&=\{2,4,6,8,10\}\\\text{Range}&=\{2,4,6,8\}\end{aligned}`, 'R is a function. Domain = {1, 2, 3, 4}. Codomain = {2, 4, 6, 8, 10}. Range = {2, 4, 6, 8}.'),
        ta: formula(String.raw`\begin{aligned}&R\text{ ஒரு சார்பு.}\\\text{சார்பகம்}&=\{1,2,3,4\}\\\text{துணைச் சார்பகம்}&=\{2,4,6,8,10\}\\\text{வீச்சகம்}&=\{2,4,6,8\}\end{aligned}`, 'R ஒரு சார்பு. சார்பகம் = {1, 2, 3, 4}. துணைச் சார்பகம் = {2, 4, 6, 8, 10}. வீச்சகம் = {2, 4, 6, 8}.')
      }
    },

    'c10-1-example-1-7': {
      understand: bilingual(
        'The domain contains four real inputs, including negative values and zero. Each ordered pair must record its input first and the value of the rule second.',
        'சார்பகத்தில் எதிர்மறை மதிப்புகள் மற்றும் பூச்சியம் உட்பட நான்கு மெய்யெண் உள்ளீடுகள் உள்ளன. ஒவ்வொரு சோடியிலும் உள்ளீட்டை முதலிலும் விதியின் மதிப்பை இரண்டாவதாகவும் எழுத வேண்டும்.'
      ),
      plan: bilingual(
        'Substitute each input into the squared term, using brackets for negative numbers, and then subtract 2. Determine whether every allowed input appears exactly once.',
        'எதிர்மறை எண்களுக்கு அடைப்புக்குறிகளைப் பயன்படுத்தி ஒவ்வோர் உள்ளீட்டையும் வர்க்க உறுப்பில் பிரதியிட்டு 2-ஐக் கழிக்கவும். அனுமதிக்கப்பட்ட ஒவ்வோர் உள்ளீடும் ஒருமுறை மட்டுமே தோன்றுகிறதா எனக் காண்க.'
      ),
      verify: bilingual(
        'Adding 2 to the second coordinates gives 4, 1, 0 and 9, which are the squares of the respective first coordinates. Each input has one real output.',
        'இரண்டாம் ஆயத்தொலைகளுடன் 2-ஐக் கூட்டினால் 4, 1, 0, 9 கிடைக்கும். அவை பொருந்தும் முதல் ஆயத்தொலைகளின் வர்க்கங்கள். ஒவ்வோர் உள்ளீட்டிற்கும் ஒரு மெய்யெண் வெளியீடு கிடைக்கிறது.'
      ),
      stages: [stage([1, 2], 2), stage([3])],
      working: {
        3: { math: formula(String.raw`\forall x\in X,\quad \exists!\,y\in\mathbb{R}:\ y=x^2-2`, 'Each input has exactly one real-valued output.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}f&=\{(-2,2),(-1,-1),(0,-2),(3,7)\}\\&f\text{ is a function.}\end{aligned}`, 'f = {(−2, 2), (−1, −1), (0, −2), (3, 7)}. f is a function.'),
        ta: formula(String.raw`\begin{aligned}f&=\{(-2,2),(-1,-1),(0,-2),(3,7)\}\\&f\text{ ஒரு சார்பு.}\end{aligned}`, 'f = {(−2, 2), (−1, −1), (0, −2), (3, 7)}. f ஒரு சார்பு.')
      }
    },

    'c10-1-example-1-8': {
      understand: bilingual(
        'An arrow from each allowed input is required, and no allowed input may have two distinct arrows to different target values. Two inputs may point to the same value.',
        'அனுமதிக்கப்பட்ட ஒவ்வோர் உள்ளீட்டிலிருந்தும் ஓர் அம்பு செல்ல வேண்டும். ஓர் உள்ளீட்டிலிருந்து வெவ்வேறு இலக்கு மதிப்புகளுக்கு இரு அம்புகள் செல்லக்கூடாது. இரு உள்ளீடுகள் ஒரே மதிப்பை நோக்கிச் செல்லலாம்.'
      ),
      plan: bilingual(
        'For each relation, count distinct outputs for each input in X. A count of zero or more than one rules out a function with this domain.',
        'ஒவ்வோர் உறவுக்கும் X-இன் ஒவ்வோர் உள்ளீட்டின் வெவ்வேறு வெளியீடுகளை எண்ணுக. எண்ணிக்கை பூச்சியமாகவோ ஒன்றிற்கு அதிகமாகவோ இருந்தால், இந்தச் சார்பகத்துடன் அது சார்பாகாது.'
      ),
      verify: bilingual(
        'In the first arrow diagram 4 has no arrow. In the third, 1 points to both a and b. Only in the second does every input have one arrow, even though −5 and 1 both reach b.',
        'முதல் அம்புக்குறிப் படத்தில் 4-இலிருந்து அம்பு செல்லவில்லை. மூன்றாவதில் 1 என்பது a, b இரண்டையும் அடைகிறது. இரண்டாவதில் மட்டுமே ஒவ்வோர் உள்ளீட்டிற்கும் ஓர் அம்பு உள்ளது. இதில் −5, 1 ஆகிய இரண்டும் b-ஐ அடைவது அனுமதிக்கப்படுகிறது.'
      ),
      stages: [stage([1]), stage([2]), stage([3])],
      working: {
        1: { math: formula(String.raw`4\in X,\quad \{y:(4,y)\in R_1\}=\varnothing`, '4 has no image in R₁.') },
        2: { math: formula(String.raw`-5\mapsto b,\quad 1\mapsto b,\quad 3\mapsto a,\quad 4\mapsto c`, '−5 maps to b, 1 to b, 3 to a, and 4 to c.') },
        3: { math: formula(String.raw`(1,a),(1,b)\in R_3,\quad a\ne b`, 'The input 1 has two distinct images in R₃.') }
      },
      answerMath: {
        en: formula(String.raw`\text{Only }R_2\text{ is a function from }X\text{ to }Y.`, 'Only R₂ is a function from X to Y.'),
        ta: formula(String.raw`X\text{-இலிருந்து }Y\text{-க்கு }R_2\text{ மட்டுமே சார்பு.}`, 'X-இலிருந்து Y-க்கு R₂ மட்டுமே சார்பு.')
      }
    },

    'c10-1-example-1-9': {
      understand: bilingual(
        'The value f(1) is a number. The expression f(x + 1) shifts the input of the rule, while f(x) + f(1) increases the output.',
        'f(1) என்பது ஓர் எண். f(x + 1) என்ற கோவை விதியின் உள்ளீட்டை மாற்றுகிறது. f(x) + f(1) என்ற கோவை வெளியீட்டுடன் ஓர் எண்ணைக் கூட்டுகிறது.'
      ),
      plan: bilingual(
        'Evaluate the number first. For the shifted input, replace both instances of x and expand the square. For the sum, leave the original rule unchanged and add the number found earlier.',
        'முதலில் எண் மதிப்பைக் காண்க. மாறிய உள்ளீட்டுக்கு x தோன்றும் இரு இடங்களிலும் பிரதியிட்டு வர்க்கத்தை விரிக்கவும். கூட்டலுக்கு முதற் கோவையை அப்படியே வைத்துக் கொண்டு முன்பு கண்ட எண்ணைக் கூட்டுக.'
      ),
      verify: bilingual(
        'Completing the square rewrites f(x) as one minus the square of x − 1. This makes f(x + 1) equal to one minus x squared. At x = 1 the shifted-input value is zero, whereas the sum of the two outputs is two.',
        'வர்க்கத்தை நிறைவு செய்தால் f(x) என்பது ஒன்றிலிருந்து x − 1-இன் வர்க்கத்தைக் கழித்த கோவையாகும். இதனால் f(x + 1) என்பது ஒன்றிலிருந்து x-இன் வர்க்கத்தைக் கழித்தது. x = 1 எனில் மாறிய உள்ளீட்டின் மதிப்பு பூச்சியம். ஆனால் இரு வெளியீடுகளின் கூட்டுத்தொகை இரண்டு.'
      ),
      stages: [stage([1]), stage([2]), stage([3])]
    },

    'c10-1-1-unit-q1': {
      understand: bilingual(
        'Equal ordered pairs have equal corresponding coordinates. The first coordinate contains only x and the second contains only y, so the two equations can be solved independently.',
        'சமமான வரிசைச் சோடிகளில் பொருந்தும் ஆயத்தொலைகள் சமம். முதல் ஆயத்தொலையில் x மட்டுமே உள்ளது. இரண்டாம் ஆயத்தொலையில் y மட்டுமே உள்ளது. எனவே இரு சமன்பாடுகளையும் தனித்தனியாகத் தீர்க்கலாம்.'
      ),
      plan: bilingual(
        'Equate the first coordinate to −2 and the second to 5. Move all terms of each equation to one side and use the zero-product property after factoring.',
        'முதல் ஆயத்தொலையை −2-க்கும் இரண்டாம் ஆயத்தொலையை 5-க்கும் சமப்படுத்துக. ஒவ்வொரு சமன்பாட்டின் எல்லா உறுப்புகளையும் ஒரே பக்கத்திற்குக் கொண்டு வருக. காரணிப்படுத்திய பிறகு பெருக்கற்பலன் பூச்சியம் என்ற பண்பைப் பயன்படுத்தவும்.'
      ),
      verify: bilingual(
        'Substituting 1 and 2 into the first coordinate gives −2 in both cases. Substituting 1 and −5 into the second gives 5 in both cases. Either valid x can be combined with either valid y.',
        'முதல் ஆயத்தொலையில் 1, 2 ஆகியவற்றைப் பிரதியிட்டால் இரண்டிற்கும் −2 கிடைக்கும். இரண்டாம் ஆயத்தொலையில் 1, −5 ஆகியவற்றைப் பிரதியிட்டால் இரண்டிற்கும் 5 கிடைக்கும். ஏதேனும் ஒரு பொருந்தும் x-ஐ ஏதேனும் ஒரு பொருந்தும் y-உடன் இணைக்கலாம்.'
      ),
      stages: [stage([0, 1], 2), stage([2, 3], 2)]
    },

    'c10-1-1-unit-q2': {
      understand: bilingual(
        'Both entries of each given pair belong to the same set A. The total number of pairs in A × A tells us how many members A has.',
        'கொடுத்துள்ள ஒவ்வொரு சோடியின் இரு உறுப்புகளும் ஒரே A கணத்தில் உள்ளன. A × A-இல் உள்ள மொத்தச் சோடிகளின் எண்ணிக்கை A-இன் உறுப்பு எண்ணிக்கையைக் காட்டுகிறது.'
      ),
      plan: bilingual(
        'Take the positive square root of 9 to get the number of elements in A. Collect the distinct values occurring in the given pairs. Form the full Cartesian square and remove exactly the two supplied pairs.',
        'A-இன் உறுப்பு எண்ணிக்கைக்காக 9-இன் மிகை வர்க்கமூலத்தைக் காண்க. கொடுத்துள்ள சோடிகளில் வரும் வெவ்வேறு மதிப்புகளைச் சேகரிக்கவும். முழு கார்ட்டீசியன் பெருக்கலை அமைத்துப் பிறகு கொடுக்கப்பட்ட இரு சோடிகளை மட்டும் நீக்குக.'
      ),
      verify: bilingual(
        'There are three pairs beginning with each of −1, 0 and 1 before removal. Removing one from each of the first two groups leaves 2, 2 and 3 pairs, giving seven in total.',
        'நீக்குவதற்கு முன் −1, 0, 1 ஆகிய ஒவ்வொன்றிலும் தொடங்கும் மூன்று சோடிகள் உள்ளன. முதல் இரு குழுக்களிலிருந்தும் தலா ஒன்றை நீக்கினால் 2, 2, 3 சோடிகள் எஞ்சும். மொத்தம் ஏழு.'
      ),
      stages: [stage([0, 1]), stage([2], 2)]
    },

    'c10-1-1-unit-q3': {
      understand: bilingual(
        'The two formulas apply on opposite sides of 1. The branch with the square root includes 1. The assumption a ≥ 0 makes a + 1 at least 1.',
        'இரு கோவைகளும் 1-இன் இரு புறங்களில் பொருந்துகின்றன. வர்க்கமூலப் பகுதியில் 1 சேரும். a ≥ 0 என்ற நிபந்தனையால் a + 1 குறைந்தது 1 ஆகும்.'
      ),
      plan: bilingual(
        'Choose the branch from the input, then evaluate. For a + 1, simplify inside the square root before leaving the result in terms of a.',
        'உள்ளீட்டைப் பார்த்து உரிய பகுதியைத் தேர்ந்தெடுத்துப் பிறகு மதிப்பைக் காண்க. a + 1-க்கு, a-இன் அடிப்படையில் விடையை எழுதுமுன் வர்க்கமூலத்தின் உட்பகுதியைச் சுருக்கவும்.'
      ),
      verify: bilingual(
        'At a = 0, the expression gives zero, agreeing with f(1) from the included endpoint. At a = 2 it gives the same square root as the direct evaluation of f(3).',
        'a = 0 எனில் கோவை பூச்சியத்தைக் கொடுக்கும். சேர்க்கப்பட்ட எல்லை மதிப்பில் f(1)-உம் பூச்சியம். a = 2 எனில் f(3)-ஐ நேரடியாகக் காணும்போது கிடைக்கும் அதே வர்க்கமூலம் கிடைக்கும்.'
      ),
      stages: [stage([0]), stage([1]), stage([2])]
    },

    'c10-1-1-unit-q4': {
      understand: bilingual(
        'Each input is an integer from 9 to 17. Its output is its greatest prime divisor, so different inputs may have the same output.',
        'ஒவ்வோர் உள்ளீடும் 9 முதல் 17 வரையிலான ஒரு முழு எண். அதன் வெளியீடு அதனை வகுக்கும் மிகப் பெரிய பகா எண். எனவே வெவ்வேறு உள்ளீடுகளுக்கு ஒரே வெளியீடு வரலாம்.'
      ),
      plan: bilingual(
        'Factor each composite into primes and keep the largest factor. Each prime input is its own largest prime factor. List the resulting ordered pairs and remove repeated outputs for the range.',
        'ஒவ்வொரு பகு எண்ணையும் பகாக் காரணிகளாகப் பிரித்து மிகப் பெரிய காரணியை எடுத்துக்கொள்ளவும். பகா உள்ளீட்டின் மிகப் பெரிய பகாக் காரணி அதே எண். வரிசைச் சோடிகளைப் பட்டியலிட்டு, வீச்சகத்திற்காக மீண்டும் வரும் வெளியீடுகளை நீக்குக.'
      ),
      verify: bilingual(
        'The inputs 9 and 12 both have largest prime factor 3, and 10 and 15 both have largest prime factor 5. These repeated images explain why nine pairs yield seven distinct range elements.',
        '9, 12 ஆகிய இரு உள்ளீடுகளுக்கும் மிகப் பெரிய பகாக் காரணி 3. 10, 15 ஆகிய இரண்டிற்கும் மிகப் பெரிய பகாக் காரணி 5. இவ்வாறு மீண்டும் வரும் நிழல் உருக்களால் ஒன்பது சோடிகளிலிருந்து ஏழு வெவ்வேறு வீச்சக உறுப்புகள் கிடைக்கின்றன.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3])]
    },

    'c10-1-1-unit-q5': {
      understand: bilingual(
        'The function contains three nested square roots. Each root is real only when the expression immediately underneath it is nonnegative.',
        'சார்பில் ஒன்றுக்குள் ஒன்றாக மூன்று வர்க்கமூலங்கள் உள்ளன. ஒவ்வொரு வர்க்கமூலத்தின் கீழுள்ள கோவை எதிர்மறையற்றதாக இருந்தால் மட்டுமே அது மெய்யெண்ணாகும்.'
      ),
      plan: bilingual(
        'Start with the innermost inequality. On the resulting interval, bound the first square root between zero and one. Subtracting it from one keeps the second radicand nonnegative, and the outer radicand then adds one to a nonnegative root.',
        'மிக உட்புறச் சமனின்மையிலிருந்து தொடங்குக. கிடைக்கும் இடைவெளியில் முதல் வர்க்கமூலம் பூச்சியத்திற்கும் ஒன்றுக்கும் இடையே இருக்கும். ஒன்றிலிருந்து அதைக் கழித்தாலும் இரண்டாம் வர்க்கமூலத்தின் உட்பகுதி எதிர்மறையாகாது. வெளிப்புற உட்பகுதியில் பிறகு எதிர்மறையற்ற வர்க்கமூலத்துடன் ஒன்று சேரும்.'
      ),
      verify: bilingual(
        'At the endpoints −1 and 1 the inner root is zero, so all three roots are defined. At zero the middle root is zero and the outer root is one. Outside the interval, the inner radicand is negative.',
        '−1, 1 என்ற முனைகளில் உட்புற வர்க்கமூலம் பூச்சியம். எனவே மூன்று வர்க்கமூலங்களும் வரையறுக்கப்படுகின்றன. பூச்சியத்தில் நடு வர்க்கமூலம் பூச்சியம், வெளிப்புற வர்க்கமூலம் ஒன்று. இடைவெளிக்கு வெளியே உட்புற வர்க்கமூலத்தின் கீழ் கோவை எதிர்மறை.'
      ),
      stages: [stage([0, 1]), stage([2, 3], 2)]
    },

    'c10-1-1-unit-q6': {
      understand: bilingual(
        'Both bracketings apply h first, g second and f last. Their difference is which pair is grouped before substituting the remaining function.',
        'இரு அடைப்புக்குறி முறைகளிலும் முதலில் h, பிறகு g, இறுதியாக f செயல்படுகின்றன. எஞ்சிய சார்பைப் பிரதியிடுவதற்குமுன் எந்த இரு சார்புகள் சேர்க்கப்படுகின்றன என்பதே வேறுபாடு.'
      ),
      plan: bilingual(
        'Compute f ∘ g and substitute x − 2 into it. Separately compute g ∘ h and square the result using f. Compare the resulting formulas.',
        'f ∘ g-ஐக் கணக்கிட்டு அதில் x − 2-ஐப் பிரதியிடுக. தனியாக g ∘ h-ஐக் கணக்கிட்டு f மூலம் அதன் வெளியீட்டை வர்க்கப்படுத்துக. கிடைக்கும் கோவைகளை ஒப்பிடுக.'
      ),
      verify: bilingual(
        'The operation chain subtracts two, triples the result and then squares it. Squaring the factor 3 gives 9 in both formulas. For example, input 3 gives 9 in either order of grouping.',
        'செயல்முறை இரண்டைக் கழித்து, விடையை மும்மடங்காக்கிப் பிறகு வர்க்கப்படுத்துகிறது. இரு கோவைகளிலும் காரணி 3-ஐ வர்க்கப்படுத்தினால் 9 கிடைக்கும். எடுத்துக்காட்டாக, உள்ளீடு 3-க்கு இரு சேர்ப்பு முறைகளிலும் 9 கிடைக்கிறது.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-1-unit-q7': {
      understand: bilingual(
        'For A × C to be a subset of B × D, every ordered pair in the first product must belong to the second in the same coordinate order.',
        'A × C என்பது B × D-இன் உட்கணமாக இருக்க வேண்டுமெனில், முதல் பெருக்கலின் ஒவ்வொரு சோடியும் அதே ஆயத்தொலை வரிசையில் இரண்டாம் பெருக்கலில் இடம்பெற வேண்டும்.'
      ),
      plan: bilingual(
        'Compare A with B for the first coordinate and C with D for the second. List the four pairs of A × C and check that each still has a permitted first and second coordinate in B × D.',
        'முதல் ஆயத்தொலைக்காக A-ஐ B-உடனும் இரண்டாம் ஆயத்தொலைக்காக C-ஐ D-உடனும் ஒப்பிடுக. A × C-இன் நான்கு சோடிகளைப் பட்டியலிட்டு, ஒவ்வொரு சோடியின் இரு ஆயத்தொலைகளும் B × D-இல் அனுமதிக்கப்படுகின்றனவா எனச் சோதிக்கவும்.'
      ),
      verify: bilingual(
        'The four pairs with first coordinate 1 or 2 and second coordinate 5 or 6 are present in B × D. There are additional pairs such as (3, 7), so the inclusion is proper.',
        'முதல் ஆயத்தொலை 1 அல்லது 2, இரண்டாம் ஆயத்தொலை 5 அல்லது 6 ஆகிய நான்கு சோடிகளும் B × D-இல் உள்ளன. (3, 7) போன்ற கூடுதல் சோடிகள் இருப்பதால் இது தகு உட்கணம்.'
      ),
      stages: [stage([0]), stage([1, 2])]
    },

    'c10-1-1-unit-q8': {
      understand: bilingual(
        'The inner call requires x ≠ −1. The outer call requires f(x) ≠ −1, which imposes a second restriction on the original input.',
        'உட்புறச் செயலுக்கு x ≠ −1 தேவை. வெளிப்புறச் செயலுக்கு f(x) ≠ −1 தேவை. இதனால் தொடக்க உள்ளீட்டுக்கு இன்னொரு நிபந்தனை கிடைக்கிறது.'
      ),
      plan: bilingual(
        'Substitute the full fraction into both places in the outer rule. Write the numerator and denominator separately over x + 1. Then divide, keeping both the original and new restrictions.',
        'வெளிப்புற விதியின் இரு இடங்களிலும் முழுப் பின்னத்தையும் பிரதியிடுக. தொகுதி, பகுதி இரண்டையும் x + 1 என்ற பொதுப் பகுதியுடன் தனித்தனியாக எழுதுக. பிறகு தொடக்க மற்றும் புதிய நிபந்தனைகளை வைத்துக்கொண்டு வகுக்கவும்.'
      ),
      verify: bilingual(
        'Input 1 first gives zero and then −1, agreeing with negative one divided by 1. Input zero first gives −1, which the outer function cannot accept. Input −1 is excluded before either simplification.',
        'உள்ளீடு 1 முதலில் பூச்சியத்தையும் பின்னர் −1-ஐயும் தருகிறது. இது −1-ஐ 1-ஆல் வகுத்ததுடன் பொருந்துகிறது. உள்ளீடு பூச்சியம் முதலில் −1-ஐத் தருகிறது. அதை வெளிப்புறச் சார்பு ஏற்காது. உள்ளீடு −1 ஆரம்பத்திலேயே விலக்கப்படுகிறது.'
      ),
      stages: [stage([0]), stage([1, 2]), stage([3])]
    },

    'c10-1-1-unit-q9': {
      understand: bilingual(
        'Here gg means g applied twice, and gf means g applied after f. The letters are shorthand for compositions.',
        'இங்கு gg என்பது g-ஐ இருமுறை செயல்படுத்துவதைக் குறிக்கிறது. gf என்பது f-க்குப் பிறகு g-ஐச் செயல்படுத்துவதைக் குறிக்கிறது. இவ்வெழுத்துகள் சேர்ப்புகளின் சுருக்கக் குறியீடுகள்.'
      ),
      plan: bilingual(
        'Apply g to one half and apply g again to that value. For the second part, replace the input of g with the complete expression 6x + 8 before simplifying.',
        'ஒரு அரைக்கு g-ஐச் செயல்படுத்திப் பிறகு கிடைத்த மதிப்பிற்கு மீண்டும் g-ஐச் செயல்படுத்துக. இரண்டாம் பகுதிக்கு, சுருக்குமுன் g-இன் உள்ளீட்டில் 6x + 8 என்ற முழுக் கோவையையும் பிரதியிடுக.'
      ),
      verify: bilingual(
        'When the first g gives negative one half, subtracting two gives negative five halves. Dividing by three gives negative five sixths. At x = 0 the second composition takes 0 to 8 and then to 2, agreeing with the simplified expression.',
        'முதல் g எதிர்மறை அரையைக் கொடுக்கும். அதிலிருந்து இரண்டைக் கழித்தால் எதிர்மறை ஐந்து அரைகள் கிடைக்கும். மூன்றால் வகுத்தால் எதிர்மறை ஐந்து ஆறுகள் கிடைக்கும். x = 0 எனில் இரண்டாம் சேர்ப்பில் 0-இலிருந்து 8-உம் பிறகு 2-உம் கிடைக்கின்றன. இது சுருக்கப்பட்ட கோவையுடன் பொருந்துகிறது.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-1-unit-q10': {
      understand: bilingual(
        'The domain is the set of real inputs for which the given formula produces a real result. The two fractions, one square root and one polynomial have different restrictions.',
        'கொடுக்கப்பட்ட கோவை மெய்யெண் வெளியீட்டைக் கொடுக்கும் மெய்யெண் உள்ளீடுகளின் கணமே சார்பகம். இரு பின்னங்கள், ஒரு வர்க்கமூலம், ஒரு பல்லுறுப்புக்கோவை ஆகியவற்றுக்கு வேறுபட்ட நிபந்தனைகள் உள்ளன.'
      ),
      plan: bilingual(
        'For the fractions, exclude exactly the zeros of the denominator. For the square root, require a nonnegative radicand. A polynomial needs neither restriction.',
        'பின்னங்களில் பகுதியைப் பூச்சியமாக்கும் மதிப்புகளை மட்டும் விலக்குக. வர்க்கமூலத்தின் உட்பகுதி எதிர்மறையற்றதாக இருக்க வேண்டும். பல்லுறுப்புக்கோவைக்கு இந்நிபந்தனைகள் இரண்டுமே தேவையில்லை.'
      ),
      verify: bilingual(
        'Input 9 is forbidden only in the first rule. The second denominator is at least one. The third rule includes 2 because the square root of zero exists, but excludes 1. The last rule accepts both negative and positive inputs and zero.',
        'உள்ளீடு 9 முதல் கோவையில் மட்டும் விலக்கப்படுகிறது. இரண்டாம் கோவையின் பகுதி குறைந்தது ஒன்று. பூச்சியத்தின் வர்க்கமூலம் இருப்பதால் மூன்றாம் கோவை 2-ஐச் சேர்த்துக்கொள்கிறது. ஆனால் 1-ஐ விலக்குகிறது. கடைசிக் கோவை எதிர்மறை, நேர்ம மற்றும் பூச்சிய உள்ளீடுகளை ஏற்கிறது.'
      ),
      stages: [stage([0]), stage([1]), stage([2]), stage([3])]
    },

    'c10-1-example-1-12': {
      understand: bilingual(
        'The curves are already given as function graphs. We are checking whether each output has at most one input. A horizontal test line fixes an output.',
        'வளைவரைகள் ஏற்கெனவே சார்பு வரைபடங்களாகக் கொடுக்கப்பட்டுள்ளன. ஒவ்வொரு வெளியீட்டிற்கும் அதிகபட்சம் ஓர் உள்ளீடு உள்ளதா எனச் சோதிக்கிறோம். கிடைமட்டச் சோதனைக் கோடு ஒரு வெளியீட்டை நிலையாக வைத்திருக்கிறது.'
      ),
      plan: bilingual(
        'Slide a horizontal line up and down each panel. A repeated height at distinct horizontal positions disproves one-to-one. For the other panels, check that the graph never revisits a height.',
        'ஒவ்வொரு படத்திலும் ஒரு கிடைமட்டக் கோட்டை மேலும் கீழும் நகர்த்தவும். வேறுபட்ட கிடை இடங்களில் ஒரே உயரம் மீண்டும் வந்தால் அது ஒன்றுக்கொன்றான சார்பு அல்ல. மற்ற படங்களில் வரைபடம் ஏற்கெனவே அடைந்த உயரத்தை மீண்டும் அடைவதில்லையா எனப் பார்க்கவும்.'
      ),
      verify: bilingual(
        'The descending line and increasing curve each pass through a given height at most once. The central curve has two marked points at the same height, P and Q, with different inputs.',
        'இறங்கும் நேர்க்கோடும் ஏறுமுக வளைவரையும் கொடுத்த ஒரு உயரத்தை அதிகபட்சம் ஒருமுறை அடைகின்றன. நடு வளைவரையில் P, Q ஆகியவை ஒரே உயரத்தைக் கொண்ட இரு குறிக்கப்பட்ட புள்ளிகள். அவற்றின் உள்ளீடுகள் வேறுபடுகின்றன.'
      ),
      stages: [stage([1]), stage([2])],
      working: {
        1: { math: formula(String.raw`\bigl|\{x:f(x)=y\}\bigr|\le1`, 'At most one input reaches a given output in these panels.') },
        2: { math: formula(String.raw`y_P=y_Q,\qquad x_P\ne x_Q`, 'The two distinct inputs at P and Q have the same output.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&\text{One-to-one: 1.35(a), 1.35(c)}\\&\text{Not one-to-one: 1.35(b)}\end{aligned}`, 'Fig. 1.35(a) and Fig. 1.35(c) are one-to-one. Fig. 1.35(b) is not.'),
        ta: formula(String.raw`\begin{aligned}&\text{ஒன்றுக்கொன்றானவை: 1.35(i), 1.35(iii)}\\&\text{ஒன்றுக்கொன்றானதல்ல: 1.35(ii)}\end{aligned}`, 'படம் 1.35(i), படம் 1.35(iii) ஒன்றுக்கொன்றான சார்புகள். படம் 1.35(ii) ஒன்றுக்கொன்றானதல்ல.')
      }
    },

    'c10-1-example-1-13': {
      understand: bilingual(
        'Distinct inputs must have distinct images for one-to-one. Onto additionally requires every element of the specified target set B to have a preimage.',
        'ஒன்றுக்கொன்றான சார்பில் வெவ்வேறு உள்ளீடுகளுக்கு வெவ்வேறு நிழல் உருக்கள் வேண்டும். மேல் சார்பில் கொடுக்கப்பட்ட B இலக்குக் கணத்தின் ஒவ்வோர் உறுப்பிற்கும் ஒரு முன் உரு இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Read the images of 1, 2 and 3 from the pairs. Check whether they repeat, then compare their set with all four members of B.',
        '1, 2, 3 ஆகியவற்றின் நிழல் உருக்களைச் சோடிகளிலிருந்து படிக்கவும். அவை மீண்டும் வருகின்றனவா எனச் சோதித்துப் பிறகு அவற்றின் கணத்தை B-இன் நான்கு உறுப்புகளுடனும் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'The three arrows end at different targets 4, 5 and 6. The fourth target 7 receives no arrow. Indeed three inputs cannot cover a four-member target set.',
        'மூன்று அம்புகளும் 4, 5, 6 என்ற வெவ்வேறு இலக்குகளில் முடிகின்றன. நான்காவது இலக்கு 7 எந்த அம்பையும் பெறுவதில்லை. மூன்று உள்ளீடுகளால் நான்கு உறுப்புகள் கொண்ட இலக்குக் கணம் முழுவதையும் அடைய முடியாது.'
      ),
      stages: [stage([1]), stage([2])],
      working: {
        1: { math: formula(String.raw`f(1)=4,\quad f(2)=5,\quad f(3)=6`, 'The images 4, 5 and 6 are distinct.') },
        2: { math: formula(String.raw`7\in B,\quad 7\notin\{f(1),f(2),f(3)\}`, '7 is in B but is not an attained image.') }
      },
      answerMath: {
        en: formula(String.raw`f\text{ is one-to-one and not onto.}`, 'f is one-to-one and not onto.'),
        ta: formula(String.raw`f\text{ ஒன்றுக்கொன்றான சார்பு. மேல் சார்பு அல்ல.}`, 'f ஒன்றுக்கொன்றான சார்பு. மேல் சார்பு அல்ல.')
      }
    },

    'c10-1-example-1-14': {
      understand: bilingual(
        'B is unknown, and f is onto B. Therefore B must be exactly the set of values attained at the five allowed inputs.',
        'B தெரியாத கணம். f என்பது B-க்கு மேல் சார்பு. ஆகவே அனுமதிக்கப்பட்ட ஐந்து உள்ளீடுகளில் கிடைக்கும் மதிப்புகளின் கணமே B.'
      ),
      plan: bilingual(
        'Substitute all five values into the quadratic. Write the distinct outputs only once in B, even when different inputs give the same output.',
        'ஐந்து மதிப்புகளையும் இருபடிக் கோவையில் பிரதியிடுக. வெவ்வேறு உள்ளீடுகளுக்கு ஒரே வெளியீடு கிடைத்தாலும், B-இல் ஒவ்வொரு வேறுபட்ட வெளியீட்டையும் ஒருமுறை மட்டும் எழுதுக.'
      ),
      verify: bilingual(
        'Writing the rule as the product of x and x + 1, plus 1, shows why −1 and 0 both yield 1 and why −2 and 1 both yield 3. The remaining input 2 gives 7.',
        'விதியில் x-ஐ x + 1-ஆல் பெருக்கி 1-ஐக் கூட்டுவதாக எழுதினால், −1, 0 ஆகிய இரண்டிற்கும் ஏன் 1 கிடைக்கிறது என்றும் −2, 1 ஆகியவற்றுக்கு ஏன் 3 கிடைக்கிறது என்றும் தெரியும். எஞ்சிய உள்ளீடு 2, 7-ஐத் தருகிறது.'
      ),
      stages: [stage([1], 2), stage([2])],
      working: {
        2: { math: formula(String.raw`B=\{f(x):x\in A\}=\{1,3,7\}`, 'B equals the range {1, 3, 7}.') }
      }
    },

    'c10-1-example-1-15': {
      understand: bilingual(
        'An image is the output for a known input. A preimage is an input that gives a known output. Both the input and the target sets are the natural numbers here.',
        'தெரிந்த உள்ளீட்டின் வெளியீடு நிழல் உரு. தெரிந்த வெளியீட்டைத் தரும் உள்ளீடு முன் உரு. இங்கு உள்ளீட்டுக் கணமும் இலக்குக் கணமும் இயல் எண்களின் கணம்.'
      ),
      plan: bilingual(
        'Substitute directly for the first three images. To reverse the rule, subtract 2 from the target and divide by 3. Check the resulting numbers are natural and then test whether every natural target can occur.',
        'முதல் மூன்று நிழல் உருக்களுக்கு நேரடியாகப் பிரதியிடுக. விதியைத் திருப்ப இலக்கு மதிப்பிலிருந்து 2-ஐக் கழித்து 3-ஆல் வகுக்கவும். கிடைத்த எண்கள் இயல் எண்களா என்றும், ஒவ்வோர் இயல் எண் இலக்கும் கிடைக்குமா என்றும் சோதிக்கவும்.'
      ),
      verify: bilingual(
        'The inputs 9 and 17 yield 29 and 53. Consecutive permitted inputs give outputs differing by 3, and output 4 would require two thirds as input. Hence outputs are distinct but the target set is not fully reached.',
        '9, 17 என்ற உள்ளீடுகள் 29, 53-ஐத் தருகின்றன. அடுத்தடுத்த இயல் எண் உள்ளீடுகளுக்கு வெளியீடுகள் 3 அளவு வேறுபடும். வெளியீடு 4 கிடைக்க மூன்றில் இரண்டு உள்ளீடாக வேண்டும். எனவே வெளியீடுகள் வேறுபடுகின்றன. ஆனால் இலக்குக் கணம் முழுவதும் அடையப்படுவதில்லை.'
      ),
      stages: [stage([1]), stage([2], 2), stage([3], 2)],
      historicalMarks: 5,
      working: {
        3: { math: formula(String.raw`\begin{aligned}f(x_1)=f(x_2)&\implies 3x_1+2=3x_2+2\\&\implies x_1=x_2\\\{f(x):x\in\mathbb{N}\}&=\{5,8,11,14,\dots\}\subsetneq\mathbb{N}\end{aligned}`, 'Equal outputs give equal inputs. The range is a proper subset of the natural numbers.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&\text{(i) }5,8,11\quad\text{(ii) }9,17\\&\text{(iii) }f\text{ is one-to-one and into.}\end{aligned}`, '(i) Images: 5, 8 and 11. (ii) Preimages: 9 and 17. (iii) One-to-one and into.'),
        ta: formula(String.raw`\begin{aligned}&\text{(i) }5,8,11\quad\text{(ii) }9,17\\&\text{(iii) }f\text{ ஒன்றுக்கொன்றான உட்சார்பு.}\end{aligned}`, '(i) நிழல் உருக்கள் 5, 8, 11. (ii) முன் உருக்கள் 9, 17. (iii) ஒன்றுக்கொன்றான உட்சார்பு.')
      }
    },

    'c10-1-example-1-16': {
      understand: bilingual(
        'The model takes thigh-bone length b in centimetres and produces an estimated height in centimetres. The coefficient 2.47 is positive, so changing b changes the modeled output.',
        'இந்த மாதிரி தொடை எலும்பின் நீளம் b-ஐச் சென்டிமீட்டரில் உள்ளீடாகப் பெற்று, உயர மதிப்பீட்டைச் சென்டிமீட்டரில் தருகிறது. 2.47 என்னும் கெழு நேர்மம் என்பதால் b மாறினால் மாதிரி வெளியீடும் மாறுகிறது.'
      ),
      plan: bilingual(
        'Set two heights equal to prove the corresponding lengths must agree. For the forward calculation, replace b with 50. For the reverse calculation, subtract the intercept from the given height and divide by 2.47.',
        'பொருந்தும் நீளங்கள் சமம் எனக் காட்ட இரு உயரங்களைச் சமப்படுத்துக. நேரடிக் கணக்கில் b-க்கு 50-ஐப் பிரதியிடுக. மறு கணக்கில் கொடுத்துள்ள உயரத்திலிருந்து வெட்டுத்துண்டைக் கழித்து 2.47-ஆல் வகுக்கவும்.'
      ),
      verify: bilingual(
        'Multiplying 38 by 2.47 yields 93.86. Adding 54.10 gives 147.96 cm, the height in the reverse problem. This checks the inverse calculation within the supplied model.',
        '38-ஐ 2.47-ஆல் பெருக்கினால் 93.86 கிடைக்கும். 54.10-ஐக் கூட்டினால் மறு கணக்கில் கொடுத்துள்ள 147.96 செ.மீ உயரம் கிடைக்கும். கொடுத்த மாதிரிக்குள் மறு கணக்கை இது சரிபார்க்கிறது.'
      ),
      stages: [stage([1], 2), stage([2]), stage([3], 2)],
      working: {
        1: { math: formula(String.raw`\begin{aligned}h(b_1)=h(b_2)&\implies 2.47b_1+54.10=2.47b_2+54.10\\&\implies 2.47b_1=2.47b_2\\&\implies b_1=b_2\end{aligned}`, 'Equal heights in the model imply equal lengths.') },
        2: { mathTa: formula(String.raw`\begin{aligned}h(50)&=2.47(50)+54.10\\&=123.50+54.10=177.6\,\text{செ.மீ.}\end{aligned}`, 'h(50) = 177.6 செ.மீ.') },
        3: { mathTa: formula(String.raw`\begin{aligned}2.47b+54.10&=147.96\\2.47b&=93.86\\b&=\dfrac{93.86}{2.47}=38\,\text{செ.மீ.}\end{aligned}`, 'தொடை எலும்பின் நீளம் 38 செ.மீ.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&h\text{ is one-to-one.}\\&h(50)=177.6\,\text{cm},\quad b=38\,\text{cm}.\end{aligned}`, 'h is one-to-one. Height = 177.6 cm. Length = 38 cm.'),
        ta: formula(String.raw`\begin{aligned}&h\text{ ஒன்றுக்கொன்றான சார்பு.}\\&h(50)=177.6\,\text{செ.மீ.},\quad b=38\,\text{செ.மீ.}\end{aligned}`, 'h ஒன்றுக்கொன்றான சார்பு. உயரம் = 177.6 செ.மீ. நீளம் = 38 செ.மீ.')
      }
    },

    'c10-1-example-1-17': {
      understand: bilingual(
        'In the first pair the input is unknown but the output is 4. In the second pair the input is 1 and the output is unknown.',
        'முதல் சோடியில் உள்ளீடு தெரியாது. வெளியீடு 4. இரண்டாம் சோடியில் உள்ளீடு 1. வெளியீடு தெரியாது.'
      ),
      plan: bilingual(
        'Use the output 4 to set up a linear equation for a. Then evaluate the function at 1 to find b.',
        'வெளியீடு 4-ஐக் கொண்டு a-க்கான நேரிய சமன்பாட்டை அமைக்கவும். பிறகு 1-இல் சார்பின் மதிப்பைக் கண்டு b-ஐக் காண்க.'
      ),
      verify: bilingual(
        'The rule sends 3 to 9 − 5 = 4 and sends 1 to 3 − 5 = −2. The resulting pairs are therefore both in the function.',
        'விதி 3-க்கு 9 − 5 = 4-ஐயும் 1-க்கு 3 − 5 = −2-ஐயும் தருகிறது. எனவே கிடைத்த இரு சோடிகளும் சார்பில் இடம்பெறுகின்றன.'
      ),
      stages: [stage([1]), stage([2])]
    },

    'c10-1-example-1-18': {
      understand: bilingual(
        'The formulas partition the real line into three intervals. The sign beside a boundary tells which interval owns that input. In particular, −2 belongs to the middle interval.',
        'மூன்று கோவைகள் மெய்யெண் கோட்டை மூன்று இடைவெளிகளாகப் பிரிக்கின்றன. எல்லை மதிப்பின் அருகிலுள்ள குறி அந்த உள்ளீடு எந்த இடைவெளியில் உள்ளது எனக் காட்டுகிறது. குறிப்பாக −2 நடு இடைவெளியில் உள்ளது.'
      ),
      plan: bilingual(
        'Locate the four different inputs before evaluating. Reuse f(4) and f(1) when forming the sum and fraction. Check f(−3) separately because it is the denominator.',
        'நான்கு வெவ்வேறு உள்ளீடுகளும் எங்கு உள்ளன எனக் கண்ட பிறகு மதிப்பிடுக. கூட்டுத்தொகையிலும் பின்னத்திலும் f(4), f(1) மதிப்புகளை மீண்டும் பயன்படுத்துக. f(−3) பகுதியாக இருப்பதால் அதைத் தனியாகச் சோதிக்கவும்.'
      ),
      verify: bilingual(
        'The left formula would incorrectly give 3 at the excluded endpoint −2. The middle formula gives 2 there. In part (iv) the denominator is 1, so the fraction has the same value as its numerator −31.',
        'விலக்கப்பட்ட எல்லை −2-இல் இடப்புறக் கோவையைப் பயன்படுத்தினால் தவறாக 3 கிடைக்கும். நடுக் கோவை அங்கு 2-ஐத் தருகிறது. பகுதி (iv)-இல் பகுதி 1. எனவே பின்னத்தின் மதிப்பு அதன் தொகுதியான −31-க்கு சமம்.'
      ),
      stages: [stage([1], 2), stage([2]), stage([3], 2)]
    },

    'c10-1-example-1-19': {
      understand: bilingual(
        'The two compositions apply the same rules in opposite orders. In one, squaring happens before doubling and adding. In the other, doubling and adding happens before squaring.',
        'இரு சேர்ப்புகளும் அதே விதிகளை எதிர் வரிசையில் பயன்படுத்துகின்றன. ஒன்றில் இருமடங்காக்கிக் கூட்டுவதற்கு முன் வர்க்கப்படுத்துதல் நடக்கும். மற்றொன்றில் வர்க்கப்படுத்துவதற்கு முன் இருமடங்காக்கிக் கூட்டுதல் நடக்கும்.'
      ),
      plan: bilingual(
        'For each composition, replace the outer function’s input with the full expression from the inner function. Keep the binomial in brackets while squaring in the second order.',
        'ஒவ்வொரு சேர்ப்பிலும் வெளிப்புறச் சார்பின் உள்ளீட்டில் உட்புறச் சார்பின் முழுக் கோவையையும் பிரதியிடுக. இரண்டாம் வரிசையில் ஈருறுப்புக் கோவையை அடைப்புக்குறிக்குள் வைத்து வர்க்கப்படுத்துக.'
      ),
      verify: bilingual(
        'At x = 0, applying g then f produces −3, while applying f then g produces −1. The respective constant terms in the two simplified expressions match these results.',
        'x = 0 எனில் முதலில் g, பிறகு f செயல்பட்டால் −3 கிடைக்கும். முதலில் f, பிறகு g செயல்பட்டால் −1 கிடைக்கும். சுருக்கப்பட்ட இரு கோவைகளின் மாறிலி உறுப்புகளும் முறையே இம்முடிவுகளுடன் பொருந்துகின்றன.'
      ),
      stages: [stage([1]), stage([2])],
      historicalMarks: 2
    },

    'c10-1-example-1-20': {
      understand: bilingual(
        'The expression carries out two operations. It computes a quadratic from x and then takes a square root. The square root acts only when its input is nonnegative.',
        'கோவை இரு செயல்களைச் செய்கிறது. x-இலிருந்து இருபடிக் கோவையைக் கணக்கிட்டுப் பிறகு வர்க்கமூலம் காண்கிறது. உள்ளீடு எதிர்மறையற்றதாக இருந்தால் மட்டுமே மெய் வர்க்கமூலம் கிடைக்கும்.'
      ),
      plan: bilingual(
        'Name the quadratic the inner rule and the square root the outer rule. Compose in that order. Factor the quadratic to determine which inputs the inner rule can pass to the square root.',
        'இருபடிக் கோவையை உட்புற விதியாகவும் வர்க்கமூலத்தை வெளிப்புற விதியாகவும் பெயரிடுக. அந்த வரிசையில் சேர்க்கவும். வர்க்கமூலத்திற்கு எந்த உள்ளீடுகள் அனுப்பப்படலாம் என்பதை அறிய இருபடிக் கோவையைக் காரணிப்படுத்துக.'
      ),
      verify: bilingual(
        'The quadratic has roots at 1 and three halves, so the composition gives zero at both endpoints. At x = 0 the radicand is 3. Between the two roots the factors have opposite signs, and the real square root is undefined.',
        'இருபடிக் கோவையின் மூலங்கள் 1 மற்றும் மூன்று அரைகள். எனவே இரு முனைகளிலும் சேர்ப்பு பூச்சியத்தைத் தருகிறது. x = 0-இல் வர்க்கமூலத்தின் உட்பகுதி 3. இரு மூலங்களுக்கு இடையே காரணிகளின் குறிகள் எதிராக இருப்பதால் மெய் வர்க்கமூலம் வரையறுக்கப்படவில்லை.'
      ),
      stages: [stage([1]), stage([2]), stage([3])],
      working: {
        1: { math: formula(String.raw`f_2(x)=2x^2-5x+3,\qquad f_1(t)=\sqrt{t}\quad(t\ge0)`, 'The inner rule is the quadratic and the outer rule is the square root on nonnegative inputs.') },
        3: {
          ...bilingual('Factor the inner expression and find where its factors have a nonnegative product.',
            'உட்புறக் கோவையைக் காரணிப்படுத்தி, காரணிகளின் பெருக்கற்பலன் எதிர்மறையற்ற இடங்களைக் காண்க.'),
          math: formula(String.raw`\begin{aligned}2x^2-5x+3&=(x-1)(2x-3)\\(x-1)(2x-3)\ge0&\iff x\le1\;\text{or}\;x\ge\dfrac32\end{aligned}`, 'The domain is x at most 1 or at least three halves.'),
          mathTa: formula(String.raw`\begin{aligned}2x^2-5x+3&=(x-1)(2x-3)\\(x-1)(2x-3)\ge0&\iff x\le1\;\text{அல்லது}\;x\ge\dfrac32\end{aligned}`, 'சார்பகம்: x அதிகபட்சம் 1 அல்லது குறைந்தது மூன்று அரைகள்.')
        }
      }
    },

    'c10-1-example-1-21': {
      understand: bilingual(
        'The letter k is a constant. The equality of compositions is a statement about every x, so the two linear formulas must agree in both slope and constant term.',
        'k ஒரு மாறிலி. சேர்ப்புகளின் சமத்துவம் ஒவ்வொரு x மதிப்பிற்கும் பொருந்தும். எனவே இரண்டு நேரிய கோவைகளின் சாய்வும் மாறிலி உறுப்பும் பொருந்த வேண்டும்.'
      ),
      plan: bilingual(
        'Compute both compositions before solving. Each has coefficient 6 on x, so only the two constant expressions need to match.',
        'தீர்க்குமுன் இரு சேர்ப்புகளையும் கணக்கிடுக. இரண்டிலும் x-இன் கெழு 6. எனவே மாறிலிக் கோவைகள் மட்டும் சமமாக வேண்டும்.'
      ),
      verify: bilingual(
        'When k = −1, the first constant is 3 times −1 minus 2, and the second is −4 plus −1. Both are −5, so the two functions agree everywhere.',
        'k = −1 எனில் முதல் மாறிலி −1-இன் மும்மடங்கிலிருந்து 2-ஐக் கழித்தது. இரண்டாவது −4 உடன் −1-ஐக் கூட்டியது. இரண்டும் −5. எனவே இரு சார்புகளும் எல்லா உள்ளீடுகளிலும் பொருந்துகின்றன.'
      ),
      stages: [stage([1, 2]), stage([3])],
      historicalMarks: 2
    },

    'c10-1-example-1-22': {
      understand: bilingual(
        'The repeated rule doubles its input and subtracts 1, then does the same to the resulting value. Only the final output is required to be 5.',
        'மீண்டும் செயல்படும் விதி உள்ளீட்டை இருமடங்காக்கி 1-ஐக் கழிக்கிறது. பிறகு கிடைத்த மதிப்பிற்கு அதையே செய்கிறது. இறுதி வெளியீடு மட்டும் 5 ஆக வேண்டும்.'
      ),
      plan: bilingual(
        'Substitute the first result into the rule again, keeping it in brackets. Simplify the whole expression and solve the linear equation.',
        'முதலில் கிடைத்த மதிப்பை அடைப்புக்குறிக்குள் வைத்தே விதியில் மீண்டும் பிரதியிடுக. முழுக் கோவையையும் சுருக்கி நேரிய சமன்பாட்டைத் தீர்க்கவும்.'
      ),
      verify: bilingual(
        'Starting at 2 gives 3 after one application and 5 after the second. The simplified equation has nonzero coefficient 4, so no other input can give this result.',
        '2-இலிருந்து தொடங்கினால் முதல் செயலுக்குப் பிறகு 3, இரண்டாம் செயலுக்குப் பிறகு 5 கிடைக்கிறது. சுருக்கிய சமன்பாட்டில் பூச்சியமற்ற கெழு 4 உள்ளது. எனவே வேறு உள்ளீடு இம்முடிவைக் கொடுக்க முடியாது.'
      ),
      stages: [stage([1]), stage([2])],
      historicalMarks: 2
    },

    'c10-1-example-1-23': {
      understand: bilingual(
        'The outer rule is f and the first rule applied is h on both sides. The brackets only decide whether f is grouped with g or g with h before the final substitution.',
        'இரு பக்கங்களிலும் வெளிப்புற விதி f. முதலில் செயல்படும் விதி h. இறுதிப் பிரதியீட்டிற்கு முன் f உடன் g சேருமா அல்லது g உடன் h சேருமா என்பதை மட்டும் அடைப்புக்குறிகள் தீர்மானிக்கின்றன.'
      ),
      plan: bilingual(
        'Work out the two grouped pairs separately. Then substitute h into the first pair and substitute the second pair into f. Expand and compare both the constant and linear terms.',
        'அடைப்புக்குறியிலுள்ள இரு சேர்ப்புகளையும் தனித்தனியாகக் கணக்கிடுக. பிறகு முதல் சேர்ப்பில் h-ஐப் பிரதியிடுக. இரண்டாம் சேர்ப்பை f-இல் பிரதியிடுக. விரித்து மாறிலி, நேரிய உறுப்புகள் இரண்டையும் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'The chain triples the input, doubles it with a negative sign and adds 1, then doubles that result and adds 3. The net coefficient is −12 and the net constant is 5, independent of grouping.',
        'செயல்முறை உள்ளீட்டை மும்மடங்காக்கிப் பிறகு எதிர்க் குறியுடன் இருமடங்காக்கி 1-ஐக் கூட்டுகிறது. கடைசியில் அந்த மதிப்பை இருமடங்காக்கி 3-ஐக் கூட்டுகிறது. சேர்ப்பு முறை எதுவாயினும் மொத்தக் கெழு −12, மாறிலி 5.'
      ),
      stages: [stage([1], 2), stage([2, 3], 2)],
      working: {
        1: { math: formula(String.raw`\begin{aligned}(f\circ g)(x)&=2(1-2x)+3=5-4x\\((f\circ g)\circ h)(x)&=(f\circ g)(3x)\\&=5-4(3x)=5-12x\end{aligned}`, 'The f after g rule is 5 − 4x. Applying it to 3x gives 5 − 12x.') },
        2: { math: formula(String.raw`\begin{aligned}(g\circ h)(x)&=1-2(3x)=1-6x\\(f\circ(g\circ h))(x)&=f(1-6x)\\&=2(1-6x)+3=5-12x\end{aligned}`, 'The g after h rule is 1 − 6x. Applying f gives 5 − 12x.') }
      }
    },

    'c10-1-example-1-24': {
      understand: bilingual(
        'Read each composition from right to left. The first expression applies f twice then g, while the second applies g twice then f.',
        'ஒவ்வொரு சேர்ப்பையும் வலமிருந்து இடமாகப் படிக்கவும். முதல் கோவையில் f இருமுறையும் பிறகு g-உம் செயல்படுகின்றன. இரண்டாம் கோவையில் g இருமுறையும் பிறகு f-உம் செயல்படுகின்றன.'
      ),
      plan: bilingual(
        'Compute the two chains independently. Equate their simplified linear expressions and bring the terms in x to one side.',
        'இரு செயல்முறைகளையும் தனித்தனியாகக் கணக்கிடுக. சுருக்கிய நேரிய கோவைகளைச் சமப்படுத்தி x உள்ள உறுப்புகளை ஒரே பக்கத்திற்குக் கொண்டு வருக.'
      ),
      verify: bilingual(
        'At input 2 the first chain gives 7, then 22, then 25. The second gives 5, then 8, then 25. Both final outputs match at that input.',
        'உள்ளீடு 2 எனில் முதல் செயல்முறை 7, பிறகு 22, பிறகு 25 ஆகியவற்றைக் கொடுக்கிறது. இரண்டாவது 5, பிறகு 8, பிறகு 25 ஆகியவற்றைக் கொடுக்கிறது. அந்த உள்ளீட்டில் இரு இறுதி வெளியீடுகளும் பொருந்துகின்றன.'
      ),
      stages: [stage([1]), stage([2]), stage([3])]
    },

    'c10-1-example-1-4': {
      understand: bilingual(
        'A relation from A to B is a set of ordered pairs with first coordinates from A and second coordinates from B. One pair outside the product rejects an entire proposed relation.',
        'A-இலிருந்து B-க்கான உறவு என்பது முதல் ஆயத்தொலை A-இலிருந்தும் இரண்டாம் ஆயத்தொலை B-இலிருந்தும் வரும் வரிசைச் சோடிகளின் கணம். பெருக்கலுக்கு வெளியே ஒரு சோடி இருந்தாலே அந்தக் கணம் உறவாகாது.'
      ),
      plan: bilingual(
        'Form the Cartesian product or test coordinate membership directly. In particular, check whether outputs 12, 8 and 11 belong to B, rather than to A.',
        'கார்ட்டீசியன் பெருக்கலை அமைக்கவும் அல்லது ஒவ்வோர் ஆயத்தொலையும் உரிய கணத்தில் உள்ளதா என நேரடியாகச் சோதிக்கவும். குறிப்பாக வெளியீடுகள் 12, 8, 11 ஆகியவை B-இல் உள்ளனவா எனப் பார்க்கவும்.'
      ),
      verify: bilingual(
        'All four second coordinates of R₁ are allowed by B. R₂ fails at (4, 12). R₃ fails at (7, 8), even though 8 belongs to A, because it is in the second position.',
        'R₁-இன் நான்கு இரண்டாம் ஆயத்தொலைகளும் B-இல் உள்ளன. (4, 12) காரணமாக R₂ பொருந்தாது. (7, 8) காரணமாக R₃ பொருந்தாது. 8 என்பது A-இல் இருந்தாலும் இச்சோடியில் இரண்டாம் இடத்தில் உள்ளது.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3])],
      working: {
        0: bilingual('List the possible pairs in A × B.', 'A × B-இல் சாத்தியமான சோடிகளைப் பட்டியலிடுக.'),
        1: { math: formula(String.raw`R_1\subseteq A\times B`, 'R₁ ⊆ A × B') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&\text{Relation: }R_1\\&\text{Neither }R_2\text{ nor }R_3\text{ is a relation.}\end{aligned}`, 'R₁ is a relation from A to B. R₂ and R₃ are not.'),
        ta: formula(String.raw`\begin{aligned}&\text{உறவு: }R_1\\&R_2,\ R_3\text{ ஆகியவை உறவுகள் அல்ல.}\end{aligned}`, 'R₁ என்பது A-இலிருந்து B-க்கான உறவு. R₂, R₃ ஆகியவை உறவுகள் அல்ல.')
      }
    },

    'c10-1-example-1-5': {
      understand: bilingual(
        'Each arrow starts at an element of P and ends at an element of Q. A set-builder form names a rule. A roster form lists the pairs. The domain and range list only coordinates that actually occur.',
        'ஒவ்வோர் அம்பும் P-இன் ஓர் உறுப்பில் தொடங்கி Q-இன் ஓர் உறுப்பில் முடிகிறது. கணக்கட்டமைப்பு முறை ஒரு விதியைக் குறிப்பிடுகிறது. பட்டியல் முறை சோடிகளை எழுதுகிறது. உண்மையில் இடம்பெறும் ஆயத்தொலைகள் மட்டுமே சார்பகத்திலும் வீச்சகத்திலும் சேரும்.'
      ),
      plan: bilingual(
        'Subtract the arrow target from its starting value for each arrow. This gives the pattern, which must still use the given sets P and Q. Then read the pairs and collect distinct coordinates.',
        'ஒவ்வோர் அம்பின் தொடக்க மதிப்பிலிருந்தும் அதன் இலக்கைக் கழிக்கவும். இதனால் ஒரு முறை கிடைக்கும். அந்த விதியிலும் கொடுத்துள்ள P, Q கணங்களையே பயன்படுத்த வேண்டும். பிறகு சோடிகளைப் படித்து வெவ்வேறு ஆயத்தொலைகளைத் தொகுக்கவும்.'
      ),
      verify: bilingual(
        'The rule gives 3, 4 and 5 from 5, 6 and 7 respectively. If applied to 8 it would give 6, which lies outside Q. The absence of an arrow from 8 agrees with the set-builder restriction.',
        'விதி 5, 6, 7 ஆகியவற்றிற்கு முறையே 3, 4, 5-ஐக் கொடுக்கிறது. 8-க்குப் பயன்படுத்தினால் 6 கிடைக்கும். 6 என்பது Q-க்கு வெளியே உள்ளது. 8-இலிருந்து அம்பு இல்லாதது கணக்கட்டமைப்பின் நிபந்தனையுடன் பொருந்துகிறது.'
      ),
      stages: [stage([0, 1]), stage([2]), stage([3])],
      working: {
        0: bilingual('Read the three arrows and their common difference.', 'மூன்று அம்புகளையும் அவற்றின் பொது வித்தியாசத்தையும் படிக்கவும்.'),
        3: {
          mathTa: formula(String.raw`\begin{aligned}\text{சார்பகம்}&=\{5,6,7\}\\\text{வீச்சகம்}&=\{3,4,5\}\end{aligned}`, 'சார்பகம் = {5, 6, 7}. வீச்சகம் = {3, 4, 5}.')
        }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}R&=\{(x,y)\mid y=x-2,\ x\in P,\ y\in Q\}\\R&=\{(5,3),(6,4),(7,5)\}\\\text{Domain}&=\{5,6,7\}\\\text{Range}&=\{3,4,5\}\end{aligned}`, 'R consists of pairs with y = x − 2, x in P and y in Q. The pairs are (5, 3), (6, 4), (7, 5). Domain = {5, 6, 7}. Range = {3, 4, 5}.'),
        ta: formula(String.raw`\begin{aligned}R&=\{(x,y)\mid y=x-2,\ x\in P,\ y\in Q\}\\R&=\{(5,3),(6,4),(7,5)\}\\\text{சார்பகம்}&=\{5,6,7\}\\\text{வீச்சகம்}&=\{3,4,5\}\end{aligned}`, 'y = x − 2, x என்பது P-இல், y என்பது Q-இல் உள்ள சோடிகள் R-இல் உள்ளன. சோடிகள் (5, 3), (6, 4), (7, 5). சார்பகம் = {5, 6, 7}. வீச்சகம் = {3, 4, 5}.')
      }
    },

    'c10-1-example-1-6': {
      understand: bilingual(
        'A function must assign each member of X exactly one output in Y. The codomain is all of Y, while the range includes only the outputs listed in the relation.',
        'X-இன் ஒவ்வோர் உறுப்புக்கும் Y-இல் ஒரே ஒரு வெளியீட்டைச் சார்பு கொடுக்க வேண்டும். துணைச் சார்பகம் Y முழுவதும். உறவில் பட்டியலிடப்பட்ட வெளியீடுகள் மட்டுமே வீச்சகத்தில் இடம்பெறும்.'
      ),
      plan: bilingual(
        'Read the first coordinates to check that X is covered exactly once. Then collect the second coordinates separately and compare them with Y.',
        'X-இன் ஒவ்வோர் உறுப்பும் ஒருமுறை இடம்பெறுகிறதா என முதல் ஆயத்தொலைகளைப் படிக்கவும். பிறகு இரண்டாம் ஆயத்தொலைகளைத் தனியாகத் தொகுத்து Y-உடன் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'The diagram has one outgoing arrow from each of 1, 2, 3 and 4. It has no incoming arrow at 10. That explains why 10 is in the codomain but not in the range.',
        'படத்தில் 1, 2, 3, 4 ஆகிய ஒவ்வொன்றிலிருந்தும் ஓர் அம்பு செல்கிறது. 10-ஐ எந்த அம்பும் வந்தடையவில்லை. எனவே 10 துணைச் சார்பகத்தில் இருந்தாலும் வீச்சகத்தில் இல்லை.'
      ),
      stages: [stage([0, 1]), stage([2], 2)],
      working: {
        0: bilingual('Read the pairs as mappings from X to Y.', 'சோடிகளை X-இலிருந்து Y-க்கான பொருத்தங்களாகப் படிக்கவும்.'),
        1: { math: formula(String.raw`\forall x\in X,\quad \exists!\,y\in Y:\ (x,y)\in R`, 'Every input has exactly one output in Y.') },
        2: { mathTa: formula(String.raw`\begin{aligned}\text{சார்பகம்}&=\{1,2,3,4\}\\\text{துணைச் சார்பகம்}&=\{2,4,6,8,10\}\\\text{வீச்சகம்}&=\{2,4,6,8\}\end{aligned}`, 'சார்பகம் = {1, 2, 3, 4}. துணைச் சார்பகம் = {2, 4, 6, 8, 10}. வீச்சகம் = {2, 4, 6, 8}.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&R\text{ is a function.}\\\text{Domain}&=\{1,2,3,4\}\\\text{Codomain}&=\{2,4,6,8,10\}\\\text{Range}&=\{2,4,6,8\}\end{aligned}`, 'R is a function. Domain = {1, 2, 3, 4}. Codomain = {2, 4, 6, 8, 10}. Range = {2, 4, 6, 8}.'),
        ta: formula(String.raw`\begin{aligned}&R\text{ ஒரு சார்பு.}\\\text{சார்பகம்}&=\{1,2,3,4\}\\\text{துணைச் சார்பகம்}&=\{2,4,6,8,10\}\\\text{வீச்சகம்}&=\{2,4,6,8\}\end{aligned}`, 'R ஒரு சார்பு. சார்பகம் = {1, 2, 3, 4}. துணைச் சார்பகம் = {2, 4, 6, 8, 10}. வீச்சகம் = {2, 4, 6, 8}.')
      }
    },

    'c10-1-example-1-7': {
      understand: bilingual(
        'The domain contains four real inputs, including negative values and zero. Each ordered pair must record its input first and the value of the rule second.',
        'சார்பகத்தில் எதிர்மறை மதிப்புகள் மற்றும் பூச்சியம் உட்பட நான்கு மெய்யெண் உள்ளீடுகள் உள்ளன. ஒவ்வொரு சோடியிலும் உள்ளீட்டை முதலிலும் விதியின் மதிப்பை இரண்டாவதாகவும் எழுத வேண்டும்.'
      ),
      plan: bilingual(
        'Substitute each input into the squared term, using brackets for negative numbers, and then subtract 2. Determine whether every allowed input appears exactly once.',
        'எதிர்மறை எண்களுக்கு அடைப்புக்குறிகளைப் பயன்படுத்தி ஒவ்வோர் உள்ளீட்டையும் வர்க்க உறுப்பில் பிரதியிட்டு 2-ஐக் கழிக்கவும். அனுமதிக்கப்பட்ட ஒவ்வோர் உள்ளீடும் ஒருமுறை மட்டுமே தோன்றுகிறதா எனக் காண்க.'
      ),
      verify: bilingual(
        'Adding 2 to the second coordinates gives 4, 1, 0 and 9, which are the squares of the respective first coordinates. Each input has one real output.',
        'இரண்டாம் ஆயத்தொலைகளுடன் 2-ஐக் கூட்டினால் 4, 1, 0, 9 கிடைக்கும். அவை பொருந்தும் முதல் ஆயத்தொலைகளின் வர்க்கங்கள். ஒவ்வோர் உள்ளீட்டிற்கும் ஒரு மெய்யெண் வெளியீடு கிடைக்கிறது.'
      ),
      stages: [stage([1, 2], 2), stage([3])],
      working: {
        3: { math: formula(String.raw`\forall x\in X,\quad \exists!\,y\in\mathbb{R}:\ y=x^2-2`, 'Each input has exactly one real-valued output.') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}f&=\{(-2,2),(-1,-1),(0,-2),(3,7)\}\\&f\text{ is a function.}\end{aligned}`, 'f = {(−2, 2), (−1, −1), (0, −2), (3, 7)}. f is a function.'),
        ta: formula(String.raw`\begin{aligned}f&=\{(-2,2),(-1,-1),(0,-2),(3,7)\}\\&f\text{ ஒரு சார்பு.}\end{aligned}`, 'f = {(−2, 2), (−1, −1), (0, −2), (3, 7)}. f ஒரு சார்பு.')
      }
    },

    'c10-1-example-1-8': {
      understand: bilingual(
        'An arrow from each allowed input is required, and no allowed input may have two distinct arrows to different target values. Two inputs may point to the same value.',
        'அனுமதிக்கப்பட்ட ஒவ்வோர் உள்ளீட்டிலிருந்தும் ஓர் அம்பு செல்ல வேண்டும். ஓர் உள்ளீட்டிலிருந்து வெவ்வேறு இலக்கு மதிப்புகளுக்கு இரு அம்புகள் செல்லக்கூடாது. இரு உள்ளீடுகள் ஒரே மதிப்பை நோக்கிச் செல்லலாம்.'
      ),
      plan: bilingual(
        'For each relation, count distinct outputs for each input in X. A count of zero or more than one rules out a function with this domain.',
        'ஒவ்வோர் உறவுக்கும் X-இன் ஒவ்வோர் உள்ளீட்டின் வெவ்வேறு வெளியீடுகளை எண்ணுக. எண்ணிக்கை பூச்சியமாகவோ ஒன்றிற்கு அதிகமாகவோ இருந்தால், இந்தச் சார்பகத்துடன் அது சார்பாகாது.'
      ),
      verify: bilingual(
        'In the first arrow diagram 4 has no arrow. In the third, 1 points to both a and b. Only in the second does every input have one arrow, even though −5 and 1 both reach b.',
        'முதல் அம்புக்குறிப் படத்தில் 4-இலிருந்து அம்பு செல்லவில்லை. மூன்றாவதில் 1 என்பது a, b இரண்டையும் அடைகிறது. இரண்டாவதில் மட்டுமே ஒவ்வோர் உள்ளீட்டிற்கும் ஓர் அம்பு உள்ளது. இதில் −5, 1 ஆகிய இரண்டும் b-ஐ அடைவது அனுமதிக்கப்படுகிறது.'
      ),
      stages: [stage([1]), stage([2]), stage([3])],
      working: {
        1: { math: formula(String.raw`4\in X,\quad \{y:(4,y)\in R_1\}=\varnothing`, '4 has no image in R₁.') },
        2: { math: formula(String.raw`-5\mapsto b,\quad 1\mapsto b,\quad 3\mapsto a,\quad 4\mapsto c`, '−5 maps to b, 1 to b, 3 to a, and 4 to c.') },
        3: { math: formula(String.raw`(1,a),(1,b)\in R_3,\quad a\ne b`, 'The input 1 has two distinct images in R₃.') }
      },
      answerMath: {
        en: formula(String.raw`\text{Only }R_2\text{ is a function from }X\text{ to }Y.`, 'Only R₂ is a function from X to Y.'),
        ta: formula(String.raw`X\text{-இலிருந்து }Y\text{-க்கு }R_2\text{ மட்டுமே சார்பு.}`, 'X-இலிருந்து Y-க்கு R₂ மட்டுமே சார்பு.')
      }
    },

    'c10-1-example-1-9': {
      understand: bilingual(
        'The value f(1) is a number. The expression f(x + 1) shifts the input of the rule, while f(x) + f(1) increases the output.',
        'f(1) என்பது ஓர் எண். f(x + 1) என்ற கோவை விதியின் உள்ளீட்டை மாற்றுகிறது. f(x) + f(1) என்ற கோவை வெளியீட்டுடன் ஓர் எண்ணைக் கூட்டுகிறது.'
      ),
      plan: bilingual(
        'Evaluate the number first. For the shifted input, replace both instances of x and expand the square. For the sum, leave the original rule unchanged and add the number found earlier.',
        'முதலில் எண் மதிப்பைக் காண்க. மாறிய உள்ளீட்டுக்கு x தோன்றும் இரு இடங்களிலும் பிரதியிட்டு வர்க்கத்தை விரிக்கவும். கூட்டலுக்கு முதற் கோவையை அப்படியே வைத்துக் கொண்டு முன்பு கண்ட எண்ணைக் கூட்டுக.'
      ),
      verify: bilingual(
        'Completing the square rewrites f(x) as one minus the square of x − 1. This makes f(x + 1) equal to one minus x squared. At x = 1 the shifted-input value is zero, whereas the sum of the two outputs is two.',
        'வர்க்கத்தை நிறைவு செய்தால் f(x) என்பது ஒன்றிலிருந்து x − 1-இன் வர்க்கத்தைக் கழித்த கோவையாகும். இதனால் f(x + 1) என்பது ஒன்றிலிருந்து x-இன் வர்க்கத்தைக் கழித்தது. x = 1 எனில் மாறிய உள்ளீட்டின் மதிப்பு பூச்சியம். ஆனால் இரு வெளியீடுகளின் கூட்டுத்தொகை இரண்டு.'
      ),
      stages: [stage([1]), stage([2]), stage([3])]
    },

    'c10-1-ex1-1-q1-i': {
      understand: bilingual(
        'A has three elements and B has two. The order in an ordered pair matters. For example, (2, 1) and (1, 2) have different first coordinates.',
        'A-இல் மூன்று உறுப்புகளும் B-இல் இரண்டு உறுப்புகளும் உள்ளன. வரிசைச் சோடியில் உறுப்புகளின் இடம் முக்கியம். எடுத்துக்காட்டாக, (2, 1), (1, 2) ஆகியவற்றின் முதல் ஆயத்தொலைகள் வேறுபடுகின்றன.'
      ),
      plan: bilingual(
        'Keep one first coordinate fixed while cycling through all possible second coordinates. Change which set fills each position for the three products. When both positions come from A, pairs such as (2, 2) are included.',
        'முதல் ஆயத்தொலையை நிலையாக வைத்துக்கொண்டு, சாத்தியமான அனைத்து இரண்டாம் ஆயத்தொலைகளையும் எழுதுக. மூன்று பெருக்கல்களுக்கும் ஒவ்வோர் இடத்திற்கும் உரிய கணத்தைத் தேர்ந்தெடுக்கவும். இரு இடங்களும் A-இலிருந்து வரும்போது (2, 2) போன்ற சோடிகளும் இடம்பெறும்.'
      ),
      verify: bilingual(
        'Count the pairs by first coordinate. There are three groups of two in A × B, three groups of three in A × A, and two groups of three in B × A. Reversing (2, −4) gives (−4, 2), as the two different products require.',
        'முதல் ஆயத்தொலையின் அடிப்படையில் சோடிகளை எண்ணுக. A × B-இல் இரண்டிரண்டு சோடிகளாக மூன்று குழுக்களும், A × A-இல் மும்மூன்று சோடிகளாக மூன்று குழுக்களும், B × A-இல் மும்மூன்று சோடிகளாக இரண்டு குழுக்களும் உள்ளன. (2, −4) என்ற சோடியைத் திருப்பினால் மற்ற பெருக்கலில் (−4, 2) கிடைக்கும்.'
      ),
      stages: [stage([0]), stage([1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q1-ii': {
      understand: bilingual(
        'The names A and B differ, but both name the same set of two elements. Equality here means that p and q belong to both sets.',
        'A, B என்னும் பெயர்கள் வேறுபட்டாலும், இரண்டும் ஒரே இரண்டு உறுப்புகளைக் கொண்ட கணத்தைக் குறிக்கின்றன. p, q ஆகிய இரண்டும் இரு கணங்களிலும் உள்ளதால் கணங்கள் சமம்.'
      ),
      plan: bilingual(
        'List the pairs starting with p, then the pairs starting with q. For all three products, the two available entries for either position are p and q.',
        'முதலில் p-இல் தொடங்கும் சோடிகளையும் பிறகு q-இல் தொடங்கும் சோடிகளையும் எழுதுக. மூன்று பெருக்கல்களிலும் இரு இடங்களுக்கும் p, q ஆகியவையே தேர்வுகள்.'
      ),
      verify: bilingual(
        'There are two choices in each coordinate, so there are four pairs. The reverse of (p, q) is (q, p), and both appear in all three products.',
        'ஒவ்வோர் ஆயத்தொலைக்கும் இரண்டு தேர்வுகள் இருப்பதால் நான்கு சோடிகள் உள்ளன. (p, q)-இன் இடம் மாறிய சோடி (q, p). இரு சோடிகளும் மூன்று பெருக்கல்களிலும் உள்ளன.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q1-iii': {
      understand: bilingual(
        'A contains m and n. The empty-set symbol ∅ means that B contains no elements, so no coordinate can be chosen from B.',
        'A-இல் m, n உள்ளன. வெற்றுக் கணக் குறி ∅ என்பது B-இல் ஓர் உறுப்பும் இல்லை என்பதைக் குறிக்கிறது. எனவே B-இலிருந்து எந்த ஆயத்தொலையையும் தேர்ந்தெடுக்க முடியாது.'
      ),
      plan: bilingual(
        'Decide which set supplies each coordinate. Both products involving B are empty. For A × A, make the pairs beginning with m and then those beginning with n.',
        'ஒவ்வோர் ஆயத்தொலையும் எந்தக் கணத்திலிருந்து வர வேண்டும் எனப் பார்க்கவும். B இடம்பெறும் இரு பெருக்கல்களும் வெற்றுக் கணங்கள். A × A-க்கு m-இல் தொடங்கும் சோடிகளையும் பிறகு n-இல் தொடங்கும் சோடிகளையும் எழுதுக.'
      ),
      verify: bilingual(
        'With two choices from A and none from B, either order involving B gives zero pairs. A × A has four pairs, including the repeated-entry pairs (m, m) and (n, n).',
        'A-இலிருந்து இரண்டு தேர்வுகளும் B-இலிருந்து தேர்வு ஏதும் இல்லாததால், B இடம்பெறும் இரு வரிசைகளிலும் சோடிகள் இல்லை. A × A-இல் (m, m), (n, n) ஆகிய ஒரே உறுப்பு மீண்டும் வரும் சோடிகளையும் சேர்த்து நான்கு சோடிகள் உள்ளன.'
      ),
      stages: [stage([0, 1, 2, 3], 2)]
    },

    'c10-1-ex1-1-q2': {
      understand: bilingual(
        'A is given by listing its members. B is given by a rule: include each prime below 10. A prime has exactly two positive divisors, so 1 is excluded.',
        'A-இன் உறுப்புகள் பட்டியலிடப்பட்டுள்ளன. 10-ஐ விடச் சிறிய ஒவ்வொரு பகா எண்ணையும் கொண்டு B-ஐ அமைக்க வேண்டும். பகா எண்ணுக்கு இரண்டு நேர்ம வகுத்திகள் இருப்பதால் 1 சேராது.'
      ),
      plan: bilingual(
        'Find the allowed primes before forming pairs. In A × B the prime is the second coordinate. Reverse each ordered pair to obtain B × A.',
        'சோடிகளை அமைக்கும் முன் கொடுக்கப்பட்ட வரம்பிலுள்ள பகா எண்களைக் காண்க. A × B-இல் பகா எண் இரண்டாம் ஆயத்தொலை. ஒவ்வொரு சோடியின் ஆயத்தொலைகளையும் இடம் மாற்றி B × A-ஐப் பெறுக.'
      ),
      verify: bilingual(
        'The eligible primes are 2, 3, 5 and 7. Each of the three members of A gives four pairs in A × B. Reversal is a one-to-one correspondence, so B × A contains the same 12 pairs in reversed coordinate order.',
        'வரம்பிற்குள் உள்ள பகா எண்கள் 2, 3, 5, 7. A-இன் மூன்று உறுப்புகளில் ஒவ்வொன்றும் A × B-இல் நான்கு சோடிகளைக் கொடுக்கும். ஆயத்தொலைகளை இடம் மாற்றுவது ஒன்றுக்கொன்றான இணைப்பு என்பதால் B × A-இலும் இடம் மாறிய அதே 12 சோடிகள் உள்ளன.'
      ),
      stages: [stage([0]), stage([1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q3': {
      understand: bilingual(
        'The product is written B × A, so each first coordinate tells us about B and each second coordinate tells us about A. Repeated coordinates are written just once in a set.',
        'பெருக்கல் B × A என உள்ளது. எனவே ஒவ்வொரு முதல் ஆயத்தொலையும் B-இலிருந்தும் ஒவ்வொரு இரண்டாம் ஆயத்தொலையும் A-இலிருந்தும் வருகிறது. மீண்டும் வரும் மதிப்புகளைக் கணத்தில் ஒருமுறை மட்டும் எழுத வேண்டும்.'
      ),
      plan: bilingual(
        'Read the first entries down the list to reconstruct B. Read the second entries to reconstruct A. Multiply the recovered sets in the given order to test that no pair is missing.',
        'பட்டியலில் உள்ள முதல் ஆயத்தொலைகளைப் படித்து B-ஐ அமைக்கவும். இரண்டாம் ஆயத்தொலைகளைக் கொண்டு A-ஐ அமைக்கவும். சோடி ஏதும் விடுபடவில்லையா என அறியக் கிடைத்த கணங்களைக் கொடுத்துள்ள வரிசையில் பெருக்குக.'
      ),
      verify: bilingual(
        'Each of −2, 0 and 3 appears once with second coordinate 3 and once with second coordinate 4. These are all six combinations of the recovered sets.',
        '−2, 0, 3 ஆகிய ஒவ்வொன்றுடனும் இரண்டாம் ஆயத்தொலை 3 ஒரு முறையும் 4 ஒரு முறையும் வருகிறது. இவையே கிடைத்த கணங்களின் ஆறு சாத்தியமான சோடிகள்.'
      ),
      stages: [stage([0]), stage([1, 2, 3])],
      historicalMarks: 2,
      working: {
        0: { math: formula(String.raw`B=\{-2,0,3\}`, 'B = {−2, 0, 3}') },
        1: { math: formula(String.raw`A=\{3,4\}`, 'A = {3, 4}') }
      }
    },

    'c10-1-ex1-1-q4': {
      understand: bilingual(
        'A × A uses A in both positions. For a pair to appear in the intersection of B × B and C × C, the same ordered pair has to occur in both squares.',
        'A × A-இல் இரு இடங்களுக்கும் A பயன்படுகிறது. B × B, C × C ஆகியவற்றின் வெட்டில் ஒரு சோடி இருக்க வேண்டுமெனில், அதே வரிசைச் சோடி இரு பெருக்கல்களிலும் இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Find the shared elements of B and C. Both coordinates of any common pair must be shared elements, so these determine all the pairs on the right. Compare with the square of A.',
        'B, C ஆகியவற்றின் பொது உறுப்புகளைக் காண்க. பொதுவான சோடியின் இரு ஆயத்தொலைகளும் பொது உறுப்புகளாக இருக்க வேண்டும். ஆகவே அவற்றைக் கொண்டு வலப்பக்கச் சோடிகள் அனைத்தையும் காணலாம். பிறகு A × A உடன் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'Pairs containing 4 cannot occur in C × C, and pairs containing 7 cannot occur in B × B. In both products the only possible entries left are 5 and 6, giving exactly the four pairs of A × A.',
        '4 இடம்பெறும் சோடிகள் C × C-இலும் 7 இடம்பெறும் சோடிகள் B × B-இலும் வராது. எனவே இரு பெருக்கல்களுக்கும் பொதுவாக 5, 6 ஆகியவை மட்டுமே வர முடியும். அவற்றால் A × A-இன் நான்கு சோடிகளும் கிடைக்கின்றன.'
      ),
      stages: [stage([0]), stage([1, 2, 3], 2)]
    },

    'c10-1-ex1-1-q5': {
      understand: bilingual(
        'A and C both supply first coordinates. B and D both supply second coordinates. The two sides compare doing the intersection before or after forming the Cartesian products.',
        'A, C ஆகியவை முதல் ஆயத்தொலைகளைக் கொடுக்கின்றன. B, D ஆகியவை இரண்டாம் ஆயத்தொலைகளைக் கொடுக்கின்றன. பெருக்குவதற்கு முன்னும் பின்னும் வெட்டைக் காணும்போது கிடைக்கும் கணங்களை இரண்டு பக்கங்களும் ஒப்பிடுகின்றன.'
      ),
      plan: bilingual(
        'On the left, find the common entries for each coordinate and then pair them. On the right, a pair survives only if its first entry is in both A and C and its second entry is in both B and D.',
        'இடப்பக்கத்தில் ஒவ்வோர் ஆயத்தொலைக்கும் பொது உறுப்புகளைக் கண்ட பிறகு அவற்றைச் சோடியாக்குக. வலப்பக்கத்தில் முதல் உறுப்பு A, C இரண்டிலும், இரண்டாம் உறுப்பு B, D இரண்டிலும் உள்ள சோடிகள் மட்டுமே எஞ்சும்.'
      ),
      verify: bilingual(
        'The first coordinate must be 3. Its second coordinate can be 3 or 5. A pair such as (3, 2) appears in A × B but fails the test for C × D because 2 is absent from D.',
        'முதல் ஆயத்தொலை 3 ஆகவே இருக்க வேண்டும். இரண்டாம் ஆயத்தொலை 3 அல்லது 5 ஆகலாம். (3, 2) என்பது A × B-இல் இருந்தாலும், D-இல் 2 இல்லாததால் C × D-இல் இடம்பெறாது.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q6-i': {
      understand: bilingual(
        'W includes zero, so A contains 0 and 1. The union B ∪ C contains every element present in either of those sets, with their shared element 3 listed once.',
        'W-இல் பூச்சியமும் உண்டு. எனவே A-இல் 0, 1 உள்ளன. B ∪ C-இல் இரண்டில் ஏதேனும் ஒரு கணத்தில் இருக்கும் அனைத்து உறுப்புகளும் இடம்பெறும். பொதுவான உறுப்பு 3 ஒருமுறை மட்டுமே எழுதப்படும்.'
      ),
      plan: bilingual(
        'For the left side, form the union of B and C and use it for the second coordinate. On the right, keep the same first-coordinate set A, and combine the pairs from the two separate products.',
        'இடப்பக்கத்துக்கு B, C ஆகியவற்றின் ஒன்றிப்பைக் கண்டு இரண்டாம் ஆயத்தொலைக்கு அதைப் பயன்படுத்துக. வலப்பக்கத்தில் அதே A கணத்தை முதல் ஆயத்தொலைக்கு வைத்து, இரு தனிப் பெருக்கல்களில் கிடைக்கும் சோடிகளை ஒன்றிணைக்கவும்.'
      ),
      verify: bilingual(
        'The separate products have six and four pairs. They share precisely (0, 3) and (1, 3), so their union has eight pairs, the same as the left side. For each first coordinate the second coordinates are 2, 3, 4 and 5.',
        'தனிப் பெருக்கல்களில் முறையே ஆறு, நான்கு சோடிகள் உள்ளன. (0, 3), (1, 3) ஆகிய இரு சோடிகள் மட்டுமே பொதுவானவை. எனவே ஒன்றிப்பில் இடப்பக்கத்தைப் போல எட்டு சோடிகள் உள்ளன. ஒவ்வொரு முதல் ஆயத்தொலைக்கும் 2, 3, 4, 5 ஆகிய இரண்டாம் ஆயத்தொலைகள் உள்ளன.'
      ),
      stages: [stage([0]), stage([1], 2), stage([2, 3], 2)],
      historicalMarks: 5
    },

    'c10-1-ex1-1-q6-ii': {
      understand: bilingual(
        'The intersection B ∩ C keeps elements present in both B and C. For the right-hand intersection, the entire pair, including its first and second coordinates, must be common.',
        'B ∩ C என்ற வெட்டில் B, C இரண்டிலும் உள்ள உறுப்புகள் மட்டும் இடம்பெறும். வலப்பக்க வெட்டில் முதல், இரண்டாம் ஆயத்தொலைகள் உட்பட முழுச் சோடியும் பொதுவாக இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Find the shared second coordinate first and pair it with both members of A. Then identify the pairs that can appear in each of A × B and A × C.',
        'முதலில் பொதுவான இரண்டாம் ஆயத்தொலையைக் கண்டு அதை A-இன் இரு உறுப்புகளுடனும் சோடியாக்குக. பிறகு A × B, A × C ஆகிய இரண்டிலும் இடம்பெறும் சோடிகளைத் தேர்ந்தெடுக்கவும்.'
      ),
      verify: bilingual(
        'Second coordinates 2 and 4 occur only in B, and 5 occurs only in C. The only eligible second coordinate on either side is 3, giving the two pairs with first coordinates 0 and 1.',
        'இரண்டாம் ஆயத்தொலைகளில் 2, 4 ஆகியவை B-இல் மட்டுமே உள்ளன. 5 என்பது C-இல் மட்டுமே உள்ளது. இரு பக்கங்களிலும் இரண்டாம் ஆயத்தொலையாக 3 மட்டுமே வர முடியும். எனவே 0, 1 என்ற முதல் ஆயத்தொலைகளைக் கொண்ட இரு சோடிகள் கிடைக்கின்றன.'
      ),
      stages: [stage([0, 1], 2), stage([2]), stage([3], 2)],
      historicalMarks: 5
    },

    'c10-1-ex1-1-q6-iii': {
      understand: bilingual(
        'The union now changes the first-coordinate set. C supplies the second coordinates throughout. The given A and B have no element in common.',
        'இம்முறை ஒன்றிப்பு முதல் ஆயத்தொலைக்குரிய கணத்தை மாற்றுகிறது. எல்லாப் பெருக்கல்களிலும் C இரண்டாம் ஆயத்தொலைகளைக் கொடுக்கிறது. கொடுத்துள்ள A, B ஆகியவற்றுக்குப் பொது உறுப்பு இல்லை.'
      ),
      plan: bilingual(
        'List all five first coordinates in A ∪ B and pair each with 3 and 5. Compare that list with the union of the lists made from A and B separately.',
        'A ∪ B-இல் உள்ள ஐந்து முதல் ஆயத்தொலைகளையும் வரிசைப்படுத்தி, ஒவ்வொன்றையும் 3, 5 ஆகியவற்றுடன் சோடியாக்குக. அந்தப் பட்டியலை A, B ஆகியவற்றிலிருந்து தனித்தனியாகக் கிடைக்கும் பட்டியல்களின் ஒன்றிப்புடன் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'Every first coordinate is in exactly one of A and B. Thus no pair is counted twice on the right, and the separate groups of four and six pairs make the same ten pairs as on the left.',
        'ஒவ்வொரு முதல் ஆயத்தொலையும் A, B இவற்றில் ஒரே ஒரு கணத்தில் உள்ளது. எனவே வலப்பக்கத்தில் சோடி எதுவும் இருமுறை எண்ணப்படாது. நான்கு சோடிகளும் ஆறு சோடிகளும் சேர்ந்து இடப்பக்கத்திலுள்ள அதே பத்துச் சோடிகளைத் தருகின்றன.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q7-i': {
      understand: bilingual(
        'A contains the natural numbers below 8. B contains only the primes below 8, and C contains the sole even prime, 2. Here every member of B is already a member of A.',
        '8-ஐ விடச் சிறிய இயல் எண்கள் A-இல் உள்ளன. 8-ஐ விடச் சிறிய பகா எண்கள் மட்டும் B-இல் உள்ளன. ஒரே இரட்டைப் பகா எண்ணான 2, C-இல் உள்ளது. B-இன் ஒவ்வொரு உறுப்பும் ஏற்கெனவே A-இல் உள்ளது.'
      ),
      plan: bilingual(
        'Use B as A ∩ B because B is contained in A. Pair each of its entries with 2. For the right side, every pair from B × C also occurs in A × C.',
        'B என்பது A-இன் உட்கணம் என்பதால் A ∩ B-க்குப் பதிலாக B-ஐப் பயன்படுத்துக. அதன் ஒவ்வோர் உறுப்பையும் 2-உடன் சோடியாக்குக. வலப்பக்கத்தில் B × C-இன் ஒவ்வொரு சோடியும் A × C-இலும் இடம்பெறும்.'
      ),
      verify: bilingual(
        'Both sides therefore contain exactly the pairs ending in 2 whose first coordinate is 2, 3, 5 or 7. For instance, (4, 2) belongs to A × C alone because 4 is composite.',
        'எனவே இரு பக்கங்களிலும் முதல் ஆயத்தொலை 2, 3, 5 அல்லது 7 ஆகவும் இரண்டாம் ஆயத்தொலை 2 ஆகவும் உள்ள சோடிகள் மட்டுமே இடம்பெறும். எடுத்துக்காட்டாக, 4 ஒரு பகு எண் என்பதால் (4, 2) என்பது A × C-இல் மட்டுமே உள்ளது.'
      ),
      stages: [stage([0, 1], 2), stage([2]), stage([3, 4], 2)],
      historicalMarks: 5
    },

    'c10-1-ex1-1-q7-ii': {
      understand: bilingual(
        'B − C means the members of B after removing those in C. The right-hand difference instead removes entire ordered pairs. Here C consists solely of 2.',
        'B − C என்பது B-இல் உள்ள உறுப்புகளில் C-இல் உள்ளவற்றை நீக்கிய பின் எஞ்சும் கணம். வலப்பக்க வித்தியாசத்தில் முழு வரிசைச் சோடிகள் நீக்கப்படுகின்றன. இங்கு C-இல் 2 மட்டும் உள்ளது.'
      ),
      plan: bilingual(
        'On the left, remove the prime 2 first and pair each member of A with the remaining primes. On the right, list or identify all pairs ending in 2 and remove them from A × B.',
        'இடப்பக்கத்தில் முதலில் பகா எண் 2-ஐ நீக்கிவிட்டு, A-இன் ஒவ்வோர் உறுப்பையும் மீதமுள்ள பகா எண்களுடன் சோடியாக்குக. வலப்பக்கத்தில் 2-இல் முடியும் அனைத்துச் சோடிகளையும் அடையாளம் கண்டு A × B-இலிருந்து நீக்குக.'
      ),
      verify: bilingual(
        'Each of seven first coordinates is paired with 3, 5 and 7 after the removal. This gives 21 pairs. On the right, removing the seven pairs that end in 2 from 28 gives the same count and exactly the same pairs.',
        'நீக்கிய பின் ஏழு முதல் ஆயத்தொலைகளில் ஒவ்வொன்றும் 3, 5, 7 உடன் சோடியாகிறது. இதனால் 21 சோடிகள் கிடைக்கின்றன. வலப்பக்கத்தில் 28 சோடிகளில் 2-இல் முடியும் ஏழை நீக்கினால் அதே எண்ணிக்கையுடைய அதே சோடிகள் கிடைக்கின்றன.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-example-1-1': {
      understand: bilingual(
        'The example asks for two sets of ordered pairs, whether they contain the same pairs, and whether they have the same number of pairs. The symbol n counts elements of a finite set.',
        'வரிசைச் சோடிகளின் இரண்டு கணங்களை எழுதவும், அவற்றில் ஒரே சோடிகள் உள்ளனவா என்றும் அவற்றின் உறுப்பு எண்ணிக்கைகள் சமமா என்றும் காண வேண்டும். முடிவுறு கணத்தின் உறுப்புகளின் எண்ணிக்கையை n குறிக்கிறது.'
      ),
      plan: bilingual(
        'Choose the first coordinate from the set written before the multiplication sign. List the pairs with that coordinate together. To show that the products differ, look for a pair in one product whose first coordinate cannot occur in the other.',
        'பெருக்கல் குறிக்கு முன்னால் உள்ள கணத்திலிருந்து முதல் ஆயத்தொலையைத் தேர்ந்தெடுக்கவும். அந்த ஆயத்தொலை கொண்ட சோடிகளை ஒன்றாக எழுதுக. பெருக்கல்கள் வேறுபடுவதைக் காட்ட, மற்ற பெருக்கலில் வர முடியாத முதல் ஆயத்தொலை கொண்ட சோடியைத் தேர்ந்தெடுக்கவும்.'
      ),
      verify: bilingual(
        'Reversing both coordinates matches every pair in A × B with exactly one pair in B × A. That matching explains why both counts are six. The pair (1, 2) itself cannot belong to B × A because B contains neither 1 nor 5.',
        'ஒவ்வொரு சோடியிலும் ஆயத்தொலைகளின் இடத்தை மாற்றினால் A × B-இன் ஒவ்வொரு சோடிக்கும் B × A-இல் ஒரே ஒரு சோடி கிடைக்கும். அதனால்தான் இரண்டின் எண்ணிக்கையும் ஆறு. ஆனால் 1 மற்றும் 5 ஆகியவை B-இல் இல்லாததால், (1, 2) என்ற சோடி B × A-இல் இடம்பெற முடியாது.'
      ),
      stages: [stage([1]), stage([2]), stage([3])],
      working: {
        2: {
          ...bilingual(
            'The pair (1, 2) belongs to A × B. Every pair in B × A must start with an element of B, which does not contain 1.',
            '(1, 2) என்ற சோடி A × B-இல் உள்ளது. B × A-இன் ஒவ்வொரு சோடியும் B-இன் ஓர் உறுப்பில் தொடங்க வேண்டும். B-இல் 1 இல்லை.'
          ),
          math: formula(
            String.raw`(1,2)\in A\times B,\quad (1,2)\notin B\times A\implies A\times B\ne B\times A`,
            '(1, 2) ∈ A × B, (1, 2) ∉ B × A, so A × B ≠ B × A'
          )
        }
      }
    },

    'c10-1-example-1-2': {
      understand: bilingual(
        'The product is given, and the two sets that produced it are unknown. Each pair displays a member of A first and a member of B second.',
        'பெருக்கல் கொடுக்கப்பட்டுள்ளது. அதனை உருவாக்கிய இரு கணங்களைக் காண வேண்டும். ஒவ்வொரு சோடியிலும் முதலில் A-இன் உறுப்பும் இரண்டாவதாக B-இன் உறுப்பும் உள்ளது.'
      ),
      plan: bilingual(
        'Gather the first coordinates and the second coordinates separately. Remove repeated values within each list because sets record each distinct member once.',
        'முதல் ஆயத்தொலைகளையும் இரண்டாம் ஆயத்தொலைகளையும் தனித்தனியாகச் சேகரிக்கவும். கணத்தில் ஒவ்வொரு தனிப்பட்ட உறுப்பும் ஒருமுறை மட்டுமே எழுதப்படுவதால், மீண்டும் வரும் மதிப்புகளை அந்தந்த பட்டியலிலிருந்து நீக்குக.'
      ),
      verify: bilingual(
        'Pair 3 and 5 each with 2 and 4. These two groups of two reproduce all four given pairs and produce no extra pair.',
        '3, 5 ஆகிய ஒவ்வொன்றையும் 2, 4 ஆகிய இரண்டுடனும் சோடியாக்குக. இரண்டிரண்டு சோடிகளைக் கொண்ட இரு குழுக்களும் கொடுத்துள்ள நான்கு சோடிகளையே தருகின்றன.'
      ),
      stages: [stage([1]), stage([2])],
      historicalMarks: 2
    },

    'c10-1-example-1-3': {
      understand: bilingual(
        'The two identities use the same three sets. The whole numbers W include zero, while the natural numbers N here start at one. A and C use strict upper bounds.',
        'இரு சமன்பாடுகளிலும் அதே மூன்று கணங்கள் இடம்பெறுகின்றன. முழு எண்களின் கணம் W பூச்சியத்தையும் கொண்டுள்ளது. இங்கு இயல் எண்களின் கணம் N ஒன்றிலிருந்து தொடங்குகிறது. A, C ஆகிய கணங்களில் மேல் எல்லை சேராது.'
      ),
      plan: bilingual(
        'List the sets first. Form A × B and A × C once for use on both right-hand sides. For each left-hand side, find the union or intersection of B and C before forming pairs.',
        'முதலில் கணங்களின் உறுப்புகளைப் பட்டியலிடுக. இரு வலப்பக்கங்களிலும் தேவைப்படும் A × B, A × C ஆகியவற்றை ஒருமுறை காண்க. ஒவ்வோர் இடப்பக்கத்திற்கும் சோடிகளை உருவாக்குமுன் B, C ஆகியவற்றின் ஒன்றிப்பையோ வெட்டையோ காண்க.'
      ),
      verify: bilingual(
        'For each first coordinate, the union allows 0, 1 and 2, so there are six pairs. The intersection allows only 1, so there are two. This second-coordinate rule describes the same pairs on both sides of each equation.',
        'ஒவ்வொரு முதல் ஆயத்தொலைக்கும் ஒன்றிப்பில் 0, 1, 2 வரலாம். எனவே ஆறு சோடிகள் உள்ளன. வெட்டில் 1 மட்டுமே வருவதால் இரு சோடிகள் உள்ளன. இரண்டாம் ஆயத்தொலைக்கான இவ்விதி ஒவ்வொரு சமன்பாட்டின் இரு பக்கங்களிலும் ஒரே சோடிகளைக் கொடுக்கிறது.'
      ),
      stages: [stage([0, 1]), stage([2], 2), stage([3], 2)],
      working: {
        0: bilingual(
          'Write the members of A, B and C using their number sets and bounds.',
          'எண் கணங்களையும் எல்லைகளையும் கொண்டு A, B, C ஆகியவற்றின் உறுப்புகளை எழுதுக.'
        )
      }
    },

    'c10-1-example-1-11': {
      understand: bilingual(
        'A is the domain, so only 1, 2, 3 and 4 are inputs. B is the codomain. A member such as 14 can be in the codomain without being an output of any allowed input.',
        'A சார்பகம் என்பதால் 1, 2, 3, 4 ஆகியவை மட்டுமே உள்ளீடுகள். B துணைச் சார்பகம். 14 போன்ற ஓர் உறுப்பு துணைச் சார்பகத்தில் இருந்தாலும், அனுமதிக்கப்பட்ட எந்த உள்ளீட்டிற்கும் அது வெளியீடாக வராமல் இருக்கலாம்.'
      ),
      plan: bilingual(
        'Evaluate the rule at each input just once. Use the resulting pairs to draw arrows, fill columns, list ordered pairs and plot points. All four representations carry the same input–output information.',
        'ஒவ்வோர் உள்ளீட்டிற்கும் விதியை ஒருமுறை செயல்படுத்துக. கிடைத்த சோடிகளைக் கொண்டு அம்புகளை வரைக, அட்டவணையின் நிரல்களை நிரப்புக, வரிசைச் சோடிகளை எழுதுக, புள்ளிகளைக் குறிக்கவும். நான்கு முறைகளும் அதே உள்ளீடு–வெளியீட்டுத் தகவலைக் காட்டுகின்றன.'
      ),
      verify: bilingual(
        'Compare the representations for input 4. Its arrow ends at 11, the table shows 11 in the same column, and the pair and point are both (4, 11). The four isolated points form the graph because no inputs between 1, 2, 3 and 4 belong to A.',
        'உள்ளீடு 4-க்கான குறிப்பு முறைகளை ஒப்பிடுக. அதன் அம்பு 11-இல் முடிகிறது. அட்டவணையின் அதே நிரலில் 11 உள்ளது. சோடியும் புள்ளியும் (4, 11). 1, 2, 3, 4 இவற்றுக்கிடையில் வேறு உள்ளீடு எதுவும் A-இல் இல்லாததால், வரைபடத்தில் நான்கு தனித்த புள்ளிகள் மட்டுமே உள்ளன.'
      ),
      stages: [stage([0]), stage([1]), stage([2]), stage([3], 2)],
      historicalMarks: 5,
      working: {
        0: bilingual(
          'Substitute each of the four inputs into the rule.',
          'நான்கு உள்ளீடுகளையும் ஒவ்வொன்றாகச் சார்பு விதியில் பிரதியிடுக.'
        ),
        1: {
          math: formula(String.raw`\begin{aligned}&1\mapsto2,\quad2\mapsto5\\&3\mapsto8,\quad4\mapsto11\end{aligned}`,
            '1 maps to 2, 2 maps to 5, 3 maps to 8 and 4 maps to 11')
        }
      }
    },

    'c10-1-1-6-q6': {
      understand: bilingual(
        'The two given pairs are equal in order. The first coordinates therefore match each other, and the second coordinates match each other. We must find a and b in that order.',
        'கொடுக்கப்பட்ட இரு வரிசைச் சோடிகளும் சமம். எனவே அவற்றின் முதல் ஆயத்தொலைகள் தமக்குள்ளும், இரண்டாம் ஆயத்தொலைகள் தமக்குள்ளும் சமம். a, b ஆகியவற்றை அந்த வரிசையில் காண வேண்டும்.'
      ),
      plan: bilingual(
        'Use the first coordinates to find a because b occurs only in the second coordinate. Substitute the value of a in the second-coordinate equation to find b, then match the resulting pair to the choices.',
        'b இரண்டாம் ஆயத்தொலையில் மட்டுமே இருப்பதால், முதல் ஆயத்தொலைகளைச் சமப்படுத்தி a-ஐக் காண்க. பிறகு a-இன் மதிப்பை இரண்டாம் ஆயத்தொலை சமன்பாட்டில் பிரதியிட்டு b-ஐக் காண்க. கிடைத்த சோடியை விடைத் தேர்வுகளுடன் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'With a = 3 and b = −2, the first pair is (3 + 2, 4) and the second is (5, 6 − 2). Both are (5, 4). The other three choices fail the first-coordinate equation because their first entries are 2 or 5.',
        'a = 3, b = −2 எனில் முதல் சோடி (3 + 2, 4), இரண்டாம் சோடி (5, 6 − 2). இரண்டும் (5, 4). மற்ற மூன்று தேர்வுகளிலும் முதல் உறுப்பு 2 அல்லது 5 என்பதால் முதல் ஆயத்தொலைகளின் சமன்பாடு நிறைவேறாது.'
      ),
      stages: [stage([0, 1])],
      working: {
        0: { math: formula(String.raw`a+2=5\implies a=3`, 'a + 2 = 5, so a = 3') },
        1: { math: formula(String.raw`4=2(3)+b\implies b=-2`, '4 = 2(3) + b, so b = −2') }
      }
    },

    'c10-1-1-6-q1': mcq(
      bilingual('The symbol n counts a set’s elements. The product contains six pairs and A contains two first-coordinate choices.',
        'n என்பது ஒரு கணத்தின் உறுப்புகளின் எண்ணிக்கையைக் குறிக்கிறது. பெருக்கலில் ஆறு சோடிகளும், முதல் ஆயத்தொலைக்குரிய A-இல் இரண்டு தேர்வுகளும் உள்ளன.'),
      bilingual('Every member of A is paired with every member of B, so the six pairs are split into two groups of equal size. Divide by two to find the group size.',
        'A-இன் ஒவ்வோர் உறுப்பும் B-இன் அனைத்து உறுப்புகளுடனும் சோடியாகிறது. எனவே ஆறு சோடிகள் இரு சம குழுக்களாகப் பிரிகின்றன. ஒரு குழுவின் அளவைக் காண இரண்டால் வகுக்கவும்.'),
      bilingual('Three choices from B with each of 1 and 3 from A give six pairs, as required.',
        'A-இல் உள்ள 1, 3 ஆகிய ஒவ்வொன்றுக்கும் B-இலிருந்து மூன்று தேர்வுகள் கிடைத்தால், கொடுத்துள்ளபடி ஆறு சோடிகள் அமையும்.'),
      1, [String.raw`n(A\times B)=n(A)n(B)`, 'n(A × B) = n(A)n(B)'],
      [String.raw`n(B)=\dfrac{6}{2}=3`, 'n(B) = 6 ÷ 2 = 3']
    ),

    'c10-1-1-6-q2': mcq(
      bilingual('In this product, A ∪ C supplies the first coordinate and B the second. The union counts p once even though it occurs in both sets.',
        'இப்பெருக்கலில் A ∪ C முதல் ஆயத்தொலையையும் B இரண்டாம் ஆயத்தொலையையும் கொடுக்கிறது. p இரு கணங்களிலும் இருந்தாலும் ஒன்றிப்பில் ஒருமுறை மட்டுமே எண்ணப்படுகிறது.'),
      bilingual('List the distinct symbols in the union. Multiply their number by two because each symbol can be paired with 2 and with 3.',
        'ஒன்றிப்பில் உள்ள வேறுபட்ட குறியீடுகளைப் பட்டியலிடுக. ஒவ்வொரு குறியீடும் 2, 3 ஆகிய இரண்டுடனும் சோடி அமைப்பதால் அந்த எண்ணிக்கையை இரண்டால் பெருக்குக.'),
      bilingual('Before removing repetition there are seven listed entries from A and C together. Only p repeats, leaving six first-coordinate choices and twelve distinct pairs.',
        'மீண்டும் வருவதை நீக்கும் முன் A, C ஆகியவற்றில் மொத்தம் ஏழு உறுப்புகள் பட்டியலிடப்பட்டுள்ளன. p மட்டுமே மீண்டும் வருவதால் ஆறு முதல் ஆயத்தொலைகளும் பன்னிரண்டு வெவ்வேறு சோடிகளும் கிடைக்கின்றன.'),
      1, [String.raw`A\cup C=\{a,b,p,q,r,s\}`, 'A ∪ C = {a, b, p, q, r, s}'],
      [String.raw`n((A\cup C)\times B)=6\cdot2=12`, 'n((A ∪ C) × B) = 6 × 2 = 12']
    ),

    'c10-1-1-6-q3': mcq(
      bilingual('A statement of containment asserts that every pair from the smaller product also occurs in the larger one, in the same order.',
        'உட்கணக் கூற்று என்பது சிறிய பெருக்கலின் ஒவ்வொரு சோடியும் அதே வரிசையில் பெரிய பெருக்கலிலும் உள்ளது என்பதைக் கூறுகிறது.'),
      bilingual('Match the first-coordinate sets A and B, then the second-coordinate sets C and D. Each coordinate allowed by A × C is allowed by B × D.',
        'முதல் ஆயத்தொலைக்குரிய A, B கணங்களையும் பிறகு இரண்டாம் ஆயத்தொலைக்குரிய C, D கணங்களையும் ஒப்பிடுக. A × C-இல் அனுமதிக்கப்பட்ட ஒவ்வோர் ஆயத்தொலையும் B × D-இலும் அனுமதிக்கப்படுகிறது.'),
      bilingual('The pair (1, 5) appears in both products. The pair (3, 7) appears only in B × D, so the containment cannot be reversed.',
        '(1, 5) என்ற சோடி இரு பெருக்கல்களிலும் உள்ளது. (3, 7) என்பது B × D-இல் மட்டுமே உள்ளது. எனவே உட்கணக் கூற்றைத் திருப்ப முடியாது.'),
      undefined, [String.raw`A\subset B,\qquad C\subset D`, 'A ⊂ B and C ⊂ D'],
      [String.raw`A\times C\subset B\times D`, 'A × C ⊂ B × D']
    ),

    'c10-1-1-6-q4': mcq(
      bilingual('A relation from A to B is any subset of their Cartesian product. Each pair gives two independent choices: include it or leave it out.',
        'A-இலிருந்து B-க்கான ஓர் உறவு என்பது அவற்றின் கார்ட்டீசியன் பெருக்கலின் ஓர் உட்கணம். ஒவ்வொரு சோடிக்கும் சேர்ப்பது அல்லது விடுவது எனத் தனித்தனியாக இரு தேர்வுகள் உள்ளன.'),
      bilingual('There are five first-coordinate choices, so the exponent in the number of subsets is five times the number of elements of B. Express 1024 as a power of two and compare exponents.',
        'ஐந்து முதல் ஆயத்தொலைத் தேர்வுகள் உள்ளதால், உட்கணங்களின் எண்ணிக்கையிலுள்ள அடுக்கு B-இன் உறுப்பு எண்ணிக்கையின் ஐந்து மடங்கு. 1024-ஐ இரண்டின் அடுக்காக எழுதி அடுக்குகளை ஒப்பிடுக.'),
      bilingual('If B has two elements, the product has ten pairs. Making an include-or-exclude decision ten times gives 1024 subsets, including the empty relation.',
        'B-இல் இரண்டு உறுப்புகள் இருந்தால் பெருக்கலில் பத்துச் சோடிகள் இருக்கும். பத்துச் சோடிகளையும் தனித்தனியாகச் சேர்ப்பதா வேண்டாமா எனத் தேர்ந்தெடுத்தால், வெற்று உறவு உட்பட 1024 உட்கணங்கள் கிடைக்கும்.'),
      1, [String.raw`2^{5n(B)}=1024=2^{10}`, '2 to the power 5n(B) = 1024 = 2 to the power 10'],
      [String.raw`5n(B)=10\implies n(B)=2`, '5n(B) = 10, so n(B) = 2']
    ),

    'c10-1-1-6-q5': mcq(
      bilingual('The range consists of second coordinates. Here the first coordinates are prime numbers below 13, and the second coordinates are their squares.',
        'வீச்சில் இரண்டாம் ஆயத்தொலைகள் இடம்பெறும். இங்கு முதல் ஆயத்தொலைகள் 13-ஐ விடச் சிறிய பகா எண்கள். இரண்டாம் ஆயத்தொலைகள் அவற்றின் வர்க்கங்கள்.'),
      bilingual('List all eligible primes, then square them one by one. The option listing the primes themselves describes the domain.',
        'வரம்புக்குள் உள்ள பகா எண்களைப் பட்டியலிட்டுப் பிறகு அவற்றை ஒவ்வொன்றாக வர்க்கப்படுத்துக. பகா எண்களையே பட்டியலிடும் தேர்வு சார்பகத்தைக் குறிக்கிறது.'),
      bilingual('Positive distinct primes have distinct squares. There are five primes below 13, ending at 11, so there must be five squares ending at 121.',
        'வேறுபட்ட நேர்ம பகா எண்களின் வர்க்கங்கள் வேறுபடும். 13-க்குக் கீழே 11 வரை ஐந்து பகா எண்கள் உள்ளதால், 121 வரை ஐந்து வர்க்கங்கள் இருக்க வேண்டும்.'),
      1, [String.raw`x\in\{2,3,5,7,11\}`, 'x ∈ {2, 3, 5, 7, 11}'],
      [String.raw`\{x^2:x\in\{2,3,5,7,11\}\}=\{4,9,25,49,121\}`, 'The squares are {4, 9, 25, 49, 121}']
    ),

    'c10-1-1-6-q7': mcq(
      bilingual('There are m possible first coordinates and n second coordinates. A non-empty relation is a set containing at least one pair from this product.',
        'm முதல் ஆயத்தொலைத் தேர்வுகளும் n இரண்டாம் ஆயத்தொலைத் தேர்வுகளும் உள்ளன. கார்ட்டீசியன் பெருக்கலிலிருந்து குறைந்தது ஒரு சோடியைக் கொண்ட கணமே வெற்றல்லாத உறவு.'),
      bilingual('After counting pairs, give each pair two choices: included or excluded. Remove the single possibility in which all pairs are excluded.',
        'சோடிகளை எண்ணிய பிறகு ஒவ்வொன்றையும் சேர்ப்பது அல்லது விடுவது என இரு தேர்வுகளை எடுத்துக்கொள்ளவும். எல்லாச் சோடிகளையும் விடும் ஒரேயொரு வாய்ப்பை நீக்குக.'),
      bilingual('For one possible pair the formula gives one non-empty relation. If either set is empty, it gives zero non-empty relations, as it should.',
        'ஒரே ஒரு சோடி சாத்தியமானால் சூத்திரம் ஒரு வெற்றல்லாத உறவைக் கொடுக்கிறது. ஏதேனும் ஒரு கணம் வெற்றுக் கணமானால் வெற்றல்லாத உறவுகளின் எண்ணிக்கை பூச்சியம்.'),
      undefined, [String.raw`n(A\times B)=mn`, 'n(A × B) = mn'],
      [String.raw`2^{mn}-1`, '2 to the power mn minus 1']
    ),

    'c10-1-1-6-q8': mcq(
      bilingual('An identity function sends each input to the same value as output. Its ordered pairs must therefore have equal coordinates.',
        'சமனிச் சார்பு ஒவ்வோர் உள்ளீட்டிற்கும் அதே மதிப்பை வெளியீடாகக் கொடுக்கும். அதன் வரிசைச் சோடிகளில் இரு ஆயத்தொலைகளும் சமமாக இருக்க வேண்டும்.'),
      bilingual('In the first pair match a to the known output 8. In the second, match the unknown output b to the input 6.',
        'முதல் சோடியில் a-ஐக் கொடுத்துள்ள வெளியீடு 8-உடன் சமப்படுத்துக. இரண்டாம் சோடியில் தெரியாத வெளியீடு b-ஐ உள்ளீடு 6-உடன் சமப்படுத்துக.'),
      bilingual('Substitution gives the pairs (8, 8) and (6, 6), each of which leaves its input unchanged.',
        'பிரதியிட்டால் (8, 8), (6, 6) என்ற சோடிகள் கிடைக்கின்றன. இரண்டிலும் உள்ளீடு மாறாமல் உள்ளது.'),
      1, [String.raw`f(x)=x\implies(x,f(x))=(x,x)`, 'An identity pair has form (x, x)'],
      [String.raw`a=8,\qquad b=6`, 'a = 8 and b = 6']
    ),

    'c10-1-1-6-q9': mcq(
      bilingual('Each listed pair shows where one element of A goes. A function is one-to-one if no two different inputs have the same output.',
        'பட்டியலிலுள்ள ஒவ்வொரு சோடியும் A-இன் ஓர் உறுப்பு எங்கு செல்கிறது எனக் காட்டுகிறது. இரு வெவ்வேறு உள்ளீடுகளுக்கு ஒரே வெளியீடு இல்லையெனில் சார்பு ஒன்றுக்கொன்றானது.'),
      bilingual('Compare the four second coordinates. Then check whether they cover all of B, and whether any input is sent to itself.',
        'நான்கு இரண்டாம் ஆயத்தொலைகளையும் ஒப்பிடுக. அவை B முழுவதையும் அடைகின்றனவா என்றும் ஏதேனும் உள்ளீடு அதற்கே பொருத்தப்படுகிறதா என்றும் பார்க்கவும்.'),
      bilingual('The images 4, 8, 9 and 10 are distinct and exhaust B. This rules out many-one and into. Since 1 maps to 4, it is also not an identity function.',
        '4, 8, 9, 10 ஆகிய நிழல் உருக்கள் வேறுபட்டவை. அவை B-இன் அனைத்து உறுப்புகளுமாகும். எனவே பலவற்றிற்கு ஒன்றான சார்பும் உட்சார்பும் பொருந்தாது. 1 என்பது 4-க்குச் செல்வதால் சமனிச் சார்பும் அல்ல.'),
      undefined, [String.raw`1\mapsto4,\quad2\mapsto8,\quad3\mapsto9,\quad4\mapsto10`, '1 maps to 4, 2 to 8, 3 to 9 and 4 to 10'],
      [String.raw`|\{4,8,9,10\}|=|A|=4`, 'Four distinct outputs for four inputs']
    ),

    'c10-1-1-6-q10': mcq(
      bilingual('In the composition f ∘ g, apply g first. Its output is a fraction and its denominator is nonzero only when x is nonzero.',
        'f ∘ g என்ற தொகுப்புச் சார்பில் முதலில் g-ஐச் செயல்படுத்துக. அதன் வெளியீடு ஒரு பின்னம். x பூச்சியமற்றதாக இருந்தால் மட்டுமே அதன் பகுதி பூச்சியமற்றதாக இருக்கும்.'),
      bilingual('Substitute the entire fraction for the input of f. Square both numerator and denominator, keeping the factor 2 outside the square.',
        'f-இன் உள்ளீட்டிற்குப் பதிலாக முழுப் பின்னத்தையும் பிரதியிடுக. தொகுதி, பகுதி இரண்டையும் வர்க்கப்படுத்தி, 2 என்ற காரணியை வர்க்கத்திற்கு வெளியே வைத்திருக்கவும்.'),
      bilingual('At x = 1, g gives one third, and applying f gives two ninths. The chosen expression gives the same value. At x = 0, g is undefined.',
        'x = 1 எனில் g மூன்றில் ஒன்றைக் கொடுக்கும். அதற்கு f-ஐச் செயல்படுத்தினால் ஒன்பதில் இரண்டு கிடைக்கும். தேர்ந்த கோவையும் அதே மதிப்பைக் கொடுக்கும். x = 0 எனில் g வரையறுக்கப்படவில்லை.'),
      1, [String.raw`f(g(x))=2\left(\dfrac{1}{3x}\right)^2`, 'f(g(x)) is twice the square of 1 divided by 3x'],
      [String.raw`f(g(x))=\dfrac{2}{9x^2},\qquad x\ne0`, 'f(g(x)) = 2 divided by 9x squared, for nonzero x']
    ),

    'c10-1-1-6-q11': mcq(
      bilingual('A bijection is both one-to-one and onto. Each element of B receives exactly one arrow from A.',
        'இருபுறச் சார்பு என்பது ஒன்றுக்கொன்றான சார்பாகவும் மேல் சார்பாகவும் இருக்கும். B-இன் ஒவ்வோர் உறுப்புக்கும் A-இலிருந்து ஒரே ஓர் அம்பு வந்தடையும்.'),
      bilingual('Match each of the seven outputs to its unique input, using both properties of the bijection.',
        'இருபுறச் சார்பின் இரு பண்புகளையும் கொண்டு ஒவ்வோர் வெளியீட்டிற்கும் உரிய ஒரே உள்ளீட்டைப் பொருத்துக.'),
      bilingual('Fewer than seven inputs would leave an output uncovered. More than seven would force two inputs to share an output. Seven is the only possible count.',
        'ஏழை விடக் குறைவான உள்ளீடுகள் இருந்தால் ஓர் வெளியீடு அடையப்படாமல் போகும். ஏழை விட அதிகமானால் இரு உள்ளீடுகள் ஒரே வெளியீட்டைப் பகிர வேண்டியிருக்கும். எனவே ஏழு மட்டுமே சாத்தியம்.'),
      1, [String.raw`n(A)=n(B)`, 'n(A) = n(B)'],
      [String.raw`n(A)=7`, 'n(A) = 7']
    ),

    'c10-1-1-6-q12': mcq(
      bilingual('The range of f ∘ g contains final outputs after following first g and then f. Several inputs can lead to the same final output.',
        'முதலில் g-ஐயும் பிறகு f-ஐயும் செயல்படுத்திய பின் கிடைக்கும் இறுதி வெளியீடுகள் f ∘ g-இன் வீச்சில் உள்ளன. பல உள்ளீடுகள் ஒரே இறுதி வெளியீட்டைத் தரலாம்.'),
      bilingual('Read the second coordinates of g and remove repetitions. Look each of those values up as a first coordinate of f, then collect the resulting outputs as a set.',
        'g-இன் இரண்டாம் ஆயத்தொலைகளைப் படித்து மீண்டும் வருவனவற்றை நீக்குக. அந்த மதிப்புகள் ஒவ்வொன்றையும் f-இன் முதல் ஆயத்தொலைகளில் தேடி, கிடைக்கும் வெளியீடுகளைக் கணமாக எழுதுக.'),
      bilingual('The inputs 0, 1 and 2 give final outputs 0, 1 and 2 respectively. The inputs −4 and 7 repeat the first two outputs, so no further value enters the range.',
        '0, 1, 2 ஆகிய உள்ளீடுகள் முறையே 0, 1, 2 என்ற இறுதி வெளியீடுகளைக் கொடுக்கின்றன. −4, 7 என்ற உள்ளீடுகள் முதல் இரு வெளியீடுகளையே மீண்டும் தருவதால் வீச்சில் வேறு மதிப்பு சேராது.'),
      undefined, [String.raw`\{g(x):x\in\{0,1,2,-4,7\}\}=\{0,2,4\}`, 'The range of g is {0, 2, 4}'],
      [String.raw`f(0)=1,\quad f(2)=0,\quad f(4)=2`, 'f(0) = 1, f(2) = 0 and f(4) = 2'],
      [String.raw`\{f(g(x)):x\in\{0,1,2,-4,7\}\}=\{0,1,2\}`, 'The range of f ∘ g is {0, 1, 2}']
    ),

    'c10-1-1-6-q13': mcq(
      bilingual('The question compares the function of a product with the product of two function values. Both quantities are positive because every square root here has a radicand of at least 1.',
        'பெருக்கலின் சார்பு மதிப்பையும் இரு சார்பு மதிப்புகளின் பெருக்கலையும் ஒப்பிட வேண்டும். இங்குள்ள ஒவ்வொரு வர்க்கமூலத்திற்குள்ளும் குறைந்தது 1 இருப்பதால் இரு அளவுகளும் நேர்மம்.'),
      bilingual('Square both sides so that the radicals disappear. The difference of the squares is the sum of two real squares, so its sign gives the direction of the comparison.',
        'வர்க்கமூலங்களை நீக்க இரு அளவுகளையும் வர்க்கப்படுத்துக. வர்க்கங்களின் வித்தியாசம் இரண்டு மெய்யெண் வர்க்கங்களின் கூட்டுத்தொகை. அதன் குறி ஒப்பீட்டின் திசையைக் காட்டும்.'),
      bilingual('For x = y = 1, the two sides are the square root of 2 and 2, so the inequality is strict. Equality occurs only when both x and y are zero.',
        'x = y = 1 எனில் இரு அளவுகள் முறையே 2-இன் வர்க்கமூலமும் 2-உம் ஆகும். எனவே அப்போது கண்டிப்பான சமனின்மை உள்ளது. x, y இரண்டும் பூச்சியமாகும்போது மட்டுமே சமம் கிடைக்கும்.'),
      undefined, [String.raw`\begin{aligned}[f(x)f(y)]^2&=(1+x^2)(1+y^2)\\&=1+x^2+y^2+x^2y^2\end{aligned}`, 'The product squared equals 1 + x squared + y squared + x squared times y squared'],
      [String.raw`\begin{aligned}[f(x)f(y)]^2-[f(xy)]^2&=x^2+y^2\ge0\\f(xy)&\le f(x)f(y)\end{aligned}`, 'The difference of squares is nonnegative, so f(xy) ≤ f(x)f(y)']
    ),

    'c10-1-1-6-q14': mcq(
      bilingual('The rule g(x) = αx + β is linear. The coefficient α is the output change per unit increase in the input, and β is the output at zero.',
        'g(x) = αx + β என்பது நேரிய விதி. உள்ளீடு ஓர் அலகு அதிகரிக்கும்போது வெளியீட்டின் மாற்றம் α. உள்ளீடு பூச்சியமாக இருக்கும்போது வெளியீடு β.'),
      bilingual('Subtract the equations for the first two pairs to eliminate β. Then use the first pair to solve for β after you know α.',
        'β-ஐ நீக்க முதல் இரு சோடிகளுக்கான சமன்பாடுகளைக் கழிக்கவும். α தெரிந்த பிறகு முதல் சோடியைப் பயன்படுத்தி β-ஐக் காண்க.'),
      bilingual('The resulting rule is twice the input minus one. It gives 5 at x = 3 and 7 at x = 4, matching the two pairs unused in finding the coefficients.',
        'கிடைக்கும் விதி உள்ளீட்டின் இரு மடங்கிலிருந்து ஒன்றைக் கழிப்பதாகும். x = 3-க்கு 5-உம் x = 4-க்கு 7-உம் கிடைக்கின்றன. கெழுக்களைக் காணும்போது பயன்படுத்தாத இரு சோடிகளுடன் அவை பொருந்துகின்றன.'),
      1, [String.raw`\alpha=\dfrac{3-1}{2-1}=2`, 'The change in output divided by the change in input is 2'],
      [String.raw`1=2(1)+\beta\implies\beta=-1`, '1 = 2(1) + β, so β = −1']
    ),

    'c10-1-1-6-q15': mcq(
      bilingual('The expression is the difference of two cubes. The degree of the function is the largest exponent whose coefficient remains nonzero after subtraction.',
        'கோவை இரண்டு கனங்களின் வித்தியாசம். கழித்த பிறகு பூச்சியமற்ற கெழுவைக் கொண்ட மிகப்பெரிய அடுக்கே சார்பின் படி.'),
      bilingual('Expand both cubes and subtract term by term. The cubic terms cancel, and the quadratic terms have opposite signs before subtraction, so they add.',
        'இரு கனங்களையும் விரித்துப் பதம் பதமாகக் கழிக்கவும். மூன்றாம் படி உறுப்புகள் நீங்கும். கழிப்பதற்கு முன் இரண்டாம் படி உறுப்புகள் எதிர்க் குறிகளைக் கொண்டதால் அவை சேர்ந்துவிடும்.'),
      bilingual('The difference-of-cubes identity gives the same result: the factors are 2 and three times x squared plus 1. The surviving quadratic coefficient is 6.',
        'கனங்களின் வித்தியாசத்திற்கான முற்றொருமையும் அதே விடையைக் கொடுக்கிறது. காரணிகள் 2 மற்றும் x-இன் வர்க்கத்தின் மும்மடங்குடன் 1 சேர்ந்தது. எஞ்சிய இரண்டாம் படிக் கெழு 6.'),
      1, [String.raw`\begin{aligned}(x+1)^3&=x^3+3x^2+3x+1\\(x-1)^3&=x^3-3x^2+3x-1\end{aligned}`, 'Expand the two cubes'],
      [String.raw`f(x)=6x^2+2`, 'f(x) = 6x squared + 2']
    ),

    'c10-1-example-1-10': {
      understand: bilingual(
        'Each pictured curve shows possible input–output pairs. The horizontal coordinate is the input and the vertical coordinate is the output. The question asks which curves assign a unique output to every input they show.',
        'ஒவ்வொரு வளைவரையும் சாத்தியமான உள்ளீடு–வெளியீட்டுச் சோடிகளைக் காட்டுகிறது. கிடை ஆயத்தொலை உள்ளீடும் குத்து ஆயத்தொலை வெளியீடும் ஆகும். காட்டப்பட்டுள்ள ஒவ்வோர் உள்ளீட்டிற்கும் ஒரே ஒரு வெளியீட்டைத் தரும் வளைவரைகளைக் காண வேண்டும்.'
      ),
      plan: bilingual(
        'Slide a vertical line across each curve. A vertical line fixes one input. Two intersections on any one line disprove the function property. A line outside the domain can miss the curve entirely.',
        'ஒவ்வொரு வளைவரையின் குறுக்காகவும் ஒரு குத்துக்கோட்டை நகர்த்திப் பார்க்கவும். குத்துக்கோடு ஓர் உள்ளீட்டை நிலையாக வைத்திருக்கும். ஒரே குத்துக்கோடு இரு புள்ளிகளில் வெட்டினால் அந்த வளைவரை சார்பைக் குறிக்காது. சார்பகத்திற்கு வெளியிலுள்ள கோடு வளைவரையை வெட்டாமலும் இருக்கலாம்.'
      ),
      verify: bilingual(
        'In the closed curve and the sideways curve, P and Q lie above one another, showing two distinct outputs at the same input. On the upward parabola and the zigzag, tracing left to right never gives two heights at a single horizontal position.',
        'மூடிய வளைவரையிலும் பக்கவாட்டில் திறக்கும் வளைவரையிலும் P, Q ஆகியவை ஒன்றன்மேல் ஒன்று அமைந்துள்ளன. எனவே ஒரே உள்ளீட்டிற்கு இரு வெவ்வேறு வெளியீடுகள் கிடைக்கின்றன. மேல்நோக்கிய பரவளையத்திலும் ஏற்ற இறக்கக் கோட்டிலும், இடமிருந்து வலமாகப் பார்க்கும்போது எந்தக் கிடை இடத்திலும் இரண்டு உயரங்கள் கிடைப்பதில்லை.'
      ),
      stages: [stage([1]), stage([2])],
      working: {
        1: { math: formula(String.raw`x_P=x_Q,\qquad y_P\ne y_Q`, 'x_P = x_Q and y_P ≠ y_Q') },
        2: { math: formula(String.raw`\#\{y:(x,y)\text{ lies on the curve}\}\le 1`, 'At most one output for each input'),
             mathTa: formula(String.raw`\#\{y:(x,y)\text{ வளைவரையில் உள்ளது}\}\le 1`, 'ஓர் உள்ளீட்டிற்கு அதிகபட்சம் ஒரு வெளியீடு') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&\text{Functions: 1.18(b), 1.18(d)}\\&\text{Not functions: 1.18(a), 1.18(c)}\end{aligned}`,
          'Fig. 1.18(b) and Fig. 1.18(d) represent functions; Fig. 1.18(a) and Fig. 1.18(c) do not represent functions.'),
        ta: formula(String.raw`\begin{aligned}&\text{சார்புகள்: 1.18(ii), 1.18(iv)}\\&\text{சார்புகள் அல்ல: 1.18(i), 1.18(iii)}\end{aligned}`,
          'படம் 1.18(ii) மற்றும் படம் 1.18(iv) சார்புகளைக் குறிக்கும்; படம் 1.18(i) மற்றும் படம் 1.18(iii) சார்புகளைக் குறிக்காது.')
      }
    }
  };

  const mcqAnswers = [
    [2, '3', '3'],
    [2, '12', '12'],
    [0, String.raw`(A\times C)\subset(B\times D)`, '(A × C) ⊂ (B × D)'],
    [1, '2', '2'],
    [2, String.raw`\{4,9,25,49,121\}`, '{4, 9, 25, 49, 121}'],
    [3, '(3,-2)', '(3, −2)'],
    [2, '2^{mn}-1', '2 to the power mn minus 1', null, '2-இன் mn-ஆம் அடுக்கிலிருந்து 1-ஐக் கழித்தது'],
    [0, '(8,6)', '(8, 6)'],
    [2, String.raw`\text{One-to-one function}`, 'One-to-one function', String.raw`\text{ஒன்றுக்கொன்றான சார்பு}`, 'ஒன்றுக்கொன்றான சார்பு'],
    [2, String.raw`\dfrac{2}{9x^2}`, '2 divided by 9x squared', null, 'x-இன் வர்க்கத்தின் ஒன்பது மடங்கால் வகுக்கப்பட்ட 2'],
    [0, '7', '7'],
    [3, String.raw`\{0,1,2\}`, '{0, 1, 2}'],
    [2, String.raw`f(xy)\le f(x)f(y)`, 'f(xy) ≤ f(x)f(y)'],
    [1, '(2,-1)', '(2, −1)'],
    [3, String.raw`\text{Quadratic}`, 'Quadratic', String.raw`\text{இருபடிச் சார்பு}`, 'இருபடிச் சார்பு']
  ];

  mcqAnswers.forEach(([choice, latex, fallback, tamilLatex, tamilFallback], index) => {
    const en = ['A', 'B', 'C', 'D'][choice];
    const ta = ['அ', 'ஆ', 'இ', 'ஈ'][choice];
    window.TriggleG10SocratesChapter1['c10-1-1-6-q' + (index + 1)].answerMath = {
      en: formula(String.raw`\text{(${en})}\quad ` + latex, '(' + en + ') ' + fallback),
      ta: formula(String.raw`\text{(${ta})}\quad ` + (tamilLatex || latex), '(' + ta + ') ' + (tamilFallback || fallback))
    };
  });
})();
