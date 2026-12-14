"""Additional Grade 12 Chapter 1 Detailed Mode reasoning in both media."""
from content import block, matrix
from edition2025.guru import multiply


def extend(extra):
    def add(key, step, *blocks):
        extra.setdefault(key, {}).setdefault(step, []).extend(blocks)

    for part in ('i', 'ii'):
        add('ex1.7-q2-'+part, 2, block(
            "Clarification. Zero always solves all three homogeneous equations. Only the zero solution means uniqueness. When the determinant is nonzero, left multiplication by the inverse forces this.",
            "விளக்கம். மூன்று சமப்படித்தான சமன்பாடுகளுக்கும் பூச்சியத் தீர்வு எப்போதும் உண்டு. தனித்தன்மைக்கு வெளிப்படைத் தீர்வு மட்டுமே இருக்க வேண்டும். அணிக்கோவை பூச்சியமில்லை எனில் இடப்புறம் நேர்மாற்றால் பெருக்கினால் இதைப் பெறலாம்.",
            r'\lambda\ne8\ \Rightarrow\ X=A^{-1}AX=A^{-1}O=O'),
            block("At eight subtract the first equation from the third, then substitute in the first. Choose z equal to one and test each equation. This second solution rules out uniqueness.",
                  "மதிப்பு எட்டு எனில் மூன்றாம் சமன்பாட்டிலிருந்து முதலாவதைக் கழித்து, கிடைத்ததை முதல் சமன்பாட்டில் பிரதியிடுக. z-க்கு ஒன்று எனக் கொண்டு ஒவ்வொரு சமன்பாட்டையும் சரிபார்க்க. இவ்விரண்டாம் தீர்வால் தனித்தன்மை இல்லை.",
                  r'\lambda=8:\quad x-z=0\Rightarrow x=z', r'y=-x-3z=-4z',
                  r'z=1\Rightarrow (x,y,z)=(1,-4,1)',
                  '1-4+3=0', '4-12+8=0', '2-4+2=0'))

    add('ex1.6-q2-iii', 2, block(
        "Separate the determinant zeros before dividing. Elsewhere the inverse gives a unique solution. At one the same left side would have to equal two different constants.",
        "வகுக்கும் முன் அணிக்கோவையைப் பூச்சியமாக்கும் மதிப்புகளைத் தனித்தனியே ஆராய்க. பிற மதிப்புகளுக்கு நேர்மாற்றால் ஒரே தீர்வு கிடைக்கும். ஒன்று எனில் ஒரே இடப்பக்கத்திற்கு இருவேறு மதிப்புகள் வருவதால் தீர்வு இல்லை.",
        r'k\notin\{1,-2\}:\ X=A^{-1}B', r'k=1:\ x-2y+z=1,\quad x-2y+z=-2'))
    add('ex1.6-q2-iii', 3, block(
        "The three augmented rows sum to zero. The nonzero minor makes both ranks exactly two. With three unknowns one variable is free. Add twice equation two to equation one, then use equation three.",
        "விரிவுபடுத்தப்பட்ட அணியின் மூன்று நிரைகளின் கூட்டுத்தொகை பூச்சியம். பூச்சியமற்ற சிற்றணிக்கோவையால் இரு தரங்களும் இரண்டு. மூன்று தெரியாத மாறிகளில் ஒன்று கட்டற்றது. முதல் சமன்பாட்டுடன் இரண்டாவதன் இருமடங்கைக் கூட்டி மூன்றாவதைப் பயன்படுத்துக.",
        r'k=-2:\ R_1+R_2+R_3=(0,0,0\mid 1-2+1)=O',
        r'6y+3z=-3\Rightarrow y=\frac{-3-3z}{6}=-\frac{1+z}{2}',
        r'x-2y-2z=1\Rightarrow x+1+z-2z=1', r'x=z,\quad (x,y,z)=(t,-\tfrac{1+t}{2},t),\quad t\in\mathbb R'))
    families = {
        ('ex1.6-q2-iii', 3): ('-2t+(1+t)+t=1', 't-2(1+t)+t=-2', 't+(1+t)-2t=1'),
        ('ex1.6-q1-ii', 4): (r'10y=5t-1,\quad 10x=10+3(5t-1)-20t=7-5t',
                            r'\tfrac{3(7-5t)+(5t-1)+10t}{10}=\tfrac{20}{10}=2',
                            r'\tfrac{7-5t-3(5t-1)+20t}{10}=\tfrac{10}{10}=1',
                            r'\tfrac{7(7-5t)-(5t-1)+40t}{10}=\tfrac{50}{10}=5'),
        ('ex1.6-q1-iv', 3): ('2x=2+s-t', '(2+s-t)-s+t=2', '3(2+s-t)-3s+3t=6', '2(2+s-t)-2s+2t=4'),
        ('example-1.30', 2): ('4-2(3t-2)+6t=4+4=8', '1+(3t-2)-3t=-1', '15-3(3t-2)+9t=15+6=21'),
        ('example-1.31', 2): ('(-9+s-t)-s+t=-9','2(-9+s-t)-2s+2t=-18','3(-9+s-t)-3s+3t+27=0'),
        ('example-1.36', 2): (r'\tfrac{-10t+24t-14t}{7}=0', r'\tfrac{-20t-8t+28t}{7}=0', r'\tfrac{-10t-88t+98t}{7}=0'),
    }
    for (key, step), equations in families.items():
        add(key, step, block("Check the family in the original equations in order. All free parameters cancel for every real choice.",
                             "கிடைத்த தீர்வுக் குடும்பத்தை முதலில் கொடுத்த சமன்பாடுகளில் வரிசையாகப் பிரதியிடுக. கட்டற்ற அளபுருக்களின் எல்லா மெய் மதிப்புகளுக்கும் அவற்றின் உறுப்புகள் நீங்குகின்றன.",
                             *equations))

    add('ex1.8-q1', 1, block(
        "The printed key gives option 2. For a general identity, apply the determinant law twice. For a particular real determinant with magnitude neither zero nor one, distinct powers of its magnitude are distinct, so the exponents must match.",
        "அச்சிட்ட விடை தெரிவு 2. பொதுவான முற்றொருமைக்கு அணிக்கோவை விதியை இருமுறை பயன்படுத்துக. மெய்யெண் அணிக்கோவை மதிப்பின் தனிமதிப்பு பூச்சியமோ ஒன்றோ இல்லை எனில் அதன் வெவ்வேறு அடுக்குகளின் மதிப்புகள் வேறுபடும். எனவே அடுக்குகள் சமம்.",
        r'n\ge2,\quad d=|A|,\quad |\operatorname{adj}A|=d^{n-1}',
        r'|\operatorname{adj}(\operatorname{adj}A)|=(d^{n-1})^{n-1}=d^{(n-1)^2}',
        r'd\notin\{0,1,-1\}:\ (n-1)^2=9\Rightarrow n=4'),
        block("Zero and one work for every such order. For minus one, the exponent must be odd, so the order is even. The question alone does not determine the order. This item is ungraded.",
              "பூச்சியத்திற்கும் ஒன்றிற்கும் இத்தகைய எல்லா வரிசைகளும் பொருந்தும். எதிர் ஒன்றிற்கு அடுக்கு ஒற்றை எண் என்பதால் வரிசை இரட்டை எண். வினாவிலிருந்து மட்டும் வரிசையைத் தீர்மானிக்க இயலாது. இவ்வினா மதிப்பீட்டில் சேராது.",
              r'0^{(n-1)^2}=0^9,\qquad 1^{(n-1)^2}=1^9',
              r'(-1)^{(n-1)^2}=-1\iff n=2,4,6,\ldots'))
    a = [[0,1],[-1,0]]
    t = [[0,-1],[1,0]]
    add('ex1.8-q11', 1, block(
        "Illustration of the sign only. Multiplying A by its transpose gives the identity, so the transpose is its inverse. The next two squares are both negative identity. The general argument is needed for the conclusion.",
        "குறியை விளக்கும் எடுத்துக்காட்டு மட்டும். நிரை நிரல் மாற்று அணியை A-ஆல் பெருக்க அலகணி கிடைப்பதால் அதுவே நேர்மாறு. அடுத்த இரு வர்க்கங்களும் அலகணியின் எதிரணி. முடிவுக்குப் பொதுவான நிரூபணம் தேவை.",
        'A='+matrix(a), 'A^T=A^{-1}='+matrix(t)),
        multiply('AA^T',a,t,result='=I_2'), multiply(r'A^TA^{-1}',t,t,result='=(A^T)^2=-I_2'),
        multiply('A^2',a,a,result='=-I_2'))
    add('ex1.8-q22', 1, block(
        "Check a nonzero vector at each angle in all three equations. The cosine changes sign in the second quadrant. Both choices qualify even though the printed key lists only option 4.",
        "ஒவ்வொரு கோணத்துக்கும் பூச்சியமற்ற ஒரு வெக்டரை மூன்று சமன்பாடுகளிலும் சரிபார்க்க. இரண்டாம் காற்பகுதியில் கோசைனின் குறி மாறுகிறது. அச்சிட்ட விடையில் தெரிவு 4 மட்டும் இருந்தாலும் இரு தெரிவுகளும் சரி.",
        r'u=\tfrac{\sqrt2}2,\quad\theta=\tfrac\pi4:\ s=c=u',
        '(x,y,z)=(0,1,1)', '0+u-u=0', '0-1+1=0', '0+1-1=0',
        r'\theta=\tfrac{3\pi}4:\ s=u,\quad c=-u',
        r'(x,y,z)=(2\sqrt2,-3,-1)', r'2\sqrt2-3u-u=0',
        r'-2\sqrt2 u+3-1=-2+2=0', r'2\sqrt2 u-3+1=2-2=0'))
    add('ex1.8-q24', 1, block("The first row against column three gives the candidate. Test every entry before concluding.",
                              "முதல் நிரையையும் மூன்றாம் நிரலையும் கொண்டு மதிப்பைக் காண்க. முடிவு செய்யும் முன் அனைத்து உறுப்புகளையும் சரிபார்க்க.",
                              '-2-x+3=0\\Rightarrow x=1'),
        multiply('A(4B)', [[2,-1,1],[-1,2,-1],[1,-1,2]], [[3,1,-1],[1,3,1],[-1,1,3]], result='=4I_3'))
    add('example-1.15', 2, block(
        "Check both dependencies entry by entry. The row relation leaves at most two independent rows.",
        "இரு சார்புகளையும் உறுப்பு வாரியாகச் சரிபார்க்க. நிரைகளின் தொடர்பால் அதிகபட்சம் இரு நிரைகளே சார்பற்றவை.",
        'C_4=-2(1,-2,-1)^T=(-2,4,2)^T=-2C_3',
        '3R_1+2R_2=(12-6,9-2,3-4,-6+8)', '=(6,7,-1,2)=R_3'))

    add('example-1.11', 2, block(
        "Reverse the factors and multiply each row by both columns. Opposite mixed terms cancel in each off-diagonal entry.",
        "காரணிகளின் வரிசையை மாற்றி ஒவ்வொரு நிரையையும் இரு நிரல்களாலும் பெருக்குக. மூலைவிட்டத்திற்கு வெளியே எதிரெதிர்க் குறியுள்ள உறுப்புகள் நீங்கும்.",
        'A^TA='+matrix([['c','s'],['-s','c']])+matrix([['c','-s'],['s','c']]),
        '='+matrix([['c^2+s^2','-cs+sc'],['-sc+cs','s^2+c^2']]),
        '='+matrix([[1,0],[0,1]])+'=I_2'))
    add('example-1.12', 2, block(
        "The squares alone leave the signs open. Express b and c using a, then use the third off-diagonal condition to fix the signs together.",
        "வர்க்கங்களால் மட்டும் குறிகளைத் தீர்மானிக்க இயலாது. b, c ஆகியவற்றை a மூலம் எழுதி மூன்றாவது மூலைவிட்டம் சாராத நிபந்தனையால் குறிகளைத் தீர்மானிக்க.",
        'b=-1-a,\\quad c=a+4', 'b-c=-1-a-(a+4)=-9',
        '-2a=-4\\Rightarrow a=2,\\quad b=-3,\\quad c=6',
        '2^2=4,\\quad(-3)^2=9,\\quad6^2=36'))
    # Place checks after the solution, using the original step's equation count.
    for key, step, count, length in (
        ('ex1.6-q1-ii',4,1,3), ('ex1.6-q1-iv',3,1,2),
        ('example-1.30',2,1,1), ('example-1.31',2,1,1), ('example-1.36',2,1,1),
        ('ex1.8-q11',1,4,2), ('ex1.8-q22',1,1,3), ('ex1.8-q24',1,2,2),
        ('example-1.11',2,1,1),
    ):
        for note in extra[key][step][-count:]:
            note.update(at=length, replaceCount=0)

    # Each line is evaluated in the original problem, before any change of variables.
    substitutions = {
        '3-q1-i': (3,3,'2(-11)+5(4)=-22+20=-2','-11+2(4)=-3'),
        '3-q1-ii': (3,3,'2(2)-(-4)=8','3(2)+2(-4)=6-8=-2'),
        '3-q1-iii': (4,4,'2(2)+3(3)-4=9','2+3+4=9','3(2)-3-4=-1'),
        '3-q1-iv': (4,4,'3-2+1-2=0','6(3)-4(-2)+5-31=0','5(3)+2(-2)+2=13'),
        '3-q2': (4,4,'2+1+2(-1)=1','3(2)+2(1)-1=7','2(2)+1+3(-1)=2'),
        '3-q3': (4,3,'18000+3(600)=19800','18000+9(600)=23400'),
        '3-q4': (4,6,r'3(\tfrac4{18}+\tfrac4{36})=3(\tfrac{12}{36})=1',
                 r'4(\tfrac2{18}+\tfrac5{36})=4(\tfrac9{36})=1'),
        '3-q5': (4,4,'4000-4000+15000=15000','6000+1000-6000=1000','-2000+3000+3000=4000'),
        '4-q1-i': (3,2,'5(-2)-2(3)+16=0','-2+3(3)-7=0'),
        '4-q1-ii': (3,3,r'\tfrac3{1/2}+2(3)=6+6=12',r'\tfrac2{1/2}+3(3)=4+9=13'),
        '4-q1-iii': (5,3,'3(2)+3(3)-4=11','2(2)-3+2(4)=9','4(2)+3(3)+2(4)=25'),
        '4-q1-iv': (5,6,r'3-\tfrac43-\tfrac23-1=0',r'1+\tfrac23+\tfrac13-2=0',r'2-\tfrac53-\tfrac43+1=0'),
        '4-q2': (4,2,'84+16=100',r'84-\tfrac14(16)=84-4=80'),
        '4-q3': (4,2,'6+4=10',r'0.50(6)+0.25(4)=3+1=0.40(10)'),
        '4-q4': (4,4,r'10(\tfrac1{15}+\tfrac1{30})=10(\tfrac3{30})=1',
                 r'30(\tfrac1{15}-\tfrac1{30})=30(\tfrac1{30})=1'),
        '4-q5': (5,4,'2(30)+3(10)+2(30)=150','2(30)+2(10)+4(30)=200',
                 '5(30)+4(10)+2(30)=250','3(30)+6(10)+6(30)=330<350'),
        '5-q1-i': (4,3,'2(-1)-2(4)+3(4)=2','-1+2(4)-4=3','3(-1)-4+2(4)=1'),
        '5-q1-ii': (4,3,'2(3)+4+6(2)=22','3(3)+8+5(2)=27','-3+1+2(2)=2'),
        '5-q2': (4,3,'f(-3)=2(9)-3+6=21','f(5)=2(25)+5+6=61','f(1)=2+1+6=9'),
        '5-q3': (4,3,'30000+15000+20000=65000','0.06(30000)=1800','0.08(15000)=1200',
                 '0.09(20000)=1800','1800+1200+1800=4800','1800-1200=600'),
        '5-q4': (5,1,'y(-6)=36-18-10=8','y(-2)=4-6-10=-12','y(3)=9+9-10=8'),
        '6-q1-i': (4,1,'1-1+2=2','2+1+4=7','4-1+1=4'),
        '7-q1-i': (3,1,'-3t-4t+7t=0','-4t+6t-2t=0','-5t-18t+23t=0'),
    }
    for key,(step,offset,*lines) in substitutions.items():
        check = block("Substitute in the original conditions in order. Check the signs before adding.",
                      "கொடுத்த நிபந்தனைகளில் வரிசையாகப் பிரதியிடுக. கூட்டும் முன் குறிகளைச் சரிபார்க்க.",
                      *lines)
        add('ex1.'+key, step, dict(check, at=offset, replaceCount=0))

    for part, a, inv in (
        ('i', [[2,-1],[5,-2]], [[-2,1],[-5,2]]),
        ('ii', [[1,-1,0],[1,0,-1],[6,-2,-3]], [[-2,-3,1],[-3,-3,1],[-2,-4,1]]),
        ('iii', [[1,2,3],[2,5,3],[1,0,8]], [[-40,16,9],[13,-5,-3],[5,-2,-1]]),
    ):
        product = multiply('AA^{-1}', a, inv, result='=I_'+str(len(a)), indexed=True)
        add('ex1.2-q3-'+part, 3, dict(product, at=1, replaceCount=0))
