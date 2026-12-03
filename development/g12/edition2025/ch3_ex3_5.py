"""Bilingual polynomial and substitution solutions for Exercise 3.5."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch3-ex3-5-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1-i', [
            b(r'Set «t=\sin x» and factor. Because «-1\le t\le1», keep only 1.',
              r'«t=\sin x» எனப் பிரதியிட்டுக் காரணிப்படுத்துக. «-1\le t\le1» என்பதால் 1 மட்டுமே பொருந்தும்.',
              r't^2-5t+4=(t-1)(t-4)=0'),
        ], [
            b(r'The sine is the vertical coordinate on the unit circle. It equals 1 at «\dfrac{\pi}{2}» and repeats every «2\pi» radians. There is no real angle with sine 4.',
              r'அலகு வட்டத்தில் சைன் மதிப்பு செங்குத்து ஆயமாகும். «\dfrac{\pi}{2}»-இல் அது 1. ஒவ்வொரு «2\pi» ரேடியனுக்கும் அதே மதிப்பு மீண்டும் கிடைக்கும். சைன் மதிப்பு 4 ஆகும் மெய்க்கோணம் எதுவும் இல்லை.'),
        ], b('The real solutions are', 'மெய்த் தீர்வுகள்', r'x=\dfrac{\pi}{2}+2k\pi,\quad k\in\mathbb{Z}')),

        q('1-ii', [
            b(r'Bring all terms to the left. Substitution of 2 gives zero, so divide by «x-2». Factor the quotient.',
              r'அனைத்து உறுப்புகளையும் இடப்புறத்திற்குக் கொண்டு வருக. 2-ஐப் பிரதியிடப் பூச்சியம் கிடைப்பதால் «x-2»-ஆல் வகுக்கவும். ஈவைக் காரணிப்படுத்துக.',
              r'(x-2)(12x^2-5x-2)=0', r'(x-2)(3x-2)(4x+1)=0'),
        ], [
            b(r'By the factor theorem, a zero at 2 proves that «x-2» divides the polynomial. The split «-5x=3x-8x» makes the quadratic factor by grouping. The product of the three factors gives the same polynomial, so every root is included.',
              r'காரணித் தேற்றப்படி 2 ஒரு பூச்சியமாக்கி என்பதால் «x-2» ஒரு காரணி. «-5x=3x-8x» எனப் பிரித்துத் தொகுத்தால் இருபடிக் கோவையைக் காரணிப்படுத்தலாம். மூன்று காரணிகளின் பெருக்கல் அதே கோவையைத் தருவதால் எல்லா மூலங்களும் கணக்கில் கொள்ளப்பட்டுள்ளன.'),
        ], b('The roots are', 'மூலங்கள்', r'x=-\dfrac14,\ \dfrac23,\ 2')),

        q('2-i', [
            b(r'The rational-root theorem allows «\pm1» and «\pm\dfrac12». Factor after testing 1.',
              r'விகிதமுறு மூலத் தேற்றப்படி «\pm1», «\pm\dfrac12» ஆகியவை மட்டுமே சாத்தியம். 1-ஐச் சோதித்த பின் காரணிப்படுத்துக.',
              r'\begin{aligned}&2x^3-x^2-1\\ &\quad=(x-1)(2x^2+x+1)\end{aligned}'),
        ], [
            b(r'A reduced rational root has numerator dividing the constant term and denominator dividing the leading coefficient. The remaining quadratic has discriminant «1-8=-7», so it gives no real roots and therefore no rational roots.',
              r'சுருக்கிய விகிதமுறு மூலத்தின் தொகுதி மாறிலி உறுப்பின் வகுத்தியாகவும், பகுதி தலைமைக் கெழுவின் வகுத்தியாகவும் இருக்கும். மீதமுள்ள இருபடிக் கோவையின் பண்புகாட்டி «1-8=-7». அதற்கு மெய் மூலங்கள் இல்லாததால் விகிதமுறு மூலங்களும் இல்லை.'),
        ], b('The only rational root is', 'ஒரே விகிதமுறு மூலம்', r'x=1')),

        q('2-ii', [
            b(r'Both the constant term and leading coefficient are 1, so the only rational candidates are «\pm1». Test both.',
              r'மாறிலி உறுப்பும் தலைமைக் கெழுவும் 1 என்பதால் «\pm1» மட்டுமே விகிதமுறு மூலங்களாக இருக்க வாய்ப்புள்ளது. இரண்டையும் சோதிக்கவும்.',
              r'P(1)=1-3+1=-1', r'P(-1)=1+3+1=5'),
        ], [
            b('The rational-root theorem restricts the candidates. A candidate becomes a root only if substitution gives zero. Both candidates fail, which leaves open the possibility of irrational or non-real roots.',
              'விகிதமுறு மூலத் தேற்றம் சோதிக்க வேண்டிய மதிப்புகளைக் கட்டுப்படுத்துகிறது. பிரதியிட்டுப் பூச்சியம் கிடைத்தால் மட்டுமே அம் மதிப்பு ஒரு மூலம். இரு மதிப்புகளும் பொருந்தவில்லை. விகிதமுறா மூலங்களோ மெய்யல்லாத மூலங்களோ இருக்கலாம்.'),
        ], b('There are no rational roots.', 'விகிதமுறு மூலங்கள் இல்லை.')),

        q('3', [
            b(r'On the positive real domain with «n\ne0», set «t=x^{\frac{3}{2n}}>0». Multiply by «t».',
              r'«n\ne0» எனக் கொண்டு நேர்ம மெய்யெண் களத்தில் «t=x^{\frac{3}{2n}}>0» எனப் பிரதியிடுக. «t»-ஆல் பெருக்குக.',
              r'8t^2-63t-8=(t-8)(8t+1)=0', r't=8=2^3\implies x=2^{2n}'),
        ], [
            b(r'The negative exponent gives the reciprocal «\dfrac1t», so «x=0» is excluded. For nonzero integer «n», the reduced exponent has even denominator, so a negative base has no real value. The positive real solution is the one in both printed answer keys.',
              r'எதிர்ம அடுக்கு «\dfrac1t» என்ற பெருக்கல் தலைகீழியைத் தருவதால் «x=0» நீக்கப்படுகிறது. பூச்சியமற்ற முழு எண் «n»-க்கு சுருக்கிய அடுக்கின் பகுதி இரட்டைப்படை. எனவே எதிர்ம அடிமானத்திற்கு மெய் மதிப்பு கிடைக்காது. இரு விடைப் பட்டியல்களிலும் நேர்ம மெய்த் தீர்வே கொடுக்கப்பட்டுள்ளது.'),
            b(r'The printed question leaves the parameter domain open. For negative «x», a real rational power is possible if «\dfrac{3}{2n}=\dfrac pq» in lowest terms with odd positive «q». In that case the sign of «t» is «(-1)^p».',
              r'அச்சிட்ட வினாவில் அளவுருவின் களம் குறிப்பிடப்படவில்லை. «\dfrac{3}{2n}=\dfrac pq» என்பது சுருக்கிய பின்னமாகவும் «q» மிகை ஒற்றைப்படை எண்ணாகவும் இருந்தால் எதிர்ம «x»-க்கு மெய் விகிதமுறு அடுக்கை வரையறுக்கலாம். அப்போது «t»-ன் குறி «(-1)^p».'),
            b(r'An even «p» gives «t=8» and an odd «p» gives «t=-\dfrac18». Solving for the absolute value and taking the negative base gives:',
              r'«p» இரட்டைப்படை எனில் «t=8»; «p» ஒற்றைப்படை எனில் «t=-\dfrac18». அறுதி மதிப்பைக் கண்ட பின் எதிர்ம அடிமானத்தை எடுத்தால் கீழுள்ள தீர்வுகள் கிடைக்கும்.',
              r'p\equiv0\pmod2:\quad x=-4^n',
              r'p\equiv1\pmod2:\quad x=-4^{-n}'),
            b('Substitution checks the original difference.', 'மீண்டும் பிரதியிட்டால் கொடுத்த வித்தியாசம் கிடைக்கிறது.', r'8\cdot8-8\cdot\dfrac18=64-1=63'),
        ], b('For nonzero integer n, or when the domain is positive x, the solution is shown below. The extended working gives the additional negative-base cases.',
             'பூச்சியமற்ற முழு எண் n-க்கு அல்லது நேர்ம x களத்தில் தீர்வு கீழே உள்ளது. எதிர்ம அடிமானத்திற்குரிய கூடுதல் நிலைகள் விரிவான தீர்வில் உள்ளன.',
             r'x=4^n')),

        q('4', [
            b(r'For real radicals and defined fractions, require «a,b\ne0» and «\dfrac xa>0». Set «t=\sqrt{\dfrac xa}>0», so the other radical is «\dfrac1t».',
              r'வர்க்கமூலங்கள் மெய்யெண்களாகவும் பின்னங்கள் வரையறுக்கப்பட்டவையாகவும் இருக்க «a,b\ne0», «\dfrac xa>0» வேண்டும். «t=\sqrt{\dfrac xa}>0» எனப் பிரதியிட, மற்ற வர்க்கமூலம் «\dfrac1t» ஆகும்.'),
            b(r'Multiply by «t» and factor.', '«t»-ஆல் பெருக்கிக் காரணிப்படுத்துக.',
              r'\left(2t-\dfrac ba\right)\left(t-\dfrac{3a}{b}\right)=0', r't=\dfrac{b}{2a},\quad\dfrac{3a}{b}'),
        ], [
            b(r'Both candidate values of «t» are positive if «\dfrac ba>0» and negative if «\dfrac ba<0». Only positive candidates are valid because «t» is a positive square root. Recover «x» from «x=at^2». If both candidates coincide, list the value once.',
              r'«\dfrac ba>0» எனில் «t»-ன் இரு மதிப்புகளும் நேர்மம். «\dfrac ba<0» எனில் இரண்டும் எதிர்மம். «t» நேர்ம வர்க்கமூலம் என்பதால் நேர்ம மதிப்புகள் மட்டுமே பொருந்தும். «x=at^2» மூலம் «x»-ஐக் காண்க. இரு மதிப்புகளும் சமமானால் ஒருமுறை மட்டும் எழுதுக.'),
        ], b(r'If «\dfrac ba>0», the solutions are below. If «\dfrac ba<0», there is no real solution.',
             r'«\dfrac ba>0» எனில் தீர்வுகள் கீழே உள்ளன. «\dfrac ba<0» எனில் மெய்த் தீர்வு இல்லை.',
             r'x=\dfrac{b^2}{4a},\quad\dfrac{9a^3}{b^2}')),

        q('5-i', [
            b(r'The constant term excludes zero. Divide by «x^2» and set «t=x+\dfrac1x».',
              r'மாறிலி உறுப்பு பூச்சியமல்ல என்பதால் 0 ஒரு மூலமல்ல. «x^2»-ஆல் வகுத்து «t=x+\dfrac1x» எனப் பிரதியிடுக.',
              r'6(t^2-2)-35t+62=0', r'(2t-5)(3t-10)=0'),
            b(r'Back-substitute and clear the denominator «x».', 'மீண்டும் பிரதியிட்டு «x» என்ற பகுதியை நீக்குக.',
              r't=\dfrac52:\ (2x-1)(x-2)=0', r't=\dfrac{10}3:\ (3x-1)(x-3)=0'),
        ], [
            b(r'The coefficients at equal distances from the ends of the polynomial match. Dividing by «x^2» pairs powers with their reciprocals. Squaring «t» gives «t^2=x^2+2+\dfrac1{x^2}», which explains the subtraction of 2.',
              r'கோவையின் இரு முனைகளிலிருந்தும் சமத் தொலைவிலுள்ள கெழுக்கள் சமம். «x^2»-ஆல் வகுத்தால் அடுக்குகளும் அவற்றின் பெருக்கல் தலைகீழிகளும் சோடியாகின்றன. «t»-ஐ வர்க்கப்படுத்த «t^2=x^2+2+\dfrac1{x^2}» கிடைக்கும். இதனால்தான் 2-ஐக் கழிக்கிறோம்.'),
        ], b('The roots are', 'மூலங்கள்', r'x=\dfrac13,\ \dfrac12,\ 2,\ 3')),

        q('5-ii', [
            b(r'Group «x^4-1» and «3x^3-3x» and take out their common factor.',
              r'«x^4-1», «3x^3-3x» ஆகியவற்றைத் தொகுத்து அவற்றின் பொதுக் காரணியைப் பிரிக்கவும்.',
              r'(x^2-1)(x^2+3x+1)=0', r'x^2+3x+1=0', r'(2x+3)^2=5'),
        ], [
            b(r'The difference of squares gives «x^4-1=(x^2-1)(x^2+1)». The other group is «3x(x^2-1)». After factoring, either factor can be zero. Cancelling the common factor would lose the roots 1 and −1.',
              r'வர்க்கங்களின் வித்தியாசத்தால் «x^4-1=(x^2-1)(x^2+1)» கிடைக்கும். மற்ற தொகுதி «3x(x^2-1)». காரணிப்படுத்திய பின் ஏதாவது ஒரு காரணி பூச்சியமாக இருந்தால் போதும். பொதுக் காரணியால் வகுத்தால் 1, −1 ஆகிய மூலங்களை இழந்துவிடுவோம்.'),
        ], b('The roots are', 'மூலங்கள்', r'x=\pm1,\quad\dfrac{-3\pm\sqrt5}{2}')),

        q('6', [
            b(r'Set «t=2^x>0». Use «4^x=t^2» and «2^{x+2}=4t».',
              r'«t=2^x>0» எனப் பிரதியிடுக. «4^x=t^2», «2^{x+2}=4t» ஆகியவற்றைப் பயன்படுத்துக.',
              r't^2-12t+32=(t-4)(t-8)=0'),
        ], [
            b(r'Both values are positive powers of 2. The exponential «2^x» increases strictly, so each value gives exactly one real «x».',
              r'இரு மதிப்புகளும் 2-ன் நேர்ம அடுக்குகள். «2^x» கண்டிப்பாக அதிகரிப்பதால் ஒவ்வொரு மதிப்புக்கும் ஒரே ஒரு மெய் «x» கிடைக்கும்.',
              r'2^x=4=2^2,\quad 2^x=8=2^3'),
        ], b('The solutions are', 'தீர்வுகள்', r'x=2,\ 3')),

        q('7', [
            b(r'The coefficients read the same in reverse, so the reciprocal of a nonzero root is also a root. From «\dfrac13», obtain 3. Divide out both corresponding factors.',
              r'கெழுக்கள் முன்னோக்கு வரிசையிலும் பின்னோக்கு வரிசையிலும் ஒன்றே. எனவே பூச்சியமற்ற மூலத்தின் பெருக்கல் தலைகீழியும் ஒரு மூலம். «\dfrac13»-இலிருந்து 3 கிடைக்கும். அவற்றுக்குரிய இரு காரணிகளாலும் வகுக்கவும்.',
              r'(3x-1)(x-3)=3x^2-10x+3', r'2x^2+5x+2=(2x+1)(x+2)'),
        ], [
            b(r'For this polynomial, «x^4P(\dfrac1x)=P(x)» when «x\ne0». Thus a zero remains a zero under reciprocation. Multiplying the two quadratic factors recovers the original coefficients and accounts for all four roots.',
              r'«x\ne0» எனில் இக்கோவைக்கு «x^4P(\dfrac1x)=P(x)». எனவே ஒரு பூச்சியமாக்கியின் பெருக்கல் தலைகீழியும் பூச்சியமாக்கியே. இரு இருபடிக் காரணிகளைப் பெருக்கினால் கொடுத்த கெழுக்கள் கிடைக்கின்றன; நான்கு மூலங்களும் இதில் அடங்கும்.'),
        ], b('The roots are', 'மூலங்கள்', r'x=-2,\ -\dfrac12,\ \dfrac13,\ 3')),
    ]
