"""Bilingual conic tangent and normal constructions."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch5-ex5-4-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1', [
            b('Rewrite the ellipse and express a line through the given point.',
              'நீள்வட்டத்தைத் திட்ட வடிவில் எழுதி, கொடுக்கப்பட்ட புள்ளி வழியாகச் செல்லும் கோட்டை அமைக்கவும்.',
              r'\dfrac{x^2}{7}+\dfrac{y^2}{2}=1', r'y=mx+c,\quad c=2-5m'),
            b('Apply the ellipse tangency condition and factor the resulting quadratic.',
              'நீள்வட்டத்தின் தொடுகோட்டு நிபந்தனையைப் பயன்படுத்திக் கிடைக்கும் இருபடிச் சமன்பாட்டைக் காரணிப்படுத்துக.',
              r'c^2=7m^2+2', r'(2-5m)^2=7m^2+2', r'2(m-1)(9m-1)=0'),
        ], [
            b('A finite-slope line is tangent when substitution into the ellipse gives a repeated root. Its quadratic discriminant is zero exactly when the squared intercept equals the stated sum.',
              'முடிவுறு சாய்வுள்ள கோட்டின் சமன்பாட்டை நீள்வட்டத்தில் பிரதியிடுக. கிடைக்கும் இருபடிச் சமன்பாட்டிற்கு இரட்டை மூலம் இருந்தால் அது தொடுகோடு. அதன் மூலப்பண்புகாட்டி பூச்சியமாவது, வெட்டுத்துண்டின் வர்க்கம் குறிப்பிட்ட கூடுதலுக்குச் சமமாகும்போது மட்டுமே.'),
            b(r'The vertical line through the given point is «x=5». The ellipse has «x^2\leq 7», so this line does not meet the ellipse. The two finite slopes give all the tangents.',
              r'கொடுக்கப்பட்ட புள்ளி வழியிலான செங்குத்துக் கோடு «x=5». நீள்வட்டத்தில் «x^2\leq 7» என்பதால் இக்கோடு நீள்வட்டத்தைச் சந்திக்காது. ஆகவே கிடைத்த இரு சாய்வுகளே எல்லாத் தொடுகோடுகளையும் தருகின்றன.'),
        ], b('The two tangents are', 'இரு தொடுகோடுகள்', r'y=x-3', r'x-9y+13=0')),
        q('2', [
            b('The parallel line has fixed slope. Apply the hyperbola tangency condition.',
              'இணையான கோட்டின் சாய்வு மாறாது. அதிபரவளையத்தின் தொடுகோட்டு நிபந்தனையைப் பயன்படுத்துக.',
              r'm=\dfrac{10}{3}', r'c^2=16m^2-64=\dfrac{1024}{9}', r'c=\pm\dfrac{32}{3}'),
        ], [
            b(r'Substitute «y=mx+c» into the hyperbola. The coefficient of «x^2» is nonzero for this slope. Setting the discriminant to zero therefore produces one repeated contact root for each intercept.',
              r'«y=mx+c»-ஐ அதிபரவளையத்தில் பிரதியிடுக. இந்தச் சாய்வுக்கு «x^2»-இன் கெழு பூச்சியமல்ல. எனவே மூலப்பண்புகாட்டியைப் பூச்சியமாக்கும்போது ஒவ்வொரு வெட்டுத்துண்டுக்கும் ஒரு இரட்டை மூலம் கிடைக்கும். அதுவே தொடும் புள்ளியின் கிடைமட்ட ஆயம்.'),
        ], b('The two parallel tangents are', 'இரு இணைத் தொடுகோடுகள்', r'10x-3y+32=0', r'10x-3y-32=0')),
        q('3', [
            b('Substitute the line into the ellipse and factor.',
              'கோட்டின் சமன்பாட்டை நீள்வட்டத்தில் பிரதியிட்டுக் காரணிப்படுத்துக.',
              r'y=x+4', r'x^2+3(x+4)^2-12=0', r'4(x+3)^2=0'),
            b('The repeated root gives the contact coordinates.',
              'இரட்டை மூலத்திலிருந்து தொடும் புள்ளியின் ஆயங்கள் கிடைக்கின்றன.',
              r'x=-3,\quad y=1'),
        ], [
            b('At the repeated root the two intersections coincide. The line therefore touches the ellipse at that point.',
              'இரட்டை மூலத்தில் இரு சந்திப்புகளும் ஒரே புள்ளியில் அமைகின்றன. எனவே கோடு அந்தப் புள்ளியில் நீள்வட்டத்தைத் தொடுகிறது.'),
        ], b('The line is tangent at', 'கோடு தொடும் புள்ளி', r'(-3,1)')),
        q('4', [
            b('The given line has slope −1, so the perpendicular tangent has slope 1.',
              'கொடுக்கப்பட்ட கோட்டின் சாய்வு −1. எனவே அதற்குச் செங்குத்தான தொடுகோட்டின் சாய்வு 1.'),
            b('Use the slope form for the parabola.',
              'பரவளையத்திற்கான தொடுகோட்டின் சாய்வு வடிவத்தைப் பயன்படுத்துக.',
              r'a=4,\quad m=1', r'y=mx+\dfrac{a}{m}=x+4'),
        ], [
            b(r'Substituting «y=x+4» into the parabola gives a repeated root. The point of contact is «(4,8)», and the slopes have product −1.',
              r'«y=x+4»-ஐப் பரவளையத்தில் பிரதியிடும்போது இரட்டை மூலம் கிடைக்கிறது. தொடும் புள்ளி «(4,8)». இரு சாய்வுகளின் பெருக்கற்பலன் −1.',
              r'(x+4)^2-16x=(x-4)^2'),
        ], b('The tangent is', 'தொடுகோடு', r'y=x+4')),
        q('5', [
            b('Read the parabola parameter and apply the tangent formula.',
              'பரவளையத்தின் மாறிலியைக் கண்டறிந்து துணையலகு தொடுகோட்டுச் சூத்திரத்தைப் பயன்படுத்துக.',
              r'a=2,\quad t=2', r'ty=x+at^2', r'2y=x+8'),
        ], [
            b(r'The parameter «t» identifies the point «(at^2,2at)=(8,8)». The slope of the parabola there is «1/t=1/2». The proposed line passes through that point with this slope.',
              r'«t» என்ற துணையலகு «(at^2,2at)=(8,8)» என்ற புள்ளியைக் குறிக்கிறது. அங்கு பரவளையத்தின் சாய்வு «1/t=1/2». கிடைத்த கோடு இச்சாய்வுடன் அப்புள்ளியின் வழியாகச் செல்கிறது.'),
        ], b('The tangent is', 'தொடுகோடு', r'x-2y+8=0')),
        q('6', [
            b('Normalize the hyperbola and evaluate the parameter coordinates.',
              'அதிபரவளையத்தைத் திட்ட வடிவுக்கு மாற்றித் துணையலகிற்குரிய ஆயங்களைக் கணக்கிடுக.',
              r'\dfrac{x^2}{9}-\dfrac{y^2}{12}=1', r'x=3\sec\theta,\quad y=2\sqrt3\tan\theta',
              r'\theta=\dfrac{\pi}{3}\ \Rightarrow\ (x,y)=(6,6)'),
            b('Differentiate implicitly and take the negative reciprocal for the normal.',
              'உட்கிடையாக வகையீடு செய்க. செங்கோட்டின் சாய்வுக்குத் தொடுகோட்டுச் சாய்வின் தலைகீழியை எதிர்க்குறியுடன் எடுக்கவும்.',
              r'24x=18y\dfrac{dy}{dx}', r'm_T=\dfrac43,\quad m_N=-\dfrac34'),
        ], [
            b('Both lines use the same contact point. The tangent follows the curve at that point and the normal meets it at a right angle.',
              'இரு கோடுகளும் ஒரே தொடும் புள்ளி வழியே செல்கின்றன. அப்புள்ளியில் தொடுகோட்டின் சாய்வு வளைவரையின் சாய்வுக்குச் சமம். செங்கோடு தொடுகோட்டைச் செங்குத்தாகச் சந்திக்கிறது.',
              r'y-6=\dfrac43(x-6)', r'y-6=-\dfrac34(x-6)'),
        ], b('Tangent and normal, respectively', 'முறையே தொடுகோடும் செங்கோடும்', r'4x-3y=6', r'3x+4y=42')),
        q('7', [
            b('Write both parametric tangents and subtract.',
              'இரு துணையலகு தொடுகோடுகளையும் எழுதிக் கழிக்கவும்.',
              r't_1y-x=at_1^2', r't_2y-x=at_2^2',
              r'(t_1-t_2)y=a(t_1-t_2)(t_1+t_2)'),
            b(r'For distinct parameters, «t_1-t_2\ne0». Divide by that factor and substitute back.',
              r'துணையலகுகள் வெவ்வேறெனில் «t_1-t_2\ne0». அந்தக் காரணியால் வகுத்து மீண்டும் பிரதியிடுக.',
              r'y=a(t_1+t_2)', r'x=at_1(t_1+t_2)-at_1^2=at_1t_2'),
        ], [
            b(r'The parameter gives the point «(at^2,2at)» and the tangent equation also works at the vertex, where it gives «x=0». The intersection is unique for distinct parameters. Equal parameters give the same line.',
              r'துணையலகுக்குரிய புள்ளி «(at^2,2at)». முனையிலும் தொடுகோட்டுச் சமன்பாடு பொருந்தும்; அங்கு «x=0» கிடைக்கிறது. துணையலகுகள் வெவ்வேறாக இருந்தால் ஒரே ஒரு சந்திப்புப் புள்ளி கிடைக்கும். அவை சமமாக இருந்தால் இரு கோடுகளும் ஒன்றே.'),
        ], b('For distinct parameters the intersection is', 'வெவ்வேறு துணையலகுகளுக்கான சந்திப்புப் புள்ளி', r'(at_1t_2,\ a(t_1+t_2))')),
        q('8', [
            b('The normal at the first parameter has the following equation. Substitute the parametric coordinates of another point on the parabola.',
              'முதல் துணையலகுக்குரிய புள்ளியில் செங்கோட்டுச் சமன்பாடு பின்வருமாறு. பரவளையத்தின் மற்றொரு புள்ளியின் துணையலகு ஆயங்களைப் பிரதியிடுக.',
              r'y=-t_1x+a(2t_1+t_1^3)', r'(x,y)=(at^2,2at)',
              r't_1t^2+2t-2t_1-t_1^3=0', r'(t-t_1)(t_1t+t_1^2+2)=0'),
        ], [
            b(r'The first factor recovers the original point. For a second point the other factor vanishes. When «t_1=0», the normal «y=0» meets only the vertex, so the premise of a second point requires a nonzero first parameter.',
              r'முதல் காரணி தொடக்கப் புள்ளியைத் தருகிறது. இரண்டாவது புள்ளிக்கு மற்ற காரணி பூச்சியம். «t_1=0» எனில் «y=0» என்ற செங்கோடு முனையை மட்டுமே சந்திக்கும். எனவே இரண்டாவது சந்திப்புப் புள்ளி கிடைக்க முதல் துணையலகு பூச்சியமற்றதாக இருக்க வேண்டும்.'),
            b(r'For nonzero real «t_1», the second parameter is distinct. Equality «t_2=t_1» would require «t_1^2=-1».',
              r'பூச்சியமற்ற மெய் «t_1»-க்கு இரண்டாவது துணையலகு வேறானது. «t_2=t_1» எனில் «t_1^2=-1» ஆக வேண்டும்.'),
        ], b('The second parameter is', 'இரண்டாவது துணையலகு', r't_2=-\left(t_1+\dfrac2{t_1}\right),\quad t_1\ne0')),
    ]
