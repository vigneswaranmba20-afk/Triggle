"""Rate models, including a wording difference in the raindrop problem."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch10-ex10-2-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1-i',[b('Take time as the independent variable. Decay makes the rate of change negative.',
                    'காலத்தைச் சாரா மாறியாகக் கொள்க. சிதைவினால் மாறுபாட்டு வீதம் எதிர்மம்.',
                    r'Q=Q(t),\quad k>0')],
          [b('The magnitude of the loss per unit time is the positive constant times the amount remaining. Subtract the loss to obtain the signed rate of change.',
             'ஓர் அலகு காலத்தில் குறையும் அளவு, எஞ்சிய அளவுக்கும் நேர்ம மாறிலிக்கும் உள்ள பெருக்கல். குறைவை எதிர்மமாகக் குறித்தால் குறியுடனான மாறுபாட்டு வீதம் கிடைக்கும்.'),
           b(r'Both printed keys write «dQ/dt=kQ». With that convention the decay constant k in the key is negative.',
             r'இரு அச்சு விடைக்குறிப்புகளும் «dQ/dt=kQ» எனத் தருகின்றன. அந்தக் குறியீட்டு மரபில் விடைக்குறிப்பிலுள்ள சிதைவு மாறிலி k எதிர்மமானது.')],
          b('The differential equation is', 'வகைக்கெழுச் சமன்பாடு',r'\dfrac{dQ}{dt}=-kQ')),
        q('1-ii',[b('Multiply the population by the difference from the stated limit.',
                     'மக்கள் தொகையைக் குறிப்பிட்ட எல்லையிலிருந்து அதன் வேறுபாட்டால் பெருக்குக.',
                     r'P=P(t),\quad k>0')],
          [b('There are two factors. If the population is zero, or if it equals the stated limit, the model gives no change. Between these values both factors are positive.',
             'இரு காரணிகள் உள்ளன. மக்கள் தொகை பூச்சியமாகவோ குறிப்பிட்ட எல்லைக்குச் சமமாகவோ இருந்தால் இந்த மாதிரியில் மாற்றமில்லை. இவ்விரு மதிப்புகளுக்கு இடையில் இரு காரணிகளும் நேர்மம்.')],
          b('The differential equation is', 'வகைக்கெழுச் சமன்பாடு',
            r'\dfrac{dP}{dt}=kP(500000-P)')),
        q('1-iii',[b('Pressure is a function of temperature. Direct proportionality supplies a numerator factor and inverse proportionality supplies a denominator.',
                      'அழுத்தம் வெப்பநிலையின் சார்பு. நேர்விகிதத்தால் தொகுதியில் ஒரு காரணி வரும்; எதிர்விகிதத்தால் பகுதியில் ஒரு காரணி வரும்.',
                      r'P=P(T),\quad T\ne0')],
          [b('Use pressure to the first power in the numerator and temperature squared in the denominator. The derivative is with respect to temperature.',
             'தொகுதியில் அழுத்தத்தின் முதல் அடுக்கையும் பகுதியில் வெப்பநிலையின் வர்க்கத்தையும் பயன்படுத்துக. வகைக்கெழு வெப்பநிலையைப் பொறுத்தது.')],
          b('The differential equation is', 'வகைக்கெழுச் சமன்பாடு',r'\dfrac{dP}{dT}=\dfrac{kP}{T^2}')),
        q('1-iv',[b(r'Let «A(t)» be the balance in rupees and t the time in years. Add interest and the continuous payment.',
                     r'«A(t)» என்பது ரூபாயிலான சேமிப்புத் தொகை; t காலம் ஆண்டுகளில். வட்டியையும் தொடர் வரவையும் கூட்டுக.',
                     r'0.08A=\dfrac2{25}A')],
          [b('Interest is always calculated on the current balance, so that part of the annual rate depends on the balance. The external payment adds the same rate of 400 rupees per year regardless of the balance.',
             'நடப்புத் தொகையின் மீதே வட்டி கணக்கிடப்படுவதால் ஆண்டு வீதத்தின் அந்தப் பகுதி தொகையைச் சார்ந்தது. வெளி வரவு தொகையைச் சாராமல் ஆண்டுக்கு 400 ரூபாய் என்ற நிலையான வீதத்தில் கூடுகிறது.')],
          b('The differential equation is', 'வகைக்கெழுச் சமன்பாடு',r'\dfrac{dA}{dt}=\dfrac2{25}A+400')),
        q('2',[b('Write the spherical volume V and surface area S, and differentiate in time.',
                  'கோளத்தின் கனஅளவு V, வளைபரப்பு S ஆகியவற்றை எழுதி காலத்தைப் பொறுத்து வகையிடுக.',
                  r'V=\dfrac43\pi r^3,\quad S=4\pi r^2',
                  r'V^{\prime}=4\pi r^2r^{\prime}',r'S^{\prime}=8\pi r r^{\prime}')],
          [b(r'In English the volume loss is proportional to the surface area itself, yielding «V^{\prime}=-kS». In Tamil the loss is proportional to the rate at which surface area decreases, giving «V^{\prime}=kS^{\prime}» if both rates are signed.',
             r'தமிழ் வினாவில் ஆவியாகும் வீதம் வளைபரப்பின் மாறுவீதத்திற்கு நேர்விகிதம். இரண்டையும் குறியுடன் எழுதினால் «V^{\prime}=kS^{\prime}». ஆங்கில வினா வளைபரப்பையே குறிப்பிடுவதால் «V^{\prime}=-kS».'),
           b('The literal Tamil model implies that volume minus k times area stays constant. A positive continuous radius with this property remains constant, because the resulting cubic takes a fixed value at only finitely many radii.',
             'தமிழ் வினாவை அப்படியே எடுத்தால் கனஅளவிலிருந்து k மடங்கு வளைபரப்பைக் கழித்த மதிப்பு மாறாது. இந்த முப்படிக் கோவை ஒரே மதிப்பை முடிவுறு எண்ணிக்கையிலான ஆரங்களில் மட்டுமே பெறும். எனவே தொடர்ச்சியான மிகை ஆரம் மாறிலியாகவே இருக்கும்.')],
          b('The printed answer follows the English model. The literal Tamil model gives the second equation.',
            'அச்சிட்ட விடை ஆங்கில மாதிரியைப் பின்பற்றுகிறது. தமிழ் வினாவை அப்படியே எடுத்தால் இரண்டாவது சமன்பாடு கிடைக்கும்.',
            r'r^{\prime}=-k',r'(r-2k)r^{\prime}=0',r'k>0,\quad r>0')),
    ]
