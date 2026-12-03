"""Bilingual plane equations, orientation, distance and intercepts."""
from functools import partial
from content import block as b, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch6-ex6-6-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1',[
            b('Normalize the given normal and use the signed projection of any position vector onto it.',
              'கொடுத்த செங்குத்து வெக்டரை அலகு வெக்டராக்குக. நிலைவெக்டரின் அத்திசை வீழலைக் குறியுடன் பயன்படுத்துக.',
              r'\mathbf n=(3,-4,5)',r'|\mathbf n|=5\sqrt2',
              r'\hat{\mathbf n}=\dfrac{(3,-4,5)}{5\sqrt2}'),
        ],[
            b('Distance from the origin is unsigned. The printed answer takes the normal to point from the origin towards the plane, giving a positive projection. If the stated normal is any normal to the plane, either side of the origin is possible.',
              'ஆதியிலிருந்து தொலைவிற்கு குறி இல்லை. அச்சிட்ட விடையில் செங்குத்து ஆதியிலிருந்து தளத்தை நோக்குவதாகக் கொள்ளப்படுகிறது; அப்போது வீழல் நேர்மம். கொடுத்த திசை தளத்திற்கான ஒரு செங்குத்து மட்டுமெனில் ஆதியின் இருபுறமும் தளம் அமையலாம்.'),
        ],b('With the textbook orientation the scalar product equals 7. With unsigned distance both signs are possible.',
             'பாடநூல் எடுத்த திசையில் திசையிலிப் பெருக்கல் 7. தொலைவு மட்டும் கொடுத்தால் இரு குறிகளும் பொருந்தும்.',
             r'\mathbf r\cdot\dfrac{(3,-4,5)}{5\sqrt2}=7',
             r'\left|\mathbf r\cdot\dfrac{(3,-4,5)}{5\sqrt2}\right|=7')),
        q('2',[
            b('Use the three coordinate coefficients as the normal and calculate its length.',
              'மூன்று ஆயக் கெழுக்களைச் செங்குத்து வெக்டரின் கூறுகளாகக் கொண்டு அதன் நீளத்தைக் காண்க.',
              r'\mathbf n=(12,3,-4)',r'|\mathbf n|=\sqrt{144+9+16}=13'),
            b('Divide the equation by 13 to put the normal in unit form.',
              'செங்குத்து வெக்டரை அலகு வடிவில் பெறச் சமன்பாட்டை 13-ஆல் வகுக்கவும்.',
              r'\mathbf r\cdot\dfrac{(12,3,-4)}{13}=\dfrac{65}{13}'),
        ],[
            b('The components of the unit normal are its direction cosines. Each point on the plane has the same projection onto that normal. The absolute value of the projection is the perpendicular distance from the origin.',
              'அலகுச் செங்குத்து வெக்டரின் கூறுகளே திசைக்கொசைன்கள். தளத்திலுள்ள ஒவ்வொரு புள்ளியின் அச்செங்குத்துத் திசை வீழலும் ஒன்றே. அதன் தனிமதிப்பே ஆதியிலிருந்து செங்குத்துத் தொலைவு.'),
        ],b('Direction cosines, vector equation and distance, respectively.',
             'முறையே திசைக்கொசைன்கள், வெக்டர் சமன்பாடு, தொலைவு.',
             r'\left(\dfrac{12}{13},\dfrac3{13},-\dfrac4{13}\right)',
             r'\mathbf r\cdot\dfrac{(12,3,-4)}{13}=5',r'd=5')),
        q('3',[
            b('The displacement from the known point to any other point of the plane is perpendicular to the normal.',
              'தளத்தின் தெரிந்த புள்ளியிலிருந்து மற்றொரு புள்ளிக்கான இடப்பெயர்வு செங்குத்து வெக்டருக்குச் செங்குத்தாகும்.',
              r'(\mathbf r-(2,6,3))\cdot(1,3,5)=0',r'(2,6,3)\cdot(1,3,5)=35'),
        ],[
            b('This zero scalar product forces the displacement to lie in the plane. Expanding it gives one linear equation in the three Cartesian coordinates.',
              'திசையிலிப் பெருக்கல் பூச்சியம் என்பதால் இடப்பெயர்வு தளத்தில் அமைகிறது. பெருக்கலை விரித்தெழுதினால் மூன்று கார்டீசியன் ஆயங்களுக்கான நேரிய சமன்பாடு கிடைக்கும்.'),
        ],b('Vector and Cartesian forms.','வெக்டர் மற்றும் கார்டீசியன் வடிவங்கள்.',
             r'\mathbf r\cdot(1,3,5)=35',r'x+3y+5z=35')),
        q('4',[
            b('Equal angles with the positive coordinate axes give equal components of the normal. Use the stated length.',
              'நேர்ம ஆய அச்சுகளுடன் சம கோணங்கள் ஏற்படுவதால் செங்குத்து வெக்டரின் கூறுகள் சமம். கொடுத்த நீளத்தைப் பயன்படுத்துக.',
              r'\mathbf n=(k,k,k)',r'\sqrt3\,|k|=3\sqrt3'),
            b('The English prompt specifies acute angles, which gives the positive components. The Tamil prompt specifies equal angles, which also allows the opposite normal. Either normal gives the same plane.',
              'ஆங்கில வினாவில் குறுங்கோணங்கள் என்பதால் கூறுகள் மிகையெண்கள். தமிழ் வினாவில் சம கோணங்கள் என்பதால் எதிர்த்திசைச் செங்குத்தும் பொருந்தும். இரு செங்குத்து வெக்டர்களும் ஒரே தளத்தைத் தருகின்றன.',
              r'\mathbf n=(3,3,3)\parallel(1,1,1)'),
        ],[
            b(r'The opposite normal would give an equivalent equation. Substitute the given point into «x+y+z» to fix the constant at 2.',
              r'எதிர்த்திசைச் செங்குத்தைப் பயன்படுத்தினாலும் சமமான சமன்பாடே கிடைக்கும். கொடுத்த புள்ளியை «x+y+z»-இல் பிரதியிட்டால் மாறிலி 2.'),
        ],b('The plane equations are','தளத்தின் சமன்பாடுகள்',
             r'\mathbf r\cdot(1,1,1)=2',r'x+y+z=2')),
        q('5',[
            b('Write the plane in coordinates and find each axis intersection in turn.',
              'தளத்தை ஆய வடிவில் எழுதி ஒவ்வோர் அச்சுடனான சந்திப்பையும் காண்க.',
              r'6x+4y-3z=12',r'6x=12,\quad 4y=12,\quad -3z=12'),
        ],[
            b('On each axis the other two coordinates are zero. An intercept can be negative because it records a signed coordinate, not a distance.',
              'ஒவ்வோர் அச்சிலும் மற்ற இரு ஆயங்களும் பூச்சியம். வெட்டுத்துண்டு தொலைவு அல்ல; குறியுள்ள ஆயம் என்பதால் அது எதிர்மமாக இருக்கலாம்.'),
        ],b('The signed intercepts on the axes in order are 2, 3 and −4.',
             'ஆய அச்சுகளில் முறையே குறியுடன் கூடிய வெட்டுத்துண்டுகள் 2, 3, −4.')),
        q('6',[
            b(r'Let the axis intercepts be «a,b,c». The triangle vertices are «(a,0,0)», «(0,b,0)» and «(0,0,c)». Average their coordinates.',
              r'ஆய அச்சு வெட்டுத்துண்டுகள் «a,b,c» என்க. முக்கோண முனைகள் «(a,0,0)», «(0,b,0)», «(0,0,c)». அவற்றின் ஆயங்களின் சராசரியைக் காண்க.',
              r'(u,v,w)=\left(\dfrac a3,\dfrac b3,\dfrac c3\right)'),
            b('Insert the resulting intercepts into the intercept form of a plane.',
              'கிடைத்த வெட்டுத்துண்டுகளைத் தளத்தின் வெட்டுத்துண்டு வடிவில் பிரதியிடுக.',
              r'\dfrac{x}{3u}+\dfrac{y}{3v}+\dfrac{z}{3w}=1'),
        ],[
            b('Substituting each vertex makes exactly one fraction equal to one. A genuine triangle of three unique axis intersections requires nonzero intercepts, so all these divisions are defined.',
              'ஒவ்வொரு முனையையும் பிரதியிட்டால் ஒரே ஒரு பின்னம் மட்டும் ஒன்றாகும். மூன்று தனித்த அச்சுச் சந்திப்புகளால் உண்மையான முக்கோணம் அமைய வெட்டுத்துண்டுகள் பூச்சியமற்றவையாக வேண்டும். ஆகவே இவ்வகுத்தல்கள் வரையறுக்கப்பட்டவை.'),
        ],b('The plane equation is','தளச் சமன்பாடு',r'\dfrac{x}{u}+\dfrac{y}{v}+\dfrac{z}{w}=3')),
    ]
