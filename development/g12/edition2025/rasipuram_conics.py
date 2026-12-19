"""Detailed working for 2025 Grade 12 Exercises 5.1–5.5.

The step numbers refer to the original bilingual solution, before insertions.
The check strings document independent editorial checks, outside the reader.
"""


def contribute(add):
    circles(add)
    parabola(add)
    central_conics(add)
    classification(add)
    contact(add)
    applications(add)


def circles(add):
    add('5.1/1', 2, '2 6 12 13 21 22 33',
        'For a centre «(h,k)», subtract its coordinates before squaring. The upper centre gives the minus sign, the lower centre the plus sign.',
        'மையம் «(h,k)» எனில் அதன் ஆயங்களைக் கழித்த பின்பு வர்க்கப்படுத்துக. மேலுள்ள மையத்திற்குக் கழித்தல் குறியும் கீழுள்ள மையத்திற்குக் கூட்டல் குறியும் வரும்.',
        r'(x-h)^2+(y-k)^2=r^2',
        r'x^2+(y\mp5)^2=5^2',
        r'x^2+y^2\mp2(5)y+25=25', replace=1,
        check='Setting y=0 gives x²=0 for both equations, hence the only contact is the origin.')
    add('5.1/2', 1, '2 6 11 13 16',
        'Let «(h,k)» be the centre. Use the two coordinate differences as the legs of a right triangle. Subtracting a negative ordinate adds its magnitude.',
        'மையம் «(h,k)» என்க. ஆயங்களின் வேறுபாடுகள் செங்கோண முக்கோணத்தின் இரு பக்கங்களைத் தரும். எதிர்மமான இரண்டாம் ஆயத்தைக் கழிப்பதால் அதன் தனிமதிப்பு கூடும்.',
        r'r^2=(x-h)^2+(y-k)^2', r'3-2=1,\quad 6-(-1)=7',
        r'r^2=1^2+7^2=1+49=50', replace=1,
        check='The squared separation of (2,−1) and (3,6) is 1+49=50.')
    add('5.1/3', 1, '5 21 22 24 33 35',
        'The centre is one radius from each axis. A circle tangent to both axes cannot cross either. Both coordinates of the given point are negative, so both centre coordinates must be negative too.',
        'மையத்திலிருந்து ஒவ்வோர் அச்சுக்கும் உள்ள தொலைவு ஓர் ஆரம். இரு அச்சுகளையும் தொடும் வட்டம் அவற்றைக் கடக்காது. கொடுத்த புள்ளியின் இரு ஆயங்களும் எதிர்மம் என்பதால் மையத்தின் இரு ஆயங்களும் எதிர்மம்.',
        r'|h|=|k|=r,\quad h<0,\quad k<0',
        check='For r=2 and 10 the squared separations are 4 and 36+64=100. Both centres are exactly r from each axis.')
    add('5.1/3', 2, '6 11 12 15',
        'Set the squared distance equal to the squared radius. After subtracting «r^2», seek two numbers whose sum is «-12» and product is «20».',
        'தொலைவின் வர்க்கத்தை ஆரத்தின் வர்க்கத்திற்குச் சமப்படுத்துக. «r^2» ஐக் கழித்த பின் கூடுதல் «-12», பெருக்கற்பலன் «20» ஆக உள்ள இரு எண்களைக் காண்க.',
        r'(r-4)^2+(r-2)^2=r^2',
        r'\begin{aligned}r^2-8r+16&\\{}+r^2-4r+4&=r^2\end{aligned}',
        r'r^2-12r+20=0', r'(-2)+(-10)=-12,\quad (-2)(-10)=20',
        r'(r-2)(r-10)=0', replace=2)
    add('5.1/3', 3, '6 12 21',
        'Each radius fixes a different centre. Expand once and then use each value.',
        'ஒவ்வோர் ஆரத்திற்கும் வெவ்வேறு மையம் கிடைக்கும். ஒருமுறை விரித்த பின் இரு மதிப்புகளையும் தனித்தனியே பிரதியிடுக.',
        r'(x+r)^2+(y+r)^2=r^2', r'x^2+y^2+2r(x+y)+r^2=0',
        r'r=2:\ (2r,r^2)=(4,4)', r'r=10:\ (2r,r^2)=(20,100)')
    add('5.1/4', 1, '6 11 12 13 24',
        'Isolate «y» in the second line and substitute in the first. Distribute «-2» to both terms. The nonzero coefficient of «x» gives a unique intersection.',
        'இரண்டாம் சமன்பாட்டில் «y» ஐத் தனிமைப்படுத்தி முதலில் பிரதியிடுக. இரு உறுப்புகளையும் «-2» ஆல் பெருக்குக. «x» இன் கெழு பூச்சியமில்லை என்பதால் ஒரே வெட்டுப்புள்ளி கிடைக்கும்.',
        r'y=27-4x', r'3x-2(27-4x)-1=0',
        r'3x-54+8x-1=0', r'11x=55\Rightarrow x=5', r'y=27-4(5)=7', replace=2,
        check='(5,7) gives 15−14=1 and 20+7=27. The offsets 3 and 4 give radius 5.')
    add('5.1/4', 2, '2 6 33',
        'Every point on the circle is the same distance from «(2,3)» as this intersection.',
        'வெட்டுப்புள்ளியும் வட்டத்தின் மீதுள்ள எந்தப் புள்ளியும் «(2,3)» இலிருந்து ஒரே தொலைவில் உள்ளன.',
        r'(x-2)^2+(y-3)^2=r^2')
    add('5.1/5', 1, '2 6 11 13 16',
        'Take the midpoint coordinate by coordinate. Subtract the same endpoint in both differences when finding the diameter.',
        'ஒவ்வோர் ஆயத்திற்கும் சராசரி கண்டு நடுப்புள்ளியைப் பெறுக. விட்ட நீளம் காண இரு வேறுபாடுகளிலும் ஒரே முனைப்புள்ளியின் ஆயங்களைக் கழிக்க.',
        r'h=\dfrac{3+2}2,\quad k=\dfrac{4+(-7)}2',
        r'3-2=1,\quad4-(-7)=11',
        check='At (2,−7) the polynomial gives 4+49−10−21−22=0. The two endpoint offsets at the midpoint are opposites.')
    add('5.1/5', 2, '6 12 13',
        'The cross terms of the two squares give the linear terms. Move the squared radius to the left and combine constants.',
        'இரு வர்க்கங்களின் இருமடங்குப் பெருக்கல் உறுப்புகள் நேரியல் உறுப்புகளைத் தருகின்றன. ஆரத்தின் வர்க்கத்தை இடப்பக்கம் கொண்டு வந்து மாறிலிகளைச் சேர்க்க.',
        r'\left(x-\dfrac52\right)^2+\left(y+\dfrac32\right)^2=\dfrac{61}2',
        r'-2x\cdot\dfrac52=-5x,\quad 2y\cdot\dfrac32=3y',
        r'\dfrac{25+9-122}{4}=-22')
    add('5.1/6', 1, '12 14 24 33',
        'The horizontal chord has midpoint «(0,0)», so its perpendicular bisector is «x=0». Write the centre as «(0,k)». Cancel the identical terms on the two sides.',
        'கிடைமட்ட நாணின் நடுப்புள்ளி «(0,0)». எனவே அதன் செங்குத்து இருசமவெட்டி «x=0». மையம் «(0,k)» என்க. இருபுறமும் உள்ள ஒரே மாதிரியான உறுப்புகளைக் கழிக்க.',
        r'(1-0)^2+(0-k)^2=(1-k)^2',
        r'1+k^2=1-2k+k^2', r'0=-2k\Rightarrow k=0', replace=1,
        check='The third point is off the chord, so the circle is unique. Every given point has squared norm 1.')
    add('5.1/7', 1, '6 11 14 33',
        'The opposite «y» terms cancel in the sum. Use the first line to recover the second coordinate.',
        'கூட்டும்போது எதிர்க்குறிகளுடன் உள்ள «y» உறுப்புகள் நீங்கும். முதல் கோட்டின் சமன்பாட்டிலிருந்து இரண்டாம் ஆயத்தைக் காண்க.',
        r'(x+y)+(x-y)=5+1', r'2x=6\Rightarrow x=3', r'y=5-3=2', replace=1,
        check='(3,2) is the unique common point and a radius of 3 gives area 9π.')
    add('5.1/8', 1, '2 5 6 19 21 33',
        'The circle has centre «(0,0)» and radius «4». For a line «Ax+By+C=0», divide the absolute value at the origin by the length of its nonzero normal.',
        'வட்டத்தின் மையம் «(0,0)», ஆரம் «4». «Ax+By+C=0» என்ற கோட்டிற்கு ஆதிப்புள்ளியில் கிடைக்கும் தனிமதிப்பைக் கோட்டின் பூச்சியமற்ற செங்குத்து வெக்டரின் நீளத்தால் வகுக்க.',
        r'd=\dfrac{|C|}{\sqrt{A^2+B^2}}', r'2\sqrt2\,x-y+c=0', r'\sqrt{8+1}=3>0',
        check='Substitution into the circle gives a quadratic with discriminant 576−4c², zero precisely at ±12.')
    add('5.1/8', 2, '11 21',
        'Both signs are possible because the distance is unsigned.',
        'தொலைவுக்குத் திசை இல்லாததால் இரு குறிகளும் பொருந்தும்.',
        r'\dfrac{|c|}3=4\Rightarrow |c|=3(4)=12',
        r'c=\pm12', replace=1)
    add('5.1/9', 1, '5 12 24 30 33',
        'Add the squares of half the linear coefficients on both sides. Check that the given point satisfies the circle before finding the tangent.',
        'நேரியல் கெழுக்களின் பாதியை வர்க்கப்படுத்தி இருபுறமும் கூட்டுக. தொடுகோடு காணும் முன் கொடுத்த புள்ளி வட்டத்தின் மீதுள்ளதா எனச் சரிபார்க்க.',
        r'x^2-6x+y^2+6y=8',
        r'\begin{aligned}(x-3)^2+(y+3)^2&=8+9+9\\&=26\end{aligned}',
        r'(2-3)^2+(2+3)^2=1+25=26', replace=1,
        check='Both lines pass through (2,2). The normal contains (3,−3) and the tangent direction (5,1) is perpendicular to (−1,5).')
    add('5.1/9', 2, '2 6 13 19',
        'From centre to contact, the horizontal and vertical changes are both nonzero. Thus both slopes exist and the normal slope is nonzero.',
        'மையத்திலிருந்து தொடுபுள்ளி வரையிலான கிடைமட்ட, செங்குத்து மாற்றங்கள் இரண்டும் பூச்சியமல்ல. எனவே இரு சாய்வுகளும் வரையறுக்கப்பட்டுள்ளன. செங்கோட்டின் சாய்வும் பூச்சியமல்ல.',
        r'm_{\rm n}=\dfrac{\Delta y}{\Delta x}=\dfrac{2-(-3)}{2-3}=\dfrac5{-1}',
        r'm_{\rm t}=-\dfrac1{m_{\rm n}}=-\dfrac1{-5}')
    add('5.1/9', 3, '2 6 12',
        'For either line through the contact use «y-y_1=m(x-x_1)». Clear the fraction in the first line.',
        'தொடுபுள்ளி வழிச் செல்லும் இரு கோடுகளுக்கும் «y-y_1=m(x-x_1)» ஐப் பயன்படுத்துக. முதல் சமன்பாட்டில் பின்னத்தை நீக்குக.',
        r'5(y-2)=x-2', r'y-2=-5(x-2)')
    add('5.1/10', 1, '6 11 13 33 36',
        'Call the left side «F». Completing the squares makes it squared distance from the centre minus squared radius. Keep the signs of both coordinates in the linear terms.',
        'இடப்பக்கத்தை «F» என்க. முழு வர்க்கமாக்கினால் மையத்திலிருந்து உள்ள தொலைவின் வர்க்கத்திற்கும் ஆரத்தின் வர்க்கத்திற்கும் உள்ள வேறுபாடு கிடைக்கும். நேரியல் உறுப்புகளில் ஆயங்களின் குறிகளைக் கவனிக்கவும்.',
        r'F=(x-\tfrac52)^2+(y+1)^2-\tfrac{49}4',
        r'\begin{aligned}F(-2,1)&=4+1+10+2-5\\&=12\end{aligned}',
        r'F(0,0)=0+0-0+0-5=-5',
        r'\begin{aligned}F(-4,-3)&=16+9+20-6-5\\&=34\end{aligned}', replace=3,
        check='Squared distances in quarters are 97/4, 29/4, 185/4. Relative to 49/4 the differences are 12, −5, 34.')
    add('5.1/11-i', 1, '2 13 20 33 36',
        'Read the centre from the two coordinate differences. A zero radius is allowed as a limiting case.',
        'ஆய வேறுபாடுகளிலிருந்து மையத்தைக் காண்க. எல்லை நிலையில் ஆரம் பூச்சியமாக இருக்கலாம்.',
        r'(x-h)^2+(y-k)^2=r^2', r'(x-0)^2+(y-(-2))^2=0',
        check='Nonnegative real squares have zero sum exactly when x=0 and y=−2.')
    for part, x_terms, y_terms, total, proof in (
        ('ii', r'x^2+6x+3^2=(x+3)^2', r'y^2-4y+(-2)^2=(y-2)^2',
         r'r^2=-4+9+4=9', 'At (−3,2) the original left side is −9. Adding 9 completes both squares.'),
        ('iii', r'x^2-x+\tfrac14=(x-\tfrac12)^2', r'y^2+2y+1=(y+1)^2',
         r'r^2=3+\tfrac14+1=\tfrac{17}4', 'Expansion gives constant 1/4+1−17/4=−3 and linear terms −x+2y.'),
        ('iv', r'x^2-3x+\tfrac94=(x-\tfrac32)^2', r'y^2+2y+1=(y+1)^2',
         r'r^2=-1+\tfrac94+1=\tfrac94', 'Multiplying the expanded standard equation by 2 recovers the constant 2 and coefficients −6 and 4.'),
    ):
        add('5.1/11-'+part, 1, '2 6 11 12 13 34',
            'For each coordinate use «u^2+2du+d^2=(u+d)^2». Move the constant to the right first, then add the same two squares there.',
            'ஒவ்வோர் ஆயத்திற்கும் «u^2+2du+d^2=(u+d)^2» ஐப் பயன்படுத்துக. மாறிலியை முதலில் வலப்பக்கம் கொண்டு சென்று அங்கும் அதே இரு வர்க்கங்களைக் கூட்டுக.',
            x_terms, y_terms, total, at=1 if part=='iv' else 0, check=proof)
    add('5.1/12', 1, '2 3 5 31 33',
        'Expand the centre-radius form. Even after multiplying by a nonzero constant the two square coefficients agree and no mixed term appears.',
        'மையம் மற்றும் ஆரம் கொண்ட திட்ட வடிவத்தை விரிக்க. பூச்சியமற்ற மாறிலியால் பெருக்கினாலும் இரு வர்க்கக் கெழுக்கள் சமமாகவே இருக்கும். கலப்பு உறுப்பு தோன்றாது.',
        r'(x-h)^2+(y-k)^2=r^2',
        r'x^2+y^2-2hx-2ky=r^2-h^2-k^2',
        check='Expanding 3[(x−1)²+y²−25] gives 3x²+3y²−6x−72 as required. A positive radius establishes sufficiency.')
    add('5.1/12', 2, '6 11 19',
        'The mixed term vanishes. The common divisor of the remaining terms is nonzero.',
        'கலப்பு உறுப்பு நீங்கும். எஞ்சிய உறுப்புகளின் பொதுக் காரணி பூச்சியமல்ல.',
        r'3x^2+3y^2-2(3)x=8(3)(3)', r'3(x^2+y^2-2x)=72')
    add('5.1/12', 3, '12 24 31',
        'Add one to both sides. A positive squared radius confirms the required circle exists.',
        'இருபுறமும் ஒன்றைக் கூட்டுக. ஆரத்தின் வர்க்கம் நேர்மமாக இருப்பதால் தேவைப்படும் வட்டம் அமைவது உறுதியாகிறது.',
        r'(x^2-2x+1)+y^2=24+1')


def parabola(add):
    add('5.2/1-i', 1, '2 5 6 18 23 33',
        'For «P(x,y)», the perpendicular to the directrix ends at «D(-4,y)». Both distances are nonnegative, so equality of their squares is equivalent to equality of the distances.',
        '«P(x,y)» இலிருந்து இயக்குவரைக்கு வரையும் செங்குத்தின் அடி «D(-4,y)». இரு தொலைவுகளும் குறையற்றவை. எனவே அவை சமமாக இருப்பதும் அவற்றின் வர்க்கங்கள் சமமாக இருப்பதும் சமானம்.',
        r'PF=\sqrt{(x-4)^2+y^2}', r'PD=|x-(-4)|=|x+4|',
        check='On y²=16x the focus distance squared is (x+4)². Nonnegative distances give the converse.')
    add('5.2/1-i', 2, '11 12 15 33',
        r'Use the difference of squares. The result requires «x\ge0», so the parabola opens to the right.',
        r'வர்க்கங்களின் வேறுபாட்டைப் பயன்படுத்துக. கிடைக்கும் சமன்பாட்டில் «x\ge0» என்பதால் பரவளையம் வலப்புறம் திறக்கும்.',
        r'y^2=(x+4)^2-(x-4)^2', r'(x+4)-(x-4)=8', r'(x+4)+(x-4)=2x',
        r'y^2=8(2x)=16x', replace=1)
    add('5.2/1-ii', 1, '4 5 6 13 20 34',
        'Write the vertex as «(0,k)». Let «a» be the signed vertical displacement to the focus. Its sign determines whether the parabola opens up or down.',
        'முனையை «(0,k)» என்க. முனையிலிருந்து குவியத்திற்கான குறியுடன் கூடிய செங்குத்து இடப்பெயர்ச்சி «a» என்க. அதன் குறி, பரவளையம் மேலோ கீழோ திறப்பதைத் தீர்மானிக்கும்.',
        r'a\ne0,\quad x^2=4a(y-k)', r'2^2=4a(-3-k)', replace=2,
        check='For every k≠−3 the squared abscissa at y=−3 is 4. At k=−3 the defining equation would require 4=0.')
    add('5.2/1-ii', 2, '6 13 19 20 24 36',
        'If «k=-3» the right side is zero, which cannot equal four. Otherwise divide by the nonzero factor and substitute back. The origin is one possible vertex.',
        '«k=-3» எனில் வலப்பக்கம் பூச்சியம். அது நான்கிற்குச் சமமாகாது. பிற மதிப்புகளுக்குப் பூச்சியமற்ற காரணியால் வகுத்து மீண்டும் பிரதியிடுக. ஆதிப்புள்ளியும் ஒரு சாத்தியமான முனை.',
        r'4=-4a(k+3)', r'a=-\dfrac1{k+3}\quad(k\ne-3)',
        r'x^2=-\dfrac{4(y-k)}{k+3}', r'k=0:\quad 3x^2=-4y', replace=2)
    add('5.2/1-iii', 2, '2 4 6 13 33 34',
        'Measure «X,Y» from the vertex. With the focus on the positive «X» axis at distance «p», use the horizontal standard form and then restore the original coordinates.',
        'முனையை ஆதிப்புள்ளியாகக் கொண்டு «X,Y» ஆயங்களை அளக்க. நேர்ம «X» அச்சில் «p» தொலைவில் குவியம் இருப்பதால் கிடைமட்டத் திட்ட வடிவத்தைப் பயன்படுத்திப் பழைய ஆயங்களுக்கு மாற்றுக.',
        r'X=x-1,\quad Y=y-(-2)=y+2', r'Y^2=4pX=4(3)X',
        check='The point (1,−2) is the vertex, the shifted focus is (4,−2) and the directrix is x=−2.')
    add('5.2/1-iv', 1, '2 4 6 11 21 33',
        'The latus rectum passes through the focus at right angles to the axis. In «y^2=4p(x-h)», the signed focal shift is «p». At the focus abscissa the two ordinates give the chord length.',
        'செவ்வகலம் குவியம் வழியாக அச்சுக்குச் செங்குத்தாகச் செல்கிறது. «y^2=4p(x-h)» இல் குறியுடன் கூடிய குவிய இடப்பெயர்ச்சி «p». குவியத்தின் முதல் ஆயத்தில் கிடைக்கும் இரண்டாம் ஆயங்களின் வேறுபாடே நாணின் நீளம்.',
        r'F=\left(4,\dfrac{-8+8}2\right)=(4,0)',
        r'x=h+p\Rightarrow y^2=4p^2', r'y=\pm2|p|', r'4|p|=8-(-8)=16',
        check='The common focal abscissa 4 is h+p for (h,p)=(0,4) or (8,−4). Each gives y²=64 there.')
    add('5.2/1-iv', 2, '6 11 13 21 22 34',
        'The two choices of sign are tied to different vertices. Solve for the vertex abscissa first.',
        'ஒவ்வொரு குறிக்கும் வெவ்வேறு முனை அமையும். முதலில் முனையின் முதல் ஆயத்தைக் காண்க.',
        r'h+p=4\Rightarrow h=4-p', r'p=4:\quad h=4-4=0',
        r'p=-4:\quad h=4-(-4)=8')

    for part, horizontal, h, k, p, proof in (
        ('i', True, 0, 0, 4, 'At x=4 the two ordinates are ±8, giving chord length 16.'),
        ('ii', False, 0, 0, 6, 'At y=6 the two abscissae are ±12, giving chord length 24.'),
        ('iii', True, 0, 0, -2, 'At x=−2 the ordinates are ±4, giving length 8. The directrix lies to the right.'),
        ('iv', False, 1, -2, -2, 'At y=−4 the equation gives (x−1)²=16. The chord has length 8 and midpoint (1,−4).'),
        ('v', True, 1, 2, 2, 'At x=3 the equation gives (y−2)²=16. The chord has length 8 and midpoint (3,2).'),
    ):
        key = '5.2/4-'+part
        if part == 'iv':
            add(key, 1, '11 12 13 15 34',
                'Complete the square in «x» by adding the square of half its linear coefficient. Factor out «-8» on the right.',
                '«x» இன் நேரியல் கெழுவில் பாதியை வர்க்கப்படுத்தி இருபுறமும் கூட்டுக. வலப்பக்கத்தில் «-8» ஐப் பொதுக் காரணியாக எடுக்க.',
                r'x^2-2x=-8y-17', r'x^2-2x+1=-8y-17+1', r'-8y-16=-8(y+2)')
        if part == 'v':
            add(key, 1, '11 12 13 15 34',
                'Half the linear coefficient of «y» is «-2». Add its square on both sides and factor the right side.',
                '«y» இன் நேரியல் கெழுவில் பாதி «-2». அதன் வர்க்கத்தை இருபுறமும் கூட்டி வலப்பக்கத்தைக் காரணிப்படுத்துக.',
                r'y^2-4y=8x-12', r'y^2-4y+4=8x-12+4', r'8x-8=8(x-1)')
        if horizontal:
            add(key, 1, '2 4 6 13 33 34',
                'The square is on the vertical coordinate, so the axis is horizontal. From the vertex «(h,k)», measure the signed shift «p» along that axis.',
                'செங்குத்து ஆயம் வர்க்கமாக இருப்பதால் அச்சு கிடைமட்டமானது. «(h,k)» என்ற முனையிலிருந்து அந்த அச்சில் குறியுடன் கூடிய இடப்பெயர்ச்சி «p» ஐ அளக்க.',
                r'(y-k)^2=4p(x-h)', rf'h={h},\quad k={k},\quad 4p={4*p}', at=1 if part == 'v' else 0, check=proof)
            focus, line, base = r'F(h+p,k)', 'x=h-p', h
        else:
            add(key, 1, '2 4 6 13 33 34',
                'The square is on the horizontal coordinate, so the axis is vertical. From the vertex «(h,k)», measure the signed shift «p» along that axis.',
                'கிடைமட்ட ஆயம் வர்க்கமாக இருப்பதால் அச்சு செங்குத்தானது. «(h,k)» என்ற முனையிலிருந்து அந்த அச்சில் குறியுடன் கூடிய இடப்பெயர்ச்சி «p» ஐ அளக்க.',
                r'(x-h)^2=4p(y-k)', rf'h={h},\quad k={k},\quad 4p={4*p}', at=1 if part == 'iv' else 0, check=proof)
            focus, line, base = r'F(h,k+p)', 'y=k-p', k
        add(key, 2, '6 11 13 33 40',
            'Add the signed shift towards the focus and subtract it for the directrix. A chord length uses the magnitude.',
            'குவியத்திற்கு இடப்பெயர்ச்சியைக் குறியுடன் கூட்டுக. இயக்குவரைக்கு அதைக் கழிக்க. நாணின் நீளத்திற்கு அதன் தனிமதிப்பைப் பயன்படுத்துக.',
            focus + r',\quad '+line,
            rf'{base}+({p})={base+p},\quad {base}-({p})={base-p}',
            rf'L=4|p|=4({abs(p)})={4*abs(p)}')


def central_conics(add):
    add('5.2/2-i', 1, '2 4 6 19 33',
        'At the midpoint «(0,0)» each focus is «c=3» units away. Eccentricity is this distance divided by the major semiaxis «a». Since it is positive, we can divide by it.',
        'நடுப்புள்ளி «(0,0)» இலிருந்து ஒவ்வொரு குவியத்திற்கும் தொலைவு «c=3». இத்தொலைவை அரை நெட்டச்சு «a» ஆல் வகுத்தால் மையத் தொலைத்தகவு கிடைக்கும். அது நேர்மம் என்பதால் அதனால் வகுக்கலாம்.',
        r'e=\dfrac ca=\dfrac12,\quad a=\dfrac ce', r'a=3\cdot2=6', replace=1,
        check='At (0,√27) both focal distances equal √(9+27)=6. Their sum is the major axis length 12.')
    add('5.2/2-i', 2, '2 6 12 33',
        'For an ellipse the minor semiaxis «b» satisfies the focal relation below. The foci are horizontal.',
        'நீள்வட்டத்தின் அரைச் சிற்றச்சு «b» கீழ்க்காணும் குவியத் தொடர்பை நிறைவு செய்யும். குவியங்கள் கிடைமட்டமாக உள்ளன.',
        r'c^2=a^2-b^2,\quad b^2=a^2-c^2', r'\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1')
    add('5.2/2-ii', 1, '2 4 6 16 33',
        'Measure from the common midpoint. The vertex distance «a» exceeds the focus distance «c». Thus the minor semiaxis «b» is real and positive.',
        'பொது நடுப்புள்ளியிலிருந்து அளக்க. முனைக்கான தொலைவு «a», குவியத்திற்கான தொலைவு «c» ஐவிட அதிகம். எனவே அரைச் சிற்றச்சு «b» நேர்ம மெய்யெண்.',
        r'C(0,0),\quad a=5,\quad c=4', r'c^2=a^2-b^2\Rightarrow b^2=a^2-c^2',
        check='At (3,0) the two focal distances are both 5, giving the same total distance as at (0,5).')
    add('5.2/2-ii', 2, '2 6 33',
        'In the vertical form the larger denominator accompanies the vertical coordinate.',
        'செங்குத்து வடிவத்தில் பெரிய பகுதி செங்குத்து ஆயத்துடன் அமையும்.',
        r'\dfrac{x^2}{b^2}+\dfrac{y^2}{a^2}=1')
    add('5.2/2-iii', 1, '2 4 5 6 11 14 19',
        'Write «a>b>0» for the semiaxes. The focal chord length and eccentricity each give an expression for «b^2». Equate them and divide by the positive «a».',
        'அரை அச்சு நீளங்கள் «a>b>0» என்க. செவ்வகல நீளம், மையத் தொலைத்தகவு ஆகியவற்றிலிருந்து «b^2» க்கு இரு கோவைகள் கிடைக்கும். அவற்றைச் சமப்படுத்தி நேர்மமான «a» ஆல் வகுக்க.',
        r'\dfrac{2b^2}a=8\Rightarrow b^2=4a',
        r'c=ae,\quad e^2=\left(\dfrac35\right)^2=\dfrac9{25}',
        r'b^2=a^2-c^2=a^2(1-e^2)',
        r'4a=a^2\left(1-\dfrac9{25}\right)=\dfrac{16a^2}{25}',
        r'4=\dfrac{16a}{25}\Rightarrow a=\dfrac{100}{16}=\dfrac{25}4',
        r'b^2=4\cdot\dfrac{25}4=25', replace=2,
        check='Focal distance 15/4 gives e=3/5 and 2·25/(25/4)=8.')
    add('5.2/2-iii', 2, '6 11 12 33',
        'The major axis is horizontal, so use the reciprocal of its squared semiaxis for the coefficient of «x^2».',
        'நெட்டச்சு கிடைமட்டமானதால் அரை நெட்டச்சின் வர்க்கத்திற்குத் தலைகீழியை «x^2» இன் கெழுவாக எடுக்க.',
        r'a^2=\left(\dfrac{25}4\right)^2=\dfrac{625}{16}', r'\dfrac{x^2}{a^2}=\dfrac{16x^2}{625}')
    add('5.2/2-iv', 1, '2 4 6 11 12 33',
        'Let «c» measure from centre to focus, and «a>b>0» be the semiaxes. The distance between foci is «2c». Use the focal chord to eliminate «b^2».',
        'மையத்திலிருந்து குவியத்திற்குத் தொலைவு «c», அரை அச்சுகள் «a>b>0» என்க. இரு குவியங்களுக்கிடையே உள்ள தொலைவு «2c». செவ்வகலத்தின் மூலம் «b^2» ஐ நீக்குக.',
        r'2c=4\sqrt2\Rightarrow c^2=(2\sqrt2)^2=8',
        r'\dfrac{2b^2}a=4\Rightarrow b^2=2a', r'a^2-b^2=c^2',
        check='Vertical semiaxis 4 and horizontal semiaxis √8 give focal separation 2√(16−8)=4√2 and chord length 4.')
    add('5.2/2-iv', 2, '5 15 20 21',
        'Choose factors whose constant terms have sum «-2» and product «-8». Reject the negative length.',
        'மாறிலி உறுப்புகளின் கூடுதல் «-2», பெருக்கற்பலன் «-8» ஆக உள்ள காரணிகளைத் தேர்ந்தெடுக்க. எதிர்ம நீளத்தை விலக்குக.',
        r'a^2-2a-8=(a-4)(a+2)=0', r'a=4\quad\lor\quad a=-2<0', r'b^2=2(4)=8', replace=1)
    add('5.2/3-i', 1, '2 4 6 19 33',
        'Each focus is «c=2» from the origin. Divide by the eccentricity, which is greater than one, to get the positive transverse semiaxis «a».',
        'ஒவ்வொரு குவியமும் ஆதிப்புள்ளியிலிருந்து «c=2» தொலைவில் உள்ளது. ஒன்றைவிடப் பெரிய மையத் தொலைத்தகவால் வகுத்து நேர்ம அரைக் குறுக்கச்சு «a» ஐக் காண்க.',
        r'e=\dfrac ca=\dfrac32,\quad a=\dfrac ce',
        r'a=2\cdot\dfrac23=\dfrac43', replace=1,
        check='The given foci are recovered by c²=16/9+20/9=4, and 2/(4/3)=3/2.')
    add('5.2/3-i', 2, '2 6 11 12 33',
        'The conjugate semiaxis «b» satisfies the hyperbola relation. Use the reciprocals of the squares as coefficients.',
        'அரை இணை அச்சு «b» அதிபரவளையத்தின் குவியத் தொடர்பை நிறைவு செய்யும். வர்க்கங்களின் தலைகீழிகளைக் கெழுக்களாகப் பயன்படுத்துக.',
        r'c^2=a^2+b^2,\quad a^2=\dfrac{16}9', r'b^2=\dfrac{36-16}9=\dfrac{20}9',
        r'\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1', replace=1)
    add('5.2/3-ii', 1, '2 4 6 19 29 34',
        'Let «a» denote the transverse semiaxis. Measure both distances from the centre. The focus distance «c» is positive, and the directrix distance «d» is «a» divided by the eccentricity.',
        'அரைக் குறுக்கச்சு «a» என்க. இரு தொலைவுகளையும் மையத்திலிருந்து அளக்க. குவியத் தொலைவு «c» நேர்மம். இயக்குவரைத் தொலைவு «d» என்பது «a» ஐ மையத் தொலைத்தகவால் வகுத்துக் கிடைக்கும் மதிப்பு.',
        r'c=8-2=6,\quad d=4-2=2', r'e=\dfrac ca,\quad d=\dfrac ae=\dfrac{a^2}c', r'a^2=cd',
        check='c²=12+24 gives c=6. Adding the offsets to the centre yields focus (8,1) and directrix x=4.')
    add('5.2/3-ii', 2, '2 6 33 34',
        'Use the differences from the centre as new coordinates. The focus is to its right, so the horizontal term has the positive sign.',
        'மையத்திலிருந்து ஆய வேறுபாடுகளைப் புதிய ஆயங்களாகக் கொள்க. குவியம் அதன் வலப்புறம் இருப்பதால் கிடைமட்ட உறுப்பின் குறி நேர்மம்.',
        r'X=x-2,\quad Y=y-1', r'\dfrac{X^2}{a^2}-\dfrac{Y^2}{b^2}=1,\quad b^2=c^2-a^2')
    add('5.2/3-iii', 1, '2 4 6 11 20 34',
        'The transverse axis lies on the horizontal axis, so its midpoint is «(h,0)». The given length is twice «a». Substitute both point coordinates into the translated form.',
        'குறுக்கச்சு கிடைமட்ட அச்சில் இருப்பதால் அதன் நடுப்புள்ளி «(h,0)». கொடுத்த நீளம் «a» இன் இரு மடங்கு. இடமாற்றிய வடிவத்தில் புள்ளியின் இரு ஆயங்களையும் பிரதியிடுக.',
        r'2a=8\Rightarrow a=4', r'\dfrac{(x-h)^2}{16}-\dfrac{y^2}{b^2}=1,\quad b>0',
        r'x-h=5-h,\quad y^2=(-2)^2=4',
        check='Substitution gives [(5−h)²−((5−h)²−16)]/16=1 for each h<1 or h>9. The endpoints give no finite b.')
    add('5.2/3-iii', 2, '5 11 19 20 21 36',
        'Isolate the positive term before inverting. Neither endpoint can be included, since each makes the denominator zero.',
        'தலைகீழி காணும் முன் நேர்ம உறுப்பைத் தனிமைப்படுத்துக. இரு எல்லைப் புள்ளிகளிலும் பகுதி பூச்சியமாவதால் அவற்றை விலக்குக.',
        r'\dfrac4{b^2}=\dfrac{(5-h)^2-16}{16}>0',
        r'|5-h|>4', r'5-h>4\ \lor\ 5-h<-4',
        r'h<1\ \lor\ h>9', r'b^2=\dfrac{4\cdot16}{(5-h)^2-16}', replace=3)
    add('5.2/3-iii', 2, '6 11 20 24',
        'Choosing the origin as centre gives one member of this family because «0<1».',
        '«0<1» என்பதால் ஆதிப்புள்ளியை மையமாகத் தேர்ந்தெடுத்தால் இக்குடும்பத்தில் ஒரு சமன்பாடு கிடைக்கும்.',
        r'h=0:\quad b^2=\dfrac{64}{25-16}=\dfrac{64}9',
        r'\dfrac{x^2}{16}-\dfrac{9y^2}{64}=1', at=3)

    add('5.2/6', 1, '2 4 5 19 24 33',
        'Take positive semiaxes «a,b». The focus lies on the horizontal axis at distance «c» from the centre. Its perpendicular chord is vertical.',
        'அரை அச்சுகள் «a,b» நேர்மம் என்க. கிடைமட்ட அச்சில் மையத்திலிருந்து «c» தொலைவில் குவியம் உள்ளது. குவியம் வழியாக அந்த அச்சுக்குச் செங்குத்தாகச் செல்லும் நாண் செங்குத்துக் கோட்டில் அமையும்.',
        r'a,b>0,\quad c=\sqrt{a^2+b^2}>a', r'F(c,0),\quad x=c',
        check='Putting x=±c gives y²=b⁴/a² and distinct ordinates ±b²/a at either focus. Both are on the original curve.')
    add('5.2/6', 3, '11 13 21 24 33',
        'Multiply by the positive «b^2». The two signs correspond to distinct endpoints above and below the focus.',
        'நேர்மமான «b^2» ஆல் பெருக்குக. இரு குறிகளும் குவியத்திற்கு மேலேயும் கீழேயும் உள்ள வெவ்வேறு முனைப்புள்ளிகளைக் குறிக்கும்.',
        r'y^2=b^2\cdot\dfrac{b^2}{a^2}=\left(\dfrac{b^2}a\right)^2',
        r'y=\pm\dfrac{b^2}a',
        r'L=\dfrac{b^2}a-\left(-\dfrac{b^2}a\right)=\dfrac{2b^2}a', replace=2)
    add('5.2/7', 1, '2 4 5 24 25 33 34 36',
        'In the new coordinates let «P=(x,y)» and take positive semiaxes «a,b». The equation itself restricts the possible abscissae. The two vertices are «2a» apart.',
        'புதிய ஆயங்களில் «P=(x,y)» என்க. அரை அச்சுகள் «a,b» நேர்மம். சமன்பாட்டிலிருந்தே முதல் ஆயத்திற்கான கட்டுப்பாடு கிடைக்கும். இரு முனைகளுக்கும் உள்ள தொலைவு «2a».',
        r'\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1',
        r'\dfrac{x^2}{a^2}=1+\dfrac{y^2}{b^2}\ge1',
        r'|x|\ge a,\quad V_1(a,0),\ V_2(-a,0)',
        check='Direct expansion gives (cx/a∓a)² for the two distances squared. Since |cx/a|≥c>a the absolute difference is 2a on both branches.')
    add('5.2/7', 2, '2 4 6 12 13 15 22',
        'Use the upper sign for the right focus and the lower sign for the left throughout. Substitute for «y^2» and group the quadratic and constant terms separately.',
        'வலக் குவியத்திற்கு மேல் குறியையும் இடக் குவியத்திற்குக் கீழ்க் குறியையும் தொடர்ந்து பயன்படுத்துக. «y^2» க்குப் பிரதியிட்டு இருபடி உறுப்புகளையும் மாறிலிகளையும் தனித்தனியாகத் தொகுக்க.',
        r'c=\sqrt{a^2+b^2},\quad e=\dfrac ca>1',
        r'F_1(c,0),\quad F_2(-c,0)',
        r'\begin{aligned}&(x\mp c)^2+y^2\\&=x^2\mp2cx+c^2\\&\quad+\dfrac{b^2x^2}{a^2}-b^2\\&=\dfrac{a^2+b^2}{a^2}x^2\mp2cx\\&\quad+(c^2-b^2)\\&=e^2x^2\mp2eax+a^2\\&=(ex\mp a)^2\end{aligned}', replace=1)
    add('5.2/7', 3, '5 13 21 22 23 31',
        'Taking a square root gives an absolute value. On the right even the smaller expression is positive. On the left both expressions are negative, so both signs reverse.',
        'வர்க்கமூலம் எடுக்கும்போது தனிமதிப்பு கிடைக்கும். வலக்கிளையில் சிறிய கோவையும் நேர்மம். இடக்கிளையில் இரு கோவைகளும் எதிர்மம் என்பதால் இரு குறிகளும் மாறும்.',
        r'PF_1=|ex-a|,\quad PF_2=|ex+a|',
        r'x\ge a\Rightarrow ex\ge c>a',
        r'\begin{aligned}PF_2-PF_1&=(ex+a)-(ex-a)\\&=2a\end{aligned}',
        r'x\le-a\Rightarrow ex\le-c<-a',
        r'\begin{aligned}PF_1-PF_2&=(a-ex)-(-ex-a)\\&=2a\end{aligned}', replace=1)
    add('5.2/8-v', 1, '6 11 12 13 19 34',
        'Group the terms by coordinate. Adding the missing squares inside brackets adds their weighted values to the right. Divide by the resulting positive constant.',
        'ஆயங்களின்படி உறுப்புகளைத் தொகுக்க. அடைப்புக்குறிக்குள் வர்க்கங்களைச் சேர்க்கும்போது வெளிக் கெழுக்களால் பெருக்கி வலப்பக்கத்திலும் சேர்க்க. கிடைத்த நேர்ம மாறிலியால் வகுக்க.',
        r'\begin{aligned}&18(x^2-8x)+12(y^2+4y)\\&=-120\end{aligned}',
        r'\begin{aligned}&18(x-4)^2+12(y+2)^2\\&=-120+18(16)+12(4)\\&=-120+288+48=216\end{aligned}',
        r'\dfrac{216}{18}=12,\quad\dfrac{216}{12}=18')
    add('5.2/8-vi', 1, '6 11 12 13 19 34',
        'Factor out the minus sign before completing the vertical square. Adding nine inside that bracket subtracts nine from the whole expression. Divide both sides by nine.',
        'செங்குத்து ஆயத்தை முழு வர்க்கமாக்கும் முன் எதிர்க்குறியை வெளியே எடுக்க. அந்த அடைப்புக்குறிக்குள் ஒன்பதைக் கூட்டுவதால் முழுக் கோவையிலிருந்து ஒன்பது கழியும். இருபுறமும் ஒன்பதால் வகுக்க.',
        r'9(x^2-4x)-(y^2+6y)=-18',
        r'\begin{aligned}&9(x-2)^2-(y+3)^2\\&=-18+9(4)-9=9\end{aligned}')
    # Each row gives the coordinates relative to the centre, the focal axis,
    # the two squared semiaxes and the exact offsets along the focal axis.
    for part, xy, axis, a2, b2, ellipse, a, c, d, proof in (
        ('5-i', 'X=x,\\ Y=y', 'x', 25, 9, True, '5', '4', '',
         'At (5,0) the focal distances 1 and 9 sum to 10. The near directrix gives ratio 1/(5/4)=4/5.'),
        ('5-ii', 'X=x,\\ Y=y', 'y', 10, 3, True, r'\sqrt{10}', r'\sqrt7', '',
         'At (0,√10) the focal distances sum to 2√10. The directrix distance from the centre times √7 is 10.'),
        ('5-iii', 'X=x,\\ Y=y', 'x', 25, 144, False, '5', '13', '',
         'At (5,0) the focal distances are 8 and 18. Their difference is 10 and 13·(25/13)=25.'),
        ('5-iv', 'X=x,\\ Y=y', 'y', 16, 9, False, '4', '5', '',
         'At (0,4) the focal distances are 1 and 9. Their difference is 8 and 5·(16/5)=16.'),
        ('8-i', 'X=x-3,\\ Y=y-4', 'y', 289, 225, True, '17', '8', '',
         'At (3,21) the distances to (3,12) and (3,−4) are 9 and 25, summing to 34. The directrix offset times 8 is 289.'),
        ('8-ii', 'X=x+1,\\ Y=y-2', 'x', 100, 64, True, '10', '6', r'=\dfrac{50}3',
         'At (9,2) the focal distances are 4 and 16, summing to 20. The directrix offset times 6 is 100.'),
        ('8-iii', 'X=x+3,\\ Y=y-4', 'x', 225, 64, False, '15', '17', '',
         'At (12,4) the focal distances are 2 and 32, differing by 30. The directrix offset times 17 is 225.'),
        ('8-iv', 'X=x+1,\\ Y=y-2', 'y', 25, 16, False, '5', r'\sqrt{41}', '',
         'At (−1,7) the two distances √41±5 differ by 10. The directrix offset times √41 is 25.'),
        ('8-v', 'X=x-4,\\ Y=y+2', 'y', 18, 12, True, r'3\sqrt2', r'\sqrt6', r'=3\sqrt6',
         'Expansion returns constant 18·16+12·4−216=120. At X=0 the vertex offsets are ±√18. Directrix offset times √6 is 18.'),
        ('8-vi', 'X=x-2,\\ Y=y+3', 'x', 1, 9, False, '1', r'\sqrt{10}', '',
         'Expansion returns constant 9·4−9−9=18. Vertices (1,−3) and (3,−3) satisfy the original. Directrix offset times √10 is 1.'),
    ):
        key = '5.2/'+part
        step = 2 if part in ('8-v', '8-vi') else 1
        first, second = ('X', 'Y') if axis == 'x' else ('Y', 'X')
        sign, op = ('+', '-') if ellipse else ('-', '+')
        c2 = a2 - b2 if ellipse else a2 + b2
        add(key, step, '2 4 6 11 12 33 34',
            'Measure «X,Y» from the centre, where both are zero. Match the denominators with the squared semiaxes. Take positive lengths for the vertex distance «a» and focus distance «c».',
            'மையத்திலிருந்து «X,Y» ஆயங்களை அளக்க. மையத்தில் இரண்டும் பூச்சியம். பகுதிகளை அரை அச்சுகளின் வர்க்கங்களுடன் ஒப்பிடுக. முனைக்கான தொலைவு «a», குவியத்திற்கான தொலைவு «c» ஆகியவற்றுக்கு நேர்ம நீளங்களை எடுக்க.',
            xy, rf'\dfrac{{{first}^2}}{{a^2}}{sign}\dfrac{{{second}^2}}{{b^2}}=1',
            rf'a^2={a2},\quad b^2={b2}',
            rf'c^2=a^2{op}b^2={a2}{op}{b2}={c2}',
            rf'a={a},\quad c={c}', replace=1, check=proof)
        add(key, step+1, '6 21 22 33 34',
            'On the focal axis the other coordinate stays fixed. In centred coordinates the two foci come first, then the two vertices. Restore the centre to get the original coordinates.',
            'குவிய அச்சில் மற்ற ஆயம் மாறாது. மையத்தைப் பொறுத்த ஆயங்களில் முதலில் இரு குவியங்களையும் பின் இரு முனைகளையும் எழுதுக. மைய ஆயங்களைக் கூட்டிப் பழைய ஆயங்களைப் பெறுக.',
            r'F_{1,2}=(\pm c,0)' if axis == 'x' else r'F_{1,2}=(0,\pm c)',
            r'V_{1,2}=(\pm a,0)' if axis == 'x' else r'V_{1,2}=(0,\pm a)')
        add(key, step+2, '2 6 19 21 33',
            'The directrix distance «d» from the centre is the vertex distance divided by the eccentricity. Both «a» and «c» are positive. Take one line on each side.',
            'மையத்திலிருந்து இயக்குவரைக்கான தொலைவு «d» என்பது முனைக்கான தொலைவை மையத் தொலைத்தகவால் வகுத்தது. «a», «c» இரண்டும் நேர்மம். இருபுறமும் தலா ஒரு கோட்டை எடுக்க.',
            r'e=\dfrac ca,\quad d=\dfrac ae=\dfrac{a^2}c',
            rf'd=\dfrac{{{a2}}}{{{c}}}'+d, rf'{first}=\pm d')


def classification(add):
    add('5.3/1', 1, '2 5 6 12 33',
        'The nonzero right side permits division. Write the magnitude of each coefficient as the reciprocal of a squared semiaxis and compare with the horizontal form.',
        'வலப்பக்கம் பூச்சியமல்ல என்பதால் அதனால் வகுக்கலாம். ஒவ்வொரு கெழுவின் தனிமதிப்பையும் நேர்ம அரை அச்சின் வர்க்கத்திற்குத் தலைகீழியாக எழுதி கிடைமட்ட வடிவத்துடன் ஒப்பிடுக.',
        r'\dfrac{2x^2}7-\dfrac{y^2}7=1',
        r'\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1',
        r'a^2=\dfrac72,\quad b^2=7', replace=1,
        check='For any y the two real branches have x=±√((7+y²)/2) and cannot meet. The horizontal intercepts are ±√(7/2).')
    add('5.3/2', 1, '5 6 11 12 13 24 33',
        'Divide by three and move the constant. The halves of the linear coefficients give the shifts. Add their squares to both sides and use a common denominator.',
        'மூன்றால் வகுத்து மாறிலியை வலப்பக்கம் மாற்றுக. நேரியல் கெழுக்களின் பாதிகளே இடப்பெயர்ச்சிகள். அவற்றின் வர்க்கங்களை இருபுறமும் கூட்டிப் பொதுப் பகுதி காண்க.',
        r'x^2-\dfrac43x+y^2+y=-\dfrac{10}3',
        r'x^2-\dfrac43x+\dfrac49=(x-\dfrac23)^2',
        r'y^2+y+\dfrac14=(y+\dfrac12)^2',
        r'\begin{aligned}-\dfrac{10}3+\dfrac49+\dfrac14&=\dfrac{-120+16+9}{36}\\&=-\dfrac{95}{36}\end{aligned}',
        check='At (2/3,−1/2) the original expression attains its strictly positive minimum 95/12. The printed circle key describes the form only.')
    add('5.3/3', 1, '2 5 6 11 19 33',
        'Divide by fourteen. Each positive coefficient is the reciprocal of a squared semiaxis. The larger squared length is on the vertical axis.',
        'பதினான்கால் வகுக்க. ஒவ்வொரு நேர்மக் கெழுவும் ஓர் அரை அச்சின் வர்க்கத்திற்குத் தலைகீழி. பெரிய வர்க்க மதிப்பு செங்குத்து அச்சில் அமைகிறது.',
        r'\dfrac{3x^2}{14}+\dfrac{2y^2}{14}=1',
        r'\dfrac{x^2}{b^2}+\dfrac{y^2}{a^2}=1', r'b^2=\dfrac{14}3,\quad a^2=\dfrac{14}2=7', replace=1,
        check='Putting x=0 gives y²=7. Putting y=0 gives x²=14/3. Both are positive and unequal.')
    add('5.3/4', 1, '2 6 11 13 33',
        'Halve the two linear coefficients and square them. Each completed square adds a quarter, irrespective of the sign inside the brackets.',
        'இரு நேரியல் கெழுக்களையும் பாதியாக்கி வர்க்கப்படுத்துக. அடைப்புக்குறிக்குள் உள்ள குறி எதுவாயினும் ஒவ்வொரு முழு வர்க்கத்திற்கும் கால் பங்கு கூடும்.',
        r'x^2+x+\dfrac14=(x+\dfrac12)^2', r'y^2-y+\dfrac14=(y-\dfrac12)^2',
        r'r^2=0+\dfrac14+\dfrac14=\dfrac12',
        check='Expansion gives constant 1/4+1/4−1/2=0. Both (0,0) and (−1,1) are on the circle and opposite across its centre.')
    add('5.3/5', 1, '6 11 12 13 34',
        'Factor the signed coefficients out before adding the missing squares. The minus sign on the second bracket changes how the right side is adjusted.',
        'குறிகளுடன் கெழுக்களை வெளியே எடுத்த பின்பு வர்க்கங்களைச் சேர்க்க. இரண்டாம் அடைப்புக்குறிக்கு வெளியே உள்ள எதிர்க்குறியால் வலப்பக்கத்திலும் அதற்குரிய மதிப்பைக் கழிக்க வேண்டும்.',
        r'11(x^2-4x)-25(y^2-2y)=256',
        r'x^2-4x+4=(x-2)^2', r'y^2-2y+1=(y-1)^2',
        r'256+11(4)-25(1)=275',
        check='Re-expanding gives constant 44−25−275=−256. The two vertices at y=1 have x=2±5.')
    add('5.3/6', 1, '2 6 11 12 13 15 34',
        'Move the terms without «y» to the right. Add the square of half the linear coefficient to both sides and factor out «-4».',
        '«y» இல்லாத உறுப்புகளை வலப்பக்கம் மாற்றுக. நேரியல் கெழுவில் பாதியை வர்க்கப்படுத்தி இருபுறமும் கூட்டுக. «-4» ஐப் பொதுக் காரணியாக எடுக்க.',
        r'y^2+3y=-4x-4',
        r'y^2+3y+\dfrac94=(y+\dfrac32)^2',
        r'-4x-4+\dfrac94=-4x-\dfrac74',
        check='At the vertex (−7/16,−3/2) the original expression vanishes. Every real ordinate forces x≤−7/16.')
    add('5.3/6', 2, '2 4 6 33 34 37',
        'Compare with a parabola of vertex «(h,k)». Its greatest horizontal coordinate occurs when the square vanishes.',
        'முனை «(h,k)» கொண்ட பரவளையத்துடன் ஒப்பிடுக. வர்க்கம் பூச்சியமாகும்போது முதல் ஆயம் பெருமதிப்பை அடையும்.',
        r'(y-k)^2=4p(x-h)', r'h=-\dfrac7{16},\quad k=-\dfrac32')


def contact(add):
    add('5.4/1', 1, '4 5 6 20 24 33',
        'The point is exterior. The vertical line through it would require a negative square. For every remaining line let «m» be the slope and «c» the vertical intercept.',
        'கொடுத்த புள்ளி வெளியில் உள்ளது. அதன் வழியே செல்லும் செங்குத்துக் கோட்டை எடுத்தால் ஒரு வர்க்கம் எதிர்மமாக வேண்டியிருக்கும். எஞ்சிய கோடுகளின் சாய்வு «m», செங்குத்து அச்சு வெட்டுத்துண்டு «c» என்க.',
        r'2(5)^2+7(2)^2=78>14', r'x=5:\quad7y^2=14-50<0', r'2=5m+c',
        check='Substitution gives double roots x=7/3 and x=−7/13, respectively, with contacts (7/3,−2/3) and (−7/13,18/13). x=5 misses the ellipse.')
    add('5.4/1', 2, '2 5 6 11 12 14 18 29',
        'A quadratic «Ax^2+Bx+C=0» with «A» nonzero has a repeated root exactly when its discriminant vanishes. Substitute the line, group by powers of «x», and simplify the discriminant.',
        '«Ax^2+Bx+C=0» இல் «A» பூச்சியமல்ல எனில் மூலப்பண்புகாட்டி பூச்சியமாகும்போது மட்டுமே இரட்டை மூலம் கிடைக்கும். கோட்டைப் பிரதியிட்டு «x» இன் அடுக்குகளின்படி தொகுத்து மூலப்பண்புகாட்டியைச் சுருக்குக.',
        r'2x^2+7(mx+c)^2-14=0', r'A=2+7m^2>0,\quad B=14mc',
        r'C=7c^2-14,\quad \Delta=B^2-4AC',
        r'\begin{aligned}\dfrac\Delta{28}&=7m^2c^2\\&\quad-(2+7m^2)(c^2-2)\\&=4+14m^2-2c^2\end{aligned}',
        r'\Delta=0\iff c^2=7m^2+2', replace=1)
    add('5.4/1', 2, '6 11 12 13 15 21',
        'Insert the intercept through the given point. Split the middle term to expose a common factor.',
        'கொடுத்த புள்ளி வழியாகச் செல்லும் கோட்டின் வெட்டுத்துண்டைப் பிரதியிடுக. பொதுக் காரணியைப் பெற நடு உறுப்பைப் பிரிக்க.',
        r'(2-5m)^2-7m^2-2=0',
        r'4-20m+25m^2-7m^2-2=0',
        r'2(9m^2-9m-m+1)=0', r'2(m-1)(9m-1)=0', at=1, replace=1)
    add('5.4/1', 3, '6 11 21 22',
        'Pair each slope with its own intercept. Multiply the second equation by nine.',
        'ஒவ்வொரு சாய்வுக்கும் அதற்குரிய வெட்டுத்துண்டைக் காண்க. இரண்டாம் சமன்பாட்டை ஒன்பதால் பெருக்குக.',
        r'm=1:\quad c=2-5=-3',
        r'm=\dfrac19:\quad c=2-\dfrac59=\dfrac{13}9', r'9y=x+13')
    add('5.4/2', 1, '2 3 6 33',
        'Solve the given equation for «y». Keep its slope and vary only the intercept «c».',
        'கொடுத்த சமன்பாட்டில் «y» ஐத் தனிமைப்படுத்துக. சாய்வை மாற்றாமல் வெட்டுத்துண்டு «c» ஐ மட்டும் மாற்றுக.',
        r'3y=10x+9,\quad y=\dfrac{10}3x+3', r'y=mx+c',
        check='At (−5,−6) and (5,6) the hyperbola holds and implicit differentiation gives 4x/y=10/3. The two points yield opposite intercepts.')
    add('5.4/2', 2, '2 5 6 11 12 13 20 29',
        'Multiply by «64» and substitute the line. In «Ax^2+Bx+C=0» the leading coefficient is nonzero. Tangency means one repeated root, so the discriminant must vanish.',
        '«64» ஆல் பெருக்கிக் கோட்டைப் பிரதியிடுக. «Ax^2+Bx+C=0» இல் தலைமைக்கெழு பூச்சியமல்ல. தொடுநிலையில் இரட்டை மூலம் கிடைக்கும் என்பதால் மூலப்பண்புகாட்டி பூச்சியமாக வேண்டும்.',
        r'4x^2-(mx+c)^2=64',
        r'\begin{aligned}&(4-m^2)x^2-2mcx\\&\quad-(c^2+64)=0\end{aligned}',
        r'4-m^2=4-\dfrac{100}9=-\dfrac{64}9\ne0',
        r'\begin{aligned}\dfrac{\Delta}4&=\dfrac{B^2-4AC}4\\&=m^2c^2\\&\quad+(4-m^2)(c^2+64)\\&=4(c^2+64-16m^2)\end{aligned}',
        r'\Delta=0\iff c^2=16m^2-64', replace=1)
    add('5.4/2', 2, '6 11 12 21',
        'A positive square gives two intercepts on opposite sides of the origin.',
        'வர்க்க மதிப்பு நேர்மம் என்பதால் ஆதிப்புள்ளியின் எதிர்ப்புறங்களில் இரு வெட்டுத்துண்டுகள் கிடைக்கும்.',
        r'c^2=16\cdot\dfrac{100}9-64=\dfrac{1600-576}9', at=1)
    add('5.4/2', 3, '6 21 33',
        'The sign of the intercept fixes the sign of the constant after multiplication by three.',
        'மூன்றால் பெருக்கிய பின்பும் வெட்டுத்துண்டின் குறியே மாறிலியின் குறி.',
        r'3y=10x\pm32')
    add('5.4/3', 2, '5 11 12 15 24 33',
        'Expand before grouping. A repeated linear factor gives a single contact abscissa.',
        'தொகுக்கும் முன் விரிக்க. ஒரே நேரியல் காரணி இருமுறை வருவதால் தொடுபுள்ளிக்கு ஒரே முதல் ஆயம் கிடைக்கும்.',
        r'x^2+3(x^2+8x+16)-12=0', r'4x^2+24x+36=0', r'4(x^2+2(3)x+3^2)=0',
        check='At (−3,1) the ellipse gradient (−6,6) is parallel to the line normal (1,−1) and the line equation holds.')
    add('5.4/3', 3, '6 11 30',
        'Recover the ordinate from the line. Check the signed sum in the original line equation.',
        'கோட்டிலிருந்து இரண்டாம் ஆயத்தைக் காண்க. மூலக் கோட்டுச் சமன்பாட்டில் குறிகளுடன் கூட்டிச் சரிபார்க்க.',
        r'y=-3+4=1,\quad -3-1+4=0')
    add('5.4/4', 1, '2 6 13 19 33',
        'Write the given line in slope form. Its finite slope is nonzero, so the perpendicular slope is its negative reciprocal.',
        'கோட்டைச் சாய்வு வடிவில் எழுதுக. அதன் சாய்வு வரையறுக்கப்பட்டுப் பூச்சியமல்ல என்பதால் செங்குத்துக் கோட்டின் சாய்வு அதன் எதிர்மத் தலைகீழி.',
        r'y=-x-\dfrac32,\quad m=-\dfrac1{-1}=1',
        check='Only slope 1 is perpendicular to the given line. With c=4 substitution gives the double root x=4 and contact (4,8).')
    add('5.4/4', 2, '2 6 12 19 29',
        'To see why the tangent formula applies, substitute a line with this nonzero slope and require a double root. Here «a» is also nonzero.',
        'தொடுகோட்டுச் சூத்திரம் ஏன் பொருந்துகிறது என அறிய, இப்பூச்சியமற்ற சாய்வுடைய கோட்டைப் பிரதியிட்டு இரட்டை மூலத்திற்கான நிபந்தனையைப் பயன்படுத்துக. இங்கு «a» உம் பூச்சியமல்ல.',
        r'4a=16\Rightarrow a=4', r'(mx+c)^2=4ax',
        r'm^2x^2+(2mc-4a)x+c^2=0',
        r'\begin{aligned}\Delta&=(2mc-4a)^2-4m^2c^2\\&=16a(a-mc)=0\end{aligned}',
        r'c=\dfrac am=\dfrac41=4')
    add('5.4/5', 1, '2 4 6 11 33',
        'Compare the coefficient with «4a». In the parametric point the first coordinate uses the square of the parameter, the second its first power.',
        'கெழுவை «4a» உடன் ஒப்பிடுக. துணையலகுப் புள்ளியின் முதல் ஆயத்தில் துணையலகின் வர்க்கமும் இரண்டாம் ஆயத்தில் அதன் முதல் அடுக்கும் வரும்.',
        r'4a=8\Rightarrow a=2', r'P=(at^2,2at)', r'P=(2(2)^2,2(2)(2))=(8,8)', replace=1,
        check='The contact satisfies 8²=8·8. On the tangent y=(x+8)/2 one obtains (x−8)²=0.')
    add('5.4/5', 2, '2 6 14 19 29',
        'Insert the parametric point into the point form of the tangent. Cancel «2a» because it is nonzero.',
        'தொடுகோட்டின் புள்ளி வடிவத்தில் துணையலகுப் புள்ளியைப் பிரதியிடுக. «2a» பூச்சியமல்ல என்பதால் அதனால் வகுக்க.',
        r'yy_1=2a(x+x_1)', r'y(2at)=2a(x+at^2)', r'ty=x+at^2', r'2y=x+2(2)^2=x+8', replace=2)
    add('5.4/6', 1, '2 4 5 6 11 19 35',
        'With positive semiaxes, secant and tangent give a point on this hyperbola by their difference-of-squares identity. The angle is in the first quadrant, so both ratios are positive.',
        'நேர்ம அரை அச்சுகளுக்கு சீகண்ட், டேன்ஜென்ட் ஆகியவற்றின் வர்க்க வேறுபாட்டு முற்றொருமை இந்த அதிபரவளையத்தின் ஒரு புள்ளியைத் தரும். கோணம் முதற்காற்பகுதியில் இருப்பதால் இரு விகிதங்களும் நேர்மம்.',
        r'a=\sqrt9=3,\quad b=\sqrt{12}=2\sqrt3',
        r'\sec^2\theta-\tan^2\theta=1',
        r'x=a\sec\theta,\quad y=b\tan\theta',
        r'\cos\dfrac\pi3=\dfrac12\ne0,\quad\sin\dfrac\pi3=\dfrac{\sqrt3}2',
        r'\sec\dfrac\pi3=2,\quad \tan\dfrac\pi3=\sqrt3',
        r'x=3(2),\quad y=2\sqrt3\cdot\sqrt3', at=1, replace=1,
        check='12·36−9·36=108. Both lines contain (6,6), and the tangent normal (4,−3) is proportional to the gradient (144,−108).')
    add('5.4/6', 2, '2 6 11 19 33',
        'Regard «y» as a function of «x». Differentiate the square using the chain rule. At contact the ordinate is nonzero and the resulting slope is also nonzero.',
        '«y» ஐ «x» இன் சார்பாகக் கருதுக. சங்கிலி விதியால் வர்க்கத்தை வகையிடுக. தொடுபுள்ளியின் இரண்டாம் ஆயமும் கிடைக்கும் சாய்வும் பூச்சியமல்ல.',
        r'12(2x)-9(2y)\dfrac{dy}{dx}=0',
        r'm_T=\dfrac{24(6)}{18(6)}=\dfrac43\ne0', r'm_N=-\dfrac1{m_T}=-\dfrac34', replace=2)
    add('5.4/6', 3, '6 11 13 33',
        'Clear the denominators in «y-6=m(x-6)» for each slope separately.',
        'ஒவ்வொரு சாய்வுக்கும் «y-6=m(x-6)» இல் பகுதிகளைத் தனித்தனியே நீக்குக.',
        r'3y-18=4x-24', r'4y-24=-3x+18')

    add('5.4/7', 1, '2 4 5 6 14 19 20 24',
        r'For «a\ne0» substitute the parametric point into the point form of the tangent. Division is by «2a», so this also works for «t=0». Assume distinct parameters to get two different lines.',
        r'«a\ne0» எனில் தொடுகோட்டின் புள்ளி வடிவத்தில் துணையலகுப் புள்ளியைப் பிரதியிடுக. «2a» ஆல் வகுப்பதால் «t=0» க்கும் இது பொருந்தும். வெவ்வேறு இரு கோடுகள் கிடைக்கத் துணையலகுகள் வெவ்வேறாக இருக்க வேண்டும்.',
        r'P(t)=(at^2,2at),\quad t_1\ne t_2', r'yy_1=2a(x+x_1)', r'2aty=2a(x+at^2)', r'ty-x=at^2',
        check='Substituting the intersection gives tᵢa(t₁+t₂)−at₁t₂=atᵢ² for either i. The coefficient determinant t₁−t₂ is nonzero.')
    add('5.4/7', 2, '11 13 14 15 19',
        'Subtract the second line from the first. The difference of squares on the right contains the same nonzero factor as the left.',
        'முதல் சமன்பாட்டிலிருந்து இரண்டாவதைக் கழிக்க. வலப்பக்க வர்க்க வேறுபாட்டிலும் இடப்பக்கத்தில் உள்ள அதே பூச்சியமற்ற காரணி உள்ளது.',
        r'(t_1y-x)-(t_2y-x)=a(t_1^2-t_2^2)', r't_1^2-t_2^2=(t_1-t_2)(t_1+t_2)')
    add('5.4/7', 3, '6 12 13 14',
        'The squared term introduced by substitution cancels the original squared term.',
        'பிரதியிடும்போது வரும் வர்க்க உறுப்பும் முதலில் இருந்த வர்க்க உறுப்பும் ஒன்றையொன்று நீக்கும்.',
        r'\begin{aligned}x&=t_1y-at_1^2\\&=at_1(t_1+t_2)-at_1^2\\&=at_1^2+at_1t_2-at_1^2\end{aligned}')
    add('5.4/8', 1, '2 4 5 6 19 20 33',
        r'Take «a\ne0». At the vertex the tangent is vertical and the normal «y=0» meets the curve only there. A second point therefore requires «t_1\ne0». The parametric tangent now has a nonzero slope.',
        r'«a\ne0» என்க. முனையில் தொடுகோடு செங்குத்தாகும். செங்கோடு «y=0» வளைவரையை முனையில் மட்டுமே சந்திக்கும். எனவே இரண்டாம் புள்ளி அமைய «t_1\ne0» வேண்டும். இப்போது துணையலகுத் தொடுகோட்டின் சாய்வு பூச்சியமல்ல.',
        r'P(t)=(at^2,2at)', r't_1y=x+at_1^2\Rightarrow m_T=\dfrac1{t_1}',
        r'm_N=-\dfrac1{m_T}=-t_1', r'y-2at_1=-t_1(x-at_1^2)',
        check='The intersection polynomial factors as (t−t₁)(t₁t+t₁²+2). At the original root the second factor is 2(t₁²+1)>0. The vertex case leaves only t=0.')
    add('5.4/8', 1, '6 11 13 14 19',
        'A second point must satisfy the same normal equation. Insert the general point, divide through by the nonzero «a», then collect terms.',
        'இரண்டாம் புள்ளியும் அதே செங்கோட்டுச் சமன்பாட்டை நிறைவு செய்ய வேண்டும். பொதுப்புள்ளியைப் பிரதியிட்டுப் பூச்சியமற்ற «a» ஆல் வகுத்து உறுப்புகளைத் தொகுக்க.',
        r'2at=-t_1(at^2)+a(2t_1+t_1^3)', r'2t=-t_1t^2+2t_1+t_1^3', at=1)
    add('5.4/8', 2, '7 12 15',
        'Group the two differences so that both contain the factor for the known point.',
        'தெரிந்த புள்ளிக்குரிய காரணி இரு தொகுதிகளிலும் வருமாறு வேறுபாடுகளைத் தொகுக்க.',
        r't_1(t^2-t_1^2)+2(t-t_1)=0',
        r't^2-t_1^2=(t-t_1)(t+t_1)')
    add('5.4/8', 3, '5 19 20 24 30',
        'At the first parameter the second factor is strictly positive, so it gives a distinct root. Divide by the nonzero first parameter.',
        'முதல் துணையலகு மதிப்பில் இரண்டாம் காரணி நேர்மம். எனவே அக்காரணியின் மூலம் வேறானது. பூச்சியமற்ற முதல் துணையலகால் வகுக்க.',
        r't_1^2+t_1^2+2=2(t_1^2+1)>0',
        r't_1t_2=-t_1^2-2', r't_2=\dfrac{-t_1^2-2}{t_1}')


def applications(add):
    add('5.5/1', 2, '2 4 5 13 33 34',
        'For a vertical parabola with vertex «(h,v)», the height change is proportional to the square of the horizontal displacement. This arch opens downwards, so the constant «k» is negative.',
        '«(h,v)» ஐ முனையாகக் கொண்ட செங்குத்துப் பரவளையத்தில் உயர மாற்றம் கிடைமட்ட இடப்பெயர்ச்சியின் வர்க்கத்திற்கு நேர்விகிதத்தில் அமையும். இவ்வளைவு கீழ்நோக்கித் திறப்பதால் மாறிலி «k» எதிர்மம்.',
        r'y-v=k(x-h)^2', r'y-10=k(x-0)^2,\quad k<0',
        check='The height drop at x=6 is 10(6/15)²=8/5, giving 42/5 m at either sign.')
    add('5.5/1', 3, '6 11 12 13',
        'Use half the span as the horizontal coordinate at ground level. Subtract the centre height before dividing by the squared distance.',
        'தரைமட்டத்தில் கிடைமட்ட ஆயம் மொத்த அகலத்தின் பாதியாகும். மைய உயரத்தைக் கழித்து, தொலைவின் வர்க்கத்தால் வகுக்க.',
        r'x=\dfrac{30}2=15', r'0=10+k(15)^2', r'225k=-10,\quad k=-\dfrac{10}{225}', replace=1)
    add('5.5/1', 4, '6 11 12 21',
        'Both horizontal coordinates have the same square. Write the centre height and the drop with a common denominator.',
        'இரு கிடைமட்ட ஆயங்களின் வர்க்கங்களும் சமம். மைய உயரத்தையும் உயரக் குறைவையும் ஒரே பகுதியில் எழுதுக.',
        r'(-6)^2=6^2=36', r'\begin{aligned}y(\pm6)&=10-\dfrac{2(36)}{45}\\&=\dfrac{450-72}{45}=\dfrac{42}{5}\end{aligned}', replace=1)
    add('5.5/2', 1, '2 4 5 21 33 36 37',
        'Put the origin at the road centre with the road along the horizontal axis. The opening is the upper half of the ellipse. The height is smallest at either road edge since the expression under the square root is smallest there.',
        'சாலையின் நடுப்புள்ளியை ஆதியாகவும் சாலையைக் கிடைமட்ட அச்சாகவும் கொள்க. திறப்பு நீள்வட்டத்தின் மேற்பாதி. சாலையின் இரு விளிம்புகளிலும் வர்க்கமூலத்தினுள் உள்ள மதிப்பு மிகக் குறைவு. எனவே அங்கு உயரம் மிகக் குறைவு.',
        r'|x|\le\dfrac{16}{2}=8,\quad a\ge8',
        r'y=5\sqrt{1-\dfrac{x^2}{a^2}}\ge0', at=2,
        check='At a=40/3 the edge gives (3/5)²+(4/5)²=1. Decreasing a increases the first term and prevents y≥4 there.')
    add('5.5/2', 2, '5 6 11 18 19 36 37',
        'The edge height and the truck height are nonnegative, so squaring preserves their order. Multiply by the positive denominator. Equality gives the minimum width and any extra clearance requires a wider opening.',
        'விளிம்பின் உயரமும் வாகன உயரமும் எதிர்மமல்ல. எனவே வர்க்கப்படுத்தினாலும் சமனின்மையின் திசை மாறாது. நேர்மப் பகுதியால் பெருக்குக. சமனாகும்போது குறைந்தபட்ச அகலம் கிடைக்கும். மேலே கூடுதல் இடைவெளிக்கு அகலத்தை அதிகரிக்க வேண்டும்.',
        r'25\left(1-\dfrac{64}{a^2}\right)\ge4^2',
        r'\dfrac{64}{a^2}\le\dfrac{25-16}{25}=\dfrac9{25}',
        r'9a^2\ge64\cdot25=1600', r'a\ge\dfrac{\sqrt{1600}}3=\dfrac{40}{3}', replace=2)
    add('5.5/3', 2, '2 4 5 33 34',
        'Measure horizontal displacement from the highest point. In the vertex form «k» is negative because every other point has a lower height.',
        'மிக உயர்ந்த புள்ளியிலிருந்து கிடைமட்ட இடப்பெயர்ச்சியை அளக்க. மற்ற எல்லாப் புள்ளிகளிலும் உயரம் குறைவு என்பதால் முனை வடிவில் «k» எதிர்மம்.',
        r'y-v=k(x-h)^2,\quad k<0', r'h=0.5=\dfrac12,\quad v=4',
        check='At x=0 the height is 4−16/4=0. The rise and fall have symmetric heights of 3 at x=1/4 and 3/4.')
    add('5.5/3', 3, '6 11 12 13',
        'At departure, both coordinates vanish. Square the negative displacement before solving for «k».',
        'புறப்படும் இடத்தில் இரு ஆயங்களும் பூச்சியம். எதிர்ம இடப்பெயர்ச்சியை வர்க்கப்படுத்திய பின் «k» ஐக் காண்க.',
        r'0=4+k\left(0-\dfrac12\right)^2', r'\dfrac k4=-4,\quad k=4(-4)=-16', replace=2)
    add('5.5/3', 4, '6 11 12 14',
        'Subtract the vertex coordinate from the distance travelled, then square the difference.',
        'கடந்த கிடைமட்டத் தொலைவிலிருந்து முனையின் முதல் ஆயத்தைக் கழித்து அந்த வேறுபாட்டை வர்க்கப்படுத்துக.',
        r'0.75-\dfrac12=\dfrac34-\dfrac24=\dfrac14',
        r'\begin{aligned}y\left(\dfrac34\right)&=4-16\left(\dfrac14\right)^2\\&=4-\dfrac{16}{16}=3\end{aligned}', replace=1)
    add('5.5/4-a', 2, '2 3 4 6 12 14 18 33',
        r'The directrix «x=-a» is as far behind the vertex as the focus is in front. Equate the squared distances of «(x,y)» to the focus and to this line. The «x^2» and «a^2» terms cancel.',
        r'முனைக்கு முன்னால் குவியம் உள்ள அதே தொலைவில் பின்னால் இயக்குவரை «x=-a» உள்ளது. «(x,y)» இலிருந்து குவியத்திற்கும் இக்கோட்டிற்கும் உள்ள தொலைவுகளின் வர்க்கங்களைச் சமப்படுத்துக. «x^2», «a^2» உறுப்புகள் நீங்கும்.',
        r'(x-a)^2+y^2=(x+a)^2', r'-2ax+y^2=2ax',
        r'y^2=4ax=4\left(\dfrac65\right)x', replace=1,
        check='At x=6/5, y=±12/5 gives equal focus and directrix distances of 12/5.')
    add('5.5/4-b', 1, '2 4 6 21 33',
        'Measure depth «x» from the vertex towards the opening. For focal distance «a», both ends of the vertical rim chord satisfy the same equation.',
        'முனையிலிருந்து திறப்பை நோக்கி ஆழம் «x» ஐ அளக்க. குவியத் தொலைவு «a» எனில் விளிம்பின் செங்குத்து நாணுடைய இரு முனைகளும் ஒரே சமன்பாட்டை நிறைவு செய்யும்.',
        r'a=1.2=\dfrac65', r'y^2=4ax=4\left(\dfrac65\right)x',
        check='Substitution gives (24/5)(125/96)=25/4, hence a rim width of 5/2−(−5/2)=5 m.')
    add('5.5/4-b', 2, '11 12 19 21',
        'Squaring either rim coordinate gives the same positive number. Multiply by the reciprocal of the nonzero coefficient of «x».',
        'விளிம்பின் இரு முனைகளிலும் இரண்டாம் ஆயத்தை வர்க்கப்படுத்தினால் ஒரே நேர்ம மதிப்பு கிடைக்கும். «x» இன் பூச்சியமற்ற கெழுவின் தலைகீழியால் பெருக்குக.',
        r'\left(\pm\dfrac52\right)^2=\dfrac{25}{4}',
        r'x=\dfrac{25}{4}\cdot\dfrac5{24}=\dfrac{25(5)}{4(24)}')
    add('5.5/5', 1, '2 4 6 11 33 34',
        'The midpoint divides the span equally. Since the vertex is the lowest point, the rise above it is a positive multiple of the squared horizontal displacement.',
        'நடுப்புள்ளி மொத்த அகலத்தைச் சமமாகப் பிரிக்கும். முனையே மிகத் தாழ்ந்த புள்ளி. எனவே அதற்கு மேலுள்ள உயரம் கிடைமட்ட இடப்பெயர்ச்சியின் வர்க்கத்தின் நேர்ம மடங்காகும்.',
        r'x_{\rm end}=\dfrac{60}2=30', r'y-3=k(x-0)^2,\quad k>0',
        r'16=3+k(30)^2', at=1, replace=1,
        check='At 30 m the rise is 13 m. At 1/5 and 2/5 of this distance it is 13/25 and 52/25, so the lengths are exactly 3.52 and 5.08 m.')
    add('5.5/5', 2, '6 11 12 21 33',
        'Count intervals outward from the vertex. On each side the rise depends on the square of the fraction of the half-span covered.',
        'முனையிலிருந்து வெளிநோக்கி இடைவெளிகளை எண்ணுக. இருபுறமும் கடந்த தொலைவுக்கும் அரை அகலத்திற்கும் இடையேயுள்ள விகிதத்தின் வர்க்கத்தைப் பொறுத்து உயரம் கூடும்.',
        r'1(6)=6,\quad 2(6)=12',
        r'\begin{aligned}y(\pm6)&=3+13\left(\dfrac6{30}\right)^2\\&=\dfrac{75+13}{25}=\dfrac{88}{25}\end{aligned}',
        r'\begin{aligned}y(\pm12)&=3+13\left(\dfrac{12}{30}\right)^2\\&=\dfrac{75+13(4)}{25}=\dfrac{127}{25}\end{aligned}', replace=2)
    add('5.5/6', 1, '4 6 11 13 33 34',
        'Let «h» be the distance from the centre to the top. The base is twice as far away. Measure signed heights upwards from the centre, so only the base coordinate is negative.',
        'மையத்திலிருந்து மேல்பகுதிக்கு உள்ள தொலைவு «h» என்க. அடிப்பகுதிக்கான தொலைவு இதன் இரு மடங்கு. மையத்திலிருந்து மேல்நோக்கி உயரத்தை நேர்மமாக அளப்பதால் அடிப்பகுதியின் ஆயம் மட்டும் எதிர்மம்.',
        r'y_{\rm top}=h,\quad y_{\rm base}=-2h', r'h-(-2h)=150',
        check='At y=50 and −100 the squared ratios (D/60)² are 1109/484 and 746/121, giving 90.822686 and 148.980003 m.')
    add('5.5/6', 2, '2 4 19 21 33',
        'At any fixed height, the right side is positive. The two roots give the two walls. Subtract the left coordinate from the right to obtain the diameter «D».',
        'எந்த உயரத்திலும் வலப்பக்க மதிப்பு நேர்மம். இரு மூலங்களும் இரு சுவர்களின் இடங்களைத் தரும். வலப்புற ஆயத்திலிருந்து இடப்புற ஆயத்தைக் கழித்தால் விட்டம் «D» கிடைக்கும்.',
        r'x=\pm30\sqrt{1+\left(\dfrac y{44}\right)^2}', r'D=|x|-(-|x|)=2|x|', at=1)
    add('5.5/6', 3, '6 11 12 13 16',
        'Simplify each height ratio before squaring. A negative height and its positive opposite give the same diameter.',
        'ஒவ்வோர் உயர விகிதத்தையும் சுருக்கிய பின் வர்க்கப்படுத்துக. சம அளவுள்ள எதிர்ம, நேர்ம உயரங்களில் ஒரே விட்டம் கிடைக்கும்.',
        r'1+\left(\dfrac{50}{44}\right)^2=\dfrac{22^2+25^2}{22^2}',
        r'D(50)=60\cdot\dfrac{\sqrt{484+625}}{22}')
    add('5.5/6', 3, '6 11 12 13 16',
        'At the base the distance from the centre doubles, so the magnitude of the ratio also doubles.',
        'அடிப்பகுதிக்கு மையத்திலிருந்து தொலைவு இருமடங்காவதால் வர்க்கப்படுத்தும் விகிதத்தின் தனிமதிப்பும் இருமடங்காகும்.',
        r'1+\left(\dfrac{-100}{44}\right)^2=\dfrac{11^2+(-25)^2}{11^2}',
        r'D(-100)=60\cdot\dfrac{\sqrt{121+625}}{11}', at=1)
    add('5.5/7', 2, '2 4 6 7 16 33',
        'Call the endpoints «A=(u,0)» and «B=(0,v)». Starting at «A», take one quarter of the change in each coordinate to reach «P=(x,y)».',
        'தடியின் முனைகள் «A=(u,0)», «B=(0,v)» என்க. «A» இலிருந்து ஒவ்வோர் ஆயத்திலும் ஏற்படும் மாற்றத்தின் நான்கில் ஒரு பங்கை எடுத்தால் «P=(x,y)» கிடைக்கும்.',
        r'x=u+\dfrac14(0-u)', r'y=0+\dfrac14(v-0)', at=1,
        check='For every ellipse point the endpoints obey (4x/3)²+(4y)²=36/25. Then AP=(1/4)(6/5)=3/10 and e²=1−(3/9)²=8/9.')
    add('5.5/7', 3, '6 11 12 19 33',
        'Solve both linear equations for the endpoint coordinates. Substitute into the length equation and divide by the positive squared length to get the standard ellipse form.',
        'இரு நேரியல் சமன்பாடுகளிலிருந்து தடியின் முனை ஆயங்களைக் காண்க. நீளச் சமன்பாட்டில் பிரதியிட்டு நேர்மமான நீள வர்க்கத்தால் வகுத்தால் நீள்வட்டத்தின் திட்ட வடிவம் கிடைக்கும்.',
        r'u=\dfrac{4x}3,\quad v=4y',
        r'\left(\dfrac{4x}3\right)^2+(4y)^2=\left(\dfrac65\right)^2',
        r'\dfrac{4x}3\cdot\dfrac56=\dfrac{10x}9,\quad 4y\cdot\dfrac56=\dfrac{10y}3',
        r'\left(\dfrac{10x}9\right)^2+\left(\dfrac{10y}3\right)^2=1', replace=1)
    add('5.5/7', 4, '5 20 24 30 31 33',
        'Conversely, either sign of each endpoint coordinate is allowed on its axis. Multiply the ellipse equation by the squared length. The reconstructed rod then reaches the chosen point after exactly a quarter of its length.',
        'மறுதலையாக, ஒவ்வொரு முனை ஆயமும் அதற்குரிய அச்சில் இரு குறிகளையும் ஏற்கலாம். நீள்வட்டச் சமன்பாட்டைத் தடியின் நீள வர்க்கத்தால் பெருக்குக. இவ்வாறு கிடைத்த தடியில் சரியாகக் கால் பங்கு தொலைவில் தேர்ந்தெடுத்த புள்ளி அமையும்.',
        r'\left(\dfrac{4x}3\right)^2+(4y)^2=\dfrac{36}{25}',
        r'\dfrac34\cdot\dfrac{4x}3=x,\quad \dfrac14(4y)=y', r'AP=\dfrac14\cdot\dfrac65=\dfrac3{10}', at=1, replace=1)
    add('5.5/7', 5, '2 5 6 11 19 21',
        'In an ellipse, the square of the centre-to-focus distance «c» equals the difference of the squared semiaxes. Divide by the squared major semiaxis and take the nonnegative root.',
        'நீள்வட்டத்தின் மையத்திலிருந்து குவியத்திற்கான தொலைவு «c» இன் வர்க்கம் அரை அச்சுகளின் வர்க்க வேறுபாடு. அரை நெட்டச்சின் வர்க்கத்தால் வகுத்து எதிர்மமற்ற வர்க்கமூலத்தை எடுக்க.',
        r'c^2=a^2-b^2,\quad a>b>0', r'e^2=\dfrac{c^2}{a^2}=1-\dfrac{b^2}{a^2}',
        r'\dfrac ba=\dfrac3{10}\cdot\dfrac{10}9=\dfrac13')
    add('5.5/8', 2, '2 3 4 5 33 34',
        'With the vertex at the pipe, the downward drop is proportional to the square of the horizontal displacement. Choose positive «x» outwards in the direction of flow.',
        'குழாய் வாயே முனை என்பதால் கீழிறங்கிய தொலைவு கிடைமட்ட இடப்பெயர்ச்சியின் வர்க்கத்திற்கு நேர்விகிதத்தில் உள்ளது. நீர் வெளியேறும் திசையை நேர்ம «x» திசையாகக் கொள்க.',
        r'y-0=k(x-0)^2,\quad k>0,\quad x\ge0',
        check='The given and final drops computed from the model are 5·9/18=2.5 and 5·27/18=7.5 m. Only the positive root is outward.')
    add('5.5/8', 4, '6 11 12 19',
        'The ground is the full drop below the origin. Multiply both sides by the reciprocal of the positive coefficient.',
        'ஆதியிலிருந்து தரை வரையிலான முழுத் தொலைவையும் பயன்படுத்துக. நேர்மக் கெழுவின் தலைகீழியால் இருபுறத்தையும் பெருக்குக.',
        r'7.5=\dfrac{15}2', r'\dfrac{15}2=\dfrac5{18}x^2',
        r'x^2=\dfrac{15}2\cdot\dfrac{18}5=3(9)=27', replace=2)
    add('5.5/8', 5, '15 21 33 36',
        'The negative root describes the other half of the parabola, behind the pipe opening.',
        'எதிர்ம மூலம் குழாய் வாய்க்குப் பின்னுள்ள பரவளையத்தின் மறுபாதியைச் சார்ந்தது.',
        r'x=\pm\sqrt{9\cdot3}=\pm3\sqrt3')
    add('5.5/9', 1, '2 3 4 5 6 15 33',
        'A quadratic with both ground positions as zeros contains both corresponding linear factors. Use «12-x» for the second factor so the product is positive during flight. The vertex fixes the positive scale «k».',
        'தரையைச் சந்திக்கும் இரு இடங்களும் இருபடச் சார்பின் பூச்சியங்கள். எனவே அவற்றுக்குரிய இரு நேரியல் காரணிகளும் உண்டு. பறக்கும்போது பெருக்கற்பலன் நேர்மமாக இருக்க இரண்டாவது காரணியை «12-x» என எழுதுக. முனை மூலம் நேர்ம மாறிலி «k» கிடைக்கும்.',
        r'x-0=x,\quad -(x-12)=12-x', r'y=kx(12-x),\quad 0\le x\le12',
        r'4=k(6)(12-6)=36k', r'k=\dfrac4{36}=\dfrac19', replace=2,
        check='The path is 4−(x−6)²/9. Its slopes at the endpoints are ±4/3 and the initial direction is acute.')
    add('5.5/9', 2, '2 6 11 12 13 33',
        'The launch direction is tangent to the path at the starting point. Expand the product so each power can be differentiated separately.',
        'தொடக்கப் புள்ளியில் பாதையின் தொடுகோட்டுத் திசையே எறிதிசை. ஒவ்வோர் அடுக்கையும் தனித்தனியே வகையிடப் பெருக்கற்பலனை விரிக்க.',
        r'y=\dfrac{12x-x^2}{9}', r'\dfrac{d}{dx}(12x)=12,\quad \dfrac{d}{dx}(x^2)=2x')
    add('5.5/9', 3, '2 5 33 35 36',
        r'The launch is forwards and upwards, so the angle «\theta» with the positive horizontal is acute. Tangent is one-to-one on this interval.',
        r'எறிதிசை முன்னோக்கியும் மேல்நோக்கியும் உள்ளதால் நேர்ம கிடைமட்டத் திசையுடன் அமையும் கோணம் «\theta» குறுங்கோணம். இந்த இடைவெளியில் டேன்ஜென்ட் ஒன்றுக்கொன்று சார்பு.',
        r'0<\theta<\dfrac\pi2,\quad \tan\theta=\dfrac{12-2(0)}9=\dfrac43')
    add('5.5/10', 2, '2 4 6 11 13 14',
        'Let the explosion be at «P=(x,y)». Subtract the squared distances in the same order as the signed difference. Both squared ordinates cancel.',
        'வெடிப்பு நடந்த இடம் «P=(x,y)» என்க. குறியுடன் கூடிய தொலைவு வேறுபாட்டின் அதே வரிசையில் வர்க்கங்களைக் கழிக்க. இரண்டாம் ஆயத்தின் வர்க்கங்கள் நீங்கும்.',
        r'r_B^2=(x-5)^2+y^2', r'r_A^2=(x+5)^2+y^2',
        r'\begin{aligned}r_B^2-r_A^2&=(x-5)^2-(x+5)^2\\&=-10x-10x=-20x\end{aligned}', replace=1,
        check='On the left branch PB²=(−5x/3+3)² and PA²=(−5x/3−3)² with both bases positive. Thus PB−PA=6, including x=−3. The other branch reverses the sign.')
    add('5.5/10', 2, '2 6 11 13 15 18 36',
        r'Factor the difference of squares. The broken path «A» to «P» to «B» is at least as long as «AB». Dividing the resulting inequality by «-20» reverses its direction.',
        r'வர்க்க வேறுபாட்டைக் காரணிப்படுத்துக. «A» இலிருந்து «P» வழியாக «B» செல்லும் தொலைவு குறைந்தபட்சம் «AB» ஆகும். கிடைக்கும் சமனின்மையை «-20» ஆல் வகுக்கும்போது அதன் திசை மாறும்.',
        r'(r_B-r_A)(r_B+r_A)=-20x', r'r_A+r_B\ge AB=10',
        r'-20x=6(r_B+r_A)\ge6(10)=60', r'x\le\dfrac{60}{-20}=-3', at=1, replace=2)
    add('5.5/10', 3, '6 11 12 13 14',
        'Subtract the difference from the sum to eliminate the larger distance.',
        'தொலைவுகளின் கூடுதலிலிருந்து அவற்றின் வித்தியாசத்தைக் கழித்தால் பெரிய தொலைவு நீங்கும்.',
        r'r_B+r_A=\dfrac{-20x}6=-\dfrac{10x}3',
        r'2r_A=(r_B+r_A)-(r_B-r_A)', r'2r_A=-\dfrac{10x}3-6')
    add('5.5/10', 4, '11 12 13 14 18',
        'Both expansions have the same cross term «10x». Cancel it, collect the squared terms and divide by the constant on the right.',
        'இருபுறமும் விரிக்கும்போது குறுக்குப் பெருக்கல் உறுப்பு «10x». அதை நீக்கி, வர்க்க உறுப்புகளைத் தொகுத்து வலப்புற மாறிலியால் வகுக்க.',
        r'\begin{aligned}x^2+10x+25+y^2&\\{}=\dfrac{25x^2}9+10x+9&\end{aligned}',
        r'\left(\dfrac{25}9-1\right)x^2-y^2=25-9',
        r'\dfrac{16}9x^2-y^2=16', at=1)
    add('5.5/10', 5, '5 21 23 30 31 36',
        r'Conversely, use the curve equation to recover both squared distances. On «x\le-3» both expressions inside the squares are positive, so the original distances have the required order.',
        r'மறுதலையாக, வளைவரைச் சமன்பாட்டிலிருந்து இரு தொலைவுகளின் வர்க்கங்களையும் காண்க. «x\le-3» எனில் வர்க்கப்படுத்திய இரு கோவைகளும் நேர்மம். எனவே மூலத் தொலைவுகளின் வரிசை சரியாக அமையும்.',
        r'y^2=\dfrac{16x^2}9-16', r'-\dfrac{5x}3\ge5>3',
        r'\begin{aligned}r_A^2&=\dfrac{25x^2}9+10x+9\\&=\left(-\dfrac{5x}3-3\right)^2\end{aligned}',
        r'\begin{aligned}r_B^2&=\dfrac{25x^2}9-10x+9\\&=\left(-\dfrac{5x}3+3\right)^2\end{aligned}',
        r'r_B-r_A=3-(-3)=6', replace=1)
