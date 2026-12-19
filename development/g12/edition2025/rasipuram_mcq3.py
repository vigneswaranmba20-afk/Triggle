"""Theory of Equations • Exercise 3.7, Detailed Mode only."""


def contribute(add):
    add('3.7/1', 1, '6 11 13 30',
        'Move the constant to the other side. A negative cube needs a negative real base. Test the listed negative number.',
        'மாறிலியை மறுபக்கம் மாற்றுக. கனம் குறையெண் எனில் அதன் மெய்யெண் அடிமானமும் குறையெண். கொடுத்துள்ள குறையெண்ணைச் சோதிக்க.',
        r'x^3=-64', r'(-4)(-4)(-4)=16(-4)=-64',
        check='The other cubes are 0, 64 and −64i, none equal to −64.')
    add('3.7/2', 1, '2 5 7 17 20',
        r'Let «a,b» be the nonzero leading coefficients. The leading term of «f» uses «m» factors of «g». To obtain the highest power, take «bx^n» from each factor.',
        r'பூச்சியமற்ற தலைமைக் கெழுக்கள் «a,b» என்க. «f»-இன் தலைமையுறுப்பில் «g» ஆனது «m» முறை காரணியாக வருகிறது. மிக உயர்ந்த அடுக்கைப் பெற ஒவ்வொரு காரணியிலும் «bx^n»-ஐ எடுக்க.',
        r'h(x)=a[g(x)]^m+\cdots', r'a(bx^n)^m=ab^m x^{nm}',
        check='For n>0 all lower terms have degree <mn. A nonzero constant outer polynomial gives degree 0.')
    add('3.7/3', 1, '2 5 20 24 38',
        r'For «n\ge1» the theorem gives at least one complex zero. Extract its linear factor and repeat until only the leading coefficient remains. A repeated zero and two non-real zeros can occur together.',
        r'«n\ge1» எனில் தேற்றத்தின்படி குறைந்தது ஒரு கலப்பெண் பூச்சியமாக்கி உண்டு. அதற்குரிய நேரிய காரணியைப் பிரித்தெடுக்க. தலைமைக் கெழு மட்டும் எஞ்சும் வரை இதைத் தொடர்க. ஒரே கோவையில் இரட்டை மூலமும் இரு மெய்யற்ற மூலங்களும் வரலாம்.',
        r'(x-1)^2(x^2+1)=0', r'x=1,1,i,-i',
        check='Every extraction reduces degree by one. The degree-four example also rules out all other universal assertions.')
    add('3.7/4', 1, '2 5 11 13 19',
        r'In «(x-\alpha)(x-\beta)(x-\gamma)», choosing two negative constants gives a positive pair product times «x». Choosing all three gives the negative product. Compare coefficients.',
        r'«(x-\alpha)(x-\beta)(x-\gamma)»-இல் இரு கழித்தல் குறிகளின் பெருக்கலால் «x»-இன் கெழுவில் சோடிப் பெருக்கல்கள் கூட்டப்படுகின்றன. மூன்று கழித்தல் குறிகளின் பெருக்கலால் மாறிலி உறுப்பில் குறை அடையாளம் வருகிறது. கெழுக்களை ஒப்பிடுக.',
        r'\begin{aligned}q&=(-\alpha)(-\beta)+(-\beta)(-\gamma)\\&\quad+(-\gamma)(-\alpha)\end{aligned}',
        r'r=(-\alpha)(-\beta)(-\gamma)',
        check='Multiplying the reciprocal sum by the nonzero product −r recovers q, including for repeated roots.')
    add('3.7/4', 1, '6 12 19',
        r'When «r\ne0», none of the roots is zero. Multiply each numerator and denominator by the other two roots.',
        r'«r\ne0» எனில் எந்த மூலமும் பூச்சியமல்ல. ஒவ்வொரு பின்னத்தின் தொகுதியையும் பகுதியையும் மற்ற இரு மூலங்களின் பெருக்கற்பலனால் பெருக்குக.',
        r'\dfrac{1}{\alpha}=\dfrac{\beta\gamma}{\alpha\beta\gamma}',
        r'\sum\dfrac1\alpha=\dfrac{\beta\gamma+\gamma\alpha+\alpha\beta}{\alpha\beta\gamma}'
        r'=\dfrac q{-r}', at=2)
    add('3.7/5', 1, '2 5 6 19 43',
        r'Both polynomials have integer coefficients. For a root «\dfrac{p}{q}» in lowest terms with «q>0», the rational root theorem requires «p» to divide the constant and «q» to divide the leading coefficient. Compare the denominators in option order.',
        r'இரு கோவைகளிலும் கெழுக்கள் முழு எண்கள். «q>0» எனக் கொண்டு சுருக்கிய வடிவில் மூலம் «\dfrac{p}{q}» என்க. விகிதமுறு மூலத் தேற்றப்படி «p» மாறிலி உறுப்பையும் «q» தலைமைக் கெழுவையும் வகுக்க வேண்டும். விடைகளின் வரிசையில் பகுதிகளை ஒப்பிடுக.',
        r'-10^3-5=-1000-5=-1005', r'q=1,\ 4,\ 5,\ 1', r'4=1\cdot4=4\cdot1',
        check='For constants −5 and −1005 the numerators −1, 5 and 5 all divide both. Only the reduced denominator 5 fails.')
    add('3.7/6', 1, '2 5 6 13 20 21 31 36',
        r'One root is zero. If all three are real, their sum «k» is real. For real «k» the quadratic formula gives two real roots counting multiplicity exactly when the radicand is nonnegative.',
        r'ஒரு மூலம் பூச்சியம். மூன்றும் மெய்யெண்கள் எனில் அவற்றின் கூடுதல் «k» மெய்யெண். «k» மெய்யெண்ணாக இருக்கும்போது, வர்க்கமூலத்தினுள் உள்ள எண் குறையெண்ணாக இல்லாதபோது மட்டுமே மடங்குடன் இரு மெய் மூலங்கள் கிடைக்கும்.',
        r'\Delta=b^2-4ac=(-k)^2-4(1)(9)', r'x=\dfrac{k\pm\sqrt{k^2-36}}2',
        r'k^2\ge36\iff k\le-6\lor k\ge6', at=1,
        check='At k=6 the quadratic is (x−3)² and at −6 it is (x+3)². Its constant 9 excludes a second zero root.')
    add('3.7/7', 1, '18 21 33 36 38',
        r'Under the zero interpretation the expression is the square of «\sin^2x-1». A square vanishes only when its base vanishes. In one revolution the vertical coordinate on the unit circle reaches each extreme once.',
        r'கோவையைப் பூச்சியத்திற்குச் சமமாக்கினால் «\sin^2x-1»-இன் வர்க்கம் பூச்சியம். அடிமானம் பூச்சியமாக இருந்தால் மட்டுமே அதன் வர்க்கம் பூச்சியம். அலகு வட்டத்தில் ஒரு முழுச் சுற்றில் செங்குத்து ஆயம் ஒவ்வொரு எல்லை மதிப்பையும் ஒருமுறை அடையும்.',
        r'\sin^2x=1\iff\sin x=\pm1', r'\sin\dfrac\pi2=1,\quad\sin\dfrac{3\pi}2=-1',
        check='Both angles give 1−2+1=0. Both interval endpoints give 1.',
        blocker='Both prints omit the relation to be satisfied. The two angles assume equality to zero.')
    add('3.7/8', 1, '2 12 19 25 31 37',
        r'Test «a=-1». The quadratic has no real zero and opens upwards, so even this negative parameter fails. For the exact condition divide the given polynomial «P» by the positive candidate «x».',
        r'«a=-1» எனச் சோதிக்க. இருபடிக் கோவைக்கு மெய் மூலம் இல்லை. அதன் வரைபடம் மேல்நோக்கித் திறப்பதால் இந்தக் குறை மதிப்பும் போதாது. சரியான நிபந்தனைக்குக் கொடுத்த கோவை «P»-ஐ மிகையெண் «x»-ஆல் வகுக்க.',
        r'\Delta=(-10)^2-4(12)(1999)', r'=100-95952=-95852<0',
        r'F(x)=x^2+12x+\dfrac{1999}x', r'\dfrac{P(x)}x=F(x)+10a',
        check='For x>0, F′ is strictly increasing from −∞ to ∞. At its zero c the level F(c) is attained. Continuity gives all higher levels.',
        blocker='The printed key gives a necessary condition only. None of the four choices is equivalent to existence.')
    add('3.7/8', 1, '24 31 37',
        r'The derivative increases from negative infinity to positive infinity, so it vanishes at exactly one positive number «c». The function falls before «c» and rises after it.',
        r'வகைக்கெழு குறை முடிவிலியிலிருந்து மிகை முடிவிலி வரை அதிகரிக்கிறது. எனவே ஒரே ஒரு மிகையெண் «c»-இல் அது பூச்சியமாகிறது. சார்பு «c»-க்கு முன் குறைந்து அதன்பின் அதிகரிக்கிறது.',
        r"F'(x)=2x+12-\dfrac{1999}{x^2}", r"F''(x)=2+\dfrac{3998}{x^3}>0",
        r"c^2F'(c)=2c^3+12c^2-1999=0")
    add('3.7/8', 1, '18 31 36 37',
        r'At equality «x=c» is a root. Above this minimum, every level is reached because «F» is continuous and grows without bound to the right. A lower level is impossible.',
        r'சமநிலையில் «x=c» ஒரு மூலம். «F» தொடர்ச்சியாக இருந்து வலப்புறம் வரம்பின்றி அதிகரிப்பதால் சிறும மதிப்புக்கு மேற்பட்ட ஒவ்வொரு மதிப்பையும் அடைகிறது. அதற்குக் கீழான மதிப்பை அடைய முடியாது.',
        r'\exists x>0:\ F(x)=-10a', r'\iff -10a\ge F(c)', r'\iff a\le-\dfrac{F(c)}{10}')
    add('3.7/9', 1, '6 13 15 21 30 43',
        r'By the factor theorem the zero «-1» gives the factor «x+1». Multiply back to check the quotient. The quadratic formula gives the remaining conjugate pair.',
        r'காரணித் தேற்றத்தின்படி «-1» என்ற பூச்சியமாக்கிக்குரிய காரணி «x+1». ஈவைச் சரிபார்க்க மீண்டும் பெருக்குக. இருபடிச் சூத்திரத்தால் எஞ்சிய இணைக் கலப்பெண் மூலங்கள் கிடைக்கும்.',
        r'(-1)^3+2(-1)+3=-1-2+3=0', r'(x+1)(x^2-x+3)', r'=x^3-x^2+3x+x^2-x+3', r'=x^3+2x+3',
        r'x=\dfrac{1\pm\sqrt{1-4(1)(3)}}2', r'=\dfrac{1\pm i\sqrt{11}}2',
        check='The quadratic roots sum to 1 and multiply to 3. Together with −1 all three roots are accounted for.',
        blocker='Tamil choice 1 says real instead of non-real. English choice 1 is valid in the textbook sense of imaginary.')
    add('3.7/10', 1, '2 5 6 13 20 38 43',
        r'In the binomial expansion choose «-x» from «r» of the «n» factors and «1» from the others. For «n\ge1» the resulting product vanishes only at one positive number, once per factor.',
        r'ஈருறுப்பு விரிவில் «n» காரணிகளில் «r» காரணிகளிலிருந்து «-x»-ஐயும் மற்றவற்றிலிருந்து «1»-ஐயும் தேர்க. «n\ge1» எனில் ஒரே ஒரு மிகையெண் மதிப்பில் மட்டுமே பெருக்கற்பலன் பூச்சியமாகும். ஒவ்வொரு காரணிக்கும் அந்த மூலத்தை ஒருமுறை எண்ணுக.',
        r'\binom nr1^{n-r}(-x)^r=\binom nr(-1)^rx^r', r'1-x=0\iff x=1',
        check='The coefficient of xⁿ is (−1)ⁿ, so the n equal factors exhaust the degree. For n=0 the sum is 1.')
