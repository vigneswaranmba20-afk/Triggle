"""Derive the Descartes displays, sign connectors and bounds from one coefficient list."""
from .guru_equations import b, method


def polynomial(terms, negative=False):
    pieces = []
    for power, coefficient in terms:
        if not coefficient:
            continue
        sign = '-' if coefficient < 0 else '+' if pieces else ''
        atom = '(-x)' if negative else 'x'
        value = str(abs(coefficient)) if not power or abs(coefficient) != 1 else ''
        if power:
            value += atom + (f'^{{{power}}}' if power > 1 else '')
        pieces.append(sign+value)
    return pieces


def display(lhs, pieces):
    # Preserve a single equality, wrapping only between complete signed terms.
    rows = [lhs+'=']
    for term in pieces:
        if len(rows[-1]+term) > 31:
            rows.append('')
        rows[-1] += term
    if len(rows) == 1:
        return rows[0]
    return r'\begin{aligned}&'+r'\\&\quad{}'.join(rows)+r'\end{aligned}'


def count(terms, name='P', part=''):
    reflected = [(k, (-1)**k*c) for k,c in terms]
    zero = terms[-1][0]
    degree = terms[0][0]
    label = name+'(-x)'
    result = [
        b(part+'Read the nonzero coefficients in descending order. Odd powers change sign on substitution. Even powers and the constant keep their signs.',
          part+'இறங்குவரிசையில் பூச்சியமற்ற கெழுக்களைப் படிக்க. பிரதியிடும்போது ஒற்றைப்படி உறுப்புகளின் குறி மாறும். இரட்டைப்படி உறுப்புகளும் மாறிலியும் குறி மாறா.',
          '|'.join([display(name+'(x)', polynomial(terms)), display(label, polynomial(terms, True)),
                    display(label, polynomial(reflected))]))]
    counts = []
    for data, symbol, roots, variable in [(terms,'S','p','n'),(reflected,"S'",'q','m')]:
        signs = ['+' if c>0 else '−' for k,c in data if c]
        changes = sum(a!=b for a,b in zip(signs,signs[1:]))
        counts.append(changes)
        choices = list(range(changes,-1,-2))
        rows = [f'{symbol}={changes}', f'{roots}={changes}-2{variable}']
        if len(choices)>1:
            rows.append(roots+r'\in\{'+','.join(map(str,choices))+r'\}')
            block = b('Subtract successive even numbers, stopping before the count becomes negative. These are possible counts.',
                      'வரிசையாக இரட்டை எண்களைக் கழிக்க. குறை மதிப்புக்கு முன் நிறுத்துக. இவை சாத்தியமான எண்ணிக்கைகள்.', '|'.join(rows))
        else:
            rows.append(f'{roots}={changes}')
            block = b('Subtracting two would make the count negative. The count is exact.',
                      'இரண்டைக் கழித்தால் குறை எண் கிடைக்கும். எனவே இதுவே துல்லியமான எண்ணிக்கை.', '|'.join(rows))
        block['variations'] = dict(label=name+'(x)' if roots=='p' else label, signs=signs, count=changes)
        block['sideWork'] = {'1':[f'{changes}-{2*i}={v}' for i,v in enumerate(choices)]}
        result.append(block)
    if zero:
        quotient = [(k-zero,c) for k,c in terms]
        factor = 'x' if zero==1 else f'x^{zero}'
        check = display('H(x)',polynomial(quotient))
        rows = [f'{name}(x)={factor}H(x)',check,f'H(0)={terms[-1][1]}'+r'\ne0',f'z={zero}']
        result.append(b('Extract the highest power of «x». The remaining factor is nonzero at zero, so the exponent gives the exact multiplicity.',
                        '«x» இன் மிக உயர்ந்த பொதுவான அடுக்கை வெளியே எடுக்க. மீதிக் காரணி பூச்சியத்தில் பூச்சியமல்ல. எனவே அடுக்கே பூச்சிய மூலத்தின் மடங்கு.',
                        '|'.join(rows)))
    else:
        result.append(b('The constant term excludes zero.', 'மாறிலி உறுப்பு பூச்சியமல்ல. எனவே பூச்சியம் மூலமல்ல.',
                        f'{name}(0)={terms[-1][1]}'+r'\ne0|z=0'))
    maximum = sum(counts)+zero
    relation = '=' if max(counts)<2 else r'\le '
    lower = '=' if max(counts)<2 else r'\ge '
    result.append(b('Count the zero roots «z» with the positive and negative roots to find the real count «R». Subtract from the degree to bound the non-real count «N».',
                    'மிகை, குறை மூலங்களுடன் பூச்சிய மூலங்களின் எண்ணிக்கை «z» ஐக் கூட்டினால் மெய் மூலங்களின் எண்ணிக்கை «R» கிடைக்கும். படியிலிருந்து கழித்து மெய்யற்ற மூலங்களின் எண்ணிக்கை «N» இன் வரம்பைக் காண்க.',
                    f'd={degree}|R=p+q+z|R{relation}{counts[0]}+{counts[1]}+{zero}|R{relation}{maximum}|'
                    f'N=d-R|N{lower}{degree}-{maximum}|N{lower}{degree-maximum}'))
    return result


def descartes(steps):
    return method(
        b('Apply Descartes’ rule of signs to a real polynomial. Ignore zeros. Count changes in «P(x)» for positive roots and in «P(-x)» for negative roots. Use independent nonnegative integers. Count multiplicities throughout.',
          'மெய்க் கெழுக்களுள்ள கோவைக்கு டெஸ்கார்ட்டே விதியைப் பயன்படுத்துக. பூச்சியக் கெழுக்களைத் தவிர்க்க. மிகை மூலங்களுக்கு «P(x)» இலும் குறை மூலங்களுக்கு «P(-x)» இலும் குறி மாற்றங்களை எண்ணுக. இரு குறையற்ற முழு எண்களையும் தனித்தனியே தேர்ந்தெடுக்க. மடங்குகளுடன் எண்ணுக.',
          r'S-p=2n|p=S-2n\ge0|S^{\prime}-q=2m|q=S^{\prime}-2m\ge0|n,m\in\{0,1,2,\ldots\}'),
        steps,
        b('The fundamental theorem of algebra gives as many complex roots as the degree, counting multiplicity. Non-real roots of a real polynomial occur in conjugate pairs.',
          'இயற்கணித அடிப்படைத் தேற்றப்படி மடங்குகளுடன் எண்ணும் போது கலப்பெண் மூலங்களின் எண்ணிக்கை கோவையின் படிக்குச் சமம். மெய்க் கெழுக்கள் உள்ளதால் மெய்யற்ற மூலங்கள் இணை எண்களாக வரும்.'))


def routes():
    graphs = count([(2,1),(1,-5),(0,6)])
    graphs.append(b('The first parabola crosses the axis twice. Its minimum is below the axis.',
                    'முதல் பரவளையம் அச்சை இருமுறை வெட்டுகிறது. அதன் சிறுமம் அச்சுக்குக் கீழே உள்ளது.',
                    r'P(x)=(x-2)(x-3)|x=2\quad\lor\quad x=3|P(\dfrac52)=-\dfrac14|p=2,\ q=0,\ N=0'))
    graphs += count([(2,1),(1,-5),(0,16)],'Q')
    graphs.append(b('The second parabola has the same sign bounds. Its minimum is positive, so the graph never meets the horizontal axis.',
                    'இரண்டாம் பரவளையத்திற்கும் அதே வரம்புகள். சிறுமம் மிகை என்பதால் கிடைமட்ட அச்சை வெட்டாது.',
                    r'\Delta=(-5)^2-4(1)(16)|\Delta=25-64|\Delta=-39|Q(x)=(x-\dfrac52)^2+\dfrac{39}4|p=0,\ q=0,\ N=2'))
    fourth = count([(9,1),(8,-5),(7,-14)])
    fourth.append(b('Factor the remaining quadratic to verify both signs.',
                    'மீதமுள்ள இருபடியைக் காரணிப்படுத்தி இரு குறிகளையும் சரிபார்க்க.',
                    'H(x)=(x-7)(x+2)|x=7,-2'))
    last = count([(2018,1),(1950,1947),(8,15),(6,26),(0,2019)],part='(i) ')
    last += count([(5,1),(4,-19),(3,2),(2,5),(0,11)],part='(ii) ')
    last.append(b('One is a root, excluding zero positive roots. The even count must therefore be two.',
                  'ஒன்று ஒரு மூலம். எனவே மிகை மூலங்களின் எண்ணிக்கை பூச்சியமாகாது. சாத்தியமான இரட்டை எண் இரண்டு மட்டுமே.',
                  'P(1)=1-19+2+5+11|P(1)=0|p=2|q=1|N=5-3|N=2'))
    return {key:[descartes(steps)] for key,steps in {
        'ex3.6-q1':count([(9,9),(8,-4),(7,4),(6,-3),(5,2),(3,1),(2,7),(1,7),(0,2)]),
        'ex3.6-q2':graphs,
        'ex3.6-q3':count([(9,1),(5,-5),(4,4),(2,2),(0,1)]),
        'ex3.6-q4':fourth,
        'ex3.6-q5':count([(9,1),(7,9),(5,7),(3,5),(1,3)]),
        'example-3.30':count([(9,9),(5,2),(4,-1),(2,-7),(0,2)]),
        'example-3.31':last,
    }.items()}
