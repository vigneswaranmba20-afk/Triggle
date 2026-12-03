"""Theory of Equations, Exercise 3.1, from the paired 2025 source record."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch3-ex3-1-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1', [
            b('Let the original side length be «x>0». Subtract the cube volume from the cuboid volume.',
              'முதலிலிருந்த பக்க நீளம் «x>0» என்க. கனச் செவ்வகத்தின் கொள்ளளவிலிருந்து கனச் சதுரத்தின் கொள்ளளவைக் கழிக்கவும்.',
              r'(x+1)(x+2)(x+3)-x^3=52'),
            b('Expand and factor. The negative root cannot be a length.',
              'விரித்துக் காரணிப்படுத்துக. எதிர்மறை மூலம் ஒரு நீளமாக இருக்க முடியாது.',
              r'\begin{aligned} &6x^2+11x-46 \\ &=(x-2)(6x+23)=0 \end{aligned}'),
        ], [
            b('The box starts with three equal dimensions. After the changes, its dimensions are «x+1», «x+2» and «x+3». Volume is length times breadth times height.',
              'முதலில் பெட்டியின் மூன்று பரிமாணங்களும் சமம். நீட்டித்த பிறகு அவை «x+1», «x+2», «x+3». நீளம், அகலம், உயரம் ஆகியவற்றைப் பெருக்கினால் கொள்ளளவு கிடைக்கும்.'),
            b('The new dimensions are 3, 4 and 5 units. The new volume is 60 and the original volume is 8, so the increase is 52 cubic units.',
              'புதிய பரிமாணங்கள் 3, 4, 5 அலகுகள். புதிய கொள்ளளவு 60 கன அலகுகள். பழைய கொள்ளளவு 8 கன அலகுகள். எனவே அதிகரிப்பு 52 கன அலகுகள்.'),
        ], b('The cuboid has volume 60 cubic units.', 'கனச் செவ்வகத்தின் கொள்ளளவு 60 கன அலகுகள்.', r'3\cdot4\cdot5=60')),

        q('2-i', [
            b('Write one factor for each root and expand.', 'ஒவ்வொரு மூலத்திற்கும் ஒரு காரணியை எழுதி விரிக்கவும்.',
              r'(x-1)(x-2)(x-3)=0', r'x^3-6x^2+11x-6=0'),
        ], [
            b('If «r» is a root, then «x-r» vanishes at «x=r». Multiplying the three factors makes the product zero at each required value.',
              '«r» ஒரு மூலம் எனில், «x=r» ஆகும்போது «x-r» பூச்சியமாகும். மூன்று காரணிகளையும் பெருக்கினால் கொடுக்கப்பட்ட ஒவ்வொரு மூலத்திலும் பெருக்கற்பலன் பூச்சியமாகும்.'),
            b('First multiply the factors for 1 and 2. Then multiply by the factor for 3.',
              'முதலில் 1, 2 ஆகிய மூலங்களுக்கான காரணிகளைப் பெருக்கவும். பின்னர் 3-க்கான காரணியால் பெருக்கவும்.',
              r'(x^2-3x+2)(x-3)=0'),
        ], b('One such equation is', 'தேவையான ஒரு சமன்பாடு', r'x^3-6x^2+11x-6=0')),

        q('2-ii', [
            b('The root 1 occurs twice. Include its factor twice.', '1 என்ற மூலம் இருமுறை வருகிறது. அதற்கான காரணியை இருமுறை எழுதுக.',
              r'(x-1)^2(x+2)=0', r'x^3-3x+2=0'),
        ], [
            b('Subtracting the root −2 gives the factor «x+2». Squaring «x-1» keeps the multiplicity of the root 1.',
              '−2 என்ற மூலத்தைக் கழித்தால் «x+2» கிடைக்கும். «x-1»-ஐ வர்க்கப்படுத்துவதால் 1 இரட்டை மூலமாகிறது.'),
            b('Multiply the expanded square by «x+2». The two terms of degree two cancel.',
              'விரிக்கப்பட்ட வர்க்கத்தை «x+2»-ஆல் பெருக்கவும். இரண்டாம் படியிலுள்ள இரு உறுப்புகள் ஒன்றையொன்று நீக்குகின்றன.',
              r'(x^2-2x+1)(x+2)=0'),
        ], b('One such equation is', 'தேவையான ஒரு சமன்பாடு', r'x^3-3x+2=0')),

        q('2-iii', [
            b('Use «2x-1» for the fractional root. Multiply the factors.',
              'பின்ன மூலத்திற்கு «2x-1» என்ற காரணியைப் பயன்படுத்துக. காரணிகளைப் பெருக்கவும்.',
              r'(x-2)(2x-1)(x-1)=0', r'2x^3-7x^2+7x-2=0'),
        ], [
            b(r'The factor «x-\dfrac12» and twice that factor have the same zero. Doubling clears the denominator without changing any root.',
              r'«x-\dfrac12» என்ற காரணிக்கும் அதன் இருமடங்குக்கும் ஒரே மூலம். இருமடங்காக்கினால் மூலங்கள் மாறாமல் பகுதி நீங்குகிறது.'),
            b('Multiply the first and last factors to get «x^2-3x+2». Then distribute «2x-1». Each original root still makes its own factor zero.',
              'முதல் மற்றும் கடைசிக் காரணிகளைப் பெருக்க «x^2-3x+2» கிடைக்கும். பின்னர் அதன் ஒவ்வொரு உறுப்பையும் «2x-1»-ஆல் பெருக்குக. கொடுத்த ஒவ்வொரு மூலமும் தனக்குரிய காரணியைப் பூச்சியமாக்கும்.'),
        ], b('One such equation is', 'தேவையான ஒரு சமன்பாடு', r'2x^3-7x^2+7x-2=0')),

        q('3-i', [
            b(r'A new root «x» is twice an old root, so substitute «\dfrac{x}{2}» into the original equation.',
              r'புதிய மூலம் «x» பழைய மூலத்தின் இருமடங்கு. எனவே பழைய சமன்பாட்டில் «\dfrac{x}{2}»-ஐப் பிரதியிடுக.',
              r'\left(\dfrac{x}{2}\right)^3+2\left(\dfrac{x}{2}\right)^2+3\left(\dfrac{x}{2}\right)+4=0'),
            b('Multiply by 8.', '8-ஆல் பெருக்குக.', r'x^3+4x^2+12x+32=0'),
        ], [
            b(r'Call the original polynomial «P». If «P(\alpha)=0», then substituting «x=2\alpha» gives «P\left(\dfrac{x}{2}\right)=P(\alpha)=0». The same argument applies to both other roots, including any repetitions.',
              r'பழைய பல்லுறுப்புக்கோவையை «P» என்க. «P(\alpha)=0» எனில், «x=2\alpha» எனப் பிரதியிட «P\left(\dfrac{x}{2}\right)=P(\alpha)=0» கிடைக்கும். மற்ற இரு மூலங்களுக்கும், அவை மீண்டும் வந்தாலும், இதே முறை பொருந்தும்.'),
        ], b('One such equation is', 'தேவையான ஒரு சமன்பாடு', r'x^3+4x^2+12x+32=0')),

        q('3-ii', [
            b(r'The original constant is 4, so no original root is zero. Set the old root equal to «\dfrac1x», with «x\ne0».',
              r'பழைய சமன்பாட்டின் மாறிலி உறுப்பு 4. எனவே பழைய மூலங்களில் எதுவும் பூச்சியமல்ல. «x\ne0» எனக் கொண்டு பழைய மூலத்திற்குப் பதிலாக «\dfrac1x»-ஐப் பிரதியிடுக.',
              r'\dfrac{1}{x^3}+\dfrac{2}{x^2}+\dfrac{3}{x}+4=0'),
            b('Multiply by «x^3» and arrange in descending powers.',
              '«x^3»-ஆல் பெருக்கி, இறங்குபடி வரிசையில் எழுதுக.',
              r'4x^3+3x^2+2x+1=0'),
        ], [
            b(r'If «x=\dfrac1\alpha», then «\dfrac1x=\alpha» makes the old equation zero. The same holds for the other roots.',
              r'«x=\dfrac1\alpha» எனில் «\dfrac1x=\alpha». எனவே பழைய சமன்பாடு நிறைவேறும். மற்ற மூலங்களுக்கும் இதே முறை பொருந்தும்.'),
            b('The cleared polynomial is 1 at «x=0». Therefore clearing denominators has introduced no extra root.',
              'பகுதிகளை நீக்கிய பல்லுறுப்புக்கோவையின் மதிப்பு «x=0» எனும்போது 1. எனவே புதிய கூடுதல் மூலம் எதுவும் தோன்றவில்லை.'),
        ], b('One such equation is', 'தேவையான ஒரு சமன்பாடு', r'4x^3+3x^2+2x+1=0')),

        q('3-iii', [
            b('Negate the variable in the original equation.',
              'பழைய சமன்பாட்டில் மாறிக்குப் பதிலாக அதன் எதிர்மறையைப் பிரதியிடுக.',
              r'(-x)^3+2(-x)^2+3(-x)+4=0'),
            b('Simplify and multiply by −1.', 'சுருக்கி −1-ஆல் பெருக்குக.',
              r'x^3-2x^2+3x-4=0'),
        ], [
            b(r'At the new root «x=-\alpha», the argument «-x» is the old root «\alpha». Odd powers reverse sign and even powers keep their sign. Multiplying the entire equation by −1 leaves the roots unchanged.',
              r'புதிய மூலம் «x=-\alpha» எனில், «-x» என்பது பழைய மூலம் «\alpha». ஒற்றைப்படை அடுக்குகளின் குறி மாறும். இரட்டைப்படை அடுக்குகளின் குறி மாறாது. முழுச் சமன்பாட்டையும் −1-ஆல் பெருக்கினால் மூலங்கள் மாறாது.'),
        ], b('One such equation is', 'தேவையான ஒரு சமன்பாடு', r'x^3-2x^2+3x-4=0')),

        q('4', [
            b(r'English prints the constant term −6. Its three roots have product «-\dfrac{-6}{3}=2». Since the given pair has product 1, the third root is 2.',
              r'ஆங்கிலப் பதிப்பில் மாறிலி உறுப்பு −6. அதன் மூன்று மூலங்களின் பெருக்கல் «-\dfrac{-6}{3}=2». கொடுத்த இரு மூலங்களின் பெருக்கல் 1 என்பதால் மூன்றாவது மூலம் 2.'),
            b('Divide by «x-2» and factor the quotient.', '«x-2»-ஆல் வகுத்து ஈவைக் காரணிப்படுத்துக.',
              r'\begin{aligned} &3x^3-16x^2+23x-6 \\ &=(x-2)(3x^2-10x+3) \end{aligned}',
              r'3x^2-10x+3=(3x-1)(x-3)'),
            b(r'The Tamil equation has constant term zero. A product involving the zero root is 0. The other two roots have product «\dfrac{23}{3}», so the stated product condition cannot hold.',
              r'தமிழ்ப் பதிப்பில் மாறிலி உறுப்பு பூச்சியம். ஒரு மூலம் பூச்சியம். அதை மற்றொரு மூலத்துடன் பெருக்கினால் பெருக்கல் 0. எஞ்சிய இரு மூலங்களின் பெருக்கல் «\dfrac{23}{3}». எனவே கொடுத்த பெருக்கல் நிபந்தனை நிறைவேறாது.',
              r'\begin{aligned}&3x^3-16x^2+23x\\&=x(3x^2-16x+23)\end{aligned}'),
        ], [
            b(r'For a cubic with leading coefficient «a» and constant «d», the constant in its factored form is «-a» times the product of the three roots. Thus their product is «-\dfrac da».',
              r'ஒரு முப்படிக் கோவையின் முதன்மைக் கெழு «a», மாறிலி உறுப்பு «d» என்க. காரணிப்படுத்திய வடிவில் மூன்று மூலங்களின் பெருக்கலை «-a»-ஆல் பெருக்கினால் மாறிலி உறுப்பு கிடைக்கும். எனவே மூலங்களின் பெருக்கல் «-\dfrac da».'),
            b(r'The factors account for all three roots, and the two remaining roots multiply to «3\cdot\dfrac13=1».',
              r'மூன்று காரணிகளும் மூன்று மூலங்களையும் தருகின்றன. மீதமுள்ள இரண்டு மூலங்களின் பெருக்கல் «3\cdot\dfrac13=1».'),
            b('Both answer keys give the first set of roots below, which solves the English equation. The quadratic factor of the Tamil equation has discriminant −20. Apply the quadratic formula to get the two nonzero roots.',
              'இரு விடைப் பட்டியல்களிலும் கீழுள்ள முதல் மூலத் தொகுப்பு தரப்பட்டுள்ளது. அது ஆங்கிலச் சமன்பாட்டிற்குப் பொருந்துகிறது. தமிழ்ச் சமன்பாட்டின் இருபடிக் காரணிக்குப் பாகுபாட்டி −20. இருபடிச் சூத்திரத்தைப் பயன்படுத்தினால் பூச்சியமற்ற இரு மூலங்கள் கிடைக்கும்.',
              r'\frac{16\pm\sqrt{-20}}{6}=\frac{8\pm i\sqrt5}{3}'),
        ], b('The first line solves the English equation and satisfies the product condition. The second line lists the roots of the Tamil equation. None of their pairwise products is 1.',
             'முதல் வரியிலுள்ள மூலங்கள் ஆங்கிலச் சமன்பாட்டையும் பெருக்கல் நிபந்தனையையும் நிறைவு செய்கின்றன. இரண்டாவது வரியில் தமிழ்ச் சமன்பாட்டின் மூலங்கள் உள்ளன. அவற்றில் எந்த இரு மூலங்களின் பெருக்கலும் 1 ஆகாது.',
             r'x=\dfrac13,\ 2,\ 3',
             r'x=0,\ \dfrac{8+i\sqrt5}{3},\ \dfrac{8-i\sqrt5}{3}')),

        q('5', [
            b('Let «S_1» be the sum of the roots and «S_2» the sum of products over distinct pairs. Read both from the leading three coefficients.',
              'மூலங்களின் கூடுதல் «S_1» எனவும், வெவ்வேறு சோடிகளின் பெருக்கல்களின் கூடுதல் «S_2» எனவும் கொள்க. முதல் மூன்று கெழுக்களிலிருந்து அவற்றைக் காண்க.',
              r'S_1=-\dfrac{-8}{2}=4,\qquad S_2=\dfrac62=3'),
            b('Subtract the cross terms from the square of the sum.',
              'கூடுதலின் வர்க்கத்திலிருந்து சோடிப் பெருக்கல்களின் இருமடங்கைக் கழிக்கவும்.',
              r'\sum_{i=1}^{4}r_i^2=S_1^2-2S_2=16-6=10'),
        ], [
            b('Here «r_i» denotes the «i»-th root. Expanding the square of the sum produces each square once and each product of two roots twice.',
              'இங்கு «r_i» என்பது «i»-ஆவது மூலம். மூலங்களின் கூடுதலை வர்க்கப்படுத்தி விரிக்கும்போது ஒவ்வொரு வர்க்கமும் ஒருமுறையும், இரு மூலங்களின் பெருக்கல் இருமுறையும் வரும்.'),
            b('The given polynomial need not be solved. After dividing it by 2, the coefficients of «x^3» and «x^2» are «-S_1» and «S_2».',
              'கொடுத்த பல்லுறுப்புக்கோவையைத் தீர்க்க வேண்டியதில்லை. அதை 2-ஆல் வகுத்த பிறகு «x^3», «x^2» ஆகியவற்றின் கெழுக்கள் முறையே «-S_1», «S_2».'),
        ], b('The sum of the squares is', 'வர்க்கங்களின் கூடுதல்', '10')),

        q('6', [
            b('Write the ratio roots as «3t» and «2t». The sum is 9, so the third is «9-5t».',
              'விகிதத்தில் உள்ள மூலங்களை «3t», «2t» என்க. மூலங்களின் கூடுதல் 9 என்பதால் மூன்றாவது மூலம் «9-5t».'),
            b('Use the pairwise sum 14 and product −24 to form two equations.',
              'சோடிப் பெருக்கல்களின் கூடுதல் 14 மற்றும் மூன்று மூலங்களின் பெருக்கல் −24 ஆகியவற்றைப் பயன்படுத்துக.',
              r'19t^2-45t+14=0', r'5t^3-9t^2-4=0'),
            b('Factor both. Their only common zero is 2.',
              'இரண்டையும் காரணிப்படுத்துக. அவற்றின் ஒரே பொது மூலம் 2.',
              r'(t-2)(19t-7)=0', r'(t-2)(5t^2+t+2)=0'),
        ], [
            b('The pairwise products are «6t^2», «3t(9-5t)» and «2t(9-5t)». Their sum is 14. The product of all three is «6t^2(9-5t)=-24».',
              'சோடிப் பெருக்கல்கள் «6t^2», «3t(9-5t)», «2t(9-5t)». அவற்றின் கூடுதல் 14. மூன்று மூலங்களின் பெருக்கல் «6t^2(9-5t)=-24».'),
            b(r'The alternative «t=\dfrac7{19}» is positive, so it cannot make «5t^2+t+2» zero. At «t=2» the three roots give the original polynomial on expansion.',
              r'மற்றொரு மதிப்பான «t=\dfrac7{19}» நேர்மம். எனவே அது «5t^2+t+2»-ஐப் பூச்சியமாக்காது. «t=2» எனும்போது கிடைக்கும் மூன்று காரணிகளின் பெருக்கலை விரிக்கப் பழைய கோவை கிடைக்கும்.',
              r'\begin{aligned} &(x-6)(x-4)(x+1) \\ &=x^3-9x^2+14x+24 \end{aligned}'),
        ], b('The roots are', 'மூலங்கள்', r'x=-1,\ 4,\ 6')),

        q('7', [
            b(r'Use the common denominator «\alpha\beta\gamma». The expression is defined when «d\ne0».',
              r'«\alpha\beta\gamma»-ஐப் பொதுப் பகுதியாக்குக. «d\ne0» எனும்போது இக்கோவை வரையறுக்கப்படுகிறது.',
              r'\sum\dfrac{\alpha}{\beta\gamma}=\dfrac{\alpha^2+\beta^2+\gamma^2}{\alpha\beta\gamma}'),
            b('Apply the relations between roots and coefficients.', 'மூலங்களுக்கும் கெழுக்களுக்கும் இடையேயான தொடர்புகளைப் பயன்படுத்துக.',
              r'\alpha^2+\beta^2+\gamma^2=\dfrac{b^2}{a^2}-\dfrac{2c}{a}',
              r'\alpha\beta\gamma=-\dfrac da'),
        ], [
            b(r'The sum cycles through «\alpha», «\beta» and «\gamma» in the numerator. Multiply each fraction by its missing root in both numerator and denominator.',
              r'கூட்டலில் «\alpha», «\beta», «\gamma» ஆகியவை முறையே தொகுதியில் வரும். ஒவ்வொரு பின்னத்திலும் பகுதியில் விடுபட்ட மூலத்தால் அதன் தொகுதியையும் பகுதியையும் பெருக்குக.'),
            b('Square the sum of the roots and subtract twice the sum of the pairwise products. The product in the denominator is zero exactly when «d=0», in which case the original sum is undefined.',
              'மூலங்களின் கூடுதலை வர்க்கப்படுத்தி, சோடிப் பெருக்கல்களின் கூடுதலின் இருமடங்கைக் கழிக்கவும். «d=0» எனும்போது மட்டுமே பகுதியிலுள்ள பெருக்கல் பூச்சியமாகும். அப்போது கொடுத்த கூடுதல் வரையறுக்கப்படாது.'),
        ], b('For a cubic with nonzero constant term, the value is',
             'மாறிலி உறுப்பு பூச்சியமில்லாத முப்படிச் சமன்பாட்டிற்கு மதிப்பு', r'\dfrac{2ac-b^2}{ad}')),

        q('8', [
            b('Read the sum and product of the four original roots from the coefficients.',
              'பழைய நான்கு மூலங்களின் கூடுதலையும் பெருக்கலையும் கெழுக்களிலிருந்து காண்க.',
              r'\alpha+\beta+\gamma+\delta=-\dfrac52', r'\alpha\beta\gamma\delta=\dfrac82=4'),
            b('Write the factors from these two values and expand.',
              'இவ்விரு மதிப்புகளையும் மூலங்களாகக் கொண்டு காரணிகளை எழுதி விரிக்கவும்.',
              r'(2x+5)(x-4)=2x^2-3x-20'),
        ], [
            b('In the original quartic, the sum comes from the negative of the cubic coefficient divided by 2. The product comes from the constant divided by 2 because there are four factors.',
              'பழைய நான்காம் படிக் கோவையில், முப்படி உறுப்பின் கெழுவின் எதிரெண்ணை 2-ஆல் வகுத்தால் மூலங்களின் கூடுதல் கிடைக்கும். நான்கு காரணிகள் இருப்பதால் மாறிலி உறுப்பை 2-ஆல் வகுத்தால் மூலங்களின் பெருக்கல் கிடைக்கும்.'),
            b(r'The factors vanish at «-\dfrac52» and 4 respectively. The first factor has been doubled to obtain integer coefficients.',
              r'காரணிகள் முறையே «-\dfrac52», 4 ஆகிய மதிப்புகளில் பூச்சியமாகின்றன. முழு எண் கெழுக்களைப் பெற முதல் காரணியை இருமடங்காக்கியுள்ளோம்.'),
        ], b('One such quadratic equation is', 'தேவையான ஓர் இருபடிச் சமன்பாடு', r'2x^2-3x-20=0')),

        q('9', [
            b('Let «r» be a common root. Subtract the two equalities at «r».',
              'பொது மூலம் «r» என்க. «r»-இல் கிடைக்கும் இரு சமன்பாடுகளையும் கழிக்கவும்.',
              r'(p^{\prime}-p)r=q-q^{\prime}'),
            b(r'Multiply the first equality by «q^{\prime}», the second by «q», then subtract. This yields a second expression when «r\ne0» and «q\ne q^{\prime}».',
              r'முதல் சமன்பாட்டை «q^{\prime}»-ஆலும் இரண்டாவதை «q»-ஆலும் பெருக்கிக் கழிக்கவும். «r\ne0», «q\ne q^{\prime}» எனில் இரண்டாவது கோவை கிடைக்கும்.',
              r'r[(q^{\prime}-q)r+pq^{\prime}-p^{\prime}q]=0'),
        ], [
            b(r'If the two quadratics differ and share a root, «p^{\prime}\ne p». Otherwise their difference would be a nonzero constant. The direct subtraction formula therefore covers every distinct pair with a common root.',
              r'இரு இருபடிச் சமன்பாடுகளும் வேறுபட்டுப் பொது மூலம் கொண்டிருந்தால் «p^{\prime}\ne p». இல்லையெனில் அவற்றின் வித்தியாசம் பூச்சியமற்ற மாறிலியாக இருக்கும். ஆகவே நேரடியாகக் கழித்துப் பெற்ற கோவை, பொது மூலமுள்ள எல்லா வெவ்வேறு சோடிகளுக்கும் பொருந்தும்.'),
            b('If the constant terms agree for a distinct pair, the common root is zero. Use the direct subtraction formula. If both coefficient pairs agree, the equations are identical and either root is common.',
              'வேறுபட்ட சமன்பாடுகளின் மாறிலி உறுப்புகள் சமமாக இருந்தால் பொது மூலம் பூச்சியம். அப்போது நேரடியாகக் கழித்துப் பெற்ற கோவையைப் பயன்படுத்துக. இரு கெழுச் சோடிகளும் சமமெனில் சமன்பாடுகள் ஒன்றே. அவற்றின் எந்த மூலமும் பொது மூலமாகும்.'),
        ], b('For distinct equations use the first expression below. The second is defined when the constant terms differ.',
             'வெவ்வேறு சமன்பாடுகளுக்குக் கீழுள்ள முதல் கோவையைப் பயன்படுத்துக. மாறிலி உறுப்புகள் வேறுபடும்போது இரண்டாவது கோவையும் வரையறுக்கப்படுகிறது.',
             r'r=\dfrac{q-q^{\prime}}{p^{\prime}-p}',
             r'r=\dfrac{pq^{\prime}-p^{\prime}q}{q-q^{\prime}}')),

        q('10', [
            b('Let «x» be the standing height in metres. The broken part is «12-x» metres long.',
              'நிற்கும் பகுதியின் உயரம் «x» மீட்டர் என்க. முறிந்த பகுதியின் நீளம் «12-x» மீட்டர்.'),
            b('Translate the cube-root condition into an equation and cube both sides.',
              'கனமூல நிபந்தனையைச் சமன்பாடாக எழுதி, இருபுறத்தையும் கனப்படுத்துக.',
              r'x=\sqrt[3]{12-x}', r'x^3+x-12=0,\qquad 0<x<12'),
        ], [
            b('The question asks for a mathematical model. The left side is strictly increasing: as the height increases, both its cube and the height itself increase. It is negative at 2 and positive at 3, so the model gives exactly one height between 2 and 3 metres.',
              'வினாவில் கணித மாதிரி அமைக்கச் சொல்கிறது. உயரம் அதிகரிக்கும்போது அதன் கனமும் உயரமும் அதிகரிப்பதால் சமன்பாட்டின் இடப்பக்கம் கண்டிப்பாக அதிகரிக்கும். அதன் மதிப்பு 2-இல் எதிர்மம், 3-இல் நேர்மம். எனவே 2, 3 மீட்டர்களுக்கு இடையில் ஒரே ஒரு உயரம் கிடைக்கும்.',
              r'2^3+2-12=-2', r'3^3+3-12=18'),
        ], b('The required model is', 'தேவையான கணித மாதிரி', r'x^3+x-12=0,\qquad 0<x<12')),
    ]
