"""Bilingual planes from points, directions and perpendicular planes."""
from functools import partial
from content import block as b, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch6-ex6-7-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1',[
            b('Read both line directions from the denominators. Cross them and scale the result to find a normal.',
              'பகுதிகளிலிருந்து இரு கோட்டுத் திசைகளையும் காண்க. அவற்றை வெக்டர் பெருக்கல் செய்து அளவுமாற்றிச் செங்குத்து வெக்டரைக் காண்க.',
              r'\mathbf u=(2,3,1),\quad \mathbf v=(2,-5,-3)',
              r'\mathbf n=(1,-2,4)',r'\mathbf n\cdot(2,3,6)=20'),
        ],[
            b('A plane parallel to both directions has a normal perpendicular to both. The directions are independent, so their cross product fixes the normal up to scale. The given point fixes the constant.',
              'இரு திசைகளுக்கும் இணையான தளத்தின் செங்குத்து வெக்டர் அவை இரண்டுக்கும் செங்குத்து. திசைகள் சார்பற்றவை என்பதால் அவற்றின் வெக்டர் பெருக்கல் செங்குத்துத் திசையை நிர்ணயிக்கிறது. கொடுத்த புள்ளி மாறிலியை நிர்ணயிக்கிறது.'),
        ],b('Vector and Cartesian equations.','வெக்டர் மற்றும் கார்டீசியன் சமன்பாடுகள்.',
             r'\mathbf r\cdot(1,-2,4)=20',r'x-2y+4z=20')),
        q('2',[
            b('Use the difference of the given points and the normal of the given plane as two directions in the required plane.',
              'கொடுத்த புள்ளிகளின் வித்தியாச வெக்டரையும் கொடுத்த தளத்தின் செங்குத்து வெக்டரையும் தேவைப்படும் தளத்தின் இரு திசைகளாகப் பயன்படுத்துக.',
              r'\mathbf u=(7,1,5)',r'\mathbf v=(2,6,6)',r'\mathbf n=(3,4,-5)'),
            b('Use either given point to find the constant.',
              'கொடுத்த புள்ளிகளில் ஒன்றைப் பிரதியிட்டு மாறிலியைக் காண்க.',
              r'\mathbf n\cdot(2,2,1)=9'),
        ],[
            b('For perpendicular planes their normals must be perpendicular. The new normal must also be perpendicular to the vector between the required plane’s two points. A cross product enforces both conditions.',
              'செங்குத்துத் தளங்களின் செங்குத்து வெக்டர்கள் ஒன்றுக்கொன்று செங்குத்து. புதிய செங்குத்து வெக்டர் தேவைப்படும் தளத்தின் இரு புள்ளிகளை இணைக்கும் வெக்டருக்கும் செங்குத்து. வெக்டர் பெருக்கல் இரு நிபந்தனைகளையும் நிறைவு செய்கிறது.'),
        ],b('Vector and Cartesian equations.','வெக்டர் மற்றும் கார்டீசியன் சமன்பாடுகள்.',
             r'\mathbf r\cdot(3,4,-5)=9',r'3x+4y-5z=9')),
        q('3',[
            b('Subtract the point pairs to get two independent directions. The second can be reversed for convenience.',
              'ஒவ்வொரு புள்ளிச் சோடியிலும் கழித்து இரு சார்பற்ற திசைகளைப் பெறுக. கணக்குக்கு வசதியாக இரண்டாம் திசையைத் திருப்பலாம்.',
              r'\mathbf u=(-1,-4,2)',r'\mathbf v=(3,-4,5)'),
            b('Their cross product gives a normal after scaling.',
              'வெக்டர் பெருக்கலை அளவுமாற்றிச் செங்குத்து வெக்டரைக் காண்க.',
              r'\mathbf n=(12,-11,-16)',r'\mathbf n\cdot(2,2,1)=-14'),
        ],[
            b('Starting from the first given point, moving independently in the two directions reaches every point of the plane. Both directions have zero scalar product with the normal, so the parameter form satisfies the Cartesian equation.',
              'முதல் புள்ளியிலிருந்து இரு திசைகளிலும் தனித்தனியாக நகர்ந்தால் தளத்தின் எல்லாப் புள்ளிகளையும் அடையலாம். இரு திசைகளுக்கும் செங்குத்து வெக்டருடனான திசையிலிப் பெருக்கல் பூச்சியம். எனவே துணையலகு வடிவம் கார்டீசியன் சமன்பாட்டை நிறைவு செய்கிறது.'),
        ],b('Parametric and Cartesian equations.','துணையலகு மற்றும் கார்டீசியன் சமன்பாடுகள்.',
             r'\begin{aligned}\mathbf r&=(2,2,1)+s(-1,-4,2)\\&\quad+t(3,-4,5)\end{aligned}',
             r'12x-11y-16z=-14')),
        q('4',[
            b('The unknown normal must be perpendicular to both the given plane normal and the line direction.',
              'தேவையான தளத்தின் செங்குத்து வெக்டர் கொடுத்த தளத்தின் செங்குத்துக்கும் கோட்டின் திசைக்கும் செங்குத்தாக வேண்டும்.',
              r'\mathbf u=(1,2,-3)',r'\mathbf v=(3,-1,1)',
              r'\mathbf n=(1,10,7)'),
            b('The constant is the normal dotted with the given point.',
              'செங்குத்து வெக்டருக்கும் கொடுத்த புள்ளியின் நிலைவெக்டருக்கும் திசையிலிப் பெருக்கல் செய்து மாறிலியைக் காண்க.',
              r'\mathbf n\cdot(1,-2,4)=9'),
        ],[
            b('The plane’s perpendicularity condition uses the other plane normal. Its parallelism condition uses the line direction. The cross product is nonzero, so the two conditions fix the new normal up to scale.',
              'தளங்களின் செங்குத்து நிபந்தனை கொடுத்த தளத்தின் செங்குத்து வெக்டரைப் பயன்படுத்துகிறது. கோட்டுடன் இணையாகும் நிபந்தனை அதன் திசையைப் பயன்படுத்துகிறது. வெக்டர் பெருக்கல் பூச்சியமல்ல என்பதால் புதிய செங்குத்துத் திசை நிர்ணயிக்கப்படுகிறது.'),
        ],b('Vector and Cartesian equations.','வெக்டர் மற்றும் கார்டீசியன் சமன்பாடுகள்.',
             r'\mathbf r\cdot(1,10,7)=9',r'x+10y+7z=9')),
        q('5',[
            b('Use the line base point and its direction. A second direction in the required plane is the original plane’s normal.',
              'கோட்டின் அடிப்புள்ளியையும் திசையையும் எடுக்கவும். கொடுத்த தளத்தின் செங்குத்து வெக்டர் தேவைப்படும் தளத்தின் இரண்டாம் திசை.',
              r'\mathbf p=(1,-1,3)',r'\mathbf u=(2,-1,4)',r'\mathbf v=(1,2,1)'),
            b('Cross the two directions, reverse the sign and substitute the base point.',
              'இரு திசைகளின் வெக்டர் பெருக்கலின் குறியை மாற்றி அடிப்புள்ளியைப் பிரதியிடுக.',
              r'\mathbf n=(9,-2,-5)',r'\mathbf n\cdot\mathbf p=-4'),
        ],[
            b('Setting the second parameter to zero produces the entire given line. Including the original plane’s normal as a direction makes the new plane perpendicular to the original plane.',
              'இரண்டாம் துணையலகைப் பூச்சியமாக்கினால் கொடுத்த கோடு முழுவதும் கிடைக்கும். கொடுத்த தளத்தின் செங்குத்து வெக்டரை ஒரு திசையாகக் கொண்டதால் புதிய தளம் கொடுத்த தளத்திற்குச் செங்குத்தாகிறது.'),
        ],b('Parametric and Cartesian equations.','துணையலகு மற்றும் கார்டீசியன் சமன்பாடுகள்.',
             r'\begin{aligned}\mathbf r&=(1,-1,3)+s(2,-1,4)\\&\quad+t(1,2,1)\end{aligned}',
             r'9x-2y-5z=-4')),
        q('6',[
            b('Use the first point as base. Subtract it from the other two points.',
              'முதற்புள்ளியை அடிப்புள்ளியாகக் கொள்க. மற்ற இரு புள்ளிகளிலிருந்து அதைக் கழிக்கவும்.',
              r'\mathbf u=(-4,-8,8)',r'\mathbf v=(3,-2,0)'),
            b('The cross product is a positive multiple of the following normal.',
              'வெக்டர் பெருக்கல் பின்வரும் செங்குத்து வெக்டரின் நேர்ம மடங்கு.',
              r'\mathbf n=(2,3,4)',r'\mathbf n\cdot(3,6,-2)=16'),
        ],[
            b('The noncollinear points give two independent directions. Their cross product is perpendicular to the whole plane. Every given point has scalar product 16 with the normal.',
              'ஒரே கோட்டில் அமையாத புள்ளிகளால் இரு சார்பற்ற திசைகள் கிடைக்கின்றன. அவற்றின் வெக்டர் பெருக்கல் முழுத் தளத்திற்கும் செங்குத்து. கொடுத்த ஒவ்வொரு புள்ளியின் நிலைவெக்டருடனான திசையிலிப் பெருக்கல் 16.'),
        ],b('Parametric, non-parametric vector and Cartesian equations.',
             'முறையே துணையலகு வெக்டர், துணையலகு அல்லாத வெக்டர், கார்டீசியன் சமன்பாடுகள்.',
             r'\begin{aligned}\mathbf r&=(3,6,-2)+s(-4,-8,8)\\&\quad+t(3,-2,0)\end{aligned}',
             r'\mathbf r\cdot(2,3,4)=16',r'2x+3y+4z=16')),
        q('7',[
            b('Use the coefficients of the two parameters as in-plane directions. Cross them and scale.',
              'இரு துணையலகுகளின் கெழுக்களைத் தளத் திசைகளாக எடுக்கவும். அவற்றை வெக்டர் பெருக்கல் செய்து அளவுமாற்றுக.',
              r'\mathbf u=(-1,2,1)',r'\mathbf v=(-5,-4,-5)',r'\mathbf n=(3,5,-7)'),
            b('Set both parameters to zero to get the base point.',
              'இரு துணையலகுகளையும் பூச்சியமாக்கி அடிப்புள்ளியைக் காண்க.',
              r'\mathbf n\cdot(6,-1,1)=6'),
        ],[
            b('The normal is perpendicular to both parameter directions. Dotting any point of the parametric plane with it removes both parameter terms, leaving the same constant.',
              'செங்குத்து வெக்டர் இரு துணையலகுத் திசைகளுக்கும் செங்குத்து. தளத்தின் எந்தப் புள்ளியுடனும் திசையிலிப் பெருக்கல் செய்தால் இரு துணையலகு உறுப்புகளும் நீங்கி அதே மாறிலி கிடைக்கும்.'),
        ],b('Vector and Cartesian equations.','வெக்டர் மற்றும் கார்டீசியன் சமன்பாடுகள்.',
             r'\mathbf r\cdot(3,5,-7)=6',r'3x+5y-7z=6')),
    ]
