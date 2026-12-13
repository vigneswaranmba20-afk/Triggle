"""Conics and vector geometry."""

from . import item, lesson


CONICS = lesson(
    5, "focus-and-directrix", "5.3 5.4", "5.3",
    ("Build a conic by measuring distances", "தொலைவுகளின் விகிதத்தால் கூம்பு வளைவரையை அமைத்தல்"),
    ("A conic can be described by a fixed point, the focus, and a fixed line, the directrix. Move a point so the ratio of its distances to them stays fixed. That ratio is its eccentricity.",
     "குவியம் என்ற நிலையான புள்ளியையும் இயக்குவரை என்ற நிலையான கோட்டையும் கொண்டு கூம்பு வளைவரையை விளக்கலாம். அவற்றிலிருந்து ஒரு புள்ளியின் தொலைவுகளின் விகிதம் மாறாமல் நகர்த்துக. அவ்விகிதமே மையத்தொலைத் தகவு."),
    [r"PF=e\,\operatorname{dist}(P,L)", r"e=1:\ y^2=4ax,\quad a>0"],
    ("For focus «(a,0)» and directrix «x=-a», equal distances give «(x-a)^2+y^2=(x+a)^2». Cancelling equal terms gives «y^2=4ax». In the focus–directrix model, «0<e<1» gives an ellipse and «e>1» gives a hyperbola. A circle is the zero-eccentricity limit of ellipses. A plane missing the vertex gives a bounded ellipse or circle if it cuts across one nappe at a greater inclination to the axis than a generator. At the generator’s inclination it gives a parabola. At a smaller inclination it cuts both nappes and gives a hyperbola. If the plane passes through the vertex, degenerate forms arise: a point, a line, or two intersecting lines."
     r" With no «xy» term, read the squared terms of the general equation. Both with equal coefficients suggest a circle; both with unequal coefficients of the same sign suggest an ellipse; opposite signs suggest a hyperbola. With only one squared term, the other coordinate must still have a nonzero linear term to give a parabola. Complete the square to check for a real curve or a degenerate case.",
     "குவியம் «(a,0)», இயக்குவரை «x=-a» எனில் சம தொலைவுகள் «(x-a)^2+y^2=(x+a)^2» எனத் தரும். சம உறுப்புகளை நீக்கினால் «y^2=4ax». குவியம்–இயக்குவரை அமைப்பில் «0<e<1» நீள்வட்டத்தையும் «e>1» அதிபரவளையத்தையும் தரும். மையத்தொலைத் தகவு பூச்சியத்தை அடையும் எல்லை நிலையில் வட்டம் கிடைக்கும். உச்சி வழியே செல்லாத வெட்டுத் தளம் அச்சுடன் ஆக்கக் கோட்டைவிடப் பெரிய சாய்வைக் கொண்டால் வரம்புள்ள நீள்வட்டமோ வட்டமோ கிடைக்கும். அதே சாய்வில் பரவளையம் கிடைக்கும். குறைந்த சாய்வில் இரு கூம்புகளையும் வெட்டி அதிபரவளையம் கிடைக்கும். தளம் உச்சி வழியே சென்றால் ஒரு புள்ளி, ஒரு கோடு அல்லது வெட்டும் இரு கோடுகள் ஆகிய சிதைந்த வடிவங்கள் கிடைக்கும்."
     r" «xy» உறுப்பு இல்லாவிட்டால் பொதுச் சமன்பாட்டின் வர்க்க உறுப்புகளைப் பாருங்கள். இரு வர்க்கக் கெழுக்களும் சமம் எனில் வட்டம் அமையலாம். சமமற்ற ஒரே குறிக் கெழுக்கள் நீள்வட்டத்தையும் எதிர்க் குறிக் கெழுக்கள் அதிபரவளையத்தையும் குறிக்கலாம். ஒரே வர்க்க உறுப்பு இருக்கும்போது மற்ற ஆயத்தொலைவின் நேரியல் உறுப்பு பூச்சியமற்றதாக இருந்தால் பரவளையம் அமையும். முழு வர்க்கங்களை அமைத்து மெய் வளைவரையா சிதைந்த வடிவமா எனச் சரிபார்க்கவும்."),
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
     r"d=\dfrac{|c|}{\sqrt{1+m^2}},\quad d=a>0\iff c^2=a^2(1+m^2),\ a>0"],
    ("The equation on top is the squared distance from the centre «(h,k)». In the tangent equation, the displacement from the contact point «(u,v)» is perpendicular to the radius «(u-h,v-k)» because their dot product is zero. For a line «y=mx+c» to touch «x^2+y^2=a^2», its perpendicular distance from the origin must equal «a», giving «c^2=a^2(1+m^2)»."
     r" A circle with centre «(h,k)» and radius «r» can also be traced by the angle «t»: «(x,y)=(h+r\cos t,k+r\sin t)», where «0\le t<2\pi». Squaring and adding the displacements from the centre recovers «r^2».",
     "முதல் சமன்பாடு «(h,k)» மையத்திலிருந்து உள்ள தொலைவின் வர்க்கம். தொடுபுள்ளி «(u,v)»-இலிருந்து இடப்பெயர்ச்சி வெக்டரும் ஆர வெக்டர் «(u-h,v-k)»-உம் செங்குத்தானவை. அவற்றின் புள்ளிப் பெருக்கல் பூச்சியம் என்பதே தொடுகோட்டுச் சமன்பாடு. «y=mx+c» என்ற கோடு «x^2+y^2=a^2»-ஐத் தொட வேண்டுமெனில் ஆதியிலிருந்து செங்குத்துத் தொலைவு «a» ஆக இருக்க வேண்டும்; அதனால் «c^2=a^2(1+m^2)»."
     r" மையம் «(h,k)», ஆரம் «r» ஆகியவற்றைக் கொண்ட வட்டத்தை «t» கோணத்தைக் கொண்டும் வரையலாம்: «(x,y)=(h+r\cos t,k+r\sin t)», இங்கு «0\le t<2\pi». மையத்திலிருந்து உள்ள இரு இடப்பெயர்ச்சிகளையும் வர்க்கப்படுத்திக் கூட்டினால் «r^2» கிடைக்கும்."),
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
    (r"Parametric forms are «(at^2,2at)» for the parabola, «(a\cos t,b\sin t)» for the ellipse («a>b>0»), and «(a\sec t,b\tan t)» for the horizontal hyperbola («\cos t\ne 0»). For the parabola «y^2=4ax», the tangent at «(x_1,y_1)» is «yy_1=2a(x+x_1)» (parametrically «yt=x+at^2») and the normal is «y+tx=2at+at^3». Substitute «y=mx+c» and require a repeated root of the resulting quadratic. This gives «c=\tfrac{a}{m}» («m\ne 0») for the parabola, «c^2=a^2m^2+b^2» for the ellipse, and «c^2=a^2m^2-b^2» with «a^2m^2>b^2» for the hyperbola."
     r" The tangent formulas for the ellipse and hyperbola show that at «(x_0,y_0)» the normal line has direction «(\tfrac{x_0}{a^2},\pm\tfrac{y_0}{b^2})»: choose «+» for the ellipse and «-» for the hyperbola. Use this direction and the contact point to write the normal, including at a vertex where a slope formula can involve division by zero.",
     r"அளபுரு வடிவங்கள்: பரவளையத்திற்கு «(at^2,2at)», நீள்வட்டத்திற்கு («a>b>0») «(a\cos t,b\sin t)», கிடை அதிபரவளையத்திற்கு («\cos t\ne 0») «(a\sec t,b\tan t)». «y^2=4ax» பரவளையத்திற்கு «(x_1,y_1)»-இல் தொடுகோடு «yy_1=2a(x+x_1)» (அளபுருவில் «yt=x+at^2») மற்றும் செங்குத்துக்கோடு «y+tx=2at+at^3». «y=mx+c»-ஐப் பிரதியிட்டுக் கிடைக்கும் இருபடிச் சமன்பாட்டுக்கு இரட்டை மூலம் இருக்க வேண்டும். இதனால் பரவளையத்திற்கு «c=\tfrac{a}{m}» («m\ne 0»), நீள்வட்டத்திற்கு «c^2=a^2m^2+b^2», அதிபரவளையத்திற்கு «c^2=a^2m^2-b^2» மற்றும் «a^2m^2>b^2» கிடைக்கும்."
     r" நீள்வட்டம், அதிபரவளையம் ஆகியவற்றின் தொடுகோட்டுச் சூத்திரங்களிலிருந்து «(x_0,y_0)»-இல் செங்கோட்டின் திசை «(\tfrac{x_0}{a^2},\pm\tfrac{y_0}{b^2})» எனத் தெரிகிறது. நீள்வட்டத்திற்கு «+» குறியையும் அதிபரவளையத்திற்கு «-» குறியையும் எடுக்கவும். இத்திசையையும் தொடுபுள்ளியையும் கொண்டு செங்கோட்டை எழுதலாம். சாய்வுச் சூத்திரத்தில் பூச்சியத்தால் வகுக்க நேரிடும் உச்சியிலும் இம்முறை பயன்படும்."),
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
    (r"Divide the dot product by the length of «\mathbf v» to get the signed scalar component. Multiplying by the unit vector along «\mathbf v» converts it back to a vector and introduces the second length in the denominator."
     r" Two direct applications of the dot product are the cosine rule and signed work. In a triangle, put vectors «\mathbf u» and «\mathbf v» along two sides starting at their shared vertex. Expanding «|\mathbf u-\mathbf v|^2» gives «|\mathbf u|^2+|\mathbf v|^2-2|\mathbf u||\mathbf v|\cos\theta». A constant force «\mathbf F» acting over displacement «\mathbf d» does work «W=\mathbf F\cdot\mathbf d». For «\mathbf F=(3,4,0)» and «\mathbf d=(2,-1,0)», «W=2».",
     r"புள்ளிப் பெருக்கலை «\mathbf v»-ன் நீளத்தால் வகுத்தால் குறியுடனான திசையிலிக் கூறு கிடைக்கும். அதை «\mathbf v» திசையின் அலகு வெக்டரால் பெருக்கினால் வெக்டர் வீழல் கிடைக்கும். அதனால் பகுதியின் நீளம் இருமுறை வருகிறது."
     r" புள்ளிப் பெருக்கலின் இரண்டு நேரடிப் பயன்பாடுகள் கொசைன் விதியும் குறியுடனான வேலையும். முக்கோணத்தின் ஒரே உச்சியிலிருந்து தொடங்கும் இரு பக்கங்களை «\mathbf u», «\mathbf v» எனக் கொள்க. «|\mathbf u-\mathbf v|^2»-ஐ விரித்தால் «|\mathbf u|^2+|\mathbf v|^2-2|\mathbf u||\mathbf v|\cos\theta» கிடைக்கும். «\mathbf d» இடப்பெயர்ச்சியில் மாறாத விசை «\mathbf F» செய்யும் வேலை «W=\mathbf F\cdot\mathbf d». «\mathbf F=(3,4,0)», «\mathbf d=(2,-1,0)» எனில் «W=2»."),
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
    (r"The scalar triple product vanishes exactly when the three vectors are linearly dependent. Expanding the vector triple product in components gives the third formula. Its cyclic sum vanishes because matching terms cancel. This is Jacobi’s identity. For Lagrange’s identity, apply the same expansion to the inner triple product in «(\mathbf a\times\mathbf b)\cdot(\mathbf c\times\mathbf d)=\mathbf a\cdot(\mathbf b\times(\mathbf c\times\mathbf d))»."
     r" Torque uses the cross product. Take «\mathbf r» from the pivot to the point of application of the force «\mathbf F». The torque is «\boldsymbol\tau=\mathbf r\times\mathbf F» and its direction follows the right-hand rule. For «\mathbf r=(2,0,0)» and «\mathbf F=(0,3,0)», «\boldsymbol\tau=(0,0,6)». A force along «\mathbf r» has zero torque about the pivot.",
     r"மூன்று வெக்டர்கள் நேரியல் சார்புடையன எனில், எனில் மட்டுமே திசையிலி முப்பெருக்கல் பூச்சியம். வெக்டர் முப்பெருக்கலைக் கூறுகளால் விரித்தால் மூன்றாம் சூத்திரம் கிடைக்கும். அதன் சுழல் கூடுதலில் ஒவ்வொரு புள்ளிப் பெருக்கல் உறுப்பும் இணை உறுப்புடன் நீங்கும். இதுவே ஜக்கோபி முற்றொருமை. லாக்ராஞ்சி முற்றொருமைக்கு «(\mathbf a\times\mathbf b)\cdot(\mathbf c\times\mathbf d)=\mathbf a\cdot(\mathbf b\times(\mathbf c\times\mathbf d))»-இல் உட்புற முப்பெருக்கலுக்கு இதே விரிவைப் பயன்படுத்துக."
     r" திருப்புத்திறனைக் காணக் குறுக்குப் பெருக்கல் பயன்படுகிறது. சுழல் மையத்திலிருந்து விசை «\mathbf F» செயல்படும் புள்ளி வரையிலான வெக்டரை «\mathbf r» எனக் கொள்க. திருப்புத்திறன் «\boldsymbol\tau=\mathbf r\times\mathbf F». அதன் திசையை வலக்கை விதி தருகிறது. «\mathbf r=(2,0,0)», «\mathbf F=(0,3,0)» எனில் «\boldsymbol\tau=(0,0,6)». «\mathbf r» திசையில் செயல்படும் விசையின் திருப்புத்திறன் சுழல் மையத்தைப் பொறுத்துப் பூச்சியம்."),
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
    (r"For lines «\mathbf r=\mathbf a+s\mathbf b» and «\mathbf r=\mathbf c+t\mathbf d», the smaller angle satisfies «\cos\theta=\tfrac{|\mathbf b\cdot\mathbf d|}{|\mathbf b||\mathbf d|}». It may be zero or a right angle. The lines are coplanar exactly when «(\mathbf c-\mathbf a)\cdot(\mathbf b\times\mathbf d)=0». Nonparallel coplanar lines intersect and determine the plane «(\mathbf r-\mathbf a)\cdot(\mathbf b\times\mathbf d)=0». For skew lines, project «\mathbf c-\mathbf a» onto their common normal «\mathbf b\times\mathbf d» to find the shortest distance. For planes «\mathbf r\cdot\mathbf n_1=d_1» and «\mathbf r\cdot\mathbf n_2=d_2», the smaller angle satisfies «\cos\theta=\tfrac{|\mathbf n_1\cdot\mathbf n_2|}{|\mathbf n_1||\mathbf n_2|}». Parallel planes with a common normal have distance «\tfrac{|d_1-d_2|}{|\mathbf n|}». Nonparallel planes intersect along direction «\mathbf n_1\times\mathbf n_2». All planes through that line come from linear combinations of the two equations with «(\alpha,\beta)\ne(0,0)». Either coefficient may be zero."
     r" The three forms of a line describe the same displacement. The parametric form «\mathbf r=\mathbf a+t\mathbf u» makes «\mathbf r-\mathbf a» parallel to the nonzero direction «\mathbf u». The non-parametric form is «(\mathbf r-\mathbf a)\times\mathbf u=\mathbf 0». For Cartesian symmetric equations, equate the ratios «\tfrac{x_i-a_i}{u_i}» for the nonzero components of «\mathbf u». Where «u_i=0», write «x_i=a_i» instead. For a line through two different points, use their difference as the direction vector. The plane through «\mathbf a» with nonparallel directions «\mathbf u,\mathbf v» has parametric form «\mathbf r=\mathbf a+s\mathbf u+t\mathbf v», with «s,t\in\mathbb R». For three non-collinear points, subtract the first point from the other two to get these directions. The non-parametric form is «(\mathbf r-\mathbf a)\cdot(\mathbf u\times\mathbf v)=0». Expanding this dot product gives the Cartesian equation. For instance, «\mathbf r=(1,0,1)+s(1,1,0)+t(0,1,1)» has normal «(1,-1,1)» and Cartesian equation «x-y+z=2».",
     r"«\mathbf r=\mathbf a+s\mathbf b», «\mathbf r=\mathbf c+t\mathbf d» எனும் இரு கோடுகளுக்கு இடையிலான சிறிய கோணம் «\cos\theta=\tfrac{|\mathbf b\cdot\mathbf d|}{|\mathbf b||\mathbf d|}»-ஐ நிறைவு செய்யும். அது பூச்சியமாகவோ செங்கோணமாகவோ இருக்கலாம். «(\mathbf c-\mathbf a)\cdot(\mathbf b\times\mathbf d)=0» எனில் மட்டுமே அவை ஒரே தளத்தில் அமையும். ஒரே தளத்தில் உள்ள இணையற்ற கோடுகள் சந்தித்து «(\mathbf r-\mathbf a)\cdot(\mathbf b\times\mathbf d)=0» என்ற தளத்தைத் தீர்மானிக்கின்றன. வெட்டாக் கோடுகளுக்கு «\mathbf c-\mathbf a»-ஐப் பொதுச் செங்குத்து «\mathbf b\times\mathbf d» மீது வீழ்த்திக் குறைந்த தொலைவைக் காண்க. «\mathbf r\cdot\mathbf n_1=d_1», «\mathbf r\cdot\mathbf n_2=d_2» ஆகிய தளங்களுக்கு இடையிலான சிறிய கோணம் «\cos\theta=\tfrac{|\mathbf n_1\cdot\mathbf n_2|}{|\mathbf n_1||\mathbf n_2|}»-ஐ நிறைவு செய்யும். ஒரே செங்குத்து வெக்டரைக் கொண்ட இணைத் தளங்களின் தொலைவு «\tfrac{|d_1-d_2|}{|\mathbf n|}». இணையற்ற தளங்களின் வெட்டுக்கோட்டுத் திசை «\mathbf n_1\times\mathbf n_2». அவ்வெட்டுக்கோடு வழியே செல்லும் எல்லாத் தளங்களையும் «(\alpha,\beta)\ne(0,0)» எனக் கொண்டு இரு சமன்பாடுகளின் நேரியற் சேர்ப்பால் பெறலாம். இரு கெழுக்களில் ஒன்று பூச்சியமாக இருக்கலாம்."
     r" ஒரு கோட்டின் மூன்று வடிவங்களும் ஒரே இடப்பெயர்ச்சியைக் குறிக்கின்றன. துணை அலகு வடிவம் «\mathbf r=\mathbf a+t\mathbf u» என்பதால் «\mathbf r-\mathbf a» பூச்சியமற்ற திசை «\mathbf u»-க்கு இணை. துணை அலகு இல்லாத வடிவம் «(\mathbf r-\mathbf a)\times\mathbf u=\mathbf 0». கார்டீசியன் சமன்பாடுகளுக்கு «\mathbf u»-வின் பூச்சியமற்ற கூறுகளுக்குரிய «\tfrac{x_i-a_i}{u_i}» விகிதங்களைச் சமப்படுத்துக. «u_i=0» எனில் «x_i=a_i» என்று எழுதுக. இரு வெவ்வேறு புள்ளிகள் வழிச் செல்லும் கோட்டிற்கு அவற்றின் வேறுபாட்டைத் திசை வெக்டராக எடுக்கவும். «\mathbf a» வழியாகச் செல்லும் தளத்தில் இணையாக அமையாத இரு திசைகள் «\mathbf u,\mathbf v» எனில், அதன் துணை அலகு வடிவம் «\mathbf r=\mathbf a+s\mathbf u+t\mathbf v», இங்கு «s,t\in\mathbb R». ஒரே கோட்டில் அமையாத மூன்று புள்ளிகள் இருந்தால் மற்ற இரு புள்ளிகளிலிருந்து முதல் புள்ளியைக் கழித்து இத்திசைகளைப் பெறலாம். துணை அலகு இல்லாத வடிவம் «(\mathbf r-\mathbf a)\cdot(\mathbf u\times\mathbf v)=0». புள்ளிப் பெருக்கலை விரித்தால் கார்டீசியன் சமன்பாடு கிடைக்கும். எடுத்துக்காட்டாக, «\mathbf r=(1,0,1)+s(1,1,0)+t(0,1,1)» எனில் செங்குத்து வெக்டர் «(1,-1,1)», கார்டீசியன் சமன்பாடு «x-y+z=2»."),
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
    item(AXES, "ellipse-normal-at-vertex", "standard",
         (r"Which line is normal to «\tfrac{x^2}{9}+\tfrac{y^2}{4}=1» at «(0,2)»?",
          r"«\tfrac{x^2}{9}+\tfrac{y^2}{4}=1» நீள்வட்டத்திற்கு «(0,2)»-இல் செங்கோடு எது?"),
         ("The normal follows the direction perpendicular to the tangent. Identify the axis direction at the top vertex.",
          "செங்கோடு தொடுகோட்டுக்குச் செங்குத்தான திசையில் அமையும். மேல் உச்சியில் அச்சுத் திசையைக் கண்டறிக."),
         (r"The tangent at «(0,2)» is horizontal: «y=2». The perpendicular through the point is the vertical line «x=0».",
          r"«(0,2)»-இல் தொடுகோடு கிடைமட்டமானது: «y=2». அப்புள்ளி வழியாக அதற்குச் செங்குத்தாகச் செல்லும் கோடு «x=0»."),
         3, [
             ("y-2=0", "This is the horizontal tangent at the given point.", "இது கொடுத்த புள்ளியில் கிடைமட்டத் தொடுகோடு."),
             ("x-3=0", "This vertical line passes through the right vertex.", "இந்தச் செங்குத்துக் கோடு வலது உச்சி வழியாகச் செல்கிறது."),
             ("x=0", "The vertical line through the top vertex is the normal.", "மேல் உச்சி வழிச் செல்லும் செங்குத்துக் கோடே செங்கோடு."),
             ("y=0", "This is horizontal and misses the given point.", "இந்தக் கிடைமட்டக் கோடு கொடுத்த புள்ளி வழியாகச் செல்லாது."),
         ]),
    item(PROJECTION, "signed-work", "standard",
         (r"A constant force «\mathbf F=(2,5,0)» acts over displacement «\mathbf d=(3,-2,0)». What work does the force do?",
          r"மாறாத விசை «\mathbf F=(2,5,0)», «\mathbf d=(3,-2,0)» என்ற இடப்பெயர்ச்சியில் செயல்படுகிறது. விசை செய்யும் வேலை என்ன?"),
         ("Multiply matching components and keep their signs.", "பொருந்தும் கூறுகளைக் குறிகளுடன் பெருக்கவும்."),
         (r"The dot product is «2(3)+5(-2)+0(0)=-4». The negative result means the force component along the displacement points against it.",
          r"புள்ளிப் பெருக்கல் «2(3)+5(-2)+0(0)=-4». குறை விடை, இடப்பெயர்ச்சித் திசையிலான விசைக் கூறு அதற்கு எதிராகச் செயல்படுவதைக் காட்டுகிறது."),
         2, [
             ("4", "Taking the magnitude discards the sign of the work.", "தனிமதிப்பை எடுத்தால் வேலையின் குறி நீங்கிவிடும்."),
             ("-4", "Add the signed products of matching components.", "பொருந்தும் கூறுகளின் குறியுடனான பெருக்கல்களைக் கூட்டுக."),
             ("16", "The second component of the displacement is negative.", "இடப்பெயர்ச்சியின் இரண்டாம் கூறு குறையானது."),
             ("-19", "This is the third component of the cross product. Work uses the dot product.", "இது குறுக்குப் பெருக்கலின் மூன்றாம் கூறு. வேலைக்குப் புள்ளிப் பெருக்கல் தேவை."),
         ]),
    item(PLANES, "parametric-plane-to-cartesian", "standard",
         (r"Which Cartesian equation describes the plane «\mathbf r=(1,2,0)+s(1,0,1)+t(0,1,1)»?",
          r"«\mathbf r=(1,2,0)+s(1,0,1)+t(0,1,1)» தளத்தைக் குறிக்கும் கார்டீசியன் சமன்பாடு எது?"),
         ("Use the cross product of the two directions for a normal, then substitute the point.",
          "இரு திசைகளின் குறுக்குப் பெருக்கலால் செங்குத்து வெக்டரைப் பெற்று, பிறகு கொடுத்த புள்ளியைப் பிரதியிடுக."),
         (r"The directions give a normal «(-1,-1,1)». Its dot product with the given point is «-3», so an equivalent equation is «x+y-z=3».",
          r"இரு திசைகளும் «(-1,-1,1)» என்ற செங்குத்து வெக்டரைத் தருகின்றன. கொடுத்த புள்ளியுடன் அதன் புள்ளிப் பெருக்கல் «-3». எனவே சமானச் சமன்பாடு «x+y-z=3»."),
         4, [
             ("x+y+z-3=0", "The given point lies here, but neither given direction is perpendicular to this normal.", "கொடுத்த புள்ளி இதில் உள்ளது. ஆனால் கொடுத்த இரு திசைகளும் இந்தச் செங்குத்து வெக்டருக்குச் செங்குத்தானவை அன்று."),
             ("x+y-z=0", "This has the correct normal but misses the given point.", "செங்குத்து வெக்டர் சரி. ஆனால் கொடுத்த புள்ளி இந்தத் தளத்தில் இல்லை."),
             ("x-y-z+1=0", "One direction is perpendicular to this normal. Check the other as well.", "ஒரு திசை இந்தச் செங்குத்து வெக்டருக்குச் செங்குத்தாக உள்ளது. மற்ற திசையையும் சரிபார்க்கவும்."),
             ("x+y-z-3=0", "Both directions lie in the plane and the given point satisfies its equation.", "இரு திசைகளும் தளத்தில் அமைகின்றன. கொடுத்த புள்ளியும் சமன்பாட்டை நிறைவு செய்கிறது."),
         ]),
]
