'use strict';

window.PrismFusion = (() => {
  const pair = (en, ta) => ({en, ta});
  const lessons = [];
  function add(id, chapter, section, title, opening, rules, reason, example, exam, check, answer) {
    const route = id.startsWith('complex-lab-') ? id : 'concept/' + id;
    lessons.push({id, route, chapter, sections: [section], title, opening, rules, reason, example, exam, check, answer});
  }
  const tex = String.raw;

  add('complex-lab-0', 2, '2.1', pair('Powers of i', 'i-ன் அடுக்குகள்'),
    pair('What number can have square −1? We extend the real numbers by introducing the imaginary unit i, defined by that square.',
      'எந்த எண்ணின் வர்க்கம் −1 ஆகும்? அந்த வர்க்கத்தைக் கொண்ட கற்பனை அலகு i-ஐ அறிமுகப்படுத்தி மெய்யெண்களை விரிவுபடுத்துகிறோம்.'),
    [tex`i^2=-1,\quad i^3=-i,\quad i^4=1`],
    pair(tex`Multiply «i^2» by «i» to get «-i». Multiply once more to get «-i^2=1». Every further block of four factors contributes 1. For negative powers use the reciprocal. Four consecutive powers sum to zero because 1 cancels −1 and i cancels −i.`,
      tex`«i^2»-ஐ «i»-ஆல் பெருக்கினால் «-i». மீண்டும் பெருக்கினால் «-i^2=1». அடுத்த ஒவ்வொரு நான்கு காரணிகளின் பெருக்கலும் 1. குறை அடுக்குகளுக்குத் தலைகீழியைப் பயன்படுத்துக. தொடர்ச்சியான நான்கு அடுக்குகளின் கூடுதல் பூச்சியம். ஏனெனில் 1 உடன் −1, i உடன் −i ஒன்றையொன்று நீக்குகின்றன.`),
    pair(tex`Find «i^{23}». Group 20 factors into five blocks of four. The three remaining factors give «i^3=-i». Check by multiplying this answer by «i» to obtain «i^{24}=1».`,
      tex`«i^{23}»-ஐக் காண்க. 20 காரணிகளை நான்கு நான்காக ஐந்து குழுக்களாகப் பிரிக்கவும். மீதமுள்ள மூன்று காரணிகளால் «i^3=-i». விடையை «i»-ஆல் பெருக்கினால் «i^{24}=1» கிடைப்பதைச் சரிபார்க்கவும்.`),
    pair('For a nonnegative integer exponent, divide the exponent by four. Use the remainder as the new exponent.', 'குறைவற்ற முழு எண் அடுக்கை நான்கால் வகுக்கவும். மீதியையே புதிய அடுக்காகப் பயன்படுத்தவும்.'),
    pair(tex`Find «i^{30}».`, tex`«i^{30}»-ஐக் காண்க.`),
    pair(tex`The remainder is two, so «i^{30}=i^2=-1».`, tex`மீதி இரண்டு. எனவே «i^{30}=i^2=-1».`));

  add('g12-ch2-non-real-quadratics', 2, '2.1', pair('When a quadratic has non-real roots', 'இருபடிச் சமன்பாட்டின் மெய்யற்ற மூலங்கள்'),
    pair('A real graph can stay above the horizontal axis even when its quadratic has two roots in the complex plane.',
      'மெய் வரைபடம் கிடை அச்சுக்கு மேலேயே இருந்தாலும் அதன் இருபடிக்குக் கலப்புத் தளத்தில் இரண்டு மூலங்கள் இருக்கலாம்.'),
    [tex`x^2+bx+c=0\implies (x+\tfrac b2)^2=\tfrac{b^2}{4}-c`],
    pair(tex`Complete the square by adding the square of half the linear coefficient to both sides. When the right side is a negative real number «-d», with «d>0», its two square roots are «\pm i\sqrt d» because «i^2=-1».`,
      tex`நேரியல் கெழுவின் பாதியின் வர்க்கத்தை இருபுறமும் கூட்டி முழு வர்க்கமாக்குக. வலப்பக்கம் «d>0» உடைய «-d» என்ற குறை மெய்யெண் எனில் அதன் வர்க்க மூலங்கள் «\pm i\sqrt d». ஏனெனில் «i^2=-1».`),
    pair(tex`Solve «x^2+6x+13=0». Complete the square to get «(x+3)^2=-4». Thus «x=-3\pm2i». Substitution into the squared form gives «(\pm2i)^2=-4» for both roots.`,
      tex`«x^2+6x+13=0»-ஐத் தீர்க்கவும். முழு வர்க்கமாக்கினால் «(x+3)^2=-4». எனவே «x=-3\pm2i». வர்க்க வடிவத்தில் பதிலிட்டால் இரு மூலங்களுக்கும் «(\pm2i)^2=-4».`),
    pair('Keep both signs when taking square roots. On the real graph only real solutions appear as intercepts.',
      'வர்க்க மூலம் எடுக்கும்போது இரு குறிகளையும் எழுதுக. மெய் வரைபடத்தில் மெய்த் தீர்வுகள் மட்டுமே அச்சு வெட்டுகளாக அமையும்.'),
    pair(tex`Where are the roots of «x^2+49=0» in the complex plane?`, tex`«x^2+49=0»-ன் மூலங்கள் கலப்புத் தளத்தில் எங்கு உள்ளன?`),
    pair(tex`«7i» and «-7i». Both lie on the imaginary axis, seven units from the origin.`,
      tex`«7i», «-7i». இரண்டும் கற்பனை அச்சில் ஆதியிலிருந்து ஏழு அலகுத் தொலைவில் உள்ளன.`));

  add('complex-lab-1', 2, '2.2', pair('Coordinates and vector addition', 'ஆயங்களும் வெக்டர் கூட்டலும்'),
    pair('Read a complex number as two real coordinates. Its real part is horizontal and its imaginary part is vertical.',
      'கலப்பெண்ணை இரண்டு மெய் ஆயங்களாகப் படிக்கலாம். மெய்ப்பகுதி கிடை ஆயம், கற்பனைப் பகுதி செங்குத்து ஆயம்.'),
    [tex`z=x+iy\longleftrightarrow (x,y)`, tex`(x+iy)\pm(u+iv)=(x\pm u)+i(y\pm v)`],
    pair(tex`Here «x,y,u,v» are real. Equality requires both coordinates to match. Adding a second number moves the first point by the second number's horizontal and vertical displacements. Subtraction reverses those displacements.`,
      tex`இங்கு «x,y,u,v» மெய்யெண்கள். சமத்திற்கு இரு ஆயங்களும் பொருந்த வேண்டும். இரண்டாவது எண்ணைக் கூட்டினால் அதன் கிடை மற்றும் செங்குத்து நகர்வுகள் முதல் புள்ளியில் சேர்கின்றன. கழிக்கும்போது அந்த நகர்வுகள் எதிர்த்திசையில் அமைகின்றன.`),
    pair(tex`Add «-2+3i» and «4-i». Move four units right and one down from «(-2,3)». The result is «2+2i». Subtract «4-i» to recover «-2+3i».`,
      tex`«-2+3i», «4-i» ஆகியவற்றைக் கூட்டுக. «(-2,3)»-இலிருந்து நான்கு அலகு வலமும் ஓரலகு கீழும் நகர்ந்தால் «2+2i». இதிலிருந்து «4-i»-ஐக் கழித்தால் «-2+3i» மீண்டும் கிடைக்கும்.`),
    pair(tex`When asked for the imaginary part of «x+iy», write the real coefficient «y».`, tex`«x+iy»-ன் கற்பனைப் பகுதி கேட்டால் மெய்க் கெழு «y»-ஐ எழுதுக.`),
    pair(tex`Where does «3-2i» lie?`, tex`«3-2i» எந்தக் கால்பகுதியில் அமையும்?`),
    pair(tex`At «(3,-2)» in quadrant IV. The negative imaginary part places it below the real axis.`, tex`«(3,-2)» நான்காம் கால்பகுதியில் உள்ளது. கற்பனைப் பகுதி குறை என்பதால் மெய் அச்சுக்குக் கீழே அமையும்.`));

  add('complex-lab-2', 2, '2.3', pair('Complex arithmetic and identities', 'கலப்பெண் செயல்களும் சமனி உறுப்புகளும்'),
    pair('Distribute products as in real algebra, then simplify each pair of imaginary units.',
      'மெய்யெண் இயற்கணிதத்தைப் போலப் பெருக்கலைப் பகிர்ந்து, ஒவ்வொரு கற்பனை அலகுச் சோடியையும் சுருக்குக.'),
    [tex`(a+bi)(c+di)=(ac-bd)+(ad+bc)i`],
    pair(tex`The last real term is «-bd» because «bi\cdot di=bd i^2». Sums and products stay in the complex numbers and follow the commutative, associative and distributive laws. Adding 0 or multiplying by 1 leaves a number unchanged.`,
      tex`«bi\cdot di=bd i^2» என்பதால் மெய்ப்பகுதியின் இறுதி உறுப்பு «-bd». கூட்டலும் பெருக்கலும் கலப்பெண்களிலேயே முடியும். பரிமாற்று, சேர்ப்பு, பங்கீட்டுப் பண்புகள் பொருந்தும். 0-ஐக் கூட்டினாலும் 1-ஆல் பெருக்கினாலும் எண் மாறாது.`),
    pair(tex`Multiply «(2-3i)(1+2i)». The real part is «2-(-6)=8». The mixed terms sum to «i». Check by expanding in the opposite order to get «8+i» again.`,
      tex`«(2-3i)(1+2i)»-ஐப் பெருக்குக. மெய்ப்பகுதி «2-(-6)=8». கலப்பு உறுப்புகளின் கூடுதல் «i». வரிசையை மாற்றி விரித்தாலும் «8+i» கிடைக்கும்.`),
    pair(tex`The additive inverse of «z» is «-z». The multiplicative inverse satisfies «zz^{-1}=1» and exists only for «z\ne0».`,
      tex`«z»-ன் கூட்டல் நேர்மாறு «-z». பெருக்கல் நேர்மாறு «zz^{-1}=1»-ஐ நிறைவு செய்யும். அது «z\ne0» எனில் மட்டுமே உண்டு.`),
    pair(tex`Evaluate «(1-i)^2».`, tex`«(1-i)^2»-ன் மதிப்பைக் காண்க.`),
    pair(tex`«1-2i+i^2=-2i». The two real terms cancel.`, tex`«1-2i+i^2=-2i». இரண்டு மெய் உறுப்புகளும் ஒன்றையொன்று நீக்குகின்றன.`));

  add('complex-lab-3', 2, '2.4', pair('Conjugates and division', 'இணைக் கலப்பெண்களும் வகுத்தலும்'),
    pair('Reflect a point across the real axis. The horizontal coordinate stays fixed and the vertical coordinate changes sign.',
      'மெய் அச்சைப் பொறுத்துப் புள்ளியைப் பிரதிபலிக்கவும். கிடை ஆயம் மாறாது. செங்குத்து ஆயத்தின் குறி மாறும்.'),
    [tex`z=a+bi,\quad \bar z=a-bi`, tex`z\bar z=a^2+b^2`, tex`\dfrac{w}{z}=\dfrac{w\bar z}{z\bar z}\quad(z\ne0)`],
    pair(tex`The mixed terms cancel in «(a+bi)(a-bi)». For nonzero «z», the denominator becomes a positive real number. Adding a number and its conjugate gives twice the real part. Subtracting them gives «2bi».`,
      tex`«(a+bi)(a-bi)»-இல் கலப்பு உறுப்புகள் நீங்கும். «z» பூச்சியமற்றது எனில் பகுதி மிகை மெய்யெண்ணாகும். எண்ணையும் அதன் இணையின் மதிப்பையும் கூட்டினால் மெய்ப்பகுதியின் இருமடங்கு. கழித்தால் «2bi».`),
    pair(tex`Divide «1+3i» by «2-i». Multiply numerator and denominator by «2+i». The numerator becomes «-1+7i» and the denominator 5. Check by multiplying «\dfrac{-1+7i}{5}» by «2-i» to recover «1+3i».`,
      tex`«1+3i»-ஐ «2-i»-ஆல் வகுக்கவும். தொகுதியையும் பகுதியையும் «2+i»-ஆல் பெருக்குக. தொகுதி «-1+7i», பகுதி 5. «\dfrac{-1+7i}{5}»-ஐ «2-i»-ஆல் பெருக்கி «1+3i» கிடைப்பதைச் சரிபார்க்கவும்.`),
    pair('Write the nonzero-divisor condition before simplifying. Change only the sign of the imaginary term when taking a conjugate.', 'சுருக்கும் முன் வகுக்கும் எண் பூச்சியமற்றது என்று குறிப்பிடுக. இணை காணும்போது கற்பனை உறுப்பின் குறியை மட்டும் மாற்றுக.'),
    pair(tex`Find «\overline{-3+2i}».`, tex`«\overline{-3+2i}»-ஐக் காண்க.`),
    pair(tex`«-3-2i». Both points have real part −3.`, tex`«-3-2i». இரு புள்ளிகளின் மெய்ப்பகுதியும் −3.`));

  add('complex-lab-4', 2, '2.5.1', pair('Modulus and triangle bounds', 'மட்டு மதிப்பும் முக்கோண வரம்புகளும்'),
    pair('The modulus measures distance from the origin. Its value depends on both coordinates and is never negative.',
      'மட்டு மதிப்பு ஆதியிலிருந்து உள்ள தொலைவு. இரு ஆயங்களையும் சார்ந்த இது குறை எண்ணாக இருப்பதில்லை.'),
    [tex`|a+bi|=\sqrt{a^2+b^2}`, tex`\big||z|-|w|\big|\le |z+w|\le |z|+|w|`],
    pair(tex`Pythagoras gives the distance formula. Two displacement lengths added give an upper bound for their net displacement. Apply that same upper bound to «z=(z+w)-w» and then interchange «z,w» to get the lower bound. Also «|zw|=|z||w|», as follows by squaring and using conjugates.`,
      tex`பித்தகோரஸ் தேற்றம் தொலைவுச் சூத்திரத்தைத் தருகிறது. இரு நகர்வுகளின் நீளங்களின் கூடுதல் நிகர நகர்விற்கு மேல் வரம்பு. அதே வரம்பை «z=(z+w)-w»-க்குப் பயன்படுத்தி, பிறகு «z,w»-ஐ இடமாற்றினால் கீழ் வரம்பு கிடைக்கும். இணைக் கலப்பெண்கள் மூலம் வர்க்கத்தைக் கணக்கிட்டால் «|zw|=|z||w|» கிடைக்கும்.`),
    pair(tex`For «z=5i» and «w=12», the bounds give «7\le|z+w|\le17». Direct calculation gives «\sqrt{144+25}=13», which lies in that interval.`,
      tex`«z=5i», «w=12» எனில் «7\le|z+w|\le17». நேரடியாகக் கணக்கிட்டால் «\sqrt{144+25}=13». அது அந்த இடைவெளிக்குள் உள்ளது.`),
    pair(tex`Use «|z-w|» for the distance between two points. Leave the radical exact when it cannot be simplified.`,
      tex`இரு புள்ளிகளுக்கு இடையிலான தொலைவிற்கு «|z-w|»-ஐப் பயன்படுத்துக. மூலத்தைச் சுருக்க இயலாவிட்டால் அதன் துல்லிய வடிவத்திலேயே எழுதுக.`),
    pair(tex`Can «|z+w|» be 1 when «|z|=7» and «|w|=4»?`, tex`«|z|=7», «|w|=4» எனில் «|z+w|» என்பது 1 ஆக முடியுமா?`),
    pair('No. The smallest possible distance is 3, achieved in opposite directions.', 'முடியாது. எதிர்த்திசைகளில் அமையும்போது கிடைக்கும் 3-தான் மிகக் குறைந்த தொலைவு.'));

  add('g12-ch2-square-roots', 2, '2.5.2', pair('Square roots of a complex number', 'கலப்பெண்ணின் வர்க்க மூலங்கள்'),
    pair('Squaring a complex number gives two real equations. Use them to find both coordinates of a square root.',
      'கலப்பெண்ணை வர்க்கப்படுத்தினால் இரண்டு மெய் சமன்பாடுகள் கிடைக்கும். அவற்றைக் கொண்டு வர்க்க மூலத்தின் இரு ஆயங்களையும் காணலாம்.'),
    [tex`(u+iv)^2=a+bi\implies u^2-v^2=a`, tex`2uv=b,\quad u^2+v^2=|a+bi|`],
    pair('The last equation comes from taking moduli. Add and subtract the first and last equations to find the two squares. Choose signs using the product equation. When the imaginary part is zero, one coordinate must vanish.',
      'மட்டு மதிப்புகளை எடுத்தால் கடைசி சமன்பாடு கிடைக்கும். முதல் மற்றும் கடைசி சமன்பாடுகளைக் கூட்டியும் கழித்தும் இரு வர்க்கங்களைக் காண்க. பெருக்கல் சமன்பாட்டிலிருந்து குறிகளைத் தேர்ந்தெடுக்கவும். கற்பனைப் பகுதி பூச்சியம் எனில் ஓர் ஆயம் பூச்சியமாக வேண்டும்.'),
    pair(tex`Find the square roots of «-5+12i». Its modulus is 13, so «u^2=4» and «v^2=9». The positive product requires the same signs. The roots are «\pm(2+3i)». Squaring either gives «4-9+12i».`,
      tex`«-5+12i»-ன் வர்க்க மூலங்களைக் காண்க. மட்டு மதிப்பு 13 என்பதால் «u^2=4», «v^2=9». பெருக்கல் மிகை என்பதால் ஒரே குறி வேண்டும். மூலங்கள் «\pm(2+3i)». எதனை வர்க்கப்படுத்தினாலும் «4-9+12i» கிடைக்கும்.`),
    pair('Show the pair of roots for a nonzero input. Zero has only one distinct square root.', 'பூச்சியமற்ற எண்ணுக்கு இரு மூலங்களையும் எழுதுக. பூச்சியத்திற்கு ஒரே தனித்த வர்க்க மூலம் உண்டு.'),
    pair(tex`Find the square roots of «-16».`, tex`«-16»-ன் வர்க்க மூலங்களைக் காண்க.`),
    pair(tex`«4i» and «-4i». Their squares both equal «-16».`, tex`«4i», «-4i». இரண்டின் வர்க்கமும் «-16».`));

  add('complex-lab-5', 2, '2.6', pair('Distance and loci', 'தொலைவும் நியமப்பாதையும்'),
    pair('A locus is the set of all points that meet a condition. Translate a modulus into a distance before deciding what the locus looks like.',
      'ஒரு நிபந்தனையை நிறைவு செய்யும் அனைத்துப் புள்ளிகளின் தொகுப்பே நியமப்பாதை. அதன் வடிவத்தை அறிய முதலில் மட்டு மதிப்பைத் தொலைவாகப் படிக்கவும்.'),
    [tex`|z-(a+ib)|^2=(x-a)^2+(y-b)^2`, tex`|z-z_0|=r\quad(r>0)`],
    pair(tex`Here «z=x+iy» and «z_0=a+ib». The second condition describes a circle of radius «r» centred at «z_0». A strict inequality selects the interior or exterior, while equality of distances from two distinct points selects their perpendicular bisector.`,
      tex`இங்கு «z=x+iy», «z_0=a+ib». இரண்டாம் நிபந்தனை «z_0»-ஐ மையமாகவும் «r»-ஐ ஆரமாகவும் கொண்ட வட்டம். கண்டிப்பான சமனிலி உட்பகுதியையோ வெளிப்பகுதியையோ குறிக்கும். வெவ்வேறு இரு புள்ளிகளிலிருந்து சமதொலைவில் இருப்பவை அவற்றின் செங்குத்து இருசமவெட்டியில் அமையும்.`),
    pair(tex`Describe «|z-(2-i)|=3». Its centre is «(2,-1)» and its radius is 3. The point «(5,-1)» is on it because its displacement from the centre is «(3,0)».`,
      tex`«|z-(2-i)|=3»-ன் நியமப்பாதையைக் கூறுக. மையம் «(2,-1)», ஆரம் 3. மையத்திலிருந்து «(5,-1)»-ன் இடப்பெயர்ச்சி «(3,0)» என்பதால் அது வட்டத்தில் உள்ளது.`),
    pair('Read the centre from the whole expression being subtracted. A zero radius gives a single point.', 'கழிக்கப்படும் முழுக் கோவையிலிருந்து மையத்தைப் படிக்கவும். ஆரம் பூச்சியம் என்றால் ஒரே புள்ளி.'),
    pair(tex`Does the centre belong to «|z-(2-i)|<3»?`, tex`«|z-(2-i)|<3»-இல் மையம் அடங்குமா?`),
    pair('Yes. Its distance from itself is zero, which is less than three.', 'ஆம். மையத்திலிருந்து மையத்திற்கான தொலைவு பூச்சியம். அது மூன்றைவிடக் குறைவு.'));

  add('complex-lab-6', 2, '2.7.1', pair('Polar form and principal argument', 'துருவ வடிவமும் முதன்மை வீச்சும்'),
    pair('Polar coordinates describe a nonzero point by its distance from the origin and its signed angle from the positive real axis.',
      'பூச்சியமற்ற புள்ளியைத் துருவ ஆயங்களில் ஆதியிலிருந்து உள்ள தொலைவும் மிகை மெய் அச்சிலிருந்து அளக்கும் குறியுடனான கோணமும் குறிக்கின்றன.'),
    [tex`z=r(\cos\theta+i\sin\theta),\quad r=|z|>0`, tex`-\pi<\operatorname{Arg}z\le\pi`],
    pair(tex`The adjacent and opposite components are «r\cos\theta» and «r\sin\theta». Angles differing by whole turns describe the same point, so all arguments are «\operatorname{Arg}z+2k\pi» for integers «k». Zero has no direction or argument.`,
      tex`அடுத்த பக்கமும் எதிர்ப்பக்கமும் «r\cos\theta», «r\sin\theta». ஒரு முழுச் சுற்றின் மடங்கால் மாறும் கோணங்கள் அதே புள்ளியைக் குறிக்கும். எனவே அனைத்து வீச்சுகளும் முழு எண் «k»-க்கு «\operatorname{Arg}z+2k\pi». பூச்சியத்திற்குத் திசையோ வீச்சோ இல்லை.`),
    pair(tex`Find the principal argument of «-2-2\sqrt3i». Its reference angle is «\dfrac{\pi}{3}» and it lies in quadrant III. Use «-\pi+\dfrac{\pi}{3}=-\dfrac{2\pi}{3}» for the clockwise angle. Check with «r=4»: the cosine and sine components recover «-2» and «-2\sqrt3».`,
      tex`«-2-2\sqrt3i»-ன் முதன்மை வீச்சைக் காண்க. அடிப்படைக் கோணம் «\dfrac{\pi}{3}». புள்ளி மூன்றாம் கால்பகுதியில் உள்ளது. கடிகாரத் திசைக் கோணம் «-\pi+\dfrac{\pi}{3}=-\dfrac{2\pi}{3}». «r=4»-க்கு கொசைன், சைன் கூறுகள் «-2», «-2\sqrt3» தருவதைச் சரிபார்க்கவும்.`),
    pair(tex`Choose the quadrant before assigning the angle. On the axes read the angle directly. The negative real axis uses «\pi».`,
      tex`கோணத்தைக் குறிக்கும் முன் கால்பகுதியைத் தேர்வு செய்யவும். அச்சுகளில் கோணத்தை நேரடியாகப் படிக்கவும். குறை மெய் அச்சிற்கு «\pi».`),
    pair(tex`Find «\operatorname{Arg}(-4i)».`, tex`«\operatorname{Arg}(-4i)»-ஐக் காண்க.`),
    pair(tex`«-\dfrac{\pi}{2}». The point lies on the downward imaginary axis.`, tex`«-\dfrac{\pi}{2}». புள்ளி கற்பனை அச்சின் கீழ்த்திசையில் உள்ளது.`));

  add('complex-lab-7', 2, '2.7.2', pair('Products and quotients in polar form', 'துருவ வடிவத்தில் பெருக்கலும் வகுத்தலும்'),
    pair('When magnitudes and angles are given, polar form lets you multiply or divide without expanding rectangular coordinates.',
      'மட்டும் கோணமும் கொடுக்கப்பட்டால் செவ்வக ஆயங்களை விரிக்காமலேயே துருவ வடிவத்தில் பெருக்கவும் வகுக்கவும் முடியும்.'),
    [tex`\operatorname{cis}\theta=\cos\theta+i\sin\theta=e^{i\theta}`, tex`z_1z_2=r_1r_2\operatorname{cis}(\theta_1+\theta_2)`, tex`\dfrac{z_1}{z_2}=\dfrac{r_1}{r_2}\operatorname{cis}(\theta_1-\theta_2)`],
    pair(tex`The rules assume polar inputs are nonzero. Expand the product and apply the sine and cosine angle-addition identities. To divide, multiply by «\dfrac{1}{r_2}\operatorname{cis}(-\theta_2)», which gives 1 when multiplied by «z_2». A zero numerator over a nonzero denominator gives zero.`,
      tex`துருவ வடிவத்தில் தரப்பட்ட எண்கள் பூச்சியமற்றவை. பெருக்கலை விரித்து சைன், கொசைன் கோணக் கூட்டல் முற்றொருமைகளைப் பயன்படுத்துக. வகுக்க «\dfrac{1}{r_2}\operatorname{cis}(-\theta_2)»-ஆல் பெருக்குக. இதனை «z_2»-ஆல் பெருக்கினால் 1. பூச்சியமற்ற பகுதியும் பூச்சியத் தொகுதியும் இருந்தால் ஈவு பூச்சியம்.`),
    pair(tex`Divide «6\operatorname{cis}(\pi)» by «2\operatorname{cis}(\tfrac{\pi}{2})». The modulus is 3 and the angle is «\tfrac{\pi}{2}», so the quotient is «3i». Check: «3i\cdot2i=-6».`,
      tex`«6\operatorname{cis}(\pi)»-ஐ «2\operatorname{cis}(\tfrac{\pi}{2})»-ஆல் வகுக்கவும். மட்டு 3, வீச்சு «\tfrac{\pi}{2}». எனவே ஈவு «3i». சரிபார்ப்பு: «3i\cdot2i=-6».`),
    pair(tex`Subtract the divisor's angle. If asked for «\operatorname{Arg}», reduce the result to «(-\pi,\pi]».`,
      tex`வகுக்கும் எண்ணின் கோணத்தைக் கழிக்கவும். முதன்மை வீச்சு கேட்டால் முடிவை «(-\pi,\pi]» இடைவெளிக்குள் கொண்டுவரவும்.`),
    pair(tex`What happens to the modulus when we divide by «-i»?`, tex`«-i»-ஆல் வகுக்கும்போது மட்டு எவ்வாறு மாறும்?`),
    pair('It stays the same because the divisor has modulus one.', 'வகுக்கும் எண்ணின் மட்டு ஒன்று என்பதால் மட்டு மாறாது.'));

  add('g12-ch2-complex-rotation', 2, '2.7', pair('Predict a rotation and scaling', 'சுழற்சியையும் அளவு மாற்றத்தையும் கணித்தல்'),
    pair('Multiplication by a fixed nonzero complex number scales each distance from the origin and turns each nonzero point by the same angle.',
      'ஒரு மாறாத பூச்சியமற்ற கலப்பெண்ணால் பெருக்கினால் ஆதியிலிருந்து ஒவ்வொரு தொலைவும் ஒரே விகிதத்தில் மாறும். ஒவ்வொரு பூச்சியமற்ற புள்ளியும் ஒரே கோணத்தில் சுழலும்.'),
    [tex`i(x+iy)=-y+ix`, tex`(x,y)\xrightarrow{\times i}(-y,x)`],
    pair(tex`The positive real unit maps to «i», and the positive imaginary unit maps to «-1». The two basis directions have both turned anticlockwise by «\dfrac{\pi}{2}». Multiplying additionally by a positive real factor scales both coordinates equally.`,
      tex`மிகை மெய் அலகு «i»-க்கும் மிகை கற்பனை அலகு «-1»-க்கும் செல்கின்றன. இரு அடிப்படைத் திசைகளும் எதிர்க்கடிகாரத் திசையில் «\dfrac{\pi}{2}» சுழன்றுள்ளன. மேலும் ஒரு மிகை மெய்க் காரணியால் பெருக்கினால் இரு ஆயங்களும் ஒரே விகிதத்தில் மாறும்.`),
    pair(tex`Multiply «3+2i» by «-2i». A clockwise quarter-turn sends «(3,2)» to «(2,-3)». Doubling gives «(4,-6)». Check by expanding: «-6i-4i^2=4-6i».`,
      tex`«3+2i»-ஐ «-2i»-ஆல் பெருக்குக. கடிகாரத் திசையில் கால் சுற்று «(3,2)»-ஐ «(2,-3)»-க்கு அனுப்பும். இருமடங்காக்கினால் «(4,-6)». விரித்துச் சரிபார்க்கவும்: «-6i-4i^2=4-6i».`),
    pair('State the centre, direction and scale factor when a geometric description is requested. The origin stays fixed.', 'வடிவியல் விளக்கம் கேட்டால் மையம், திசை, அளவுக் காரணியைக் குறிப்பிடுக. ஆதி மாறாது.'),
    pair(tex`Where does «(2,-5)» go under multiplication by «i»?`, tex`«i»-ஆல் பெருக்கினால் «(2,-5)» எங்கு செல்லும்?`),
    pair(tex`«(5,2)». The new first coordinate is the negative of the old second coordinate.`, tex`«(5,2)». பழைய இரண்டாம் ஆயத்தின் எதிரெண்ணே புதிய முதல் ஆயம்.`));

  add('complex-lab-8', 2, '2.8', pair('De Moivre and all the roots', 'டி மாய்வர் தேற்றமும் அனைத்து மூலங்களும்'),
    pair('Powers multiply an angle. To undo a power, first list the angles that differ by complete turns, then divide those angles.',
      'அடுக்கெடுக்கும்போது கோணம் பெருகும். படி மூலம் காண முதலில் முழுச் சுற்றுகளால் மாறும் கோணங்களை எடுத்துப் பிறகு அவற்றை வகுக்கவும்.'),
    [tex`(r\operatorname{cis}\theta)^n=r^n\operatorname{cis}(n\theta)`, tex`w_k=r^{1/n}\operatorname{cis}\!\left(\dfrac{\theta+2k\pi}{n}\right)`, tex`k=0,1,\ldots,n-1`],
    pair(tex`Repeated polar multiplication proves the power rule for positive integer «n». Reciprocals extend it to negative integers when «r>0». For «w^n=r\operatorname{cis}\theta» with «r>0» and «n\ge1», each listed candidate raises to the required value. Any two listed angles differ by less than a full turn, so the roots are distinct. For zero the only distinct root is zero, with multiplicity «n».`,
      tex`நேர் முழு எண் «n»-க்கு மீண்டும் மீண்டும் துருவப் பெருக்கல் செய்தால் அடுக்கு விதி கிடைக்கும். «r>0» எனில் தலைகீழி மூலம் குறை முழு எண் அடுக்குகளுக்கும் விதி பொருந்தும். «r>0», «n\ge1» உடைய «w^n=r\operatorname{cis}\theta»-க்கு கொடுக்கப்பட்ட ஒவ்வொரு மூலத்தையும் «n»-ஆம் அடுக்கெடுத்தால் வேண்டிய மதிப்பு கிடைக்கும். பட்டியலில் இரு கோணங்களின் வேறுபாடு ஒரு முழுச் சுற்றைவிடக் குறைவு. எனவே மூலங்கள் வெவ்வேறு. பூச்சியத்திற்கு ஒரே தனித்த மூலம் பூச்சியம். அதன் மடங்கு «n».`),
    pair(tex`Solve «w^3=8i». Use radius 2 and angles «\tfrac{\pi}{6}», «\tfrac{5\pi}{6}» and «\tfrac{3\pi}{2}». Cubing any root gives modulus 8 and angle «\tfrac{\pi}{2}» up to complete turns. For example, the third root is «-2i», whose cube is «8i».`,
      tex`«w^3=8i»-ஐத் தீர்க்கவும். ஆரம் 2. கோணங்கள் «\tfrac{\pi}{6}», «\tfrac{5\pi}{6}», «\tfrac{3\pi}{2}». எம்மூலத்தைக் கனப்படுத்தினாலும் மட்டு 8, முழுச் சுற்றுகளை நீக்கினால் கோணம் «\tfrac{\pi}{2}». மூன்றாம் மூலம் «-2i». அதன் கனம் «8i».`),
    pair(tex`For roots of unity take «r=1» and «\theta=0». Keep the «2k\pi» term before dividing by «n».`,
      tex`ஒன்றின் மூலங்களுக்கு «r=1», «\theta=0». «n»-ஆல் வகுக்கும் முன் «2k\pi» உறுப்பைச் சேர்க்கவும்.`),
    pair(tex`How far apart in angle are adjacent fourth roots of unity?`, 'ஒன்றின் அடுத்தடுத்த நான்காம் படி மூலங்களுக்கு இடையிலான கோணம் என்ன?'),
    pair(tex`«\dfrac{\pi}{2}» radians. Divide one complete turn «2\pi» into four equal parts.`, tex`«\dfrac{\pi}{2}» ரேடியன். «2\pi» முழுச் சுற்றை நான்கு சமப் பகுதிகளாகப் பிரிக்கவும்.`));

  add('g12-ch3-polynomial-roots', 3, '3.1–3.2', pair('Roots, factors and multiplicity', 'மூலங்கள், காரணிகள், மடங்கு'),
    pair('Solving a polynomial equation means finding the inputs that give zero. A real solution gives a point where the graph meets the horizontal axis.',
      'பல்லுறுப்புக்கோவைச் சமன்பாட்டைத் தீர்ப்பது என்பது மதிப்பைப் பூச்சியமாக்கும் உள்ளீடுகளைக் காண்பது. ஒரு மெய்த் தீர்வில் வரைபடம் கிடை அச்சைச் சந்திக்கும்.'),
    [tex`P(r)=0\iff (x-r)\mid P(x)`, tex`P(x)=(x-r)^m Q(x),\quad Q(r)\ne0`],
    pair(tex`The remainder on dividing by «x-r» is «P(r)». The exponent «m» counts how many times that factor divides «P». For a real root of a real polynomial, an odd «m» makes the sign change across the root, while an even «m» makes the graph touch the axis and turn back. A degree «n» polynomial has a nonzero leading coefficient and exactly «n» complex roots counted with multiplicity.`,
      tex`«x-r»-ஆல் வகுத்தால் மீதி «P(r)». அக்காரணி «P»-ஐ எத்தனை முறை வகுக்கிறது என்பதை «m» காட்டுகிறது. மெய்க்கெழுப் பல்லுறுப்புக்கோவையின் மெய் மூலத்தில் ஒற்றை «m» எனில் குறி மாறும். இரட்டை «m» எனில் வரைபடம் அச்சைத் தொட்டுத் திரும்பும். «n» படி பல்லுறுப்புக்கோவையில் தலைமைக் கெழு பூச்சியமற்றது. மடங்குடன் எண்ணினால் «n» கலப்பெண் மூலங்கள் உண்டு.`),
    pair(tex`For «P(x)=(x+1)^2(x-3)», substituting −1 or 3 gives zero. Near −1 the factor «x-3» stays negative, so the graph touches from below. Near 3 the squared factor is positive, so the graph crosses from below to above.`,
      tex`«P(x)=(x+1)^2(x-3)»-இல் −1 அல்லது 3-ஐப் பதிலிட்டால் பூச்சியம். −1-க்கு அருகில் «x-3» குறையாகவே இருப்பதால் வரைபடம் கீழிருந்து அச்சைத் தொடும். 3-க்கு அருகில் வர்க்கக் காரணி மிகை என்பதால் வரைபடம் கீழிருந்து மேலே கடக்கும்.`),
    pair(tex`For a real quadratic «ax^2+bx+c» with «a\ne0», a positive discriminant «b^2-4ac» gives two distinct real roots, zero gives one double root, and a negative value gives two non-real roots.`,
      tex`«a\ne0» உடைய மெய்க்கெழு இருபடி «ax^2+bx+c»-இல் தன்மைக்காட்டி «b^2-4ac» மிகை எனில் இரு வெவ்வேறு மெய் மூலங்கள், பூச்சியம் எனில் ஒரு இரட்டை மூலம், குறை எனில் இரண்டு மெய்யற்ற மூலங்கள்.`),
    pair(tex`Does the graph of «x^2+9» show all its roots?`, tex`«x^2+9»-ன் வரைபடம் அதன் அனைத்து மூலங்களையும் காட்டுமா?`),
    pair(tex`There are no real intercepts. The complex roots are «3i» and «-3i».`, tex`மெய் அச்சு வெட்டுகள் இல்லை. கலப்பெண் மூலங்கள் «3i», «-3i».`));

  add('g12-ch3-vieta-transformations', 3, '3.3', pair('Vieta’s formulas and building equations', 'வியட்டாவின் சூத்திரங்களும் சமன்பாடு அமைத்தலும்'),
    pair('Expanding factors connects roots to coefficients. You can use this connection before solving the equation.',
      'காரணிகளை விரிக்கும்போது மூலங்களுக்கும் கெழுக்களுக்கும் உள்ள தொடர்பு தெரிகிறது. சமன்பாட்டைத் தீர்க்கும் முன்பே இதைப் பயன்படுத்தலாம்.'),
    [tex`ax^2+bx+c=a(x-\alpha)(x-\beta)`, tex`\alpha+\beta=-\dfrac ba,\quad \alpha\beta=\dfrac ca`],
    pair(tex`Here «a\ne0» and «\alpha,\beta» are roots counted with multiplicity. The coefficient of «x» comes from choosing one constant from the two factors. In a monic cubic the coefficients after the leading 1 are the negative sum, the sum of pairwise products, and the negative product. The alternating signs continue in higher degrees.`,
      tex`இங்கு «a\ne0». «\alpha,\beta» மடங்குடன் எண்ணப்படும் மூலங்கள். இரு காரணிகளில் ஒன்றிலிருந்து மாறிலியைத் தேர்ந்தெடுத்தால் «x»-ன் கெழு கிடைக்கும். தலைமைக் கெழு ஒன்று கொண்ட முப்படியில் அடுத்த கெழுக்கள் முறையே கூடுதலின் எதிரெண், சோடிப் பெருக்கல்களின் கூடுதல், முப்பெருக்கலின் எதிரெண். உயர்படிகளிலும் குறிகள் மாறிமாறி அமையும்.`),
    pair(tex`Build a monic quadratic with roots «-4» and «7». Their sum is 3 and product is «-28», giving «x^2-3x-28=0». Multiplying «(x+4)(x-7)» checks both coefficients.`,
      tex`«-4», «7» மூலங்களைக் கொண்ட தலைமைக் கெழு ஒன்று உடைய இருபடியை அமைக்கவும். கூடுதல் 3, பெருக்கல் «-28». எனவே «x^2-3x-28=0». «(x+4)(x-7)»-ஐ விரித்து இரு கெழுக்களையும் சரிபார்க்கவும்.`),
    pair('Divide by the leading coefficient before reading monic coefficients. When building an equation, multiply the linear factors with each root repeated according to its multiplicity.',
      'தலைமைக் கெழு ஒன்று உடைய வடிவத்தைப் படிப்பதற்கு முன் தலைமைக் கெழுவால் வகுக்கவும். சமன்பாட்டை அமைக்கும்போது ஒவ்வொரு மூலத்தின் நேரியல் காரணியையும் அதன் மடங்குக்கு ஏற்ப சேர்க்கவும்.'),
    pair(tex`What is the sum of roots of «4x^2+3x-1=0»?`, tex`«4x^2+3x-1=0»-ன் மூலங்களின் கூடுதல் என்ன?`),
    pair(tex`«-\dfrac34». The sum is the negative linear coefficient divided by the leading coefficient.`, tex`«-\dfrac34». நேரியல் கெழுவின் எதிரெண்ணைத் தலைமைக் கெழுவால் வகுக்கவும்.`));

  add('g12-ch3-conjugate-roots', 3, '3.4', pair('Conjugate, surd and rational roots', 'இணை, விகிதமுறா மற்றும் விகிதமுறு மூலங்கள்'),
    pair('The coefficient domain tells you when a single known root forces a second root.',
      'எந்த வகை எண்கள் கெழுக்களாக உள்ளன என்பதைப் பொறுத்து, ஒரு மூலம் தெரிந்தால் மற்றொரு மூலத்தையும் கண்டறியலாம்.'),
    [tex`P(\bar z)=\overline{P(z)}\quad(P\text{ has real coefficients})`, tex`(x-u-iv)(x-u+iv)=(x-u)^2+v^2`],
    pair(tex`Conjugation distributes through sums and products and fixes real coefficients. Thus the conjugate of a non-real root is also a root. For rational coefficients, the same reasoning applies to the operation that replaces an irrational square root «\sqrt d» (with positive rational «d») by «-\sqrt d» in the quadratic number system. Rational roots need no distinct partner.`,
      tex`இணை காணும் செயல் கூட்டலிலும் பெருக்கலிலும் பகிர்ந்து செல்லும். மெய்க் கெழுக்கள் மாறாது. எனவே மெய்யற்ற மூலத்தின் இணையும் ஒரு மூலம். விகிதமுறு கெழுக்களுக்கு, மிகை விகிதமுறு «d»-ன் விகிதமுறா வர்க்க மூலம் «\sqrt d»-ஐ «-\sqrt d» ஆக மாற்றுவதற்கும் இதே காரணம் பொருந்தும். விகிதமுறு மூலத்திற்குத் தனித்த இணை மூலம் தேவையில்லை.`),
    pair(tex`A real polynomial has root «-1+4i». Its conjugate is «-1-4i», so «x^2+2x+17» divides it. Check: at «x=-1+4i», «\begin{aligned}(x+1)^2+16&=-16+16\\&=0\end{aligned}».`,
      tex`மெய்க்கெழுப் பல்லுறுப்புக்கோவைக்கு «-1+4i» ஒரு மூலம். அதன் இணை «-1-4i». எனவே «x^2+2x+17» ஒரு காரணி. «x=-1+4i»-இல் «\begin{aligned}(x+1)^2+16&=-16+16\\&=0\end{aligned}» என்று சரிபார்க்கவும்.`),
    pair('State the real-coefficient or rational-coefficient assumption before pairing roots. Use the resulting quadratic factor to reduce the degree.',
      'இணை மூலங்களை எழுதுமுன் மெய்க் கெழு அல்லது விகிதமுறு கெழு நிபந்தனையைக் கூறுக. கிடைக்கும் இருபடிக் காரணியால் படியைக் குறைக்கவும்.'),
    pair(tex`Must «-i» be a root of «P(x)=x-i»?`, tex`«P(x)=x-i»-க்கு «-i» ஒரு மூலமாக இருக்க வேண்டுமா?`),
    pair(tex`No. Its constant coefficient is non-real and «P(-i)=-2i».`, tex`வேண்டியதில்லை. மாறிலிக் கெழு மெய்யற்றது. «P(-i)=-2i».`));

  add('g12-ch3-polynomial-intersections', 3, '3.5', pair('Use a polynomial to find intersections', 'பல்லுறுப்புக்கோவையால் வெட்டுப்புள்ளிகளைக் காணுதல்'),
    pair('Every intersection satisfies both equations. Use one equation to replace a variable in the other.',
      'ஒவ்வொரு வெட்டுப்புள்ளியும் இரு சமன்பாடுகளையும் நிறைவு செய்யும். ஒரு சமன்பாட்டிலிருந்து ஒரு மாறியை மற்றதில் பதிலிடுக.'),
    [tex`x^2+y^2=R^2,\quad y=mx+b`, tex`(1+m^2)x^2+2mbx+b^2-R^2=0`],
    pair(tex`Here «R>0» is the radius and «m,b» give the slope and intercept. Since «1+m^2>0», this is a genuine quadratic. Each distinct real root gives exactly one point after finding its y-coordinate. A vertical line instead fixes «x» and leaves a quadratic in «y».`,
      tex`இங்கு «R>0» ஆரம், «m,b» சாய்வு மற்றும் அச்சு வெட்டு. «1+m^2>0» என்பதால் இது இருபடி. ஒவ்வொரு தனித்த மெய் மூலத்திற்கும் y-ஆயத்தைக் கண்டால் ஒரே புள்ளி கிடைக்கும். செங்குத்துக் கோட்டில் «x» மாறாது. அப்போது «y»-க்கான இருபடி கிடைக்கும்.`),
    pair(tex`Intersect «x^2+y^2=25» with «y=3». Substitution gives «x^2=16». The points «(4,3)» and «(-4,3)» both have «x^2+y^2=25» and «y=3».`,
      tex`«x^2+y^2=25» வட்டத்தையும் «y=3» கோட்டையும் வெட்டுக. பதிலிட்டால் «x^2=16». «(4,3)», «(-4,3)» இரண்டுமே «x^2+y^2=25», «y=3» ஆகியவற்றை நிறைவு செய்கின்றன.`),
    pair('Give ordered pairs for an intersection question. Check both original equations after solving the substituted equation.',
      'வெட்டுப்புள்ளிக் கேள்விக்கு வரிசைச் சோடிகளை எழுதுக. பதிலீட்டுச் சமன்பாட்டைத் தீர்த்த பின் இரு மூலச் சமன்பாடுகளிலும் சரிபார்க்கவும்.'),
    pair(tex`How many intersections does «y=5» have with this circle?`, tex`இந்த வட்டத்தை «y=5» எத்தனை புள்ளிகளில் சந்திக்கும்?`),
    pair(tex`One. The equation «x^2=0» gives the single point «(0,5)».`, tex`ஒன்று. «x^2=0» மூலம் ஒரே புள்ளி «(0,5)» கிடைக்கும்.`));

  add('g12-ch3-higher-degree-equations', 3, '3.6–3.8', pair('Choose a method for higher degrees', 'உயர்படிச் சமன்பாடுகளுக்கான முறையைத் தேர்ந்தெடுத்தல்'),
    pair('Before expanding a high-degree equation, look for something that lowers the degree: a known root, repeated structure, or a substitution.',
      'உயர்படிச் சமன்பாட்டை விரிப்பதற்கு முன் படியைக் குறைக்கும் அமைப்பைத் தேடுக. தெரிந்த மூலம், மீளும் அமைப்பு அல்லது பதிலீடு உதவும்.'),
    [tex`P(1)=\sum_k a_k,\quad P(-1)=\sum_k(-1)^k a_k`, tex`x^4+bx^2+c=0\implies u^2+bu+c=0,\quad u=x^2`],
    pair(tex`Test 1 by adding the coefficients and −1 by taking the even-power sum minus the odd-power sum. With integer coefficients and nonzero constant term, a reduced rational root «\dfrac pq» has numerator dividing the constant and denominator dividing the leading coefficient. Those divisibilities yield candidates, which must be tested. If four known linear factors can be paired so that «a+d=b+c», then «(x+a)(x+d)» and «(x+b)(x+c)» share the part «x^2+(a+d)x». Substituting for that part gives a quadratic in the new variable. For three roots in arithmetic progression write «a-d,a,a+d». For nonzero geometric progression roots write «\dfrac ar,a,ar». For harmonic progression take reciprocals to obtain an arithmetic progression.`,
      tex`1-ஐச் சோதிக்கக் கெழுக்களைக் கூட்டுக. −1-ஐச் சோதிக்க இரட்டை அடுக்குக் கெழுக்களின் கூடுதலிலிருந்து ஒற்றை அடுக்குக் கெழுக்களின் கூடுதலைக் கழிக்கவும். முழு எண் கெழுக்களும் பூச்சியமற்ற மாறிலியும் இருந்தால் சுருக்கிய விகிதமுறு மூலம் «\dfrac pq»-ன் தொகுதி மாறிலியை வகுக்கும். பகுதி தலைமைக் கெழுவை வகுக்கும். இவை சாத்தியமான மூலங்கள். பதிலிட்டுச் சோதிக்க வேண்டும். நான்கு நேரியல் காரணிகளை «a+d=b+c» என்று இணைக்க முடிந்தால் «(x+a)(x+d)», «(x+b)(x+c)» ஆகிய இரண்டிலும் «x^2+(a+d)x» பொதுவான பகுதி. அந்தப் பகுதிக்குப் புதிய மாறியைப் பதிலிட்டால் இருபடி கிடைக்கும். கூட்டுத் தொடரில் மூன்று மூலங்கள் «a-d,a,a+d». பூச்சியமற்ற பெருக்குத் தொடரில் «\dfrac ar,a,ar». இசைத் தொடரின் தலைகீழிகள் கூட்டுத் தொடரில் அமையும்.`),
    pair(tex`Solve «2x^3-5x^2+4x-1=0». The coefficient sum is zero, so divide by «x-1». The quotient «2x^2-3x+1» factors as «(2x-1)(x-1)». Multiplying back checks roots 1 (twice) and «\dfrac12».`,
      tex`«2x^3-5x^2+4x-1=0»-ஐத் தீர்க்கவும். கெழுக் கூடுதல் பூச்சியம். «x-1»-ஆல் வகுத்தால் «2x^2-3x+1». அது «(2x-1)(x-1)» எனக் காரணிப்படும். மீண்டும் பெருக்கிச் சரிபார்த்தால் 1 இருமுறை, «\dfrac12» ஒருமுறை.`),
    pair(tex`Factor out any powers of «x» before testing rational candidates. For radical and rational equations, respect the original domain and substitute all candidates back because squaring or clearing a denominator can introduce invalid values.`,
      tex`விகிதமுறு வாய்ப்புகளைச் சோதிக்குமுன் «x»-ன் அடுக்குகளைப் பிரிக்கவும். வர்க்கமூலம் அல்லது பின்னம் உள்ள சமன்பாட்டில் தொடக்க வரையறையைப் பின்பற்றவும். வர்க்கப்படுத்துவதோ பகுதியை நீக்குவதோ பொருந்தாத மதிப்புகளைத் தரலாம் என்பதால் அனைத்தையும் மூலச் சமன்பாட்டில் சோதிக்கவும்.`),
    pair(tex`What substitution immediately reduces «x^6-5x^3+6=0» to a quadratic?`, tex`«x^6-5x^3+6=0»-ஐ உடனே இருபடியாக்கும் பதிலீடு என்ன?`),
    pair(tex`«u=x^3» gives «u^2-5u+6=0». Then solve the cube equation for each value of «u».`, tex`«u=x^3» எனில் «u^2-5u+6=0». ஒவ்வொரு «u»-க்கும் கனச் சமன்பாட்டைத் தீர்க்கவும்.`));

  add('g12-ch3-transform-roots', 3, '3.3, 3.8.2', pair('Shift, scale or invert roots', 'மூலங்களை நகர்த்துதல், அளவுமாற்றுதல், தலைகீழியாக்குதல்'),
    pair('To build an equation for transformed roots, work backward from a new root to the value that makes the old polynomial zero.',
      'மாற்றப்பட்ட மூலங்களுக்குச் சமன்பாடு அமைக்க, புதிய மூலத்திலிருந்து பின்னோக்கிச் சென்று பழைய பல்லுறுப்புக்கோவையைப் பூச்சியமாக்கும் மதிப்பைக் காண்க.'),
    [tex`y=sx+h,\quad s\ne0`, tex`P\!\left(\dfrac{y-h}{s}\right)=0`, tex`y^nP\!\left(\dfrac{1}{y}\right)=0\quad(y\ne0)`],
    pair(tex`If «x» is the old root, solving the first equation for «x» gives the substitution. Setting «s=1» shifts the roots, and «h=0» scales them. To invert nonzero roots first factor out any zero roots. If the remaining polynomial has degree «n», multiplying by «y^n» clears denominators and reverses its coefficients.`,
      tex`«x» பழைய மூலம். முதல் சமன்பாட்டை «x»-க்குத் தீர்த்தால் பதிலீடு கிடைக்கும். «s=1» எனில் இடப்பெயர்ச்சி. «h=0» எனில் அளவு மாற்றம். பூச்சியமற்ற மூலங்களின் தலைகீழியைக் காண முதலில் பூச்சிய மூலங்களுக்கான காரணிகளைப் பிரிக்கவும். மீதமுள்ள கோவையின் படி «n» எனில் «y^n»-ஆல் பெருக்கும்போது பகுதிகள் நீங்கி கெழுக்களின் வரிசை தலைகீழாகும்.`),
    pair(tex`Shift the roots of «P(x)=x^2+x-6» by +4. Substitute «x=y-4» to obtain «y^2-7y+6=0». Its roots are 1 and 6. Subtracting 4 gives −3 and 2, which both satisfy «P(x)=0».`,
      tex`«P(x)=x^2+x-6»-ன் மூலங்களுடன் 4-ஐக் கூட்டுக. «x=y-4» எனப் பதிலிட்டால் «y^2-7y+6=0». புதிய மூலங்கள் 1, 6. அவற்றிலிருந்து 4-ஐக் கழித்தால் −3, 2. இரண்டும் «P(x)=0»-ஐ நிறைவு செய்கின்றன.`),
    pair('Show the inverse substitution before expanding. A positive shift of the roots requires subtracting that shift inside the old polynomial.',
      'விரிக்குமுன் நேர்மாற்றுப் பதிலீட்டை எழுதுக. மூலங்களை மிகைத் திசையில் நகர்த்தும்போது பழைய கோவைக்குள் அந்த அளவைக் கழிக்க வேண்டும்.'),
    pair(tex`Which substitution shifts every root by −2?`, 'ஒவ்வொரு மூலத்தையும் −2 அலகு நகர்த்தும் பதிலீடு எது?'),
    pair(tex`Use «P(y+2)=0». If «P(x)=0», then «y=x-2» makes «y+2=x».`, tex`«P(y+2)=0» என அமைக்கவும். «P(x)=0» எனில் «y=x-2» என்பதால் «y+2=x».`));

  add('g12-ch3-reciprocal-equations', 3, '3.8.2', pair('Solve reciprocal equations', 'தலைகீழிச் சமன்பாடுகளைத் தீர்த்தல்'),
    pair('When the coefficients mirror each other, nonzero roots occur with their reciprocals. Use that pairing to shorten a symmetric quartic.',
      'கெழுக்கள் இரு முனைகளிலிருந்தும் ஒரே வரிசையில் இருந்தால் பூச்சியமற்ற மூலமும் அதன் தலைகீழியும் இணையாக வரும். இந்த அமைப்பைப் பயன்படுத்திச் சமச்சீர் நான்காம் படியைக் குறைக்கலாம்.'),
    [tex`t=x+\dfrac1x,\quad x\ne0`, tex`x^2+\dfrac1{x^2}=t^2-2`, tex`x^2-tx+1=0`],
    pair(tex`For a symmetric quartic the constant equals the nonzero leading coefficient, so zero cannot be a root. Dividing by «x^2» pairs equal coefficients. Squaring «t» gives the second identity. In the odd-degree symmetric case «-1» is a root. In the antisymmetric case «1» is a root, and «-1» is also a root when the degree is even. Test these directly and factor before reducing an even symmetric remainder.`,
      tex`சமச்சீர் நான்காம் படியில் மாறிலி பூச்சியமற்ற தலைமைக் கெழுவுக்குச் சமம். எனவே பூச்சியம் மூலம் அன்று. «x^2»-ஆல் வகுக்கும்போது சமக் கெழுக்கள் இணைகின்றன. «t»-ஐ வர்க்கப்படுத்தினால் இரண்டாம் முற்றொருமை. ஒற்றைப்படிச் சமச்சீர் கோவையில் «-1» ஒரு மூலம். எதிர்ச்சமச்சீர் கோவையில் «1» ஒரு மூலம். அதன் படி இரட்டை எனில் «-1»-உம் மூலம். நேரடியாகப் பதிலிட்டுச் சோதித்து காரணிகளைப் பிரிக்கவும். பிறகு இரட்டைப்படிச் சமச்சீர் மீதியைக் குறைக்கவும்.`),
    pair(tex`Solve the quartic «\begin{aligned}&x^4-7x^3+13x^2\\&\quad{}-7x+1=0\end{aligned}». Divide by «x^2» to obtain «t^2-7t+11=0». Each value of «t» gives «x^2-tx+1=0». Both «t=\dfrac{7\pm\sqrt5}{2}» exceed 2, so each quadratic gives two distinct real reciprocal roots. Verify the solution set by multiplying those two quadratics: their t-values sum to 7 and multiply to 11.`,
      tex`பின்வரும் நான்காம் படிச் சமன்பாட்டைத் தீர்க்கவும். «\begin{aligned}&x^4-7x^3+13x^2\\&\quad{}-7x+1=0\end{aligned}» «x^2»-ஆல் வகுத்தால் «t^2-7t+11=0». ஒவ்வொரு «t»-க்கும் «x^2-tx+1=0». «t=\dfrac{7\pm\sqrt5}{2}» இரண்டுமே 2-ஐவிடப் பெரியவை. எனவே ஒவ்வொரு இருபடியிலும் இரு தனித்த மெய்த் தலைகீழி மூலங்கள் உண்டு. இரு இருபடிகளின் பெருக்கலைச் சரிபார்க்க «t» மதிப்புகளின் கூடுதல் 7, பெருக்கல் 11 எனப் பயன்படுத்துக.`),
    pair(tex`Check «x\ne0» before dividing. For real «t», the back-substitution gives real «x» only when «|t|\ge2».`,
      tex`வகுக்குமுன் «x\ne0» என்பதை உறுதிசெய்க. மெய் «t»-க்கு «|t|\ge2» எனில் மட்டுமே பின்னோக்குப் பதிலீட்டில் மெய் «x» கிடைக்கும்.`),
    pair(tex`If «t=0», what are the corresponding roots?`, tex`«t=0» எனில் அதற்குரிய மூலங்கள் என்ன?`),
    pair(tex`«x^2+1=0» gives «i» and «-i». Their product is 1, so they are reciprocals.`, tex`«x^2+1=0» மூலம் «i», «-i» கிடைக்கும். அவற்றின் பெருக்கல் 1 என்பதால் அவை தலைகீழிகள்.`));

  add('g12-ch3-nonpolynomial-equations', 3, '3.8.3', pair('Check roots after squaring', 'வர்க்கப்படுத்திய பின் மூலங்களைச் சரிபார்த்தல்'),
    pair('A radical equation can turn into a polynomial after squaring. Keep the sign restriction so you can tell which candidates solve the original equation.',
      'வர்க்கமூலம் உள்ள சமன்பாட்டை வர்க்கப்படுத்தும்போது பல்லுறுப்புக்கோவைச் சமன்பாடு கிடைக்கலாம். எந்தத் தீர்வு மூலச் சமன்பாட்டைப் பூர்த்தி செய்கிறது என்பதை அறியக் குறி நிபந்தனையையும் சேர்த்து எழுதுக.'),
    [tex`\sqrt{A(x)}=B(x)\iff A(x)=B(x)^2,\quad B(x)\ge0`],
    pair('The real square root is nonnegative. Equality of the squares says that both sides have the same magnitude. The sign condition then makes them equal. A denominator creates a separate restriction: exclude its zeros before clearing it.',
      'மெய் வர்க்க மூலம் குறையற்றது. இருபுற வர்க்கங்களும் சமம் என்றால் அவற்றின் தனிமதிப்புகள் சமம். குறி நிபந்தனையால் இருபுறமும் சமம் ஆகும். பகுதி இருந்தால் அதற்கு ஒரு தனி நிபந்தனை உண்டு. பகுதியை நீக்குமுன் அதைப் பூச்சியமாக்கும் மதிப்புகளை விலக்கவும்.'),
    pair(tex`Solve «\sqrt{2x+3}=x». The right side requires «x\ge0». Squaring gives «x^2-2x-3=0», with candidates −1 and 3. Discard −1 because of the sign condition. At 3, the original sides are «\sqrt9» and 3, so 3 is the solution.`,
      tex`«\sqrt{2x+3}=x»-ஐத் தீர்க்கவும். வலப்புறத்தால் «x\ge0». வர்க்கப்படுத்தினால் «x^2-2x-3=0». வாய்ப்புகள் −1, 3. குறி நிபந்தனையால் −1-ஐ நீக்கவும். 3-ஐ மூலச் சமன்பாட்டில் பதிலிட்டால் இருபுறமும் «\sqrt9», 3. எனவே 3 தீர்வு.`),
    pair('Write any restrictions first, then find candidates from the polynomial. End by checking the candidates in the original equation.',
      'முதலில் கட்டுப்பாடுகளை எழுதவும். பிறகு பல்லுறுப்புக்கோவையிலிருந்து சாத்திய மதிப்புகளைக் காணவும். இறுதியில் அவற்றை மூலச் சமன்பாட்டில் சரிபார்க்கவும்.'),
    pair(tex`Can a real number solve «\sqrt{x+4}=-3»?`, tex`«\sqrt{x+4}=-3»-க்கு மெய்த் தீர்வு உண்டா?`),
    pair('No. Its left side is always nonnegative wherever it is defined.', 'இல்லை. வரையறுக்கப்பட்ட மதிப்புகளில் இடப்பக்கம் எப்போதும் குறையற்றது.'));

  add('g12-ch3-descartes-signs', 3, '3.9', pair('Descartes’ rule of signs', 'டெஸ்கார்ட்டே குறி மாற்ற விதி'),
    pair('A quick scan of coefficient signs can bound the number of real roots before you factor the polynomial.',
      'பல்லுறுப்புக்கோவையைக் காரணிப்படுத்தும் முன்பே கெழுக்களின் குறிகளைக் கொண்டு மெய் மூலங்களின் எண்ணிக்கைக்கு வரம்பிடலாம்.'),
    [tex`N_+=V(P(x))-2k\ge0`, tex`N_-=V(P(-x))-2j\ge0,\quad j,k\in\mathbb Z_{\ge0}`],
    pair(tex`Here «V» counts sign changes in descending powers after zero coefficients are skipped. «N_+,N_-» count positive and negative roots with multiplicity. Substitution «x\mapsto-x» turns each negative root into a positive one and retains its multiplicity, so apply the same rule separately to «P(-x)». A factor «x^m» records exactly «m» zero roots if the remaining factor has nonzero constant term.`,
      tex`பூச்சியக் கெழுக்களைத் தவிர்த்து, இறங்கு அடுக்கு வரிசையில் குறி மாற்றங்களை «V» எண்ணுகிறது. «N_+,N_-» மிகை மற்றும் குறை மூலங்களை மடங்குடன் எண்ணும். «x\mapsto-x» என்ற பதிலீடு குறை மூலத்தை அதே மடங்குள்ள மிகை மூலமாக்கும். எனவே «P(-x)»-க்குத் தனியே விதியைப் பயன்படுத்துக. «x^m» காரணியைப் பிரித்தபின் மீதியின் மாறிலி பூச்சியமற்றது எனில் பூச்சிய மூலத்தின் மடங்கு «m».`),
    pair(tex`For «P(x)=x^3-3x^2-6x+8», the signs are «+,-,-,+», giving 2 or 0 positive roots. For «P(-x)» the signs «-,-,+,+» give exactly one negative root. Factorization «(x-1)(x-4)(x+2)» verifies two positive roots and one negative root.`,
      tex`பின்வரும் கோவையைக் கருதுக. «\begin{aligned}P(x)&=x^3-3x^2\\&\quad{}-6x+8\end{aligned}» அதன் குறிகள் «+,-,-,+». எனவே 2 அல்லது 0 மிகை மூலங்கள். «P(-x)»-ன் குறிகள் «-,-,+,+». எனவே சரியாக ஒரு குறை மூலம். «(x-1)(x-4)(x+2)» என்ற காரணிப்படுத்தல் இரு மிகை மூலங்களையும் ஒரு குறை மூலத்தையும் உறுதிசெய்கிறது.`),
    pair('List every allowable count until the next subtraction of two would make it negative. Factor or use another argument to establish actual counts.',
      'இரண்டைக் கழிக்கும்போது குறை எண்ணாகும் வரை அனுமதிக்கப்பட்ட அனைத்து எண்ணிக்கைகளையும் பட்டியலிடுக. உண்மையான எண்ணிக்கைக்குக் காரணிப்படுத்தலையோ வேறொரு நிரூபணத்தையோ பயன்படுத்துக.'),
    pair(tex`For «x^3-4x», count the possible positive, negative and zero roots.`, tex`«x^3-4x»-க்கு மிகை, குறை, பூச்சிய மூலங்களின் எண்ணிக்கையைக் காண்க.`),
    pair(tex`One of each. Both sign lists change once after zeros are skipped. «x(x^2-4)» has exactly one factor «x».`, tex`ஒவ்வொன்றும் ஒன்று. பூச்சியக் கெழுக்களைத் தவிர்த்தால் இரு பட்டியல்களிலும் ஒருமுறை குறி மாறுகிறது. «x(x^2-4)»-இல் «x» காரணி ஒருமுறை உள்ளது.`));

  // Chapter 4: retain three established routes and add three focused lessons.
  lessons.push(...[
    {
      "chapter": 4,
      "route": "concept/g12-ch4-principal-inverse-branches",
      "id": "g12-ch4-principal-inverse-branches",
      "sections": [
        "4.1",
        "4.2",
        "4.3"
      ],
      "title": {
        "en": "Reverse sine: one value, one angle",
        "ta": "நேர்மாறு சைன்: ஒரு மதிப்பு, ஒரு கோணம்"
      },
      "opening": {
        "en": "Sine takes an angle and gives a number. Inverse sine reverses the journey: from a number to an angle. Many angles share the same sine, so we select one interval on which sine takes each value only once. The resulting angle is the principal value.",
        "ta": "சைன் ஒரு கோணத்திலிருந்து ஓர் எண்ணைத் தருகிறது. நேர்மாறு சைன் எண்ணிலிருந்து கோணத்தைக் காண்கிறது. பல கோணங்களுக்கு ஒரே சைன் மதிப்பு வருவதால், ஒவ்வொரு மதிப்பையும் ஒருமுறை மட்டும் எடுக்கும் ஓர் இடைவெளியைத் தேர்ந்தெடுக்கிறோம். கிடைக்கும் கோணம் முதன்மை மதிப்பு."
      },
      "rules": [
        "\\sin^{-1}x:\\ [-1,1]\\to[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}]",
        "\\sin(\\sin^{-1}x)=x,\\quad |x|\\le1",
        "\\sin^{-1}(-x)=-\\sin^{-1}x"
      ],
      "reason": {
        "en": "Domain means allowed inputs; range means possible outputs. Sine repeats every «2\\pi», so the unrestricted graph has no unique inverse. On «[-\\pi/2,\\pi/2]» it rises from −1 to 1. Swapping input and output reflects that branch across «y=x». Angles are in radians: «\\pi/2=90^\\circ». The superscript −1 means inverse function here, not the reciprocal «1/\\sin x».",
        "ta": "சார்பகம் என்பது அனுமதிக்கப்பட்ட உள்ளீடுகள்; வீச்சகம் என்பது கிடைக்கக்கூடிய வெளியீடுகள். சைன் «2\\pi» இடைவெளியில் மீண்டும் வருவதால் முழு வரைபடத்திற்குத் தனித்த நேர்மாறு கிடையாது. «[-\\pi/2,\\pi/2]»-இல் −1 முதல் 1 வரை ஏறுகிறது. உள்ளீடு, வெளியீட்டை மாற்றினால் இக்கிளை «y=x» கோட்டைப் பொறுத்து எதிரொளிக்கிறது. «\\pi/2=90^\\circ». இங்கு −1 என்பது நேர்மாறு; «1/\\sin x» என்ற தலைகீழி அன்று."
      },
      "example": {
        "en": "Find «\\sin^{-1}(-\\tfrac12)». Since «\\sin(\\pi/6)=1/2» and sine is odd, «\\sin(-\\pi/6)=-1/2». The angle «-\\pi/6» is in the principal interval, so it is the answer.",
        "ta": "«\\sin^{-1}(-\\tfrac12)»-ஐக் காண்க. «\\sin(\\pi/6)=1/2», சைன் ஒற்றைச் சார்பு என்பதால் «\\sin(-\\pi/6)=-1/2». «-\\pi/6» முதன்மை இடைவெளிக்குள் இருப்பதால் அதுவே விடை."
      },
      "exam": {
        "en": "Check the input first: «\\sin^{-1}2» has no real value. Write the principal interval before choosing the angle. Sine, cosine, secant and cosecant repeat every «2\\pi»; tangent and cotangent repeat every «\\pi».",
        "ta": "முதலில் உள்ளீட்டைச் சரிபார்க்கவும்: «\\sin^{-1}2»-க்கு மெய் மதிப்பு இல்லை. கோணத்தைத் தேர்ந்தெடுக்கும் முன் முதன்மை இடைவெளியை எழுதுக. சைன், கொசைன், சீகண்ட், கொசீகண்ட் ஆவர்த்தனம் «2\\pi»; டேன்ஜென்ட், கோடேன்ஜென்ட் ஆவர்த்தனம் «\\pi»."
      },
      "check": {
        "en": "Which is «\\sin^{-1}(1)»? A: «0». B: «\\pi/2». C: «\\pi». D: «3\\pi/2».",
        "ta": "«\\sin^{-1}(1)» எது? A: «0». B: «\\pi/2». C: «\\pi». D: «3\\pi/2»."
      },
      "answer": {
        "en": "B. «\\pi/2» is in the principal interval and «\\sin(\\pi/2)=1».",
        "ta": "B. «\\pi/2» முதன்மை இடைவெளியில் உள்ளது; «\\sin(\\pi/2)=1»."
      },
      "scene": "inverse",
      "exercise": "4.1"
    },
    {
      "chapter": 4,
      "route": "concept/g12-ch4-inverse-cosine",
      "id": "g12-ch4-inverse-cosine",
      "sections": [
        "4.4"
      ],
      "title": {
        "en": "Inverse cosine: from value to angle",
        "ta": "நேர்மாறு கொசைன்: மதிப்பிலிருந்து கோணம்"
      },
      "opening": {
        "en": "Cosine measures the horizontal coordinate on the unit circle. A negative cosine gives a principal angle between «\\pi/2» and «\\pi». Inverse cosine never returns a negative angle.",
        "ta": "அலகு வட்டத்தில் கொசைன் கிடை ஆயத்தைக் குறிக்கிறது. கொசைன் குறை எனில் முதன்மைக் கோணம் «\\pi/2»-க்கும் «\\pi»-க்கும் இடையில் இருக்கும். நேர்மாறு கொசைன் குறைக் கோணத்தைத் தராது."
      },
      "rules": [
        "\\cos^{-1}x:\\ [-1,1]\\to[0,\\pi]",
        "\\cos^{-1}(-x)=\\pi-\\cos^{-1}x",
        "\\cos^{-1}0=\\tfrac{\\pi}{2}"
      ],
      "reason": {
        "en": "On «[0,\\pi]», cosine decreases from 1 to −1 without repeating a value. Reflect this branch across «y=x». The inverse graph decreases from «(-1,\\pi)» through «(0,\\pi/2)» to «(1,0)». Both endpoints are included.",
        "ta": "«[0,\\pi]»-இல் கொசைன் ஒரே மதிப்பை மீண்டும் எடுக்காமல் 1 முதல் −1 வரை இறங்குகிறது. இக்கிளையை «y=x» கோட்டைப் பொறுத்து எதிரொளிக்கவும். நேர்மாறு வரைபடம் «(-1,\\pi)»-இலிருந்து «(0,\\pi/2)» வழியாக «(1,0)» வரை இறங்குகிறது. இரு முனைகளும் சேர்க்கப்பட்டுள்ளன."
      },
      "example": {
        "en": "Find «\\cos^{-1}(-\\sqrt3/2)». Since «\\cos(\\pi/6)=\\sqrt3/2», use the supplementary angle «\\pi-\\pi/6=5\\pi/6». Its cosine is negative and it lies in «[0,\\pi]».",
        "ta": "«\\cos^{-1}(-\\sqrt3/2)»-ஐக் காண்க. «\\cos(\\pi/6)=\\sqrt3/2» என்பதால் «\\pi-\\pi/6=5\\pi/6»-ஐ எடுத்துக்கொள்க. அதன் கொசைன் குறை; அது «[0,\\pi]»-இல் உள்ளது."
      },
      "exam": {
        "en": "For negative cosine, choose a quadrant-II angle (or the endpoint π). Never assume «\\cos^{-1}(-x)=-\\cos^{-1}x».",
        "ta": "குறைக் கொசைனுக்கு இரண்டாம் கால்பகுதிக் கோணத்தை (அல்லது π முனையை) தேர்ந்தெடுக்கவும். «\\cos^{-1}(-x)=-\\cos^{-1}x» எனக் கருத வேண்டாம்."
      },
      "check": {
        "en": "What is «\\cos^{-1}(-1)»? A: «0». B: «-\\pi». C: «\\pi». D: «\\pi/2».",
        "ta": "«\\cos^{-1}(-1)» எது? A: «0». B: «-\\pi». C: «\\pi». D: «\\pi/2»."
      },
      "answer": {
        "en": "C. «\\cos\\pi=-1» and «\\pi» is in the principal range.",
        "ta": "C. «\\cos\\pi=-1»; «\\pi» முதன்மை வீச்சகத்தில் உள்ளது."
      },
      "scene": "prismInverseCosine",
      "practiceConcept": "g12-ch4-principal-inverse-branches",
      "exercise": "4.2"
    },
    {
      "chapter": 4,
      "route": "concept/g12-ch4-inverse-tangent",
      "id": "g12-ch4-inverse-tangent",
      "sections": [
        "4.5"
      ],
      "title": {
        "en": "Inverse tangent: every real input",
        "ta": "நேர்மாறு டேன்ஜென்ட்: அனைத்து மெய் உள்ளீடுகள்"
      },
      "opening": {
        "en": "Tangent is the slope associated with an angle: «\\tan\\theta=\\sin\\theta/\\cos\\theta» when cosine is nonzero. Inverse tangent asks which principal angle gives that slope. Even a huge slope gives an angle smaller than «\\pi/2».",
        "ta": "கொசைன் பூச்சியமல்லாதபோது «\\tan\\theta=\\sin\\theta/\\cos\\theta» என்பது கோணத்தின் சாய்வு. அந்தச் சாய்வைத் தரும் முதன்மைக் கோணத்தை நேர்மாறு டேன்ஜென்ட் காண்கிறது. மிகப் பெரிய சாய்வுக்கும் «\\pi/2»-ஐ விடச் சிறிய கோணமே கிடைக்கும்."
      },
      "rules": [
        "\\tan^{-1}:\\mathbb R\\to(-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2})",
        "\\tan^{-1}(-x)=-\\tan^{-1}x",
        "\\tan^{-1}1=\\tfrac{\\pi}{4}"
      ],
      "reason": {
        "en": "On «(-\\pi/2,\\pi/2)», tangent increases continuously through all real values. The inverse curve crosses the origin and approaches «y=\\pm\\pi/2» without touching either horizontal asymptote. The endpoints are excluded because cosine is zero there.",
        "ta": "«(-\\pi/2,\\pi/2)»-இல் டேன்ஜென்ட் அனைத்து மெய் மதிப்புகளையும் எடுத்து ஏறுகிறது. நேர்மாறு வளைவரை ஆதிப்புள்ளி வழியாகச் சென்று «y=\\pm\\pi/2» கிடைத் தொலைத்தொடுகோடுகளைத் தொடாமல் அணுகுகிறது. முனைகளில் கொசைன் பூச்சியமாதலால் அவை விலக்கப்படுகின்றன."
      },
      "example": {
        "en": "Find «\\tan^{-1}(-\\sqrt3)». Since «\\tan(\\pi/3)=\\sqrt3» and tangent is odd, «\\tan(-\\pi/3)=-\\sqrt3». The angle «-\\pi/3» lies inside the principal interval.",
        "ta": "«\\tan^{-1}(-\\sqrt3)»-ஐக் காண்க. «\\tan(\\pi/3)=\\sqrt3», டேன்ஜென்ட் ஒற்றைச் சார்பு என்பதால் «\\tan(-\\pi/3)=-\\sqrt3». «-\\pi/3» முதன்மை இடைவெளிக்குள் உள்ளது."
      },
      "exam": {
        "en": "Every real input is allowed, but neither «-\\pi/2» nor «\\pi/2» is an output. Parentheses exclude endpoints; square brackets include them.",
        "ta": "அனைத்து மெய் உள்ளீடுகளும் அனுமதிக்கப்படும்; ஆனால் «-\\pi/2», «\\pi/2» இரண்டும் வெளியீடுகளல்ல. வட்ட அடைப்புக்குறி முனைகளை விலக்கும்; சதுர அடைப்புக்குறி சேர்க்கும்."
      },
      "check": {
        "en": "What is the range of «\\tan^{-1}x»? A: «[0,\\pi]». B: «[-\\pi/2,\\pi/2]». C: «(-\\pi/2,\\pi/2)». D: «\\mathbb R».",
        "ta": "«\\tan^{-1}x»-ன் வீச்சகம் எது? A: «[0,\\pi]». B: «[-\\pi/2,\\pi/2]». C: «(-\\pi/2,\\pi/2)». D: «\\mathbb R»."
      },
      "answer": {
        "en": "C. Tangent is undefined at both endpoints.",
        "ta": "C. இரு முனைகளிலும் டேன்ஜென்ட் வரையறுக்கப்படவில்லை."
      },
      "scene": "prismInverseTangent",
      "practiceConcept": "g12-ch4-principal-inverse-branches",
      "exercise": "4.3"
    },
    {
      "chapter": 4,
      "route": "concept/g12-ch4-reciprocal-trig-inverses",
      "id": "g12-ch4-reciprocal-trig-inverses",
      "sections": [
        "4.6",
        "4.7",
        "4.8"
      ],
      "title": {
        "en": "Three more inverses: cosecant, secant and cotangent",
        "ta": "மேலும் மூன்று நேர்மாறுகள்: கொசீகண்ட், சீகண்ட், கோடேன்ஜென்ட்"
      },
      "opening": {
        "en": "Cosecant, secant and cotangent come from reciprocals of sine, cosine and tangent where defined. Their inverse functions return angles. First check whether the given trigonometric value is possible.",
        "ta": "வரையறுக்கப்பட்ட இடங்களில் சைன், கொசைன், டேன்ஜென்ட் ஆகியவற்றின் தலைகீழிகள் கொசீகண்ட், சீகண்ட், கோடேன்ஜென்ட். அவற்றின் நேர்மாறுகள் கோணங்களைத் தரும். கொடுக்கப்பட்ட மதிப்பு சாத்தியமா என முதலில் சரிபார்க்கவும்."
      },
      "rules": [
        "\\csc^{-1}x=\\sin^{-1}(1/x),\\quad |x|\\ge1",
        "\\csc^{-1}x\\in[-\\pi/2,\\pi/2]\\setminus\\{0\\}",
        "\\sec^{-1}x=\\cos^{-1}(1/x),\\quad |x|\\ge1",
        "\\sec^{-1}x\\in[0,\\pi]\\setminus\\{\\pi/2\\}",
        "\\cot^{-1}:\\mathbb R\\to(0,\\pi)",
        "\\cot^{-1}x=\\pi/2-\\tan^{-1}x"
      ],
      "reason": {
        "en": "Since «|\\sin\\theta|\\le1» and «|\\cos\\theta|\\le1», their nonzero reciprocals have magnitude at least 1. Inverse cosecant and secant therefore have domain «(-\\infty,-1]\\cup[1,\\infty)». Inverse cosecant never returns 0; inverse secant never returns «\\pi/2». Cotangent decreases through all real values on «(0,\\pi)» and is zero at «\\pi/2».",
        "ta": "«|\\sin\\theta|\\le1», «|\\cos\\theta|\\le1» என்பதால் பூச்சியமற்ற மதிப்புகளின் தலைகீழிகளின் தனிமதிப்பு குறைந்தது 1. நேர்மாறு கொசீகண்ட், சீகண்டின் சார்பகம் «(-\\infty,-1]\\cup[1,\\infty)». நேர்மாறு கொசீகண்ட் 0-ஐத் தராது; நேர்மாறு சீகண்ட் «\\pi/2»-ஐத் தராது. கோடேன்ஜென்ட் «(0,\\pi)»-இல் அனைத்து மெய் மதிப்புகளையும் எடுத்து இறங்குகிறது; «\\pi/2»-இல் பூச்சியம்."
      },
      "example": {
        "en": "«\\sec^{-1}(-2)=\\cos^{-1}(-1/2)=2\\pi/3». Also «\\cot^{-1}(-1)=\\pi/2-\\tan^{-1}(-1)=3\\pi/4». Both angles obey their principal ranges.",
        "ta": "«\\sec^{-1}(-2)=\\cos^{-1}(-1/2)=2\\pi/3». மேலும் «\\cot^{-1}(-1)=\\pi/2-\\tan^{-1}(-1)=3\\pi/4». இரு கோணங்களும் அவற்றின் முதன்மை வீச்சகங்களுக்குள் உள்ளன."
      },
      "exam": {
        "en": "Inverse cotangent accepts zero: «\\cot^{-1}0=\\pi/2». Do not use «\\tan^{-1}(1/x)» blindly for negative or zero inputs. Inverse secant and cosecant are undefined for «|x|<1».",
        "ta": "நேர்மாறு கோடேன்ஜென்ட் பூச்சியத்தை ஏற்கும்: «\\cot^{-1}0=\\pi/2». குறை அல்லது பூச்சிய உள்ளீடுகளுக்கு «\\tan^{-1}(1/x)»-ஐ அப்படியே பயன்படுத்த வேண்டாம். «|x|<1» எனில் நேர்மாறு சீகண்ட், கொசீகண்ட் வரையறுக்கப்படவில்லை."
      },
      "check": {
        "en": "What is «\\cot^{-1}(-1)»? A: «-\\pi/4». B: «\\pi/4». C: «3\\pi/4». D: «\\pi».",
        "ta": "«\\cot^{-1}(-1)» எது? A: «-\\pi/4». B: «\\pi/4». C: «3\\pi/4». D: «\\pi»."
      },
      "answer": {
        "en": "C. «\\cot(3\\pi/4)=-1» and «3\\pi/4\\in(0,\\pi)».",
        "ta": "C. «\\cot(3\\pi/4)=-1»; «3\\pi/4\\in(0,\\pi)»."
      },
      "scene": "prismReciprocalInverses",
      "exercise": "4.4"
    },
    {
      "chapter": 4,
      "route": "concept/g12-ch4-angle-folding",
      "id": "g12-ch4-angle-folding",
      "sections": [
        "4.9"
      ],
      "title": {
        "en": "Angle folding: find the principal value",
        "ta": "கோண மடிப்பு: முதன்மை மதிப்பைக் காண்க"
      },
      "opening": {
        "en": "An inverse function returns the chosen principal angle, not necessarily the angle supplied originally. Outside the chosen interval, find the angle inside it with the same trigonometric value.",
        "ta": "நேர்மாறு சார்பு முதலில் கொடுத்த கோணத்தையே எப்போதும் தருவதில்லை; தேர்ந்தெடுக்கப்பட்ட முதன்மைக் கோணத்தையே தரும். முதன்மை இடைவெளிக்கு வெளியே உள்ள கோணத்திற்கு அதே முக்கோணவியல் மதிப்புடைய உள்கோணத்தைக் காண வேண்டும்."
      },
      "rules": [
        "\\sin^{-1}(\\sin\\theta)=\\theta",
        "\\text{only if }-\\pi/2\\le\\theta\\le\\pi/2",
        "\\cos^{-1}(\\cos\\theta)=\\theta,\\quad 0\\le\\theta\\le\\pi",
        "\\tan^{-1}(\\tan\\theta)=\\theta,\\quad |\\theta|<\\pi/2"
      ],
      "reason": {
        "en": "Use periodicity to reduce the angle, then choose the angle in the appropriate principal range with the same sine, cosine or tangent. Exclude angles where tangent is undefined. Since «\\sin(\\pi-\\theta)=\\sin\\theta», a quadrant-II angle can fold into quadrant I.",
        "ta": "ஆவர்த்தனத்தால் கோணத்தைக் குறைத்து, அதே சைன், கொசைன் அல்லது டேன்ஜென்ட் மதிப்புடைய முதன்மைக் கோணத்தைத் தேர்ந்தெடுக்கவும். டேன்ஜென்ட் வரையறுக்கப்படாத கோணங்களை விலக்கவும். «\\sin(\\pi-\\theta)=\\sin\\theta» என்பதால் இரண்டாம் கால்பகுதிக் கோணத்தை முதல் கால்பகுதிக்கு மாற்றலாம்."
      },
      "example": {
        "en": "Evaluate «\\sin^{-1}(\\sin(5\\pi/6))». Sine is «1/2». The angle «\\pi/6» lies in «[-\\pi/2,\\pi/2]» and has sine «1/2». The result is «\\pi/6», not «5\\pi/6».",
        "ta": "«\\sin^{-1}(\\sin(5\\pi/6))»-ஐ மதிப்பிடுக. சைன் மதிப்பு «1/2». «\\pi/6» என்பது «[-\\pi/2,\\pi/2]»-இல் உள்ளது; அதன் சைன் «1/2». எனவே விடை «\\pi/6»; «5\\pi/6» அன்று."
      },
      "exam": {
        "en": "Write the principal range, find the equivalent angle inside it, and verify the trigonometric value. Never cancel the inverse symbol automatically.",
        "ta": "முதன்மை வீச்சகத்தை எழுதுக; அதற்குள் சம மதிப்புடைய கோணத்தைக் காண்க; முக்கோணவியல் மதிப்பு பொருந்துகிறதா எனச் சரிபார்க்கவும். நேர்மாறை தானாக நீக்க வேண்டாம்."
      },
      "check": {
        "en": "Find «\\tan^{-1}(\\tan(3\\pi/4))». A: «3\\pi/4». B: «-\\pi/4». C: «\\pi/4». D: «0».",
        "ta": "«\\tan^{-1}(\\tan(3\\pi/4))»-ஐக் காண்க. A: «3\\pi/4». B: «-\\pi/4». C: «\\pi/4». D: «0»."
      },
      "answer": {
        "en": "B. Subtract «\\pi» to get «-\\pi/4», in the tangent principal range.",
        "ta": "B. «\\pi»-ஐக் கழித்தால் «-\\pi/4» கிடைக்கும்; அது டேன்ஜென்ட்டின் முதன்மை வீச்சகத்தில் உள்ளது."
      },
      "scene": "principalIdentity",
      "practiceConcept": "g12-ch4-principal-inverse-branches",
      "exercise": "4.4"
    },
    {
      "chapter": 4,
      "route": "concept/g12-ch4-inverse-trig-identities",
      "id": "g12-ch4-inverse-trig-identities",
      "sections": [
        "4.10"
      ],
      "title": {
        "en": "Inverse identities: check the branch before simplifying",
        "ta": "நேர்மாறு முற்றொருமைகள்: சுருக்கும் முன் கிளையைச் சரிபார்க்கவும்"
      },
      "opening": {
        "en": "Identities connect inverse functions. A trigonometric equation identifies the sine, cosine or tangent of an angle; the principal range identifies the angle itself. This matters when adding two inverse tangents.",
        "ta": "முற்றொருமைகள் நேர்மாறு சார்புகளைத் தொடர்புபடுத்துகின்றன. முக்கோணவியல் சமன்பாடு கோணத்தின் சைன், கொசைன் அல்லது டேன்ஜென்ட்டைத் தரும்; முதன்மை வீச்சகம் சரியான கோணத்தைத் தெரிவு செய்கிறது. இரு நேர்மாறு டேன்ஜென்ட்களைக் கூட்டும்போது இது முக்கியம்."
      },
      "rules": [
        "\\sin^{-1}x+\\cos^{-1}x=\\tfrac{\\pi}{2}",
        "-1\\le x\\le1",
        "\\tan^{-1}x+\\cot^{-1}x=\\tfrac{\\pi}{2}",
        "\\sec^{-1}x+\\csc^{-1}x=\\tfrac{\\pi}{2},\\quad |x|\\ge1",
        "\\tan(A+B)=\\dfrac{\\tan A+\\tan B}{1-\\tan A\\tan B}"
      ],
      "reason": {
        "en": "Let «A=\\sin^{-1}x». Then «\\cos(\\pi/2-A)=x» and «\\pi/2-A\\in[0,\\pi]». Thus «\\cos^{-1}x=\\pi/2-A». For «A=\\tan^{-1}x», «B=\\tan^{-1}y», the direct inverse-tangent sum formula works if «xy<1». For «xy>1», add «\\pi» if both inputs are positive and subtract «\\pi» if both are negative. If «xy=1», the sum is «\\pi/2» for positive inputs and «-\\pi/2» for negative inputs. For subtraction replace «y» by «-y».",
        "ta": "«A=\\sin^{-1}x» என்க. «\\cos(\\pi/2-A)=x», «\\pi/2-A\\in[0,\\pi]». எனவே «\\cos^{-1}x=\\pi/2-A». «A=\\tan^{-1}x», «B=\\tan^{-1}y» எனில் «xy<1»-க்கு நேரடிக் கூட்டல் சூத்திரம் பொருந்தும். «xy>1»-க்கு இரு உள்ளீடுகளும் மிகை எனில் «\\pi» கூட்டவும்; குறை எனில் «\\pi» கழிக்கவும். «xy=1»-க்கு மிகை உள்ளீடுகளின் கூடுதல் «\\pi/2», குறை உள்ளீடுகளின் கூடுதல் «-\\pi/2». கழித்தலுக்கு «y»-க்குப் பதிலாக «-y»-ஐப் பயன்படுத்துக."
      },
      "example": {
        "en": "Find «\\tan^{-1}(1/2)+\\tan^{-1}(1/3)». The product is «1/6<1», so use the direct formula. The tangent of the sum is «(1/2+1/3)/(1-1/6)=1». The positive sum is less than «\\pi/2», so it equals «\\pi/4».",
        "ta": "«\\tan^{-1}(1/2)+\\tan^{-1}(1/3)»-ஐக் காண்க. பெருக்கல் «1/6<1» என்பதால் நேரடிச் சூத்திரத்தைப் பயன்படுத்துக. கூடுதலின் டேன்ஜென்ட் «(1/2+1/3)/(1-1/6)=1». மிகைக் கூடுதல் «\\pi/2»-ஐ விடக் குறைவு; எனவே «\\pi/4»."
      },
      "exam": {
        "en": "Calculate «xy» first. If «1-xy=0», do not divide. For «\\tan^{-1}2+\\tan^{-1}2», the sum lies between «\\pi/2» and «\\pi», so it equals «\\pi+\\tan^{-1}(-4/3)».",
        "ta": "முதலில் «xy»-ஐக் கணக்கிடுக. «1-xy=0» எனில் வகுக்க வேண்டாம். «\\tan^{-1}2+\\tan^{-1}2»-ன் கூடுதல் «\\pi/2»-க்கும் «\\pi»-க்கும் இடையே உள்ளது; எனவே «\\pi+\\tan^{-1}(-4/3)»."
      },
      "check": {
        "en": "Find «\\sin^{-1}(-1)+\\cos^{-1}(-1)». A: «-\\pi/2». B: «0». C: «\\pi/2». D: «\\pi».",
        "ta": "«\\sin^{-1}(-1)+\\cos^{-1}(-1)»-ஐக் காண்க. A: «-\\pi/2». B: «0». C: «\\pi/2». D: «\\pi»."
      },
      "answer": {
        "en": "C. «-\\pi/2+\\pi=\\pi/2». The identity also works at endpoints.",
        "ta": "C. «-\\pi/2+\\pi=\\pi/2». முனைகளிலும் முற்றொருமை பொருந்தும்."
      },
      "scene": "prismInverseComplement",
      "exercise": "4.5"
    }
  ]);

  // Chapter 5 partial PRISM release: preserve all existing Infinity lessons.
  lessons.push(...[
  {
    "id": "g12-ch5-circle-standard-equation",
    "chapter": 5,
    "route": "concept/g12-ch5-circle-standard-equation",
    "sections": [
      "5.2"
    ],
    "title": {
      "en": "A circle: discover its equation",
      "ta": "வட்டம்: அதன் சமன்பாட்டைக் கண்டறிதல்"
    },
    "opening": {
      "en": "A circle is the set of all points «P(x,y)» at a fixed positive distance «r» from a fixed centre «C(h,k)». The radius is a length, not a squared length. Imagine moving P while keeping the length CP unchanged.",
      "ta": "நிலையான மையம் «C(h,k)»-இலிருந்து ஒரே நேர்மத் தொலைவு «r»-இல் உள்ள அனைத்துப் புள்ளிகள் «P(x,y)»-இன் கணமே வட்டம். ஆரம் ஒரு நீளம்; அதன் வர்க்கம் அன்று. CP-ன் நீளம் மாறாமல் P-ஐ நகர்த்துவதாகக் கற்பனை செய்க."
    },
    "rules": [
      "CP=\\sqrt{(x-h)^2+(y-k)^2}",
      "(x-h)^2+(y-k)^2=r^2,\\quad r>0",
      "C=(0,0)\\implies x^2+y^2=r^2"
    ],
    "reason": {
      "en": "Draw a horizontal segment from C to «(x,k)» and a vertical segment from there to P. Their lengths are «|x-h|» and «|y-k|». By Pythagoras, the square of CP equals the sum of the squares of these two lengths. Since «CP=r», we obtain the circle equation. Conversely, every point satisfying it has distance r from C. Changing h or k moves the centre; changing r changes the size.",
      "ta": "C-இலிருந்து «(x,k)» வரை கிடைக்கோட்டையும், அங்கிருந்து P வரை செங்குத்துக் கோட்டையும் வரைக. அவற்றின் நீளங்கள் «|x-h|», «|y-k|». பிதாகரஸ் தேற்றப்படி CP-ன் வர்க்கம் இவ்விரு நீளங்களின் வர்க்கங்களின் கூடுதலுக்குச் சமம். «CP=r» என்பதால் வட்டச் சமன்பாடு கிடைக்கிறது. மறுதலையாக, சமன்பாட்டை நிறைவு செய்யும் ஒவ்வொரு புள்ளியும் C-இலிருந்து r தொலைவில் இருக்கும். h அல்லது k மாறினால் மையம் நகரும்; r மாறினால் அளவு மாறும்."
    },
    "example": {
      "en": "Centre «(2,-1)», radius 5. Substitute «h=2,\\ k=-1,\\ r=5». Then «(x-2)^2+(y-(-1))^2=5^2». Simplify to «(x-2)^2+(y+1)^2=25». Verify: the point «(7,-1)» satisfies the equation because «5^2+0^2=25».",
      "ta": "மையம் «(2,-1)», ஆரம் 5. «h=2,\\ k=-1,\\ r=5» எனப் பதிலிடுக. «(x-2)^2+(y-(-1))^2=5^2». சுருக்கினால் «(x-2)^2+(y+1)^2=25». சரிபார்ப்பு: «(7,-1)» என்ற புள்ளிக்கு «5^2+0^2=25» என்பதால் அது வட்டத்தில் உள்ளது."
    },
    "exam": {
      "en": "Write the standard form first. Inside each bracket subtract the corresponding centre coordinate. The right-hand side is «r^2», not r. If an equation gives 25, the radius is 5.",
      "ta": "முதலில் திட்ட வடிவத்தை எழுதுக. ஒவ்வொரு அடைப்புக்குறிக்குள்ளும் மையத்தின் தொடர்புடைய ஆயத்தொலைவைக் கழிக்கவும். வலப்புறம் «r^2» ஆகும்; r அன்று. வலப்புறம் 25 எனில் ஆரம் 5."
    },
    "check": {
      "en": "Centre «(-1,2)», radius 4. Which equation is correct? A: «(x-1)^2+(y+2)^2=16». B: «(x+1)^2+(y-2)^2=16». C: «(x+1)^2+(y-2)^2=4». D: «x^2+y^2=16».",
      "ta": "மையம் «(-1,2)», ஆரம் 4. சரியான சமன்பாடு எது? A: «(x-1)^2+(y+2)^2=16». B: «(x+1)^2+(y-2)^2=16». C: «(x+1)^2+(y-2)^2=4». D: «x^2+y^2=16»."
    },
    "answer": {
      "en": "B. Subtract −1 to obtain x+1; subtract 2 to obtain y−2. The radius squared is «4^2=16».",
      "ta": "B. −1-ஐக் கழித்தால் x+1; 2-ஐக் கழித்தால் y−2. ஆரத்தின் வர்க்கம் «4^2=16»."
    },
    "scene": "prismCircleStandard",
    "practiceConcept": "g12-ch5-circle-tangent-normal"
  },
  {
    "id": "g12-ch5-circle-general-equation",
    "chapter": 5,
    "route": "concept/g12-ch5-circle-general-equation",
    "sections": [
      "5.2"
    ],
    "title": {
      "en": "A circle in disguise: completing the square",
      "ta": "மறைந்திருக்கும் வட்டம்: முழு வர்க்கமாக்குதல்"
    },
    "opening": {
      "en": "An expanded circle equation hides its centre and radius. Completing the square reveals them. First ensure the coefficients of «x^2» and «y^2» are equal and nonzero, and there is no xy term; divide by the common coefficient to make both equal to 1.",
      "ta": "விரிக்கப்பட்ட வட்டச் சமன்பாட்டில் மையமும் ஆரமும் மறைந்திருக்கும். முழு வர்க்கமாக்குதல் அவற்றை வெளிப்படுத்தும். முதலில் «x^2», «y^2»-ன் கெழுக்கள் சமமாகவும் பூச்சியமற்றும் உள்ளனவா, xy உறுப்பு இல்லையா எனக் காண்க. பொதுக் கெழுவால் வகுத்து அவற்றை 1 ஆக்குக."
    },
    "rules": [
      "x^2+2gx+y^2+2fy+c=0",
      "(x+g)^2+(y+f)^2=g^2+f^2-c",
      "C=(-g,-f),\\quad r=\\sqrt{g^2+f^2-c}\\quad\\text{if }g^2+f^2-c>0"
    ],
    "reason": {
      "en": "Half the coefficient of x is g. Add «g^2» to make «x^2+2gx+g^2=(x+g)^2». Do the same for y with «f^2». Add both amounts to the right side too, to preserve equality. The new right side «s=g^2+f^2-c» is a squared distance. If s is positive, there is a real circle; if s is zero, only the centre satisfies the equation; if s is negative, no real point satisfies it.",
      "ta": "x-ன் கெழுவின் பாதி g. «g^2»-ஐக் கூட்டினால் «x^2+2gx+g^2=(x+g)^2». y-க்கும் «f^2»-ஐக் கூட்டுக. சமநிலையைப் பாதுகாக்க இரண்டையும் வலப்புறத்திலும் கூட்டுக. புதிய வலப்புறம் «s=g^2+f^2-c» என்பது தொலைவின் வர்க்கம். s மிகை எனில் மெய் வட்டம்; பூச்சியம் எனில் மையம் மட்டுமே தீர்வு; குறை எனில் மெய்ப் புள்ளி இல்லை."
    },
    "example": {
      "en": "Find the centre and radius of «x^2+y^2-6x+4y-12=0». Rearrange: «(x^2-6x)+(y^2+4y)=12». Half the linear coefficients gives −3 and 2; square them to get 9 and 4. Add both to each side: «(x-3)^2+(y+2)^2=12+9+4=25». Hence centre «(3,-2)» and radius 5.",
      "ta": "«x^2+y^2-6x+4y-12=0»-ன் மையத்தையும் ஆரத்தையும் காண்க. «(x^2-6x)+(y^2+4y)=12» என மாற்றுக. நேரியல் கெழுக்களின் பாதிகள் −3, 2; அவற்றின் வர்க்கங்கள் 9, 4. இருபுறமும் கூட்டினால் «(x-3)^2+(y+2)^2=12+9+4=25». எனவே மையம் «(3,-2)», ஆரம் 5."
    },
    "exam": {
      "en": "Read g and f as half the linear coefficients, not the full coefficients. Do not use the radius formula until the squared coefficients have been normalized. Check the sign of «g^2+f^2-c» before taking its square root.",
      "ta": "g, f என்பவை நேரியல் கெழுக்களின் பாதிகள்; முழுக் கெழுக்கள் அல்ல. வர்க்க உறுப்புகளின் கெழுக்களை 1 ஆக்கிய பிறகே ஆரச் சூத்திரத்தைப் பயன்படுத்துக. வர்க்க மூலம் எடுப்பதற்கு முன் «g^2+f^2-c»-ன் குறியைச் சரிபார்க்கவும்."
    },
    "check": {
      "en": "For «x^2+y^2+4x-6y-3=0», what are the centre and radius? A: «(2,-3),4». B: «(-2,3),16». C: «(-2,3),4». D: «(-4,6),4».",
      "ta": "«x^2+y^2+4x-6y-3=0»-ன் மையமும் ஆரமும் எவை? A: «(2,-3),4». B: «(-2,3),16». C: «(-2,3),4». D: «(-4,6),4»."
    },
    "answer": {
      "en": "C. «g=2,\\ f=-3,\\ c=-3». Centre «(-2,3)»; squared radius «4+9+3=16», hence radius 4.",
      "ta": "C. «g=2,\\ f=-3,\\ c=-3». மையம் «(-2,3)»; ஆரத்தின் வர்க்கம் «4+9+3=16», எனவே ஆரம் 4."
    },
    "scene": "prismCircleGeneral",
    "practiceConcept": "g12-ch5-circle-tangent-normal"
  },
  {
    "id": "g12-ch5-parabola-focus-directrix",
    "chapter": 5,
    "route": "concept/g12-ch5-parabola-focus-directrix",
    "sections": [
      "5.3"
    ],
    "title": {
      "en": "A parabola: the secret of two equal distances",
      "ta": "பரவளையம்: இரு சமத் தொலைவுகளின் இரகசியம்"
    },
    "opening": {
      "en": "A parabola is the set of points equally distant from a fixed point (focus) and a fixed line (directrix). Measure the distance to the line along a perpendicular. Start with «F(a,0)» and directrix «x=-a», where a is positive.",
      "ta": "ஒரு நிலையான புள்ளி (குவியம்), ஒரு நிலையான கோடு (இயக்குவரை) ஆகியவற்றிலிருந்து சமத் தொலைவில் உள்ள புள்ளிகளின் கணம் பரவளையம். கோட்டிலிருந்து தொலைவைச் செங்குத்தாக அளக்கவும். a மிகை எனக் கொண்டு குவியம் «F(a,0)», இயக்குவரை «x=-a» என அமைக்கவும்."
    },
    "rules": [
      "PF=\\sqrt{(x-a)^2+y^2}",
      "PQ=|x+a|",
      "PF=PQ\\implies y^2=4ax,\\quad a>0",
      "V=(0,0),\\ F=(a,0)",
      "L_1=(a,2a),\\quad L_2=(a,-2a)"
    ],
    "reason": {
      "en": "Let «P(x,y)» be on the curve and «Q(-a,y)» its perpendicular foot on the directrix. Both distances are nonnegative. Square their equality to get «(x-a)^2+y^2=(x+a)^2». Expanding gives «x^2-2ax+a^2+y^2=x^2+2ax+a^2». Cancel identical terms and add 2ax to both sides: «y^2=4ax». The curve opens right; the x-axis is its symmetry axis. The chord through F perpendicular to the axis is the latus rectum. Setting x=a gives «y=\\pm2a», so its length is «4a».",
      "ta": "வளைவரையில் «P(x,y)», இயக்குவரையில் அதன் செங்குத்து அடிப்புள்ளி «Q(-a,y)» என்க. இரு தொலைவுகளும் குறைவற்றவை. சமத்தை வர்க்கப்படுத்தினால் «(x-a)^2+y^2=(x+a)^2». விரித்தால் «x^2-2ax+a^2+y^2=x^2+2ax+a^2». சம உறுப்புகளை நீக்கி 2ax-ஐ இருபுறமும் கூட்டினால் «y^2=4ax». வளைவரை வலப்புறம் திறக்கும்; x-அச்சு அதன் சமச்சீர் அச்சு. குவியம் வழியாக அச்சுக்குச் செங்குத்தாகச் செல்லும் நாண் குவியநாண். x=a எனப் பதிலிட்டால் «y=\\pm2a»; அதன் நீளம் «4a»."
    },
    "example": {
      "en": "For «y^2=12x», compare with «y^2=4ax». Then «a=12/4=3». Vertex «(0,0)», focus «(3,0)», directrix «x=-3», latus rectum endpoints «(3,6)» and «(3,-6)», length 12. Verify the endpoint «(3,6)»: its distance to F is 6 and its distance to x=−3 is also 6.",
      "ta": "«y^2=12x»-ஐ «y^2=4ax»-உடன் ஒப்பிடுக. «a=12/4=3». உச்சி «(0,0)», குவியம் «(3,0)», இயக்குவரை «x=-3», குவியநாணின் முனைகள் «(3,6)», «(3,-6)», நீளம் 12. «(3,6)» முனையைச் சரிபார்க்கவும்: F-இலிருந்து தொலைவு 6; x=−3-இலிருந்தும் தொலைவு 6."
    },
    "exam": {
      "en": "The coefficient 12 is 4a, not a. Identify the squared variable and sign before choosing the opening direction. This lesson covers the right-opening standard form; the existing focus-and-directrix concept treats the other directions.",
      "ta": "12 என்ற கெழு 4a ஆகும்; a அன்று. திறக்கும் திசையைத் தேர்ந்தெடுக்கும் முன் வர்க்க உறுப்பையும் குறியையும் காண்க. இப்பாடம் வலப்புறம் திறக்கும் திட்ட வடிவத்தைக் குறிக்கிறது; மற்ற திசைகளை ஏற்கெனவே உள்ள குவியம், இயக்குவரை பாடத்தில் காணலாம்."
    },
    "check": {
      "en": "For «y^2=20x», find focus, directrix and latus rectum length. A: «(5,0),\\ x=-5,\\ 20». B: «(20,0),\\ x=-20,\\ 5». C: «(0,5),\\ y=-5,\\ 20». D: «(-5,0),\\ x=5,\\ 20».",
      "ta": "«y^2=20x»-ன் குவியம், இயக்குவரை, குவியநாணின் நீளம் காண்க. A: «(5,0),\\ x=-5,\\ 20». B: «(20,0),\\ x=-20,\\ 5». C: «(0,5),\\ y=-5,\\ 20». D: «(-5,0),\\ x=5,\\ 20»."
    },
    "answer": {
      "en": "A. «4a=20» gives a=5. The focus is 5 units right of the vertex and the directrix 5 units left. The length is 20.",
      "ta": "A. «4a=20» என்பதால் a=5. குவியம் உச்சிக்கு வலப்புறம் 5 அலகுகள்; இயக்குவரை இடப்புறம் 5 அலகுகள். நீளம் 20."
    },
    "scene": "prismParabola",
    "practiceConcept": "g12-ch5-focus-and-directrix"
  }
]);

  const figures = {
    'complex-lab-5': ['locus', pair(
      'The circle is centred at (2, −1). The segment from the centre to (5, −1) is 3 units long.',
      'வட்டத்தின் மையம் (2, −1). மையத்திலிருந்து (5, −1) வரையிலான கோட்டுத்துண்டின் நீளம் 3 அலகுகள்.')],
    'g12-ch2-complex-rotation': ['rotation', pair(
      'A clockwise quarter-turn maps (3, 2) to (2, −3). Doubling the distance gives (4, −6).',
      'கடிகாரத் திசையில் கால் சுற்று (3, 2)-ஐ (2, −3)-க்கு நகர்த்தும். தொலைவை இருமடங்காக்கினால் (4, −6).')],
    'g12-ch3-conjugate-roots': ['conjugates', pair(
      'The points (−1, 4) and (−1, −4) are both 4 units from the real axis on the same vertical line.',
      '(−1, 4), (−1, −4) ஒரே செங்குத்துக் கோட்டில் மெய் அச்சிலிருந்து 4 அலகுத் தொலைவில் உள்ளன.')]
  };
  for (const lesson of lessons) lesson.figure = figures[lesson.id];

  const byRoute = new Map(lessons.map(lesson => [lesson.route, lesson]));
  return Object.freeze({
    journey: chapter => lessons.filter(lesson => lesson.chapter === chapter),
    find: route => byRoute.get(route)
  });
})();
