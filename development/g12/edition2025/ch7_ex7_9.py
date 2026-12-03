"""Bilingual asymptotes and curve sketches from exact features."""
from functools import partial
from content import block as b, pair, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch7-ex7-9-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1-i',[
            b('The denominator vanishes at both signs of one and neither zero cancels.',
              'பகுதி 1, −1 இரண்டிலும் பூச்சியமாகிறது. எந்தக் காரணியும் நீங்காது.',
              r'f(x)=1+\dfrac1{x^2-1}'),
        ],[
            b('The uncancelled simple poles give two vertical asymptotes. The fraction after the constant tends to zero at both infinities, giving a horizontal asymptote.',
              'நீங்காத எளிய பகுதி மூலங்கள் இரு செங்குத்துத் தொலைத்தொடுகோடுகளைத் தருகின்றன. மாறிலிக்குப் பின் உள்ள பின்னம் இரு முடிவிலிகளிலும் பூச்சியத்தை அணுகுவதால் கிடைமட்டத் தொலைத்தொடுகோடு கிடைக்கிறது.'),
        ],b('The asymptotes are','தொலைத்தொடுகோடுகள்',r'x=-1,\quad x=1',r'y=1')),
        q('1-ii',[
            b('Divide the numerator by the linear denominator.',
              'தொகுதியை நேரிய பகுதியால் வகுக்கவும்.',
              r'f(x)=x-1+\dfrac1{x+1}'),
        ],[
            b('At minus one the reciprocal term diverges, giving a vertical asymptote. Far from zero that term tends to zero, so the graph approaches the line given by the quotient.',
              '−1-இல் தலைகீழ் உறுப்பு எல்லையின்றிச் செல்வதால் செங்குத்துத் தொலைத்தொடுகோடு கிடைக்கிறது. மிகத் தொலைவில் அது பூச்சியத்தை அணுகும். எனவே வரைபடம் ஈவைச் சமன்பாடாகக் கொண்ட கோட்டை அணுகுகிறது.'),
        ],b('The asymptotes are','தொலைத்தொடுகோடுகள்',r'x=-1',r'y=x-1')),
        q('1-iii',[
            b('The square-root denominator is positive for every real input. For large magnitude of the input, use the absolute value of the input when extracting the square root.',
              'மெய்யெண் உள்ளீடு அனைத்திற்கும் வர்க்கமூலப் பகுதி நேர்மம். பெரிய எண்ணளவுள்ள உள்ளீட்டில் வர்க்கமூலத்திலிருந்து உள்ளீட்டை வெளியெடுக்கும்போது அதன் தனிமதிப்பைப் பயன்படுத்துக.',
              r'f(x)=\dfrac{3(x/|x|)}{\sqrt{1+2/x^2}}\quad(x\ne0)'),
        ],[
            b('The factor inside the square root tends to one. The ratio of the input to its absolute value is one at positive infinity and minus one at negative infinity. There are no finite poles.',
              'வர்க்கமூலத்தின் உள் காரணி 1-ஐ அணுகுகிறது. உள்ளீட்டுக்கும் அதன் தனிமதிப்புக்கும் உள்ள விகிதம் நேர்ம முடிவிலியில் 1; எதிர்ம முடிவிலியில் −1. முடிவுறு உள்ளீடுகளில் பகுதி மறைவதில்லை.'),
        ],b('The horizontal asymptotes are y = 3 on the right and y = −3 on the left.',
             'வலப்புறக் கிடைமட்டத் தொலைத்தொடுகோடு y = 3; இடப்புறத்தில் y = −3.')),
        q('1-iv',[
            b('Divide by the denominator and retain the remainder term.',
              'பகுதியால் வகுத்து மீதி உறுப்பையும் எழுதுக.',
              r'f(x)=x-9+\dfrac{26}{x+3}'),
        ],[
            b('The remainder is nonzero, so the root of the denominator produces a vertical asymptote. The remainder over the denominator tends to zero at both infinities, leaving the oblique line.',
              'மீதி பூச்சியமல்ல; எனவே பகுதியின் மூலம் செங்குத்துத் தொலைத்தொடுகோட்டைத் தருகிறது. மீதிப் பின்னம் இரு முடிவிலிகளிலும் பூச்சியத்தை அணுகுவதால் சாய்வுத் தொலைத்தொடுகோடு கிடைக்கிறது.'),
        ],b('The asymptotes are','தொலைத்தொடுகோடுகள்',r'x=-3',r'y=x-9')),
        q('1-v',[
            b('Factor the denominator and divide using the common linear factor.',
              'பகுதியைக் காரணிப்படுத்தி அதன் நேரிய காரணியால் வகுக்கவும்.',
              r'f(x)=\dfrac{x+8}{3}+\dfrac4{x-2}'),
        ],[
            b('At two the reciprocal term is unbounded. At both infinities it tends to zero, so the remaining line is the oblique asymptote.',
              '2-இல் தலைகீழ் உறுப்பு எல்லையின்றிச் செல்கிறது. இரு முடிவிலிகளிலும் அது பூச்சியத்தை அணுகுவதால் எஞ்சிய கோடு சாய்வுத் தொலைத்தொடுகோடு.'),
        ],b('The asymptotes are','தொலைத்தொடுகோடுகள்',r'x=2',r'y=\dfrac{x+8}{3}')),
        q('2-i',[
            b('Factor for the intercepts, then differentiate twice for turns and curvature.',
              'அச்சுச் சந்திப்புகளுக்குக் காரணிப்படுத்துக. திருப்பங்களையும் வளைவையும் அறிய இருமுறை வகையிடுக.',
              r'y=-\dfrac13(x-1)^2(x+2)',r'y^{\prime}=1-x^2',r'y^{\prime\prime}=-2x'),
        ],[
            b(r'The graph crosses at «x=-2» and touches the axis at the double root «x=1». It decreases before −1, increases between −1 and 1, and decreases after 1. The local minimum is «(-1,-4/3)», the local maximum «(1,0)», and the inflection point «(0,-2/3)».',
              r'«x=-2»-இல் வரைபடம் அச்சைக் கடக்கிறது; இரட்டை மூலம் «x=1»-இல் அச்சைத் தொடுகிறது. −1-க்கு முன் இறங்கும்; −1, 1 இடையே ஏறும்; 1-க்குப் பின் இறங்கும். சிறுமப் புள்ளி «(-1,-4/3)», பெறுமப் புள்ளி «(1,0)», வளைவு மாற்றப் புள்ளி «(0,-2/3)».'),
        ],b('The leading term makes the left end rise and the right end fall.',
             'தலைமை உறுப்பு காரணமாக இடப்புறம் மேலே செல்கிறது; வலப்புறம் கீழே செல்கிறது.'),
          figure={'src':'sketch-cubic.svg',
                  'alt':pair('Cubic crossing at x = −2, local minimum at x = −1 and a local maximum touching the x-axis at x = 1.',
                             'முப்படி வளைவரை x = −2-இல் அச்சைக் கடக்கிறது; x = −1-இல் சிறுமம்; x = 1-இல் அச்சைத் தொடும் பெறுமம்.'),
                  'caption':b('The double root at x = 1 touches the axis.',
                             'இரட்டை மூலம் x = 1-இல் அச்சைத் தொடுகிறது.')}),
        q('2-ii',[
            b('The radicand gives the domain. Differentiate below the right endpoint.',
              'வர்க்கமூலத்திற்குள் உள்ள கோவை சார்பகத்தைத் தருகிறது. வலது முனைக்குக் கீழே வகையிடுக.',
              r'x\leq4',r'y^{\prime}=\dfrac{8-3x}{2\sqrt{4-x}}',r'x_*=\dfrac83'),
        ],[
            b(r'The graph increases to the stationary point and then decreases to the included endpoint «(4,0)». The derivative tends to negative infinity there, giving a vertical endpoint tangent. The second derivative is negative for all «x<4», so the curve is concave down.',
              r'நிலைப்புள்ளிவரை வரைபடம் ஏறி, பின்னர் சேர்க்கப்பட்ட முனை «(4,0)» வரை இறங்குகிறது. அங்கு வகைக்கெழு எதிர்ம முடிவிலியை அணுகுவதால் செங்குத்து முனைத் தொடுகோடு கிடைக்கிறது. எல்லா «x<4»-க்கும் இரண்டாம் வகைக்கெழு எதிர்மம்; எனவே கீழ்நோக்கிக் குழிவு.'),
        ],b('The zeros are 0 and 4. The maximum is',
             'பூச்சியங்கள் 0, 4. மீப்பெரு மதிப்பு',r'y\left(\dfrac83\right)=\dfrac{16}{3\sqrt3}'),
          figure={'src':'sketch-radical.svg',
                  'alt':pair('The curve crosses the origin, rises to its maximum at x = 8/3, and ends at the included point (4, 0).',
                             'வளைவரை ஆதியைக் கடந்து x = 8/3-இல் மீப்பெரு மதிப்பை அடைந்து, சேர்க்கப்பட்ட (4, 0) புள்ளியில் முடிகிறது.'),
                  'caption':b('The right-hand endpoint belongs to the graph.',
                             'வலது முனைப்புள்ளி வரைபடத்தில் அடங்கும்.')}),
        q('2-iii',[
            b('Separate the constant and identify the two poles. Use the derivative to track each branch.',
              'மாறிலியைப் பிரித்து இரு பகுதி மூலங்களையும் காண்க. வகைக்கெழுவால் ஒவ்வொரு கிளையின் ஏற்ற இறக்கத்தைக் காண்க.',
              r'y=1+\dfrac5{x^2-4}',r'y^{\prime}=-\dfrac{10x}{(x^2-4)^2}'),
        ],[
            b(r'The even function is symmetric about the vertical axis. Its outer branches stay above «y=1» and are concave up. The inner branch is concave down and peaks at «(0,-1/4)». It has no horizontal-axis intercept because the numerator is always positive.',
              r'இரட்டைப்படைச் சார்பு செங்குத்து அச்சைப் பொறுத்துச் சமச்சீர். வெளிக் கிளைகள் «y=1»-க்கு மேலாகவும் மேல்நோக்கிக் குழிவுடனும் உள்ளன. உட்கிளை கீழ்நோக்கிக் குழிவுடையது; அதன் பெறுமப் புள்ளி «(0,-1/4)». தொகுதி எப்போதும் நேர்மம் என்பதால் கிடைமட்ட அச்சை வெட்டாது.'),
        ],b('Vertical asymptotes at both signs of two. Horizontal asymptote at one.',
             '2, −2 ஆகியவற்றில் செங்குத்துத் தொலைத்தொடுகோடுகள். y = 1 கிடைமட்டத் தொலைத்தொடுகோடு.',
             r'x=\pm2,\quad y=1'),
          figure={'src':'sketch-rational.svg',
                  'alt':pair('Three branches separated by dashed vertical asymptotes at minus two and two, with a dashed horizontal line at y = 1.',
                             'x = −2, x = 2 என்ற இடைவெளியிட்ட செங்குத்துத் தொலைத்தொடுகோடுகளால் மூன்று கிளைகள் பிரிகின்றன. y = 1 இடைவெளியிட்ட கிடைமட்டக் கோடு.'),
                  'caption':b('The dashed lines are asymptotes.',
                             'இடைவெளியிட்ட கோடுகள் தொலைத்தொடுகோடுகள்.')}),
        q('2-iv',[
            b('The exponential is positive, so the function always lies between zero and one. Write the first and second derivatives in terms of the function.',
              'அடுக்குக்குறிச் சார்பு நேர்மம். எனவே சார்பு மதிப்பு பூச்சியத்திற்கும் ஒன்றுக்கும் இடையில் உள்ளது. முதல் மற்றும் இரண்டாம் வகைக்கெழுக்களைச் சார்பின் மதிப்பு மூலம் எழுதுக.',
              r'y^{\prime}=y(1-y)>0',
              r'y^{\prime\prime}=y(1-y)(1-2y)'),
        ],[
            b(r'The graph rises everywhere. Below «y=1/2» it is concave up, and above that value it is concave down. The inflection point is «(0,1/2)». At negative infinity the function tends to zero; at positive infinity it tends to one.',
              r'வரைபடம் எங்கும் ஏறுகிறது. «y=1/2»-க்குக் கீழே மேல்நோக்கிக் குழிவு; அதற்கு மேலே கீழ்நோக்கிக் குழிவு. வளைவு மாற்றப் புள்ளி «(0,1/2)». எதிர்ம முடிவிலியில் மதிப்பு பூச்சியத்தையும் நேர்ம முடிவிலியில் 1-ஐயும் அணுகுகிறது.'),
        ],b('A rising S-shaped curve with horizontal asymptotes at zero and one.',
             'பூச்சியம், ஒன்று ஆகிய உயரங்களில் கிடைமட்டத் தொலைத்தொடுகோடுகளுள்ள ஏறும் வளைவரை.',
             r'y=0,\quad y=1'),
          figure={'src':'sketch-logistic.svg',
                  'alt':pair('The increasing curve approaches y = 0 on the left and y = 1 on the right. It changes concavity at (0, 1/2).',
                             'ஏறும் வளைவரை இடப்புறத்தில் y = 0-ஐயும் வலப்புறத்தில் y = 1-ஐயும் அணுகுகிறது. (0, 1/2)-இல் குழிவை மாற்றுகிறது.'),
                  'caption':b('The slope is positive across the entire graph.',
                             'வரைபடம் முழுவதும் சாய்வு நேர்மம்.')}),
    ]
