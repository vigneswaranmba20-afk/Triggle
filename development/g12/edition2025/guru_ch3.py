"""31 December GURU review. Apply only to the complete Teacher View records."""
from fractions import Fraction

from .guru_equations import b, method
from . import guru_reciprocal as reciprocal, guru_signs


def work(rows):
    return b('Simplify one step at a time.', 'ஒவ்வொரு படியாகச் சுருக்குக.', rows)


def solve(rows):
    return b('Set each factor equal to zero in turn. Any one can vanish.',
             'ஒவ்வொரு காரணியையும் தனித்தனியே பூச்சியத்திற்குச் சமமாக்குக. ஏதேனும் ஒன்று பூச்சியமானால் போதும்.', rows)


def formula(a, linear, constant, result, var='x'):
    return b('Use the quadratic formula. Keep both signs when simplifying the radical.',
             'இருபடிச் சூத்திரத்தைப் பயன்படுத்துக. மூலக்குறியைச் சுருக்கும்போது இரு குறிகளையும் கொள்க.',
             rf'A={a}|B={linear}|C={constant}|'
             rf'{var}=\dfrac{{-B\pm\sqrt{{B^2-4AC}}}}{{2A}}|'
             rf'{var}=\dfrac{{-({linear})\pm\sqrt{{({linear})^2-4({a})({constant})}}}}{{2({a})}}|'
             + '|'.join(var+'='+v for v in result.split('|')))


def division(root, coefficients, quotient):
    """Horner rows, including the symbolic constant for Exercise 3.3 Q4."""
    c = Fraction(root)
    value = str(c) if c.denominator == 1 else rf'\dfrac{{{c.numerator}}}{{{c.denominator}}}'
    bottom, products = [coefficients[0]], []
    for term in coefficients[1:]:
        product = c * bottom[-1]
        if product.denominator != 1:
            raise ValueError('Expected integral products')
        products.append(int(product))
        bottom.append(f'k{int(product):+}' if term == 'k' else term + int(product))
    if bottom[-1] not in (0, 'k-2'):
        raise ValueError('Check divisor')
    divisor = 'x-'+value if c > 0 else 'x+'+str(-c)
    return [
        b('For a root «c» divide by «x-c». Bring down the first coefficient. Multiply by the root and add in the next column. Repeat.',
          '«c» மூலமெனில் «x-c» ஆல் வகுக்க. முதல் கெழுவை இறக்கி, மூலத்தால் பெருக்கி அடுத்த நிரலில் கூட்டுக. இதையே தொடர்க.',
          'c='+value+'|x-c='+divisor),
        dict(b('Read the quotient and the remainder.', 'ஈவையும் மீதியையும் எழுதுக.',
               f'Q(x)={quotient}|R={bottom[-1]}'), division=[value, coefficients, products, bottom])]


def signs(var, lo, hi, equation, calculation, leading, middle, constant, repeated):
    lower = var+('+'+str(-lo) if lo < 0 else '-'+str(lo) if lo else '')
    upper = var+'-'+str(hi)
    plan = b(f'Here «{var}» is a real parameter and «x» is unknown. The leading coefficient is fixed and nonzero. The sign under the square root determines the nature of the roots.',
             f'«{var}» மெய்யெண் அளபுரு. «x» காண வேண்டிய மாறி. முதன்மைக் கெழு மாறாதது, பூச்சியமல்ல. மூலக்குறிக்குள் உள்ள எண்ணின் குறி மூலங்களின் தன்மையைத் தீர்மானிக்கிறது.',
             equation+rf'|a={leading}|b={middle}|c={constant}|x=\dfrac{{-b\pm\sqrt\Delta}}{{2a}}')
    zeros = b('A positive constant cannot change the sign. Set each linear factor to zero and order the two values.',
              'மிகை மாறிலி குறியை மாற்றாது. ஒவ்வொரு நேரியல் காரணியையும் பூச்சியமாக்கி மதிப்புகளை ஏறுவரிசையில் எழுதுக.',
              rf'\Delta=0|{lower if lo==0 else "("+lower+")"}({upper})=0|{lower}=0\quad\lor\quad {upper}=0|{var}\in\{{{lo},{hi}\}}')
    chart = dict(b('These points split the number line into three open intervals. Each linear factor can change sign only at its own zero.',
                   'இப்புள்ளிகள் எண் கோட்டை மூன்று திறந்த இடைவெளிகளாகப் பிரிக்கின்றன. ஒவ்வொரு நேரியல் காரணியும் பூச்சியமாகும் இடத்தில் மட்டுமே குறி மாறலாம்.'),
                 chart=dict(variable=var, lo=lo, hi=hi, factors=[lower, upper], closed=(lo, hi)==(-6, 6)))
    return method(plan, [
        b('Substitute in the discriminant and factor.', 'பண்புகாட்டியில் பிரதியிட்டுக் காரணிப்படுத்துக.', r'\Delta=b^2-4ac|'+calculation),
        zeros, chart,
        b('Two negatives on the left and two positives on the right both give a positive product. Between the zeros the signs differ, so the product is negative and the roots are non-real complex conjugates.',
          'இடப்புறம் இரு குறைகளும் வலப்புறம் இரு மிகைகளும் மிகைப் பெருக்கலைத் தருகின்றன. இடையில் குறிகள் வேறுபடுவதால் பெருக்கல் குறை. மூலங்கள் மெய்யற்ற கலப்பெண் இணைகள்.',
          rf'\Delta>0:\ {var}\in(-\infty,{lo})\cup({hi},\infty)|\Delta<0:\ {var}\in({lo},{hi})'),
        b('At each excluded endpoint one factor vanishes. The two roots coincide.',
          'விலக்கப்பட்ட ஒவ்வொரு முனையிலும் ஒரு காரணி பூச்சியம். இரு மூலங்களும் சமம்.',
          rf'\Delta=0:\ {var}\in\{{{lo},{hi}\}}|x=-\dfrac b{{2a}}|'+repeated)],
        b('The two signs in the formula give distinct real values only for a positive discriminant.',
          'பண்புகாட்டி மிகையாக இருந்தால் மட்டுமே சூத்திரத்தின் இரு குறிகளும் வெவ்வேறு மெய் மதிப்புகளைத் தரும்.'))


def conjugates(a, u, square, example=False):
    sign, opposite = ('-', '+') if example else ('+', '-')
    z, w = f'{a}{sign}{u}i', f'{a}{opposite}{u}i'
    total, product = 2*a, a*a+square
    hypothesis = 'The coefficients are real.' if example else 'Rational coefficients are real.'
    tamil = 'கெழுக்கள் மெய்யெண்கள்.' if example else 'விகிதமுறு கெழுக்கள் மெய்யெண்கள்.'
    plan = b(hypothesis+' Conjugating the equation fixes every coefficient. The conjugate of the given root is therefore another root.',
             tamil+' இணை கலப்பெண் காணும்போது கெழுக்கள் மாறா. எனவே கொடுத்த மூலத்தின் இணையும் ஒரு மூலம்.',
             rf'\alpha={z}|\beta={w}')
    why = b('A linear polynomial with real coefficients has only a real root. These two distinct roots force degree at least two. The monic quadratic attains this bound.',
            'மெய்க் கெழுக்களுள்ள நேரியல் பல்லுறுப்புக்கோவைக்கு மெய் மூலம் மட்டுமே உண்டு. இரு வெவ்வேறு மூலங்களால் குறைந்தபட்சப் படி இரண்டு. முதன்மைக் கெழு ஒன்றுள்ள இக்கோவை அப்படியை அடைகிறது.')
    result = f'x^2-{total}x+{product}=0'
    return [
        method(plan, [
            b('Add the roots. The imaginary terms cancel.', 'மூலங்களைக் கூட்டுக. கற்பனை உறுப்புகள் நீங்கும்.',
              rf'\sum_1=\alpha+\beta|\sum_1=({z})+({w})|\sum_1={a}+{a}|\sum_1={total}'),
            b('Use the difference of squares and «i^2=-1».', 'வர்க்கங்களின் வித்தியாசத்தையும் «i^2=-1» என்பதையும் பயன்படுத்துக.',
              rf'\sum_2=\alpha\beta|\sum_2=({z})({w})|\sum_2={a}^2-({u}i)^2|\sum_2={a*a}+{square}|\sum_2={product}'),
            work(r'x^2-\sum_1 x+\sum_2=0|'+result)], why),
        method(plan, [
            b('Multiply the two linear factors about their common real part.',
              'பொது மெய்ப்பகுதியைக் கொண்டு இரு நேரியல் காரணிகளையும் பெருக்குக.',
              rf'(x-\alpha)(x-\beta)=0|(x-({z}))(x-({w}))=0|(x-{a})^2-({u}i)^2=0|'
              rf'x^2-{total}x+{a*a}+{square}=0|'+result)], why)]


def surds():
    plan = b('For rational coefficients, two independent quadratic surds allow independent sign changes. Both square roots are irrational. Their ratio is irrational too, since its square has odd prime exponents.',
             'விகிதமுறு கெழுக்களுக்கு, சார்பற்ற இரு வர்க்கமூலங்களின் குறிகளைத் தனித்தனியே மாற்றலாம். இரு மூலங்களும் விகிதமுறா எண்கள். விகிதத்தின் வர்க்கத்தில் பகா அடுக்குகள் ஒற்றை என்பதால் விகிதமும் விகிதமுறா எண்.',
             r'\left(\dfrac{\sqrt5}{\sqrt3}\right)^2=\dfrac53|\sqrt5-\sqrt3,\quad\sqrt5+\sqrt3|-\sqrt5+\sqrt3,\quad-\sqrt5-\sqrt3')
    why = b('The four distinct conjugates force degree at least four. Squaring can add candidates, but these four all satisfy the resulting rational quartic, so the degree is minimal.',
            'நான்கு வெவ்வேறு இணைகளால் படி குறைந்தது நான்கு. வர்க்கப்படுத்தினால் கூடுதல் விடைகள் வரலாம். இங்கு நான்கும் விகிதமுறு நாற்படிச் சமன்பாட்டை நிறைவு செய்வதால் இதுவே குறைந்தபட்சப் படி.',
            r'x^2=8\pm2\sqrt{15}|(x^2-8)^2=60')
    return [method(plan, [b('Square, isolate the remaining radical, then square again.',
                            'வர்க்கப்படுத்தி மீதமுள்ள மூலத்தைத் தனியாக்கி மீண்டும் வர்க்கப்படுத்துக.',
                            r'x=\sqrt5-\sqrt3|x^2=(\sqrt5-\sqrt3)^2|x^2=5+3-2\sqrt5\sqrt3|x^2=8-2\sqrt{15}|'
                            r'x^2-8=-2\sqrt{15}|(x^2-8)^2=60|x^4-16x^2+64=60|x^4-16x^2+4=0')], why),
            method(plan, [
                b('Pair each root with its opposite. For roots «r» and «-r», the linear terms cancel.',
                  'ஒவ்வொரு மூலத்தையும் அதன் எதிரெண்ணுடன் இணைக்கவும். «r», «-r» ஆகிய மூலங்களுக்கான காரணிகளைப் பெருக்கும்போது முதற்படி உறுப்புகள் ஒன்றையொன்று நீக்குகின்றன.',
                  r'(x-r)(x+r)=x^2-r^2'),
                b('First pair. Square the difference, keeping the negative middle term.',
                  'முதல் இணை. வித்தியாசத்தை வர்க்கப்படுத்தும்போது நடு உறுப்பின் குறி எதிர்க்குறி.',
                  r'a=\sqrt5-\sqrt3|-a=-\sqrt5+\sqrt3|a^2=(\sqrt5-\sqrt3)^2|'
                  r'a^2=5-2\sqrt5\sqrt3+3|a^2=8-2\sqrt{15}'),
                b('Form the first quadratic. Subtracting the whole bracket changes both signs.',
                  'முதல் இருபடிக் கோவையை அமைக்கவும். அடைப்புக்குறிக்குள் உள்ள கோவையைக் கழிப்பதால் இரு உறுப்புகளின் குறிகளும் மாறுகின்றன.',
                  r'P(x)=(x-a)(x+a)|P(x)=x^2-a^2|P(x)=x^2-(8-2\sqrt{15})|P(x)=x^2-8+2\sqrt{15}'),
                b('Second pair. This time we square a sum, so the middle term is positive.',
                  'இரண்டாம் இணை. இப்போது கூட்டுத்தொகையை வர்க்கப்படுத்துவதால் நடு உறுப்பின் குறி நேர்க்குறி.',
                  r'b=\sqrt5+\sqrt3|-b=-\sqrt5-\sqrt3|b^2=(\sqrt5+\sqrt3)^2|'
                  r'b^2=5+2\sqrt5\sqrt3+3|b^2=8+2\sqrt{15}'),
                b('Form the second quadratic. Subtract both terms inside the bracket.',
                  'இரண்டாம் இருபடிக் கோவையை அமைக்கவும். அடைப்புக்குறிக்குள் உள்ள இரு உறுப்புகளையும் கழிக்கவும்.',
                  r'Q(x)=(x-b)(x+b)|Q(x)=x^2-b^2|Q(x)=x^2-(8+2\sqrt{15})|Q(x)=x^2-8-2\sqrt{15}'),
                b('Each root makes one factor zero. Multiply the quadratics using the difference of squares to remove the radical.',
                  'ஒவ்வொரு மூலத்தையும் பிரதியிடும்போது ஒரு காரணி பூச்சியமாகும். வர்க்கங்களின் வித்தியாச வாய்ப்பாட்டைப் பயன்படுத்தி இரு கோவைகளையும் பெருக்கினால் வர்க்கமூலம் நீங்கும்.',
                  r'P(x)Q(x)=0|(x^2-8+2\sqrt{15})(x^2-8-2\sqrt{15})=0|'
                  r'(x^2-8)^2-(2\sqrt{15})^2=0|(x^2-8)^2-4\cdot15=0|(x^2-8)^2-60=0'),
                b('Expand the square and combine the constants. All coefficients are now rational.',
                  'வர்க்கத்தை விரித்து மாறிலிகளைச் சேர்க்கவும். இப்போது எல்லாக் கெழுக்களும் விகிதமுறு எண்கள்.',
                  r'(x^2)^2-2\cdot x^2\cdot8+8^2-60=0|x^4-16x^2+64-60=0|x^4-16x^2+4=0')
            ], why)]


def parabola():
    return method(
        b('Move the vertex to the origin and rotate the axes along the parabola. Rigid motions preserve intersection counts. The general line includes vertical and horizontal lines.',
          'உச்சியை ஆதிக்கு நகர்த்தி அச்சுகளைப் பரவளைய அச்சுக்கேற்ப சுழற்றுக. வெட்டுப்புள்ளிகளின் எண்ணிக்கை மாறாது. பொது நேர்க்கோட்டில் செங்குத்து, கிடைமட்டக் கோடுகளும் அடங்கும்.',
          r'y^2=4ax|a\ne0|Ax+By+C=0|(A,B)\ne(0,0)'),
        [b('Use the ordinate as parameter. Substitute into the line and clear the nonzero denominator.',
           'செங்குத்து ஆயத்தை அளபுருவாகக் கொள்க. கோட்டில் பிரதியிட்டு பூச்சியமற்ற பகுதியால் பெருக்குக.',
           r'x=\dfrac{y^2}{4a}|A\dfrac{y^2}{4a}+By+C=0|Ay^2+4aBy+4aC=0'),
         b(r'If «A\ne0» this is quadratic, with at most two distinct real roots. If «A=0» then «B\ne0» and we have a linear equation with one root.',
           r'«A\ne0» எனில் இருபடிச் சமன்பாடு. அதிகபட்சம் இரு வெவ்வேறு மெய் மூலங்கள் உண்டு. «A=0» எனில் «B\ne0» என்பதால் நேரியல் சமன்பாட்டிற்கு ஒரே மூலம்.',
           r'A=0:\quad By+C=0|y=-\dfrac CB')],
        b('Each real ordinate determines exactly one point. A repeated root counts just once. The vertical line in the figure attains the bound of two.',
          'ஒவ்வொரு மெய் செங்குத்து ஆயத்திற்கும் ஒரே புள்ளி. இரட்டை மூலத்தை ஒரு முறையே எண்ணுக. படத்தில் செங்குத்துக் கோடு இரு புள்ளிகளில் வெட்டுகிறது.'))


def opposite():
    first = b(r'Name the roots «\alpha,\beta,\gamma». Only the first two cancel. Their sum leaves the third root in Vieta’s sum.',
              r'மூலங்கள் «\alpha,\beta,\gamma» என்க. முதல் இரண்டின் கூடுதல் மட்டுமே பூச்சியம். வியட்டாவின் கூடுதலில் மூன்றாம் மூலம் மட்டும் எஞ்சும்.',
              r'P(x)=2x^3-x^2-18x+9|\alpha+\beta=0')
    total = r'\sum_1=-\dfrac BA|\sum_1=-\dfrac{-1}2|\sum_1=\dfrac12'
    why = b('The opposite pair sums to zero in either order. Grouping also confirms the factorization.',
            'எந்த வரிசையிலும் எதிரெண் இணையின் கூடுதல் பூச்சியம். தொகுத்தும் காரணிகளைச் சரிபார்க்கலாம்.',
            r'P(x)=x^2(2x-1)-9(2x-1)|P(x)=(2x-1)(x^2-9)')
    return [
        method(first, [
            work(total+r'|\alpha+\beta+\gamma=\dfrac12|0+\gamma=\dfrac12|\gamma=\dfrac12'),
            *division('1/2', [2,-1,-18,9], '2x^2-18'),
            b('Take out two and use a difference of squares.', 'இரண்டைப் பிரித்தெடுத்து வர்க்கங்களின் வித்தியாசத்தைப் பயன்படுத்துக.',
              r'(x-\dfrac12)(2x^2-18)=0|2(x-\dfrac12)(x^2-9)=0|(2x-1)(x-3)(x+3)=0'),
            solve(r'2x-1=0|2x=1|x=\dfrac12|x-3=0|x=3|x+3=0|x=-3')], why),
        method(b('Represent the two roots of sum zero by opposite numbers.',
                 'கூடுதல் பூச்சியமாகும் இரு மூலங்களை எதிரெண்களாக எழுதுக.',
                 r'2x^3-x^2-18x+9=0|\alpha,\ -\alpha,\ \beta'),
               [work(total+r'|\alpha-\alpha+\beta=\dfrac12|\beta=\dfrac12'),
                b('In the sum of pair products the terms containing the third root cancel.',
                  'இரண்டிரண்டு மூலங்களின் பெருக்கல்களின் கூடுதலில் மூன்றாம் மூலம் உள்ள உறுப்புகள் நீங்கும்.',
                  r'\sum_2=\dfrac CA|\sum_2=\dfrac{-18}2|\sum_2=-9|\alpha(-\alpha)+(-\alpha)\beta+\beta\alpha=-9|'
                  r'-\alpha^2=-9|\alpha^2=9|\alpha=\pm3')], why)]


def arithmetic(example=False):
    poly = 'x^3-6x^2-4x+24' if example else '9x^3-36x^2+44x-16'
    plan = b('In an arithmetic progression subtract and add the common difference «d» to the middle term «a». The offsets cancel in the sum.',
             'கூட்டுத்தொடர் முறையில் நடு உறுப்பு «a». அதிலிருந்து பொது வித்தியாசம் «d» ஐக் கழித்தும் கூட்டியும் மற்ற உறுப்புகளைப் பெறுக. கூடுதலில் வித்தியாசங்கள் நீங்கும்.',
             'P(x)='+poly+r'|\alpha=a-d|\beta=a|\gamma=a+d')
    total = work(r'\sum_1=-\dfrac BA|'+(
        r'\sum_1=-\dfrac{-6}1|\sum_1=6|(a-d)+a+(a+d)=6|3a=6|a=2' if example else
        r'\sum_1=-\dfrac{-36}9|\sum_1=\dfrac{36}9|\sum_1=4|(a-d)+a+(a+d)=4|a-d+a+a+d=4|3a=4|a=\dfrac43'))
    product = b('Use the product of all three roots. The outside terms give a difference of squares.',
                'மூன்று மூலங்களின் பெருக்கலைப் பயன்படுத்துக. வெளி உறுப்புகள் வர்க்கங்களின் வித்தியாசத்தைத் தரும்.',
                r'\sum_3=-\dfrac DA|'+(
                r'\sum_3=-24|2(2-d)(2+d)=-24|2(4-d^2)=-24|4-d^2=-12|d^2=16|d=\pm4' if example else
                r'\sum_3=-\dfrac{-16}9|\sum_3=\dfrac{16}9|(a-d)a(a+d)=\dfrac{16}9|a(a^2-d^2)=\dfrac{16}9|'
                r'\dfrac43(\dfrac{16}9-d^2)=\dfrac{16}9|\dfrac{16}9-d^2=\dfrac43|d^2=\dfrac{16}9-\dfrac{12}9|d^2=\dfrac49|d=\pm\dfrac23'))
    order = b('Changing the sign of the difference reverses the same progression.',
              'வித்தியாசத்தின் குறியை மாற்றினால் அதே தொடர் எதிர் வரிசையில் கிடைக்கும்.',
              r'(2-4,2,2+4)=(-2,2,6)' if example else r'(\dfrac43-\dfrac23,\dfrac43,\dfrac43+\dfrac23)=(\dfrac23,\dfrac43,2)')
    why = b('Check consecutive differences.', 'அடுத்தடுத்த வித்தியாசங்களைச் சரிபார்க்க.',
            r'2-(-2)=4|6-2=4|P(x)=(x+2)(x-2)(x-6)' if example else
            r'\dfrac43-\dfrac23=\dfrac23|2-\dfrac43=\dfrac23')
    quotient = ([*division(2,[1,-6,-4,24],'x^2-4x-12'),
                 work('(x-2)(x^2-4x-12)=0|(x-2)(x^2-6x+2x-12)=0|(x-2)[x(x-6)+2(x-6)]=0|(x-2)(x+2)(x-6)=0'),
                 solve('x-2=0|x=2|x+2=0|x=-2|x-6=0|x=6')] if example else [
                 *division('4/3',[9,-36,44,-16],'9x^2-24x+12'),
                 work(r'(x-\dfrac43)(9x^2-24x+12)=0|(x-\dfrac43)(9x^2-18x-6x+12)=0|'
                      r'(x-\dfrac43)[9x(x-2)-6(x-2)]=0|(x-\dfrac43)(x-2)(9x-6)=0'),
                 solve(r'x-\dfrac43=0|x=\dfrac43|x-2=0|x=2|9x-6=0|9x=6|x=\dfrac69|x=\dfrac23')])
    return [method(plan,[total, product, order],why), method(plan,[total,*quotient],why)]


def geometric():
    plan = b('Since the roots are in G.P., let us consider the roots as «\\dfrac ar,a,ar». Divide and multiply the middle term «a» by the nonzero common ratio «r».',
             'பெருக்குத்தொடர் முறையில் மூலங்கள் «\\dfrac ar,a,ar» என்க. நடு உறுப்பு «a» ஐப் பூச்சியமற்ற பொது விகிதம் «r» ஆல் வகுத்தும் பெருக்கியும் மற்ற உறுப்புகளைப் பெறுக.',
             r'P(x)=3x^3-26x^2+52x-24|r\ne0')
    why = b('Both successive ratios are three.', 'அடுத்தடுத்த இரு விகிதங்களும் மூன்று.',
            r'\dfrac{2}{\frac23}=3|\dfrac62=3')
    return [
        method(plan, [
            b('Use the sum of roots and the sum of pair products.', 'மூலங்களின் கூடுதலையும் இரண்டிரண்டின் பெருக்கல்களின் கூடுதலையும் பயன்படுத்துக.',
              r'\sum_1=-\dfrac BA|\sum_1=-\dfrac{-26}3|\sum_1=\dfrac{26}3\ne0|\sum_2=\dfrac CA|\sum_2=\dfrac{52}3|'
              r'\dfrac ar+a+ar=\dfrac{26}3|a(\dfrac1r+1+r)=\dfrac{26}3\quad(1)|'
              r'(\dfrac ar)a+a(ar)+(ar)(\dfrac ar)=\dfrac{52}3|\dfrac{a^2}r+a^2r+a^2=\dfrac{52}3|a^2(\dfrac1r+1+r)=\dfrac{52}3\quad(2)'),
            b('Divide (2) by (1). The first sum is nonzero, so both common factors can be cancelled.',
              '(2) ஐ (1) ஆல் வகுக்க. முதல் கூடுதல் பூச்சியமல்ல என்பதால் இரு பொதுக் காரணிகளையும் நீக்கலாம்.',
              r'\dfrac{a^2(\frac1r+1+r)}{a(\frac1r+1+r)}=\dfrac{\frac{52}3}{\frac{26}3}|'
              r'\dfrac{a^2}a=\dfrac{52}3\times\dfrac3{26}|a=\dfrac{52}3\times\dfrac3{26}|a=2'),
            b('Return to (1), clear the denominators and split the linear term.',
              '(1) இல் பிரதியிட்டு பகுதிகளை நீக்கி நேரியல் உறுப்பைப் பிரிக்க.',
              r'2(\dfrac1r+1+r)=\dfrac{26}3|\dfrac1r+1+r=\dfrac{13}3|\dfrac1r+r=\dfrac{10}3|3+3r^2=10r|'
              r'3r^2-10r+3=0|3r^2-9r-r+3=0|3r(r-3)-(r-3)=0|(3r-1)(r-3)=0'),
            solve(r'3r-1=0|3r=1|r=\dfrac13|r-3=0|r=3'),
            b('The reciprocal ratio reverses the order.', 'தலைகீழ் விகிதம் வரிசையை மாற்றுகிறது.',
              r'r=3:\quad(\dfrac23,2,2\cdot3)|r=\dfrac13:\quad(6,2,\dfrac23)')],why),
        method(plan, [
            b('The ratio cancels from the product.', 'பெருக்கலில் பொது விகிதம் நீங்கும்.',
              r'\sum_3=-\dfrac DA|\sum_3=-\dfrac{-24}3|\sum_3=\dfrac{24}3|\sum_3=8|(\dfrac ar)a(ar)=8|a^3=8'),
            b('Test the real candidate. The cube equation has other complex solutions, so factor the entire cubic to establish all its roots.',
              'மெய் மதிப்பைச் சோதிக்க. கனச் சமன்பாட்டிற்கு வேறு கலப்பெண் தீர்வுகளும் இருப்பதால் எல்லா மூலங்களையும் காண முழுக் கோவையைக் காரணிப்படுத்துக.',
              r'P(2)=3(2)^3-26(2)^2+52(2)-24|P(2)=24-104+104-24|P(2)=0'),
            *division(2,[3,-26,52,-24],'3x^2-20x+12'),
            work('(x-2)(3x^2-20x+12)=0|(x-2)(3x^2-18x-2x+12)=0|(x-2)[3x(x-6)-2(x-6)]=0|(x-2)(3x-2)(x-6)=0'),
            solve(r'x-2=0|x=2|3x-2=0|3x=2|x=\dfrac23|x-6=0|x=6')],why)]


def parameter():
    plan = b(r'Let the roots be «\alpha,\beta,\gamma». The first is twice the sum of the other two.',
             r'மூலங்கள் «\alpha,\beta,\gamma» என்க. முதல் மூலம் மற்ற இரண்டின் கூடுதலைப் போல் இருமடங்கு.',
             r'P(x)=2x^3-6x^2+3x+k|\alpha=2(\beta+\gamma)')
    total = r'\sum_1=-\dfrac BA|\sum_1=-\dfrac{-6}2|\sum_1=3|\alpha+\beta+\gamma=3'
    steps = r'\dfrac{2\pm\sqrt{4+8}}4|\dfrac{2\pm\sqrt{12}}4|\dfrac{2\pm2\sqrt3}4|\dfrac{1\pm\sqrt3}2'
    why = b('The pair sums to one, so twice its sum gives the first root.',
            'இணையின் கூடுதல் ஒன்று. அதன் இருமடங்கு முதல் மூலத்தைத் தரும்.',
            r'\dfrac{1+\sqrt3}2+\dfrac{1-\sqrt3}2=1|2(1)=2')
    return [
        method(plan, [
            b('Use (1) to replace the pair in the total sum.', 'முழுக் கூடுதலில் இணைக்குப் பதிலாக (1) ஐப் பயன்படுத்துக.',
              r'\beta+\gamma=\dfrac\alpha2\quad(1)|'+total+r'|\alpha+\dfrac\alpha2=3|\dfrac{3\alpha}2=3|3\alpha=6|\alpha=2'),
            *division(2,[2,-6,3,'k'],'2x^2-2x-1'),
            b('The remainder must vanish because two is a root.', 'இரண்டு ஒரு மூலம் என்பதால் மீதி பூச்சியமாக வேண்டும்.',
              'k-2=0|k=2|2x^3-6x^2+3x+2=0|(x-2)(2x^2-2x-1)=0'),
            solve('x-2=0|x=2|2x^2-2x-1=0'),formula(2,-2,-1,steps)], why),
        method(plan, [
            work(total+r'|2(\beta+\gamma)+\beta+\gamma=3|3(\beta+\gamma)=3|\beta+\gamma=1|\alpha=2(1)|\alpha=2'),
            b('Use the pair products to isolate the unknown product.', 'இரண்டிரண்டு மூலங்களின் பெருக்கல்களிலிருந்து தேவையான பெருக்கலைத் தனியாக்குக.',
              r'\sum_2=\dfrac CA|\sum_2=\dfrac32|\alpha\beta+\beta\gamma+\gamma\alpha=\dfrac32|'
              r'2\beta+\beta\gamma+2\gamma=\dfrac32|2(\beta+\gamma)+\beta\gamma=\dfrac32|2(1)+\beta\gamma=\dfrac32|'
              r'\beta\gamma=\dfrac32-2|\beta\gamma=-\dfrac12'),
            work(r'\gamma=1-\beta|\beta(1-\beta)=-\dfrac12|\beta-\beta^2=-\dfrac12|\beta^2-\beta-\dfrac12=0|2\beta^2-2\beta-1=0'),
            formula(2,-2,-1,steps,r'\beta'),
            *[b('The sum fixes the other sign.', 'கூடுதல் மற்ற குறியைத் தீர்மானிக்கிறது.',
                rf'\beta=\dfrac{{1{p}\sqrt3}}2|\gamma=1-\beta|\gamma=1-\dfrac{{1{p}\sqrt3}}2|'
                rf'\gamma=\dfrac{{2-1{m}\sqrt3}}2|\gamma=\dfrac{{1{m}\sqrt3}}2') for p,m in [('+','-'),('-','+')]],
            b('Recover the constant using the product.', 'பெருக்கலிலிருந்து மாறிலியைக் காண்க.',
              r'\sum_3=-\dfrac k2|\alpha\beta\gamma=-\dfrac k2|2(-\dfrac12)=-\dfrac k2|-1=-\dfrac k2|k=2')], why)]


def six(example=False):
    if example:
        given, forced = ('2+i',r'3-\sqrt2'), ('2-i',r'3+\sqrt2')
        factors = '(x^2-4x+5)(x^2-6x+7)'
        quartic = 'x^4-10x^3+36x^2-58x+35'
        remainder = r'\begin{aligned}P-x^2Q&=-3x^5+26x^4-68x^3\\&\quad+30x^2+127x-140\end{aligned}'
        quotient = 'x^2-3x-4'
        known = r'(2+i)+(2-i)=4|(3-\sqrt2)+(3+\sqrt2)=6|(2+i)(2-i)=5|(3-\sqrt2)(3+\sqrt2)=7'
        total = r'\sum_1=-\dfrac{-13}1|\sum_1=13|4+6+\alpha_5+\alpha_6=13|\alpha_5+\alpha_6=3'
        product = r'\sum_6=-140|5(7)\alpha_5\alpha_6=-140|\alpha_5\alpha_6=\dfrac{-140}{35}|\alpha_5\alpha_6=-4'
        finish = [work('x^2-3x-4=0|x^2-4x+x-4=0|x(x-4)+(x-4)=0|(x-4)(x+1)=0'),
                  solve(r'x-4=0|x=4|x+1=0|x=-1|\alpha_5=4|\alpha_6=-1')]
        expansion = r'\begin{aligned}Q(x)(x^2-3x-4)&=x^6-13x^5+62x^4\\&\quad-126x^3+65x^2\\&\quad+127x-140\end{aligned}'
    else:
        given, forced = ('1+2i',r'\sqrt3'), ('1-2i',r'-\sqrt3')
        factors = '(x^2-2x+5)(x^2-3)'
        quartic = 'x^4-2x^3+2x^2+6x-15'
        remainder = r'\begin{aligned}P-x^2Q&=-x^5-7x^4+16x^3\\&\quad-24x^2-39x+135\end{aligned}'
        quotient = 'x^2-x-9'
        known = r'(1+2i)+(1-2i)=2|\sqrt3-\sqrt3=0|(1+2i)(1-2i)=1^2+2^2|1^2+2^2=5|(\sqrt3)(-\sqrt3)=-3'
        total = (r'\sum_1=-\dfrac{-3}1|\sum_1=3|\alpha_1+\alpha_2+\alpha_3+\alpha_4+\alpha_5+\alpha_6=3|'
                 r'\begin{aligned}&(1+2i)+\sqrt3+(1-2i)\\&\quad-\sqrt3+\alpha_5+\alpha_6=3\end{aligned}|'
                 r'2+\alpha_5+\alpha_6=3|\alpha_5+\alpha_6=1')
        product = (r'\sum_6=\dfrac{135}1|\sum_6=135|\alpha_1\alpha_2\alpha_3\alpha_4\alpha_5\alpha_6=135|'
                   r'(1+2i)(1-2i)(\sqrt3)(-\sqrt3)\alpha_5\alpha_6=135|'
                   r'(1^2+2^2)(-3)\alpha_5\alpha_6=135|5(-3)\alpha_5\alpha_6=135|-15\alpha_5\alpha_6=135|'
                   r'\alpha_5\alpha_6=\dfrac{135}{-15}|\alpha_5\alpha_6=-9')
        finish = [work('x^2-x-9=0'),formula(1,-1,-9,r'\dfrac{1\pm\sqrt{1+36}}2|\dfrac{1\pm\sqrt{37}}2'),
                  work(r'\alpha_5=\dfrac{1+\sqrt{37}}2|\alpha_6=\dfrac{1-\sqrt{37}}2')]
        expansion = r'\begin{aligned}Q(x)(x^2-x-9)&=x^6-3x^5-5x^4\\&\quad+22x^3-39x^2\\&\quad-39x+135\end{aligned}'
    plan = b('Call the given polynomial «P». Degree six gives six complex zeros counting multiplicities. Name the given two first.',
             'கொடுத்த கோவை «P» என்க. படி ஆறு என்பதால் மடங்கெண்ணுடன் ஆறு கலப்பெண் பூச்சியங்கள் உண்டு. கொடுத்த இரண்டை முதலில் எழுதுக.',
             rf'\alpha_1,\alpha_2,\alpha_3,\alpha_4,\alpha_5,\alpha_6|\alpha_1={given[0]}|\alpha_2={given[1]}')
    pairs = b('Real coefficients force the complex conjugate. Rational coefficients also force the algebraic conjugate of this quadratic surd.',
              'மெய்க் கெழுக்களால் இணை கலப்பெண்ணும், விகிதமுறு கெழுக்களால் இந்த இருபடி மூலத்தின் இயற்கணித இணையும் பூச்சியங்களாகும்.',
              rf'\alpha_3={forced[0]}|\alpha_4={forced[1]}|'+known)
    check = b('Multiply all three quadratic factors. Collecting like powers recovers every coefficient.',
              'மூன்று இருபடிக் காரணிகளையும் பெருக்கி ஒத்த அடுக்குகளைச் சேர்த்தால் எல்லாக் கெழுக்களும் கிடைக்கும்.',
              'Q(x)='+factors+'|Q(x)='+quartic+'|'+expansion)
    return [
        method(plan,[pairs,
                     b('Form one quadratic per pair from its sum and product. Multiply them to obtain the divisor.',
                       'ஒவ்வொரு இணையின் கூடுதல், பெருக்கல் கொண்டு இருபடிக் காரணி அமைக்க. பெருக்கி வகுத்தியைப் பெறுக.',
                       r'x^2-(u+v)x+uv|Q(x)='+factors+'|Q(x)='+quartic),
                     b('Cancel the leading term at each subtraction. The last multiple leaves zero remainder.',
                       'ஒவ்வொரு கழித்தலிலும் முதன்மை உறுப்பை நீக்குக. இறுதியில் மீதி பூச்சியம்.',
                       remainder+'|'+('P-x^2Q+3xQ=-4Q' if example else 'P-x^2Q+xQ=-9Q')+'|P=Q('+quotient+')'),
                     *finish],check),
        method(plan,[pairs,b('Subtract the four known zeros from the total.', 'மொத்தக் கூடுதலிலிருந்து தெரிந்த நான்கைக் கழிக்க.',total),
                     b('Degree six is even. Use the constant with its own sign and divide by the nonzero known product.',
                       'படி ஆறு இரட்டையெண். மாறிலியின் குறியை மாற்றாமல் பூச்சியமற்ற தெரிந்த பெருக்கலால் வகுக்க.',product),
                     b('Only two zeros remain. Use their sum and product.',
                       'இரு பூச்சியங்களே மீதம். அவற்றின் கூடுதல், பெருக்கலைப் பயன்படுத்துக.',
                       r'x^2-(\alpha_5+\alpha_6)x+\alpha_5\alpha_6=0|'+('x^2-(3)x+(-4)=0' if example else 'x^2-(1)x+(-9)=0')),
                     *finish],check)]


def coefficient_test(root, coeffs, intro, sums, evaluation, quotient, factoring, linear, check):
    if root == 1:
        plan = b('At one every power is one. The signed coefficient sum therefore tests this root.',
                 'ஒன்றைப் பிரதியிட்டால் ஒவ்வோர் அடுக்கும் ஒன்று. எனவே குறியுடன் கெழுக்களைக் கூட்டி இம்மூலத்தைச் சோதிக்கலாம்.',intro+'|'+sums)
    elif root == -1:
        plan = b('Add the signed odd-power coefficients, then the even ones. The constant multiplies «x^0». At «-1» only odd powers reverse sign, so equal sums cancel.',
                 'முதலில் ஒற்றை, பின் இரட்டை அடுக்குக் கெழுக்களைக் குறியுடன் கூட்டுக. மாறிலி «x^0» இன் கெழு. «-1» இல் ஒற்றை அடுக்குகள் மட்டும் குறி மாறுவதால் சமக் கூடுதல்கள் நீங்கும்.',intro+'|'+sums)
    else:
        plan = b('By the rational root theorem an integer root must divide the constant. Two is a candidate. Test it first.',
                 'விகிதமுறு மூலத் தேற்றப்படி முழு எண் மூலம் மாறிலியை வகுக்கும். இரண்டைச் சோதிக்கலாம்.',intro)
    return method(plan,[b('Verify by substitution.', 'பிரதியிட்டுச் சரிபார்க்க.',evaluation),
                        *division(root,coeffs,quotient),
                        b('Split the middle term of the quotient. Group the common factors.',
                          'ஈவின் நடு உறுப்பைப் பிரித்து பொதுக் காரணிகளைத் தொகுக்க.',factoring),
                        solve(linear)],
                  b('Multiply back to check the signs and leading coefficient.',
                    'மீண்டும் பெருக்கிக் குறிகளையும் முதன்மைக் கெழுவையும் சரிபார்க்க.',check))


def even(example=False):
    a, c, n = (4,5,9) if example else (5,9,14)
    return method(
        b('Both even powers are powers of the square. One substitution gives a quadratic.',
          'இரு இரட்டை அடுக்குகளும் வர்க்கத்தின் அடுக்குகள். ஒரு பிரதியீட்டில் இருபடிச் சமன்பாடு கிடைக்கும்.',
          f'x^4-{n}x^2+{a*c}=0|y=x^2|x^4=y^2'),
        [work(f'y^2-{n}y+{a*c}=0|y^2-{a}y-{c}y+{a*c}=0|y(y-{a})-{c}(y-{a})=0|(y-{a})(y-{c})=0'),
         solve(f'y-{a}=0|y={a}|y-{c}=0|y={c}'),
         *[b('Return to the square. Both signs work.', 'வர்க்கத்திற்குத் திரும்புக. இரு குறிகளும் பொருந்தும்.',
             rf'y={v}|x^2={v}|x=\pm\sqrt{v}'+({4:r'|x=\pm2',9:r'|x=\pm3'}.get(v,''))) for v in (a,c)]],
        b('Direct factorization gives the same four roots.', 'நேரடிக் காரணிப்படுத்தலிலும் அதே நான்கு மூலங்கள் கிடைக்கும்.',
          f'(x^2-{a})(x^2-{c})=0'))


def regroup(coefficients, pairs, common, reduced, factors, branches, verify):
    plan = b('Expanding all four factors gives a quartic. Instead compare the quadratic and linear coefficients of each pair. If both match or are proportional, one expression will reduce the degree. The constants can differ.',
             'நான்கு காரணிகளையும் விரித்தால் நாற்படி கிடைக்கும். ஒவ்வொரு இணையின் இருபடி, நேரியல் கெழுக்களை ஒப்பிடுக. அவை சமமாகவோ ஒரே விகிதத்திலோ இருந்தால் ஒரு பிரதியீட்டால் படி குறையும். மாறிலிகள் வேறாக இருக்கலாம்.',
             r'(ax+b)(cx+d)=acx^2+(ad+bc)x+bd')
    return method(plan,[
        b('Reorder and expand the two pairs separately.', 'வரிசையை மாற்றி ஒவ்வொரு இணையையும் தனியே விரிக்க.',pairs),
        b('Compare the coefficient pairs in order. This identifies the common part before substitution.',
          'கெழு இணைகளை வரிசையாக ஒப்பிடுக. இதனால் பிரதியீட்டுக்கு முன்பே பொதுப் பகுதி தெரியும்.',coefficients),
        b('Name that part «y». Expand the quadratic and group the split middle term.',
          'அப்பகுதியை «y» என்க. இருபடியை விரித்து நடு உறுப்பைப் பிரித்துத் தொகுக்க.', 'y='+common+'|'+reduced),
        solve(factors), *branches],
        b('Check both values in the original paired product.', 'முதல் இணைப் பெருக்கலில் இரு மதிப்புகளையும் சரிபார்க்க.',verify))


def branch(rows):
    return b('Substitute this value back into the common expression.', 'இந்த மதிப்பைப் பொதுக் கோவையில் மீண்டும் பிரதியிடுக.',rows)


def quartics():
    def match(a, b):
        return rf'(A_1,B_1)=({a},{b})|(A_2,B_2)=({a},{b})'

    first = regroup(match(1,-1),
        '(x-5)(x+4)(x-7)(x+6)=504|(x-5)(x+4)=x^2+4x-5x-20|(x-5)(x+4)=x^2-x-20|'
        '(x-7)(x+6)=x^2+6x-7x-42|(x-7)(x+6)=x^2-x-42|(x^2-x-20)(x^2-x-42)=504',
        'x^2-x','(y-20)(y-42)=504|y^2-62y+840=504|y^2-62y+336=0|y^2-6y-56y+336=0|y(y-6)-56(y-6)=0|(y-6)(y-56)=0',
        'y-6=0|y=6|y-56=0|y=56',
        [branch('x^2-x=6|x^2-x-6=0|x^2-3x+2x-6=0|x(x-3)+2(x-3)=0|(x-3)(x+2)=0'),
         solve('x-3=0|x=3|x+2=0|x=-2'),
         branch('x^2-x=56|x^2-x-56=0|x^2-8x+7x-56=0|x(x-8)+7(x-8)=0|(x-8)(x+7)=0'),
         solve('x-8=0|x=8|x+7=0|x=-7')],r'(-14)(-36)=504|36\cdot14=504')
    pairs = ('(x-4)(x-2)(x-7)(x+1)=16|(x-4)(x-2)=x^2-2x-4x+8|(x-4)(x-2)=x^2-6x+8|'
             '(x-7)(x+1)=x^2+x-7x-7|(x-7)(x+1)=x^2-6x-7|(x^2-6x+8)(x^2-6x-7)=16')
    repeated = b('The squared factor gives a double root. There are three distinct solutions and four roots counting multiplicity.',
                 'வர்க்கக் காரணியால் இரட்டை மூலம் கிடைக்கும். வெவ்வேறு தீர்வுகள் மூன்று. மடங்கெண்ணுடன் மூலங்கள் நான்கு.', '(x-3)^2=0|x-3=0|x=3')
    second = regroup(match(1,-6),pairs,'x^2-6x',
        '(y+8)(y-7)=16|y^2+y-56=16|y^2+y-72=0|y^2+9y-8y-72=0|y(y+9)-8(y+9)=0|(y+9)(y-8)=0',
        'y+9=0|y=-9|y-8=0|y=8',
        [branch('x^2-6x=-9|x^2-6x+9=0'),repeated,branch('x^2-6x=8|x^2-6x-8=0'),
         formula(1,-6,-8,r'\dfrac{6\pm\sqrt{36+32}}2|\dfrac{6\pm\sqrt{68}}2|\dfrac{6\pm2\sqrt{17}}2|3\pm\sqrt{17}')],
        r'(-1)(-16)=16|16\cdot1=16')
    centred = regroup(match(1,-6),pairs+'|x^2-6x=(x-3)^2-9','(x-3)^2',
        '(y-1)(y-16)=16|y^2-17y+16=16|y^2-17y=0|y(y-17)=0','y=0|y-17=0|y=17',
        [repeated,branch(r'(x-3)^2=17|x-3=\pm\sqrt{17}|x=3\pm\sqrt{17}')],r'(-1)(-16)=16|16\cdot1=16')
    third = regroup('(A_1,B_1)=(4,4)|(A_2,B_2)=(1,1)|(4,4)=4(1,1)',
        '(2x-1)(2x+3)(x+3)(x-2)+20=0|(2x-1)(2x+3)=4x^2+6x-2x-3|(2x-1)(2x+3)=4x^2+4x-3|'
        '(2x-1)(2x+3)=4(x^2+x)-3|(x+3)(x-2)=x^2-2x+3x-6|(x+3)(x-2)=x^2+x-6',
        'x^2+x','(4y-3)(y-6)+20=0|4y^2-24y-3y+18+20=0|4y^2-27y+38=0|4y^2-8y-19y+38=0|4y(y-2)-19(y-2)=0|(y-2)(4y-19)=0',
        r'y-2=0|y=2|4y-19=0|4y=19|y=\dfrac{19}4',
        [branch('x^2+x=2|x^2+x-2=0|x^2+2x-x-2=0|x(x+2)-(x+2)=0|(x-1)(x+2)=0'),
         solve('x-1=0|x=1|x+2=0|x=-2'),branch(r'x^2+x=\dfrac{19}4|4x^2+4x=19|4x^2+4x-19=0'),
         formula(4,4,-19,r'\dfrac{-4\pm\sqrt{16+304}}8|\dfrac{-4\pm\sqrt{320}}8|\dfrac{-4\pm8\sqrt5}8|\dfrac{-1\pm2\sqrt5}2'),
         b('Completing the square gives the same pair.', 'வர்க்க நிரப்பியாலும் அதே இணை கிடைக்கும்.',
           r'4x^2+4x+1=20|(2x+1)^2=20|2x+1=\pm2\sqrt5|x=\dfrac{-1\pm2\sqrt5}2')],
        r'5(-4)+20=0|16(-\dfrac54)+20=0')
    ex23 = regroup(match(1,-5),
        '(x-2)(x-3)(x-7)(x+2)+19=0|(x-2)(x-3)=x^2-3x-2x+6|(x-2)(x-3)=x^2-5x+6|'
        '(x-7)(x+2)=x^2+2x-7x-14|(x-7)(x+2)=x^2-5x-14',
        'x^2-5x','(y+6)(y-14)+19=0|y^2-14y+6y-84+19=0|y^2-8y-65=0|y^2-13y+5y-65=0|y(y-13)+5(y-13)=0|(y-13)(y+5)=0',
        'y-13=0|y=13|y+5=0|y=-5',
        [branch('x^2-5x=13|x^2-5x-13=0'),formula(1,-5,-13,r'\dfrac{5\pm\sqrt{25+52}}2|\dfrac{5\pm\sqrt{77}}2'),
         branch('x^2-5x=-5|x^2-5x+5=0'),formula(1,-5,5,r'\dfrac{5\pm\sqrt{25-20}}2|\dfrac{5\pm\sqrt5}2')],
        '19(-1)+19=0|1(-19)+19=0')
    ex24 = regroup(match(6,-13),
        '(2x-3)(3x-2)(6x-1)(x-2)-5=0|(2x-3)(3x-2)=6x^2-4x-9x+6|(2x-3)(3x-2)=6x^2-13x+6|'
        '(6x-1)(x-2)=6x^2-12x-x+2|(6x-1)(x-2)=6x^2-13x+2',
        '6x^2-13x','(y+6)(y+2)-5=0|y^2+8y+12-5=0|y^2+8y+7=0|y^2+y+7y+7=0|y(y+1)+7(y+1)=0|(y+1)(y+7)=0',
        'y+1=0|y=-1|y+7=0|y=-7',
        [branch('6x^2-13x=-1|6x^2-13x+1=0'),formula(6,-13,1,r'\dfrac{13\pm\sqrt{169-24}}{12}|\dfrac{13\pm\sqrt{145}}{12}'),
         branch('6x^2-13x=-7|6x^2-13x+7=0|6x^2-6x-7x+7=0|6x(x-1)-7(x-1)=0|(x-1)(6x-7)=0'),
         solve(r'x-1=0|x=1|6x-7=0|6x=7|x=\dfrac76')],r'5\cdot1-5=0|(-1)(-5)-5=0')
    return {'ex3.4-q1-i':[first], 'ex3.4-q1-ii':[second,centred], 'ex3.4-q2':[third],
            'example-3.23':[ex23], 'example-3.24':[ex24]}


def transfer():
    # The palindromic quartic has a known nonzero pair. Retain both earlier alternatives.
    plan = b('The constant is nonzero. The coefficients read the same backwards, so a nonzero root and its reciprocal occur together.',
             'மாறிலி பூச்சியமல்ல. கெழுக்கள் எதிர் வரிசையிலும் மாறாததால் பூச்சியமற்ற மூலமும் அதன் தலைகீழும் ஒன்றாக வரும்.',
             r'P(0)=6|x^4P(\dfrac1x)=P(x)|\alpha=\dfrac13|\beta=3')
    why = b('Both pairs have product one.', 'இரு இணைகளின் பெருக்கலும் ஒன்று.',
            r'\dfrac13(3)=1|(-2)(-\dfrac12)=1')
    finish = [work('2x^2+5x+2=0|2x^2+4x+x+2=0|2x(x+2)+(x+2)=0|(2x+1)(x+2)=0'),
              solve(r'2x+1=0|2x=-1|x=-\dfrac12|x+2=0|x=-2')]
    division_method = method(plan, [
        b('Multiply the known factors and divide. Cancel each leading term by subtraction.',
          'தெரிந்த காரணிகளைப் பெருக்கி வகுக்க. ஒவ்வொரு முதன்மை உறுப்பையும் கழித்து நீக்குக.',
          r'D=(3x-1)(x-3)|D=3x^2-10x+3|R=P-2x^2D|R=15x^3-44x^2-5x+6|'
          r'R-5xD=6x^2-20x+6|R-5xD=2D|R-5xD-2D=0|P=D(2x^2+5x+2)'), *finish], why)
    sums = method(plan, [
        b(r'Find the sum and product of the remaining roots «u,v». Divide only by the nonzero known product.',
          r'எஞ்சிய மூலங்கள் «u,v» என்க. அவற்றின் கூடுதல், பெருக்கல் காண்க. பூச்சியமற்ற தெரிந்த பெருக்கலால் மட்டுமே வகுக்க.',
          r'\sum_1=-\dfrac{-5}6|\sum_1=\dfrac56|u+v=\dfrac56-\dfrac13-3|u+v=-\dfrac52|'
          r'\sum_4=\dfrac66|\sum_4=1|uv=\dfrac1{(\frac13)(3)}|uv=1|x^2-(u+v)x+uv=0|x^2+\dfrac52x+1=0'), *finish], why)
    real = signs('k',-6,6,'x^2-kx+9=0',r'\Delta=(-k)^2-4(1)(9)|\Delta=k^2-36|\Delta=(k+6)(k-6)',
                 1,'-k',9,r'k=-6:\ (x+3)^2=0|x=-3|k=6:\ (x-3)^2=0|x=3')
    real['steps'].insert(0,b('First separate the zero root of the cubic. Three real roots have a real sum, so the parameter must indeed be real.',
                             'முதலில் முப்படியில் பூச்சிய மூலத்தைப் பிரிக்க. மூன்று மெய் மூலங்களின் கூடுதல் மெய்யெண் என்பதால் அளபுருவும் மெய்யெண்.',
                             r'x^3-kx^2+9x=0|x(x^2-kx+9)=0|x=0\quad\lor\quad x^2-kx+9=0|\sum_1=k'))
    real['why'] = b('Count the double root twice at each endpoint. Together with zero we have three real roots exactly in the two closed outer ranges.',
                    'ஒவ்வொரு முனையிலும் இரட்டை மூலத்தை இருமுறை எண்ணுக. பூச்சியத்துடன் மூன்று மெய் மூலங்கள் வெளிப்புற இடைவெளிகளில் முனைகள் உட்படக் கிடைக்கும்.',
                    r'k\le-6\quad\lor\quad k\ge6|\lvert k\rvert\ge6')
    return {
        'ex3.5-q7':reciprocal.known(division, [division_method, sums]),
        'ex3.5-q3':reciprocal.powers(),
        'ex3.5-q4':reciprocal.radicals(),
        'ex3.5-q5-i':[reciprocal.symmetric()],
        'ex3.5-q5-ii':reciprocal.opposite(division),
        'ex3.5-q6':[reciprocal.exponential()],
        'example-3.6':[reciprocal.squared_roots()],
        'example-3.28':[reciprocal.symmetric(True)],
        'example-3.27':[method(
            b('For odd degree the reversed coefficients agree in Type I and are opposites in Type II. Substitution forces a root at minus one in Type I and at one in Type II. Here the coefficients agree.',
              'ஒற்றைப் படியில் எதிரெதிர்க் கெழுக்கள் முதல் வகையில் சமம். இரண்டாம் வகையில் அவை எதிர்மதிப்புகள். பிரதியிட்டால் முதல் வகையில் எதிர் ஒன்றும் இரண்டாம் வகையில் ஒன்றும் மூலமாகும். இங்கு கெழுக்கள் சமம்.',
              'P(x)=7x^3-43x^2-43x+7|P(-1)=-7-43+43+7|P(-1)=0'),
            [*division(-1,[7,-43,-43,7],'7x^2-50x+7'),
             solve(r'7x^2-50x+7=0|(7x-1)(x-7)=0|x=\dfrac17\quad\lor\quad x=7')],
            b('The remaining roots are reciprocals.', 'எஞ்சிய மூலங்கள் ஒன்றுக்கொன்று தலைகீழிகள்.',r'7\cdot\dfrac17=1'))],
        **guru_signs.routes(),
        'ex3.7-q6':[real],
        'example-3.9':[method(
            b('A rational polynomial vanishing at this quadratic surd also vanishes at its conjugate, since the sign change fixes rational numbers.',
              'மூலக்குறியின் குறி மாற்றத்தால் விகிதமுறு எண்கள் மாறா. எனவே இந்த இருபடி மூலத்தின் இணையும் விகிதமுறு கோவையின் மூலமாகும்.',
              r'\alpha=2-\sqrt3|\beta=2+\sqrt3'),
            [work(r'\sum_1=\alpha+\beta|\sum_1=2-\sqrt3+2+\sqrt3|\sum_1=4|\sum_2=\alpha\beta|'
                  r'\sum_2=(2-\sqrt3)(2+\sqrt3)|\sum_2=4-3|\sum_2=1|x^2-\sum_1 x+\sum_2=0|x^2-4x+1=0')],
            b('A rational linear equation has a rational root. This quadratic has the two required distinct roots and hence minimum degree.',
              'விகிதமுறு நேரியல் சமன்பாட்டின் மூலம் விகிதமுறு எண். இந்த இருபடி தேவையான இரு வெவ்வேறு மூலங்களைக் கொண்டதால் இதுவே குறைந்தபட்சப் படி.',
              r'(x-2+\sqrt3)(x-2-\sqrt3)=(x-2)^2-3'))],
        'example-3.13':[method(
            b('For rational parameters the leading coefficient remains one. Complete the square in the constant term.',
              'விகிதமுறு அளபுருக்களுக்கு முதன்மைக் கெழு ஒன்றாகவே இருக்கும். மாறிலியில் வர்க்கம் அமைக்க.',
              r'x^2-2px+p^2-(q-r)^2=0'),
            [work(r'\Delta=b^2-4ac|\Delta=(-2p)^2-4[p^2-(q-r)^2]|\Delta=4(q-r)^2'),
             b('On either side of «q=r» the square is positive. At equality the roots coincide. The principal radical uses the absolute value.',
               '«q=r» இன் இருபுறமும் வர்க்கம் மிகை. சமமாகும்போது இரு மூலங்களும் சமம். முதன்மை வர்க்கமூலத்திற்கு தனிமதிப்பைப் பயன்படுத்துக.',
               r'\sqrt\Delta=2\lvert q-r\rvert|x=\dfrac{2p\pm2\lvert q-r\rvert}2|x=p\pm(q-r)')],
            b('Both choices are rational, including the repeated root when «q=r».',
              '«q=r» எனும் இரட்டை மூலம் உட்பட இரு மதிப்புகளும் விகிதமுறு எண்கள்.'))]}


def label_axes(directory):
    # Annotate the verified curves in the full reader only. Preserve their geometry.
    graph = directory / 'descartes-parabolas.svg'
    ticks = """  <path stroke="#526071" fill="none" d="M86 112v6 M212 112v6 M254 112v6 M41 37h6 M86 300v6 M128 300v6 M170 300v6 M212 300v6 M254 300v6 M41 207h6"/>
  <g font-family="sans-serif" font-size="14" fill="#253041" text-anchor="middle">
    <text x="30" y="42">6</text><text x="86" y="133">1</text><text x="254" y="133">5</text>
    <text x="27" y="212">16</text><text x="86" y="322">1</text><text x="254" y="322">5</text>
  </g>
"""
    source = graph.read_text()
    if ticks not in source:
        graph.write_text(source.replace('</svg>', ticks+'</svg>'))


def attach(rows):
    exams = reciprocal.exam_scripts()
    groups = {
        'ex3.2-q1':[signs('k',0,8,'2x^2+kx+k=0',
            r'\Delta=k^2-4(2)(k)|\Delta=k^2-8k|\Delta=k(k-8)',2,'k','k',
            r'k=0:\ x=0|k=8:\ x=-\dfrac84|x=-2')],
        'ex3.2-q2':conjugates(2,r'\sqrt3',3),
        'ex3.2-q3':conjugates(3,2,4),
        'ex3.2-q4':surds(),
        'ex3.2-q5':[parabola()],
        'example-3.7':[signs('p',-1,2,'4x^2+4px+p+2=0',
            r'\Delta=(4p)^2-4(4)(p+2)|\Delta=16p^2-16p-32|\Delta=16(p-2)(p+1)',4,'4p','p+2',
            r'p=-1:\ x=\dfrac12|p=2:\ x=-1')],
        'example-3.8':conjugates(2,r'\sqrt3',3,True),
        'example-3.12':[signs('k',1,4,'x^2+2(k+2)x+9k=0',
            r'\Delta=[2(k+2)]^2-4(1)(9k)|\Delta=4(k^2+4k+4-9k)|\Delta=4(k^2-5k+4)|\Delta=4(k-1)(k-4)',
            1,'2(k+2)','9k',r'k=1:\ (x+3)^2=0|x=-3|k=4:\ (x+6)^2=0|x=-6')],
        'ex3.3-q1':opposite(),
        'ex3.3-q2':arithmetic(),
        'ex3.3-q3':geometric(),
        'ex3.3-q4':parameter(),
        'ex3.3-q5':six(),
        'ex3.3-q6-i':[coefficient_test(1,[2,-9,10,-3],
            '2x^3-9x^2+10x=3|2x^3-9x^2+10x-3=0|P(x)=2x^3-9x^2+10x-3','2-9+10-3=0',
            'P(1)=2(1)^3-9(1)^2+10(1)-3|P(1)=2-9+10-3|P(1)=0','2x^2-7x+3',
            '(x-1)(2x^2-7x+3)=0|(x-1)(2x^2-6x-x+3)=0|(x-1)[2x(x-3)-(x-3)]=0|(x-1)(2x-1)(x-3)=0',
            r'x-1=0|x=1|\text{or}\quad 2x-1=0|2x=1|x=\dfrac12|\text{or}\quad x-3=0|x=3',
            '(2x-1)(x-3)=2x^2-7x+3|(x-1)(2x^2-7x+3)=2x^3-9x^2+10x-3')],
        'ex3.3-q6-ii':[coefficient_test(-1,[8,-2,-7,3],
            'P(x)=8x^3-2x^2-7x+3','8+(-7)=1|-2+3=1',
            'P(-1)=8(-1)^3-2(-1)^2-7(-1)+3|P(-1)=-8-2+7+3|P(-1)=0','8x^2-10x+3',
            '(x+1)(8x^2-10x+3)=0|(x+1)(8x^2-4x-6x+3)=0|(x+1)[4x(2x-1)-3(2x-1)]=0|(x+1)(2x-1)(4x-3)=0',
            r'x+1=0|x=-1|2x-1=0|2x=1|x=\dfrac12|4x-3=0|4x=3|x=\dfrac34',
            '(2x-1)(4x-3)=8x^2-10x+3|(x+1)(8x^2-10x+3)=8x^3-2x^2-7x+3')],
        'ex3.3-q7':[even()],
        'example-3.15':six(True),
        'example-3.16':[even(True)],
        'example-3.17':[coefficient_test(1,[1,-3,-33,35],
            'P(x)=x^3-3x^2-33x+35','1-3-33+35=0','P(1)=1-3-33+35|P(1)=0','x^2-2x-35',
            '(x-1)(x^2-2x-35)=0|(x-1)(x^2-7x+5x-35)=0|(x-1)[x(x-7)+5(x-7)]=0|(x-1)(x-7)(x+5)=0',
            'x-1=0|x=1|x-7=0|x=7|x+5=0|x=-5','(x-7)(x+5)=x^2-2x-35|(x-1)(x^2-2x-35)=P(x)')],
        'example-3.18':[coefficient_test(-1,[2,11,-9,-18],
            'P(x)=2x^3+11x^2-9x-18','2+(-9)=-7|11-18=-7','P(-1)=-2+11+9-18|P(-1)=0','2x^2+9x-18',
            '(x+1)(2x^2+9x-18)=0|(x+1)(2x^2+12x-3x-18)=0|(x+1)[2x(x+6)-3(x+6)]=0|(x+1)(2x-3)(x+6)=0',
            r'x+1=0|x=-1|2x-3=0|2x=3|x=\dfrac32|x+6=0|x=-6','(2x-3)(x+6)=2x^2+9x-18|(x+1)(2x^2+9x-18)=P(x)')],
        'example-3.22':arithmetic(True),
        **transfer(), **quartics()
    }
    for q in rows:
        key = q['id'].removeprefix('g12-ch3-')
        if key in exams and 'examSteps' in q:
            q['examSteps'] = [
                dict(en=en, ta=ta, math=forms, m=old['m'])
                for old, (en, ta, *forms) in zip(q['examSteps'], exams[key], strict=True)]
        if key in groups:
            q['guruMethods'] = groups.pop(key)
    if groups:
        raise ValueError(f'Missing Chapter 3 routes: {list(groups)}')
