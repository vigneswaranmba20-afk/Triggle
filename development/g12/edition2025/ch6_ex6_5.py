"""Bilingual intersections and shortest distances for lines in space."""
from functools import partial
from content import block as b, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch6-ex6-5-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1',[
            b('Cross the direction vectors of the two lines and use a proportional integer vector.',
              'இரு கோடுகளின் திசை வெக்டர்களை வெக்டர் பெருக்கல் செய்து அதற்கு விகிதமான முழு எண் கூறுகளுள்ள வெக்டரை எடுக்கவும்.',
              r'(2,-2,1)\times(1,2,2)=(-6,-3,6)',r'\mathbf d=(2,1,-2)'),
        ],[
            b(r'The nonzero cross product is perpendicular to both directions. Use it through the given point. If two lines intersect, their base-point displacement and their two directions lie in a plane, so their scalar triple product is zero. The respective products here are 72 and −33.',
              r'பூச்சியமற்ற வெக்டர் பெருக்கல் இரு திசைகளுக்கும் செங்குத்து. கொடுத்த புள்ளி வழியாக அத்திசையைப் பயன்படுத்துக. இரு கோடுகள் சந்தித்தால் அவற்றின் அடிப்புள்ளி இடப்பெயர்வும் இரு திசைகளும் ஒரே தளத்தில் அமையும். அப்போது திசையிலி முப்பெருக்கல் பூச்சியம். இங்கு அப்பெருக்கல்கள் முறையே 72, −33.'),
        ],b('This line is orthogonal in direction to both. It intersects neither given line.',
             'இக்கோட்டின் திசை இரு திசைகளுக்கும் செங்குத்தானது. இது கொடுத்த இரு கோடுகளையும் சந்திக்காது.',
             r'\mathbf r=(5,2,8)+t(2,1,-2)',r'\dfrac{x-5}{2}=y-2=\dfrac{z-8}{-2}')),
        q('2',[
            b('Cross the two directions and take the scalar product with the displacement between base points.',
              'இரு திசைகளையும் வெக்டர் பெருக்கல் செய்க. அடிப்புள்ளிகளுக்கிடையிலான இடப்பெயர்வுடன் திசையிலிப் பெருக்கல் செய்க.',
              r'\mathbf n=(1,2,-3)\times(2,4,-5)',r'\mathbf n=(2,-1,0)',
              r'\mathbf w=(-3,1,-4)',r'\mathbf w\cdot\mathbf n=-7'),
        ],[
            b(r'The nonzero triple product shows that the displacement is outside the plane of the two directions. Thus the lines are skew. The shortest connecting segment points along «\mathbf n», and its length is the absolute projection of the displacement onto this direction.',
              r'திசையிலி முப்பெருக்கல் பூச்சியமல்ல என்பதால் இடப்பெயர்வு இரு திசைகள் அமைக்கும் தளத்திற்கு வெளியே உள்ளது. எனவே கோடுகள் ஒரு தளம் அமையாதவை. மீச்சிறு இணைப்புக் கோட்டுத்துண்டு «\mathbf n» திசையில் உள்ளது. அதன் நீளம் அத்திசையில் இடப்பெயர்வின் வீழலுடைய தனிமதிப்பு.'),
        ],b('The lines are skew. Their shortest distance in units is',
             'கோடுகள் ஒரு தளம் அமையாதவை. அலகுகளில் மீச்சிறு தொலைவு',
             r'\dfrac{|\mathbf w\cdot\mathbf n|}{|\mathbf n|}=\dfrac7{\sqrt5}')),
        q('3',[
            b('Give each line its own parameter and equate the first and third coordinates.',
              'ஒவ்வொரு கோட்டுக்கும் தனித்துணையலகைக் கொள்க. முதல் மற்றும் மூன்றாம் ஆயங்களைச் சமப்படுத்துக.',
              r'(x,y,z)=(1+2s,-1+3s,1+4s)',r'(x,y,z)=(3+t,m+2t,t)',
              r'1+2s=3+t,\quad 1+4s=t',r's=-\dfrac32,\quad t=-5'),
            b('The remaining coordinates must also be equal.',
              'மீதமுள்ள ஆயங்களும் சமமாக வேண்டும்.',
              r'-1+3s=m+2t'),
        ],[
            b(r'Satisfying two coordinates alone does not establish an intersection in space. The second coordinate fixes «m». Both lines then give the same point «(-2,-11/2,-5)».',
              r'வெளியில் இரண்டு ஆயங்கள் மட்டும் சமமானால் சந்திப்பு உறுதியாகாது. இரண்டாம் ஆயத்திலிருந்து «m» நிர்ணயிக்கப்படுகிறது. அப்போது இரு கோடுகளும் «(-2,-11/2,-5)» என்ற ஒரே புள்ளியைத் தருகின்றன.'),
        ],b('The required value is','தேவையான மதிப்பு',r'm=\dfrac92')),
        q('4',[
            b('Write the coordinates independently for the two lines.',
              'இரு கோடுகளுக்கான ஆயங்களையும் தனித்தனியாக எழுதுக.',
              r'(x,y,z)=(3+3s,3-s,1)',r'(x,y,z)=(6+2t,2,1+3t)'),
            b('Equating the vertical coordinates gives the second parameter. Equating the second coordinates gives the first.',
              'மூன்றாம் ஆயங்களைச் சமப்படுத்தினால் இரண்டாம் துணையலகு கிடைக்கும். இரண்டாம் ஆயங்களைச் சமப்படுத்தினால் முதலாம் துணையலகு கிடைக்கும்.',
              r't=0,\quad s=1'),
        ],[
            b('The first coordinates both become 6 with these values. All three coordinates agree, so there is a genuine intersection.',
              'இம்மதிப்புகளுக்கு இரு முதலாம் ஆயங்களும் 6 ஆகின்றன. மூன்று ஆயங்களும் சமம் என்பதால் கோடுகள் சந்திக்கின்றன.'),
        ],b('The point of intersection is','சந்திப்புப் புள்ளி',r'(6,2,1)')),
        q('5',[
            b('Read base points by setting each chain equal to zero. Scale both direction vectors to integers.',
              'ஒவ்வொரு தொடர் சமனியையும் பூச்சியத்திற்குச் சமப்படுத்தி அடிப்புள்ளிகளைக் காண்க. இரு திசை வெக்டர்களுக்கும் முழு எண் கூறுகள் அமையுமாறு அளவுமாற்றுக.',
              r'\mathbf p=(-1,0,0),\quad \mathbf q=(0,-2,1)',
              r'\mathbf u=(12,6,-1),\quad \mathbf v=(6,6,1)'),
            b('The direction perpendicular to both can be scaled to the following vector.',
              'இரண்டுக்கும் செங்குத்தான திசையைப் பின்வரும் வெக்டராக அளவுமாற்றலாம்.',
              r'\mathbf n=(2,-3,6)',r'(\mathbf q-\mathbf p)\cdot\mathbf n=14'),
        ],[
            b('The scaled vector is nonzero and its scalar product with the connector is nonzero. The lines are therefore skew. Only the projection along this vector contributes to the shortest distance.',
              'அளவுமாற்றிய வெக்டர் பூச்சியமல்ல. இணைப்பு வெக்டருடன் அதன் திசையிலிப் பெருக்கலும் பூச்சியமல்ல. எனவே கோடுகள் ஒரு தளம் அமையாதவை. இந்த வெக்டரின் திசையில் கிடைக்கும் வீழல் மட்டுமே மீச்சிறு தொலைவைத் தருகிறது.'),
        ],b('The shortest distance is 2 units.','மீச்சிறு தொலைவு 2 அலகுகள்.',r'\dfrac{14}{\sqrt{4+9+36}}=2')),
        q('6',[
            b('Keep the direction of the given line and shift its base point to the requested point.',
              'கொடுத்த கோட்டின் திசையையே வைத்துக்கொண்டு அதன் அடிப்புள்ளியைக் கேட்கப்பட்ட புள்ளியாக மாற்றுக.',
              r'\mathbf r=(-1,2,1)+s(1,-2,1)'),
            b('A connector between the base points crossed with the common direction gives a vector of known magnitude.',
              'அடிப்புள்ளிகளை இணைக்கும் வெக்டரைப் பொதுத் திசையுடன் வெக்டர் பெருக்கல் செய்க.',
              r'(3,1,-2)\times(1,-2,1)',r'=(-3,-5,-7)'),
        ],[
            b('The cross-product magnitude is the parallelogram area. Divide it by the length of the common direction vector. This returns the height, which is the shortest distance between these parallel lines.',
              'வெக்டர் பெருக்கலின் எண்ணளவு இணைகரத்தின் பரப்பு. அதைப் பொதுத் திசை வெக்டரின் நீளத்தால் வகுத்தால் உயரம் கிடைக்கும். அந்த உயரமே இணைகோடுகளுக்கு இடையிலான மீச்சிறு தொலைவு.'),
        ],b('The parallel line and the shortest distance in units.',
             'இணைகோட்டுச் சமன்பாடும் அலகுகளில் மீச்சிறு தொலைவும்.',
             r'\mathbf r=(-1,2,1)+s(1,-2,1)',r'd=\dfrac{\sqrt{83}}{\sqrt6}')),
        q('7',[
            b(r'Let «H» be the foot, «P=(5,4,2)» the given point and «\mathbf d=(2,3,-1)» the line direction. Write the foot using a parameter.',
              r'செங்குத்தின் அடி «H», கொடுத்த புள்ளி «P=(5,4,2)», கோட்டின் திசை «\mathbf d=(2,3,-1)» என்க. துணையலகைக் கொண்டு அடிப்புள்ளியை எழுதுக.',
              r'H=(-1+2t,3+3t,1-t)'),
            b('Set the scalar product of the connector and line direction to zero.',
              'இணைப்பு வெக்டருக்கும் கோட்டின் திசைக்கும் இடையிலான திசையிலிப் பெருக்கலைப் பூச்சியமாக்குக.',
              r'\overrightarrow{PH}\cdot\mathbf d=14t-14',
              r't=1,\quad H=(1,6,0)'),
        ],[
            b(r'The perpendicular passes through both «P» and «H». Their difference gives its direction «(-4,2,-2)». Use one common parameter for its three coordinate ratios.',
              r'செங்குத்துக் கோடு «P», «H» இரண்டின் வழியும் செல்கிறது. இரு புள்ளிகளின் ஆய வித்தியாசம் «(-4,2,-2)» என்ற திசையைத் தருகிறது. அதன் மூன்று ஆய விகிதங்களுக்கும் ஒரே துணையலகைப் பயன்படுத்துக.'),
        ],b('The foot and perpendicular line are','செங்குத்தின் அடியும் செங்குத்துக் கோடும்',
             r'H=(1,6,0)',r'\dfrac{x-5}{-4}=\dfrac{y-4}{2}=\dfrac{z-2}{-2}')),
    ]
