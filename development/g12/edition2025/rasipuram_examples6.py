"""Worked examples on vectors, lines and planes. All insertions are Detailed Mode only."""


def contribute(add):
    add('E6.1', 2, '11 12 13 16 40', 'A squared length is a dot product with itself. Both factors carry a minus sign. The mixed products agree because the dot product is commutative.',
        'ஒரு வெக்டரை அதனுடனேயே திசையிலிப் பெருக்கல் செய்தால் நீளத்தின் வர்க்கம் கிடைக்கும். இரு காரணிகளிலும் எதிர்க்குறி உள்ளது. பரிமாற்றுப் பண்பால் கலப்புப் பெருக்கல்கள் சமம்.',
        r'a^2=\mathbf a\cdot\mathbf a',
        r'=[-(\mathbf b+\mathbf c)]\cdot[-(\mathbf b+\mathbf c)]',
        r'=b^2+\mathbf b\cdot\mathbf c+\mathbf c\cdot\mathbf b+c^2', at=1,
        check='CA is opposite AC, so CA·AB=−bc cos A. Cyclic replacement gives the other two equations.')
    add('E6.2', 1, '4 5 19 33', 'Orient the three sides in cyclic order. Their lengths are positive in a triangle, so each can be used as a divisor.',
        'மூன்று பக்கங்களையும் சுழற்சி வரிசையில் திசைப்படுத்துக. முக்கோணத்தில் அவற்றின் நீளங்கள் நேர்மம் என்பதால் அவற்றால் வகுக்கலாம்.',
        r'\mathbf a=\overrightarrow{BC},\quad\mathbf b=\overrightarrow{CA},\quad\mathbf c=\overrightarrow{AB}',
        r'a=|\mathbf a|>0,\quad b,c>0',
        check='Dotting closure with BC gives a²−ab cos C−ac cos B=0, and cyclic permutation proves the other projections.')
    add('E6.2', 2, '6 13 33', 'Reverse the incoming side at each vertex to read the interior angle. The reversal changes the sign of its dot product.',
        'ஒவ்வோர் உச்சியிலும் உள்ளகக் கோணத்தைக் காண உச்சிக்கு வரும் பக்கத்தின் திசையை மாற்றுக. இதனால் திசையிலிப் பெருக்கலின் குறி மாறும்.',
        r'\mathbf a\cdot\mathbf b=ab\cos(\pi-C)=-ab\cos C',
        r'\mathbf a\cdot\mathbf c=ac\cos(\pi-B)=-ac\cos B', at=1)
    add('E6.3', 3, '2 6 13 25 38', 'Subtract the first direction from the second. Whole turns and reversal leave cosine unchanged. Both lengths equal one by the Pythagorean identity.',
        'இரண்டாம் திசைக் கோணத்திலிருந்து முதல் கோணத்தைக் கழிக்க. முழுச் சுற்றாலும் திசை மாற்றத்தாலும் கொசைன் மாறாது. பிதாகரஸ் முற்றொருமையால் இரு நீளங்களும் ஒன்றே.',
        r'\delta=\beta-(-\alpha)=\alpha+\beta', r'\hat a\cdot\hat b=|\hat a||\hat b|\cos\delta',
        r'=1\cdot1\cdot\cos\delta',
        check='The y components contribute (−sin α)sin β. The angle argument uses only evenness and periodicity.')
    add('E6.4', 1, '4 5 19 33', 'Use directed sides in order. In a nondegenerate triangle each angle lies strictly between zero and a straight angle. Thus all divisors used below are positive.',
        'பக்கங்களை வரிசையாகத் திசைப்படுத்துக. சிதையாத முக்கோணத்தின் ஒவ்வொரு கோணமும் பூச்சியத்திற்கும் நேர்க்கோணத்திற்கும் இடையே உள்ளது. எனவே கீழுள்ள வகுத்திகள் அனைத்தும் நேர்மம்.',
        r'\mathbf a=\overrightarrow{BC},\quad\mathbf b=\overrightarrow{CA},\quad\mathbf c=\overrightarrow{AB}',
        r'abc>0,\quad\sin A,\sin B,\sin C>0',
        check='Each cyclic product equals twice the same positive area in magnitude. Dividing by abc then taking reciprocals is valid.')
    add('E6.4', 2, '11 13 14', 'Multiply the closure relation on the left. Each self-product vanishes. Reversing the order changes the sign.',
        'மூடல் உறவை இடப்புறத்திலிருந்து வெக்டர் பெருக்கல் செய்க. தன்னுடன் பெருக்கினால் பூச்சியம். வரிசையை மாற்றினால் குறி மாறும்.',
        r'\mathbf a\times\mathbf b+\mathbf a\times\mathbf c=\mathbf0',
        r'\mathbf b\times\mathbf a+\mathbf b\times\mathbf c=\mathbf0')
    add('E6.5', 4, '11 13 16 25 40', 'The two vectors have zero vertical components. Expand the remaining determinant in the stated order. Its sign distinguishes the two directions of rotation.',
        'இரு வெக்டர்களின் செங்குத்துக் கூறுகளும் பூச்சியம். மீதமுள்ள அணிக்கோவையைக் கொடுத்த வரிசையில் விரிக்க. அதன் குறி சுழற்சித் திசைகளை வேறுபடுத்தும்.',
        r'(\hat b\times\hat a)_z=\begin{vmatrix}\cos\beta&\sin\beta\\\cos\alpha&\sin\alpha\end{vmatrix}',
        check='For β=0, α=π/2 the product is i×j=k. Reversal negates the determinant, including clockwise cases.')
    add('E6.6', 3, '11 12 13 14 40', 'Expand each squared length by the dot product. The two mixed terms have equal magnitude and opposite signs, so they cancel on addition.',
        'ஒவ்வொரு நீள வர்க்கத்தையும் திசையிலிப் பெருக்கலால் விரிக்க. கலப்பு உறுப்புகள் சம எண்மதிப்பும் எதிர்க்குறிகளும் கொண்டதால் கூட்டும்போது நீங்கும்.',
        r'4AD^2=b^2+2\mathbf b\cdot\mathbf c+c^2',
        r'4BD^2=c^2-2\mathbf b\cdot\mathbf c+b^2', at=2,
        check='The mixed products cancel and the remaining 2b²+2c² equals 4(AD²+BD²).')


    add('E6.7', 1, '5 24 25 33', 'Two sides of a triangle are nonparallel. Their perpendiculars through the opposite vertices are also nonparallel, so the first two altitudes meet at a unique point.',
        'முக்கோணத்தின் இரு பக்கங்கள் இணையானவை அல்ல. அவற்றுக்கு எதிர் உச்சிகள் வழியே வரையும் செங்குத்துகளும் இணையாகாது. எனவே முதல் இரு குத்துக்கோடுகள் ஒரே புள்ளியில் சந்திக்கும்.',
        r'O\in h_A\cap h_B,\quad h_A\perp BC,\quad h_B\perp CA',
        check='The unique intersection of two nonparallel altitudes satisfies c·(a−b)=0. If c=0 it is C itself.')
    add('E6.7', 4, '12 14 20', 'The middle terms cancel by commutativity. Factor out the common vector. If the origin is the third vertex, its altitude already contains it.',
        'பரிமாற்றுப் பண்பால் நடு உறுப்புகள் நீங்கும். பொது வெக்டரை வெளியே எடுக்க. ஆதியே மூன்றாம் உச்சி எனில் அதன் குத்துக்கோடு ஏற்கெனவே ஆதி வழிச் செல்லும்.',
        r'\begin{aligned}0&=\mathbf a\cdot\mathbf c-\mathbf a\cdot\mathbf b\\&\quad+\mathbf b\cdot\mathbf a-\mathbf b\cdot\mathbf c\\&=\mathbf c\cdot\mathbf a-\mathbf c\cdot\mathbf b\end{aligned}')
    add('E6.8', 2, '11 13 16 33', 'Subtract the position of the starting midpoint in both cases. The two minus signs therefore cancel in the cross product.',
        'இரண்டிலும் தொடக்க நடுப்புள்ளியின் நிலை வெக்டரைக் கழிக்க. இதனால் வெக்டர் பெருக்கலில் இரு எதிர்க்குறிகளும் நீங்கும்.',
        r'\overrightarrow{DE}=\dfrac{\mathbf c}{2}-\dfrac{\mathbf b+\mathbf c}{2}=-\dfrac{\mathbf b}{2}',
        r'\overrightarrow{DF}=\dfrac{\mathbf b}{2}-\dfrac{\mathbf b+\mathbf c}{2}=-\dfrac{\mathbf c}{2}', replace=2,
        check='Bilinearity gives (−1/2)(−1/2)=1/4 for the area multiplier.')
    add('E6.9', 1, '6 11 13 16', 'Add the signed components along each axis separately.',
        'ஒவ்வோர் அச்சிலும் குறிகளுடன் கூறுகளைத் தனித்தனியே கூட்டுக.',
        r'\mathbf F=(2,5,6)+(-1,-2,-1)', r'=(2-1,5-2,6-1)',
        check='Individual works are 4+20−6=18 and −2−8+1=−9, summing to 9.')
    add('E6.9', 3, '11 13 40', 'The last component contributes negative work because its displacement opposes the force.',
        'இறுதிக் கூறில் இடப்பெயர்ச்சி விசைக்கு எதிராக இருப்பதால் அதன் வேலை எதிர்மம்.',
        r'=(1,3,5)\cdot(2,4,-1)', r'=1(2)+3(4)+5(-1)', at=1)
    add('E6.10', 1, '6 11 16', 'Add the forces axis by axis.',
        'விசைகளை அச்சு வாரியாகக் கூட்டுக.',
        r'\mathbf F=(3,-2,2)+(2,1,-1)', r'=(3+2,-2+1,2-1)',
        check='The two works at λ=−4 are 9+8−6=11 and 6−4+3=5, giving 16.')
    add('E6.10', 2, '11 13', 'Subtract the whole starting vector, including its negative last coordinate.',
        'தொடக்க வெக்டரின் எதிர்ம இறுதி ஆயத்தையும் சேர்த்துக் கழிக்க.',
        r'\mathbf d=(4,-1,\lambda)-(1,3,-1)', r'=(4-1,-1-3,\lambda-(-1))')
    add('E6.10', 3, '2 6 11 40', 'Work is the sum of matching component products.',
        'ஒத்த கூறுகளின் பெருக்கற்பலன்களைக் கூட்டினால் வேலை கிடைக்கும்.',
        r'W=\mathbf F\cdot\mathbf d', r'=(5,-1,1)\cdot(3,-4,\lambda+1)',
        r'=5(3)+(-1)(-4)+1(\lambda+1)')
    add('E6.10', 3, '6 11 12 19',
        r'Use the given work «W=16». Combine the constants, then subtract 20 from both sides.',
        r'கொடுக்கப்பட்ட வேலை «W=16». மாறிலிகளைக் கூட்டி இருபுறமும் 20-ஐக் கழிக்க.',
        r'15+4+1+\lambda=16',
        r'\lambda+20=16',
        r'\lambda+20-20=16-20', at=1, replace=1)
    add('E6.11', 1, '11 13 33', 'Subtract the pivot coordinates from the origin on the force line.',
        'விசைக் கோட்டின் மீது உள்ள ஆதியின் ஆயங்களிலிருந்து சுழற்சி மைய ஆயங்களைக் கழிக்க.',
        r'\mathbf r=(0,0,0)-(2,0,-1)',
        check='Torque (−1,0,−2) gives zero dot products with both inputs. Its squared norm is 5.')
    add('E6.11', 2, '11 13 16 19 40', 'Expand in the order lever arm, force. Negate the middle minor. The first component is nonzero, so the torque can be normalised.',
        'நெம்புகோல், விசை என்ற வரிசையில் விரிக்க. நடுச் சிற்றணிக்கோவையின் குறியை மாற்றுக. முதல் கூறு பூச்சியமற்றதால் திருப்புத்திறனை அலகு வெக்டராக மாற்றலாம்.',
        r'\boldsymbol\tau=\begin{vmatrix}\hat i&\hat j&\hat k\\-2&0&1\\2&1&-1\end{vmatrix}',
        r'\tau_x=0(-1)-1(1)=-1', r'\tau_y=-[(-2)(-1)-1(2)]=0', r'\tau_z=(-2)(1)-0(2)=-2', at=1)
    add('E6.11', 3, '2 5 6 19',
        r'Divide each torque component by the nonzero magnitude. The resulting unit vector gives the direction cosines «(l,m,n)».',
        r'திருப்புவிசை வெக்டரின் ஒவ்வொரு கூறையும் அதன் பூச்சியமற்ற எண்ணளவால் வகுக்க. கிடைக்கும் அலகு வெக்டரின் கூறுகளே திசைக்கொசைன்கள் «(l,m,n)».',
        r'(l,m,n)=\dfrac{\boldsymbol\tau}{|\boldsymbol\tau|}',
        r'=\dfrac{(-1,0,-2)}{\sqrt5}',
        r'=\left(-\dfrac1{\sqrt5},0,-\dfrac2{\sqrt5}\right)', at=1, replace=1)
    add('E6.12', 2, '11 13 16 40', 'Expand across the first row with alternating signs. The middle coefficient is itself negative.',
        'முதல் நிரையில் மாறும் குறிகளுடன் விரிக்க. நடுக் கெழுவும் எதிர்மம்.',
        r'\begin{aligned}D&=-3[(-2)(-5)-1(4)]\\&\quad-(-1)[1(-5)-1(0)]\\&\quad+5[1(4)-(-2)(0)]\end{aligned}',
        r'=-3(10-4)-5+5(4)', r'=-18-5+20=-3', replace=2,
        check='Cross product (6,5,4) dotted with (−3,−1,5) gives −18−5+20=−3.')


    add('E6.13', 2, '11 13 16 33', 'Use the first-row signs positive, negative, positive. The negative middle entry gives a positive multiplier. Take the magnitude only after summing.',
        'முதல் நிரையில் நேர்மம், எதிர்மம், நேர்மம் எனக் குறிகளை இடுக. நடு உறுப்பு எதிர்மம் என்பதால் அதன் பெருக்கி நேர்மம். கூட்டிய பிறகே தனி மதிப்பை எடுக்க.',
        r'\begin{aligned}D&=2[2(2)-(-1)(-1)]\\&\quad-(-3)[1(2)-(-1)(3)]\\&\quad+4[1(-1)-2(3)]\end{aligned}',
        r'=2(3)+3(5)+4(-7)', check='(1,2,−1)×(3,−1,2)=(3,−5,−7). Dotting yields −7, volume 7.')
    add('E6.14', 2, '11 12 13 30', 'Delete the first row and the column of each multiplier to obtain its minor. Change the middle sign.',
        'முதல் நிரையையும் ஒவ்வொரு பெருக்கிக்குரிய நிரலையும் நீக்கிச் சிற்றணிக்கோவையைக் காண்க. நடு உறுப்பின் குறியை மாற்றுக.',
        r'\begin{aligned}D&=1[(-1)(-1)-2(1)]\\&\quad-2[2(-1)-2(3)]\\&\quad+(-3)[2(1)-(-1)(3)]\end{aligned}',
        r'=1(-1)-2(-8)-3(5)', check='The third row equals the sum of the first two, directly proving dependence.')
    add('E6.15', 2, '11 12 13 19', 'The cofactor sign reverses the negative middle entry. Collect the variable and constant terms separately.',
        'இணைக்காரணி குறியால் எதிர்ம நடு உறுப்பின் குறி மாறும். மாறி உறுப்புகளையும் மாறிலிகளையும் தனித்தனியே சேர்க்க.',
        r'\begin{aligned}0&=2[2(4)-1(m)]\\&\quad-(-1)[3(4)-1(1)]\\&\quad+3[3m-2(1)]\end{aligned}',
        r'=2(8-m)+11+3(3m-2)', r'=(-2+9)m+16+11-6', replace=1,
        check='The first two rows have cross product (−7,7,7), giving −7−21+28=0 at m=−3. Slope 7 ensures uniqueness.')
    add('E6.16', 1, '6 11 13 16', 'Each endpoint uses the same initial coordinates. Subtracting the negative second coordinate adds seven.',
        'ஒவ்வொரு முடிவுப் புள்ளிக்கும் ஒரே தொடக்க ஆயங்களைப் பயன்படுத்துக. எதிர்ம இரண்டாம் ஆயத்தைக் கழித்தால் ஏழு கூடும்.',
        r'\overrightarrow{AB}=(16-6,-19+7,-4-0)', r'\overrightarrow{AC}=(0-6,3+7,-6-0)',
        r'\overrightarrow{AD}=(2-6,-5+7,10-0)',
        check='The three displacement vectors sum to (10−6−4,−12+10+2,−4−6+10)=(0,0,0).')
    add('E6.16', 3, '11 13 16', 'Keep the first-row signs when evaluating the three minors.',
        'மூன்று சிற்றணிக்கோவைகளையும் கணக்கிடும்போது முதல் நிரைக் குறிகளைக் கவனிக்க.',
        r'\begin{aligned}D&=10[10(10)-(-6)(2)]\\&\quad-(-12)[(-6)(10)-(-6)(-4)]\\&\quad+(-4)[(-6)(2)-10(-4)]\end{aligned}',
        r'=10(112)+12(-84)-4(28)')
    add('E6.17', 2, '8 12 14 25', 'Choose one summand from each slot. Six of the eight products vanish because two rows coincide. Here are the six zero terms.',
        'ஒவ்வோர் இடத்திலிருந்தும் ஓர் உறுப்பைத் தேர்க. எட்டு பெருக்கல்களில் ஆறில் இரு நிரைகள் சமமாக இருப்பதால் அவை பூச்சியம். அவ்வாறு நீங்கும் ஆறு உறுப்புகள் கீழே.',
        r'[\mathbf a,\mathbf b,\mathbf a]=[\mathbf a,\mathbf c,\mathbf c]=[\mathbf a,\mathbf c,\mathbf a]=0',
        r'[\mathbf b,\mathbf b,\mathbf c]=[\mathbf b,\mathbf b,\mathbf a]=[\mathbf b,\mathbf c,\mathbf c]=0', at=1,
        check='The coefficient rows (1,1,0),(0,1,1),(1,0,1) have determinant 2, hence multiply the zero original determinant by 2.')
    add('E6.18', 2, '8 11 14 20', 'After simplifying the third row, subtract that new row from the first. In each subtraction the discarded determinant has two identical rows.',
        'மூன்றாம் நிரையைச் சுருக்கிய பின் அந்தப் புதிய நிரையை முதலாவதிலிருந்து கழிக்க. ஒவ்வொரு கழித்தலிலும் நீங்கும் அணிக்கோவையில் இரு நிரைகள் ஒரே மாதிரியானவை.',
        r'R_3:\quad\mathbf w-\mathbf v=(\mathbf a+\mathbf b+\mathbf c)-(\mathbf a+\mathbf b)=\mathbf c',
        r'R_1:\quad\mathbf u-\mathbf c=(\mathbf a+\mathbf c)-\mathbf c=\mathbf a',
        check='The row transformation has determinant 1 and preserves signed volume even for dependent vectors.')


    add('E6.19', 2, '2 6 14 20 40', 'Use the right-nested triple product. Its first coefficient is the original determinant, and the second is zero because a row repeats. Neither coefficient is a vector.',
        'வலப்புற அடைப்புக்குறியுள்ள முப்பெருக்கலைப் பயன்படுத்துக. முதல் கெழு தொடக்க அணிக்கோவை. ஒரு நிரை மீண்டும் வருவதால் இரண்டாம் கெழு பூச்சியம். இரண்டும் திசையிலிகள்.',
        r'\begin{aligned}\mathbf x\times(\mathbf y\times\mathbf z)&=(\mathbf x\cdot\mathbf z)\mathbf y\\&\quad-(\mathbf x\cdot\mathbf y)\mathbf z\end{aligned}',
        r'\mathbf R=\mathbf v\times(\mathbf c\times\mathbf a)', r'\mathbf v\cdot\mathbf a=[\mathbf b,\mathbf c,\mathbf a]=D',
        r'\mathbf v\cdot\mathbf c=[\mathbf b,\mathbf c,\mathbf c]=0', at=1,
        check='Cyclic order gives both v·a and u·c equal to D, so u·(v×w)=D² without division by D.')
    add('E6.20', 2, '2 5 20 25', 'Expand the right side without assuming the proposed equality. The repeated first vector gives a zero scalar even if the intermediate cross product vanishes.',
        'நிறுவ வேண்டிய சமத்துவத்தை முன்னதாகக் கொள்ளாமல் வலப்பக்கத்தை விரிக்க. இடைநிலை வெக்டர் பெருக்கல் பூச்சியமாக இருந்தாலும் மீண்டும் வரும் முதல் வெக்டரால் திசையிலி மதிப்பு பூச்சியம்.',
        r'\begin{aligned}\mathbf x\times(\mathbf y\times\mathbf z)&=(\mathbf x\cdot\mathbf z)\mathbf y\\&\quad-(\mathbf x\cdot\mathbf y)\mathbf z\end{aligned}',
        r'\mathbf u\cdot\mathbf a=[\mathbf a,\mathbf b,\mathbf a]=0',
        check='(a×b)·c=a·(b×c) while (a×b)·a=0, preserving the vector multiplier a.')
    add('E6.21', 2, '2 6 40', 'The inner bracket fixes the order. Keep the first cross product intact while expanding about the second.',
        'உள் அடைப்புக்குறி வரிசையைத் தீர்மானிக்கும். முதல் வெக்டர் பெருக்கலை அப்படியே வைத்து இரண்டாவதைப் பயன்படுத்தி விரிக்க.',
        r'\begin{aligned}\mathbf x\times(\mathbf y\times\mathbf z)&=(\mathbf x\cdot\mathbf z)\mathbf y\\&\quad-(\mathbf x\cdot\mathbf y)\mathbf z\end{aligned}',
        r'\mathbf R=\mathbf p\times(\mathbf c\times\mathbf d)',
        check='Expanding p×q directly and as −q×p preserves signs and proves both forms without nonzero assumptions.')
    add('E6.21', 4, '11 13 20', 'Reverse the outer product once. The minus sign now applies to both terms of the expansion.',
        'வெளிப் பெருக்கலை ஒருமுறைத் திருப்புக. எதிர்க்குறி இப்போது விரிவின் இரு உறுப்புகளுக்கும் பொருந்தும்.',
        r'\mathbf R=-\mathbf q\times(\mathbf a\times\mathbf b)',
        r'=-[(\mathbf q\cdot\mathbf b)\mathbf a-(\mathbf q\cdot\mathbf a)\mathbf b]')
    add('E6.22', 1, '6 11 13 16', 'Multiply corresponding components of each pair, then add the three signed products.',
        'ஒவ்வோர் இணையின் ஒத்த கூறுகளைப் பெருக்கி மூன்று குறியுள்ள பெருக்கற்பலன்களைக் கூட்டுக.',
        r'\mathbf a\cdot\mathbf c=(-2)(2)+3(-5)+(-2)(1)', r'=-4-15-2=-21',
        r'\mathbf b\cdot\mathbf c=3(2)+(-1)(-5)+3(1)', r'=6+5+3=14',
        r'\mathbf a\cdot\mathbf b=(-2)(3)+3(-1)+(-2)(3)', r'=-6-3-6=-15', replace=3,
        check='Direct cross products a×b=(7,0,−7), b×c=(14,3,−13) recover the two distinct results.')
    add('E6.22', 2, '2 6 11 16', 'For the left bracket use the first two vectors as the linear combination.',
        'இடப்புற அடைப்புக்குறிக்கு முதல் இரு வெக்டர்களின் நேரியல் சேர்க்கையை எடுக்க.',
        r'=(\mathbf a\cdot\mathbf c)\mathbf b-(\mathbf b\cdot\mathbf c)\mathbf a',
        r'=-21(3,-1,3)-14(-2,3,-2)', r'=(-63+28,21-42,-63+28)', at=1, replace=1)
    add('E6.22', 3, '2 6 11 13 16', 'For the right bracket the last two vectors occur. Subtracting a negative coefficient gives addition.',
        'வலப்புற அடைப்புக்குறிக்கு இறுதி இரு வெக்டர்கள் வரும். எதிர்மக் கெழுவைக் கழிப்பதால் கூட்டல் கிடைக்கிறது.',
        r'=(\mathbf a\cdot\mathbf c)\mathbf b-(\mathbf a\cdot\mathbf b)\mathbf c',
        r'=-21(3,-1,3)-(-15)(2,-5,1)', r'=(-63+30,21-75,-63+15)', at=1, replace=1)
    add('E6.23', 1, '6 11 13 16 40', 'Insert zeros for absent components. For each cross product use the three minors with signs positive, negative, positive.',
        'இல்லாத கூறுகளுக்குப் பூச்சியம் எழுதுக. ஒவ்வொரு வெக்டர் பெருக்கலிலும் மூன்று சிற்றணிக்கோவைகளுக்கு நேர்மம், எதிர்மம், நேர்மம் எனக் குறியிடுக.',
        r'\mathbf p=(1,-1,0)\times(1,-1,-4)',
        r'p_x=(-1)(-4)-0(-1)=4', r'p_y=-[1(-4)-0(1)]=4', r'p_z=1(-1)-(-1)(1)=0',
        r'\mathbf q=(0,3,-1)\times(2,5,1)',
        r'q_x=3(1)-(-1)(5)=8', r'q_y=-[0(1)-(-1)(2)]=-2', r'q_z=0(5)-3(2)=-6',
        check='Taking independent linear combinations 28c−12d and 10b−34a gives (−24,24,−40), orthogonal to both inner products.')
    add('E6.23', 2, '11 13 16', 'Keep the two inner products in the printed order.',
        'இரு உள் பெருக்கல்களையும் கொடுத்த வரிசையில் வைத்திருக்க.',
        r'L_x=4(-6)-0(-2)=-24', r'L_y=-[4(-6)-0(8)]=24', r'L_z=4(-2)-4(8)=-40', at=1)
    add('E6.23', 3, '11 13 16', 'Dot the first cross product with each last factor. Scale the original vectors and subtract component by component.',
        'முதல் வெக்டர் பெருக்கலை ஒவ்வோர் இறுதிக் காரணியுடனும் திசையிலிப் பெருக்கல் செய்க. தொடக்க வெக்டர்களைக் கெழுக்களால் பெருக்கிக் கூறுவாரியாகக் கழிக்க.',
        r'\mathbf p\cdot\mathbf d=4(2)+4(5)+0(1)=28', r'\mathbf p\cdot\mathbf c=4(0)+4(3)+0(-1)=12',
        r'28(0,3,-1)-12(2,5,1)', r'=(0-24,84-60,-28-12)', replace=2)
    add('E6.23', 4, '11 13 16', 'Use the second cross product to check the other expression independently.',
        'இரண்டாம் வெக்டர் பெருக்கலால் மற்ற கோவையைத் தனியே சரிபார்க்க.',
        r'\mathbf a\cdot\mathbf q=1(8)+(-1)(-2)+0(-6)=10',
        r'\mathbf b\cdot\mathbf q=8+2+(-4)(-6)=34',
        r'10(1,-1,-4)-34(1,-1,0)', r'=(10-34,-10+34,-40-0)', replace=2)


    add('E6.24', 2, '4 5 6 19 20 31', 'Use the given point as the base and the nonzero vector as direction. A displacement has zero cross product with this direction exactly when it is a scalar multiple, including zero at the base.',
        'கொடுத்த புள்ளியை அடிப்புள்ளியாகவும் பூச்சியமற்ற வெக்டரைத் திசையாகவும் எடுக்க. இடப்பெயர்ச்சி இந்தத் திசையின் மடங்காக இருந்தால் மட்டுமே குறுக்குப் பெருக்கல் பூச்சியம். அடிப்புள்ளியில் பூச்சிய மடங்கும் அடங்கும்.',
        r'\vec a=\mathbf p=(1,2,-3),\quad\vec b=\mathbf d=(4,5,-7)',
        r'\mathbf r=(1,2,-3)+t(4,5,-7),\quad t\in\mathbb R',
        r'(x-1,y-2,z+3)\times(4,5,-7)=\mathbf0', replace=2,
        check='The three nonzero denominators restore the same parameter, and t=0 includes the base point.')
    add('E6.25', 1, '2 4 6 11 19', 'Divide each signed component by the positive length. The base point and direction are also denoted by the two vectors below.',
        'ஒவ்வொரு கூறையும் குறியுடன் நேர்ம நீளத்தால் வகுக்க. அடிப்புள்ளியின் நிலை வெக்டரையும் திசையையும் கீழுள்ள குறியீடுகளாலும் குறிப்போம்.',
        r'\vec a=\mathbf p,\qquad\vec b=\mathbf d',
        r'|\mathbf d|=\sqrt{2^2+(-1)^2+3^2}=\sqrt{14}>0',
        r'\hat b=\dfrac{\mathbf d}{|\mathbf d|}', at=2, replace=1,
        check='The squared components sum to 14/14=1. Cross product and all ratios vanish at (3,−2,6).')
    add('E6.25', 2, '6 13 19 33', 'Each difference is the same multiple of its nonzero direction component. This gives both the cross-product condition and the three ratios.',
        'ஒவ்வோர் ஆய வேறுபாடும் அதற்குரிய பூச்சியமற்ற திசைக் கூறின் ஒரே மடங்கு. இதனால் குறுக்குப் பெருக்கல் நிபந்தனையும் மூன்று விகிதங்களும் கிடைக்கும்.',
        r'(x-3,y+2,z-6)=t(2,-1,3)', r'(x-3,y+2,z-6)\times(2,-1,3)=\mathbf0', replace=1)
    add('E6.26', 1, '6 11 13 19', 'Clear each denominator. Isolating the third coordinate requires division by two.',
        'ஒவ்வொரு பகுதியையும் நீக்குக. மூன்றாம் ஆயத்தைத் தனியே பெற இரண்டால் வகுக்க.',
        r'-x-2=4s,\quad y+3=-2s', r'2z-6=3s\Rightarrow 2z=6+3s',
        check='The direction is −2 times the parameter coefficient, and t=0 returns (−4,2,−3).')
    add('E6.26', 1, '6 13 33', 'A nonzero rescaling preserves the line direction up to reversal. Use a negative multiple to clear the fraction.',
        'பூச்சியமற்ற மடங்கு எடுத்தால் இணைத்தன்மை மாறாது. பின்னத்தை நீக்க எதிர்ம மடங்கை எடுக்க.',
        r'-2\left(-4,-2,\dfrac32\right)=(8,4,-3)', at=2)
    add('E6.26', 3, '6 11 19', 'All three direction components are nonzero, so each equation gives the same parameter by division.',
        'மூன்று திசைக் கூறுகளும் பூச்சியமற்றவை. எனவே வகுக்கும்போது ஒவ்வொரு சமன்பாடும் ஒரே துணையலகைத் தரும்.',
        r'x+4=8t,\quad y-2=4t,\quad z+3=-3t')
    add('E6.27', 1, '6 11 13 19', 'Subtract in the order second point minus first. Divide all three components by six to preserve the direction.',
        'இரண்டாம் புள்ளியிலிருந்து முதல் புள்ளியைக் கழிக்க. திசை மாறாமல் மூன்று கூறுகளையும் ஆறால் வகுக்க.',
        r'\mathbf d=(13-(-5),-5-7,2-(-4))', r'=(18,-12,6)=6(3,-2,1)', replace=1,
        check='At t=6 the second endpoint is (13,−5,2). Nonzero z coefficient gives a unique crossing at t=4.')
    add('E6.27', 3, '6 11 33', 'Use the same parameter in the remaining coordinates.',
        'மீதமுள்ள ஆயங்களிலும் அதே துணையலகைப் பிரதியிடுக.',
        r'x=-5+3(4)=7,\quad y=7-2(4)=-1', at=2)
    add('E6.28', 1, '5 11 13 19 35', 'Follow the direction of increasing parameter. The third coordinate decreases. Normalize using the positive length to get angles with the positive axes between zero and a half-turn.',
        'துணையலகு அதிகரிக்கும் திசையை எடுக்க. மூன்றாம் ஆயம் குறைகிறது. நேர்ம நீளத்தால் வகுத்தால் நேர்ம அச்சுகளுடனான கோணங்கள் பூச்சியம் முதல் அரைச்சுற்று வரை அமையும்.',
        r'-z=\dfrac z{-1},\quad\mathbf d=(2,2,-1)', r'|\mathbf d|=\sqrt{2^2+2^2+(-1)^2}=3>0',
        r'(\cos\alpha,\cos\beta,\cos\gamma)=\dfrac{\mathbf d}{|\mathbf d|}', replace=2,
        check='All cosine inputs lie in [−1,1], squared sum 1, negative third gives obtuse γ for the indicated orientation.')
    add('E6.29', 1, '6 11 13', 'Subtract corresponding endpoint coordinates to obtain the second direction.',
        'இரண்டாம் திசையைக் காண முனைப்புள்ளிகளின் ஒத்த ஆயங்களைக் கழிக்க.',
        r'\mathbf v=(9-5,2-1,12-4)', at=1,
        check='Both squared lengths are positive, 9 and 81. The cosine 18/27 lies strictly between zero and one.')
    add('E6.29', 2, '2 5 6 11 19 35', 'Compute the lengths before dividing. The absolute value removes the effect of reversing either direction.',
        'வகுப்பதற்கு முன் நீளங்களைக் காண்க. எந்தத் திசையைத் திருப்பினாலும் தனி மதிப்பு மாறாது.',
        r'|\mathbf u|=\sqrt{2^2+2^2+1^2}=3>0', r'|\mathbf v|=\sqrt{4^2+1^2+8^2}=9>0',
        r'\mathbf u\cdot\mathbf v=2(4)+2(1)+1(8)=18',
        r'\cos\theta=\dfrac{|\mathbf u\cdot\mathbf v|}{|\mathbf u||\mathbf v|}', replace=2)
    add('E6.30', 2, '5 11 19 35 36', 'Both directions are nonzero. Their dot product vanishes, so the smaller angle is a right angle even though the question requests an acute one.',
        'இரு திசை வெக்டர்களும் பூச்சியமற்றவை. திசையிலிப் பெருக்கல் பூச்சியம். வினாவில் குறுங்கோணம் கேட்டிருந்தாலும் சிறிய கோணம் செங்கோணமே.',
        r'|\mathbf u|=\sqrt{4+1+4}=3', r'|\mathbf v|=\sqrt{16+16+4}=6',
        r'\cos\theta=\dfrac{|2(4)+1(-4)+(-2)(2)|}{3\cdot6}=0',
        check='Zero dot product with nonzero lengths yields a right angle. Connector triple product 18+12−36=−6 excludes intersection.')
    add('E6.30', 3, '11 13 16 33', 'For intersecting lines the connector must lie in the plane of the directions and have zero dot product with their normal. Compute that normal in order.',
        'வெட்டும் கோடுகளின் இணைப்பு வெக்டர் திசைகள் அமைக்கும் தளத்தில் இருக்கும். எனவே தளச் செங்குத்துடன் அதன் திசையிலிப் பெருக்கல் பூச்சியமாக வேண்டும். வரிசைப்படி செங்குத்தைக் காண்க.',
        r'\mathbf w=(1,-1,2)-(4,0,-1)', r'\mathbf n=(2,1,-2)\times(4,-4,2)',
        r'n_x=1(2)-(-2)(-4)=-6', r'n_y=-[2(2)-(-2)(4)]=-12', r'n_z=2(-4)-1(4)=-12',
        r'\mathbf w\cdot\mathbf n=(-3)(-6)+(-1)(-12)+3(-12)', r'=18+12-36=-6\ne0', replace=3)
    add('E6.31', 1, '6 11 13 16', 'Subtract the initial point in each pair. Both differences are nonzero, so their dot product tests orthogonality.',
        'ஒவ்வோர் இணையிலும் தொடக்கப் புள்ளியைக் கழிக்க. இரு வேறுபாடுகளும் பூச்சியமற்றதால் திசையிலிப் பெருக்கல் மூலம் செங்குத்துத் தன்மையைச் சோதிக்கலாம்.',
        r'\overrightarrow{AB}=(8-6,10-7,6-5)', r'\overrightarrow{CD}=(8-10,3-2,-4-(-5))',
        check='Direction dot product −4+3+1=0, but the nonzero triple product −52 excludes a point of intersection.')
    add('E6.31', 2, '6 11 13', 'Multiply the corresponding direction components.',
        'ஒத்த திசைக் கூறுகளைப் பெருக்குக.', r'(2,3,1)\cdot(-2,1,1)=2(-2)+3(1)+1(1)')
    add('E6.31', 3, '11 13 16 33', 'The connector would be perpendicular to the common normal if the lines met. Test this separately from the angle.',
        'கோடுகள் வெட்டினால் இணைப்பு வெக்டர் பொதுச் செங்குத்திற்குச் செங்குத்தாகும். கோணக் கணக்கிலிருந்து இதைத் தனியே சோதிக்க.',
        r'\mathbf w=(10-6,2-7,-5-5)', r'\mathbf n=(2,3,1)\times(-2,1,1)',
        r'n_x=3(1)-1(1)=2', r'n_y=-[2(1)-1(-2)]=-4', r'n_z=2(1)-3(-2)=8',
        r'\mathbf w\cdot\mathbf n=4(2)+(-5)(-4)+(-10)(8)', replace=2)
    add('E6.32', 3, '5 6 20 33', 'Check the common multiplier. To rule out coincident lines, test the second base point against the first equation. Two unequal ratios suffice.',
        'பொது மடங்கைச் சோதிக்க. கோடுகள் ஒன்றிப்போகவில்லை என அறிய இரண்டாம் அடிப்புள்ளியை முதல் சமன்பாட்டில் பிரதியிடுக. இரு விகிதங்கள் சமமின்றி இருந்தாலே போதும்.',
        r'-2(-2,3,-6)=(4,-6,12)', r'\dfrac{3-1}{4}=\dfrac12\ne\dfrac{3-2}{-6}=-\dfrac16',
        check='Directions are proportional, while (2,1,1) joining the base points is not a multiple of either.')


    add('E6.33', 2, '11 12 13 14 24', 'Double the first equation and subtract five times the second. The terms in the second parameter cancel. Substitute back to find that parameter.',
        'முதல் சமன்பாட்டின் இரு மடங்கிலிருந்து இரண்டாவதன் ஐந்து மடங்கைக் கழிக்க. இரண்டாம் துணையலகு நீங்கும். மீண்டும் பிரதியிட்டு அதன் மதிப்பைக் காண்க.',
        r'(4s-10t)-(15s-10t)=6-(-5)', r'-11s=11\Rightarrow s=-1',
        r'-2-5t=3\Rightarrow -5t=5', at=2,
        check='The planar determinant 11 gives a unique pair, and 4(−1)−(−1)=−3 verifies the remaining coordinate.')
    add('E6.34', 2, '11 12 13 14', 'Subtract the second equation from twice the first to isolate the first parameter.',
        'முதல் சமன்பாட்டின் இரு மடங்கிலிருந்து இரண்டாம் சமன்பாட்டைக் கழித்து முதல் துணையலகைப் பெறுக.',
        r'(4s-2t)-(3s-2t)=2-1', r's=1,\quad t=2(1)-1=1', at=2, replace=1,
        check='Both lines contain (3,6,1). The normal has dot products 16−18+2=0 and 8−12+4=0.')
    add('E6.34', 4, '5 11 13 16 24', 'A nonzero cross product supplies a common perpendicular. Use the middle cofactor with its minus sign.',
        'பூச்சியமற்ற வெக்டர் பெருக்கல் பொதுச் செங்குத்தைத் தருகிறது. நடு இணைக்காரணிக்கு எதிர்க்குறி இடுக.',
        r'\mathbf n=(2,3,2)\times(1,2,4)', r'n_x=3(4)-2(2)=8',
        r'n_y=-[2(4)-2(1)]=-6', r'n_z=2(2)-3(1)=1\ne0', at=2)
    add('E6.35', 1, '5 11 13 16 19', 'Expand the cross product. Its positive length rules out parallelism and permits division in the distance formula.',
        'வெக்டர் பெருக்கலை விரிக்க. நீளம் நேர்மம் என்பதால் கோடுகள் இணையானவை அல்ல. தொலைவுச் சூத்திரத்தில் இந்நீளத்தால் வகுக்கலாம்.',
        r'\mathbf n=(2,3,4)\times(1,2,3)', r'n_x=3(3)-4(2)=1',
        r'n_y=-[2(3)-4(1)]=-2', r'n_z=2(2)-3(1)=1', r'|\mathbf n|=\sqrt{1+4+1}=\sqrt6>0', at=2,
        check='(0,2,−3)+2(1,2,3)=(2,6,3) attains zero separation.')
    add('E6.35', 2, '6 11 13 33',
        'Subtract the first base point from the second to obtain the connector.',
        'இரண்டாம் அடிப்புள்ளியின் ஆயங்களிலிருந்து முதல் அடிப்புள்ளியின் ஆயங்களைக் கழித்து இணைப்பு வெக்டரைக் காண்க.',
        r'\mathbf w=(0,2,-3)-(2,6,3)')
    add('E6.35', 2, '6 11 13 16',
        'Multiply corresponding components of the connector and the common normal, then add.',
        'இணைப்பு வெக்டரின் கூறுகளையும் பொதுச் செங்குத்து வெக்டரின் தொடர்புடைய கூறுகளையும் பெருக்கிக் கூட்டுக.',
        r'\mathbf w\cdot\mathbf n=(-2)(1)+(-4)(-2)+(-6)(1)',
        r'=-2+8-6=0', at=1, replace=1)
    add('E6.36', 1, '6 11 13 33', 'The second direction reverses the first. Subtract the first base point from the second.',
        'இரண்டாம் திசை முதலாவதற்கு எதிரானது. இரண்டாம் அடிப்புள்ளியிலிருந்து முதலாவதைக் கழிக்க.',
        r'\mathbf v=(2,-1,2)=-(-2,1,-2)', r'\mathbf w=(3,0,-2)-(2,3,4)',
        check='The squared perpendicular separation is |w|²−(w·u)²/|u|²=46−49/9=365/9.')
    add('E6.36', 2, '2 5 11 13 16 19', 'Cross the connector with the common direction.',
        'இணைப்பு வெக்டரையும் பொதுத் திசை வெக்டரையும் இவ்வரிசையில் வெக்டர் பெருக்கல் செய்க.',
        r'\mathbf n=\mathbf w\times\mathbf u', r'=(1,-3,-6)\times(-2,1,-2)', r'n_x=(-3)(-2)-(-6)(1)=12',
        r'n_y=-[1(-2)-(-6)(-2)]=14', r'n_z=1(1)-(-3)(-2)=-5',
        r'\mathbf n=(12,14,-5)', replace=1)
    add('E6.36', 3, '2 5 6 19',
        'Use the magnitude of the cross product as the area and the direction length as the base.',
        'வெக்டர் பெருக்கலின் எண்ணளவைப் பரப்பாகவும் திசை வெக்டரின் நீளத்தை அடிப்பக்க நீளமாகவும் எடுத்துக்கொள்க.',
        r'd=\dfrac{|\mathbf n|}{|\mathbf u|}',
        r'|\mathbf n|=\sqrt{144+196+25}=\sqrt{365}',
        r'|\mathbf u|=\sqrt{4+1+4}=3', replace=1)
    add('E6.37', 2, '6 11 13 16', 'Subtract the given point from the variable foot. Only the parameter remains in the final component.',
        'மாறும் அடிப்புள்ளியிலிருந்து கொடுத்த புள்ளியைக் கழிக்க. இறுதிக் கூறில் துணையலகு மட்டும் எஞ்சும்.',
        r'\overrightarrow{DF}=(1+2t,-4+3t,3+t)-(-1,2,3)',
        check='Squared distance 14t²−28t+40=14(t−1)²+26 attains its minimum uniquely at t=1.')
    add('E6.37', 3, '12 24 33 37', 'Collect the constant and variable terms. Any other point on the line forms a right triangle with the foot and the given point, giving a longer hypotenuse.',
        'மாறிலிகளையும் மாறி உறுப்புகளையும் சேர்க்க. கோட்டின் பிற புள்ளிகள் அடியுடனும் கொடுத்த புள்ளியுடனும் செங்கோண முக்கோணம் அமைப்பதால் கர்ணம் அதிக நீளமுடையது.',
        r'(4-18)+(4+9+1)t=0', at=1)
    add('E6.38', 2, '2 5 11 19 21 33', 'The signed projection onto the unit normal is constant across the plane. Its absolute value is the distance. Use the positive side first.',
        'அலகுச் செங்குத்தின் மேல் குறியுள்ள வீழல் தளம் முழுவதும் மாறாது. அதன் தனி மதிப்பே தொலைவு. முதலில் நேர்மப் பக்கத்தை எடுக்க.',
        r'|\mathbf n|=7>0,\quad \hat n=\dfrac{\mathbf n}{7}',
        r'\mathbf r\cdot\hat n=\dfrac{x(6)+y(2)+z(-3)}{7}',
        r'|\mathbf r\cdot\hat n|=12,\quad 7(12)=84',
        check='The feet ±12n/7 have length 12 and dot product ±84 with n, exhausting both parallel planes.')


    add('E6.39', 2, '2 6 11 19', 'Square all three signed coefficients before adding. The positive norm permits division of both sides.',
        'குறிகளுடன் மூன்று கெழுக்களையும் வர்க்கமாக்கிக் கூட்டுக. நீளம் நேர்மம் என்பதால் இருபுறமும் அதனால் வகுக்கலாம்.',
        r'|\mathbf n|^2=(-3)^2+4^2+(-3)^2=34>0',
        check='The point (0,2,0) gives 8/√34 and the normal has squared length 34/34.')
    add('E6.40', 1, '2 6 11 19', 'The squared length is the dot product of the normal with itself. Use its positive square root for normalization.',
        'செங்குத்து வெக்டரை அதனுடனேயே திசையிலிப் பெருக்கல் செய்தால் நீளத்தின் வர்க்கம் கிடைக்கும். அதன் நேர்ம வர்க்கமூலத்தால் வகுக்க.',
        r'|\mathbf n|^2=3(3)+(-4)(-4)+12(12)', r'=9+16+144=169>0', r'|\mathbf n|=\sqrt{169}=13', at=1, replace=1,
        check='The unit normal squared norm is 169/169, and multiplying by 13 recovers constant 5.')
    add('E6.41', 2, '2 6 11 13 33', 'Set the displacement dot product to zero and distribute. Each coordinate of the given point contributes to the constant.',
        'இடப்பெயர்ச்சியின் திசையிலிப் பெருக்கலைப் பூச்சியமாக்கி விரிக்க. கொடுத்த புள்ளியின் ஒவ்வோர் ஆயமும் மாறிலிக்குப் பங்களிக்கிறது.',
        r'(\mathbf r-\mathbf p)\cdot\mathbf n=0', r'\mathbf r\cdot\mathbf n=\mathbf p\cdot\mathbf n',
        r'=(4,2,-3)\cdot(2,-1,1)', r'=4(2)+2(-1)+(-3)(1)',
        check='Substitution 2·4−2−3=3 and normal (2,−1,1) determine the plane uniquely.')
    add('E6.42', 1, '4 5 19 20', 'Let the three finite signed intercepts be in axis order. None can vanish because its reciprocal is required.',
        'மூன்று முடிவுறு வெட்டுத்துண்டுகளையும் குறிகளுடன் அச்சு வரிசையில் எடுக்க. தலைகீழிகள் தேவை என்பதால் எதுவும் பூச்சியமாகாது.',
        r'A=(a,0,0),\quad B=(0,b,0)', r'C=(0,0,c),\quad abc\ne0',
        check='At k=0 the coefficient triples (1,1,−2) and (2,2,−4) give distinct parallel planes, disproving an unconditional claim.')
    add('E6.42', 3, '19 20 24 26', 'Try equal coordinates to factor out the unknown common value. If the sum is zero this equation is impossible. Otherwise division determines a value independent of all three intercepts.',
        'பொது மதிப்பை வெளியே எடுக்கச் சம ஆயங்களை முயல்க. கூடுதல் பூச்சியமெனில் இச்சமன்பாடு இயலாது. இல்லையெனில் வகுப்பதால் மூன்று வெட்டுத்துண்டுகளையும் சாராத மதிப்பு கிடைக்கும்.',
        r'x=y=z=t,\quad t\left(\dfrac1a+\dfrac1b+\dfrac1c\right)=1', r'tk=1,\quad k\ne0\Rightarrow t=\dfrac1k')
    add('E6.43', 2, '5 11 13 16 24', 'Expand in the indicated order. A nonzero component proves the two directions are independent and determine the plane orientation.',
        'கொடுத்த வரிசையில் விரிக்க. ஒரு கூறு பூச்சியமற்றதால் இரு திசைகளும் சார்பற்றவை. அவை தளத்தின் திசையை நிர்ணயிக்கின்றன.',
        r'\mathbf n=(2,3,6)\times(1,1,-1)', r'n_x=3(-1)-6(1)=-9',
        r'n_y=-[2(-1)-6(1)]=8', r'n_z=2(1)-3(1)=-1', at=1,
        check='The normal dot products are −18+24−6=0 and −9+8+1=0. The base point gives 13.')
    add('E6.43', 3, '2 6 11 13', 'The required plane has constant dot product with this normal. Use the specified point to find the constant.',
        'கேட்ட தளத்தின் புள்ளிகளுக்கும் இச்செங்குத்திற்கும் திசையிலிப் பெருக்கல் மாறாது. கொடுத்த புள்ளியால் மாறிலியைக் காண்க.',
        r'(\mathbf r-\mathbf p)\cdot\mathbf n=0', r'\mathbf r\cdot\mathbf n=0(-9)+1(8)+(-5)(-1)', at=1)
    add('E6.44', 2, '6 11 13 19', 'Clear the three denominators. Halve both terms of the middle equation before reading its direction coefficient.',
        'மூன்று பகுதிகளையும் நீக்குக. நடுச் சமன்பாட்டின் இரு உறுப்புகளையும் பாதியாக்கிய பின் திசைக் கெழுவைக் காண்க.',
        r'x-1=t,\quad 2y=2t-1,\quad z+1=-t',
        check='Substituting both points yields 3. Dotting (1,2,3) with (3,0,−1) and (1,1,−1) gives zero.')
    add('E6.44', 3, '5 6 24 33', 'The first direction has zero second component and the second has a nonzero one, so the two nonzero vectors are independent. Let both parameters vary freely.',
        'முதல் திசையின் இரண்டாம் கூறு பூச்சியம். மற்றதன் இரண்டாம் கூறு பூச்சியமல்ல. எனவே இரு பூச்சியமற்ற வெக்டர்களும் சார்பற்றவை. இரு துணையலகுகளும் தனித்தனியே மாறட்டும்.',
        r'\begin{aligned}\mathbf r&=(-1,2,0)+s(3,0,-1)\\&\quad+t(1,1,-1),\quad s,t\in\mathbb R\end{aligned}', at=1)
    add('E6.44', 4, '11 13 16', 'Expand the common normal by components. The missing middle component is zero.',
        'பொதுச் செங்குத்தை கூறுவாரியாக விரிக்க. விடுபட்ட நடுக்கூறு பூச்சியம்.',
        r'\mathbf n=(3,0,-1)\times(1,1,-1)', r'n_x=0(-1)-(-1)(1)=1',
        r'n_y=-[3(-1)-(-1)(1)]=2', r'n_z=3(1)-0(1)=3')
    add('E6.45', 2, '6 11 13 31', 'For the whole line to lie in the plane, the coefficient of its parameter must vanish. Compute it using the direction and the normal.',
        'கோடு முழுவதும் தளத்தில் அமைய அதன் துணையலகின் கெழு பூச்சியமாக வேண்டும். திசை, செங்குத்து ஆகியவற்றைக் கொண்டு இக்கெழுவைக் காண்க.',
        r'(\mathbf p+t\mathbf d)\cdot\mathbf n=8+t(\mathbf d\cdot\mathbf n)',
        r'\mathbf d\cdot\mathbf n=(-4)(5)+(-7)(-1)+12(1)', at=2,
        check='Substitution gives 8−t=8 exactly at t=0. The unique intersection is the base point.')
    add('E6.46', 1, '6 11 13', 'Subtract the first base point from the second to connect the two lines.',
        'இரு கோடுகளையும் இணைக்க இரண்டாம் அடிப்புள்ளியிலிருந்து முதலாவதைக் கழிக்க.',
        r'\mathbf w=(2,4,6)-(-1,-3,-5)', at=2,
        check='Base points give −1+6−5=0 and 2−8+6=0. Direction dot products 3−10+7 and 1−8+7 both vanish.')
    add('E6.46', 2, '5 11 13 16 19', 'The cross product is nonzero. Divide by seven without changing its direction, then test the connector.',
        'வெக்டர் பெருக்கல் பூச்சியமற்றது. திசையை மாற்றாமல் ஏழால் வகுத்து இணைப்பு வெக்டரைச் சோதிக்க.',
        r'\mathbf N=(3,5,7)\times(1,4,7)', r'N_x=5(7)-7(4)=7',
        r'N_y=-[3(7)-7(1)]=-14', r'N_z=3(4)-5(1)=7',
        r'\mathbf n=\dfrac17(7,-14,7)=(1,-2,1)', r'\mathbf w\cdot\mathbf n=3(1)+7(-2)+11(1)', replace=2)
    add('E6.46', 3, '6 11 33', 'The normal fixes the orientation. The first point supplies the constant.',
        'செங்குத்து தளத்தின் திசையைத் தீர்மானிக்கிறது. முதல் புள்ளி மாறிலியைத் தருகிறது.',
        r'\mathbf r\cdot\mathbf n=(-1)(1)+(-3)(-2)+(-5)(1)', r'=-1+6-5=0', at=1, replace=1)


    add('E6.47', 2, '5 6 11 13 19', 'Multiply corresponding components. Both normals have positive length, so the normalized dot product exists.',
        'ஒத்த கூறுகளைப் பெருக்குக. இரு செங்குத்துகளுக்கும் நீளம் நேர்மம் என்பதால் திசையிலிப் பெருக்கலை நீளங்களால் வகுக்கலாம்.',
        r'\mathbf n_1\cdot\mathbf n_2=2(4)+2(-2)+2(2)=8',
        r'|\mathbf n_1|=\sqrt{2^2+2^2+2^2}=\sqrt{12}', r'|\mathbf n_2|=\sqrt{4^2+(-2)^2+2^2}=\sqrt{24}', replace=3,
        check='The squared cosine is 64/(12·24)=2/9, so the smaller angle has positive cosine √2/3.')
    add('E6.47', 3, '2 12 35', 'Take the absolute value for the smaller angle. Multiply numerator and denominator by the same radical.',
        'சிறிய கோணத்திற்குத் தனி மதிப்பை எடுக்க. தொகுதியையும் பகுதியையும் ஒரே வர்க்கமூலத்தால் பெருக்குக.',
        r'\cos\theta=\dfrac{|\mathbf n_1\cdot\mathbf n_2|}{|\mathbf n_1||\mathbf n_2|}',
        r'=\dfrac8{\sqrt{12\cdot24}}=\dfrac8{12\sqrt2}=\dfrac{8\sqrt2}{24}', replace=1)
    add('E6.48', 2, '6 11 13 16 19', 'The two negative middle components contribute a positive product. Both lengths are nonzero.',
        'இரு எதிர்ம நடுக் கூறுகளின் பெருக்கல் நேர்மம். இரு நீளங்களும் பூச்சியமற்றவை.',
        r'\mathbf d\cdot\mathbf n=1(2)+(-1)(-1)+1(1)=4',
        r'|\mathbf d|=\sqrt{1+1+1}=\sqrt3', r'|\mathbf n|=\sqrt{4+1+1}=\sqrt6', replace=3,
        check='The squared sine is 16/18=8/9. A strict interior angle therefore exists.')
    add('E6.48', 3, '2 12 33 35', r'Let the smaller angle with the normal be «\phi». Its cosine is the sine of the required complementary angle.',
        r'செங்குத்துடனான சிறிய கோணம் «\phi» என்க. அதன் கொசைனே கேட்ட நிரப்புக் கோணத்தின் சைன்.',
        r'\theta=\dfrac\pi2-\phi,\quad 0\le\theta\le\dfrac\pi2',
        r'\sin\theta=\cos\phi=\dfrac{|\mathbf d\cdot\mathbf n|}{|\mathbf d||\mathbf n|}',
        r'=\dfrac4{\sqrt{18}}=\dfrac4{3\sqrt2}=\dfrac{4\sqrt2}{6}', replace=1)
    add('E6.49', 1, '2 6 11 13 19 33', 'Use the signed plane expression first. Only after evaluating it take the absolute value, since distance cannot be negative.',
        'முதலில் குறியுடன் தளக் கோவையைக் கணக்கிடுக. தொலைவு எதிர்மமாகாது என்பதால் கணக்கிட்ட பிறகே தனி மதிப்பை எடுக்க.',
        r'\mathbf n=(6,-3,2)\ne\mathbf0,\quad d=\dfrac{|F(P)|}{|\mathbf n|}',
        r'F(P)=6(2)-3(5)+2(-3)-5', at=1,
        check='Moving P by (2/7)(6,−3,2) adds 14 to the residual, reaching the plane at distance 2.')
    add('E6.50', 1, '6 11 16 24', 'Subtract the endpoints to find the direction. Its dot product with the plane normal is nonzero, so there is exactly one intersection.',
        'முனைப்புள்ளிகளின் வேறுபாட்டால் திசையைக் காண்க. தளச் செங்குத்துடன் அதன் திசையிலிப் பெருக்கல் பூச்சியமல்ல. எனவே ஒரே வெட்டுப்புள்ளி உண்டு.',
        r'\mathbf u=(7-4,5-1,4-2)', r'(3,4,2)\cdot(1,-1,1)=3-4+2=1',
        check='The plane expression along the line is 5+t, giving t=0 uniquely. Squared distance to (5,−5,−10) equals 181.')
    add('E6.50', 2, '6 11 13 16',
        r'The minus sign applies to both terms in «1+4t». Group constants and coefficients of «t» separately.',
        r'«1+4t» இல் அடைப்புக்குறிக்கு முன் கழித்தல் குறி உள்ளதால் இரு உறுப்புகளின் குறிகளையும் மாற்றுக. மாறிலிகளையும் «t»-இன் கெழுக்களையும் தனித்தனியே கூட்டுக.',
        r'4+3t-1-4t+2+2t=5',
        r'(4-1+2)+(3-4+2)t=5',
        r'5+t=5\Rightarrow t=5-5', at=1)
    add('E6.50', 3, '2 6 11 13 16', 'Subtract the given point from the intersection. The square root of the sum of squared differences gives their distance.',
        'வெட்டுப்புள்ளியிலிருந்து கொடுத்த புள்ளியைக் கழிக்க. ஆய வேறுபாடுகளின் வர்க்கக் கூடுதலின் வர்க்கமூலமே தொலைவு.',
        r'\mathbf w=(4-5,1-(-5),2-(-10))', r'd=\sqrt{(-1)^2+6^2+12^2}', replace=1)
    add('E6.51', 2, '2 6 11 13 19 33', 'With the same nonzero normal, the perpendicular separation is the absolute constant difference divided by the normal length.',
        'ஒரே பூச்சியமற்ற செங்குத்து உள்ளபோது மாறிலி வேறுபாட்டின் தனி மதிப்பைச் செங்குத்தின் நீளத்தால் வகுத்தால் செங்குத்துத் தொலைவு கிடைக்கும்.',
        r'd=\dfrac{|D_1-D_2|}{|\mathbf n|},\quad |\mathbf n|=3>0',
        r'\left|1-\dfrac52\right|=\left|\dfrac{2-5}2\right|=\dfrac32', at=1,
        check='The signed normal coordinates are −1/3 and −5/6, separated by 1/2.')


    add('E6.52', 1, '5 6 11 19 33', 'Extract the common factor from the entire second plane. Since the shared normal is nonzero, division by its length gives perpendicular separation.',
        'இரண்டாம் தளத்தின் முழுச் சமன்பாட்டிலிருந்து பொதுக் காரணியை நீக்குக. பொதுச் செங்குத்து பூச்சியமல்ல. எனவே அதன் நீளத்தால் வகுத்தால் செங்குத்துத் தொலைவு கிடைக்கும்.',
        r'6x-3y-6z=27', r'3(2x-y-2z)=27\Rightarrow 2x-y-2z=\dfrac{27}{3}',
        r'|\mathbf n|^2=2^2+(-1)^2+(-2)^2=9>0',
        check='The signed normal positions are 6/3 and 27/9. Their separation is 1.')
    add('E6.53', 2, '5 6 11 13 24', 'The normals are not proportional. The two planes meet in a line. The extra point is outside this line, so it fixes one plane through the line.',
        'செங்குத்துகள் விகிதத்தில் இல்லாததால் இரு தளங்களும் ஒரு கோட்டில் வெட்டுகின்றன. கூடுதல் புள்ளி அக்கோட்டில் இல்லை. எனவே அந்தக் கோடு வழியாக ஒரே தளம் தீர்மானிக்கப்படுகிறது.',
        r'F_1(P)=-1+2+1+1=3', r'F_2(P)=2(-1)-3(2)+5(1)-2=-5',
        r'F_1(P)+\lambda F_2(P)=0', replace=2,
        check='The linear combination has normal (11,−4,20) and constant −1. Substitution gives −11−8+20−1=0.')
    add('E6.53', 3, '11 12 13', 'Collect the coefficients of each coordinate, including the constant.',
        'ஒவ்வோர் ஆயத்திற்கான கெழுக்களையும் மாறிலிகளையும் தனித்தனியே சேர்க்க.',
        r'\begin{aligned}0&=(5+6)x+(5-9)y\\&\quad+(5+15)z+5-6\end{aligned}', at=1)
    add('E6.54', 2, '5 11 13 19 24', 'The defining normals are independent. The second plane alone fails the perpendicularity test. For the remaining family expand the dot product, including the negative third component.',
        'கொடுத்த முதல் இரு செங்குத்துகளும் சார்பற்றவை. இரண்டாம் தளம் தனியே செங்குத்து நிபந்தனையை நிறைவு செய்யாது. மற்ற தளங்களுக்குத் திசையிலிப் பெருக்கலை எதிர்ம மூன்றாம் கூறுடன் விரிக்க.',
        r'(1,1,-2)\cdot(1,1,-3)=1+1+6=8\ne0',
        r'(2+\lambda)+(3+\lambda)-3(-1-2\lambda)=0',
        r'(2+3+3)+(1+1+6)\lambda=0', at=1,
        check='Subtracting equations preserves the intersection, and the normal (1,2,1) gives 1+2−3=0.')
    add('E6.54', 3, '11 12 13', 'Distribute the subtraction to every term of the second plane.',
        'இரண்டாம் தளத்தின் எல்லா உறுப்புகளுக்கும் கழித்தல் குறியைப் பயன்படுத்துக.',
        r'\begin{aligned}0&=(2-1)x+(3-1)y\\&\quad+[-1-(-2)]z+7-5\end{aligned}', at=1)
    add('E6.55', 2, '6 11 16 19', 'One product uses the original position, the other uses the normal twice. The latter is positive, making the perpendicular foot unique.',
        'முதல் பெருக்கலில் தொடக்க நிலை வெக்டரும் அடுத்ததில் இருமுறை செங்குத்து வெக்டரும் வரும். இரண்டாம் மதிப்பு நேர்மம் என்பதால் செங்குத்தின் அடி தனித்தது.',
        r'\mathbf p\cdot\mathbf n=1(1)+2(2)+3(4)=17',
        r'\mathbf n\cdot\mathbf n=1^2+2^2+4^2=21>0', replace=2,
        check='The midpoint (2,4,7) lies on the plane and the image displacement is (2,4,8)=2n.')
    add('E6.55', 3, '2 6 12 33', 'Apply the plane equation to the foot and distribute the dot product.',
        'செங்குத்தின் அடிக்குத் தளச் சமன்பாட்டைப் பயன்படுத்தித் திசையிலிப் பெருக்கலை விரிக்க.',
        r'(\mathbf p+t\mathbf n)\cdot\mathbf n=38', r'\mathbf p\cdot\mathbf n+t|\mathbf n|^2=38',
        r'17+21t=38\Rightarrow t=\dfrac{38-17}{21}=1', r'H=(1+1,2+2,3+4)=(2,4,7)', at=1, replace=2)
    add('E6.55', 5, '11 16 33', 'Double the normal displacement before adding it to the starting point.',
        'செங்குத்து இடப்பெயர்ச்சியை இரு மடங்காக்கித் தொடக்கப் புள்ளியுடன் கூட்டுக.',
        r'\mathbf q=(1,2,3)+2(1,2,4)', r'=(1+2,2+4,3+8)')
    add('E6.56', 2, '11 13 14 24', 'The minus sign reverses both terms of the second coordinate. Constants cancel, leaving a nonzero parameter coefficient. Hence there is exactly one intersection.',
        'கழித்தல் குறி இரண்டாம் ஆயத்தின் இரு உறுப்புகளின் குறிகளையும் மாற்றும். மாறிலிகள் நீங்கும். துணையலகின் கெழு பூச்சியமல்ல என்பதால் ஒரே வெட்டுப்புள்ளி உண்டு.',
        r'2+3t+1-4t+2+2t-5=0', r'(2+1+2-5)+(3-4+2)t=0',
        check='The base point has residual 2+1+2−5=0. Direction dot normal is 3−4+2=1, so the base point is the unique intersection.')
