"""Bilingual plane families, distances, projections and angles."""
from functools import partial
from content import block as b, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch6-ex6-9-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1',[
            b(r'Put both plane equations into zero form and call them «F_1=0» and «F_2=0», in order.',
              r'இரு தளச் சமன்பாடுகளையும் பூச்சிய வடிவில் எழுதி, முறையே «F_1=0», «F_2=0» என்க.',
              r'F_1=2x-7y+4z-3',r'F_2=3x-5y+4z+11'),
            b('At the given point their values are −2 and 12. Use the linear combination that vanishes there.',
              'கொடுத்த புள்ளியில் அவற்றின் மதிப்புகள் −2, 12. அங்கு பூச்சியமாகும் நேரியல் சேர்ப்பை எடுக்கவும்.',
              r'6(-2)+12=0',r'6F_1+F_2=0'),
        ],[
            b('Both expressions vanish along the common line, so every nontrivial linear combination also contains it. The given point is outside that line and fixes the plane uniquely.',
              'பொது வெட்டுக்கோட்டில் இரு கோவைகளும் பூச்சியம். ஆகவே ஒவ்வொரு பூச்சியமற்ற நேரியல் சேர்ப்பும் அக்கோட்டைக் கொண்டிருக்கும். கொடுத்த புள்ளி அக்கோட்டிற்கு வெளியே உள்ளது; அது தளத்தைத் தனித்துக் குறிப்பிடுகிறது.'),
        ],b('The plane is','தளச் சமன்பாடு',r'15x-47y+28z-7=0')),
        q('2',[
            b(r'Let «F_1=x+2y+3z-2» and «F_2=x-y+z-3». First consider the planes «F_1+\lambda F_2=0».',
              r'«F_1=x+2y+3z-2», «F_2=x-y+z-3» என்க. முதலில் «F_1+\lambda F_2=0» என்ற தளங்களைக் கருதுக.',
              r'\mathbf n=(1+\lambda,2-\lambda,3+\lambda)',r'|\mathbf n|^2=3\lambda^2+4\lambda+14'),
            b('The point gives a numerator equal to twice the absolute parameter. Square the distance condition and simplify.',
              'கொடுத்த புள்ளியால் தொகுதி துணையலகின் தனிமதிப்பின் இரு மடங்காகிறது. தொலைவு நிபந்தனையை வர்க்கப்படுத்திச் சுருக்குக.',
              r'\dfrac{4\lambda^2}{3\lambda^2+4\lambda+14}=\dfrac43',
              r'4\lambda+14=0\ \Rightarrow\ \lambda=-\dfrac72'),
        ],[
            b(r'Fixing the coefficient of «F_1» at one leaves out «F_2=0» itself. At the given point «F_2=-2» and the length of its normal is «\sqrt3», so this plane also meets the distance condition. Both printed keys list the first result only.',
              r'«F_1»-ன் கெழுவை 1 என வைத்ததால் «F_2=0» தளம் தொகுதியில் இடம்பெறாது. கொடுத்த புள்ளியில் «F_2=-2»; அதன் செங்குத்து வெக்டரின் நீளம் «\sqrt3». எனவே இந்தத் தளமும் தொலைவு நிபந்தனையை நிறைவு செய்கிறது. இரு அச்சு விடைக்குறிப்புகளிலும் முதல் தளம் மட்டுமே உள்ளது.',
              r'd=\dfrac{|-2|}{\sqrt3}=\dfrac2{\sqrt3}'),
        ],b('Both planes meet the conditions.','இரு தளங்களும் நிபந்தனைகளை நிறைவு செய்கின்றன.',
             r'5x-11y+z-17=0',r'x-y+z-3=0')),
        q('3',[
            b('Use the direction of the line and the normal of the plane.',
              'கோட்டின் திசை வெக்டரையும் தளத்தின் செங்குத்து வெக்டரையும் பயன்படுத்துக.',
              r'\mathbf d=(1,2,-2)',r'\mathbf n=(6,3,2)',
              r'\mathbf d\cdot\mathbf n=8'),
            b('The sine of the line-to-plane angle is the absolute normalized scalar product.',
              'கோட்டிற்கும் தளத்திற்கும் இடைப்பட்ட கோணத்தின் சைன், நீளங்களால் வகுக்கப்பட்ட திசையிலிப் பெருக்கலின் தனிமதிப்பு.',
              r'\sin\theta=\dfrac{8}{3\cdot7}=\dfrac8{21}'),
        ],[
            b('The plane normal is perpendicular to the plane. Consequently the smaller angle to the plane is complementary to the smaller angle to its normal. This changes cosine to sine.',
              'தளத்தின் செங்குத்து வெக்டர் தளத்திற்குச் செங்குத்து. எனவே தளத்துடன் ஏற்படும் சிறிய கோணமும் செங்குத்துடன் ஏற்படும் சிறிய கோணமும் நிரப்புக் கோணங்கள். இதனால் கொசைனுக்குப் பதில் சைன் வருகிறது.'),
        ],b('The angle is','கோணம்',r'\sin^{-1}\left(\dfrac8{21}\right)')),
        q('4',[
            b('Read the two normals and use the absolute scalar product for the smaller angle.',
              'இரு செங்குத்து வெக்டர்களையும் காண்க. சிறிய கோணத்திற்குத் திசையிலிப் பெருக்கலின் தனிமதிப்பைப் பயன்படுத்துக.',
              r'\mathbf n_1=(1,1,-2)',r'\mathbf n_2=(2,-2,1)',
              r'\mathbf n_1\cdot\mathbf n_2=-2'),
        ],[
            b('Reversing a normal does not change its plane. Taking the absolute value makes the angle independent of which sign is used for either normal.',
              'ஒரு செங்குத்துத் திசையைத் திருப்பினாலும் அதன் தளம் மாறாது. தனிமதிப்பைப் பயன்படுத்துவதால் எந்தச் செங்குத்தின் குறியை மாற்றினாலும் கோணம் மாறாது.'),
        ],b('The smaller angle is','சிறிய கோணம்',r'\cos^{-1}\left(\dfrac2{3\sqrt6}\right)')),
        q('5',[
            b('Keep the same normal and substitute the required point to find the new constant.',
              'அதே செங்குத்து வெக்டரை வைத்துக்கொண்டு கொடுத்த புள்ளியைப் பிரதியிட்டுப் புதிய மாறிலியைக் காண்க.',
              r'(2,-3,5)\cdot(3,4,-1)=-11'),
            b('Divide the absolute difference of the constants by the normal length.',
              'மாறிலிகளின் வித்தியாசத்தின் தனிமதிப்பைச் செங்குத்து வெக்டரின் நீளத்தால் வகுக்கவும்.',
              r'd=\dfrac{|11-7|}{\sqrt{4+9+25}}'),
        ],[
            b('Use the same coefficients for the coordinate terms in both equations before comparing constants. Their difference measures displacement along the common normal after normalization.',
              'மாறிலிகளை ஒப்பிடும் முன் இரு தளச் சமன்பாடுகளிலும் ஆய உறுப்புகளுக்கு ஒரே கெழுக்களை வைத்துக்கொள்ள வேண்டும். பின்னர் இயல்பாக்கிய மாறிலிகளின் வித்தியாசம் பொதுச் செங்குத்துத் திசையிலான இடப்பெயர்வை அளக்கும்.'),
        ],b('The plane and distance are','தளச் சமன்பாடும் தொலைவும்',
             r'2x-3y+5z+11=0',r'd=\dfrac4{\sqrt{38}}')),
        q('6',[
            b('Evaluate the zero-form equation at the point and divide its absolute value by the normal length.',
              'பூச்சிய வடிவச் சமன்பாட்டில் புள்ளியைப் பிரதியிடுக. கிடைக்கும் மதிப்பின் தனிமதிப்பைச் செங்குத்து வெக்டரின் நீளத்தால் வகுக்கவும்.',
              r'1-(-2)+3-5=1',r'|(1,-1,1)|=\sqrt3'),
        ],[
            b('The expression changes by the normal length per unit travelled perpendicular to the plane. Dividing by that length therefore converts its value into a distance.',
              'தளத்திற்குச் செங்குத்தாக ஓர் அலகு நகரும்போது கோவையின் மதிப்பு செங்குத்து வெக்டரின் நீளத்தால் மாறும். அந்த நீளத்தால் வகுத்தால் கோவையின் மதிப்பு தொலைவாக மாறுகிறது.'),
        ],b('The perpendicular length in units is','செங்குத்தின் நீளம், அலகுகளில்.',
             r'\dfrac1{\sqrt3}')),
        q('7',[
            b('Use a common line parameter and substitute into the plane.',
              'கோட்டிற்கு ஒரு பொதுத் துணையலகைப் பயன்படுத்தித் தளத்தில் பிரதியிடுக.',
              r'(x,y,z)=(1+t,2t,-1+t)',r'2t=2\ \Rightarrow\ t=1'),
            b('Use the line direction and plane normal for the angle.',
              'கோட்டின் திசையையும் தளத்தின் செங்குத்தையும் கொண்டு கோணத்தைக் காண்க.',
              r'\mathbf d=(1,2,1)',r'\mathbf n=(2,-1,2)',
              r'\sin\theta=\dfrac2{3\sqrt6}'),
        ],[
            b('The intersection parameter gives coordinates that satisfy both the line and the plane. For the angle, the normal forms the complementary angle to the line, so the normalized scalar product gives the sine.',
              'சந்திப்புத் துணையலகால் கிடைக்கும் ஆயங்கள் கோட்டையும் தளத்தையும் நிறைவு செய்கின்றன. செங்குத்து வெக்டருடன் கோடு அமைக்கும் கோணம் நிரப்புக் கோணம். ஆகவே நீளங்களால் வகுக்கப்பட்ட திசையிலிப் பெருக்கல் சைனைத் தருகிறது.'),
        ],b('The intersection and angle are','சந்திப்புப் புள்ளியும் கோணமும்',
             r'(2,2,0)',r'\sin^{-1}\left(\dfrac2{3\sqrt6}\right)')),
        q('8',[
            b('Move from the given point along the plane normal and impose the plane equation.',
              'கொடுத்த புள்ளியிலிருந்து தளத்தின் செங்குத்து வெக்டர் வழியாக நகர்ந்து தளச் சமன்பாட்டை நிறைவு செய்க.',
              r'H=(4,3,2)+t(1,2,3)',r'16+14t=2\ \Rightarrow\ t=-1'),
            b('Take the length of the displacement from the original point.',
              'தொடக்கப் புள்ளியிலிருந்து இடப்பெயர்ச்சியின் நீளத்தைக் காண்க.',
              r'H=(3,1,-1)',r'|(-1,-2,-3)|=\sqrt{14}'),
        ],[
            b('The foot is on the plane and its connector follows the normal. The negative parameter only says that the move is opposite the chosen normal, so the length remains positive.',
              'செங்குத்தின் அடி தளத்தில் உள்ளது. அதை இணைக்கும் வெக்டர் செங்குத்துத் திசையில் உள்ளது. எதிர்மத் துணையலகு தேர்ந்தெடுத்த செங்குத்தின் எதிர்த்திசையில் நகர்வதைக் குறிக்கிறது; நீளம் நேர்மமாகவே உள்ளது.'),
        ],b('The foot and perpendicular length are','செங்குத்தின் அடியும் நீளமும்',
             r'(3,1,-1)',r'\sqrt{14}')),
    ]
