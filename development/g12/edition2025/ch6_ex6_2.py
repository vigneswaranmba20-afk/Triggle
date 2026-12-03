"""Bilingual scalar triple products, volume and coplanarity."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch6-ex6-2-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1', [
            b(r'Calculate the cross product first, then take its scalar product with «\mathbf a».',
              r'முதலில் வெக்டர் பெருக்கலைக் கணக்கிடுக. பின் அதன் «\mathbf a»-வுடனான திசையிலிப் பெருக்கலைக் காண்க.',
              r'\mathbf b\times\mathbf c=(5,-8,1)',
              r'\mathbf a\cdot(\mathbf b\times\mathbf c)=5+16+3'),
        ], [
            b('The cross product is a vector perpendicular to the last two vectors. The scalar product multiplies corresponding components and adds them, leaving a signed number. The order of the cross product matters.',
              'இறுதி இரு வெக்டர்களுக்கும் செங்குத்தான வெக்டர் அவற்றின் வெக்டர் பெருக்கல். திசையிலிப் பெருக்கலில் ஒரே இடத்திலுள்ள கூறுகளைப் பெருக்கிக் கூட்டும்போது குறியுடன் கூடிய ஓர் எண் கிடைக்கிறது. வெக்டர் பெருக்கலின் வரிசை முக்கியம்.'),
        ], b('The scalar triple product is 24.', 'திசையிலி முப்பெருக்கல் 24.')),
        q('2', [
            b('Call the three edge vectors in order the first, second and third. Cross the last two and take the scalar product with the first.',
              'மூன்று விளிம்பு வெக்டர்களையும் முதல், இரண்டாம், மூன்றாம் என வரிசைப்படுத்துக. இறுதி இரண்டை வெக்டர் பெருக்கல் செய்து முதல் வெக்டருடன் திசையிலிப் பெருக்கல் செய்க.',
              r'\mathbf b\times\mathbf c=(44,16,76)',
              r'\mathbf a\cdot(\mathbf b\times\mathbf c)',r'=-264+224+760=720'),
        ], [
            b('The cross-product magnitude is the base area. Taking the scalar product multiplies it by the signed height. Volume uses the absolute value so reversing edge order cannot make the volume negative.',
              'வெக்டர் பெருக்கலின் எண்ணளவு அடிப்பரப்பு. திசையிலிப் பெருக்கலில் அது குறியுடன் கூடிய உயரத்தால் பெருக்கப்படுகிறது. கன அளவிற்குத் தனிமதிப்பை எடுப்பதால் விளிம்புகளின் வரிசை மாறினாலும் கன அளவு எதிர்மமாகாது.'),
        ], b('Volume is 720 cubic units.', 'கன அளவு 720 கன அலகுகள்.')),
        q('3', [
            b(r'The two edges without «\lambda» have cross product «(17,-2,13)». Dot with the remaining edge and impose the volume.',
              r'«\lambda» இல்லாத இரு விளிம்புகளின் வெக்டர் பெருக்கல் «(17,-2,13)». எஞ்சிய விளிம்புடன் திசையிலிப் பெருக்கல் செய்து கன அளவைச் சமன்படுத்துக.',
              r'\mathbf a\cdot(\mathbf b\times\mathbf c)=80-2\lambda',
              r'|80-2\lambda|=90'),
            b('Solve each sign case separately.',
              'இரு குறிகளுக்கான சமன்பாடுகளையும் தனித்தனியாகத் தீர்க்கவும்.',
              r'80-2\lambda=90\ \Rightarrow\ \lambda=-5',
              r'80-2\lambda=-90\ \Rightarrow\ \lambda=85'),
        ], [
            b('The two signs represent opposite orientations of the edges. Both have the same positive volume, so both parameter values meet the question.',
              'இரு குறிகளும் விளிம்புகளின் எதிரெதிர் வரிசைத் திசைகளைக் குறிக்கின்றன. இரண்டுக்கும் ஒரே நேர்மக் கன அளவு கிடைப்பதால் இரு துணையலகு மதிப்புகளும் பொருந்துகின்றன.'),
        ], b('There are two values.', 'இரு மதிப்புகள் உள்ளன.',r'\lambda=-5,\ 85')),
        q('4', [
            b(r'Write «D=[\mathbf a,\mathbf b,\mathbf c]». In each summand, the repeated-vector term vanishes.',
              r'«D=[\mathbf a,\mathbf b,\mathbf c]» என்க. ஒவ்வொரு கூட்டுறுப்பிலும் ஒரே வெக்டர் இருமுறை வரும் முப்பெருக்கல் பூச்சியம்.',
              r'(\mathbf a+\mathbf b)\cdot(\mathbf b\times\mathbf c)=D',
              r'(\mathbf b+\mathbf c)\cdot(\mathbf c\times\mathbf a)=D',
              r'(\mathbf c+\mathbf a)\cdot(\mathbf a\times\mathbf b)=D'),
            b('Volume gives the magnitude of the signed triple product.',
              'கன அளவு, குறியுள்ள திசையிலி முப்பெருக்கலின் தனிமதிப்பைத் தருகிறது.',
              r'|D|=4,\qquad 3D=\pm12'),
        ], [
            b('Cyclic changes preserve the sign of the triple product. The stated volume does not fix the orientation of the ordered edges, so the total can have either sign.',
              'சுழற்சி முறையில் வெக்டர்களின் வரிசையை மாற்றினால் முப்பெருக்கலின் குறி மாறாது. கொடுக்கப்பட்ட கன அளவால் விளிம்புகளின் வரிசைத் திசையை அறிய முடியாது. ஆகவே கூடுதலுக்கு இரு குறிகளும் வாய்ப்புள்ளவை.'),
        ], b('The possible values are', 'சாத்தியமான மதிப்புகள்',r'\pm12')),
        q('5', [
            b('Cross the two base vectors. Its magnitude is the base area. Dot with the remaining edge to find the signed volume.',
              'இரு அடிப்பக்க வெக்டர்களை வெக்டர் பெருக்கல் செய்க. அதன் எண்ணளவு அடிப்பரப்பு. எஞ்சிய விளிம்புடன் திசையிலிப் பெருக்கல் செய்து குறியுள்ள கன அளவைக் காண்க.',
              r'\mathbf b\times\mathbf c=(14,2,10)',
              r'|\mathbf b\times\mathbf c|=10\sqrt3',
              r'\mathbf a\cdot(\mathbf b\times\mathbf c)=12'),
            b('Divide volume by the base area.',
              'கன அளவை அடிப்பரப்பால் வகுக்கவும்.',
              r'h=\dfrac{12}{10\sqrt3}=\dfrac{2\sqrt3}{5}'),
        ], [
            b('The altitude is the perpendicular distance between the parallel faces. The cross product points along a perpendicular to the base, which is why dividing the volume by that base area recovers the altitude.',
              'இணையான இரு முகங்களுக்கு இடையிலான செங்குத்துத் தொலைவே உயரம். அடிப்பக்க வெக்டர்களின் வெக்டர் பெருக்கல் அடித்தளத்திற்குச் செங்குத்தான திசையில் உள்ளது. இதனால் கன அளவை அடிப்பரப்பால் வகுக்கும்போது உயரம் கிடைக்கிறது.'),
        ], b('Altitude in units.', 'உயரம், அலகுகளில்.',r'\dfrac{2\sqrt3}{5}')),
        q('6', [
            b('The third vector equals the sum of the first two.',
              'மூன்றாம் வெக்டர் முதல் இரு வெக்டர்களின் கூடுதல்.',
              r'(2,3,1)+(1,-2,2)=(3,1,3)'),
        ], [
            b('After placing all three starting points together, any linear combination of the first two vectors is in their plane. This also makes the scalar triple product zero.',
              'மூன்று வெக்டர்களின் தொடக்கப் புள்ளிகளையும் ஒரே இடத்தில் வைத்தால் முதல் இரு வெக்டர்களின் எந்த நேரியல் சேர்ப்பும் அவற்றின் தளத்திலேயே அமையும். இதனால் திசையிலி முப்பெருக்கலும் பூச்சியம்.'),
        ], b('The three vectors are coplanar.', 'மூன்று வெக்டர்களும் ஒரு தள வெக்டர்கள்.')),
        q('7', [
            b('Use the specified first and second components. Set the scalar triple product to zero for coplanarity.',
              'கொடுத்த முதல், இரண்டாம் கூறுகளைப் பயன்படுத்துக. ஒரு தளத்தில் அமையத் திசையிலி முப்பெருக்கலைப் பூச்சியமாக்குக.',
              r'\mathbf b\times\mathbf c=(0,-c_3,2)',
              r'\mathbf a\cdot(\mathbf b\times\mathbf c)=2-c_3=0'),
        ], [
            b('The second and third components of any vector in the span of the first two must be equal. The given second component is 2, so the third must also be 2.',
              'முதல் இரு வெக்டர்களின் நேரியல் சேர்ப்பிலுள்ள எந்த வெக்டருக்கும் இரண்டாம், மூன்றாம் கூறுகள் சமம். கொடுக்கப்பட்ட இரண்டாம் கூறு 2. எனவே மூன்றாம் கூறும் 2.'),
        ], b('The required component is', 'தேவையான கூறு',r'c_3=2')),
        q('8', [
            b('Use a cyclic order for the triple product. The first cross product has constant components.',
              'முப்பெருக்கலில் சுழற்சி வரிசையைப் பயன்படுத்துக. முதல் வெக்டர் பெருக்கலின் கூறுகள் மாறாதவை.',
              r'\mathbf a\times\mathbf b=(1,-1,1)',
              r'[\mathbf a,\mathbf b,\mathbf c]=y-x+(1+x-y)=1'),
        ], [
            b(r'The middle cross-product component is «-x-(1-x)=-1». In the final scalar product, each «x» and «y» term cancels against its opposite. This is an identity for every real pair.',
              r'வெக்டர் பெருக்கலின் நடுக்கூறு «-x-(1-x)=-1». இறுதித் திசையிலிப் பெருக்கலில் «x», «y» உறுப்புகள் எதிர்க்குறியுள்ள உறுப்புகளுடன் நீங்குகின்றன. எல்லா மெய்யெண் சோடிகளுக்கும் இது ஒரு முற்றொருமை.'),
        ], b('The scalar triple product is always 1.',
             'திசையிலி முப்பெருக்கல் எப்போதும் 1.')),
        q('9', [
            b('Coplanarity makes the determinant of the component rows zero. Expand that determinant.',
              'ஒரு தளத்தில் அமைவதால் கூறுகளின் நிரைகளால் அமைந்த அணிக்கோவை பூச்சியம். அந்த அணிக்கோவையை விரித்தெழுதுக.',
              r'\begin{vmatrix}a&a&c\\1&0&1\\c&c&b\end{vmatrix}=c^2-ab=0'),
        ], [
            b(r'The algebra proves «c^2=ab». For the usual geometric mean, require «a,b\geq0» and take the nonnegative root. Without these assumptions the signed value of «c» is not fixed, for example «a=b=1,c=-1» also gives coplanarity.',
              r'இயற்கணிதத்திலிருந்து «c^2=ab» கிடைக்கிறது. வழக்கமான பெருக்குச் சராசரிக்கு «a,b\geq0» வேண்டும்; குறையற்ற வர்க்கமூலத்தை எடுக்க வேண்டும். இந்த நிபந்தனைகள் இன்றி «c»-இன் குறியைத் தீர்மானிக்க முடியாது. எடுத்துக்காட்டாக «a=b=1,c=-1» என்றாலும் வெக்டர்கள் ஒரு தளத்தில் அமைகின்றன.'),
        ], b(r'Coplanarity gives the first relation. The geometric-mean conclusion requires «a,b\ge0» and «c\ge0».',
             r'ஒரு தளத்தில் அமைவதால் முதல் தொடர்பு கிடைக்கிறது. பெருக்குச் சராசரி என்ற முடிவுக்கு «a,b\ge0», «c\ge0» தேவை.',
             r'c^2=ab',r'c=\sqrt{ab}\quad(a,b,c\ge0)')),
        q('10', [
            b(r'The cross product of «\mathbf a» and «\mathbf b» is parallel or antiparallel to the unit vector «\mathbf c». Dotting with it keeps the magnitude, with possibly a minus sign.',
              r'«\mathbf a», «\mathbf b» ஆகியவற்றின் வெக்டர் பெருக்கல் அலகு வெக்டர் «\mathbf c»-க்கு இணையாகவோ எதிர்த்திசையிலோ அமையும். அதனுடன் திசையிலிப் பெருக்கல் செய்யும்போது எண்ணளவு மாறாது; குறி மாறலாம்.',
              r'|[\mathbf a,\mathbf b,\mathbf c]|=|\mathbf a\times\mathbf b|',
              r'|\mathbf a\times\mathbf b|=|\mathbf a||\mathbf b|\sin\dfrac\pi6'),
        ], [
            b('The stated angle is neither zero nor a straight angle, so the two vectors span a plane with a unique perpendicular direction up to sign. The sine is one half. Squaring removes the sign and squares the factor one half.',
              'கொடுத்த கோணம் பூச்சியமோ நேர்க்கோணமோ அல்ல. எனவே இரு வெக்டர்களும் ஒரு தளத்தை அமைக்கின்றன. அதற்குச் செங்குத்தான திசை குறி வரை ஒன்றே. சைன் மதிப்பு அரை. வர்க்கப்படுத்தினால் குறி நீங்கி அரையின் வர்க்கம் கிடைக்கிறது.'),
        ], b('The required identity follows.', 'கேட்கப்பட்ட முற்றொருமை கிடைக்கிறது.',
             r'[\mathbf a,\mathbf b,\mathbf c]^2=\dfrac14|\mathbf a|^2|\mathbf b|^2')),
    ]
