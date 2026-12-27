'use strict';
// Chapter 2 • Complex Numbers • Volume I, revised 2025 (TN Samacheer Kalvi Grade 12).
// Authored independently against both 2025 EN (pp. 52–96, PDF 60–104) and TA (pp. 58–102, PDF 66–110) textbooks.
// @0, @1, ... are explicit inline math slots shared identically by English and Tamil prose.
window.ChapterTwoBook = (() => {
  const m = String.raw;
  const pair = (en, ta) => ({en, ta});
  const p = (en, ta, ...slots) => ({...pair(en, ta), slots});
  const eq = (tex, primary = false) => ({tex, primary});
  const key = tex => eq(tex, true);
  const section = (en, ta, ...blocks) => ({...pair(en, ta), blocks});
  const linkRef = (id, en, ta) => ({id, en, ta});
  const why = (enTitle, taTitle, ...blocks) => ({why: true, en: enTitle, ta: taTitle, blocks});
  const fig = (id, enCaption, taCaption) => ({figure: id, en: enCaption, ta: taCaption});

  const defEntry = (id, badgeEn, badgeTa, refEn, refTa, en, ta, sections) => ({
    id,
    badge: pair(badgeEn, badgeTa),
    ref: pair(refEn, refTa),
    en,
    ta,
    sections
  });

  const formulaEntry = (id, refEn, refTa, en, ta, sections, links = []) => ({
    id,
    ref: pair(refEn, refTa),
    en,
    ta,
    sections,
    links
  });

  const theoremEntry = (id, kindEn, kindTa, refEn, refTa, en, ta, statement, examProof, guruProof, helps, links = [], insight = null) => ({
    id,
    kind: pair(kindEn, kindTa),
    ref: pair(refEn, refTa),
    en,
    ta,
    statement,
    examProof,
    guruProof,
    helps,
    links,
    ...(insight ? {insight} : {})
  });

  const guruPart = (en, ta, ...blocks) => ({...pair(en, ta), blocks});

  // =========================================================================
  // 1. DEFINITIONS (10 entries: all 6 numbered definitions 2.1–2.6 +
  //    essential prescribed Chapter 2 definitions)
  // =========================================================================
  const definitions = [
    defEntry(
      'imaginary-unit',
      'Core Concept · §2.1', 'அடிப்படைக் கருத்து · §2.1',
      '§2.1–2.1.1, §2.2.3 · EN pp.53–54, 57 · TA pp.59–60, 63',
      '§2.1–2.1.1, §2.2.3 · EN பக்.53–54, 57 · TA பக்.59–60, 63',
      'Imaginary unit i', 'கற்பனை அலகு i',
      [
        section('Definition', 'வரையறை',
          key(m`i^2=-1,\qquad i=\sqrt{-1}`),
          p('The square of a real number is at least @0, so @1 has no real solution. We introduce @2 with square @3.',
            'மெய் எண்ணின் வர்க்கம் @0-க்குக் குறையாது. எனவே @1-க்கு மெய்யெண் தீர்வு இல்லை. வர்க்கம் @3 ஆக உள்ள @2 என்ற கற்பனை அலகை அறிமுகப்படுத்துகிறோம்.', '0','x^2+1=0','i','-1'),
          p('The principal square root of @0 is @1, above zero on the imaginary axis. Since @2 too, the equation has two solutions, @1 and @3.',
            '@0-இன் முதன்மை வர்க்கமூலம் கற்பனை அச்சில் ஆதிக்கு மேலுள்ள @1. @2 என்பதால் சமன்பாட்டின் இரு தீர்வுகள் @1 மற்றும் @3.', '-1','i','(-i)^2=-1','-i'),
          eq(m`x^2=-1\iff x=\pm i`),
          eq(m`(3i)^2=9i^2=-9`)),
        section('Powers of i', 'i-இன் அடுக்குகள்',
          eq(m`i^0=1,\quad i^1=i,\quad i^2=-1,\quad i^3=-i`),
          p('Multiply @0 by @1 to get @2. Since @3, the cycle repeats every four steps. Divide any integer exponent @4 by @5 with quotient @6 and non-negative remainder @7.',
            '@0-ஐ @1-ஆல் பெருக்கினால் @2 கிடைக்கும். @3 என்பதால் நான்கு அடுக்குகளுக்கு ஒருமுறை அதே மதிப்புகள் மீண்டும் வரும். முழு எண் அடுக்கு @4-ஐ @5-ஆல் வகுக்கும்போது ஈவு @6, குறையற்ற மீதி @7 என்க.',
            'i^2=-1','i','i^3=-i','i^4=(-1)^2=1','n','4','q','k'),
          eq(m`n=4q+k,\quad k\in\{0,1,2,3\}`),
          eq(m`i^n=(i^4)^q i^k=i^k`)),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          eq(m`\begin{aligned}7&=4(1)+3 & i^7&=i^3=-i\\-5&=4(-2)+3 & i^{-5}&=i^3=-i\end{aligned}`),
          p('A negative exponent gives a reciprocal. Check by multiplying back.',
            'குறை அடுக்கு பெருக்கல் நேர்மாறைக் குறிக்கும். பெருக்கிச் சரிபார்க்கலாம்.'),
          eq(m`i^{-1}=\dfrac{1}{i}=-i,\qquad i(-i)=1`)),
        section('A quarter-turn', 'கால் சுற்று',
          p('Start at @0. Each multiplication by @1 turns the point @2 anticlockwise about @3. Four turns bring it back.',
            '@0-இல் தொடங்குக. ஒவ்வொரு முறையும் @1-ஆல் பெருக்கும்போது புள்ளி @3-ஐ மையமாகக் கொண்டு கடிகாரச் சுழற்சிக்கு எதிராக @2 சுழலும். நான்கு முறை சுழன்றால் தொடக்கப் புள்ளியை அடையும்.',
            '1','i',m`90^\circ`,'0'),
          eq(m`\begin{array}{ccccc}&&i&&\\[.5em]&\swarrow&&\nwarrow&\\[.5em]-1&&0&&1\\[.5em]&\searrow&&\nearrow&\\[.5em]&&-i&&\end{array}`),
          p('For real @0 this turns @1 into @2. The origin stays fixed.',
            '@0 மெய் எண்கள் எனில் @1 என்ற புள்ளி @2 ஆக மாறும். ஆதிப்புள்ளி மாறாது.', 'x,y','(x,y)','(-y,x)'),
          eq(m`i(x+iy)=ix+i^2y=-y+ix`))
      ]
    ),

    defEntry(
      'rectangular-form',
      'Definition 2.1 · §2.2.1', 'வரையறை 2.1 · §2.2.1',
      '§2.2.1, Summary · EN pp.55, 95 · TA pp.61, 101',
      '§2.2.1, பாடச்சுருக்கம் · EN பக்.55, 95 · TA பக்.61, 101',
      'Rectangular form of a complex number', 'ஒரு கலப்பெண்ணின் செவ்வக வடிவம்',
      [
        section('Definition 2.1', 'வரையறை 2.1',
          key(m`z=x+iy,\qquad x,y\in\mathbb{R}`),
          p('@0 denotes all real numbers. The point @1 records the horizontal coordinate @2 and the vertical coordinate @3.',
            '@0 என்பது அனைத்து மெய் எண்களின் தொகுப்பு. @1 என்ற புள்ளியின் கிடைமட்ட ஆயம் @2, செங்குத்து ஆயம் @3.', m`\mathbb R`,'(x,y)','x','y')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('Read off the real part @0 and the imaginary part @1. The latter is the real coefficient of @2.',
            'மெய்ப் பகுதி @0. கற்பனைப் பகுதி @1 என்பது @2-இன் மெய்யெண் கெழு.', m`\operatorname{Re}(z)=x`, m`\operatorname{Im}(z)=y`,'i'),
          p('For @0 the number is real. For @1 it is non-real. For @2 it is purely imaginary. Only @3 lies on both axes.',
            '@0 எனில் அது மெய் எண். @1 எனில் அது மெய்யற்ற கலப்பெண். @2 எனில் அது முழுவதும் கற்பனை எண். @3 மட்டுமே இரு அச்சுகளிலும் அமையும்.',
            'y=0', m`y\ne0`, 'x=0','0=0+i0')),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('For @0, the real and imaginary parts are:', '@0 என்ற கலப்பெண்ணின் மெய் மற்றும் கற்பனைப் பகுதிகள்:', m`z=5-7i`),
          eq(m`\operatorname{Re}(5-7i)=5,\qquad \operatorname{Im}(5-7i)=-7`)),
        section('Why is the imaginary part real?', 'கற்பனைப் பகுதி ஏன் மெய்யெண்?',
          p('The two coordinates are real numbers. Multiply the second by @0 just once to recover the imaginary term.',
            'இரு ஆயங்களும் மெய்யெண்கள். கற்பனை உறுப்பைப் பெற இரண்டாவது ஆயத்தை @0-ஆல் ஒருமுறை பெருக்குக.', 'i'),
          eq(m`z=\operatorname{Re}(z)+i\operatorname{Im}(z)`),
          eq(m`5+i(-7)=5-7i`))
      ]
    ),

    defEntry(
      'equality',
      'Definition 2.2 · §2.2.1', 'வரையறை 2.2 · §2.2.1',
      '§2.2.1, Summary · EN pp.55, 95 · TA pp.61, 101',
      '§2.2.1, பாடச்சுருக்கம் · EN பக்.55, 95 · TA பக்.61, 101',
      'Equality of complex numbers', 'இரு கலப்பெண்களின் சமத்தன்மை',
      [
        section('Definition 2.2', 'வரையறை 2.2',
          key(m`x_1+iy_1=x_2+iy_2 \iff (x_1,y_1)=(x_2,y_2)`),
          p('Here @0 with real @1. The symbol @2 means “if and only if”. Both coordinates must match.',
            'இங்கு @0. இதில் @1 மெய் எண்கள். @2 என்பது தேவையானதும் போதுமானதுமான நிபந்தனையைக் குறிக்கும். இரு ஆயங்களும் முறையே சமமாக வேண்டும்.',
            m`z_j=x_j+iy_j\ (j=1,2)`,'x_j,y_j',m`\iff`)),
        section('Compare the two parts', 'இரு பகுதிகளையும் ஒப்பிடுக',
          eq(m`\begin{aligned}\operatorname{Re}(z_1)&=\operatorname{Re}(z_2)\\\operatorname{Im}(z_1)&=\operatorname{Im}(z_2)\end{aligned}`),
          p('Solve the two real equations together. For real @0, @1 exactly when @2 and @3.',
            'இரு மெய்யெண் சமன்பாடுகளையும் ஒருசேரத் தீர்க்கவும். @0 மெய் எண்கள் எனில் @1 ஆக இருக்கத் தேவையானதும் போதுமானதுமான நிபந்தனை @2 மற்றும் @3.',
            'x,y','x+iy=0','x=0','y=0')),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('If @0 with real @1, equating real and imaginary parts gives:', 'மெய் எண்கள் @1-க்கு @0 எனில் மெய் மற்றும் கற்பனைப் பகுதிகளைச் சமப்படுத்த:', m`\alpha+i\beta=-7+3i`, m`\alpha,\beta`),
          eq(m`\alpha=-7,\qquad \beta=3`))
      ]
    ),

    defEntry(
      'argand-plane',
      'Geometric Model · §2.2.2', 'வடிவியல் விளக்கம் · §2.2.2',
      '§2.2.2 · EN p.55 (PDF 63) · TA p.61 (PDF 69)',
      '§2.2.2 · EN பக்.55 (PDF 63) · TA பக்.61 (PDF 69)',
      'Argand plane (complex plane)', 'ஆர்கண்ட் தளம் (கலப்பெண் தளம்)',
      [
        section('Definition', 'வரையறை',
          key(m`z=x+iy \longleftrightarrow P(x,y) \longleftrightarrow \overrightarrow{OP}`),
          p('Start at the origin @0. Move @1 units horizontally and @2 vertically to reach @3. Negative coordinates mean left or down. The arrow from @4 to @3 is its position vector.',
            'ஆதிப்புள்ளி @0-இலிருந்து கிடைமட்டமாக @1 அலகுகளும் செங்குத்தாக @2 அலகுகளும் நகர்ந்தால் @3-ஐ அடையலாம். குறை ஆயங்கள் முறையே இடப்புறம் அல்லது கீழ்நோக்கிய நகர்வைக் குறிக்கும். @4-இலிருந்து @3 வரையுள்ள அம்புக்குறி அதன் நிலை வெக்டர்.',
            'O(0,0)','x','y','P','O')),
        section('Geometric view', 'வடிவியல் படம்',
          fig('argand',
            'Re and Im mark the real and imaginary axes. The length r measures distance from O. The angle θ gives direction from the positive real axis.',
            'Re, Im ஆகியவை முறையே மெய் அச்சையும் கற்பனை அச்சையும் குறிக்கும். r என்பது O-இலிருந்து உள்ள தொலைவு. θ என்பது மிகை மெய் அச்சிலிருந்து அளக்கப்படும் கோணம்.')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('The set of all complex numbers is denoted by @0. Real numbers lie on the horizontal axis (@1) and purely imaginary numbers lie on the vertical axis (@2).',
            'அனைத்துக் கலப்பெண்களின் கணம் @0 எனக் குறிக்கப்படும். மெய் எண்கள் கிடைமட்ட அச்சிலும் (@1) முழுவதும் கற்பனை எண்கள் செங்குத்து அச்சிலும் (@2) அமையும்.',
            m`\mathbb{C}`, 'y=0', 'x=0')),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('The numbers @0, @1, and @2 correspond respectively to the points @3, @4, and @5.',
            '@0, @1, @2 ஆகிய கலப்பெண்கள் முறையே @3, @4, @5 என்ற புள்ளிகளைக் குறிக்கின்றன.',
            '3-8i', '6', '-4i', '(3,-8)', '(6,0)', '(0,-4)'))
      ]
    ),

    defEntry(
      'conjugate',
      'Definition 2.3 · §2.4', 'வரையறை 2.3 · §2.4',
      '§2.4, Summary · EN pp.60–61, 95 · TA pp.66–67, 101',
      '§2.4, பாடச்சுருக்கம் · EN பக்.60–61, 95 · TA பக்.66–67, 101',
      'Complex conjugate', 'இணைக் கலப்பெண்',
      [
        section('Definition 2.3', 'வரையறை 2.3',
          key(m`\overline{z}=\overline{x+iy}=x-iy,\qquad x,y\in\mathbb{R}`),
          p('Keep the horizontal coordinate @0 and reverse the vertical coordinate @1. Points on the real axis stay fixed.',
            'கிடைமட்ட ஆயம் @0 மாறாது. செங்குத்து ஆயம் @1 மட்டும் குறி மாறும். மெய் அச்சிலுள்ள புள்ளிகள் இடம் மாறாது.', 'x','y')),
        section('Geometric view', 'வடிவியல் படம்',
          fig('conjugate',
            'Geometrically, z̄ = x − iy is the mirror reflection of z = x + iy across the real axis.',
            'வடிவியலாக, z̄ = x − iy என்பது மெய் அச்சைப் பொறுத்த z = x + iy-இன் பிரதிபலிப்பு ஆகும்.'),
          p('Conjugation changes only the imaginary sign; negation reverses both coordinate signs.', 'இணைக் கலப்பெண்ணைக் காணும்போது கற்பனைப் பகுதியின் குறி மட்டும் மாறும்; எதிர்மத்தைக் காணும்போது இரு ஆயங்களின் குறிகளும் மாறும்.'),
          eq(m`\begin{aligned}\overline{3+4i}&=3-4i\\-(3+4i)&=-3-4i\end{aligned}`),
          p('Conjugate and negative agree exactly on the imaginary axis, including zero. Real numbers are unchanged by conjugation.', 'ஆதிப்புள்ளி உட்படக் கற்பனை அச்சில் மட்டுமே இணைக் கலப்பெண்ணும் எதிர்மமும் சமம். மெய் எண்களின் இணைக் கலப்பெண் அதே எண்ணாகும்.')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('Reflecting twice restores the point, so @0. To divide by a non-zero number @1, multiply the numerator and denominator by @2 to make the denominator real.',
            'இருமுறை பிரதிபலித்தால் அதே புள்ளி கிடைப்பதால் @0. பூஜ்ஜியமற்ற @1-ஆல் வகுக்க, தொகுதியையும் பகுதியையும் @2-ஆல் பெருக்குக. பகுதி மெய் எண்ணாகும்.',
            m`\overline{\overline z}=z`,'z',m`\overline z`),
          eq(m`z\overline z=x^2+y^2=|z|^2`)),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('For @0, flipping the sign of the imaginary part gives:', '@0-இன் கற்பனைப் பகுதியின் குறியை மாற்ற:', 'z=2+5i'),
          eq(m`\overline{2+5i}=2-5i,\qquad (2+5i)(2-5i)=2^2+5^2=29`))
      ]
    ),

    defEntry(
      'modulus',
      'Definition 2.4 · §2.5', 'வரையறை 2.4 · §2.5',
      '§2.5, Summary · EN pp.66, 95 · TA pp.72, 101',
      '§2.5, பாடச்சுருக்கம் · EN பக்.66, 95 · TA பக்.72, 101',
      'Modulus of a complex number', 'ஒரு கலப்பெண்ணின் மட்டு மதிப்பு',
      [
        section('Definition 2.4', 'வரையறை 2.4',
          key(m`|z|=\sqrt{x^2+y^2}\ge 0`),
          p('For @0 with @1, the modulus is the distance from the origin to @2.',
            '@0, @1 எனில் ஆதியிலிருந்து @2 வரையுள்ள தொலைவே மட்டு மதிப்பு.', 'z=x+iy', m`x,y\in\mathbb R`, 'P(x,y)')),
        section('Geometric view', 'வடிவியல் படம்',
          fig('modulus',
            'The length of the hypotenuse OP is the distance from the origin to P(x, y).',
            'செங்கோண முக்கோணத்தின் கர்ணம் OP-இன் நீளம் ஆதியிலிருந்து P(x, y) வரையிலான தொலைவாகும்.')),
        section('Same distance, different numbers', 'ஒரே தொலைவு, வெவ்வேறு எண்கள்',
          fig('equal-modulus', 'Four distinct points on the circle of radius 5 centred at the origin have the same modulus.', 'ஆதியை மையமாகக் கொண்ட ஆரம் 5 உள்ள வட்டத்தின் நான்கு வெவ்வேறு புள்ளிகளும் ஒரே மட்டு மதிப்பைப் பெற்றுள்ளன.'),
          eq(m`\begin{aligned}|3+4i|=|-3+4i|&=5\\|3-4i|=|-3-4i|&=5\end{aligned}`),
          p('Modulus measures length, not direction. For @0, @1 is the modulus; @2 is its square.', '@0-இன் மட்டு மதிப்பு திசையைக் குறிக்காமல் நீளத்தைக் குறிக்கிறது. @1 அதன் மட்டு மதிப்பு; @2 அதன் வர்க்கம்.', 'z=3+4i', '|z|=5', '|z|^2=25')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('Pythagoras gives @0. A distance is non-negative and is zero only at the origin. On the real axis the modulus is ordinary absolute value.',
            'பிதாகரஸ் தேற்றத்தால் @0. தொலைவு குறையற்றது. ஆதியில் மட்டுமே அது பூஜ்ஜியம். மெய் அச்சில் மட்டு மதிப்பு என்பது தனிமதிப்பே.',
            m`|z|^2=x^2+y^2=z\overline z`),
          eq(m`|z|=0\iff z=0`)),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('For @0, square the real coordinates @1 and @2. The factor @3 is already accounted for in the formula.', '@0 எனில் மெய் ஆயங்களான @1 மற்றும் @2 ஆகியவற்றை வர்க்கப்படுத்துக. கற்பனைப் பகுதியுடன் @3-ஐச் சேர்க்க வேண்டாம்.', 'z=12-5i', 'x=12', 'y=-5', 'i'),
          eq(m`\begin{aligned}|12-5i|&=\sqrt{12^2+(-5)^2}\\&=\sqrt{169}=13\end{aligned}`))
      ]
    ),

    defEntry(
      'circle-locus',
      'Definition 2.5 · §2.6', 'வரையறை 2.5 · §2.6',
      '§2.6 · EN p.73 (PDF 81) · TA p.79 (PDF 87)',
      '§2.6 · EN பக்.73 (PDF 81) · TA பக்.79 (PDF 87)',
      'Circle in the complex plane', 'கலப்பெண் தளத்தில் வட்டம்',
      [
        section('Definition 2.5 (Circle)', 'வரையறை 2.5 (வட்டம்)',
          key(m`|z-z_0|=r,\qquad r>0`),
          p('Fix the centre @0 and let @1 vary. Subtracting @0 measures the displacement from the centre. Its length @2 must equal the radius @3.',
            'மையம் @0 நிலையானது. @1 மாறும் புள்ளி. @0-ஐக் கழித்தால் மையத்திலிருந்து உள்ள இடப்பெயர்ச்சி கிடைக்கும். அதன் நீளம் @2 ஆனது ஆரம் @3-க்குச் சமமாக வேண்டும்.', 'z_0','z','|z-z_0|','r')),
        section('Geometric view', 'வடிவியல் படம்',
          fig('circle',
            'Compare the distance from the centre z₀ to each point with the radius r.',
            'மையம் z₀-இலிருந்து ஒவ்வொரு புள்ளிக்கும் உள்ள தொலைவை ஆரம் r உடன் ஒப்பிடுக.')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('The unit circle @0 has centre @1. If @2, only the centre satisfies the equation. A negative radius gives no points.',
            'அலகு வட்டம் @0-இன் மையம் @1. @2 எனில் மையம் மட்டுமே சமன்பாட்டை நிறைவு செய்யும். ஆரம் குறை எண் எனில் எந்தப் புள்ளியும் கிடையாது.', '|z|=1','0','r=0')),
        section('Example', 'எடுத்துக்காட்டு',
          eq(m`|z-2-i|=3 \iff |z-(2+i)|=3`),
          p('The centre is @0 and the radius is @1.', 'மையம் @0, ஆரம் @1.', '(2,1)','3'))
      ]
    ),

    defEntry(
      'polar-form',
      'Definition 2.6 · §2.7.1–2.7.2', 'வரையறை 2.6 · §2.7.1–2.7.2',
      '§2.7.1–2.7.2, Summary · EN pp.76–77, 96 · TA pp.82–83, 102',
      '§2.7.1–2.7.2, பாடச்சுருக்கம் · EN பக்.76–77, 96 · TA பக்.82–83, 102',
      'Polar form and Euler’s form', 'துருவ வடிவமும் ஆய்லரின் வடிவமும்',
      [
        section('Definition 2.6', 'வரையறை 2.6',
          key(m`z=r(\cos\theta+i\sin\theta)=r\operatorname{cis}\theta=re^{i\theta}`),
          p('For @0, @1 gives the distance from the origin and @2 gives the direction. The abbreviation @3 means @4 by Euler’s formula.',
            '@0 எனில் @1 ஆதியிலிருந்து உள்ள தொலைவையும் @2 திசையையும் குறிக்கும். ஆய்லரின் சூத்திரப்படி @3 என்பது @4 ஆகும்.',
            m`z\ne0`, 'r=|z|>0', m`\theta`, m`\operatorname{cis}\theta`, m`\cos\theta+i\sin\theta=e^{i\theta}`)),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('For @0 the radius is zero and no direction is defined. For @1, reflection keeps the length and reverses the angle, so @2 has polar coordinates @3.',
            '@0 எனில் ஆரம் பூஜ்ஜியம். திசை வரையறுக்கப்படாது. @1 எனில் பிரதிபலிப்பில் நீளம் மாறாது, கோணத்தின் குறி மாறும். எனவே @2-இன் துருவ ஆயங்கள் @3.',
            'z=0',m`z\ne0`,m`\overline z`,m`(r,-\theta)`),
          eq(m`\begin{aligned}r&=\sqrt{x^2+y^2}\\x&=r\cos\theta,\quad y=r\sin\theta\end{aligned}`)),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('For @0 (first quadrant), @1 and @2:', 'முதல் கால்பகுதியில் உள்ள @0-க்கு @1 மற்றும் @2:', m`z=1+i\sqrt{3}`, m`r=\sqrt{1+3}=2`, m`\theta=\dfrac{\pi}{3}`),
          eq(m`1+i\sqrt{3}=2\left(\cos\dfrac{\pi}{3}+i\sin\dfrac{\pi}{3}\right)=2e^{i\pi/3}`))
      ]
    ),

    defEntry(
      'argument',
      'Core Concept · §2.7.1', 'அடிப்படைக் கருத்து · §2.7.1',
      '§2.7.1 · EN pp.76–77 (PDF 84–85) · TA pp.82–83 (PDF 90–91)',
      '§2.7.1 · EN பக்.76–77 (PDF 84–85) · TA பக்.82–83 (PDF 90–91)',
      'Argument and principal argument', 'வீச்சு மற்றும் முதன்மை வீச்சு',
      [
        section('Definition', 'வரையறை',
          key(m`\begin{aligned}&-\pi<\operatorname{Arg}(z)\le\pi\\&\arg(z)=\operatorname{Arg}(z)+2n\pi\ (n\in\mathbb{Z})\end{aligned}`),
          p('For @0, measure the angle from the positive real axis to the ray from the origin through @1. Anticlockwise is positive. Arguments differ by whole turns of @2 radians. The unique one in @3 is the principal argument @4.',
            '@0 எனில் மிகை மெய் அச்சிலிருந்து ஆதியையும் @1-ஐயும் இணைக்கும் கதிர் வரை கோணத்தை அளக்கவும். கடிகாரச் சுழற்சிக்கு எதிரான திசை மிகை. வீச்சுகளின் வேறுபாடு @2 ரேடியனின் முழு எண் மடங்கு. @3-இல் உள்ள ஒரே வீச்சே முதன்மை வீச்சு @4.',
            m`z\ne0`,'z',m`2\pi`,m`(-\pi,\pi]`,m`\operatorname{Arg}(z)`)),
        section('Geometric view', 'வடிவியல் படம்',
          fig('quadrants',
            'Off the axes, α is the acute angle to the nearest part of the real axis. Use the quadrant to find θ.',
            'அச்சுகளின் மீது அமையாத புள்ளிக்கு, அண்மையிலுள்ள மெய் அச்சுப் பகுதியுடன் அமையும் குறுங்கோணம் α. கால்பகுதியைக் கொண்டு θ-ஐக் காண்க.')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('At @0 there is no direction. On the negative real axis choose @1 because @2 is excluded. Off the axes use the inverse tangent for @3.',
            '@0-க்குத் திசை இல்லை. குறை மெய் அச்சில் @2 இடைவெளியில் சேராததால் @1-ஐத் தேர்ந்தெடுக்கவும். அச்சுகளுக்கு வெளியே @3 காண நேர்மாறு டேன்ஜென்ட் சார்பைப் பயன்படுத்துக.',
            'z=0',m`\pi`,m`-\pi`,m`\alpha`),
          eq(m`\alpha=\tan^{-1}\left|\dfrac{y}{x}\right|,\quad xy\ne0`),
          eq(m`\begin{aligned}\operatorname{Arg}(1)&=0, & \operatorname{Arg}(i)&=\dfrac{\pi}{2}\\\operatorname{Arg}(-1)&=\pi, & \operatorname{Arg}(-i)&=-\dfrac{\pi}{2}\end{aligned}`)),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('For @0 (third quadrant), @1 so @2:', 'மூன்றாம் கால்பகுதியில் உள்ள @0-க்கு @1 என்பதால் @2:', 'z=-1-i', m`\alpha=\tan^{-1}\!\left|\dfrac{-1}{-1}\right|=\dfrac{\pi}{4}`, m`\theta=\alpha-\pi`),
          eq(m`\operatorname{Arg}(-1-i)=\dfrac{\pi}{4}-\pi=-\dfrac{3\pi}{4}`))
      ]
    ),

    defEntry(
      'roots-of-unity',
      'Core Concept · §2.8.2–2.8.3', 'அடிப்படைக் கருத்து · §2.8.2–2.8.3',
      '§2.8.2–2.8.3, Summary · EN pp.86–88, 96 · TA pp.92–94, 102',
      '§2.8.2–2.8.3, பாடச்சுருக்கம் · EN பக்.86–88, 96 · TA பக்.92–94, 102',
      'nth roots and roots of unity', 'n-ஆம் படிமூலங்களும் ஒன்றின் படிமூலங்களும்',
      [
        section('Definition', 'வரையறை',
          key(m`w^n=z,\qquad n\in\mathbb{Z}^+`),
          p('Here @0 is a positive integer. Each solution @1 is an @0-th root of @2. Zero has just one distinct root, @3. When @4, the solutions are roots of unity.',
            '@0 ஒரு மிகை முழு எண். ஒவ்வொரு தீர்வு @1-ம் @2-இன் @0-ஆம் படிமூலம். பூஜ்ஜியத்திற்கு ஒரே படிமூலம் @3. @4 எனில் தீர்வுகள் ஒன்றின் படிமூலங்கள்.', 'n','w','z','0','z=1'),
          eq(m`\omega=e^{\frac{2\pi i}{n}},\qquad w_k=\omega^k`),
          eq(m`k=0,1,\ldots,n-1`),
          eq(m`w_k=\cos\dfrac{2k\pi}{n}+i\sin\dfrac{2k\pi}{n}`)),
        section('Geometric view', 'வடிவியல் படம்',
          fig('unity',
            'The cube roots 1, ω and ω² form an equilateral triangle on the unit circle.',
            'ஒன்றின் மூன்றாம் படிமூலங்கள் 1, ω, ω² ஆகியவை அலகு வட்டத்தின் மீது சமபக்க முக்கோணத்தின் உச்சிகளாக அமையும்.')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('Start at @2. Multiplying by @0 gives each successive root. This is a geometric progression on the unit circle @1.',
            '@2-இல் தொடங்கி ஒவ்வொரு முறையும் @0-ஆல் பெருக்க அடுத்த மூலம் கிடைக்கும். இவை @1 என்ற அலகு வட்டத்தின் மீது அமையும் பெருக்குத் தொடர்.', m`\omega`, '|w|=1','1'),
          p('Multiplying by @0 turns a point through @1. Starting at @2, we return to @2 for the first time after exactly @3 steps, so @0 is a primitive @3-th root of unity.',
            '@0-ஆல் பெருக்கும்போது @1 கோணம் திரும்புகிறோம். @2-இலிருந்து தொடங்கி முதன்முறையாக @2-க்குத் திரும்பச் சரியாக @3 படிகள் தேவை. எனவே @0 ஒன்றின் @3-ஆம் படிமூலங்களில் ஓர் ஆதி மூலம்.', m`\omega`, m`\dfrac{2\pi}{n}`, '1', 'n'),
          eq(m`n=1:\ \omega=1\qquad n=2:\ \omega=-1`),
          p('Only for @0 is @1 non-real. The @2 equally spaced points then form a regular polygon.',
            '@0 எனில் மட்டுமே @1 மெய்யற்ற எண். அப்போது சம இடைவெளியில் உள்ள @2 புள்ளிகள் ஒரு சீரான பலகோணத்தின் உச்சிகளாக அமையும்.', m`n\ge3`, m`\omega`, 'n')),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('For @0 (cube roots of unity), the three roots are @1 with:', '@0 (ஒன்றின் மூன்றாம் படிமூலங்கள்)-க்கு மூன்று மூலங்கள் @1; இங்கு:', 'n=3', m`1,\,\omega,\,\omega^2`),
          eq(m`\begin{aligned}\omega&=-\dfrac{1}{2}+i\dfrac{\sqrt{3}}{2}\\\omega^2&=-\dfrac{1}{2}-i\dfrac{\sqrt{3}}{2}\\1+\omega+\omega^2&=0\end{aligned}`))
      ]
    )
  ];

  // =========================================================================
  // 2. FORMULAS (10 textbook-ordered revision groups covering 100% of
  //    Summary S1–S11 + essential chapter formulas)
  // =========================================================================
  const principalRoot = m`\sqrt{z}=\sqrt{\dfrac{|z|+a}{2}}+i\,\dfrac{b}{|b|}\sqrt{\dfrac{|z|-a}{2}}`;
  const bothRoots = m`w^2=z\iff w=\pm\sqrt{z}`;
  const nthRoot = m`w_k=\sqrt[n]{r}\left(\cos\dfrac{\theta+2k\pi}{n}+i\sin\dfrac{\theta+2k\pi}{n}\right)`;
  const indices = m`k=0,1,\ldots,n-1`;
  const use = (en, ta, ...slots) => section('Quick application', 'சிறு பயன்பாடு', p(en, ta, ...slots));

  const formulas = [
    formulaEntry(
      'powers-of-i',
      '§2.1.1 · EN pp.53–54 · TA pp.59–60',
      '§2.1.1 · EN பக்.53–54 · TA பக்.59–60',
      'Powers of imaginary unit i', 'கற்பனை அலகு i-இன் அடுக்குகள்',
      [
        section('Core formulas', 'முக்கிய சூத்திரங்கள்',
          key(m`\begin{aligned}i^0&=1 & i^1&=i & i^2&=-1 & i^3&=-i\\i^{-4}&=1 & i^{-3}&=i & i^{-2}&=-1 & i^{-1}&=-i\end{aligned}`),
          eq(m`i^4=1,\qquad i^{-m}=\dfrac{1}{i^m}\quad(m=1,2,\ldots)`),
          eq(m`n=4q+k,\quad q,k\in\mathbb Z,\quad 0\le k<4`),
          eq(m`i^n=i^{4q+k}=i^k`),
          eq(m`i^n+i^{n+1}+i^{n+2}+i^{n+3}=0\qquad (n\in\mathbb{Z})`)),
        use('Use the column for the remainder. Since @0, @1. Since @2, @3.',
          'மீதிக்குரிய நிரலைப் பார்க்கவும். @0 என்பதால் @1. @2 என்பதால் @3.',
          '18=4(4)+2','i^{18}=-1','-5=4(-2)+3','i^{-5}=i^3=-i'),
        section('Symbols, conditions & exceptions', 'குறியீடுகள், நிபந்தனைகள் மற்றும் விதிவிலக்குகள்',
          p('The set @4 contains all integers. Divide @0 by @1 with quotient @2 and remainder @3.',
            'அனைத்து முழு எண்களின் தொகுப்பு @4. @0-ஐ @1-ஆல் வகுக்கும்போது ஈவு @2, மீதி @3 என்க.',
            'n','4','q',m`k\in\{0,1,2,3\}`,m`\mathbb Z`),
          why('Why four consecutive powers cancel', 'அடுத்தடுத்த நான்கு அடுக்குகளின் கூடுதல் ஏன் பூஜ்ஜியம்?',
            p('Factor out @0. Opposite terms cancel.', '@0-ஐப் பொதுக்காரணியாக எடுக்கவும். கூட்டல் நேர்மாறுகளின் கூடுதல் பூஜ்ஜியம்.', 'i^n'),
            eq(m`\begin{aligned}i^n(1+i+i^2+i^3)&=i^n(1+i-1-i)\\&=0\end{aligned}`)),
          why('Why can splitting a square root fail?', 'இரு குறை எண்களின் வர்க்கமூலங்களை ஒரே வர்க்கமூலக் குறிக்குள் பெருக்கலாமா?',
            p('For real @0 the rule @1 requires at least one factor to be non-negative. Compare these principal values.',
              '@0 மெய் எண்கள் எனில் @1 என்ற விதி பொருந்தக் குறைந்தது ஒரு காரணி குறையற்றதாக இருக்க வேண்டும். இந்த முதன்மை மதிப்புகளை ஒப்பிடுக.',
              'a,b',m`\sqrt a\sqrt b=\sqrt{ab}`),
            eq(m`\begin{aligned}\sqrt{-1}\sqrt{-1}&=i^2=-1\\\sqrt{(-1)(-1)}&=\sqrt{1}=1\end{aligned}`)))
      ],
      [
        linkRef('g12-ch2-example-2.1', 'Example 2.1', 'எடுத்துக்காட்டு 2.1'),
        linkRef('g12-ch2-ex2.1-q1', 'Exercise 2.1 Q1', 'பயிற்சி 2.1 வினா 1')
      ]
    ),

    formulaEntry(
      'complex-arithmetic',
      '§2.2.3, §2.3, Summary · EN pp.56–60, 95 · TA pp.62–66, 101',
      '§2.2.3, §2.3, பாடச்சுருக்கம் · EN பக்.56–60, 95 · TA பக்.62–66, 101',
      'Complex number arithmetic & laws of indices', 'கலப்பெண் இயற்கணிதச் செயல்களும் அடுக்கு விதிகளும்',
      [
        section('Operations in rectangular form', 'செவ்வக வடிவச் செயல்கள்',
          eq(m`z=x+iy,\quad z_j=x_j+iy_j\quad(j=1,2)`),
          p('Use real coordinates and a real scalar @0. Choose the same sign throughout a sum or difference.',
            'ஆயங்களும் @0 என்ற அளவெண்ணும் மெய் எண்கள். கூட்டல் அல்லது கழித்தலில் எல்லா இடங்களிலும் ஒரே குறியைப் பயன்படுத்துக.', 'k'),
          key(m`\begin{aligned}z_1\pm z_2&=(x_1\pm x_2)+i(y_1\pm y_2)\\z_1z_2&=(x_1x_2-y_1y_2)+i(x_1y_2+x_2y_1)\end{aligned}`),
          eq(m`\begin{aligned}kz&=kx+iky\\iz&=-y+ix\end{aligned}`),
          eq(m`z^{-1}=\dfrac{x}{x^2+y^2}+i\dfrac{-y}{x^2+y^2}=\dfrac{\overline{z}}{|z|^2}\quad (z\ne 0)`),
          eq(m`\dfrac{z_1}{z_2}=\dfrac{z_1\overline{z_2}}{|z_2|^2},\qquad z_2\ne 0`)),
        use('Multiplication by i swaps the coordinates and negates the new horizontal one. So @0 turns a quarter-turn anticlockwise to @1 since @2.',
          'i ஆல் பெருக்கும்போது ஆயங்கள் இடம் மாறி, புதிய கிடைமட்ட ஆயத்தின் குறி மாறும். எனவே @0 கடிகார எதிர்த்திசையில் கால் சுற்று திரும்பி @1 ஆகிறது. ஏனெனில் @2.', '(2,3)','(-3,2)','i(2+3i)=-3+2i'),
        section('Laws of indices', 'அடுக்குக் குறியீட்டின் விதிகள்',
          eq(m`m,n\in\mathbb Z,\quad z,z_1,z_2\ne0`),
          eq(m`z^m z^n=z^{m+n},\qquad \dfrac{z^m}{z^n}=z^{m-n}\ (z\ne 0)`),
          eq(m`(z^m)^n=z^{mn},\qquad (z_1z_2)^m=z_1^m z_2^m`),
          p('For a zero base only positive integer powers are defined here. @0 and @1 with @2 are undefined. Never divide by zero.',
            'அடி பூஜ்ஜியம் எனில் இங்கு மிகை முழு எண் அடுக்குகள் மட்டுமே வரையறுக்கப்படும். @0 மற்றும் @2 எனும்போது @1 வரையறுக்கப்படவில்லை. பூஜ்ஜியத்தால் வகுக்க இயலாது.', '0^0','0^n','n<0')),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('In the complex numbers @0, adding @1 or multiplying by @2 leaves @3 unchanged. Adding @4 gives zero.',
            'கலப்பெண் தொகுப்பு @0-இல் @3 உடன் @1-ஐக் கூட்டினாலும் @2-ஆல் பெருக்கினாலும் அதன் மதிப்பு மாறாது. @4-ஐக் கூட்டினால் பூஜ்ஜியம் கிடைக்கும்.',
            m`\mathbb C`,'0=0+0i','1=1+0i','z','-z=-x-iy'),
          p('Sums and products stay in @0. For either operation you can swap or regroup terms. Multiplication distributes over addition. The usual order cannot extend to complex numbers because a square can be negative, as in @1.',
            'கூடுதலும் பெருக்கற்பலனும் @0-இல் அமையும். கூட்டலிலும் பெருக்கலிலும் வரிசையையும் தொகுக்கும் முறையையும் மாற்றலாம். கூட்டலின் மீது பெருக்கல் பங்கீட்டுப் பண்பைப் பெறும். இங்கு @1 என வர்க்கம் குறை எண்ணாகவும் அமையலாம். எனவே மெய்யெண்களின் வழக்கமான வரிசையை நீட்டிக்க முடியாது.',m`\mathbb C`,'i^2=-1<0'),
          why('Why conjugation makes division easy', 'வகுத்தலில் இணைக் கலப்பெண் ஏன் உதவுகிறது?',
            p('Multiplying numerator and denominator by @0 replaces the complex denominator with the positive real number @1, separating real and imaginary parts immediately.',
              'தொகுதியையும் பகுதியையும் @0-ஆல் பெருக்கினால் பகுதி @1 என்ற மிகை மெய் எண்ணாக மாறி, மெய் மற்றும் கற்பனைப் பகுதிகள் உடனே பிரியும்.',
              m`\overline{z_2}`, m`z_2\overline{z_2}=x_2^2+y_2^2>0`)))
      ],
      [
        linkRef('g12-ch2-example-2.3', 'Example 2.3', 'எடுத்துக்காட்டு 2.3'),
        linkRef('g12-ch2-ex2.3-q3', 'Exercise 2.3 Q3', 'பயிற்சி 2.3 வினா 3')
      ]
    ),

    formulaEntry(
      'conjugation',
      '§2.4.2, Summary · EN pp.61, 95 · TA pp.67, 101',
      '§2.4.2, பாடச்சுருக்கம் · EN பக்.61, 95 · TA பக்.67, 101',
      'Properties of complex conjugates', 'இணைக் கலப்பெண்களின் பண்புகள்',
      [
        section('Summary properties (1)–(10)', 'பாடச்சுருக்கப் பண்புகள் (1)–(10)',
          key(m`\begin{aligned}(1)\ \overline{z_1+z_2}&=\overline{z_1}+\overline{z_2}\\(2)\ \overline{z_1-z_2}&=\overline{z_1}-\overline{z_2}\\(3)\ \overline{z_1z_2}&=\overline{z_1}\,\overline{z_2}\\(4)\ \overline{\left(\dfrac{z_1}{z_2}\right)}&=\dfrac{\overline{z_1}}{\overline{z_2}}\quad (z_2\ne 0)\end{aligned}`),
          eq(m`\begin{aligned}(5)\ \operatorname{Re}(z)&=\dfrac{z+\overline{z}}{2}\\(6)\ \operatorname{Im}(z)&=\dfrac{z-\overline{z}}{2i}\end{aligned}`),
          eq(m`(7)\ \overline{(z^n)}=(\overline{z})^n\ (n\in\mathbb{Z},\ z\ne0\ \lor\ n>0)`),
          eq(m`\begin{aligned}(8)\ z\in\mathbb{R} &\iff z=\overline{z}\\(9)\ z\in i\mathbb{R} &\iff z=-\overline{z}\\(10)\ \overline{\overline{z}}&=z\end{aligned}`)),
        use('For @0, subtraction gives @1. Divide by @2 to recover @3.',
          '@0 எனில் கழிக்கும்போது @1 கிடைக்கும். @2-ஆல் வகுத்தால் @3 கிடைக்கும்.',
          'z=1-2i',m`z-\overline z=-4i`,'2i',m`\operatorname{Im}(z)=-2`),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('Do not confuse @0 with @1: reflection in the real axis differs from reversing both coordinate signs.', 'மெய் அச்சைப் பொறுத்த பிரதிபலிப்பான @0-ஐ இரு ஆயங்களின் குறிகளையும் மாற்றும் @1 உடன் குழப்ப வேண்டாம்.', m`\overline z`, '-z'),
          p('In (9), @0 is the imaginary axis, including the origin.', '(9)-இல் @0 என்பது ஆதிப்புள்ளியையும் உள்ளடக்கிய கற்பனை அச்சு.', m`i\mathbb R`),
          p('In (4), @0 is required. In (7), @1 is an integer (with @2 whenever @3). Remember that @4 satisfies both (8) and (9) simultaneously; also @5 links conjugate to modulus.',
            '(4)-இல் @0 கட்டாயம். (7)-இல் @1 ஒரு முழு எண் (@3 எனில் @2). @4 ஆனது (8), (9) இரண்டையும் ஒரே நேரத்தில் நிறைவு செய்யும். மேலும் @5 என்பது இணைக்கும் மட்டுக்கும் உள்ள தொடர்பு.',
            m`z_2\ne 0`, 'n', m`z\ne 0`, m`n\le0`, 'z=0', m`z\overline{z}=|z|^2`),
          why('Why Re(z) and Im(z) come from z and z̄', 'z மற்றும் z̄-இலிருந்து Re(z), Im(z) எவ்வாறு கிடைக்கின்றன?',
            p('Adding @0 and @1 cancels @2 to leave @3; subtracting them cancels @4 to leave @5.',
              '@0 மற்றும் @1-ஐக் கூட்ட @2 நீங்கி @3 கிடைக்கும்; கழிக்க @4 நீங்கி @5 கிடைக்கும்.',
              'z=x+iy', m`\overline{z}=x-iy`, 'iy', '2x', 'x', '2iy')))
      ],
      [
        linkRef('g12-ch2-example-2.5', 'Example 2.5', 'எடுத்துக்காட்டு 2.5'),
        linkRef('g12-ch2-ex2.4-q7-i', 'Exercise 2.4 Q7(i)', 'பயிற்சி 2.4 வினா 7(i)')
      ]
    ),

    formulaEntry(
      'modulus',
      '§2.5–2.6, Summary · EN pp.66–68, 73, 95 · TA pp.72–74, 79, 101–102',
      '§2.5–2.6, பாடச்சுருக்கம் · EN பக்.66–68, 73, 95 · TA பக்.72–74, 79, 101–102',
      'Modulus, distance & inequalities', 'மட்டு மதிப்பு, தொலைவு மற்றும் சமனிலிகள்',
      [
        section('Modulus & distance', 'மட்டு மதிப்பும் தொலைவும்',
          key(m`|z|=\sqrt{x^2+y^2},\qquad |z|^2=z\overline{z}`),
          p('Write @0 and @1 for @2 using real coordinates. Subtract corresponding coordinates to find the distance @3.',
            'மெய் ஆயங்களைக் கொண்டு @0 என்றும் @2-க்கு @1 என்றும் எழுதுக. தொலைவு @3 காண ஒத்த ஆயங்களைக் கழிக்கவும்.',
            'z=x+iy','z_j=x_j+iy_j','j=1,2','d'),
          eq(m`\begin{aligned}d(z_1,z_2)&=|z_1-z_2|\\&=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}\end{aligned}`)),
        use('The distance between @0 and @1 is @2.', '@0, @1 ஆகியவற்றுக்கு இடையேயுள்ள தொலைவு @2.', '1+i','4+5i',m`|3+4i|=5`),
        section('Summary properties (1)–(8)', 'பாடச்சுருக்கப் பண்புகள் (1)–(8)',
          eq(m`\begin{aligned}(1)\ |z|&=|\overline{z}|\\(2)\ |z_1+z_2|&\le |z_1|+|z_2|\end{aligned}`),
          eq(m`\begin{aligned}(3)\ |z_1z_2|&=|z_1|\,|z_2|\\(4)\ |z_1-z_2|&\ge\big|\,|z_1|-|z_2|\,\big|\end{aligned}`),
          eq(m`\begin{aligned}(5)\ \left|\dfrac{z_1}{z_2}\right|&=\dfrac{|z_1|}{|z_2|}\quad (z_2\ne 0)\\(6)\ |z^n|&=|z|^n\quad (n\in\mathbb{Z},\ z\ne0\ \lor\ n>0)\end{aligned}`),
          eq(m`(7)\ \operatorname{Re}(z)\le |z|,\qquad (8)\ \operatorname{Im}(z)\le |z|`),
          eq(m`\big|\,|z_1|-|z_2|\,\big|\le |z_1\pm z_2|\le |z_1|+|z_2|`)),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('The modulus is a non-negative real length, not its square. The lower and upper triangle bounds need not equal the actual length.', 'மட்டு மதிப்பு ஒரு குறையற்ற மெய் நீளம்; அது அதன் வர்க்கம் அல்ல. முக்கோணச் சமனிலியின் கீழ் மற்றும் மேல் எல்லைகள் உண்மையான நீளத்திற்குச் சமமாக இருக்க வேண்டியதில்லை.'),
          p('A divisor must satisfy @0. For integer powers require @1 whenever @2. Distance is always non-negative.',
            'வகுத்தலில் @0 தேவை. முழு எண் அடுக்குகளுக்கு @2 எனில் @1 கட்டாயம். தொலைவு எப்போதும் குறையற்றது.', m`z_2\ne0`,m`z\ne0`,m`n\le0`),
          why('Why the triangle bounds work for both sums and differences', 'கூட்டல், கழித்தல் இரண்டிற்கும் முக்கோண எல்லைகள் ஏன் பொருந்துகின்றன?',
            p('Replacing @0 by @1 keeps @2 unchanged, so the upper and lower bounds apply symmetrically to both @3 and @4.',
              '@0-க்குப் பதிலாக @1 எனப் பிரதியிட @2 மாறாது; எனவே மேல் மற்றும் கீழ் எல்லைகள் @3, @4 இரண்டிற்கும் ஒரே மாதிரி பொருந்தும்.',
              'z_2', '-z_2', '|-z_2|=|z_2|', '|z_1+z_2|', '|z_1-z_2|')))
      ],
      [
        linkRef('g12-ch2-example-2.10', 'Example 2.10', 'எடுத்துக்காட்டு 2.10'),
        linkRef('g12-ch2-ex2.5-q4', 'Exercise 2.5 Q4', 'பயிற்சி 2.5 வினா 4')
      ]
    ),

    formulaEntry(
      'square-root',
      '§2.5.2, Summary · EN pp.71–72, 96 · TA pp.77–78, 102',
      '§2.5.2, பாடச்சுருக்கம் · EN பக்.71–72, 96 · TA பக்.77–78, 102',
      'Square root of a complex number', 'ஒரு கலப்பெண்ணின் வர்க்கமூலம்',
      [
        section('Principal square root', 'முதன்மை வர்க்கமூலம்',
          eq(m`z=a+ib,\quad a,b\in\mathbb R,\quad b\ne 0`),
          eq(m`|z|=\sqrt{a^2+b^2}`),
          key(principalRoot),
          eq(bothRoots),
          p('The principal root has positive real part. The factor @0 equals @1 for @2 and @3 for @4. For @5, @6 fixes the signs together. Negate the whole root for the second solution.',
            'முதன்மை வர்க்கமூலத்தின் மெய்ப் பகுதி மிகை. @2 எனில் @0-இன் மதிப்பு @1, @4 எனில் அதன் மதிப்பு @3. @5 எனில் @6 இரு குறிகளுக்கும் உள்ள தொடர்பைத் தீர்மானிக்கிறது. இரண்டாம் தீர்வைப் பெற முழு மூலத்தின் குறியையும் மாற்றுக.',
            m`\dfrac{b}{|b|}`,'1','b>0','-1','b<0','w=x+iy','2xy=b')),
        use('To solve @0, first find @1. The solutions @2 both square to @3.',
          '@0-ஐத் தீர்க்க முதலில் @1 எனக் காண்க. @2 ஆகிய இரண்டின் வர்க்கமும் @3 ஆகும்.',
          'w^2=3-4i',m`\sqrt{3-4i}=2-i`,m`2-i,\ -2+i`,'3-4i'),
        section('Real axis', 'மெய் அச்சு',
          p('If @0, avoid division by @1. On the negative real axis choose the root above the origin.',
            '@0 எனில் @1-ஆல் வகுக்க இயலாது. குறை மெய் அச்சில் உள்ள எண்ணுக்கு ஆதிக்கு மேலுள்ள மூலத்தைத் தேர்ந்தெடுக்கவும்.', 'b=0','|b|'),
          eq(m`\begin{aligned}a>0 &: \sqrt{z}=\sqrt a,\quad w=\pm\sqrt a\\a<0 &: \sqrt{z}=i\sqrt{-a},\quad w=\pm i\sqrt{-a}\\a=0 &: \sqrt{z}=0,\quad w=0\end{aligned}`),
          why('Why both radicands are non-negative', 'இரு வர்க்கமூலங்களுக்குள்ளும் உள்ள மதிப்புகள் ஏன் குறையற்றவை?',
            p('Because @0, we always have @1, so both @2 and @3 are non-negative real numbers.',
              '@0 என்பதால் எப்போதும் @1 ஆகும்; ஆகவே @2 மற்றும் @3 இரண்டுமே குறையற்ற மெய் எண்கள்.',
              m`|a|\le |z|`, m`-|z|\le a\le |z|`, m`\dfrac{|z|+a}{2}\ge 0`, m`\dfrac{|z|-a}{2}\ge 0`)))
      ],
      [
        linkRef('g12-ch2-example-2.17', 'Example 2.17', 'எடுத்துக்காட்டு 2.17'),
        linkRef('g12-ch2-ex2.5-q10-i', 'Exercise 2.5 Q10(i)', 'பயிற்சி 2.5 வினா 10(i)')
      ]
    ),

    formulaEntry(
      'principal-argument',
      '§2.7.1 · EN pp.76–77 (PDF 84–85) · TA pp.82–83 (PDF 90–91)',
      '§2.7.1 · EN பக்.76–77 (PDF 84–85) · TA பக்.82–83 (PDF 90–91)',
      'Principal argument & quadrant corrections', 'முதன்மை வீச்சும் கால்பகுதித் திருத்தங்களும்',
      [
        section('Reference angle & quadrant rules', 'குறுங்கோணமும் கால்பகுதி விதிகளும்',
          eq(m`z=x+iy\ne0,\quad \theta=\operatorname{Arg}(z)`),
          p('Measure @3 from the positive real axis in radians, positive anticlockwise. Choose @0. At @1 the argument is undefined. Off the axes, @2 is the acute angle with the real axis.',
            'மிகை மெய் அச்சிலிருந்து @3-ஐ ரேடியனில் அளக்கவும். கடிகார எதிர்த்திசை மிகை. @0 எனத் தேர்வு செய்க. @1 எனில் வீச்சு வரையறுக்கப்படாது. அச்சுகளில் இல்லாத புள்ளிக்கு மெய் அச்சுடன் அதன் கதிர் அமைக்கும் குறுங்கோணம் @2.',
            m`-\pi<\theta\le\pi`, 'z=0',m`\alpha`,m`\theta`),
          eq(m`\alpha=\tan^{-1}\!\left|\dfrac{y}{x}\right|\quad(x\ne0,\ y\ne0)`),
          key(m`\begin{aligned}\mathrm{I}\ (x>0,y>0)&:\ \theta=\alpha\\\mathrm{II}\ (x<0,y>0)&:\ \theta=\pi-\alpha\\\mathrm{III}\ (x<0,y<0)&:\ \theta=\alpha-\pi\\\mathrm{IV}\ (x>0,y<0)&:\ \theta=-\alpha\end{aligned}`)),
        section('Axis values & general argument', 'அச்சு மதிப்புகளும் பொது வீச்சும்',
          eq(m`\begin{aligned}z=x>0&:\ \operatorname{Arg}(z)=0\\z=x<0&:\ \operatorname{Arg}(z)=\pi\\z=iy\ (y>0)&:\ \operatorname{Arg}(z)=\dfrac{\pi}{2}\\z=iy\ (y<0)&:\ \operatorname{Arg}(z)=-\dfrac{\pi}{2}\end{aligned}`),
          eq(m`\arg(z)=\operatorname{Arg}(z)+2n\pi,\qquad n\in\mathbb{Z}`),
          eq(m`z_1,z_2,z\ne0,\quad n\in\mathbb Z`),
          eq(m`\begin{aligned}\operatorname{Arg}(z_1z_2)&\equiv\operatorname{Arg} z_1+\operatorname{Arg} z_2\\\operatorname{Arg}\!\left(\dfrac{z_1}{z_2}\right)&\equiv\operatorname{Arg} z_1-\operatorname{Arg} z_2\\\operatorname{Arg}(z^n)&\equiv n\operatorname{Arg} z\end{aligned}\pmod{2\pi}`)),
        use('For @0 start with @1. Subtract three full turns (@3) to reach @2 in the principal interval.',
          '@0-க்கு @1 என்ற கோணத்திலிருந்து மூன்று முழுச் சுற்றுகளை (@3) கழித்தால் முதன்மை வீச்சு @2 கிடைக்கும்.',
          'i^{11}',m`\dfrac{11\pi}{2}`,m`-\dfrac{\pi}{2}`,m`6\pi`),
        section('Principal value', 'முதன்மை வீச்சு',
          p('Writing @0 means that @5 and @6 differ by whole turns. Add or subtract multiples of @1 to reach @2. Replace @3 by @4.',
            '@0 எனில் @5, @6 ஆகிய கோணங்களின் வேறுபாடு முழுச் சுற்றுகளாக அமையும். @2-ஐ அடைய @1-இன் முழு எண் மடங்குகளைக் கூட்டுக அல்லது கழிக்கவும். @3 கிடைத்தால் @4 என எழுதவும்.',
            m`A\equiv B\pmod{2\pi}`,m`2\pi`,m`(-\pi,\pi]`,m`-\pi`,m`\pi`,'A','B'),
          why('Why check the quadrant?', 'கால்பகுதியை ஏன் பார்க்க வேண்டும்?',
            p('The function @0 outputs only angles in @1, which covers quadrants I and IV; points in quadrants II and III have the same ratio @2 as their opposite quadrant, so @3 must be added or subtracted.',
              '@0 சார்பு @1-இல் உள்ள கோணங்களை மட்டுமே தரும் (I, IV கால்பகுதிகள்); II மற்றும் III கால்பகுதிப் புள்ளிகளுக்கும் அதே விகிதம் @2 வருவதால் @3 கூட்டவோ கழிக்கவோ வேண்டும்.',
              m`\tan^{-1}`, m`(-\pi/2,\pi/2)`, m`\dfrac{y}{x}`, m`\pi`),
            p('Both slopes are @0. Reversing the ray changes the angle by half a turn.',
              'இரு சாய்வுகளும் @0. கதிரின் திசையை எதிர்த்திசையாக்கினால் கோணம் அரைச் சுற்று மாறும்.', '1'),
            eq(m`\operatorname{Arg}(1+i)=\dfrac\pi4`),
            eq(m`\operatorname{Arg}(-1-i)=-\dfrac{3\pi}4`)))
      ],
      [
        linkRef('g12-ch2-example-2.22', 'Example 2.22', 'எடுத்துக்காட்டு 2.22'),
        linkRef('g12-ch2-example-2.24', 'Example 2.24', 'எடுத்துக்காட்டு 2.24'),
        linkRef('g12-ch2-ex2.7-q1-i', 'Exercise 2.7 Q1(i)', 'பயிற்சி 2.7 வினா 1(i)')
      ]
    ),

    formulaEntry(
      'polar-euler',
      '§2.7.1–2.7.2, Summary · EN pp.76–77, 96 · TA pp.82–83, 102',
      '§2.7.1–2.7.2, பாடச்சுருக்கம் · EN பக்.76–77, 96 · TA பக்.82–83, 102',
      'Polar representation & Euler’s form', 'துருவ வடிவமும் ஆய்லரின் வடிவமும்',
      [
        section('Core formulas', 'முக்கிய சூத்திரங்கள்',
          eq(m`z=x+iy\ne0,\quad r>0,\quad\theta\in\mathbb R`),
          key(m`z=r(\cos\theta+i\sin\theta)=r\operatorname{cis}\theta=re^{i\theta}`),
          eq(m`\begin{aligned}r&=|z|=\sqrt{x^2+y^2}\\x&=r\cos\theta,\quad y=r\sin\theta\end{aligned}`),
          eq(m`\begin{aligned}e^{i\theta}&=\cos\theta+i\sin\theta\\\overline{z}&=r(\cos\theta-i\sin\theta)=re^{-i\theta}\end{aligned}`),
          eq(m`z=r\bigl(\cos(2k\pi+\theta)+i\sin(2k\pi+\theta)\bigr),\quad k\in\mathbb{Z}`)),
        use('The point @0 is @1 units up the imaginary axis. The radius is @1 and the direction is a quarter-turn anticlockwise, so @2.',
          '@0 என்ற புள்ளி கற்பனை அச்சில் ஆதிக்கு மேல் @1 அலகுத் தொலைவில் உள்ளது. ஆரம் @1. திசை கடிகார எதிர்த்திசையில் கால் சுற்று. எனவே @2.', '2i','2',m`2i=2e^{i\pi/2}`),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('Here @0 is the length and @1 is an argument in radians. Euler’s formula uses the base @6 of natural logarithms. The abbreviation @2 means @3. Adding @4 to the angle keeps @5 fixed. Zero has no argument.',
            'இங்கு @0 நீளம், @1 ரேடியனில் அளந்த ஒரு வீச்சு. ஆய்லர் சூத்திரத்தில் @6 என்பது இயற்கை மடக்கையின் அடி. @2 என்பது @3 என்பதன் சுருக்கம். கோணத்துடன் @4-ஐக் கூட்டினாலும் @5 மாறாது. பூஜ்ஜியத்திற்கு வீச்சு இல்லை.',
            'r',m`\theta`,m`\operatorname{cis}\theta`,m`\cos\theta+i\sin\theta`,m`2k\pi`,'z','e'),
          why('Why polar and rectangular forms match', 'துருவ வடிவமும் செவ்வக வடிவமும் ஏன் சமம்?',
            p('The unit circle gives the point @0. Scaling both coordinates by @1 gives @2 in every quadrant.',
              'அலகு வட்டத்தில் புள்ளி @0. இரு ஆயங்களையும் @1-ஆல் பெருக்கினால் எல்லாக் கால்பகுதிகளிலும் @2 கிடைக்கும்.',
              m`(\cos\theta,\sin\theta)`,'r',m`(r\cos\theta,r\sin\theta)`)))
      ],
      [
        linkRef('g12-ch2-example-2.23', 'Example 2.23', 'எடுத்துக்காட்டு 2.23'),
        linkRef('g12-ch2-ex2.7-q1-iii', 'Exercise 2.7 Q1(iii)', 'பயிற்சி 2.7 வினா 1(iii)')
      ]
    ),

    formulaEntry(
      'polar-operations',
      '§2.7.2 Properties 1–3, Summary · EN pp.80–81, 96 · TA pp.86–87, 102',
      '§2.7.2 பண்புகள் 1–3, பாடச்சுருக்கம் · EN பக்.80–81, 96 · TA பக்.86–87, 102',
      'Inverse, multiplication & division in polar form', 'துருவ வடிவில் நேர்மாறு, பெருக்கல் மற்றும் வகுத்தல்',
      [
        section('Polar Form Properties 1–3', 'துருவ வடிவின் பண்புகள் 1–3',
          eq(m`z=re^{i\theta},\quad z_j=r_je^{i\theta_j},\quad j=1,2`),
          eq(m`r,r_1,r_2>0`),
          key(m`(1)\ z^{-1}=\dfrac{1}{r}(\cos\theta-i\sin\theta)`),
          key(m`(2)\ z_1z_2=r_1r_2\bigl(\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\bigr)`),
          key(m`(3)\ \dfrac{z_1}{z_2}=\dfrac{r_1}{r_2}\bigl[\cos(\theta_1-\theta_2)+i\sin(\theta_1-\theta_2)\bigr]`)),
        use('Two quarter-turns make a half-turn. With lengths @0 and @1 the product is @2.',
          'இரு கால் சுற்றுகள் சேர்ந்து அரைச் சுற்றாகும். மட்டுகள் @0, @1 எனில் பெருக்கற்பலன் @2.', '2','3','(2i)(3i)=-6'),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('Multiply lengths and add angles for a product. Divide lengths and subtract angles for a quotient. For the principal angle adjust by whole turns to @0. A zero factor gives a zero product with no argument. Division by zero is undefined.',
            'பெருக்கலுக்கு நீளங்களைப் பெருக்கிக் கோணங்களைக் கூட்டுக. வகுத்தலுக்கு நீளங்களை வகுத்துக் கோணங்களைக் கழிக்கவும். முழுச் சுற்றுகளைச் சேர்த்தோ கழித்தோ முதன்மை வீச்சை @0-இல் பெறுக. ஒரு காரணி பூஜ்ஜியம் எனில் பெருக்கற்பலன் பூஜ்ஜியம், அதற்கு வீச்சு இல்லை. பூஜ்ஜியத்தால் வகுக்க இயலாது.',m`(-\pi,\pi]`),
          why('Why multiplication rotates and scales', 'பெருக்கல் ஏன் சுழற்றி அளவிடுகிறது?',
            p('Expanding @0 directly produces @1 and @2, which are the trigonometric addition formulas for @3 and @4.',
              '@0-ஐ விரிக்க @1 மற்றும் @2 கிடைக்கின்றன; இவையே @3 மற்றும் @4-இன் கூட்டல் சூத்திரங்கள்.',
              m`(\cos\theta_1+i\sin\theta_1)(\cos\theta_2+i\sin\theta_2)`, m`\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2`, m`\sin\theta_1\cos\theta_2+\cos\theta_1\sin\theta_2`, m`\cos(\theta_1+\theta_2)`, m`\sin(\theta_1+\theta_2)`)))
      ],
      [
        linkRef('g12-ch2-example-2.25', 'Example 2.25', 'எடுத்துக்காட்டு 2.25'),
        linkRef('g12-ch2-ex2.7-q2-i', 'Exercise 2.7 Q2(i)', 'பயிற்சி 2.7 வினா 2(i)'),
        linkRef('g12-ch2-ex2.7-q2-ii', 'Exercise 2.7 Q2(ii)', 'பயிற்சி 2.7 வினா 2(ii)')
      ]
    ),

    formulaEntry(
      'de-moivre-powers',
      '§2.8.1, Summary · EN pp.83, 87, 96 · TA pp.89, 93, 102',
      '§2.8.1, பாடச்சுருக்கம் · EN பக்.83, 87, 96 · TA பக்.89, 93, 102',
      'Powers of complex numbers (De Moivre)', 'கலப்பெண்களின் அடுக்குகள் (டி மாய்வர்)',
      [
        section('De Moivre’s Theorem & general form', 'டி மாய்வரின் தேற்றமும் பொது வடிவமும்',
          eq(m`\theta\in\mathbb R,\qquad n\in\mathbb Z`),
          key(m`(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta\quad (n\in\mathbb{Z})`),
          eq(m`\bigl[r(\cos\theta+i\sin\theta)\bigr]^n=r^n(\cos n\theta+i\sin n\theta)\quad(r>0)`),
          p('For @0 only positive integers (@1) are allowed and @2. Neither @3 nor negative powers of zero are defined here.',
            '@0 எனில் @1 மட்டுமே அனுமதிக்கப்படும். அப்போது @2. இங்கு @3 மற்றும் பூஜ்ஜியத்தின் குறை முழு எண் அடுக்குகள் வரையறுக்கப்படவில்லை.', 'z=0','n>0','0^n=0','0^0'),
          p('For a fraction @0 in lowest terms with integers @1, @2 gives one value of @3. For example, taking half the angle @4 gives @5, but @6 also solves @7.',
            '@1 முழு எண்களாகக் கொண்ட சுருக்கிய பின்னம் @0 எனில் @2 என்பது @3-இன் மதிப்புகளில் ஒன்று. எடுத்துக்காட்டாக @4 என்ற கோணத்தைப் பாதியாக்கினால் @5 கிடைக்கும். @6 என்பதும் @7-இன் தீர்வே.',
            m`x=\dfrac{p}{q}`,m`p,q\ (q>0)`,m`\cos x\theta+i\sin x\theta`,m`(\cos\theta+i\sin\theta)^x`,m`\pi`,'i','-i','w^2=-1')),
        use('For @0, raise the length to the fourth power and multiply the angle by four. The new length is 4 and the direction is along the negative real axis, so @1.',
          '@0 இன் நீளத்தை நான்காம் அடுக்கிற்கு உயர்த்திக் கோணத்தை நான்கால் பெருக்குக. புதிய நீளம் 4. திசை குறை மெய் அச்சின் வழியே அமையும். எனவே @1.', m`1+i=\sqrt{2}e^{i\pi/4}`, m`(1+i)^4=4e^{i\pi}=-4`),
        section('Four official corollaries (§2.8.1)', 'நான்கு இணைத்தேற்றங்கள் (§2.8.1)',
          eq(m`\theta\in\mathbb R,\quad n\in\mathbb Z`),
          eq(m`(1)\ (\cos\theta-i\sin\theta)^n=\cos n\theta-i\sin n\theta`),
          eq(m`(2)\ (\cos\theta+i\sin\theta)^{-n}=\cos n\theta-i\sin n\theta`),
          eq(m`(3)\ (\cos\theta-i\sin\theta)^{-n}=\cos n\theta+i\sin n\theta`),
          eq(m`(4)\ \sin\theta+i\cos\theta=i(\cos\theta-i\sin\theta)`)),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('Before applying De Moivre’s formula, ensure the real part is @0 and the imaginary part is @1 with the same angle @2. For @3, never multiply the angle directly — convert first using Corollary (4) or complementary angles.',
            'டி மாய்வரின் சூத்திரத்தைப் பயன்படுத்துமுன் ஒரே கோணம் @2 உடன் மெய்ப் பகுதி @0 ஆகவும் கற்பனைப் பகுதி @1 ஆகவும் உள்ளதா எனச் சரிபார்க்கவும். @3-க்குக் கோணத்தை நேரடியாகப் பெருக்க வேண்டாம் — முதலில் இணைத்தேற்றம் (4) அல்லது நிரப்புக் கோணம் கொண்டு மாற்றுக.',
            m`\cos\theta`, m`\pm\sin\theta`, m`\theta`, m`\sin\theta+i\cos\theta`),
          why('Why powers multiply the angle', 'அடுக்கு ஏன் கோணத்தைப் பெருக்குகிறது?',
            p('For positive integers, each factor of @0 adds @1 to the angle without changing the modulus @2, so @3 factors rotate by @4.',
              'மிகை முழு எண் அடுக்கிற்கு, துருவப் பெருக்கலின்படி ஒவ்வொரு @0 காரணியும் மட்டு @2-ஐ மாற்றாமல் கோணத்துடன் @1-ஐக் கூட்டும்; எனவே @3 காரணிகள் கோணத்தை @4 ஆக்கும்.',
              m`\cos\theta+i\sin\theta`, m`\theta`, '1', m`n`, m`n\theta`)))
      ],
      [
        linkRef('g12-ch2-example-2.28', 'Example 2.28', 'எடுத்துக்காட்டு 2.28'),
        linkRef('g12-ch2-ex2.8-q3', 'Exercise 2.8 Q3', 'பயிற்சி 2.8 வினா 3')
      ]
    ),

    formulaEntry(
      'roots-and-unity',
      '§2.8.2–2.8.3, Summary · EN pp.86–88, 96 · TA pp.92–94, 102',
      '§2.8.2–2.8.3, பாடச்சுருக்கம் · EN பக்.86–88, 96 · TA பக்.92–94, 102',
      'nth roots & roots of unity', 'n-ஆம் படிமூலங்களும் ஒன்றின் படிமூலங்களும்',
      [
        section('nth roots of a complex number', 'ஒரு கலப்பெண்ணின் n-ஆம் படிமூலங்கள்',
          eq(m`w^n=z=re^{i\theta},\quad r>0,\quad n\in\mathbb Z^+`),
          key(nthRoot),
          eq(indices),
          p('Take @0 to be a positive integer and @1 any argument of @2. The positive real root @3 is the common length. Each index adds @4 to the angle. For @5 the only solution is @6.',
            '@0 ஒரு மிகை முழு எண். @2-இன் ஏதேனும் ஒரு வீச்சு @1. மிகை மெய் மூலம் @3 எல்லாப் படிமூலங்களின் பொது நீளம். சுட்டெண் ஒன்று அதிகரிக்கும்போது கோணம் @4 அளவு அதிகரிக்கும். @5 எனில் ஒரே தீர்வு @6.',
            'n',m`\theta`,'z',m`\sqrt[n]{r}`,m`\dfrac{2\pi}{n}`,'z=0','w=0')),
        section('nth roots of unity', 'ஒன்றின் n-ஆம் படிமூலங்கள்',
          eq(m`z=1:\quad w_k=\omega^k,\quad \omega=e^{\frac{2\pi i}{n}}`),
          eq(m`n=1:\ \omega=1\qquad n=2:\ \omega=-1`),
          key(m`\sum_{k=0}^{n-1}\omega^k=0\quad (n\ge 2)`),
          eq(m`\prod_{k=0}^{n-1}\omega^k=(-1)^{n-1}`),
          eq(m`\omega^{n-k}=\omega^{-k}=(\overline{\omega})^k,\qquad 0\le k<n,\ k\in\mathbb Z`)),
        use('For four equally spaced points on the unit circle, start at @0 and turn by @1 each time. Here @2 adds all the roots and @3 multiplies them.',
          'அலகு வட்டத்தில் சம இடைவெளியில் நான்கு புள்ளிகளைப் பெற @0-இல் தொடங்கி ஒவ்வொரு முறையும் @1 சுழல்க. இங்கு @2 அனைத்து மூலங்களின் கூடுதலையும் @3 அவற்றின் பெருக்கற்பலனையும் குறிக்கின்றன.',
          '1',m`\dfrac{\pi}{2}`,m`\sum`,m`\prod`),
        section('Cube & fourth roots of unity', 'ஒன்றின் மூன்றாம் மற்றும் நான்காம் படிமூலங்கள்',
          eq(m`n=3:\quad 1,\ \omega,\ \omega^2\qquad (\omega^3=1)`),
          eq(m`\begin{aligned}\omega&=-\dfrac{1}{2}+i\dfrac{\sqrt{3}}{2}\\\omega^2&=-\dfrac{1}{2}-i\dfrac{\sqrt{3}}{2}\end{aligned}`),
          eq(m`n=4:\quad 1,\ i,\ -1,\ -i`)),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('For @0 the sum and product are both @1. The geometric sum formula divides by @2, which vanishes here.',
            '@0 எனில் கூட்டுத்தொகையும் பெருக்கற்பலனும் @1 ஆகும். இங்கு @2 பூஜ்ஜியம் என்பதால் அதனால் வகுக்கும் பெருக்குத் தொடர் கூட்டுச் சூத்திரத்தைப் பயன்படுத்த இயலாது.', 'n=1','1',m`1-\omega`),
          why('Why k stops at n − 1', 'k ஏன் n − 1 உடன் நிற்கிறது?',
            p('At @0, the angle increases by @1, which gives the exact same cosine and sine as @2; later integers repeat the same @3 roots cyclically.',
              '@0 எனும்போது கோணம் @1 அளவு அதிகரிப்பதால் @2-இன் அதே கொசைன், சைன் மதிப்புகளே மீண்டும் கிடைக்கும்; அடுத்த முழு எண்கள் அதே @3 மூலங்களைச் சுழற்சியாகத் தரும்.',
              'k=n', m`\dfrac{2n\pi}{n}=2\pi`, 'k=0', 'n')))
      ],
      [
        linkRef('g12-ch2-example-2.32', 'Example 2.32', 'எடுத்துக்காட்டு 2.32'),
        linkRef('g12-ch2-example-2.35', 'Example 2.35', 'எடுத்துக்காட்டு 2.35'),
        linkRef('g12-ch2-ex2.8-q5', 'Exercise 2.8 Q5', 'பயிற்சி 2.8 வினா 5')
      ]
    )
  ];

  // =========================================================================
  // 3. THEOREMS, COROLLARIES & PROVED PROPERTIES (12 entries)
  //    Each distinguishes official textbook classification (Named Theorem,
  //    Official Corollary, Polar Property 1–3, Proved Property, Derivation)
  //    and provides Statement, Exam Mode proof, PROJECT GURU Detailed Mode
  //    proof, and Where it helps + verified links.
  // =========================================================================
  // Each pair shares its mathematical core. The guided version also
  // explains why the steps work and illustrates them on the Argand plane.
  const proofPair = parts => [
    parts.filter(part => !part.detailOnly).flatMap(part => part.blocks),
    parts
  ];
  const geometry = (...args) => ({...guruPart(...args), detailOnly: true});
  const triangleProof = proofPair([
    guruPart('Triangle inequality · Expand the square', 'முக்கோணச் சமனிலி · வர்க்கத்தை விரித்தல்',
      p('For any complex numbers use @0 and @1.', 'எந்தக் கலப்பெண்களுக்கும் @0 மற்றும் @1 ஐப் பயன்படுத்துக.',
        m`|w|^2=w\bar w`, m`\overline{u+v}=\bar u+\bar v`),
      eq(m`\begin{aligned}|z_1+z_2|^2&=(z_1+z_2)\overline{(z_1+z_2)}\\&=(z_1+z_2)(\bar z_1+\bar z_2)\\&=z_1(\bar z_1+\bar z_2)\\&\quad+z_2(\bar z_1+\bar z_2)\\&=z_1\bar z_1+z_1\bar z_2\\&\quad+z_2\bar z_1+z_2\bar z_2\\&=|z_1|^2+z_1\bar z_2\\&\quad+\bar z_1z_2+|z_2|^2\end{aligned}`)),
    guruPart('Combine the conjugates', 'இணைமாற்றுகளைச் சேர்த்தல்',
      p('Conjugating twice restores the number. Use @0 and @1.',
        'இருமுறை இணைமாற்று கண்டால் அதே எண் கிடைக்கும். @0 மற்றும் @1 ஐப் பயன்படுத்துக.',
        m`\overline{uv}=\bar u\bar v`, m`w+\bar w=2\operatorname{Re}w`),
      eq(m`\begin{aligned}\bar z_1z_2&=\bar z_1\overline{\bar z_2}\\&=\overline{z_1\bar z_2}\end{aligned}`),
      eq(m`\begin{aligned}|z_1+z_2|^2&=|z_1|^2+z_1\bar z_2\\&\quad+\overline{z_1\bar z_2}+|z_2|^2\\&=|z_1|^2+2\operatorname{Re}(z_1\bar z_2)\\&\quad+|z_2|^2\end{aligned}`)),
    guruPart('Bound the real part', 'மெய்ப்பகுதிக்கு மேல் எல்லை காணுதல்',
      p('Write @0. Its real part cannot exceed its length.', '@0 என்க. மெய்ப்பகுதி அதன் நீளத்தை விட அதிகமாகாது.', 'w=a+ib'),
      eq(m`\begin{aligned}\operatorname{Re}w&=a\\&\le |a|\\&\le\sqrt{a^2+b^2}\\&=|w|\end{aligned}`),
      eq(m`\operatorname{Re}(z_1\bar z_2)\le|z_1\bar z_2|`),
      p('Conjugation preserves length. The product rule follows by taking nonnegative square roots.',
        'இணைமாற்றால் நீளம் மாறாது. குறையற்ற வர்க்கமூலங்களை எடுத்தால் பெருக்கல் விதி கிடைக்கும்.'),
      eq(m`\begin{aligned}|uv|^2&=uv\overline{uv}\\&=u\bar u\,v\bar v\\&=|u|^2|v|^2\end{aligned}`),
      eq(m`|uv|=|u||v|,\quad|\bar v|=|v|`),
      eq(m`\begin{aligned}|z_1+z_2|^2&\le |z_1|^2+2|z_1\bar z_2|\\&\quad+|z_2|^2\\&=|z_1|^2+2|z_1||\bar z_2|\\&\quad+|z_2|^2\\&=|z_1|^2+2|z_1||z_2|\\&\quad+|z_2|^2\\&=(|z_1|+|z_2|)^2\end{aligned}`),
      p('Both lengths and their sum are nonnegative. Take nonnegative square roots.',
        'மட்டுகளும் அவற்றின் கூடுதலும் குறையற்றவை. குறையற்ற வர்க்கமூலங்களை எடுக்கவும்.'),
      key(m`|z_1+z_2|\le |z_1|+|z_2|`)),
    geometry('Geometry of a sum', 'கூடுதலின் வடிவியல் விளக்கம்',
      fig('sum-path','A represents 3. Translate the vector 1 + 2i to start at A. Its tip B represents the sum 4 + 2i.',
        'A என்பது 3 ஐக் குறிக்கும். 1 + 2i என்ற வெக்டரை A இல் தொடங்குமாறு நகர்த்துக. அதன் முனை B கூடுதல் 4 + 2i ஐக் குறிக்கும்.'),
      eq(m`OA=|z_1|,\quad AB=|z_2|`), eq(m`OB=|z_1+z_2|`),
      eq(m`OB\le OA+AB`), eq(m`|z_1+z_2|\le|z_1|+|z_2|`),
      p('The direct path is shortest. Equality holds for vectors in the same direction or if either is zero.',
        'நேரடிப் பாதையே மிகக் குறுகியது. ஒரே திசை வெக்டர்களுக்கும் ஏதேனும் ஒன்று பூச்சியமாகும் போதும் சமம் கிடைக்கும்.')),
    guruPart('Reverse triangle inequality', 'எதிர் முக்கோணச் சமனிலி',
      p('Apply the triangle inequality to the difference and the second number. Subtract @0.',
        'வித்தியாசத்திற்கும் இரண்டாம் எண்ணிற்கும் முக்கோணச் சமனிலியைப் பயன்படுத்துக. @0 ஐக் கழிக்கவும்.', '|z_2|'),
      eq(m`\begin{aligned}|z_1|&=|z_1-z_2+z_2|\\&=|(z_1-z_2)+z_2|\\&\le |z_1-z_2|+|z_2|\end{aligned}`),
      eq(m`|z_1|-|z_2|\le |z_1-z_2|\quad(1)`),
      p('Interchange the numbers. Reversing a displacement preserves distance.',
        'எண்களை இடம் மாற்றுக. திசையை மாற்றினாலும் தொலைவு மாறாது.'),
      eq(m`|z_2|-|z_1|\le|z_2-z_1|`),
      eq(m`\begin{aligned}|z_2-z_1|&=|-(z_1-z_2)|\\&=|-1||z_1-z_2|\\&=1\cdot|z_1-z_2|\\&=|z_1-z_2|\end{aligned}`),
      eq(m`|z_2|-|z_1|\le |z_1-z_2|\quad(2)`),
      p('Multiply (2) by @0, reverse the sign of the inequality and combine with (1).',
        '(2) ஐ @0 ஆல் பெருக்கிச் சமனிலிக் குறியை மாற்றி (1) உடன் இணைக்கவும்.', '-1'),
      eq(m`-|z_1-z_2|\le |z_1|-|z_2|`),
      eq(m`-|z_1-z_2|\le|z_1|-|z_2|\le|z_1-z_2|`),
      p('For @0, @1 means @2.', '@0 எனில் @1 என்பது @2 ஆகும்.',m`a\ge0`,m`-a\le x\le a`,m`|x|\le a`),
      key(m`\big||z_1|-|z_2|\big|\le|z_1-z_2|`)),
    geometry('Geometry of a difference', 'வித்தியாசத்தின் வடிவியல் விளக்கம்',
      fig('endpoints','A and B now represent 3 + i and 1 + 2i. AB joins the tips of the two vectors.',
        'இங்கு A, B முறையே 3 + i, 1 + 2i ஐக் குறிக்கின்றன. AB இரு வெக்டர்களின் முனைகளை இணைக்கிறது.'),
      eq(m`OA=|z_1|,\quad OB=|z_2|`), eq(m`z_j=x_j+iy_j,\quad j=1,2`),
      eq(m`\begin{aligned}AB&=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}\\&=|z_1-z_2|\end{aligned}`),
      eq(m`\begin{aligned}OA&\le OB+AB\\OB&\le OA+AB\\|OA-OB|&\le AB\end{aligned}`),
      eq(m`\big||z_1|-|z_2|\big|\le|z_1-z_2|`),
      p('Equality holds when the points lie on one ray from the origin, including an endpoint at the origin.',
        'ஆதியிலிருந்து ஒரே கதிரில் இரு புள்ளிகளும் இருந்தாலும் ஒரு புள்ளி ஆதியாக இருந்தாலும் சமம் கிடைக்கும்.')),
    guruPart('Related bounds', 'தொடர்புடைய எல்லைகள்',
      p('Replace @0 by @1 in each theorem. Its length is unchanged.',
        'ஒவ்வொரு தேற்றத்திலும் @0 க்குப் பதிலாக @1 என்க. மட்டு மாறாது.', 'z_2','-z_2'),
      eq(m`\begin{aligned}|z_1-z_2|&=|z_1+(-z_2)|\\&\le |z_1|+|-z_2|\\&=|z_1|+|z_2|\end{aligned}`),
      key(m`\big||z_1|-|z_2|\big|\le|z_1-z_2|\le|z_1|+|z_2|`),
      eq(m`\begin{aligned}\big||z_1|-|-z_2|\big|&\le |z_1-(-z_2)|\\&=|z_1+z_2|\end{aligned}`),
      key(m`\big||z_1|-|z_2|\big|\le|z_1+z_2|\le|z_1|+|z_2|`),
      p('For @0 apply the two-term result repeatedly, separating the last term each time.',
        '@0 எனில் ஒவ்வொரு முறையும் கடைசி உறுப்பைப் பிரித்து இரு உறுப்புகளுக்கான முடிவை மீண்டும் பயன்படுத்துக.',m`n\ge2`),
      key(m`|z_1+\cdots+z_n|\le |z_1|+\cdots+|z_n|`))
  ]);

  const inverseProof = proofPair([
    guruPart('Reciprocal', 'பெருக்கல் நேர்மாறு',
      p('As @0, substitute the polar form and multiply above and below by the conjugate of the unit factor.',
        '@0 என்பதால் துருவ வடிவைப் பிரதியிட்டு தொகுதியையும் பகுதியையும் அலகுக் காரணியின் இணைமாற்றால் பெருக்குக.', 'r>0'),
      eq(m`\begin{aligned}z^{-1}&=\dfrac1z\\&=\dfrac1{r(\cos\theta+i\sin\theta)}\end{aligned}`),
      eq(m`=\dfrac{\cos\theta-i\sin\theta}{r(\cos\theta+i\sin\theta)(\cos\theta-i\sin\theta)}`)),
    guruPart('Difference of squares', 'வர்க்கங்களின் வித்தியாசம்',
      eq(m`(a+b)(a-b)=a^2-b^2`), eq('i^2=-1'),
      eq(m`\begin{aligned}z^{-1}&=\dfrac{\cos\theta-i\sin\theta}{r(\cos^2\theta-i^2\sin^2\theta)}\\&=\dfrac{\cos\theta-i\sin\theta}{r(\cos^2\theta+\sin^2\theta)}\end{aligned}`)),
    guruPart('Simplify', 'சுருக்குக',
      eq(m`\cos^2\theta+\sin^2\theta=1`),
      eq(m`\begin{aligned}z^{-1}&=\dfrac{\cos\theta-i\sin\theta}r\\&=\dfrac1r(\cos\theta-i\sin\theta)\end{aligned}`),
      eq(m`\cos(-\theta)=\cos\theta`),eq(m`\sin(-\theta)=-\sin\theta`),
      key(m`\operatorname{Arg}(z^{-1})\equiv-\theta\pmod{2\pi}`)),
    geometry('Reflect and rescale', 'எதிரொளித்தலும் அளவு மாற்றமும்',
      fig('inverse-rays','Reflect the ray in the real axis. Change the length from 2 to one half. The dashed circle has radius one.',
        'மெய்யச்சில் கதிரை எதிரொளிக்கவும். நீளத்தை 2 இலிருந்து அரையாக மாற்றுக. புள்ளிக்கோட்டு வட்டத்தின் ஆரம் ஒன்று.'),
      eq(m`z=1+i\sqrt3,\quad z^{-1}=\dfrac{1-i\sqrt3}4`),
      p('For @0 the length shrinks. For @1 it grows. For @2 only the direction is reflected.',
        '@0 எனில் நீளம் குறையும். @1 எனில் அதிகரிக்கும். @2 எனில் திசை மட்டும் எதிரொளிக்கப்படும்.', 'r>1','0<r<1','r=1'))
  ]);

  function polarProof(divide) {
    const sign = divide ? '-' : '+';
    const realSign = divide ? '+' : '-';
    const lhs = divide ? m`\dfrac{z_1}{z_2}` : 'z_1z_2';
    const radius = divide ? m`\dfrac{r_1}{r_2}` : 'r_1r_2';
    const t = m`\theta_1` + sign + m`\theta_2`;
    const arg = divide ? m`\left(` + lhs + m`\right)` : '(' + lhs + ')';
    const factors = '(c_1+is_1)(c_2'+sign+'is_2)';
    const term = divide ? 'N' : lhs;
    const scale = divide ? '' : radius;
    const first = 'c_1c_2'+sign+'ic_1s_2';
    const second = 'is_1c_2';
    const expansion = (last) => eq(m`\begin{aligned}`+term+'&='+scale+'['+first+m`\\&\quad+`+second+last+m`s_1s_2]\end{aligned}`);
    return proofPair([
      guruPart('Substitute the polar forms', 'துருவ வடிவங்களைப் பிரதியிடுக',
        p('To keep the four products visible, use @0 and @1 for @2.',
          'நான்கு பெருக்கற்பலன்களையும் தெளிவாக எழுத @0, @1 என்க. இங்கு @2.',m`c_j=\cos\theta_j`,m`s_j=\sin\theta_j`,'j=1,2'),
        ...(divide ? [
          p('The divisor must be nonzero. Multiply above and below by the conjugate @0.',
            'வகுத்தி பூச்சியமாகக் கூடாது. தொகுதியையும் பகுதியையும் @0 என்ற இணைமாற்றால் பெருக்குக.', 'c_2-is_2'),
          eq(m`\begin{aligned}\dfrac{z_1}{z_2}&=\dfrac{r_1(c_1+is_1)}{r_2(c_2+is_2)}\\&=\dfrac{r_1}{r_2}\dfrac{c_1+is_1}{c_2+is_2}\\&=\dfrac{r_1}{r_2}\dfrac{(c_1+is_1)(c_2-is_2)}{(c_2+is_2)(c_2-is_2)}\end{aligned}`),
          p('Write the inner fraction as @0.', 'அடைப்புக்குறிக்குள் உள்ள பின்னத்தை @0 என எழுதுக.',m`\dfrac ND`)
        ] : [
          eq(m`\begin{aligned}z_1z_2&=r_1(c_1+is_1)r_2(c_2+is_2)\\&=r_1r_2(c_1+is_1)(c_2+is_2)\end{aligned}`)
        ])),
      guruPart('Expand the four products', 'நான்கு பெருக்கற்பலன்களை விரிக்கவும்',
        ...(divide ? [eq('N='+factors)] : []),
        expansion(sign+'i^2'),
        p('Use @0 and collect the real and imaginary terms.', '@0 எனப் பிரதியிட்டு மெய், கற்பனை உறுப்புகளைத் தொகுக்கவும்.', 'i^2=-1'),
        expansion(realSign),
        eq(m`\begin{aligned}`+term+'&='+scale+'[(c_1c_2'+realSign+m`s_1s_2)\\&\quad+i(s_1c_2`+sign+m`c_1s_2)]\end{aligned}`),
        ...(divide ? [
          p('Use the difference of squares and @0.', 'வர்க்கங்களின் வித்தியாசத்தையும் @0 ஐயும் பயன்படுத்துக.', 'c_2^2+s_2^2=1'),
          eq(m`\begin{aligned}D&=(c_2+is_2)(c_2-is_2)\\&=c_2^2-i^2s_2^2\\&=c_2^2+s_2^2\\&=1\end{aligned}`),
          eq(m`\begin{aligned}\dfrac{z_1}{z_2}&=\dfrac{r_1}{r_2}\dfrac ND\\&=\dfrac{r_1}{r_2}\dfrac N1\\&=\dfrac{r_1}{r_2}N\end{aligned}`)
        ] : [])),
      guruPart('Apply the compound-angle identities', 'கூட்டுக் கோண முற்றொருமைகளைப் பயன்படுத்துக',
        eq(m`\cos(`+t+')=c_1c_2'+realSign+'s_1s_2'),
        eq(m`\sin(`+t+')=s_1c_2'+sign+'c_1s_2'),
        key(lhs+'='+radius+m`\bigl[\cos(`+t+m`)+i\sin(`+t+m`)\bigr]`),
        eq(m`\operatorname{Arg}`+arg+m`\equiv`+t+m`\pmod{2\pi}`),
        p('A zero result has no argument. Reduce the angle to @0 for the principal value.',
          'விடை பூச்சியமெனில் வீச்சு வரையறுக்கப்படாது. முதன்மை மதிப்புக்குக் கோணத்தை @0 இடைவெளிக்குள் கொண்டு வருக.',m`(-\pi,\pi]`)),
      geometry('Rotate and scale', 'சுழற்சியும் அளவு மாற்றமும்',
        divide ? fig('quotient-rays','Turn the first ray clockwise by 60° and divide its length by 3/2.',
          'முதல் கதிரைக் கடிகாரத் திசையில் 60° சுழற்றி அதன் நீளத்தை 3/2 ஆல் வகுக்கவும்.') :
          fig('product-rays','Turn the first ray anticlockwise by 60° and multiply its length by 3/2.',
            'முதல் கதிரைக் கடிகார எதிர்த்திசையில் 60° சுழற்றி அதன் நீளத்தை 3/2 ஆல் பெருக்குக.'),
        divide ? eq(m`\dfrac{3i}{\frac32 e^{i\pi/3}}=\sqrt3+i`) : eq(m`(\sqrt3+i)\dfrac32 e^{i\pi/3}=3i`),
        p('Positive turns are anticlockwise, negative turns clockwise. A unit factor changes only the direction. A positive real factor changes only the length.',
          'நேர்மச் சுழற்சி கடிகார எதிர்த்திசையிலும் எதிர்மச் சுழற்சி கடிகாரத் திசையிலும் அமையும். அலகு மட்டு எனில் திசை மட்டும் மாறும். நேர்ம மெய்யெண் எனில் நீளம் மட்டும் மாறும்.')),
      ...(divide ? [guruPart('Revision · Modulus and angle', 'மீள்பார்வை · மட்டும் வீச்சும்',
        p('For nonzero inputs, read each pair as length and angle modulo @0.',
          'பூச்சியமற்ற எண்களுக்கு ஒவ்வொரு சோடியும் மட்டையும் @0 இன் முழு மடங்கு நீக்கிய வீச்சையும் தரும்.',m`2\pi`),
        key(m`\begin{aligned}z^{-1}&:\left(\dfrac1r,-\theta\right)\\z_1z_2&:(r_1r_2,\theta_1+\theta_2)\\\dfrac{z_1}{z_2}&:\left(\dfrac{r_1}{r_2},\theta_1-\theta_2\right)\end{aligned}`)
      )] : [])
    ]);
  }

  const theorems = [
    theoremEntry(
      'multiplicative-inverse',
      'Proved Property · §2.3.1', 'நிரூபிக்கப்பட்ட பண்பு · §2.3.1',
      '§2.3.1 · EN pp.59–60 (PDF 67–68) · TA pp.65–66 (PDF 73–74)',
      '§2.3.1 · EN பக்.59–60 (PDF 67–68) · TA பக்.65–66 (PDF 73–74)',
      'Multiplicative inverse of a non-zero complex number', 'பூஜ்ஜியமற்ற கலப்பெண்ணின் பெருக்கல் நேர்மாறு',
      [
        p('For @0 with @1 and @2, the inverse is the unique number @3 satisfying @4.',
          '@1 மற்றும் @2 கொண்ட @0 எனில் @4 என்ற சமன்பாட்டை நிறைவு செய்யும் ஒரே எண் @3 தான் அதன் பெருக்கல் நேர்மாறு.',
          'z=x+iy',m`x,y\in\mathbb R`,m`z\ne0`,'z^{-1}','zz^{-1}=1'),
        key(m`z^{-1}=\dfrac{x}{x^2+y^2}+i\dfrac{-y}{x^2+y^2},\qquad z\ne 0`)
      ],
      [
        p('Seek @0 with @1 such that @2.', '@1 எனக் கொண்டு @2 ஆகுமாறு @0-ஐக் காண்போம்.', 'u+iv',m`u,v\in\mathbb R`, 'z(u+iv)=1'),
        eq(m`(x+iy)(u+iv)=1+i0`),
        eq(m`(xu-yv)+i(xv+uy)=1+i0`),
        p('Equating real and imaginary parts gives @0 and @1.',
          'மெய் மற்றும் கற்பனைப் பகுதிகளைச் சமப்படுத்த @0 மற்றும் @1 கிடைக்கும்.',
          'xu-yv=1', 'uy+vx=0'),
        p('Solving simultaneously (using @0 since @1):',
          '@1 என்பதால் @0 கொண்டு இவ்விரு சமன்பாடுகளைத் தீர்க்க:', m`x^2+y^2>0`, m`z\ne 0`),
        eq(m`u=\dfrac{x}{x^2+y^2},\qquad v=\dfrac{-y}{x^2+y^2}`),
        eq(m`(x+iy)(u+iv)=\dfrac{x^2+y^2}{x^2+y^2}=1`),
        key(m`z^{-1}=\dfrac{x}{x^2+y^2}+i\dfrac{-y}{x^2+y^2}`)
      ],
      [
        guruPart('Given', 'கொடுக்கப்பட்டவை',
          p('A non-zero complex number @0 where @1 and at least one of @2 is non-zero (so @3).',
            '@1 மெய் எண்களாகவும் @2-இல் குறைந்தது ஒன்று பூஜ்ஜியமற்றதாகவும் (@3) உள்ள பூஜ்ஜியமற்ற கலப்பெண் @0.',
            'z=x+iy', m`x,y\in\mathbb{R}`, 'x,y', m`x^2+y^2>0`)),
        guruPart('To prove', 'நிரூபிக்க வேண்டியது',
          p('There exists a complex number @0 satisfying @1, with @2 and @3.',
            '@1-ஐ நிறைவு செய்யும் @0 என்ற கலப்பெண் உண்டு; இங்கு @2 மற்றும் @3.',
            'z^{-1}=u+iv', 'zz^{-1}=1', m`u=\dfrac{x}{x^2+y^2}`, m`v=\dfrac{-y}{x^2+y^2}`)),
        guruPart('Formula / property used & why applicable', 'பயன்படும் பண்பும் அது பொருந்தும் காரணமும்',
          p('We use Definition 2.2 (equality of complex numbers), which applies because @0 are real so @1 and @2 are real numbers. We divide by @3 only because @4 guarantees @5.',
            'வரையறை 2.2 (கலப்பெண்களின் சமத்தன்மை) பயன்படுத்தப்படுகிறது; @0 மெய் எண்கள் என்பதால் @1 மற்றும் @2 மெய் எண்கள். @4 என்பதால் @5 உறுதியாகி @3-ஆல் வகுக்கலாம்.',
            'x,y,u,v', 'xu-yv', 'xv+uy', 'x^2+y^2', m`z\ne 0`, m`x^2+y^2>0`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          p('Expand @0 using @1:', '@1 கொண்டு @0-ஐ விரிக்க:', '(x+iy)(u+iv)=1', 'i^2=-1'),
          eq(m`(xu-yv)+i(xv+uy)=1+0i`),
          p('Equate real and imaginary parts:', 'மெய், கற்பனைப் பகுதிகளைச் சமப்படுத்த:'),
          eq(m`\begin{aligned}xu-yv&=1 \quad\text{(1)}\\yu+xv&=0 \quad\text{(2)}\end{aligned}`),
          p('Eliminate @0 by computing @1:', '@1 செய்து @0-ஐ நீக்குக:', 'v', m`x\times(1)+y\times(2)`),
          eq(m`(x^2+y^2)u=x \implies u=\dfrac{x}{x^2+y^2}`),
          p('Eliminate @0 by computing @1:', '@1 செய்து @0-ஐ நீக்குக:', 'u', m`x\times(2)-y\times(1)`),
          eq(m`(x^2+y^2)v=-y \implies v=\dfrac{-y}{x^2+y^2}`),
          p('Check: @0, confirming this @1 is indeed the inverse.',
            'சரிபார்ப்பு: @0 என்பதால் @1 என்பது பெருக்கல் நேர்மாறு என உறுதியாகிறது.',
            m`(x+iy)\!\left(\dfrac{x-iy}{x^2+y^2}\right)=\dfrac{x^2+y^2}{x^2+y^2}=1`, 'u+iv')),
        guruPart('Conclusion', 'முடிவு',
          key(m`z^{-1}=\dfrac{x}{x^2+y^2}+i\dfrac{-y}{x^2+y^2}\qquad (z\ne 0)`))
      ],
      p('The inverse of @0 is @1. Check by multiplying to get @2.',
        '@0-இன் பெருக்கல் நேர்மாறு @1. பெருக்கிப் பார்த்து @2 எனச் சரிபார்க்கவும்.',
        '1+i',m`\dfrac{1-i}{2}`,m`(1+i)\dfrac{1-i}{2}=1`),
      [
        linkRef('g12-ch2-ex2.3-q3', 'Exercise 2.3 Q3', 'பயிற்சி 2.3 வினா 3'),
        linkRef('g12-ch2-example-2.7', 'Example 2.7', 'எடுத்துக்காட்டு 2.7')
      ]
    ),

    theoremEntry(
      'conjugate-sum-product',
      'Proved Properties · §2.4.2', 'நிரூபிக்கப்பட்ட பண்புகள் · §2.4.2',
      '§2.4.2, Summary · EN pp.61–62, 95 · TA pp.67–68, 101',
      '§2.4.2, பாடச்சுருக்கம் · EN பக்.61–62, 95 · TA பக்.67–68, 101',
      'Conjugate of a sum and a product', 'கூடுதல் மற்றும் பெருக்கலின் இணைக் கலப்பெண்',
      [
        p('For any two complex numbers @0 and @1:', 'எந்த இரு கலப்பெண்கள் @0 மற்றும் @1-க்கும்:', 'z_1', 'z_2'),
        key(m`\begin{aligned}\overline{z_1+z_2}&=\overline{z_1}+\overline{z_2}\\\overline{z_1z_2}&=\overline{z_1}\,\overline{z_2}\end{aligned}`)
      ],
      [
        p('Let @0 and @1 with @2.', '@2 மெய் எண்களாகக் கொண்ட @0 மற்றும் @1 என்க.', 'z_1=x_1+iy_1', 'z_2=x_2+iy_2', m`x_1,y_1,x_2,y_2\in\mathbb{R}`),
        eq(m`\begin{aligned}\overline{z_1+z_2}&=\overline{(x_1+x_2)+i(y_1+y_2)}\\&=(x_1+x_2)-i(y_1+y_2)\\&=(x_1-iy_1)+(x_2-iy_2)\\&=\overline{z_1}+\overline{z_2}\end{aligned}`),
        p('For the product, @0, so:', 'பெருக்கலுக்கு @0 என்பதால்:', 'z_1z_2=(x_1x_2-y_1y_2)+i(x_1y_2+x_2y_1)'),
        eq(m`\begin{aligned}\overline{z_1z_2}&=(x_1x_2-y_1y_2)-i(x_1y_2+x_2y_1)\\\overline{z_1}\,\overline{z_2}&=(x_1-iy_1)(x_2-iy_2)\\&=(x_1x_2-y_1y_2)-i(x_1y_2+x_2y_1)\end{aligned}`),
        key(m`\begin{aligned}\therefore\ \overline{z_1+z_2}&=\overline{z_1}+\overline{z_2}\\\overline{z_1z_2}&=\overline{z_1}\,\overline{z_2}\end{aligned}`)
      ],
      [
        guruPart('Given', 'கொடுக்கப்பட்டவை',
          p('Two arbitrary complex numbers @0 and @1 where @2 are real numbers.',
            '@2 மெய் எண்களாகக் கொண்ட ஏதேனும் இரு கலப்பெண்கள் @0 மற்றும் @1.',
            'z_1=x_1+iy_1', 'z_2=x_2+iy_2', 'x_1,y_1,x_2,y_2')),
        guruPart('To prove', 'நிரூபிக்க வேண்டியது',
          eq(m`\begin{aligned}(1)\ \overline{z_1+z_2}&=\overline{z_1}+\overline{z_2}\\(2)\ \overline{z_1z_2}&=\overline{z_1}\,\overline{z_2}\end{aligned}`)),
        guruPart('Formula / property used & why applicable', 'பயன்படும் பண்பும் அது பொருந்தும் காரணமும்',
          p('Definition 2.3 (@0) applies after writing each expression in standard rectangular form @1 with real @2.',
            'ஒவ்வொரு கோவையையும் மெய் @2 கொண்ட திட்ட செவ்வக வடிவில் @1 எழுதிய பின் வரையறை 2.3 (@0) பொருந்தும்.',
            m`\overline{a+ib}=a-ib`, 'a+ib', 'a,b')),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          p('Part (1): Combine real and imaginary parts first, then conjugate:', 'பகுதி (1): முதலில் மெய், கற்பனைப் பகுதிகளைச் சேர்த்துப் பின்னர் இணை காண்க:'),
          eq(m`\begin{aligned}\overline{z_1+z_2}&=\overline{(x_1+iy_1)+(x_2+iy_2)}\\&=\overline{(x_1+x_2)+i(y_1+y_2)}\\&=(x_1+x_2)-i(y_1+y_2)\\&=(x_1-iy_1)+(x_2-iy_2)=\overline{z_1}+\overline{z_2}\end{aligned}`),
          p('Part (2): Compute the left-hand side by multiplying first, then conjugating:', 'பகுதி (2): இடப்புறத்திற்கு முதலில் பெருக்கிப் பின்னர் இணை காண்க:'),
          eq(m`\begin{aligned}z_1z_2&=(x_1x_2-y_1y_2)+i(x_1y_2+x_2y_1)\\\overline{z_1z_2}&=(x_1x_2-y_1y_2)-i(x_1y_2+x_2y_1)\end{aligned}`),
          p('Now compute the right-hand side by conjugating each factor first, using @0:', 'வலப்புறத்திற்கு முதலில் இணை கண்டு பெருக்க (@0 கொண்டு):', m`(-iy_1)(-iy_2)=i^2y_1y_2=-y_1y_2`),
          eq(m`\begin{aligned}\overline{z_1}\,\overline{z_2}&=(x_1-iy_1)(x_2-iy_2)\\&=(x_1x_2-y_1y_2)-i(x_1y_2+x_2y_1)\end{aligned}`),
          p('Both sides have identical real and imaginary parts. By induction, both identities extend to any finite sum or product.',
            'இருபுறமும் மெய் மற்றும் கற்பனைப் பகுதிகள் சமம். கணிதத் தொகுத்தறிதலால் இவை முடிவுறு பல உறுப்புகளின் கூடுதல், பெருக்கலுக்கும் பொருந்தும்.')),
        guruPart('Conclusion', 'முடிவு',
          key(m`\begin{aligned}\overline{z_1+z_2}&=\overline{z_1}+\overline{z_2}\\\overline{z_1z_2}&=\overline{z_1}\,\overline{z_2}\end{aligned}`))
      ],
      p('Conjugate each factor before expanding. For example, @0.',
        'விரிவாக்குவதற்கு முன் ஒவ்வொரு காரணியின் இணைக் கலப்பெண்ணையும் காண்க. எடுத்துக்காட்டாக @0.',
        m`\overline{(1+i)(2-i)}=(1-i)(2+i)`),
      [
        linkRef('g12-ch2-ex2.4-q7-i', 'Exercise 2.4 Q7(i)', 'பயிற்சி 2.4 வினா 7(i)'),
        linkRef('g12-ch2-example-2.8', 'Example 2.8', 'எடுத்துக்காட்டு 2.8')
      ]
    ),

    theoremEntry(
      'conjugate-real-imaginary',
      'Proved Property · §2.4.2', 'நிரூபிக்கப்பட்ட பண்பு · §2.4.2',
      '§2.4.2, Summary · EN pp.61–62, 95 · TA pp.67–68, 101',
      '§2.4.2, பாடச்சுருக்கம் · EN பக்.61–62, 95 · TA பக்.67–68, 101',
      'Real & purely imaginary tests via conjugate', 'இணைக் கலப்பெண் வழி மெய் மற்றும் முழுவதும் கற்பனைச் சோதனை',
      [
        p('For any complex number @0, @1 is the real axis and @2 the imaginary axis. The origin satisfies both tests.',
          'எந்தக் கலப்பெண் @0-க்கும் இச்சோதனைகள் பொருந்தும். @1 மெய் அச்சு, @2 கற்பனை அச்சு. ஆதிப்புள்ளி இரு நிபந்தனைகளையும் நிறைவு செய்யும்.',
          'z',m`\mathbb R`,m`i\mathbb R=\{iy:y\in\mathbb R\}`),
        key(m`\begin{aligned}(i)\ & z\in\mathbb{R} \iff z=\overline{z}\\(ii)\ & z\in i\mathbb{R} \iff z=-\overline{z}\end{aligned}`)
      ],
      [
        p('Let @0 with @1, so @2.', '@1 மெய் எண்களாகக் கொண்ட @0 என்க; ஆகவே @2.', 'z=x+iy', m`x,y\in\mathbb{R}`, m`\overline{z}=x-iy`),
        eq(m`\begin{aligned}z=\overline{z} &\iff x+iy=x-iy\\&\iff 2iy=0 \iff y=0\\&\iff z\in\mathbb{R}\end{aligned}`),
        eq(m`\begin{aligned}z=-\overline{z} &\iff x+iy=-(x-iy)\\&\iff 2x=0 \iff x=0\\&\iff z\in i\mathbb{R}\end{aligned}`)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given @0 with @1, we prove both biconditional ("if and only if") statements: @2 characterizes real numbers and @3 characterizes purely imaginary numbers.',
            '@1 மெய் எண்களாகக் கொண்ட @0-க்கு பின்வரும் இருவழி கூற்றுகளையும் நிரூபிக்க வேண்டும்: @2 மெய் எண்ணையும் @3 முழுவதும் கற்பனை எண்ணையும் குறிக்கும்.',
            'z=x+iy', m`x,y\in\mathbb{R}`, m`z=\overline{z}`, m`z=-\overline{z}`)),
        guruPart('Formula / property used & why applicable', 'பயன்படும் பண்பும் அது பொருந்தும் காரணமும்',
          p('By Definition 2.1, @0 is real iff @1 and purely imaginary iff @2. By Definition 2.3, @3. Every step below is reversible (logical equivalence @4).',
            'வரையறை 2.1-இன்படி @0 மெய் எண்ணாக இருக்கத் தேவையானதும் போதுமானதுமான நிபந்தனை @1; முழுவதும் கற்பனை எண்ணாக இருக்க நிபந்தனை @2. வரையறை 2.3-இன்படி @3. கீழுள்ள ஒவ்வொரு படியும் இருவழியும் மாறக்கூடியது (@4).',
            'z', 'y=0', 'x=0', m`\overline{z}=x-iy`, m`\iff`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          p('For (i):', '(i)-க்கு:'),
          eq(m`\begin{aligned}z=\overline{z} &\iff x+iy=x-iy\\&\iff 2iy=0\\&\iff y=0\quad(2i\ne 0)\\&\iff z\in\mathbb{R}\end{aligned}`),
          p('For (ii):', '(ii)-க்கு:'),
          eq(m`\begin{aligned}z=-\overline{z} &\iff x+iy=-x+iy\\&\iff 2x=0\\&\iff x=0\quad(2\ne 0)\\&\iff z\in i\mathbb{R}\end{aligned}`)),
        guruPart('Conclusion', 'முடிவு',
          key(m`\begin{aligned}z\in\mathbb{R}&\iff z=\overline{z}\\z\in i\mathbb{R}&\iff z=-\overline{z}\end{aligned}`))
      ],
      p('Test @0 without expanding. Its conjugate is @1, so @2 is purely imaginary. For @3 this gives @4.',
        '@0-ஐ விரிவாக்காமல் சோதிக்கலாம். அதன் இணைக் கலப்பெண் @1 என்பதால் @2 முழுவதும் கற்பனை எண். @3 எனில் @4.',
        m`u=z-\overline z`,m`\overline z-z=-u`,'u','z=2+3i','u=(2+3i)-(2-3i)=6i'),
      [
        linkRef('g12-ch2-ex2.4-q7-i', 'Exercise 2.4 Q7(i)', 'பயிற்சி 2.4 வினா 7(i)'),
        linkRef('g12-ch2-example-2.8', 'Example 2.8', 'எடுத்துக்காட்டு 2.8')
      ]
    ),

    theoremEntry(
      'triangle-inequality',
      'Proved Property · §2.5.1', 'நிரூபிக்கப்பட்ட பண்பு · §2.5.1',
      '§2.5.1, Summary · EN pp.66–67, 95 · TA pp.72–73, 101–102',
      '§2.5.1, பாடச்சுருக்கம் · EN பக்.66–67, 95 · TA பக்.72–73, 101–102',
      'Triangle inequality & reverse triangle inequality', 'முக்கோணச் சமனிலியும் எதிர் முக்கோணச் சமனிலியும்',
      [
        p('For any two complex numbers @0 and @1:', 'எந்த இரு கலப்பெண்கள் @0 மற்றும் @1-க்கும்:', 'z_1', 'z_2'),
        key(m`\begin{aligned}|z_1+z_2|&\le |z_1|+|z_2|\\|z_1-z_2|&\ge \big|\,|z_1|-|z_2|\,\big|\end{aligned}`)
      ],

      ...triangleProof,
      p('If @0, the distance from @1 to @2 satisfies @3. The points @4 and @5 attain the two bounds respectively.',
        '@0 எனில் @1-இலிருந்து @2 வரையுள்ள தொலைவுக்கு @3 பொருந்தும். முறையே @4, @5 ஆகிய புள்ளிகளில் இரு எல்லை மதிப்புகளும் கிடைக்கும்.',
        '|z|=3','z','2',m`1\le |z-2|\le5`,'z=3','z=-3'),
      [
        linkRef('g12-ch2-ex2.5-q4', 'Exercise 2.5 Q4', 'பயிற்சி 2.5 வினா 4'),
        linkRef('g12-ch2-example-2.13', 'Example 2.13', 'எடுத்துக்காட்டு 2.13')
      ],
      section('When is equality attained?', 'எப்போது சமம் ஏற்படும்?',
        p('The modulus of a sum is a direct displacement length; the sum of moduli is the length of the two-step path.', 'கூடுதலின் மட்டு மதிப்பு நேரடி இடப்பெயர்ச்சியின் நீளம்; மட்டு மதிப்புகளின் கூடுதல் இரண்டு தொடர் இடப்பெயர்ச்சிகளின் மொத்த நீளம்.'),
        p('If either number is zero, the lower and upper bounds are equal.', 'இரு கலப்பெண்களில் ஏதேனும் ஒன்று பூஜ்ஜியம் எனில் கீழ் மற்றும் மேல் எல்லைகள் சமம்.'),
        p('For nonzero numbers, the sum reaches the upper bound and the difference reaches the lower bound exactly when they lie on the same ray from the origin: @0 with @1.', 'பூஜ்ஜியமற்ற இரு எண்கள் ஆதியிலிருந்து ஒரே கதிரில் அமைந்தால், அமைந்தால் மட்டுமே கூடுதல் மேல் எல்லையையும் கழித்தல் கீழ் எல்லையையும் அடையும்: @0, @1.', 'z_1=tz_2', 't>0'),
        p('The sum reaches the lower bound and the difference reaches the upper bound exactly when the nonzero numbers lie on opposite rays: @0 with @1.', 'பூஜ்ஜியமற்ற இரு எண்கள் எதிரெதிர் கதிர்களில் அமைந்தால், அமைந்தால் மட்டுமே கூடுதல் கீழ் எல்லையையும் கழித்தல் மேல் எல்லையையும் அடையும்: @0, @1.', 'z_1=-tz_2', 't>0'),
        eq(m`\begin{aligned}|3+4i|&=5<3+4\\|(3+4i)-3|&=4>5-3\end{aligned}`),
        p('In the first example the displacements are 3 and 4i. In the second, the points 3+4i and 3 have distances 5 and 3 from the origin but are 4 units apart.', 'முதல் எடுத்துக்காட்டில் 3 மற்றும் 4i ஆகிய இடப்பெயர்ச்சிகள் கூட்டப்படுகின்றன. இரண்டாவதில் 3+4i, 3 ஆகிய புள்ளிகளின் ஆதியிலிருந்து தொலைவுகள் 5, 3; அவற்றின் இடைத்தொலைவு 4.'))
    ),

    theoremEntry(
      'modulus-product-quotient',
      'Proved Property · §2.5.1', 'நிரூபிக்கப்பட்ட பண்பு · §2.5.1',
      '§2.5.1, Summary · EN pp.67–68, 95 · TA pp.73–74, 101–102',
      '§2.5.1, பாடச்சுருக்கம் · EN பக்.67–68, 95 · TA பக்.73–74, 101–102',
      'Modulus of a product and quotient', 'பெருக்கல் மற்றும் வகுத்தலின் மட்டு மதிப்பு',
      [
        p('For any complex numbers @0 and @1:', 'எந்த இரு கலப்பெண்கள் @0 மற்றும் @1-க்கும்:', 'z_1', 'z_2'),
        key(m`\begin{aligned}|z_1z_2|&=|z_1|\,|z_2|\\\left|\dfrac{z_1}{z_2}\right|&=\dfrac{|z_1|}{|z_2|}\quad (z_2\ne 0)\end{aligned}`)
      ],
      [
        p('Using @0 and @1:', '@0 மற்றும் @1-ஐப் பயன்படுத்த:', m`|w|^2=w\overline{w}`, m`\overline{z_1z_2}=\overline{z_1}\,\overline{z_2}`),
        eq(m`\begin{aligned}|z_1z_2|^2&=(z_1z_2)\overline{(z_1z_2)}\\&=z_1 z_2 \overline{z_1}\,\overline{z_2}\\&=(z_1\overline{z_1})(z_2\overline{z_2})\\&=|z_1|^2|z_2|^2\end{aligned}`),
        p('Since moduli are non-negative, @0. For @1, write @2 and apply the product rule:',
          'மட்டுகள் குறையற்றவை என்பதால் @0. @1 எனில் @2 என எழுதிப் பெருக்கல் விதியைப் பயன்படுத்துக:', m`|z_1z_2|=|z_1|\,|z_2|`, m`z_2\ne 0`, m`z_1=\left(\dfrac{z_1}{z_2}\right)z_2`),
        eq(m`\begin{aligned}|z_1|&=\left|\dfrac{z_1}{z_2}\right|\,|z_2|\\\implies \left|\dfrac{z_1}{z_2}\right|&=\dfrac{|z_1|}{|z_2|}\end{aligned}`)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given @0, prove @1; and when @2, prove @3.',
            '@0 கொடுக்கப்பட்டுள்ளன. @1 என்றும், @2 எனும்போது @3 என்றும் நிரூபிக்க வேண்டும்.',
            m`z_1,z_2\in\mathbb{C}`, m`|z_1z_2|=|z_1|\,|z_2|`, m`z_2\ne 0`, m`\left|\dfrac{z_1}{z_2}\right|=\dfrac{|z_1|}{|z_2|}`)),
        guruPart('Properties used & why applicable', 'பயன்படும் பண்புகளும் காரணமும்',
          p('Uses @0, conjugate of product @1, commutativity and associativity of multiplication in @2, and @3 when @4 so division by @5 is valid.',
            '@0, பெருக்கலின் இணை @1, @2-இல் பெருக்கலின் பரிமாற்று–சேர்ப்புப் பண்புகள், மேலும் @4 எனில் @3 என்பதால் @5-ஆல் வகுக்கலாம்.',
            m`|w|^2=w\overline{w}`, m`\overline{z_1z_2}=\overline{z_1}\,\overline{z_2}`, m`\mathbb{C}`, '|z_2|>0', m`z_2\ne 0`, '|z_2|')),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          eq(m`\begin{aligned}|z_1z_2|^2&=(z_1z_2)\overline{(z_1z_2)}\\&=(z_1z_2)(\overline{z_1}\,\overline{z_2})\\&=(z_1\overline{z_1})(z_2\overline{z_2})\\&=|z_1|^2|z_2|^2=(|z_1|\,|z_2|)^2\end{aligned}`),
          p('Because @0 and @1, taking the non-negative square root gives @2. By induction, @3.',
            '@0 மற்றும் @1 என்பதால் குறையற்ற வர்க்கமூலம் எடுக்க @2 கிடைக்கும். தொகுத்தறிதலால் @3.',
            m`|z_1z_2|\ge 0`, m`|z_1|\,|z_2|\ge 0`, m`|z_1z_2|=|z_1|\,|z_2|`, m`|z_1z_2\cdots z_n|=|z_1|\,|z_2|\cdots |z_n|`),
          p('Now let @0 so @1. Applying the product rule to @2:', 'இப்போது @0 என்க; ஆகவே @1. @2-க்குப் பெருக்கல் விதியைப் பயன்படுத்த:', m`z_2\ne 0`, '|z_2|>0', m`z_1=\left(\dfrac{z_1}{z_2}\right)z_2`),
          eq(m`\begin{aligned}|z_1|&=\left|\dfrac{z_1}{z_2}\right|\cdot|z_2|\\\implies \left|\dfrac{z_1}{z_2}\right|&=\dfrac{|z_1|}{|z_2|}\end{aligned}`)),
        guruPart('Conclusion', 'முடிவு',
          key(m`\begin{aligned}|z_1z_2|&=|z_1|\,|z_2|\\\left|\dfrac{z_1}{z_2}\right|&=\dfrac{|z_1|}{|z_2|}\quad (z_2\ne 0)\end{aligned}`))
      ],
      p('Find the length without dividing complex numbers. Since @0 and @1, @2.',
        'கலப்பெண்களை வகுக்காமலே நீளத்தைக் காணலாம். @0 மற்றும் @1 என்பதால் @2.',
        '|3+4i|=5','|2i|=2',m`\left|\dfrac{3+4i}{2i}\right|=\dfrac{5}{2}`),
      [
        linkRef('g12-ch2-example-2.10', 'Example 2.10', 'எடுத்துக்காட்டு 2.10'),
        linkRef('g12-ch2-ex2.5-q7', 'Exercise 2.5 Q7', 'பயிற்சி 2.5 வினா 7')
      ]
    ),

    theoremEntry(
      'square-root-derivation',
      'Textbook Derivation · §2.5.2', 'பாடநூல் வருவிப்பு · §2.5.2',
      '§2.5.2, Summary · EN pp.71–72, 96 · TA pp.77–78, 102',
      '§2.5.2, பாடச்சுருக்கம் · EN பக்.71–72, 96 · TA பக்.77–78, 102',
      'Derivation of the square root formula', 'கலப்பெண் வர்க்கமூலச் சூத்திர வருவிப்பு',
      [
        p('For @0 with real @1 and @2, the principal root has positive real part. Its negative is the other solution.',
          '@0 என்க. @1 மெய் எண்கள், @2 எனில் முதன்மை வர்க்கமூலத்தின் மெய்ப் பகுதி மிகை. அதன் கூட்டல் நேர்மாறு மற்ற தீர்வு.', 'z=a+ib', 'a,b', m`b\ne 0`),
        key(principalRoot), eq(bothRoots)
      ],
      [
        p('Let @0 with @1. Squaring gives @2, so:', '@1 மெய் எண்களாக @0 என்க. வர்க்கப்படுத்த @2 கிடைப்பதால்:', m`w=x+iy,\ w^2=z`, m`x,y\in\mathbb R`, m`a+ib=(x^2-y^2)+i(2xy)`),
        eq(m`x^2-y^2=a,\qquad 2xy=b`),
        eq(m`(x^2+y^2)^2=(x^2-y^2)^2+4x^2y^2=a^2+b^2=|z|^2`),
        p('Since @0, we get @1. Solving with @2:', '@0 என்பதால் @1. இதனை @2 உடன் தீர்க்க:', m`x^2+y^2>0`, 'x^2+y^2=|z|', 'x^2-y^2=a'),
        eq(m`|x|=\sqrt{\dfrac{|z|+a}{2}},\qquad |y|=\sqrt{\dfrac{|z|-a}{2}}`),
        p('Because @0, @1 and @2 have the same sign when @3 and opposite signs when @4, encoded by @5:',
          '@0 என்பதால் @3 எனில் @1, @2 ஒரே குறியையும் @4 எனில் எதிர் குறியையும் பெறும்; இதை @5 குறிக்கிறது:', '2xy=b', 'x', 'y', 'b>0', 'b<0', m`\dfrac{b}{|b|}`),
        p('Take @0 for the principal root. Negate both parts for the second solution.',
          'முதன்மை வர்க்கமூலத்திற்கு @0 எனக் கொள்க. இரு பகுதிகளின் குறிகளையும் மாற்றினால் மற்ற தீர்வு கிடைக்கும்.', 'x>0'),
        key(principalRoot), eq(bothRoots)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given @0 with @1 and @2 (so @3), derive the exact formula for all complex numbers @4 such that @5.',
            '@1 மற்றும் @2 (@3) கொண்ட @0-க்கு @5-ஐ நிறைவு செய்யும் அனைத்து @4-க்கான சூத்திரத்தை வருவிக்க வேண்டும்.',
            'z=a+ib', m`a,b\in\mathbb{R}`, m`b\ne 0`, m`|z|=\sqrt{a^2+b^2}>|a|`, 'x+iy', '(x+iy)^2=a+ib')),
        guruPart('Properties used & why applicable', 'பயன்படும் பண்புகளும் காரணமும்',
          p('Uses Definition 2.2 (equating real and imaginary parts since @0), the algebraic identity @1, and @2 (which guarantees both @3 and @4 are strictly positive since @5).',
            '@0 என்பதால் வரையறை 2.2 (மெய், கற்பனைப் பகுதிகளைச் சமப்படுத்தல்), இயற்கணித முற்றொருமை @1, மற்றும் @2 (@5 என்பதால் @3, @4 இரண்டும் மிகை) பயன்படுத்தப்படுகின்றன.',
            m`x,y,a,b\in\mathbb{R}`, m`(x^2+y^2)^2=(x^2-y^2)^2+(2xy)^2`, m`|z|=\sqrt{a^2+b^2}>|a|`, '|z|+a', '|z|-a', m`b\ne 0`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          eq(m`(x+iy)^2=a+ib \implies (x^2-y^2)+i(2xy)=a+ib`),
          p('Equate real and imaginary parts:', 'மெய் மற்றும் கற்பனைப் பகுதிகளைச் சமப்படுத்த:'),
          eq(m`\begin{aligned}x^2-y^2&=a \quad\text{(1)}\\2xy&=b \quad\text{(2)}\end{aligned}`),
          p('Compute @0 using (1) and (2):', '(1), (2) கொண்டு @0 காண்க:', '(x^2+y^2)^2'),
          eq(m`(x^2+y^2)^2=(x^2-y^2)^2+(2xy)^2=a^2+b^2=|z|^2`),
          p('Since @0 are real and @1, @2 is strictly positive, so we take the positive root:', '@0 மெய் எண்கள் மற்றும் @1 என்பதால் @2 மிகை; எனவே மிகை வர்க்கமூலம் கொள்க:', 'x,y', m`b\ne 0`, 'x^2+y^2'),
          eq(m`x^2+y^2=|z| \quad\text{(3)}`),
          p('Add (1) and (3), then subtract (1) from (3):', '(1)-உம் (3)-உம் கூட்டி, பின்னர் (3)-இலிருந்து (1)-ஐக் கழிக்க:'),
          eq(m`2x^2=|z|+a \implies |x|=\sqrt{\dfrac{|z|+a}{2}}`),
          eq(m`2y^2=|z|-a \implies |y|=\sqrt{\dfrac{|z|-a}{2}}`),
          p('Of the four sign pairs, @0 selects only the two matching pairs: when @1, @2 and @3 have the same sign (@4); when @5, they have opposite signs (@6).',
            'நான்கு குறி இணைகளில் @0 ஆனது பொருந்தும் இரு இணைகளை மட்டுமே தேர்ந்தெடுக்கிறது: @1 எனில் @2, @3 ஒரே குறி (@4); @5 எனில் எதிர் குறி (@6).',
            '2xy=b', 'b>0', 'x', 'y', m`\dfrac{b}{|b|}=+1`, 'b<0', m`\dfrac{b}{|b|}=-1`),
          p('Check the magnitude of the product. Choose @0 for the principal root, then @1 fixes the sign of @2. Reversing both signs preserves both equations.',
            'பெருக்கற்பலனின் மட்டு மதிப்பைச் சரிபார்ப்போம். முதன்மை வர்க்கமூலத்திற்கு @0 எனக் கொள்க. @1 என்பது @2-இன் குறியைத் தீர்மானிக்கிறது. இரு குறிகளையும் மாற்றினாலும் இரு சமன்பாடுகளும் நிறைவேறும்.', 'x>0','2xy=b','y'),
          eq(m`2|x||y|=\sqrt{|z|^2-a^2}=|b|`)),
        guruPart('Conclusion', 'முடிவு',
          key(principalRoot), eq(bothRoots))
      ],
      p('For @0 the real and imaginary parts must have opposite signs since @1. Squaring @2 and @3 gives @4 in both cases.',
        '@0 எனில் @1 என்பதால் குறிகள் எதிரெதிராக அமைய வேண்டும். @2, @3 ஆகிய இரண்டையும் தனித்தனியே வர்க்கப்படுத்தினால் @4 கிடைக்கும்.',
        'w^2=3-4i',m`2\operatorname{Re}(w)\operatorname{Im}(w)=-4`,'2-i','-2+i','3-4i'),
      [
        linkRef('g12-ch2-example-2.17', 'Example 2.17', 'எடுத்துக்காட்டு 2.17'),
        linkRef('g12-ch2-ex2.5-q10-i', 'Exercise 2.5 Q10(i)', 'பயிற்சி 2.5 வினா 10(i)')
      ]
    ),

    theoremEntry(
      'polar-property-1',
      'Polar Property 1 · §2.7.2', 'துருவப் பண்பு 1 · §2.7.2',
      '§2.7.2 Property 1, Summary · EN pp.80, 96 · TA pp.86, 102',
      '§2.7.2 பண்பு 1, பாடச்சுருக்கம் · EN பக்.80, 96 · TA பக்.86, 102',
      'Multiplicative inverse in polar form', 'துருவ வடிவில் பெருக்கல் நேர்மாறு',
      [
        p('If @0 with @1, then:', '@1 கொண்ட @0 எனில்:', m`z=r(\cos\theta+i\sin\theta)`, 'r>0'),
        key(m`z^{-1}=\dfrac{1}{r}(\cos\theta-i\sin\theta)`)
      ],

      ...inverseProof,
      p('For @0, invert the length and reverse the angle. This gives @1.',
        '@0 எனில் நீளத்தின் பெருக்கல் நேர்மாறை எடுத்துக் கோணத்தின் குறியை மாற்றுக. எனவே @1.',
        'z=2i',m`z^{-1}=\dfrac{1}{2}e^{-i\pi/2}=-\dfrac{i}{2}`),
      [
        linkRef('g12-ch2-ex2.7-q2-ii', 'Exercise 2.7 Q2(ii)', 'பயிற்சி 2.7 வினா 2(ii)'),
        linkRef('g12-ch2-example-2.28', 'Example 2.28', 'எடுத்துக்காட்டு 2.28')
      ]
    ),

    theoremEntry(
      'polar-property-2',
      'Polar Property 2 · §2.7.2', 'துருவப் பண்பு 2 · §2.7.2',
      '§2.7.2 Property 2, Summary · EN pp.80–81, 96 · TA pp.86–87, 102',
      '§2.7.2 பண்பு 2, பாடச்சுருக்கம் · EN பக்.80–81, 96 · TA பக்.86–87, 102',
      'Multiplication in polar form & argument of a product', 'துருவ வடிவில் பெருக்கலும் பெருக்கலின் வீச்சும்',
      [
        p('If @0 and @1 (@2), then:', '@2 கொண்ட @0 மற்றும் @1 எனில்:', m`z_1=r_1(\cos\theta_1+i\sin\theta_1)`, m`z_2=r_2(\cos\theta_2+i\sin\theta_2)`, 'r_1,r_2>0'),
        key(m`z_1z_2=r_1r_2\bigl(\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\bigr)`),
        eq(m`\operatorname{Arg}(z_1z_2)\equiv\theta_1+\theta_2\pmod{2\pi}`),
        p('For the principal angle, add or subtract whole turns until the angle is in @0.',
          'முதன்மை வீச்சைப் பெற @0 இடைவெளியில் கோணம் அமையும் வரை முழுச் சுற்றுகளைக் கூட்டுக அல்லது கழிக்கவும்.',m`(-\pi,\pi]`)
      ],

      ...polarProof(false),
      p('For @0 the angle sum is @1. Subtract one full turn to get @2.',
        '@0 எனில் கோணங்களின் கூடுதல் @1. ஒரு முழுச் சுற்றைக் கழித்தால் @2 கிடைக்கும்.',
        '(-1)i=-i',m`\pi+\dfrac{\pi}{2}=\dfrac{3\pi}{2}`,m`\operatorname{Arg}(-i)=-\dfrac{\pi}{2}`),
      [
        linkRef('g12-ch2-example-2.25', 'Example 2.25', 'எடுத்துக்காட்டு 2.25'),
        linkRef('g12-ch2-ex2.7-q2-i', 'Exercise 2.7 Q2(i)', 'பயிற்சி 2.7 வினா 2(i)')
      ]
    ),

    theoremEntry(
      'polar-property-3',
      'Polar Property 3 · §2.7.2', 'துருவப் பண்பு 3 · §2.7.2',
      '§2.7.2 Property 3, Summary · EN pp.81, 96 · TA pp.87, 102',
      '§2.7.2 பண்பு 3, பாடச்சுருக்கம் · EN பக்.81, 96 · TA பக்.87, 102',
      'Division in polar form & argument of a quotient', 'துருவ வடிவில் வகுத்தலும் வகுத்தலின் வீச்சும்',
      [
        p('If @0 and @1 with @2 (@3), then:', '@2 (@3) கொண்ட @0 மற்றும் @1 எனில்:', m`z_1=r_1(\cos\theta_1+i\sin\theta_1)`, m`z_2=r_2(\cos\theta_2+i\sin\theta_2)`, m`z_2\ne 0`, 'r_1,r_2>0'),
        key(m`\dfrac{z_1}{z_2}=\dfrac{r_1}{r_2}\bigl[\cos(\theta_1-\theta_2)+i\sin(\theta_1-\theta_2)\bigr]`),
        eq(m`\operatorname{Arg}\!\left(\dfrac{z_1}{z_2}\right)\equiv\theta_1-\theta_2\pmod{2\pi}`),
        p('For the principal angle, add or subtract whole turns until the angle is in @0.',
          'முதன்மை வீச்சைப் பெற @0 இடைவெளியில் கோணம் அமையும் வரை முழுச் சுற்றுகளைக் கூட்டுக அல்லது கழிக்கவும்.',m`(-\pi,\pi]`)
      ],

      ...polarProof(true),
      p('Dividing @0 by @1 subtracts @2 from its angle. The length stays @3, so @4.',
        '@0-ஐ @1-ஆல் வகுக்கும்போது அதன் கோணத்திலிருந்து @2 கழிகிறது. நீளம் @3 ஆகவே இருப்பதால் @4.',
        '2','i',m`\dfrac{\pi}{2}`,'2',m`\dfrac{2}{i}=-2i`),
      [
        linkRef('g12-ch2-example-2.26', 'Example 2.26', 'எடுத்துக்காட்டு 2.26'),
        linkRef('g12-ch2-ex2.7-q2-ii', 'Exercise 2.7 Q2(ii)', 'பயிற்சி 2.7 வினா 2(ii)')
      ]
    ),

    theoremEntry(
      'de-moivre',
      'Named Theorem · §2.8.1', 'பெயரிடப்பட்ட தேற்றம் · §2.8.1',
      '§2.8.1, §2.8.2 Remark, Summary · EN pp.83, 87, 96 · TA pp.89, 93, 102',
      '§2.8.1, §2.8.2 மேற்குறிப்பு, பாடச்சுருக்கம் · EN பக்.83, 87, 96 · TA பக்.89, 93, 102',
      'De Moivre’s Theorem', 'டி மாய்வரின் தேற்றம்',
      [
        p('(a) Take a real angle @0 in radians and an integer @1.',
          '(a) ரேடியனில் அளந்த மெய் மதிப்புள்ள கோணம் @0, முழு எண் @1 என்க.',m`\theta`,'n'),
        key(m`(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta`),
        p('(b) Write the rational exponent @0 in lowest terms with integers @1. Then @2 is one value of @3. All values solve @4 for @5.',
          '(b) விகிதமுறு அடுக்கு @0-ஐ @1 முழு எண்களாகக் கொண்டு சுருக்கிய வடிவில் எழுதுக. அப்போது @2 என்பது @3-இன் மதிப்புகளில் ஒன்று. @5 எனில் இம்மதிப்புகள் அனைத்தும் @4-இன் தீர்வுகள்.',
          m`x=\dfrac{p}{q}`,m`p,q\ (q>0)`,m`\cos x\theta+i\sin x\theta`,m`(\cos\theta+i\sin\theta)^x`,'w^q=u^p',m`u=\cos\theta+i\sin\theta`)
      ],
      [
        p('Case 1 (@0, mathematical induction): For @1, LHS @2 RHS. Assume true for @3: @4. Multiply both sides by @5:',
          'நிலை 1 (@0, கணிதத் தொகுத்தறிதல்): @1-க்கு இடப்புறம் @2 வலப்புறம். @3-க்கு உண்மை என்க: @4. இருபுறமும் @5-ஆல் பெருக்க:',
          m`n\in\mathbb{Z}^+`, 'n=1', '=', 'n=k', m`(\cos\theta+i\sin\theta)^k=\cos k\theta+i\sin k\theta`, m`\cos\theta+i\sin\theta`),
        eq(m`\begin{aligned}&(\cos\theta+i\sin\theta)^{k+1}\\&=(\cos k\theta+i\sin k\theta)(\cos\theta+i\sin\theta)\\&=\cos((k+1)\theta)+i\sin((k+1)\theta)\end{aligned}`),
        p('Case 2 (@0): @1.', 'நிலை 2 (@0): @1.', m`n=0,\ |\cos\theta+i\sin\theta|=1`, m`(\cos\theta+i\sin\theta)^0=1=\cos 0+i\sin 0`),
        p('Case 3 (@0): Put @1 with @2. Using Case 1 and Polar Property 1:', 'நிலை 3 (@0): @2 உடன் @1 என்க. நிலை 1 மற்றும் துருவப் பண்பு 1 கொண்டு:', 'n<0', 'n=-m', m`m\in\mathbb{Z}^+`),
        eq(m`\begin{aligned}(\cos\theta+i\sin\theta)^{-m}&=\dfrac{1}{(\cos\theta+i\sin\theta)^m}\\&=\dfrac{1}{\cos m\theta+i\sin m\theta}\\&=\cos m\theta-i\sin m\theta\\&=\cos(-m\theta)+i\sin(-m\theta)\end{aligned}`),
        p('Rational case (@0, @1): @2, so @3 is one of the @4-th roots of @5.',
          'விகிதமுறு நிலை (@0, @1): @2 என்பதால் @3 என்பது @5-இன் @4-ஆம் படிமூலங்களில் ஒன்றாகும்.',
          m`x=\dfrac{p}{q}`, m`p\in\mathbb{Z},\ q\in\mathbb{Z}^+,\ \gcd(|p|,q)=1`, m`\left(\cos\dfrac{p}{q}\theta+i\sin\dfrac{p}{q}\theta\right)^q=\cos p\theta+i\sin p\theta=(\cos\theta+i\sin\theta)^p`, m`\cos x\theta+i\sin x\theta`, 'q', m`(\cos\theta+i\sin\theta)^p`)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given any real angle @0 and integer @1, prove @2; and for rational @3 (@4), prove @5 is one of the values of @6.',
            'எந்த மெய் கோணம் @0 மற்றும் முழு எண் @1-க்கும் @2 என்றும், விகிதமுறு @3 (@4)-க்கு @5 என்பது @6-இன் மதிப்புகளில் ஒன்று என்றும் நிரூபிக்க வேண்டும்.',
            m`\theta`, 'n', m`(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta`, m`x=\dfrac{p}{q}`, m`p\in\mathbb{Z},\ q\in\mathbb{Z}^+,\ \gcd(|p|,q)=1`, m`\cos x\theta+i\sin x\theta`, m`(\cos\theta+i\sin\theta)^x`)),
        guruPart('Properties used & why applicable', 'பயன்படும் பண்புகளும் காரணமும்',
          p('Uses Polar Property 2 (angle addition on products), Polar Property 1 (multiplicative inverse of a unit-modulus number since @0), and the even/odd parity identities @1 and @2.',
            'துருவப் பண்பு 2 (பெருக்கலில் கோணக் கூட்டல்), துருவப் பண்பு 1 (@0 என்பதால் அலகு மட்டெண்ணின் நேர்மாறு) மற்றும் இரட்டை–ஒற்றைச் சார்பு முற்றொருமைகள் @1, @2 பயன்படுத்தப்படுகின்றன.',
            m`|\cos m\theta+i\sin m\theta|=1\ne 0`, m`\cos(-\phi)=\cos\phi`, m`\sin(-\phi)=-\sin\phi`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          p('1. Positive integers (@0): Base @1 holds trivially: @2. Assume @3 holds for some @4. Multiply both sides by @5 and apply Polar Property 2:',
            '1. மிகை முழு எண்கள் (@0): அடிப்படை @1 வெளிப்படையாக உண்மை: @2. ஏதேனும் @4-க்கு @3 உண்மை என்க. இருபுறமும் @5-ஆல் பெருக்கித் துருவப் பண்பு 2-ஐப் பயன்படுத்துக:',
            m`n\in\mathbb{Z}^+`, 'n=1', m`(\cos\theta+i\sin\theta)^1=\cos 1\theta+i\sin 1\theta`, m`(\cos\theta+i\sin\theta)^k=\cos k\theta+i\sin k\theta`, m`k\ge 1`, m`\cos\theta+i\sin\theta`),
          eq(m`\begin{aligned}&(\cos\theta+i\sin\theta)^{k+1}\\&=(\cos k\theta+i\sin k\theta)(\cos\theta+i\sin\theta)\\&=\cos(k\theta+\theta)+i\sin(k\theta+\theta)\\&=\cos((k+1)\theta)+i\sin((k+1)\theta)\end{aligned}`),
          p('By mathematical induction, the formula holds for all positive integers @0.', 'கணிதத் தொகுத்தறிதலின்படி அனைத்து மிகை முழு எண்கள் @0-க்கும் உண்மை.', 'n'),
          p('2. Zero (@0): Since @1, @2.', '2. பூஜ்ஜியம் (@0): @1 என்பதால் @2.', 'n=0', m`\cos\theta+i\sin\theta\ne 0`, m`(\cos\theta+i\sin\theta)^0=1=\cos 0+i\sin 0`),
          p('3. Negative integers (@0): Let @1 where @2. Apply the positive-integer result in the denominator and Polar Property 1:',
            '3. குறை முழு எண்கள் (@0): @2 உடன் @1 என்க. பகுதியில் மிகை முழு எண் முடிவையும் துருவப் பண்பு 1-ஐயும் பயன்படுத்துக:', 'n<0', 'n=-m', m`m\in\mathbb{Z}^+`),
          eq(m`\begin{aligned}(\cos\theta+i\sin\theta)^{-m}&=\dfrac{1}{(\cos\theta+i\sin\theta)^m}\\&=\dfrac{1}{\cos m\theta+i\sin m\theta}\\&=\cos m\theta-i\sin m\theta\\&=\cos(-m\theta)+i\sin(-m\theta)\\&=\cos n\theta+i\sin n\theta\end{aligned}`),
          p('4. Rational exponent @0 (@1): Raise @2 to the integer power @3 using the integer case:', '4. விகிதமுறு அடுக்கு @0 (@1): முழு எண் முடிவைக் கொண்டு @2-ஐ @3 அடுக்கிற்கு உயர்த்துக:', m`x=\dfrac{p}{q}`, m`p\in\mathbb{Z},\ q\in\mathbb{Z}^+,\ \gcd(|p|,q)=1`, m`\cos\frac{p}{q}\theta+i\sin\frac{p}{q}\theta`, 'q'),
          eq(m`\begin{aligned}&\left(\cos\dfrac{p}{q}\theta+i\sin\dfrac{p}{q}\theta\right)^q\\&=\cos p\theta+i\sin p\theta\\&=(\cos\theta+i\sin\theta)^p\end{aligned}`),
          p('Therefore @0 is one of the @1-th roots of @2, i.e., one of the values of @3.',
            'எனவே @0 என்பது @2-இன் @1-ஆம் படிமூலங்களில் ஒன்று; அதாவது @3-இன் மதிப்புகளில் ஒன்று.',
            m`\cos\frac{p}{q}\theta+i\sin\frac{p}{q}\theta`, 'q', m`(\cos\theta+i\sin\theta)^p`, m`(\cos\theta+i\sin\theta)^{p/q}`)),
        guruPart('Conclusion', 'முடிவு',
          key(m`(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta\quad (n\in\mathbb{Z})`))
      ],
      p('For @0, the third power triples the angle to @1. Hence @2.',
        '@0 எனில் மூன்றாம் அடுக்கில் கோணம் மும்மடங்காகி @1 ஆகும். ஆகவே @2.',
        m`z=e^{i\pi/3}`,m`\pi`,'z^3=-1'),
      [
        linkRef('g12-ch2-example-2.28', 'Example 2.28', 'எடுத்துக்காட்டு 2.28'),
        linkRef('g12-ch2-ex2.8-q1', 'Exercise 2.8 Q1', 'பயிற்சி 2.8 வினா 1'),
        linkRef('g12-ch2-ex2.8-q3', 'Exercise 2.8 Q3', 'பயிற்சி 2.8 வினா 3')
      ]
    ),

    theoremEntry(
      'de-moivre-corollaries',
      'Official Corollaries (1)–(4) · §2.8.1', 'அதிகாரப்பூர்வ இணைத்தேற்றங்கள் (1)–(4) · §2.8.1',
      '§2.8.1 Corollary · EN p.83 (PDF 91) · TA p.89 (PDF 97)',
      '§2.8.1 இணைத்தேற்றம் · EN பக்.83 (PDF 91) · TA பக்.89 (PDF 97)',
      'Corollaries of De Moivre’s Theorem', 'டி மாய்வரின் தேற்றத்தின் இணைத்தேற்றங்கள்',
      [
        p('For any real angle @0 and any integer @1:', 'எந்த மெய் கோணம் @0 மற்றும் முழு எண் @1-க்கும்:', m`\theta`, 'n'),
        key(m`\begin{aligned}(1)\ (\cos\theta-i\sin\theta)^n&=\cos n\theta-i\sin n\theta\\(2)\ (\cos\theta+i\sin\theta)^{-n}&=\cos n\theta-i\sin n\theta\\(3)\ (\cos\theta-i\sin\theta)^{-n}&=\cos n\theta+i\sin n\theta\\(4)\ \sin\theta+i\cos\theta&=i(\cos\theta-i\sin\theta)\end{aligned}`)
      ],
      [
        p('Rewrite minus signs using @0 and @1, then apply De Moivre’s Theorem:', '@0 மற்றும் @1 கொண்டு கழித்தல் குறியை மாற்றி டி மாய்வரின் தேற்றத்தைப் பயன்படுத்துக:', m`\cos(-\theta)=\cos\theta`, m`\sin(-\theta)=-\sin\theta`),
        eq(m`\begin{aligned}(1)\ &(\cos\theta-i\sin\theta)^n\\&=(\cos(-\theta)+i\sin(-\theta))^n\\&=\cos(-n\theta)+i\sin(-n\theta)\\&=\cos n\theta-i\sin n\theta\end{aligned}`), eq(m`\begin{aligned}(2)\ &(\cos\theta+i\sin\theta)^{-n}\\&=\cos(-n\theta)+i\sin(-n\theta)\\&=\cos n\theta-i\sin n\theta\end{aligned}`), eq(m`\begin{aligned}(3)\ &(\cos\theta-i\sin\theta)^{-n}\\&=(\cos(-\theta)+i\sin(-\theta))^{-n}\\&=\cos n\theta+i\sin n\theta\end{aligned}`), eq(m`\begin{aligned}(4)\ &i(\cos\theta-i\sin\theta)\\&=i\cos\theta-i^2\sin\theta\\&=\sin\theta+i\cos\theta\end{aligned}`)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given @0 and @1, verify all four textbook corollaries directly from De Moivre’s Theorem and @2.',
            '@0 மற்றும் @1-க்கு டி மாய்வரின் தேற்றம் மற்றும் @2 கொண்டு பாடநூலின் நான்கு இணைத்தேற்றங்களையும் நிறுவ வேண்டும்.',
            m`\theta\in\mathbb{R}`, m`n\in\mathbb{Z}`, 'i^2=-1')),
        guruPart('Properties used & why applicable', 'பயன்படும் பண்புகளும் காரணமும்',
          p('De Moivre’s Theorem applies strictly to @0 with integer exponent. Converting @1 to @2 puts the base into standard form using @3 and @4.',
            'டி மாய்வரின் தேற்றம் முழு எண் அடுக்கு கொண்ட @0-க்கு மட்டுமே நேரடியாகப் பொருந்தும். @3, @4 கொண்டு @1-ஐ @2 என்ற திட்ட வடிவில் மாற்றலாம்.',
            m`\cos\phi+i\sin\phi`, m`\cos\theta-i\sin\theta`, m`\cos(-\theta)+i\sin(-\theta)`, m`\cos(-\theta)=\cos\theta`, m`\sin(-\theta)=-\sin\theta`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          p('(1) Substitute @0 into De Moivre’s Theorem:', '(1) டி மாய்வரின் தேற்றத்தில் @0 எனப் பிரதியிடுக:', m`\phi=-\theta`),
          eq(m`\begin{aligned}(\cos\theta-i\sin\theta)^n&=(\cos(-\theta)+i\sin(-\theta))^n\\&=\cos(-n\theta)+i\sin(-n\theta)\\&=\cos n\theta-i\sin n\theta\end{aligned}`),
          p('(2) Apply De Moivre’s Theorem with integer exponent @0:', '(2) முழு எண் அடுக்கு @0 கொண்டு டி மாய்வரின் தேற்றத்தைப் பயன்படுத்துக:', '-n'),
          eq(m`\begin{aligned}(\cos\theta+i\sin\theta)^{-n}&=\cos(-n\theta)+i\sin(-n\theta)\\&=\cos n\theta-i\sin n\theta\end{aligned}`),
          p('(3) Combine @0 and exponent @1:', '(3) @0 மற்றும் அடுக்கு @1-ஐ இணைக்க:', m`\phi=-\theta`, '-n'),
          eq(m`\begin{aligned}(\cos\theta-i\sin\theta)^{-n}&=(\cos(-\theta)+i\sin(-\theta))^{-n}\\&=\cos((-n)(-\theta))+i\sin((-n)(-\theta))\\&=\cos n\theta+i\sin n\theta\end{aligned}`),
          p('(4) Expand the right-hand side using @0:', '(4) @0 கொண்டு வலப்புறத்தை விரிக்க:', 'i^2=-1'),
          eq(m`i(\cos\theta-i\sin\theta)=i\cos\theta-i^2\sin\theta=\sin\theta+i\cos\theta`)),
        guruPart('Conclusion', 'முடிவு',
          p('All four corollaries hold for every @0 and @1.', 'அனைத்து @0 மற்றும் @1-க்கும் நான்கு இணைத்தேற்றங்களும் உண்மை.', m`\theta\in\mathbb{R}`, m`n\in\mathbb{Z}`))
      ],
      p('Use (4) before taking powers when sine comes first. At @0 the base is @1, so its square is @2.',
        'சைன் முதலில் வரும்போது அடுக்கேற்றுவதற்கு முன் (4)-ஐப் பயன்படுத்துக. @0 எனில் அடி @1. அதன் வர்க்கம் @2.',
        m`\theta=0`,'i','-1'),
      [
        linkRef('g12-ch2-ex2.8-q3', 'Exercise 2.8 Q3', 'பயிற்சி 2.8 வினா 3'),
        linkRef('g12-ch2-ex2.8-q1', 'Exercise 2.8 Q1', 'பயிற்சி 2.8 வினா 1')
      ]
    ),

    theoremEntry(
      'nth-roots-and-unity',
      'Textbook Derivation · §2.8.2–2.8.3', 'பாடநூல் வருவிப்பு · §2.8.2–2.8.3',
      '§2.8.2–2.8.3, Summary · EN pp.86–88, 96 · TA pp.92–94, 102',
      '§2.8.2–2.8.3, பாடச்சுருக்கம் · EN பக்.86–88, 96 · TA பக்.92–94, 102',
      'nth roots formula & sum and product of nth roots of unity', 'n-ஆம் படிமூலச் சூத்திரமும் ஒன்றின் படிமூலங்களின் கூடுதல்–பெருக்கலும்',
      [
        eq(m`w^n=z=re^{i\theta},\quad r>0,\quad n\in\mathbb Z^+`),
        key(nthRoot), eq(indices),
        p('For a positive integer @0 these are all @0 distinct roots of a non-zero number. If @1, the sole root is @2. For @3 take @4. The symbols @5 and @6 give the sum and product of the roots of unity.',
          '@0 ஒரு மிகை முழு எண் எனில் இவையே பூஜ்ஜியமற்ற எண்ணின் வெவ்வேறான @0 படிமூலங்கள். @1 எனில் ஒரே மூலம் @2. @3 எனில் @4 என்க. @5, @6 ஆகியவை முறையே ஒன்றின் படிமூலங்களின் கூடுதலையும் பெருக்கற்பலனையும் குறிக்கும்.',
          'n','z=0','w=0','z=1',m`\omega=e^{\frac{2\pi i}{n}}`,m`\sum`,m`\prod`),
        key(m`\begin{aligned}\sum_{k=0}^{n-1}\omega^k&=\begin{cases}1& n=1\\0& n\ge2\end{cases}\\\prod_{k=0}^{n-1}\omega^k&=(-1)^{n-1}\end{aligned}`)
      ],
      [
        eq(m`w^n=0\iff w=0`),
        p('Let @0 satisfy @1 with @2 (@3):', '@2 (@3) உடன் @1-ஐ நிறைவு செய்யும் @0 என்க:', m`\rho>0,\ w=\rho(\cos\phi+i\sin\phi)`, 'w^n=z', m`z=r(\cos(\theta+2k\pi)+i\sin(\theta+2k\pi))`, m`k\in\mathbb{Z}`),
        eq(m`\begin{aligned}&\rho^n(\cos n\phi+i\sin n\phi)\\&=r\bigl(\cos(\theta+2k\pi)+i\sin(\theta+2k\pi)\bigr)\end{aligned}`),
        p('Comparing moduli and angles gives @0 and @1; distinct values arise for @2.',
          'மட்டுகளையும் கோணங்களையும் ஒப்பிட @0 மற்றும் @1; @2-க்கு வெவ்வேறான மூலங்கள் கிடைக்கும்.', m`\rho=\sqrt[n]{r}`, m`\phi=\dfrac{\theta+2k\pi}{n}`, m`k=0,1,\ldots,n-1`),
        eq(m`w_k^n=re^{i(\theta+2k\pi)}=z,\qquad w_j=w_k\iff n\mid(j-k)`),
        p('For @0 the single root is @1. For @2 take @3. Then @4, so the geometric sum is valid.',
          '@0 எனில் ஒரே மூலம் @1. @2 எனில் @3 என்க. அப்போது @4 என்பதால் பெருக்குத் தொடர் கூட்டுச் சூத்திரத்தைப் பயன்படுத்தலாம்.',
          m`n=1,\ z=1`,'1',m`z=1,\ n\ge2`,m`\omega=e^{\frac{2\pi i}{n}}`,m`\omega^n=1,\ \omega\ne1`),
        eq(m`\begin{aligned}&\sum_{k=0}^{n-1}\omega^k\\&=\dfrac{1-\omega^n}{1-\omega}=\dfrac{1-1}{1-\omega}=0\end{aligned}`),
        eq(m`\begin{aligned}&\prod_{k=0}^{n-1}\omega^k\\&=\omega^{\frac{n(n-1)}{2}}=\bigl(e^{i\frac{2\pi}{n}}\bigr)^{\frac{n(n-1)}{2}}\\&=\bigl(e^{i\pi}\bigr)^{n-1}=(-1)^{n-1}\end{aligned}`)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given non-zero @0 (@1) and positive integer @2, derive all @2 distinct solutions of @3. Then for @4 (@5), prove the sum of all @2 roots of unity is @6 and their product is @7.',
            'பூஜ்ஜியமற்ற @0 (@1) மற்றும் மிகை முழு எண் @2-க்கு @3-இன் @2 வெவ்வேறான தீர்வுகளை வருவிக்கவும். பின்னர் @4 (@5)-க்கு ஒன்றின் அனைத்து @2 மூலங்களின் கூட்டுத்தொகை @6 எனவும் பெருக்கற்பலன் @7 எனவும் நிரூபிக்கவும்.',
            m`z=r(\cos\theta+i\sin\theta)`, 'r>0', 'n', 'w^n=z', m`z=1\implies w^n=1`, m`n\ge 2`, '0', '(-1)^{n-1}')),
        guruPart('Properties used & why applicable', 'பயன்படும் பண்புகளும் காரணமும்',
          p('Uses periodicity of @0 and @1 (period @2), De Moivre’s Theorem for positive integer @3, the geometric progression sum formula (applicable because @4 for @5), and Euler’s identity @6.',
            '@0, @1-இன் சுழற்சிப் பண்பு (கால அளவு @2), மிகை முழு எண் @3-க்கான டி மாய்வரின் தேற்றம், பெருக்குத் தொடர் கூட்டுத்தொகைச் சூத்திரம் (@5 எனும்போது @4 என்பதால் பொருந்தும்) மற்றும் ஆய்லர் முற்றொருமை @6 ஆகியவை பயன்படுத்தப்படுகின்றன.',
            m`\cos`, m`\sin`, m`2\pi`, 'n', m`\omega\ne 1`, m`n\ge 2`, m`e^{i\pi}=\cos\pi+i\sin\pi=-1`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          p('At @0, @1 forces @2. Otherwise the modulus is positive. For @3 the sum and product of the roots of unity both equal @4.',
            '@0 எனில் @1 என்பதால் @2. இல்லையெனில் மட்டு மிகை. @3 எனில் ஒன்றின் படிமூலங்களின் கூட்டுத்தொகை, பெருக்கற்பலன் இரண்டுமே @4.',
            'z=0',m`|w|^n=0`,'w=0','n=1','1'),
          p('Part 1 — General @0-th roots: Write @1 with @2, and @3 (@4). Apply De Moivre’s Theorem to @5:',
            'பகுதி 1 — பொது @0-ஆம் படிமூலங்கள்: @2 உடன் @1 எனவும் @3 (@4) எனவும் எழுதி @5-க்கு டி மாய்வரின் தேற்றத்தைப் பயன்படுத்துக:',
            'n', m`w=\rho(\cos\phi+i\sin\phi)`, m`\rho>0`, m`z=r(\cos(\theta+2k\pi)+i\sin(\theta+2k\pi))`, m`k\in\mathbb{Z}`, 'w^n=z'),
          eq(m`\begin{aligned}&\rho^n(\cos n\phi+i\sin n\phi)\\&=r\bigl(\cos(\theta+2k\pi)+i\sin(\theta+2k\pi)\bigr)\end{aligned}`),
          p('Match the positive moduli and angles:', 'மிகை மட்டுகளையும் கோணங்களையும் சமப்படுத்த:'),
          eq(m`\begin{aligned}\rho^n=r &\implies \rho=\sqrt[n]{r}\\n\phi=\theta+2k\pi &\implies \phi=\dfrac{\theta+2k\pi}{n}\end{aligned}`),
          p('For @0, the @1 angles @2 span less than @3 and are distinct; at @4, the angle increases by @3 and repeats @5 cyclically.',
            '@0-க்குக் கிடைக்கும் @1 கோணங்கள் @2 அனைத்தும் @3-ஐ விடக் குறைவான இடைவெளியில் வெவ்வேறானவை; @4 எனும்போது கோணம் @3 கூடி @5 மீண்டும் சுழற்சியாக வரும்.',
            m`k=0,1,\ldots,n-1`, 'n', m`\dfrac{\theta+2k\pi}{n}`, m`2\pi`, 'k=n', 'k=0'),
          eq(m`w_k^n=re^{i(\theta+2k\pi)}=z`),
          p('Every integer has one remainder on division by @0. Indices @1 and @2 give the same point exactly when their angles differ by whole turns.',
            'ஒவ்வொரு முழு எண்ணையும் @0-ஆல் வகுக்க ஒரே ஒரு மீதி கிடைக்கும். @1, @2 ஆகிய குறியீடுகளுக்குரிய கோணங்களின் வேறுபாடு முழுச் சுற்றுகளாக இருந்தால் மட்டுமே அவை ஒரே புள்ளியைக் குறிக்கும்.', 'n','j','k'),
          eq(m`w_j=w_k\iff\dfrac{2\pi(j-k)}{n}\in2\pi\mathbb Z\iff n\mid(j-k)`),
          p('Part 2 — Sum of @0-th roots of unity (@1): Setting @2 gives @3 with @4. Since @5 and @6:',
            'பகுதி 2 — ஒன்றின் @0-ஆம் படிமூலங்களின் கூடுதல் (@1): @2 எனில் @4 உடன் @3 கிடைக்கும். @5 மற்றும் @6 என்பதால்:',
            'n', m`n\ge 2`, m`r=1,\ \theta=0`, m`1,\omega,\omega^2,\ldots,\omega^{n-1}`, m`\omega=e^{i\frac{2\pi}{n}}`, m`\omega\ne 1`, m`\omega^n=e^{i2\pi}=1`),
          eq(m`\begin{aligned}&\sum_{k=0}^{n-1}\omega^k\\&=\dfrac{1-\omega^n}{1-\omega}=\dfrac{1-1}{1-\omega}=0\end{aligned}`),
          p('Part 3 — Product of @0-th roots of unity: Add the exponents @1:', 'பகுதி 3 — ஒன்றின் @0-ஆம் படிமூலங்களின் பெருக்கற்பலன்: அடுக்குகளைக் கூட்ட (@1):', 'n', m`0+1+2+\cdots+(n-1)=\dfrac{n(n-1)}{2}`),
          eq(m`\begin{aligned}&\prod_{k=0}^{n-1}\omega^k\\&=\omega^{\frac{n(n-1)}{2}}=\left(e^{i\frac{2\pi}{n}}\right)^{\frac{n(n-1)}{2}}\\&=e^{i\pi(n-1)}=\left(e^{i\pi}\right)^{n-1}=(-1)^{n-1}\end{aligned}`)),
        guruPart('Conclusion', 'முடிவு',
          key(m`\begin{aligned}\sum_{k=0}^{n-1}\omega^k&=0\quad(n\ge2)\\\prod_{k=0}^{n-1}\omega^k&=(-1)^{n-1}\end{aligned}`))
      ],
      p('For @0, take the square root of the length @1 and halve the angles @2 and @3. The roots are @4 and @5.',
        '@0 எனில் நீளம் @1-இன் வர்க்கமூலத்தை எடுத்து @2, @3 ஆகிய கோணங்களைப் பாதியாக்குக. படிமூலங்கள் @4 மற்றும் @5.',
        'w^2=-4','4',m`\pi`,m`3\pi`,'2i','-2i'),
      [
        linkRef('g12-ch2-example-2.32', 'Example 2.32', 'எடுத்துக்காட்டு 2.32'),
        linkRef('g12-ch2-example-2.35', 'Example 2.35', 'எடுத்துக்காட்டு 2.35'),
        linkRef('g12-ch2-ex2.8-q5', 'Exercise 2.8 Q5', 'பயிற்சி 2.8 வினா 5')
      ]
    )
  ];

  // A prediction, its explanation and a related reading. Shared slots keep both languages in sync.
  const check = (en, ta, related, answer, answerTa, ...slots) => ({
    ...pair(en, ta), related, explanation: p(answer, answerTa, ...slots)
  });
  const checks = {
    "definitions/imaginary-unit": check(
      "Why does the equation have two roots?", "சமன்பாட்டிற்கு ஏன் இரு மூலங்கள்?",
      "formulas/powers-of-i",
      "Both @0 and @1 square to @2. The symbol @3 names only the principal root, @0.",
      "@0, @1 ஆகிய இரண்டின் வர்க்கமும் @2. @3 என்ற குறியீடு முதன்மை மூலம் @0 ஐ மட்டும் குறிக்கும்.",
      "i", "-i", "-1", "\\sqrt{-1}"),
    "definitions/rectangular-form": check(
      "Is the imaginary part itself imaginary?", "கற்பனைப் பகுதியும் கற்பனை எண்ணா?",
      "definitions/equality",
      "In @0, the coefficient of @1 is @2. It is a real number. The entire term is @3.",
      "@0 இல் @1 இன் கெழு @2. இது ஒரு மெய்யெண். முழு உறுப்பு @3.",
      "4-3i", "i", "-3", "-3i"),
    "definitions/equality": check(
      "Is matching one coordinate enough?", "ஓர் ஆயம் மட்டும் சமமாக இருந்தால் போதுமா?",
      "definitions/argand-plane",
      "Compare @0 and @1. The real parts match, but @2. The points are on opposite sides of the real axis.",
      "@0, @1 ஐ ஒப்பிடுக. மெய்ப் பகுதிகள் சமம். ஆனால் @2. புள்ளிகள் மெய் அச்சின் இருபுறமும் உள்ளன.",
      "2+i", "2-i", "1\\ne-1"),
    "definitions/argand-plane": check(
      "What does moving straight up change?", "நேராக மேலே நகர்ந்தால் எது மாறும்?",
      "formulas/complex-arithmetic",
      "Start at @0 and add @1. The point moves from @2 to @3. Only the imaginary part increases.",
      "@0 உடன் @1 ஐக் கூட்டுக. புள்ளி @2 இலிருந்து @3 க்கு நகரும். கற்பனைப் பகுதி மட்டும் அதிகரிக்கும்.",
      "-2+i", "2i", "(-2,1)", "(-2,3)"),
    "definitions/conjugate": check(
      "When does reflection leave a point fixed?", "பிரதிபலித்தாலும் புள்ளி எப்போது மாறாது?",
      "theorems/conjugate-real-imaginary",
      "The vertical coordinate changes from @0 to @1. These are equal only when @2, on the real axis.",
      "செங்குத்து ஆயம் @0 இலிருந்து @1 ஆக மாறும். மெய் அச்சில் @2 என இருக்கும்போது மட்டுமே இரண்டும் சமம்.",
      "y", "-y", "y=0"),
    "definitions/modulus": check(
      "Can equal lengths mean different points?", "சம தொலைவில் வெவ்வேறு புள்ளிகள் இருக்குமா?",
      "definitions/circle-locus",
      "Yes. @0 and @1 are both @2 units from the origin. Length alone cannot tell us the direction.",
      "ஆம். @0, @1 இரண்டும் ஆதியிலிருந்து @2 அலகுகள் தொலைவில் உள்ளன. தொலைவு மட்டும் திசையைக் காட்டாது.",
      "3+4i", "4+3i", "5"),
    "definitions/circle-locus": check(
      "Which sign gives the centre?", "மையத்தை எப்படிக் கண்டறிவது?",
      "formulas/modulus",
      "Rewrite @0 as @1. The centre is @2. At the centre the distance is zero, so the centre itself is off the circle for a positive radius.",
      "@0 என்பதை @1 என எழுதுக. மையம் @2. மையத்தில் தொலைவு பூச்சியம். எனவே ஆரம் மிகையெனில் மையம் வட்டத்தின் மீது இல்லை.",
      "|z+2-i|", "|z-(-2+i)|", "(-2,1)"),
    "definitions/polar-form": check(
      "How do we recover the two coordinates?", "இரு ஆயங்களையும் மீண்டும் எப்படிப் பெறுவது?",
      "formulas/polar-euler",
      "Project the radius onto each axis. For @0 and @1, @2 and @3. The point is above the origin.",
      "ஆரத்தை இரு அச்சுகளிலும் வீழ்த்துக. @0, @1 எனில் @2 மற்றும் @3. புள்ளி ஆதிக்கு மேலே உள்ளது.",
      "r=2", "\\theta=\\pi/2", "x=2\\cos\\theta=0", "y=2\\sin\\theta=2"),
    "definitions/argument": check(
      "Why is the negative real axis special?", "குறை மெய் அச்சின் சிறப்பு என்ன?",
      "formulas/principal-argument",
      "Both @0 and @1 point left. The principal interval @2 includes only @1. At zero there is no direction.",
      "@0, @1 இரண்டும் இடப்புறத்தைக் குறிக்கும். முதன்மை இடைவெளி @2 இல் @1 மட்டுமே அடங்கும். பூச்சியத்திற்குத் திசை இல்லை.",
      "-\\pi", "\\pi", "(-\\pi,\\pi]"),
    "definitions/roots-of-unity": check(
      "Why do the roots close a polygon?", "மூலங்கள் ஏன் ஒரு பலகோணத்தை உருவாக்குகின்றன?",
      "theorems/nth-roots-and-unity",
      "For @0 each step turns through @1 at unit distance. After @2 steps the total turn is @3 and we return to @4.",
      "@0 எனில் அலகுத் தொலைவில் ஒவ்வொரு முறையும் @1 கோணம் சுழல்கிறோம். @2 படிகளில் மொத்தச் சுழற்சி @3. மீண்டும் @4 ஐ அடைகிறோம்.",
      "n\\ge3", "2\\pi/n", "n", "2\\pi", "1"),

    "formulas/powers-of-i": check(
      "How do negative powers fit the cycle?", "குறை அடுக்குகளுக்கும் சுழற்சி பொருந்துமா?",
      "definitions/imaginary-unit",
      "Use a remainder from zero to three. Since @0, the full turns contribute @1 and @2.",
      "மீதியைப் பூச்சியம் முதல் மூன்று வரை எடுக்கவும். @0 என்பதால் முழுச் சுற்றுகளின் மதிப்பு @1. எனவே @2.",
      "-5=4(-2)+3", "1", "i^{-5}=i^3=-i"),
    "formulas/complex-arithmetic": check(
      "How do the four operations compare?", "நான்கு செயல்களும் எவ்வாறு வேறுபடுகின்றன?",
      "theorems/multiplicative-inverse",
      "Take @0 and @1. Combine like terms to get @2 and @3. Use @4 for the product @5. For division, multiply both parts of the fraction by @6 to get @7.",
      "@0, @1 என்க. ஒத்த உறுப்புகளைச் சேர்த்தால் @2, @3. @4 ஐப் பயன்படுத்தினால் @5. வகுக்க, தொகுதியையும் பகுதியையும் @6 ஆல் பெருக்கினால் @7.",
      "z=2+i", "w=i", "z+w=2+2i", "z-w=2", "i^2=-1", "zw=-1+2i", "-i", "z/w=1-2i"),
    "formulas/conjugation": check(
      "Why does adding cancel the imaginary terms?", "கூட்டும்போது கற்பனை உறுப்புகள் ஏன் நீங்குகின்றன?",
      "theorems/conjugate-sum-product",
      "The two vertical components are opposites. Thus @0. Divide by two to recover @1.",
      "செங்குத்துக் கூறுகள் ஒன்றுக்கொன்று எதிரானவை. எனவே @0. இரண்டால் வகுத்தால் @1 கிடைக்கும்.",
      "(x+iy)+(x-iy)=2x", "\\operatorname{Re}(z)=x"),
    "formulas/modulus": check(
      "What does subtracting two points measure?", "இரு புள்ளிகளின் வேறுபாடு எதைக் காட்டும்?",
      "theorems/triangle-inequality",
      "Subtract first. @0 is a displacement. Its length @1 is the distance between the points.",
      "முதலில் கழிக்கவும். @0 என்பது இடப்பெயர்ச்சி. அதன் நீளம் @1 என்பதே புள்ளிகளுக்கு இடையேயான தொலைவு.",
      "(4+5i)-(1+i)=3+4i", "\\sqrt{3^2+4^2}=5"),
    "formulas/square-root": check(
      "Can we choose the two signs independently?", "இரு குறிகளையும் தனித்தனியே தேர்ந்தெடுக்கலாமா?",
      "theorems/square-root-derivation",
      "No. In @0 the imaginary part of the square is @1. For @2 the signs must be opposite. Negate the whole root to get the other one.",
      "இல்லை. @0 இல் வர்க்கத்தின் கற்பனைப் பகுதி @1. @2 க்குக் குறிகள் எதிராக வேண்டும். முழு மூலத்தின் குறியை மாற்றினால் மற்றொரு மூலம் கிடைக்கும்.",
      "(x+iy)^2", "2xy", "3-4i"),
    "formulas/principal-argument": check(
      "Why check the signs before using tangent?", "டேன்ஜென்டுக்கு முன் குறிகளை ஏன் கவனிக்க வேண்டும்?",
      "definitions/argument",
      "For @0 and @1 the ratio @2 is the same. The first point is in quadrant I, the second in III. Their principal angles are @3 and @4.",
      "@0, @1 ஆகியவற்றுக்கு @2 என்ற விகிதம் ஒன்றே. முதல் புள்ளி முதல் கால்பகுதியிலும் அடுத்தது மூன்றாம் கால்பகுதியிலும் உள்ளன. முதன்மை வீச்சுகள் முறையே @3, @4.",
      "1+i", "-1-i", "y/x=1", "\\pi/4", "-3\\pi/4"),
    "formulas/polar-euler": check(
      "What does the exponential tell us?", "அடுக்குக்குறி எதைக் காட்டுகிறது?",
      "definitions/polar-form",
      "Read @0 as a unit step at angle @1. Scaling it by @2 gives @3. For @4 we get @5, the point to the left of zero.",
      "@0 என்பது @1 கோணத்தில் ஓரலகு நகர்வு. இதனை @2 ஆல் பெருக்கினால் @3. @4 எனில் @5 கிடைக்கும். இது ஆதிக்கு இடப்புறம் உள்ளது.",
      "e^{i\\theta}", "\\theta", "r", "re^{i\\theta}", "\\theta=\\pi,\\ r=2", "-2"),
    "formulas/polar-operations": check(
      "What changes when we divide by i?", "i ஆல் வகுத்தால் எது மாறும்?",
      "theorems/polar-property-3",
      "Since @0, the length stays fixed. Subtract @1 from the angle. For instance @2 is a clockwise quarter-turn.",
      "@0 என்பதால் நீளம் மாறாது. கோணத்திலிருந்து @1 ஐக் கழிக்கவும். எடுத்துக்காட்டாக @2 என்பது கடிகாரத் திசையில் கால் சுற்று.",
      "|i|=1", "\\pi/2", "2/i=-2i"),
    "formulas/de-moivre-powers": check(
      "Why can halving an angle miss a root?", "கோணத்தைப் பாதியாக்கினால் ஒரு மூலம் ஏன் விடுபடலாம்?",
      "theorems/de-moivre",
      "The same point @0 has angles @1 and @2. Halving gives @3 and @4, so both @5 and @6 square to @0.",
      "ஒரே புள்ளி @0 இன் கோணங்கள் @1, @2. பாதியாக்கினால் @3, @4 கிடைக்கும். ஆகவே @5, @6 இரண்டின் வர்க்கமும் @0.",
      "1", "0", "2\\pi", "0", "\\pi", "1", "-1"),
    "formulas/roots-and-unity": check(
      "Why do the fourth roots sum to zero?", "ஒன்றின் நான்காம் படிமூலங்களின் கூடுதல் ஏன் பூச்சியம்?",
      "theorems/nth-roots-and-unity",
      "Opposite vertices cancel in pairs, @0 and @1. For any order above one, rotating by one step leaves the sum unchanged. Only the origin stays fixed.",
      "எதிர் முனைகள் சோடியாக நீங்கும். @0 மற்றும் @1. ஒன்றை விடப் பெரிய எந்தப் படிக்கும் ஒரு படி சுழற்றினால் கூடுதல் மாறாது. ஆதிதான் இடம் மாறாத ஒரே புள்ளி.",
      "1+(-1)=0", "i+(-i)=0"),

    "theorems/multiplicative-inverse": check(
      "Why exclude zero?", "பூச்சியத்தை ஏன் விலக்க வேண்டும்?",
      "formulas/complex-arithmetic",
      "An inverse must give product @0. Every product with zero is @1. For nonzero @2, dividing @3 by @4 gives the inverse.",
      "நேர்மாறுடன் பெருக்கினால் @0 கிடைக்க வேண்டும். பூச்சியத்துடன் பெருக்கினால் எப்போதும் @1. @2 பூச்சியமல்ல எனில் @3 ஐ @4 ஆல் வகுக்க நேர்மாறு கிடைக்கும்.",
      "1", "0", "z", "\\bar z", "|z|^2"),
    "theorems/conjugate-sum-product": check(
      "Can we reflect just one factor?", "ஒரு காரணியை மட்டும் பிரதிபலித்தால் போதுமா?",
      "formulas/conjugation",
      "Take @0. The product and its conjugate are both @1. Changing just one factor gives @2. Conjugate both factors.",
      "@0 என்க. பெருக்கற்பலனும் அதன் இணையும் @1. ஒரு காரணியை மட்டும் மாற்றினால் @2. இரு காரணிகளின் இணைகளையும் எடுக்க வேண்டும்.",
      "z=w=i", "-1", "(-i)i=1"),
    "theorems/conjugate-real-imaginary": check(
      "Can both axis tests hold?", "இரு அச்சுகளுக்கான சோதனைகளும் பொருந்துமா?",
      "definitions/conjugate",
      "Yes, only at the origin. If @0, then @1, so @2.",
      "ஆம், ஆதியில் மட்டும். @0 எனில் @1. எனவே @2.",
      "z=\\bar z=-z", "2z=0", "z=0"),
    "theorems/triangle-inequality": check(
      "When is the direct path shorter?", "நேர்வழி எப்போது குறுகியதாகும்?",
      "formulas/modulus",
      "Walk @0 units right and @1 up. The path has length @2, but the direct distance is @3. The turn makes the inequality strict.",
      "வலப்புறம் @0 அலகும் மேலே @1 அலகும் செல்க. பாதையின் நீளம் @2. நேரடித் தொலைவு @3. திசை மாறுவதால் சமத்துவம் அமையாது.",
      "3", "4", "3+4=7", "|3+4i|=5"),
    "theorems/modulus-product-quotient": check(
      "Can the numerator be zero?", "தொகுதி பூச்சியமாக இருக்கலாமா?",
      "formulas/polar-operations",
      "Yes. For @0 we have @1. Reversing the quotient would divide by zero, which is undefined.",
      "ஆம். @0 எனில் @1. தலைகீழாக எழுதினால் பூச்சியத்தால் வகுக்க நேரிடும். அது வரையறுக்கப்படவில்லை.",
      "w\\ne0", "|0/w|=0"),
    "theorems/square-root-derivation": check(
      "Why add the two equations?", "இரு சமன்பாடுகளையும் ஏன் கூட்டுகிறோம்?",
      "formulas/square-root",
      "If @0, then @1 and @2. Adding eliminates @3 and gives @4.",
      "@0 எனில் @1 மற்றும் @2. கூட்டும்போது @3 நீங்கி @4 கிடைக்கும்.",
      "(x+iy)^2=a+ib=z", "x^2-y^2=a", "x^2+y^2=|z|", "y^2", "2x^2=|z|+a"),
    "theorems/polar-property-1": check(
      "Why reverse the angle?", "கோணத்தின் குறியை ஏன் மாற்றுகிறோம்?",
      "theorems/multiplicative-inverse",
      "The product must land at @0. The lengths multiply to @1 and the angles add to @2, a direction along the positive real axis.",
      "பெருக்கற்பலன் @0 இல் அமைய வேண்டும். நீளங்களின் பெருக்கற்பலன் @1. கோணங்களின் கூடுதல் @2. இது மிகை மெய் அச்சின் திசை.",
      "1", "r(1/r)=1", "\\theta+(-\\theta)=0"),
    "theorems/polar-property-2": check(
      "What if the sum exceeds π?", "கூடுதல் π ஐத் தாண்டினால் என்ன செய்வது?",
      "formulas/principal-argument",
      "Two angles of @0 give @1. Subtract a full turn @2 to obtain the principal angle @3.",
      "இரு @0 கோணங்களின் கூடுதல் @1. ஒரு முழுச் சுற்று @2 ஐக் கழித்தால் முதன்மை வீச்சு @3.",
      "3\\pi/4", "3\\pi/2", "2\\pi", "-\\pi/2"),
    "theorems/polar-property-3": check(
      "Why subtract the second angle?", "இரண்டாம் கோணத்தை ஏன் கழிக்கிறோம்?",
      "theorems/polar-property-1",
      "Dividing by @0 means multiplying by @1. Its angle is @2, so the result has angle @3 up to whole turns.",
      "@0 ஆல் வகுப்பது @1 ஆல் பெருக்குவதற்குச் சமம். அதன் கோணம் @2. எனவே முழுச் சுற்றுகள் நீங்கலாக விடையின் கோணம் @3.",
      "z_2", "z_2^{-1}", "-\\theta_2", "\\theta_1-\\theta_2"),
    "theorems/de-moivre": check(
      "What happens at a negative exponent?", "அடுக்கு குறை எண்ணானால் என்ன நிகழும்?",
      "formulas/de-moivre-powers",
      "Take @0. Squaring doubles the angle. Taking the reciprocal reverses it, giving @1.",
      "@0 என்க. வர்க்கமாக்கினால் கோணம் இரட்டிக்கும். நேர்மாறு எடுத்தால் கோணத்தின் குறி மாறி @1 கிடைக்கும்.",
      "u=e^{i\\pi/4}", "u^{-2}=e^{-i\\pi/2}=-i"),
    "theorems/de-moivre-corollaries": check(
      "What if sine comes first?", "சைன் முதலில் வந்தால் என்ன செய்வது?",
      "theorems/de-moivre",
      "Use the complementary angle. At @0 the real part is @1 and the imaginary part is @2, giving direction @3. Multiply that angle by the exponent.",
      "நிரப்புக் கோணத்தைப் பயன்படுத்துக. @0 எனில் மெய்ப் பகுதி @1, கற்பனைப் பகுதி @2. திசை @3. இந்தக் கோணத்தை அடுக்கால் பெருக்குக.",
      "\\theta=\\pi/6", "1/2", "\\sqrt{3}/2", "\\pi/3"),
    "theorems/nth-roots-and-unity": check(
      "Why stop after n roots?", "ஏன் n மூலங்களுடன் நிறுத்துகிறோம்?",
      "definitions/roots-of-unity",
      "For a nonzero number, increasing @0 by @1 adds @2 to the root angle. That returns to the same point, so @3.",
      "பூச்சியமற்ற எண்ணுக்கு @0 ஐ @1 அளவு அதிகரித்தால் மூலத்தின் கோணம் @2 அளவு கூடும். அதே புள்ளிக்குத் திரும்புவதால் @3.",
      "k", "n", "2\\pi", "w_{k+n}=w_k")
  };
  const book = {definitions, formulas, theorems};
  for (const [group, entries] of Object.entries(book)) {
    for (const entry of entries) entry.check = checks[group + "/" + entry.id];
  }
  return book;
})();
