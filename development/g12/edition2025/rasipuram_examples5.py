"""Bilingual Detailed Mode transitions for Volume I worked examples on conics."""


def contribute(add):
    add('E5.1', 1, '4 6 13 33 34', 'Subtract each signed centre coordinate to get the horizontal and vertical displacements.',
        'கிடைமட்ட, செங்குத்து இடப்பெயர்ச்சிகளைக் காண மையத்தின் ஆயங்களை அவற்றின் குறிகளுடன் கழிக்க.',
        r'x-(-3)=x+3,\quad y-(-4)=y+4',
        check='Completing the squares recovers radius squared 9+16−16=9.')
    add('E5.2', 1, '5 24 29 33', 'The distance from the origin to the line is less than the radius, so there are two endpoints. Both equations vanish there, hence so does their linear combination.',
        'ஆதிப்புள்ளியிலிருந்து கோட்டின் தொலைவு ஆரத்தைவிடக் குறைவு. எனவே இரு வெட்டுப்புள்ளிகள் உண்டு. அங்கு இரு கோவைகளும் பூச்சியம் என்பதால் அவற்றின் நேரியல் சேர்க்கையும் பூச்சியமே.',
        r'd^2=\dfrac{5^2}{3^2+1^2}=\dfrac52<16',
        check='Chord midpoint (−3/2,−1/2) is the new centre and 16−5/2=27/2 is the new squared radius.')
    add('E5.2', 2, '6 11 13 41', 'The centre coordinates are the negatives of half the linear coefficients. Substitute and combine the two terms in the parameter.',
        'நேரியல் உறுப்புகளின் கெழுக்களைப் பாதியாக்கிக் குறிகளை மாற்றினால் மையத்தின் ஆயங்கள் கிடைக்கும். பிரதியிட்டு அளபுரி உள்ள உறுப்புகளைச் சேர்க்க.',
        r'3\left(-\dfrac{3\lambda}{2}\right)-\dfrac{\lambda}{2}+5=0',
        r'-\dfrac{9+1}{2}\lambda+5=0', r'5\lambda=5\Rightarrow\lambda=1', replace=1)
    add('E5.3', 1, '5 20 33 36', 'Complete both squares. A diameter with distinct endpoints requires a positive squared radius. Equality gives a single point and a negative value gives no real points.',
        'இரு முழு வர்க்கங்களையும் அமைக்க. விட்டத்தின் இரு முனைகளும் வேறாக இருக்க ஆரத்தின் வர்க்கம் நேர்மமாக வேண்டும். பூச்சியம் எனில் ஒரே புள்ளி. எதிர்மம் எனில் மெய்ப்புள்ளி இல்லை.',
        r'(x-3)^2+(y+2)^2=9+4-c',
        check='Every line through (3,−2) meets the locus twice exactly for c<13.')
    add('E5.4', 1, '5 16 20 33', 'Take the two endpoints in the given order. Away from the endpoints these displacements form a right angle. At either endpoint one vector is zero, so the same dot product still vanishes.',
        'கொடுத்த வரிசையில் விட்ட முனைகளை எடுக்க. பிற வட்டப்புள்ளிகளில் இந்த வெக்டர்கள் செங்கோணம் அமைக்கும். முனைகளில் ஒரு வெக்டர் பூச்சியம் என்பதால் அங்கும் புள்ளிப் பெருக்கல் பூச்சியமே.',
        r'\overrightarrow{AP}=(x+4,y+2)', r'\overrightarrow{BP}=(x-1,y-1)',
        check='Midpoint (−3/2,−1/2), radius squared 34/4; both endpoints give zero.')
    add('E5.5', 1, '7 12 33 36', 'Complete the squares. The left side measures squared distance from the centre minus squared radius, so an interior point gives a negative value.',
        'முழு வர்க்கங்களாக மாற்றுக. இடப்பக்கம் மையத் தொலைவின் வர்க்கத்திலிருந்து ஆரத்தின் வர்க்கத்தைக் கழித்த மதிப்பு. உட்புள்ளிக்கு இது எதிர்மமாகும்.',
        r'S=(x-3)^2+(y-4)^2+12-9-16', r'=(x-3)^2+(y-4)^2-13',
        check='The squared distance 1+1 is below 13, confirming S=−11.')
    add('E5.6', 1, '6 11 33', 'Each axis makes the other coordinate zero, leaving one linear equation for each intercept.',
        'ஒவ்வோர் அச்சிலும் மற்ற ஆயம் பூச்சியம். எனவே ஒவ்வொரு வெட்டுத்துண்டுக்கும் ஒரு நேரியல் சமன்பாடு கிடைக்கும்.',
        r'y=0:\quad 3x=12\Rightarrow x=4', r'x=0:\quad 4y=12\Rightarrow y=3',
        check='Squared radius (16+9)/4 and centre (2,3/2) give zero constant.')
    add('E5.7', 1, '2 5 11 33', 'For a line with nonzero normal, divide the absolute value of its expression at the centre by the normal length.',
        'கோட்டின் செங்குத்து வெக்டர் பூச்சியமற்றது. கோட்டுச் சமன்பாட்டின் இடப்பக்கத்தில் மைய ஆயங்களைப் பிரதியிட்டுக் கிடைக்கும் தனி மதிப்பை இவ்வெக்டரின் நீளத்தால் வகுக்க.',
        r'd=\dfrac{|Ah+Bk+C|}{\sqrt{A^2+B^2}}', r'\sqrt{3^2+4^2}=\sqrt{25}=5>0',
        check='2√(25−16)=6 recovers the chord length.')
    add('E5.8', 1, '12 13 21 22 33', 'Let the two signs vary independently. Each linear coefficient has sign opposite to its own centre coordinate. The constant is the same in every case.',
        'இரு குறிகளையும் தனித்தனியே தேர்ந்தெடுக்க. ஒவ்வொரு நேரியல் கெழுவின் குறியும் அதற்குரிய மைய ஆயத்தின் குறிக்கு எதிரானது. மாறிலி நான்கிலும் ஒன்றே.',
        r'(h,k)=(3s,3t),\quad s,t\in\{-1,1\}',
        r'h^2+k^2-r^2=9+9-9=9', r'x^2+y^2-6sx-6ty+9=0',
        r'(s,t)=(1,1),(1,-1),(-1,1),(-1,-1)', replace=1,
        check='Every signed centre is three units from both axes. Four independent pairs exhaust the choices.')


    add('E5.9', 2, '5 12 13 19 24 33', 'After dividing every term by three, add the squares of half the linear coefficients to both sides. The positive right side confirms a real circle.',
        'எல்லா உறுப்புகளையும் மூன்றால் வகுக்க. நேரியல் கெழுக்களின் பாதியை வர்க்கமாக்கி இருபுறமும் கூட்டுக. வலப்பக்கம் நேர்மம் என்பதால் மெய் வட்டம் கிடைக்கும்.',
        r'3x^2+3y^2+6x-9y+6=0', r'x^2+2x+y^2-3y=-2',
        r'(x+1)^2+\left(y-\dfrac32\right)^2=-2+1+\dfrac94',
        r'C=\left(-1,\dfrac32\right),\quad r=\sqrt{\dfrac54}=\dfrac{\sqrt5}{2}', replace=1,
        check='The squared radius 5/4 is positive and expansion restores the constant 6 after scaling.')
    add('E5.10', 2, '11 12 13 24', 'Subtract the second row from the first and from the third. Adding these two differences cancels the remaining opposite terms in «g». Use the first row for the constant.',
        'முதல், மூன்றாம் வரிகளிலிருந்து இரண்டாம் வரியைக் கழிக்க. கிடைக்கும் இரண்டையும் கூட்டினால் எதிர்க்குறியுள்ள «g» உறுப்புகள் நீங்கும். முதல் வரியிலிருந்து மாறிலியைக் காண்க.',
        r'-2g+4f=-2-(-5)=3', r'2g+6f=-13-(-5)=-8',
        r'10f=3-8=-5\Rightarrow f=-\dfrac12', r'-2g=3-4(-\tfrac12)=5',
        r'g=-\dfrac52,\quad c=-2+5+1=4', replace=1,
        check='Side vectors (1,−2),(2,1) have determinant 5. All three substitutions vanish, proving uniqueness.')
    add('E5.11', 1, '6 13 33 41', 'Keep the negative coordinate in brackets. Change every sign when moving from the tangent equation to its general form.',
        'எதிர்ம ஆயத்தை அடைப்புக்குறிக்குள் எழுதுக. தொடுகோட்டுச் சமன்பாட்டைப் பொது வடிவில் எழுதும்போது எல்லாக் குறிகளையும் மாற்றுக.',
        r'-3x+4y=25', r'3x-4y+25=0', r'4x-(-3)y=4x+3y=0', replace=1,
        check='Both lines contain (−3,4). Their normals have dot product 12−12=0.')
    add('E5.12', 1, '5 6 12 21 33',
        'Both signs give tangents because the intercept is squared.',
        'வெட்டுத்துண்டின் வர்க்கம் கொடுக்கப்பட்டுள்ளதால் நேர்ம, எதிர்ம மதிப்புகள் இரண்டுமே பொருந்தும்.',
        r'c^2=9(1+4^2)=9(17)',
        r'c=\pm\sqrt{9\cdot17}=\pm3\sqrt{17}', replace=1,
        check='The substituted quadratic has discriminant 64c²−68(c²−9)=0 for both signs.')
    add('E5.13', 2, '6 12 33 34 36 41', 'With distances in metres, subtract the squared radius from each squared centre abscissa. Keep only the part above water.',
        'தொலைவுகளை மீட்டரில் எடுத்து ஒவ்வொரு மையத்தின் கிடை ஆய வர்க்கத்திலிருந்தும் ஆரத்தின் வர்க்கத்தைக் கழிக்க. நீர்மட்டத்திற்கு மேலுள்ள பகுதியை மட்டும் கொள்க.',
        r'(x-12)^2+y^2=100', r'12^2-100=144-100=44', r'x^2+y^2-24x+44=0,\ y>0',
        r'(x-34)^2+y^2=100', r'34^2-100=1156-100=1056', r'x^2+y^2-68x+1056=0,\ y>0', replace=1,
        check='Intercept pairs (2,22) and (24,44) give two spans of 20 separated by 2 metres.')
    add('E5.14', 1, '5 21 33', 'The focal distance is positive. Since the axis is horizontal, the perpendicular chord keeps the first coordinate fixed and has two opposite ordinates.',
        'குவியத் தொலைவு நேர்மம். அச்சு கிடைமட்டமானதால் செங்குத்து நாணில் முதல் ஆயம் மாறாது. முனைகளின் இரண்டாம் ஆயங்கள் எதிரெதிரானவை.',
        r'a>0,\quad \sqrt{4a^2}=2|a|=2a', check='At x=a both signed ordinates square to 4a². Their difference is 4a.')
    add('E5.15', 1, '5 12 19 21 33', 'Assume positive semiaxes. For the longer horizontal semiaxis, use the focal distance to eliminate eccentricity. Taking a square root gives both endpoints.',
        'அரை அச்சுகள் நேர்மமானவை. கிடை அச்சு நீளமானால் குவியத் தொலைவைக் கொண்டு மையத்தொலைத்தகவை நீக்குக. வர்க்கமூலம் காணும்போது இரு முனைகளும் கிடைக்கும்.',
        r'a>b>0,\quad (ae)^2=a^2-b^2', r'e^2+\dfrac{y^2}{b^2}=1',
        r'y^2=b^2(1-e^2)=\dfrac{b^4}{a^2}', r'y=\pm\dfrac{b^2}{a}', replace=1,
        check='Substitution gives e²+b²/a²=1. Axis exchange gives 2a²/b and equality gives the diameter.')
    add('E5.15', 2, '20 33 36', 'For a vertical major axis, hold the second coordinate fixed instead. Equal semiaxes give a circle with a diameter through the common focus.',
        'நெட்டச்சு செங்குத்தாக இருந்தால் இரண்டாம் ஆயத்தை நிலையாக வைக்க. அரை அச்சுகள் சமமெனில் வட்டம் கிடைக்கும். ஒன்றிய குவியங்கள் வழியே செல்லும் நாண் விட்டமாகும்.',
        r'b>a:\quad y=be,\quad x=\pm\dfrac{a^2}{b}', r'a=b:\quad LL^\prime=2a', at=1)
    add('E5.16', 1, '5 11 13 33 34',
        r'The foot on the directrix is «(\sqrt2,0)». The vertex lies halfway to it from the focus. For a left-opening parabola the focus is «(-a,0)» and the directrix is «x=a».',
        r'இயக்குவரையில் செங்குத்தின் அடி «(\sqrt2,0)». இதற்கும் குவியத்திற்கும் இடையிலுள்ள நடுப்புள்ளியே முனை. இடப்புறம் திறக்கும் இப்பரவளையத்தின் குவியம் «(-a,0)», இயக்குவரை «x=a».',
        r'V=\left(\dfrac{-\sqrt2+\sqrt2}{2},0\right)=(0,0)',
        r'a=\sqrt2,\quad y^2=-4ax',
        r'y^2=-4\sqrt2\,x', replace=1,
        check='Subtracting the squared distances gives y²+4√2x=0, forcing x≤0.')


    add('E5.17', 1, '4 13 33 34', 'Subtract the vertex coordinates. The focal distance is positive, but the leftward displacement is negative.',
        'முனையின் ஆயங்களைக் கழிக்க. குவியத் தொலைவு நேர்மம். இடப்புற இடப்பெயர்ச்சி எதிர்மம்.',
        r'X=x-5,\quad Y=y-(-2)=y+2', r'a=|2-5|=3,\quad Y^2=-4aX',
        check='The translated focus (−3,0) maps back to (2,−2).')
    add('E5.18', 1, '5 19 33 34', 'Measure from the vertex. The point is above it, so the opening is upward and the vertical displacement is nonzero.',
        'முனையிலிருந்து அளக்க. புள்ளி மேலே உள்ளதால் பரவளையம் மேல்நோக்கித் திறக்கும். செங்குத்து இடப்பெயர்ச்சி பூச்சியமல்ல.',
        r'X=3-(-1)=4,\quad Y=6-(-2)=8', r'X^2=4aY,\quad 4Y=32>0',
        check='At (3,6), 9+6−12−3=0; completing the square restores the vertex.')
    add('E5.19', 2, '2 6 13 33 41', 'Measure one focal distance up to the focus and the same distance down to the directrix. The focal chord has length four times that distance.',
        'முனையிலிருந்து ஒரு குவியத் தொலைவு மேலே குவியமும் அதே தொலைவு கீழே இயக்குவரையும் அமையும். செவ்வகல நீளம் அத்தொலைவின் நான்கு மடங்கு.',
        r'V=(2,-1),\quad a=\dfrac54', r'F=(h,k+a)=\left(2,\dfrac{-4+5}{4}\right)=\left(2,\dfrac14\right)',
        r'y=k-a=\dfrac{-4-5}{4}=-\dfrac94', r'4y+9=0,\quad 4a=4\cdot\dfrac54=5', replace=1,
        check='Halfway between y=1/4 and −9/4 is y=−1. At focus level (x−2)²=25/4.')
    add('E5.20', 1, '2 5 24 33', 'The midpoint of the foci is the centre. The horizontal semiaxis exceeds the focal distance, giving a positive second denominator.',
        'குவியங்களின் நடுப்புள்ளியே மையம். கிடை அரை அச்சு குவியத் தொலைவைவிடப் பெரியதால் இரண்டாம் பகுதி நேர்மம்.',
        r'h=\dfrac{-2+2}{2}=0,\quad k=0', r'a>c,\quad \dfrac{x^2}{a^2}+\dfrac{y^2}{a^2-c^2}=1',
        check='Distances from (3,0) to the foci are 1 and 5, summing to 6.')
    add('E5.21', 1, '11 12 13 23 33', 'The perpendicular distance to a vertical line is the absolute horizontal difference. Both lengths are nonnegative, so squaring and multiplying by four preserve equivalence.',
        'செங்குத்துக் கோட்டிற்கான தொலைவு கிடை ஆய வேறுபாட்டின் தனி மதிப்பு. இரு நீளங்களும் எதிர்மமற்றதால் வர்க்கப்படுத்தி நான்கால் பெருக்குவது சமமான நிபந்தனையைத் தரும்.',
        r'\sqrt{(x-2)^2+(y-3)^2}=\dfrac{|x-7|}{2}',
        r'4[(x-2)^2+(y-3)^2]=(x-7)^2',
        r'\begin{aligned}&4x^2-16x+16+4y^2-24y+36\\&\quad=x^2-14x+49\end{aligned}',
        r'3x^2+4y^2-2x-24y+3=0', replace=1,
        check='Right focus 1/3+5/3=2 and directrix 1/3+20/3=7. Both recovered from the axes.')
    add('E5.21', 2, '12 19 33 34 41', 'Account for the outer coefficients when completing the squares. Divide by the positive right side. The larger denominator gives the horizontal major axis.',
        'முழு வர்க்கமாக்கும்போது வெளிக் கெழுக்களையும் சேர்த்துக் கணக்கிடுக. நேர்ம வலப்பக்கத்தால் வகுக்க. பெரிய பகுதி கிடைமட்ட நெட்டச்சைக் காட்டுகிறது.',
        r'3(x^2-\tfrac23x)+4(y^2-6y)=-3', r'-3+3(\tfrac13)^2+4(3)^2=\dfrac{100}{3}',
        r'3(x-\tfrac13)^2+4(y-3)^2=\dfrac{100}{3}', r'\dfrac{(x-\tfrac13)^2}{\frac{100}{9}}+\dfrac{(y-3)^2}{\frac{25}{3}}=1',
        r'a=\dfrac{10}{3},\quad b=\dfrac5{\sqrt3}', r'2a=\dfrac{20}{3},\quad 2b=\dfrac{10}{\sqrt3}', replace=1)
    add('E5.22', 1, '11 12 34', 'After factoring out each quadratic coefficient, square half the remaining linear coefficient.',
        'இருபடிக் கெழுக்களை வெளியே எடுத்தபின் மீதமுள்ள நேரியல் கெழுக்களின் பாதியை வர்க்கமாக்குக.',
        r'4(x^2+10x)+36(y^2-8y)=-532', r'4(5^2)=100,\quad36(-4)^2=576',
        check='The squared focal distance is 36−4=32. The endpoints at y=4 differ by 12.')
    add('E5.22', 2, '2 5 6 12 33',
        'The distance from the centre to each focus is the positive square root of the difference of the squared semiaxes.',
        'மையத்திலிருந்து ஒவ்வொரு குவியத்திற்குமான தொலைவைக் காண அரை அச்சுகளின் வர்க்கங்களைக் கழித்து நேர்ம வர்க்கமூலம் எடுக்க.',
        r'c^2=a^2-b^2=6^2-2^2=36-4=32',
        r'c=\sqrt{32}=\sqrt{16\cdot2}=4\sqrt2')
    add('E5.23', 1, '11 12 33 34', 'The horizontal square carries a factor of four. Add its full correction and the vertical correction to both sides.',
        'கிடை ஆய வர்க்கத்தின் கெழு நான்கு. அதற்குரிய முழுத் திருத்தத்தையும் செங்குத்து ஆயத் திருத்தத்தையும் இருபுறமும் கூட்டுக.',
        r'4(x^2+6x)+y^2-2y=-21', r'-21+4(3^2)+(-1)^2=16',
        check='At either focal ordinate, (x+3)²/4=1−12/16=1/4, giving chord length 2.')
    add('E5.23', 2, '2 5 6 12 33',
        'The distance from the centre to each focus is the positive square root of the difference of the squared semiaxes.',
        'மையத்திலிருந்து ஒவ்வொரு குவியத்திற்குமான தொலைவைக் காண அரை அச்சுகளின் வர்க்கங்களைக் கழித்து நேர்ம வர்க்கமூலம் எடுக்க.',
        r'c^2=a^2-b^2=4^2-2^2=16-4=12',
        r'c=\sqrt{12}=\sqrt{4\cdot3}=2\sqrt3')
    add('E5.24', 1, '2 5 33', 'Use the positive term for the transverse axis. The foci lie beyond the vertices, so the other squared semiaxis is positive.',
        'குறுக்கச்சுக்குரிய உறுப்பை நேர்மமாக எழுதுக. குவியங்கள் முனைகளுக்கு அப்பால் உள்ளதால் மற்ற அரை அச்சின் வர்க்கம் நேர்மம்.',
        r'\dfrac{y^2}{a^2}-\dfrac{x^2}{b^2}=1,\quad c^2=a^2+b^2', r'c=6>4=a',
        check='On x=0, y=±4 and the focal distance is √(16+20)=6.')


    add('E5.25', 1, '2 6 12 33', 'Divide each coefficient separately. For a hyperbola the two squared semiaxes add to the squared focal distance.',
        'ஒவ்வொரு கெழுவையும் தனியே வகுக்க. அதிபரவளையத்தில் அரை அச்சுகளின் வர்க்கங்களின் கூடுதல் குவியத் தொலைவின் வர்க்கம்.',
        r'\dfrac9{144}=\dfrac1{16},\qquad\dfrac{16}{144}=\dfrac19', r'c^2=a^2+b^2',
        check='At y=0 the two roots are ±4 and c²=25.')
    add('E5.26', 2, '2 5 19 33 34', 'The positive horizontal term puts both foci on the horizontal through the centre. Divide the focal distance by the positive transverse semiaxis.',
        'கிடை ஆய உறுப்பு நேர்மம். ஆகவே இரு குவியங்களும் மையம் வழியே செல்லும் கிடைக்கோட்டில் அமையும். குவியத் தொலைவை நேர்ம அரைக் குறுக்கச்சால் வகுக்க.',
        r'c^2=a^2+b^2,\quad F=(h\pm c,k)', r'e=\dfrac ca,\quad a=\sqrt{25}=5>0',
        check='The foci have midpoint (2,1); half their separation gives 6, greater than 5.')
    add('E5.27', 1, '2 5 11 12 19', 'Eccentricity is a ratio, so the astronomical units cancel. Take the positive root because focal distance is positive.',
        'மையத்தொலைத்தகவு ஒரு விகிதம். எனவே விண்ணியல் அலகுகள் நீங்கும். குவியத் தொலைவு நேர்மம் என்பதால் நேர்ம வர்க்கமூலம் எடுக்க.',
        r'e=\dfrac ca,\quad c^2=a^2-b^2', r'c^2=327.2481-20.7936=306.4545', r'e=\dfrac{\sqrt{306.4545}}{18.09}\approx0.9677\approx0.97', replace=1,
        check='Using full lengths gives √(1−(9.12/36.18)²)=0.96770823.')
    add('E5.28', 1, '5 12 20 24 33 34 41', 'In order, the squared coefficients are unequal positives, equal positives, only one nonzero, and opposite signs. Complete the squares to rule out empty or degenerate cases.',
        'வரிசையாக வர்க்கக் கெழுக்கள் சமமற்ற நேர்மங்கள், சமமான நேர்மங்கள், ஒன்றே பூச்சியமற்றது, எதிர்க்குறிகள் என அமைகின்றன. வெற்றுக் கணமோ சிதைந்த வடிவமோ இல்லை என முழு வர்க்கமாக்கிச் சோதிக்க.',
        r'(1)\quad 4x^2+16y^2=64', r'\dfrac{x^2}{16}+\dfrac{y^2}{4}=1',
        r'(2)\quad x^2+4x+y^2+y=4', r'(x+2)^2+(y+\tfrac12)^2=4+4+\tfrac14',
        r'(3)\quad x^2-x=2y+3', r'(x-\tfrac12)^2=2y+\tfrac{13}{4}',
        r'(4)\quad4(x^2-4x)-9(y^2-2y)=29', r'4(x-2)^2-9(y-1)^2=29+16-9=36', replace=1,
        check='Nonzero axes in (1),(4), r²=33/4 in (2), and a nonzero y coefficient in (3) exclude degeneracy.')
    add('E5.29', 1, '5 11 12 33 34', 'Add nine before translating to the vertex. Verify that the translated point belongs to the curve before applying the tangent formula.',
        'முனையை ஆதியாக மாற்றுமுன் ஒன்பதைக் கூட்டுக. தொடுகோட்டுச் சூத்திரத்தைப் பயன்படுத்துமுன் புதிய ஆயங்கள் வளைவரையை நிறைவு செய்வதைச் சோதிக்க.',
        r'x^2+6x+9=-4y-5+9', r'X_1=1+3=4,\quad Y_1=-3-1=-4', r'4^2=-4(-4)=16',
        check='Substituting y=−2x−1 produces (x−1)²=0. Normal slope 1/2 gives product −1.')
    add('E5.29', 1, '2 5 6 11 33',
        r'Translation keeps the axes parallel. For «X^2=-4aY» the tangent at «(X_1,Y_1)» uses the same negative sign. Compare the coefficient of «Y».',
        r'அச்சுகளை இணையாக நகர்த்தியுள்ளோம். «X^2=-4aY» என்ற பரவளையத்தின் «(X_1,Y_1)» புள்ளியில் தொடுகோட்டுச் சமன்பாட்டிலும் எதிர்மக் குறியே வரும். «Y»-இன் கெழுவை ஒப்பிடுக.',
        r'XX_1=-2a(Y+Y_1)',
        r'-4a=-4\Rightarrow a=1,\quad -2a=-2')
    add('E5.30', 1, '2 5 6 19 33 41', 'Write the tangent at the parametric point, then the normal. Both trigonometric divisors are nonzero here.',
        'அளபுரிப் புள்ளியில் முதலில் தொடுகோட்டையும் பின்னர் செங்கோட்டையும் எழுதுக. இங்கு இரு முக்கோணவியல் வகுத்திகளும் பூச்சியமற்றவை.',
        r'\cos\theta=\sin\theta=\dfrac1{\sqrt2}\ne0',
        r'\dfrac{x\cos\theta}{a}+\dfrac{y\sin\theta}{b}=1', r'\dfrac{x}{\sqrt2(4\sqrt2)}+\dfrac{y}{\sqrt2(2\sqrt2)}=1',
        r'\dfrac{x}{8}+\dfrac{y}{4}=1\Rightarrow x+2y=8',
        r'\dfrac{ax}{\cos\theta}-\dfrac{by}{\sin\theta}=a^2-b^2', r'4\sqrt2\cdot\sqrt2 x-2\sqrt2\cdot\sqrt2 y=32-8',
        r'8x-4y=24\Rightarrow 2x-y=6', replace=1,
        check='At (4,2) the gradient (8,16) is parallel to (1,2); normal line direction (1,2) is perpendicular to tangent.')
    add('E5.31', 1, '5 11 33 36 37', 'On the upper arch the height decreases as the squared horizontal distance increases. Thus the lowest clearance over a centred truck occurs at both outer edges.',
        'மேல் வளைவில் கிடைத் தொலைவின் வர்க்கம் அதிகரிக்கும்போது உயரம் குறைகிறது. எனவே நடுவில் செல்லும் வாகனத்தின் இரு ஓரங்களில்தான் இடைவெளி மிகக் குறைவு.',
        r'a=\dfrac{12}{2}=6,\quad |x|\le\dfrac32', r'y^2=9\left(1-\dfrac{x^2}{36}\right),\quad y\ge0',
        r'x=\pm\dfrac32:\quad \dfrac{x^2}{36}=\dfrac9{4\cdot36}=\dfrac1{16}',
        r'y^2=9\left(1-\dfrac1{16}\right)=\dfrac{135}{16}', replace=1,
        check='Edge clearance holds exactly since 135/16>2.7².')
    add('E5.32', 1, '13 14 33 37', 'The sum of the two focal distances is constant. Their difference in absolute value is bounded by the distance between the foci, with equality at either major vertex. This locates both extrema.',
        'இரு குவியத் தொலைவுகளின் கூடுதல் மாறாது. அவற்றின் வித்தியாசத்தின் தனி மதிப்பு குவியங்களுக்கிடைத் தொலைவை மீறாது. நெட்டச்சின் இரு முனைகளிலும் சமம் என்பதால் அங்கே பெருமமும் சிறுமமும் கிடைக்கும்.',
        r'PS+PS^\prime=2a,\quad |PS-PS^\prime|\le2c', r'a-c\le PS\le a+c',
        check='Using the printed distances in millions gives a=123.25 and c=28.75.')
    add('E5.33', 1, '6 13 33 34 36', 'In metres, each end is half the span from the middle and below the vertex. Only the portion between those ends represents the bridge.',
        'மீட்டரில் ஒவ்வொரு முனையும் நடுவிலிருந்து பாதி அகலத் தொலைவில் உச்சிக்குக் கீழே உள்ளது. இரு முனைகளுக்கிடைப்பட்ட பகுதியே பாலத்தின் வளைவு.',
        r'x=\pm\dfrac{40}2,\quad y=-15', r'-20\le x\le20,\quad -15\le y\le0',
        check='Both endpoints satisfy 3·400=−80(−15); y≤0 with equality only at x=0.')


    add('E5.34', 1, '4 6 21 33 34', 'Choose the axis from the vertex towards the focus. The given depth fixes the first coordinate. Opposite ordinates locate the two edges.',
        'முனையிலிருந்து குவியம் நோக்கி அச்சை அமைக்க. ஆழம் முதல் ஆயமாகும். எதிரெதிர் இரண்டாம் ஆயங்கள் இரு ஓரங்களைக் குறிக்கும்.',
        r'V=(0,0),\quad F=(2,0),\quad x=3', r'\sqrt{24}=\sqrt{4\cdot6}=2\sqrt6',
        check='Edge separation is 2√6−(−2√6)=4√6 metres.')
    add('E5.35', 1, '2 6 11 33', 'Multiply both sides by thirty-two. The coefficient of the height is four times the distance from the vertex to the focus.',
        'இருபுறமும் முப்பத்திரண்டால் பெருக்குக. உயரத்தின் கெழு முனையிலிருந்து குவியத்திற்கான தொலைவின் நான்கு மடங்கு.',
        r'32y=32\cdot\dfrac{x^2}{32}=x^2', r'4a=32\Rightarrow a=\dfrac{32}{4}=8', replace=1,
        check='At y=8 the cross section x=±16 gives focal chord 32, four times the height.')
    add('E5.36', 1, '4 6 19 21 33', 'Both rims have the same positive depth. Since the axis bisects their separation, use half the width for the ordinate.',
        'இரு விளிம்புகளின் ஆழமும் ஒரே நேர்ம மதிப்பு. அச்சு அகலத்தைச் சமமாகப் பிரிப்பதால் இரண்டாம் ஆயத்திற்கு பாதி அகலத்தை எடுக்க.',
        r'x=30>0,\quad y=\pm\dfrac{40}{2}=\pm20', r'4a=\dfrac{y^2}{x}',
        check='With a=10/3 the rim at depth 30 has y²=400, recovering width 40 cm.')
    add('E5.37', 1, '2 5 21 33', 'The larger denominator is horizontal. Choose the positive focal coordinate because the shared focus is on the right.',
        'பெரிய பகுதி கிடை ஆயத்திற்கு உரியது. பொதுக் குவியம் வலப்புறமுள்ளதால் நேர்ம ஆயத்தைத் தேர்க.',
        r'c^2=a^2-b^2,\quad F=(\pm c,0)', r'c=\sqrt{16-9}=\sqrt7,\quad F_R=(\sqrt7,0)', replace=1,
        check='Parabolic coefficient divided by four equals the positive elliptical focal distance √7.')
    add('E5.37', 2, '2 5 6 33',
        'For a right-opening parabola with vertex at the origin, use the distance to its focus.',
        'முனை ஆதியில் அமைந்து வலப்புறம் திறக்கும் பரவளையத்திற்கு முனையிலிருந்து குவியத்திற்கான தொலைவைப் பயன்படுத்துக.',
        r'y^2=4a_{\text{par}}x,\quad a_{\text{par}}=\sqrt7',
        r'y^2=4(\sqrt7)x=4\sqrt7\,x', replace=1)
    add('E5.38', 1, '4 6 21 33', 'Place the centre at the midpoint of the floor. The ceiling covers only the upper half, so its height is already the vertical semiaxis.',
        'தரையின் நடுப்புள்ளியை மையமாக்குக. கூரை மேற்பாதி மட்டுமே என்பதால் அதன் உயரமே செங்குத்து அரை அச்சு.',
        r'a=\dfrac{34}2=17,\quad b=8,\quad F=(\pm c,0)',
        check='Each focus is 17−15=2 metres from its nearer end.')
    add('E5.39', 1, '12 21 33 34 36', 'The larger denominator gives a horizontal axis through the shifted centre. Round directly to whole centimetres. Rounding first to tenths would put the value exactly at the halfway mark.',
        'பெரிய பகுதியால் நகர்த்தப்பட்ட மையம் வழியாகக் கிடைமட்ட நெட்டச்சு அமைகிறது. நேரடியாக முழுச் சென்டிமீட்டருக்கு முழுமையாக்குக. முதலில் ஒரு தசம இடத்திற்கு மாற்றினால் மதிப்பு சரிபாதியில் அமையும்.',
        r'C=(11,0),\quad c^2=484-64=420', r'20^2<420<20.5^2=420.25',
        r'20<\sqrt{420}<20.5', r'F=(11\pm\sqrt{420},0)', replace=1,
        check='20.5²=420.25 exceeds 420. The coordinates round to −9 and 31; the central distance rounds to 20.')
    add('E5.40', 2, '5 18 21 23 33 36', 'A positive difference selects the branch closer to the upper station. The full equation permits both signs, so keep this restriction for the ship.',
        'தொலைவு வேறுபாடு நேர்மம் என்பதால் மேலுள்ள நிலையத்திற்கு அருகிலான கிளை கிடைக்கும். முழுச் சமன்பாடு இரு குறிகளையும் அனுமதிப்பதால் கப்பலுக்கு இக்கட்டுப்பாட்டை வைத்திருக்க.',
        r'PA>PB\Rightarrow y^2>(y-600)^2', r'1200y>360000\Rightarrow y>300',
        r'(y-300)^2\ge10000\Rightarrow y\ge400', at=1,
        check='At (0,400), 400−200=200. The other vertex yields −200, excluding that branch.')
    add('E5.41', 1, '6 13 33 34', 'Measure all heights from the parabolic vertex first. Subtract the midpoint height to place the origin at the hyperbola centre.',
        'முதலில் பரவளைய முனையிலிருந்து உயரங்களை அளக்க. குவியங்களின் நடுப்புள்ளி உயரத்தைக் கழித்து அதிபரவளைய மையத்தை ஆதியாக்குக.',
        r'H=\dfrac{14+2}{2}=8', r'y_1=14-8=6,\quad y_2=2-8=-6', r'y_V=14-1-8=5',
        check='At the upper vertex focal distances are 1 and 11, differing by 10=2a.')


def refine(q):
    """Keep the bilingual heading before the calculation, without giving away its result."""
    headings = {
        '5.16': (1, 'Locate the vertex and choose the opening direction.',
                 'முனையையும் பரவளையம் திறக்கும் திசையையும் காண்க.'),
        '5.22': (2, r'The centre is «(-5,4)». The longer axis is horizontal, with «a=6» and «b=2».',
                 r'மையம் «(-5,4)». நெட்டச்சு கிடைமட்டமாக உள்ளது. இங்கு «a=6», «b=2».'),
        '5.23': (2, r'Since «16>4», the longer axis is vertical, with «a=4» and «b=2».',
                 r'«16>4» என்பதால் நெட்டச்சு செங்குத்தாக உள்ளது. இங்கு «a=4», «b=2».'),
        '5.37': (2, r'The parabola opens right from «(0,0)» towards the shared focus.',
                 r'பரவளையம் «(0,0)» என்ற முனையிலிருந்து பொதுக் குவியத்தை நோக்கி வலப்புறம் திறக்கிறது.'),
    }
    if q.get('kind') == 'textbook-example' and q['key'] in headings:
        step, en, ta = headings[q['key']]
        q['detailedSteps'] = {step: dict(en=en, ta=ta)}
