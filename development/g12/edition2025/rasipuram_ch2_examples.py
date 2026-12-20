"""RASIPURAM: the 19 owner-authorized Chapter 2 worked-example refinements.

Only Detailed Mode additions/overrides and rationale are changed. The original
question, answer, quick/exam working, source figures and access registry remain
unchanged. Teacher re-review of changed content is a separate release gate.
"""
from copy import deepcopy
from content import block

PREFIX = 'g12-ch2-example-2.'
PRIORITY = frozenset({3, 4, 14, 16, 18, 32, 33, 34, 35})
MINOR = frozenset({1, 5, 7, 9, 13, 23, 24, 25, 26, 36})
TARGET = PRIORITY | MINOR
RETAIN = frozenset({2, 6, 10, 11, 12, 15, 21, 22, 27, 28, 29, 30, 31})
EXCLUDED = frozenset({8, 17, 19, 20})
assert TARGET | RETAIN | EXCLUDED == frozenset(range(1, 37))
assert len(TARGET) == 19 and len(RETAIN) == 13


def refine_rows(rows):
    """The source record changes are restricted to Detailed Mode fields."""
    by = {int(q['key'].split('.')[1]): q for q in rows}
    # Some source records reference module-level dictionaries. Never mutate
    # those dictionaries: a second build must see the same original baseline.
    for n in (9, 23, 24, 32, 33, 34, 35):
        if 'detailedSteps' in by[n]:
            by[n]['detailedSteps'] = deepcopy(by[n]['detailedSteps'])
    by[4]['deep'] = [block(
        "The second fraction is the reciprocal of the first because both factors are nonzero. An odd power of a negative number keeps its leading minus sign, so the cubes have opposite signs.",
        "இரு காரணிகளும் பூச்சியமற்றவை என்பதால் இரண்டாம் பின்னம் முதல் பின்னத்தின் தலைகீழி. ஒற்றைப்படை அடுக்கில் முன்னுள்ள எதிர்மக் குறி நீங்காது; எனவே இரு கனங்களும் எதிரெதிர் குறி பெறுகின்றன.",
        r'\frac{1-i}{1+i}=\left(\frac{1+i}{1-i}\right)^{-1}',
        r'\frac1i=\frac{i}{i^2}=-i',
        r'i^3=-i,\quad(-i)^3=i')]
    by[7]['deep'] = [block(
        "Alternative: for nonzero complex numbers a and b, multiplication is commutative. The product of the two reciprocals multiplied by ab is one; hence it is the reciprocal of ab. Apply the conjugate formula to each factor.",
        "மாறுபாட்டுப் பண்பு கொண்ட கலப்பெண் பெருக்கலில், பூச்சியமற்ற a, b ஆகியவற்றின் தலைகீழிகளின் பெருக்கலை ab-ஆல் பெருக்கினால் ஒன்று கிடைக்கும். எனவே அதுவே ab-இன் தலைகீழி. ஒவ்வொரு காரணிக்கும் இணைக் கலப்பெண் சூத்திரத்தைப் பயன்படுத்துக.",
        r'(ab)(a^{-1}b^{-1})=(aa^{-1})(bb^{-1})=1',
        r'(ab)^{-1}=a^{-1}b^{-1}',
        r'|2+3i|^2=13>0,\quad |1-i|^2=2>0',
        r'z^{-1}=\frac{2-3i}{13}\cdot\frac{1+i}{2}',
        r'(2-3i)(1+i)=2+2i-3i-3i^2',
        r'=5-i',
        r'z^{-1}=\frac{5-i}{26}')]
    by[9].setdefault('detailedSteps', {}).update({
        1: {'math': [
            r'|z_1|=\sqrt{3^2+4^2}=5',
            r'|z_2|=\sqrt{5^2+(-12)^2}=13',
            r'|z_3|=\sqrt{6^2+8^2}=10']},
        2: {'math': [
            r'|z_1+z_2|=|8-8i|=\sqrt{128}',
            r'=\sqrt{64\cdot2}=8\sqrt2',
            r'|z_2-z_3|=|-1-20i|=\sqrt{401}',
            r'|z_1+z_3|=|9+12i|=\sqrt{225}=15']}
    })
    by[14]['deep'] = [block(
        "All three distances between the given vertices are equal and positive. This is exactly the condition for an equilateral triangle; no new root-of-unity notation is needed.",
        "கொடுக்கப்பட்ட மூன்று முனைப்புள்ளிகளுக்கு இடையிலான மூன்று தொலைவுகளும் சமமானவை; மேலும் நேர்மமானவை. இதுவே சமபக்க முக்கோணத்திற்குரிய நிபந்தனை. புதிய ஒன்றின் மூலக் குறியீடு தேவையில்லை.",
        r'|z_1-z_2|=|z_2-z_3|=|z_3-z_1|=\sqrt3>0')]
    by[23]['detailedSteps'][1]['math'][1] = (
        r'\begin{aligned}-1-i&=\sqrt2\big(\cos\theta+i\sin\theta\big)\\'
        r'\theta&=-3\pi/4+2k\pi,\quad k\in\mathbb Z\end{aligned}')
    by[24]['detailedSteps'][1]['math'][1:] = [
        r'\operatorname{Arg}z\equiv\pi-\frac{\pi}{3}\pmod{2\pi}',
        r'\pi-\frac{\pi}{3}=\frac{2\pi}{3}']
    # These headings introduce the task without asserting the indexed roots
    # before the detailed derivation below. Shared exam headings stay intact.
    for n in (32, 33, 34, 35):
        q = by[n]
        stage = q.setdefault('detailedSteps', {}).setdefault(1, {})
        stage.update(en="Derive the radius and angle of every root.",
                     ta="ஒவ்வொரு மூலத்தின் ஆரத்தையும் கோணத்தையும் பெறுக.")


def refine_work(out):
    """Reuse good steps; replace only the specified logical transitions."""
    def note(en, ta, *math, at=0, replace=0):
        return dict(block(en, ta, *math), at=at, replaceCount=replace)

    def group(n, step):
        assert n in TARGET
        return out.setdefault(PREFIX+str(n), {}).setdefault(step, [])

    def insert(n, step, en, ta, *math, at=0, replace=0, before=False):
        g = group(n, step)
        item = note(en, ta, *math, at=at, replace=replace)
        for i, old in enumerate(g):
            offset = old.get('at', 0)
            if offset > at or (before and offset == at):
                g.insert(i, item)
                return
        g.append(item)

    def replace_group(n, step, *notes):
        assert n in TARGET
        out.setdefault(PREFIX+str(n), {})[step] = list(notes)

    # 2.1: define the division-algorithm variables and the general four-term sum.
    first = next(b for b in group(1, 1) if 'first complete cycle' in b['en'])
    first['math'][-1] = r'i^{4k+r}=(i^4)^k i^r=i^r,\quad k\in\mathbb Z'
    first['math'].append(r'r\in\{0,1,2,3\}')
    insert(1, 4,
        "For any integer starting exponent j, factor out its power. The four coefficients inside the bracket cancel. Thus every block of four in the first hundred terms contributes zero.",
        "எந்த முழு எண் தொடக்க அடுக்கு j-க்கும் அதன் அடுக்கைப் பொதுக் காரணியாக எடுக்க. அடைப்புக்குறியில் உள்ள நான்கு உறுப்புகளும் நீங்கும். எனவே முதல் நூறு உறுப்புகளின் ஒவ்வொரு நான்கு உறுப்புத் தொகுதியும் பூச்சியத்தைத் தரும்.",
        r'i^j+i^{j+1}+i^{j+2}+i^{j+3}',
        r'=i^j(1+i+i^2+i^3)=0',
        r'100=4\cdot25', before=True)

    # 2.3 and 2.4: prerequisites before the fraction transformation.
    insert(3, 1,
        "For real a and b, multiplying a complex number by its conjugate gives its squared modulus. The given denominator and its conjugate are nonzero; multiplying numerator and denominator by the same conjugate therefore preserves the quotient.",
        "மெய்யெண்கள் a, b-க்கு ஒரு கலப்பெண்ணை அதன் இணைக் கலப்பெண்ணால் பெருக்கினால் அதன் மட்டு வர்க்கம் கிடைக்கும். கொடுக்கப்பட்ட பகுதியும் அதன் இணையுமே பூச்சியமற்றவை. எனவே தொகுதியையும் பகுதியையும் ஒரே இணையால் பெருக்கினால் ஈவு மாறாது.",
        r'(a+ib)(a-ib)=a^2+b^2',
        r'|5-12i|^2=25+144=169>0',
        r'\frac{5+12i}{5+12i}=1', before=True)
    insert(4, 1,
        "Both denominators and their conjugates must be nonzero before rationalising either fraction.",
        "இரு பின்னங்களின் பகுதிகளும் அவற்றின் இணைகளும் பூச்சியமற்றவை என்பதை முதலில் உறுதி செய்க.",
        r'|1+i|^2=|1-i|^2=1+1=2>0', before=True)

    # 2.5: isolate z with signs visible, then check its coefficient.
    insert(5, 2,
        "Subtract the entire product in z from both sides and subtract six. Factor z only after distributing the minus sign.",
        "இருபுறத்திலும் z உள்ள முழுப் பெருக்கற்பலனையும் கழித்து, ஆறையும் கழிக்க. எதிர்மக் குறியைப் பகிர்ந்த பின் z-ஐப் பொதுக் காரணியாக எடுக்க.",
        r'2z-(1+4i)z=20-5i-6',
        r'(2-1-4i)z=14-5i', at=1)
    insert(5, 3,
        "The coefficient has positive squared modulus, so division by it is valid.",
        "z இன் கெழுவின் மட்டு வர்க்கம் நேர்மம்; எனவே அதனால் வகுக்கலாம்.",
        r'|1-4i|^2=1+16=17>0', before=True)

    # 2.7 and 2.9 are refined in the Detailed Mode source fields above.
    # 2.13: demonstrate that both endpoints are actually attained.
    insert(13, 2,
        "Set w to the fixed number and choose the two points in its direction and the opposite direction. Both have the required modulus. The two resulting lengths reach the upper and lower bounds respectively.",
        "நிலையான எண்ணை w என்க. அதன் திசையிலும் எதிர்த்திசையிலும் உள்ள இரு புள்ளிகளைத் தேர்ந்தெடுக்க. இரண்டுக்கும் கொடுத்த மட்டு மதிப்பு உள்ளது. அவற்றின் நீளங்கள் முறையே மேல், கீழ் எல்லைகளை அடைகின்றன.",
        r'w=3+4i,\quad |w|=5',
        r'z_\pm=\pm\frac{2}{5}w',
        r'|z_\pm|=\frac{2}{5}\cdot5=2',
        r'|z_++w|=\frac75\cdot5=7',
        r'|z_-+w|=\frac35\cdot5=3', at=1)

    # 2.14 is refined in its rationale, without introducing omega.
    last = next(b for b in group(16, 2) if 'both signs of the quadratic' in b['en'])
    last['en'] += " Name the positive imaginary root omega and the negative imaginary root its square. Together with zero and one, they give exactly four distinct solutions."
    last['ta'] += " நேர்ம கற்பனைப் பகுதியுள்ள மூலத்தை ஒமேகா என்க; எதிர்ம கற்பனைப் பகுதியுள்ள மூலம் அதன் வர்க்கம். பூச்சியம், ஒன்று ஆகியவற்றுடன் மொத்தம் நான்கு வெவ்வேறு தீர்வுகள் கிடைக்கின்றன."
    last['math'].extend([
        r'\omega=z_+=\frac{-1+i\sqrt3}{2}',
        r'\omega^2=z_-=\frac{-1-i\sqrt3}{2}',
        r'z\in\{0,1,\omega,\omega^2\}'])

    # 2.18: clarify vertices without silently changing either printed stem.
    replace_group(18, 1, note(
        "The three complex numbers are points representing the vertices A, B and C. For real x and y, multiplication by i maps the old coordinates to the negative vertical coordinate and the old horizontal coordinate; this is an anticlockwise right-angle rotation.",
        "மூன்று கலப்பெண்களும் A, B, C என்ற முனைப்புள்ளிகளைக் குறிக்கின்றன. மெய்யெண்கள் x, y-க்கு i-ஆல் பெருக்கும்போது பழைய செங்குத்து ஆயத்தின் எதிரெண் புதிய கிடை ஆயமாகவும் பழைய கிடை ஆயம் புதிய செங்குத்து ஆயமாகவும் மாறும். இது கடிகார எதிர்த்திசையில் ஒரு செங்கோணச் சுழற்சி.",
        r'i(x+iy)=ix+i^2y=-y+ix',
        r'(x,y)\mapsto(-y,x)',
        r'z=3+2i,\quad iz=3i+2i^2=-2+3i',
        r'z+iz=(3-2)+i(2+3)=1+5i',
        r'A=(3,2),\ B=(1,5),\ C=(-2,3)', replace=1))

    # 2.23: use the direct principal-angle families and reconstruct both points.
    g = group(23, 1)
    old = next(b for b in g if 'negative angle leaves' in b['en'])
    old['math'] = [
        r'\cos(-3\pi/4)=\sin(-3\pi/4)=-1/\sqrt2',
        r'\sqrt2\cos(-3\pi/4)=-1',
        r'\sqrt2\sin(-3\pi/4)=-1']
    insert(23, 2,
        "Reconstruct the two coordinates from the radius and the principal angle. Adding any whole turn preserves these coordinates.",
        "ஆரத்தையும் முதன்மை வீச்சையும் கொண்டு இரு ஆயங்களையும் மீண்டும் காண்க. எந்த முழுச் சுற்றைக் கூட்டினாலும் இவ்வாயங்கள் மாறாது.",
        r'2\cos(\pi/3)=1',
        r'2\sin(\pi/3)=\sqrt3', at=2)

    # 2.24: use a congruence of chosen representatives, not equality of
    # general-argument sets.
    insert(24, 1,
        "Both factors are nonzero. For a quotient, subtract the principal arguments and reduce the result modulo a full turn to obtain the unique principal representative.",
        "இரு காரணிகளும் பூச்சியமற்றவை. ஈவின் முதன்மை வீச்சைக் காண முதன்மை வீச்சுகளைக் கழித்து, முழுச் சுற்றின் மடங்கினை நீக்கி உரிய இடைவெளியில் உள்ள ஒரே மதிப்பைத் தேர்ந்தெடுக்க.",
        r'|-2|=2,\quad |1+i\sqrt3|=2',
        r'\begin{aligned}\operatorname{Arg}(a/b)&\equiv\operatorname{Arg}a-\operatorname{Arg}b\\&\pmod{2\pi}\end{aligned}',
        r'a,b\ne0,\quad-\pi<\operatorname{Arg}(a/b)\le\pi', before=True)

    insert(25, 1,
        "Use the polar multiplication identity: cis denotes cosine plus i times sine. The trigonometric addition identities give the combined angle; the radii multiply.",
        "துருவப் பெருக்கல் முற்றொருமையைப் பயன்படுத்துக: cis என்பது கோசைனுடன் i மடங்கு சைன் சேர்ந்த வடிவம். முக்கோணவியல் கூட்டல் முற்றொருமைகளால் கோணங்கள் கூடும்; ஆரங்கள் பெருகும்.",
        r'\operatorname{cis}t=\cos t+i\sin t',
        r'(r_1\operatorname{cis}\alpha)(r_2\operatorname{cis}\beta)',
        r'=r_1r_2\operatorname{cis}(\alpha+\beta)', before=True)
    insert(26, 1,
        "Use the polar quotient identity, where cis means cosine plus i times sine. Its divisor must have positive radius. Here that radius is four, so the division exists.",
        "cis என்பது கோசைனுடன் i மடங்கு சைன் சேர்ந்த வடிவம். துருவ ஈவு முற்றொருமையைப் பயன்படுத்துக. வகுக்கும் எண்ணின் ஆரம் நேர்மமாக வேண்டும். இங்கு அதன் ஆரம் நான்கு; எனவே வகுத்தல் உண்டு.",
        r'\operatorname{cis}t=\cos t+i\sin t',
        r'\frac{r_1\operatorname{cis}\alpha}{r_2\operatorname{cis}\beta}',
        r'=\frac{r_1}{r_2}\operatorname{cis}(\alpha-\beta)',
        r'r_2=4>0', before=True)
    insert(26, 2,
        "Verify the entire quotient by multiplying it by the original divisor. The divisor has angle negative three pi over two, so it is four i.",
        "கிடைத்த ஈவை மூல வகுக்கும் எண்ணால் பெருக்கி முழுமையாகச் சரிபார்க்க. வகுக்கும் எண்ணின் கோணம் எதிர்ம மூன்று பை வகு இரண்டு என்பதால் அதன் மதிப்பு நான்கு i.",
        r'4(\cos(-3\pi/2)+i\sin(-3\pi/2))=4i',
        r'\left(\frac{\sqrt2}{4}-i\frac{\sqrt2}{4}\right)4i',
        r'=\sqrt2(1+i)=2\operatorname{cis}(9\pi/4)', at=1)

    # 2.32–2.35: derive radius and angle before enumerating distinct roots.
    # The mathematical proof is shared between English and Tamil.
    def root_intro(n, power, radius, angle, target, replace):
        en = ("The target is nonzero, so the unknown root is nonzero. Write it in polar form with positive radius. "
              "By De Moivre's theorem, taking moduli and comparing arguments gives the two equations below. "
              "An arbitrary integer k differs from exactly one of the listed indices by a multiple of the root order. "
              "Increasing k by that order adds a full turn to the angle. Two different listed indices differ by less than the order, so their angles cannot differ by a nonzero whole turn. These are exactly all distinct roots.")
        ta = ("இலக்கு பூச்சியமற்றது; எனவே காண வேண்டிய மூலமும் பூச்சியமற்றது. நேர்ம ஆரம் கொண்ட துருவ வடிவில் எழுதுக. "
              "டி மாய்வரின் தேற்றப்படி மட்டு மதிப்புகளையும் வீச்சுகளையும் ஒப்பிட்டால் கீழுள்ள இரு சமன்பாடுகள் கிடைக்கும். "
              "எந்த முழு எண் k-க்கும் கொடுக்கப்பட்ட சுட்டிகளில் ஒன்றிலிருந்து மூலத்தின் படியின் முழு மடங்கு வேறுபாடு இருக்கும். "
              "அந்தப் படியை k-க்கு கூட்டினால் கோணத்தில் ஒரு முழுச் சுற்று கூடும். பட்டியலில் வெவ்வேறான இரு சுட்டிகளின் வேறுபாடு அந்தப் படியைவிடக் குறைவு என்பதால் அவற்றின் கோணங்கள் ஒரு முழுச் சுற்றால் வேறுபட முடியாது. எனவே இவையே எல்லா வெவ்வேறு மூலங்கள்.")
        indices = '0,1,2' if power == 3 else '0,1,2,3'
        replace_group(n, 1, note(en, ta,
            r'z=r(\cos\theta+i\sin\theta),\quad r>0',
            rf'z^{power}={target}',
            rf'z^{power}=r^{power}(\cos {power}\theta+i\sin {power}\theta)',
            (rf'r^{power}={radius}\Rightarrow r={1 if radius == "1" else 2}' if radius in ('1','8') else rf'r^{power}={radius}\Rightarrow r=\sqrt[{power}]{{{radius}}}'),
            (rf'{power}\theta=2k\pi,\quad k\in\mathbb Z' if angle == '0' else rf'{power}\theta={angle}+2k\pi,\quad k\in\mathbb Z'),
            (rf'\theta=\frac{{2k\pi}}{{{power}}}' if angle == '0' else rf'\theta=\frac{{{angle}+2k\pi}}{{{power}}}'),
            rf'\theta_{{k+{power}}}=\theta_k+2\pi',
            rf'k\in\{{{indices}\}}', replace=replace))

    root_intro(32, 3, '1', '0', '1', 1)
    replace_group(32, 2, note(
        "Evaluate the three angles. Define omega to be the root with positive imaginary part. Squaring it gives the third root, and all three cubes equal one. Adding the three rectangular values gives zero.",
        "மூன்று கோணங்களின் மதிப்புகளைக் காண்க. நேர்ம கற்பனைப் பகுதியுள்ள மூலத்தை ஒமேகா என்க. அதன் வர்க்கம் மூன்றாம் மூலத்தைத் தரும்; மூன்று எண்களின் கனங்களும் ஒன்று. மூன்று செவ்வக வடிவங்களைக் கூட்டினால் பூச்சியம் கிடைக்கும்.",
        r'k=0:\quad\theta_0=0,\ z_0=1',
        r'k=1:\quad\theta_1=2\pi/3',
        r'z_1=\cos(2\pi/3)+i\sin(2\pi/3)',
        r'z_1=\omega=\frac{-1+i\sqrt3}{2}',
        r'k=2:\quad\theta_2=4\pi/3',
        r'z_2=\cos(4\pi/3)+i\sin(4\pi/3)',
        r'z_2=\frac{-1-i\sqrt3}{2}',
        r'\omega^2=\frac{1-2i\sqrt3-3}{4}=z_2',
        r'1^3=1',
        r'\omega^3=\cos(2\pi)+i\sin(2\pi)=1',
        r'(\omega^2)^3=(\omega^3)^2=1',
        r'1+\omega+\omega^2',
        r'=1-\frac12-\frac12+i\frac{\sqrt3-\sqrt3}{2}=0',
        replace=1))

    root_intro(33, 4, '1', '0', '1', 1)
    replace_group(33, 2, note(
        "The four angles are separated by a right angle. For this example only, the generating fourth root omega is i. Squaring twice verifies all four roots; they are distinct.",
        "நான்கு கோணங்களுக்கும் இடையே ஒரு செங்கோண இடைவெளி உள்ளது. இந்த எடுத்துக்காட்டில் மட்டும் நான்காம் படி மூலங்களை உருவாக்கும் ஒமேகா என்பது i ஆகும். இருமுறை வர்க்கப்படுத்தி நான்கு வெவ்வேறு மூலங்களையும் சரிபார்க்க.",
        r'k=0:\ \theta_0=0,\quad z_0=1',
        r'k=1:\ \theta_1=\pi/2,\quad z_1=i',
        r'k=2:\ \theta_2=\pi,\quad z_2=-1',
        r'k=3:\ \theta_3=3\pi/2,\quad z_3=-i',
        r'\omega=i,\quad\omega^2=-1,\quad\omega^3=-i',
        r'1^4=(-1)^4=1',
        r'i^4=(-i)^4=(-1)^2=1'))

    root_intro(34, 3, '8', r'-\pi/2', '-8i', 2)
    replace_group(34, 2, note(
        "The radius is two. Substitute the three indices and evaluate the trigonometric values. For each candidate, cubing restores radius eight and the direction of negative i.",
        "ஆரம் இரண்டு. மூன்று சுட்டிகளையும் பிரதியிட்டு முக்கோணவியல் மதிப்புகளைக் காண்க. ஒவ்வொரு மூலத்தையும் கனப்படுத்தினால் ஆரம் எட்டும் எதிர்ம i இன் திசையும் மீண்டும் கிடைக்கும்.",
        r'k=0:\ \theta_0=-\pi/6,\quad z_0=\sqrt3-i',
        r'k=1:\ \theta_1=\pi/2,\quad z_1=2i',
        r'k=2:\ \theta_2=7\pi/6',
        r'z_2=-\sqrt3-i',
        r'(\sqrt3-i)^2=2-2i\sqrt3',
        r'(\sqrt3-i)^3=-8i',
        r'(2i)^3=8i^3=-8i',
        r'(-\sqrt3-i)^2=2+2i\sqrt3',
        r'(-\sqrt3-i)^3=-8i',
        r'z_j^3+8i=0\quad(j=0,1,2)', replace=1))

    root_intro(35, 3, '2', r'\pi/6', r'\sqrt3+i', 2)
    replace_group(35, 2, note(
        "Define cis as cosine plus i times sine. Substitute the three indices. Cubing each expression multiplies its angle by three and gives radius two. The angles then differ from pi over six by whole turns, so each cube equals the original complex number.",
        "cis என்பது கோசைனுடன் i மடங்கு சைன் சேர்ந்த வடிவம் என வரையறுக்க. மூன்று சுட்டிகளையும் பிரதியிடுக. ஒவ்வொரு கோவையையும் கனப்படுத்தும்போது கோணம் மும்மடங்காகி ஆரம் இரண்டு ஆகும். கோணங்கள் பை வகு ஆறிலிருந்து முழுச் சுற்றுகளால் வேறுபடுவதால் ஒவ்வொரு கனமும் மூலக் கலப்பெண்ணுக்குச் சமம்.",
        r'\operatorname{cis}t=\cos t+i\sin t',
        r'z_k=\sqrt[3]{2}\operatorname{cis}\frac{\pi+12k\pi}{18}',
        r'k=0:\ z_0=\sqrt[3]{2}\operatorname{cis}(\pi/18)',
        r'k=1:\ z_1=\sqrt[3]{2}\operatorname{cis}(13\pi/18)',
        r'k=2:\ z_2=\sqrt[3]{2}\operatorname{cis}(25\pi/18)',
        r'z_0^3=2\operatorname{cis}(\pi/6)',
        r'z_1^3=2\operatorname{cis}(\pi/6+2\pi)',
        r'z_2^3=2\operatorname{cis}(\pi/6+4\pi)',
        r'z_k^3=2(\sqrt3/2+i/2)=\sqrt3+i', replace=1))

    # 2.36: replace duplicate rotation working with one continuous proof.
    replace_group(36, 1, note(
        "Equal chords subtend equal central angles. Rotate twice by one third of a full turn. Reversing the rotation order only exchanges the names of the two unknown vertices.",
        "சம நாண்கள் மையத்தில் சம கோணங்களைத் தாங்கும். ஒரு முழுச் சுற்றின் மூன்றில் ஒரு பங்கு அளவுக்கு இருமுறை சுழற்றுக. சுழற்சி வரிசையை மாற்றினால் தெரியாத இரு முனைகளின் பெயர்கள் மட்டும் இடம் மாறும்.",
        r'2\pi/3=\pi-\pi/3',
        r'w=\cos(2\pi/3)+i\sin(2\pi/3)',
        r'w=-1/2+i\sqrt3/2',
        r'z_2=(1+i\sqrt3)w',
        r'=-1/2+i\sqrt3/2-i\sqrt3/2-3/2',
        r'=-2',
        r'z_3=(-2)w=(-2)(-1/2+i\sqrt3/2)',
        r'=1-i\sqrt3',
        r'|z_1|=|z_2|=|z_3|=2',
        r'|z_1-z_2|^2=|3+i\sqrt3|^2=12',
        r'|z_2-z_3|^2=|-3+i\sqrt3|^2=12',
        r'|z_3-z_1|^2=|-2i\sqrt3|^2=12',
        replace=1))
