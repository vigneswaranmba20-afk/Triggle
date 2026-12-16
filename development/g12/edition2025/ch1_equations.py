"""Bilingual transitions for the Chapter 1 reader, keyed to the printed questions."""
from functools import lru_cache
from pathlib import Path

from content import block
from socrates_hydra import overlay


@lru_cache(maxsize=1)
def _exam_work():
    # Reuse Exam's complete reductions in the fallback data. Never execute the JS.
    data = overlay((Path(__file__).parents[1]/'web/socrates-ch6-data.js').read_text())
    return {key:item['steps'] for key,item in data.items()
            if key.startswith(('g12-ch1-ex1.', 'g12-ch1-example-1.'))}


def rank_steps(key):
    return [block(s['en'],s['ta'],*s['math']) for s in _exam_work()[key]]


def pivot_note():
    return block(
        "Count coefficient pivots first. An extra pivot in the constants column gives a contradiction. Otherwise each column of an unknown without a pivot gives one free variable.",
        "முதலில் கெழு நிரல்களின் முன்னணி உறுப்புகளை எண்ணுக. மாறிலி நிரலில் கூடுதலாக ஒரு முன்னணி உறுப்பு இருந்தால் முரண்பாடு ஏற்படும். இல்லையெனில் முன்னணி உறுப்பு இல்லாத ஒவ்வொரு கெழு நிரலும் ஒரு கட்டற்ற மாறியைத் தரும்.")


def prepare_reader(rows):
    # The reference RREF trace remains independently testable in systems.fixed.
    # Do not append a second, different reduction after back substitution.
    for q in rows:
        key = q['id']
        if q['chapter'] != 1 or not key.startswith('g12-ch1-'):
            continue
        if key in {f'g12-ch1-example-1.{n}' for n in (13,14,19,21)}:
            q['quick'] = rank_steps(key)
        elif key == 'g12-ch1-ex1.2-q3-i':
            q['quick'] = rank_steps(key)
            q['deep'] = q['deep'][:1]
        elif key == 'g12-ch1-ex1.1-q1-i':
            q['quick'] = rank_steps(key)
            q['deep'] = q['deep'][:3]
        elif key == 'g12-ch1-ex1.2-q2-ii':
            q['quick'] = rank_steps(key)
            q['deep'] = [block(
                "Row rank equals column rank. After transposition the original columns become rows, so counting pivots gives the same rank.",
                "நிரைத் தரமும் நிரல் தரமும் சமம். நிரல்நிரை மாற்றத்தில் நிரல்கள் நிரைகளாவதால் முன்னணி உறுப்புகளை எண்ணினால் அதே தரம் கிடைக்கும்.")]
        elif key.startswith('g12-ch1-ex1.2-q1-'):
            q['quick'] = rank_steps(key)
            q['deep'] = [block(
                "If every minor of an order vanishes, try the next smaller order. A nonzero entry is already a minor of order one. Only the zero matrix has rank zero.",
                "ஒரு வரிசையின் எல்லாச் சிற்றணிக்கோவைகளும் பூச்சியமானால் அடுத்த சிறிய வரிசைக்குச் செல்க. பூச்சியமற்ற ஓர் உறுப்பே முதல் வரிசைச் சிற்றணிக்கோவை. பூச்சிய அணியின் தரம் மட்டுமே பூச்சியம்.",
                r'\rho(A)=0\iff a_{ij}=0\ \forall i,j')]
        elif key.startswith('g12-ch1-ex1.2-q2-'):
            q['quick'] = rank_steps(key)
            q['deep'] = [block(
                "Reversible row operations preserve rank. Each nonzero echelon row contributes one pivot.",
                "மீளக்கூடிய நிரைச் செயல்களால் தரம் மாறாது. படிநிலை வடிவின் ஒவ்வொரு பூச்சியமற்ற நிரைக்கும் ஒரு முன்னணி உறுப்பு உண்டு.",
                r'A\sim E\implies\rho(A)=\rho(E)')]
        elif key.startswith('g12-ch1-ex1.3-') or key.removeprefix('g12-ch1-ex1.1-q') in (
                '2-i','2-ii','2-iii','4','7','9','12','13','14'):
            q['quick'] = rank_steps(key)
            q['deep'] = [block(
                "A common scalar can stay outside a matrix product because it multiplies every row by the same number.",
                "எல்லா நிரைகளையும் ஒரே எண்ணால் பெருக்குவதால் பொதுக் காரணியை அணிப் பெருக்கலுக்கு வெளியே வைக்கலாம்.",
                r'(kP)Q=k(PQ)')]
            if 'ex1.1-' in key and q['answer']['math']:
                if key.endswith('-q7'):
                    q['answer']['math'] = ['(AB)^{-1}='+q['quick'][-1]['math'][-1]]
                elif not key.endswith(('-q12','-q13')):
                    q['answer']['math'] = [q['quick'][-1]['math'][-1]]
        elif key.startswith('g12-ch1-ex1.4-') and key != 'g12-ch1-ex1.4-q1-i':
            q['quick'] = rank_steps(key)
            q['deep'] = [block(
                "A nonzero coefficient determinant gives a unique solution. For each unknown, replace its column with the constants and divide the new determinant by the original.",
                "கெழு அணிக்கோவை பூச்சியமற்றதால் ஒரே தீர்வு கிடைக்கும். ஒவ்வொரு மாறியின் நிரலிலும் மாறிலிகளை இட்டு வரும் அணிக்கோவையை மூல அணிக்கோவையால் வகுக்க.",
                r'\Delta\ne0')]
        elif key.startswith('g12-ch1-ex1.6-q1-'):
            q['quick'] = rank_steps(key)
            q['deep'] = [pivot_note()]
        elif key.startswith('g12-ch1-ex1.5-') or key == 'g12-ch1-ex1.7-q3':
            q['deep'] = [block(
                "Each row operation is reversible, so the original and final systems have the same solutions. Substitution in the original equations checks the result.",
                "ஒவ்வொரு நிரைச் செயலையும் மீளச் செய்யலாம். எனவே தொடக்கத்திலும் இறுதியிலும் உள்ள தொகுப்புகளின் தீர்வுகள் ஒன்றே. மூலச் சமன்பாடுகளில் பிரதியிட்டுச் சரிபார்க்கலாம்.")]
        elif key in ('g12-ch1-ex1.7-q1-i','g12-ch1-ex1.7-q1-ii'):
            result = (('x+z=0','y+2z=0','0=0',r'z=t\ \Rightarrow\ x=-t,\quad y=-2t')
                      if key.endswith('-i') else ('x=0','y=0','z=0'))
            q['deep'].append(block(
                "Read the reduced rows in order. A zero row imposes no condition.",
                "குறைக்கப்பட்ட நிரைகளை வரிசையாகச் சமன்பாடுகளாக எழுதுக. பூச்சிய நிரை கட்டுப்பாடு எதையும் விதிப்பதில்லை.", *result))


def extend(extra):
    """Offsets refer to the compact formula list before any insertions."""
    def add(key, step, en, ta, *lines, at=0, replace=0):
        note = dict(block(en,ta,*lines), at=at, replaceCount=replace)
        extra.setdefault(key,{}).setdefault(step,[]).append(note)

    def equations(key, step, *lines, at=0, replace=0):
        en = "Read each row as an equation in the original column order."
        ta = "அசல் நிரல் வரிசையில் ஒவ்வொரு நிரையையும் ஒரு சமன்பாடாக எழுதுக."
        if '0=0' in lines:
            en += " A zero row adds no restriction."
            ta += " பூச்சிய நிரை கூடுதல் கட்டுப்பாடு எதையும் தராது."
        add(key,step,en,ta,*lines,at=at,replace=replace)

    def solve(key, step, *lines, replace=0, at=0, free=False):
        if free:
            en = "Assign a parameter to each free variable. Substitute upwards from the last nonzero row."
            ta = "கட்டற்ற மாறி ஒவ்வொன்றுக்கும் ஓர் அளபுருவை எடுக்க. கடைசிப் பூச்சியமற்ற நிரையிலிருந்து மேல்நோக்கிப் பிரதியிடுக."
        else:
            en = "Use the last nonzero equation first. Substitute each value into the equation above."
            ta = "கடைசிப் பூச்சியமற்ற சமன்பாட்டிலிருந்து தொடங்குக. ஒவ்வொரு மதிப்பையும் மேலுள்ள சமன்பாட்டில் பிரதியிடுக."
        add(key,step,en,ta,*lines,at=at,replace=replace)

    def quadratic(key, name, points, replace):
        lines, system = [], []
        for x,y in points:
            a = '' if x*x == 1 else str(x*x)
            b = '+' if x == 1 else f'{x:+}'
            equation = f'{a}a{b}b+c={y}'
            lines.extend([f'{name}({x})={y}',f'a({x})^2+b({x})+c={y}',equation])
            system.append(equation)
        if name == 'f':
            en = "The remainder on division by a linear factor is the value at its root. Use −3, 5 and 1 in that order."
            ta = "நேரியல் காரணியால் வகுக்கும்போது கிடைக்கும் மீதி, அதன் பூச்சியத்தில் சார்பின் மதிப்பாகும். வரிசையாக −3, 5, 1 ஐப் பிரதியிடுக."
            lines.insert(0,'f(x)=ax^2+bx+c')
        else:
            en = "Substitute each input and its observed value into the quadratic."
            ta = "ஒவ்வொரு உள்ளீட்டையும் அதற்குரிய மதிப்பையும் இருபடிச் சார்பில் பிரதியிடுக."
        add(key,1,en,ta,*lines,replace=replace)
        add(key,1,"Collect the three equations. Keep the columns in a, b, c order.",
            "மூன்று சமன்பாடுகளையும் தொகுத்து எழுதுக. நிரல்களை a, b, c என்ற வரிசையில் அமைக்க.",*system,at=replace)

    quadratic('ex1.5-q2','f',[(-3,21),(5,61),(1,9)],1)
    quadratic('ex1.5-q4','y',[(-6,8),(-2,-12),(3,8)],0)
    quadratic('example-1.26','y',[(10,8),(20,16),(40,22)],1)
    quadratic('example-1.28','v',[(3,64),(6,133),(9,208)],1)
    add('ex1.5-q3',1,
        "Let x, y and z be the amounts invested in order. Write the total principal, total interest and interest difference. Multiply the last two equations by 100.",
        "முதலீடுகளை வரிசையாக x, y, z என்க. மொத்தத் தொகை, மொத்த வட்டி, வட்டி வேறுபாடு ஆகியவற்றை எழுதுக. கடைசி இரு சமன்பாடுகளையும் 100 ஆல் பெருக்குக.",
        'x+y+z=65000',r'6\%=\frac6{100}=\frac3{50}',r'8\%=\frac8{100}=\frac2{25}',
        r'9\%=\frac9{100}',r'\frac{3x}{50}+\frac{2y}{25}+\frac{9z}{100}=4800',
        r'\frac{9z}{100}-\frac{2y}{25}=600',r'\operatorname{lcm}(50,25,100)=100',
        '6x+8y+9z=480000','9z-8y=60000',replace=3)

    equations('ex1.5-q1-i',4,r'x+2y-z=3\quad(1)',r'-6y+5z=-4\quad(2)',r'-5z=-20\quad(3)')
    solve('ex1.5-q1-i',4,r'z=\frac{-20}{-5}=4','-6y=-4-5(4)=-24',r'y=\frac{-24}{-6}=4','x=3-2(4)+4=-1',replace=3)
    last = extra['ex1.5-q1-i'][4][-1]
    last.update(en="Solve (3) for z. Use z in (2) to find y, then substitute y and z into (1).",
                ta="(3) இல் z காண்க. அதை (2) இல் பதிலிட்டு y காண்க. இரண்டையும் (1) இல் பதிலிடுக.")
    equations('ex1.5-q1-ii',4,'-x+y+2z=2','y+z=3','4z=8')
    solve('ex1.5-q1-ii',4,r'z=\frac84=2','y=3-2=1','-x=2-1-2(2)=-3',r'x=3',replace=3)
    equations('ex1.5-q2',4,'a+b+c=9','-20b-24c=-164','32c=192')
    solve('ex1.5-q2',4,r'c=\frac{192}{32}=6','-20b=-164+24(6)=-20',r'b=1,\quad a=9-1-6=2','f(x)=2x^2+x+6',replace=3)
    equations('ex1.5-q3',4,'x+y+z=65000','2y+3z=90000','21z=420000')
    solve('ex1.5-q3',4,r'z=\frac{420000}{21}=20000','2y=90000-3(20000)=30000','y=15000','x=65000-15000-20000=30000',replace=3)
    equations('ex1.5-q4',2,'4a-2b+c=-12','3b-2c=29','15c=-150',at=12)

    equations('ex1.6-q1-i',4,'x-y+2z=2','3y=3','-7z=-7')
    solve('ex1.6-q1-i',4,r'z=\frac{-7}{-7}=1',r'y=\frac33=1','x=2+1-2(1)=1',replace=1)
    equations('ex1.6-q1-ii',4,'x-3y+2z=1','10y-5z=-1','0=0')
    solve('ex1.6-q1-ii',4,r'z=t,\quad t\in\mathbb R',r'10y=5t-1,\quad y=\frac{5t-1}{10}',
          r'x=1+3y-2t',r'x=\frac{10+3(5t-1)-20t}{10}=\frac{7-5t}{10}',replace=3,free=True)
    equations('ex1.6-q1-iii',3,'x-y+z=1','4y-z=3','0=-2',at=1,replace=2)
    add('ex1.6-q1-iii',3,
        "The last row is impossible. The third left side originally equalled the sum of the first two, but the constants differ. Dividing the contradiction by −2 gives the same impossibility.",
        "இறுதி நிரை முரண்பாட்டைக் காட்டுகிறது. மூன்றாம் இடப்பக்கம் முதல் இரு இடப்பக்கங்களின் கூட்டுத்தொகை. ஆனால் மாறிலிகள் பொருந்தவில்லை. −2 ஆல் வகுத்தாலும் அதே முரண்பாடே கிடைக்கும்.",
        '4-5-1=-2',r'\frac{0}{-2}=\frac{-2}{-2}\ \Rightarrow\ 0=1',at=3)
    equations('ex1.6-q1-iv',3,'2x-y+z=2','0=0','0=0')
    solve('ex1.6-q1-iv',3,r'y=s,\quad z=t,\quad s,t\in\mathbb R','2x=2+s-t',r'x=\frac{2+s-t}{2}',replace=2,free=True)
    for part in ('i', 'ii', 'iii'):
        key = 'ex1.6-q2-' + part
        add(key,2,
            "Split «-k» as «-2k+k». Group the first two terms and the last two to expose the common factor «1-k».",
            "«-k» ஐ «-2k+k» எனப் பிரிக்க. முதல் இரு உறுப்புகளையும் கடைசி இரு உறுப்புகளையும் தனித்தனியே தொகுத்தால் «1-k» என்ற பொதுக் காரணி கிடைக்கும்.",
            '2-k-k^2=2-2k+k-k^2',
            '=2(1-k)+k(1-k)',
            '=(1-k)(2+k)',
            '=(1-k)(k+2)=-(k-1)(k+2)', at=2,replace=2)
        add(key,2,
            "Expand to check. The last coefficient vanishes when either factor is zero. Check the ranks at these values before deciding consistency.",
            "விரித்துச் சரிபார்க்க. இரு காரணிகளில் ஏதேனும் ஒன்று பூச்சியமானால் கடைசிக் கெழு பூச்சியமாகும். தீர்வு உண்டா என முடிவு செய்யும் முன் இம்மதிப்புகளில் அணிகளின் தரங்களைச் சரிபார்க்க.",
            '(1-k)(k+2)=k+2-k^2-2k', '=2-k-k^2',
            '(1-k)(k+2)=0',r'1-k=0\quad\lor\quad k+2=0',
            r'k=1\quad\lor\quad k=-2', at=4)

    equations('ex1.6-q2-i',3,'x-2y+z=1','0=-3','0=0',at=5,replace=1)
    equations('ex1.6-q2-ii',3,'x-2y+kz=1','-2(k-1)y+(1-k)z=-3','-(k-1)(k+2)z=-k-2',at=4)
    solve('ex1.6-q2-ii',3,r'z=\frac{k+2}{(k-1)(k+2)}=\frac1{k-1}',
          r'2(k-1)y=3-(k-1)z=2',r'y=\frac1{k-1}',r'x=1+2y-kz=1+\frac{2-k}{k-1}=\frac1{k-1}',at=4)
    equations('ex1.6-q2-iii',3,'x-2y-2z=1','6y+3z=-3','0=0',at=4)
    solve('ex1.6-q2-iii',3,r'z=t,\quad t\in\mathbb R',r'y=\frac{-3-3t}{6}=-\frac{1+t}{2}',
          r'x=1+2y+2t=1-(1+t)+2t=t',free=True,at=4)
    add('ex1.6-q2-iii',3,"Check the sum of the three original rows at minus two.",
        "மதிப்பு −2 எனில் மூன்று மூல நிரைகளின் கூட்டுத்தொகையைச் சரிபார்க்க.",
        r'R_1+R_2+R_3=(0,0,0\mid1-2+1)=O',at=4)
    for part,last in [('i',r'0=\mu-9\ne0'),('ii',r'(\lambda-5)z=\mu-9'),('iii','0=0')]:
        key = 'ex1.6-q3-'+part
        equations(key,3,'2x+3y+5z=9','-15y-45z=-47',last,at=2,replace=int(part!='ii'))
        if part == 'i':
            continue
        free = part == 'iii'
        solve(key,3,r'z=t,\quad t\in\mathbb R' if free else r'z=\frac{\mu-9}{\lambda-5}',
              r'y=\frac{47-45z}{15}=\frac{47}{15}-3z',r'2x=9-3y-5z=4z-\frac25',
              r'x=2z-\frac15',at=3 if free else 2,free=free)

    def balance(key, reaction, counts, simplified, system, replace):
        add(key,1,
            "Give each substance a positive integer coefficient. A zero means that the substance contains no atoms of that element.",
            "ஒவ்வொரு பொருளுக்கும் ஒரு நேர்ம முழு எண்ணைக் கெழுவாகக் கொடுக்க. ஒரு தனிமத்தின் அணுக்கள் ஒரு பொருளில் இல்லையெனில் அதன் எண்ணிக்கை பூச்சியம்.",
            reaction, replace=replace)
        labels = [('Carbon','கார்பன்'), ('Hydrogen','ஹைட்ரஜன்'), ('Oxygen','ஆக்சிஜன்')]
        for (en,ta),count,reduced in zip(labels,counts,simplified,strict=True):
            add(key,1,en,ta,count,reduced,at=replace)
        add(key,1,
            "Collect the three equalities. Subtract each right side from both sides to get the rows of the system in the order of the substances.",
            "மூன்று சமன்பாடுகளையும் தொகுத்து எழுதுக. ஒவ்வொரு சமன்பாட்டிலும் இருபுறமும் வலப்பக்கக் கோவையைக் கழிக்க. பொருள்களின் வரிசையில் கெழுக்களை எழுதினால் அணியின் நிரைகள் கிடைக்கும்.",
            *simplified,*system,at=replace)

    balance('ex1.7-q3',
            r'A\,\mathrm{C_2H_6}+B\,\mathrm{O_2}\longrightarrow C\,\mathrm{H_2O}+D\,\mathrm{CO_2}',
            ['2A+0B=0C+D','6A+0B=2C+0D','0A+2B=C+2D'],
            ['2A=D','6A=2C','2B=C+2D'],
            ['2A-D=0','6A-2C=0','2B-C-2D=0'],3)
    equations('ex1.7-q3',3,'2A-D=0','2B-C-2D=0','-2C+3D=0')
    add('ex1.7-q3',3,
        "Use D as the free variable. Since 7 and 4 have no common factor greater than 1, B is an integer only when D is a multiple of 4. Choose the smallest positive one.",
        "D ஐக் கட்டற்ற மாறியாக எடுக்க. 7 மற்றும் 4 இன் மீப்பெரு பொது வகுத்தி 1 என்பதால் D ஆனது 4 இன் மடங்காக இருந்தால் மட்டுமே B முழு எண்ணாகும். மிகச் சிறிய நேர்ம மடங்கைத் தேர்க.",
        r'C=\frac{3D}{2}', r'2B=C+2D=\frac{3D+4D}{2}',r'B=\frac{7D}{4}',r'A=\frac D2',
        r'D=4\implies (A,B,C,D)=(2,7,6,4)',replace=4)
    add('ex1.7-q3',4,
        "Check carbon, hydrogen and oxygen in order on both sides.",
        "கார்பன், ஹைட்ரஜன், ஆக்சிஜன் அணுக்களின் எண்ணிக்கையை வரிசையாக இருபுறமும் சரிபார்க்க.",
        r'\mathrm{C}:\quad 2(2)=4',r'\mathrm{H}:\quad 6(2)=2(6)=12',
        r'\mathrm{O}:\quad 2(7)=6+2(4)=14',at=1)

    equations('example-1.27',2,'x+5y+7z=13','17y+22z=27','199z=398')
    solve('example-1.27',2,r'z=\frac{398}{199}=2',r'y=\frac{27-22(2)}{17}=-1','x=13-5(-1)-7(2)=4',replace=1)
    equations('example-1.28',3,'9a+3b+c=64','2b+c=41','-c=-1')
    solve('example-1.28',3,r'c=1,\quad b=\frac{41-1}{2}=20',r'a=\frac{64-3(20)-1}{9}=\frac13',
          r'v(t)=\frac{t^2}{3}+20t+1',r'v(15)=\frac{225}{3}+300+1=376',replace=1)
    equations('example-1.29',3,'x+2y-z=3','7y-5z=8','z=4','0=0')
    solve('example-1.29',3,r'7y=8+5(4)=28,\quad y=4','x=3-2(4)+4=-1')
    equations('example-1.30',2,'x+y-3z=-1','y-3z=-2','0=0')
    solve('example-1.30',2,r'z=t,\quad t\in\mathbb R','y=3t-2','x=-1-(3t-2)+3t=1',free=True,replace=1)
    equations('example-1.31',2,'x-y+z=-9','0=0','0=0')
    solve('example-1.31',2,r'y=s,\quad z=t,\quad s,t\in\mathbb R','x=-9+s-t',free=True,replace=1)
    equations('example-1.32',2,'x-y+z=-9','y-z=22','z=-23','0=-11')
    equations('example-1.33',2,'x+y+z=a','y+2z=-a+b','0=-a-2b+c')
    equations('example-1.34',2,'x+2y+z=7','y-6z=-2',r'(\lambda-7)z=\mu-9')
    equations('example-1.35',2,'x+2y+3z=0','2y+5z=0','z=0')
    solve('example-1.35',2,r'2y=-5(0)=0\ \Rightarrow\ y=0','x=-2(0)-3(0)=0')
    equations('example-1.36',2,'x+3y-2z=0','7y-8z=0','0=0')
    solve('example-1.36',2,r'z=t,\quad t\in\mathbb R',r'y=\frac{8t}{7}',r'x=2t-3\left(\frac{8t}{7}\right)=-\frac{10t}{7}',free=True,replace=1)
    equations('example-1.37',2,'x+y-2z=0','y-z=0','z=0','0=0')
    solve('example-1.37',2,'y=z=0','x=-y+2z=0')
    balance('example-1.39',
            r'x_1\,\mathrm{C_5H_8}+x_2\,\mathrm{O_2}\longrightarrow x_3\,\mathrm{CO_2}+x_4\,\mathrm{H_2O}',
            ['5x_1+0x_2=x_3+0x_4','8x_1+0x_2=0x_3+2x_4','0x_1+2x_2=2x_3+x_4'],
            ['5x_1=x_3','8x_1=2x_4','2x_2=2x_3+x_4'],
            ['5x_1-x_3=0','8x_1-2x_4=0',r'\xrightarrow{\div 2}\ 4x_1-x_4=0','2x_2-2x_3-x_4=0'],1)
    equations('example-1.39',3,'4x_1-x_4=0','2x_2-2x_3-x_4=0','-4x_3+5x_4=0')
    add('example-1.39',3,
        "Let the free coefficient be positive. The first equation requires a multiple of four, so choose the smallest one.",
        "கட்டற்ற கெழுவை நேர்மமாக எடுக்க. முதல் சமன்பாட்டின்படி அது நான்கின் மடங்காக இருக்க வேண்டும். மிகச் சிறிய மடங்கைத் தேர்க.",
        r'x_4=t,\quad x_3=\frac{5t}{4}',r'x_2=x_3+\frac t2=\frac{7t}{4}',r'x_1=\frac t4,\quad t=4')
