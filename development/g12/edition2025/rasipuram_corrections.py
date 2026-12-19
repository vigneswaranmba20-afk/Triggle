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
    }
