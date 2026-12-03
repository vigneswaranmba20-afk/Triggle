"""Bilingual coordinate and vector equations of lines in space."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch6-ex6-4-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1',[
            b(r'Read the given point vector as «\mathbf p=(4,3,-7)» and direction vector as «\mathbf d=(2,-6,7)».',
              r'கொடுத்த புள்ளியின் நிலைவெக்டர் «\mathbf p=(4,3,-7)». திசை வெக்டர் «\mathbf d=(2,-6,7)».',
              r'\mathbf r-\mathbf p=t\mathbf d,\quad t\in\mathbb R'),
        ],[
            b(r'The cross product vanishes exactly when the displacement is a scalar multiple of the nonzero direction «\mathbf d». The zero multiple includes the given point. Alternatively, equate the three coordinate ratios to the same parameter.',
              r'இடப்பெயர்ச்சி பூச்சியமற்ற «\mathbf d» திசை வெக்டரின் திசையிலி மடங்காக இருந்தால் மட்டுமே வெக்டர் பெருக்கல் பூச்சியம். பூச்சிய மடங்கு கொடுத்த புள்ளியைச் சேர்க்கிறது. மாற்றாக, மூன்று ஆய விகிதங்களையும் ஒரே துணையலகிற்குச் சமப்படுத்தலாம்.'),
        ],b('Vector form and Cartesian form.',
             'வெக்டர் வடிவமும் கார்டீசியன் வடிவமும்.',
             r'(\mathbf r-(4,3,-7))\times(2,-6,7)=\mathbf 0',
             r'\dfrac{x-4}{2}=\dfrac{y-3}{-6}=\dfrac{z+7}{7}')),
        q('2',[
            b('Set each displayed fraction equal to the same parameter and solve for the coordinates.',
              'கொடுத்த மூன்று பின்னங்களையும் ஒரே துணையலகிற்குச் சமப்படுத்தி ஆயங்களைக் காண்க.',
              r'x=1-4t,\quad y=-3+5t',r'z=8-6t'),
            b('Use the same direction vector through the new point.',
              'புதிய புள்ளி வழியாக அதே திசை வெக்டரைப் பயன்படுத்துக.',
              r'\mathbf d=(-4,5,-6)'),
        ],[
            b(r'The numerator «8-z» reverses the vertical sign. Carrying over the positive denominator without changing the numerator would change the direction. Reversing all three direction coefficients together would preserve the line.',
              r'«8-z» என்ற தொகுதியால் செங்குத்துக் கூறின் குறி எதிர்மமாகிறது. தொகுதியை மாற்றிய பின்பும் மிகைப் பகுதியை வைத்திருந்தால் திசை மாறிவிடும். மூன்று திசைக் கூறுகளின் குறிகளையும் ஒன்றாக மாற்றினால் அதே கோடு கிடைக்கும்.'),
        ],b('Vector form and Cartesian form.',
             'வெக்டர் வடிவமும் கார்டீசியன் வடிவமும்.',
             r'\mathbf r=(-2,3,4)+s(-4,5,-6)',
             r'\dfrac{x+2}{-4}=\dfrac{y-3}{5}=\dfrac{z-4}{-6}')),
        q('3',[
            b('Subtract the two position vectors for the direction and write the coordinates along the line.',
              'இரு நிலைவெக்டர்களைக் கழித்துத் திசையைக் காண்க. கோட்டின் புள்ளிகளுக்கான ஆயங்களை எழுதுக.',
              r'(x,y,z)=(6+2t,\ 7-3t,\ 4+5t)'),
            b(r'For the «xz» plane set «y=0». For the «yz» plane set «x=0».',
              r'«xz» தளத்திற்கு «y=0» என்க. «yz» தளத்திற்கு «x=0» என்க.',
              r't_{xz}=\dfrac73,\qquad t_{yz}=-3'),
        ],[
            b('A coordinate plane has zero coordinate in the missing direction. Use the resulting parameter in all three coordinates. The negative parameter is valid because the task concerns the whole line.',
              'ஓர் ஆயத்தளத்தில் இடம்பெறாத ஆயத்தின் மதிப்பு பூச்சியம். கிடைத்த துணையலகை மூன்று ஆயங்களிலும் பிரதியிடுக. முழுக் கோட்டைக் கருதுவதால் எதிர்மத் துணையலகும் செல்லும்.'),
        ],b(r'Intersections with the «xz» and «yz» planes, respectively.',
             r'முறையே «xz», «yz» தளங்களுடனான சந்திப்புகள்.',
             r'\left(\dfrac{32}{3},0,\dfrac{47}{3}\right)',r'(0,16,-11)')),
        q('4',[
            b('Subtract the first point from the second and find the length of that direction vector.',
              'இரண்டாம் புள்ளியிலிருந்து முதலாம் புள்ளியைக் கழித்துக் கிடைக்கும் திசை வெக்டரின் நீளத்தைக் காண்க.',
              r'\mathbf d=(2,3,6)',r'|\mathbf d|=\sqrt{4+9+36}=7'),
        ],[
            b('Divide by the length to obtain the unit direction and its three direction cosines. The line equations use the original direction vector and either given point. The opposite orientation has all three direction cosines negated.',
              'திசை வெக்டரை அதன் நீளத்தால் வகுத்தால் அலகு திசையும் மூன்று திசைக்கொசைன்களும் கிடைக்கும். கோட்டுச் சமன்பாடுகளுக்கு தொடக்கத் திசை வெக்டரையும் கொடுத்த புள்ளிகளில் ஒன்றையும் பயன்படுத்தலாம். எதிர்த்திசையில் மூன்று திசைக்கொசைன்களின் குறிகளும் மாறும்.'),
        ],b('Direction cosines, vector form and Cartesian form.',
             'முறையே திசைக்கொசைன்கள், வெக்டர் வடிவம், கார்டீசியன் வடிவம்.',
             r'\left(\dfrac27,\dfrac37,\dfrac67\right)',r'\mathbf r=(5,6,7)+t(2,3,6)',
             r'\dfrac{x-5}{2}=\dfrac{y-6}{3}=\dfrac{z-7}{6}')),
        q('5-i',[
            b('Read the directions from the parameter coefficients.',
              'துணையலகின் கெழுக்களிலிருந்து திசைகளைப் பெறுக.',
              r'\mathbf u=(1,2,-2)',r'\mathbf v=(-1,-2,2)=-\mathbf u'),
        ],[
            b('The directions point oppositely, but a line has no preferred orientation. Reversing one direction gives the same unit direction for both. The smaller angle is zero, so no acute angle occurs in this case.',
              'வெக்டர்கள் எதிர்த்திசைகளில் உள்ளன. ஒரு கோட்டுக்கு ஒரே திசை என்று கட்டாயம் இல்லை. ஒரு திசையை மாற்றினால் இரு கோடுகளுக்கும் ஒரே அலகுத் திசை கிடைக்கும். சிறிய கோணம் பூச்சியம்; இங்கு குறுங்கோணம் இல்லை.'),
        ],b('The lines are parallel and the angle is zero.',
             'கோடுகள் இணையானவை; கோணம் பூச்சியம்.',r'\theta=0')),
        q('5-ii',[
            b('Use the denominators of the Cartesian form and the parameter coefficients of the vector form as the two direction vectors.',
              'கார்டீசியன் வடிவத்தின் பகுதிகளையும் வெக்டர் வடிவத்தின் துணையலகுக் கெழுக்களையும் இரு திசை வெக்டர்களாகப் பயன்படுத்துக.',
              r'\mathbf u=(3,4,5)',r'\mathbf v=(2,1,1)'),
            b('Divide the absolute scalar product by the product of the lengths.',
              'திசையிலிப் பெருக்கலின் தனிமதிப்பை வெக்டர் நீளங்களின் பெருக்கற்பலனால் வகுக்கவும்.',
              r'\cos\theta=\dfrac{15}{\sqrt{50}\sqrt6}=\dfrac{\sqrt3}{2}'),
        ],[
            b('The absolute value returns the smaller angle even if the chosen directions make an obtuse angle. The constant position vectors do not affect this angle.',
              'தேர்ந்தெடுத்த வெக்டர்கள் விரிகோணத்தை அமைத்தாலும் தனிமதிப்பு சிறிய கோணத்தைக் கொடுக்கும். மாறாத நிலைவெக்டர்களால் இக்கோணம் மாறாது.'),
        ],b('The angle is','கோணம்',r'\theta=\dfrac\pi6=30^\circ')),
        q('5-iii',[
            b('Set each chain of equalities to one parameter. The two direction vectors can be scaled to integers.',
              'ஒவ்வொரு தொடர் சமனியையும் ஒரு துணையலகிற்குச் சமப்படுத்துக. இரு திசை வெக்டர்களையும் முழு எண் கூறுகளுக்கு மாற்றலாம்.',
              r'\mathbf u=(3,2,-6)',r'\mathbf v=(2,-12,-3)',
              r'\mathbf u\cdot\mathbf v=6-24+18=0'),
        ],[
            b('The scalar product is zero and neither vector is zero, so the directions are perpendicular. Both lines pass through the origin. The angle is a right angle, even though the wording asks for an acute angle.',
              'திசையிலிப் பெருக்கல் பூச்சியம்; இரு வெக்டர்களும் பூச்சியமற்றவை. எனவே திசைகள் செங்குத்தானவை. இரு கோடுகளும் ஆதி வழியாகச் செல்கின்றன. வினாவில் குறுங்கோணம் கேட்டிருந்தாலும் இங்கு கிடைப்பது செங்கோணம்.'),
        ],b('The angle is','கோணம்',r'\theta=\dfrac\pi2=90^\circ')),
        q('6',[
            b(r'Use the two vectors starting at «B».',
              r'«B»-இலிருந்து தொடங்கும் இரு வெக்டர்களையும் பயன்படுத்துக.',
              r'\overrightarrow{BA}=(1,2,-2)',r'\overrightarrow{BC}=(-2,2,1)',
              r'\overrightarrow{BA}\cdot\overrightarrow{BC}=-2+4-2=0'),
        ],[
            b('The middle letter names the vertex of the angle. Both sides must be represented by vectors pointing away from that vertex. The zero scalar product establishes a right angle.',
              'கோணத்தின் நடுவிலுள்ள எழுத்து அதன் முனையைக் குறிக்கிறது. இரண்டு பக்க வெக்டர்களும் அங்கிருந்து தொடங்க வேண்டும். திசையிலிப் பெருக்கல் பூச்சியம் என்பதால் செங்கோணம் கிடைக்கிறது.'),
        ],b('The triangle has a right angle at B.','முக்கோணத்தில் B-இல் செங்கோணம் உள்ளது.',r'\angle ABC=90^\circ')),
        q('7',[
            b('Subtract endpoints to get the two direction vectors.',
              'முனைப்புள்ளிகளின் ஆயங்களைக் கழித்து இரு திசை வெக்டர்களையும் காண்க.',
              r'\mathbf u=(a-3,3,-5)',r'\mathbf v=(5,1,-b-1)'),
            b('Their second components show that the first vector is three times the second.',
              'இரண்டாம் கூறுகளிலிருந்து முதல் வெக்டர் இரண்டாமதன் மூன்று மடங்கு எனத் தெரிகிறது.',
              r'a-3=15',r'-5=3(-b-1)'),
        ],[
            b('Parallel lines require proportional direction vectors with one common scale for all coordinates. Since the second components are nonzero, they give that scale directly.',
              'இணைகோடுகளின் திசை வெக்டர்களில் எல்லாக் கூறுகளுக்கும் ஒரே விகிதம் தேவை. இரண்டாம் கூறுகள் பூச்சியமற்றவை என்பதால் அவற்றிலிருந்தே விகிதம் நேரடியாகக் கிடைக்கிறது.'),
        ],b('The values are','மதிப்புகள்',r'a=18,\quad b=\dfrac23')),
        q('8',[
            b('Solve the ratio equalities for the coordinates to read the direction vectors. Set their scalar product to zero.',
              'ஆய விகிதச் சமனிகளைத் தீர்த்துத் திசை வெக்டர்களைக் காண்க. அவற்றின் திசையிலிப் பெருக்கலைப் பூச்சியமாக்குக.',
              r'\mathbf u=(5m+2,-5,1)',r'\mathbf v=(1,2m,3)',
              r'\mathbf u\cdot\mathbf v=5-5m=0'),
        ],[
            b(r'At «m=1» the displayed denominators are nonzero. If perpendicular lines are required to intersect, there is a further check: equating the first and third coordinates gives «t=-3/4» for the first line and «s=-1/4» for the second. Their remaining coordinates are «23/4» and «-1», so they are skew.',
              r'«m=1»-இல் கொடுத்த பகுதிகள் பூச்சியமல்ல. செங்குத்துக் கோடுகள் சந்திக்க வேண்டும் என்ற பொருளில் கூடுதலாகச் சரிபார்க்க வேண்டும். முதல், மூன்றாம் ஆயங்களைச் சமப்படுத்தினால் முதல் கோட்டுக்கு «t=-3/4», இரண்டாம் கோட்டுக்கு «s=-1/4». மீதமுள்ள ஆயங்கள் «23/4», «-1» என்பதால் அவை வெட்டாக் கோடுகள்.'),
        ],b('The directions are orthogonal at this value. No value gives intersecting perpendicular lines.',
             'இந்த மதிப்பில் திசைகள் செங்குத்தானவை. சந்தித்துச் செங்குத்தாக இருக்கும் கோடுகளை எந்த மதிப்பும் தராது.',r'm=1')),
        q('9',[
            b('Subtract the first point from each of the other two points.',
              'மற்ற இரு புள்ளிகளிலிருந்தும் முதற்புள்ளியைக் கழிக்கவும்.',
              r'\overrightarrow{AB}=(-3,1,1)',r'\overrightarrow{AC}=(6,-2,-2)',
              r'\overrightarrow{AC}=-2\overrightarrow{AB}'),
        ],[
            b('The difference vectors both begin at the first point. They are nonzero scalar multiples of one another, so both other points lie on the same line through the first point.',
              'வித்தியாச வெக்டர்கள் இரண்டும் முதற்புள்ளியில் தொடங்குகின்றன. ஒன்று மற்றொன்றின் பூச்சியமற்ற எண்ணால் பெருக்கப்பட்ட வடிவம். எனவே மற்ற இரு புள்ளிகளும் முதற்புள்ளி வழிச் செல்லும் ஒரே கோட்டில் அமைகின்றன.'),
        ],b('The three points are collinear.','மூன்றும் ஒரு கோடமைப் புள்ளிகள்.')),
    ]
