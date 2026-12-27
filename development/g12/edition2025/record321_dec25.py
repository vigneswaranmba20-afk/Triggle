"""Record 321, 25 December. Canonical revisions for the bilingual reader.

The approved release and its scope are documented in RECORD_321.md.
Each correction is scoped by route, not a substitution over the textbook.
"""
from copy import deepcopy
from content import block as B, pair
from .ch2_exam_revision import stage
from .rajeswaran import solution, step


def marked(q, steps):
    q['examSteps'] = steps
    q['quick'] = [B(s['en'], s['ta'], *s['math']) for s in steps]


def guided(q, steps, notes):
    marked(q, steps)
    q['walkthroughs'] = [notes]
    q.setdefault('detailWhy', q['deep'][0])


def square_roots(by):
    for key, a, b, m, u, v, squared in [
        ('example-2.17', 6, -8, 10, r'2\sqrt2', r'\sqrt2', '8-2-8i'),
        ('ex2.5-q10-i', 4, 3, 5, r'\dfrac3{\sqrt2}', r'\dfrac1{\sqrt2}', r'\dfrac{9-1+6i}2'),
        ('ex2.5-q10-ii', -6, 8, 10, r'\sqrt2', r'2\sqrt2', '2-8+8i'),
        ('ex2.5-q10-iii', -5, -12, 13, '2', '3', '4-9-12i'),
    ]:
        q = by[key]
        # Keep Record 321's separate component method, exam allocation and radical simplifications.
        simplify = q['walkthroughs'][0][-1]
        x = str(a) if a > 0 else f'({a})'
        sign, opposite = ('+', '-') if b > 0 else ('-', '+')
        target = f'{a}{b:+d}i'
        q['walkthroughs'][0] = [
            B('Read the real part and the signed coefficient of the imaginary unit. Find the modulus.',
              'மெய்ப்பகுதியையும் குறியுடன் கூடிய கற்பனை அலகின் கெழுவையும் எழுதுக. மட்டு காண்க.',
              fr'z=a+ib={target}', fr'a={a},\quad b={b}', r'|z|=\sqrt{a^2+b^2}',
              fr'=\sqrt{{{x}^2+({b})^2}}=\sqrt{{{a*a}+{b*b}}}', fr'=\sqrt{{{m*m}}}={m}'),
            B('The imaginary part is nonzero, so we can use this formula for both square roots.',
              'கற்பனைப் பகுதி பூச்சியமல்ல. எனவே இரு வர்க்கமூலங்களுக்கும் இச்சூத்திரத்தைப் பயன்படுத்தலாம்.',
              r'w^2=z,\quad b\ne0',
              r'w=\pm\left(\sqrt{\frac{|z|+a}{2}}+i\frac{b}{|b|}\sqrt{\frac{|z|-a}{2}}\right)'),
            B('Substitute the signed values. The sign factor tells us whether the components have the same sign.',
              'குறிகளுடன் மதிப்புகளைப் பிரதியிடுக. இரு பகுதிகளின் குறிகள் ஒன்றா வேறா என்பதைக் குறிக்காரணி தீர்மானிக்கிறது.',
              fr'\dfrac b{{|b|}}=\dfrac{{{b}}}{{{abs(b)}}}={b//abs(b)}',
              fr'w=\pm\left(\sqrt{{\frac{{{m}+{x}}}2}}+i\frac{{{b}}}{{{abs(b)}}}\sqrt{{\frac{{{m}-{x}}}2}}\right)',
              fr'=\pm\left(\sqrt{{\frac{{{m+a}}}2}}{sign}i\sqrt{{\frac{{{m-a}}}2}}\right)'),
            simplify,
            B('Write both roots. Squaring either one gives the original number.',
              'இரு மூலங்களையும் எழுதுக. எதை வர்க்கமாக்கினாலும் கொடுத்த எண் கிடைக்கிறது.',
              fr'w_1={u}{sign}{v}i', fr'w_2=-{u}{opposite}{v}i',
              fr'w_1^2={squared}={target}', fr'w_2^2=(-w_1)^2=w_1^2={target}')]
        q['detailCheck'] = B(
            'For a real input, avoid the sign factor. Take ordinary square roots for a positive input and multiply by «i» for a negative input. Zero has just one root.',
            'மெய்யெண்ணுக்குக் குறிக்காரணி தேவையில்லை. நேர்ம எண்ணின் வர்க்கமூலங்களை எடுக்கவும். எதிர்ம எண்ணுக்கு அதன் தனிமதிப்பின் மூலங்களை «i» ஆல் பெருக்குக. பூச்சியத்திற்கு ஒரே மூலம்தான்.',
            r'b=0:\quad a>0\Rightarrow w=\pm\sqrt a', r'a<0\Rightarrow w=\pm i\sqrt{-a}', r'a=0\Rightarrow w=0')


FORM = r'|z-z_0|=R,\quad R>0'
COMPARE = pair('This is of the form «|z-z_0|=R», where «z_0» represents the centre and «R» represents the radius of the circle.',
               'இது «|z-z_0|=R» என்ற வடிவில் உள்ளது. இங்கு «z_0» வட்டத்தின் மையத்தையும் «R» அதன் ஆரத்தையும் குறிக்கின்றன.')


def circles(by):
    for key, centre, point, radius in [
        ('example-2.19', r'\dfrac53-\dfrac i3', r'\left(\dfrac53,-\dfrac13\right)', r'\dfrac43'),
        ('example-2.20', '-2+i', '(-2,1)', '2'),
        ('ex2.6-q4-i', '2+i', '(2,1)', '3'),
        ('ex2.6-q4-ii', '-1+2i', '(-1,2)', '1'),
        ('ex2.6-q4-iii', '2-4i', '(2,-4)', r'\dfrac{8}{3}'),
    ]:
        q = by[key]
        first, last = q['examSteps']
        # Move the old preliminary comparison to the point where it is justified.
        assert first['math'][0].startswith('|z-z_0|')
        first['math'] = first['math'][2:]
        q['derivations'][1][0]['math'] = first['math']
        if key == 'example-2.19':
            q['derivations'][1][0].update(
                en='Factor out «3» and divide both sides by it. Keep the point subtracted from «z» in parentheses.',
                ta='«3» ஐப் பொதுக்காரணியாக எடுத்து இருபுறமும் அதனால் வகுக்கவும். «z» இலிருந்து கழிக்கும் எண்ணை அடைப்புக்குறிக்குள் எழுதுக.')
        comparison = [fr'z_0={centre},\quad R={radius}', fr'z_0\longleftrightarrow {point}']
        last['math'] = [FORM, *comparison]
        q['derivations'][2] = [B(COMPARE['en'], COMPARE['ta'], *last['math'])]
        if key == 'example-2.20':
            inside = r'|z-(-2+i)|<2'
            last['math'].append(inside)
            q['derivations'][2].append(B('The strict inequality selects only the interior. The boundary circle is excluded.',
                                         'கண்டிப்பான சமனின்மையால் வட்டத்தின் உட்பகுதி மட்டுமே கிடைக்கும். எல்லை வட்டம் சேராது.', inside))
        if key.startswith('ex2.6'):
            q['answer']['math'] = [point + r',\quad R=' + radius]
        marked(q, [first, last])

    q = by['ex2.9-q7']
    boundary = [r'|z-(2-i)|=2', FORM, r'z_0=2-i,\quad R=2']
    q['derivations'][1].insert(0, B('Use equality for the boundary. Compare with the circle form to read its centre and radius. The given disk includes its boundary.',
                                     'எல்லைக்குச் சமத்துவத்தைப் பயன்படுத்துக. வட்டத்தின் பொது வடிவுடன் ஒப்பிட்டு மையத்தையும் ஆரத்தையும் காண்க. எல்லையும் சேரும்.', *boundary))
    q['examSteps'][0]['math'][:0] = boundary
    marked(q, q['examSteps'])
    q = by['example-2.36']
    q['derivations'][1].insert(0, B('Write the given circle in standard form. Its centre is the origin.',
                                     'கொடுத்த வட்டத்தைப் பொது வடிவில் எழுதுக. அதன் மையம் ஆதிப்புள்ளி.',
                                     r'|z|=2\iff |z-0|=2', FORM, r'z_0=0,\quad R=2'))


# The angle is that of the particular rectangular factor, never a restriction
# on the coterminal angles used later for roots or powers.
PI = r'\pi'
P6, P4, P3, P2 = (rf'\dfrac\pi{n}' for n in (6, 4, 3, 2))
S = r'\sqrt3'
RULES = {
    'I': (r'\alpha', 'முதல்'),
    'II': (r'\pi-\alpha', 'இரண்டாம்'),
    'III': (r'-(\pi-\alpha)', 'மூன்றாம்'),
    'IV': (r'-\alpha', 'நான்காம்'),
}


def angle(x, y, ref, quad, answer, *, name='z'):
    formula, tamil = RULES[quad]
    ratio = {P6: r'\dfrac1{\sqrt3}', P4: '1', P3: S}[ref]
    start = [
        fr'x={x},\quad y={y}',
        r'\alpha=\tan^{-1}\left|\dfrac yx\right|',
        fr'=\tan^{{-1}}\left|\dfrac{{{y}}}{{{x}}}\right|',
        fr'=\tan^{{-1}}\left({ratio}\right)={ref}']
    result = [r'\theta=' + formula, '=' + formula.replace(r'\alpha', ref)]
    if quad in ('II', 'III'):
        result[-1] += '=' + answer
    notes = [
        B(f'For «{name}», use the absolute ratio to find the acute reference angle.',
          f'«{name}» இன் சார்புக் கோணத்தைக் காண விகிதத்தின் தனிமதிப்பைப் பயன்படுத்துக.', *start),
        B(f'«{name}» lies in Quadrant {quad}. Use the signs of the coordinates to select the principal argument.',
          f'«{name}» {tamil} காற்பகுதியில் உள்ளது. ஆயங்களின் குறிகளைக் கொண்டு முதன்மை வீச்சைத் தேர்ந்தெடுக்கவும்.', *result)]
    exam = [start[0], r'\alpha' + start[2] + '=' + ref,
            fr'\mathrm{{{quad}}}:\quad ' + ''.join(result)]
    return notes, exam


def flatten(notes):
    return [t for b in notes for t in b['math']]


def shared_stage(q, number, en, ta, notes):
    # Shared Rajeswaran stages render the bilingual notes in place of the short working.
    old = q['examSteps'][number-1]
    q['examSteps'][number-1] = stage(old['m'], en, ta, *flatten(notes))
    q['detailedSteps'][number] = B(en, ta)
    q['derivations'][number] = notes
    marked(q, q['examSteps'])


def polar_form(mod, t):
    t = '(' + t + ')' if t.startswith('-') else t
    return mod + r'\left(\cos ' + t + r'+i\sin ' + t + r'\right)'


def principal(by, work):
    q = by['example-2.22']
    notes = [B('The signs change, but all four distances are equal. Use the principal interval.',
               'குறிகள் மாறினாலும் நான்கு தொலைவுகளும் சமம். முதன்மை வீச்சின் இடைவெளியைப் பயன்படுத்துக.',
               r'r=\sqrt{x^2+y^2}=\sqrt{3+1}=2', r'-\pi<\theta\le\pi')]
    exam = []
    for part, x, y, quad, answer in [
        ('i', S, '1', 'I', P6), ('ii', '-'+S, '1', 'II', r'\dfrac{5\pi}6'),
        ('iii', '-'+S, '-1', 'III', r'-\dfrac{5\pi}6'), ('iv', S, '-1', 'IV', '-'+P6)
    ]:
        blocks, short = angle(x, y, P6, quad, answer, name='z_{'+part+'}')
        blocks[0]['en'] = '('+part+') '+blocks[0]['en']
        blocks[0]['ta'] = '('+part+') '+blocks[0]['ta']
        notes.extend(blocks)
        exam.extend([r'\mathrm{('+part+r')}\quad '+short[0], *short[1:]])
    guided(q, [stage(1, 'Common modulus', 'பொதுவான மட்டு', *notes[0]['math']),
               stage(1, 'Principal arguments by quadrant', 'காற்பகுதி வாரியாக முதன்மை வீச்சுகள்', *exam)], notes)
    q['detailCheck'] = B('On an axis, read the direction directly. Zero has no argument.',
                         'அச்சில் உள்ள புள்ளியின் திசையிலிருந்து வீச்சை நேரடியாகக் காண்க. பூச்சியத்திற்கு வீச்சு இல்லை.',
                         r't>0:\quad\operatorname{Arg}(t)=0,\quad\operatorname{Arg}(-t)=\pi',
                         r'\operatorname{Arg}(it)=\dfrac\pi2,\quad\operatorname{Arg}(-it)=-\dfrac\pi2')
    q = by['example-2.23']
    for i, part, name, x, y, mod, ref, quad, t in [
        (1, '(i)', '-1-i', '-1', '-1', r'\sqrt2', P4, 'III', r'-\dfrac{3\pi}4'),
        (2, '(ii)', r'1+i\sqrt3', '1', S, '2', P3, 'I', P3)
    ]:
        old = q['examSteps'][i-1]['math']
        blocks, _ = angle(x, y, ref, quad, t, name='z')
        blocks[0]['math'][:0] = ['z='+name, old[1 if i == 1 else 0]]
        blocks.append(B('Insert the modulus and angle in the polar form.',
                        'மட்டையும் வீச்சையும் துருவ வடிவில் பிரதியிடுக.',
                        r'z=r(\cos\theta+i\sin\theta)', '='+polar_form(mod, t), old[5 if i == 1 else 3]))
        if i == 2:
            blocks.append(B('For either number, add any whole number of turns to obtain all arguments.',
                            'இரு எண்களுக்கும் முழுச் சுற்றுகளைச் சேர்த்தால் அனைத்து வீச்சுகளும் கிடைக்கும்.',
                            r'\arg z=\theta+2k\pi,\quad k\in\mathbb Z'))
        shared_stage(q, i, part+' Polar form', part+' துருவ வடிவம்', blocks)
    q = by['example-2.24']
    blocks, _ = angle('1', S, P3, 'I', P3, name=r'1+i\sqrt3')
    shared_stage(q, 1, 'Arguments of the factors', 'காரணிகளின் வீச்சுகள்', [
        B('The numerator is on the negative real axis. The principal interval includes «\\pi».',
          r'தொகுதி எதிர்ம மெய்யச்சில் உள்ளது. முதன்மை வீச்சின் இடைவெளியில் «\pi» அடங்கும்.',
          r'\operatorname{Arg}(-2)=\pi'), *blocks])
    q = by['ex2.7-q1-iv']
    blocks, _ = angle('-1', '1', P4, 'II', r'\dfrac{3\pi}4', name='i-1')
    blocks[0]['math'].insert(0, q['examSteps'][0]['math'][0])
    blocks[-1]['math'].append(q['examSteps'][0]['math'][-1])
    shared_stage(q, 1, 'Numerator in polar form', 'தொகுதியின் துருவ வடிவம்', blocks)

    for part, name, x, y, r, ref, quad, t in [
        ('i', r'2+2i\sqrt3', '2', r'2\sqrt3', '4', P3, 'I', P3),
        ('ii', r'3-i\sqrt3', '3', '-'+S, r'2\sqrt3', P6, 'IV', '-'+P6),
        ('iii', '-2-2i', '-2', '-2', r'2\sqrt2', P4, 'III', r'-\dfrac{3\pi}4')
    ]:
        q = by['ex2.7-q1-'+part]
        blocks, short = angle(x, y, ref, quad, t)
        dist = work[q['id']]['steps'][0]
        polar = B('Substitute in the polar form. Adding full turns gives every other argument.',
                  'துருவ வடிவில் பிரதியிடுக. முழுச் சுற்றுகளைச் சேர்த்தால் மற்ற வீச்சுகள் கிடைக்கும்.',
                  r'z=r(\cos\theta+i\sin\theta)', '='+polar_form(r, t),
                  r'\arg z='+t+r'+2k\pi,\quad k\in\mathbb Z')
        q['detailPlan'] = B('Find the distance first. Then use the signs of both coordinates to choose the angle.',
                            'முதலில் தொலைவைக் காண்க. பின் இரு ஆயங்களின் குறிகளைக் கொண்டு கோணத்தைத் தேர்ந்தெடுக்கவும்.')
        guided(q, [dist, stage(1, 'Principal argument', 'முதன்மை வீச்சு', *short),
                   stage(1, 'Polar form', 'துருவ வடிவம்', *polar['math'])],
               [B(dist['en'], dist['ta'], 'z='+name, *dist['math']), *blocks, polar, *q['derivations'][2]])
        check = q['walkthroughs'][0][-1]
        check['math'] = [line.replace(r'\theta_0', r'\theta') for line in check['math']]

    q = by['example-2.31']
    steps, notes = [], []
    for j, (x, y, mod, ref, quad, t) in enumerate([
            ('1', '1', r'r=\sqrt{1+1}=\sqrt2', P4, 'I', P4),
            ('-'+S, '3', r'r=\sqrt{3+9}=2\sqrt3', P3, 'II', r'\dfrac{2\pi}3')]):
        old = q['examSteps'][j]
        blocks, short = angle(x, y, ref, quad, t, name=['1+i', r'-\sqrt3+3i'][j])
        blocks[0]['math'].insert(0, mod)
        notes.extend([*blocks, B(old['en'], old['ta'], old['math'][0]),
                      *q['derivations'][j+1], B('Apply De Moivre’s theorem.', 'டி மாய்வர் தேற்றத்தைப் பயன்படுத்துக.', *old['math'][1:])])
        steps.append(stage(old['m'], old['en'], old['ta'], mod, *short, *old['math']))
    guided(q, steps, notes)

    for part in ('i', 'ii'):
        q = by['ex2.4-q6-'+part]
        # The two parts share an authored first step. Extend each exactly once.
        q['examSteps'] = deepcopy(q['examSteps'])
        blocks, short = angle(S, '1', P6, 'I', P6, name='w')
        blocks[0]['math'][:0] = q['derivations'][1][0]['math'][:2]
        blocks[-1]['math'].append(r'\cos\theta=\dfrac{\sqrt3}2,\quad\sin\theta=\dfrac12')
        q['derivations'][1] = blocks
        q['examSteps'][0]['math'][:0] = short
        marked(q, q['examSteps'])

    # The three rotations share one Detailed derivation. In Exam Mode the
    # first mark of each part uses the same initial angle, not the rotation.
    for part in ('i', 'ii', 'iii'):
        q = by['ex2.8-q9-'+part]
        _, short = angle('2', '-2', P4, 'IV', '-'+P4)
        steps = deepcopy(work[q['id']]['steps'])
        steps[0]['math'][:0] = short
        steps[1]['math'][0] = steps[1]['math'][0].replace(r'\theta', r'\phi')
        marked(q, steps)

    q = by['ex2.8-q2']
    blocks, short = angle(r'\frac{\sqrt3}2', r'\frac12', P6, 'I', P6)
    blocks[0]['math'].insert(0, q['derivations'][1][0]['math'][0])
    blocks[-1]['math'].append('z=' + polar_form('', P6))
    blocks[0]['replaceCount'] = 1
    q['derivations'][1] = blocks
    steps = deepcopy(work[q['id']]['steps'])
    steps[0]['math'][:0] = short
    marked(q, steps)


    q = by['ex2.9-q16']
    blocks, short = angle(r'-\frac32', r'-\frac32', P4, 'III', r'-\dfrac{3\pi}4')
    conjugate = q['derivations'][1][0]
    conjugate['math'].insert(0, r'z=\dfrac3{-1+i}')
    guided(q, [stage(1, 'Rationalise and find the principal argument', 'பகுதியை மெய்யெண்ணாக்கி முதன்மை வீச்சைக் காண்க',
                     r'z=\dfrac{3(-1-i)}2', *short)], [conjugate, *blocks])
    q['detailWhy'] = B('A positive ratio also occurs in Quadrant I. Here both coordinates are negative.',
                       'முதல் காற்பகுதியிலும் விகிதம் நேர்மமாகும். இங்கு இரு ஆயங்களும் எதிர்மம்.')

    q = by['ex2.9-q17']
    deg = [r'x=\sin40^\circ,\quad y=\cos40^\circ',
           r'\alpha=\tan^{-1}\left|\dfrac{\cos40^\circ}{\sin40^\circ}\right|',
           r'=\tan^{-1}(\tan50^\circ)=50^\circ']
    end = [r'\theta=\alpha=50^\circ', r'5\theta=250^\circ=180^\circ+70^\circ']
    final = [r'\theta_{\!5}=-(180^\circ-\alpha_5)', r'=-(180^\circ-70^\circ)=-110^\circ']
    guided(q, [stage(1, 'Reduce the fifth power', 'ஐந்தாம் அடுக்கைச் சுருக்குக', *deg, r'\mathrm{I}:\ '+end[0], end[1],
                     r'\mathrm{III}:\ \alpha_5=70^\circ', *final)],
           [B('Use complementary angles in the base.', 'அடிமானத்தில் நிரப்புக் கோணங்களைப் பயன்படுத்துக.',
              q['derivations'][1][0]['math'][0], *deg),
            B('The base lies in Quadrant I. The fifth power multiplies its angle by five.',
              'அடிமானம் முதல் காற்பகுதியில் உள்ளது. ஐந்தாம் அடுக்கில் வீச்சு ஐந்து மடங்காகும்.', *end),
            B('Read the coordinates of the power and its reference angle.',
              'அடுக்கின் ஆயங்களையும் சார்புக் கோணத்தையும் காண்க.',
              r'x_5=-\cos70^\circ,\quad y_5=-\sin70^\circ',
              r'\alpha_5=\tan^{-1}\left|\dfrac{-\sin70^\circ}{-\cos70^\circ}\right|=70^\circ'),
            B('The power lies in Quadrant III. Use the negative principal angle.',
              'அடுக்கு மூன்றாம் காற்பகுதியில் உள்ளது. எதிர்ம முதன்மை வீச்சைப் பயன்படுத்துக.', *final,
              r'250^\circ-360^\circ=-110^\circ')])
    for key in ('ex2.9-q20', 'ex2.9-q24'):
        q = by[key]
        top, a = angle('1', S, P3, 'I', P3, name=r'1+i\sqrt3')
        bottom, b = angle('1', '-'+S, P3, 'IV', '-'+P3, name=r'1-i\sqrt3')
        if key.endswith('20'):
            q['derivations'][1].pop(0)
        q['derivations'][1][:0] = top + bottom
        steps = deepcopy(work[q['id']]['steps'])
        steps[0]['math'][:0] = a + b
        marked(q, steps)


def loci(by):
    q = by['example-2.27']
    u = r'\dfrac{z-1}{z+1}'
    d = r'{(x+1)^2+y^2}'
    q.update(solution([
        step('Domain and substitution', 'வரையறையும் பிரதியீடும்',
             'At «z=-1» the denominator vanishes. At «z=1» the quotient is zero and has no argument. Exclude both points.',
             '«z=-1» எனில் பகுதி பூச்சியம். «z=1» எனில் ஈவு பூச்சியம். அதற்கு வீச்சு இல்லை. எனவே இரு புள்ளிகளையும் நீக்குக.',
             r'z=x+iy,\quad x,y\in\mathbb R', 'w='+u+r',\quad z\ne\pm1',
             r'=\dfrac{x+iy-1}{x+iy+1}', r'=\dfrac{(x-1)+iy}{(x+1)+iy}'),
        step('Multiply by the conjugate', 'இணைக் கலப்பெண்ணால் பெருக்குக',
             'Multiply above and below by the conjugate of the denominator. The product in the denominator is positive since «z\\ne-1». Expand the numerator using «i^2=-1».',
             'தொகுதியையும் பகுதியையும் பகுதியின் இணைக் கலப்பெண்ணால் பெருக்குக. «z\\ne-1» என்பதால் பகுதியின் பெருக்கற்பலன் நேர்மம். «i^2=-1» எனப் பயன்படுத்தித் தொகுதியை விரிக்கவும்.',
             r'=\dfrac{(x-1)+iy}{(x+1)+iy}\times\dfrac{(x+1)-iy}{(x+1)-iy}',
             r'=\dfrac{[(x-1)+iy][(x+1)-iy]}'+d,
             r'=\dfrac{\begin{gathered}(x-1)(x+1)+y^2\\{}+i[(x+1)y-(x-1)y]\end{gathered}}'+d,
             r'=\dfrac{x^2+y^2-1+2yi}'+d,
             r'=\dfrac{x^2+y^2-1}'+d+r'+i\dfrac{2y}'+d, marks=2),
        step('Positive imaginary axis', 'நேர்மக் கற்பனை அச்சு',
             'The ray from the origin to «w» makes a 90° anticlockwise angle with the positive real axis. Thus «w» lies on the positive imaginary axis. In polar form,',
             'ஆதிப்புள்ளியிலிருந்து «w» செல்லும் கதிர் நேர்ம மெய்யச்சிலிருந்து கடிகார எதிர்த்திசையில் 90° கோணம் ஏற்படுத்துகிறது. எனவே «w» நேர்மக் கற்பனை அச்சில் உள்ளது. துருவ வடிவில்,',
             r'\arg w=\dfrac\pi2', r'w=|w|\left(\cos\dfrac\pi2+i\sin\dfrac\pi2\right)',
             r'=|w|(0+i\cdot1)=0+i|w|',
             r'w\ne0\Rightarrow |w|>0', r'\operatorname{Re}w=0,\quad\operatorname{Im}w=|w|>0'),
        step('Use both conditions', 'இரு நிபந்தனைகளையும் பயன்படுத்துக',
             'The argument exists, so the modulus is positive. Substitute the original quotient. Its denominator is a sum of squares that cannot both vanish. Multiplying by it preserves the inequality.',
             'வீச்சு வரையறுக்கப்பட்டதால் மட்டு நேர்மமானது. மூல ஈவைப் பிரதியிடுக. பகுதியிலுள்ள இரு வர்க்கங்களும் ஒரே நேரத்தில் பூச்சியமாகாது. எனவே அதனால் பெருக்கும்போது சமனின்மைக் குறி மாறாது.',
             r'\operatorname{Re}\left('+u+r'\right)=0', r'(x+1)^2+y^2>0',
             r'\dfrac{x^2+y^2-1}'+d+'=0', r'x^2+y^2-1=0\Rightarrow x^2+y^2=1',
             r'\operatorname{Im}\left('+u+r'\right)>0', r'\dfrac{2y}'+d+r'>0',
             r'2y>0\Rightarrow y>0', r'\boxed{x^2+y^2=1,\quad y>0}')]))
    q['deep'] = [B('The unit circle has centre «(0,0)» and radius «1». Only its upper semicircle has «y>0». Neither «(-1,0)» nor «(1,0)» belongs. Conversely, any point on this open arc makes the real numerator zero and the imaginary numerator positive. The quotient therefore has argument «\\pi/2».',
                   'அலகு வட்டத்தின் மையம் «(0,0)», ஆரம் «1». மேல் அரைவட்டத்தில் மட்டுமே «y>0». «(-1,0)», «(1,0)» ஆகிய முனைப்புள்ளிகள் சேராது. மறுதலையாக இந்த வில்லின் ஒவ்வொரு புள்ளியிலும் மெய்ப்பகுதியின் தொகுதி பூச்சியம், கற்பனைப் பகுதியின் தொகுதி நேர்மம். எனவே ஈவின் வீச்சு «\\pi/2».'),
                 *q['deep']]
    q['figure'] = dict(src='ex2-27-upper.svg',
        alt=pair('Upper half of the unit circle through (0,1), with open endpoints at (−1,0) and (1,0).',
                 'அலகு வட்டத்தின் மேல் பாதி (0,1) வழியாகச் செல்கிறது. (−1,0), (1,0) சேராது.'),
        caption=B('The open circles exclude both endpoints.', 'வெற்று வட்டங்கள் இரு முனைகளும் சேராது என்பதைக் குறிக்கின்றன.'),
        placement='deep')

    q = by['ex2.7-q6']
    notes = q['derivations'][3]
    notes.insert(0, B('A rotation of 45° anticlockwise from the positive real axis puts the nonzero quotient in Quadrant I. Its polar form shows why both components are equal and positive.',
                      'நேர்ம மெய்யச்சிலிருந்து கடிகார எதிர்த்திசையில் 45° திரும்புவதால் பூச்சியமற்ற ஈவு முதல் காற்பகுதியில் உள்ளது. இரு பகுதிகளும் சமமாகவும் நேர்மமாகவும் உள்ளதைத் துருவ வடிவம் காட்டுகிறது.',
                      r'w=|w|\left(\cos\dfrac\pi4+i\sin\dfrac\pi4\right)',
                      r'=\dfrac{|w|}{\sqrt2}(1+i),\quad |w|>0'))
    q['examSteps'][2]['math'] = flatten(notes)
    marked(q, q['examSteps'])
    q['deep'].insert(0, B('The positive denominator preserves the sign of the imaginary numerator. Equality of the parts alone would also allow the opposite ray. On the selected arc both parts are equal and positive.',
                          'பகுதி நேர்மமானதால் கற்பனைப் பகுதியின் குறி அதன் தொகுதியின் குறியே. சமத்துவம் மட்டும் எதிர்க்கதிரையும் அனுமதிக்கும். தேர்ந்தெடுத்த வில்லில் இரு பகுதிகளும் சமமாகவும் நேர்மமாகவும் உள்ளன.',
                          r'\dfrac{2y-x-2}{(x+2)^2+y^2}>0\iff 2y-x-2>0'))
    q = by['ex2.9-q14']
    q['derivations'][1].insert(0, B('A purely imaginary quotient has zero real part. No direction is specified, so neither sign of the imaginary part is required.',
                                     'முற்றிலும் கற்பனையான ஈவின் மெய்ப்பகுதி பூச்சியம். திசை குறிப்பிடப்படாததால் கற்பனைப் பகுதிக்கு ஒரு குறிப்பிட்ட குறி தேவையில்லை.',
                                     r'z\ne-1,\quad w='+u, r'2\operatorname{Re}w=w+\bar w=0'))



# Values in counterclockwise order, starting at the principal argument divided
# by n. Retain exact trig form for the non-special angles of Example 2.35.
UNITY = [
    ('0', '1+0i', '1'),
    (r'\dfrac{2\pi}3', r'-\dfrac12+i\dfrac{\sqrt3}2', r'\dfrac{-1+i\sqrt3}2=\omega'),
    (r'\dfrac{4\pi}3', r'-\dfrac12-i\dfrac{\sqrt3}2', r'\dfrac{-1-i\sqrt3}2=\omega^2')]
FOUR = [('0', '1+0i', '1'), (P2, '0+i', 'i'), (PI, '-1+0i', '-1'), (r'\dfrac{3\pi}2', '0-i', '-i')]
NEGATIVE = [
    (P3, r'\dfrac12+i\dfrac{\sqrt3}2', r'\dfrac32+\dfrac{3\sqrt3}2i'),
    (PI, '-1+0i', '-3'),
    (r'\dfrac{5\pi}3', r'\dfrac12-i\dfrac{\sqrt3}2', r'\dfrac32-\dfrac{3\sqrt3}2i')]
IMAGINARY = [
    ('-'+P6, r'\dfrac{\sqrt3}2-\dfrac i2', r'\sqrt3-i'),
    (P2, '0+i', '2i'),
    (r'\dfrac{7\pi}6', r'-\dfrac{\sqrt3}2-\dfrac i2', r'-\sqrt3-i')]
RADICAL = [(rf'\dfrac{{{j}\pi}}{{18}}', None, None) for j in ('', '13', '25')]


def fourth(modulus):
    return [(rf'\dfrac{{{j}\pi}}4', rf'{a}\dfrac{{1}}{{\sqrt2}}{b}i\dfrac{{1}}{{\sqrt2}}',
             rf'\dfrac{{{a}1{b}i}}{{\sqrt2}}' if modulus == 1 else f'{a}1{b}i')
            for j, a, b in [('', '', '+'), ('3', '-', '+'), ('5', '-', '-'), ('7', '', '-')]]


def enumeration(value, modulus, theta, radius, values, *, var='z'):
    n = len(values)
    lhs = var+'^'+str(n)
    if modulus == 1 and theta == '0':
        direction = B('One lies on the positive real axis. Its principal argument is zero.',
                      'ஒன்று நேர்ம மெய்யச்சில் உள்ளது. அதன் முதன்மை வீச்சு பூச்சியம்.')
    elif theta == PI:
        direction = B('The target lies on the negative real axis. Separate its positive modulus from its direction.',
                      'கொடுத்த எண் எதிர்ம மெய்யச்சில் உள்ளது. அதன் நேர்ம மட்டையும் திசையையும் பிரிக்கவும்.',
                      lhs+'='+str(modulus)+'(-1)', r'-1=\cos\pi+i\sin\pi')
    elif theta == '-'+P2:
        direction = B('The target lies on the negative imaginary axis, a clockwise quarter turn from the positive real axis.',
                      'கொடுத்த எண் எதிர்மக் கற்பனை அச்சில் உள்ளது. நேர்ம மெய்யச்சிலிருந்து கடிகாரத் திசையில் கால் சுற்று திரும்புக.',
                      r'z^3=8(-i)')
    else:
        direction = B('Use the principal angle just found.', 'கண்ட முதன்மை வீச்சைப் பயன்படுத்துக.')
    direction['math'].extend([fr'|{value}|={modulus},\quad\theta={theta}', lhs+'='+polar_form(str(modulus), theta)])
    start = [B('Write the equation for the roots.', 'மூலங்களுக்கான சமன்பாட்டை எழுதுக.', lhs+'='+value)]
    if values is RADICAL:
        blocks, _ = angle(S, '1', P6, 'I', P6, name=value)
        blocks[0]['math'].insert(0, r'|\sqrt3+i|=\sqrt{3+1}=2')
        direction['math'].pop(0)
        start.extend(blocks)
    start.append(direction)
    total = theta+r'+2k\pi'
    full = B(r'Adding «2k\pi» to the argument, we get',
             r'வீச்சுடன் «2k\pi» ஐக் கூட்டினால் கிடைப்பது',
             lhs+fr'={modulus}[\cos({total})+i\sin({total})]', r'k\in\mathbb Z')
    root = fr'\sqrt[{n}]{{{modulus}}}'
    indices = 'k='+','.join(map(str, range(n)))
    t = fr'\frac{{{total}}}{{{n}}}'
    de_moivre = B("By De Moivre's theorem,", 'டி மாய்வர் தேற்றத்தின்படி,',
                   var+'='+root+fr'\left[\cos\left({t}\right)+i\sin\left({t}\right)\right]', indices)
    if radius != root:
        de_moivre['math'].append(root+'='+radius)
    why = B('Take the root of the modulus and divide the entire angle by the order of the root. Consecutive angles differ by one equal part of a full turn. The next index repeats the first point.',
            'மட்டின் மூலத்தை எடுத்து முழு வீச்சையும் மூலத்தின் படியால் வகுக்கவும். அடுத்தடுத்த கோணங்களின் வேறுபாடு முழுச் சுற்றின் ஒரு சமபங்கு. அடுத்த குறியீட்டில் முதல் புள்ளியே மீண்டும் கிடைக்கும்.',
            fr'\theta_k=\dfrac{{{total}}}{{{n}}}', fr'\theta_{{k+1}}-\theta_k=\dfrac{{2\pi}}{n}',
            fr'\theta_{n}=\theta_0+2\pi,\quad {var}_{n}={var}_0')
    worked, brief = [], []
    for k, (angle_k, trig, result) in enumerate(values):
        label = var+'_'+str(k)
        calc = fr'\theta_{k}=\dfrac{{{theta}+2({k})\pi}}{{{n}}}={angle_k}'
        form = polar_form('' if radius == '1' else radius, angle_k)
        lines = [calc]
        if values is NEGATIVE and k == 2:
            lines.append(r'\dfrac{5\pi}3=2\pi-\dfrac\pi3')
        lines.append(label+'='+form)
        if trig:
            lines.append('='+('' if radius == '1' else radius)+r'\left('+trig+r'\right)')
            lines.append('='+result)
        else:
            lines.append(fr'=2^{{1/3}}e^{{i{angle_k}}}')
        worked.append(B(f'Substitute «k={k}».', f'«k={k}» எனப் பிரதியிடுக.', *lines))
        brief.append([fr'k={k}:\quad\theta_{k}={angle_k}', label+'='+(result or form)])
    return start, full, de_moivre, why, worked, brief


def root_work(by, enumerate_roots=enumeration):
    for key, value, m, theta, radius, values in [
        ('example-2.32', '1', 1, '0', '1', UNITY),
        ('example-2.33', '1', 1, '0', '1', FOUR),
        ('example-2.34', '-8i', 8, '-'+P2, '2', IMAGINARY),
        ('example-2.35', r'\sqrt3+i', 2, P6, r'\sqrt[3]{2}', RADICAL),
        ('ex2.8-q5', '-27', 27, PI, '3', NEGATIVE),
        ('ex2.9-q22', '-1', 1, PI, '1', fourth(1)),
    ]:
        q = by[key]
        start, full, theorem, why, worked, brief = enumerate_roots(value, m, theta, radius, values)
        if key == 'ex2.9-q22':
            start[0] = B('Raise each possible value to the fourth power. The cube of the given base points along the negative real axis.',
                              'ஒவ்வொரு மதிப்பையும் நான்காம் அடுக்கிற்கு உயர்த்துக. கொடுத்த அடிமானத்தின் கனம் எதிர்ம மெய்யச்சில் அமையும்.',
                              r'z^4=(e^{i\pi/3})^3=e^{i\pi}=-1')
        notes = [*start, full, theorem, why, *worked]
        if key == 'ex2.8-q5':
            notes[0]['math'].insert(0, 'z^3+27=0')
            notes.append(B('The three roots are distinct. Cube each by tripling its angle. Each resulting angle is an odd multiple of «\\pi».',
                           'மூன்று மூலங்களும் வெவ்வேறு. வீச்சை மூன்று மடங்காக்கி ஒவ்வொரு கனத்தையும் காண்க. கிடைக்கும் ஒவ்வொரு வீச்சும் «\\pi» இன் ஒற்றைப்படை மடங்கு.',
                           r'z_0^3=27(\cos\pi+i\sin\pi)=-27', r'z_1^3=(-3)^3=-27',
                           r'z_2^3=27(\cos5\pi+i\sin5\pi)=-27'))
            # The existing three method headings contain one compact equation
            # each. Replace only Method 1. Keep both algebraic methods intact.
            notes[0]['replaceCount'] = 1
            q['derivations'][1] = notes
            q['answer'] = B('The three distinct roots', 'மூன்று வெவ்வேறு மூலங்கள்',
                            r'\dfrac32+\dfrac{3\sqrt3}2i,\quad -3,\quad\dfrac32-\dfrac{3\sqrt3}2i')
            marked(q, [stage(1, 'Polar form and full turns', 'துருவ வடிவமும் முழுச் சுற்றுகளும்',
                             *flatten(start), full['math'][0]),
                       stage(1, theorem['en'], theorem['ta'], *theorem['math']),
                       stage(1, 'Evaluate the three angles', 'மூன்று கோணங்களுக்கும் மதிப்பிடுக',
                             *(line for row in brief for line in row))])
            continue
        if key == 'ex2.9-q22':
            product = [r'z_0z_1z_2z_3=e^{i(\pi+3\pi+5\pi+7\pi)/4}', r'=e^{4\pi i}=1']
            notes.append(B('Multiply the four distinct unit numbers by adding their angles.',
                           'வெவ்வேறான நான்கு அலகு மட்டு எண்களின் வீச்சுகளைக் கூட்டிப் பெருக்கற்பலன் காண்க.', *product))
            guided(q, [stage(1, 'Product of the four roots', 'நான்கு மூலங்களின் பெருக்கற்பலன்',
                             *start[0]['math'], start[-1]['math'][-1], full['math'][0],
                             *theorem['math'], *(flatten(worked) if enumerate_roots != enumeration else []), *product)], notes)
            continue
        if values is FOUR:
            q['answer']['ta'] = r'ஒன்றின் நான்காம் படி மூலங்கள் «1, i, -1, -i». அதாவது «1, \omega, \omega^2, \omega^3». இங்கு «\omega = i».'
        if values is RADICAL:
            notes.append(B('These angles have no simple standard sine and cosine values. Keep the exact polar forms.',
                           'இக்கோணங்களின் சைன், கொசைன் மதிப்புகள் எளிய அட்டவணை மதிப்புகள் அல்ல. துல்லியமான துருவ வடிவிலேயே எழுதுக.',
                           r'\operatorname{cis}t=\cos t+i\sin t=e^{it}'))
        parts = [stage(2 if values is IMAGINARY else 1, 'Polar form, full turns and De Moivre’s theorem',
                       'துருவ வடிவம், முழுச் சுற்றுகள் மற்றும் டி மாய்வர் தேற்றம்',
                       *flatten(start), full['math'][0], *theorem['math'])]
        if values is IMAGINARY:
            parts.extend(stage(1, f'Root for «k={k}»', f'«k={k}» க்கான மூலம்', *row)
                         for k, row in enumerate(brief))
        else:
            parts.append(stage(1, 'Distinct roots', 'வெவ்வேறு மூலங்கள்', *(line for row in brief for line in row)))
        guided(q, parts, notes)

    # These problems reduce to a power equation only on one branch. Keep
    # the direct proofs and supply the polar calculation at that branch.
    for key, value, m, theta, radius, values, var in [
            ('example-2.16', '1', 1, '0', '1', UNITY, 'z'),
            ('ex2.5-q9', '-4', 4, PI, r'\sqrt2', fourth(4), 'z'),
            ('ex2.8-q6', '1', 1, '0', '1', UNITY, 'u')]:
        q = by[key]
        start, full, theorem, why, worked, _ = enumerate_roots(value, m, theta, radius, values, var=var)
        if key == 'ex2.8-q6':
            start[0]['math'].insert(0, r'u=\dfrac{z-1}{-2}')
        notes = [*start, full, theorem, why, *worked]
        if key == 'example-2.16':
            q['walkthroughs'][0][3]['math'][-1] = r'z^2=\dfrac1z'
            q['walkthroughs'][0][4:4] = notes
        elif key == 'ex2.5-q9':
            notes[0].update(at=2, en='Alternatively, enumerate the nonzero roots in polar form.',
                            ta='மாற்று முறையில் பூச்சியமற்ற மூலங்களைத் துருவ வடிவில் காண்க.')
            for b in notes[1:]:
                b['at'] = 2
            q['derivations'][3].extend(notes)
        else:
            q['answer'].update(en='The three roots', ta='மூன்று மூலங்கள்')
            q['derivations'][3][:0] = notes
    by['ex2.9-q25']['deep'].append(B('Zero has no argument. A positive integer power is zero only when the base is zero, giving one distinct root.',
                                     'பூச்சியத்திற்கு வீச்சு இல்லை. நேர்ம முழு எண் அடுக்கு பூச்சியமாக அடிமானம் பூச்சியமாகவே இருக்க வேண்டும். எனவே ஒரே ஒரு மூலம்.',
                                     r'z^3=0\iff z=0'))


def attach(rows, review):
    from review_gate import load_data
    work = load_data(review)
    by = {q['id'].removeprefix('g12-ch2-'): q for q in rows if q['chapter'] == 2}
    square_roots(by)
    circles(by)
    principal(by, work)
    loci(by)
    before_roots = deepcopy(by)
    root_work(by)
    return before_roots
