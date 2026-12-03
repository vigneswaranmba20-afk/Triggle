"""Bilingual tangent slopes, normals and intersections of curves."""
from functools import partial
from content import block as b, textbook_item, textbook_source

SOURCE=textbook_source('g12-ch7-ex7-2-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1-i',[
            b('Differentiate term by term, then substitute one.',
              'ஒவ்வொரு உறுப்பையும் தனித்தனியாக வகையிட்டு, பின்னர் 1-ஐப் பிரதியிடுக.',
              r'\dfrac{dy}{dx}=4x^3+4x-1',r'4+4-1=7'),
        ],[
            b('The derivative at a point gives its tangent slope. Substituting the point before differentiating would remove the variable and lose the slope.',
              'ஒரு புள்ளியில் வகைக்கெழு அப்புள்ளியின் தொடுகோட்டுச் சாய்வைத் தருகிறது. வகையிடும் முன் புள்ளியைப் பிரதியிட்டால் மாறி நீங்கிவிடும்; சாய்வு கிடைக்காது.'),
        ],b('The slope is 7.','சாய்வு 7.')),
        q('1-ii',[
            b('At the given parameter both first derivatives vanish. Away from that parameter, cancel the nonzero common factors.',
              'கொடுத்த துணையலகில் இரு முதல் வகைக்கெழுக்களும் பூச்சியம். அதற்கு அருகில் பூச்சியமற்ற பொதுக் காரணிகளை நீக்குக.',
              r'x^{\prime}=-3a\cos^2 t\sin t',r'y^{\prime}=3b\sin^2 t\cos t',
              r'\dfrac{dy}{dx}=-\dfrac ba\tan t'),
        ],[
            b(r'For nonzero «a,b», the point is «(0,b)». As the parameter approaches the given value, the absolute slope grows without bound. Equivalently, the horizontal change is of third order and the vertical change of second order. The secant direction tends to vertical from either side.',
              r'பூச்சியமற்ற «a,b»-க்கு புள்ளி «(0,b)». துணையலகு கொடுத்த மதிப்பை அணுகும்போது சாய்வின் தனிமதிப்பு எல்லையின்றி அதிகரிக்கிறது. கிடைமட்ட மாற்றம் மூன்றாம் படியிலும் செங்குத்து மாற்றம் இரண்டாம் படியிலும் உள்ளது. இருபுறத்திலிருந்தும் வெட்டுக்கோட்டுத் திசை செங்குத்தை அணுகுகிறது.'),
            b('Both printed keys use the infinity symbol for the vertical tangent. It describes unbounded slope magnitude near the point. The vertical line itself has undefined slope.',
              'இரு அச்சு விடைக்குறிப்புகளிலும் செங்குத்துத் தொடுகோட்டிற்கு முடிவிலிக் குறி பயன்படுத்தப்பட்டுள்ளது. புள்ளிக்கு அருகில் சாய்வின் எண்ணளவு எல்லையின்றி அதிகரிப்பதை அது குறிக்கிறது. செங்குத்துக் கோட்டின் சாய்வு வரையறுக்கப்படவில்லை.'),
            b(r'If only «a=0», the curve lies on a vertical line. If only «b=0», it lies on a horizontal line. If both vanish there is only one point.',
              r'«a=0» மட்டும் எனில் வளைவரை செங்குத்துக் கோட்டில் உள்ளது. «b=0» மட்டும் எனில் கிடைமட்டக் கோட்டில் உள்ளது. இரண்டும் பூச்சியமானால் ஒரு புள்ளி மட்டுமே உள்ளது.'),
        ],b('For a nondegenerate curve the tangent is vertical and its slope is undefined.',
             'சிதைவுறாத வளைவரையின் தொடுகோடு செங்குத்து; அதன் சாய்வு வரையறுக்கப்படவில்லை.',r'x=0')),
        q('2',[
            b('A parallel tangent has slope −3. Match it to the derivative.',
              'இணைத் தொடுகோட்டின் சாய்வு −3. அதை வகைக்கெழுவிற்குச் சமப்படுத்துக.',
              r'2x-5=-3',r'x=1,\quad y=1-5+4=0'),
        ],[
            b('Parallel straight lines have the same slope. Once the derivative gives the horizontal coordinate, use the original curve to find the vertical coordinate.',
              'இணைக் கோடுகளின் சாய்வுகள் சமம். வகைக்கெழுவிலிருந்து கிடைமட்ட ஆயம் கிடைத்ததும் மூல வளைவரையில் பிரதியிட்டுச் செங்குத்து ஆயத்தைக் காண்க.'),
        ],b('The point is','புள்ளி',r'(1,0)')),
        q('3',[
            b('The given line has slope −1, so the required tangent slope is 1. Differentiate and solve.',
              'கொடுத்த கோட்டின் சாய்வு −1. எனவே அதற்குச் செங்குத்தான தொடுகோட்டுச் சாய்வு 1. வகையிட்டுத் தீர்க்கவும்.',
              r'3x^2-12x+1=1',r'3x(x-4)=0'),
        ],[
            b('The English condition refers to the normal, which must have slope −1. The Tamil condition refers to its perpendicular tangent and leads to the same derivative equation. Substitute both roots into the cubic.',
              'ஆங்கில நிபந்தனையில் செங்கோட்டின் சாய்வு −1. தமிழில் அதற்குச் செங்குத்தான தொடுகோடு கேட்கப்பட்டுள்ளது; அதே வகைக்கெழுச் சமன்பாடு கிடைக்கிறது. இரு மூலங்களையும் முப்படிச் சார்பில் பிரதியிடுக.'),
        ],b('The two points are','இரு புள்ளிகள்',r'(0,3)',r'(4,-25)')),
        q('4',[
            b('Differentiate implicitly. A horizontal tangent requires zero derivative.',
              'உட்கிடையாக வகையிடுக. கிடைமட்டத் தொடுகோட்டிற்கு வகைக்கெழு பூச்சியம்.',
              r'(2y-4x)y^{\prime}=4y+2x',r'4y+2x=0\ \Rightarrow\ y=-\dfrac x2'),
            b('Substitute this relation into the original curve.',
              'இந்தத் தொடர்பை மூல வளைவரைச் சமன்பாட்டில் பிரதியிடுக.',
              r'\dfrac54x^2=5',r'x=\pm2'),
        ],[
            b('At both calculated points the coefficient of the derivative is nonzero. This confirms a genuine horizontal tangent rather than an indeterminate quotient.',
              'கணக்கிட்ட இரு புள்ளிகளிலும் வகைக்கெழுவின் கெழு பூச்சியமல்ல. எனவே விகிதம் வரையறுக்கப்படாமல் போகாது; உண்மையான கிடைமட்டத் தொடுகோடு கிடைக்கிறது.'),
        ],b('The contact points are','தொடுபுள்ளிகள்',r'(2,-1),\ (-2,1)')),
        q('5-i',[
            b('Differentiate the polynomial and evaluate at the contact point.',
              'பல்லுறுப்புக்கோவையை வகையிட்டுத் தொடுபுள்ளியில் மதிப்பிடுக.',
              r'y^{\prime}=2x-4x^3',r'y^{\prime}(1)=-2'),
        ],[
            b('The normal slope is the negative reciprocal of the tangent slope, giving one half. Both lines pass through the given point.',
              'தொடுகோட்டுச் சாய்வின் தலைகீழிக்கு எதிர்க்குறி இட்டால் செங்கோட்டுச் சாய்வு அரை கிடைக்கும். இரு கோடுகளும் கொடுத்த புள்ளி வழியாகச் செல்கின்றன.'),
        ],b('Tangent, then normal.','முறையே தொடுகோடு, செங்கோடு.',
             r'y=-2(x-1)',r'y=\dfrac12(x-1)')),
        q('5-ii',[
            b('Differentiate the power and exponential terms. At zero the exponential equals one.',
              'அடுக்கு உறுப்பையும் அடுக்குக்குறிச் சார்பு உறுப்பையும் வகையிடுக. பூச்சியத்தில் அடுக்குக்குறிச் சார்பு ஒன்று.',
              r'y^{\prime}=4x^3+2e^x',r'y^{\prime}(0)=2'),
        ],[
            b('The tangent slope is two and the normal slope is negative one half. The shared point has vertical coordinate two, so it supplies both vertical intercepts.',
              'தொடுகோட்டுச் சாய்வு 2; செங்கோட்டுச் சாய்வு −1/2. பொதுப் புள்ளியின் செங்குத்து ஆயம் 2 என்பதால் அதுவே இரு செங்குத்து வெட்டுத்துண்டுகளும் ஆகும்.'),
        ],b('Tangent, then normal.','முறையே தொடுகோடு, செங்கோடு.',r'y=2x+2',r'y=-\dfrac x2+2')),
        q('5-iii',[
            b('Use the product rule. At the given point the sine is one and the cosine is zero.',
              'பெருக்கல் விதியைப் பயன்படுத்துக. கொடுத்த புள்ளியில் சைன் 1; கொசைன் பூச்சியம்.',
              r'y^{\prime}=\sin x+x\cos x',r'y^{\prime}\left(\dfrac\pi2\right)=1'),
        ],[
            b('The tangent slope is one, so its normal slope is minus one. Substitute the contact point in both point-slope equations.',
              'தொடுகோட்டுச் சாய்வு 1. எனவே செங்கோட்டுச் சாய்வு −1. தொடுபுள்ளியை இரு புள்ளி–சாய்வு சமன்பாடுகளிலும் பிரதியிடுக.'),
        ],b('Tangent, then normal.','முறையே தொடுகோடு, செங்கோடு.',r'y=x',r'y=-x+\pi')),
        q('5-iv',[
            b('Evaluate both coordinates at the parameter. Divide the two parameter derivatives to get the slope.',
              'துணையலகில் இரு ஆயங்களையும் மதிப்பிடுக. சாய்வுக்கு இரு துணையலகு வகைக்கெழுக்களையும் வகுக்கவும்.',
              r'(x,y)=\left(\dfrac12,\dfrac32\right)',
              r'\dfrac{dy}{dx}=\dfrac{4\sin t\cos t}{-\sin t}=-4\cos t=-2'),
        ],[
            b('The horizontal derivative is nonzero at this parameter, so the quotient is valid. The normal slope is one half. Both lines use the same contact point.',
              'இத்துணையலகில் கிடைமட்ட வகைக்கெழு பூச்சியமல்ல; எனவே விகிதத்தைப் பயன்படுத்தலாம். செங்கோட்டுச் சாய்வு அரை. இரு கோடுகளும் ஒரே தொடுபுள்ளியைப் பயன்படுத்துகின்றன.'),
        ],b('Tangent, then normal.','முறையே தொடுகோடு, செங்கோடு.',
             r'y-\dfrac32=-2\left(x-\dfrac12\right)',r'y-\dfrac32=\dfrac12\left(x-\dfrac12\right)')),
        q('6',[
            b('The given line has slope negative one twelfth. Its perpendicular slope is 12.',
              'கொடுத்த கோட்டின் சாய்வு −1/12; அதற்குச் செங்குத்தான கோட்டின் சாய்வு 12.',
              r'3x^2=12\ \Rightarrow\ x=\pm2',r'(x,y)=(2,9),\ (-2,-7)'),
        ],[
            b('Use slope 12 through each contact point. The contact heights differ, so each line has its own vertical intercept.',
              'ஒவ்வொரு தொடுபுள்ளி வழியாகவும் 12 என்ற சாய்வைப் பயன்படுத்துக. தொடுபுள்ளிகளின் உயரங்கள் வெவ்வேறானதால் இரு கோடுகளுக்கும் தனித்தனி வெட்டுத்துண்டுகள் கிடைக்கின்றன.'),
        ],b('The tangents are','தொடுகோடுகள்',r'y=12x-15',r'y=12x+17')),
        q('7',[
            b('Differentiate the quotient and match the slope of the given line.',
              'பின்னத்தை வகையிட்டு அதன் சாய்வைக் கொடுத்த கோட்டுச் சாய்விற்குச் சமப்படுத்துக.',
              r'y^{\prime}=-\dfrac2{(x-1)^2}=-\dfrac12',
              r'(x-1)^2=4',r'(x,y)=(3,2),\ (-1,0)'),
        ],[
            b('Both roots are in the domain, since neither is one. Substitute both points into lines of slope minus one half to fix their intercepts.',
              'இரு மூலங்களும் 1 அல்ல என்பதால் சார்பகத்தில் உள்ளன. −1/2 சாய்வுள்ள கோடுகளில் இரு தொடுபுள்ளிகளையும் பிரதியிட்டு வெட்டுத்துண்டுகளைக் காண்க.'),
        ],b('The tangents are','தொடுகோடுகள்',
             r'x+2y=7',r'x+2y=-1')),
        q('8',[
            b(r'The curve is an ellipse. At «t=t_0» its point and a normal direction are',
              r'வளைவரை ஒரு நீள்வட்டம். «t=t_0»-இல் புள்ளியும் செங்குத்துத் திசையும்',
              r'P=(7\cos t_0,2\sin t_0)',r'\mathbf n=(2\cos t_0,7\sin t_0)'),
        ],[
            b('The derivative vector of the parameterization is perpendicular to this normal direction and never zero. The tangent therefore uses this direction as its normal, while the normal line goes through the point along this direction. The equations also work at the axis endpoints.',
              'துணையலகு வடிவத்தின் வகைக்கெழு வெக்டர் இச்செங்குத்துத் திசைக்குச் செங்குத்து; அது எப்போதும் பூச்சியமற்றது. எனவே தொடுகோட்டிற்கு இத்திசை செங்குத்தாகும். செங்கோடு அப்புள்ளி வழியாக இத்திசையில் செல்கிறது. அச்சு முனைகளிலும் இச்சமன்பாடுகள் பொருந்தும்.'),
        ],b('Tangent, then normal.','முறையே தொடுகோடு, செங்கோடு.',
             r'\dfrac{x\cos t_0}{7}+\dfrac{y\sin t_0}{2}=1',
             r'\begin{aligned}&7\sin t_0(x-7\cos t_0)\\&\quad-2\cos t_0(y-2\sin t_0)=0\end{aligned}')),
        q('9',[
            b('Substitute the parabola expression for the vertical coordinate into the hyperbola.',
              'பரவளையத்திலிருந்து செங்குத்து ஆயத்தைக் கொண்டு அதிபரவளையத்தில் பிரதியிடுக.',
              r'y=-\dfrac{x^2}{4}',r'-\dfrac{x^3}{4}=2',r'(x,y)=(-2,-1)'),
            b('Find both tangent slopes at that point.',
              'அப்புள்ளியில் இரு தொடுகோட்டுச் சாய்வுகளையும் காண்க.',
              r'm_1=-\dfrac yx=-\dfrac12',r'm_2=-\dfrac x2=1'),
        ],[
            b('The angle between curves is the smaller angle between their tangents at the point of intersection. Use the absolute slope-difference formula.',
              'வளைவரைகளுக்கிடையிலான கோணம் அவை சந்திக்கும் புள்ளியிலுள்ள தொடுகோடுகளுக்கு இடையிலான சிறிய கோணம். சாய்வுகளின் வித்தியாசத் தனிமதிப்புள்ள சூத்திரத்தைப் பயன்படுத்துக.',
              r'\tan\theta=\left|\dfrac{m_2-m_1}{1+m_1m_2}\right|=3'),
        ],b('The angle is','கோணம்',r'\theta=\tan^{-1}3')),
        q('10',[
            b('The gradients of the two implicit equations are normals to their respective curves.',
              'இரு உட்கிடைச் சமன்பாடுகளின் சாய்வு வெக்டர்கள் அந்தந்த வளைவரைகளுக்குச் செங்குத்து.',
              r'\mathbf n_1=(2x,-2y)',r'\mathbf n_2=(y,x)',
              r'\mathbf n_1\cdot\mathbf n_2=2xy-2xy=0'),
        ],[
            b(r'At a regular intersection neither normal is zero. Perpendicular normals give perpendicular tangents because both rotate by a right angle. If «r=c=0», both curves meet only at the origin and both are singular there, so there is no unique pair of tangents.',
              r'சீரான சந்திப்பில் இரு செங்குத்து வெக்டர்களும் பூச்சியமற்றவை. இரண்டையும் செங்கோணமாகச் சுழற்றினால் தொடுகோட்டுத் திசைகள் கிடைக்கும்; செங்குத்துத் தன்மை மாறாது. «r=c=0» எனில் இரு வளைவரைகளும் ஆதியில் மட்டும் சந்தித்து அங்கு ஒருமையுடையவை. ஆகவே தனித்த தொடுகோட்டுச் சோடி இல்லை.'),
        ],b('The curves intersect orthogonally wherever they meet regularly.',
             'வளைவரைகள் சீராகச் சந்திக்கும் இடங்களில் செங்குத்தாக வெட்டிக்கொள்கின்றன.')),
    ]
