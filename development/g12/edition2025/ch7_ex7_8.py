"""Bilingual constrained optimization with domains, dimensions and models."""
from functools import partial
from content import block as b, pair, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch7-ex7-8-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1',[
            b(r'Let the first number be «x». The other is «12-x», with «0<x<12». Complete the square in the product.',
              r'முதல் எண் «x» என்க. மற்றது «12-x»; இங்கு «0<x<12». பெருக்கற்பலனை முழு வர்க்கமாக்குக.',
              r'x(12-x)=36-(x-6)^2'),
        ],[
            b('A real square is nonnegative. Therefore subtracting it from 36 gives at most 36, with equality only when the two numbers are both six.',
              'மெய்யெண்ணின் வர்க்கம் குறையெண்ணல்ல. அதை 36-இலிருந்து கழித்தால் அதிகபட்சம் 36. இரு எண்களும் 6 ஆகும்போது மட்டுமே சமத்துவம்.'),
        ],b('The numbers are 6 and 6. The maximum product is 36.',
             'எண்கள் 6, 6. மீப்பெரு பெருக்கற்பலன் 36.')),
        q('2',[
            b(r'Let the first number be «x>0». The other is «20/x». Differentiate their sum.',
              r'முதல் எண் «x>0» என்க. மற்றது «20/x». அவற்றின் கூடுதலை வகையிடுக.',
              r'S=x+\dfrac{20}{x}',r'S^{\prime}=1-\dfrac{20}{x^2}=0'),
        ],[
            b(r'The derivative is negative below «\sqrt{20}» and positive above it. The sum decreases then increases on the whole positive domain, so the stationary point is a global minimum.',
              r'«\sqrt{20}»-க்குக் கீழே வகைக்கெழு எதிர்மம்; மேலே நேர்மம். நேர்மச் சார்பகத்தில் கூடுதல் முதலில் இறங்கிப் பின்னர் ஏறுவதால் நிலைப்புள்ளி மீச்சிறு அறுதி மதிப்பைத் தருகிறது.'),
        ],b('Both numbers have this value.','இரு எண்களுக்கும் ஒரே மதிப்பு.',r'2\sqrt5')),
        q('3',[
            b('Eliminate the second number and complete the square.',
              'இரண்டாம் எண்ணை நீக்கி முழு வர்க்கமாக்குக.',
              r'y=10-x',r'x^2+(10-x)^2=2(x-5)^2+50'),
        ],[
            b('The squared term cannot be negative. It vanishes exactly at five, giving another value of five for the second number.',
              'வர்க்க உறுப்பு எதிர்மமாகாது. 5-இல் மட்டும் அது பூச்சியம். அப்போது இரண்டாம் எண்ணும் 5.'),
        ],b('The minimum is 50, attained when both numbers are 5.',
             'இரு எண்களும் 5 ஆகும்போது மீச்சிறு மதிப்பு 50.')),
        q('4',[
            b(r'The total wire gives «2(x+y)=40». Eliminate the length and express the area.',
              r'மொத்தக் கம்பி நீளத்தால் «2(x+y)=40». ஒரு பக்க நீளத்தை நீக்கிப் பரப்பை எழுதுக.',
              r'A=x(20-x)=100-(x-10)^2'),
        ],[
            b('The squared term subtracts from the maximum possible value. Its zero corresponds to equal sides, both positive and using all the wire.',
              'வர்க்க உறுப்பு மீப்பெரு மதிப்பிலிருந்து கழிகிறது. அது பூச்சியமாகும்போது இரு பக்கங்களும் சமம்; இரண்டும் நேர்மம். கம்பி முழுவதும் பயன்படுகிறது.'),
        ],b('A 10 m by 10 m garden gives the largest area of 100 m².',
             '10 மீ × 10 மீ அளவுள்ள தோட்டத்தின் மீப்பெரு பரப்பு 100 சதுர மீட்டர்.')),
        q('5',[
            b(r'Let «x» be the printed width. The printed height is «24/x». Add two side margins and two vertical margins.',
              r'அச்சுப் பகுதியின் அகலம் «x» என்க. அதன் உயரம் «24/x». இரு பக்க ஓரங்களையும் மேல், கீழ் ஓரங்களையும் சேர்க்கவும்.',
              r'A=(x+2)(24/x+3)',r'A=30+3x+48/x'),
            b('Differentiate and take the positive stationary width.',
              'வகையிட்டு நேர்ம நிலை அகலத்தை எடுக்கவும்.',
              r'A^{\prime}=3-\dfrac{48}{x^2}=0',r'x=4'),
        ],[
            b('Below four the derivative is negative and above four it is positive, so this is a global minimum for positive width. At width four the printed height is six. The page adds two horizontally and three vertically.',
              '4-க்குக் கீழே வகைக்கெழு எதிர்மம்; மேலே நேர்மம். எனவே நேர்ம அகலத்திற்கான மீச்சிறு மதிப்பு இது. அச்சு அகலம் 4-இல் உயரம் 6. பக்க அகலத்திற்கு 2-உம் உயரத்திற்கு 3-உம் கூடும்.'),
        ],b('The page is 6 cm wide and 9 cm high.',
             'பக்கத்தின் அகலம் 6 செ.மீ., உயரம் 9 செ.மீ.')),
        q('6',[
            b(r'Let «x» be the side perpendicular to the river and «y» the side along it. Fence the two sides of length «x» and the opposite side of length «y».',
              r'ஆற்றுக்குச் செங்குத்தான பக்கம் «x», ஆற்றை ஒட்டிய பக்கம் «y» என்க. «x» நீளமுள்ள இரு பக்கங்களுக்கும் எதிரிலுள்ள «y» நீளப் பக்கத்திற்கும் வேலி அமைக்க வேண்டும்.',
              r'xy=180000',r'L=2x+\dfrac{180000}{x}',
              r'L^{\prime}=2-\dfrac{180000}{x^2}=0'),
        ],[
            b('The derivative changes from negative to positive at 300. The area condition gives the remaining side as 600. The river side adds no fencing.',
              '300-இல் வகைக்கெழு எதிர்மத்திலிருந்து நேர்மமாக மாறுகிறது. பரப்பு நிபந்தனையால் எஞ்சிய பக்க நீளம் 600. ஆற்றை ஒட்டிய பக்கத்திற்கு வேலி சேராது.'),
        ],b('Minimum fencing is 1,200 m. Use two 300 m sides and one 600 m side.',
             'குறைந்தபட்ச வேலி 1,200 மீ. இரு 300 மீ பக்கங்களும் ஒரு 600 மீ பக்கமும் தேவை.')),
        q('7',[
            b(r'The rectangle’s diagonal is a diameter of 20 cm. If its sides are «x,y», then use the square of their difference.',
              r'செவ்வகத்தின் மூலைவிட்டம் 20 செ.மீ. விட்டம். பக்கங்கள் «x,y» எனில் அவற்றின் வித்தியாசத்தின் வர்க்கத்தைப் பயன்படுத்துக.',
              r'x^2+y^2=400',r'2xy=400-(x-y)^2\leq400'),
        ],[
            b('A rectangle inscribed in a circle has its centre at the diagonal intersection, which is the circle centre. Equality in the bound gives equal positive sides and therefore the maximum-area square.',
              'வட்டத்தில் உள்ளமையும் செவ்வகத்தின் மூலைவிட்டங்கள் வட்ட மையத்தில் சந்திக்கின்றன. எல்லையில் சமத்துவம் இரு நேர்மப் பக்கங்களும் சமமாகும்போது கிடைக்கும்; அதுவே மீப்பெரு பரப்புள்ள சதுரம்.'),
        ],b('The two side lengths in centimetres are equal to',
             'சென்டிமீட்டரில் இரு பக்க நீளங்களும்',r'10\sqrt2')),
        q('8',[
            b(r'Let «P» be the fixed perimeter and «x,y» the positive side lengths. Their sum is fixed.',
              r'மாறாத சுற்றளவு «P»; நேர்மப் பக்க நீளங்கள் «x,y» என்க. அவற்றின் கூடுதல் மாறாது.',
              r'x+y=\dfrac P2',
              r'xy=\dfrac{(x+y)^2-(x-y)^2}{4}'),
        ],[
            b('The first square in the area expression is fixed. The area is largest when the subtracted square is zero. This requires equal sides and is possible at the stated perimeter.',
              'பரப்புக் கோவையின் முதலாம் வர்க்கம் மாறாது. கழிக்கப்படும் வர்க்கம் பூச்சியமாகும்போது பரப்பு மிகப்பெரியது. பக்கங்கள் சமமாக வேண்டும்; கொடுத்த சுற்றளவில் அது சாத்தியம்.'),
        ],b('A square maximizes the area.','சதுரமே மீப்பெரு பரப்பைக் கொண்டது.',
             r'x=y=\dfrac P4',r'A_{\max}=\dfrac{P^2}{16}')),
        q('9',[
            b(r'Take the semicircle’s centre as origin. The sides of the rectangle are width «2x» and height «y». Its upper corner lies on the circle.',
              r'அரைவட்ட மையத்தை ஆதியாகக் கொள்க. செவ்வகத்தின் அகலம் «2x», உயரம் «y». அதன் மேல் மூலை வட்டத்தின் மீது உள்ளது.',
              r'x^2+y^2=r^2',r'A=2xy=r^2-(x-y)^2'),
        ],[
            b('The two bottom corners lie on the diameter. Three corners on the circular arc would put the rectangle’s centre at the circle centre and put opposite corners on opposite sides of the diameter. The nondegenerate inscribed rectangle therefore has its lower edge on the diameter. Equality in the bound occurs when the half-width equals the height.',
              'கீழ் மூலைகள் இரண்டும் விட்டத்தின் மீது உள்ளன. மூன்று மூலைகள் வட்ட வில்லில் இருந்தால் செவ்வக மையமும் வட்ட மையமும் ஒன்றாகும். அப்போது எதிர் மூலைகள் விட்டத்தின் எதிர்ப்புறங்களில் இருக்கும். ஆகவே சிதைவுறாத உள்ளமைச் செவ்வகத்தின் கீழ்ப்பக்கம் விட்டத்தின் மீது இருக்க வேண்டும். அரை அகலமும் உயரமும் சமமாகும்போது பரப்பு எல்லை அடையும்.'),
        ],b('The width and height in centimetres are',
             'முறையே அகலம், உயரம், சென்டிமீட்டரில்.',r'r\sqrt2,\quad \dfrac r{\sqrt2}'),
          figure={'src':'semicircle-rectangle.svg',
                  'alt':pair('A semicircle contains a rectangle with half-width x and height y. The upper right corner is at distance r from the centre.',
                             'அரைவட்டத்தில் செவ்வகத்தின் அரை அகலம் x, உயரம் y. மேல் வலது மூலை மையத்திலிருந்து r தொலைவில் உள்ளது.'),
                  'caption':b('The radius joins the centre to the upper corner.','ஆரம் மையத்தை மேல் மூலையுடன் இணைக்கிறது.')}),
        q('10',[
            b(r'Use «x» for the square base side and «h» for the height. Count one base and four sides.',
              r'சதுர அடிப்பக்க நீளம் «x», உயரம் «h» என்க. ஓர் அடித்தளத்தையும் நான்கு பக்க முகங்களையும் கணக்கிடுக.',
              r'x^2+4xh=108',r'V=x^2h=\dfrac{108x-x^3}{4}',
              r'V^{\prime}=\dfrac{108-3x^2}{4}=0'),
        ],[
            b(r'For positive dimensions the base side lies between zero and «\sqrt{108}». The derivative changes from positive to negative at six; the degenerate endpoint volumes are zero. Substitute six into the area condition to get the height.',
              r'நேர்மப் பரிமாணங்களுக்கு அடிப்பக்க நீளம் பூச்சியத்திற்கும் «\sqrt{108}»-க்கும் இடையில் உள்ளது. 6-இல் வகைக்கெழு நேர்மத்திலிருந்து எதிர்மமாக மாறுகிறது. சிதைந்த முனைகளில் கன அளவு பூச்சியம். உயரத்தைக் காணப் பரப்பு நிபந்தனையில் 6-ஐப் பிரதியிடுக.'),
        ],b('Use a 6 cm square base and a 3 cm height.',
             '6 செ.மீ. பக்கமுள்ள சதுர அடித்தளத்தையும் 3 செ.மீ. உயரத்தையும் பயன்படுத்துக.')),
        q('11',[
            b('Eliminate height and differentiate on the allowed radius interval.',
              'உயரத்தை நீக்கி அனுமதிக்கப்பட்ட ஆர இடைவெளியில் வகையிடுக.',
              r'h=6-r',r'V=\pi r^2(6-r)',
              r'V^{\prime}=3\pi r(4-r)'),
        ],[
            b('The derivative is positive before radius four and negative afterwards. The volume at radius four and height two is the maximum. If both dimensions must be positive, the volume approaches zero at either endpoint but cannot attain it. A zero dimension makes a degenerate cylinder of volume zero.',
              'ஆரம் 4-க்கு முன் வகைக்கெழு நேர்மம்; பின் எதிர்மம். ஆரம் 4, உயரம் 2 என்ற நிலையில் கன அளவு மீப்பெரியது. இரு பரிமாணங்களும் நேர்மமாக இருக்க வேண்டுமெனில் இரு முனைகளிலும் கன அளவு பூச்சியத்தை அணுகும்; அடையாது. ஒரு பரிமாணம் பூச்சியமானால் சிதைந்த உருளைக்குக் கன அளவு பூச்சியம்.'),
        ],b('Maximum 32π. The infimum is zero. It is a minimum only in the degenerate cases.',
             'மீப்பெரு மதிப்பு 32π. மிகப்பெரிய கீழ் எல்லை பூச்சியம். சிதைந்த நிலைகளில் மட்டுமே அது மீச்சிறு மதிப்பு.')),
        q('12',[
            b(r'Use an upright cylinder with height «h» and radius «r». In an axial section, compare the small triangle above the cylinder with the whole cone.',
              r'உயரம் «h», ஆரம் «r» கொண்ட நேர்நிலை உருளையை எடுத்துக்கொள்க. அச்சு வழிக் குறுக்கு வெட்டில் உருளைக்கு மேலுள்ள சிறு முக்கோணத்தை முழுக் கூம்புடன் ஒப்பிடுக.',
              r'\dfrac ra=\dfrac{b-h}{b}',r'V=\pi a^2h\left(1-\dfrac hb\right)^2'),
            b(r'Put «u=h/b». Differentiate the variable part of the volume.',
              r'«u=h/b» என்க. கன அளவில் மாறும் பகுதியை வகையிடுக.',
              r'\dfrac{d}{du}\bigl[u(1-u)^2\bigr]=(1-u)(1-3u)'),
        ],[
            b(r'At fixed height a larger radius gives a larger volume, so the cylinder can rest on the table with its top rim at the cone’s side. The derivative changes from positive to negative at «u=1/3», while both endpoints have zero volume. There the cylinder has radius «2a/3».',
              r'ஒரே உயரத்தில் பெரிய ஆரம் பெரிய கன அளவைத் தரும். எனவே உருளை மேசையில் அமர்ந்து அதன் மேல் விளிம்பு கூம்பின் பக்கத்தைத் தொடும். «u=1/3»-இல் வகைக்கெழு நேர்மத்திலிருந்து எதிர்மமாக மாறுகிறது. இரு முனைகளிலும் கன அளவு பூச்சியம். அங்கு உருளையின் ஆரம் «2a/3».'),
        ],b('The volume ratio is','கன அளவுகளின் விகிதம்',
             r'\dfrac{4\pi a^2b/27}{\pi a^2b/3}=\dfrac49'),
          figure={'src':'cone-cylinder-optimization.svg',
                  'alt':pair('Axial section showing cone base radius a, cone height b, cylinder height h and cylinder radius r.',
                             'கூம்பின் அடிப்பக்க ஆரம் a, உயரம் b, உருளையின் உயரம் h, ஆரம் r ஆகியவற்றைக் காட்டும் அச்சு வழிக் குறுக்கு வெட்டு.'),
                  'caption':b('The triangles above the table and above the cylinder are similar.',
                              'மேசைக்கு மேலுள்ள முழு முக்கோணமும் உருளைக்கு மேலுள்ள சிறு முக்கோணமும் வடிவொத்தவை.')}),
    ]
