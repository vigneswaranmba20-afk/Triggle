"""Place the explanation at the mathematical transition it justifies.

Step numbers start at one. The offset counts original formula lines already
shown within that step. Replacements leave the Exam Mode source intact.
"""
from content import block


def expand(out):
    def note(key, step, en, ta, *math, at=0, replace=0):
        route = 'example-2.' + key[1:] if key.startswith('e') else 'ex2.' + key
        target = out.setdefault('g12-ch2-' + route, {}).setdefault(step, [])
        target.append(dict(block(en, ta, *math), at=at, replaceCount=replace))

    powers(note)
    arithmetic(note)
    conjugates(note)
    lengths(note)
    loci(note)
    angles(note)
    roots(note)
    choices(note, out)
    examples(note)
    individual_roots(note)


def powers(n):
    n('1-q1', 1, 'Split each exponent into full cycles and a remainder. Each complete cycle contributes a factor of one.',
      'ஒவ்வோர் அடுக்கையும் முழுச் சுற்றுகளாகவும் மீதியாகவும் பிரிக்க. ஒவ்வொரு முழுச் சுற்றும் ஒன்று என்ற காரணியைத் தரும்.',
      r'i^{1947}=(i^4)^{486}i^3=1\cdot(-i)',
      r'i^{1950}=(i^4)^{487}i^2=1\cdot(-1)', at=3, replace=1)
    n('1-q2', 1, 'A negative power means a reciprocal. Since the positive exponent leaves remainder one, multiply the reciprocal by i above and below.',
      'எதிர்ம அடுக்கு தலைகீழியைக் குறிக்கும். நேர்ம அடுக்கின் மீதி ஒன்று. தலைகீழியின் தொகுதியையும் பகுதியையும் i ஆல் பெருக்குக.',
      r'1869=4(467)+1,\quad i^{1869}=i',
      r'i^{-1869}=\frac1i=\frac{i}{i^2}=-i', at=3)
    n('1-q3', 2, 'Start the second group four powers later and the third eight powers later. Each is a copy of the first group.',
      'இரண்டாம் தொகுதியில் அடுக்குகள் நான்கும் மூன்றாம் தொகுதியில் எட்டும் அதிகம். இரண்டும் முதல் தொகுதியின் மதிப்பையே தரும்.',
      r'S=i+i^2+i^3+i^4=0', r'i^5+\cdots+i^8=i^4 S',
      r'i^9+\cdots+i^{12}=i^8 S')
    n('1-q4', 2, 'Multiplying the numerator and denominator by i preserves the fraction. The product in the denominator is one because the square of i is negative one.',
      'தொகுதியையும் பகுதியையும் i ஆல் பெருக்கும்போது பின்னத்தின் மதிப்பு மாறாது. i இன் வர்க்கம் எதிர் ஒன்று என்பதால் பகுதியில் உள்ள பெருக்கற்பலன் ஒன்று.',
      r'\dfrac{1}{-i}=\dfrac{i}{(-i)i}=\dfrac{i}{-(-1)}=i', at=1)
    n('1-q5', 1, 'Multiplication adds the exponents. Pair the first and last exponents, then the second and next to last. There are a thousand equal pairs.',
      'பெருக்கும்போது அடுக்குகள் கூடும். முதல் அடுக்கையும் கடைசி அடுக்கையும் சோடியாக்கி இதேபோல் தொடர்க. சமக் கூடுதல் கொண்ட ஆயிரம் சோடிகள் கிடைக்கும்.',
      r'i\cdot i^2\cdots i^{2000}=i^{1+2+\cdots+2000}',
      r'1+2000=2+1999=\cdots=1000+1001=2001', at=1)
    n('1-q6', 2, 'Two complete groups account for eight terms. The next two exponents have different remainders.',
      'இரு முழுத் தொகுதிகளில் எட்டு உறுப்புகள் உள்ளன. எஞ்சிய இரு அடுக்குகளின் மீதிகள் வெவ்வேறு.',
      r'51+8=59,\quad 59=4(14)+3,\quad60=4(15)')


def arithmetic(n):
    n('2-q1-i', 2, 'Group the terms containing i. Their coefficients add just like signed real numbers.',
      'i உள்ள உறுப்புகளை ஒன்றாகச் சேர்க்க. அவற்றின் கெழுக்களைக் குறிகளுடன் கூட்டுக.',
      r'5-2i-1+3i=(5-1)+(-2i+3i)', r'-2i+3i=(-2+3)i=i')
    n('2-q1-ii', 2, 'Subtracting the entire product reverses both signs inside its brackets.',
      'முழுப் பெருக்கற்பலனையும் கழிப்பதால் அடைப்புக்குறிக்குள் உள்ள இரு குறிகளும் மாறும்.',
      r'-( -3-i)=3+i', r'5-2i+3+i=5+3-2i+i', at=1)
    n('2-q1-iii', 1, 'Each multiplier acts on both parts, including their signs.',
      'ஒவ்வொரு பெருக்கியும் இரு பகுதிகளையும் அவற்றின் குறிகளுடன் பெருக்கும்.',
      r'2z=2(5)+2(-2)i=10-4i',r'3w=3(-1)+3(3)i=-3+9i',replace=2)
    n('2-q1-iv', 1, 'Multiply each term in the first bracket by both terms in the second. The last product is real because it contains the square of i.',
      'முதல் அடைப்புக்குறியின் ஒவ்வோர் உறுப்பையும் இரண்டாம் அடைப்புக்குறியின் இரு உறுப்புகளாலும் பெருக்குக. கடைசிப் பெருக்கலில் i இன் வர்க்கம் வருவதால் அது மெய்யெண்.',
      r'5(-1)+5(3i)+(-2i)(-1)+(-2i)(3i)',r'(-2i)(3i)=-6i^2=-6(-1)=6',at=1)
    n('2-q1-v', 1, 'Multiplying the sum by itself produces two identical cross terms. This explains the coefficient two.',
      'கூடுதலை அதனாலேயே பெருக்கும்போது ஒரே மாதிரியான இரு குறுக்குப் பெருக்கல்கள் கிடைக்கும். இதனால் கெழு இரண்டு வருகிறது.',
      r'(z+w)(z+w)=z^2+zw+wz+w^2', r'zw+wz=zw+zw=2zw')
    n('2-q1-vi', 2, 'Keep both cross terms. Squaring each part separately would lose the imaginary term.',
      'இரு குறுக்குப் பெருக்கல்களையும் சேர்க்க. தனித்தனியாக மட்டும் வர்க்கப்படுத்தினால் கற்பனை உறுப்பு விடுபடும்.',
      r'(4+i)(4+i)=4(4)+4i+4i+i^2',r'4i+4i=8i')
    for part, diff, dest in [('i',r'i(x+iy)=ix+i^2y=-y+ix',r'(2,3)\mapsto(-3,2)'),
                             ('ii',r'-i(x+iy)=-ix-i^2y=y-ix',r'(2,3)\mapsto(3,-2)')]:
        n('2-q2-'+part, 1, 'Use equal units on both axes. Read the real part horizontally and the coefficient of i vertically. Follow how multiplication moves each coordinate.',
          'இரு அச்சுகளிலும் சம அலகுகளைப் பயன்படுத்துக. மெய்ப்பகுதியைக் கிடைமட்டமாகவும் i இன் கெழுவைச் செங்குத்தாகவும் குறிக்க. பெருக்கலால் ஆயங்கள் மாறுவதைக் கவனிக்க.',
          diff,dest)
    n('2-q3', 1, 'Distribute the minus sign across the second product. Both signs change.',
      'இரண்டாம் பெருக்கற்பலன் முழுவதையும் கழிப்பதால் இரு உறுப்புகளின் குறிகளும் மாறும்.',
      r'-(2-i)y=-2y+iy',at=1)
    n('2-q3', 2, 'Collect the variables on the left and the constants on the right.',
      'மாறிகளை இடப்பக்கத்திலும் மாறிலிகளை வலப்பக்கத்திலும் தொகுக்க.',
      r'(3x-2x)+(-2y+y)=3-5',at=1)
    n('2-q3', 2, 'Subtract 2y and 2 from both sides. Then multiply both sides by negative one.',
      'இருபுறமும் 2y மற்றும் 2 ஆகியவற்றைக் கழிக்க. பின் இருபுறமும் எதிர் ஒன்றால் பெருக்குக.',
      r'-x+y-2y=2-2',r'-x-y=0',at=3)
    n('2-q3', 3, 'The coefficients of y are opposites. Adding keeps two copies of x and cancels y.',
      'y இன் கெழுக்கள் ஒன்றுக்கொன்று எதிரெண்கள். கூட்டும்போது y நீங்கி x இன் இரு மடங்கு எஞ்சும்.',
      r'x+x=2x,\quad -y+y=0',at=1)
    n('3-q1-i',1,'Evaluate each grouping independently. The real number five changes only the real coordinate.',
      'ஒவ்வொரு தொகுப்பையும் தனித்தனியே கணக்கிடுக. மெய்யெண் ஐந்து மெய் ஆயத்தை மட்டும் மாற்றும்.',
      r'-3i-4i=(-3-4)i=-7i',r'5=5+0i')
    n('3-q1-ii',1,'The product of the two negative coefficients is positive. The square of i then changes the sign.',
      'இரு எதிர்மக் கெழுக்களின் பெருக்கற்பலன் நேர்மம். பின்னர் i இன் வர்க்கத்தால் குறி மாறும்.',
      r'(-3i)(-4i)=12(-1)=-12',at=2)
    n('3-q2-i',2,'Distribute three over the two terms before combining the imaginary coefficients.',
      'கற்பனைக் கெழுக்களைச் சேர்க்கும் முன் இரு உறுப்புகளையும் மூன்றால் பெருக்குக.',
      r'3(5+4i)=3(5)+3(4i)',r'3(-7i)+3(4i)=(-21+12)i')
    n('3-q2-ii',2,'In the second product, multiplication by i turns the imaginary term into a real one.',
      'இரண்டாம் பெருக்கலில் i ஆல் பெருக்கும்போது கற்பனை உறுப்பு மெய் உறுப்பாக மாறும்.',
      r'(-7i)(5+4i)=-35i-28i^2=-35i+28',at=1,replace=1)
    n('3-q3',1,'Negating both parts makes the sum zero. For a product of one, use the conjugate to cancel the cross terms, then divide by the positive squared length.',
      'இரு பகுதிகளின் குறிகளையும் மாற்றினால் கூடுதல் பூச்சியம். பெருக்கற்பலன் ஒன்று கிடைக்க இணையால் பெருக்கிக் குறுக்கு உறுப்புகளை நீக்கி, நேர்மமான நீளத்தின் வர்க்கத்தால் வகுக்க.',
      r'(x+iy)+(-x-iy)=(x-x)+i(y-y)',r'(x+iy)(x-iy)=x^2-ixy+ixy-i^2y^2')
    for step,z,w,d in [(1,'2+5i','2-5i',29),(2,'-3-4i','-3+4i',25),(3,'1+i','1-i',2)]:
        n('3-q3',step,'Multiply back to check that the proposed reciprocal gives one.',
          'கிடைத்த தலைகீழியை மூல எண்ணால் பெருக்கி ஒன்று வருவதைச் சரிபார்க்க.',
          rf'({z})\frac{{{w}}}{{{d}}}=\frac{{{d}}}{{{d}}}=1',at=6 if step==1 else 2)

def conjugates(n):
    n('4-q1-i',2,'Conjugation keeps the real coordinate and reflects the other coordinate across the real axis.',
      'இணை காணும்போது மெய் ஆயம் மாறாது. மற்ற ஆயம் மெய்யச்சில் எதிரொளிப்பதால் குறி மாறும்.',
      r'\overline{x+iy}=x-iy,\quad (7,5)\mapsto(7,-5)')
    n('4-q1-ii',2,'Reduce each coefficient separately by dividing by ten. Both share the factor five fourths.',
      'இரு கெழுக்களையும் தனித்தனியாகப் பத்தால் சுருக்குக. இரண்டிலும் ஐந்தின் நான்கில் ஒரு பங்கு பொதுக் காரணி.',
      r'\frac{50-50i}{40}=\frac{50}{40}-\frac{50}{40}i',r'=\frac54-\frac54i=\frac54(1-i)',replace=2)
    n('4-q1-iii',2,'Write the imaginary term in fifths before adding the imaginary coefficients.',
      'கற்பனைக் கெழுக்களைக் கூட்டும் முன் கற்பனை உறுப்பைப் பகுதி ஐந்து கொண்ட பின்னமாக எழுதுக.',
      r'-3i=-\frac{15i}{5}',r'\frac{-15i+2+i}{5}=\frac{2+(-15+1)i}{5}')
    n('4-q2-i',1,'Multiply by a fraction equal to one. The two cross terms cancel in the denominator.',
      'ஒன்றுக்குச் சமமான பின்னத்தால் பெருக்குக. பகுதியிலுள்ள இரு குறுக்கு உறுப்புகளும் நீங்கும்.',
      r'\frac1{x+iy}\frac{x-iy}{x-iy}',r'(x+iy)(x-iy)=x^2-(iy)^2=x^2+y^2',at=1)
    n('4-q2-ii',1,'The conjugate has a minus sign before its imaginary term. Multiplying by i introduces a second minus sign through its square.',
      'இணையில் உள்ள எதிர்மக் குறியுடன் i இன் வர்க்கத்தால் வரும் எதிர்மக் குறியும் சேர்வதால் நேர்ம உறுப்பு கிடைக்கும்.',
      r'i(x-iy)=ix-i(iy)',r'-i(iy)=-i^2y=-(-1)y=y',r'i\bar z=y+ix',at=1,replace=1)
    n('4-q2-iii',1,'Distribute both multipliers. The final imaginary term has coefficient negative four, even though it contains no y.',
      'இரு பெருக்கிகளாலும் அடைப்புக்குறிகளை விரிக்க. கடைசிக் கற்பனை உறுப்பில் y இல்லாவிட்டாலும் அதன் கெழு எதிர் நான்கு.',
      r'P=3x+3iy+4x-4iy-4i',r'P=(3x+4x)+i(3y-4y-4)',at=1,replace=1)
    n('4-q3',3,'Inverting a quotient exchanges its numerator and denominator. Multiply each by the conjugate of the new denominator.',
      'ஈவின் தலைகீழி காணத் தொகுதி, பகுதியை இடமாற்றுக. புதிய பகுதியின் இணையால் இரண்டையும் பெருக்குக.',
      r'(-4+3i)(2+i)=-8-4i+6i+3i^2',r'=-8-3+2i=-11+2i',r'(2-i)(2+i)=4-i^2=5',at=1)
    n('4-q4',1,'For each reciprocal multiply one and the denominator by the conjugate. The new denominators are the squared lengths just computed.',
      'ஒவ்வொரு தலைகீழியிலும் ஒன்றையும் பகுதியையும் இணையால் பெருக்குக. புதிய பகுதிகள் இப்போது கண்ட நீளங்களின் வர்க்கங்கள்.',
      r'\frac1{3-4i}=\frac{3+4i}{(3-4i)(3+4i)}',r'\frac1{4+3i}=\frac{4-3i}{(4+3i)(4-3i)}')
    n('4-q4',3,'Multiply the reciprocal equation by both denominators. The imaginary parts then cancel in the new denominator when its conjugate is used.',
      'தலைகீழிகள் உள்ள சமன்பாட்டை இரு பகுதிகளாலும் பெருக்குக. பின் இணையால் பெருக்கும்போது புதிய பகுதியின் கற்பனை உறுப்புகள் நீங்கும்.',
      r'\frac1u=\frac{7+i}{25}\Rightarrow25=u(7+i)',r'(7+i)(7-i)=7^2-i^2=50')
    n('4-q5-i',2,'Subtract x from both sides, add iy and divide by the nonzero number «2i». This proves the reverse implication.',
      'இருபுறமும் x ஐக் கழித்து iy ஐக் கூட்டுக. பிறகு பூச்சியமற்ற «2i» ஆல் வகுக்க. இதனால் மறுதலை நிரூபிக்கப்படுகிறது.',
      r'iy=-iy\Rightarrow iy+iy=0',r'2iy=0\Rightarrow y=\dfrac0{2i}=0',at=1,replace=1)
    n('4-q5-ii',2,'Subtraction changes both signs in the second bracket. The real parts cancel and the imaginary terms add.',
      'கழிக்கும்போது இரண்டாம் அடைப்புக்குறியின் இரு குறிகளும் மாறும். மெய்ப்பகுதிகள் நீங்கி கற்பனை உறுப்புகள் கூடும்.',
      r'z-\bar z=x+iy-x+iy',r'=(x-x)+i(y+y)=2iy')
    for part in ('i', 'ii'):
        n('4-q6-'+part, 2, 'For the second power, double the angle and square the modulus. Multiply both trigonometric values by four.',
          'இரண்டாம் அடுக்கிற்குக் கோணத்தை இரட்டிப்பாக்கி மட்டை வர்க்கப்படுத்துக. இரு முக்கோணவியல் மதிப்புகளையும் நான்கால் பெருக்குக.',
          r'2\cdot\dfrac{\pi}{6}=\dfrac{\pi}{3},\qquad 2^2=4',
          r'4\left[\dfrac12+i\dfrac{\sqrt3}{2}\right]=2+2\sqrt3\,i',at=3,replace=1)
        n('4-q6-'+part, 2, 'At the fourth and fifth powers the angle lies in the second quadrant. The cosine is negative and the sine is positive.',
          'நான்காம், ஐந்தாம் அடுக்குகளுக்குரிய கோணங்கள் இரண்டாம் கால்பகுதியில் உள்ளன. கோசைன் எதிர்மம், சைன் நேர்மம்.',
          r'\dfrac{\pi}{2}<\dfrac{2\pi}{3}<\dfrac{5\pi}{6}<\pi',at=6)
    n('4-q7-i',3,'Write the first power term using real u and v. The second is its conjugate, so their real parts are equal.',
      'மெய்யெண்களான u, v கொண்டு முதல் அடுக்கை எழுதுக. இரண்டாம் அடுக்கு அதன் இணை என்பதால் அவற்றின் மெய்ப்பகுதிகள் சமம்.',
      r'(2+i\sqrt3)^{10}=u+iv',r'(2-i\sqrt3)^{10}=u-iv',r'Z=(u+iv)-(u-iv)=2iv')
    n('4-q7-ii',1,'Keep the square of i when multiplying the two negative imaginary terms.',
      'இரு எதிர்மக் கற்பனை உறுப்புகளைப் பெருக்கும்போது i இன் வர்க்கத்தைக் கவனிக்க.',
      r'171-19i-63i+7i^2=164-82i',r'(9+i)(9-i)=81+1=82',at=1)
    n('4-q7-ii',2,'Here the imaginary terms have opposite signs, so their product adds thirty to the real part.',
      'இங்கு கற்பனை உறுப்புகளின் குறிகள் எதிரெதிராக உள்ளதால் அவற்றின் பெருக்கல் மெய்ப்பகுதியுடன் முப்பதைக் கூட்டுகிறது.',
      r'140+120i-35i-30i^2=170+85i',r'(7-6i)(7+6i)=49+36=85',at=1)


def lengths(n):
    n('5-q1-i',1,'The numerator is on the imaginary axis. Its horizontal coordinate is zero. The denominator has positive length, so division is allowed.',
      'தொகுதி கற்பனை அச்சில் இருப்பதால் கிடை ஆயம் பூச்சியம். பகுதியின் நீளம் நேர்மம் என்பதால் வகுக்கலாம்.',
      r'|x+iy|=\sqrt{x^2+y^2}',r'|2i|=\sqrt{0^2+2^2},\quad |3+4i|^2=9+16>0')
    n('5-q1-ii',1,'Add the numbers before measuring length. Use the two conjugate denominators to obtain the same real denominator.',
      'நீளம் காணும் முன் எண்களைக் கூட்டுக. இணைகளாக உள்ள இரு பகுதிகளையும் பெருக்கி ஒரே மெய்யெண் பகுதியைப் பெறுக.',
      r'\frac{(2-i)(1-i)+(1-2i)(1+i)}{(1+i)(1-i)}',
      r'2-2i-i+i^2=1-3i',r'1+i-2i-2i^2=3-i',at=1,replace=1)
    n('5-q1-iii',2,'The modulus of a product is the product of its moduli. Group ten identical factors into five pairs.',
      'பெருக்கற்பலனின் மட்டு மதிப்பு மட்டு மதிப்புகளின் பெருக்கற்பலனுக்குச் சமம். பத்து சம காரணிகளை ஐந்து சோடிகளாக்குக.',
      r'|uv|=|u||v|,\quad(\sqrt2)^{10}=\big((\sqrt2)^2\big)^5')
    n('5-q1-iv',1,'Squaring removes each negative sign. The last two lengths agree because the same two squares occur in reverse order.',
      'வர்க்கப்படுத்தும்போது எதிர்மக் குறிகள் நீங்கும். கடைசி இரு நீளங்களிலும் ஒரே வர்க்கங்கள் இடம் மாறி வருவதால் நீளங்கள் சமம்.',
      r'|2i|=\sqrt{0+4}',r'|3-4i|^2=9+16,\quad |4-3i|^2=16+9')
    n('5-q2',2,'Both unit numbers are nonzero. Multiply the top and bottom by their product. The given restriction ensures that the new denominator is nonzero.',
      'அலகு மட்டு மதிப்புள்ள இரு எண்களும் பூச்சியமற்றவை. அவற்றின் பெருக்கற்பலனால் தொகுதியையும் பகுதியையும் பெருக்குக. கொடுத்த நிபந்தனையால் புதிய பகுதி பூச்சியமாகாது.',
      r'z_1z_2(1/z_1+1/z_2)=z_2+z_1',r'z_1z_2(1+1/(z_1z_2))=z_1z_2+1\ne0',at=2)
    n('5-q3',1,'Measure from the given point by subtracting its two coordinates. Compare squared distances because squaring preserves order for nonnegative lengths.',
      'கொடுத்த புள்ளியிலிருந்து அளக்க அதன் இரு ஆயங்களையும் கழிக்க. நீளங்கள் குறையற்றவை என்பதால் அவற்றின் வர்க்கங்களை ஒப்பிட்டாலும் வரிசை மாறாது.',
      r'|(a+ib)-(1+i)|^2=(a-1)^2+(b-1)^2',r'-8-1=-9,\quad 6-1=5')
    for key,u,w,m in [('4','z','6-8i',3),('5','z^2','-3',1),('6','z','6+8i',2)]:
        n('5-q'+key,2,'To obtain the lower bound, recover the longer vector by subtracting the shorter one from the sum. Apply the triangle inequality to that difference.',
          'கீழ் எல்லை காணக் கூடுதலிலிருந்து குறுகிய திசையனை நீக்கி நீளமான திசையனைப் பெறுக. அந்த வித்தியாசத்திற்கு முக்கோணச் சமனிலியைப் பயன்படுத்துக.',
          rf'u={u},\quad v={w},\quad v=(u+v)-u',
          rf'|v|\le |u+v|+|-u|=|u+v|+{m}',rf'|v|-{m}\le |u+v|\le |u|+|v|')
    n('5-q7',2,'Conjugation distributes over addition and changes only the sign of the imaginary part. Thus the sum and its conjugate have the same modulus.',
      'கூடுதலின் இணை என்பது இணைகளின் கூடுதல். கற்பனைப் பகுதியின் குறி மட்டுமே மாறுவதால் இரண்டின் மட்டு மதிப்புகளும் சமம்.',
      r'T=z_1+z_2+z_3,\quad |T|=1',
      r'\bar T=\bar z_1+\bar z_2+\bar z_3',
      r'|\bar T|^2=\bar T T=|T|^2=1',at=2)
    n('5-q7',3,'Alternative. Expand the squared modulus of each sum. Pair each cross term with its conjugate to get twice its real part.',
      'மாற்று முறை. ஒவ்வொரு கூடுதலின் மட்டு மதிப்பையும் வர்க்கப்படுத்தி விரிக்க. ஒவ்வொரு குறுக்கு உறுப்பையும் அதன் இணையுடன் கூட்டினால் அதன் மெய்ப்பகுதியின் இருமடங்கு கிடைக்கும்.',
      r'T=z_1+z_2+z_3',
      r'B=z_1\bar z_2+z_1\bar z_3+z_2\bar z_3',
      r'S=\operatorname{Re}(B),\quad B+\bar B=2S',
      r'|T|^2=1+4+9+B+\bar B',
      r'14+2S=1',at=2)
    n('5-q7',3,'Name the three terms of «P» and add their squared moduli. This gives the diagonal contribution «D» in the product «P\\bar P».',
      '«P» இன் மூன்று உறுப்புகளுக்கும் பெயரிட்டு அவற்றின் மட்டு மதிப்புகளின் வர்க்கங்களைக் கூட்டுக. «P\\bar P» என்ற பெருக்கலில் கிடைக்கும் இந்தக் கூடுதலை «D» என்க.',
      r'U=9z_1z_2,\quad V=4z_1z_3',
      r'W=z_2z_3,\quad P=U+V+W',
      r'|U|=18,\quad |V|=12,\quad |W|=6',
      r'D=18^2+12^2+6^2=504',at=2)
    n('5-q7',3,'In each cross term, the repeated factor and its conjugate give a squared modulus. The other three cross terms are the conjugates of these.',
      'ஒவ்வொரு குறுக்கு உறுப்பிலும் மீண்டும் வரும் காரணியையும் அதன் இணையையும் பெருக்கினால் மட்டு மதிப்பின் வர்க்கம் கிடைக்கும். மற்ற மூன்று குறுக்கு உறுப்புகள் இவற்றின் இணைகள்.',
      r'U\bar V=36|z_1|^2z_2\bar z_3=36z_2\bar z_3',
      r'U\bar W=9|z_2|^2z_1\bar z_3=36z_1\bar z_3',
      r'V\bar W=4|z_3|^2z_1\bar z_2=36z_1\bar z_2',
      r'U\bar V+U\bar W+V\bar W=36B',at=2)
    n('5-q7',3,'The same «14+2S» appears again. Substitute its known value and take the nonnegative square root.',
      'மீண்டும் «14+2S» கிடைக்கிறது. அதன் மதிப்பைப் பிரதியிடுக. மட்டு மதிப்பு எதிர்மமாகாது என்பதால் எதிர்மமற்ற வர்க்கமூலத்தை எடுக்க.',
      r'|P|^2=D+36(B+\bar B)',
      r'=504+72S=36(14+2S)',
      r'=36\cdot1=36',
      r'|P|=\sqrt{36}=6',at=2)
    n('5-q8',1,'In coordinates, a quarter turn takes the horizontal and vertical components to the negative vertical and the original horizontal component. Their dot product with the original vector is zero.',
      'கால் சுற்றில் கிடை ஆயம் பழைய செங்குத்து ஆயத்தின் எதிரெண்ணாகவும் செங்குத்து ஆயம் பழைய கிடை ஆயமாகவும் மாறும். பழைய திசையனுடன் புள்ளிப் பெருக்கல் பூச்சியம்.',
      r'i(x+iy)=-y+ix,\quad x(-y)+yx=0',at=2)
    n('5-q8',2,'Take the two perpendicular lengths as base and height. Doubling the area gives their product. A length cannot be negative.',
      'செங்குத்தான இரு நீளங்களை அடியாகவும் உயரமாகவும் எடுக்க. பரப்பளவின் இருமடங்கு அவற்றின் பெருக்கற்பலன். நீளம் எதிர்மமாகாது.',
      r'|iz|=|i||z|=1\cdot|z|',r'50=\frac12 |z|\cdot |z|',r'2(50)=|z|^2=100',replace=2)
    n('5-q9',2,'After keeping zero separately, take moduli and divide by the positive modulus. Multiply the original equation by z to turn the conjugate product into a real square.',
      'பூச்சியத்தைத் தனியே எடுத்த பின் மட்டு மதிப்புகளைக் கண்டு நேர்ம மட்டு மதிப்பால் வகுக்க. மூலச் சமன்பாட்டை z ஆல் பெருக்கி இணைகளின் பெருக்கலை மெய் வர்க்கமாக்குக.',
      r'z^3=-2\bar z\Rightarrow |z|^3=2|\bar z|=2|z|',
      r'|z|^3/|z|=2\Rightarrow |z|^2=2',r'z^4=-2z\bar z=-2|z|^2=-4',replace=2)
    for part,a,b,m in [('i',4,3,5),('ii',-6,8,10),('iii',-5,-12,13)]:
        square_root(n, '5-q10-'+part, a, b, m)


def square_root(n, key, a, b, m):
    # The worked example groups the modulus with step 1 and the signs with step 2.
    example = key == 'e17'
    n(key,1,'Expand both cross terms. Match the real terms and then the coefficients of i with the given number.',
      'இரு குறுக்கு உறுப்புகளையும் விரிக்க. முதலில் மெய் உறுப்புகளையும் பின் i இன் கெழுக்களையும் கொடுத்த எண்ணுடன் ஒப்பிடுக.',
      r'w=x+iy,\quad x,y\in\mathbb R',r'w^2=x^2+ixy+ixy+i^2y^2',rf'(x^2-y^2)+i(2xy)={a}{b:+d}i',at=1,replace=1)
    n(key,1 if example else 2,'The modulus of the square equals the squared modulus of the root. This gives the sum of the component squares.',
      'வர்க்கத்தின் மட்டு மதிப்பு மூலத்தின் மட்டு மதிப்பின் வர்க்கத்திற்குச் சமம். இதனால் இரு பகுதிகளின் வர்க்கங்களின் கூடுதல் கிடைக்கும்.',
      r'|w^2|=|w|\cdot|w|=|w|^2',r'|w|^2=x^2+y^2',
      rf'|{a}{b:+d}i|=\sqrt{{{a*a}+{b*b}}}={m}',
      rf'x^2+y^2={m}',at=3 if example else 0,replace=2)
    n(key,2,'Add the real-part equation to eliminate y, then subtract it to eliminate x. Divide each result by two.',
      'மெய்ப்பகுதிச் சமன்பாட்டைக் கூட்டினால் y நீங்கும். அதைக் கழித்தால் x நீங்கும். ஒவ்வொரு முடிவையும் இரண்டால் வகுக்க.',
      rf'2x^2={m}+({a})={m+a}',rf'2y^2={m}-({a})={m-a}',at=0 if example else 2)
    n(key,2 if example else 3,'The product is nonzero. Choose positive x first and use the product to fix the sign of y. Reversing both signs keeps the same square.',
      'பெருக்கற்பலன் பூச்சியமல்ல. முதலில் நேர்ம x ஐத் தேர்க. பெருக்கற்பலன் y இன் குறியைத் தீர்மானிக்கும். இரு குறிகளையும் ஒரே நேரத்தில் மாற்றினால் வர்க்கம் மாறாது.',
      rf'2xy={b}\Rightarrow y=\dfrac{{{b}}}{{2x}}',r'(-w)^2=w^2',at=2 if example else 0)


def loci(n):
    n('6-q1',1,'A quotient of modulus one has equal numerator and denominator lengths. Multiply by the denominator length only after excluding its zero.',
      'ஈவின் மட்டு மதிப்பு ஒன்று எனில் தொகுதி, பகுதியின் நீளங்கள் சமம். பகுதி பூச்சியமாகும் மதிப்பை நீக்கிய பின் அதன் நீளத்தால் பெருக்குக.',
      r'\frac{|z-4i|}{|z+4i|}=1,\quad |z+4i|>0',at=1)
    n('6-q1',2,'The squared x terms cancel. Expand both squares and subtract the common terms.',
      'இருபுறமும் x இன் வர்க்கம் நீங்கும். இரு வர்க்கங்களையும் விரித்துப் பொது உறுப்புகளைக் கழிக்க.',
      r'y^2-8y+16=y^2+8y+16',r'-8y=8y\Rightarrow -8y-8y=0',at=1)
    n('6-q2',1,'Distribute i before separating real and imaginary parts. The denominator vanishes only if both parts are zero.',
      'மெய் மற்றும் கற்பனைப் பகுதிகளைப் பிரிக்கும் முன் i ஆல் பெருக்குக. இரு பகுதிகளும் பூச்சியமானால் மட்டுமே பகுதி பூச்சியமாகும்.',
      r'2(x+iy)+1=2x+1+2iy',r'i(x+iy)+1=ix+i^2y+1=1-y+ix')
    n('6-q2',3,'Only the two cross products contribute to the imaginary coefficient. The product containing two imaginary units is real.',
      'இரு குறுக்குப் பெருக்கல்கள் மட்டுமே கற்பனைக் கெழுவைத் தருகின்றன. இரு கற்பனை அலகுகளின் பெருக்கல் மெய்யெண்.',
      r'(2x+1)(-ix)+2iy(1-y)',r'=i[-x(2x+1)+2y(1-y)]',r'2iy(-ix)=2xy')
    n('6-q2',3,'Since the denominator is positive, set the numerator to zero and multiply by minus one.',
      'பகுதி நேர்மம் என்பதால் தொகுதியைப் பூச்சியத்திற்குச் சமமாக்கி எதிர் ஒன்றால் பெருக்குக.',
      r'2y-2y^2-2x^2-x=0',at=1)
    n('6-q3-i',1,'The real part comes from the term containing two imaginary units.',
      'இரு கற்பனை அலகுகள் உள்ள உறுப்பிலிருந்து மெய்ப்பகுதி கிடைக்கிறது.',
      r'i(x+iy)=ix+i^2y=ix-y',r'ix-y=(-y)+ix',replace=1)
    n('6-q3-ii',1,'The final one is real. Combine only terms containing a single i to find the imaginary coefficient.',
      'கடைசி ஒன்று மெய்யெண். கற்பனைக் கெழு காண ஒரு i உள்ள உறுப்புகளை மட்டும் சேர்க்க.',
      r'x+iy-ix-i^2y+1',r'=(x+y+1)+i(y-x)',at=1,replace=1)
    n('6-q3-iii',1,'Adding i changes the vertical coordinate. Subtracting one changes the horizontal coordinate. Both distances are nonnegative, so squaring is reversible.',
      'i ஐக் கூட்டினால் செங்குத்து ஆயமும் ஒன்றைக் கழித்தால் கிடை ஆயமும் மாறும். தொலைவுகள் குறையற்றவை என்பதால் வர்க்கப்படுத்தும்போது தீர்வுகள் மாறா.',
      r'z+i=x+i(y+1),\quad z-1=(x-1)+iy')
    n('6-q3-iii',2,'Expand the squares and cancel the common squared coordinates.',
      'வர்க்கங்களை விரித்து இருபுறமும் உள்ள ஆயங்களின் வர்க்கங்களை நீக்குக.',
      r'x^2+y^2+2y+1=x^2-2x+1+y^2')
    n('6-q3-iv',2,'Opposite cross terms cancel. Every point on this circle is nonzero, so dividing back by z is valid.',
      'எதிரெதிரான குறுக்கு உறுப்புகள் நீங்கும். வட்டத்தின் எந்தப் புள்ளியும் ஆதியல்ல என்பதால் மீண்டும் z ஆல் வகுக்கலாம்.',
      r'(x+iy)(x-iy)=x^2-ixy+ixy-i^2y^2')
    n('6-q4-i',1,'Subtracting a sum subtracts both of its terms. Group the two terms under one minus sign to see the centre.',
      'ஒரு கூடுதலைக் கழிப்பது அதன் இரு உறுப்புகளையும் கழிப்பதற்குச் சமம். மையத்தைக் காண இரு உறுப்புகளையும் ஒரே கழித்தல் குறிக்குள் தொகுக்க.',
      r'-(2+i)=-2-i',at=1)
    for part,c,form,centre in [('ii',2,'z+1-2i','-1+2i'),('iii',3,'z-2+4i','2-4i')]:
        n('6-q4-'+part,1,'A positive factor comes out of the modulus unchanged. Divide both sides by this factor before reading the radius.',
          'நேர்மக் காரணி மட்டுக்கு வெளியே வரும்போது அதன் மதிப்பு மாறாது. ஆரத்தைக் காணும் முன் இருபுறமும் இக்காரணியால் வகுக்க.',
          rf'|{c}w|=|{c}||w|={c}|w|',at=1)
        n('6-q4-'+part,1,'The centre is the number subtracted from «z», so reverse both signs when grouping the constant terms.',
          '«z» இலிருந்து கழிக்கப்படும் எண்ணே மையம். எனவே மாறிலி உறுப்புகளைத் தொகுக்கும்போது இரு குறிகளையும் மாற்றுக.',
          form+'=z-('+centre+')',at=2)
    n('6-q5-i',1,'Subtracting four changes only the real part. The imaginary coefficient stays the same.',
      'நான்கைக் கழிப்பதால் மெய்ப்பகுதி மட்டுமே மாறும். கற்பனைப் பகுதி மாறாது.',
      r'\operatorname{Re}(z-4)=x-4',r'\operatorname{Im}(z-4)=y',at=2)
    n('6-q5-i',2,'The square of the modulus is the sum of the squares of the two components.',
      'மட்டின் வர்க்கம் என்பது மெய்ப்பகுதி, கற்பனைப் பகுதி ஆகியவற்றின் வர்க்கங்களின் கூடுதலாகும்.',
      r'|a+ib|^2=a^2+b^2',r'a=x-4,\quad b=y')
    n('6-q5-ii',2,'The vertical terms cancel. For the remaining difference of squares, compute the difference and sum of the two bases separately.',
      'செங்குத்து ஆயத்தின் வர்க்கங்கள் நீங்கும். எஞ்சிய வர்க்கங்களின் வித்தியாசத்திற்கு அடிகளின் வித்தியாசத்தையும் கூடுதலையும் தனித்தனியாகக் காண்க.',
      r'(x-4)-(x-1)=-3',r'(x-4)+(x-1)=2x-5',r'A^2-B^2=(A-B)(A+B)')


def angles(n):
    for part,x,y,r,cos,sin in [('i','2',r'2\sqrt3','4','1/2',r'\sqrt3/2'),
                               ('ii','3',r'-\sqrt3',r'2\sqrt3',r'\sqrt3/2','-1/2'),
                               ('iii','-2','-2',r'2\sqrt2',r'-1/\sqrt2',r'-1/\sqrt2')]:
        n('7-q1-'+part,2,'Divide each coordinate by the radius. The two signs determine the quadrant, which the tangent alone cannot determine.',
          'இரு ஆயங்களையும் ஆரத்தால் வகுக்க. டேன்ஜன்ட் மதிப்பை மட்டும் கொண்டு காற்பகுதியைத் தீர்மானிக்க முடியாது. இரு குறிகளையும் பார்க்க.',
          rf'\cos\theta_0=\frac{{{x}}}{{{r}}}={cos}',rf'\sin\theta_0=\frac{{{y}}}{{{r}}}={sin}')
    n('7-q1-iv',2,'Dividing by a unit complex number reverses its rotation. Its reciprocal is its conjugate, so its angle changes sign.',
      'அலகு மட்டு கொண்ட கலப்பெண்ணால் வகுத்தால் சுழற்சியின் திசை மாறும். அதன் தலைகீழி அதன் இணைக் கலப்பெண் என்பதால் வீச்சின் குறி மாறும்.',
      r'|z_2|=1\Rightarrow z_2\overline{z_2}=1',r'\frac1{z_2}=\overline{z_2}',at=2)
    n('7-q1-iv',3,'Use a common denominator of twelve to subtract the arguments.',
      'வீச்சுகளைக் கழிக்கப் பொதுப்பகுதியாகப் பன்னிரண்டை எடுத்துக்கொள்க.',
      r'\frac{3\pi}{4}-\frac{\pi}{3}=\frac{9\pi}{12}-\frac{4\pi}{12}=\frac{5\pi}{12}',at=1)
    n('7-q2-i',1,'A polar factor scales lengths by its modulus and rotates directions by its argument. Two successive rotations add.',
      'துருவ வடிவிலுள்ள ஒரு காரணியால் பெருக்கும்போது நீளம் அதன் மட்டால் பெருக்கப்படுகிறது. திசை அதன் வீச்சளவு சுழல்கிறது. அடுத்தடுத்த இரு சுழற்சிகளின் கோணங்களும் கூடும்.',
      r'|z_1z_2|=|z_1||z_2|=1\cdot 1=1',at=2)
    n('7-q2-i',2,'Write both angles in twelfths to find the direction of the product.',
      'பெருக்கற்பலனின் திசையைக் காண இரு கோணங்களையும் பன்னிரண்டு என்ற பொதுப்பகுதியில் எழுதுக.',
      r'\frac{\pi}{6}+\frac{\pi}{12}=\frac{2\pi}{12}+\frac{\pi}{12}',r'=\frac{3\pi}{12}=\frac{\pi}{4}')
    n('7-q2-ii',1,'A negative angle keeps the cosine and negates the sine. Divide the lengths and subtract the denominator angle.',
      'எதிர்மக் கோணத்தில் கொசைன் மாறாது. சைனின் குறி மாறும். நீளங்களை வகுத்துப் பகுதியின் வீச்சைக் கழிக்க.',
      r'\cos(-t)=\cos t,\quad\sin(-t)=-\sin t',r'r=1/2,\quad -\pi/6-2\pi/6=-3\pi/6',at=1)
    n('7-q3-i',1,'Conjugate a product factor by factor. Pair each number with its own conjugate. No division is needed, so a zero factor is allowed.',
      'பெருக்கற்பலனின் இணை காண ஒவ்வொரு காரணியின் இணையையும் எடுக்க. ஒவ்வோர் எண்ணையும் அதன் இணையுடன் சேர்க்க. வகுத்தல் இல்லாததால் பூச்சியக் காரணியும் அனுமதிக்கப்படும்.',
      r'|uv|^2=uv\bar u\bar v=(u\bar u)(v\bar v)',r'|uv|=|u||v|,\quad |z_r|^2=x_r^2+y_r^2',at=1)
    n('7-q4',1,'Multiply by the nonzero denominator. Add the term containing z on the right to both sides and subtract one.',
      'பூச்சியமற்ற பகுதியால் பெருக்குக. வலப்புறத்தில் உள்ள எதிர்ம உறுப்பை நீக்க இருபுறமும் zE ஐக் கூட்டி ஒன்றைக் கழிக்க.',
      r'1+z=E-zE',r'z+zE=E-1\Rightarrow z(1+E)=E-1',at=1,replace=1)
    n('7-q4',3,'Multiply both parts of the fraction by the same nonzero exponential. The sum cannot vanish because the original denominator here was nonzero.',
      'பின்னத்தின் இரு பகுதிகளையும் ஒரே பூச்சியமற்ற அடுக்குக் கோவையால் பெருக்குக. இங்குள்ள பகுதி பூச்சியமற்றதால் கிடைக்கும் கூடுதல் பூச்சியமாகாது.',
      r'e^{-i\theta}(e^{2i\theta}\pm1)=e^{i\theta}\pm e^{-i\theta}',
      r'e^{\pm i\theta}=\cos\theta\pm i\sin\theta',r'2\cos\theta=e^{-i\theta}(1+E)\ne0')
    for part,comp,fn in [('i','Re','cos'),('ii','Im','sin')]:
        key='7-q5-'+part
        n(key,1,'Euler’s formula places the given cosine sum in the real part and the sine sum in the imaginary coefficient. Both vanish.',
          'ஆய்லர் சூத்திரப்படி கொசைன் கூடுதல் மெய்ப்பகுதியாகவும் சைன் கூடுதல் கற்பனைக் கெழுவாகவும் அமையும். இரண்டும் பூச்சியம்.',
          r'e^{it}=\cos t+i\sin t',r'\operatorname{Re}(p+q+r)=\cos\alpha+\cos\beta+\cos\gamma=0',
          r'\operatorname{Im}(p+q+r)=\sin\alpha+\sin\beta+\sin\gamma=0',at=1)
        n(key,3,'Read the same component from each exponential on both sides. The factor three is real, so it stays outside.',
          'இருபுறமும் ஒவ்வோர் அடுக்குக் கோவையிலிருந்தும் ஒரே பகுதியை எடுக்க. மூன்று மெய்யெண் என்பதால் வெளியே இருக்கும்.',
          rf'\operatorname{{{comp}}}(e^{{3it}})=\{fn}(3t)',
          rf'\operatorname{{{comp}}}(3e^{{it}})=3\{fn} t',at=1)
    n('7-q6',2,'Multiply by the conjugate over itself. The product of the two imaginary terms is real. The two cross terms supply the imaginary coefficient.',
      'தொகுதியையும் பகுதியையும் இணையால் பெருக்குக. இரு கற்பனை உறுப்புகளின் பெருக்கல் மெய்யெண். குறுக்குப் பெருக்கல்களிலிருந்து கற்பனைக் கெழு கிடைக்கும்.',
      r'Dw=[x+i(y-1)][(x+2)-iy]',r'i(y-1)(-iy)=y(y-1)',
      r'-ixy+i(y-1)(x+2)=i[2y-x-2]',at=1)
    n('7-q6',3,'The direction is in the first quadrant. Equality alone would also admit the opposite ray. Collect terms on the left.',
      'திசை முதல் காற்பகுதியில் உள்ளது. சமம் என்பதை மட்டும் பயன்படுத்தினால் எதிர்த்திசைக் கதிரும் சேரும். உறுப்புகளை இடப்புறம் சேர்க்க.',
      r'\cos(\pi/4)=\sin(\pi/4)=1/\sqrt2>0',r'x^2+2x+y^2-y-2y+x+2=0',at=2)


def roots(n):
    n('8-q1',3,'Factor the difference of cubes. The first factor is nonzero, so the second must vanish. This gives the sum used after cancellation.',
      'கனங்களின் வித்தியாசத்தைக் காரணிப்படுத்துக. முதல் காரணி பூச்சியமற்றதால் இரண்டாவது பூச்சியமாகும். இதிலிருந்து சுருக்கிய பின் தேவையான கூடுதல் கிடைக்கும்.',
      r'0=\omega^3-1=(\omega-1)(\omega^2+\omega+1)',r'\omega\ne1\Rightarrow\omega+\omega^2=-1')
    n('8-q2',1,'Identify the cosine and sine separately. The imaginary coefficient changes sign under conjugation.',
      'கொசைன், சைன் மதிப்புகளைத் தனித்தனியே காண்க. இணை காணும்போது கற்பனைக் கெழுவின் குறி மாறும்.',
      r'\cos(\pi/6)=\sqrt3/2,\quad \sin(\pi/6)=1/2',r'e^{\pm it}=\cos t\pm i\sin t')
    n('8-q2',3,'The imaginary terms cancel. The remaining angle lies in quadrant II, where cosine is negative.',
      'கற்பனை உறுப்புகள் நீங்கும். எஞ்சிய கோணம் இரண்டாம் காற்பகுதியில் உள்ளதால் கொசைன் எதிர்மம்.',
      r'5\pi/6=\pi-\pi/6,\quad\cos(5\pi/6)=-\sqrt3/2')
    n('8-q3',1,'Use the complementary angle to put the cosine first. This identifies the unit number and its conjugate.',
      'கொசைனை முதலில் எழுத நிரப்புக் கோணத்தைப் பயன்படுத்துக. இதனால் அலகு மட்டு மதிப்புள்ள எண்ணும் அதன் இணையும் கிடைக்கும்.',
      r't=\pi/2-\pi/10=2\pi/5',r'\sin(\pi/10)=\cos t,\quad\cos(\pi/10)=\sin t')
    n('8-q3',2,'Unit modulus makes the conjugate the reciprocal. The angle differs from a half turn, so the shared factor is nonzero.',
      'அலகு மட்டு மதிப்பால் இணையே தலைகீழி. கோணம் அரைச் சுற்று அல்ல என்பதால் பொதுக் காரணி பூச்சியமற்றது.',
      r'u\bar u=1\Rightarrow \bar u=1/u',r'1+\bar u=1+1/u=(u+1)/u\ne0')
    for key,r,theta in [('8-q5',27,r'\pi'),('8-q6',1,'0'),('e32',1,'0'),('e33',1,'0'),('e34',8,r'-\pi/2'),('e35',2,r'\pi/6')]:
        d=4 if key=='e33' else 3
        n(key,3 if key=='8-q6' else 2 if key=='8-q5' else 1,
          'Write the unknown root with radius R and angle t. Raising to the required power multiplies its angle. Add full turns before dividing. Increasing the index by the degree repeats a direction.',
          'தேடும் மூலத்தின் ஆரம் R, வீச்சு t என்க. அடுக்கிற்கு உயர்த்தும்போது வீச்சு அந்த அடுக்கால் பெருகும். வகுக்கும் முன் முழுச் சுற்றுகளைக் கூட்டுக. சுட்டியைப் படியளவு அதிகரித்தால் அதே திசை மீண்டும் கிடைக்கும்.',
          rf'(Re^{{it}})^{d}=R^{d}e^{{{d}it}}',rf'R^{d}={r},\quad {d}t={theta}+2k\pi',
          rf't=\frac{{{theta}+2k\pi}}{{{d}}},\quad k=0,\ldots,{d-1}',at=1 if key in ('e34','e35') else 0)
    n('8-q6',2,'Divide by the cube of negative two. The two minus signs in the quotient give the stated substitution.',
      'எதிர் இரண்டின் கனத்தால் வகுக்க. ஈவின் தொகுதி, பகுதியின் குறிகளை மாற்றினால் தேவையான பிரதியீடு கிடைக்கும்.',
      r'\left(\frac{z-1}{-2}\right)^3=\frac{-8}{-8}=1',r'\frac{z-1}{-2}=\frac{1-z}{2}')
    n('8-q7',2,'Include the missing constant temporarily. Multiplying the sum by the ratio shifts every power up by one, so subtraction cancels all the middle terms.',
      'விடுபட்ட மாறிலியைத் தற்காலிகமாகச் சேர்க்க. கூடுதலைப் பொது விகிதத்தால் பெருக்கும்போது ஒவ்வோர் அடுக்கும் ஒன்று அதிகரிக்கும். கழித்தால் இடை உறுப்புகள் நீங்கும்.',
      r'S=1+u+\cdots+u^8',r'uS=u+u^2+\cdots+u^9',r'(1-u)S=1-u^9')
    n('8-q8-i',1,'Changing a plus to a minus subtracts the same term twice. Start with the zero sum in each bracket.',
      'கூட்டல் குறியைக் கழித்தல் குறியாக மாற்ற அதே உறுப்பை இருமுறை கழிக்க வேண்டும். இரு அடைப்புக்குறிகளிலும் பூச்சியக் கூடுதலிலிருந்து தொடங்குக.',
      r'(1+\omega+\omega^2)-2\omega=-2\omega',r'(1+\omega+\omega^2)-2\omega^2=-2\omega^2',at=1,replace=1)
    n('8-q8-ii',1,'Exponents of the cube root repeat modulo three. Each doubling exchanges the two remainders, so twelve factors give six pairs.',
      'முப்படி மூலத்தின் அடுக்குகளுக்கு மூன்றால் வகுத்த மீதியே தேவை. இரட்டிப்பாக்கும்போது இரு மீதிகளும் மாறிமாறி வருவதால் பன்னிரண்டு காரணிகள் ஆறு சோடிகளாகும்.',
      r'2\equiv-1\pmod3,\quad 2^k\equiv(-1)^k\pmod3',r'1,2,4,8\ \longrightarrow\ 1,2,1,2')
    for part,t,work in [('i',r'\pi/3','-3+4=1'),('ii',r'2\pi/3','-3+8=5'),('iii',r'3\pi/2','-3+18=15')]:
        n('8-q9-'+part,2,'A counterclockwise rotation multiplies by a unit complex number. The exponents add. Express both angles in multiples of «\\pi/12».',
          'கடிகார எதிர்த்திசையில் சுழற்ற அலகு மட்டு மதிப்புள்ள கலப்பெண்ணால் பெருக்குக. அடுக்குகள் கூடும். இரு கோணங்களையும் «\\pi/12» இன் மடங்குகளாக எழுதுக.',
          rf"z'=ze^{{i\theta}}=2\sqrt2e^{{i(-\pi/4+\theta)}}",
          rf'-\pi/4+{t}=({work.split("=")[0]})\pi/12',at=1)


def choices(note, out):
    def q(num, *args, **kw):
        note(f'9-q{num}', 1, *args, **kw)

    def earlier(num):
        return out[f'g12-ch2-ex2.9-q{num}'][1]

    q(1,'Write each power as the first power times the extra factors. The third and fourth terms cancel the first and second respectively.',
      'ஒவ்வோர் அடுக்கிலும் முதல் அடுக்கைப் பிரித்தெடுக்க. மூன்றாம் உறுப்பு முதலாவதையும் நான்காம் உறுப்பு இரண்டாவதையும் நீக்கும்.',
      r'i^{n+2}=i^ni^2=-i^n',r'i^{n+3}=i^{n+1}i^2=-i^{n+1}')
    q(2,'In the second sum, reduce each index by one. Each group of four consecutive powers sums to zero. The first twelve terms of each sum form three such groups.',
      'இரண்டாம் கூடுதலில் ஒவ்வொரு சுட்டியையும் ஒன்றால் குறைக்க. தொடர்ச்சியான நான்கு அடுக்குகளின் கூடுதல் பூச்சியம். ஒவ்வொரு கூடுதலிலும் முதல் பன்னிரண்டு உறுப்புகள் இப்படிப்பட்ட மூன்று தொகுதிகளாகும்.',
      r'\sum_{n=1}^{13}i^{n-1}=i^0+i^1+\cdots+i^{12}',r'i^k(1+i+i^2+i^3)=i^k(1+i-1-i)=0',
      r'13=3(4)+1')
    q(4,'Conjugate both sides. Two conjugations restore the original number. Only the imaginary term of the denominator changes sign.',
      'இருபுறமும் இணை காண்க. இருமுறை இணை கண்டால் மூல எண் கிடைக்கும். பகுதியின் கற்பனை உறுப்பின் குறி மட்டும் மாறும்.',
      r'\bar z=\frac1{-2+i},\quad |-2+i|^2=5>0',
      r'\overline{\bar z}=\frac{\bar 1}{\overline{-2+i}}',r'-2-i=-(i+2)')
    q(5,'First square the two coordinates of each factor. A positive denominator modulus allows division.',
      'ஒவ்வொரு காரணியின் இரு ஆயங்களையும் முதலில் வர்க்கப்படுத்துக. பகுதியின் மட்டு மதிப்பு நேர்மம் என்பதால் வகுக்கலாம்.',
      r'|\sqrt3+i|^2=3+1=4',r'|4+3i|^2=16+9=25',r'|8+6i|^2=64+36=100')
    q(6,'Take lengths on both sides. Conjugation preserves length and i has length one. The nonzero premise lets us cancel one factor.',
      'இருபுறமும் மட்டு மதிப்பு காண்க. இணை காணும்போது நீளம் மாறாது. i இன் நீளம் ஒன்று. பூச்சியமற்ற எண் என்பதால் ஒரு காரணியை நீக்கலாம்.',
      r'|2iz^2|=2|i||z|^2=|\bar z|=|z|',r'2|z|^2/|z|=|z|/|z|=1',replace=1)
    earlier(7)[0]['replaceCount']=2
    q(7,'The constructed point is allowed because its distance from the centre is exactly the permitted radius. The upper bound is therefore a maximum.',
      'கட்டிய புள்ளியின் மையத் தொலைவு அனுமதிக்கப்பட்ட ஆரத்திற்குச் சமம். எனவே மேல் எல்லையே மீப்பெரு மதிப்பு.',
      r'\max |z|=\sqrt5+2',at=2)
    bounds=earlier(8).pop()
    endpoints=bounds['math'].pop()
    q(8,'Let r be the positive length of z. The reverse triangle inequality bounds the difference of the lengths by the length of the difference.',
      'z இன் நேர்ம நீளம் r என்க. தலைகீழ் முக்கோணச் சமனிலியின்படி நீளங்களின் வித்தியாசத்தின் தனிமதிப்பு, வித்தியாசத்தின் நீளத்தை விட அதிகமாகாது.',
      r'z\ne0,\quad r=|z|>0,\quad\left|\frac3z\right|=\frac3r',
      r'|a|\le|a-b|+|b|,\quad |b|\le|a-b|+|a|',
      r'-|a-b|\le |a|-|b|\le |a-b|',
      r'\big||a|-|b|\big|\le|a-b|',
      r'a=z,\quad b=\frac3z',
      r'\left|r-\frac3r\right|\le\left|z-\frac3z\right|=2')
    bounds['replaceCount']=1
    earlier(8).append(bounds)
    q(8,'Both factors containing a plus sign are positive. Divide by them without reversing either inequality.',
      'கூட்டல் குறியுள்ள இரு காரணிகளும் நேர்மம். அவற்றால் வகுக்கும்போது சமனிலிக் குறிகள் மாறாது.',
      r'r-1\ge0,\qquad r-3\le0',at=3)
    q(8,'Test both endpoints in the original equation. Read the lower endpoint for the English question and the upper endpoint for the Tamil question.',
      'மூலச் சமன்பாட்டில் இரு எல்லைகளையும் சோதிக்க. ஆங்கிலக் கேள்விக்குக் கீழ் எல்லையையும் தமிழ்க் கேள்விக்கு மேல் எல்லையையும் எடுக்க.',
      endpoints,r'\min |z|=1,\quad \max |z|=3',at=4)
    q(9,'A unit number is nonzero. Express the denominator as one fraction. The common factor can be cancelled only when it is nonzero.',
      'அலகு மட்டு மதிப்புள்ள எண் பூச்சியமற்றது. பகுதியை ஒரே பின்னமாக்குக. பொதுக் காரணி பூச்சியமற்றபோது மட்டுமே நீக்கலாம்.',
      r'z\bar z=1\Rightarrow \bar z=1/z',r'1+\bar z=1+1/z=(z+1)/z',r'z=-1\Rightarrow 1+\bar z=0',replace=1)
    q(10,'Let x and y be real. The modulus is a distance, so it is real and has no imaginary part. Substitute both expressions into the given equation.',
      'x, y மெய்யெண்கள் என்க. மட்டு மதிப்பு ஒரு தொலைவு என்பதால் அது மெய்யெண். அதற்குக் கற்பனைப் பகுதி இல்லை. இரு கோவைகளையும் கொடுத்த சமன்பாட்டில் பிரதியிடுக.',
      r'z=x+iy,\quad |z|=\sqrt{x^2+y^2}',r'|z|-z=1+2i',r'\sqrt{x^2+y^2}-(x+iy)=1+2i')
    q(10,'The minus sign applies to both terms inside the brackets. Put the real terms together and write the remaining term as a coefficient times i.',
      'அடைப்புக்குறிக்கு முன் உள்ள கழித்தல் குறி உள்ளே உள்ள இரு உறுப்புகளுக்கும் பொருந்தும். மெய் உறுப்புகளைச் சேர்த்து, எஞ்சிய உறுப்பை i இன் மடங்காக எழுதுக.',
      r'\sqrt{x^2+y^2}-x-iy=1+2i',r'\big(\sqrt{x^2+y^2}-x\big)+(-y)i=1+2i')
    q(10,'Equal complex numbers have equal real parts and equal coefficients of i. On the left the coefficient of i is «-y». On the right it is «2».',
      'சமமான கலப்பெண்களின் மெய்ப்பகுதிகள் சமம். அவற்றில் i இன் கெழுக்களும் சமம். இடப்புறத்தில் i இன் கெழு «-y». வலப்புறத்தில் அது «2».',
      r'\sqrt{x^2+y^2}-x=1',r'-y=2\quad\Rightarrow\quad y=-2')
    q(10,'Substitute into the real equation and add x to both sides. A square root is nonnegative, so its right side must also be nonnegative.',
      'மெய்ப்பகுதிச் சமன்பாட்டில் பிரதியிட்டு இருபுறமும் x ஐக் கூட்டுக. வர்க்கமூலம் குறையற்றது என்பதால் வலப்பக்கமும் குறையற்றதாக வேண்டும்.',
      r'\sqrt{x^2+(-2)^2}-x=1',r'\sqrt{x^2+4}=1+x,\quad x\ge-1')
    q(10,'Square both sides, keeping the cross term. Subtract the same square from both sides, then isolate x.',
      'குறுக்கு உறுப்பையும் சேர்த்து இருபுறமும் வர்க்கப்படுத்துக. இருபுறமும் ஒரே வர்க்கத்தைக் கழித்தபின் x ஐத் தனிப்படுத்துக.',
      r'x^2+4=1+2x+x^2',r'4=1+2x\Rightarrow 2x=3\Rightarrow x=\frac32',
      r'z=\frac32+i(-2)=\frac32-2i')
    q(10,'Check in the original equation. This also rules out an extra solution introduced by squaring.',
      'மூலச் சமன்பாட்டில் சரிபார்க்க. இதன் மூலம் வர்க்கப்படுத்தியதால் கிடைக்கக்கூடிய பொருந்தாத தீர்வையும் நீக்கலாம்.',
      r'|z|=\sqrt{\frac94+4}=\sqrt{\frac{25}4}=\frac52',
      r'\frac52-\left(\frac32-2i\right)=\frac{5-3}{2}+2i=1+2i',replace=3)
    earlier(11)[0]['at']=1
    q(11,'Taking moduli turns the product into ordinary multiplication. Conjugation preserves the modulus, so divide by six.',
      'மட்டு மதிப்பு எடுக்கும்போது சாதாரணப் பெருக்கல் கிடைக்கும். இணை காணும்போது மட்டு மதிப்பு மாறாது. எனவே ஆறால் வகுக்க.',
      r'|P|=1\cdot2\cdot3=6',r'12=6|\overline{z_1+z_2+z_3}|',at=2)
    earlier(12)[0]['replaceCount']=1
    q(12,'Factor out y. It cannot be zero because the number is nonreal. After division take the positive square root.',
      'y ஐப் பொதுக் காரணியாக எடுக்க. எண் மெய்யெண் அல்ல என்பதால் y பூச்சியமில்லை. வகுத்தபின் நேர்ம வர்க்கமூலத்தை எடுக்க.',
      r'1-\frac1{|z|^2}=0\Rightarrow |z|^2=1',at=2)
    earlier(13)[0]['replaceCount']=2
    q(13,'The conjugate sum vanishes because it is the conjugate of zero. Hence the cross terms vanish too.',
      'பூச்சியத்தின் இணை பூச்சியமே என்பதால் இணைகளின் கூடுதல் பூச்சியம். எனவே குறுக்கு உறுப்புகளும் நீங்கும்.',
      r'\overline{z_1+z_2+z_3}=\bar0=0',r'2S=2P\cdot0=0',at=2)
    earlier(14)[0]['at']=1
    q(14,'A fraction with positive denominator is zero only when its numerator vanishes. Take the nonnegative square root.',
      'பகுதி நேர்மமாக உள்ள பின்னம் பூச்சியமெனில் தொகுதி பூச்சியமாக வேண்டும். குறையற்ற வர்க்கமூலத்தை எடுக்க.',
      r'|z|^2-1=0\Rightarrow |z|^2=1',at=2)
    q(15,'Both distances are nonnegative. Squaring retains equality. The opposite cross terms are the only terms that survive subtraction.',
      'இரு தொலைவுகளும் குறையற்றவை. வர்க்கப்படுத்தினாலும் சமம் மாறாது. கழிக்கும்போது எதிரெதிர்க் குறிகளுள்ள குறுக்கு உறுப்புகள் மட்டுமே எஞ்சும்.',
      r'x^2+4x+4+y^2=x^2-4x+4+y^2',r'4x=-4x\Rightarrow4x+4x=0',at=1)
    earlier(16)[0]['replaceCount']=1
    q(16,'The two negative coordinates have the same magnitude. Their ratio is positive, but the point is below the negative real axis.',
      'எதிர்மமான இரு ஆயங்களின் தனிமதிப்புகள் சமம். அவற்றின் விகிதம் நேர்மமாக இருந்தாலும் புள்ளி எதிர்ம மெய்யச்சுக்குக் கீழே உள்ளது.',
      r'\frac{-3/2}{-3/2}=1\Rightarrow\alpha=\pi/4',
      r'-\pi+\alpha=-\pi+\pi/4=-3\pi/4',at=1)
    q(17,'Swap sine and cosine using complementary angles. A fifth power multiplies the angle by five. The principal interval allows angles above negative 180 degrees through positive 180 degrees.',
      'நிரப்புக் கோணங்களால் சைன், கொசைனை இடமாற்றுக. ஐந்தாம் அடுக்கு கோணத்தை ஐந்தால் பெருக்கும். முதன்மை வீச்சு எதிர் 180 பாகையை விட அதிகமாகவும் 180 பாகைக்கு மிகாமலும் இருக்க வேண்டும்.',
      r'\sin40^\circ=\cos50^\circ,\quad\cos40^\circ=\sin50^\circ',
      r'(\cos t+i\sin t)^5=\cos5t+i\sin5t')
    q(18,'The real part is one in each factor. Square the modulus to avoid square roots and use multiplicativity for the entire product.',
      'ஒவ்வொரு காரணியிலும் மெய்ப்பகுதி ஒன்று. வர்க்கமூலங்களைத் தவிர்க்க மட்டு மதிப்பை வர்க்கப்படுத்தி, பெருக்கல் பண்பை முழுக் கோவைக்கும் பயன்படுத்துக.',
      r'|1+i|^2=1+1=2,\quad |1+2i|^2=1+4=5',r'|1+3i|^2=1+9=10',r'|uv|^2=|u|^2|v|^2')
    q(19,'A nontrivial cube root cancels the quadratic factor of the difference of cubes. The exponent fourteen contains four complete cycles and a remainder of two.',
      'ஒன்றல்லாத முப்படி மூலம் கனங்களின் வித்தியாசத்தில் இருபடிக் காரணியைப் பூச்சியமாக்கும். பதினான்கு என்ற அடுக்கில் நான்கு முழுச் சுற்றுகளும் மீதி இரண்டும் உள்ளன.',
      r'0=(\omega-1)(1+\omega+\omega^2),\quad\omega\ne1',r'\omega^{14}=(\omega^3)^4\omega^2')
    q(20,'The real coordinates are positive, so the signs of the imaginary coordinates place the two angles in the first and fourth quadrants.',
      'மெய் ஆயங்கள் நேர்மம். கற்பனை ஆயங்களின் குறிகளால் கோணங்கள் முதல் மற்றும் நான்காம் காற்பகுதிகளில் அமையும்.',
      r'\tan t=\sqrt3/1\Rightarrow t=\pi/3\quad(0<t<\pi/2)')
    earlier(20).reverse()
    q(21,'Multiply the quadratic by the factor for one. Each original root has cube one, while comparing the linear coefficient gives their sum.',
      'இருபடிக் கோவையை ஒன்றுக்குரிய காரணியால் பெருக்குக. ஒவ்வொரு மூலத்தின் கனமும் ஒன்று. நேரியல் கெழுவை ஒப்பிட்டால் மூலங்களின் கூடுதல் கிடைக்கும்.',
      r'(x-1)(x^2+x+1)=x^3-1',r'(x-\alpha)(x-\beta)=x^2-(\alpha+\beta)x+\alpha\beta',r'-(\alpha+\beta)=1')
    earlier(23)[0]['replaceCount']=2
    q(23,'Example 2.32 defines the root above the real axis. Subtract its imaginary coefficient from that of its conjugate. Choosing the other root reverses the answer.',
      'எடுத்துக்காட்டு 2.32 இல் மெய்யச்சுக்கு மேலுள்ள மூலம் வரையறுக்கப்படுகிறது. அதன் இணையின் கற்பனைக் கெழுவிலிருந்து மூலத்தின் கெழுவைக் கழிக்க. மற்ற மூலத்தை எடுத்தால் விடையின் குறி மாறும்.',
      r'\omega=-\frac12+i\frac{\sqrt3}{2}',r'\omega^2=\bar\omega=\frac{-1-i\sqrt3}{2}',r'k=\frac{-1-i\sqrt3-(-1+i\sqrt3)}{2}=-i\sqrt3',at=3,replace=1)
    q(23,'Check the other choice explicitly. The two nonreal roots exchange places. Option 3 would follow if the conjugate were called omega.',
      'மற்ற தேர்வைச் சரிபார்க்க. இரு மெய்யற்ற மூலங்களும் இடம் மாறுகின்றன. இணை மூலத்தை ஒமேகா எனக் கொண்டால் தேர்வு 3 கிடைக்கும்.',
      r'v=\bar\omega=\omega^2,\quad v^2=\omega^4=\omega',
      r'v^2-v=\omega-\omega^2=+i\sqrt3',at=4)
    q(24,'The numerator and denominator have equal length and opposite angles. Division cancels the lengths and subtracts the angles.',
      'தொகுதி, பகுதியின் நீளங்கள் சமம். கோணங்கள் எதிரெதிர்க் குறிகள் கொண்டவை. வகுக்கும்போது நீளங்கள் நீங்கி கோணங்கள் கழிக்கப்படும்.',
      r'|1\pm i\sqrt3|=\sqrt{1+3}=2',r'1\pm i\sqrt3=2e^{\pm i\pi/3}')
    earlier(25)[0]['replaceCount']=2
    q(25,'The two constant terms cancel. A repeated zero counts as just one distinct root.',
      'இரு மாறிலி உறுப்புகளும் நீங்கும். பூச்சியம் மீண்டும் மீண்டும் வந்தாலும் வெவ்வேறு மூலங்களை எண்ணும்போது அது ஒரே மூலம்.',
      r'D=z(z^2+3-3)=z^3',r'z^3=0\iff z=0',at=2,replace=1)



def examples(n):
    n('e1',1,'Compute the first complete cycle from the definition. Every additional block of four contributes a factor of one.',
      'வரையறையிலிருந்து முதல் முழுச் சுற்றைக் கணக்கிடுக. ஒவ்வொரு நான்கு அடுக்குத் தொகுதியும் ஒன்று என்ற காரணியைத் தரும்.',
      r'i^2=-1,\quad i^3=-i,\quad i^4=(-1)^2=1',r'i^{4k+r}=(i^4)^k i^r=i^r')
    n('e1',3,'A negative power gives a reciprocal. The positive power here consists entirely of full cycles.',
      'எதிர்ம அடுக்கு தலைகீழியைத் தரும். இங்குள்ள நேர்ம அடுக்கு முழுச் சுற்றுகளால் மட்டும் ஆனது.',
      r'i^{-1924}=\frac1{(i^4)^{481}}=1',r'i^{2018}=(i^4)^{504}i^2=-1',at=2)
    n('e1',5,'The product adds exponents. Pair the first and last terms of that sum to obtain twenty pairs.',
      'பெருக்கலில் அடுக்குகள் கூடும். அக்கூடுதலின் இரு முனைகளிலிருந்தும் சோடிகளாக்கினால் இருபது சோடிகள் கிடைக்கும்.',
      r'1+40=2+39=\cdots=20+21=41',r'20(41)=820=4(205)')
    n('e2',1,'Expand each bracket with its sign before collecting the terms containing i.',
      'i உள்ள உறுப்புகளைத் தொகுக்கும் முன் ஒவ்வோர் அடைப்புக்குறியையும் அதன் குறியுடன் விரிக்க.',
      r'z_1=2x+ix+y-iy+2i-3',r'z_2=x-y+2iy+1+i')
    n('e2',2,'Equal complex numbers agree in each coordinate. Equate the real parts and then the coefficients of i. Move all variables to the left.',
      'சமமான கலப்பெண்களின் ஒவ்வோர் ஆயமும் சமம். மெய்ப்பகுதிகளையும் பின் i இன் கெழுக்களையும் சமப்படுத்துக. மாறிகளை இடப்பக்கம் கொண்டுவருக.',
      r'2x+y-3=x-y+1',r'2x-x+y+y=1+3',r'x-y+2=2y+1',r'x-y-2y=1-2')
    n('e2',3,'Subtract the entire second equation. The negative coefficient of y changes sign.',
      'இரண்டாம் சமன்பாடு முழுவதையும் கழிக்க. y இன் எதிர்மக் கெழுவின் குறி மாறும்.',
      r'(x+2y)-(x-3y)=4-(-1)',r'x+2y-x+3y=4+1')
    n('e3',2,'Group the real products separately. The product of the imaginary terms subtracts forty-eight from fifteen.',
      'மெய் உறுப்புகளைத் தனியே தொகுக்க. கற்பனை உறுப்புகளின் பெருக்கலால் பதினைந்திலிருந்து நாற்பத்தெட்டு கழிகிறது.',
      r'(3+4i)(5+12i)=15+36i+20i+48i^2',r'=(15-48)+(36+20)i')
    n('e4',1,'The conjugate of the denominator is also the numerator. Expand the square, keeping the two cross terms.',
      'பகுதியின் இணையே தொகுதி. இரு குறுக்கு உறுப்புகளையும் சேர்த்து வர்க்கத்தை விரிக்க.',
      r'(1-i)(1+i)=1-i^2=2',r'(1+i)^2=1+2i+i^2=2i')
    n('e4',3,'An odd power keeps the minus sign in front of the power of i. Evaluate each cube before subtracting.',
      'ஒற்றைப்படை அடுக்கில் எதிர்மக் குறி நீங்காது. கழிக்கும் முன் இரு கனங்களையும் கணக்கிடுக.',
      r'i^3=i^2i=-i,\quad(-i)^3=-i^3=i')
    n('e5',2,'The constant term comes from distributing the entire complex multiplier over «-5i».',
      'முழுக் கலப்பெண்ணாலும் «-5i» ஐப் பெருக்குவதிலிருந்து மாறிலி உறுப்பு கிடைக்கிறது.',
      r'(1+4i)(-5i)=-5i-20i^2=20-5i')
    n('e5',3,'The conjugate gives a positive denominator. Expand the numerator and divide both components by seventeen.',
      'இணையால் பெருக்கும்போது பகுதி நேர்மமாகும். தொகுதியை விரித்து இரு கூறுகளையும் பதினேழால் வகுக்க.',
      r'(1-4i)(1+4i)=1+16=17',r'(14-5i)(1+4i)=14+56i-5i-20i^2',r'=(14+20)+(56-5)i',at=1)
    n('e6',2,'The two negative imaginary factors give a positive coefficient of the square of i. Replacing that square by negative one reduces the real part.',
      'இரு எதிர்மக் கற்பனை உறுப்புகளைப் பெருக்கும்போது i இன் வர்க்கத்தின் கெழு நேர்மம். அந்த வர்க்கத்தின் மதிப்பு எதிர் ஒன்று என்பதால் மெய்ப்பகுதி குறையும்.',
      r'(3-2i)(6-4i)=18-12i-12i+8i^2',r'=(18-8)+(-12-12)i=10-24i',replace=1)
    n('e7',1,'Distribute first. Two minus signs make the last term positive when the square of i is replaced.',
      'முதலில் விரிக்க. i இன் வர்க்கத்திற்குப் பிரதியிடும்போது இரு எதிர்மக் குறிகளால் கடைசி உறுப்பு நேர்மமாகும்.',
      r'(2+3i)(1-i)=2-2i+3i-3i^2',r'=(2+3)+(-2+3)i=5+i',replace=1)
    n('e8',2,'Multiply each numerator and denominator by the denominator’s conjugate. The cross terms reveal how the two simplified bases are related.',
      'ஒவ்வொரு பின்னத்தின் தொகுதியையும் பகுதியையும் பகுதியின் இணையால் பெருக்குக. குறுக்குப் பெருக்கல்களிலிருந்து இரு அடிகளின் தொடர்பைக் காண்க.',
      r'(19+9i)(5+3i)=95+57i+45i+27i^2',r'=68+102i,\quad 5^2+3^2=34',
      r'(8+i)(1-2i)=8-16i+i-2i^2',r'=10-15i,\quad1^2+2^2=5')
    n('e8',3,'Conjugating a power conjugates its base. Subtraction cancels the equal real parts.',
      'அடுக்கின் இணை காண அடியின் இணையை எடுக்க. கழிக்கும்போது சமமான மெய்ப்பகுதிகள் நீங்கும்.',
      r'(2+3i)^{15}=a+ib\Rightarrow(2-3i)^{15}=a-ib',r'w=(a+ib)-(a-ib)=2ib')
    n('e9',2,'Combine coordinates before taking lengths. In the difference, the minus sign acts on both coordinates of the third number.',
      'நீளங்களைக் காணும் முன் ஆயங்களைச் சேர்க்க. வித்தியாசத்தில் கழித்தல் குறி மூன்றாம் எண்ணின் இரு ஆயங்களுக்கும் பொருந்தும்.',
      r'z_1+z_2=(3+5)+i(4-12)',r'z_2-z_3=(5-6)+i(-12-8)',r'z_1+z_3=(3+6)+i(4+8)')
    n('e10',1,'Compute the squared lengths of the factors first. Conjugation changes the sign of a coordinate but its square is unchanged.',
      'முதலில் காரணிகளின் நீளங்களின் வர்க்கங்களைக் காண்க. இணை காணும்போது ஓர் ஆயத்தின் குறி மாறினாலும் அதன் வர்க்கம் மாறாது.',
      r'|2+i|^2=4+1=5,\quad|-1+2i|^2=1+4=5',r'|1-i|^2=1+1=2=|1+i|^2',
      r'|2+3i|^2=4+9=13,\quad |-3+4i|^2=9+16=25',r'|i|=1,\quad |(1+i)^2|=2')
    n('e10',1,'Check part (i) by rationalising. The imaginary terms have the same negative sign. Multiply back to check the quotient.',
      'பகுதி (i) இல் பகுதியை மெய்யெண்ணாக்கிச் சரிபார்க்க. இரு கற்பனை உறுப்புகளும் எதிர்மக் குறி கொண்டவை. மீண்டும் பெருக்கி ஈவைச் சரிபார்க்க.',
      r'\frac{2+i}{-1+2i}=\frac{(2+i)(-1-2i)}{(-1)^2+2^2}',
      r'=\frac{-2-4i-i-2i^2}{5}=\frac{-5i}{5}=-i',
      r'(-i)(-1+2i)=i+2,\qquad|-i|=\sqrt{0^2+(-1)^2}=1',at=1)
    n('e11',1,'Write a missing coordinate as zero. Distance from the origin is the hypotenuse of the coordinate triangle.',
      'இல்லாத ஆயத்தைப் பூச்சியமாக எழுதுக. ஆதியிலிருந்து தொலைவு ஆயங்களால் அமையும் செங்கோண முக்கோணத்தின் கர்ணம்.',
      r'i=0+1i,\quad3=3+0i',r'd^2=(x-0)^2+(y-0)^2',r'0^2+1^2=1<4+1<3^2+0^2')
    n('e12',1,'Add the conjugates by adding their real parts and negating the entire sum of imaginary coefficients. Squaring the sign shows why the modulus stays fixed.',
      'மெய்ப்பகுதிகளைக் கூட்டி, கற்பனைக் கெழுக்களின் முழுக் கூடுதலின் குறியை மாற்றினால் இணைகளின் கூடுதல் கிடைக்கும். வர்க்கப்படுத்தும்போது மட்டு மதிப்பு ஏன் மாறவில்லை எனத் தெரியும்.',
      r'S=z_1+z_2+z_3=a+ib',r'\bar z_1+\bar z_2+\bar z_3=a-ib=\bar S',r'|\bar S|^2=a^2+(-b)^2=|S|^2',at=1)
    n('e13',2,'Subtract z from the sum to recover the fixed vector. Applying the triangle inequality again gives the lower bound.',
      'கூடுதலிலிருந்து z ஐக் கழித்து நிலையான திசையனைப் பெறுக. மீண்டும் முக்கோணச் சமனிலியைப் பயன்படுத்திக் கீழ் எல்லை காண்க.',
      r'w=3+4i=(z+w)-z',r'5=|w|\le|z+w|+|-z|=|z+w|+2',r'5-2\le |z+w|')
    n('e14',1,'Subtract each pair of endpoints before measuring the sides. The two negative halves cancel in the vertical side.',
      'பக்க நீளங்களைக் காணும் முன் ஒவ்வொரு சோடியின் முனைப்புள்ளிகளையும் கழிக்க. செங்குத்துப் பக்கத்தில் இரு எதிர்ம அரைகளும் நீங்கும்.',
      r'z_1-z_2=1-(-1/2)-i\sqrt3/2',r'z_2-z_3=i(\sqrt3/2+\sqrt3/2)',r'z_3-z_1=-1/2-1-i\sqrt3/2',at=1)
    n('e15',1,'Use the product of the three conjugates as the common denominator. Each fraction then contributes the two missing factors.',
      'மூன்று இணைகளின் பெருக்கற்பலனைப் பொதுப்பகுதியாக எடுக்க. ஒவ்வொரு பின்னத்தின் தொகுதியிலும் விடுபட்ட இரு காரணிகள் கிடைக்கும்.',
      r'D=\bar z_1\bar z_2\bar z_3,\quad |D|=r^3>0',
      r'D/\bar z_1=\bar z_2\bar z_3,\quad D/\bar z_2=\bar z_3\bar z_1',r'D/\bar z_3=\bar z_1\bar z_2',at=1)
    n('e16',2,'For the nonzero branch, multiply by z. The quadratic factor has discriminant negative three, which gives the two nonreal roots.',
      'பூச்சியமற்ற நிலையில் z ஆல் பெருக்குக. இருபடிக் காரணியின் பண்புகாட்டி எதிர் மூன்று என்பதால் இரு மெய்யற்ற மூலங்கள் கிடைக்கும்.',
      r'(z-1)(z^2+z+1)=z^3-1',r'1^2-4(1)(1)=-3,\quad\sqrt{-3}=i\sqrt3',at=2)
    square_root(n, 'e17', 6, -8, 10)
    n('e18',1,'Multiplying by i rotates the point through a right angle. The vertical coordinate becomes the negative of the new horizontal coordinate.',
      'i ஆல் பெருக்கும்போது புள்ளி ஒரு செங்கோணம் சுழலும். பழைய செங்குத்து ஆயத்தின் எதிரெண் புதிய கிடை ஆயமாகும்.',
      r'iz=3i+2i^2=-2+3i',r'z+iz=(3-2)+i(2+3)=1+5i',replace=1)
    n('e19',1,'Factor three from every term. The sign of the imaginary coordinate reverses inside the subtracted centre.',
      'எல்லா உறுப்புகளிலிருந்தும் மூன்றைப் பொதுக் காரணியாகப் பிரிக்க. கழிக்கப்படும் மையத்தின் கற்பனை ஆயத்தின் குறி மாறும்.',
      r'3z-5+i=3(z-5/3+i/3)',r'z-5/3+i/3=z-(5/3-i/3)',r'|3u|=3|u|')
    n('e20',1,'Group the constant terms to see which fixed point is subtracted. The strict inequality keeps points closer than two units and excludes the boundary.',
      'எந்த நிலையான புள்ளி கழிக்கப்படுகிறது என்பதைக் காண மாறிலி உறுப்புகளைத் தொகுக்க. கண்டிப்பான சமனிலியால் இரண்டு அலகுகளுக்கும் குறைவான தொலைவிலுள்ள புள்ளிகள் மட்டுமே அமையும். எல்லை வட்டம் இதில் சேராது.',
      r'z+2-i=z-(-2+i)', r'|z-(-2+i)|<2')
    n('e21',1,'Subtract i from the imaginary coordinate only. In the second expression double both coordinates before subtracting the constants.',
      'i ஐக் கழிக்கும்போது கற்பனை ஆயம் மட்டும் மாறும். இரண்டாம் கோவையில் மாறிலிகளைக் கழிக்கும் முன் இரு ஆயங்களையும் இரட்டிப்பாக்குக.',
      r'z-i=x+i(y-1)',r'2z-3-i=2x+2iy-3-i',r'=(2x-3)+i(2y-1)')
    n('e22',2,'The absolute ratio gives only a reference angle. The signs of cosine and sine select the correct direction for each point.',
      'விகிதத்தின் தனிமதிப்பு சார்புக் கோணத்தை மட்டுமே தரும். கொசைன், சைன் குறிகளால் ஒவ்வொரு புள்ளியின் திசையையும் தேர்ந்தெடுக்க.',
      r'(\cos\theta,\sin\theta)=(x/2,y/2)',r'\mathrm{I}:(+,+),\quad\mathrm{II}:(-,+)',
      r'\mathrm{III}:(-,-),\quad\mathrm{IV}:(+,-)')
    n('e23',1,'A negative angle leaves the cosine unchanged and reverses the sine. Check both coordinates before adding whole turns.',
      'எதிர்மக் கோணத்தில் கொசைன் மாறாது. சைன் குறி மாறும். முழுச் சுற்றுகளைக் கூட்டும் முன் இரு ஆயங்களையும் சரிபார்க்க.',
      r'\cos(-3\pi/4)=-1/\sqrt2,\quad \sin(-3\pi/4)=-1/\sqrt2',
      r'\sqrt2(-1/\sqrt2)=-1',at=1)
    n('e23',2,'Adding a whole number of turns changes neither coordinate. The two principal angles therefore give the following complete families.',
      'முழுச் சுற்றுகளைச் சேர்க்கும்போது இரு ஆயங்களும் மாறுவதில்லை. எனவே இரு முதன்மை வீச்சுகளிலிருந்தும் அனைத்து வீச்சுகளையும் பெறலாம்.',
      r'\cos(t+2k\pi)=\cos t,\quad \sin(t+2k\pi)=\sin t',
      r'\theta_1=-3\pi/4+2k\pi,\quad k\in\mathbb Z',
      r'\theta_2=\pi/3+2j\pi,\quad j\in\mathbb Z',at=2)
    n('e33',2,'Here the generating fourth root is i. The symbol used for it here has a different meaning in the questions about cube roots. Multiply successively by i to check the cycle.',
      'இங்கு நான்காம் படி மூலங்களை உருவாக்கும் மூலம் i ஆகும். இங்கு பயன்படுத்தும் குறியீடு முப்படி மூல வினாக்களில் வேறு பொருளில் வரும். ஒவ்வொரு முறையும் i ஆல் பெருக்கிச் சுழற்சியைச் சரிபார்க்க.',
      r'\omega=i,\quad \omega^2=i^2=-1',r'\omega^3=(-1)i=-i,\quad \omega^4=(-i)i=1')
    n('e24',1,'Check the quadrant independently by multiplying the fraction above and below by the conjugate.',
      'காற்பகுதியைத் தனியே சரிபார்க்கப் பின்னத்தின் தொகுதியையும் பகுதியையும் இணையால் பெருக்குக.',
      r'\frac{-2(1-i\sqrt3)}{1+3}=\frac{-1+i\sqrt3}{2}',r'\cos\theta=-1/2,\quad \sin\theta=\sqrt3/2',at=1)
    n('e25',1,'Multiply the lengths and express the angles with a common denominator. The resulting angle is a half turn plus the reference angle.',
      'நீளங்களைப் பெருக்கிக் கோணங்களைப் பொதுப்பகுதியுடன் எழுதுக. கிடைக்கும் கோணம் அரைச் சுற்றுடன் சார்புக் கோணத்தைக் கூட்டியது.',
      r'\frac32\cdot6=9',r'\frac{\pi}3+\frac{5\pi}6=\frac{2\pi+5\pi}6=\pi+\frac\pi6')
    n('e26',1,'Subtracting a negative angle adds its magnitude. Remove two whole turns to obtain the direction below the positive real axis.',
      'எதிர்மக் கோணத்தைக் கழிக்கும்போது அதன் தனிமதிப்பு கூடும். இரு முழுச் சுற்றுகளை நீக்கினால் நேர்ம மெய்யச்சுக்குக் கீழுள்ள திசை கிடைக்கும்.',
      r'r=2/4=1/2',r'9\pi/4+6\pi/4=15\pi/4',r'15\pi/4-16\pi/4=-\pi/4')
    n('e27',1,'Expand the numerator after multiplying by the conjugate. The terms containing xy cancel, leaving twice y as the imaginary coefficient.',
      'இணையால் பெருக்கிய பின் தொகுதியை விரிக்க. xy உள்ள உறுப்புகள் நீங்கி y இன் இருமடங்கு கற்பனைக் கெழுவாக எஞ்சும்.',
      r'(x-1)(x+1)+(iy)(-iy)=x^2-1+y^2',r'iy(x+1)-iy(x-1)=i(xy+y-xy+y)=2iy',
      r'|z+1|^2=(x+1)^2+y^2>0')
    n('e28',1,'The product of the two opposite directions is one. This explains why taking the reciprocal changes the sign of the sine term.',
      'எதிரெதிர்க் குறியுள்ள கோணங்களுக்குரிய இரு அலகு எண்களின் பெருக்கற்பலன் ஒன்று. அதனால் தலைகீழி காணும்போது சைன் உறுப்பின் குறி மாறுகிறது.',
      r'(\cos t+i\sin t)(\cos t-i\sin t)',r'=\cos^2t+\sin^2t=1',r't=n\theta,\quad z^{-n}=\cos t-i\sin t')
    n('e29',1,'Multiply the proposed bracket back by i. The square of i cancels the minus sign, restoring the original sine term.',
      'அடைப்புக்குறியை மீண்டும் i ஆல் பெருக்குக. i இன் வர்க்கம் எதிர்மக் குறியை நீக்குவதால் மூல சைன் உறுப்பு கிடைக்கும்.',
      r'i(\cos t-i\sin t)=i\cos t-i^2\sin t',r'=\sin t+i\cos t,\quad t=\pi/6')
    n('e29',2,'Reduce the power of i and multiply the angle by the exponent separately.',
      'i இன் அடுக்கைச் சுருக்கி, கோணத்தைத் தனியே அடுக்கால் பெருக்குக.',
      r'i^{18}=(i^4)^4i^2=-1,\quad18(\pi/6)=3\pi',r'\cos(3\pi)=-1,\quad\sin(3\pi)=0')
    n('e30',1,'Find when the common factor is zero before cancelling. The unit point is negative one at odd multiples of π.',
      'பொதுக் காரணியை நீக்கும் முன் அது எப்போது பூச்சியமாகும் எனக் காண்க. π இன் ஒற்றைப்படை மடங்குகளில் அலகு வட்டத்தின் புள்ளி எதிர் ஒன்று.',
      r'1+\bar z=1+1/z=(z+1)/z',r'z=-1\iff 2\theta=(2k+1)\pi',r'\theta\ne\pi/2+k\pi,\quad k\in\mathbb Z')
    for step,angle in [(1,r'18\pi/4=4\pi+\pi/2'),(2,r'62\pi/3=20\pi+2\pi/3')]:
        n('e31',step,'Multiply the angle by the exponent and subtract whole turns. The radius is raised to the power separately.',
          'கோணத்தை அடுக்கால் பெருக்கி முழுச் சுற்றுகளைக் கழிக்க. ஆரத்தைத் தனியே அடுக்கிற்கு உயர்த்துக.',
          r'(re^{it})^n=r^ne^{int}',angle,at=1)
    n('e36',1,'A full turn divides into three equal central angles. Expand the first rotation. Its imaginary terms cancel and the real terms add to negative two.',
      'முழுச் சுற்று மூன்று சம மையக் கோணங்களாகப் பிரியும். முதல் சுழற்சியை விரிக்க. கற்பனை உறுப்புகள் நீங்கி மெய் உறுப்புகளின் கூடுதல் எதிர் இரண்டு ஆகும்.',
      r'2\pi/3=\pi-\pi/3',r'e^{2\pi i/3}=-1/2+i\sqrt3/2',
      r'(1+i\sqrt3)(-1/2+i\sqrt3/2)',r'=-1/2+i\sqrt3/2-i\sqrt3/2-3/2=-2')


def individual_roots(n):
    n('8-q5', 2, 'Substitute the three consecutive indices. Cubing triples each angle to an odd multiple of pi and gives radius twenty-seven.',
      'தொடர்ச்சியான மூன்று சுட்டிகளைப் பிரதியிடுக. கனப்படுத்தும்போது ஒவ்வொரு கோணமும் மும்மடங்காகி பையின் ஒற்றைப்படை மடங்காகும். ஆரம் இருபத்தேழாகும்.',
      r'k=0:\quad 3e^{i\pi/3}=\frac32+i\frac{3\sqrt3}2',
      r'k=1:\quad 3e^{3i\pi/3}=3(-1)=-3',
      r'k=2:\quad 3e^{5i\pi/3}=\frac32-i\frac{3\sqrt3}2',
      r'3^3 e^{(2k+1)i\pi}=27(-1)=-27',at=1)
    n('8-q6', 4, 'For each unit root undo the substitution. Check by subtracting one and cubing. The three resulting cubes are equal.',
      'ஒன்றின் ஒவ்வொரு மூலத்திற்கும் பிரதியீட்டிலிருந்து மூல மாறியைக் காண்க. ஒன்றைக் கழித்துக் கனப்படுத்திச் சரிபார்க்க. மூன்று கனங்களும் சமம்.',
      r'u=1:\quad 1-2(1)=-1,\quad(-1-1)^3=-8',
      r'u=\omega:\quad z=1-2\omega,\quad(-2\omega)^3=-8\omega^3=-8',
      r'u=\omega^2:\quad z=1-2\omega^2,\quad(-2\omega^2)^3=-8(\omega^3)^2=-8',at=1)
    n('9-q19',1,'The choices give real coefficients. Compare imaginary parts first. The imaginary part of a nonreal cube root is nonzero, so division is valid. Arbitrary complex coefficients would not be unique.',
      'தேர்வுகளில் கெழுக்கள் மெய்யெண்கள். முதலில் கற்பனைப் பகுதிகளை ஒப்பிடுக. மெய்யற்ற கனமூலத்தின் கற்பனைப் பகுதி பூச்சியமல்ல என்பதால் வகுக்கலாம். கெழுக்கள் கலப்பெண்களாக இருக்க அனுமதித்தால் ஒரே ஒரு விடை கிடைக்காது.',
      r'A+B\omega=1+\omega,\quad A,B\in\mathbb R',
      r'B\operatorname{Im}\omega=\operatorname{Im}\omega\Rightarrow B=1',
      r'A=1+\omega-\omega=1',at=3)
    n('9-q22',1,'For all four values take the fourth roots of the cube. Each has unit modulus. Divide the angle, including its full turns, by four.',
      'நான்கு மதிப்புகளுக்கும் கனத்தின் நான்காம் படிமூலங்களைக் காண்க. ஒவ்வொன்றின் மட்டு ஒன்றாகும். முழுச் சுற்றுகளையும் சேர்த்துக் கோணத்தை நான்கால் வகுக்க.',
      r'\left(e^{i\pi/3}\right)^3=e^{i\pi}=-1',
      r'4t=\pi+2k\pi,\quad t=\frac{(2k+1)\pi}{4}',
      r'k=0:\quad w_1=e^{i\pi/4}=\frac{1+i}{\sqrt2}',
      r'k=1:\quad w_2=e^{3i\pi/4}=\frac{-1+i}{\sqrt2}',
      r'k=2:\quad w_3=e^{5i\pi/4}=\frac{-1-i}{\sqrt2}',
      r'k=3:\quad w_4=e^{7i\pi/4}=\frac{1-i}{\sqrt2}')
    n('9-q22',1,'Compare the constant terms of the factored and expanded quartic. Four negative signs multiply to a positive sign.',
      'காரணிப்படுத்திய வடிவிலும் விரித்த வடிவிலும் மாறிலி உறுப்புகளை ஒப்பிடுக. நான்கு எதிர்மக் குறிகளின் பெருக்கல் நேர்மம்.',
      r'w^4+1=\prod_{j=1}^4(w-w_j)',r'w=0\Rightarrow1=(-w_1)(-w_2)(-w_3)(-w_4)',at=2)
    n('9-q22',1,'Check by pairing conjugates. Each pair contributes its squared modulus.',
      'இணைக் கலப்பெண்களைச் சோடியாக்கிச் சரிபார்க்க. ஒவ்வொரு சோடியின் பெருக்கற்பலனும் மட்டு மதிப்பின் வர்க்கம்.',
      r'w_1w_4=\frac{1+1}2=1,\qquad w_2w_3=\frac{1+1}2=1',
      r'w_1w_2w_3w_4=1\cdot1=1',at=3)
    n('e16',2,'Substitute both signs of the quadratic formula. Each nonreal root squares to its conjugate. Check the real solutions separately.',
      'இருபடிச் சூத்திரத்தில் இரு குறிகளையும் பிரதியிடுக. மெய்யற்ற ஒவ்வொரு மூலத்தின் வர்க்கமும் அதன் இணையாகும். மெய்யெண் தீர்வுகளைத் தனித்தனியே சோதிக்க.',
      r'z_+=\frac{-1+i\sqrt3}2,\quad z_-=\frac{-1-i\sqrt3}2',
      r'z_+^2=\frac{1-2i\sqrt3-3}4=z_-=\overline{z_+}',
      r'z_-^2=\frac{1+2i\sqrt3-3}4=z_+=\overline{z_-}',
      r'0^2=0=\bar0,\qquad 1^2=1=\bar1',at=3)
    n('e36',1,'Rotate once more in the same direction. Both new vertices lie on the given circle. Reversing the order simply interchanges their labels.',
      'அதே திசையில் மீண்டும் சுழற்றுக. புதிய இரு முனைகளும் கொடுத்த வட்டத்தில் உள்ளன. வரிசையை மாற்றினால் முனைகளின் பெயர்கள் மட்டும் இடம் மாறும்.',
      r'-2\left(-\frac12+i\frac{\sqrt3}2\right)=1-i\sqrt3',
      r'|-2|=2,\quad |1-i\sqrt3|=\sqrt{1+3}=2',at=1)
