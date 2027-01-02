"""Bilingual GURU methods for the verified Volume I, Chapter 3 questions."""
from .guru_equations import b, method


def beside(block, row, *notes):
    """Anchor supporting rows to an authored equation, never to inferred prose."""
    index = block['math'].index(row)
    if index + len(notes) > len(block['math']):
        raise ValueError(row)
    return dict(block, sideWork={str(index+i): note.split('|') for i, note in enumerate(notes)})


def powers():
    plan = b(r'The two powers are reciprocals. Start with positive «x». For any nonzero integer «n» a negative base is excluded because the reduced exponent has even denominator.',
             r'இரு அடுக்குகளும் ஒன்றுக்கொன்று பெருக்கல் தலைகீழிகள். முதலில் «x» மிகையெண் என்க. பூச்சியமற்ற முழு எண் «n» எனில் சுருக்கிய அடுக்கின் பகுதி இரட்டை எண். ஆகவே குறை அடிமானம் பொருந்தாது.',
             r'n\ne0|x>0|t=x^{1/n}|t>0|x=t^n|8t^{3/2}-8t^{-3/2}=63')
    steps = [
        b('Divide by eight and square to obtain integer powers. Squaring loses the sign, so check each candidate in the original equation.',
          'எட்டால் வகுத்து வர்க்கப்படுத்தினால் முழு எண் அடுக்குகள் கிடைக்கும். குறி மாறக்கூடும் என்பதால் ஒவ்வொரு மதிப்பையும் மூலச் சமன்பாட்டில் சரிபார்க்க.',
          r't^{3/2}-t^{-3/2}=\dfrac{63}8|t^3-2+t^{-3}=\dfrac{3969}{64}|t^3+\dfrac1{t^3}=\dfrac{4097}{64}'),
        b('Multiply by the positive denominator and split the middle term.',
          'மிகை எண்ணான பகுதியால் பெருக்கி நடு உறுப்பைப் பிரிக்க.',
          r'64t^6+64=4097t^3|64t^6-4096t^3-t^3+64=0|64t^3(t^3-64)-(t^3-64)=0|(64t^3-1)(t^3-64)=0'),
        b('First factor. The reciprocal candidate reverses the sign of the difference. Reject it.',
          'முதல் காரணி. தலைகீழியைப் பிரதியிட்டால் வித்தியாசத்தின் குறி மாறுகிறது. இதை விலக்குக.',
          r'64t^3=1|t^3=\dfrac1{64}|t=\dfrac14|x=4^{-n}|8(4^{-n})^{\frac3{2n}}-8(4^{-n})^{-\frac3{2n}}'
          r'|=8\cdot\dfrac18-8\cdot8|=1-64|=-63\ne63'),
        b('Second factor. Substitute back before accepting the solution.',
          'இரண்டாம் காரணி. தீர்வை ஏற்கும் முன் பிரதியிட்டுச் சரிபார்க்க.',
          r't^3=64|t=4|x=4^n|8(4^n)^{\frac3{2n}}-8(4^n)^{-\frac3{2n}}|=8\cdot8-8\cdot\dfrac18|=64-1|=63'),
        b(r'A real cube has just one real cube root. Neither «-4» nor «-\dfrac14» solves these cubic equations. Neither gives a real square root in the substitution.',
          r'மெய்யெண்ணுக்கு ஒரே ஒரு மெய் கனமூலம் உண்டு. «-4», «-\dfrac14» இரண்டுமே இக்கனச் சமன்பாடுகளை நிறைவு செய்யாது. பிரதியீட்டிலும் இவற்றுக்கு மெய் வர்க்கமூலம் இல்லை.',
          r'(-4)^3=-64|\left(-\dfrac14\right)^3=-\dfrac1{64}')]
    extended = method(
        b(r'The book leaves «n» unspecified. For a negative base the real rational exponent must reduce to «\dfrac pq» with odd positive denominator. Use the power itself as the substitution.',
          r'நூலில் «n» இன் களம் தரப்படவில்லை. குறை அடிமானத்திற்கு விகிதமுறு அடுக்கு சுருக்கிய வடிவில் «\dfrac pq» எனில் பகுதி மிகை ஒற்றை எண்ணாக இருக்க வேண்டும். அடுக்குக் கோவையையே பிரதியிடுக.',
          r'n\ne0|x\ne0|t=x^{\frac3{2n}}|t\ne0|\dfrac3{2n}=\dfrac pq\quad(x<0)'),
        [b('Multiply by the nonzero power and factor.',
           'பூச்சியமற்ற அடுக்குக் கோவையால் பெருக்கிக் காரணிப்படுத்துக.',
           r'8t-\dfrac8t=63|8t^2-63t-8=0|8t^2+t-64t-8=0|(8t+1)(t-8)=0'),
         b('A positive value gives the usual positive base. A negative base also works if the reduced numerator is even.',
           'அடுக்கின் மதிப்பு மிகை எனில் வழக்கமான மிகை அடிமானம் கிடைக்கும். சுருக்கிய தொகுதி இரட்டையெனில் குறை அடிமானமும் பொருந்தும்.',
           r't=8|\lvert x\rvert=8^{2n/3}|\lvert x\rvert=4^n|p\equiv0\pmod2:\ x=-4^n\quad(x<0)|8(8)-8(\dfrac18)=63'),
         b('A negative power value requires a negative base and an odd reduced numerator.',
           'அடுக்கின் மதிப்பு குறையெனில் அடிமானம் குறையெண்ணாகவும் சுருக்கிய தொகுதி ஒற்றையாகவும் இருக்க வேண்டும்.',
           r't=-\dfrac18|\lvert x\rvert=(\dfrac18)^{2n/3}|x=-4^{-n}|8(-\dfrac18)-8(-8)=63')],
        b('For nonzero integral parameters only the positive solution survives.',
          'பூச்சியமற்ற முழு எண் அளபுருவிற்கு மிகைத் தீர்வு மட்டுமே பொருந்தும்.'))
    return [method(plan, steps, b('Interchanging reciprocal powers negates their difference.',
                                  'தலைகீழிகளை இடமாற்றினால் வித்தியாசத்தின் குறி மாறும்.')), extended]


def radicals():
    plan = b('The radicals are positive reciprocals. Their sum with positive weights is positive, so a negative ratio on the right is impossible.',
             'இரு வர்க்கமூலங்களும் மிகை எண்கள். ஒன்று மற்றதன் தலைகீழி. இடப்பக்கம் மிகை என்பதால் வலப்பக்க விகிதம் குறையாக இருக்க இயலாது.',
             r'ab\ne0|\dfrac xa>0|t=\sqrt{\dfrac xa}>0|\sqrt{\dfrac ax}=\dfrac1t|2t+\dfrac3t=\dfrac ba+\dfrac{6a}b|\dfrac ba>0')
    direct = b('Multiply by the positive radical. Group the terms containing the same binomial.',
               'மிகை வர்க்கமூலத்தால் பெருக்குக. ஒரே ஈருறுப்புக் கோவையுள்ள உறுப்புகளைத் தொகுக்க.',
               r'2t^2+3=\dfrac ba t+\dfrac{6a}b t|2t^2-\dfrac{6a}b t-\dfrac ba t+3=0|'
               r'2t(t-\dfrac{3a}b)-\dfrac ba(t-\dfrac{3a}b)=0|(2t-\dfrac ba)(t-\dfrac{3a}b)=0')
    other = b('Pair the differences first. Clear the nonzero denominator only after extracting the common factor.',
              'முதலில் வித்தியாசங்களை இணைக்க. பொதுக் காரணியை வெளியே எடுத்த பின் பூச்சியமற்ற பகுதியை நீக்குக.',
              r'2t-\dfrac ba=\dfrac{6a}b-\dfrac3t|2t-\dfrac ba=\dfrac{3a}{bt}(2t-\dfrac ba)|'
              r'(2t-\dfrac ba)(1-\dfrac{3a}{bt})=0|(2t-\dfrac ba)(bt-3a)=0')
    cases = [
        b('First factor. Square the positive value and check both terms.',
          'முதல் காரணி. மிகை மதிப்பை வர்க்கப்படுத்தி இரு உறுப்புகளையும் சரிபார்க்க.',
          r'2t=\dfrac ba|t=\dfrac b{2a}|\dfrac xa=\dfrac{b^2}{4a^2}|x=\dfrac{b^2}{4a}|2t=\dfrac ba|\dfrac3t=\dfrac{6a}b'),
        b('Second factor. The same terms appear in reverse order.',
          'இரண்டாம் காரணி. அதே உறுப்புகள் எதிர் வரிசையில் கிடைக்கின்றன.',
          r't=\dfrac{3a}b|\dfrac xa=\dfrac{9a^2}{b^2}|x=\dfrac{9a^3}{b^2}|2t=\dfrac{6a}b|\dfrac3t=\dfrac ba')]
    why = b('Both checks recover the right side. Count coinciding solutions once.',
            'இரு சோதனைகளிலும் வலப்பக்கம் கிடைக்கிறது. சமமான தீர்வை ஒருமுறை மட்டும் எழுதுக.',
            r'\dfrac b{2a}=\dfrac{3a}b|b^2=6a^2|\dfrac ba=\sqrt6')
    return [method(plan, [first, *cases], why) for first in (direct, other)]


def squared_roots():
    return method(
        b('Compare coefficients of the monic cubic with the expansion of its three linear factors. The signs alternate.',
          'முதன்மைக் கெழு ஒன்று கொண்ட முப்படிக் கோவையின் கெழுக்களை மூன்று நேரியல் காரணிகளின் விரிவுடன் ஒப்பிடுக. குறிகள் மாறி மாறி வரும்.',
          r'x^3+ax^2+bx+c=0|x^3-\sum_1 x^2+\sum_2 x-\sum_3=0|'
          r'\sum_1=-a|\alpha+\beta+\gamma=-a|\sum_2=b|\alpha\beta+\beta\gamma+\gamma\alpha=b|\sum_3=-c|\alpha\beta\gamma=-c'),
        [b('A prime denotes a sum or product for the squared roots. Expand the square of the original sum and remove the doubled pair products.',
           'மூலங்களின் வர்க்கங்களுக்குரிய புதிய கூடுதலையும் பெருக்கலையும் கோடிட்டுக் குறிப்போம். பழைய கூடுதலின் வர்க்கத்திலிருந்து இருமடங்கு சோடிப் பெருக்கல்களைக் கழிக்க.',
           r"\sum_1'=\alpha^2+\beta^2+\gamma^2|(\alpha+\beta+\gamma)^2=\sum_1'+2(\alpha\beta+\beta\gamma+\gamma\alpha)|"
           r"\sum_1^2=\sum_1'+2\sum_2|\sum_1'=\sum_1^2-2\sum_2|\sum_1'=(-a)^2-2b|\sum_1'=a^2-2b"),
         b('Square the sum of pair products. Each cross product contains the product of all three roots and one repeated root.',
           'சோடிப் பெருக்கல்களின் கூடுதலை வர்க்கப்படுத்துக. ஒவ்வொரு குறுக்குப் பெருக்கலிலும் மூன்று மூலங்களின் பெருக்கலுடன் ஒரு மூலம் மீண்டும் வரும்.',
           r"\sum_2'=\alpha^2\beta^2+\beta^2\gamma^2+\gamma^2\alpha^2|"
           r"C=\alpha\beta^2\gamma+\alpha\beta\gamma^2+\alpha^2\beta\gamma|C=\alpha\beta\gamma(\beta+\gamma+\alpha)|C=\sum_1\sum_3|"
           r"(\alpha\beta+\beta\gamma+\gamma\alpha)^2=\sum_2'+2C|\sum_2'=\sum_2^2-2\sum_1\sum_3|\sum_2'=b^2-2(-a)(-c)|\sum_2'=b^2-2ac"),
         b('Square the product, then insert the three new coefficients.',
           'பெருக்கலை வர்க்கப்படுத்தி மூன்று புதிய கெழுக்களையும் பிரதியிடுக.',
           r"\sum_3'=\alpha^2\beta^2\gamma^2|\sum_3'=(\alpha\beta\gamma)^2|\sum_3'=\sum_3^2|\sum_3'=(-c)^2|\sum_3'=c^2|"
           r"x^3-\sum_1' x^2+\sum_2' x-\sum_3'=0|x^3-(a^2-2b)x^2+(b^2-2ac)x-c^2=0")],
        b('The constant term is the negative of the new product because the degree is odd.',
          'படி ஒற்றை எண் என்பதால் மாறிலி உறுப்பு புதிய பெருக்கலின் எதிர்மதிப்பு.'))


def exponential():
    return method(
        b('The unknown is in the exponent. Express every power with base two so the equation becomes quadratic.',
          'தெரியாத மாறி அடுக்கில் உள்ளது. அடிமானம் இரண்டாக எழுதினால் இருபடிச் சமன்பாடு கிடைக்கும்.',
          r'4^x=(2^2)^x|4^x=2^{2x}|2^{x+2}=2^x\cdot2^2|t=2^x>0|t^2=2^{2x}|2^{x+2}=4t'),
        [beside(b('Substitute and factor. Both factors give positive values.',
                  'பிரதியிட்டுக் காரணிப்படுத்துக. இரு காரணிகளும் மிகை மதிப்புகளைத் தருகின்றன.',
                  r't^2-3(4t)+32=0|t^2-12t+32=0|(t-4)(t-8)=0|t=4\quad\lor\quad t=8'),
                't^2-12t+32=0', r'4\times8=32', '4+8=12', '(-4)+(-8)=-12|(-4)(-8)=32'),
         b('First case. Equal powers of two have equal exponents because the function increases strictly.',
           'முதல் நிலை. அடிமானம் இரண்டு கொண்ட அடுக்குச் சார்பு கண்டிப்பாக அதிகரிப்பதால் மதிப்புகள் சமமெனில் அடுக்குகளும் சமம்.',
           't=4|2^x=4|2^x=2^2|x=2'),
         b('Second case. Write eight as a power of two.',
           'இரண்டாம் நிலை. எட்டை இரண்டின் அடுக்காக எழுதுக.', 't=8|2^x=8|2^x=2^3|x=3')],
        b('Both values satisfy the original equation.', 'இரு மதிப்புகளும் மூலச் சமன்பாட்டை நிறைவு செய்கின்றன.',
          r'16-3(16)+32=0|64-3(32)+32=0'))


def symmetric(example=False):
    plan = b('This is a fourth-degree Type I reciprocal equation. The coefficients match in reverse order. Zero is excluded, so divide by the middle power and pair opposite powers to reduce the degree to two.',
             'இது முதல் வகை நான்காம் படித் தலைகீழ்ச் சமன்பாடு. கெழுக்கள் எதிர் வரிசையிலும் சமம். பூச்சியம் மூலமல்ல. நடு அடுக்கால் வகுத்து எதிரெதிர் அடுக்குகளை இணைத்தால் படி இரண்டாகக் குறையும்.',
             (r'P(0)=1|x\ne0|x^2-10x+26-\dfrac{10}x+\dfrac1{x^2}=0|'
              r'(x^2+\dfrac1{x^2})-10(x+\dfrac1x)+26=0' if example else
              r'P(0)=6|x\ne0|6x^2-35x+62-\dfrac{35}x+\dfrac6{x^2}=0|'
              r'6(x^2+\dfrac1{x^2})-35(x+\dfrac1x)+62=0'))
    identity = b('Square the reciprocal sum. The cross term is twice the product of two reciprocals.',
                 'தலைகீழிகளின் கூடுதலை வர்க்கப்படுத்துக. குறுக்கு உறுப்பு அவற்றின் பெருக்கலின் இருமடங்கு.',
                 r't=x+\dfrac1x|t^2=x^2+2x\cdot\dfrac1x+\dfrac1{x^2}|t^2=x^2+2+\dfrac1{x^2}|x^2+\dfrac1{x^2}=t^2-2')
    domain = b('For real roots the discriminant of the equation in «x» must be nonnegative. Both values pass.',
               'மெய் மூலங்கள் அமைய «x» இன் இருபடிச் சமன்பாட்டின் பண்புகாட்டி குறையற்றதாக வேண்டும். இரு மதிப்புகளும் பொருந்தும்.',
               r'x^2-tx+1=0|t^2-4\ge0|\lvert t\rvert\ge2')
    if example:
        reduce = beside(b('Substitute and factor.', 'பிரதியிட்டுக் காரணிப்படுத்துக.',
                          r't^2-2-10t+26=0|t^2-10t+24=0|(t-6)(t-4)=0|t=6\quad\lor\quad t=4'),
                        't^2-10t+24=0', '(-6)(-4)=24', '-6-4=-10')
        cases = [b('First case. Complete the square.', 'முதல் நிலை. முழு வர்க்கமாக்குக.',
                   r't=6|x+\dfrac1x=6|x^2-6x+1=0|(x-3)^2=8|x=3\pm2\sqrt2'),
                 b('Second case. Complete the square.', 'இரண்டாம் நிலை. முழு வர்க்கமாக்குக.',
                   r't=4|x+\dfrac1x=4|x^2-4x+1=0|(x-2)^2=3|x=2\pm\sqrt3')]
    else:
        reduce = beside(b('Substitute, split the middle term and group.',
                          'பிரதியிட்டு நடு உறுப்பைப் பிரித்துத் தொகுக்க.',
                          r'6(t^2-2)-35t+62=0|6t^2-35t+50=0|6t^2-20t-15t+50=0|'
                          r'2t(3t-10)-5(3t-10)=0|(3t-10)(2t-5)=0|t=\dfrac{10}3\quad\lor\quad t=\dfrac52'),
                        '6t^2-35t+50=0', r'6\times50=300', '(-20)(-15)=300', '-20-15=-35')
        cases = [b('First case. Multiply both sides by «3x» and factor.',
                   'முதல் நிலை. இருபுறமும் «3x» ஆல் பெருக்கிக் காரணிப்படுத்துக.',
                   r't=\dfrac{10}3|x+\dfrac1x=\dfrac{10}3|3(x^2+1)=10x|3x^2-10x+3=0|(3x-1)(x-3)=0|x=\dfrac13\quad\lor\quad x=3'),
                 b('Second case. Multiply both sides by «2x» and factor.',
                   'இரண்டாம் நிலை. இருபுறமும் «2x» ஆல் பெருக்கிக் காரணிப்படுத்துக.',
                   r't=\dfrac52|x+\dfrac1x=\dfrac52|2(x^2+1)=5x|2x^2-5x+2=0|(2x-1)(x-2)=0|x=\dfrac12\quad\lor\quad x=2')]
    return method(plan, [identity, reduce, domain, *cases],
                  b('Each quadratic has equal leading and constant coefficients. Its roots therefore have product one.',
                    'ஒவ்வொரு இருபடியிலும் முதன்மைக் கெழுவும் மாறிலியும் சமம். எனவே மூலங்களின் பெருக்கல் ஒன்று.'))


def opposite(division):
    plan = b('In this even-degree Type II reciprocal equation opposite coefficients have opposite signs. Retain the missing middle coefficient. At either unit root the reciprocal identity gives a value equal to its negative.',
             'இந்த இரண்டாம் வகை இரட்டைப் படித் தலைகீழ்ச் சமன்பாட்டில் எதிரெதிர்க் கெழுக்கள் ஒன்றுக்கொன்று எதிர்மதிப்புகள். நடுக் கெழு பூச்சியம். ஒன்று, எதிர் ஒன்று இரண்டிலும் கோவையின் மதிப்பும் அதன் எதிர்மதிப்பும் சமம்.',
             r'P(x)=x^4+3x^3+0x^2-3x-1|x^4P(\dfrac1x)=-P(x)\quad(x\ne0)|P(1)=1+3+0-3-1|P(1)=0|P(-1)=1-3+0+3-1|P(-1)=0')
    first = division(1,[1,3,0,-3,-1],'x^3+4x^2+4x+1')[1]
    second = division(-1,[1,4,4,1],'x^2+3x+1')[1]
    finish = b('Use the quadratic formula for the remaining two roots.',
               'எஞ்சிய இரு மூலங்களுக்கு இருபடிச் சூத்திரத்தைப் பயன்படுத்துக.',
               r'x^2+3x+1=0|x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}|a=1,\ b=3,\ c=1|'
               r'\Delta=3^2-4(1)(1)|\Delta=9-4|\Delta=5|x=\dfrac{-3\pm\sqrt5}{2(1)}|x=\dfrac{-3\pm\sqrt5}2')
    why = b('The two linear factors and the quadratic account for all four roots.',
            'இரு நேரியல் காரணிகளும் இருபடிக் காரணியும் நான்கு மூலங்களையும் தருகின்றன.', r'P(x)=(x-1)(x+1)(x^2+3x+1)')
    return [method(plan, [b('By the factor theorem remove «x-1» and then «x+1». Bring down the leading coefficient, multiply by the root and add in the next column. Use the first quotient for the second division.',
                            'காரணி தேற்றப்படி முதலில் «x-1», பின்னர் «x+1» ஆல் வகுக்க. முதற் கெழுவை இறக்கி மூலத்தால் பெருக்கி அடுத்த நிரலில் கூட்டுக. முதல் ஈவை இரண்டாம் வகுத்தலுக்குப் பயன்படுத்துக.'),
                          first, second, finish], why),
            method(b('Group the differences of powers.', 'அடுக்குகளின் வித்தியாசங்களைத் தொகுக்க.',
                     r'P(x)=(x^4-1)+3x(x^2-1)'),
                   [b('Extract the common factor without cancelling it.', 'பொதுக் காரணியை நீக்காமல் வெளியே எடுக்க.',
                      r'P(x)=(x^2-1)(x^2+1)+3x(x^2-1)|P(x)=(x^2-1)(x^2+3x+1)|x^2-1=0|x=\pm1'), finish], why)]


def known(division, alternatives):
    plan = b('An even Type I reciprocal polynomial has symmetric coefficients. Its constant term excludes zero. The given root and its reciprocal are distinct, so remove each once. A self-reciprocal root alone would not prove repetition.',
             'இரட்டைப் படி முதல் வகைத் தலைகீழ்க் கோவையின் கெழுக்கள் சமச்சீரானவை. பூச்சியம் மூலமல்ல. கொடுத்த மூலமும் அதன் தலைகீழியும் வெவ்வேறானவை. இரண்டையும் தனித்தனியே நீக்குக. ஒரு மூலமே அதன் தலைகீழியானால் அது இரட்டை மூலம் என முடிவு செய்ய இயலாது.',
             r'P(0)=6|x^4P(\dfrac1x)=P(x)\quad(x\ne0)|\alpha=\dfrac13|\dfrac1\alpha=3')
    finish = beside(alternatives[0]['steps'][-2], '2x^2+5x+2=0', r'2\times2=4','1+4=5')
    for alt in alternatives:
        alt['steps'][-2] = finish
    primary = method(plan, [
        *division('1/3',[6,-5,-38,-5,6],'6x^3-3x^2-39x-18'),
        b('For the remaining roots set the quotient to zero and divide by three.',
          'எஞ்சிய மூலங்களைக் காண ஈவைப் பூச்சியத்திற்குச் சமமாக்கி மூன்றால் வகுக்க.',
          '6x^3-3x^2-39x-18=0|3(2x^3-x^2-13x-6)=0|2x^3-x^2-13x-6=0'),
        *division(3,[2,-1,-13,-6],'2x^2+5x+2'), finish, alternatives[0]['steps'][-1]], alternatives[0]['why'])
    return [primary, *alternatives]


def exam_scripts():
    """Teacher View keeps the existing stage count and existing mark weights."""
    return {
        'ex3.5-q5-i': [
            ('Type I', 'முதல் வகை', r'P(0)=6\ne0',r'6(x^2+\dfrac1{x^2})-35(x+\dfrac1x)+62=0',
             r't=x+\dfrac1x',r't^2=x^2+2+\dfrac1{x^2}',r'\lvert t\rvert\ge2'),
            ('','',r'6(t^2-2)-35t+62=0','6t^2-35t+50=0','(3t-10)(2t-5)=0'),
            ('','',r't=\dfrac{10}3','3(x^2+1)=10x','(3x-1)(x-3)=0'),
            ('','',r't=\dfrac52','2(x^2+1)=5x','(2x-1)(x-2)=0'),
            ('','',r'x=\dfrac13,\ 3,\ \dfrac12,\ 2')],
        'ex3.5-q5-ii': [
            ('Type II', 'இரண்டாம் வகை','P(x)=x^4+3x^3+0x^2-3x-1',
             'P(1)=1+3-3-1=0','P(-1)=1-3+3-1=0'),
            ('','',r'\begin{array}{r|rrrrr}1&1&3&0&-3&-1\\&&1&4&4&1\\\hline &1&4&4&1&0\end{array}'),
            ('','',r'\begin{array}{r|rrrr}-1&1&4&4&1\\&&-1&-3&-1\\\hline &1&3&1&0\end{array}'),
            ('','',r'x^2+3x+1=0',r'x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}',r'x=\dfrac{-3\pm\sqrt{9-4}}2'),
            ('','',r'x=\pm1,\quad\dfrac{-3\pm\sqrt5}2')],
        'ex3.5-q6': [
            ('','',r'4^x=2^{2x}',r'2^{x+2}=4\cdot2^x',r't=2^x>0'),
            ('','',r't^2-3(4t)+32=0',r't^2-12t+32=0',r'(t-4)(t-8)=0'),
            ('','',r't=4:\ 2^x=2^2\implies x=2',r't=8:\ 2^x=2^3\implies x=3')],
        'ex3.5-q7': [
            ('Reciprocal pair', 'தலைகீழி இணை',r'x^4P(\dfrac1x)=P(x),\quad x\ne0',r'\alpha=\dfrac13,\quad \dfrac1\alpha=3'),
            ('','',r'\begin{array}{r|rrrrr}\frac13&6&-5&-38&-5&6\\&&2&-1&-13&-6\\\hline &6&-3&-39&-18&0\end{array}',
             '6x^3-3x^2-39x-18=0','2x^3-x^2-13x-6=0'),
            ('','',r'\begin{array}{r|rrrr}3&2&-1&-13&-6\\&&6&15&6\\\hline &2&5&2&0\end{array}'),
            ('','',r'2x^2+5x+2=0',r'(2x+1)(x+2)=0'),
            ('','',r'x=\dfrac13,\ 3,\ -\dfrac12,\ -2')],
        'ex3.6-q4': [
            ('Descartes’ rule', 'டெஸ்கார்ட்டே விதி',r'P(x):\ +,-,-\implies p=1',r'P(-x):\ -,-,+\implies q=1'),
            ('','',r'x^7(x-7)(x+2)=0',r'x=7,-2,\quad z=7',r'N=9-7-1-1=0')],
        'ex3.6-q5': [
            ('Descartes’ rule', 'டெஸ்கார்ட்டே விதி',r'P(x):\ +,+,+,+,+\implies p=0',r'P(-x):\ -,-,-,-,-\implies q=0'),
            ('','',r'P(x)=xQ(x)',r'Q(x)=x^8+9x^6+7x^4+5x^2+3',r'Q(0)=3\ne0,\quad z=1'),
            ('Non-real roots', 'மெய்யற்ற மூலங்கள்',r'N=9-1=8')],
        'example-3.28': [
            ('Type I','முதல் வகை',r'x\ne0',r'x^2+\dfrac1{x^2}-10(x+\dfrac1x)+26=0'),
            ('','',r't=x+\dfrac1x',r't^2=x^2+2+\dfrac1{x^2}',r't^2-10t+24=0','(t-6)(t-4)=0'),
            ('','',r't=6:\ x^2-6x+1=0',r'x=3\pm2\sqrt2',r't=4:\ x^2-4x+1=0',r'x=2\pm\sqrt3')],
    }
