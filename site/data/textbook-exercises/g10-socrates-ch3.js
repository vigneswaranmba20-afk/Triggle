/* Grade 10 SOCRATES · Algebra. */
(() => {
  'use strict';

  const bilingual = (en, ta) => ({en, ta});
  const stage = (indexes, marks, en, ta) => ({indexes, marks, title: bilingual(en, ta)});
  const display = (latex, fallback) => ({latex, fallback, display: true});

  // These discriminants have a positive leading coefficient and two simple zeros.
  // A solid point denotes an included zero, a hollow point an excluded boundary.
  const signLine = (lo, hi, equal, fallback) => {
    const point = equal ? '\\bullet' : '\\circ';
    return display('\\begin{array}{ccccc}+&0&-&0&+\\\\\\longleftarrow&'+point+
      '&\\text{——}&'+point+'&\\longrightarrow\\\\&'+lo+'&&'+hi+'&\\end{array}', fallback);
  };
  const equalRoots = (lo, hi, fallback) => ({
    ...bilingual('The factors have opposite signs between the zeros and matching signs outside. Only the filled points give equal roots.',
      'இரு பூச்சியங்களுக்கிடையே காரணிகளின் குறிகள் வேறுபடும். வெளியே குறிகள் ஒரே வகை. நிரப்பிய புள்ளிகளில் மட்டுமே சமமான மூலங்கள் கிடைக்கும்.'),
    math: signLine(lo, hi, true, fallback)
  });

  window.TriggleG10SocratesChapter3 = {
    'c10-3-ex3-1-q1-i': {
      understand: bilingual(
        'The same values of x, y and z must satisfy all three equations. The first equation links them through their sum, and the other equations change the weights of the same unknowns.',
        'x, y, z ஆகியவற்றின் ஒரே மதிப்புகள் மூன்று சமன்பாடுகளையும் நிறைவு செய்ய வேண்டும். முதல் சமன்பாட்டில் அவற்றின் கூடுதல் உள்ளது. மற்ற இரு சமன்பாடுகளில் அதே மாறிகளின் கெழுக்கள் மாறுகின்றன.'
      ),
      plan: bilingual(
        'Subtract the first equation from the other two. The first subtraction removes z, and the second removes x. Use the original sum to express z in terms of y and reduce the problem to one unknown.',
        'மற்ற இரு சமன்பாடுகளிலிருந்தும் முதலாவதைக் கழிக்கவும். முதல் கழித்தலில் z நீங்கும். இரண்டாவது கழித்தலில் x நீங்கும். அசல் கூடுதல் சமன்பாட்டைப் பயன்படுத்தி z-ஐ y மூலம் எழுதி, ஒரு மாறி மட்டும் உள்ள சமன்பாட்டைப் பெறுக.'
      ),
      verify: bilingual(
        'Adding the first number 2 and the last number 4, then reducing by 1, gives the required sum 5. In the other two equations the negative value of y contributes positive terms, producing 9 and 16 as required.',
        'முதல் எண் 2, கடைசி எண் 4 ஆகியவற்றைக் கூட்டி 1-ஐக் கழித்தால், தேவையான கூடுதல் 5 கிடைக்கிறது. மற்ற இரு சமன்பாடுகளில் y-இன் எதிர்ம மதிப்பு மிகை உறுப்புகளைத் தருவதால், முறையே 9 மற்றும் 16 கிடைக்கின்றன.'
      ),
      working: {
        0: {math: display(String.raw`(2)-(1):\quad x-2y=4`, '(2) − (1): x − 2y = 4')},
        1: {math: display(String.raw`(3)-(1):\quad -3y+2z=11`, '(3) − (1): −3y + 2z = 11')},
        2: {
          math: display(
            String.raw`\begin{aligned}x&=4+2y\\(4+2y)+y+z&=5\\z&=1-3y\end{aligned}`,
            'x = 4 + 2y. (4 + 2y) + y + z = 5. z = 1 − 3y.'
          )
        },
        3: {
          math: display(
            String.raw`\begin{aligned}-3y+2(1-3y)&=11\\-9y&=9\\y&=-1\end{aligned}`,
            '−3y + 2(1 − 3y) = 11. −9y = 9. y = −1.'
          )
        },
        4: {
          math: display(
            String.raw`\begin{aligned}x&=4-2=2,& z&=1+3=4\\2-1+4&=5\\4+1+4&=9\\2+2+12&=16\end{aligned}`,
            'x = 2. z = 4. 2 − 1 + 4 = 5. 4 + 1 + 4 = 9. 2 + 2 + 12 = 16.'
          )
        }
      },
      answerMath: {
        en: display('(x,y,z)=(2,-1,4)', '(x, y, z) = (2, −1, 4)'),
        ta: display('(x,y,z)=(2,-1,4)', '(x, y, z) = (2, −1, 4)')
      },
      stages: [
        stage([0, 1], 1, 'Eliminate two variables in turn', 'இரு மாறிகளைத் தனித்தனியாக நீக்குக'),
        stage([2, 3], 2, 'Solve for y by substitution', 'பதிலீடு மூலம் y-ஐக் காண்க'),
        stage([4], 1, 'Recover x and z and substitute', 'x, z-ஐக் கண்டு பிரதியிடுக')
      ]
    },
    'c10-3-ex3-1-q1-ii': {
      understand: bilingual(
        'The unknowns appear in denominators, so all three original values must be nonzero. Each equation is linear in the reciprocals, which are one divided by the original values.',
        'மாறிகள் பகுதிகளில் உள்ளதால் மூன்று அசல் மதிப்புகளும் பூச்சியமற்றவை. ஒவ்வொரு சமன்பாடும் அவற்றின் தலைகீழிகளைப் பொறுத்து நேரியலாக உள்ளது. ஒரு மதிப்பால் 1-ஐ வகுத்தால் அதன் தலைகீழி கிடைக்கும்.'
      ),
      plan: bilingual(
        'Name the reciprocals A, B and C, in that order. Express A and C using the middle reciprocal B. The third equation then determines B. Finally take reciprocals again to return to the original variables.',
        'தலைகீழிகளுக்கு முறையே A, B, C எனப் பெயரிடுக. நடுவில் உள்ள தலைகீழி B-ஐக் கொண்டு A, C ஆகியவற்றை எழுதுக. மூன்றாவது சமன்பாடு B-ஐத் தீர்மானிக்கும். இறுதியில் மீண்டும் தலைகீழி எடுத்து அசல் மாறிகளைப் பெறுக.'
      ),
      verify: bilingual(
        'All three recovered denominators are nonzero. In the third original equation, the terms become 8 and 6, giving 14. The first two original equations both have left-hand side zero.',
        'மீண்டும் பெற்ற மூன்று பகுதிகளும் பூச்சியமற்றவை. மூன்றாம் அசல் சமன்பாட்டின் இரு உறுப்புகள் 8 மற்றும் 6 ஆகி, கூடுதல் 14 கிடைக்கிறது. முதல் இரு அசல் சமன்பாடுகளின் இடப்பக்கமும் பூச்சியம் ஆகிறது.'
      ),
      working: {
        0: {
          math: display(
            String.raw`\begin{aligned}(A,B,C)&=\left(\frac1x,\frac1y,\frac1z\right)\\A-2B&=-4\\B-C&=-1\\3A+2C&=14\end{aligned}`,
            '(A, B, C) = (1/x, 1/y, 1/z). A − 2B = −4. B − C = −1. 3A + 2C = 14.'
          )
        }
      },
      stages: [
        stage([0], 1, 'Write equations for the reciprocals', 'தலைகீழிகளுக்கான சமன்பாடுகளை எழுதுக'),
        stage([1, 2, 3], 2, 'Find the middle reciprocal', 'நடுவில் உள்ள தலைகீழியைக் காண்க'),
        stage([4, 5], 1, 'Recover and check the original values', 'அசல் மதிப்புகளைக் கண்டு சரிபார்க்கவும்')
      ]
    },
    'c10-3-ex3-1-q1-iii': {
      historicalMarks: 5,
      understand: bilingual(
        'The chain gives one shared value for four expressions. Only the first contains x, while the remaining three relate y and z.',
        'நான்கு கோவைகளும் ஒரே பொதுவான மதிப்பைக் கொண்டுள்ளன. முதல் கோவையில் மட்டுமே x உள்ளது. மீதமுள்ள மூன்று கோவைகள் y, z ஆகியவற்றைத் தொடர்புபடுத்துகின்றன.'
      ),
      plan: bilingual(
        'Equate neighboring expressions. Use the last two equalities to solve for y and z first. Once they are known, the first equality gives x directly.',
        'அடுத்தடுத்த கோவைகளைச் சமப்படுத்துக. கடைசி இரு சமன்களைக் கொண்டு முதலில் y, z-ஐக் காண்க. அவை கிடைத்ததும் முதல் சமனிலிருந்து x-ஐ நேரடியாகக் காணலாம்.'
      ),
      verify: bilingual(
        'The common value is 55. Independently recover the variables by undoing the additions and multiplications in the first three expressions. The last expression confirms that subtracting 30 and 25 from 110 also gives 55.',
        'பொதுவான மதிப்பு 55. முதல் மூன்று கோவைகளில் உள்ள கூட்டல், பெருக்கல் ஆகியவற்றைப் பின்னோக்கிச் செய்து மாறிகளைத் தனியே மீட்டெடுக்கலாம். கடைசிக் கோவையில் 110-இலிருந்து 30 மற்றும் 25-ஐக் கழித்தாலும் 55 கிடைக்கிறது.'
      ),
      stages: [
        stage([0, 1], 2, 'Use the equality chain to get equations', 'சமன் சங்கிலியிலிருந்து சமன்பாடுகளைப் பெறுக'),
        stage([2], 1, 'Eliminate y and solve for z', 'y-ஐ நீக்கி z-ஐக் காண்க'),
        stage([3, 4, 5], 2, 'Find y and x and confirm the chain', 'y, x-ஐக் கண்டு சங்கிலியைச் சரிபார்க்கவும்')
      ]
    },
    'c10-3-ex3-1-q2-i': {
      understand: bilingual(
        'The question asks how many solutions the system has. An identity after elimination can show that an equation is redundant. To conclude there are infinitely many solutions, also show that a variable is free.',
        'சமன்பாட்டுத் தொகுப்பில் எத்தனை தீர்வுகள் உள்ளன என்று வினா கேட்கிறது. மாறியை நீக்கிய பின் முற்றொருமை கிடைத்தால், ஒரு சமன்பாடு ஏற்கெனவே உள்ள நிபந்தனையைத் திரும்பக் கூறலாம். எண்ணற்ற தீர்வுகள் என நிறுவ, ஒரு மாறியைத் தன்னிச்சையாகத் தேர்ந்தெடுக்க முடியும் என்பதையும் காட்ட வேண்டும்.'
      ),
      plan: bilingual(
        'Add the first two equations to cancel y. Compare the result with the third equation. Then take z as a parameter and find x and y from the two remaining independent conditions.',
        'y-ஐ நீக்க முதல் இரு சமன்பாடுகளைக் கூட்டுக. கிடைத்ததை மூன்றாம் சமன்பாட்டுடன் ஒப்பிடுக. பின்னர் z-ஐத் தன்னிச்சையான துணையலகாக எடுத்து, மீதமுள்ள இரண்டு சார்பற்ற நிபந்தனைகளிலிருந்து x, y-ஐக் காண்க.'
      ),
      verify: bilingual(
        'Take z equal to 1. This gives x equal to 5 and y equal to 1. All three equations hold. The formulas for x and y work for every real value of z, so the system has infinitely many solutions.',
        'z-க்கு 1 மதிப்பை எடுத்தால் x என்பது 5, y என்பது 1. மூன்று சமன்பாடுகளும் நிறைவேறுகின்றன. x, y-க்கான கோவைகள் z-இன் எந்த மெய் மதிப்புக்கும் பொருந்துவதால் எண்ணற்ற தீர்வுகள் உள்ளன.'
      ),
      working: {
        2: {
          en: 'The derived equation duplicates (3). Set z freely, express x using (3), then obtain y from (1).',
          ta: 'கிடைத்த சமன்பாடு (3)-ஐப் போலவே உள்ளது. z-ஐத் தன்னிச்சையாகத் தேர்ந்தெடுத்து, (3)-லிருந்து x-ஐயும் (1)-லிருந்து y-ஐயும் காண்க.',
          math: display(
            String.raw`\begin{aligned}(4)-(3)&:\quad 0=0\\z&=t,\quad t\in\mathbb{R}\\x&=3+2t,\quad y=\frac{3-t}{2}\end{aligned}`,
            '(4) − (3): 0 = 0. t ∈ ℝ. z = t. x = 3 + 2t. y = (3 − t)/2.'
          )
        }
      },
      stages: [
        stage([0, 1], 1, 'Find the repeated condition', 'திரும்ப வரும் நிபந்தனையைக் காண்க'),
        stage([2], 1, 'Show a variable is free', 'ஒரு மாறியைத் தன்னிச்சையாகத் தேர்ந்தெடுக்கலாம் எனக் காட்டுக')
      ]
    },
    'c10-3-ex3-1-q2-ii': {
      understand: bilingual(
        'A solution would have to satisfy every equation at once. If two equations require the same expression to take different values, no triple can satisfy both.',
        'ஒரு தீர்வு ஒரே நேரத்தில் எல்லாச் சமன்பாடுகளையும் நிறைவு செய்ய வேண்டும். ஒரே கோவை இரு வெவ்வேறு மதிப்புகளைப் பெற வேண்டும் என இரு சமன்பாடுகள் கூறினால், இரண்டையும் நிறைவு செய்யும் மதிப்பு மூவணி இல்லை.'
      ),
      plan: bilingual(
        'Expand the brackets in the first equation and collect its variable terms on the left. Compare its left-hand side with that of the third equation, then subtract.',
        'முதல் சமன்பாட்டில் அடைப்புக்குறியை விரித்து மாறி உள்ள உறுப்புகளை இடப்பக்கம் கொண்டு வருக. அந்த இடப்பக்கத்தை மூன்றாம் சமன்பாட்டின் இடப்பக்கத்துடன் ஒப்பிட்டுப் பின் கழிக்கவும்.'
      ),
      verify: bilingual(
        'The first equation requires the expression to be positive 3 and the third requires it to be negative one-half. Meeting the second equation could never remove the conflict between those two.',
        'முதல் சமன்பாட்டின்படி கோவையின் மதிப்பு மிகை 3. மூன்றாம் சமன்பாட்டின்படி அது எதிர்ம அரை. இரண்டாவது சமன்பாட்டை நிறைவு செய்தாலும் இந்த இரண்டிற்கிடையிலான முரண்பாடு நீங்காது.'
      ),
      working: {
        2: {
          en: 'Zero cannot equal seven halves, so the system has no solution.',
          ta: 'பூச்சியம் ஏழு அரைகளுக்குச் சமமாக முடியாது. எனவே சமன்பாட்டுத் தொகுப்பிற்குத் தீர்வு இல்லை.',
          math: display(String.raw`0=\dfrac{7}{2}`, '0 = 7/2')
        }
      },
      stages: [
        stage([0], 1, 'Compare the equations in standard form', 'திட்ட வடிவில் சமன்பாடுகளை ஒப்பிடுக'),
        stage([1, 2], 1, 'Exhibit the contradiction', 'முரண்பாட்டைக் காட்டுக')
      ]
    },
    'c10-3-ex3-1-q2-iii': {
      understand: bilingual(
        'The three fractions are equal, and the three unknowns also have a given sum. Their denominators are fixed nonzero numbers, so cross-multiplication preserves each equality.',
        'மூன்று பின்னங்களும் சமம். மூன்று மாறிகளின் கூடுதலும் கொடுக்கப்பட்டுள்ளது. பின்னங்களின் பகுதிகள் நிலையான பூச்சியமற்ற எண்கள் என்பதால், குறுக்குப் பெருக்கல் ஒவ்வொரு சமனையும் மாற்றாது.'
      ),
      plan: bilingual(
        'Write two equations by cross-multiplying neighboring fractions. Express y and z in terms of x, then use the given sum to determine the scale of all three values.',
        'அடுத்தடுத்த பின்னங்களைக் குறுக்குப் பெருக்கி இரு சமன்பாடுகளை அமைக்கவும். y, z ஆகியவற்றை x மூலம் எழுதுக. பின் கொடுக்கப்பட்ட கூடுதலைப் பயன்படுத்தி மூன்று மதிப்புகளையும் தீர்மானிக்கவும்.'
      ),
      verify: bilingual(
        'With 3, 9 and 15, the fraction numerators are 24, 18 and 12. Dividing by their respective denominators gives 6 each time. The values also add to 27.',
        '3, 9, 15 ஆகியவற்றைப் பிரதியிட்டால் பின்னங்களின் தொகுதிகள் 24, 18, 12. அவற்றை உரிய பகுதிகளால் வகுத்தால் ஒவ்வொரு முறையும் 6 கிடைக்கும். மூன்று எண்களின் கூடுதல் 27 ஆகும்.'
      ),
      stages: [
        stage([0], 1, 'Cross-multiply the fractions', 'பின்னங்களைக் குறுக்குப் பெருக்குக'),
        stage([1], 1, 'Express y and z in terms of x', 'y, z ஆகியவற்றை x மூலம் எழுதுக'),
        stage([2], 1, 'Use the sum to find the sole solution', 'கூடுதலைக் கொண்டு ஒரே தீர்வைக் காண்க')
      ]
    },
    'c10-3-ex3-1-q3': {
      understand: bilingual(
        'Three present ages are unknown. The average determines their total. The four-times relationship compares the ages four years ago, so both people in that condition were four years younger.',
        'மூவரின் தற்போதைய வயதும் தெரியாது. சராசரி அவற்றின் கூடுதலைத் தருகிறது. நான்கு மடங்கு என்ற உறவு நான்கு ஆண்டுகளுக்கு முந்தைய வயதுகளை ஒப்பிடுகிறது. அந்த நிபந்தனையில் உள்ள இருவரின் வயதிலும் நான்கைக் கழிக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Multiply the weighted-age equation by 12 to clear all three denominators at once. Use the total-age equation to remove the father’s age from it. Then substitute the grandfather’s age expressed in terms of Vani’s age.',
        'பின்ன வயதுச் சமன்பாட்டை 12 ஆல் பெருக்கி மூன்று பகுதிகளையும் ஒரே முறையில் நீக்குக. மொத்த வயதுச் சமன்பாட்டைக் கொண்டு அதிலிருந்து தந்தையின் வயதை நீக்குக. பின்னர் வாணியின் வயதைக் கொண்டு எழுதிய தாத்தாவின் வயதைப் பிரதியிடுக.'
      ),
      verify: bilingual(
        'The ages sum to 159 years, so their average is 53 years. The weighted parts are 42, 17 and 6 years and add to 65 years. Four years earlier, the grandfather was 80 and Vani was 20, giving the stated ratio.',
        'வயதுகளின் கூடுதல் 159 ஆண்டுகள். எனவே சராசரி 53 ஆண்டுகள். கொடுக்கப்பட்ட பின்னப் பகுதிகள் 42, 17, 6 ஆண்டுகள். அவற்றின் கூடுதல் 65 ஆண்டுகள். நான்கு ஆண்டுகளுக்கு முன்பு தாத்தாவுக்கு 80 வயதும் வாணிக்கு 20 வயதும் இருந்ததால் கூறப்பட்ட விகிதம் பொருந்துகிறது.'
      ),
      stages: [
        stage([0], 1, 'Model the three age conditions', 'மூன்று வயது நிபந்தனைகளுக்கும் சமன்பாடுகளை அமைக்கவும்'),
        stage([1, 2], 2, 'Clear denominators and eliminate one age', 'பகுதிகளை நீக்கி ஒரு வயது மாறியை நீக்குக'),
        stage([3], 2, 'Recover the three present ages', 'மூவரின் தற்போதைய வயதுகளைக் காண்க')
      ]
    },
    'c10-3-ex3-1-q4': {
      understand: bilingual(
        'The hundreds and units digits exchange their place values when the number is reversed. The tens digit stays in place. Each unknown is a digit and the original hundreds digit is nonzero.',
        'எண்ணைத் திருப்பி எழுதும்போது நூறாம், ஒன்றாம் இட இலக்கங்கள் தங்கள் இடமதிப்புகளை மாற்றிக் கொள்கின்றன. பத்தாம் இட இலக்கம் மாறாது. ஒவ்வொரு மாறியும் ஓர் இலக்கம். அசல் எண்ணின் நூறாம் இட இலக்கம் பூச்சியமல்ல.'
      ),
      plan: bilingual(
        'Write original and reversed numbers using place values 100, 10 and 1. The third condition directly gives the units digit from the other digits, so substitute it into the sum and reversal conditions.',
        '100, 10, 1 என்ற இடமதிப்புகளைக் கொண்டு அசல் எண்ணையும் திருப்பிய எண்ணையும் எழுதுக. மூன்றாவது நிபந்தனையிலிருந்து மற்ற இலக்கங்கள் மூலம் ஒன்றாம் இட இலக்கம் நேரடியாகக் கிடைக்கிறது. அதை இலக்கக் கூடுதல் மற்றும் திருப்பிய எண் நிபந்தனைகளில் பிரதியிடுக.'
      ),
      verify: bilingual(
        'The digits 1, 3 and 7 sum to 11, and adding 1 to twice 3 gives 7. Reversing 137 gives 731. Five times 137 is 685, and adding 46 gives the same 731.',
        '1, 3, 7 ஆகிய இலக்கங்களின் கூடுதல் 11. 3-இன் இரு மடங்குடன் 1-ஐக் கூட்டினால் 7. 137-ஐத் திருப்பி எழுதினால் 731. 137-இன் ஐந்து மடங்கு 685. அதனுடன் 46-ஐக் கூட்டினாலும் 731 கிடைக்கும்.'
      ),
      stages: [
        stage([0], 1, 'Translate the digit conditions', 'இலக்க நிபந்தனைகளைச் சமன்பாடுகளாக எழுதுக'),
        stage([1, 2], 2, 'Use place values and eliminate the units digit', 'இடமதிப்புகளைப் பயன்படுத்தி ஒன்றாம் இட இலக்கத்தை நீக்குக'),
        stage([3], 2, 'Solve and form the original number', 'தீர்த்து அசல் எண்ணை அமைக்கவும்')
      ]
    },
    'c10-3-ex3-1-q5': {
      understand: bilingual(
        'We need the counts of three kinds of notes. Exchanging the first two counts leaves the total number of notes and the count of ₹20 notes unchanged. Only the total value changes.',
        'மூன்று வகை நோட்டுகளின் எண்ணிக்கைகளைக் காண வேண்டும். முதல் இரு எண்ணிக்கைகளை இடமாற்றினாலும் மொத்த நோட்டுகளின் எண்ணிக்கையும் ₹20 நோட்டுகளின் எண்ணிக்கையும் மாறாது. மொத்தப் பண மதிப்பு மட்டுமே மாறும்.'
      ),
      plan: bilingual(
        'Write the value before the exchange and after it. Their difference isolates the difference in the first two counts because the ₹20 contribution cancels. Combine this with the total count and initial value.',
        'இடமாற்றத்திற்கு முன்னும் பின்னும் உள்ள மதிப்புகளை எழுதுக. அவற்றின் வித்தியாசத்தில் ₹20 நோட்டுகளின் மதிப்பு நீங்குவதால் முதல் இரு எண்ணிக்கைகளின் வித்தியாசம் மட்டும் கிடைக்கும். இதனை மொத்த எண்ணிக்கையுடனும் ஆரம்ப மதிப்புடனும் இணைக்கவும்.'
      ),
      verify: bilingual(
        'The counts add to 12. Their original values are ₹35, ₹30 and ₹40, giving ₹105. Swapping the first two counts changes those values to ₹15, ₹70 and ₹40, giving ₹125 as required.',
        'நோட்டுகளின் எண்ணிக்கைகளின் கூடுதல் 12. அவற்றின் ஆரம்ப மதிப்புகள் ₹35, ₹30, ₹40. மொத்தம் ₹105. முதல் இரு எண்ணிக்கைகளை இடமாற்றினால் மதிப்புகள் ₹15, ₹70, ₹40 ஆகின்றன. தேவையான மொத்தம் ₹125 கிடைக்கிறது.'
      ),
      stages: [
        stage([0], 1, 'Model the counts and values', 'எண்ணிக்கைகளுக்கும் மதிப்புகளுக்கும் சமன்பாடுகளை அமைக்கவும்'),
        stage([1, 2], 2, 'Remove the ₹20-note count', '₹20 நோட்டுகளின் எண்ணிக்கை மாறியை நீக்குக'),
        stage([3], 2, 'Find each note count', 'ஒவ்வொரு வகை நோட்டின் எண்ணிக்கையைக் காண்க')
      ]
    },
    'c10-3-example-3-9': {
      understand: bilingual(
        'Each sentence gives a different weighted combination of the same three numbers. In the second and third sentences, identify what is being subtracted and what it is subtracted from.',
        'ஒவ்வொரு வாக்கியமும் அதே மூன்று எண்களின் வெவ்வேறு மடங்குகளைக் கொண்டு அமைந்துள்ளது. இரண்டாம் மற்றும் மூன்றாம் வாக்கியங்களில் எந்த உறுப்பை எதிலிருந்து கழிக்க வேண்டும் என்பதைப் பிரித்தறிக.'
      ),
      plan: bilingual(
        'Write three linear equations. Match the coefficients of x before subtracting pairs, creating two equations in y and z. Their z coefficients are opposites, so adding gives y.',
        'மூன்று நேரியல் சமன்பாடுகளை எழுதுக. சோடியாகக் கழிப்பதற்கு முன் x-இன் கெழுக்களைச் சமமாக்கவும். இதனால் y, z உள்ள இரு சமன்பாடுகள் கிடைக்கும். அவற்றில் z-இன் கெழுக்கள் எதிரெண்கள் என்பதால் கூட்டினால் y கிடைக்கும்.'
      ),
      verify: bilingual(
        'Evaluate the three sentences in their original order. For the second, the first number plus three times the third is 8, and subtracting three times the second leaves 2. For the third, twice the first plus three times the second is 4, and subtracting the third leaves 1. The first weighted sum is 5.',
        'மூன்று வாக்கியங்களையும் அசல் வரிசையில் கணக்கிடுக. இரண்டாவதில் முதல் எண்ணுடன் மூன்றாம் எண்ணின் மும்மடங்கைக் கூட்டினால் 8. அதிலிருந்து இரண்டாம் எண்ணின் மும்மடங்கைக் கழித்தால் 2. மூன்றாவதில் முதல் எண்ணின் இருமடங்கையும் இரண்டாம் எண்ணின் மும்மடங்கையும் கூட்டினால் 4. அதிலிருந்து மூன்றாம் எண்ணைக் கழித்தால் 1. முதல் வாக்கியத்தின் கூடுதல் 5.'
      ),
      working: {
        0: {
          en: 'Call the numbers x, y and z in order and translate the three sentences into equations.',
          ta: 'எண்களை முறையே x, y, z எனக் கொண்டு மூன்று வாக்கியங்களையும் சமன்பாடுகளாக எழுதுக.'
        }
      },
      stages: [
        stage([0], 1, 'Translate the three sentences', 'மூன்று வாக்கியங்களையும் சமன்பாடுகளாக எழுதுக'),
        stage([1], 2, 'Eliminate x from two pairs of equations', 'இரு சமன்பாட்டுச் சோடிகளிலிருந்து x-ஐ நீக்குக'),
        stage([2], 2, 'Solve and back-substitute', 'தீர்த்துப் பின்பிரதியிடுக')
      ]
    },
    "c10-3-ex3-2-q1-i": {
      understand: bilingual("Find a polynomial that divides both expressions. The quartic and cubic both have numerical content 1, so there is no extra numerical factor to retain.", "இரு கோவைகளையும் மீதியின்றி வகுக்கும் பல்லுறுப்புக் கோவையைக் காண்க. நான்காம் படி, மூன்றாம் படிக் கோவைகளின் கெழுக்களின் மீ.பெ.வ. தலா 1 என்பதால் தனி எண் காரணி தேவையில்லை."),
      plan: bilingual("Divide the quartic by the cubic. Remove the numerical factor 3 from the remainder and apply the next division to its primitive quadratic part.", "நான்காம் படிக் கோவையை மூன்றாம் படிக் கோவையால் வகுக்க. மீதியிலிருந்து எண் காரணி 3-ஐ நீக்கி, கிடைக்கும் இரண்டாம் படிக் கோவையால் அடுத்த வகுத்தலைச் செய்க."),
      verify: bilingual("The answer factors as (x − 1)(x + 3). Dividing the two original polynomials by it leaves x² + x + 1 and x − 1. The first quotient is 3 at x = 1, so the quotients have no common nonconstant factor.", "விடையை (x − 1)(x + 3) எனக் காரணிப்படுத்தலாம். அசல் கோவைகளை இதனால் வகுத்தால் x² + x + 1, x − 1 கிடைக்கின்றன. x = 1 இல் முதல் ஈவு 3 என்பதால் ஈவுகளுக்குப் பொதுவான மாறிக் காரணி இல்லை."),
      working: {
        0: {math: display("\\begin{aligned}x^4+3x^3-x-3&=(x+2)(x^3+x^2-5x+3)\\\\&\\quad +(3x^2+6x-9)\\end{aligned}", "x⁴ + 3x³ − x − 3 = (x + 2)(x³ + x² − 5x + 3) + (3x² + 6x − 9)"), mathTa: display("\\begin{aligned}x^4+3x^3-x-3&=(x+2)(x^3+x^2-5x+3)\\\\&\\quad +(3x^2+6x-9)\\end{aligned}", "x⁴ + 3x³ − x − 3 = (x + 2)(x³ + x² − 5x + 3) + (3x² + 6x − 9)")},
        2: {math: display("\\begin{aligned}x^3+x^2-5x+3&=(x-1)(x^2+2x-3)+0\\\\\\text{GCD}&=x^2+2x-3\\end{aligned}", "x³ + x² − 5x + 3 = (x − 1)(x² + 2x − 3) + 0 ⇒ GCD = x² + 2x − 3"), mathTa: display("\\begin{aligned}x^3+x^2-5x+3&=(x-1)(x^2+2x-3)+0\\\\\\text{மீ.பெ.வ}&=x^2+2x-3\\end{aligned}", "x³ + x² − 5x + 3 = (x − 1)(x² + 2x − 3) + 0 ⇒ மீ.பெ.வ = x² + 2x − 3")}
      },
      stages: [
        stage([0], 1, "Divide the quartic by the cubic", "நான்காம் படிக் கோவையை மூன்றாம் படிக் கோவையால் வகுக்க"),
        stage([1], 1, "Reduce the remainder to a primitive quadratic", "மீதியிலிருந்து எண் காரணியை நீக்குக"),
        stage([2], 1, "Check the next remainder", "அடுத்த மீதியைச் சரிபார்க்க")
      ]
    },
    "c10-3-ex3-2-q1-ii": {
      understand: bilingual("Find the GCD of x⁴ − 1 and the cubic with leading terms x³ − 11x². Both polynomials have numerical content 1.", "x⁴ − 1 மற்றும் x³ − 11x² எனத் தொடங்கும் மூன்றாம் படிக் கோவையின் மீ.பெ.வ. காண்க. இரு கோவைகளின் கெழுக்களின் மீ.பெ.வ. தலா 1."),
      plan: bilingual("Use x + 11 as the first quotient. The even-power terms in the resulting remainder have common numerical factor 120.", "x + 11-ஐ முதல் ஈவாகப் பெறுக. மீதியிலுள்ள உறுப்புகளுக்கு 120 ஒரு பொது எண் காரணி."),
      verify: bilingual("The quotients by x² + 1 are x² − 1 and x − 11. Since x² − 1 is 120 at x = 11, these quotients share no nonconstant factor.", "x² + 1 ஆல் வகுத்த ஈவுகள் x² − 1 மற்றும் x − 11. x = 11 இல் x² − 1 இன் மதிப்பு 120 என்பதால் இரு ஈவுகளுக்கும் பொதுவான மாறிக் காரணி இல்லை."),
      working: {
        0: {math: display("\\begin{aligned}x^4-1&=(x+11)(x^3-11x^2+x-11)\\\\&\\quad +(120x^2+120)\\end{aligned}", "x⁴ − 1 = (x + 11)(x³ − 11x² + x − 11) + (120x² + 120)"), mathTa: display("\\begin{aligned}x^4-1&=(x+11)(x^3-11x^2+x-11)\\\\&\\quad +(120x^2+120)\\end{aligned}", "x⁴ − 1 = (x + 11)(x³ − 11x² + x − 11) + (120x² + 120)")},
        2: {math: display("\\begin{aligned}x^3-11x^2+x-11&=(x-11)(x^2+1)+0\\\\\\text{GCD}&=x^2+1\\end{aligned}", "x³ − 11x² + x − 11 = (x − 11)(x² + 1) + 0 ⇒ GCD = x² + 1"), mathTa: display("\\begin{aligned}x^3-11x^2+x-11&=(x-11)(x^2+1)+0\\\\\\text{மீ.பெ.வ}&=x^2+1\\end{aligned}", "x³ − 11x² + x − 11 = (x − 11)(x² + 1) + 0 ⇒ மீ.பெ.வ = x² + 1")}
      },
      stages: [
        stage([0], 1, "Find the first quotient and remainder", "முதல் ஈவையும் மீதியையும் காண்க"),
        stage([1], 1, "Remove the factor 120", "120 என்ற காரணியை நீக்குக"),
        stage([2], 1, "Use the zero remainder", "பூச்சிய மீதியிலிருந்து மீ.பெ.வ. காண்க")
      ]
    },
    "c10-3-ex3-2-q1-iii": {
      understand: bilingual("Each polynomial has a factor x. Their numerical contents are 3 and 2, and the remaining cubic factors may contribute another common divisor.", "இரு கோவைகளிலும் x ஒரு காரணி. அவற்றிலிருந்து வெளியே எடுக்கக்கூடிய மிகப்பெரிய எண் காரணிகள் 3 மற்றும் 2. மீதமுள்ள மூன்றாம் படிக் கோவைகளிலும் பொதுக்காரணி இருக்கலாம்."),
      plan: bilingual("Take out 3x and 2x, keeping x as their common factor. Divide the primitive cubic from the second polynomial by the primitive cubic from the first.", "3x, 2x ஆகியவற்றை முறையே வெளியே எடுத்து, பொதுக்காரணி x-ஐ வைத்துக்கொள்ளவும். இரண்டாவது கோவையின் மீதமுள்ள மூன்றாம் படிக் காரணியை முதலாவதின் மூன்றாம் படிக் காரணியால் வகுக்க."),
      verify: bilingual("Direct factorisation gives x(x + 2)² as the common part. The quotients are 3(x − 2) and 2(2x − 1). Their numerical contents are coprime and their linear factors have distinct roots.", "நேரடிக் காரணிப்படுத்தலில் x(x + 2)² பொதுப்பகுதியாகிறது. ஈவுகள் 3(x − 2), 2(2x − 1). அவற்றின் எண் காரணிகள் 3, 2 சார்பகா எண்கள். நேரியல் காரணிகளின் மூலங்களும் வேறுபடுகின்றன."),
      working: {
        0: {math: display("\\begin{aligned}f(x)&=3x(x^3+2x^2-4x-8)\\\\g(x)&=2x(2x^3+7x^2+4x-4)\\\\\\gcd(3x,2x)&=x\\end{aligned}", "f(x) = 3x(x³ + 2x² − 4x − 8). g(x) = 2x(2x³ + 7x² + 4x − 4). GCD(3x, 2x) = x."), mathTa: display("\\begin{aligned}f(x)&=3x(x^3+2x^2-4x-8)\\\\g(x)&=2x(2x^3+7x^2+4x-4)\\\\\\text{மீ.பெ.வ}(3x,2x)&=x\\end{aligned}", "f(x) = 3x(x³ + 2x² − 4x − 8). g(x) = 2x(2x³ + 7x² + 4x − 4). மீ.பெ.வ(3x, 2x) = x.")},
        1: {math: display("\\begin{aligned}2x^3+7x^2+4x-4&=2(x^3+2x^2-4x-8)\\\\&\\quad +3(x^2+4x+4)\\end{aligned}", "2x³ + 7x² + 4x − 4 = 2(x³ + 2x² − 4x − 8) + 3(x² + 4x + 4)"), mathTa: display("\\begin{aligned}2x^3+7x^2+4x-4&=2(x^3+2x^2-4x-8)\\\\&\\quad +3(x^2+4x+4)\\end{aligned}", "2x³ + 7x² + 4x − 4 = 2(x³ + 2x² − 4x − 8) + 3(x² + 4x + 4)")},
        2: {math: display("\\begin{aligned}x^3+2x^2-4x-8&=(x-2)(x^2+4x+4)+0\\\\\\text{GCD}&=x(x^2+4x+4)\\end{aligned}", "x³ + 2x² − 4x − 8 = (x − 2)(x² + 4x + 4) + 0 ⇒ GCD = x(x² + 4x + 4)"), mathTa: display("\\begin{aligned}x^3+2x^2-4x-8&=(x-2)(x^2+4x+4)+0\\\\\\text{மீ.பெ.வ}&=x(x^2+4x+4)\\end{aligned}", "x³ + 2x² − 4x − 8 = (x − 2)(x² + 4x + 4) + 0 ⇒ மீ.பெ.வ = x(x² + 4x + 4)")}
      },
      stages: [
        stage([0], 1, "Extract 3x and 2x", "3x, 2x ஆகியவற்றை வெளியே எடுக்க"),
        stage([1], 1, "Divide the remaining cubics", "மூன்றாம் படிக் கோவைகளை வகுக்க"),
        stage([2], 1, "Restore the common factor x", "பொதுக்காரணி x-ஐ மீண்டும் பெருக்குக")
      ]
    },
    "c10-3-ex3-2-q1-iv": {
      understand: bilingual("All coefficients of the first polynomial have GCD 3, and all coefficients of the second have GCD 6. The common numerical part is therefore 3.", "முதல் கோவையின் கெழுக்களின் மீ.பெ.வ. 3, இரண்டாம் கோவையின் கெழுக்களின் மீ.பெ.வ. 6. எனவே பொது எண் காரணி 3."),
      plan: bilingual("Take out 3 and 6 before dividing. Subtract the first primitive cubic from the second, divide by the resulting quadratic and restore the common numerical factor.", "வகுத்தலுக்கு முன் 3, 6 ஆகியவற்றை வெளியே எடுக்க. இரண்டாவது மூன்றாம் படிக் கோவையிலிருந்து முதலாவதைக் கழிக்க. கிடைக்கும் இரண்டாம் படிக் கோவையால் வகுத்துப் பொது எண் காரணி 3-ஐ மீண்டும் பெருக்குக."),
      verify: bilingual("Dividing by 3(x² + 1) leaves x + 1 and 2(x + 2). Their different linear roots leave no additional common polynomial factor, and x + 1 has numerical content 1.", "3(x² + 1) ஆல் வகுத்தால் x + 1, 2(x + 2) கிடைக்கின்றன. அவற்றின் நேரியல் மூலங்கள் வேறுபடுகின்றன. மேலும் x + 1 இன் கெழுக்களின் மீ.பெ.வ. 1."),
      working: {
        0: {en: "The numerical contents of the two polynomials are 3 and 6. Factor these out before computing the polynomial part. Their numerical GCD is 3.", math: display("\\begin{aligned}f(x)&=3(x^3+x^2+x+1)\\\\g(x)&=6(x^3+2x^2+x+2)\\\\\\gcd(3,6)&=3\\end{aligned}", "f(x) = 3(x³ + x² + x + 1). g(x) = 6(x³ + 2x² + x + 2). GCD(3, 6) = 3."), mathTa: display("\\begin{aligned}f(x)&=3(x^3+x^2+x+1)\\\\g(x)&=6(x^3+2x^2+x+2)\\\\\\text{மீ.பெ.வ}(3,6)&=3\\end{aligned}", "f(x) = 3(x³ + x² + x + 1). g(x) = 6(x³ + 2x² + x + 2). மீ.பெ.வ(3, 6) = 3.")},
        1: {math: display("\\begin{aligned}x^3+2x^2+x+2&=(x^3+x^2+x+1)\\\\&\\quad +(x^2+1)\\end{aligned}", "x³ + 2x² + x + 2 = (x³ + x² + x + 1) + (x² + 1)"), mathTa: display("\\begin{aligned}x^3+2x^2+x+2&=(x^3+x^2+x+1)\\\\&\\quad +(x^2+1)\\end{aligned}", "x³ + 2x² + x + 2 = (x³ + x² + x + 1) + (x² + 1)")},
        2: {math: display("\\begin{aligned}x^3+x^2+x+1&=(x+1)(x^2+1)+0\\\\\\text{GCD}&=3(x^2+1)\\end{aligned}", "x³ + x² + x + 1 = (x + 1)(x² + 1) + 0 ⇒ GCD = 3(x² + 1)"), mathTa: display("\\begin{aligned}x^3+x^2+x+1&=(x+1)(x^2+1)+0\\\\\\text{மீ.பெ.வ}&=3(x^2+1)\\end{aligned}", "x³ + x² + x + 1 = (x + 1)(x² + 1) + 0 ⇒ மீ.பெ.வ = 3(x² + 1)")}
      },
      stages: [
        stage([0], 1, "Find the common numerical part", "பொது எண் காரணியைக் காண்க"),
        stage([1], 1, "Subtract the primitive cubics", "மூன்றாம் படிக் கோவைகளைக் கழிக்க"),
        stage([2], 1, "Restore the factor 3", "3 என்ற காரணியை மீண்டும் பெருக்குக")
      ]
    },
    "c10-3-ex3-2-q2-i": {
      understand: bilingual("Find the smallest common multiple of the two monomials by comparing their numerical and variable factors.", "இரு ஓருறுப்புக் கோவைகளின் எண் காரணிகளையும் மாறிக் காரணிகளையும் ஒப்பிட்டு மீ.சி.ம. காண்க."),
      plan: bilingual("Use the least common multiple of 4 and 8 with the highest powers of x and y. Both of those powers occur in the second term.", "4, 8 ஆகியவற்றின் மீ.சி.ம. உடன் x, y ஆகியவற்றின் மிகப்பெரிய அடுக்குகளைப் பெருக்குக. இரண்டு அடுக்குகளும் இரண்டாவது உறுப்பிலேயே உள்ளன."),
      verify: bilingual("The second term is 2xy times the first. Its quotients by the two inputs are 2xy and 1, so the second term itself is the least common multiple.", "இரண்டாவது உறுப்பு முதலாவதின் 2xy மடங்கு. இரு உறுப்புகளாலும் வகுத்தால் முறையே 2xy, 1 வருவதால் இரண்டாவது உறுப்பே மீ.சி.ம."),
      stages: [
        stage([0], 1, "Compare 4 and 8", "4, 8 ஆகியவற்றை ஒப்பிடுக"),
        stage([1], 1, "Keep the higher powers of x and y", "x, y ஆகியவற்றின் மிகை அடுக்குகளை எடுக்க"),
        stage([2], 1, "Multiply the selected factors", "தேர்ந்தெடுத்த காரணிகளைப் பெருக்குக")
      ]
    },
    "c10-3-ex3-2-q2-ii": {
      understand: bilingual("Compare 9a³b² with 12a²b²c. Both contain b², a has different powers, and only the second term contains c.", "9a³b², 12a²b²c ஆகியவற்றை ஒப்பிடுக. இரண்டிலும் b² உள்ளது. a-இன் அடுக்குகள் வேறுபடுகின்றன. c இரண்டாவது உறுப்பில் மட்டும் உள்ளது."),
      plan: bilingual("Use prime powers to find the numerical LCM. Then keep a³, b² and c using the highest exponent of each variable.", "பகா எண் அடுக்குகளால் எண் கெழுக்களின் மீ.சி.ம. காண்க. பின்னர் ஒவ்வொரு மாறிக்கும் மிகப்பெரிய அடுக்கைத் தேர்ந்தெடுத்து a³, b², c ஆகியவற்றை வைத்துக்கொள்ளவும்."),
      verify: bilingual("36a³b²c is the first term multiplied by 4c and the second term multiplied by 3a. Each numerical or variable power is already required by one of the inputs.", "முதல் உறுப்பை 4c ஆலும் இரண்டாவது உறுப்பை 3a ஆலும் பெருக்கினால் 36a³b²c கிடைக்கும். இதில் உள்ள ஒவ்வொரு எண் அல்லது மாறி அடுக்கும் கொடுக்கப்பட்ட ஓர் உறுப்புக்குத் தேவைப்படுகிறது."),
      historicalMarks: 2,
      stages: [
        stage([0], 1, "Find the coefficient LCM", "எண் கெழுக்களின் மீ.சி.ம. காண்க"),
        stage([1, 2], 1, "Select variable powers and combine", "மாறி அடுக்குகளைத் தேர்ந்தெடுத்துப் பெருக்குக")
      ]
    },
    "c10-3-ex3-2-q2-iii": {
      understand: bilingual("Three monomials are given. The numerical factors come from all three terms, while the middle term has both m² and n².", "மூன்று ஓருறுப்புக் கோவைகள் கொடுக்கப்பட்டுள்ளன. மூன்றின் எண் கெழுக்களையும் கவனிக்க வேண்டும். நடு உறுப்பில் m², n² இரண்டும் உள்ளன."),
      plan: bilingual("Find the numerical LCM of 16, 12 and 8, then combine it with m²n², which supplies the greatest variable powers.", "16, 12, 8 ஆகியவற்றின் எண் மீ.சி.ம. காண்க. அதனை மிகப்பெரிய மாறி அடுக்குகளைக் கொண்ட m²n² உடன் பெருக்குக."),
      verify: bilingual("The quotients of 48m²n² by the three monomials are 3mn², 4 and 6m². The factor 16 is required by the first coefficient, and the factor 3 and squared variable powers are required by the second.", "48m²n²-ஐ மூன்று உறுப்புகளால் வகுத்தால் 3mn², 4, 6m² கிடைக்கின்றன. முதல் கெழுவுக்கு 16 தேவை. இரண்டாவது உறுப்புக்கு 3, m², n² தேவை."),
      stages: [
        stage([0], 1, "Compare 16, 12 and 8", "16, 12, 8 ஆகியவற்றை ஒப்பிடுக"),
        stage([1], 1, "Take m² and n²", "m², n² ஆகியவற்றை எடுக்க"),
        stage([2], 1, "Combine the coefficient and variable parts", "எண் கெழுவையும் மாறிப் பகுதியையும் பெருக்குக")
      ]
    },
    "c10-3-ex3-2-q2-iv": {
      understand: bilingual("Both expressions are quadratic in p. Their linear factors may overlap, which affects how many copies the LCM needs.", "இரண்டும் p-இல் இரண்டாம் படிக் கோவைகள். பொதுவான நேரியல் காரணி இருந்தால் அதன் தேவைப்படும் அடுக்கை மட்டும் மீ.சி.ம.யில் எடுக்க வேண்டும்."),
      plan: bilingual("Split −3p using −p − 2p in the first expression. Use a difference of squares in the second and retain the union of the resulting factors.", "முதல் கோவையில் −3p-ஐ −p − 2p எனப் பிரிக்க. இரண்டாவதில் வர்க்கங்களின் வித்தியாசத்தைப் பயன்படுத்தி, கிடைக்கும் எல்லாக் காரணிகளையும் எடுக்க."),
      verify: bilingual("The product (p − 1)(p − 2)(p + 2) leaves quotients p + 2 and p − 1. The two inputs both require one copy of p − 2, and each of the other factors is required by one input.", "(p − 1)(p − 2)(p + 2) என்ற பெருக்கற்பலனின் ஈவுகள் p + 2, p − 1. இரு கோவைகளுக்கும் p − 2 இன் ஓர் அடுக்கு தேவை. மற்ற ஒவ்வொரு காரணியும் ஒரு கோவைக்குத் தேவை."),
      stages: [
        stage([0], 1, "Factor the first quadratic", "முதல் இரண்டாம் படிக் கோவையைக் காரணிப்படுத்துக"),
        stage([1], 1, "Factor the difference of squares", "வர்க்க வித்தியாசத்தைக் காரணிப்படுத்துக"),
        stage([2], 1, "Include each required linear factor", "தேவையான நேரியல் காரணிகளை எடுக்க")
      ]
    },
    "c10-3-ex3-2-q2-v": {
      understand: bilingual("The first quadratic has integer linear factors. The second expression has numerical content 4 and a difference of squares.", "முதல் இரண்டாம் படிக் கோவைக்கு முழு எண் கெழுக்களுள்ள நேரியல் காரணிகள் உள்ளன. இரண்டாவது கோவையில் 4 பொது எண் காரணி. அதை வெளியே எடுத்தால் வர்க்க வித்தியாசம் கிடைக்கும்."),
      plan: bilingual("Use −6x + x to factor the first expression. Extract 4 from the second and keep the largest power needed of every resulting factor.", "முதல் கோவையில் −5x-ஐ −6x + x எனப் பிரித்துக் காரணிப்படுத்துக. இரண்டாவதிலிருந்து 4-ஐ வெளியே எடுத்து, ஒவ்வொரு காரணியின் தேவைப்படும் மிகப்பெரிய அடுக்கையும் எடுக்க."),
      verify: bilingual("Dividing the proposed multiple by the first input leaves 4(x + 3). Dividing by the second leaves 2x + 1. One copy of x − 3 covers the common linear factor.", "கிடைத்த மடங்கை முதல் கோவையால் வகுத்தால் 4(x + 3), இரண்டாவதால் வகுத்தால் 2x + 1 கிடைக்கிறது. பொதுவான நேரியல் காரணி x − 3 இன் ஓர் அடுக்கு போதும்."),
      stages: [
        stage([0], 1, "Split the middle term", "நடு உறுப்பைப் பிரிக்க"),
        stage([1], 1, "Take out 4 and factor the square difference", "4-ஐ வெளியே எடுத்து வர்க்க வித்தியாசத்தைக் காரணிப்படுத்துக"),
        stage([2], 1, "Collect factors with their greatest powers", "காரணிகளை மிகை அடுக்குகளுடன் தொகுக்க")
      ]
    },
    "c10-3-ex3-2-q2-vi": {
      understand: bilingual("The first two expressions contain powers of related binomials. The third is a difference of cubes, which may provide the same binomial again.", "முதல் இரு கோவைகளில் தொடர்புடைய ஈருறுப்புக் கோவைகளின் அடுக்குகள் உள்ளன. மூன்றாவது கனங்களின் வித்தியாசம். அதிலும் அதே ஈருறுப்புக் காரணி கிடைக்கலாம்."),
      plan: bilingual("Extract x and 2 inside the first two powers. Factor the two cubes in the third. Compare the exponents of 2x − 3y across all three.", "முதல் இரு கோவைகளின் அடைப்புக்குறிகளுக்குள் முறையே x, 2 ஆகியவற்றை வெளியே எடுக்க. மூன்றில் கன வித்தியாசத்தைக் காரணிப்படுத்துக. மூன்றிலும் 2x − 3y இன் அடுக்குகளை ஒப்பிடுக."),
      verify: bilingual("Write H = 2x − 3y and Q = 4x² + 6xy + 9y². The proposed multiple divided by the three inputs gives 8HQ, x²Q and 8x²H². The greatest needed power of H is 3, and Q occurs in the third input.", "H = 2x − 3y, Q = 4x² + 6xy + 9y² என்க. கிடைத்த மடங்கை மூன்று கோவைகளால் வகுத்தால் 8HQ, x²Q, 8x²H² கிடைக்கின்றன. H-க்குத் தேவைப்படும் மிகப்பெரிய அடுக்கு 3. Q மூன்றாவது கோவையில் உள்ளது."),
      working: {
        0: {math: display("\\begin{aligned}(2x^2-3xy)^2&=[x(2x-3y)]^2\\\\&=x^2(2x-3y)^2\\\\(4x-6y)^3&=[2(2x-3y)]^3\\\\&=2^3(2x-3y)^3\\end{aligned}", "(2x² − 3xy)² = [x(2x − 3y)]² = x²(2x − 3y)². (4x − 6y)³ = [2(2x − 3y)]³ = 2³(2x − 3y)³."), mathTa: display("\\begin{aligned}(2x^2-3xy)^2&=[x(2x-3y)]^2\\\\&=x^2(2x-3y)^2\\\\(4x-6y)^3&=[2(2x-3y)]^3\\\\&=2^3(2x-3y)^3\\end{aligned}", "(2x² − 3xy)² = [x(2x − 3y)]² = x²(2x − 3y)². (4x − 6y)³ = [2(2x − 3y)]³ = 2³(2x − 3y)³.")}
      },
      stages: [
        stage([0], 1, "Extract the shared binomial", "பொது ஈருறுப்புக் காரணியை வெளியே எடுக்க"),
        stage([1], 1, "Factor the difference of cubes", "கனங்களின் வித்தியாசத்தைக் காரணிப்படுத்துக"),
        stage([2], 1, "Assemble all required powers", "தேவையான அடுக்குகள் அனைத்தையும் தொகுக்க")
      ]
    },
    "c10-3-ex3-3-q1-i": {
      understand: bilingual("Find the GCD and LCM of 21x²y and 35xy², then compare their product with the product of the original monomials.", "21x²y, 35xy² ஆகியவற்றின் மீ.பெ.வ, மீ.சி.ம ஆகியவற்றைக் காண்க. அவற்றின் பெருக்கற்பலனை அசல் ஓருறுப்புக் கோவைகளின் பெருக்கற்பலனுடன் ஒப்பிடுக."),
      plan: bilingual("Write 21 and 35 as products of primes. Use the smaller powers of x and y for the GCD and the greater powers for the LCM.", "21, 35 ஆகியவற்றைப் பகா எண்களின் பெருக்கற்பலனாக எழுதுக. x, y இன் சிறிய அடுக்குகளை மீ.பெ.வ.க்கும் பெரிய அடுக்குகளை மீ.சி.ம.க்கும் எடுக்க."),
      verify: bilingual("The numerical products 21 × 35 and 7 × 105 both give 735. Both pairs have total exponent 3 for x and for y, so their products agree.", "21 × 35, 7 × 105 ஆகிய இரு எண் பெருக்கல்களிலும் 735 கிடைக்கிறது. இரு சோடிகளிலும் x, y ஆகியவற்றின் மொத்த அடுக்கு தலா 3. எனவே பெருக்கற்பலன்கள் சமம்."),
      working: {
        1: {math: display("\\begin{aligned}\\text{GCD}&=7xy\\\\\\text{LCM}&=3\\times5\\times7\\times x^2y^2\\\\&=105x^2y^2\\end{aligned}", "GCD = 7xy. LCM = 3 × 5 × 7 × x²y² = 105x²y²."), mathTa: display("\\begin{aligned}\\text{மீ.பெ.வ}&=7xy\\\\\\text{மீ.சி.ம}&=3\\times5\\times7\\times x^2y^2\\\\&=105x^2y^2\\end{aligned}", "மீ.பெ.வ = 7xy. மீ.சி.ம = 3 × 5 × 7 × x²y² = 105x²y².")},
        2: {math: display("\\begin{aligned}f(x)g(x)&=(21x^2y)(35xy^2)\\\\&=735x^3y^3\\\\\\text{LCM}\\times\\text{GCD}&=(105x^2y^2)(7xy)\\\\&=735x^3y^3\\end{aligned}", "f(x) × g(x) = (21x²y)(35xy²) = 735x³y³. LCM × GCD = (105x²y²)(7xy) = 735x³y³."), mathTa: display("\\begin{aligned}f(x)g(x)&=(21x^2y)(35xy^2)\\\\&=735x^3y^3\\\\\\text{மீ.சி.ம}\\times\\text{மீ.பெ.வ}&=(105x^2y^2)(7xy)\\\\&=735x^3y^3\\end{aligned}", "f(x) × g(x) = (21x²y)(35xy²) = 735x³y³. மீ.சி.ம × மீ.பெ.வ = (105x²y²)(7xy) = 735x³y³.")}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{GCD}&=7xy\\\\\\text{LCM}&=105x^2y^2\\end{aligned}", "GCD = 7xy. LCM = 105x²y²."),
        ta: display("\\begin{aligned}\\text{மீ.பெ.வ}&=7xy\\\\\\text{மீ.சி.ம}&=105x^2y^2\\end{aligned}", "மீ.பெ.வ = 7xy. மீ.சி.ம = 105x²y².")
      },
      stages: [
        stage([0], 1, "Separate prime and variable factors", "பகா எண் காரணிகளையும் மாறிக் காரணிகளையும் பிரிக்க"),
        stage([1], 1, "Read the smaller and larger powers", "சிறிய, பெரிய அடுக்குகளைத் தேர்ந்தெடுக்க"),
        stage([2], 1, "Compare the two products", "இரண்டு பெருக்கற்பலன்களையும் ஒப்பிடுக")
      ]
    },
    "c10-3-ex3-3-q1-ii": {
      understand: bilingual("One input already has the factor x + 1. The other is a sum of cubes, so it may have that same factor.", "முதல் கோவையில் x + 1 ஏற்கெனவே ஒரு காரணி. இரண்டாவது கனங்களின் கூடுதல் என்பதால் அதே காரணி அதிலும் இருக்கலாம்."),
      plan: bilingual("Factor x³ − 1 and x³ + 1 using the two cube identities. Count the shared factor when finding the GCD and each required factor when finding the LCM.", "கனங்களின் கூடுதல், வித்தியாச முற்றொருமைகளால் x³ − 1, x³ + 1 ஆகியவற்றைக் காரணிப்படுத்துக. பொதுக்காரணியை மீ.பெ.வ.யிலும் தேவைப்படும் எல்லாக் காரணிகளையும் மீ.சி.ம.யிலும் எடுக்க."),
      verify: bilingual("Both products contain two copies of x + 1. They also contain one copy each of x − 1, x² + x + 1 and x² − x + 1, so the products are equal.", "இரு பெருக்கற்பலன்களிலும் (x + 1)² உள்ளது. x − 1, x² + x + 1, x² − x + 1 ஆகிய காரணிகள் ஒவ்வொன்றும் ஓர் அடுக்கில் உள்ளன. எனவே பெருக்கற்பலன்கள் சமம்."),
      working: {
        1: {math: display("\\begin{aligned}\\text{GCD}&=x+1\\\\\\text{LCM}&=(x-1)(x+1)\\\\&\\quad\\times(x^2+x+1)(x^2-x+1)\\end{aligned}", "GCD = x + 1. LCM = (x − 1)(x + 1)(x² + x + 1)(x² − x + 1)."), mathTa: display("\\begin{aligned}\\text{மீ.பெ.வ}&=x+1\\\\\\text{மீ.சி.ம}&=(x-1)(x+1)\\\\&\\quad\\times(x^2+x+1)(x^2-x+1)\\end{aligned}", "மீ.பெ.வ = x + 1. மீ.சி.ம = (x − 1)(x + 1)(x² + x + 1)(x² − x + 1).")},
        2: {math: display("\\begin{aligned}f(x)g(x)&=(x^3-1)(x^3+1)(x+1)\\\\&=\\text{LCM}\\times\\text{GCD}\\end{aligned}", "f(x) × g(x) = (x³ − 1)(x³ + 1)(x + 1) = LCM × GCD."), mathTa: display("\\begin{aligned}f(x)g(x)&=(x^3-1)(x^3+1)(x+1)\\\\&=\\text{மீ.சி.ம}\\times\\text{மீ.பெ.வ}\\end{aligned}", "f(x) × g(x) = (x³ − 1)(x³ + 1)(x + 1) = மீ.சி.ம × மீ.பெ.வ.")}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{GCD}&=x+1\\\\\\text{LCM}&=(x-1)(x+1)\\\\&\\quad\\times(x^2+x+1)(x^2-x+1)\\end{aligned}", "GCD = x + 1. LCM = (x − 1)(x + 1)(x² + x + 1)(x² − x + 1)."),
        ta: display("\\begin{aligned}\\text{மீ.பெ.வ}&=x+1\\\\\\text{மீ.சி.ம}&=(x-1)(x+1)\\\\&\\quad\\times(x^2+x+1)(x^2-x+1)\\end{aligned}", "மீ.பெ.வ = x + 1. மீ.சி.ம = (x − 1)(x + 1)(x² + x + 1)(x² − x + 1).")
      },
      stages: [
        stage([0], 1, "Apply sum and difference of cubes", "கனங்களின் கூடுதல், வித்தியாச முற்றொருமைகளைப் பயன்படுத்துக"),
        stage([1], 1, "Find the shared factor and the LCM", "பொதுக்காரணியையும் மீ.சி.ம.யையும் காண்க"),
        stage([2], 1, "Compare the multiplicities in both products", "இரு பெருக்கற்பலன்களிலும் காரணிகளின் அடுக்குகளை ஒப்பிடுக")
      ]
    },
    "c10-3-ex3-3-q1-iii": {
      understand: bilingual("Each polynomial has two terms. Factoring will show how the extra factor y connects the two expressions.", "ஒவ்வொரு கோவையிலும் இரு உறுப்புகள் உள்ளன. காரணிப்படுத்தினால் கூடுதல் காரணி y இரண்டு கோவைகளையும் எவ்வாறு தொடர்புபடுத்துகிறது எனத் தெரியும்."),
      plan: bilingual("Take xy out of x²y + xy² and x out of x² + xy. Compare the two factored expressions to determine the GCD and LCM.", "x²y + xy² இலிருந்து xy-ஐயும் x² + xy இலிருந்து x-ஐயும் வெளியே எடுக்க. காரணிப்படுத்திய வடிவங்களை ஒப்பிட்டு மீ.பெ.வ, மீ.சி.ம ஆகியவற்றைக் காண்க."),
      verify: bilingual("The first polynomial is y times the second. Their GCD is the second and their LCM is the first, and multiplying either pair gives x²y(x + y)².", "முதல் கோவை இரண்டாவதின் y மடங்கு. இரண்டாவது கோவை மீ.பெ.வ. ஆகவும் முதலாவது மீ.சி.ம. ஆகவும் அமைகின்றன. எந்தச் சோடியைப் பெருக்கினாலும் x²y(x + y)² கிடைக்கும்."),
      working: {
        1: {math: display("\\begin{aligned}\\text{GCD}&=x(x+y)\\\\\\text{LCM}&=xy(x+y)\\end{aligned}", "GCD = x(x + y). LCM = xy(x + y)."), mathTa: display("\\begin{aligned}\\text{மீ.பெ.வ}&=x(x+y)\\\\\\text{மீ.சி.ம}&=xy(x+y)\\end{aligned}", "மீ.பெ.வ = x(x + y). மீ.சி.ம = xy(x + y).")},
        2: {math: display("\\begin{aligned}f(x)g(x)&=[xy(x+y)][x(x+y)]\\\\&=x^2y(x+y)^2\\\\&=\\text{LCM}\\times\\text{GCD}\\end{aligned}", "f(x) × g(x) = [xy(x + y)][x(x + y)] = x²y(x + y)² = LCM × GCD."), mathTa: display("\\begin{aligned}f(x)g(x)&=[xy(x+y)][x(x+y)]\\\\&=x^2y(x+y)^2\\\\&=\\text{மீ.சி.ம}\\times\\text{மீ.பெ.வ}\\end{aligned}", "f(x) × g(x) = [xy(x + y)][x(x + y)] = x²y(x + y)² = மீ.சி.ம × மீ.பெ.வ.")}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{GCD}&=x(x+y)\\\\\\text{LCM}&=xy(x+y)\\end{aligned}", "GCD = x(x + y). LCM = xy(x + y)."),
        ta: display("\\begin{aligned}\\text{மீ.பெ.வ}&=x(x+y)\\\\\\text{மீ.சி.ம}&=xy(x+y)\\end{aligned}", "மீ.பெ.வ = x(x + y). மீ.சி.ம = xy(x + y).")
      },
      stages: [
        stage([0], 1, "Extract xy and x", "xy, x ஆகியவற்றை வெளியே எடுக்க"),
        stage([1], 1, "Use the fact that one is a multiple of the other", "ஒரு கோவை மற்றதன் மடங்கு என்பதைப் பயன்படுத்துக"),
        stage([2], 1, "Verify the common product", "பொதுப் பெருக்கற்பலனைச் சரிபார்க்க")
      ]
    },
    "c10-3-ex3-3-q2-i": {
      understand: bilingual("The shared factor a − 2 is given. Find the LCM of the two quadratics using the factors each one requires.", "பொதுக்காரணி a − 2 கொடுக்கப்பட்டுள்ளது. ஒவ்வொரு இரண்டாம் படிக் கோவைக்கும் தேவைப்படும் காரணிகளைக் கொண்டு மீ.சி.ம. காண்க."),
      plan: bilingual("Factor both quadratics, multiply the factored forms and divide by the given GCD. One of the two copies of a − 2 is removed.", "இரு இரண்டாம் படிக் கோவைகளையும் காரணிப்படுத்திப் பெருக்குக. கொடுக்கப்பட்ட மீ.பெ.வ.யால் வகுக்கும்போது a − 2 இன் ஓர் அடுக்கு நீங்கும்."),
      verify: bilingual("The LCM divided by the first and second original polynomials gives a − 3 and a + 6 respectively. These quotients have different roots, so the multiple contains only the factors required.", "மீ.சி.ம.யை முதல், இரண்டாம் அசல் கோவைகளால் வகுத்தால் முறையே a − 3, a + 6 கிடைக்கின்றன. அவற்றின் மூலங்கள் வேறுபடுவதால் தேவையான காரணிகள் மட்டுமே மீ.சி.ம.யில் உள்ளன."),
      working: {
        0: {math: display("\\begin{aligned}f(a)&=(a+6)(a-2)\\\\g(a)&=(a-2)(a-3)\\end{aligned}", "f(a) = (a + 6)(a − 2). g(a) = (a − 2)(a − 3)."), mathTa: display("\\begin{aligned}f(a)&=(a+6)(a-2)\\\\g(a)&=(a-2)(a-3)\\end{aligned}", "f(a) = (a + 6)(a − 2). g(a) = (a − 2)(a − 3).")},
        1: {math: display("\\begin{aligned}\\text{LCM}&=\\dfrac{f(a)g(a)}{\\text{GCD}}\\\\&=(a+6)\\cdot\\dfrac{(a-2)^2}{a-2}\\cdot(a-3)\\end{aligned}", "LCM = f(a)g(a) / GCD = (a + 6) × [(a − 2)² / (a − 2)] × (a − 3)."), mathTa: display("\\begin{aligned}\\text{மீ.சி.ம}&=\\dfrac{f(a)g(a)}{\\text{மீ.பெ.வ}}\\\\&=(a+6)\\cdot\\dfrac{(a-2)^2}{a-2}\\cdot(a-3)\\end{aligned}", "மீ.சி.ம = f(a)g(a) / மீ.பெ.வ = (a + 6) × [(a − 2)² / (a − 2)] × (a − 3).")}
      },
      stages: [
        stage([0], 1, "Factor both quadratics", "இரு இரண்டாம் படிக் கோவைகளையும் காரணிப்படுத்துக"),
        stage([1], 1, "Divide the product by the given GCD", "பெருக்கற்பலனைக் கொடுக்கப்பட்ட மீ.பெ.வ.யால் வகுக்க"),
        stage([2], 1, "Keep one copy of a − 2", "a − 2 இன் ஓர் அடுக்கை வைத்துக்கொள்ளவும்")
      ]
    },
    "c10-3-ex3-3-q2-ii": {
      understand: bilingual("The first input contains a difference of cubes after x is extracted. The second is the square of the given GCD x − 3a.", "முதல் கோவையிலிருந்து x-ஐ வெளியே எடுத்தால் கனங்களின் வித்தியாசம் கிடைக்கும். இரண்டாவது கோவை கொடுக்கப்பட்ட மீ.பெ.வ. x − 3a இன் வர்க்கம்."),
      plan: bilingual("Apply the difference-of-cubes identity with 3a as the cube base. Use the product of the two inputs divided by the given GCD.", "3a-ஐ கனத்தின் அடியாகக் கொண்டு கன வித்தியாச முற்றொருமையைப் பயன்படுத்துக. இரு கோவைகளின் பெருக்கற்பலனைக் கொடுக்கப்பட்ட மீ.பெ.வ.யால் வகுக்க."),
      verify: bilingual("The result is x − 3a times the first input and x(x² + 3ax + 9a²) times the second. These identities verify divisibility with a treated symbolically as in the supplied GCD.", "விடை முதல் கோவையின் x − 3a மடங்கு. அது இரண்டாவது கோவையின் x(x² + 3ax + 9a²) மடங்கும் ஆகும். கொடுக்கப்பட்ட மீ.பெ.வ.யில் உள்ளபடி a-ஐக் குறியீடாகக் கொண்டு இந்த வகுபடுதலைச் சரிபார்க்கலாம்."),
      working: {
        0: {math: display("\\begin{aligned}f(x)&=x(x^3-27a^3)\\\\&=x(x-3a)(x^2+3ax+9a^2)\\end{aligned}", "f(x) = x(x³ − 27a³) = x(x − 3a)(x² + 3ax + 9a²)."), mathTa: display("\\begin{aligned}f(x)&=x(x^3-27a^3)\\\\&=x(x-3a)(x^2+3ax+9a^2)\\end{aligned}", "f(x) = x(x³ − 27a³) = x(x − 3a)(x² + 3ax + 9a²).")},
        1: {math: display("\\begin{aligned}\\text{LCM}&=\\dfrac{f(x)g(x)}{\\text{GCD}}\\\\&=\\dfrac{x(x-3a)(x-3a)^2}{x-3a}\\\\&\\quad\\times(x^2+3ax+9a^2)\\end{aligned}", "LCM = f(x)g(x) / GCD = [x(x − 3a)(x − 3a)² / (x − 3a)] × (x² + 3ax + 9a²)."), mathTa: display("\\begin{aligned}\\text{மீ.சி.ம}&=\\dfrac{f(x)g(x)}{\\text{மீ.பெ.வ}}\\\\&=\\dfrac{x(x-3a)(x-3a)^2}{x-3a}\\\\&\\quad\\times(x^2+3ax+9a^2)\\end{aligned}", "மீ.சி.ம = f(x)g(x) / மீ.பெ.வ = [x(x − 3a)(x − 3a)² / (x − 3a)] × (x² + 3ax + 9a²).")},
        2: {math: display("\\begin{aligned}\\text{LCM}&=x(x-3a)^2\\\\&\\quad\\times(x^2+3ax+9a^2)\\end{aligned}", "LCM = x(x − 3a)²(x² + 3ax + 9a²)."), mathTa: display("\\begin{aligned}\\text{மீ.சி.ம}&=x(x-3a)^2\\\\&\\quad\\times(x^2+3ax+9a^2)\\end{aligned}", "மீ.சி.ம = x(x − 3a)²(x² + 3ax + 9a²).")}
      },
      stages: [
        stage([0], 1, "Extract x and factor the difference of cubes", "x-ஐ வெளியே எடுத்துக் கன வித்தியாசத்தைக் காரணிப்படுத்துக"),
        stage([1], 1, "Cancel the given common factor", "கொடுக்கப்பட்ட பொதுக்காரணியை நீக்குக"),
        stage([2], 1, "Retain the square factor in the LCM", "மீ.சி.ம.யில் வர்க்கக் காரணியை வைத்துக்கொள்ளவும்")
      ]
    },
    "c10-3-ex3-3-q3-i": {
      understand: bilingual("The LCM is given, so the GCD can be recovered from the product of the two inputs. The inputs have different numerical factors and lowest powers of x.", "மீ.சி.ம. கொடுக்கப்பட்டுள்ளது. இரு கோவைகளின் பெருக்கற்பலனிலிருந்து மீ.பெ.வ. காணலாம். கோவைகளின் எண் காரணிகளும் x-இன் சிறிய அடுக்குகளும் வேறுபடுகின்றன."),
      plan: bilingual("Extract 12x³ and 8x² and factor the second bracket. Divide the resulting product by 24x³(x − 1)(x − 2).", "12x³, 8x² ஆகியவற்றை முறையே வெளியே எடுத்து, இரண்டாவது அடைப்புக்குறியைக் காரணிப்படுத்துக. கிடைத்த பெருக்கற்பலனை 24x³(x − 1)(x − 2) ஆல் வகுக்க."),
      verify: bilingual("Dividing the inputs by 4x²(x − 1) leaves 3x and 2(x − 2). Their numerical contents and linear factors share no additional divisor. Multiplying the answer by the given LCM recovers the original product.", "கோவைகளை 4x²(x − 1) ஆல் வகுத்தால் 3x, 2(x − 2) கிடைக்கின்றன. அவற்றின் எண் காரணிகளும் நேரியல் காரணிகளும் கூடுதலாகப் பொதுவகுத்தியைத் தருவதில்லை. விடையைக் கொடுக்கப்பட்ட மீ.சி.ம. ஆல் பெருக்கினால் அசல் பெருக்கற்பலன் கிடைக்கும்."),
      working: {
        0: {math: display("\\begin{aligned}f(x)&=12x^3(x-1)\\\\g(x)&=8x^2(x^2-3x+2)\\\\&=8x^2(x-1)(x-2)\\end{aligned}", "f(x) = 12x³(x − 1). g(x) = 8x²(x² − 3x + 2) = 8x²(x − 1)(x − 2)."), mathTa: display("\\begin{aligned}f(x)&=12x^3(x-1)\\\\g(x)&=8x^2(x^2-3x+2)\\\\&=8x^2(x-1)(x-2)\\end{aligned}", "f(x) = 12x³(x − 1). g(x) = 8x²(x² − 3x + 2) = 8x²(x − 1)(x − 2).")},
        1: {math: display("\\begin{aligned}\\text{GCD}&=\\dfrac{f(x)g(x)}{\\text{LCM}}\\\\&=12x^3(x-1)\\cdot\\dfrac{8x^2(x-1)(x-2)}{24x^3(x-1)(x-2)}\\end{aligned}", "GCD = f(x)g(x) / LCM = 12x³(x − 1) × [8x²(x − 1)(x − 2) / 24x³(x − 1)(x − 2)]."), mathTa: display("\\begin{aligned}\\text{மீ.பெ.வ}&=\\dfrac{f(x)g(x)}{\\text{மீ.சி.ம}}\\\\&=12x^3(x-1)\\cdot\\dfrac{8x^2(x-1)(x-2)}{24x^3(x-1)(x-2)}\\end{aligned}", "மீ.பெ.வ = f(x)g(x) / மீ.சி.ம = 12x³(x − 1) × [8x²(x − 1)(x − 2) / 24x³(x − 1)(x − 2)].")}
      },
      stages: [
        stage([0], 1, "Factor the two given inputs", "கொடுக்கப்பட்ட இரு கோவைகளையும் காரணிப்படுத்துக"),
        stage([1], 1, "Divide by the given LCM", "கொடுக்கப்பட்ட மீ.சி.ம.யால் வகுக்க"),
        stage([2], 1, "Identify the remaining common factor", "எஞ்சிய பொதுக்காரணியைக் காண்க")
      ]
    },
    "c10-3-ex3-3-q3-ii": {
      understand: bilingual("The supplied LCM contains x³ + y³ in full and adds the quadratic x² + xy + y². The GCD can be isolated from the other input.", "கொடுக்கப்பட்ட மீ.சி.ம.யில் x³ + y³ முழுவதும் உள்ளது. அதனுடன் x² + xy + y² என்ற இரண்டாம் படிக் கோவையும் உள்ளது. மற்ற கோவையிலிருந்து மீ.பெ.வ.யைப் பிரித்தறியலாம்."),
      plan: bilingual("Write the quartic as (x² + y²)² − (xy)². Factor that difference of squares and divide the product by the supplied LCM.", "நான்காம் படிக் கோவையை (x² + y²)² − (xy)² என எழுதுக. இந்த வர்க்க வித்தியாசத்தைக் காரணிப்படுத்தி, இரு கோவைகளின் பெருக்கற்பலனைக் கொடுக்கப்பட்ட மீ.சி.ம.யால் வகுக்க."),
      verify: bilingual("The proposed GCD divides the sum of cubes with quotient x + y, and divides the quartic with quotient x² + xy + y². Substituting x = −y in the latter gives y², so the quotients are coprime.", "கிடைத்த மீ.பெ.வ.யால் கனங்களின் கூடுதலை வகுத்தால் x + y, நான்காம் படிக் கோவையை வகுத்தால் x² + xy + y² கிடைக்கின்றன. பின்னதில் x = −y எனப் பிரதியிட்டால் y² கிடைப்பதால் ஈவுகளுக்குப் பொதுக்காரணி இல்லை."),
      working: {
        0: {math: display("\\begin{aligned}x^4+x^2y^2+y^4&=(x^2+y^2)^2-(xy)^2\\\\&=(x^2+xy+y^2)\\\\&\\quad\\times(x^2-xy+y^2)\\end{aligned}", "x⁴ + x²y² + y⁴ = (x² + y²)² − (xy)² = (x² + xy + y²)(x² − xy + y²)."), mathTa: display("\\begin{aligned}x^4+x^2y^2+y^4&=(x^2+y^2)^2-(xy)^2\\\\&=(x^2+xy+y^2)\\\\&\\quad\\times(x^2-xy+y^2)\\end{aligned}", "x⁴ + x²y² + y⁴ = (x² + y²)² − (xy)² = (x² + xy + y²)(x² − xy + y²).")},
        1: {math: display("\\begin{aligned}\\text{GCD}&=\\dfrac{f(x)g(x)}{\\text{LCM}}\\\\&=\\dfrac{x^3+y^3}{x^3+y^3}\\cdot\\dfrac{x^2+xy+y^2}{x^2+xy+y^2}\\\\&\\quad\\times(x^2-xy+y^2)\\end{aligned}", "GCD = f(x)g(x) / LCM = [(x³ + y³) / (x³ + y³)] × [(x² + xy + y²) / (x² + xy + y²)] × (x² − xy + y²)."), mathTa: display("\\begin{aligned}\\text{மீ.பெ.வ}&=\\dfrac{f(x)g(x)}{\\text{மீ.சி.ம}}\\\\&=\\dfrac{x^3+y^3}{x^3+y^3}\\cdot\\dfrac{x^2+xy+y^2}{x^2+xy+y^2}\\\\&\\quad\\times(x^2-xy+y^2)\\end{aligned}", "மீ.பெ.வ = f(x)g(x) / மீ.சி.ம = [(x³ + y³) / (x³ + y³)] × [(x² + xy + y²) / (x² + xy + y²)] × (x² − xy + y²).")}
      },
      stages: [
        stage([0], 1, "Factor the quartic by a square difference", "வர்க்க வித்தியாசத்தால் நான்காம் படிக் கோவையைக் காரணிப்படுத்துக"),
        stage([1], 1, "Cancel the supplied LCM factors", "கொடுக்கப்பட்ட மீ.சி.ம. காரணிகளை நீக்குக"),
        stage([2], 1, "Read the remaining quadratic", "எஞ்சிய இரண்டாம் படிக் கோவையைக் காண்க")
      ]
    },
    "c10-3-ex3-3-q4-i": {
      understand: bilingual("The table gives p(x), the GCD and the LCM in terms of a. Fill the missing q(x) entry.", "அட்டவணையில் p(x), மீ.பெ.வ, மீ.சி.ம ஆகியவை a மூலம் கொடுக்கப்பட்டுள்ளன. விடுபட்ட q(x)-ஐ நிரப்புக."),
      plan: bilingual("Use p(x)q(x) = LCM × GCD and solve by division. Factor the given quadratic and check that its two factors divide the LCM.", "p(x)q(x) = மீ.சி.ம × மீ.பெ.வ என்ற தொடர்பைப் பயன்படுத்தி வகுத்துத் தீர்க்க. கொடுக்கப்பட்ட இரண்டாம் படிக் கோவையைக் காரணிப்படுத்தி, அதன் இரு காரணிகளும் மீ.சி.ம.யை வகுப்பதைச் சரிபார்க்க."),
      verify: bilingual("Pair (a + 2)(a − 7) with p(x) = (a − 7)(a − 5). The only shared linear factor is a − 7, and the product of the three distinct factors expands to the given cubic.", "(a + 2)(a − 7) உடன் p(x) = (a − 7)(a − 5) ஐ ஒப்பிடுக. ஒரே பொது நேரியல் காரணி a − 7. மூன்று வெவ்வேறு காரணிகளைப் பெருக்கினால் கொடுக்கப்பட்ட மூன்றாம் படிக் கோவை கிடைக்கும்."),
      working: {
        0: {math: display("\\begin{aligned}p(x)&=(a-7)(a-5)\\\\\\text{LCM}&=a^3-10a^2+11a+70\\\\&=(a-7)(a-5)(a+2)\\end{aligned}", "p(x) = (a − 7)(a − 5). LCM = a³ − 10a² + 11a + 70 = (a − 7)(a − 5)(a + 2)."), mathTa: display("\\begin{aligned}p(x)&=(a-7)(a-5)\\\\\\text{மீ.சி.ம}&=a^3-10a^2+11a+70\\\\&=(a-7)(a-5)(a+2)\\end{aligned}", "p(x) = (a − 7)(a − 5). மீ.சி.ம = a³ − 10a² + 11a + 70 = (a − 7)(a − 5)(a + 2).")},
        1: {math: display("\\begin{aligned}q(x)&=\\dfrac{\\text{LCM}\\times\\text{GCD}}{p(x)}\\\\&=\\dfrac{(a-7)(a-5)}{(a-7)(a-5)}\\\\&\\quad\\times(a+2)(a-7)\\end{aligned}", "q(x) = (LCM × GCD) / p(x) = [(a − 7)(a − 5) / ((a − 7)(a − 5))] × (a + 2)(a − 7)."), mathTa: display("\\begin{aligned}q(x)&=\\dfrac{\\text{மீ.சி.ம}\\times\\text{மீ.பெ.வ}}{p(x)}\\\\&=\\dfrac{(a-7)(a-5)}{(a-7)(a-5)}\\\\&\\quad\\times(a+2)(a-7)\\end{aligned}", "q(x) = (மீ.சி.ம × மீ.பெ.வ) / p(x) = [(a − 7)(a − 5) / ((a − 7)(a − 5))] × (a + 2)(a − 7).")}
      },
      stages: [
        stage([0], 1, "Factor p(x) and the LCM", "p(x), மீ.சி.ம ஆகியவற்றைக் காரணிப்படுத்துக"),
        stage([1], 1, "Divide LCM times GCD by p(x)", "மீ.சி.ம, மீ.பெ.வ ஆகியவற்றின் பெருக்கற்பலனை p(x) ஆல் வகுக்க"),
        stage([2], 1, "Complete the q(x) entry", "q(x) பதிவை நிரப்புக")
      ]
    },
    "c10-3-ex3-3-q4-ii": {
      understand: bilingual("Here q(x) is given and p(x) is missing. The quartic factor in the LCM can be split to expose the factors already present in q(x).", "இங்கு q(x) கொடுக்கப்பட்டுள்ளது, p(x) விடுபட்டுள்ளது. மீ.சி.ம.யிலுள்ள நான்காம் படிக் காரணியைப் பிரித்தால் q(x)-இல் ஏற்கெனவே உள்ள காரணிகள் தெரியும்."),
      plan: bilingual("Factor x⁴ + x²y² + y⁴ as a difference of squares. Multiply the LCM by x² − y² and divide by the factors of q(x).", "x⁴ + x²y² + y⁴ ஐ வர்க்க வித்தியாசமாகக் காரணிப்படுத்துக. மீ.சி.ம.யை x² − y² ஆல் பெருக்கி, q(x)-இன் காரணிகளால் வகுக்க."),
      verify: bilingual("Both recovered polynomials share x² − y². After removing it, the quotients x² + xy + y² and (x² + y²)(x² + y² − xy) are coprime over integer polynomials, so their LCM has the supplied factorisation.", "மீட்ட p(x), கொடுக்கப்பட்ட q(x) இரண்டுக்கும் x² − y² பொதுவானது. அதை நீக்கினால் x² + xy + y² மற்றும் (x² + y²)(x² + y² − xy) கிடைக்கின்றன. இவை முழு எண் கெழுக்களுள்ள கோவைகளில் சார்பகாக் கோவைகள். எனவே மீ.சி.ம. கொடுக்கப்பட்ட காரணிப்படுத்தலைக் கொண்டுள்ளது."),
      working: {
        0: {math: display("\\begin{aligned}x^4+x^2y^2+y^4&=(x^2+y^2)^2-(xy)^2\\\\&=(x^2+xy+y^2)\\\\&\\quad\\times(x^2+y^2-xy)\\end{aligned}", "x⁴ + x²y² + y⁴ = (x² + y²)² − (xy)² = (x² + xy + y²)(x² + y² − xy)."), mathTa: display("\\begin{aligned}x^4+x^2y^2+y^4&=(x^2+y^2)^2-(xy)^2\\\\&=(x^2+xy+y^2)\\\\&\\quad\\times(x^2+y^2-xy)\\end{aligned}", "x⁴ + x²y² + y⁴ = (x² + y²)² − (xy)² = (x² + xy + y²)(x² + y² − xy).")},
        1: {math: display("\\begin{aligned}p(x)&=\\dfrac{\\text{LCM}\\times\\text{GCD}}{q(x)}\\\\&=\\dfrac{x^4-y^4}{x^4-y^4}\\cdot\\dfrac{x^2+y^2-xy}{x^2+y^2-xy}\\\\&\\quad\\times(x^2+xy+y^2)(x^2-y^2)\\end{aligned}", "p(x) = (LCM × GCD) / q(x) = [(x⁴ − y⁴) / (x⁴ − y⁴)] × [(x² + y² − xy) / (x² + y² − xy)] × (x² + xy + y²)(x² − y²)."), mathTa: display("\\begin{aligned}p(x)&=\\dfrac{\\text{மீ.சி.ம}\\times\\text{மீ.பெ.வ}}{q(x)}\\\\&=\\dfrac{x^4-y^4}{x^4-y^4}\\cdot\\dfrac{x^2+y^2-xy}{x^2+y^2-xy}\\\\&\\quad\\times(x^2+xy+y^2)(x^2-y^2)\\end{aligned}", "p(x) = (மீ.சி.ம × மீ.பெ.வ) / q(x) = [(x⁴ − y⁴) / (x⁴ − y⁴)] × [(x² + y² − xy) / (x² + y² − xy)] × (x² + xy + y²)(x² − y²).")}
      },
      stages: [
        stage([0], 1, "Factor the quartic", "நான்காம் படிக் கோவையைக் காரணிப்படுத்துக"),
        stage([1], 1, "Use q(x) to cancel known factors", "q(x) மூலம் தெரிந்த காரணிகளை நீக்குக"),
        stage([2], 1, "Complete the p(x) entry", "p(x) பதிவை நிரப்புக")
      ]
    },
    "c10-3-ex3-4-q1-i": {
      understand: bilingual("Find a quotient in lowest form. The numerator is a difference of squares and the denominator contains a factor x.", "விகிதமுறு கோவையை எளிய வடிவில் எழுதுக. தொகுதி வர்க்கங்களின் வித்தியாசம். பகுதியில் x ஒரு காரணி."),
      plan: bilingual("Factor x² − 1 and take x out of x² + x. Cancel x + 1 on the original domain, where x differs from 0 and −1.", "x² − 1 ஐக் காரணிப்படுத்தி x² + x இலிருந்து x-ஐ வெளியே எடுக்க. x ≠ 0, −1 என்ற மூல வரையறைப் பகுதியில் x + 1 ஐ நீக்குக."),
      verify: bilingual("Multiplying x − 1 and x by x + 1 recovers the original numerator and denominator. Their roots 1 and 0 are distinct.", "x − 1, x இரண்டையும் x + 1 ஆல் பெருக்கினால் அசல் தொகுதியும் பகுதியும் கிடைக்கும். அவற்றின் மூலங்கள் 1, 0 வெவ்வேறானவை."),
      stages: [
        stage([0], 1, "Factor numerator and denominator", "தொகுதியையும் பகுதியையும் காரணிப்படுத்துக"),
        stage([1], 1, "Cancel x + 1", "x + 1 ஐ நீக்குக")
      ]
    },
    "c10-3-ex3-4-q1-ii": {
      understand: bilingual("The denominator is the square of a linear factor. Determine how many copies of that factor also occur in the numerator.", "பகுதி ஒரு நேரியல் காரணியின் வர்க்கம். அதே காரணியின் எத்தனை அடுக்குகள் தொகுதியில் உள்ளன என்பதைக் காண்க."),
      plan: bilingual("Use −9 and −2, whose sum is −11 and product is 18. Cancel one copy of x − 2 and retain the denominator restriction x ≠ 2.", "கூடுதல் −11, பெருக்கற்பலன் 18 கொண்ட −9, −2 எண்களைப் பயன்படுத்துக. x − 2 இன் ஓர் அடுக்கை நீக்கி x ≠ 2 என்ற கட்டுப்பாட்டைப் பேணுக."),
      verify: bilingual("The reduced numerator vanishes at 9 and the reduced denominator at 2. Multiplying each by x − 2 reverses the cancellation.", "எளிய வடிவில் தொகுதி x = 9 இலும் பகுதி x = 2 இலும் பூச்சியமாகின்றன. இரண்டையும் x − 2 ஆல் பெருக்கினால் நீக்கிய காரணி மீண்டும் கிடைக்கும்."),
      stages: [
        stage([0], 1, "Expose the repeated denominator factor", "பகுதியில் மீண்டும் வரும் காரணியைக் காண்க"),
        stage([1], 1, "Cancel one x − 2 factor", "x − 2 இன் ஓர் அடுக்கை நீக்குக")
      ]
    },
    "c10-3-ex3-4-q1-iii": {
      understand: bilingual("The numerator and denominator each have a factor x. There may be an additional common factor in the remaining polynomials.", "தொகுதி, பகுதி இரண்டிலும் x ஒரு காரணி. எஞ்சிய கோவைகளிலும் கூடுதல் பொதுக்காரணி இருக்கலாம்."),
      plan: bilingual("Take out 9x and x first, then split the remaining quadratic into x + 9 and x − 1. Keep the original restrictions x ≠ 0, −9, 1.", "முதலில் 9x, x ஆகியவற்றை வெளியே எடுக்க. எஞ்சிய இரண்டாம் படிக் கோவையை x + 9, x − 1 எனக் காரணிப்படுத்துக. x ≠ 0, −9, 1 என்ற மூலக் கட்டுப்பாடுகளைப் பேணுக."),
      verify: bilingual("Putting back x(x + 9) gives the original numerator and denominator. The reduced numerator is the constant 9 and the reduced denominator has coefficient 1 on x, so no common factor remains.", "x(x + 9) ஐ மீண்டும் பெருக்கினால் அசல் தொகுதியும் பகுதியும் கிடைக்கும். எளிய வடிவின் தொகுதி மாறிலி 9. பகுதியில் x இன் கெழு 1 என்பதால் பொதுக்காரணி எஞ்சவில்லை."),
      stages: [
        stage([0], 1, "Extract 9x and x", "9x, x ஆகியவற்றை வெளியே எடுக்க"),
        stage([1], 1, "Factor the quadratic and cancel", "இரண்டாம் படிக் கோவையைக் காரணிப்படுத்தி நீக்குக")
      ]
    },
    "c10-3-ex3-4-q1-iv": {
      understand: bilingual("Find what the quadratic numerator shares with the cubic denominator. The denominator has a visible factor 2p.", "இரண்டாம் படித் தொகுதிக்கும் மூன்றாம் படிப் பகுதிக்கும் உள்ள பொதுக்காரணியைக் காண்க. பகுதியில் 2p ஒரு காரணி."),
      plan: bilingual("Factor the numerator and take 2p out of the denominator. Factor p² − 12p + 32 and cancel p − 8 for p ≠ 0, 4, 8.", "தொகுதியைக் காரணிப்படுத்திப் பகுதியிலிருந்து 2p-ஐ வெளியே எடுக்க. p² − 12p + 32 ஐக் காரணிப்படுத்தி p ≠ 0, 4, 8 எனும்போது p − 8 ஐ நீக்குக."),
      verify: bilingual("The remaining numerator has root −5, while the remaining denominator has roots 0 and 4. Restoring p − 8 reconstructs both original polynomials.", "எஞ்சிய தொகுதியின் மூலம் −5. பகுதியின் மூலங்கள் 0, 4. p − 8 ஐ மீண்டும் பெருக்கினால் அசல் இரு கோவைகளும் கிடைக்கும்."),
      stages: [
        stage([0], 1, "Factor the numerator and extract 2p", "தொகுதியைக் காரணிப்படுத்தி 2p-ஐ வெளியே எடுக்க"),
        stage([1], 1, "Cancel p − 8", "p − 8 ஐ நீக்குக")
      ]
    },
    "c10-3-ex3-4-q2-i": {
      understand: bilingual("The expression is already in lowest form. Find where its denominator becomes zero.", "கோவை ஏற்கெனவே எளிய வடிவில் உள்ளது. பகுதி பூச்சியமாகும் மதிப்புகளைக் காண்க."),
      plan: bilingual("Write y² − 25 as (y + 5)(y − 5), then set each linear factor equal to zero.", "y² − 25 ஐ (y + 5)(y − 5) என எழுதி ஒவ்வொரு நேரியல் காரணியையும் பூச்சியத்திற்குச் சமப்படுத்துக."),
      verify: bilingual("Both −5 and 5 have square 25. The denominator has only the two displayed linear factors, so these are all the excluded values.", "−5, 5 ஆகிய இரண்டின் வர்க்கமும் 25. பகுதியில் காட்டப்பட்ட இரு நேரியல் காரணிகள் மட்டுமே உள்ளதால் இவையே விலக்கப்பட்ட மதிப்புகள்."),
      stages: [
        stage([0], 1, "Set the difference of squares to zero", "வர்க்க வித்தியாசத்தைப் பூச்சியத்திற்குச் சமப்படுத்துக"),
        stage([1], 1, "Read the two roots", "இரு மூலங்களைக் காண்க")
      ]
    },
    "c10-3-ex3-4-q2-ii": {
      understand: bilingual("The numerator is t, and the denominator is the quadratic t² − 5t + 6. Find the two roots of the denominator.", "தொகுதி t. பகுதி t² − 5t + 6 என்ற இரண்டாம் படிக் கோவை. பகுதியின் இரு மூலங்களைக் காண்க."),
      plan: bilingual("Use the factors t − 2 and t − 3. They give the denominator roots and neither shares the numerator’s root t = 0.", "t − 2, t − 3 ஆகிய காரணிகளைப் பயன்படுத்துக. அவை பகுதியின் மூலங்களைத் தருகின்றன. தொகுதியின் மூலம் t = 0 அவற்றுக்குப் பொதுவானதல்ல."),
      verify: bilingual("Substitution gives 4 − 10 + 6 = 0 and 9 − 15 + 6 = 0. The numerator is nonzero at both points.", "பிரதியிட்டால் 4 − 10 + 6 = 0, 9 − 15 + 6 = 0 கிடைக்கும். இரண்டு மதிப்புகளிலும் தொகுதி பூச்சியமல்ல."),
      historicalMarks: 2,
      stages: [
        stage([0], 1, "Factor the denominator", "பகுதியைக் காரணிப்படுத்துக"),
        stage([1], 1, "Find t from the two factors", "இரு காரணிகளிலிருந்து t-ஐக் காண்க")
      ]
    },
    "c10-3-ex3-4-q2-iii": {
      understand: bilingual("The textbook defines excluded values using the lowest form. The original expression has an additional domain restriction if a denominator factor cancels.", "பாடநூல் எளிய வடிவைப் பயன்படுத்தி விலக்கப்பட்ட மதிப்பை வரையறுக்கிறது. பகுதியிலுள்ள காரணி நீங்கினால், அசல் கோவைக்கு ஒரு கூடுதல் வரையறைக் கட்டுப்பாடு இருக்கலாம்."),
      plan: bilingual("Factor both quadratics and cancel x + 2 where it is nonzero. Then solve x − 1 = 0 for the textbook’s excluded value.", "இரு இரண்டாம் படிக் கோவைகளையும் காரணிப்படுத்துக. x + 2 பூச்சியமல்லாதபோது அதை நீக்குக. பாடநூலின் விலக்கப்பட்ட மதிப்பைப் பெற x − 1 = 0 ஐத் தீர்க்க."),
      verify: bilingual("At x = −2 the original denominator is zero, although the reduced expression has value −2/3. At x = 1 both denominators are zero, giving the textbook answer 1.", "x = −2 இல் அசல் பகுதி பூச்சியம். எளிய வடிவின் மதிப்பு அங்கு −2/3. x = 1 இல் இரு பகுதிகளும் பூச்சியமாவதால் பாடநூலின் விடை 1."),
      stages: [
        stage([0], 1, "Reduce by cancelling x + 2", "x + 2 ஐ நீக்கி எளிய வடிவைப் பெறுக"),
        stage([1], 1, "Find the zero of the reduced denominator", "எளிய வடிவின் பகுதியைப் பூச்சியமாக்கும் மதிப்பைக் காண்க")
      ]
    },
    "c10-3-ex3-4-q2-iv": {
      understand: bilingual("The numerator is a cube difference and the denominator is a cubic with a common factor x. Check for cancellation before finding exclusions.", "தொகுதி கனங்களின் வித்தியாசம். மூன்றாம் படிப் பகுதியில் x ஒரு பொதுக்காரணி. விலக்கப்பட்ட மதிப்புகளைக் காணும்முன் பொதுக்காரணிகள் நீங்குமா எனச் சரிபார்க்க."),
      plan: bilingual("Factor the numerator with the cube identity and write the denominator as x(x + 3)(x − 2). All three denominator factors remain.", "கன முற்றொருமையால் தொகுதியைக் காரணிப்படுத்தி, பகுதியை x(x + 3)(x − 2) என எழுதுக. இம்மூன்று பகுதிக் காரணிகளும் எஞ்சுகின்றன."),
      verify: bilingual("The numerator at x = 0, −3 and 2 is −27, −54 and −19 respectively. Each denominator factor supplies one of those three distinct roots.", "x = 0, −3, 2 இல் தொகுதியின் மதிப்புகள் முறையே −27, −54, −19. பகுதியின் ஒவ்வொரு காரணியும் இம்மூன்று வெவ்வேறு மூலங்களில் ஒன்றைத் தருகிறது."),
      stages: [
        stage([0], 1, "Factor both cubics", "இரு மூன்றாம் படிக் கோவைகளையும் காரணிப்படுத்துக"),
        stage([1], 1, "Read all denominator roots", "பகுதியின் அனைத்து மூலங்களையும் காண்க")
      ]
    },
    "c10-3-ex3-5-q1-i": {
      understand: bilingual("Multiply two monomial fractions. The original denominators require y and z to be nonzero.", "இரு ஓருறுப்பு பின்னங்களைப் பெருக்குக. அசல் பகுதிகளில் y, z பூச்சியமாகக் கூடாது."),
      plan: bilingual("Combine the numerical coefficients and add exponents of each repeated variable. Reduce 24/40 and cancel the common powers of y and z.", "எண் கெழுக்களைப் பெருக்கி ஒரே மாறியின் அடுக்குகளைக் கூட்டுக. 24/40 ஐச் சுருக்கி y, z இன் பொதுவான அடுக்குகளை நீக்குக."),
      verify: bilingual("At x = 1, y = 2 and z = 3, both the original product and 3x³z/(5y³) equal 9/40. The remaining powers follow from 2 + 1 for x, 4 − 1 for y downstairs, and 3 − 2 for z upstairs.", "x = 1, y = 2, z = 3 இல் அசல் பெருக்கற்பலனும் 3x³z/(5y³) உம் 9/40 ஆகும். x இன் அடுக்கு 2 + 1, பகுதியின் y அடுக்கு 4 − 1, தொகுதியின் z அடுக்கு 3 − 2."),
      historicalMarks: 2,
      stages: [
        stage([0], 1, "Combine the products and powers", "பெருக்கற்பலன்களையும் அடுக்குகளையும் தொகுக்க"),
        stage([1], 1, "Reduce the coefficient ratio and cancel powers", "கெழுக்களின் விகிதத்தைச் சுருக்கி அடுக்குகளை நீக்குக")
      ]
    },
    "c10-3-ex3-5-q1-ii": {
      understand: bilingual("The denominators are p − 7 and (p − 3)². Check whether the two quadratic numerators provide those same factors.", "பகுதிகள் p − 7, (p − 3)². இரு இரண்டாம் படித் தொகுதிகளிலும் அதே காரணிகள் கிடைக்கின்றனவா எனக் காண்க."),
      plan: bilingual("Factor each quadratic. Count two copies of p − 3 across the numerators and one copy of p − 7. The original product requires p ≠ 3, 7.", "இரு இரண்டாம் படிக் கோவைகளையும் காரணிப்படுத்துக. தொகுதிகளில் p − 3 இன் இரு அடுக்குகளும் p − 7 இன் ஓர் அடுக்கும் உள்ளன. அசல் பெருக்கலில் p ≠ 3, 7."),
      verify: bilingual("At p = 0 the first factor is −3 and the second is −4/3, so the product is 4, the value of p + 4 there.", "p = 0 இல் முதல் பின்னம் −3, இரண்டாம் பின்னம் −4/3. அவற்றின் பெருக்கற்பலன் 4, அதாவது அங்குள்ள p + 4 இன் மதிப்பு."),
      stages: [
        stage([0], 1, "Factor both quadratic numerators", "இரு இரண்டாம் படித் தொகுதிகளையும் காரணிப்படுத்துக"),
        stage([1], 1, "Cancel p − 7 and both p − 3 factors", "p − 7 ஐயும் p − 3 இன் இரு அடுக்குகளையும் நீக்குக")
      ]
    },
    "c10-3-ex3-5-q1-iii": {
      understand: bilingual("The expressions 4t − 8 and 6t − 12 are multiples of the same linear factor. The original product is defined for t ≠ 0, 2.", "4t − 8, 6t − 12 இரண்டும் ஒரே நேரியல் காரணியின் மடங்குகள். அசல் பெருக்கலில் t ≠ 0, 2."),
      plan: bilingual("Take out 4 and 6 to expose t − 2. After cancelling, reduce the numerical ratio and retain the remaining t².", "t − 2 தெரியும்படி 4, 6 ஆகியவற்றை வெளியே எடுக்க. பொதுக்காரணிகளை நீக்கி எண் விகிதத்தைச் சுருக்கி எஞ்சிய t² ஐ வைத்துக்கொள்ளவும்."),
      verify: bilingual("At t = 1 the two factors are −5/4 and −3/5. Their product is 3/4, as obtained from 3t²/4.", "t = 1 இல் இரு பின்னங்கள் −5/4, −3/5. அவற்றின் பெருக்கற்பலன் 3/4, அதாவது 3t²/4 இன் மதிப்பு."),
      stages: [
        stage([0], 1, "Expose the shared factor t − 2", "t − 2 என்ற பொதுக்காரணியைக் காண்க"),
        stage([1], 1, "Cancel and simplify the ratio", "பொதுக்காரணிகளை நீக்கி விகிதத்தைச் சுருக்குக")
      ]
    },
    "c10-3-ex3-5-q2-i": {
      understand: bilingual("The denominator 3x + 4y can occur in the difference of squares. The other denominator is a quadratic in x.", "3x + 4y என்ற பகுதி வர்க்க வித்தியாசத்தில் ஒரு காரணியாக இருக்கலாம். மற்ற பகுதி x-இல் இரண்டாம் படிக் கோவை."),
      plan: bilingual("Factor 9x² − 16y² and 2x² + 3x − 20. Look for 3x + 4y and x + 4 in both the combined numerator and denominator.", "9x² − 16y², 2x² + 3x − 20 ஆகியவற்றைக் காரணிப்படுத்துக. இணைந்த தொகுதி, பகுதி இரண்டிலும் 3x + 4y, x + 4 ஆகியவற்றைத் தேடுக."),
      verify: bilingual("The cancelled factors remain nonzero in the original product, and x ≠ 5/2. At x = 1, y = 0 the original product simplifies to −1, matching (3x − 4y)/(2x − 5).", "நீக்கப்பட்ட காரணிகள் அசல் பெருக்கலில் பூச்சியமல்ல. மேலும் x ≠ 5/2. x = 1, y = 0 இல் அசல் பெருக்கற்பலன் −1 ஆகிறது. இதுவே (3x − 4y)/(2x − 5) இன் மதிப்பு."),
      stages: [
        stage([0], 1, "Factor the square difference and quadratic", "வர்க்க வித்தியாசத்தையும் இரண்டாம் படிக் கோவையையும் காரணிப்படுத்துக"),
        stage([1], 1, "Cancel the two shared factors", "இரு பொதுக்காரணிகளையும் நீக்குக")
      ]
    },
    "c10-3-ex3-5-q2-ii": {
      understand: bilingual("The four polynomials feature cubes, a perfect square and a difference of squares. The original denominators exclude x = y, −y, −2y.", "நான்கு கோவைகளில் கன வித்தியாசம், முழு வர்க்கம், வர்க்க வித்தியாசம் ஆகியவை உள்ளன. அசல் பகுதிகள் x = y, −y, −2y ஆகியவற்றை விலக்குகின்றன."),
      plan: bilingual("Factor each polynomial. In the combined fraction, look for one copy of x − y and two copies of x + y on both sides of the division bar.", "ஒவ்வொரு கோவையையும் காரணிப்படுத்துக. இணைந்த பின்னத்தின் தொகுதியிலும் பகுதியிலும் x − y இன் ஓர் அடுக்கையும் x + y இன் இரு அடுக்குகளையும் காண்க."),
      verify: bilingual("At x = 2, y = 1, the factors are 7/36 and 3, so the product is 7/12. The proposed fraction gives the same value.", "x = 2, y = 1 இல் பின்னங்கள் 7/36, 3. அவற்றின் பெருக்கற்பலன் 7/12. எளிய வடிவத்திலும் அதே மதிப்பு கிடைக்கிறது."),
      stages: [
        stage([0], 1, "Apply the cube and square identities", "கன, வர்க்க முற்றொருமைகளைப் பயன்படுத்துக"),
        stage([1], 1, "Cancel x − y and (x + y)²", "x − y, (x + y)² ஆகியவற்றை நீக்குக")
      ]
    },
    "c10-3-ex3-5-q3-i": {
      understand: bilingual("Divide by a rational expression whose value must exist and be nonzero. The reciprocal will place its numerical factor −5 in the numerator.", "வரையறுக்கப்பட்டு பூச்சியமல்லாத விகிதமுறு கோவையால் வகுக்க. அதனைத் தலைகீழாக்கும்போது −5 என்ற எண் காரணி தொகுதியில் வரும்."),
      plan: bilingual("Factor all four quadratics and multiply by the reciprocal. Check a ≠ −5, −2, −3/2, −1 before cancelling.", "நான்கு இரண்டாம் படிக் கோவைகளையும் காரணிப்படுத்தித் தலைகீழியால் பெருக்குக. பொதுக்காரணிகளை நீக்கும்முன் a ≠ −5, −2, −3/2, −1 என்பதை உறுதிசெய்க."),
      verify: bilingual("At a = 0 the dividend is 1/2 and the divisor is −1/10. Their quotient is −5, the constant remaining after all variable factors cancel.", "a = 0 இல் வகுபடும் பின்னம் 1/2, வகுக்கும் பின்னம் −1/10. அவற்றின் ஈவு −5. மாறிக் காரணிகள் அனைத்தையும் நீக்கியபின் இதே மாறிலியே எஞ்சுகிறது."),
      stages: [
        stage([0], 1, "Factor and use the reciprocal", "காரணிப்படுத்தித் தலைகீழியைப் பயன்படுத்துக"),
        stage([1], 1, "Cancel the variable factors", "மாறிக் காரணிகளை நீக்குக")
      ]
    },
    "c10-3-ex3-5-q3-ii": {
      understand: bilingual("The divisor numerator is a difference of squares, and the dividend denominator is a perfect square. The original operation requires b ≠ −7, −2, 7.", "வகுக்கும் பின்னத்தின் தொகுதி வர்க்க வித்தியாசம். வகுபடும் பின்னத்தின் பகுதி முழு வர்க்கம். அசல் வகுத்தலில் b ≠ −7, −2, 7."),
      plan: bilingual("Factor the quadratics and multiply by the reciprocal. Compare the powers of b + 2 with the single copies of b − 7 and b + 7.", "இரண்டாம் படிக் கோவைகளைக் காரணிப்படுத்தித் தலைகீழியால் பெருக்குக. b + 2 இன் அடுக்குகளையும் b − 7, b + 7 இன் ஓர் அடுக்கையும் ஒப்பிடுக."),
      verify: bilingual("At b = 0 the original quotient is (−7)/(7/2) = −2. The proposed (b − 4)/(b + 2) also gives −2.", "b = 0 இல் அசல் ஈவு (−7)/(7/2) = −2. (b − 4)/(b + 2) என்ற எளிய வடிவமும் −2 தருகிறது."),
      stages: [
        stage([0], 1, "Factor and invert the divisor", "காரணிப்படுத்தி வகுக்கும் பின்னத்தைத் தலைகீழாக்குக"),
        stage([1], 1, "Track the remaining b + 2", "எஞ்சிய b + 2 காரணியைக் காண்க")
      ]
    },
    "c10-3-ex3-5-q3-iii": {
      understand: bilingual("The divisor must be defined and nonzero. The denominator 12y² requires y ≠ 0, and the divisor’s numerator requires x ≠ −2, 3.", "வகுக்கும் பின்னம் வரையறுக்கப்பட்டு பூச்சியமல்லாமல் இருக்க வேண்டும். அதன் பகுதி 12y² என்பதால் y ≠ 0. அதன் தொகுதியால் x ≠ −2, 3."),
      plan: bilingual("Factor x² − x − 6 and move it to the denominator by taking the reciprocal. Cancel x + 2 and reduce 12y²/(4y).", "x² − x − 6 ஐக் காரணிப்படுத்தித் தலைகீழியை எடுக்கும்போது அதைப் பகுதிக்குக் கொண்டு வருக. x + 2 ஐ நீக்கி 12y²/(4y) ஐச் சுருக்குக."),
      verify: bilingual("At x = 0, y = 1 the dividend is 1/2 and the divisor is −1/2, so the quotient is −1. The fraction 3y/(x − 3) gives that same value.", "x = 0, y = 1 இல் வகுபடும் பின்னம் 1/2, வகுக்கும் பின்னம் −1/2. ஈவு −1. 3y/(x − 3) என்ற எளிய வடிவமும் அதே மதிப்பைத் தருகிறது."),
      historicalMarks: 2,
      stages: [
        stage([0], 1, "Factor the divisor numerator and invert", "வகுக்கும் பின்னத்தின் தொகுதியைக் காரணிப்படுத்தித் தலைகீழாக்குக"),
        stage([1], 1, "Cancel x + 2 and simplify the powers of y", "x + 2 ஐ நீக்கி y இன் அடுக்குகளைச் சுருக்குக")
      ]
    },
    "c10-3-ex3-5-q3-iv": {
      understand: bilingual("After reciprocating the second fraction, the three factorizable expressions can be compared. Keep t ≠ 0, −2, 4/3.", "இரண்டாவது பின்னத்தைத் தலைகீழாக்கியபின் காரணிப்படுத்தக்கூடிய மூன்று கோவைகளை ஒப்பிடலாம். t ≠ 0, −2, 4/3 என்ற கட்டுப்பாடுகளைப் பேணுக."),
      plan: bilingual("Factor the first numerator and both components of the divisor. Multiply by the reciprocal and cancel t, t + 2 and 3t − 4.", "முதல் தொகுதியையும் வகுக்கும் பின்னத்தின் தொகுதி, பகுதி இரண்டையும் காரணிப்படுத்துக. தலைகீழியால் பெருக்கி t, t + 2, 3t − 4 ஆகியவற்றை நீக்குக."),
      verify: bilingual("At t = 1 the dividend is −2/3 and the divisor is −1/2. The quotient 4/3 is also the value of 4(2t − 1)/3.", "t = 1 இல் வகுபடும் பின்னம் −2/3, வகுக்கும் பின்னம் −1/2. ஈவு 4/3. 4(2t − 1)/3 இன் மதிப்பும் இதுவே."),
      stages: [
        stage([0], 1, "Factor and multiply by the reciprocal", "காரணிப்படுத்தித் தலைகீழியால் பெருக்குக"),
        stage([1], 1, "Cancel the three common factors", "மூன்று பொதுக்காரணிகளையும் நீக்குக")
      ]
    },
    "c10-3-ex3-5-q4": {
      understand: bilingual("The negative power makes x²y⁻² the square of x/y. Both fractions must be defined and y must be nonzero.", "எதிர் அடுக்கின்படி x²y⁻² என்பது x/y இன் வர்க்கம். இரு பின்னங்களும் வரையறுக்கப்பட்டு y பூச்சியமல்லாமல் இருக்க வேண்டும்."),
      plan: bilingual("Reduce x and y separately, then divide and square. The original expressions require a ≠ −4, −1, 1, 2.", "x, y இரண்டையும் தனித்தனியாகச் சுருக்குக. பின்னர் வகுத்து வர்க்கப்படுத்துக. அசல் கோவைகளில் a ≠ −4, −1, 1, 2."),
      verify: bilingual("At a = 0, x = 4/3 and y = 2. Their quotient is 2/3 and its square is 4/9.", "a = 0 இல் x = 4/3, y = 2. அவற்றின் ஈவு 2/3. அதன் வர்க்கம் 4/9."),
      stages: [
        stage([0], 1, "Simplify the two input fractions", "கொடுக்கப்பட்ட இரு பின்னங்களையும் சுருக்குக"),
        stage([1], 1, "Find x divided by y", "x ஐ y ஆல் வகுக்க"),
        stage([2], 1, "Square the ratio", "விகிதத்தை வர்க்கப்படுத்துக")
      ]
    },
    "c10-3-ex3-5-q5": {
      understand: bilingual("The given quotient is a rational expression, and the missing object q(x) is a polynomial. Recover it from the relation between dividend, divisor and quotient.", "கொடுக்கப்பட்ட ஈவு விகிதமுறு கோவை. விடுபட்ட q(x) ஒரு பல்லுறுப்புக் கோவை. வகுபடும் கோவை, வகுக்கும் கோவை, ஈவு ஆகியவற்றின் தொடர்பைப் பயன்படுத்துக."),
      plan: bilingual("Factor p(x) and cross-multiply the quotient identity. Cancel x − 7 as a common polynomial factor, then expand the result.", "p(x)-ஐக் காரணிப்படுத்தி ஈவு முற்றொருமையைக் குறுக்குப் பெருக்குக. பல்லுறுப்புப் பொதுக்காரணி x − 7 ஐ நீக்கி, கிடைப்பதை விரித்தெழுதுக."),
      verify: bilingual("Dividing (x − 7)(x + 2) by (x + 2)² gives the prescribed quotient whenever x ≠ −2. At x = 7 that quotient is defined and equals zero.", "(x − 7)(x + 2) ஐ (x + 2)² ஆல் வகுத்தால் x ≠ −2 எனும்போது கொடுக்கப்பட்ட ஈவு கிடைக்கும். x = 7 இல் அந்த ஈவு வரையறுக்கப்பட்டு பூச்சியமாகும்."),
      working: {
        1: {en: "Cross-multiply the identity. Both sides contain x − 7 as a polynomial factor, so cancel it as a factor of the identity.", ta: "முற்றொருமையைக் குறுக்குப் பெருக்குக. இரு பக்கங்களிலும் x − 7 பொதுப் பல்லுறுப்புக் காரணியாக இருப்பதால் அதை நீக்குக.", math: display("\\begin{aligned}(x-7)q(x)&=(x-7)(x+2)^2\\\\q(x)&=(x+2)^2\\end{aligned}", "(x − 7)q(x) = (x − 7)(x + 2)². Therefore q(x) = (x + 2)²."), mathTa: display("\\begin{aligned}(x-7)q(x)&=(x-7)(x+2)^2\\\\q(x)&=(x+2)^2\\end{aligned}", "(x − 7)q(x) = (x − 7)(x + 2)². எனவே q(x) = (x + 2)².")}
      },
      stages: [
        stage([0], 1, "Factor the dividend", "வகுபடும் கோவையைக் காரணிப்படுத்துக"),
        stage([1], 1, "Cross-multiply and cancel the polynomial factor", "குறுக்குப் பெருக்கிப் பொதுக்காரணியை நீக்குக"),
        stage([2], 1, "Expand the recovered polynomial", "கிடைத்த பல்லுறுப்புக் கோவையை விரிக்க")
      ]
    },
    "c10-3-ex3-6-q1-i": {
      understand: bilingual("Both summands have denominator x − 2, so the original sum is defined for x ≠ 2.", "இரு பின்னங்களுக்கும் x − 2 என்ற ஒரே பகுதி உள்ளது. அசல் கூட்டல் x ≠ 2 எனும்போது வரையறுக்கப்படுகிறது."),
      plan: bilingual("Add the numerators above the unchanged denominator. Expanding reveals one positive and one negative x² term.", "பகுதியை மாற்றாமல் தொகுதிகளைக் கூட்டுக. விரித்தால் x², −x² ஆகிய உறுப்புகள் வெளிப்படும்."),
      verify: bilingual("Factoring x out of the combined numerator gives x[(x + 1) + (1 − x)] = 2x. At x = 1 both methods give −2.", "இணைந்த தொகுதியிலிருந்து x-ஐ வெளியே எடுத்தால் x[(x + 1) + (1 − x)] = 2x. x = 1 இல் இரு முறைகளும் −2 தருகின்றன."),
      stages: [
        stage([0], 1, "Combine over the common denominator", "பொதுப் பகுதிக்கு மேல் தொகுதிகளை இணைக்க"),
        stage([1], 1, "Collect the numerator terms", "தொகுதியின் ஒத்த உறுப்புகளைத் தொகுக்க")
      ]
    },
    "c10-3-ex3-6-q1-ii": {
      understand: bilingual("The denominators are x + 3 and x − 2. They are distinct linear factors, so use their product for the common denominator.", "பகுதிகள் x + 3, x − 2 என்ற வெவ்வேறு நேரியல் காரணிகள். எனவே அவற்றின் பெருக்கற்பலனைப் பொதுப் பகுதியாக எடுக்க."),
      plan: bilingual("Multiply the first numerator by x − 2 and the second by x + 3. Expand and collect above the common denominator, with x ≠ −3, 2.", "முதல் தொகுதியை x − 2 ஆலும் இரண்டாவதை x + 3 ஆலும் பெருக்குக. x ≠ −3, 2 எனும்போது பொதுப் பகுதிக்கு மேலே விரித்துத் தொகுக்க."),
      verify: bilingual("The numerator has value 5 at x = −3 and at x = 2, so neither denominator factor cancels. At x = 0 the two original fractions add to 2/3 + 1/2 = 7/6.", "x = −3, x = 2 ஆகிய இரண்டிலும் தொகுதியின் மதிப்பு 5. எனவே பகுதிக் காரணிகள் நீங்குவதில்லை. x = 0 இல் அசல் பின்னங்களின் கூடுதல் 2/3 + 1/2 = 7/6."),
      stages: [
        stage([0], 1, "Construct the common denominator", "பொதுப் பகுதியை அமைக்க"),
        stage([1], 1, "Expand and combine the two numerators", "இரு தொகுதிகளையும் விரித்துக் கூட்டுக")
      ]
    },
    "c10-3-ex3-6-q1-iii": {
      understand: bilingual("The denominators x − y and y − x are opposites. The original sum requires x ≠ y.", "x − y, y − x ஆகிய பகுதிகள் எதிர்க்குறி கொண்டவை. அசல் கூட்டலுக்கு x ≠ y."),
      plan: bilingual("Rewrite the second fraction with denominator x − y, keeping its minus sign. Factor the resulting difference of cubes.", "இரண்டாம் பின்னத்தை எதிர்க்குறியுடன் x − y என்ற பகுதிக்கு மாற்றுக. கிடைக்கும் கன வித்தியாசத்தைக் காரணிப்படுத்துக."),
      verify: bilingual("Multiplying x² + xy + y² by x − y gives x³ − y³. At x = 2, y = 1 the original sum is 8 − 1 = 7, which matches the simplified expression.", "x² + xy + y² ஐ x − y ஆல் பெருக்கினால் x³ − y³ கிடைக்கும். x = 2, y = 1 இல் அசல் கூட்டல் 8 − 1 = 7. எளிய வடிவமும் 7 தருகிறது."),
      historicalMarks: 2,
      stages: [
        stage([0], 1, "Use opposite denominators to combine terms", "பகுதிகளின் எதிர்க்குறியைப் பயன்படுத்தி உறுப்புகளை இணைக்க"),
        stage([1], 1, "Factor and cancel x − y", "காரணிப்படுத்தி x − y ஐ நீக்குக")
      ]
    },
    "c10-3-ex3-6-q2-i": {
      understand: bilingual("Both fractions have denominator x − 4. The subtraction applies to the whole second numerator.", "இரு பின்னங்களுக்கும் x − 4 என்ற ஒரே பகுதி உள்ளது. கழித்தல் இரண்டாவது தொகுதி முழுவதற்கும் பொருந்தும்."),
      plan: bilingual("Expand (2x + 1)(x − 2), then subtract the bracket containing the entire quadratic. Keep x ≠ 4.", "(2x + 1)(x − 2) ஐ விரித்து, இரண்டாம் படிக் கோவை முழுவதையும் அடைப்புக்குறியுடன் கழிக்க. x ≠ 4 என்க."),
      verify: bilingual("The x² terms cancel, the x terms give −3x + 5x = 2x, and the constants give −2 − 2 = −4. Substituting x = 0 into either form gives 1.", "x² உறுப்புகள் நீங்குகின்றன. x உறுப்புகள் −3x + 5x = 2x தருகின்றன. மாறிலிகள் −2 − 2 = −4 தருகின்றன. எந்த வடிவத்திலும் x = 0 ஐப் பிரதியிட்டால் 1 கிடைக்கும்."),
      stages: [
        stage([0], 1, "Expand and subtract the entire numerator", "விரித்து இரண்டாம் தொகுதி முழுவதையும் கழிக்க"),
        stage([1], 1, "Factor 2 out of the result", "விடையிலிருந்து 2-ஐ வெளியே எடுக்க")
      ]
    },
    "c10-3-ex3-6-q2-ii": {
      understand: bilingual("The denominator x² − 1 already contains the other denominator x − 1. The original difference requires x ≠ −1, 1.", "x² − 1 என்ற பகுதியில் x − 1 ஏற்கெனவே ஒரு காரணி. அசல் கழித்தலுக்கு x ≠ −1, 1."),
      plan: bilingual("Factor the common denominator and multiply the second numerator by x + 1. Expand the resulting square with the subtraction applied to every term.", "பொதுப் பகுதியைக் காரணிப்படுத்தி இரண்டாவது தொகுதியை x + 1 ஆல் பெருக்குக. கிடைக்கும் வர்க்கத்தை விரித்து ஒவ்வொரு உறுப்புக்கும் கழித்தலைப் பயன்படுத்துக."),
      verify: bilingual("The numerator is −(x − 1)², leaving 1 − x after cancellation. At x = 0 the original difference and the reduced fraction both give 1.", "தொகுதி −(x − 1)². பொதுக்காரணியை நீக்கியபின் 1 − x எஞ்சுகிறது. x = 0 இல் அசல் கழித்தலும் எளிய பின்னமும் 1 தருகின்றன."),
      stages: [
        stage([0], 1, "Use the factorization of x² − 1", "x² − 1 இன் காரணிப்படுத்தலைப் பயன்படுத்துக"),
        stage([1], 1, "Reduce the negative square", "எதிர்க்குறி கொண்ட வர்க்கத்தைச் சுருக்குக")
      ]
    },
    "c10-3-ex3-6-q3": {
      understand: bilingual("Subtract 1/(x² + 2) from the fraction with squared denominator. For real x, x² + 2 is always positive.", "வர்க்கப் பகுதி கொண்ட பின்னத்திலிருந்து 1/(x² + 2) ஐக் கழிக்க. மெய்யெண் x-க்கு x² + 2 எப்போதும் நேர்மம்."),
      plan: bilingual("Multiply the second numerator and denominator by x² + 2 to make the denominators equal. Subtract x² + 2 from the first numerator.", "பகுதிகளைச் சமமாக்க இரண்டாம் பின்னத்தின் தொகுதியையும் பகுதியையும் x² + 2 ஆல் பெருக்குக. முதல் தொகுதியிலிருந்து x² + 2 ஐக் கழிக்க."),
      verify: bilingual("Adding the subtracted fraction back gives numerator (2x³ + 1) + (x² + 2) = 2x³ + x² + 3 over the same squared denominator.", "கழித்த பின்னத்தைத் திரும்பக் கூட்டினால் அதே வர்க்கப் பகுதியின் மேல் (2x³ + 1) + (x² + 2) = 2x³ + x² + 3 என்ற தொகுதி கிடைக்கும்."),
      working: {
        0: {math: display("\\begin{aligned}&\\dfrac{2x^3+x^2+3}{(x^2+2)^2}-\\dfrac1{x^2+2}\\\\&=\\dfrac{(2x^3+x^2+3)-(x^2+2)}{(x^2+2)^2}\\end{aligned}", "(2x³ + x² + 3)/(x² + 2)² − 1/(x² + 2) = [(2x³ + x² + 3) − (x² + 2)]/(x² + 2)²"), mathTa: display("\\begin{aligned}&\\dfrac{2x^3+x^2+3}{(x^2+2)^2}-\\dfrac1{x^2+2}\\\\&=\\dfrac{(2x^3+x^2+3)-(x^2+2)}{(x^2+2)^2}\\end{aligned}", "(2x³ + x² + 3)/(x² + 2)² − 1/(x² + 2) = [(2x³ + x² + 3) − (x² + 2)]/(x² + 2)²")}
      },
      stages: [
        stage([0], 1, "Match the squared denominator", "வர்க்கப் பகுதியைப் பொதுப் பகுதியாக்குக"),
        stage([1], 1, "Subtract and collect the numerator", "தொகுதிகளைக் கழித்துத் தொகுக்க")
      ]
    },
    "c10-3-ex3-6-q4": {
      understand: bilingual("The first fraction minus the missing expression equals the target fraction. Find the missing expression by subtracting the target from the first fraction.", "முதல் பின்னத்திலிருந்து விடுபட்ட கோவையைக் கழித்தால் கொடுக்கப்பட்ட பின்னம் கிடைக்கிறது. முதல் பின்னத்திலிருந்து கொடுக்கப்பட்ட பின்னத்தைக் கழித்து விடுபட்ட கோவையைப் பெறுக."),
      plan: bilingual("Use the sum-of-cubes factorization of x³ + 8 and cancel x + 2 after factoring the numerator. Then both fractions have denominator x² − 2x + 4.", "x³ + 8 ஐக் கனக் கூடுதல் முற்றொருமையால் காரணிப்படுத்துக. தொகுதியையும் காரணிப்படுத்தி x + 2 ஐ நீக்குக. இரு பகுதிகளும் x² − 2x + 4 ஆகின்றன."),
      verify: bilingual("Subtracting the answer leaves x + 4 − (x + 1) = 3 in the numerator, which is the target. The original first fraction requires x ≠ −2.", "விடையைக் கழித்தால் தொகுதியில் x + 4 − (x + 1) = 3 எஞ்சுகிறது. இதுவே கொடுக்கப்பட்ட பின்னத்தின் தொகுதி. அசல் முதல் பின்னத்தில் x ≠ −2."),
      stages: [
        stage([0], 1, "Factor and simplify the first fraction", "முதல் பின்னத்தைக் காரணிப்படுத்திச் சுருக்குக"),
        stage([1], 1, "Subtract the target to recover the missing term", "கொடுக்கப்பட்ட பின்னத்தைக் கழித்து விடுபட்ட கோவையைப் பெறுக")
      ]
    },
    "c10-3-ex3-6-q5": {
      understand: bilingual("The input fractions A and B are reciprocals. Their difference also appears as a factor in A² − B².", "கொடுக்கப்பட்ட A, B பின்னங்கள் ஒன்றுக்கொன்று தலைகீழிகள். அவற்றின் வித்தியாசம் A² − B² இலும் ஒரு காரணி."),
      plan: bilingual("Use the difference of squares to simplify in A and B before substituting x. This leaves the reciprocal of A + B, with x ≠ −1/2, 0, 1/2.", "x-ஐப் பிரதியிடும்முன் வர்க்க வித்தியாச முற்றொருமையால் A, B இல் சுருக்குக. A + B இன் தலைகீழி எஞ்சுகிறது. இங்கு x ≠ −1/2, 0, 1/2."),
      verify: bilingual("At x = 1, A = 3 and B = 1/3. The original expression gives 3/8 − 3/40 = 3/10, and the simplified expression also gives 3/10.", "x = 1 இல் A = 3, B = 1/3. அசல் கோவை 3/8 − 3/40 = 3/10 தருகிறது. எளிய வடிவமும் 3/10 தருகிறது."),
      working: {
        0: {math: display("\\begin{aligned}&\\dfrac1{A-B}-\\dfrac{2B}{(A-B)(A+B)}\\\\&=\\dfrac{A+B-2B}{(A-B)(A+B)}\\\\&=\\dfrac{A-B}{(A-B)(A+B)}\\\\&=\\dfrac1{A+B}\\end{aligned}", "1/(A − B) − 2B/[(A − B)(A + B)] = (A + B − 2B)/[(A − B)(A + B)] = (A − B)/[(A − B)(A + B)] = 1/(A + B)"), mathTa: display("\\begin{aligned}&\\dfrac1{A-B}-\\dfrac{2B}{(A-B)(A+B)}\\\\&=\\dfrac{A+B-2B}{(A-B)(A+B)}\\\\&=\\dfrac{A-B}{(A-B)(A+B)}\\\\&=\\dfrac1{A+B}\\end{aligned}", "1/(A − B) − 2B/[(A − B)(A + B)] = (A + B − 2B)/[(A − B)(A + B)] = (A − B)/[(A − B)(A + B)] = 1/(A + B)")}
      },
      stages: [
        stage([0], 1, "Simplify the difference using A and B", "A, B மூலம் வித்தியாசத்தைச் சுருக்குக"),
        stage([1], 1, "Compute A + B", "A + B ஐக் காண்க"),
        stage([2], 1, "Take the reciprocal", "தலைகீழியை எடுக்க")
      ]
    },
    "c10-3-ex3-6-q6": {
      understand: bilingual("Prove the stated identity on its original domain. A and B require x ≠ −1, and division by A ÷ B also requires x ≠ 0.", "கொடுக்கப்பட்ட முற்றொருமையை அதன் மூல வரையறைப் பகுதியில் நிரூபிக்க. A, B ஆகியவற்றுக்கு x ≠ −1. A ÷ B ஆல் வகுக்க x ≠ 0 தேவை."),
      plan: bilingual("Compute A + B, A − B and A ÷ B. Combine the squared terms over (x + 1)² before dividing by x.", "A + B, A − B, A ÷ B ஆகியவற்றைக் காண்க. வர்க்க உறுப்புகளை (x + 1)² என்ற பொதுப் பகுதிக்கு மேல் கூட்டி x ஆல் வகுக்க."),
      verify: bilingual("Independently expand the numerator as 2A² + 2B². Substituting the given values gives 2(x² + 1)/(x + 1)², and division by A ÷ B adds the factor x in the denominator.", "தொகுதியைத் தனியாக விரித்தால் 2A² + 2B² கிடைக்கும். கொடுத்த மதிப்புகளைப் பிரதியிட்டால் 2(x² + 1)/(x + 1)² கிடைக்கும். A ÷ B ஆல் வகுத்தால் பகுதியில் x என்ற காரணி சேர்கிறது."),
      working: {
        0: {math: display("\\begin{aligned}A+B&=\\dfrac{x+1}{x+1}=1\\\\A-B&=\\dfrac{x-1}{x+1}\\\\A\\div B&=\\dfrac{x}{x+1}\\times\\dfrac{x+1}{1}=x\\end{aligned}", "A + B = (x + 1)/(x + 1) = 1. A − B = (x − 1)/(x + 1). A ÷ B = [x/(x + 1)] × [(x + 1)/1] = x."), mathTa: display("\\begin{aligned}A+B&=\\dfrac{x+1}{x+1}=1\\\\A-B&=\\dfrac{x-1}{x+1}\\\\A\\div B&=\\dfrac{x}{x+1}\\times\\dfrac{x+1}{1}=x\\end{aligned}", "A + B = (x + 1)/(x + 1) = 1. A − B = (x − 1)/(x + 1). A ÷ B = [x/(x + 1)] × [(x + 1)/1] = x.")},
        1: {math: display("\\begin{aligned}(A+B)^2+(A-B)^2&=1+\\dfrac{(x-1)^2}{(x+1)^2}\\\\&=\\dfrac{(x+1)^2+(x-1)^2}{(x+1)^2}\\\\&=\\dfrac{2(x^2+1)}{(x+1)^2}\\end{aligned}", "(A + B)² + (A − B)² = 1 + (x − 1)²/(x + 1)² = [(x + 1)² + (x − 1)²]/(x + 1)² = 2(x² + 1)/(x + 1)²."), mathTa: display("\\begin{aligned}(A+B)^2+(A-B)^2&=1+\\dfrac{(x-1)^2}{(x+1)^2}\\\\&=\\dfrac{(x+1)^2+(x-1)^2}{(x+1)^2}\\\\&=\\dfrac{2(x^2+1)}{(x+1)^2}\\end{aligned}", "(A + B)² + (A − B)² = 1 + (x − 1)²/(x + 1)² = [(x + 1)² + (x − 1)²]/(x + 1)² = 2(x² + 1)/(x + 1)².")}
      },
      answerMath: {
        en: display("\\begin{aligned}\\dfrac{(A+B)^2+(A-B)^2}{A\\div B}\\\\=\\dfrac{2(x^2+1)}{x(x+1)^2}\\end{aligned}", "[(A + B)² + (A − B)²]/(A ÷ B) = 2(x² + 1)/[x(x + 1)²]. Hence proved."),
        ta: display("\\begin{aligned}\\dfrac{(A+B)^2+(A-B)^2}{A\\div B}\\\\=\\dfrac{2(x^2+1)}{x(x+1)^2}\\end{aligned}", "[(A + B)² + (A − B)²]/(A ÷ B) = 2(x² + 1)/[x(x + 1)²]. நிரூபிக்கப்பட்டது.")
      },
      stages: [
        stage([0], 1, "Find the sum, difference and ratio", "கூடுதல், வித்தியாசம், ஈவு ஆகியவற்றைக் காண்க"),
        stage([1], 1, "Add the squares", "வர்க்கங்களைக் கூட்டுக"),
        stage([2], 1, "Divide to obtain the right-hand side", "வகுத்து வலப்பக்கக் கோவையைப் பெறுக")
      ]
    },
    "c10-3-ex3-6-q7": {
      understand: bilingual("Each person completes the same full job in a different time. Express the work each person can do in one hour.", "இருவரும் தனித்தனியாக அதே முழு வேலையை வெவ்வேறு நேரங்களில் முடிக்கின்றனர். ஒருவர் ஒரு மணி நேரத்தில் செய்யும் வேலைப் பங்கை எழுதுக."),
      plan: bilingual("Add the fractions of the job done each hour. Divide one full job by that combined rate and convert the fractional hour to minutes.", "ஒரு மணி நேரத்தில் இருவரும் செய்யும் வேலைப் பங்குகளைக் கூட்டுக. முழு வேலையை அந்தக் கூட்டு வீதத்தால் வகுத்து, மணியின் பின்னப் பகுதியை நிமிடங்களாக மாற்றுக."),
      verify: bilingual("In 12/5 hours Pari completes 3/5 of the job and Yuvan completes 2/5. Together those fractions equal one full job.", "12/5 மணி நேரத்தில் பாரி வேலையில் 3/5 பங்கும் யுவன் 2/5 பங்கும் செய்கிறார்கள். இரு பங்குகளின் கூடுதல் ஒரு முழு வேலை."),
      working: {
        0: {math: display("\\begin{aligned}\\text{Pari's 1-hour work}&=\\dfrac14\\\\\\text{Yuvan's 1-hour work}&=\\dfrac16\\end{aligned}", "Pari’s 1-hour work = 1/4. Yuvan’s 1-hour work = 1/6."), mathTa: display("\\begin{aligned}\\text{பாரியின் ஒரு மணி நேர வேலை}&=\\dfrac14\\\\\\text{யுவனின் ஒரு மணி நேர வேலை}&=\\dfrac16\\end{aligned}", "பாரியின் ஒரு மணி நேர வேலை = 1/4. யுவனின் ஒரு மணி நேர வேலை = 1/6.")},
        1: {math: display("\\dfrac14+\\dfrac16=\\dfrac{3+2}{12}=\\dfrac5{12}", "Combined 1-hour work = 1/4 + 1/6 = (3 + 2)/12 = 5/12."), mathTa: display("\\dfrac14+\\dfrac16=\\dfrac{3+2}{12}=\\dfrac5{12}", "சேர்ந்து ஒரு மணி நேர வேலை = 1/4 + 1/6 = (3 + 2)/12 = 5/12.")},
        2: {math: display("\\begin{aligned}\\text{Time}&=\\dfrac{12}{5}\\text{ hours}=2\\dfrac25\\text{ hours}\\\\&=2\\text{ hours }24\\text{ minutes}\\end{aligned}", "Time = 12/5 hours = 2 and 2/5 hours = 2 hours 24 minutes."), mathTa: display("\\begin{aligned}\\text{நேரம்}&=\\dfrac{12}{5}\\text{ மணி}=2\\dfrac25\\text{ மணி}\\\\&=2\\text{ மணி }24\\text{ நிமிடங்கள்}\\end{aligned}", "நேரம் = 12/5 மணி = 2 முழு 2/5 மணி = 2 மணி 24 நிமிடங்கள்.")}
      },
      answerMath: {
        en: display("2\\text{ hours }24\\text{ minutes}", "2 hours 24 minutes"),
        ta: display("2\\text{ மணி }24\\text{ நிமிடங்கள்}", "2 மணி 24 நிமிடங்கள்")
      },
      stages: [
        stage([0], 1, "Find both hourly work rates", "இருவரின் மணிநேர வேலை வீதங்களைக் காண்க"),
        stage([1], 1, "Add the hourly work rates", "மணிநேர வேலை வீதங்களைக் கூட்டுக"),
        stage([2], 1, "Find the time and convert to minutes", "நேரத்தைக் கண்டு நிமிடங்களாக மாற்றுக")
      ]
    },
    "c10-3-ex3-6-q8": {
      understand: bilingual("The total weight and separate spending totals are known. The apple price per kilogram is twice the banana price.", "மொத்த எடையும் இரு பழங்களுக்குச் செலவிட்ட தொகைகளும் கொடுக்கப்பட்டுள்ளன. ஒரு கிலோ ஆப்பிளின் விலை ஒரு கிலோ வாழைப்பழத்தின் விலையைவிட இருமடங்கு."),
      plan: bilingual("Let x be the positive banana price per kilogram. Divide each spending amount by its price per kilogram, and set the sum of the weights equal to 50.", "ஒரு கிலோ வாழைப்பழத்தின் நேர்ம விலையை x என்க. செலவிட்ட தொகைகளை அந்தந்த ஒரு கிலோ விலையால் வகுத்து, எடைகளின் கூடுதலை 50 க்குச் சமப்படுத்துக."),
      verify: bilingual("The weights 30 kg and 20 kg total 50 kg. At ₹60 and ₹30 per kilogram they cost ₹1800 and ₹600 respectively, and the apple price is twice the banana price.", "30 கிலோ, 20 கிலோ ஆகியவற்றின் மொத்தம் 50 கிலோ. கிலோ முறையே ₹60, ₹30 என்றால் செலவுகள் ₹1800, ₹600. ஆப்பிளின் கிலோ விலை வாழைப்பழத்தின் கிலோ விலையைப் போல இருமடங்கு."),
      working: {
        0: {math: display("\\begin{aligned}\\text{Apples}&=\\dfrac{1800}{2x}=\\dfrac{900}x\\text{ kg}\\\\\\text{Bananas}&=\\dfrac{600}x\\text{ kg}\\end{aligned}", "Apples = 1800/(2x) = 900/x kg. Bananas = 600/x kg."), mathTa: display("\\begin{aligned}\\text{ஆப்பிள்கள்}&=\\dfrac{1800}{2x}=\\dfrac{900}x\\text{ கிலோ}\\\\\\text{வாழைப்பழங்கள்}&=\\dfrac{600}x\\text{ கிலோ}\\end{aligned}", "ஆப்பிள்கள் = 1800/(2x) = 900/x கிலோ. வாழைப்பழங்கள் = 600/x கிலோ.")},
        2: {math: display("\\begin{aligned}\\text{Apples}&=\\dfrac{900}{30}=30\\text{ kg}\\\\\\text{Bananas}&=\\dfrac{600}{30}=20\\text{ kg}\\end{aligned}", "Apples = 900/30 = 30 kg. Bananas = 600/30 = 20 kg."), mathTa: display("\\begin{aligned}\\text{ஆப்பிள்கள்}&=\\dfrac{900}{30}=30\\text{ கிலோ}\\\\\\text{வாழைப்பழங்கள்}&=\\dfrac{600}{30}=20\\text{ கிலோ}\\end{aligned}", "ஆப்பிள்கள் = 900/30 = 30 கிலோ. வாழைப்பழங்கள் = 600/30 = 20 கிலோ.")}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{Apples}&=30\\text{ kg}\\\\\\text{Bananas}&=20\\text{ kg}\\end{aligned}", "Apples: 30 kg. Bananas: 20 kg."),
        ta: display("\\begin{aligned}\\text{ஆப்பிள்கள்}&=30\\text{ கிலோ}\\\\\\text{வாழைப்பழங்கள்}&=20\\text{ கிலோ}\\end{aligned}", "ஆப்பிள்கள் 30 கிலோ. வாழைப்பழங்கள் 20 கிலோ.")
      },
      stages: [
        stage([0], 1, "Express both weights using the price", "விலையைப் பயன்படுத்தி இரு எடைகளையும் எழுதுக"),
        stage([1], 1, "Use the 50 kg total to find the price", "50 கிலோ மொத்தத்திலிருந்து விலையைக் காண்க"),
        stage([2], 1, "Find the apple and banana weights", "ஆப்பிள், வாழைப்பழ எடைகளைக் காண்க")
      ]
    },
    "c10-3-ex3-7-q1-i": {
      understand: bilingual("All the exponents are even. The original denominator requires x, y and z to be nonzero.", "அனைத்து அடுக்கெண்களும் இரட்டைப்படை எண்கள். அசல் பகுதியில் x, y, z பூச்சியமாகக் கூடாது."),
      plan: bilingual("Divide 400 by 100 and subtract the powers of matching variables before halving the remaining exponents. Then use the nonnegative square-root rule √(u²) = |u|.", "400 ஐ 100 ஆல் வகுக்க. ஒரே மாறியின் அடுக்கெண்களைக் கழித்து எஞ்சிய அடுக்கெண்களைப் பாதியாக்குக. பின்னர் குறையற்ற வர்க்கமூல விதி √(u²) = |u| ஐப் பயன்படுத்துக."),
      verify: bilingual("Squaring the result gives 4y⁸z¹²/x⁴. Multiplying numerator and denominator by 100x⁴y⁴z⁴ restores the original fraction.", "விடையை வர்க்கப்படுத்தினால் 4y⁸z¹²/x⁴ கிடைக்கும். தொகுதி, பகுதி இரண்டையும் 100x⁴y⁴z⁴ ஆல் பெருக்கினால் அசல் பின்னம் கிடைக்கும்."),
      stages: [
        stage([0], 1, "Reduce coefficient and variable powers", "எண் கெழுவையும் மாறி அடுக்குகளையும் சுருக்குக"),
        stage([1], 1, "Take the principal square root", "முதன்மை வர்க்கமூலத்தைக் காண்க")
      ]
    },
    "c10-3-ex3-7-q1-ii": {
      understand: bilingual("The square terms in the numerator are 7x² and 2. The denominator is another perfect square with its zero at x = 1/4.", "தொகுதியின் வர்க்க உறுப்புகள் 7x², 2. பகுதியும் ஒரு முழு வர்க்கம். அது x = 1/4 இல் பூச்சியமாகிறது."),
      plan: bilingual("Use the two middle terms to identify the signs inside the squares. Rewrite the denominator as (4x − 1)²/16. Then use the nonnegative square-root rule √(u²) = |u|.", "இரு நடு உறுப்புகளிலிருந்து வர்க்கங்களுக்குள் வரும் குறிகளைக் காண்க. பகுதியை (4x − 1)²/16 என எழுதுக. பின்னர் குறையற்ற வர்க்கமூல விதி √(u²) = |u| ஐப் பயன்படுத்துக."),
      verify: bilingual("Expanding (√7 x + √2)² recovers the middle term 2√14 x. Squaring 4/(4x − 1) supplies the reciprocal of the original denominator.", "(√7 x + √2)² ஐ விரித்தால் 2√14 x என்ற நடு உறுப்பு கிடைக்கும். 4/(4x − 1) ஐ வர்க்கப்படுத்தினால் அசல் பகுதியின் தலைகீழி கிடைக்கும்."),
      stages: [
        stage([0], 1, "Identify the numerator square", "தொகுதியின் முழு வர்க்கத்தைக் காண்க"),
        stage([1], 1, "Identify the denominator square", "பகுதியின் முழு வர்க்கத்தைக் காண்க"),
        stage([2], 1, "Take the principal square root", "முதன்மை வர்க்கமூலத்தைக் காண்க")
      ]
    },
    "c10-3-ex3-7-q1-iii": {
      understand: bilingual("The denominator contains two separate copies of (b − c)⁴. The original fraction requires a ≠ b and b ≠ c.", "பகுதியில் (b − c)⁴ இருமுறை உள்ளது. அசல் பின்னத்துக்கு a ≠ b, b ≠ c."),
      plan: bilingual("Combine the two factors to make (b − c)⁸ and cancel the matching numerator factor. Take roots of 121 and 81 and halve the surviving powers. Then use the nonnegative square-root rule √(u²) = |u|.", "இரு காரணிகளையும் இணைத்து (b − c)⁸ ஐப் பெற்று தொகுதியிலுள்ள அதே காரணியை நீக்குக. 121, 81 இன் வர்க்கமூலங்களை எடுத்து எஞ்சிய அடுக்குகளைப் பாதியாக்குக. பின்னர் குறையற்ற வர்க்கமூல விதி √(u²) = |u| ஐப் பயன்படுத்துக."),
      verify: bilingual("The squared result has coefficient 121/81 and exponents 8, 8, 12 on a + b, x + y, a − b respectively. Restoring (b − c)⁸ to both parts recovers the given fraction.", "விடையின் வர்க்கத்தின் எண் கெழு 121/81. a + b, x + y, a − b இன் அடுக்குகள் முறையே 8, 8, 12. தொகுதி, பகுதி இரண்டிலும் (b − c)⁸ ஐ மீண்டும் பெருக்கினால் அசல் பின்னம் கிடைக்கும்."),
      stages: [
        stage([0], 1, "Combine and cancel the repeated factor", "மீண்டும் வரும் காரணிகளை இணைத்து நீக்குக"),
        stage([1], 1, "Take the principal square root", "முதன்மை வர்க்கமூலத்தைக் காண்க")
      ]
    },
    "c10-3-ex3-7-q2-i": {
      understand: bilingual("The first and last terms are the squares of 2x and 5.", "முதல், கடைசி உறுப்புகள் 2x, 5 ஆகியவற்றின் வர்க்கங்கள்."),
      plan: bilingual("Check that twice the product of 2x and 5 equals the middle term 20x. Then use the nonnegative square-root rule √(u²) = |u|.", "2x, 5 ஆகியவற்றின் பெருக்கற்பலனின் இருமடங்கு நடு உறுப்பு 20x என்பதைச் சரிபார்க்க. பின்னர் குறையற்ற வர்க்கமூல விதி √(u²) = |u| ஐப் பயன்படுத்துக."),
      verify: bilingual("At x = −3 the radicand is 1 and 2x + 5 is −1. The absolute value gives the required square root 1.", "x = −3 இல் வர்க்கமூலக் குறிக்குள் உள்ள மதிப்பு 1. 2x + 5 இன் மதிப்பு −1. தனிமதிப்பை எடுத்தால் தேவையான வர்க்கமூலம் 1."),
      stages: [
        stage([0], 1, "Identify the square of a binomial", "ஈருறுப்புக் கோவையின் வர்க்கத்தைக் காண்க"),
        stage([1], 1, "Take the principal square root", "முதன்மை வர்க்கமூலத்தைக் காண்க")
      ]
    },
    "c10-3-ex3-7-q2-ii": {
      understand: bilingual("The three square terms supply magnitudes 3x, 4y and 5z. The cross terms determine their relative signs.", "மூன்று வர்க்க உறுப்புகளிலிருந்து 3x, 4y, 5z கிடைக்கின்றன. கலப்பு உறுப்புகள் அவற்றின் உறவுக் குறிகளைத் தீர்மானிக்கின்றன."),
      plan: bilingual("Choose −4y so both y cross terms are negative, and keep 3x and 5z with the same sign to obtain +30xz. Then use the nonnegative square-root rule √(u²) = |u|.", "y இடம்பெறும் இரு கலப்பு உறுப்புகளும் எதிர்க்குறியாக இருக்க −4y ஐத் தேர்ந்தெடுக்க. +30xz பெற 3x, 5z ஆகியவற்றுக்கு ஒரே குறியை எடுக்க. பின்னர் குறையற்ற வர்க்கமூல விதி √(u²) = |u| ஐப் பயன்படுத்துக."),
      verify: bilingual("Expansion produces 2(3x)(−4y) = −24xy, 2(3x)(5z) = 30xz and 2(−4y)(5z) = −40yz. The three squares match the remaining terms.", "விரித்தால் 2(3x)(−4y) = −24xy, 2(3x)(5z) = 30xz, 2(−4y)(5z) = −40yz கிடைக்கின்றன. மூன்று வர்க்கங்களும் எஞ்சிய உறுப்புகளுடன் பொருந்துகின்றன."),
      stages: [
        stage([0], 1, "Match the squares and cross terms", "வர்க்க உறுப்புகளையும் கலப்பு உறுப்புகளையும் பொருத்துக"),
        stage([1], 1, "Take the principal square root", "முதன்மை வர்க்கமூலத்தைக் காண்க")
      ]
    },
    "c10-3-ex3-7-q2-iii": {
      understand: bilingual("The radicand is a product of three quadratics. A linear factor can occur in more than one of the brackets.", "வர்க்கமூலக் குறிக்குள் மூன்று இரண்டாம் படிக் கோவைகளின் பெருக்கற்பலன் உள்ளது. ஒரு நேரியல் காரணி ஒன்றுக்கு மேற்பட்ட அடைப்புக்குறிகளில் வரலாம்."),
      plan: bilingual("Split the middle terms using (−8, −1), (−14, 1) and (−7, 4). Count the copies of x − 2, 7x + 1 and 4x − 1. Then use the nonnegative square-root rule √(u²) = |u|.", "நடு உறுப்புகளை (−8, −1), (−14, 1), (−7, 4) எனப் பிரிக்க. x − 2, 7x + 1, 4x − 1 ஆகியவற்றின் அடுக்குகளை எண்ணுக. பின்னர் குறையற்ற வர்க்கமூல விதி √(u²) = |u| ஐப் பயன்படுத்துக."),
      verify: bilingual("At x = 0 the three given factors multiply to 2 × (−2) × (−1) = 4. The proposed square root gives 2.", "x = 0 இல் மூன்று காரணிகளின் பெருக்கற்பலன் 2 × (−2) × (−1) = 4. கிடைத்த வர்க்கமூலம் 2 தருகிறது."),
      stages: [
        stage([0], 1, "Factor the three quadratics", "மூன்று இரண்டாம் படிக் கோவைகளையும் காரணிப்படுத்துக"),
        stage([1], 1, "Pair the matching factors", "ஒரே மாதிரியான காரணிகளைச் சோடியாக்குக"),
        stage([2], 1, "Take the principal square root", "முதன்மை வர்க்கமூலத்தைக் காண்க")
      ]
    },
    "c10-3-ex3-7-q2-iv": {
      understand: bilingual("The three quadratics have fractional coefficients. Pulling out a constant from each will reveal which linear factors pair up.", "மூன்று இரண்டாம் படிக் கோவைகளிலும் பின்னக் கெழுக்கள் உள்ளன. ஒவ்வொன்றிலிருந்தும் மாறிலியை வெளியே எடுத்தால் சோடியாகும் நேரியல் காரணிகள் தெரியும்."),
      plan: bilingual("Extract 1/6, 1/2 and 1/3 before factoring. Pair the equal linear factors and rewrite their numerical product 1/36 as (1/6)². Then use the nonnegative square-root rule √(u²) = |u|.", "காரணிப்படுத்தும்முன் 1/6, 1/2, 1/3 ஆகியவற்றை வெளியே எடுக்க. ஒரே நேரியல் காரணிகளைச் சோடியாக்கி எண் பெருக்கற்பலன் 1/36 ஐ (1/6)² என எழுதுக. பின்னர் குறையற்ற வர்க்கமூல விதி √(u²) = |u| ஐப் பயன்படுத்துக."),
      verify: bilingual("At x = 0 the three original factors give 1 × 2 × 2 = 4. The formula gives (1/6)|3 × 2 × 2| = 2.", "x = 0 இல் மூன்று அசல் காரணிகள் 1 × 2 × 2 = 4 தருகின்றன. விடையில் (1/6)|3 × 2 × 2| = 2 கிடைக்கிறது."),
      working: {
        1: {mathTa: display("\\text{பெருக்கற்பலன்}=\\dfrac{1}{36}(4x+3)^2(3x+2)^2(x+2)^2", "பெருக்கற்பலன் = (1/36)(4x + 3)²(3x + 2)²(x + 2)²")}
      },
      stages: [
        stage([0], 1, "Extract the fractional constants and factor", "பின்ன மாறிலிகளை வெளியே எடுத்துக் காரணிப்படுத்துக"),
        stage([1], 1, "Pair the matching factors", "ஒரே மாதிரியான காரணிகளைச் சோடியாக்குக"),
        stage([2], 1, "Take the principal square root", "முதன்மை வர்க்கமூலத்தைக் காண்க")
      ]
    },
    "c10-3-ex3-8-q1-i": {
      understand: bilingual("Use division to recover a square root of the quartic. The leading term x⁴ supplies x² as the first quotient term.", "மூன்றாம் படிக்கு மேற்பட்ட இக்கோவையின் வர்க்கமூலத்தை வகுத்தல் முறையில் காண்க. முதல் உறுப்பு x⁴ என்பதால் ஈவின் முதல் உறுப்பு x²."),
      plan: bilingual("Subtract the first square, divide the leading remainder by twice the current quotient’s leading term, and repeat until the remainder is zero.", "முதல் வர்க்கத்தைக் கழிக்க. மீதியின் முதல் உறுப்பை நடப்பு ஈவின் முதல் உறுப்பின் இருமடங்கால் வகுக்க. மீதி பூச்சியம் ஆகும்வரை இதைத் தொடர்க."),
      verify: bilingual("Squaring x² − 6x + 3 gives the x² coefficient 36 + 6 = 42, the x coefficient −36 and the constant 9. The leading terms are x⁴ − 12x³.", "x² − 6x + 3 ஐ வர்க்கப்படுத்தினால் x² கெழு 36 + 6 = 42, x கெழு −36, மாறிலி 9 கிடைக்கும். முதல் உறுப்புகள் x⁴ − 12x³."),
      working: {
        1: {mathTa: display("\\begin{aligned}\\dfrac{-12x^3}{2x^2}&=-6x\\\\(2x^2-6x)(-6x)&=-12x^3+36x^2\\\\(-12x^3+42x^2)-(-12x^3+36x^2)&=6x^2\\\\\\text{அடுத்த வகுபடு கோவை}&=6x^2-36x+9\\end{aligned}", "−12x³ ÷ 2x² = −6x; (−12x³ + 42x²) − (−12x³ + 36x²) = 6x²; அடுத்த உறுப்புகளை இறக்குக → 6x² − 36x + 9")}
      },
      stages: [
        stage([0], 1, "Take the first quotient term", "ஈவின் முதல் உறுப்பைக் காண்க"),
        stage([1], 1, "Double the partial quotient and subtract", "பகுதி ஈவை இருமடங்காக்கிக் கழிக்க"),
        stage([2], 1, "Find the final term and check zero remainder", "கடைசி உறுப்பைக் கொண்டு பூச்சிய மீதியைச் சரிபார்க்க")
      ]
    },
    "c10-3-ex3-8-q1-ii": {
      understand: bilingual("The source lists the x² term first. Sort the terms before dividing so the leading square is 4x⁴.", "பாடநூலில் x² உறுப்பு முதலில் உள்ளது. முதல் வர்க்கம் 4x⁴ ஆக வருமாறு உறுப்புகளை வரிசைப்படுத்திப் பின்னர் வகுக்க."),
      plan: bilingual("Begin with 2x². After finding −7x, subtract its contribution to x² and divide the remaining −12x² by 4x² for the constant term.", "2x² உடன் தொடங்குக. −7x கிடைத்தபின் x² க்கு அது தரும் பங்கைக் கழிக்க. மாறிலியைக் காண எஞ்சிய −12x² ஐ 4x² ஆல் வகுக்க."),
      verify: bilingual("Expanding (2x² − 7x − 3)² gives 49 − 12 = 37 as the x² coefficient and +42 as the x coefficient. The constant and leading coefficient are 9 and 4.", "(2x² − 7x − 3)² ஐ விரித்தால் x² கெழு 49 − 12 = 37, x கெழு +42. மாறிலி 9, முதல் கெழு 4."),
      historicalMarks: 5,
      working: {
        0: {mathTa: display("\\begin{aligned}37x^2-28x^3+4x^4+42x+9&=4x^4-28x^3+37x^2+42x+9\\\\\\text{முதல் உறுப்பு}&=\\sqrt{4x^4}=2x^2\\end{aligned}", "இறங்கு வரிசை: 4x⁴ − 28x³ + 37x² + 42x + 9; முதல் உறுப்பு = 2x²; மீதி = −28x³ + 37x²")}
      },
      stages: [
        stage([0], 1, "Arrange the terms and find the first quotient term", "உறுப்புகளை வரிசைப்படுத்தி ஈவின் முதல் உறுப்பைக் காண்க"),
        stage([1], 2, "Double the partial quotient and subtract", "பகுதி ஈவை இருமடங்காக்கிக் கழிக்க"),
        stage([2], 2, "Find the final term and check zero remainder", "கடைசி உறுப்பைக் கொண்டு பூச்சிய மீதியைச் சரிபார்க்க")
      ]
    },
    "c10-3-ex3-8-q1-iii": {
      understand: bilingual("Only even powers are present, so the x³ and x positions in the division contain zeros.", "இரட்டைப்படை அடுக்குகள் மட்டுமே உள்ளன. எனவே வகுத்தலில் x³, x ஆகிய இடங்களில் பூச்சியக் கெழுக்களை வைக்கவும்."),
      plan: bilingual("Start with 4x². The missing x³ term calls for no linear quotient term, and dividing 8x² by the doubled leading term gives the constant.", "4x² உடன் தொடங்குக. x³ உறுப்பு இல்லாததால் ஈவில் நேரியல் உறுப்பு இல்லை. 8x² ஐ முதல் உறுப்பின் இருமடங்கால் வகுத்து மாறிலியைக் காண்க."),
      verify: bilingual("The square of 4x² + 1 is 16x⁴ + 8x² + 1. The expression inside the absolute value is already positive for all real x.", "4x² + 1 இன் வர்க்கம் 16x⁴ + 8x² + 1. தனிமதிப்புக்குள் உள்ள கோவை எந்த மெய்யெண் x-க்கும் நேர்மம்."),
      stages: [
        stage([0], 1, "Set up the missing powers and first quotient term", "விடுபட்ட அடுக்குகளையும் ஈவின் முதல் உறுப்பையும் அமைக்க"),
        stage([1], 1, "Find the final term and check zero remainder", "கடைசி உறுப்பைக் கொண்டு பூச்சிய மீதியைச் சரிபார்க்க")
      ]
    },
    "c10-3-ex3-8-q1-iv": {
      understand: bilingual("The leading term gives 11x². The x³ and x² coefficients will determine the two remaining quotient terms.", "முதல் உறுப்பிலிருந்து 11x² கிடைக்கிறது. x³, x² கெழுக்கள் ஈவின் எஞ்சிய இரு உறுப்புகளைத் தீர்மானிக்கின்றன."),
      plan: bilingual("After finding −9x, subtract its product with the augmented divisor. The x² coefficient of the new remainder is −183 − 81 = −264.", "−9x கிடைத்தபின் அதை மாற்றிய வகுத்தியால் பெருக்கிக் கழிக்க. புதிய மீதியில் x² இன் கெழு −183 − 81 = −264."),
      verify: bilingual("In the reconstructed square, the x² coefficient is 81 − 264 = −183. The x coefficient is 2(−9)(−12) = 216, and the constant is 144.", "மீண்டும் உருவாக்கிய வர்க்கத்தில் x² கெழு 81 − 264 = −183. x கெழு 2(−9)(−12) = 216. மாறிலி 144."),
      working: {
        1: {mathTa: display("\\begin{aligned}\\dfrac{-198x^3}{22x^2}&=-9x\\\\(22x^2-9x)(-9x)&=-198x^3+81x^2\\\\(-198x^3-183x^2)-(-198x^3+81x^2)&=-264x^2\\\\\\text{அடுத்த வகுபடு கோவை}&=-264x^2+216x+144\\end{aligned}", "−198x³ ÷ 22x² = −9x; (−198x³ − 183x²) − (−198x³ + 81x²) = −264x²; அடுத்த உறுப்புகளை இறக்குக → −264x² + 216x + 144")}
      },
      stages: [
        stage([0], 1, "Take the first quotient term", "ஈவின் முதல் உறுப்பைக் காண்க"),
        stage([1], 1, "Double the partial quotient and subtract", "பகுதி ஈவை இருமடங்காக்கிக் கழிக்க"),
        stage([2], 1, "Find the final term and check zero remainder", "கடைசி உறுப்பைக் கொண்டு பூச்சிய மீதியைச் சரிபார்க்க")
      ]
    },
    "c10-3-ex3-8-q2-i": {
      understand: bilingual("The known leading three coefficients determine the square’s quadratic, linear and constant terms before a and b are used.", "a, b ஐப் பயன்படுத்தும்முன் தெரிந்த முதல் மூன்று கெழுக்கள் வர்க்கமூலத்தின் இரண்டாம் படி, நேரியல், மாறிலி உறுப்புகளைத் தருகின்றன."),
      plan: bilingual("Find the next terms after 2x² by successive division. Require the final linear and constant remainder to be identically zero.", "2x² க்குப் பின் வரும் உறுப்புகளைத் தொடர் வகுத்தலால் காண்க. எஞ்சிய நேரியல் உறுப்பும் மாறிலியும் பூச்சியமாக வேண்டும்."),
      verify: bilingual("Expanding (2x² − 3x + 7)² gives coefficient −42 on x and constant 49. Its x² coefficient is 9 + 28 = 37.", "(2x² − 3x + 7)² ஐ விரித்தால் x கெழு −42, மாறிலி 49. x² கெழு 9 + 28 = 37."),
      working: {
        0: {en: "Order the polynomial by descending powers of x. Take 2x² as the first quotient term and subtract its square, 4x⁴. Bring down −12x³ + 37x²."}
      },
      stages: [
        stage([0], 1, "Take the first quotient term", "ஈவின் முதல் உறுப்பைக் காண்க"),
        stage([1], 1, "Double the partial quotient and subtract", "பகுதி ஈவை இருமடங்காக்கிக் கழிக்க"),
        stage([2], 1, "Find the final quotient term", "ஈவின் கடைசி உறுப்பைக் காண்க"),
        stage([3], 1, "Match the remaining coefficients", "மீதமுள்ள கெழுக்களைப் பொருத்துக")
      ]
    },
    "c10-3-ex3-8-q2-ii": {
      understand: bilingual("The high-degree coefficients are unknown. Start in ascending powers, from the known constant 100 and the known linear and quadratic terms.", "உயர் படிக் கெழுக்கள் தெரியவில்லை. தெரிந்த மாறிலி 100, நேரியல், இரண்டாம் படி உறுப்புகளிலிருந்து ஏறு வரிசையில் தொடங்குக."),
      plan: bilingual("Use 10 as the first term and divide by twice that constant to find the next term. Continue to the x² term and match the remaining high-degree coefficients.", "முதல் உறுப்பாக 10 ஐ எடுத்து அதன் இருமடங்கால் வகுத்து அடுத்த உறுப்பைக் காண்க. x² உறுப்புவரை தொடர்ந்தபின் எஞ்சிய உயர் படிக் கெழுக்களைப் பொருத்துக."),
      verify: bilingual("The square of 10 + 11x + 12x² has x² coefficient 121 + 240 = 361, cubic coefficient 264 and quartic coefficient 144.", "10 + 11x + 12x² இன் வர்க்கத்தில் x² கெழு 121 + 240 = 361, x³ கெழு 264, x⁴ கெழு 144."),
      working: {
        0: {mathTa: display("\\begin{aligned}&100+220x+361x^2+bx^3+ax^4\\\\\\text{முதல் உறுப்பு}&=\\sqrt{100}=10,\\quad 10^2=100\\end{aligned}", "ஏறு வரிசை: 100 + 220x + 361x² + bx³ + ax⁴; முதல் உறுப்பு = 10; மீதி = 220x + 361x²")}
      },
      stages: [
        stage([0], 1, "Start with the known constant", "தெரிந்த மாறிலியிலிருந்து தொடங்குக"),
        stage([1], 1, "Double the partial quotient and subtract", "பகுதி ஈவை இருமடங்காக்கிக் கழிக்க"),
        stage([2], 1, "Find the final quotient term", "ஈவின் கடைசி உறுப்பைக் காண்க"),
        stage([3], 1, "Match the remaining coefficients", "மீதமுள்ள கெழுக்களைப் பொருத்துக")
      ]
    },
    "c10-3-ex3-8-q3-i": {
      understand: bilingual("The unknown linear coefficient is −m, and the constant is n. The leading terms determine the expression whose square is required.", "தெரியாத நேரியல் கெழு −m, மாறிலி n. முதல் உறுப்புகள் எந்தக் கோவையை வர்க்கப்படுத்த வேண்டும் என்பதைத் தருகின்றன."),
      plan: bilingual("Start with 6x² and find the next quotient terms. Set the final linear and constant remainder to zero, keeping the sign of −m.", "6x² உடன் தொடங்கி ஈவின் அடுத்த உறுப்புகளைக் காண்க. −m இன் குறியைக் கவனித்து எஞ்சிய நேரியல் உறுப்பையும் மாறிலியையும் பூச்சியத்திற்குச் சமப்படுத்துக."),
      verify: bilingual("Squaring 6x² − 5x + 3 gives an x coefficient of −30 and constant 9. Matching the given −mx means m is 30.", "6x² − 5x + 3 ஐ வர்க்கப்படுத்தினால் x கெழு −30, மாறிலி 9. கொடுக்கப்பட்ட −mx உடன் பொருத்தும்போது m = 30."),
      stages: [
        stage([0], 1, "Take the first quotient term", "ஈவின் முதல் உறுப்பைக் காண்க"),
        stage([1], 1, "Double the partial quotient and subtract", "பகுதி ஈவை இருமடங்காக்கிக் கழிக்க"),
        stage([2], 1, "Find the final quotient term", "ஈவின் கடைசி உறுப்பைக் காண்க"),
        stage([3], 1, "Match the remaining coefficients", "மீதமுள்ள கெழுக்களைப் பொருத்துக")
      ]
    },
    "c10-3-ex3-8-q3-ii": {
      understand: bilingual("The leading terms fix x² − 4x as the first part of the quotient. The final constant has square 16 and can have either sign.", "முதல் உறுப்புகள் ஈவின் தொடக்கப் பகுதியை x² − 4x எனத் தீர்மானிக்கின்றன. கடைசி மாறிலியின் வர்க்கம் 16 என்பதால் அதற்கு இரு குறிகளும் சாத்தியம்."),
      plan: bilingual("Let the last term be c. Use c² = 16 and compare m and n with the two coefficient pairs from c = 4 and c = −4.", "கடைசி உறுப்பை c என்க. c² = 16 ஐப் பயன்படுத்தி c = 4, c = −4 ஆகியவற்றிலிருந்து கிடைக்கும் இரு கெழுச் சோடிகளுடன் m, n ஐப் பொருத்துக."),
      verify: bilingual("The textbook’s pair (24, −32) comes from (x² − 4x + 4)². Expanding (x² − 4x − 4)² confirms the additional pair (8, 32).", "பாடநூலின் சோடி (24, −32), (x² − 4x + 4)² இலிருந்து கிடைக்கிறது. (x² − 4x − 4)² ஐ விரித்தால் கூடுதல் சோடி (8, 32) உறுதியாகிறது."),
      working: {
        2: {en: "Let c be the final quotient term. Its square is 16, so c can be 4 or −4. Multiply c by the doubled partial quotient plus c to find the term to subtract.", ta: "ஈவின் கடைசி உறுப்பை c என்க. அதன் வர்க்கம் 16 என்பதால் c = 4 அல்லது −4. பகுதி ஈவின் இருமடங்குடன் c ஐக் கூட்டி c ஆல் பெருக்கினால் கழிக்க வேண்டிய உறுப்பு கிடைக்கும்.", math: display("\\begin{aligned}c^2&=16\\implies c\\in\\{4,-4\\}\\\\c(2x^2-8x+c)&=2cx^2-8cx+16\\end{aligned}", "c² = 16 gives c = 4 or −4. c(2x² − 8x + c) = 2cx² − 8cx + 16."), mathTa: display("\\begin{aligned}c^2&=16\\implies c\\in\\{4,-4\\}\\\\c(2x^2-8x+c)&=2cx^2-8cx+16\\end{aligned}", "c² = 16 எனில் c = 4 அல்லது −4. c(2x² − 8x + c) = 2cx² − 8cx + 16.")},
        3: {en: "For zero remainder, compare the x² and x coefficients for each choice of c. Both pairs give perfect squares.", ta: "மீதி பூச்சியமாக இருக்க c இன் ஒவ்வொரு மதிப்புக்கும் x², x கெழுக்களை ஒப்பிடுக. இரு சோடிகளும் முழு வர்க்கங்களைத் தருகின்றன.", math: display("\\begin{aligned}m-16&=2c,\\quad n=-8c\\\\c=4&\\implies(m,n)=(24,-32)\\\\c=-4&\\implies(m,n)=(8,32)\\end{aligned}", "m − 16 = 2c, n = −8c. c = 4 gives (m, n) = (24, −32). c = −4 gives (m, n) = (8, 32)."), mathTa: display("\\begin{aligned}m-16&=2c,\\quad n=-8c\\\\c=4&\\implies(m,n)=(24,-32)\\\\c=-4&\\implies(m,n)=(8,32)\\end{aligned}", "m − 16 = 2c, n = −8c. c = 4 எனில் (m, n) = (24, −32). c = −4 எனில் (m, n) = (8, 32).")}
      },
      stages: [
        stage([0], 1, "Take the first quotient term", "ஈவின் முதல் உறுப்பைக் காண்க"),
        stage([1], 1, "Double the partial quotient and subtract", "பகுதி ஈவை இருமடங்காக்கிக் கழிக்க"),
        stage([2], 1, "Determine both possible constants", "சாத்தியமான இரு மாறிலிகளையும் காண்க"),
        stage([3], 1, "Match the remaining coefficients", "மீதமுள்ள கெழுக்களைப் பொருத்துக")
      ]
    },
    "c10-3-ex3-9-q1-i": {
      understand: bilingual("The required roots have sum −9 and product 20.", "தேவையான மூலங்களின் கூடுதல் −9, பெருக்கற்பலன் 20."),
      plan: bilingual("Use x² − Sx + P = 0, where S is the root sum and P is the root product. Subtracting the sum −9 makes the linear term positive.", "மூலங்களின் கூடுதல் S, பெருக்கற்பலன் P எனக் கொண்டு x² − Sx + P = 0 ஐப் பயன்படுத்துக. கூடுதல் −9 ஐக் கழிப்பதால் நேரியல் உறுப்பு நேர்மமாகிறது."),
      verify: bilingual("The equation factors as (x + 4)(x + 5) = 0. Its roots −4 and −5 have sum −9 and product 20.", "சமன்பாடு (x + 4)(x + 5) = 0 எனக் காரணிப்படும். அதன் மூலங்கள் −4, −5. கூடுதல் −9, பெருக்கற்பலன் 20."),
      historicalMarks: 2,
      working: {
        0: {math: display("x^2-(\\alpha+\\beta)x+\\alpha\\beta=0", "x² − (α + β)x + αβ = 0"), mathTa: display("x^2-(\\alpha+\\beta)x+\\alpha\\beta=0", "x² − (α + β)x + αβ = 0")}
      },
      stages: [
        stage([0], 1, "Substitute the root sum and product", "மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் பிரதியிடுக"),
        stage([1], 1, "Resolve the double negative", "இரட்டை எதிர்க்குறியைச் சுருக்குக")
      ]
    },
    "c10-3-ex3-9-q1-ii": {
      understand: bilingual("The required sum 5/3 is fractional, and the required product is 4.", "தேவையான கூடுதல் 5/3 ஒரு பின்னம். பெருக்கற்பலன் 4."),
      plan: bilingual("Use x² − Sx + P = 0, where S is the root sum and P is the root product. Multiply the whole equation by 3 for integer coefficients.", "மூலங்களின் கூடுதல் S, பெருக்கற்பலன் P எனக் கொண்டு x² − Sx + P = 0 ஐப் பயன்படுத்துக. முழு எண் கெழுக்களைப் பெற சமன்பாடு முழுவதையும் 3 ஆல் பெருக்குக."),
      verify: bilingual("The resulting coefficients 3, −5 and 12 give sum −(−5)/3 = 5/3 and product 12/3 = 4.", "கிடைத்த கெழுக்கள் 3, −5, 12. கூடுதல் −(−5)/3 = 5/3, பெருக்கற்பலன் 12/3 = 4."),
      stages: [
        stage([0], 1, "Substitute the root sum and product", "மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் பிரதியிடுக"),
        stage([1], 1, "Clear the fractional coefficient", "பின்னக் கெழுவை நீக்குக")
      ]
    },
    "c10-3-ex3-9-q1-iii": {
      understand: bilingual("The root sum is −3/2 and the root product is −1. Each sign affects a different coefficient.", "மூலங்களின் கூடுதல் −3/2, பெருக்கற்பலன் −1. இரு குறிகளும் வெவ்வேறு கெழுக்களைப் பாதிக்கின்றன."),
      plan: bilingual("Use x² − Sx + P = 0, where S is the root sum and P is the root product. The linear coefficient becomes positive, the constant remains negative, and multiplying by 2 clears the denominator.", "மூலங்களின் கூடுதல் S, பெருக்கற்பலன் P எனக் கொண்டு x² − Sx + P = 0 ஐப் பயன்படுத்துக. நேரியல் கெழு நேர்மமாகிறது. மாறிலி எதிர்மமாகவே உள்ளது. 2 ஆல் பெருக்கினால் பின்னத்தின் பகுதி நீங்கும்."),
      verify: bilingual("Factoring 2x² + 3x − 2 yields (2x − 1)(x + 2), so the roots 1/2 and −2 have sum −3/2 and product −1.", "2x² + 3x − 2 ஐக் காரணிப்படுத்தினால் (2x − 1)(x + 2) கிடைக்கும். மூலங்கள் 1/2, −2. கூடுதல் −3/2, பெருக்கற்பலன் −1."),
      stages: [
        stage([0], 1, "Substitute the root sum and product", "மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் பிரதியிடுக"),
        stage([1], 1, "Clear the fractional coefficient", "பின்னக் கெழுவை நீக்குக")
      ]
    },
    "c10-3-ex3-9-q1-iv": {
      understand: bilingual("The sum is the negative of a square, −(2 − a)². The product is the square (a + 5)².", "கூடுதல் −(2 − a)² என்ற எதிர்க்குறி கொண்ட வர்க்கம். பெருக்கற்பலன் (a + 5)² என்ற வர்க்கம்."),
      plan: bilingual("Use x² − Sx + P = 0, where S is the root sum and P is the root product. Subtract the entire sum, including its negative sign, and add the product as the constant term.", "மூலங்களின் கூடுதல் S, பெருக்கற்பலன் P எனக் கொண்டு x² − Sx + P = 0 ஐப் பயன்படுத்துக. எதிர்க்குறியுடன் கூடிய கூடுதல் முழுவதையும் கழிக்க. பெருக்கற்பலனை மாறிலியாகக் கூட்டுக."),
      verify: bilingual("The leading coefficient stays 1 for every a. The negative of the linear coefficient is the required sum, and the constant is the required product.", "எந்த a மதிப்புக்கும் முதல் கெழு 1. நேரியல் கெழுவின் எதிர்மதிப்பு தேவைப்படும் கூடுதல். மாறிலி தேவைப்படும் பெருக்கற்பலன்."),
      stages: [
        stage([0], 1, "Substitute the root sum and product", "மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் பிரதியிடுக"),
        stage([1], 1, "Simplify the sign of the linear term", "நேரியல் உறுப்பின் குறியைச் சுருக்குக")
      ]
    },
    "c10-3-ex3-9-q2-i": {
      understand: bilingual("The coefficient of x² is 1 and the constant term is negative.", "x² இன் கெழு 1. மாறிலி எதிர்மம்."),
      plan: bilingual("Read the signs of 3 and −28 directly from the equation. For leading, linear and constant coefficients A, B and C, the root sum is −B/A and the product is C/A.", "சமன்பாட்டிலுள்ள 3, −28 ஆகியவற்றின் குறிகளைக் கவனிக்க. முதல், நேரியல், மாறிலிக் கெழுக்கள் A, B, C எனில் மூலங்களின் கூடுதல் −B/A, பெருக்கற்பலன் C/A."),
      verify: bilingual("Factoring gives (x + 7)(x − 4). The individual roots −7 and 4 have sum −3 and product −28.", "காரணிப்படுத்தினால் (x + 7)(x − 4) கிடைக்கும். மூலங்கள் −7, 4. கூடுதல் −3, பெருக்கற்பலன் −28."),
      stages: [
        stage([0], 1, "Identify the three coefficients", "மூன்று கெழுக்களையும் காண்க"),
        stage([1], 1, "Calculate the root sum and product", "மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் காண்க")
      ]
    },
    "c10-3-ex3-9-q2-ii": {
      understand: bilingual("There is no written constant in x² + 3x = 0. Its constant coefficient is 0.", "x² + 3x = 0 இல் மாறிலி எழுதப்படவில்லை. அதன் மதிப்பு 0."),
      plan: bilingual("Write x² + 3x + 0 = 0 before reading the coefficients. For leading, linear and constant coefficients A, B and C, the root sum is −B/A and the product is C/A.", "கெழுக்களைப் படிக்கும்முன் x² + 3x + 0 = 0 என எழுதுக. முதல், நேரியல், மாறிலிக் கெழுக்கள் A, B, C எனில் மூலங்களின் கூடுதல் −B/A, பெருக்கற்பலன் C/A."),
      verify: bilingual("The factorization x(x + 3) gives roots 0 and −3. Their sum is −3 and one zero factor makes the product 0.", "x(x + 3) என்ற காரணிப்படுத்தல் 0, −3 ஆகிய மூலங்களைத் தருகிறது. கூடுதல் −3. ஒரு மூலம் 0 என்பதால் பெருக்கற்பலன் 0."),
      stages: [
        stage([0], 1, "Identify the three coefficients", "மூன்று கெழுக்களையும் காண்க"),
        stage([1], 1, "Calculate the root sum and product", "மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் காண்க")
      ]
    },
    "c10-3-ex3-9-q2-iii": {
      understand: bilingual("Here a is the unknown in the equation and a cannot be zero. First turn the rational equation into a quadratic.", "இங்கு a சமன்பாட்டின் மாறி, அது பூச்சியமாகக் கூடாது. முதலில் விகிதமுறு சமன்பாட்டை இருபடிச் சமன்பாடாக மாற்றுக."),
      plan: bilingual("Multiply by a², move 10 to the left, and label the coefficients A, B and C to distinguish them from the variable a. For leading, linear and constant coefficients A, B and C, the root sum is −B/A and the product is C/A.", "a² ஆல் பெருக்கி 10 ஐ இடப்பக்கத்திற்கு மாற்றுக. a என்ற மாறியிலிருந்து வேறுபடுத்தக் கெழுக்களை A, B, C எனக் குறிக்க. முதல், நேரியல், மாறிலிக் கெழுக்கள் A, B, C எனில் மூலங்களின் கூடுதல் −B/A, பெருக்கற்பலன் C/A."),
      verify: bilingual("The cleared equation factors as (3a − 5)(a + 2) = 0. Both roots, 5/3 and −2, satisfy a ≠ 0. Their sum is −1/3 and their product is −10/3.", "பகுதிகளை நீக்கிய சமன்பாடு (3a − 5)(a + 2) = 0 எனக் காரணிப்படும். 5/3, −2 ஆகிய இரு மூலங்களும் பூச்சியமல்ல. கூடுதல் −1/3, பெருக்கற்பலன் −10/3."),
      stages: [
        stage([0], 1, "Clear denominators on the original domain", "அசல் வரையறைப் பகுதியில் பகுதிகளை நீக்குக"),
        stage([1], 1, "Identify the three coefficients", "மூன்று கெழுக்களையும் காண்க"),
        stage([2], 1, "Calculate the root sum and product", "மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் காண்க")
      ]
    },
    "c10-3-ex3-9-q2-iv": {
      understand: bilingual("The unknown is y and the coefficient of −y is −1. The leading coefficient is 3.", "மாறி y. −y இன் கெழு −1. முதல் கெழு 3."),
      plan: bilingual("Keep the negative linear coefficient when applying the negative sign in the sum formula. For leading, linear and constant coefficients A, B and C, the root sum is −B/A and the product is C/A.", "கூடுதல் வாய்பாட்டிலுள்ள எதிர்க்குறியைப் பயன்படுத்தும்போது நேரியல் கெழுவின் எதிர்க்குறியையும் சேர்த்துக்கொள்ளவும். முதல், நேரியல், மாறிலிக் கெழுக்கள் A, B, C எனில் மூலங்களின் கூடுதல் −B/A, பெருக்கற்பலன் C/A."),
      verify: bilingual("The factors are (3y − 4)(y + 1). Their roots 4/3 and −1 give sum 1/3 and product −4/3.", "காரணிகள் (3y − 4)(y + 1). அவற்றின் மூலங்கள் 4/3, −1. கூடுதல் 1/3, பெருக்கற்பலன் −4/3."),
      stages: [
        stage([0], 1, "Identify the three coefficients", "மூன்று கெழுக்களையும் காண்க"),
        stage([1], 1, "Calculate the root sum and product", "மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் காண்க")
      ]
    },
    "c10-3-ex3-10-q1-i": {
      understand: bilingual("The quadratic already equals zero. Factoring will provide two linear equations.", "இருபடிக் கோவை ஏற்கெனவே பூச்சியத்திற்குச் சமம். காரணிப்படுத்தினால் இரு நேரியல் சமன்பாடுகள் கிடைக்கும்."),
      plan: bilingual("Split −7x into −8x + x. The two new coefficients add to −7 and multiply to 4 × (−2). Group terms around x − 2.", "−7x ஐ −8x + x எனப் பிரிக்க. புதிய கெழுக்களின் கூடுதல் −7, பெருக்கற்பலன் 4 × (−2). x − 2 என்ற பொதுக்காரணியைக் கொண்டு தொகுக்க."),
      verify: bilingual("At x = 2 the terms give 16 − 14 − 2 = 0. At x = −1/4 they give 1/4 + 7/4 − 2 = 0.", "x = 2 இல் 16 − 14 − 2 = 0. x = −1/4 இல் 1/4 + 7/4 − 2 = 0."),
      stages: [
        stage([0], 1, "Choose the two middle-term coefficients", "நடு உறுப்புக்கான இரு கெழுக்களைத் தேர்ந்தெடுக்க"),
        stage([1], 1, "Split and factor the middle term", "நடு உறுப்பைப் பிரித்துக் காரணிப்படுத்துக"),
        stage([2], 1, "Set each factor to zero", "ஒவ்வொரு காரணியையும் பூச்சியத்திற்குச் சமப்படுத்துக")
      ]
    },
    "c10-3-ex3-10-q1-ii": {
      understand: bilingual("Both sides contain a p² term. Put all terms on one side before factoring.", "இரு பக்கங்களிலும் p² உறுப்பு உள்ளது. காரணிப்படுத்தும்முன் எல்லா உறுப்புகளையும் ஒரே பக்கத்தில் கொண்டு வருக."),
      plan: bilingual("Expand and collect to get 2p² − 5p − 18 = 0. Split the linear coefficient using 4 and −9, whose product is −36.", "விரித்துத் தொகுத்தால் 2p² − 5p − 18 = 0. பெருக்கற்பலன் −36 தரும் 4, −9 ஆகியவற்றால் நேரியல் கெழுவைப் பிரிக்க."),
      verify: bilingual("In the original equation, both sides are −6 at p = −2 and 171/4 at p = 9/2.", "அசல் சமன்பாட்டில் p = −2 இல் இரு பக்கங்களும் −6. p = 9/2 இல் இரு பக்கங்களும் 171/4."),
      stages: [
        stage([0], 1, "Expand both sides and collect terms", "இரு பக்கங்களையும் விரித்து உறுப்புகளைத் தொகுக்க"),
        stage([1], 1, "Split and factor the middle term", "நடு உறுப்பைப் பிரித்துக் காரணிப்படுத்துக"),
        stage([2], 1, "Set each factor to zero", "ஒவ்வொரு காரணியையும் பூச்சியத்திற்குச் சமப்படுத்துக")
      ]
    },
    "c10-3-ex3-10-q1-iii": {
      understand: bilingual("The radical covers a(a − 7), so this product must be nonnegative. The right-hand side 3√2 is positive.", "வர்க்கமூலக் குறிக்குள் a(a − 7) முழுவதும் உள்ளது. ஆகவே அப்பெருக்கற்பலன் குறையற்றதாக இருக்க வேண்டும். வலப்பக்கம் 3√2 நேர்மம்."),
      plan: bilingual("Square both sides, factor the resulting quadratic and substitute both candidates into the original radical equation.", "இரு பக்கங்களையும் வர்க்கப்படுத்தி கிடைக்கும் இருபடிக் கோவையைக் காரணிப்படுத்துக. இரு மூலங்களையும் அசல் வர்க்கமூலச் சமன்பாட்டில் பிரதியிடுக."),
      verify: bilingual("Each candidate makes a(a − 7) equal 18, so its principal square root is 3√2 in both cases.", "இரு மூலங்களும் a(a − 7) க்கு 18 என்ற மதிப்பைக் கொடுக்கின்றன. இரண்டுக்கும் முதன்மை வர்க்கமூலம் 3√2."),
      working: {
        2: {mathTa: display("\\begin{aligned}a=-2&\\implies\\sqrt{(-2)(-9)}=3\\sqrt2\\\\a=9&\\implies\\sqrt{9\\cdot2}=3\\sqrt2\\end{aligned}", "சரிபார்ப்பு: a = −2 எனில் √[(−2)(−9)] = 3√2. a = 9 எனில் √(9 × 2) = 3√2.")}
      },
      stages: [
        stage([0], 1, "Square to get an ordinary quadratic", "வர்க்கப்படுத்தி இருபடிச் சமன்பாட்டைப் பெறுக"),
        stage([1], 1, "Factor and find the two candidates", "காரணிப்படுத்தி இரு மூலங்களைக் காண்க"),
        stage([2], 1, "Check both in the original radical equation", "அசல் வர்க்கமூலச் சமன்பாட்டில் இரண்டையும் சரிபார்க்க")
      ]
    },
    "c10-3-ex3-10-q1-iv": {
      understand: bilingual("The leading coefficient is √2 and the constant is 5√2. Their product is the integer 10.", "முதல் கெழு √2, மாறிலி 5√2. அவற்றின் பெருக்கற்பலன் முழு எண் 10."),
      plan: bilingual("Split 7x into 2x + 5x. Rewrite 2x as (√2 x)√2 so grouping produces x + √2 as a shared factor.", "7x ஐ 2x + 5x எனப் பிரிக்க. 2x ஐ (√2 x)√2 என எழுதினால் தொகுத்தலில் x + √2 பொதுக்காரணியாகும்."),
      verify: bilingual("The proposed roots have product 5 and sum −7/√2. These agree with 5√2/√2 and −7/√2 from the equation.", "கிடைத்த மூலங்களின் பெருக்கற்பலன் 5, கூடுதல் −7/√2. இவை சமன்பாட்டிலிருந்து கிடைக்கும் 5√2/√2, −7/√2 உடன் பொருந்துகின்றன."),
      stages: [
        stage([0], 1, "Find the coefficient split using 10 and 7", "10, 7 ஆகியவற்றைப் பயன்படுத்திக் கெழுக்களைப் பிரிக்க"),
        stage([1], 1, "Split and factor the middle term", "நடு உறுப்பைப் பிரித்துக் காரணிப்படுத்துக"),
        stage([2], 1, "Set each factor to zero", "ஒவ்வொரு காரணியையும் பூச்சியத்திற்குச் சமப்படுத்துக")
      ]
    },
    "c10-3-ex3-10-q1-v": {
      understand: bilingual("The fraction 1/8 can be cleared before factorization. The resulting quadratic has a repeated linear factor.", "காரணிப்படுத்தும்முன் 1/8 என்ற பின்னத்தை நீக்கலாம். கிடைக்கும் இருபடிக் கோவையில் ஒரே நேரியல் காரணி இருமுறை வரும்."),
      plan: bilingual("Multiply by 8 and split −8x into −4x − 4x. Factoring gives the same factor from both groups.", "8 ஆல் பெருக்கி −8x ஐ −4x − 4x எனப் பிரிக்க. காரணிப்படுத்தினால் இரு தொகுப்புகளிலும் ஒரே காரணி கிடைக்கும்."),
      verify: bilingual("At x = 1/4 the original expression gives 1/8 − 1/4 + 1/8 = 0. The squared factor shows this is a repeated root.", "x = 1/4 இல் அசல் கோவை 1/8 − 1/4 + 1/8 = 0 தருகிறது. வர்க்கக் காரணி இது இரட்டை மூலம் என்பதைக் காட்டுகிறது."),
      stages: [
        stage([0], 1, "Multiply by 8 to clear the fraction", "8 ஆல் பெருக்கிப் பின்னத்தை நீக்குக"),
        stage([1], 1, "Factor as a repeated linear factor", "ஒரே நேரியல் காரணியின் வர்க்கமாக எழுதுக"),
        stage([2], 1, "Find the repeated root", "இரட்டை மூலத்தைக் காண்க")
      ]
    },
    "c10-3-ex3-10-q2": {
      understand: bilingual("The formula counts matches between distinct pairs of teams. The unknown n must be a positive integer.", "வாய்பாடு வெவ்வேறு அணிச் சோடிகளுக்கு இடையிலான போட்டிகளை எண்ணுகிறது. n ஒரு மிகை முழு எண்ணாக இருக்க வேண்டும்."),
      plan: bilingual("Set G(n) equal to 15 and rearrange. Factor the resulting quadratic and keep the root that can count teams.", "G(n) ஐ 15 க்குச் சமப்படுத்தி மாற்றி எழுதுக. கிடைக்கும் இருபடிக் கோவையைக் காரணிப்படுத்தி, அணிகளின் எண்ணிக்கையாக இருக்கக்கூடிய மூலத்தை எடுக்க."),
      verify: bilingual("Six teams each face five others. Counting each match once gives 6 × 5 ÷ 2 = 15.", "ஆறு அணிகளில் ஒவ்வொன்றும் மற்ற ஐந்து அணிகளுடன் விளையாடும். ஒவ்வொரு போட்டியையும் ஒருமுறை எண்ணினால் 6 × 5 ÷ 2 = 15."),
      stages: [
        stage([0], 1, "Write the quadratic for 15 games", "15 போட்டிகளுக்கான இருபடிச் சமன்பாட்டை எழுதுக"),
        stage([1], 1, "Factor and find the candidate values", "காரணிப்படுத்திச் சாத்திய மதிப்புகளைக் காண்க"),
        stage([2], 1, "Select the valid team count", "பொருத்தமான அணி எண்ணிக்கையைத் தேர்ந்தெடுக்க")
      ]
    },
    "c10-3-ex3-11-q1-i": {
      understand: bilingual("The required method is completing the square. Start by giving the quadratic a leading coefficient of 1.", "வர்க்கப் பூர்த்தி முறையைப் பயன்படுத்த வேண்டும். முதலில் இருபடிச் சமன்பாட்டின் முதல் கெழுவை 1 ஆக மாற்றுக."),
      plan: bilingual("Divide all terms by 9. Move 4/9 to the right and add the square of half of −4/3 to both sides.", "எல்லா உறுப்புகளையும் 9 ஆல் வகுக்க. 4/9 ஐ வலப்பக்கத்திற்கு மாற்றி −4/3 இன் பாதியின் வர்க்கத்தை இரு பக்கங்களிலும் கூட்டுக."),
      verify: bilingual("At x = 2/3 the original terms give 4 − 8 + 4 = 0. The completed square has right-hand side 0, so the two roots coincide.", "x = 2/3 இல் அசல் உறுப்புகள் 4 − 8 + 4 = 0 தருகின்றன. பூர்த்தி செய்த வர்க்கத்தின் வலப்பக்கம் 0 என்பதால் இரு மூலங்களும் ஒன்றே."),
      stages: [
        stage([0], 1, "Put the equation in monic form", "முதல் கெழு 1 ஆகச் சமன்பாட்டை மாற்றுக"),
        stage([1], 1, "Complete the square", "வர்க்கத்தைப் பூர்த்தி செய்க"),
        stage([2], 1, "Read the repeated root", "இரட்டை மூலத்தைக் காண்க")
      ]
    },
    "c10-3-ex3-11-q1-ii": {
      understand: bilingual("The rational equation requires x ≠ 1. Clear the denominator before completing the square.", "விகிதமுறு சமன்பாட்டுக்கு x ≠ 1. வர்க்கப் பூர்த்திக்கு முன் பகுதியை நீக்குக."),
      plan: bilingual("Multiply by x − 1, simplify and divide by 3. Half the resulting linear coefficient is −1, so add 1 to both sides.", "x − 1 ஆல் பெருக்கிச் சுருக்கி 3 ஆல் வகுக்க. கிடைத்த நேரியல் கெழுவின் பாதி −1. எனவே இரு பக்கங்களிலும் 1 ஐக் கூட்டுக."),
      verify: bilingual("At x = −1 both sides of the original equation equal −1. At x = 3 both equal 11. Neither value makes the denominator zero.", "x = −1 இல் அசல் சமன்பாட்டின் இரு பக்கங்களும் −1. x = 3 இல் இரண்டும் 11. இவ்விரு மதிப்புகளும் பகுதியைப் பூச்சியமாக்குவதில்லை."),
      stages: [
        stage([0], 1, "Clear the denominator and rearrange", "பகுதியை நீக்கிச் சமன்பாட்டை மாற்றி எழுதுக"),
        stage([1], 1, "Complete the square", "வர்க்கத்தைப் பூர்த்தி செய்க"),
        stage([2], 1, "Solve both square-root cases", "வர்க்கமூலத்தின் இரு நிலைகளையும் தீர்க்க")
      ]
    },
    "c10-3-ex3-11-q2-i": {
      understand: bilingual("Use the quadratic formula with coefficients 2, −5 and 2.", "2, −5, 2 ஆகிய கெழுக்களுக்கு இருபடிச் சமன்பாட்டு வாய்பாட்டைப் பயன்படுத்துக."),
      plan: bilingual("The first numerator term is −(−5) = 5. Evaluate 25 − 16 before taking the square root.", "தொகுதியின் முதல் உறுப்பு −(−5) = 5. வர்க்கமூலம் எடுக்கும்முன் 25 − 16 ஐக் கணக்கிடுக."),
      verify: bilingual("The two roots 2 and 1/2 have sum 5/2 and product 1, matching −(−5)/2 and 2/2.", "2, 1/2 ஆகிய மூலங்களின் கூடுதல் 5/2, பெருக்கற்பலன் 1. இவை −(−5)/2, 2/2 உடன் பொருந்துகின்றன."),
      stages: [
        stage([0], 1, "Identify the quadratic coefficients", "இருபடிச் சமன்பாட்டின் கெழுக்களைக் காண்க"),
        stage([1], 1, "Evaluate the discriminant and substitute", "தன்மைகாட்டியைக் கணக்கிட்டுப் பிரதியிடுக"),
        stage([2], 1, "Simplify both roots", "இரு மூலங்களையும் சுருக்குக")
      ]
    },
    "c10-3-ex3-11-q2-ii": {
      understand: bilingual("The unknown is f. The leading coefficient and constant both contain √2.", "மாறி f. முதல் கெழுவிலும் மாறிலியிலும் √2 உள்ளது."),
      plan: bilingual("In the quadratic formula, multiply 4(√2)(3√2) to obtain 24. Simplify the resulting √12 to 2√3 before reducing the fractions.", "இருபடிச் சமன்பாட்டு வாய்பாட்டில் 4(√2)(3√2) ஐப் பெருக்கி 24 ஐப் பெறுக. பின்னங்களைச் சுருக்கும்முன் √12 ஐ 2√3 என எழுதுக."),
      verify: bilingual("The predicted sum is 6/√2. Their product is (9 − 3)/2 = 3, matching the ratio of constant to leading coefficient.", "மூலங்களின் கூடுதல் 6/√2. அவற்றின் பெருக்கற்பலன் (9 − 3)/2 = 3. இது மாறிலிக்கும் முதல் கெழுவுக்கும் உள்ள விகிதத்துடன் பொருந்துகிறது."),
      stages: [
        stage([0], 1, "Identify the quadratic coefficients", "இருபடிச் சமன்பாட்டின் கெழுக்களைக் காண்க"),
        stage([1], 1, "Evaluate the discriminant and substitute", "தன்மைகாட்டியைக் கணக்கிட்டுப் பிரதியிடுக"),
        stage([2], 1, "Simplify both roots", "இரு மூலங்களையும் சுருக்குக")
      ]
    },
    "c10-3-ex3-11-q2-iii": {
      understand: bilingual("The unknown is y and both the linear coefficient and constant are negative.", "மாறி y. நேரியல் கெழு, மாறிலி இரண்டும் எதிர்மம்."),
      plan: bilingual("In the quadratic formula −4AC is positive because C = −23. Evaluate 400 + 276 and use both signs of its square root.", "இருபடிச் சமன்பாட்டு வாய்பாட்டில் C = −23 என்பதால் −4AC நேர்மம். 400 + 276 ஐக் கணக்கிட்டு, அதன் வர்க்கமூலத்தின் இரு குறிகளையும் பயன்படுத்துக."),
      verify: bilingual("The roots add to 20/3 and multiply to −23/3. These match the coefficient ratios, including the negative product.", "மூலங்களின் கூடுதல் 20/3, பெருக்கற்பலன் −23/3. இவை எதிர்மப் பெருக்கற்பலன் உட்பட கெழு விகிதங்களுடன் பொருந்துகின்றன."),
      stages: [
        stage([0], 1, "Identify the quadratic coefficients", "இருபடிச் சமன்பாட்டின் கெழுக்களைக் காண்க"),
        stage([1], 1, "Evaluate the discriminant and substitute", "தன்மைகாட்டியைக் கணக்கிட்டுப் பிரதியிடுக"),
        stage([2], 1, "Simplify both roots", "இரு மூலங்களையும் சுருக்குக")
      ]
    },
    "c10-3-ex3-11-q2-iv": {
      understand: bilingual("The equation is quadratic in y with real parameters a and b. Use capital letters for the coefficients to distinguish them from the parameters.", "மெய்யெண் அளவுருக்கள் a, b கொண்ட இது y இல் இருபடிச் சமன்பாடு. அளவுருக்களிலிருந்து வேறுபடுத்தக் கெழுக்களைப் பெரிய எழுத்துகளால் குறிக்க."),
      plan: bilingual("In the quadratic formula the a² terms cancel in the discriminant, leaving 144b². Use its principal square root 12|b| and simplify both signs.", "இருபடிச் சமன்பாட்டு வாய்பாட்டின் தன்மைகாட்டியில் a² உறுப்புகள் நீங்கி 144b² எஞ்சும். அதன் முதன்மை வர்க்கமூலம் 12|b| ஐ எடுத்து இரு குறிகளையும் சுருக்குக."),
      verify: bilingual("Both results satisfy (6y − a)² = b². Using b in place of |b| only swaps their order when b is negative. At b = 0 the roots coincide.", "இரு விடைகளும் (6y − a)² = b² ஐ நிறைவு செய்கின்றன. b எதிர்மமாக இருக்கும்போது |b| க்குப் பதிலாக b ஐப் பயன்படுத்தினால் மூலங்களின் வரிசை மட்டும் மாறும். b = 0 இல் இரு மூலங்களும் ஒன்றே."),
      working: {
        1: {math: display("\\begin{aligned}B^2-4AC&=144a^2-144(a^2-b^2)\\\\&=144b^2\\\\y&=\\dfrac{12a\\pm12|b|}{72}\\end{aligned}", "B² − 4AC = 144a² − 144(a² − b²) = 144b². y = (12a ± 12|b|)/72."), mathTa: display("\\begin{aligned}B^2-4AC&=144a^2-144(a^2-b^2)\\\\&=144b^2\\\\y&=\\dfrac{12a\\pm12|b|}{72}\\end{aligned}", "B² − 4AC = 144a² − 144(a² − b²) = 144b². y = (12a ± 12|b|)/72.")},
        2: {math: display("\\begin{aligned}y&=\\dfrac{a\\pm|b|}{6}\\\\y&\\in\\left\\{\\dfrac{a+b}{6},\\dfrac{a-b}{6}\\right\\}\\end{aligned}", "y = (a ± |b|)/6. The roots are (a + b)/6 and (a − b)/6."), mathTa: display("\\begin{aligned}y&=\\dfrac{a\\pm|b|}{6}\\\\y&\\in\\left\\{\\dfrac{a+b}{6},\\dfrac{a-b}{6}\\right\\}\\end{aligned}", "y = (a ± |b|)/6. மூலங்கள் (a + b)/6, (a − b)/6.")}
      },
      stages: [
        stage([0], 1, "Identify the quadratic coefficients", "இருபடிச் சமன்பாட்டின் கெழுக்களைக் காண்க"),
        stage([1], 1, "Evaluate the discriminant and substitute", "தன்மைகாட்டியைக் கணக்கிட்டுப் பிரதியிடுக"),
        stage([2], 1, "Simplify both roots", "இரு மூலங்களையும் சுருக்குக")
      ]
    },
    "c10-3-ex3-11-q3": {
      understand: bilingual("The distance is 11.25 feet and the task is to find elapsed time. A valid time is nonnegative.", "தொலைவு 11.25 அடி. கடந்த நேரத்தைக் காண வேண்டும். பொருத்தமான நேரம் குறையற்றது."),
      plan: bilingual("Substitute the distance and multiply by 4 to clear the decimals. Apply the quadratic formula and select the valid time from the two roots.", "தொலைவைப் பிரதியிட்டு, தசம எண்களை நீக்க 4 ஆல் பெருக்குக. இருபடிச் சமன்பாட்டு வாய்பாட்டைப் பயன்படுத்தி இரு மூலங்களில் பொருத்தமான நேரத்தைத் தேர்ந்தெடுக்க."),
      verify: bilingual("At t = 3.75 the distance is 14.0625 − 2.8125 = 11.25 feet. The other algebraic root −3 cannot represent elapsed time.", "t = 3.75 இல் தொலைவு 14.0625 − 2.8125 = 11.25 அடி. மற்றொரு மூலம் −3 கடந்த நேரத்தைக் குறிக்க முடியாது."),
      working: {
        2: {math: display("\\begin{aligned}t_1&=\\dfrac{3+27}{8}=3.75\\text{ seconds}\\\\t_2&=\\dfrac{3-27}{8}=-3\\\\t&=t_1\\end{aligned}", "First root: t = 3.75 seconds. Second root: t = −3. The valid time is 3.75 seconds."), mathTa: display("\\begin{aligned}t_1&=\\dfrac{3+27}{8}=3.75\\text{ வினாடிகள்}\\\\t_2&=\\dfrac{3-27}{8}=-3\\\\t&=t_1\\end{aligned}", "முதல் மூலம்: t = 3.75 வினாடிகள். இரண்டாம் மூலம்: t = −3. பொருத்தமான நேரம் 3.75 வினாடிகள்.")}
      },
      stages: [
        stage([0], 1, "Build the quadratic from the distance", "தொலைவிலிருந்து இருபடிச் சமன்பாட்டை அமைக்க"),
        stage([1], 1, "Evaluate the discriminant and substitute", "தன்மைகாட்டியைக் கணக்கிட்டுப் பிரதியிடுக"),
        stage([2], 1, "Check and select the valid time", "சரிபார்த்துப் பொருத்தமான நேரத்தைத் தேர்ந்தெடுக்க")
      ]
    }
  };
  Object.assign(window.TriggleG10SocratesChapter3, {
  'c10-3-ex3-20-q1': {
    understand: { en: "A solution is a point common to all three planes. Pairwise intersections may exist without a point common to all three.", ta: "மூன்று தளங்களுக்கும் பொதுவான புள்ளியே தீர்வு. இரண்டிரண்டாக வெட்டினாலும் மூன்றுக்கும் பொதுப்புள்ளி இல்லாமல் இருக்கலாம்." },
    plan: { en: "Interpret inconsistent as an empty common intersection and match it to the corresponding choice.", ta: "முரண்பட்டது என்பது பொதுவெட்டு வெற்றுக்கணம் எனப் பொருள்படும். அந்த விளக்கத்திற்குரிய தேர்வைக் காண்க." },
    verify: { en: "For instance x = 0, y = 0 and x + y = 1 meet in pairs but cannot all hold. The three planes have no common point.", ta: "எடுத்துக்காட்டாக x = 0, y = 0, x + y = 1 ஆகியவை இரண்டிரண்டாக வெட்டினாலும் மூன்றும் ஒரே நேரத்தில் நிறைவேறாது. பொதுப்புள்ளி இல்லை." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Connect solvability to the intersection of all three planes.", "ta": "தீர்வு இருப்பதை மூன்று தளங்களின் பொதுவெட்டுடன் தொடர்புபடுத்துக."}}]
  },
  'c10-3-ex3-20-q2': {
    understand: { en: "The last equation contains only z, and the middle equation then gives y. The first one fixes x.", ta: "கடைசிச் சமன்பாட்டில் z மட்டும் உள்ளது. பின் நடுச் சமன்பாடு y-ஐத் தருகிறது. முதல் சமன்பாடு x-ஐ நிர்ணயிக்கிறது." },
    plan: { en: "Use back-substitution from the last equation upward.", ta: "கடைசிச் சமன்பாட்டிலிருந்து மேல்நோக்கிப் பின்னோக்குப் பிரதியிடலைப் பயன்படுத்துக." },
    verify: { en: "The triple (1, 2, 3) gives 1 + 2 − 9 = −6, −14 + 21 = 7 and 3 × 3 = 9.", ta: "(1, 2, 3) என்ற மும்மை 1 + 2 − 9 = −6, −14 + 21 = 7, 3 × 3 = 9 ஆகியவற்றைத் தருகிறது." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find z, then y, then x.", "ta": "z, y, x ஆகியவற்றை வரிசையாகக் காண்க."}}]
  },
  'c10-3-ex3-20-q3': {
    understand: { en: "If x − 6 is a common factor, x = 6 must be a root of both polynomials.", ta: "x − 6 பொதுக்காரணி எனில் x = 6 இரு பல்லுறுப்புக்கோவைகளுக்கும் மூலமாகும்." },
    plan: { en: "Use the factor theorem with the polynomial that contains k, then check the common factor after finding k.", ta: "k உள்ள பல்லுறுப்புக்கோவையில் காரணித் தேற்றத்தைப் பயன்படுத்துக. k-ஐக் கண்டபின் பொதுக்காரணியைச் சரிபார்க்கவும்." },
    verify: { en: "At k = 5 both polynomials factor with x − 6. Their remaining linear factors are distinct, so the common factor cannot be larger.", ta: "k = 5 எனில் இரு கோவைகளுக்கும் x − 6 காரணி. மீதமுள்ள நேரியல் காரணிகள் வேறு என்பதால் பொதுக்காரணி இதைவிடப் பெரியதாகாது." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Substitute the root implied by the common factor.", "ta": "பொதுக்காரணி தரும் மூலத்தைப் பிரதியிடுக."}}]
  },
  'c10-3-ex3-20-q4': {
    understand: { en: "The original division needs y nonzero and the second fraction nonzero. Thus y also differs from one.", ta: "தொடக்க வகுத்தலில் y பூச்சியமல்ல. இரண்டாம் பின்னமும் பூச்சியமல்ல. எனவே y ஒன்றுக்கும் சமமல்ல." },
    plan: { en: "Factor both numerators, invert the divisor and cancel common factors on the allowed domain.", ta: "இரு தொகுதிகளையும் காரணிப்படுத்தி வகுக்கும் பின்னத்தைத் தலைகீழாக்குக. அனுமதிக்கப்பட்ட பகுதியில் பொதுக்காரணிகளை நீக்குக." },
    verify: { en: "At y = 2 the original division gives (3/2) ÷ (7/12) = 18/7, and 9y/7 gives the same number.", ta: "y = 2 எனில் தொடக்க வகுத்தல் (3/2) ÷ (7/12) = 18/7. 9y/7-ம் அதே எண்ணைத் தருகிறது." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Restrict the domain and simplify the quotient.", "ta": "வரையறைப் பகுதியைக் குறிப்பிட்டுப் பின்னத்தைச் சுருக்குக."}}]
  },
  'c10-3-ex3-20-q5': {
    understand: { en: "The question asks for the expression that fails to equal the target. The original expression requires y nonzero.", ta: "கொடுக்கப்பட்ட கோவைக்குச் சமமில்லாத தேர்வு கேட்கப்படுகிறது. தொடக்கக் கோவைக்கு y பூச்சியமல்ல." },
    plan: { en: "Expand the squares and track the middle constant term, then identify the expression lacking its correction.", ta: "வர்க்கங்களை விரித்து நடு மாறிலி உறுப்பைக் கவனிக்கவும். அதன் திருத்தம் விடுபட்ட கோவையை அடையாளம் காண்க." },
    verify: { en: "At y = 1 the target and choices A, C, D all give 2. Choice B gives 4, so it fails.", ta: "y = 1 எனில் தொடக்கக் கோவையும் A, C, D தேர்வுகளும் 2 தருகின்றன. B தேர்வு 4 தருகிறது. அது பொருந்தாது." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Expand both binomial squares and compare.", "ta": "இரு ஈருறுப்புக் கோவைகளின் வர்க்கங்களையும் விரித்து ஒப்பிடுக."}}]
  },
  'c10-3-ex3-20-q6': {
    understand: { en: "The denominators have a shared factor x + 5. Their excluded values remain excluded after combining the fractions.", ta: "இரு பகுதிகளுக்கும் x + 5 பொதுக்காரணி. பின்னங்களை இணைத்த பின்னும் தொடக்கத்தில் விலக்கிய மதிப்புகள் விலக்கப்பட்டவையே." },
    plan: { en: "Factor both denominators and use their least common multiple. Expand the new numerator with the subtraction sign distributed.", ta: "இரு பகுதிகளையும் காரணிப்படுத்தி அவற்றின் மீச்சிறு பொது மடங்கைப் பயன்படுத்துக. கழித்தல் குறியைப் பரப்பிப் புதிய தொகுதியை விரிக்கவும்." },
    verify: { en: "At x = 0, the original expression gives −8/5. The selected option gives 40/(−25) = −8/5.", ta: "x = 0 எனில் தொடக்கக் கோவை −8/5. தேர்ந்தெடுத்த கோவை 40/(−25) = −8/5 தருகிறது." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Factor the denominators and form the common denominator.", "ta": "பகுதிகளைக் காரணிப்படுத்திப் பொதுப் பகுதியை அமைக்கவும்."}}]
  },
  'c10-3-ex3-20-q7': {
    understand: { en: "For nonzero x, y and z, the fraction simplifies to a perfect square. The principal square root is nonnegative regardless of signs.", ta: "x, y, z பூச்சியமல்ல எனில் பின்னம் நிறை வர்க்கமாகச் சுருங்குகிறது. குறிகள் எதுவாயினும் முதன்மை வர்க்கமூலம் எதிர்மமற்றது." },
    plan: { en: "Subtract exponents for matching factors, then take the absolute value of the expression being squared.", ta: "பொருந்தும் காரணிகளின் அடுக்குகளைக் கழிக்கவும். பிறகு வர்க்கப்படுத்திய கோவையின் தனிமதிப்பை எடுக்கவும்." },
    verify: { en: "For x = −2, y = 3 and z = 2, the selected expression gives 128/15, a positive result. Squaring it reproduces the simplified radicand.", ta: "x = −2, y = 3, z = 2 எனில் தேர்ந்தெடுத்த கோவை நேர்ம 128/15 தருகிறது. அதை வர்க்கப்படுத்தினால் மூலத்திற்குள் சுருக்கிய கோவை கிடைக்கும்." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Reduce the radicand and take its principal square root.", "ta": "மூலத்திற்குள் உள்ள கோவையைச் சுருக்கி முதன்மை வர்க்கமூலத்தை எடுக்கவும்."}}]
  },
  'c10-3-ex3-20-q8': {
    understand: { en: "The given polynomial already contains the squares of x squared and 8. The missing term is twice their product.", ta: "கொடுத்த பல்லுறுப்புக்கோவையில் x வர்க்கத்தின் வர்க்கமும் 8-இன் வர்க்கமும் உள்ளன. விடுபட்ட உறுப்பு அவற்றின் பெருக்கலின் இருமடங்கு." },
    plan: { en: "Compare with the expansion of the square of their sum and choose the matching added term.", ta: "அவற்றின் கூடுதலின் வர்க்க விரிவாக்கத்துடன் ஒப்பிட்டு பொருந்தும் கூட்டலைத் தேர்ந்தெடுக்கவும்." },
    verify: { en: "Adding 16x squared gives exactly the square of x squared plus 8. The other sign, −16x squared, would also form a square but is not offered.", ta: "16x வர்க்கத்தைக் கூட்டினால் x வர்க்கம் கூட்டல் 8-இன் வர்க்கம் கிடைக்கும். −16x வர்க்கமும் மற்றொரு நிறை வர்க்கத்தைத் தரும். அந்த உறுப்பு தேர்வுகளில் இல்லை." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the middle term in the binomial square.", "ta": "ஈருறுப்பு வர்க்கத்தின் நடு உறுப்பைக் காண்க."}}]
  },
  'c10-3-ex3-20-q9': {
    understand: { en: "A real quantity can have square 9 if it is 3 or −3. Both signs yield a candidate x.", ta: "ஒரு மெய்யெண்ணின் வர்க்கம் 9 எனில் அது 3 அல்லது −3. இரு குறிகளும் ஒரு x மதிப்பைத் தருகின்றன." },
    plan: { en: "Solve the two linear equations produced by the two square roots of 9.", ta: "9-இன் இரு வர்க்கமூலங்களால் கிடைக்கும் இரு நேரியல் சமன்பாடுகளையும் தீர்க்கவும்." },
    verify: { en: "At x = 2 the quantity 2x − 1 equals 3. At x = −1 it equals −3. Both squares are 9.", ta: "x = 2 எனில் 2x − 1 என்பது 3; x = −1 எனில் அது −3. இரண்டின் வர்க்கமும் 9." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Solve both sign branches.", "ta": "இரு குறி நிலைகளையும் தீர்க்கவும்."}}]
  },
  'c10-3-ex3-20-q10': {
    understand: { en: "A perfect square of degree four comes from squaring a quadratic. Choose its leading term as 2x squared.", ta: "நான்காம் படி நிறை வர்க்கம் ஒரு இருபடிக் கோவையை வர்க்கப்படுத்துவதால் கிடைக்கும். முதன்மை உறுப்பை 2x வர்க்கம் எனக் கொள்க." },
    plan: { en: "Compare cubic and quadratic coefficients to obtain the remaining quadratic coefficients. Expand to read a and b.", ta: "மூன்றாம் படி மற்றும் இரண்டாம் படி கெழுக்களை ஒப்பிட்டு மீதிக் கெழுக்களைக் காண்க. விரித்துப் பார்த்து a, b மதிப்புகளைப் படிக்கவும்." },
    verify: { en: "Expanding the square of 2x squared minus 6x plus 10 gives linear coefficient −120 and constant 100, with the three original coefficients unchanged.", ta: "2x வர்க்கம் கழித்தல் 6x கூட்டல் 10-இன் வர்க்கத்துக்கு நேரியல் கெழு −120, மாறிலி 100. தொடக்க மூன்று கெழுக்களும் மாறாது." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Match coefficients in the square of a quadratic.", "ta": "இருபடிக் கோவையின் வர்க்கத்தில் கெழுக்களைப் பொருத்துக."}}]
  },
  'c10-3-ex3-20-q12': {
    understand: { en: "In a two-variable linear equation, the variable coefficients cannot both be zero. The graph may be vertical.", ta: "இரு மாறிகளுள்ள நேரியல் சமன்பாட்டில் இரு மாறிக் கெழுக்களும் ஒரே நேரத்தில் பூச்சியமல்ல. வரைபடம் குத்துக்கோடாகவும் இருக்கலாம்." },
    plan: { en: "Solve for y when its coefficient is nonzero. When it is zero, solve for the constant value of x.", ta: "y-இன் கெழு பூச்சியமல்லாதபோது y-ஐத் தீர்க்கவும். அது பூச்சியமானால் மாறாத x மதிப்பைக் காண்க." },
    verify: { en: "For y = 2x + 1, equal steps in x give equal changes in y. For x = 3 all points share the same x-coordinate. Both are straight lines.", ta: "y = 2x + 1-இல் x-இன் சம மாற்றங்கள் y-இல் சம மாற்றங்களைத் தரும். x = 3-இல் எல்லாப் புள்ளிகளுக்கும் ஒரே x-ஆயத்தொலைவு. இரண்டுமே நேர்க்கோடுகள்." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Distinguish the slope form and vertical-line case.", "ta": "சாய்வு வடிவத்தையும் குத்துக்கோட்டு நிலையையும் வேறுபடுத்துக."}}]
  },
  'c10-3-ex3-20-q13': {
    understand: { en: "An intersection with the x-axis has y = 0. Count distinct real roots, so a repeated root gives one point.", ta: "x-அச்சை வெட்டும்போது y = 0. வெவ்வேறு மெய் மூலங்களை எண்ணுக. இருமுறை வரும் மூலம் ஒரு புள்ளியைத் தரும்." },
    plan: { en: "Factor the quadratic as one squared linear expression and solve it equal to zero.", ta: "இருபடிக் கோவையை ஒரு நேரியல் கோவையின் வர்க்கமாகக் காரணிப்படுத்தி அதை பூச்சியத்துக்குச் சமப்படுத்தித் தீர்க்கவும்." },
    verify: { en: "The discriminant is 16 − 16 = 0, independently confirming a repeated root and one x-axis point.", ta: "பகுபாட்டெண் 16 − 16 = 0. அதனால் இருமுறை வரும் மூலமும் ஒரே x-அச்சுப் புள்ளியும் உறுதியாகின்றன." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the number of distinct zeros.", "ta": "வெவ்வேறு பூச்சியங்களின் எண்ணிக்கையைக் காண்க."}}]
  },
  'c10-3-ex3-20-q14': {
    understand: { en: "The printed array has three rows and four columns. Matrix order is written rows first.", ta: "அச்சிட்ட அணிக்கு மூன்று நிரைகள், நான்கு நிரல்கள் உள்ளன. அணி வரிசையில் நிரைகளின் எண்ணிக்கை முதலில் எழுதப்படும்." },
    plan: { en: "Exchange rows and columns when transposing.", ta: "நிரைநிரல் மாற்றத்தில் நிரைகளையும் நிரல்களையும் இடமாற்றுக." },
    verify: { en: "The fourth original column becomes the fourth row, and its three entries show that each transposed row has length three.", ta: "தொடக்கத்தின் நான்காம் நிரல் நான்காம் நிரையாகிறது. அதன் மூன்று உறுப்புகள் மாற்றிய அணியின் ஒவ்வொரு நிரைக்கும் நீளம் மூன்று என்பதைக் காட்டுகின்றன." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Count the original rows and columns, then swap them.", "ta": "தொடக்க நிரைகள், நிரல்களை எண்ணி இடமாற்றுக."}}]
  },
  'c10-3-ex3-20-q15': {
    understand: { en: "The matched inner dimensions are both 3, so AB is defined. Its columns come from B.", ta: "பொருந்தும் உட்பரிமாணங்கள் இரண்டும் 3. எனவே AB வரையறுக்கப்படுகிறது. அதன் நிரல்கள் B-யிலிருந்து வருகின்றன." },
    plan: { en: "Use the outer dimensions of the product to obtain its order, then read the column count.", ta: "பெருக்கலின் வெளிப்பரிமாணங்களால் அதன் வரிசையைப் பெற்று நிரல்களின் எண்ணிக்கையைக் காண்க." },
    verify: { en: "A fixed row of A makes one entry for each of the four columns of B. Hence each of the two output rows contains four entries.", ta: "A-வின் ஒரு நிரை B-யின் நான்கு நிரல்களில் ஒவ்வொன்றுடனும் ஓர் உறுப்பை உருவாக்கும். எனவே முடிவின் இரு நிரைகளிலும் தலா நான்கு உறுப்புகள்." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Read the allowed product and its outer dimensions.", "ta": "பொருந்தும் அணி பெருக்கலையும் அதன் வெளிப்பரிமாணங்களையும் காண்க."}}]
  },
  'c10-3-ex3-20-q16': {
    understand: { en: "The defining information is that the row and column counts are unequal. No entries are needed.", ta: "நிரைகளின் எண்ணிக்கையும் நிரல்களின் எண்ணிக்கையும் சமமல்ல என்பதே கொடுக்கப்பட்டது. அணி உறுப்புகள் தேவையில்லை." },
    plan: { en: "Rule out the square order m by m and match the remaining definition to the choices.", ta: "m × m என்ற சதுர வரிசையை விலக்கி, பொருந்தும் வரையறையைத் தேர்வுகளுடன் ஒப்பிடுக." },
    verify: { en: "A 2 × 3 matrix has unequal counts and is rectangular. Diagonal and identity matrices have square order.", ta: "2 × 3 அணியின் இரு எண்ணிக்கைகளும் சமமல்ல; அது செவ்வக அணி. மூலைவிட்ட, அலகு அணிகள் சதுர வரிசை உடையவை." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Classify a matrix with unequal dimensions.", "ta": "சமமற்ற பரிமாணங்கள் கொண்ட அணியை வகைப்படுத்துக."}}]
  },
  'c10-3-ex3-20-q17': {
    understand: { en: "A column matrix has one column and potentially several rows. Transposition exchanges these two counts.", ta: "நிரல் அணிக்கு ஒரு நிரலும் பல நிரைகள் இருக்கக்கூடும். நிரைநிரல் மாற்றம் இந்த இரு எண்ணிக்கைகளையும் பரிமாறும்." },
    plan: { en: "Translate order m × 1 to 1 × m and use the name of the resulting shape.", ta: "m × 1 வரிசையை 1 × m ஆக மாற்றி, கிடைக்கும் வடிவத்தின் பெயரைப் பயன்படுத்துக." },
    verify: { en: "For example the column with entries 2 and 5 becomes the single row [2, 5].", ta: "எடுத்துக்காட்டாக 2, 5 கொண்ட நிரல், [2, 5] என்ற ஒரே நிரையாக மாறும்." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Transpose a one-column array.", "ta": "ஒரு நிரல் கொண்ட அணியை நிரைநிரல் மாற்றுக."}}]
  },
  'c10-3-ex3-20-q18': {
    understand: { en: "All matrices have order 2 × 2. Subtraction and division by the scalar apply entry by entry.", ta: "எல்லா அணிகளும் 2 × 2 வரிசை கொண்டவை. கழித்தலும் மாறிலியால் வகுத்தலும் உறுப்பு வாரியாகச் செய்யப்படும்." },
    plan: { en: "Subtract the known addend from the right-hand matrix, then halve each remaining entry.", ta: "வலப்பக்க அணியிலிருந்து கொடுத்த கூட்டுறுப்பைக் கழித்து, மீதமுள்ள ஒவ்வொரு உறுப்பையும் பாதியாக்குக." },
    verify: { en: "Doubling option B gives 4, 4, 4 and −2 in row order. Adding the original constant matrix returns 5, 7, 9 and 5.", ta: "B தேர்வை இரட்டிப்பாக்கினால் நிரை வரிசையில் 4, 4, 4, −2. கொடுத்த நிலையான அணியைக் கூட்டினால் 5, 7, 9, 5 கிடைக்கின்றன." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Isolate 2X and divide each entry by two.", "ta": "2X-ஐத் தனியாக்கி ஒவ்வொரு உறுப்பையும் இரண்டால் வகுக்கவும்."}}]
  },
  'c10-3-ex3-20-q19': {
    understand: { en: "Check each product in its printed order. A has order 3 × 2 and B has order 3 × 3.", ta: "ஒவ்வொரு பெருக்கலையும் கொடுத்த வரிசையில் சரிபார்க்கவும். A-ன் வரிசை 3 × 2; B-ன் வரிசை 3 × 3." },
    plan: { en: "Compare the left matrix's column count to the right matrix's row count for each proposed product.", ta: "ஒவ்வொரு பெருக்கலிலும் இட அணியின் நிரல் எண்ணிக்கையையும் வல அணியின் நிரை எண்ணிக்கையையும் ஒப்பிடுக." },
    verify: { en: "Both A squared and AB try to match an inner 2 with 3. B squared and BA match 3 with 3.", ta: "A வர்க்கமும் AB-யும் உள்ளே 2, 3 ஆகியவற்றைப் பொருத்த முயல்கின்றன. B வர்க்கமும் BA-வும் 3, 3-ஐப் பொருத்துகின்றன." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Use inner dimensions to filter the valid products.", "ta": "உட்பரிமாணங்களால் பொருந்தும் பெருக்கல்களைத் தேர்ந்தெடுக்கவும்."}}]
  },
  'c10-3-ex3-20-q20': {
    understand: { en: "Check dimensions before addition. For products with matching dimensions, compare each printed result entry by entry.", ta: "கூட்டுவதற்கு முன் பரிமாணங்களைச் சரிபார்க்கவும். பொருந்தும் பெருக்கல்களுக்கு அச்சிட்ட முடிவுகளை உறுப்பு வாரியாக ஒப்பிடுக." },
    plan: { en: "Compute AB and BC, add C to AB, then test BA + C by size and (AB)C by multiplication.", ta: "AB, BC ஆகியவற்றைக் கணக்கிட்டு AB-க்கு C-ஐக் கூட்டுக. BA + C-ஐ வரிசையாலும் (AB)C-ஐப் பெருக்கலாலும் சோதிக்கவும்." },
    verify: { en: "In (AB)C the top-right entry is 5 × 1 + 4 × 5 = 25, while the printed candidate has 20. BA has three rows and columns, so adding C is undefined.", ta: "(AB)C-இன் மேல் வலது உறுப்பு 5 × 1 + 4 × 5 = 25. அச்சிட்ட தேர்வில் 20. BA-க்கு மூன்று நிரைகள், மூன்று நிரல்கள் உள்ளன. எனவே C-ஐக் கூட்டுவது வரையறுக்கப்படவில்லை." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Check the four proposed calculations.", "ta": "கொடுக்கப்பட்ட நான்கு கணக்குகளையும் சோதிக்கவும்."}}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
  'c10-3-ex3-19-q2': {
    understand: { en: "The factors have orders p × q and q × r. Reversing the order also reverses which inner dimensions must agree.", ta: "காரணிகளின் வரிசைகள் p × q, q × r. பெருக்கல் வரிசையை மாற்றினால் பொருந்த வேண்டிய உட்பரிமாணங்களும் மாறும்." },
    plan: { en: "For AB match q with q and take its outer dimensions. For BA match r with p and state the condition for the product to exist.", ta: "AB-க்கு q, q பொருந்துவதைக் கண்டு வெளிப்பரிமாணங்களை எடுக்கவும். BA-க்கு r, p-ஐ ஒப்பிட்டு பெருக்கல் இருப்பதற்கான நிபந்தனையை எழுதுக." },
    verify: { en: "For p = 2, q = 3 and r = 4, AB has dimensions 2 × 4 while BA is undefined. If r changes to 2, BA becomes a 3 × 3 product.", ta: "p = 2, q = 3, r = 4 எனில் AB வரிசை 2 × 4. BA வரையறுக்கப்படாது. r என்பது 2 என மாறினால் BA வரிசை 3 × 3." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Check dimensions for AB before reversing the order.", "ta": "வரிசையை மாற்றும் முன் AB-க்கான பரிமாணங்களைச் சரிபார்க்கவும்."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q3': {
    understand: { en: "Since both products exist, each matrix's column count equals the other's row count.", ta: "இரு பெருக்கல்களும் இருப்பதால் ஒவ்வொரு அணியின் நிரல் எண்ணிக்கையும் மற்றதின் நிரை எண்ணிக்கைக்குச் சமம்." },
    plan: { en: "Write the two dimension equations and substitute one into the other to find a and b.", ta: "இரு பரிமாணச் சமன்பாடுகளையும் எழுதி ஒன்றை மற்றொன்றில் பிரதியிட்டு a, b மதிப்புகளைக் காண்க." },
    verify: { en: "At a = 7 and b = 10, A is 7 × 10 and B is 10 × 7. Both inner-dimension matches are visible, and their products have orders 7 × 7 and 10 × 10.", ta: "a = 7, b = 10 எனில் A வரிசை 7 × 10, B வரிசை 10 × 7. இரு உட்பரிமாணப் பொருத்தங்களும் உள்ளன. பெருக்கல் வரிசைகள் 7 × 7, 10 × 10." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Set up both inner-dimension equalities.", "ta": "இரு உட்பரிமாணச் சமன்பாடுகளையும் அமைக்கவும்."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q4': {
    understand: { en: "Both products are defined because the factors are square of the same order. Equality still requires all corresponding entries to match.", ta: "இரு காரணிகளும் ஒரே வரிசையுள்ள சதுர அணிகள் என்பதால் இரு பெருக்கல்களும் வரையறுக்கப்படும். சமத்திற்குப் பொருந்தும் எல்லா உறுப்புகளும் சமமாக வேண்டும்." },
    plan: { en: "Compute AB and then BA by taking row–column products in the indicated order. Compare corresponding entries.", ta: "குறித்த வரிசையில் நிரை–நிரல் பெருக்கலால் AB, பின்னர் BA-ஐக் கணக்கிடுக. பொருந்தும் உறுப்புகளை ஒப்பிடுக." },
    verify: { en: "The top-left entries alone differ: AB gives 2 + 10 = 12 while BA gives 2 − 12 = −10. Hence these matrices do not commute.", ta: "மேல் இடது உறுப்புகளே வேறுபடுகின்றன. AB என்பது 2 + 10 = 12, BA என்பது 2 − 12 = −10 தருகிறது. ஆகவே இவ்வணிகள் பரிமாற்றுப் பண்பை நிறைவேற்றவில்லை." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Calculate AB row by column.", "ta": "நிரை–நிரல் முறையில் AB-ஐக் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q5': {
    understand: { en: "B and C both have order 2 × 3. Multiplying either by A on the left gives another 2 × 3 matrix.", ta: "B, C ஆகிய இரண்டும் 2 × 3 வரிசை உடையவை. ஒவ்வொன்றையும் இடப்புறம் A-ஆல் பெருக்கினால் மற்றொரு 2 × 3 அணி கிடைக்கும்." },
    plan: { en: "Compute the sum inside parentheses, multiply it by A, then calculate and add the products AB and AC separately.", ta: "அடைப்புக்குறிக்குள் உள்ள கூடுதலைக் கணக்கிட்டு A-ஆல் பெருக்குக. பின் AB, AC ஆகியவற்றைத் தனியே கணக்கிட்டுக் கூட்டுக." },
    verify: { en: "The lower right entry on the left is 5 × 4 − 5 = 15. On the right it is 8 + 7 = 15. The same row–column distribution applies to the other entries.", ta: "இடப்பக்கக் கீழ் வலது உறுப்பு 5 × 4 − 5 = 15. வலப்பக்கத்தில் 8 + 7 = 15. மற்ற உறுப்புகளுக்கும் இதே நிரை–நிரல் பங்கீடு பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Calculate the left side by adding the two inner matrices.", "ta": "உள்ளிரு அணிகளையும் கூட்டி இடப்பக்கத்தைக் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-19-q6': {
    understand: { en: "The question checks commutativity for these particular matrices. Their diagonal entries match while their off-diagonal entries have opposite signs.", ta: "இந்த அணிகளுக்கு மட்டும் பரிமாற்றுப் பண்பைச் சரிபார்க்க வேண்டும். மூலைவிட்ட உறுப்புகள் சமம்; பிற உறுப்புகளின் குறிகள் எதிரானவை." },
    plan: { en: "Multiply in both orders. Compare the diagonal and off-diagonal entries.", ta: "இரு வரிசைகளிலும் பெருக்குக. மூலைவிட்ட உறுப்புகளையும் மற்ற உறுப்புகளையும் ஒப்பிடுக." },
    verify: { en: "Write A = I + K and B = I − K, with K having off-diagonal entries 2 and 3. Either product equals I − K² = −5I.", ta: "A = I + K, B = I − K என்க. K-இன் பிற உறுப்புகள் 2, 3. எந்த வரிசையிலும் பெருக்கல் I − K² = −5I." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Evaluate the first ordered product.", "ta": "முதல் வரிசைப் பெருக்கலைக் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q7-i': {
    understand: { en: "The three factors stay in the same order. Only the placement of parentheses changes.", ta: "மூன்று காரணிகளின் வரிசை மாறாது. அடைப்புக்குறி அமைந்த இடம் மட்டுமே மாறும்." },
    plan: { en: "Find BC and AB first. Then use them to complete both grouped products and compare corresponding entries.", ta: "முதலில் BC, AB காண்க. இரு அடைப்புக்குறிப் பெருக்கல்களையும் நிறைவு செய்து பொருந்தும் உறுப்புகளை ஒப்பிடுக." },
    verify: { en: "For the top-left entry, the two orders of grouping give 1 × 8 + 2 × 7 = 22 and 6 × 2 + 10 × 1 = 22.", ta: "மேல் இடது உறுப்பிற்கு இரு குழுவாக்க முறைகளும் முறையே 1 × 8 + 2 × 7 = 22, 6 × 2 + 10 × 1 = 22 தருகின்றன." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Compute the two products inside parentheses.", "ta": "அடைப்புக்குறிகளுக்குள் உள்ள இரு பெருக்கல்களையும் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q7-ii': {
    understand: { en: "Both terms are multiplied by C on the right. Keep C on that side while comparing subtraction before and after multiplication.", ta: "இரு உறுப்புகளும் வலப்புறம் C-ஆல் பெருக்கப்படுகின்றன. பெருக்கலுக்கு முன்பும் பின்பும் கழித்தலை ஒப்பிடும்போது C-ஐ அதே பக்கத்தில் வைக்கவும்." },
    plan: { en: "Find A − B and independently find AC and BC. Complete the remaining operations and compare the two matrices.", ta: "A − B-ஐக் காண்க. தனியே AC, BC ஆகியவற்றைக் காண்க. மீதிச் செயல்களை முடித்து இரு அணிகளையும் ஒப்பிடுக." },
    verify: { en: "The upper-right entry is −3 × 0 + 2 × 2 = 4 on the left, and 4 − 0 = 4 on the right.", ta: "மேல் வலது உறுப்பு இடப்பக்கத்தில் −3 × 0 + 2 × 2 = 4. வலப்பக்கத்தில் 4 − 0 = 4." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Compute the difference and the two right products.", "ta": "வேறுபாட்டையும் வலப்புற இரு பெருக்கல்களையும் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q7-iii': {
    understand: { en: "Transposition swaps row and column positions. A and B have matching order, so subtraction is allowed.", ta: "நிரைநிரல் மாற்றம் நிரை, நிரல் இடங்களை மாற்றுகிறது. A, B ஒரே வரிசை உடையதால் கழித்தல் செய்யலாம்." },
    plan: { en: "Subtract first and transpose for the left side. Transpose the original matrices and subtract for the right side.", ta: "இடப்பக்கத்திற்கு முதலில் கழித்துப் பின்னர் நிரைநிரல் மாற்றுக. வலப்பக்கத்திற்கு தொடக்க அணிகளை மாற்றிய பின் கழிக்கவும்." },
    verify: { en: "The original top-right difference 2 − 0 = 2 becomes the bottom-left entry after transposing. Transposing first yields the same difference at that entry.", ta: "தொடக்க மேல் வலது வேறுபாடு 2 − 0 = 2, மாற்றத்திற்குப் பின் கீழ் இடது உறுப்பாகிறது. முதலில் மாற்றினாலும் அதே இடத்தில் அதே வேறுபாடு கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find A − B and the two separate transposes.", "ta": "A − B மற்றும் இரு தனித்தனி நிரைநிரல் மாற்றங்களைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q8': {
    understand: { en: "Both matrices are scalar multiples of the identity. Squaring them squares each diagonal value and leaves the other entries zero.", ta: "இரு அணிகளும் அலகு அணியின் மாறிலிப் பெருக்கல்கள். அவற்றை வர்க்கப்படுத்தினால் மூலைவிட்ட மதிப்புகள் வர்க்கமாகும். மற்ற உறுப்புகள் பூச்சியமாகவே இருக்கும்." },
    plan: { en: "Square both matrices, then apply the sine–cosine identity on the diagonal of their sum.", ta: "இரு அணிகளையும் வர்க்கப்படுத்தி, அவற்றின் கூடுதலின் மூலைவிட்டத்தில் சைன்–கொசைன் முற்றொருமையைப் பயன்படுத்துக." },
    verify: { en: "At 45°, each square is one half of the identity matrix. Their sum is therefore the identity matrix.", ta: "45°-இல் ஒவ்வொரு வர்க்கமும் அலகு அணியின் அரை. அவற்றின் கூடுதல் அலகு அணி." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Square the two diagonal matrices.", "ta": "இரு மூலைவிட்ட அணிகளையும் வர்க்கப்படுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q9': {
    understand: { en: "Multiplication by the transpose gives row dot products. The two rows of A have unit length and are perpendicular.", ta: "நிரைநிரல் மாற்ற அணியால் பெருக்கும்போது நிரைகளின் உள்பெருக்கல்கள் கிடைக்கும். A-வின் இரு நிரைகளும் அலகு நீளமுடைய செங்குத்து நிரைகள்." },
    plan: { en: "Transpose A and calculate the product. Use the squared sine–cosine sum for diagonal entries and cancellation for off-diagonal entries.", ta: "A-ஐ நிரைநிரல் மாற்றிப் பெருக்குக. மூலைவிட்ட உறுப்புகளுக்குச் சைன்–கொசைன் வர்க்கக் கூடுதலையும் மற்ற உறுப்புகளுக்கு எதிர்க்குறி நீக்கத்தையும் பயன்படுத்துக." },
    verify: { en: "The first row's dot product with itself is one. Its dot product with the second row is zero because the two sine–cosine products have opposite signs.", ta: "முதல் நிரையின் தன்னுடனான உள்பெருக்கல் ஒன்று. இரண்டாம் நிரையுடனான உள்பெருக்கல் பூச்சியம். இரு சைன்–கொசைன் பெருக்கல்களின் குறிகள் எதிரானவை." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Form the transpose by exchanging the off-diagonal entries.", "ta": "மூலைவிட்டமல்லாத உறுப்புகளைப் பரிமாறி நிரைநிரல் மாற்றத்தைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q10': {
    understand: { en: "A squared means the matrix product A times A. The identity needs ones on the diagonal and zeros elsewhere.", ta: "A வர்க்கம் என்பது A × A அணி பெருக்கல். அலகு அணியில் மூலைவிட்டத்தில் ஒன்றுகளும் பிற இடங்களில் பூச்சியங்களும் வேண்டும்." },
    plan: { en: "Evaluate all four row–column products and compare the result with the identity matrix.", ta: "நான்கு நிரை–நிரல் பெருக்கல்களையும் கணக்கிட்டு முடிவை அலகு அணியுடன் ஒப்பிடுக." },
    verify: { en: "The diagonal products are 25 − 24 and −24 + 25, giving one each. The off-diagonal products cancel: −20 + 20 and 30 − 30.", ta: "மூலைவிட்டப் பெருக்கல்கள் 25 − 24, −24 + 25 என்பதால் தலா ஒன்று. மற்றவை −20 + 20, 30 − 30 என நீங்குகின்றன." },
    historicalMarks: 2,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Multiply A by itself row by column.", "ta": "A-ஐ அதனாலேயே நிரை–நிரல் முறையில் பெருக்குக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-3-ex3-19-q11': {
    understand: { en: "The identity is a symbolic statement for an arbitrary 2 × 2 matrix. Off-diagonal entries must vanish after subtraction.", ta: "இது எந்த 2 × 2 அணிக்கும் உரிய குறியீட்டு முற்றொருமை. கழித்த பின் மூலைவிட்டமல்லாத உறுப்புகள் பூச்சியமாக வேண்டும்." },
    plan: { en: "Compute A² and the scalar product (a + d)A. Subtract entrywise and factor the remaining common diagonal entry.", ta: "A வர்க்கத்தையும் மாறிலிப் பெருக்கல் (a + d)A-யையும் கணக்கிடுக. உறுப்புவாரியாகக் கழித்து மீதமுள்ள பொது மூலைவிட்ட உறுப்பைக் காரணிப்படுத்துக." },
    verify: { en: "The off-diagonal terms from the square are b(a + d) and c(a + d), exactly the same as in the scalar product. Subtracting leaves both diagonal terms equal to bc − ad.", ta: "வர்க்க அணியின் மூலைவிட்டமல்லாத உறுப்புகள் b(a + d), c(a + d). இவையே மாறிலிப் பெருக்கலிலும் உள்ளன. கழித்தபின் இரு மூலைவிட்ட உறுப்புகளும் bc − ad." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Write both symbolic matrices before subtracting.", "ta": "கழிக்கும் முன் இரு குறியீட்டு அணிகளையும் எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q12': {
    understand: { en: "AB is a 2 × 2 product. When transposing a product, the individual transposes appear in reverse order.", ta: "AB என்பது 2 × 2 பெருக்கல். ஒரு பெருக்கலை நிரைநிரல் மாற்றும்போது தனித்தனி மாற்ற அணிகள் எதிர் வரிசையில் வரும்." },
    plan: { en: "Calculate AB and transpose it. Separately transpose B and A and multiply them in that order.", ta: "AB-ஐக் கணக்கிட்டு நிரைநிரல் மாற்றுக. தனியே B, A அணிகளை மாற்றி அதே வரிசையில் பெருக்குக." },
    verify: { en: "The upper-right entry after transposing AB is the original lower-left entry 1 + 2 + 40 = 43. The separate reversed product gives the same entry.", ta: "AB-ஐ மாற்றியபின் மேல் வலது உறுப்பு தொடக்கக் கீழ் இடது உறுப்பு 1 + 2 + 40 = 43. தனி எதிர் வரிசைப் பெருக்கலும் அதே உறுப்பைத் தருகிறது." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 3, "title": {"en": "Compute the product and transpose it.", "ta": "பெருக்கலைக் கணக்கிட்டு நிரைநிரல் மாற்றுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-19-q13': {
    understand: { en: "The constant term 7I means seven times the identity, and the result should be the 2 × 2 zero matrix.", ta: "மாறிலி உறுப்பு 7I என்பது அலகு அணியின் ஏழு மடங்கு. முடிவு 2 × 2 பூச்சிய அணியாக இருக்க வேண்டும்." },
    plan: { en: "Compute the square, the scalar multiple and the scaled identity. Combine their four corresponding entries.", ta: "வர்க்கம், மாறிலிப் பெருக்கல், அலகு அணியின் ஏழு மடங்கு ஆகியவற்றைக் கணக்கிடுக. அவற்றின் நான்கு பொருந்தும் உறுப்புகளை இணைக்கவும்." },
    verify: { en: "The diagonal checks are 8 − 15 + 7 = 0 and 3 − 10 + 7 = 0. The matching off-diagonal terms subtract to zero.", ta: "மூலைவிட்டச் சரிபார்ப்புகள் 8 − 15 + 7 = 0, 3 − 10 + 7 = 0. மற்ற பொருந்தும் உறுப்புகளைக் கழித்தாலும் பூச்சியம்." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 3, "title": {"en": "Calculate the three matrices in the polynomial.", "ta": "அணிப் பல்லுறுப்புக்கோவையின் மூன்று அணிகளையும் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  }
  });
  const matrixOrder = (rows, inner, columns) => ({
    understand: bilingual(
      `A has ${rows} rows and ${inner} columns. B has ${inner} rows and ${columns} columns. The inside counts agree.`,
      `A-க்கு ${rows} நிரைகள், ${inner} நிரல்கள். B-க்கு ${inner} நிரைகள், ${columns} நிரல்கள். உட்பரிமாண எண்ணிக்கைகள் சமம்.`
    ),
    plan: bilingual(
      "Verify the inner dimensions, then take the outer dimensions in order: the rows of A and columns of B.",
      "உட்பரிமாணங்களைச் சரிபார்த்துப் பின்னர் வெளிப்பரிமாணங்களை வரிசையில் எடுக்கவும்: A-வின் நிரைகள், B-யின் நிரல்கள்."
    ),
    verify: bilingual(
      `Each of the ${rows} rows of A contributes one output entry for each of the ${columns} columns of B, so the shape is ${rows} × ${columns}.`,
      `A-வின் ${rows} நிரைகளில் ஒவ்வொன்றும் B-யின் ${columns} நிரல்களில் ஒவ்வொன்றுக்கும் ஓர் உறுப்பு தருகிறது. எனவே வரிசை ${rows} × ${columns}.`
    ),
    stages: [
      stage([0], 1, "Check the inner dimension", "உட்பரிமாணத்தைச் சரிபார்க்கவும்"),
      stage([1], 1, "Read the order of the result", "பெருக்கல் அணியின் வரிசையைக் காண்க")
    ]
  });

  Object.assign(window.TriggleG10SocratesChapter3, {
    'c10-3-ex3-19-q1-i': matrixOrder(3, 3, 3),
    'c10-3-ex3-19-q1-ii': matrixOrder(4, 3, 2),
    'c10-3-ex3-19-q1-iii': matrixOrder(4, 2, 2),
    'c10-3-ex3-19-q1-iv': matrixOrder(4, 5, 1),
    'c10-3-ex3-19-q1-v': matrixOrder(1, 1, 3)
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
  'c10-3-ex3-18-q1-i': {
    understand: { en: "A and B have equal order, so each entry has a partner in the same position.", ta: "A, B இரண்டும் ஒரே வரிசை உடையவை. எனவே ஒவ்வொரு உறுப்புக்கும் அதே இடத்தில் இணை உறுப்பு உள்ளது." },
    plan: { en: "Add corresponding entries twice with the order reversed. Match the resulting arrays.", ta: "பொருந்தும் உறுப்புகளை இரு முறையும் எதிர் வரிசையில் கூட்டுக. கிடைக்கும் அணிகளைப் பொருத்துக." },
    verify: { en: "The bottom-right entry is −3 + 0 in one order and 0 − 3 in the other. Both give −3, as addition of numbers is commutative.", ta: "கீழ் வலது உறுப்பு ஒரு வரிசையில் −3 + 0, மற்றொன்றில் 0 − 3. எண் கூட்டலின் பரிமாற்றுப் பண்பால் இரண்டும் −3." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Compute the sum A + B first.", "ta": "முதலில் A + B கூடுதலைக் கணக்கிடுக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-3-ex3-18-q1-ii': {
    understand: { en: "The additive inverse has the same shape as A. Its entries have signs reversed individually.", ta: "கூட்டல் நேர்மாறுக்கு A-வின் அதே வடிவம் உள்ளது. ஒவ்வொரு உறுப்பின் குறியும் தனித்தனியாக மாறும்." },
    plan: { en: "Write −A and add it to A in either order. The zero matrix must have three rows and two columns.", ta: "−A-ஐ எழுதி எந்த வரிசையிலும் A உடன் கூட்டுக. பூச்சிய அணிக்கு மூன்று நிரைகளும் இரண்டு நிரல்களும் வேண்டும்." },
    verify: { en: "The entry −3 is paired with +3 and the entry 9 is paired with −9. Every such pair cancels.", ta: "−3 உறுப்பு +3 உடனும் 9 உறுப்பு −9 உடனும் இணைகின்றது. இத்தகைய ஒவ்வொரு சோடியின் கூடுதலும் பூச்சியம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Reverse the signs of every entry in A.", "ta": "A-வின் எல்லா உறுப்புகளின் குறிகளையும் மாற்றுக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-3-ex3-18-q2': {
    understand: { en: "All three matrices have order 3 × 3. The order of the addends stays as A, B, C while their grouping changes.", ta: "மூன்று அணிகளும் 3 × 3 வரிசை உடையவை. அடைப்புக்குறி மாறினாலும் கூட்டுறுப்புகளின் வரிசை A, B, C எனவே இருக்கும்." },
    plan: { en: "Evaluate the inner sum first in each expression. Then add the remaining matrix and compare corresponding entries.", ta: "ஒவ்வொரு கோவையிலும் உள்ளிருக்கும் கூடுதலை முதலில் கணக்கிடுக. மீதி அணியைக் கூட்டிப் பொருந்தும் உறுப்புகளை ஒப்பிடுக." },
    verify: { en: "The lower-left entry is 1 + (−7 + 2) or (1 − 7) + 2, both −4. Grouping does not affect any numerical entry sum.", ta: "கீழ் இடது உறுப்பு 1 + (−7 + 2) அல்லது (1 − 7) + 2. இரண்டும் −4. குழுவாக்கம் எந்த உறுப்பு கூடுதலையும் மாற்றாது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Compute the left grouping B + C first.", "ta": "இடப்பக்கத்தில் முதலில் B + C-ஐக் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-18-q3': {
    understand: { en: "The two equations have matching 2 × 2 shapes. Entrywise addition cancels Y, and subtraction of the equations cancels X.", ta: "இரு சமன்பாடுகளும் பொருந்தும் 2 × 2 வடிவம் உடையவை. உறுப்புவாரியாகக் கூட்டினால் Y நீங்கும். சமன்பாடுகளைக் கழித்தால் X நீங்கும்." },
    plan: { en: "Add the given matrices for 2X and subtract the second from the first for 2Y. Halve each entry of the results.", ta: "2X-க்கு கொடுத்த அணிகளைக் கூட்டுக. 2Y-க்கு முதலிலிருந்து இரண்டாவதைக் கழிக்கவும். கிடைக்கும் ஒவ்வொரு உறுப்பையும் பாதியாக்குக." },
    verify: { en: "The lower-right entries of X and Y are 9/2 and 1/2. Their sum is 5 and their difference is 4, matching that position in the original equations.", ta: "X, Y-ன் கீழ் வலது உறுப்புகள் 9/2, 1/2. அவற்றின் கூடுதல் 5, வேறுபாடு 4. தொடக்கச் சமன்பாடுகளின் அதே இடத்துடன் பொருந்துகின்றன." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Add the equations and isolate X.", "ta": "சமன்பாடுகளைக் கூட்டி X-ஐத் தனிமைப்படுத்துக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-18-q4-i': {
    understand: { en: "The factor 5 applies to every entry of A. Subtract the resulting matrix from B entry by entry.", ta: "5 என்ற காரணி A-வின் ஒவ்வொரு உறுப்புக்கும் பொருந்தும். கிடைக்கும் அணியை B-லிருந்து உறுப்புவாரியாகக் கழிக்கவும்." },
    plan: { en: "Form 5A, then subtract each scaled entry from its B entry at the same row and column.", ta: "5A-ஐ உருவாக்கிப் பொருந்தும் நிரை, நிரலில் உள்ள B உறுப்பிலிருந்து பெருக்கிய உறுப்பைக் கழிக்கவும்." },
    verify: { en: "Adding 5A back to the result restores B. For example −39 + 40 = 1 at the lower left.", ta: "முடிவுடன் 5A-ஐ மீண்டும் கூட்டினால் B கிடைக்கும். எடுத்துக்காட்டாக கீழ் இடதில் −39 + 40 = 1." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Calculate the scaled matrix 5A.", "ta": "5A என்ற பெருக்கிய அணியைக் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-18-q4-ii': {
    understand: { en: "The two scalar factors differ. Both scaled matrices remain 2 × 3 and can be subtracted entrywise.", ta: "இரு மாறிலிக் காரணிகள் வேறு. பெருக்கிய இரு அணிகளும் 2 × 3 வரிசையிலேயே உள்ளன. உறுப்புவாரியாகக் கழிக்கலாம்." },
    plan: { en: "Calculate 3A and 9B separately, then subtract in the printed order.", ta: "3A, 9B ஆகியவற்றைத் தனியே கணக்கிட்டுக் கொடுத்த வரிசையில் கழிக்கவும்." },
    verify: { en: "Factoring 3 gives 3(A − 3B). In the lower-right position this yields 3(7 − 27) = −60, matching the direct calculation.", ta: "3-ஐக் காரணியாக எடுத்தால் 3(A − 3B). கீழ் வலது இடத்தில் 3(7 − 27) = −60. இது நேரடிக் கணக்குடன் பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Scale both matrices before subtracting.", "ta": "கழிப்பதற்கு முன் இரு அணிகளையும் பெருக்குக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-18-q5-i': {
    understand: { en: "Equal matrices have equal entries in corresponding positions. One entry fixes x alone, so use it first.", ta: "சம அணிகளின் பொருந்தும் இடங்களில் உறுப்புகள் சமம். ஓர் உறுப்பு x-ஐ மட்டும் நிர்ணயிக்கிறது. அதை முதலில் பயன்படுத்துக." },
    plan: { en: "Compare all four positions. Derive x, then z and y, and check the remaining equation.", ta: "நான்கு இடங்களையும் ஒப்பிடுக. x, பின்னர் z, y ஆகியவற்றைக் கண்டு மீதிச் சமன்பாட்டைச் சரிபார்க்கவும்." },
    verify: { en: "With (4, −10, 12), the entries become 1, 0, 1, 6 in that order, reproducing the target matrix.", ta: "(4, −10, 12) எனில் உறுப்புகள் வரிசையில் 1, 0, 1, 6. கேட்ட அணி மீண்டும் கிடைக்கிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Equate corresponding entries.", "ta": "பொருந்தும் உறுப்புகளைச் சமப்படுத்துக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-18-q5-ii': {
    understand: { en: "Both addends are one-row matrices. The last position involves only z after addition.", ta: "இரு கூட்டுறுப்புகளும் ஓர் நிரை அணிகள். கூட்டியபின் கடைசி இடத்தில் z மட்டும் உள்ளது." },
    plan: { en: "Match each position of the sum to the target. Solve from the last position to the first.", ta: "கூடுதலின் ஒவ்வொரு இடத்தையும் இலக்கு அணியுடன் பொருத்துக. கடைசியிலிருந்து முதல்வரை தீர்க்கவும்." },
    verify: { en: "With x = −10, y = 14, z = 10 the three sums are −10 + 14, 14 − 10 + 4 and 10 + 6, giving 4, 8, 16.", ta: "x = −10, y = 14, z = 10 எனில் மூன்று கூடுதல்கள் −10 + 14, 14 − 10 + 4, 10 + 6. விடைகள் 4, 8, 16." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use the last entry to obtain a one-variable equation.", "ta": "கடைசி உறுப்பால் ஒரு மாறிச் சமன்பாட்டைப் பெறுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-18-q6': {
    understand: { en: "The column equality yields two scalar equations. Their coefficients can be simplified separately without changing the solution.", ta: "நிரல் அணிச் சமம் இரு தனிச் சமன்பாடுகளைத் தருகிறது. தீர்வை மாற்றாமல் அவற்றின் கெழுக்களைத் தனியாகச் சுருக்கலாம்." },
    plan: { en: "Equate both entries, divide each equation by its common coefficient and add to eliminate y.", ta: "இரு உறுப்புகளையும் சமப்படுத்துக. ஒவ்வொரு சமன்பாட்டையும் அதன் பொதுக் கெழுவால் வகுத்து, y-ஐ நீக்கக் கூட்டுக." },
    verify: { en: "For x = 4 and y = 6, the top entry is 16 − 12 = 4 and the bottom is −12 + 18 = 6.", ta: "x = 4, y = 6 எனில் மேல் உறுப்பு 16 − 12 = 4; கீழ் உறுப்பு −12 + 18 = 6." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the two entry equations and eliminate y.", "ta": "இரு உறுப்புச் சமன்பாடுகளையும் எழுதி y-ஐ நீக்குக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-18-q7': {
    understand: { en: "Equality of all four entries is required. The top-right position gives a single linear equation for x.", ta: "நான்கு உறுப்புகளும் சமமாக வேண்டும். மேல் வலது இடம் x-க்கு ஒரு நேரியல் சமன்பாட்டைத் தருகிறது." },
    plan: { en: "Use the top-right entry to obtain x. Check the three other entries with the result.", ta: "மேல் வலது உறுப்பால் x-ஐக் காண்க. முடிவை மற்ற மூன்று உறுப்புகளில் சரிபார்க்கவும்." },
    verify: { en: "With x = 4 the two sides both have rows (48,48) and (20,48). The candidate meets the nonzero condition.", ta: "x = 4 எனில் இரு பக்கங்களிலும் (48,48), (20,48) நிரைகள் உள்ளன. மதிப்பு பூச்சியமற்றது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Compare the top-right entries to find x.", "ta": "x-ஐக் காண மேல் வலது உறுப்புகளை ஒப்பிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-18-q8': {
    understand: { en: "The upper equation contains only x and the lower one only y. Every root of the first can pair with every root of the second.", ta: "மேல் சமன்பாட்டில் x மட்டும்; கீழ் சமன்பாட்டில் y மட்டும். முதலின் ஒவ்வொரு மூலமும் இரண்டாவதின் ஒவ்வொரு மூலத்துடன் இணையலாம்." },
    plan: { en: "Move each entry to its own quadratic equation, factor both and form the ordered pairs of compatible roots.", ta: "ஒவ்வொரு உறுப்புக்கும் தனி இருபடிச் சமன்பாட்டை அமைத்துக் காரணிப்படுத்துக. பொருந்தும் மூலங்களின் வரிசை இணைகளை உருவாக்குக." },
    verify: { en: "Both x values produce x squared minus 4x = 5. Both y values produce y squared minus 2y = 8. There are four combinations because the two tests are independent.", ta: "இரு x மதிப்புகளும் x வர்க்கம் கழித்தல் 4x = 5 தருகின்றன. இரு y மதிப்புகளும் y வர்க்கம் கழித்தல் 2y = 8 தருகின்றன. இரு சோதனைகளும் தனித்தனி என்பதால் நான்கு இணைகள் உள்ளன." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Turn the matrix equality into two independent quadratics.", "ta": "அணிச் சமத்தை இரண்டு தனித்தனி இருபடிச் சமன்பாடுகளாக மாற்றுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
    "c10-3-ex3-12-q1": {
      "understand": {
        "en": "The reciprocal 1/x is defined only for x ≠ 0.",
        "ta": "x ≠ 0 எனில் மட்டுமே தலைகீழி 1/x வரையறுக்கப்படுகிறது."
      },
      "plan": {
        "en": "Multiply the given difference equation by 5x and factor the quadratic.",
        "ta": "கொடுத்த வித்தியாசச் சமன்பாட்டை 5x-ஆல் பெருக்கி, இருபடிக் கோவையைக் காரணிப்படுத்துக."
      },
      "verify": {
        "en": "Both 5 − 1/5 and −1/5 − (−5) give 24/5.",
        "ta": "5 − 1/5, −1/5 − (−5) ஆகிய இரண்டும் 24/5 தருகின்றன."
      },
      "historicalMarks": 2,
      "stages": [
        {
          "indexes": [
            0,
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2,
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-12-q2": {
      "understand": {
        "en": "The path adds w metres at each end of each dimension.",
        "ta": "தோட்டத்தின் ஒவ்வொரு பரிமாணத்திலும் இரு முனைகளில் தலா w மீ கூடுகிறது."
      },
      "plan": {
        "en": "Set the product of the outside dimensions equal to 285 m² and solve for a positive width.",
        "ta": "வெளிப்புறப் பரிமாணங்களின் பெருக்கலை 285 ச.மீ எனச் சமப்படுத்தி, மிகை அகலத்தைக் காண்க."
      },
      "verify": {
        "en": "With 1.5 m on each side, the outside rectangle is 15 m by 19 m and its area is 285 m².",
        "ta": "ஒவ்வொரு பக்கத்திலும் 1.5 மீ சேர்க்க வெளிச் செவ்வகம் 15 மீ × 19 மீ ஆகும். அதன் பரப்பு 285 ச.மீ."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-12-q3": {
      "understand": {
        "en": "Both journeys cover 90 km. The faster journey takes half an hour less.",
        "ta": "இரு பயணங்களும் 90 கி.மீ தொலைவைக் கடக்கின்றன. வேகம் கூடும்போது அரை மணி நேரம் குறைகிறது."
      },
      "plan": {
        "en": "Write both times as distance divided by speed and set their difference equal to 1/2 hour.",
        "ta": "தொலைவை வேகத்தால் வகுத்து இரு நேரங்களையும் எழுதுக. அவற்றின் வித்தியாசத்தை 1/2 மணி என அமைக்கவும்."
      },
      "verify": {
        "en": "At 45 and 60 km/h, the journey takes 2 and 1.5 hours respectively.",
        "ta": "45, 60 கி.மீ/மணி வேகங்களில் பயண நேரங்கள் முறையே 2 மணி, 1.5 மணி."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-12-q4": {
      "understand": {
        "en": "If the sister’s age is x, the girl’s age is 2x. Both ages increase by five years.",
        "ta": "சகோதரியின் வயது x எனில் பெண்ணின் வயது 2x. இருவரின் வயதும் ஐந்து ஆண்டுகள் கூடும்."
      },
      "plan": {
        "en": "Multiply the two future ages and equate the product to 375. Keep the positive age.",
        "ta": "எதிர்கால வயதுகளின் பெருக்கலை 375 என அமைத்து, மிகை வயதைத் தேர்ந்தெடுக்கவும்."
      },
      "verify": {
        "en": "The current ages 10 and 20 become 15 and 25, whose product is 375.",
        "ta": "இப்போதைய 10, 20 வயதுகள் 15, 25 ஆகும். அவற்றின் பெருக்கற்பலன் 375."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-12-q5": {
      "understand": {
        "en": "The two gates mark the endpoints of a diameter, so the pole on the circle gives a right angle.",
        "ta": "வாயில்கள் விட்டத்தின் முனைகள். வட்டத்தில் கம்பம் அமைக்கும் புள்ளியில் அவை செங்கோணத்தை ஏற்படுத்துகின்றன."
      },
      "plan": {
        "en": "Let the shorter pole-to-gate distance be x. Use x + 4 and the 20 m hypotenuse in Pythagoras’ theorem.",
        "ta": "கம்பத்திலிருந்து அருகிலுள்ள வாயிலின் தொலைவை x என்க. மற்றொரு தொலைவு x + 4, கர்ணம் 20 மீ ஆகியவற்றைப் பிதாகரஸ் தேற்றத்தில் பயன்படுத்துக."
      },
      "verify": {
        "en": "The two lengths differ by 4 m and 12² + 16² = 20², so a right triangle with those sides can be placed on the diameter.",
        "ta": "தொலைவுகளின் வித்தியாசம் 4 மீ. 12² + 16² = 20² என்பதால் இந்தப் பக்கங்களுடன் விட்டத்தை அடிப்படையாகக் கொண்ட செங்கோண முக்கோணத்தை அமைக்க முடியும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-12-q6": {
      "understand": {
        "en": "Choose x as the nonnegative square root of half the original group. The eight ninths are taken from the original total.",
        "ta": "மொத்தத் தேனீக்களின் பாதியின் வர்க்கமூலமாகக் குறையற்ற x-ஐத் தேர்ந்தெடுக்கவும். ஒன்பதில் எட்டுப் பங்கு தொடக்க மொத்தத்தில் கணக்கிடப்படுகிறது."
      },
      "plan": {
        "en": "Add x, eight ninths of 2x², and the two remaining bees. Set their sum equal to 2x².",
        "ta": "x, 2x²-இன் ஒன்பதில் எட்டுப் பங்கு, எஞ்சிய இரண்டு தேனீக்கள் ஆகியவற்றின் கூடுதலை 2x² என அமைக்கவும்."
      },
      "verify": {
        "en": "Of 72 bees, the square root of half is 6 and eight ninths is 64, leaving 72 − 6 − 64 = 2.",
        "ta": "72 தேனீக்களில் பாதியின் வர்க்கமூலம் 6, ஒன்பதில் எட்டுப் பங்கு 64. எஞ்சுவது 72 − 6 − 64 = 2."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-12-q7": {
      "understand": {
        "en": "Use a point on the straight segment between the galleries and the textbook model of equally strong singers.",
        "ta": "அரங்குகளை இணைக்கும் நேர்க்கோட்டுத் துண்டில் ஒரு இடத்தைக் கொள்ளவும். எல்லாப் பாடகர்களின் தனித்தனி ஒலி வலிமையும் சமம் என்ற பாடநூல் மாதிரியைப் பயன்படுத்துக."
      },
      "plan": {
        "en": "Set the inverse-square intensities from 4 and 9 singers equal, with distances x and 70 − x.",
        "ta": "4 மற்றும் 9 பாடகர்களுக்கான ஒலிச் செறிவுகள் சமம் என அமைக்கவும். தொலைவுகள் x, 70 − x. ஒலிச் செறிவு தொலைவின் வர்க்கத்திற்கு எதிர் மாறுபாட்டில் உள்ளது."
      },
      "verify": {
        "en": "The two distances add to 70 m, and 4/28² = 9/42² = 1/196 in the model.",
        "ta": "இரு தொலைவுகளின் கூடுதல் 70 மீ. இம்மாதிரியில் 4/28² = 9/42² = 1/196."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-12-q8": {
      "understand": {
        "en": "The inner square loses w metres on each side, so its side length is 10 − 2w.",
        "ta": "உட்சதுரத்தின் இரு முனைகளிலும் தலா w மீ குறைவதால் அதன் பக்க அளவு 10 − 2w."
      },
      "plan": {
        "en": "Find the bed and path areas, multiply by their separate rates, and solve the total-cost equation with 0 < w < 5.",
        "ta": "மலர் மேடை, பாதை ஆகியவற்றின் பரப்புகளைக் கண்டு அவற்றுக்குரிய கட்டணங்களால் பெருக்குக. 0 < w < 5 என்ற கட்டுப்பாட்டுடன் மொத்தச் செலவுச் சமன்பாட்டைத் தீர்க்கவும்."
      },
      "verify": {
        "en": "A 2 m path leaves a 6 m square. The cost is 3 × 36 + 4 × 64 = ₹364.",
        "ta": "2 மீ பாதை அமைத்தால் 6 மீ பக்கமுள்ள சதுரம் எஞ்சும். செலவு 3 × 36 + 4 × 64 = ₹364."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-12-q9": {
      "understand": {
        "en": "The two legs add to 31 cm after subtracting the 25 cm hypotenuse from the perimeter.",
        "ta": "சுற்றளவிலிருந்து 25 செ.மீ கர்ணத்தைக் கழித்தால் இரு செங்குத்துப் பக்கங்களின் கூடுதல் 31 செ.மீ."
      },
      "plan": {
        "en": "Express one leg in terms of the other and apply Pythagoras’ theorem. The two quadratic solutions give the two legs.",
        "ta": "ஒரு செங்குத்துப் பக்கத்தை மற்றொன்றின் வாயிலாக எழுதி பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துக. இருபடிச் சமன்பாட்டின் இரு தீர்வுகளும் இரு பக்கங்களைக் குறிக்கின்றன."
      },
      "verify": {
        "en": "7 + 24 + 25 = 56 and 7² + 24² = 25². The smaller leg is 7 cm.",
        "ta": "7 + 24 + 25 = 56, 7² + 24² = 25². சிறிய செங்குத்துப் பக்கம் 7 செ.மீ."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
    "c10-3-ex3-13-q1-i": {
      "understand": {
        "en": "The question asks for the nature of the roots. Read the coefficients of the square, linear and constant terms.",
        "ta": "கேள்வி மூலங்களின் தன்மையைக் கேட்கிறது. வர்க்க உறுப்பு, நேரியல் உறுப்பு, மாறிலி உறுப்பு ஆகியவற்றின் கெழுக்களை அறிக."
      },
      "plan": {
        "en": "Calculate the discriminant B² − 4AC and classify the roots by its sign.",
        "ta": "தன்மைகாட்டி B² − 4AC-ஐக் கணக்கிட்டு, அதன் குறியால் மூலங்களின் தன்மையைத் தீர்மானிக்கவும்."
      },
      "verify": {
        "en": "The polynomial factors as (3x + 1)(5x + 2). The roots −1/3 and −2/5 are real and distinct.",
        "ta": "கோவையின் காரணிகள் (3x + 1)(5x + 2). −1/3, −2/5 ஆகியவை வெவ்வேறு மெய் மூலங்கள்."
      },
      "historicalMarks": 2,
      "stages": [
        {
          "indexes": [
            0,
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-13-q1-ii": {
      "understand": {
        "en": "The question asks for the nature of the roots. Read the coefficients of the square, linear and constant terms.",
        "ta": "கேள்வி மூலங்களின் தன்மையைக் கேட்கிறது. வர்க்க உறுப்பு, நேரியல் உறுப்பு, மாறிலி உறுப்பு ஆகியவற்றின் கெழுக்களை அறிக."
      },
      "plan": {
        "en": "Calculate the discriminant B² − 4AC and classify the roots by its sign.",
        "ta": "தன்மைகாட்டி B² − 4AC-ஐக் கணக்கிட்டு, அதன் குறியால் மூலங்களின் தன்மையைத் தீர்மானிக்கவும்."
      },
      "verify": {
        "en": "Completing the square gives (x − 1/2)² = 5/4, which gives two different real values.",
        "ta": "முழு வர்க்கமாக்கினால் (x − 1/2)² = 5/4. இதிலிருந்து வெவ்வேறு இரண்டு மெய் மதிப்புகள் கிடைக்கும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-13-q1-iii": {
      "understand": {
        "en": "The question asks for the nature of the roots. Read the coefficients of the square, linear and constant terms.",
        "ta": "கேள்வி மூலங்களின் தன்மையைக் கேட்கிறது. வர்க்க உறுப்பு, நேரியல் உறுப்பு, மாறிலி உறுப்பு ஆகியவற்றின் கெழுக்களை அறிக."
      },
      "plan": {
        "en": "Calculate the discriminant B² − 4AC and classify the roots by its sign.",
        "ta": "தன்மைகாட்டி B² − 4AC-ஐக் கணக்கிட்டு, அதன் குறியால் மூலங்களின் தன்மையைத் தீர்மானிக்கவும்."
      },
      "verify": {
        "en": "The discriminant is −15, so the square root required in the quadratic formula is outside the real numbers.",
        "ta": "தன்மைகாட்டி −15. எனவே இருபடிச் சூத்திரத்தில் தேவைப்படும் வர்க்கமூலம் மெய்யெண் அல்ல."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-13-q1-iv": {
      "understand": {
        "en": "The question asks for the nature of the roots. Read the coefficients of the square, linear and constant terms.",
        "ta": "கேள்வி மூலங்களின் தன்மையைக் கேட்கிறது. வர்க்க உறுப்பு, நேரியல் உறுப்பு, மாறிலி உறுப்பு ஆகியவற்றின் கெழுக்களை அறிக."
      },
      "plan": {
        "en": "Calculate the discriminant B² − 4AC and classify the roots by its sign.",
        "ta": "தன்மைகாட்டி B² − 4AC-ஐக் கணக்கிட்டு, அதன் குறியால் மூலங்களின் தன்மையைத் தீர்மானிக்கவும்."
      },
      "verify": {
        "en": "The polynomial is (3y − √2)², which vanishes at the repeated root √2/3.",
        "ta": "கோவை (3y − √2)² ஆகும். √2/3 என்ற இரட்டை மூலத்தில் அது பூச்சியமாகும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-13-q1-v": {
      "understand": {
        "en": "The question asks for the nature of the roots. Read the coefficients of the square, linear and constant terms.",
        "ta": "கேள்வி மூலங்களின் தன்மையைக் கேட்கிறது. வர்க்க உறுப்பு, நேரியல் உறுப்பு, மாறிலி உறுப்பு ஆகியவற்றின் கெழுக்களை அறிக."
      },
      "plan": {
        "en": "Calculate the discriminant B² − 4AC and classify the roots by its sign.",
        "ta": "தன்மைகாட்டி B² − 4AC-ஐக் கணக்கிட்டு, அதன் குறியால் மூலங்களின் தன்மையைத் தீர்மானிக்கவும்."
      },
      "verify": {
        "en": "The polynomial is (3abx − 4cd)². The nonzero a and b give the single repeated root 4cd/(3ab).",
        "ta": "கோவை (3abx − 4cd)². a, b பூச்சியமல்ல என்பதால் 4cd/(3ab) என்ற இரட்டை மூலம் கிடைக்கிறது."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-13-q2-i": {
      derivations: {
        0: {...bilingual('Exclude the linear case.', 'நேரியல் நிலையை விலக்குக.'),
            math: display('k=\\dfrac65:\\quad \\dfrac{12}5x+1=0','k = 6/5 gives (12/5)x + 1 = 0')},
        3: equalRoots('2','3','Δ signs +, 0, −, 0, +. Include 2 and 3.')
      },
      working: {
        2: {...bilingual('Divide by four and factor.', 'நான்கால் வகுத்துக் காரணிப்படுத்துக.'),
          math: display('\\small\\begin{array}{l|l}k^2-5k+6=0&\\scriptstyle(-2)(-3)=6\\\\(k-2)(k-3)=0&\\scriptstyle-2-3=-5\\end{array}',
            'k² − 5k + 6 = (k − 2)(k − 3) = 0. Product 6, sum −5.')}
      },
      "understand": {
        "en": "The leading coefficient depends on k. It must remain nonzero for a quadratic equation.",
        "ta": "இருபடிக் கெழு k-ஐப் பொறுத்தது. சமன்பாடு இருபடியாக இருக்க அக்கெழு பூச்சியமல்லாமல் இருக்க வேண்டும்."
      },
      "plan": {
        "en": "Set the discriminant to zero, factor the resulting equation in k, and test the leading coefficient at each value.",
        "ta": "தன்மைகாட்டியைப் பூச்சியமாக்கி, k-இல் கிடைக்கும் சமன்பாட்டைக் காரணிப்படுத்துக. ஒவ்வொரு மதிப்பிலும் இருபடிக் கெழுவைச் சரிபார்க்கவும்."
      },
      "verify": {
        "en": "At k = 2 the polynomial is (2x + 1)². At k = 3 it is (3x + 1)².",
        "ta": "k = 2 எனில் கோவை (2x + 1)². k = 3 எனில் கோவை (3x + 1)²."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-13-q2-ii": {
      derivations: {
        0: {...bilingual('Exclude the linear case.', 'நேரியல் நிலையை விலக்குக.'),
            math: display('k=0:\\quad 2x+16=0','k = 0 gives 2x + 16 = 0')},
        3: equalRoots('\\frac19','1','Δ signs +, 0, −, 0, +. Include 1/9 and 1.')
      },
      working: {
        2: {...bilingual('Divide by four, split the middle term and group.', 'நான்கால் வகுத்து நடு உறுப்பைப் பிரித்துத் தொகுக்க.'),
          math: display('\\small\\begin{gathered}\\begin{array}{l|l}9k^2-10k+1=0&\\scriptstyle(-9)(-1)=9\\\\9k^2-9k-k+1=0&\\scriptstyle-9-1=-10\\end{array}\\\\9k(k-1)-(k-1)=0\\\\(9k-1)(k-1)=0\\end{gathered}',
            '9k² − 10k + 1 = 9k² − 9k − k + 1 = 9k(k − 1) − (k − 1) = (9k − 1)(k − 1) = 0. Product 9, sum −10.')},
        3: {...bilingual('Set each factor equal to zero.', 'ஒவ்வொரு காரணியையும் பூச்சியத்திற்குச் சமமாக்குக.'),
          math: display('k=\\dfrac19,\\ 1','k = 1/9 or 1.')}
      },
      "understand": {
        "en": "The leading coefficient depends on k. It must remain nonzero for a quadratic equation.",
        "ta": "இருபடிக் கெழு k-ஐப் பொறுத்தது. சமன்பாடு இருபடியாக இருக்க அக்கெழு பூச்சியமல்லாமல் இருக்க வேண்டும்."
      },
      "plan": {
        "en": "Set the discriminant to zero, factor the resulting equation in k, and test the leading coefficient at each value.",
        "ta": "தன்மைகாட்டியைப் பூச்சியமாக்கி, k-இல் கிடைக்கும் சமன்பாட்டைக் காரணிப்படுத்துக. ஒவ்வொரு மதிப்பிலும் இருபடிக் கெழுவைச் சரிபார்க்கவும்."
      },
      "verify": {
        "en": "At k = 1 the polynomial is (x + 4)². At k = 1/9 it is (x/3 + 4)².",
        "ta": "k = 1 எனில் கோவை (x + 4)². k = 1/9 எனில் கோவை (x/3 + 4)²."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-13-q3": {
      "understand": {
        "en": "Equal roots of the stated quadratic force a zero discriminant. The order in the claimed progression is b, a, c.",
        "ta": "கொடுத்த இருபடிச் சமன்பாட்டில் சம மூலங்கள் இருப்பதால் தன்மைகாட்டி பூச்சியம். கூட்டுத் தொடர்வரிசையில் உறுப்புகளின் வரிசை b, a, c."
      },
      "plan": {
        "en": "Expand the discriminant as a perfect square. Use its zero value to relate the differences a − b and c − a.",
        "ta": "தன்மைகாட்டியை முழு வர்க்கமாக எழுதுக. அது பூச்சியம் என்பதிலிருந்து a − b, c − a வேறுபாடுகளைத் தொடர்புபடுத்துக."
      },
      "verify": {
        "en": "The resulting condition b + c = 2a makes both consecutive differences equal. With this relation the quadratic is (a − b)(x − 1)².",
        "ta": "b + c = 2a என்பதிலிருந்து அடுத்தடுத்த இரு வேறுபாடுகளும் சமம். இத்தொடர்பைப் பிரதியிட்டால் இருபடிக் கோவை (a − b)(x − 1)² ஆகிறது."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-13-q4": {
      "understand": {
        "en": "Check whether the equation remains quadratic before applying the discriminant test.",
        "ta": "தன்மைகாட்டியைப் பயன்படுத்தும் முன் சமன்பாடு இருபடியாக உள்ளதா எனச் சரிபார்க்கவும்."
      },
      "plan": {
        "en": "For a ≠ b, express the discriminant as a sum of squares. For a = b, substitute directly into the original equation.",
        "ta": "a ≠ b எனில் தன்மைகாட்டியை வர்க்கங்களின் கூடுதலாக எழுதுக. a = b எனில் மூலச் சமன்பாட்டில் நேரடியாகப் பிரதியிடுக."
      },
      "verify": {
        "en": "When a ≠ b, the term 36(a − b)² is positive. At a = b the equation is −12ax = 0, with only x = 0 if a ≠ 0 and every real x if a = 0.",
        "ta": "a ≠ b எனில் 36(a − b)² மிகையாகும். a = b எனில் −12ax = 0. a ≠ 0 என்றால் x = 0 மட்டுமே தீர்வு. a = 0 என்றால் எல்லா மெய்யெண்களும் தீர்வுகள்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2,
            3
          ],
          "marks": 1
        },
        {
          "indexes": [
            4
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-13-q5": {
      "understand": {
        "en": "The premise gives a zero discriminant for the quadratic with leading coefficient c² − ab.",
        "ta": "c² − ab என்ற இருபடிக் கெழுவுள்ள சமன்பாட்டிற்கு, கொடுத்த நிபந்தனையால் தன்மைகாட்டி பூச்சியமாகிறது."
      },
      "plan": {
        "en": "Expand the discriminant after dividing by 4 and factor the resulting expression without dividing by a.",
        "ta": "தன்மைகாட்டியை 4-ஆல் வகுத்து விரிக்கவும். கிடைக்கும் கோவையில் a-ஐப் பொதுக் காரணியாக எடுக்கவும்."
      },
      "verify": {
        "en": "One quarter of the discriminant factors as a(a³ + b³ + c³ − 3abc). A zero product allows either stated case.",
        "ta": "தன்மைகாட்டியின் நான்கில் ஒரு பங்கு a(a³ + b³ + c³ − 3abc) ஆகக் காரணிப்படும். பெருக்கல் பூச்சியம் என்பதால் கூறிய இரு நிலைகளில் ஒன்று அமையும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
    "c10-3-ex3-14-q1-i": {
      "understand": {
        "en": "The result must use only the sum α + β and the product αβ.",
        "ta": "விடையில் α + β என்ற கூடுதலும் αβ என்ற பெருக்கற்பலனும் மட்டுமே இருக்க வேண்டும்."
      },
      "plan": {
        "en": "Combine or expand the expression, then group it into sums and products of α and β.",
        "ta": "கோவையில் உள்ள பின்னங்களை இணைக்கவும் அல்லது அடைப்புக்குறிகளை விரிக்கவும். பின்னர் α, β-இன் கூடுதல்கள் மற்றும் பெருக்கல்களாகத் தொகுக்கவும்."
      },
      "verify": {
        "en": "For α = 2 and β = 3 both expressions give 13/18. The original denominators require αβ ≠ 0.",
        "ta": "α = 2, β = 3 எனில் இரு கோவைகளும் 13/18 தருகின்றன. முதலில் கொடுத்த பகுதிகளுக்கு αβ ≠ 0 வேண்டும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q1-ii": {
      "understand": {
        "en": "The result must use only the sum α + β and the product αβ.",
        "ta": "விடையில் α + β என்ற கூடுதலும் αβ என்ற பெருக்கற்பலனும் மட்டுமே இருக்க வேண்டும்."
      },
      "plan": {
        "en": "Combine or expand the expression, then group it into sums and products of α and β.",
        "ta": "கோவையில் உள்ள பின்னங்களை இணைக்கவும் அல்லது அடைப்புக்குறிகளை விரிக்கவும். பின்னர் α, β-இன் கூடுதல்கள் மற்றும் பெருக்கல்களாகத் தொகுக்கவும்."
      },
      "verify": {
        "en": "The common denominator is α²β². Multiplication by it leaves β + α, provided αβ ≠ 0.",
        "ta": "பொதுப் பகுதி α²β². αβ ≠ 0 எனில் அதனால் பெருக்கும்போது β + α எஞ்சும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q1-iii": {
      "understand": {
        "en": "The result must use only the sum α + β and the product αβ.",
        "ta": "விடையில் α + β என்ற கூடுதலும் αβ என்ற பெருக்கற்பலனும் மட்டுமே இருக்க வேண்டும்."
      },
      "plan": {
        "en": "Combine or expand the expression, then group it into sums and products of α and β.",
        "ta": "கோவையில் உள்ள பின்னங்களை இணைக்கவும் அல்லது அடைப்புக்குறிகளை விரிக்கவும். பின்னர் α, β-இன் கூடுதல்கள் மற்றும் பெருக்கல்களாகத் தொகுக்கவும்."
      },
      "verify": {
        "en": "With α = 2 and β = 3, expansion gives 54 − 15 + 1 = 40, equal to 5 × 8.",
        "ta": "α = 2, β = 3 எனில் விரித்த வடிவம் 54 − 15 + 1 = 40 தருகிறது. இது 5 × 8-க்குச் சமம்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q1-iv": {
      "understand": {
        "en": "The result must use only the sum α + β and the product αβ.",
        "ta": "விடையில் α + β என்ற கூடுதலும் αβ என்ற பெருக்கற்பலனும் மட்டுமே இருக்க வேண்டும்."
      },
      "plan": {
        "en": "Combine or expand the expression, then group it into sums and products of α and β.",
        "ta": "கோவையில் உள்ள பின்னங்களை இணைக்கவும் அல்லது அடைப்புக்குறிகளை விரிக்கவும். பின்னர் α, β-இன் கூடுதல்கள் மற்றும் பெருக்கல்களாகத் தொகுக்கவும்."
      },
      "verify": {
        "en": "Multiplying by the nonzero αβ gives α² + β² + 3α + 3β. Expanding the proposed numerator gives the same terms.",
        "ta": "பூச்சியமல்லாத αβ-ஆல் பெருக்கினால் α² + β² + 3α + 3β கிடைக்கிறது. விடையின் தொகுதியை விரித்தாலும் அதே உறுப்புகள் கிடைக்கும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q2-i": {
      "understand": {
        "en": "For the roots of 2x² − 7x + 5 = 0, use the coefficients to obtain their sum and product.",
        "ta": "2x² − 7x + 5 = 0 என்ற சமன்பாட்டின் கெழுக்களிலிருந்து மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் பெறுக."
      },
      "plan": {
        "en": "Rewrite the requested expression in terms of α + β and αβ and substitute 7/2 and 5/2.",
        "ta": "தேவையான கோவையை α + β, αβ வாயிலாக எழுதி 7/2, 5/2 ஆகிய மதிப்புகளைப் பிரதியிடுக."
      },
      "verify": {
        "en": "Multiplying 7/5 by the nonzero product 5/2 restores the root sum 7/2.",
        "ta": "பூச்சியமல்லாத பெருக்கற்பலன் 5/2-ஆல் 7/5-ஐப் பெருக்கினால் மூலங்களின் கூடுதல் 7/2 கிடைக்கும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q2-ii": {
      "understand": {
        "en": "For the roots of 2x² − 7x + 5 = 0, use the coefficients to obtain their sum and product.",
        "ta": "2x² − 7x + 5 = 0 என்ற சமன்பாட்டின் கெழுக்களிலிருந்து மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் பெறுக."
      },
      "plan": {
        "en": "Rewrite the requested expression in terms of α + β and αβ and substitute 7/2 and 5/2.",
        "ta": "தேவையான கோவையை α + β, αβ வாயிலாக எழுதி 7/2, 5/2 ஆகிய மதிப்புகளைப் பிரதியிடுக."
      },
      "verify": {
        "en": "The numerator is (7/2)² − 2 × (5/2) = 29/4. Multiplying the result 29/10 by 5/2 returns 29/4.",
        "ta": "தொகுதி (7/2)² − 2 × (5/2) = 29/4. விடை 29/10-ஐ 5/2-ஆல் பெருக்கினால் 29/4 கிடைக்கிறது."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q2-iii": {
      "understand": {
        "en": "For the roots of 2x² − 7x + 5 = 0, use the coefficients to obtain their sum and product.",
        "ta": "2x² − 7x + 5 = 0 என்ற சமன்பாட்டின் கெழுக்களிலிருந்து மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் பெறுக."
      },
      "plan": {
        "en": "Rewrite the requested expression in terms of α + β and αβ and substitute 7/2 and 5/2.",
        "ta": "தேவையான கோவையை α + β, αβ வாயிலாக எழுதி 7/2, 5/2 ஆகிய மதிப்புகளைப் பிரதியிடுக."
      },
      "verify": {
        "en": "The shifted pair has sum 15/2 and nonzero product 27/2. The ratio sum is (15/2)² ÷ (27/2) − 2 = 13/6.",
        "ta": "மாற்றிய மூலங்களின் கூடுதல் 15/2, பூச்சியமல்லாத பெருக்கற்பலன் 27/2. விகிதங்களின் கூடுதல் (15/2)² ÷ (27/2) − 2 = 13/6."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q3-i": {
      "understand": {
        "en": "The original equation gives α + β = −6 and αβ = −4.",
        "ta": "மூலச் சமன்பாட்டிலிருந்து α + β = −6, αβ = −4 கிடைக்கின்றன."
      },
      "plan": {
        "en": "Find the sum and product of the transformed pair. Insert them into the monic quadratic x² − (sum)x + product = 0.",
        "ta": "மாற்றப்பட்ட மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் காண்க. அவற்றை x² − (கூடுதல்)x + பெருக்கற்பலன் = 0 என்பதில் பிரதியிடுக."
      },
      "verify": {
        "en": "Expanding (x − α²)(x − β²) gives coefficient −44 for x and constant 16.",
        "ta": "(x − α²)(x − β²)-ஐ விரித்தால் x-இன் கெழு −44, மாறிலி 16 கிடைக்கும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q3-ii": {
      "understand": {
        "en": "The original equation gives α + β = −6 and αβ = −4.",
        "ta": "மூலச் சமன்பாட்டிலிருந்து α + β = −6, αβ = −4 கிடைக்கின்றன."
      },
      "plan": {
        "en": "Find the sum and product of the transformed pair. Insert them into the monic quadratic x² − (sum)x + product = 0.",
        "ta": "மாற்றப்பட்ட மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் காண்க. அவற்றை x² − (கூடுதல்)x + பெருக்கற்பலன் = 0 என்பதில் பிரதியிடுக."
      },
      "verify": {
        "en": "The nonzero product αβ allows both reciprocals. Their doubled values have sum 3 and product −1, agreeing with x² − 3x − 1.",
        "ta": "αβ பூச்சியமல்ல என்பதால் இரு தலைகீழிகளும் வரையறுக்கப்படுகின்றன. அவற்றின் இருமடங்கு மதிப்புகளின் கூடுதல் 3, பெருக்கற்பலன் −1. இவை x² − 3x − 1 உடன் பொருந்துகின்றன."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q3-iii": {
      "understand": {
        "en": "The original equation gives α + β = −6 and αβ = −4.",
        "ta": "மூலச் சமன்பாட்டிலிருந்து α + β = −6, αβ = −4 கிடைக்கின்றன."
      },
      "plan": {
        "en": "Find the sum and product of the transformed pair. Insert them into the monic quadratic x² − (sum)x + product = 0.",
        "ta": "மாற்றப்பட்ட மூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் காண்க. அவற்றை x² − (கூடுதல்)x + பெருக்கற்பலன் = 0 என்பதில் பிரதியிடுக."
      },
      "verify": {
        "en": "The new roots are −4α and −4β. Their sum is −4(−6) = 24 and product is 16(−4) = −64.",
        "ta": "புதிய மூலங்கள் −4α, −4β. கூடுதல் −4(−6) = 24, பெருக்கற்பலன் 16(−4) = −64."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q4": {
      "understand": {
        "en": "The root difference β − α is signed. Either coefficient value must allow α to be the larger root.",
        "ta": "β − α குறியுடன் கொடுக்கப்பட்டுள்ளது. இரு கெழு மதிப்புகளுக்கும் α பெரிய மூலமாக இருக்க முடிகிறதா எனச் சரிபார்க்க வேண்டும்."
      },
      "plan": {
        "en": "Use the square of the root difference and the sum and product from the coefficients. Solve for a and confirm the root order is possible.",
        "ta": "மூலங்களின் வித்தியாசத்தின் வர்க்கத்தையும் கெழுக்களால் கிடைக்கும் கூடுதல், பெருக்கற்பலனையும் பயன்படுத்துக. a-ஐக் கண்டு மூலங்களின் வரிசையைச் சரிபார்க்கவும்."
      },
      "verify": {
        "en": "For a = −15 the roots can be assigned (α, β) = (2, 1/7). For a = 15 use (−1/7, −2). Both differences are −13/7.",
        "ta": "a = −15 எனில் (α, β) = (2, 1/7) எனவும், a = 15 எனில் (−1/7, −2) எனவும் கொள்ளலாம். இரு வித்தியாசங்களும் −13/7."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q5": {
      "understand": {
        "en": "The roots can be written as α and 2α, with either a positive or a negative α.",
        "ta": "மூலங்களை α, 2α என எழுதலாம். α மிகையாகவோ குறையாகவோ இருக்கலாம்."
      },
      "plan": {
        "en": "Find α² from the product, then use the sum for the two signs of α.",
        "ta": "மூலங்களின் பெருக்கலிலிருந்து α²-ஐக் காண்க. α-இன் இரு குறிகளையும் மூலங்களின் கூடுதலில் பயன்படுத்துக."
      },
      "verify": {
        "en": "The pairs (4, 8) and (−4, −8) both have product 32. Their sums 12 and −12 give a = 24 and a = −24.",
        "ta": "(4, 8), (−4, −8) ஆகிய இரு இணைகளின் பெருக்கற்பலன் 32. அவற்றின் கூடுதல்கள் 12, −12 என்பதால் a = 24, a = −24 கிடைக்கும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-14-q6": {
      "understand": {
        "en": "One real root is α and the other is its square α².",
        "ta": "ஒரு மெய் மூலம் α, மற்றொரு மூலம் அதன் வர்க்கமான α²."
      },
      "plan": {
        "en": "Use the product to solve α³ = 27, then use the sum to calculate k.",
        "ta": "மூலங்களின் பெருக்கலிலிருந்து α³ = 27-ஐத் தீர்க்கவும். மூலங்களின் கூடுதலால் k-ஐக் காண்க."
      },
      "verify": {
        "en": "The factorization 3(x − 3)(x − 9) restores 3x² − 36x + 81 and confirms that 9 is the square of 3.",
        "ta": "3(x − 3)(x − 9)-ஐ விரித்தால் 3x² − 36x + 81 கிடைக்கும். மேலும் 9 என்பது 3-இன் வர்க்கம்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1,
            2
          ],
          "marks": 1
        },
        {
          "indexes": [
            3
          ],
          "marks": 1
        }
      ]
    }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
    "c10-3-ex3-15-q1-i": {
      "understand": {
        "en": "Put marked price x on the horizontal axis and the 50% discount y on the vertical axis. Both are in rupees.",
        "ta": "குறித்த விலை x-ஐக் கிடைமட்ட அச்சிலும் 50% தள்ளுபடி y-ஐச் செங்குத்து அச்சிலும் குறிக்கவும். இரண்டும் ரூபாயில் உள்ளன."
      },
      "plan": {
        "en": "Draw the straight line y = x/2 through the origin and read the requested coordinate from it.",
        "ta": "ஆதிப்புள்ளி வழியாக y = x/2 என்ற நேர்க்கோட்டை வரைக. அதிலிருந்து கேட்ட ஆயத்தொலைவைக் காண்க."
      },
      "verify": {
        "en": "From y = 3250, trace horizontally to the line and down to x = 6500. Half of ₹6500 is ₹3250.",
        "ta": "y = 3250-லிருந்து கிடைமட்டமாகக் கோட்டை அடைந்து கீழே x = 6500-ஐப் படிக்கவும். ₹6500-இன் பாதி ₹3250."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q1-ii": {
      "understand": {
        "en": "Put marked price x on the horizontal axis and the 50% discount y on the vertical axis. Both are in rupees.",
        "ta": "குறித்த விலை x-ஐக் கிடைமட்ட அச்சிலும் 50% தள்ளுபடி y-ஐச் செங்குத்து அச்சிலும் குறிக்கவும். இரண்டும் ரூபாயில் உள்ளன."
      },
      "plan": {
        "en": "Draw the straight line y = x/2 through the origin and read the requested coordinate from it.",
        "ta": "ஆதிப்புள்ளி வழியாக y = x/2 என்ற நேர்க்கோட்டை வரைக. அதிலிருந்து கேட்ட ஆயத்தொலைவைக் காண்க."
      },
      "verify": {
        "en": "From x = 2500, trace vertically to the line and across to y = 1250. The marked price is twice the discount.",
        "ta": "x = 2500-லிருந்து செங்குத்தாகக் கோட்டை அடைந்து கிடைமட்டமாக y = 1250-ஐப் படிக்கவும். குறித்த விலை தள்ளுபடியின் இருமடங்கு."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q2-i": {
      "understand": {
        "en": "The positive coordinates satisfy xy = 24, so the curve is in the first quadrant and falls as x increases.",
        "ta": "மிகை ஆயத்தொலைவுகள் xy = 24-ஐ நிறைவு செய்கின்றன. வளைவு முதல் காற்பகுதியில் இருக்கும். x அதிகரிக்கும்போது y குறையும்."
      },
      "plan": {
        "en": "Plot positive coordinate pairs with product 24. Use the curve to read off the requested coordinate.",
        "ta": "பெருக்கற்பலன் 24 தரும் மிகை ஆயத்தொலைவு இணைகளைக் குறிக்கவும். வளைவிலிருந்து கேட்ட ஆயத்தொலைவைப் படிக்கவும்."
      },
      "verify": {
        "en": "The curve point (3, 8) gives y = 8, and 3 × 8 = 24.",
        "ta": "வளைவிலுள்ள (3, 8) புள்ளி y = 8 எனத் தருகிறது. 3 × 8 = 24."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q2-ii": {
      "understand": {
        "en": "The positive coordinates satisfy xy = 24, so the curve is in the first quadrant and falls as x increases.",
        "ta": "மிகை ஆயத்தொலைவுகள் xy = 24-ஐ நிறைவு செய்கின்றன. வளைவு முதல் காற்பகுதியில் இருக்கும். x அதிகரிக்கும்போது y குறையும்."
      },
      "plan": {
        "en": "Plot positive coordinate pairs with product 24. Use the curve to read off the requested coordinate.",
        "ta": "பெருக்கற்பலன் 24 தரும் மிகை ஆயத்தொலைவு இணைகளைக் குறிக்கவும். வளைவிலிருந்து கேட்ட ஆயத்தொலைவைப் படிக்கவும்."
      },
      "verify": {
        "en": "Tracing across from y = 6 gives the point (4, 6). Its product is 24.",
        "ta": "y = 6-லிருந்து கிடைமட்டமாகச் சென்றால் (4, 6) புள்ளி கிடைக்கிறது. அதன் ஆயத்தொலைவுகளின் பெருக்கற்பலன் 24."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q3-i": {
      "understand": {
        "en": "In y = x/2, the constant of direct variation is y/x = 1/2 for nonzero x.",
        "ta": "y = x/2 என்பதில் பூச்சியமல்லாத x-க்கு நேர் மாறுபாட்டு மாறிலி y/x = 1/2."
      },
      "plan": {
        "en": "Draw the straight line through the origin. Check its slope with two points before reading the unknown coordinate.",
        "ta": "ஆதிப்புள்ளி வழியாக நேர்க்கோட்டை வரைக. தேடும் ஆயத்தொலைவைப் படிக்கும் முன் இரண்டு புள்ளிகளைக் கொண்டு சாய்வைச் சரிபார்க்கவும்."
      },
      "verify": {
        "en": "The slope from (0, 0) to (4, 2) is 1/2. At x = 9 the same slope gives y = 4.5.",
        "ta": "(0, 0) முதல் (4, 2) வரையிலான சாய்வு 1/2. அதே சாய்வில் x = 9 எனில் y = 4.5."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q3-ii": {
      "understand": {
        "en": "In y = x/2, the constant of direct variation is y/x = 1/2 for nonzero x.",
        "ta": "y = x/2 என்பதில் பூச்சியமல்லாத x-க்கு நேர் மாறுபாட்டு மாறிலி y/x = 1/2."
      },
      "plan": {
        "en": "Draw the straight line through the origin. Check its slope with two points before reading the unknown coordinate.",
        "ta": "ஆதிப்புள்ளி வழியாக நேர்க்கோட்டை வரைக. தேடும் ஆயத்தொலைவைப் படிக்கும் முன் இரண்டு புள்ளிகளைக் கொண்டு சாய்வைச் சரிபார்க்கவும்."
      },
      "verify": {
        "en": "The pair (15, 7.5) lies on the line because 7.5 ÷ 15 = 1/2.",
        "ta": "7.5 ÷ 15 = 1/2 என்பதால் (15, 7.5) என்ற புள்ளி நேர்க்கோட்டில் உள்ளது."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q4-i": {
      "understand": {
        "en": "The horizontal coordinate is the number of pipes, and the vertical coordinate is filling time in minutes. The table has a constant product.",
        "ta": "கிடைமட்ட ஆயத்தொலைவு குழாய்களின் எண்ணிக்கை. செங்குத்து ஆயத்தொலைவு நிமிடங்களில் நிரப்பும் நேரம். அட்டவணையில் பெருக்கற்பலன் மாறாமல் உள்ளது."
      },
      "plan": {
        "en": "Plot the table pairs on the inverse-variation curve xy = 90 and read the requested coordinate.",
        "ta": "அட்டவணையில் உள்ள இணைகளை xy = 90 என்ற எதிர் மாறுபாட்டு வளைவில் குறித்து, கேட்ட ஆயத்தொலைவைக் காண்க."
      },
      "verify": {
        "en": "The curve gives (5, 18). Five pipes working for 18 minutes keep the product at 90.",
        "ta": "வளைவு (5, 18)-ஐத் தருகிறது. 5 குழாய்கள் 18 நிமிடங்கள் இயங்கும்போது பெருக்கற்பலன் 90."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q4-ii": {
      "understand": {
        "en": "The horizontal coordinate is the number of pipes, and the vertical coordinate is filling time in minutes. The table has a constant product.",
        "ta": "கிடைமட்ட ஆயத்தொலைவு குழாய்களின் எண்ணிக்கை. செங்குத்து ஆயத்தொலைவு நிமிடங்களில் நிரப்பும் நேரம். அட்டவணையில் பெருக்கற்பலன் மாறாமல் உள்ளது."
      },
      "plan": {
        "en": "Plot the table pairs on the inverse-variation curve xy = 90 and read the requested coordinate.",
        "ta": "அட்டவணையில் உள்ள இணைகளை xy = 90 என்ற எதிர் மாறுபாட்டு வளைவில் குறித்து, கேட்ட ஆயத்தொலைவைக் காண்க."
      },
      "verify": {
        "en": "At y = 9 the curve gives 10 pipes. The product 10 × 9 agrees with all table rows.",
        "ta": "y = 9 எனில் வளைவு 10 குழாய்களைக் காட்டுகிறது. 10 × 9 என்ற பெருக்கற்பலன் அட்டவணையின் எல்லா இணைகளுடனும் பொருந்துகிறது."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q5-i": {
      "understand": {
        "en": "The total prize is shared equally, so number of participants × rupees per participant is fixed.",
        "ta": "பரிசுத் தொகை சமமாகப் பகிரப்படுவதால் பங்கேற்பாளர் எண்ணிக்கை × ஒருவருக்கான தொகை மாறாமல் இருக்கும்."
      },
      "plan": {
        "en": "Use the table to find or confirm the constant product. This determines the curve for all positive participant counts.",
        "ta": "அட்டவணையிலிருந்து மாறாத பெருக்கற்பலனைக் காண்க அல்லது சரிபார்க்கவும். மிகை பங்கேற்பாளர் எண்ணிக்கைகளுக்கு இதுவே வளைவைத் தீர்மானிக்கிறது."
      },
      "verify": {
        "en": "The products 2 × 180, 6 × 60 and 10 × 36 are all 360, and the other two table pairs give the same total.",
        "ta": "2 × 180, 6 × 60, 10 × 36 ஆகிய அனைத்தின் பெருக்கற்பலனும் 360. அட்டவணையின் மற்ற இரு இணைகளும் இதே தொகையைத் தருகின்றன."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q5-ii": {
      "understand": {
        "en": "The total prize is shared equally, so number of participants × rupees per participant is fixed.",
        "ta": "பரிசுத் தொகை சமமாகப் பகிரப்படுவதால் பங்கேற்பாளர் எண்ணிக்கை × ஒருவருக்கான தொகை மாறாமல் இருக்கும்."
      },
      "plan": {
        "en": "Use the table to find or confirm the constant product. This determines the curve for all positive participant counts.",
        "ta": "அட்டவணையிலிருந்து மாறாத பெருக்கற்பலனைக் காண்க அல்லது சரிபார்க்கவும். மிகை பங்கேற்பாளர் எண்ணிக்கைகளுக்கு இதுவே வளைவைத் தீர்மானிக்கிறது."
      },
      "verify": {
        "en": "Extend the curve past the final table entry to x = 12. The point (12, 30) distributes the full ₹360.",
        "ta": "அட்டவணையின் கடைசி இணைக்கு அப்பால் வளைவை x = 12 வரை நீட்டிக்கவும். (12, 30) என்ற புள்ளியில் மொத்தம் ₹360 பகிரப்படுகிறது."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q6-i": {
      "understand": {
        "en": "Take x as parking time in hours and y as the charge in rupees. The table gives a constant ratio y/x of 15.",
        "ta": "நிறுத்த நேரம் x மணிகள், கட்டணம் y ரூபாய் என்க. அட்டவணையில் y/x என்ற விகிதம் எப்போதும் 15."
      },
      "plan": {
        "en": "Plot the given points on the direct-variation line y = 15x, then use it to read the missing coordinate.",
        "ta": "கொடுத்த புள்ளிகளை y = 15x என்ற நேர் மாறுபாட்டு நேர்க்கோட்டில் குறிக்கவும். அதிலிருந்து தேடும் ஆயத்தொலைவைப் படிக்கவும்."
      },
      "verify": {
        "en": "The line passes through (6, 90), and ₹90 ÷ 6 gives the same ₹15 per hour as the table.",
        "ta": "நேர்க்கோடு (6, 90) வழியாகச் செல்கிறது. ₹90 ÷ 6 என்பது அட்டவணையில் உள்ள அதே ₹15 மணிக் கட்டணமாகும்."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    },
    "c10-3-ex3-15-q6-ii": {
      "understand": {
        "en": "Take x as parking time in hours and y as the charge in rupees. The table gives a constant ratio y/x of 15.",
        "ta": "நிறுத்த நேரம் x மணிகள், கட்டணம் y ரூபாய் என்க. அட்டவணையில் y/x என்ற விகிதம் எப்போதும் 15."
      },
      "plan": {
        "en": "Plot the given points on the direct-variation line y = 15x, then use it to read the missing coordinate.",
        "ta": "கொடுத்த புள்ளிகளை y = 15x என்ற நேர் மாறுபாட்டு நேர்க்கோட்டில் குறிக்கவும். அதிலிருந்து தேடும் ஆயத்தொலைவைப் படிக்கவும்."
      },
      "verify": {
        "en": "At y = ₹150, the line gives x = 10 hours. The hourly rate reproduces the charge since 15 × 10 = 150.",
        "ta": "y = ₹150 எனில் நேர்க்கோடு x = 10 மணி எனத் தருகிறது. மணிக் கட்டணத்தைப் பயன்படுத்தினால் 15 × 10 = 150."
      },
      "stages": [
        {
          "indexes": [
            0
          ],
          "marks": 1
        },
        {
          "indexes": [
            1
          ],
          "marks": 1
        },
        {
          "indexes": [
            2
          ],
          "marks": 1
        }
      ]
    }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
  'c10-3-ex3-17-q1-i': {
    understand: { en: "An element is one entry in a row and column. Radical expressions and zero each occupy one position.", ta: "உறுப்பு என்பது ஒரு நிரை, நிரலில் உள்ள ஒரு பதிவு. மூலக்குறிக் கோவையும் பூச்சியமும் தலா ஓர் இடத்தைப் பிடிக்கும்." },
    plan: { en: "Count the entries in one row and the number of equal-length rows. Multiply to find the total.", ta: "ஒரு நிரையிலுள்ள உறுப்புகளையும் சம நீளமுள்ள நிரைகளின் எண்ணிக்கையையும் எண்ணிப் பெருக்குக." },
    verify: { en: "Counting by columns gives four columns with four entries each, also 16.", ta: "நிரல் வாரியாக எண்ணினாலும் நான்கு நிரல்களில் தலா நான்கு உறுப்புகள். மொத்தம் 16." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Count the rows and columns.", "ta": "நிரைகளையும் நிரல்களையும் எண்ணுக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-3-ex3-17-q1-ii': {
    understand: { en: "Matrix order records the shape as rows × columns. The actual entry values do not affect the order.", ta: "அணி வரிசை வடிவத்தை நிரைகள் × நிரல்கள் எனப் பதிவு செய்கிறது. உறுப்புகளின் மதிப்புகள் வரிசையை மாற்றாது." },
    plan: { en: "Read across to find the column count and down to find the row count. Write rows first.", ta: "நிரல் எண்ணிக்கைக்குக் குறுக்காகவும் நிரை எண்ணிக்கைக்குக் கீழ்நோக்கியும் எண்ணுக. நிரை எண்ணிக்கையை முதலில் எழுதுக." },
    verify: { en: "The bottom-right entry lies in row four and column four. This confirms the 4 × 4 square order.", ta: "கீழ் வலது உறுப்பு நான்காம் நிரையிலும் நான்காம் நிரலிலும் உள்ளது. இது 4 × 4 சதுர வரிசையை உறுதிசெய்கிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify the two dimensions of A.", "ta": "A-வின் இரு பரிமாணங்களைக் குறிக்கவும்."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-3-ex3-17-q1-iii': {
    understand: { en: "In aᵢⱼ the first index gives the row and the second gives the column. Use the indices in their printed order.", ta: "aᵢⱼ-இல் முதல் சுட்டு நிரையையும் இரண்டாம் சுட்டு நிரலையும் குறிக்கிறது. கொடுத்த வரிசையில் சுட்டுகளைப் பயன்படுத்துக." },
    plan: { en: "Locate each requested row, then move along that row to the requested column.", ta: "கேட்கப்பட்ட ஒவ்வொரு நிரையையும் கண்டு, அந்த நிரையில் கேட்கப்பட்ட நிரலுக்குச் செல்லுக." },
    verify: { en: "The fourth row is 6, 8, −11, 1, so a₄₃ and a₄₄ are −11 and 1. The fourth column gives a₂₄ = 5 and a₃₄ = 0.", ta: "நான்காம் நிரை 6, 8, −11, 1. எனவே a₄₃, a₄₄ மதிப்புகள் −11, 1. நான்காம் நிரலில் a₂₄ = 5, a₃₄ = 0." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read each entry using row index before column index.", "ta": "நிரல் சுட்டுக்கு முன் நிரை சுட்டைப் படித்து உறுப்புகளைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-17-q2': {
    understand: { en: "Possible orders are positive ordered factor pairs of the element count. For unequal factors, reversing them gives a distinct order.", ta: "சாத்திய வரிசைகள் உறுப்பு எண்ணிக்கையின் நேர்ம வரிசைக் காரணிச் சோடிகள். காரணிகள் சமமல்லாதபோது அவற்றை மாற்றினால் வேறு வரிசை கிடைக்கும்." },
    plan: { en: "List divisors up to the square root of each count and pair them with their quotients. Include both orientations.", ta: "ஒவ்வொரு எண்ணின் வர்க்கமூலம் வரையிலான வகுத்திகளைப் பட்டியலிட்டு அவற்றின் ஈவுகளுடன் இணைக்கவும். இரு வரிசைகளையும் சேர்க்கவும்." },
    verify: { en: "The smaller candidates for 18 are 1, 2, 3 and 4, and only 4 fails to divide. For 6, the smaller divisors are 1 and 2. This gives exactly six and four ordered possibilities.", ta: "18-க்கு சிறிய காரணிப் பரிசோதனைகள் 1, 2, 3, 4. 4 மட்டும் வகுக்காது. 6-க்கு சிறிய காரணிகள் 1, 2. எனவே முறையே ஆறு, நான்கு வரிசைகள் உள்ளன." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Relate the two dimensions to the total element count.", "ta": "இரு பரிமாணங்களையும் மொத்த உறுப்பு எண்ணிக்கையுடன் தொடர்புபடுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-17-q3-i': {
    understand: { en: "Use each pair of row and column indices from one to three. Take the absolute value after subtracting twice the column index.", ta: "ஒன்று முதல் மூன்று வரையிலான நிரை, நிரல் சுட்டுச் சோடிகளைப் பயன்படுத்துக. நிரல் சுட்டின் இருமடங்கைக் கழித்த பின்னர் தனிமதிப்பை எடுக்கவும்." },
    plan: { en: "Hold i fixed for a row and calculate the three entries as j increases. Repeat for all three rows.", ta: "ஒரு நிரைக்கு i-ஐ நிலையாக வைத்து j அதிகரிக்கும்போது மூன்று உறுப்புகளையும் கணக்கிடுக. மூன்று நிரைகளுக்கும் மீண்டும் செய்க." },
    verify: { en: "At i = 2 and j = 1 the difference is zero. The other entries in that row are the absolute values of 2 − 4 and 2 − 6, giving 2 and 4.", ta: "i = 2, j = 1 எனில் வேறுபாடு பூச்சியம். அந்த நிரையின் மற்ற இரு உறுப்புகள் 2 − 4, 2 − 6 ஆகியவற்றின் தனிமதிப்புகள். அவை 2, 4." },
    historicalMarks: 2,
    stages: [stage([0], 1, "Substitute the first row and column indices", "முதல் நிரை, நிரல் சுட்டுகளைப் பிரதியிடுக"), stage([1], 1, "Complete the matrix", "அணியை நிறைவு செய்யவும்")]
  },
  'c10-3-ex3-17-q3-ii': {
    understand: { en: "The sum of the indices is cubed before division by three. Equal index sums yield equal entries.", ta: "நிரை, நிரல் சுட்டுகளின் கூடுதல் மூன்றால் வகுப்பதற்கு முன் கனப்படுத்தப்படுகிறது. சமச் சுட்டுக் கூடுதல்கள் சம உறுப்புகளைத் தரும்." },
    plan: { en: "Find each sum i + j and evaluate its cube divided by 3. Keep the noninteger entries as exact fractions.", ta: "ஒவ்வொரு i + j கூடுதலையும் கண்டு அதன் கனத்தை 3-ஆல் வகுக்கவும். முழு எண்ணல்லாத மதிப்புகளைத் துல்லியப் பின்னங்களாக வைக்கவும்." },
    verify: { en: "All entries with index sum four equal 64/3, and the bottom-right value is 6 cubed divided by 3, or 72.", ta: "சுட்டுக் கூடுதல் நான்காக உள்ள உறுப்புகள் 64/3. கீழ் வலது உறுப்பு 6-இன் கனத்தை 3-ஆல் வகுத்த 72." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Evaluate the rule for the first entries.", "ta": "முதல் உறுப்புகளுக்கு விதியைப் பயன்படுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-17-q4': {
    understand: { en: "Transposition switches row and column positions. The matrix stays square but off-diagonal entries can move.", ta: "நிரைநிரல் மாற்றம் நிரை, நிரல் இடங்களைப் பரிமாறும். அணி சதுரமாகவே இருக்கும். பிற உறுப்புகளின் இடங்கள் மாறலாம்." },
    plan: { en: "Write each original row as a column in the transpose.", ta: "ஒவ்வொரு தொடக்க நிரையையும் மாற்றிய அணியின் ஒரு நிரலாக எழுதுக." },
    verify: { en: "The centre entry −7 stays fixed, while the original first-row second-column value 4 appears in the second row, first column.", ta: "மைய உறுப்பு −7 மாறாது. தொடக்க முதல் நிரை, இரண்டாம் நிரலிலுள்ள 4, இரண்டாம் நிரை, முதல் நிரலுக்கு மாறும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Turn the first row into the first column.", "ta": "முதல் நிரையை முதல் நிரலாக மாற்றுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-17-q5': {
    understand: { en: "First negate every entry of the rectangular matrix. Then the transpose exchanges its 3 × 2 order for 2 × 3.", ta: "முதலில் செவ்வக அணியின் எல்லா உறுப்புகளின் குறியையும் மாற்றுக. பின்னர் நிரைநிரல் மாற்றத்தில் 3 × 2 வரிசை 2 × 3 ஆகிறது." },
    plan: { en: "Form −A and write the two resulting columns as the two rows.", ta: "−A-ஐ உருவாக்கி அதன் இரு நிரல்களையும் இரு நிரைகளாக எழுதுக." },
    verify: { en: "The original entry −√5 at row two, column one becomes +√5 at row one, column two. Negating and transposing this test entry gives the displayed result.", ta: "தொடக்கத்தின் இரண்டாம் நிரை, முதல் நிரலிலுள்ள −√5, முதல் நிரை, இரண்டாம் நிரலுக்கு +√5 என மாறும். குறி மாற்றமும் இடமாற்றமும் காட்டிய முடிவுடன் பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Reverse all signs before changing the order.", "ta": "வரிசையை மாற்றுவதற்கு முன் எல்லாக் குறிகளையும் மாற்றுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-17-q6': {
    understand: { en: "A second transpose reverses the first position swap. Entry values stay the same throughout.", ta: "இரண்டாம் நிரைநிரல் மாற்றம் முதல் இடமாற்றத்தைத் தலைகீழாக்குகிறது. உறுப்புகளின் மதிப்புகள் இரு செயல்களிலும் மாறாது." },
    plan: { en: "Transpose A by swapping rows and columns. Apply the swap again and compare to A.", ta: "நிரைகள், நிரல்களைப் பரிமாறி A-ஐ மாற்றுக. மீண்டும் பரிமாறி A-உடன் ஒப்பிடுக." },
    verify: { en: "The value −√17 goes from position (2,1) to (1,2), then returns to (2,1). The same index swap reversal applies to every entry.", ta: "−√17 என்ற மதிப்பு (2,1)-இலிருந்து (1,2)-க்கு மாறிப் பின்னர் (2,1)-க்குத் திரும்புகிறது. ஒவ்வொரு உறுப்புக்கும் இதே இடமாற்றத் திருப்பம் பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the first transpose before applying the second.", "ta": "இரண்டாம் மாற்றத்திற்கு முன் முதல் நிரைநிரல் மாற்றத்தைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-17-q7-i': {
    understand: { en: "The two 2 × 2 matrices are equal only when each pair of corresponding entries agrees.", ta: "இரு 2 × 2 அணிகளின் ஒவ்வொரு பொருந்தும் உறுப்புச் சோடியும் சமமானால் மட்டுமே அணிகள் சமம்." },
    plan: { en: "Read x, y and z from their matching positions. The bottom-right entry already agrees.", ta: "x, y, z ஆகியவற்றைப் பொருந்தும் இடங்களிலிருந்து வாசிக்கவும். கீழ் வலது உறுப்பு ஏற்கெனவே சமம்." },
    verify: { en: "Replacing x by 3, y by 12 and z by 3 gives the same two rows, (12,3) and (3,5), on both sides.", ta: "x-க்கு 3, y-க்கு 12, z-க்கு 3 எனப் பிரதியிட்டால் இருபக்கமும் (12,3), (3,5) என்ற இரு நிரைகள் கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Match entries in the same matrix positions.", "ta": "அணியில் ஒரே இடங்களிலுள்ள உறுப்புகளைப் பொருத்துக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-3-ex3-17-q7-ii': {
    understand: { en: "The entries specify a sum and product for x and y, while a separate entry fixes z.", ta: "உறுப்புகள் x, y-க்கு ஒரு கூடுதலையும் ஒரு பெருக்கலையும் தருகின்றன. வேறு உறுப்பு z-ஐ நிர்ணயிக்கிறது." },
    plan: { en: "Find z directly. Substitute y from the sum into the product and solve the quadratic for both possibilities.", ta: "z-ஐ நேரடியாகக் காண்க. கூடுதலிலிருந்து y-ஐப் பெருக்கலில் பிரதியிட்டு இரு சாத்தியங்களுக்கும் இருபடிச் சமன்பாட்டைத் தீர்க்கவும்." },
    verify: { en: "Both ordered pairs (2,4) and (4,2) have sum 6 and product 8. In both cases z = 0 gives the remaining required entry 5.", ta: "(2,4), (4,2) என்ற இரு வரிசை இணைகளுக்கும் கூடுதல் 6, பெருக்கல் 8. இரண்டிலும் z = 0 எனில் மீதித் தேவை உறுப்பு 5 கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Translate the matrix entries into a sum, product, and z equation.", "ta": "அணி உறுப்புகளைக் கூடுதல், பெருக்கல், z சமன்பாடு என மாற்றுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-17-q7-iii': {
    understand: { en: "A single-column equality is three scalar equations. The first two share the combination x + z.", ta: "ஒற்றை நிரல் அணிச் சமம் மூன்று தனிச் சமன்பாடுகள். முதல் இரண்டிற்கும் x + z பொது." },
    plan: { en: "Subtract the second equation from the first for y. Then solve for z using the third and for x using the second.", ta: "y-க்காக முதலில் இருந்து இரண்டாம் சமன்பாட்டைக் கழிக்கவும். பின்னர் மூன்றாவதால் z, இரண்டாவதால் x-ஐக் காண்க." },
    verify: { en: "The triple (2,4,3) gives column entries 2 + 4 + 3 = 9, 2 + 3 = 5 and 4 + 3 = 7.", ta: "(2,4,3) என்ற மும்மை 2 + 4 + 3 = 9, 2 + 3 = 5, 4 + 3 = 7 நிரல் உறுப்புகளைத் தருகிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the three entry equations.", "ta": "மூன்று உறுப்புச் சமன்பாடுகளையும் எழுதுக."}}, {"indexes": [1], "marks": 2}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
  'c10-3-ex3-16-q1-i': {
    understand: { en: "The roots are horizontal coordinates where the upward-opening curve reaches zero. The axis of symmetry is x = 9/2.", ta: "மேல்நோக்கித் திறக்கும் வளைவரை பூச்சியத்தை அடையும் இடங்களின் கிடைத்தள ஆயத்தொலைவுகளே மூலங்கள். சமச்சீர் அச்சு x = 9/2." },
    plan: { en: "Plot symmetric point pairs around 4.5, including x = 3 and 6, then mark the two crossings with the x-axis.", ta: "4.5-ஐச் சுற்றி x = 3, 6 உள்ளிட்ட சமச்சீர்ப் புள்ளிச் சோடிகளை வரைந்து x-அச்சுடனான இரு வெட்டுப்புள்ளிகளைக் குறிக்கவும்." },
    verify: { en: "The vertex height is −1/4, so the curve dips below zero. The factorization gives 4 and 5, confirming both crossings.", ta: "உச்சிப் புள்ளியின் உயரம் −1/4; வளைவரை பூச்சியத்துக்குக் கீழே இறங்குகிறது. காரணிப்படுத்தல் 4, 5 என்ற இரு வெட்டுகளையும் உறுதிசெய்கிறது." },
    historicalMarks: 8,
    stages: [{"indexes": [0], "marks": 3, "title": {"en": "Set up the parabola and its symmetry axis.", "ta": "பரவளையத்தையும் அதன் சமச்சீர் அச்சையும் அமைக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 3}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q1-ii': {
    understand: { en: "The upward curve has vertex x-coordinate 2. The question asks how many distinct real solutions its intercepts represent.", ta: "மேல்நோக்கிய வளைவரையின் உச்சி x-ஆயத்தொலைவு 2. அச்சுத் தொடுபுள்ளிகள் எத்தனை வெவ்வேறு மெய்த் தீர்வுகளைக் குறிக்கின்றன என்று கேட்கப்படுகிறது." },
    plan: { en: "Plot the vertex and symmetric pairs such as x = 1 and 3 and x = 0 and 4. Read the vertex where it touches the x-axis.", ta: "உச்சியையும் x = 1, 3 மற்றும் x = 0, 4 போன்ற சமச்சீர்ச் சோடிகளையும் குறிக்கவும். x-அச்சைத் தொடும் உச்சியை வாசிக்கவும்." },
    verify: { en: "The square (x − 2)² is nonnegative and equals zero only at x = 2. This gives one distinct real root with multiplicity two.", ta: "(x − 2)² எதிர்மமற்றது. x = 2-இல் மட்டும் பூச்சியம். இதனால் இருமடங்காக வரும் ஒரு தனித்த மெய் மூலம் கிடைக்கிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Locate the vertex and plot pairs around it.", "ta": "உச்சியையும் அதைச் சுற்றிய புள்ளிச் சோடிகளையும் குறிக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q1-iii': {
    understand: { en: "The curve opens upwards. The lowest point and its height decide whether there can be a real crossing of the x-axis.", ta: "வளைவரை மேல்நோக்கித் திறக்கிறது. அதன் மிகத் தாழ்ந்த புள்ளியின் உயரமே x-அச்சுடன் மெய் வெட்டு இருக்குமா என முடிவு செய்கிறது." },
    plan: { en: "Place the symmetry axis at x = −1/2. Plot its vertex and pairs such as x = −1 and 0, then compare the minimum height with zero.", ta: "சமச்சீர் அச்சை x = −1/2-இல் வைக்கவும். உச்சியையும் x = −1, 0 போன்ற சோடிகளையும் வரைந்து குறைந்த உயரத்தை பூச்சியத்துடன் ஒப்பிடுக." },
    verify: { en: "Completing the square gives a minimum of 27/4. Since it is strictly positive, no point on the curve lies on the x-axis.", ta: "வர்க்க நிறைவு குறைந்த மதிப்பு 27/4 எனத் தருகிறது. அது நேர்மம் என்பதால் வளைவரையின் எந்தப் புள்ளியும் x-அச்சில் இல்லை." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Plot the minimum and use it to check for intercepts.", "ta": "குறைந்த மதிப்புள்ள புள்ளியை வரைந்து அச்சு வெட்டுகள் உள்ளனவா எனச் சோதிக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  },
  'c10-3-ex3-16-q1-iv': {
    understand: { en: "The parabola x squared minus nine is symmetric about the vertical axis. Its vertex sits nine units below the x-axis.", ta: "x வர்க்கம் கழித்தல் ஒன்பது என்ற பரவளையம் குத்து அச்சைப் பொறுத்துச் சமச்சீராக உள்ளது. அதன் உச்சி x-அச்சுக்குக் கீழே ஒன்பது அலகுகளில் உள்ளது." },
    plan: { en: "Plot matching points at positive and negative x-values. Find the places where the graph crosses y = 0.", ta: "நேர்ம மற்றும் எதிர்ம x மதிப்புகளின் பொருந்தும் புள்ளிகளைக் குறிக்கவும். வரைபடம் y = 0-ஐ வெட்டும் இடங்களைக் காண்க." },
    verify: { en: "The equation x squared equals nine has the two real roots −3 and 3. They appear equally far from the symmetry axis.", ta: "x வர்க்கம் ஒன்பது என்ற சமன்பாட்டிற்கு −3, 3 இரு மெய் மூலங்கள். இரண்டும் சமச்சீர் அச்சிலிருந்து சமத் தொலைவில் உள்ளன." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Locate the axis and the vertex.", "ta": "அச்சையும் உச்சிப் புள்ளியையும் குறிக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q1-v': {
    understand: { en: "The quadratic reaches its vertex at x = 3. A touch at y = 0 counts as one distinct solution.", ta: "இருபடிக் கோவை x = 3-இல் உச்சியை அடைகிறது. y = 0-ஐத் தொடுவது ஒரு தனித்த தீர்வாக எண்ணப்படும்." },
    plan: { en: "Plot the vertex and symmetric pairs such as x = 2, 4 and x = 1, 5. Identify the tangency at the axis.", ta: "உச்சியையும் x = 2, 4 மற்றும் x = 1, 5 போன்ற சமச்சீர்ச் சோடிகளையும் குறிக்கவும். அச்சுடனான தொடுபுள்ளியை அடையாளம் காண்க." },
    verify: { en: "The factored form (x − 3)² gives y-values 1 at 2 and 4, and 0 only at 3. This matches a repeated root.", ta: "(x − 3)² என்ற காரணி வடிவம் 2, 4-இல் y = 1, 3-இல் மட்டும் y = 0 தருகிறது. இது மீண்டும் வரும் மூலத்துடன் பொருந்தும்." },
    historicalMarks: 8,
    stages: [{"indexes": [0], "marks": 3, "title": {"en": "Set up the parabola and its vertex.", "ta": "பரவளையத்தையும் அதன் உச்சியையும் அமைக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 3}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q1-vi': {
    understand: { en: "The equation is already in factored form. On the graph, each zero factor contributes an x-intercept.", ta: "சமன்பாடு ஏற்கெனவே காரணி வடிவில் உள்ளது. வரைபடத்தில் பூச்சியமாகும் ஒவ்வொரு காரணியும் ஓர் x-அச்சு வெட்டுப்புள்ளியைத் தரும்." },
    plan: { en: "Use the average of the two intercepts to locate the symmetry axis. Plot the vertex and intercepts, then read their x-coordinates.", ta: "இரு வெட்டுப்புள்ளிகளின் x மதிப்புகளின் சராசரியால் சமச்சீர் அச்சைக் காண்க. உச்சியையும் வெட்டுகளையும் வரைந்து அவற்றின் x மதிப்புகளைப் படிக்கவும்." },
    verify: { en: "The two factors vanish at 3/2 and −2. Their midpoint is −1/4, and the value there is −49/8, confirming a dip below the axis.", ta: "இரு காரணிகள் 3/2, −2 ஆகியவற்றில் பூச்சியமாகின்றன. அவற்றின் நடுமதிப்பு −1/4. அங்கு மதிப்பு −49/8; ஆகவே வளைவரை அச்சுக்குக் கீழே இறங்குகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find the symmetry axis for the factored parabola.", "ta": "காரணி வடிவப் பரவளையத்தின் சமச்சீர் அச்சைக் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q2': {
    understand: { en: "The curve to draw is x squared minus four. The target equation is equivalent to that curve meeting a line, with no need to change the parabola.", ta: "வரைய வேண்டிய வளைவரை x வர்க்கம் கழித்தல் நான்கு. இலக்குச் சமன்பாடு அந்த வளைவரை ஒரு நேர்க்கோட்டைச் சந்திப்பதற்குச் சமமானது. பரவளையத்தை மாற்ற வேண்டியதில்லை." },
    plan: { en: "Draw the parabola and rewrite the given equation as x squared minus four equals x + 8. Draw that line and read the crossing x-coordinates.", ta: "பரவளையத்தை வரைக. கொடுத்த சமன்பாட்டை x வர்க்கம் கழித்தல் நான்கு என்பது x + 8-க்குச் சமம் என மாற்றுக. அந்தக் கோட்டை வரைந்து வெட்டுகளின் x மதிப்புகளைப் படிக்கவும்." },
    verify: { en: "At x = −3 the curve and line both give 5, and at x = 4 both give 12. These x-values also make the original quadratic zero.", ta: "x = −3 எனில் வளைவரையும் கோடும் 5 தருகின்றன. x = 4 எனில் இரண்டும் 12 தருகின்றன. இவ்விரு x மதிப்புகளும் தொடக்க இருபடிக் கோவையைப் பூச்சியமாக்குகின்றன." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Sketch the specified parabola.", "ta": "குறிப்பிட்ட பரவளையத்தை வரைக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q3': {
    understand: { en: "The plotted parabola is x squared plus x. The target x squared plus one is the vertical difference between this parabola and an appropriate line.", ta: "வரையப்படும் பரவளையம் x வர்க்கம் கூட்டல் x. இலக்குக் கோவை x வர்க்கம் கூட்டல் ஒன்று என்பது பரவளையத்துக்கும் பொருத்தமான ஒரு நேர்க்கோட்டிற்கும் இடையேயான செங்குத்து வேறுபாடு." },
    plan: { en: "Rewrite the target as x squared plus x equals x − 1. Draw the line and look for intersections.", ta: "இலக்கை x வர்க்கம் கூட்டல் x என்பது x − 1-க்குச் சமம் என எழுதுக. கோட்டை வரைந்து வெட்டுப்புள்ளிகளைத் தேடுக." },
    verify: { en: "Subtracting the line from the curve gives x squared plus one, at least one for every real x. Therefore there is no crossing.", ta: "வளைவரையிலிருந்து கோட்டைக் கழித்தால் x வர்க்கம் கூட்டல் ஒன்று. அது எந்த மெய் x-க்கும் குறைந்தது ஒன்று. எனவே வெட்டுப்புள்ளி இல்லை." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Plot the parabola using its symmetry axis.", "ta": "சமச்சீர் அச்சுடன் பரவளையத்தை வரைக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  },
  'c10-3-ex3-16-q4': {
    understand: { en: "The plotted parabola differs from the target polynomial by x + 1. A point where the parabola and that line agree gives a solution.", ta: "வரையப்படும் பரவளையம் இலக்குப் பல்லுறுப்புக்கோவையிலிருந்து x + 1 அளவு வேறுபடுகிறது. பரவளையமும் அக்கோடும் ஒத்த புள்ளி ஒரு தீர்வைத் தருகிறது." },
    plan: { en: "Draw the parabola and the line y = x + 1. Identify their single point of contact and read its x-coordinate.", ta: "பரவளையத்தையும் y = x + 1 கோட்டையும் வரைக. ஒன்றேயான தொடுபுள்ளியைக் கண்டு அதன் x-ஆயத்தொலைவைப் படிக்கவும்." },
    verify: { en: "Subtracting the line gives (x + 1)². It is zero only at x = −1 and positive on both sides, confirming contact without a crossing.", ta: "கோட்டைக் கழித்தால் (x + 1)². அது x = −1-இல் மட்டும் பூச்சியம்; இருபுறமும் நேர்மம். எனவே வெட்டின்றித் தொடுகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Draw the given parabola first.", "ta": "முதலில் கொடுத்த பரவளையத்தை வரைக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q5': {
    understand: { en: "The curve and target polynomial are the same. Use the x-axis to locate roots rather than a separate nonzero line.", ta: "வளைவரையும் இலக்குப் பல்லுறுப்புக்கோவையும் ஒன்றே. மூலங்களைக் காணத் தனி பூச்சியமற்ற கோட்டுக்கு பதில் x-அச்சைப் பயன்படுத்துக." },
    plan: { en: "Use the symmetry axis x = −3/2 and plot values on each side. Mark where the curve reaches y = 0.", ta: "x = −3/2 சமச்சீர் அச்சைப் பயன்படுத்தி இருபுற மதிப்புகளை வரைந்து, வளைவரை y = 0-ஐ அடையும் இடங்களைக் குறிக்கவும்." },
    verify: { en: "At x = −4 the value is 16 − 12 − 4 = 0, and at x = 1 it is 1 + 3 − 4 = 0. The two distinct real crossings match the factorization.", ta: "x = −4 எனில் 16 − 12 − 4 = 0; x = 1 எனில் 1 + 3 − 4 = 0. இரு தனித்த மெய் வெட்டுகளும் காரணிப்படுத்தலுடன் பொருந்துகின்றன." },
    historicalMarks: 8,
    stages: [{"indexes": [0], "marks": 3, "title": {"en": "Plot the assigned curve and its axis of symmetry.", "ta": "கொடுத்த வளைவரையையும் சமச்சீர் அச்சையும் வரைக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 3}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q6': {
    understand: { en: "The target differs from the plotted quadratic by a constant eight. This makes the comparison line horizontal at height 8.", ta: "இலக்குச் சமன்பாடு வரையப்படும் இருபடிக் கோவையிலிருந்து மாறிலி எட்டு அளவு வேறுபடுகிறது. எனவே ஒப்பீட்டுக் கோடு உயரம் 8 உள்ள கிடைக்கோடு." },
    plan: { en: "Draw the parabola and y = 8, then read the two intersection x-coordinates.", ta: "பரவளையத்தையும் y = 8 கிடைக்கோட்டையும் வரைந்து இரு வெட்டுகளின் x மதிப்புகளைப் படிக்கவும்." },
    verify: { en: "At x = −2 and x = 7 the parabola has height 8. They are equally spaced by 4.5 units from the symmetry axis x = 2.5.", ta: "x = −2, x = 7-இல் பரவளைய உயரம் 8. இரண்டும் x = 2.5 என்ற சமச்சீர் அச்சிலிருந்து 4.5 அலகுகள் சமத் தொலைவில் உள்ளன." },
    historicalMarks: 8,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Set up the parabola before adding the horizontal line.", "ta": "கிடைக்கோட்டைச் சேர்க்கும் முன் பரவளையத்தை அமைக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 3}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q7': {
    understand: { en: "The target is a different quadratic from the curve specified. Moving their difference to the other side produces a straight line.", ta: "குறிப்பிட்ட வளைவரையும் இலக்கு இருபடிக் கோவையும் வேறுபடும். அவற்றின் வேறுபாட்டை மறுபக்கம் மாற்றினால் நேர்க்கோடு கிடைக்கும்." },
    plan: { en: "Rewrite the target as 2x squared minus 3x minus 5 equals x + 1. Plot the parabola and that line together.", ta: "இலக்கை 2x வர்க்கம் கழித்தல் 3x கழித்தல் 5 என்பது x + 1-க்குச் சமம் என எழுதுக. பரவளையத்தையும் அக்கோட்டையும் ஒன்றாக வரைக." },
    verify: { en: "The points (−1,0) and (3,4) satisfy both plotted equations. Their x-values also solve 2(x − 3)(x + 1) = 0.", ta: "(−1,0), (3,4) ஆகியவை வரைந்த இரு சமன்பாடுகளையும் நிறைவேற்றுகின்றன. அவற்றின் x மதிப்புகள் 2(x − 3)(x + 1) = 0-ஐயும் தீர்க்கின்றன." },
    historicalMarks: 8,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Plot the quadratic with the given leading coefficient.", "ta": "கொடுத்த முதன்மைக் கெழுவுடைய பரவளையத்தை வரைக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 3}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-16-q8': {
    understand: { en: "The product form determines the plotted curve. Its zeros belong to that curve, while the target uses the crossings with a different line.", ta: "காரணி வடிவம் வரையப்படும் வளைவரையை நிர்ணயிக்கிறது. அதன் பூச்சியங்கள் அந்த வளைவரைக்குரியவை. இலக்குச் சமன்பாடு வேறு நேர்க்கோட்டுடனான வெட்டுகளைப் பயன்படுத்துகிறது." },
    plan: { en: "Expand the given product and compare with the target. Plot y = 3x + 3 on the same axes and read where it crosses the parabola.", ta: "கொடுத்த பெருக்கலை விரித்து இலக்குடன் ஒப்பிடுக. அதே அச்சுகளில் y = 3x + 3-ஐ வரைந்து அது பரவளையத்தை வெட்டும் இடங்களைப் படிக்கவும்." },
    verify: { en: "The line and curve agree at (−2,−3) and (3,12). Substitution of −2 and 3 into x squared minus x minus six gives zero.", ta: "(−2,−3), (3,12) ஆகியவற்றில் கோடும் வளைவரையும் பொருந்துகின்றன. x வர்க்கம் கழித்தல் x கழித்தல் ஆறில் −2, 3-ஐப் பிரதியிட்டால் பூச்சியம்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Sketch the factor-form parabola before drawing the comparison line.", "ta": "ஒப்பீட்டுக் கோட்டை வரைவதற்கு முன் காரணி வடிவப் பரவளையத்தை வரைக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
  'c10-3-ex3-unit-q1': {
    understand: { en: "The four expressions share a single value. Set selected pairs equal to obtain three linear equations.", ta: "நான்கு கோவைகளுக்கும் ஒரே மதிப்பு. தேர்ந்தெடுத்த சோடிகளைச் சமப்படுத்தி மூன்று நேரியல் சமன்பாடுகளைப் பெறுக." },
    plan: { en: "Use 2x − 11 as the common expression. Solve for y and z in terms of x where possible, then substitute.", ta: "2x − 11-ஐப் பொதுக் கோவையாகப் பயன்படுத்துக. முடிந்தவரை y, z-ஐ x மூலம் எழுதி பிரதியிடுக." },
    verify: { en: "Substituting (6,2,1) makes the four expressions 1, 1, 1 and 1.", ta: "(6,2,1)-ஐப் பிரதியிட்டால் நான்கு கோவைகளும் 1, 1, 1, 1 ஆகின்றன." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use the common expression to write the first two equations.", "ta": "பொதுக் கோவையால் முதல் இரு சமன்பாடுகளை எழுதுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  },
  'c10-3-ex3-unit-q2': {
    understand: { en: "The equal-size condition is for A and C after the transfer, as the Tamil text specifies. B is unaffected by that transfer.", ta: "தமிழ் உரையின்படி மாற்றத்துக்குப் பின் A, C ஆகிய இரு பிரிவுகளின் எண்ணிக்கைகள் சமம். B பிரிவு மாறாது." },
    plan: { en: "Write the total count and the transfer relation, then translate the four-times condition. Combine the total and four-times equations first.", ta: "மொத்த எண்ணிக்கையையும் மாற்றத் தொடர்பையும் எழுதுக. நான்கு மடங்கு நிபந்தனையைச் சமன்பாடாக்கி முதலில் மொத்தச் சமன்பாட்டுடன் இணைக்கவும்." },
    verify: { en: "The counts 42, 78 and 30 total 150. The transfer makes A and C both 36, and 4 × 30 − 42 equals 78.", ta: "42, 78, 30 கூடுதல் 150. மாற்றத்துக்குப் பின் A, C இரண்டும் 36. 4 × 30 − 42 = 78." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Translate the three statements into equations.", "ta": "மூன்று கூற்றுகளையும் சமன்பாடுகளாக மாற்றுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q3': {
    understand: { en: "Hundreds, tens and units are digit values. Interchanging two digits changes their place-value multipliers.", ta: "நூறு, பத்து, ஒன்று இடங்களில் உள்ளவை இலக்க மதிப்புகள். இரு இலக்கங்களை மாற்றினால் அவற்றின் இடமதிப்புப் பெருக்கிகள் மாறுகின்றன." },
    plan: { en: "Use the reversal to relate the end digits. Express the tens digit with that relation and substitute in the other place-value equation.", ta: "தலைகீழ் மாற்றத்தால் முனை இலக்குகளைத் தொடர்புபடுத்துக. அதனால் பத்து இலக்கை எழுதி மற்ற இடமதிப்புச் சமன்பாட்டில் பிரதியிடுக." },
    verify: { en: "Swapping 1 and 5 in 153 gives 513, which equals 3 × 153 + 54. Also 153 + 198 = 351 and 5 − 1 = 2(5 − 3).", ta: "153-இல் 1, 5-ஐ மாற்றினால் 513 = 3 × 153 + 54. மேலும் 153 + 198 = 351 மற்றும் 5 − 1 = 2(5 − 3)." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the equation from reversing the digits.", "ta": "இலக்கங்களைத் தலைகீழாக்குவதிலிருந்து சமன்பாட்டை எழுதுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-3-ex3-unit-q4': {
    understand: { en: "Treat k as a symbolic variable. The two full expressions have a shared polynomial factor.", ta: "k-ஐக் குறியீட்டு மாறியாகக் கொள்க. இரு முழுக் கோவைகளுக்கும் ஒரு பொதுப் பல்லுறுப்புக் காரணி உள்ளது." },
    plan: { en: "Group terms in each expression to find the common factor, then form the least common multiple from the required factors.", ta: "ஒவ்வொரு கோவையிலும் உறுப்புகளைத் தொகுத்துப் பொதுக்காரணியைக் காண்க. பின்னர் தேவைப்படும் காரணிகளால் மீச்சிறு பொது மடங்கை உருவாக்குக." },
    verify: { en: "Dividing the resulting product by the first expression leaves kx − y. Dividing it by the second leaves kx + y.", ta: "கிடைத்த பெருக்கலை முதல் கோவையால் வகுத்தால் kx − y, இரண்டாம் கோவையால் வகுத்தால் kx + y கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Factor the first polynomial by grouping.", "ta": "முதல் பல்லுறுப்புக்கோவையை உறுப்புத் தொகுப்பால் காரணிப்படுத்துக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q5': {
    understand: { en: "The printed list contains three polynomials, in descending degrees four, three and two.", ta: "அச்சிட்ட பட்டியலில் இறங்கு படிகளில் நான்கு, மூன்று, இரண்டு படியுடைய மூன்று பல்லுறுப்புக்கோவைகள் உள்ளன." },
    plan: { en: "Use polynomial division successively. Once a remainder is zero, retain the last nonzero divisor and compare it with the remaining polynomial.", ta: "பல்லுறுப்புக் கோவை வகுத்தலைத் தொடர்ச்சியாகப் பயன்படுத்துக. மீதி பூச்சியமானால் கடைசி பூச்சியமற்ற வகுத்தியை வைத்துப் பிற கோவையுடன் ஒப்பிடுக." },
    verify: { en: "The cubic is (x + 1)³ and the quadratic is (x + 1)². The quartic is (2x + 7) times the cubic, so the quadratic divides all three and is already a member of the list.", ta: "மூன்றாம் படிக் கோவை (x + 1)³, இருபடி (x + 1)². நான்காம் படிக் கோவை மூன்றாம் படியின் (2x + 7) மடங்கு. எனவே பட்டியலிலுள்ள இருபடி மூன்றையும் வகுக்கிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Divide the quartic by the cubic first.", "ta": "முதலில் நான்காம் படிக் கோவையை மூன்றாம் படிக் கோவையால் வகுக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q6-i': {
    understand: { en: "Writing u = x raised to a power makes the numerator a difference of cubes. Use the domain on which that real power is defined.", ta: "u என்பதை x-இன் a அடுக்கு எனக் கொண்டால் தொகுதி கன வேறுபாடு. அந்த மெய் அடுக்கு வரையறுக்கப்படும் பகுதியைப் பயன்படுத்துக." },
    plan: { en: "Factor u cubed minus eight. Verify that the quadratic denominator is positive before cancelling it.", ta: "u-இன் கனம் கழித்தல் எட்டை காரணிப்படுத்துக. இருபடிப் பகுதி நேர்மம் என்று பார்த்துப் பின்னர் நீக்குக." },
    verify: { en: "Multiplying u − 2 by u² + 2u + 4 gives u³ − 8. The denominator is (u + 1)² + 3, hence never zero for real u.", ta: "u − 2, u² + 2u + 4 ஆகியவற்றைப் பெருக்கினால் u³ − 8. பகுதி (u + 1)² + 3 என்பதால் மெய் u-க்கு ஒருபோதும் பூச்சியமல்ல." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use a substitution and factor the difference of cubes.", "ta": "மாற்றீட்டைப் பயன்படுத்திக் கனங்களின் வேறுபாட்டைக் காரணிப்படுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-unit-q6-ii': {
    understand: { en: "The numerator has four terms. The denominator is always negative on the real domain and has a factor proportional to the grouped numerator factor.", ta: "தொகுதியில் நான்கு உறுப்புகள். மெய் பகுதியில் பகுதி எப்போதும் எதிர்மம். அதன் காரணி தொகுப்பால் பெற்ற தொகுதிக் காரணிக்கு நேர்விகிதத்தில் உள்ளது." },
    plan: { en: "Group the numerator in pairs, then factor the denominator by taking out −2. Cancel the common positive factor 5x² + 2.", ta: "தொகுதி உறுப்புகளைச் சோடிகளாகத் தொகுக்கவும். பகுதியில் −2-ஐப் பொதுக்காரணியாக எடுக்கவும். நேர்மப் பொதுக்காரணி 5x² + 2-ஐ நீக்குக." },
    verify: { en: "Multiplying −x + 5/2 by −4 − 10x² gives the original cubic expression, verifying the simplification.", ta: "−x + 5/2-ஐ −4 − 10x²-ஆல் பெருக்கினால் தொடக்கக் கனக் கோவை கிடைக்கிறது. சுருக்கம் உறுதியாகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Factor the numerator by grouping.", "ta": "தொகுதியை உறுப்புத் தொகுப்பால் காரணிப்படுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-unit-q7': {
    understand: { en: "The original fractions require nonzero p, q, r and q + r. The denominator of the outer quotient also requires p different from q + r.", ta: "தொடக்கப் பின்னங்களுக்கு p, q, r, q + r பூச்சியமல்ல. வெளிப் பின்னத்தின் பகுதிக்காக p, q + r-க்கு வேறாக வேண்டும்." },
    plan: { en: "Combine each sum or difference of reciprocal terms. Factor the other multiplied numerator as a difference of squares, then cancel.", ta: "தலைகீழி உறுப்புகளின் கூடுதல், வேறுபாட்டைத் தனித்தனியாக இணைக்கவும். பெருக்கப்படும் மற்ற தொகுதியை வர்க்க வேறுபாடாகக் காரணிப்படுத்தி நீக்குக." },
    verify: { en: "With p = 1, q = 2, r = 3, the outer quotient is 3/2 and the other factor is 2. Their product 3 equals 36/12 in the reduced form.", ta: "p = 1, q = 2, r = 3 எனில் வெளிப் பின்னம் 3/2, மற்ற காரணி 2. பெருக்கல் 3. சுருக்கிய வடிவத்தில் 36/12-ம் 3." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Combine the reciprocal terms above and below the division.", "ta": "வகுத்தலின் மேலும் கீழுமுள்ள தலைகீழி உறுப்புகளை இணைக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q8': {
    understand: { en: "The times are in the ratio 1:2:3, so their hourly work rates are their reciprocals. The combined rate is one store in six hours.", ta: "நேரங்கள் 1:2:3 விகிதத்தில் உள்ளன. மணிநேர வேலை வீதங்கள் அவற்றின் தலைகீழிகள். கூட்டுவீதம் ஆறு மணி நேரத்தில் ஒரு கடை." },
    plan: { en: "Write Arul's time as h and use 2h and 3h for the others. Add the three hourly rates and solve.", ta: "அருளின் நேரம் h என்க. மற்றவர்களுக்கு 2h, 3h. மூன்று மணிநேர வீதங்களையும் கூட்டித் தீர்க்கவும்." },
    verify: { en: "With times 11, 22 and 33 hours, their rates in sixty-sixths are 6, 3 and 2. The sum 11/66 is exactly one sixth.", ta: "நேரங்கள் 11, 22, 33 எனில் அறுபத்தாறில் வீதங்கள் முறையே 6, 3, 2 பங்கு. கூடுதல் 11/66 என்பது சரியாக ஆறில் ஒரு பங்கு." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Set up the sum of the independent work rates.", "ta": "தனித்தனி வேலை வீதங்களின் கூடுதலை அமைக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q9': {
    understand: { en: "The quartic is the square of a quadratic. For the principal square root, also check the sign of the recovered quadratic.", ta: "நான்காம் படிக் கோவை ஓர் இருபடிக் கோவையின் வர்க்கம். முதன்மை வர்க்கமூலத்துக்கு மீட்ட இருபடிக் கோவையின் குறியையும் சரிபார்க்கவும்." },
    plan: { en: "Use the leading term, then match the cubic and remaining quadratic coefficients to recover the root. Complete its square to check positivity.", ta: "முதன்மை உறுப்பைப் பெற்று, கனக் கெழுவையும் மீதி இருபடிக் கெழுவையும் பொருத்தி மூலத்தைக் காண்க. நேர்மத்தைச் சோதிக்க வர்க்க நிறைவு செய்க." },
    verify: { en: "Expanding the square of 17x² − 18x + 19 gives all five original coefficients. Completing the square leaves a positive minimum 242/17.", ta: "17x² − 18x + 19-இன் வர்க்கத்தை விரித்தால் ஐந்து தொடக்கக் கெழுக்களும் வருகின்றன. வர்க்க நிறைவில் 242/17 என்ற நேர்மக் குறைந்த மதிப்பு கிடைக்கிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Recover the first two terms of the quadratic root.", "ta": "இருபடி மூலத்தின் முதல் இரு உறுப்புகளைக் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q10': {
    understand: { en: "Both square roots must exist and each is at most three, bounding y from below and above. Squaring can create extraneous roots.", ta: "இரு வர்க்கமூலங்களும் வரையறுக்கப்பட வேண்டும். ஒவ்வொன்றும் அதிகபட்சம் மூன்று. இதனால் y-க்கு கீழ், மேல் வரம்புகள் கிடைக்கும். வர்க்கப்படுத்தலில் பொருந்தா மூலங்கள் தோன்றலாம்." },
    plan: { en: "Isolate one square root and square. Isolate the remaining root and square again, then check candidates in the original equation.", ta: "ஒரு வர்க்கமூலத்தைத் தனியாக்கி வர்க்கப்படுத்துக. மீதியுள்ள மூலத்தையும் தனியாக்கி மீண்டும் வர்க்கப்படுத்துக. தொடக்கச் சமன்பாட்டில் மூலங்களைச் சரிபார்க்கவும்." },
    verify: { en: "At y = 3 the terms are 2 and 1, totaling 3. The algebraic candidate 63 lies above the permitted upper bound 7.", ta: "y = 3 எனில் உறுப்புகள் 2, 1. கூடுதல் 3. இயற்கணிதத்தில் கிடைத்த 63, அனுமதிக்கப்பட்ட மேல் வரம்பு 7-ஐவிட அதிகம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the allowable interval before squaring.", "ta": "வர்க்கப்படுத்துவதற்கு முன் அனுமதிக்கப்பட்ட இடைவெளியைக் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  },
  'c10-3-ex3-unit-q11': {
    understand: { en: "The current subtracts 4 km/h upstream and adds 4 downstream. The still-water speed must exceed 4.", ta: "நீரோட்டம் எதிர்த்திசையில் மணிக்கு 4 கி.மீ-ஐக் குறைத்து, உடன்திசையில் 4-ஐக் கூட்டுகிறது. அமைதிநீர் வேகம் 4-ஐவிட அதிகமாக வேண்டும்." },
    plan: { en: "Write the two travel times as distance over speed. Set upstream time minus downstream time to 1.6 and solve.", ta: "இரு பயண நேரங்களையும் தொலைவு வகுத்தல் வேகம் என எழுதுக. எதிர்நீர்ப் பயண நேரம் கழித்தல் உடன்நீர்ப் பயண நேரத்தை 1.6 ஆகச் சமப்படுத்துக." },
    verify: { en: "At 14 km/h the travel speeds are 10 and 18. Times for 36 km are 3.6 and 2 hours, with difference 1.6.", ta: "மணிக்கு 14 கி.மீ எனில் பயண வேகங்கள் 10, 18. 36 கி.மீ-க்கு நேரங்கள் 3.6, 2 மணி. வேறுபாடு 1.6." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Express the upstream and downstream times.", "ta": "எதிர்நீர், உடன்நீர்ப் பயண நேரங்களை எழுதுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q12': {
    understand: { en: "A rectangle with the requested perimeter has length plus breadth 160 m. Both dimensions must be positive and have product 4800.", ta: "கேட்ட சுற்றளவுள்ள செவ்வகத்தின் நீளம் கூட்டல் அகலம் 160 மீ. இரு அளவுகளும் நேர்மம்; பெருக்கல் 4800 ஆக வேண்டும்." },
    plan: { en: "Use the sum to write one dimension in terms of the other. Solve the product equation and recover the two dimensions.", ta: "கூடுதலால் ஓர் அளவை மற்ற அளவின் மூலம் எழுதுக. பெருக்கல் சமன்பாட்டைத் தீர்த்து இரு அளவுகளையும் பெறுக." },
    verify: { en: "The 120 m and 40 m sides give perimeter 320 m and area 4800 square metres, so the park is feasible.", ta: "120 மீ, 40 மீ பக்கங்கள் 320 மீ சுற்றளவையும் 4800 சதுர மீ பரப்பையும் தருகின்றன. எனவே பூங்காவை அமைக்க முடியும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the two conditions for length and breadth.", "ta": "நீளம், அகலத்திற்கான இரு நிபந்தனைகளையும் எழுதுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q13': {
    understand: { en: "The elapsed and remaining minutes from 2 pm to 3 pm add to 60. The elapsed time cannot be negative.", ta: "பிற்பகல் 2 மணி முதல் 3 மணி வரை கடந்த, மீதமுள்ள நிமிடங்கள் கூடி 60. கடந்த நேரம் எதிர்மமாக முடியாது." },
    plan: { en: "Set the remaining time 60 − t equal to the stated three-less expression. Factor the quadratic and keep the time in the allowed range.", ta: "மீதமுள்ள நேரம் 60 − t-ஐ மூன்று குறைவான கொடுத்த கோவைக்குச் சமப்படுத்துக. இருபடியைக் காரணிப்படுத்தி அனுமதிக்கப்பட்ட நேரத்தைத் தேர்க." },
    verify: { en: "At t = 14 the remaining time is 46 minutes. Fourteen squared divided by four gives 49, which is 3 more than 46.", ta: "t = 14 எனில் மீதிநேரம் 46 நிமிடங்கள். 14-இன் வர்க்கத்தை நான்கால் வகுத்தால் 49. அது 46-ஐவிட 3 அதிகம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Translate the two expressions for remaining time.", "ta": "மீதிநேரத்தின் இரு கோவைகளையும் எழுதுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q14': {
    understand: { en: "If there are n original rows, there are n seats in each. After the change the row count is 2n and the seats per row are n − 5.", ta: "தொடக்கத்தில் n வரிசைகள் எனில் வரிசைக்கு n இருக்கைகள். மாற்றத்தின் பின் 2n வரிசைகளும் வரிசைக்கு n − 5 இருக்கைகளும் உள்ளன." },
    plan: { en: "Subtract the original seat total from the changed total and set it equal to 375. Solve while requiring n greater than five.", ta: "மாறிய மொத்தத்திலிருந்து தொடக்க மொத்தத்தைக் கழித்து 375-க்குச் சமப்படுத்துக. n ஐந்தைவிடப் பெரியது என்ற நிபந்தனையுடன் தீர்க்கவும்." },
    verify: { en: "Originally there are 25 × 25 = 625 seats. After the change there are 50 × 20 = 1000 seats, an increase of 375.", ta: "தொடக்கத்தில் 25 × 25 = 625 இருக்கைகள். மாற்றத்திற்குப் பின் 50 × 20 = 1000. அதிகரிப்பு 375." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Build the equation for the increase in seats.", "ta": "இருக்கைகள் அதிகரிப்புக்கான சமன்பாட்டை அமைக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q15-i': {
    understand: { en: "Both roots are shifted by two. The original roots may be complex, but their sum and product still follow the coefficient relationships.", ta: "இரு மூலங்களும் இரண்டு அளவு நகர்த்தப்படுகின்றன. தொடக்க மூலங்கள் கலப்பு எண்களாக இருக்கலாம்; அவற்றின் கூடுதல், பெருக்கல் கெழுத் தொடர்புகளைப் பின்பற்றும்." },
    plan: { en: "Use the original sum and product to calculate those of the shifted pair, then form a monic polynomial.", ta: "தொடக்கக் கூடுதல், பெருக்கலால் நகர்த்திய இணையின் கூடுதல், பெருக்கலைக் கணக்கிட்டு முதன்மைக் கெழு ஒன்று கொண்ட கோவையை அமைக்கவும்." },
    verify: { en: "Substitute x − 2 for the original polynomial variable. Expanding (x − 2)² − 2(x − 2) + 3 gives x² − 6x + 11.", ta: "தொடக்கக் கோவையின் மாறிக்கு x − 2-ஐப் பிரதியிடுக. (x − 2)² − 2(x − 2) + 3-ஐ விரித்தால் x² − 6x + 11." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the original sum and product of roots.", "ta": "தொடக்க மூலங்களின் கூடுதலையும் பெருக்கலையும் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q15-ii': {
    understand: { en: "Both transformed fractions are defined because −1 is not a root of x² − 2x + 3.", ta: "−1 என்பது x² − 2x + 3-இன் மூலம் அல்ல. எனவே மாற்றிய இரு பின்னங்களும் வரையறுக்கப்படும்." },
    plan: { en: "Use common denominators for the new sum and product, express them through the old sum and product, and clear coefficients' denominators.", ta: "புதிய கூடுதலுக்கும் பெருக்கலுக்கும் பொதுப் பகுதிகளைப் பயன்படுத்துக. அவற்றைப் பழைய கூடுதல், பெருக்கல் மூலம் எழுதி கெழுப் பகுதிகளை நீக்குக." },
    verify: { en: "Scale the polynomial to monic form. Its root sum is 2/3 and product is 1/3, as computed directly for the two transformed values.", ta: "கோவையை முதன்மைக் கெழு ஒன்று கொண்ட வடிவத்துக்கு மாற்றுக. அதன் மூலக் கூடுதல் 2/3, பெருக்கல் 1/3. நேரடியாகக் கணக்கிட்ட மதிப்புகள் இவையே." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read the sum and product of the original roots.", "ta": "தொடக்க மூலக் கூடுதலையும் பெருக்கலையும் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q16': {
    understand: { en: "The first equation has a known root and determines p. The second equation uses that same p and has a repeated root.", ta: "முதல் சமன்பாட்டிற்கு தெரிந்த மூலம் உள்ளது; அது p-ஐ நிர்ணயிக்கிறது. இரண்டாம் சமன்பாட்டில் அதே p உள்ளது; அது மீளும் மூலம் கொண்டது." },
    plan: { en: "Substitute −4 into the first equation. Set the discriminant of the second to zero using the resulting p.", ta: "முதல் சமன்பாட்டில் −4-ஐப் பிரதியிடுக. கிடைத்த p மூலம் இரண்டாம் சமன்பாட்டின் பகுபாட்டெண்ணைப் பூச்சியமாக்குக." },
    verify: { en: "For p = 3 the first equation vanishes at −4. With q = 9/4 the second is (x + 3/2)², confirming the equal roots.", ta: "p = 3 எனில் முதல் சமன்பாடு −4-இல் பூச்சியம். q = 9/4 எனில் இரண்டாவது (x + 3/2)². இது சம மூலங்களை உறுதிசெய்கிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use the known root to solve for p.", "ta": "தெரிந்த மூலத்தால் p-ஐத் தீர்க்கவும்."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-unit-q17-i': {
    understand: { en: "The rows identify farmers and the columns identify grains. May is twice April in each matching position.", ta: "நிரைகள் விவசாயிகளையும் நிரல்கள் தானியங்களையும் குறிக்கின்றன. பொருந்தும் ஒவ்வொரு இடத்திலும் மே விற்பனை ஏப்ரலின் இருமடங்கு." },
    plan: { en: "Write May as 2A, add it to April and halve each entry of the sum.", ta: "மே மாதத்தை 2A என எழுதி ஏப்ரலுடன் கூட்டுக. கூடுதலின் ஒவ்வொரு உறுப்பையும் பாதியாக்குக." },
    verify: { en: "For Thilagan's rice, the average of ₹500 and ₹1000 is ₹750. For Kausigan's rice, the average of ₹2500 and ₹5000 is ₹3750.", ta: "திலகனின் அரிசி விற்பனை ₹500, ₹1000 ஆகியவற்றின் சராசரி ₹750. கௌசிகனுக்கு ₹2500, ₹5000 சராசரி ₹3750." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Construct the May sales matrix.", "ta": "மே மாத விற்பனை அணியை அமைக்கவும்."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-unit-q17-ii': {
    understand: { en: "August is four monthly doubling steps after April. The factor applies to every farmer and grain combination.", ta: "ஏப்ரலுக்குப் பின் நான்கு மாத இரட்டிப்புகளைக் கடந்தது ஆகஸ்ட். ஒவ்வொரு விவசாயி, தானிய இணைக்கும் காரணி பொருந்தும்." },
    plan: { en: "List the successive matrix multiples from April through August. Multiply every April entry by the August factor.", ta: "ஏப்ரல் முதல் ஆகஸ்ட் வரையிலான அணி மடங்குகளைப் பட்டியலிடுக. ஏப்ரலின் ஒவ்வொரு உறுப்பையும் ஆகஸ்ட் காரணியால் பெருக்குக." },
    verify: { en: "A ₹500 April entry becomes ₹1000, ₹2000, ₹4000 and then ₹8000. This is multiplication by 16.", ta: "ஏப்ரலின் ₹500 உறுப்பு ₹1000, ₹2000, ₹4000, பின்னர் ₹8000 ஆகிறது. இது 16-ஆல் பெருக்குவதாகும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Count the four doubling steps from April.", "ta": "ஏப்ரலிலிருந்து நான்கு இரட்டிப்பு படிகளை எண்ணுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-unit-q18': {
    understand: { en: "Both scaled matrices have the same off-diagonal magnitudes with opposite signs. Keep the zero-sine case when solving for x.", ta: "இரு பெருக்கிய அணிகளின் மூலைவிட்டமல்லாத உறுப்புகள் சம அளவும் எதிர்க் குறிகளும் உடையவை. x-ஐத் தீர்க்கும்போது சைன் பூச்சியமான நிலையையும் காக்கவும்." },
    plan: { en: "Add the scaled matrices entrywise and compare their diagonals with the identity. Factor rather than dividing by sine immediately.", ta: "பெருக்கிய அணிகளை உறுப்புவாரியாகக் கூட்டி மூலைவிட்டங்களை அலகு அணியுடன் ஒப்பிடுக. உடனடியாகச் சைனால் வகுக்காமல் காரணிப்படுத்துக." },
    verify: { en: "At θ = 0 the second whole matrix is multiplied by zero and the first is the identity. Thus any x works. For nonzero sine, substituting x = sin θ gives both diagonal entries one.", ta: "θ = 0-இல் இரண்டாம் முழு அணி பூச்சியத்தால் பெருக்கப்படுகிறது. முதல் அணி அலகு அணி. எனவே எந்த x-ம் பொருந்தும். சைன் பூச்சியமல்லாதபோது x = sin θ என வைத்தால் இரு மூலைவிட்ட உறுப்புகளும் ஒன்று." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Multiply both matrices by their displayed factors and add.", "ta": "இரு அணிகளையும் கொடுத்த காரணிகளால் பெருக்கிக் கூட்டுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-3-ex3-unit-q19': {
    understand: { en: "The equation uses BA in that order, and C squared means C multiplied by itself.", ta: "சமன்பாட்டில் BA என்ற வரிசை பயன்படுத்தப்படுகிறது. C வர்க்கம் என்பது C-ஐ அதனாலேயே பெருக்குவது." },
    plan: { en: "Calculate BA and C², then compare their corresponding off-diagonal entries to solve for p and q.", ta: "BA, C² ஆகியவற்றைக் கணக்கிட்டு பொருந்தும் மூலைவிட்டமல்லாத உறுப்புகளை ஒப்பிட்டு p, q-ஐத் தீர்க்கவும்." },
    verify: { en: "With p = 8 and q = 4, BA has entries 0, −8, 8, 0 in row order, identical to C².", ta: "p = 8, q = 4 எனில் BA-வின் நிரை வரிசை உறுப்புகள் 0, −8, 8, 0. C²-க்கும் அதே உறுப்புகள்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find the two products to be equated.", "ta": "சமப்படுத்த வேண்டிய இரு பெருக்கல்களையும் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-3-ex3-unit-q20': {
    understand: { en: "The condition is CD = AB. Since C is on the left of D, its rows combine the unknown entries within each column separately.", ta: "நிபந்தனை CD = AB. C, D-க்கு இடப்புறம் இருப்பதால் அதன் நிரைகள் ஒவ்வொரு நிரலிலும் தெரியாத உறுப்புகளைத் தனித்தனியாக இணைக்கின்றன." },
    plan: { en: "Compute AB and let D have four unknown entries. Equate its two product columns with the two known columns, then solve each pair.", ta: "AB-ஐக் கணக்கிட்டு D-க்கு நான்கு தெரியாத உறுப்புகளை அமைக்கவும். பெருக்கலின் இரு நிரல்களையும் தெரிந்த இரு நிரல்களுடன் சமப்படுத்தித் தனித்தனியே தீர்க்கவும்." },
    verify: { en: "The proposed D gives the first product column (18,64) and the second (9,37). These are exactly the columns of AB.", ta: "பெற்ற D முதல் பெருக்கல் நிரலாக (18,64), இரண்டாவது நிரலாக (9,37) தருகிறது. இவையே AB-வின் நிரல்கள்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Calculate AB and express CD with the unknown entries.", "ta": "AB-ஐக் கணக்கிட்டு தெரியாத உறுப்புகளுடன் CD-ஐ எழுதுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
"c10-3-example-3-1": {
      understand: bilingual("The two unknowns are the present ages. Six years later, both ages increase by 6.", "தெரியாதவை இருவரின் தற்போதைய வயதுகள். ஆறு ஆண்டுகளுக்குப் பின் இருவரின் வயதும் 6 அதிகரிக்கும்."),
      plan: bilingual("Write the father’s age as six times the son’s age. Substitute that expression in the equation for the ages six years later.", "தந்தையின் வயதை மகனின் வயதின் ஆறு மடங்காக எழுதுக. ஆறு ஆண்டுகளுக்குப் பின் உள்ள வயதுச் சமன்பாட்டில் அதைப் பிரதியிடுக."),
      verify: bilingual("The age pair is 9 and 54 today. Six years later it is 15 and 60, and 60 = 4 × 15. The age difference is 45 in both cases.", "இன்றைய வயதுகள் 9, 54. ஆறு ஆண்டுகளுக்குப் பின் வயதுகள் 15, 60. 60 = 4 × 15. இரு நேரங்களிலும் வயது வித்தியாசம் 45."),
      working: {
        0: {en: "Let x be the father’s present age in years and y be the son’s present age in years. Write an equation for each date.", ta: "தந்தையின் தற்போதைய வயது x ஆண்டுகள், மகனின் தற்போதைய வயது y ஆண்டுகள் என்க. இரு நேரங்களுக்கும் தலா ஒரு சமன்பாட்டை எழுதுக.", math: display("\\begin{aligned}x&=6y\\\\x+6&=4(y+6)\\end{aligned}", "x = 6y. x + 6 = 4(y + 6)."), mathTa: display("\\begin{aligned}x&=6y\\\\x+6&=4(y+6)\\end{aligned}", "x = 6y. x + 6 = 4(y + 6).")},
        2: {math: display("\\begin{aligned}x&=6(9)=54\\\\54+6&=60=4(9+6)\\end{aligned}", "x = 6(9) = 54. 54 + 6 = 60 = 4(9 + 6)."), mathTa: display("\\begin{aligned}x&=6(9)=54\\\\54+6&=60=4(9+6)\\end{aligned}", "x = 6(9) = 54. 54 + 6 = 60 = 4(9 + 6).")},
        3: {en: "Because age increases by the same number of years for both people, the age difference x - y stays constant (45 years), while the ratio of ages decreases from 6:1 to 4:1 over 6 years.", ta: "இருவரின் வயதும் ஒரே அளவு ஆண்டுகள் அதிகரிப்பதால், வயது வேறுபாடு x - y எப்போதும் மாறாமல் (45 ஆண்டுகள்) இருக்கும்; ஆனால் வயதுகளின் விகிதம் 6 ஆண்டுகளில் 6:1-லிருந்து 4:1 ஆகக் குறைகிறது."}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{Son}&=9\\text{ years}\\\\\\text{Father}&=54\\text{ years}\\end{aligned}", "Son’s present age = 9 years. Father’s present age = 54 years."),
        ta: display("\\begin{aligned}\\text{மகன்}&=9\\text{ ஆண்டுகள்}\\\\\\text{தந்தை}&=54\\text{ ஆண்டுகள்}\\end{aligned}", "மகனின் தற்போதைய வயது 9 ஆண்டுகள். தந்தையின் தற்போதைய வயது 54 ஆண்டுகள்.")
      },
      stages: [
        stage([0], 1, "Set up the equations", "சமன்பாடுகளை அமைக்க"),
        stage([1], 1, "Solve for the son’s age", "மகனின் வயதைக் காண்க"),
        stage([2], 1, "Find the father’s age", "தந்தையின் வயதைக் காண்க"),
        stage([3], 1, "Compare the age difference", "வயது வித்தியாசத்தை ஒப்பிடுக")
      ]
    },
    "c10-3-example-3-2": {
      understand: bilingual("The same point (x, y) must satisfy both equations. Their x coefficients are 2 and 1.", "ஒரே (x, y) புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்ய வேண்டும். x இன் கெழுக்கள் 2, 1."),
      plan: bilingual("Double x + y = 1 and subtract the resulting equation from 2x − 3y = 6. Substitute the resulting y in the sum equation.", "x + y = 1 ஐ இருமடங்காக்கி கிடைத்த சமன்பாட்டை 2x − 3y = 6 இலிருந்து கழிக்க. கிடைத்த y மதிப்பைக் கூடுதல் சமன்பாட்டில் பிரதியிடுக."),
      verify: bilingual("The coordinates 9/5 and −4/5 sum to 1 and give 2(9/5) − 3(−4/5) = 6. The textbook’s Figure 3.1 illustrates the intersection of the two lines at this point.", "9/5, −4/5 ஆகிய ஆயத்தொலைகளின் கூடுதல் 1. அவை 2(9/5) − 3(−4/5) = 6 என்றும் தருகின்றன. இரு கோடுகளும் இப்புள்ளியில் வெட்டுவதைப் பாடநூலின் படம் 3.1 காட்டுகிறது."),
      working: {
        0: {en: "Label the two equations (1) and (2), multiply (2) by 2 to match the x-coefficients, subtract to solve for y, and back-substitute to find x.", ta: "இரு சமன்பாடுகளுக்கும் (1), (2) எனப் பெயரிட்டு, x-இன் கெழுக்களைச் சமமாக்க (2)-ஐ 2-ஆல் பெருக்கிக் கழித்து y-ஐயும், பின்னர் பிரதியிட்டு x-ஐயும் காண்க."},
        3: {math: display("\\begin{aligned}\\dfrac95-\\dfrac45&=1\\\\2\\left(\\dfrac95\\right)-3\\left(-\\dfrac45\\right)&=6\\end{aligned}", "9/5 − 4/5 = 1. 2(9/5) − 3(−4/5) = 6."), mathTa: display("\\begin{aligned}\\dfrac95-\\dfrac45&=1\\\\2\\left(\\dfrac95\\right)-3\\left(-\\dfrac45\\right)&=6\\end{aligned}", "9/5 − 4/5 = 1. 2(9/5) − 3(−4/5) = 6."), en: "Geometrically, 2x - 3y = 6 and x + y = 1 represent two non-parallel straight lines in the xy-plane that intersect at the unique point (9/5, -4/5).", ta: "வடிவியல் ரீதியாக 2x - 3y = 6 மற்றும் x + y = 1 ஆகியவை xy-தளத்தில் இணையற்ற இரு நேர்க்கோடுகள் ஆகும்; அவை (9/5, -4/5) என்ற ஒரே புள்ளியில் வெட்டுகின்றன."}
      },
      stages: [
        stage([0], 1, "Set up the equations", "சமன்பாடுகளை அமைக்க"),
        stage([1], 1, "Eliminate a variable", "ஒரு மாறியை நீக்குக"),
        stage([2], 1, "Find x by substitution", "பிரதியிட்டு x-ஐக் காண்க"),
        stage([3], 1, "Check the original equations", "அசல் சமன்பாடுகளைச் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-3": {
      understand: bilingual("The second equation has −z while the first and third have +z. Adding either of them to the second cancels z.", "இரண்டாம் சமன்பாட்டில் −z உள்ளது. முதல், மூன்றாம் சமன்பாடுகளில் +z உள்ளது. அவற்றில் ஒன்றை இரண்டாவதுடன் கூட்டினால் z நீங்கும்."),
      plan: bilingual("Use two pairs to form 5x + y = 7 and 3x + 4y = 11. Multiply the first by 4 and subtract the second to isolate x.", "இரு சோடிகளிலிருந்து 5x + y = 7, 3x + 4y = 11 ஆகியவற்றை அமைக்க. முதலாவதை 4 ஆல் பெருக்கி இரண்டாவதைக் கழித்து x-ஐக் காண்க."),
      verify: bilingual("The triple (1, 2, 3) gives left-hand sides 2, 5 and 6 respectively. The reduced equations determined one value of x and one value each of y and z.", "(1, 2, 3) இற்கான இடப்பக்க மதிப்புகள் முறையே 2, 5, 6. சுருக்கிய சமன்பாடுகள் x, y, z ஒவ்வொன்றுக்கும் ஒரே மதிப்பைத் தருகின்றன."),
      working: {
        0: {en: "Eliminate z using two different pairs of equations to form a two-variable system in x and y, solve for x and y, then back-substitute to find z.", ta: "இரு வேறு சமன்பாட்டு இணைகளிலிருந்து z-ஐ நீக்கி x, y-இல் இரு சமன்பாடுகளை உருவாக்கித் தீர்த்து, பின்னர் பிரதியிட்டு z-ஐக் காண்க."},
        3: {math: display("\\begin{aligned}3(1)-2(2)+3&=2\\\\2(1)+3(2)-3&=5\\\\1+2+3&=6\\end{aligned}", "3(1) − 2(2) + 3 = 2. 2(1) + 3(2) − 3 = 5. 1 + 2 + 3 = 6."), mathTa: display("\\begin{aligned}3(1)-2(2)+3&=2\\\\2(1)+3(2)-3&=5\\\\1+2+3&=6\\end{aligned}", "3(1) − 2(2) + 3 = 2. 2(1) + 3(2) − 3 = 5. 1 + 2 + 3 = 6."), en: "Each linear equation in x, y, z represents a plane in 3D space. Because the reduced system gave a unique value for every variable, the three planes meet at the single point (1, 2, 3).", ta: "x, y, z-இல் உள்ள ஒவ்வொரு நேரிய சமன்பாடும் முப்பரிமாண வெளியில் ஒரு தளத்தைக் குறிக்கும். இங்கு ஒவ்வொரு மாறிக்கும் ஒரே மதிப்பு கிடைத்ததால் மூன்று தளங்களும் (1, 2, 3) என்ற ஒரே புள்ளியில் சந்திக்கின்றன."}
      },
      stages: [
        stage([0], 1, "Set up the equations", "சமன்பாடுகளை அமைக்க"),
        stage([1], 1, "Remove z twice", "இரு சோடிகளிலும் z-ஐ நீக்குக"),
        stage([2], 1, "Solve and back-substitute", "தீர்த்துப் பின்பிரதியிடுக"),
        stage([3], 1, "Check the original equations", "அசல் சமன்பாடுகளைச் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-4": {
      understand: bilingual("The counts of first, second and third places must give both 24 prizes and 56 points. Third places equal first and second places combined.", "முதல், இரண்டாம், மூன்றாம் இடங்களின் எண்ணிக்கைகள் 24 பரிசுகளையும் 56 புள்ளிகளையும் தர வேண்டும். மூன்றாம் இடங்களின் எண்ணிக்கை முதல், இரண்டாம் இடங்களின் கூடுதலுக்குச் சமம்."),
      plan: bilingual("Use x + y = z in the prize count first. After finding z, subtract its point contribution and solve the resulting equations in x and y.", "பரிசு எண்ணிக்கைச் சமன்பாட்டில் முதலில் x + y = z ஐப் பிரதியிடுக. z-ஐக் கண்டபின் அதன் புள்ளிகளைக் கழித்து x, y உள்ள சமன்பாடுகளைத் தீர்க்க."),
      verify: bilingual("The counts 4, 8 and 12 sum to 24. The score is 5(4) + 3(8) + 12 = 56, and 4 + 8 = 12 confirms the placing condition.", "4, 8, 12 ஆகியவற்றின் கூடுதல் 24. புள்ளிகள் 5(4) + 3(8) + 12 = 56. மேலும் 4 + 8 = 12 என்பதால் இடங்களுக்கான நிபந்தனையும் நிறைவேறுகிறது."),
      working: {
        0: {en: "Let x, y, z be the numbers of first-, second-, and third-place finishers; form three equations from total prizes, total points, and the third-place relation, and substitute x + y = z first.", ta: "முதல், இரண்டாம், மூன்றாம் இடங்களைப் பெற்றவர்களின் எண்ணிக்கையை முறையே x, y, z என்க. மொத்த பரிசுகள், மொத்த புள்ளிகள் மற்றும் மூன்றாமிட நிபந்தனை ஆகியவற்றிலிருந்து மூன்று சமன்பாடுகள் அமைத்து x + y = z என்பதைப் பிரதியிட்டுத் தீர்க்கவும்."},
        3: {math: display("\\begin{aligned}4+8+12&=24\\\\5(4)+3(8)+12&=56\\\\4+8&=12\\end{aligned}", "4 + 8 + 12 = 24. 5(4) + 3(8) + 12 = 56. 4 + 8 = 12."), mathTa: display("\\begin{aligned}4+8+12&=24\\\\5(4)+3(8)+12&=56\\\\4+8&=12\\end{aligned}", "4 + 8 + 12 = 24. 5(4) + 3(8) + 12 = 56. 4 + 8 = 12."), en: "Spotting that x + y = z splits the 24 prizes exactly in half (12 third-place prizes and 12 combined first/second-place prizes) simplifies the 3×3 system into a tiny 2×2 system.", ta: "x + y = z என்பதால் மொத்த 24 பரிசுகளில் பாதி (12) மூன்றாமிடத்திற்கும், மீதி 12 முதல் மற்றும் இரண்டாம் இடங்களுக்கும் செல்வதை உடனே உணர்ந்தால் மூன்று மாறி தொகுப்பு எளிய இரு மாறி தொகுப்பாகச் சுருங்கிவிடும்."}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{First}&=4\\\\\\text{Second}&=8\\\\\\text{Third}&=12\\end{aligned}", "First place = 4. Second place = 8. Third place = 12."),
        ta: display("\\begin{aligned}\\text{முதல் இடம்}&=4\\\\\\text{இரண்டாம் இடம்}&=8\\\\\\text{மூன்றாம் இடம்}&=12\\end{aligned}", "முதல் இடம் 4. இரண்டாம் இடம் 8. மூன்றாம் இடம் 12.")
      },
      stages: [
        stage([0], 1, "Set up the equations", "சமன்பாடுகளை அமைக்க"),
        stage([1], 1, "Find the third-place count", "மூன்றாம் இட எண்ணிக்கையைக் காண்க"),
        stage([2], 1, "Find the first- and second-place counts", "முதல், இரண்டாம் இட எண்ணிக்கைகளைக் காண்க"),
        stage([3], 1, "Check all three conditions", "மூன்று நிபந்தனைகளையும் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-5": {
      understand: bilingual("The goal is to describe all solutions of the system. Two different eliminations may produce the same constraint.", "தொகுப்பின் அனைத்துத் தீர்வுகளையும் காண வேண்டும். இரு வெவ்வேறு நீக்கல்கள் ஒரே நிபந்தனையைத் தரலாம்."),
      plan: bilingual("Eliminate z from two pairs and compare the resulting equations. If they coincide, use x as a parameter and solve for the other coordinates.", "இரு சோடிகளிலிருந்து z-ஐ நீக்கிக் கிடைக்கும் சமன்பாடுகளை ஒப்பிடுக. அவை ஒன்றானால் x-ஐ அளவுருவாகக் கொண்டு மற்ற ஆயங்களைக் காண்க."),
      verify: bilingual("For (x, y, z) = (t, 3 − 2t, 1 − 3t), substituting makes the coefficients of t cancel in every original equation and leaves 5, −2 and −11.", "(x, y, z) = (t, 3 − 2t, 1 − 3t) எனப் பிரதியிட்டால் அசல் சமன்பாடுகள் ஒவ்வொன்றிலும் t உறுப்புகள் நீங்கி 5, −2, −11 எஞ்சுகின்றன."),
      working: {
        0: {en: "Eliminate z from two pairs of equations and compare the resulting equations in x and y to test whether the system is unique, dependent, or inconsistent.", ta: "இரு சமன்பாட்டு இணைகளிலிருந்து z-ஐ நீக்கி x, y-இல் கிடைக்கும் சமன்பாடுகளை ஒப்பிட்டு தீர்வின் தன்மையைக் காண்க."},
        3: {en: "Choose any real number t for x. Equation (4) gives y = 3 − 2t. Substitute x and y into equation (2) to get z = 1 − 3t. The third equation is satisfied because it gives the same condition (5).", ta: "x-க்கு t என்ற ஏதேனும் மெய்யெண்ணைத் தேர்ந்தெடுக்கவும். (4)-இல் y = 3 − 2t. x மற்றும் y-ஐ (2)-இல் பிரதியிட்டால் z = 1 − 3t. மூன்றாம் சமன்பாடும் அதே நிபந்தனையான (5)-ஐத் தருவதால் அது நிறைவடைகிறது."}
      },
      answerMath: {
        en: display("(x,y,z)=(t,3-2t,1-3t),\\quad t\\in\\mathbb R", "(x, y, z) = (t, 3 − 2t, 1 − 3t) for any real t."),
        ta: display("(x,y,z)=(t,3-2t,1-3t),\\quad t\\in\\mathbb R", "எந்த மெய்யெண் t-க்கும் (x, y, z) = (t, 3 − 2t, 1 − 3t).")
      },
      stages: [
        stage([0], 1, "Set up the equations", "சமன்பாடுகளை அமைக்க"),
        stage([1], 1, "Produce two equations in x and y", "x, y உள்ள இரு சமன்பாடுகளைப் பெறுக"),
        stage([2], 1, "Recognize the identity", "முற்றொருமையைக் கண்டறிக"),
        stage([3], 1, "Parameterize the solution set", "தீர்வுக் கணத்தை அளவுருவால் எழுதுக")
      ]
    },
    "c10-3-example-3-6": {
      understand: bilingual("The repeated elimination of y gives two constraints involving x − z. Check whether the constraints can hold together.", "y-ஐ இருமுறை நீக்கும்போது x − z கொண்ட இரு நிபந்தனைகள் கிடைக்கின்றன. அவை ஒரே நேரத்தில் நிறைவேறுமா எனச் சரிபார்க்க."),
      plan: bilingual("Add the first equation to each of the other two. Compare twice the first resulting equation with the second one.", "முதல் சமன்பாட்டை மற்ற இரு சமன்பாடுகளுடனும் தனித்தனியாகக் கூட்டுக. கிடைத்த முதல் சமன்பாட்டின் இருமடங்கை இரண்டாவதுடன் ஒப்பிடுக."),
      verify: bilingual("The first reduced equation requires x − z = 2 and the second requires x − z = 3/2. These values differ, which confirms there is no solution.", "சுருக்கிய முதல் சமன்பாட்டின்படி x − z = 2, இரண்டாவதின்படி x − z = 3/2. மதிப்புகள் வேறுபடுவதால் தீர்வு இல்லை."),
      working: {
        0: {en: "Eliminate y from two pairs of equations to get two equations in x and z, then eliminate x and z to check consistency.", ta: "இரு சமன்பாட்டு இணைகளிலிருந்து y-ஐ நீக்கி x, z-இல் இரு சமன்பாடுகள் அமைத்து, அவற்றைச் சுருக்கித் தொகுப்பின் ஒருங்கமைவைச் சரிபார்க்கவும்."},
        3: {math: display("0\\ne-1\\implies\\text{no solution}", "0 ≠ −1, so no solution."), mathTa: display("0\\ne-1\\implies\\text{தீர்வு இல்லை}", "0 ≠ −1 என்பதால் தீர்வு இல்லை."), en: "Reaching the false statement 0 = -1 proves no triple (x, y, z) can satisfy both x - z = 2 and 2x - 2z = 3 simultaneously. Hence the system is inconsistent and has no solution.", ta: "0 = -1 என்ற முரண்பாடு கிடைப்பதால் x - z = 2 மற்றும் 2x - 2z = 3 இரண்டையும் ஒரே நேரத்தில் நிறைவு செய்யும் (x, y, z) எதுவும் இல்லை. எனவே தொகுப்பு ஒருங்கமைவற்றது; தீர்வு இல்லை."}
      },
      answerMath: {
        en: display("\\text{No solution}", "The system has no solution."),
        ta: display("\\text{தீர்வு இல்லை}", "இத்தொகுப்பிற்குத் தீர்வு இல்லை.")
      },
      stages: [
        stage([0], 1, "Set up the equations", "சமன்பாடுகளை அமைக்க"),
        stage([1], 1, "Remove y from both pairs", "இரு சோடிகளிலும் y-ஐ நீக்குக"),
        stage([2], 1, "Subtract to test consistency", "இயைபைச் சோதிக்கக் கழிக்க"),
        stage([3], 1, "Conclude from the contradiction", "முரண்பாட்டிலிருந்து முடிவு செய்க")
      ]
    },
    "c10-3-example-3-7": {
      understand: bilingual("A chain of equal expressions gives two independent equalities. The additional sum y/3 + z/2 = 13 gives a third equation.", "சமமான கோவைகளின் தொடரிலிருந்து இரு தனிச் சமன்பாடுகள் கிடைக்கின்றன. y/3 + z/2 = 13 மூன்றாவது சமன்பாட்டைத் தருகிறது."),
      plan: bilingual("Compare x/2 − 1 with each of the other chained expressions. Clear denominators in the three equations and eliminate z, then y.", "x/2 − 1 ஐ தொடரிலுள்ள மற்ற இரு கோவைகளுடனும் ஒப்பிடுக. மூன்று சமன்பாடுகளின் பகுதிகளை நீக்கி முதலில் z, பின்னர் y ஐ நீக்குக."),
      verify: bilingual("At x = 10, y = 18 and z = 14, each expression in the equality chain is 4. The other equation has left side 6 + 7 = 13.", "x = 10, y = 18, z = 14 எனில் தொடரிலுள்ள ஒவ்வொரு கோவையும் 4. மற்ற சமன்பாட்டின் இடப்பக்கம் 6 + 7 = 13."),
      working: {
        0: {math: display("\\begin{aligned}\\dfrac x2-1&=\\dfrac y6+1=\\dfrac z7+2\\\\\\dfrac y3+\\dfrac z2&=13\\end{aligned}", "x/2 − 1 = y/6 + 1 = z/7 + 2. y/3 + z/2 = 13."), mathTa: display("\\begin{aligned}\\dfrac x2-1&=\\dfrac y6+1=\\dfrac z7+2\\\\\\dfrac y3+\\dfrac z2&=13\\end{aligned}", "x/2 − 1 = y/6 + 1 = z/7 + 2. y/3 + z/2 = 13."), en: "Split the chained equality into two separate equations, clear all denominators by multiplying by each LCM, and solve the resulting integer linear system.", ta: "தொடர் சமன்பாட்டை இரு தனிச் சமன்பாடுகளாகப் பிரித்து, மீ.சி.ம-வால் பெருக்கிப் பின்னங்களை நீக்கி, கிடைக்கும் முழு எண் நேரிய தொகுப்பைத் தீர்க்கவும்."},
        3: {math: display("\\begin{aligned}\\dfrac{10}{2}-1&=\\dfrac{18}{6}+1=\\dfrac{14}{7}+2=4\\\\\\dfrac{18}{3}+\\dfrac{14}{2}&=6+7=13\\end{aligned}", "10/2 − 1 = 18/6 + 1 = 14/7 + 2 = 4. 18/3 + 14/2 = 6 + 7 = 13."), mathTa: display("\\begin{aligned}\\dfrac{10}{2}-1&=\\dfrac{18}{6}+1=\\dfrac{14}{7}+2=4\\\\\\dfrac{18}{3}+\\dfrac{14}{2}&=6+7=13\\end{aligned}", "10/2 − 1 = 18/6 + 1 = 14/7 + 2 = 4. 18/3 + 14/2 = 6 + 7 = 13."), en: "Notice an even faster check: substituting x = 10, y = 18, z = 14 makes every part of the chained equation equal to 4, and 18/3 + 14/2 = 6 + 7 = 13.", ta: "சரிபார்ப்பு: x = 10, y = 18, z = 14 எனப் பிரதியிட்டால் தொடர் சமன்பாட்டின் மூன்று பகுதிகளும் 4 எனச் சமமாகும்; மேலும் 18/3 + 14/2 = 6 + 7 = 13 என நிறைவாகிறது."}
      },
      stages: [
        stage([0], 1, "Read the chained equalities", "தொடர்ச் சமன்பாடுகளைப் படிக்க"),
        stage([1], 1, "Clear the three denominators", "மூன்று சமன்பாடுகளின் பகுதிகளை நீக்குக"),
        stage([2], 1, "Eliminate and back-substitute", "நீக்கிப் பின்பிரதியிடுக"),
        stage([3], 1, "Check the original equations", "அசல் சமன்பாடுகளைச் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-8": {
      understand: bilingual("The variables occur only through their reciprocals and must all be nonzero. Replace those reciprocals with three new variables.", "மாறிகள் அவற்றின் தலைகீழிகளாக மட்டுமே வருகின்றன. அவை பூச்சியமல்லாமல் இருக்க வேண்டும். தலைகீழிகளுக்குப் பதிலாக மூன்று புதிய மாறிகளை எடுக்க."),
      plan: bilingual("Write p = 1/x, q = 1/y, r = 1/z and clear fractions. Use q = 3p before solving for p and r, then invert the solutions.", "p = 1/x, q = 1/y, r = 1/z என எழுதி பகுதிகளை நீக்குக. p, r ஐக் காணும்முன் q = 3p ஐப் பயன்படுத்துக. பின்னர் தீர்வுகளின் தலைகீழிகளை எடுக்க."),
      verify: bilingual("For x = 3, y = 1 and z = 2, the first left side is 1/6 + 1/4 − 1/6 = 1/4. The middle equation reads 1/3 = 1/3. The last left side is 1/3 − 1/5 + 2 = 32/15.", "x = 3, y = 1, z = 2 எனில் முதல் இடப்பக்கம் 1/6 + 1/4 − 1/6 = 1/4. நடுச் சமன்பாடு 1/3 = 1/3. கடைசி இடப்பக்கம் 1/3 − 1/5 + 2 = 32/15."),
      working: {
        0: {math: display("\\begin{aligned}p=\\dfrac1x,\\quad q=\\dfrac1y,\\quad r=\\dfrac1z\\\\\\dfrac p2+\\dfrac q4-\\dfrac r3=\\dfrac14\\\\p=\\dfrac q3\\\\p-\\dfrac q5+4r=\\dfrac{32}{15}\\end{aligned}", "p = 1/x, q = 1/y, r = 1/z. p/2 + q/4 − r/3 = 1/4. p = q/3. p − q/5 + 4r = 32/15."), mathTa: display("\\begin{aligned}p=\\dfrac1x,\\quad q=\\dfrac1y,\\quad r=\\dfrac1z\\\\\\dfrac p2+\\dfrac q4-\\dfrac r3=\\dfrac14\\\\p=\\dfrac q3\\\\p-\\dfrac q5+4r=\\dfrac{32}{15}\\end{aligned}", "p = 1/x, q = 1/y, r = 1/z. p/2 + q/4 − r/3 = 1/4. p = q/3. p − q/5 + 4r = 32/15."), en: "Substitute p = 1/x, q = 1/y, r = 1/z to turn the non-linear equations into linear equations, clear fractions, solve for (p, q, r), and invert to recover (x, y, z).", ta: "p = 1/x, q = 1/y, r = 1/z எனப் பிரதியிட்டு நேரிய சமன்பாடுகளாக மாற்றி, பின்னங்களை நீக்கி (p, q, r) கண்டு, தலைகீழியாக்கி (x, y, z) பெறுக."},
        3: {en: "Because variables appear in the denominators, the original equations are non-linear (with x, y, z ≠ 0), yet linear in their reciprocals. Inverting p, q, r gives the final solution.", ta: "மாறிகள் பகுதிகளில் உள்ளதால் இவை நேரிய சமன்பாடுகள் அல்ல (x, y, z ≠ 0); ஆனால் அவற்றின் தலைகீழிகளில் நேரியவை. p, q, r-ஐத் தலைகீழியாக்க இறுதித் தீர்வு கிடைக்கும்."}
      },
      stages: [
        stage([0], 1, "Introduce the reciprocals", "தலைகீழிகளைப் புதிய மாறிகளாக எடுக்க"),
        stage([1], 1, "Clear denominators", "பகுதிகளை நீக்குக"),
        stage([2], 1, "Solve the linear system", "நேரியல் தொகுப்பைத் தீர்க்க"),
        stage([3], 1, "Recover the original variables", "அசல் மாறிகளைக் காண்க")
      ]
    },
"c10-3-example-3-10": {
      understand: bilingual("Both inputs are cubics with numerical content 1. Find the common polynomial factor using division.", "இரண்டும் மூன்றாம் படிக் கோவைகள். ஒவ்வொன்றின் கெழுக்களின் மீ.பெ.வ. 1. வகுத்தல் முறையில் பொதுக்காரணியைக் காண்க."),
      plan: bilingual("Divide the cubic with leading coefficient 2 by the monic cubic. Take the primitive part of the remainder and continue until the next remainder is zero.", "முதல் கெழு 2 கொண்ட மூன்றாம் படிக் கோவையை முதல் கெழு 1 கொண்ட கோவையால் வகுக்க. மீதியிலிருந்து எண் காரணியை நீக்கி அடுத்த மீதி பூச்சியமாகும்வரை தொடர்க."),
      verify: bilingual("The two quotients by x² − x + 1 are 2x − 3 and x + 2. Their roots differ, and their numerical contents are 1.", "x² − x + 1 ஆல் வகுத்த ஈவுகள் 2x − 3, x + 2. அவற்றின் மூலங்கள் வேறுபடுகின்றன. ஒவ்வொன்றின் கெழுக்களின் மீ.பெ.வ. 1."),
      working: {
        0: {math: display("\\begin{aligned}f(x)&=2x^3-5x^2+5x-3\\\\g(x)&=x^3+x^2-x+2\\end{aligned}", "f(x) = 2x³ − 5x² + 5x − 3. g(x) = x³ + x² − x + 2."), mathTa: display("\\begin{aligned}f(x)&=2x^3-5x^2+5x-3\\\\g(x)&=x^3+x^2-x+2\\end{aligned}", "f(x) = 2x³ − 5x² + 5x − 3. g(x) = x³ + x² − x + 2."), en: "Both polynomials have degree 3, so choose the one with the larger leading coefficient as the dividend f(x) and apply the Euclidean polynomial division algorithm until the remainder is 0.", ta: "இரு கோவைகளும் படி 3 கொண்டவை; பெரிய தலையாயக் கெழு கொண்டதை வகுபடும் கோவை f(x) என எடுத்து, மீதி 0 ஆகும் வரை பல்லுறுப்புக்கோவை வகுத்தல் வழிமுறையைப் பயன்படுத்துக."},
        1: {math: display("\\begin{aligned}f(x)&=2g(x)+(-7x^2+7x-7)\\\\-7x^2+7x-7&=-7(x^2-x+1)\\end{aligned}", "f(x) = 2g(x) + (−7x² + 7x − 7). −7x² + 7x − 7 = −7(x² − x + 1)."), mathTa: display("\\begin{aligned}f(x)&=2g(x)+(-7x^2+7x-7)\\\\-7x^2+7x-7&=-7(x^2-x+1)\\end{aligned}", "f(x) = 2g(x) + (−7x² + 7x − 7). −7x² + 7x − 7 = −7(x² − x + 1).")},
        3: {mathTa: display("\\text{மீ.பெ.வ}(f(x),\\, g(x)) = x^2 - x + 1", "மீ.பெ.வ(f(x), g(x)) = x² − x + 1."), en: "Dropping a non-zero constant factor (like -7) from a remainder never changes the polynomial GCD up to a constant, while keeping all coefficients integers so fractions are avoided.", ta: "மீதியிலிருந்து -7 போன்ற பூச்சியமற்ற மாறிலிக் காரணியை நீக்குவது பல்லுறுப்புக்கோவை மீ.பெ.வ-வை மாற்றாது; அதோடு பின்னங்கள் இன்றி முழு எண்களில் வகுத்தலை எளிதாக்கும்."}
      },
      stages: [
        stage([0], 1, "Identify the two cubics", "இரு மூன்றாம் படிக் கோவைகளைக் காண்க"),
        stage([1], 1, "Find the primitive remainder", "மீதியிலிருந்து எண் காரணியை நீக்குக"),
        stage([2], 1, "Check the next remainder", "அடுத்த மீதியைச் சரிபார்க்க"),
        stage([3], 1, "Read the polynomial GCD", "பல்லுறுப்புக் கோவைகளின் மீ.பெ.வ.யைக் காண்க")
      ]
    },
    "c10-3-example-3-11": {
      understand: bilingual("The first cubic has numerical content 6, and the second has content 3. Their GCD can include a numerical factor as well as a factor involving x.", "முதல் மூன்றாம் படிக் கோவையின் பொது எண் காரணி 6, இரண்டாவதின் பொது எண் காரணி 3. மீ.பெ.வ.யில் எண் காரணியும் x கொண்ட காரணியும் இருக்கலாம்."),
      plan: bilingual("Extract 6 and 3, find the GCD of the two remaining cubics by division, then restore the common numerical factor.", "6, 3 ஆகியவற்றை வெளியே எடுக்க. எஞ்சிய மூன்றாம் படிக் கோவைகளின் மீ.பெ.வ.யை வகுத்தல் முறையில் கண்டு, பொது எண் காரணியை மீண்டும் பெருக்குக."),
      verify: bilingual("The quotients by 3(x − 2) are 2(x² − 3x + 4) and x² − 2x + 3. The primitive quadratics differ by −x + 1 and neither vanishes at x = 1.", "3(x − 2) ஆல் வகுத்த ஈவுகள் 2(x² − 3x + 4), x² − 2x + 3. இரண்டாம் படிப் பகுதிகளின் வித்தியாசம் −x + 1. x = 1 இல் இரண்டும் பூச்சியமாவதில்லை."),
      working: {
        0: {mathTa: display("\\begin{aligned} f(x) &= 6(x^3 - 5x^2 + 10x - 8) \\\\ g(x) &= 3(x^3 - 4x^2 + 7x - 6),\\quad \\text{மீ.பெ.வ}(6, 3) = 3 \\end{aligned}", "f(x) = 6(x³ − 5x² + 10x − 8), g(x) = 3(x³ − 4x² + 7x − 6). மீ.பெ.வ(6, 3) = 3."), en: "Factor out the numerical content (6 and 3) first, find the GCD of the two monic cubic polynomials by repeated division, and multiply by GCD(6, 3) = 3 at the end.", ta: "முதலில் எண் காரணிகளை (6 மற்றும் 3) வெளியே எடுத்து, மீதமுள்ள இரு முப்படிப் பல்லுறுப்புக்கோவைகளின் மீ.பெ.வ-வை வகுத்தல் முறையில் கண்டு, இறுதியில் மீ.பெ.வ(6, 3) = 3-ஆல் பெருக்கவும்."},
        3: {mathTa: display("\\text{மீ.பெ.வ}\\bigl(f(x),\\, g(x)\\bigr) = 3(x - 2)", "மீ.பெ.வ(f(x), g(x)) = 3(x − 2)."), en: "Never forget to re-attach the numerical GCD! The monic polynomial GCD is x - 2, and multiplying by GCD(6, 3) = 3 gives 3(x - 2).", ta: "எண் கெழுக்களின் மீ.பெ.வ-வை இறுதியில் பெருக்க மறக்கக் கூடாது. பல்லுறுப்புக்கோவை மீ.பெ.வ (x - 2) உடன் மீ.பெ.வ(6, 3) = 3-ஐப் பெருக்க 3(x - 2) கிடைக்கும்."}
      },
      stages: [
        stage([0], 1, "Take out the numerical contents", "பொது எண் காரணிகளை வெளியே எடுக்க"),
        stage([1], 1, "Find the first remainder", "முதல் மீதியைக் காண்க"),
        stage([2], 1, "Continue to zero remainder", "பூச்சிய மீதி வரும்வரை தொடர்க"),
        stage([3], 1, "Restore the common numerical factor", "பொது எண் காரணியை மீண்டும் பெருக்குக")
      ]
    },
    "c10-3-example-3-12": {
      understand: bilingual("The four parts include monomials, differences of squares and a difference of cubes. Each asks for the least common multiple of its own group.", "நான்கு உட்பிரிவுகளில் ஓருறுப்புக் கோவைகள், வர்க்க வித்தியாசங்கள், கன வித்தியாசம் உள்ளன. ஒவ்வொன்றின் தனித் தொகுப்புக்கும் மீ.சி.ம. காண வேண்டும்."),
      plan: bilingual("Factor first and track the greatest needed power of every factor. In parts (iii) and (iv), the squared inputs determine the powers of x − 1 and x − 3.", "முதலில் காரணிப்படுத்தி ஒவ்வொரு காரணியின் தேவைப்படும் மிகப்பெரிய அடுக்கைக் கண்காணிக்க. (iii), (iv) இல் வர்க்கக் கோவைகள் x − 1, x − 3 இன் அடுக்குகளைத் தீர்மானிக்கின்றன."),
      verify: bilingual("For (i), both monomials divide 48x⁴y⁴. The second input is the multiple in (ii). The repeated factors in (iii) and (iv) divide the respective products with no copy of their square missing.", "(i) இல் இரு ஓருறுப்புக் கோவைகளும் 48x⁴y⁴ ஐ வகுக்கின்றன. (ii) இல் இரண்டாம் கோவையே மடங்கு. (iii), (iv) இல் வர்க்கக் காரணிகள் அவற்றுக்குரிய பெருக்கற்பலன்களை வகுக்கின்றன."),
      working: {
        0: {mathTa: display("\\begin{gathered}\\text{மீ.சி.ம}=\\text{எண் கெழுக்களின் மீ.சி.ம}\\\\\\times\\text{காரணிகளின் மிகை அடுக்குகளின் பெருக்கற்பலன்}\\end{gathered}", "மீ.சி.ம = எண் கெழுக்களின் மீ.சி.ம × காரணிகளின் மிகை அடுக்குகளின் பெருக்கற்பலன்."), en: "Factor each expression completely into numerical and irreducible polynomial factors, then multiply the highest power of every distinct factor.", ta: "ஒவ்வொரு கோவையையும் எண் மற்றும் எளிய காரணிகளாகப் பிரித்து, அனைத்து வெவ்வேறு காரணிகளின் மிக உயர்ந்த அடுக்குகளின் பெருக்கற்பலனைக் காண்க."},
        1: {mathTa: display("\\begin{aligned} \\text{(i)}\\;& \\text{மீ.சி.ம}(8x^4y^2,\\, 48x^2y^4) = 48x^4y^4 \\\\ \\text{(ii)}\\;& 5x - 10 = 5(x - 2),\\quad 5x^2 - 20 = 5(x + 2)(x - 2) \\\\ &\\implies \\text{மீ.சி.ம} = 5(x + 2)(x - 2) \\end{aligned}", "(i) மீ.சி.ம(8x⁴y², 48x²y⁴) = 48x⁴y⁴. (ii) 5(x − 2), 5(x + 2)(x − 2) ஆகியவற்றின் மீ.சி.ம = 5(x + 2)(x − 2).")},
        2: {mathTa: display("\\begin{aligned} \\text{(iii)}\\;& x^4 - 1 = (x^2 + 1)(x + 1)(x - 1),\\quad x^2 - 2x + 1 = (x - 1)^2 \\\\ &\\implies \\text{மீ.சி.ம} = (x^2 + 1)(x + 1)(x - 1)^2 \\\\ \\text{(iv)}\\;& x^3 - 27 = (x - 3)(x^2 + 3x + 9),\\quad (x - 3)^2,\\quad x^2 - 9 = (x + 3)(x - 3) \\\\ &\\implies \\text{மீ.சி.ம} = (x - 3)^2(x + 3)(x^2 + 3x + 9) \\end{aligned}", "(iii) மீ.சி.ம = (x² + 1)(x + 1)(x − 1)². (iv) மீ.சி.ம = (x − 3)²(x + 3)(x² + 3x + 9).")},
        3: {mathTa: display("\\text{ஒவ்வொரு காரணியின் மிகை அடுக்கையும் எடுக்க}", "ஒவ்வொரு காரணியின் மிகை அடுக்கையும் எடுக்க."), en: "For GCD we pick the lowest power of common factors, whereas for LCM we pick the highest power of every factor appearing in any expression so that every given polynomial divides the LCM cleanly.", ta: "மீ.பெ.வ-வுக்குப் பொதுக் காரணிகளின் குறைந்த அடுக்கையும், மீ.சி.ம-வுக்கு அனைத்துக் காரணிகளின் மிக உயர்ந்த அடுக்கையும் எடுப்பதால் கொடுக்கப்பட்ட ஒவ்வொரு கோவையும் மீ.சி.ம-வை மீதியின்றி வகுக்கும்."}
      },
      stages: [
        stage([0], 1, "Choose the factor-power rule", "காரணி அடுக்கு விதியைத் தேர்ந்தெடுக்க"),
        stage([1], 1, "Find the LCM in parts (i) and (ii)", "(i), (ii) இன் மீ.சி.ம. காண்க"),
        stage([2], 1, "Find the LCM in parts (iii) and (iv)", "(iii), (iv) இன் மீ.சி.ம. காண்க"),
        stage([3], 1, "Check each maximum power", "ஒவ்வொரு மிகை அடுக்கையும் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-13": {
      understand: bilingual("Both denominators factor into linear terms, but the second has a repeated factor. Record the original zeros before cancellation.", "இரு பகுதிகளும் நேரியல் காரணிகளாகப் பிரியும். இரண்டாவதில் ஒரு காரணி இருமுறை உள்ளது. நீக்குவதற்கு முன் அசல் பகுதிகளின் மூலங்களைப் பதிவு செய்க."),
      plan: bilingual("Use the difference of squares in both subparts and the perfect-square identity in (ii). Cancel a common factor from each fraction.", "இரு உட்பிரிவுகளிலும் வர்க்க வித்தியாசத்தையும் (ii) இல் முழு வர்க்க முற்றொருமையையும் பயன்படுத்துக. ஒவ்வொரு பின்னத்திலும் பொதுக்காரணியை நீக்குக."),
      verify: bilingual("Restoring x − 3 in (i) or x + 4 in (ii) reconstructs the original fraction. The original restrictions are x ≠ −3, 3 in (i) and x ≠ −4 in (ii).", "(i) இல் x − 3 ஐயும் (ii) இல் x + 4 ஐயும் மீண்டும் பெருக்கினால் அசல் பின்னம் கிடைக்கும். மூலக் கட்டுப்பாடுகள் (i) இல் x ≠ −3, 3, (ii) இல் x ≠ −4."),
      working: {
        0: {en: "Factor both numerator and denominator completely using algebraic identities, then cancel their common non-zero polynomial factors.", ta: "தொகுதி மற்றும் பகுதி இரண்டையும் இயற்கணித முற்றொருமைகளால் முழுமையாகக் காரணிப்படுத்தி, பொதுக் காரணிகளை நீக்குக."},
        3: {mathTa: display("\\text{மீ.பெ.வ}(1,\\, x+3) = 1,\\qquad \\text{மீ.பெ.வ}(x-4,\\, x+4) = 1", "மீ.பெ.வ(1, x + 3) = 1. மீ.பெ.வ(x − 4, x + 4) = 1."), en: "You may cancel only common factors of the entire numerator and denominator, never individual added/subtracted terms (for instance, do not cancel x^2 in (x^2 - 16)/(x^2 + 8x + 16)). A cancelled factor still excludes its zero from the original domain.", ta: "தொகுதி மற்றும் பகுதியின் முழுப் பொதுக் காரணிகளை மட்டுமே நீக்க வேண்டும்; கூட்டல் அல்லது கழித்தலில் உள்ள தனி உறுப்புகளை (உதா: x^2) ஒருபோதும் நேரடியாக நீக்கக் கூடாது. நீக்கப்பட்ட காரணியின் பூச்சிய மதிப்பும் மூலக் கோவையின் சார்பகத்தில் இடம்பெறாது."}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{(i)}\\quad &\\dfrac{1}{x+3},\\quad x\\ne -3,3\\\\ \\text{(ii)}\\quad &\\dfrac{x-4}{x+4},\\quad x\\ne -4\\end{aligned}", "(i) 1/(x + 3)  (ii) (x - 4)/(x + 4) Conditions: (i) x ≠ −3, 3; (ii) x ≠ −4."),
        ta: display("\\begin{aligned}\\text{(i)}\\quad &\\dfrac{1}{x+3},\\quad x\\ne -3,3\\\\ \\text{(ii)}\\quad &\\dfrac{x-4}{x+4},\\quad x\\ne -4\\end{aligned}", "(i) 1/(x + 3). (ii) (x − 4)/(x + 4). நிபந்தனைகள் (i) x ≠ −3, 3. (ii) x ≠ −4.")
      },
      stages: [
        stage([0, 1], 1, "Factor and reduce part (i)", "(i) ஐக் காரணிப்படுத்திச் சுருக்குக"),
        stage([2, 3], 1, "Reduce part (ii) and verify the domains", "(ii) ஐச் சுருக்கி வரையறைப் பகுதிகளைச் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-14": {
      understand: bilingual("The real excluded values are zeros of the reduced denominators. The last denominator is a square plus 1.", "எளிய வடிவின் பகுதி பூச்சியமாகும் மெய்யெண்களே விலக்கப்பட்ட மதிப்புகள். கடைசிப் பகுதி ஒரு வர்க்கத்துடன் 1 ஐக் கூட்டிய வடிவம்."),
      plan: bilingual("Set 8x and 8p² + 13p + 5 separately equal to zero. Use x² + 1 ≥ 1 to handle the third fraction.", "8x, 8p² + 13p + 5 ஆகியவற்றைத் தனித்தனியாகப் பூச்சியத்திற்குச் சமப்படுத்துக. மூன்றாம் பின்னத்திற்கு x² + 1 ≥ 1 என்பதைப் பயன்படுத்துக."),
      verify: bilingual("The real zeros are x = 0 in (i) and p = −5/8, −1 in (ii). Substitution gives zero in the matching denominators. In (iii) the denominator is always at least 1.", "மெய் மூலங்கள் (i) இல் x = 0, (ii) இல் p = −5/8, −1. பிரதியிட்டால் அந்தந்த பகுதிகள் பூச்சியமாகும். (iii) இல் பகுதி எப்போதும் குறைந்தபட்சம் 1."),
      working: {
        0: {mathTa: display("q(x)=0\\implies\\dfrac{p(x)}{q(x)}\\;\\text{வரையறுக்கப்படாது}", "q(x) = 0 எனில் p(x)/q(x) வரையறுக்கப்படாது."), en: "Verify each rational expression is in lowest form, set its denominator equal to zero, and solve for the real variable values that make the denominator zero.", ta: "ஒவ்வொரு விகிதமுறு கோவையும் எளிய வடிவில் உள்ளதை உறுதி செய்து, அதன் பகுதியை பூச்சியத்திற்குச் சமப்படுத்தி மெய் எண் தீர்வுகளைக் காண்க."},
        3: {mathTa: display("\\begin{aligned}\\text{(i)}&\\quad0\\\\\\text{(ii)}&\\quad-\\dfrac58,\\;-1\\\\\\text{(iii)}&\\quad\\text{மெய் விலக்கப்பட்ட மதிப்பு இல்லை}\\end{aligned}", "(i) 0. (ii) −5/8, −1. (iii) மெய் விலக்கப்பட்ட மதிப்பு இல்லை."), en: "Division by zero is undefined in real arithmetic. Only the denominator (after reduction) determines excluded values; the numerator being zero is completely valid and simply makes the expression equal to 0.", ta: "பூச்சியத்தால் வகுத்தல் வரையறுக்கப்படாததால், எளிய வடிவில் உள்ள கோவையின் பகுதி பூச்சியமாகும் மதிப்புகளே விலக்கப்பட்ட மதிப்புகள்; தொகுதி பூச்சியமாவது கோவையின் மதிப்பை 0 ஆக்குமே தவிர வரையறுக்க முடியாததாக ஆக்காது."}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{(i)}&\\quad0\\\\\\text{(ii)}&\\quad-\\dfrac58,\\;-1\\\\\\text{(iii)}&\\quad\\text{No real excluded values}\\end{aligned}", "(i) 0. (ii) −5/8, −1. (iii) No real excluded values."),
        ta: display("\\begin{aligned}\\text{(i)}&\\quad0\\\\\\text{(ii)}&\\quad-\\dfrac58,\\;-1\\\\\\text{(iii)}&\\quad\\text{மெய் விலக்கப்பட்ட மதிப்பு இல்லை}\\end{aligned}", "(i) 0. (ii) −5/8, −1. (iii) மெய் விலக்கப்பட்ட மதிப்பு இல்லை.")
      },
      stages: [
        stage([0], 1, "Identify where a denominator vanishes", "பகுதி பூச்சியமாகும் நிலையை அறிக"),
        stage([1], 1, "Find real zeros in (i) and (ii)", "(i), (ii) இன் மெய் மூலங்களைக் காண்க"),
        stage([2], 1, "Establish positivity in (iii)", "(iii) இன் பகுதி நேர்மம் எனக் காண்க"),
        stage([3], 1, "Report all exclusions", "விலக்கப்பட்ட மதிப்புகளை எழுதுக")
      ]
    },
    "c10-3-example-3-15": {
      understand: bilingual("Multiply each pair of fractions. The first pair contains powers of x and y, and the second contains x² − 1.", "ஒவ்வொரு சோடிப் பின்னங்களையும் பெருக்குக. முதல் சோடியில் x, y இன் அடுக்குகள், இரண்டாவதில் x² − 1 உள்ளது."),
      plan: bilingual("Combine the powers in (i). In (ii), factor the difference of squares before cancelling x − 1 and a power of b.", "(i) இல் அடுக்குகளை இணைக்க. (ii) இல் x − 1 மற்றும் b இன் பொதுவான அடுக்கை நீக்கும்முன் வர்க்க வித்தியாசத்தைக் காரணிப்படுத்துக."),
      verify: bilingual("The coefficient ratio in (i) is 27/9 = 3, with x²y left below. For (ii), x = 2 and a = b = 1 gives 16 × 3 = 48 in the original product and x⁴(x + 1)/(a⁴b) = 48.", "(i) இல் கெழுக்களின் விகிதம் 27/9 = 3. பகுதியில் x²y எஞ்சுகிறது. (ii) இல் x = 2, a = b = 1 என்றால் அசல் பெருக்கல் 16 × 3 = 48. x⁴(x + 1)/(a⁴b) உம் 48 தருகிறது."),
      working: {
        0: {en: "Multiply numerators together and denominators together, factor any polynomial expressions (such as x^2 - 1), and cancel common numerical and variable factors using laws of exponents.", ta: "தொகுதிகளைத் தொகுதிகளுடனும் பகுதிகளைப் பகுதிகளுடனும் பெருக்கி, இயற்கணிதக் கோவைகளைக் காரணிப்படுத்தி, அடுக்கு விதிகள் மூலம் பொதுக் காரணிகளை நீக்கவும்."},
        3: {en: "Cancelling common factors before expanding avoids high-degree polynomials and keeps the final answer automatically in lowest form. Use the original denominators to find the excluded values before cancelling.", ta: "விரித்துப் பெருக்குவதற்கு முன்பே பொதுக் காரணிகளை நீக்குவதால் கணக்கீடு எளிதாகி விடை தானாகவே எளிய வடிவில் கிடைக்கும். காரணிகளை நீக்கும் முன் மூலப் பகுதிகளைப் பயன்படுத்தி விலக்கப்பட்ட மதிப்புகளைக் காண்க."}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{(i)}\\quad &\\dfrac{3}{x^2y},\\quad x\\ne0,\\ y\\ne0\\\\ \\text{(ii)}\\quad &\\dfrac{x^4(x+1)}{a^4b}\\\\ &x\\ne1,\\quad a\\ne0,\\quad b\\ne0\\end{aligned}", "(i) 3/(x^2 y)  (ii) x^4(x + 1)/(a^4 b) Conditions: (i) x ≠ 0 and y ≠ 0; (ii) x ≠ 1, a ≠ 0 and b ≠ 0."),
        ta: display("\\begin{aligned}\\text{(i)}\\quad &\\dfrac{3}{x^2y},\\quad x\\ne0,\\ y\\ne0\\\\ \\text{(ii)}\\quad &\\dfrac{x^4(x+1)}{a^4b}\\\\ &x\\ne1,\\quad a\\ne0,\\quad b\\ne0\\end{aligned}", "(i) 3/(x²y). (ii) x⁴(x + 1)/(a⁴b). நிபந்தனைகள் (i) x ≠ 0, y ≠ 0. (ii) x ≠ 1, a ≠ 0, b ≠ 0.")
      },
      stages: [
        stage([0], 1, "Write the fraction multiplication rule", "பின்னப் பெருக்கல் விதியை எழுதுக"),
        stage([1], 1, "Reduce the numerical and variable powers", "எண் மற்றும் மாறி அடுக்குகளைச் சுருக்குக"),
        stage([2], 1, "Cancel the common linear factor", "பொது நேரியல் காரணியை நீக்குக"),
        stage([3], 1, "Keep the original restrictions", "மூலக் கட்டுப்பாடுகளைப் பேணுக")
      ]
    },
    "c10-3-example-3-16": {
      understand: bilingual("Each divisor must be defined and nonzero. Keep its original denominator restrictions as well as the zeros of its numerator.", "ஒவ்வொரு வகுக்கும் பின்னமும் வரையறுக்கப்பட்டு பூச்சியமல்லாமல் இருக்க வேண்டும். அதன் அசல் பகுதிக் கட்டுப்பாடுகளையும் தொகுதியின் மூலங்களையும் கவனிக்க."),
      plan: bilingual("Multiply by the reciprocal. In (iii) factor all four quadratics so the factors 8x + 3 and 3x + 1 can cancel.", "தலைகீழியால் பெருக்குக. (iii) இல் நான்கு இரண்டாம் படிக் கோவைகளையும் காரணிப்படுத்தினால் 8x + 3, 3x + 1 ஆகியவற்றை நீக்கலாம்."),
      verify: bilingual("At x = 0 the original quotient in (iii) is 3 divided by −3/4, or −4. The final expression gives 4/(−1) = −4. The original restrictions still exclude −1, −3/8, −1/3, 1 and 4.", "(iii) இல் x = 0 எனில் அசல் ஈவு 3 ஐ −3/4 ஆல் வகுத்து −4. இறுதி வடிவமும் 4/(−1) = −4 தருகிறது. அசல் கட்டுப்பாடுகள் −1, −3/8, −1/3, 1, 4 ஆகியவற்றை விலக்குகின்றன."),
      working: {
        0: {en: "Convert every division into multiplication by the reciprocal of the second rational expression, factor all quadratics completely, and cancel common factors.", ta: "ஒவ்வொரு வகுத்தலையும் இரண்டாம் கோவையின் தலைகீழியால் பெருக்கலாக மாற்றி, அனைத்து இருபடிக் கோவைகளையும் காரணிப்படுத்திப் பொதுக் காரணிகளை நீக்கவும்."},
        3: {math: display("\\begin{aligned}\\text{(i)}&\\quad x\\ne0,\\;y\\ne0\\\\\\text{(ii)}&\\quad x\\ne-4,4\\\\\\text{(iii)}&\\quad x\\notin\\{-1,-\\tfrac38,-\\tfrac13,1,4\\}\\end{aligned}", "(i) x ≠ 0, y ≠ 0. (ii) x ≠ −4, 4. (iii) x ≠ −1, −3/8, −1/3, 1, 4."), mathTa: display("\\begin{aligned}\\text{(i)}&\\quad x\\ne0,\\;y\\ne0\\\\\\text{(ii)}&\\quad x\\ne-4,4\\\\\\text{(iii)}&\\quad x\\notin\\{-1,-\\tfrac38,-\\tfrac13,1,4\\}\\end{aligned}", "(i) x ≠ 0, y ≠ 0. (ii) x ≠ −4, 4. (iii) x ≠ −1, −3/8, −1/3, 1, 4."), en: "In part (iii), two large factors (8x + 3) and (3x + 1) cancel across the diagonal once you invert the divisor, leaving a compact ratio of quadratics. Before taking a reciprocal, check that both original fractions are defined and that the divisor is nonzero.", ta: "பகுதி (iii)-இல் வகுத்தியைத் தலைகீழியாக்கியவுடன் (8x + 3) மற்றும் (3x + 1) ஆகிய இரு பெரிய காரணிகள் குறுக்காக நீங்கிச் சுருக்கமான விகிதமுறு கோவை கிடைக்கிறது. தலைகீழியை எடுக்கும் முன் இரு மூலப் பின்னங்களும் வரையறுக்கப்பட்டுள்ளனவா, வகுக்கும் பின்னம் பூச்சியமற்றதா எனச் சரிபார்க்கவும்."}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{(i)}\\quad &6x^3y^3,\\quad x\\ne0,\\ y\\ne0\\\\ \\text{(ii)}\\quad &x+4,\\quad x\\ne-4,4\\\\ \\text{(iii)}\\quad &\\dfrac{2x^2-9x+4}{x^2-1}\\\\ &x\\notin\\{-1,-\\tfrac38,-\\tfrac13,1,4\\}\\end{aligned}", "(i) 6x^3 y^3  (ii) x + 4  (iii) (2x^2 - 9x + 4)/(x^2 - 1) Conditions: (i) x ≠ 0 and y ≠ 0; (ii) x ≠ −4, 4; (iii) x ≠ −1, −3/8, −1/3, 1, 4."),
        ta: display("\\begin{aligned}\\text{(i)}\\quad &6x^3y^3,\\quad x\\ne0,\\ y\\ne0\\\\ \\text{(ii)}\\quad &x+4,\\quad x\\ne-4,4\\\\ \\text{(iii)}\\quad &\\dfrac{2x^2-9x+4}{x^2-1}\\\\ &x\\notin\\{-1,-\\tfrac38,-\\tfrac13,1,4\\}\\end{aligned}", "(i) 6x³y³. (ii) x + 4. (iii) (2x² − 9x + 4)/(x² − 1). நிபந்தனைகள் (i) x ≠ 0, y ≠ 0. (ii) x ≠ −4, 4. (iii) x ≠ −1, −3/8, −1/3, 1, 4.")
      },
      stages: [
        stage([0], 1, "Write the reciprocal rule", "தலைகீழி விதியை எழுதுக"),
        stage([1], 1, "Evaluate parts (i) and (ii)", "(i), (ii) ஐக் கணக்கிடுக"),
        stage([2], 1, "Factor and cancel in part (iii)", "(iii) ஐக் காரணிப்படுத்திப் பொதுக்காரணிகளை நீக்குக"),
        stage([3], 1, "Keep the original conditions", "மூல நிபந்தனைகளைப் பேணுக")
      ]
    },
    "c10-3-example-3-17": {
      understand: bilingual("The denominator is already common. Subtract the whole second numerator from the first.", "பகுதி ஏற்கெனவே பொதுவாக உள்ளது. முதல் தொகுதியிலிருந்து இரண்டாம் தொகுதி முழுவதையும் கழிக்க."),
      plan: bilingual("Distribute the minus sign, collect to obtain 8x + 32, and factor both numerator and denominator before cancelling.", "எதிர்க்குறியைப் பரப்பித் தொகுத்து 8x + 32 ஐப் பெறுக. நீக்குவதற்கு முன் தொகுதி, பகுதி இரண்டையும் காரணிப்படுத்துக."),
      verify: bilingual("Multiplying the reduced numerator and denominator by x + 4 restores (8x + 32)/(x² − 3x − 28). The original expression excludes x = −4 and x = 7.", "எளிய வடிவின் தொகுதி, பகுதி இரண்டையும் x + 4 ஆல் பெருக்கினால் (8x + 32)/(x² − 3x − 28) கிடைக்கும். அசல் கோவையில் x = −4, x = 7 விலக்கப்படுகின்றன."),
      working: {
        0: {en: "Because both fractions share the same denominator x^2 - 3x - 28, subtract the numerators carefully using parentheses, then factor and cancel common factors.", ta: "இரு பின்னங்களுக்கும் x^2 - 3x - 28 என்ற ஒரே பகுதி உள்ளதால், அடைப்புக்குறிகளைப் பயன்படுத்தித் தொகுதிகளைக் கழித்து, பின்னர் காரணிப்படுத்திச் சுருக்கவும்."},
        3: {math: display("\\begin{aligned}\\dfrac8{x-7},\\qquad x\\ne-4,7\\end{aligned}", "8/(x − 7), x ≠ −4, 7."), mathTa: display("\\begin{aligned}\\dfrac8{x-7},\\qquad x\\ne-4,7\\end{aligned}", "8/(x − 7), x ≠ −4, 7."), en: "Always check if the simplified numerator shares a factor with the denominator; stopping at (8x + 32)/(x^2 - 3x - 28) would leave the answer unreduced. The original denominator is (x − 7)(x + 4), so x = −4 remains excluded after cancelling x + 4.", ta: "கழித்த பிறகு கிடைக்கும் தொகுதியும் பகுதியும் பொதுக் காரணி கொண்டுள்ளதா என எப்போதும் சரிபார்க்க வேண்டும்; காரணி நீக்காவிட்டால் விடை எளிய வடிவில் இருக்காது. மூலப் பகுதி (x − 7)(x + 4). எனவே x + 4-ஐ நீக்கிய பிறகும் x = −4 விலக்கப்படும்."}
      },
      answerMath: {
        en: display("\\dfrac{8}{x-7},\\quad x\\ne-4,7", "8/(x - 7) Conditions: x ≠ −4, 7."),
        ta: display("\\dfrac{8}{x-7},\\quad x\\ne-4,7", "8/(x − 7). நிபந்தனை x ≠ −4, 7.")
      },
      stages: [
        stage([0], 1, "Place both numerators over the common denominator", "இரு தொகுதிகளையும் பொதுப் பகுதிக்கு மேல் எழுதுக"),
        stage([1], 1, "Distribute the negative sign", "எதிர்க்குறியைப் பரப்புக"),
        stage([2], 1, "Factor and cancel x + 4", "காரணிப்படுத்தி x + 4 ஐ நீக்குக"),
        stage([3], 1, "State the original restrictions", "மூலக் கட்டுப்பாடுகளை எழுதுக")
      ]
    },
    "c10-3-example-3-18": {
      understand: bilingual("The denominator factors are x − 1, x − 2, x − 3 and x − 5. Each is needed exactly once in the common denominator.", "பகுதிக் காரணிகள் x − 1, x − 2, x − 3, x − 5. பொதுப் பகுதியில் ஒவ்வொன்றின் ஓர் அடுக்கு தேவை."),
      plan: bilingual("Multiply each numerator by the two factors missing from its denominator. Combine the terms and factor the resulting x² − 11x + 18.", "ஒவ்வொரு தொகுதியையும் அதன் பகுதியில் இல்லாத இரு காரணிகளால் பெருக்குக. உறுப்புகளை இணைத்துக் கிடைக்கும் x² − 11x + 18 ஐக் காரணிப்படுத்துக."),
      verify: bilingual("At x = 0 the original result is 1/6 + 1/2 − 1/15 = 3/5, matching the reduced fraction. The cancelled factor x − 2 still excludes x = 2.", "x = 0 இல் அசல் கோவையின் விடை 1/6 + 1/2 − 1/15 = 3/5. எளிய பின்னமும் அதே மதிப்பைத் தருகிறது. நீக்கிய காரணி x − 2 என்பதால் x = 2 தொடர்ந்து விலக்கப்படுகிறது."),
      working: {
        0: {en: "Factor all three quadratic denominators to find their LCM, rewrite each fraction over the common denominator, combine the numerators, and cancel any common factor.", ta: "மூன்று இருபடிக் கோவைப் பகுதிகளையும் காரணிப்படுத்தி அவற்றின் மீ.சி.ம காண்க; பொதுப் பகுதியின் கீழ் தொகுதிகளைச் சேர்த்துக் காரணிப்படுத்திச் சுருக்கவும்."},
        3: {math: display("\\begin{aligned}\\dfrac{x-9}{(x-1)(x-3)(x-5)}\\\\x\\notin\\{1,2,3,5\\}\\end{aligned}", "(x − 9)/[(x − 1)(x − 3)(x − 5)]. x ≠ 1, 2, 3, 5."), mathTa: display("\\begin{aligned}\\dfrac{x-9}{(x-1)(x-3)(x-5)}\\\\x\\notin\\{1,2,3,5\\}\\end{aligned}", "(x − 9)/[(x − 1)(x − 3)(x − 5)]. x ≠ 1, 2, 3, 5."), en: "Using the LCM of the factored denominators gives a degree-4 denominator instead of multiplying all three quadratics into degree 6, and reveals the final (x - 2) cancellation cleanly. The original denominators exclude 1, 2, 3 and 5. Cancelling the factor x − 2 keeps 2 excluded.", ta: "காரணிப்படுத்திய பகுதிகளின் மீ.சி.ம-வைப் பயன்படுத்துவதால் படி 6-க்குப் பதிலாக படி 4 கொண்ட பகுதியே போதுமானதாகி, இறுதியில் (x - 2) காரணி எளிதாக நீங்குகிறது. மூலப் பகுதிகள் 1, 2, 3, 5 ஆகியவற்றை விலக்குகின்றன. x − 2 என்ற காரணியை நீக்கிய பிறகும் 2 விலக்கப்படும்."}
      },
      answerMath: {
        en: display("\\begin{aligned}&\\dfrac{x-9}{(x-1)(x-3)(x-5)}\\\\ &x\\notin\\{1,2,3,5\\}\\end{aligned}", "(x - 9)/((x - 1)(x - 3)(x - 5)) Conditions: x ≠ 1, 2, 3, 5."),
        ta: display("\\begin{aligned}&\\dfrac{x-9}{(x-1)(x-3)(x-5)}\\\\ &x\\notin\\{1,2,3,5\\}\\end{aligned}", "(x − 9)/[(x − 1)(x − 3)(x − 5)]. நிபந்தனை x ≠ 1, 2, 3, 5.")
      },
      stages: [
        stage([0], 1, "Factor the three denominators", "மூன்று பகுதிகளையும் காரணிப்படுத்துக"),
        stage([1], 1, "Use their least common denominator", "அவற்றின் மீச்சிறு பொதுப் பகுதியைப் பயன்படுத்துக"),
        stage([2], 1, "Expand, factor and cancel", "விரித்துக் காரணிப்படுத்திப் பொதுக்காரணியை நீக்குக"),
        stage([3], 1, "State the original restrictions", "மூலக் கட்டுப்பாடுகளை எழுதுக")
      ]
    },
  "c10-3-example-3-25": {
    "understand": {
      "en": "Only the sum and product are requested. In part (iii), the equation is quadratic when k ≠ 0.",
      "ta": "மூலங்களின் கூடுதலும் பெருக்கற்பலனும் கேட்கப்படுகின்றன. பகுதி (iii)-இல் k ≠ 0 எனில் சமன்பாடு இருபடியாகும்."
    },
    "plan": {
      "en": "Read a, b and c in each equation and calculate −b/a and c/a. Cancel k only where it is nonzero.",
      "ta": "ஒவ்வொரு சமன்பாட்டிலும் a, b, c மதிப்புகளைக் கொண்டு −b/a, c/a ஆகியவற்றைக் கணக்கிடுக. k பூச்சியமல்லாதபோது அதனை நீக்கவும்."
    },
    "verify": {
      "en": "Using the computed sum S and product P, a(x² − Sx + P) restores each polynomial. At k = 0 in (iii), the original equation is 0 = 0.",
      "ta": "கிடைத்த கூடுதல் S, பெருக்கற்பலன் P ஆகியவற்றை a(x² − Sx + P)-இல் பிரதியிட, ஒவ்வொரு மூலக் கோவையும் கிடைக்கிறது. பகுதி (iii)-இல் k = 0 எனில் மூலச் சமன்பாடு 0 = 0 ஆகும்."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-26": {
    "understand": {
      "en": "The squared and constant terms are 2x² and 3. Their square-root factors suggest testing a perfect square.",
      "ta": "வர்க்க உறுப்பும் மாறிலி உறுப்பும் முறையே 2x², 3. அவற்றின் வர்க்கமூலங்களைக் கொண்டு முழு வர்க்க வடிவம் கிடைக்கிறதா எனப் பார்க்கவும்."
    },
    "plan": {
      "en": "Split −2√6x into two equal terms, group into identical factors, and set that factor equal to zero.",
      "ta": "−2√6x-ஐச் சமமான இரு உறுப்புகளாகப் பிரிக்கவும். தொகுத்துக் கிடைக்கும் ஒரே மாதிரியான காரணியைப் பூச்சியத்திற்குச் சமப்படுத்துக."
    },
    "verify": {
      "en": "The discriminant is 24 − 24 = 0. At x = √3/√2 the factor √2x − √3 is zero, as required for the repeated root.",
      "ta": "தன்மைகாட்டி 24 − 24 = 0. x = √3/√2 எனில் √2x − √3 என்ற காரணி பூச்சியமாகிறது. எனவே இது இரட்டை மூலம்."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-27": {
    "understand": {
      "en": "The coefficient of m is 19 and the product of the leading and constant coefficients is 60.",
      "ta": "m-இன் கெழு 19. வர்க்க உறுப்பின் கெழுவுக்கும் மாறிலி உறுப்புக்கும் உள்ள பெருக்கற்பலன் 60."
    },
    "plan": {
      "en": "Find two integers with sum 19 and product 60. Split 19m accordingly, group, and solve each linear factor.",
      "ta": "கூடுதல் 19, பெருக்கற்பலன் 60 தரும் இரு முழுக்களைக் காண்க. அதன்படி 19m-ஐப் பிரித்துத் தொகுத்து ஒவ்வொரு நேரியல் காரணியையும் பூச்சியத்திற்குச் சமப்படுத்துக."
    },
    "verify": {
      "en": "The solutions −2 and −15/2 sum to −19/2 and multiply to 15, matching the original coefficients.",
      "ta": "−2, −15/2 ஆகிய தீர்வுகளின் கூடுதல் −19/2, பெருக்கற்பலன் 15. இவை மூலக் கெழுக்களுடன் பொருந்துகின்றன."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-28": {
    "understand": {
      "en": "Every power of x in the equation is even. Over the reals, x² can only take nonnegative values.",
      "ta": "சமன்பாட்டில் x-இன் அடுக்குகள் இரட்டைப் படிகள். மெய்யெண்களில் x² குறையற்ற மதிப்புகளையே பெறும்."
    },
    "plan": {
      "en": "Substitute a = x², factor the quadratic in a, and take both square roots of each positive result.",
      "ta": "a = x² எனப் பிரதியிடுக. a-இல் கிடைக்கும் இருபடிக் கோவையைக் காரணிப்படுத்தி, ஒவ்வொரு மிகை விடைக்கும் இரு வர்க்கமூலங்களைக் காண்க."
    },
    "verify": {
      "en": "The original polynomial factors as (x² − 7)(x² − 6). Both signs of each square root make one factor zero.",
      "ta": "மூலக் கோவை (x² − 7)(x² − 6) எனக் காரணிப்படும். ஒவ்வொரு வர்க்கமூலத்தின் இரு குறிகளுக்கும் ஒரு காரணி பூச்சியமாகும்."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-29": {
    "understand": {
      "en": "The two fractions are reciprocals on the common domain x ≠ 0, 1.",
      "ta": "x ≠ 0, 1 என்ற பொதுப் பகுதியில் இரு பின்னங்களும் ஒன்றுக்கொன்று தலைகீழிகள்."
    },
    "plan": {
      "en": "Write y = x/(x − 1), solve the quadratic for y, and convert the two allowed y values back to x.",
      "ta": "y = x/(x − 1) என்க. y-இல் கிடைக்கும் இருபடிச் சமன்பாட்டைத் தீர்த்து, அனுமதிக்கப்பட்ட இரு y மதிப்புகளிலிருந்து x-ஐக் காண்க."
    },
    "verify": {
      "en": "For x = −1 and x = 2 the fractions are 1/2 and 2 in opposite orders. Neither x value makes an original denominator zero.",
      "ta": "x = −1, x = 2 ஆகியவற்றுக்கு 1/2, 2 என்ற பின்னங்கள் வரிசை மாறிக் கிடைக்கின்றன. எந்த x மதிப்பும் மூலப் பகுதியைப் பூச்சியமாக்காது."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-30": {
    "understand": {
      "en": "The coefficient of x² is already 1. The middle coefficient is −3, so half of it is −3/2.",
      "ta": "x²-இன் கெழு ஏற்கெனவே 1. நடு உறுப்பின் கெழு −3 என்பதால் அதன் பாதி −3/2."
    },
    "plan": {
      "en": "Move the constant to the right and add 9/4 to both sides. Then solve the completed square using both signs.",
      "ta": "மாறிலியை வலப்பக்கம் மாற்றி இருபுறமும் 9/4 கூட்டுக. கிடைக்கும் முழு வர்க்கச் சமன்பாட்டை இரு குறிகளையும் பயன்படுத்தித் தீர்க்கவும்."
    },
    "verify": {
      "en": "Each proposed root differs from 3/2 by ±√17/2. Squaring gives 17/4, as the completed equation requires.",
      "ta": "ஒவ்வொரு மூலத்திற்கும் 3/2-லிருந்து உள்ள வித்தியாசம் ±√17/2. வர்க்கப்படுத்தினால் முழு வர்க்கச் சமன்பாட்டிற்குத் தேவையான 17/4 கிடைக்கிறது."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-31": {
    "understand": {
      "en": "To complete the square, first make the coefficient of x² equal to 1.",
      "ta": "வர்க்கப் பூர்த்தி செய்ய முதலில் x²-இன் கெழுவை 1 ஆக்கவும்."
    },
    "plan": {
      "en": "Divide by 2, move the constant, and add 1/16 on both sides. Solve the resulting square using both signs.",
      "ta": "சமன்பாட்டை 2-ஆல் வகுத்து, மாறிலியை மாற்றி இருபுறமும் 1/16 கூட்டுக. கிடைக்கும் முழு வர்க்கத்தை இரு குறிகளுடனும் தீர்க்கவும்."
    },
    "verify": {
      "en": "Substitution into 2x² − x − 1 gives zero at x = 1 and x = −1/2.",
      "ta": "2x² − x − 1 என்ற கோவையில் x = 1, x = −1/2 ஆகிய இரண்டையும் பிரதியிட்டால் பூச்சியம் கிடைக்கிறது."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-32": {
    "understand": {
      "en": "The equation has a = 1, b = 2 and c = −2 in standard quadratic form.",
      "ta": "இருபடிச் சமன்பாட்டின் பொது வடிவில் a = 1, b = 2, c = −2."
    },
    "plan": {
      "en": "Substitute the coefficients into the quadratic formula. Rewrite √12 as 2√3 before dividing by 2.",
      "ta": "கெழுக்களை இருபடிச் சூத்திரத்தில் பிரதியிடுக. 2-ஆல் வகுக்கும் முன் √12-ஐ 2√3 என எழுதுக."
    },
    "verify": {
      "en": "The two roots sum to −2 and multiply to 1 − 3 = −2, which recovers the original polynomial.",
      "ta": "இரு மூலங்களின் கூடுதல் −2, பெருக்கற்பலன் 1 − 3 = −2. இவற்றிலிருந்து மூலக் கோவை கிடைக்கிறது."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-33": {
    "understand": {
      "en": "Here the linear and constant coefficients are both negative. Keep their signs when substituting.",
      "ta": "இங்கு நேரியல் உறுப்பின் கெழுவும் மாறிலி உறுப்பும் குறை எண்கள். பிரதியிடும்போது அவற்றின் குறிகளைப் பயன்படுத்துக."
    },
    "plan": {
      "en": "Apply the quadratic formula with a = 2, b = −3 and c = −3. Use both signs of the radical.",
      "ta": "a = 2, b = −3, c = −3 ஆகியவற்றை இருபடிச் சூத்திரத்தில் பிரதியிடுக. வர்க்கமூலத்தின் இரு குறிகளையும் பயன்படுத்துக."
    },
    "verify": {
      "en": "The sum is 6/4 = 3/2 and the product is (9 − 33)/16 = −3/2, agreeing with −b/a and c/a.",
      "ta": "மூலங்களின் கூடுதல் 6/4 = 3/2, பெருக்கற்பலன் (9 − 33)/16 = −3/2. இவை −b/a, c/a ஆகியவற்றுடன் பொருந்துகின்றன."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1
        ],
        "marks": 1
      },
      {
        "indexes": [
          2
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-34": {
    "understand": {
      "en": "The unknown is p. Its square has coefficient 3, the linear coefficient is 2√5, and the constant is −5.",
      "ta": "மாறி p. அதன் வர்க்கத்தின் கெழு 3, நேரியல் உறுப்பின் கெழு 2√5, மாறிலி −5."
    },
    "plan": {
      "en": "Use the quadratic formula and rewrite √80 as 4√5. Then evaluate both signs.",
      "ta": "இருபடிச் சூத்திரத்தைப் பயன்படுத்துக. 80 = 16 × 5 என்பதால் √80 = 4√5 என எழுதுக. இரு குறிகளுக்கும் விடையைக் காண்க."
    },
    "verify": {
      "en": "The product of √5/3 and −√5 is −5/3. Their sum is −2√5/3, so both agree with the coefficients.",
      "ta": "√5/3, −√5 ஆகியவற்றின் பெருக்கற்பலன் −5/3, கூடுதல் −2√5/3. இரண்டும் கெழுக்களுடன் பொருந்துகின்றன."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-35": {
    "understand": {
      "en": "The leading coefficient pq can be zero. Split the quadratic and degenerate cases before dividing.",
      "ta": "இருபடிக் கெழு pq பூச்சியமாக இருக்கலாம். வகுப்பதற்கு முன் pq ≠ 0, pq = 0 ஆகிய நிலைகளைத் தனித்தனியாகப் பார்க்கவும்."
    },
    "plan": {
      "en": "For pq ≠ 0, factor the discriminant and keep the absolute value of the square root. For pq = 0, solve the equation that remains.",
      "ta": "pq ≠ 0 எனில் தன்மைகாட்டியைக் காரணிப்படுத்தி வர்க்கமூலத்தின் தனிமதிப்பைப் பயன்படுத்துக. pq = 0 எனில் எஞ்சும் சமன்பாட்டைத் தீர்க்கவும்."
    },
    "verify": {
      "en": "The original polynomial equals (px − p − q)(qx − p − q). This product also confirms x = 1 if exactly one parameter is zero and all real x if both are zero.",
      "ta": "மூலக் கோவை (px − p − q)(qx − p − q) ஆகும். ஒரு அளபுரு மட்டும் பூச்சியம் எனில் x = 1, இரண்டும் பூச்சியம் எனில் எல்லா மெய்யெண்களும் தீர்வுகள் என்பதையும் இப்பெருக்கல் காட்டுகிறது."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-36": {
    "understand": {
      "en": "Let the present age be x. The ages in the product are x − 2 and x + 4, so a meaningful present age satisfies x ≥ 2.",
      "ta": "தற்போதைய வயதை x என்க. பெருக்கலில் உள்ள வயதுகள் x − 2, x + 4. எனவே பொருந்தத்தக்க தற்போதைய வயது x ≥ 2."
    },
    "plan": {
      "en": "Set the product equal to 1 + 2x, simplify and keep the solution compatible with the age two years earlier.",
      "ta": "பெருக்கற்பலனை 1 + 2x-க்குச் சமப்படுத்திச் சுருக்குக. இரண்டு ஆண்டுகளுக்கு முந்தைய வயதுக்குப் பொருந்தும் தீர்வைத் தேர்ந்தெடுக்கவும்."
    },
    "verify": {
      "en": "At age 3, the earlier and later ages are 1 and 7. Their product equals 1 + 2 × 3.",
      "ta": "வயது 3 எனில் முந்தைய வயது 1, பிந்தைய வயது 7. அவற்றின் பெருக்கற்பலன் 1 + 2 × 3-க்குச் சமம்."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-37": {
    "understand": {
      "en": "The ladder is the 17 ft hypotenuse. If the wall height reached is x ft, the ground distance x − 7 must be positive.",
      "ta": "17 அடி ஏணி கர்ணமாகும். ஏணி தொடும் சுவர் உயரம் x அடி எனில் தரைத் தொலைவு x − 7 மிகையாக இருக்க வேண்டும்."
    },
    "plan": {
      "en": "Use Pythagoras’ theorem to get a quadratic. Factor it and keep the root satisfying x > 7.",
      "ta": "பிதாகரஸ் தேற்றத்தால் இருபடிச் சமன்பாட்டை அமைக்கவும். அதனைக் காரணிப்படுத்தி x > 7-ஐ நிறைவு செய்யும் மூலத்தை எடுக்கவும்."
    },
    "verify": {
      "en": "The legs of 15 ft and 8 ft differ by 7 ft and satisfy 15² + 8² = 17².",
      "ta": "15 அடி, 8 அடி ஆகிய இரு செங்குத்துப் பக்கங்களின் வித்தியாசம் 7 அடி. அவை 15² + 8² = 17²-ஐ நிறைவு செய்கின்றன."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-38": {
    "understand": {
      "en": "The lake receives 10x swans, so x must be nonnegative. Three remaining pairs make six swans.",
      "ta": "ஏரிக்குச் செல்பவை 10x அன்னங்கள் என்பதால் x குறையற்றது. எஞ்சிய மூன்று ஜோடிகளில் ஆறு அன்னங்கள் உள்ளன."
    },
    "plan": {
      "en": "Subtract both departing groups from x² and equate the remainder to six. Solve for x and square the admissible value.",
      "ta": "x²-லிருந்து பிரிந்து சென்ற இரு குழுக்களையும் கழித்து எஞ்சியதை ஆறுக்குச் சமப்படுத்துக. x-ஐக் கண்டு பொருந்தும் மதிப்பை வர்க்கப்படுத்துக."
    },
    "verify": {
      "en": "With x = 12, the three groups contain 120, 18, and 6 swans, adding to 144.",
      "ta": "x = 12 எனில் மூன்று குழுக்களில் 120, 18, 6 அன்னங்கள் உள்ளன. கூடுதல் 144."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-39": {
    "understand": {
      "en": "Both trains travel 240 km and the express is 20 km/h faster. The passenger train takes one hour longer.",
      "ta": "இரு தொடர்களும் 240 கி.மீ பயணிக்கின்றன. விரைவுத் தொடரின் வேகம் 20 கி.மீ/மணி அதிகம். பயணிகள் தொடருக்கு ஒரு மணி நேரம் கூடுதலாகிறது."
    },
    "plan": {
      "en": "Let the positive passenger speed be x. Subtract the express time from the passenger time and solve the resulting equation.",
      "ta": "பயணிகள் தொடரின் மிகை வேகம் x என்க. அதன் பயண நேரத்திலிருந்து விரைவுத் தொடரின் நேரத்தைக் கழித்துக் கிடைக்கும் சமன்பாட்டைத் தீர்க்கவும்."
    },
    "verify": {
      "en": "At 60 km/h and 80 km/h the travel times are 4 hours and 3 hours, a difference of one hour.",
      "ta": "60 கி.மீ/மணி, 80 கி.மீ/மணி வேகங்களில் பயண நேரங்கள் 4 மணி, 3 மணி. வித்தியாசம் ஒரு மணி."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-40": {
    "understand": {
      "en": "The task asks for the type of roots in each of three quadratic equations.",
      "ta": "மூன்று இருபடிச் சமன்பாடுகளின் மூலங்களின் தன்மை கேட்கப்படுகிறது."
    },
    "plan": {
      "en": "Calculate b² − 4ac for each equation and use the sign to identify the nature of its roots.",
      "ta": "ஒவ்வொரு சமன்பாட்டிற்கும் b² − 4ac-ஐக் கணக்கிட்டு, அதன் குறியைக் கொண்டு மூலங்களின் தன்மையைக் காண்க."
    },
    "verify": {
      "en": "The first polynomial has factors x − 5 and x + 4. The second is a perfect square. The third is at least 17/2 for every real x, so it never vanishes.",
      "ta": "முதல் கோவையின் காரணிகள் x − 5, x + 4. இரண்டாவது முழு வர்க்கம். மூன்றாவது எல்லா மெய் x மதிப்புகளிலும் குறைந்தது 17/2 என்பதால் பூச்சியமாகாது."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-41": {
    working: {
      0: {...bilingual('Compare the discriminant with zero.', 'தன்மைகாட்டியைப் பூச்சியத்துடன் ஒப்பிடுக.'),
          math: display('\\begin{gathered}\\Delta=b^2-4ac\\\\(i)\\ \\Delta=0\\qquad(ii)\\ \\Delta<0\\end{gathered}', 'Δ = b² − 4ac. (i) Δ = 0. (ii) Δ < 0.')},
      1: {...bilingual('In (i), expand, divide by four and factor.', '(i) இல் விரித்து நான்கால் வகுத்துக் காரணிப்படுத்துக.'),
          math: display('\\begin{gathered}[-(8k+4)]^2-4k(81)=0\\\\64k^2+64k+16-324k=0\\\\64k^2-260k+16=0\\\\16k^2-65k+4=0\\\\(16k-1)(k-4)=0\\\\k=\\dfrac1{16},\\ 4\\end{gathered}',
            '(8k + 4)² − 324k = 0. Divide by four. (16k − 1)(k − 4) = 0. k = 1/16 or 4.')},
      2: {...bilingual('In (ii), find where the product is negative.', '(ii) இல் பெருக்கல் குறையாகும் இடைவெளியைக் காண்க.'),
          math: display('\\begin{gathered}(k+1)^2-4(k+9)<0\\\\k^2+2k+1-4k-36<0\\\\k^2-2k-35<0\\\\(k+5)(k-7)<0\\\\-5<k<7\\end{gathered}',
            '(k + 1)² − 4(k + 9) < 0. (k + 5)(k − 7) < 0. −5 < k < 7.')},
      3: {...bilingual('Test a point between the zeros.', 'பூச்சியங்களுக்கு இடையில் ஒரு மதிப்பைச் சோதிக்க.'),
          math: display('\\begin{gathered}k=0\\\\9x^2+x+1=0\\\\\\Delta=1-36\\\\\\Delta=-35<0\\end{gathered}', 'k = 0 gives 9x² + x + 1 = 0 and Δ = −35.')}
    },
    derivations: {
      0: {...bilingual('The exceptional values give linear equations. Each has one simple real root.',
              'விதிவிலக்கான மதிப்புகளில் நேரியல் சமன்பாடுகள் கிடைக்கும். ஒவ்வொன்றுக்கும் ஒரு தனி மெய் மூலம் உண்டு.'),
          math: display('\\begin{aligned}(i)\\ k=0 &: -4x+81=0\\\\(ii)\\ k=-9 &: -8x+1=0\\end{aligned}',
            '(i) k = 0 gives −4x + 81 = 0. (ii) k = −9 gives −8x + 1 = 0.')},
      2: equalRoots('\\frac1{16}','4','(i) Δ signs +, 0, −, 0, +. Include 1/16 and 4.'),
      3: {...bilingual('In (ii) the factors have opposite signs only between the open points. The endpoints give equal real roots and must be excluded.',
              '(ii) இல் திறந்த முனைகளுக்கு இடையில் மட்டுமே காரணிகளின் குறிகள் வேறுபடும். முனைகளில் சமமான மெய் மூலங்கள் கிடைப்பதால் அவற்றை விலக்குக.'),
          math: signLine('-5','7',false,'(ii) Δ signs +, 0, −, 0, +. Exclude −5 and 7.')}
    },
    "understand": {
      "en": "Part (i) needs a zero discriminant and k ≠ 0. Part (ii) needs a negative discriminant and k ≠ −9.",
      "ta": "பகுதி (i)-இல் தன்மைகாட்டி பூச்சியமாகவும் k ≠ 0 ஆகவும் வேண்டும். பகுதி (ii)-இல் தன்மைகாட்டி குறையாகவும் k ≠ −9 ஆகவும் வேண்டும்."
    },
    "plan": {
      "en": "Factor the equation for the first discriminant and the inequality for the second. Check the permitted k values against the leading coefficients.",
      "ta": "முதல் தன்மைகாட்டிக்கான சமன்பாட்டையும் இரண்டாவது தன்மைகாட்டிக்கான சமனிலியையும் காரணிப்படுத்துக. கிடைத்த k மதிப்புகளில் இருபடிக் கெழுக்களைச் சரிபார்க்கவும்."
    },
    "verify": {
      "en": "The roots of the first discriminant are 1/16 and 4. For the second, (k + 5)(k − 7) is negative strictly between −5 and 7. Neither endpoint belongs in that interval.",
      "ta": "முதல் தன்மைகாட்டியைப் பூச்சியமாக்கும் மதிப்புகள் 1/16, 4. இரண்டாவதில் (k + 5)(k − 7) என்பது −5-க்கும் 7-க்கும் இடையே குறையாகும். முனை மதிப்புகள் சேராது."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-42": {
    "understand": {
      "en": "Assume p² + q² > 0 so the equation is quadratic. The condition ps = qr determines the sign of its discriminant.",
      "ta": "சமன்பாடு இருபடியாக இருக்க p² + q² > 0 எனக் கொள்ளவும். ps = qr என்ற நிபந்தனை தன்மைகாட்டியின் குறியைத் தீர்மானிக்கிறது."
    },
    "plan": {
      "en": "Expand b² − 4ac and factor it as −4(ps − qr)². Treat the zero and nonzero cases separately.",
      "ta": "b² − 4ac-ஐ விரித்து −4(ps − qr)² எனக் காரணிப்படுத்துக. ps − qr பூச்சியமாகவும் பூச்சியமல்லாமலும் உள்ள நிலைகளைத் தனித்தனியாகப் பார்க்கவும்."
    },
    "verify": {
      "en": "The polynomial equals (px + r)² + (qx + s)². A real root requires both terms to vanish, and with p² + q² > 0 they can vanish together exactly when ps = qr.",
      "ta": "கோவை (px + r)² + (qx + s)²-க்குச் சமம். மெய் மூலம் அமைய இரு உறுப்புகளும் பூச்சியமாக வேண்டும். p² + q² > 0 எனில் ps = qr என்ற நிபந்தனையில் இரண்டும் ஒரே மதிப்பில் பூச்சியமாகும்."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-43": {
    "understand": {
      "en": "The coefficients give a root sum of 13. Label the larger root α so that α − β = 17.",
      "ta": "கெழுக்களிலிருந்து மூலங்களின் கூடுதல் 13 கிடைக்கிறது. பெரிய மூலத்தை α எனக் கொண்டால் α − β = 17."
    },
    "plan": {
      "en": "Solve the two equations for α and β. Their product is k because the quadratic is monic.",
      "ta": "α, β ஆகியவற்றுக்கான இரு சமன்பாடுகளையும் தீர்க்கவும். இருபடிக் கெழு 1 என்பதால் மூலங்களின் பெருக்கற்பலன் k ஆகும்."
    },
    "verify": {
      "en": "At k = −30, the factorization (x − 15)(x + 2) gives roots whose difference is 17.",
      "ta": "k = −30 எனில் (x − 15)(x + 2) என்ற காரணிகள் கிடைக்கின்றன. அவற்றிற்குரிய மூலங்களின் வித்தியாசம் 17."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-44": {
    "understand": {
      "en": "The root sum is −7 and the nonzero product is 10. The textbook takes α to be the larger root.",
      "ta": "மூலங்களின் கூடுதல் −7, பூச்சியமல்லாத பெருக்கற்பலன் 10. பாடநூல் α-ஐப் பெரிய மூலமாகக் கொள்கிறது."
    },
    "plan": {
      "en": "Use the sum and product identities for the powers and ratios. Track how changing the order affects parts (i) and (iii).",
      "ta": "அடுக்குகளையும் விகிதங்களையும் காண கூடுதல், பெருக்கற்பலன் முற்றொருமைகளைப் பயன்படுத்துக. மூலங்களின் வரிசை மாறினால் பகுதிகள் (i), (iii) எவ்வாறு மாறும் எனக் கவனிக்கவும்."
    },
    "verify": {
      "en": "The roots −2 and −5 give 3 and 117 in the textbook order. Swapping them reverses both signs together. The symmetric results retain their values.",
      "ta": "பாடநூல் வரிசையிலுள்ள −2, −5 மூலங்கள் 3, 117 தருகின்றன. மூலங்களின் இடங்களை மாற்றினால் இரு குறிகளும் மாறும். சமச்சீர் கோவைகளின் மதிப்புகள் மாறுவதில்லை."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-45": {
    "understand": {
      "en": "The roots have sum −7/3 and nonzero product −2/3, so both requested fractions are defined.",
      "ta": "மூலங்களின் கூடுதல் −7/3, பூச்சியமல்லாத பெருக்கற்பலன் −2/3. எனவே கேட்ட பின்னங்கள் வரையறுக்கப்படுகின்றன."
    },
    "plan": {
      "en": "Combine both pairs over αβ, then use the identities for α² + β² and α³ + β³.",
      "ta": "இரு பின்னச் சோடிகளுக்கும் αβ-ஐப் பொதுப் பகுதியாக எடுக்கவும். பின்னர் α² + β², α³ + β³ ஆகியவற்றின் முற்றொருமைகளைப் பயன்படுத்துக."
    },
    "verify": {
      "en": "The square sum is 61/9 and the cube sum is −469/27. Dividing each by −2/3 gives the stated values with opposite signs.",
      "ta": "வர்க்கங்களின் கூடுதல் 61/9, கனங்களின் கூடுதல் −469/27. ஒவ்வொன்றையும் −2/3-ஆல் வகுத்தால் எதிரெதிர் குறிகளுடன் கூறிய விடைகள் கிடைக்கின்றன."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-46": {
    "understand": {
      "en": "The original roots have sum 1/2 and product −1/2. The nonzero product allows the reciprocal pair in part (i).",
      "ta": "மூலங்களின் கூடுதல் 1/2, பெருக்கற்பலன் −1/2. பெருக்கற்பலன் பூச்சியமல்ல என்பதால் பகுதி (i)-இல் தலைகீழி இணை வரையறுக்கப்படுகிறது."
    },
    "plan": {
      "en": "Compute each transformed pair’s sum and product, form its quadratic, and clear denominators where needed.",
      "ta": "மாற்றிய ஒவ்வோர் இணையின் கூடுதலையும் பெருக்கற்பலனையும் கண்டு இருபடிச் சமன்பாட்டை அமைக்கவும். தேவையானபோது பகுதிகளை நீக்கவும்."
    },
    "verify": {
      "en": "Starting from roots 1 and −1/2 gives the transformed pairs (1, −2), (−1/2, 1/4), and (3/2, 0). Each pair satisfies its new equation.",
      "ta": "மூலங்கள் 1, −1/2 ஆகியவற்றிலிருந்து முறையே (1, −2), (−1/2, 1/4), (3/2, 0) கிடைக்கின்றன. ஒவ்வொரு இணையும் அதன் புதிய சமன்பாட்டை நிறைவு செய்கிறது."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2,
          3
        ],
        "marks": 1
      },
      {
        "indexes": [
          4
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-47": {
    "understand": {
      "en": "The five given measurements use diameter on the x-axis and circumference on the y-axis. Their ratios y/x are constant.",
      "ta": "கொடுத்த ஐந்து அளவுகளில் விட்டத்தை x-அச்சிலும் சுற்றளவை y-அச்சிலும் குறிக்கவும். எல்லா இணைகளுக்கும் y/x மாறாமல் உள்ளது."
    },
    "plan": {
      "en": "Plot the measured pairs, draw the straight line through the origin, and extend it to x = 6 to read the sixth circumference.",
      "ta": "அளவீட்டு இணைகளைக் குறித்து ஆதிப்புள்ளி வழியாக நேர்க்கோடு வரைக. அதை x = 6 வரை நீட்டி ஆறாவது சுற்றளவைப் படிக்கவும்."
    },
    "verify": {
      "en": "The point (6, 18.6) has the same ratio 18.6/6 = 3.1. The table uses rounded measurements, so this reading is the model’s approximation.",
      "ta": "(6, 18.6) புள்ளிக்கும் 18.6/6 = 3.1 என்ற அதே விகிதம் கிடைக்கிறது. அட்டவணையில் முழுமையாக்கிய அளவுகள் உள்ளதால் இந்த விடை மாதிரியின் தோராய மதிப்பு."
    },
    "historicalMarks": 8,
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 2
      },
      {
        "indexes": [
          1
        ],
        "marks": 3
      },
      {
        "indexes": [
          2,
          3
        ],
        "marks": 3
      }
    ]
  },
  "c10-3-example-3-48": {
    "understand": {
      "en": "Time is measured in minutes while distance is measured in kilometres. The given speed is in kilometres per hour.",
      "ta": "நேரம் நிமிடங்களிலும் தொலைவு கிலோமீட்டரிலும் அளக்கப்படுகின்றன. கொடுத்த வேகத்தின் அலகு கிலோமீட்டர்/மணி."
    },
    "plan": {
      "en": "Convert 50 km/h to km per minute and draw the direct-variation line. Read the distance at 90 minutes and the time at 300 km.",
      "ta": "50 கி.மீ/மணியை கி.மீ/நிமிடமாக மாற்றி நேர் மாறுபாட்டு நேர்க்கோட்டை வரைக. 90 நிமிடங்களுக்கான தொலைவையும் 300 கி.மீ-க்கான நேரத்தையும் படிக்கவும்."
    },
    "verify": {
      "en": "90 minutes is 1.5 hours, giving 75 km. The 300 km trip is six hours at the same speed, or 360 minutes.",
      "ta": "90 நிமிடங்கள் 1.5 மணி என்பதால் தொலைவு 75 கி.மீ. அதே வேகத்தில் 300 கி.மீ செல்ல 6 மணி, அதாவது 360 நிமிடங்கள் ஆகும்."
    },
    "historicalMarks": 8,
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 2
      },
      {
        "indexes": [
          1
        ],
        "marks": 3
      },
      {
        "indexes": [
          2,
          3
        ],
        "marks": 3
      }
    ]
  },
  "c10-3-example-3-49": {
    "understand": {
      "en": "The same job is being completed, and every row has the same worker-count × day-count product.",
      "ta": "செய்து முடிக்க வேண்டிய வேலை ஒன்றே. அட்டவணையின் ஒவ்வொரு இணைக்கும் வேலையாளர் எண்ணிக்கை × நாள் எண்ணிக்கை மாறாமல் உள்ளது."
    },
    "plan": {
      "en": "Plot the positive inverse-variation curve xy = 6000. Read the day count at x = 120 and the worker count at y = 200.",
      "ta": "xy = 6000 என்ற எதிர் மாறுபாட்டு வளைவை மிகை மதிப்புகளுக்கு வரைக. x = 120-க்கான நாள் எண்ணிக்கையையும் y = 200-க்கான வேலையாளர் எண்ணிக்கையையும் படிக்கவும்."
    },
    "verify": {
      "en": "Both graph readings preserve the work total, since 120 × 50 = 30 × 200 = 6000 worker-days.",
      "ta": "120 × 50 = 30 × 200 = 6000 என்பதால் வரைபடத்திலிருந்து படித்த இரு இணைகளும் மொத்த வேலையாளர்–நாள் அளவைத் தருகின்றன."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
  "c10-3-example-3-50": {
    "understand": {
      "en": "Every runner covers 12 km. Speed x is in kilometres per hour and time y is in hours.",
      "ta": "ஒவ்வோர் ஓட்டக்காரரும் 12 கி.மீ ஓடுகிறார். வேகம் x என்பது கி.மீ/மணி, நேரம் y என்பது மணிகள்."
    },
    "plan": {
      "en": "Plot the recorded pairs on the decreasing curve xy = 12. Read y at x = 2.4 km/h.",
      "ta": "கொடுத்த இணைகளை xy = 12 என்ற இறங்கும் வளைவில் குறிக்கவும். x = 2.4 கி.மீ/மணி எனில் y-ஐப் படிக்கவும்."
    },
    "verify": {
      "en": "At 2.4 km/h for 5 hours the distance is 2.4 × 5 = 12 km, the length of the race.",
      "ta": "2.4 கி.மீ/மணி வேகத்தில் 5 மணி நேரம் ஓடினால் 2.4 × 5 = 12 கி.மீ. இதுவே போட்டியின் தொலைவு."
    },
    "stages": [
      {
        "indexes": [
          0
        ],
        "marks": 1
      },
      {
        "indexes": [
          1,
          2
        ],
        "marks": 1
      },
      {
        "indexes": [
          3
        ],
        "marks": 1
      }
    ]
  },
'c10-3-example-3-51': {
      understand: bilingual(
        "For each parabola, how many distinct points meet the x-axis?",
        "ஒவ்வொரு பரவளையமும் x-அச்சை எத்தனை வெவ்வேறு புள்ளிகளில் சந்திக்கிறது?"
      ),
      plan: bilingual(
        "Use the three value tables to plot each parabola. Distinguish two crossings, a single point of tangency, and no x-axis contact.",
        "மூன்று மதிப்பு அட்டவணைகளைப் பயன்படுத்தி ஒவ்வொரு பரவளையத்தையும் வரைக. இரு வெட்டுப்புள்ளிகள், ஒரே தொடுபுள்ளி, அச்சைச் சந்திக்காத நிலை ஆகியவற்றை வேறுபடுத்துக."
      ),
      verify: bilingual(
        "The discriminants are 49, 0 and −16. A positive, zero and negative discriminant gives the same sequence of graph outcomes: two distinct roots, one repeated root, and no real root.",
        "தன்மைகாட்டிகள் 49, 0, −16. மிகை, பூச்சியம், குறை என்ற வரிசை வரைபட முடிவுகளுடன் பொருந்துகிறது: இரு வேறுபட்ட மூலங்கள், ஒரு இரட்டை மூலம், மெய்யெண் மூலம் இல்லை."
      ),
      stages: [
        stage([0,1], 1, "Plot the first parabola and read its crossings", "முதல் பரவளையத்தை வரைந்து வெட்டுப்புள்ளிகளைக் காணுதல்"),
        stage([2], 1, "Identify the single tangency", "ஒரே தொடுபுள்ளியைக் கண்டறிதல்"),
        stage([3], 1, "Check the parabola with no real roots", "மெய்யெண் மூலமற்ற பரவளையத்தைச் சரிபார்த்தல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\begin{aligned}y=0\text{ இல் இரு வெட்டுகள்}&\implies\text{இரு வேறுபட்ட மெய்யெண் மூலங்கள்}\\\text{ஒரு தொடுபுள்ளி}&\implies\text{ஒரு இரட்டை மூலம்}\\\text{சந்திப்பு இல்லை}&\implies\text{மெய்யெண் மூலம் இல்லை}\end{aligned}`, "இரு வெட்டுகள்: இரு வேறுபட்ட மெய்யெண் மூலங்கள். ஒரு தொடுபுள்ளி: இரட்டை மூலம். சந்திப்பு இல்லை: மெய்யெண் மூலம் இல்லை.")}
      },
      answerMath: {
        en: display(String.raw`\begin{aligned}\text{(i) Two distinct real roots }&-4,3\\\text{(ii) Repeated real root }&4\\\text{(iii) No real roots}&\end{aligned}`, "(i) Distinct real roots −4 and 3, (ii) repeated real root 4, (iii) no real roots."),
        ta: display(String.raw`\begin{aligned}\text{(i) இரு வெவ்வேறு மெய்யெண் மூலங்கள் }&-4,3\\\text{(ii) இரட்டை மெய்யெண் மூலம் }&4\\\text{(iii) மெய்யெண் மூலம் இல்லை}&\end{aligned}`, "(i) இரு வேறுபட்ட மெய்யெண் மூலங்கள் −4, 3. (ii) இரட்டை மெய்யெண் மூலம் 4. (iii) மெய்யெண் மூலம் இல்லை.")
      }
    },
    'c10-3-example-3-52': {
      understand: bilingual(
        "What straight line has the same y-value as y = 2x² exactly where the target equation is satisfied?",
        "கேட்கப்பட்ட சமன்பாடு நிறைவேறும் இடங்களில் y = 2x² உடன் ஒரே y மதிப்பைக் கொண்ட நேர்க்கோடு எது?"
      ),
      plan: bilingual(
        "Rearrange the target equation to 2x² = x + 6. Plot the parabola and y = x + 6 on the same axes, then read both intersection x-coordinates.",
        "கேட்கப்பட்ட சமன்பாட்டை 2x² = x + 6 என மாற்றுக. பரவளையத்தையும் y = x + 6 நேர்க்கோட்டையும் ஒரே அச்சுகளில் வரைந்து, இரு வெட்டுப்புள்ளிகளின் x ஆயத்தொலைவுகளைக் காண்க."
      ),
      verify: bilingual(
        "Factoring gives (2x + 3)(x − 2) = 0. Both roots give the same y-value on the line and parabola: 4.5 at −1.5, and 8 at 2.",
        "காரணிப்படுத்த (2x + 3)(x − 2) = 0 கிடைக்கிறது. இரு மூலங்களிலும் கோட்டுக்கும் பரவளையத்துக்கும் ஒரே y மதிப்பு கிடைக்கிறது: −1.5-இல் 4.5, 2-இல் 8."
      ),
      stages: [
        stage([0,1], 1, "Find the companion line and plot both graphs", "துணை நேர்க்கோட்டைக் கண்டு இரு வரைபடங்களையும் வரைதல்"),
        stage([2], 1, "Read the two solutions", "இரு தீர்வுகளையும் காணுதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`(-1.5,4.5),\quad(2,8)\implies x\in\{-1.5,2\}`, "வெட்டுப்புள்ளிகள் (−1.5, 4.5), (2, 8). எனவே தீர்வுகள் −1.5, 2.")}
      },
      answerMath: {
        en: display(String.raw`x\in\{-1.5,2\}`, "Solution set {−1.5, 2}."),
        ta: display(String.raw`x\in\{-1.5,2\}`, "தீர்வுக் கணம் {−1.5, 2}.")
      }
    },
    'c10-3-example-3-53': {
      understand: bilingual(
        "What linear expression remains when the target quadratic is subtracted from the given parabola expression?",
        "கொடுக்கப்பட்ட பரவளையக் கோவையிலிருந்து கேட்கப்பட்ட இருபடிக் கோவையைக் கழித்தால் எந்த நேரியல் கோவை எஞ்சும்?"
      ),
      plan: bilingual(
        "Determine the comparison line y = 3x + 2. Plot it with the given parabola, then check whether they meet at any real x.",
        "ஒப்பிட வேண்டிய y = 3x + 2 கோட்டைக் காண்க. கொடுக்கப்பட்ட பரவளையத்துடன் அதை வரைந்து, ஏதேனும் மெய்யெண் x-இல் அவை சந்திக்கின்றனவா எனச் சோதிக்கவும்."
      ),
      verify: bilingual(
        "The vertical gap is x² + x + 1 = (x + 1/2)² + 3/4, so it is positive for every real x. This confirms the line stays below the curve everywhere.",
        "செங்குத்து இடைவெளி x² + x + 1 = (x + 1/2)² + 3/4. இது எல்லா மெய்யெண் x-க்கும் மிகை. எனவே நேர்க்கோடு எங்கும் பரவளையத்திற்குக் கீழே உள்ளது."
      ),
      stages: [
        stage([0,1], 1, "Find and plot the comparison line", "ஒப்பீட்டு நேர்க்கோட்டைக் கண்டு வரைதல்"),
        stage([2], 1, "Classify the equation using the graph", "வரைபடத்தைக் கொண்டு சமன்பாட்டை வகைப்படுத்துதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`(y=x^2+4x+3)\cap(y=3x+2)=\varnothing`, "நேர்க்கோடும் பரவளையமும் சந்திக்கவில்லை. எனவே மெய்யெண் மூலங்கள் இல்லை.")}
      },
      answerMath: {
        en: display(String.raw`\text{No real roots}`, "No real roots."),
        ta: display(String.raw`\text{மெய்யெண் மூலங்கள் இல்லை}`, "மெய்யெண் மூலங்கள் இல்லை.")
      }
    },
    'c10-3-example-3-54': {
      understand: bilingual(
        "Why are the solutions the x-coordinates where the parabola meets y = 0?",
        "பரவளையம் y = 0-ஐச் சந்திக்கும் புள்ளிகளின் x ஆயத்தொலைவுகள் ஏன் தீர்வுகளாகின்றன?"
      ),
      plan: bilingual(
        "Calculate the table for y = x² + x − 2 and plot the ordered pairs. Draw a smooth parabola and identify its intersections with the x-axis.",
        "y = x² + x − 2-க்கான மதிப்பு அட்டவணையைக் கணக்கிட்டு வரிசைச் சோடிகளைக் குறிக்கவும். சீரான பரவளையத்தை வரைந்து x-அச்சுடனான வெட்டுப்புள்ளிகளைக் காண்க."
      ),
      verify: bilingual(
        "The factorisation (x + 2)(x − 1) gives the same roots, −2 and 1. Their mean −1/2 agrees with the axis of symmetry in the plotted points.",
        "(x + 2)(x − 1) எனக் காரணிப்படுத்த அதே மூலங்கள் −2, 1 கிடைக்கின்றன. அவற்றின் சராசரி −1/2 வரைபடப் புள்ளிகளின் சமச்சீர் அச்சுடன் பொருந்துகிறது."
      ),
      stages: [
        stage([0], 2, "Identify the x-axis as the comparison line", "ஒப்பீட்டுக் கோடாக x-அச்சைக் கண்டறிதல்"),
        stage([1], 3, "Tabulate the coordinates and plot the parabola", "ஆயத்தொலைவுகளை அட்டவணைப்படுத்திப் பரவளையத்தை வரைதல்"),
        stage([2], 3, "Read both x-intercepts and state the solutions", "இரு x-வெட்டுப்புள்ளிகளைக் கண்டு தீர்வுகளைக் கூறுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\begin{aligned}y&=x^2+x-2\\0&=x^2+x-2\\y&=0\quad(x\text{-அச்சு})\end{aligned}`, "x² + x − 2 = 0 எனில் y = 0 என்பது x-அச்சு.")},
        2: {mathTa: display(String.raw`(-2,0),\quad(1,0)\implies x\in\{-2,1\}`, "x-அச்சு வெட்டுப்புள்ளிகள் (−2, 0), (1, 0). தீர்வுகள் −2, 1.")}
      },
      answerMath: {
        en: display(String.raw`x\in\{-2,1\}`, "Solution set {−2, 1}."),
        ta: display(String.raw`x\in\{-2,1\}`, "தீர்வுக் கணம் {−2, 1}.")
      },
      historicalMarks: 8
    },
    'c10-3-example-3-55': {
      understand: bilingual(
        "Which straight line should be plotted with the given parabola to represent the target equation?",
        "கேட்கப்பட்ட சமன்பாட்டைப் பிரதிபலிக்க கொடுக்கப்பட்ட பரவளையத்துடன் எந்த நேர்க்கோட்டை வரைய வேண்டும்?"
      ),
      plan: bilingual(
        "Subtract the target quadratic expression from the given parabola expression to obtain y = 2x − 6. Plot both and read the x-coordinate of the single common point.",
        "கொடுக்கப்பட்ட பரவளையக் கோவையிலிருந்து கேட்கப்பட்ட இருபடிக் கோவையைக் கழித்து y = 2x − 6-ஐப் பெறுக. இரண்டையும் வரைந்து, ஒரே பொதுப் புள்ளியின் x ஆயத்தொலைவைக் காண்க."
      ),
      verify: bilingual(
        "The difference between the two graphs is (x − 3)². It vanishes only at x = 3, making the intersection a tangency and the root repeated.",
        "இரு வரைபடங்களின் y மதிப்புகளின் வித்தியாசம் (x − 3)². அது x = 3-இல் மட்டும் பூச்சியமாகிறது. எனவே சந்திப்பு தொடுபுள்ளி, மூலம் இரட்டை மூலம்."
      ),
      stages: [
        stage([0,1], 1, "Find the comparison line and plot both graphs", "ஒப்பீட்டு நேர்க்கோட்டைக் கண்டு இரு வரைபடங்களையும் வரைதல்"),
        stage([2], 1, "Identify the point of tangency and the repeated root", "தொடுபுள்ளியையும் இரட்டை மூலத்தையும் காணுதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`(3,0)\implies x=3\quad\text{(இரட்டை மூலம்)}`, "தொடுபுள்ளி (3, 0). ஆகவே x = 3 என்ற இரட்டை மூலம் கிடைக்கும்.")}
      },
      answerMath: {
        en: display(String.raw`x=3\quad\text{(repeated root)}`, "The only solution is x = 3, a repeated root."),
        ta: display(String.raw`x=3\quad\text{(இரட்டை மூலம்)}`, "ஒரே தீர்வு x = 3. இது ஓர் இரட்டை மூலம்.")
      }
    },
    'c10-3-example-3-56': {
      understand: bilingual(
        "Which labels belong to rows and which belong to columns when the factory table becomes a matrix?",
        "தொழிற்சாலை அட்டவணையை அணியாக எழுதும்போது எத்தலைப்புகள் நிரைகளுக்கும் எத்தலைப்புகள் நிரல்களுக்கும் உரியவை?"
      ),
      plan: bilingual(
        "Use rows for factories I, II and III. Put men in the first column and women in the second, then locate row 2 and column 1.",
        "I, II, III தொழிற்சாலைகளுக்கு நிரைகளைப் பயன்படுத்துக. முதல் நிரலில் ஆண்களின் எண்ணிக்கையையும் இரண்டாம் நிரலில் பெண்களின் எண்ணிக்கையையும் எழுதுக. பின்னர் இரண்டாம் நிரை, முதல் நிரல் சேரும் இடத்தைக் காண்க."
      ),
      verify: bilingual(
        "The second factory row is (47, 36), so its first entry counts 47 men. The separate entry a₁₂ = 18 counts women in Factory I.",
        "இரண்டாம் தொழிற்சாலையின் நிரை (47, 36). அதன் முதல் உறுப்பு 47 ஆண்களைக் குறிக்கிறது. வேறு இடத்திலுள்ள a₁₂ = 18, முதல் தொழிற்சாலையின் பெண்களைக் குறிக்கிறது."
      ),
      stages: [
        stage([0,1], 1, "Turn the table into a 3 × 2 matrix", "அட்டவணையை 3 × 2 அணியாக மாற்றுதல்"),
        stage([2], 1, "Interpret the labelled matrix entry", "குறிக்கப்பட்ட அணி உறுப்பின் பொருளைக் கூறுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\text{அணி வரிசை}=3\times2\quad\text{(3 நிரைகள், 2 நிரல்கள்)}`, "அணி வரிசை = 3 × 2. தொழிற்சாலைகள் நிரைகளிலும் தொழிலாளர்களின் வகைகள் நிரல்களிலும் உள்ளன.")},
        2: {mathTa: display(String.raw`a_{21}=47\implies\text{II-ஆம் தொழிற்சாலையில் 47 ஆண்கள்}`, "a₂₁ = 47 என்பது II-ஆம் தொழிற்சாலையில் 47 ஆண்கள் பணிபுரிவதைக் குறிக்கிறது.")}
      },
      answerMath: {
        en: display(String.raw`A=\begin{pmatrix}23&18\\47&36\\15&16\end{pmatrix},\quad a_{21}=47`, "a₂₁ = 47 counts the men who work in Factory II."),
        ta: display(String.raw`A=\begin{pmatrix}23&18\\47&36\\15&16\end{pmatrix},\quad a_{21}=47`, "a₂₁ = 47 என்பது II-ஆம் தொழிற்சாலையில் பணிபுரியும் ஆண்களின் எண்ணிக்கை.")
      }
    },
    'c10-3-example-3-57': {
      understand: bilingual(
        "How does the total element count relate to the number of rows and columns?",
        "மொத்த உறுப்புகளின் எண்ணிக்கை நிரைகளின் மற்றும் நிரல்களின் எண்ணிக்கைகளுடன் எவ்வாறு தொடர்புடையது?"
      ),
      plan: bilingual(
        "Choose each positive divisor of 16 as the row count. Divide 16 by it to obtain the corresponding column count.",
        "16-இன் ஒவ்வொரு மிகை வகுத்தியையும் நிரைகளின் எண்ணிக்கையாகத் தேர்ந்தெடுக்கவும். அதனால் 16-ஐ வகுத்து நிரல்களின் எண்ணிக்கையைப் பெறுக."
      ),
      verify: bilingual(
        "The divisors of 2⁴ are 2⁰, 2¹, 2², 2³ and 2⁴, so there are five possible row counts. Only 4 × 4 has equal row and column counts.",
        "2⁴-இன் வகுத்திகள் 2⁰, 2¹, 2², 2³, 2⁴. எனவே நிரை எண்ணிக்கைக்கு ஐந்து வாய்ப்புகள் உள்ளன. 4 × 4-இல் மட்டும் நிரை, நிரல் எண்ணிக்கைகள் சமம்."
      ),
      stages: [
        stage([0,1], 1, "Pair every divisor with its quotient", "ஒவ்வொரு வகுத்தியையும் அதற்குரிய ஈவுடன் பொருத்துதல்"),
        stage([2], 1, "List all ordered matrix sizes", "அனைத்து அணி வரிசைகளையும் பட்டியலிடுதல்")
      ]
    },
    'c10-3-example-3-58': {
      understand: bilingual(
        "What values can the row index i and column index j take in this matrix?",
        "இந்த அணியில் நிரை சுட்டி i, நிரல் சுட்டி j ஆகியவற்றின் மதிப்புகள் என்ன?"
      ),
      plan: bilingual(
        "For each row i, multiply the list (1, 4, 9) by i². Place the resulting values in increasing column order.",
        "ஒவ்வொரு நிரை i-க்கும் (1, 4, 9) என்ற பட்டியலை i²-ஆல் பெருக்கவும். கிடைக்கும் மதிப்புகளை நிரல் எண்களின் ஏறுவரிசையில் எழுதுக."
      ),
      verify: bilingual(
        "Swapping i and j preserves i²j², so the matrix must be symmetric. The diagonal values 1, 16 and 81 equal 1⁴, 2⁴ and 3⁴.",
        "i, j ஆகியவற்றை இடமாற்றினாலும் i²j² மாறாது. எனவே அணி சமச்சீரானது. மூலைவிட்ட உறுப்புகள் 1, 16, 81 முறையே 1⁴, 2⁴, 3⁴ ஆகும்."
      ),
      stages: [
        stage([0,1], 1, "Evaluate each formula entry", "ஒவ்வோர் உறுப்பின் மதிப்பையும் கணக்கிடுதல்"),
        stage([2], 1, "Assemble the matrix", "அணியை அமைத்தல்")
      ]
    },
    'c10-3-example-3-59': {
      understand: bilingual(
        "Which two corresponding cells give equations involving just a and b?",
        "அதே இடத்திலுள்ள எந்த இரு உறுப்புச் சோடிகள் a, b மட்டும் கொண்ட சமன்பாடுகளைத் தருகின்றன?"
      ),
      plan: bilingual(
        "Equate the entries in the first column to solve for a and b. Then use the upper-right entry for c and the lower-right entry for d.",
        "முதல் நிரலில் உள்ள ஒத்த உறுப்புகளைச் சமப்படுத்தி a, b மதிப்புகளைக் காண்க. பிறகு மேல் வலப்புற உறுப்பிலிருந்து c-ஐயும் கீழ் வலப்புற உறுப்பிலிருந்து d-ஐயும் காண்க."
      ),
      verify: bilingual(
        "Substitution of (−1, −2, 7, −19) reproduces the four entries 1, 5, 0 and 2 in their original positions.",
        "(−1, −2, 7, −19) ஆகியவற்றைப் பிரதியிட 1, 5, 0, 2 என்ற நான்கு உறுப்புகளும் தத்தம் இடங்களில் கிடைக்கின்றன."
      ),
      stages: [
        stage([0,1], 1, "Read and solve the equations for a and b", "a, b-க்கான சமன்பாடுகளைக் கண்டறிந்து தீர்த்தல்"),
        stage([2], 1, "Find c and d from the other cells", "மற்ற உறுப்புகளிலிருந்து c, d-ஐக் காணுதல்")
      ]
    },
    'c10-3-example-3-60': {
      understand: bilingual(
        "Why can A and B be added and which entries contribute to the second-row, third-column sum?",
        "A, B ஆகியவற்றை ஏன் கூட்டலாம்? இரண்டாம் நிரை, மூன்றாம் நிரல் இடத்திலுள்ள கூடுதலுக்கு எந்த உறுப்புகள் பங்களிக்கின்றன?"
      ),
      plan: bilingual(
        "Check that both are 3 × 3. Add aᵢⱼ and bᵢⱼ for each shared position and keep the result in that position.",
        "இரண்டும் 3 × 3 வரிசையைக் கொண்டவை எனச் சரிபார்க்கவும். ஒவ்வொரு இடத்திலும் aᵢⱼ, bᵢⱼ ஆகியவற்றைக் கூட்டி, விடையை அதே இடத்தில் எழுதுக."
      ),
      verify: bilingual(
        "The row totals of A are 6, 15 and 24, while those of B are 8, 5 and 6. The result has row totals 14, 20 and 30 respectively.",
        "A-இன் நிரைக் கூடுதல்கள் 6, 15, 24; B-இன் நிரைக் கூடுதல்கள் 8, 5, 6. விடையணியின் நிரைக் கூடுதல்கள் முறையே 14, 20, 30."
      ),
      stages: [
        stage([0,1], 1, "Check the dimensions and pair the cells", "அணி வரிசைகளைச் சரிபார்த்து ஒத்த உறுப்புகளைப் பொருத்துதல்"),
        stage([2], 1, "Write the resulting matrix", "கிடைத்த அணியை எழுதுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\text{A-இன் வரிசை}=\text{B-இன் வரிசை}=3\times3`, "A, B அணிகளின் வரிசைகள் சமம், 3 × 3. எனவே A + B வரையறுக்கப்படுகிறது.")}
      }
    }
  });
  Object.assign(window.TriggleG10SocratesChapter3, {
"c10-3-example-3-19": {
      understand: bilingual("All displayed variable exponents are even. The second expression is defined only when f, g and h are nonzero.", "கொடுக்கப்பட்ட மாறி அடுக்கெண்கள் அனைத்தும் இரட்டைப்படை. இரண்டாம் கோவை வரையறுக்கப்பட f, g, h பூச்சியமல்லாமல் இருக்க வேண்டும்."),
      plan: bilingual("Take square roots of 256 and 144/81. Halve the exponents and use the absolute value of the resulting product or quotient.", "256, 144/81 ஆகியவற்றின் வர்க்கமூலங்களை எடுக்க. அடுக்கெண்களைப் பாதியாக்கி, கிடைத்த பெருக்கற்பலன் அல்லது ஈவின் தனிமதிப்பை எடுக்க."),
      verify: bilingual("Squaring restores all numerator exponents from the two examples’ numerators and restores the denominator exponents in (ii). For instance, the factor h⁷ becomes h¹⁴ and (4/3)² = 144/81.", "வர்க்கப்படுத்தினால் இரு கோவைகளின் தொகுதி அடுக்குகளும் (ii) இன் பகுதி அடுக்குகளும் மீண்டும் கிடைக்கின்றன. எடுத்துக்காட்டாக h⁷ என்பது h¹⁴ ஆகிறது. (4/3)² = 144/81."),
      working: {
        0: {en: "Take the positive square root of the numerical coefficient (reducing fractions first if helpful), halve every even exponent, and wrap the algebraic part in absolute value bars.", ta: "எண் கெழுவின் மிகை வர்க்கமூலத்தைக் கண்டு, ஒவ்வொரு இரட்டை அடுக்கையும் பாதியாக்கி, இயற்கணிதப் பகுதியை மட்டு (|...|) குறியீட்டுக்குள் எழுதுக."},
        3: {mathTa: display("\\sqrt{u^2}=|u|\\ge0", "முதன்மை வர்க்கமூலம் √(u²) = |u| ≥ 0. (ii) f, g, h பூச்சியமல்ல."), en: "Because the principal square root is always non-negative while variables like h^7 can be negative, writing absolute value bars |...| ensures the answer is always non-negative. In part (ii), each of f, g and h must be nonzero for the original quotient to be defined.", ta: "முதன்மை வர்க்கமூலம் எப்போதும் குறையற்றது; ஆனால் h^7 போன்ற உறுப்புகள் குறை மதிப்பு பெறக்கூடும் என்பதால் மட்டுக் குறியீடு |...| பயன்படுத்துவது அவசியம். (ii)-இல் மூலப் பின்னம் வரையறுக்கப்பட f, g, h ஆகிய ஒவ்வொன்றும் பூச்சியமற்றதாக இருக்க வேண்டும்."}
      },
      answerMath: {
        en: display("\\begin{aligned}\\text{(i)}\\quad &16|(x-a)^4(x-b)^2|\\\\ &\\qquad{}\\cdot|(x-c)^8(x-d)^{10}|\\\\ \\text{(ii)}\\quad &\\dfrac43\\left|\\dfrac{a^4b^6c^8}{f^6g^2h^7}\\right|\\\\ &f\\ne0,\\quad g\\ne0,\\quad h\\ne0\\end{aligned}", "(i) 16|(x - a)^4 (x - b)^2 (x - c)^8 (x - d)^10|  (ii) (4/3)|(a^4 b^6 c^8)/(f^6 g^2 h^7)| Conditions: (ii) f ≠ 0, g ≠ 0 and h ≠ 0."),
        ta: display("\\begin{aligned}\\text{(i)}\\quad &16|(x-a)^4(x-b)^2|\\\\ &\\qquad{}\\cdot|(x-c)^8(x-d)^{10}|\\\\ \\text{(ii)}\\quad &\\dfrac43\\left|\\dfrac{a^4b^6c^8}{f^6g^2h^7}\\right|\\\\ &f\\ne0,\\quad g\\ne0,\\quad h\\ne0\\end{aligned}", "(i) 16|(x − a)⁴(x − b)²(x − c)⁸(x − d)¹⁰|. (ii) (4/3)|(a⁴b⁶c⁸)/(f⁶g²h⁷)|. நிபந்தனை (ii) f, g, h பூச்சியமல்ல.")
      },
      stages: [
        stage([0], 1, "Apply the principal square-root identity", "முதன்மை வர்க்கமூல முற்றொருமையைப் பயன்படுத்துக"),
        stage([1], 1, "Reduce the polynomial powers", "பல்லுறுப்புக் கோவை அடுக்குகளைச் சுருக்குக"),
        stage([2], 1, "Reduce the quotient powers", "ஈவின் அடுக்குகளைச் சுருக்குக"),
        stage([3], 1, "Check the sign and domain", "குறியையும் வரையறைப் பகுதியையும் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-20": {
      understand: bilingual("Part (i) has three square terms and three cross terms. Parts (ii) and (iii) are products of three quadratics whose linear factors can repeat.", "(i) இல் மூன்று வர்க்க உறுப்புகளும் மூன்று கலப்பு உறுப்புகளும் உள்ளன. (ii), (iii) மூன்று இரண்டாம் படிக் கோவைகளின் பெருக்கல்கள். அவற்றின் நேரியல் காரணிகள் மீண்டும் வரலாம்."),
      plan: bilingual("Match 4x, −3y and 3 to the cross coefficients. Factor the three quadratics in each remaining part, group equal factors and apply √(u²) = |u|.", "4x, −3y, 3 ஆகியவற்றைக் கலப்பு உறுப்புகளின் கெழுக்களுடன் பொருத்துக. மற்ற உட்பிரிவுகளில் மூன்று கோவைகளையும் காரணிப்படுத்தி ஒரே காரணிகளைச் சேர்த்து √(u²) = |u| ஐப் பயன்படுத்துக."),
      verify: bilingual("Squaring the first answer recovers cross coefficients −24, −18 and +24. In each product, every listed linear factor occurs twice. In (iii), the first factorization gives middle coefficient √3 + √10.", "முதல் விடையை வர்க்கப்படுத்தினால் கலப்புக் கெழுக்கள் −24, −18, +24 கிடைக்கின்றன. ஒவ்வொரு பெருக்கலிலும் காணப்பட்ட நேரியல் காரணிகள் இருமுறை வருகின்றன. (iii) இன் முதல் காரணிப்படுத்தல் நடுக் கெழு √3 + √10 ஐத் தருகிறது."),
      working: {
        0: {en: "Rewrite (i) using the three-term square identity (a + b + c)^2, and factor every quadratic factor in (ii) and (iii) into linear factors so identical factors pair up into perfect squares.", ta: "(i)-ஐ (a + b + c)^2 முற்றொருமை வடிவில் எழுதுக; (ii) மற்றும் (iii)-இல் உள்ள ஒவ்வொரு இருபடிக் கோவையையும் நேரிய காரணிகளாகப் பிரித்து இரட்டைக் காரணிகளாக்கி வர்க்கமூலம் காண்க."},
        3: {math: display("\\begin{aligned}\\sqrt{15}x^2+(\\sqrt3+\\sqrt{10})x+\\sqrt2\\\\\\quad=(\\sqrt5x+1)(\\sqrt3x+\\sqrt2)\\\\\\sqrt5x^2+(2\\sqrt5+1)x+2\\\\\\quad=(\\sqrt5x+1)(x+2)\\\\\\sqrt3x^2+(\\sqrt2+2\\sqrt3)x+2\\sqrt2\\\\\\quad=(x+2)(\\sqrt3x+\\sqrt2)\\\\\\implies\\left|(\\sqrt5x+1)(\\sqrt3x+\\sqrt2)(x+2)\\right|\\end{aligned}", "The three factors are (√5 x + 1)(√3 x + √2), (√5 x + 1)(x + 2), and (x + 2)(√3 x + √2). Their combined principal root is |(√5 x + 1)(√3 x + √2)(x + 2)|."), mathTa: display("\\begin{aligned}\\sqrt{15}x^2+(\\sqrt3+\\sqrt{10})x+\\sqrt2\\\\\\quad=(\\sqrt5x+1)(\\sqrt3x+\\sqrt2)\\\\\\sqrt5x^2+(2\\sqrt5+1)x+2\\\\\\quad=(\\sqrt5x+1)(x+2)\\\\\\sqrt3x^2+(\\sqrt2+2\\sqrt3)x+2\\sqrt2\\\\\\quad=(x+2)(\\sqrt3x+\\sqrt2)\\\\\\implies\\left|(\\sqrt5x+1)(\\sqrt3x+\\sqrt2)(x+2)\\right|\\end{aligned}", "மூன்று காரணிப்படுத்தல்கள் (√5 x + 1)(√3 x + √2), (√5 x + 1)(x + 2), (x + 2)(√3 x + √2). அவற்றின் பெருக்கலின் முதன்மை வர்க்கமூலம் |(√5 x + 1)(√3 x + √2)(x + 2)|.")},
        4: {en: "In part (i), compare the signs of the cross-term coefficients. Choosing 4x, −3y and 3 yields the three required terms for every x and y.", ta: "(i) இல் கலப்பு உறுப்புகளின் கெழுக்களின் குறிகளை ஒப்பிடுக. 4x, −3y, 3 ஐத் தேர்ந்தெடுத்தால் எந்த x, y மதிப்புக்கும் தேவைப்படும் மூன்று உறுப்புகளும் கிடைக்கின்றன.", math: display("\\begin{aligned}2(4x)(-3y)&=-24xy\\\\2(-3y)(3)&=-18y\\\\2(4x)(3)&=24x\\end{aligned}", "2(4x)(−3y) = −24xy. 2(−3y)(3) = −18y. 2(4x)(3) = 24x."), mathTa: display("\\begin{aligned}2(4x)(-3y)&=-24xy\\\\2(-3y)(3)&=-18y\\\\2(4x)(3)&=24x\\end{aligned}", "2(4x)(−3y) = −24xy. 2(−3y)(3) = −18y. 2(4x)(3) = 24x.")}
      },
      stages: [
        stage([0], 1, "Identify the square identities", "வர்க்க முற்றொருமைகளைக் கண்டறிக"),
        stage([1], 1, "Match the cross terms of the trinomial square", "மூவுறுப்பு வர்க்கத்தின் கலப்பு உறுப்புகளைப் பொருத்துக"),
        stage([2], 1, "Pair the integer-coefficient factors", "முழு எண் கெழுக் காரணிகளைச் சோடியாக்குக"),
        stage([3], 1, "Pair the factors with surds", "கரணி கொண்ட காரணிகளைச் சோடியாக்குக"),
        stage([4], 1, "Check the cross coefficients", "கலப்பு உறுப்புகளின் கெழுக்களைச் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-21": {
      understand: bilingual("The leading term 64x⁴ starts the polynomial square-root division with 8x². The quartic is already in descending order.", "முதல் உறுப்பு 64x⁴ என்பதால் வர்க்கமூல வகுத்தலில் 8x² உடன் தொடங்குக. நான்காம் படிக் கோவை ஏற்கெனவே இறங்கு வரிசையில் உள்ளது."),
      plan: bilingual("After subtracting the first square, divide the leading remainder by 16x² to obtain the next term. Repeat with the augmented quotient and check that the last remainder is zero.", "முதல் வர்க்கத்தைக் கழித்தபின் மீதியின் முதல் உறுப்பை 16x² ஆல் வகுத்து அடுத்த உறுப்பைக் காண்க. மாற்றிய ஈவுடன் தொடர்க. கடைசி மீதி பூச்சியம் என்பதை உறுதிசெய்க."),
      verify: bilingual("Squaring 8x² − x + 1 gives x² coefficient 1 + 16 = 17, x coefficient −2, and constant 1. The leading terms are 64x⁴ − 16x³.", "8x² − x + 1 ஐ வர்க்கப்படுத்தினால் x² கெழு 1 + 16 = 17, x கெழு −2, மாறிலி 1 கிடைக்கும். முதல் உறுப்புகள் 64x⁴ − 16x³."),
      historicalMarks: 5,
      working: {
        0: {math: display("\\begin{aligned}P(x)&=64x^4-16x^3+17x^2-2x+1\\\\\\sqrt{64x^4}&=8x^2\\end{aligned}", "P(x) = 64x⁴ − 16x³ + 17x² − 2x + 1. √(64x⁴) = 8x²."), mathTa: display("\\begin{aligned}P(x)&=64x^4-16x^3+17x^2-2x+1\\\\\\sqrt{64x^4}&=8x^2\\end{aligned}", "P(x) = 64x⁴ − 16x³ + 17x² − 2x + 1. √(64x⁴) = 8x²."), en: "Verify the polynomial is in descending powers of x, then apply the long-division square-root algorithm term by term starting from sqrt(64x^4) = 8x^2.", ta: "கோவை x-இன் இறங்கு வரிசையில் உள்ளதை உறுதி செய்து, sqrt(64x^4) = 8x^2 என்பதிலிருந்து தொடங்கி வகுத்தல் முறையில் வர்க்கமூலம் காண்க."},
        3: {en: "Every step of polynomial square-root division mirrors the identity (A + B)^2 = A^2 + (2A + B)B, which is why we double the current partial root A to form the trial divisor 2A.", ta: "வர்க்கமூல வகுத்தல் முறையின் ஒவ்வொரு படியும் (A + B)^2 = A^2 + (2A + B)B என்ற முற்றொருமையின் அடிப்படையில் செயல்படுவதால், தற்போதைய ஈவு A-ஐ இரட்டித்து 2A என வகுத்தியாக எடுக்கிறோம்."}
      },
      stages: [
        stage([0], 1, "Start with the leading square", "முதல் வர்க்கத்திலிருந்து தொடங்குக"),
        stage([1], 2, "Find the linear quotient term", "ஈவின் நேரியல் உறுப்பைக் காண்க"),
        stage([2], 1, "Find the constant and finish the division", "மாறிலியைக் கண்டு வகுத்தலை முடிக்க"),
        stage([3], 1, "Square the quotient to verify", "ஈவை வர்க்கப்படுத்திச் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-22": {
      understand: bilingual("The known quartic, cubic and quadratic coefficients fix the three terms of the polynomial square root. The final remainder will contain the unknowns a and b.", "தெரிந்த நான்காம், மூன்றாம், இரண்டாம் படிக் கெழுக்கள் வர்க்கமூலத்தின் மூன்று உறுப்புகளைத் தீர்மானிக்கின்றன. இறுதி மீதியில் தெரியாத a, b இருக்கும்."),
      plan: bilingual("Apply the division method starting with 3x². Compute the final remainder and set each of its coefficients equal to zero.", "3x² இலிருந்து வகுத்தல் முறையைத் தொடங்குக. இறுதி மீதியைக் கண்டு அதன் ஒவ்வொரு கெழுவையும் பூச்சியத்திற்குச் சமப்படுத்துக."),
      verify: bilingual("The square of 3x² + 2x + 4 gives x² coefficient 4 + 24 = 28, x coefficient 16 and constant 16.", "3x² + 2x + 4 இன் வர்க்கத்தில் x² கெழு 4 + 24 = 28, x கெழு 16, மாறிலி 16."),
      historicalMarks: 5,
      working: {
        0: {en: "Apply the polynomial square-root division method to 9x^4 + 12x^3 + 28x^2 + ax + b and equate the final remainder (a - 16)x + (b - 16) identically to zero.", ta: "9x^4 + 12x^3 + 28x^2 + ax + b-க்கு வகுத்தல் முறையில் வர்க்கமூலம் காணும் செயல்முறையைப் பயன்படுத்தி, இறுதி மீதி (a - 16)x + (b - 16)-ஐப் பூச்சியத்திற்குச் சமப்படுத்தி a, b மதிப்புகளைக் காண்க."},
        1: {math: display("\\begin{aligned}\\dfrac{12x^3}{6x^2}&=2x\\\\(12x^3+28x^2)-2x(6x^2+2x)&=24x^2\\\\&\\implies24x^2+ax+b\\end{aligned}", "12x³/6x² = 2x. Subtract 2x(6x² + 2x) from 12x³ + 28x² to get 24x². Bring down ax + b."), mathTa: display("\\begin{aligned}\\dfrac{12x^3}{6x^2}&=2x\\\\(12x^3+28x^2)-2x(6x^2+2x)&=24x^2\\\\&\\implies24x^2+ax+b\\end{aligned}", "12x³/6x² = 2x. 12x³ + 28x² இலிருந்து 2x(6x² + 2x) ஐக் கழித்தால் 24x² கிடைக்கும். ax + b ஐ இறக்குக.")},
        2: {math: display("\\begin{aligned}24x^2+ax+b-4(6x^2+4x+4)\\\\\\quad=(a-16)x+(b-16)\\\\a-16=0,\\quad b-16=0\\\\\\quad\\implies a=b=16\\end{aligned}", "24x² + ax + b − 4(6x² + 4x + 4) = (a − 16)x + (b − 16). Therefore a − 16 = 0 and b − 16 = 0, so a = b = 16."), mathTa: display("\\begin{aligned}24x^2+ax+b-4(6x^2+4x+4)\\\\\\quad=(a-16)x+(b-16)\\\\a-16=0,\\quad b-16=0\\\\\\quad\\implies a=b=16\\end{aligned}", "24x² + ax + b − 4(6x² + 4x + 4) = (a − 16)x + (b − 16). a − 16 = 0, b − 16 = 0 எனில் a = b = 16.")},
        3: {en: "Because a and b sit on the lowest-degree terms (x and constant), keeping the polynomial in descending powers pushes both unknowns to the very last subtraction, making them trivial to read off.", ta: "a, b ஆகியவை குறைந்த அடுக்கு உறுப்புகளில் உள்ளதால் இறங்கு வரிசையில் வகுத்தால் அவை கடைசிப் படியில் மட்டுமே தோன்றி எளிதாகத் தீர்வு தரும்."}
      },
      stages: [
        stage([0], 1, "Start with the leading square", "முதல் வர்க்கத்திலிருந்து தொடங்குக"),
        stage([1], 1, "Find 2x and the next remainder", "2x மற்றும் அடுத்த மீதியைக் காண்க"),
        stage([2], 2, "Set the last remainder to zero", "இறுதி மீதியைப் பூச்சியத்திற்குச் சமப்படுத்துக"),
        stage([3], 1, "Expand to verify both values", "விரித்து இரு மதிப்புகளையும் சரிபார்க்க")
      ]
    },
    "c10-3-example-3-23": {
      understand: bilingual("A zero is a value making the expression x² + 8x + 12 equal to zero. Factor the polynomial to list all such values.", "x² + 8x + 12 ஐப் பூச்சியமாக்கும் மதிப்பே அதன் பூச்சியம். அம்மதிப்புகள் அனைத்தையும் காண கோவையைக் காரணிப்படுத்துக."),
      plan: bilingual("Use the integers 2 and 6, whose sum is 8 and product is 12. Set each resulting linear factor equal to zero.", "கூடுதல் 8, பெருக்கற்பலன் 12 தரும் 2, 6 ஆகிய முழு எண்களைப் பயன்படுத்துக. கிடைக்கும் ஒவ்வொரு நேரியல் காரணியையும் பூச்சியத்திற்குச் சமப்படுத்துக."),
      verify: bilingual("At −2 the original terms give 4 − 16 + 12 = 0. At −6 they give 36 − 48 + 12 = 0.", "−2 இல் அசல் உறுப்புகள் 4 − 16 + 12 = 0. −6 இல் 36 − 48 + 12 = 0."),
      working: {
        0: {en: "Factor x^2 + 8x + 12 by finding two integers whose product is 12 and sum is 8, then identify the values of x that make each factor zero.", ta: "பெருக்கற்பலன் 12-ம் கூடுதல் 8-ம் தரும் இரு எண்களைக் கொண்டு x^2 + 8x + 12-ஐக் காரணிப்படுத்தி, ஒவ்வொரு காரணியையும் பூச்சியமாக்கும் x மதிப்புகளைக் காண்க."},
        2: {en: "A zero of a polynomial p(x) is an x-intercept of the graph y = p(x). Notice the sign flip: the factor (x + 2) gives the zero x = -2, and (x + 6) gives x = -6.", ta: "p(x) என்ற பல்லுறுப்புக்கோவையின் பூச்சியங்கள் y = p(x) வரைபடத்தின் x-வெட்டுத்துண்டுகள் ஆகும். (x + 2) காரணி x = -2 என்ற பூச்சியத்தையும், (x + 6) காரணி x = -6 என்ற பூச்சியத்தையும் தரும்."}
      },
      answerMath: {
        en: display("-2,\\;-6", "−2 and −6"),
        ta: display("-2,\\;-6", "−2 மற்றும் −6")
      },
      stages: [
        stage([0], 1, "Factor the quadratic polynomial", "இரண்டாம் படிக் கோவையைக் காரணிப்படுத்துக"),
        stage([1], 1, "Substitute both candidates", "இரு மதிப்புகளையும் பிரதியிடுக"),
        stage([2], 1, "State the zeroes", "பூச்சியங்களை எழுதுக")
      ]
    },
    "c10-3-example-3-24": {
      understand: bilingual("Each ordered pair gives the root sum S and product P. Use the same monic equation form for all three parts.", "ஒவ்வொரு வரிசைச் சோடியும் மூலங்களின் கூடுதல் S, பெருக்கற்பலன் P ஆகியவற்றைத் தருகிறது. மூன்று உட்பிரிவுகளுக்கும் முதல் கெழு 1 கொண்ட ஒரே வடிவத்தைப் பயன்படுத்துக."),
      plan: bilingual("Write x² − Sx + P = 0 and substitute each pair. Multiply the second equation by 2 and the third by 10 to obtain integer coefficients.", "x² − Sx + P = 0 என எழுதி ஒவ்வொரு சோடியையும் பிரதியிடுக. முழு எண் கெழுக்களைப் பெற இரண்டாம் சமன்பாட்டை 2 ஆலும் மூன்றாவதை 10 ஆலும் பெருக்குக."),
      verify: bilingual("Reading back the coefficient ratios gives (9, 14), (−7/2, 5/2) and (−3/5, −1/2), exactly as supplied.", "கெழு விகிதங்களிலிருந்து (9, 14), (−7/2, 5/2), (−3/5, −1/2) ஆகிய கொடுக்கப்பட்ட சோடிகளே திரும்பக் கிடைக்கின்றன."),
      working: {
        0: {math: display("x^2-Sx+P=0", "x² − Sx + P = 0"), mathTa: display("x^2-Sx+P=0", "x² − Sx + P = 0"), en: "Substitute the given sum S and product P into the standard template x^2 - Sx + P = 0, then clear any denominators to write each equation with integer coefficients.", ta: "கொடுக்கப்பட்ட கூடுதல் S மற்றும் பெருக்கற்பலன் P ஆகியவற்றை x^2 - Sx + P = 0 என்ற வடிவில் பிரதியிட்டு, பின்னங்களை நீக்கி முழு எண் கெழுக்களில் எழுதுக."},
        3: {en: "The coefficient of x is −S in the monic form. A negative root sum gives a positive linear coefficient.", ta: "முதல் கெழு 1 கொண்ட வடிவில் x இன் கெழு −S. மூலங்களின் கூடுதல் எதிர்மமாக இருந்தால் நேரியல் கெழு நேர்மம்.", math: display("S<0\\implies -S>0", "S < 0 implies −S > 0."), mathTa: display("S<0\\implies -S>0", "S < 0 எனில் −S > 0.")}
      },
      stages: [
        stage([0], 1, "Write the sum-and-product form", "கூடுதல், பெருக்கற்பலன் வடிவத்தை எழுதுக"),
        stage([1], 1, "Form the first two quadratics", "முதல் இரு இருபடிச் சமன்பாடுகளை அமைக்க"),
        stage([2], 1, "Form the third quadratic", "மூன்றாம் இருபடிச் சமன்பாட்டை அமைக்க"),
        stage([3], 1, "Verify the linear coefficient sign", "நேரியல் கெழுவின் குறியைச் சரிபார்க்க")
      ]
    },
'c10-3-example-3-61': {
      understand: bilingual(
        "Why must the row labels and subject columns match in both examination matrices?",
        "இரு தேர்வு அணிகளிலும் நிரைத் தலைப்புகளும் பாட நிரல்களும் ஏன் பொருந்த வேண்டும்?"
      ),
      plan: bilingual(
        "Keep the three groups in row order and Tamil, English, Science and Mathematics in column order. Add entries for the same group and subject.",
        "மூன்று குழுக்களை நிரைகளிலும், தமிழ், ஆங்கிலம், அறிவியல், கணிதம் ஆகியவற்றை அதே வரிசையில் நிரல்களிலும் அமைக்கவும். ஒரே குழுவுக்கும் பாடத்திற்கும் உரிய உறுப்புகளைக் கூட்டுக."
      ),
      verify: bilingual(
        "The group totals in the result are 187, 290 and 403. Each equals the sum of the two exam row totals for that group.",
        "விடையணியின் குழுக் கூடுதல்கள் 187, 290, 403. ஒவ்வொன்றும் அதே குழுவுக்குரிய இரு தேர்வு நிரைக் கூடுதல்களின் கூட்டுத்தொகை."
      ),
      stages: [
        stage([0,1], 1, "Align the groups and subjects", "குழுக்களையும் பாடங்களையும் பொருத்துதல்"),
        stage([2], 1, "Evaluate the combined marks", "இரு தேர்வுகளின் மொத்த மதிப்பெண்களைக் காணுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\text{மொத்த மதிப்பெண்கள்}=A+B\quad\text{(இரண்டும் }3\times4\text{ வரிசை)}`, "மொத்த மதிப்பெண்கள் A + B. இரு அணிகளின் வரிசை 3 × 4.")}
      }
    },
    'c10-3-example-3-62': {
      understand: bilingual(
        "Do the two matrices have the same number of columns as well as the same number of rows?",
        "இரு அணிகளிலும் நிரைகளின் எண்ணிக்கையைப் போலவே நிரல்களின் எண்ணிக்கையும் சமமா?"
      ),
      plan: bilingual(
        "Write each order as rows by columns. Determine whether every cell of A has a corresponding cell in B.",
        "ஒவ்வொரு அணி வரிசையையும் நிரை எண்ணிக்கை × நிரல் எண்ணிக்கை என எழுதுக. A-இன் ஒவ்வொரு உறுப்புக்கும் B-இல் ஒத்த உறுப்பு உள்ளதா எனக் காண்க."
      ),
      verify: bilingual(
        "A has an entry at position (1, 3), but B has only two columns. This missing correspondence prevents the sum.",
        "A-இல் (1, 3) என்ற இடத்தில் ஓர் உறுப்பு உள்ளது. B-இல் இரு நிரல்கள் மட்டுமே உள்ளதால், அந்த இடத்துக்குரிய உறுப்பு கிடைக்கவில்லை. எனவே கூட்டலைச் செய்ய முடியாது."
      ),
      stages: [
        stage([0], 1, "Read both matrix orders", "இரு அணிகளின் வரிசைகளைக் காணுதல்"),
        stage([1], 1, "Check whether addition is defined", "கூட்டல் வரையறுக்கப்பட்டதா எனச் சோதித்தல்")
      ],
      working: {
        1: {mathTa: display(String.raw`\underbrace{3\times3}_{A}\ne \underbrace{3\times2}_{B}\implies A+B\text{ வரையறுக்கப்படவில்லை}`, "A-இன் வரிசை 3 × 3, B-இன் வரிசை 3 × 2. எனவே A + B வரையறுக்கப்படவில்லை.")}
      },
      answerMath: {
        en: display(String.raw`A+B\text{ is undefined}\quad(3\times3\ne3\times2)`, "A + B is undefined. The matrix orders are 3 × 3 and 3 × 2."),
        ta: display(String.raw`A+B\text{ வரையறுக்கப்படவில்லை}\quad(3\times3\ne3\times2)`, "A + B வரையறுக்கப்படவில்லை. அணி வரிசைகள் 3 × 3, 3 × 2.")
      }
    },
    'c10-3-example-3-63': {
      understand: bilingual(
        "Which matrix is multiplied by 2 before the addition?",
        "கூட்டுவதற்கு முன் எந்த அணியை 2-ஆல் பெருக்க வேண்டும்?"
      ),
      plan: bilingual(
        "Double each entry in A. Then add B one cell at a time, keeping all entries in their original positions.",
        "A-இன் ஒவ்வோர் உறுப்பையும் இரட்டிக்கவும். பிறகு ஒவ்வொரு இடத்திற்கும் உரிய B உறுப்பைக் கூட்டி, விடையை அதே இடத்தில் எழுதுக."
      ),
      verify: bilingual(
        "The third result row is 2(−4, 3, −1) + (7, 5, 0) = (−1, 11, −2), which checks both negative entries and the effect of the zero.",
        "விடையின் மூன்றாவது நிரை 2(−4, 3, −1) + (7, 5, 0) = (−1, 11, −2). இது குறை உறுப்புகள் இரண்டையும் பூச்சியத்தின் விளைவையும் சரிபார்க்கிறது."
      ),
      stages: [
        stage([0], 1, "Double the entries of A", "A-இன் உறுப்புகளை இரட்டித்தல்"),
        stage([1,2], 1, "Add matching entries from B", "B-இன் ஒத்த உறுப்புகளைக் கூட்டுதல்")
      ]
    },
    'c10-3-example-3-64': {
      understand: bilingual(
        "What happens when the factor −3 multiplies negative entries of B?",
        "−3 என்ற காரணி B-இன் குறை உறுப்புகளைப் பெருக்கும்போது என்ன ஆகும்?"
      ),
      plan: bilingual(
        "Form 4A and −3B separately, then add each pair of corresponding entries. Keep the fractions and square root in exact form.",
        "4A, −3B ஆகியவற்றைத் தனித்தனியே அமைத்து, ஒவ்வோர் ஒத்த உறுப்புச் சோடியையும் கூட்டுக. பின்னங்களையும் வர்க்கமூலத்தையும் துல்லிய வடிவிலேயே வைத்திருக்கவும்."
      ),
      verify: bilingual(
        "The second row checks the fractions and radical directly: 4(1/2) − 3(1/4) = 5/4, 4(3/4) − 3(7/2) = −15/2, and 4√2 − 3(3) = 4√2 − 9.",
        "இரண்டாம் நிரையை நேரடியாகச் சரிபார்க்க, 4(1/2) − 3(1/4) = 5/4, 4(3/4) − 3(7/2) = −15/2, 4√2 − 3(3) = 4√2 − 9."
      ),
      stages: [
        stage([0,1], 1, "Scale the two matrices", "இரு அணிகளையும் திசையிலிகளால் பெருக்குதல்"),
        stage([2], 1, "Combine corresponding entries", "ஒத்த உறுப்புகளை இணைத்தல்")
      ]
    },
    'c10-3-example-3-65': {
      understand: bilingual(
        "In which position does c appear, and which other variable must be known to determine it?",
        "c எந்த இடத்தில் உள்ளது? அதைக் காண வேறு எந்த மாறியின் மதிப்பு தேவை?"
      ),
      plan: bilingual(
        "Add the matrices on each side first. Compare matching entries for d, a and b, then use the remaining equation to find c.",
        "முதலில் ஒவ்வொரு பக்கத்திலுள்ள அணிகளையும் கூட்டுக. ஒத்த உறுப்புகளை ஒப்பிட்டு d, a, b மதிப்புகளைக் கண்டு, கடைசிச் சமன்பாட்டிலிருந்து c-ஐக் காண்க."
      ),
      verify: bilingual(
        "Substituting all four values in each original side gives the same matrix with rows (2, 15) and (−13/2, 3).",
        "நான்கு மதிப்புகளையும் அசல் சமன்பாட்டின் இருபுறமும் பிரதியிட, (2, 15), (−13/2, 3) என்ற நிரைகளைக் கொண்ட ஒரே அணி கிடைக்கிறது."
      ),
      stages: [
        stage([0,1], 1, "Combine both sides and solve three entries", "இருபுறத்தையும் கூட்டி மூன்று உறுப்புச் சமன்பாடுகளைத் தீர்த்தல்"),
        stage([2], 1, "Use the final entry to find c", "கடைசி உறுப்பைக் கொண்டு c-ஐக் காணுதல்")
      ]
    },
    'c10-3-example-3-66': {
      understand: bilingual(
        "Which scalars belong to the matrices in each part, and what common factor simplifies part (ii)?",
        "ஒவ்வொரு பகுதியிலும் எந்தத் திசையிலிகள் எந்த அணிகளுக்கு உரியவை? (ii)-ஐச் சுருக்க எந்தப் பொதுக்காரணியை எடுக்கலாம்?"
      ),
      plan: bilingual(
        "In (i) scale and combine the three matrices. In (ii) compute A − 3B before halving each entry.",
        "(i)-இல் மூன்று அணிகளையும் உரிய திசையிலிகளால் பெருக்கி இணைக்கவும். (ii)-இல் முதலில் A − 3B-ஐக் கண்டு, பிறகு ஒவ்வோர் உறுப்பையும் பாதியாக்கவும்."
      ),
      verify: bilingual(
        "At position (2, 3), part (i) gives 3(0) + 2(−3) − 2 = −8. Part (ii) at the same position gives [0 − 3(−3)]/2 = 9/2.",
        "(2, 3) என்ற இடத்தில் (i) தருவது 3(0) + 2(−3) − 2 = −8. அதே இடத்தில் (ii) தருவது [0 − 3(−3)]/2 = 9/2."
      ),
      stages: [
        stage([0,1], 1, "Compute the first linear combination", "முதல் நேரியல் சேர்க்கையைக் கணக்கிடுதல்"),
        stage([2], 1, "Factor out one half and compute the second", "பாதியைப் பொதுக்காரணியாக எடுத்து இரண்டாவதைக் கணக்கிடுதல்")
      ]
    },
    'c10-3-example-3-67': {
      understand: bilingual(
        "Which dimensions must match to form AB, and which dimensions determine its order?",
        "AB-ஐப் பெற எந்த அணி அளவுகள் பொருந்த வேண்டும்? பெருக்கல் அணியின் வரிசையை எந்த அளவுகள் நிர்ணயிக்கின்றன?"
      ),
      plan: bilingual(
        "Match the three columns of A with the three rows of B. For each of the six output cells, take the dot product of the corresponding row of A and column of B.",
        "A-இன் மூன்று நிரல்களையும் B-இன் மூன்று நிரைகளையும் பொருத்துக. விடையணியின் ஆறு உறுப்புகளுக்கும் A-இன் உரிய நிரையையும் B-இன் உரிய நிரலையும் பெருக்கிக் கூட்டுக."
      ),
      verify: bilingual(
        "The third column of B consists of ones, so the third column of AB must contain the row sums of A, namely 3 and 9.",
        "B-இன் மூன்றாம் நிரலின் உறுப்புகள் அனைத்தும் 1. எனவே AB-இன் மூன்றாம் நிரலில் A-இன் நிரைக் கூடுதல்கள் 3, 9 அமைய வேண்டும்."
      ),
      stages: [
        stage([0], 1, "Determine the order of the product", "பெருக்கல் அணியின் வரிசையைக் காணுதல்"),
        stage([1,2], 1, "Calculate the six dot products", "ஆறு நிரை–நிரல் பெருக்கல்களைக் கணக்கிடுதல்")
      ]
    },
    'c10-3-example-3-68': {
      understand: bilingual(
        "What changes in each dot product when the factor order changes from AB to BA?",
        "AB-லிருந்து BA என அணிகளின் வரிசையை மாற்றும்போது ஒவ்வொரு நிரை–நிரல் பெருக்கலிலும் எது மாறுகிறது?"
      ),
      plan: bilingual(
        "Compute AB and BA separately. Compare corresponding entries to decide whether the matrices are equal.",
        "AB, BA ஆகியவற்றைத் தனித்தனியே கணக்கிடுக. அணிகள் சமமா எனத் தீர்மானிக்க ஒத்த உறுப்புகளை ஒப்பிடுக."
      ),
      verify: bilingual(
        "For position (1, 1), AB uses (2, 1) with (2, 1), giving 5. BA uses (2, 0) with (2, 1), giving 4. One differing entry settles the comparison.",
        "(1, 1) என்ற இடத்தில் AB என்பது (2, 1), (2, 1) ஆகியவற்றைப் பெருக்கி 5 தருகிறது. BA என்பது (2, 0), (2, 1) ஆகியவற்றைப் பெருக்கி 4 தருகிறது. வேறுபட்ட ஓர் உறுப்பே அணிகள் சமமில்லை எனத் தீர்மானிக்கப் போதுமானது."
      ),
      stages: [
        stage([0], 1, "Compute AB", "AB-ஐக் கணக்கிடுதல்"),
        stage([1,2], 1, "Compute BA and compare", "BA-ஐக் கணக்கிட்டு ஒப்பிடுதல்")
      ],
      historicalMarks: 2
    },
    'c10-3-example-3-69': {
      understand: bilingual(
        "Which radical products become rational, and which opposite terms cancel in the off-diagonal entries?",
        "எந்த வர்க்கமூலப் பெருக்கல்கள் விகிதமுறு எண்ணாகின்றன? மூலைவிட்டத்திற்கு வெளியே எந்த எதிர் உறுப்புகள் நீங்குகின்றன?"
      ),
      plan: bilingual(
        "Multiply in both orders. Use (√2)² = 2 for the diagonal entries and simplify the signed terms in the other entries.",
        "இரு வரிசைகளிலும் பெருக்குக. மூலைவிட்ட உறுப்புகளுக்கு (√2)² = 2-ஐப் பயன்படுத்தி, மற்ற உறுப்புகளில் குறியுள்ள கோவைகளைச் சுருக்குக."
      ),
      verify: bilingual(
        "Write A = 2I + N and B = 2I − N, where N consists of the off-diagonal entries of A. Since N² = −4I, both products equal 4I − N² = 8I.",
        "A = 2I + N, B = 2I − N என எழுதுக. இங்கு A-இன் மூலைவிட்டத்துக்கு வெளியிலுள்ள உறுப்புகள் N-இல் உள்ளன. N² = −4I என்பதால் இரு பெருக்கல்களும் 4I − N² = 8I."
      ),
      stages: [
        stage([0], 1, "Compute AB using exact radicals", "துல்லிய வர்க்கமூலங்களைக் கொண்டு AB-ஐக் கணக்கிடுதல்"),
        stage([1,2], 1, "Compute BA and compare", "BA-ஐக் கணக்கிட்டு ஒப்பிடுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\begin{aligned}AB&=\begin{pmatrix}2&-2\sqrt2\\\sqrt2&2\end{pmatrix}\begin{pmatrix}2&2\sqrt2\\-\sqrt2&2\end{pmatrix}\\&=\begin{pmatrix}4+4&4\sqrt2-4\sqrt2\\2\sqrt2-2\sqrt2&4+4\end{pmatrix}=\begin{pmatrix}8&0\\0&8\end{pmatrix}\end{aligned}`, "AB-இல் மூலைவிட்ட உறுப்புகள் 8, மற்றவை 0.")},
        1: {mathTa: display(String.raw`\begin{aligned}BA&=\begin{pmatrix}2&2\sqrt2\\-\sqrt2&2\end{pmatrix}\begin{pmatrix}2&-2\sqrt2\\\sqrt2&2\end{pmatrix}\\&=\begin{pmatrix}4+4&-4\sqrt2+4\sqrt2\\-2\sqrt2+2\sqrt2&4+4\end{pmatrix}=\begin{pmatrix}8&0\\0&8\end{pmatrix}\end{aligned}`, "BA-இல் மூலைவிட்ட உறுப்புகள் 8, மற்றவை 0.")}
      },
      answerMath: {
        en: display(String.raw`AB=BA=\begin{pmatrix}8&0\\0&8\end{pmatrix}`, "The products AB and BA are equal to 8I₂."),
        ta: display(String.raw`AB=BA=\begin{pmatrix}8&0\\0&8\end{pmatrix}`, "AB, BA ஆகிய பெருக்கல்கள் இரண்டும் 8I₂-க்குச் சமம்.")
      }
    },
    'c10-3-example-3-70': {
      understand: bilingual(
        "What scalar equation comes from each row of the matrix product?",
        "அணிப் பெருக்கலின் ஒவ்வொரு நிரையிலிருந்தும் எந்தச் சமன்பாடு கிடைக்கிறது?"
      ),
      plan: bilingual(
        "Multiply the coefficient rows by the unknown column. Equate each result to the corresponding constant and eliminate one variable.",
        "கெழு அணியின் ஒவ்வொரு நிரையையும் தெரியாத எண்களின் நிரலுடன் பெருக்குக. ஒவ்வொரு விடையையும் அதற்குரிய மாறிலிக்குச் சமப்படுத்தி ஒரு மாறியை நீக்குக."
      ),
      verify: bilingual(
        "Adding the equations gives x + y = 3 and subtracting the second from the first gives x − y = −1. Solving this pair yields x = 1 and y = 2.",
        "சமன்பாடுகளைக் கூட்ட x + y = 3. முதலிலிருந்து இரண்டாவதைக் கழிக்க x − y = −1. இவ்விரண்டையும் தீர்த்தால் x = 1, y = 2."
      ),
      stages: [
        stage([0], 1, "Translate the product into two equations", "பெருக்கலை இரு சமன்பாடுகளாக மாற்றுதல்"),
        stage([1,2], 1, "Eliminate and substitute", "நீக்கல் மற்றும் பிரதியிடலைப் பயன்படுத்துதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`\begin{aligned}2x+2&=4\implies x=1\\1+2(2)&=5\end{aligned}`, "2x + 2 = 4 என்பதால் x = 1. இரண்டாம் சமன்பாட்டில் 1 + 2(2) = 5.")}
      }
    },
    'c10-3-example-3-71': {
      understand: bilingual(
        "Which factor pair is multiplied first in each expression, and what is the order of the final matrix?",
        "ஒவ்வொரு கோவையிலும் எந்த அணி சோடி முதலில் பெருக்கப்படுகிறது? இறுதி அணியின் வரிசை என்ன?"
      ),
      plan: bilingual(
        "Find AB and then multiply by C. Separately find BC and multiply A by that result. Keep the order A, B, C in both calculations.",
        "AB-ஐக் கண்டு C-ஆல் பெருக்குக. தனியே BC-ஐக் கண்டு, A-ஐ அந்த அணியால் பெருக்குக. இரு கணக்குகளிலும் A, B, C என்ற வரிசையைப் பேணுக."
      ),
      verify: bilingual(
        "The vector AB is (1, 4). Multiplying by the columns of C gives 1 + 8 = 9 and 2 − 4 = −2, matching the second grouping.",
        "AB என்பது (1, 4) என்ற நிரை அணி. C-இன் நிரல்களுடன் பெருக்க 1 + 8 = 9, 2 − 4 = −2 கிடைக்கின்றன. இவை இரண்டாவது தொகுப்புடனும் பொருந்துகின்றன."
      ),
      stages: [
        stage([0,1], 1, "Calculate (AB)C", "(AB)C-ஐக் கணக்கிடுதல்"),
        stage([2], 1, "Calculate A(BC) and compare", "A(BC)-ஐக் கணக்கிட்டு ஒப்பிடுதல்")
      ],
      working: {
        1: {mathTa: display(String.raw`(AB)C=\begin{pmatrix}1&4\end{pmatrix}\begin{pmatrix}1&2\\2&-1\end{pmatrix}=\begin{pmatrix}9&-2\end{pmatrix}`, "இடப்பக்கம் (AB)C = (9, −2).")},
        2: {mathTa: display(String.raw`\begin{aligned}BC&=\begin{pmatrix}1&-1\\2&1\\1&3\end{pmatrix}\begin{pmatrix}1&2\\2&-1\end{pmatrix}=\begin{pmatrix}-1&3\\4&3\\7&-1\end{pmatrix}\\A(BC)&=\begin{pmatrix}1&-1&2\end{pmatrix}\begin{pmatrix}-1&3\\4&3\\7&-1\end{pmatrix}\\&=\begin{pmatrix}-1-4+14&3-3-2\end{pmatrix}=\begin{pmatrix}9&-2\end{pmatrix}\end{aligned}`, "முதலில் BC-ஐக் கண்டு, A உடன் பெருக்க வலப்பக்கம் A(BC) = (9, −2).")}
      }
    },
    'c10-3-example-3-72': {
      understand: bilingual(
        "Where does A appear in each product after distributing over B + C?",
        "B + C மீது பங்கீடு செய்தபின் ஒவ்வொரு பெருக்கலிலும் A எங்கு அமைகிறது?"
      ),
      plan: bilingual(
        "On the left, add B and C before multiplying by A from the left. On the right, compute AB and AC individually, then add.",
        "இடப்புறத்தில் B, C ஆகியவற்றைக் கூட்டி, அதன் இடப்புறத்திலிருந்து A-ஆல் பெருக்குக. வலப்புறத்தில் AB, AC ஆகியவற்றைத் தனித்தனியே கணக்கிட்டுக் கூட்டுக."
      ),
      verify: bilingual(
        "In the lower-left cell, A(B + C) gives (−1)(−6) + 3(−1) = 3. Adding the same cell from the two products gives −13 + 16 = 3.",
        "கீழ் இடப்புற உறுப்பிற்கு A(B + C) தருவது (−1)(−6) + 3(−1) = 3. இரு பெருக்கல் அணிகளின் அதே உறுப்புகளைக் கூட்ட −13 + 16 = 3."
      ),
      stages: [
        stage([0], 1, "Compute the left-hand side", "இடப்பக்கத்தைக் கணக்கிடுதல்"),
        stage([1,2], 1, "Compute and compare the right-hand side", "வலப்பக்கத்தைக் கணக்கிட்டு ஒப்பிடுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\begin{aligned}B+C&=\begin{pmatrix}1&2\\-4&2\end{pmatrix}+\begin{pmatrix}-7&6\\3&2\end{pmatrix}=\begin{pmatrix}-6&8\\-1&4\end{pmatrix}\\A(B+C)&=\begin{pmatrix}1&1\\-1&3\end{pmatrix}\begin{pmatrix}-6&8\\-1&4\end{pmatrix}=\begin{pmatrix}-7&12\\3&4\end{pmatrix}\end{aligned}`, "இடப்பக்கம் A(B + C) = ((−7, 12), (3, 4)).")},
        2: {mathTa: display(String.raw`AB+AC=\begin{pmatrix}-3&4\\-13&4\end{pmatrix}+\begin{pmatrix}-4&8\\16&0\end{pmatrix}=\begin{pmatrix}-7&12\\3&4\end{pmatrix}`, "வலப்பக்கம் AB + AC = ((−7, 12), (3, 4)).")}
      }
    },
    'c10-3-example-3-73': {
      understand: bilingual(
        "How do the row and column roles swap when the product AB is transposed?",
        "AB பெருக்கல் அணியை நிரைநிரல் மாற்றும்போது நிரை, நிரல்களின் பங்குகள் எவ்வாறு மாறுகின்றன?"
      ),
      plan: bilingual(
        "Compute AB and transpose it. Separately transpose both factors and multiply Bᵀ on the left by Aᵀ on the right. Compare the resulting 2 × 2 matrices.",
        "AB-ஐக் கணக்கிட்டு நிரைநிரல் மாற்றுக. தனியே இரு அணிகளையும் நிரைநிரல் மாற்றி, Bᵀ-ஐ இடப்புறத்திலும் Aᵀ-ஐ வலப்புறத்திலும் வைத்துப் பெருக்குக. கிடைக்கும் 2 × 2 அணிகளை ஒப்பிடுக."
      ),
      verify: bilingual(
        "The (1, 2) entry of (AB)ᵀ is the (2, 1) entry of AB, calculated as 2(2) + (−1)(−1) + 1(0) = 5. The first row of Bᵀ paired with the second column of Aᵀ gives the same sum.",
        "(AB)ᵀ-இன் (1, 2) உறுப்பு AB-இன் (2, 1) உறுப்பு. அதன் மதிப்பு 2(2) + (−1)(−1) + 1(0) = 5. Bᵀ-இன் முதல் நிரையையும் Aᵀ-இன் இரண்டாவது நிரலையும் பொருத்தினாலும் அதே கூடுதல் கிடைக்கும்."
      ),
      stages: [
        stage([0], 2, "Multiply AB and transpose the result", "AB-ஐப் பெருக்கி விடையணியை நிரைநிரல் மாற்றுதல்"),
        stage([1], 1, "Form Bᵀ and Aᵀ", "Bᵀ, Aᵀ அணிகளை அமைத்தல்"),
        stage([2], 2, "Multiply in reversed factor order and compare", "அணிகளின் வரிசையை மாற்றிப் பெருக்கி ஒப்பிடுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\begin{aligned}AB&=\begin{pmatrix}1&2&1\\2&-1&1\end{pmatrix}\begin{pmatrix}2&-1\\-1&4\\0&2\end{pmatrix}=\begin{pmatrix}0&9\\5&-4\end{pmatrix}\\(AB)^T&=\begin{pmatrix}0&5\\9&-4\end{pmatrix}\end{aligned}`, "AB = ((0, 9), (5, −4)). எனவே (AB)ᵀ = ((0, 5), (9, −4)).")},
        2: {mathTa: display(String.raw`B^TA^T=\begin{pmatrix}2&-1&0\\-1&4&2\end{pmatrix}\begin{pmatrix}1&2\\2&-1\\1&1\end{pmatrix}=\begin{pmatrix}0&5\\9&-4\end{pmatrix}`, "BᵀAᵀ = ((0, 5), (9, −4)), இது (AB)ᵀ-உடன் சமம்.")}
      },
      historicalMarks: 5
    }
  });

  // Exercise 3.19, EN pp. 153–154 and TA p. 157. Display true operands
  // before the original working. Keep these additions out of scored rows.
  const bank = window.TriggleG10SocratesChapter3;
  const tex = rows => '\\begin{bmatrix}'+rows.map(row=>row.join('&')).join('\\\\')+'\\end{bmatrix}';
  const plain = rows => '['+rows.map(row=>row.join(', ')).join('; ')+']';
  const transposed = a => a[0].map((_,j)=>a.map(row=>row[j]));
  function product(label,a,b,expand=true) {
    const columns=transposed(b);
    if(a.some(row=>row.length!==b.length)||b.some(row=>row.length!==columns.length))throw Error('Incompatible factors');
    const math=[display(label+'='+tex(a)+tex(b),label+' = '+plain(a)+' '+plain(b))];
    if(expand){
      const term=x=>x<0?'('+x+')':String(x);
      a.forEach((row,i)=>columns.forEach((column,j)=>{
        const terms=row.map((x,k)=>term(x)+'·'+term(column[k])).join('+');
        const sum=row.reduce((s,x,k)=>s+x*column[k],0);
        const cell='('+label+')_{'+(i+1)+(j+1)+'}='+terms+'='+sum;
        math.push(display(cell.replaceAll('·','\\cdot '),cell));
      }));
    }
    return math;
  }
  function transfer(label,a){
    return [display(label+'='+tex(a),label+' = '+plain(a)),...a.map(row=>{
      const col=transposed([row]);
      return display(tex([row])+'\\longmapsto '+tex(col),plain([row])+' → '+plain(col));
    })];
  }
  const M=[[1,2],[1,3]], N=[[4,0],[1,5]], K=[[2,0],[1,2]];
  const X=[[5,2,9],[1,2,8]], Y=[[1,7],[1,2],[5,-1]];
  const order= bilingual('For entry (i, j), pair row i on the left with column j on the right. Add their corresponding products.',
    '(i, j) உறுப்பைக் காண இடப்புற அணியின் i-ஆம் நிரையையும் வலப்புற அணியின் j-ஆம் நிரலையும் எடுத்துக் கொள்க. ஒத்த உறுப்புகளின் பெருக்கற்பலன்களைக் கூட்டுக.');
  const swap=bilingual('Write each row as the corresponding column, preserving the order of the entries.',
    'உறுப்புகளின் வரிசையை மாற்றாமல் ஒவ்வொரு நிரையையும் அதற்குரிய நிரலாக எழுதுக.');
  function add(key,index,math,reason){
    const record=bank['c10-3-ex3-'+key];
    (record.derivations??={})[index]={...reason,math};
  }
  add('17-q4',0,transfer('A',[[5,4,3],[1,-7,9],[3,8,2]]),swap);
  for(const [key,a,b] of [['4',[[2,5],[4,3]],[[1,-3],[2,5]]],['6',[[1,2],[3,1]],[[1,-2],[-3,1]]]]){
    add('19-q'+key,0,product('AB',a,b,false),order);
    add('19-q'+key,1,product('BA',b,a,false));
  }
  const A=[[1,3],[5,-1]],B=[[1,-1,2],[3,5,2]],C=[[1,3,2],[-4,1,3]];
  add('19-q5',0,[display('B+C='+tex(B)+'+'+tex(C)+'='+tex([[2,2,4],[-1,6,5]]),'B+C = '+plain(B)+' + '+plain(C)+' = [2,2,4;−1,6,5]'),
    ...product('A(B+C)',A,[[2,2,4],[-1,6,5]])],order);
  add('19-q5',1,[...product('AB',A,B),...product('AC',A,C)]);
  add('19-q7-i',0,[...product('BC',N,K),...product('AB',M,N)],order);
  add('19-q7-i',1,[...product('A(BC)',M,[[8,0],[7,10]]),...product('(AB)C',[[6,10],[7,15]],K)]);
  add('19-q7-ii',0,[...product('AC',M,K),...product('BC',N,K)],order);
  add('19-q7-ii',1,product('(A-B)C',[[-3,2],[0,-2]],K));
  add('19-q7-iii',0,[...transfer('A',M),...transfer('B',N)],swap);
  add('19-q7-iii',1,transfer('(A-B)',[[-3,2],[0,-2]]));
  const trig= bilingual('Write c for the cosine and s for the sine of θ.', 'θ-இன் கோசைன் மதிப்பை c எனவும் சைன் மதிப்பை s எனவும் குறிக்க.');
  const D=[['c',0],[0,'c']], E=[['s',0],[0,'s']], R=[['c','s'],['-s','c']];
  add('19-q8',0,[...product('A^2',D,D,false),...product('B^2',E,E,false),
    display('A^2='+tex([['c c+0','0+0'],['0+0','0+c c']]),'A² = [c·c+0,0+0;0+0,0+c·c]'),
    display('B^2='+tex([['s s+0','0+0'],['0+0','0+s s']]),'B² = [s·s+0,0+0;0+0,0+s·s]')],trig);
  add('19-q9',0,transfer('A',R),bilingual(trig.en+' '+swap.en,trig.ta+' '+swap.ta));
  add('19-q9',1,[...product('AA^T',R,transposed(R),false),
    display('AA^T='+tex([['c^2+s^2','-cs+sc'],['-sc+cs','s^2+c^2']]),'AAᵀ = [c²+s²,−cs+sc;−sc+cs,s²+c²]')],order);
  for(const [key,a] of [['10',[[5,-4],[6,-5]]],['11',[['a','b'],['c','d']]],['13',[[3,1],[-1,2]]]]){
    add('19-q'+key,0,product('A^2',a,a,key==='13'),order);
  }
  add('19-q12',0,[...product('AB',X,Y),...transfer('(AB)',[[52,30],[43,3]])],bilingual(order.en+' '+swap.en,order.ta+' '+swap.ta));
  add('19-q12',1,[...transfer('B',Y),...transfer('A',X),...product('B^TA^T',transposed(Y),transposed(X))]);
})();
