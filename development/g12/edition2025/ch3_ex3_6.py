"""Bilingual solutions for the Descartes’ rule questions in Exercise 3.6."""
from functools import partial

from content import block as b, pair, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch3-ex3-6-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1', [
            b(r'Count coefficient sign changes in «P(x)» and «P(-x)», skipping missing powers.',
              r'இல்லாத அடுக்குகளைத் தவிர்த்து «P(x)», «P(-x)» ஆகியவற்றின் கெழுக்களில் குறிமாற்றங்களை எண்ணுக.',
              r'P(x):\ +,-,+,-,+,+,+,+,+',
              r'P(-x):\ -,-,-,-,-,-,+,-,+'),
        ], [
            b(r'Descartes’ rule bounds the positive roots by the sign changes in «P(x)». The difference between the bound and the actual count is even. Positive roots of «P(-x)» correspond to negative roots of «P(x)».',
              r'டெஸ்கார்ட்டே விதிப்படி மிகையெண் மூலங்களின் அதிகபட்ச எண்ணிக்கை «P(x)»-இன் குறிமாற்றங்களின் எண்ணிக்கையாகும். அந்த எண்ணிக்கைக்கும் உண்மையான எண்ணிக்கைக்கும் உள்ள வேறுபாடு இரட்டைப்படை எண். «P(-x)»-இன் மிகையெண் மூலங்கள் «P(x)»-இன் குறையெண் மூலங்களாகும்.'),
            b('The positive count can be 4, 2, or 0. The negative count can be 3 or 1 from the sign rule.',
              'குறிமாற்ற விதியின்படி மிகையெண் மூலங்களின் எண்ணிக்கை 4, 2, 0 ஆகியவற்றில் ஒன்றாகவும், குறையெண் மூலங்களின் எண்ணிக்கை 3 அல்லது 1 ஆகவும் இருக்கலாம்.'),
        ], b('At most four positive roots and at most three negative roots.',
             'அதிகபட்சம் நான்கு மிகையெண் மூலங்களும் மூன்று குறையெண் மூலங்களும் இருக்கலாம்.')),
        q('2', [
            b(r'Call the two polynomials «P» and «Q». Each has coefficient signs «+,-,+». After replacing «x» by «-x», the signs are «+,+,+». Thus both have at most two positive zeros and no negative zeros.',
              r'இரு பல்லுறுப்புக்கோவைகளையும் «P», «Q» எனக் கொள்வோம். இரண்டின் கெழுக்களின் குறிகளும் «+,-,+». «x»-க்குப் பதில் «-x» எனப் பிரதியிடக் குறிகள் «+,+,+». எனவே இரண்டுக்கும் அதிகபட்சம் இரு மிகையெண் பூச்சியமாக்கிகள் இருக்கலாம்; குறையெண் பூச்சியமாக்கிகள் இல்லை.'),
            b(r'Factor «P» and complete the square for «Q» to locate the axes crossings.',
              r'அச்சு வெட்டுப்புள்ளிகளைக் காண «P»-ஐக் காரணிப்படுத்தி, «Q»-ஐ முழு வர்க்கமாக மாற்றுக.',
              r'P(x)=(x-2)(x-3)',
              r'Q(x)=\left(x-\dfrac52\right)^2+\dfrac{39}{4}'),
        ], [
            b(r'Both graphs are upward-opening parabolas with axis «x=\dfrac52». The graph of «Q» is the graph of «P» shifted up by 10 units. Completing the square shows that «P» has minimum «-\dfrac14», whereas «Q» stays above the horizontal axis.',
              r'இரு வரைபடங்களும் «x=\dfrac52» என்ற சமச்சீர் அச்சுடைய மேல்நோக்கித் திறக்கும் பரவளையங்கள். «P»-இன் வரைபடத்தை 10 அலகுகள் மேலே நகர்த்தினால் «Q»-இன் வரைபடம் கிடைக்கும். முழு வர்க்க முறையில் «P»-இன் குறைந்தபட்ச மதிப்பு «-\dfrac14» எனத் தெரிகிறது. «Q»-இன் வரைபடம் கிடைமட்ட அச்சுக்கு மேலேயே உள்ளது.'),
        ], b(r'Both bounds are 2 positive and 0 negative. The actual counts are two positive zeros for «P» and zero real zeros for «Q».',
             r'இரண்டுக்கும் மிகையெண் பூச்சியமாக்கிகளின் அதிகபட்ச எண்ணிக்கை 2; குறையெண் பூச்சியமாக்கிகளின் எண்ணிக்கை 0. உண்மையில் «P»-க்கு இரு மிகையெண் பூச்சியமாக்கிகள் உள்ளன; «Q»-க்கு மெய்யெண் பூச்சியமாக்கிகள் இல்லை.'),
          figure={'src':'descartes-parabolas.svg',
                  'alt':pair('P crosses the horizontal axis at (2, 0) and (3, 0). Q has minimum (2.5, 9.75) above that axis.',
                             'P கிடைமட்ட அச்சை (2, 0), (3, 0) ஆகிய புள்ளிகளில் வெட்டுகிறது. Q-இன் குறைந்தபட்சப் புள்ளி (2.5, 9.75) அச்சுக்கு மேலே உள்ளது.'),
                  'caption':b('The vertical scales differ. Both sketches use the same horizontal scale.',
                              'செங்குத்து அளவுகோல்கள் வேறுபடுகின்றன. இரு வரைபடங்களிலும் கிடைமட்ட அளவுகோல் ஒன்றே.',
                              r'P(x)=x^2-5x+6', r'Q(x)=x^2-5x+16')}),
        q('3', [
            b(r'Count two sign changes in «P(x)» and one in «P(-x)». The constant term is 1, so 0 is not a root.',
              r'«P(x)»-இல் இரு குறிமாற்றங்களும் «P(-x)»-இல் ஒரு குறிமாற்றமும் உள்ளன. மாறிலி உறுப்பு 1 என்பதால் 0 ஒரு மூலமல்ல.',
              r'P(x):\ +,-,+,+,+', r'P(-x):\ -,+,+,+,+'),
        ], [
            b('The real roots are positive, negative or zero. At most two are positive and at most one is negative, so at most three are real. A ninth-degree polynomial has nine complex roots when counted with multiplicity.',
              'மெய்யெண் மூலங்கள் மிகையெண், குறையெண் அல்லது பூச்சியமாக இருக்கலாம். அதிகபட்சம் இரு மிகையெண் மூலங்களும் ஒரு குறையெண் மூலமும் இருப்பதால் மெய்யெண் மூலங்கள் அதிகபட்சம் மூன்று. ஒன்பதாம் படிக் கோவைக்கு மடங்குகளுடன் எண்ணும்போது ஒன்பது கலப்பெண் மூலங்கள் உள்ளன.'),
        ], b('There are at least six non-real solutions, counted with multiplicity.',
             'மடங்குகளுடன் எண்ணும்போது குறைந்தபட்சம் ஆறு மெய்யற்ற கலப்பெண் தீர்வுகள் உள்ளன.', r'9-(2+1)=6')),
        q('4', [
            b('Take out the common seventh power and factor the remaining quadratic.',
              'ஏழாம் அடுக்கைப் பொதுக் காரணியாகப் பிரித்து, மீதமுள்ள இருபடிக் கோவையைக் காரணிப்படுத்துக.',
              r'x^7(x^2-5x-14)=0', r'x^7(x-7)(x+2)=0'),
        ], [
            b(r'The factor «x^7» contributes 0 with multiplicity seven. Zero is neither positive nor negative. The two linear factors each contribute one root, so the sign counts are exact.',
              r'«x^7» என்ற காரணி மடங்கு ஏழுடைய பூச்சிய மூலத்தைத் தருகிறது. பூச்சியம் மிகையெண்ணும் குறையெண்ணும் அல்ல. இரு நேரிய காரணிகளும் ஒவ்வொரு மூலத்தைத் தருவதால் குறிகளின்படி எண்ணிக்கை துல்லியமானது.'),
        ], b('One positive root and one negative root.', 'ஒரு மிகையெண் மூலமும் ஒரு குறையெண் மூலமும் உள்ளன.', r'x=7,\quad x=-2')),
        q('5', [
            b('Factor out the common first power.', 'பொதுவான முதல் அடுக்கைப் பிரிக்கவும்.',
              r'\begin{aligned}P(x)&=x(x^8+9x^6+7x^4\\ &\qquad{}+5x^2+3)\end{aligned}'),
            b('Every even power is nonnegative for real inputs. With the positive constant 3, the bracket is always positive.',
              'மெய்யெண் உள்ளீடுகளுக்கு இரட்டைப்படை அடுக்குகள் எதிர்மமாகாது. 3 என்ற நேர்ம மாறிலியும் இருப்பதால் அடைப்புக்குறிக்குள் உள்ள மதிப்பு எப்போதும் நேர்மமாகும்.'),
        ], [
            b(r'Only the factor «x» can vanish for real inputs. Since the bracket is 3 at zero, the zero has multiplicity one. The degree is nine, leaving eight non-real zeros counted with multiplicity.',
              r'மெய்யெண் உள்ளீடுகளில் «x» என்ற காரணி மட்டுமே பூச்சியமாக முடியும். பூச்சியத்தில் அடைப்புக்குறிக்குள் உள்ள மதிப்பு 3 என்பதால் பூச்சிய மூலத்தின் மடங்கு ஒன்று. படி ஒன்பது என்பதால் மடங்குகளுடன் எண்ணினால் எட்டு மெய்யற்ற கலப்பெண் பூச்சியமாக்கிகள் உள்ளன.'),
        ], b('There is one real zero at 0. The eight remaining zeros are non-real when counted with multiplicity.',
             '0 என்ற ஒரே மெய்யெண் பூச்சியமாக்கி உள்ளது. மடங்குகளுடன் எண்ணும்போது எஞ்சிய எட்டு பூச்சியமாக்கிகளும் மெய்யற்றவை.')),
    ]
