"""Record 321. Only the bilingual Detailed Mode walkthroughs are attached."""
from content import block as B


def equality(example):
    if example:
        forms = [r'z_1=2x+ix+y-iy+2i-3', r'=(2x+y-3)+i(x-y+2)',
                 r'z_2=x-y+2iy+1+i', r'=(x-y+1)+i(2y+1)']
        real = ['2x+y-3=x-y+1', '2x-x+y+y=1+3', 'x+2y=4']
        imag = ['x-y+2=2y+1', 'x-y-2y=1-2', 'x-3y=-1']
        solve = B('Subtract the second equation from the first to eliminate x. Substitute back into the first.',
                  'முதல் சமன்பாட்டிலிருந்து இரண்டாவதைக் கழித்து x ஐ நீக்குக. கிடைத்த மதிப்பை முதலில் பிரதியிடுக.',
                  '(x+2y)-(x-3y)=4-(-1)', r'5y=5\Rightarrow y=1', r'x+2(1)=4\Rightarrow x=2')
    else:
        forms = [r'z_1=3x-ix-2y+iy+2i+5', r'=(3x-2y+5)+i(-x+y+2)',
                 r'z_2=2x-y+2iy+3+2i', r'=(2x-y+3)+i(2y+2)']
        real = ['3x-2y+5=2x-y+3', '3x-2x-2y+y=3-5', 'x-y=-2']
        imag = ['-x+y+2=2y+2', '-x+y-2y=2-2', r'-x-y=0\Rightarrow x+y=0']
        solve = B('Add the equations to eliminate y. Substitute into the second equation.',
                  'சமன்பாடுகளைக் கூட்டி y ஐ நீக்குக. இரண்டாம் சமன்பாட்டில் பிரதியிடுக.',
                  '(x-y)+(x+y)=-2+0', r'2x=-2\Rightarrow x=-1', r'-1+y=0\Rightarrow y=1')
    return [
        B('Expand each product. Group the real terms and factor i out of the remaining terms.',
          'பெருக்கி விரித்து மெய் உறுப்புகளைச் சேர்க்கவும். மீதமுள்ள உறுப்புகளில் i ஐப் பொதுக்காரணியாக எடுக்கவும்.', *forms),
        B('Write the given equality in standard form.',
          'கொடுக்கப்பட்ட சமத்துவத்தைத் திட்ட வடிவில் எழுதுக.', 'z_1=z_2',
          r'\begin{aligned}&'+forms[1][1:]+r'\\&'+forms[3]+r'\end{aligned}'),
        B('Equate real parts and collect the variables on the left.',
          'மெய்ப்பகுதிகளைச் சமப்படுத்தி மாறிகளை இடப்பக்கம் சேர்க்கவும்.', *real),
        B('Equate the coefficients of i and simplify.',
          'i இன் கெழுக்களைச் சமப்படுத்திச் சுருக்குக.', *imag), solve]


def conjugate(a, b, n, sign, name):
    x, y = (f'({v})^{{{n}}}' for v in (a, b))
    def bar(t):
        return r'\overline{' + t + '}'
    return [
        B('Conjugation preserves sums, differences and positive integer powers.',
          'கூட்டல், கழித்தல், மிகை முழு எண் அடுக்கு ஆகியவற்றில் இணை எடுத்தல் பின்வருமாறு அமையும்.',
          r'\overline{u\pm v}=\bar u\pm\bar v', r'\overline{u^n}=(\bar u)^n'),
        B('Take conjugates on both sides. Apply the rule to the two terms, then to their powers.',
          'இருபுறமும் இணை காண்க. முதலில் இரு உறுப்புகளுக்கும் பிறகு அவற்றின் அடுக்குகளுக்கும் விதியைப் பயன்படுத்துக.',
          name+'='+x+sign+y, bar(name)+'='+bar(x+sign+y), '='+bar(x)+sign+bar(y),
          f'=({bar(a)})^{{{n}}}{sign}({bar(b)})^{{{n}}}'),
        B('Change the sign of i. The two bases exchange places.',
          'i இன் குறியை மாற்றினால் இரு அடிமானங்களும் இடம் மாறும்.',
          bar(name)+'='+y+sign+x,
          '='+x+'+'+y if sign=='+' else '=-['+x+'-'+y+']',
          '='+('' if sign=='+' else '-')+name),
        B('The conjugate equals the number, so it is real.',
          'இணை எண்ணும் கொடுத்த எண்ணும் சமம். எனவே இது மெய்யெண்.', name+r'\in\mathbb R') if sign=='+' else
        B('The conjugate is the negative of the number. Its real part is zero, so it is purely imaginary.',
          'இணை எண் கொடுத்த எண்ணின் எதிரெண். எனவே மெய்ப்பகுதி பூச்சியம். இது முழுவதும் கற்பனை எண்.', r'\operatorname{Re}('+name+')=0')]


def fractions(example):
    pairs = [
        (r'\dfrac{19+9i}{5-3i}', r'\dfrac{(19+9i)(5+3i)}{25+9}', r'\dfrac{95+57i+45i+27i^2}{34}', r'\dfrac{68+102i}{34}=2+3i'),
        (r'\dfrac{8+i}{1+2i}', r'\dfrac{(8+i)(1-2i)}{1+4}', r'\dfrac{8-16i+i-2i^2}{5}', r'\dfrac{10-15i}{5}=2-3i')
    ] if example else [
        (r'\dfrac{19-7i}{9+i}', r'\dfrac{(19-7i)(9-i)}{81+1}', r'\dfrac{171-19i-63i+7i^2}{82}', r'\dfrac{164-82i}{82}=2-i'),
        (r'\dfrac{20-5i}{7-6i}', r'\dfrac{(20-5i)(7+6i)}{49+36}', r'\dfrac{140+120i-35i-30i^2}{85}', r'\dfrac{170+85i}{85}=2+i')]
    return [B(('(ii) ' if example else '')+'Multiply each fraction above and below by the conjugate of its denominator. Use «i^2=-1».',
              ('(ii) ' if example else '')+'ஒவ்வொரு பின்னத்தின் தொகுதியையும் பகுதியையும் பகுதியின் இணையால் பெருக்குக. «i^2=-1» எனப் பயன்படுத்துக.',
              r'(a+ib)(a-ib)=a^2+b^2', *[line for x,y,t,z in pairs for line in (x,'='+y,'='+t,'='+z)])]


def bounds(u, v, length, radical, size, target):
    lo, hi = size-length, size+length
    return [
        B('Combine the triangle inequality and its reverse. The sum of the lengths gives the upper bound and their absolute difference gives the lower bound.',
          'முக்கோணச் சமனின்மையையும் அதன் மறுதலையையும் இணைக்கவும். நீளங்களின் கூடுதல் மேல் எல்லை. அவற்றின் வித்தியாசத்தின் தனிமதிப்பு கீழ் எல்லை.',
          r'\big||u|-|v|\big|\le |u+v|\le |u|+|v|'),
        B('Identify the two terms and calculate their lengths.',
          'இரு உறுப்புகளையும் அறிந்து அவற்றின் மட்டுகளைக் காண்க.',
          fr'u={u},\quad v={v}', r'|a+ib|=\sqrt{a^2+b^2}',
          r'|u|=|z^2|=|z|^2=1^2=1' if u=='z^2' else f'|u|=|z|={length}',
          f'|v|=|{v}|={radical}={size}', f'M=|{target}|'),
        B('Substitute in both bounds together. Take the absolute value on the left.',
          'இரு எல்லைகளிலும் ஒரே நேரத்தில் பிரதியிடுக. இடப்புறம் தனிமதிப்பைக் காண்க.',
          fr'|{length}-{radical}|\le M\le {length}+{radical}',
          fr'|{length}-{size}|\le M\le {length}+{size}',
          fr'|-{lo}|\le M\le {hi}', fr'{lo}\le |{target}|\le {hi}')]


def unit(indices):
    return B('Unit modulus excludes zero. Square each modulus and divide the product by the nonzero number.',
             'மட்டு ஒன்று என்பதால் எண் பூச்சியமல்ல. மட்டை வர்க்கமாக்கி, பெருக்கற்பலனை அந்த எண்ணால் வகுக்கவும்.',
             r'|w|^2=w\bar w',
             *[line for j in indices for line in (
                 fr'|z_{j}|=1\Rightarrow |z_{j}|^2=1',
                 fr'z_{j}\bar z_{j}=1\Rightarrow\bar z_{j}=\dfrac1{{z_{j}}}')])


def reciprocals():
    return [unit('123'),
            B('Replace the reciprocals. The sum of conjugates is the conjugate of the sum.',
              'தலைகீழிகளுக்குப் பதிலாக இணைகளை எழுதுக. இணைகளின் கூடுதல், கூடுதலின் இணைக்குச் சமம்.',
              r'S=\dfrac1{z_1}+\dfrac1{z_2}+\dfrac1{z_3}',
              r'S=\bar z_1+\bar z_2+\bar z_3', r'=\overline{z_1+z_2+z_3}'),
            B('Take moduli on both sides. Conjugation preserves length.',
              'இருபுறமும் மட்டு காண்க. இணை எடுத்தால் நீளம் மாறாது.',
              r'|\bar w|=|w|', r'|S|=|\overline{z_1+z_2+z_3}|', r'=|z_1+z_2+z_3|=1')]


def common(equal):
    scale = 'r^2' if equal else ''
    a, b = ('', '') if equal else ('4', '9')
    return [
        B('Each modulus is positive. Divide by the nonzero conjugate to express each number in terms of its modulus.',
          'ஒவ்வொரு மட்டும் மிகை எண். பூச்சியமற்ற இணையால் வகுத்து ஒவ்வொரு எண்ணையும் அதன் மட்டைப் பயன்படுத்தி எழுதுக.',
          r'z_j\bar z_j=|z_j|^2', r'z_j=\dfrac{|z_j|^2}{\bar z_j}',
          *[fr'z_{j}=\dfrac{{{v}^2}}{{\bar z_{j}}}=\dfrac{{{v*v}}}{{\bar z_{j}}}'
            if not equal else fr'z_{j}=\dfrac{{r^2}}{{\bar z_{j}}}' for j,v in enumerate([1,2,3],1)]),
        B('Substitute into the sum. Use the product of the three conjugates as the common denominator.',
          'கூடுதலில் பிரதியிடுக. மூன்று இணைகளின் பெருக்கற்பலனைப் பொதுப்பகுதியாகக் கொள்க.',
          'S=z_1+z_2+z_3',
          fr'S={scale}\left(\dfrac1{{\bar z_1}}+\dfrac{a or 1}{{\bar z_2}}+\dfrac{b or 1}{{\bar z_3}}\right)',
          r'D=z_1z_2z_3,\quad\bar D=\bar z_1\bar z_2\bar z_3',
          fr'S={scale}\dfrac{{\bar z_2\bar z_3+{a}\bar z_1\bar z_3+{b}\bar z_1\bar z_2}}{{\bar D}}'),
        B('Reorder the terms. Conjugation distributes over sums, products and quotients, so the numerator is the conjugate of A.',
          'உறுப்புகளை வரிசை மாற்றுக. கூட்டல், பெருக்கல், வகுத்தல் ஆகியவற்றில் இணை விதிகளைப் பயன்படுத்தினால் தொகுதி A இன் இணை.',
          fr'A={b}z_1z_2+{a}z_1z_3+z_2z_3',
          fr'S={scale}\dfrac{{\bar A}}{{\bar D}}={scale}\overline{{\left(\dfrac A D\right)}}'),
        B('Take moduli. A conjugate has the same modulus. Multiply the three given lengths to find the denominator.',
          'இருபுறமும் மட்டு காண்க. இணையின் மட்டு மாறாது. பகுதியின் மட்டைக் காண மூன்று மட்டுகளையும் பெருக்குக.',
          r'|uv|=|u||v|', r'|\bar w|=|w|,\quad\left|\dfrac A D\right|=\dfrac{|A|}{|D|}',
          r'|D|=|z_1||z_2||z_3|'+('=r^3' if equal else r'=1\times2\times3=6'),
          r'|S|=r^2\dfrac{|A|}{r^3}=\dfrac{|A|}{r}' if equal else r'1=|S|=\dfrac{|A|}{6}'),
        B('Multiply by r. The question gives a nonzero sum, so divide by its modulus.',
          'r ஆல் பெருக்குக. கொடுக்கப்பட்ட கூடுதல் பூச்சியமல்ல. எனவே அதன் மட்டால் வகுக்கலாம்.',
          r'r|S|=|A|', r'\left|\dfrac AS\right|=\dfrac{|A|}{|S|}=r') if equal else
        B('Multiply both sides by six.', 'இருபுறமும் ஆறால் பெருக்குக.', r'|A|=6')]


def direct():
    return [
        B('Start with the required expression. Each coefficient is the squared modulus of the missing factor.',
          'தேவையான கோவையிலிருந்து தொடங்குக. ஒவ்வொரு கெழுவும் விடுபட்ட காரணியின் மட்டத்தின் வர்க்கம்.',
          r'A=9z_1z_2+4z_1z_3+z_2z_3', r'9=|z_3|^2,\quad4=|z_2|^2,\quad1=|z_1|^2',
          r'\begin{aligned}A&=|z_3|^2z_1z_2+|z_2|^2z_1z_3\\&\quad+|z_1|^2z_2z_3\end{aligned}'),
        B('Replace each squared modulus by the product with its conjugate. Factor out all three numbers.',
          'மட்டத்தின் வர்க்கத்திற்குப் பதிலாக எண்ணையும் அதன் இணையையும் பெருக்கி எழுதுக. மூன்று எண்களின் பெருக்கற்பலனைப் பொதுவாக எடுக்கவும்.',
          r'|w|^2=w\bar w',
          r'\begin{aligned}A&=z_3\bar z_3z_1z_2+z_2\bar z_2z_1z_3\\&\quad+z_1\bar z_1z_2z_3\end{aligned}',
          r'=z_1z_2z_3(\bar z_3+\bar z_2+\bar z_1)', r'=z_1z_2z_3\overline{z_1+z_2+z_3}'),
        B('Take moduli. Use the product rule and the unchanged length of a conjugate.',
          'மட்டு காண்க. பெருக்கல் விதியையும் இணையின் மட்டு மாறாது என்பதையும் பயன்படுத்துக.',
          r'|uv|=|u||v|,\quad|\bar w|=|w|', r'|A|=|z_1||z_2||z_3||z_1+z_2+z_3|',
          r'=1\times2\times3\times1=6')]


def cases():
    return [
        B('Take moduli on both sides. Use the power and conjugate properties.',
          'இருபுறமும் மட்டு காண்க. அடுக்கு மற்றும் இணையின் மட்டு விதிகளைப் பயன்படுத்துக.',
          r'|z^2|=|z|^2,\quad|\bar z|=|z|', r'z^2=\bar z\Rightarrow |z^2|=|\bar z|', r'|z|^2=|z|'),
        B('Subtract the right side and factor. Dividing immediately would lose the zero solution.',
          'வலப்பக்கத்தைக் கழித்துக் காரணிப்படுத்துக. உடனே வகுத்தால் பூச்சியத் தீர்வை இழப்போம்.',
          r'|z|^2-|z|=0', r'|z|(|z|-1)=0'),
        B('(i) Only zero has length zero. Substitute to check.',
          '(i) பூச்சியத்தின் மட்டு மட்டுமே பூச்சியம். பிரதியிட்டுச் சரிபார்க்கவும்.',
          r'|z|=0\Rightarrow z=0', r'0^2=0=\bar 0'),
        B('(ii) Unit modulus makes the conjugate the reciprocal. Substitute and multiply both sides by the nonzero number.',
          '(ii) மட்டு ஒன்று என்பதால் இணை எண்ணே தலைகீழி. பிரதியிட்டு இருபுறமும் பூச்சியமற்ற எண்ணால் பெருக்குக.',
          r'|z|=1\Rightarrow z\bar z=1', r'\bar z=\dfrac1z', r'z^2=\dfrac1z\Rightarrow z^3=1'),
        B('The three distinct cube roots of unity all have modulus one. Each therefore satisfies the original equation. Count zero too.',
          'ஒன்றின் மூன்று வெவ்வேறு கனமூலங்களின் மட்டும் ஒன்று. எனவே மூன்றும் மூலச் சமன்பாட்டை நிறைவு செய்கின்றன. பூச்சியத்தையும் சேர்த்து எண்ணுக.',
          r'z\in\{1,\omega,\omega^2\}', r'z^2=\dfrac1z=\bar z', '1+3=4')]


def roots(a, b, r, result):
    sign = '+' if b>0 else '-'
    x = str(a) if a>0 else f'({a})'
    return [
        B('Read the real part and the signed coefficient of i. Calculate the modulus.',
          'மெய்ப்பகுதியையும் குறியுடன் கூடிய i இன் கெழுவையும் எழுதுக. மட்டு காண்க.',
          fr'z=a+ib,\quad a={a},\quad b={b}', r'r=|z|=\sqrt{a^2+b^2}',
          fr'=\sqrt{{{x}^2+({b})^2}}=\sqrt{{{a*a}+{b*b}}}={r}'),
        B('For a nonzero imaginary coefficient, use the direct formula for both square roots.',
          'கற்பனைப் பகுதி பூச்சியமல்ல என்பதால் இரு வர்க்கமூலங்களுக்கும் நேரடிச் சூத்திரத்தைப் பயன்படுத்துக.',
          r'w^2=z,\quad b\ne0', r'w=\pm\left[\sqrt{\dfrac{r+a}{2}}+i\dfrac{b}{|b|}\sqrt{\dfrac{r-a}{2}}\right]'),
        B('Substitute before simplifying. The sign factor determines whether the components have like or unlike signs.',
          'சுருக்குவதற்கு முன் பிரதியிடுக. இரு பகுதிகளின் குறிகள் ஒன்றா வேறா என்பதைக் குறிக்காரணி தீர்மானிக்கிறது.',
          fr'\dfrac b{{|b|}}=\dfrac{{{b}}}{{|{b}|}}=\dfrac{{{b}}}{{{abs(b)}}}={b//abs(b)}',
          fr'w=\pm\left[\sqrt{{\dfrac{{{r}+{x}}}2}}+i\dfrac{{{b}}}{{|{b}|}}\sqrt{{\dfrac{{{r}-{x}}}2}}\right]',
          fr'=\pm\left[\sqrt{{\dfrac{{{r+a}}}2}}{sign}i\sqrt{{\dfrac{{{r-a}}}2}}\right]'),
        B('Simplify the radicals. The outer sign changes both components together.',
          'மூலங்களைச் சுருக்குக. வெளிப்புறக் குறி இரு பகுதிகளின் குறிகளையும் ஒன்றாக மாற்றும்.', *result)]


def attach(rows):
    by = {q['id'].removeprefix('g12-ch2-'): q for q in rows if q['chapter']==2}
    def set_work(key, plan, steps, why=None):
        q = by[key]
        q.update(detailPlan=plan, walkthroughs=[steps], detailWhy=why or q['deep'][0])
        return q

    match = B('Write both numbers in the form «a+ib» before comparing parts.',
              'பகுதிகளை ஒப்பிடும் முன் இரு எண்களையும் «a+ib» வடிவில் எழுதுக.')
    for example, key in [(True,'example-2.2'), (False,'ex2.2-q3')]:
        set_work(key, match, equality(example))

    pair = B('Look for conjugate bases instead of expanding high powers.',
             'பெரிய அடுக்குகளை விரிக்காமல் இணை எண்களாக உள்ள அடிமானங்களைக் கண்டறிக.')
    a,b = r'2+i\sqrt3', r'2-i\sqrt3'
    set_work('ex2.4-q7-i', pair, conjugate(a,b,10,'-','Z'))
    set_work('ex2.4-q7-ii', pair, fractions(False)+conjugate('2-i','2+i',12,'+','z'),
             B('Exchanging two terms leaves their sum unchanged.',
               'இரு உறுப்புகளை இடம் மாற்றினாலும் கூடுதல் மாறாது.'))
    first = conjugate(a,b,10,'+','z')
    for lang in ('en','ta'):
        first[0][lang] = '(i) '+first[0][lang]
    set_work('example-2.8', pair, first+fractions(True)+conjugate('2+3i','2-3i',15,'-','w'))
    plan = B('Turn unit modulus into a relation between conjugates and reciprocals.',
             'மட்டு ஒன்று என்ற நிபந்தனையிலிருந்து இணைக்கும் தலைகீழிக்கும் உள்ள தொடர்பைப் பெறுக.')
    set_work('example-2.12', plan, reciprocals())
    set_work('ex2.5-q2', plan, [
        unit('12'),
        B('The denominator is nonzero by hypothesis. Take the conjugate of the quotient and substitute.',
          'நிபந்தனைப்படி பகுதி பூச்சியமல்ல. ஈவின் இணை கண்டு பிரதியிடுக.',
          r'w=\dfrac{z_1+z_2}{1+z_1z_2}',
          r'\bar w=\dfrac{\bar z_1+\bar z_2}{1+\bar z_1\bar z_2}',
          r'=\dfrac{\dfrac1{z_1}+\dfrac1{z_2}}{1+\dfrac1{z_1z_2}}'),
        B('Multiply numerator and denominator by the nonzero product. The quotient equals its conjugate and is real.',
          'தொகுதியையும் பகுதியையும் பூச்சியமற்ற பெருக்கற்பலனால் பெருக்குக. ஈவு அதன் இணைக்குச் சமம். எனவே அது மெய்யெண்.',
          r'z_1z_2\ne0', r'\bar w=\dfrac{z_2+z_1}{z_1z_2+1}=w')])
    plan = B('Use the two known lengths to bound the length of the sum.',
             'அறிந்த இரு நீளங்களால் கூடுதலின் நீளத்திற்கான எல்லைகளைக் காண்க.')
    for key, args in {
        'example-2.13': ('z','3+4i',2,r'\sqrt{3^2+4^2}',5,'z+3+4i'),
        'ex2.5-q4': ('z','6-8i',3,r'\sqrt{6^2+(-8)^2}',10,'z+6-8i'),
        'ex2.5-q5': ('z^2','-3',1,r'\sqrt{(-3)^2+0^2}',3,'z^2-3'),
        'ex2.5-q6': ('z','6+8i',2,r'\sqrt{6^2+8^2}',10,'z+6+8i')
    }.items():
        set_work(key, plan, bounds(*args))
    plan = B('Rewrite the sum using reciprocals of conjugates to produce the pairwise products.',
             'இணைகளின் தலைகீழிகளைப் பயன்படுத்திக் கூடுதலை மாற்றி எழுதி இரண்டிரண்டு எண்களின் பெருக்கற்பலன்களைப் பெறுக.')
    set_work('example-2.15', plan, common(True))
    q = set_work('ex2.5-q7', plan, common(False),
                 B('The coefficients are the squares of the three lengths. Conjugation preserves the length of their sum.',
                   'கெழுக்கள் மூன்று மட்டுகளின் வர்க்கங்கள். கூடுதலின் இணையை எடுத்தாலும் அதன் மட்டு மாறாது.'))
    q['alternativePlan'] = B('Factor the target using the missing factor in each term.',
                             'ஒவ்வொரு உறுப்பிலும் விடுபட்ட காரணியைக் கொண்டு கோவையைக் காரணிப்படுத்துக.')
    q['walkthroughs'].append(direct())
    q['supplementDerivation'] = 3
    q['detailSupplement'] = B('Another proof using squared moduli', 'மட்டுகளின் வர்க்கங்களைக் கொண்ட மற்றொரு நிரூபணம்')
    set_work('example-2.16', B('Find the possible lengths first. Check every candidate in the original equation.',
                               'முதலில் சாத்தியமான மட்டுகளைக் காண்க. ஒவ்வொரு தீர்வையும் மூலச் சமன்பாட்டில் சரிபார்க்கவும்.'),
             cases(), B('The two cases cannot overlap because their moduli differ.',
                        'மட்டுகள் வேறுபடுவதால் இரு நேர்வுகளுக்கும் பொதுவான தீர்வு இல்லை.'))
    for key, args in {
        'example-2.17': (6,-8,10,[r'w=\pm(\sqrt8-i\sqrt2)',r'=\pm(2\sqrt2-i\sqrt2)',r'=\pm\sqrt2(2-i)']),
        'ex2.5-q10-i': (4,3,5,[r'w=\pm\left(\dfrac3{\sqrt2}+i\dfrac1{\sqrt2}\right)',r'=\pm\dfrac{3+i}{\sqrt2}']),
        'ex2.5-q10-ii': (-6,8,10,[r'w=\pm(\sqrt2+i\sqrt8)',r'=\pm\sqrt2(1+2i)']),
        'ex2.5-q10-iii': (-5,-12,13,[r'w=\pm(\sqrt4-i\sqrt9)',r'=\pm(2-3i)'])
    }.items():
        q = set_work(key, B('Use the modulus and the sign of the imaginary part to find both roots.',
                            'மட்டையும் கற்பனைப் பகுதியின் குறியையும் கொண்டு இரு மூலங்களையும் காண்க.'),
                     roots(*args), B('Squaring opposite numbers gives the same result.',
                                     'ஓர் எண்ணையும் அதன் எதிரெண்ணையும் வர்க்கமாக்கினால் ஒரே மதிப்பு கிடைக்கும்.',
                                     r'(-w)^2=w^2'))
        q['detailSupplement'] = B('Alternative using real and imaginary parts',
                                  'மெய் மற்றும் கற்பனைப் பகுதிகளைக் கொண்டு மற்றொரு முறை')

    by['ex2.4-q7-i']['detailCheck'] = B(
        'Swapping the two powers must reverse the sign of their difference.',
        'இரு அடுக்குகளையும் இடம் மாற்றினால் அவற்றின் வித்தியாசத்தின் குறி மாற வேண்டும்.')
    by['ex2.5-q7']['detailCheck'] = B(
        'Check the coefficient order. The term missing «z_3» carries «3^2», and the term missing «z_2» carries «2^2».',
        'கெழுக்களின் வரிசையைச் சரிபார்க்கவும். «z_3» இல்லாத உறுப்பின் கெழு «3^2». «z_2» இல்லாத உறுப்பின் கெழு «2^2».')
    for key, value, low, high in [('example-2.13',r'\dfrac25(3+4i)',3,7),
                                  ('ex2.5-q4',r'\dfrac3{10}(6-8i)',7,13),
                                  ('ex2.5-q6',r'\dfrac15(6+8i)',8,12)]:
        by[key]['detailCheck'] = B(
            'The positive choice points along the fixed vector and the negative choice points against it. Both bounds are attained.',
            'நேர்மக் குறியில் நிலையான வெக்டரின் திசையும் எதிர்மக் குறியில் எதிர்த்திசையும் கிடைக்கும். இரு எல்லைகளும் எட்டப்படுகின்றன.',
            fr'z={value}\Rightarrow M={high}', fr'z=-{value}\Rightarrow M={low}')
