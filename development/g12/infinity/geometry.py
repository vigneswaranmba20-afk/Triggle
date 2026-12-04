"""Conics and vector geometry."""

from . import item, lesson


CONICS = lesson(
    5, "focus-and-directrix", "5.3 5.4", "5.3",
    ("Build a conic by measuring distances", "தொலைவுகளின் விகிதத்தால் கூம்பு வளைவரையை அமைத்தல்"),
    ("A conic can be described by a fixed point, the focus, and a fixed line, the directrix. Move a point so the ratio of its distances to them stays fixed. That ratio is its eccentricity.",
     "குவியம் என்ற நிலையான புள்ளியையும் இயக்குவரை என்ற நிலையான கோட்டையும் கொண்டு கூம்பு வளைவரையை விளக்கலாம். அவற்றிலிருந்து ஒரு புள்ளியின் தொலைவுகளின் விகிதம் மாறாமல் நகர்த்துக. அவ்விகிதமே மையத்தொலைத் தகவு."),
    [r"PF=e\,\operatorname{dist}(P,L)", r"e=1:\ y^2=4ax,\quad a>0"],
    ("For focus «(a,0)» and directrix «x=-a», equal distances give «(x-a)^2+y^2=(x+a)^2». Cancelling equal terms gives «y^2=4ax». In the focus–directrix model, «0<e<1» gives an ellipse and «e>1» gives a hyperbola. A circle is the zero-eccentricity limit of ellipses. A plane missing the vertex gives a bounded ellipse or circle if it cuts across one nappe at a greater inclination to the axis than a generator. At the generator’s inclination it gives a parabola. At a smaller inclination it cuts both nappes and gives a hyperbola.",
     "குவியம் «(a,0)», இயக்குவரை «x=-a» எனில் சம தொலைவுகள் «(x-a)^2+y^2=(x+a)^2» எனத் தரும். சம உறுப்புகளை நீக்கினால் «y^2=4ax». குவியம்–இயக்குவரை அமைப்பில் «0<e<1» நீள்வட்டத்தையும் «e>1» அதிபரவளையத்தையும் தரும். மையத்தொலைத் தகவு பூச்சியத்தை அடையும் எல்லை நிலையில் வட்டம் கிடைக்கும். உச்சி வழியே செல்லாத வெட்டுத் தளம் அச்சுடன் ஆக்கக் கோட்டைவிடப் பெரிய சாய்வைக் கொண்டால் வரம்புள்ள நீள்வட்டமோ வட்டமோ கிடைக்கும். அதே சாய்வில் பரவளையம் கிடைக்கும். குறைந்த சாய்வில் இரு கூம்புகளையும் வெட்டி அதிபரவளையம் கிடைக்கும்."),
    ("For «a=1» and «y=2», the equation gives «x=1». Point «(1,2)» is 2 units from the focus «(1,0)» and 2 units from «x=-1».",
     "«a=1», «y=2» எனில் «x=1». «(1,2)» புள்ளி குவியம் «(1,0)»-இலிருந்தும் «x=-1» கோட்டிலிருந்தும் 2 அலகுகள் தொலைவில் உள்ளது."),
    ("Distance to the directrix is measured perpendicularly. Moving the vertex to «(h,k)» requires replacing both coordinates by «x-h» and «y-k».",
     "இயக்குவரைக்கான தொலைவைச் செங்குத்தாக அளக்க வேண்டும். உச்சியை «(h,k)» ஆக நகர்த்தினால் இரு ஆயத்தொலைகளுக்கும் «x-h», «y-k» என்று பதிலிட வேண்டும்."),
    scene="parabola",
)

CIRCLE = lesson(
    5, "circle-tangent-normal", "5.2", "5.2",
    ("Locate a circle and find its tangent", "வட்டத்தையும் அதன் தொடுகோட்டையும் கண்டறிதல்"),
    ("Every circle point is the same distance from its centre. The normal at a point follows its radius, and the tangent is perpendicular to that radius.",
     "வட்டத்தின் ஒவ்வொரு புள்ளியும் மையத்திலிருந்து சம தொலைவில் உள்ளது. ஒரு புள்ளியில் செங்குத்துக்கோடு ஆரத்தின் திசையிலும் தொடுகோடு அதற்குச் செங்குத்தாகவும் அமையும்."),
    [r"(x-h)^2+(y-k)^2=r^2,\quad r>0",
     r"(u-h)(x-u)+(v-k)(y-v)=0"],
    ("The equation on top is the squared distance from the centre «(h,k)». In the tangent equation, the displacement from the contact point «(u,v)» is perpendicular to the radius «(u-h,v-k)» because their dot product is zero.",
     "முதல் சமன்பாடு «(h,k)» மையத்திலிருந்து உள்ள தொலைவின் வர்க்கம். தொடுபுள்ளி «(u,v)»-இலிருந்து இடப்பெயர்ச்சி வெக்டரும் ஆர வெக்டர் «(u-h,v-k)»-உம் செங்குத்தானவை. அவற்றின் புள்ளிப் பெருக்கல் பூச்சியம் என்பதே தொடுகோட்டுச் சமன்பாடு."),
    ("For «x^2+y^2=25» at «(3,4)», the tangent is «3(x-3)+4(y-4)=0», or «3x+4y=25». Its distance from the origin is «25/5=5».",
     "«x^2+y^2=25»-க்கு «(3,4)»-இல் தொடுகோடு «3(x-3)+4(y-4)=0», அதாவது «3x+4y=25». ஆதியிலிருந்து அதன் தொலைவு «25/5=5»."),
    ("Complete both squares when the centre is not obvious. A negative candidate for «r^2» gives no real circle and zero gives only a point.",
     "மையம் நேரடியாகத் தெரியாவிட்டால் இரு முழு வர்க்கங்களையும் அமைக்கவும். «r^2» குறையாக இருந்தால் மெய் வட்டம் இல்லை. அது பூச்சியமெனில் ஒரு புள்ளி மட்டும் கிடைக்கும்."),
)

AXES = lesson(
    5, "ellipse-hyperbola-parameters", "5.3 5.5 5.6 5.7", "5.5",
    ("Axes, parameters and tangents of conics", "கூம்பு வளைவரைகளின் அச்சுகள், அளபுருக்கள், தொடுகோடுகள்"),
    ("An ellipse has a fixed sum of focal distances. A hyperbola has a fixed absolute difference. Their similar-looking equations describe very different sets of points.",
     "நீள்வட்டத்தில் இரு குவியத் தொலைவுகளின் கூடுதல் மாறாது. அதிபரவளையத்தில் அவற்றின் வித்தியாசத்தின் தனிமதிப்பு மாறாது. ஒத்த தோற்றமுள்ள சமன்பாடுகள் வெவ்வேறு புள்ளிக் கணங்களைத் தருகின்றன."),
    [r"\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1,\quad c^2=a^2-b^2",
     r"\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1,\quad c^2=a^2+b^2",
     r"\dfrac{xx_0}{a^2}\pm\dfrac{yy_0}{b^2}=1"],
    (r"For the ellipse with «a>b>0», use «(a\cos t,b\sin t)» since the squared sine and cosine sum to 1. For a horizontal hyperbola use «(a\sec t,b\tan t)» where cosine is nonzero, since squared secant minus squared tangent is 1. Differentiating the defining equation yields the tangent at a point on either curve, with the matching sign. Its perpendicular is the normal.",
     r"«a>b>0» உடைய நீள்வட்டத்திற்கு «(a\cos t,b\sin t)» என்க. சைன், கொசைன் வர்க்கங்களின் கூடுதல் 1. கிடை அதிபரவளையத்திற்கு கொசைன் பூச்சியமில்லாதபோது «(a\sec t,b\tan t)» என்க. சீகன்ட் வர்க்கத்திலிருந்து டேன்ஜென்ட் வர்க்கத்தைக் கழித்தால் 1. சமன்பாட்டை வகையிட்டால் வளைவரைப் புள்ளியில் அதற்குரிய குறியுடன் தொடுகோடு கிடைக்கும். அதற்குச் செங்குத்தானது செங்குத்துக்கோடு."),
    (r"The ellipse «x^2/25+y^2/9=1» has «c=4», so its foci are «(\pm 4,0)». Its tangent at «(5,0)» is the vertical line «x=5». An elliptical arch can be modelled by the top half of the ellipse.",
     r"«x^2/25+y^2/9=1» நீள்வட்டத்திற்கு «c=4». குவியங்கள் «(\pm 4,0)». «(5,0)»-இல் தொடுகோடு «x=5» என்ற செங்குத்துக் கோடு. நீள்வட்ட வளைவை மாதிரியாக்க அதன் மேற்பாதியைப் பயன்படுத்தலாம்."),
    ("For a hyperbola, the positive squared term identifies the transverse axis. A vertical tangent must be expressed as a vertical line, even when a slope formula divides by zero.",
     "அதிபரவளையத்தில் மிகை வர்க்க உறுப்பு குறுக்கச்சைக் குறிக்கிறது. சாய்வுச் சூத்திரத்தின் பகுதி பூச்சியமானாலும் செங்குத்துத் தொடுகோட்டை ஒரு செங்குத்துக் கோடாகக் குறிப்பிடலாம்."),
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
    scene="projection",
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
)

PLANES = lesson(
    6, "lines-planes-and-reflection", "6.7 6.8 6.9 6.10", "6.8",
    ("Use a plane’s normal to intersect and reflect", "தளத்தின் செங்குத்தால் சந்திப்பையும் எதிரொளிப்பையும் கண்டறிதல்"),
    ("A line follows a direction vector. A plane is determined by a point and a nonzero normal. To intersect them, find when the travelling point on the line satisfies the plane equation.",
     "கோடு ஒரு திசை வெக்டரைப் பின்பற்றுகிறது. தளம் ஒரு புள்ளியாலும் பூச்சியமற்ற செங்குத்து வெக்டராலும் நிர்ணயிக்கப்படுகிறது. கோட்டில் நகரும் புள்ளி எப்போது தளச் சமன்பாட்டை நிறைவு செய்கிறது என்பதே சந்திப்பு."),
    [r"\mathbf r=\mathbf p+t\mathbf v,\quad \mathbf n\cdot\mathbf r=d",
     r"t=\dfrac{d-\mathbf n\cdot\mathbf p}{\mathbf n\cdot\mathbf v}",
     r"\mathbf p_{\rm image}=\mathbf p-2\dfrac{\mathbf n\cdot\mathbf p-d}{\mathbf n\cdot\mathbf n}\mathbf n"],
    ("Substituting the line into the plane gives one linear equation. For reflection, first remove the signed normal component to reach the plane. Remove it once more to extend the same distance to the opposite side.",
     "கோட்டைத் தளச் சமன்பாட்டில் பதிலிட்டால் ஒரு நேரியல் சமன்பாடு கிடைக்கும். எதிரொளிப்புக்கு முதலில் குறியுடனான செங்குத்துக் கூறை நீக்கித் தளத்தை அடைக. மீண்டும் அதே கூறை நீக்கினால் எதிர்ப்புறம் அதே தொலைவு கிடைக்கும்."),
    ("For the plane «z=2», the point «(1,-3,5)» has foot «(1,-3,2)» and image «(1,-3,-1)». The midpoint is the foot and both distances are 3.",
     "«z=2» தளத்தில் «(1,-3,5)» புள்ளியின் செங்குத்து அடி «(1,-3,2)». அதன் பிம்பம் «(1,-3,-1)». நடுப்புள்ளியே செங்குத்து அடி. இரு தொலைவுகளும் 3."),
    (r"If «\mathbf n\cdot\mathbf v=0», distinguish a line wholly in the plane from a parallel, disjoint line by checking whether its starting point satisfies the plane equation.",
     r"«\mathbf n\cdot\mathbf v=0» எனில் தொடக்கப் புள்ளி தளச் சமன்பாட்டை நிறைவு செய்கிறதா எனச் சரிபார்க்கவும். அவ்வாறு இருந்தால் கோடு முழுவதும் தளத்தில் உள்ளது. இல்லையெனில் இணையாக இருந்து சந்திக்காது."),
)

LESSONS = [CIRCLE, CONICS, AXES, PROJECTION, PRODUCTS, PLANES]

ITEMS = [
    item(CONICS, "directrix-distance", "standard",
         ("The parabola «y^2=12x» contains «P=(3,6)». What is its distance from the directrix?",
          "«y^2=12x» பரவளையத்தில் «P=(3,6)» உள்ளது. இயக்குவரையிலிருந்து அதன் தொலைவு என்ன?"),
         ("Compare the coefficient 12 with «4a» and locate the vertical line «x=-a».",
          "12 என்ற கெழுவை «4a»-உடன் ஒப்பிட்டு «x=-a» என்ற செங்குத்து கோட்டைக் காண்க."),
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
