"""Bilingual first derivatives, motion and related rates."""
from functools import partial
from content import block as b, pair, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch7-ex7-1-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1-i',[
            b('Take motion away from the origin as positive. Evaluate the distance at both times and divide its change by elapsed time.',
              'ஆதியிலிருந்து விலகிச் செல்லும் திசையை நேர்மமாகக் கொள்க. இரு நேரங்களிலும் தொலைவைக் கணக்கிட்டு அதன் மாற்றத்தைக் கடந்த நேரத்தால் வகுக்கவும்.',
              r's(3)=27,\quad s(6)=90',r'v_{\rm avg}=\dfrac{90-27}{6-3}=21'),
        ],[
            b('Average velocity compares two different times. It is the slope of the secant joining the two points on the position–time graph. Because the particle moves farther from the origin throughout, the chosen sign is positive.',
              'இரு வெவ்வேறு நேரங்களைச் சராசரி திசைவேகம் ஒப்பிடுகிறது. நிலை–நேர வரைபடத்தில் இரு புள்ளிகளையும் இணைக்கும் வெட்டுக்கோட்டின் சாய்வே அது. இடைவெளி முழுவதும் துகள் ஆதியிலிருந்து விலகுவதால் தேர்ந்தெடுத்த குறி நேர்மம்.'),
        ],b('Average velocity is 21 m/s away from the origin.','சராசரி திசைவேகம் ஆதியிலிருந்து விலகும் திசையில் வினாடிக்கு 21 மீட்டர்.')),
        q('1-ii',[
            b(r'Find the instantaneous velocity separately at «t=3» and «t=6». Differentiate the position function, then substitute each time.',
              r'«t=3», «t=6» ஆகிய ஒவ்வொரு கணத்திலும் கணப்பொழுது திசைவேகத்தைக் காண்க. நிலைச் சார்பை வகையிட்டுப் பின்னர் ஒவ்வொரு நேரத்தையும் பிரதியிடுக.',
              r'v(t)=s^{\prime}(t)=4t+3',r'v(3)=15,\quad v(6)=27'),
        ],[
            b('Instantaneous velocity is the limiting slope as the time interval shrinks to a point. Evaluate the derivative at each time separately. Positive values indicate motion away from the origin with the chosen coordinate.',
              'நேர இடைவெளி ஒரு கணமாகச் சுருங்கும்போது சாய்வின் எல்லையே கணப்பொழுது திசைவேகம். ஒவ்வொரு நேரத்திலும் வகைக்கெழுவைத் தனித்தனியாக மதிப்பிடுக. தேர்ந்தெடுத்த ஆயத்தில் நேர்ம மதிப்புகள் ஆதியிலிருந்து விலகும் இயக்கத்தைக் குறிக்கும்.'),
        ],b('The velocities are 15 and 27 m/s away from the origin, respectively.',
             'திசைவேகங்கள் முறையே ஆதியிலிருந்து விலகும் திசையில் வினாடிக்கு 15, 27 மீட்டர்.')),
        q('2-i',[
            b('The camera reaches the ground after falling the full 400 feet.',
              'புகைப்படக் கருவி 400 அடி முழுவதும் விழுந்த பிறகு தரையைத் தொடுகிறது.',
              r'16t^2=400',r't^2=25'),
        ],[
            b('Time is measured from release and cannot be negative. Take the nonnegative square root.',
              'விடுபடும் கணத்திலிருந்து நேரம் அளக்கப்படுகிறது. அது எதிர்மமாக இருக்க முடியாது. குறையற்ற வர்க்கமூலத்தை எடுக்கவும்.'),
        ],b('The fall lasts 5 seconds.','விழுவதற்கு 5 வினாடிகள் ஆகும்.')),
        q('2-ii',[
            b('The fall ends at 5 seconds, so the final two seconds run from 3 to 5. Compute the change of downward position.',
              'வீழ்ச்சி 5 வினாடியில் முடிவடைகிறது. ஆகவே இறுதி இரு வினாடிகள் 3 முதல் 5 வரை. கீழ்நோக்கிய நிலையில் ஏற்பட்ட மாற்றத்தைக் காண்க.',
              r's(3)=144,\quad s(5)=400',r'v_{\rm avg}=\dfrac{400-144}{2}=128'),
        ],[
            b('Take downward as positive since the formula measures distance fallen. The rate over the final two seconds uses both endpoints of that interval.',
              'சூத்திரம் கீழே விழுந்த தொலைவை அளப்பதால் கீழ்நோக்கிய திசையை நேர்மமாகக் கொள்க. இறுதி இரு வினாடிகளுக்கான வீதத்தில் அந்த இடைவெளியின் இரு எல்லைகளையும் பயன்படுத்த வேண்டும்.'),
        ],b('The average velocity is 128 ft/s downward.','சராசரி திசைவேகம் கீழ்நோக்கி வினாடிக்கு 128 அடி.')),
        q('2-iii',[
            b('Differentiate the downward position and substitute the impact time.',
              'கீழ்நோக்கிய நிலையை வகையிட்டு தரையைத் தொடும் நேரத்தைப் பிரதியிடுக.',
              r'v(t)=32t',r'v(5)=160'),
        ],[
            b('The derivative at impact is the rate immediately before contact. The positive sign refers to the downward coordinate used in the problem.',
              'தரையைத் தொடுவதற்கு முந்தைய கணத்தின் வீதத்தை வகைக்கெழு தருகிறது. நேர்மக் குறி வினாவில் பயன்படுத்திய கீழ்நோக்கிய ஆயத்தைக் குறிக்கிறது.'),
        ],b('The impact velocity is 160 ft/s downward.','தரையைத் தொடும் திசைவேகம் கீழ்நோக்கி வினாடிக்கு 160 அடி.')),
        q('3-i',[
            b('Differentiate and factor. Check the sign in each interval separated by the roots.',
              'வகையிட்டு காரணிப்படுத்துக. மூலங்களால் பிரியும் ஒவ்வொரு இடைவெளியிலும் குறியைச் சரிபார்க்கவும்.',
              r'v(t)=6t^2-18t+12',r'v(t)=6(t-1)(t-2)'),
        ],[
            b(r'The sign of velocity is positive for «0\leq t<1», negative for «1<t<2» and positive again for «t>2». A zero alone would only mean a momentary stop. A sign change on either side proves direction reversal.',
              r'«0\leq t<1» எனில் திசைவேகம் நேர்மம்; «1<t<2» எனில் எதிர்மம்; «t>2» எனில் மீண்டும் நேர்மம். பூச்சிய மதிப்பு மட்டும் ஒரு கண நிறுத்தத்தைக் குறிக்கும். இருபுறக் குறிகள் மாறுவதால் திசை மாறுவது உறுதியாகிறது.'),
        ],b('The direction changes at 1 and 2 seconds.','திசை 1, 2 வினாடிகளில் மாறுகிறது.')),
        q('3-ii',[
            b('Split the motion at the direction changes. Evaluate the position at the endpoints and at both turning times.',
              'திசை மாறும் நேரங்களில் இயக்கத்தைப் பிரிக்கவும். தொடக்க, இறுதி நேரங்களிலும் இரு திருப்ப நேரங்களிலும் நிலையைக் கணக்கிடுக.',
              r's(0)=-4,\quad s(1)=1',r's(2)=0,\quad s(4)=28'),
            b('Add the absolute position changes.',
              'நிலை மாற்றங்களின் தனிமதிப்புகளைக் கூட்டுக.',
              r'|1-(-4)|+|0-1|+|28-0|',r'=5+1+28=34'),
        ],[
            b('The middle interval is travelled in reverse, but its length is still positive. Subtracting only the first position from the last would give the net displacement and omit the extra distance from turning back.',
              'நடு இடைவெளியில் துகள் எதிர்த்திசையில் செல்கிறது. அந்த இடைவெளியின் நீளமும் நேர்மமே. இறுதி நிலையிலிருந்து தொடக்க நிலையைக் கழித்தால் நிகர இடப்பெயர்ச்சி மட்டும் கிடைக்கும்; திரும்பிச் சென்ற தூரம் சேராது.'),
        ],b('The total distance is 34 units.','மொத்தம் பயணித்த தூரம் 34 அலகுகள்.')),
        q('3-iii',[
            b('The velocity is zero at 1 and 2 seconds. Differentiate the velocity to get acceleration.',
              'திசைவேகம் 1, 2 வினாடிகளில் பூச்சியம். திசைவேகத்தை வகையிட்டு முடுக்கத்தைக் காண்க.',
              r'a(t)=v^{\prime}(t)=12t-18',r'a(1)=-6,\quad a(2)=6'),
        ],[
            b('Zero velocity does not force zero acceleration. Acceleration is the rate of change of velocity. Its sign tells which way the velocity is changing at each stop.',
              'திசைவேகம் பூச்சியமாக இருப்பதால் முடுக்கமும் பூச்சியம் ஆக வேண்டியதில்லை. முடுக்கம் திசைவேகத்தின் மாறுவீதம். ஒவ்வொரு நிறுத்தத்திலும் திசைவேகம் எவ்வாறு மாறுகிறது என்பதை அதன் குறி காட்டுகிறது.'),
        ],b('Accelerations at 1 and 2 seconds are −6 and 6 length units per second squared, respectively.',
             '1, 2 வினாடிகளில் முடுக்கங்கள் முறையே வினாடி வர்க்கத்திற்கு −6, 6 நீள அலகுகள்.')),
        q('4',[
            b('Apply the power rule to the volume and substitute the side length.',
              'கன அளவிற்கு அடுக்கு விதியைப் பயன்படுத்திப் பக்க நீளத்தைப் பிரதியிடுக.',
              r'\dfrac{dV}{dx}=3x^2',r'\left.\dfrac{dV}{dx}\right|_{x=5}=75'),
        ],[
            b('The requested rate is per unit of side length. At side length five a small increase in the side produces approximately seventy-five times that increase in volume units. The derivative has units of volume divided by length.',
              'கேட்கப்பட்ட வீதம் ஒரு பக்க நீள அலகுக்கு உரியது. பக்க நீளம் 5-க்கு அருகில் இருக்கும்போது, பக்கத்தில் ஒரு சிறு அதிகரிப்பின் சுமார் 75 மடங்கு கன அளவு அலகுகளில் அதிகரிக்கும். வகைக்கெழுவின் அலகு கன அளவு அலகை நீள அலகால் வகுத்தது.'),
        ],b('The rate is 75 cubic units per unit length.','மாறுவீதம் ஓர் நீள அலகிற்கு 75 கன அலகுகள்.')),
        q('5',[
            b('Differentiate the square root with the chain rule. The expression under the root has derivative three.',
              'சங்கிலி விதியால் வர்க்கமூலத்தை வகையிடுக. மூலத்திற்குள் உள்ள கோவையின் வகைக்கெழு 3.',
              r'm^{\prime}(x)=\dfrac3{2\sqrt{3x}}',r'm^{\prime}(3)=\dfrac12',r'm^{\prime}(27)=\dfrac16'),
        ],[
            b('The two positive lengths are in the differentiable domain of the square-root expression. As the length grows the denominator grows, so the mass increases more slowly per additional metre.',
              'இரு நேர்ம நீளங்களும் வர்க்கமூலச் சார்பு வகையிடத்தக்க சார்பகத்தில் உள்ளன. நீளம் அதிகரிக்கும்போது பகுதி அதிகரிக்கிறது. எனவே கூடுதலாக ஓர் மீட்டருக்கு நிறையின் அதிகரிப்பு குறைகிறது.'),
        ],b('Rates at 3 m and 27 m, respectively, in kilograms per metre.',
             '3, 27 மீட்டரில் முறையே நிறையின் மாறுவீதங்கள், மீட்டருக்குக் கிலோகிராமில்.',
             r'\dfrac12,\qquad\dfrac16')),
        q('6',[
            b('The disturbed area is the area enclosed by the outer ripple. Differentiate with respect to time.',
              'வெளிப்புறச் சிற்றலை அடைக்கும் முழுப் பரப்பே கலங்கிய நீரின் பரப்பு. நேரத்தைப் பொறுத்து வகையிடுக.',
              r'A=\pi r^2',r'\dfrac{dA}{dt}=2\pi r\dfrac{dr}{dt}'),
            b('Substitute the radius and the radial growth rate.',
              'ஆரத்தையும் ஆரம் அதிகரிக்கும் வீதத்தையும் பிரதியிடுக.',
              r'\dfrac{dA}{dt}=2\pi(5)(2)=20\pi'),
        ],[
            b('The radius changes over time. Its growth rate multiplies the derivative of the area with respect to radius. The result is in square centimetres per second because it is an area rate.',
              'நேரத்துடன் ஆரம் மாறுகிறது. ஆரத்தைப் பொறுத்த பரப்பின் வகைக்கெழுவை ஆர வளர்ச்சி வீதத்தால் பெருக்க வேண்டும். பரப்பு மாறுவீதம் என்பதால் விடை வினாடிக்குச் சதுர சென்டிமீட்டரில் அமையும்.'),
        ],b('The area increases at 20π square centimetres per second.',
             'பரப்பு வினாடிக்கு 20π சதுர சென்டிமீட்டர் வீதம் அதிகரிக்கிறது.')),
        q('7',[
            b(r'Measure the beam angle «\theta» from the perpendicular to shore, and let «x» be the signed shoreline distance from its foot.',
              r'கரைக்குச் செங்குத்தாக உள்ள கோட்டிலிருந்து ஒளிக்கற்றையின் கோணம் «\theta» என்க. அந்தச் செங்குத்தின் அடியிலிருந்து கரையோரக் குறியுள்ள தொலைவு «x» என்க.',
              r'x=5\tan\theta',r'\left|\dfrac{d\theta}{dt}\right|=\dfrac{2\pi}{10}'),
            b('Differentiate and evaluate at the observed angle.',
              'வகையிட்டு, கொடுத்த கோணத்தில் மதிப்பிடுக.',
              r'\dfrac{dx}{dt}=5\sec^2\theta\dfrac{d\theta}{dt}',r'\sec^2\theta=2'),
        ],[
            b('The angle to the perpendicular is complementary to the angle to the shore. At the stated forty-five degrees both angles have the same size. Shoreline speed is the magnitude of the signed derivative, irrespective of the rotation direction.',
              'செங்குத்துடன் உள்ள கோணமும் கரையுடன் உள்ள கோணமும் நிரப்புக் கோணங்கள். கொடுத்த 45 பாகையில் இரு கோணங்களின் அளவும் ஒன்றே. சுழலும் திசை எதுவானாலும் கரையோர வேகம் குறியுள்ள வகைக்கெழுவின் தனிமதிப்பு.'),
        ],b('The beam moves at 2π kilometres per second along the shore.',
             'ஒளிக்கற்றை கரையோரத்தில் வினாடிக்கு 2π கிலோமீட்டர் வேகத்தில் நகர்கிறது.'),
          figure={'src':'beacon-related-rates.svg',
                  'alt': pair('A right triangle has perpendicular leg 5 km, shoreline leg x and angle theta at the beacon.',
                              'செங்கோண முக்கோணத்தில் கரைக்குச் செங்குத்தான பக்கம் 5 கி.மீ., கரையோரப் பக்கம் x; விளக்கில் உள்ள கோணம் θ.'),
                  'caption': b('The fixed perpendicular is adjacent to θ. The shoreline distance x is opposite it.',
                               'மாறாத செங்குத்துத் தொலைவு θ-க்கு அடுத்துள்ள பக்கம்; கரையோரத் தொலைவு x எதிர்ப்பக்கம்.')}),
        q('8',[
            b(r'The water forms a smaller cone. Let «h» be depth and «r» be the radius at the water surface. The two cone cross sections are similar.',
              r'நீர் சிறிய கூம்பை உருவாக்குகிறது. ஆழம் «h», நீர்மட்ட ஆரம் «r» என்க. இரு கூம்புகளின் குறுக்கு வெட்டுகளும் வடிவொத்தவை.',
              r'\dfrac{r}{h}=\dfrac5{12}',r'V=\dfrac13\pi r^2 h=\dfrac{25\pi}{432}h^3'),
            b('Differentiate in time before substituting the given depth.',
              'கொடுத்த ஆழத்தைப் பிரதியிடும் முன் நேரத்தைப் பொறுத்து வகையிடுக.',
              r'\dfrac{dV}{dt}=\dfrac{25\pi}{144}h^2\dfrac{dh}{dt}',
              r'10=\dfrac{100\pi}{9}\dfrac{dh}{dt}'),
        ],[
            b('The radius and depth grow together, so first replace the radius by its constant multiple of the depth. Substituting 8 too early would turn the variable depth into a constant and lose the derivative.',
              'ஆரமும் ஆழமும் சேர்ந்து அதிகரிக்கின்றன. முதலில் ஆரத்தை ஆழத்தின் மாறாத மடங்காக எழுதுக. 8-ஐ முன்னரே பிரதியிட்டால் மாறும் ஆழம் மாறிலியாகிவிடும்; அதன் வகைக்கெழு கிடைக்காது.'),
        ],b('The depth increases at this rate, in metres per minute.',
             'ஆழம் நிமிடத்திற்கு மீட்டரில் இந்த வீதத்தில் அதிகரிக்கிறது.',r'\dfrac9{10\pi}')),
        q('9-i',[
            b(r'Let «x» be the distance of the base from the wall and «y» the height of the top. Use the fixed ladder length.',
              r'அடிப்பக்கம் சுவரிலிருந்து உள்ள தொலைவு «x», உச்சியின் உயரம் «y» என்க. மாறாத ஏணி நீளத்தைப் பயன்படுத்துக.',
              r'x^2+y^2=289',r'x=8\ \Rightarrow\ y=15'),
            b('Differentiate in time and substitute the values.',
              'நேரத்தைப் பொறுத்து வகையிட்டுக் கொடுத்த மதிப்புகளைப் பிரதியிடுக.',
              r'x\dfrac{dx}{dt}+y\dfrac{dy}{dt}=0',r'\dfrac{dy}{dt}=-\dfrac{8\cdot5}{15}'),
        ],[
            b('As the base moves outward the fixed-length ladder has less vertical height. The negative derivative indicates downward motion. The requested downward speed is its magnitude.',
              'அடிப்பக்கம் விலகும்போது மாறாத நீளமுள்ள ஏணியின் செங்குத்து உயரம் குறையும். எதிர்ம வகைக்கெழு கீழ்நோக்கிய இயக்கத்தைக் குறிக்கிறது. கீழ்நோக்கிய வேகம் அதன் தனிமதிப்பு.'),
        ],b('The top descends at this rate, in metres per second.',
             'உச்சி வினாடிக்கு மீட்டரில் இந்த வீதத்தில் கீழிறங்குகிறது.',r'\dfrac83')),
        q('9-ii',[
            b(r'Use «x=8», «y=15», «dx/dt=5» and the signed rate «dy/dt=-8/3». Apply the product rule to the triangle’s area.',
              r'«x=8», «y=15», «dx/dt=5», «dy/dt=-8/3» ஆகியவற்றைப் பயன்படுத்துக. முக்கோணப் பரப்பிற்கு பெருக்கல் விதியைப் பயன்படுத்துக.',
              r'A=\dfrac12xy',
              r'\dfrac{dA}{dt}=\dfrac12\left(x\dfrac{dy}{dt}+y\dfrac{dx}{dt}\right)',
              r'\dfrac{dA}{dt}=\dfrac12\left(-\dfrac{64}3+75\right)'),
        ],[
            b('Increasing the base contributes positively to the rate, while the falling top contributes negatively. The positive contribution is larger at the given instant, so the area grows.',
              'அடிப்பக்கம் அதிகரிப்பதால் பரப்பு வீதத்திற்கு நேர்மப் பங்களிப்பு கிடைக்கிறது. உச்சி இறங்குவதால் எதிர்மப் பங்களிப்பு கிடைக்கிறது. கொடுத்த கணத்தில் நேர்மப் பங்களிப்பு பெரியது; எனவே பரப்பு அதிகரிக்கிறது.'),
        ],b('The area increases at this many square metres per second.',
             'முக்கோணப் பரப்பு வினாடிக்குச் சதுர மீட்டரில் இந்த வீதத்தில் அதிகரிக்கிறது.',r'\dfrac{161}{6}')),
        q('10',[
            b(r'Let «x» be the car’s distance east, «y» the jeep’s distance north and «s» their separation. The roads are perpendicular.',
              r'மகிழுந்தின் கிழக்குத் தொலைவு «x», காவல் வாகனத்தின் வடக்குத் தொலைவு «y», அவற்றின் இடைத்தொலைவு «s» என்க. சாலைகள் செங்குத்தாகச் சந்திக்கின்றன.',
              r's^2=x^2+y^2',r's=\sqrt{0.8^2+0.6^2}=1'),
            b('Differentiate and insert the signed rates.',
              'வகையிட்டு, குறியுள்ள வீதங்களைப் பிரதியிடுக.',
              r's\dfrac{ds}{dt}=x\dfrac{dx}{dt}+y\dfrac{dy}{dt}',
              r'20=0.8\dfrac{dx}{dt}-36'),
        ],[
            b('The jeep heads south towards the intersection, so its distance north decreases at 60 kilometres per hour. That term must be negative. The car moves east, so its positive rate gives its speed.',
              'காவல் வாகனம் சந்திப்பை நோக்கித் தெற்காகச் செல்வதால் அதன் வடக்குத் தொலைவு மணிக்கு 60 கி.மீ. வீதம் குறைகிறது. அந்த உறுப்பு எதிர்மமாக வேண்டும். மகிழுந்து கிழக்காக நகர்வதால் அதன் நேர்ம வீதமே அதன் வேகம்.'),
        ],b('The car’s speed is 70 km/h.','மகிழுந்தின் வேகம் மணிக்கு 70 கி.மீ.')),
    ]
