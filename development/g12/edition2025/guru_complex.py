"""Detailed Mode reasoning for the complex numbers chapter."""
from content import block


def additions():
    out = {}

    def add(key, step, en, ta, *math, at=0, replace=0):
        rid = 'g12-ch2-' + (key if key.startswith('example') else 'ex2.' + key)
        entry = block(en, ta, *math)
        if at or replace:
            entry.update(at=at, replaceCount=replace)
        out.setdefault(rid, {}).setdefault(step, []).append(entry)

    for n in (1, 2, 4):
        add(f'1-q{n}', 1,
            "Since i is nonzero, the fourth-power rule also works for negative integer powers. Only the remainder r changes the value.",
            "i பூச்சியமற்றது. எனவே எதிர்ம முழு எண் அடுக்குகளுக்கும் நான்காம் அடுக்கு விதி பொருந்தும். மீதி r மட்டுமே மதிப்பைத் தீர்மானிக்கும்.",
            r'i^2=-1,\quad i^3=-i,\quad i^4=(-1)^2=1',
            r'i^{4k+r}=(i^4)^k i^r=i^r,\quad 0\le r<4')
    add('1-q6', 1,
        "Factor out the first power in any four consecutive terms. The real and imaginary parts inside the bracket cancel separately.",
        "தொடர்ச்சியான நான்கு உறுப்புகளில் முதல் அடுக்கைப் பொதுக் காரணியாக எடுக்க. அடைப்புக்குறிக்குள் மெய்ப்பகுதிகளும் கற்பனைப் பகுதிகளும் தனித்தனியே நீங்கும்.",
        r'i^k(1+i+i^2+i^3)=i^k(1+i-1-i)=0')
    add('4-q1-ii', 1,
        "The squared modulus of the denominator is positive. Multiplying by its conjugate above and below preserves the quotient. Keep the negative sign from the square of i.",
        "பகுதியின் மட்டு வர்க்கம் நேர்மம். தொகுதியையும் பகுதியையும் பகுதியின் இணைக் கலப்பெண்ணால் பெருக்கினால் ஈவு மாறாது. i-இன் வர்க்கத்தால் வரும் எதிர்மக் குறியைக் கவனிக்க.",
        r'|6+2i|^2=6^2+2^2=40\ne0',
        r'(10-5i)(6-2i)=60-20i-30i+10i^2', r'=60-10-50i=50-50i')
    add('4-q3', 1,
        "Both factors have positive squared modulus, so their product and quotient have reciprocals. Multiply the product by its conjugate to obtain the real denominator.",
        "இரு காரணிகளின் மட்டு வர்க்கங்களும் நேர்மம். எனவே பெருக்கற்பலனுக்கும் ஈவுக்கும் பெருக்கல் நேர்மாறு உண்டு. மெய்யெண் பகுதியைப் பெறப் பெருக்கற்பலனை அதன் இணைக் கலப்பெண்ணால் பெருக்குக.",
        r'|z_1|^2=4+1=5,\quad |z_2|^2=16+9=25',
        r'|z_1z_2|^2=5\cdot25=125')
    add('4-q3', 2,
        "Multiply the numerator one and the product in the denominator by the same conjugate.",
        "தொகுதியில் உள்ள ஒன்றையும் பகுதியில் உள்ள பெருக்கற்பலனையும் ஒரே இணையால் பெருக்குக.",
        r'\frac{1}{-5+10i}\cdot\frac{-5-10i}{-5-10i}',
        r'(-5+10i)(-5-10i)=25+100=125')
    add('4-q4', 1,
        "Both reciprocals exist. Their sum must also be nonzero before taking its reciprocal to recover u.",
        "இரு பெருக்கல் நேர்மாறுகளும் உண்டு. அவற்றின் கூடுதலின் நேர்மாற்றை எடுத்து u காண, அக்கூடுதலும் பூச்சியமற்று இருக்க வேண்டும்.",
        r'|v|^2=9+16=25,\quad |w|^2=16+9=25',
        r'(3+4i)+(4-3i)=7+i\ne0')
    for part in ('i', 'ii'):
        add('4-q6-'+part, 1,
            "The point lies in the first quadrant. Divide each coordinate by the modulus to read the cosine and sine of its angle.",
            "புள்ளி முதல் கால்பகுதியில் உள்ளது. கோணத்தின் கோசைன், சைன் மதிப்புகளைப் பெற ஒவ்வோர் ஆயத்தொலைவையும் மட்டால் வகுக்க.",
            r'|w|=\sqrt{(\sqrt3)^2+1^2}=2',
            r'\cos\alpha=\frac{\sqrt3}2,\quad\sin\alpha=\frac12',
            r'0<\alpha<\frac{\pi}2\ \Rightarrow\ \alpha=\frac{\pi}6')
    add('4-q7-i', 2,
        "To check that the difference is nonzero, square twice, multiply by the base, then square once more. Conjugation reverses the sign of the imaginary part.",
        "வித்தியாசம் பூச்சியமல்ல என உறுதிப்படுத்த இருமுறை வர்க்கமாக்கி, அடிமானத்தால் பெருக்கி, மீண்டும் வர்க்கமாக்குக. இணைக் கலப்பெண்ணில் கற்பனைப் பகுதியின் குறி மாறும்.",
        r'a^2=1+4i\sqrt3,\quad a^4=-47+8i\sqrt3',
        r'a^5=(-47+8i\sqrt3)(2+i\sqrt3)',
        r'=-118-31i\sqrt3',
        r'\operatorname{Im}(a^{10})=2(-118)(-31)\sqrt3',
        r'=7316\sqrt3\ne0')
    add('5-q7', 1,
        "Pair each conjugate with its matching factor in Q. The squared modulus replaces that pair, leaving the other two factors.",
        "ஒவ்வோர் இணைக் கலப்பெண்ணையும் Q-ல் அதற்குரிய காரணியுடன் சேர்க்க. அவ்விரண்டின் பெருக்கற்பலன் மட்டு வர்க்கம். மற்ற இரண்டு காரணிகளும் எஞ்சும்.",
        r'Q\bar z_3=|z_3|^2z_1z_2=9z_1z_2',
        r'Q\bar z_2=|z_2|^2z_1z_3=4z_1z_3',
        r'Q\bar z_1=|z_1|^2z_2z_3=z_2z_3', at=3)
    add('5-q8', 1,
        "The given positive area rules out the origin for z. The two sides from the vertex z + iz differ by multiplication by i. This rotates a nonzero vector through a right angle without changing its length, so either side is the height for the other.",
        "பரப்பளவு நேர்மம் என்பதால் z ஆதிப்புள்ளியாக இருக்க முடியாது. z + iz என்ற உச்சியிலிருந்து செல்லும் ஒரு பக்கத்தை i-ஆல் பெருக்க மற்றது கிடைக்கும். இப்பெருக்கல் நீளம் மாறாமல் செங்கோண அளவு சுழற்றுகிறது. எனவே ஒரு பக்கம் மற்றதற்குரிய உயரமாகும்.",
        r'z\ne0,\quad -iz=i(-z),\quad |i|=1')
    add('5-q9', 3,
        "Complete a square and subtract the extra term. Factoring the difference of squares gives two quadratics. Complete the square in each to read both signs.",
        "முழு வர்க்கமாக்கிக் கூடுதலாகச் சேர்த்த உறுப்பைக் கழிக்க. இரு வர்க்கங்களின் வித்தியாசத்தைக் காரணிப்படுத்தி இரு இருபடிக் கோவைகளைப் பெறுக. ஒவ்வொன்றையும் முழு வர்க்கமாக்கி இரு குறிகளையும் பெறுக.",
        r'z^4+4=(z^2+2)^2-(2z)^2',
        r'(z^2+2-2z)(z^2+2+2z)=0',
        r'z^2\mp2z+2=0\ \Rightarrow\ (z\mp1)^2=-1',
        r'z=1\pm i\quad\text{(i)}', r'z=-1\pm i\quad\text{(ii)}', replace=2)
    add('6-q2', 4,
        "Divide by two. Add the square of half of each linear coefficient to both sides.",
        "இரண்டால் வகுக்க. x, y ஆகியவற்றின் கெழுக்களைப் பாதியாக்கி அவற்றின் வர்க்கங்களை இருபுறமும் கூட்டுக.",
        r'x^2+\tfrac12x+y^2-y=0',
        r'\left(\tfrac14\right)^2+\left(-\tfrac12\right)^2=\tfrac5{16}')
    add('7-q1-iv', 1,
        "The numerator is in quadrant II with equal horizontal and vertical distances from the axes. The denominator lies on the unit circle.",
        "தொகுதிக்குரிய புள்ளி இரண்டாம் கால்பகுதியில் அச்சுகளிலிருந்து சமத் தொலைவில் உள்ளது. பகுதிக்குரிய புள்ளி அலகு வட்டத்தில் உள்ளது.",
        r'|i-1|=\sqrt{(-1)^2+1^2}=\sqrt2',
        r'\arg(i-1)=\pi-\tfrac\pi4=\tfrac{3\pi}4',
        r'\sqrt{\cos^2(\pi/3)+\sin^2(\pi/3)}=1')
    for part in ('i', 'ii'):
        add('7-q5-' + part, 2,
            "The given cosine and sine sums make the real and imaginary parts of the sum zero. Eliminate r and expand the cube so the pure cubes cancel.",
            "கொடுத்த கொசைன், சைன் கூடுதல்களால் முறையே மெய்ப்பகுதியும் கற்பனைப் பகுதியும் பூச்சியமாகின்றன. r இன் மதிப்பைப் பிரதியிட்டு முப்படியை விரிக்கும்போது தனித்த முப்படி உறுப்புகள் நீங்கும்.",
            r'r=-(p+q),\quad r^3=-(p+q)^3',
            r'(p+q)^3=p^3+3p^2q+3pq^2+q^3',
            r'-3p^2q-3pq^2=-3pq(p+q)=3pqr')
    add('8-q1', 2,
        "Distribute the root powers over each denominator. Every third power is one, so the terms return to the order in A.",
        "ஒவ்வொரு பகுதியிலும் உள்ள உறுப்புகளை மூலத்தின் உரிய அடுக்கால் பெருக்குக. மூன்றாம் அடுக்கு ஒன்று என்பதால் உறுப்புகளை A இல் உள்ளவாறு வரிசைப்படுத்தலாம்.",
        r'\omega B=b\omega+c\omega^2+a\omega^3=A',
        r'\omega^2 C=c\omega^2+a\omega^3+b\omega^4=A')
    for part in ('i', 'ii', 'iii'):
        add('8-q9-' + part, 1,
            "The point lies in quadrant IV. Its coordinates have equal absolute values, so its direction is a quarter of π below the positive real axis. Rotation about the origin preserves its distance from the origin.",
            "புள்ளி நான்காம் கால்பகுதியில் உள்ளது. ஆயங்களின் தனிமதிப்புகள் சமம் என்பதால் அதன் திசை நேர்ம மெய்யச்சுக்குக் கீழே π/4 ஆகும். ஆதியை மையமாகக் கொண்ட சுழற்சியில் ஆதியிலிருந்து உள்ள தொலைவு மாறாது.",
            r'|z|=\sqrt{2^2+(-2)^2}=2\sqrt2',
            r'\tan\phi=-2/2=-1,\quad \phi=-\pi/4')
    def mcq(n, en, ta, *math):
        add(f'9-q{n}', 1, en, ta, *math)

    mcq(7, "Write z as the centre plus a displacement. The triangle inequality gives an upper bound. Take the displacement of length two in the centre's direction to attain equality.",
        "மையத்துடன் இடப்பெயர்ச்சியைக் கூட்டி z ஐ எழுதுக. முக்கோணச் சமனிலி ஒரு மேல் எல்லையைத் தரும். ஆதியிலிருந்து மையம் செல்லும் திசையில் இரு அலகுகள் நகர்ந்தால் சமத்துவம் கிடைக்கும்.",
        r'c=2-i,\quad |c|=\sqrt5',
        r'|z|=|c+(z-c)|\le |c|+|z-c|',
        r'z=c+\frac{2c}{\sqrt5}\ \Rightarrow\ |z-c|=2',
        r'|z|=(1+2/\sqrt5)\sqrt5=\sqrt5+2')
    mcq(8, "The denominator excludes zero. Multiply both bounds by the positive modulus, keeping the inequality signs. The two positive inputs below show that both endpoints are possible.",
        "பகுதி பூச்சியமாக இருக்க முடியாது. நேர்ம மட்டு மதிப்பால் பெருக்கும்போது இரு சமனிலிகளின் குறிகளும் மாறாது. கீழுள்ள இரு நேர்ம மதிப்புகளும் எல்லைகளை அடைய முடியும் எனக் காட்டுகின்றன.",
        r'r=|z|>0,\quad -2\le r-3/r\le 2',
        r'-2r\le r^2-3\le 2r',
        r'r^2+2r-3\ge0,\quad r^2-2r-3\le0',
        r'|1-3/1|=2,\quad |3-3/3|=2')
    mcq(11, "Multiply the product P by each conjugate. The matching pair supplies exactly the squared modulus needed as a coefficient.",
        "பெருக்கற்பலன் P ஐ ஒவ்வோர் இணைக் கலப்பெண்ணாலும் பெருக்குக. ஓர் எண்ணும் அதன் இணையும் சேர்ந்து தேவையான கெழுவாகிய மட்டு மதிப்பின் வர்க்கத்தைத் தருகின்றன.",
        r'z_j\bar z_j=|z_j|^2',
        r'P\bar z_3=3^2z_1z_2=9z_1z_2',
        r'P\bar z_2=2^2z_1z_3=4z_1z_3',
        r'P\bar z_1=1^2z_2z_3=z_2z_3')
    mcq(12, "A nonreal number is nonzero. Multiply the reciprocal by the conjugate over itself, then collect the imaginary coefficients.",
        "மெய்யற்ற கலப்பெண் பூச்சியமாகாது. தலைகீழியின் தொகுதியையும் பகுதியையும் இணைக் கலப்பெண்ணால் பெருக்கி, கற்பனைப் பகுதிகளைக் கூட்டுக.",
        r'z=x+iy,\quad y\ne0',
        r'\frac1z=\frac{x-iy}{x^2+y^2}=\frac{x-iy}{|z|^2}',
        r'\operatorname{Im}(z+1/z)=y-\frac{y}{|z|^2}')
    mcq(13, "Each reciprocal is a conjugate. Clear the denominators in the conjugate sum to find the sum S of the pairwise products. These are the cross terms in the square.",
        "ஒவ்வொரு தலைகீழியும் அதன் இணைக் கலப்பெண்ணாகும். இணைகளின் கூடுதலில் பகுதிகளை நீக்கி இரண்டிரண்டு எண்களின் பெருக்கற்பலன்களின் கூடுதல் S ஐக் காண்க. வர்க்க விரிவில் இவை இருமுறை வரும்.",
        r'P=z_1z_2z_3\ne0,\quad 1/z_j=\bar z_j',
        r'\bar z_1+\bar z_2+\bar z_3=\overline{0}=0',
        r'S=P(\bar z_1+\bar z_2+\bar z_3)=0',
        r'S=z_2z_3+z_1z_3+z_1z_2',
        r'0=(z_1+z_2+z_3)^2',
        r'=z_1^2+z_2^2+z_3^2+2S')
    mcq(14, "The conjugate factor makes the denominator positive. The difference of a number and its conjugate has zero real part.",
        "இணைக் கலப்பெண்ணால் பெருக்கும்போது பகுதி நேர்மமாகும். ஓர் எண்ணுக்கும் அதன் இணைக்கும் உள்ள வித்தியாசத்தின் மெய்ப்பகுதி பூச்சியம்.",
        r'z\ne-1,\quad (z+1)(\bar z+1)=|z+1|^2',
        r'(z-1)(\bar z+1)=|z|^2-1+z-\bar z',
        r'z-\bar z=2i\operatorname{Im}z')
    mcq(16, "Multiply by the conjugate above and below to get a positive real denominator.",
        "பகுதியை நேர்ம மெய்யெண்ணாக்கத் தொகுதியையும் பகுதியையும் இணையால் பெருக்குக.",
        r'\frac{3(-1-i)}{(-1+i)(-1-i)}=\frac{-3-3i}{2}')
    mcq(20, "Resolve each conjugate using its positive real part. Squaring doubles the numerator angle and multiplication by the positive imaginary factor adds a right angle.",
        "மெய்ப்பகுதி நேர்மம் என்பதால் இணை எண்களின் வீச்சுகளைக் காண்க. வர்க்கப்படுத்தும்போது தொகுதியின் வீச்சு இரட்டிப்பாகும். 4i ஆல் பெருக்கும்போது பகுதியின் வீச்சுடன் ஒரு செங்கோணம் கூடும்.",
        r'|1\pm i\sqrt3|=\sqrt{1+3}=2',
        r'1\pm i\sqrt3=2e^{\pm i\pi/3}',
        r'4i=4e^{i\pi/2}')
    mcq(23, "After reducing the diagonal entries to the same root, subtract row one from each lower row. Expand along column one and factor the difference of squares. Conjugating the root reverses the sign.",
        "மூலைவிட்ட உறுப்புகளைச் சுருக்கிய பின் கீழுள்ள இரு நிரைகளிலிருந்தும் முதல் நிரையைக் கழிக்க. முதல் நிரல் வழியே விரித்து வர்க்கங்களின் வித்தியாசத்தைக் காரணிப்படுத்துக. இணை மூலத்தை எடுத்தால் குறி மாறும்.",
        r'-\omega^2-1=\omega^7=\omega',
        r'R_2\gets R_2-R_1,\quad R_3\gets R_3-R_1',
        r'3k=\begin{vmatrix}1&1&1\\0&\omega-1&\omega^2-1\\0&\omega^2-1&\omega-1\end{vmatrix}',
        r'3k=\begin{vmatrix}\omega-1&\omega^2-1\\\omega^2-1&\omega-1\end{vmatrix}',
        r'=(\omega-1)^2-(\omega^2-1)^2',
        r'=(\omega-\omega^2)(\omega+\omega^2-2)',
        r'\omega+\omega^2=-1,\quad k=\omega^2-\omega',
        r'\omega=\frac{-1\pm i\sqrt3}{2}\Rightarrow k=\mp i\sqrt3')
    mcq(25, "Replace the first column by the column sum. Subtract row one from both lower rows. Expand down the first column without dividing by z, since zero could be a root.",
        "முதல் நிரலுக்குப் பதில் மூன்று நிரல்களின் கூடுதலை எழுதுக. கீழுள்ள இரு நிரைகளிலிருந்தும் முதல் நிரையைக் கழிக்க. பூச்சியமும் மூலமாக இருக்கலாம் என்பதால் z ஆல் வகுக்காமல் முதல் நிரல் வழியே விரிக்க.",
        r'1+\omega+\omega^2=0,\quad C_1=(z,z,z)^{\mathsf T}',
        r'D=\begin{vmatrix}z&\omega&\omega^2\\z&z+\omega^2&1\\z&1&z+\omega\end{vmatrix}',
        r'R_2\gets R_2-R_1,\quad R_3\gets R_3-R_1',
        r'a=\omega^2-\omega,\quad a^2=\omega+\omega^2-2=-3',
        r'D=\begin{vmatrix}z&\omega&\omega^2\\0&z+a&1-\omega^2\\0&1-\omega&z-a\end{vmatrix}',
        r'D=z\begin{vmatrix}z+a&1-\omega^2\\1-\omega&z-a\end{vmatrix}',
        r'(1-\omega^2)(1-\omega)=2-\omega-\omega^2=3',
        r'D=z[(z+a)(z-a)-3]=z(z^2-a^2-3)')
    from edition2025.complex_reasoning import expand
    expand(out)
    return out
