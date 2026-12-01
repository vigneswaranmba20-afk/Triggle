"""Trigonometric integrals transformed to a convergent infinite interval."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch9-ex9-5-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    substitute=b('Substitute tangent on the interval below the upper endpoint.',
                 'மேல் முனைக்குக் கீழுள்ள இடைவெளியில் டேன்ஜென்ட்டைப் பிரதியிடுக.',
                 r't=\tan x,\quad dx=\dfrac{dt}{1+t^2}')
    return [
        q('1-i',[substitute,b('Express the squared cosine using the new variable.',
                               'கொசைன் வர்க்கத்தைப் புதிய மாறியால் எழுதுக.',
                               r'\cos^2x=\dfrac1{1+t^2}',r'I=\int_0^\infty\dfrac{dt}{t^2+6}')],
          [b('The original integrand is continuous at the upper endpoint. Tangent tends to positive infinity there, so the transformed integral is evaluated as a limit. The scaled inverse tangent approaches half pi.',
             'மூலத் தொகையிடப்படும் சார்பு மேல் முனையில் தொடர்ச்சியானது. அங்கு டேன்ஜென்ட் நேர்ம முடிவிலியை அணுகுவதால் மாற்றிய தொகையீட்டை எல்லையாக மதிப்பிடுக. அளவுமாற்றிய நேர்மாறு டேன்ஜென்ட் அரைப் பையை அணுகுகிறது.')],
          b('The limiting value is', 'எல்லை மதிப்பு',
            r'I=\dfrac1{\sqrt6}\left[\tan^{-1}\dfrac{t}{\sqrt6}\right]_0^\infty',
            r'I=\dfrac\pi{2\sqrt6}')),
        q('1-ii',[substitute,b('Express the squared sine using the new variable.',
                                'சைன் வர்க்கத்தைப் புதிய மாறியால் எழுதுக.',
                                r'\sin^2x=\dfrac{t^2}{1+t^2}',r'I=\int_0^\infty\dfrac{dt}{5+9t^2}')],
          [b(r'The two terms in the old denominator share the factor «1/(1+t^2)» after substitution. The same factor occurs in the differential and cancels. Rescale «u=3t/\sqrt5» to obtain the inverse-tangent integral.',
             r'பிரதியிட்டபின் «1/(1+t^2)» பழைய பகுதியின் பொதுக் காரணி. வகையீட்டிலும் அதே காரணி இருப்பதால் நீங்குகிறது. «u=3t/\sqrt5» என அளவுமாற்றினால் நேர்மாறு டேன்ஜென்ட் தொகையீடு கிடைக்கும்.')],
          b('The limiting value is', 'எல்லை மதிப்பு',
            r'I=\dfrac1{3\sqrt5}\int_0^\infty\dfrac{du}{1+u^2}=\dfrac\pi{6\sqrt5}')),
    ]
