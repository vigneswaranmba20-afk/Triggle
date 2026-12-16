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
    extra['example-1.1'][3] = [dict(multiply('Av',[[8,-6,2],[-6,7,-4],[2,-4,3]],[[1],[2],[2]]),replaceCount=1)]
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
    extra['ex1.8-q17'][1][-1].update(at=1,replaceCount=1)
    extra['ex1.8-q24'][1][-1]['replaceCount'] = 2
    extra['ex1.8-q7'][1][-1]['replaceCount'] = 2
    extra['ex1.1-q11'][1][-1]['replaceCount'] = 3
