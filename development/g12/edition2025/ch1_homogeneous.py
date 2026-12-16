"""Independent echelon solutions for Chapter 1 Detailed Mode."""
from content import block, matrix


def augmented(*rows):
    return matrix([list(row) + [0] for row in rows], augmented=True)


def reduction(en, ta, rows, *operations):
    label = operations[0] if len(operations) == 1 else (
        r'\begin{aligned}' + r'\\'.join(operations) + r'\end{aligned}')
    return block(en, ta, label, augmented(*rows))


def method(steps, check, cases=None):
    result = dict(
        plan=block("Reduce the augmented matrix to echelon form. Count the pivots and compare the rank with the number of unknowns.",
                   "விரிவாக்கப்பட்ட அணியைப் படிநிலை வடிவிற்கு மாற்றுக. முன்னணி உறுப்புகளை எண்ணித் தரத்தை மாறிகளின் எண்ணிக்கையுடன் ஒப்பிடுக.",
                   r'B=O' if cases else r'B=O,\quad n=3'),
        steps=steps,
        why=block("A zero column does not change rank. Three pivots force the unique trivial solution. With fewer pivots a free variable gives infinitely many solutions, including non-trivial ones.",
                  "பூச்சிய நிரலை இணைப்பதால் தரம் மாறாது. மூன்று முன்னணி உறுப்புகள் இருந்தால் வெளிப்படைத் தீர்வு மட்டுமே உண்டு. தரம் மூன்றுக்குக் குறைந்தால் கட்டற்ற மாறியால் வெளிப்படையற்ற தீர்வுகள் உட்பட எண்ணற்ற தீர்வுகள் கிடைக்கும்.",
                  r'\rho(A)=\rho([A\mid B])'),
        check=check)
    if cases:
        result['cases'] = cases
    return result


def lambda_system():
    first = (1,1,3)
    second = (0,-1,-4)
    return method([
        block("Write the homogeneous system and its augmented matrix.",
              "சமப்படித்தான சமன்பாடுகளையும் விரிவாக்கப்பட்ட அணியையும் எழுதுக.",
              'x+y+3z=0', r'4x+3y+\lambda z=0', '2x+y+2z=0',
              augmented(first,(4,3,r'\lambda'),(2,1,2))),
        reduction("Interchange the last two rows.", "கடைசி இரு நிரைகளை இடமாற்றுக.",
                  [first,(2,1,2),(4,3,r'\lambda')], r'R_2\leftrightarrow R_3'),
        reduction("Clear the entries below the first pivot.", "முதல் முன்னணி உறுப்பின் கீழுள்ள உறுப்புகளைப் பூச்சியமாக்குக.",
                  [first,second,(0,-1,r'\lambda-12')], r'R_2\to R_2-2R_1', r'R_3\to R_3-4R_1'),
        reduction("Subtract the second row from the third. Keep the last entry as it may vanish.",
                  "மூன்றாம் நிரையிலிருந்து இரண்டாம் நிரையைக் கழிக்க. கடைசி உறுப்பு பூச்சியமாகலாம் என்பதால் அதனை அப்படியே வைக்க.",
                  [first,second,(0,0,r'\lambda-8')], r'R_3\to R_3-R_2')
    ], block("At eight, this nonzero vector satisfies all three original equations.",
             "எட்டைப் பிரதியிட்டால் இந்தப் பூச்சியமற்ற தீர்வு மூன்று மூலச் சமன்பாடுகளையும் நிறைவு செய்கிறது.",
             r'\lambda=8,\quad(x,y,z)=(1,-4,1)', '1-4+3=0', '4-12+8=0', '2-4+2=0'), [
        block("All three rows have pivots. The unique solution is the trivial solution.",
              "மூன்று நிரைகளிலும் முன்னணி உறுப்புகள் உள்ளன. வெளிப்படைத் தீர்வு மட்டுமே உண்டு.",
              r'\lambda-8\ne0', r'\rho(A)=\rho([A\mid B])=3=n', 'x=y=z=0', r'\therefore\ \lambda\ne8'),
        block("The last row vanishes. One free variable gives infinitely many solutions, including non-trivial solutions.",
              "கடைசி நிரை பூச்சிய நிரையாகிறது. ஒரு கட்டற்ற மாறி உள்ளதால் வெளிப்படையற்ற தீர்வுகள் உட்பட எண்ணற்ற தீர்வுகள் கிடைக்கும்.",
              r'\lambda-8=0', r'\rho(A)=\rho([A\mid B])=2<n=3', r'\therefore\ \lambda=8')
    ])


def free_system():
    a, b, c, zero = (3,2,7), (4,-3,-2), (1,-5,-9), (0,0,0)
    return method([
        block("Write the augmented matrix.", "விரிவாக்கப்பட்ட அணியை எழுதுக.", augmented(a,b,(5,9,23))),
        reduction("Eliminate the dependent row.", "சார்புடைய நிரையைப் பூச்சியமாக்குக.",
                  [a,b,zero], r'R_3\to R_3-3R_1+R_2'),
        reduction("Create a unit pivot.", "முன்னணி உறுப்பை ஒன்றாக்குக.", [a,c,zero], r'R_2\to R_2-R_1'),
        reduction("Move the pivot to the top.", "முன்னணி உறுப்பை முதல் நிரைக்குக் கொண்டு வருக.",
                  [c,a,zero], r'R_1\leftrightarrow R_2'),
        reduction("Clear the first column below the pivot.", "முன்னணி உறுப்பின் கீழுள்ள உறுப்பைப் பூச்சியமாக்குக.",
                  [c,(0,17,34),zero], r'R_2\to R_2-3R_1'),
        block("There are two pivots. Choose the free variable and substitute upwards.",
              "இரண்டு முன்னணி உறுப்புகள் உள்ளன. கட்டற்ற மாறியைத் தேர்ந்தெடுத்து மேல்நோக்கிப் பிரதியிடுக.",
              r'\rho(A)=\rho([A\mid B])=2<n=3', r'z=t,\quad t\in\mathbb R',
              r'17y+34t=0\implies y=-2t', 'x=5(-2t)+9t=-t')
    ], block("Zero gives the trivial solution. Every nonzero parameter gives a non-trivial solution. Substitute in the three equations.",
             "அளபுரு பூச்சியமெனில் வெளிப்படைத் தீர்வும் மற்ற மதிப்புகளுக்கு வெளிப்படையற்ற தீர்வுகளும் கிடைக்கும். மூன்று சமன்பாடுகளிலும் பிரதியிடுக.",
             '-3t-4t+7t=0', '-4t+6t-2t=0', '-5t-18t+23t=0'))


def full_system():
    first = (1,-1,-2)
    return method([
        block("Write the augmented matrix.", "விரிவாக்கப்பட்ட அணியை எழுதுக.", augmented((2,3,-1),first,(3,1,3))),
        reduction("Use the unit pivot.", "ஒன்றை முன்னணி உறுப்பாக எடுக்க.",
                  [first,(2,3,-1),(3,1,3)], r'R_1\leftrightarrow R_2'),
        reduction("Clear the first column below the pivot.", "முதல் முன்னணி உறுப்பின் கீழுள்ள உறுப்புகளைப் பூச்சியமாக்குக.",
                  [first,(0,5,3),(0,4,9)], r'R_2\to R_2-2R_1', r'R_3\to R_3-3R_1'),
        reduction("Make the second pivot one.", "இரண்டாம் முன்னணி உறுப்பை ஒன்றாக்குக.",
                  [first,(0,1,-6),(0,4,9)], r'R_2\to R_2-R_3'),
        reduction("Clear the entry below it.", "அதன் கீழுள்ள உறுப்பைப் பூச்சியமாக்குக.",
                  [first,(0,1,-6),(0,0,33)], r'R_3\to R_3-4R_2'),
        block("All three pivots are nonzero. Only the trivial solution is possible.",
              "மூன்று முன்னணி உறுப்புகளும் பூச்சியமற்றவை. வெளிப்படைத் தீர்வு மட்டுமே உண்டு.",
              r'\rho(A)=\rho([A\mid B])=3=n')
    ], block("Substitute upwards from the last row.", "கடைசி நிரையிலிருந்து மேல்நோக்கிப் பிரதியிடுக.",
             r'33z=0\implies z=0', r'y-6z=0\implies y=0', r'x-y-2z=0\implies x=0'))


def symmetric_system():
    a, b, c = ('u+3',3,3), (3,'u+3',3), (3,3,'u+3')
    d, e = (0,'-u(u+6)','-3u'), (0,'-u','u')
    return method([
        block("Shorten the diagonal entries.", "முதன்மை மூலைவிட்ட உறுப்புகளைச் சுருக்கி எழுதுக.",
              r'u=3\lambda-11,\quad 3\lambda-8=u+3', augmented(a,b,c)),
        reduction("Choose a constant first pivot.", "மாறிலியை முதல் முன்னணி உறுப்பாகத் தேர்ந்தெடுக்க.",
                  [b,a,c], r'R_1\leftrightarrow R_2'),
        reduction("Clear the first column without fractions.", "பின்னங்கள் இல்லாமல் முதல் நிரலில் முன்னணி உறுப்பின் கீழே பூச்சியமாக்குக.",
                  [b,d,e], r'R_2\to 3R_2-(u+3)R_1', r'R_3\to R_3-R_1'),
        reduction("Use the simpler second row.", "எளிய நிரையை இரண்டாம் நிரையாக்குக.",
                  [b,e,d], r'R_2\leftrightarrow R_3'),
        reduction("Eliminate without dividing by the parameter.", "அளபுருவால் வகுக்காமல் நீக்குக.",
                  [b,e,(0,0,'-u(u+9)')], r'R_3\to R_3-(u+6)R_2'),
        block("If both lower rows vanish, two variables are free. If only the last row vanishes, one is free. Both cases give infinitely many solutions including non-trivial ones.",
              "கீழுள்ள இரு நிரைகளும் பூச்சியமானால் இரு கட்டற்ற மாறிகள் உண்டு. கடைசி நிரை மட்டும் பூச்சியமானால் ஒரு கட்டற்ற மாறி உண்டு. இரு நிலைகளிலும் வெளிப்படையற்ற தீர்வுகள் உட்பட எண்ணற்ற தீர்வுகள் உண்டு.",
              r'u=0\iff\lambda=\frac{11}3', r'\rho(A)=\rho([A\mid B])=1<n=3',
              r'u=-9\iff\lambda=\frac23', r'\rho(A)=\rho([A\mid B])=2<n=3'),
        block("Otherwise only the trivial solution exists.", "மற்ற மதிப்புகளுக்கு வெளிப்படைத் தீர்வு மட்டுமே உண்டு.",
              r'u(u+9)\ne0', r'\rho(A)=\rho([A\mid B])=3=n')
    ], block("Check one nonzero solution for each value in the original system.",
             "ஒவ்வொரு மதிப்பிற்கும் ஒரு வெளிப்படையற்ற தீர்வை மூலத் தொகுப்பில் சரிபார்க்க.",
             r'\lambda=\frac{11}3:\ (1,-1,0)', r'\lambda=\frac23:\ (1,1,1)'))


def identity_system():
    a, b, c = ('p','b','c'), ('-P','Q',0), (0,'-Q','R')
    return method([
        block("The given inequalities make all three differences nonzero.",
              "கொடுத்த நிபந்தனைகளால் மூன்று வித்தியாசங்களும் பூச்சியமற்றவை.",
              r'P=p-a,\quad Q=q-b', r'R=r-c,\quad PQR\ne0', augmented(a,('a','q','c'),('a','b','r'))),
        reduction("Subtract the first row.", "முதல் நிரையைக் கழிக்க.",
                  [a,b,('-P',0,'R')], r'R_2\to R_2-R_1', r'R_3\to R_3-R_1'),
        reduction("Remove the first entry of the last row.", "கடைசி நிரையின் முதல் உறுப்பைப் பூச்சியமாக்குக.",
                  [a,b,c], r'R_3\to R_3-R_2'),
        reduction("Choose the first nonzero pivot.", "முதல் பூச்சியமற்ற முன்னணி உறுப்பைத் தேர்ந்தெடுக்க.",
                  [b,a,c], r'R_1\leftrightarrow R_2'),
        reduction("Choose the second pivot.", "இரண்டாம் முன்னணி உறுப்பைத் தேர்ந்தெடுக்க.",
                  [b,c,a], r'R_2\leftrightarrow R_3'),
        reduction("Write «D=Pb+pQ».", "«D=Pb+pQ» என எழுதுக.",
                  [b,c,(0,'D','Pc')], r'R_3\to PR_3+pR_1'),
        reduction("Write «K=PQc+RD».", "«K=PQc+RD» என எழுதுக.",
                  [b,c,(0,0,'K')], r'R_3\to QR_3+DR_2'),
        block("A nonzero last pivot would give only the trivial solution. The given non-trivial solution forces the last row to vanish, leaving one free variable.",
              "கடைசி முன்னணி உறுப்பு பூச்சியமற்றதாக இருந்தால் வெளிப்படைத் தீர்வு மட்டுமே கிடைக்கும். வெளிப்படையற்ற தீர்வு உள்ளதால் கடைசி நிரை பூச்சியமாகி ஒரு கட்டற்ற மாறி கிடைக்கும்.",
              r'K\ne0\implies\rho(A)=3=n', r'K=0,\quad\rho(A)=\rho([A\mid B])=2<n=3'),
        block("Divide by the nonzero product, then substitute for the two numerators.",
              "பூச்சியமற்ற பெருக்கற்பலனால் வகுத்துப் பின் இரு தொகுதிகளுக்கும் பிரதியிடுக.",
              'PQc+RPb+RpQ=0', r'\frac pP+\frac bQ+\frac cR=0',
              r'b=q-Q,\quad c=r-R', r'\frac pP+\frac qQ-1+\frac rR-1=0')
    ], block("Multiplying back recovers the zero last entry.", "மீண்டும் பெருக்கினால் கடைசி உறுப்பு பூச்சியமாகக் கிடைக்கும்.",
             r'PQR\left(\frac pP+\frac bQ+\frac cR\right)=K=0'))


def angle_system():
    a, b = (1,'s','-c'), (0,'-d','1+c^2')
    return method([
        block("Use the trigonometric identity to simplify the entries.",
              "முக்கோணவியல் முற்றொருமையைக் கொண்டு உறுப்புகளைச் சுருக்குக.",
              r's=\sin\theta,\quad c=\cos\theta', 's^2+c^2=1', augmented(a,('c',-1,1),('s',1,-1))),
        reduction("The second pivot cannot vanish since «d=1+cs» and «cs\\ge-\\tfrac12».",
                  "«d=1+cs» மற்றும் «cs\\ge-\\tfrac12» என்பதால் இரண்டாம் முன்னணி உறுப்பு பூச்சியமாகாது.",
                  [a,b,(0,'c^2','sc-1')], r'R_2\to R_2-cR_1', r'R_3\to R_3-sR_1'),
        reduction("Eliminate the second entry of the last row.", "கடைசி நிரையின் இரண்டாம் உறுப்பைப் பூச்சியமாக்குக.",
                  [a,b,(0,0,'c^2-s^2')], r'R_3\to dR_3+c^2R_2'),
        block("The final entry simplifies as follows.", "கடைசி உறுப்பை இவ்வாறு சுருக்கலாம்.",
              'd(sc-1)+c^2(1+c^2)', '=s^2c^2-1+c^2+c^4', '=2c^2-1=c^2-s^2'),
        block("Unequal squares give only the trivial solution. Equal squares give infinitely many solutions including non-trivial ones.",
              "வர்க்கங்கள் சமமில்லையெனில் வெளிப்படைத் தீர்வு மட்டுமே உண்டு. சமமெனில் வெளிப்படையற்ற தீர்வுகள் உட்பட எண்ணற்ற தீர்வுகள் உள்ளன.",
              r'c^2\ne s^2\implies\rho(A)=3=n', r'c^2=s^2\implies\rho(A)=2<n=3',
              r'\cos 2\theta=0,\quad 0\le 2\theta\le2\pi',
              r'2\theta=\frac\pi2,\frac{3\pi}2', r'\theta=\frac\pi4,\frac{3\pi}4')
    ], block("Both angles lie in the given interval and make the final row zero.",
             "இரு கோணங்களும் கொடுத்த இடைவெளியில் உள்ளன. இரண்டிற்கும் கடைசி நிரை பூச்சியமாகிறது.",
             r'\sin^2\theta=\cos^2\theta=\frac12'))


METHODS = {
    'ex1.7-q1-i': free_system,
    'ex1.7-q1-ii': full_system,
    'ex1.7-q2-i': lambda_system,
    'ex1.7-q2-ii': lambda_system,
    'example-1.38': symmetric_system,
    'example-1.40': identity_system,
    'ex1.8-q22': angle_system,
}
