"""Bilingual coplanarity and containing planes."""
from functools import partial
from content import block as b, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch6-ex6-8-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1',[
            b('Cross the two line directions and take the scalar product with the displacement between their base points.',
              'இரு கோட்டுத் திசைகளையும் வெக்டர் பெருக்கல் செய்க. அடிப்புள்ளிகளுக்கு இடையிலான இடப்பெயர்வுடன் திசையிலிப் பெருக்கல் செய்க.',
              r'\mathbf n=(17,-47,-24)',r'\mathbf w=(3,-3,8)',r'\mathbf w\cdot\mathbf n=0'),
            b('Use the first base point to find the plane constant.',
              'முதல் அடிப்புள்ளியைப் பயன்படுத்தித் தள மாறிலியைக் காண்க.',
              r'(5,7,-3)\cdot\mathbf n=-172'),
        ],[
            b('The normal is nonzero, so the two directions are independent. A zero triple product places the connector in the span of the directions. The two base points and both directions therefore lie in a single plane.',
              'செங்குத்து வெக்டர் பூச்சியமல்ல என்பதால் இரு திசைகளும் சார்பற்றவை. திசையிலி முப்பெருக்கல் பூச்சியம் என்பதால் இணைப்பு வெக்டர் அவ்விரு திசைகளின் நேரியல் சேர்ப்பில் அமைகிறது. எனவே இரு அடிப்புள்ளிகளும் திசைகளும் ஒரே தளத்தில் உள்ளன.'),
        ],b('The lines are coplanar. The plane is','கோடுகள் ஒரே தளத்தில் உள்ளன. தளச் சமன்பாடு',
             r'\mathbf r\cdot(17,-47,-24)=-172')),
        q('2',[
            b('Read the base points and direction vectors. Take a scaled cross product of the two directions.',
              'அடிப்புள்ளிகளையும் திசை வெக்டர்களையும் காண்க. இரு திசைகளின் வெக்டர் பெருக்கலை அளவுமாற்றுக.',
              r'\mathbf u=(1,1,3)',r'\mathbf v=(-3,2,1)',r'\mathbf n=(1,2,-1)'),
            b('Check that both base points have the same scalar product with the normal.',
              'இரு அடிப்புள்ளிகளுக்கும் செங்குத்து வெக்டருடனான திசையிலிப் பெருக்கல்கள் சமம் எனச் சரிபார்க்கவும்.',
              r'(2,3,4)\cdot\mathbf n=4',r'(1,4,5)\cdot\mathbf n=4'),
        ],[
            b('Since the normal is perpendicular to both line directions, moving along either line preserves the scalar product. Thus both entire lines lie in the same plane.',
              'செங்குத்து வெக்டர் இரு கோட்டுத் திசைகளுக்கும் செங்குத்து. எனவே எந்தக் கோட்டிலும் நகர்ந்தாலும் திசையிலிப் பெருக்கல் மாறாது. இதனால் இரு முழுக் கோடுகளும் ஒரே தளத்தில் உள்ளன.'),
        ],b('The common plane is','பொதுத் தளம்',r'x+2y-z=4')),
        q('3',[
            b('Take the triple product of the displacement between base points and the two directions. Coplanarity requires zero.',
              'அடிப்புள்ளிகளுக்கு இடையிலான இடப்பெயர்வையும் இரு திசைகளையும் கொண்டு திசையிலி முப்பெருக்கல் காண்க. ஒரே தளத்தில் அமைய அது பூச்சியமாக வேண்டும்.',
              r'\mathbf w=(2,0,-2)',r'\mathbf u=(1,2,m^2)',r'\mathbf v=(1,m^2,2)',
              r'\mathbf w\cdot(\mathbf u\times\mathbf v)',r'=-2(m^2-2)(m^2+3)=0'),
        ],[
            b(r'For a real parameter, «m^2+3» is positive. At «m^2=2» the two direction vectors are identical, so the distinct lines are parallel and do share a plane. The displayed ratio form also requires nonzero denominators.',
              r'மெய்த் துணையலகிற்கு «m^2+3» நேர்மம். «m^2=2» எனில் இரு திசை வெக்டர்களும் ஒன்றே. வெவ்வேறு கோடுகள் இணையானவை என்பதால் ஒரே தளத்தில் அமையும். கொடுத்த விகித வடிவில் பகுதிகள் பூச்சியமற்றவையாக இருக்க வேண்டும்.'),
        ],b('The real values are','மெய் மதிப்புகள்',r'm=\pm\sqrt2')),
        q('4',[
            b('The base point displacement has only a first component. Set its scalar triple product with the two directions to zero.',
              'அடிப்புள்ளிகளுக்கிடையிலான இடப்பெயர்வுக்கு முதல் கூறு மட்டுமே உள்ளது. இரு திசைகளுடன் அதன் திசையிலி முப்பெருக்கலைப் பூச்சியமாக்குக.',
              r'\mathbf w=(-2,0,0)',r'\mathbf u=(2,\lambda,2)',r'\mathbf v=(5,2,\lambda)',
              r'-2(\lambda^2-4)=0'),
            b('For the two allowed values use the corresponding scaled cross products as normals.',
              'அனுமதிக்கப்பட்ட இரு மதிப்புகளுக்கும் உரிய வெக்டர் பெருக்கல்களை அளவுமாற்றிச் செங்குத்துகளாகப் பயன்படுத்துக.',
              r'\lambda=-2\ \Rightarrow\ \mathbf n=(0,1,1)',
              r'\lambda=2\ \Rightarrow\ \mathbf n=(0,1,-1)'),
        ],[
            b(r'Both parameter values are nonzero and each pair of directions is independent. Substituting the shared base point of the first line, «(1,-1,0)», fixes the constant for either normal.',
              r'இரு துணையலகு மதிப்புகளும் பூச்சியமற்றவை. ஒவ்வொரு திசைச் சோடியும் சார்பற்றது. முதல் கோட்டின் அடிப்புள்ளி «(1,-1,0)»-ஐப் பிரதியிட்டால் ஒவ்வொரு செங்குத்துக்கும் உரிய மாறிலி கிடைக்கும்.'),
        ],b('The two parameter values give these planes.','இரு துணையலகு மதிப்புகளுக்குரிய தளங்கள்',
             r'\lambda=-2:\quad y+z+1=0',r'\lambda=2:\quad y-z+1=0')),
    ]
