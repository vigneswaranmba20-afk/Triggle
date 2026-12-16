"""Grade 12 Chapter 1 Detailed Mode. Exam stages and child IDs remain canonical."""
from content import block, matrix
from edition2025.ch1_homogeneous import METHODS
from edition2025.guru import determinant_grid as det, multiply


def rank_case(condition, a, b, *work, homogeneous=False):
    column = 'O' if homogeneous else 'B'
    augmented = rf'\rho([A\mid {column}])'
    ranks = rf'\rho(A)={a},\quad{augmented}={b}'
    if a != b:
        comparison = rf'\rho(A)\ne{augmented}'
        en, ta = "The system is inconsistent and has no solution.", "தொகுப்பு ஒருங்கமைவற்றது. தீர்வு இல்லை."
    elif a == 3:
        comparison = rf'\rho(A)={augmented}=3=n'
        en, ta = "The system is consistent and has a unique solution.", "தொகுப்பு ஒருங்கமைவுடையது. ஒரே ஒரு தீர்வு உண்டு."
        if homogeneous:
            en += " It is homogeneous, so this is the trivial solution «x=y=z=0»."
            ta += " சமப்படித்தான தொகுப்பு என்பதால் இது வெளிப்படைத் தீர்வு «x=y=z=0»."
    else:
        comparison = rf'\rho(A)={augmented}={a}<n=3'
        en, ta = "The system is consistent and has infinitely many solutions.", "தொகுப்பு ஒருங்கமைவுடையது. எண்ணிக்கையற்ற தீர்வுகள் உண்டு."
        if homogeneous:
            en += " These include non-trivial solutions."
            ta += " வெளிப்படையற்ற தீர்வுகளும் உண்டு."
    return block(en,ta,condition,*work,ranks,comparison)


def parameter_cases(value):
    return [rank_case(rf'\lambda={value},\quad\mu\ne9',2,3),
            rank_case(rf'\lambda\ne{value},\quad\mu\in\mathbb R',3,3),
            rank_case(rf'\lambda={value},\quad\mu=9',2,2)]


def presentation(q):
    key = q['id'].removeprefix('g12-ch1-')
    if key in ('example-1.10','example-1.12','example-1.24','example-1.31','example-1.36'):
        # Keep the complete inverse or parameter domain on its own line.
        boundary = r',\; ' if key in ('example-1.31','example-1.36') else r',\quad '
        values, conclusion = q['answer']['math'][0].rsplit(boundary,1)
        q['detailAnswer'] = dict(q['answer'],math=[values,conclusion])
    if key in METHODS:
        q['echelonMethod'] = METHODS[key]()
    if key == 'ex1.7-q1-i':
        # Keep the reference RREF trace in deep, separate from the minor proof.
        q['detailWhy'] = block("A nonzero minor of order two and a dependent third row give rank two. One variable is free.",
                               "இரண்டாம் வரிசைச் சிற்றணிக்கோவை பூச்சியமற்றது. மூன்றாம் நிரை சார்புடையது. எனவே தரம் இரண்டு. ஒரு கட்டற்ற மாறி உண்டு.")
    parent = key.rsplit('-',1)[0]
    if parent in ('ex1.6-q2','ex1.6-q3','ex1.7-q2'):
        q['caseParent'] = 'g12-ch1-'+parent
        if parent == 'ex1.6-q2':
            from edition2025.ch1_equations import rank_steps
            # The verified child reduction clears the duplicated contradiction.
            clear = rank_steps('g12-ch1-ex1.6-q2-i')[2]['math'][1:4]
            q['rankCases'] = [rank_case('k=1',1,2,*clear),
                              rank_case(r'k\ne1,\quad k\ne-2',3,3),
                              rank_case('k=-2',2,2)]
        elif parent == 'ex1.6-q3':
            q['rankCases'] = parameter_cases(5)
        else:
            q['rankCases'] = [
                rank_case(r'\lambda\ne8',3,3,homogeneous=True),
                rank_case(r'\lambda=8',2,2,r'\begin{vmatrix}1&1\\4&3\end{vmatrix}=3-4=-1\ne0',homogeneous=True)]
            q['detailPlan'] = block("Find when the determinant vanishes. At that value use a smaller minor to determine the rank.",
                                    "அணிக்கோவை எப்போது பூச்சியமாகும் எனக் காண்க. அம்மதிப்பில் சிற்றணிக்கோவையைக் கொண்டு தரம் காண்க.")
            q['detailWhy'] = block("Zero always solves a homogeneous system. Part (i) asks when it is unique. A free variable in part (ii) permits nonzero solutions.",
                                   "சமப்படித்தான தொகுப்பிற்கு வெளிப்படைத் தீர்வு எப்போதும் உண்டு. (i) இல் அது மட்டுமே தீர்வாகும் நிலை காணப்படுகிறது. (ii) இல் கட்டற்ற மாறி உள்ளதால் வெளிப்படையற்ற தீர்வுகளும் உண்டு.")
            q['detailCheck'] = block("At eight the first two rows are independent but the determinant is zero. Otherwise there are three pivots.",
                                     "எட்டில் முதல் இரு நிரைகள் சார்பற்றவை. அணிக்கோவை பூச்சியம். மற்ற மதிப்புகளில் மூன்று முன்னணி உறுப்புகள் உண்டு.")
    elif key == 'example-1.34':
        q['rankCases'] = parameter_cases(7)
    elif key in ('example-1.35','example-1.37','ex1.7-q1-ii'):
        q['detailWhy'] = block("Adjoining a zero column leaves the rank unchanged. All three unknowns have pivots, so there is no free variable.",
                               "பூச்சிய நிரலை இணைப்பதால் தரம் மாறாது. மூன்று மாறிகளுக்கும் முன்னணி உறுப்புகள் உள்ளதால் கட்டற்ற மாறி இல்லை.")
        q['detailCheck'] = block("With the zero vector every left side is zero, matching every right side.",
                                 "பூச்சிய நிரல் அணியைப் பிரதியிட்டால் ஒவ்வொரு சமன்பாட்டின் இருபுறமும் பூச்சியமாகும்.")
    elif key in ('ex1.2-q3-ii', 'ex1.2-q3-iii'):
        # The complete reversible row operations already appear in the working.
        q['detailWhy'] = block(
            "Each row operation is reversible. If their combined effect is «E», the left block becomes «EA=I» and the right block becomes «EI=E». Thus the right block is the inverse.",
            "ஒவ்வொரு நிரைச் செயலையும் மாற்றிச் செய்யலாம். அவற்றின் மொத்த விளைவு «E» எனில் இடப்புறம் «EA=I», வலப்புறம் «EI=E» கிடைக்கும். எனவே வலப்புற அணி நேர்மாறு அணியாகும்.")
    elif key == 'ex1.1-q11':
        q['detailWhy'] = block(
            r"Since «\cos x\ne0», dividing the double-angle identities by «\cos^2 x» gives the two ratios used in the product. The opposite signs of the off-diagonal entries give the rotation through «2x».",
            r"«\cos x\ne0» என்பதால் இரட்டைக் கோண முற்றொருமைகளை «\cos^2 x» ஆல் வகுக்கும்போது பெருக்கற்பலனில் பயன்படுத்திய இரு விகிதங்களும் கிடைக்கும். மூலைவிட்டத்திற்கு வெளியே எதிரெதிர்க் குறிகளுடன் உள்ள உறுப்புகள் «2x» கோணச் சுழற்சியைத் தருகின்றன.")
    elif key == 'example-1.1':
        q['detailPlan'] = block("Find the determinant and adjoint. Evaluate both products and the scalar multiple of the identity separately.",
                                "அணிக்கோவையின் மதிப்பையும் சேர்ப்பு அணியையும் காண்க. இரு பெருக்கற்பலன்களையும் அலகணியின் எண்ணளவு மடங்கையும் தனித்தனியே கணக்கிடுக.")
        q['detailWhy'] = block("All three calculations give the same zero matrix. The equality holds entry by entry.",
                               "மூன்று கணக்குகளிலும் ஒரே பூச்சிய அணி கிடைக்கிறது. ஒத்த உறுப்புகள் அனைத்தும் சமம்.")
        q['detailCheck'] = block("Both products have nine zero entries, as does «|A|I_3». Hence verified.",
                                 "இரு பெருக்கற்பலன்களிலும் «|A|I_3» இலுமுள்ள ஒன்பது உறுப்புகளும் பூச்சியம். எனவே சரிபார்க்கப்பட்டது.")
    elif key == 'example-1.2':
        q['detailWhy'] = block(
            "The diagonal entries of the product equal the determinant before division. The off-diagonal terms cancel. Division by the nonzero determinant gives the identity.",
            "வகுக்கும் முன் பெருக்கற்பலனின் மூலைவிட்ட உறுப்புகள் அணிக்கோவைக்குச் சமம். மற்ற உறுப்புகள் பூச்சியம். பூச்சியமற்ற அணிக்கோவையால் வகுத்தால் அலகணி கிடைக்கும்.")
    elif key == 'example-1.3':
        q['detailWhy'] = block("The product of a square matrix and its adjoint is its determinant times the identity. Dividing by this nonzero determinant gives the inverse.",
                               "சதுர அணியையும் அதன் சேர்ப்பு அணியையும் பெருக்கினால் அணிக்கோவையின் மதிப்பால் பெருக்கப்பட்ட அலகணி கிடைக்கும். பூச்சியமற்ற அணிக்கோவையால் வகுத்தால் நேர்மாறு கிடைக்கும்.",
                               r'A\operatorname{adj}(A)=|A|I_3')
    elif key in ('example-1.20','example-1.21'):
        q['detailWhy'] = block("The same operations turn the left block into the identity and the right block into the inverse. Check their product.",
                               "அதே நிரைச் செயல்களால் இடப்புறம் அலகணியும் வலப்புறம் நேர்மாறும் கிடைக்கும். பெருக்கிச் சரிபார்க்க.")
    elif key == 'ex1.7-q3':
        q['detailAnswer'] = block("Least positive integer coefficients in the printed order.",
                                  "கொடுத்த வரிசையில் மிகச் சிறிய நேர்ம முழு எண் கெழுக்கள்.",
                                  r'(x_1,x_2,x_3,x_4)=(2,7,6,4)', *q['answer']['math'])
    elif key == 'ex1.8-q1':
        q['detailCheck'] = block("Try an identity matrix of order three. Both sides equal one, so a particular matrix does not fix the order.",
                                 "மூன்றாம் வரிசை அலகணியை எடுத்தால் இருபுறமும் ஒன்று. எனவே ஒரு குறிப்பிட்ட அணியால் மட்டும் வரிசையை முடிவு செய்ய இயலாது.")


def verify_adjoint(extra):
    a = [[8,-6,2],[-6,7,-4],[2,-4,3]]
    adj = [[5,10,10],[10,20,20],[10,20,20]]
    def product(label, left, right, en, ta):
        work = multiply(label,left,right)
        work['math'][0] = label+'='+matrix(left)+r'\times'+matrix(right)
        return dict(work,en=en,ta=ta)
    steps = extra['example-1.1']
    steps[3] = [dict(product(r'A(\operatorname{adj} A)',a,adj,
                             "Multiply each row of the first matrix by each column of the second.",
                             "முதல் அணியின் ஒவ்வொரு நிரையையும் இரண்டாம் அணியின் ஒவ்வொரு நிரலாலும் பெருக்குக."),replaceCount=1)]
    steps[4] = [product(r'(\operatorname{adj} A)A',adj,a,
                        "Now use the rows of the adjoint and the columns of «A».",
                        "இப்போது சேர்ப்பு அணியின் நிரைகளையும் «A» இன் நிரல்களையும் பயன்படுத்துக."),
                dict(block("Independently, substitute «|A|=0» in the third expression.",
                           "மூன்றாவது கோவையில் தனியாக «|A|=0» எனப் பிரதியிடுக.",
                           '|A|I_3=0'+matrix([[1,0,0],[0,1,0],[0,0,1]]),
                           '='+matrix([[0]*3]*3)),replaceCount=2)]


def recover_matrix(extra):
    # Reuse the same evaluated signed minors and transpose as the cofactor grid.
    grid = extra['example-1.5'][2][0]['math']
    cofactor_t, adjoint = (eq.removeprefix('=') for eq in grid[-2:])
    del grid[-2:]
    extra['example-1.5'][2].append(dict(block(
        r"Use the recovery formula for order three. Substitute «|\operatorname{adj} A|=1764» and «\sqrt{1764}=42».",
        r"மூன்றாம் வரிசைக்கான வாய்பாட்டில் «|\operatorname{adj} A|=1764», «\sqrt{1764}=42» எனப் பிரதியிடுக.",
        r'A=\pm\dfrac{1}{\sqrt{|\operatorname{adj} A|}}\operatorname{adj}(\operatorname{adj} A)',
        r'A=\pm\dfrac{1}{\sqrt{1764}}'+cofactor_t,
        r'=\pm\dfrac1{42}'+adjoint,
        r'=\pm'+matrix([[1,-2,3],[2,3,-1],[-3,1,2]])),replaceCount=1))


def align_work(q):
    """Group authored continuation lines within a Detailed Mode block only.

    A leading '=' belongs to the previous display. Separate equations, row
    operations and existing environments retain their original boundaries.
    """
    groups = [*q.get('walkthroughs', []), *q.get('derivations', {}).values()]
    for group in groups:
        for note in group:
            runs = []
            for line in note['math']:
                if runs and line.startswith(('=', '{}+', '{}-')) and '=' in runs[-1][0]:
                    runs[-1].append(line)
                else:
                    runs.append([line])
            note['math'] = [align_run(run) for run in runs]


def align_run(lines):
    first = lines[0]
    chain = (r'\begin{bmatrix}' in first and first.count('=') > 1 and
             r'\quad' not in first and r'\begin{aligned}' not in first)
    if len(lines) == 1 and not chain:
        return first
    # Only simple equality runs, never a system of simultaneous conditions.
    if any(token in ''.join(lines) for token in (r'\begin{aligned}',r'\begin{gathered}',r'\implies',r'\Longrightarrow')):
        if len(lines) != 1:
            raise ValueError(lines)
        return first
    # Determinant expansions may continue an addition on a separate line.
    expression = ''.join((r'\\&\quad ' if part.startswith(('{}+', '{}-')) else '') + part
                         for part in lines)
    lhs, *rhs = expression.split('=')
    return r'\begin{aligned}'+lhs+r'&='+r'\\[6pt]&='.join(rhs)+r'\end{aligned}'


def reconcile(extra):
    """Replace compact equations only where the detailed derivation covers them."""
    for part in ('i','ii'):
        extra['ex1.7-q2-'+part] = {1:[dict(block(
            "Expand along row one using alternating signs.",
            "முதல் நிரை வழியே மாறி மாறிக் குறியிட்டு விரிக்க.",
            r'\det A='+det([[1,1,3],[4,3,r'\lambda'],[2,1,2]]),
            '='+det([[3,r'\lambda'],[1,2]])+'-'+det([[4,r'\lambda'],[2,2]])+'+3'+det([[4,3],[2,1]]),
            r'=(6-\lambda)-(8-2\lambda)+3(4-6)', r'=\lambda-8'),replaceCount=2)]}
    for key in ('example-1.35','example-1.37','ex1.7-q1-ii'):
        note = block("There are three unknowns. The ranks are equal and full, so the solution is unique. This homogeneous system therefore has only the trivial solution.",
                     "மாறிகளின் எண்ணிக்கை மூன்று. இரு தரங்களும் அதற்குச் சமம். எனவே ஒரே தீர்வு உண்டு. சமப்படித்தான தொகுப்பு என்பதால் வெளிப்படைத் தீர்வு மட்டுமே உண்டு.",
                     r'\rho(A)=\rho([A\mid O])=3=n')
        if key.startswith('example'):
            note['math'].append('x=y=z=0')
        else:
            note['replaceCount'] = 1
            extra[key][1][-1]['replaceCount'] = 2
        extra.setdefault(key,{})[2] = [note]

    a, b, c = r'3\lambda-8', r'3\lambda-2', r'3\lambda-11'
    extra['example-1.38'] = {2:[dict(block(
        "Add the rows into the first row. Extract the common factor without cancelling it, since it can be zero.",
        "முதல் நிரையுடன் மற்ற நிரைகளைக் கூட்டுக. பொதுக் காரணி பூச்சியமாகலாம். எனவே அதனை நீக்காமல் வெளியே எடுக்க.",
        r'R_1\leftarrow R_1+R_2+R_3', det([[b,b,b],[3,a,3],[3,3,a]])+'=0',
        f'({b})'+det([[1,1,1],[3,a,3],[3,3,a]])+'=0'),replaceCount=1),
        dict(block("Use the same first row twice. Multiply the diagonal entries of the upper triangular determinant.",
                   "அதே முதல் நிரையை இருமுறையும் பயன்படுத்துக. மேல் முக்கோண அணிக்கோவையின் முதன்மை மூலைவிட்ட உறுப்புகளைப் பெருக்குக.",
                   r'R_2\leftarrow R_2-3R_1,\quad R_3\leftarrow R_3-3R_1',
                   f'({b})'+det([[1,1,1],[0,c,0],[0,0,c]])+'=0',
                   f'({b})(1)({c})({c})=0',r'\lambda=\frac23\quad\lor\quad\lambda=\frac{11}3'),at=1)]}
    p,q,r = r'\frac{p}{p-a}',r'\frac{b}{q-b}',r'\frac{c}{r-c}'
    remaining = det([[p,q,r],[-1,1,0],[-1,0,1]])
    extra['example-1.40'] = {2:[dict(block(
        "Extract one factor from each column. All three factors are nonzero by hypothesis, so divide by their product and expand along row one.",
        "ஒவ்வொரு நிரலிலிருந்தும் ஒரு காரணியை வெளியே எடுக்க. கொடுத்த நிபந்தனையால் மூன்றும் பூச்சியமற்றவை. அவற்றின் பெருக்கற்பலனால் வகுத்து முதல் நிரை வழியே விரிக்க.",
        r'p\ne a,\quad q\ne b,\quad r\ne c', '(p-a)(q-b)(r-c)'+remaining+'=0',remaining+'=0',
        p+det([[1,0],[0,1]])+'-'+q+det([[-1,0],[-1,1]])+'+'+r+det([[-1,1],[-1,0]])+'=0',
        p+'(1)-'+q+'(-1)+'+r+'(1)=0',p+'+'+q+'+'+r+'=0'),replaceCount=1)]}

    for n in (1,3,5,6,19):
        extra[f'example-1.{n}'][1][-1]['replaceCount'] = 1
    for n in (1,3):
        extra[f'example-1.{n}'][2][-1]['replaceCount'] = 1
    extra['example-1.3'][3] = [block("The determinant is nonzero, so the inverse exists.",
                                      "அணிக்கோவை பூச்சியமற்றதால் நேர்மாறு உண்டு.",
                                      r'|A|=-1\ne0',r'A^{-1}=\frac{\operatorname{adj}A}{|A|}')]
    extra['example-1.2'] = {2:[dict(block(
            "Check the proposed inverse by multiplication.",
            "பெருக்கல் மூலம் நேர்மாற்றைச் சரிபார்க்க.",
            r'\begin{aligned}AA^{-1}&=\frac1{ad-bc}\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}'
            r'\\[6pt]&=\frac1{ad-bc}\begin{bmatrix}ad-bc&-ab+ba\\cd-dc&ad-bc\end{bmatrix}'
            r'\\[6pt]&=\frac1{ad-bc}\begin{bmatrix}ad-bc&0\\0&ad-bc\end{bmatrix}\\[6pt]&=I_2\end{aligned}'), at=1)]}
    inverse = extra['example-1.3'][3][0]
    inverse['math'].extend([r'=\frac{1}{-1}'+matrix([[7,9,-10],[12,15,-17],[-1,-1,1]]),
                            '='+matrix([[-7,-9,10],[-12,-15,17],[1,1,-1]])])
    inverse['replaceCount'] = 1
    extra['example-1.15'][1].append(dict(block(
        "The determinant vanishes. A nonzero minor of order two determines the rank.",
        "அணிக்கோவை பூச்சியம். பூச்சியமற்ற இரண்டாம் வரிசைச் சிற்றணிக்கோவை தரத்தை நிர்ணயிக்கிறது.",
        r'\rho(A)<3',r'\begin{vmatrix}3&2\\1&1\end{vmatrix}=3-2=1\ne0',r'\rho(A)=2'),replaceCount=1))
    trig = extra['ex1.1-q11'][2][0]
    trig['math'].append(r'=\dfrac1{1+t^2}\begin{bmatrix}1-t^2&-2t\\2t&1-t^2\end{bmatrix}')
    trig['replaceCount'] = 1
    extra['ex1.1-q11'][3] = [dict(block(
        r"Substitute «t=\tan x» in the product. Divide the double-angle identities by «\cos^2 x».",
        r"பெருக்கற்பலனில் «t=\tan x» எனப் பிரதியிடுக. இரட்டைக் கோண முற்றொருமைகளை «\cos^2 x» ஆல் வகுக்க.",
        r'\dfrac{1-\tan^2 x}{1+\tan^2 x}=\cos 2x',
        r'\dfrac{2\tan x}{1+\tan^2 x}=\sin 2x',
        r'A^T A^{-1}=\begin{bmatrix}\cos 2x&-\sin 2x\\\sin 2x&\cos 2x\end{bmatrix}'),replaceCount=3)]
    verify_adjoint(extra)
    recover_matrix(extra)
    # These expanded products already cover the corresponding compact lines.
    extra['example-1.8'][1][-1]['math'].pop(0)
    del extra['example-1.8'][2][1]
    extra['example-1.8'][2][1]['math'].pop(0)
    extra['example-1.11'][1][0]['replaceCount'] = 1
    rotation = extra['example-1.11'][2][0]
    rotation['math'].extend([r'=\begin{bmatrix}c^2+s^2&cs-sc\\sc-cs&s^2+c^2\end{bmatrix}',
                             '='+matrix([[1,0],[0,1]])+'=I_2'])
    rotation['replaceCount'] = 1
    extra['ex1.8-q2'][1][-1]['replaceCount'] = 3
    extra['ex1.8-q12'][1][-1] = dict(extra['ex1.8-q12'][1][-1], replaceCount=2)
    extra['example-1.10'][3][0]['math'].extend([
        r'A^{-1}=\frac1{14}(9I_2-A)',r'=\frac1{14}'+matrix([[5,-3],[-2,4]])])
    extra['example-1.10'][3][0]['replaceCount'] = 1
    for n in (22,23):
        stages = extra[f'example-1.{n}']
        stages[1].append(dict(stages[2].pop(-4),replaceCount=1))
        stages[2][-1]['replaceCount'] = 1
        stages[2][-1]['math'].append('='+matrix([[-1],[2]] if n==22 else [[1],[2],[-1]]))
    for part in ('1-iii','1-iv','3','4','5'):
        stages = extra['ex1.3-q'+part]
        offset, count = (0,2) if part.startswith('1-') else (4,1)
        stages.setdefault(2,[]).append(dict(stages[3].pop(-2),at=offset,replaceCount=count))
    for stage in (1,2):
        extra['ex1.3-q2'][stage][-1]['replaceCount'] = 3
        extra['example-1.24'][stage][-1]['replaceCount'] = 1
    extra['example-1.24'][2][-1]['math'].append('='+matrix([[3],[-2],[-1]]))
    extra['ex1.3-q2'][4][0].update(replaceCount=2)
    extra['ex1.3-q2'][4][0]['math'].append('='+matrix([[2],[1],[-1]]))

    # Keep the computed product and finish its scalar division once.
    from edition2025.ch1_equations import rank_steps
    for part in ('1-i','1-ii','1-iii','1-iv','3','4','5'):
        key = 'ex1.3-q'+part
        stage = 3 if part in ('1-i','1-ii') else 4
        product = extra[key][stage][1]
        result = rank_steps('g12-ch1-'+key)[stage-1]['math'][1]
        product['math'].append('='+result.rsplit('=',1)[1])
        product['replaceCount'] = 2

    extra['example-1.20'][2] = [dict(multiply('AA^{-1}',[[0,5],[-1,6]],[[6,-5],[1,0]],r'\frac15','=I_2'),at=4)]
    extra['example-1.21'][2] = [dict(multiply('AA^{-1}',[[2,1,1],[3,2,1],[2,1,2]],[[3,-1,-1],[-4,2,1],[-1,0,1]],result='=I_3'),at=4)]
    for key in ('example-1.8','example-1.9'):
        for stage in (1,2):
            extra[key][stage][-1]['replaceCount'] = 1
    extra['ex1.8-q10'][1][-1]['replaceCount'] = 3
    extra['ex1.8-q17'][1][-1].update(replaceCount=2)
    extra['ex1.8-q24'][1][-1]['replaceCount'] = 2
    extra['ex1.8-q7'][1][-1]['replaceCount'] = 2
    extra['ex1.1-q11'][1][-1]['replaceCount'] = 3
