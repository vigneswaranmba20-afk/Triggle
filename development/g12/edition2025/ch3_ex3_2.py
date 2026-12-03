"""Theory of Equations, Exercise 3.2, from the paired 2025 source record."""
from functools import partial

from content import block as b, pair, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch3-ex3-2-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1', [
            b(r'Find the discriminant «\Delta=b^2-4ac» using «a=2», «b=k» and «c=k».',
              r'«a=2», «b=k», «c=k» எனக் கொண்டு «\Delta=b^2-4ac» என்ற பண்புகாட்டியைக் காண்க.',
              r'\Delta=k^2-8k=k(k-8)'),
            b('The factors have the same sign outside the two zeros, opposite signs between them, and a zero product at either endpoint.',
              'இரு பூச்சியங்களுக்கும் வெளியே காரணிகளின் குறிகள் ஒன்றே. அவற்றுக்கு இடையில் குறிகள் எதிரெதிரானவை. முனைகளில் பெருக்கல் பூச்சியம்.'),
        ], [
            b(r'The roots are «x=\dfrac{-k\pm\sqrt\Delta}{4}». A positive «\Delta» gives two real square-root contributions of opposite sign. A zero «\Delta» makes both values equal. A negative «\Delta» gives a non-real conjugate pair.',
              r'மூலங்கள் «x=\dfrac{-k\pm\sqrt\Delta}{4}». «\Delta» நேர்மமானால் வர்க்கமூல உறுப்பு இரு எதிரெதிரான மெய் மதிப்புகளைத் தரும். «\Delta» பூச்சியமானால் இரு மதிப்புகளும் சமம். «\Delta» எதிர்மமானால் மெய்யல்லாத இணைக் கலப்பெண் மூலங்கள் கிடைக்கும்.'),
            b('At the two endpoints the equation has a repeated root. Substituting each parameter gives the following factorizations.',
              'இரு முனைகளிலும் சமன்பாட்டுக்கு இரட்டை மூலம் உள்ளது. அந்த அளவுரு மதிப்புகளைப் பிரதியிடக் கீழுள்ள காரணிப்பாடுகள் கிடைக்கும்.',
              r'k=0:\quad 2x^2=0',
              r'k=8:\quad 2(x+2)^2=0'),
            b('The English key calls the roots between 0 and 8 imaginary. They are a non-real conjugate pair with a nonzero real part. For example, at k = 4 the roots are shown below.',
              '0-க்கும் 8-க்கும் இடையில் ஆங்கில விடைப் பட்டியல் மூலங்களைக் கற்பனை மூலங்கள் எனக் குறிப்பிடுகிறது. இவை பூச்சியமற்ற மெய்ப்பகுதியைக் கொண்ட மெய்யல்லாத இணைக் கலப்பெண் மூலங்கள். எடுத்துக்காட்டாக k = 4 எனில் மூலங்கள் கீழே காட்டப்பட்டுள்ளன.',
              r'2x^2+4x+4=0\implies x=-1\pm i'),
        ], b('Two distinct real roots for k below 0 or above 8. Equal real roots at 0 and 8. Two non-real conjugate roots strictly between 0 and 8.',
             'k பூச்சியத்திற்குக் குறைவாகவோ 8-க்கு அதிகமாகவோ இருந்தால் இரு வெவ்வேறு மெய் மூலங்கள். 0, 8-இல் சமமான மெய் மூலங்கள். 0-க்கும் 8-க்கும் இடையில் மெய்யல்லாத இரு இணைக் கலப்பெண் மூலங்கள்.',
             r'\Delta>0:\ k\in(-\infty,0)\cup(8,\infty)',
             r'\Delta=0:\ k\in\{0,8\}', r'\Delta<0:\ 0<k<8')),

        q('2', [
            b(r'Rational coefficients are real, so «2-\sqrt{3}i» is also a root. Multiply the two linear factors.',
              r'விகிதமுறு கெழுக்கள் மெய்யெண்கள் என்பதால் «2-\sqrt{3}i»-யும் ஒரு மூலம். இரு நேரிய காரணிகளையும் பெருக்குக.',
              r'(x-2)^2+3=x^2-4x+7'),
        ], [
            b(r'The non-real part is «\sqrt{3}i». On moving 2 to the other side and squaring, «(\sqrt{3}i)^2=-3». This is the same equation obtained by pairing the conjugates. Any nonzero linear polynomial with rational coefficients has a rational root, so degree two is minimal.',
              r'கற்பனை உறுப்பு «\sqrt{3}i». 2-ஐ மறுபுறம் கொண்டு சென்று வர்க்கப்படுத்தினால் «(\sqrt{3}i)^2=-3». இணை மூலங்களைப் பயன்படுத்தியும் இதே சமன்பாடு கிடைக்கும். விகிதமுறு கெழுக்களுள்ள நேரிய கோவையின் மூலம் விகிதமுறு எண்ணாகவே இருக்கும். எனவே குறைந்தபட்சப் படி இரண்டு.'),
        ], b('One equation of minimum degree is', 'குறைந்தபட்சப் படியுள்ள ஒரு சமன்பாடு', r'x^2-4x+7=0')),

        q('3', [
            b('The given root is «3+2i». Its conjugate «3-2i» is a second root. Their factors have product',
              'கொடுத்த மூலம் «3+2i». அதன் இணைக் கலப்பெண் «3-2i» மற்றொரு மூலம். இரு காரணிகளின் பெருக்கல்',
              r'(x-3)^2+4=x^2-6x+13'),
        ], [
            b('The real part is 3. The terms with «2i» cancel when multiplying the two conjugate factors. Substituting the given root gives «(2i)^2+4=0». A rational linear equation could have no non-real root, so the quadratic already has the least possible degree.',
              'மெய்ப்பகுதி 3. இணைக் காரணிகளைப் பெருக்கும்போது «2i» உடைய குறுக்கு உறுப்புகள் ஒன்றையொன்று நீக்குகின்றன. கொடுத்த மூலத்தைப் பிரதியிட «(2i)^2+4=0» கிடைக்கும். விகிதமுறு கெழுக்களுடைய நேரிய சமன்பாட்டில் மெய்யல்லாத மூலம் இருக்க முடியாது. எனவே இரண்டே குறைந்தபட்சப் படி.'),
        ], b('One equation of minimum degree is', 'குறைந்தபட்சப் படியுள்ள ஒரு சமன்பாடு', r'x^2-6x+13=0')),

        q('4', [
            b(r'If «x=\sqrt5-\sqrt3», square, isolate the remaining radical and square again.',
              r'«x=\sqrt5-\sqrt3» எனில் வர்க்கப்படுத்துக. மீதமுள்ள வர்க்கமூலத்தைத் தனியாக எழுதி மீண்டும் வர்க்கப்படுத்துக.',
              r'x^2=8-2\sqrt{15}', r'(x^2-8)^2=60', r'x^4-16x^2+4=0'),
            b('Independently changing the signs of the two square roots gives four distinct conjugate roots. Every rational polynomial with the given root must have all four.',
              'இரு வர்க்கமூலங்களின் குறிகளைத் தனித்தனியாக மாற்றினால் நான்கு வெவ்வேறு இணை மூலங்கள் கிடைக்கும். கொடுத்த மூலத்தைக் கொண்ட விகிதமுறு கோவை இந்நான்கு மூலங்களையும் கொண்டிருக்க வேண்டும்.'),
        ], [
            b(r'To see why the two signs can change independently, suppose «\sqrt3=a+b\sqrt5» for rational «a,b». Squaring makes «2ab=0», because all other terms are rational. That forces «a^2=3» or «b^2=\dfrac35», neither the square of a rational number.',
              r'இரு குறிகளையும் ஏன் தனித்தனியாக மாற்றலாம் எனக் காண்போம். விகிதமுறு எண்களான «a,b»-க்கு «\sqrt3=a+b\sqrt5» என்று வைத்துக் கொள்வோம். வர்க்கப்படுத்தும்போது மற்ற உறுப்புகள் விகிதமுறு எண்களாக இருப்பதால் «2ab=0». ஆகவே «a^2=3» அல்லது «b^2=\dfrac35» தேவை. இவ்விரு மதிப்புகளும் ஒரு விகிதமுறு எண்ணின் வர்க்கமாக இருக்க முடியாது.'),
            b(r'So «\sqrt3» is still irrational over the field formed by adjoining «\sqrt5». The two independent sign changes preserve addition and multiplication and leave rational coefficients fixed. Applying them to the polynomial equation gives all four zeros, which proves the degree is at least four.',
              r'எனவே «\sqrt5»-ஐ விகிதமுறு எண்களுடன் சேர்த்துப் பெறும் எண்களின் களத்திலும் «\sqrt3» இல்லை. இரு குறி மாற்றங்களும் கூட்டலையும் பெருக்கலையும் காக்கின்றன. விகிதமுறு கெழுக்களும் மாறுவதில்லை. இம்மாற்றங்களைச் சமன்பாட்டிற்குப் பயன்படுத்த நான்கு மூலங்களும் கிடைக்கும். ஆகவே படி குறைந்தது நான்கு.',
              r'\sqrt5-\sqrt3,\quad \sqrt5+\sqrt3',
              r'-\sqrt5-\sqrt3,\quad -\sqrt5+\sqrt3'),
        ], b('An equation of minimum degree is', 'குறைந்தபட்சப் படியுள்ள ஒரு சமன்பாடு', r'x^4-16x^2+4=0')),

        q('5', [
            b(r'Choose axes so the parabola is «y^2=4ax», with «a>0». Write any line as «Ax+By+C=0» with «(A,B)\ne(0,0)».',
              r'பரவளையம் «y^2=4ax», «a>0» என அமையுமாறு அச்சுகளைத் தேர்ந்தெடுக்கவும். எந்த நேர்க்கோட்டையும் «Ax+By+C=0», «(A,B)\ne(0,0)» என எழுதலாம்.'),
            b(r'Substitute «x=\dfrac{y^2}{4a}» into the line. The resulting polynomial in «y» has degree at most two and is not identically zero.',
              r'நேர்க்கோட்டுச் சமன்பாட்டில் «x=\dfrac{y^2}{4a}» எனப் பிரதியிடுக. கிடைக்கும் «y» கோவையின் படி அதிகபட்சம் இரண்டு. எல்லா மதிப்புகளிலும் அதன் மதிப்பு பூச்சியமாகாது.',
              r'\dfrac{A}{4a}y^2+By+C=0'),
        ], [
            b(r'Rotation and translation preserve the number of intersections. The constant «a» is the distance from the vertex to the focus. If «A=0», then «B\ne0» and the substituted equation is linear. Otherwise it is quadratic.',
              r'சுழற்சியாலும் இடப்பெயர்ச்சியாலும் வெட்டுப்புள்ளிகளின் எண்ணிக்கை மாறாது. «a» என்பது முனையிலிருந்து குவியத்திற்குள்ள தொலைவு. «A=0» எனில் «B\ne0». அப்போது பிரதியிட்ட சமன்பாடு நேரியதாகும். இல்லையெனில் அது இருபடிச் சமன்பாடு.'),
            b(r'Each real solution for «y» gives exactly one point, since «x» is then determined by the parabola. A repeated root still gives one point.',
              r'«y»-ன் ஒவ்வொரு மெய்த் தீர்வுக்கும் ஒரே வெட்டுப்புள்ளி கிடைக்கும். ஏனெனில் பரவளையச் சமன்பாட்டிலிருந்து «x» தீர்மானிக்கப்படுகிறது. இரட்டை மூலமும் ஒரே புள்ளியைத்தான் தரும்.'),
        ], b('A straight line and a parabola have at most two distinct points of intersection.',
             'ஒரு நேர்க்கோடும் ஒரு பரவளையமும் அதிகபட்சம் இரு வெவ்வேறு புள்ளிகளில் வெட்டிக்கொள்ளும்.'),
          figure={
              'src':'parabola-line.svg',
              'alt':pair('The vertical line x = 2 crosses the right-opening parabola y squared = 2x at (2, 2) and (2, −2).',
                         'வலப்புறம் திறக்கும் y² = 2x பரவளையத்தை x = 2 என்ற செங்குத்துக் கோடு (2, 2), (2, −2) ஆகிய புள்ளிகளில் வெட்டுகிறது.'),
              'caption':b('Example with two intersections.', 'இரு வெட்டுப்புள்ளிகள் உள்ள ஓர் எடுத்துக்காட்டு.',
                          r'y^2=2x,\qquad x=2', r'(2,2),\quad(2,-2)'),
          }),
    ]
