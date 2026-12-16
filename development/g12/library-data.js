'use strict';
// Chapter 1 • Volume I, revised 2025. Each pair shares its authored mathematics.
// @0, @1, ... are explicit inline slots. Display blocks use the reader's math().
window.ChapterOneBook = (() => {
  const m = String.raw;
  const pair = (en, ta) => ({en, ta});
  const p = (en, ta, ...slots) => ({...pair(en, ta), slots});
  const eq = (tex, primary = false) => ({tex, primary});
  const key = tex => eq(tex, true);
  const section = (en, ta, ...blocks) => ({...pair(en, ta), blocks});
  const definition = (n, ...blocks) => section('Definition 1.'+n, 'வரையறை 1.'+n, ...blocks);
  const topic = (id, en, ta, ...sections) => ({id, ...pair(en, ta), sections});
  const det = m`|A|`;
  const adj = m`\operatorname{adj} A`;
  const adjIdentity = m`A(\operatorname{adj} A)=(\operatorname{adj} A)A`;
  const inverse = m`A^{-1}=\dfrac{1}{|A|}\operatorname{adj} A`;
  const both = m`AA^{-1}=A^{-1}A=I_n`;
  const inverseLaws = [
    m`|A^{-1}|=\dfrac{1}{|A|}`, m`(A^T)^{-1}=(A^{-1})^T`, m`(\lambda A)^{-1}=\dfrac{1}{\lambda}A^{-1}`
  ];
  const reversal = m`(AB)^{-1}=B^{-1}A^{-1}`;
  const twice = m`(A^{-1})^{-1}=A`;
  const adjLaws = [
    m`(\operatorname{adj} A)^{-1}=\operatorname{adj}(A^{-1})`,
    m`|\operatorname{adj} A|=|A|^{n-1}`,
    m`\operatorname{adj}(\operatorname{adj} A)=|A|^{n-2}A`,
    m`\operatorname{adj}(\lambda A)=\lambda^{n-1}\operatorname{adj} A`,
    m`|\operatorname{adj}(\operatorname{adj} A)|=|A|^{(n-1)^2}`,
    m`(\operatorname{adj} A)^T=\operatorname{adj}(A^T)`
  ];
  const adjProduct = m`\operatorname{adj}(AB)=(\operatorname{adj} B)(\operatorname{adj} A)`;
  const adjMatrix = m`\operatorname{adj} A=\begin{bmatrix}A_{11}&A_{21}&A_{31}\\ A_{12}&A_{22}&A_{32}\\ A_{13}&A_{23}&A_{33}\end{bmatrix}`;
  const same = p('Let @0 and @1 be non-singular square matrices of the same order @2.',
    '@0, @1 ஆகியவை ஒரே வரிசை @2 உடைய பூச்சியமற்ற கோவை அணிகள் என்க.', 'A','B','n');
  const nonsingular = p('Let @0 be a non-singular square matrix of order @1.',
    '@0 என்பது @1 வரிசையுடைய பூச்சியமற்ற கோவை அணி என்க.', 'A','n');
  const lambda = p('For a nonzero scalar @0,','பூச்சியமற்ற திசையிலி @0 எனில்,',m`\lambda`);
  const rankTest = m`\rho(A)=\rho([A\mid B])`;
  const roman = ['i','ii','iii','iv','v','vi'];
  function laws(list) {
    return list.flatMap((tex,i) => [
      ...(i === (list === adjLaws ? 3 : 2) ? [lambda] : []),
      eq('('+roman[i]+m`)\quad `+tex),
      ...(tex === adjLaws[0] ? [eq(m`=\dfrac{1}{|A|}A`)] : [])
    ]);
  }
  const formulas = [
    topic('adjoint','Adjoint of a matrix','ஓர் அணியின் சேர்ப்பு அணி',
      definition(1,
        p('The adjoint of a square matrix @0 of order @1 is the transpose of its cofactor matrix. Replace each entry @2 by its cofactor @3 to form that matrix.',
          '@1 வரிசைச் சதுர அணி @0-இன் இணைக்காரணி அணியின் நிரை–நிரல் மாற்று அணியே அதன் சேர்ப்பு அணி. ஒவ்வோர் உறுப்பு @2-க்கும் பதிலாக அதன் இணைக்காரணி @3-ஐ எழுதினால் இணைக்காரணி அணி கிடைக்கும்.', 'A','n','a_{ij}','A_{ij}'),
        key(m`\operatorname{adj} A=[A_{ij}]^T`)),
      section('Minors and cofactors','சிற்றணிக்கோவைகளும் இணைக்காரணிகளும்',
        p('Delete row @0 and column @1. The determinant of what remains is the minor @2. The sign alternates across rows and down columns.',
          '@0-ஆம் நிரையையும் @1-ஆம் நிரலையும் நீக்குக. எஞ்சிய அணியின் அணிக்கோவையே சிற்றணிக்கோவை @2. நிரையிலும் நிரலிலும் குறிகள் மாறி மாறி வரும்.', 'i','j','M_{ij}'),
        eq(m`A_{ij}=(-1)^{i+j}M_{ij}`),
        p('For order three,','மூன்றாம் வரிசைக்கு,'),
        eq(m`[A_{ij}]=\begin{bmatrix}M_{11}&-M_{12}&M_{13}\\-M_{21}&M_{22}&-M_{23}\\ M_{31}&-M_{32}&M_{33}\end{bmatrix}`),
        eq(adjMatrix)),
      section('Products','பெருக்கற்பலன்கள்',
        p('@0 denotes the determinant, which can be negative. @1 is the identity of order @2.','@0 என்பது அணிக்கோவை. இதன் மதிப்பு எதிர்மமாகவும் இருக்கலாம். @1 என்பது @2 வரிசை அலகு அணி.',det,'I_n','n'),
        eq(m`\sum_{k=1}^n a_{ik}A_{jk}=\begin{cases}|A|&i=j\\0&i\ne j\end{cases}`),
        eq(adjIdentity),eq(m`=|A|I_n`),
        p('For a singular matrix both products are the zero matrix @0.','பூச்சியக் கோவை அணிக்கு இரு பெருக்கற்பலன்களும் பூச்சிய அணி @0 ஆகும்.','O_n')),
      section('Properties','பண்புகள்',nonsingular,...laws(adjLaws),
        p('For a non-singular @0 of the same order,','அதே வரிசையுடைய பூச்சியமற்ற கோவை அணி @0 எனில்,','B'),eq(adjProduct),
        p('For odd order, @0 is positive. If @1 is symmetric, so is its adjoint.','ஒற்றைப்படை வரிசைக்கு @0 மிகை மதிப்புடையது. @1 சமச்சீர் அணி எனில் அதன் சேர்ப்பு அணியும் சமச்சீர் அணியே.',m`|\operatorname{adj} A|`,'A')),
      section('Recovering an order-three matrix','மூன்றாம் வரிசை அணியைக் காணுதல்',
        p('Only for non-singular @0 of order three, put @1 and @2.','மூன்றாம் வரிசைப் பூச்சியமற்ற கோவை அணி @0-க்கு மட்டும் @1, @2 என்க.', 'A',m`J=\operatorname{adj} A`,m`d=|A|`),
        eq(m`|J|=d^2,\qquad d=\pm\sqrt{|J|}`),
        eq(m`A^{-1}=\pm\dfrac{J}{\sqrt{|J|}}`),eq(m`A=\pm\dfrac{\operatorname{adj} J}{\sqrt{|J|}}`),
        p('Use the same sign in both formulas, positive for @0 and negative for @1. Given only @2, keep both possibilities.',
          'இரண்டு சூத்திரங்களிலும் ஒரே குறியைப் பயன்படுத்துக. @0 எனில் மிகைக் குறி, @1 எனில் குறைக் குறி. @2 மட்டும் தெரிந்தால் இரு வாய்ப்புகளையும் எடுத்துக்கொள்க.', 'd>0','d<0','J'))),
    topic('inverse','Inverse of a matrix','ஓர் அணியின் நேர்மாறு',
      definition(2,p('For square matrices @0 and @1 of the same order @2, @1 is the inverse of @0 if both products equal the identity. The inverse is unique.',
        'ஒரே வரிசை @2 உடைய சதுர அணிகள் @0, @1 என்க. இரு வரிசைகளிலும் பெருக்கினால் அலகு அணி கிடைக்கும்போது @1 என்பது @0-இன் நேர்மாறு. இந்த நேர்மாறு ஒரே ஒன்றுதான்.', 'A','B','n'),
        eq(m`AB=BA=I_n,\quad B=A^{-1}`)),
      section('Formula','சூத்திரம்',
        p('An inverse exists exactly when @0 is non-singular (@1). A singular matrix (@2) has no inverse.',
          '@0 பூச்சியமற்ற கோவை அணியாக (@1) இருந்தால் மட்டுமே நேர்மாறு உண்டு. பூச்சியக் கோவை அணிக்கு (@2) நேர்மாறு இல்லை.', 'A',m`|A|\ne0`,'|A|=0'),
        key(inverse),eq(both),
        p('For @0 with @1,','@0 எனவும் @1 எனவும் இருப்பின்,',m`A=\begin{bmatrix}a&b\\c&d\end{bmatrix}`,m`ad-bc\ne0`),
        eq(m`A^{-1}=\dfrac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}`)),
      section('Properties','பண்புகள்',nonsingular,...laws(inverseLaws),eq(twice),
        p('If @0 is also non-singular and of the same order, reverse the order of the factors.',
          '@0-உம் அதே வரிசைப் பூச்சியமற்ற கோவை அணி எனில் காரணிகளின் வரிசையை மாற்றுக.', 'B'),eq(reversal)),
      section('Cancellation','நீக்கல் விதிகள்',
        p('For square matrices of the same order, cancel a non-singular @0 on the same side. Cancellation can fail for singular @0.',
          'ஒரே வரிசைச் சதுர அணிகளில் ஒரே பக்கத்தில் உள்ள பூச்சியமற்ற கோவை அணி @0-ஐ நீக்கலாம். @0 பூச்சியக் கோவை அணி எனில் இவ்விதி பொருந்தாமல் போகலாம்.', 'A'),
        eq(m`AB=AC\Rightarrow B=C`),eq(m`BA=CA\Rightarrow B=C`))),
    topic('orthogonal','Orthogonal matrix','செங்குத்து அணி',
      definition(3,p('A real square matrix @0 is orthogonal if its products with its transpose in both orders are the identity.',
        'மெய்யெண் சதுர அணி @0-ஐ அதன் நிரை–நிரல் மாற்று அணியுடன் இரு வரிசைகளிலும் பெருக்கினால் அலகு அணி கிடைக்குமெனில் அது ஒரு செங்குத்து அணி.', 'A'),
        key(m`AA^T=A^TA=I_n`),
        p('Equivalently, @0 is non-singular and @1. Hence @2.','அதாவது @0 பூச்சியமற்ற கோவை அணியாகவும் @1 ஆகவும் இருப்பது தேவையானதும் போதுமானதுமான நிபந்தனை. எனவே @2.', 'A','A^{-1}=A^T',m`|A|=\pm1`)),
      section('Rotation of axes','அச்சுகளின் சுழற்சி',
        p('Rotate the axes anticlockwise by @0. Let @1 and @2 be the old and new coordinates of the same point.',
          'அச்சுகளை எதிர்க்கடிகாரத் திசையில் @0 கோணம் சுழற்றுக. ஒரே புள்ளியின் பழைய, புதிய ஆயத்தொலைகள் முறையே @1, @2 என்க.',m`\theta`,'(x,y)','(X,Y)'),
        eq(m`W=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}`),
        eq(m`|W|=1,\quad W^{-1}=W^T`),
        eq(m`\begin{bmatrix}x\\y\end{bmatrix}=W\begin{bmatrix}X\\Y\end{bmatrix}`),
        p('Use the transpose for the reverse change.','எதிர்த்திசை மாற்றத்திற்கு நிரை–நிரல் மாற்று அணியைப் பயன்படுத்துக.'),
        eq(m`X=x\cos\theta+y\sin\theta`),eq(m`Y=-x\sin\theta+y\cos\theta`))),
    topic('coding','Encoding and decoding','சங்கேத மொழியாக்கமும் மீட்டலும்',
      section('Key','சாவி',
        p('In cryptography, encryption changes a message into code and decryption recovers the message. The shared secret is the key. Here the encoding matrix @0 is non-singular and the decoding matrix is @1.',
          'சங்கேத மொழியியலில் செய்தியைக் குறியீடாக மாற்றுவது சங்கேத மொழியாக்கம். குறியீட்டிலிருந்து செய்தியை மீட்பது சங்கேத மொழிமாற்றம். இருவரும் அறிந்த இரகசியமே சாவி. இங்கு குறியாக்க அணி @0 பூச்சியமற்ற கோவை அணி. மீட்பு அணி @1.', 'A','A^{-1}')),
      section('Row matrices','நிரை அணிகள்',
        p('Use 1 to 26 for A to Z and 0 for a space. Form rows @0 of length equal to the order of @1, padding with zeros if needed. Multiply on the right to obtain the coded row @2 and to recover @0.',
          'A முதல் Z வரை 1 முதல் 26 வரையிலான எண்களையும் இடைவெளிக்கு 0-ஐயும் கொள்க. @1-இன் வரிசைக்குச் சமமான நீளமுள்ள நிரைகள் @0 அமைக்கத் தேவைப்பட்டால் பூச்சியங்களைச் சேர்க்கவும். குறியீட்டு நிரை @2-ஐப் பெறவும் @0-ஐ மீட்கவும் வலப்புறம் பெருக்குக.', 'P','A','C'),
        key(m`C=PA,\quad P=CA^{-1}`))),
    topic('transformations','Elementary transformations','தொடக்கநிலை உருமாற்றங்கள்',
      definition(4,p('Two matrices of the same size are equivalent if elementary row or column operations transform one into the other. Equivalent matrices need not be equal.',
        'ஒரே வரிசையுடைய இரு அணிகளில் ஒன்றைத் தொடக்கநிலை நிரை அல்லது நிரல் செயல்களால் மற்றொன்றாக மாற்ற முடியுமானால் அவை சமான அணிகள். அவை சமமாக இருக்க வேண்டியதில்லை.'),
        key(m`A\sim B`)),
      section('Row and column operations','நிரை, நிரல் செயல்கள்',
        p('Interchange two distinct rows or columns (@0).','வெவ்வேறு இரு நிரைகளை அல்லது நிரல்களை இடமாற்றுக (@0).',m`i\ne j`),
        eq(m`R_i\leftrightarrow R_j,\quad C_i\leftrightarrow C_j`),
        p('Multiply by a nonzero scalar @0.','பூச்சியமற்ற திசையிலி @0-ஆல் பெருக்குக.',m`\lambda`),
        eq(m`R_i\to\lambda R_i,\quad C_i\to\lambda C_i`),
        p('Add a nonzero multiple of another row or column. Keep the source unchanged.',
          'மற்றொரு நிரை அல்லது நிரலின் பூச்சியமற்ற மடங்கைக் கூட்டுக. மடங்கு எடுக்கப்பட்ட நிரை அல்லது நிரலை மாற்ற வேண்டாம்.'),
        eq(m`R_i\to R_i+\lambda R_j`),eq(m`C_i\to C_i+\lambda C_j`),
        eq(m`i\ne j,\quad\lambda\ne0`))),
    topic('echelon','Row-echelon form','நிரை ஏறுபடி வடிவம்',
      definition(5,
        p('A row of zeros is a zero row. In a nonzero row the first nonzero entry is its pivot. A nonzero matrix is in row-echelon form when all three conditions hold.',
          'அனைத்து உறுப்புகளும் பூச்சியமாக உள்ள நிரை பூச்சிய நிரை. பூச்சியமற்ற நிரையின் முதல் பூச்சியமற்ற உறுப்பு அதன் சுழுமுனை. கீழுள்ள மூன்று நிபந்தனைகளையும் நிறைவு செய்யும் பூச்சியமற்ற அணி நிரை ஏறுபடி வடிவத்தில் உள்ளது.'),
        p('1. All zero rows lie below all nonzero rows.','1. பூச்சிய நிரைகள் அனைத்தும் பூச்சியமற்ற நிரைகளுக்குக் கீழே உள்ளன.'),
        p('2. Every entry below a pivot in its column is zero.','2. ஒவ்வொரு சுழுமுனைக்கும் கீழே அதே நிரலில் உள்ள உறுப்புகள் அனைத்தும் பூச்சியங்கள்.'),
        p('3. Each successive pivot lies strictly to the right of the preceding pivot.','3. ஒவ்வொரு அடுத்த நிரையின் சுழுமுனையும் முந்தைய சுழுமுனைக்கு வலப்புறம் உள்ளது.')),
      section('Pivoting','சுழுமுனைத் தேர்வு',
        p('In the remaining rows find the leftmost column with a nonzero entry. Swap rows to bring that entry to the top of these rows. Use row operations to clear the column below it.',
          'எஞ்சிய நிரைகளில் இடமிருந்து முதலில் பூச்சியமற்ற உறுப்பு உள்ள நிரலைக் காண்க. நிரைகளை இடமாற்றி அவ்வுறுப்பை எஞ்சிய நிரைகளில் முதல் நிரைக்குக் கொண்டுவருக. நிரைச் செயல்களால் அதற்குக் கீழே உள்ள உறுப்புகளைப் பூச்சியமாக்குக.'),
        p('Repeat on the rows below until no nonzero rows remain to process. Different choices can give different echelon forms.',
          'கீழுள்ள நிரைகளில் இதையே தொடர்க. மாற்ற வேண்டிய பூச்சியமற்ற நிரைகள் இல்லாதபோது நிறுத்துக. வெவ்வேறு தேர்வுகளால் வெவ்வேறு ஏறுபடி வடிவங்கள் கிடைக்கலாம்.'))),
    topic('rank','Rank of a matrix','ஓர் அணியின் தரம்',
      definition(6,
        p('The rank @0 is the greatest order of a nonzero minor of @1. The zero matrix has rank zero.',
          '@1-இன் பூச்சியமற்ற சிற்றணிக்கோவைகளின் உச்ச வரிசையே அதன் தரம் @0. பூச்சிய அணியின் தரம் பூச்சியம்.',m`\rho(A)`,'A'),
        p('Retaining selected rows and columns gives a submatrix, possibly the whole matrix. The determinant of a square submatrix is a minor. For positive rank @0 at least one minor of order @0 is nonzero and every larger minor vanishes.',
          'தேர்ந்தெடுத்த நிரைகளையும் நிரல்களையும் வைத்துக்கொண்டால் உபஅணி கிடைக்கும். முழு அணியும் அதன் உபஅணியே. சதுரத் உபஅணியின் அணிக்கோவை ஒரு சிற்றணிக்கோவை. தரம் @0 மிகை எனில் @0 வரிசையில் குறைந்தது ஒரு சிற்றணிக்கோவை பூச்சியமற்றது. அதைவிடப் பெரிய வரிசைகளில் அனைத்தும் பூச்சியங்கள்.', 'r')),
      section('Bounds and tests','வரம்புகளும் சோதனைகளும்',
        p('For a nonzero @0 matrix,','பூச்சியமற்ற @0 அணிக்கு,',m`m\times n`),
        key(m`1\le\rho(A)\le\min(m,n)`),eq(m`\rho(I_n)=n,\quad\rho(A^T)=\rho(A)`),
        p('A square matrix of order @0 is invertible exactly when @1.','@0 வரிசைச் சதுர அணிக்கு நேர்மாறு இருக்கத் தேவையானதும் போதுமானதுமான நிபந்தனை @1.', 'n',m`\rho(A)=n`),
        p('Elementary transformations preserve rank. Count the nonzero rows after row reduction. In echelon form entries below the leading diagonal @0 are zero.',
          'தொடக்கநிலை உருமாற்றங்களால் தரம் மாறாது. நிரை ஏறுபடி வடிவத்தில் பூச்சியமற்ற நிரைகளை எண்ணுக. இவ்வடிவத்தில் முதன்மை மூலைவிட்டம் @0-க்குக் கீழுள்ள உறுப்புகள் பூச்சியங்கள்.',m`a_{11},a_{22},\ldots`))),
    topic('elementary','Elementary matrices and Gauss–Jordan inversion','தொடக்கநிலை அணிகளும் காஸ்–ஜோர்டன் முறையும்',
      definition(7,p('An elementary matrix results from exactly one elementary transformation of an identity matrix.',
        'ஓர் அலகு அணியில் ஒரே ஒரு தொடக்கநிலை உருமாற்றம் செய்து பெறப்படும் அணி தொடக்கநிலை அணி.'),
        p('For @0 of size @1 apply the row operation to @2 to obtain @3 or the column operation to @4 to obtain @5. The transformed matrices are respectively',
          '@1 வரிசை அணி @0 என்க. அதே நிரைச் செயலை @2-இல் செய்து @3-ஐ அல்லது அதே நிரல் செயலை @4-இல் செய்து @5-ஐப் பெறுக. உருமாறிய அணிகள் முறையே', 'A',m`m\times n`,'I_m','E','I_n','F'),
        eq(m`EA,\qquad AF`)),
      section('Gauss–Jordan method','காஸ்–ஜோர்டன் முறை',nonsingular,
        p('Append the identity on the right. Apply each row operation to the whole row. Make each pivot one and clear the rest of its column until the left block becomes the identity.',
          'வலப்புறம் அலகு அணியை இணைக்கவும். ஒவ்வொரு நிரைச் செயலையும் முழு நிரைக்கும் செய்க. சுழுமுனையை 1 ஆக்கி அதே நிரலின் மற்ற உறுப்புகளைப் பூச்சியமாக்குக. இடப்பகுதி அலகு அணியாகும் வரை தொடர்க.'),
        key(m`[A\mid I_n]\longrightarrow[I_n\mid A^{-1}]`),
        p('If the row operations use @0 in that order, the last factor applied appears on the left.',
          'நிரைச் செயல்களுக்கு @0 என்ற வரிசையில் அணிகளைப் பயன்படுத்தினால் கடைசியாகப் பயன்படுத்திய அணி இடப்புறம் வரும்.',m`E_1,\ldots,E_k`),
        eq(m`(E_k\cdots E_1)A=I_n`),eq(m`A^{-1}=E_k\cdots E_1`))),
    topic('systems','Systems of linear equations','நேரிய சமன்பாட்டுத் தொகுப்புகள்',
      section('Simultaneous equations','ஒருங்கமை நேரிய சமன்பாடுகள்',
        p('A solution is an ordered set of values satisfying every equation at once. For @0 linear equations in @1 unknowns with real coefficients and constants, equation @2 is',
          'எல்லாச் சமன்பாடுகளையும் ஒரே நேரத்தில் நிறைவு செய்யும் வரிசைப்படுத்தப்பட்ட மதிப்புகளே ஒரு தீர்வு. @1 மாறிகளில் மெய்யெண் கெழுக்களும் மாறிலிகளும் கொண்ட @0 நேரிய சமன்பாடுகளில் @2-ஆம் சமன்பாடு', 'm','n','i'),
        eq(m`\sum_{j=1}^n a_{ij}x_j=b_i,\quad 1\le i\le m`)),
      section('Matrix form','அணி வடிவம்',key('AX=B'),
        p('The coefficient matrix @0 has one row per equation and one column per unknown, always in the same order.',
          'கெழு அணி @0-இல் ஒவ்வொரு சமன்பாட்டுக்கும் ஒரு நிரையும் ஒவ்வொரு மாறிக்கும் ஒரு நிரலும் உண்டு. மாறிகளின் வரிசை மாறாது.',m`A=[a_{ij}]_{m\times n}`),
        p('The columns of unknowns and constants are respectively','மாறிகளின் நிரல் அணியும் மாறிலிகளின் நிரல் அணியும் முறையே'),
        eq(m`X=[x_j]_{n\times1},\quad B=[b_i]_{m\times1}`),
        p('Append @0 to form the augmented matrix.','@0-ஐ வலப்புறம் இணைத்தால் விரிவுபடுத்தப்பட்ட அணி கிடைக்கும்.', 'B'),
        eq(m`[A\mid B]_{m\times(n+1)}`),
        p('The system is homogeneous when all constants vanish. If even one is nonzero it is non-homogeneous.',
          'மாறிலிகள் அனைத்தும் பூச்சியமெனில் தொகுப்பு சமபடித்தானது. ஒன்றாவது பூச்சியமற்றதெனில் அது அசமபடித்தானது.'))),
    topic('inversion','Matrix inversion method','நேர்மாறு அணி காணும் முறை',
      section('Method','முறை',p('For @0 with a square coefficient matrix @1 and @2, multiply both sides on the left by @3.',
        '@0-இல் கெழு அணி @1 சதுர அணியாகவும் @2 ஆகவும் இருந்தால் இருபுறமும் இடப்பக்கத்தில் @3-ஆல் பெருக்குக.', 'AX=B','A',m`|A|\ne0`,'A^{-1}'),
        eq(m`(A^{-1}A)X=A^{-1}B`),key('X=A^{-1}B'),
        p('This is the unique solution. If the inverse does not exist, use elimination to test consistency.',
          'இதுவே ஒரே தீர்வு. நேர்மாறு இல்லையெனில் நீக்கல் முறையால் ஒருங்கமைவைச் சோதிக்கவும்.'))),
    topic('cramer','Cramer’s rule','கிராமரின் விதி',
      section('Method','முறை',p('For a square system @0 write @1. Replace just column @2 of @3 by @4. Call the determinant of this new matrix @5.',
        'சதுரக் கெழு அணியுள்ள @0-க்கு @1 என்க. @3-இன் @2-ஆம் நிரலை மட்டும் @4-ஆல் மாற்றுக. புதிய அணியின் அணிக்கோவை @5 என்க.', 'AX=B',m`\Delta=|A|`,'i','A','B',m`\Delta_i`),
        key(m`x_i=\dfrac{\Delta_i}{\Delta},\quad\Delta\ne0`),
        p('When @0, this rule does not apply.','@0 எனில் இவ்விதியைப் பயன்படுத்த இயலாது.',m`\Delta=0`)),
      section('Three unknowns','மூன்று மாறிகள்',
        p('With coefficient columns @0,','கெழு அணியின் நிரல்கள் @0 எனில்,','A_1,A_2,A_3'),
        eq(m`\Delta_1=\det[B\ A_2\ A_3]`),eq(m`\Delta_2=\det[A_1\ B\ A_3]`),eq(m`\Delta_3=\det[A_1\ A_2\ B]`),
        eq(m`x=\dfrac{\Delta_1}{\Delta},\quad y=\dfrac{\Delta_2}{\Delta},\quad z=\dfrac{\Delta_3}{\Delta}`))),
    topic('gaussian','Gaussian elimination','காஸியன் நீக்கல் முறை',
      section('Elimination','நீக்கல்',
        p('Reduce the augmented matrix @0 to row-echelon form. Interchange equations, multiply an equation by a nonzero scalar or add a multiple of another equation. Each operation preserves the solution set, even for rectangular or singular coefficient matrices.',
          'விரிவுபடுத்தப்பட்ட அணி @0-ஐ நிரை ஏறுபடி வடிவத்திற்கு மாற்றுக. சமன்பாடுகளை இடமாற்றலாம், பூச்சியமற்ற திசையிலியால் பெருக்கலாம் அல்லது மற்றொரு சமன்பாட்டின் மடங்கைக் கூட்டலாம். கெழு அணி செவ்வக அணியாகவோ பூச்சியக் கோவை அணியாகவோ இருந்தாலும் தீர்வுக் கணம் மாறாது.',m`[A\mid B]`)),
      section('Back substitution','பின் பிரதியிடல்',
        p('A row giving @0 with @1 means no solution. Discard identities @2. Otherwise assign parameters to free unknowns. Solve the last nonzero equation for its pivot variable and substitute upwards.',
          '@1 ஆக இருக்கும்போது @0 என ஒரு நிரை தருமானால் தீர்வு இல்லை. @2 போன்ற முற்றொருமைகளை விடுக. முரண்பாடு இல்லையெனில் கட்டற்ற மாறிகளுக்குத் சாராமாறிகளைத் தேர்க. கடைசிப் பூச்சியமற்ற சமன்பாட்டின் சுழுமுனை மாறியைக் கண்டு மேல்நோக்கிப் பிரதியிடுக.', '0=c',m`c\ne0`,'0=0'))),
    topic('consistency','Consistency and the rank test','ஒருங்கமைவும் தரச் சோதனையும்',
      definition(8,p('A system with at least one solution is consistent. A system with no solution is inconsistent.',
        'குறைந்தது ஒரு தீர்வுள்ள சமன்பாட்டுத் தொகுப்பு ஒருங்கமைவுடையது. தீர்வில்லாத தொகுப்பு ஒருங்கமைவற்றது.')),
      section('Cases','நிலைகள்',
        p('Let @0 have @1 unknowns over the real numbers. Compare the ranks of the coefficient and augmented matrices.',
          '@0-இல் @1 மெய்யெண் மாறிகள் என்க. கெழு அணியின் தரத்தையும் விரிவுபடுத்தப்பட்ட அணியின் தரத்தையும் ஒப்பிடுக.', 'AX=B','n'),
        key(rankTest+'=n'),p('Unique solution.','ஒரே ஒரு தீர்வு.'),
        eq(rankTest+'<n'),
        p('Infinitely many solutions. For common rank @0 there are @1 free parameters. With three unknowns, rank two gives one parameter and rank one gives two.',
          'எண்ணற்ற தீர்வுகள். பொதுத் தரம் @0 எனில் @1 கட்டற்ற சாராமாறிகள் உண்டு. மூன்று மாறிகளுக்குத் தரம் இரண்டு எனில் ஒரு சாராமாறி, தரம் ஒன்று எனில் இரு சாராமாறிகள்.', 'r','n-r'),
        eq(m`\rho(A)\ne\rho([A\mid B])`),p('No solution.','தீர்வு இல்லை.')),
      section('Two straight lines','இரு நேர்கோடுகள்',
        p('In the plane, intersecting lines give one solution, coincident lines infinitely many, and distinct parallel lines none.',
          'தளத்தில் ஒரு புள்ளியில் வெட்டும் கோடுகளுக்கு ஒரே தீர்வு. ஒன்றின்மேல் ஒன்று பொருந்தும் கோடுகளுக்கு எண்ணற்ற தீர்வுகள். வெவ்வேறு இணைகோடுகளுக்குத் தீர்வு இல்லை.'))),
    topic('homogeneous','Homogeneous systems','சமபடித்தான நேரிய சமன்பாட்டுத் தொகுப்புகள்',
      section('Definition','வரையறை',p('All constants are zero. For @0 equations in @1 unknowns, @2 always solves the system. This is the trivial solution. Any other solution is non-trivial.',
        'எல்லா மாறிலிகளும் பூச்சியங்கள். @1 மாறிகளில் @0 சமன்பாடுகள் எனில் @2 எப்போதும் ஒரு தீர்வு. இதுவே வெளிப்படைத் தீர்வு. பிற தீர்வுகள் வெளிப்படையற்ற தீர்வுகள்.', 'm','n',m`X=O_{n\times1}`),
        key(m`AX=O_{m\times1}`),eq(m`\rho(A)=\rho([A\mid O])\le m`)),
      section('Rank conditions','தர நிபந்தனைகள்',
        p('If @0, only the trivial solution exists. If @1, there are infinitely many non-trivial real solutions.',
          '@0 எனில் வெளிப்படைத் தீர்வு மட்டுமே உண்டு. @1 எனில் எண்ணற்ற வெளிப்படையற்ற மெய்த் தீர்வுகள் உண்டு.',m`\rho(A)=n`,m`\rho(A)<n`),
        p('If @0 the rank is always below @1. If @2 either rank case can occur.',
          '@0 எனில் தரம் எப்போதும் @1-ஐ விடக் குறைவு. @2 எனில் இரு நிலைகளிலும் ஏதேனும் ஒன்று ஏற்படலாம்.', 'm<n','n','m>n')),
      section('Square system','சதுரக் கெழு அணி',
        p('When @0, there is only the trivial solution if @1. A non-trivial solution exists if and only if @2.',
          '@0 ஆகும்போது @1 எனில் வெளிப்படைத் தீர்வு மட்டுமே உண்டு. வெளிப்படையற்ற தீர்வு இருக்கத் தேவையானதும் போதுமானதுமான நிபந்தனை @2.', 'm=n',m`|A|\ne0`,'|A|=0')),
      section('Balancing a chemical equation','வேதிச் சமன்பாட்டைச் சமன் செய்தல்',
        p('Match the atom counts on both sides for each element. From the homogeneous system choose positive integer coefficients, clearing denominators and removing any common factor.',
          'ஒவ்வொரு தனிமத்திற்கும் இருபுறமும் அணுக்களின் எண்ணிக்கையைச் சமப்படுத்துக. கிடைக்கும் சமபடித்தான தொகுப்பில் பகுதிகளை நீக்கிப் பொதுக் காரணியால் வகுத்து மிகை முழு எண் கெழுக்களைத் தேர்க.')))
  ];

  function theorem(number, en, ta, statement, proof) {
    const sections = [section('Statement','கூற்று', ...statement)];
    if (proof) sections.push(section('Proof','நிரூபணம்', ...proof));
    return topic('1.' + number, en, ta, ...sections);
  }

  function cancellation(left) {
    const premise = left ? 'AB=AC' : 'BA=CA';
    return theorem(left ? 5 : 6, left ? 'Left cancellation law' : 'Right cancellation law',
      left ? 'இடது நீக்கல் விதி' : 'வலது நீக்கல் விதி', [
        p('Let @0 be square matrices of order @1. If @2 is non-singular and @3, then @4.',
          '@0 ஆகியவை @1 வரிசைச் சதுர அணிகள் என்க. @2 பூச்சியமற்ற கோவை அணியாகவும் @3 ஆகவும் இருந்தால் @4.', 'A,B,C','n','A',premise,'B=C')
      ], [
        p('Since @0 is non-singular its inverse exists.','@0 பூச்சியமற்ற கோவை அணி என்பதால் அதன் நேர்மாறு உண்டு.', 'A'),
        eq(both),
        left ? p('Multiply both sides on the left by @0.','இருபுறமும் இடப்பக்கத்தில் @0-ஆல் பெருக்குக.', 'A^{-1}')
          : p('Multiply both sides on the right by @0.','இருபுறமும் வலப்பக்கத்தில் @0-ஆல் பெருக்குக.', 'A^{-1}'),
        eq(left ? 'A^{-1}(AB)=A^{-1}(AC)' : '(BA)A^{-1}=(CA)A^{-1}'),
        p('Regroup by associativity without changing the order of factors.','காரணிகளின் வரிசையை மாற்றாமல் சேர்ப்புப் பண்பைப் பயன்படுத்துக.'),
        eq(left ? '(A^{-1}A)B=(A^{-1}A)C' : 'B(AA^{-1})=C(AA^{-1})'),
        eq(left ? 'I_nB=I_nC' : 'BI_n=CI_n'),key('B=C')
      ]);
  }

  const theorems = [
    theorem(1,'Adjoint identity','சேர்ப்பு அணி முற்றொருமை',[
      p('For every square matrix @0 of order @1, both products with its adjoint equal the determinant times the identity.',
        '@1 வரிசையுடைய ஒவ்வொரு சதுர அணி @0-க்கும் அதன் சேர்ப்பு அணியுடனான இரு பெருக்கற்பலன்களும் அணிக்கோவையால் பெருக்கப்பட்ட அலகு அணிக்குச் சமம்.', 'A','n'),
      eq(adjIdentity),key(m`=|A|I_n`)
    ],[
      p('The book works in order three. Write @0 for the cofactor of @1. Transpose the cofactor matrix, so entry @2 of the adjoint is @3.',
        'பாடநூலில் மூன்றாம் வரிசையைக் கொண்டு நிரூபிக்கப்படுகிறது. @1-இன் இணைக்காரணி @0 என்க. இணைக்காரணி அணியை நிரை–நிரல் மாற்றினால் சேர்ப்பு அணியின் @2 உறுப்பு @3 ஆகும்.', 'A_{ij}','a_{ij}','(i,j)','A_{ji}'),
      eq(m`A=\begin{bmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}`),eq(adjMatrix),
      p('Set @0. In @1 the first diagonal entry expands the determinant along row one. The entry beside it uses cofactors of row two.',
        '@0 என்க. @1-இல் முதல் மூலைவிட்ட உறுப்பு முதல் நிரை வழியாகக் கிடைக்கும் அணிக்கோவை விரிவு. அதற்கு அடுத்த உறுப்பு இரண்டாம் நிரையின் இணைக்காரணிகளைப் பயன்படுத்துகிறது.',m`J=\operatorname{adj} A`,'AJ'),
      eq(m`\begin{aligned}(AJ)_{11}&=a_{11}A_{11}+a_{12}A_{12}\\&\quad+a_{13}A_{13}=|A|\\(AJ)_{12}&=a_{11}A_{21}+a_{12}A_{22}\\&\quad+a_{13}A_{23}=0\end{aligned}`),
      p('For any order the same row-by-column calculation gives','எந்த வரிசைக்கும் இதே நிரை–நிரல் பெருக்கலால் கிடைப்பது'),
      eq(m`(AJ)_{ij}=\sum_{k=1}^n a_{ik}A_{jk}`),
      p('When @0, expand along row @1 to get @2. When @3, replace row @4 by row @1. The cofactors of row @4 do not change because that row is deleted to form their minors. The new determinant is zero because two rows coincide.',
        '@0 எனில் @1-ஆம் நிரை வழியாக விரிக்க @2 கிடைக்கும். @3 எனில் @4-ஆம் நிரைக்குப் பதிலாக @1-ஆம் நிரையை எழுதுக. சிற்றணிக்கோவைகளைக் காண @4-ஆம் நிரையை நீக்குவதால் அதன் இணைக்காரணிகள் மாறாது. இரு நிரைகள் சமமாவதால் புதிய அணிக்கோவை பூச்சியம்.', 'i=j','i',det,m`i\ne j`,'j'),
      eq('AJ=|A|I_n'),
      p('For the reverse product use columns.','மறுவரிசைப் பெருக்கலுக்கு நிரல்களைப் பயன்படுத்துக.'),
      eq(m`(JA)_{ij}=\sum_{k=1}^n A_{ki}a_{kj}`),
      p('For @0 this expands @1 along column @2. Otherwise replace column @2 by column @3. Deleting column @2 gives the same minors as before, but the repeated columns make the sum zero.',
        '@0 எனில் இது @2-ஆம் நிரல் வழியாக @1-இன் விரிவு. இல்லையெனில் @2-ஆம் நிரலுக்குப் பதிலாக @3-ஆம் நிரலை எழுதுக. @2-ஆம் நிரலை நீக்குவதால் அதே சிற்றணிக்கோவைகள் கிடைக்கும். இரு நிரல்கள் சமமாவதால் கூடுதல் பூச்சியம்.', 'i=j',det,'i','j'),
      eq('JA=|A|I_n'),
      p('Thus in order three both products have this form, and the entry calculation establishes the result for every order.',
        'எனவே மூன்றாம் வரிசையில் இரு பெருக்கற்பலன்களும் கீழுள்ள வடிவைப் பெறும். ஒவ்வோர் உறுப்பிற்குமான கணக்கீடு எல்லா வரிசைகளுக்கும் முடிவை நிறுவுகிறது.'),
      eq(m`AJ=JA=\begin{bmatrix}|A|&0&0\\0&|A|&0\\0&0&|A|\end{bmatrix}`),key('AJ=JA=|A|I_n')
    ]),
    theorem(2,'Uniqueness of the inverse','நேர்மாறின் ஒருமைத்தன்மை',[
      p('If a square matrix has an inverse, it has only one inverse.','ஒரு சதுர அணிக்கு நேர்மாறு இருந்தால் அது ஒரே ஒன்றுதான்.')
    ],[
      p('Suppose @0 and @1 are both inverses of the same square matrix @2 of order @3. By definition,',
        '@3 வரிசைச் சதுர அணி @2-க்கு @0, @1 இரண்டும் நேர்மாறுகள் என்க. வரையறைப்படி,','B','C','A','n'),
      eq('AB=BA=I_n'),eq('AC=CA=I_n'),
      p('Insert @0 on the right of @1, then regroup by associativity.','@1-இன் வலப்புறம் @0-ஐ இட்டு, சேர்ப்புப் பண்பைப் பயன்படுத்துக.', 'I_n=AB','C'),
      eq(m`C=CI_n=C(AB)=(CA)B`),
      p('Substitute @0. Thus the two inverses coincide.','@0 எனப் பிரதியிடுக. எனவே இரண்டு நேர்மாறுகளும் சமம்.', 'CA=I_n'),
      key('C=I_nB=B')
    ]),
    theorem(3,'Existence of the inverse','நேர்மாறு இருப்பதற்கான நிபந்தனை',[
      p('A square matrix @0 of order @1 has an inverse if and only if it is non-singular.','@1 வரிசைச் சதுர அணி @0-க்கு நேர்மாறு இருக்கத் தேவையானதும் போதுமானதுமான நிபந்தனை அது பூச்சியமற்ற கோவை அணியாக இருப்பதே.', 'A','n')
    ],[
      p('First suppose the inverse exists. Take determinants using the product rule @0.',
        'முதலில் நேர்மாறு உண்டு என்க. @0 என்ற பெருக்கல் விதியால் அணிக்கோவை காண்க.', '|PQ|=|P||Q|'),
      eq(both),eq('|A||A^{-1}|=|I_n|=1'),
      p('Neither factor can be zero. Hence @0 is non-singular.','இரு காரணிகளிலும் எதுவும் பூச்சியமாகாது. எனவே @0 பூச்சியமற்ற கோவை அணி.', 'A'),
      p('Conversely, assume @0. Put @1. Theorem 1.1 gives','மறுதலையாக @0 என்க. @1 எனில் தேற்றம் 1.1-இன்படி,',m`|A|\ne0`,m`J=\operatorname{adj} A`),
      eq('AJ=JA=|A|I_n'),
      p('Divide both products by the nonzero determinant.','பூச்சியமற்ற அணிக்கோவையால் இரு பெருக்கற்பலன்களையும் வகுக்கவும்.'),
      eq(m`A\left(\dfrac{J}{|A|}\right)=I_n`),eq(m`\left(\dfrac{J}{|A|}\right)A=I_n`),
      p('This is a two-sided inverse by Definition 1.2.','வரையறை 1.2-இன்படி இதுவே இருபுற நேர்மாறு.'),key(inverse)
    ]),
    theorem(4,'Three inverse identities','நேர்மாறின் மூன்று பண்புகள்',[
      nonsingular,...laws(inverseLaws)
    ],[
      p('By Theorem 1.3 the inverse exists. Start from','தேற்றம் 1.3-இன்படி நேர்மாறு உண்டு. வரையறையிலிருந்து பெறுவது'),
      eq(both),
      p('(i) Take determinants using @0. Divide by @1, which is nonzero.','(i) @0 மூலம் அணிக்கோவை காண்க. பூச்சியமற்ற @1-ஆல் வகுக்கவும்.', '|PQ|=|P||Q|',det),
      eq('|A||A^{-1}|=|I_n|=1'),eq(inverseLaws[0]),
      p('(ii) Transpose both products. The rule @0 reverses each product and @1.',
        '(ii) இரு பெருக்கற்பலன்களையும் நிரை–நிரல் மாற்றுக. @0 என்ற விதியால் வரிசை மாறும். மேலும் @1.', '(PQ)^T=Q^TP^T','I_n^T=I_n'),
      eq('(A^{-1})^TA^T=I_n'),eq('A^T(A^{-1})^T=I_n'),eq(inverseLaws[1]),
      p('(iii) Since @0, choose @1. Scalar factors cancel in both orders.',
        '(iii) @0 என்பதால் @1 என்க. இரு வரிசைகளிலும் திசையிலிக் காரணிகள் நீங்கும்.',m`\lambda\ne0`,m`B=\dfrac{1}{\lambda}A^{-1}`),
      eq(m`(\lambda A)B=AA^{-1}=I_n`),eq(m`B(\lambda A)=A^{-1}A=I_n`),key(inverseLaws[2])
    ]),
    cancellation(true), cancellation(false),
    theorem(7,'Reversal law for inverses','நேர்மாறுகளின் வரிசை மாற்று விதி',[
      same,p('The product @0 is non-singular and','பெருக்கற்பலன் @0 பூச்சியமற்ற கோவை அணி. மேலும்,','AB'),key(reversal)
    ],[
      p('Both inverses exist. The product rule for determinants gives','இரண்டிற்கும் நேர்மாறுகள் உண்டு. அணிக்கோவைகளின் பெருக்கல் விதிப்படி,'),
      eq(m`|AB|=|A||B|\ne0`),
      p('Test @0 on the right. Group adjacent inverse pairs.','வலப்புறம் @0-ஐப் பெருக்கிச் சோதிக்கவும். அடுத்தடுத்த நேர்மாறு இணைகளைச் சேர்க்கவும்.', 'C=B^{-1}A^{-1}'),
      eq(m`\begin{aligned}(AB)C&=A(BB^{-1})A^{-1}\\&=AI_nA^{-1}=I_n\end{aligned}`),
      p('On the left the inner pair changes.','இடப்புறம் பெருக்கினால் உள்ளே உள்ள இணை மாறும்.'),
      eq(m`\begin{aligned}C(AB)&=B^{-1}(A^{-1}A)B\\&=B^{-1}I_nB=I_n\end{aligned}`),
      p('Thus @0 is the inverse.','எனவே @0 நேர்மாறு ஆகும்.', 'C'),key(reversal)
    ]),
    theorem(8,'Law of double inverse','இரட்டிப்பு நேர்மாறு விதி',[
      nonsingular,p('Then @0 is non-singular and','அப்போது @0-உம் பூச்சியமற்ற கோவை அணி. மேலும்,','A^{-1}'),key(twice)
    ],[
      p('Theorem 1.4(i) gives','தேற்றம் 1.4(i)-இன்படி,'),eq(inverseLaws[0]+m`\ne0`),
      p('Thus @0 has an inverse. Invert both sides of @1 using the reversal law and @2.',
        'எனவே @0-க்கு நேர்மாறு உண்டு. @1-இன் இருபுறமும் நேர்மாறு காண வரிசை மாற்று விதியையும் @2 என்பதையும் பயன்படுத்துக.', 'A^{-1}','AA^{-1}=I_n','I_n^{-1}=I_n'),
      eq('(A^{-1})^{-1}A^{-1}=I_n'),
      p('Multiply on the right by @0 and regroup.','வலப்புறம் @0-ஆல் பெருக்கிச் சேர்ப்புப் பண்பைப் பயன்படுத்துக.', 'A'),
      eq('(A^{-1})^{-1}(A^{-1}A)=I_nA'),key(twice)
    ]),
    theorem(9,'Six properties of the adjoint','சேர்ப்பு அணியின் ஆறு பண்புகள்',[
      nonsingular,...laws(adjLaws)
    ],[
      p('Write @0 and @1. Since @2, the inverse formula gives @3.',
        '@0, @1 என்க. @2 என்பதால் நேர்மாறு சூத்திரத்தின்படி @3.',m`d=|A|`,m`J=\operatorname{adj} A`,m`d\ne0`,'J=dA^{-1}'),
      p('(i) Apply the scalar inverse law, then the double inverse law.','(i) திசையிலி மடங்கின் நேர்மாறு விதியையும் பின் இரட்டிப்பு நேர்மாறு விதியையும் பயன்படுத்துக.'),
      eq(m`J^{-1}=\dfrac1d(A^{-1})^{-1}=\dfrac1d A`),
      p('Apply @0 to @1. Its determinant is @2.','@1-க்கு @0 என்பதைப் பயன்படுத்துக. அதன் அணிக்கோவை @2.',m`\operatorname{adj} B=|B|B^{-1}`, 'A^{-1}',m`\dfrac1d`),
      eq(m`\operatorname{adj}(A^{-1})=\dfrac1d A=J^{-1}`),
      p('(ii) Take determinants in @0. A scalar multiplies each of the @1 rows, so @2.',
        '(ii) @0-இல் அணிக்கோவை காண்க. @1 நிரைகள் ஒவ்வொன்றையும் திசையிலி பெருக்குவதால் @2.', 'AJ=dI_n','n','|dI_n|=d^n'),
      eq(m`d|J|=d^n\Rightarrow |J|=d^{n-1}`),
      p('(iii) Apply Theorem 1.1 to @0. Substitute the determinant from (ii).',
        '(iii) @0-க்குத் தேற்றம் 1.1-ஐப் பயன்படுத்தி (ii)-இன் மதிப்பைப் பிரதியிடுக.', 'J'),
      eq(m`J(\operatorname{adj} J)=d^{n-1}I_n`),
      p('Multiply on the left by @0 and regroup. Replace @1 by @2, then divide by @3.',
        'இடப்புறம் @0-ஆல் பெருக்கிச் சேர்ப்புப் பண்பைப் பயன்படுத்துக. @1-க்குப் பதில் @2 என எழுதி @3-ஆல் வகுக்கவும்.', 'A','AJ','dI_n',m`d\ne0`),
      eq(m`(AJ)(\operatorname{adj} J)=d^{n-1}A`),eq(m`d(\operatorname{adj} J)=d^{n-1}A`),eq(m`\operatorname{adj} J=d^{n-2}A`),
      p('(iv) For @0 use the determinant and inverse of a scalar multiple.',
        '(iv) @0 எனில் திசையிலி மடங்கின் அணிக்கோவையையும் நேர்மாறையும் பயன்படுத்துக.',m`\lambda\ne0`),
      eq(m`\begin{aligned}\operatorname{adj}(\lambda A)&=|\lambda A|(\lambda A)^{-1}\\&=\lambda^n d\cdot\dfrac1\lambda A^{-1}\\&=\lambda^{n-1}J\end{aligned}`),
      p('(v) Take determinants in (iii). Use @0 and combine the powers.',
        '(v) (iii)-இல் அணிக்கோவை காண்க. @0 என்பதைப் பயன்படுத்தி அடுக்குகளைச் சேர்க்கவும்.', '|cA|=c^n|A|'),
      eq(m`\begin{aligned}|\operatorname{adj} J|&=(d^{n-2})^n d\\&=d^{n(n-2)+1}\\&=d^{(n-1)^2}\end{aligned}`),
      p('(vi) Apply the adjoint formula to @0. Its determinant is @1. By Theorem 1.4(ii) the inverse of the transpose is the transpose of the inverse.',
        '(vi) @0-க்குச் சேர்ப்பு அணிச் சூத்திரத்தைப் பயன்படுத்துக. இதன் அணிக்கோவை @1. தேற்றம் 1.4(ii)-இன்படி நிரை–நிரல் மாற்றின் நேர்மாறு, நேர்மாறின் நிரை–நிரல் மாற்றுக்குச் சமம்.', 'A^T','d'),
      key(m`\begin{aligned}\operatorname{adj}(A^T)&=d(A^T)^{-1}\\&=d(A^{-1})^T\\&=(dA^{-1})^T=J^T\end{aligned}`)
    ]),
    theorem(10,'Adjoint of a product','பெருக்கற்பலனின் சேர்ப்பு அணி',[
      same,key(adjProduct)
    ],[
      p('For any non-singular @0 the inverse formula gives','பூச்சியமற்ற கோவை அணி @0-க்கு நேர்மாறு சூத்திரத்தின்படி,', 'M'),
      eq(m`\operatorname{adj} M=|M|M^{-1}`),
      p('The product is non-singular since @0. Substitute @1 and reverse the inverse factors by Theorem 1.7.',
        '@0 என்பதால் பெருக்கற்பலன் பூச்சியமற்ற கோவை அணி. @1 எனப் பிரதியிட்டு தேற்றம் 1.7-இன்படி நேர்மாறுகளின் வரிசையை மாற்றுக.',m`|AB|=|A||B|\ne0`,'M=AB'),
      eq(m`\begin{aligned}\operatorname{adj}(AB)&=|AB|(AB)^{-1}\\&=|A||B|B^{-1}A^{-1}\end{aligned}`),
      p('Move only the scalar determinants. Each group is an adjoint.','திசையிலிகளான அணிக்கோவைகளை மட்டும் இடமாற்றுக. ஒவ்வொரு தொகுதியும் ஒரு சேர்ப்பு அணி.'),
      eq(m`=(|B|B^{-1})(|A|A^{-1})`),key(adjProduct)
    ]),
    theorem(11,'Rank in row-echelon form','நிரை ஏறுபடி வடிவத்தில் தரம்',[
      p('The rank of a matrix in row-echelon form equals the number of its nonzero rows.',
        'நிரை ஏறுபடி வடிவிலுள்ள ஓர் அணியின் தரம் அதன் பூச்சியமற்ற நிரைகளின் எண்ணிக்கைக்குச் சமம்.')
    ]),
    theorem(12,'Rank by row reduction','நிரை உருமாற்றத்தால் தரம்',[
      p('The rank of a nonzero matrix equals the number of nonzero rows in any row-echelon form of that matrix.',
        'பூச்சியமற்ற ஓர் அணியின் தரம் அதன் ஏதேனும் ஒரு நிரை ஏறுபடி வடிவத்தில் உள்ள பூச்சியமற்ற நிரைகளின் எண்ணிக்கைக்குச் சமம்.')
    ]),
    theorem(13,'Reduction to the identity','அலகு அணியாக மாற்றுதல்',[
      p('Every non-singular square matrix of order @0 can be transformed into the identity matrix @1 by a sequence of elementary row operations.',
        '@0 வரிசையுடைய ஒவ்வொரு பூச்சியமற்ற கோவை அணியையும் தொடர்ச்சியான தொடக்கநிலை நிரைச் செயல்களால் அலகு அணி @1 ஆக மாற்றலாம்.', 'n','I_n')
    ]),
    theorem(14,'Rouché–Capelli theorem','ரூச்சி–கபெல்லி தேற்றம்',[
      p('A system of linear equations @0 is consistent if and only if the rank of the coefficient matrix equals the rank of the augmented matrix.',
        '@0 என்ற நேரிய சமன்பாட்டுத் தொகுப்பு ஒருங்கமைவுடையதாக இருக்கத் தேவையானதும் போதுமானதுமான நிபந்தனை கெழு அணியின் தரமும் விரிவுபடுத்தப்பட்ட அணியின் தரமும் சமமாக இருப்பதே.', 'AX=B'),
      key(rankTest)
    ])
  ];
  return {formulas, theorems};
})();
