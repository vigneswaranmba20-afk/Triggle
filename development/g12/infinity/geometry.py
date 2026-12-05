"""Conics and vector geometry."""

from . import item, lesson


CONICS = lesson(
    5, "focus-and-directrix", "5.3 5.4", "5.3",
    ("Build a conic by measuring distances", "தொலைவுகளின் விகிதத்தால் கூம்பு வளைவரையை அமைத்தல்"),
    ("A conic can be described by a fixed point, the focus, and a fixed line, the directrix. Move a point so the ratio of its distances to them stays fixed. That ratio is its eccentricity.",
     "குவியம் என்ற நிலையான புள்ளியையும் இயக்குவரை என்ற நிலையான கோட்டையும் கொண்டு கூம்பு வளைவரையை விளக்கலாம். அவற்றிலிருந்து ஒரு புள்ளியின் தொலைவுகளின் விகிதம் மாறாமல் நகர்த்துக. அவ்விகிதமே மையத்தொலைத் தகவு."),
    [r"PF=e\,\operatorname{dist}(P,L)", r"e=1:\ y^2=4ax,\quad a>0"],
    ("For focus «(a,0)» and directrix «x=-a», equal distances give «(x-a)^2+y^2=(x+a)^2». Cancelling equal terms gives «y^2=4ax». In the focus–directrix model, «0<e<1» gives an ellipse and «e>1» gives a hyperbola. A circle is the zero-eccentricity limit of ellipses. A plane missing the vertex gives a bounded ellipse or circle if it cuts across one nappe at a greater inclination to the axis than a generator. At the generator’s inclination it gives a parabola. At a smaller inclination it cuts both nappes and gives a hyperbola. If the plane passes through the vertex, degenerate forms arise: a point, a line, or two intersecting lines.",
     "குவியம் «(a,0)», இயக்குவரை «x=-a» எனில் சம தொலைவுகள் «(x-a)^2+y^2=(x+a)^2» எனத் தரும். சம உறுப்புகளை நீக்கினால் «y^2=4ax». குவியம்–இயக்குவரை அமைப்பில் «0<e<1» நீள்வட்டத்தையும் «e>1» அதிபரவளையத்தையும் தரும். மையத்தொலைத் தகவு பூச்சியத்தை அடையும் எல்லை நிலையில் வட்டம் கிடைக்கும். உச்சி வழியே செல்லாத வெட்டுத் தளம் அச்சுடன் ஆக்கக் கோட்டைவிடப் பெரிய சாய்வைக் கொண்டால் வரம்புள்ள நீள்வட்டமோ வட்டமோ கிடைக்கும். அதே சாய்வில் பரவளையம் கிடைக்கும். குறைந்த சாய்வில் இரு கூம்புகளையும் வெட்டி அதிபரவளையம் கிடைக்கும். தளம் உச்சி வழியே சென்றால் ஒரு புள்ளி, ஒரு கோடு அல்லது வெட்டும் இரு கோடுகள் ஆகிய சிதைந்த வடிவங்கள் கிடைக்கும்."),
    ("For «a=1» and «y=2», the equation gives «x=1». Point «(1,2)» is 2 units from the focus «(1,0)» and 2 units from «x=-1».",
     "«a=1», «y=2» எனில் «x=1». «(1,2)» புள்ளி குவியம் «(1,0)»-இலிருந்தும் «x=-1» கோட்டிலிருந்தும் 2 அலகுகள் தொலைவில் உள்ளது."),
    ("Distance to the directrix is measured perpendicularly. Moving the vertex to «(h,k)» requires replacing both coordinates by «x-h» and «y-k».",
     "இயக்குவரைக்கான தொலைவைச் செங்குத்தாக அளக்க வேண்டும். உச்சியை «(h,k)» ஆக நகர்த்தினால் இரு ஆயத்தொலைகளுக்கும் «x-h», «y-k» என்று பதிலிட வேண்டும்."),
    scene="parabola",
    extra_scene="spatialConic",
)

CIRCLE = lesson(
    5, "circle-tangent-normal", "5.2", "5.2",
    ("Locate a circle and find its tangent", "வட்டத்தையும் அதன் தொடுகோட்டையும் கண்டறிதல்"),
    ("Every circle point is the same distance from its centre. The normal at a point follows its radius, and the tangent is perpendicular to that radius.",
     "வட்டத்தின் ஒவ்வொரு புள்ளியும் மையத்திலிருந்து சம தொலைவில் உள்ளது. ஒரு புள்ளியில் செங்குத்துக்கோடு ஆரத்தின் திசையிலும் தொடுகோடு அதற்குச் செங்குத்தாகவும் அமையும்."),
    [r"(x-h)^2+(y-k)^2=r^2,\quad r>0",
     r"(u-h)(x-u)+(v-k)(y-v)=0",
     r"y=mx+c,\ x^2+y^2=a^2\implies c^2=a^2(1+m^2)"],
    ("The equation on top is the squared distance from the centre «(h,k)». In the tangent equation, the displacement from the contact point «(u,v)» is perpendicular to the radius «(u-h,v-k)» because their dot product is zero. For a line «y=mx+c» to touch «x^2+y^2=a^2», its perpendicular distance from the origin must equal «a», giving «c^2=a^2(1+m^2)».",
     "முதல் சமன்பாடு «(h,k)» மையத்திலிருந்து உள்ள தொலைவின் வர்க்கம். தொடுபுள்ளி «(u,v)»-இலிருந்து இடப்பெயர்ச்சி வெக்டரும் ஆர வெக்டர் «(u-h,v-k)»-உம் செங்குத்தானவை. அவற்றின் புள்ளிப் பெருக்கல் பூச்சியம் என்பதே தொடுகோட்டுச் சமன்பாடு. «y=mx+c» என்ற கோடு «x^2+y^2=a^2»-ஐத் தொட வேண்டுமெனில் ஆதியிலிருந்து செங்குத்துத் தொலைவு «a» ஆக இருக்க வேண்டும்; அதனால் «c^2=a^2(1+m^2)»."),
    ("For «x^2+y^2=25» at «(3,4)», the tangent is «3(x-3)+4(y-4)=0», or «3x+4y=25». Its distance from the origin is «25/5=5».",
     "«x^2+y^2=25»-க்கு «(3,4)»-இல் தொடுகோடு «3(x-3)+4(y-4)=0», அதாவது «3x+4y=25». ஆதியிலிருந்து அதன் தொலைவு «25/5=5»."),
    ("Complete both squares when the centre is not obvious. A negative candidate for «r^2» gives no real circle and zero gives only a point.",
     "மையம் நேரடியாகத் தெரியாவிட்டால் இரு முழு வர்க்கங்களையும் அமைக்கவும். «r^2» குறையாக இருந்தால் மெய் வட்டம் இல்லை. அது பூச்சியமெனில் ஒரு புள்ளி மட்டும் கிடைக்கும்."),
    scene="circleTangent",
)

AXES = lesson(
    5, "ellipse-hyperbola-parameters", "5.3 5.5 5.6 5.7", "5.5",
    ("Axes, tangents, normals and real-life conics", "கூம்பு வளைவரைகளின் அச்சுகள், தொடுகோடுகள், செங்குத்துக்கோடுகள், பயன்பாடுகள்"),
    ("Conics unify ellipses, parabolas, and hyperbolas through eccentricity, parametric coordinates, tangency conditions, and reflective geometry used in bridges, mirrors, whispering galleries, and cooling towers.",
     "மையத்தொலைத் தகவு, அளபுரு ஆயத்தொலைகள், தொடுகோட்டு நிபந்தனைகள், பாலங்கள், ஆடிகள், எதிரொலி அரங்குகள், குளிரூட்டும் கோபுரங்கள் ஆகியவற்றில் பயன்படும் எதிரொளிப்புப் பண்புகள் மூலம் கூம்பு வளைவரைகள் ஒன்றிணைகின்றன."),
    [r"\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1\quad (c^2=a^2-b^2)", r"\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1\quad (c^2=a^2+b^2)",
     r"y^2=4ax:\quad yt=x+at^2,\quad c=\dfrac{a}{m}\ (m\ne 0)", r"y+tx=2at+at^3",
     r"\dfrac{xx_0}{a^2}\pm\dfrac{yy_0}{b^2}=1", r"c^2=a^2m^2+b^2",
     r"c^2=a^2m^2-b^2,\qquad a^2m^2>b^2"],
    (r"Parametric forms are «(at^2,2at)» for the parabola, «(a\cos t,b\sin t)» for the ellipse («a>b>0»), and «(a\sec t,b\tan t)» for the horizontal hyperbola («\cos t\ne 0»). For the parabola «y^2=4ax», the tangent at «(x_1,y_1)» is «yy_1=2a(x+x_1)» (parametrically «yt=x+at^2») and the normal is «y+tx=2at+at^3». Substitute «y=mx+c» and require a repeated root of the resulting quadratic. This gives «c=\tfrac{a}{m}» («m\ne 0») for the parabola, «c^2=a^2m^2+b^2» for the ellipse, and «c^2=a^2m^2-b^2» with «a^2m^2>b^2» for the hyperbola.",
     r"அளபுரு வடிவங்கள்: பரவளையத்திற்கு «(at^2,2at)», நீள்வட்டத்திற்கு («a>b>0») «(a\cos t,b\sin t)», கிடை அதிபரவளையத்திற்கு («\cos t\ne 0») «(a\sec t,b\tan t)». «y^2=4ax» பரவளையத்திற்கு «(x_1,y_1)»-இல் தொடுகோடு «yy_1=2a(x+x_1)» (அளபுருவில் «yt=x+at^2») மற்றும் செங்குத்துக்கோடு «y+tx=2at+at^3». «y=mx+c»-ஐப் பிரதியிட்டுக் கிடைக்கும் இருபடிச் சமன்பாட்டுக்கு இரட்டை மூலம் இருக்க வேண்டும். இதனால் பரவளையத்திற்கு «c=\tfrac{a}{m}» («m\ne 0»), நீள்வட்டத்திற்கு «c^2=a^2m^2+b^2», அதிபரவளையத்திற்கு «c^2=a^2m^2-b^2» மற்றும் «a^2m^2>b^2» கிடைக்கும்."),
    (r"Real-life reflective properties: a parabolic dish sends all rays parallel to its axis through the focus (and vice versa for headlamps); an elliptical whispering gallery reflects sound from one focus to the other; a hyperbolic mirror reflects rays aimed at one focus toward the other, while suspension cables and hyperbolic cooling towers use standard conic profiles.",
     r"நடைமுறை எதிரொளிப்புப் பண்புகள்: பரவளைய ஆடி அச்சுக்கு இணையான கதிர்களைக் குவியத்தில் குவிக்கிறது (முகப்பு விளக்குகளில் எதிர்த்திசையில்). நீள்வட்ட எதிரொலி அரங்கில் ஒரு குவியத்திலிருந்து எழும் ஒலி மற்றொரு குவியத்தில் எதிரொளிக்கிறது. அதிபரவளைய ஆடி ஒரு குவியத்தை நோக்கி வரும் கதிரை மற்றொரு குவியத்திற்குத் திருப்புகிறது. தொங்கு பாலக் கம்பிகளும் குளிரூட்டும் கோபுரங்களும் கூம்பு வளைவரை வடிவங்களைப் பயன்படுத்துகின்றன."),
    (r"For a hyperbola, the positive squared term identifies the transverse axis. When «a^2m^2=b^2» and «c=0», the line is an asymptote with no finite point of contact. The vertical tangents are «x=\pm a».",
     r"அதிபரவளையத்தில் மிகை வர்க்க உறுப்பு குறுக்கச்சைக் குறிக்கிறது. «a^2m^2=b^2» மற்றும் «c=0» எனில் அக்கோடு ஒரு தொலைத்தொடுகோடு; முடிவுறு தொடுபுள்ளி கிடையாது. செங்குத்துத் தொடுகோடுகள் «x=\pm a»."),
    scene="conicEccentricity",
)

PROJECTION = lesson(
    6, "vector-projection", "6.2 6.3", "6.2",
    ("Use the dot product to read a projection", "புள்ளிப் பெருக்கலால் வெக்டர் வீழலை அறிதல்"),
    ("A projection is the component of one vector along another direction. A negative component points opposite to that direction.",
     "வீழல் என்பது ஒரு வெக்டரின் மற்றொரு திசையிலான கூறு. குறைக் கூறு அத்திசைக்கு எதிராக அமையும்."),
    [r"\mathbf u\cdot\mathbf v=|\mathbf u|\,|\mathbf v|\cos\theta",
     r"\operatorname{proj}_{\mathbf v}\mathbf u=\dfrac{\mathbf u\cdot\mathbf v}{\mathbf v\cdot\mathbf v}\,\mathbf v,\quad\mathbf v\ne\mathbf 0"],
    (r"Divide the dot product by the length of «\mathbf v» to get the signed scalar component. Multiplying by the unit vector along «\mathbf v» converts it back to a vector and introduces the second length in the denominator.",
     r"புள்ளிப் பெருக்கலை «\mathbf v»-ன் நீளத்தால் வகுத்தால் குறியுடனான திசையிலிக் கூறு கிடைக்கும். அதை «\mathbf v» திசையின் அலகு வெக்டரால் பெருக்கினால் வெக்டர் வீழல் கிடைக்கும். அதனால் பகுதியின் நீளம் இருமுறை வருகிறது."),
    (r"For «\mathbf u=(3,-2)» and «\mathbf v=(0,2)», the dot product is «-4» and the squared length is 4. The projection is «-\mathbf v=(0,-2)». The leftover «(3,0)» is perpendicular to «\mathbf v».",
     r"«\mathbf u=(3,-2)», «\mathbf v=(0,2)» எனில் புள்ளிப் பெருக்கல் «-4», நீளத்தின் வர்க்கம் 4. வீழல் «-\mathbf v=(0,-2)». மீதமுள்ள «(3,0)», «\mathbf v»-க்குச் செங்குத்து."),
    ("The zero vector supplies no direction for projection. A dot product of zero means perpendicular directions only when both vectors are nonzero.",
     "பூச்சிய வெக்டருக்கு வீழல் காணத் திசை இல்லை. புள்ளிப் பெருக்கல் பூச்சியம் என்பது இரு வெக்டர்களும் பூச்சியமற்றபோது மட்டுமே செங்குத்துத் திசைகளைக் குறிக்கும்."),
    scene="spatialProjection",
)

PRODUCTS = lesson(
    6, "cross-and-triple-products", "6.3 6.4 6.5 6.6", "6.4",
    ("Area, volume and order in vector products", "வெக்டர் பெருக்கலில் பரப்பு, கனஅளவு, வரிசை"),
    ("The cross product gives an oriented normal to a parallelogram. Dotting that normal with a third edge converts base area and signed height into signed volume.",
     "குறுக்குப் பெருக்கல் இணைகரத்திற்குத் திசையுள்ள செங்குத்து வெக்டரைத் தருகிறது. மூன்றாவது விளிம்புடன் இதன் புள்ளிப் பெருக்கல் அடிப்பரப்பையும் குறியுடனான உயரத்தையும் கொண்டு குறியுடனான கனஅளவைத் தருகிறது."),
    [r"|\mathbf a\times\mathbf b|=|\mathbf a|\,|\mathbf b|\sin\theta",
     r"V=|\mathbf a\cdot(\mathbf b\times\mathbf c)|",
     r"\mathbf a\times(\mathbf b\times\mathbf c)=\mathbf b(\mathbf a\cdot\mathbf c)-\mathbf c(\mathbf a\cdot\mathbf b)"],
    (r"The scalar triple product vanishes exactly when the three vectors are linearly dependent. Expanding the vector triple product in components gives the third formula. Its cyclic sum vanishes because matching terms cancel. This is Jacobi’s identity. For Lagrange’s identity, apply the same expansion to the inner triple product in «(\mathbf a\times\mathbf b)\cdot(\mathbf c\times\mathbf d)=\mathbf a\cdot(\mathbf b\times(\mathbf c\times\mathbf d))».",
     r"மூன்று வெக்டர்கள் நேரியல் சார்புடையன எனில், எனில் மட்டுமே திசையிலி முப்பெருக்கல் பூச்சியம். வெக்டர் முப்பெருக்கலைக் கூறுகளால் விரித்தால் மூன்றாம் சூத்திரம் கிடைக்கும். அதன் சுழல் கூடுதலில் ஒவ்வொரு புள்ளிப் பெருக்கல் உறுப்பும் இணை உறுப்புடன் நீங்கும். இதுவே ஜக்கோபி முற்றொருமை. லாக்ராஞ்சி முற்றொருமைக்கு «(\mathbf a\times\mathbf b)\cdot(\mathbf c\times\mathbf d)=\mathbf a\cdot(\mathbf b\times(\mathbf c\times\mathbf d))»-இல் உட்புற முப்பெருக்கலுக்கு இதே விரிவைப் பயன்படுத்துக."),
    (r"For edges «2\mathbf i,3\mathbf j,-4\mathbf k», the signed triple product is «-24». The parallelepiped volume is 24. A tetrahedron on the same three edges has one sixth of that volume, 4.",
     r"«2\mathbf i,3\mathbf j,-4\mathbf k» விளிம்புகளுக்கு குறியுடனான முப்பெருக்கல் «-24». இணைகரத் திண்மத்தின் கனஅளவு 24. அதே விளிம்புகளைக் கொண்ட நான்முகியின் கனஅளவு அதில் ஆறில் ஒன்று, 4."),
    ("Swapping two factors reverses the scalar triple product. Cross products are not associative, so keep the parentheses in a vector triple product.",
     "இரு காரணிகளை இடமாற்றினால் திசையிலி முப்பெருக்கலின் குறி மாறும். குறுக்குப் பெருக்கலுக்குச் சேர்ப்புப் பண்பு இல்லாததால் வெக்டர் முப்பெருக்கலின் அடைப்புகளைப் பேணுக."),
    scene="spatialProducts",
)

PLANES = lesson(
    6, "lines-planes-and-reflection", "6.7 6.8 6.9 6.10", "6.8",
    ("Lines, skew distances, planes and reflection", "கோடுகள், வெட்டாக்கோட்டுத் தொலைவு, தளங்கள், எதிரொளிப்பு"),
    ("Every 3D line is specified by a point and direction (or two points), and every plane by a point and normal (or three non-collinear points or intercepts). Dot and cross products compute angles, skew-line distances, plane families, and mirror reflections.",
     "முப்பரிமாணக் கோடு ஒரு புள்ளி மற்றும் திசை வெக்டரால் (அல்லது இரு புள்ளிகளால்) வரையறுக்கப்படுகிறது. தளம் ஒரு புள்ளி மற்றும் செங்குத்து வெக்டரால் (அல்லது ஒரு கோட்டில் அமையாத மூன்று புள்ளிகள் அல்லது வெட்டுத்துண்டுகளால்) வரையறுக்கப்படுகிறது. புள்ளி மற்றும் குறுக்குப் பெருக்கல்களால் கோணங்கள், வெட்டாக்கோட்டுத் தொலைவுகள், தளக் குடும்பங்கள், எதிரொளிப்புகள் காணலாம்."),
    [r"\mathbf r=\mathbf a+t\mathbf b,\qquad d_2=\dfrac{|(\mathbf c-\mathbf a)\times\mathbf b|}{|\mathbf b|}", r"d_1=\dfrac{|(\mathbf c-\mathbf a)\cdot(\mathbf b\times\mathbf d)|}{|\mathbf b\times\mathbf d|}",
     r"\dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1,\qquad d_P=\dfrac{|\mathbf r_0\cdot\mathbf n-d|}{|\mathbf n|}", r"\sin\theta=\dfrac{|\mathbf v\cdot\mathbf n|}{|\mathbf v|\,|\mathbf n|}",
     r"\alpha(\mathbf r\cdot\mathbf n_1-d_1)+\beta(\mathbf r\cdot\mathbf n_2-d_2)=0", r"\mathbf p'=\mathbf p-2\dfrac{\mathbf n\cdot\mathbf p-d}{\mathbf n\cdot\mathbf n}\mathbf n"],
    (r"For lines «\mathbf r=\mathbf a+s\mathbf b» and «\mathbf r=\mathbf c+t\mathbf d», the smaller angle satisfies «\cos\theta=\tfrac{|\mathbf b\cdot\mathbf d|}{|\mathbf b||\mathbf d|}». It may be zero or a right angle. The lines are coplanar exactly when «(\mathbf c-\mathbf a)\cdot(\mathbf b\times\mathbf d)=0». Nonparallel coplanar lines intersect and determine the plane «(\mathbf r-\mathbf a)\cdot(\mathbf b\times\mathbf d)=0». For skew lines, project «\mathbf c-\mathbf a» onto their common normal «\mathbf b\times\mathbf d» to find the shortest distance. For planes «\mathbf r\cdot\mathbf n_1=d_1» and «\mathbf r\cdot\mathbf n_2=d_2», the smaller angle satisfies «\cos\theta=\tfrac{|\mathbf n_1\cdot\mathbf n_2|}{|\mathbf n_1||\mathbf n_2|}». Parallel planes with a common normal have distance «\tfrac{|d_1-d_2|}{|\mathbf n|}». Nonparallel planes intersect along direction «\mathbf n_1\times\mathbf n_2». All planes through that line come from linear combinations of the two equations with «(\alpha,\beta)\ne(0,0)». Either coefficient may be zero.",
     r"«\mathbf r=\mathbf a+s\mathbf b», «\mathbf r=\mathbf c+t\mathbf d» எனும் இரு கோடுகளுக்கு இடையிலான சிறிய கோணம் «\cos\theta=\tfrac{|\mathbf b\cdot\mathbf d|}{|\mathbf b||\mathbf d|}»-ஐ நிறைவு செய்யும். அது பூச்சியமாகவோ செங்கோணமாகவோ இருக்கலாம். «(\mathbf c-\mathbf a)\cdot(\mathbf b\times\mathbf d)=0» எனில் மட்டுமே அவை ஒரே தளத்தில் அமையும். ஒரே தளத்தில் உள்ள இணையற்ற கோடுகள் சந்தித்து «(\mathbf r-\mathbf a)\cdot(\mathbf b\times\mathbf d)=0» என்ற தளத்தைத் தீர்மானிக்கின்றன. வெட்டாக் கோடுகளுக்கு «\mathbf c-\mathbf a»-ஐப் பொதுச் செங்குத்து «\mathbf b\times\mathbf d» மீது வீழ்த்திக் குறைந்த தொலைவைக் காண்க. «\mathbf r\cdot\mathbf n_1=d_1», «\mathbf r\cdot\mathbf n_2=d_2» ஆகிய தளங்களுக்கு இடையிலான சிறிய கோணம் «\cos\theta=\tfrac{|\mathbf n_1\cdot\mathbf n_2|}{|\mathbf n_1||\mathbf n_2|}»-ஐ நிறைவு செய்யும். ஒரே செங்குத்து வெக்டரைக் கொண்ட இணைத் தளங்களின் தொலைவு «\tfrac{|d_1-d_2|}{|\mathbf n|}». இணையற்ற தளங்களின் வெட்டுக்கோட்டுத் திசை «\mathbf n_1\times\mathbf n_2». அவ்வெட்டுக்கோடு வழியே செல்லும் எல்லாத் தளங்களையும் «(\alpha,\beta)\ne(0,0)» எனக் கொண்டு இரு சமன்பாடுகளின் நேரியற் சேர்ப்பால் பெறலாம். இரு கெழுக்களில் ஒன்று பூச்சியமாக இருக்கலாம்."),
    (r"For «z=2», the point «(1,-3,5)» has foot «(1,-3,2)», distance 3, and image «(1,-3,-1)». For parallel planes «2x-y+2z=3» and «2x-y+2z=12», «|\mathbf n|=3», so the distance between them is «|12-3|/3=3».",
     r"«z=2» தளத்தில் «(1,-3,5)» புள்ளியின் செங்குத்து அடி «(1,-3,2)», தொலைவு 3, பிம்பம் «(1,-3,-1)». «2x-y+2z=3» மற்றும் «2x-y+2z=12» இணைத் தளங்களுக்கு «|\mathbf n|=3» என்பதால் இடைப்பட்ட தொலைவு «|12-3|/3=3»."),
    (r"Let «\theta» be the angle between the line and plane and «\phi» the angle between the direction «\mathbf v» and normal «\mathbf n». Then «\sin\theta=|\cos\phi|». For parallel-plane distance, scale both equations to the same normal coefficients. If «\mathbf n\cdot\mathbf v=0», substitute a point on the line into the plane equation to check whether the line lies in the plane.",
     r"கோட்டுக்கும் தளத்துக்கும் இடையிலான கோணம் «\theta» எனவும், திசை வெக்டர் «\mathbf v»-க்கும் செங்குத்து வெக்டர் «\mathbf n»-க்கும் இடையிலான கோணம் «\phi» எனவும் கொள்க. அப்போது «\sin\theta=|\cos\phi|». இணைத் தளங்களின் தொலைவைக் காண அவற்றின் சமன்பாடுகளை ஒரே செங்குத்து வெக்டர் கிடைக்குமாறு மாற்றுக. «\mathbf n\cdot\mathbf v=0» எனில் கோட்டிலுள்ள ஒரு புள்ளியைத் தளச் சமன்பாட்டில் பிரதியிட்டுக் கோடு தளத்தில் உள்ளதா எனச் சரிபார்க்கவும்."),
    scene="spatialLines",
)

LESSONS = [CIRCLE, CONICS, AXES, PROJECTION, PRODUCTS, PLANES]

ITEMS = [
    item(CONICS, "directrix-distance", "standard",
         ("The parabola «y^2=12x» contains «P=(3,6)». What is its distance from the directrix?",
          "«y^2=12x» பரவளையத்தில் «P=(3,6)» உள்ளது. இயக்குவரையிலிருந்து அதன் தொலைவு என்ன?"),
         ("Compare the coefficient 12 with «4a» and locate the vertical line «x=-a».",
          "12 என்ற கெழுவை «4a»-உடன் ஒப்பிட்டு «x=-a» என்ற செங்குத்துக் கோட்டைக் காண்க."),
         ("Here «a=3» and the directrix is «x=-3». The perpendicular distance is «|3-(-3)|=6». Its distance from «(3,0)» is also 6.",
          "இங்கு «a=3», இயக்குவரை «x=-3». செங்குத்துத் தொலைவு «|3-(-3)|=6». «(3,0)»-இலிருந்து உள்ள தொலைவும் 6."),
         3, [
             ("3", "This is the focal length a, measured from the vertex.", "இது உச்சியிலிருந்து அளக்கும் குவியத் தொலைவு a."),
             ("0", "The focus has x = 3 but the directrix has x = −3.", "குவியத்தின் x மதிப்பு 3. இயக்குவரையின் x மதிப்பு −3."),
             ("6", "The point and the vertical line are six horizontal units apart.", "புள்ளியும் செங்குத்துக் கோடும் கிடைமட்டமாக ஆறு அலகுகள் வேறுபட்டுள்ளன."),
             ("12", "The coefficient is 4a, not the point-to-line distance.", "கெழு 4a. அது புள்ளிக்கும் கோட்டுக்கும் இடையிலான தொலைவு அன்று."),
         ]),
    item(PROJECTION, "signed-component", "foundation",
         ("Find the vector projection of «(2,-5)» onto «(0,1)».", "«(2,-5)»-ன் «(0,1)» மீதான வெக்டர் வீழலைக் காண்க."),
         ("The direction vector already has length one.", "திசை வெக்டரின் நீளம் ஏற்கெனவே ஒன்று."),
         ("The dot product is «-5» and the denominator is 1. The vector result is «-5(0,1)=(0,-5)».",
          "புள்ளிப் பெருக்கல் «-5», பகுதி 1. வெக்டர் விடை «-5(0,1)=(0,-5)»."),
         2, [
             ("(0,5)", "The negative component reverses the direction.", "குறைக் கூறு திசையைத் திருப்பும்."),
             ("(0,-5)", "This is the signed vertical component as a vector.", "இது குறியுடனான செங்குத்துக் கூறின் வெக்டர் வடிவம்."),
             ("(2,0)", "This is the perpendicular remainder.", "இது செங்குத்தான எஞ்சிய கூறு."),
             ("(2,-5)", "This is the original vector before removing its horizontal component.", "கிடைக் கூறை நீக்குவதற்கு முன் உள்ள தொடக்க வெக்டர் இது."),
         ]),
]
