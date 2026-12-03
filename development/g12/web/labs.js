/* Bilingual Chapter 1 concept lessons (10 concepts).
   Reuses TriggleMatrixMath for exact arithmetic; zero native dropdowns. */
const Labs = (() => {
  const M = window.TriggleMatrixMath;
  const b = (en, ta) => ({ en, ta });
  const mat = rows => '\\begin{bmatrix}' + rows.map(row => row.join('&')).join('\\\\') + '\\end{bmatrix}';
  const vals = a => a.map(row => row.map(M.fmt));
  const square = a => mat(vals(a));
  const base = [[2, 1], [3, 4]];

  return [
    {
      title: b('Rows, columns and cofactors', 'நிரைகள், நிரல்கள், இணைக்காரணிகள்'),
      subtitle: b('Minors, checkerboard signs and adjoints', 'சிற்றணிக்கோவை, குறி அமைப்பு, சேர்ப்பு அணி'),
      meaning: b(
        'Entry aᵢⱼ lies in row i and column j. Delete that row and column, then take the determinant of the remaining submatrix to get the minor Mᵢⱼ. Multiply it by (−1)ⁱ⁺ʲ to get the cofactor Cᵢⱼ.',
        'உறுப்பு aᵢⱼ என்பது i-ஆம் நிரையிலும் j-ஆம் நிரலிலும் அமையும். அந்த நிரையையும் நிரலையும் நீக்கி, எஞ்சிய அணியின் அணிக்கோவையைக் கண்டால் சிற்றணிக்கோவை Mᵢⱼ கிடைக்கும். அதை (−1)ⁱ⁺ʲ-ஆல் பெருக்கினால் இணைக்காரணி Cᵢⱼ கிடைக்கும்.'
      ),
      why: b(
        'Alternating signs match determinant expansion along any row, so transposing the cofactor matrix guarantees A · adj(A) = |A|I.',
        'மாறிமாறி வரும் குறிகள் அணிக்கோவை விரிவுக்குப் பொருந்துவதால் இணைக்காரணி அணியின் நிரை நிரல் மாற்று A · adj(A) = |A|I என்பதை உறுதிசெய்கிறது.'
      ),
      rule: '\\begin{aligned}C_{ij} &= (-1)^{i+j} M_{ij}\\\\\\operatorname{adj}(A) &= [C_{ij}]^T\\end{aligned}',
      prompt: b('Choose an entry position (i, j)', 'ஓர் உறுப்பின் இடத்தைத் தேர்ந்தெடுக்க (i, j)'),
      choices: [
        { tex: '(1,1)', label: '(1, 1)' },
        { tex: '(1,2)', label: '(1, 2)' },
        { tex: '(2,1)', label: '(2, 1)' },
        { tex: '(2,2)', label: '(2, 2)' }
      ],
      calc: i => {
        const row = Math.floor(i / 2), col = i % 2, minor = base[1 - row][1 - col], co = M.cofactor(base, row, col);
        const odd = (row + col) % 2 === 1;
        return {
          math: [
            'A = ' + mat(base),
            'M_{' + (row + 1) + (col + 1) + '} = ' + minor,
            'C_{' + (row + 1) + (col + 1) + '} = (-1)^{' + (row + col + 2) + '}(' + minor + ') = ' + M.fmt(co)
          ],
          note: odd
            ? b(
                'Because ' + (row + 1) + ' + ' + (col + 1) + ' is odd, the checkerboard sign is −1, flipping the minor’s sign.',
                (row + 1) + ' + ' + (col + 1) + ' ஒற்றைப்படை என்பதால் இணைக்காரணியின் குறி −1 ஆகி சிற்றணிக்கோவையின் குறியை மாற்றுகிறது.'
              )
            : b(
                'Because ' + (row + 1) + ' + ' + (col + 1) + ' is even, the checkerboard sign is +1, keeping the minor unchanged.',
                (row + 1) + ' + ' + (col + 1) + ' இரட்டைப்படை என்பதால் இணைக்காரணியின் குறி +1 ஆகி சிற்றணிக்கோவையை மாற்றாமல் வைக்கிறது.'
              )
        };
      },
      remember: b(
        'Always transpose the cofactor matrix to get adj(A); never forget the alternating (−1)ⁱ⁺ʲ signs.',
        'சேர்ப்பு அணி adj(A) பெற இணைக்காரணி அணியைக் கட்டாயம் நிரை நிரல் மாற்றுக; (−1)ⁱ⁺ʲ குறியை மறவாதீர்.'
      ),
      workshop: 0
    },
    {
      title: b('Can an inverse undo a stretch?', 'நீட்சியை நேர்மாறு மீட்டெடுக்குமா?'),
      subtitle: b('Determinant, area scaling and invertibility', 'அணிக்கோவை, பரப்பு மாற்றம், நேர்மாறு'),
      meaning: b(
        'Matrix A stretches the vertical coordinate by h. Its inverse A⁻¹ exists only when every output point can be traced back uniquely.',
        'அணி A செங்குத்து ஆயத்தை h மடங்கு ஆக்குகிறது. ஒவ்வொரு வெளியீட்டுப் புள்ளியையும் தனித்து மீட்க முடிந்தால் மட்டுமே A⁻¹ இருக்கும்.'
      ),
      why: b(
        'When |A| is nonzero, apply adj(A) to the output and divide the result by |A|. Here the inverse leaves the horizontal coordinate fixed and divides the vertical coordinate by h. When h = 0, different inputs can land at the same point on the horizontal axis.',
        '|A| பூச்சியமல்ல எனில் வெளியீட்டை adj(A)-ஆல் பெருக்கி, கிடைத்ததை |A|-ஆல் வகுக்கவும். இங்கு நேர்மாறு கிடைமட்ட ஆயத்தை மாற்றாமல் செங்குத்து ஆயத்தை h-ஆல் வகுக்கிறது. h = 0 எனில் வெவ்வேறு உள்ளீடுகளுக்குக் கிடைமட்ட அச்சில் ஒரே புள்ளி கிடைக்கலாம்.'
      ),
      rule: 'A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}(A), \\qquad |A| \\neq 0',
      prompt: b('Choose the vertical scale factor h', 'செங்குத்து அளவுக் காரணி h ஐத் தேர்ந்தெடுக்க'),
      choices: [
        { tex: 'h = 0', label: 'h = 0' },
        { tex: 'h = 1', label: 'h = 1' },
        { tex: 'h = 2', label: 'h = 2' }
      ],
      calc: i => ({
        math: [
          'A = ' + mat([[1, 0], [0, i]]) + ',\\qquad A' + mat([[3], [2]]) + ' = ' + mat([[3], [2 * i]]),
          i ? 'A^{-1} = ' + mat([[1, 0], [0, i === 2 ? '\\dfrac{1}{2}' : 1]]) : '\\det(A) = 0 \\implies A^{-1} \\text{ does not exist}'
        ],
        note: i === 0
          ? b(
              'At h = 0, every point (3, y) lands on (3, 0). Because y is erased, no inverse matrix can recover it.',
              'h = 0 எனில் (3, y) அனைத்தும் (3, 0) ஆக மாறும். y மதிப்பு அழிவதால் நேர்மாறு அணியால் அதை மீட்க இயலாது.'
            )
          : i === 1
            ? b(
                'At h = 1, A is the identity matrix I₂, so every point stays fixed and A⁻¹ = I₂.',
                'h = 1 எனில் A அலகு அணி I₂ ஆகும்; புள்ளிகள் மாறாது, A⁻¹ = I₂.'
              )
            : b(
                'At h = 2, vertical distances double, so A⁻¹ halves the vertical coordinate back to its original value.',
                'h = 2 எனில் செங்குத்துத் தொலைவு இருமடங்காகும்; A⁻¹ அதனைப் பாதியாக்கித் தொடக்க நிலைக்கு மீட்கிறது.'
              )
      }),
      remember: b(
        'Check |A| ≠ 0 first: a singular matrix (|A| = 0) never has an inverse.',
        'முதலில் |A| ≠ 0 என்பதைச் சரிபார்க்க; பூச்சியக் கோவை அணிக்கு (|A| = 0) நேர்மாறு இல்லை.'
      ),
      workshop: 1
    },
    {
      title: b('Order of multiplication', 'அணிப் பெருக்கலின் வரிசை'),
      subtitle: b('Why AB and BA differ', 'AB மற்றும் BA ஏன் வேறுபடுகின்றன'),
      meaning: b(
        'Multiplying two matrices pairs each row of the left matrix with each column of the right matrix, so swapping the factors changes the pairings.',
        'இடது அணியின் நிரையையும் வலது அணியின் நிரலையும் பெருக்கி அணிப் பெருக்கல் செய்யப்படுகிறது; வரிசையை மாற்றினால் இணையும் உறுப்புகள் மாறும்.'
      ),
      why: b(
        'The example uses a horizontal shear and a vertical shear. Applying them in opposite orders can give different results. The inverse rule applies to square, invertible A and B of the same order.',
        'இங்கு கிடைமட்டச் சாய்ப்பு, செங்குத்துச் சாய்ப்பு ஆகியவை எடுத்துக்காட்டுகள். அவற்றின் வரிசையை மாற்றினால் வெவ்வேறு முடிவுகள் கிடைக்கலாம். ஒரே வரிசையுள்ள நேர்மாறுடைய சதுர அணிகள் A, B-க்கு நேர்மாறு விதி பொருந்தும்.'
      ),
      rule: '\\begin{aligned}AB &\\neq BA\\;(\\text{in general})\\\\(AB)^{-1} &= B^{-1}A^{-1}\\end{aligned}',
      prompt: b('Compare both multiplication orders', 'இரு பெருக்கல் வரிசைகளையும் ஒப்பிடுக'),
      choices: [
        { tex: 'AB', label: 'AB' },
        { tex: 'BA', label: 'BA' }
      ],
      calc: i => {
        const a = [[1, 1], [0, 1]], bMat = [[1, 0], [1, 1]];
        return {
          math: [
            'A = ' + mat(a) + ',\\qquad B = ' + mat(bMat),
            (i ? 'BA = ' : 'AB = ') + square(i ? M.product(bMat, a) : M.product(a, bMat))
          ],
          note: i
            ? b(
                'In BA, row 2 of B pairs with column 2 of A to put 2 in the bottom-right entry — different from AB.',
                'BA இல் B இன் 2 ஆம் நிரை A இன் 2 ஆம் நிரலுடன் பெருக்கப்பட்டு கீழ்-வலது உறுப்பு 2 ஆகிறது — இது AB யிலிருந்து வேறுபடுகிறது.'
              )
            : b(
                'In AB, row 1 of A pairs with column 1 of B to put 2 in the top-left entry.',
                'AB இல் A இன் 1 ஆம் நிரை B இன் 1 ஆம் நிரலுடன் பெருக்கப்பட்டு மேல்-இடது உறுப்பு 2 ஆகிறது.'
              )
        };
      },
      remember: b(
        'The transpose of a product reverses the factor order. The product inverse also reverses the order when the two factors are invertible.',
        'பெருக்கலின் நிரை நிரல் மாற்றில் காரணிகளின் வரிசை மாறும். இரு காரணிகளுக்கும் நேர்மாறு இருந்தால் பெருக்கலின் நேர்மாற்றிலும் வரிசை மாறும்.'
      ),
      workshop: 2
    },
    {
      title: b('Turn a point or its axes', 'புள்ளியைச் சுழற்றுவதா, அச்சுகளைச் சுழற்றுவதா?'),
      subtitle: b('Active vs passive 90° rotation signs', 'புள்ளி சுழற்சி மற்றும் அச்சு சுழற்சிக் குறிகள்'),
      meaning: b(
        'Keeping the axes fixed while rotating P = (2, 0) counterclockwise by 90° gives (0, 2); keeping P fixed while rotating the axes by 90° gives (0, −2).',
        'அச்சுகளை நிலையாக வைத்து P = (2, 0)-ஐ எதிர்க்கடிகாரத் திசையில் 90° சுழற்றினால் (0, 2) கிடைக்கும். புள்ளியை நிலையாக வைத்து அச்சுகளை அதே திசையில் 90° சுழற்றினால் புதிய ஆயம் (0, −2).'
      ),
      why: b(
        'Rotating the coordinate frame is equivalent to rotating the point in the opposite direction: R(−θ) = R(θ)⁻¹ = R(θ)ᵀ.',
        'ஆய அச்சுகளைச் சுழற்றுவது புள்ளியை எதிர்த் திசையில் சுழற்றுவதற்குச் சமம்: R(−θ) = R(θ)⁻¹ = R(θ)ᵀ.'
      ),
      rule: '\\begin{aligned}R(\\theta) &= \\begin{bmatrix}\\cos\\theta & -\\sin\\theta\\\\\\sin\\theta & \\cos\\theta\\end{bmatrix}\\\\R(-\\theta) &= R(\\theta)^T\\end{aligned}',
      prompt: b('Choose what rotates by 90° counterclockwise', 'எதிர்க்கடிகாரத் திசையில் 90° எதைச் சுழற்ற வேண்டும்?'),
      choices: [
        b('Turn point', 'புள்ளியைச் சுழற்று'),
        b('Turn axes', 'அச்சுகளைச் சுழற்று')
      ],
      calc: i => ({
        math: [
          'P = (2, 0), \\qquad ' + (i ? 'R(-90^\\circ) = ' + mat([[0, 1], [-1, 0]]) : 'R(90^\\circ) = ' + mat([[0, -1], [1, 0]])),
          (i ? 'R(-90^\\circ)' : 'R(90^\\circ)') + mat([[2], [0]]) + ' = ' + mat([[0], [i ? -2 : 2]])
        ],
        note: i
          ? b(
              'The new X-axis turns up toward the old +y direction, so fixed point (2, 0) now sits on the negative new Y-axis at (0, −2).',
              'புதிய X அச்சு மேல்நோக்கித் திரும்புவதால் நிலையான (2, 0) புள்ளி புதிய Y அச்சின் எதிர்த்திசையில் (0, −2) இல் அமையும்.'
            )
          : b(
              'The axes remain still while P swings 90° counterclockwise onto the positive y-axis at (0, 2).',
              'அச்சுகள் மாறாமல் இருக்க, புள்ளி P 90° சுழன்று நேர் y அச்சில் (0, 2) என்ற இடத்தை அடைகிறது.'
            )
      }),
      remember: b(
        'Point rotates → use R(θ). Axes rotate → use the transpose R(−θ) = R(θ)ᵀ.',
        'புள்ளி சுழன்றால் R(θ); அச்சுகள் சுழன்றால் அதன் நிரை நிரல் மாற்று R(−θ) = R(θ)ᵀ பயன்படுத்துக.'
      ),
      workshop: 3
    },
    {
      title: b('Encode and recover two letters', 'இரு எழுத்துகளைக் குறியாக்கி மீட்டல்'),
      subtitle: b('Matrix cryptography with K and K⁻¹', 'K மற்றும் K⁻¹ கொண்ட அணிக் குறியாக்கம்'),
      meaning: b(
        'Map A = 1, …, Z = 26 and write each letter pair as a row matrix P. Multiply on the right by K to encode and by K⁻¹ to decode.',
        'A = 1, …, Z = 26 என அமைத்து ஒவ்வொரு எழுத்துச் சோடியையும் நிரை அணி P ஆக எழுதுக. வலப்புறம் K ஆல் பெருக்கிக் குறியாக்கி, K⁻¹ ஆல் மீட்க.'
      ),
      why: b(
        'Associativity groups K and K⁻¹ together: (PK)K⁻¹ = P(KK⁻¹) = PI = P, guaranteeing exact letter recovery whenever |K| ≠ 0.',
        'சேர்ப்புப் பண்பால் (PK)K⁻¹ = P(KK⁻¹) = PI = P கிடைக்கிறது; |K| ≠ 0 எனில் தொடக்க எழுத்துகள் துல்லியமாக மீளும்.'
      ),
      rule: '\\begin{aligned}C &= PK\\\\CK^{-1} &= P(KK^{-1}) = P\\end{aligned}',
      prompt: b('Select a letter pair to encode and decode', 'குறியாக்கி மீட்க எழுத்துச் சோடியைத் தேர்ந்தெடுக்க'),
      choices: [
        { label: 'HI' },
        { label: 'ME' },
        { label: 'GO' }
      ],
      calc: i => {
        const pairs = [
          { letters: 'HI', p: [[8, 9]] },
          { letters: 'ME', p: [[13, 5]] },
          { letters: 'GO', p: [[7, 15]] }
        ];
        const { letters, p } = pairs[i];
        const k = [[1, 1], [0, 1]], inv = M.inverse(k), v = M.product(p, k), dec = M.product(v, inv);
        return {
          cipher: {
            letters,
            plain: mat(p),
            coded: square(v),
            decoded: square(dec),
            key: mat(k),
            inv: square(inv)
          },
          math: [
            'K = ' + mat(k) + ',\\qquad K^{-1} = ' + square(inv),
            '\\begin{aligned}PK &= ' + mat(p) + mat(k) + ' = ' + square(v) + '\\\\(PK)K^{-1} &= ' + square(v) + square(inv) + ' = ' + square(dec) + '\\end{aligned}'
          ],
          note: b(
            'Row ' + letters + ' = [' + p[0].join(', ') + '] turns into [' + v[0].map(M.fmt).join(', ') + '] when multiplied by K, then K⁻¹ subtracts the first number back out to restore ' + letters + '.',
            letters + ' = [' + p[0].join(', ') + '] நிரை K ஆல் [' + v[0].map(M.fmt).join(', ') + '] ஆக மாறி, K⁻¹ ஆல் பெருக்கியவுடன் மீண்டும் ' + letters + ' ஆக மீள்கிறது.'
          )
        };
      },
      remember: b(
        'Row messages multiply on the right (PK). The decoding key is always the inverse matrix K⁻¹.',
        'நிரைச் செய்திகளை வலப்புறம் (PK) பெருக்குக. செய்தியை மீட்க எப்போதும் நேர்மாறு அணி K⁻¹ பயன்படும்.'
      ),
      workshop: 4
    },
    {
      title: b('Elementary row operations', 'தொடக்கநிலை நிரைச் செயலிகள்'),
      subtitle: b('Swap, scale and combine rows reversibly', 'நிரை இடமாற்றம், பெருக்கல், கூட்டல்'),
      meaning: b(
        'Three legal row moves reshape a matrix without losing information: swap two rows, multiply a row by a nonzero number, or add a multiple of another row.',
        'தகவல் மாறாமல் அணியை எளிமையாக்க மூன்று செயலிகள் உள்ளன: இரு நிரைகளை இடமாற்றுதல், பூச்சியமற்ற எண்ணால் பெருக்குதல், மற்றொரு நிரையின் மடங்கைக் கூட்டுதல்.'
      ),
      why: b(
        'Each operation is reversible and preserves matrix rank. For a system, apply it to the entire augmented row, including the constant, to preserve the solution set.',
        'ஒவ்வொரு நிரைச் செயலையும் திருப்பிச் செய்யலாம். எனவே அணியின் தரம் மாறாது. சமன்பாட்டுத் தொகுப்பின் தீர்வுக் கணம் மாறாமல் இருக்க மாறிலி உட்பட முழு விரிவுபடுத்தப்பட்ட நிரைக்கும் செயலைப் பயன்படுத்துக.'
      ),
      rule: '\\begin{aligned}&R_i \\leftrightarrow R_j\\;(i\\ne j)\\\\&R_i \\rightarrow kR_i\\;(k\\ne 0)\\\\&R_i \\rightarrow R_i + kR_j\\;(i\\ne j,\\;k\\ne0)\\end{aligned}',
      prompt: b('Choose an elementary row operation', 'ஒரு தொடக்கநிலை நிரைச் செயலைத் தேர்ந்தெடுக்க'),
      choices: [
        { tex: 'R_1 \\leftrightarrow R_2', label: 'R₁ ↔ R₂' },
        { tex: 'R_1 \\rightarrow 2R_1', label: 'R₁ → 2R₁' },
        { tex: 'R_2 \\rightarrow R_2 - R_1', label: 'R₂ → R₂ − R₁' }
      ],
      calc: i => {
        const ops = [
          { kind: 'swap', target: 0, source: 1 },
          { kind: 'scale', target: 0, k: 2 },
          { kind: 'add', target: 1, source: 0, k: -1 }
        ];
        const opTex = ['R_1 \\leftrightarrow R_2', 'R_1 \\rightarrow 2R_1', 'R_2 \\rightarrow R_2 - R_1'][i];
        const notes = [
          b('Row 1 and Row 2 trade places cleanly; repeating the same swap restores A.', 'நிரை 1 மற்றும் நிரை 2 இடமாறுகின்றன; அதே இடமாற்றத்தை மீண்டும் செய்தால் A திரும்பக் கிடைக்கும்.'),
          b('Every entry in Row 1 doubles (2, 1 → 4, 2); dividing Row 1 by 2 reverses it.', 'நிரை 1 இன் ஒவ்வோர் உறுப்பும் இருமடங்காகிறது (2, 1 → 4, 2); 2 ஆல் வகுத்தால் முந்தைய நிலை மீளும்.'),
          b('Row 1 is subtracted from Row 2 (3−2, 4−1 → 1, 3) while Row 1 stays untouched.', 'நிரை 2 இலிருந்து நிரை 1 கழிக்கப்பட்டு (1, 3) ஆகிறது; நிரை 1 மாறாமல் உள்ளது.')
        ];
        return {
          math: [
            'A = ' + mat(base) + ' \\xrightarrow{' + opTex + '} ' + square(M.row(base, ops[i]))
          ],
          note: notes[i]
        };
      },
      remember: b(
        'Never multiply a row by 0 — that destroys an equation and is NOT an elementary row operation.',
        'ஒரு நிரையை ஒருபோதும் 0 ஆல் பெருக்காதீர் — அது சமன்பாட்டை அழிப்பதால் செல்லத்தக்க நிரைச் செயலியாகாது.'
      ),
      workshop: 5
    },
    {
      title: b('Count independent rows', 'சார்பற்ற நிரைகளை எண்ணுதல்'),
      subtitle: b('Pivots in echelon form give rank ρ(A)', 'படி வடிவ முதன்மை உறுப்புகளால் தரம் ρ(A)'),
      meaning: b(
        'Reduce A to row-echelon form. Each nonzero row contributes one pivot (its first nonzero entry), and the pivot count is the rank ρ(A).',
        'அணி A ஐ நிரை-படி வடிவிற்குச் சுருக்குக. ஒவ்வொரு பூச்சியமற்ற நிரையின் முதல் பூச்சியமற்ற உறுப்பே முதன்மை உறுப்பு; அவற்றின் எண்ணிக்கை தரம் ρ(A).'
      ),
      why: b(
        'If the rows are dependent, the echelon form has fewer pivots than rows. The choice of row operations determines which row positions are eliminated.',
        'நிரைகள் சார்புடையவை எனில், படி வடிவில் முதன்மை உறுப்புகளின் எண்ணிக்கை நிரைகளின் எண்ணிக்கையைவிடக் குறையும். எந்த நிரை இடம் நீங்கும் என்பது தேர்ந்தெடுத்த நிரைச் செயலிகளைப் பொறுத்தது.'
      ),
      rule: '\\rho(A) = \\text{number of nonzero rows in row-echelon form}',
      prompt: b('Change the bottom-right entry k', 'கீழ்-வலது உறுப்பு k ஐ மாற்றிப் பார்க்க'),
      choices: [
        { tex: 'k = 2', label: 'k = 2' },
        { tex: 'k = 3', label: 'k = 3' }
      ],
      calc: i => {
        const a = [[1, 2], [1, i + 2]];
        return {
          math: [
            'A = ' + mat(a) + ' \\xrightarrow{R_2 \\leftarrow R_2 - R_1} ' + mat([[1, 2], [0, i]]),
            '\\rho(A) = ' + M.rank(a)
          ],
          note: i === 0
            ? b(
                'When k = 2, Row 2 equals Row 1, so elimination produces [0, 0]. Only 1 pivot survives, giving ρ(A) = 1.',
                'k = 2 எனில் நிரை 2 உம் நிரை 1 உம் சமம்; நீக்கலுக்குப் பின் [0, 0] வருவதால் 1 முதன்மை உறுப்பு மட்டும் எஞ்சி ρ(A) = 1 ஆகிறது.'
              )
            : b(
                'When k = 3, Row 2 is not a multiple of Row 1, so a second pivot 1 survives and ρ(A) = 2.',
                'k = 3 எனில் நிரை 2 சார்பற்றது; இரண்டாம் முதன்மை உறுப்பு 1 எஞ்சுவதால் ρ(A) = 2 ஆகிறது.'
              )
        };
      },
      remember: b(
        'Do not count nonzero rows in the starting matrix — always reduce to echelon form first.',
        'தொடக்க அணியின் பூச்சியமற்ற நிரைகளை மட்டும் எண்ணாதீர் — முதலில் படி வடிவிற்குச் சுருக்கி முதன்மை உறுப்புகளை எண்ணுக.'
      ),
      workshop: 6
    },
    {
      title: b('One, none or infinitely many?', 'ஒரு தீர்வா, தீர்வில்லையா, எண்ணற்ற தீர்வுகளா?'),
      subtitle: b('Rouché–Capelli rank test for linear systems', 'நேரிய சமன்பாடுகளுக்கு ரூஷே–கபெல்லி தரம் சோதனை'),
      meaning: b(
        'Compare the coefficient rank ρ(A) with the augmented rank ρ([A | B]) to classify every linear system immediately.',
        'குணக அணியின் தரம் ρ(A) மற்றும் விரிவுபடுத்தப்பட்ட அணியின் தரம் ρ([A | B]) ஆகியவற்றை ஒப்பிட்டு தீர்வின் வகையை அறியலாம்.'
      ),
      why: b(
        'If ρ(A) < ρ([A | B]), reduction yields 0 = c with c ≠ 0. If both ranks match, n − ρ(A) variables remain free.',
        'ρ(A) < ρ([A | B]) எனில் சுருக்கலுக்குப் பின் c ≠ 0 உடன் 0 = c என்ற முரண்பாடு கிடைக்கும். இரு தரங்களும் சமம் எனில் n − ρ(A) மாறிகள் கட்டற்றவையாக அமையும்.'
      ),
      rule: '\\begin{aligned}\\rho(A) = \\rho([A \\mid B]) &= n \\Rightarrow \\text{unique}\\\\\\rho(A) = \\rho([A \\mid B]) &< n \\Rightarrow \\text{infinite}\\\\\\rho(A)&<\\rho([A\\mid B])\\Rightarrow\\text{no solution}\\end{aligned}',
      prompt: b('Compare the three line configurations', 'மூன்று கோட்டு அமைப்புகளையும் ஒப்பிடுக'),
      choices: [
        b('Intersect', 'வெட்டும் கோடுகள்'),
        b('Coincide', 'ஒன்றும் கோடுகள்'),
        b('Parallel', 'இணைக் கோடுகள்')
      ],
      calc: i => {
        const a = [[1, 1], [1, i ? 1 : -1]], v = [[3], [i === 2 ? 4 : i === 1 ? 3 : 1]], s = M.solve(a, v);
        const notes = [
          b('Both ranks equal n = 2, so the two lines meet at one unique point (2, 1).', 'இரு தரங்களும் n = 2 என்பதால் இரு கோடுகளும் (2, 1) என்ற ஒரே புள்ளியில் சந்திக்கின்றன.'),
          b('Both ranks equal 1 < 2: one equation repeats the other, leaving 1 free parameter t and infinitely many solutions.', 'இரு தரங்களும் 1 < 2: இரு சமன்பாடுகளும் ஒரே கோட்டைக் குறிப்பதால் 1 கட்டற்ற அளபுரு t உடன் எண்ணற்ற தீர்வுகள் உள்ளன.'),
          b('ρ(A) = 1 ≠ 2 = ρ([A | B]): subtracting gives 0 = 1, so parallel lines have no common point.', 'ρ(A) = 1 ≠ 2 = ρ([A | B]): கழித்தால் 0 = 1 என்ற முரண்பாடு வருவதால் இணைக் கோடுகளுக்குத் தீர்வு இல்லை.')
        ];
        return {
          math: [
            'x + y = 3, \\qquad ' + (i ? 'x + y = ' : 'x - y = ') + v[1][0],
            '\\rho(A) = ' + s.rankA + ', \\qquad \\rho([A \\mid B]) = ' + s.rankAug,
            ['(x, y) = (2, 1)', '(x, y) = (3 - t, t), \\; t \\in \\mathbb{R}', '0 = 1 \\; (\\text{no solution})'][i]
          ],
          note: notes[i]
        };
      },
      remember: b(
        'Equal ranks mean consistent (solution exists); unequal ranks always mean inconsistent (no solution).',
        'தரங்கள் சமம் எனில் ஒருங்கமைவு உண்டு (தீர்வு உண்டு); தரங்கள் சமமல்ல எனில் ஒருங்கமைவு இல்லை (தீர்வு இல்லை).'
      ),
      workshop: 7
    },
    {
      title: b('When a parameter changes the rank', 'அளபுரு மாறும்போது தரம்'),
      subtitle: b('Critical values of λ and μ in echelon form', 'படி வடிவில் λ, μ மதிப்புகளின் தாக்கம்'),
      meaning: b(
        'In Exercise 1.6 Q3 the first two nonzero rows give two independent pivots. The last row (λ − 5)z = μ − 9 determines whether the system gains a third pivot or has a contradiction.',
        'பயிற்சி 1.6 வினா 3-இல் முதல் இரு பூச்சியமற்ற நிரைகள் இரு சார்பற்ற முதன்மை உறுப்புகளைத் தருகின்றன. இறுதி நிரை (λ − 5)z = μ − 9 மூன்றாம் முதன்மை உறுப்பு கிடைக்குமா, முரண்பாடு தோன்றுமா என்பதைத் தீர்மானிக்கிறது.'
      ),
      why: b(
        'Whenever λ − 5 ≠ 0 you can divide to get a unique z. Only at the critical value λ = 5 does μ decide between infinitely many solutions and none.',
        'λ − 5 ≠ 0 எனில் வகுத்து ஒரே z மதிப்பைப் பெறலாம். λ = 5 என்ற முக்கிய மதிப்பில் மட்டுமே μ தீர்வு எண்ணற்றதா அல்லது இல்லையா என்பதைத் தீர்மானிக்கும்.'
      ),
      rule: '(\\lambda - 5)z = \\mu - 9',
      prompt: b('Test critical values of λ and μ', 'λ மற்றும் μ மதிப்புகளை மாற்றிச் சோதிக்க'),
      choices: [
        { tex: '\\lambda=4,\\;\\mu=9', label: 'λ=4, μ=9' },
        { tex: '\\lambda=5,\\;\\mu=9', label: 'λ=5, μ=9' },
        { tex: '\\lambda=5,\\;\\mu=8', label: 'λ=5, μ=8' }
      ],
      calc: i => {
        const l = [4, 5, 5][i], u = [9, 9, 8][i];
        const notes = [
          b('Since λ ≠ 5, the coefficient of z is −1 ≠ 0: both ranks equal 3, giving a unique solution.', 'λ ≠ 5 என்பதால் z இன் குணகம் −1 ≠ 0; இரு தரங்களும் 3 ஆகி ஒரே தீர்வு கிடைக்கும்.'),
          b('At λ = 5 and μ = 9, the last row becomes 0z = 0: both ranks drop to 2 < 3, leaving z = t free.', 'λ = 5, μ = 9 எனில் இறுதி நிரை 0z = 0 ஆகி இரு தரங்களும் 2 < 3 ஆகும்; z = t கட்டற்ற மாறியாகும்.'),
          b('At λ = 5 and μ = 8, the last row says 0 = −1: ρ(A) = 2 ≠ 3 = ρ([A | B]), so the system is inconsistent.', 'λ = 5, μ = 8 எனில் இறுதி நிரை 0 = −1 என்கிறது; ρ(A) = 2 ≠ 3 = ρ([A | B]) என்பதால் தீர்வு இல்லை.')
        ];
        return {
          math: [
            '(\\lambda - 5)z = \\mu - 9 \\implies ' + (l - 5) + 'z = ' + (u - 9),
            '\\rho(A) = ' + [3, 2, 2][i] + ', \\qquad \\rho([A \\mid B]) = ' + [3, 2, 3][i],
            ['z = 0 \\; (\\text{unique})', 'z = t, \\quad t \\in \\mathbb{R}', '0 = -1 \\; (\\text{inconsistent})'][i]
          ],
          note: notes[i]
        };
      },
      remember: b(
        'Count the earlier pivots before classifying the last row. If its coefficients are all zero, the right-hand side determines whether it adds a contradiction.',
        'இறுதி நிரையை ஆராய்வதற்கு முன் முந்தைய முதன்மை உறுப்புகளை எண்ணுக. இறுதி நிரையின் குணகங்கள் அனைத்தும் பூச்சியமெனில், அதன் வலப்பக்கம் முரண்பாடு உள்ளதா என்பதைத் தீர்மானிக்கிறது.'
      ),
      workshop: 8
    },
    {
      title: b('Read matrix notation', 'அணிக் குறியீடுகளைப் படித்தல்'),
      subtitle: b('Symbol decoder on a concrete 2 × 2 matrix', '2 × 2 அணியில் குறியீடுகளின் பொருள்'),
      meaning: b(
        'Matrix symbols compress entire operations into short notation. Inspecting each symbol on the same matrix A makes their differences unmistakable.',
        'அணிக் குறியீடுகள் முழுச் செயல்முறைகளையும் சுருக்கமாகக் காட்டுகின்றன. ஒரே அணி A இல் ஒவ்வொரு குறியீட்டையும் ஒப்பிட்டுப் பார்த்தால் வேறுபாடு தெளிவாகும்.'
      ),
      why: b(
        'Confusing |A| (a single number) with adj(A) or A⁻¹ (matrices) is the most common exam error; checking dimensions and outputs prevents it.',
        '|A| (ஒற்றை எண்) மற்றும் adj(A), A⁻¹ (அணிகள்) ஆகியவற்றைக் குழப்புவதைத் தவிர்க்க ஒவ்வொன்றின் வடிவத்தையும் ஒப்பிடுவது உதவும்.'
      ),
      rule: '\\begin{aligned}&A^T, \\quad |A|, \\quad \\operatorname{adj} A\\\\&I_2, \\quad A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj} A\\\\&\\quad |A|\\ne0\\end{aligned}',
      prompt: b('Tap any matrix symbol', 'ஏதேனும் ஒரு அணிக் குறியீட்டைத் தேர்ந்தெடுக்க'),
      choices: [
        { tex: 'A^T', label: 'Aᵀ' },
        { tex: '|A|', label: '|A|' },
        { tex: '\\operatorname{adj} A', label: 'adj A' },
        { tex: 'A^{-1}', label: 'A⁻¹' },
        { tex: 'I_2', label: 'I₂' },
        { tex: 'AX=0', label: 'AX = 0' }
      ],
      calc: i => {
        const notes = [
          b('Transpose swaps rows into columns: row 1 [2, 1] becomes column 1.', 'நிரை நிரல் மாற்று நிரைகளை நிரல்களாக்கும்: முதல் நிரை [2, 1] முதல் நிரலாகிறது.'),
          b('Determinant produces one scalar number: 2(4) − 1(3) = 5.', 'அணிக்கோவை ஒற்றை எண்ணைத் தரும்: 2(4) − 1(3) = 5.'),
          b('Adjoint is the transpose of the cofactor matrix; for 2 × 2, swap the main diagonal and negate the off-diagonal.', 'சேர்ப்பு அணி என்பது இணைக்காரணி அணியின் நிரை நிரல் மாற்று; 2 × 2 அணிக்கு முதன்மை மூலைவிட்டத்தை இடமாற்றி மற்றவற்றின் குறியை மாற்றுக.'),
          b('Inverse multiplies adj(A) by 1/|A| = 1/5 so that AA⁻¹ = I₂.', 'நேர்மாறு அணி adj(A) ஐ 1/|A| = 1/5 ஆல் பெருக்குகிறது; இதனால் AA⁻¹ = I₂ கிடைக்கும்.'),
          b('Identity matrix I₂ has 1s on the main diagonal and 0s elsewhere; multiplying by I₂ changes nothing.', 'அலகு அணி I₂ இல் முதன்மை மூலைவிட்டம் 1 ஆகவும் மற்றவை 0 ஆகவும் இருக்கும்; இதனால் பெருக்கினால் அணி மாறாது.'),
          b('Homogeneous system AX = 0: because |A| = 5 ≠ 0, the only solution is the trivial solution X = 0.', 'சமப்படித்தான தொகுப்பு AX = 0: |A| = 5 ≠ 0 என்பதால் X = 0 என்ற வெளிப்படைத் தீர்வு மட்டுமே உண்டு.')
        ];
        return {
          math: [
            'A = ' + mat(base),
            [
              'A^T = ' + square(M.transpose(base)),
              '|A| = 2(4) - 1(3) = 5',
              '\\operatorname{adj} A = ' + square(M.adjoint(base)),
              'A^{-1} = \\dfrac{1}{5}' + square(M.adjoint(base)),
              'I_2 = ' + mat([[1, 0], [0, 1]]),
              'AX = 0 \\; (|A| \\neq 0) \\implies X = ' + mat([[0], [0]])
            ][i]
          ],
          note: notes[i]
        };
      },
      remember: b(
        '|A| is always a single number; Aᵀ, adj(A), A⁻¹ and I₂ are matrices of the same order as A.',
        '|A| எப்போதும் ஓர் எண்; Aᵀ, adj(A), A⁻¹ மற்றும் I₂ ஆகியவை A இன் அதே வரிசையுள்ள அணிகள்.'
      ),
      workshop: null
    }
  ];
})();
