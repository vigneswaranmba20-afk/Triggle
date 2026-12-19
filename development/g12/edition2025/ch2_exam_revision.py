"""TRIGGLE Zen Equilibrium v1.1: Chapter 2 Exam Mode only.

Teacher-approved 39 comparison routes. Detailed Mode uses the original steps.
Displayed milestones are practice allocations, not claims of official marks.
"""

def stage(m, en, ta, *math):
    return dict(m=m, en=en, ta=ta, math=list(math))


def revisions():
    s = stage
    steps = {
        'ex2.1-q3': [
            s(1, 'One cycle', 'ஒரு சுழற்சி', r'i+i^2+i^3+i^4=i-1-i+1=0'),
            s(1, 'Three identical cycles', 'மூன்று சம சுழற்சிகள்',
              r'i^{n+4}=i^n\quad(i^4=1)',
              r'\sum_{n=1}^{12}i^n=3(i+i^2+i^3+i^4)=0')],
        'ex2.2-q1-i': [
            s(1, 'Substitute and group', 'பிரதியிட்டு ஒத்த உறுப்புகளைத் தொகுக்க',
              r'z+w=(5-2i)+(-1+3i)', r'=(5-1)+(-2+3)i'),
            s(1, 'Simplify', 'சுருக்குக', r'z+w=4+i')],
        'ex2.2-q1-ii': [
            s(1, 'Multiply by i', 'i ஆல் பெருக்குக', r'iw=i(-1+3i)=-i+3i^2=-3-i'),
            s(1, 'Subtract', 'கழிக்க', r'z-iw=(5-2i)-(-3-i)', r'=5-2i+3+i=8-i')],
        'ex2.2-q1-iii': [
            s(1, 'Multiply', 'பெருக்குக', r'2z=2(5-2i)=10-4i', r'3w=3(-1+3i)=-3+9i'),
            s(1, 'Add', 'கூட்டுக', r'2z+3w=(10-3)+(-4+9)i=7+5i')],
        'ex2.2-q1-iv': [
            s(1, 'Expand', 'விரிவாக்குக', r'zw=(5-2i)(-1+3i)', r'=-5+15i+2i-6i^2'),
            s(1, 'Use «i^2=-1»', '«i^2=-1» என இடுக', r'zw=-5+6+17i=1+17i')],
        'ex2.2-q1-v': [
            s(1, 'Perfect-square identity', 'முழு வர்க்க முற்றொருமை',
              r'z^2+2zw+w^2=(z+w)^2', r'z+w=(5-1)+(-2+3)i=4+i'),
            s(1, 'Square and simplify', 'வர்க்கப்படுத்திச் சுருக்குக',
              r'(z+w)^2=(4+i)^2', r'=16+8i+i^2=15+8i')],
        'ex2.2-q1-vi': [
            s(1, 'Add', 'கூட்டுக', r'z+w=(5-1)+(-2+3)i=4+i'),
            s(1, 'Square and simplify', 'வர்க்கப்படுத்திச் சுருக்குக',
              r'(z+w)^2=(4+i)^2', r'=16+8i+i^2=15+8i')],
        'ex2.2-q3': [
            s(1, 'Equate real parts', 'மெய்ப்பகுதிகளைச் சமப்படுத்துக',
              r'3x-2y+5=2x-y+3', r'x-y=-2\qquad(1)'),
            s(1, 'Equate imaginary parts', 'கற்பனைப் பகுதிகளைச் சமப்படுத்துக',
              r'-x+y+2=2y+2', r'x+y=0\qquad(2)'),
            s(1, 'Add (1), (2) and substitute', '(1), (2) ஐக் கூட்டிப் பிரதியிடுக',
              r'2x=-2\Rightarrow x=-1', r'-1+y=0\Rightarrow y=1', r'x=-1,\quad y=1')],
        'ex2.3-q3': [
            s(1, 'Inverse rules and first number', 'நேர்மாறு விதிகளும் முதல் எண்ணும்',
              r'-z,\quad z^{-1}=\frac{\bar z}{|z|^2}\ (z\ne0)',
              r'-z_1=-2-5i', r'z_1^{-1}=\frac{2-5i}{2^2+5^2}=\frac{2-5i}{29}'),
            s(1, 'Second number', 'இரண்டாம் எண்',
              r'-z_2=3+4i', r'z_2^{-1}=\frac{-3+4i}{(-3)^2+(-4)^2}=\frac{-3+4i}{25}'),
            s(1, 'Third number', 'மூன்றாம் எண்',
              r'-z_3=-1-i', r'z_3^{-1}=\frac{1-i}{1^2+1^2}=\frac{1-i}{2}')],
        'ex2.4-q5-i': [
            s(1, 'Forward implication', 'நேர்வழி',
              r'z=x+iy,\quad \bar z=x-iy,\quad x,y\in\mathbb R',
              r'z\in\mathbb R\Rightarrow y=0\Rightarrow z=\bar z=x'),
            s(1, 'Converse', 'மறுதலை',
              r'z=\bar z\Rightarrow x+iy=x-iy',
              r'2iy=0\Rightarrow y=0\Rightarrow z=x\in\mathbb R')],
        'ex2.4-q5-ii': [
            s(1, 'Real part', 'மெய்ப்பகுதி', r'z=x+iy,\quad\bar z=x-iy,\quad x,y\in\mathbb R',
              r'\frac{z+\bar z}{2}=\frac{(x+iy)+(x-iy)}2', r'=x=\operatorname{Re}z'),
            s(1, 'Imaginary part', 'கற்பனைப் பகுதி',
              r'\frac{z-\bar z}{2i}=\frac{(x+iy)-(x-iy)}{2i}', r'=y=\operatorname{Im}z')],
        'ex2.5-q6': [
            s(1, 'Fixed modulus', 'நிலையான மட்டு',
              r'w=6+8i,\quad |w|=\sqrt{6^2+8^2}=10'),
            s(2, 'Triangle and reverse triangle inequalities', 'முக்கோண மற்றும் எதிர் முக்கோணச் சமனிலிகள்',
              r'\big||w|-|z|\big|\le |z+w|\le |z|+|w|',
              r'10-2\le |z+6+8i|\le 2+10', r'8\le |z+6+8i|\le12')],
        # Method harmony: factor the quartic exactly as Detailed Mode does.
        'ex2.5-q9': [
            s(1, 'Take moduli', 'மட்டு காண்க', r'z^3=-2\bar z\Rightarrow |z|^3=2|z|',
              r'|z|(|z|^2-2)=0'),
            s(1, 'Zero solution', 'பூச்சியத் தீர்வு', r'z=0:\quad 0^3+2\bar 0=0'),
            s(1, 'Nonzero case', 'பூச்சியமற்ற நிலை', r'z\ne0\Rightarrow |z|^2=2',
              r'z^4=-2z\bar z=-2|z|^2=-4'),
            s(2, 'Factor and verify four roots', 'காரணிப்படுத்தி நான்கு மூலங்களைச் சரிபார்க்க',
              r'z^4+4=(z^2-2z+2)(z^2+2z+2)=0',
              r'z=1\pm i,\quad z=-1\pm i',
              r'|z|^2=2,\quad z^4=-4=-2z\bar z',
              r'z\ne0\Rightarrow z^3=-2\bar z',
              r'z=0,\ 1+i,\ 1-i,\ -1+i,\ -1-i')],
        'ex2.6-q2': [
            s(1, 'Substitute; exclude the pole', 'பிரதியிட்டு வரையறுக்கப்படாத புள்ளியை நீக்குக',
              r'w=\frac{2z+1}{iz+1}=\frac{2x+1+2iy}{1-y+ix}', r'z\ne i'),
            s(1, 'Rationalise', 'இணையால் பெருக்குக',
              r'D=(1-y)^2+x^2>0',
              r'w=\frac{(2x+1+2iy)(1-y-ix)}{D}'),
            s(2, 'Set imaginary part to zero', 'கற்பனைப் பகுதியைப் பூச்சியமாக்குக',
              r'\operatorname{Im}w=\frac{2y(1-y)-x(2x+1)}{D}=0',
              r'2y-2y^2-2x^2-x=0'),
            s(1, 'Required locus', 'தேவையான நியமப்பாதை',
              r'2x^2+2y^2+x-2y=0', r'(x,y)\ne(0,1)',
              r'\left(x+\frac14\right)^2+\left(y-\frac12\right)^2=\frac5{16}')],
        'ex2.7-q6': [
            s(1, 'Substitute; exclude undefined values', 'பிரதியிட்டு வரையறுக்கப்படாத மதிப்புகளை நீக்குக',
              r'w=\frac{z-i}{z+2}=\frac{x+i(y-1)}{x+2+iy}', r'z\ne-2,i'),
            s(1, 'Rationalise', 'இணையால் பெருக்குக',
              r'D=(x+2)^2+y^2>0',
              r'Dw=[x+i(y-1)](x+2-iy)',
              r'=x(x+2)+y(y-1)+i(2y-x-2)'),
            s(2, 'Equal positive parts', 'சமமான மிகைப் பகுதிகள்',
              r'\arg w=\frac\pi4\Rightarrow\operatorname{Re}w=\operatorname{Im}w>0',
              r'x(x+2)+y(y-1)=2y-x-2'),
            s(1, 'Required arc', 'தேவையான வில்',
              r'x^2+y^2+3x-3y+2=0', r'2y-x-2>0')],
        'ex2.9-q7': [
            s(1, 'Bound and attainment', 'எல்லையும் அடைதலும்',
              r'|z|=|(z-2+i)+(2-i)|',
              r'\le |z-2+i|+\sqrt5\le2+\sqrt5',
              r'z=\left(1+\frac2{\sqrt5}\right)(2-i)',
              r'|z-(2-i)|=2,\quad |z|_{\max}=2+\sqrt5')],
        'ex2.9-q8': [
            s(1, 'Reverse triangle inequality; minimum 1', 'எதிர் முக்கோணச் சமனிலி; மீப்பெரு மதிப்பு 3',
              r'r=|z|>0,\quad\left|r-\frac3r\right|\le2',
              r'-2r\le r^2-3\le2r',
              r'(r-1)(r+3)\ge0,\quad(r-3)(r+1)\le0',
              r'1\le r\le3', r'z=1,3:\quad |1-3|=|3-1|=2')],
    }

    # Use the general condition instead of six successive trials in Exam Mode.
    power = s(1, 'Polar form and De Moivre’s theorem', 'துருவ வடிவமும் டி மாய்வர் தேற்றமும்',
              r'\sqrt3+i=2(\cos\frac\pi6+i\sin\frac\pi6)',
              r'(\sqrt3+i)^n=2^n(\cos\frac{n\pi}6+i\sin\frac{n\pi}6)')
    steps['ex2.4-q6-i'] = [
        power,
        s(1, 'Condition for real', 'மெய்யெண் நிபந்தனை',
          r'\sin\frac{n\pi}6=0\Rightarrow\frac{n\pi}6=k\pi,\quad k\in\mathbb Z'),
        s(1, 'Least positive integer', 'மீச்சிறு மிகை முழு எண்',
          r'n=6k,\quad n>0\Rightarrow n_{\min}=6')]
    steps['ex2.4-q6-ii'] = [
        power,
        s(1, 'Condition for purely imaginary', 'முழுவதும் கற்பனை எண் நிபந்தனை',
          r'\cos\frac{n\pi}6=0\Rightarrow\frac{n\pi}6=\frac\pi2+k\pi,\quad k\in\mathbb Z'),
        s(1, 'Least positive integer', 'மீச்சிறு மிகை முழு எண்',
          r'n=3+6k,\quad n>0\Rightarrow n_{\min}=3')]

    for part, a, b, value, modulus, xx, yy, sx, sy, sign, roots in [
        ('i', '4', '3', '4+3i', '5', r'\frac92', r'\frac12', r'\frac3{\sqrt2}', r'\frac1{\sqrt2}', '>', r'\frac{3+i}{\sqrt2}'),
        ('ii', '-6', '8', '-6+8i', '10', '2', '8', r'\sqrt2', r'2\sqrt2', '>', r'\sqrt2(1+2i)'),
        ('iii', '-5', '-12', '-5-12i', '13', '4', '9', '2', '-3', '<', r'(2-3i)'),
    ]:
        intro = s(1, 'Compare real and imaginary parts', 'மெய் மற்றும் கற்பனைப் பகுதிகளை ஒப்பிடுக',
                  rf'(x+iy)^2={value},\quad x,y\in\mathbb R', rf'x^2-y^2={a},\quad 2xy={b}')
        middle = [
            rf'x^2+y^2=|{value}|=\sqrt{{({a})^2+({b})^2}}={modulus}',
            rf'x^2=\frac{{{modulus}+({a})}}2={xx}',
            rf'y^2=\frac{{{modulus}-({a})}}2={yy}',
        ]
        end = [rf'xy{sign}0,\ x>0\Rightarrow x={sx},\ y={sy}', rf'x+iy=\pm {roots}']
        if part == 'ii':
            # Keep the modulus and sign calculation legible at 320 CSS px.
            middle[0:1] = [r'x^2+y^2=|-6+8i|', r'=\sqrt{(-6)^2+8^2}=10']
            end[0:1] = [r'xy>0,\quad x>0', r'x=\sqrt2,\quad y=2\sqrt2']
            steps['ex2.5-q10-'+part] = [intro, s(2, 'Modulus, squares and both roots', 'மட்டு, வர்க்கங்கள், இரு மூலங்கள்', *middle, *end)]
        else:
            steps['ex2.5-q10-'+part] = [intro,
                s(1, 'Take modulus and solve', 'மட்டு கண்டுத் தீர்க்க', *middle),
                s(1, 'Choose the signs', 'குறிகளைத் தேர்ந்தெடுக்க', *end)]

    for part, fn, en, ta in [('i', r'\cos', 'Equate real parts', 'மெய்ப்பகுதிகளைச் சமப்படுத்துக'),
                              ('ii', r'\sin', 'Equate imaginary parts', 'கற்பனைப் பகுதிகளைச் சமப்படுத்துக')]:
        steps['ex2.7-q5-'+part] = [
            s(1, 'Euler’s formula', 'ஆய்லர் வாய்பாடு',
              r'p=e^{i\alpha},\quad q=e^{i\beta},\quad r=e^{i\gamma}', r'p+q+r=0'),
            s(1, 'Cubic identity', 'கன முற்றொருமை',
              r'S=p^2+q^2+r^2-pq-qr-rp',
              r'p^3+q^3+r^3-3pqr',
              r'=(p+q+r)S=0',
              r'e^{3i\alpha}+e^{3i\beta}+e^{3i\gamma}',
              r'=3e^{i(\alpha+\beta+\gamma)}'),
            s(1, en, ta, rf'{fn}3\alpha+{fn}3\beta+{fn}3\gamma', rf'=3{fn}(\alpha+\beta+\gamma)')]

    examples = {
        7: [s(1, 'Multiply', 'பெருக்குக',
              r'z=(2+3i)(1-i)', r'=2-2i+3i-3i^2=5+i'),
            s(1, 'Find reciprocal', 'பெருக்கல் நேர்மாறு காண்க',
              r'z^{-1}=\frac1{5+i}=\frac{5-i}{(5+i)(5-i)}', r'=\frac{5-i}{26}')],
        # Method harmony: use conjugate equality / negative equality as Detailed Mode.
        8: [s(1, 'Part (i): conjugate sum', 'பகுதி (i): இணை எண்களின் கூடுதல்',
              r'u=2+i\sqrt3,\quad z=u^{10}+\bar u^{10}',
              r'\bar z=\bar u^{10}+u^{10}=z', r'\therefore z\in\mathbb R'),
            s(1, 'Part (ii): rationalise', 'பகுதி (ii): இணையால் பெருக்குக',
              r'\frac{19+9i}{5-3i}=\frac{(19+9i)(5+3i)}{34}=2+3i',
              r'\frac{8+i}{1+2i}=\frac{(8+i)(1-2i)}5=2-3i'),
            s(1, 'Conjugate difference', 'இணை எண்களின் வித்தியாசம்',
              r'w=(2+3i)^{15}-(2-3i)^{15}',
              r'\bar w=(2-3i)^{15}-(2+3i)^{15}=-w',
              r'\operatorname{Re}w=0')],
        9: [s(1, 'Individual moduli', 'தனித்தனி மட்டுகள்',
              r'|z_1|=\sqrt{3^2+4^2}=5', r'|z_2|=\sqrt{5^2+(-12)^2}=13',
              r'|z_3|=\sqrt{6^2+8^2}=10'),
            s(1, 'Combine first, then find moduli', 'கூட்டிக் கழித்துப் பின் மட்டு காண்க',
              r'|z_1+z_2|=|8-8i|=\sqrt{128}=8\sqrt2',
              r'|z_2-z_3|=|-1-20i|=\sqrt{401}',
              r'|z_1+z_3|=|9+12i|=\sqrt{225}=15')],
        12: [s(1, 'Unit-modulus property', 'மட்டு ஒன்று என்ற பண்பு',
               r'|z_j|=1\Rightarrow z_j\bar z_j=1', r'\frac1{z_j}=\bar z_j,\quad j=1,2,3'),
             s(1, 'Take modulus', 'மட்டு காண்க',
               r'\left|\frac1{z_1}+\frac1{z_2}+\frac1{z_3}\right|=|\bar z_1+\bar z_2+\bar z_3|',
               r'=|\overline{z_1+z_2+z_3}|', r'=|z_1+z_2+z_3|=1')],
        13: [s(1, 'Fixed modulus and bounds', 'நிலையான மட்டும் எல்லைகளும்',
               r'w=3+4i,\quad |w|=\sqrt{3^2+4^2}=5',
               r'\big||w|-|z|\big|\le|z+w|\le|z|+|w|'),
             s(1, 'Substitute', 'பிரதியிடுக', r'5-2\le|z+3+4i|\le5+2', r'3\le|z+3+4i|\le7')],
        # Method harmony: express each z in terms of its reciprocal conjugate.
        15: [s(1, 'Conjugate property', 'இணைக் கலப்பெண் பண்பு',
               r'z_j\bar z_j=r^2>0\Rightarrow z_j=\frac{r^2}{\bar z_j}',
               r'j=1,2,3'),
             s(1, 'Combine the fractions', 'பின்னங்களை இணைக்க',
               r'z_1+z_2+z_3=r^2\left(\frac1{\bar z_1}+\frac1{\bar z_2}+\frac1{\bar z_3}\right)',
               r'=r^2\frac{\overline{z_1z_2+z_2z_3+z_3z_1}}{\overline{z_1z_2z_3}}'),
             s(1, 'Take moduli and divide', 'மட்டு கண்டு வகுக்க',
               r'|z_1z_2z_3|=r^3,\quad z_1+z_2+z_3\ne0',
               r'|z_1+z_2+z_3|=\frac{|z_1z_2+z_2z_3+z_3z_1|}{r}',
               r'\left|\frac{z_1z_2+z_2z_3+z_3z_1}{z_1+z_2+z_3}\right|=r')],
        17: [s(1, 'Compare parts and take modulus', 'பகுதிகளை ஒப்பிட்டு மட்டு காண்க',
               r'(x+iy)^2=6-8i,\quad x,y\in\mathbb R',
               r'x^2-y^2=6,\quad 2xy=-8',
               r'x^2+y^2=\sqrt{6^2+(-8)^2}=10'),
             s(1, 'Solve and choose signs', 'தீர்த்துக் குறிகளைத் தேர்ந்தெடுக்க',
               r'x^2=\frac{10+6}2=8,\quad y^2=\frac{10-6}2=2',
               r'xy<0\Rightarrow x+iy=\pm\sqrt2(2-i)')],
        21: [s(1, 'Part (i): substitute and square', 'பகுதி (i): பிரதியிட்டு வர்க்கப்படுத்துக',
               r'z=x+iy,\quad x,y\in\mathbb R',
               r'x^2+y^2=x^2+(y-1)^2', r'2y-1=0'),
             s(1, 'Part (ii): substitute and expand', 'பகுதி (ii): பிரதியிட்டு விரிவாக்குக',
               r'|(2x-3)+i(2y-1)|=3',
               r'(2x-3)^2+(2y-1)^2=9', r'4x^2+4y^2-12x-4y+1=0')],
        23: [s(1, 'Part (i): quadrant III', 'பகுதி (i): மூன்றாம் காற்பகுதி',
               r'r=\sqrt{(-1)^2+(-1)^2}=\sqrt2',
               r'\theta=-\frac{3\pi}4+2k\pi,\quad k\in\mathbb Z',
               r'-1-i=\sqrt2(\cos\theta+i\sin\theta)'),
             s(1, 'Part (ii): quadrant I', 'பகுதி (ii): முதல் காற்பகுதி',
               r'r=\sqrt{1^2+(\sqrt3)^2}=2',
               r'\theta=\frac\pi3+2k\pi,\quad k\in\mathbb Z',
               r'1+i\sqrt3=2(\cos\theta+i\sin\theta)')],
        25: [s(1, 'Multiply moduli; add arguments', 'மட்டுகளைப் பெருக்கி வீச்சுகளைக் கூட்டுக',
               r'r=\frac32\cdot6=9', r'\theta=\frac\pi3+\frac{5\pi}6=\frac{7\pi}6'),
             s(1, 'Convert to rectangular form', 'செவ்வக வடிவிற்கு மாற்றுக',
               r'9(\cos\frac{7\pi}6+i\sin\frac{7\pi}6)',
               r'=9(-\frac{\sqrt3}2-\frac i2)=-\frac{9\sqrt3}2-\frac92i')],
        26: [s(1, 'Divide moduli; subtract arguments', 'மட்டுகளை வகுத்து வீச்சுகளைக் கழிக்க',
               r'r=\frac24=\frac12', r'\theta=\frac{9\pi}4-(-\frac{3\pi}2)=\frac{15\pi}4'),
             s(1, 'Reduce angle and convert', 'கோணத்தைச் சுருக்கி மாற்றுக',
               r'\frac{15\pi}4-4\pi=-\frac\pi4',
               r'\frac12(\cos(-\frac\pi4)+i\sin(-\frac\pi4))',
               r'=\frac{\sqrt2}4-\frac{\sqrt2}4i')],
        27: [s(1, 'Substitute and exclude undefined values', 'பிரதியிட்டு வரையறுக்கப்படாத மதிப்புகளை நீக்குக',
               r'w=\frac{z-1}{z+1}=\frac{x-1+iy}{x+1+iy}', r'z\ne\pm1'),
             s(2, 'Rationalise and expand', 'இணையால் பெருக்கி விரிவாக்குக',
               r'w=\frac{(x-1+iy)(x+1-iy)}{(x+1)^2+y^2}',
               r'=\frac{x^2+y^2-1+2iy}{(x+1)^2+y^2}'),
             s(1, 'Positive imaginary axis', 'மிகைக் கற்பனை அச்சு',
               r'\arg w=\frac\pi2\Rightarrow\operatorname{Re}w=0,\ \operatorname{Im}w>0',
               r'x^2+y^2-1=0,\quad 2y>0'),
             s(1, 'Required locus', 'தேவையான நியமப்பாதை', r'x^2+y^2=1,\quad y>0')],
        31: [s(1, 'Part (i): De Moivre', 'பகுதி (i): டி மாய்வர் தேற்றம்',
               r'1+i=\sqrt2(\cos\frac\pi4+i\sin\frac\pi4)',
               r'(1+i)^{18}=2^9(\cos\frac{18\pi}4+i\sin\frac{18\pi}4)',
               r'=512(\cos\frac\pi2+i\sin\frac\pi2)=512i'),
             s(1, 'Part (ii): De Moivre', 'பகுதி (ii): டி மாய்வர் தேற்றம்',
               r'-\sqrt3+3i=2\sqrt3(\cos\frac{2\pi}3+i\sin\frac{2\pi}3)',
               r'(-\sqrt3+3i)^{31}=(2\sqrt3)^{31}(\cos\frac{62\pi}3+i\sin\frac{62\pi}3)',
               r'=(2\sqrt3)^{31}(-\frac12+i\frac{\sqrt3}2)')],
        34: [s(2, 'Polar form and cube-root formula', 'துருவ வடிவமும் கனமூல வாய்பாடும்',
               r'z^3=-8i=8(\cos(-\frac\pi2)+i\sin(-\frac\pi2))',
               r'z_k=2(\cos\theta_k+i\sin\theta_k)',
               r'\theta_k=\frac{-\pi/2+2k\pi}{3}=\frac{(4k-1)\pi}{6}',
               r'k=0,1,2'),
             s(1, 'First root', 'முதல் மூலம்',
               r'k=0:\quad z_0=2(\cos(-\frac\pi6)+i\sin(-\frac\pi6))', r'=\sqrt3-i'),
             s(1, 'Second root', 'இரண்டாம் மூலம்',
               r'k=1:\quad z_1=2(\cos\frac\pi2+i\sin\frac\pi2)=2i'),
             s(1, 'Third root', 'மூன்றாம் மூலம்',
               r'k=2:\quad z_2=2(\cos\frac{7\pi}6+i\sin\frac{7\pi}6)', r'=-\sqrt3-i')],
        35: [s(1, 'Polar form and cube-root formula', 'துருவ வடிவமும் கனமூல வாய்பாடும்',
               r'\sqrt3+i=2(\cos\frac\pi6+i\sin\frac\pi6)',
               r'z_k=\sqrt[3]2(\cos\theta_k+i\sin\theta_k)',
               r'\theta_k=\frac{\pi/6+2k\pi}{3}=\frac{(1+12k)\pi}{18}',
               r'k=0,1,2'),
             s(1, 'All three roots', 'மூன்று மூலங்களும்',
               r'z_0=\sqrt[3]2(\cos\frac\pi{18}+i\sin\frac\pi{18})',
               r'z_1=\sqrt[3]2(\cos\frac{13\pi}{18}+i\sin\frac{13\pi}{18})',
               r'z_2=\sqrt[3]2(\cos\frac{25\pi}{18}+i\sin\frac{25\pi}{18})')],
    }
    steps.update({f'example-2.{n}': v for n, v in examples.items()})
    return {'g12-ch2-'+key: v for key, v in steps.items()}


# Session references reported in the comparison; not newly asserted official keys.
# Display these distinctly from suggested working. Existing ECHO tags are unchanged.
PROFILES = {
    'ex2.1-q3': [('2026-mar', '22', 3, '2*'), ('2024-mar', '21', 3, '1+1')],
    'ex2.5-q6': [('2025-mar', '32', 4, '1+2*')],
    'ex2.5-q10-ii': [('2024-jul-supp', '35', 4, '1+2*')],
    'ex2.5-q9': [('2026-mar', '41B', 5, '1+1+1+2')],
    'ex2.6-q2': [('2024-mar', '42B', 6, '1+1+2+1')],
    'example-2.7': [('2024-jul-supp', '21', 3, '1+1'), ('2023-mar', '39', 5, '1+2')],
    'example-2.13': [('2023-mar', '21', 3, '1+1')],
    'example-2.27': [('2024-jul-supp', '47A', 9, '1+2+1+1')],
    'example-2.34': [('2023-mar', '41A', 5, '2+1+1+1')],
}


def attach_revision(rows):
    working = revisions()
    for row in rows:
        rid = row['id']
        if rid in working:
            assert row['chapter'] == 2, rid
            row['examSteps'] = working.pop(rid)
            profiles = PROFILES.get(rid.removeprefix('g12-ch2-'))
            if profiles:
                row['examProfiles'] = profiles
    if working:
        raise ValueError(f'Unknown Chapter 2 routes: {list(working)}')
