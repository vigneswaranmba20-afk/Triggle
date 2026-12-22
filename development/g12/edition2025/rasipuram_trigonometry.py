"""Chapter 4. Principal angles, admissible inputs and reversible steps."""


def contribute(add):
    sine(add)
    cosine(add)
    tangent(add)
    reciprocal(add)
    identities(add)
    examples(add)


def sine(add):
    add('4.1/1-i', 2, '12 36 38',
        'Each consecutive integer gives one more half-turn. The difference counts gaps, so count the initial point as well.',
        'அடுத்தடுத்த முழு எண்களுக்கிடையே ஓர் அரைச்சுற்று உள்ளது. வித்தியாசம் இடைவெளிகளை மட்டுமே எண்ணுவதால் தொடக்கப் புள்ளியையும் சேர்க்க.',
        r'10-(-10)+1=20+1=21',
        check='Each of the 21 multiples of π lies in the closed interval. The next zeros ±11π lie outside.')
    add('4.1/1-ii', 1, '6 12 13 19 36 38',
        r'Add «\dfrac\pi2» throughout and divide by the positive full turn. Neither inequality reverses.',
        r'மூன்று உறுப்புகளுடனும் «\dfrac\pi2» கூட்டி, நேர்மமான முழுச்சுற்றுக் கோணத்தால் வகுக்க. சமனின்மைக் குறிகள் மாறாது.',
        r'-3\pi\le-\dfrac\pi2+2k\pi\le3\pi',
        r'-\dfrac{5\pi}2\le2k\pi\le\dfrac{7\pi}2',
        at=1, check='The endpoints have sine 0. Subtracting or adding 2π to −π/2 once gives the only other minima in range.')
    for part, a, b, t, amp, pos in (
        ('i', '1', '7', r'\dfrac{2\pi}{7}', '1', r'\dfrac\pi{14}'),
        ('ii', '-1', r'\dfrac13', r'2\pi\cdot3=6\pi', '1', r'\dfrac{3\pi}2'),
        ('iii', '4', '-2', r'\dfrac{2\pi}{2}=\pi', '4', r'-\dfrac\pi4'),
    ):
        add('4.1/2-'+part, 1, '2 5 6 13 37 38',
            r'For «y=A\sin(Bx)» the first repeat requires one full turn in the inner angle. The greatest absolute height occurs, for example, when the inner angle is a quarter-turn.',
            r'«y=A\sin(Bx)» இல் உட்கோணம் ஒரு முழுச் சுற்று மாறும்போது முதல்முறையாக அதே அலை மீண்டும் கிடைக்கும். எடுத்துக்காட்டாக, உட்கோணம் கால் சுற்றாகும்போது உயரத்தின் தனிமதிப்பு மீப்பெரிதாகும்.',
            rf'|{b}|T=2\pi,\quad T={t}',
            rf'x={pos}\ \Rightarrow\ |y|=|{a}|={amp}',
            at=2, check=f'At x={pos} the argument is π/2. Its change over T is ±2π, the least nonzero sine period in magnitude.')
    add('4.1/3', 1, '6 33 34 36 38',
        'Multiply each quarter-turn angle by three to recover its horizontal coordinate. At the last position plot only a hollow point.',
        'ஒவ்வொரு கால் சுற்றுக்குமான கோணத்தை மூன்றால் பெருக்கிக் கிடைமட்ட ஆயம் காண்க. கடைசி இடத்தில் வெற்று வட்டம் மட்டும் இடுக.',
        r't=\dfrac{k\pi}2,\quad x=3t=\dfrac{3k\pi}2',
        r'k=4\ \Rightarrow\ x=6\pi\notin[0,6\pi)',
        at=1, check='The sine heights at 0, π/2, π, 3π/2 are 0, 1, 0, −1. The next zero is the excluded 6π.')
    add('4.1/4-i', 1, '2 6 35 40',
        'The second quadrant has positive sine. Reflect across the vertical axis to reach the first quadrant without changing height.',
        'இரண்டாம் கால்பகுதியில் சைன் நேர்மம். உயரம் மாறாமல் முதல் கால்பகுதியை அடையச் செங்குத்து அச்சில் பிரதிபலிக்க.',
        r'\pi-\dfrac{2\pi}3=\dfrac\pi3,\quad \sin\dfrac\pi3=\dfrac{\sqrt3}2',
        check='π/3 is in the inverse sine interval and both sines are √3/2.')
    add('4.1/4-ii', 1, '2 6 13 35 40',
        'The angle lies in the third quadrant. Subtract a half-turn to find the reference angle and reverse the sign of the sine.',
        'கோணம் மூன்றாம் கால்பகுதியில் உள்ளது. அரைச் சுற்றைக் கழித்துக் குறிப்புக் கோணம் காண்க. அதன் சைன் மதிப்பின் எதிரெண்ணை எடுக்க.',
        r'\dfrac{5\pi}4=\pi+\dfrac\pi4',
        r'\sin\dfrac{5\pi}4=-\sin\dfrac\pi4=-\dfrac1{\sqrt2}',
        check='−π/4 is the unique principal angle with sine −1/√2.')
    add('4.1/5', 1, '2 4 5 8 25',
        'A function with positive derivative on the interior is strictly increasing. Compare its value with the value at zero before rearranging.',
        'இடைவெளியின் உட்பகுதியில் வகைக்கெழு நேர்மமாக இருந்தால் சார்பு கண்டிப்பாக அதிகரிக்கும். உறுப்புகளை மாற்றும் முன் பூச்சியத்திலுள்ள மதிப்புடன் ஒப்பிடுக.',
        r'f(u)=u-\sin u,\quad f(0)=0-\sin0=0',
        r'u>0\implies f(u)>f(0)\implies u-\sin u>0',
        at=3)
    add('4.1/5', 2, '5 8 13 20 25 31 35',
        'Use the strict inequality twice. Both the input and its inverse-sine angle are positive and lie within the interval just proved.',
        'கண்டிப்பான சமனின்மையை இருமுறை பயன்படுத்துக. உள்ளீடும் அதன் நேர்மாறு சைன் கோணமும் நேர்மமாகவும் மேலே எடுத்த இடைவெளிக்குள்ளும் உள்ளன.',
        r'0<x\le1<\dfrac\pi2,\quad 0<t\le\dfrac\pi2',
        r'\sin x<x,\qquad \sin t=x<t',
        at=1, check='u−sin u is strictly increasing from 0 on [0,π/2]. The two comparisons reverse at negative inputs by oddness.')
    add('4.1/5', 3, '6 13 20 31',
        'For a negative input take its positive opposite. Negating the strict comparison reverses it, and oddness converts both sides back to the original input.',
        'எதிர்ம உள்ளீட்டின் நேர்ம எதிரெண்ணை எடுக்க. கண்டிப்பான சமனின்மையின் இருபுறமும் குறியை மாற்றும்போது சமனின்மை திசை மாறும். ஒற்றைச் சார்புப் பண்பால் பழைய உள்ளீட்டிற்குத் திரும்பலாம்.',
        r'-1\le x<0\implies 0<-x\le1',
        r'\sin(-x)<\sin^{-1}(-x)\implies\sin x>\sin^{-1}x')
    add('4.1/6-i', 1, '5 13 18 19 21 36',
        'The numerator is positive. Use the absolute value of the denominator before multiplying so a negative input cannot reverse the comparison.',
        'தொகுதி நேர்மமானது. எதிர்ம உள்ளீட்டால் சமனின்மைக் குறி மாறாதபடி பகுதியின் தனிமதிப்பால் பெருக்குக.',
        r'\left|\dfrac{x^2+1}{2x}\right|=\dfrac{x^2+1}{2|x|},\quad 2|x|>0',
        at=1, check='The excess of numerator over absolute denominator is (|x|−1)², zero exactly at ±1.')
    add('4.1/6-ii', 1, '2 5 6 18 36',
        'Sine attains both extreme values. Its inverse accepts every value between them, including both ends. Add one to all three members.',
        'சைன் இரு எல்லை மதிப்புகளையும் அடைகிறது. அதன் நேர்மாறு அவற்றையும் இடையிலுள்ள அனைத்து மதிப்புகளையும் ஏற்கும். மூன்று உறுப்புகளுடனும் ஒன்றைக் கூட்டுக.',
        r'-1+1\le(2x-1)+1\le1+1',
        at=1, check='The increasing linear map 2x−1 sends [0,1] onto [−1,1], excluding all exterior points.')
    add('4.1/7', 2, '2 5 6 35 40',
        'The sum is obtuse. Its sine is positive, so use the acute supplement within the inverse sine range.',
        'கூட்டுத்தொகை விரிகோணம். அதன் சைன் நேர்மம் என்பதால் நேர்மாறு சைனின் வீச்சகத்தில் உள்ள குறுங்கோணமான மிகைநிரப்புக் கோணத்தை எடுக்க.',
        r'\pi-\dfrac{2\pi}3=\dfrac\pi3\in\left[0,\dfrac\pi2\right]',
        check='The sine addition gives sin(6π/9)=√3/2. The principal preimage is π/3.')


def cosine(add):
    add('4.2/1-i', 2, '6 12 13 36 38',
        'Subtract one half from each member. Round the lower bound up and the upper bound down because the index must be an integer.',
        'ஒவ்வோர் உறுப்பிலிருந்தும் ஓர் அரையைக் கழிக்க. சுட்டெண் முழு எண்ணாக இருப்பதால் கீழ் எல்லைக்கு அடுத்த பெரிய முழு எண்ணையும் மேல் எல்லைக்கு அடுத்த சிறிய முழு எண்ணையும் எடுக்க.',
        r'-6-\dfrac12\le k\le6-\dfrac12',
        r'-\dfrac{13}2\le k\le\dfrac{11}2',
        at=1, replace=1, check='−6 through 5 gives 12 indices and extreme zeros ±11π/2. The next zeros ±13π/2 are too far.')
    add('4.2/1-ii', 2, '12 13 19 36 38',
        'Subtract one throughout and divide by positive two. The first and last indices give the endpoints themselves.',
        'ஒவ்வோர் உறுப்பிலிருந்தும் ஒன்றைக் கழித்து நேர்ம எண் இரண்டால் வகுக்க. முதல், கடைசிச் சுட்டெண்கள் இடைவெளியின் முனைகளையே தருகின்றன.',
        r'-5-1\le2k\le5-1', r'-6\le2k\le4',
        at=1, check='cos(±5π)=−1. Successive solutions are separated by 2π, so five gaps yield six solutions.')
    add('4.2/2', 1, '2 5 35 40',
        'Reflection in the horizontal axis preserves the horizontal coordinate. Only the upper semicircle supplies the principal cosine angle.',
        'கிடைமட்ட அச்சில் பிரதிபலிக்கும்போது கிடைமட்ட ஆயம் மாறாது. நேர்மாறு கொசைனின் முதன்மைக் கோணத்தை மேல் அரைவட்டத்திலிருந்து மட்டுமே எடுக்க வேண்டும்.',
        r'\cos(-t)=\cos t,\quad \cos\dfrac\pi6=\dfrac{\sqrt3}2',
        check='cos at ±π/6 is √3/2, and the negative angle is outside [0,π].')
    add('4.2/3', 2, '2 6 13 25 35 36',
        'Expand the cosine difference. The sine term vanishes and the cosine of a half-turn supplies the minus sign.',
        'கோண வித்தியாசத்தின் கொசைனை விரிக்க. சைன் உறுப்பு பூச்சியமாகும். அரைச்சுற்றின் கொசைனால் எதிர்மக் குறி கிடைக்கும்.',
        r'\begin{aligned}\cos(\pi-\theta)&=\cos\pi\cos\theta\\&\quad+\sin\pi\sin\theta\\&=(-1)x+0\sin\theta\end{aligned}',
        check='Reflecting [0,π] reverses its endpoints and the cosine sign. Injectivity gives the identity including x=±1.')
    add('4.2/4', 1, '1 5 24 33 35',
        'An input strictly between zero and one selects an acute angle. Bisect an equilateral triangle of side two by its altitude to see the required adjacent side and hypotenuse.',
        'பூச்சியத்திற்கும் ஒன்றிற்கும் இடைப்பட்ட உள்ளீட்டிற்குக் குறுங்கோணம் கிடைக்கும். பக்க நீளம் இரண்டு கொண்ட சமபக்க முக்கோணத்தில் குத்துயரம் வரைக. அதனால் அடிப்பக்கம் இரு சம பாகங்களாகும்.',
        r'0<\dfrac12<1,\qquad \cos60^\circ=\dfrac12',
        r'60^\circ=60\cdot\dfrac\pi{180}=\dfrac\pi3',
        check='A 60° base angle in either right triangle has adjacent side 1 and hypotenuse 2. The inverse result is π/3.')
    add('4.2/5-i', 2, '6 11 12 35',
        r'Use «\dfrac\pi6» as the common unit, doubling only the first angle.',
        r'முதல் கோணத்தை மட்டும் இருமடங்காக்கி, இரு கோணங்களையும் «\dfrac\pi6» இன் மடங்குகளாக எழுதுக.',
        r'2\cdot\dfrac\pi3+\dfrac\pi6=\dfrac{4\pi+\pi}6=\dfrac{5\pi}6',
        replace=1, check='The principal angles are 60° and 30°. Twice 60° plus 30° equals 150°.')
    add('4.2/5-ii', 2, '6 11 13 35 36',
        'Keep the negative sign from the lower endpoint when converting both terms to sixths.',
        'இரு உறுப்புகளின் பொதுப் பகுதியை ஆறாக மாற்றும்போது கீழ் எல்லையின் எதிர்மக் குறியைத் தக்கவைக்க.',
        r'\dfrac\pi3+\left(-\dfrac\pi2\right)=\dfrac{2\pi-3\pi}6=-\dfrac\pi6',
        replace=1, check='sin(−π/2)=−1 at the lower endpoint. Adding 60° to −90° gives −30°.')
    add('4.2/5-iii', 2, '6 11 12 35',
        'Use the product of the two denominators. Compare the resulting numerator with the denominator to check the principal range.',
        'இரு பகுதிகளின் பெருக்கற்பலனைப் பொதுப் பகுதியாக்குக. முதன்மை வீச்சகத்தைச் சோதிக்கத் தொகுதியின் கெழுவைப் பகுதியுடன் ஒப்பிடுக.',
        r'\dfrac\pi7+\dfrac\pi{17}=\dfrac{17\pi+7\pi}{7\cdot17}',
        r'0<24<119',
        check='1/7+1/17=24/119, strictly between zero and one. No supplementary correction is needed.')
    add('4.2/6-i', 1, '5 6 12 18 36',
        'Multiply by positive three and add two throughout. Keep these bounds until the second restriction is known.',
        'நேர்ம எண் மூன்றால் பெருக்கி ஒவ்வோர் உறுப்புடனும் இரண்டைக் கூட்டுக. இரண்டாவது கட்டுப்பாடும் கிடைக்கும் வரை இவ்வெல்லைகளைத் தனியே குறிக்க.',
        r'-1\le\dfrac{u-2}3\le1', r'-3\le u-2\le3', r'-3+2\le u\le3+2', r'-1\le u\le5',
        at=1, replace=1, check='u=|x|≥0 must lie in [−1,5]∩[−3,5], hence 0≤u≤5. Both endpoints ±5 give valid arguments.')
    add('4.2/6-i', 2, '13 18 36',
        'Multiply by four and subtract one. Negating all three terms then reverses the comparisons.',
        'நான்கால் பெருக்கி ஒன்றைக் கழிக்க. பின் மூன்று உறுப்புகளின் குறிகளையும் மாற்றும்போது சமனின்மைக் குறிகளும் திசை மாறும்.',
        r'-4\le1-u\le4', r'-5\le-u\le3', r'5\ge u\ge-3', at=1)
    add('4.2/6-ii', 2, '5 24 36',
        'A sum needs both terms at the same input. Although the sum has a constant value where it exists, neither term has a real value outside this common interval.',
        'கூட்டிற்கு ஒரே உள்ளீட்டில் இரு உறுப்புகளும் வரையறுக்கப்பட வேண்டும். கூட்டு வரையறுக்கப்படும் இடத்தில் மாறிலியாக இருந்தாலும் பொது இடைவெளிக்கு வெளியே இரு உறுப்புகளுக்கும் மெய் மதிப்பு இல்லை.',
        r'[-1,1]\cap[-1,1]=[-1,1]',
        check='The sum exists exactly on [−1,1]∩[−1,1]. Its constant value there does not define either term outside the domain.')
    add('4.2/7', 1, '5 18 31 35 36',
        'First require the inverse cosine to exist. The stricter angle condition then selects just the negative cosine values above minus one.',
        'முதலில் நேர்மாறு கொசைன் வரையறுக்கப்பட வேண்டும். பின்னர் கொடுத்த கோணக் கட்டுப்பாடு எதிர்ம ஒன்றை விடப் பெரிய எதிர்மக் கொசைன் மதிப்புகளை மட்டுமே தேர்கிறது.',
        r'-1\le3x-1\le1\iff0\le x\le\dfrac23',
        check='Cosine maps (π/2,π) bijectively to (−1,0). The affine inverse maps that interval to (0,1/3).')
    add('4.2/8-i', 1, '5 6 25 35',
        'The sine is strictly between zero and one, so the angle and its complement are both acute. Check the cosine of the complement directly.',
        'சைன் மதிப்பு பூச்சியத்திற்கும் ஒன்றிற்கும் இடையில் இருப்பதால் கோணமும் அதன் குறைநிரப்புக் கோணமும் குறுங்கோணங்கள். குறைநிரப்புக் கோணத்தின் கொசைனைச் சோதிக்க.',
        r'0<\theta<\dfrac\pi2,\quad \cos\left(\dfrac\pi2-\theta\right)=\sin\theta=\dfrac45',
        at=1, check='Acute complementary angles have sum π/2 and outer cosine 0.')
    add('4.2/8-ii', 1, '2 33 35 38',
        'Both given angles lie in the third quadrant. Reflection in the horizontal axis gives second-quadrant angles with the same cosines.',
        'கொடுத்த இரு கோணங்களும் மூன்றாம் கால்பகுதியில் உள்ளன. கிடைமட்ட அச்சில் பிரதிபலித்தால் அதே கொசைன் மதிப்புகளைக் கொண்ட இரண்டாம் கால்பகுதிக் கோணங்கள் கிடைக்கும்.',
        r'\cos(2\pi-t)=\cos t', r'\pi<t<\dfrac{3\pi}2\implies \dfrac\pi2<2\pi-t<\pi',
        check='The two principal angles are 120° and 135°. Their unrestricted sum 255° equals 17π/12.')
    add('4.2/8-ii', 3, '11 12 32',
        'Only the two individual angles have a principal-range restriction. Add them in twelfths.',
        'தனித்தனிக் கோணங்களுக்கு மட்டுமே முதன்மை வீச்சகக் கட்டுப்பாடு உண்டு. பொதுப் பகுதி பன்னிரண்டாக மாற்றிக் கூட்டுக.',
        r'\dfrac{2\pi}3+\dfrac{3\pi}4=\dfrac{8\pi+9\pi}{12}=\dfrac{17\pi}{12}', replace=1)


def tangent(add):
    add('4.3/1-i', 2, '5 18 21 36',
        'Taking the nonnegative square root gives an absolute value. It bounds the distance from zero on both sides.',
        'எதிர்மமற்ற வர்க்கமூலம் எடுக்கும்போது தனிமதிப்பு கிடைக்கும். அது பூச்சியத்திலிருந்து இருபுறமும் உள்ள தொலைவைக் கட்டுப்படுத்துகிறது.',
        r'\sqrt{x^2}\le\sqrt9\iff|x|\le3',
        check='9−x²=(3−x)(3+x) is nonnegative precisely on [−3,3]. Both endpoints map to arctan 0.')
    add('4.3/1-ii', 1, '5 24 36',
        'The square can grow without bound, so the polynomial may be very negative. Inverse tangent accepts that whole interval. Scaling and shifting its output introduce no new restriction.',
        'வர்க்கம் வரம்பின்றிப் பெருகுவதால் பல்லுறுப்பின் மதிப்பு மிகச் சிறிய எதிர்ம எண்ணாகலாம். நேர்மாறு தொடுகோட்டுச் சார்பு அந்த இடைவெளி முழுவதையும் ஏற்கும். வெளியீட்டை மாறிலியால் பெருக்கிக் கழிப்பதால் புதிய கட்டுப்பாடு வராது.',
        r'1-x^2\in(-\infty,1]\subset\mathbb R',
        r'-\dfrac\pi2<\tan^{-1}(1-x^2)<\dfrac\pi2', at=1,
        check='1−x² may be arbitrarily negative. The whole interval (−∞,1] still lies within the real arctangent domain.')
    add('4.3/2-i', 1, '5 13 19 35 38',
        'A half-turn changes both signs, so their quotient, the tangent, stays the same.',
        'அரைச்சுற்றில் சைன், கொசைன் இரண்டின் குறிகளும் மாறுவதால் அவற்றின் ஈவான டேன்ஜென்ட் மாறாது.',
        r'\tan(t+\pi)=\tan t\quad(\cos t\ne0)',
        check='tan(π/4)=1=tan(5π/4), with π/4 strictly inside the open principal branch.')
    add('4.3/2-ii', 1, '5 19 35 40',
        'The cosine is positive here, so the tangent exists. The negative sign agrees with an angle below zero on the principal branch.',
        'இங்கு கொசைன் நேர்மம் என்பதால் தொடுகோட்டு மதிப்பு உண்டு. எதிர்மக் குறி முதன்மை இடைவெளியில் பூச்சியத்திற்குக் கீழுள்ள கோணத்திற்குப் பொருந்துகிறது.',
        r'\cos\left(-\dfrac\pi6\right)=\dfrac{\sqrt3}2>0',
        r'\tan\left(-\dfrac\pi6\right)=-\dfrac1{\sqrt3}',
        at=1, check='−π/6 belongs to (−π/2,π/2), so no period adjustment is possible.')
    add('4.3/3-i', 1, '4 5 35 40',
        'Here the multiple of pi is a real tangent value. Reduce no angle before applying the inverse.',
        'இங்கு பையின் மடங்கு என்பது ஒரு மெய்யெண் தொடுகோட்டு மதிப்பு. நேர்மாறு சார்பைப் பயன்படுத்தும் முன் இதைக் கோணமாகக் கருதிச் சுருக்க வேண்டாம்.',
        r'u=\dfrac{7\pi}4,\quad 0<\tan^{-1}u<\dfrac\pi2',
        check='The input 7π/4 is positive and finite, giving an acute angle with tangent precisely 7π/4.')
    for part, value, interval in (('ii', '1947', r'0<\theta<\dfrac\pi2'),
                                  ('iii', '-0.2021', r'-\dfrac\pi2<\theta<0')):
        add('4.3/3-'+part, 2, '5 6 19 35 36',
            'The principal angle has the same sign as the input. Its cosine is positive, so the outer tangent is defined.',
            'முதன்மைக் கோணத்தின் குறியும் உள்ளீட்டின் குறியும் ஒன்றே. அதன் கொசைன் நேர்மம் என்பதால் வெளிப்புறத் தொடுகோட்டுச் சார்பு வரையறுக்கப்பட்டுள்ளது.',
            rf'\theta=\tan^{{-1}}({value}),\quad {interval}',
            check=f'Tangent is bijective on its open principal interval. A finite input of {value} gives an interior preimage.')
    add('4.3/4-i', 1, '5 13 19 35 36',
        'Cosine one half selects an acute angle. Sine negative one half selects the negative of the familiar thirty-degree angle on the principal interval.',
        'கொசைன் மதிப்பு ஓர் அரை என்பதால் குறுங்கோணம் கிடைக்கும். சைன் மதிப்பு எதிர்ம அரை என்பதால் முதன்மை இடைவெளியில் முப்பது பாகையின் எதிரெண்ணை எடுக்க.',
        r'\cos\dfrac\pi3=\dfrac12,\quad \sin\left(-\dfrac\pi6\right)=-\dfrac12',
        check='The difference 60°−(−30°) gives a cosine of zero. Infinity in the printed key cannot be a real tangent value.')
    add('4.3/4-ii', 1, '6 11 21 33 35',
        'Use opposite and adjacent sides one and two for the first angle. For the second, the adjacent side and hypotenuse are four and five. Take positive lengths by Pythagoras.',
        'முதல் கோணத்திற்கு எதிர்ப்பக்கம் ஒன்று, அடுத்த பக்கம் இரண்டு. இரண்டாவதற்கு அடுத்த பக்கம் நான்கு, கர்ணம் ஐந்து. பிதாகரஸ் தேற்றத்தால் நேர்ம நீளங்களை எடுக்க.',
        r'\sqrt{1^2+2^2}=\sqrt5,\quad \sqrt{5^2-4^2}=3',
        at=1, check='tan A=1/2<3/4=tan B, hence sin(A−B)<0. The determinant of the unit directions gives −2/(5√5).')
    add('4.3/4-ii', 2, '6 11 12 13',
        'Multiply each sine by the other cosine, preserving the subtraction order.',
        'ஒவ்வொரு சைனையும் மற்ற கோணத்தின் கொசைனால் பெருக்குக. கழித்தல் வரிசையை மாற்ற வேண்டாம்.',
        r'\dfrac1{\sqrt5}\cdot\dfrac45-\dfrac2{\sqrt5}\cdot\dfrac35',
        at=1)
    add('4.3/4-ii', 3, '11 14 19',
        'Multiply by one in a form that squares the radical in the denominator.',
        'பகுதியிலுள்ள வர்க்கமூலத்தை வர்க்கமாக்கும் வகையில் ஒன்றால் பெருக்குக.',
        r'-\dfrac{2}{5\sqrt5}\cdot\dfrac{\sqrt5}{\sqrt5}=-\dfrac{2\sqrt5}{5\cdot5}')
    add('4.3/4-iii', 1, '6 11 21 33 35',
        'Use positive lengths because both principal angles are acute. Find the adjacent side for the first triangle and the hypotenuse for the second.',
        'இரு முதன்மைக் கோணங்களும் குறுங்கோணங்கள் என்பதால் நேர்ம நீளங்களை எடுக்க. முதல் முக்கோணத்தின் அடுத்த பக்கத்தையும் இரண்டாவதன் கர்ணத்தையும் காண்க.',
        r'\sqrt{5^2-4^2}=3,\qquad\sqrt{3^2+4^2}=5',
        at=1, check='The unit vectors (3/5,4/5) and (4/5,3/5) have dot product 24/25.')


def reciprocal(add):
    add('4.4/1-i', 1, '5 19 35 40',
        'The input exceeds one. Name the principal angle and invert its nonzero secant to find its positive cosine.',
        'உள்ளீடு ஒன்றைவிடப் பெரியது. முதன்மைக் கோணத்தைக் குறித்துக் கொண்டு, பூச்சியமற்ற சீகண்டின் பெருக்கல் தலைகீழியால் நேர்மக் கொசைன் மதிப்பைக் காண்க.',
        r'\theta=\sec^{-1}\left(\dfrac2{\sqrt3}\right),\quad \sec\theta=\dfrac2{\sqrt3}',
        r'\cos\theta=\dfrac1{\sec\theta}',
        check='cos(π/6)=√3/2, so sec(π/6)=2/√3 and π/6 lies in the first quadrant.')
    add('4.4/1-ii', 1, '5 6 19 35 40',
        'Sine is positive throughout the open principal interval. The quotient is positive only where cosine is also positive.',
        'திறந்த முதன்மை இடைவெளி முழுவதும் சைன் நேர்மம். கொசைனும் நேர்மமாக இருக்கும் இடத்தில் மட்டுமே ஈவு நேர்மமாகும்.',
        r'0<\theta<\pi,\quad \cot\theta=\dfrac{\cos\theta}{\sin\theta}',
        r'0<\theta<\dfrac\pi2,\quad\cot\dfrac\pi6=\dfrac{\dfrac{\sqrt3}2}{\dfrac12}=\sqrt3',
        replace=2, check='The quotient (√3/2)/(1/2)=√3 at π/6 and cot is strictly decreasing on (0,π).')
    add('4.4/1-iii', 1, '5 13 19 35 40',
        'The magnitude exceeds one, so a real principal angle exists. The reciprocal is negative. Use the negative reference angle because sine is odd.',
        'தனிமதிப்பு ஒன்றைவிடப் பெரியதால் மெய்யான முதன்மைக் கோணம் உண்டு. பெருக்கல் தலைகீழி எதிர்மம். சைன் ஒற்றைச் சார்பு என்பதால் குறிப்புக் கோணத்தின் எதிரெண்ணை எடுக்க.',
        r'\operatorname{cosec}\theta=-\sqrt2,\quad\sin\theta=\dfrac1{-\sqrt2}',
        r'\sin\left(-\dfrac\pi4\right)=-\sin\dfrac\pi4',
        at=1, replace=1, check='−π/4 is in the negative principal interval, with sine −1/√2 and cosecant −√2.')
    add('4.4/2-i', 1, '5 6 35 40',
        'The positive tangent gives an acute principal angle. A negative secant requires a negative cosine on the upper semicircle.',
        'நேர்மத் தொடுகோட்டு மதிப்பிற்கு முதன்மைக் கோணம் குறுங்கோணம். எதிர்ம சீகண்டிற்கு மேல் அரைவட்டத்தில் எதிர்மக் கொசைன் மதிப்பு வேண்டும்.',
        r'\tan\dfrac\pi3=\sqrt3,\quad 0<\dfrac\pi3<\dfrac\pi2',
        r'\dfrac1{-2}=-\cos\dfrac\pi3,\quad\pi-\dfrac\pi3=\dfrac{2\pi}3',
        check='The principal angles 60° and 120° have tangent √3 and secant −2 respectively. The difference is −60°.')
    add('4.4/2-ii', 1, '5 6 12 13 35 36',
        'Take the lower endpoint of the inverse sine range and the acute cosine angle. A positive cotangent gives an acute angle whose tangent is its reciprocal.',
        'நேர்மாறு சைனின் கீழ் முனையையும் கொசைனுக்குரிய குறுங்கோணத்தையும் எடுக்க. நேர்மக் கோடான்ஜெண்டுக்கு உரிய குறுங்கோணத்தின் தொடுகோட்டு மதிப்பு அதன் பெருக்கல் தலைகீழி.',
        r'-\dfrac\pi2+\dfrac\pi3=\dfrac{-3\pi+2\pi}6=-\dfrac\pi6',
        replace=1, check='Since 0<1/2<1/√3, arctan(1/2)−π/6 is strictly between −π/6 and 0. The denominator 2√3+1 is positive.')
    add('4.4/2-ii', 2, '2 5 19 35',
        'Tangent increases on the first quadrant. The two positive tangents also make the difference formula denominator strictly positive.',
        'முதல் கால்பகுதியில் தொடுகோட்டுச் சார்பு அதிகரிக்கும். இரு தொடுகோட்டு மதிப்புகளும் நேர்மம் என்பதால் வித்தியாசச் சூத்திரத்தின் பகுதியும் நேர்மம்.',
        r'\tan\alpha=\dfrac12<\dfrac1{\sqrt3}=\tan\dfrac\pi6',
        r'\tan(A-B)=\dfrac{\tan A-\tan B}{1+\tan A\tan B}')
    add('4.4/2-ii', 3, '11 12 14 19',
        r'Multiply both numerator and denominator by «2\sqrt3» before inverting on the principal branch.',
        r'முதன்மை இடைவெளியில் நேர்மாறு காணும் முன் தொகுதி, பகுதி இரண்டையும் «2\sqrt3» ஆல் பெருக்குக.',
        r'2\sqrt3\left(\dfrac12-\dfrac1{\sqrt3}\right)=\sqrt3-2',
        r'2\sqrt3\left(1+\dfrac1{2\sqrt3}\right)=2\sqrt3+1')
    add('4.4/2-iii', 1, '5 13 19 35 40',
        'Use an acute angle for the positive cotangent and a negative principal angle for sine. The negative secant puts the third angle in the second quadrant.',
        'நேர்மக் கோடான்ஜெண்டுக்குக் குறுங்கோணத்தையும் சைனுக்கு எதிர்ம முதன்மைக் கோணத்தையும் எடுக்க. சீகண்ட் எதிர்மமாதலால் மூன்றாம் கோணம் இரண்டாம் கால்பகுதியில் அமையும்.',
        r'\cot\dfrac\pi4=1,\quad \sin\left(-\dfrac\pi3\right)=-\dfrac{\sqrt3}2',
        r'\dfrac1{-\sqrt2}=-\cos\dfrac\pi4,\quad\pi-\dfrac\pi4=\dfrac{3\pi}4',
        check='45°−60°−135°=−150°. All three individual values satisfy the textbook branches.')
    add('4.4/2-iii', 3, '11 12 13',
        'Combine the fractions with denominator four first and then subtract a third of pi.',
        'முதலில் ஒரே பகுதி நான்கு கொண்ட இரு பின்னங்களைச் சேர்த்து, பின்னர் பையின் மூன்றில் ஒரு பங்கைக் கழிக்க.',
        r'\dfrac\pi4-\dfrac{3\pi}4=-\dfrac\pi2',
        r'-\dfrac\pi2-\dfrac\pi3=\dfrac{-3\pi-2\pi}6=-\dfrac{5\pi}6',
        replace=1)


def identities(add):
    add('4.5/1-i', 2, '5 24 35 36',
        'The lower endpoint belongs to the inverse sine range. Substitution confirms its sine.',
        'நேர்மாறு சைனின் வீச்சகத்தில் கீழ் முனையும் சேரும். அக்கோணத்தைப் பிரதியிட்டு அதன் சைன் மதிப்பைச் சோதிக்க.',
        r'\sin\left(-\dfrac\pi2\right)=-\sin\dfrac\pi2=-1',
        check='The inner cosine is −1, an allowed endpoint. Its principal sine preimage is −π/2.')
    add('4.5/1-ii', 2, '5 13 19 35 38',
        'The negative input selects a negative principal angle. Its sine and cosine have equal magnitudes and opposite signs.',
        'எதிர்ம உள்ளீட்டிற்கு எதிர்ம முதன்மைக் கோணம் கிடைக்கும். அதன் சைன், கொசைன் மதிப்புகளின் தனிமதிப்புகள் சமம். குறிகள் எதிரெதிரானவை.',
        r'-\dfrac\pi2<-\dfrac\pi4<0,\quad\tan\left(-\dfrac\pi4\right)=-1',
        check='Subtracting a full negative turn leaves −π/2, whose sine is −1. The principal tangent preimage is −π/4.')
    add('4.5/1-iii', 1, '5 11 35 38',
        'Measure in radians. Five lies in the fourth quadrant. Subtract a full turn to put it on the negative part of the principal sine interval.',
        'ஆரையனில் ஐந்து என்பது நான்காம் கால்பகுதியில் உள்ளது. சைனின் முதன்மை இடைவெளியில் எதிர்மக் கோணம் கிடைக்க ஒரு முழுச் சுற்றைக் கழிக்க.',
        r'\dfrac{3\pi}2\approx4.71<5<6.28\approx2\pi',
        r'\dfrac{3\pi}2-2\pi=-\dfrac\pi2',
        check='3π/2<5<2π implies −π/2<5−2π<0, with the same sine by periodicity.')
    add('4.5/2-i', 1, '5 13 18 21 33 36',
        'Substitute the horizontal coordinate, subtract one and reverse both comparisons when negating.',
        'கிடைமட்ட ஆயத்தைப் பிரதியிட்டு ஒன்றைக் கழிக்க. எதிரெண் எடுக்கும்போது இரு சமனின்மைக் குறிகளையும் மாற்றுக.',
        r'-1\le1-x\le1,\quad-2\le-x\le0', r'2\ge x\ge0',
        at=1, replace=1, check='The upper unit semicircle has height √(1−(1−x)²). At x=0,1,2 the heights are 0,1,0.')
    add('4.5/2-i', 2, '12 13 15 20 33',
        'On the upper unit semicircle the height is nonnegative. At a vertical radius the horizontal leg vanishes and the height is one.',
        'மேல் அலகு அரைவட்டத்தில் உயரம் எதிர்மமற்றது. ஆரம் செங்குத்தாகும்போது கிடைமட்டப் பக்கம் பூச்சியம், உயரம் ஒன்று.',
        r'\sin^2\theta+u^2=1,\quad \sin\theta\ge0',
        r'1-(1-x)^2=1-(1-2x+x^2)=2x-x^2')
    add('4.5/2-ii', 1, '5 19 20 21 33 35',
        'Use the horizontal side of length one and the absolute vertical distance. The hypotenuse is always positive. At zero vertical distance the angle is zero.',
        'கிடைமட்டப் பக்கம் ஒன்றையும் செங்குத்துத் தொலைவின் தனிமதிப்பையும் பயன்படுத்துக. கர்ணம் எப்போதும் நேர்மம். செங்குத்துத் தொலைவு பூச்சியமாகும்போது கோணமும் பூச்சியம்.',
        r'h^2=1^2+|u|^2=1+u^2,\quad h\ge1',
        r'-\dfrac\pi2<\theta<\dfrac\pi2,\quad\cos\theta=\dfrac1h',
        at=1, check='1+tan²θ=sec²θ gives the positive reciprocal on the principal interval. At x=1/3 the result is 1.')
    add('4.5/2-iii', 1, '5 19 20 21 33 35 36',
        'The vertical coordinate is signed. The adjacent length follows from the unit hypotenuse. It is zero at both endpoints, so remove these before dividing.',
        'செங்குத்து ஆயத்திற்குக் குறி உண்டு. அலகுக் கர்ணத்திலிருந்து அடுத்த பக்கத்தின் நீளம் கிடைக்கும். இரு முனைகளிலும் அது பூச்சியமாவதால் வகுக்கும் முன் அவற்றை நீக்குக.',
        r'\sin\theta=u,\quad -1\le u\le1',
        r'\cos^2\theta=1-|u|^2,\quad \cos\theta\ge0',
        r'\cos\theta>0\iff -1<x+\dfrac12<1',
        at=1, check='On the interior cosine is positive. At x=−1/2 the tangent is 0, at either boundary cosine is 0 and tangent is undefined.')
    add('4.5/3-i', 1, '2 5 6 35',
        'Both arguments of inverse sine are between zero and one. Check the two standard acute angles using their sine values.',
        'இரு நேர்மாறு சைன் உள்ளீடுகளும் பூச்சியத்திற்கும் ஒன்றிற்கும் இடையில் உள்ளன. இரு சிறப்புக் குறுங்கோணங்களையும் அவற்றின் சைன் மதிப்புகளால் சோதிக்க.',
        r'\sin\dfrac\pi3=\dfrac{\sqrt3}2,\qquad \sin\dfrac\pi6=\dfrac12',
        check='At the inner angle π/3, cosine is 1/2. The principal inverse sine is π/6.')
    add('4.5/3-ii', 1, '2 5 19 21 35',
        'The first angle is acute, so use the positive square root. The complement has the same sine as the second acute angle.',
        'முதல் கோணம் குறுங்கோணம் என்பதால் நேர்ம வர்க்கமூலத்தை எடுக்க. அதன் குறைநிரப்புக் கோணமும் இரண்டாவது குறுங்கோணமும் சம சைன் மதிப்புடையவை.',
        r'\cos A=\sqrt{1-\dfrac9{25}}=\sqrt{\dfrac{16}{25}}=\dfrac45',
        r'\sin\left(\dfrac\pi2-A\right)=\cos A=\sin B',
        at=1, replace=1, check='The complementary 3-4-5 triangle angles have sum π/2, whose cotangent is 0/1.')
    add('4.5/3-iii', 1, '2 5 11 19 21 35',
        'The first angle is acute, so take the positive adjacent length. The second has positive cotangent and hence nonzero tangent.',
        'முதல் கோணம் குறுங்கோணம் என்பதால் நேர்ம அடுத்த பக்க நீளத்தை எடுக்க. இரண்டாவதன் கோடான்ஜெண்ட் நேர்மமாதலால் தொடுகோட்டு மதிப்பு பூச்சியமல்ல.',
        r'\cos A=\dfrac{\sqrt{5^2-3^2}}5=\dfrac45',
        r'\tan A=\dfrac{\sin A}{\cos A},\qquad \tan B=\dfrac1{\cot B}',
        at=1, check='The sum tangent numerator is 17/12 and the denominator is 1/2. Their quotient is 17/6.')
    add('4.5/3-iii', 2, '2 6 11 12 19',
        'Use the sum formula. Check the denominator before dividing the sum of the tangents by it.',
        'கூட்டுச் சூத்திரத்தில் தொடுகோட்டு மதிப்புகளின் கூட்டுத்தொகையை வகுக்கும் முன் பகுதியைச் சோதிக்க.',
        r'1-\dfrac34\cdot\dfrac23=1-\dfrac6{12}=\dfrac12>0',
        r'\tan(A+B)=\dfrac{\tan A+\tan B}{1-\tan A\tan B}',
        r'\dfrac34+\dfrac23=\dfrac{9+8}{12}=\dfrac{17}{12}', replace=1)
    add('4.5/3-iii', 3, '11 12 19',
        'Division by one half means multiplication by two.',
        'ஓர் அரையால் வகுப்பது இரண்டால் பெருக்குவதற்குச் சமம்.',
        r'\tan(A+B)=\dfrac{17}{12}\cdot2=\dfrac{17}6', replace=1)
    add('4.5/4-i', 1, '5 19 25 35',
        'Both positive inputs are smaller than one. Since inverse tangent is increasing, each angle is smaller than a quarter of pi.',
        'இரு நேர்ம உள்ளீடுகளும் ஒன்றைவிடச் சிறியவை. நேர்மாறு தொடுகோட்டுச் சார்பு அதிகரிப்பதால் ஒவ்வொரு கோணமும் பையின் கால் பங்கைவிடச் சிறியது.',
        r'0<\dfrac2{11}<1,\qquad 0<\dfrac7{24}<1',
        r'0<S<2\tan^{-1}1=2\cdot\dfrac\pi4',
        at=1, check='The angles sum to less than π/2. Their sum tangent is (48+77)/(264−14)=1/2, uniquely fixing the angle.')
    add('4.5/4-i', 2, '2 6 11 12 19',
        'Write the sum of the tangents and one minus their product over the same positive denominator. The common factor then cancels.',
        'தொடுகோட்டு மதிப்புகளின் கூட்டையும் ஒன்றிலிருந்து அவற்றின் பெருக்கற்பலனைக் கழித்த மதிப்பையும் ஒரே நேர்மப் பகுதியுடன் எழுதுக. பின் பொதுக் காரணியைச் சுருக்கலாம்.',
        r'\dfrac2{11}+\dfrac7{24}=\dfrac{2\cdot24+7\cdot11}{11\cdot24}=\dfrac{125}{264}',
        r'1-\dfrac2{11}\cdot\dfrac7{24}=\dfrac{264-14}{264}>0')
    add('4.5/4-ii', 1, '5 6 21 33 35',
        'Use Pythagoras and take positive leg lengths because both principal angles are acute.',
        'இரு முதன்மைக் கோணங்களும் குறுங்கோணங்கள் என்பதால் பிதாகரஸ் தேற்றத்தால் கிடைக்கும் நேர்மப் பக்க நீளங்களை எடுக்க.',
        r'\sqrt{5^2-3^2}=4,\qquad\sqrt{13^2-12^2}=5',
        at=1, check='For A−B, sine is 16/65 and cosine is (48+15)/65=63/65>0. This is the principal angle.')
    add('4.5/4-ii', 2, '2 6 11 13 25',
        'Expand the sine of the difference in the given order. Interchanging the angles would reverse the sign.',
        'கொடுத்த வரிசையில் கோண வித்தியாசத்தின் சைனை விரிக்க. கோணங்களை இடமாற்றினால் குறி மாறும்.',
        r'\sin(A-B)=\sin A\cos B-\cos A\sin B',
        r'=\dfrac35\cdot\dfrac{12}{13}-\dfrac45\cdot\dfrac5{13}')
    triple_sums(add)
    equations(add)


def triple_sums(add):
    add('4.5/5', 1, '2 5 6 19 24 25 31 35 36 38',
        'The printed assertion needs a branch condition. Name the three principal angles. Their cosines are positive, even when their tangents are negative.',
        'அச்சிட்ட கூற்றுக்கு முதன்மை இடைவெளி பற்றிய நிபந்தனை தேவை. மூன்று முதன்மைக் கோணங்களைக் குறிக்க. தொடுகோட்டு மதிப்புகள் எதிர்மமாக இருந்தாலும் கொசைன் மதிப்புகள் நேர்மமாகும்.',
        r'A=\tan^{-1}x,\quad B=\tan^{-1}y',
        r'C=\tan^{-1}z',
        r'S=A+B+C',
        r'K=\cos A\cos B\cos C>0',
        r'-\dfrac{3\pi}2<S<\dfrac{3\pi}2',
        check='sin S=KN, cos S=KD with K>0. Within (−3π/2,3π/2), positive cosine is equivalent to |S|<π/2.',
        blocker='The unrestricted printed identity fails at x=y=z=1. Conditional proof only, keep both assessment holds.')
    add('4.5/5', 1, '2 6 11 12 13 19',
        'Expand the sum of the first two angles by the addition formulas. Replace each sine by its tangent times its cosine. This avoids dividing by the cosine of an intermediate sum.',
        'கூட்டுச் சூத்திரங்களால் முதல் இரு கோணங்களின் கூட்டை விரிக்க. ஒவ்வொரு சைனுக்கும் தொடுகோட்டு மதிப்பையும் கொசைனையும் பெருக்கிப் பிரதியிடுக. இடைப்பட்ட கோணக் கூட்டின் கொசைனால் வகுக்கத் தேவையில்லை.',
        r'\sin A=x\cos A,\quad \sin B=y\cos B',
        r'\sin C=z\cos C',
        r'\sin(A+B)=\cos A\cos B(x+y)',
        r'\cos(A+B)=\cos A\cos B(1-xy)',
        r'\begin{aligned}\sin S&=\sin(A+B)\cos C\\&\quad+\cos(A+B)\sin C\\&=K[x+y+(1-xy)z]=KN\end{aligned}',
        r'\begin{aligned}\cos S&=\cos(A+B)\cos C\\&\quad-\sin(A+B)\sin C\\&=K[1-xy-(x+y)z]=KD\end{aligned}')
    add('4.5/5', 1, '5 19 31 35 36',
        'Within the possible range of the sum, positive cosine characterizes the principal interval exactly. Zero cosine makes the quotient undefined. A negative cosine puts the sum outside the inverse tangent range.',
        'கூட்டுத்தொகை அமையும் வீச்சில் கொசைன் நேர்மம் எனில், எனில் மட்டுமே முதன்மை இடைவெளி கிடைக்கும். கொசைன் பூச்சியமானால் ஈவு வரையறுக்கப்படாது. எதிர்மமானால் கூட்டு நேர்மாறு தொடுகோட்டின் வீச்சகத்திற்கு வெளியே இருக்கும்.',
        r'D>0\iff \cos S>0\iff |S|<\dfrac\pi2',
        r'D>0\implies \tan S=\dfrac{KN}{KD}=\dfrac ND')
    add('4.5/6', 2, '2 7 12 13 25',
        'First group the first two angles. Expanding their cosine creates the only negative product in the next line.',
        'முதல் இரு கோணங்களை ஒன்றாகத் தொகுக்க. அவற்றின் கூட்டுக் கொசைனை விரிப்பதால் அடுத்த வரியில் ஒரே ஓர் எதிர்மக் குறியுள்ள பெருக்கல் கிடைக்கிறது.',
        r'\begin{aligned}\sin(A+B+C)&=\sin(A+B)\cos C\\&\quad+\cos(A+B)\sin C\end{aligned}',
        r'\cos(A+B)=\cos A\cos B-\sin A\sin B',
        check='Each cosine factor is strictly positive. Dividing sin π=0 by their product gives x+y+z−xyz=0 without a sum-tangent restriction.')
    add('4.5/6', 3, '6 11 14 19 35',
        'All three principal angles lie strictly between the tangent poles. Replace each sine by its tangent times its positive cosine to expose the common factor.',
        'மூன்று முதன்மைக் கோணங்களும் தொடுகோட்டுச் சார்பு வரையறுக்கப்படாத இரு எல்லைகளுக்கு இடையில் உள்ளன. பொதுக் காரணி கிடைக்க ஒவ்வொரு சைனுக்கும் அதன் தொடுகோட்டு மதிப்பையும் நேர்மக் கொசைனையும் பெருக்கிப் பிரதியிடுக.',
        r'\sin A=x\cos A,\quad\sin B=y\cos B',
        r'\sin C=z\cos C',
        r'\sin(A+B+C)=Kx+Ky+Kz-Kxyz', at=1)
    add('4.5/7', 1, '5 19 35 36',
        'Tangent is increasing on the principal interval. The given strict bound excludes both the double-angle and triple-angle poles.',
        'முதன்மை இடைவெளியில் தொடுகோட்டுச் சார்பு அதிகரிக்கிறது. கொடுத்த கண்டிப்பான எல்லையால் இரட்டைக் கோணத்திற்கும் மும்மடங்குக் கோணத்திற்கும் தொடுகோட்டு மதிப்பு உண்டு.',
        r'|x|<\dfrac1{\sqrt3}=\tan\dfrac\pi6',
        r'x^2<\dfrac13\implies 1-x^2>0,\quad 1-3x^2>0',
        check='|A|<π/6 implies |3A|<π/2 and |2A|<π/3. Both compositions return the actual angles without a period correction.')
    add('4.5/7', 2, '2 6 11 12 19',
        'First add the angle to itself. For the next addition clear the common positive denominator to see why the triple-angle denominator stays nonzero.',
        'முதலில் கோணத்தைத் தன்னுடன் கூட்டுக. அடுத்த கூட்டலில் பொதுவான நேர்மப் பகுதியை நீக்கினால் மும்மடங்குக் கோணத்தின் பகுதி பூச்சியமாகாது என்பது விளங்கும்.',
        r'\tan(2A)=\dfrac{x+x}{1-x\cdot x}=\dfrac{2x}{1-x^2}',
        r'1-x\tan(2A)=\dfrac{1-x^2-2x^2}{1-x^2}>0',
        r'\tan(3A)=\dfrac{x+\tan(2A)}{1-x\tan(2A)}',
        r'=\dfrac{x(1-x^2)+2x}{1-x^2-2x^2}', replace=2)
    add('4.5/8', 2, '5 6 11 12 13 19',
        r'Use the common denominator «d». Cross products cancel in each numerator. The remaining sum of squares is positive because «y» is nonzero.',
        r'பொதுப் பகுதியை «d» என்க. இரு தொகுதிகளிலும் கலப்பு உறுப்புகள் நீங்கும். «y» பூச்சியமல்ல என்பதால் மீதமுள்ள வர்க்கங்களின் கூட்டு நேர்மம்.',
        r'd=y(x+y)\ne0',
        r'd(U-V)=x(x+y)-y(x-y)=x^2+y^2',
        r'd(1+UV)=y(x+y)+x(x-y)=x^2+y^2',
        at=1, check='Since x²+y²>0, the sign of cos S agrees with y(x+y). Within (−π,π), tangent 1 gives π/4 or −3π/4. At x=−2,y=1 the latter applies.')
    add('4.5/8', 2, '2 5 19 35 38',
        'Both principal angles have positive cosine. The cosine difference formula supplies the sign that the tangent alone cannot determine.',
        'இரு முதன்மைக் கோணங்களின் கொசைனும் நேர்மம். தொடுகோட்டு மதிப்பால் மட்டும் தீர்மானிக்க இயலாத குறியை வித்தியாசக் கொசைன் சூத்திரம் தருகிறது.',
        r'A=\tan^{-1}U,\quad B=\tan^{-1}V,\quad S=A-B',
        r'\cos S=\cos A\cos B(1+UV)',
        r'\tan S=\dfrac{U-V}{1+UV}=1,\quad -\pi<S<\pi',
        at=2, replace=1)
    add('4.5/8', 3, '12 21 35 38',
        'Select the angle with positive cosine for a positive product and the angle with negative cosine for a negative product.',
        'பெருக்கற்பலன் நேர்மமெனில் நேர்மக் கொசைன் கொண்ட கோணத்தையும் எதிர்மமெனில் எதிர்மக் கொசைன் கொண்ட கோணத்தையும் தேர்க.',
        r'S\in\left\{\dfrac\pi4,\dfrac\pi4-\pi\right\}',
        r'S=\begin{cases}\dfrac\pi4&y(x+y)>0\\[3pt]-\dfrac{3\pi}4&y(x+y)<0\end{cases}',
        replace=1)


def equations(add):
    add('4.5/9-i', 1, '5 19 20 21 36',
        'Zero is excluded by the denominators. A negative input would make both angles negative. A positive input must keep both ratios at most one. At twelve the second angle alone is a right angle.',
        'பகுதியில் பூச்சியம் வரக்கூடாது. எதிர்ம உள்ளீட்டிற்கு இரு கோணங்களும் எதிர்மம். நேர்ம உள்ளீட்டிற்கு இரு விகிதங்களும் ஒன்றை மீறக்கூடாது. பன்னிரண்டில் இரண்டாம் கோணமே ஒரு செங்கோணம்.',
        r'\left|\dfrac5x\right|\le1,\quad \left|\dfrac{12}x\right|\le1\implies |x|\ge12',
        r'x=12\implies \sin^{-1}\dfrac5{12}+\dfrac\pi2>\dfrac\pi2',
        r'x>12', replace=1,
        check='For x=13 the two sines are the ratios of complementary acute angles in a 5-12-13 triangle. The negative root gives −π/2.')
    add('4.5/9-i', 2, '2 6 12 21 23',
        'The second sine must equal the positive cosine of the first angle. Square and clear the positive square denominator, then keep only the admissible sign.',
        'இரண்டாவது சைன் மதிப்பு முதல் கோணத்தின் நேர்மக் கொசைனுக்குச் சமம். வர்க்கமாக்கி நேர்ம வர்க்கப் பகுதியை நீக்குக. பொருந்தும் குறியை மட்டும் எடுக்க.',
        r'A=\sin^{-1}\dfrac5x,\quad \cos A=\dfrac{12}x',
        r'\sin^2 A+\cos^2 A=1',
        r'5^2+12^2=x^2,\quad 25+144=169',
        r'x=\pm13,\quad x>12\implies x=13', replace=2)
    add('4.5/9-ii', 1, '2 6 14 19 35',
        'Divide the cosine double-angle identity and the unit identity by the same positive cosine square. Apply the result to both acute angles.',
        'இரட்டைக் கோணக் கொசைன் முற்றொருமையையும் சைன், கொசைன் வர்க்கக் கூட்டின் முற்றொருமையையும் ஒரே நேர்மக் கொசைன் வர்க்கத்தால் வகுக்க. இரு குறுங்கோணங்களுக்கும் பயன்படுத்துக.',
        r'\cos(2t)=\dfrac{\cos^2t-\sin^2t}{\cos^2t+\sin^2t}',
        r'=\dfrac{1-\tan^2t}{1+\tan^2t},\qquad t\in\{A,B\}',
        at=2, check='A−B is principal, so arctan((a−b)/(1+ab))=A−B even when a≤b. Doubling recovers the original equation.')
    add('4.5/9-ii', 3, '2 6 19 31 35',
        'The difference of two acute angles is already principal. Taking tangent is therefore reversible and cannot introduce additional solutions.',
        'இரு குறுங்கோணங்களின் வித்தியாசம் முதன்மை இடைவெளிக்குள்ளேயே உள்ளது. எனவே தொடுகோட்டு மதிப்பு காணும் படி மீளத்தக்கது. கூடுதல் தீர்வுகள் வராது.',
        r'|A-B|<\dfrac\pi2,\quad1+ab>0',
        r'x=\tan(A-B)=\dfrac{\tan A-\tan B}{1+\tan A\tan B}')
    add('4.5/9-iii', 2, '2 5 6 14 19',
        'Use the double-angle formula. Clearing the common denominator is reversible because the sine cannot be zero.',
        'இரட்டைக் கோணச் சூத்திரத்தைப் பயன்படுத்துக. சைன் பூச்சியமாகாது என்பதால் பொதுப் பகுதியை நீக்கும் படி மீளத்தக்கது.',
        r'\tan(2A)=\dfrac{2\tan A}{1-\tan^2 A}',
        r'A=\tan^{-1}(\cos x)',
        r'1-\cos^2 x=\sin^2 x>0',
        r'\dfrac{2\cos x}{\sin^2 x}=\dfrac2{\sin x}',
        r'2\cos x=2\sin x', replace=1,
        check='At all x=π/4+kπ, sine and cosine coincide and are nonzero. Equal tangents imply equality because both angles are principal.')
    add('4.5/9-iii', 3, '19 23 31 38',
        'Cosine now equals a nonzero sine. Divide by cosine and include all half-turns. The sine alternates sign but never vanishes.',
        'இப்போது கொசைன் பூச்சியமற்ற சைனுக்குச் சமம். கொசைனால் வகுத்து அனைத்து அரைச்சுற்றுகளையும் சேர்க்க. சைனின் குறி மாறினாலும் மதிப்பு பூச்சியமாகாது.',
        r'\tan x=1=\tan\dfrac\pi4',
        r'\sin\left(\dfrac\pi4+k\pi\right)=\dfrac{(-1)^k}{\sqrt2},\quad k\in\mathbb Z')
    add('4.5/9-iv', 1, '2 6 11 12 19 35',
        'Cotangent decreases on its principal interval, so the first angle is larger. Clear the two positive denominators in the tangent difference.',
        'முதன்மை இடைவெளியில் கோடான்ஜெண்ட் குறைவதால் முதல் கோணம் பெரியது. தொடுகோட்டு வித்தியாசத்தில் இரு நேர்மப் பகுதிகளையும் நீக்குக.',
        r'0<B<A<\dfrac\pi2,\quad x(x+2)>0',
        r'\tan(A-B)=\dfrac{\tan A-\tan B}{1+\tan A\tan B}',
        r'=\dfrac{(x+2)-x}{x(x+2)+1}=\dfrac2{(x+1)^2}',
        at=1, replace=2, check='At √3 the tangent difference is 2/(4+2√3)=2−√3=tan(π/12). The difference is acute and the second algebraic root is negative.')
    add('4.5/9-iv', 2, '6 11 12 14 19 21',
        'Write the target as the difference of two standard angles. Multiply by the conjugate to simplify the quotient. Its reciprocal is also positive.',
        'கேட்ட கோணத்தை இரு சிறப்புக் கோணங்களின் வித்தியாசமாக எழுதுக. இணைக் கோவையால் பெருக்கி ஈவைச் சுருக்குக. அதன் பெருக்கல் தலைகீழியும் நேர்மம்.',
        r'\tan\dfrac\pi{12}=\tan\left(\dfrac\pi4-\dfrac\pi6\right)=\dfrac{\sqrt3-1}{\sqrt3+1}',
        r'=\dfrac{(\sqrt3-1)^2}{3-1}=2-\sqrt3>0',
        r'(x+1)^2=\dfrac2{2-\sqrt3}=\dfrac{2(2+\sqrt3)}{4-3}',
        r'=4+2\sqrt3=(1+\sqrt3)^2', replace=3)
    add('4.5/9-iv', 3, '13 21 23 35',
        'Both square roots are possible algebraically. The negative one gives a negative input, so only the positive one can satisfy the original restriction.',
        'இயற்கணிதப்படி இரு வர்க்கமூலங்களும் கிடைக்கும். எதிர்ம மூலத்தால் எதிர்ம உள்ளீடு கிடைப்பதால் நேர்ம மூலம் மட்டுமே கொடுத்த கட்டுப்பாட்டை நிறைவு செய்யும்.',
        r'x+1=\pm(1+\sqrt3)',
        r'x=-1-(1+\sqrt3)=-2-\sqrt3<0',
        r'x=-1+(1+\sqrt3)=\sqrt3>0')
    add('4.5/10', 1, '2 4 5 7 12 19 35',
        'Denote the three angles in order by A, B and C. Each cosine is positive. In the addition formulas replace each sine by its tangent times its cosine. Factor out the product K of the cosines.',
        'மூன்று கோணங்களை வரிசையாக A, B, C என்க. ஒவ்வொரு கொசைனும் நேர்மம். கூட்டுச் சூத்திரங்களில் ஒவ்வொரு சைனுக்கும் தொடுகோட்டு மதிப்பையும் கொசைனையும் பெருக்கிப் பிரதியிடுக. கொசைன்களின் பெருக்கற்பலன் K ஐ வெளியில் எடுக்க.',
        r'u=\tan A=x-1,\quad v=\tan B=x',
        r'w=\tan C=x+1',
        r'K=\cos A\cos B\cos C>0',
        r'\sin(A+B)=\cos A\cos B(u+v)',
        r'\cos(A+B)=\cos A\cos B(1-uv)',
        r'\sin S=K[(u+v)+(1-uv)w]=KN',
        r'\cos S=K[(1-uv)-(u+v)w]=KD',
        r'N=3x-x(x^2-1)',
        r'\begin{aligned}D&=1-(x^2-x)-(x^2+x)\\&\quad-(x^2-1)\end{aligned}',
        at=1, check='N−3xD=2x(2x−1)(2x+1). All three roots give D>0, hence |S|<π/2 within its possible range, proving sufficiency.')
    add('4.5/10', 2, '5 12 15 19 20 31 35',
        'Equality requires a principal sum and thus positive cosine. Only then cross-multiply. Factor out the variable instead of dividing by it, so the zero solution remains.',
        'சமத்துவத்திற்கு கூட்டு முதன்மை இடைவெளியில் இருக்க வேண்டும். எனவே கொசைன் நேர்மம். அதன் பின்னரே குறுக்குப் பெருக்குக. பூச்சியத் தீர்வை இழக்காமல் இருக்க மாறியால் வகுக்காமல் அதைப் பொதுக் காரணியாக எடுக்க.',
        r'D>0,\quad \dfrac ND=3x',
        r'4x-x^3=6x-9x^3', r'8x^3-2x=2x(2x-1)(2x+1)=0',
        replace=2)
    add('4.5/10', 3, '23 31 35 38',
        'A sum of three principal tangent angles has magnitude below three right angles. Within this range, positive cosine forces the sum back into the principal interval, so the tangent test suffices.',
        'மூன்று முதன்மைக் கோணங்களின் கூட்டின் தனிமதிப்பு மூன்று செங்கோணங்களைவிடக் குறைவு. இந்த வீச்சில் நேர்மக் கொசைன் இருந்தால் கூட்டு முதன்மை இடைவெளிக்குள் வரும். எனவே தொடுகோட்டு மதிப்புச் சோதனை போதும்.',
        r'|S|<\dfrac{3\pi}2,\quad KD>0\implies |S|<\dfrac\pi2',
        r'S=\tan^{-1}(\tan S)=\tan^{-1}(3x)', at=1)


def examples(add):
    add('E4.1', 1, '2 6 11 13 32 35',
        'A negative sine selects the negative angle in this interval. Sine is odd, so reverse the sign of the familiar positive angle. For degrees, multiply by the number of degrees per radian.',
        'இந்த இடைவெளியில் சைன் எதிர்மமாக இருக்கக் கோணம் எதிர்மமாக வேண்டும். சைன் ஓர் ஒற்றைச் சார்பு என்பதால் அறிந்த நேர்மக் கோணத்தின் குறியை மாற்றுக. பாகையாக மாற்ற ஒரு ரேடியனுக்குரிய பாகை அளவால் பெருக்குக.',
        r'\sin(-t)=-\sin t,\quad\sin\dfrac\pi6=\dfrac12',
        r'\sin\left(-\dfrac\pi6\right)=-\dfrac12',
        r'y=-\dfrac\pi6,\quad -\dfrac\pi6\cdot\dfrac{180^\circ}{\pi}=-30^\circ',
        replace=1, check='−30° lies in [−90°,90°] and its sine is −1/2.')
    add('E4.2', 1, '2 5 24 33 36',
        'On the unit circle the sine is the vertical coordinate. Even the top point has height only one, so no real angle can produce the required height.',
        'அலகு வட்டத்தில் செங்குத்து ஆயமே சைன் மதிப்பு. உச்சிப் புள்ளியின் உயரமே ஒன்று என்பதால் கேட்ட உயரத்தை எந்த மெய்க் கோணமும் தராது.',
        r'\sin^2y=1-\cos^2y\le1,\quad 2^2=4>1',
        check='A sine of 2 would force cos² y = −3, impossible for a real y.')
    add('E4.3', 1, '2 6 13 35 40 41',
        'In (i) use the sine of a half right angle. In (ii) the angle is already in range. In (iii) the given angle is too large, so use its supplement, which has the same sine.',
        '(i) இல் செங்கோணத்தின் பாதிக்குரிய சைன் மதிப்பைப் பயன்படுத்துக. (ii) இல் கோணம் ஏற்கெனவே வீச்சில் உள்ளது. (iii) இல் கோணம் வீச்சுக்கு அப்பால் உள்ளதால் அதே சைன் மதிப்புள்ள அதன் மிகைநிரப்புக் கோணத்தை எடுக்க.',
        r'\mathrm{(i)}\quad \sin\dfrac\pi4=\dfrac{\sqrt2}2=\dfrac1{\sqrt2}',
        r'\sin^{-1}\left(\dfrac1{\sqrt2}\right)=\dfrac\pi4',
        r'\mathrm{(ii)}\quad -\dfrac\pi2<-\dfrac\pi3<0',
        r'\sin^{-1}\left(\sin\left(-\dfrac\pi3\right)\right)=-\dfrac\pi3',
        r'\mathrm{(iii)}\quad\sin(\pi-t)=\sin t',
        r'\pi-\dfrac{5\pi}6=\dfrac\pi6',
        r'\sin^{-1}\left(\sin\dfrac{5\pi}6\right)=\dfrac\pi6',
        replace=1, check='All three outputs lie in [−π/2,π/2] with respective sines √2/2, −√3/2 and 1/2.')
    add('E4.4', 1, '6 11 12 13 18 21 36',
        'Subtract two from all three terms. Dividing by a negative number reverses both inequalities. Take nonnegative square roots in increasing order, keeping the absolute value.',
        'மூன்று உறுப்புகளிலும் இரண்டைக் கழிக்க. எதிர்ம எண்ணால் வகுக்கும்போது இரு சமனின்மைக் குறிகளும் மாறும். ஏறுவரிசையில் எழுதி எதிர்மமற்ற வர்க்கமூலங்களை எடுக்க. தனிமதிப்பைக் கவனிக்க.',
        r'-1-2\le-3x^2\le1-2',
        r'\dfrac{-3}{-3}\ge x^2\ge\dfrac{-1}{-3}',
        r'\sqrt{\dfrac13}\le\sqrt{x^2}=|x|\le1',
        replace=1, check='At ±1 and ±1/√3 the inputs are −1 and 1 respectively. A smaller magnitude exceeds 1, a larger one falls below −1.')
    add('E4.4', 2, '20 21 36',
        'For negative inputs the absolute value reverses the sign. Negating the bounds exchanges their order. The positive interval keeps the original order.',
        'எதிர்ம உள்ளீட்டின் தனிமதிப்பு அதன் எதிரெண். இரு எல்லைகளின் குறியை மாற்றும்போது அவற்றின் வரிசையும் மாறும். நேர்ம இடைவெளியில் அதே வரிசை நீடிக்கும்.',
        r'x<0:\quad\dfrac1{\sqrt3}\le-x\le1',
        r'-1\le x\le-\dfrac1{\sqrt3}')
    add('E4.5', 1, '2 5 6 35',
        'The required cosine is between zero and one, so the principal angle is acute. Use the complementary angle of the familiar sine value.',
        'கேட்ட கொசைன் மதிப்பு பூச்சியத்திற்கும் ஒன்றுக்கும் இடையில் உள்ளதால் முதன்மைக் கோணம் குறுங்கோணம். அறிந்த சைன் மதிப்புக்குரிய கோணத்தின் நிரப்புக் கோணத்தை எடுக்க.',
        r'0<y<\dfrac\pi2,\quad \cos\left(\dfrac\pi2-t\right)=\sin t',
        r'\sin\dfrac\pi3=\dfrac{\sqrt3}2,\quad \dfrac\pi2-\dfrac\pi3=\dfrac\pi6',
        check='Cosine decreases on [0,π], so no other principal angle has cosine √3/2.')
    add('E4.6', 1, '2 6 13 35 38 41',
        'In (i) the negative cosine selects quadrant two. In (ii) the cosine is unchanged on reversing the sign. In (iii) reflect the angle in the horizontal axis to get the same cosine within the principal range.',
        '(i) இல் எதிர்மக் கொசைனுக்கு இரண்டாம் கால்பகுதியைத் தேர்க. (ii) இல் கோணத்தின் குறியை மாற்றினாலும் கொசைன் மாறாது. (iii) இல் கிடைமட்ட அச்சில் பிரதிபலித்தால் அதே கொசைனுடன் முதன்மை வீச்சிலுள்ள கோணம் கிடைக்கும்.',
        r'\mathrm{(i)}\quad\cos(\pi-t)=-\cos t',
        r'\cos\left(\pi-\dfrac\pi4\right)=-\dfrac1{\sqrt2}',
        r'\cos^{-1}\left(-\dfrac1{\sqrt2}\right)=\dfrac{3\pi}4',
        r'\mathrm{(ii)}\quad\cos\left(-\dfrac\pi3\right)=\cos\dfrac\pi3',
        r'\cos^{-1}\left(\cos\left(-\dfrac\pi3\right)\right)=\dfrac\pi3',
        r'\mathrm{(iii)}\quad\cos(2\pi-t)=\cos t',
        r'2\pi-\dfrac{7\pi}6=\dfrac{5\pi}6',
        r'\cos^{-1}\left(\cos\dfrac{7\pi}6\right)=\dfrac{5\pi}6',
        replace=1, check='Cosines of 3π/4, π/3, 5π/6 are −1/√2, 1/2, −√3/2, all outputs in [0,π].')
    add('E4.7', 2, '5 11 18 30 36 38 40',
        'The restriction applies to the input of inverse cosine. Bound that entire fraction by adding two to the sine bounds and dividing by three. For example, a half-turn also works even though it lies outside the principal interval of inverse sine.',
        'கட்டுப்பாடு நேர்மாறு கொசைனின் உள்ளீட்டிற்கே பொருந்தும். சைனின் எல்லைகளுடன் இரண்டைக் கூட்டி மூன்றால் வகுத்து முழுப் பின்னத்தின் எல்லைகளைக் காண்க. எடுத்துக்காட்டாக, அரைச் சுற்று நேர்மாறு சைனின் முதன்மை வீச்சுக்கு வெளியே இருந்தும் இங்கு பொருந்தும்.',
        r'\dfrac{2-1}3\le\dfrac{2+\sin x}3\le\dfrac{2+1}3',
        r'\left[\dfrac13,1\right]\subset[-1,1]',
        r'x=\pi:\quad\dfrac{2+\sin\pi}3=\dfrac23',
        check='The input stays in [1/3,1] on every period. x=π contradicts the printed restriction in both editions.')
    add('E4.8', 1, '2 5 6 12 19 35',
        'A positive tangent in this interval requires an acute angle. At a third of a half-turn, divide sine by the nonzero cosine to test the value.',
        'இந்த இடைவெளியில் தொடுகோட்டு மதிப்பு நேர்மமாக இருக்கக் கோணம் குறுங்கோணமாக வேண்டும். அரைச் சுற்றின் மூன்றில் ஒரு பங்கில் சைன் மதிப்பைப் பூச்சியமற்ற கொசைன் மதிப்பால் வகுத்துச் சரிபார்க்க.',
        r'\tan y=\dfrac{\sin y}{\cos y},\quad 0<y<\dfrac\pi2',
        r'\dfrac{\sin(\frac\pi3)}{\cos(\frac\pi3)}=\dfrac{\sqrt3}2\cdot2=\sqrt3',
        check='Since cosine is 1/2 at π/3, the ratio equals √3 and the angle lies below π/2.')
    add('E4.9', 1, '2 5 6 13 35 38 40 41',
        'Use oddness in (i). In (ii) subtract one period to reach the principal interval. In (iii) the inverse acts first and accepts every real input, so tangent recovers that input.',
        '(i) இல் ஒற்றைச் சார்பின் பண்பைப் பயன்படுத்துக. (ii) இல் முதன்மை இடைவெளியை அடைய ஒரு கால அளவைக் கழிக்க. (iii) இல் நேர்மாறுச் சார்பு முதலில் செயல்பட்டு எந்த மெய் எண்ணையும் ஏற்கும். எனவே தொடுகோட்டுச் சார்பு அந்த உள்ளீட்டையே மீண்டும் தரும்.',
        r'\mathrm{(i)}\quad\tan\left(-\dfrac\pi3\right)=-\tan\dfrac\pi3=-\sqrt3',
        r'\tan^{-1}(-\sqrt3)=-\dfrac\pi3',
        r'\mathrm{(ii)}\quad\dfrac{3\pi}5-\pi=\dfrac{(3-5)\pi}5=-\dfrac{2\pi}5',
        r'-\dfrac\pi2<-\dfrac{2\pi}5<0',
        r'\tan^{-1}\left(\tan\dfrac{3\pi}5\right)=-\dfrac{2\pi}5',
        r'\mathrm{(iii)}\quad\tan(\tan^{-1}u)=u,\quad u\in\mathbb R',
        r'\tan(\tan^{-1}2019)=2019',
        replace=1, check='−π/3 and −2π/5 are on the open principal branch. The latter differs by π from 3π/5. 2019 is a real argument.')
    add('E4.10', 1, '2 6 13 35 41',
        'The negative tangent and sine need negative principal angles. The positive cosine needs an acute angle. Test each standard angle in the forward function.',
        'எதிர்மத் தொடுகோட்டு மதிப்புக்கும் எதிர்மச் சைனுக்கும் எதிர்ம முதன்மைக் கோணங்கள் தேவை. நேர்மக் கொசைன் மதிப்பு ஒன்றைவிடக் குறைவதால் குறுங்கோணம் தேவை. ஒவ்வொரு சிறப்புக் கோணத்தையும் நேரடிச் சார்பில் சரிபார்க்க.',
        r'\tan\left(-\dfrac\pi4\right)=-1\implies \tan^{-1}(-1)=-\dfrac\pi4',
        r'\cos\dfrac\pi3=\dfrac12\implies\cos^{-1}\dfrac12=\dfrac\pi3',
        r'\sin\left(-\dfrac\pi6\right)=-\dfrac12',
        r'\sin^{-1}\left(-\dfrac12\right)=-\dfrac\pi6',
        replace=1, check='In degrees −45 + 60 − 30 = −15, which equals −π/12 radians.')
    add('E4.10', 2, '11 12 13 41',
        'Twelve is the least common multiple of the three denominators. Multiply each numerator and denominator by the same factor, keeping both minus signs.',
        'மூன்று பகுதிகளின் மீச்சிறு பொது மடங்கு பன்னிரண்டு. ஒவ்வொரு பின்னத்திலும் தொகுதியையும் பகுதியையும் ஒரே எண்ணால் பெருக்கி இரு கழித்தல் குறிகளையும் தக்கவைக்க.',
        r'-\dfrac{\pi\cdot3}{4\cdot3}+\dfrac{\pi\cdot4}{3\cdot4}-\dfrac{\pi\cdot2}{6\cdot2}',
        r'=\dfrac{(-3+4-2)\pi}{12}=-\dfrac\pi{12}', replace=1)
    add('E4.11', 1, '2 5 6 19 21 36',
        'The sine determines the square of the cosine. Since the input lies strictly between the endpoints, this square is positive. The principal angle then selects the positive root.',
        'சைனைக் கொண்டு கொசைனின் வர்க்கத்தைக் காணலாம். உள்ளீடு இரு எல்லைப் புள்ளிகளுக்கும் இடையில் உள்ளதால் இந்த வர்க்கம் நேர்மம். முதன்மைக் கோணத்திற்குப் பொருந்தும் நேர்ம மூலத்தைத் தேர்க.',
        r'\sin\theta=x,\quad \sin^2\theta+\cos^2\theta=1',
        r'|x|<1\implies x^2<1,\quad \cos^2\theta=1-x^2>0',
        check='On the open principal interval cosine is positive, hence division yields x/√(1−x²). At either endpoint tangent is undefined.')
    add('E4.12', 1, '2 5 6 19 35 36 40',
        'The reciprocal of cosecant is sine. The lower endpoint is allowed because its sine is nonzero.',
        'கோசீகண்டின் பெருக்கல் தலைகீழி சைன். கீழ் எல்லைப் புள்ளியில் சைன் பூச்சியமில்லை என்பதால் அப்புள்ளி அனுமதிக்கப்படும்.',
        r'\operatorname{cosec}y=-1\implies\sin y=\dfrac1{-1}=-1',
        r'\sin\left(-\dfrac\pi2\right)=-1',
        check='−π/2 is included for inverse cosecant and 2π/3 is included for inverse secant. Their reciprocal ratios are −1 and −2.')
    add('E4.12', 2, '2 6 13 35',
        'A negative secant means a negative cosine. In its principal range this value occurs in quadrant two, at the supplement of the reference angle.',
        'சீகண்ட் எதிர்மம் எனில் கொசைனும் எதிர்மம். முதன்மை வீச்சில் இந்த மதிப்பு இரண்டாம் கால்பகுதியில் குறிப்புக் கோணத்தின் மிகைநிரப்புக் கோணத்திற்குக் கிடைக்கும்.',
        r'\cos(\pi-t)=-\cos t,\quad\cos\dfrac\pi3=\dfrac12',
        r'y=\pi-\dfrac\pi3=\dfrac{2\pi}3')
    add('E4.13', 1, '2 6 11 12 14 19 35 41',
        'Take the reciprocal to recover cosine. Write three as the square of its positive square root and cancel the common nonzero factor. The minus sign places the angle in quadrant two.',
        'பெருக்கல் தலைகீழியை எடுத்துக் கொசைன் காண்க. மூன்றை அதன் நேர்ம வர்க்கமூலத்தின் வர்க்கமாக எழுதி, பூச்சியமற்ற பொதுக் காரணியை நீக்குக. எதிர்மக் குறியால் கோணம் இரண்டாம் கால்பகுதியில் அமையும்.',
        r'\cos\theta=-\dfrac3{2\sqrt3}=-\dfrac{\sqrt3\cdot\sqrt3}{2\sqrt3}',
        r'=-\dfrac{\sqrt3}2=-\cos\dfrac\pi6',
        r'\cos\left(\pi-\dfrac\pi6\right)=-\cos\dfrac\pi6',
        r'\theta=\pi-\dfrac\pi6=\dfrac{5\pi}6',
        replace=1, check='sec(5π/6)=−2/√3=−2√3/3, and the argument has magnitude above 1.')
    add('E4.14', 2, '2 4 6 12 15 33',
        'Cotangent is adjacent side over opposite side. Choose those lengths in the given ratio. For hypotenuse h use Pythagoras, then divide the adjacent length by h to obtain cosine.',
        'கோடான்ஜெண்ட் என்பது அடுத்துள்ள பக்கத்திற்கும் எதிர்ப்பக்கத்திற்கும் உள்ள விகிதம். கொடுத்த விகிதத்தில் நீளங்களைத் தேர்க. பிதாகரஸ் தேற்றத்தால் கர்ணம் h காண்க. அடுத்துள்ள பக்க நீளத்தை h ஆல் வகுத்தால் கொசைன் கிடைக்கும்.',
        r'h^2=1^2+7^2=50=25\cdot2',
        r'h=\sqrt{25}\sqrt2=5\sqrt2,\quad \cos\theta=\dfrac1h',
        check='The adjacent/opposite ratio is 1/7, and cos²θ=1/(1+7²)=1/50 with positive cosine.')
    add('E4.15', 2, '2 5 12 21 33 35 36',
        'The hypotenuse is a length, so its square root gives the absolute value. Dividing it by the adjacent side gives a positive secant on both input intervals.',
        'கர்ணம் ஒரு நீளம். எனவே வர்க்கமூலம் எடுக்கும்போது தனிமதிப்பு கிடைக்கும். அதை அடுத்துள்ள பக்க நீளத்தால் வகுத்தால் இரு உள்ளீட்டு இடைவெளிகளிலும் நேர்மச் சீகண்ட் கிடைக்கும்.',
        r'h^2=1^2+\left(\sqrt{x^2-1}\right)^2=x^2',
        r'h=|x|,\quad \sec\alpha=\dfrac{|x|}1=|x|',
        r'\alpha=\sec^{-1}|x|',
        check='At x=−2 the acute angle is π/3 and inverse secant gives 2π/3. Equality holds precisely for x>1 in the stated domain.')
    add('E4.15', 2, '13 20 21 30 35',
        'For a negative input the printed equality fails. The supplement of the acute angle has the required negative secant and lies in the second quadrant.',
        'எதிர்ம உள்ளீட்டிற்கு அச்சிலுள்ள சமன்பாடு பொருந்தாது. குறுங்கோணத்தின் மிகைநிரப்புக் கோணத்திற்கு வேண்டிய எதிர்மச் சீகண்ட் கிடைக்கும். அது இரண்டாம் கால்பகுதியில் அமையும்.',
        r'x<-1:\quad \sec(\pi-\alpha)=-|x|=x',
        r'\sec^{-1}x=\pi-\alpha\ne\alpha',
        at=1)

    bounds_and_branches(add)
    proofs_and_equations(add)


def bounds_and_branches(add):
    add('E4.16', 1, '2 4 5 7 25 35',
        r'Both inverses need «-1\le x\le1». Let the inverse cosine angle be «t». Its complement has sine «x» and lies in the principal sine range. This explains why grouping one copy of each inverse helps.',
        r'இரு நேர்மாறுச் சார்புகளுக்கும் «-1\le x\le1» தேவை. நேர்மாறு கொசைன் கோணத்தை «t» என்க. அதன் நிரப்புக் கோணத்தின் சைன் «x». அது சைனின் முதன்மை வீச்சில் உள்ளது. எனவே ஒவ்வொரு நேர்மாறுச் சார்பிலிருந்தும் ஓர் உறுப்பைச் சேர்க்கலாம்.',
        r't=\cos^{-1}x,\quad 0\le t\le\pi',
        r'-\dfrac\pi2\le\dfrac\pi2-t\le\dfrac\pi2',
        r'\sin\left(\dfrac\pi2-t\right)=\cos t=x',
        r'\sin^{-1}x=\dfrac\pi2-t',
        r'\sin^{-1}x+2t=\dfrac\pi2-t+2t=\dfrac\pi2+t',
        replace=1, check='The expression is π/2+arccos x. x=1 reaches π/2 and x=−1 reaches 3π/2.')
    add('E4.16', 2, '11 12 32 36 37',
        'The lower and upper bounds are attained because inverse cosine includes both endpoints of its range.',
        'நேர்மாறு கொசைனின் வீச்சில் இரு எல்லைப் புள்ளிகளும் உள்ளதால் கீழ், மேல் எல்லை மதிப்புகள் இரண்டுமே கிடைக்கும்.',
        r'\dfrac\pi2+0\le\dfrac\pi2+t\le\dfrac\pi2+\pi',
        r'\dfrac\pi2\le\sin^{-1}x+2\cos^{-1}x\le\dfrac{3\pi}2',
        r'x=1:\ t=0,\qquad x=-1:\ t=\pi',
        replace=1)
    add('E4.17', 1, '2 6 12 13 17 35 38 41',
        'For cosine remove two full turns. For tangent remove one half-turn. For secant reflect across the horizontal axis, preserving the nonzero cosine. Each resulting angle is on the corresponding principal branch.',
        'கொசைனுக்கு இரு முழுச் சுற்றுகளையும் தொடுகோட்டுக்கு ஓர் அரைச் சுற்றையும் நீக்குக. சீகண்டிற்குக் கிடைமட்ட அச்சில் பிரதிபலித்தால் பூச்சியமற்ற கொசைன் மாறாது. கிடைக்கும் ஒவ்வொரு கோணமும் அதற்குரிய முதன்மை வீச்சில் உள்ளது.',
        r'\mathrm{(i)}\quad \dfrac{13\pi}3-4\pi=\dfrac\pi3\in[0,\pi]',
        r'\cos^{-1}\left(\cos\dfrac{13\pi}3\right)=\dfrac\pi3',
        r'\mathrm{(ii)}\quad\dfrac{3\pi}4-\pi=-\dfrac\pi4',
        r'-\dfrac\pi2<-\dfrac\pi4<\dfrac\pi2',
        r'\tan^{-1}\left(\tan\dfrac{3\pi}4\right)=-\dfrac\pi4',
        r'\mathrm{(iii)}\quad 2\pi-\dfrac{5\pi}3=\dfrac\pi3',
        r'\cos\dfrac{5\pi}3=\cos\dfrac\pi3=\dfrac12\ne0',
        r'\sec^{-1}\left(\sec\dfrac{5\pi}3\right)=\dfrac\pi3',
        replace=1, check='The reduced angles preserve cosine 1/2, tangent −1 and secant 2. Since 3π<10<7π/2, 3π−10 is principal and has the original sine.')
    add('E4.17', 1, '2 6 13 17 35 38',
        'For (iv), ten is in radians. Subtract a full turn, then take the supplement to preserve sine. The resulting angle is negative and above the lower endpoint.',
        '(iv) இல் பத்து என்பது ரேடியன் அளவு. ஒரு முழுச் சுற்றைக் கழித்த பின் அதே சைனைப் பெற மிகைநிரப்புக் கோணத்தை எடுக்க. கிடைத்த கோணம் எதிர்மம். அது கீழ் எல்லையைவிடப் பெரியது.',
        r'\mathrm{(iv)}\quad 3\pi<10<\dfrac{7\pi}2',
        r'\pi<10-2\pi<\dfrac{3\pi}2',
        r'\sin 10=\sin(10-2\pi)',
        r'=\sin\big(\pi-(10-2\pi)\big)=\sin(3\pi-10)',
        r'-\dfrac\pi2<3\pi-10<0',
        r'\sin^{-1}(\sin 10)=3\pi-10', at=1)
    add('E4.18', 1, '6 11 12 13 35',
        'The inner angle has negative sine and is in the inverse sine interval. Subtracting this negative angle adds its magnitude.',
        'உட்கோணத்தின் சைன் எதிர்மம். அக்கோணம் நேர்மாறு சைனின் வீச்சில் உள்ளது. இந்த எதிர்மக் கோணத்தைக் கழிப்பது அதன் தனிமதிப்பைக் கூட்டுவதற்குச் சமம்.',
        r'\sin\left(-\dfrac\pi6\right)=-\dfrac12',
        r'\dfrac\pi3-\left(-\dfrac\pi6\right)=\dfrac{2\pi+\pi}6=\dfrac\pi2',
        r'\sin\dfrac\pi2=1', replace=1,
        check='(i) π/3+π/6=π/2. (ii) 2(3/4)²−1=1/8. (iii) At a=−2,−1,0,1/2,1,2 the branches give 3/4,0,0,4/3,undefined,undefined.')
    add('E4.18', 2, '2 5 11 12 21 35',
        'The original cosine lies strictly between zero and one. The angle and its half are acute, so the double-angle formula requires a positive square root here.',
        'கொடுத்த கொசைன் மதிப்பு பூச்சியத்திற்கும் ஒன்றுக்கும் இடையில் உள்ளது. கோணமும் அதன் பாதியும் குறுங்கோணங்கள் என்பதால் இரட்டைக் கோணச் சூத்திரத்தில் நேர்ம வர்க்கமூலத்தை எடுக்க.',
        r'0<\dfrac\theta2<\dfrac\pi4',
        r'2\cos^2\dfrac\theta2-1=\cos\theta=\dfrac18',
        r'2\cos^2\dfrac\theta2=1+\dfrac18=\dfrac98',
        r'\cos\dfrac\theta2=\sqrt{\dfrac9{16}}=\dfrac34',
        replace=1)
    add('E4.18', 3, '2 4 5 6 7 19 35 40',
        r'Put «u=\tan^{-1}a». Divide the sine and cosine double-angle formulas by «1=\cos^2u+\sin^2u» and cancel «\cos^2u>0». Cosine is even, so its inverse recovers the magnitude of the doubled angle.',
        r'«u=\tan^{-1}a» என்க. சைன், கொசைன் இரட்டைக் கோணச் சூத்திரங்களை «1=\cos^2u+\sin^2u» ஆல் வகுத்து «\cos^2u>0» என்னும் பொதுக் காரணியை நீக்குக. கொசைன் இரட்டைச் சார்பு என்பதால் அதன் நேர்மாறு இரட்டைக் கோணத்தின் தனிமதிப்பைத் தரும்.',
        r't=2u,\quad -\dfrac\pi2<u<\dfrac\pi2',
        r'\sin t=\dfrac{2\sin u\cos u}{\cos^2u+\sin^2u}=\dfrac{2a}{1+a^2}',
        r'\cos t=\dfrac{\cos^2u-\sin^2u}{\cos^2u+\sin^2u}=\dfrac{1-a^2}{1+a^2}',
        r'\cos t=\cos|t|,\quad 0\le|t|<\pi')
    add('E4.18', 4, '4 5 19 20 21 35 36',
        r'Call the angle inside tangent «S». Inverse tangent increases and takes «1» to «\dfrac\pi4». This puts the doubled angle inside the principal sine interval for these inputs. At the positive endpoint the final tangent has zero denominator.',
        r'தொடுகோட்டுச் சார்பின் உட்கோணத்தை «S» என்க. நேர்மாறு தொடுகோட்டுச் சார்பு அதிகரிக்கும். «1» இல் அதன் மதிப்பு «\dfrac\pi4». ஆகவே இவ்வுள்ளீடுகளுக்கு இரட்டைக் கோணம் சைனின் முதன்மை இடைவெளியில் அமையும். நேர்ம எல்லைப் புள்ளியில் இறுதித் தொடுகோட்டு மதிப்பின் பகுதி பூச்சியம்.',
        r'|a|\le1\implies |t|\le\dfrac\pi2',
        r'S=\dfrac{t+|t|}2',
        r'-1\le a\le0:\quad S=\dfrac{t-t}2=0,\quad\tan S=0',
        r'0<a<1:\quad S=t,\quad1-a^2>0',
        r'\tan S=\dfrac{\sin t}{\cos t}=\dfrac{2a}{1-a^2}',
        r'a=1:\quad S=\dfrac\pi2,\quad\cos S=0')
    add('E4.18', 5, '2 5 13 19 21 35 36 38',
        'For larger magnitudes, reflect to an angle with the same sine in its principal interval. Positive inputs here give a right angle inside tangent. Negative inputs give an acute angle, so the quotient exists.',
        'தனிமதிப்பு ஒன்றைவிடப் பெரிதானால் பிரதிபலிப்பால் அதே சைனுள்ள முதன்மைக் கோணத்தைக் காண்க. இங்கு நேர்ம உள்ளீட்டிற்கு உட்கோணம் செங்கோணம். எதிர்ம உள்ளீட்டிற்கு உட்கோணம் குறுங்கோணம் என்பதால் ஈவு உண்டு.',
        r'a>1:\quad \dfrac\pi2<t<\pi,\quad\sin(\pi-t)=\sin t',
        r'S=\dfrac{\pi-t+t}2=\dfrac\pi2,\quad \cos S=0',
        r'a<-1:\quad-\pi<t<-\dfrac\pi2',
        r'\sin(-\pi-t)=\sin t,\quad -\dfrac\pi2<-\pi-t<0',
        r'S=\dfrac{-\pi-t-t}2=-\dfrac\pi2-t',
        r'\sin S=-\cos t,\quad\cos S=-\sin t>0',
        r'\tan S=\dfrac{-\cos t}{-\sin t}=\dfrac{1-a^2}{2a}')
    add('E4.19', 1, '2 5 6 19 21 35 36 41',
        'The principal angle lies above the horizontal axis, so sine takes the positive square root. Excluding zero for the cosine allows division. Keep its sign in the denominator.',
        'முதன்மைக் கோணத்தின் முடிவுப்புள்ளி கிடைமட்ட அச்சிற்கு மேலே உள்ளதால் சைனுக்கு நேர்ம வர்க்கமூலத்தை எடுக்க. கொசைன் பூச்சியமில்லை என்பதால் வகுக்கலாம். அதன் குறியைப் பகுதியில் தக்கவைக்க.',
        r'\cos\theta=x\ne0,\quad \sin^2\theta=1-\cos^2\theta',
        r'\sin\theta=\sqrt{1-x^2}>0',
        r'\tan(\cos^{-1}x)=\tan\theta=\dfrac{\sin\theta}{\cos\theta}',
        r'=\dfrac{\sqrt{1-x^2}}x',
        replace=1, check='For x=−1/2 the angle is 2π/3 and the ratio is −√3. The numerator stays positive and the sign follows x on both intervals.')
    add('E4.20', 1, '2 5 6 12 19 21 35',
        'Let the second angle be the principal secant angle. Taking the reciprocal gives a positive cosine below one, so the angle is acute. Its sine therefore uses the positive root and determines the same angle uniquely.',
        'இரண்டாம் கோணத்தைச் சீகண்டின் முதன்மைக் கோணமாக எடுக்க. பெருக்கல் தலைகீழி எடுத்தால் ஒன்றைவிடக் குறைந்த நேர்மக் கொசைன் கிடைப்பதால் கோணம் குறுங்கோணம். எனவே நேர்ம வர்க்கமூலமாகக் கிடைக்கும் சைன் அதே கோணத்தைத் தனித்துத் தீர்மானிக்கும்.',
        r'\theta=\sec^{-1}\dfrac54,\quad \cos\theta=\dfrac45',
        r'\sin\theta=\sqrt{1-\dfrac{16}{25}}=\sqrt{\dfrac9{25}}=\dfrac35',
        r'0<\theta<\dfrac\pi2\implies \theta=\sin^{-1}\dfrac35',
        replace=1, check='Both acute angles have sine 3/5 and cosine 4/5. The addition formula gives (12+12)/25=24/25.')
    add('E4.20', 2, '2 5 6 11 12 29 35',
        r'Both angles equal «\theta». Use the double-angle formula with the sine and cosine found above.',
        r'இரு கோணங்களும் «\theta» என்பதால் அவற்றின் கூடுதல் «2\theta». மேலே கண்ட சைன், கொசைன் மதிப்புகளை இரட்டைக் கோணச் சூத்திரத்தில் பிரதியிடுக.',
        r'\sin\left(\sin^{-1}\dfrac35+\sec^{-1}\dfrac54\right)=\sin(2\theta)',
        r'\sin(2\theta)=2\sin\theta\cos\theta',
        r'=2\cdot\dfrac35\cdot\dfrac45=\dfrac{24}{25}',
        replace=1)


def proofs_and_equations(add):
    add('E4.21', 1, '2 5 11 12 19 25 35',
        'For two principal tangent angles, the cosine of their sum has the sign of one minus the product of the inputs. Here it is positive, so the sum lies in the principal interval. Use sixths for both terms of the quotient.',
        'இரு முதன்மைத் தொடுகோட்டுக் கோணங்களின் கூட்டுக் கொசைனின் குறி, ஒன்றிலிருந்து உள்ளீடுகளின் பெருக்கற்பலனைக் கழித்தால் வரும் குறியே. இது நேர்மம் என்பதால் கூடுதல் முதன்மை இடைவெளியில் உள்ளது. ஈவின் இரு உறுப்புகளுக்கும் ஆறைப் பொதுப் பகுதியாக்குக.',
        r'A=\tan^{-1}\dfrac12,\quad B=\tan^{-1}\dfrac13',
        r'\cos(A+B)=\cos A\cos B(1-\tan A\tan B)',
        r'\dfrac12+\dfrac13=\dfrac{3+2}6=\dfrac56',
        r'1-\dfrac12\cdot\dfrac13=\dfrac56>0',
        r'\tan^{-1}\left(\dfrac{\frac56}{\frac56}\right)=\tan^{-1}1=\dfrac\pi4',
        replace=1, check='(i) Numerator and denominator both equal 5/6. (ii) After doubling, the sum has tangent (31/21)/(17/21)=31/17 and positive cosine.')
    add('E4.21', 2, '5 6 11 12 19 35 41',
        'Doubling the first angle is valid since its tangent lies between zero and one. Before adding the next angle, verify again that the product is below one. This time use twenty-one as the common denominator.',
        'முதல் கோணத்தின் தொடுகோட்டு மதிப்பு பூச்சியத்திற்கும் ஒன்றுக்கும் இடையில் இருப்பதால் இரட்டிப்புச் சூத்திரம் பொருந்தும். அடுத்த கோணத்தைக் கூட்டும் முன் பெருக்கற்பலன் ஒன்றைவிடக் குறைவு என்பதை மீண்டும் சரிபார்க்க. இம்முறை இருபத்தொன்றைப் பொதுப் பகுதியாக்குக.',
        r'2\tan^{-1}\dfrac12=\tan^{-1}\left(\dfrac1{1-\frac14}\right)',
        r'=\tan^{-1}\dfrac43,\quad \dfrac43\cdot\dfrac17=\dfrac4{21}<1',
        r'\dfrac43+\dfrac17=\dfrac{28+3}{21}=\dfrac{31}{21}',
        r'1-\dfrac4{21}=\dfrac{17}{21}>0',
        r'\tan^{-1}\dfrac43+\tan^{-1}\dfrac17',
        r'=\tan^{-1}\left(\dfrac{\frac{31}{21}}{\frac{17}{21}}\right)=\tan^{-1}\dfrac{31}{17}',
        replace=1)
    add('E4.22', 1, '2 5 6 21 35',
        'All three cosine values are strictly between zero and one. Their principal angles are acute. Take the positive square roots when recovering the two sines.',
        'மூன்று கொசைன் மதிப்புகளும் பூச்சியத்திற்கும் ஒன்றுக்கும் இடையில் உள்ளன. அவற்றின் முதன்மைக் கோணங்கள் குறுங்கோணங்கள். இரு சைன்களையும் காணும்போது நேர்ம வர்க்கமூலங்களை எடுக்க.',
        r'0<\alpha<\dfrac\pi2,\quad0<\beta<\dfrac\pi2',
        r'\sin\alpha=\sqrt{1-\cos^2\alpha}=\sqrt{1-x^2}',
        r'\sin\beta=\sqrt{1-y^2}',
        check='The supplement gives −z=xy−√((1−x²)(1−y²)). Squaring positive quantities and removing x²y² yields precisely the target.')
    add('E4.22', 2, '2 6 11 13',
        'Expand the cosine of the sum. The product of the sines is subtracted. The supplementary angle on the other side reverses the sign of the cosine.',
        'கூட்டுக் கோணத்தின் கொசைனை விரிக்க. சைன்களின் பெருக்கற்பலனைக் கழிக்க வேண்டும். மறுபுறம் மிகைநிரப்புக் கோணத்தால் கொசைனின் குறி மாறும்.',
        r'\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta',
        r'\cos(\pi-\cos^{-1}z)=-\cos(\cos^{-1}z)=-z',
        r'xy-\sqrt{1-x^2}\sqrt{1-y^2}=-z',
        replace=1)
    add('E4.22', 3, '11 12 13 14 18 25 41',
        'Both sides are positive. The square of the sum includes twice the product. Subtract the common fourth-degree term from both sides, then add the two squared variables on the right to both sides.',
        'இருபுறமும் நேர்மம். கூட்டின் வர்க்கத்தில் இரு உறுப்புகளின் பெருக்கற்பலன் இருமுறை வரும். பொதுவான நான்காம் படி உறுப்பை இருபுறமும் கழிக்க. பிறகு வலப்புறத்தில் கழிக்கப்படும் இரு வர்க்கங்களையும் இருபுறமும் கூட்டுக.',
        r'(xy+z)^2=(1-x^2)(1-y^2)',
        r'\begin{aligned}x^2y^2+2xyz+z^2&=1-x^2-y^2\\&\quad+x^2y^2\end{aligned}',
        r'2xyz+z^2=1-x^2-y^2',
        r'x^2+y^2+z^2+2xyz=1',
        replace=1)
    add('E4.23', 1, '2 4 5 6 19 20 38',
        'Every adjacent denominator and the final denominator must be nonzero. The common difference is the later term minus the earlier term. Substitute their tangents in this same order.',
        'அடுத்தடுத்த உறுப்புகளுக்கான ஒவ்வொரு பகுதியும் இறுதிப் பகுதியும் பூச்சியமாகக் கூடாது. பிந்தைய உறுப்பிலிருந்து முந்தைய உறுப்பைக் கழித்தால் பொது வித்தியாசம் கிடைக்கும். அதே வரிசையில் தொடுகோட்டு மதிப்புகளைப் பிரதியிடுக.',
        r'1+a_{k-1}a_k\ne0,\quad 2\le k\le n',
        r'1+a_1a_n\ne0,\quad d=a_k-a_{k-1}',
        r'\tan(A-B)=\dfrac{\tan A-\tan B}{1+\tan A\tan B}',
        r'\tan(\theta_k-\theta_{k-1})=\dfrac{a_k-a_{k-1}}{1+a_{k-1}a_k}',
        r'=\dfrac d{1+a_{k-1}a_k}', replace=1,
        check='Each summand equals the angle difference modulo π. Thus their sum has tangent tan(θn−θ1), defined iff 1+a₁aₙ≠0 once adjacent denominators exist.')
    add('E4.23', 2, '4 11 13 14 35 38 41',
        r'Call each summand «b_k». A difference may fall outside the principal interval, so keep the integer period correction «j_k\pi». Each interior angle occurs once with either sign. The integer corrections add to another integer multiple of the period.',
        r'ஒவ்வொரு கூட்டுறுப்பையும் «b_k» என்க. கோண வித்தியாசம் முதன்மை இடைவெளிக்கு வெளியே அமையலாம். எனவே காலத்தின் முழு எண் மடங்கான «j_k\pi» ஐத் தக்கவைக்க. ஒவ்வொரு இடைக்கோணமும் நேர்ம, எதிர்மக் குறிகளுடன் தலா ஒருமுறை வரும். காலத்தின் முழு எண் மடங்குகளின் கூட்டும் அதன் முழு எண் மடங்கே.',
        r'b_k=\tan^{-1}\left(\dfrac d{1+a_{k-1}a_k}\right)',
        r'b_k=\theta_k-\theta_{k-1}+j_k\pi,\quad j_k\in\mathbb Z',
        r'(\theta_2-\theta_1)+(\theta_3-\theta_2)=\theta_3-\theta_1',
        r'j=\sum_{k=2}^n j_k\in\mathbb Z',
        r'\sum_{k=2}^n b_k=\theta_n-\theta_1+j\pi', replace=1)
    add('E4.23', 3, '5 19 25 38',
        'The cosine of the final difference is nonzero by the endpoint condition. Thus the last tangent exists even if some intermediate partial sum has no tangent.',
        'முதல், கடைசி உறுப்புகளுக்கான நிபந்தனையால் இறுதிக் கோண வித்தியாசத்தின் கொசைன் பூச்சியமல்ல. இடையில் ஒரு பகுதிக் கூட்டிற்குத் தொடுகோட்டு மதிப்பு இல்லாவிட்டாலும் இறுதிக் கூட்டிற்கு அது உண்டு.',
        r'\cos(\theta_n-\theta_1)',
        r'=\cos\theta_n\cos\theta_1(1+a_na_1)\ne0')
    add('E4.24', 1, '2 4 5 6 19 31 35 41',
        'Name the principal angle of the positive input. Its difference from a quarter of a half-turn lies in the principal tangent interval. The difference formula therefore gives an exact angle equality.',
        'நேர்ம உள்ளீட்டிற்குரிய முதன்மைக் கோணத்தைக் குறிக்க. அரைச் சுற்றின் கால் பங்கிலிருந்து அதைக் கழித்தால் தொடுகோட்டின் முதன்மை இடைவெளிக்குள் அமையும். எனவே வித்தியாசச் சூத்திரத்தால் கோணச் சமத்துவம் கிடைக்கும்.',
        r'A=\tan^{-1}x,\quad 0<A<\dfrac\pi2',
        r'-\dfrac\pi4<\dfrac\pi4-A<\dfrac\pi4',
        r'\tan\left(\dfrac\pi4-A\right)=\dfrac{1-x}{1+x},\quad1+x>0',
        r'\dfrac\pi4-A=\dfrac A2\iff \dfrac\pi4=\dfrac{3A}2',
        r'A=\dfrac23\cdot\dfrac\pi4=\dfrac\pi6', replace=1,
        check='At 1/√3 the left angle is π/4−π/6=π/12, the right is π/12, and all transformations on x>0 are reversible.')
    add('E4.25', 2, '5 18 31 35 36',
        'Applying strictly increasing sine preserves the inequality in both directions here. At the lower boundary the two inverse angles coincide. At the upper boundary the first angle is strictly larger.',
        'இந்த இடைவெளியில் சைன் கண்டிப்பாக அதிகரிப்பதால் சமனின்மை இரு திசைகளிலும் பொருந்தும். கீழ் எல்லையில் இரு நேர்மாறுக் கோணங்களும் சமம். மேல் எல்லையில் முதல் கோணம் பெரியது.',
        r'\sin^{-1}x>\dfrac\pi4\iff x>\sin\dfrac\pi4=\dfrac1{\sqrt2}',
        r'x=\dfrac1{\sqrt2}:\quad\sin^{-1}x=\cos^{-1}x=\dfrac\pi4',
        r'x=1:\quad\sin^{-1}1=\dfrac\pi2>0=\cos^{-1}1',
        check='The difference 2arcsin x−π/2 is strictly increasing on [−1,1], vanishes at 1/√2 and reaches π/2 at 1.')
    add('E4.26', 1, '2 5 19 21 36 40',
        'Cotangent divides cosine by sine. The numerator may vanish at either endpoint. Only the zero sine at the middle would prevent division.',
        'கொசைனைச் சைனால் வகுத்தால் கோடான்ஜெண்ட் கிடைக்கும். இரு முனைகளிலும் தொகுதி பூச்சியமாகலாம். நடுவில் சைன் பூச்சியமாகும்போது மட்டும் வகுக்க இயலாது.',
        r'\sin\theta=x\ne0,\quad\cot\theta=\dfrac{\cos\theta}{\sin\theta}',
        r'\cos^2\theta=1-\sin^2\theta=1-x^2',
        r'x=\pm1\implies \cot\theta=\dfrac0{\pm1}=0',
        check='The principal angle has nonnegative cosine, zero only at ±π/2. The denominator keeps the sign of x and excludes exactly zero.')
    add('E4.27', 1, '2 5 6 11 12 19 35',
        'The condition makes the sum denominator positive. Since each cosine is positive, the sum also has positive cosine and lies in the principal interval. Cross-multiplication is now valid.',
        'கொடுத்த நிபந்தனையால் கூட்டுச் சூத்திரத்தின் பகுதி நேர்மம். ஒவ்வொரு கொசைனும் நேர்மம் என்பதால் கூட்டுக் கொசைனும் நேர்மம். எனவே கூட்டு முதன்மை இடைவெளியில் உள்ளது. இப்போது குறுக்குப் பெருக்கலாம்.',
        r'1-(2x)(3x)=1-6x^2>0',
        r'\dfrac{2x+3x}{1-6x^2}=\tan\dfrac\pi4=1',
        r'5x=1-6x^2\iff 6x^2+5x-1=0',
        replace=1, check='At 1/6 the product is 1/6 and the sum tangent is (5/6)/(5/6)=1. The other root −1 violates the bound.')
    add('E4.27', 2, '11 12 13 15',
        'Split the middle term into six times the variable minus the variable. This produces the same binomial in both groups.',
        'நடுஉறுப்பை மாறியின் ஆறு மடங்கிலிருந்து மாறியைக் கழித்ததாக எழுதுக. இரு தொகுதிகளிலும் ஒரே ஈருறுப்புக் கோவை கிடைக்கும்.',
        r'6x^2+6x-x-1=6x(x+1)-(x+1)',
        r'=(6x-1)(x+1)')
    add('E4.27', 3, '5 23 30 35',
        'For the remaining root both angles are acute and their sum has positive cosine. Its tangent confirms the required angle.',
        'எஞ்சிய மூலத்திற்கு இரு கோணங்களும் குறுங்கோணங்கள். கூட்டுக் கொசைன் நேர்மம். கூட்டின் தொடுகோட்டு மதிப்பால் கேட்ட கோணம் உறுதியாகிறது.',
        r'x=\dfrac16:\quad 6x^2=\dfrac16<1',
        r'\dfrac{\frac13+\frac12}{1-\frac16}=\dfrac{\frac56}{\frac56}=1')
    add('E4.28', 1, '2 4 5 6 11 12 19 23 35',
        'Exclude both poles and name the two tangent inputs. A solution must have sum tangent one. This is only a necessary test until the actual angle is checked. Form the denominator first to justify division.',
        'இரு பகுதிகளையும் பூச்சியமாக்கும் மதிப்புகளை நீக்கி இரு தொடுகோட்டு உள்ளீடுகளைக் குறிக்க. தீர்வுக்குக் கூட்டின் தொடுகோட்டு மதிப்பு ஒன்றாக வேண்டும். கோணத்தைச் சரிபார்க்கும்வரை இது தேவையான நிபந்தனை மட்டுமே. வகுக்க இயலுமா என முதலில் பகுதியைக் காண்க.',
        r'x\ne\pm2,\quad u=\dfrac{x-1}{x-2},\quad v=\dfrac{x+1}{x+2}',
        r'uv=\dfrac{x^2-1}{x^2-4}',
        r'1-uv=\dfrac{x^2-4-(x^2-1)}{x^2-4}=\dfrac{-3}{x^2-4}\ne0',
        r'\dfrac{u+v}{1-uv}=\tan\dfrac\pi4=1',
        replace=1, check='For both roots uv=1/7, u+v=6/7. Then cos(sum)>0 and tan(sum)=1 within (−π,π), hence sum=π/4.')
    add('E4.28', 2, '11 12 13 14 19 21 41',
        'Expand both products in the numerator. The linear terms have opposite signs. Cancel the common nonzero denominator of the two fractions, then take both square roots.',
        'தொகுதியிலுள்ள இரு பெருக்கல்களையும் விரிக்க. முதற்படி உறுப்புகள் எதிரெதிர்க் குறிகளைக் கொண்டவை. இரு பின்னங்களின் பூச்சியமற்ற பொதுப் பகுதியை நீக்கி இரு வர்க்கமூலங்களையும் எடுக்க.',
        r'(x-1)(x+2)=x^2+x-2',
        r'(x+1)(x-2)=x^2-x-2',
        r'u+v=\dfrac{2x^2-4}{x^2-4}',
        r'\dfrac{2x^2-4}{-3}=1\implies 2x^2=4-3=1',
        r'x^2=\dfrac12\implies x=\pm\dfrac1{\sqrt2}', replace=1)
    add('E4.28', 2, '5 23 30 31 35 38',
        'For each root the product is below one, so the sum of the two principal angles has positive cosine. Between minus and plus a half-turn this selects the required angle among those with tangent one.',
        'இரு மூலங்களுக்கும் பெருக்கற்பலன் ஒன்றைவிடக் குறைவு. எனவே இரு முதன்மைக் கோணங்களின் கூட்டுக் கொசைன் நேர்மம். எதிர்ம அரைச் சுற்றுக்கும் நேர்ம அரைச் சுற்றுக்கும் இடையே தொடுகோட்டு மதிப்பு ஒன்றுள்ள கோணங்களில் வேண்டியதை இது தேர்ந்தெடுக்கிறது.',
        r'uv=\dfrac{\frac12-1}{\frac12-4}=\dfrac17,\quad u+v=\dfrac67',
        r'S=\tan^{-1}u+\tan^{-1}v,\quad -\pi<S<\pi',
        r'\cos S>0,\quad\tan S=\dfrac{\frac67}{1-\frac17}=1',
        r'S=\dfrac\pi4', at=1)
    add('E4.29', 1, '2 4 5 11 12 19 21 35',
        'The positive square root in the denominator exceeds the magnitude of the numerator. Thus the inner angle has positive cosine for either sign of the variable. Subtract the square of the ratio using a common denominator.',
        'பகுதியிலுள்ள நேர்ம வர்க்கமூலம் தொகுதியின் தனிமதிப்பைவிடப் பெரியது. எனவே மாறியின் இரு குறிகளுக்கும் உட்கோணத்தின் கொசைன் நேர்மம். பொதுப் பகுதியைப் பயன்படுத்தி விகிதத்தின் வர்க்கத்தைக் கழிக்க.',
        r'u=\dfrac x{\sqrt{1+x^2}},\quad |x|<\sqrt{1+x^2}',
        r'|u|<1,\quad1-u^2=\dfrac{1+x^2-x^2}{1+x^2}',
        r'\cos(\sin^{-1}u)=\sqrt{\dfrac1{1+x^2}}=\dfrac1{\sqrt{1+x^2}}',
        replace=1, check='At ±3/4 the inner sine is ±3/5, yielding cosine 4/5. The cotangent triangle yields the same positive sine, so both signs work.')
    add('E4.29', 2, '5 11 12 19 21 23 30 33',
        'Positive cotangent gives an acute principal angle. Choose adjacent and opposite lengths in that order. Both sides of the resulting equation are positive, so reciprocating and squaring are reversible. The cosine depends only on the square of the input.',
        'நேர்மக் கோடான்ஜெண்டிற்குரிய முதன்மைக் கோணம் குறுங்கோணம். அடுத்துள்ள பக்கத்தையும் எதிர்ப்பக்கத்தையும் அந்த வரிசையில் தேர்க. கிடைக்கும் சமன்பாட்டின் இருபுறமும் நேர்மம் என்பதால் பெருக்கல் தலைகீழி எடுப்பதும் வர்க்கப்படுத்துவதும் மீளக்கூடியவை. கொசைன் மதிப்பு உள்ளீட்டின் வர்க்கத்தை மட்டுமே சாரும்.',
        r'h=\sqrt{3^2+4^2}=5,\quad \sin\theta=\dfrac4h=\dfrac45',
        r'\dfrac1{\sqrt{1+x^2}}=\dfrac45\iff\sqrt{1+x^2}=\dfrac54',
        r'1+x^2=\dfrac{25}{16}\iff x^2=\dfrac{25-16}{16}=\dfrac9{16}',
        r'x=\pm\dfrac34,\quad \dfrac1{\sqrt{1+\frac9{16}}}=\dfrac45',
        replace=1)


def refine(q):
    """Detailed headings only. The original steps also supply the exam script."""
    if q.get('kind') != 'textbook-example':
        return
    addition = r'«\tan^{-1}u+\tan^{-1}v=\tan^{-1}\left(\dfrac{u+v}{1-uv}\right)»'
    headings = {
        '4.5': r'«\cos^{-1}\left(\frac{\sqrt3}{2}\right)=y» என்க. எனவே «\cos y=\frac{\sqrt3}{2}», «y\in[0,\pi]».',
        '4.7': r'«\cos^{-1}u» வரையறுக்கப்பட «-1\le u\le1» தேவை. «u=\dfrac{2+\sin x}{3}» எனப் பிரதியிட்டால் «-1\le\dfrac{2+\sin x}{3}\le1».',
        '4.8': r'«\tan^{-1}(\sqrt3)=y» என்க. எனவே «\tan y=\sqrt3», «-\frac{\pi}{2}<y<\frac{\pi}{2}».',
        '4.21': (r'(i) «uv<1» எனில் ' + addition +
                 r'. இங்கு «u=\frac12», «v=\frac13». எனவே «uv=\frac12\cdot\frac13=\frac16<1».'),
        '4.27': (r'«uv<1» எனில் ' + addition +
                 r'. இங்கு «u=2x», «v=3x». கொடுத்தபடி «uv=(2x)(3x)=6x^2<1».'),
    }
    if q['key'] in headings:
        q['detailedSteps'] = {1: {'ta': headings[q['key']]}}
    elif q['key'] == '4.20':
        q['detailedSteps'] = {2: {
            'en': 'Find the sine of the sum.',
            'ta': 'கூட்டுக் கோணத்தின் சைன் மதிப்பைக் காண்க.',
        }}
