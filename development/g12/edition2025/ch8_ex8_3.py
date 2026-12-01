"""Bilingual two-variable limits and continuity."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch8-ex8-3-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    origin = r'\lim_{(x,y)\to(0,0)}'
    return [
        q('1', [b('The denominator is at least 3, so substitute the two coordinates.',
                  'பகுதி குறைந்தது 3. எனவே இரு ஆயத்தொலைவுகளையும் பிரதியிடுக.',
                  r'g(1,2)=\dfrac{3-2}{1+4+3}=\dfrac18')],
          [b('Polynomials in two variables are continuous. Their quotient is continuous wherever the denominator is nonzero. Thus either variable may approach its target along any path, and the limit is still the value obtained by substitution.',
             'இரு மாறிப் பல்லுறுப்புக்கோவைகள் தொடர்ச்சியானவை. பகுதி பூச்சியமற்ற இடங்களில் அவற்றின் விகிதமும் தொடர்ச்சியானது. எனவே எந்தப் பாதையில் குறித்த புள்ளியை அணுகினாலும், பிரதியீட்டில் கிடைத்த மதிப்பே எல்லை.')],
          b('The limit is one eighth.', 'எல்லை மதிப்பு எட்டில் ஒரு பங்கு.', r'\dfrac18')),
        q('2', [b('The numerator tends to zero and the denominator tends to two. Take the cosine of their limiting quotient.',
                  'தொகுதி பூச்சியத்தையும் பகுதி 2-ஐயும் அணுகுகின்றன. அவற்றின் எல்லை விகிதத்தின் கொசைனைக் காண்க.',
                  r'\dfrac{x^3+y^2}{x+y+2}\longrightarrow0')],
          [b('The denominator stays nonzero near the origin by continuity. The inner quotient approaches zero along every path, and cosine is continuous at zero.',
             'தொடர்ச்சி காரணமாக ஆதிக்கு அருகில் பகுதி பூச்சியமாவதில்லை. உள் விகிதம் எல்லாப் பாதைகளிலும் பூச்சியத்தை அணுகுகிறது. கொசைன் சார்பு பூச்சியத்தில் தொடர்ச்சியானது.')],
          b('The limit is one.', 'எல்லை மதிப்பு 1.', r'\cos0=1')),
        q('3', [b(r'On the real domain, «x,y\ge0» and «x\ne y». Factor the numerator and cancel the radical difference.',
                  r'மெய்ச் சார்பகத்தில் «x,y\ge0», «x\ne y». தொகுதியைக் காரணிப்படுத்தி வர்க்கமூலங்களின் வித்தியாசத்தை நீக்குக.',
                  r'y^2-xy=-y(x-y)',
                  r'x-y=(\sqrt x-\sqrt y)(\sqrt x+\sqrt y)',
                  r'f(x,y)=-y(\sqrt x+\sqrt y)')],
          [b(r'Cancellation uses «x\ne y», which is already required by the original denominator. As a point in this domain approaches the origin, both square roots and the factor «y» approach zero. The diagonal is outside the domain of the printed quotient.',
             r'மூலப் பகுதி பூச்சியமாகாதிருக்கவே «x\ne y» தேவை. அதனால் பொதுக் காரணியை நீக்கலாம். இச்சார்பகத்தின் வழியாக ஆதியை அணுகும்போது இரு வர்க்கமூலங்களும் «y» என்ற காரணியும் பூச்சியத்தை அணுகுகின்றன. அச்சிட்ட விகிதத்தின் சார்பகத்தில் மூலைவிட்டம் அடங்காது.')],
          b('The limit through the domain is zero.', 'சார்பகத்தின் வழியான எல்லை மதிப்பு பூச்சியம்.', origin+r'f(x,y)=0')),
        q('4', [b(r'On «y\ne0» write the inner quotient as a product and take the limits of its factors.',
                  r'«y\ne0» எனில் உள் விகிதத்தைப் பெருக்கலாக எழுதி, அதன் காரணிகளின் எல்லைகளை எடுக்கவும்.',
                  r'e^x\longrightarrow1,\qquad \dfrac{\sin y}{y}\longrightarrow1')],
          [b('Use the standard sine limit with the angle in radians. The product tends to one whenever both coordinates tend to zero within the domain, and cosine preserves that limit by continuity.',
             'கோணத்தை ரேடியனில் கொண்டு சைனின் அடிப்படை எல்லையைப் பயன்படுத்துக. சார்பகத்திற்குள் இரு ஆயத்தொலைவுகளும் பூச்சியத்தை அணுகும்போது பெருக்கல் 1-ஐ அணுகும். கொசைனின் தொடர்ச்சியால் அந்த மதிப்பின் கொசைன் எல்லையாகும்.')],
          b('The limit is the cosine of one radian.', 'எல்லை மதிப்பு ஒரு ரேடியனின் கொசைன்.', r'\cos(1)')),
        q('5-i', [b(r'For «m\ne0», substitute «y=mx» and cancel the common factor.',
                    r'«m\ne0» எனில் «y=mx» எனப் பிரதியிட்டுப் பொதுக் காரணியை நீக்குக.',
                    r'g(x,mx)=\dfrac{mx^3}{x^4+m^2x^2}',
                    r'g(x,mx)=\dfrac{mx}{x^2+m^2}\longrightarrow0')],
          [b(r'If «m=0», then «y=0» and the numerator vanishes away from the origin. The vertical line «x=0», which the stated family does not include, also gives zero. Agreement along lines alone cannot prove a two-variable limit.',
             r'«m=0» எனில் «y=0». ஆதியைத் தவிர நேர்கோட்டின் மற்ற புள்ளிகளில் தொகுதி பூச்சியம். கொடுத்த குடும்பத்தில் அடங்காத «x=0» என்ற செங்குத்துக் கோட்டிலும் மதிப்பு பூச்சியம். நேர்கோடுகளில் மட்டும் எல்லைகள் ஒன்றாக இருந்தால் இரு மாறி எல்லையை நிறுவ இயலாது.')],
          b('The limit along each specified line is zero.', 'குறிப்பிட்ட ஒவ்வொரு நேர்கோட்டுப் பாதையிலும் எல்லை பூச்சியம்.', '0')),
        q('5-ii', [b(r'Substitute «y=kx^2» and cancel the fourth power for «x\ne0».',
                     r'«y=kx^2» எனப் பிரதியிட்டு, «x\ne0» எனில் நான்காம் அடுக்கைப் பொதுக் காரணியாக நீக்குக.',
                     r'g(x,kx^2)=\dfrac{kx^4}{x^4+k^2x^4}',
                     r'g(x,kx^2)=\dfrac{k}{1+k^2}')],
          [b(r'The result is constant on each parabola away from the origin. For «k=1» this limit is «1/2», whereas the horizontal line gives zero. These two paths disprove the unrestricted limit.',
             r'ஆதியைத் தவிர ஒவ்வொரு பரவளையத்திலும் மதிப்பு மாறிலி. «k=1» எனில் எல்லை «1/2». கிடைமட்டக் கோட்டில் எல்லை பூச்சியம். இரு பாதைகளில் வெவ்வேறு மதிப்புகள் கிடைப்பதால் பொதுவான எல்லை இல்லை.')],
          b('The parabolic path limit is', 'பரவளையப் பாதையின் எல்லை மதிப்பு', r'\dfrac{k}{1+k^2}')),
        q('6', [b('Both numerator and denominator are polynomials and the denominator is always positive.',
                  'தொகுதியும் பகுதியும் பல்லுறுப்புக்கோவைகள். பகுதி எப்போதும் நேர்மம்.',
                  r'y^2+1\ge1>0')],
          [b('A square of a real number cannot be negative. Adding one therefore rules out division by zero at every real pair, and the quotient rule for continuous functions applies at each pair.',
             'மெய்யெண்ணின் வர்க்கம் குறையெண்ணாகாது. அதனுடன் 1-ஐக் கூட்டினால் எந்த மெய்யெண் சோடியிலும் பகுதி பூச்சியமாகாது. எனவே ஒவ்வொரு சோடியிலும் தொடர்ச்சியான சார்புகளின் விகித விதி பொருந்துகிறது.')],
          b('The function is continuous on the entire real plane.',
            'சார்பு மெய்யெண் தளம் முழுவதும் தொடர்ச்சியானது.', r'\mathbb{R}^2')),
        q('7', [b(r'For «x\ne0», factor the quotient. Its factors tend to one independently.',
                  r'«x\ne0» எனில் விகிதத்தைப் பெருக்கலாக எழுதுக. அதன் காரணிகள் தனித்தனியாக 1-ஐ அணுகுகின்றன.',
                  r'e^y\longrightarrow1,\qquad \dfrac{\sin x}{x}\longrightarrow1')],
          [b('The limit at the origin uses points in the given domain. Along any such approach, the exponential factor depends only on the second coordinate and the sine quotient only on the first. Their product tends to the assigned origin value.',
             'ஆதியில் எல்லையைக் காண கொடுக்கப்பட்ட சார்பகத்திலுள்ள புள்ளிகளைப் பயன்படுத்த வேண்டும். அத்தகைய எந்த அணுகலிலும் அடுக்குக்குறிச் சார்பு இரண்டாம் ஆயத்தொலைவை மட்டும் சார்ந்தது; சைன் விகிதம் முதலாம் ஆயத்தொலைவை மட்டும் சார்ந்தது. அவற்றின் பெருக்கல் ஆதியில் கொடுத்த மதிப்பை அணுகுகிறது.')],
          b('The limit equals the assigned value, so the function is continuous at the origin.',
            'எல்லை மதிப்பு ஆதியில் கொடுத்த மதிப்புக்குச் சமம். எனவே சார்பு ஆதியில் தொடர்ச்சியானது.',
            origin+r'g(x,y)=g(0,0)=1')),
    ]
