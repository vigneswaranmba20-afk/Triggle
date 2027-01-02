"""28 December review. The paired 2025 Exercise 3.1 ends at Q10."""
from content import block


def b(en, ta, rows=''):
    return block(en, ta, *(s.strip() for s in rows.split('|') if s.strip()))


def method(plan, steps, why, answer=None, **extras):
    return dict(plan=plan, steps=steps, why=why, answer=answer, **extras)


CUBIC = r'x^3-\Sigma_1 x^2+\Sigma_2 x-\Sigma_3=0'
NEW = r'x^3-\Sigma_1^{\mathrm{new}}x^2+\Sigma_2^{\mathrm{new}}x-\Sigma_3^{\mathrm{new}}=0'
PAIRS = r'\alpha\beta+\beta\gamma+\gamma\alpha'
PRODUCT = r'\alpha\beta\gamma'
SUM = r'\alpha+\beta+\gamma'
FOUR = r'\alpha\beta+\alpha\gamma+\alpha\delta+\beta\gamma+\beta\delta+\gamma\delta'
SQUARES = r'\alpha^2+\beta^2+\gamma^2'
CUBE = r'(a-b)^3=a^3-3a^2b+3ab^2-b^3'


def values(formulas, new=False):
    rows = []
    for i, expr in enumerate(formulas, 1):
        name = rf'\Sigma_{i}' + (r'^{\mathrm{new}}' if new else '')
        rows.extend(name + '=' + term for term in expr.split('|'))
    return '|'.join(rows)


def box():
    return method(
        b('Let x be the side in units. Each edge grows by the stated amount. Multiply length, breadth and height.',
          'பக்க நீளம் x அலகுகள் என்க. ஒவ்வொரு விளிம்பையும் கொடுத்த அளவு நீட்டிப்போம். நீளம், அகலம், உயரம் மூன்றையும் பெருக்குவோம்.',
          r'x>0|V=l\times b\times h|V_1=x\times x\times x|V_1=x^3|V_2=(x+1)(x+2)(x+3)'),
        [b('The increase is 52 cubic units. To expand, choose one constant for each squared term and two for each linear term.',
           'கொள்ளளவு 52 கன அலகுகள் கூடுகிறது. விரிக்கும்போது வர்க்க உறுப்பிற்கு ஒரு மாறிலியையும் நேரியல் உறுப்பிற்கு இரு மாறிலிகளையும் தேர்ந்தெடுக்கிறோம்.',
           r'V_2=V_1+52|(x+1)(x+2)(x+3)=x^3+52|'
           r'x^3+(1+2+3)x^2+(1\cdot2+2\cdot3+3\cdot1)x+1\cdot2\cdot3=x^3+52|'
           r'x^3+6x^2+(2+6+3)x+6=x^3+52|x^3+6x^2+11x+6=x^3+52|'
           r'x^3+6x^2+11x+6-x^3-52=0|6x^2+11x-46=0'),
         dict(b('Split the middle coefficient into two numbers with product 6 times «-46» and sum 11. Group the common factors.',
           'நடுக் கெழுவைப் பிரிக்க இரு எண்களின் பெருக்கல் பலன் 6 மடங்கு «-46» ஆகவும் கூடுதல் 11 ஆகவும் இருக்க வேண்டும். பொதுக் காரணியை வெளியே எடுப்போம்.',
           r'6x^2+23x-12x-46=0|x(6x+23)-2(6x+23)=0|(6x+23)(x-2)=0'),
              sideWork={'0':['6(-46)=-276'],'1':['23(-12)=-276'],'2':['23-12=11']}),
         b('A zero product has a zero factor. The first gives a negative length, so reject it.',
           'பெருக்கல் பலன் பூச்சியம் எனில் ஒரு காரணி பூச்சியம். முதல் காரணியால் கிடைக்கும் நீளம் எதிர்மம் என்பதால் அதை நீக்குவோம்.',
           r'6x+23=0|6x=-23|x=-\dfrac{23}{6}|x-2=0|x=2'),
         b('Use the positive side to find the new volume.', 'நேர்மப் பக்க நீளத்தைக் கொண்டு புதிய கொள்ளளவு காண்போம்.',
           r'V_2=(2+1)(2+2)(2+3)|V_2=3\times4\times5|V_2=12\times5|V_2=60')],
        b('The difference confirms the increase in cubic units.', 'கொள்ளளவுகளின் வித்தியாசம் கொடுத்த அதிகரிப்புக்குச் சமம்.',
          'V_1=2^3|V_1=8|60-8=52'), figure='boxes')


def construct(part):
    roots, sums, final = {
        'i': (r'\alpha=1|\beta=2|\gamma=3',
              ('1+2+3|6', r'1\cdot2+2\cdot3+3\cdot1|2+6+3|11', r'1\cdot2\cdot3|6'),
              'x^3-(6)x^2+(11)x-(6)=0|x^3-6x^2+11x-6=0'),
        'ii': (r'\alpha=1|\beta=1|\gamma=-2',
               ('1+1+(-2)|1+1-2|0', r'1\cdot1+1(-2)+(-2)1|1-2-2|-3', r'1\cdot1\cdot(-2)|-2'),
               'x^3-(0)x^2+(-3)x-(-2)=0|x^3-3x+2=0'),
        'iii': (r'\alpha=2|\beta=\dfrac12|\gamma=1',
                (r'2+\dfrac12+1|\dfrac{4+1+2}{2}|\dfrac72',
                 r'2\cdot\dfrac12+\dfrac12\cdot1+1\cdot2|1+\dfrac12+2|\dfrac{2+1+4}{2}|\dfrac72',
                 r'2\cdot\dfrac12\cdot1|1'),
                r'x^3-\left(\dfrac72\right)x^2+\left(\dfrac72\right)x-1=0|2x^3-7x^2+7x-2=0')
    }[part]
    return method(
        b('Assign the roots in order, counting repetitions. Use the monic cubic.',
          'மீண்டும் வரும் மூலத்தையும் எண்ணி வரிசையாகக் குறிப்போம். முதன்மைக் கெழு ஒன்றான முப்படிச் சமன்பாட்டைப் பயன்படுத்துவோம்.',
          roots+'|'+CUBIC+r'\quad(1)'),
        [b('Find the sum, the sum of pair products and the product. Each pair of positions occurs once.',
           'கூடுதல், இரண்டிரண்டாகப் பெருக்கியவற்றின் கூடுதல், மூன்றின் பெருக்கல் பலன் ஆகியவற்றைக் காண்போம். ஒவ்வொரு இணையும் ஒருமுறை வரும்.',
           values([name+'|'+work for name, work in zip((SUM, PAIRS, PRODUCT), sums)])),
         b('Use (1). Multiply every term by 2 to clear halves.' if part=='iii' else 'Substitute into (1), keeping each sign.',
           '(1)-ல் பிரதியிடுக. பின்னங்களை நீக்க எல்லா உறுப்புகளையும் 2-ஆல் பெருக்குக.' if part=='iii' else 'குறிகளைக் கவனித்து (1)-ல் பிரதியிடுக.', final)],
        b('Each root supplies one linear factor. Their expansion gives the alternating signs in (1).',
          'ஒவ்வொரு மூலத்திற்கும் ஒரு நேரியல் காரணி உண்டு. பெருக்கி விரிக்கும்போது (1)-ல் மாறி மாறிக் குறிகள் கிடைக்கும்.',
          r'(x-\alpha)(x-\beta)(x-\gamma)=0'))


def transform(part):
    roots, sums, result, why = {
        'i': (r'2\alpha,2\beta,2\gamma',
              [r'2\alpha+2\beta+2\gamma|2(\alpha+\beta+\gamma)|2\Sigma_1|2(-2)|-4',
               r'(2\alpha)(2\beta)+(2\beta)(2\gamma)+(2\gamma)(2\alpha)|4('+PAIRS+r')|4\Sigma_2|4(3)|12',
               r'(2\alpha)(2\beta)(2\gamma)|8\alpha\beta\gamma|8\Sigma_3|8(-4)|-32'],
              'x^3-(-4)x^2+12x-(-32)=0|x^3+4x^2+12x+32=0',
              b('Each factor contributes a 2. Products of one, two and three factors gain multipliers 2, 4 and 8.',
                'ஒவ்வொரு காரணியும் ஒரு 2 தரும். ஒன்று, இரண்டு, மூன்று காரணிகளுக்கு முறையே 2, 4, 8 மடங்குகள் கிடைக்கும்.')),
        'ii': (r'\dfrac1\alpha,\dfrac1\beta,\dfrac1\gamma',
               [r'\dfrac1\alpha+\dfrac1\beta+\dfrac1\gamma|\dfrac{\beta\gamma+\gamma\alpha+\alpha\beta}{\alpha\beta\gamma}|\dfrac{\Sigma_2}{\Sigma_3}|\dfrac3{-4}|-\dfrac34',
                r'\dfrac1{\alpha\beta}+\dfrac1{\beta\gamma}+\dfrac1{\gamma\alpha}|\dfrac{\gamma+\alpha+\beta}{\alpha\beta\gamma}|\dfrac{\Sigma_1}{\Sigma_3}|\dfrac{-2}{-4}|\dfrac12',
                r'\dfrac1{\alpha\beta\gamma}|\dfrac1{\Sigma_3}|\dfrac1{-4}|-\dfrac14'],
               r'x^3-(-\dfrac34)x^2+\dfrac12x-(-\dfrac14)=0|x^3+\dfrac34x^2+\dfrac12x+\dfrac14=0|4x^3+3x^2+2x+1=0',
               b('The product «-4» excludes zero roots. Multiply above and below by the missing factors to use the product as common denominator.',
                 'பெருக்கல் பலன் «-4» என்பதால் எந்த மூலமும் பூச்சியமில்லை. விடுபட்ட காரணிகளால் தொகுதியையும் பகுதியையும் பெருக்கி மூன்றின் பெருக்கல் பலனைப் பொதுப் பகுதியாக்குவோம்.')),
        'iii': (r'-\alpha,-\beta,-\gamma',
                [r'(-\alpha)+(-\beta)+(-\gamma)|-(\alpha+\beta+\gamma)|-\Sigma_1|-(-2)|2',
                 r'(-\alpha)(-\beta)+(-\beta)(-\gamma)+(-\gamma)(-\alpha)|'+PAIRS+r'|\Sigma_2|3',
                 r'(-\alpha)(-\beta)(-\gamma)|-\alpha\beta\gamma|-\Sigma_3|-(-4)|4'],
                'x^3-(2)x^2+(3)x-(4)=0|x^3-2x^2+3x-4=0',
                b('One or three minus signs reverse the sign. Two cancel.',
                  'ஒன்று அல்லது மூன்று எதிர்மக் குறிகளால் குறி மாறும். இரண்டு எதிர்மக் குறிகள் ஒன்றையொன்று நீக்கும்.'))
    }[part]
    return method(
        b('Let «\\alpha,\\beta,\\gamma» be the original roots. Compare coefficients with the general cubic.',
          'முதல் சமன்பாட்டின் மூலங்கள் «\\alpha,\\beta,\\gamma» என்க. பொது முப்படிச் சமன்பாட்டுடன் கெழுக்களை ஒப்பிடுக.',
          r'ax^3+bx^2+cx+d=0|x^3+2x^2+3x+4=0|'+values([
              SUM+r'|-\dfrac ba|-\dfrac21|-2', PAIRS+r'|\dfrac ca|\dfrac31|3', PRODUCT+r'|-\dfrac da|-\dfrac41|-4'])),
        [why, b('Use the new roots in a new monic cubic. Compute its coefficients from the original sums.',
                'புதிய மூலங்களைக் கொண்டு முதன்மைக் கெழு ஒன்றான முப்படிச் சமன்பாட்டை அமைப்போம். பழைய மதிப்புகளிலிருந்து புதிய கெழுக்களைக் காண்போம்.',
                roots+'|'+NEW+r'\quad(1)|'+values(sums, True)),
         b('Substitute in (1), then multiply throughout by 4.' if part=='ii' else 'Substitute in (1) and simplify.',
           '(1)-ல் பிரதியிட்டு எல்லா உறுப்புகளையும் 4-ஆல் பெருக்குக.' if part=='ii' else '(1)-ல் பிரதியிட்டுச் சுருக்குக.', result)],
        b('The three symmetric functions determine every coefficient. We never needed the individual roots.',
          'மூன்று சமச்சீர்ச் சார்புகளும் எல்லாக் கெழுக்களையும் தருகின்றன. தனித்தனி மூலங்களைக் காணத் தேவையில்லை.'))


def synthetic(root, coeffs):
    bottom = [coeffs[0]]
    products, rows = [], []
    for c in coeffs[1:]:
        product = root * bottom[-1]
        products.append(product)
        rows.extend([rf'({root})({bottom[-1]})={product}', f'{c}+({product})={c+product}'])
        bottom.append(c+product)
    assert bottom[-1] == 0
    return dict(b('Bring down the leading coefficient. Multiply the last result by the root, then add in the next column. The final zero confirms exact division.',
                  'முதன்மைக் கெழுவைக் கீழே இறக்குக. கிடைத்த எண்ணை மூலத்தால் பெருக்கி அடுத்த நிரலில் கூட்டுக. இறுதி மீதி பூச்சியம் என்பதால் மீதியின்றி வகுபடும்.',
                  '|'.join(rows)), division=[root, coeffs, products, bottom])


def reciprocal():
    plan = b(r'The given pair has product 1, so neither root is zero. Write the pair as «\alpha» and «\dfrac1\alpha» and the third root as «\beta».',
             r'பெருக்கல் பலன் 1 என்பதால் இரு மூலங்களும் பூச்சியமல்ல. அவற்றை «\alpha», «\dfrac1\alpha» என்றும் மூன்றாம் மூலத்தை «\beta» என்றும் கொள்வோம்.',
             r'3x^3-16x^2+23x-6=0|\alpha\ne0')
    product = r'\Sigma_3=-\dfrac da|\Sigma_3=-\dfrac{-6}3|\Sigma_3=\dfrac63|\Sigma_3=2|\alpha\cdot\dfrac1\alpha\cdot\beta=2'
    third = r'1\cdot\beta=2|\beta=2'
    pair = r'3\cdot\dfrac13=1'
    return [
        method(plan, [
            b('Use the sum, pair products and product in turn.',
              'மூலங்களின் கூடுதல், இரண்டிரண்டாகப் பெருக்கியவற்றின் கூடுதல், மூன்றின் பெருக்கல் பலன் ஆகியவற்றைப் பயன்படுத்துக.',
              r'\Sigma_1=-\dfrac ba|\Sigma_1=-\dfrac{-16}3|\alpha+\dfrac1\alpha+\beta=\dfrac{16}3\quad(1)|'
              r'\Sigma_2=\dfrac ca|\Sigma_2=\dfrac{23}3|1+\dfrac\beta\alpha+\alpha\beta=\dfrac{23}3\quad(2)|'+product+r'\quad(3)'),
            b('Simplify (3) and use the third root in (1).',
              '(3)-ஐச் சுருக்கி மூன்றாம் மூலத்தை (1)-ல் பிரதியிடுக.',
              third+r'|\alpha+\dfrac1\alpha+2=\dfrac{16}3|\alpha+\dfrac1\alpha=\dfrac{16}3-2|'
              r'\alpha+\dfrac1\alpha=\dfrac{16-6}3|\alpha+\dfrac1\alpha=\dfrac{10}3'),
            b('Combine over the nonzero denominator «\\alpha». Multiply by «3\\alpha» and split «-10» as «-9» and «-1».',
              'பூச்சியமற்ற «\\alpha»-ஐப் பொதுப் பகுதியாக்குக. «3\\alpha»-ஆல் பெருக்கி «-10»-ஐ «-9», «-1» எனப் பிரிக்க.',
              r'\dfrac{\alpha^2+1}\alpha=\dfrac{10}3|3(\alpha^2+1)=10\alpha|3\alpha^2+3=10\alpha|'
              r'3\alpha^2-10\alpha+3=0|3\alpha^2-9\alpha-\alpha+3=0|3\alpha(\alpha-3)-1(\alpha-3)=0|(3\alpha-1)(\alpha-3)=0'),
            b('Set each factor to zero. Either choice gives the same reciprocal pair.',
              'ஒவ்வொரு காரணியையும் பூச்சியத்திற்குச் சமமாக்குக. இரு தேர்வுகளும் ஒரே தலைகீழ் இணையைத் தரும்.',
              r'3\alpha-1=0|3\alpha=1|\alpha=\dfrac13|\alpha-3=0|\alpha=3')],
            b('Check the pair and relation (2).', 'இணையையும் (2)-ஐயும் சரிபார்ப்போம்.',
              pair+r'|\Sigma_2=1+\dfrac23+6|\Sigma_2=\dfrac{23}3')),
        method(plan, [
            b('Only the product is needed. The pair contributes 1, revealing the third root immediately.',
              'பெருக்கல் பலன் மட்டுமே போதும். இணையின் பெருக்கல் பலன் 1 என்பதால் மூன்றாம் மூலம் உடனே கிடைக்கும்.', product+'|'+third),
            b('For a root «c», the divisor is «x-c». Divide by «x-2».', '«c» ஒரு மூலமெனில் வகுத்தி «x-c». இங்கு «x-2» ஆல் வகுக்கலாம்.'),
            synthetic(2, [3,-16,23,-6]),
            b('Read the quotient and split its middle term.', 'ஈவை எழுதி நடு உறுப்பைப் பிரிக்க.',
              'Q(x)=3x^2-10x+3|R=0|(x-2)(3x^2-10x+3)=0|(x-2)(3x^2-9x-x+3)=0|(x-2)[3x(x-3)-(x-3)]=0|(x-2)(3x-1)(x-3)=0'),
            b('Solve the two factors and include the root used for division.',
              'இரு காரணிகளிலிருந்தும் மூலங்களைக் கண்டு வகுக்கப் பயன்படுத்திய மூலத்தையும் சேர்க்க.',
              r'x-3=0|x=3|3x-1=0|3x=1|x=\dfrac13|x-2=0|x=2')],
            b('The other two roots have product 1. This route avoids calculating their sum first.',
              'மற்ற இரு மூலங்களின் பெருக்கல் பலன் 1. இம்முறையில் அவற்றின் கூடுதலை முதலில் கணக்கிடத் தேவையில்லை.', pair))]


def squares():
    return method(
        b('Let the roots be «\\alpha,\\beta,\\gamma,\\delta». Compare the quartics, including zero for the missing linear term.',
          'மூலங்கள் «\\alpha,\\beta,\\gamma,\\delta» என்க. விடுபட்ட நேரியல் உறுப்பிற்குப் பூச்சியக் கெழு கொடுத்து நான்காம் படிச் சமன்பாடுகளை ஒப்பிடுவோம்.',
          'ax^4+bx^3+cx^2+dx+e=0|2x^4-8x^3+6x^2-3=0|a=2|b=-8|c=6|d=0|e=-3'),
        [b('Use the sum and all six distinct pair products.', 'கூடுதலையும் ஆறு வெவ்வேறு இணைகளின் பெருக்கல் பலன்களையும் பயன்படுத்துவோம்.',
           values([SUM+r'+\delta|-\dfrac ba|-\dfrac{-8}2|4', FOUR+r'|\dfrac ca|\dfrac62|3'])),
         b('Each cross product occurs twice, once in each order. Subtract these terms.',
           'ஒவ்வோர் இணையின் பெருக்கல் பலனும் வரிசை மாறி இருமுறை வரும். அவற்றைக் கழிக்க.',
           r'(\alpha+\beta+\gamma+\delta)^2='+SQUARES+r'+\delta^2+2('+FOUR+r')|\Sigma_1^2='+SQUARES+r'+\delta^2+2\Sigma_2|'
           +SQUARES+r'+\delta^2=\Sigma_1^2-2\Sigma_2|\sum r_i^2=(4)^2-2(3)|\sum r_i^2=16-2(3)|\sum r_i^2=16-6|\sum r_i^2=10')],
        b('The first two symmetric functions suffice even when the individual roots are unknown.',
          'தனித்தனி மூலங்கள் தெரியாவிட்டாலும் முதல் இரு சமச்சீர்ச் சார்புகளே போதும்.'))


def ratio():
    eq = 'x^3-9x^2+14x+24=0'
    check = b('Divide both terms of the ratio by 2.', 'விகிதத்தின் இரு உறுப்புகளையும் 2-ஆல் வகுக்க.', '6:4=3:2')
    return [
        method(b(r'For ratio 3:2 use a common nonzero scale «\beta». Call the remaining root «\alpha».',
                 r'3:2 விகிதத்திற்கு பூச்சியமற்ற பொதுப் பெருக்கி «\beta» என்க. மீதமுள்ள மூலம் «\alpha» என்க.',
                 eq+r'|\beta\ne0|\alpha,\ 3\beta,\ 2\beta'), [
            b('Match all three coefficients.', 'மூன்று கெழுக்களையும் ஒப்பிடுக.',
              r'\Sigma_1=-\dfrac{-9}1|\alpha+3\beta+2\beta=9|\alpha+5\beta=9\quad(1)|\alpha=9-5\beta|'
              r'\Sigma_2=\dfrac{14}1|\alpha(3\beta)+(3\beta)(2\beta)+(2\beta)\alpha=14|3\alpha\beta+6\beta^2+2\alpha\beta=14|'
              r'5\alpha\beta+6\beta^2=14\quad(2)|\Sigma_3=-\dfrac{24}1|\alpha(3\beta)(2\beta)=-24|6\alpha\beta^2=-24\quad(3)'),
            b('Substitute (1) into (2). Collect powers, then reverse every sign.',
              '(1)-ஐ (2)-ல் பிரதியிடுக. ஒத்த உறுப்புகளைச் சேர்த்து எல்லாக் குறிகளையும் மாற்றுக.',
              r'5(9-5\beta)\beta+6\beta^2=14|45\beta-25\beta^2+6\beta^2=14|45\beta-19\beta^2=14|-19\beta^2+45\beta-14=0|19\beta^2-45\beta+14=0'),
            b('Split «-45» into «-38» and «-7». Solve each factor separately.',
              '«-45»-ஐ «-38», «-7» எனப் பிரித்து ஒவ்வொரு காரணியையும் பூச்சியத்திற்குச் சமமாக்குக.',
              r'19\beta^2-38\beta-7\beta+14=0|19\beta(\beta-2)-7(\beta-2)=0|(19\beta-7)(\beta-2)=0|19\beta-7=0|19\beta=7|\beta=\dfrac7{19}|\beta-2=0|\beta=2'),
            b('Both candidates satisfy (1) and (2). Reject the first because its positive product contradicts (3).',
              '(1), (2) இரண்டையும் இரு மதிப்புகளும் நிறைவு செய்கின்றன. முதல் மதிப்பில் பெருக்கல் பலன் நேர்மம் என்பதால் (3)-க்குப் பொருந்தாது.',
              r'\beta=\dfrac7{19}|\alpha=9-5\left(\dfrac7{19}\right)|\alpha=9-\dfrac{35}{19}|\alpha=\dfrac{136}{19}|6\alpha\beta^2>0'),
            b('The second passes the product test. Recover the other two roots.',
              'இரண்டாவது மதிப்பு (3)-க்குப் பொருந்துகிறது. மற்ற இரு மூலங்களையும் காண்போம்.',
              r'\beta=2|\alpha=9-5(2)|\alpha=9-10|\alpha=-1|6\alpha\beta^2=6(-1)(2)^2|6\alpha\beta^2=-6(4)|6\alpha\beta^2=-24|3\beta=3(2)|3\beta=6|2\beta=2(2)|2\beta=4')], check),
        method(b('For this monic integer polynomial the Rational Root Theorem allows only signed divisors of 24. Test candidates before accepting them.',
                 'முதன்மைக் கெழு ஒன்றான இம்முழு எண் கெழுப் பல்லுறுப்புக்கோவைக்கு விகிதமுறு மூலத் தேற்றப்படி 24-ன் நேர்ம, எதிர்ம வகுத்திகளே வாய்ப்புகள். அவற்றைச் சோதிப்போம்.',
                 r'f(x)=x^3-9x^2+14x+24|f(x)=0|\pm1,\pm2,\pm3,\pm4,\pm6,\pm8,\pm12,\pm24'), [
            b('The first fails. The second gives zero, so «x+1» is a factor.',
              'முதல் மதிப்பில் பூச்சியம் கிடைக்கவில்லை. இரண்டாவதில் பூச்சியம் கிடைப்பதால் «x+1» ஒரு காரணி.',
              'f(1)=1-9+14+24|f(1)=30|f(-1)=-1-9-14+24|f(-1)=-24+24|f(-1)=0'),
            synthetic(-1,[1,-9,14,24]),
            b('Split «-10» into «-6» and «-4». Restore the first factor and solve each case.',
              '«-10»-ஐ «-6», «-4» எனப் பிரிக்க. முதல் காரணியையும் சேர்த்து ஒவ்வொரு மூலத்தையும் காண்க.',
              'Q(x)=x^2-10x+24|x^2-10x+24=0|x^2-6x-4x+24=0|x(x-6)-4(x-6)=0|(x-6)(x-4)=0|(x+1)(x-6)(x-4)=0|'
              'x+1=0|x=-1|x-6=0|x=6|x-4=0|x=4')], check),
        method(b('Test «-1» first. Odd powers change sign and even powers, including the constant, keep theirs. Call the odd and even coefficient sums O and E. Equal sums give a zero.',
                 'முதலில் «-1»-ஐச் சோதிப்போம். ஒற்றைப்படி உறுப்புகளின் குறி மாறும். மாறிலி உட்பட இரட்டைப்படி உறுப்புகளின் குறி மாறாது. ஒற்றை, இரட்டைப் படிக் கெழுக்களின் கூடுதல்கள் O, E என்க. இவை சமமெனில் மதிப்பு பூச்சியம்.',
                 eq+r'|O=1+14|O=15|E=-9+24|E=15|f(-1)=E-O|f(-1)=15-15|f(-1)=0|x=-1'), [
            b('Try the other two roots in ratio 3:2. This is provisional because «-1» could belong to the pair.',
              'மற்ற இரு மூலங்களும் 3:2 விகிதத்தில் உள்ளதாக முதலில் கொள்வோம். «-1» கூட அந்த இணையில் இருக்கலாம் என்பதால் இதைச் சரிபார்க்க வேண்டும்.',
              r'\Sigma_1=-\dfrac{-9}1|\Sigma_1=9|-1+3\alpha+2\alpha=9|-1+5\alpha=9|5\alpha=9+1|5\alpha=10|\alpha=\dfrac{10}5|\alpha=2|3\alpha=3(2)|3\alpha=6|2\alpha=2(2)|2\alpha=4'),
            b('Check both unused coefficients and the ratio before accepting the triple.',
              'மூன்று மூலங்களையும் ஏற்குமுன் மீதமுள்ள இரு கெழுக்களையும் விகிதத்தையும் சரிபார்ப்போம்.',
              r'\Sigma_2=(-1)(6)+(6)(4)+(4)(-1)|\Sigma_2=-6+24-4|\Sigma_2=18-4|\Sigma_2=14|'
              r'\Sigma_3=(-1)(6)(4)|\Sigma_3=(-6)(4)|\Sigma_3=-24|6:4=3:2')],
            b('All three relations recover the monic cubic, including multiplicities. If any check failed we would change the pairing or divide exactly.',
              'மூன்று தொடர்புகளும் மூலங்களின் மடங்குகளுடன் அதே முப்படிச் சமன்பாட்டைத் தருகின்றன. ஏதேனும் தவறினால் இணையை மாற்றியோ வகுத்தோ தீர்க்க வேண்டும்.'))]


def cyclic():
    return method(
        b('For the cubic with roots «\\alpha,\\beta,\\gamma» we need a nonzero leading coefficient and three nonzero roots. The product shows why d cannot vanish.',
          '«\\alpha,\\beta,\\gamma» மூலங்களுள்ள முப்படிச் சமன்பாட்டில் முதன்மைக் கெழுவும் மூன்று மூலங்களும் பூச்சியமாகக் கூடாது. எனவே பெருக்கல் பலனால் d பூச்சியமாகாது.',
          r'ax^3+bx^2+cx+d=0|a\ne0|d\ne0|'+values([SUM+r'|-\dfrac ba', PAIRS+r'|\dfrac ca', PRODUCT+r'|-\dfrac da'])),
        [b('Let T denote the cyclic sum. Multiply numerator and denominator in turn by «\\alpha,\\beta,\\gamma» to obtain the same nonzero denominator.',
           'சுழற்சி முறைக் கூடுதல் T என்க. ஒரே பூச்சியமற்ற பகுதியைப் பெற முறையே «\\alpha,\\beta,\\gamma» ஆகியவற்றால் தொகுதியையும் பகுதியையும் பெருக்குக.',
           r'T=\sum_{\rm cyc}\dfrac{\alpha}{\beta\gamma}|T=\dfrac{\alpha}{\beta\gamma}+\dfrac{\beta}{\gamma\alpha}+\dfrac{\gamma}{\alpha\beta}|'
           r'T=\dfrac{\alpha^2}{\alpha\beta\gamma}+\dfrac{\beta^2}{\alpha\beta\gamma}+\dfrac{\gamma^2}{\alpha\beta\gamma}|'
           r'T=\dfrac{\alpha^2+\beta^2+\gamma^2}{\alpha\beta\gamma}'),
         b('Expanding the square counts each pair twice. Subtract both copies.',
           'வர்க்கத்தை விரிக்க ஒவ்வோர் இணையும் இருமுறை வரும். அந்த இரு மடங்கையும் கழிக்க.',
           r'\Sigma_1^2=(\alpha+\beta+\gamma)^2|\Sigma_1^2='+SQUARES+'+2('+PAIRS+')|'+SQUARES+
           r'=\Sigma_1^2-2\Sigma_2|T=\dfrac{\Sigma_1^2-2\Sigma_2}{\Sigma_3}'),
         b('Use the coefficients. Put the numerator over «a^2», then multiply by the reciprocal of the denominator.',
           'கெழுக்களைப் பிரதியிடுக. தொகுதியில் பொதுப் பகுதி «a^2» எனக் கொண்டு பின் பகுதியின் தலைகீழியால் பெருக்குக.',
           r'T=\dfrac{(-\frac ba)^2-2(\frac ca)}{-\frac da}|T=\dfrac{\frac{b^2}{a^2}-\frac{2c}a}{-\frac da}|'
           r'T=\dfrac{\frac{b^2-2ac}{a^2}}{-\frac da}|T=\dfrac{b^2-2ac}{a^2}\cdot\dfrac{-a}{d}|'
           r'T=-\dfrac{b^2-2ac}{ad}|T=\dfrac{2ac-b^2}{ad}')],
        b('The cyclic sum uses ∑. The indexed Σ symbols name symmetric functions. The result requires «ad\\ne0».',
          'சுழற்சி முறையில் கூட்ட ∑ பயன்படும். குறியீட்டெண் கொண்ட Σ சமச்சீர்ச் சார்பைக் குறிக்கும். விடைக்கு «ad\\ne0» தேவை.'))


def quadratic():
    return method(
        b('Compare quartics. Four negative root factors give a positive sign on the product.',
          'நான்காம் படிச் சமன்பாடுகளை ஒப்பிடுக. நான்கு எதிர்மக் குறிகளால் மூலங்களின் பெருக்கல் பலனுக்கு நேர்மக் குறி கிடைக்கும்.',
          r'ax^4+bx^3+cx^2+dx+e=0|2x^4+5x^3-7x^2+0x+8=0|\Sigma_1=-\dfrac ba|\Sigma_1=-\dfrac52|\Sigma_4=\dfrac ea|\Sigma_4=\dfrac82|\Sigma_4=4'),
        [b('Use the sum and product as the two new roots. Subtract each from x.',
           'கூடுதலும் பெருக்கல் பலனும் புதிய மூலங்கள். ஒவ்வொன்றையும் x-லிருந்து கழிக்க.',
           r'r_1=-\dfrac52|r_2=4|(x-r_1)(x-r_2)=0|(x-(-\dfrac52))(x-4)=0|(x+\dfrac52)(x-4)=0|'
           r'x^2-4x+\dfrac52x-10=0|x^2+\left(-4+\dfrac52\right)x-10=0|x^2+\dfrac{-8+5}2x-10=0|x^2-\dfrac32x-10=0'),
         b('Multiply every term by 2 for integer coefficients. A nonzero multiplier preserves the roots.',
           'முழு எண் கெழுக்களுக்காக ஒவ்வோர் உறுப்பையும் 2-ஆல் பெருக்குக. பூச்சியமற்ற எண்ணால் பெருக்கினால் மூலங்கள் மாறா.',
           '2x^2-3x-20=0')],
        b('In the equivalent factored form each required root makes one factor zero.',
          'சமான காரணிப்படுத்திய வடிவில் ஒவ்வொரு மூலமும் ஒரு காரணியைப் பூச்சியமாக்கும்.',
          r'(2x+5)(x-4)=0|2(-\dfrac52)+5=0|4-4=0'))


def common():
    conditions = b(
        'Subtracting shows that equal linear coefficients force identical equations. In that case neither ratio is defined. For distinct equations with equal constants the common root and both constants are zero. Only the ratio with denominator «p^{\\prime}-p» applies then.',
        'கழித்துப் பார்த்தால் நேரியல் கெழுக்கள் சமமானால் சமன்பாடுகள் ஒன்றே. அப்போது இரு விகிதங்களும் வரையறுக்கப்படா. வெவ்வேறு சமன்பாடுகளின் மாறிலிகள் சமமெனில் பொது மூலமும் இரு மாறிலிகளும் பூச்சியம். அப்போது «p^{\\prime}-p» பகுதியுள்ள விகிதம் மட்டுமே பொருந்தும்.',
        r"(p-p')r=q'-q")
    both = r"p\ne p'|q\ne q'|r=\dfrac{pq'-p'q}{q-q'}|r=\dfrac{q-q'}{p'-p}"
    equal = r"\dfrac{pq'-p'q}{q-q'}=\dfrac{q-q'}{p'-p}"
    ans = b('For both expressions to apply, require', 'இரு கோவைகளும் பொருந்தத் தேவையான நிபந்தனைகளும் பொது மூலமும்', both)
    return [
        method(b('Let r be the common root. The equations are homogeneous linear relations in «r^2,r,1». Write their coefficients in this order.',
                 'பொது மூலம் r என்க. «r^2,r,1» ஆகியவற்றில் இவை ஒருபடித்தான நேரியல் தொடர்புகள். அதே வரிசையில் கெழுக்களை எழுதுக.',
                 r"r^2+pr+q=0\quad(1)|r^2+p'r+q'=0\quad(2)|\begin{pmatrix}1&p&q\\1&p'&q'\end{pmatrix}"), [
            conditions,
            b('Assume both coefficient differences are nonzero. Take columns in cyclic order 23, 31, 12. Subtract the off-diagonal product from the diagonal product.',
              'இரு கெழு வித்தியாசங்களும் பூச்சியமல்ல என்க. நிரல்களை 23, 31, 12 எனச் சுழற்சி முறையில் எடுக்க. முதன்மை மூலைவிட்டப் பெருக்கல் பலனிலிருந்து மற்றதைக் கழிக்க.',
              r"p\ne p'|q\ne q'|D_1=\begin{vmatrix}p&q\\p'&q'\end{vmatrix}|D_1=pq'-p'q|"
              r"D_2=\begin{vmatrix}q&1\\q'&1\end{vmatrix}|D_2=q-q'|D_3=\begin{vmatrix}1&p\\1&p'\end{vmatrix}|D_3=p'-p"),
            b('Cross-multiply without dividing. Subtract (1) from (2), then subtract p times (2) from p′ times (1) to eliminate the linear terms.',
              'வகுக்காமல் குறுக்குப் பெருக்கல் செய்வோம். (2)-லிருந்து (1)-ஐக் கழிக்க. பின் நேரியல் உறுப்புகளை நீக்க (1)-ஐ p′-ஆலும் (2)-ஐ p-ஆலும் பெருக்கிக் கழிக்க.',
              r"(p'-p)r=q-q'|D_3r=D_2|(p'-p)r^2+p'q-pq'=0|D_3r^2=D_1"),
            b('Since «D_2» and «D_3» are nonzero, r and «D_1» are nonzero too. Replace one factor of «D_3r» by «D_2».',
              '«D_2», «D_3» பூச்சியமல்ல என்பதால் r, «D_1» ஆகியவையும் பூச்சியமல்ல. «D_3r»-க்குப் பதிலாக «D_2»-ஐ எழுதுக.',
              r"D_2r=D_1|r=\dfrac{D_1}{D_2}|r=\dfrac{pq'-p'q}{q-q'}|r=\dfrac{D_2}{D_3}|r=\dfrac{q-q'}{p'-p}|"+equal)],
            b('The two eliminations determine the same root. The cyclic order fixes the signs.',
              'இரு நீக்கல் முறைகளும் ஒரே மூலத்தைத் தரும். சுழற்சி வரிசை குறிகளைத் தீர்மானிக்கும்.'), ans),
        method(b('Call the common root «\\alpha» and subtract the second equation from the first.',
                 'பொது மூலம் «\\alpha» என்க. முதல் சமன்பாட்டிலிருந்து இரண்டாவதைக் கழிக்க.',
                 r"\alpha^2+p\alpha+q=0|\alpha^2+p'\alpha+q'=0|(p-p')\alpha+q-q'=0|(p-p')\alpha=q'-q|r=\alpha"), [
            conditions,
            b('Assume both differences are nonzero. Reverse both signs for (A). Denote the other roots by «\\beta» and «\\gamma».',
              'இரு வித்தியாசங்களும் பூச்சியமல்ல என்க. (A) பெறத் தொகுதி, பகுதி இரண்டின் குறிகளையும் மாற்றுக. மற்ற மூலங்கள் «\\beta», «\\gamma» என்க.',
              r"p\ne p'|q\ne q'|\alpha=\dfrac{q'-q}{p-p'}|\alpha=\dfrac{q-q'}{p'-p}\quad(A)|"
              r"\Sigma_1^{(1)}=\alpha+\beta|\alpha+\beta=-p|\Sigma_2^{(1)}=\alpha\beta|\alpha\beta=q|"
              r"\Sigma_1^{(2)}=\alpha+\gamma|\alpha+\gamma=-p'|\Sigma_2^{(2)}=\alpha\gamma|\alpha\gamma=q'"),
            b('Multiply the products by «\\gamma» and «\\beta» respectively. Their left sides agree, even if «\\beta» or «\\gamma» is zero.',
              'பெருக்கல் பலன்களை முறையே «\\gamma», «\\beta» ஆல் பெருக்குக. «\\beta» அல்லது «\\gamma» பூச்சியமாக இருந்தாலும் இடப்பக்கங்கள் சமம்.',
              r"\alpha\beta\gamma=\gamma q|\alpha\gamma\beta=\beta q'|\beta q'=\gamma q|\beta q'-\gamma q=0"),
            b('Multiply the sums by q′ and q. Subtract and cancel the group just found.',
              'கூடுதல்களை முறையே q′, q ஆல் பெருக்கிக் கழிக்க. இப்போது கண்ட தொகுதி பூச்சியம்.',
              r"\alpha q'+\beta q'=-pq'|\alpha q+\gamma q=-p'q|\alpha q'+\beta q'-\alpha q-\gamma q=p'q-pq'|"
              r"\alpha(q'-q)+(\beta q'-\gamma q)=p'q-pq'|\alpha(q'-q)=p'q-pq'|\alpha=\dfrac{p'q-pq'}{q'-q}|\alpha=\dfrac{pq'-p'q}{q-q'}\quad(B)|"+equal)],
            b('Both (A) and (B) give «\\alpha» without dividing by either of the other roots.',
              'மற்ற இரு மூலங்களாலும் வகுக்காமலே (A), (B) இரண்டும் «\\alpha»-ஐத் தருகின்றன.'), ans)]


def tree():
    return [
        method(b('Let x metres be the standing height. The two positive lengths total 12 m, so the cut piece measures «12-x» metres.',
                 'நிற்கும் பகுதியின் உயரம் x மீட்டர் என்க. இரு நேர்ம நீளங்களின் கூடுதல் 12 மீ. எனவே முறிந்த பகுதியின் நீளம் «12-x» மீட்டர்.', '0<x<12'),
               [b('The standing height is the cube root of the cut length. Cubing preserves equality in both directions for real numbers.',
                  'நிற்கும் உயரம் முறிந்த பகுதியின் நீளத்தின் கனமூலம். மெய்யெண்களில் கனப்படுத்தலும் கனமூலம் காணுதலும் ஒன்றுக்கொன்று நேர்மாறு.',
                  r'x=\sqrt[3]{12-x}|x^3=(\sqrt[3]{12-x})^3|x^3=12-x|x^3+x-12=0')],
               b('The left side increases strictly and changes sign between 2 and 3. The unique height x determines the cut length y in metres.',
                 'இடப்பக்கம் கண்டிப்பாக அதிகரித்து 2, 3 இடையே குறி மாறுகிறது. ஒரே உயரம் x மூலம் முறிந்த நீளம் y மீட்டரில் கிடைக்கும்.',
                 '2^3+2-12=-2|3^3+3-12=18|y=12-x|y=x^3'), figure='standing'),
        method(b('Instead let y metres be the cut length. The standing height is «12-y» metres.',
                 'மாறாக முறிந்த பகுதியின் நீளம் y மீட்டர் என்க. நிற்கும் உயரம் «12-y» மீட்டர்.', '0<y<12'),
               [b('Cube both sides and expand the difference.', 'இருபுறமும் கனப்படுத்தி வித்தியாசத்தின் கனத்தை விரிக்க.',
                  r'12-y=\sqrt[3]y|(12-y)^3=(\sqrt[3]y)^3|(12-y)^3=y|'+CUBE+
                  r'|12^3-3(12)^2y+3(12)y^2-y^3=y|1728-432y+36y^2-y^3=y|y-1728+432y-36y^2+y^3=0|y^3-36y^2+432y+y-1728=0|y^3-36y^2+433y-1728=0')],
               b('Use the total length to recover the same standing height.', 'மொத்த நீளத்திலிருந்து அதே நிற்கும் உயரத்தைப் பெறலாம்.', 'y=12-x|x=12-y'),
               b('The root y gives the cut length. The standing height is «12-y» metres.',
                 'மூலம் y முறிந்த நீளத்தைத் தரும். நிற்கும் உயரம் «12-y» மீட்டர்.', 'y^3-36y^2+433y-1728=0|0<y<12'), figure='cut')]


def supplements():
    return [
        dict(id='radicals', en='Review Q9 · Principal square roots', ta='மீளாய்வு 9 · முதன்மை வர்க்கமூலங்கள்', steps=[
            b('Supplement to the 2025 exercise. For roots p and q, test the claim that T is always zero.',
              '2025 பயிற்சிக்கான கூடுதல் வினா. p, q மூலங்கள் எனில் T எப்போதும் பூச்சியமா எனச் சோதிப்போம்.',
              r'lx^2+nx+n=0|l\ne0|n\ne0|p+q=-\dfrac nl|pq=\dfrac nl|T=\sqrt{\dfrac pq}+\sqrt{\dfrac qp}+\sqrt{\dfrac nl}'),
            b('Take «l=1» and «n=4». Both roots are «-2», so both ratios are positive.',
              '«l=1», «n=4» என்க. இரு மூலங்களும் «-2» என்பதால் இரு விகிதங்களும் நேர்மம்.',
              r'x^2+4x+4=0|(x+2)^2=0|p=-2|q=-2|T=\sqrt1+\sqrt1+\sqrt4|T=1+1+2|T=4|4\ne0'),
            b('The claim is false for principal square roots. Positive inputs have positive principal roots. Splitting radicals across products or quotients with negative or complex inputs can change the value. We cannot choose signs just to force cancellation.',
              'முதன்மை வர்க்கமூலங்களுக்குக் கூற்று தவறு. நேர்ம எண்ணின் முதன்மை வர்க்கமூலம் நேர்மம். எதிர்ம அல்லது கலப்பு எண்களின் பெருக்கல், வகுத்தலில் வர்க்கமூலத்தைப் பிரித்தால் மதிப்பு மாறலாம். பூச்சியம் பெற விருப்பம்போல் குறிகளைத் தேர்ந்தெடுக்க இயலாது.')]),
        dict(id='number', en='Review Q11 · A number and its cube root', ta='மீளாய்வு 11 · எண்ணும் அதன் கனமூலமும்', steps=[
            b('Supplement to the 2025 exercise. A real number x and its cube root add to 6. Isolate the radical. Cubing is reversible on the real line.',
              '2025 பயிற்சிக்கான கூடுதல் வினா. ஒரு மெய்யெண் x மற்றும் அதன் கனமூலத்தின் கூடுதல் 6. கனமூலத்தைத் தனிப்படுத்துக. மெய்யெண்களில் கனப்படுத்தியதை மீட்டுப் பெறலாம்.',
              r'x+\sqrt[3]x=6|\sqrt[3]x=6-x|(\sqrt[3]x)^3=(6-x)^3|x=(6-x)^3'),
            b('Expand and move all terms to the left. Include the original x when collecting linear terms.',
              'விரித்து எல்லா உறுப்புகளையும் இடப்பக்கம் கொண்டு வருக. நேரியல் உறுப்புகளைக் கூட்டும்போது முதலில் இருந்த x-ஐயும் சேர்க்க.',
              CUBE+'|x=6^3-3(6)^2x+3(6)x^2-x^3|x=216-3(36)x+18x^2-x^3|x=216-108x+18x^2-x^3|'
              'x-216+108x-18x^2+x^3=0|x^3-18x^2+108x+x-216=0|x^3-18x^2+109x-216=0')])]


def teacher_notes(rows):
    """Compile for the full reader only. Leave the approved Gold snapshot intact."""
    from gold import chapter
    groups = {'1':[box()], '4':reciprocal(), '5':[squares()], '6':ratio(),
              '7':[cyclic()], '8':[quadratic()], '9':common(), '10':tree()}
    for part in ('i','ii','iii'):
        groups['2-'+part] = [construct(part)]
        groups['3-'+part] = [transform(part)]
    notes = [item for item in chapter(3, rows) if item['id'] in ('vieta', 'rational', 'multiplicity', 'structure')]
    for q in rows:
        if q['exercise'] != '3.1':
            continue
        q['guruMethods'] = groups.pop(q['key'])
        if q['key']=='1':
            q['rules'] = notes
            q['supplements'] = supplements()
    if groups or len(notes)!=4:
        raise ValueError('Missing Exercise 3.1 reference or question')
