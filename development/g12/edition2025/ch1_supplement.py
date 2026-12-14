"""Chapter 1 only. Additional work at the point of use in Detailed Mode."""
from content import block, matrix
from edition2025.guru import expansion, multiply, shortcut


def determinant(rows, label=r'\det A'):
    return block(
        "Expand along row one. For each entry delete row one and its column. Multiply the remaining determinant by the entry and its sign.",
        "முதல் நிரை வழியே விரிக்க. ஒவ்வோர் உறுப்புக்கும் முதல் நிரையையும் அதன் நிரலையும் நீக்குக. எஞ்சிய அணிக்கோவையை அந்த உறுப்பாலும் உரிய குறியாலும் பெருக்குக.",
        *expansion(rows,label)[0])


def bound(n=3):
    return block(
        "The rank cannot exceed the smaller dimension. Test order three first.",
        "நிரை, நிரல் எண்ணிக்கைகளில் சிறியதைத் தரம் மிகாது. முதலில் மூன்றாம் வரிசையைச் சோதிக்க.",
        rf'\rho(A)\le\min(m,n)=\min(3,{n})=3')


def column(values):
    return matrix([[v] for v in values])


def product_system(a, b, d, constants, equations):
    return [
        block("Divide both products by the same nonzero number. Each scaled matrix is a two-sided inverse of the other matrix.",
              "இரு பெருக்கற்பலன்களையும் ஒரே பூச்சியமற்ற எண்ணால் வகுக்க. ஒவ்வொரு அணிக்கும் மற்ற அணியின் எண்ணளவு மடங்கு இருபுற நேர்மாறாகும்.",
              rf'AB=BA={d}I_3',
              rf'(A/{d})B=B(A/{d})=I_3',
              rf'A(B/{d})=(B/{d})A=I_3',
              rf'A^{{-1}}=B/{d}',rf'B^{{-1}}=A/{d}=\dfrac1{d}'+matrix(a)),
        block("Keep the order x, y, z. The coefficients form B. The right sides form C.",
              "x, y, z வரிசையைப் பின்பற்றுக. கெழுக்கள் B அணியையும் வலப்பக்க மதிப்புகள் C நிரலையும் தருகின்றன.",
              *equations, 'X='+column('xyz'), 'C='+column(constants),
              matrix(b)+column('xyz')+'='+column(constants), 'BX=C'),
        block("Multiply on the left by the inverse of B.",
              "இடப்புறம் B இன் நேர்மாறால் பெருக்குக.",
              r'B^{-1}(BX)=B^{-1}C',r'I_3X=B^{-1}C',r'X=B^{-1}C')]


def extend(extra):
    def before(key, stage, *notes):
        extra.setdefault(key,{}).setdefault(stage,[])[0:0] = notes

    for key in ('ex1.1-q11','ex1.8-q14'):
        before(key,1,shortcut())

    extra['ex1.8-q9'][1][1]['math'].insert(0,shortcut()['math'][0])

    for n,rows in (
            (1,[[8,-6,2],[-6,7,-4],[2,-4,3]]),
            (3,[[2,-1,3],[-5,3,1],[-3,2,3]]),
            (5,[[7,7,-7],[-1,11,7],[11,5,7]]),
            (6,[[-1,2,2],[1,1,2],[2,2,1]]),
            (19,[[3,1,4],[2,0,-1],[5,2,1]])):
        before(f'example-1.{n}',1,determinant(rows,r'\det(\operatorname{adj}A)' if n in (5,6) else r'\det A'))

    before('example-1.15',1,bound(),determinant([[3,2,5],[1,1,2],[3,3,6]]))
    before('example-1.15',2,bound(4))
    extra['example-1.15'][2].append(block(
        "The row relation holds for every choice of three columns, so all four third-order minors vanish. Now test order two.",
        "எந்த மூன்று நிரல்களைத் தேர்ந்தாலும் நிரைகளின் தொடர்பு மாறாது. எனவே நான்கு மூன்றாம் வரிசைச் சிற்றணிக்கோவைகளும் பூச்சியம். இனி இரண்டாம் வரிசையைச் சோதிக்க.",
        r'R_3-3R_1-2R_2=0\implies\rho(A)\le2'))
    before('ex1.2-q1-iv',2,dict(determinant([[1,-2,3],[2,4,-6],[5,1,-1]],r'\det M'),
                                at=1,replaceCount=2))
    before('ex1.2-q1-v',2,dict(block(
        "Column one of M has entries 0, 0, 8. Only the 8 in row three contributes. Delete row three and column one. The even exponent gives a positive sign.",
        "M இன் முதல் நிரலில் 0, 0, 8 உள்ளன. மூன்றாம் நிரையின் 8 மட்டும் பங்களிக்கிறது. மூன்றாம் நிரையையும் முதல் நிரலையும் நீக்குக. அடுக்கு இரட்டைப்படை என்பதால் குறி நேர்மம்.",
        r'm_{31}=8,\quad(-1)^{3+1}=(-1)^4=1',
        r'\det M=8(-1)^{3+1}\begin{vmatrix}1&1\\2&3\end{vmatrix}',
        r'=8(1)(1\cdot3-1\cdot2)',r'=8(3-2)=8\ne0'),at=1,replaceCount=2))

    before('ex1.7-q1-i',1,bound(),dict(block(
        "The row relation makes the only third-order minor zero. Use the first two rows and columns.",
        "நிரைகளின் தொடர்பால் ஒரே மூன்றாம் வரிசைச் சிற்றணிக்கோவை பூச்சியமாகிறது. முதல் இரு நிரைகள் மற்றும் நிரல்களைப் பயன்படுத்துக.",
        r'\det A=0,\quad\rho(A)\le2',r'3(-3)-2(4)=-9-8=-17'),at=2))
    extra['ex1.7-q1-ii'] = {1: [bound(),determinant([[2,3,-1],[1,-1,-2],[3,1,3]])]}
    for part in ('i','ii'):
        before('ex1.7-q2-'+part,1,bound())
    before('ex1.8-q25',1,dict(block(
        "Only the first entry of row one survives. Delete its row and column.",
        "முதல் நிரையில் முதல் உறுப்பு மட்டுமே பூச்சியமற்றது. அதன் நிரையையும் நிரலையும் நீக்குக.",
        matrix([[1,0,0],[2,-3,4],[0,-1,1]]),
        r'\det A=1(-1)^{1+1}\begin{vmatrix}-3&4\\-1&1\end{vmatrix}'),at=1))
    before('example-1.40',2,block(
        "After removing the three nonzero column factors, expand along row one. Delete each entry’s row and column and include its sign.",
        "மூன்று பூச்சியமற்ற நிரல் காரணிகளை வெளியே எடுத்த பின் முதல் நிரை வழியே விரிக்க. ஒவ்வோர் உறுப்பின் நிரை, நிரலை நீக்கி உரிய குறியைப் பயன்படுத்துக.",
        r'C_{11}=(-1)^{1+1}\begin{vmatrix}1&0\\0&1\end{vmatrix}=1',
        r'C_{12}=(-1)^{1+2}\begin{vmatrix}-1&0\\-1&1\end{vmatrix}=-(-1)=1',
        r'C_{13}=(-1)^{1+3}\begin{vmatrix}-1&1\\-1&0\end{vmatrix}=1',
        r'\frac p{p-a}C_{11}+\frac b{q-b}C_{12}+\frac c{r-c}C_{13}=0'))

    for part in ('1-i','1-ii','1-iii','1-iv','3','4','5'):
        name = 'ex1.3-q'+part
        last = 3 if part in ('1-i','1-ii') else 4
        # The worked adjoint and product replace their compact counterparts.
        extra[name][last-1][-1]['replaceCount'] = 3 if last == 3 else 2
        extra[name][last][0]['replaceCount'] = 1
        before(name,last,isolate())
    for n,rows,names,b in (
            (22,[[5,2],[3,2]],'xy',[3,5]),
            (23,[[2,3,3],[1,-2,1],[3,-1,-2]],['x_1','x_2','x_3'],[5,-4,3])):
        key = f'example-1.{n}'
        before(key,1,block(
            "Read one equation per row, in the given variable order.",
            "கொடுத்த மாறிகளின் வரிசையில் ஒவ்வொரு சமன்பாட்டையும் ஒரு நிரையாக எழுதுக.",
            matrix(rows)+column(names)+'='+column(b),'AX=B'))
        extra[key][2].insert(-1,isolate())
    system = product_system([[-5,1,3],[7,1,-5],[1,-1,1]],[[1,1,2],[3,2,1],[2,1,3]],
                            4,[1,7,2],['x+y+2z=1','3x+2y+z=7','2x+y+3z=2'])
    system[-1]['replaceCount'] = 3
    before('ex1.3-q2',3,*system)
    extra['ex1.3-q2'][4][0]['replaceCount'] = 1
    a,b = [[-4,4,4],[-7,1,3],[5,-3,-1]],[[1,-1,1],[1,-2,-2],[2,1,3]]
    before('example-1.24',2,*product_system(a,b,8,[4,9,1],['x-y+z=4','x-2y-2z=9','2x+y+3z=1']),
           multiply('X',a,[[4],[9],[1]],r'\dfrac18'))
    for key,offset in (('1-iii',0),('1-iv',5),('5',3)):
        for stage in range(1,5):
            extra['ex1.4-q'+key][stage][0].update(at=offset if stage==1 else 0,replaceCount=2)
    before('ex1.4-q3',1,dict(block(
        "Multiply both sides of the acid equation by four, the least common multiple of two and four.",
        "அமில அளவுச் சமன்பாட்டின் இருபுறங்களையும் 2, 4 இன் மீச்சிறு பொது மடங்கான 4 ஆல் பெருக்குக.",
        r'4\left(\frac x2+\frac y4\right)=4(4)'),at=3))


def isolate():
    return block(
        "Left multiplication by the inverse turns the coefficient matrix into the identity.",
        "கெழு அணியின் நேர்மாறால் இடப்புறம் பெருக்கினால் அலகணி கிடைக்கும்.",
        'A^{-1}(AX)=A^{-1}B',r'(A^{-1}A)X=IX=X',r'X=A^{-1}B')
