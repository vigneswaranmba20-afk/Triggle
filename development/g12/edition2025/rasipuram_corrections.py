"""Suggested readings for the eight source conflicts, never grading overrides."""
from content import block


def reading(revision, reason, answer, *working, printed=None):
    note = dict(revision=revision, reason=reason, working=list(working), answer=answer)
    if printed:
        note['printed'] = printed
    return note


def corrections():
    return {
        '3.7/7': reading(
            block(r'Add «=0». How many values in «[0,2\pi]» satisfy the following equation?',
                  r'«=0» என்பதைச் சேர்க்கவும். «[0,2\pi]» இடைவெளியில் பின்வரும் சமன்பாட்டை நிறைவு செய்யும் மதிப்புகள் எத்தனை?',
                  r'\sin^4 x-2\sin^2 x+1=0'),
            block('The printed expression has no equality or inequality. We need a condition to decide which values to count. Here we count its zeros.',
                  'அச்சிட்ட கோவையில் சமக்குறியோ சமனின்மைக் குறியோ இல்லை. எந்த மதிப்புகளை எண்ணுவது என்பதைத் தீர்மானிக்க ஒரு நிபந்தனை தேவை. இங்கு கோவையின் மதிப்பைப் பூச்சியமாக்கும் எண்களை எண்ணுவோம்.'),
            block('With the added equality, choice 1 gives the two solutions.',
                  'சமக்குறியைச் சேர்த்தபின் இரு தீர்வுகள் கிடைக்கின்றன. விடை (1).',
                  r'x=\dfrac{\pi}{2},\quad \dfrac{3\pi}{2}')),
        '3.7/8': reading(
            block(r'If this polynomial has a positive zero, which is the strongest condition on «a» among the choices that must hold?',
                  r'இப்பல்லுறுப்புக்கோவைக்கு ஒரு மிகையெண் பூச்சியமாக்கி இருந்தால், கொடுக்கப்பட்டவற்றில் «a» பற்றிய அவசியமான நிபந்தனைகளுள் மிகவும் வலுவானது எது?'),
            block(r'“If and only if” requires both directions. At a root with «x>0», the term «10ax» must cancel three positive terms. Dividing by «10x>0» preserves the inequality. Choice 3 excludes zero, while choice 4 allows it. The converse fails as shown below.',
                  r'தேவையானதும் போதுமானதுமான நிபந்தனை இரு திசைகளிலும் பொருந்த வேண்டும். «x>0» ஒரு மூலமெனில் மூன்று மிகை உறுப்புகளின் கூடுதலை «10ax» ஈடுசெய்ய வேண்டும். «10x>0» ஆல் வகுக்கும்போது சமனின்மைக் குறி மாறாது. விடை (3) பூச்சியத்தை விலக்குகிறது. விடை (4) அதை அனுமதிக்கிறது. மறுதலை ஏன் தவறு எனக் காண்போம்.',
                  r'10ax=-(x^3+12x^2+1999)<0', r'a<0\ \Longrightarrow\ a\le 0'),
            block(r'For the revised question, choice 3 is strongest. No printed choice gives the full condition for existence.',
                  r'திருத்திய வினாவுக்கு விடை (3) மிகவும் வலுவானது. மூலம் இருப்பதற்கான முழு நிபந்தனை அச்சிட்ட விடைகளில் இல்லை.',
                  r'a<0'),
            block(r'To express the exact cutoff using «c», divide its defining equation by «c>0» and substitute in «F(c)».',
                  r'துல்லியமான எல்லையை «c» மூலம் எழுத, அதன் சமன்பாட்டை «c>0» ஆல் வகுத்து «F(c)» இல் பிரதியிடுக.',
                  r'\dfrac{1999}{c}=2c^2+12c',
                  r'F(c)=c^2+12c+2c^2+12c',
                  r'a\le -\dfrac{3c^2+24c}{10}')),
        '3.7/9': reading(
            block('Read Tamil choice 1 as “one negative real zero and two non-real complex zeros”. This also clarifies “imaginary” in the English choice.',
                  'முதல் விடையை “ஒரு குறை மெய்யெண் பூச்சியமாக்கியும் இரு மெய்யற்ற கலப்பெண் பூச்சியமாக்கிகளும் உள்ளன” எனப் படிக்கவும்.'),
            block(r'Tamil choice 1 calls the other two zeros real. A negative discriminant rules this out. Both complex zeros have real part «\dfrac12», so neither is purely imaginary.',
                  r'அச்சிட்ட முதல் விடையில் மற்ற இரு பூச்சியமாக்கிகளும் மெய்யெண்கள் என உள்ளன. வகைகாட்டி எதிர்மறை என்பதால் அது இயலாது. இரு கலப்பெண்களின் மெய்ப்பகுதியும் «\dfrac12» என்பதால் அவை முழுக்கக் கற்பனை எண்களும் அல்ல.'),
            block('Choice 1 with the corrected wording. The three zeros are',
                  'திருத்திய விடை (1). மூன்று பூச்சியமாக்கிகள்',
                  r'-1,\qquad \dfrac{1\pm i\sqrt{11}}2')),
        '4.5/5': reading(
            block(r'For real «x,y,z», add the following hypothesis before proving the identity.',
                  r'«x,y,z» மெய்யெண்கள் என்க. முற்றொருமையை நிரூபிக்கும் முன் பின்வரும் நிபந்தனையைச் சேர்க்கவும்.',
                  r'xy+yz+zx<1'),
            block(r'Equal tangents can come from angles differing by «\pi». For «x=y=z=1», the left side and the principal value on the right differ by exactly that amount.',
                  r'«\pi» அளவு வேறுபடும் இரு கோணங்களின் டேன்ஜென்ட் மதிப்புகள் சமமாக இருக்கலாம். «x=y=z=1» எனில் இடப்பக்கத்திற்கும் வலப்பக்க முதன்மை மதிப்பிற்கும் உள்ள வேறுபாடு இதுவே.',
                  r'3\tan^{-1}1=\dfrac{3\pi}{4}',
                  r'\tan^{-1}\!\left(\dfrac{3-1}{1-3}\right)=-\dfrac{\pi}{4}'),
            block(r'The identity holds exactly when «xy+yz+zx<1».',
                  r'இம்முற்றொருமை பொருந்துவதற்குத் தேவையானதும் போதுமானதுமான நிபந்தனை «xy+yz+zx<1».',
                  r'S=\tan^{-1}\!\left(\dfrac ND\right)'),
            block(r'Now «S» lies in the principal interval, so taking the inverse tangent returns «S» itself.',
                  r'இப்போது «S» முதன்மை மதிப்பு இடைவெளியில் உள்ளது. எனவே நேர்மாறு டேன்ஜென்ட் சார்பைப் பயன்படுத்தினால் «S» மீண்டும் கிடைக்கும்.',
                  r'\tan^{-1}(\tan S)=S')),
        '5.6/6': reading(
            block(r'One way to make the square question consistent is to change «-12» to «+12» in the first equation. Use these lines and find the centre of the circle inscribed in the square.',
                  r'சதுரம் அமைய முதல் சமன்பாட்டில் «-12» என்பதை «+12» என மாற்றலாம். இக்கோடுகளால் அமையும் சதுரத்தின் உள்வட்டத்தின் மையத்தைக் காண்க.',
                  r'x^2-8x+12=0', r'y^2-14y+45=0'),
            block(r'The printed lines form a rectangle of width «4\sqrt7» and height «4». English asks for a centre and Tamil asks for a radius. Each choice gives a point. First check the printed rectangle, then solve the proposed square problem.',
                  r'அச்சிட்ட கோடுகளால் அமையும் செவ்வகத்தின் அகலம் «4\sqrt7», உயரம் «4». ஆங்கிலத்தில் மையமும் தமிழில் ஆரமும் கேட்கப்பட்டுள்ளன. விடைகள் அனைத்தும் புள்ளிகள். முதலில் செவ்வகத்தை ஆராய்ந்து பின் திருத்திய சதுரக் கணக்கைத் தீர்ப்போம்.'),
            block(r'For the proposed square, choice 1 is the unique centre. The printed rectangle only fixes the largest radius, «2».',
                  r'திருத்திய சதுரத்திற்கு ஒரே மையம் கிடைக்கும். விடை (1). அச்சிட்ட செவ்வகத்தில் மிகப்பெரிய வட்டத்தின் ஆரம் «2» மட்டுமே உறுதியாகிறது.',
                  r'(4,7)'),
            block(r'For the revised equation, the numbers «2,6» have sum «8» and product «12». Keep the same horizontal lines. Both side lengths are now equal.',
                  r'திருத்திய சமன்பாட்டில் «2,6» ஆகிய எண்களின் கூடுதல் «8», பெருக்கற்பலன் «12». கிடைமட்டக் கோடுகள் மாறவில்லை. இப்போது இரு பக்க நீளங்களும் சமம்.',
                  r'x^2-8x+12=(x-2)(x-6)',
                  r'x=2,6,\qquad y=5,9',
                  r'6-2=9-5=4'),
            block(r'The centre must be halfway between each pair of opposite sides. The distance to each side is «2», so the circle touches all four.',
                  r'எதிரெதிர்ப் பக்கங்கள் ஒவ்வொரு சோடியிலிருந்தும் மையம் சமதூரத்தில் இருக்க வேண்டும். ஒவ்வொரு பக்கத்திற்கும் மையத்திலிருந்து உள்ள தூரம் «2». எனவே வட்டம் நான்கு பக்கங்களையும் தொடுகிறது.',
                  r'h=\dfrac{2+6}{2}=4,\quad k=\dfrac{5+9}{2}=7',
                  r'4-2=6-4=7-5=9-7=2')),
        '5.6/15': reading(
            block(r'Keep the original ellipse. Read the final word for the requested curve in Tamil as “circle”. Find the circle centred at «(0,3)» through the two foci, as in English.',
                  r'முதலில் கொடுத்த நீள்வட்டத்தை மாற்ற வேண்டாம். இறுதியில் “நீள்வட்டத்தின் சமன்பாடு” என்பதை “வட்டத்தின் சமன்பாடு” எனப் படிக்கவும். «(0,3)» ஐ மையமாகக் கொண்டு இரு குவியங்கள் வழியாகவும் செல்லும் வட்டத்தைக் காண்க.'),
            block('The two foci are equally far from the given centre, fixing a single radius. Many ellipses fit the same data. Every choice describes a circle.',
                  'கொடுத்த மையத்திலிருந்து இரு குவியங்களும் சமதூரத்தில் இருப்பதால் ஒரே ஆரம் கிடைக்கிறது. இத்தரவுகளுக்குப் பல நீள்வட்டங்கள் பொருந்தும். விடைகள் அனைத்தும் வட்டங்களைக் குறிக்கின்றன.'),
            block('Choice 1 gives the required circle.',
                  'கேட்கப்பட்ட வட்டத்தின் சமன்பாடு விடை (1).',
                  r'x^2+y^2-6y-7=0'),
            block(r'Check both foci. At «y=0» each has «x^2=7», so both satisfy the circle equation.',
                  r'இரு குவியங்களையும் சரிபார்ப்போம். «y=0» இல் இரண்டிற்கும் «x^2=7». ஆகவே இரண்டும் வட்டத்தின் சமன்பாட்டை நிறைவு செய்கின்றன.',
                  r'7+0-0-7=0')),
        '6.10/3': reading(
            block(r'Find the magnitude of the scalar triple product, which gives the volume of the parallelepiped.',
                  r'இணைகரத் திண்மத்தின் கன அளவைக் கொடுக்கும் திசையிலி முப்பெருக்கலின் தனிமதிப்பைக் காண்க.',
                  r'|[\mathbf a,\mathbf b,\mathbf c]|'),
            block(r'Reversing «\mathbf c» preserves all three zero dot products. It reverses the sign of the signed product. For example, «\mathbf i\times\mathbf j=\mathbf k» gives these two possible results.',
                  r'«\mathbf c» இன் திசையை மாற்றினாலும் மூன்று புள்ளிப் பெருக்கல்களும் பூச்சியமாகவே இருக்கும். ஆனால் முப்பெருக்கலின் குறி மாறும். எடுத்துக்காட்டாக, «\mathbf i\times\mathbf j=\mathbf k» என்பதால் பின்வரும் இரு மதிப்புகளும் சாத்தியம்.',
                  r'[\mathbf i,\mathbf j,2\mathbf k]=2',
                  r'[\mathbf i,\mathbf j,-2\mathbf k]=-2'),
            block('Choice 1 gives the magnitude for either orientation.',
                  'இரு திசையமைப்புகளிலும் தனிமதிப்பைத் தருவது விடை (1).',
                  r'|[\mathbf a,\mathbf b,\mathbf c]|=|\mathbf a||\mathbf b||\mathbf c|'),
            block(r'Taking the absolute value removes either sign. If any vector is zero, both the volume and the product of lengths are zero.',
                  r'தனிமதிப்பை எடுத்தால் இரு குறிகளுக்கும் ஒரே மதிப்பு கிடைக்கும். ஏதேனும் ஒரு வெக்டர் பூச்சிய வெக்டரானால் கன அளவும் நீளங்களின் பெருக்கற்பலனும் பூச்சியம்.',
                  r'|\cos 0^\circ|=|\cos 180^\circ|=1'),
            printed=block(
                r'If «\vec a\cdot\vec b=\vec b\cdot\vec c=\vec c\cdot\vec a=0», then the value of «[\vec a,\vec b,\vec c]» is',
                r'«\vec a\cdot\vec b=\vec b\cdot\vec c=\vec c\cdot\vec a=0» எனில், «[\vec a,\vec b,\vec c]» -ன் மதிப்பு')),
        '6.10/4': reading(
            block(r'Keep the unit lengths and perpendicularity. Specify that «\mathbf a» and «\mathbf c» point in the same direction.',
                  r'அலகு நீளம், செங்குத்து ஆகிய நிபந்தனைகளைத் தக்கவைத்து, «\mathbf a» மற்றும் «\mathbf c» ஒரே திசையில் உள்ளன எனக் குறிப்பிடுக.'),
            block(r'Parallel unit vectors can point in opposite directions. Both signs satisfy the printed conditions, but they give opposite vector products.',
                  r'இணையான அலகு வெக்டர்கள் எதிர்த்திசைகளிலும் அமையலாம். இரு குறிகளும் அச்சிட்ட நிபந்தனைகளை நிறைவு செய்கின்றன. அவற்றால் கிடைக்கும் வெக்டர் பெருக்கல்கள் எதிர்த்திசைகளில் அமைகின்றன.',
                  r'\mathbf c=\pm\mathbf a'),
            block('With the same direction specified, choice 2 follows.',
                  'ஒரே திசை என்ற நிபந்தனையின்படி விடை (2).',
                  r'\mathbf a\times(\mathbf b\times\mathbf c)=\mathbf b'),
            block(r'The added condition selects the positive sign. Equal length and direction give «\mathbf c=\mathbf a». Substitute into the dot product.',
                  r'சேர்த்த நிபந்தனையால் மிகைக் குறியைத் தேர்ந்தெடுக்கிறோம். நீளமும் திசையும் சமம் என்பதால் «\mathbf c=\mathbf a». இதைப் புள்ளிப் பெருக்கலில் பிரதியிடுக.',
                  r'\mathbf a\cdot\mathbf c=|\mathbf a|^2=1',
                  r'\mathbf v=1\mathbf b-0\mathbf c=\mathbf b'),
            printed=block(
                r'If «\vec a,\vec b,\vec c» are three unit vectors such that «\vec a» is perpendicular to «\vec b», and is parallel to «\vec c» then «\vec a\times(\vec b\times\vec c)» is equal to',
                r'«\vec b» -க்கு செங்குத்தாகவும் «\vec c» -க்கு இணையாகவும் உள்ள வெக்டர் «\vec a» என்றவாறுள்ள ஓரலகு வெக்டர்கள் «\vec a,\vec b,\vec c» எனில், «\vec a\times(\vec b\times\vec c)» -க்குச் சமமானது')),
    }
