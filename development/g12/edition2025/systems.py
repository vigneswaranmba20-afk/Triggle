"""Printed exercises 1.5–1.7; positive chemistry coefficients follow source order."""
from content import block, item, matrix, number, textbook_item, textbook_source
from trace_exact_rows import reduced_rows

EX15 = textbook_source("g12-ch1-ex1-5-2025.json")
EX16 = textbook_source("g12-ch1-ex1-6-2025.json")
EX17 = textbook_source("g12-ch1-ex1-7-2025.json")

SYSTEMS = [
(5,'1-i',[[2,-2,3,2],[1,2,-1,3],[3,-1,2,1]],r'(x,y,z)=(-1,4,4)'),
(5,'1-ii',[[2,4,6,22],[3,8,5,27],[-1,1,2,2]],r'(x,y,z)=(3,1,2)'),
(5,'2',[[9,-3,1,21],[25,5,1,61],[1,1,1,9]],r'(a,b,c)=(2,1,6)'),
(5,'3',[[1,1,1,65000],[6,8,9,480000],[0,-8,9,60000]],r'(x,y,z)=(30000,15000,20000)'),
(5,'4',[[36,-6,1,8],[4,-2,1,-12],[9,3,1,8]],r'\begin{gathered}(a,b,c)=(1,3,-10)\\y(7)=49+21-10=60\end{gathered}'),
(6,'1-i',[[1,-1,2,2],[2,1,4,7],[4,-1,1,4]],r'(x,y,z)=(1,1,1)'),
(6,'1-ii',[[3,1,1,2],[1,-3,2,1],[7,-1,4,5]],r'\begin{gathered}(x,y,z)=\left(\frac{7-5t}{10},\frac{5t-1}{10},t\right)\\t\in\mathbb R\end{gathered}'),
(6,'1-iii',[[2,2,1,5],[1,-1,1,1],[3,1,2,4]],r'0=1'),
(6,'1-iv',[[2,-1,1,2],[6,-3,3,6],[4,-2,2,4]],r'\begin{gathered}(x,y,z)=\left(\frac{2+s-t}{2},s,t\right)\\s,t\in\mathbb R\end{gathered}'),
(7,'1-i',[[3,2,7,0],[4,-3,-2,0],[5,9,23,0]],r'(x,y,z)=(-t,-2t,t),\ t\in\mathbb R'),
(7,'1-ii',[[2,3,-1,0],[1,-1,-2,0],[3,1,3,0]],r'(x,y,z)=(0,0,0)'),
(7,'3',[[2,0,0,-1,0],[6,0,-2,0,0],[0,2,-1,-2,0]],r'2\mathrm{C_2H_6}+7\mathrm{O_2}\longrightarrow6\mathrm{H_2O}+4\mathrm{CO_2}')]
PAGES={5:(37,41),6:(42,47),7:(47,53)}
TEXT={
(5,'2'):("A quadratic ax² + bx + c leaves remainders 21, 61 and 9 on division by x + 3, x − 5 and x − 1 respectively. Find a, b and c by Gaussian elimination.","ax² + bx + c ஐ முறையே x + 3, x − 5, x − 1 ஆல் வகுக்கும்போது மீதிகள் 21, 61, 9. காஸ்ஸியன் நீக்கல் முறையில் a, b, c காண்க.","The remainder theorem gives f(−3), f(5), f(1). The divisor x + 3 has root −3.","மீதித் தேற்றத்தின்படி f(−3), f(5), f(1) ஆகியவையே மீதிகள். x + 3 இன் பூச்சியம் −3 என்பதைக் கவனிக்க."),
(5,'3'):("₹65,000 is invested in three bonds earning 6%, 8% and 9% per year. Total annual income is ₹4,800. The third bond earns ₹600 more than the second. Find each investment by Gaussian elimination.","₹65,000 தொகையை 6%, 8%, 9% ஆண்டு வட்டி தரும் மூன்று பத்திரங்களில் முதலீடு செய்துள்ளனர். மொத்த ஆண்டு வட்டி ₹4,800. மூன்றாம் பத்திரத்தின் வட்டி இரண்டாமதைவிட ₹600 அதிகம். ஒவ்வொரு முதலீட்டையும் காஸ்ஸியன் நீக்கல் முறையில் காண்க.","Let x, y and z be the invested rupees in order. Multiply both interest equations by 100 to clear the percentages. Check that 1,800 − 1,200 = 600.","வரிசைப்படி முதலீடுகளை x, y, z ரூபாய் என்க. வட்டியைக் குறிக்கும் இரு சமன்பாடுகளையும் 100 ஆல் பெருக்கினால் சதவீதப் பின்னங்கள் நீங்கும். வட்டி வேறுபாடு 1,800 − 1,200 = 600."),
(5,'4'):("A boy follows y = ax² + bx + c through (−6, 8), (−2, −12) and (3, 8). Will he meet his friend at (7, 60)? Use Gaussian elimination.","ஒரு சிறுவனின் பாதை y = ax² + bx + c. அது (−6, 8), (−2, −12), (3, 8) வழியே செல்கிறது. (7, 60) இல் உள்ள நண்பனைச் சந்திப்பானா? காஸ்ஸியன் நீக்கல் முறையைப் பயன்படுத்துக.","Each point supplies one equation in a, b and c. After finding the curve, substitute 7 for x. Its height is 60, so yes.","ஒவ்வொரு புள்ளியும் a, b, c கொண்ட ஒரு சமன்பாட்டைக் கொடுக்கிறது. வளைவின் சமன்பாட்டில் x = 7 எனப் பிரதியிட்டால் y = 60. எனவே நண்பனைச் சந்திப்பான்."),
(7,'3'):("Balance C₂H₆ + O₂ → H₂O + CO₂ by Gaussian elimination.","காஸ்ஸியன் நீக்கல் முறையில் C₂H₆ + O₂ → H₂O + CO₂ என்ற வேதிச் சமன்பாட்டைச் சமநிலைப்படுத்துக.","Let a,b,c,d be the coefficients in the printed order. Conserve carbon, hydrogen and oxygen in that order. The reduced rows give a=d/2, b=7d/4, c=3d/2. Choose d=4 for the smallest positive integers. Both sides contain 4 C, 12 H and 14 O atoms.","கொடுக்கப்பட்ட வரிசையில் குணகங்களை a,b,c,d என்க. கார்பன், ஹைட்ரஜன், ஆக்சிஜன் அணுக்களின் எண்ணிக்கை இருபுறமும் சமம். குறைக்கப்பட்ட நிரைகளிலிருந்து a=d/2, b=7d/4, c=3d/2. மிகச் சிறிய நேர்ம முழு எண்கள் கிடைக்க d=4 என்க. இருபுறமும் 4 கார்பன், 12 ஹைட்ரஜன், 14 ஆக்சிஜன் அணுக்கள் உள்ளன.")}
def equations(rows, names):
    eq=[]
    for row in rows:
        left=""
        for c,v in zip(row,names):
            if not c: continue
            left += ("-" if c<0 else "+" if left else "")+(str(abs(c)) if abs(c)!=1 else "")+v
        eq.append(left+"="+str(row[-1]))
    return eq

def fixed(ex,key,rows,solution):
    names='xyz' if ex!=5 or key.startswith('1-') or key=='3' else 'abc'
    source=TEXT.get((ex,key))
    ep,tp=PAGES[ex]
    if source:
        en,ta,reason,why=source
        prompt=[block(en,ta)]
    else:
        en,ta={5:("Solve by Gaussian elimination.","காஸ்ஸியன் நீக்கல் முறையில் தீர்க்க."),6:("Test for consistency and solve, if possible, by the rank method.","சமன்பாட்டுத் தொகுப்பு ஒருங்கமைவு உடையதா என ஆராய்ந்து, இயன்றால் தர முறையில் தீர்க்க."),7:("Solve the homogeneous system.","சமப்படித்தான நேரியச் சமன்பாட்டுத் தொகுப்பைத் தீர்க்க.")}[ex]
        prompt=[block(en,ta,*equations(rows,names))]
        reason="Each row is one equation. Read the coefficients from left to right in the order x, y, z. The column after the line holds the right-hand sides."
        why="ஒவ்வொரு நிரையும் ஒரு சமன்பாட்டைக் குறிக்கிறது. x, y, z என்ற வரிசையில் குணகங்களை எழுதுக. செங்குத்துக் கோட்டிற்கு வலப்புறம் வலப்பக்க மாறிலிகளை எழுதுக."
    red,trace=reduced_rows(rows)
    ra=sum(any(row[:-1]) for row in red); rb=sum(any(row) for row in red); n=len(rows[0])-1
    if ra!=rb:
        verdict=("No solution. The last nonzero row requires zero to equal one.","தீர்வு இல்லை. இறுதிப் பூச்சியமற்ற நிரை 0 = 1 எனக் கூறுகிறது.")
    elif ra<n:
        free_count=n-ra
        free_summary="There is one free variable." if free_count==1 else f"There are {free_count} free variables."
        verdict=(f"Infinitely many solutions. {free_summary}",f"எண்ணற்ற தீர்வுகள். கட்டற்ற மாறிகளின் எண்ணிக்கை {free_count}.")
    else:
        verdict=("One solution. Each coefficient column has a pivot.","ஒரே தீர்வு. ஒவ்வொரு குணக நிரலிலும் ஒரு முதன்மை உறுப்பு உள்ளது.")
    detail=[block(reason,why,matrix(rows,True))]
    for op,d,s,k,a in trace:
        rd="R_{%d}"%(d+1);rs="R_{%d}"%(s+1) if s is not None else ""
        if op=="swap": line=rd+r"\leftrightarrow "+rs
        elif op=="scale":line=rd+r"\leftarrow "+number(k)+rd
        else:line=rd+r"\leftarrow "+rd+("+" if k>0 else "-")+(number(abs(k)) if abs(k)!=1 else "")+rs
        detail.append(block("","",line,matrix(a,True)))
    detail.append(block("Count pivots in the coefficient columns, then in the full matrix. A free variable can take any real value.","முதலில் குணக நிரல்களின் முதன்மை உறுப்புகளையும் பிறகு விரிவுபடுத்தப்பட்ட அணியின் முதன்மை உறுப்புகளையும் எண்ணுக. கட்டற்ற மாறி எந்த மெய்யெண்ணாகவும் இருக்கலாம்."))
    quick = [
        block("Reduce the augmented matrix using reversible row operations.",
              "மீளச் செய்யக்கூடிய நிரைச் செயலிகளால் விரிவுபடுத்தப்பட்ட அணியை எளிமையாக்குக.",
              matrix(rows,True),r'\sim '+matrix(red,True)),
        block(*verdict,rf'\rho(A)={ra},\quad\rho([A\mid B])={rb}'),
    ]
    answer = block(*(verdict if not source else (reason,why)),solution)
    if ex in (5, 6, 7):
        return textbook_item({5:EX15,6:EX16,7:EX17}[ex],key,quick,detail,answer)
    return item(ex,key,ep,tp,prompt,quick,detail,answer)

def parametric():
    from edition2025.ch1_equations import rank_steps, pivot_note
    for key,answers in (
        ('2', [r'k=1',r'k\notin\{1,-2\}',r'k=-2']),
        ('3', [r'\lambda=5,\ \mu\ne9',r'\lambda\ne5,\ \mu\in\mathbb R',r'\lambda=5,\ \mu=9']),
    ):
        for part,answer in zip(('i','ii','iii'),answers):
            suffix=key+'-'+part
            yield textbook_item(EX16,suffix,rank_steps('g12-ch1-ex1.6-q'+suffix),
                                [pivot_note()],block("","",answer))

    # Exercise 1.7 retains the determinant method for the homogeneous system.
    details = [
        block("The system is homogeneous, so the zero vector always solves it. Expand the determinant to see when another solution can exist.","இது சமப்படித்தான தொகுப்பு. ஆகவே பூச்சியத் தீர்வு எப்போதும் உண்டு. வேறொரு தீர்வு எப்போது அமையும் என்பதை அறிய அணிக்கோவையை விரிவாக்குக.",r'\det A=\lambda-8'),
        block("At λ=8 the top-left 2 by 2 minor is −1. The rank is two. Set z=t and read x=t, y=−4t. Choosing t=1 gives a nonzero solution.","λ=8 எனில் மேல் இடதுபுற இரண்டாம் வரிசைச் சிற்றணிக்கோவை −1. எனவே தரம் 2. z=t என்க. அப்போது x=t, y=−4t. t=1 எனில் பூச்சியமற்ற தீர்வு கிடைக்கும்.",r'(x,y,z)=(t,-4t,t)')
    ]
    explanation = [
        ("The zero vector solves every homogeneous system. Here the English question asks when it is the only solution. The Tamil wording says trivial solution; the printed key likewise requires uniqueness.","பூச்சிய வெக்டர் எல்லாச் சமப்படித்தான தொகுப்புகளுக்கும் தீர்வே. தமிழ் நூலில் ‘வெளிப்படைத் தீர்வு’ என உள்ளது. ஆங்கில வினாவும் விடைக்குறிப்பும் பூச்சியத் தீர்வு மட்டுமே அமையும் நிலையைக் குறிக்கின்றன."),
        ("For λ=8, substituting (1,−4,1) gives zero in each equation. Scaling this vector gives further nonzero solutions.","λ=8 எனில் (1,−4,1) எனப் பிரதியிட்டால் மூன்று சமன்பாடுகளிலும் பூச்சியம் கிடைக்கிறது. இந்த வெக்டரைப் பூச்சியமற்ற எண்ணால் பெருக்கியும் தீர்வுகள் பெறலாம்.")
    ]
    for (key,answer,rank),reason in zip(
            [('2-i',r'\lambda\ne8',3),('2-ii',r'\lambda=8',2)], explanation, strict=True):
        deep = [
            block("Rank counts independent equations. Compare coefficient and augmented ranks before dividing by a parameter expression.","தரம் என்பது சார்பற்ற நிரைகளின் எண்ணிக்கை. அளபுருவைக் கொண்ட கோவையால் வகுக்குமுன் அது பூச்சியமாகும் மதிப்புகளைத் தனியே ஆராய்க.",rf'\rho(A)={rank},\quad\rho([A\mid B])={rank}'),
            block(*reason),
        ]
        yield textbook_item(EX17,key,details,deep,block("","",answer))


def records():
    return sorted([fixed(*s) for s in SYSTEMS]+list(parametric()), key=lambda r:(r['exercise'],int(r['key'].split('-')[0]),r['key']))
