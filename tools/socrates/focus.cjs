// Original summaries. IDs stay stable when additional ideas are inserted.
'use strict';
const t=String.raw;
const notes={};
function add(topic,id,en,ta,tex,usage,tamil,type='formula'){
 (notes[topic]??=[]).push({id,type,title:{en,ta},tex,text:{en:usage,ta:tamil}});
}
add('properties','absorption','Absorption','ஈர்ப்புப் பண்பு',t`A\cap(A\cup B)=A,\quad A\cup(A\cap B)=A`,
 'Everything in A is already in the union. The intersection can add nothing to A.','A இன் ஒவ்வோர் உறுப்பும் சேர்ப்பில் உண்டு. வெட்டு A க்குப் புதிய உறுப்புகளைச் சேர்க்காது.','rule');
add('properties','identity','Identity laws','சமனி விதிகள்',t`A\cup\varnothing=A,\qquad A\cap U=A`,
 'U contains every member of A. The empty set supplies none.','U இல் A இன் எல்லா உறுப்புகளும் உள்ளன. வெற்றுக் கணத்தில் உறுப்புகள் இல்லை.','rule');
add('operations','symmetric-difference','Symmetric difference','சமச்சீர் வித்தியாசம்',t`A\mathbin{\Delta}B=(A-B)\cup(B-A)`,
 'Keep the members of exactly one set. Remove the overlap.','ஏதேனும் ஒரு கணத்தில் மட்டும் உள்ள உறுப்புகளை எடுத்துக்கொள்க. இரண்டிலும் உள்ள உறுப்புகளை நீக்குக.','definition');
add('properties','associative','Associative laws','சேர்ப்புப் பண்பு',t`\begin{aligned}A\cup(B\cup C)&=(A\cup B)\cup C\\ A\cap(B\cap C)&=(A\cap B)\cap C\end{aligned}`,
 'Regroup three sets under union or under intersection. Mixing the two operations can change the answer.','மூன்று கணங்களின் சேர்ப்பில் அல்லது வெட்டில் அடைப்புக்குறிகளை மாற்றலாம். இரு செயல்களையும் கலந்து செய்தால் விடை மாறலாம்.','rule');
add('demorgan','difference','De Morgan’s laws for differences','கண வித்தியாசத்திற்கான டி மார்கன் விதிகள்',t`\begin{aligned}A-(B\cup C)&=(A-B)\cap(A-C)\\ A-(B\cap C)&=(A-B)\cup(A-C)\end{aligned}`,
 'Start with A. Removing the union leaves elements in neither B nor C. Removing the intersection excludes only those in both.','A இலிருந்து சேர்ப்பை நீக்கினால் B, C இரண்டிலும் இல்லாத உறுப்புகள் எஞ்சும். வெட்டை நீக்கினால் இரண்டிற்கும் பொதுவான உறுப்புகள் மட்டுமே நீங்கும்.','theorem');
add('real4','indices','Laws of indices','அடுக்குகளின் விதிகள்',t`\begin{aligned}a^ma^n&=a^{m+n}\\a^m/a^n&=a^{m-n}\\(a^m)^n&=a^{mn}\end{aligned}`,
 'These hold for positive bases and rational exponents.','மிகை அடிமானம் மற்றும் விகிதமுறு அடுக்குகளுக்கு இவை பொருந்தும்.','rule');
add('g9-ch3-algebraic-identities','squares','Square identities','வர்க்க முற்றொருமைகள்',t`\begin{aligned}(a\pm b)^2&=a^2\pm2ab+b^2\\a^2-b^2&=(a+b)(a-b)\end{aligned}`,
 'In a square, count the two cross products. In a difference of squares they cancel.','வர்க்கத்தில் இரண்டு குறுக்குப் பெருக்கற்பலன்களையும் சேர்க்கவும். வர்க்கங்களின் வித்தியாசத்தில் அவை நீங்கும்.');
add('g9-ch4-section-4.1','line','Linear pair','நேரிய இணை',t`\alpha+\beta=180^\circ`,
 'The two adjacent angles have their other arms on opposite rays.','அடுத்தடுத்த இரு கோணங்களின் பொது அல்லாத கரங்கள் எதிர்க்கதிர்கள்.','rule');
add('g9-ch4-section-4.7','median','Centroid on a median','நடுக்கோட்டில் நடுக்கோட்டு மையம்',t`AG:GM=2:1`,
 'M is the midpoint of BC. The three medians meet at G, nearer M than A.','M என்பது BC இன் நடுப்புள்ளி. மூன்று நடுக்கோடுகளும் சந்திக்கும் G ஆனது A ஐ விட M க்கு அருகில் உள்ளது.','theorem');
add('g9-stats-mean','assumed','Assumed mean','உத்தேச சராசரி',t`d_i=x_i-a,\quad \bar x=a+\frac{\sum f_i d_i}{\sum f_i}`,
 'Choose a convenient origin a. Require a positive total frequency.','வசதியான a ஐத் தேர்ந்தெடுக்கவும். மொத்த நிகழ்வெண் மிகையாக இருக்க வேண்டும்.');
add('g10-ch1-section-7','onto','Onto function','மேற்கோர்பு சார்பு',t`f(A)=B`,
 'For a function from A to B, every element of B must have a preimage. Two inputs may share an image.','A இலிருந்து B க்குச் செல்லும் சார்பில் B இன் ஒவ்வோர் உறுப்புக்கும் முன்பிம்பம் வேண்டும். இரு உறுப்புகளுக்கு ஒரே பிம்பம் இருக்கலாம்.','definition');
add('g10-ch2-primes','lcm','Common factors and multiples','பொதுக் காரணிகளும் மடங்குகளும்',t`\gcd(a,b)\operatorname{lcm}(a,b)=ab`,
 'For two positive integers, each prime contributes its smaller and larger exponents.','இரு மிகை முழுக்களுக்கு ஒவ்வொரு பகா எண்ணின் சிறிய மற்றும் பெரிய அடுக்குகள் முறையே பயன்படுகின்றன.','theorem');
add('g10-ch3-matrix-ops','transpose','Transpose of a product','பெருக்கற்பலனின் நிரை நிரல் மாற்று',t`(AB)^T=B^TA^T`,
 'The columns of A must match the rows of B in number. Transposition reverses the order.','A இன் நிரல்களின் எண்ணிக்கையும் B இன் நிரைகளின் எண்ணிக்கையும் சமம். நிரை நிரல் மாற்றில் வரிசை மாறும்.','rule');
add('g10-ch4-circles-tangents','radius','Right triangle at contact','தொடுபுள்ளியில் செங்கோண முக்கோணம்',t`PT=\sqrt{OP^2-r^2}`,
 'P lies outside the circle of centre O and radius r. The radius OT is perpendicular to the tangent PT.','மையம் O, ஆரம் r உள்ள வட்டத்திற்கு வெளியே P உள்ளது. OT என்ற ஆரம் PT என்ற தொடுகோட்டிற்குச் செங்குத்து.');
add('g10-ch5-point-slope-and-two-point','two-points','Line through two distinct points','இரு வெவ்வேறு புள்ளிகள் வழிச் செல்லும் நேர்க்கோடு',t`(y-y_1)(x_2-x_1)=(x-x_1)(y_2-y_1)`,
 'No division is needed. This includes horizontal and vertical lines.','வகுக்கத் தேவையில்லை. கிடைமட்ட, செங்குத்து நேர்க்கோடுகளுக்கும் இது பொருந்தும்.');
add('lab-1','adjugate','Adjoint identity','சேர்ப்பு அணி முற்றொருமை',t`A\operatorname{adj} A=(\det A)I=\operatorname{adj} A\cdot A`,
 'For every square matrix, including a singular one. Only divide by a nonzero determinant.','தனிவழு அணி உட்பட எல்லாச் சதுர அணிகளுக்கும் பொருந்தும். அணிக்கோவை பூச்சியமில்லை எனில் மட்டுமே அதனால் வகுக்கவும்.','theorem');
add('g12-ch5-ellipse-hyperbola-parameters','parametric','Parametric forms','துணையலகு வடிவங்கள்',t`\begin{aligned}P&=(at^2,2at)\\E&=(a\cos t,b\sin t)\\H&=(a\sec t,b\tan t)\end{aligned}`,
 'For the displayed horizontal parabola, ellipse and hyperbola respectively. Use positive a and b. Exclude zeros of cosine for H.','முறையே இங்குள்ள கிடை அச்சுப் பரவளையம், நீள்வட்டம், அதிபரவளையம். a, b மிகை. H இல் கோசைன் பூச்சியமாகக் கூடாது.');
const cross='g12-ch6-cross-and-triple-products';
add(cross,'jacobi','Jacobi identity','ஜாகோபி முற்றொருமை',t`\begin{aligned}&\mathbf a\times(\mathbf b\times\mathbf c)\\+{}&\mathbf b\times(\mathbf c\times\mathbf a)\\+{}&\mathbf c\times(\mathbf a\times\mathbf b)=\mathbf0\end{aligned}`,
 'Cycle three vectors in space. Keep the inner cross product grouped.','வெளியில் மூன்று வெக்டர்களைச் சுழல் வரிசையில் எழுதுக. உள் குறுக்குப் பெருக்கலின் அடைப்புக்குறியை மாற்றாதீர்.','theorem');
add(cross,'lagrange','Lagrange identity','லாக்ராஞ்ச் முற்றொருமை',t`|\mathbf a\times\mathbf b|^2=|\mathbf a|^2|\mathbf b|^2-(\mathbf a\cdot\mathbf b)^2`,
 'In three dimensions this gives the square of the parallelogram area, even for parallel sides.','முப்பரிமாணத்தில் இது இணைகரத்தின் பரப்பளவின் வர்க்கம். இணை வெக்டர்களுக்கு மதிப்பு பூச்சியம்.','theorem');
add('g12-ch7-mean-value-theorem','rolle','Rolle’s theorem','ரோலின் தேற்றம்',t`f(a)=f(b)\implies f'(c)=0,\quad a<c<b`,
 'Require continuity on the closed interval and differentiability in its interior, with a less than b. At least one such c exists.','a என்பது b ஐ விடச் சிறியது. மூடிய இடைவெளியில் தொடர்ச்சியும் அதன் உட்பகுதியில் வகையிடத்தக்க தன்மையும் தேவை. இத்தகைய c குறைந்தது ஒன்று உண்டு.','theorem');
add('g12-ch7-series-and-indeterminate-forms','lhopital','L’Hôpital’s rule','லோபிதால் விதி',t`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}`,
 'For 0/0 or infinity over infinity, require differentiability near a except possibly at a, a nonzero denominator derivative there and existence of the limit on the right.','பூச்சியம் வகு பூச்சியம் அல்லது முடிவிலி வகு முடிவிலி வடிவங்களில் a நீங்கலாக அருகில் வகையிட இயல வேண்டும். பகுதியின் வகைக்கெழு பூச்சியமாகக் கூடாது. வலப்புற எல்லை இருக்க வேண்டும்.','rule');
add('g12-ch9-signed-area-and-definite-integral','bernoulli','Bernoulli’s formula','பெர்னூலியின் சூத்திரம்',t`\int u v_0\,dx=\sum_{j=0}^n(-1)^ju^{(j)}v_{j+1}+C`,
 'For a polynomial u of degree n and continuous v₀. Integrate successively so that the derivative of each next v is the preceding v.','u என்பது n படிப் பல்லுறுப்புக்கோவை, v₀ தொடர்ச்சியானது. ஒவ்வொரு அடுத்த v இன் வகைக்கெழுவும் முந்தைய v ஆகுமாறு தொடர்ந்து தொகையிடுக.');
add('g12-ch10-first-order-ode-methods','homogeneous','Homogeneous substitution','ஒருபடித்தான சமன்பாட்டில் பிரதியிடல்',t`y'=F(y/x),\quad y=vx\implies xv'=F(v)-v`,
 'Work where x is nonzero. Check constant v solutions before dividing by the difference.','x பூச்சியம் இல்லாத இடைவெளியைப் பயன்படுத்துக. வித்தியாசத்தால் வகுக்கும் முன் v மாறிலியாக உள்ள தீர்வுகளைச் சரிபார்க்கவும்.','rule');
add('g12-ch11-expectation-and-variance','density-mean','Mean from a density','அடர்த்தியிலிருந்து சராசரி',t`E[X]=\int_{-\infty}^{\infty}xf(x)\,dx`,
 'For a continuous random variable require a finite absolute first moment.','தொடர்நிலைச் சமவாய்ப்பு மாறிக்கு அதன் தனிமதிப்பின் எதிர்பார்ப்பு முடிவுற வேண்டும்.');
add('g12-ch12-truth-tables-and-equivalence','logic-table','Truth values','மெய்மை மதிப்புகள்',t`\begin{array}{cc|cccc}p&q&p\land q&p\lor q&p\to q&p\leftrightarrow q\\\hline1&1&1&1&1&1\\1&0&0&1&0&0\\0&1&0&1&1&0\\0&0&0&0&1&1\end{array}`,
 '1 means true and 0 means false. An implication fails only when its premise is true and its conclusion is false.','1 மெய், 0 பொய். முன்னுரை மெய்யாகவும் முடிவுரை பொய்யாகவும் இருக்கும்போது மட்டும் உட்கிடை பொய்.','table');

add('lab-0','matrix','Matrix and order','அணியும் அதன் வரிசையும்',t`A=[a_{ij}]_{m\times n},\quad 1\le i\le m,\ 1\le j\le n`,
 'A matrix arranges entries in a rectangle. Count rows first and columns second. A row of coefficients can represent one equation.','அணி என்பது உறுப்புகளின் செவ்வக அமைப்பு. முதலில் நிரைகளையும் அடுத்து நிரல்களையும் எண்ணுக. ஒரு நிரையில் ஒரு சமன்பாட்டின் கெழுக்களை எழுதலாம்.','definition');
add('lab-7','homogeneous-system','Homogeneous linear systems','ஒருபடித்தான நேரியச் சமன்பாட்டுத் தொகுப்பு',t`AX=0,\quad \rho(A)<n\iff\exists X\ne0:\ AX=0`,
 'For n unknowns over the reals, zero always solves the system. A free variable gives infinitely many solutions.','n மெய் மாறிகளுக்கு பூச்சியத் தீர்வு எப்போதும் உண்டு. கட்டற்ற மாறி இருந்தால் முடிவிலாத் தீர்வுகள் உண்டு.','theorem');
add('g12-ch6-vector-projection','vector','Displacement vector','இடப்பெயர்ச்சி வெக்டர்',t`\overrightarrow{AB}=\mathbf b-\mathbf a`,
 'Subtract the starting position from the ending position. A nonzero vector has magnitude and direction. The zero vector has no unique direction.','இறுதி நிலை வெக்டரிலிருந்து தொடக்க நிலை வெக்டரைக் கழிக்கவும். பூச்சியமற்ற வெக்டருக்கு எண்மதிப்பும் திசையும் உண்டு. பூச்சிய வெக்டருக்குத் தனித்த திசை இல்லை.','definition');
add('g12-ch12-binary-operations-and-modular-arithmetic','discrete','Discrete and continuous values','தனிநிலை மற்றும் தொடர்நிலை மதிப்புகள்',t`0,1,2,\ldots\qquad [0,1]`,
 'A count of objects takes separate whole-number values. A position on a unit segment can take any real value from zero to one.','பொருள்களின் எண்ணிக்கை தனித்த முழு எண் மதிப்புகளைக் கொள்ளும். ஓரலகு நீளக் கோட்டுத்துண்டில் நிலை பூச்சியம் முதல் ஒன்று வரையுள்ள எந்த மெய்யெண்ணாகவும் இருக்கலாம்.','definition');
add('complex-lab-8','unity','Roots of unity','ஒன்றின் படிமூலங்கள்',t`\begin{aligned}w_k&=\operatorname{cis}(2k\pi/n)\\ w_k^n&=1,\quad k=0,\ldots,n-1\end{aligned}`,
 'For a positive integer n these n points divide the unit circle equally. The first is 1. Taking k = n returns to 1.','மிகை முழு எண் n எனில் இந்த n புள்ளிகள் அலகு வட்டத்தைச் சமமாகப் பிரிக்கின்றன. முதல் புள்ளி 1. மீண்டும் k = n என வைத்தால் 1 கிடைக்கும்.');
const para='g9-ch4-section-4.3';
add(para,'opposite-sides','Opposite sides','எதிர்ப்பக்கங்கள்',t`AB=CD,\qquad BC=DA`,
 'Name the vertices of parallelogram ABCD in order. Opposite sides have equal lengths. Adjacent sides can differ.',
 'ABCD என்ற இணைகரத்தின் முனைகளை வரிசையாகக் குறிக்கவும். எதிர்ப்பக்கங்களின் நீளங்கள் சமம். அடுத்தடுத்த பக்கங்களின் நீளங்கள் வேறுபடலாம்.','theorem');
add(para,'diagonal','One diagonal','ஒரு மூலைவிட்டம்',t`\triangle ABC\cong\triangle CDA`,
 'In parallelogram ABCD, diagonal AC is common to the triangles. The parallel sides give two pairs of equal alternate interior angles.',
 'ABCD என்ற இணைகரத்தில் AC என்ற மூலைவிட்டம் இரு முக்கோணங்களுக்கும் பொதுவானது. இணைப்பக்கங்களால் இரு சோடி ஒன்றுவிட்ட உட்கோணங்கள் சமமாகின்றன.','theorem');
add(para,'opposite-angles','Opposite angles','எதிர்க்கோணங்கள்',t`\angle A=\angle C,\qquad \angle B=\angle D`,
 'In parallelogram ABCD, opposite angles are equal. Adjacent angles add to 180°.',
 'ABCD என்ற இணைகரத்தில் எதிர்க்கோணங்கள் சமம். அடுத்தடுத்த இரு கோணங்களின் கூடுதல் 180°.','theorem');
add(para,'midpoint','Intersection of the diagonals','மூலைவிட்டங்களின் வெட்டுப்புள்ளி',t`AO=OC,\qquad BO=OD`,
 'In parallelogram ABCD, AC and BD meet at O. Each diagonal bisects the other. This does not make their lengths equal.',
 'ABCD என்ற இணைகரத்தில் AC, BD ஆகியவை O இல் வெட்டுகின்றன. மூலைவிட்டங்கள் ஒன்றையொன்று இரு சமக்கூறிடும். அவற்றின் நீளங்கள் சமமாக இருக்க வேண்டியதில்லை.','theorem');
add(para,'equal-areas','Same base and parallels','ஒரே அடிப்பக்கமும் ஒரே சோடி இணைகோடுகளும்',t`A_1=A_2=bh`,
 'Parallelograms on the same base between the same parallels have equal area. Multiply the base length b by the perpendicular height h, even when the sloping sides differ.',
 'ஒரே அடிப்பக்கத்தின் மீது ஒரே சோடி இணைகோடுகளுக்கு இடையே உள்ள இணைகரங்களின் பரப்பளவுகள் சமம். சாய்வுப் பக்கங்கள் வேறுபட்டாலும் அடிப்பக்க நீளம் b ஐச் செங்குத்து உயரம் h ஆல் பெருக்குக.','theorem');
add('g10-ch2-gcd','subtract','Subtract and repeat','கழித்து மீண்டும் கணக்கிடுதல்',t`\gcd(a,b)=\gcd(a-b,b)`,
 'For positive integers a > b, every common divisor divides their difference. Adding b back shows the converse.',
 'a > b என்ற மிகை முழு எண்களின் ஒவ்வொரு பொது வகுத்தியும் அவற்றின் வித்தியாசத்தை வகுக்கும். மீண்டும் b ஐக் கூட்டினால் மறுதலையும் கிடைக்கும்.','theorem');
add('g10-ch2-primes','unique-product','Unique prime factorisation','பகாக் காரணிகளின் தனித்தன்மை',t`n=p_1p_2\cdots p_k,\quad k\ge 1`,
 'Every integer n greater than 1 has a unique list of prime factors up to order, counting repeated factors. A prime has just one factor in this list.',
 '1 ஐ விடப் பெரிய ஒவ்வொரு முழு எண்ணையும் பகா எண்களின் பெருக்கற்பலனாக ஒரே விதத்தில் எழுதலாம். வரிசை மட்டும் மாறலாம். மீண்டும் வரும் காரணிகளையும் எண்ணுக. ஒரு பகா எண்ணுக்குப் பட்டியலில் அந்த எண் மட்டுமே இருக்கும்.','theorem');
add('g10-ch2-congruence','combine','Combine congruences','மட்டு ஒருங்கிசைவுகளை இணைத்தல்',t`\begin{aligned}a+c&\equiv b+d\pmod m\\a-c&\equiv b-d\pmod m\\ac&\equiv bd\pmod m\end{aligned}`,
 'Use integers and one positive modulus m. If a and b have the same remainder, and c and d have the same remainder, you may add, subtract or multiply the pairs.',
 'முழு எண்களை ஒரே மிகை முழு எண் m ஆல் வகுக்கவும். a, b ஆகியவற்றின் மீதிகள் சமமாகவும் c, d ஆகியவற்றின் மீதிகள் சமமாகவும் இருந்தால் சோடிகளைக் கூட்டலாம், கழிக்கலாம் அல்லது பெருக்கலாம்.','theorem');
add('g10-ch2-congruence','shift','Add or multiply by the same integer','ஒரே முழு எண்ணைக் கூட்டுதல் அல்லது அதனால் பெருக்குதல்',t`\begin{aligned}a+c&\equiv b+c\pmod m\\ac&\equiv bc\pmod m\end{aligned}`,
 'If integers a and b are congruent modulo a positive integer m, these statements hold for any integer c. Cancellation needs a separate check.',
 'a, b என்ற முழு எண்கள் மட்டு m இல் ஒருங்கிசைவானவை என்க. m ஒரு மிகை முழு எண் எனில் எந்த முழு எண் c க்கும் இவை பொருந்தும். பொதுக் காரணியை நீக்கும் முன் அது செல்லுமா எனச் சரிபார்க்கவும்.','theorem');
const ops='g12-ch12-binary-operations-and-modular-arithmetic';
add(ops,'unique-unit','Uniqueness of the identity','சமனி உறுப்பின் தனித்தன்மை',t`e=e*f=f`,
 'If e and f are both two-sided identities for the same binary operation, evaluating their product in two ways shows they coincide.',
 'ஒரே இருமச் செயலிக்கு e, f இரண்டும் இருபுறச் சமனி உறுப்புகள் எனில் அவற்றின் பெருக்கற்பலனை இரு வழிகளில் காணும்போது அவை சமம் என அறியலாம்.','theorem');
add(ops,'unique-inverse','When is the inverse unique?','நேர்மாறு எப்போது தனித்தது?',t`\begin{aligned}b&=b*e=b*(a*c)\\&=(b*a)*c=e*c=c\end{aligned}`,
 'Assume an associative binary operation with two-sided identity e. If b and c are two-sided inverses of a, regrouping proves they are equal. Closure alone does not justify regrouping.',
 'இருமச் செயலிக்குச் சேர்ப்புப் பண்பும் இருபுறச் சமனி உறுப்பு e உம் உள்ளதாகக் கொள்க. a இன் இருபுற நேர்மாறுகள் b, c எனில் அடைப்புக்குறிகளை மாற்றி அவை சமம் எனக் காட்டலாம். அடைவுப் பண்பு மட்டும் இதற்குப் போதாது.','theorem');
module.exports=notes;
