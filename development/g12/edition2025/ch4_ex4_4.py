"""Bilingual principal values for the reciprocal trigonometric functions."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch4-ex4-4-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1-i', [b(r'For the angle «\theta» with the given secant, take the reciprocal to obtain its cosine.',
                    r'கொடுத்த சீகண்ட் மதிப்புடைய கோணம் «\theta» என்க. பெருக்கல் தலைகீழியை எடுத்துக் கொசைன் மதிப்பைப் பெறுக.',
                    r'\cos\theta=\dfrac{\sqrt3}{2}=\cos\dfrac\pi6')],
          [b(r'Inverse secant uses «[0,\pi]\setminus\{\dfrac\pi2\}». The angle «\dfrac\pi6» is in that range and its secant equals the original argument.',
             r'நேர்மாறு சீகண்டின் வீச்சகம் «[0,\pi]\setminus\{\dfrac\pi2\}». «\dfrac\pi6» அவ்வீச்சகத்தில் உள்ளது. அதன் சீகண்ட் மதிப்பு கொடுத்த உள்ளீட்டிற்குச் சமம்.')],
          b('The principal value is', 'முதன்மை மதிப்பு',r'\dfrac\pi6')),
        q('1-ii', [b(r'Find the angle in «(0,\pi)» with cotangent «\sqrt3». Its tangent is the reciprocal.',
                     r'«(0,\pi)»-இல் «\sqrt3» கோடான்ஜெண்ட் மதிப்புடைய கோணத்தைக் காண்க. தொடுகோட்டு மதிப்பு அதன் பெருக்கல் தலைகீழி.',
                     r'\tan\theta=\dfrac1{\sqrt3}=\tan\dfrac\pi6')],
          [b(r'Cotangent is positive on the acute part of the principal interval. The angle «\dfrac\pi6» lies there and has the required cotangent.',
             r'முதன்மை இடைவெளியின் குறுங்கோணப் பகுதியில் கோடான்ஜெண்ட் மிகையெண். «\dfrac\pi6» அந்தப் பகுதியில் உள்ளது. அதன் கோடான்ஜெண்ட் மதிப்பு கொடுத்த மதிப்பே.')],
          b('The principal value is', 'முதன்மை மதிப்பு',r'\dfrac\pi6')),
        q('1-iii', [b(r'Take the reciprocal of the given cosecant to find the sine.',
                      r'கொடுத்த கொசீகண்ட் மதிப்பின் பெருக்கல் தலைகீழியை எடுத்துச் சைன் மதிப்பைக் காண்க.',
                      r'\sin\theta=-\dfrac1{\sqrt2}=\sin\left(-\dfrac\pi4\right)')],
          [b(r'The principal range is «[-\dfrac\pi2,\dfrac\pi2]\setminus\{0\}». The negative angle «-\dfrac\pi4» lies in it. Checking its reciprocal sine gives the original cosecant.',
             r'முதன்மை வீச்சகம் «[-\dfrac\pi2,\dfrac\pi2]\setminus\{0\}». குறைக் கோணமான «-\dfrac\pi4» அதில் உள்ளது. அதன் சைனின் பெருக்கல் தலைகீழி கொடுத்த கொசீகண்ட் மதிப்பைத் தருகிறது.')],
          b('The principal value is', 'முதன்மை மதிப்பு',r'-\dfrac\pi4')),
        q('2-i', [b(r'The inverse tangent is «\dfrac\pi3». The inverse secant has cosine «-\dfrac12», so its principal value is «\dfrac{2\pi}3».',
                     r'நேர்மாறு தொடுகோட்டு மதிப்பு «\dfrac\pi3». நேர்மாறு சீகண்ட் தரும் கோணத்தின் கொசைன் «-\dfrac12». எனவே அதன் முதன்மை மதிப்பு «\dfrac{2\pi}3».',
                     r'\dfrac\pi3-\dfrac{2\pi}3=-\dfrac\pi3')],
          [b(r'The tangent of «\dfrac\pi3» is positive. For the negative secant, choose the angle with negative cosine in «[0,\pi]», excluding the point where cosine is zero.',
             r'«\dfrac\pi3»-ன் தொடுகோட்டு மதிப்பு மிகையெண். குறையெண் சீகண்டுக்கு, கொசைன் பூச்சியமாகும் புள்ளியை நீக்கி «[0,\pi]»-இல் குறையெண் கொசைன் மதிப்புடைய கோணத்தைத் தேர்ந்தெடுக்கவும்.')],
          b('The value is', 'மதிப்பு',r'-\dfrac\pi3')),
        q('2-ii', [b(r'The first two principal values are «-\dfrac\pi2» and «\dfrac\pi3». Since cotangent 2 is positive, its principal angle is acute and has tangent «\dfrac12».',
                      r'முதல் இரு முதன்மை மதிப்புகள் «-\dfrac\pi2», «\dfrac\pi3». கோடான்ஜெண்ட் 2 மிகையெண் என்பதால் முதன்மைக் கோணம் குறுங்கோணம்; அதன் தொடுகோட்டு மதிப்பு «\dfrac12».',
                      r'\theta=\tan^{-1}\left(\dfrac12\right)-\dfrac\pi6')],
          [b(r'The difference «\theta» is within «(-\dfrac\pi2,\dfrac\pi2)». Apply the tangent difference formula and then recover the angle with inverse tangent.',
             r'கோணங்களின் வித்தியாசம் «\theta» என்பது «(-\dfrac\pi2,\dfrac\pi2)»-இல் உள்ளது. தொடுகோட்டு வித்தியாசச் சூத்திரத்தைப் பயன்படுத்திப் பின்னர் நேர்மாறு சார்பால் கோணத்தைப் பெறுக.',
             r'\tan\theta=\dfrac{\sqrt3-2}{2\sqrt3+1}')],
          b('The value is', 'மதிப்பு',r'\tan^{-1}\!\left(\dfrac{\sqrt3-2}{2\sqrt3+1}\right)')),
        q('2-iii', [b(r'Cotangent 1 gives «\dfrac\pi4». The inverse sine gives «-\dfrac\pi3». A secant of «-\sqrt2» gives cosine «-\dfrac1{\sqrt2}», so choose «\dfrac{3\pi}4».',
                       r'கோடான்ஜெண்ட் 1 தரும் கோணம் «\dfrac\pi4». நேர்மாறு சைன் தரும் கோணம் «-\dfrac\pi3». «-\sqrt2» சீகண்ட் மதிப்பின் கொசைன் «-\dfrac1{\sqrt2}» என்பதால் «\dfrac{3\pi}4»-ஐத் தேர்ந்தெடுக்கவும்.',
                       r'\dfrac\pi4-\dfrac\pi3-\dfrac{3\pi}4=-\dfrac{5\pi}6')],
          [b(r'Check the individual angles in their own principal ranges before combining them. The negative secant input «-\sqrt2» gives the angle «\dfrac{3\pi}4», which the expression subtracts.',
             r'கோணங்களை இணைக்கும் முன் ஒவ்வொன்றும் அதற்குரிய முதன்மை வீச்சகத்தில் இருப்பதைச் சரிபார்க்கவும். குறையெண் சீகண்ட் உள்ளீடு «-\sqrt2» தரும் «\dfrac{3\pi}4» கோணம் கோவையில் கழிக்கப்படுகிறது.')],
          b('The value is', 'மதிப்பு',r'-\dfrac{5\pi}6')),
    ]
