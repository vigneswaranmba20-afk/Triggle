"""Authored Detailed Mode blocks. Derive the arithmetic once for both media."""
from fractions import Fraction
from content import block, matrix, number


def transpose(a):
    return [list(col) for col in zip(*a, strict=True)]


def square(a):
    if len(a) not in (2, 3) or any(len(row) != len(a) for row in a):
        raise ValueError("Expected order two or three")


def factor(x):
    return '(' + number(x) + ')' if x < 0 else number(x)


def transfer(name, a, scale=""):
    return block("Take the transpose.", "நிரை நிரல் மாற்றைக் காண்க.",
                 name+'='+scale+matrix(a), name+'^T='+scale+matrix(transpose(a)))


def dot(left, right):
    return '+'.join(factor(x)+r'\cdot '+factor(y) for x, y in zip(left, right, strict=True))


def multiply(label, a, b, scale="", result=None):
    cols = transpose(b)
    if not cols or not a or any(len(r) != len(b) for r in a):
        raise ValueError("Incompatible factors")
    sums = [[('+'.join(number(x*y) for x, y in zip(row, col))).replace('+-', '-')
             for col in cols] for row in a]
    values = [[sum(x*y for x, y in zip(row, col)) for col in cols] for row in a]
    return block("For entry (i, j), multiply corresponding terms of row i on the left and column j on the right, then add.",
                 "(i, j) உறுப்பைப் பெற இடப்புற அணியின் i-ஆம் நிரையையும் வலப்புற அணியின் j-ஆம் நிரலையும் எடுத்துக் கொள்க. ஒத்த உறுப்புகளின் பெருக்கற்பலன்களைக் கூட்டுக.",
                 label+'='+scale+matrix(a)+matrix(b),
                 '='+scale+matrix(sums), '='+scale+matrix(values)+(result or ''))


def shortcut():
    return block(
        "For order two, interchange the main diagonal entries and negate the other two.",
        "இரண்டாம் வரிசை அணியில் முதன்மை மூலைவிட்ட உறுப்புகளை இடமாற்றி மற்ற இரண்டின் குறிகளையும் மாற்றுக.",
        r'\operatorname{adj}'+matrix([['a','b'],['c','d']])+'='+matrix([['d','-b'],['-c','a']]))


def cofactors(name, a):
    square(a)
    if len(a) == 2:
        (p,q),(r,t) = a
        adj = [[t,-q],[-r,p]]
        return adj, [shortcut(), block(
            "Apply the rule to these four entries.",
            "இந்த நான்கு உறுப்புகளுக்கும் விதியைப் பயன்படுத்துக.",
            name+'='+matrix(a), rf'\operatorname{{adj}}({name})='+matrix(adj))]
    c = [[(-1)**(i+j)*minor_value(deleted(a,i,j)) for j in range(3)] for i in range(3)]
    return transpose(c), [adjoint_grid(name,a,c)]


def deleted(a, i, j):
    return [row[:j]+row[j+1:] for row in a[:i]+a[i+1:]]


def minor_value(minor):
    (p,q),(r,t) = minor
    return p*t-q*r


def determinant_grid(a):
    return matrix(a).replace('bmatrix','vmatrix')


def adjoint_grid(name, a, c):
    signed = [[('+' if (i+j)%2 == 0 else '-')+determinant_grid(deleted(a,i,j))
               for j in range(3)] for i in range(3)]
    return block(
        "Delete the corresponding row and column for each minor. Apply the alternating signs, evaluate the cofactors together and transpose.",
        "ஒவ்வொரு சிற்றணிக்கோவைக்கும் உரிய நிரையையும் நிரலையும் நீக்குக. மாறி மாறிக் குறியிட்டு இணைக்காரணிகளைக் கணக்கிட்டுப் பின் நிரை நிரல் மாற்றுக.",
        name+'='+matrix(a), rf'\operatorname{{adj}}({name})='+matrix(signed)+'^{T}',
        '='+matrix(c)+'^{T}', '='+matrix(transpose(c)))


def inverse(name, a):
    adj, steps = cofactors(name, a)
    terms = list(zip(a[0], transpose(adj)[0]))
    det = sum(x*y for x, y in terms)
    if not det:
        raise ValueError("Singular matrix")
    if len(a) == 2:
        (p,q),(r,t) = a
        steps.append(block(
            "Subtract the other diagonal product from the main diagonal product.",
            "முதன்மை மூலைவிட்டப் பெருக்கற்பலனிலிருந்து மற்ற மூலைவிட்டப் பெருக்கற்பலனைக் கழிக்க.",
            rf'\det({name})={factor(p)}\cdot {factor(t)}-{factor(q)}\cdot {factor(r)}={det}\ne0'))
    else:
        lines, value = expansion(a,rf'\det({name})')
        assert value == det
        lines[-1] += r'\ne0'
        steps.append(block("Expand along the first row with alternating signs.",
                           "முதல் நிரை வழியாக மாறி மாறிக் குறியிட்டு விரிக்க.", *lines))
    steps.append(
        block("The determinant is nonzero, so the inverse exists. Keep its reciprocal outside the adjoint.",
              "அணிக்கோவை பூச்சியமற்றதால் நேர்மாறு உண்டு. அணிக்கோவையின் தலைகீழியைச் சேர்ப்பு அணிக்கு வெளியே வைக்க.",
              rf'{name}^{{-1}}=\dfrac{{\operatorname{{adj}}({name})}}{{\det({name})}}',
              rf'=\dfrac{{1}}{{{det}}}'+matrix(adj)))
    return steps


def rotation():
    f = [['c', 0, 's'], [0, 1, 0], ['-s', 0, 'c']]
    neg = transpose(f)
    intro = block("Write c and s for the cosine and sine. They are the coordinates of a point on the unit circle, so the sum of their squares is one.",
                  "ஓரலகு வட்டத்தின் மீதுள்ள புள்ளியின் ஆயத்தொலைகளை c, s எனக் குறிக்க. ஆரம் 1 என்பதால் அவற்றின் வர்க்கங்களின் கூடுதல் 1.",
                  r'c=\cos\alpha,\quad s=\sin\alpha,\quad c^2+s^2=1', r'F(\alpha)='+matrix(f))
    parity = block("Cosine is even and sine is odd. Negating the angle reverses both sine terms.",
                   "கோசைன் ஓர் இரட்டைச் சார்பு. சைன் ஓர் ஒற்றைச் சார்பு. கோணத்தின் குறியை மாற்றும்போது இரு சைன் உறுப்புகளின் குறிகளும் மாறும்.",
                   r'\cos(-\alpha)=c,\quad\sin(-\alpha)=-s', r'F(-\alpha)='+matrix(neg))
    return [[intro, adjoint_grid('F',f,f),
             block("Expand along column two. Only the middle term survives.",
                   "இரண்டாம் நிரல் வழியே விரிக்க. நடு உறுப்பு மட்டும் பூச்சியமற்றது.",
                   r'\det F='+determinant_grid(f),
                   r'=1\begin{vmatrix}c&s\\-s&c\end{vmatrix}=c^2+s^2=1\ne0'),
             parity,
             block("The square matrix is non-singular, so its inverse exists. Division by one leaves the adjoint unchanged.",
                   "சதுர அணியின் அணிக்கோவை பூச்சியமற்றதால் நேர்மாறு உண்டு. ஒன்றால் வகுக்கும்போது சேர்ப்பு அணி மாறாது.",
                   r'F(\alpha)^{-1}=\dfrac{\operatorname{adj}F}{\det F}=\dfrac11'+matrix(neg)+r'=F(-\alpha)')],
            [intro, parity,
             block("Test this candidate by multiplication. Each entry pairs a row of the first matrix with a column of the second. The two corner cross terms cancel.",
                   "பெருக்கிச் சரிபார்ப்போம். முதல் அணியின் நிரையையும் இரண்டாம் அணியின் நிரலையும் கொண்டு ஒவ்வோர் உறுப்பையும் காண்க. மூலைகளில் உள்ள எதிர்க்குறிப் பெருக்கற்பலன்கள் ஒன்றையொன்று நீக்குகின்றன.",
                   r'F(\alpha)F(-\alpha)='+matrix(f)+matrix(neg),
                   r'=\begin{bmatrix}c^2+s^2&0&-cs+sc\\0&1&0\\-sc+cs&0&s^2+c^2\end{bmatrix}',
                   '='+matrix([[1,0,0],[0,1,0],[0,0,1]])+'=I_3'),
             block("The product of these square matrices is the identity of order three. Hence the right factor is the inverse.",
                   "இவ்விரு சதுர அணிகளின் பெருக்கற்பலன் மூன்றாம் வரிசை அலகணி. எனவே வலப்புற அணியே நேர்மாறு.",
                   r'F(\alpha)^{-1}F(\alpha)F(-\alpha)=F(\alpha)^{-1}I_3',
                   r'F(-\alpha)=F(\alpha)^{-1}')]]


def products():
    a = [[8, -4], [-5, 3]]
    adj, steps = cofactors('A', a)
    return steps + [
        block("Subtract the product of the other diagonal from the main diagonal product.",
              "முதன்மை மூலைவிட்ட உறுப்புகளின் பெருக்கற்பலனிலிருந்து மற்ற மூலைவிட்ட உறுப்புகளின் பெருக்கற்பலனைக் கழிக்க.",
              r'\det A=8\cdot3-(-4)(-5)=24-20=4'),
        multiply(r'A\operatorname{adj}(A)', a, adj),
        multiply(r'\operatorname{adj}(A)A', adj, a),
        block("Scale each entry of the identity matrix by four. Compare all three results entry by entry.",
              "அலகணியின் ஒவ்வோர் உறுப்பையும் நான்கால் பெருக்குக. மூன்று விடைகளிலும் ஒத்த இடங்களில் உள்ள உறுப்புகள் சமம்.",
              r'(\det A)I_2=4\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}4&0\\0&4\end{bmatrix}',
              r'A\operatorname{adj}(A)=\operatorname{adj}(A)A=(\det A)I_2')]


def reverse():
    a, b = [[3, 2], [7, 5]], [[-1, -3], [5, 2]]
    ab = [[7, -5], [18, -11]]
    product_inverse = inverse('(AB)', ab)
    # Break the longer signed determinant calculation at its final equality.
    calculation, value = product_inverse[-2]['math'][0].rsplit('=', 1)
    product_inverse[-2]['math'] = [calculation, '='+value]
    return [multiply('AB', a, b),
            block("For a non-singular square matrix M, divide its adjoint by its determinant. First check that all three determinants are nonzero.",
                  "அணிக்கோவை பூச்சியமற்ற சதுர அணி M-இன் நேர்மாற்றைக் காண அதன் சேர்ப்பு அணியை அணிக்கோவை மதிப்பால் வகுக்க. முதலில் மூன்று அணிக்கோவைகளும் பூச்சியமற்றவை எனக் காண்போம்.",
                  r'M^{-1}=\dfrac{\operatorname{adj}M}{\det M}\quad(\det M\ne0)',
                  r'\det A=3(5)-2(7)=1', r'\det B=(-1)2-(-3)5=13',
                  r'\det(AB)=(\det A)(\det B)',r'=1(13)=13\ne0'),
            *product_inverse, *inverse('A', a), *inverse('B', b),
            multiply(r'B^{-1}A^{-1}', [[2, 3], [-5, -1]], [[5, -2], [-7, 3]], r'\dfrac1{13}'),
            block("The factor from B comes first. The entries match the inverse calculated directly.",
                  "முதலில் B-இன் நேர்மாற்றை இடப்புறத்தில் எழுதியுள்ளோம். கிடைத்த உறுப்புகள் நேரடியாகக் கண்ட நேர்மாற்றுடன் ஒத்துள்ளன.",
                  r'(AB)^{-1}=B^{-1}A^{-1}=\dfrac1{13}'+matrix([[-11,5],[-18,7]])),
            multiply(r'(AB)(AB)^{-1}', ab, [[-11,5],[-18,7]], r'\dfrac1{13}', '=I_2')]


def recover(find_inverse):
    b = ([[0, -2, 0], [6, 2, -6], [-3, 0, 6]] if find_inverse
         else [[2, -4, 2], [-3, 12, -7], [-2, 0, 2]])
    d = 6 if find_inverse else 4
    adj, work = cofactors('B', b)
    a = [[Fraction(x, d) for x in row] for row in adj]
    start = block("Call the given adjoint B and write d for the determinant of A. Expand along the first row with signs +, −, +.",
                  "கொடுக்கப்பட்ட சேர்ப்பு அணியை B எனவும் A-இன் அணிக்கோவையை d எனவும் கொள்க. முதல் நிரையின்படி +, −, + குறிகளுடன் விரிக்க.",
                  r'B=\operatorname{adj}A='+matrix(b), *expansion(b,r'\det B')[0])
    signs = block("For a real square matrix of order three, the determinant of its adjoint is the square of its determinant. This positive value gives two nonzero roots. Both A and B are invertible.",
                  "மூன்றாம் வரிசை மெய்ச் சதுர அணியின் சேர்ப்பு அணிக்கான அணிக்கோவை, மூல அணியின் அணிக்கோவையின் வர்க்கமாகும். இம்மிகை மதிப்புக்கு இரு பூச்சியமற்ற வர்க்கமூலங்கள் உண்டு. A, B இரண்டிற்கும் நேர்மாறு உண்டு.",
                  rf'd^2=\det B={d*d}\ne0,\qquad d=\pm {d}')
    shortcut = block("Derive the order-three rule. A zero determinant would make AB zero and, since B is invertible, force A and its adjoint to be zero. Hence we may cancel d. The power three comes from scaling three rows.",
                     "மூன்றாம் வரிசைக்கான விதியைக் காண்போம். d பூச்சியமானால் AB பூச்சிய அணி. B-க்கு நேர்மாறு இருப்பதால் A-வும் அதன் சேர்ப்பு அணியும் பூச்சிய அணிகளாகிவிடும். இது முரண். எனவே d-ஆல் வகுக்கலாம். மூன்று நிரைகளையும் d-ஆல் பெருக்குவதால் அடுக்கு 3 வருகிறது.",
                     r'AB=A\operatorname{adj}A=dI_3', r'd\det B=\det(dI_3)=d^3',
                     rf'\det B=d^2,\qquad d=\pm\sqrt{{\det B}}=\pm {d}')
    if find_inverse:
        solve = [block("In the inverse formula the numerator is exactly the given matrix. Choose one sign for the whole matrix.",
                       "நேர்மாற்று வாய்பாட்டின் தொகுதி கொடுக்கப்பட்ட சேர்ப்பு அணியே. அணி முழுவதற்கும் ஒரே குறியைத் தேர்க.",
                       r'A^{-1}=\dfrac{\operatorname{adj}A}{d}=\dfrac Bd',
                       r'=\pm\dfrac16'+matrix(b))]
    else:
        solve = [block("The adjoint of the adjoint of a matrix of order three is d times that matrix. Divide by each possible d.",
                       "மூன்றாம் வரிசை அணியின் சேர்ப்பு அணிக்கு மீண்டும் சேர்ப்பு அணி கண்டால் d மடங்கு மூல அணி கிடைக்கும். d-இன் இரு மதிப்புகளாலும் தனித்தனியே வகுக்க.",
                       r'\operatorname{adj}B=\operatorname{adj}(\operatorname{adj}A)=dA',
                       r'A=\dfrac{\operatorname{adj}B}{d}')]
    derive = block("From AB = dI, multiply on the right by the inverse of B. The adjoint formula for B now gives the reconstruction rule.",
                   "AB = dI என்ற சமன்பாட்டை வலப்புறத்தில் B-இன் நேர்மாற்றால் பெருக்குக. B-இன் நேர்மாற்று வாய்பாட்டைப் பதிலிட்டு A-ஐப் பெறலாம்.",
                   r'A=dB^{-1}=\dfrac{d\operatorname{adj}B}{d^2}=\dfrac{\operatorname{adj}B}d',
                   r'\operatorname{adj}B=dA,\quad A=\pm\dfrac{\operatorname{adj}B}{\sqrt{\det B}}')
    candidates = block("Use one common sign for every entry. No condition selects a sign.",
                       "அனைத்து உறுப்புகளுக்கும் பொதுவாக ஒரே குறியைப் பயன்படுத்துக. ஒரு குறியை மட்டும் தேர்ந்தெடுக்க நிபந்தனை இல்லை.",
                       rf'A=\pm\dfrac1{{{d}}}'+matrix(adj), r'=\pm'+matrix(a))
    check = block("Check both signs by substitution. Each cofactor has degree two, so scaling all entries squares the scale factor. The adjoint identity for B gives back exactly the given matrix.",
                  "இரு குறிகளையும் பதிலிட்டுச் சரிபார்க்க. ஒவ்வோர் இணைக்காரணியும் இரண்டாம் படியுடையதால் பொதுக் காரணி வர்க்கமாகும். B-க்கான சேர்ப்பு அணி முற்றொருமையைப் பயன்படுத்தினால் கொடுக்கப்பட்ட அணியே கிடைக்கும்.",
                  rf'\operatorname{{adj}}\left(\pm\dfrac1{{{d}}}\operatorname{{adj}}B\right)'
                  rf'=\dfrac1{{{d*d}}}(\det B)B=\dfrac{{{d*d}}}{{{d*d}}}B',
                  '='+matrix(b))
    if find_inverse:
        verify = [derive, *work, candidates, check,
                  multiply(r'A_+(\dfrac B6)', a, b, r'\dfrac16', '=I_3'),
                  block("Negating both factors leaves their product unchanged. Hence both proposed inverses work.",
                        "இரு காரணிகளின் குறிகளையும் மாற்றினாலும் பெருக்கற்பலன் மாறாது. எனவே இரு நேர்மாறுகளும் பொருந்தும்.",
                        r'A_-\left(-\dfrac B6\right)=(-A_+)\left(-\dfrac B6\right)=I_3')]
        return [[start, signs, *solve, *verify], [start, shortcut, *solve, *verify]]
    return [[start, signs, *work, *solve, candidates, check],
            [start, shortcut, derive, *work, candidates, check]]


def powers():
    a = [[0,1,1],[1,0,1],[1,1,0]]
    a2 = [[2,1,1],[1,2,1],[1,1,2]]
    target = block("What do we need to show? Work backwards only to find a test. For the proposed expression to be the inverse, multiplying by A must give the identity. We still have to prove this.",
                   "எதை நிரூபிக்க வேண்டும்? சரிபார்க்க வேண்டியதை மட்டும் பின்னோக்கிச் சிந்தித்துக் காண்போம். கொடுக்கப்பட்ட கோவை நேர்மாறாக இருக்க வேண்டுமெனில் A-ஆல் பெருக்கும்போது அலகணி கிடைக்க வேண்டும். இதை இனி நிரூபிப்போம்.",
                   r'A(A^2-3I_3)\stackrel{?}{=}2I_3\ \Longleftrightarrow\ A^3-3A\stackrel{?}{=}2I_3')
    proof = [block("Calculate directly from A. Here I denotes the identity matrix of order three.",
                   "A-இலிருந்து நேரடியாகக் கணக்கிடுவோம். இங்கு I என்பது மூன்றாம் வரிசை அலகணி.",
                   r'I_3=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}'),
             multiply('A^2=A A', a, a), multiply('A^3=A^2 A', a2, a),
             block("Triple each entry of A. Subtract matching entries from the cube. The off-diagonal entries vanish.",
                   "A-இன் ஒவ்வோர் உறுப்பையும் மூன்றால் பெருக்குக. கன அணியில் ஒத்த இடங்களில் உள்ள உறுப்புகளிலிருந்து கழிக்க. முதன்மை மூலைவிட்டத்திற்கு வெளியே உள்ள உறுப்புகள் பூச்சியமாகும்.",
                   '3A=3'+matrix(a)+r'=\begin{bmatrix}0&3&3\\3&0&3\\3&3&0\end{bmatrix}',
                   r'A^3-3A=\begin{bmatrix}2&3&3\\3&2&3\\3&3&2\end{bmatrix}-\begin{bmatrix}0&3&3\\3&0&3\\3&3&0\end{bmatrix}',
                   r'=\begin{bmatrix}2-0&3-3&3-3\\3-3&2-0&3-3\\3-3&3-3&2-0\end{bmatrix}',
                   r'=\begin{bmatrix}2&0&0\\0&2&0\\0&0&2\end{bmatrix}=2I_3'),
             block("Factor out A and divide by two. Since A is square, the factor giving an identity product is its inverse.",
                   "A-ஐப் பொதுக்காரணியாக எடுத்து இரண்டால் வகுக்க. A சதுர அணி என்பதால் அதனுடன் பெருக்கும்போது அலகணி தரும் காரணியே அதன் நேர்மாறு.",
                   r'A(A^2-3I_3)=2I_3', r'A\left[\dfrac{A^2-3I_3}{2}\right]=I_3',
                   r'A^{-1}=\dfrac12(A^2-3I_3)=\dfrac12\begin{bmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{bmatrix}')]
    return [proof, [target, *proof]]


def scalar_adjoint():
    b = [[2,2,1],[-2,1,2],[1,-2,2]]
    adj, steps = cofactors('B', b)
    return [block("Write A as a scalar times B. Each cofactor is a determinant of order n−1, so taking the scalar out of each remaining row gives n−1 factors. This works even for singular matrices.",
                  "A-ஐ B-இன் திசையிலிப் பெருக்கலாக எழுதுக. ஒவ்வோர் இணைக்காரணியும் n−1 வரிசை அணிக்கோவையாகும். எஞ்சிய ஒவ்வொரு நிரையிலிருந்தும் பொதுக் காரணியை வெளியே எடுத்தால் n−1 காரணிகள் கிடைக்கும். வழு அணிக்கும் இது பொருந்தும்.",
                  r'A=\tfrac13 B,\quad n=3',
                  r'\operatorname{adj}(cB)=c^{n-1}\operatorname{adj}B'),
            *steps,
            block("Scale the transposed matrix once.",
                  "நிரை நிரல் மாற்று அணியை இப்போது ஒருமுறை பெருக்குக.",
                  r'\operatorname{adj}A=(\tfrac13)^{3-1}\operatorname{adj}B',
                  r'=\dfrac19'+matrix(adj),
                  '='+matrix([[Fraction(v,9) for v in row] for row in adj]))]


def methods():
    common = [[2,3,1],[3,4,1],[3,7,2]]
    a = [[-8,1,4],[4,4,7],[1,-8,4]]
    b = [[5,3],[-1,-2]]
    cipher = [[1,1],[-2,-1]]
    records = {
        '4': [[multiply('A^2', b, b),
               block("Subtract three times the original matrix. Only the diagonal entries remain, so factor A on the left.",
                     "மூல அணியின் மும்மடங்கைக் கழிக்க. முதன்மை மூலைவிட்ட உறுப்புகள் மட்டுமே எஞ்சும். இடப்புறம் A-ஐப் பொதுக் காரணியாக எடுக்க.",
                     'A^2-3A='+matrix([[22,9],[-3,1]])+'-'+matrix([[15,9],[-3,-6]]),
                     '='+matrix([['22-15','9-9'],['-3+3','1+6']])+'=7I_2',
                     r'A^2-3A-7I_2=O_2,\quad A(A-3I_2)=7I_2'),
               block("Divide by seven. The square matrix A times the bracket gives the identity, so the bracket is its inverse.",
                     "ஏழால் வகுக்க. சதுர அணி A-ஐ அடைப்புக்குறிக்குள் உள்ள அணியால் பெருக்கினால் அலகணி கிடைக்கும். எனவே அதுவே நேர்மாறு.",
                     r'A\left[\dfrac{A-3I_2}7\right]=I_2',
                     r'A^{-1}=\dfrac17\left('+matrix(b)+'-3I_2'+r'\right)=\dfrac17'+matrix([[2,3],[-1,-5]]))]],
        '12': [[block("Write AB = C with B the known right factor. To cancel it we need its inverse on the right.",
                      "வலப்புறக் காரணியை B எனக் கொண்டு AB = C என எழுதுக. B-ஐ நீக்க வலப்புறம் அதன் நேர்மாற்றால் பெருக்க வேண்டும்.",
                      'AB=C,\\quad C='+matrix([[14,7],[7,7]])),
                *inverse('B',b),
                block("Associativity puts the inverse next to B. Pull the common seventh outside before multiplying.",
                      "சேர்ப்புப் பண்பால் B-யும் அதன் நேர்மாறும் அடுத்தடுத்து வருகின்றன. பெருக்குவதற்கு முன் ஏழில் ஒரு பங்கை வெளியே எடுக்க.",
                      r'A=AI_2=A(BB^{-1})=(AB)B^{-1}=CB^{-1}'),
                multiply('A',[[14,7],[7,7]],[[2,3],[-1,-5]],r'\dfrac17','='+matrix([[3,1],[1,-2]])),
                multiply('AB',[[3,1],[1,-2]],b,result='=C')]],
        '13': [[*inverse('A',[[1,-1],[2,0]]), *inverse('B',[[3,-2],[1,1]]),
                block("Cancel A on the left and B on the right. The same operations on C fix the order of the product.",
                      "இடப்புறம் A-ஐயும் வலப்புறம் B-ஐயும் நீக்குக. C-க்கும் இதே செயல்களைச் செய்யும்போது பெருக்கல் வரிசை கிடைக்கிறது.",
                      r'(A^{-1}A)X(BB^{-1})=A^{-1}CB^{-1}',r'X=(A^{-1}C)B^{-1}'),
                multiply('A^{-1}C',[[0,1],[-2,1]],[[1,1],[2,2]],r'\dfrac12','='+matrix([[1,1],[0,0]])),
                multiply('X',[[1,1],[0,0]],[[1,2],[-1,3]],r'\dfrac15','='+matrix([[0,1],[0,0]])),
                multiply('AX',[[1,-1],[2,0]],[[0,1],[0,0]]),
                multiply('(AX)B',[[0,1],[0,0]],[[3,-2],[1,1]],result='=C')]],
        '15': [[*inverse('A',[[-1,-1],[2,1]]),
                block("Each encoded row is a message row multiplied by A. Multiplying on the right by its inverse restores the original row.",
                      "ஒவ்வொரு செய்தி நிரையையும் வலப்புறம் A-ஆல் பெருக்கிக் குறியிட்டுள்ளனர். வலப்புறம் அதன் நேர்மாற்றால் பெருக்கினால் மூல நிரை கிடைக்கும்.",
                      r'(RA)A^{-1}=R(AA^{-1})=R'),
                multiply(r'[2,-3]A^{-1}',[[2,-3]],cipher),
                multiply(r'[20,4]A^{-1}',[[20,4]],cipher),
                block("Read the numbers in row order. Each gives the position of a letter in the English alphabet.",
                      "நிரை வரிசையில் எண்களைப் படிக்க. ஒவ்வோர் எண்ணும் ஆங்கில அகரவரிசையில் ஓர் எழுத்தின் இடத்தைக் குறிக்கிறது.",
                      r'8\to H,\quad 5\to E,\quad 12\to L,\quad 16\to P',r'\mathrm{HELP}')]],
        '1-i': [cofactors('A',[[-3,4],[6,2]])[1]],
        '1-ii': [cofactors('A',common)[1]],
        '1-iii': [scalar_adjoint()],
        '2-i': [inverse('A',[[-2,4],[1,-3]])],
        '2-ii': [inverse('A',[[5,1,1],[1,5,1],[1,1,5]])],
        '2-iii': [inverse('A',common)],
        '3': rotation(),
        '5': [[block("Taking the transpose.", "நிரை நிரல் மாற்றம் காண்க.",
                     r'A=\dfrac19'+matrix(a), r'A^T=\dfrac19'+matrix(transpose(a))),
               multiply('AA^T',a,transpose(a),r'\dfrac1{81}', '=I_3'),
               multiply('A^TA',transpose(a),a,r'\dfrac1{81}', '=I_3'),
               block("The two factors of one ninth give one eighty-first. Both products give the identity, so the transpose is the inverse.",
                     "இரண்டு ஒன்பதில் ஒரு பங்குகளின் பெருக்கற்பலன் எண்பத்தொன்றில் ஒரு பங்கு. இரு பெருக்கற்பலன்களும் அலகணி என்பதால் நிரை நிரல் மாற்று அணியே நேர்மாறு.",r'A^{-1}=A^T')]],
        '6': [products()], '7': [reverse()], '8': recover(False), '9': recover(True),
        '10': [cofactors('B',[[1,0,1],[0,2,0],[-1,0,1]])[1]+[
            block("Here B is the given adjoint, so its adjoint is the required result.",
                  "இங்கு B கொடுக்கப்பட்ட சேர்ப்பு அணி. எனவே அதன் சேர்ப்பு அணியே தேவையான விடை.",
                  r'\operatorname{adj}(\operatorname{adj}A)=\operatorname{adj}B')]],
        '14': powers()
    }
    records['5'].append([
        records['5'][0][0], records['5'][0][1],
        block("The rows have unit length and are mutually perpendicular. Thus A is orthogonal. Since this square matrix has a right inverse, it is invertible. Multiply on the left by its inverse.",
              "நிரைகள் ஒவ்வொன்றின் நீளமும் ஒன்று. அவை ஒன்றுக்கொன்று செங்குத்தானவை. எனவே A செங்குத்து அணி. இச்சதுர அணிக்கு வலப்புற நேர்மாறு உள்ளதால் நேர்மாறு உண்டு. இடப்புறம் அதன் நேர்மாற்றால் பெருக்குக.",
              r'AA^T=I_3', r'A^{-1}AA^T=A^{-1}I_3', r'I_3A^T=A^{-1}', r'A^T=A^{-1}')])
    # Check the result using multiplication, independently of the minor expansion.
    for key, source, det, numerator in (
        ('1-i', [[-3,4],[6,2]], -30, [[2,-4],[-6,-3]]),
        ('1-ii', common, 2, [[1,1,-1],[-3,1,1],[9,-5,-1]]),
        ('1-iii', [[2,2,1],[-2,1,2],[1,-2,2]], 9, [[2,-2,1],[2,1,-2],[1,2,2]]),
        ('2-i', [[-2,4],[1,-3]], 2, [[-3,-4],[-1,-2]]),
        ('2-ii', [[5,1,1],[1,5,1],[1,1,5]], 112, [[24,-4,-4],[-4,24,-4],[-4,-4,24]]),
        ('2-iii', common, 2, [[1,1,-1],[-3,1,1],[9,-5,-1]]),
        ('10', [[1,0,1],[0,2,0],[-1,0,1]], 4, [[2,0,-2],[0,2,0],[2,0,2]]),
    ):
        name = 'B' if key == '10' else 'A'
        inv = key.startswith('2-')
        scaled = inv or key == '1-iii'
        factor = rf'\dfrac1{{{det}}}' if scaled else ''
        label = 'AA^{-1}' if inv else name+r'\operatorname{adj}'+name
        expected = ('' if scaled else str(det))+'I_'+str(len(source))
        records[key][0].append(multiply(label, source, numerator, factor, '='+expected))
    records['15'][0].append(multiply('RA', [[8,5],[12,16]], [[-1,-1],[2,1]]))
    return {'g12-ch1-ex1.1-q'+key: value for key, value in records.items()}


alternative_plans = {
    'g12-ch1-ex1.1-q5': block("Prove orthogonality using the rows, then multiply on the left by the inverse.",
                              "நிரைகளைக் கொண்டு செங்குத்து அணி என நிறுவி இடப்புறம் நேர்மாற்றால் பெருக்குக."),
    'g12-ch1-ex1.1-q3': block("Reverse the angle and test the resulting matrix by multiplication.",
                              "கோணத்தின் குறியை மாற்றிக் கிடைக்கும் அணியைப் பெருக்கிச் சரிபார்ப்போம்."),
    'g12-ch1-ex1.1-q8': block("Derive a formula for A using only the given adjoint and its determinant.",
                              "கொடுக்கப்பட்ட சேர்ப்பு அணி மற்றும் அதன் அணிக்கோவையிலிருந்து A-க்கான வாய்பாட்டைப் பெறுவோம்."),
    'g12-ch1-ex1.1-q9': block("Use the determinant of the given adjoint to obtain both possible inverse matrices directly.",
                              "கொடுக்கப்பட்ட சேர்ப்பு அணியின் அணிக்கோவையைப் பயன்படுத்தி இரு நேர்மாறு அணிகளையும் நேரடியாகக் காண்போம்."),
    'g12-ch1-ex1.1-q14': block("Find a sufficient identity by thinking backwards. Prove it forwards by computing the powers.",
                               "பின்னோக்கிச் சிந்தித்து தேவையான முற்றொருமையைக் கண்டறிவோம். அணியின் அடுக்குகளைக் கணக்கிட்டு அதை நிரூபிப்போம்.")
}


def expansion(rows, label):
    """First-row Laplace expansion of a numerical order-three determinant."""
    square(rows)
    if len(rows) != 3:
        raise ValueError("Expected order three")
    minors, arithmetic, terms = [], [], []
    for j, x in enumerate(rows[0]):
        sub = deleted(rows,0,j)
        (p,q),(r,t) = sub
        weight = (-1)**j*x
        coefficient = ('+' if j and weight >= 0 else '')+number(weight)
        minors.append(coefficient+determinant_grid(sub))
        arithmetic.append(coefficient+'('+number(p*t)+'-'+factor(q*r)+')')
        terms.append(weight*minor_value(sub))
    total = sum(terms)
    return [label+'='+determinant_grid(rows), '='+''.join(minors),
            '='+''.join(arithmetic), '='+'+'.join(map(number,terms)).replace('+-','-')+'='+number(total)], total


def cramer_steps(a, constants, names, unknowns=None):
    """Expand the four determinants in the order used by the reader."""
    square(a)
    stages, values = {}, []
    for index, symbol in enumerate(['', *names]):
        rows = [[constants[i] if j+1 == index else x for j, x in enumerate(row)]
                for i, row in enumerate(a)]
        label = r'\Delta' + ('_'+symbol if symbol else '')
        lines, det_value = expansion(rows,label)
        values.append(det_value)
        if index == 0:
            det = det_value
            if not det:
                raise ValueError('Singular Cramer system')
            stages[1] = [block(
                "Expand along row one. Delete row one and column j to get each minor. Multiply by the corresponding entry with signs +, −, +.",
                "முதல் நிரை வழியே விரிக்க. முதல் நிரையையும் j-ஆம் நிரலையும் நீக்கி ஒவ்வொரு சிற்றணிக்கோவையையும் காண்க. உரிய உறுப்பால் +, −, + குறிகளுடன் பெருக்குக.",
                *lines)]
        else:
            column = ('first', 'second', 'third')[index-1]
            ordinal = ('முதல்', 'இரண்டாம்', 'மூன்றாம்')[index-1]
            stages[index+1] = [block(
                f"Replace the {column} column by the constants. The minor obtained by deleting that column stays unchanged.",
                f"{ordinal} நிரலில் மாறிலிகளை இடுக. அந்த நிரலை நீக்கிக் கிடைக்கும் சிற்றணிக்கோவையின் மதிப்பு மாறாது.",
                *lines)]
    stages[5] = [block(
        "The coefficient determinant is nonzero. Cramer's rule gives each unknown by dividing its replacement determinant by this value.",
        "கெழு அணிக்கோவை பூச்சியமற்றது. கிராமர் விதிப்படி ஒவ்வொரு மாறிக்குமான மாற்று அணிக்கோவையை இம்மதிப்பால் வகுத்தால் அந்த மாறியின் மதிப்பு கிடைக்கும்.",
        rf'\Delta={det}\ne0')]
    if unknowns:
        for j,(name,numerator) in enumerate(zip(unknowns,values[1:],strict=True),1):
            stages[5][0]['math'].append(
                rf'{name}=\frac{{\Delta_{j}}}{{\Delta}}=\frac{{{numerator}}}{{{det}}}='+
                number(Fraction(numerator,det)))
    return stages


def orthogonal_entries():
    a = [[6,-3,'a'],['b',-2,6],[2,'c',3]]
    product = [['45+a^2','6b+6+6a','12-3c+3a'],
               ['6b+6+6a','b^2+40','2b-2c+18'],
               ['12-3c+3a','2b-2c+18','c^2+13']]
    target = [[49,0,0],[0,49,0],[0,0,49]]
    positions = [(0,0),(1,1),(2,2),(0,1),(0,2),(1,2)]
    equations = [rf'{product[i][j]}={target[i][j]}\qquad({n})'
                 for n,(i,j) in enumerate(positions,1)]
    return {
        1:[transfer('A',a,r'\dfrac17'),
           dict(block("Scale both factors by seven. Compare the entries of the two matrices.",
                      "இரு அணிகளையும் ஏழால் பெருக்குக. இரு அணிகளின் உறுப்புகளையும் ஒப்பிடுக.",
                      r'AA^T=I_3',r'(7A)(7A^T)=49AA^T=49I_3',
                      r'(7A)(7A^T)='+matrix(a)+r'\times'+matrix(transpose(a)),
                      matrix(target)+'='+matrix(product)),replaceCount=1)],
        2:[block("Use the three diagonal entries and the three entries above the diagonal.",
                 "மூன்று மூலைவிட்ட உறுப்புகளையும் மூலைவிட்டத்திற்கு மேலுள்ள மூன்று உறுப்புகளையும் பயன்படுத்துக.",
                 *equations),
           block("From (1), (2) and (3), keep both signs for each root.",
                 "(1), (2), (3) இலிருந்து ஒவ்வொரு மூலத்திற்கும் இரு குறிகளையும் எடுத்துக்கொள்க.",
                 r'a^2=49-45=4\implies a=\pm2',
                 r'b^2=49-40=9\implies b=\pm3',
                 r'c^2=49-13=36\implies c=\pm6'),
           block("Divide (4) by six. Test both values of «a». Only the first gives an allowed value of «b».",
                 "(4) ஐ ஆறால் வகுக்க. «a» இன் இரு மதிப்புகளையும் சோதிக்க. முதல் மதிப்புக்கு மட்டுமே «b» இன் ஏற்ற மதிப்பு கிடைக்கிறது.",
                 r'b+1+a=0\implies a+b=-1',
                 r'a=2\implies b=-1-2=-3',
                 r'a=-2\implies b=-1+2=1\notin\{-3,3\}'),
           block("Substitute «a=2» in (5) to find «c».",
                 "(5) இல் «a=2» எனப் பிரதியிட்டு «c» காண்க.",
                 r'\begin{aligned}12-3c+3(2)&=0\\12-3c+6&=0\\3c&=18\\c&=6\end{aligned}'),
           dict(block("Check (6) with «b=-3» and «c=6».",
                      "(6) இல் «b=-3», «c=6» எனப் பிரதியிட்டுச் சரிபார்க்க.",
                      r'2(-3)-2(6)+18=-6-12+18=0',r'a=2,\quad b=-3,\quad c=6'),replaceCount=1)]}


def extra_steps():
    """Insert a derivation immediately before its corresponding scored step."""
    symbolic = block("Transposition moves row i into column i. In a product the factors reverse because the entry in position (i, j) becomes the entry in position (j, i).",
                     "நிரை நிரல் மாற்றத்தில் i-ஆம் நிரை i-ஆம் நிரலாகிறது. (i, j) உறுப்பு (j, i) இடத்திற்குச் செல்வதால் பெருக்கலில் காரணிகளின் வரிசை மாறும்.",
                     r'(XY)^T_{ij}=\sum_k X_{jk}Y_{ki}=(Y^TX^T)_{ij}',
                     r'(A^{-1})^TA^T=(AA^{-1})^T=I', r'(A^{-1})^T=(A^T)^{-1}')
    t = block("Let t be the tangent, defined only when the cosine is nonzero. The square matrix has positive determinant, so the inverse exists.",
              "கோசைன் பூச்சியமற்றபோது மட்டுமே வரையறுக்கப்படும் டேன்ஜென்ட் மதிப்பை t என்க. சதுர அணியின் அணிக்கோவை மிகை என்பதால் நேர்மாறு உண்டு.",
              r'\cos x\ne0,\quad t=\tan x',r'\det A=1(1)-t(-t)=1+t^2>0',
              r'A^{-1}=\dfrac{\operatorname{adj}A}{\det A}=\dfrac1{1+t^2}\begin{bmatrix}1&-t\\t&1\end{bmatrix}')
    r = [[1,'t'],['-t',1]]
    prefix = 'g12-ch1-'
    extra = {
        'ex1.1-q11': {1:[t,transfer('A',r)],2:[block(
            "Keep the common scalar outside. Pair each row of the transpose with each column of the inverse.",
            "பொதுக் காரணியை வெளியே வைக்க. நிரை நிரல் மாற்று அணியின் ஒவ்வொரு நிரையையும் நேர்மாறு அணியின் ஒவ்வொரு நிரலுடனும் பெருக்குக.",
            r'A^TA^{-1}=\dfrac1{1+t^2}'+matrix(transpose(r))*2,
            r'=\dfrac1{1+t^2}\begin{bmatrix}1-t^2&-t-t\\t+t&1-t^2\end{bmatrix}')]},
        'ex1.8-q2': {1:[symbolic, block(
            "Apply this to B. Its i-th row becomes the i-th column of the transpose. Only the given commutation allows us to swap the middle pair.",
            "இதை B-க்குப் பயன்படுத்துக. அதன் i-ஆம் நிரை மாற்று அணியின் i-ஆம் நிரலாகிறது. கொடுக்கப்பட்ட பரிமாற்றப் பண்பால்தான் நடுவிலுள்ள இரு காரணிகளின் இடங்களை மாற்ற முடியும்.",
            r'B=A^{-1}A^T,\quad (B^T)_{ij}=B_{ji}',
            r'B^T=(A^T)^T(A^{-1})^T=A(A^T)^{-1}',
            r'BB^T=(A^{-1}A^T)(A(A^T)^{-1})',
            r'=A^{-1}(AA^T)(A^T)^{-1}=(A^{-1}A)(A^T(A^T)^{-1})=I_3')]},
        'ex1.8-q11': {1:[symbolic]},
        'ex1.8-q12': {1:[transfer('(A^{-1})',[[5,3],[-2,-1]]),symbolic]},
        'ex1.8-q13': {1:[transfer('A',[[Fraction(3,5),Fraction(4,5)],['x',Fraction(3,5)]]),
                         block("The first row times the second column must give the off-diagonal zero of the identity.",
                               "முதல் நிரையையும் இரண்டாம் நிரலையும் பெருக்கினால் அலகணியின் மூலைவிட்டத்திற்கு வெளியிலுள்ள பூச்சியம் கிடைக்க வேண்டும்.",
                               r'AA^T=\begin{bmatrix}\frac35&\frac45\\x&\frac35\end{bmatrix}\begin{bmatrix}\frac35&x\\\frac45&\frac35\end{bmatrix}',
                               matrix([[1,0],[0,1]])+r'=\begin{bmatrix}\frac9{25}+\frac{16}{25}&\frac35x+\frac{12}{25}\\\frac35x+\frac{12}{25}&x^2+\frac9{25}\end{bmatrix}'),
                         dict(block("Solve the off-diagonal equation (1). Substitute the result into the second diagonal equation (2).",
                                    "மூலைவிட்டத்திற்கு வெளியிலுள்ள சமன்பாடு (1) ஐத் தீர்க்க. கிடைத்த மதிப்பை இரண்டாம் மூலைவிட்டச் சமன்பாடு (2) இல் பிரதியிடுக.",
                                    r'\frac35 x+\frac{12}{25}=0\quad(1)',r'x^2+\frac9{25}=1\quad(2)',
                                    r'15x+12=0\implies x=-\frac{12}{15}=-\frac45',
                                    r'\left(-\frac45\right)^2+\frac9{25}=\frac{16+9}{25}=1'),replaceCount=2)]},
        'ex1.8-q14': {1:[block("Use the half-angle tangent where it is defined. The determinant is positive, so B is the inverse.",
                               "அரைக் கோணத்தின் டேன்ஜென்ட் வரையறுக்கப்படும் இடத்தில் அணிக்கோவை மிகை. எனவே B நேர்மாறு அணி.",
                               r't=\tan\dfrac\theta2,\quad \cos\dfrac\theta2\ne0',r'|A|=1+t^2>0,\quad AB=I_2',r'B=A^{-1}=\frac{\operatorname{adj}A}{|A|}'), transfer('A',r)]},
        'example-1.1': {2:cofactors('A',[[8,-6,2],[-6,7,-4],[2,-4,3]])[1]},
        'example-1.3': {2:cofactors('A',[[2,-1,3],[-5,3,1],[-3,2,3]])[1]},
        'example-1.5': {2:cofactors(r'\operatorname{adj}A',[[7,7,-7],[-1,11,7],[11,5,7]])[1]},
        'example-1.7': {1:[block("Transposing sends row i to column i, so deleting row i and column j now removes the original column i and row j. Transposition preserves the minor determinant and the sign is unchanged.",
                                 "i-ஆம் நிரை i-ஆம் நிரலாகிறது. மாற்று அணியின் i-ஆம் நிரை, j-ஆம் நிரலை நீக்குவது மூல அணியின் i-ஆம் நிரல், j-ஆம் நிரையை நீக்குவதற்குச் சமம். சிற்றணிக்கோவையின் மதிப்பும் குறியும் மாறா.",
                                 r'A^T=A,\quad C_{ij}(A^T)=C_{ji}(A)')]},
        'example-1.8': {1:[*inverse('A',[[2,9],[1,7]]),transfer('(A^{-1})',[[7,-9],[-1,2]],r'\dfrac15')],
                        2:[transfer('A',[[2,9],[1,7]]),*inverse('(A^T)',[[2,1],[9,7]])]},
        'example-1.11': {1:[transfer('A',[[r'\cos\theta',r'-\sin\theta'],[r'\sin\theta',r'\cos\theta']])],
                         2:[block("The dot products of a row with itself are one. Products of different rows cancel.",
                                  "ஒரு நிரையை அதே நிரையுடன் புள்ளிப் பெருக்கல் செய்தால் ஒன்று கிடைக்கும். வெவ்வேறு நிரைகளின் புள்ளிப் பெருக்கற்பலன் பூச்சியம்.",
                                  r'c=\cos\theta,\quad s=\sin\theta',r'AA^T=\begin{bmatrix}c&-s\\s&c\end{bmatrix}\begin{bmatrix}c&s\\-s&c\end{bmatrix}')]},
        'example-1.12': orthogonal_entries(),
    }
    a, b = [[-4,4,4],[-7,1,3],[5,-3,-1]], [[1,-1,1],[1,-2,-2],[2,1,3]]
    extra['ex1.8-q4']={1:[*inverse('M',[[1,-2],[1,4]]),
        block("The unknown is on the left. Multiply on the right by the inverse of the given factor. Check the result in the original order.",
              "தெரியாத அணி இடப்புறம் உள்ளது. கொடுத்த காரணியின் நேர்மாற்றால் வலப்புறம் பெருக்குக. மூல வரிசையில் விடையைச் சரிபார்க்க.",
              r'A=6I_2M^{-1}=6\left(\dfrac16\right)'+matrix([[4,2],[-1,1]])),
        multiply('AM',[[4,2],[-1,1]],[[1,-2],[1,4]],result='=6I_2')]}
    extra['ex1.8-q5']={1:[block(
        "Subtract matching entries. To compare the result with the choices, calculate the inverse and look for a common factor.",
        "ஒத்த இடங்களிலுள்ள உறுப்புகளைக் கழிக்க. விடைகளை ஒப்பிட நேர்மாற்றைக் கணக்கிட்டுப் பொதுக் காரணியைக் காண்க.",
        '9I_2-A='+matrix([[9,0],[0,9]])+'-'+matrix([[7,3],[4,2]]),
        '='+matrix([['9-7','0-3'],['0-4','9-2']])), *inverse('A',[[7,3],[4,2]])]}
    extra['ex1.8-q10']={1:[block(
        "Name the second given matrix M. Inverting M recovers A. In the product for the first given matrix the inverses occur in reverse order.",
        "இரண்டாவதாகக் கொடுத்த அணியை M என்க. M-இன் நேர்மாறு A ஆகும். முதலில் கொடுத்த பெருக்கற்பலனில் நேர்மாறுகள் எதிர் வரிசையில் உள்ளன.",
        r'M=A^{-1},\quad M^{-1}=A',r'(AB)^{-1}A=B^{-1}(A^{-1}A)=B^{-1}'),
        *inverse('M',[[1,-1],[-2,3]]),
        multiply(r'B^{-1}=(AB)^{-1}A',[[12,-17],[-19,27]],[[3,1],[2,1]])]}
    extra['ex1.8-q16']={1:[block(
        "The nonzero determinant ensures the inverse exists. Multiply both sides on the right by A to isolate the scalar times the identity.",
        "அணிக்கோவை பூச்சியமற்றதால் நேர்மாறு உண்டு. மாறிலியையும் அலகணியையும் ஒரு பக்கம் பெற இருபுறமும் வலப்புறம் A-ஆல் பெருக்குக.",
        r'\det A=2(-2)-3(5)=-19\ne0',r'\lambda(A^{-1}A)=A^2'),
        multiply('A^2',[[2,3],[5,-2]],[[2,3],[5,-2]])]}
    extra['ex1.8-q17']={1:[block(
        "The adjoint of a product reverses the order. Use the given adjoint of B on the left, then the adjoint of A.",
        "பெருக்கற்பலனின் சேர்ப்பு அணியில் வரிசை மாறும். இடப்புறம் B-இன் சேர்ப்பு அணியையும் வலப்புறம் A-இன் சேர்ப்பு அணியையும் பயன்படுத்துக.",
        r'\operatorname{adj}(AB)=\operatorname{adj}(B)\operatorname{adj}(A)'),
        multiply(r'\operatorname{adj}(AB)',[[1,-2],[-3,1]],[[2,3],[4,-1]])]}
    coeff = [[2,-1,1],[-1,2,-1],[1,-1,2]]
    extra['ex1.8-q24']={1:[block(
        "The inverse condition gives four times the identity. Entry (1, 3) must vanish. Use it to find x, then check all entries.",
        "நேர்மாற்று நிபந்தனையால் அலகணியின் நான்கு மடங்கு கிடைக்கும். (1, 3) உறுப்பு பூச்சியம். அதிலிருந்து x-ஐக் கண்டு எல்லா உறுப்புகளையும் சரிபார்க்க.",
        'A(4B)='+matrix(coeff)+matrix([[3,1,-1],[1,3,'x'],[-1,1,3]]),
        matrix([[4,0,0],[0,4,0],[0,0,4]])+'='+matrix([[4,0,'1-x'],[0,4,'2x-2'],[0,0,'5-x']]),
        r'1-x=0\quad(1)',r'2x-2=0\quad(2)',r'5-x=4\quad(3)',
        r'2(-1)+(-1)x+1(3)=0\implies x=1'),
        block("Substitute «x=1» in (2) and (3), then in the product.",
              "(2), (3) ஆகியவற்றிலும் பின்னர் பெருக்கற்பலனிலும் «x=1» எனப் பிரதியிடுக.",
              '2(1)-2=0','5-1=4'),
        multiply('A(4B)',coeff,[[3,1,-1],[1,3,1],[-1,1,3]],result='=4I_3')]}
    extra['ex1.8-q8']={1:[*inverse('A',[[3,1,-1],[2,-2,0],[1,2,-1]]),
                            block("Transposition sends the cofactor in row three, column two into row two, column three of the adjoint.",
                                  "நிரை நிரல் மாற்றத்தால் மூன்றாம் நிரை இரண்டாம் நிரலின் இணைக்காரணி சேர்ப்பு அணியின் இரண்டாம் நிரை மூன்றாம் நிரலுக்கு மாறும்.",
                                  r'a_{23}=\dfrac{C_{32}}{\det A}')]}
    left, right = [[-5,1,3],[7,1,-5],[1,-1,1]], [[1,1,2],[3,2,1],[2,1,3]]
    extra['ex1.3-q2']={1:[multiply('AB',left,right,result='=4I_3')],2:[multiply('BA',right,left,result='=4I_3')],
                        4:[multiply('X',left,[[1],[7],[2]],r'\dfrac14')]}
    for key, coeff, rhs in [
            ('3',[[1,3],[1,9]],[[19800],[23400]]),
            ('4',[[4,4],[2,5]],[[Fraction(1,3)],[Fraction(1,4)]]),
            ('5',[[2,-4,5],[3,1,-2],[-1,3,1]],[[15000],[1000],[4000]])]:
        adj, _ = cofactors('A',coeff)
        det = sum(x*y for x,y in zip(coeff[0],transpose(adj)[0]))
        extra['ex1.3-q'+key]={3:inverse('A',coeff),
                              4:[multiply('X=A^{-1}B',adj,rhs,rf'\dfrac1{{{det}}}')]}
    extra['example-1.24']={1:[multiply('AB',a,b,result='=8I_3'),multiply('BA',b,a,result='=8I_3')]}
    for key, coefficients, constants in [
            ('i',[[2,5],[1,2]],[-2,-3]), ('ii',[[2,-1],[3,2]],[8,-2]),
            ('iii',[[2,3,-1],[1,1,1],[3,-1,-1]],[9,9,-1]),
            ('iv',[[1,1,1],[6,-4,5],[5,2,2]],[2,31,13])]:
        adj, _ = cofactors('A', coefficients)
        det = sum(x*y for x,y in zip(coefficients[0],transpose(adj)[0]))
        extra['ex1.3-q1-'+key]={1:[
            block("Read the coefficients in variable order, one equation per row. The constants form column B. We can isolate X by left multiplication if A is invertible.",
                  "மாறிகளின் வரிசைப்படி ஒவ்வொரு சமன்பாட்டின் கெழுக்களையும் ஒரு நிரையாக எழுதுக. மாறிலிகள் B என்ற நிரலாகும். A-க்கு நேர்மாறு இருந்தால் இடப்புறத்தில் அதனால் பெருக்கி X-ஐத் தனிப்படுத்தலாம்.",
                  matrix(coefficients)+matrix(transpose(['xyz'[:len(constants)]]))+'='+matrix(transpose([constants])))],
            (2 if len(coefficients) == 2 else 3): inverse('A', coefficients),
            (3 if len(coefficients) == 2 else 4): [multiply('X=A^{-1}B',adj,transpose([constants]),rf'\dfrac1{{{det}}}')]}
    extra['ex1.8-q7']={1:[block(
        "Only the bottom entry of column three contributes. Delete its row and column. The signed minor multiplies that entry. The given determinant must be squared because the order is three.",
        "மூன்றாம் நிரலின் கடைசி உறுப்பு மட்டுமே பூச்சியமற்றது. அதன் நிரையையும் நிரலையும் நீக்கிக் கிடைக்கும் சிற்றணிக்கோவையை உரிய குறியுடன் அந்த உறுப்பால் பெருக்குக. அணி மூன்றாம் வரிசை என்பதால் கொடுத்த அணிக்கோவையின் வர்க்கத்தை எடுக்க வேண்டும்.",
        r'|P|=-2\begin{vmatrix}1&x\\1&3\end{vmatrix}=-2(3-x)',
        r'-2(3-x)=|A|^{3-1}=4^2',r'3-x=-8,\quad x=3+8=11')]}
    u,v=[[1,-1],[0,1]],[[1,0],[0,2]]
    extra['ex1.8-q9']={1:[
        block("The inverse reverses the order, so the adjoints occur in reverse order too. To disprove the printed order, take two invertible matrices with determinants one and two.",
              "நேர்மாற்றில் வரிசை மாறுவதால் சேர்ப்பு அணிகளின் வரிசையும் மாறும். அச்சிட்ட வரிசை எப்போதும் பொருந்தாது எனக் காட்ட அணிக்கோவைகள் ஒன்று, இரண்டு என உள்ள இரு நேர்மாறு காணத்தக்க அணிகளை எடுத்துக்கொள்க.",
              r'\operatorname{adj}(AB)=|AB|(AB)^{-1}',
              r'=|B|B^{-1}|A|A^{-1}',
              'A='+matrix([[1,1],[0,1]]), 'B='+matrix([[2,0],[0,1]])),
        block("For order two, interchange the diagonal entries and negate the other two. Compare the upper right entries of the two products.",
              "இரண்டாம் வரிசையில் முதன்மை மூலைவிட்ட உறுப்புகளை இடமாற்றி மற்ற இரு உறுப்புகளின் குறிகளை மாற்றுக. இரு பெருக்கற்பலன்களின் மேல் வலது உறுப்புகளை ஒப்பிடுக.",
              r'U=\operatorname{adj}A='+matrix(u),r'V=\operatorname{adj}B='+matrix(v)),
        multiply('UV',u,v),multiply('VU',v,u)]}
    extra['ex1.8-q19']={1:[block(
        "For positive x and y, write the logarithms as two unknowns. Cramer's rule needs a nonzero coefficient determinant. Replacing the first column by the constants gives the numerator for u and replacing the second gives the numerator for v.",
        "x, y நேர்மமானால் அவற்றின் இயல் மடக்கைகளை இரு மாறிகளாகக் கொள்க. கிராமர் விதிக்குக் கெழு அணிக்கோவை பூச்சியமற்று இருக்க வேண்டும். மாறிலிகளை முதல் நிரலுக்குப் பதிலிட்டால் u-க்கான தொகுதியும் இரண்டாம் நிரலுக்குப் பதிலிட்டால் v-க்கான தொகுதியும் கிடைக்கும்.",
        r'u=\ln x,\quad v=\ln y',r'au+bv=m,\quad cu+dv=n',
        r'\Delta_3=ad-bc\ne0',r'\Delta_1=md-bn,\quad\Delta_2=an-mc',
        r'u=\frac{md-bn}{ad-bc},\quad v=\frac{an-mc}{ad-bc}')]}
    extra['ex1.8-q22']={1:[block(
        "An invertible coefficient matrix would give only the zero solution. For a nonzero solution its determinant must vanish. Expand along the first row with alternating signs.",
        "கெழு அணிக்கு நேர்மாறு இருந்தால் பூச்சியத் தீர்வு மட்டுமே கிடைக்கும். பூச்சியமற்ற தீர்வுக்கு அதன் அணிக்கோவை பூச்சியமாக வேண்டும். முதல் நிரை வழியாக மாறி வரும் குறிகளுடன் விரிக்க.",
        r's=\sin\theta,\quad c=\cos\theta',
        r'\det A=\begin{vmatrix}1&s&-c\\c&-1&1\\s&1&-1\end{vmatrix}',
        r'=1(-1)^{1+1}\begin{vmatrix}-1&1\\1&-1\end{vmatrix}',
        r'{}+s(-1)^{1+2}\begin{vmatrix}c&1\\s&-1\end{vmatrix}',
        r'{}+(-c)(-1)^{1+3}\begin{vmatrix}c&-1\\s&1\end{vmatrix}',
        r'=1(1-1)-s(-c-s)-c(c+s)',r'=s(c+s)-c(c+s)=(s-c)(s+c)',
        r'\sin^2\theta-\cos^2\theta=-\cos(2\theta)',
        r'0\le2\theta\le2\pi,\quad 2\theta=\frac\pi2,\frac{3\pi}2')]}
    extra['ex1.7-q1-i']={2:[block(
        "Multiply the first reduced equation by three and the second by two. Adding cancels y. Use the first equation again to recover y.",
        "சுருக்கிய முதல் சமன்பாட்டை மூன்றாலும் இரண்டாவதை இரண்டாலும் பெருக்குக. கூட்டினால் y நீங்கும். முதல் சமன்பாட்டில் மீண்டும் பதிலிட்டு y காண்க.",
        r'9x+6y=-21t,\quad 8x-6y=4t',
        r'17x=-17t\ \Longrightarrow\ x=-t',r'2y=-7t-3(-t)=-4t,\quad y=-2t')]}
    extra['ex1.4-q1-iii'] = cramer_steps([[3,3,-1],[2,-1,2],[4,3,2]], [11,9,25], 'xyz')
    extra['ex1.4-q1-iv'] = cramer_steps([[3,-4,-2],[1,2,1],[2,-5,-4]], [1,2,-1], 'XYZ')
    extra['ex1.4-q5'] = cramer_steps([[2,3,2],[2,2,4],[5,4,2]], [150,200,250], 'xyz')
    extra['example-1.6']={2:[dict(block(
        "For a square matrix of order three, the determinant of its adjoint is the square of its determinant. Both roots are nonzero, so the inverse exists. Negating the matrix leaves each order-two minor unchanged, so the adjoint cannot determine the sign.",
        "மூன்றாம் வரிசைச் சதுர அணியின் சேர்ப்பு அணிக்கோவை, மூல அணிக்கோவையின் வர்க்கம். இரு மூலங்களும் பூச்சியமற்றவை என்பதால் நேர்மாறு உண்டு. அணியின் எல்லா உறுப்புகளின் குறிகளையும் மாற்றினாலும் இரண்டாம் வரிசைச் சிற்றணிக்கோவைகள் மாறா. எனவே சேர்ப்பு அணியால் குறியைத் தீர்மானிக்க இயலாது.",
        r'|A|^{3-1}=|\operatorname{adj}A|=9',
        r'|A|=\pm3\ne0',r'A^{-1}=\frac{\operatorname{adj}A}{|A|}',
        r'A^{-1}=\pm\dfrac{1}{\sqrt{|\operatorname{adj} A|}}\operatorname{adj} A',
        r'A^{-1}=\pm\dfrac1{\sqrt{9}}'+matrix([[-1,2,2],[1,1,2],[2,2,1]]),
        r'=\pm\dfrac13'+matrix([[-1,2,2],[1,1,2],[2,2,1]])),replaceCount=1)]}
    a,b = [[0,-3],[1,4]],[[-2,-3],[0,-1]]
    extra['example-1.9']={
        1:[multiply('AB',a,b),*inverse('(AB)',[[0,3],[-2,-7]])],
        2:[*inverse('A',a),*inverse('B',b),
           multiply(r'B^{-1}A^{-1}',[[-1,3],[0,-2]],[[4,3],[-1,0]],r'\frac16')]}
    a = [[4,3],[2,5]]
    zero = matrix([[0,0],[0,0]])
    identity = matrix([[1,0],[0,1]])
    extra['example-1.10']={
        1:[multiply('A^2',a,a),
           dict(block(
               "Substitute all four matrices. Multiply each entry by its scalar, then add in the same position. The identity contributes y only on the diagonal.",
               "நான்கு அணிகளையும் பிரதியிடுக. ஒவ்வோர் உறுப்பையும் உரிய எண்ணளவால் பெருக்கி, ஒரே இடத்திலுள்ள உறுப்புகளைக் கூட்டுக. சமனி அணியால் முதன்மை மூலைவிட்டத்தில் மட்டும் y சேரும்.",
               'A^2+xA+yI_2=O_2',
               matrix([[22,27],[18,31]])+'+x'+matrix(a)+'+y'+identity+'='+zero,
               matrix([['22+4x+y','27+3x'],['18+2x','31+5x+y']])+'='+zero),at=0,replaceCount=1)],
        2:[block(
            "Both off-diagonal equations contain only «x».",
            "மூலைவிட்டத்திற்கு வெளியிலுள்ள இரு சமன்பாடுகளிலும் «x» மட்டுமே உள்ளது.",
            '22+4x+y=0','27+3x=0','18+2x=0','31+5x+y=0'),
           block("Solve the upper right equation. Check the value of «x» in the lower left equation.",
                 "மேல் வலது சமன்பாட்டைத் தீர்க்க. கீழ் இடது சமன்பாட்டில் «x» மதிப்பைச் சரிபார்க்க.",
                 r'3x=-27\implies x=\frac{-27}{3}=-9', '18+2(-9)=18-18=0'),
           block("Substitute «x=-9» in the upper left equation.",
                 "மேல் இடது சமன்பாட்டில் «x=-9» எனப் பிரதியிடுக.",
                 r'\begin{aligned}22+4x+y&=0\\22+4(-9)+y&=0\\22-36+y&=0\\-14+y&=0\\y&=14\end{aligned}'),
           block("Check «x=-9» and «y=14» in the last equation, then substitute them in the matrix equation.",
                 "கடைசிச் சமன்பாட்டில் «x=-9», «y=14» ஆகியவற்றைச் சரிபார்த்து, அணிச் சமன்பாட்டில் பிரதியிடுக.",
                 '31+5(-9)+14=31-45+14=0',r'x=-9,\quad y=14')],
        3:[block(
            "The determinant is nonzero, so the inverse exists. Multiply the equation on the right by the inverse and use associativity.",
            "அணிக்கோவை பூச்சியமல்ல என்பதால் நேர்மாறு உண்டு. சமன்பாட்டை வலப்புறம் நேர்மாறு அணியால் பெருக்கிச் சேர்ப்புப் பண்பைப் பயன்படுத்துக.",
            r'|A|=4(5)-3(2)=14\ne0',
            r'(A^2-9A+14I_2)A^{-1}=O_2',
            r'A^2A^{-1}=A(AA^{-1})=AI_2=A',
            r'A-9I_2+14A^{-1}=O_2',
            r'14A^{-1}=9I_2-A',
            '=9'+identity+'-'+matrix(a))]}
    extra['example-1.16']={
        1:[block("In echelon form each nonzero row has a different leading column. Count these rows to get the rank. Here all three diagonal entries are nonzero.",
                 "ஏறுபடி வடிவில் ஒவ்வொரு பூச்சியமற்ற நிரையின் முன்னுறுப்பும் வெவ்வேறு நிரலில் இருக்கும். இந்நிரைகளின் எண்ணிக்கையே அணித்தரம். இங்கு மூன்று மூலைவிட்ட உறுப்புகளும் பூச்சியமற்றவை.",
                 r'|A|=2\cdot3\cdot1=6\ne0')],
        2:[block("The last row is zero. The first two columns give a nonzero minor in the two remaining rows.",
                 "கடைசி நிரை பூச்சிய நிரை. எஞ்சிய இரு நிரைகளின் முதல் இரு நிரல்களால் பூச்சியமற்ற சிற்றணிக்கோவை கிடைக்கிறது.",
                 r'\begin{vmatrix}-2&2\\0&5\end{vmatrix}=(-2)5-2(0)=-10')],
        3:[block("The last two rows vanish. The leading entries in columns one and two give a nonzero minor.",
                 "கடைசி இரு நிரைகளும் பூச்சிய நிரைகள். முதல் இரு நிரல்களின் முன்னுறுப்புகளைக் கொண்டு பூச்சியமற்ற சிற்றணிக்கோவை கிடைக்கிறது.",
                 r'\begin{vmatrix}6&0\\0&2\end{vmatrix}=6(2)-0(0)=12')]}
    for order in (2,3):
        extra[f'example-1.{18+order}']={1:[block(
            "Perform the same row operations on both halves. If their combined effect is E, the left half becomes the identity and the right half becomes E. Thus E is the inverse of the square matrix.",
            "இரு பகுதிகளிலும் ஒரே நிரைச் செயல்களைச் செய்க. இச்செயல்களின் கூட்டு விளைவை E என்க. இடப்பகுதி சமனி அணியாகும்போது வலப்பகுதி E ஆகும். எனவே E என்பது இச்சதுர அணியின் நேர்மாறு.",
            rf'[A\mid I_{order}]\longrightarrow [EA\mid EI_{order}]',
            rf'EA=I_{order}\ \Longrightarrow\ E=A^{{-1}}')]}
    extra['example-1.22']={2:[
        *inverse('A',[[5,2],[3,2]]),
        multiply('X',[[2,-2],[-3,5]],[[3],[5]],r'\frac14')]}
    extra['example-1.23']={2:[
        *inverse('A',[[2,3,3],[1,-2,1],[3,-1,-2]]),
        multiply('X',[[5,3,9],[5,-13,1],[5,11,-7]],[[5],[-4],[3]],r'\frac1{40}')]}
    for key, stage, coefficients, rhs in (
        ('example-1.25',1,[[1,-1,0],[2,3,4],[0,1,2]],[3,17,7]),
        ('example-1.26',2,[[100,10,1],[400,20,1],[1600,40,1]],[8,16,22]),
    ):
        work = cramer_steps(coefficients,rhs,'123',['x_1','x_2','x_3'] if stage == 1 else 'abc')
        extra[key] = {stage: [block(
            "Keep the coefficient columns in the order of the unknowns. For each numerator replace just the corresponding column by the constants.",
            "மாறிகளின் வரிசையிலேயே கெழு நிரல்களை அமைக்க. ஒவ்வொரு தொகுதிக்கும் அதற்குரிய நிரலை மட்டும் மாறிலிகளால் மாற்றுக.",
            'B='+matrix([[v] for v in rhs])),
            *(work[i][0] for i in range(1,5))], stage+1: work[5]}
        extra[key][stage][-1]['replaceCount'] = 1
        ratios = extra[key][stage+1][0]
        ratios['replaceCount'] = 1
    extra['example-1.26'][3].extend([
        dict(block("Substitute the coefficients into the path equation. Evaluate the height in metres at the boundary.",
                   "பாதையின் சமன்பாட்டில் கெழுக்களைப் பிரதியிடுக. எல்லைக்கோட்டில் உயரத்தை மீட்டரில் கணக்கிடுக.",
                   r'y=ax^2+bx+c',r'y=-\frac1{60}x^2+\frac{13}{10}x-\frac{10}{3}',
                   r'y(70)=-\frac{70^2}{60}+\frac{13}{10}(70)-\frac{10}{3}',
                   r'=-\frac{4900}{60}+91-\frac{10}{3}',r'=\frac{-245+273-10}{3}=6\,\mathrm{m}'),at=1),
        dict(block("Under the stated assumptions the ball passes six metres above the boundary, beyond the fielder’s reach. The six runs give Chennai Super Kings the win.",
                   "வினாவின் நிபந்தனைகளின்படி பந்து எல்லைக்கோட்டிற்கு ஆறு மீட்டர் மேலே செல்கிறது. களத்தடுப்பாளரால் அதைப் பிடிக்க இயலாது. ஆறு ஓட்டங்கள் பெற்று சென்னை சூப்பர் கிங்ஸ் அணி வெற்றி பெறுகிறது.",r'6\,\mathrm{m}>0'),at=1)])
    from edition2025.guru_complex import additions
    from edition2025 import ch1_equations
    from edition2025.neon_ch1 import extend
    ch1_equations.extend(extra)
    extend(extra)
    from edition2025 import ch1_supplement
    ch1_supplement.extend(extra)
    from edition2025.ch1_review import reconcile
    reconcile(extra)
    return {prefix+key: value for key,value in extra.items()} | additions()
