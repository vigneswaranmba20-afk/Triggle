"""Theory of Equations. Insertions refer to original one-based solution steps."""


from content import block


def contribute(add):
    _coefficients(add)
    _conjugates(add)
    _root_tests(add)
    _higher_degree(add)
    _examples(add)


def _coefficients(add):
    add('3.1/1', 2, '6 11 12 14 15',
        'Multiply the first two lengths, then distribute the third. Subtracting the old volume removes the cubic term.',
        'முதல் இரு நீளங்களைப் பெருக்கி, பின் மூன்றாவது நீளத்தால் பெருக்குக. பழைய கொள்ளளவைக் கழிக்கும்போது கன உறுப்பு நீங்கும்.',
        r'(x+1)(x+2)=x^2+3x+2',
        r'\begin{aligned}&(x^2+3x+2)(x+3)\\&=x^3+3x^2+2x\\&\quad+3x^2+9x+6\end{aligned}',
        r'6x^2+11x+6=52',
        check='3·4·5 − 2³ = 52, and −23/6 is negative.')
    add('3.1/1', 2, '12 15 20',
        'Split the middle term to expose the same binomial in both groups. Discard the negative length.',
        'இரு தொகுதிகளிலும் ஒரே ஈருறுப்புக் காரணி கிடைக்க நடு உறுப்பைப் பிரிக்க. எதிர்ம நீளத்தை விலக்குக.',
        r'11x=-12x+23x',
        r'6x(x-2)+23(x-2)=0',
        r'(x-2)(6x+23)=0',
        r'x=2\quad\text{or}\quad x=-\dfrac{23}6<0', at=1, replace=1)

    for part, first, second, expansion, check in (
        ('i', r'(x-1)(x-2)=x^2-3x+2', r'(x^2-3x+2)(x-3)',
         r'x^3-3x^2+2x\\&\quad-3x^2+9x-6', '1+2+3=6, 2+3+6=11, 1·2·3=6.'),
        ('ii', r'(x-1)^2=x^2-2x+1', r'(x^2-2x+1)(x+2)',
         r'x^3-2x^2+x\\&\quad+2x^2-4x+2', 'The two x² terms cancel. The remaining factor is 3 at 1, so multiplicity is exactly two.'),
        ('iii', r'(x-2)(x-1)=x^2-3x+2', r'(x^2-3x+2)(2x-1)',
         r'2x^3-6x^2+4x\\&\quad-x^2+3x-2', 'Roots sum to 7/2 and multiply to 1. Doubling the leading coefficient gives constant −2.'),
    ):
        add('3.1/2-'+part, 2, '11 12 13 15 38',
            'Multiply two factors first. Multiply the resulting trinomial by each term of the remaining factor, then collect like powers.',
            'முதலில் இரு காரணிகளைப் பெருக்குக. கிடைக்கும் மூவுறுப்புக் கோவையை எஞ்சிய காரணியின் ஒவ்வோர் உறுப்பாலும் பெருக்கி ஒத்த அடுக்குள்ள உறுப்புகளைச் சேர்க்க.',
            first, r'\begin{aligned}&'+second+r'\\&='+expansion+r'\end{aligned}', check=check)

    add('3.1/3-i', 2, '6 11 12 18',
        'Cubing the half gives denominator eight. Clearing it multiplies every term by the same nonzero number.',
        'பாதியைக் கனப்படுத்தினால் பகுதி எட்டாகும். பகுதியை நீக்க ஒவ்வோர் உறுப்பையும் ஒரே பூச்சியமற்ற எண்ணால் பெருக்குக.',
        r'8\left(\dfrac{x^3}{8}+\dfrac{2x^2}{4}+\dfrac{3x}{2}+4\right)=0',
        r'8\cdot\dfrac24=4,\quad8\cdot\dfrac32=12',
        check='Replacing x by 2t gives 8(t³+2t²+3t+4), preserving every multiplicity.')
    add('3.1/3-ii', 2, '5 14 19 23',
        'The reciprocal of a nonzero root is itself nonzero. We can recover the old root and clear all three denominators.',
        'பூச்சியமற்ற மூலத்தின் தலைகீழியும் பூச்சியமற்றதே. ஆகவே பழைய மூலத்தை மீட்டுப் பகுதிகளை நீக்கலாம்.',
        r'x=\dfrac1\alpha\ne0,\quad\dfrac1x=\alpha',
        check='The reversed cubic has constant 1. Reversing its coefficients again returns the original cubic.')
    add('3.1/3-ii', 3, '11 12 14',
        'Cancel only matching powers of the nonzero variable.',
        'பூச்சியமற்ற மாறியின் பொதுவான அடுக்குகளை மட்டும் நீக்குக.',
        r'\dfrac{x^3}{x^3}+\dfrac{2x^3}{x^2}+\dfrac{3x^3}{x}+4x^3=0',
        r'1+2x+3x^2+4x^3=0')
    add('3.1/3-iii', 2, '12 13 18',
        'The substitution changes only odd powers. To make the leading coefficient positive, now negate every term.',
        'பிரதியீட்டால் ஒற்றைப்படை அடுக்குகளின் குறி மட்டும் மாறும். முதன்மைக் கெழுவை நேர்மமாக்க இப்போது எல்லா உறுப்புகளின் குறியையும் மாற்றுக.',
        r'-x^3+2x^2-3x+4=0',
        check='Negating x again returns the negative of the original polynomial, with exactly the same zeros.')

    add('3.1/4', 2, '5 6 11 12 15 30',
        'Evaluate the cubic at two. In synthetic division bring down the leading coefficient, multiply each result by two and add the next coefficient. The last entry is the remainder.',
        'முப்படிக் கோவையில் இரண்டைப் பிரதியிடுக. தொகுமுறை வகுத்தலில் முதன்மைக் கெழுவைக் கீழே எழுதுக. கிடைக்கும் ஒவ்வோர் எண்ணையும் இரண்டால் பெருக்கி அடுத்த கெழுவுடன் கூட்டுக. கடைசி எண் மீதி.',
        r'3(8)-16(4)+23(2)-6=0',
        r'\begin{array}{r|rrrr}2&3&-16&23&-6\\&&6&-20&6\\\hline &3&-10&3&0\end{array}',
        check='(3x−1)(x−3) gives 3x²−10x+3. The three roots sum to 16/3, pair sum 23/3 and product 2.')
    add('3.1/4', 3, '12 15',
        'Group the two terms containing the common factor.',
        'ஒரே காரணி கிடைக்கும்படி உறுப்புகளைத் தொகுக்க.',
        r'-10x=-9x-x',
        r'3x(x-3)-(x-3)=0')

    add('3.1/5', 1, '2 4 6 13',
        'For four roots, choosing one negative root term from the four factors gives the cubic coefficient. Choosing two gives positive pair products. First divide by the leading coefficient.',
        'நான்கு காரணிகளில் ஒன்றிலிருந்து மட்டும் மூலத்தின் எதிரெண்ணை எடுத்தால் முப்படி உறுப்பின் கெழு கிடைக்கும். இரண்டிலிருந்து எடுத்தால் சோடிப் பெருக்கல்களுக்கு நேர்மக் குறி வரும். முதலில் முதன்மைக் கெழுவால் வகுக்க.',
        r'S_1=\sum_i r_i,\quad S_2=\sum_{i<j}r_ir_j',
        r'x^4-S_1x^3+S_2x^2+\cdots',
        check='For the normalized quartic the first two power sums satisfy s₁=4 and s₂−4s₁+6=0.')
    add('3.1/5', 2, '6 11 12',
        'Each cross product occurs in both orders in the square.',
        'கூடுதலின் வர்க்கத்தில் ஒவ்வொரு சோடிப் பெருக்கலும் இரு வரிசைகளில் வரும்.',
        r'S_1^2=\sum_i r_i^2+2S_2',
        r'\sum_i r_i^2=4^2-2(3)=16-6')

    add('3.1/6', 1, '2 4 5 13 19',
        'For a monic cubic, match the alternating coefficients with the root sum, pair sum and product. The nonzero product rules out a zero ratio parameter.',
        'முதன்மைக் கெழு ஒன்றான முப்படிக் கோவையின் கெழுக்களை மாறி வரும் குறிகளுடன் மூலங்களின் கூடுதல், சோடிப் பெருக்கல்களின் கூடுதல், மூன்றின் பெருக்கல் ஆகியவற்றுடன் ஒப்பிடுக. பெருக்கல் பூச்சியமில்லை என்பதால் விகிதத்திற்கான மாறியும் பூச்சியமில்லை.',
        r'x^3-S_1x^2+S_2x-S_3',
        r'(S_1,S_2,S_3)=(9,14,-24)',
        r'3t\cdot2t\cdot r\ne0',
        check='6+4−1=9, 24−6−4=14 and 6·4·(−1)=−24. At t=7/19 all three roots would be positive.')
    add('3.1/6', 2, '6 11 12 13',
        'Collect the two products containing the third root before substituting it.',
        'மூன்றாம் மூலம் இடம்பெறும் இரு பெருக்கல்களையும் முதலில் சேர்த்துப் பின் பிரதியிடுக.',
        r'(3t)(2t)+(3t+2t)r=14',
        r'6t^2+45t-25t^2=14', replace=1)
    add('3.1/6', 3, '11 12 13',
        'Split the middle term and take out the common factor.',
        'நடு உறுப்பைப் பிரித்துப் பொதுக் காரணியை வெளியே எடுக்க.',
        r'19t^2-38t-7t+14=0',
        r'19t(t-2)-7(t-2)=0')
    add('3.1/6', 4, '12 15 23',
        r'For «t=\dfrac7{19}», all three roots would be positive. Their product would then be positive, contradicting the required product.',
        r'«t=\dfrac7{19}» எனில் மூன்று மூலங்களும் மிகையெண்கள். அவற்றின் பெருக்கற்பலனும் மிகையெண்ணாகும். இது கொடுக்கப்பட்ட பெருக்கற்பலனுக்கு முரண்.',
        r'3t=\dfrac{21}{19},\quad 2t=\dfrac{14}{19}',
        r'r=9-\dfrac{35}{19}=\dfrac{171-35}{19}=\dfrac{136}{19}>0')
    add('3.1/6', 5, '6 11 23',
        r'This leaves «t=2». Evaluate each root.',
        r'எனவே «t=2» மட்டுமே எஞ்சுகிறது. ஒவ்வொரு மூலத்தையும் காண்க.',
        r'3(2)=6,\quad 2(2)=4,\quad 9-5(2)=-1')

    add('3.1/7', 1, '2 5 14 19 20',
        'Compare the constant terms in the factored cubic. For the sum to exist, no root can vanish. Multiply each fraction by the missing root over itself.',
        'காரணிப்படுத்திய முப்படிக் கோவையின் மாறிலி உறுப்புகளை ஒப்பிடுக. கூடுதல் வரையறுக்கப்பட எந்த மூலமும் பூச்சியமாகக் கூடாது. ஒவ்வொரு பின்னத்தின் தொகுதியையும் பகுதியையும் விடுபட்ட மூலத்தால் பெருக்குக.',
        r'a\ne0,\quad d=-a\alpha\beta\gamma\ne0',
        r'\dfrac{\alpha}{\beta\gamma}\cdot\dfrac{\alpha}{\alpha}=\dfrac{\alpha^2}{\alpha\beta\gamma}',
        check='Multiplying the result by −d/a recovers b²/a²−2c/a. For d=0 a denominator vanishes.')
    add('3.1/7', 2, '2 6 12',
        'The square of the root sum includes each pair product twice. Read both sums after dividing the polynomial by its leading coefficient.',
        'மூலங்களின் கூடுதலின் வர்க்கத்தில் ஒவ்வொரு சோடிப் பெருக்கலும் இருமுறை வரும். கோவையை முதன்மைக் கெழுவால் வகுத்து இரு கூடுதல்களையும் காண்க.',
        r'\alpha+\beta+\gamma=-\dfrac ba',
        r'\alpha\beta+\beta\gamma+\gamma\alpha=\dfrac ca',
        r'\sum\alpha^2=\left(-\dfrac ba\right)^2-2\cdot\dfrac ca')
    add('3.1/7', 3, '12 13 14',
        'Multiply by the reciprocal of the root product, then cancel one nonzero leading coefficient.',
        'மூலங்களின் பெருக்கற்பலனின் தலைகீழியால் பெருக்கி, பொதுவாக உள்ள பூச்சியமற்ற முதன்மைக் கெழுவை நீக்குக.',
        r'\dfrac{b^2-2ac}{a^2}\cdot\dfrac{-a}{d}=\dfrac{-(b^2-2ac)}{ad}')

    add('3.1/8', 1, '2 4 6 13',
        'Write the quartic as twice the product of four monic linear factors. The cubic coefficient uses one minus sign, the constant four.',
        'முதன்மைக் கெழு ஒன்றான நான்கு நேரியல் காரணிகளின் பெருக்கலை இரண்டால் பெருக்குக. முப்படி உறுப்பின் கெழுவுக்கு ஓர் எதிர்மக் குறியும் மாறிலி உறுப்பிற்கு நான்கும் வருகின்றன.',
        r'-2(\alpha+\beta+\gamma+\delta)=5',
        r'2(-1)^4\alpha\beta\gamma\delta=8',
        check='The new sum is 4−5/2=3/2 and product is −10. Multiplying x²−3x/2−10 by 2 recovers the answer.')
    add('3.1/8', 3, '11 12 13',
        'Multiply by each term of the second factor and add the two linear terms.',
        'இரண்டாம் காரணியின் ஒவ்வோர் உறுப்பாலும் பெருக்கி இரு நேரியல் உறுப்புகளையும் சேர்க்க.',
        r'2x^2+5x-8x-20=0')

    add('3.1/9', 1, '6 11 13 14',
        'Evaluate both equations at the same root. Subtract the first equation from the second so the squared terms cancel.',
        'இரு சமன்பாடுகளிலும் ஒரே மூலத்தைப் பிரதியிடுக. இரண்டாவதிலிருந்து முதலாவதைக் கழிக்க வர்க்க உறுப்புகள் நீங்கும்.',
        r'r^2+pr+q=0,\quad r^2+p^\prime r+q^\prime=0',
        r'(p^\prime-p)r+(q^\prime-q)=0',
        check='Writing q=−r(r+p) and q′=−r(r+p′) yields both formulas when defined. Equal constants with p≠p′ force q=q′=r=0.')
    add('3.1/9', 2, '5 19 20',
        'Equal linear coefficients would also force equal constants, giving the same equation. For different equations the division is valid.',
        'நேரியல் கெழுக்கள் சமமெனில் மாறிலிகளும் சமமாகி இரு சமன்பாடுகளும் ஒன்றாகும். எனவே வெவ்வேறு சமன்பாடுகளுக்கு வகுத்தல் செல்லும்.',
        r'p^\prime=p\implies q-q^\prime=0')
    add('3.1/9', 3, '11 12 14',
        'This time eliminate the constant terms, then factor out the common root without dividing by it.',
        'இம்முறை மாறிலி உறுப்புகளை நீக்குக. பொது மூலத்தால் வகுக்காமல் அதைப் பொதுக் காரணியாக எடுக்க.',
        r'q^\prime r^2+pq^\prime r+qq^\prime=0',
        r'qr^2+p^\prime qr+qq^\prime=0',
        r'(q^\prime-q)r^2+(pq^\prime-p^\prime q)r=0')
    add('3.1/9', 4, '19 20',
        'A zero root forces both constants to vanish. With different constants we can cancel the root and then divide by their difference.',
        'பூச்சியம் மூலமெனில் இரு மாறிலிகளும் பூச்சியமாகும். மாறிலிகள் வேறுபட்டால் பொதுமூலத்தை நீக்கி மாறிலிகளின் வித்தியாசத்தால் வகுக்கலாம்.',
        r'r=0\implies q=q^\prime=0',
        r'(q-q^\prime)r=pq^\prime-p^\prime q')
    add('3.1/10', 2, '5 18 23 32 36',
        'Both pieces have positive length. Cubing is reversible for real numbers because every real number has exactly one real cube root.',
        'இரு துண்டுகளின் நீளங்களும் நேர்மம். ஒவ்வொரு மெய்யெண்ணிற்கும் ஒரே ஒரு மெய்க் கனமூலம் இருப்பதால் கனப்படுத்திய பிறகும் மூலச் சமன்பாட்டை மீட்டுப் பெறலாம்.',
        r'0<x<12\implies 12-x>0',
        r'\left(\sqrt[3]{12-x}\right)^3=12-x', at=1,
        check='x³+x−12 rises strictly from −2 to 18 on [2,3]. The unique zero belongs to (0,12).')


def _conjugates(add):
    add('3.2/1', 1, '2 5 6 19 36',
        'In the quadratic formula the sign of the discriminant controls the square root. The leading coefficient is always nonzero.',
        'இருபடிச் சமன்பாட்டின் மூல வாய்பாட்டில் பண்புகாட்டியின் குறியே வர்க்கமூலத்தின் தன்மையைத் தீர்மானிக்கும். முதன்மைக் கெழு எப்போதும் பூச்சியமற்றது.',
        r'\Delta=b^2-4ac,\quad x=\dfrac{-b\pm\sqrt\Delta}{2a}',
        r'a=2,\quad b=c=k',
        check='k<0 gives two negative factors, k>8 two positive and 0<k<8 opposite signs. At k=0,8 the squares are 2x² and 2(x+2)².')
    add('3.2/1', 2, '13 21 36',
        'Outside the interval the two factors have the same sign. At each endpoint exactly one is zero.',
        'இடைவெளிக்கு வெளியே இரு காரணிகளும் ஒரே குறியுடையவை. ஒவ்வொரு முனையிலும் ஒரு காரணி மட்டும் பூச்சியம்.',
        r'k<0\implies k-8<0', r'k>8\implies k>0')

    for key, a, b, square, total in (
        ('3.2/2', '2', r'\sqrt3', '3', '7'),
        ('3.2/3', '3', '2', '4', '13')
    ):
        add(key, 1, '2 3 5 24',
            'For a polynomial with rational coefficients, conjugation leaves each coefficient unchanged. Hence conjugating the equation gives another zero.',
            'விகிதமுறு கெழுக்களைக் கொண்ட பல்லுறுப்புக்கோவையில் ஒவ்வொரு கெழுவின் இணையும் அதே எண்ணாகும். எனவே சமன்பாட்டின் இணையை எடுத்தால் இன்னொரு பூச்சியமாக்கி கிடைக்கும்.',
            r'P(z)=0\implies P(\bar z)=\overline{P(z)}=0',
            check=f'The shifted square equals −{square} at each conjugate. The constant is {a}²+{square}={total}. A nonzero rational linear polynomial has only a rational root.')
        add(key, 2, '11 12 13 15',
            'Apply the difference of squares with the real part shifted to zero. The square of the imaginary unit accounts for the plus sign.',
            'மெய்ப்பகுதியைக் கழித்த பின் வர்க்கங்களின் வித்தியாச வாய்பாட்டைப் பயன்படுத்துக. கற்பனை அலகின் வர்க்கம் எதிர் ஒன்று என்பதால் கூட்டல் குறி கிடைக்கிறது.',
            rf'u=x-{a},\quad v={b}i,\quad v^2=-{square}',
            r'(u-v)(u+v)=u^2-v^2',
            rf'=x^2-2({a})x+{a}^2+{square}')
    add('3.2/4', 1, '11 12 13 18 23',
        'Start at the specified root. Squaring supplies necessary equations, so we must still justify which other roots are forced.',
        'கொடுத்த மூலத்திலிருந்து தொடங்குக. வர்க்கப்படுத்துவதால் தேவையான நிபந்தனைகளே கிடைக்கும். வேறு எந்த மூலங்கள் கட்டாயம் என்பதையும் நிறுவ வேண்டும்.',
        r'x^2=5+3-2\sqrt5\sqrt3',
        check='The two squared values 8±2√15 are positive, distinct and multiply to 4. The irrationality argument forces both signs of each radical.')
    add('3.2/4', 2, '11 12 13',
        'Square the difference and move the constant to the left.',
        'வித்தியாசத்தை வர்க்கப்படுத்தி மாறிலியை இடப்புறம் கொண்டுவருக.',
        r'x^2-8=-2\sqrt{15}',
        r'(-2\sqrt{15})^2=4(15)=60',
        r'x^4-16x^2+64-60=0', replace=1)
    add('3.2/4', 3, '5 21 22 24 25',
        'Here is why the signs are independent. If the second radical had this rational representation, the irrational part after squaring would have to vanish. Neither remaining case is possible, since a rational square has only even prime exponents.',
        'குறிகள் தனித்தனியாக மாறுவதன் காரணத்தைக் காண்போம். இரண்டாம் வர்க்கமூலத்தைக் கீழுள்ளவாறு எழுத முடிந்தால் வர்க்கப்படுத்திய பின் விகிதமுறாப் பகுதி பூச்சியமாக வேண்டும். விகிதமுறு எண்ணின் வர்க்கத்தில் பகாக் காரணிகளின் அடுக்குகள் இரட்டைப்படை என்பதால் இரு நேர்வுகளும் இயலாது.',
        r'\sqrt3=a+b\sqrt5,\quad a,b\in\mathbb Q',
        r'3=a^2+5b^2+2ab\sqrt5',
        r'2ab\sqrt5=3-a^2-5b^2\in\mathbb Q\Rightarrow 2ab=0',
        r'b=0\Rightarrow a^2=3',
        r'a=0\Rightarrow 5b^2=3\Rightarrow b^2=\dfrac35')
    add('3.2/4', 3, '21 22 24 31',
        r'Let «u=\sqrt5», «v=\sqrt3». Write a value as «(A+Bu)+(C+Du)v». Two different representations would express «v» using only rational numbers and «u», which we just ruled out. Thus the representation is unique. Each sign choice keeps the two square relations, so sums and products, including the polynomial evaluation, obey the same substitution. All four values are distinct since the two positive radicals differ.',
        r'«u=\sqrt5», «v=\sqrt3» என்க. «(A+Bu)+(C+Du)v» என்ற வடிவில் எழுதுக. ஒரே மதிப்புக்கு வெவ்வேறு வடிவங்கள் இருந்தால் அவற்றைக் கழித்து «v» ஐ «u» மற்றும் விகிதமுறு எண்களால் எழுதலாம். இது இயலாது எனக் கண்டோம். ஆகவே இந்த வடிவம் தனித்தது. குறிகளை மாற்றினாலும் இரு வர்க்கத் தொடர்புகளும் மாறுவதில்லை. எனவே கூட்டல், பெருக்கல் மற்றும் கோவையின் மதிப்பிலும் அதே குறி மாற்றங்களைச் செய்யலாம். இரு மிகை வர்க்கமூலங்களும் வெவ்வேறானவை என்பதால் நான்கு மதிப்புகளும் வெவ்வேறானவை.',
        r'u=\sqrt5,\quad v=\sqrt3,\quad u^2=5,\ v^2=3',
        r'A+Bu+Cv+Duv,\quad A,B,C,D\in\mathbb Q',
        r'P(u-v)=0\implies P(\pm u\pm v)=0')
    add('3.2/5', 2, '5 6 19 20 33 34 37',
        'Since the focal distance is positive, solve for the horizontal coordinate without dividing by either line coefficient. This also covers vertical lines.',
        'குவியத் தொலைவு நேர்மம். எனவே நேர்க்கோட்டின் கெழுக்களால் வகுக்காமல் கிடைமட்ட ஆயத்தைக் காணலாம். இதனால் செங்குத்துக் கோடுகளும் அடங்கும்.',
        r'4a>0,\quad x=\dfrac{y^2}{4a}',
        r'A\left(\dfrac{y^2}{4a}\right)+By+C=0',
        check='For x=a, y²=4a² gives the two distinct points (a,±2a). If A=0 there is exactly one y because B is nonzero.')
    add('3.2/5', 3, '33 37',
        'The upper bound can be reached. The vertical line through the focus meets the parabola on both sides of its axis.',
        'மேல்வரம்பை அடைய முடியும். குவியம் வழியே செல்லும் செங்குத்துக் கோடு பரவளையத்தை அதன் அச்சின் இருபுறமும் வெட்டும்.',
        r'x=a\implies y^2=4a^2\implies y=\pm2a', at=1)


def _synthetic(add, key, step, root, coefficients, products, bottom, check, *, at=0):
    """One cubic division. The two numeric rows are independently authored."""
    add(key, step, '6 11 12 13 15 30',
        'In synthetic division, bring down the leading coefficient. Multiply each result by the root on the left and add the next coefficient. The last zero confirms the factor. The preceding entries give the quotient.',
        'தொகுமுறை வகுத்தலில் முதன்மைக் கெழுவைக் கீழே எழுதுக. ஒவ்வொரு விடையையும் இடப்புறமுள்ள மூலத்தால் பெருக்கி அடுத்த கெழுவுடன் கூட்டுக. கடைசிப் பூச்சியம் காரணியை உறுதிப்படுத்துகிறது. அதற்கு முந்தைய எண்கள் ஈவின் கெழுக்கள்.',
        r'\begin{array}{r|rrrr}'+root+'&'+coefficients+r'\\&&'+products+r'\\\hline &'+bottom+r'&0\end{array}',
        at=at, check=check)


def _root_tests(add):
    add('3.3/1', 2, '11 12 15',
        'Double the linear factor for the fractional root. Group the given terms to extract it, then use the difference of squares.',
        'பின்ன மூலத்தின் நேரியல் காரணியை இரட்டிப்பாக்குக. உறுப்புகளைத் தொகுத்து அக்காரணியைப் பிரித்தெடுத்து வர்க்கங்களின் வித்தியாச வாய்பாட்டைப் பயன்படுத்துக.',
        r'2\left(x-\dfrac12\right)=2x-1',
        r'x^2(2x-1)-9(2x-1)=0',
        r'x^2-9=(x-3)(x+3)',
        check='Expanding (2x−1)(x²−9) yields the given coefficients. −3 and 3 sum to zero.')
    add('3.3/2', 1, '2 6 12 13 14',
        'The differences cancel in the sum. For a cubic take the negative of the second coefficient divided by the first.',
        'கூட்டும்போது பொது வித்தியாச உறுப்புகள் நீங்கும். முப்படிக் கோவையில் இரண்டாம் கெழுவின் எதிரெண்ணை முதற்கெழுவால் வகுக்க.',
        r'(a-d)+a+(a+d)=-\dfrac{-36}9', at=1,
        check='The product is 16/9 and the pair sum 8/9+4/3+8/3=44/9. Consecutive differences are 2/3.')
    add('3.3/2', 2, '11 12 15 19 21',
        'The outer roots multiply to a difference of squares. Divide the product by the nonzero middle root.',
        'இரு ஓர மூலங்களின் பெருக்கல் வர்க்கங்களின் வித்தியாசம். மூன்றின் பெருக்கலைப் பூச்சியமற்ற நடு மூலத்தால் வகுக்க.',
        r'(a-d)(a+d)=a^2-d^2',
        r'a=\dfrac43\ne0,\quad a(a^2-d^2)=-\dfrac{-16}9',
        r'a^2-d^2=\dfrac{16}9\cdot\dfrac34=\dfrac43', replace=1)

    add('3.3/3', 1, '2 4 5 6 19',
        'The constant is nonzero, so none of the roots or their ratios vanishes. Compare the coefficients after division by three. The sum is nonzero, permitting division by it.',
        'மாறிலி பூச்சியமில்லை. எனவே எந்த மூலமும் அவற்றின் விகிதமும் பூச்சியமல்ல. மூன்றால் வகுத்துக் கெழுக்களை ஒப்பிடுக. மூலங்களின் கூடுதல் பூச்சியமல்ல என்பதால் அதனால் வகுக்கலாம்.',
        r'S_1=-\dfrac{-26}3\ne0,\quad S_2=\dfrac{52}3')
    _synthetic(add, '3.3/3', 2, '2', '3&-26&52&-24', '6&-40&24', '3&-20&12',
               'The quotient splits by −20x=−18x−2x. The three roots multiply to 8, with successive ratio 3.')
    add('3.3/3', 2, '12 15',
        'Split the linear term to bring out the factor for six.',
        'ஆறுக்குரிய காரணி கிடைக்க நேரியல் உறுப்பைப் பிரிக்க.',
        r'\begin{aligned}&3x^2-18x-2x+12\\&=3x(x-6)-2(x-6)\end{aligned}', at=1)
    add('3.3/4', 1, '2 6 13',
        'The coefficient of the square fixes the root sum independently of the constant.',
        'வர்க்க உறுப்பின் கெழுவிலிருந்து மாறிலியின் உதவியின்றி மூலங்களின் கூடுதலைக் காணலாம்.',
        r'S_1=-\dfrac{-6}2=3')
    _synthetic(add, '3.3/4', 3, '2', '2&-6&3&2', '4&-4&-2', '2&-2&-1',
               'The remaining roots sum to 1 and multiply to −1/2. Multiplying by x−2 reproduces the cubic with k=2.')
    add('3.3/4', 4, '11 12 21',
        'Multiply by two, move the constant to the right and add one to both sides. Both signs solve the resulting square.',
        'இரண்டால் பெருக்கி மாறிலியை வலப்புறம் மாற்றி இருபுறமும் ஒன்றைக் கூட்டுக. கிடைக்கும் வர்க்கத்திற்கு இரு குறிகளும் பொருந்தும்.',
        r'4x^2-4x=2', r'4x^2-4x+1=2+1',
        r'(2x-1)^2=3\implies2x-1=\pm\sqrt3', replace=1)

    add('3.3/5', 2, '6 11 12 16',
        'Even powers contribute to the rational part. Remove one radical from each odd power to obtain its coefficient.',
        'இரட்டைப்படை அடுக்குகள் விகிதமுறு பகுதியைத் தரும். ஒற்றைப்படை அடுக்குகளில் ஒரு வர்க்கமூலத்தைப் பொதுக் காரணியாக எடுத்துக் கெழுவைக் காண்க.',
        r'A=27-5(9)-39(3)+135=0',
        r'B=-3(9)+22(3)-39=0',
        check='For D=(x²−2x+5)(x²−3), direct subtraction gives P−(x²−x)D=−9D. The last quadratic has discriminant 37.')
    add('3.3/5', 3, '11 13 15',
        'Each pair gives a difference of squares. The square of the imaginary part contributes a negative number.',
        'ஒவ்வொரு சோடியும் வர்க்கங்களின் வித்தியாசம் தரும். கற்பனை உறுப்பின் வர்க்கம் எதிர்மம்.',
        r'(x-1-2i)(x-1+2i)=(x-1)^2-(2i)^2',
        r'(2i)^2=-4')
    add('3.3/5', 4, '11 12 13 15',
        'Call the product of these factors D. Cancel the leading term at each division step by subtracting a multiple of D. The final remainder is zero.',
        'இக்காரணிகளின் பெருக்கலை D என்க. வகுத்தலின் ஒவ்வொரு படியிலும் முதன்மை உறுப்பை நீக்க D-இன் மடங்கைக் கழிக்க. இறுதி மீதி பூச்சியம்.',
        r'\begin{aligned}D&=(x^2-2x+5)(x^2-3)\\&=x^4-2x^3+2x^2+6x-15\end{aligned}',
        r'\begin{aligned}R&=P-x^2D\\&=-x^5-7x^4+16x^3\\&\quad-24x^2-39x+135\end{aligned}',
        r'\begin{aligned}R-(-x)D&=-9x^4+18x^3-18x^2\\&\quad-54x+135=-9D\end{aligned}')
    add('3.3/5', 5, '12 21 38',
        'Multiply by four and add one to both sides. Each of the three quadratic factors supplies two zeros.',
        'நான்கால் பெருக்கி இருபுறமும் ஒன்றைக் கூட்டுக. மூன்று இருபடிக் காரணிகளில் ஒவ்வொன்றும் இரு பூச்சியமாக்கிகளைத் தரும்.',
        r'4(x^2-x)=4(9)', r'4x^2-4x+1=36+1', r'2x-1=\pm\sqrt{37}', replace=1)

    _synthetic(add, '3.3/6-i', 2, '1', '2&-9&10&-3', '2&-7&3', '2&-7&3',
               'Values of 2x³−9x²+10x at 1/2,1,3 are 1/4−9/4+5, 2−9+10, 54−81+30, all 3.')
    _synthetic(add, '3.3/6-ii', 2, '-1', '8&-2&-7&3', '-8&10&-3', '8&-10&3',
               '−1+1/2+3/4=1/4, pair sum −7/8, product −3/8. These give the normalized cubic.')
    for part, n, split, grouped in (
        ('i', '1', '-7x=-6x-x', '2x(x-3)-(x-3)'),
        ('ii', '-1', '-10x=-6x-4x', '2x(4x-3)-(4x-3)')
    ):
        add('3.3/6-'+part, 1, '2 5 15 29',
            'After bringing all terms to the left the coefficients are integers. A possible integer root divides the constant, so test this divisor first.',
            'எல்லா உறுப்புகளையும் இடப்புறம் கொண்டுவந்தபின் கெழுக்கள் முழு எண்கள். முழு எண் மூலம் மாறிலியை வகுக்கும் என்பதால் முதலில் இவ்வகுத்தியைச் சோதிக்க.',
            n+r'\mid 3')
        add('3.3/6-'+part, 2, '11 13 15',
            'Split the middle term and group so the two binomials agree.',
            'இரு ஈருறுப்புக் காரணிகளும் ஒத்திருக்குமாறு நடு உறுப்பைப் பிரித்துத் தொகுக்க.',
            split, grouped+('=0' if part == 'i' else '=(2x-1)(4x-3)'), at=1, replace=0 if part == 'i' else 1)

    add('3.3/7', 2, '12 15 21 38',
        'Find two numbers whose product is the constant and whose sum is the linear coefficient. Both resulting squares are positive.',
        'பெருக்கற்பலன் மாறிலியாகவும் கூடுதல் நேரியல் கெழுவாகவும் அமைய இரு எண்களைக் காண்க. கிடைக்கும் இரு வர்க்க மதிப்புகளும் நேர்மம்.',
        r'(-5)(-9)=45,\quad -5-9=-14',
        check='Substituting y=5,9 yields 25−70+45=0 and 81−126+45=0. Two nonzero distinct squares give four roots.')

    add('3.4/1-i', 1, '3 11 12 29',
        'Look for equal sums among the constants. Each sum is the coefficient of the linear term of its product.',
        'மாறிலிகளின் கூடுதல் சமமாகும் சோடிகளைக் காண்க. ஒவ்வொரு கூடுதலும் அதற்குரிய பெருக்கலில் நேரியல் உறுப்பின் கெழுவாகும்.',
        r'-5+4=-1,\quad-7+6=-1',
        check='Both y=6 and y=56 give product 504. The pairs 3,−2 and 8,−7 sum to 1 and multiply to −6 and −56.')
    add('3.4/1-i', 2, '11 12 15',
        'Expand and subtract the right side. The new constants must sum to negative sixty-two and multiply to the remaining constant.',
        'விரித்து வலப்பக்க மதிப்பைக் கழிக்க. புதிய மாறிலிகளின் கூடுதல் எதிர்ம அறுபத்திரண்டாகவும் பெருக்கல் எஞ்சிய மாறிலியாகவும் இருக்க வேண்டும்.',
        r'-(20+42)y=-62y', r'20(42)-504=840-504=336',
        r'6+56=62,\quad 6(56)=336', at=2)
    add('3.4/1-ii', 1, '3 11 12 15 38',
        'The two pairs have the same midpoint. Subtract it first and use the product of a sum and a difference.',
        'இரு சோடிகளுக்கும் நடுப்புள்ளி ஒன்றே. அதை முதலில் கழித்துக் கூட்டல், கழித்தல் காரணிகளின் பெருக்கல் வாய்பாட்டைப் பயன்படுத்துக.',
        r'\dfrac{4+2}2=\dfrac{7-1}2=3,\quad u=x-3',
        r'(u-1)(u+1)=u^2-1',
        r'(u-4)(u+4)=u^2-16',
        check='The original product minus 16 is (x−3)²((x−3)²−17). Exactly two factors vanish at 3.')
    add('3.4/1-ii', 2, '12 14 19 20',
        'Cancel the equal constants by subtraction. Dividing by the variable would lose the zero branch.',
        'இருபுறமும் சமமான மாறிலியைக் கழித்துப் போக்குக. மாறியால் வகுத்தால் அதன் பூச்சிய மதிப்பு விடுபடும்.',
        r'y^2-16y-y+16=16', at=2)

    add('3.4/2', 1, '3 11 12 29',
        'Group the two factors with leading coefficient two. Their linear coefficient equals their quadratic coefficient, as it does for the other pair.',
        'முதன்மைக் கெழு இரண்டாக உள்ள காரணிகளைச் சேர்க்க. அவற்றின் பெருக்கலில் நேரியல், இருபடி உறுப்புகளின் கெழுக்கள் சமம். மற்ற சோடிக்கும் அவ்வாறே.',
        r'4x^2+6x-2x-3=4x^2+4x-3',
        r'x^2-2x+3x-6=x^2+x-6',
        check='At y=2 the product is 5(−4)=−20. At y=19/4 it is 16(−5/4)=−20. Both branches yield two distinct roots.')
    add('3.4/2', 3, '11 12 15',
        'The two middle coefficients add to negative twenty-seven and multiply to four times thirty-eight. Regroup to show the same factor twice.',
        'நடு உறுப்பைப் பிரிக்க, கூடுதல் எதிர்ம இருபத்தேழாகவும் பெருக்கல் நான்கு மடங்கு முப்பத்தெட்டாகவும் இருக்க வேண்டும். பொதுக் காரணி கிடைக்கத் தொகுக்க.',
        r'4y^2-8y-19y+38=0',
        r'4y(y-2)-19(y-2)=0')
    add('3.4/2', 5, '6 12 21',
        'Clear the denominator, add one to complete the square, then divide both branches by two.',
        'பகுதியை நீக்கி, முழு வர்க்கமாக்க ஒன்றைக் கூட்டுக. இரு குறிகளுக்கும் இரண்டால் வகுக்க.',
        r'x^2+x=\dfrac{19}4\implies 4x^2+4x=19',
        r'(2x+1)^2=19+1=20',
        r'2x+1=\pm2\sqrt5', replace=1)


def _higher_degree(add):
    add('3.5/1-i', 1, '12 15 23 36 38',
        'The required factors have constants with product four and sum negative five. Solving this quadratic gives candidates for the sine, not angles.',
        'காரணிகளின் மாறிலிகளின் பெருக்கல் நான்கு, கூடுதல் எதிர்ம ஐந்து. இருபடிச் சமன்பாட்டின் மூலங்கள் சைனுக்கான சாத்திய மதிப்புகள். கோணங்களை அதன் பிறகே காண வேண்டும்.',
        r't^2-5t+4=t^2-t-4t+4',
        r'=t(t-1)-4(t-1)', at=1,
        check='At sine 1 the expression is 1−5+4=0. The only unit-circle point with ordinate 1 is (0,1).')
    add('3.5/1-ii', 1, '5 11 13',
        'Subtract the whole right side. For the resulting integer polynomial an integer zero must divide four, so two is a candidate.',
        'வலப்பக்கம் முழுவதையும் கழிக்க. கிடைக்கும் முழு எண் கெழுக்களுள்ள கோவையின் முழு எண் மூலம் நான்கை வகுக்கும். எனவே இரண்டைச் சோதிக்கலாம்.',
        r'-(29x^2-4)=-29x^2+4')
    _synthetic(add, '3.5/1-ii', 2, '2', '12&-29&8&4', '24&-10&-4', '12&-5&-2',
               'The quotient factors multiply to 12x²+3x−8x−2. Multiplying by x−2 returns the normalized cubic.')
    add('3.5/1-ii', 2, '11 12 15',
        'Split the middle term and take out the common binomial.',
        'நடு உறுப்பைப் பிரித்துப் பொது ஈருறுப்புக் காரணியை எடுக்க.',
        r'12x^2+3x-8x-2=0', r'3x(4x+1)-2(4x+1)=0', at=1)
    for part, divisors, check in (
        ('i', r'p\mid(-1),\quad q\mid 2', 'Testing −1, 1/2, −1/2 gives −4, −1 and −3/2 respectively. Only 1 gives zero.'),
        ('ii', r'p\mid 1,\quad q\mid 1', 'The eighth powers of both integers are 1. The resulting values −1 and 5 are nonzero.')
    ):
        add('3.5/2-'+part, 1, '2 4 5 19 21',
            'The coefficients are integers. For a rational zero in lowest terms, its numerator divides the constant and its positive denominator divides the leading coefficient. Keep both numerator signs.',
            'கெழுக்கள் முழு எண்கள். சுருக்கிய வடிவிலுள்ள விகிதமுறு மூலத்தின் தொகுதி மாறிலியையும் நேர்மப் பகுதி முதன்மைக் கெழுவையும் வகுக்கும். தொகுதிக்கு இரு குறிகளையும் எடுக்க.',
            r'x=\dfrac pq,\quad q>0,\quad\gcd(p,q)=1', divisors, check=check)
    add('3.5/2-i', 2, '11 12 15',
        'Keep the zero coefficient of the linear term. Bring down two, then multiply by one and add the next coefficient at each step.',
        'நேரியல் உறுப்பின் பூச்சியக் கெழுவையும் எழுதுக. இரண்டைக் கீழே எழுதிப் பின்னர் ஒவ்வொரு படியிலும் ஒன்றால் பெருக்கி அடுத்த கெழுவுடன் கூட்டுக.',
        r'\begin{array}{r|rrrr}1&2&-1&0&-1\\&&2&1&1\\\hline &2&1&1&0\end{array}', at=1)
    add('3.5/3', 2, '11 12 15 19 20',
        'The reciprocal is defined, so multiplication by the power cannot introduce zero. Split the middle coefficient into one and negative sixty-four.',
        'தலைகீழி வரையறுக்கப்பட்டுள்ளதால் அடுக்கின் மதிப்பால் பெருக்கும்போது பூச்சியம் புதிதாக மூலமாகாது. நடுக் கெழுவை ஒன்று, எதிர்ம அறுபத்துநான்கு எனப் பிரிக்க.',
        r't\ne0,\quad 8t^2-8=63t',
        r'8t^2+t-64t-8=0',
        r't(8t+1)-8(8t+1)=0',
        check='For p/q=3/(2n) with q odd, a negative base gives sign (−1)^p. 8(−1/8)−8(−8)=63 and 8·8−8/8=63. For integer n the denominator stays even.')
    add('3.5/3', 5, '5 11 17 21 22 23',
        'For a negative base, use absolute values to solve for its magnitude. The numerator parity determines the sign of the power. Check the negative value by substitution.',
        'எதிர்ம அடிமானத்திற்கு முதலில் தனிமதிப்பைக் கொண்டு அதன் அளவைக் காண்க. குறியைத் தொகுதியின் இரட்டைப்படை அல்லது ஒற்றைப்படைத் தன்மையே தீர்மானிக்கும். எதிர்ம மதிப்பை நேரடியாகச் சரிபார்க்க.',
        r'|x|=|t|^{\frac{2n}{3}}',
        r't=8\implies |x|=(2^3)^{\frac{2n}{3}}=4^n',
        r't=-\dfrac18\implies |x|=(2^{-3})^{\frac{2n}{3}}=4^{-n}',
        r'8\left(-\dfrac18\right)-8(-8)=-1+64=63')
    add('3.5/4', 2, '5 6 11 19',
        'Both radicals must exist, and the second excludes zero. Multiply the substituted equality by the positive first radical.',
        'இரு வர்க்கமூலங்களும் வரையறுக்கப்பட வேண்டும். இரண்டாவதால் பூச்சியம் விலக்கப்படுகிறது. பிரதியிட்ட பின் நேர்ம முதல் வர்க்கமூலத்தால் இருபுறமும் பெருக்குக.',
        r'2t+\dfrac3t=\dfrac ba+\dfrac{6a}b',
        r'2t^2+3=\dfrac ba t+\dfrac{6a}b t',
        check='With u=b/a>0, 2t+3/t equals u+6/u for t=u/2 and t=3/u. Equality requires u²=6. A negative u gives negative RHS.')
    add('3.5/4', 3, '11 12 14 15',
        'Group the cross terms so both groups contain the same binomial. The constant product is three since neither parameter vanishes.',
        'ஒரே ஈருறுப்புக் காரணி வருமாறு குறுக்குப் பெருக்கல்களைத் தொகுக்க. இரு அளவுருக்களும் பூச்சியமல்ல என்பதால் மாறிலிகளின் பெருக்கல் மூன்று.',
        r'\dfrac ba\cdot\dfrac{3a}b=3',
        r'2t\left(t-\dfrac{3a}b\right)-\dfrac ba\left(t-\dfrac{3a}b\right)=0')
    add('3.5/4', 5, '20 21 23 36',
        'On the positive branch equal squares mean equal radicals. Cross multiplication gives a single admissible ratio.',
        'நேர்ம மதிப்புகளுக்கு வர்க்கங்கள் சமமெனில் வர்க்கமூலங்களும் சமம். குறுக்குப் பெருக்கினால் ஏற்கத்தக்க ஒரே விகிதம் கிடைக்கும்.',
        r'\dfrac b{2a}=\dfrac{3a}b\iff b^2=6a^2',
        r'\dfrac ba>0\implies \dfrac ba=\sqrt6\quad(b^2=6a^2)', at=2)
    add('3.5/5-i', 1, '11 12 14 19 29',
        'At zero the polynomial equals six. Divide every term by the nonzero square and group opposite powers. The cross term in the squared sum equals two.',
        'பூச்சியத்தில் கோவையின் மதிப்பு ஆறு. ஒவ்வொரு உறுப்பையும் பூச்சியமற்ற வர்க்கத்தால் வகுத்து எதிரெதிர் அடுக்குகளைத் தொகுக்க. கூடுதலின் வர்க்கத்தில் குறுக்குப் பெருக்கல்களின் கூடுதல் இரண்டு.',
        r'\begin{aligned}&6\left(x^2+\dfrac1{x^2}\right)\\&\quad-35\left(x+\dfrac1x\right)+62=0\end{aligned}',
        r't^2=x^2+2x\cdot\dfrac1x+\dfrac1{x^2}', at=1,
        check='2+1/2=5/2 and 3+1/3=10/3. Multiplying (2x²−5x+2)(3x²−10x+3) gives the printed coefficients.')
    add('3.5/5-i', 2, '12 15',
        'Subtract twelve from sixty-two and split the middle term so the same binomial appears twice.',
        'அறுபத்திரண்டிலிருந்து பன்னிரண்டைக் கழிக்க. ஒரே ஈருறுப்புக் காரணி கிடைக்க நடு உறுப்பைப் பிரிக்க.',
        r'6t^2-20t-15t+50=0',
        r'2t(3t-10)-5(3t-10)=0', at=1)
    for step, a, b in ((3,2,5),(4,3,10)):
        add('3.5/5-i', step, '6 12 19',
            'Multiply by the denominator and the nonzero unknown to restore the quadratic.',
            'பகுதியாலும் பூச்சியமற்ற மாறியாலும் பெருக்கி இருபடிச் சமன்பாட்டைப் பெறுக.',
            rf'x+\dfrac1x=\dfrac{{{b}}}{a}\implies {a}x^2-{b}x+{a}=0', at=1)
    add('3.5/5-ii', 4, '6 11 12 20 21',
        'For the second factor multiply by four, then add nine to both sides. Take both signs.',
        'இரண்டாம் காரணிக்கு நான்கால் பெருக்கி இருபுறமும் ஒன்பதைக் கூட்டுக. இரு குறிகளையும் எடுக்க.',
        r'x^2+3x=-1', r'4x^2+12x+9=-4+9',
        r'(2x+3)^2=5\implies 2x+3=\pm\sqrt5', replace=1,
        check='The second factor takes 5 and −1 at 1 and −1, so neither root repeats. The other two numbers have sum −3 and product 1.')
    add('3.5/6', 2, '6 11 12 15 17',
        'Use the product law for powers with base two. The two positive factors of thirty-two that add to twelve are four and eight.',
        'அடிமானம் இரண்டாக உள்ள அடுக்குகளின் பெருக்கல் விதியைப் பயன்படுத்துக. முப்பத்திரண்டின் நேர்மக் காரணிகளில் கூடுதல் பன்னிரண்டாக உள்ளவை நான்கும் எட்டும்.',
        r'2^{x+2}=2^x\cdot2^2', r't^2-3(4t)+32=0', r'4(8)=32,\quad4+8=12',
        check='At x=2 the sum is 16−48+32=0 and at x=3 it is 64−96+32=0. Injectivity gives uniqueness for each power.')
    add('3.5/7', 1, '5 6 12 19 29',
        'At zero the constant survives. For every nonzero input, reversing the powers preserves the polynomial because matching coefficients agree.',
        'பூச்சியத்தில் மாறிலி எஞ்சும். இரு முனைகளிலிருந்தும் ஒத்த இடங்களின் கெழுக்கள் சமம் என்பதால் பூச்சியமற்ற உள்ளீட்டிற்கு அடுக்குகளைத் தலைகீழாக்கினாலும் கோவை மாறாது.',
        r'P(0)=6\ne0',
        r'\begin{aligned}x^4P(\dfrac1x)&=6-5x-38x^2\\&\quad-5x^3+6x^4\end{aligned}',
        check='The pair product (3x−1)(x−3)=3x²−10x+3. The second pair has product 1 and sum −5/2, yielding the complementary quadratic.')
    add('3.5/7', 3, '11 12 13 15',
        'Name the divisor «D». Divide each new leading term by the leading term of «D» and subtract the corresponding multiple. The final subtraction removes twice «D».',
        'வகுத்தியை «D» என்க. ஒவ்வொரு படியிலும் முதன்மை உறுப்பை «D» இன் முதன்மை உறுப்பால் வகுத்து அதற்குரிய மடங்கைக் கழிக்க. இறுதியில் «D» இன் இருமடங்கைக் கழிக்க.',
        r'D=3x^2-10x+3',
        r'\begin{aligned}R&=P-2x^2D\\&=15x^3-44x^2-5x+6\end{aligned}',
        r'R-5xD=6x^2-20x+6=2D', r'R-5xD-2D=0')

    add('3.6/1', 2, '2 13 18 38',
        'Descartes’ rule counts changes between successive nonzero coefficients. Skip the missing fourth power. After reversing the odd powers the changes occur only at the last three transitions.',
        'டெஸ்கார்ட்டின் விதிப்படி அடுத்தடுத்த பூச்சியமற்ற கெழுக்களின் குறிமாற்றங்களை எண்ணுக. விடுபட்ட நான்காம் அடுக்கைத் தவிர்க்க. ஒற்றைப்படை அடுக்குகளின் குறிகளை மாற்றியபின் கடைசி மூன்று இடங்களில் மட்டுமே குறி மாறும்.',
        r'(-x)^{2j}=x^{2j},\quad(-x)^{2j+1}=-x^{2j+1}',
        r'-x^3+7x^2-7x+2',
        check='Changes in P occur on entering powers 8,7,6,5. In P(−x) they occur on entering powers 2,1,0. These give bounds only.')
    add('3.6/2', 4, '11 12 33 34 37',
        'Complete the same square in both expressions. It attains zero on the common axis. Only the constant changes, lifting the second graph by ten units.',
        'இரு கோவைகளிலும் ஒரே முழு வர்க்கத்தை உருவாக்குக. அது பொது அச்சில் பூச்சியமாகும். மாறிலி மட்டும் மாறுவதால் இரண்டாம் வரைபடம் பத்து அலகுகள் மேலே நகரும்.',
        r'x^2-5x=\left(x-\dfrac52\right)^2-\dfrac{25}4',
        r'6-\dfrac{25}4=-\dfrac14,\quad 16-\dfrac{25}4=\dfrac{39}4',
        check='Discriminants 25−24=1 and 25−64=−39 give two real crossings for P and none for Q. The common axis is x=5/2.')
    add('3.6/3', 1, '2 5 13 38',
        'Descartes’ rule bounds the number of positive zeros by the sign changes after skipping missing powers. For negative zeros replace the variable by its opposite. Only the two odd powers change sign.',
        'டெஸ்கார்ட்டின் விதிப்படி விடுபட்ட அடுக்குகளைத் தவிர்த்து எண்ணிய குறிமாற்றங்களே மிகையெண் மூலங்களின் மேல்வரம்பு. குறையெண் மூலங்களுக்கு மாறியின் எதிரெண்ணைப் பிரதியிடுக. இரு ஒற்றைப்படை அடுக்குகளின் குறிகள் மட்டுமே மாறும்.',
        r'P(-x)=-x^9+5x^5+4x^4+2x^2+1',
        check='The signs have two then one changes. There is no zero root, so at most three of nine roots are real with multiplicities.')
    add('3.6/4', 1, '12 15 20 38',
        'Retain the seventh power to keep every occurrence of zero. Split the middle term of the quadratic by its sum and product.',
        'பூச்சிய மூலத்தின் மடங்கு விடுபடாமல் ஏழாம் அடுக்கை வைத்துக் கொள்க. இருபடிக் கோவையின் நடு உறுப்பைக் கூடுதல், பெருக்கல் கொண்டு பிரிக்க.',
        r'-7+2=-5,\quad(-7)(2)=-14',
        r'x^2-5x-14=x(x-7)+2(x-7)', at=1,
        check='x⁷ accounts for seven zeros. The quadratic has nonzero product −14, so it contributes one root of each sign.')
    add('3.6/5', 2, '5 20 37 38',
        'Every term before the constant is a nonnegative multiple of a square. All those squares vanish at zero, leaving the positive constant.',
        'மாறிலிக்கு முந்தைய ஒவ்வோர் உறுப்பும் ஒரு வர்க்கத்தின் நேர்ம மடங்கு. பூச்சியத்தில் எல்லா வர்க்கங்களும் பூச்சியமாகி நேர்ம மாறிலி மட்டும் எஞ்சும்.',
        r'x^8=(x^4)^2,\quad9x^6=9(x^3)^2',
        r'7x^4=7(x^2)^2,\quad5x^2\ge0',
        check='Q≥3 with equality exactly at zero. Thus x occurs only once, leaving eight non-real roots counted with multiplicity.')


def _examples(add):
    add('E3.1', 1, '2 6 13 19',
        'Divide by the nonzero leading coefficient. The linear coefficient is the negative sum because each linear factor subtracts its root.',
        'பூச்சியமற்ற முதன்மைக் கெழுவால் வகுக்க. ஒவ்வொரு காரணியிலும் மூலம் கழிக்கப்படுவதால் முதல் படி உறுப்பின் கெழு மூலங்களின் கூடுதலுக்கு எதிரெண்ணாகும்.',
        r'\begin{aligned}(x-\alpha)(x-\beta)&=x^2-(\alpha+\beta)x+\alpha\beta\\&=x^2+\dfrac{43}{17}x-\dfrac{73}{17}\end{aligned}',
        check='Expanding 17(x−2)²+43(x−2)−73 gives x coefficient −68+43=−25 and constant 68−86−73=−91.')
    add('E3.1', 2, '11 12 14 41',
        'Each root gains two. In the product retain both cross terms, then write four in seventeenths.',
        'ஒவ்வொரு மூலத்துடனும் இரண்டைக் கூட்டுக. பெருக்கலில் இரு குறுக்குப் பெருக்கற்பலன்களையும் சேர்த்துப் பகுதி பதினேழாக நான்கை எழுதுக.',
        r'\begin{aligned}S&=\alpha+\beta+2+2\\&=\dfrac{-43+68}{17}=\dfrac{25}{17}\end{aligned}',
        r'\begin{aligned}P&=\alpha\beta+2\alpha+2\beta+4\\&=\alpha\beta+2(\alpha+\beta)+4\\&=\dfrac{-73-86+68}{17}=-\dfrac{91}{17}\end{aligned}',
        replace=1)

    add('E3.1', 3, '12 13 15 18 41',
        'Use one factor for each shifted root. Clearing the denominator preserves both roots.',
        'மாற்றிய ஒவ்வொரு மூலத்திற்கும் ஒரு காரணியை எடுக்க. பகுதியை நீக்கினாலும் இரு மூலங்களும் மாறாது.',
        r'\begin{aligned}0&=[x-(\alpha+2)][x-(\beta+2)]\\&=x^2-Sx+P\\&=x^2-\dfrac{25}{17}x-\dfrac{91}{17}\end{aligned}',
        r'17x^2-25x-91=0', replace=1)

    add('E3.2', 1, '2 6 13 19',
        'Compare like powers after dividing by two. The two minus signs give a positive sum.',
        'இரண்டால் வகுத்து ஒத்த அடுக்குகளின் கெழுக்களை ஒப்பிடுக. இரு எதிர்க்குறிகளால் கூடுதல் நேர்மமாகும்.',
        r'\begin{aligned}(x-\alpha)(x-\beta)&=x^2-(\alpha+\beta)x+\alpha\beta\\&=x^2-\dfrac72x+\dfrac{13}2\end{aligned}',
        check='At either original root t, 2t²+13=7t. Squaring and collecting gives 4t⁴+3t²+169=0.')
    add('E3.2', 2, '7 11 12 13 15 41',
        'The square of the sum contains two cross terms to remove. Use the resulting sum and product as coefficients of the expanded factors.',
        'கூடுதலின் வர்க்கத்திலிருந்து இரு குறுக்குப் பெருக்கற்பலன்களைக் கழிக்க. காரணிகளை விரிக்கும்போது கிடைக்கும் கெழுக்களில் புதிய கூடுதலையும் பெருக்கற்பலனையும் பிரதியிடுக.',
        r'(\alpha+\beta)^2=\alpha^2+2\alpha\beta+\beta^2',
        r'\begin{aligned}S&=\dfrac{49}4-2\cdot\dfrac{13}2\\&=\dfrac{49-52}4=-\dfrac34\\P&=(\alpha\beta)^2=\left(\dfrac{13}2\right)^2=\dfrac{169}4\end{aligned}',
        r'(x-\alpha^2)(x-\beta^2)=x^2-Sx+P',
        r'x^2+\dfrac34x+\dfrac{169}4=0',
        r'4x^2+3x+169=0', replace=2)

    add('E3.3', 2, '5 11 12 19 20 41',
        r'If «r=0», a root is zero and the sum is undefined. Otherwise multiply the numerator and denominator of each fraction by the missing root.',
        r'«r=0» எனில் ஒரு மூலம் பூச்சியம் என்பதால் கூடுதல் வரையறுக்கப்படவில்லை. இல்லையெனில் ஒவ்வொரு பின்னத்தின் தொகுதியையும் பகுதியையும் அப்பகுதியில் இல்லாத மூலத்தால் பெருக்குக.',
        r'\begin{aligned}\sum\dfrac1{\beta\gamma}&=\dfrac1{\beta\gamma}+\dfrac1{\gamma\alpha}+\dfrac1{\alpha\beta}\\&=\dfrac{\alpha}{\alpha\beta\gamma}+\dfrac{\beta}{\alpha\beta\gamma}+\dfrac{\gamma}{\alpha\beta\gamma}\\&=\dfrac{\alpha+\beta+\gamma}{\alpha\beta\gamma}=\dfrac{-p}{-r}=\dfrac pr\end{aligned}',
        replace=1, check='Multiplication by the nonzero product −r reduces both sides to −p. A zero constant makes the sum undefined.')

    add('E3.4', 1, '2 4 13 19 38',
        r'Divide by «a\ne0». Picking one negative root term from the four factors gives the negative sum. Picking two gives the six positive-sign pair products, counting repeated roots separately.',
        r'«a\ne0» என்பதால் அதனால் வகுக்க. நான்கு காரணிகளுள் ஒன்றில் மட்டும் மூலத்தின் எதிரெண்ணை எடுத்தால் கூடுதலின் எதிரெண் வரும். இரண்டில் எடுத்தால் ஆறு சோடிப் பெருக்கல்களுக்கும் கூட்டல் குறி வரும். சம மூலங்களையும் தனித்தனியே எண்ணுக.',
        r'\begin{aligned}\Sigma_1&=\alpha+\beta+\gamma+\delta\\\Sigma_2&=\alpha\beta+\alpha\gamma+\alpha\delta\\&\quad+\beta\gamma+\beta\delta+\gamma\delta\end{aligned}',
        check='The 16 ordered terms of the squared sum contain four squares and two copies of each of six pair products.')
    add('E3.4', 2, '11 12 41',
        'Both orders of each pair occur in the square. Subtract each pair twice, then use a common denominator.',
        'வர்க்கத்தில் ஒவ்வொரு சோடியும் இரு வரிசைகளில் வரும். ஒவ்வொரு சோடியின் பெருக்கற்பலனையும் இருமுறை கழித்துப் பொதுப் பகுதி அமைக்க.',
        r'\begin{aligned}\alpha^2+\beta^2+\gamma^2+\delta^2&=\Sigma_1^2-2\Sigma_2\\&=\left(-\dfrac ba\right)^2-2\dfrac ca\\&=\dfrac{b^2}{a^2}-\dfrac{2ac}{a^2}\\&=\dfrac{b^2-2ac}{a^2}\end{aligned}', replace=1)

    add('E3.5', 1, '5 12 15 19 31',
        r'Take a defined ratio and a common «k\ne0». Multiply the first two factors, then distribute the third. Conversely, matching all three coefficients for that same «k» recovers the factorization and proves the ratio.',
        r'வரையறுக்கப்பட்ட விகிதத்திற்குப் பொதுவான «k\ne0» என்க. முதல் இரு காரணிகளைப் பெருக்கி மூன்றாவதால் பெருக்குக. மறுதலையாக அதே «k» மதிப்புக்கு மூன்று கெழுக்களும் பொருந்தினால் இந்தக் காரணிகள் கிடைப்பதால் விகிதமும் உறுதியாகும்.',
        r'\begin{aligned}&(x-kp)(x-kq)\\&=x^2-k(p+q)x+k^2pq\end{aligned}',
        r'\begin{aligned}&(x^2-k(p+q)x+k^2pq)(x-kr)\\&=x^3-k(p+q+r)x^2\\&\quad+k^2[pq+r(p+q)]x-k^3pqr\end{aligned}',
        check='For 1:1:1, a=−3 and c=−1 satisfy the cubed relation. The ratio also forces k=1 and b=3, so that relation alone cannot suffice.')
    add('E3.5', 2, '13 18 20 31',
        r'This consequence is necessary. It leaves «b» unchecked, so keep the three original conditions.',
        r'இவ்விளைவு தேவையான நிபந்தனை. இதனால் «b» சரிபார்க்கப்படுவதில்லை. ஆகவே மூன்று மூல நிபந்தனைகளையும் வைத்திருக்க வேண்டும்.',
        r'\begin{aligned}pqr\,a^3&=pqr[-k(p+q+r)]^3\\&=(-k^3pqr)(p+q+r)^3\end{aligned}')

    add('E3.6', 2, '7 11 12 13 41',
        'Subtract the cross terms in each square. For the square of the pair sum, each cross product contains all three roots and one repeated root.',
        'ஒவ்வொரு வர்க்கத்திலிருந்தும் குறுக்குப் பெருக்கற்பலன்களைக் கழிக்க. சோடிப் பெருக்கற்பலன்களின் கூடுதலை வர்க்கமாக்கும்போது ஒவ்வொரு குறுக்குப் பெருக்கலிலும் மூன்று மூலங்களுடன் ஒரு மூலம் மீண்டும் வரும்.',
        r"\begin{aligned}\Sigma_1'&=\Sigma_1^2-2\Sigma_2\\&=(-a)^2-2b=a^2-2b\end{aligned}",
        r'\begin{aligned}&(\alpha\beta)(\beta\gamma)+(\beta\gamma)(\gamma\alpha)\\&\quad+(\gamma\alpha)(\alpha\beta)\\&=\alpha\beta\gamma(\beta+\gamma+\alpha)\end{aligned}',
        r"\begin{aligned}\Sigma_2'&=\Sigma_2^2-2\Sigma_3\Sigma_1\\&=b^2-2(-c)(-a)=b^2-2ca\\\Sigma_3'&=(\alpha\beta\gamma)^2=(-c)^2=c^2\end{aligned}",
        replace=1, check='For cubic f the identity −f(t)f(−t)=t⁶−(a²−2b)t⁴+(b²−2ac)t²−c² checks all transformed coefficients and multiplicities.')
    add('E3.6', 3, '13 15 38',
        'Each squared root contributes one factor even if two squares coincide. Choosing one, two or three negative terms gives alternating signs.',
        'இரு வர்க்கங்கள் சமமாக இருந்தாலும் ஒவ்வொரு மூலத்தின் வர்க்கத்துக்கும் ஒரு காரணி உண்டு. ஒன்று, இரண்டு அல்லது மூன்று எதிர்க்குறி உறுப்புகளை எடுப்பதால் குறிகள் மாறி மாறி வரும்.',
        r"\begin{aligned}&(x-\alpha^2)(x-\beta^2)(x-\gamma^2)\\&=x^3-\Sigma_1'x^2+\Sigma_2'x-\Sigma_3'\end{aligned}")

    add('E3.7', 1, '11 12 15 41',
        'Use the entire constant term. Split the middle term so that both groups contain the same factor.',
        'மாறிலி உறுப்பு முழுவதையும் எடுக்க. இரு தொகுதிகளிலும் ஒரே காரணி கிடைக்க நடு உறுப்பைப் பிரிக்க.',
        r'\begin{aligned}\Delta&=(4p)^2-4(4)(p+2)\\&=16(p^2-p-2)\\&=16[p(p-2)+(p-2)]\\&=16(p+1)(p-2)\end{aligned}',
        replace=1, check='p=−1 gives (2x−1)² and p=2 gives 4(x+1)². The two simple sign changes separate the three open intervals.')
    add('E3.7', 2, '2 21 32 36 38 43',
        r'Only the two factors can change sign. In the quadratic formula a negative discriminant gives a non-real pair, zero gives equal real roots and a positive value gives distinct real roots.',
        r'இரு காரணிகளின் குறிகள் மட்டுமே மாறலாம். இருபடிச் சூத்திரத்தில் தன்மைக்காட்டி எதிர்மமெனில் மெய்யற்ற இரு மூலங்கள், பூச்சியமெனில் சம மெய் மூலங்கள், நேர்மமெனில் வெவ்வேறான மெய் மூலங்கள் கிடைக்கும்.',
        r'x=\dfrac{-4p\pm\sqrt{\Delta}}8',
        r'\begin{array}{c|ccc}p&p+1&p-2&\Delta\\\hline p<-1&-&-&+\\-1&0&-&0\\-1<p<2&+&-&-\\2&+&0&0\\p>2&+&+&+\end{array}', replace=1)

    add('E3.8', 2, '12 13 16 24 32 41',
        r'Two distinct conjugates require degree at least two. Their imaginary parts cancel in the sum. In the product use «i^2=-1».',
        r'வெவ்வேறான இரு இணைக் கலப்பெண்கள் மூலங்களாக இருக்கப் படி குறைந்தது இரண்டாக வேண்டும். கூடுதலில் கற்பனைப் பகுதிகள் நீங்கும். பெருக்கலில் «i^2=-1» எனப் பயன்படுத்துக.',
        r'S=2+2-\sqrt3i+\sqrt3i=4',
        r'P=2^2-(\sqrt3i)^2=4-3(-1)=7',
        replace=1, check='At either conjugate, (x−2)²+3=−3+3=0. The quadratic is monic and no linear polynomial can have both distinct roots.')
    add('E3.8', 3, '12 15',
        'The product has leading coefficient one and exactly the two required factors.',
        'இரு தேவையான காரணிகளின் பெருக்கலில் முதன்மைக் கெழு ஒன்று.',
        r'\begin{aligned}&(x-2+\sqrt3i)(x-2-\sqrt3i)\\&=(x-2)^2+3=x^2-4x+4+3\end{aligned}')

    add('E3.9', 3, '5 12 15 24 32',
        r'An equation «ax+b=0» with rational coefficients and «a\ne0» has a rational root. Our given root is irrational. The conjugate factors achieve degree two with rational coefficients, so this degree is minimal.',
        r'«ax+b=0» இல் கெழுக்கள் விகிதமுறு எண்களாகவும் «a\ne0» ஆகவும் இருந்தால் மூலம் விகிதமுறு எண். கொடுத்த மூலம் விகிதமுறா எண். இணைக் காரணிகளால் விகிதமுறு கெழுக்களுடன் இருபடிச் சமன்பாடு கிடைப்பதால் இதுவே குறைந்த படி.',
        r'x=-\dfrac ba\in\mathbb Q',
        r'\begin{aligned}&(x-2+\sqrt3)(x-2-\sqrt3)\\&=(x-2)^2-3=x^2-4x+4-3\end{aligned}',
        check='At x=2−√3 the squared difference (x−2)² equals 3. A nonconstant linear equation over the rationals cannot have this irrational root.')

    add('E3.10', 1, '2 4 15 18 23',
        r'Call the given root «t». A product containing «x-t» still vanishes at «t». Use a difference of squares twice to eliminate the radicals, allowing additional roots.',
        r'கொடுத்த மூலத்தை «t» என்க. «x-t» என்ற காரணியுள்ள பெருக்கற்பலன் «t» இல் பூச்சியமாகும். கூடுதல் மூலங்கள் வரலாம். வர்க்கங்களின் வித்தியாசத்தை இருமுறை பயன்படுத்தி மூலக்குறிகளை நீக்குக.',
        r'(x-t)(x+t)=x^2-t^2',
        r't^2=\dfrac{\sqrt2}{\sqrt3},\qquad t^4=\dfrac23',
        r'\begin{aligned}&\left(x-\sqrt{\dfrac{\sqrt2}{\sqrt3}}\right)\left(x+\sqrt{\dfrac{\sqrt2}{\sqrt3}}\right)\\&=x^2-\dfrac{\sqrt2}{\sqrt3}\end{aligned}', replace=1,
        check='The given positive nested radical raised to the fourth power is 2/3. Multiplying its equation by 3 preserves this root.')
    add('E3.10', 2, '11 12 18 30 41',
        'The new product already vanishes at the given root. Multiplying every term by three makes the coefficients integers.',
        'கொடுத்த மூலத்தில் புதிய பெருக்கற்பலனும் பூச்சியமாகும். ஒவ்வோர் உறுப்பையும் மூன்றால் பெருக்கினால் முழு எண் கெழுக்கள் கிடைக்கும்.',
        r'\begin{aligned}0&=(x^2-t^2)(x^2+t^2)\\&=x^4-\left(\dfrac{\sqrt2}{\sqrt3}\right)^2=x^4-\dfrac23\end{aligned}',
        r'3\left(x^4-\dfrac23\right)=3x^4-2=0', replace=1)

    add('E3.11', 2, '2 3 5 8',
        'The quadratic formula would require a real number whose square is negative. Every real square is nonnegative.',
        'இருபடிச் சூத்திரத்தின்படி ஒரு மெய்யெண்ணின் வர்க்கம் எதிர்மமாக இருக்க வேண்டும். எந்த மெய்யெண்ணின் வர்க்கமும் பூச்சியம் அல்லது நேர்மமே.',
        r'x=\dfrac{6\pm\sqrt{-20}}4,\quad t\in\mathbb R\Rightarrow t^2\ge0',
        check='Completing the square gives 2(x−3/2)²+5/2, strictly positive on the real line.')

    add('E3.12', 1, '2 11 12 14 41',
        'The two signs in the quadratic formula give the same root only when the square root is zero. Divide the resulting equation by four before expanding.',
        'இருபடிச் சூத்திரத்தில் வர்க்கமூலம் பூச்சியமாகும்போது மட்டுமே இரு குறிகளுக்கும் ஒரே மூலம் கிடைக்கும். கிடைக்கும் சமன்பாட்டை நான்கால் வகுத்தபின் விரிக்க.',
        r'\begin{aligned}0&=[2(k+2)]^2-4(1)(9k)\\&=4[(k+2)^2-9k]\end{aligned}',
        r'\begin{aligned}0&=k^2+4k+4-9k\\&=k^2-5k+4\\&=k(k-1)-4(k-1)\end{aligned}',
        replace=1, check='At k=1 and 4 the original quadratic reduces to (x+3)² and (x+6)². The factored discriminant has no other zeros.')
    add('E3.12', 2, '30 38',
        'Check both parameter values in the original quadratic. Each gives a perfect square.',
        'இரு மதிப்புகளையும் கொடுத்த இருபடிக் கோவையில் பிரதியிட்டுச் சரிபார்க்க. இரண்டிலும் முழு வர்க்கம் கிடைக்கும்.',
        r'\begin{aligned}k=1:&\quad x^2+6x+9=(x+3)^2\\k=4:&\quad x^2+12x+36=(x+6)^2\end{aligned}')

    add('E3.13', 1, '11 12 13 41',
        'Distribute the negative multiplier to every term of the constant. The squared terms in the first parameter then cancel.',
        'எதிர்மப் பெருக்கியை மாறிலியின் ஒவ்வோர் உறுப்பாலும் பெருக்குக. முதல் அளபுருவின் வர்க்க உறுப்புகள் நீங்கும்.',
        r'\begin{aligned}\Delta&=(-2p)^2-4(p^2-q^2+2qr-r^2)\\&=4p^2-4p^2+4q^2-8qr+4r^2\\&=4(q-r)^2=[2(q-r)]^2\end{aligned}',
        replace=1, check='The original expression is (x−p)²−(q−r)². The two rational roots coincide only for q=r.')
    add('E3.13', 2, '5 20 21 38',
        r'If «q<r», the two roots simply exchange order. Sums and differences of rationals are rational. When «q=r» the repeated root is «p».',
        r'«q<r» எனில் மூலங்களின் வரிசை மட்டுமே மாறும். விகிதமுறு எண்களின் கூடுதலும் வித்தியாசமும் விகிதமுறு எண்களே. «q=r» எனில் «p» இரட்டை மூலம்.',
        r'x=\dfrac{2p\pm2|q-r|}{2}=p\pm|q-r|')

    add('E3.14', 1, '5 20 33 34',
        r'Place the origin at the centre. For a vertical line «x=h», each real solution for «y» gives one point, so there are at most two. The slope equation covers all remaining lines.',
        r'வட்டத்தின் மையத்தை ஆதியாகக் கொள்க. செங்குத்துக் கோடு «x=h» எனில் «y» இன் ஒவ்வொரு மெய்த் தீர்வுக்கும் ஒரு புள்ளி கிடைக்கும். ஆகவே அதிகபட்சம் இரு புள்ளிகள். மற்ற கோடுகளுக்குச் சாய்வு வடிவத்தைப் பயன்படுத்தலாம்.',
        r'h^2+y^2=r^2\quad\Rightarrow\quad y^2=r^2-h^2',
        check='A vertical line fixes x and leaves at most two ordinates. A nonvertical line fixes one ordinate per root of a quadratic with positive leading coefficient.')
    add('E3.14', 2, '11 12 33 41',
        r'Each intersection satisfies both equations. Expanding the square shows why the coefficient of «x^2» cannot vanish. Each real «x» then determines just one value of «y».',
        r'ஒவ்வொரு வெட்டுப்புள்ளியும் இரு சமன்பாடுகளையும் நிறைவு செய்யும். வர்க்கத்தை விரித்தால் «x^2» இன் கெழு ஏன் பூச்சியமாகாது எனத் தெரியும். ஒவ்வொரு மெய் «x» மதிப்புக்கும் ஒரே ஒரு «y» மதிப்பே கிடைக்கும்.',
        r'\begin{aligned}0&=x^2+(mx+c)^2-r^2\\&=x^2+m^2x^2+2mcx+c^2-r^2\\&=(1+m^2)x^2+2mcx+c^2-r^2\end{aligned}',
        r'1+m^2\ge1>0,\quad y=mx+c', replace=1)

    add('E3.15', 2, '5 11 12 13 15 41',
        r'Real coefficients give the complex conjugate. Rational coefficients also force the surd conjugate. Use the difference of squares for each pair, then collect equal powers in their product «Q».',
        r'மெய்க் கெழுக்களால் இணைக் கலப்பெண்ணும், விகிதமுறு கெழுக்களால் இணைக் கரணியும் மூலங்களாகும். ஒவ்வொரு சோடிக்கும் வர்க்கங்களின் வித்தியாசத்தைப் பயன்படுத்தி, அவற்றின் பெருக்கற்பலன் «Q» இல் ஒத்த அடுக்குள்ள உறுப்புகளைச் சேர்க்க.',
        r'\begin{aligned}(x-2)^2-i^2&=x^2-4x+5\\(x-3)^2-(\sqrt2)^2&=x^2-6x+7\end{aligned}',
        r'\begin{aligned}Q&=(x^2-4x+5)(x^2-6x+7)\\&=x^4-(6+4)x^3\\&\quad+(7+24+5)x^2\\&\quad-(28+30)x+35\\&=x^4-10x^3+36x^2-58x+35\end{aligned}',
        replace=1, check='Multiplying the quartic by x²−3x−4 gives coefficients 1,−13,62,−126,65,127,−140. Six distinct factors account for the degree.')
    add('E3.15', 3, '11 12 15 30 38',
        r'From the given polynomial «P», subtract multiples of «Q» to remove each leading term. The final remainder is zero. The last quadratic contributes two more roots, giving six distinct roots in all.',
        r'கொடுத்த «P» இலிருந்து «Q» இன் மடங்குகளைக் கழித்து ஒவ்வொரு முறையும் முதன்மை உறுப்பை நீக்குக. இறுதி மீதி பூச்சியம். கடைசி இருபடிக் காரணி மேலும் இரு மூலங்களைத் தருவதால் மொத்தம் ஆறு வெவ்வேறான மூலங்கள் கிடைக்கும்.',
        r'\begin{aligned}P-x^2Q&=-3x^5+26x^4-68x^3\\&\quad+30x^2+127x-140\end{aligned}',
        r'\begin{aligned}P-x^2Q+3xQ&=-4x^4+40x^3-144x^2\\&\quad+232x-140=-4Q\end{aligned}',
        r'\begin{aligned}P&=Q(x^2-3x-4)\\&=Q[x(x-4)+(x-4)]\\&=Q(x+1)(x-4)\end{aligned}')

    add('E3.16', 1, '4 7 11 12 15 41',
        'Even powers let us use a single square as the new variable. Split the middle term using two numbers with sum negative nine and product twenty.',
        'எல்லா அடுக்குகளும் இரட்டைப்படை என்பதால் வர்க்கத்தைப் புதிய மாறியாக எடுக்கலாம். கூடுதல் எதிர்ம ஒன்பது, பெருக்கற்பலன் இருபது என அமையும் இரு எண்களால் நடு உறுப்பைப் பிரிக்க.',
        r'x^4=(x^2)^2=y^2',
        r'\begin{aligned}0&=y^2-9y+20\\&=y(y-4)-5(y-4)\\&=(y-4)(y-5)\end{aligned}',
        r'y\in\{4,5\}', replace=1, check='For x²=4 or 5 the original expression becomes 16−36+20=0 or 25−45+20=0. Each positive square gives two distinct roots.')
    add('E3.16', 2, '21 30 38',
        'Both values are positive. Each gives two opposite roots, accounting for all four roots of the quartic.',
        'இரு மதிப்புகளும் நேர்மமானவை. ஒவ்வொன்றுக்கும் எதிரெண்களான இரு மூலங்கள் கிடைப்பதால் நான்காம் படிச் சமன்பாட்டின் நான்கு மூலங்களும் கிடைக்கும்.',
        r'(x^2-4)(x^2-5)=0',
        r'(\pm2)^2=4,\quad (\pm\sqrt5)^2=5')

    _synthetic(add, 'E3.17', 2, '1', '1&-3&-33&35', '1&-2&-35', '1&-2&-35',
               'The factors (x−7)(x+5) give x²−2x−35. Multiplication by x−1 restores the cubic including −33x.')
    add('E3.17', 2, '11 12 15 38 41',
        'Split the middle term of the quotient. Retain the first factor so the root already found is counted.',
        'ஈவின் நடு உறுப்பைப் பிரிக்க. ஏற்கெனவே கண்ட மூலமும் இடம்பெற முதல் காரணியையும் சேர்க்க.',
        r'\begin{aligned}x^2-2x-35&=x(x-7)+5(x-7)\\&=(x-7)(x+5)\end{aligned}',
        r'(x-1)(x-7)(x+5)=0',
        r'x\in\{1,7,-5\}', replace=1)

    add('E3.18', 1, '6 13 29',
        'At negative one the odd powers reverse sign and the even powers stay positive. The two equal coefficient sums therefore cancel.',
        'எதிர்ம ஒன்றைப் பிரதியிட ஒற்றைப்படை அடுக்குகளின் குறி மாறும். இரட்டைப்படை அடுக்குகள் நேர்மமாகும். ஆகவே சமமான இரு கெழுக் கூடுதல்களும் நீங்கும்.',
        r'P(-1)=-2+11+9-18=0')
    _synthetic(add, 'E3.18', 2, '-1', '2&11&-9&-18', '-2&-9&18', '2&9&-18',
               'Multiplying (x+1) by 2x²+9x−18 gives the four original coefficients. The three roots sum to −11/2 and multiply to 9.')
    add('E3.18', 2, '11 12 15 38 41',
        'The middle term splits into twelve times the variable minus three times the variable. Keep the divisor along with both new factors.',
        'நடு உறுப்பை மாறியின் பன்னிரண்டு மடங்கிலிருந்து அதன் மூன்று மடங்கைக் கழித்ததாக எழுதுக. புதிய இரு காரணிகளுடன் வகுத்தியையும் சேர்க்க.',
        r'\begin{aligned}2x^2+9x-18&=2x(x+6)-3(x+6)\\&=(2x-3)(x+6)\end{aligned}',
        r'(x+1)(2x-3)(x+6)=0',
        r'x\in\left\{-6,-1,\dfrac32\right\}', replace=1)

    add('E3.19', 2, '2 4 7 14',
        r'The common difference «d» cancels, so Vieta’s sum determines the middle term without solving for the other two.',
        r'பொது வித்தியாசம் «d» நீங்குவதால் மற்ற இரு மூலங்களைக் காணாமலே வியட்டா சூத்திரப்படி நடு உறுப்பைக் காணலாம்.',
        r'(\alpha-d)+\alpha+(\alpha+d)=3\alpha=-p')
    add('E3.19', 3, '6 11 12 13 41',
        'Only odd powers retain the minus sign. Multiply by 27 and combine the two terms in «p^3».',
        'ஒற்றைப்படை அடுக்குகளில் மட்டுமே எதிர்க்குறி இருக்கும். 27 ஆல் பெருக்கி «p^3» உள்ள இரு உறுப்புகளையும் சேர்க்க.',
        r'0=-\dfrac{p^3}{27}+\dfrac{p^3}{9}-\dfrac{pq}{3}+r',
        r'0=-p^3+3p^3-9pq+27r',
        r'9pq=2p^3+27r', replace=1,
        check='27P(−p/3)=2p³−9pq+27r. Vanishing gives a root at the mean, and Vieta then makes the outside terms equidistant from it.')
    add('E3.19', 3, '20 31 38',
        r'Conversely, reverse this calculation to see that the mean «\alpha=-\dfrac{p}{3}» is a root. The remaining roots «u,v» then have equal differences about it, including the case of zero difference.',
        r'மறுதலையாக இக்கணக்கைப் பின்னோக்கிச் செய்தால் சராசரி «\alpha=-\dfrac{p}{3}» ஒரு மூலம். எஞ்சிய மூலங்கள் «u,v» எனில் நடு உறுப்பின் இருபுறமும் வித்தியாசம் சமம். பூச்சிய வித்தியாசமும் இதில் அடங்கும்.',
        r'u+v=-p-\alpha=2\alpha',
        r'\alpha-u=v-\alpha', at=1)

    add('E3.20', 1, '4 5 19',
        r'The constant is nonzero, so none of the roots vanish. The middle root «\alpha» and common ratio «\lambda» are therefore nonzero.',
        r'மாறிலி பூச்சியமற்றதால் எந்த மூலமும் பூச்சியமில்லை. ஆகவே நடு மூலம் «\alpha» மற்றும் பொது விகிதம் «\lambda» இரண்டும் பூச்சியமற்றவை.',
        r'P(0)=d\ne0,\quad \alpha\lambda\ne0')
    add('E3.20', 2, '2 11 12 14 19 41',
        r'Divide by «a\ne0» to use Vieta. Each pair product contributes an extra factor of the middle root to the sum. Since «b\ne0», the first sum is a valid divisor.',
        r'வியட்டா சூத்திரத்திற்காக «a\ne0» என்பதால் அதனால் வகுக்க. சோடிப் பெருக்கற்பலன்களின் கூடுதலில் நடு மூலம் கூடுதல் காரணியாக வருகிறது. «b\ne0» என்பதால் முதல் கூடுதலால் வகுக்கலாம்.',
        r'\Sigma_1=\dfrac{\alpha}{\lambda}+\alpha+\alpha\lambda=-\dfrac ba\ne0',
        r'\begin{aligned}\Sigma_2&=\dfrac{\alpha^2}{\lambda}+\alpha^2+\alpha^2\lambda\\&=\alpha\Sigma_1=\dfrac ca\end{aligned}',
        r'\alpha=\dfrac{\Sigma_2}{\Sigma_1}=\dfrac{\frac{c}{a}}{-\frac{b}{a}}=-\dfrac cb',
        replace=1, check='At t=−c/b the terms bt²+ct cancel and at³+d=0 exactly when ac³=db³. The remaining root product equals t², proving the converse.')
    add('E3.20', 3, '11 12 13 14 19',
        'The common ratio cancels from the product. Multiply the two negative fractions by their common denominator.',
        'பெருக்கலில் பொது விகிதம் நீங்கும். இரு எதிர்க்குறிப் பின்னங்களையும் அவற்றின் பொதுப் பகுதியால் பெருக்குக.',
        r'\dfrac{\alpha}{\lambda}\,\alpha\,(\alpha\lambda)=\alpha^3=-\dfrac da',
        r'-\dfrac{c^3}{b^3}=-\dfrac da\quad\Rightarrow\quad ac^3=db^3', replace=1)
    add('E3.20', 3, '5 19 31 38',
        r'Conversely, suppose this condition holds. Set «t=-\dfrac{c}{b}\ne0». Both groups in the cubic vanish. For the other roots «u,v», Vieta’s product gives equal successive ratios.',
        r'மறுதலையாக இந்நிபந்தனை நிறைவேறட்டும். «t=-\dfrac{c}{b}\ne0» என்க. முப்படிக் கோவையின் இரு தொகுதிகளும் பூச்சியமாகும். பிற மூலங்கள் «u,v» எனில் வியட்டாவின் பெருக்கற்பலனால் அடுத்தடுத்த விகிதங்கள் சமமாகும்.',
        r'bt+c=0,\quad at^3+d=\dfrac{db^3-ac^3}{b^3}=0',
        r'P(t)=(at^3+d)+t(bt+c)=0',
        r'utv=-\dfrac da=t^3\Rightarrow uv=t^2',
        r'\dfrac tu=\dfrac vt', at=1)

    add('E3.21', 1, '5 11 14 19',
        r'No root is zero since «r\ne0». Write an original root as «\dfrac{1}{x}» with «x\ne0». Multiply every term by «x^3». The new constant is one, so no zero root has been introduced.',
        r'«r\ne0» என்பதால் எந்த மூலமும் பூச்சியம் இல்லை. பழைய மூலத்தை «\dfrac{1}{x}» என எழுதுக. இங்கு «x\ne0». ஒவ்வோர் உறுப்பையும் «x^3» ஆல் பெருக்குக. புதிய மாறிலி ஒன்று என்பதால் பூச்சியம் மூலமாகச் சேரவில்லை.',
        r'\dfrac1{x^3}+\dfrac p{x^2}+\dfrac qx+r=0',
        r'1+px+qx^2+rx^3=0')
    add('E3.21', 2, '2 6 11 12 13 14 41',
        'In arithmetic progression the outside terms add to twice the middle term. Apply Vieta to the reciprocal cubic. Clearing denominators retains the negative sign of the cube.',
        'கூட்டுத் தொடரில் வெளி உறுப்புகளின் கூடுதல் நடு உறுப்பின் இரு மடங்கு. தலைகீழி மூலங்களின் சமன்பாட்டிற்கு வியட்டா சூத்திரத்தைப் பயன்படுத்துக. பகுதிகளை நீக்கும்போது கனத்தின் எதிர்க்குறியைத் தக்கவைக்க.',
        r'3\alpha=-\dfrac qr\Rightarrow \alpha=-\dfrac q{3r}',
        r'\begin{aligned}0&=r\left(-\dfrac q{3r}\right)^3+q\left(-\dfrac q{3r}\right)^2\\&\quad+p\left(-\dfrac q{3r}\right)+1\\&=-\dfrac{q^3}{27r^2}+\dfrac{q^3}{9r^2}-\dfrac{pq}{3r}+1\end{aligned}',
        r'0=-q^3+3q^3-9pqr+27r^2',
        r'9pqr=27r^2+2q^3', replace=1,
        check='Substitution of the reciprocal-root mean into rx³+qx²+px+1 followed by multiplication by 27r² gives 2q³−9pqr+27r².')

    add('E3.22', 2, '11 12 13 15 21 41',
        'The end terms have opposite offsets. Their product is a difference of squares. Use the negative of the constant as the product of all three roots.',
        'முதல், கடைசி உறுப்புகளின் விலகல்கள் எதிரெண்கள். அவற்றின் பெருக்கற்பலன் வர்க்கங்களின் வித்தியாசம். மூன்று மூலங்களின் பெருக்கற்பலன் மாறிலியின் எதிரெண்.',
        r'(a-d)(a+d)=a^2-d^2',
        r'2(4-d^2)=-24\Rightarrow4-d^2=-12',
        r'-d^2=-16\Rightarrow d=\pm4', replace=1,
        check='Expanding (x²−4)(x−6) gives x³−6x²−4x+24. Changing the sign of the common difference just reverses the order.')
    add('E3.22', 3, '21 22 30 38',
        'Changing the sign of the common difference reverses the order. Expand the factors to check the original cubic.',
        'பொது வித்தியாசத்தின் குறியை மாற்றினால் வரிசை தலைகீழாகும். காரணிகளை விரித்துக் கொடுத்த முப்படிக் கோவையைச் சரிபார்க்க.',
        r'\begin{aligned}d=4:&\quad (2-4,2,2+4)=(-2,2,6)\\d=-4:&\quad (2+4,2,2-4)=(6,2,-2)\end{aligned}',
        r'\begin{aligned}&(x+2)(x-2)(x-6)\\&=(x^2-4)(x-6)\\&=x^3-6x^2-4x+24\end{aligned}')

    add('E3.23', 1, '7 11 12 13',
        'Find two pairs whose cross terms add to the same linear term. This leaves only the constants different.',
        'குறுக்குப் பெருக்கற்பலன்களின் கூடுதல் ஒரே நேரியல் உறுப்பாக அமையுமாறு இரு சோடிகளைத் தேர்ந்தெடுக்க. மாறிலிகள் மட்டும் வேறுபடும்.',
        r'\begin{aligned}(x-2)(x-3)&=x^2-3x-2x+6\\(x-7)(x+2)&=x^2+2x-7x-14\end{aligned}')
    add('E3.23', 2, '11 12 15 41',
        'Combine the two constants, then split the linear term using factors of negative sixty-five.',
        'இரு மாறிலிகளையும் கூட்டி, எதிர்ம அறுபத்தைந்தின் காரணிகளால் நேரியல் உறுப்பைப் பிரிக்க.',
        r'\begin{aligned}0&=(y+6)(y-14)+19\\&=y^2-14y+6y-84+19\\&=y^2-8y-65\\&=y(y-13)+5(y-13)\\&=(y+5)(y-13)\end{aligned}',
        r'y\in\{13,-5\}', replace=1,
        check='At y=13 the grouped product is 19(−1), and at y=−5 it is 1(−19). Both cancel 19 and each branch has two distinct roots.')
    add('E3.23', 3, '6 13 21 38',
        'The constant is the negative of the chosen value. The two distinct positive discriminants give four roots in all.',
        'தேர்ந்த மதிப்பின் எதிரெண்ணே மாறிலி. வெவ்வேறான இரு நேர்மத் தன்மைக்காட்டிகளால் மொத்தம் நான்கு மூலங்கள் கிடைக்கும்.',
        r'x^2-5x-y=0,\quad x=\dfrac{5\pm\sqrt{25+4y}}2',
        r'25+4(13)=77,\quad25+4(-5)=5')

    add('E3.24', 1, '7 11 12 13 41',
        'These pairs match in both their leading and linear terms. Compute the cross terms to see why.',
        'இந்தச் சோடிகளில் முதன்மை உறுப்பும் நேரியல் உறுப்பும் பொருந்தும். அதற்கான காரணத்தைக் குறுக்குப் பெருக்கலால் காண்க.',
        r'\begin{aligned}&(2x-3)(3x-2)\\&=6x^2-4x-9x+6\\&=6x^2-13x+6\end{aligned}',
        r'\begin{aligned}&(6x-1)(x-2)\\&=6x^2-12x-x+2\\&=6x^2-13x+2\end{aligned}',
        r'\begin{aligned}&(6x^2-13x+6)\\&\quad\cdot(6x^2-13x+2)-5=0\end{aligned}', replace=1)
    add('E3.24', 2, '11 12 15 41',
        'Combine the constants first. The factors of seven that add to eight are one and seven.',
        'முதலில் மாறிலிகளைச் சேர்க்க. கூடுதல் எட்டாக அமையும் ஏழின் காரணிகள் ஒன்றும் ஏழும்.',
        r'\begin{aligned}0&=y^2+2y+6y+12-5\\&=y^2+8y+7=(y+1)(y+7)\end{aligned}',
        r'y\in\{-1,-7\}', replace=1, check='The grouped product is 5·1 or (−1)(−5). Direct expansion of the two solution quadratics gives the original quartic.')
    add('E3.24', 3, '6 12 13 15 21 41',
        'Move each negative value to the left. Split the linear term in the first quadratic. In the second apply the quadratic formula with both signs.',
        'ஒவ்வொரு எதிர்ம மதிப்பையும் இடப்பக்கம் கொண்டுவருக. முதல் இருபடிக் கோவையில் நேரியல் உறுப்பைப் பிரிக்க. இரண்டாவதில் இரு குறிகளுடன் இருபடிச் சூத்திரத்தைப் பயன்படுத்துக.',
        r'\begin{aligned}0&=6x^2-13x+7\\&=6x(x-1)-7(x-1)\\&=(x-1)(6x-7)\end{aligned}',
        r'x\in\left\{1,\dfrac76\right\}',
        r'6x^2-13x+1=0',
        r'\begin{aligned}x&=\dfrac{13\pm\sqrt{169-4(6)(1)}}{12}\\&=\dfrac{13\pm\sqrt{145}}{12}\end{aligned}', replace=1)

    add('E3.25', 1, '2 5 19 29',
        'This monic cubic has integer coefficients. By the rational root theorem a reduced rational root has denominator one and numerator dividing twenty. Each candidate still needs a test.',
        'முழு எண் கெழுக்களுள்ள இந்த முப்படிக் கோவையின் முதன்மைக் கெழு ஒன்று. விகிதமுறு மூலத் தேற்றப்படி சுருக்கிய பின்னத்தில் பகுதி ஒன்று, தொகுதி இருபதின் காரணி. வாய்ப்புள்ள மதிப்பைச் சோதித்தே உறுதி செய்ய வேண்டும்.',
        r'\pm1,\ \pm2,\ \pm4,\ \pm5,\ \pm10,\ \pm20')
    _synthetic(add, 'E3.25', 2, '2', '1&-5&-4&20', '2&-6&-20', '1&-3&-10',
               'The product (x²−4)(x−5) expands to x³−5x²−4x+20, with three distinct zeros.')
    add('E3.25', 2, '11 12 15 41',
        'Group the quotient using the common binomial. Restore the divisor to retain all the roots.',
        'பொதுவான ஈருறுப்புக் காரணிக்கேற்ப ஈவைத் தொகுக்க. எல்லா மூலங்களும் கிடைக்க வகுத்தியையும் சேர்க்க.',
        r'\begin{aligned}x^2-3x-10&=x(x-5)+2(x-5)\\&=(x+2)(x-5)\end{aligned}',
        r'(x-2)(x+2)(x-5)=0',
        r'x\in\{2,-2,5\}', replace=1)

    add('E3.26', 1, '5 19 29',
        'The coefficients are integers. Write each candidate in lowest terms with positive denominator to avoid listing it twice.',
        'கெழுக்கள் முழு எண்கள். ஒரே மதிப்பு இருமுறை வராமல் இருக்க ஒவ்வொரு பின்னத்தையும் சுருக்கி அதன் பகுதியை நேர்மமாக்குக.',
        r'\gcd(p,q)=1,\quad q\in\{1,2\},\quad p\in\{\pm1,\pm3\}')
    add('E3.26', 2, '6 11 12 15 21 30 41',
        r'Evaluate the candidate and verify the quotient by grouping. The remaining square equals negative one, giving both signs of «i».',
        r'தேர்ந்த மதிப்பைப் பிரதியிட்டு, உறுப்புகளைத் தொகுத்து ஈவைச் சரிபார்க்க. எஞ்சிய வர்க்கம் எதிர்ம ஒன்றிற்குச் சமம் என்பதால் «i» இன் இரு குறிகளும் கிடைக்கும்.',
        r'P\left(-\dfrac32\right)=-\dfrac{27}4+\dfrac{27}4-3+3=0',
        r'\begin{aligned}P(x)&=x^2(2x+3)+(2x+3)\\&=(2x+3)(x^2+1)\end{aligned}',
        r'2x+3=0\Rightarrow x=-\dfrac32',
        r'x^2=-1\Rightarrow x=\pm i', replace=1,
        check='The grouped identity proves −3/2 and both square roots of −1 exhaust the cubic. Substitution at −3/2 cancels −27/4 with 27/4 and −3 with 3.')

    add('E3.27', 1, '6 13 29 30',
        'Equal coefficients occur at opposite ends. At negative one the matching terms have opposite signs and cancel.',
        'இரு முனைகளிலிருந்தும் ஒரே இடத்தில் சம கெழுக்கள் உள்ளன. எதிர்ம ஒன்றைப் பிரதியிட்டால் பொருந்தும் உறுப்புகள் எதிரெண்களாகி நீங்கும்.',
        r'P(-1)=-7-43+43+7=0')
    _synthetic(add, 'E3.27', 2, '-1', '7&-43&-43&7', '-7&50&-7', '7&-50&7',
               'The roots 1/7 and 7 multiply to one. Multiplying 7x²−50x+7 by x+1 gives both middle coefficients −43.')
    add('E3.27', 2, '11 12 15 41',
        'Split negative fifty into negative forty-nine and negative one. The two new roots are reciprocals.',
        'எதிர்ம ஐம்பதை எதிர்ம நாற்பத்தொன்பது, எதிர்ம ஒன்று எனப் பிரிக்க. புதிய இரு மூலங்களும் ஒன்றுக்கொன்று தலைகீழிகள்.',
        r'\begin{aligned}7x^2-50x+7&=7x(x-7)-(x-7)\\&=(7x-1)(x-7)\end{aligned}',
        r'(x+1)(7x-1)(x-7)=0',
        r'x\in\left\{-1,\dfrac17,7\right\}', replace=1)

    add('E3.28', 1, '5 11 14 19',
        'The constant term excludes zero. Dividing each term by the middle power leaves matching reciprocal pairs.',
        'மாறிலி உறுப்பு பூச்சியமற்றதால் பூச்சியம் மூலமல்ல. ஒவ்வோர் உறுப்பையும் நடு அடுக்கால் வகுத்தால் பொருந்தும் தலைகீழிச் சோடிகள் கிடைக்கும்.',
        r'P(0)=1\ne0',
        r'x^2-10x+26-\dfrac{10}x+\dfrac1{x^2}=0')
    add('E3.28', 2, '11 12 14 15 41',
        'The cross term is two because the reciprocal pair has product one. After substitution split the linear term to factor.',
        'தலைகீழிச் சோடியின் பெருக்கற்பலன் ஒன்று என்பதால் குறுக்கு உறுப்பு இரண்டு. பிரதியிட்ட பின் நேரியல் உறுப்பைப் பிரித்துக் காரணிப்படுத்துக.',
        r'y^2=x^2+2x\cdot\dfrac1x+\dfrac1{x^2}',
        r'\begin{aligned}0&=(y^2-2)-10y+26\\&=y^2-10y+24\\&=y(y-6)-4(y-6)\\&=(y-4)(y-6)\end{aligned}',
        r'y\in\{6,4\}', replace=1,
        check='(x²−6x+1)(x²−4x+1) has middle coefficient 24+2=26 and the two other inner coefficients −10. Each quadratic gives a nonzero reciprocal pair.')
    add('E3.28', 3, '6 12 19 21 30 41',
        r'Multiply by nonzero «x» to recover two quadratics. In each pair the product is one, as expected for reciprocal roots.',
        r'பூச்சியமற்ற «x» ஆல் பெருக்கி இரு இருபடிச் சமன்பாடுகளைப் பெறுக. ஒவ்வொரு சோடியும் தலைகீழி மூலங்கள் என்பதால் எதிர்பார்த்தபடி அவற்றின் பெருக்கற்பலன் ஒன்று.',
        r'x^2-6x+1=0',
        r'x=\dfrac{6\pm\sqrt{36-4}}2=3\pm2\sqrt2',
        r'x^2-4x+1=0',
        r'x=\dfrac{4\pm\sqrt{16-4}}2=2\pm\sqrt3',
        r'3^2-(2\sqrt2)^2=1,\quad2^2-(\sqrt3)^2=1', replace=1)

    add('E3.29', 1, '11 12 15 41',
        'Split the middle term to expose the shared linear factor. Both candidate values must lie in the range of cosine to be accepted.',
        'பொதுவான நேரியல் காரணியைப் பெற நடு உறுப்பைப் பிரிக்க. கிடைக்கும் ஒவ்வொரு மதிப்பும் கோசைனின் வீச்சில் இருந்தால் மட்டுமே அதை ஏற்கலாம்.',
        r'\begin{aligned}0&=2y^2-8y-y+4\\&=2y(y-4)-(y-4)\\&=(2y-1)(y-4)\end{aligned}',
        r'y=\cos x\in\left\{\dfrac12,4\right\}', replace=1,
        check='At either sign of π/3 modulo 2π, 2(1/2)²−9(1/2)+4=0. A real cosine never reaches 4.')
    add('E3.29', 2, '5 21 35 36 38',
        'Cosine is positive in quadrants I and IV. The reference angle in radians is one third of a half-turn. Include every full turn in either direction.',
        'முதல், நான்காம் காற்பகுதிகளில் கோசைன் நேர்மம். ஒப்பீட்டுக் கோணம் ஒரு அரைச்சுற்றின் மூன்றில் ஒரு பங்கு. இரு திசைகளிலும் எல்லா முழுச் சுற்றுகளையும் சேர்க்க.',
        r'\cos\dfrac{\pi}{3}=\cos\left(2\pi-\dfrac{\pi}{3}\right)=\dfrac12',
        r'\cos(x+2n\pi)=\cos x,\quad n\in\mathbb Z')

    add('E3.30', 1, '2 4 5 20 38',
        r'By Descartes’ rule, ignore zero coefficients. The positive root count «N_+», including repetitions, equals the number of sign changes or is smaller by an even number. For negative roots «N_-» apply the rule to «P(-x)».',
        r'டெஸ்கார்ட்டின் விதிப்படி பூச்சியக் கெழுக்களை விடுக. மடங்குகளுடன் நேர்ம மூலங்களின் எண்ணிக்கை «N_+» என்பது குறி மாற்றங்களின் எண்ணிக்கைக்குச் சமம் அல்லது அதைவிட ஓர் இரட்டைப்படை எண் அளவு குறைவு. எதிர்ம மூலங்களின் எண்ணிக்கை «N_-» காண «P(-x)» க்கு இதே விதியைப் பயன்படுத்துக.',
        r'(+,+,-,-,+)\Rightarrow N_+\in\{2,0\}',
        check='The nonzero signs give variations 2 and 1. Zero is excluded, so the degree-nine polynomial has six or eight non-real roots with multiplicities.')
    add('E3.30', 2, '13 20 38',
        'Only the ninth and fifth powers change sign. One change cannot be reduced by two while keeping the count nonnegative.',
        'ஒன்பது, ஐந்து அடுக்குகளின் குறிகள் மட்டுமே மாறும். ஒரே ஒரு குறி மாற்றத்திலிருந்து இரண்டைக் கழித்தால் எண்ணிக்கை எதிர்மமாகிவிடும்.',
        r'P(-x)=-9x^9-2x^5-x^4-7x^2+2',
        r'(-,-,-,-,+)\Rightarrow N_-=1')
    add('E3.30', 3, '20 32 38',
        'With multiplicities the degree gives nine roots. The remaining roots are non-real and occur in conjugate pairs because the coefficients are real.',
        'படி ஒன்பது என்பதால் மடங்குகளுடன் எண்ணினால் ஒன்பது மூலங்கள் உள்ளன. எஞ்சியவை மெய்யற்ற மூலங்கள். மெய்க் கெழுக்களால் அவை இணைச் சோடிகளாக அமையும்.',
        r'P(0)=2\ne0,\quad N_++N_-\le2+1=3',
        r'9-(N_++N_-)\ge9-3=6')

    add('E3.31', 1, '5 20 30 38',
        'Every even power of a real number is nonnegative. The strictly positive constant rules out zero even when all powers vanish. Real coefficients pair the non-real roots, counting multiplicities.',
        'மெய்யெண்ணின் ஒவ்வோர் இரட்டைப்படை அடுக்கும் பூச்சியம் அல்லது நேர்மம். எல்லா அடுக்கு உறுப்புகளும் பூச்சியமானாலும் மாறிலி நேர்மம் என்பதால் கோவை பூச்சியமாகாது. மெய்க் கெழுக்களால் மெய்யற்ற மூலங்கள் மடங்குகளுடன் இணைச் சோடிகளாகும்.',
        r'P(x)\ge2019>0\quad(x\in\mathbb R)',
        r'2018=2\cdot1009',
        check='(i) The constant 2019 bounds P away from zero for all reals. (ii) P(0)=11, P(1)=0 and variations 2,1 force counts 2,1 with two non-real roots left.')
    add('E3.31', 2, '2 4 13 20 38',
        r'Omit zero coefficients in Descartes’ rule. The counts of positive and negative roots «N_+,N_-» may fall below their respective sign changes only by even numbers. The nonzero constant excludes a zero root.',
        r'டெஸ்கார்ட்டின் விதியில் பூச்சியக் கெழுக்களை விடுக. நேர்ம, எதிர்ம மூலங்களின் எண்ணிக்கைகள் «N_+,N_-» தத்தம் குறி மாற்றங்களின் எண்ணிக்கையைவிட இரட்டைப்படை எண் அளவு மட்டுமே குறையலாம். மாறிலி பூச்சியமற்றதால் பூச்சியம் மூலமல்ல.',
        r'P(x):\quad (+,-,+,+,+)\quad (2)',
        r'P(-x)=-x^5-19x^4-2x^3+5x^2+11',
        r'P(-x):\quad (-,-,-,+,+)\quad (1)',
        r'P(0)=11,\quad N_+\in\{2,0\},\quad N_-=1')
    add('E3.31', 3, '11 13 30',
        'Substitute one into each term of the polynomial.',
        'கோவையின் ஒவ்வோர் உறுப்பிலும் ஒன்றைப் பதிலிடுக.',
        r'P(1)=1-19+2+5+11=0')
    add('E3.31', 3, '30 32 38',
        'The positive root eliminates the zero-count possibility. Subtract the real roots from the degree, counting repetitions. The two remaining roots form one non-real conjugate pair.',
        'நேர்ம மூலம் இருப்பதால் அதன் எண்ணிக்கை பூச்சியமாகாது. மடங்குகளுடன் மெய் மூலங்களின் எண்ணிக்கையைப் படியிலிருந்து கழிக்க. எஞ்சும் இரு மூலங்கள் ஒரு மெய்யற்ற இணைக் கலப்பெண் சோடியாகும்.',
        r'N_+\ne0\Rightarrow N_+=2,\qquad 5-2-1=2')


def refine(q):
    """Keep the original exam inputs. Only override Detailed Mode text and working."""
    route = q['id'].removeprefix('g12-ch3-')
    if route == 'example-3.5':
        q['detailWhy'] = block(
            'Eliminating the scale from the sum and product gives a necessary relation. The pair products determine the remaining coefficient.',
            'கூடுதல், பெருக்கற்பலன் ஆகியவற்றிலிருந்து பொதுக் காரணியை நீக்கினால் தேவையான தொடர்பு கிடைக்கும். இரண்டிரண்டு மூலங்களின் பெருக்கற்பலன்களின் கூடுதல் எஞ்சிய கெழுவைத் தருகிறது.')
    elif route == 'example-3.11':
        q['detailWhy'] = block(
            'Complete the square. A real square is nonnegative, so the left side cannot equal zero.',
            'வர்க்க நிரப்பி முறையைப் பயன்படுத்துக. மெய்யெண்ணின் வர்க்கம் குறையெண்ணாகாது. ஆகவே இடப்பக்கம் பூச்சியமாகாது.',
            r'\begin{aligned}2x^2-6x+7&=2(x^2-3x+\tfrac94)+7-\tfrac92\\&=2(x-\tfrac32)^2+\tfrac52\\&\ge\tfrac52>0\end{aligned}')
    elif route == 'example-3.12':
        q['detailWhy'] = block(
            'A squared linear factor gives the same root twice. This is why each accepted value of «k» gives equal roots.',
            'ஒரே நேரியல் காரணி இருமுறை வருவதால் ஒரே மூலம் இருமுறை கிடைக்கிறது. எனவே கண்டறிந்த ஒவ்வொரு «k» மதிப்பிற்கும் மூலங்கள் சமம்.')
    elif route == 'example-3.14':
        q['detailedSteps'] = {1: block(
            'Use «x^2+y^2=r^2». Treat vertical lines separately before using «y=mx+c» for the other lines.',
            '«x^2+y^2=r^2» என்க. செங்குத்து நேர்க்கோடுகளைத் தனியே ஆராய்ந்த பின் மற்ற நேர்க்கோடுகளுக்கு «y=mx+c» என்க.')}
        q['detailWhy'] = block(
            'Each solution determines one point. The two cases cover every straight line.',
            'ஒவ்வொரு தீர்வும் ஒரு புள்ளியைத் தீர்மானிக்கிறது. இந்த இரு நேர்வுகளிலும் எல்லா நேர்க்கோடுகளும் அடங்கும்.')
    elif route == 'example-3.25':
        q['detailedSteps'] = {
            1: block('List the candidates, then test «2» in the given polynomial.',
                     'சாத்தியமான மூலங்களைப் பட்டியலிட்டுப் பின் கொடுத்த கோவையில் «2» ஐப் பதிலிடுக.',
                     r'\begin{aligned}P(2)&=2^3-5(2^2)-4(2)+20\\&=8-20-8+20=0\end{aligned}'),
            2: dict(en='Since «P(2)=0», divide by «x-2» and factor the quotient.',
                    ta='«P(2)=0» என்பதால் «x-2» ஆல் வகுத்து ஈவைக் காரணிப்படுத்துக.')}
    elif route == 'example-3.26':
        q['detailWhy'] = block(
            r'The linear factor gives the real root. The factor «x^2+1» has no real zero because «x^2+1\ge1» for real «x».',
            r'நேரியல் காரணி மெய் மூலத்தைத் தருகிறது. மெய்யெண் «x» க்கு «x^2+1\ge1» என்பதால் «x^2+1» என்ற காரணிக்கு மெய் மூலம் இல்லை.')
    elif route == 'example-3.30':
        q['detailedSteps'] = {
            1: block('Read the signs of the nonzero coefficients of «P(x)» in descending order.',
                     '«P(x)» இன் பூச்சியமற்ற கெழுக்களின் குறிகளை அடுக்கின் இறங்குவரிசையில் எழுதுக.'),
            2: block('Replace «x» by «-x» to count negative roots.',
                     'குறை மூலங்களை எண்ண «x» க்குப் பதிலாக «-x» ஐப் பதிலிடுக.'),
            3: block('Test zero before subtracting the real roots from the degree.',
                     'படியிலிருந்து மெய் மூலங்களின் எண்ணிக்கையைக் கழிக்குமுன் பூச்சியம் ஒரு மூலமா எனச் சோதிக்க.')}
        q['detailWhy'] = block(
            'The largest possible real count gives the smallest guaranteed non-real count.',
            'மெய் மூலங்களின் எண்ணிக்கை அதிகபட்சமாக இருக்கும்போது மெய்யல்லாத மூலங்களின் எண்ணிக்கை குறைந்தபட்சமாக இருக்கும்.')
    elif route == 'example-3.31':
        q['detailedSteps'] = {
            2: block('(ii) Count each change between consecutive signs. The number in parentheses after each row counts the changes.',
                     '(ii) அடுத்தடுத்த குறிகளுக்கிடையே ஏற்படும் மாற்றங்களை எண்ணுக. ஒவ்வொரு வரியின் இறுதியிலும் அடைப்புக்குறிக்குள் குறி மாற்றங்களின் எண்ணிக்கை தரப்பட்டுள்ளது.'),
            3: block('Test «1» to decide between the two possible positive root counts.',
                     'மிகை மூலங்களின் இரு சாத்தியமான எண்ணிக்கைகளில் சரியானதைத் தீர்மானிக்க «1» ஐப் பதிலிடுக.')}
        q['detailWhy'] = block(
            'In (i) every real input gives a positive value. In (ii) a single substitution settles the choice left by the sign test.',
            '(i)-இல் ஒவ்வொரு மெய்யெண்ணுக்கும் கோவையின் மதிப்பு மிகையெண். (ii)-இல் குறிச் சோதனைக்குப் பிறகு எஞ்சிய இரு வாய்ப்புகளில் ஒன்றை ஒரே பதிலீட்டால் தேர்ந்தெடுக்கலாம்.')
    elif route == 'ex3.1-q1':
        q['detailWhy'] = block(
            'The three increases change different dimensions. Multiply the new lengths to get the new volume. Subtract the original volume to find the increase.',
            'மூன்று அதிகரிப்புகளும் வெவ்வேறு பரிமாணங்களுக்கு உரியவை. புதிய அளவுகளைப் பெருக்கினால் புதிய கனஅளவு கிடைக்கும். அதிலிருந்து பழைய கனஅளவைக் கழித்தால் அதிகரிப்பு கிடைக்கும்.')
    elif route == 'ex3.1-q6':
        q['detailedSteps'] = {
            3: block('Factor the quadratic to find both possible values of «t».',
                     'இருபடிச் சமன்பாட்டைக் காரணிப்படுத்தி «t» இன் இரு மதிப்புகளையும் காண்க.',
                     r'(t-2)(19t-7)=0', r't=2\quad\text{or}\quad t=\dfrac7{19}'),
            4: block(r'Test «t=\dfrac7{19}» against the product «-24».',
                     r'«t=\dfrac7{19}» என்பது பெருக்கற்பலன் «-24» என்ற நிபந்தனையை நிறைவு செய்கிறதா எனச் சோதிக்க.',
                     r'(3t)(2t)r>0>-24'),
            5: dict(en='Use the remaining value.', ta='எஞ்சிய மதிப்பைப் பயன்படுத்துக.')}
        q['detailWhy'] = block(
            'The pair sum gives candidates. The product determines which candidate works. Multiplying the factors recovers the given cubic.',
            'இரண்டிரண்டு மூலங்களின் பெருக்கற்பலன்களின் கூடுதல் சாத்தியமான மதிப்புகளைத் தருகிறது. மூன்று மூலங்களின் பெருக்கற்பலன் சரியான மதிப்பைத் தீர்மானிக்கிறது. காரணிகளைப் பெருக்கினால் கொடுத்த கோவை கிடைக்கும்.',
            r'(x-6)(x-4)=x^2-10x+24',
            r'\begin{aligned}&(x^2-10x+24)(x+1)\\&=x^3-9x^2+14x+24\end{aligned}')
    elif route == 'ex3.2-q4':
        q['detailedSteps'] = {
            2: dict(en='Square again to obtain a candidate equation. Its degree still needs justification.',
                    ta='மீண்டும் வர்க்கமாக்கி ஒரு சமன்பாட்டைப் பெறுக. அதன் படி மீச்சிறியது என்பதை இன்னும் நிறுவ வேண்டும்.'),
            3: dict(en='Can the two radical signs be changed independently?',
                    ta='இரு வர்க்கமூலங்களின் குறிகளையும் தனித்தனியாக மாற்ற முடியுமா?')}
        q['detailWhy'] = block(
            'A nonzero polynomial with four distinct roots must have degree at least four. The equation we found has degree four and rational coefficients, so it attains that minimum.',
            'நான்கு வெவ்வேறு மூலங்களைக் கொண்ட பூச்சியமற்ற பல்லுறுப்புக்கோவையின் படி குறைந்தது நான்கு. நாம் பெற்ற சமன்பாட்டின் படி நான்கு, அதன் கெழுக்கள் விகிதமுறு எண்கள். எனவே இதுவே மீச்சிறு படி.')
    elif route == 'ex3.3-q6-ii':
        q['detailWhy'] = block(
            'The zero product rule applies to all three factors. Solve each linear equation.',
            'பெருக்கற்பலன் பூச்சியம் என்பதால் மூன்று காரணிகளில் ஏதேனும் ஒன்று பூச்சியம். ஒவ்வொரு நேரியல் சமன்பாட்டையும் தீர்க்க.',
            r'x+1=0\Rightarrow x=-1', r'2x-1=0\Rightarrow x=\dfrac12',
            r'4x-3=0\Rightarrow x=\dfrac34')
    elif route == 'ex3.5-q2-ii':
        q['detailWhy'] = block(
            'The two tests exhaust the rational candidates. This conclusion still allows irrational or non-real roots.',
            'சாத்தியமான இரு விகிதமுறு மூலங்களையும் சோதித்துவிட்டோம். விகிதமுறா மூலங்களோ மெய்யல்லாத மூலங்களோ இருப்பதை இம்முடிவு விலக்கவில்லை.')
    elif route == 'ex3.6-q2':
        q['detailWhy'] = block(
            'Both graphs have the same axis. The first vertex is below the horizontal axis and the second is above it. Both parabolas open upwards, so the first crosses twice and the second never crosses.',
            'இரு வரைபடங்களுக்கும் ஒரே சமச்சீர் அச்சு. முதல் உச்சி கிடைமட்ட அச்சுக்குக் கீழும் இரண்டாவது உச்சி அதற்கு மேலும் உள்ளன. இரு பரவளையங்களும் மேல்நோக்கித் திறப்பதால் முதலாவது கிடைமட்ட அச்சை இருமுறை வெட்டும். இரண்டாவது வெட்டாது.')
    elif route == 'ex3.7-q1':
        q['detailedSteps'] = {1: dict(en='Substitute the negative choice into the polynomial.',
                                       ta='விடைகளில் உள்ள குறையெண்ணைக் கோவையில் பதிலிடுக.')}
        q['detailWhy'] = block(
            r'The real cube root of «-64» is «-4». The substitution gives zero, so choice 4 is correct.',
            r'«-64» இன் மெய்க் கனமூலம் «-4». பதிலிட்டால் பூச்சியம் கிடைப்பதால் விடை (4) சரி.')
    elif route == 'ex3.7-q5':
        q['detailedSteps'] = {1: dict(en='Check the reduced denominator of each choice.',
                                       ta='ஒவ்வொரு விடையையும் சுருக்கிய பின் அதன் பகுதியைச் சோதிக்க.')}
        q['detailWhy'] = block(
            'The denominator «5» of choice 3 fails in both editions. The English edition has «-10x^3» and constant «-5». The Tamil edition has «-10^3», so its constant is',
            'விடை (3) இன் பகுதி «5» இரு பதிப்புகளிலும் தலைமைக் கெழுவை வகுக்காது. ஆங்கிலப் பதிப்பில் «-10x^3» உள்ளது. மாறிலி உறுப்பு «-5». தமிழ்ப் பதிப்பில் «-10^3» உள்ளதால் மாறிலி உறுப்பு',
            r'-10^3-5=-1000-5=-1005')
