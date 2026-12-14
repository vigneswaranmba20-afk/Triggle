"""Conditional solutions for the six print-sensitive questions.

Keep these as Detailed Mode blocks only. They confer no assessment authority.
"""
from content import block


def add_conditions(out):
    def add(key, en, ta, *math):
        out.setdefault('g12-ch2-ex2.'+key, {}).setdefault(1, []).append(block(en, ta, *math))

    key = '7-q3-ii'
    add(key, 'We must compare directions. A slope cannot distinguish opposite rays. For real coordinates, first check every denominator. Use the principal values below.',
        'திசைகளை ஒப்பிட வேண்டும். எதிரெதிரான இரு கதிர்களுக்கும் ஒரே சாய்வு உண்டு. மெய்யெண் ஆயங்களுக்கு முதலில் ஒவ்வொரு பகுதியையும் சோதிக்க. கீழே முதன்மை மதிப்புகளைப் பயன்படுத்துவோம்.',
        r'z_r=x_r+iy_r,\quad Z=a+ib=\prod_{r=1}^n z_r',
        r'x_r\ne0\ (1\le r\le n),\quad a\ne0',
        r'-\pi<\operatorname{Arg}z\le\pi\quad(z\ne0)',
        r'-\frac\pi2<\tan^{-1}t<\frac\pi2\quad(t\in\mathbb R)')
    add(key, 'For a point in the right half-plane the inverse tangent already gives the argument. On the left, add a half-turn above the axis or on it, and subtract a half-turn below it to stay in the principal range.',
        'வலது அரைத்தளத்தில் நேர்மாறு டேன்ஜென்ட் மதிப்பே வீச்சாகும். இடது அரைத்தளத்தில் மெய்யச்சின் மேலோ அச்சிலோ இருந்தால் அரைச்சுற்றைக் கூட்டுக. அச்சுக்குக் கீழே இருந்தால் அரைச்சுற்றைக் கழிக்க. இவ்வாறு முதன்மை வீச்சு கிடைக்கும்.',
        r'T(x,y)=\tan^{-1}\!\left(\frac yx\right)',
        r'd(x,y)=\begin{cases}0&x>0\\1&x<0,\ y\ge0\\-1&x<0,\ y<0\end{cases}',
        r'\operatorname{Arg}(x+iy)=T(x,y)+\pi d(x,y)')
    add(key, 'Write each factor in polar form. Multiplication adds angles. Divide out the positive product of the moduli. Equal unit vectors have angles differing by whole turns.',
        'ஒவ்வொரு காரணியையும் துருவ வடிவில் எழுதுக. பெருக்கும்போது கோணங்கள் கூடும். மட்டு மதிப்புகளின் நேர்மப் பெருக்கற்பலனால் வகுக்க. சமமான அலகு வெக்டர்களின் கோண வேறுபாடு முழுச் சுற்றுகளாகும்.',
        r'\theta_r=\operatorname{Arg}z_r,\quad\phi=\operatorname{Arg}Z',
        r'\prod_r\left(|z_r|e^{i\theta_r}\right)=|Z|e^{i\phi}',
        r'|Z|=\prod_r|z_r|>0,\quad e^{i\sum_r\theta_r}=e^{i\phi}',
        r'\sum_r\theta_r=\phi+2k\pi,\quad k\in\mathbb Z')
    add(key, 'Substitute the quadrant corrections on both sides. The printed conclusion holds exactly when the correction difference is even. Positive real parts throughout suffice. In general only a multiple of a half-turn is guaranteed.',
        'இருபுறமும் கால்பகுதிக்கான திருத்தங்களைப் பிரதியிடுக. திருத்தங்களின் வேறுபாடு இரட்டைப்படை எண்ணாக இருந்தால், இருந்தால் மட்டுமே அச்சிட்ட முடிவு பொருந்தும். எல்லா மெய்ப்பகுதிகளும் நேர்மமாக இருப்பது போதுமானது. பொதுவாக அரைச்சுற்றின் முழு மடங்கே உறுதி.',
        r'T_r=T(x_r,y_r),\quad d_r=d(x_r,y_r)',
        r'\begin{aligned}&\sum_r T_r+\pi\sum_r d_r\\&=T(a,b)+\pi d(a,b)+2k\pi\end{aligned}',
        r'\begin{aligned}&\sum_r T_r-T(a,b)\\&=\pi\left(2k+d(a,b)-\sum_r d_r\right)\end{aligned}')
    add(key, 'Check three identical factors. The product lies in quadrant II, although its slope gives a negative inverse tangent.',
        'மூன்று சமமான காரணிகளைக் கொண்டு சோதிக்க. பெருக்கற்பலன் இரண்டாம் கால்பகுதியில் உள்ளது. ஆனால் அதன் சாய்வின் நேர்மாறு டேன்ஜென்ட் மதிப்பு எதிர்மம்.',
        r'(1+i)^2=1+2i-1=2i', r'2i(1+i)=-2+2i',
        r'3\cdot\frac\pi4-\left(-\frac\pi4\right)=\pi\notin 2\pi\mathbb Z')

    for part, operand, first, second, sign, cosine in (
        ('i',r'\frac xy',r'\alpha',r'\beta','-',True),
        ('ii','xy',r'\alpha',r'\beta','+',False),
        ('iii',r'\frac{x^m}{y^n}',r'm\alpha',r'n\beta','-',False),
        ('iv','x^my^n',r'm\alpha',r'n\beta','+',True),
    ):
        key='8-q4-'+part
        add(key, 'We need a product or quotient and its reciprocal. The given sums do not specify which reciprocal is called the first root. For real angles, clear the nonzero denominators and complete the squares.',
            'பெருக்கற்பலன் அல்லது ஈவையும் அதன் தலைகீழியையும் காண வேண்டும். கொடுத்த கூடுதல்களால் எந்த மூலத்தை முதலில் எடுப்பது எனத் தீர்மானிக்க இயலாது. மெய்யெண் கோணங்களுக்கு, பூச்சியமற்ற பகுதிகளால் பெருக்கி முழு வர்க்கமாக்குக.',
            r'x\ne0,\quad y\ne0',
            r'x^2+1=2x\cos\alpha',r'y^2+1=2y\cos\beta',
            r'(x-\cos\alpha)^2=\cos^2\alpha-1=-\sin^2\alpha',
            r'(y-\cos\beta)^2=\cos^2\beta-1=-\sin^2\beta')
        add(key, 'Both signs square to the same value. Choose the signs independently. A pair of roots coincides when its sine is zero. Euler’s formula verifies the two sums for every sign choice.',
            'இரு குறிகளுக்கும் வர்க்கம் ஒன்றே. குறிகளைத் தனித்தனியாகத் தேர்ந்தெடுக்கலாம். சைன் மதிப்பு பூச்சியமெனில் அந்த இரு மூலங்களும் ஒன்றாகும். எந்தக் குறிகளை எடுத்தாலும் இரு கூடுதல்களையும் ஆய்லர் சூத்திரத்தால் சரிபார்க்கலாம்.',
            r's,t\in\{1,-1\}',r'x=\cos\alpha+si\sin\alpha=e^{is\alpha}',
            r'y=\cos\beta+ti\sin\beta=e^{it\beta}',
            r'x+x^{-1}=e^{is\alpha}+e^{-is\alpha}=2\cos\alpha',
            r'y+y^{-1}=e^{it\beta}+e^{-it\beta}=2\cos\beta')
        if part in ('iii','iv'):
            add(key,'Use integer powers so that de Moivre’s theorem gives a single value for each chosen root.',
                'தேர்ந்தெடுத்த ஒவ்வொரு மூலத்திற்கும் டி மாய்வரின் தேற்றம் ஒரே மதிப்பைத் தர முழு எண் அடுக்குகளைப் பயன்படுத்துக.',
                r'm,n\in\mathbb Z',r'x^m=e^{ism\alpha},\qquad y^n=e^{itn\beta}')
        op,func=('+',r'2\cos') if cosine else ('-',r'2i\sin')
        add(key, 'Add angles for multiplication and subtract for division. Taking the reciprocal negates the angle. Combine the real and imaginary parts separately.',
            'பெருக்கலுக்குக் கோணங்களைக் கூட்டுக. வகுத்தலுக்குக் கழிக்க. தலைகீழி காணும்போது கோணத்தின் குறி மாறும். மெய்ப்பகுதிகளையும் கற்பனைப் பகுதிகளையும் தனித்தனியே சேர்க்க.',
            rf'A={first},\quad B={second},\quad u={operand}',
            rf'\theta=sA{sign}tB,\qquad u=e^{{i\theta}}',
            r'u=\cos\theta+i\sin\theta',r'u^{-1}=\cos\theta-i\sin\theta',
            rf'\begin{{aligned}}u{op}u^{{-1}}&=(1{op}1)\cos\theta\\&\quad +i(1{op}(-1))\sin\theta\end{{aligned}}',
            rf'={func}\theta')
        other='-' if sign=='+' else '+'
        add(key, 'Read the four rows in sign order. The first row gives the printed result. Reversing both signs preserves cosine but reverses sine. Mixed signs change the angle and need not give the printed value.',
            'குறிகளின் வரிசைப்படி நான்கு நிரைகளையும் படிக்க. முதல் நிரை அச்சிட்ட முடிவைத் தருகிறது. இரு குறிகளையும் மாற்றினால் கோசைன் மாறாது, சைனின் குறி மாறும். ஒரு குறியை மட்டும் மாற்றினால் கோணம் மாறுவதால் அச்சிட்ட மதிப்பு கிடைக்க வேண்டியதில்லை.',
            r'\begin{array}{c|c|c}s,t&\theta&u'+op+r'u^{-1}\\\hline'
            + r'\\'.join(pair[1:-1]+'&'+a+'&'+pref+func+'('+arg+')' for pair,a,pref,arg in [
                ('(+,+)','A'+sign+'B','','A'+sign+'B'),
                ('(-,-)','-(A'+sign+'B)','' if cosine else '-','A'+sign+'B'),
                ('(+,-)','A'+other+'B','','A'+other+'B'),
                ('(-,+)','-(A'+other+'B)','' if cosine else '-','A'+other+'B')])
            + r'\end{array}')

    add('9-q3', 'Two vertices alone allow many heights. Only for the three vertices listed in English can we deduce the proposed area. For a nonzero number, check the angle using the three lengths.',
        'இரு முனைகள் மட்டும் கொடுத்தால் உயரம் பலவாறு அமையலாம். ஆங்கிலத்தில் உள்ள மூன்று முனைகளையும் கொண்டுதான் இப்பரப்பைக் காண முடியும். பூச்சியமற்ற கலப்பெண்ணுக்கு மூன்று பக்க நீளங்களைக் கொண்டு கோணத்தைச் சோதிக்க.',
        r'A=z,\quad B=iz,\quad C=z+iz',r'AC=|iz|=|i||z|=|z|,\quad BC=|z|',
        r'AB=|z-iz|=|z||1-i|=\sqrt2|z|',r'AC^2+BC^2=2|z|^2=AB^2')
    add('9-q3','By the converse of Pythagoras the angle at C is right. Take the perpendicular sides as base and height. At zero all three points coincide.',
        'பிதாகரஸ் தேற்றத்தின் மறுதலையால் C இல் செங்கோணம் அமைகிறது. செங்குத்தான பக்கங்களை அடியாகவும் உயரமாகவும் கொள்க. பூச்சியத்தில் மூன்று புள்ளிகளும் ஒன்றாகின்றன.',
        r'\frac12 AC\cdot BC=\frac12|z|\cdot|z|=\frac12|z|^2',r'z=0\Rightarrow \frac12|0|^2=0')
