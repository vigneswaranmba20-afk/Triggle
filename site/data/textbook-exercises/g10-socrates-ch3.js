/* Grade 10 SOCRATES · Algebra, Exercise 3.1 and Example 3.9. */
(() => {
  'use strict';

  const bilingual = (en, ta) => ({en, ta});
  const stage = (indexes, marks, en, ta) => ({indexes, marks, title: bilingual(en, ta)});
  const display = (latex, fallback) => ({latex, fallback, display: true});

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
    }
  };
})();
