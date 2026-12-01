"""Repeated integration by parts and inverse trigonometric substitutions."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch9-ex9-4-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1',[b('Take the polynomial as the differentiated factor in repeated integration by parts.',
                  'மீண்டும் மீண்டும் பகுதித் தொகையிடும்போது பல்லுறுப்புக்கோவையை வகையிடும் காரணியாகக் கொள்க.',
                  r'(x^3)^{\prime}=3x^2,\quad(x^3)^{\prime\prime}=6x',
                  r'(x^3)^{\prime\prime\prime}=6',
                  r'F=-\dfrac{e^{-2x}}8(4x^3+6x^2+6x+3)')],
          [b(r'The successive primitives of the exponential divide by «-2» each time. Bernoulli’s formula alternates signs, and the polynomial derivative becomes zero after the cubic has been differentiated four times. Evaluate the resulting primitive at both endpoints.',
             r'அடுக்குக்குறிச் சார்பின் அடுத்தடுத்த எதிர்வகைக்கெழுக்களைக் காண ஒவ்வொரு முறையும் «-2»-ஆல் வகுக்கவும். பெர்னோலி சூத்திரத்தில் குறிகள் மாறி வருகின்றன. முப்படிச் சார்பை நான்குமுறை வகையிட்டால் பூச்சியம் கிடைக்கும். கிடைத்த எதிர்வகைக்கெழுவை இரு முனைகளிலும் மதிப்பிடுக.')],
          b('Subtract the lower endpoint value.', 'கீழ் முனை மதிப்பைக் கழிக்கவும்.',
            r'I=\dfrac38-\dfrac{19}{8}e^{-2}')),
        q('2',[b('Substitute inverse tangent as the new variable, then integrate by parts.',
                  'நேர்மாறு டேன்ஜென்ட்டைப் புதிய மாறியாகப் பிரதியிட்டுப் பகுதித் தொகையிடுக.',
                  r't=\tan^{-1}x,\quad dt=\dfrac{dx}{1+x^2}',
                  r'I=\int_0^{\pi/4}t\sin(3t)\,dt',
                  r'F(t)=-\dfrac{t\cos(3t)}3+\dfrac{\sin(3t)}9')],
          [b('The new upper endpoint is the principal inverse tangent of one. Integration by parts differentiates the linear factor and integrates the sine. At the upper endpoint the cosine is negative and the sine positive, so both evaluated terms are positive.',
             'புதிய மேல் எல்லை 1-இன் முதன்மை நேர்மாறு டேன்ஜென்ட். பகுதித் தொகையிடலில் நேரியல் காரணியை வகையிட்டு சைனைத் தொகையிடுக. மேல் எல்லையில் கொசைன் எதிர்மம், சைன் நேர்மம் என்பதால் மதிப்பிட்ட இரு உறுப்புகளும் நேர்மம்.')],
          b('The integral is', 'தொகையீட்டு மதிப்பு',
            r'I=\dfrac1{\sqrt2}\left(\dfrac\pi{12}+\dfrac19\right)')),
        q('3',[b('Substitute inverse sine and apply integration by parts.',
                  'நேர்மாறு சைனைப் பிரதியிட்டுப் பகுதித் தொகையிடுக.',
                  r't=\sin^{-1}x,\quad dt=\dfrac{dx}{\sqrt{1-x^2}}',
                  r'I=\int_0^{\pi/4}te^t\,dt',r'F(t)=e^t(t-1)')],
          [b('The upper bound is the sine of pi over four. The principal inverse sine returns that angle. Integrating the exponential leaves it unchanged; differentiating the linear factor produces one. At zero the primitive has value minus one.',
             'மேல் எல்லை பையில் நான்கில் ஒரு பங்கின் சைன். முதன்மை நேர்மாறு சைன் அந்தக் கோணத்தைத் தருகிறது. அடுக்குக்குறிச் சார்பைத் தொகையிட்டால் அதுவே கிடைக்கும்; நேரியல் காரணியை வகையிட்டால் 1. பூச்சியத்தில் எதிர்வகைக்கெழுவின் மதிப்பு −1.')],
          b('The integral is', 'தொகையீட்டு மதிப்பு',
            r'I=1+e^{\pi/4}\left(\dfrac\pi4-1\right)')),
        q('4',[b('Integrate the cosine factor successively and differentiate the square.',
                  'கொசைன் காரணியை அடுத்தடுத்துத் தொகையிட்டு வர்க்கத்தை வகையிடுக.',
                  r'v_1=\dfrac{\sin 2x}2,\quad v_2=-\dfrac{\cos 2x}4',
                  r'v_3=-\dfrac{\sin 2x}8',
                  r'F=x^2v_1-2xv_2+2v_3')],
          [b('The polynomial derivatives are twice x, then two, then zero. At both endpoints the sine terms vanish. The factor x makes the cosine term zero at the lower endpoint, and the cosine at the upper endpoint is minus one.',
             'பல்லுறுப்புக்கோவையின் வகைக்கெழுக்கள் முறையே x-இன் இருமடங்கு, 2, பூச்சியம். இரு முனைகளிலும் சைன் உறுப்புகள் பூச்சியம். கீழ் முனையில் x காரணி கொசைன் உறுப்பைப் பூச்சியமாக்குகிறது. மேல் முனையில் கொசைன் −1.')],
          b('The integral is', 'தொகையீட்டு மதிப்பு',r'I=-\dfrac\pi4')),
    ]
