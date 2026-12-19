"""Scored Exam Mode working. Keep shared steps and GURU insertion offsets intact."""


def stage(m, en, ta, *math):
    return dict(m=m, en=en, ta=ta, math=list(math))


def revisions():
    steps = {
        'ex2.1-q3': [
            stage(2, 'Three cycles', 'மூன்று சுழற்சிகள்', r'i+i^2+i^3+i^4=i-1-i+1=0', r'i^{n+4}=i^n,\quad\sum_{n=1}^{12}i^n=3(0)=0')],
        'ex2.2-q1-i': [
            stage(1, 'Add like parts', 'ஒத்த பகுதிகளைக் கூட்டுக', r'z+w=(5-1)+(-2+3)i'),
            stage(1, 'Sum', 'கூடுதல்', r'z+w=4+i')],
        'ex2.2-q1-ii': [
            stage(1, 'Multiply', 'பெருக்குக', r'iw=-i+3i^2=-3-i'),
            stage(1, 'Subtract', 'கழிக்க', r'z-iw=5-2i+3+i=8-i')],
        'ex2.2-q1-iii': [
            stage(1, 'Multiply', 'பெருக்குக', r'2z=10-4i,\quad 3w=-3+9i'),
            stage(1, 'Add', 'கூட்டுக', r'2z+3w=7+5i')],
        'ex2.2-q1-iv': [
            stage(1, 'Expand', 'விரிவாக்குக', r'zw=-5+15i+2i-6i^2'),
            stage(1, 'Use «i^2=-1»', '«i^2=-1» என இடுக', r'zw=-5+6+17i=1+17i')],
        'ex2.2-q1-v': [
            stage(1, 'Perfect square', 'முழு வர்க்கம்', r'z^2+2zw+w^2=(z+w)^2', r'z+w=(5-1)+(-2+3)i=4+i'),
            stage(1, 'Square the sum', 'கூடுதலின் வர்க்கம்', r'(4+i)^2=16+8i-1=15+8i')],
        'ex2.2-q1-vi': [
            stage(1, 'Add', 'கூட்டுக', r'z+w=(5-1)+(-2+3)i=4+i'),
            stage(1, 'Square', 'வர்க்கப்படுத்துக', r'(4+i)^2=16+8i-1=15+8i')],
        'ex2.2-q3': [
            stage(1, 'Real parts', 'மெய்ப் பகுதிகள்', r'3x-2y+5=2x-y+3', r'x-y=-2'),
            stage(1, 'Imaginary parts', 'கற்பனைப் பகுதிகள்', r'-x+y+2=2y+2', r'x+y=0'),
            stage(1, 'Add and substitute', 'கூட்டிப் பிரதியிடுக', r'2x=-2\Rightarrow x=-1,\ y=-x=1')],
        'ex2.3-q3': [
            stage(1, 'Inverses of «z\\ne0»', '«z\\ne0» இன் நேர்மாறுகள்',
                  r'-z,\quad z^{-1}=\frac{\bar z}{|z|^2}',
                  r'-z_1=-2-5i,\ z_1^{-1}=\frac{2-5i}{29}'),
            stage(1, 'Second number', 'இரண்டாம் எண்', r'-z_2=3+4i,\ z_2^{-1}=\frac{-3+4i}{25}'),
            stage(1, 'Third number', 'மூன்றாம் எண்', r'-z_3=-1-i,\ z_3^{-1}=\frac{1-i}{2}')],
        'ex2.4-q5-i': [
            stage(1, 'Forward', 'நேர்வழி', r'z=x+iy,\quad x,y\in\mathbb R', r'z\in\mathbb R\Rightarrow y=0\Rightarrow z=\bar z'),
            stage(1, 'Converse', 'மறுதலை', r'z=\bar z\Rightarrow 2iy=0\Rightarrow z=x\in\mathbb R')],
        'ex2.4-q5-ii': [
            stage(1, 'Add «x+iy» and «x-iy»', '«x+iy», «x-iy» ஐக் கூட்டுக', r'\frac{z+\bar z}{2}=\frac{2x}{2}=\operatorname{Re}z'),
            stage(1, 'Subtract', 'கழிக்க', r'\frac{z-\bar z}{2i}=\frac{2iy}{2i}=\operatorname{Im}z')],
        'ex2.5-q6': [
            stage(1, 'Fixed modulus', 'நிலையான மட்டு', r'w=6+8i,\quad |w|=\sqrt{36+64}=10'),
            stage(2, 'Triangle inequalities', 'முக்கோணச் சமனிலிகள்',
                  r'\big||w|-|z|\big|\le|z+w|\le|w|+|z|', r'10-2\le |z+w|\le 10+2', r'8\le |z+6+8i|\le12')],
        'ex2.5-q9': [
            stage(1, 'Take moduli', 'மட்டு காண்க', r'|z|^3=2|z|\Rightarrow |z|(|z|^2-2)=0'),
            stage(1, 'Zero is a solution', 'பூச்சியம் ஒரு தீர்வு', r'0^3+2\bar 0=0'),
            stage(1, 'For «z\\ne0»', '«z\\ne0» எனில்', r'|z|^2=2,\quad z^4=-2z\bar z=-4'),
            stage(2, 'Four more solutions', 'மேலும் நான்கு தீர்வுகள்',
                  r'z^2=\pm2i\Rightarrow z=\pm(1+i),\ \pm(1-i)',
                  r'|z|^2=2,\quad z^4=-4=-2z\bar z',
                  r'z^3=-2\bar z,\qquad 1+4=5')],
        'ex2.6-q2': [
            stage(1, 'Substitute «z=x+iy»', '«z=x+iy» என இடுக', r'w=\frac{2x+1+2iy}{1-y+ix},\quad z\ne i'),
            stage(1, 'Rationalise', 'இணையால் பெருக்குக', r'D=(1-y)^2+x^2>0', r'Dw=(2x+1+2iy)(1-y-ix)'),
            stage(2, 'Imaginary part', 'கற்பனைப் பகுதி', r'D\operatorname{Im}w=2y(1-y)-x(2x+1)=0'),
            stage(1, 'Circle excluding «i»', '«i» நீங்கலான வட்டம்', r'2x^2+2y^2+x-2y=0')],
        'ex2.7-q6': [
            stage(1, 'Exclude pole and zero', 'வரையறுக்கப்படாத புள்ளிகளை நீக்குக',
                  r'w=\frac{z-i}{z+2},\quad z\ne-2,i'),
            stage(1, 'Rationalise', 'இணையால் பெருக்குக', r'D=(x+2)^2+y^2>0',
                  r'Dw=[x+i(y-1)](x+2-iy)'),
            stage(2, 'Equal positive parts', 'சமமான மிகைப் பகுதிகள்',
                  r'\arg w=\frac\pi4\Rightarrow\operatorname{Re}w=\operatorname{Im}w>0',
                  r'x(x+2)+y(y-1)=2y-x-2'),
            stage(1, 'Required arc', 'தேவையான வில்', r'x^2+y^2+3x-3y+2=0', r'2y-x-2>0')],
        'ex2.9-q7': [
            stage(1, 'Extend the radius outwards', 'ஆரத்தை வெளிப்புறம் நீட்டுக',
                  r'c=2-i,\quad |z|\le |c|+2=\sqrt5+2',
                  r'z=c+2\frac{c}{|c|}\Rightarrow |z|=\sqrt5+2')],
        'ex2.9-q8': [
            stage(1, 'Minimum «1»', 'மீப்பெரு மதிப்பு «3»',
                  r'r=|z|>0,\quad \left|r-\frac3r\right|\le 2',
                  r'(r-1)(r+3)\ge0', r'(r-3)(r+1)\le0',
                  r'1\le r\le3', r'z=1,3:\quad |1-3|=|3-1|=2')],
    }
    power = stage(1, 'De Moivre’s theorem', 'டி மாய்வர் தேற்றம்',
                  r'w=\sqrt3+i=2e^{i\pi/6}', r'w^n=2^ne^{in\pi/6}')
    steps['ex2.4-q6-i'] = [
        power, stage(1, 'Real power', 'மெய் எண்', r'\sin\frac{n\pi}6=0\iff\frac{n\pi}6=k\pi'),
        stage(1, 'Least positive integer', 'மீச்சிறு மிகை முழு எண்', r'n=6k,\ k\in\mathbb Z\Rightarrow n_{\min}=6')]
    steps['ex2.4-q6-ii'] = [
        power, stage(1, 'Purely imaginary', 'முழுவதும் கற்பனை', r'\cos\frac{n\pi}6=0\iff\frac{n\pi}6=\frac\pi2+k\pi'),
        stage(1, 'Least positive integer', 'மீச்சிறு மிகை முழு எண்', r'n=3+6k,\ k\in\mathbb Z\Rightarrow n_{\min}=3')]
    for part, modulus, sign, squares, roots in [
        ('i', r'|4+3i|=\sqrt{16+9}=5', '3', r'\frac92,\frac12', r'\frac{3+i}{\sqrt2}'),
        ('ii', r'|-6+8i|=\sqrt{36+64}=10', '8', '2,8', r'\sqrt2(1+2i)'),
        ('iii', r'|-5-12i|=\sqrt{25+144}=13', '-12', '4,9', '(2-3i)'),
    ]:
        steps['ex2.5-q10-'+part] = [
            stage(1, 'Modulus of «a+bi»', '«a+bi» இன் மட்டு', 'r='+modulus),
            stage(2, 'Both roots «x+iy»', 'இரு மூலங்கள் «x+iy»',
                  r'x^2=\frac{r+a}2,\quad y^2=\frac{r-a}2',
                  rf'(x^2,y^2)=({squares}),\quad 2xy={sign}', r'x+iy=\pm '+roots)]
    for part, fn, en, ta in [('i', r'\cos', 'Real parts', 'மெய்ப் பகுதிகள்'),
                              ('ii', r'\sin', 'Imaginary parts', 'கற்பனைப் பகுதிகள்')]:
        steps['ex2.7-q5-'+part] = [
            stage(1, 'Euler’s formula', 'ஆய்லர் வாய்பாடு',
                  r'(p,q,r)=(e^{i\alpha},e^{i\beta},e^{i\gamma})', r'p+q+r=0'),
            stage(1, 'Cubic identity', 'கன முற்றொருமை', r'p^3+q^3+r^3=3pqr', r'pqr=e^{i(\alpha+\beta+\gamma)}'),
            stage(1, en, ta, rf'{fn}3\alpha+{fn}3\beta+{fn}3\gamma', rf'=3{fn}(\alpha+\beta+\gamma)')]
    examples = {
        7: [stage(1, 'Product', 'பெருக்கற்பலன்', r'z=(2+3i)(1-i)=5+i'),
            stage(1, 'Reciprocal', 'பெருக்கல் நேர்மாறு', r'z^{-1}=\frac{5-i}{5^2+1}=\frac{5-i}{26}')],
        8: [stage(1, 'Conjugate sum', 'இணை எண்களின் கூடுதல்',
                  r'u=(2+i\sqrt3)^{10}', r'\overline{u+\bar u}=u+\bar u\in\mathbb R'),
            stage(1, 'Rationalise separately', 'தனித்தனியே இணையால் பெருக்குக',
                  r'\frac{19+9i}{5-3i}=\frac{68+102i}{34}=2+3i',
                  r'\frac{8+i}{1+2i}=\frac{10-15i}{5}=2-3i'),
            stage(1, 'Purely imaginary difference', 'முழுவதும் கற்பனையான வித்தியாசம்',
                  r'v=(2+3i)^{15},\quad w=v-\bar v', r'\bar w=\bar v-v=-w')],
        9: [stage(1, 'Individual moduli', 'தனித்தனி மட்டுகள்',
                  r'\begin{aligned}|z_1|&=\sqrt{9+16}=5\\|z_2|&=\sqrt{25+144}=13\\|z_3|&=\sqrt{36+64}=10\end{aligned}'),
            stage(1, 'Combine first', 'முதலில் கூட்டுக அல்லது கழிக்க',
                  r'\begin{aligned}|z_1+z_2|&=|8-8i|=8\sqrt2\\|z_2-z_3|&=|-1-20i|=\sqrt{401}\\|z_1+z_3|&=|9+12i|=15\end{aligned}')],
        12: [stage(2, 'Unit modulus', 'மட்டு ஒன்று', r'z_j^{-1}=\frac{\bar z_j}{|z_j|^2}=\bar z_j',
                   r'\left|\sum_{j=1}^3z_j^{-1}\right|=|\overline{z_1+z_2+z_3}|=1')],
        13: [stage(1, 'Triangle inequalities', 'முக்கோணச் சமனிலிகள்',
                   r'w=3+4i,\quad |w|=\sqrt{9+16}=5', r'|z+w|\le 5+2=7', r'|z+w|\ge 5-2=3'),
             stage(1, 'Combine', 'இணைக்க', r'3\le |z+3+4i|\le7')],
        15: [stage(1, 'Sum and products', 'கூடுதலும் பெருக்கற்பலன்களும்',
                   r'S=z_1+z_2+z_3\ne0,\ Q=z_1z_2z_3', r'P=z_1z_2+z_2z_3+z_3z_1'),
             stage(1, 'Use «r>0»', '«r>0» ஐப் பயன்படுத்துக',
                   r'\frac1{z_j}=\frac{\bar z_j}{r^2},\quad P=Q\sum_{j=1}^3\frac1{z_j}=\frac{Q\bar S}{r^2}'),
             stage(1, 'Take moduli', 'மட்டு காண்க', r'\left|\frac PS\right|=\frac{r^3|S|}{r^2|S|}=r')],
        17: [stage(1, 'For «(x+iy)^2=6-8i»', '«(x+iy)^2=6-8i» எனில்',
                   r'x^2+y^2=|6-8i|=10', r'x^2-y^2=6,\quad 2xy=-8'),
             stage(1, 'Opposite signs', 'எதிரெதிர்க் குறிகள்', r'x^2=8,\ y^2=2\Rightarrow w=\pm\sqrt2(2-i)',
                   r'w^2=2(4-4i-1)=6-8i')],
        21: [stage(1, 'Square both sides', 'இருபுறமும் வர்க்கப்படுத்துக',
                   r'\begin{aligned}x^2+y^2&=x^2+(y-1)^2\\2y-1&=0\end{aligned}'),
             stage(1, 'Expand the circle', 'வட்டச் சமன்பாட்டை விரிவாக்குக',
                   r'\begin{aligned}(2x-3)^2+(2y-1)^2&=9\\4x^2+4y^2-12x-4y+1&=0\end{aligned}')],
        23: [stage(1, 'Quadrant III', 'மூன்றாம் காற்பகுதி',
                   r'\theta=-\frac{3\pi}4+2k\pi,\ k\in\mathbb Z', r'-1-i=\sqrt2(\cos\theta+i\sin\theta)'),
             stage(1, 'Quadrant I', 'முதல் காற்பகுதி',
                   r'\phi=\frac\pi3+2k\pi,\ k\in\mathbb Z', r'1+i\sqrt3=2(\cos\phi+i\sin\phi)')],
        25: [stage(1, 'Multiply moduli', 'மட்டுகளைப் பெருக்குக', r'r=\frac32\cdot6=9'),
             stage(1, 'Add arguments', 'வீச்சுகளைக் கூட்டுக', r'\theta=\frac\pi3+\frac{5\pi}6=\frac{7\pi}6',
                   r'9e^{i\theta}=-\frac{9\sqrt3}2-\frac92i')],
        26: [stage(1, 'Divide moduli', 'மட்டுகளை வகுக்க', r'r=\frac24=\frac12'),
             stage(1, 'Subtract arguments', 'வீச்சுகளைக் கழிக்க',
                   r'\theta=\frac{9\pi}4+\frac{3\pi}2=\frac{15\pi}4', r'\theta-4\pi=-\frac\pi4',
                   r'\frac12e^{-i\pi/4}=\frac{\sqrt2}4-i\frac{\sqrt2}4')],
        27: [stage(1, 'Substitute «z=x+iy»', '«z=x+iy» என இடுக',
                   r'w=\frac{x-1+iy}{x+1+iy},\quad z\ne\pm1'),
             stage(2, 'Rationalise', 'இணையால் பெருக்குக', r'D=(x+1)^2+y^2>0',
                   r'Dw=(x-1+iy)(x+1-iy)', r'=x^2+y^2-1+2iy'),
             stage(1, 'Positive imaginary axis', 'மிகைக் கற்பனை அச்சு',
                   r'\arg w=\frac\pi2\Rightarrow\operatorname{Re}w=0,\ \operatorname{Im}w>0'),
             stage(1, 'Upper semicircle', 'மேல் அரைவட்டம்', r'x^2+y^2=1,\quad y>0')],
        31: [stage(1, 'First power', 'முதல் அடுக்கு', r'(\sqrt2)^{18}=2^9=512',
                   r'18\cdot\frac\pi4=4\pi+\frac\pi2', r'(1+i)^{18}=512i'),
             stage(1, 'Second power', 'இரண்டாம் அடுக்கு', r'|-\sqrt3+3i|^{31}=(2\sqrt3)^{31}',
                   r'31\cdot\frac{2\pi}3=20\pi+\frac{2\pi}3',
                   r'(-\sqrt3+3i)^{31}=(2\sqrt3)^{31}\frac{-1+i\sqrt3}2')],
        34: [stage(2, 'Cube roots of «-8i»', '«-8i» இன் கனமூலங்கள்',
                   r'-8i=8e^{-i\pi/2}', r'z_k=2e^{i\theta_k},\quad\theta_k=\frac{(4k-1)\pi}{6}'),
             stage(1, 'First root', 'முதல் மூலம்', r'\theta_0=-\frac\pi6,\quad z_0=\sqrt3-i'),
             stage(1, 'Second root', 'இரண்டாம் மூலம்', r'\theta_1=\frac\pi2,\quad z_1=2i'),
             stage(1, 'Third root', 'மூன்றாம் மூலம்', r'\theta_2=\frac{7\pi}6,\quad z_2=-\sqrt3-i')],
        35: [stage(1, 'Cube-root formula', 'கனமூல வாய்பாடு', r'\sqrt3+i=2e^{i\pi/6}',
                   r'z_k=\sqrt[3]2\,e^{i\theta_k},\quad\theta_k=\frac{(1+12k)\pi}{18}'),
             stage(1, 'Three angles', 'மூன்று கோணங்கள்',
                   r'\begin{aligned}z_0&=\sqrt[3]2\,e^{i\pi/18}\\z_1&=\sqrt[3]2\,e^{13i\pi/18}\\z_2&=\sqrt[3]2\,e^{25i\pi/18}\end{aligned}')],
    }
    steps.update({f'example-2.{n}': stages for n, stages in examples.items()})
    return {'g12-ch2-'+key: stages for key, stages in steps.items()}


# DGE-attributed mirrors, indexed by ECHO session. See the Chapter 2 audit.
# The first profile supplies the displayed stages. Earlier sessions stay distinct.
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
            row['examSteps'] = working.pop(rid)
            profiles = PROFILES.get(rid.removeprefix('g12-ch2-'))
            if profiles:
                row['examProfiles'] = profiles
    if working:
        raise ValueError(f'Unknown Chapter 2 routes: {list(working)}')
