"""Chapter 6.1–6.9. Insertions in the Detailed working only.

Numeric products below start with independently specified ordered operands.
Keep the signed component calculation beside the step that uses its result.
"""


def _coords(v):
    return '(' + ','.join(map(str, v)) + ')'


def _product(x, y):
    return f'({x})({y})' if x < 0 else f'{x}({y})'


def _dot(a, b):
    return sum(x * y for x, y in zip(a, b, strict=True))


def _scalar(a, b):
    return (_coords(a) + r'\cdot' + _coords(b),
            '=' + '+'.join(_product(x, y) for x, y in zip(a, b, strict=True)),
            '=' + ''.join(f'{x*y:+d}' for x, y in zip(a, b, strict=True)).lstrip('+')
            + '=' + str(_dot(a, b)))


def _cross(a, b, name):
    """Cofactors across the first row. Negate the entire middle minor."""
    result = []
    work = [_coords(a) + r'\times' + _coords(b)]
    for i, (j, k) in enumerate(((1, 2), (0, 2), (0, 1))):
        minor = _product(a[j], b[k]) + '-' + _product(a[k], b[j])
        term = a[j] * b[k] - a[k] * b[j]
        if i == 1:
            minor = '-[' + minor + ']'
            term = -term
        result.append(term)
        work.append(name + '_' + 'xyz'[i] + '=' + minor + '=' + str(term))
    return tuple(result), work


def contribute(add):
    _geometry(add)
    _volumes(add)
    _triple(add)
    _lines(add)
    _skew(add)
    _normal(add)
    _planes(add)
    _coplanar(add)
    _distances(add)


def _geometry(add):
    for key, u, v, en, ta, proof in (
        ('1', 'a', 'b',
         'Take distinct endpoints and exclude a diameter so that the chord and the line to its midpoint both have directions. The two radii have the same length.',
         'நாணின் முனைகள் வெவ்வேறு புள்ளிகள். நாண் விட்டமாக இல்லாதபோது மட்டுமே மையமும் நடுப்புள்ளியும் ஒரு கோட்டை வரையறுக்கும். இரு ஆரங்களின் நீளமும் சமம்.',
         'OM·AB = (OB²−OA²)/2 vanishes for equal radii. A diameter gives M=O and no unique OM.'),
        ('2', 'u', 'v',
         'The vertex lies off the base, so the median and base are both nonzero. Equal sides have equal squared lengths.',
         'உச்சி அடிப்பக்கத்தின் மீது இல்லை. எனவே நடுக்கோட்டின் நீளமும் அடிப்பக்கத்தின் நீளமும் பூச்சியமல்ல. சம பக்கங்களின் நீள வர்க்கங்களும் சமம்.',
         'For noncollinear A,B,C, AM·BC = (AC²−AB²)/2 = 0 with both directions defined.'),
        ('4', 'u', 'v',
         'The common midpoint proves bisection. Now use the equal side lengths to find the angle between the two nonzero diagonals.',
         'பொதுவான நடுப்புள்ளியால் மூலைவிட்டங்கள் ஒன்றையொன்று இருசமக்கூறிடுகின்றன. அவற்றின் நீளங்கள் பூச்சியமல்ல. அவற்றுக்கிடையேயுள்ள கோணத்தைக் காணச் சம பக்க நீளங்களைப் பயன்படுத்துக.',
         'AC and BD share (u+v)/2. Their dot product is AD²−AB² = 0 in a nondegenerate rhombus.'),
    ):
        u, v = r'\mathbf '+u, r'\mathbf '+v
        add('6.1/'+key, 3, '2 5 11 12 14 20 33',
            en + ' Expand by distributivity. The two mixed products cancel by symmetry.',
            ta + ' பங்கீட்டுப் பண்பால் விரிக்க. பரிமாற்றுப் பண்பால் கலப்பு உறுப்புகள் நீங்கும்.',
            rf'({u}+{v})\cdot({v}-{u})',
            rf'={u}\cdot{v}-|{u}|^2+|{v}|^2-{v}\cdot{u}',
            rf'{u}\cdot{v}={v}\cdot{u},\quad |{u}|=|{v}|',
            check=proof)

    add('6.1/3', 3, '5 11 12 13 14 36',
        'Exclude the endpoints so both rays exist. Distribute both minus signs. The mixed products are equal with opposite signs.',
        'இரு கதிர்களும் அமைய விட்டத்தின் முனைகளைத் தவிர்க்க. எதிர்மக் குறிகளுடன் பெருக்கி விரிக்க. சமமான கலப்புப் பெருக்கற்பலன்கள் எதிரெதிர்க் குறிகளுடன் வருகின்றன.',
        r'P\notin\{A,B\}',
        r'(\mathbf a-\mathbf p)\cdot(-\mathbf a-\mathbf p)',
        r'=-|\mathbf a|^2-\mathbf a\cdot\mathbf p'
        r'+\mathbf p\cdot\mathbf a+|\mathbf p|^2',
        check='PA·PB = OP²−OA² = 0 since P lies on the circle and P differs from both endpoints.')
    add('6.1/5', 3, '8 12 13 14 33',
        'Subtract the second squared length from the first. The two mixed terms add. Both side lengths are positive, so zero dot product forces a right angle.',
        'முதல் நீள வர்க்கத்திலிருந்து இரண்டாவது நீள வர்க்கத்தைக் கழிக்க. கலப்பு உறுப்புகள் கூடுகின்றன. இரு பக்க நீளங்களும் நேர்மம் என்பதால் திசையிலிப் பெருக்கல் பூச்சியமெனில் செங்கோணம் கிடைக்கும்.',
        r'0=2\mathbf u\cdot\mathbf v-(-2\mathbf u\cdot\mathbf v)',
        r'\mathbf u\cdot\mathbf v=|\mathbf u||\mathbf v|\cos\theta',
        check='The diagonal squared difference is 4u·v. Adjacent angles are supplementary, so all four are right angles.')
    add('6.1/6', 2, '2 4 6 13 33 40',
        'Follow the boundary in order. The two triangles traverse the shared diagonal in opposite directions, so it cancels. Each oriented area vector is half a cross product.',
        'நாற்கரத்தின் எல்லையை வரிசையாகச் சுற்றுக. பொது மூலைவிட்டத்தில் இரு முக்கோணங்களின் பயணத் திசைகள் எதிராக உள்ளதால் அது நீங்கும். ஒவ்வொரு திசையுள்ள பரப்பு வெக்டரும் வெக்டர் பெருக்கலின் பாதி.',
        r'\mathbf S_{ABC}=\tfrac12(\mathbf b\times\mathbf c)',
        r'\mathbf S_{ACD}=\tfrac12(\mathbf c\times\mathbf d)',
        r'\mathbf S=\mathbf S_{ABC}+\mathbf S_{ACD}',
        check='Oriented triangle sum cancels the common edge AC, and c×(d−b) = AC×BD. Take magnitude only after summing.')
    add('6.1/7', 1, '3 4 7 24 33',
        'Start the sides at the same end of the base. Their tips lie on the same parallel, so the displacement between tips is a real multiple of the nonzero base. Zero is allowed for coincident tips.',
        'பக்க வெக்டர்களைப் பொது அடிப்பக்கத்தின் ஒரே முனையிலிருந்து வரைக. அவற்றின் இறுதிப்புள்ளிகள் ஒரே இணைக்கோட்டில் உள்ளன. அவற்றின் இடப்பெயர்ச்சி, பூச்சியமற்ற அடிப்பக்க வெக்டரின் மெய்யெண் மடங்கு. புள்ளிகள் ஒன்றெனில் மடங்கு பூச்சியம்.',
        r'\mathbf w-\mathbf v=\lambda\mathbf u,\quad\lambda\in\mathbb R',
        check='The added displacement λu is parallel to u. Its cross product with u vanishes even for λ=0.')
    add('6.1/8', 2, '6 11 12 14 33',
        'Substitute the centroid vector and distribute. Two parallel factors span zero area.',
        'நடுக்கோட்டு மையத்தின் நிலை வெக்டரைப் பிரதியிட்டுப் பெருக்கி விரிக்க. இணையான இரு வெக்டர்களால் அமையும் பரப்பு பூச்சியம்.',
        r'3(\mathbf b\times\overrightarrow{AG})=\mathbf b\times(\mathbf b+\mathbf c)',
        r'=\underbrace{\mathbf b\times\mathbf b}_{\mathbf 0}+\mathbf b\times\mathbf c',
        check='Each centroid cross product is one third of its cyclic full-triangle product. The three interior areas sum to [ABC].')
    add('6.1/8', 4, '6 7 32 34',
        'For the other two bases use the centroid average from their starting points. Each term crossing a base with itself again vanishes.',
        'மற்ற இரு அடிப்பக்கங்களின் தொடக்கப் புள்ளிகளிலிருந்து நடுக்கோட்டு மையத்தின் நிலை வெக்டரைக் காண்க. அடிப்பக்க வெக்டரை அதனுடனேயே பெருக்கும் உறுப்பு மீண்டும் நீங்கும்.',
        r'3\overrightarrow{BG}=\overrightarrow{BC}+\overrightarrow{BA}',
        r'3(\overrightarrow{BC}\times\overrightarrow{BG})=\overrightarrow{BC}\times\overrightarrow{BA}',
        r'3\overrightarrow{CG}=\overrightarrow{CA}+\overrightarrow{CB}',
        r'3(\overrightarrow{CA}\times\overrightarrow{CG})=\overrightarrow{CA}\times\overrightarrow{CB}')
    add('6.1/9', 0, '2 5 11 16 25 33 38', '', '',
        check='On the unit circle the dot product by components equals the cosine of the signed angle difference by evenness and periodicity.')
    add('6.1/10', 3, '2 5 6 11 13 33 38',
        'Measure the turn from the first vector to the second, positive anticlockwise. Its sine gives the signed height for a unit side. Full turns do not change this height.',
        'முதல் வெக்டரிலிருந்து இரண்டாவதற்குச் சுழலும் கோணத்தை அளக்க. கடிகார எதிர்த்திசையை நேர்மமாகக் கொள்க. அலகுப் பக்கத்தின் குறியுடன் கூடிய உயரம் அக்கோணத்தின் சைன். முழுச் சுற்றுகளால் உயரம் மாறாது.',
        r'\delta=\alpha-(-\beta)=\alpha+\beta',
        r'(\mathbf v\times\mathbf u)_z=|\mathbf v||\mathbf u|\sin\delta',
        r'=1\cdot1\cdot\sin\delta=\sin(\alpha+\beta)', replace=1,
        check='The signed determinant cosβ sinα − (−sinβ) cosα has the sine of the oriented turn α+β, including negative turns.')
    add('6.1/10', 4, '2 6 11 13 16',
        'Keep the first vector in the first row. Subtracting the second diagonal product removes its minus sign.',
        'முதல் வெக்டரை முதல் நிரையில் வைக்க. இரண்டாவது மூலைவிட்டப் பெருக்கற்பலனைக் கழிக்கும்போது அதன் எதிர்மக் குறி மாறும்.',
        r'v_xu_y-v_yu_x=\begin{vmatrix}\cos\beta&-\sin\beta\\\cos\alpha&\sin\alpha\end{vmatrix}')
    add('6.1/11', 3, '11 12 13 30',
        'Check by computing the work of each force separately with the same displacement. Both negative third components multiply a negative displacement.',
        'ஒரே இடப்பெயர்ச்சிக்கு ஒவ்வொரு விசையும் செய்த வேலையைத் தனித்தனியே கணக்கிட்டுச் சரிபார்க்க. இரு விசைகளின் மூன்றாம் கூறுகளும் எதிர்மம். இடப்பெயர்ச்சியின் மூன்றாம் கூறும் எதிர்மம்.',
        r'W_1=8(4)+2(2)+(-6)(-2)=48',
        r'W_2=6(4)+2(2)+(-2)(-2)=32',
        r'W_1+W_2=48+32=80', at=1,
        check='Separate works 32+4+12=48 and 24+4+4=32 sum to 80 units.')
    add('6.1/12', 1, '2 4 5 11 19',
        'A nonzero direction divided by its length is a unit vector. Multiply it by the given magnitude to obtain the force.',
        'பூச்சியமற்ற திசை வெக்டரை அதன் நீளத்தால் வகுத்தால் அலகு வெக்டர் கிடைக்கும். அதைக் கொடுத்த எண்ணளவால் பெருக்கினால் விசை வெக்டர் கிடைக்கும்.',
        r'\mathbf F_i=|\mathbf F_i|\dfrac{\mathbf d_i}{|\mathbf d_i|},\quad |\mathbf d_i|>0',
        check='Lengths √50 and √200 match the force magnitudes. Work sums as (6+16−5)+(20+24+8)=69.')
    add('6.1/12', 2, '6 11 12 14 16',
        'The second scale factor is also one. Add corresponding components.',
        'இரண்டாம் விசைக்கும் பெருக்குக் காரணி ஒன்று. ஒத்த கூறுகளைக் கூட்டுக.',
        r'\mathbf F_2=\dfrac{10\sqrt2}{10\sqrt2}(10,6,-8)',
        r'\mathbf F=(3+10,4+6,5-8)', at=1, replace=1)
    add('6.1/12', 4, '6 11 12 13 16',
        'Pair each force component with the displacement along the same axis.',
        'விசையின் ஒவ்வொரு கூறையும் அதே அச்சில் உள்ள இடப்பெயர்ச்சிக் கூறுடன் பெருக்குக.',
        r'W=(13,10,-3)\cdot(2,4,-1)',
        r'=13(2)+10(4)+(-3)(-1)', at=1)
    for key, r, force, evidence in (
        ('13', (2, 5, -7), (3, 4, -5),
         'Torque (3,−11,−7) has squared length 179 and is orthogonal to r and F. Squared direction cosines sum to 1.'),
        ('14', (-10, -9, 5), (5, 3, 9),
         'Net torque (−96,115,15) equals the sum of the individual torques about the same point. Both scalar products vanish.'),
    ):
        torque, expansion = _cross(r, force, r'\tau')
        assert _dot(torque, r) == _dot(torque, force) == 0
        add('6.1/'+key, 3, '2 6 11 12 13 16 40',
            'Take the position difference first and the force second. The cofactor signs across the first row are «+,-,+», so negate the entire middle minor.',
            'முதலில் நிலை வேறுபாட்டையும் அடுத்து விசையையும் எடுக்க. முதல் நிரையின் இணைக்காரணிக் குறிகள் «+,-,+». எனவே நடுவிலுள்ள சிற்றணிக்கோவை முழுவதற்கும் குறியை மாற்றுக.',
            *expansion, at=int(key == '14'), replace=1, check=evidence)
    add('6.1/13', 5, '2 5 19 33',
        'The torque is nonzero, so divide by its length without reversing the direction. The resulting unit vector gives the three direction cosines.',
        'திருப்புவிசை பூச்சியமல்ல. அதன் நீளத்தால் வகுக்கும்போது திசை மாறாது. கிடைக்கும் அலகு வெக்டரின் கூறுகளே மூன்று திசைக்கொசைன்கள்.',
        r'|\boldsymbol\tau|=\sqrt{179}>0',
        r'(l,m,n)=\dfrac{\boldsymbol\tau}{|\boldsymbol\tau|}')
    add('6.1/14', 4, '11 12 30 33',
        'A cross product is orthogonal to each factor. Check the two scalar products separately.',
        'வெக்டர் பெருக்கல் அதன் இரு காரணிகளுக்கும் செங்குத்தாக அமையும். இரு திசையிலிப் பெருக்கல்களையும் தனித்தனியே சரிபார்க்க.',
        r'\boldsymbol\tau\cdot\mathbf r=960-1035+75=0',
        r'\boldsymbol\tau\cdot\mathbf F=-480+345+135=0', at=1)


def _volumes(add):
    for key, step, a, b, c, proof in (
        ('1', 1, (1, -2, 3), (2, 1, -2), (3, 2, 1),
         'The determinant in the given order is 24. Reversing b and c would give −24.'),
        ('2', 2, (-6, 14, 10), (14, -10, -6), (2, 4, -2),
         'The signed determinant is −264+224+760=720. Reversing the base edges leaves its absolute value unchanged.'),
        ('3', 1, None, (1, 2, -1), (-3, 7, 5),
         'Both roots satisfy the volume condition: |90| at −5 and |−90| at 85. The affine signed determinant has nonzero slope.'),
        ('5', 1, (-2, 5, 3), (1, 3, -2), (-3, 1, 4),
         'Base area squared is 300 by the Gram determinant, and (2√3/5)(10√3)=12 recovers the volume.'),
    ):
        cross, work = _cross(b, c, 'N')
        add('6.2/'+key, step, '2 4 6 11 12 13 16 40',
            r'Write «\mathbf N=\mathbf b\times\mathbf c». Use the cofactor signs «+,-,+» across the first row, reversing the sign of the entire middle minor.',
            r'«\mathbf N=\mathbf b\times\mathbf c» என்க. முதல் நிரையில் «+,-,+» என்ற இணைக்காரணிக் குறிகளைப் பயன்படுத்துக. நடுச் சிற்றணிக்கோவை முழுவதற்கும் குறியை மாற்றுக.',
            *work, r'\mathbf N='+_coords(cross), at=int(key in ('1','2')), replace=1, check=proof)
        if a:
            add('6.2/'+key, 2 if key == '1' else 3, '6 11 12 13 16',
                'The signed scalar product is the sum of the three corresponding component products.',
                'ஒத்த கூறுகளைப் பெருக்கிக் கூட்டினால் குறியுடன் கூடிய திசையிலிப் பெருக்கல் கிடைக்கும்.',
                *_scalar(a, cross), replace=int(key == '1'))
    add('6.2/3', 1, '2 6 11 12 13 21 33',
        'Volume is base area times perpendicular height. Take the absolute value of the scalar product to allow either orientation.',
        'கன அளவு என்பது அடிப்பரப்பையும் செங்குத்து உயரத்தையும் பெருக்கிய மதிப்பு. இரு திசைகளும் இயலும் என்பதால் திசையிலிப் பெருக்கலின் தனிமதிப்பை எடுக்க.',
        r'V=|\mathbf a\cdot\mathbf N|',
        r'=|(7,\lambda,-3)\cdot(17,-2,13)|',
        r'=|7(17)+\lambda(-2)+(-3)(13)|',
        r'=|119-2\lambda-39|', at=1, replace=1)
    add('6.2/3', 2, '12 13 21',
        'Subtract eighty in each case and divide by negative two.',
        'இரு நேர்வுகளிலும் எண்பதைக் கழித்து எதிர்ம இரண்டால் வகுக்க.',
        r'80-2\lambda=\pm90',
        r'-2\lambda=90-80=10\Rightarrow\lambda=-5',
        r'-2\lambda=-90-80=-170\Rightarrow\lambda=85', replace=2)
    add('6.2/4', 1, '2 4 11 12 14 40',
        'The brackets denote the signed volume. A repeated vector gives zero because the cross product is orthogonal to both factors.',
        'அடைப்புக்குறிகள் குறியுடன் கூடிய கன அளவைக் குறிக்கின்றன. வெக்டர் பெருக்கல் அதன் இரு காரணிகளுக்கும் செங்குத்து என்பதால் ஒரே வெக்டர் இருமுறை வந்தால் முப்பெருக்கல் பூச்சியம்.',
        r'D=[\mathbf a,\mathbf b,\mathbf c]=\mathbf a\cdot(\mathbf b\times\mathbf c)',
        r'(\mathbf a+\mathbf b)\cdot(\mathbf b\times\mathbf c)',
        r'=[\mathbf a,\mathbf b,\mathbf c]+[\mathbf b,\mathbf b,\mathbf c]',
        replace=1,
        check='Cyclic permutations are even. Three terms survive, all D with |D|=4, and exchanging two edges realizes the other sign.')
    add('6.2/4', 2, '11 12 13 14 21',
        'Expand both sums. Rotating the rows of a determinant uses two swaps, so the two sign changes cancel.',
        'இரு கூடுதல்களையும் விரிக்க. அணிக்கோவையின் நிரைகளைச் சுழற்சி முறையில் மாற்ற இரு பரிமாற்றங்கள் தேவை. எனவே இரு குறி மாற்றங்களும் ஒன்றையொன்று நீக்கும்.',
        r'[\mathbf b,\mathbf c,\mathbf a]+[\mathbf c,\mathbf c,\mathbf a]=D+0',
        r'[\mathbf c,\mathbf a,\mathbf b]+[\mathbf a,\mathbf a,\mathbf b]=D+0')
    add('6.2/5', 3, '2 12 19 33',
        'Since the base has positive area, divide the volume by that area. Multiply numerator and denominator by the same nonzero radical.',
        'அடிப்பரப்பு நேர்மம் என்பதால் கன அளவை அடிப்பரப்பால் வகுக்க. தொகுதியையும் பகுதியையும் ஒரே பூச்சியமற்ற கரணியால் பெருக்குக.',
        r'V=Ah,\quad A=10\sqrt3>0',
        r'h=\dfrac{12}{10\sqrt3}\dfrac{\sqrt3}{\sqrt3}=\dfrac{12\sqrt3}{30}=\dfrac{2\sqrt3}{5}', at=1, replace=1)
    add('6.2/6', 1, '6 11 12 16 33',
        'Place the two vectors tail to tail. Their sum is the diagonal of the parallelogram they span.',
        'இரு வெக்டர்களின் தொடக்கப் புள்ளிகளையும் ஒன்றாக வைக்க. அவற்றின் கூடுதல் அவை அமைக்கும் இணைகரத்தின் மூலைவிட்ட வெக்டர்.',
        r'(2+1,3+(-2),1+2)=(3,1,3)',
        at=1, check='First two vectors are not proportional. The third is exactly their sum, so the three rows have rank two.')
    add('6.2/7', 1, '2 5 6 11 12 13 16 31',
        'Coplanarity means the signed volume is zero. Expand the first row using alternating signs, then take the scalar product with the first vector.',
        'ஒரே தளத்தில் அமைந்தால் குறியுடன் கூடிய கன அளவு பூச்சியம். முதல் நிரையில் மாறி வரும் குறிகளுடன் விரித்துப் பின் முதல் வெக்டருடன் திசையிலிப் பெருக்கல் செய்க.',
        r'\mathbf b\times\mathbf c=\begin{vmatrix}\hat i&\hat j&\hat k\\1&0&0\\1&2&c_3\end{vmatrix}',
        r'=(0,-(1c_3-0),1(2)-0)',
        r'(1,1,1)\cdot(0,-c_3,2)',
        r'=1(0)+1(-c_3)+1(2)=2-c_3', replace=2,
        check='The unique root is c₃=2 and the resulting vector equals 2a−b, proving sufficiency.')
    add('6.2/8', 2, '6 11 12 13 16 25',
        'Use the zero middle component of the first vector. Negate the middle minor before removing brackets.',
        'முதல் வெக்டரின் நடுக்கூறு பூச்சியம். அடைப்புக்குறிகளை நீக்குமுன் நடுச் சிற்றணிக்கோவையின் குறியை மாற்றுக.',
        r'\mathbf N=\mathbf a\times\mathbf b',
        r'=\begin{vmatrix}\hat i&\hat j&\hat k\\1&0&-1\\x&1&1-x\end{vmatrix}',
        r'N_x=0(1-x)-(-1)(1)=1',
        r'N_y=-[1(1-x)-(-1)x]=-1',
        r'N_z=1(1)-0(x)=1',
        check='(1,−1,1)·(y,x,1+x−y)=1 identically. No division restricts either parameter.')
    add('6.2/8', 3, '6 11 14',
        'Multiply corresponding components, keeping the whole last component in brackets.',
        'கடைசிக் கூறை அடைப்புக்குறிக்குள் வைத்து ஒத்த கூறுகளைப் பெருக்குக.',
        r'(1,-1,1)\cdot(y,x,1+x-y)',
        r'=1(y)+(-1)x+1(1+x-y)')
    add('6.2/9', 2, '5 11 12 13 14 20 21',
        'Apply the cofactor signs to the three minors. The two terms involving the product of the first and third parameters cancel.',
        'மூன்று சிற்றணிக்கோவைகளுக்கும் இணைக்காரணிக் குறிகளை இடுக. முதல், மூன்றாம் அளவுருக்களின் பெருக்கல் கொண்ட இரு உறுப்புகளும் நீங்கும்.',
        r'a(0b-1c)-a(1b-1c)+c(1c-0c)=0',
        r'-ac-ab+ac+c^2=0', replace=1,
        check='The determinant is c²−ab. With a=b=1,c=−1 it vanishes but c is not the nonnegative geometric mean.')
    add('6.2/9', 3, '5 20 21 36',
        'For real values the square cannot be negative. A positive product gives two signs. A zero product forces zero. Only the nonnegative choice can be the usual geometric mean.',
        'மெய்யெண்ணின் வர்க்கம் எதிர்மமாகாது. பெருக்கற்பலன் நேர்மமெனில் இரு குறிகள் உண்டு. பூச்சியமெனில் மூலம் பூச்சியம். எதிர்மமற்ற மூலமே வழக்கமான பெருக்குச் சராசரியாக அமையும்.',
        r'ab>0\Rightarrow c=\pm\sqrt{ab}',
        r'ab=0\Rightarrow c=0')
    add('6.2/10', 1, '2 5 19 21 24 33',
        'The given nonzero vectors make an angle strictly between zero and a straight angle. Their cross product is nonzero. The unit normal can point either way.',
        'கொடுத்த பூச்சியமற்ற வெக்டர்களுக்கு இடையேயான கோணம் பூச்சியத்தை விடப் பெரியது, நேர்க்கோணத்தை விடச் சிறியது. எனவே வெக்டர் பெருக்கல் பூச்சியமல்ல. அலகுச் செங்குத்து வெக்டருக்கு இரு திசைகள் இயலும்.',
        r'\mathbf N=\mathbf a\times\mathbf b,\quad |\mathbf N|>0',
        r'\mathbf c=\pm\dfrac{\mathbf N}{|\mathbf N|}',
        r'\mathbf N\cdot\mathbf c=\pm\dfrac{|\mathbf N|^2}{|\mathbf N|}=\pm|\mathbf N|',
        check='Both unit normals give squared signed area |a|²|b|² sin²(π/6)=|a|²|b|²/4.')


def _triple(add):
    for number, a, b, c in (
        (1, (1, -2, 3), (2, 1, -2), (3, 2, 1)),
        (4, (2, 3, -1), (3, 5, 2), (-1, -2, 3)),
    ):
        for part in ('i', 'ii'):
            key = f'6.3/{number}-{part}'
            left = part == 'i'
            first, work = _cross(a, b, 'U') if left else _cross(b, c, 'U')
            result, outer = _cross(first, c, 'V') if left else _cross(a, first, 'V')
            x, y = (b, c) if left else (a, b)
            z = a if left else c
            p, q = _dot(a, c), _dot(x, y)
            assert result == tuple(p*i-q*j for i, j in zip(b, z, strict=True))
            add(key, 1, '2 6 11 12 13 16 25 40',
                r'Call the cross product inside the brackets «\mathbf U». Use «+,-,+» for the three minors. The middle sign changes the entire difference.',
                r'அடைப்புக்குறிக்குள் உள்ள வெக்டர் பெருக்கலை «\mathbf U» என்க. மூன்று சிற்றணிக்கோவைகளுக்கும் «+,-,+» என்ற குறிகளை இடுக. நடுக்குறி முழு வித்தியாசத்தின் குறியையும் மாற்றும்.',
                r'\mathbf U=\mathbf a\times\mathbf b' if left else r'\mathbf U=\mathbf b\times\mathbf c',
                *work, r'\mathbf U='+_coords(first),
                at=int(number == 1), replace=1,
                check=f'Independent expansion {p}b−({q})'+('a' if left else 'c')+f' gives {result}, matching the two ordered cross products.')
            add(key, 2 if number == 1 else 1, '6 11 12 13 16 40',
                (r'Use «\mathbf U» first in the second cross product.' if left else
                 r'Use «\mathbf U» last in the second cross product.'),
                (r'இரண்டாம் வெக்டர் பெருக்கலில் «\mathbf U»-ஐ முதலில் எடுக்க.' if left else
                 r'இரண்டாம் வெக்டர் பெருக்கலில் «\mathbf U»-ஐ இரண்டாவதாக எடுக்க.'),
                r'\mathbf V=\mathbf U\times\mathbf c' if left else r'\mathbf V=\mathbf a\times\mathbf U',
                *outer, r'\mathbf V='+_coords(result),
                at=int(number == 4), replace=3 if number == 1 else 2)
            if number == 4:
                add(key, 2, '6 11 12 13 16 25',
                    'Evaluate the right side independently. Each scalar product gives one coefficient before the subtraction.',
                    'வலப்பக்கத்தைத் தனியாகக் கணக்கிடுக. கழிப்பதற்கு முன் ஒவ்வொரு திசையிலிப் பெருக்கலும் ஒரு கெழுவைத் தரும்.',
                    *_scalar(a, c), *_scalar(x, y), replace=2)
                add(key, 3, '6 11 12 13 16 25',
                    ('Subtracting a negative multiple means adding the corresponding positive multiple.' if left else
                     'Subtract the second scaled vector component by component, reversing both negative signs.'),
                    ('எதிர்ம மடங்கைக் கழிப்பது அதற்குரிய நேர்ம மடங்கைக் கூட்டுவதற்குச் சமம்.' if left else
                     'இரண்டாம் வெக்டரின் மடங்கைக் கூறுவாரியாகக் கழிக்க. இரு எதிர்மக் குறிகளையும் மாற்றுக.'),
                    r'(-33,-55,-22)-(-14,-21,7)' if left else r'(-33,-55,-22)-(-19,-38,57)',
                    r'=(-33+14,-55+21,-22-7)' if left else r'=(-33+19,-55+38,-22-57)', at=1)
    add('6.3/2', 1, '2 4 6 16 20 40',
        'A coordinate unit vector has squared length one. Its scalar product with the given vector extracts a single coordinate, even for the zero vector.',
        'ஆய அலகு வெக்டரின் நீள வர்க்கம் ஒன்று. கொடுத்த வெக்டருடன் அதன் திசையிலிப் பெருக்கல் ஓர் ஆயத்தை மட்டும் தரும். பூச்சிய வெக்டருக்கும் இது பொருந்தும்.',
        r'\mathbf e\cdot\mathbf e=1',
        r'\mathbf a=(a_x,a_y,a_z),\quad\mathbf a\cdot\hat i=a_x',
        check='Each coordinate is omitted once and included twice across the three projections, leaving exactly 2a.')
    add('6.3/3', 1, '2 7 12 14 20 25',
        'In the coefficient determinant, add the first two rows to the third. These row additions preserve the determinant and produce a zero row. This needs no independence assumption.',
        'கெழு அணிக்கோவையில் முதல் இரு நிரைகளையும் மூன்றாம் நிரையுடன் கூட்டுக. இக்கூட்டல்களால் அணிக்கோவையின் மதிப்பு மாறாது. பூச்சிய நிரை கிடைக்கும். நேரியல் சார்பின்மை தேவையில்லை.',
        r'R_3\gets R_3+R_1+R_2',
        r'(-1+1+0,0-1+1,1+0-1)',
        r'=(0,0,0)', at=1,
        check='Adding the three argument vectors telescopes to zero. Dependence makes their signed volume zero for all vectors.')
    for step, b in ((1, (-1, 2, -4)), (2, (1, 1, 1))):
        name = 'U' if step == 1 else 'V'
        result, work = _cross((2, 3, -1), b, name)
        add('6.3/5', step, '6 11 12 13 16',
            'Place the common vector first. Expand each component with cofactor signs «+,-,+».',
            'பொது வெக்டரை முதலில் வைக்க. ஒவ்வொரு கூறையும் «+,-,+» என்ற இணைக்காரணிக் குறிகளுடன் விரிக்க.',
            r'\mathbf U=\mathbf a\times\mathbf b' if step == 1 else r'\mathbf V=\mathbf a\times\mathbf c',
            *work, r'\mathbf ' + name + '=' + _coords(result), replace=2)
    add('6.3/5', 3, '6 11 12 13 16 30',
        'Now take a scalar product. All three contributions are negative.',
        'இப்போது திசையிலிப் பெருக்கல் செய்க. மூன்று பெருக்கற்பலன்களும் எதிர்மம்.',
        r'\mathbf U\cdot\mathbf V', *_scalar((-10, 9, 7), (4, -3, -1)), replace=1,
        check='Lagrange’s identity independently gives 14(−3)−8(4)=−74.')
    add('6.3/6', 1, '5 20 24 33 40',
        'Even if the vectors all lie along one line, choose any plane containing it. A zero cross product here can be written as zero times its unit normal, so no division is needed.',
        'எல்லா வெக்டர்களும் ஒரே கோட்டில் அமைந்தாலும் அக்கோட்டைக் கொண்ட ஏதேனும் ஒரு தளத்தைத் தேர்க. உள் வெக்டர் பெருக்கல் பூச்சியமெனில் அதை அலகுச் செங்குத்து வெக்டரின் பூச்சிய மடங்காக எழுதலாம். வகுத்தல் தேவையில்லை.',
        r'\mathbf 0=0\mathbf n,\quad \lambda,\mu\in\mathbb R',
        check='Both inner cross products belong to the same one-dimensional normal subspace, including zero. Alternation gives the zero vector.')
    add('6.3/7', 2, '6 11 12 13 16',
        'Multiply corresponding components, first with the third vector, then with the second.',
        'முதல் வெக்டரின் ஒத்த கூறுகளை முதலில் மூன்றாம் வெக்டருடனும் பின் இரண்டாம் வெக்டருடனும் பெருக்குக.',
        *_scalar((1, 2, 3), (3, 2, 1)), *_scalar((1, 2, 3), (2, -1, 1)), replace=2)
    add('6.3/7', 3, '5 11 12 13 24 30',
        'Before comparing coefficients, test independence. The determinant is nonzero, so the same vector has only one expansion in these three directions.',
        'கெழுக்களை ஒப்பிடுமுன் நேரியல் சார்பின்மையைச் சோதிக்க. அணிக்கோவை பூச்சியமல்ல. எனவே இம்மூன்று திசைகளில் ஒரே வெக்டருக்கு ஒரே ஒரு விரிவாக்கமே உண்டு.',
        r'D=\begin{vmatrix}1&2&3\\2&-1&1\\3&2&1\end{vmatrix}',
        r'=1(-1-2)-2(2-3)+3(4+3)',
        r'=-3+2+21=20\ne0',
        check='Solving the independent component system yields (0,10,−3). The common vector is (11,−16,7).')
    add('6.3/8', 3, '5 6 24 30 35 36',
        'Use the included angle. Cosine decreases from one to negative one on this interval. The two unit lengths make the scalar product exactly its cosine.',
        'இடைப்பட்ட கோணத்தை எடுக்க. இவ்விடைவெளியில் கொசைன் ஒன்றிலிருந்து எதிர்ம ஒன்றுவரை குறைகிறது. இரு நீளங்களும் ஒன்று என்பதால் திசையிலிப் பெருக்கல் அக்கோணத்தின் கொசைனுக்குச் சமம்.',
        r'0\le\theta\le\pi',
        r'\hat a\cdot\hat c=1\cdot1\cdot\cos\theta',
        check='Independence forces a·c=1/2 and a·b=0. Unit vectors i,j,(1/2,0,√3/2) realize both and the given product.')


def _lines(add):
    for key, t, equations, check in (
        ('1', 't', r'x-4=2t,\quad y-3=-6t,\quad z+7=7t',
         'At t=0 the fixed point is recovered. The displacement (2t,−6t,7t) has zero cross product with (2,−6,7).'),
        ('2', 's', r'x+2=-4s,\quad y-3=5s,\quad z-4=-6s',
         'The original 8−z reverses the last sign. At s=0 the new point is recovered with direction (−4,5,−6).'),
        ('4', 't', r'x-5=2t,\quad y-6=3t,\quad z-7=6t',
         't=0,1 recover the two endpoints. The squared direction cosines sum to (4+9+36)/49=1.'),
    ):
        add('6.4/'+key, 5 if key == '4' else 3, '2 4 6 12 13 19 31 33',
            f'The displacement is a multiple of the direction. All three direction components are nonzero. Divide each equation by its own coefficient to recover the same real parameter «{t}».',
            f'இடப்பெயர்ச்சி திசை வெக்டரின் ஒரு மடங்கு. மூன்று திசைக் கூறுகளும் பூச்சியமல்ல. ஒவ்வொரு சமன்பாட்டையும் அதற்குரிய கெழுவால் வகுத்தால் ஒரே மெய்த் துணையலகு «{t}» கிடைக்கும்.',
            rf'(x,y,z)-\mathbf p={t}\mathbf d' if key == '1' else (
                r'(x,y,z)-(-2,3,4)=s(-4,5,-6)' if key == '2' else
                r'(x,y,z)-(5,6,7)=t(2,3,6)'),
            equations, check=check)
    add('6.4/3', 1, '2 4 6 19 24 33',
        'A general point is obtained by adding a real multiple of the direction to the first point. The first and second components of the direction are nonzero, so each requested intersection is unique.',
        'முதல் புள்ளியின் நிலை வெக்டருடன் திசை வெக்டரின் மெய்யெண் மடங்கைக் கூட்டினால் பொதுப்புள்ளி கிடைக்கும். திசையின் முதல் இரு கூறுகளும் பூச்சியமல்ல. எனவே கொடுத்த ஒவ்வொரு தளத்தையும் கோடு ஒரே புள்ளியில் வெட்டும்.',
        r'(x,y,z)=(6,7,4)+t(2,-3,5)', at=1,
        check='The xz point gives all ratios 7/3, the yz point gives all ratios −3. Both are outside the finite segment.')
    add('6.4/3', 2, '6 11 12',
        'Put the same parameter into the two remaining coordinates. Use thirds to add.',
        'மீதமுள்ள இரு ஆயங்களிலும் அதே துணையலகைப் பிரதியிடுக. கூட்டுவதற்குப் பொதுப்பகுதி மூன்றை எடுக்க.',
        r'x=6+2\left(\dfrac73\right)=\dfrac{18+14}3=\dfrac{32}3',
        r'z=4+5\left(\dfrac73\right)=\dfrac{12+35}3=\dfrac{47}3', at=1, replace=2)
    add('6.4/3', 3, '6 11 13',
        'The negative parameter reverses the signs of both direction components.',
        'எதிர்மத் துணையலகால் இரு திசைக் கூறுகளின் குறிகளும் மாறும்.',
        r'y=7-3(-3)=7+9=16', r'z=4+5(-3)=4-15=-11', at=1, replace=1)
    add('6.4/4', 3, '2 5 6 19 22',
        'Choose the direction from the first point to the second. The positive length permits division. Reversing direction changes all signs together.',
        'முதல் புள்ளியிலிருந்து இரண்டாம் புள்ளிக்குச் செல்லும் திசையைத் தேர்க. நீளம் நேர்மம் என்பதால் வகுக்கலாம். எதிர்த்திசையில் எல்லாக் குறிகளையும் ஒன்றாக மாற்ற வேண்டும்.',
        r'\dfrac{\mathbf d}{|\mathbf d|}=\dfrac{(2,3,6)}7,\qquad 7>0')
    add('6.4/5-iii', 1, '6 7 13 19 34',
        'Use a separate common value for each chain of equalities. Multiply the resulting direction ratios by six and twelve respectively to clear the denominators.',
        'இரு சமத்தொடர்களுக்கும் தனித்தனிப் பொது மதிப்புகள் எடுக்க. கிடைக்கும் திசை விகிதங்களை முறையே ஆறு, பன்னிரண்டால் பெருக்கிப் பகுதிகளை நீக்குக.',
        r'2x=3y=-z=t',
        r'(x,y,z)=t\left(\dfrac12,\dfrac13,-1\right)',
        r'6x=-y=-4z=s',
        r'(x,y,z)=s\left(\dfrac16,-1,-\dfrac14\right)')
    for part, u, v, proof in (
        ('i', (1, 2, -2), (-1, -2, 2),
         'The directions are negatives, with absolute cosine one. The smaller angle is zero, outside the strict acute interval.'),
        ('ii', (3, 4, 5), (2, 1, 1),
         '15/√300 = √3/2 gives 30° on the smaller-angle range. Reversing either direction preserves it.'),
        ('iii', (3, 2, -6), (2, -12, -3),
         'Both lines contain the origin. Dot product 6−24+18=0 gives a right angle, outside the strict acute interval.'),
    ):
        add('6.4/5-'+part, 2, '2 5 6 11 12 16 19 33 36',
            'Check both lengths before dividing. Either line may be traced in reverse, so take the absolute value for the smaller angle, including its endpoints.',
            'வகுக்கும் முன் இரு நீளங்களையும் சோதிக்க. இரு கோடுகளிலும் எதிர்த்திசையில் செல்லலாம். எனவே எல்லை மதிப்புகளையும் கொண்ட சிறிய கோணத்திற்குத் தனிமதிப்பை எடுக்க.',
            rf'|\mathbf u|^2={u[0]**2}+{u[1]**2}+{u[2]**2}={_dot(u,u)}>0',
            rf'|\mathbf v|^2={v[0]**2}+{v[1]**2}+{v[2]**2}={_dot(v,v)}>0',
            r'\cos\theta=\dfrac{|\mathbf u\cdot\mathbf v|}{|\mathbf u||\mathbf v|},\quad 0\le\theta\le\frac\pi2',
            *_scalar(u, v), replace=int(part != 'i'), check=proof)
    add('6.4/5-ii', 3, '12 14 19',
        'Combine the positive radicals, then rationalise the denominator.',
        'நேர்ம வர்க்கமூலங்களை இணைத்துப் பகுதியை விகிதமுறு எண்ணாக்குக.',
        r'\sqrt{50}\sqrt6=\sqrt{300}=10\sqrt3',
        r'\cos\theta=\dfrac{15}{\sqrt{50}\sqrt6}=\dfrac{15}{10\sqrt3}',
        r'=\dfrac{15\sqrt3}{30}=\dfrac{\sqrt3}2', replace=1)
    add('6.4/5-iii', 2, '5 6 19 36',
        'Both lengths are positive. A zero numerator gives zero cosine, the right-angle endpoint.',
        'இரு நீளங்களும் நேர்மம். தொகுதி பூச்சியமாதலால் கொசைனும் பூச்சியம். எனவே எல்லைக் கோணமான செங்கோணம் கிடைக்கும்.',
        r'\cos\theta=\dfrac0{7\sqrt{157}}=0', at=1)
    add('6.4/6', 1, '6 11 13 16 33',
        'Subtract the vertex coordinates in the same order for both sides.',
        'இரு பக்கங்களுக்கும் ஒரே வரிசையில் உச்சியின் ஆயங்களைக் கழிக்க.',
        r'\overrightarrow{BA}=(7-6,2-0,1-3)',
        r'\overrightarrow{BC}=(4-6,2-0,4-3)',
        check='BA²=BC²=9 and AC²=18. Thus the right angle is at B by the converse of Pythagoras.')
    add('6.4/6', 2, '2 5 6 11 19 36',
        'These rays have fixed directions. Use their signed dot product to find the interior angle.',
        'இக்கதிர்களின் திசைகள் மாறாதவை. உட்கோணம் காணக் குறியுடன் கூடிய திசையிலிப் பெருக்கலைப் பயன்படுத்துக.',
        r'BA=\sqrt{1+4+4}=3,\quad BC=\sqrt{4+4+1}=3',
        *_scalar((1, 2, -2), (-2, 2, 1)), r'\cos\angle ABC=\dfrac0{3\cdot3}=0', replace=1)
    add('6.4/7', 1, '6 11 12 13 16',
        'Subtract the whole starting coordinate, especially the bracket in the last component.',
        'தொடக்கப் புள்ளியின் முழு ஆயத்தையும் கழிக்க. குறிப்பாகக் கடைசிக் கூறின் அடைப்புக்குறியைக் கவனிக்க.',
        r'\mathbf u=((a-1)-2,4-1,-1-4)',
        r'\mathbf v=(5-0,3-2,-2-(b-1))',
        r'-2-(b-1)=-2-b+1=-b-1',
        check='Substitution gives (15,3,−5)=3(5,1,−5/3). The fixed endpoints differ by a vector not parallel to either direction.')
    add('6.4/7', 3, '11 12 13',
        'Distribute the common factor before isolating the last unknown.',
        'கடைசி மாறியைத் தனியாக்கும் முன் பொதுக் காரணியை அடைப்புக்குறிக்குள் பெருக்குக.',
        r'-5=3(-b-1)=-3b-3',
        r'-5+3=-3b\Rightarrow b=\dfrac{-2}{-3}=\dfrac23', at=1, replace=1)
    add('6.4/8', 1, '5 6 13 19 36',
        'The two printed denominators involving the parameter must be nonzero. Clear them separately on the two lines.',
        'அளவுரு உள்ள இரு பகுதிகளும் பூச்சியமல்லாதிருக்க வேண்டும். இரு கோடுகளிலும் தனித்தனியே பகுதிகளை நீக்குக.',
        r'5m+2\ne0,\quad4m\ne0',
        r'm\notin\left\{-\dfrac25,0\right\}',
        r'2-y=5t,\quad 1-z=-t',
        r'2y+1=4ms,\quad 1-z=-3s',
        check='The only orthogonal directions occur at admissible m=1. Matching x,z then forces incompatible y values 23/4 and −1.')
    add('6.4/8', 2, '6 11 13 16',
        'Multiply the parameter coefficients in matching positions.',
        'துணையலகுகளின் ஒத்த இடத்துக் கெழுக்களைப் பெருக்குக.',
        r'\mathbf u\cdot\mathbf v=(5m+2)(1)+(-5)(2m)+1(3)', at=2)
    add('6.4/8', 3, '5 6 11 12 23 30 33',
        'This value is allowed. Check for a meeting point separately by equating the first and last coordinates. The middle coordinates disagree.',
        'இம்மதிப்பு அனுமதிக்கப்படுகிறது. சந்திப்புள்ளி உள்ளதா என முதல் மற்றும் கடைசி ஆயங்களைச் சமப்படுத்தித் தனியாகச் சோதிக்க. நடு ஆயங்கள் சமமல்ல.',
        r'5+7t=s,\qquad 1+t=1+3s',
        r't=3s\Rightarrow 5+21s=s',
        r's=-\dfrac5{20}=-\dfrac14,\quad t=-\dfrac34',
        r'y_1=2-5(-\tfrac34)=\tfrac{23}4',
        r'y_2=2(-\tfrac14)-\tfrac12=-1', at=1)
    add('6.4/9', 3, '6 11 12 13 16 33',
        'Read the multiplier from the second component. Apply it to all three components to test alignment.',
        'இரண்டாம் கூறிலிருந்து மடங்கைக் காண்க. அதை மூன்று கூறுகளுக்கும் பயன்படுத்தி ஒரே கோட்டில் அமைவதைச் சோதிக்க.',
        r'-2(-3,1,1)=((-2)(-3),-2,-2)',
        r'=(6,-2,-2)',
        check='The line A+t(−3,1,1) contains B and C at t=1,−2 respectively.')


def _skew(add):
    _, work = _cross((2, -2, 1), (1, 2, 2), 'N')
    add('6.5/1', 2, '2 6 11 12 13 16 19 24',
        'Find the components of the common normal using cofactor signs «+,-,+». The result is nonzero, so the directions are independent. Divide by negative three to simplify.',
        'பொதுச் செங்குத்து வெக்டரின் கூறுகளை «+,-,+» என்ற இணைக்காரணிக் குறிகளுடன் காண்க. விடை பூச்சியமல்ல. எனவே திசைகள் சார்பற்றவை. எதிர்ம மூன்றால் வகுத்து எளிமைப்படுத்துக.',
        r'\mathbf N=\mathbf u\times\mathbf v', *work,
        r'\mathbf d=\dfrac{(-6,-3,6)}{-3}', replace=2,
        check='The direction is orthogonal to both inputs. Determinants 72 and −33 rule out either intersection, so no common intersecting perpendicular through the prescribed point exists.')
    add('6.5/1', 4, '6 13 19',
        'Every direction component is nonzero. Solve each coordinate equation for the same parameter.',
        'எல்லாத் திசைக் கூறுகளும் பூச்சியமற்றவை. ஒவ்வோர் ஆயச் சமன்பாட்டிலிருந்தும் ஒரே துணையலகைக் காண்க.',
        r'x-5=2t,\quad y-2=t,\quad z-8=-2t')
    add('6.5/1', 5, '5 11 12 16 30 33',
        'Meeting the first line would require the displacement between fixed points to lie in the plane of the two directions. Its dot product with their normal would then vanish. Test this condition.',
        'முதல் கோட்டைச் சந்திக்க வேண்டுமெனில் நிலைப்புள்ளிகளுக்கிடையேயான இடப்பெயர்ச்சி இரு திசைகள் அமைக்கும் தளத்தில் அமைய வேண்டும். அப்போது தளத்தின் செங்குத்து வெக்டருடன் அதன் திசையிலிப் பெருக்கல் பூச்சியமாகும். இதைச் சோதிக்க.',
        r'\mathbf w_1=(1-5,1-2,-1-8)',
        r'\mathbf A=\mathbf d\times\mathbf u',
        *_cross((2, 1, -2), (2, -2, 1), 'A')[1],
        r'\mathbf w_1\cdot\mathbf A',
        *_scalar((-4, -1, -9), (-3, -6, -6)), at=2)
    add('6.5/1', 5, '5 11 12 16 30 33',
        'Repeat for the second line. Both products are nonzero, so neither line is met.',
        'இரண்டாம் கோட்டிற்கும் இதே சோதனையைச் செய்க. இரு பெருக்கல்களும் பூச்சியமல்ல. எனவே எந்தக் கோட்டையும் சந்திக்காது.',
        r'\mathbf w_2=(2-5,-1-2,-3-8)',
        r'\mathbf B=\mathbf d\times\mathbf v',
        *_cross((2, 1, -2), (1, 2, 2), 'B')[1],
        r'\mathbf w_2\cdot\mathbf B',
        *_scalar((-3, -3, -11), (6, -6, 3)), at=2)
    for key, u, v, w, n, evidence in (
        ('2', (1, 2, -3), (2, 4, -5), (-3, 1, -4), (2, -1, 0),
         'Solving for a connector perpendicular to both lines gives s=9, t=23/5. Its length is 7/√5.'),
        ('5', (12, 6, -1), (6, 6, 1), (1, -2, 1), (2, -3, 6),
         'The original parameters s=22/7, t=19/7 give the connector (4,−6,12)/7 of length 2, perpendicular to both directions.'),
    ):
        cross, work = _cross(u, v, 'N')
        pos = 1 if key == '2' else 2
        add('6.5/'+key, pos, '2 6 11 12 13 16 24',
            'Expand the ordered cross product using signs «+,-,+». A nonzero result rules out parallel directions.',
            'வரிசையைப் பாதுகாத்து வெக்டர் பெருக்கலை «+,-,+» என்ற குறிகளுடன் விரிக்க. பூச்சியமற்ற விடையால் திசைகள் இணை அல்ல எனத் தெரிகிறது.',
            r'\mathbf N=\mathbf u\times\mathbf v', *work,
            (r'\mathbf n=\mathbf N=' if key == '2' else r'\mathbf n=\dfrac{\mathbf N}{6}=') + _coords(n),
            at=2 if key == '2' else 0, replace=1 if key == '2' else 2, check=evidence)
        add('6.5/'+key, pos+1, '5 6 11 12 16 24 33',
            'If the lines intersect, their connector is a linear combination of the two directions and hence orthogonal to the normal. Calculate its signed scalar product.',
            'கோடுகள் சந்தித்தால் இணைப்பு வெக்டர் இரு திசை வெக்டர்களின் நேரியல் சேர்ப்பாக அமையும். எனவே அது பொதுச் செங்குத்து வெக்டருக்குச் செங்குத்தாகும். குறியுடன் கூடிய திசையிலிப் பெருக்கலைக் கணக்கிடுக.',
            *_scalar(w, n), at=1, replace=1)
    add('6.5/2', 3, '2 5 6 19 33 37',
        'Every connector has the same projection along the normal. Any extra perpendicular component increases its length. To attain the minimum, choose the connector equal to this projection vector.',
        'ஒவ்வோர் இணைப்பு வெக்டருக்கும் பொதுச் செங்குத்துத் திசையில் ஒரே வீழல் கிடைக்கும். அதற்குச் செங்குத்தாகக் கூடுதல் கூறு இருந்தால் நீளம் அதிகரிக்கும். மீச்சிறு நீளத்தை அடைய இணைப்பு வெக்டரே வீழல் வெக்டராக அமைய வேண்டும்.',
        r'|\mathbf n|^2=2^2+(-1)^2+0=5>0',
        r'\mathbf h=\dfrac{\mathbf w\cdot\mathbf n}{|\mathbf n|^2}\mathbf n=-\dfrac75(2,-1,0)')
    add('6.5/2', 3, '6 11 12 30 37',
        'Match the first and last components to find the two parameters. The middle component agrees too.',
        'முதல், கடைசிக் கூறுகளைச் சமப்படுத்தி இரு துணையலகுகளையும் காண்க. நடுக்கூறும் பொருந்துகிறது.',
        r'\mathbf w+t\mathbf v-s\mathbf u=\mathbf h',
        r'-3+2t-s=-\dfrac{14}5,\quad -4-5t+3s=0',
        r's=2t-\dfrac15,\quad -4+t-\dfrac35=0',
        r't=\dfrac{23}5,\quad s=9',
        r'1+4(\tfrac{23}5)-2(9)=\tfrac75')
    add('6.5/3', 2, '6 11 12 13 19',
        'Collect terms and substitute the first parameter into the last-coordinate equation.',
        'ஒத்த உறுப்புகளைச் சேர்த்து, முதல் துணையலகை இறுதி ஆயச் சமன்பாட்டில் பிரதியிடுக.',
        r'1-4=4s-2s\Rightarrow 2s=-3',
        r's=-\dfrac32,\quad t=1+4(-\tfrac32)=-5', at=2, replace=1,
        check='For m=9/2 both lines contain (−2,−11/2,−5). The independent x and z equations allow only this pair of parameters.')
    add('6.5/3', 3, '6 11 12 13',
        'Substitute both parameter values. Add ten to both sides.',
        'இரு துணையலகு மதிப்புகளையும் பிரதியிடுக. இருபுறமும் பத்தைக் கூட்டுக.',
        r'-1+3(-\tfrac32)=m+2(-5)',
        r'-\dfrac{11}2=m-10,\quad m=\dfrac{-11+20}2', at=1, replace=1)
    add('6.5/4', 1, '5 6 19 20 33',
        'Set each pair of ratios equal to its own parameter. Keep fixed coordinates separate to avoid division by zero.',
        'ஒவ்வொரு சோடி விகிதத்திற்கும் தனித்துணையலகு எடுக்க. பூச்சியத்தால் வகுப்பதைத் தவிர்க்க மாறாத ஆயங்களைத் தனியே வைக்க.',
        r'x-3=3s,\quad y-3=-s,\quad z=1',
        r'x-6=2t,\quad z-1=3t,\quad y=2',
        check='At (6,2,1), the first pair of ratios equals 1, the second pair equals 0, and both fixed coordinates hold.')
    add('6.5/5', 1, '6 11 12 19 33',
        'Read the parameter coefficients. Scale all components of each direction together, keeping the original parameters for points on the lines.',
        'துணையலகுக் கெழுக்களை எடுக்க. ஒவ்வொரு திசையின் எல்லாக் கூறுகளையும் ஒரே எண்ணால் பெருக்குக. கோடுகளின் புள்ளிகளுக்கு முதலில் எடுத்த துணையலகுகளையே பயன்படுத்துக.',
        r'\mathbf u=12(1,\tfrac12,-\tfrac1{12})',
        r'\mathbf v=6(1,1,\tfrac16)', at=3)
    add('6.5/5', 4, '2 5 6 19 33 37',
        'Moving along either line does not change the projection along the common normal. Any other component increases the length. Find this projection vector.',
        'எந்தக் கோட்டில் நகர்ந்தாலும் பொதுச் செங்குத்துத் திசையில் வீழல் மாறாது. வேறு கூறு இருந்தால் நீளம் அதிகரிக்கும். வீழல் வெக்டரைக் காண்க.',
        r'|\mathbf n|^2=49>0',
        r'\mathbf h=\dfrac{\mathbf w\cdot\mathbf n}{|\mathbf n|^2}\mathbf n=\dfrac{14}{49}(2,-3,6)',
        r'=\left(\dfrac47,-\dfrac67,\dfrac{12}7\right)', at=1)
    add('6.5/5', 4, '6 11 12 30 37',
        'Make the connector equal to the projection. Match the first two coordinates and subtract the equations. Check the third coordinate to confirm the minimum is attained.',
        'இணைப்பு வெக்டரை வீழலுக்குச் சமமாக்குக. முதல் இரு ஆயங்களைச் சமப்படுத்திச் சமன்பாடுகளைக் கழிக்க. மூன்றாம் ஆயத்தைச் சோதித்தால் மீச்சிறு நீளம் கிடைப்பது உறுதியாகும்.',
        r'1+t-s=\tfrac47,\quad -2+t-\tfrac s2=-\tfrac67',
        r't-s=-\tfrac37,\quad t-\tfrac s2=\tfrac87',
        r'\tfrac s2=\tfrac87+\tfrac37=\tfrac{11}7',
        r's=\tfrac{22}7,\quad t=\tfrac{19}7',
        r'1+\tfrac{19}{42}+\tfrac{22}{84}=\tfrac{12}7', at=1)
    add('6.5/6', 3, '6 11 12 13 16',
        'Use the connector first and the common direction second. The middle cofactor negates a difference.',
        'முதலில் இணைப்பு வெக்டரையும் அடுத்துப் பொதுத் திசை வெக்டரையும் எடுக்க. நடு இணைக்காரணியில் வித்தியாசத்தின் குறி மாறும்.',
        r'\mathbf N=\mathbf w\times\mathbf d', *_cross((3, 1, -2), (1, -2, 1), 'N')[1],
        at=1, check='Removing the parallel component leaves squared length 14−1/6=83/6. It is attained at t=1/6 from the new point.')
    add('6.5/6', 5, '5 6 11 19 33 37',
        'A perpendicular connector gives the height and is shortest by Pythagoras. Keep the new point fixed and slide the other endpoint along the given line until the dot product vanishes.',
        'செங்குத்தான இணைப்பே உயரம். பிதாகரஸ் தேற்றத்தால் இதுவே மீச்சிறு தொலைவு. புதிய புள்ளியை நிலையாக வைத்துக் கொடுத்த கோட்டில் மற்ற முனையைத் திசையிலிப் பெருக்கல் பூச்சியமாகும் வரை நகர்த்துக.',
        r'(\mathbf w+t\mathbf d)\cdot\mathbf d=0',
        r'3(1)+1(-2)+(-2)(1)+6t=0',
        r't=\dfrac16,\quad |\mathbf d|=\sqrt6>0')
    add('6.5/7', 3, '11 12 13 19 24',
        'The last product contributes two positive terms. The nonzero coefficient of the parameter ensures a unique foot.',
        'கடைசிப் பெருக்கலில் இரு நேர்ம உறுப்புகள் கிடைக்கின்றன. துணையலகின் கெழு பூச்சியமல்ல என்பதால் செங்குத்தின் அடி ஒன்றே.',
        r'4t-12+9t-3+t+1=0',
        r'(4+9+1)t=12+3-1', at=2,
        check='H=(1,6,0) gives equal original ratios of 1. PH=(−4,2,−2) gives −8+6+2=0 with the direction.')
    add('6.5/7', 5, '6 11 16 19 33',
        'The perpendicular starts at the given point and follows the displacement to the foot. Each direction component is nonzero, so solve for the common parameter.',
        'செங்குத்துக் கோடு கொடுத்த புள்ளியிலிருந்து அடிக்குச் செல்லும் இடப்பெயர்ச்சித் திசையில் அமையும். எல்லாத் திசைக் கூறுகளும் பூச்சியமற்றவை என்பதால் பொதுத் துணையலகைக் காணலாம்.',
        r'(x,y,z)=(5,4,2)+s(-4,2,-2)',
        r'x-5=-4s,\quad y-4=2s,\quad z-2=-2s')


def _normal(add):
    add('6.6/1', 2, '2 4 6 21 24 33',
        r'Let the foot from the origin have position vector «\mathbf h». The displacement from the foot to any point of the plane is perpendicular to the normal. First take the normal pointing towards the plane.',
        r'ஆதியிலிருந்து வரையும் செங்குத்தின் அடியின் நிலை வெக்டர் «\mathbf h» என்க. அடியிலிருந்து தளத்தின் எந்தப் புள்ளிக்கும் செல்லும் இடப்பெயர்ச்சி செங்குத்து வெக்டருக்குச் செங்குத்தாகும். முதலில் தளத்தை நோக்கிய செங்குத்தை எடுக்க.',
        r'\mathbf h=7\hat{\mathbf n},\quad |\hat{\mathbf n}|=1',
        r'(\mathbf r-\mathbf h)\cdot\hat{\mathbf n}=0',
        r'\mathbf r\cdot\hat{\mathbf n}=7(\hat{\mathbf n}\cdot\hat{\mathbf n})=7',
        check='The two feet ±7(3,−4,5)/√50 both have length 7, and give different planes unless the orientation is fixed.')
    add('6.6/1', 2, '20 21 33',
        'If the side is unspecified, the opposite foot also has distance seven. It gives a second parallel plane.',
        'தளம் அமையும் பக்கம் குறிப்பிடப்படாவிடில் எதிர்ப்பக்கத்திலுள்ள அடியின் தொலைவும் ஏழு. அது மற்றோர் இணைத் தளத்தைத் தரும்.',
        r'\mathbf h=-7\hat{\mathbf n}\Rightarrow\mathbf r\cdot\hat{\mathbf n}=-7', at=2)
    add('6.6/2', 3, '2 5 6 19 22 33',
        'Choose the unit normal pointing from the origin towards the plane. The opposite direction negates all three cosines together.',
        'ஆதியிலிருந்து தளத்தை நோக்கிய அலகுச் செங்குத்து வெக்டரைத் தேர்க. எதிர்த்திசையில் மூன்று திசைக்கொசைன்களின் குறிகளும் ஒன்றாக மாறும்.',
        r'|\mathbf n|=\sqrt{144+9+16}=13>0',
        r'\hat{\mathbf n}=\dfrac{\mathbf n}{|\mathbf n|}=\dfrac{(12,3,-4)}{13}',
        check='The foot 5(12,3,−4)/13 has norm 5 and gives 5(144+9+16)/13=65.')
    add('6.6/2', 4, '6 11 12 19',
        'Express the left side as a scalar product and divide both sides by the normal length.',
        'இடப்பக்கத்தைத் திசையிலிப் பெருக்கலாக எழுதி இருபுறத்தையும் செங்குத்து வெக்டரின் நீளத்தால் வகுக்க.',
        r'\mathbf r=(x,y,z)',
        r'(x,y,z)\cdot(12,3,-4)=65')
    add('6.6/3', 2, '2 6 11 12 16 33',
        'Distribute the dot product. The projection condition makes the scalar product constant over the plane.',
        'திசையிலிப் பெருக்கலை விரிக்க. வீழல் நிபந்தனையால் தளத்தில் இத்திசையிலிப் பெருக்கல் மாறாதது.',
        r'\mathbf r\cdot\mathbf n-\mathbf p\cdot\mathbf n=0',
        r'\mathbf r\cdot\mathbf n=\mathbf p\cdot\mathbf n',
        *_scalar((2, 6, 3), (1, 3, 5)), at=1, replace=1,
        check='At (2,6,3), 2+3·6+5·3=35. The nonzero coefficient vector equals the given normal.')
    add('6.6/4', 2, '5 6 11 12 21 22 33 43',
        'The English prompt specifies acute angles, giving positive cosines. The Tamil prompt says equal angles, so the opposite normal is also possible. All signs change together. Since the common component is nonzero, it cancels from both sides.',
        'ஆங்கில வினாவில் குறுங்கோணங்கள் என்பதால் கொசைன்கள் நேர்மம். தமிழ் வினாவில் சம கோணங்கள் என உள்ளதால் எதிர்த்திசைச் செங்குத்தும் இயலும். எல்லாக் குறிகளும் ஒன்றாக மாறும். பொதுக் கூறு பூச்சியமல்ல என்பதால் இருபுறமும் அதை நீக்கலாம்.',
        r'k\in\{3,-3\}',
        r'k(x+y+z)=k(-1+1+2)',
        r'k\ne0\Rightarrow x+y+z=2',
        check='The English acute condition selects k=3. The Tamil equal-angle wording also admits k=−3. Both planes reduce to x+y+z=2.')
    add('6.6/5', 1, '2 6 11 13 19 33',
        'Each axis has a nonzero coefficient, so setting the other two coordinates to zero determines a unique signed intercept.',
        'ஒவ்வோர் அச்சிற்கும் கெழு பூச்சியமல்ல. எனவே மற்ற இரு ஆயங்களைப் பூச்சியமாக்கினால் குறியுடன் கூடிய வெட்டுத்துண்டு தனித்துக் கிடைக்கும்.',
        r'(x,y,z)\cdot(6,4,-3)=12',
        r'x(6)+y(4)+z(-3)=12',
        check='The points (2,0,0),(0,3,0),(0,0,−4) give 6(2)=4(3)=(−3)(−4)=12.')
    add('6.6/6', 2, '2 4 6 11 16',
        'For each coordinate, sum the entries of the three vertices and divide by three.',
        'ஒவ்வோர் ஆயத்திற்கும் மூன்று உச்சிகளின் உரிய ஆயங்களைக் கூட்டி மூன்றால் வகுக்க.',
        r'3(u,v,w)=(a+0+0,0+b+0,0+0+c)',
        check='Substitution of each of the three intercepts gives 3, and averaging them recovers (u,v,w).')
    add('6.6/6', 3, '5 19 20 24 33',
        'A zero intercept would put the origin on the plane. Then no axis could have a unique intersection away from the origin, so there would be no such triangle. The denominators below are therefore nonzero.',
        'ஒரு வெட்டுத்துண்டு பூச்சியமெனில் தளம் ஆதி வழியாகச் செல்லும். அப்போது எந்த அச்சிலும் ஆதியைத் தவிர வேறு ஒரு புள்ளி மட்டும் சந்திப்புப் புள்ளியாக இருக்க முடியாது. எனவே இம்முக்கோணம் அமையாது. ஆகவே கீழுள்ள பகுதிகள் பூச்சியமல்ல.',
        r'abc\ne0\Rightarrow 27uvw\ne0')



def _planes(add):
    add('6.7/7', 3, '2 5 6 11 16',
        'Distribute the scalar product to see where both parameters disappear.',
        'இரு துணையலகுகளும் எவ்வாறு நீங்குகின்றன என்பதை அறியத் திசையிலிப் பெருக்கலை விரிக்க.',
        r'\mathbf r\cdot\mathbf n=(\mathbf p+s\mathbf u+t\mathbf v)\cdot\mathbf n',
        r'=\mathbf p\cdot\mathbf n+s(-3+10-7)', r'\qquad+t(-15-20+35)',
        r'=\mathbf p\cdot\mathbf n+s(0)+t(0)')

    for key, step, u, v, scale, where, point, en, ta, proof in (
        ('1', 2, (2,3,1), (2,-5,-3), -4, 4, (2,3,6),
         'Cross the two denominator triples in line order. The middle cofactor reverses the sign of the whole minor.',
         'இரு கோடுகளின் பகுதிகளிலிருந்து கிடைத்த மும்மைகளை அதே வரிசையில் வெக்டர் பெருக்கல் செய்க. நடு இணைக்காரணியில் சிற்றணிக்கோவையின் மொத்தக் குறியும் மாறும்.',
         'Both directions are orthogonal to (1,−2,4). Their base points give 15 and −13, distinct from the required 20.'),
        ('2', 2, (7,1,5), (2,6,6), -8, 3, (2,2,1),
         'Cross the displacement between the points with the given normal. The minus sign applies to both terms of the middle minor.',
         'புள்ளிகளை இணைக்கும் இடப்பெயர்ச்சி வெக்டரையும் கொடுத்த செங்குத்து வெக்டரையும் வெக்டர் பெருக்கல் செய்க. நடுச் சிற்றணிக்கோவையின் இரு உறுப்புகளுக்கும் எதிர்க்குறியைப் பயன்படுத்துக.',
         'The point products 6+8−5 and 27+12−30 both equal 9. The normal product 6+24−30 vanishes.'),
        ('3', 4, (-1,-4,2), (3,-4,5), -1, 5, (2,2,1),
         'Start with the displacement between the plane points. For the middle component, negate the entire difference after multiplying.',
         'தளத்தின் இரு புள்ளிகளுக்கு இடையேயான இடப்பெயர்ச்சியை முதலில் எடுக்க. நடுக்கூறுக்கு, பெருக்கிக் கழித்த பின் வித்தியாசத்தின் குறியை மாற்றுக.',
         'Both points give −14. The line direction gives 36+44−80=0, but its starting point gives 61.'),
        ('4', 3, (1,2,-3), (3,-1,1), -1, 4, (1,-2,4),
         'Cross the given normal with the line direction. In the middle minor, subtracting a negative adds nine before the outer minus sign is applied.',
         'கொடுத்த செங்குத்து வெக்டரையும் கோட்டுத் திசையையும் வெக்டர் பெருக்கல் செய்க. நடுச் சிற்றணிக்கோவையில் எதிர்ம எண்ணைக் கழிப்பதால் ஒன்பதைக் கூட்டி, அதன் பின் வெளியில் உள்ள எதிர்க்குறியைப் பயன்படுத்துக.',
         'The new normal gives 1+20−21=0 and 3−10+7=0. The line starts at a point with product −37, distinct from 9.'),
        ('5', 4, (2,-1,4), (1,2,1), -1, 5, (1,-1,3),
         'Take the line direction first. In the last minor, subtracting the negative product adds one.',
         'கோட்டின் திசையை முதலில் எடுக்க. கடைசிச் சிற்றணிக்கோவையில் எதிர்மப் பெருக்கற்பலனைக் கழிப்பதால் ஒன்றைக் கூட்டுகிறோம்.',
         'On the given line the left side is −4+s(18+2−20)=−4. The normals give 9−4−5=0.'),
        ('6', 3, (-4,-8,8), (3,-2,0), 8, 4, (3,6,-2),
         'The zero last component cancels a product in each of the first two minors. Retain the outer minus on the middle one.',
         'கடைசிக் கூறு பூச்சியம் என்பதால் முதல் இரு சிற்றணிக்கோவைகளிலும் தலா ஒரு பெருக்கற்பலன் பூச்சியம். நடுச் சிற்றணிக்கோவைக்கு வெளியிலுள்ள எதிர்க்குறியைக் கவனிக்க.',
         'The independent displacements give products −8−24+32=0 and 6−6=0. All three points give 16.'),
        ('7', 2, (-1,2,1), (-5,-4,-5), -2, 3, (6,-1,1),
         'Cross the coefficient of «s» with that of «t». Both products contribute positively inside the middle brackets after subtraction.',
         '«s»-ன் கெழுவை முதலில் எடுத்து «t»-ன் கெழுவுடன் வெக்டர் பெருக்கல் செய்க. நடு அடைப்புக்குறிக்குள் கழித்த பின் இரு உறுப்புகளும் நேர்மம்.',
         'The parameter coefficients give −3+10−7=0 and −15−20+35=0. The sole remaining term is 18−5−7=6.')
    ):
        route = '6.7/' + key
        N, work = _cross(u, v, 'N')
        n = tuple(x // scale for x in N)
        assert any(N) and N == tuple(scale * x for x in n)
        add(route, step, '5 6 11 12 13 16 33',
            en, ta, r'\mathbf N=\mathbf u\times\mathbf v', *work,
            r'\mathbf N=' + _coords(N) + r'\ne\mathbf0',
            replace=2 if key == '1' else 1, check=proof)
        add(route, step + (key == '1'), '5 6 16 19 33',
            'The nonzero cross product fixes the normal direction. Divide all three components by «' + str(scale) + '» before finding the plane constant.',
            'பூச்சியமற்ற வெக்டர் பெருக்கல் செங்குத்துத் திசையை நிர்ணயிக்கிறது. தள மாறிலியைக் காணும் முன் மூன்று கூறுகளையும் «' + str(scale) + '» ஆல் வகுக்க.',
            r'\mathbf n=\dfrac{\mathbf N}{' + str(scale) + '}=' + _coords(n),
            at=0 if key == '1' else 1, replace=1)
        add(route, where, '2 6 11 12 16 33',
            'A displacement in the plane has zero component along the normal. Use the chosen base point to find the common scalar product.',
            'தளத்தில் நிகழும் இடப்பெயர்ச்சியின் செங்குத்துத் திசைக் கூறு பூச்சியம். தேர்ந்தெடுத்த அடிப்புள்ளியைக் கொண்டு மாறாத திசையிலிப் பெருக்கலைக் காண்க.',
            r'(\mathbf r-\mathbf p)\cdot\mathbf n=0',
            r'\mathbf r\cdot\mathbf n=\mathbf p\cdot\mathbf n',
            *_scalar(point, n), replace=2 if key == '1' else 1)
    add('6.7/1', 5, '24 30 33 37',
        'Test one point from each line. Moving along either direction leaves its scalar product unchanged, so both lines remain outside the plane.',
        'ஒவ்வொரு கோட்டிலும் ஒரு புள்ளியைச் சோதிக்க. கோட்டுத் திசையில் நகர்ந்தாலும் திசையிலிப் பெருக்கல் மாறாது. எனவே இரு கோடுகளும் தளத்திற்கு வெளியே உள்ளன.',
        r'1-2(-1)+4(3)=15\ne20', r'-3-2(3)+4(-1)=-13\ne20', at=2)
    add('6.7/3', 5, '24 30 33 37',
        'Test the other plane point. The line has zero change in the left side along its direction, but its base point misses the plane.',
        'தளத்தின் மற்ற புள்ளியைச் சோதிக்க. கோட்டுத் திசையில் இடப்பக்கத்தின் மாற்றம் பூச்சியம். ஆனால் கோட்டின் அடிப்புள்ளி தளத்தில் இல்லை.',
        r'12(1)-11(-2)-16(3)=-14', r'12(3)-11(-4)-16(5)=0',
        r'12(2)-11(1)-16(-3)=61\ne-14', at=2)
    add('6.7/4', 5, '24 30 33 37',
        'At common ratio zero, the line gives a point outside the plane. Its direction keeps the left side constant, so the entire line is outside.',
        'பொது விகிதம் பூச்சியமாகும்போது கோட்டின் புள்ளி தளத்திற்கு வெளியே உள்ளது. கோட்டுத் திசையில் இடப்பக்கம் மாறாததால் முழுக் கோடும் வெளியே உள்ளது.',
        r'-7+10(-3)+7(0)=-37\ne9', at=2)
    add('6.7/5', 3, '4 6 16 33',
        'Rename the original line parameter «s» so «t» is free to vary independently along the given normal.',
        'கொடுத்த கோட்டின் துணையலகை «s» என மாற்றுக. இப்போது கொடுத்த செங்குத்துத் திசையில் «t» தனித்து மாறலாம்.',
        r't=0\Rightarrow\mathbf r=\mathbf p+s\mathbf u', r's,t\in\mathbb R')
    add('6.7/6', 1, '4 6 11 12 13',
        'Subtract the same base point twice. Subtracting its negative last coordinate adds two.',
        'இரு முறையும் அதே அடிப்புள்ளியைக் கழிக்க. அதன் இறுதி ஆயம் எதிர்மம் என்பதால் கழிக்கும்போது இரண்டைக் கூட்டுகிறோம்.',
        r'\mathbf u=(-1-3,-2-6,6-(-2))', r'\mathbf v=(6-3,4-6,-2-(-2))', at=1)


def _coplanar(add):
    add('6.8/1', 2, '5 6 11 12 13 16 33',
        'Keep the line order. Negate the whole middle minor. The first component alone proves the directions are independent.',
        'கோடுகளின் வரிசையை மாற்றாமல் நடுச் சிற்றணிக்கோவையின் முழுக் குறியையும் மாற்றுக. முதல் கூறே திசைகள் சார்பற்றவை எனக் காட்டுகிறது.',
        *_cross((4,4,-5), (7,1,3), 'n')[1], r'\mathbf n=(17,-47,-24)\ne\mathbf0',
        at=1, replace=2,
        check='Taking s=t=−1 gives (1,3,2) on both lines and 17−141−48=−172 on the proposed plane.')
    add('6.8/1', 3, '6 11 12 13',
        'Subtract the first base point from the second, including the negative last coordinate.',
        'இரண்டாம் அடிப்புள்ளியிலிருந்து முதல் அடிப்புள்ளியைக் கழிக்க. அதன் இறுதி ஆயம் எதிர்மம் என்பதைக் கவனிக்க.',
        r'\mathbf w=(8-5,4-7,5-(-3))')
    add('6.8/1', 4, '2 5 6 11 12 24',
        'The triple product measures signed volume. Zero means the connector has no component along this nonzero normal.',
        'முப்பெருக்கல் குறியுடன் கூடிய கனஅளவைத் தரும். அது பூச்சியமெனில் இந்தப் பூச்சியமற்ற செங்குத்து வெக்டரின் திசையில் இணைப்பு வெக்டருக்குக் கூறு இல்லை.',
        r'\mathbf w\cdot(\mathbf u\times\mathbf v)=\mathbf w\cdot\mathbf n',
        *_scalar((3,-3,8), (17,-47,-24)), replace=1)
    add('6.8/1', 5, '6 11 12 16 33',
        'Use the first base point. The two negatives in the last product make a positive contribution.',
        'முதல் அடிப்புள்ளியை எடுக்க. கடைசிப் பெருக்கலில் இரு எதிர்ம எண்கள் நேர்மப் பலனைத் தரும்.',
        r'(\mathbf r-\mathbf p)\cdot\mathbf n=0',
        r'\mathbf r\cdot\mathbf n=\mathbf p\cdot\mathbf n',
        *_scalar((5,7,-3), (17,-47,-24)), replace=1)
    add('6.8/2', 2, '5 6 11 12 13 19 33',
        'The negative first component of the second direction enters both the middle and last minors. Divide the nonzero result throughout by «-5».',
        'இரண்டாம் திசையின் எதிர்ம முதல் கூறு நடு மற்றும் கடைசிச் சிற்றணிக்கோவைகளில் வரும். பூச்சியமற்ற விடையின் அனைத்துக் கூறுகளையும் «-5» ஆல் வகுக்க.',
        r'\mathbf N=\mathbf u\times\mathbf v', *_cross((1,1,3), (-3,2,1), 'N')[1],
        r'\mathbf N=(-5,-10,5)\ne\mathbf0', r'\mathbf n=\dfrac{\mathbf N}{-5}', replace=1,
        check='At ratios 1/5 and −2/5 the lines meet at (11/5,16/5,23/5), giving (11+32−23)/5=4.')
    add('6.8/2', 3, '6 11 12 24 33',
        'Evaluate at each base point, then allow the common ratios «s» and «t» to vary separately. Both lines keep the same constant.',
        'ஒவ்வோர் அடிப்புள்ளியிலும் மதிப்பிட்டு, பின்னர் பொது விகிதங்கள் «s», «t» ஆகியவற்றைத் தனித்தனியே மாற்றுக. இரு கோடுகளிலும் மாறிலி ஒன்றே.',
        *_scalar((2,3,4), (1,2,-1)), *_scalar((1,4,5), (1,2,-1)),
        r'(\mathbf p+s\mathbf u)\cdot\mathbf n=4+s(1+2-3)=4',
        r'(\mathbf q+t\mathbf v)\cdot\mathbf n=4+t(-3+4-1)=4', replace=2)
    add('6.8/3', 1, '5 19 20 21 33',
        'The displayed ratios require a nonzero denominator. At permitted values both directions are nonzero because each starts with one.',
        'கொடுத்த விகிதங்களில் பகுதி பூச்சியமாகக் கூடாது. அனுமதிக்கப்பட்ட மதிப்புகளில் முதல் கூறு ஒன்று என்பதால் இரு திசை வெக்டர்களும் பூச்சியமற்றவை.',
        r'm\in\mathbb R,\quad m^2\ne0\iff m\ne0',
        check='Factoring gives 2(2−m²)(m²+3)=0. Both surviving m give the same direction and distinct lines because (2,0,−2) is not proportional to (1,2,2).')
    add('6.8/3', 2, '5 6 11 12 13 16 20 33',
        'Do not divide by the cross product length. A zero cross product means parallel directions, which also satisfy the condition of zero volume.',
        'வெக்டர் பெருக்கலின் நீளத்தால் வகுக்க வேண்டாம். வெக்டர் பெருக்கல் பூச்சியமானால் திசைகள் இணையானவை. அப்போதும் கனஅளவு பூச்சியம் என்ற நிபந்தனை நிறைவேறும்.',
        r'\mathbf N=(1,2,m^2)\times(1,m^2,2)',
        r'N_x=2(2)-m^2(m^2)=4-m^4',
        r'N_y=-[1(2)-m^2(1)]=m^2-2',
        r'N_z=1(m^2)-2(1)=m^2-2')
    add('6.8/3', 2, '5 6 11 12 13 20',
        'Expand by components. Factor the difference of squares first, then take the common factor without cancelling it.',
        'கூறுகளால் விரிக்க. முதலில் வர்க்கங்களின் வித்தியாசத்தைக் காரணிப்படுத்திப் பின் பொதுக் காரணியை நீக்காமல் வெளியே எடுக்க.',
        r'\mathbf w\cdot\mathbf N=(2,0,-2)\cdot\mathbf N',
        r'=2(4-m^4)+0(m^2-2)-2(m^2-2)',
        r'=2(2-m^2)(2+m^2)+2(2-m^2)',
        r'=2(2-m^2)(2+m^2+1)',
        r'=-2(m^2-2)(m^2+3)=0', replace=1)
    add('6.8/3', 3, '5 20 21 24',
        'A real square cannot be negative. Both signs of the square root pass the denominator test.',
        'மெய்யெண்ணின் வர்க்கம் எதிர்மமாகாது. வர்க்கமூலத்தின் இரு குறிகளுக்கும் பகுதி பூச்சியமல்ல.',
        r'm^2\in\{2,-3\},\quad m^2\ge0',
        r'(\pm\sqrt2)^2=2\ne0', replace=1)
    add('6.8/4', 1, '4 6 11 19 33',
        'Set each common ratio to zero for the base points. Their displacement has only a first component. Exclude a zero denominator.',
        'அடிப்புள்ளிகளைக் காண ஒவ்வொரு பொது விகிதத்தையும் பூச்சியமாக்குக. அவற்றின் இடப்பெயர்ச்சியில் முதல் கூறு மட்டுமே பூச்சியமற்றது. பகுதி பூச்சியமாவதை விலக்குக.',
        r'\lambda\ne0,\quad P=(1,-1,0),\quad Q=(-1,-1,0)',
        r'\mathbf w=(-1-1,-1-(-1),0-0)',
        check='For −2 the y+z changes are −2+2 and 2−2. For 2 the y−z changes are 2−2 on both lines. Both left sides start at −1.')
    add('6.8/4', 2, '5 6 11 12 13 16 33',
        'For zero signed volume, dot the connector with the ordered cross product. Save all three components for the plane normals.',
        'குறியுடன் கூடிய கனஅளவு பூச்சியமாக, இணைப்பு வெக்டரையும் வரிசைப்படி கிடைத்த வெக்டர் பெருக்கலையும் திசையிலிப் பெருக்கல் செய்க. தளச் செங்குத்துகளுக்கு மூன்று கூறுகளையும் வைத்துக்கொள்க.',
        r'\mathbf N=(2,\lambda,2)\times(5,2,\lambda)',
        r'N_x=\lambda(\lambda)-2(2)=\lambda^2-4',
        r'N_y=-[2\lambda-2(5)]=10-2\lambda',
        r'N_z=2(2)-\lambda(5)=4-5\lambda',
        r'(-2,0,0)\cdot\mathbf N=-2N_x+0N_y+0N_z')
    add('6.8/4', 3, '5 6 11 20 21',
        'Divide by the nonzero constant and factor. Both roots give valid denominators.',
        'பூச்சியமற்ற மாறிலியால் வகுத்துக் காரணிப்படுத்துக. இரு மூலங்களுக்கும் பகுதிகள் பூச்சியமற்றவை.',
        r'(\lambda-2)(\lambda+2)=0')
    add('6.8/4', 4, '6 11 12 13 16 19 33',
        'Substitute the negative root. Divide by fourteen, then use the first point to find the constant.',
        'எதிர்ம மூலத்தைப் பிரதியிடுக. பதினான்கால் வகுத்து முதல் புள்ளியைக் கொண்டு மாறிலியைக் காண்க.',
        r'\mathbf N=(0,10-2(-2),4-5(-2))',
        r'=(0,14,14)\ne\mathbf0', r'\mathbf n=\dfrac{\mathbf N}{14}=(0,1,1)',
        *_scalar((1,-1,0), (0,1,1)), r'y+z=-1', replace=2)
    add('6.8/4', 5, '6 11 12 13 16 19 33',
        'Substitute the positive root. Divide by six. The last component changes sign but the base point still has zero last coordinate.',
        'நேர்ம மூலத்தைப் பிரதியிட்டு ஆறால் வகுக்க. இறுதிக் கூறின் குறி மாறினாலும் அடிப்புள்ளியின் இறுதி ஆயம் பூச்சியமே.',
        r'\mathbf N=(0,10-2(2),4-5(2))',
        r'=(0,6,-6)\ne\mathbf0', r'\mathbf n=\dfrac{\mathbf N}{6}=(0,1,-1)',
        *_scalar((1,-1,0), (0,1,-1)), r'y-z=-1', replace=2)



def _distances(add):
    add('6.9/1', 1, '5 6 11 12 24 33',
        'The first two components of the normals are not proportional. Thus the planes meet in a line.',
        'செங்குத்து வெக்டர்களின் முதல் இரு கூறுகளும் ஒரே விகிதத்தில் இல்லை. எனவே தளங்கள் ஒரு கோட்டில் சந்திக்கும்.',
        r'\mathbf n_1=(2,-7,4),\quad\mathbf n_2=(3,-5,4)',
        r'2(-5)-(-7)(3)=-10+21=11\ne0', at=2,
        check='6F₁+F₂ has coefficients (15,−47,28,−7). The extra point gives −30−47+84−7=0 and is off the common line.')
    add('6.9/1', 3, '4 6 11 12 19 24',
        'Let the weights be «a,b», with at least one nonzero. The point condition forces their ratio. Choose the smallest positive integer pair.',
        'கெழுக்கள் «a,b» என்க. அவற்றுள் குறைந்தது ஒன்றாவது பூச்சியமற்றது. புள்ளியின் நிபந்தனை அவற்றின் விகிதத்தைத் தரும். மிகச் சிறிய நேர்ம முழு எண் சோடியைத் தேர்க.',
        r'aF_1+bF_2=0',
        r'-2a+12b=0\Rightarrow a=6b',
        r'b=0\Rightarrow a=0,\quad\therefore b\ne0',
        r'b=1\Rightarrow a=6')
    add('6.9/1', 3, '6 11 12 13 16',
        'Collect the three coefficients and the constant separately.',
        'மூன்று கெழுக்களையும் மாறிலியையும் தனித்தனியே சேர்க்க.',
        r'6F_1+F_2=(12+3)x+(-42-5)y',
        r'\qquad +(24+4)z+(-18+11)', at=1)
    add('6.9/2', 1, '4 5 6 11 12 24 33',
        'Both normals are perpendicular to the common line. Their first two components show independence, so every normal perpendicular to that line is a linear combination of them. Use the same coefficients on the equations to retain the common line.',
        'இரு செங்குத்து வெக்டர்களும் பொதுக் கோட்டிற்குச் செங்குத்தானவை. அவற்றின் முதல் இரு கூறுகளிலிருந்து அவை சார்பற்றவை எனத் தெரிகிறது. ஆகவே அக்கோட்டிற்குச் செங்குத்தான எந்த வெக்டரும் அவற்றின் நேரியல் சேர்ப்பாகும். அதே கெழுக்களைச் சமன்பாடுகளில் பயன்படுத்தினால் பொதுக் கோடு தளத்தில் அமையும்.',
        r'\mathbf n_1=(1,2,3),\quad\mathbf n_2=(1,-1,1)',
        r'1(-1)-2(1)=-3\ne0',
        r'aF_1+bF_2=0,\quad(a,b)\ne(0,0)',
        r'P=(3,1,-1)',
        r'F_1(P)=3+2(1)+3(-1)-2',
        r'F_2(P)=3-1+(-1)-3', at=2,
        check='With weights a,b the squared condition reduces to 0=8a(7a+2b). The choices a=0 and (a,b)=(2,−7) both give 2/√3 before squaring. EN p291 and TA p319 keys give only the latter.')
    add('6.9/2', 1, '4 5 19 20 31',
        'Separate the zero case before dividing. Test the second plane on its own in the last step.',
        'வகுக்கும் முன் பூச்சிய நிலையைத் தனியே பிரிக்க. கடைசிப் படியில் இரண்டாம் தளத்தைத் தனியே சோதிக்க.',
        r'a=0\Rightarrow b\ne0,\quad F_2=0',
        r'a\ne0\Rightarrow\lambda=\dfrac ba', at=4)
    add('6.9/2', 2, '5 6 11 12 13 16 19',
        'The first two components cannot both vanish. Expand each square before collecting powers.',
        'முதல் இரு கூறுகளும் ஒரே நேரத்தில் பூச்சியமாகாது. அடுக்குகளின்படி சேர்க்கும் முன் ஒவ்வொரு வர்க்கத்தையும் விரிக்க.',
        r'1+\lambda=0\Rightarrow2-\lambda=3',
        r'|\mathbf n|^2=(1+\lambda)^2+(2-\lambda)^2+(3+\lambda)^2',
        r'=(1+2\lambda+\lambda^2)+(4-4\lambda+\lambda^2)',
        r'\qquad +(9+6\lambda+\lambda^2)>0', at=1)
    add('6.9/2', 2, '2 5 6 11 19 33',
        'Divide the absolute value at the point by the positive normal length to obtain the perpendicular distance.',
        'புள்ளியில் கிடைக்கும் மதிப்பின் தனிமதிப்பைச் செங்குத்து வெக்டரின் நேர்ம நீளத்தால் வகுத்தால் செங்குத்துத் தொலைவு கிடைக்கும்.',
        r'F=F_1+\lambda F_2,\quad d=\dfrac{|F(P)|}{|\mathbf n|}',
        r'F(P)=0+\lambda(-2)=-2\lambda', at=2)
    add('6.9/2', 3, '5 14 18 19 23',
        'Both distances are nonnegative, so squaring preserves equivalence. Both denominators are positive. Subtract the equal quadratic terms before solving.',
        'இரு தொலைவுகளும் எதிர்மமற்றவை என்பதால் வர்க்கப்படுத்தினாலும் சமானத்தன்மை மாறாது. இரு பகுதிகளும் நேர்மம். சமமான இருபடி உறுப்புகளை இருபுறமும் கழித்துத் தீர்க்க.',
        r'|-2\lambda|^2=(-2\lambda)^2=4\lambda^2')
    add('6.9/2', 3, '6 11 12 13 19',
        'Subtract fifty-six and divide by the nonzero coefficient.',
        'ஐம்பத்தாறைக் கழித்துப் பூச்சியமற்ற கெழுவால் வகுக்க.',
        r'16\lambda=-56,\quad\lambda=\dfrac{-56}{16}=-\dfrac72', at=2, replace=1)
    add('6.9/2', 4, '6 11 12 13 18 23 30',
        'Collect terms and multiply the equation by minus one.',
        'ஒத்த உறுப்புகளைச் சேர்த்துச் சமன்பாட்டை எதிர்ம ஒன்றால் பெருக்குக.',
        r'(2-7)x+(4+7)y+(6-7)z-4+21=0',
        r'-5x+11y-z+17=0', at=1)
    add('6.9/2', 4, '6 11 12 23 30',
        'Check the distance in the unsquared formula.',
        'வர்க்கப்படுத்தாத சூத்திரத்தில் தொலைவைச் சோதிக்க.',
        r'd=\dfrac{|5(3)-11(1)+(-1)-17|}{\sqrt{25+121+1}}',
        r'=\dfrac{14}{7\sqrt3}=\dfrac2{\sqrt3}', at=2)
    add('6.9/3', 2, '5 6 11 12 13 19 33',
        'The last signed product reduces the sum. Check both lengths before normalizing.',
        'கடைசி எதிர்மப் பெருக்கற்பலனால் கூடுதல் குறைகிறது. நீளங்களால் வகுக்கும் முன் இரண்டையும் சோதிக்க.',
        *_scalar((1,2,-2), (6,3,2)),
        r'|\mathbf d|=\sqrt{1^2+2^2+(-2)^2}=3>0',
        r'|\mathbf n|=\sqrt{6^2+3^2+2^2}=7>0', replace=3,
        check='Lengths 3 and 7 give 8/21. The direction component within the plane has squared length 9−64/49>0, so the angle is strictly acute.')
    add('6.9/3', 3, '2 4 5 21 33 35',
        r'Let «\phi» be the smaller angle to the normal. Taking the absolute value removes the choice of direction. Use the complementary angle for the plane.',
        r'செங்குத்துடனான சிறிய கோணம் «\phi» என்க. தனிமதிப்பு எடுப்பதால் திசைத் தேர்வு கோணத்தைப் பாதிக்காது. தளத்திற்கு நிரப்புக் கோணத்தை எடுக்க.',
        r'\cos\phi=\dfrac{|\mathbf d\cdot\mathbf n|}{|\mathbf d||\mathbf n|}',
        r'\theta=\dfrac{\pi}2-\phi,\quad0\le\theta\le\dfrac{\pi}2',
        r'\sin\theta=\cos\phi')
    add('6.9/3', 3, '5 21 35 36',
        'The ratio is strictly between zero and one. The principal inverse sine gives the unique acute angle.',
        'விகிதம் பூச்சியத்தைவிடப் பெரியது, ஒன்றைவிடச் சிறியது. நேர்மாறு சைனின் முதன்மை மதிப்பு ஒரே குறுங்கோணத்தைத் தரும்.',
        r'0<\dfrac{8}{3(7)}<1', at=1)
    add('6.9/4', 2, '5 6 11 12 13 19 33',
        'The first two products cancel. The third is negative, giving an obtuse angle for these oriented normals. Check both lengths.',
        'முதல் இரு பெருக்கற்பலன்களின் கூடுதல் பூச்சியம். மூன்றாவது எதிர்மம் என்பதால் தேர்ந்தெடுத்த செங்குத்து வெக்டர்களுக்கு இடையே விரிகோணம் அமைகிறது. இரு நீளங்களையும் சோதிக்க.',
        *_scalar((1,1,-2), (2,-2,1)),
        r'|\mathbf n_1|=\sqrt{1^2+1^2+(-2)^2}=\sqrt6>0',
        r'|\mathbf n_2|=\sqrt{2^2+(-2)^2+1^2}=3>0', replace=3,
        check='The dot product is −2. Reversing the second normal makes it +2 and 2²<6·9 proves the smaller angle is acute.')
    add('6.9/4', 3, '2 5 21 33 35 36',
        'Reversing one normal replaces the obtuse angle by its supplement. The absolute value picks the smaller plane angle on the principal cosine branch.',
        'ஒரு செங்குத்துத் திசையை மாற்றினால் விரிகோணத்தின் மிகைநிரப்புக் கோணம் கிடைக்கும். தனிமதிப்பு எடுப்பதால் கொசைனின் முதன்மைக் கிளையில் தளங்களுக்கிடையேயான சிறிய கோணம் கிடைக்கும்.',
        r'\cos\theta=\dfrac{|\mathbf n_1\cdot\mathbf n_2|}{|\mathbf n_1||\mathbf n_2|}',
        r'0\le\theta\le\dfrac\pi2,\quad 0<\dfrac2{3\sqrt6}<1')
    add('6.9/5', 2, '6 11 12 13 33',
        'Add eleven to both sides. The new constant differs from seven, so the parallel planes are distinct.',
        'இருபுறமும் பதினொன்றைக் கூட்டுக. புதிய மாறிலி ஏழிலிருந்து வேறுபடுவதால் இணைத் தளங்கள் வெவ்வேறானவை.',
        r'6-12-5+C=0\Rightarrow -11+C=0', at=1,
        check='The point gives normal product −11, while every point on the original plane gives −7. Their difference in absolute value is 4.')
    add('6.9/5', 3, '2 5 6 11 12 19 33',
        'Project onto the common unit normal. The signed coordinates of the planes differ by the difference of constants divided by the normal length. Take the absolute value for distance in units.',
        'பொது அலகுச் செங்குத்துத் திசையில் வீழலைக் காண்க. மாறிலிகளின் வித்தியாசத்தைச் செங்குத்து வெக்டரின் நீளத்தால் வகுத்தால் தளங்களின் குறியுள்ள ஆய வித்தியாசம் கிடைக்கும். அலகுகளில் தொலைவிற்குத் தனிமதிப்பை எடுக்க.',
        r'\mathbf n=(2,-3,5),\quad|\mathbf n|=\sqrt{4+9+25}>0',
        r'\mathbf r\cdot\dfrac{\mathbf n}{|\mathbf n|}=-\dfrac C{|\mathbf n|}',
        r'd=\left|-\dfrac7{|\mathbf n|}+\dfrac{11}{|\mathbf n|}\right|')
    add('6.9/6', 1, '6 11 12 13 16',
        'The coefficient of the second coordinate and that coordinate are both negative.',
        'இரண்டாம் ஆயத்தின் கெழுவும் அந்த ஆயமும் எதிர்மம்.',
        r'\mathbf n=(1,-1,1)',
        r'F(1,-2,3)=1(1)+(-1)(-2)+1(3)-5', at=1,
        check='Subtracting (1,−1,1)/3 gives the foot (2/3,−5/3,8/3), whose plane product is 15/3=5. The displacement length is √3/3.')
    add('6.9/6', 2, '2 4 5 6 19 33',
        r'Let «H» be the foot from «P». Its plane expression is zero. Project the displacement onto the unit normal and take the absolute value.',
        r'«P»-லிருந்து வரையும் செங்குத்தின் அடி «H» என்க. அடியில் தளக் கோவை பூச்சியம். இடப்பெயர்ச்சியை அலகுச் செங்குத்தின் மீது வீழ்த்தித் தனிமதிப்பை எடுக்க.',
        r'|\mathbf n|=\sqrt3>0,\quad F(H)=0',
        r'\overrightarrow{HP}\cdot\mathbf n=F(P)-F(H)=1',
        r'd=\dfrac{|\overrightarrow{HP}\cdot\mathbf n|}{|\mathbf n|}', at=1)
    add('6.9/7', 2, '5 6 11 12 14 24',
        'The constants cancel. The coefficient of the parameter is nonzero, so the intersection is unique.',
        'மாறிலிகளின் கூடுதல் பூச்சியம். துணையலகின் கெழு பூச்சியமற்றது என்பதால் சந்திப்புப் புள்ளி ஒன்றே.',
        r'2+2t-2t-2+2t=2',
        r'(2-2)+(2-2+2)t=2', at=1,
        check='All three ratios at (2,2,0) equal one and 4−2+0=2. The positive dot product 2 is below 3√6.')
    add('6.9/7', 4, '5 6 11 12 13 19',
        'The product equals the parameter coefficient found above. The same nonzero value explains why the line crosses the plane.',
        'திசையிலிப் பெருக்கல் மேலே கண்ட துணையலகின் கெழுவிற்குச் சமம். அதே பூச்சியமற்ற மதிப்பு கோடு ஏன் தளத்தை வெட்டுகிறது என்பதை விளக்குகிறது.',
        *_scalar((1,2,1), (2,-1,2)),
        r'|\mathbf d|=\sqrt{1^2+2^2+1^2}=\sqrt6>0',
        r'|\mathbf n|=\sqrt{2^2+(-1)^2+2^2}=3>0', at=2, replace=3)
    add('6.9/7', 5, '2 5 21 33 35 36',
        'The smaller angle to the normal is complementary to the required angle. The absolute product selects the positive sine, giving a unique acute principal value.',
        'செங்குத்துடனான சிறிய கோணம் தேவையான கோணத்தின் நிரப்புக் கோணம். பெருக்கலின் தனிமதிப்பு நேர்ம சைனைத் தருகிறது. அதனால் ஒரே குறுங்கோணம் முதன்மை மதிப்பாகக் கிடைக்கும்.',
        r'0\le\theta\le\dfrac\pi2',
        r'\sin\theta=\cos(\tfrac\pi2-\theta)=\dfrac{|\mathbf d\cdot\mathbf n|}{|\mathbf d||\mathbf n|}',
        r'0<\dfrac{|2|}{\sqrt6(3)}<1')
    add('6.9/8', 3, '5 6 11 12 13 19 24',
        'Collect the constant terms and parameter terms separately. The coefficient is the squared normal length and is positive, giving exactly one foot.',
        'மாறிலிகளையும் துணையலகு உறுப்புகளையும் தனித்தனியே சேர்க்க. கெழு செங்குத்து வெக்டரின் நீள வர்க்கம். அது நேர்மம் என்பதால் செங்குத்தின் அடி ஒன்றே.',
        r'4+t+6+4t+6+9t=2',
        r'(4+6+6)+(1+4+9)t=2',
        r'|\mathbf n|^2=14>0,\quad14t=2-16=-14', at=1,
        check='The point expression is 16−2=14. Moving by −(1,2,3) subtracts 14, giving a point on the plane and distance 14/√14=√14.')
    add('6.9/8', 4, '6 11 12 13',
        'Substitute the negative parameter in each coordinate.',
        'ஒவ்வோர் ஆயத்திலும் எதிர்மத் துணையலகைப் பிரதியிடுக.',
        r'H=(4+(-1),3+2(-1),2+3(-1))')
    add('6.9/8', 5, '6 11 12 13 33',
        'Subtract the original point from the foot. The displacement is opposite the normal. Its length in units uses the absolute value of the parameter.',
        'அடியிலிருந்து முதற்புள்ளியைக் கழிக்க. இடப்பெயர்ச்சி செங்குத்து வெக்டரின் எதிர்த்திசையில் உள்ளது. அலகுகளில் நீளத்தைக் காணத் துணையலகின் தனிமதிப்பைப் பயன்படுத்துக.',
        r'\overrightarrow{PH}=(3-4,1-3,-1-2)=-\mathbf n',
        r'|\overrightarrow{PH}|=|-1||\mathbf n|')
