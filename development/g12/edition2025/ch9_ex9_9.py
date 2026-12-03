"""Volumes of revolution and a dimensioned frustum."""
from functools import partial

from content import block as b, pair, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch9-ex9-9-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1',[b('The cross-sections perpendicular to the axis are discs.',
                  'அச்சிற்குச் செங்குத்தான குறுக்கு வெட்டுகள் வட்டத் தகடுகள்.',
                  r'r(x)=2x^2,\quad 0\le x\le1',
                  r'V=\pi\int_0^1(2x^2)^2\,dx')],
          [b('At the lower limit the curve touches the axis. The vertical distance from the curve to the axis is the radius. Squaring that radius gives four times the fourth power.',
             'கீழ் எல்லையில் வளைவரை அச்சைத் தொடுகிறது. வளைவரைக்கும் அச்சிற்கும் இடையிலான செங்குத்துத் தொலைவே ஆரம். அதை வர்க்கப்படுத்தினால் நான்காம் அடுக்கின் நான்கு மடங்கு கிடைக்கிறது.')],
          b('The volume in cubic units is', 'கனஅளவு கன அலகுகளில்',r'V=\dfrac{4\pi}{5}')),
        q('2',[b('Square the exponential height to obtain the disc area.',
                  'வட்டத் தகட்டின் பரப்புக்கு அடுக்குக்குறி உயரத்தை வர்க்கப்படுத்துக.',
                  r'V=\pi\int_0^1 e^{-4x}\,dx',
                  r'F(x)=-\dfrac{e^{-4x}}4')],
          [b('The exponential height is positive throughout the interval. Squaring it doubles the exponent. The primitive has the negative reciprocal of four as its coefficient.',
             'இடைவெளி முழுவதும் அடுக்குக்குறி உயரம் நேர்மம். வர்க்கப்படுத்தினால் அடுக்கு இரட்டிப்பாகும். எதிர்வகைக்கெழுவின் கெழு நான்கில் எதிர்ம ஒரு பங்கு.')],
          b('The volume in cubic units is', 'கனஅளவு கன அலகுகளில்',r'V=\dfrac\pi4(1-e^{-4})')),
        q('3',[b('The axis is vertical, so use horizontal discs.',
                  'அச்சு செங்குத்தாக இருப்பதால் கிடைமட்ட வட்டத் தகடுகளைப் பயன்படுத்துக.',
                  r'r(y)=\sqrt{1+y},\quad -1\le y\le3',
                  r'V=\pi\int_{-1}^3(1+y)\,dy')],
          [b('At the vertex the radius is zero. The horizontal segment between the two branches crosses the axis, so its rotation fills a whole disc of radius given by either branch’s distance to the axis.',
             'உச்சிப் புள்ளியில் ஆரம் பூச்சியம். இரு கிளைகளுக்கும் இடையிலுள்ள கிடைமட்டத் துண்டு அச்சைக் கடக்கிறது. அதைச் சுழற்றினால் ஒரு கிளையிலிருந்து அச்சு வரையிலான தொலைவை ஆரமாகக் கொண்ட முழு வட்டத் தகடு கிடைக்கும்.')],
          b('The volume is eight pi cubic units.', 'கனஅளவு 8π கன அலகுகள்.',r'V=8\pi')),
        q('4',[b('Find both intersections. The line is the outer radius and the parabola is the inner radius.',
                  'இரு சந்திப்புகளையும் காண்க. கோடு வெளி ஆரம்; பரவளையம் உள் ஆரம்.',
                  r'x=x^2\quad\Longrightarrow\quad x=0,1',
                  r'V=\pi\int_0^1(x^2-x^4)\,dx')],
          [b('Rotating a vertical segment gives a washer with a circular hole. Subtract the area of the inner disc from that of the outer disc. This means subtracting the squared radii.',
             'செங்குத்துத் துண்டைச் சுழற்றினால் வட்டத் துளையுள்ள வளையம் கிடைக்கும். வெளி வட்டப் பரப்பிலிருந்து உள் வட்டப் பரப்பைக் கழிக்கவும். அதாவது ஆரங்களின் வர்க்கங்களைக் கழிக்க வேண்டும்.')],
          b('The volume in cubic units is', 'கனஅளவு கன அலகுகளில்',
            r'V=\pi\left(\dfrac13-\dfrac15\right)=\dfrac{2\pi}{15}')),
        q('5',[b('Measure y upward from the smaller end. The sloped side makes radius a linear function of height.',
                  'சிறிய முனையிலிருந்து மேல்நோக்கி y-ஐ அளக்கவும். சாய்ந்த பக்கத்தால் ஆரம் உயரத்தின் நேரியல் சார்பாகும்.',
                  r'r(y)=1+\dfrac y2,\quad 0\le y\le2',
                  r'V=\pi\int_0^2\left(1+\dfrac y2\right)^2dy')],
          [b('The radius grows from one metre to two metres over two metres of height, so it grows by one half per metre. Integrate the disc area across the full height.',
             'இரண்டு மீட்டர் உயரத்தில் ஆரம் ஒரு மீட்டரிலிருந்து இரண்டு மீட்டராகிறது. எனவே ஒவ்வொரு மீட்டர் உயரத்திற்கும் ஆரம் அரை மீட்டர் கூடுகிறது. முழு உயரத்திலும் வட்டத் தகட்டின் பரப்பைத் தொகையிடுக.'),
           b('Evaluate the primitive at both ends.', 'எதிர்வகைக்கெழுவை இரு முனைகளிலும் மதிப்பிடுக.',
             r'F(y)=y+\dfrac{y^2}2+\dfrac{y^3}{12}')],
          b('The container volume is fourteen thirds pi cubic metres.',
            'கொள்கலனின் கனஅளவு மூன்றில் பதினான்கு பை கன மீட்டர்.',
            r'V=\dfrac{14\pi}{3}'),
          figure={'src':'volume-frustum.svg','placement':'prompt','alt':pair('Conical frustum, lower radius 1 m, upper radius 2 m, vertical height 2 m.',
                                                       'கூம்பின் இடைக்கண்டம். கீழ் ஆரம் 1 மீட்டர், மேல் ஆரம் 2 மீட்டர், செங்குத்து உயரம் 2 மீட்டர்.'),
                  'caption':b('The two horizontal dimensions are radii, measured from the axis.',
                              'இரு கிடைமட்ட அளவுகளும் அச்சிலிருந்து அளந்த ஆரங்கள்.')}),
        q('6',[b('Use the half-lengths of the axes in the ellipse equation.',
                  'நீள்வட்டச் சமன்பாட்டில் அச்சுகளின் அரை நீளங்களைப் பயன்படுத்துக.',
                  r'\dfrac{x^2}{100}+\dfrac{y^2}{25}=1',
                  r'V=25\pi\int_{-10}^{10}\left(1-\dfrac{x^2}{100}\right)dx')],
          [b('The major semiaxis is ten centimetres and the minor semiaxis is five centimetres. The squared vertical coordinate gives the squared radius of a disc. Every positive x slice has a matching negative x slice.',
             'நெட்டரை அச்சு 10 செ.மீ.; குற்றரை அச்சு 5 செ.மீ. செங்குத்து ஆயத்தொலைவின் வர்க்கம் வட்டத் தகட்டின் ஆர வர்க்கம். ஒவ்வொரு நேர்ம x துண்டுக்கும் இணையான எதிர்ம x துண்டு உள்ளது.')],
          b('The volume in cubic centimetres is', 'கனஅளவு கன சென்டிமீட்டரில்',
            r'V=50\pi\left(10-\dfrac{10}3\right)=\dfrac{1000\pi}3')),
    ]
