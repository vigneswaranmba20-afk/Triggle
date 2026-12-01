"""Bilingual solutions for Theory of Equations, Exercise 3.3."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch3-ex3-3-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1', [
            b(r'The sum of all three roots is «\dfrac12» by Viète’s formula. Two cancel, so the third is «\dfrac12». Factor out «2x-1».',
              r'வியட்டாவின் சூத்திரப்படி மூன்று மூலங்களின் கூடுதல் «\dfrac12». இரு மூலங்களின் கூடுதல் பூச்சியம் என்பதால் மூன்றாவது மூலம் «\dfrac12». «2x-1»-ஐக் காரணியாகப் பிரிக்கவும்.',
              r'(2x-1)(x^2-9)=0', r'(2x-1)(x-3)(x+3)=0'),
        ], [
            b(r'The root sum is minus the coefficient of «x^2» divided by the coefficient of «x^3». The factor «x^2-9» comes from grouping the first two terms and the last two terms.',
              r'«x^2»-ன் கெழுவின் எதிரெண்ணை «x^3»-ன் கெழுவால் வகுத்தால் மூலங்களின் கூடுதல் கிடைக்கும். முதல் இரு உறுப்புகளையும் கடைசி இரு உறுப்புகளையும் தொகுத்தால் «x^2-9» என்ற காரணி கிடைக்கும்.',
              r'\begin{aligned}&x^2(2x-1)-9(2x-1)\\ &\quad=(2x-1)(x^2-9)\end{aligned}'),
        ], b('The roots are', 'மூலங்கள்', r'x=-3,\ \dfrac12,\ 3')),

        q('2', [
            b(r'Write the roots as «a-d,a,a+d». By Viète’s formulas their sum is 4 and their product is «\dfrac{16}{9}».',
              r'மூலங்களை «a-d,a,a+d» என்க. வியட்டாவின் சூத்திரங்களின்படி அவற்றின் கூடுதல் 4; பெருக்கல் «\dfrac{16}{9}».',
              r'3a=4\implies a=\dfrac43',
              r'a(a^2-d^2)=\dfrac{16}{9}',
              r'd^2=\dfrac{16}{9}-\dfrac43=\dfrac49'),
        ], [
            b(r'The common difference «d» is added once and subtracted once, so the middle root is the average. The two signs of «d» give the same roots in opposite order. Multiplying the factors verifies the original cubic.',
              r'பொது வித்தியாசம் «d» ஒரு முறை கூட்டப்படுகிறது, ஒரு முறை கழிக்கப்படுகிறது. எனவே நடு மூலம் மூலங்களின் சராசரி. «d»-ன் இரு குறிகளும் அதே மூலங்களை எதிர் வரிசையில் தருகின்றன. காரணிகளைப் பெருக்கினால் கொடுத்த முப்படிக் கோவை கிடைக்கும்.',
              r'(x-2)(3x-4)(3x-2)'),
        ], b('The roots are', 'மூலங்கள்', r'x=\dfrac23,\ \dfrac43,\ 2')),

        q('3', [
            b(r'Write the roots as «\dfrac ar,a,ar» with common ratio «r\ne0». The product is «a^3=8». The pairwise product sum is the middle root times the root sum.',
              r'பொது விகிதம் «r\ne0» எனக் கொண்டு மூலங்களை «\dfrac ar,a,ar» என எழுதுக. பெருக்கல் «a^3=8». இரண்டிரண்டு மூலங்களின் பெருக்கல்களின் கூடுதல், நடு மூலத்தையும் மூலங்களின் கூடுதலையும் பெருக்கக் கிடைப்பதாகும்.',
              r'a\cdot\dfrac{26}{3}=\dfrac{52}{3}\implies a=2',
              r'3x^3-26x^2+52x-24',
              r'\qquad=(x-2)(3x^2-20x+12)',
              r'\qquad=(x-2)(x-6)(3x-2)'),
        ], [
            b(r'The product of the outer roots is «a^2». Adding the other two pairwise products therefore gives «a(\dfrac ar+a+ar)». This explains why dividing the pairwise sum by the root sum gives «a». In the resulting order, each root is three times the previous one.',
              r'இரு முனை மூலங்களின் பெருக்கல் «a^2». மற்ற இரு சோடிகளின் பெருக்கல்களையும் கூட்டினால் «a(\dfrac ar+a+ar)» கிடைக்கும். எனவே இரண்டிரண்டு பெருக்கல்களின் கூடுதலை மூலங்களின் கூடுதலால் வகுத்தால் «a» கிடைக்கும். விடையில் கொடுக்கப்பட்ட வரிசையில் ஒவ்வொரு மூலமும் முந்தைய மூலத்தின் மும்மடங்கு.'),
        ], b('The roots are', 'மூலங்கள்', r'x=\dfrac23,\ 2,\ 6')),

        q('4', [
            b(r'Let «s» be the sum of the other two roots. The third root is «2s» and the sum of all roots is 3.',
              r'மற்ற இரு மூலங்களின் கூடுதல் «s» என்க. மூன்றாவது மூலம் «2s». மூன்று மூலங்களின் கூடுதல் 3.',
              r'3s=3\implies s=1,\quad 2s=2', r'16-24+6+k=0\implies k=2'),
            b('Divide by the known linear factor and solve the quadratic.',
              'தெரிந்த நேரிய காரணியால் வகுத்து, கிடைக்கும் இருபடிச் சமன்பாட்டைத் தீர்க்கவும்.',
              r'(x-2)(2x^2-2x-1)=0', r'\begin{aligned}2x^2-2x-1&=0\\ (2x-1)^2&=3\end{aligned}'),
        ], [
            b(r'The given condition is about the sum of the other two roots. Their sum from the quadratic is «-\dfrac{-2}{2}=1», so the root 2 satisfies the condition.',
              r'கொடுத்த நிபந்தனை மற்ற இரு மூலங்களின் கூடுதலைப் பற்றியது. இருபடிச் சமன்பாட்டிலிருந்து அவற்றின் கூடுதல் «-\dfrac{-2}{2}=1». எனவே 2 என்ற மூலம் நிபந்தனையை நிறைவு செய்கிறது.'),
        ], b('The parameter and roots are', 'அளவுருவும் மூலங்களும்', r'k=2,\quad x=2,\ \dfrac{1\pm\sqrt{3}}{2}')),

        q('5', [
            b(r'The coefficients are integers, so the conjugates «1-2i» and «-\sqrt3» are also zeros. Form their paired factors and divide the polynomial by their product.',
              r'கெழுக்கள் முழுக்கள் என்பதால் இணை மூலங்களான «1-2i», «-\sqrt3» ஆகியவையும் பூச்சியமாக்கிகள். சோடிகளுக்குரிய காரணிகளை அமைத்து, அவற்றின் பெருக்கலால் கோவையை வகுக்கவும்.',
              r'(x-1)^2+4=x^2-2x+5', r'(x-\sqrt3)(x+\sqrt3)=x^2-3',
              r'\begin{aligned}P(x)&=(x^2-2x+5)(x^2-3)\\ &\quad\cdot(x^2-x-9)\end{aligned}'),
            b('Solve the remaining quadratic.', 'மீதமுள்ள இருபடிச் சமன்பாட்டைத் தீர்க்கவும்.',
              r'\begin{aligned}x^2-x-9&=0\\ (2x-1)^2&=37\end{aligned}'),
        ], [
            b(r'Conjugating each term of a polynomial with real coefficients preserves equality to zero. For the radical root, substituting «\sqrt3» reduces the value to «A+B\sqrt3» with rational «A,B». The irrationality of «\sqrt3» forces «A,B» both to be zero, so substituting «-\sqrt3» also gives zero.',
              r'மெய்யெண் கெழுக்களுடைய கோவையின் உறுப்புகளுக்கு இணைக் கலப்பெண்ணை எடுத்தாலும் பூச்சியச் சமம் நிலைக்கும். «\sqrt3»-ஐப் பிரதியிட்டால் மதிப்பு «A+B\sqrt3» என அமையும்; «A,B» விகிதமுறு எண்கள். «\sqrt3» விகிதமுறா எண் என்பதால் «A,B» இரண்டும் பூச்சியமாகவே இருக்க வேண்டும். எனவே «-\sqrt3»-ஐப் பிரதியிட்டாலும் பூச்சியம் கிடைக்கும்.'),
            b('The three quadratic factors account for all six zeros. Expanding their product recovers the given polynomial.',
              'மூன்று இருபடிக் காரணிகளிலிருந்து ஆறு பூச்சியமாக்கிகளும் கிடைக்கின்றன. அவற்றைப் பெருக்கி விரித்தால் கொடுத்த கோவை கிடைக்கும்.'),
        ], b('The zeros are', 'பூச்சியமாக்கிகள்', r'1\pm2i,\quad \pm\sqrt3,\quad \dfrac{1\pm\sqrt{37}}2')),

        q('6-i', [
            b(r'Move 3 to the left. Substitution gives «P(1)=0», so divide by «x-1» and factor the quadratic.',
              r'3-ஐ இடப்புறம் கொண்டு வருக. பிரதியிட «P(1)=0» என்பதால் «x-1»-ஆல் வகுத்து, இருபடிக் கோவையைக் காரணிப்படுத்துக.',
              r'(x-1)(2x^2-7x+3)=0', r'(x-1)(2x-1)(x-3)=0'),
        ], [
            b('The left side of the original equation equals 3 at 1. The factor theorem applies after subtracting 3 to make the right side zero. Each of the three linear factors then gives one solution.',
              '1-ஐப் பிரதியிட, கொடுத்த சமன்பாட்டின் இடப்பக்கம் 3 ஆகிறது. வலப்பக்கத்தைப் பூச்சியமாக்க 3-ஐக் கழித்த பிறகே காரணித் தேற்றத்தைப் பயன்படுத்த வேண்டும். மூன்று நேரிய காரணிகளும் ஒவ்வொரு தீர்வைத் தருகின்றன.'),
        ], b('The roots are', 'மூலங்கள்', r'x=\dfrac12,\ 1,\ 3')),

        q('6-ii', [
            b(r'Substituting «-1» gives zero. Divide by «x+1» and factor the quotient.',
              r'«-1»-ஐப் பிரதியிட்டால் பூச்சியம் கிடைக்கிறது. «x+1»-ஆல் வகுத்து ஈவைக் காரணிப்படுத்துக.',
              r'(x+1)(8x^2-10x+3)=0', r'(x+1)(2x-1)(4x-3)=0'),
        ], [
            b(r'For the quadratic, split «-10x» into «-6x-4x» and group. The factors multiply back to the original cubic, so the three listed values account for every root.',
              r'இருபடிக் கோவையின் «-10x» உறுப்பை «-6x-4x» எனப் பிரித்துத் தொகுக்கவும். காரணிகளை மீண்டும் பெருக்கினால் கொடுத்த முப்படிக் கோவை கிடைக்கும். எனவே மூன்று மதிப்புகளும் எல்லா மூலங்களையும் தருகின்றன.',
              r'\begin{aligned}&2x(4x-3)-(4x-3)\\ &\quad=(2x-1)(4x-3)\end{aligned}'),
        ], b('The roots are', 'மூலங்கள்', r'x=-1,\ \dfrac12,\ \dfrac34')),

        q('7', [
            b(r'Set «y=x^2». Factor the quadratic and substitute back «x^2».',
              r'«y=x^2» எனப் பிரதியிட்டு, இருபடிக் கோவையைக் காரணிப்படுத்திய பின் மீண்டும் «x^2»-ஐப் பிரதியிடுக.',
              r'y^2-14y+45=(y-5)(y-9)', r'x^2\in\{5,9\}'),
        ], [
            b(r'The expression is quadratic in «x^2» because «x^4=(x^2)^2». Both values of «x^2» are positive, so each gives two real roots. Keep both signs of the square root.',
              r'«x^4=(x^2)^2» என்பதால் இக்கோவை «x^2»-ஐப் பொறுத்து இருபடிக் கோவையாகும். «x^2»-க்குக் கிடைத்த இரு மதிப்புகளும் நேர்மமானவை. எனவே ஒவ்வொரு மதிப்பும் இரு மெய் மூலங்களைத் தரும். வர்க்கமூலத்தின் இரு குறிகளையும் எடுத்துக்கொள்ள வேண்டும்.'),
        ], b('The roots are', 'மூலங்கள்', r'x=\pm\sqrt5,\quad \pm3')),
    ]
