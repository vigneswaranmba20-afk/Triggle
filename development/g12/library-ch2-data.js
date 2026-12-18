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

  const theoremEntry = (id, kindEn, kindTa, refEn, refTa, en, ta, statement, examProof, guruProof, helps, links = []) => ({
    id,
    kind: pair(kindEn, kindTa),
    ref: pair(refEn, refTa),
    en,
    ta,
    statement,
    examProof,
    guruProof,
    helps,
    links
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
      '§2.1, §2.1.1 · EN p.53 (PDF 61) · TA p.59 (PDF 67)',
      '§2.1, §2.1.1 · EN பக்.53 (PDF 61) · TA பக்.59 (PDF 67)',
      'Imaginary unit i', 'கற்பனை அலகு i',
      [
        section('Definition', 'வரையறை',
          key(m`i^2=-1,\qquad i=\sqrt{-1}`),
          p('Choose @0 on the positive imaginary axis. Multiplying by @0 makes a quarter-turn anticlockwise. Two turns of this size send @1 to @2.',
            'மிகைக் கற்பனை அச்சில் @0 அமைகிறது. @0-ஆல் பெருக்கினால் கடிகாரச் சுழற்சிக்கு எதிராகக் கால் சுற்று திரும்பும். இவ்வாறு இருமுறை திரும்பினால் @1 ஆனது @2 ஆகும்.', 'i','1','-1'),
          eq(m`x^2+1=0 \iff x=\pm i`)),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('For any integer @0, write @1 with integer @2 and remainder @3. Because @4, every integer power of @5 reduces to one of four values: @6.',
            'எந்த ஒரு முழு எண் @0-க்கும் @1 என எழுதலாம்; இங்கு @2 முழு எண் மற்றும் மீதி @3. @4 என்பதால் @5-இன் எந்த முழு எண் அடுக்கும் @6 என்ற நான்கு மதிப்புகளில் ஒன்றாகச் சுருங்கும்.',
            'n', m`n=4q+k`, 'q', m`k\in\{0,1,2,3\}`, m`i^4=1`, 'i', m`1,\,i,\,-1,\,-i`),
          eq(m`i^0=1,\quad i^1=i,\quad i^2=-1,\quad i^3=-i,\quad i^4=1`)),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('Divide the exponent by @0 and keep the remainder:', 'அடுக்கை @0-ஆல் வகுத்து மீதியை மட்டும் கொள்க:', '4'),
          eq(m`i^7=i^{4(1)+3}=(i^4)^1 i^3=1\cdot(-i)=-i`))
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
          p('Read @0 as a point. Its horizontal coordinate is @1 and its vertical coordinate is @2.',
            '@0 குறிக்கும் புள்ளியின் கிடைமட்ட ஆயம் @1, செங்குத்து ஆயம் @2.', 'z','x','y')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('@0 is the real part and @1 is the imaginary part — note that both @2 and @3 are real numbers (the imaginary part does not include @4).',
            '@0 என்பது மெய்ப் பகுதி, @1 என்பது கற்பனைப் பகுதி. @2 மற்றும் @3 இரண்டுமே மெய் எண்கள் என்பதை நினைவில் கொள்க (கற்பனைப் பகுதியில் @4 சேராது).',
            m`x=\operatorname{Re}(z)`, m`y=\operatorname{Im}(z)`, 'x', 'y', 'i'),
          p('Special cases: if @0, @1 is purely real; if @2, @1 is purely imaginary; if @3, @1 is an imaginary (non-real complex) number. Zero (@4) is the unique number that is both real and purely imaginary.',
            'சிறப்பு நிலைகள்: @0 எனில் @1 முழுவதும் மெய் எண்; @2 எனில் @1 முழுவதும் கற்பனை எண்; @3 எனில் @1 மெய்யற்ற கற்பனை எண். பூஜ்ஜியம் (@4) மட்டுமே ஒரே நேரத்தில் மெய் எண்ணாகவும் முழுவதும் கற்பனை எண்ணாகவும் இருக்கும்.',
            'y=0', 'z', 'x=0', m`y\ne0`, '0=0+i0')),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('For @0, the real and imaginary parts are:', '@0 என்ற கலப்பெண்ணின் மெய் மற்றும் கற்பனைப் பகுதிகள்:', m`z=5-7i`),
          eq(m`\operatorname{Re}(5-7i)=5,\qquad \operatorname{Im}(5-7i)=-7`))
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
          p('Two numbers coincide on the plane exactly when both coordinates match.',
            'இரு ஆயங்களும் முறையே சமமாக இருந்தால் மட்டுமே இரு கலப்பெண்களும் தளத்தில் ஒரே புள்ளியைக் குறிக்கும்.'),
          eq(m`z_1=z_2 \iff \operatorname{Re}(z_1)=\operatorname{Re}(z_2)\ \land\ \operatorname{Im}(z_1)=\operatorname{Im}(z_2)`)),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('Condition: @0 must all be real numbers. One complex equation is therefore equivalent to two simultaneous real equations. In particular, @1 if and only if @2.',
            'நிபந்தனை: @0 அனைத்தும் மெய் எண்களாக இருக்க வேண்டும். எனவே ஒரு கலப்பெண் சமன்பாடு இரு மெய்யெண் சமன்பாடுகளுக்குச் சமமானது. குறிப்பாக, @1 என இருக்கத் தேவையானதும் போதுமானதுமான நிபந்தனை @2.',
            m`x_1,y_1,x_2,y_2,x,y\in\mathbb{R}`, m`x+iy=0`, m`x=0\ \land\ y=0`)),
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
          p('Every complex number @0 corresponds uniquely to the ordered pair @1 of real numbers. Plotting @2 along the horizontal real axis (@3) and @4 along the vertical imaginary axis (@5) turns the @6-plane into the Argand plane (or complex plane).',
            'ஒவ்வொரு கலப்பெண் @0-உம் @1 என்ற தனித்த மெய் எண் வரிசை ஜோடியுடன் தொடர்புபடுத்தப்படுகிறது. கிடைமட்ட அச்சை மெய் அச்சாகவும் (@3) செங்குத்து அச்சை கற்பனை அச்சாகவும் (@5) கொண்டு @2, @4-ஐக் குறிக்கும் @6-தளம் ஆர்கண்ட் தளம் (கலப்பெண் தளம்) எனப்படும்.',
            m`z=x+iy`, '(x,y)', 'x', m`\operatorname{Re}`, 'y', m`\operatorname{Im}`, 'xy')),
        section('Geometric view', 'வடிவியல் படம்',
          fig('argand',
            'Point P(x, y) and position vector OP on the Argand plane showing real part x, imaginary part y, modulus r = |z|, and angle θ.',
            'ஆர்கண்ட் தளத்தில் புள்ளி P(x, y) மற்றும் நிலை வெக்டர் OP: மெய்ப் பகுதி x, கற்பனைப் பகுதி y, மட்டு r = |z| மற்றும் கோணம் θ.')),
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
            'வடிவியலாக, z̄ = x − iy என்பது மெய் அச்சைப் பொறுத்த z = x + iy-இன் பிரதிபலிப்பு ஆகும்.')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('The pair @0 and @1 are conjugates of each other (@2). Multiplying a complex number by its conjugate always produces a non-negative real number: @3.',
            '@0 மற்றும் @1 ஆகிய இரண்டும் ஒன்றுக்கொன்று இணைக் கலப்பெண்கள் (@2). ஒரு கலப்பெண்ணை அதன் இணை எண்ணால் பெருக்க எப்போதும் குறையற்ற மெய் எண் கிடைக்கும்: @3.',
            'z', m`\overline{z}`, m`\overline{\overline{z}}=z`, m`z\overline{z}=x^2+y^2=|z|^2`)),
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
            'Modulus |z| is the hypotenuse of the right triangle OMP, measuring the distance from the origin O to P(x, y).',
            'மட்டு |z| என்பது செங்கோண முக்கோணம் OMP-இன் கர்ணம்; இது ஆதி O-விலிருந்து P(x, y)-க்கு உள்ள தொலைவைக் குறிக்கும்.')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('Condition: @0 always, and @1 if and only if @2. Crucially, @3 connects modulus directly to conjugation.',
            'நிபந்தனை: எப்போதும் @0; மேலும் @1 என இருக்கத் தேவையானதும் போதுமானதுமான நிபந்தனை @2. @3 என்பது மட்டுக்கும் இணைக் கலப்பெண்ணுக்கும் உள்ள முக்கியத் தொடர்பு.',
            m`|z|\ge 0`, '|z|=0', 'z=0', m`|z|^2=z\overline{z}`)),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('For @0, use @1 and @2 (never include @3 inside the square):', '@0-க்கு @1 மற்றும் @2 கொள்க (வர்க்கத்திற்குள் @3-ஐச் சேர்க்க வேண்டாம்):', 'z=12-5i', 'x=12', 'y=-5', 'i'),
          eq(m`|12-5i|=\sqrt{12^2+(-5)^2}=\sqrt{169}=13`))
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
          p('Each point @0 on the circle is the same distance @1 from the centre @2.',
            'வட்டத்தின் மீதுள்ள ஒவ்வொரு புள்ளி @0-க்கும் மையம் @2-க்கும் இடையேயுள்ள தொலைவு @1 ஆகும்.', 'z','r','z_0')),
        section('Geometric view', 'வடிவியல் படம்',
          fig('circle',
            'Circle |z − z₀| = r with centre z₀ and radius r, separating the interior (|z − z₀| < r) from the exterior (|z − z₀| > r).',
            'மையம் z₀ மற்றும் ஆரம் r கொண்ட வட்டம் |z − z₀| = r; உள்பகுதி (|z − z₀| < r) மற்றும் வெளிப்பகுதி (|z − z₀| > r).')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('Points inside satisfy @0. Outside, @1. The unit circle @2 has centre @3.',
            'வட்டத்தின் உட்புறத்தில் @0, வெளிப்புறத்தில் @1. @2 என்ற அலகு வட்டத்தின் மையம் @3.', '|z-z_0|<r','|z-z_0|>r','|z|=1','0')),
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
          p('Mandatory condition: @0 (so @1). For @2, the argument @3 is undefined. Coordinates link via @4, @5, and @6. If @7 has polar coordinates @8, then its conjugate @9 has polar coordinates @10.',
            'கட்டாய நிபந்தனை: @0 (எனவே @1). @2 எனில் வீச்சு @3 வரையறுக்கப்படாது. @4, @5, @6 ஆகியவை செவ்வக–துருவத் தொடர்புகள். @7-இன் துருவ ஆயத்தொலைகள் @8 எனில் அதன் இணை எண் @9-இன் துருவ ஆயத்தொலைகள் @10.',
            m`z\ne0`, 'r=|z|>0', 'z=0', m`\theta`, m`x=r\cos\theta`, m`y=r\sin\theta`, m`r=\sqrt{x^2+y^2}`, 'z', m`(r,\theta)`, m`\overline{z}`, m`(r,-\theta)`)),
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
          p('For @0, measure the turn from the positive real axis to @1 in radians. A full turn changes the argument @2 by @3 but leaves the point fixed. Only one angle lies in @4.',
            '@0 எனில் மிகை மெய் அச்சிலிருந்து @1 வரையுள்ள கோணத்தை ரேடியனில் அளக்கவும். ஒரு முழுச் சுற்றில் வீச்சு @2 ஆனது @3 அளவு மாறும். புள்ளி மாறாது. @4 இடைவெளியில் ஒரே ஒரு வீச்சு உள்ளது.',
            m`z\ne0`, m`\overrightarrow{OP}`, m`\arg(z)`, m`2\pi`, m`(-\pi,\pi]`)),
        section('Geometric view', 'வடிவியல் படம்',
          fig('quadrants',
            'Four quadrants with acute reference angle α = tan⁻¹|y/x|: θ = α (Q I), π − α (Q II), α − π (Q III), and −α (Q IV).',
            'குறுங்கோணம் α = tan⁻¹|y/x| கொண்டு நான்கு கால்பகுதிகளிலும் முதன்மை வீச்சு: θ = α (I), π − α (II), α − π (III), −α (IV).')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('Condition: @0 (undefined at the origin). Note the half-open interval: @1 is included (for negative real numbers such as @2), whereas @3 is excluded.',
            'நிபந்தனை: @0 (ஆதியில் வரையறுக்கப்படாது). அரைத் திறந்த இடைவெளியைக் கவனிக்கவும்: @1 உட்படும் (@2 போன்ற குறை மெய் எண்களுக்கு), ஆனால் @3 உட்படாது.',
            m`z\ne0`, m`+\pi`, '-1', m`-\pi`),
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
          p('Each solution @0 is an @1-th root of @2. For @3 these are the roots of unity.',
            'இச்சமன்பாட்டை நிறைவு செய்யும் ஒவ்வொரு @0-வும் @2-இன் @1-ஆம் படிமூலம். @3 எனில் இவை ஒன்றின் படிமூலங்கள்.', 'w','n','z','z=1'),
          eq(m`z=1:\quad \omega=e^{\frac{2\pi i}{n}},\qquad w_k=\omega^k,\quad 0\le k<n,\ k\in\mathbb Z`),
          eq(m`w_k=\cos\dfrac{2k\pi}{n}+i\sin\dfrac{2k\pi}{n}`)),
        section('Geometric view', 'வடிவியல் படம்',
          fig('unity',
            'Cube roots of unity 1, ω, ω² lie on the unit circle |z| = 1, spaced by 2π/3 to form an equilateral triangle.',
            'ஒன்றின் மூன்றாம் படிமூலங்கள் 1, ω, ω² ஆகியவை அலகு வட்டம் |z| = 1-இன் மீது 2π/3 இடைவெளியில் சமபக்க முக்கோணமாக அமைகின்றன.')),
        section('Symbols & conditions', 'குறியீடுகளும் நிபந்தனைகளும்',
          p('These roots form a geometric progression with common ratio @0. Each lies on @1.',
            'இம்மூலங்கள் @0 என்ற பொது விகிதம் கொண்ட ஒரு பெருக்குத் தொடரை உருவாக்குகின்றன. ஒவ்வொரு மூலமும் @1 என்ற அலகு வட்டத்தில் உள்ளது.', m`\omega`, '|w|=1'),
          p('Multiplying by @0 turns a point through @1. Starting at @2, we return to @2 for the first time after exactly @3 steps, so @0 is a primitive @3-th root of unity.',
            '@0-ஆல் பெருக்கும்போது @1 கோணம் திரும்புகிறோம். @2-இலிருந்து தொடங்கி முதன்முறையாக @2-க்குத் திரும்பச் சரியாக @3 படிகள் தேவை. எனவே @0 ஒன்றின் @3-ஆம் படிமூலங்களில் ஓர் ஆதி மூலம்.', m`\omega`, m`\dfrac{2\pi}{n}`, '1', 'n'),
          eq(m`n=1:\ \omega=1\qquad n=2:\ \omega=-1`),
          p('Only for @0 is @1 non-real. The @2 equally spaced points then form a regular polygon.',
            '@0 எனில் மட்டுமே @1 மெய்யற்ற எண். அப்போது சம இடைவெளியில் உள்ள @2 புள்ளிகள் ஒரு சீரான பலகோணத்தின் உச்சிகளாக அமையும்.', m`n\ge3`, m`\omega`, 'n')),
        section('Example', 'எளிய எடுத்துக்காட்டு',
          p('For @0 (cube roots of unity), the three roots are @1 with:', '@0 (ஒன்றின் மூன்றாம் படிமூலங்கள்)-க்கு மூன்று மூலங்கள் @1; இங்கு:', 'n=3', m`1,\,\omega,\,\omega^2`),
          eq(m`\begin{aligned}\omega&=-\dfrac{1}{2}+i\dfrac{\sqrt{3}}{2},\quad \omega^2=-\dfrac{1}{2}-i\dfrac{\sqrt{3}}{2}\\1&+\omega+\omega^2=0\end{aligned}`))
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
          key(m`i^0=1,\quad i^1=i,\quad i^2=-1,\quad i^3=-i,\quad i^4=1`),
          eq(m`i^{-1}=-i,\quad i^{-2}=-1,\quad i^{-3}=i,\quad i^{-4}=1`),
          eq(m`i^n=i^{4q+k}=i^k,\qquad n=4q+k,\ q,k\in\mathbb Z,\ 0\le k<4`),
          eq(m`i^n+i^{n+1}+i^{n+2}+i^{n+3}=0\qquad (n\in\mathbb{Z})`)),
        use('Reduce a negative exponent using @0. Thus @1.', 'குறை அடுக்கிற்கு @0 என எழுதுக. எனவே @1.', '-5=4(-2)+3','i^{-5}=i^3=-i'),
        section('Symbols, conditions & exceptions', 'குறியீடுகள், நிபந்தனைகள் மற்றும் விதிவிலக்குகள்',
          p('@0 is any integer (positive, zero, or negative); @1 is the quotient and @2 is the remainder when @0 is divided by @3. For negative powers, either add a multiple of @3 to the exponent or use @4.',
            '@0 என்பது எந்த ஒரு முழு எண்ணும் (மிகை, பூஜ்ஜியம் அல்லது குறை); @0-ஐ @3-ஆல் வகுக்கும்போது ஈவு @1, மீதி @2. குறை அடுக்குகளுக்கு அடுக்குடன் @3-இன் மடங்கைக் கூட்டலாம் அல்லது @4-ஐப் பயன்படுத்தலாம்.',
            'n', 'q', m`k\in\{0,1,2,3\}`, '4', m`i^{-1}=-i`),
          why('Why this works', 'இச்சூத்திரம் ஏன் பொருந்துகிறது?',
            p('Because @0, every block of four factors contributes @1. Also factoring out @2 gives @3.',
              '@0 என்பதால் ஒவ்வொரு நான்கு காரணிகளின் தொகுப்பும் @1 ஆகும். மேலும் @2-ஐப் பொதுவாக எடுத்தால் @3 கிடைக்கும்.',
              m`i^4=(i^2)^2=(-1)^2=1`, '1', 'i^n', m`i^n(1+i+i^2+i^3)=i^n(1+i-1-i)=0`)))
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
        use('A quarter-turn anticlockwise takes @0 to @1 since @2.',
          'கடிகாரச் சுழற்சிக்கு எதிராகக் கால் சுற்று திரும்பினால் @0 ஆனது @1 ஆகும். ஏனெனில் @2.', '(2,3)','(-3,2)','i(2+3i)=-3+2i'),
        section('Laws of indices', 'அடுக்குக் குறியீட்டின் விதிகள்',
          eq(m`m,n\in\mathbb Z,\quad z,z_1,z_2\ne0`),
          eq(m`z^m z^n=z^{m+n},\qquad \dfrac{z^m}{z^n}=z^{m-n}\ (z\ne 0)`),
          eq(m`(z^m)^n=z^{mn},\qquad (z_1z_2)^m=z_1^m z_2^m`),
          p('For a zero base only positive integer powers are defined here. @0 and @1 with @2 are undefined. Never divide by zero.',
            'அடி பூஜ்ஜியம் எனில் இங்கு மிகை முழு எண் அடுக்குகள் மட்டுமே வரையறுக்கப்படும். @0 மற்றும் @2 எனும்போது @1 வரையறுக்கப்படவில்லை. பூஜ்ஜியத்தால் வகுக்க இயலாது.', '0^0','0^n','n<0')),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('Additive identity is @0, additive inverse is @1, multiplicative identity is @2. Multiplicative inverse @3 and quotient @4 are undefined when the denominator is @5. Complex numbers satisfy closure, commutativity, associativity, and distributivity over @6, but have no standard order relation (@7).',
            'கூட்டல் சமனி @0, கூட்டல் நேர்மாறு @1, பெருக்கல் சமனி @2. பகுதி @5 ஆகும்போது பெருக்கல் நேர்மாறு @3 மற்றும் வகுத்தல் @4 வரையறுக்கப்படாது. கலப்பெண்கள் @6-இல் அடைவு, பரிமாற்று, சேர்ப்பு, பங்கீட்டுப் பண்புகளை நிறைவு செய்யும்; ஆனால் வரிசை உறவு (@7) கிடையாது.',
            '0=0+0i', '-z=-x-iy', '1=1+0i', 'z^{-1}', m`\dfrac{z_1}{z_2}`, '0', m`\mathbb{C}`, '<,>'),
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
          eq(m`\begin{aligned}(7)\ \overline{(z^n)}&=(\overline{z})^n\ (n\in\mathbb{Z},\ z\ne0\ \lor\ n>0)\\(10)\ \overline{\overline{z}}&=z\end{aligned}`),
          eq(m`\begin{aligned}(8)\ z\in\mathbb{R} &\iff z=\overline{z}\\(9)\ z\in i\mathbb{R} &\iff z=-\overline{z}\end{aligned}`)),
        use('To make a denominator real, use @0.', 'பகுதியை மெய் எண்ணாக்க @0 எனப் பயன்படுத்துக.', '(1-2i)(1+2i)=5'),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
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
          eq(m`d(z_1,z_2)=|z_1-z_2|=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}`)),
        use('The distance between @0 and @1 is @2.', '@0, @1 ஆகியவற்றுக்கு இடையேயுள்ள தொலைவு @2.', '1+i','4+5i',m`|3+4i|=5`),
        section('Summary properties (1)–(8)', 'பாடச்சுருக்கப் பண்புகள் (1)–(8)',
          eq(m`\begin{aligned}(1)\ |z|&=|\overline{z}|\\(2)\ |z_1+z_2|&\le |z_1|+|z_2|\end{aligned}`),
          eq(m`\begin{aligned}(3)\ |z_1z_2|&=|z_1|\,|z_2|\\(4)\ |z_1-z_2|&\ge\big|\,|z_1|-|z_2|\,\big|\end{aligned}`),
          eq(m`\begin{aligned}(5)\ \left|\dfrac{z_1}{z_2}\right|&=\dfrac{|z_1|}{|z_2|}\quad (z_2\ne 0)\\(6)\ |z^n|&=|z|^n\quad (n\in\mathbb{Z},\ z\ne0\ \lor\ n>0)\end{aligned}`),
          eq(m`(7)\ \operatorname{Re}(z)\le |z|,\qquad (8)\ \operatorname{Im}(z)\le |z|`),
          eq(m`\big|\,|z_1|-|z_2|\,\big|\le |z_1\pm z_2|\le |z_1|+|z_2|`)),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('For (5), @0. For (6), @1 must hold whenever @2. Distance is always non-negative.',
            '(5)-இல் @0 தேவை. (6)-இல் @2 எனில் @1 கட்டாயம். தொலைவு எப்போதும் குறையற்றது.', m`z_2\ne0`,m`z\ne0`,m`n\le0`),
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
          p('Choose the root with positive real part. For the other solution, negate the whole root. The signs agree if @0 and differ if @1 because @2 for @3.',
            'மெய்ப் பகுதி மிகையாக உள்ள மூலத்தைத் தேர்ந்தெடுக்கவும். முழு மூலத்தின் குறியையும் மாற்றினால் மற்ற தீர்வு கிடைக்கும். @3 எனில் @2. எனவே @0 எனில் இரு பகுதிகளின் குறிகளும் ஒன்றாகவும் @1 எனில் எதிரெதிராகவும் இருக்கும்.',
            'b>0','b<0','2xy=b','w=x+iy')),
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
          eq(m`\alpha=\tan^{-1}\!\left|\dfrac{y}{x}\right|\quad(x\ne0,\ y\ne0)`),
          key(m`\begin{aligned}\mathrm{I}\ (x>0,y>0)&:\ \theta=\alpha\\\mathrm{II}\ (x<0,y>0)&:\ \theta=\pi-\alpha\\\mathrm{III}\ (x<0,y<0)&:\ \theta=\alpha-\pi\\\mathrm{IV}\ (x>0,y<0)&:\ \theta=-\alpha\end{aligned}`)),
        section('Axis values & general argument', 'அச்சு மதிப்புகளும் பொது வீச்சும்',
          eq(m`\begin{aligned}z=x>0&:\ \operatorname{Arg}(z)=0\\z=x<0&:\ \operatorname{Arg}(z)=\pi\\z=iy\ (y>0)&:\ \operatorname{Arg}(z)=\dfrac{\pi}{2}\\z=iy\ (y<0)&:\ \operatorname{Arg}(z)=-\dfrac{\pi}{2}\end{aligned}`),
          eq(m`\arg(z)=\operatorname{Arg}(z)+2n\pi,\qquad n\in\mathbb{Z}`),
          eq(m`z_1,z_2,z\ne0,\quad n\in\mathbb Z`),
          eq(m`\begin{aligned}\operatorname{Arg}(z_1z_2)&\equiv\operatorname{Arg} z_1+\operatorname{Arg} z_2\\\operatorname{Arg}\!\left(\dfrac{z_1}{z_2}\right)&\equiv\operatorname{Arg} z_1-\operatorname{Arg} z_2\\\operatorname{Arg}(z^n)&\equiv n\operatorname{Arg} z\end{aligned}\pmod{2\pi}`)),
        use('For @0 the angle @1 reduces to @2 after subtracting @3.',
          '@0-க்கு @1 என்ற கோணத்திலிருந்து @3-ஐக் கழித்தால் முதன்மை வீச்சு @2 கிடைக்கும்.',
          'i^{11}',m`\dfrac{11\pi}{2}`,m`-\dfrac{\pi}{2}`,m`6\pi`),
        section('Principal value', 'முதன்மை வீச்சு',
          p('@0 has no argument. Add or subtract whole turns @1 until the result lies in @2. Replace @3 by @4.',
            '@0-க்கு வீச்சு இல்லை. விடை @2-இல் அமையும் வரை @1-ஐக் கூட்டவும் அல்லது கழிக்கவும். @3 கிடைத்தால் @4 என எழுதவும்.',
            'z=0',m`2\pi`, m`(-\pi,\pi]`,m`-\pi`,m`\pi`),
          why('Why tan⁻¹(y/x) alone is not enough', 'tan⁻¹(y/x) மட்டும் ஏன் போதாது?',
            p('The function @0 outputs only angles in @1, which covers quadrants I and IV; points in quadrants II and III have the same ratio @2 as their opposite quadrant, so @3 must be added or subtracted.',
              '@0 சார்பு @1-இல் உள்ள கோணங்களை மட்டுமே தரும் (I, IV கால்பகுதிகள்); II மற்றும் III கால்பகுதிப் புள்ளிகளுக்கும் அதே விகிதம் @2 வருவதால் @3 கூட்டவோ கழிக்கவோ வேண்டும்.',
              m`\tan^{-1}`, m`(-\pi/2,\pi/2)`, m`\dfrac{y}{x}`, m`\pi`)))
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
        use('The point @0 is @1 units up the imaginary axis, so @2.',
          '@0 என்ற புள்ளி கற்பனை அச்சில் ஆதிக்கு மேல் @1 அலகுத் தொலைவில் உள்ளது. எனவே @2.', '2i','2',m`2i=2e^{i\pi/2}`),
        section('Conditions & exceptions', 'நிபந்தனைகளும் விதிவிலக்குகளும்',
          p('Requires @0 so that @1 and @2 is defined. The alternate polar forms add any integer multiple @3 of @4 without changing the point @5.',
            '@1 மற்றும் @2 வரையறுக்கப்பட @0 கட்டாயம். மாற்று துருவ வடிவங்கள் @4-இன் எந்த முழு எண் மடங்கு @3-ஐயும் கூட்டும்போது @5 புள்ளியை மாற்றாது.',
            m`z\ne 0`, 'r>0', m`\theta`, m`2k\pi`, m`2\pi`, 'z'),
          why('Why polar and rectangular forms match', 'துருவ வடிவமும் செவ்வக வடிவமும் ஏன் சமம்?',
            p('In the right triangle formed by @0 on the Argand plane, @1 and @2, so @3.',
              'ஆர்கண்ட் தளத்தில் @0 அமைக்கும் செங்கோண முக்கோணத்தில் @1 மற்றும் @2 என்பதால் @3.',
              'P(x,y)', m`x=r\cos\theta`, m`y=r\sin\theta`, m`x+iy=r(\cos\theta+i\sin\theta)`)))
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
          p('In Property 1, @0 (@1). In Property 3, @2 (@3). Multiply moduli and add arguments for a product; divide moduli and subtract arguments for a quotient.',
            'பண்பு 1-இல் @0 (@1). பண்பு 3-இல் @2 (@3). பெருக்கலுக்கு மட்டுகளைப் பெருக்கி வீச்சுகளைக் கூட்டுக; வகுத்தலுக்கு மட்டுகளை வகுத்து வீச்சுகளைக் கழிக்க.',
            m`z\ne 0`, 'r>0', m`z_2\ne 0`, 'r_2>0'),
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
          p('General form (rational exponent): if @0 is rational, then @1 is one of the values of @2.',
            'பொது வடிவம் (விகிதமுறு அடுக்கு): @0 ஒரு விகிதமுறு எண் எனில் @1 என்பது @2-இன் மதிப்புகளில் ஒன்றாகும்.',
            'x', m`\cos x\theta+i\sin x\theta`, m`(\cos\theta+i\sin\theta)^x`)),
        use('An integer power multiplies the angle. For @0 this gives @1.',
          'அடுக்கால் கோணத்தைப் பெருக்குக. @0 எனில் @1 கிடைக்கும்.', m`1+i=\sqrt{2}e^{i\pi/4}`, m`(1+i)^4=4e^{i\pi}=-4`),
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
          p('For @0 the only solution is @1.', '@0 எனில் ஒரே தீர்வு @1.', 'z=0','w=0')),
        section('nth roots of unity', 'ஒன்றின் n-ஆம் படிமூலங்கள்',
          eq(m`z=1:\quad w_k=\omega^k,\quad \omega=e^{\frac{2\pi i}{n}}`),
          eq(m`n=1:\ \omega=1\qquad n=2:\ \omega=-1`),
          key(m`\sum_{k=0}^{n-1}\omega^k=0\quad (n\ge 2)`),
          eq(m`\prod_{k=0}^{n-1}\omega^k=(-1)^{n-1}`),
          eq(m`\omega^{n-k}=\omega^{-k}=(\overline{\omega})^k,\qquad 0\le k<n,\ k\in\mathbb Z`)),
        use('To space four points equally around a circle, start at @0 and turn by @1 each time.',
          'வட்டத்தில் நான்கு புள்ளிகளைச் சம இடைவெளியில் குறிக்க @0-இல் தொடங்கி ஒவ்வொரு முறையும் @1 கோணம் திரும்புக.', '1',m`\dfrac{\pi}{2}`),
        section('Cube & fourth roots of unity', 'ஒன்றின் மூன்றாம் மற்றும் நான்காம் படிமூலங்கள்',
          eq(m`n=3:\quad 1,\ \omega=-\dfrac{1}{2}+i\dfrac{\sqrt{3}}{2},\quad \omega^2=-\dfrac{1}{2}-i\dfrac{\sqrt{3}}{2}\quad(\omega^3=1)`),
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
  const theorems = [
    theoremEntry(
      'multiplicative-inverse',
      'Proved Property · §2.3.1', 'நிரூபிக்கப்பட்ட பண்பு · §2.3.1',
      '§2.3.1 · EN pp.59–60 (PDF 67–68) · TA pp.65–66 (PDF 73–74)',
      '§2.3.1 · EN பக்.59–60 (PDF 67–68) · TA பக்.65–66 (PDF 73–74)',
      'Multiplicative inverse of a non-zero complex number', 'பூஜ்ஜியமற்ற கலப்பெண்ணின் பெருக்கல் நேர்மாறு',
      [
        p('For every non-zero complex number @0 (with @1 and not both zero), its multiplicative inverse @2 exists and is given by:',
          'ஒவ்வொரு பூஜ்ஜியமற்ற கலப்பெண் @0-க்கும் (@1, இரண்டும் ஒருசேரப் பூஜ்ஜியமில்லை) அதன் பெருக்கல் நேர்மாறு @2 உண்டு; அது:',
          'z=x+iy', m`x,y\in\mathbb{R}`, 'z^{-1}'),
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
      p('Computes the reciprocal of any non-zero complex number directly in rectangular form.',
        'பூஜ்ஜியமற்ற எந்தக் கலப்பெண்ணின் பெருக்கல் நேர்மாறையும் செவ்வக வடிவில் நேரடியாகக் காண உதவுகிறது.'),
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
        p('Let @0 and @1 with @2.', '@2 மெய் எண்களாகக் கொண்ட @0 மற்றும் @1 என்க.', 'z_1=x_1+iy_1', 'z_2=x_2+iy_2', m`x_1,y_1,x_2,y_2,x,y\in\mathbb{R}`),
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
      p('Conjugate a sum or product one term or factor at a time.',
        'கூட்டுத்தொகையின் ஒவ்வோர் உறுப்புக்கும் அல்லது பெருக்கற்பலனின் ஒவ்வொரு காரணிக்கும் தனித்தனியே இணை காணலாம்.'),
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
        p('For any complex number @0:', 'எந்த ஒரு கலப்பெண் @0-க்கும்:', 'z'),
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
      p('Proves that a complex expression is purely real or purely imaginary by taking its conjugate instead of expanding high powers.',
        'பெரிய அடுக்குகளை விரிக்காமல் இணைக் கலப்பெண் எடுத்து ஒரு கோவை மெய் எண் அல்லது முழுவதும் கற்பனை எண் என எளிதாக நிரூபிக்க உதவுகிறது.'),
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
      [
        eq(m`|ab|^2=ab\overline a\,\overline b=|a|^2|b|^2\implies |ab|=|a||b|`),
        p('Start from @0:', '@0-இலிருந்து தொடங்க:', m`|z_1+z_2|^2=(z_1+z_2)\overline{(z_1+z_2)}`),
        eq(m`\begin{aligned}|z_1+z_2|^2&=(z_1+z_2)(\overline{z_1}+\overline{z_2})\\&=z_1\overline{z_1}+(z_1\overline{z_2}+\overline{z_1\overline{z_2}})+z_2\overline{z_2}\\&=|z_1|^2+2\operatorname{Re}(z_1\overline{z_2})+|z_2|^2\\&\le |z_1|^2+2|z_1\overline{z_2}|+|z_2|^2\\&=|z_1|^2+2|z_1|\,|z_2|+|z_2|^2\\&=(|z_1|+|z_2|)^2\end{aligned}`),
        p('Since moduli are non-negative, taking square roots yields @0.',
          'மட்டு மதிப்புகள் குறையற்றவை என்பதால் வர்க்கமூலம் எடுக்க @0 கிடைக்கும்.', m`|z_1+z_2|\le |z_1|+|z_2|`),
        p('For the reverse inequality, write @0 and apply the triangle inequality:',
          'எதிர் சமனிலிக்கு @0 என எழுதி முக்கோணச் சமனிலியைப் பயன்படுத்துக:', 'z_1=(z_1-z_2)+z_2'),
        eq(m`\begin{aligned}|z_1|&\le |z_1-z_2|+|z_2|\\\implies |z_1|-|z_2|&\le |z_1-z_2|\end{aligned}`),
        p('Interchanging @0 and @1 gives @2; combining both gives @3.',
          '@0, @1-ஐ இடமாற்ற @2 கிடைக்கும்; இரண்டையும் இணைக்க @3.', 'z_1', 'z_2', m`|z_2|-|z_1|\le |z_1-z_2|`, m`\big||z_1|-|z_2|\big|\le |z_1-z_2|`)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given arbitrary @0, prove both @1 (triangle inequality) and @2 (reverse triangle inequality).',
            'ஏதேனும் @0 கொடுக்கப்பட்டுள்ளன. @1 (முக்கோணச் சமனிலி) மற்றும் @2 (எதிர் முக்கோணச் சமனிலி) ஆகிய இரண்டையும் நிரூபிக்க வேண்டும்.',
            m`z_1,z_2\in\mathbb{C}`, m`|z_1+z_2|\le |z_1|+|z_2|`, m`\big||z_1|-|z_2|\big|\le |z_1-z_2|`)),
        guruPart('Formulas / properties used & why applicable', 'பயன்படும் பண்புகளும் அவை பொருந்தும் காரணமும்',
          p('We use five verified identities for all complex numbers: @0, @1, @2, @3 (since @4), and @5 with @6. Taking non-negative square roots preserves @7 because both @8 and @9 are @10.',
            'அனைத்துக் கலப்பெண்களுக்கும் பொருந்தும் ஐந்து பண்புகளைப் பயன்படுத்துகிறோம்: @0, @1, @2, @3 (@4 என்பதால்), @5 மற்றும் @6. @8, @9 இரண்டும் @10 என்பதால் வர்க்கமூலம் எடுக்கும்போது @7 மாறாது.',
            m`|w|^2=w\overline{w}`, m`\overline{z_1+z_2}=\overline{z_1}+\overline{z_2}`, m`w+\overline{w}=2\operatorname{Re}(w)`, m`\operatorname{Re}(w)\le |w|`, m`x\le\sqrt{x^2+y^2}`, m`|ab|=|a||b|`, m`|\overline{z_2}|=|z_2|`, m`\le`, '|z_1+z_2|', '|z_1|+|z_2|', m`\ge 0`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          p('First derive the product rule from conjugation. Both moduli are non-negative.',
            'முதலில் இணைக் கலப்பெண்ணின் பண்பிலிருந்து பெருக்கல் விதியைப் பெறுவோம். இரு மட்டு மதிப்புகளும் குறையற்றவை.'),
          eq(m`\begin{aligned}|ab|^2&=ab\overline{ab}=a\overline a\, b\overline b\\&=|a|^2|b|^2\implies |ab|=|a||b|\end{aligned}`),
          eq(m`\begin{aligned}|z_1+z_2|^2&=(z_1+z_2)(\overline{z_1+z_2})\\&=(z_1+z_2)(\overline{z_1}+\overline{z_2})\\&=z_1\overline{z_1}+z_1\overline{z_2}+\overline{z_1}z_2+z_2\overline{z_2}\end{aligned}`),
          p('Observe that @0, so the middle sum is @1:', '@0 என்பதால் நடு இரு உறுப்புகளின் கூடுதல் @1:', m`\overline{z_1}z_2=\overline{z_1\overline{z_2}}`, m`2\operatorname{Re}(z_1\overline{z_2})`),
          eq(m`|z_1+z_2|^2=|z_1|^2+2\operatorname{Re}(z_1\overline{z_2})+|z_2|^2`),
          p('Apply @0 and @1:', '@0 மற்றும் @1-ஐப் பயன்படுத்துக:', m`\operatorname{Re}(z_1\overline{z_2})\le |z_1\overline{z_2}|`, m`|z_1\overline{z_2}|=|z_1|\,|\overline{z_2}|=|z_1|\,|z_2|`),
          eq(m`\begin{aligned}|z_1+z_2|^2&\le |z_1|^2+2|z_1|\,|z_2|+|z_2|^2\\&=(|z_1|+|z_2|)^2\end{aligned}`),
          p('Take non-negative square roots: @0. Next, write @1 and apply this inequality:', 'குறையற்ற வர்க்கமூலம் எடுக்க: @0. அடுத்து @1 என எழுதி இச்சமனிலியைப் பயன்படுத்துக:', m`|z_1+z_2|\le |z_1|+|z_2|`, 'z_1=(z_1-z_2)+z_2'),
          eq(m`\begin{aligned}|z_1|&\le |z_1-z_2|+|z_2|\\\implies |z_1|-|z_2|&\le |z_1-z_2|\end{aligned}`),
          p('Similarly @0, so @1. Since both @2 and its negative are @3, we obtain @4.',
            'இதேபோல் @0 என்பதால் @1. @2 மற்றும் அதன் எதிர்மம் இரண்டும் @3 என்பதால் @4.',
            'z_2=(z_2-z_1)+z_1', m`|z_2|-|z_1|\le |z_2-z_1|=|z_1-z_2|`, '|z_1|-|z_2|', m`\le |z_1-z_2|`, m`\big||z_1|-|z_2|\big|\le |z_1-z_2|`)),
        guruPart('Conclusion', 'முடிவு',
          key(m`\begin{aligned}\big|\,|z_1|-|z_2|\,\big|&\le |z_1-z_2|\\|z_1+z_2|&\le |z_1|+|z_2|\end{aligned}`))
      ],
      p('Finds tight upper and lower bounds on expressions like |z + 6 − 8i| when |z| is known.',
        '|z| கொடுக்கப்பட்டிருக்கும்போது |z + 6 − 8i| போன்ற கோவைகளின் மிகச்சரியான மேல் மற்றும் கீழ் எல்லைகளைக் காண உதவுகிறது.'),
      [
        linkRef('g12-ch2-ex2.5-q4', 'Exercise 2.5 Q4', 'பயிற்சி 2.5 வினா 4'),
        linkRef('g12-ch2-example-2.13', 'Example 2.13', 'எடுத்துக்காட்டு 2.13')
      ]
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
      p('Avoids expanding complicated numerators and denominators when only the modulus of a product, quotient, or power is needed.',
        'பெருக்கல், வகுத்தல் அல்லது அடுக்கின் மட்டு மதிப்பு மட்டும் தேவைப்படும்போது சிக்கலான விரிவுகளைத் தவிர்த்து நேரடியாகக் கணக்கிட உதவுகிறது.'),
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
      p('Finds both square roots of any non-real complex number cleanly while preserving the correlated signs of x and y.',
        'x மற்றும் y-இன் சரியான குறிகளைத் தவறவிடாமல் எந்த மெய்யற்ற கலப்பெண்ணின் இரு வர்க்கமூலங்களையும் காண உதவுகிறது.'),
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
      [
        p('Write @0 and multiply numerator and denominator by @1:', '@0 என எழுதி தொகுதி, பகுதியை @1-ஆல் பெருக்குக:', m`z^{-1}=\dfrac{1}{z}`, m`\cos\theta-i\sin\theta`),
        eq(m`\begin{aligned}z^{-1}&=\dfrac{1}{r(\cos\theta+i\sin\theta)}\\&=\dfrac{\cos\theta-i\sin\theta}{r(\cos\theta+i\sin\theta)(\cos\theta-i\sin\theta)}\\&=\dfrac{\cos\theta-i\sin\theta}{r(\cos^2\theta+\sin^2\theta)}\\&=\dfrac{1}{r}(\cos\theta-i\sin\theta)\end{aligned}`)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given a non-zero complex number @0 (@1), prove @2.',
            'பூஜ்ஜியமற்ற கலப்பெண் @0 (@1) கொடுக்கப்பட்டுள்ளது; @2 என நிரூபிக்க வேண்டும்.',
            m`z=r(\cos\theta+i\sin\theta)`, 'r>0', m`z^{-1}=\dfrac{1}{r}(\cos\theta-i\sin\theta)`)),
        guruPart('Properties used & why applicable', 'பயன்படும் பண்புகளும் காரணமும்',
          p('Since @0 and @1, @2. Multiplying numerator and denominator by the conjugate @3 eliminates @4 from the denominator via @5.',
            '@0 மற்றும் @1 என்பதால் @2. தொகுதி, பகுதியை இணை எண் @3-ஆல் பெருக்க @5 மூலம் பகுதியிலிருந்து @4 நீங்கும்.',
            'r>0', m`\cos^2\theta+\sin^2\theta=1\ne 0`, m`z\ne 0`, m`\cos\theta-i\sin\theta`, 'i', m`(a+ib)(a-ib)=a^2+b^2`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          eq(m`\begin{aligned}z^{-1}&=\dfrac{1}{r(\cos\theta+i\sin\theta)}\\&=\dfrac{\cos\theta-i\sin\theta}{r(\cos\theta+i\sin\theta)(\cos\theta-i\sin\theta)}\\&=\dfrac{\cos\theta-i\sin\theta}{r\bigl(\cos^2\theta-(i\sin\theta)^2\bigr)}\\&=\dfrac{\cos\theta-i\sin\theta}{r(\cos^2\theta+\sin^2\theta)}\\&=\dfrac{1}{r}(\cos\theta-i\sin\theta)\end{aligned}`),
          p('Note also that @0, showing the modulus is inverted to @1 and the argument is negated to @2.',
            'மேலும் @0 என்பதால் மட்டு @1 ஆகத் தலைகீழாகவும் வீச்சு @2 ஆக எதிர்மமாகவும் மாறுகிறது.',
            m`\cos\theta-i\sin\theta=\cos(-\theta)+i\sin(-\theta)`, m`\dfrac{1}{r}`, m`-\theta`)),
        guruPart('Conclusion', 'முடிவு',
          key(m`z^{-1}=\dfrac{1}{r}(\cos\theta-i\sin\theta)`))
      ],
      p('Inverts polar-form factors instantly by taking the reciprocal of the modulus and flipping the sign of the imaginary sine term.',
        'மட்டின் தலைகீழியை எடுத்து சைன் உறுப்பின் குறியை மாற்றுவதன் மூலம் துருவ வடிவ நேர்மாறை உடனடியாகக் காண உதவுகிறது.'),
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
      [
        p('Multiply the two polar expressions directly:', 'இரு துருவக் கோவைகளையும் நேரடியாகப் பெருக்க:'),
        eq(m`\begin{aligned}z_1z_2&=r_1r_2(\cos\theta_1+i\sin\theta_1)\times(\cos\theta_2+i\sin\theta_2)\\&=r_1r_2\bigl[(\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2)+i(\sin\theta_1\cos\theta_2+\cos\theta_1\sin\theta_2)\bigr]\\&=r_1r_2\bigl(\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\bigr)\end{aligned}`),
        p('Hence @0.', 'எனவே @0.', m`\operatorname{Arg}(z_1z_2)\equiv\theta_1+\theta_2\pmod{2\pi}`)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given two non-zero complex numbers @0 and @1 with @2 and @3, prove @4 and @5.',
            '@2 மற்றும் @3 கொண்ட பூஜ்ஜியமற்ற கலப்பெண்கள் @0, @1 கொடுக்கப்பட்டுள்ளன. @4 மற்றும் @5 என நிரூபிக்க வேண்டும்.',
            m`z_1=r_1(\cos\theta_1+i\sin\theta_1)`, m`z_2=r_2(\cos\theta_2+i\sin\theta_2)`, 'r_1,r_2>0', m`\theta_1,\theta_2\in\mathbb{R}`, m`z_1z_2=r_1r_2(\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2))`, m`\operatorname{Arg}(z_1z_2)\equiv\theta_1+\theta_2\pmod{2\pi}`)),
        guruPart('Formulas used & why applicable', 'பயன்படும் சூத்திரங்களும் காரணமும்',
          p('Uses complex multiplication (@0) followed by the real trigonometric compound-angle identities @1 and @2, which hold for all real angles @3.',
            'கலப்பெண் பெருக்கல் (@0) மற்றும் அனைத்து மெய் கோணங்கள் @3-க்கும் பொருந்தும் முக்கோணவியல் கூட்டல் சூத்திரங்கள் @1, @2 பயன்படுத்தப்படுகின்றன.',
            'i^2=-1', m`\cos(\theta_1+\theta_2)=\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2`, m`\sin(\theta_1+\theta_2)=\sin\theta_1\cos\theta_2+\cos\theta_1\sin\theta_2`, m`\theta_1,\theta_2`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          eq(m`z_1z_2=r_1r_2(\cos\theta_1+i\sin\theta_1)\times(\cos\theta_2+i\sin\theta_2)`),
          p('Expand and separate the real and imaginary parts using @0:', '@0 கொண்டு விரித்து மெய், கற்பனைப் பகுதிகளைப் பிரிக்க:', 'i^2=-1'),
          eq(m`z_1z_2=r_1r_2\bigl[(\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2)+i(\sin\theta_1\cos\theta_2+\cos\theta_1\sin\theta_2)\bigr]`),
          p('Replace the bracketed expressions with the compound-angle identities:', 'அடைப்புக்குறிக்குள் உள்ள கோவைகளுக்குக் கூட்டல் சூத்திரங்களைப் பிரதியிடுக:'),
          eq(m`z_1z_2=r_1r_2\bigl(\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\bigr)`),
          p('Since @0, this is already in polar form with modulus @1 and argument @2.',
            '@0 என்பதால் இது மட்டு @1 மற்றும் வீச்சு @2 கொண்ட துருவ வடிவிலேயே உள்ளது.', 'r_1r_2>0', 'r_1r_2', m`\theta_1+\theta_2`)),
        guruPart('Conclusion', 'முடிவு',
          key(m`z_1z_2=r_1r_2\bigl(\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\bigr)`),
          eq(m`\operatorname{Arg}(z_1z_2)\equiv\theta_1+\theta_2\pmod{2\pi}`))
      ],
      p('Turns multiplying polar numbers into adding angles, simplifying products like Exercise 2.7 Q2(i) in two lines.',
        'துருவ வடிவப் பெருக்கலைக் கோணக் கூட்டலாக மாற்றி பயிற்சி 2.7 வினா 2(i) போன்ற கணக்குகளை இரு படிகளில் சுருக்க உதவுகிறது.'),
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
      [
        p('Multiply numerator and denominator by @0:', 'தொகுதி மற்றும் பகுதியை @0-ஆல் பெருக்க:', m`\cos\theta_2-i\sin\theta_2`),
        eq(m`\begin{aligned}\dfrac{z_1}{z_2}&=\dfrac{r_1(\cos\theta_1+i\sin\theta_1)(\cos\theta_2-i\sin\theta_2)}{r_2(\cos\theta_2+i\sin\theta_2)(\cos\theta_2-i\sin\theta_2)}\\&=\dfrac{r_1}{r_2}\cdot\dfrac{(\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2)+i(\sin\theta_1\cos\theta_2-\cos\theta_1\sin\theta_2)}{\cos^2\theta_2+\sin^2\theta_2}\\&=\dfrac{r_1}{r_2}\bigl[\cos(\theta_1-\theta_2)+i\sin(\theta_1-\theta_2)\bigr]\end{aligned}`),
        eq(m`\operatorname{Arg}\!\left(\dfrac{z_1}{z_2}\right)\equiv\theta_1-\theta_2\pmod{2\pi}`)
      ],
      [
        guruPart('Given & to prove', 'கொடுக்கப்பட்டவையும் நிரூபிக்க வேண்டியதும்',
          p('Given @0 and @1 with @2, prove @3 and @4.',
            '@2 கொண்ட @0, @1 கொடுக்கப்பட்டுள்ளன. @3 மற்றும் @4 என நிரூபிக்க வேண்டும்.',
            m`z_1=r_1(\cos\theta_1+i\sin\theta_1)`, m`z_2=r_2(\cos\theta_2+i\sin\theta_2)`, 'r_1,r_2>0', m`\dfrac{z_1}{z_2}=\dfrac{r_1}{r_2}[\cos(\theta_1-\theta_2)+i\sin(\theta_1-\theta_2)]`, m`\operatorname{Arg}\!\left(\dfrac{z_1}{z_2}\right)\equiv\theta_1-\theta_2\pmod{2\pi}`)),
        guruPart('Properties used & why applicable', 'பயன்படும் பண்புகளும் காரணமும்',
          p('Because @0, division by @1 is valid. Uses the conjugate rationalisation @2 and the difference identities for @3 and @4.',
            '@0 என்பதால் @1-ஆல் வகுக்கலாம். இணைக் கலப்பெண் பகுதிவிகிதமாக்கல் @2 மற்றும் @3, @4 கழித்தல் சூத்திரங்கள் பயன்படுத்தப்படுகின்றன.',
            'r_2>0', 'z_2', m`(\cos\theta_2+i\sin\theta_2)(\cos\theta_2-i\sin\theta_2)=\cos^2\theta_2+\sin^2\theta_2=1`, m`\cos(\theta_1-\theta_2)`, m`\sin(\theta_1-\theta_2)`)),
        guruPart('Step-by-step reasoning', 'படிப்படியான நிரூபணம்',
          eq(m`\dfrac{z_1}{z_2}=\dfrac{r_1(\cos\theta_1+i\sin\theta_1)}{r_2(\cos\theta_2+i\sin\theta_2)}\cdot\dfrac{\cos\theta_2-i\sin\theta_2}{\cos\theta_2-i\sin\theta_2}`),
          p('In the denominator, @0. In the numerator, expand using @1:', 'பகுதியில் @0. தொகுதியில் @1 கொண்டு விரிக்க:', m`\cos^2\theta_2+\sin^2\theta_2=1`, m`(-i)(i)=1`),
          eq(m`(\cos\theta_1+i\sin\theta_1)(\cos\theta_2-i\sin\theta_2)=(\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2)+i(\sin\theta_1\cos\theta_2-\cos\theta_1\sin\theta_2)=\cos(\theta_1-\theta_2)+i\sin(\theta_1-\theta_2)`),
          p('Divide by @0 to read off modulus @1 and argument @2.',
            '@0-ஆல் வகுத்தால் மட்டு @1 மற்றும் வீச்சு @2 கிடைக்கும்.', '1', m`\dfrac{r_1}{r_2}>0`, m`\theta_1-\theta_2`)),
        guruPart('Conclusion', 'முடிவு',
          key(m`\dfrac{z_1}{z_2}=\dfrac{r_1}{r_2}\bigl[\cos(\theta_1-\theta_2)+i\sin(\theta_1-\theta_2)\bigr]`),
          eq(m`\operatorname{Arg}\!\left(\dfrac{z_1}{z_2}\right)\equiv\theta_1-\theta_2\pmod{2\pi}`))
      ],
      p('Divides complex numbers in polar form directly by dividing moduli and subtracting arguments.',
        'மட்டுகளை வகுத்து வீச்சுகளைக் கழிப்பதன் மூலம் துருவ வடிவ வகுத்தலை நேரடியாக முடிக்க உதவுகிறது.'),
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
        p('(a) Given any complex number @0 and any integer @1:', '(a) கொடுக்கப்பட்ட கலப்பெண் @0 மற்றும் எந்த ஒரு முழு எண் @1-க்கும்:', m`\cos\theta+i\sin\theta`, 'n'),
        key(m`(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta`),
        p('(b) General form: if @0 is a rational number, then @1 is one of the values of @2.',
          '(b) பொது வடிவம்: @0 ஒரு விகிதமுறு எண் எனில் @1 என்பது @2-இன் மதிப்புகளில் ஒன்றாகும்.',
          'x', m`\cos x\theta+i\sin x\theta`, m`(\cos\theta+i\sin\theta)^x`)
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
      p('Evaluates high powers such as (−√3 + 3i)³¹ and derives trigonometric multiple-angle identities in a few lines.',
        '(−√3 + 3i)³¹ போன்ற பெரிய அடுக்குகளைக் கணக்கிடவும் பல்கோண முக்கோணவியல் முற்றொருமைகளை நிறுவவும் உதவுகிறது.'),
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
      p('Converts expressions like (sin θ + i cos θ)ⁿ or negative powers into standard De Moivre form before simplifying.',
        '(sin θ + i cos θ)ⁿ அல்லது குறை அடுக்குகளைத் திட்ட டி மாய்வர் வடிவிற்கு மாற்றிச் சுருக்க உதவுகிறது.'),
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
        p('These are all @0 distinct roots. If @1, the sole root is @2. For @3 take @4.',
          'இவையே வெவ்வேறான @0 படிமூலங்கள். @1 எனில் ஒரே மூலம் @2. @3 எனில் @4 என்க.',
          'n','z=0','w=0','z=1',m`\omega=e^{\frac{2\pi i}{n}}`),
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
            m`z=r(\cos\theta+i\sin\theta)`, 'r>0', 'n', 'w^n=z', 'z^n=1', m`n\ge 2`, '0', '(-1)^{n-1}')),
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
      p('Finds all n roots of equations like z³ + 8i = 0 and simplifies cyclic sums and products of roots of unity.',
        'z³ + 8i = 0 போன்ற சமன்பாடுகளின் அனைத்து n மூலங்களையும் காணவும் ஒன்றின் படிமூலங்களின் கூடுதல்–பெருக்கலைச் சுருக்கவும் உதவுகிறது.'),
      [
        linkRef('g12-ch2-example-2.32', 'Example 2.32', 'எடுத்துக்காட்டு 2.32'),
        linkRef('g12-ch2-example-2.35', 'Example 2.35', 'எடுத்துக்காட்டு 2.35'),
        linkRef('g12-ch2-ex2.8-q5', 'Exercise 2.8 Q5', 'பயிற்சி 2.8 வினா 5')
      ]
    )
  ];

  return {definitions, formulas, theorems};
})();
