"""Rajeswaran's paired Chapter 2 review. Shared formulae for both media."""
from content import block as B, pair
from .ch2_exam_revision import stage


def chain(left, *steps):
    """Author one equality per line, aligned on the relation."""
    return r'\begin{aligned}' + left + '&=' + r'\\&='.join(steps) + r'\end{aligned}'


def equations(blocks):
    return [line for b in blocks for line in b['math']]


def exam(marks, en, ta, blocks):
    return stage(marks, en, ta, *equations(blocks))


def alternative(q, en, ta, blocks):
    q['alternativePlan'] = pair(en, ta)
    q['walkthroughs'].append(blocks)


def factor(q, n):
    if n == 3:
        alternative(q, 'Factor the difference of cubes. Use the quadratic formula on the second factor.',
                    'கனங்களின் வித்தியாசத்தைக் காரணிப்படுத்துக. இரண்டாவது காரணிக்கு இருபடிச் சூத்திரத்தைப் பயன்படுத்துக.', [
            B('Method 2 · Bring unity to the left.', 'முறை 2 · ஒன்றை இடப்பக்கம் கொண்டு வருக.',
              'z^3=1', 'z^3-1=0'),
            B('Use the difference of cubes.', 'கனங்களின் வித்தியாசச் சூத்திரத்தைப் பயன்படுத்துக.',
              'a^3-b^3=(a-b)(a^2+ab+b^2)', '(z-1)(z^2+z+1)=0'),
            B('Case (i) · The product vanishes if either factor is zero. Start with the linear factor.',
              'நேர்வு (i) · ஏதேனும் ஒரு காரணி பூச்சியமானால் பெருக்கற்பலன் பூச்சியம். முதலில் நேரியல் காரணியைக் கொள்க.',
              'z-1=0', 'z=1'),
            B('Case (ii) · Compare coefficients in the quadratic factor.',
              'நேர்வு (ii) · இருபடிக் காரணியின் கெழுக்களை ஒப்பிடுக.',
              'z^2+z+1=0', 'az^2+bz+c=0', r'a=1,\quad b=1,\quad c=1'),
            B('Apply the quadratic formula. The negative discriminant gives a conjugate pair.',
              'இருபடிச் சூத்திரத்தைப் பயன்படுத்துக. வகைகாட்டி எதிர்மம் என்பதால் மூலங்கள் இணைமாற்று எண்கள்.',
              r'z=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}',
              chain('z', r'\dfrac{-1\pm\sqrt{1^2-4(1)(1)}}{2(1)}', r'\dfrac{-1\pm\sqrt{1-4}}2',
                    r'\dfrac{-1\pm\sqrt{-3}}2', r'\dfrac{-1\pm i\sqrt3}2', r'-\dfrac12\pm i\dfrac{\sqrt3}2'))
        ])
    else:
        alternative(q, 'Factor twice using squares and solve both cases.',
                    'வர்க்கங்களின் வித்தியாசத்தைப் பயன்படுத்தி இரு நேர்வுகளிலும் தீர்க்கவும்.', [
            B('Method 2 · Write the fourth power as a square.', 'முறை 2 · நான்காம் அடுக்கை வர்க்கமாக எழுதுக.',
              'z^4=1', 'z^4-1=0', '(z^2)^2-1^2=0'),
            B('Use the difference of squares. At least one factor must be zero.',
              'வர்க்கங்களின் வித்தியாசச் சூத்திரத்தைப் பயன்படுத்துக. குறைந்தது ஒரு காரணி பூச்சியமாகும்.',
              'a^2-b^2=(a-b)(a+b)', '(z^2-1)(z^2+1)=0'),
            B('Case (i) · Real roots', 'நேர்வு (i) · மெய் மூலங்கள்', 'z^2-1=0', 'z^2=1', r'z=\pm1'),
            B('Case (ii) · Imaginary roots', 'நேர்வு (ii) · கற்பனை மூலங்கள்',
              'z^2+1=0', chain('z^2', '-1', 'i^2'), r'z=\pm i')
        ])


def powers(by, guided):
    q = by['example-2.29']
    base = r'\sin\dfrac\pi6+i\cos\dfrac\pi6'
    bracket = r'\left(\cos\dfrac\pi6-i\sin\dfrac\pi6\right)'
    first = [
        B('Use the square of the imaginary unit to bring cosine first. Multiply back to check the sign.',
          'கற்பனை அலகின் வர்க்கத்தைப் பயன்படுத்திக் கொசைனை முதலில் எழுதுக. மீண்டும் பெருக்கிக் குறியைச் சரிபார்க்கவும்.',
          'i^2=-1', chain(base, r'i\cos\dfrac\pi6-i^2\sin\dfrac\pi6', 'i'+bracket)),
        B('Raise both factors to the same power.', 'இரு காரணிகளையும் ஒரே அடுக்கிற்கு உயர்த்துக.',
          r'\left('+base+r'\right)^{18}', chain('', r'\left[i'+bracket+r'\right]^{18}', 'i^{18}'+bracket+'^{18}')),
        B('Reduce the power in groups of four.', 'நான்கு அடுக்குகள் கொண்ட தொகுதிகளாகப் பிரிக்கவும்.',
          'i^4=1', chain('i^{18}', r'(i^4)^4\cdot i^2', r'1^4\cdot i^2', 'i^2', '-1'))]
    second = [
        B('Cosine is even and sine is odd. Apply De Moivre’s theorem to the negative angle.',
          'கொசைன் இரட்டைச் சார்பு, சைன் ஒற்றைச் சார்பு. எதிர்மக் கோணத்திற்கு டி மாய்வர் தேற்றத்தைப் பயன்படுத்துக.',
          r'(\cos t-i\sin t)^n=\cos nt-i\sin nt', r'n\in\mathbb N',
          'i^{18}'+bracket+'^{18}',
          chain('', r'(-1)\left[\cos(18\cdot\dfrac\pi6)-i\sin(18\cdot\dfrac\pi6)\right]',
                r'(-1)[\cos3\pi-i\sin3\pi]')),
        B('Both functions have period «2\\pi». Remove one full turn.',
          'இரு சார்புகளின் காலமும் «2\\pi». ஒரு முழுச் சுற்றை நீக்குக.',
          chain('', r'(-1)[\cos(2\pi+\pi)-i\sin(2\pi+\pi)]', r'(-1)[\cos\pi-i\sin\pi]',
                '(-1)[-1-i(0)]', '(-1)[-1-0]', '(-1)(-1)', '1'))]
    guided(q, [exam(1, 'Factor out «i»', '«i» ஐப் பொதுக்காரணியாக எடுக்கவும்', first),
               exam(1, 'De Moivre and periodicity', 'டி மாய்வர் தேற்றமும் காலமுறையும்', second)], first+second)
    q['derivations'] = {1: first, 2: second}

    q = by['example-2.30']
    first = [
        B('Take a real angle. The denominator vanishes at odd multiples of a right angle, so exclude these values.',
          'மெய்க் கோணத்தைக் கொள்க. செங்கோணத்தின் ஒற்றைப்படை மடங்குகளில் பகுதி பூச்சியமாகும். அவற்றை நீக்குக.',
          r'\theta\ne\dfrac\pi2+k\pi,\quad k\in\mathbb Z', r'z=\cos2\theta+i\sin2\theta',
          r'\bar z=\cos2\theta-i\sin2\theta'),
        B('Use the Pythagorean identity for the modulus.', 'மட்டு காணப் பிதாகரஸ் முற்றொருமையைப் பயன்படுத்துக.',
          r'\cos^2 t+\sin^2 t=1', chain('|z|',r'\sqrt{\cos^22\theta+\sin^22\theta}',r'\sqrt1','1'), '|z|^2=1'),
        B('The modulus is one. Divide the conjugate product by the nonzero number «z».',
          'மட்டு ஒன்று. இணைமாற்றுப் பெருக்கற்பலனைப் பூச்சியமற்ற «z» ஆல் வகுக்கவும்.',
          r'z\bar z=|z|^2', r'z\bar z=1', r'\bar z=\dfrac1z', r'\dfrac1z=\cos2\theta-i\sin2\theta')]
    quotient = r'\dfrac{1+\cos2\theta+i\sin2\theta}{1+\cos2\theta-i\sin2\theta}'
    second = [
        B('Call the quotient «Q». Use a common denominator and multiply by its reciprocal. The excluded angles are exactly those with «z=-1».',
          'ஈவை «Q» என்க. பொதுப் பகுதி அமைத்து அதன் தலைகீழியால் பெருக்குக. நீக்கிய கோணங்களில் மட்டுமே «z=-1».',
          r'z=-1\iff 2\theta=(2k+1)\pi', 'Q='+quotient,
          chain('Q',r'\dfrac{1+z}{1+\bar z}',r'\dfrac{1+z}{1+\frac1z}',r'\dfrac{1+z}{\frac{z+1}{z}}',
                r'\dfrac{1+z}{z+1}\cdot z',r'1\cdot z','z')),
        B('Now apply De Moivre’s theorem for the positive integer exponent.',
          'இப்போது நேர்ம முழு எண் அடுக்கிற்கு டி மாய்வர் தேற்றத்தைப் பயன்படுத்துக.',
          r'(\cos t+i\sin t)^n=\cos nt+i\sin nt',
          chain('Q^{30}','z^{30}',r'(\cos2\theta+i\sin2\theta)^{30}',
                r'\cos(30\times2\theta)+i\sin(30\times2\theta)',r'\cos60\theta+i\sin60\theta'))]
    guided(q, [exam(1,'Unit modulus and conjugate','அலகு மட்டும் இணைமாற்றும்', first),
               exam(1,'Cancel and raise to the power','சுருக்கி அடுக்கிற்கு உயர்த்துக',second)], first+second)
    q['derivations'] = {1:first, 2:second}


def power_pair(q, guided):
    # Preserve both quadrant derivations and the result of part (ii).
    original = q['walkthroughs'][0]
    polar = original[:3] + [
        B('Method 1 · In De Moivre’s theorem, raise the radius and multiply the angle.',
          'முறை 1 · டி மாய்வர் தேற்றத்தில் மட்டை அடுக்கிற்கு உயர்த்தி வீச்சைப் பெருக்குக.',
          r'(re^{it})^n=r^ne^{int}', r'n\in\mathbb N',
          r'(1+i)^{18}', chain('', r'\left[\sqrt2\left(\cos\dfrac\pi4+i\sin\dfrac\pi4\right)\right]^{18}',
               r'(\sqrt2)^{18}\left(\cos\dfrac{18\pi}4+i\sin\dfrac{18\pi}4\right)',
               r'2^9\left(\cos\dfrac{9\pi}2+i\sin\dfrac{9\pi}2\right)')),
        B('Separate two full anticlockwise turns.', 'கடிகார எதிர்த்திசையில் இரு முழுச் சுற்றுகளைப் பிரிக்கவும்.',
          chain(r'\dfrac{18\pi}4',r'\dfrac{9\pi}2',r'\dfrac{8\pi+\pi}2',r'4\pi+\dfrac\pi2',r'2(2\pi)+\dfrac\pi2')),
        B('Both sine and cosine have period «2\\pi». A whole number of turns leaves the point unchanged.',
          'சைன், கொசைன் இரண்டின் காலமும் «2\\pi». முழுச் சுற்றுகளால் புள்ளி மாறாது.',
          r'k\in\mathbb Z', r'\cos(2k\pi+t)=\cos t', r'\sin(2k\pi+t)=\sin t',
          *[chain(f+r'\dfrac{9\pi}2', f+r'\left(4\pi+\dfrac\pi2\right)', f+r'\dfrac\pi2', v)
            for f,v in [(r'\cos','0'),(r'\sin','1')]],
          chain('(1+i)^{18}',r'512\left(\cos\dfrac\pi2+i\sin\dfrac\pi2\right)','512[0+i(1)]','512i'))]
    algebra = [
        B('Method 2 · Algebra. Group the factors into pairs and expand the square.',
          'முறை 2 · இயற்கணிதம். காரணிகளைச் சோடிகளாக்கி வர்க்கத்தை விரிக்கவும்.',
          ' (a^m)^n=a^{mn}', '(a+b)^2=a^2+2ab+b^2', 'i^2=-1',
          chain('(1+i)^{18}', '[(1+i)^2]^9','[1^2+2(1)(i)+i^2]^9','[1+2i-1]^9','(2i)^9','2^9i^9','512i^9')),
        B('The real terms cancel. Each group of four factors of «i» gives one.',
          'மெய் உறுப்புகள் ஒன்றையொன்று நீக்குகின்றன. நான்கு «i» களின் பெருக்கற்பலன் ஒன்று.',
          'i^4=1', chain('i^9',r'i^8\cdot i',r'(i^4)^2\cdot i',r'1^2\cdot i','i'), '(1+i)^{18}=512i')]
    other = original[5:8] + [
        B('Apply the same power rule. Remove ten full turns, then use the signs in Quadrant II.',
          'அதே அடுக்கு விதியைப் பயன்படுத்துக. பத்து முழுச் சுற்றுகளை நீக்கி இரண்டாம் கால்பகுதிக் குறிகளைப் பயன்படுத்துக.',
          chain(r'\dfrac{62\pi}3',r'20\pi+\dfrac{2\pi}3', r'10(2\pi)+\dfrac{2\pi}3'),
          r'\dfrac{2\pi}3=\pi-\dfrac\pi3', r'(-\sqrt3+3i)^{31}',
          chain('',r'(2\sqrt3)^{31}\left(\cos\dfrac{62\pi}3+i\sin\dfrac{62\pi}3\right)',
                r'(2\sqrt3)^{31}\left(\cos\dfrac{2\pi}3+i\sin\dfrac{2\pi}3\right)',
                r'(2\sqrt3)^{31}\left(-\dfrac12+i\dfrac{\sqrt3}2\right)'))]
    guided(q, [exam(1,'(i) De Moivre','(i) டி மாய்வர்',polar),
               exam(1,'(ii) De Moivre','(ii) டி மாய்வர்',other)], polar+algebra+other)
    q['derivations'] = {1:polar[3:]+algebra, 2:other[3:]}


def rotation(q, guided):
    setup = [
        q['derivations'][1][0],
        B('Choose A, B and C anticlockwise from A. Equal chords cut off equal arcs. Each central angle is a third of a turn. Reversing the order exchanges B and C.',
          'A இலிருந்து கடிகார எதிர்த்திசையில் A, B, C என வரிசைப்படுத்துக. சம நாண்கள் சம விற்களை வெட்டும். ஒவ்வொரு மையக் கோணமும் ஒரு சுற்றின் மூன்றில் ஒரு பங்கு. திசையை மாற்றினால் B, C இடம் மாறும்.',
          r'A:z_1,\quad B:z_2,\quad C:z_3', chain(r'\dfrac{360^\circ}{3}',r'120^\circ',r'\dfrac{2\pi}3'))]
    polar = [
        B('Method 1 · Polar form. Find the distance from the origin.',
          'முறை 1 · துருவ வடிவம். ஆதியிலிருந்து தொலைவைக் காண்க.',
          r'z_1=1+i\sqrt3', chain('r',r'\sqrt{1^2+(\sqrt3)^2}',r'\sqrt{1+3}',r'\sqrt4','2')),
        B('Both coordinates are positive. Choose the first-quadrant angle.',
          'இரு ஆயங்களும் நேர்மம். முதல் கால்பகுதிக் கோணத்தைத் தேர்ந்தெடுக்கவும்.',
          chain(r'\tan\theta_1',r'\dfrac{\sqrt3}1',r'\sqrt3'), chain(r'\theta_1',r'60^\circ',r'\dfrac\pi3'),
          r'z_1=2\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)'),
        B('To find «z_2», rotate «z_1» anticlockwise by «120^\\circ» at radius 2.',
          '«z_2» காண, «z_1» ஐக் கடிகார எதிர்த்திசையில் «120^\\circ» சுழற்றுக. ஆரம் 2.',
          chain(r'\theta_2',r'60^\circ+120^\circ',r'180^\circ'),
          chain(r'\theta_2',r'\dfrac\pi3+\dfrac{2\pi}3',r'\dfrac{3\pi}3',r'\pi'),
          chain('z_2', r'2(\cos\pi+i\sin\pi)','2[-1+i(0)]','-2')),
        B('To find «z_3», start again at «z_1». Rotate anticlockwise by «240^\\circ» at radius 2. Sine is negative in Quadrant IV.',
          '«z_3» காண, மீண்டும் «z_1» இலிருந்து தொடங்குக. கடிகார எதிர்த்திசையில் «240^\\circ» சுழற்றுக. ஆரம் 2. நான்காம் கால்பகுதியில் சைன் எதிர்மம்.',
          chain(r'\theta_3',r'60^\circ+240^\circ',r'300^\circ'),
          chain(r'\theta_3',r'\dfrac\pi3+\dfrac{4\pi}3',r'\dfrac{5\pi}3'),
          chain('z_3',r'2\left(\cos\dfrac{5\pi}3+i\sin\dfrac{5\pi}3\right)',
                r'2\left[\dfrac12+i\left(-\dfrac{\sqrt3}2\right)\right]',
                r'2\left[\dfrac{1-i\sqrt3}2\right]',r'1-i\sqrt3'))]
    turn = r'e^{i\frac{2\pi}3}'
    trig = r'\left(\cos\dfrac{2\pi}3+i\sin\dfrac{2\pi}3\right)'
    unit = r'\left(-\dfrac12+i\dfrac{\sqrt3}2\right)'
    euler = [
        B('Method 2 · Rotation by multiplication. Euler’s formula gives a unit vector. Multiplying by it rotates a point about the origin anticlockwise for positive angles and clockwise for negative angles.',
          'முறை 2 · பெருக்கலால் சுழற்சி. ஆய்லர் சூத்திரம் ஓர் அலகு வெக்டரைத் தருகிறது. இதனால் பெருக்கும்போது ஆதியைச் சுற்றி நேர்மக் கோணத்திற்குக் கடிகார எதிர்த்திசையிலும் எதிர்மக் கோணத்திற்குக் கடிகாரத் திசையிலும் சுழற்சி ஏற்படும்.',
          r'e^{i\theta}=\cos\theta+i\sin\theta', r'|e^{i\theta}|=1'),
        B('For «z\\ne0», polar multiplication keeps the radius and adds the angle modulo «2\\pi».',
          '«z\\ne0» எனில் துருவ வடிவில் பெருக்கும்போது ஆரம் மாறாது. வீச்சுகள் சேர்ந்தபின் «2\\pi» இன் முழு மடங்குகளை நீக்கலாம்.',
          r'z=r(\cos\phi+i\sin\phi)', r'ze^{i\theta}',
          chain('',r'r(\cos\phi+i\sin\phi)(\cos\theta+i\sin\theta)',
                r'r[\cos(\phi+\theta)+i\sin(\phi+\theta)]')),
        B('To find «z_2», rotate «z_1» anticlockwise by «120^\\circ». Use Euler’s formula in Quadrant II.',
          '«z_2» காண, «z_1» ஐக் கடிகார எதிர்த்திசையில் «120^\\circ» சுழற்றுக. இரண்டாம் கால்பகுதியில் ஆய்லர் சூத்திரத்தைப் பயன்படுத்துக.',
          r'\dfrac{2\pi}3=\pi-\dfrac\pi3', chain('z_2','z_1'+turn, r'(1+i\sqrt3)'+turn,
                r'(1+i\sqrt3)'+trig, r'(1+i\sqrt3)'+unit)),
        B('Expand and cancel the opposite imaginary terms.', 'விரித்து எதிரெதிர்க் குறிகளுள்ள கற்பனை உறுப்புகளை நீக்குக.',
          chain('z_2',r'-\dfrac12+i\dfrac{\sqrt3}2-i\dfrac{\sqrt3}2+\dfrac{3i^2}2', r'-\dfrac12+\dfrac{3i^2}2')),
        B('Substitute «i^2=-1».', '«i^2=-1» எனப் பிரதியிடுக.',
          chain('z_2',r'-\dfrac12-\dfrac32',r'-\dfrac42','-2')),
        B('To find «z_3», rotating «z_1» by «240^\\circ» is equivalent to rotating «z_2» a further «120^\\circ» anticlockwise.',
          '«z_3» காண, «z_1» ஐ «240^\\circ» சுழற்றுவதற்குச் சமமாக «z_2» ஐ மேலும் «120^\\circ» கடிகார எதிர்த்திசையில் சுழற்றுக.',
          chain('z_3',r'z_1e^{i\frac{4\pi}3}', 'z_2'+turn, '-2'+turn, '-2'+trig, '-2'+unit, r'1-i\sqrt3'))]
    guided(q, [exam(2,'Equal arcs and two rotations','சம விற்களும் இரு சுழற்சிகளும்',setup+polar)],setup+polar)
    q['derivations'] = {1:setup}
    alternative(q, 'Make two equal turns using the same unit complex number.',
                'ஒரே அலகு மட்டு கொண்ட கலப்பு எண்ணால் இருமுறை பெருக்கிச் சமமாகச் சுழற்றுக.',setup+euler)
    q['detailWhy'] = B('Each vertex is two units from the origin. The centroid is the origin.',
                       'ஒவ்வொரு முனையும் ஆதியிலிருந்து இரு அலகுத் தொலைவில் உள்ளது. நடுக்கோட்டு மையம் ஆதியாகும்.',
                       r'|z_1|=2,\quad |z_2|=2,\quad |z_3|=2',
                       chain('z_1+z_2+z_3',r'(1+i\sqrt3)-2+(1-i\sqrt3)','0'))


def enumerate_roots(value, modulus, theta, radius, values, *, var='z'):
    """Substitute k directly in each complete root, retaining the polar setup."""
    from .record321_dec25 import enumeration, polar_form, P2, P6, PI, FOUR, NEGATIVE, IMAGINARY
    start, full, de_moivre, why, _, _ = enumeration(value, modulus, theta, radius, values, var=var)
    n = len(values)
    indices = de_moivre['math'].pop(1)
    t = fr'\dfrac{{{theta}+2k\pi}}{{{n}}}'
    reduced = {'0': fr'\dfrac{{2k\pi}}{n}', '-'+P2: r'\dfrac{-\pi+4k\pi}6',
               PI: fr'\dfrac{{\pi+2k\pi}}{n}', P6: r'\dfrac{\pi+12k\pi}{18}'}[theta]
    if values is FOUR:
        reduced = r'\dfrac{k\pi}2'
    scale = '' if radius == '1' else radius
    def form(angle):
        return polar_form(scale, angle)
    if values is IMAGINARY:
        de_moivre['math'].append(chain(r'\theta_k', t, reduced))
    de_moivre['math'].extend([var+'='+form(reduced), indices])
    worked, brief = [], []
    for k, (angle_k, trig, result) in enumerate(values):
        label = var+'_'+str(k)
        steps = [form(reduced.replace('k', f'({k})'))]
        if values is IMAGINARY and k == 1:
            steps.append(form(r'\dfrac{3\pi}6'))
        if values is NEGATIVE and k == 1:
            steps.append(form(r'\dfrac{3\pi}3'))
        steps.append(form(angle_k))
        if values is IMAGINARY:
            direct = [r'\dfrac{\sqrt3}2+i\left(-\dfrac12\right)', '0+i(1)',
                      r'-\dfrac{\sqrt3}2+i\left(-\dfrac12\right)'][k]
            steps.append(r'2\left['+direct+r'\right]')
        if trig:
            steps.append(scale+r'\left('+trig+r'\right)')
            if values is IMAGINARY and k != 1:
                steps.append(r'2\left[\dfrac{'+result+r'}2\right]')
            if values is NEGATIVE and k != 1:
                sign = '+' if k == 0 else '-'
                steps.append(r'3\left[\dfrac{1'+sign+r'i\sqrt3}2\right]')
            steps.extend(result.split('='))
        else:
            steps.append(fr'2^{{1/3}}e^{{i{angle_k}}}')
        lines = [chain(label, *steps)]
        if values is NEGATIVE and k == 2:
            lines.insert(0, r'\dfrac{5\pi}3=2\pi-\dfrac\pi3')
        note = B(f'Substitute «k={k}».', f'«k={k}» எனப் பிரதியிடுக.', *lines)
        if values is IMAGINARY and k == 2:
            note['en'] += ' In Quadrant III both coordinates are negative.'
            note['ta'] += ' மூன்றாம் கால்பகுதியில் இரு ஆயங்களும் எதிர்மம்.'
            lines.insert(0, r'\dfrac{7\pi}6=\pi+\dfrac\pi6')
            note['math'] = lines
        worked.append(note)
        brief.append([f'k={k}', *lines])
    return start, full, de_moivre, why, worked, brief



def attach(rows, before_roots):
    """The protected teacher edition and the curriculum check share this revision."""
    from .record321_dec25 import root_work, guided
    by = before_roots
    root_work(by, enumerate_roots)
    factor(by['example-2.32'], 3)
    factor(by['example-2.33'], 4)
    q = by['example-2.34']
    q['detailWhy'] = B('Cube each result to recover the original number.',
                       'ஒவ்வொரு மூலத்தையும் கனமாக்கிக் கொடுத்த எண்ணைப் பெறுக.',
                       r'(\sqrt3-i)^3=-8i', chain('(2i)^3','8i^3','-8i'), r'(-\sqrt3-i)^3=-8i')
    powers(by, guided)
    power_pair(by['example-2.31'], guided)
    rotation(by['example-2.36'], guided)
    for row in rows:
        if row['chapter'] == 2:
            row.update(by[row['id'].removeprefix('g12-ch2-')])
