'use strict';
// Both readers use the same visible qualifications. A missing condition here
// means the formula and introduction must themselves carry the hypotheses.
const notes={
'g9-ch1':{
0:['∈ means “is an element of”. A clear rule decides membership.','∈ என்பது “உறுப்பாக உள்ளது” எனப் பொருள்படும். தெளிவான விதியால் உறுப்பைத் தீர்மானிக்கலாம்.'],
2:['For a finite set A, n(A) counts distinct members. Exclude A itself for proper subsets.','முடிவுறு கணம் A இன் ஆதி எண் n(A) என்பது வெவ்வேறு உறுப்புகளின் எண்ணிக்கை. தகு உட்கணங்களை எண்ணும்போது A ஐ நீக்குக.'],
3:['U is the universal set. Read ∨ as inclusive OR and ∧ as AND.','U அனைத்துக் கணம். ∨ என்பது இரண்டும் உட்பட “அல்லது”, ∧ என்பது “மற்றும்”.'],
5:['Take every complement relative to the same universal set.','அனைத்து நிரப்புக் கணங்களுக்கும் ஒரே அனைத்துக் கணத்தைப் பயன்படுத்துக.'],
6:['Use finite sets. Subtract each pairwise overlap once.','முடிவுறு கணங்களுக்குப் பொருந்தும். ஒவ்வொரு இரு கணங்களின் வெட்டையும் ஒருமுறை கழிக்கவும்.']},
'g9-ch2':{
1:['For a fraction in lowest terms with positive denominator q, precisely these denominators give terminating decimals.','முழுவதும் சுருக்கிய பின்னத்தில் மிகை பகுதி q இவ்வடிவில் இருந்தால் மட்டுமே தசமம் முடிவுறும்.'],
6:['For nonzero numbers, move the decimal point until only one nonzero digit lies to its left.','பூச்சியமற்ற எண்ணுக்கு, இடப்புறம் ஒரே ஒரு பூச்சியமற்ற இலக்கம் இருக்குமாறு தசமப் புள்ளியை நகர்த்துக.']},
'g9-ch3':{
8:['Use nonnegative integer exponents on the same factor. For a numerical base take a positive integer.','ஒரே காரணிக்கு எதிர்க்குறியற்ற முழு எண் அடுக்குகளைப் பயன்படுத்துக. எண் அடிமானமாக இருந்தால் மிகை முழு எண்ணை எடுத்துக்கொள்க.'],
2:['The leading coefficient is nonzero. The zero polynomial has no defined degree here.','தலைமைக்கெழு பூச்சியமற்றது. பூச்சியப் பல்லுறுப்புக் கோவைக்குப் படி வரையறுக்கப்படவில்லை.'],
6:['For splitting the middle term, the two parts must sum to b and have product ac. A real quadratic need not have real linear factors.','நடு உறுப்பைப் பிரிக்கத் தேர்ந்தெடுக்கும் எண்களின் கூடுதல் b, பெருக்கற்பலன் ac. எல்லா இருபடிக் கோவைகளுக்கும் மெய் நேரியல் காரணிகள் இருப்பதில்லை.'],
7:['The divisor cannot be the zero polynomial.','வகுக்கும் கோவை பூச்சியப் பல்லுறுப்புக் கோவையாக இருக்கக் கூடாது.'],
9:['For two lines in the form ax + by + c = 0, division by D requires D ≠ 0.','ax + by + c = 0 வடிவிலுள்ள இரு கோடுகளுக்கு D ≠ 0 எனில் மட்டுமே D ஆல் வகுக்கலாம்.']},
'g9-ch4':{
1:['The exterior angle at C equals the sum of the two remote interior angles.','C இல் வெளிக்கோணம், அதற்கு அடுத்திராத இரு உட்கோணங்களின் கூடுதலுக்குச் சமம்.'],
2:['In a parallelogram the diagonals bisect each other. In a rectangle they are also equal, and in a rhombus they are perpendicular.','இணைகரத்தில் மூலைவிட்டங்கள் ஒன்றையொன்று இருசமக்கூறிடும். செவ்வகத்தில் அவை சமம். சாய்சதுரத்தில் அவை செங்குத்து.'],
4:['Equal chords of a circle are equidistant from its centre. The angle at the centre is twice the angle on the remaining arc standing on the same arc.','ஒரே வட்டத்தின் சம நாண்கள் மையத்திலிருந்து சமதொலைவில் உள்ளன. ஒரே வில் மையத்தில் தாங்கும் கோணம், மீதி வில்லில் தாங்கும் கோணத்தின் இரு மடங்கு.'],
6:['Medians meet at the centroid, perpendicular bisectors at the circumcentre, angle bisectors at the incentre and altitudes at the orthocentre.','நடுக்கோடுகள் நடுக்கோட்டு மையத்திலும், செங்குத்து இருசமவெட்டிகள் சுற்றுவட்ட மையத்திலும், கோண இருசமவெட்டிகள் உள்வட்ட மையத்திலும், குத்துக்கோடுகள் செங்கோட்டு மையத்திலும் சந்திக்கும்.']},
'g9-ch5':{6:['The centroid divides each median in the ratio 2 : 1 measured from its vertex.','நடுக்கோட்டு மையம் ஒவ்வொரு நடுக்கோட்டையும் உச்சியிலிருந்து 2 : 1 என்ற விகிதத்தில் பிரிக்கிறது.']},
'g9-ch7':{
0:['Use positive side lengths. Each pair must sum to more than the third. Area is in square units.','பக்க அளவுகள் மிகை. எந்த இரு பக்கங்களின் கூடுதலும் மூன்றாம் பக்கத்தை விட அதிகம். பரப்பளவு சதுர அலகுகளில் அமையும்.'],
2:['Use one length unit throughout. Surface area is measured in square units.','அனைத்து நீளங்களுக்கும் ஒரே அலகைப் பயன்படுத்துக. புறப்பரப்பு சதுர அலகுகளில் அமையும்.'],
3:['Volume is measured in cubic units.','கனஅளவு கன அலகுகளில் அமையும்.']},
'g9-ch8':{
3:['Use at least one observation. Frequency counts sum to the sample size.','குறைந்தது ஒரு தரவு வேண்டும். நிகழ்வெண்களின் கூடுதல் தரவுகளின் எண்ணிக்கைக்குச் சமம்.'],
4:['Order all n observations first, counting repeats. Positions start at 1.','மீளும் மதிப்புகளையும் சேர்த்து n தரவுகளை ஏறுவரிசைப்படுத்துக. இடங்கள் 1 இல் தொடங்கும்.']},
'g9-ch9':{
1:['Here R means red and B blue. Record both flashes in order. An event is a subset of the sample space.','R சிவப்பு, B நீலம். இரு ஒளிகளையும் வரிசையாக எழுதுக. நிகழ்ச்சி என்பது கூறுவெளியின் உட்கணம்.'],
2:['The sample space must be finite, nonempty and have equally likely outcomes.','கூறுவெளி முடிவுறு வெற்றற்ற கணமாகவும் விளைவுகள் சமவாய்ப்புள்ளவையாகவும் இருக்க வேண்டும்.'],
3:['r occurrences in n trials, n > 0. This observed proportion estimates probability.','n முயற்சிகளில் r முறை நிகழ்ந்துள்ளது, n > 0. இந்த விகிதம் நிகழ்தகவின் மதிப்பீடு.']},
'g10-ch1':{
3:['For finite sets the second expression counts all relations from A to B, including the empty relation.','முடிவுறு கணங்களுக்கு இரண்டாம் கோவை வெற்று உறவு உட்பட A இலிருந்து B க்கு உள்ள உறவுகளின் எண்ணிக்கை.'],
6:['This implication tests one-to-one functions. Onto means every element of the codomain occurs as an output. Both properties give a bijection.','இது ஒன்றுக்கொன்று சார்புக்கான நிபந்தனை. துணைச் சார்பகத்தின் ஒவ்வொரு உறுப்பும் மதிப்பாக அமைந்தால் அது மேல் சார்பு. இரண்டும் அமைந்தால் இருபுறச் சார்பு.']},
'g10-ch2':{
0:['a and b are integers. The quotient q and remainder r are unique when b is positive.','a, b முழுக்கள். b மிகை எனில் ஈவு q, மீதி r ஆகியவை தனித்தவை.'],
2:['For positive integers a and b, work backwards through the divisions to find one pair of integer coefficients.','a, b மிகை முழுக்கள் எனில் வகுத்தல் படிகளைப் பின்னோக்கிப் பயன்படுத்தி முழு எண் கெழுக்களைக் காண்க.'],
13:['For a nonzero first term the infinite series converges exactly when the absolute value of r is below one.','முதல் உறுப்பு பூச்சியமற்றபோது r இன் தனிமதிப்பு ஒன்றைவிடக் குறைவாக இருந்தால் மட்டுமே முடிவிலித் தொடர் ஒருங்கும்.']},
'g10-ch3':{
1:['The divisor polynomial must be nonzero. The remainder may be zero.','வகுக்கும் பல்லுறுப்புக்கோவை பூச்சியமாக இருக்கக் கூடாது. மீதி பூச்சியமாக இருக்கலாம்.'],
2:['For nonzero polynomials use the same factors, including signs and constants, on both sides. Making both the GCD and LCM monic can change the product.','பூச்சியமற்ற பல்லுறுப்புக்கோவைகளுக்கு இருபுறமும் குறிகள், மாறிலிகள் உட்பட ஒரே காரணிகளைப் பயன்படுத்துக. மீ.பொ.வ., மீ.பொ.ம. இரண்டிலும் தலைமைக்கெழுவை 1 ஆக மாற்றினால் பெருக்கற்பலன் மாறலாம்.'],
6:['Use a nonzero leading coefficient a and count a repeated root twice.','தலைமைக்கெழு a பூச்சியமாக இருக்கக் கூடாது. சமமான இரு மூலங்களையும் தனித்தனியாக எண்ணுக.'],
10:['Use x ≠ 0 for the ratio and for inverse variation. The direct relation y = kx also includes the origin.','விகிதத்திற்கும் எதிர் விகிதத்திற்கும் x ≠ 0 என்க. நேர் விகிதத் தொடர்பான y = kx ஆதிப்புள்ளியையும் உள்ளடக்கும்.'],
3:['Record the zeros of the original denominator before cancelling. The reduced formula alone may admit extra inputs.','நீக்குவதற்கு முன் மூலப் பகுதியின் பூச்சியங்களைக் குறிக்கவும். சுருக்கிய வடிவத்தில் மட்டும் கூடுதல் உள்ளீடுகள் அனுமதிக்கப்படலாம்.'],
4:['Every denominator and any fraction used as a divisor must be nonzero.','எல்லாப் பகுதிகளும் வகுக்கும் பின்னமும் பூச்சியமற்றவையாக இருக்க வேண்டும்.'],
7:['a ≠ 0. For real roots the discriminant must be nonnegative.','a ≠ 0. மெய் மூலங்களுக்குப் பிரித்தறிகாட்டி குறையற்றதாக இருக்க வேண்டும்.'],
8:['Use real coefficients with a ≠ 0.','மெய் கெழுக்களைக் கொள்க, a ≠ 0.'],
13:['Add matrices of the same order. In a product the first column count must equal the second row count.','ஒரே வரிசையுடைய அணிகளைக் கூட்டலாம். பெருக்கலில் முதல் அணியின் நிரல்களின் எண்ணிக்கையும் இரண்டாம் அணியின் நிரைகளின் எண்ணிக்கையும் சமமாக வேண்டும்.']},
'g10-ch4':{
6:['D lies strictly between B and C. Use the internal bisector at A.','D என்பது B, C ஆகியவற்றுக்கு இடைப்பட்ட புள்ளி. A இல் உள்ள உட்கோண இருசமவெட்டியைப் பயன்படுத்துக.'],
7:['D must lie between B and C on the opposite side.','எதிர்ப்பக்கத்தில் B, C ஆகியவற்றுக்கு இடையே D இருக்க வேண்டும்.'],
11:['Use interior division points for Ceva and directed ratios for Menelaus. The three points are collinear. Ceva tests concurrence of the three lines from the vertices.','சீவா தேற்றத்தில் பக்கங்களின் உட்பிரிவுப் புள்ளிகளை எடுக்கவும். மெனலாஸ் தேற்றத்தில் திசையுள்ள விகிதங்களைப் பயன்படுத்துக. மூன்று புள்ளிகளும் ஒருகோட்டில் அமையும். சீவா தேற்றம் உச்சிகளிலிருந்து செல்லும் கோடுகள் ஒருபுள்ளியில் சந்திப்பதைச் சோதிக்கிறது.']},
'g10-ch5':{
3:['List consecutive vertices around a simple quadrilateral. Take the absolute value only after summing.','தன்னைத்தானே வெட்டாத நாற்கரத்தின் உச்சிகளைச் சுற்று வரிசையில் எழுதுக. கூட்டிய பின்பே தனிமதிப்பு காண்க.'],
4:['For a vertical line the slope is undefined. Two identical points do not determine a line.','செங்குத்துக் கோட்டின் சாய்வு வரையறுக்கப்படவில்லை. ஒரே புள்ளியை இருமுறை எடுத்தால் கோட்டைத் தீர்மானிக்க இயலாது.'],
5:['Slope products apply to finite slopes only. A horizontal and a vertical line are perpendicular.','வரையறுக்கப்பட்ட சாய்வுகளுக்கு மட்டுமே பெருக்கல் விதி பொருந்தும். கிடைக்கோடும் செங்குத்துக் கோடும் ஒன்றுக்கொன்று செங்குத்து.'],
8:['For distinct points use x = x₁ on a vertical line and y = y₁ on a horizontal line. The ratio form needs both coordinate differences to be nonzero.','வெவ்வேறு இரு புள்ளிகளுக்குச் செங்குத்துக் கோடு எனில் x = x₁, கிடைமட்டக் கோடு எனில் y = y₁. விகித வடிவில் இரு ஆய வேறுபாடுகளும் பூச்சியமற்றவையாக இருக்க வேண்டும்.'],
9:['Both intercepts must be finite and nonzero.','இரு வெட்டுத்துண்டுகளும் முடிவுறு பூச்சியமற்ற மதிப்புகளாக இருக்க வேண்டும்.']},
'g10-ch8':{
1:['L is the largest and S the smallest observation. The coefficient requires L + S ≠ 0.','L மிகப்பெரிய மதிப்பு, S மிகச்சிறிய மதிப்பு. கெழுவுக்கு L + S ≠ 0 தேவை.'],
3:['Use all n observations in the population, n > 0. Variance has squared units.','தொகுதியின் அனைத்து n தரவுகளையும் பயன்படுத்துக, n > 0. விலக்க வர்க்கச் சராசரி சதுர அலகில் அமையும்.'],
7:['Compare relative spread for positive means. A zero mean makes this coefficient undefined.','மிகை சராசரிகளுக்கு ஒப்பீட்டுச் சிதறலை ஒப்பிடுக. சராசரி பூச்சியமெனில் கெழு வரையறுக்கப்படவில்லை.'],
10:['The first equality tests mutual exclusion. The second tests whether the events cover the sample space. Together they give complementary events.','முதல் சமன்பாடு ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகளுக்கும் இரண்டாவது கூறுவெளி முழுவதையும் உள்ளடக்கும் நிகழ்ச்சிகளுக்கும் உரியது. இரண்டும் அமைந்தால் நிரப்பு நிகழ்ச்சிகள்.']},
'g12-ch1':{
1:['A square matrix is singular exactly when its determinant is zero. It then has no inverse.','சதுர அணியின் அணிக்கோவை பூச்சியமெனில் மட்டுமே அது வழு அணி. அதற்கு நேர்மாறு இல்லை.'],
2:['For the inverse product law, A and B must be invertible square matrices of the same order.','நேர்மாறு விதிக்கு A, B ஒரே வரிசையுள்ள நேர்மாறு கொண்ட சதுர அணிகளாக இருக்க வேண்டும்.'],
4:['The key K must be invertible. Keep letter pairs as rows throughout.','குறியீட்டு அணி K க்கு நேர்மாறு வேண்டும். எழுத்துச் சோடிகளை நிரைகளாகவே வைத்திருக்கவும்.'],
7:['n counts unknowns. The augmented matrix appends the column of constants.','n என்பது தெரியாத மாறிகளின் எண்ணிக்கை. விரிவுபடுத்தப்பட்ட அணியில் மாறிலி நிரலையும் சேர்க்க வேண்டும்.']},
'g12-ch2':{
8:['At zero the modulus is zero and the argument is undefined. On the negative real axis choose π, excluding −π.','பூச்சியத்தில் மட்டு மதிப்பு பூச்சியம். வீச்சு வரையறுக்கப்படவில்லை. எதிர் மெய் அச்சில் முதன்மை வீச்சு π. இங்கு −π ஐத் தேர்ந்தெடுக்கக் கூடாது.'],
9:['Use nonzero numbers for their arguments. A divisor must be nonzero. Reduce the angle to the principal interval when required.','வீச்சுக்கு பூச்சியமற்ற எண்களைப் பயன்படுத்துக. வகுக்கும் எண் பூச்சியமாக இருக்கக் கூடாது. தேவையெனில் கோணத்தை முதன்மை இடைவெளிக்குள் கொண்டுவருக.'],
11:['For a nonzero base the power rule holds for any integer n. For nth roots, n is a positive integer. A nonzero number has n distinct roots. Zero has one distinct root.','பூச்சியமற்ற அடிமானத்திற்கு n எந்த முழு எண்ணாக இருந்தாலும் அடுக்கு விதி பொருந்தும். n ஆம் மூலங்களுக்கு n மிகை முழு எண். பூச்சியமற்ற எண்ணுக்கு n வெவ்வேறு மூலங்கள் உண்டு. பூச்சியத்திற்கு ஒரே தனித்த மூலம்.']},
'g12-ch3':{
1:['For a quadratic a ≠ 0. Count repeated roots with multiplicity.','இருபடிச் சமன்பாட்டில் a ≠ 0. சம மூலங்களை அவற்றின் மடங்குடன் எண்ணுக.'],
8:['For a nonzero real polynomial omit zero coefficients before counting changes of sign. Count roots with multiplicities.','பூச்சியமற்ற மெய்ப் பல்லுறுப்புக் கோவையில் குறி மாற்றங்களை எண்ணுமுன் பூச்சியக் கெழுக்களை நீக்குக. மூலங்களை மடங்குடன் எண்ணுக.']},
'g12-ch4':{5:['In the tangent sum both tangents must exist and the denominator must be nonzero. Choose the principal branch for inverse values.','டேன்ஜன்ட் கூட்டல் விதிக்கு இரு மதிப்புகளும் வரையறுக்கப்பட வேண்டும். பகுதி பூச்சியமற்றதாக இருக்க வேண்டும். நேர்மாறுக்கு முதன்மை மதிப்பை எடுக்கவும்.']},
'g12-ch5':{
0:['The contact point (u,v) lies on the circle. A line y = mx + c touches a circle of radius a centred at the origin exactly when its distance d from the origin is a.','தொடுபுள்ளி (u,v) வட்டத்தில் அமையும். ஆதியை மையமாகவும் a ஐ ஆரமாகவும் கொண்ட வட்டத்திற்கு y = mx + c தொடுகோடாக அமைய ஆதியிலிருந்து அதன் தொலைவு d = a ஆக வேண்டும்.'],
2:['Use a,b > 0 and a ≥ b for the horizontal ellipse. In the tangent conditions c is the intercept of y = mx + c, distinct from the focal distance. The point (x₀,y₀) must lie on the conic.','கிடை நீள்வட்டத்திற்கு a,b > 0, a ≥ b. தொடுகோட்டு நிபந்தனைகளில் c என்பது y = mx + c இன் வெட்டுத்துண்டு. அது குவியத் தொலைவு அல்ல. (x₀,y₀) கூம்பு வளைவில் அமைய வேண்டும்.']},
'g12-ch6':{2:['Direction and normal vectors must be nonzero. For nonparallel lines use the scalar triple product. For parallel lines use the cross product distance. Intercepts in denominators must be nonzero.','திசை மற்றும் செங்குத்து வெக்டர்கள் பூச்சியமற்றவை. இணையற்ற கோடுகளுக்கு ஸ்கேலர் முப்பெருக்கலையும் இணைகோடுகளுக்கு வெக்டர் பெருக்கல் தொலைவையும் பயன்படுத்துக. பகுதியிலுள்ள வெட்டுத்துண்டுகள் பூச்சியமற்றவை.']},
'g12-ch7':{
0:['A finite derivative needs the same finite slope limit from both sides at an interior point.','உட்புள்ளியில் இருபுறச் சாய்வு எல்லைகளும் ஒரே மெய் மதிப்பாக இருந்தால் மட்டுமே வகைக்கெழு உண்டு.'],
1:['For a < b require continuity on [a,b] and differentiability on (a,b). Equal endpoint values give Rolle’s theorem.','a < b எனில் [a,b] இல் தொடர்ச்சியும் (a,b) இல் வகையிடத்தக்க தன்மையும் தேவை. முனை மதிப்புகள் சமமெனில் ரோலின் தேற்றம் கிடைக்கும்.'],
2:['Use the quadratic approximation near a for a twice continuously differentiable function. Angles are in radians.','இருமுறை வகையிடப்பட்டும் தொடர்ச்சியுள்ள சார்புக்கு a இன் அருகில் இருபடித் தோராயத்தைப் பயன்படுத்துக. கோணங்கள் ரேடியனில்.'],
3:['A zero second derivative is inconclusive. Test endpoints separately. For an asymptote use finite limits taken in the same direction.','இரண்டாம் வகைக்கெழு பூச்சியமெனில் முடிவு செய்ய இயலாது. முனைகளைத் தனியே சோதிக்கவும். அணுகுகோட்டிற்கு ஒரே திசையில் முடிவுறு எல்லைகளைக் காண்க.']},
'g12-ch8':{
0:['Assume differentiability at the base point and use small increments for approximation.','அடிப்புள்ளியில் வகையிடத்தக்க தன்மை தேவை. தோராயத்திற்குச் சிறு மாற்றங்களைப் பயன்படுத்துக.'],
1:['The quotient excludes the origin. Distinct limits along two paths rule out a limit.','ஈவில் ஆதிப்புள்ளி விலக்கப்படும். இரு பாதைகளில் எல்லைகள் வேறுபட்டால் எல்லை இல்லை.'],
2:['Apply Euler’s rule to a differentiable homogeneous function of degree k. In the implicit formula Fᵧ must be nonzero.','படி k உடைய வகையிடத்தக்க சமபடித்தான சார்புக்கு ஆய்லர் விதியைப் பயன்படுத்துக. மறைமுக வகையிடலில் Fᵧ பூச்சியமற்றதாக வேண்டும்.']},
'g12-ch9':{
0:['n is a positive integer. For a continuous function the left sums approach the integral as n increases without bound.','n மிகை முழு எண். தொடர்ச்சியான சார்புக்கு n முடிவின்றி அதிகரிக்கும்போது இடப்புறக் கூடுதல்கள் தொகையீட்டை அணுகும்.'],
1:['For continuous f, reversing the bounds reverses the sign. For geometric area use absolute values before integrating.','தொடர்ச்சியான f க்கு எல்லைகளை மாற்றினால் குறி மாறும். வடிவியல் பரப்பிற்குத் தொகையிடும் முன் தனிமதிப்பை எடுக்கவும்.'],
2:['Use nonnegative integers for n in the factorial formula. Use s > 0 in the gamma recurrence. Check convergence separately at each improper endpoint.','காரணிய விதியில் n குறையற்ற முழு எண். காமா சார்பின் மீள்விதிக்கு s > 0 என்க. ஒவ்வொரு முறையற்ற முனையிலும் ஒருங்குதலைத் தனியே சோதிக்கவும்.'],
3:['Subtract lower from upper or left from right. Split where order changes. Use outer radius R ≥ inner radius r ≥ 0. Area uses square units and volume cubic units.','மேலிருந்து கீழையும் வலமிருந்து இடத்தையும் கழிக்கவும். வரிசை மாறும் இடத்தில் பிரிக்கவும். வெளி ஆரம் R ≥ உள் ஆரம் r ≥ 0. பரப்பு சதுர அலகு, கனஅளவு கன அலகு.']},
'g12-ch10':{1:['Keep equilibrium solutions before dividing. Use continuous coefficients on the chosen interval and positive volume in a mixing model.','வகுக்கும் முன் சமநிலைத் தீர்வுகளைக் குறிக்கவும். தேர்ந்த இடைவெளியில் தொடர்ச்சியான கெழுக்களையும் கலவை மாதிரியில் மிகை கனஅளவையும் கொள்க.']},
'g12-ch11':{
1:['Use a ≤ b for interval probabilities. The density equals the derivative of the cumulative distribution at continuity points of the density.','இடைவெளி நிகழ்தகவுக்கு a ≤ b என்க. அடர்த்திச் சார்பு தொடர்ச்சியாக உள்ள புள்ளிகளில் பரவல் சார்பின் வகைக்கெழு அடர்த்திக்குச் சமம்.'],
2:['Assume a finite second moment for variance. The sum is for a discrete variable.','விலக்க வர்க்கச் சராசரிக்கு இரண்டாம் திருப்புத்திறன் முடிவுற வேண்டும். கூடுதல் தனிநிலை மாறிக்குரியது.'],
3:['Use n independent trials with the same success probability p, 0 ≤ p ≤ 1. Count k successes, 0 ≤ k ≤ n.','வெற்றி நிகழ்தகவு p மாறாத n சார்பற்ற முயற்சிகள், 0 ≤ p ≤ 1. வெற்றிகளின் எண்ணிக்கை k, 0 ≤ k ≤ n.']},
'g12-ch12':{0:['A binary operation assigns exactly one element of S to each ordered pair in S × S. Associativity, an identity and inverses are separate tests. Boolean matrices must have equal dimensions for entrywise operations.','S × S இல் உள்ள ஒவ்வொரு வரிசைச் சோடிக்கும் S இல் ஒரே ஓர் உறுப்பை இருமச் செயலி ஒதுக்குகிறது. சேர்ப்புப் பண்பு, சமனி, நேர்மாறு ஆகியவற்றைத் தனித்தனியே சோதிக்கவும். உறுப்பு வாரியான செயல்களுக்கு பூலியன் அணிகளின் வரிசை சமமாக வேண்டும்.']}
};
module.exports=notes;
