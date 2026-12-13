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
add('real4','indices','Laws of indices','அடுக்குகளின் விதிகள்',t`\begin{aligned}a^ma^n&=a^{m+n}\\\dfrac{a^m}{a^n}&=a^{m-n}\\(a^m)^n&=a^{mn}\end{aligned}`,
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
 'Parallelograms on the same base between the same parallels have equal area. A rectangle on this base between these parallels also has area bh because its side perpendicular to the base is the same height h.',
 'ஒரே அடிப்பக்கத்தின் மீது ஒரே சோடி இணைகோடுகளுக்கு இடையே உள்ள இணைகரங்களின் பரப்பளவுகள் சமம். அதே அடிப்பக்கத்தில் அதே இணைகோடுகளுக்கு இடையே உள்ள செவ்வகத்திற்கும் செங்குத்து உயரம் h என்பதால் அதன் பரப்பும் bh.','theorem');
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
// Each entry is also included in the source and statement checks.
const stat='g9-stats-';
add(stat+'collection','interval','Class boundaries','வகுப்பு எல்லைகள்',t`x=\frac{L+U}{2},\qquad c=U-L`,
 'Use continuous classes. L and U are the lower and upper boundaries. Their midpoint x represents the class and c is its width.',
 'தொடர் வகுப்பின் கீழ் எல்லை L, மேல் எல்லை U. வகுப்பைக் குறிக்கும் நடுப்புள்ளி x. வகுப்பு இடைவெளியின் அளவு c.');
add(stat+'mean','step','Step-deviation mean','படிவிலக்க முறையில் கூட்டுச்சராசரி',t`d_i=\frac{x_i-A}{c},\quad \bar x=A+c\frac{\sum f_id_i}{\sum f_i}`,
 'For equal width c > 0, use midpoint xᵢ, frequency fᵢ and assumed mean A. The total frequency must be positive.',
 'சம அகலம் c > 0 எனில் வகுப்பு நடுப்புள்ளி xᵢ, நிகழ்வெண் fᵢ, உத்தேச சராசரி A ஆகியவற்றைப் பயன்படுத்துக. மொத்த நிகழ்வெண் நேர்மமாக இருக்க வேண்டும்.');
add(stat+'median','grouped','Median of grouped data','வகைப்படுத்தப்பட்ட தரவுகளின் இடைநிலை',t`M=L+c\frac{N/2-F}{f}`,
 'For N observations, use the first class whose cumulative frequency reaches or exceeds half the total. L is its lower boundary, c its width, f its positive frequency and F the cumulative count before it. Interpolate uniformly within the class.',
 'மொத்தம் N மதிப்புகள் எனில் குவிவு நிகழ்வெண் மொத்தத்தின் பாதியை அடையும் அல்லது தாண்டும் முதல் வகுப்பைத் தேர்க. அதன் கீழ் எல்லை L, அகலம் c, நேர்ம நிகழ்வெண் f. அதற்கு முன் உள்ள குவிவு நிகழ்வெண் F. வகுப்பினுள் சீரான பரவலைக் கொண்டு மதிப்பிடுக.');
add(stat+'mode','grouped','Mode of grouped data','வகைப்படுத்தப்பட்ட தரவுகளின் முகடு',t`Z=L+c\frac{f-f_1}{2f-f_1-f_2}`,
 'For equal class widths c, choose a unique interior peak with frequency f. L is its lower boundary. Use the frequencies immediately before and after it for f₁ and f₂. A flat peak needs separate treatment.',
 'வகுப்புகளின் அகலம் c சமமாக இருக்கட்டும். இருபுறமும் வகுப்புகள் உள்ள, ஒரே ஒரு மிக உயர்ந்த நிகழ்வெண் f கொண்ட வகுப்பின் கீழ் எல்லை L. முந்தைய, அடுத்த வகுப்புகளின் நிகழ்வெண்கள் முறையே f₁, f₂. உச்சியில் சம நிகழ்வெண்கள் இருந்தால் தனியே ஆராய்க.');
const geo='g9-ch4-section-4.';
add(geo+'3','triangle-area','Equal triangle areas','சம பரப்புள்ள முக்கோணங்கள்',t`[ABC]=[ABD]=\tfrac12 AB\cdot h`,
 'With the same base AB and C, D on a line parallel to AB, both altitudes have length h. The shapes may differ.',
 'ஒரே அடிப்பக்கம் AB. அதற்கு இணையான ஒரே கோட்டில் C, D இருப்பதால் இரு உயரங்களும் h. முக்கோணங்களின் வடிவம் வேறுபடலாம்.','theorem');
add(geo+'4','circumcircle','One circumcircle','ஒரே சுற்றுவட்டம்',t`OA=OB=OC`,
 'Three noncollinear points A, B, C determine exactly one circle. The perpendicular bisectors of AB and BC meet at its centre O.',
 'ஒரே கோட்டில் அமையாத A, B, C என்ற மூன்று புள்ளிகள் வழியே ஒரே ஒரு வட்டம் வரையலாம். AB, BC இன் செங்குத்து இருசமவெட்டிகள் சந்திக்கும் புள்ளி அதன் மையம் O.','theorem');
add(geo+'5','central','Equal chords and central angles','சம நாண்களும் மையக் கோணங்களும்',t`AB=CD\implies\angle AOB=\angle COD`,
 'For equal chords in one circle with centre O, compare the smaller central angles. The radii match in pairs. Diameters both give straight angles.',
 'O மையமுள்ள ஒரே வட்டத்தில் சம நாண்கள் மையத்தில் ஏற்படுத்தும் சிறிய கோணங்களை ஒப்பிடுக. ஆரங்கள் சமம். விட்டங்கள் ஒவ்வொன்றுக்கும் மையக் கோணம் 180°.','theorem');
add(geo+'5','distance','Distances to equal chords','சம நாண்களுக்கு மையத்திலிருந்து உள்ள தொலைவுகள்',t`OM=ON=\sqrt{r^2-(AB/2)^2}`,
 'For equal chords AB and CD of a circle with centre O and radius r, their midpoints M and N give the perpendicular distances from O.',
 'O மையமும் r ஆரமும் கொண்ட வட்டத்தில் AB, CD சம நாண்கள். அவற்றின் நடுப்புள்ளிகள் M, N எனில் மையத்திலிருந்து நாண்களுக்கான செங்குத்துத் தொலைவுகள் OM, ON சமம்.','theorem');
add(geo+'5','arc','Central and inscribed angles','மையத்திலும் வட்டத்தின் மீதும் அமையும் கோணங்கள்',t`m(\widehat{AB})=2\angle APB`,
 'Take the arc from A to B that excludes P on the circle. Its central angle is twice the angle at P. Use the reflex angle for a major arc. A diameter gives a right angle at P.',
 'வட்டத்தில் P இல்லாத AB வில்லைத் தேர்க. அவ்வில் மையத்தில் ஏற்படுத்தும் கோணம் P இல் ஏற்படுத்தும் கோணத்தின் இருமடங்கு. பெருவில்லுக்கு 180° ஐ விடப் பெரிய மையக் கோணத்தை எடுக்கவும். AB விட்டமெனில் P இல் செங்கோணம் கிடைக்கும்.','theorem');
add(geo+'5','segment','Same segment','ஒரே வட்டத்துண்டு',t`\angle APB=\angle AQB`,
 'Let P and Q lie on the same open arc between A and B. Both angles intercept the other arc.',
 'A, B நீங்கலாக ஒரே AB வில்லில் P, Q இருக்கட்டும். இரு கோணங்களும் மற்ற வில்லால் தாங்கப்படுகின்றன.','theorem');
add(geo+'6','outside','Exterior angle','வெளிக்கோணம்',t`\angle DCE=\angle DAB`,
 'Take cyclic ABCD in order and extend BC past C to E. The exterior angle at C equals the opposite interior angle at A.',
 'வட்ட நாற்கரத்தின் வரிசையான உச்சிகள் A, B, C, D. BC ஐ C வழியே E வரை நீட்டுக. C இன் வெளிக்கோணம் எதிரேயுள்ள A இன் உட்கோணத்துக்குச் சமம்.','theorem');
add('g10-ch2-special','odds','Sum of odd numbers','ஒற்றை எண்களின் கூடுதல்',t`\sum_{k=1}^n(2k-1)=n^2`,
 'Start at one and take n consecutive positive odd numbers. Each new odd number is the difference of successive squares.',
 'ஒன்றிலிருந்து தொடங்கி வரிசையாக n நேர்ம ஒற்றை எண்களை எடுக்கவும். ஒவ்வொரு எண்ணும் அடுத்தடுத்த இரு முழு எண்களின் வர்க்கங்களின் வித்தியாசம்.');
const kinds='g10-ch3-matrix-types';
add(kinds,'vectors','Row and column matrices','நிரை அணியும் நிரல் அணியும்',t`\begin{pmatrix}2&5\end{pmatrix},\quad\begin{pmatrix}2\\5\end{pmatrix}`,
 'A row matrix has just one row. A column matrix has just one column. A matrix with one entry is both.',
 'நிரை அணியில் ஒரே ஒரு நிரையும் நிரல் அணியில் ஒரே ஒரு நிரலும் இருக்கும். ஒரே ஓர் உறுப்பு கொண்ட அணி இரு வகையிலும் அடங்கும்.','definition');
add(kinds,'square','Square and zero matrices','சதுர அணியும் பூச்சிய அணியும்',t`\begin{pmatrix}2&5\\1&0\end{pmatrix},\quad\begin{pmatrix}0&0&0\\0&0&0\end{pmatrix}`,
 'A square matrix has as many rows as columns. Every entry of a zero matrix is zero, whatever its shape.',
 'சதுர அணியில் நிரைகளின் எண்ணிக்கையும் நிரல்களின் எண்ணிக்கையும் சமம். எந்த வரிசையிலும் எல்லா உறுப்புகளும் பூச்சியம் எனில் அது பூச்சிய அணி.','definition');
add(kinds,'diagonal','Diagonal and scalar matrices','மூலைவிட்ட அணியும் திசையிலி அணியும்',t`\begin{pmatrix}a&0\\0&b\end{pmatrix},\quad kI_2=\begin{pmatrix}k&0\\0&k\end{pmatrix}`,
 'A diagonal matrix is square with zeros off the main diagonal. If all diagonal entries are equal it is scalar. If all are one it is the identity.',
 'சதுர அணியில் முதன்மை மூலைவிட்டத்திற்கு வெளியே எல்லா உறுப்புகளும் பூச்சியம் எனில் அது மூலைவிட்ட அணி. மூலைவிட்ட உறுப்புகளும் ஒன்றுக்கொன்று சமம் எனில் திசையிலி அணி. அவை அனைத்தும் ஒன்று எனில் சமனி அணி.','definition');
add(kinds,'triangular','Triangular matrices','முக்கோண அணிகள்',t`L=\begin{pmatrix}a&0\\b&c\end{pmatrix},\quad U=\begin{pmatrix}a&b\\0&c\end{pmatrix}`,
 'A lower triangular square matrix L has zeros above the main diagonal. An upper triangular matrix U has zeros below it. A diagonal matrix satisfies both tests.',
 'கீழ் முக்கோணச் சதுர அணி L இல் முதன்மை மூலைவிட்டத்திற்கு மேலேயும் மேல் முக்கோண அணி U இல் அதற்குக் கீழேயும் எல்லா உறுப்புகளும் பூச்சியம். மூலைவிட்ட அணி இரண்டு வகையிலும் அடங்கும்.','definition');
add(kinds,'equal','Matrix equality','அணிகளின் சமத்தன்மை',t`A=B\iff a_{ij}=b_{ij}\quad(\forall i,j)`,
 'First require the same order. Then compare entries at every corresponding position, including zeros.',
 'முதலில் அணிகளின் வரிசை சமமாக இருக்க வேண்டும். அடுத்து பூச்சியங்கள் உட்பட ஒத்த இடங்களில் உள்ள எல்லா உறுப்புகளையும் ஒப்பிடுக.','definition');
add('g10-ch3-matrix-ops','scale','Entrywise operations','உறுப்பு வாரியான செயல்கள்',t`\begin{aligned}(A\pm B)_{ij}&=a_{ij}\pm b_{ij}\\(kA)_{ij}&=k a_{ij}\end{aligned}`,
 'Add or subtract matrices of the same order. Scaling multiplies every entry by the same number k. Taking k equal to negative one gives the additive inverse.',
 'ஒரே வரிசையுள்ள அணிகளைக் கூட்டலாம் அல்லது கழிக்கலாம். திசையிலி k ஆல் ஒவ்வோர் உறுப்பையும் பெருக்குக. k இன் மதிப்பு −1 எனில் கூட்டல் நேர்மாறு கிடைக்கும்.','rule');
add('g10-ch7-solids-and-units','box','Cuboid and cube','கனச்செவ்வகமும் கனசதுரமும்',t`\begin{aligned}S_l&=2h(l+b),& S&=2(lb+bh+hl)\\V&=lbh,& V_{a}&=a^3\\S_{l,a}&=4a^2,& S_a&=6a^2\end{aligned}`,
 'With length l, breadth b and height h, the lateral area omits the two bases. For a cube take every edge equal to a. Use square units for areas and cubic units for volume.',
 'நீளம் l, அகலம் b, உயரம் h. இரு அடிப்பரப்புகளையும் நீக்கினால் பக்கப் பரப்பளவு கிடைக்கும். கனசதுரத்தில் எல்லா விளிம்புகளின் நீளமும் a. பரப்பளவுக்குச் சதுர அலகும் கனஅளவுக்குக் கன அலகும் பயன்படுத்துக.');
add('g10-ch7-sphere-hemisphere-surface','shell','Hollow sphere','உள்ளீடற்ற கோளம்',t`S=4\pi(R^2+r^2),\qquad 0<r<R`,
 'R is the outside radius and r the inside radius of a spherical shell. Count both surfaces for the total. For outside paint, count only the outer sphere.',
 'கோள ஓட்டின் வெளி ஆரம் R, உள் ஆரம் r. மொத்தப் பரப்பளவுக்கு இரு பரப்புகளையும் சேர்க்கவும். வெளிப்புறப் பூச்சுக்கு வெளிப்பரப்பை மட்டும் எடுக்கவும்.');
add('g10-ch8-standard-deviation','initial','First n natural numbers','முதல் n இயல் எண்கள்',t`\sigma=\sqrt{\frac{n^2-1}{12}}`,
 'Use the population standard deviation of 1 through n, each counted once. For n equal to one the spread is zero.',
 '1 முதல் n வரை ஒவ்வோர் எண்ணையும் ஒருமுறை எடுத்துக் கொண்டு மொத்தத் தரவின் திட்டவிலக்கத்தைக் காண்க. ஒரே ஒரு மதிப்பு இருந்தால் திட்டவிலக்கம் பூச்சியம்.');
add('g10-ch8-probability','bounds','Sure and impossible events','உறுதியான நிகழ்ச்சியும் இயலாத நிகழ்ச்சியும்',t`P(S)=1,\qquad P(\varnothing)=0`,
 'Every outcome is in the sample space S. No outcome belongs to the empty event.',
 'கூறுவெளி S இல் எல்லா விளைவுகளும் உள்ளன. வெற்று நிகழ்ச்சியில் எந்த விளைவும் இல்லை.','rule');
add(ops,'boolean','Boolean matrix','பூலியன் அணி',t`a_{ij}\in\{0,1\}\quad(\forall i,j)`,
 'Every entry must be zero or one. Rectangular matrices are allowed. Ordinary addition can take entries outside this set.',
 'ஒவ்வோர் உறுப்பும் பூச்சியம் அல்லது ஒன்று ஆக வேண்டும். செவ்வக அணியும் அமையும். சாதாரணக் கூட்டலில் இக்கணத்திற்கு வெளியே மதிப்பு வரலாம்.','definition');
add(ops,'remainder','Least nonnegative remainder','மிகச் சிறிய குறையற்ற மீதி',t`a=mq+r,\qquad 0\le r<m`,
 'In this chapter use integer modulus m greater than one. For each integer a there is exactly one such remainder r with integer quotient q. Congruent integers can differ by any integer multiple of m.',
 'இப்பாடத்தில் ஒன்றை விடப் பெரிய முழு எண் m ஐ மட்டு என எடுத்துக்கொள்க. ஒவ்வொரு முழு எண் a க்கும் முழு எண் ஈவு q உடன் இத்தகைய மீதி r ஒன்றே உண்டு. ஒருங்கிசைவு பெற்ற முழு எண்களின் வித்தியாசம் m இன் முழு எண் மடங்காகும்.','rule');
const logic='g12-ch12-truth-tables-and-equivalence';
add(logic,'classify','Reading the final column','இறுதி நிரலைப் படித்தல்',t`p\lor\neg p\equiv T,\qquad p\land\neg p\equiv F`,
 'All true gives a tautology, all false a contradiction. Both values in the column give a contingency. Two statements are equivalent when their columns match in every row.',
 'அனைத்து வரிகளிலும் மெய் எனில் மெய்ம்மை, அனைத்திலும் பொய் எனில் முரண்பாடு. இரு மதிப்புகளும் வந்தால் கூற்றின் மெய்மதிப்பு சூழலைச் சாரும். ஒவ்வொரு வரியிலும் மெய்மதிப்புகள் ஒன்றாக இருந்தால் இரு கூற்றுகளும் சமானமானவை.','definition');
add(logic,'repeat','Repetition and double negation','மீளச் செய்தலும் இரட்டை மறுப்பும்',t`p\lor p\equiv p,\quad p\land p\equiv p,\quad\neg\neg p\equiv p`,
 'Repeating a proposition under OR or AND preserves its value. Negating twice also restores it.',
 'ஒரு கூற்றை அதனுடனேயே அல்லது, மற்றும் ஆகிய இணைப்புகளில் சேர்த்தாலும் அதன் மதிப்பு மாறாது. இருமுறை மறுத்தாலும் அதே மதிப்பு கிடைக்கும்.','rule');
add(logic,'constants','True and false','மெய்யும் பொய்யும்',t`\begin{aligned}p\land T&\equiv p,&p\lor F&\equiv p\\p\land F&\equiv F,&p\lor T&\equiv T\\\neg T&\equiv F,&\neg F&\equiv T\end{aligned}`,
 'One false input forces AND to be false. One true input forces inclusive OR to be true.',
 'மற்றும் இணைப்பில் ஒரு கூற்று பொய்யானாலும் முடிவு பொய். அல்லது இணைப்பில் ஒரு கூற்று மெய்யானாலும் முடிவு மெய்.','rule');
add(logic,'grouping','Order and grouping','வரிசையும் தொகுத்தலும்',t`\begin{aligned}p\land q&\equiv q\land p\\p\lor q&\equiv q\lor p\\(p\land q)\land r&\equiv p\land(q\land r)\\(p\lor q)\lor r&\equiv p\lor(q\lor r)\end{aligned}`,
 'With just AND, every input must be true. With just inclusive OR, one true input suffices. Order and grouping do not affect these tests.',
 'மற்றும் மட்டும் இருந்தால் அனைத்தும் மெய்யாக வேண்டும். அல்லது மட்டும் இருந்தால் ஒன்று மெய்யானாலே போதும். வரிசை அல்லது தொகுப்பை மாற்றினாலும் முடிவு மாறாது.','rule');
add(logic,'distribution','Distribution','பங்கீட்டு விதிகள்',t`\begin{aligned}p\land(q\lor r)&\equiv(p\land q)\lor(p\land r)\\p\lor(q\land r)&\equiv(p\lor q)\land(p\lor r)\end{aligned}`,
 'Apply the outside connective to each term inside the parentheses. The original inside connective links the two results.',
 'அடைப்புக்குறிக்கு வெளியே உள்ள இணைப்பை உள்ளே உள்ள ஒவ்வொரு கூற்றுக்கும் பயன்படுத்துக. கிடைக்கும் இரண்டையும் முதலில் உள்ளே இருந்த இணைப்பால் சேர்க்கவும்.','rule');
add(logic,'absorption','Absorption','ஈர்ப்பு விதிகள்',t`p\lor(p\land q)\equiv p,\quad p\land(p\lor q)\equiv p`,
 'Test both values of p. In each expression, changing q alone cannot change the result.',
 'p இன் இரு மெய்மதிப்புகளையும் சோதிக்கவும். இரு கோவைகளிலும் q ஐ மட்டும் மாற்றினால் முடிவு மாறாது.','rule');
module.exports=notes;
