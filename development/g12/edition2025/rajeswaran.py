"""Rajeswaran's Chapter 2 methods, applied after the earlier GURU and Exam passes.

Each stage has a short Exam heading, a Detailed explanation and shared TeX.
The original assessment allocations and source holds are independent of the
choice of method. No edits to the teacher review registry are made here.
"""
from content import block
from .ch2_exam_revision import stage


def step(en, ta, why, explanation, *math, marks=1, extra=()):
    return stage(marks, en, ta, *math), block(why, explanation, *extra, *math)


XY = r'z=x+iy,\quad x,y\in\mathbb R'
MOD = r'|a+ib|=\sqrt{a^2+b^2}'
CIRCLE = (r'|z-z_0|=r,\quad r>0', r'z_0=a+ib\ \longleftrightarrow\ (a,b)')
CIS = r'\operatorname{cis}t=\cos t+i\sin t'
PRODUCT = (CIS, r'(r_1\operatorname{cis}u)(r_2\operatorname{cis}v)',
           r'=r_1r_2\operatorname{cis}(u+v)')
DIVISION = (CIS, r'\dfrac{r_1\operatorname{cis}u}{r_2\operatorname{cis}v}',
            r'=\dfrac{r_1}{r_2}\operatorname{cis}(u-v),\quad r_2>0')
EVEN_ODD = (r'\cos(-t)=\cos t', r'\sin(-t)=-\sin t')


def cartesian():
    work = {
        'ex2.6-q2': [
            step('Substitute', 'பிரதியிடுக',
                 'The denominator vanishes at i. Exclude it before simplifying.',
                 'பகுதி பூச்சியமாகும் மதிப்பு i. அதை நீக்கிப் பின்னர் சுருக்குக.',
                 XY, r'w=\dfrac{2z+1}{iz+1},\quad z\ne i',
                 r'=\dfrac{2(x+iy)+1}{i(x+iy)+1}', r'=\dfrac{(2x+1)+2iy}{(1-y)+ix}'),
            step('Multiply by the conjugate', 'இணைக் கலப்பெண்ணால் பெருக்குக',
                 'Multiply above and below by the same nonzero conjugate. The denominator becomes a positive squared modulus.',
                 'தொகுதியையும் பகுதியையும் ஒரே பூச்சியமற்ற இணைக் கலப்பெண்ணால் பெருக்குக. பகுதி மட்டின் வர்க்கமாவதால் நேர்மமாகும்.',
                 r'\dfrac{(1-y)-ix}{(1-y)-ix}=1',
                 r'D=(1-y)^2+x^2>0',
                 r'w=\dfrac{(2x+1+2iy)(1-y-ix)}{D}'),
            step('Set the imaginary part to zero', 'கற்பனைப் பகுதியைப் பூச்சியமாக்குக',
                 'Only the cross terms contribute to the coefficient of i. The fraction vanishes exactly when its numerator does.',
                 'குறுக்குப் பெருக்கல்களிலிருந்து மட்டுமே i-ன் கெழு கிடைக்கும். தொகுதி பூச்சியமாக இருந்தால் மட்டுமே பின்னம் பூச்சியமாகும்.',
                 r'\operatorname{Im}w=\dfrac{2y(1-y)-x(2x+1)}{D}=0',
                 r'2y(1-y)-x(2x+1)=0', r'2y-2y^2-2x^2-x=0', marks=2),
            step('Reverse all signs', 'எல்லாக் குறிகளையும் மாற்றுக',
                 'Multiply by minus one. The excluded point lies on this circle, so the equation alone is insufficient.',
                 'இருபுறமும் −1 ஆல் பெருக்குக. நீக்கிய புள்ளியும் இவ்வட்டத்தில் இருப்பதால் சமன்பாடு மட்டும் போதாது.',
                 r'2x^2+2y^2+x-2y=0', r'(x,y)\ne(0,1)')],
        'ex2.6-q3-i': [
            step('Find the real part', 'மெய்ப்பகுதியைக் காண்க',
                 'The term with two imaginary units becomes real.',
                 'கற்பனை அலகின் வர்க்கம் மெய்யெண் என்பதால் அந்த உறுப்பு மெய்ப்பகுதியாகிறது.',
                 XY, r'iz=i(x+iy)=ix+i^2y', r'=-y+ix,\quad\operatorname{Re}(iz)=-y'),
            step('Square the real part', 'மெய்ப்பகுதியை வர்க்கப்படுத்துக',
                 'The square is unchanged when the sign of y changes. Both horizontal lines qualify.',
                 'y-ன் குறி மாறினாலும் அதன் வர்க்கம் மாறாது. இரு கிடைமட்டக் கோடுகளும் பொருந்தும்.',
                 r'(-y)^2=3', r'y^2=3\iff y=\pm\sqrt3')],
        'ex2.6-q3-ii': [
            step('Expand', 'விரிக்க',
                 'Distribute the factor. The last product contributes positive y to the real part.',
                 'ஒவ்வோர் உறுப்பையும் பெருக்குக. கடைசிப் பெருக்கலில் மெய்ப்பகுதிக்கு y கிடைக்கும்.',
                 XY, r'(1-i)(x+iy)+1', r'=x+iy-ix-i^2y+1', r'=(x+y+1)+i(y-x)'),
            step('Equate to zero', 'பூச்சியத்திற்குச் சமப்படுத்துக',
                 'The imaginary part is the coefficient of i. Reverse both signs to write the line in standard form.',
                 'i-ன் கெழுவே கற்பனைப் பகுதி. இரு குறிகளையும் மாற்றிக் கோட்டின் சமன்பாட்டை எழுதுக.',
                 r'\operatorname{Im}[(1-i)z+1]=y-x', r'y-x=0\iff x-y=0')],
        'ex2.6-q3-iii': [
            step('Substitute and take moduli', 'பிரதியிட்டு மட்டு காண்க',
                 'Adding i shifts the imaginary part. Subtracting one shifts the real part.',
                 'i-ஐக் கூட்டினால் கற்பனைப் பகுதி மாறும். ஒன்றைக் கழித்தால் மெய்ப்பகுதி மாறும்.',
                 XY, MOD, r'|x+iy+i|=|x+iy-1|', r'|x+i(y+1)|=|(x-1)+iy|',
                 r'\sqrt{x^2+(y+1)^2}', r'=\sqrt{(x-1)^2+y^2}'),
            step('Square both sides', 'இருபுறமும் வர்க்கப்படுத்துக',
                 'Both distances are nonnegative. Expand both squares and cancel the common terms.',
                 'இரு தொலைவுகளும் குறையற்றவை. இரு வர்க்கங்களையும் விரித்துப் பொது உறுப்புகளை நீக்குக.',
                 r'x^2+(y+1)^2=(x-1)^2+y^2', r'x^2+y^2+2y+1',
                 r'=x^2-2x+1+y^2', r'2y=-2x\Rightarrow x+y=0')],
        'ex2.6-q3-iv': [
            step('Multiply by z', 'z ஆல் பெருக்குக',
                 'The reciprocal exists only for nonzero z. Multiplication by z is then reversible.',
                 'பூச்சியமற்ற z-க்கு மட்டுமே தலைகீழி உண்டு. எனவே z ஆல் பெருக்கிய பின் மீண்டும் வகுக்கலாம்.',
                 XY, r'z\ne0,\quad\bar z=\dfrac1z', r'z\bar z=1'),
            step('Use the squared modulus', 'மட்டின் வர்க்கத்தைப் பயன்படுத்துக',
                 'The imaginary terms cancel in the conjugate product, giving the square of the distance from the origin.',
                 'இணைக் கலப்பெண்ணால் பெருக்கும்போது கற்பனை உறுப்புகள் நீங்கும். ஆதியிலிருந்து உள்ள தொலைவின் வர்க்கம் கிடைக்கும்.',
                 r'z\bar z=|z|^2=1', r'(x+iy)(x-iy)=x^2+y^2', r'x^2+y^2=1')],
        'ex2.6-q5-i': [
            step('Substitute and take the modulus', 'பிரதியிட்டு மட்டு காண்க',
                 'Subtract four from the real coordinate. The imaginary coordinate stays fixed.',
                 'மெய் ஆயத்திலிருந்து நான்கைக் கழிக்க. கற்பனை ஆயம் மாறாது.',
                 r'|z-4|=16', XY, MOD, r'|x+iy-4|=16', r'|(x-4)+iy|=16',
                 r'\sqrt{(x-4)^2+y^2}=16'),
            step('Square both sides', 'இருபுறமும் வர்க்கப்படுத்துக',
                 'Square the radius too. Expanding adds sixteen, and moving the squared radius to the left subtracts 256.',
                 'ஆரத்தையும் வர்க்கப்படுத்துக. வர்க்கத்தை விரிக்கும்போது 16 கூடும். ஆரத்தின் வர்க்கத்தை இடப்பக்கம் கொண்டுவரும்போது 256 கழியும்.',
                 r'(x-4)^2+y^2=16^2=256', r'x^2-8x+16+y^2-256=0', r'x^2+y^2-8x-240=0')],
        'ex2.6-q5-ii': [
            step('Substitute in both distances', 'இரு தொலைவுகளிலும் பிரதியிடுக',
                 'The moduli are already squared. Use the sum of coordinate squares for each.',
                 'இங்கு மட்டுகளின் வர்க்கங்களே கொடுக்கப்பட்டுள்ளன. ஒவ்வொன்றுக்கும் ஆயங்களின் வர்க்கக் கூடுதலைப் பயன்படுத்துக.',
                 r'|z-4|^2-|z-1|^2=16', XY, r'|a+ib|^2=a^2+b^2',
                 r'|x+iy-4|^2=|(x-4)+iy|^2', r'=(x-4)^2+y^2',
                 r'|x+iy-1|^2=|(x-1)+iy|^2', r'=(x-1)^2+y^2'),
            step('Subtract and simplify', 'கழித்துச் சுருக்குக',
                 'Subtract the entire second square. Both quadratic terms cancel, leaving a vertical line.',
                 'இரண்டாம் வர்க்கம் முழுவதையும் கழிக்க. இருபடி உறுப்புகள் நீங்குவதால் செங்குத்துக் கோடு கிடைக்கும்.',
                 r'(x-4)^2+y^2-[(x-1)^2+y^2]', r'=16',
                 r'x^2-8x+16-(x^2-2x+1)=16', r'-6x+15=16', r'6x+1=0,\quad x=-\dfrac16')],
    }
    for part, forms, centre, point, radius in [
        ('i', [r'|z-2-i|=3', r'|z-(2+i)|=3'], '2+i', '(2,1)', '3'),
        ('ii', [r'|2z+2-4i|=2', r'|2|\,|z+1-2i|=2', r'2|z+1-2i|=2',
                r'|z-(-1+2i)|=1'], '-1+2i', '(-1,2)', '1'),
        ('iii', [r'|3z-6+12i|=8', r'|3|\,|z-2+4i|=8', r'3|z-2+4i|=8',
                 r'|z-(2-4i)|=\dfrac{8}{3}'], '2-4i', '(2,-4)', r'\dfrac{8}{3}'),
    ]:
        work['ex2.6-q4-'+part] = [
            step('Compare with the circle form', 'வட்டத்தின் சமன்பாட்டுடன் ஒப்பிடுக',
                 'Write a distance from a fixed point. Divide both sides by the modulus of the coefficient of z.',
                 'நிலைப்புள்ளியிலிருந்து உள்ள தொலைவாக எழுதுக. இருபுறமும் z-ன் கெழுவின் மட்டால் வகுக்க.',
                 *CIRCLE, *forms),
            step('Centre and radius', 'மையமும் ஆரமும்',
                 'The point subtracted from z is the centre. The fixed positive distance is the radius.',
                 'z-இலிருந்து கழிக்கப்படும் புள்ளியே மையம். மாறாத நேர்மத் தொலைவே ஆரம்.',
                 rf'z_0={centre}\ \longleftrightarrow\ {point}', 'r='+radius)]
    return work


def polar():
    numerator = r'\sqrt2\left[\cos\dfrac{3\pi}{4}+i\sin\dfrac{3\pi}{4}\right]'
    denominator = r'\cos\dfrac{\pi}{3}+i\sin\dfrac{\pi}{3}'
    work = {
        'ex2.7-q1-iv': [
            step('Numerator in quadrant II', 'இரண்டாம் காற்பகுதியில் தொகுதி',
                 'The coordinates have equal magnitudes. Subtract the reference angle from a half turn.',
                 'இரு ஆயங்களின் தனிமதிப்புகளும் சமம். அரைச்சுற்றிலிருந்து குறுங்கோணத்தைக் கழிக்க.',
                 r'r=\sqrt{(-1)^2+1^2}=\sqrt2',
                 r'\theta=\pi-\dfrac\pi4=\dfrac{3\pi}4', 'i-1='+numerator,
                 extra=(r'\tan^{-1}\left|\dfrac{1}{-1}\right|=\dfrac\pi4',)),
            step('Substitute and use the conjugate', 'பிரதியிட்டு இணையைப் பயன்படுத்துக',
                 'Call the denominator d. Its modulus is one, so its conjugate is its reciprocal.',
                 'பகுதியை d என்க. அதன் மட்டு ஒன்று என்பதால் அதன் இணைக் கலப்பெண்ணே அதன் தலைகீழி.',
                 rf'w=\dfrac{{i-1}}{{{denominator}}}', rf'=\dfrac{{{numerator}}}{{{denominator}}}',
                 'd='+denominator, r'd\bar d=\cos^2\dfrac\pi3+\sin^2\dfrac\pi3=1',
                 r'\dfrac1d=\bar d', 'w='+numerator,
                 r'{}\times\left[\cos\dfrac\pi3-i\sin\dfrac\pi3\right]'),
            step('Negative angle and polar multiplication', 'எதிர்மக் கோணமும் துருவப் பெருக்கலும்',
                 'Conjugation reverses the rotation. Write the second factor with a negative angle, then multiply the radii and add the angles.',
                 'இணை எடுக்கும்போது சுழற்சியின் திசை மாறும். இரண்டாம் காரணியை எதிர்மக் கோணத்தில் எழுதுக. மட்டுகளைப் பெருக்கி வீச்சுகளைக் கூட்டுக.',
                 *EVEN_ODD, 'w='+numerator,
                 r'{}\times\left[\cos\left(-\dfrac\pi3\right)+i\sin\left(-\dfrac\pi3\right)\right]',
                 *PRODUCT, r'w=\sqrt2\operatorname{cis}\left(\dfrac{3\pi}4+\left(-\dfrac\pi3\right)\right)',
                 r'=\sqrt2\left[\cos\left(\dfrac{3\pi}4-\dfrac\pi3\right)+i\sin\left(\dfrac{3\pi}4-\dfrac\pi3\right)\right]',
                 r'\dfrac{3\pi}4-\dfrac\pi3=\dfrac{9\pi-4\pi}{12}=\dfrac{5\pi}{12}',
                 r'w=\sqrt2\left[\cos\dfrac{5\pi}{12}+i\sin\dfrac{5\pi}{12}\right]')],
        'ex2.7-q2-ii': [
            step('Use a negative angle', 'எதிர்மக் கோணத்தில் எழுதுக',
                 'Cosine is even and sine is odd. The negative sign on the sine therefore changes the angle of the numerator.',
                 'கொசைன் இரட்டைச் சார்பு. சைன் ஒற்றைச் சார்பு. எனவே சைனின் எதிர்மக் குறியைத் தொகுதியின் கோணத்திற்கு மாற்றலாம்.',
                 *EVEN_ODD, r'\cos\dfrac\pi6-i\sin\dfrac\pi6',
                 r'=\cos\left(-\dfrac\pi6\right)+i\sin\left(-\dfrac\pi6\right)'),
            step('Divide in polar form', 'துருவ வடிவில் வகுக்க',
                 'Divide the moduli and subtract the positive angle of the divisor. The resulting angle points straight down.',
                 'மட்டுகளை வகுத்து வகுப்பானின் நேர்மக் கோணத்தைக் கழிக்க. கிடைக்கும் கோணம் கீழ்நோக்கிய திசையைக் குறிக்கும்.',
                 *DIVISION, r'\dfrac{\operatorname{cis}(-\frac\pi6)}{2\operatorname{cis}(\frac\pi3)}',
                 r'=\dfrac12\operatorname{cis}\left(-\dfrac\pi6-\dfrac\pi3\right)',
                 r'=\dfrac12\left[\cos\left(-\dfrac\pi6-\dfrac\pi3\right)+i\sin\left(-\dfrac\pi6-\dfrac\pi3\right)\right]',
                 r'=\dfrac12\left[\cos\left(-\dfrac\pi2\right)+i\sin\left(-\dfrac\pi2\right)\right]',
                 r'=\dfrac12(0-i)=-\dfrac i2')],
        'ex2.7-q3-i': [
            step('Take moduli on both sides', 'இருபுறமும் மட்டு காண்க',
                 'Use the two-factor rule repeatedly. Each factor contributes its own distance from the origin.',
                 'இரு காரணிகளுக்கான விதியைத் தொடர்ந்து பயன்படுத்துக. ஒவ்வொரு காரணியின் மட்டும் ஆதியிலிருந்து அதன் தொலைவாகும்.',
                 r'z_r=x_r+iy_r,\quad |uv|=|u||v|',
                 r'\left|\prod_{r=1}^n z_r\right|=|a+ib|', r'\prod_{r=1}^n |z_r|=\sqrt{a^2+b^2}'),
            step('Square both sides', 'இருபுறமும் வர்க்கப்படுத்துக',
                 'All square roots are nonnegative. Squaring the product squares every factor, including any zero factor.',
                 'வர்க்கமூலங்கள் அனைத்தும் குறையற்றவை. பெருக்கற்பலனை வர்க்கப்படுத்தும்போது ஒவ்வொரு காரணியும் வர்க்கமாகும். பூச்சியக் காரணிக்கும் இது பொருந்தும்.',
                 r'\sqrt{x_1^2+y_1^2}\cdots\sqrt{x_n^2+y_n^2}', r'=\sqrt{a^2+b^2}',
                 r'\prod_{r=1}^n(x_r^2+y_r^2)=a^2+b^2')],
        'ex2.7-q4': [
            step('Add one to both sides', 'இருபுறமும் ஒன்றைக் கூட்டுக',
                 'On the left the terms containing z cancel. On the right use the double-angle identities.',
                 'இடப்புறத்தில் z உள்ள உறுப்புகள் நீங்கும். வலப்புறத்தில் இரட்டைக் கோண முற்றொருமைகளைப் பயன்படுத்துக.',
                 r'z\ne1,\quad\theta\in\mathbb R',
                 r'1+\dfrac{1+z}{1-z}', r'=1+\cos2\theta+i\sin2\theta',
                 r'\dfrac2{1-z}=2\cos^2\theta+2i\sin\theta\cos\theta',
                 r'=2\cos\theta(\cos\theta+i\sin\theta)'),
            step('Divide by two and rearrange', 'இரண்டால் வகுத்து மாற்றி எழுதுக',
                 'The left side cannot vanish, so the cosine is nonzero. Move the unit factor to the other side.',
                 'இடப்புறம் பூச்சியமாகாது. ஆகவே கொசைன் மதிப்பும் பூச்சியமாகாது. அலகு மட்டு கொண்ட காரணியை மறுபுறம் கொண்டுவருக.',
                 r'\dfrac1{1-z}=\cos\theta(\cos\theta+i\sin\theta)',
                 r'\dfrac1{1-z}\ne0\Rightarrow\cos\theta\ne0',
                 r'\dfrac1{\cos\theta+i\sin\theta}=\cos\theta(1-z)'),
            step('Use the unit conjugate', 'அலகு மட்டு கொண்ட எண்ணின் இணையைப் பயன்படுத்துக',
                 'The reciprocal equals the conjugate. Cancel the common real term and divide by the nonzero cosine.',
                 'தலைகீழி அதன் இணைக்குச் சமம். பொதுவான மெய் உறுப்பை நீக்கிப் பூச்சியமற்ற கொசைன் மதிப்பால் வகுக்க.',
                 r'\cos^2\theta+\sin^2\theta=1', r'\cos\theta-i\sin\theta=\cos\theta-z\cos\theta',
                 r'z\cos\theta=i\sin\theta', r'z=i\tan\theta')],
        'ex2.7-q6': [
            step('Substitute and check the domain', 'பிரதியிட்டு வரையறையைச் சரிபார்க்க',
                 'The quotient must exist and be nonzero to have an argument. Exclude the zeros of both denominator and numerator.',
                 'வீச்சு வரையறுக்கப்பட ஈவு பூச்சியமின்றி அமைய வேண்டும். பகுதியையோ தொகுதியையோ பூச்சியமாக்கும் மதிப்புகளை நீக்குக.',
                 XY, r'w=\dfrac{z-i}{z+2},\quad z\ne-2,\ z\ne i',
                 r'=\dfrac{(x+iy)-i}{(x+iy)+2}=\dfrac{x+i(y-1)}{(x+2)+iy}'),
            step('Multiply by the conjugate', 'இணைக் கலப்பெண்ணால் பெருக்குக',
                 'The denominator becomes a positive real number. Separate the terms with one factor of i from the real terms.',
                 'பகுதி நேர்ம மெய்யெண்ணாகிறது. i ஒரு முறை மட்டும் வரும் உறுப்புகளை மெய் உறுப்புகளிலிருந்து பிரிக்க.',
                 r'D=(x+2)^2+y^2>0', r'w=\dfrac{[x+i(y-1)][(x+2)-iy]}{D}',
                 r'\operatorname{Re}w=\dfrac{x(x+2)+y(y-1)}{D}',
                 r'\operatorname{Im}w=\dfrac{(y-1)(x+2)-xy}{D}'),
            step('Use the first quadrant', 'முதல் காற்பகுதியைப் பயன்படுத்துக',
                 'The angle belongs to the quotient. Its two parts are positive, so inverse tangent gives its argument. Cancel the common denominator and cross multiply.',
                 'கொடுக்கப்பட்ட வீச்சு ஈவிற்குரியது. இரு பகுதிகளும் நேர்மம் என்பதால் நேர்மாறு டேன்ஜென்ட் அதன் வீச்சைத் தரும். பொதுப் பகுதியை நீக்கிக் குறுக்குப் பெருக்குக.',
                 r'\arg w=\dfrac\pi4,\quad\operatorname{Re}w,\operatorname{Im}w>0',
                 r'\tan^{-1}\left(\dfrac{(y-1)(x+2)-xy}{x(x+2)+y(y-1)}\right)=\dfrac\pi4',
                 r'\dfrac{(y-1)(x+2)-xy}{x(x+2)+y(y-1)}=\tan\dfrac\pi4=1',
                 r'(y-1)(x+2)-xy', r'=x(x+2)+y(y-1)', marks=2),
            step('Expand and retain the positive arc', 'விரித்து நேர்ம நிபந்தனைக்குரிய வில்லைத் தேர்க',
                 'The equality gives the required equation. The positive imaginary part selects only the correct arc.',
                 'சமத்துவத்திலிருந்து தேவையான சமன்பாடு கிடைக்கும். கற்பனைப் பகுதி நேர்மமாகும் வில் மட்டுமே பொருந்தும்.',
                 r'2y-x-2=x^2+2x+y^2-y', r'x^2+y^2+3x-3y+2=0', r'2y-x-2>0')],
    }
    proof = combined_proof()
    for part in ('i', 'ii'):
        work['ex2.7-q5-'+part] = proof
    return work


def exponential():
    return [
        step('Euler’s formula', 'ஆய்லர் வாய்பாடு',
             'Use the double angle in Euler’s formula and collect all terms containing z.',
             'ஆய்லர் வாய்பாட்டில் இரட்டைக் கோணத்தைப் பிரதியிட்டு z உள்ள உறுப்புகளைத் தொகுக்க.',
             r'z\ne1,\quad\theta\in\mathbb R', r'e^{it}=\cos t+i\sin t',
             r'1+z=(1-z)e^{2i\theta}', r'z(1+e^{2i\theta})=e^{2i\theta}-1'),
        step('Check the divisor', 'வகுப்பானைச் சரிபார்க்க',
             'A zero cosine would give a contradiction in the previous equation. The divisor is therefore nonzero.',
             'கொசைன் மதிப்பு பூச்சியமெனில் முந்தைய சமன்பாட்டில் முரண்பாடு வரும். எனவே வகுப்பான் பூச்சியமல்ல.',
             r'\cos\theta=0\Rightarrow e^{2i\theta}=-1', r'e^{2i\theta}=-1\Rightarrow 0=-2',
             r'z=\dfrac{e^{2i\theta}-1}{1+e^{2i\theta}}'),
        step(r'Divide both by «e^{i\theta}»', r'இரண்டையும் «e^{i\theta}» ஆல் வகுக்க',
             'Divide numerator and denominator by the same nonzero exponential. Subtraction isolates sine and addition isolates cosine.',
             'தொகுதியையும் பகுதியையும் ஒரே பூச்சியமற்ற அடுக்குக்குறிச் சார்பு மதிப்பால் வகுக்க. கழித்தால் சைன் உறுப்பும் கூட்டினால் கொசைன் உறுப்பும் கிடைக்கும்.',
             r'z=\dfrac{e^{i\theta}-e^{-i\theta}}{e^{-i\theta}+e^{i\theta}}',
             r'=\dfrac{2i\sin\theta}{2\cos\theta}=i\tan\theta')]


def combined_proof():
    return [
        step('Cubic identity and De Moivre’s theorem', 'கன முற்றொருமையும் டி மாய்வரின் தேற்றமும்',
             'Choose unit complex numbers. The two given sums are the real and imaginary parts of their sum, so the sum vanishes.',
             'அலகு மட்டு கொண்ட கலப்பெண்களைத் தேர்க. அவற்றின் கூடுதலின் மெய்ப்பகுதியும் கற்பனைப் பகுதியுமே கொடுக்கப்பட்ட இரு கூட்டுத்தொகைகள். எனவே கூடுதல் பூச்சியம்.',
             r'P=x^2+y^2+z^2-xy-yz-zx',
             r'x^3+y^3+z^3-3xyz=(x+y+z)P',
             CIS, r'(\operatorname{cis}t)^n=\operatorname{cis}(nt),\ n\in\mathbb Z',
             r'x=\cos\alpha+i\sin\alpha', r'y=\cos\beta+i\sin\beta', r'z=\cos\gamma+i\sin\gamma',
             r'x+y+z=0+i\cdot0=0', r'x^3+y^3+z^3=3xyz'),
        step('Cube on the LHS and multiply on the RHS', 'இடப்புறம் கனமாக்கி வலப்புறம் பெருக்குக',
             'Cubing triples each angle. The product on the right adds the three angles and keeps the factor three.',
             'கனமாக்கும்போது ஒவ்வொரு கோணமும் மும்மடங்காகும். வலப்புறப் பெருக்கலில் மூன்று கோணங்களும் கூடும். காரணி 3 மாறாது.',
             r'S=\alpha+\beta+\gamma',
             r'(\cos\alpha+i\sin\alpha)^3', r'{}+(\cos\beta+i\sin\beta)^3',
             r'{}+(\cos\gamma+i\sin\gamma)^3', r'=3(\cos\alpha+i\sin\alpha)',
             r'{}\times(\cos\beta+i\sin\beta)', r'{}\times(\cos\gamma+i\sin\gamma)',
             r'(\cos3\alpha+i\sin3\alpha)', r'{}+(\cos3\beta+i\sin3\beta)',
             r'{}+(\cos3\gamma+i\sin3\gamma)', r'=3(\cos S+i\sin S)'),
        step('Compare parts', 'பகுதிகளை ஒப்பிடுக',
             'The real parts give (i). The coefficients of i in the same equation give (ii).',
             'இதே சமன்பாட்டில் மெய்ப்பகுதிகளை ஒப்பிட்டால் (i) கிடைக்கும். i-ன் கெழுக்களை ஒப்பிட்டால் (ii) கிடைக்கும்.',
             r'\mathrm{(i)}\ \cos3\alpha+\cos3\beta+\cos3\gamma', r'=3\cos(\alpha+\beta+\gamma)',
             r'\mathrm{(ii)}\ \sin3\alpha+\sin3\beta+\sin3\gamma', r'=3\sin(\alpha+\beta+\gamma)')]


def examples():
    return {
        'example-2.18': [
            step('Plot the three points', 'மூன்று புள்ளிகளையும் குறிக்க',
                 'Multiplication by i rotates the coordinates anticlockwise by a right angle. Add corresponding coordinates for the third number.',
                 'i ஆல் பெருக்கினால் புள்ளி ஆதியைச் சுற்றி எதிர்க்கடிகாரத் திசையில் ஒரு செங்கோணம் சுழலும். மூன்றாம் எண்ணுக்கு ஒத்த ஆயங்களைக் கூட்டுக.',
                 r'z=3+2i,\quad iz=i(3+2i)=-2+3i',
                 r'z+iz=(3-2)+i(2+3)=1+5i',
                 r'A(3,2),\quad B(1,5),\quad C(-2,3)',
                 extra=(r'i(x+iy)=-y+ix',)),
            step('Squared distances', 'தொலைவுகளின் வர்க்கங்கள்',
                 'Assign A to z, B to the sum and C to iz. Subtract the endpoints of each side and square its modulus.',
                 'z, கூடுதல், iz ஆகியவற்றை முறையே A, B, C என்க. ஒவ்வொரு பக்கத்தின் முனைப்புள்ளிகளுக்குரிய எண்களைக் கழித்து மட்டின் வர்க்கத்தைக் காண்க.',
                 r'|a+ib|^2=a^2+b^2', r'AB^2=|-2+3i|^2=4+9=13',
                 r'BC^2=|-3-2i|^2=9+4=13', r'CA^2=|5-i|^2=25+1=26'),
            step('Isosceles right triangle', 'இருசமபக்கச் செங்கோண முக்கோணம்',
                 'The equal sides meet at B. The converse of Pythagoras gives the angle opposite CA.',
                 'சமமான பக்கங்கள் B-இல் சந்திக்கின்றன. பிதாகரஸ் தேற்றத்தின் மறுதலையால் CA-க்கு எதிரான கோணம் கிடைக்கும்.',
                 r'AB=BC', r'AB^2+BC^2=26=CA^2', r'\angle ABC=90^\circ')],
        'example-2.19': [
            step('Use the circle form', 'வட்ட வடிவைப் பயன்படுத்துக',
                 'Factor three from all terms. The imaginary coordinate of the centre is negative because the entire centre is subtracted.',
                 'எல்லா உறுப்புகளிலிருந்தும் 3-ஐ வெளியே எடுக்க. மையத்திற்குரிய எண் முழுவதும் கழிக்கப்படுவதால் அதன் கற்பனை ஆயம் எதிர்மம்.',
                 *CIRCLE, r'|3z-5+i|=4', r'3\left|z-\dfrac{5-i}3\right|=4',
                 r'\left|z-\left(\dfrac53-\dfrac i3\right)\right|=\dfrac43'),
            step('Centre and radius', 'மையமும் ஆரமும்',
                 'Every point has the same positive distance from this centre, giving a circle.',
                 'மையத்திலிருந்து எல்லாப் புள்ளிகளும் ஒரே நேர்மத் தொலைவில் உள்ளதால் இது வட்டம்.',
                 r'z_0=\dfrac53-\dfrac i3', r'\left(\dfrac53,-\dfrac13\right),\quad r=\dfrac43')],
        'example-2.20': [
            step('Identify the boundary', 'எல்லையைக் காண்க',
                 'Replace the strict inequality by equality only to locate the boundary circle.',
                 'எல்லை வட்டத்தைக் காண்பதற்கு மட்டும் சமனிலிக்குப் பதிலாகச் சமக்குறியைப் பயன்படுத்துக.',
                 *CIRCLE, r'|z+2-i|=2', r'|z-(-2+i)|=2'),
            step('Interior only', 'உட்பகுதி மட்டும்',
                 'Return to the original inequality. A point at exactly the radius is excluded.',
                 'கொடுக்கப்பட்ட சமனிலிக்குத் திரும்புக. ஆரத்திற்குச் சமமான தொலைவில் உள்ள புள்ளி சேராது.',
                 r'z_0=-2+i,\quad(-2,1),\quad r=2', r'|z-(-2+i)|<2')],
        'example-2.21': [
            step('(i) Substitute and square both sides', '(i) பிரதியிட்டு இருபுறமும் வர்க்கப்படுத்துக',
                 'Subtract i from the imaginary coordinate only. Squaring preserves equality of nonnegative distances.',
                 'i-ஐக் கழிக்கும்போது கற்பனை ஆயம் மட்டுமே மாறும். குறையற்ற தொலைவுகளை வர்க்கப்படுத்தினாலும் சமத்துவம் மாறாது.',
                 XY, MOD, r'|z|=|z-i|', r'|x+iy|=|x+i(y-1)|',
                 r'\sqrt{x^2+y^2}=\sqrt{x^2+(y-1)^2}',
                 r'x^2+y^2=x^2+y^2-2y+1', r'2y-1=0'),
            step('(ii) Substitute and square both sides', '(ii) பிரதியிட்டு இருபுறமும் வர்க்கப்படுத்துக',
                 'Double both coordinates before subtracting the constants. Square three too and collect the constant terms.',
                 'மாறிலிகளைக் கழிக்கும் முன் இரு ஆயங்களையும் இரட்டிப்பாக்குக. மூன்றையும் வர்க்கப்படுத்தி மாறிலிகளைத் தொகுக்க.',
                 r'|2z-3-i|=3', r'|2(x+iy)-3-i|=3', r'|(2x-3)+i(2y-1)|=3',
                 r'\sqrt{(2x-3)^2+(2y-1)^2}=3', r'(2x-3)^2+(2y-1)^2=9',
                 r'4x^2-12x+9+4y^2-4y+1=9', r'4x^2+4y^2-12x-4y+1=0')],
        'example-2.23': [
            step('(i) Quadrant III', '(i) மூன்றாம் காற்பகுதி',
                 'Both coordinates are negative. Subtract a half turn from the reference angle to obtain the principal angle.',
                 'இரு ஆயங்களும் எதிர்மம். முதன்மை வீச்சைப் பெறக் குறுங்கோணத்திலிருந்து அரைச்சுற்றைக் கழிக்க.',
                 r'z=r(\cos\theta+i\sin\theta)', r'r=\sqrt{(-1)^2+(-1)^2}=\sqrt2',
                 r'\alpha=\tan^{-1}1=\dfrac\pi4', r'\theta=\alpha-\pi=-\dfrac{3\pi}4',
                 r'-1-i=\sqrt2(\cos\theta+i\sin\theta)',
                 r'\cos\theta=\sin\theta=-\dfrac1{\sqrt2}'),
            step('(ii) Quadrant I', '(ii) முதல் காற்பகுதி',
                 'Both coordinates are positive, so the reference angle is the principal angle. For either part, adding whole turns preserves both coordinates.',
                 'இரு ஆயங்களும் நேர்மம் என்பதால் குறுங்கோணமே முதன்மை வீச்சு. இரு பகுதிகளிலும் முழுச் சுற்றுகளைக் கூட்டினால் ஆயங்கள் மாறாது.',
                 r'r=\sqrt{1^2+(\sqrt3)^2}=2', r'\theta=\tan^{-1}\sqrt3=\dfrac\pi3',
                 r'1+i\sqrt3=2(\cos\theta+i\sin\theta)',
                 r'2\cos\dfrac\pi3=1,\quad 2\sin\dfrac\pi3=\sqrt3',
                 r'\arg z=\theta+2k\pi,\quad k\in\mathbb Z')],
        'example-2.24': [
            step('Arguments of the two numbers', 'இரு எண்களின் வீச்சுகள்',
                 'The numerator is on the negative real axis. The denominator has two positive coordinates, so use the acute angle.',
                 'தொகுதி எதிர்ம மெய்யச்சில் உள்ளது. பகுதியின் இரு ஆயங்களும் நேர்மம் என்பதால் குறுங்கோணத்தை எடுக்க.',
                 r'\operatorname{Arg}(-2)=\pi', r'\operatorname{Arg}(1+i\sqrt3)=\tan^{-1}\sqrt3=\dfrac\pi3'),
            step('Subtract and check the range', 'கழித்து வரம்பைச் சரிபார்க்க',
                 'Both numbers are nonzero. Their angle difference already lies in the principal interval, so no full turn is needed.',
                 'இரு எண்களும் பூச்சியமற்றவை. வீச்சுகளின் வேறுபாடு முதன்மை இடைவெளியில் உள்ளதால் முழுச் சுற்றைச் சேர்க்கத் தேவையில்லை.',
                 r'\arg\dfrac uv\equiv\arg u-\arg v\pmod{2\pi}',
                 r'\pi-\dfrac\pi3=\dfrac{2\pi}3\in(-\pi,\pi]', r'\operatorname{Arg}z=\dfrac{2\pi}3')],
        'example-2.25': [
            step('Polar multiplication', 'துருவப் பெருக்கல்',
                 'Multiply the lengths. Add the rotations after expressing both angles in sixths of a half turn.',
                 'மட்டுகளைப் பெருக்குக. இரு கோணங்களையும் ஒரே பகுதி கொண்ட பின்னங்களாக எழுதி வீச்சுகளைக் கூட்டுக.',
                 *PRODUCT, r'r=\dfrac32\cdot6=9',
                 r'\theta=\dfrac\pi3+\dfrac{5\pi}6=\dfrac{7\pi}6'),
            step('Rectangular form', 'செவ்வக வடிவம்',
                 'The angle is in quadrant III. Both sine and cosine are negative.',
                 'கோணம் மூன்றாம் காற்பகுதியில் உள்ளதால் சைன், கொசைன் இரண்டும் எதிர்மம்.',
                 r'\dfrac{7\pi}6=\pi+\dfrac\pi6', r'9\left(\cos\dfrac{7\pi}6+i\sin\dfrac{7\pi}6\right)',
                 r'=9\left(-\dfrac{\sqrt3}2-\dfrac i2\right)', r'=-\dfrac{9\sqrt3}2-\dfrac92 i')],
        'example-2.26': [
            step('Polar division', 'துருவ வகுத்தல்',
                 'Divide by the positive radius four. Subtracting the negative angle adds its magnitude.',
                 'நேர்ம மட்டான நான்கால் வகுக்க. எதிர்மக் கோணத்தைக் கழிக்கும்போது அதன் தனிமதிப்பு கூடும்.',
                 *DIVISION, r'r=\dfrac24=\dfrac12',
                 r'\theta=\dfrac{9\pi}4-\left(-\dfrac{3\pi}2\right)', r'=\dfrac{9\pi}4+\dfrac{6\pi}4=\dfrac{15\pi}4'),
            step('Remove two turns', 'இரு முழுச் சுற்றுகளை நீக்குக',
                 'The direction is below the positive real axis. Only the imaginary part is negative.',
                 'திசை நேர்ம மெய்யச்சுக்குக் கீழே உள்ளது. கற்பனைப் பகுதி மட்டும் எதிர்மம்.',
                 r'\dfrac{15\pi}4-4\pi=-\dfrac\pi4',
                 r'\dfrac12\left[\cos\left(-\dfrac\pi4\right)+i\sin\left(-\dfrac\pi4\right)\right]',
                 r'=\dfrac12\left(\dfrac1{\sqrt2}-\dfrac i{\sqrt2}\right)',
                 r'=\dfrac{\sqrt2}4-i\dfrac{\sqrt2}4')],
        'example-2.27': [
            step('Substitute', 'பிரதியிடுக',
                 'Exclude the pole and the zero of the quotient before taking its argument.',
                 'வீச்சைக் காணும் முன் ஈவை வரையறுக்க இயலாத புள்ளியையும் ஈவு பூச்சியமாகும் புள்ளியையும் நீக்குக.',
                 XY, r'w=\dfrac{z-1}{z+1},\quad z\ne\pm1', r'=\dfrac{(x-1)+iy}{(x+1)+iy}'),
            step('Use the conjugate', 'இணையைப் பயன்படுத்துக',
                 'The terms in xy cancel. The remaining imaginary coefficient is twice y.',
                 'xy உள்ள உறுப்புகள் நீங்குகின்றன. மீதமுள்ள கற்பனைப் பகுதியின் மதிப்பு y-ன் இருமடங்கு.',
                 r'D=(x+1)^2+y^2>0', r'w=\dfrac{(x-1+iy)(x+1-iy)}D',
                 r'D\operatorname{Re}w=(x-1)(x+1)+y^2',
                 r'D\operatorname{Im}w=y(x+1)-y(x-1)=2y',
                 r'w=\dfrac{x^2+y^2-1+2iy}D', marks=2),
            step('Positive imaginary axis', 'நேர்மக் கற்பனை அச்சு',
                 'Tangent is undefined at this angle. Read the components of a point on the positive imaginary axis directly.',
                 'இக்கோணத்தில் டேன்ஜென்ட் வரையறுக்கப்படவில்லை. நேர்மக் கற்பனை அச்சில் உள்ள புள்ளியின் ஆயங்களை நேரடியாகப் பயன்படுத்துக.',
                 r'\arg w=\dfrac\pi2', r'\operatorname{Re}w=0,\quad\operatorname{Im}w>0'),
            step('Upper semicircle', 'மேல் அரைவட்டம்',
                 'Since the denominator is positive, the imaginary numerator must be positive. The endpoints are excluded.',
                 'பகுதி நேர்மம் என்பதால் கற்பனைப் பகுதிக்குரிய தொகுதியும் நேர்மம். முனைப்புள்ளிகள் சேரா.',
                 r'x^2+y^2-1=0,\quad 2y>0', r'x^2+y^2=1,\quad y>0')],
    }


def solution(stages):
    """Use the same mathematics in the fallback, the marked steps and the GURU notes."""
    exam = [s for s, _ in stages]
    return dict(examSteps=exam,
                quick=[block(s['en'], s['ta'], *s['math']) for s in exam],
                detailedSteps={i: block(s['en'], s['ta']) for i, s in enumerate(exam, 1)},
                derivations={i: [note] for i, (_, note) in enumerate(stages, 1)})


def attach(rows):
    by = {q['id'].removeprefix('g12-ch2-'): q for q in rows if q['chapter'] == 2}
    for key, stages in (cartesian() | polar() | examples()).items():
        q = by[key]
        if q.get('assessmentHold'):
            raise ValueError('Cannot assign marks to '+key)
        q.update(solution(stages))
        q['sharedWorking'] = True

    by['ex2.6-q4-i']['deep'] = [block(
        'The distance from «z» to «2+i» remains three units throughout the circle.',
        '«z» இலிருந்து «2+i» வரையிலான தொலைவு வட்டத்தின் மீது எப்போதும் மூன்று அலகுகள்.')]
    by['ex2.6-q5-i']['answer']['math'] = [r'x^2+y^2-8x-240=0']
    by['ex2.7-q3-i']['answer'] = block(
        'Product of squared moduli', 'மட்டுகளின் வர்க்கங்களின் பெருக்கற்பலன்',
        r'\prod_{r=1}^n(x_r^2+y_r^2)=a^2+b^2')
    # The textbook's unqualified claim stays visible and unscored. Keep the
    # complete quadrant analysis and counterexample in complex_conditions.py.
    held = by['ex2.7-q3-ii']
    if set(held['assessmentHold']) != {'en', 'ta'}:
        raise ValueError('Reconcile the printed inverse-tangent claim first')
    held['examDisclosure'] = [
        block('For nonzero factors the product rule gives',
              'பூச்சியமற்ற காரணிகளுக்குப் பெருக்கல் விதிப்படி',
              r'z_r=x_r+iy_r,\quad Z=a+ib',
              r'\sum_r\arg z_r\equiv\arg Z\pmod{2\pi}'),
        block('A principal inverse tangent determines direction only up to a half turn. All ratios must exist.',
              'முதன்மை நேர்மாறு டேன்ஜென்ட் மதிப்பில் அரைச்சுற்று வேறுபாடு இருக்கலாம். எல்லா விகிதங்களும் வரையறுக்கப்பட வேண்டும்.',
              r'x_r\ne0\ (\forall r),\quad a\ne0',
              r'\arg z_r\equiv\tan^{-1}\dfrac{y_r}{x_r}\pmod\pi',
              r'\arg Z\equiv\tan^{-1}\dfrac ba\pmod\pi'),
        block('The printed full-turn formula holds if every factor and the product have positive real parts. In general the difference can be a half turn.',
              'ஒவ்வொரு காரணியின் மெய்ப்பகுதியும் பெருக்கற்பலனின் மெய்ப்பகுதியும் நேர்மமெனில் அச்சிட்ட முழுச் சுற்று வாய்பாடு பொருந்தும். பொதுவாக அரைச்சுற்று வேறுபாடு வரலாம்.',
              r'(1+i)^3=-2+2i', r'3\cdot\dfrac\pi4-\left(-\dfrac\pi4\right)=\pi')]
    held['sharedWorking'] = True
    q = by['ex2.7-q4']
    q['alternativeMethod'] = solution(exponential())
    q['detailPlan'] = block(
        'Add one to turn the numerator on the left into a constant. Factor the right side using double angles.',
        'ஒன்றைக் கூட்டினால் இடப்புறத் தொகுதி மாறிலியாகும். வலப்புறத்தில் இரட்டைக் கோணத்தைப் பயன்படுத்திக் காரணிப்படுத்துக.')
    q['deep'] = [block(
        'Both methods isolate the same half angle. The two unit factors below are conjugates, so dividing them doubles the angle.',
        'இரு முறைகளிலும் ஒரே அரைக்கோணம் கிடைக்கிறது. கீழுள்ள அலகு மட்டு கொண்ட இரு எண்களும் ஒன்றுக்கொன்று இணை. எனவே வகுக்கும்போது கோணம் இரட்டிப்பாகும்.',
        r'\dfrac{\cos\theta+i\sin\theta}{\cos\theta-i\sin\theta}',
        r'=\dfrac{e^{i\theta}}{e^{-i\theta}}=e^{2i\theta}')]
    q['answer'] = block('Required value', 'தேவையான மதிப்பு', r'z = i\tan\theta')

    # Each historical part URL opens the same proof and both conclusions.
    joint = block('Real and imaginary parts', 'மெய்ப்பகுதியும் கற்பனைப் பகுதியும்',
                  *by['ex2.7-q5-i']['examSteps'][-1]['math'])
    from .ch2_ex2_5_to_2_7 import EX27
    stem, first, join = EX27['questions']['5-i']['printedPrompt']
    _, second, end = EX27['questions']['5-ii']['prompt']
    prompt = [stem, block(first['en'], first['ta']), block('(i)', '(i)', *first['math']),
              join, block('(ii)', '(ii)', *second['math']), end]
    for part in ('i', 'ii'):
        q = by['ex2.7-q5-'+part]
        q['prompt'] = prompt
        q['answer'] = joint
        q['detailPlan'] = block(
            'Combine the two zero sums into one complex equation. One cubic identity will yield both conclusions.',
            'பூச்சியமாகும் இரு கூடுதல்களையும் ஒரே கலப்பெண் சமன்பாடாக எழுதுக. ஒரே கன முற்றொருமையிலிருந்து இரு முடிவுகளும் கிடைக்கும்.')
        q['deep'] = [block(
            'Since the sum vanishes, the first factor on the right of the cubic identity is zero. Equality of complex numbers gives two real equations.',
            'கூடுதல் பூச்சியம் என்பதால் கன முற்றொருமையின் வலப்புற முதல் காரணி பூச்சியம். கலப்பெண்கள் சமமானால் இரு மெய்யெண் சமன்பாடுகள் கிடைக்கும்.')]
    by['ex2.7-q6']['answer'] = block(
        'Required equation and arc condition', 'தேவையான சமன்பாடும் வில்லுக்கான நிபந்தனையும்',
        r'x^2+y^2+3x-3y+2=0', r'2y-x-2>0')
    by['example-2.21']['deep'] = [block(
        'The first locus bisects the segment from «0» to «i» at right angles. Completing the squares in the second equation gives a circle.',
        'முதல் நியமப்பாதை «0» மற்றும் «i» ஆகியவற்றை இணைக்கும் கோட்டுத்துண்டின் செங்குத்து இருசமவெட்டி. இரண்டாம் சமன்பாட்டில் முழு வர்க்கமாக்கினால் வட்டம் கிடைக்கும்.',
        r'\left(x-\dfrac32\right)^2+\left(y-\dfrac12\right)^2=\dfrac94')]
    by['example-2.23']['answer'] = block(
        'Principal polar forms', 'முதன்மை வீச்சுகளுடன் துருவ வடிவங்கள்',
        r'\mathrm{(i)}\ \sqrt2\left(\cos\left(-\dfrac{3\pi}4\right)+i\sin\left(-\dfrac{3\pi}4\right)\right)',
        r'\mathrm{(ii)}\ 2\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)')
    by['example-2.26']['deep'] = [block(
        'Multiply the result by the original divisor to recover the numerator. The divisor points along the positive imaginary axis.',
        'விடையைக் கொடுக்கப்பட்ட வகுப்பானால் பெருக்கினால் தொகுதி கிடைக்கும். வகுப்பான் நேர்மக் கற்பனை அச்சில் உள்ளது.',
        r'4\operatorname{cis}\left(-\dfrac{3\pi}2\right)=4i',
        r'\left(\dfrac{\sqrt2}4-i\dfrac{\sqrt2}4\right)4i',
        r'=\sqrt2(1+i)=2\operatorname{cis}\dfrac{9\pi}4')]
    by['example-2.27']['answer'] = block(
        'On the upper semicircle', 'மேல் அரைவட்டத்தில்', r'x^2+y^2=1,\quad y>0')
