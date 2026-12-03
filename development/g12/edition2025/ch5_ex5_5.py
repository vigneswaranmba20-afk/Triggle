"""Bilingual applications of conics with exact lengths and source diagrams."""
from functools import partial

from content import block as b, pair, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch5-ex5-5-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1', [
            b(r'Put the road at «y=0», with «x=0» at the centre. The vertex is «(0,10)» and the arch reaches the road at «x=\pm15».',
              r'சாலையை «y=0» என்றும் மையத்தில் «x=0» என்றும் கொள்க. முனை «(0,10)». வளைவு «x=\pm15»-இல் சாலையைச் சந்திக்கிறது.',
              r'y=10+kx^2',r'0=10+225k\ \Rightarrow\ k=-\dfrac{2}{45}'),
            b('Substitute either horizontal distance.',
              'இருபுறக் கிடைமட்டத் தூரத்தையும் பிரதியிடுக.',
              r'y(\pm6)=10-\dfrac{2}{45}\cdot36=\dfrac{42}{5}'),
        ], [
            b(r'The width at ground level is 30 m, so the points on the ground are each 15 m from the central axis. The equation uses «x^2» because points at equal distances on opposite sides have equal heights.',
              r'தரைமட்ட அகலம் 30 மீ. ஆகவே தரையைத் தொடும் இரு புள்ளிகளும் மைய அச்சிலிருந்து 15 மீ தூரத்தில் உள்ளன. எதிர்ப்புறங்களில் சம தொலைவிலுள்ள புள்ளிகளின் உயரங்கள் சமம் என்பதால் சமன்பாட்டில் «x^2» வருகிறது.'),
        ], b('The arch is 8.4 m high on either side.', 'இருபுறமும் வளைவின் உயரம் 8.4 மீ.')),
        q('2', [
            b(r'Let «a» be the half-width and use the nominal height of 5 m as the vertical semiaxis. The road edges lie at «x=\pm8».',
              r'திறப்பின் அரை அகலத்தை «a» என்க. கொடுக்கப்பட்ட 5 மீ உயரத்தைச் செங்குத்து அரை அச்சாகக் கொள்க. சாலையின் விளிம்புகள் «x=\pm8»-இல் உள்ளன.',
              r'\dfrac{x^2}{a^2}+\dfrac{y^2}{25}=1'),
            b(r'For the minimum opening, the clearance at the edge is exactly 4 m. Substitute «(8,4)».',
              r'குறைந்தபட்சத் திறப்பில் விளிம்பின் உயரம் சரியாக 4 மீ. «(8,4)»-ஐப் பிரதியிடுக.',
              r'\dfrac{64}{a^2}=1-\dfrac{16}{25}=\dfrac9{25}',
              r'a=\dfrac{40}{3},\qquad 2a=\dfrac{80}{3}'),
        ], [
            b(r'The opening gets higher at «x=8» as «a» increases. A wider opening clears the truck, but a width below «80/3» m is too narrow at the stated height. The printed 26.6 m is a low approximation. To the nearest centimetre, use 26.67 m.',
              r'«a» அதிகரிக்கும்போது «x=8»-இல் திறப்பின் உயரம் அதிகரிக்கும். அகலத்தை அதிகரித்தால் வாகனம் செல்ல முடியும். கொடுக்கப்பட்ட உயரத்திற்கு «80/3» மீட்டரைவிடக் குறைந்த அகலம் போதாது. நூலின் 26.6 மீ மதிப்பு குறைவான தோராயம். அருகிலுள்ள சென்டிமீட்டருக்குத் தோராயமாக 26.67 மீ எடுக்கவும்.'),
        ], b('Minimum width at the stated height, in metres.', 'கொடுக்கப்பட்ட உயரத்தில் குறைந்தபட்ச அகலம், மீட்டரில்.',
             r'\dfrac{80}{3}\approx26.67')),
        q('3', [
            b(r'Use the origin «(0,0)» and the vertex «(0.5,4)».',
              r'ஆதி «(0,0)», முனை «(0.5,4)» ஆகியவற்றைப் பயன்படுத்துக.',
              r'y=4+k\left(x-\dfrac12\right)^2',
              r'0=4+\dfrac{k}{4}\ \Rightarrow\ k=-16'),
            b('Substitute the requested horizontal distance.',
              'கேட்கப்பட்ட கிடைமட்டத் தூரத்தைப் பிரதியிடுக.',
              r'y\left(\dfrac34\right)=4-16\left(\dfrac14\right)^2=3'),
        ], [
            b('The vertex is the highest point. At the requested location the water has moved a quarter metre horizontally from the vertex, making its height drop by one metre.',
              'முனையே மிக உயரமான புள்ளி. கேட்கப்பட்ட இடம் முனையிலிருந்து கிடைமட்டமாகக் கால் மீட்டர் தள்ளி உள்ளது. அந்தத் தொலைவில் நீரின் உயரம் ஒரு மீட்டர் குறைகிறது.'),
        ], b('The water is 3 m high.', 'நீரின் உயரம் 3 மீ.')),
        q('4-a', [
            b(r'Put the vertex at the origin and take the positive «x»-axis towards the opening. The focus is «(1.2,0)».',
              r'முனையை ஆதியாகக் கொள்க. திறப்பை நோக்கி நேர்ம «x»-அச்சை அமைக்கவும். குவியம் «(1.2,0)».',
              r'y^2=4ax,\qquad a=\dfrac65'),
        ], [
            b(r'In the standard horizontal parabola, «a» is the vertex-to-focus distance. The rim width fixes a later measurement and is not needed to find the curve equation.',
              r'கிடைமட்டப் பரவளையத்தின் திட்ட வடிவில் «a» என்பது முனைக்கும் குவியத்திற்கும் இடையேயான தொலைவு. விளிம்பின் அகலம் ஆழத்தைக் கணக்கிட உதவும். வளைவரையின் சமன்பாட்டைக் காணக் குவியத் தொலைவு போதும்.'),
        ], b('The dish cross section is', 'ஏற்பியின் குறுக்கு வெட்டுச் சமன்பாடு',r'y^2=\dfrac{24}{5}x')),
        q('4-b', [
            b(r'The rim is 5 m wide, so its vertical coordinates are «y=\pm2.5». Substitute into the parabola from part (a).',
              r'விளிம்பு 5 மீ அகலம் கொண்டது. அதன் செங்குத்து ஆயங்கள் «y=\pm2.5». இவற்றைப் பகுதி (a)-இல் பெற்ற பரவளையச் சமன்பாட்டில் பிரதியிடுக.',
              r'\left(\dfrac52\right)^2=\dfrac{24}{5}x',
              r'x=\dfrac{125}{96}'),
        ], [
            b(r'The rim has the same «x»-coordinate above and below the symmetry axis. Its distance from the vertex along this axis is the depth.',
              r'சமச்சீர் அச்சுக்கு மேலும் கீழும் விளிம்பின் «x»-ஆயம் ஒன்றே. அச்சின் வழியாக முனையிலிருந்து விளிம்பு வரை உள்ள தொலைவே ஆழம்.'),
        ], b('Depth in metres.', 'ஆழம், மீட்டரில்.',r'\dfrac{125}{96}\approx1.30')),
        q('5', [
            b(r'Measure height «y» above the road and horizontal distance «x» from the midpoint. The diagram gives «(0,3)» and «(30,16)».',
              r'சாலைக்கு மேல் உள்ள உயரத்தை «y» என்றும் நடுப்புள்ளியிலிருந்து கிடைமட்டத் தூரத்தை «x» என்றும் கொள்க. படத்திலிருந்து «(0,3)», «(30,16)» கிடைக்கின்றன.',
              r'y=3+kx^2',r'k=\dfrac{16-3}{30^2}=\dfrac{13}{900}'),
            b(r'Evaluate the height at «x=6» and «x=12».',
              r'«x=6», «x=12» ஆகியவற்றில் உயரத்தைக் கணக்கிடுக.',
              r'y(6)=3+\dfrac{13}{25}=\dfrac{88}{25}',
              r'y(12)=3+\dfrac{52}{25}=\dfrac{127}{25}'),
        ], [
            b('The vertex cable is already 3 m long. The first two away from it are one and two intervals from the centre. Since the road is horizontal at height zero, each cable length equals the height of the parabola there.',
              'முனையிலுள்ள கம்பிவடத்தின் நீளம் 3 மீ. முனையை விட்டு முதல் இரு கம்பிவடங்களும் முறையே ஒன்று, இரண்டு இடைவெளிகளில் உள்ளன. சாலை உயரம் பூச்சியம் என்பதால் ஒவ்வொரு கம்பிவடத்தின் நீளமும் அந்த இடத்திலுள்ள பரவளையத்தின் உயரத்திற்குச் சமம்.'),
            b('The Tamil key gives 3.53 m for the first cable. The exact value is 3.52 m, which agrees with the English key.',
              'தமிழ் விடைக்குறிப்பில் முதல் கம்பிவடத்தின் நீளம் 3.53 மீ என உள்ளது. துல்லிய மதிப்பு 3.52 மீ. இது ஆங்கில விடைக்குறிப்புடன் பொருந்துகிறது.'),
        ], b('The first two lengths are 3.52 m and 5.08 m.',
             'முதல் இரு நீளங்கள் 3.52 மீ மற்றும் 5.08 மீ.'),
          figure={'src':'suspension-cable.svg','placement':'prompt',
                  'alt':pair('The illustrated 60 metre span has end height 16 metres and centre height 3 metres above the road.',
                             'படத்திலுள்ள 60 மீ இடைவெளியில் சாலையிலிருந்து முனைகளின் உயரம் 16 மீ; மைய உயரம் 3 மீ.'),
                  'caption':b('Textbook Figure 5.69 redrawn. Dimensions are in metres.',
                              'பாடநூல் படம் 5.69 மீள்வரைவு. அளவுகள் மீட்டரில் உள்ளன.')}),
        q('6', [
            b(r'The centre is between the top and base. Their distance ratio is 1:2, so use «y=50» at the top and «y=-100» at the base.',
              r'மையம் மேல்பகுதிக்கும் அடிப்பகுதிக்கும் இடையில் உள்ளது. அவற்றின் தொலைவுகளின் விகிதம் 1:2. ஆகவே மேல்பகுதிக்கு «y=50», அடிப்பகுதிக்கு «y=-100» எனக் கொள்க.',
              r'50+100=150'),
            b('Solve the hyperbola for the horizontal width at a fixed height.',
              'ஒரு குறிப்பிட்ட உயரத்தில் கிடைமட்ட அகலத்தைக் காண அதிபரவளையச் சமன்பாட்டைத் தீர்க்கவும்.',
              r'D(y)=2|x|=60\sqrt{1+\left(\dfrac{y}{44}\right)^2}'),
        ], [
            b('At each height the sides occur at opposite horizontal coordinates, so the diameter is twice the positive horizontal coordinate. Substituting the base height gives about 148.98 m. Both printed keys give 148.91 m.',
              'ஒவ்வொரு உயரத்திலும் இரு பக்கங்களின் கிடைமட்ட ஆயங்கள் எதிர்க்குறிகளுடன் சம அளவு கொண்டவை. நேர்ம கிடைமட்ட ஆயத்தின் இரு மடங்கே விட்டம். அடிப்பகுதியின் உயரத்தைப் பிரதியிட்டால் சுமார் 148.98 மீ கிடைக்கும். இரு பாடநூல்களின் விடைக்குறிப்புகளிலும் 148.91 மீ என அச்சிடப்பட்டுள்ளது.'),
        ], b('Top and base diameters, respectively, in metres.',
             'முறையே மேல்பகுதி மற்றும் அடிப்பகுதியின் விட்டங்கள், மீட்டரில்.',
             r'\dfrac{30\sqrt{1109}}{11}\approx90.82',
             r'\dfrac{60\sqrt{746}}{11}\approx148.98'),
          figure={'src':'cooling-tower-section.svg','placement':'prompt',
                  'alt':pair('Two hyperbola branches extend from 50 metres above the centre to 100 metres below it.',
                             'அதிபரவளையத்தின் இரு கிளைகளும் மையத்திலிருந்து 50 மீ மேலிருந்து 100 மீ கீழ்வரை அமைந்துள்ளன.'),
                  'caption':b('Textbook Figure 5.70 redrawn. Dimensions are in metres.',
                              'பாடநூல் படம் 5.70 மீள்வரைவு. அளவுகள் மீட்டரில் உள்ளன.')}),
        q('7', [
            b(r'Write the rod endpoints as «(u,0)» and «(0,v)». The point is one quarter of the way from the first endpoint to the second.',
              r'தடியின் முனைகளை «(u,0)», «(0,v)» என எழுதுக. முதல் முனையிலிருந்து இரண்டாவது முனை நோக்கிய தூரத்தின் நான்கில் ஒரு பங்கில் புள்ளி உள்ளது.',
              r'u^2+v^2=\left(\dfrac65\right)^2',
              r'x=\dfrac34u,\qquad y=\dfrac14v'),
            b('Eliminate the endpoint coordinates.',
              'முனைப்புள்ளிகளின் ஆயங்களை நீக்குக.',
              r'\dfrac{x^2}{(9/10)^2}+\dfrac{y^2}{(3/10)^2}=1'),
        ], [
            b(r'Every point on the ellipse can be obtained this way. For a point «(x,y)» on the ellipse, the endpoints «u=4x/3» and «v=4y» satisfy the rod length and recover that point at one quarter of the rod.',
              r'நீள்வட்டத்தின் ஒவ்வொரு புள்ளியையும் இவ்வாறு பெறலாம். அதன் மீது «(x,y)» என்ற புள்ளிக்கு «u=4x/3», «v=4y» என்ற முனை ஆயங்கள் தடியின் நீள நிபந்தனையை நிறைவு செய்கின்றன. அவற்றைப் பயன்படுத்தினால் தடியின் நான்கில் ஒரு பங்கு தொலைவில் அப்புள்ளி கிடைக்கும்.'),
            b(r'The semi-major axis is «9/10» m and the semi-minor axis is «3/10» m. The larger denominator determines the major axis. In the eccentricity formula, only the ratio of the two lengths matters.',
              r'அரை நெட்டச்சு «9/10» மீ; அரை குற்றச்சு «3/10» மீ. பெரிய பகுதியுள்ள ஆய அச்சே நெட்டச்சு. மையத்தொலைத்தகவு சூத்திரத்தில் இரு நீளங்களின் விகிதம் மட்டுமே தேவை.',
              r'e=\sqrt{1-\left(\dfrac{1}{3}\right)^2}'),
        ], b('Equation and eccentricity of the ellipse.',
             'நீள்வட்டத்தின் சமன்பாடும் மையத்தொலைத்தகவும்.',
             r'\dfrac{x^2}{(9/10)^2}+\dfrac{y^2}{(3/10)^2}=1',r'e=\dfrac{2\sqrt2}{3}')),
        q('8', [
            b(r'Take the pipe opening as the origin and take «y» positive downwards. Use the known point «(3,2.5)».',
              r'குழாய் வாயை ஆதியாகக் கொள்க. கீழ்நோக்கிய திசையை நேர்ம «y» எனக் கொள்க. தெரிந்த புள்ளி «(3,2.5)»-ஐப் பயன்படுத்துக.',
              r'y=kx^2,\qquad k=\dfrac{5}{18}'),
            b(r'At ground level, «y=7.5». Take the positive distance from the reference line.',
              r'தரைமட்டத்தில் «y=7.5». குறிப்புக் கோட்டிலிருந்து நேர்மத் தொலைவை எடுக்கவும்.',
              r'\dfrac{15}{2}=\dfrac{5}{18}x^2\ \Rightarrow\ x^2=27'),
        ], [
            b('The ground is three times as far below the pipe as the first measured point. The height drop is proportional to the square of the horizontal distance, so the distance grows by the square root of three.',
              'குழாயிலிருந்து தரை வரை உள்ள செங்குத்துத் தூரம் முதலில் அளந்த தூரத்தைவிட மூன்று மடங்கு. கீழிறங்கிய உயரம் கிடைமட்டத் தூரத்தின் வர்க்கத்திற்கு நேர்விகிதத்தில் உள்ளது. எனவே கிடைமட்டத் தூரம் மூன்றின் வர்க்கமூல மடங்காகிறது.'),
        ], b('Distance in metres.', 'தொலைவு, மீட்டரில்.',r'3\sqrt3')),
        q('9', [
            b(r'The ground intersections are «x=0» and «x=12». Use the vertex «(6,4)» to find the scale.',
              r'பாதை தரையை «x=0», «x=12» ஆகிய இடங்களில் சந்திக்கிறது. அளவுக் காரணியைக் காண «(6,4)» என்ற முனையைப் பயன்படுத்துக.',
              r'y=kx(12-x),\quad k=\dfrac4{36}=\dfrac19'),
            b('Differentiate and evaluate the slope at launch.',
              'வகையீடு செய்து புறப்படும் இடத்தில் சாய்வைக் கணக்கிடுக.',
              r'\dfrac{dy}{dx}=\dfrac{12-2x}{9}',
              r'\tan\theta=\left.\dfrac{dy}{dx}\right|_{x=0}=\dfrac43'),
        ], [
            b('The angle of projection is the angle the tangent at the starting point makes with the horizontal ground. Its tangent equals the curve slope there.',
              'எறிகோணம் என்பது தொடக்கப் புள்ளியில் பாதைக்கான தொடுகோடு கிடைமட்டத் தரையுடன் ஏற்படுத்தும் கோணம். அந்தக் கோணத்தின் டேன்ஜென்ட் அப்புள்ளியில் பாதையின் சாய்வுக்குச் சமம்.'),
        ], b('The angle of projection is', 'எறிகோணம்',r'\theta=\tan^{-1}\left(\dfrac43\right)')),
        q('10', [
            b(r'Place «A=(-5,0)» and «B=(5,0)». For location «P», the difference «PB-PA» is 6. The focus distance from the centre is 5 and the half-difference is 3.',
              r'«A=(-5,0)», «B=(5,0)» என அமைக்கவும். «P» என்ற இடத்திற்கு «PB-PA» என்பது 6. மையத்திலிருந்து குவியத் தொலைவு 5; தொலைவுகளின் வித்தியாசத்தின் பாதி 3.',
              r'c=5,\qquad a=3',r'b^2=c^2-a^2=16'),
        ], [
            b(r'A fixed nonzero difference in distances to two foci defines a hyperbola. The equation of both branches comes from the absolute difference. Here «PB>PA», so the location is on the branch closer to «A», with «x\leq-3» in the chosen coordinates.',
              r'இரு குவியங்களுக்கான தொலைவுகளின் வித்தியாசம் ஒரு மாறாத, பூச்சியமற்ற மதிப்பாக இருந்தால் அதிபரவளையம் கிடைக்கும். வித்தியாசத்தின் தனிமதிப்பைப் பயன்படுத்தினால் இரு கிளைகளும் கிடைக்கும். இங்கு «PB>PA» என்பதால் «A»-க்கு அருகிலுள்ள «x\leq-3» கிளை மட்டுமே பொருந்தும்.'),
        ], b('The locus is the left branch.', 'நியமப்பாதை இடப்புறக் கிளை.',r'\dfrac{x^2}{9}-\dfrac{y^2}{16}=1,\qquad x\leq -3')),
    ]
