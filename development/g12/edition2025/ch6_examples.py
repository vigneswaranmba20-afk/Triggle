"""Chapter 6 Applications of Vector Algebra: Worked Examples 6.1–6.56 (2025 TN edition, Vol. 1)."""
from content import block as b, pair as p

INV = {
    1: (225, 245), 2: (225, 245), 3: (226, 246), 4: (226, 246), 5: (227, 247),
    6: (227, 247), 7: (228, 248), 8: (228, 249), 9: (229, 249), 10: (230, 250),
    11: (230, 250), 12: (235, 256), 13: (236, 257), 14: (236, 257), 15: (236, 257),
    16: (236, 257), 17: (237, 258), 18: (237, 258), 19: (240, 262), 20: (240, 262),
    21: (240, 262), 22: (241, 262), 23: (241, 263), 24: (245, 267), 25: (245, 267),
    26: (246, 268), 27: (246, 268), 28: (246, 269), 29: (248, 270), 30: (248, 271),
    31: (248, 271), 32: (249, 272), 33: (250, 273), 34: (252, 276), 35: (253, 277),
    36: (254, 277), 37: (254, 278), 38: (258, 282), 39: (258, 282), 40: (258, 283),
    41: (259, 283), 42: (259, 283), 43: (262, 287), 44: (262, 288), 45: (264, 289),
    46: (265, 291), 47: (267, 293), 48: (268, 294), 49: (269, 296), 50: (270, 296),
    51: (271, 297), 52: (271, 297), 53: (272, 299), 54: (273, 299), 55: (274, 301),
    56: (275, 302),
}


def fig(src, en_alt, ta_alt, en_cap, ta_cap, placement="quick"):
    return {
        "src": src,
        "alt": p(en_alt, ta_alt),
        "caption": b(en_cap, ta_cap),
        "placement": placement,
    }


def ex(n, prompt, quick, deep, answer, **extra):
    en_p, ta_p = INV[n]
    return dict(
        id=f"g12-ch6-example-6.{n}",
        chapter=6,
        exercise="6.examples",
        kind="textbook-example",
        key=f"6.{n}",
        pages=p(en_p, ta_p),
        prompt=prompt,
        quick=quick,
        deep=deep,
        answer=answer,
        **extra,
    )


def records():
    return [
        # Example 6.1
        ex(1,
           [b("(Cosine formulae) With usual notations, in any triangle «ABC», prove the following by vector method. (i) «a^2 = b^2 + c^2 - 2bc\\cos A» (ii) «b^2 = c^2 + a^2 - 2ca\\cos B» (iii) «c^2 = a^2 + b^2 - 2ab\\cos C».",
              "(கொசைன் சூத்திரம்) (Cosine formulae) வழக்கமான குறியீடுகளுடன், முக்கோணம் «ABC»-ல், வெக்டர்களைப் பயன்படுத்தி பின்வருவனவற்றை நிறுவுக. (i) «a^2 = b^2 + c^2 - 2bc\\cos A» (ii) «b^2 = c^2 + a^2 - 2ca\\cos B» (iii) «c^2 = a^2 + b^2 - 2ab\\cos C».")],
           [
               b("Let «\\overrightarrow{BC} = \\vec{a}», «\\overrightarrow{CA} = \\vec{b}», «\\overrightarrow{AB} = \\vec{c}» so «\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}». Isolate «\\vec{a} = -(\\vec{b} + \\vec{c})» and take the dot product with itself.",
                 "«\\overrightarrow{BC} = \\vec{a}, \\overrightarrow{CA} = \\vec{b}, \\overrightarrow{AB} = \\vec{c}» என்க; «\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}». «\\vec{a} = -(\\vec{b}+\\vec{c})»-ஐத் தன்னுடன் புள்ளிப் பெருக்கல் செய்க.",
                 r"\begin{aligned} |\vec{a}|^2 &= (\vec{b} + \vec{c}) \cdot (\vec{b} + \vec{c}) = |\vec{b}|^2 + |\vec{c}|^2 + 2\vec{b}\cdot\vec{c} \\ a^2 &= b^2 + c^2 + 2bc\cos(\pi - A) = b^2 + c^2 - 2bc\cos A \end{aligned}"),
               b("Cyclically permuting «(a, b, c)» and «(A, B, C)» gives (ii) «b^2 = c^2 + a^2 - 2ca\\cos B» and (iii) «c^2 = a^2 + b^2 - 2ab\\cos C».",
                 "சுழல் முறையில் மாற்றி (ii) «b^2 = c^2 + a^2 - 2ca\\cos B» மற்றும் (iii) «c^2 = a^2 + b^2 - 2ab\\cos C» பெறப்படுகிறது.")
           ],
           [
               b("Notice the exterior angle between tail-to-head vectors «\\overrightarrow{CA}» and «\\overrightarrow{AB}» is «\\pi - A», and «\\cos(\\pi - A) = -\\cos A».",
                 "«\\overrightarrow{CA}» மற்றும் «\\overrightarrow{AB}» வெக்டர்களுக்கு இடையேயான கோணம் «\\pi - A»; «\\cos(\\pi - A) = -\\cos A».")
           ],
           b("Proved: the Law of Cosines holds for all three sides of «\\triangle ABC».",
             "நிரூபிக்கப்பட்டது: «\\triangle ABC»-ன் மூன்று பக்கங்களுக்கும் கொசைன் விதி பொருந்தும்."),
           figure=fig(
               "ex6-1-triangle.svg",
               "Triangle ABC with cyclic side vectors a = BC, b = CA, c = AB.",
               "சுழல் பக்க வெக்டர்கள் a, b, c கொண்ட முக்கோணம் ABC.",
               "Cyclic triangle vectors «\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}».",
               "சுழல் முக்கோண வெக்டர்கள் «\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}»."
           )),

        # Example 6.2
        ex(2,
           [b("With usual notations, in any triangle «ABC», prove the following by vector method. (i) «a = b\\cos C + c\\cos B» (ii) «b = c\\cos A + a\\cos C» (iii) «c = a\\cos B + b\\cos A».",
              "வழக்கமான குறியீடுகளுடன், முக்கோணம் «ABC»-ல், வெக்டர்களைப் பயன்படுத்தி பின்வருவனவற்றை நிறுவுக. (i) «a = b\\cos C + c\\cos B» (ii) «b = c\\cos A + a\\cos C» (iii) «c = a\\cos B + b\\cos A».")],
           [
               b("From «\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}», write «\\vec{a} = -\\vec{b} - \\vec{c}» and take the dot product with «\\vec{a}».",
                 "«\\vec{a} = -\\vec{b} - \\vec{c}»-ஐ «\\vec{a}» உடன் புள்ளிப் பெருக்கல் செய்க.",
                 r"\begin{aligned} \vec{a}\cdot\vec{a} &= -\vec{a}\cdot\vec{b} - \vec{a}\cdot\vec{c} \\ a^2 &= -ab\cos(\pi - C) - ac\cos(\pi - B) = ab\cos C + ac\cos B \end{aligned}"),
               b("Divide by «a > 0» to get «a = b\\cos C + c\\cos B»; cyclic permutation yields (ii) and (iii).",
                 "«a > 0»-ஆல் வகுக்க «a = b\\cos C + c\\cos B» கிடைக்கும்; சுழல் மாற்றத்தால் (ii), (iii) கிடைக்கும்.")
           ],
           [
               b("These are the projection formulas of a triangle: each side length equals the sum of the orthogonal projections of the other two sides onto it.",
                 "இவை முக்கோணத்தின் வீழல் சூத்திரங்கள் ஆகும்.")
           ],
           b("Proved: «a = b\\cos C + c\\cos B», «b = c\\cos A + a\\cos C», «c = a\\cos B + b\\cos A».",
             "நிரூபிக்கப்பட்டது: «a = b\\cos C + c\\cos B», «b = c\\cos A + a\\cos C», «c = a\\cos B + b\\cos A»."),
           figure=fig(
               "ex6-1-triangle.svg",
               "Triangle ABC with cyclic side vectors a = BC, b = CA, c = AB.",
               "சுழல் பக்க வெக்டர்கள் a, b, c கொண்ட முக்கோணம் ABC.",
               "Cyclic triangle vectors «\\overrightarrow{BC}=\\vec{a}», «\\overrightarrow{CA}=\\vec{b}», «\\overrightarrow{AB}=\\vec{c}».",
               "சுழல் முக்கோண வெக்டர்கள் «\\overrightarrow{BC}=\\vec{a}, \\overrightarrow{CA}=\\vec{b}, \\overrightarrow{AB}=\\vec{c}»."
           )),

        # Example 6.3
        ex(3,
           [b("By vector method, prove that «\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta».",
              "வெக்டர் முறையில், «\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta» என நிறுவுக.")],
           [
               b("Take unit vectors «\\hat{a} = \\cos\\alpha\\,\\hat{i} - \\sin\\alpha\\,\\hat{j}» (angle «\\alpha» below the «+x»-axis) and «\\hat{b} = \\cos\\beta\\,\\hat{i} + \\sin\\beta\\,\\hat{j}» (angle «\\beta» above the «+x»-axis).",
                 "அலகு வெக்டர்கள் «\\hat{a} = \\cos\\alpha\\,\\hat{i} - \\sin\\alpha\\,\\hat{j}» மற்றும் «\\hat{b} = \\cos\\beta\\,\\hat{i} + \\sin\\beta\\,\\hat{j}» என்க.",
                 r"\begin{aligned} \hat{a}\cdot\hat{b} &= |\hat{a}||\hat{b}|\cos(\alpha + \beta) = \cos(\alpha + \beta) \\ \hat{a}\cdot\hat{b} &= (\cos\alpha\,\hat{i} - \sin\alpha\,\hat{j})\cdot(\cos\beta\,\hat{i} + \sin\beta\,\hat{j}) = \cos\alpha\cos\beta - \sin\alpha\sin\beta \end{aligned}")
           ],
           [
               b("Equating the geometric and component dot products gives the cosine addition identity.",
                 "வடிவியல் மற்றும் கூறு புள்ளிப் பெருக்கல்களைச் சமப்படுத்தக் கொசைன் கூட்டல் முற்றொருமை கிடைக்கிறது.")
           ],
           b("Proved: «\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta».",
             "நிரூபிக்கப்பட்டது: «\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta»."),
           figure=fig(
               "ex6-3-cos-sum.svg",
               "Unit vectors a-hat at angle -alpha and b-hat at angle +beta from the positive x-axis.",
               "நேர்ம x-அச்சிலிருந்து -alpha மற்றும் +beta கோணங்களில் உள்ள அலகு வெக்டர்கள்.",
               "Unit vectors «\\hat{a}» and «\\hat{b}» separated by angle «\\alpha + \\beta».",
               "«\\alpha + \\beta» கோணத்தில் உள்ள அலகு வெக்டர்கள் «\\hat{a}» மற்றும் «\\hat{b}»."
           )),

        # Example 6.4
        ex(4,
           [b("With usual notations, in any triangle «ABC», prove by vector method that «\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}».",
              "வழக்கமான குறியீடுகளுடன், முக்கோணம் «ABC»-ல் வெக்டர்களைப் பயன்படுத்தி «\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}» என நிறுவுக.")],
           [
               b("From «\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}», take cross products with «\\vec{a}» and with «\\vec{b}».",
                 "«\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}»-ஐ «\\vec{a}» மற்றும் «\\vec{b}» உடன் குறுக்குப் பெருக்கல் செய்க.",
                 r"\begin{aligned} \vec{a}\times(\vec{a}+\vec{b}+\vec{c}) = \vec{0} &\implies \vec{a}\times\vec{b} = \vec{c}\times\vec{a} \\ \vec{b}\times(\vec{a}+\vec{b}+\vec{c}) = \vec{0} &\implies \vec{b}\times\vec{c} = \vec{a}\times\vec{b} \end{aligned}"),
               b("Take magnitudes and divide by «abc > 0».",
                 "எண்மதிப்பு எடுத்து «abc»-ஆல் வகுக்க.",
                 r"\begin{aligned} |\vec{a}\times\vec{b}| = |\vec{b}\times\vec{c}| = |\vec{c}\times\vec{a}| &\implies ab\sin(\pi-C) = bc\sin(\pi-A) = ca\sin(\pi-B) \\ \dfrac{\sin C}{c} = \dfrac{\sin A}{a} = \dfrac{\sin B}{b} &\implies \dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C} \end{aligned}")
           ],
           [
               b("Each cross-product magnitude is twice the area of the triangle. Its half gives the same area whichever two sides we choose.",
                 "ஒவ்வொரு குறுக்குப் பெருக்கலின் எண்மதிப்பும் முக்கோணத்தின் பரப்பளவின் இரு மடங்கு. எந்த இரு பக்கங்களைத் தேர்ந்தாலும் அந்த எண்மதிப்பின் பாதியே பரப்பளவு.")
           ],
           b("Proved: «\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}».",
             "நிரூபிக்கப்பட்டது: «\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}»."),
           figure=fig(
               "ex6-1-triangle.svg",
               "Triangle ABC with cyclic side vectors a = BC, b = CA, c = AB.",
               "சுழல் பக்க வெக்டர்கள் a, b, c கொண்ட முக்கோணம் ABC.",
               "Triangle «ABC» with «\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}».",
               "«\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}» கொண்ட முக்கோணம் «ABC»."
           )),

        # Example 6.5
        ex(5,
           [b("Prove by vector method that «\\sin(\\alpha - \\beta) = \\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta».",
              "வெக்டர் முறையில் «\\sin(\\alpha - \\beta) = \\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta» என நிறுவுக.")],
           [
               b("Take unit vectors «\\hat{a} = \\cos\\alpha\\,\\hat{i} + \\sin\\alpha\\,\\hat{j}» and «\\hat{b} = \\cos\\beta\\,\\hat{i} + \\sin\\beta\\,\\hat{j}» in the «xy»-plane («\\alpha > \\beta»).",
                 "«\\hat{a} = \\cos\\alpha\\,\\hat{i} + \\sin\\alpha\\,\\hat{j}» மற்றும் «\\hat{b} = \\cos\\beta\\,\\hat{i} + \\sin\\beta\\,\\hat{j}» என்க.",
                 r"\begin{aligned} \hat{b}\times\hat{a} &= |\hat{b}||\hat{a}|\sin(\alpha-\beta)\,\hat{k} = \sin(\alpha-\beta)\,\hat{k} \\ \hat{b}\times\hat{a} &= \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ \cos\beta & \sin\beta & 0 \\ \cos\alpha & \sin\alpha & 0 \end{vmatrix} = (\sin\alpha\cos\beta - \cos\alpha\sin\beta)\,\hat{k} \end{aligned}")
           ],
           [
               b("Use the directed angle from «\\hat b» to «\\hat a». The signed vertical component is «\\sin(\\alpha-\\beta)» for every angle, including a clockwise turn. This gives the identity without an ordering restriction.",
                 "«\\hat b»-லிருந்து «\\hat a» வரையிலான திசையுள்ள கோணத்தைக் கொள்க. வலஞ்சுழிச் சுழற்சிக்கும் சேர்த்து, குறியுடன் கூடிய செங்குத்துக் கூறு «\\sin(\\alpha-\\beta)». எனவே இம்முற்றொருமை எல்லாக் கோணங்களுக்கும் பொருந்தும்.")
           ],
           b("Proved: «\\sin(\\alpha - \\beta) = \\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta».",
             "நிரூபிக்கப்பட்டது: «\\sin(\\alpha - \\beta) = \\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta»."),
           figure=fig(
               "ex6-5-sin-diff.svg",
               "Unit vectors a-hat at angle alpha and b-hat at angle beta in the first quadrant.",
               "முதல் காற்பகுதியில் alpha மற்றும் beta கோணங்களில் உள்ள அலகு வெக்டர்கள்.",
               "Angle «\\alpha - \\beta» from «\\hat{b}» to «\\hat{a}».",
               "«\\hat{b}»-லிருந்து «\\hat{a}»-க்கு உள்ள கோணம் «\\alpha - \\beta»."
           )),

        # Example 6.6
        ex(6,
           [b("Apollonius’s theorem. If «D» is the midpoint of the side «BC» of a triangle «ABC», show by vector method that «|\\overrightarrow{AB}|^2 + |\\overrightarrow{AC}|^2 = 2(|\\overrightarrow{AD}|^2 + |\\overrightarrow{BD}|^2)».",
              "(அபோலோனியஸ் தேற்றம்) (Apollonius’s theorem) முக்கோணம் «ABC»-ல், «BC» என்ற பக்கத்தின் நடுப்புள்ளி «D» எனில், «|\\overrightarrow{AB}|^2 + |\\overrightarrow{AC}|^2 = 2(|\\overrightarrow{AD}|^2 + |\\overrightarrow{BD}|^2)» என வெக்டர் முறையில் நிரூபிக்க.")],
           [
               b("Take «A» as origin with «\\overrightarrow{AB} = \\vec{b}» and «\\overrightarrow{AC} = \\vec{c}». Then «\\overrightarrow{AD} = \\dfrac{\\vec{b}+\\vec{c}}{2}» and «\\overrightarrow{BD} = \\dfrac{\\vec{c}-\\vec{b}}{2}».",
                 "«A»-வை ஆதியாகக் கொண்டு «\\overrightarrow{AB}=\\vec{b}, \\overrightarrow{AC}=\\vec{c}» என்க. «\\overrightarrow{AD}=\\dfrac{\\vec{b}+\\vec{c}}{2}», «\\overrightarrow{BD}=\\dfrac{\\vec{c}-\\vec{b}}{2}».",
                 r"\begin{aligned} |\overrightarrow{AD}|^2 + |\overrightarrow{BD}|^2 &= \dfrac{|\vec{b}+\vec{c}|^2 + |\vec{c}-\vec{b}|^2}{4} \\ &= \dfrac{(|\vec{b}|^2 + |\vec{c}|^2 + 2\vec{b}\cdot\vec{c}) + (|\vec{b}|^2 + |\vec{c}|^2 - 2\vec{b}\cdot\vec{c})}{4} \\ &= \dfrac{1}{2}(|\vec{b}|^2 + |\vec{c}|^2) = \dfrac{1}{2}(|\overrightarrow{AB}|^2 + |\overrightarrow{AC}|^2) \end{aligned}")
           ],
           [
               b("This is Apollonius's theorem, obtained directly from the parallelogram law «|\\vec{b}+\\vec{c}|^2 + |\\vec{b}-\\vec{c}|^2 = 2(|\\vec{b}|^2 + |\\vec{c}|^2)».",
                 "இது அப்போலோனியஸ் தேற்றமாகும்; இணைகர விதியிலிருந்து நேரடியாகப் பெறப்படுகிறது.")
           ],
           b("Proved: «|\\overrightarrow{AB}|^2 + |\\overrightarrow{AC}|^2 = 2(|\\overrightarrow{AD}|^2 + |\\overrightarrow{BD}|^2)».",
             "நிரூபிக்கப்பட்டது: «|\\overrightarrow{AB}|^2 + |\\overrightarrow{AC}|^2 = 2(|\\overrightarrow{AD}|^2 + |\\overrightarrow{BD}|^2)»."),
           figure=fig(
               "ex6-6-apollonius.svg",
               "Triangle ABC with median AD to the midpoint D of side BC.",
               "BC-ன் நடுப்புள்ளி D-க்கு வரையப்பட்ட நடுக்கோடு AD கொண்ட முக்கோணம் ABC.",
               "Median «AD» to midpoint «D» of «BC».",
               "«BC»-ன் நடுப்புள்ளி «D»-க்கான நடுக்கோடு «AD»."
           )),

        # Example 6.7
        ex(7,
           [b("Prove by vector method that the perpendiculars (altitudes) from the vertices to the opposite sides of a triangle are concurrent.",
              "ஒரு முக்கோணத்தின் உச்சிகளிலிருந்து அவற்றிற்கு எதிரேயுள்ள பக்கங்களுக்கு வரையப்படும் செங்குத்துக் கோடுகள் ஒரு புள்ளியில் சந்திக்கும் என நிறுவுக.")],
           [
               b("Let altitudes «AD» and «BE» intersect at «O». Take «O» as origin with «\\overrightarrow{OA} = \\vec{a}», «\\overrightarrow{OB} = \\vec{b}», «\\overrightarrow{OC} = \\vec{c}».",
                 "குத்துக்கோடுகள் «AD, BE» வெட்டும் புள்ளி «O»-வை ஆதியாகக் கொள்க. «\\overrightarrow{OA}=\\vec{a}, \\overrightarrow{OB}=\\vec{b}, \\overrightarrow{OC}=\\vec{c}».",
                 r"\begin{aligned} \overrightarrow{OA} \perp \overrightarrow{BC} &\implies \vec{a}\cdot(\vec{c} - \vec{b}) = 0 \implies \vec{a}\cdot\vec{c} - \vec{a}\cdot\vec{b} = 0 \\ \overrightarrow{OB} \perp \overrightarrow{CA} &\implies \vec{b}\cdot(\vec{a} - \vec{c}) = 0 \implies \vec{b}\cdot\vec{a} - \vec{b}\cdot\vec{c} = 0 \end{aligned}"),
               b("Add both equations to show «\\overrightarrow{OC} \\perp \\overrightarrow{BA}».",
                 "இரு சமன்பாடுகளையும் கூட்டி «\\overrightarrow{OC} \\perp \\overrightarrow{BA}» எனக் காட்டுக.",
                 r"\vec{a}\cdot\vec{c} - \vec{b}\cdot\vec{c} = 0 \implies \vec{c}\cdot(\vec{a} - \vec{b}) = 0 \implies \overrightarrow{OC} \perp \overrightarrow{AB}")
           ],
           [
               b("The dot product places «O» on the altitude from «C». If «O=C», the triangle is right-angled at «C» and all three altitudes already pass through that vertex.",
                 "புள்ளிப் பெருக்கல் பூச்சியம் என்பதால் «O» ஆனது «C»-லிருந்து வரையும் குத்துக்கோட்டில் உள்ளது. «O=C» எனில் முக்கோணம் «C»-இல் செங்கோணம் உடையது. அப்போது மூன்று குத்துக்கோடுகளும் அந்த உச்சி வழியே செல்கின்றன.")
           ],
           b("Proved: the three altitudes of a triangle are concurrent.",
             "நிரூபிக்கப்பட்டது: முக்கோணத்தின் மூன்று குத்துக்கோடுகளும் ஒரு புள்ளி வழிச் செல்லும்."),
           figure=fig(
               "ex6-7-altitudes.svg",
               "Triangle ABC with altitudes AD, BE, CF concurrent at orthocentre O.",
               "குத்துக்கோடுகள் AD, BE, CF ஒரு புள்ளி O-இல் சந்திக்கும் முக்கோணம் ABC.",
               "Altitudes «AD», «BE», and «CF» meeting at «O».",
               "«O»-இல் சந்திக்கும் குத்துக்கோடுகள் «AD», «BE», «CF»."
           )),

        # Example 6.8
        ex(8,
           [b("In triangle «ABC», the points «D, E, F» are the midpoints of the sides «BC, CA, AB» respectively. Using vector method, show that the area of «\\triangle DEF» is equal to «\\dfrac{1}{4}(\\text{area of } \\triangle ABC)».",
              "முக்கோணம் «ABC»-ல், «BC,CA» மற்றும் «AB» என்ற பக்கங்களின் மையப்புள்ளிகள் முறையே «D, E, F» எனில், «\\triangle DEF»-ன் பரப்பு = «\\frac14» («\\triangle ABC»-ன் பரப்பு) என வெக்டர் முறையில் நிறுவுக.")],
           [
               b("Take «A» as origin. Then «\\overrightarrow{AD} = \\dfrac{\\overrightarrow{AB}+\\overrightarrow{AC}}{2}», «\\overrightarrow{AE} = \\dfrac{\\overrightarrow{AC}}{2}», and «\\overrightarrow{AF} = \\dfrac{\\overrightarrow{AB}}{2}».",
                 "«A»-வை ஆதியாகக் கொண்டு «D, E, F» நிலை வெக்டர்களை எழுதுக.",
                 r"\overrightarrow{DE} = \overrightarrow{AE} - \overrightarrow{AD} = -\dfrac{\overrightarrow{AB}}{2},\qquad \overrightarrow{DF} = \overrightarrow{AF} - \overrightarrow{AD} = -\dfrac{\overrightarrow{AC}}{2}"),
               b("Compute the area of «\\triangle DEF» using the cross product.",
                 "குறுக்குப் பெருக்கல் மூலம் «\\triangle DEF»-ன் பரப்பளவைக் காண்க.",
                 r"\text{Area}(\triangle DEF) = \dfrac{1}{2}|\overrightarrow{DE} \times \overrightarrow{DF}| = \dfrac{1}{2}\left|\dfrac{\overrightarrow{AB}}{2} \times \dfrac{\overrightarrow{AC}}{2}\right| = \dfrac{1}{4}\left(\dfrac{1}{2}|\overrightarrow{AB} \times \overrightarrow{AC}|\right) = \dfrac{1}{4}\text{Area}(\triangle ABC)")
           ],
           [
               b("Joining the three midpoints partitions «\\triangle ABC» into four congruent triangles of equal area.",
                 "மூன்று நடுப்புள்ளிகளையும் இணைப்பது «\\triangle ABC»-ஐ சம பரப்பளவு கொண்ட நான்கு சர்வசம முக்கோணங்களாகப் பிரிக்கிறது.")
           ],
           b("Proved: «\\text{Area}(\\triangle DEF) = \\dfrac{1}{4}\\text{Area}(\\triangle ABC)».",
             "நிரூபிக்கப்பட்டது: «\\text{Area}(\\triangle DEF) = \\dfrac{1}{4}\\text{Area}(\\triangle ABC)»."),
           figure=fig(
               "ex6-8-midpoints.svg",
               "Triangle ABC with midpoint triangle DEF inside it.",
               "நடுப்புள்ளி முக்கோணம் DEF-ஐக் கொண்ட முக்கோணம் ABC.",
               "Midpoint triangle «\\triangle DEF» has one-fourth the area of «\\triangle ABC».",
               "நடுப்புள்ளி முக்கோணம் «\\triangle DEF»-ன் பரப்பு «\\triangle ABC»-ன் பரப்பில் நான்கில் ஒரு பங்கு."
           )),

        # Example 6.9
        ex(9,
           [b("A particle acted upon by constant forces «2\\hat{i} + 5\\hat{j} + 6\\hat{k}» and «-\\hat{i} - 2\\hat{j} - \\hat{k}» is displaced from the point «(4, -3, -2)» to the point «(6, 1, -3)». Find the total work done by the forces.",
              "ஒரு துகள் «(4, -3, -2)» என்ற புள்ளியிலிருந்து «(6, 1, -3)» என்ற புள்ளிக்கு «2\\hat{i} + 5\\hat{j} + 6\\hat{k}» மற்றும் «-\\hat{i} - 2\\hat{j} - \\hat{k}» என்ற மாறாத விசைகளின் செயல்பாட்டினால் நகர்த்தப்பட்டால், அவ்விசைகள் செய்த மொத்த வேலையைக் காண்க.")],
           [
               b("Find the resultant force «\\vec{F}» and displacement vector «\\vec{d} = \\overrightarrow{OB} - \\overrightarrow{OA}», then compute «w = \\vec{F} \\cdot \\vec{d}».",
                 "தொகுபயன் விசை «\\vec{F}» மற்றும் இடப்பெயர்ச்சி «\\vec{d} = \\overrightarrow{OB} - \\overrightarrow{OA}» கண்டு «w = \\vec{F}\\cdot\\vec{d}» காண்க.",
                 r"\begin{aligned} \vec{F} &= (2\hat{i}+5\hat{j}+6\hat{k}) + (-\hat{i}-2\hat{j}-\hat{k}) = \hat{i} + 3\hat{j} + 5\hat{k} \\ \vec{d} &= (6\hat{i}+\hat{j}-3\hat{k}) - (4\hat{i}-3\hat{j}-2\hat{k}) = 2\hat{i} + 4\hat{j} - \hat{k} \\ w &= \vec{F}\cdot\vec{d} = 1(2) + 3(4) + 5(-1) = 2 + 12 - 5 = 9\text{ units} \end{aligned}")
           ],
           [
               b("Work is a scalar quantity equal to the dot product of the net force and displacement.",
                 "வேலை என்பது நிகர விசை மற்றும் இடப்பெயர்ச்சியின் புள்ளிப் பெருக்கலுக்குச் சமமான ஸ்கேலர் அளவாகும்.")
           ],
           b("The total work done is «9» units.", "செய்யப்பட்ட மொத்த வேலை «9» அலகுகள்.")),

        # Example 6.10
        ex(10,
           [b("A particle is acted upon by the forces «3\\hat{i} - 2\\hat{j} + 2\\hat{k}» and «2\\hat{i} + \\hat{j} - \\hat{k}» and is displaced from the point «(1, 3, -1)» to the point «(4, -1, \\lambda)». If the work done by the forces is «16» units, find the value of «\\lambda».",
              "ஒரு துகள் «(1, 3, -1)» என்ற புள்ளியிலிருந்து «(4, -1, \\lambda)» என்ற புள்ளிக்கு «3\\hat{i} - 2\\hat{j} + 2\\hat{k}» மற்றும் «2\\hat{i} + \\hat{j} - \\hat{k}» என்ற விசைகளின் செயல்பாட்டினால் நகர்த்தப்படுகிறது. அவ்விசைகள் செய்த வேலை «16» அலகுகள் எனில், «\\lambda»-ன் மதிப்பைக் காண்க.")],
           [
               b("Compute the resultant force «\\vec{F}» and displacement «\\vec{d}», then solve «\\vec{F}\\cdot\\vec{d} = 16».",
                 "தொகுபயன் விசை «\\vec{F}» மற்றும் இடப்பெயர்ச்சி «\\vec{d}» கண்டு «\\vec{F}\\cdot\\vec{d} = 16»-ஐத் தீர்க்க.",
                 r"\begin{aligned} \vec{F} &= (3\hat{i}-2\hat{j}+2\hat{k}) + (2\hat{i}+\hat{j}-\hat{k}) = 5\hat{i} - \hat{j} + \hat{k} \\ \vec{d} &= (4\hat{i}-\hat{j}+\lambda\hat{k}) - (\hat{i}+3\hat{j}-\hat{k}) = 3\hat{i} - 4\hat{j} + (\lambda+1)\hat{k} \\ \vec{F}\cdot\vec{d} &= 15 + 4 + (\lambda + 1) = \lambda + 20 = 16 \implies \lambda = -4 \end{aligned}")
           ],
           [
               b("Check: with «\\lambda = -4», «\\vec{d} = 3\\hat{i} - 4\\hat{j} - 3\\hat{k}» and «5(3) + (-1)(-4) + 1(-3) = 15 + 4 - 3 = 16».",
                 "சரிபார்ப்பு: «\\lambda = -4» எனில் «15 + 4 - 3 = 16».")
           ],
           b("The value is", "மதிப்பு", r"\lambda = -4")),

        # Example 6.11
        ex(11,
           [b("Find the magnitude and the direction cosines of the torque about the point «(2, 0, -1)» of a force «2\\hat{i} + \\hat{j} - \\hat{k}», whose line of action passes through the origin.",
              "«2\\hat{i} + \\hat{j} - \\hat{k}» என்னும் விசை ஆதிப்புள்ளி வழியாகச் செயல்படுகிறது எனில், «(2, 0, -1)» என்ற புள்ளியைப் பொறுத்து அவ்விசையின் திருப்புவிசையின் எண்ணளவு மற்றும் திசைக் கொசைன்களைக் காண்க.")],
           [
               b("Let «A = (2, 0, -1)». The position vector from «A» to the origin «O» is «\\vec{r} = \\overrightarrow{AO} = -2\\hat{i} + \\hat{k}».",
                 "«A = (2, 0, -1)» எனில் «\\vec{r} = \\overrightarrow{AO} = -2\\hat{i} + \\hat{k}».",
                 r"\vec{t} = \vec{r} \times \vec{F} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ -2 & 0 & 1 \\ 2 & 1 & -1 \end{vmatrix} = -\hat{i} - 2\hat{k}"),
               b("Compute the magnitude «|\\vec{t}|» and divide components by «|\\vec{t}|» for direction cosines.",
                 "எண்மதிப்பு «|\\vec{t}|» மற்றும் திசைக் கொசைன்களைக் காண்க.",
                 r"|\vec{t}| = \sqrt{(-1)^2 + 0^2 + (-2)^2} = \sqrt{5},\qquad \text{Direction cosines: } -\dfrac{1}{\sqrt{5}},\; 0,\; -\dfrac{2}{\sqrt{5}}")
           ],
           [
               b("The lever arm vector «\\vec{r}» always points from the pivot «A» to a point on the line of action (here «O»); reversing it negates the torque.",
                 "ஆயப் புள்ளி «A»-லிருந்து விசைச் செயல் கோட்டின் புள்ளி «O»-க்குச் செல்லும் வெக்டர் «\\vec{r} = \\overrightarrow{AO}» ஆகும்.")
           ],
           b("Magnitude and direction cosines of the torque:", "திருப்புத்திறனின் எண்மதிப்பும் திசைக் கொசைன்களும்:",
             r"|\vec{t}| = \sqrt{5},\qquad \text{Direction cosines: } -\dfrac{1}{\sqrt{5}},\; 0,\; -\dfrac{2}{\sqrt{5}}"),
           figure=fig("ex6-11-textbook.svg",
                      "The position vector runs from A to the origin, where the force acts.", "விசை செயல்படும் ஆதிப்புள்ளிக்கு A-லிருந்து செல்லும் திசையன் நிலைத் திசையனாகும்.",
                      "Fig. 6.16. The position vector runs from A to the origin, where the force acts.", "படம் 6.16. விசை செயல்படும் ஆதிப்புள்ளிக்கு A-லிருந்து செல்லும் திசையன் நிலைத் திசையனாகும்.")),

        # Example 6.12
        ex(12,
           [b("If «\\vec a=-3\\hat i-\\hat j+5\\hat k», «\\vec b=\\hat i-2\\hat j+\\hat k», «\\vec{c} = 4\\hat{j} - 5\\hat{k}», find «\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})».",
              "«\\vec a=-3\\hat i-\\hat j+5\\hat k», «\\vec b=\\hat i-2\\hat j+\\hat k», «\\vec{c} = 4\\hat{j} - 5\\hat{k}», எனில், «\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})»-ஐக் காண்க.")],
           [
               b("Evaluate the scalar triple product as a «3 \\times 3» determinant.",
                 "திசையிலி முப்பெருக்கலை «3 \\times 3» அணிக்கோவையாக மதிப்பிடுக.",
                 r"\vec{a}\cdot(\vec{b}\times\vec{c}) = \begin{vmatrix} -3 & -1 & 5 \\ 1 & -2 & 1 \\ 0 & 4 & -5 \end{vmatrix} = -3(10-4) + (-5-0) + 5(4-0) = -18-5+20 = -3")
           ],
           [
               b("Note the zero «\\hat{i}»-component in «\\vec{c} = 0\\hat{i} + 4\\hat{j} - 5\\hat{k}».",
                 "«\\vec{c}»-இல் «\\hat{i}» கூறு பூச்சியம் என்பதைக் கவனிக்கவும்.")
           ],
           b("The scalar triple product is", "திசையிலி முப்பெருக்கலின் மதிப்பு", r"-3")),

        # Example 6.13
        ex(13,
           [b("Find the volume of the parallelepiped whose coterminus edges are given by the vectors «2\\hat{i} - 3\\hat{j} + 4\\hat{k}», «\\hat{i} + 2\\hat{j} - \\hat{k}» and «3\\hat{i} - \\hat{j} + 2\\hat{k}».",
              "«2\\hat{i} - 3\\hat{j} + 4\\hat{k}», «\\hat{i} + 2\\hat{j} - \\hat{k}» மற்றும் «3\\hat{i} - \\hat{j} + 2\\hat{k}» என்ற வெக்டர்களை ஒரு முனையில் சந்திக்கும் விளிம்புகளாகக் கொண்ட இணைகரத் திண்மத்தின் கனஅளவினைக் காண்க.")],
           [
               b("Compute the absolute value of the scalar triple product «|[\\vec{a}, \\vec{b}, \\vec{c}]|».",
                 "திசையிலி முப்பெருக்கலின் தனிமதிப்பு «|[\\vec{a}, \\vec{b}, \\vec{c}]|»-ஐக் காண்க.",
                 r"[\vec{a}, \vec{b}, \vec{c}] = \begin{vmatrix} 2 & -3 & 4 \\ 1 & 2 & -1 \\ 3 & -1 & 2 \end{vmatrix} = 2(4 - 1) + 3(2 + 3) + 4(-1 - 6) = 6 + 15 - 28 = -7"),
               b("Volume is non-negative: «V = |-7| = 7» cubic units.",
                 "கன அளவு எதிர்மமாக இருக்காது: «V = |-7| = 7» கன அலகுகள்.")
           ],
           [
               b("The negative determinant simply indicates the three vectors form a left-handed triad; taking the absolute value gives the geometric volume.",
                 "எதிர்ம அணிக்கோவை மதிப்பு இடக்கை அமைப்பைக் குறிக்கிறது; தனிமதிப்பு கன அளவைத் தரும்.")
           ],
           b("The volume of the parallelepiped is «7» cubic units.", "இணைகரத் திண்மத்தின் கன அளவு «7» கன அலகுகள்.")),

        # Example 6.14
        ex(14,
           [b("Show that the vectors «\\hat{i} + 2\\hat{j} - 3\\hat{k}», «2\\hat{i} - \\hat{j} + 2\\hat{k}» and «3\\hat{i} + \\hat{j} - \\hat{k}» are coplanar.",
              "«\\hat{i} + 2\\hat{j} - 3\\hat{k}», «2\\hat{i} - \\hat{j} + 2\\hat{k}» மற்றும் «3\\hat{i} + \\hat{j} - \\hat{k}» ஆகிய வெக்டர்கள் ஒரு தள வெக்டர்களாகும் என நிரூபிக்க.")],
           [
               b("Evaluate the scalar triple product determinant.",
                 "திசையிலி முப்பெருக்கல் அணிக்கோவையை மதிப்பிடுக.",
                 r"[\vec{a}, \vec{b}, \vec{c}] = \begin{vmatrix} 1 & 2 & -3 \\ 2 & -1 & 2 \\ 3 & 1 & -1 \end{vmatrix} = 1(1 - 2) - 2(-2 - 6) - 3(2 + 3) = -1 + 16 - 15 = 0")
           ],
           [
               b("Notice «\\vec{c} = \\vec{a} + \\vec{b}», which directly explains why the determinant vanishes and the three vectors lie in one plane.",
                 "«\\vec{c} = \\vec{a} + \\vec{b}» என்பதால் இவை மூன்றும் ஒரே தளத்தில் அமைகின்றன.")
           ],
           b("Since «[\\vec{a}, \\vec{b}, \\vec{c}] = 0», the vectors are coplanar.",
             "«[\\vec{a}, \\vec{b}, \\vec{c}] = 0» என்பதால் வெக்டர்கள் ஒரு தள வெக்டர்களாகும்.")),

        # Example 6.15
        ex(15,
           [b("If «2\\hat{i} - \\hat{j} + 3\\hat{k}», «3\\hat{i} + 2\\hat{j} + \\hat{k}», «\\hat{i} + m\\hat{j} + 4\\hat{k}» are coplanar, find the value of «m».",
              "«2\\hat{i} - \\hat{j} + 3\\hat{k}», «3\\hat{i} + 2\\hat{j} + \\hat{k}», «\\hat{i} + m\\hat{j} + 4\\hat{k}» என்ற வெக்டர்கள் ஒரு தள வெக்டர்கள் எனில், «m»-ன் மதிப்புக் காண்க.")],
           [
               b("Set the scalar triple product determinant to zero and solve for «m».",
                 "திசையிலி முப்பெருக்கல் அணிக்கோவையைப் பூச்சியத்திற்குச் சமப்படுத்தி «m» காண்க.",
                 r"\begin{vmatrix} 2 & -1 & 3 \\ 3 & 2 & 1 \\ 1 & m & 4 \end{vmatrix} = 2(8 - m) + 1(12 - 1) + 3(3m - 2) = 0"),
               b("Simplify the linear equation in «m».",
                 "«m»-இல் உள்ள நேரியல் சமன்பாட்டைத் தீர்க்க.",
                 r"16 - 2m + 11 + 9m - 6 = 0 \implies 7m + 21 = 0 \implies m = -3")
           ],
           [
               b("Substituting «m=-3» gives the determinant «2(11)+11+3(-11)=0», as required for coplanarity.",
                 "«m=-3» எனப் பிரதியிட அணிக்கோவையின் மதிப்பு «2(11)+11+3(-11)=0». எனவே வெக்டர்கள் ஒரே தளத்தில் அமைகின்றன.")
           ],
           b("The value is", "மதிப்பு", r"m = -3")),

        # Example 6.16
        ex(16,
           [b("Show that the four points «(6, -7, 0)», «(16, -19, -4)», «(0, 3, -6)», «(2, -5, 10)» lie on a same plane.",
              "«(6, -7, 0)», «(16, -19, -4)», «(0, 3, -6)», «(2, -5, 10)» என்ற நான்கு புள்ளிகளும் ஒரே தளத்தில் அமையும் என நிறுவுக.")],
           [
               b("Form three edge vectors from «A(6, -7, 0)» to «B, C, D».",
                 "«A(6, -7, 0)»-லிருந்து «B, C, D»-க்கு மூன்று வெக்டர்களை உருவாக்குக.",
                 r"\overrightarrow{AB} = 10\hat{i} - 12\hat{j} - 4\hat{k},\quad \overrightarrow{AC} = -6\hat{i} + 10\hat{j} - 6\hat{k},\quad \overrightarrow{AD} = -4\hat{i} + 2\hat{j} + 10\hat{k}"),
               b("Compute «[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}]».",
                 "«[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}]»-ஐக் கணக்கிடுக.",
                 r"\begin{vmatrix} 10 & -12 & -4 \\ -6 & 10 & -6 \\ -4 & 2 & 10 \end{vmatrix} = 10(100 + 12) + 12(-60 - 24) - 4(-12 + 40) = 1120 - 1008 - 112 = 0")
           ],
           [
               b("Since the three coterminus edge vectors have zero scalar triple product, all four points are coplanar.",
                 "மூன்று வெக்டர்களின் திசையிலி முப்பெருக்கல் பூச்சியம் என்பதால் நான்கு புள்ளிகளும் ஒரே தளத்தில் உள்ளன.")
           ],
           b("Since «[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}] = 0», the four points are coplanar.",
             "«[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}] = 0» என்பதால் நான்கு புள்ளிகளும் ஒரே தளத்தில் அமையும்.")),

        # Example 6.17
        ex(17,
           [b("If the vectors «\\vec{a}, \\vec{b}, \\vec{c}» are coplanar, then prove that the vectors «\\vec{a}+\\vec{b}, \\vec{b}+\\vec{c}, \\vec{c}+\\vec{a}» are also coplanar.",
              "«\\vec{a}, \\vec{b}, \\vec{c}» என்ற வெக்டர்கள் ஒரு தள வெக்டர்கள் எனில், «\\vec{a}+\\vec{b}, \\vec{b}+\\vec{c}, \\vec{c}+\\vec{a}» என்ற வெக்டர்களும் ஒரு தள வெக்டர்களாகும் என நிறுவுக.")],
           [
               b("Expand «[\\vec{a}+\\vec{b}, \\vec{b}+\\vec{c}, \\vec{c}+\\vec{a}]» using linearity and cyclic properties of the scalar triple product.",
                 "திசையிலி முப்பெருக்கலின் பண்புகளைப் பயன்படுத்தி «[\\vec{a}+\\vec{b}, \\vec{b}+\\vec{c}, \\vec{c}+\\vec{a}]»-ஐ விரிக்க.",
                 r"\begin{aligned} [\vec{a}+\vec{b}, \vec{b}+\vec{c}, \vec{c}+\vec{a}] &= (\vec{a}+\vec{b}) \cdot \bigl((\vec{b}+\vec{c}) \times (\vec{c}+\vec{a})\bigr) \\ &= (\vec{a}+\vec{b}) \cdot (\vec{b}\times\vec{c} + \vec{b}\times\vec{a} + \vec{c}\times\vec{a}) \\ &= [\vec{a}, \vec{b}, \vec{c}] + [\vec{b}, \vec{c}, \vec{a}] = 2[\vec{a}, \vec{b}, \vec{c}] = 0 \end{aligned}")
           ],
           [
               b("Any scalar triple product with a repeated vector (such as «[\\vec{a},\\vec{b},\\vec{a}]») vanishes automatically.",
                 "ஒரே வெக்டர் இருமுறை வரும் திசையிலி முப்பெருக்கல் மதிப்பு பூச்சியமாகும்.")
           ],
           b("Proved: «[\\vec{a}+\\vec{b}, \\vec{b}+\\vec{c}, \\vec{c}+\\vec{a}] = 2[\\vec{a}, \\vec{b}, \\vec{c}] = 0».",
             "நிரூபிக்கப்பட்டது: «[\\vec{a}+\\vec{b}, \\vec{b}+\\vec{c}, \\vec{c}+\\vec{a}] = 2[\\vec{a}, \\vec{b}, \\vec{c}] = 0».")),

        # Example 6.18
        ex(18,
           [b("If «\\vec{a}, \\vec{b}, \\vec{c}» are three vectors, prove that «[\\vec{a}+\\vec{c}, \\vec{a}+\\vec{b}, \\vec{a}+\\vec{b}+\\vec{c}] = [\\vec{a}, \\vec{b}, \\vec{c}]».",
              "«\\vec{a}, \\vec{b}, \\vec{c}» என்பன மூன்று வெக்டர்கள் எனில் «[\\vec{a}+\\vec{c}, \\vec{a}+\\vec{b}, \\vec{a}+\\vec{b}+\\vec{c}] = [\\vec{a}, \\vec{b}, \\vec{c}]» என நிரூபிக்க.")],
           [
               b("Express the scalar triple product via its coefficient determinant or expand by multilinearity, noting «(\\vec{a}+\\vec{b}) \\times (\\vec{a}+\\vec{b}+\\vec{c}) = (\\vec{a}+\\vec{b}) \\times \\vec{c}».",
                 "«(\\vec{a}+\\vec{b}) \\times (\\vec{a}+\\vec{b}+\\vec{c}) = (\\vec{a}+\\vec{b}) \\times \\vec{c}» என்பதைப் பயன்படுத்தி விரிக்க.",
                 r"\begin{aligned} [\vec{a}+\vec{c}, \vec{a}+\vec{b}, \vec{a}+\vec{b}+\vec{c}] &= (\vec{a}+\vec{c}) \cdot \bigl((\vec{a}+\vec{b}) \times \vec{c}\bigr) \\ &= (\vec{a}+\vec{c}) \cdot (\vec{a}\times\vec{c} + \vec{b}\times\vec{c}) \\ &= \vec{a}\cdot(\vec{b}\times\vec{c}) + 0 = [\vec{a}, \vec{b}, \vec{c}] \end{aligned}")
           ],
           [
               b("Every term containing «\\vec{a}\\cdot(\\vec{a}\\times\\vec{c})» or «\\vec{c}\\cdot(\\vec{b}\\times\\vec{c})» is zero because two factors coincide.",
                 "இரு வெக்டர்கள் சமமாக உள்ள அனைத்து உறுப்புகளும் பூச்சியமாகும்.")
           ],
           b("Proved: «[\\vec{a}+\\vec{c}, \\vec{a}+\\vec{b}, \\vec{a}+\\vec{b}+\\vec{c}] = [\\vec{a}, \\vec{b}, \\vec{c}]».",
             "நிரூபிக்கப்பட்டது: «[\\vec{a}+\\vec{c}, \\vec{a}+\\vec{b}, \\vec{a}+\\vec{b}+\\vec{c}] = [\\vec{a}, \\vec{b}, \\vec{c}]».")),

        # Example 6.19
        ex(19,
           [b("Prove that «[\\vec{a}\\times\\vec{b},\\; \\vec{b}\\times\\vec{c},\\; \\vec{c}\\times\\vec{a}] = [\\vec{a}, \\vec{b}, \\vec{c}]^2».",
              "«[\\vec{a}\\times\\vec{b},\\; \\vec{b}\\times\\vec{c},\\; \\vec{c}\\times\\vec{a}] = [\\vec{a}, \\vec{b}, \\vec{c}]^2» என நிறுவுக.")],
           [
               b("Let «\\vec{d} = \\vec{b}\\times\\vec{c}» and apply the vector triple product identity «\\vec{d}\\times(\\vec{c}\\times\\vec{a}) = (\\vec{d}\\cdot\\vec{a})\\vec{c} - (\\vec{d}\\cdot\\vec{c})\\vec{a}».",
                 "«\\vec{d} = \\vec{b}\\times\\vec{c}» என்க; வெக்டர் முப்பெருக்கல் விதியைப் பயன்படுத்துக.",
                 r"\begin{aligned} (\vec{b}\times\vec{c}) \times (\vec{c}\times\vec{a}) &= \bigl((\vec{b}\times\vec{c})\cdot\vec{a}\bigr)\vec{c} - \bigl((\vec{b}\times\vec{c})\cdot\vec{c}\bigr)\vec{a} = [\vec{a}, \vec{b}, \vec{c}]\vec{c} \\ (\vec{a}\times\vec{b}) \cdot \bigl((\vec{b}\times\vec{c}) \times (\vec{c}\times\vec{a})\bigr) &= \bigl((\vec{a}\times\vec{b})\cdot\vec{c}\bigr)[\vec{a}, \vec{b}, \vec{c}] = [\vec{a}, \vec{b}, \vec{c}]^2 \end{aligned}")
           ],
           [
               b("Since «(\\vec{b}\\times\\vec{c})\\cdot\\vec{c} = 0», the second term drops out immediately.",
                 "«(\\vec{b}\\times\\vec{c})\\cdot\\vec{c} = 0» என்பதால் இரண்டாவது உறுப்பு நீங்குகிறது.")
           ],
           b("Proved: «[\\vec{a}\\times\\vec{b},\\; \\vec{b}\\times\\vec{c},\\; \\vec{c}\\times\\vec{a}] = [\\vec{a}, \\vec{b}, \\vec{c}]^2».",
             "நிரூபிக்கப்பட்டது: «[\\vec{a}\\times\\vec{b},\\; \\vec{b}\\times\\vec{c},\\; \\vec{c}\\times\\vec{a}] = [\\vec{a}, \\vec{b}, \\vec{c}]^2».")),

        # Example 6.20
        ex(20,
           [b("Prove that «(\\vec{a}\\cdot(\\vec{b}\\times\\vec{c}))\\vec{a} = (\\vec{a}\\times\\vec{b})\\times(\\vec{a}\\times\\vec{c})».",
              "«(\\vec{a}\\cdot(\\vec{b}\\times\\vec{c}))\\vec{a} = (\\vec{a}\\times\\vec{b})\\times(\\vec{a}\\times\\vec{c})» என நிறுவுக.")],
           [
               b("Set «\\vec{d} = \\vec{a}\\times\\vec{b}» and expand «\\vec{d}\\times(\\vec{a}\\times\\vec{c})» using the vector triple product.",
                 "«\\vec{d} = \\vec{a}\\times\\vec{b}» எனக் கொண்டு வெக்டர் முப்பெருக்கல் விதியைப் பயன்படுத்துக.",
                 r"\begin{aligned} (\vec{a}\times\vec{b})\times(\vec{a}\times\vec{c}) &= \vec{d}\times(\vec{a}\times\vec{c}) = (\vec{d}\cdot\vec{c})\vec{a} - (\vec{d}\cdot\vec{a})\vec{c} \\ &= \bigl((\vec{a}\times\vec{b})\cdot\vec{c}\bigr)\vec{a} - \bigl((\vec{a}\times\vec{b})\cdot\vec{a}\bigr)\vec{c} \\ &= \bigl(\vec{a}\cdot(\vec{b}\times\vec{c})\bigr)\vec{a} - 0 \end{aligned}")
           ],
           [
               b("Since «\\vec{a}\\times\\vec{b}» is perpendicular to «\\vec{a}», «(\\vec{a}\\times\\vec{b})\\cdot\\vec{a} = 0».",
                 "«\\vec{a}\\times\\vec{b}» என்பது «\\vec{a}»-க்குச் செங்குத்து என்பதால் «(\\vec{a}\\times\\vec{b})\\cdot\\vec{a} = 0».")
           ],
           b("Proved: «(\\vec{a}\\cdot(\\vec{b}\\times\\vec{c}))\\vec{a} = (\\vec{a}\\times\\vec{b})\\times(\\vec{a}\\times\\vec{c})».",
             "நிரூபிக்கப்பட்டது: «(\\vec{a}\\cdot(\\vec{b}\\times\\vec{c}))\\vec{a} = (\\vec{a}\\times\\vec{b})\\times(\\vec{a}\\times\\vec{c})».")),

        # Example 6.21
        ex(21,
           [b("For any four vectors «\\vec{a}, \\vec{b}, \\vec{c}, \\vec{d}», we have «(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = [\\vec{a},\\vec{b},\\vec{d}]\\vec{c} - [\\vec{a},\\vec{b},\\vec{c}]\\vec{d} = [\\vec{a},\\vec{c},\\vec{d}]\\vec{b} - [\\vec{b},\\vec{c},\\vec{d}]\\vec{a}».",
              "«\\vec{a}, \\vec{b}, \\vec{c}, \\vec{d}» என்பன ஏதேனும் நான்கு வெக்டர்கள் எனில், «(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = [\\vec{a},\\vec{b},\\vec{d}]\\vec{c} - [\\vec{a},\\vec{b},\\vec{c}]\\vec{d} = [\\vec{a},\\vec{c},\\vec{d}]\\vec{b} - [\\vec{b},\\vec{c},\\vec{d}]\\vec{a}».")],
           [
               b("First let «\\vec{p} = \\vec{a}\\times\\vec{b}» and expand «\\vec{p}\\times(\\vec{c}\\times\\vec{d})»:",
                 "முதலில் «\\vec{p} = \\vec{a}\\times\\vec{b}» எனக் கொண்டு «\\vec{p}\\times(\\vec{c}\\times\\vec{d})»-ஐ விரிக்க:",
                 r"(\vec{a}\times\vec{b})\times(\vec{c}\times\vec{d}) = (\vec{p}\cdot\vec{d})\vec{c} - (\vec{p}\cdot\vec{c})\vec{d} = [\vec{a},\vec{b},\vec{d}]\vec{c} - [\vec{a},\vec{b},\vec{c}]\vec{d}"),
               b("Next let «\\vec{q} = \\vec{c}\\times\\vec{d}» and expand «(\\vec{a}\\times\\vec{b})\\times\\vec{q}»:",
                 "அடுத்து «\\vec{q} = \\vec{c}\\times\\vec{d}» எனக் கொண்டு «(\\vec{a}\\times\\vec{b})\\times\\vec{q}»-ஐ விரிக்க:",
                 r"(\vec{a}\times\vec{b})\times\vec{q} = (\vec{a}\cdot\vec{q})\vec{b} - (\vec{b}\cdot\vec{q})\vec{a} = [\vec{a},\vec{c},\vec{d}]\vec{b} - [\vec{b},\vec{c},\vec{d}]\vec{a}")
           ],
           [
               b("For distinct planes through the origin, the cross product of their normals gives the direction of their intersection. For parallel normals this cross product is zero, and both algebraic expansions still hold.",
                 "ஆதிப்புள்ளி வழியே செல்லும் வெவ்வேறு இரு தளங்களின் செங்குத்து வெக்டர்களின் குறுக்குப் பெருக்கல் அவற்றின் வெட்டுக்கோட்டுத் திசையைத் தரும். செங்குத்து வெக்டர்கள் இணையாக இருந்தால் குறுக்குப் பெருக்கல் பூச்சியம். அப்போதும் இரு விரிவுகளும் பொருந்தும்.")
           ],
           b("Proved both expansions of «(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d})».",
             "நிரூபிக்கப்பட்டது: «(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d})»-ன் இரு விரிவுகளும் சமம்.")),

        # Example 6.22
        ex(22,
           [b("If «\\vec{a} = -2\\hat{i} + 3\\hat{j} - 2\\hat{k}», «\\vec{b} = 3\\hat{i} - \\hat{j} + 3\\hat{k}», «\\vec{c} = 2\\hat{i} - 5\\hat{j} + \\hat{k}», find «(\\vec{a}\\times\\vec{b})\\times\\vec{c}» and «\\vec{a}\\times(\\vec{b}\\times\\vec{c})». State whether they are equal.",
              "«\\vec{a} = -2\\hat{i} + 3\\hat{j} - 2\\hat{k}», «\\vec{b} = 3\\hat{i} - \\hat{j} + 3\\hat{k}», «\\vec{c} = 2\\hat{i} - 5\\hat{j} + \\hat{k}» எனில், «(\\vec{a}\\times\\vec{b})\\times\\vec{c}» மற்றும் «\\vec{a}\\times(\\vec{b}\\times\\vec{c})» ஆகியவற்றைக் காண்க. மேலும், அவை சமமாகுமா எனக் காண்க.")],
           [
               b("Compute «(\\vec{a}\\times\\vec{b})\\times\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}».",
                 "«(\\vec{a}\\times\\vec{b})\\times\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}»-ஐக் கணக்கிடுக.",
                 r"\begin{aligned} \vec{a}\cdot\vec{c} &= -4 - 15 - 2 = -21,\qquad \vec{b}\cdot\vec{c} = 6 + 5 + 3 = 14 \\ (\vec{a}\times\vec{b})\times\vec{c} &= -21(3\hat{i}-\hat{j}+3\hat{k}) - 14(-2\hat{i}+3\hat{j}-2\hat{k}) = -35\hat{i} - 21\hat{j} - 35\hat{k} \end{aligned}"),
               b("Compute «\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}».",
                 "«\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}»-ஐக் கணக்கிடுக.",
                 r"\begin{aligned} \vec{a}\cdot\vec{b} &= -6 - 3 - 6 = -15 \\ \vec{a}\times(\vec{b}\times\vec{c}) &= -21(3\hat{i}-\hat{j}+3\hat{k}) - (-15)(2\hat{i}-5\hat{j}+\hat{k}) = -33\hat{i} - 54\hat{j} - 48\hat{k} \end{aligned}")
           ],
           [
               b("Vector cross product is not associative, so «(\\vec{a}\\times\\vec{b})\\times\\vec{c} \\neq \\vec{a}\\times(\\vec{b}\\times\\vec{c})» in general.",
                 "வெக்டர் குறுக்குப் பெருக்கல் சேர்ப்புப் பண்பை நிறைவு செய்யாது; எனவே இவை இரண்டும் சமமல்ல.")
           ],
           b("They are not equal:", "இவை இரண்டும் சமமல்ல:",
             r"(\vec{a}\times\vec{b})\times\vec{c} = -35\hat{i}-21\hat{j}-35\hat{k},\qquad \vec{a}\times(\vec{b}\times\vec{c}) = -33\hat{i}-54\hat{j}-48\hat{k}")),

        # Example 6.23
        ex(23,
           [b("If «\\vec{a} = \\hat{i} - \\hat{j}», «\\vec{b} = \\hat{i} - \\hat{j} - 4\\hat{k}», «\\vec{c} = 3\\hat{j} - \\hat{k}» and «\\vec{d} = 2\\hat{i} + 5\\hat{j} + \\hat{k}», verify that (i) «(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = [\\vec{a},\\vec{b},\\vec{d}]\\vec{c} - [\\vec{a},\\vec{b},\\vec{c}]\\vec{d}» and (ii) «(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = [\\vec{a},\\vec{c},\\vec{d}]\\vec{b} - [\\vec{b},\\vec{c},\\vec{d}]\\vec{a}».",
              "«\\vec{a} = \\hat{i} - \\hat{j}», «\\vec{b} = \\hat{i} - \\hat{j} - 4\\hat{k}», «\\vec{c} = 3\\hat{j} - \\hat{k}» மற்றும் «\\vec{d} = 2\\hat{i} + 5\\hat{j} + \\hat{k}» எனில் (i) «(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = [\\vec{a},\\vec{b},\\vec{d}]\\vec{c} - [\\vec{a},\\vec{b},\\vec{c}]\\vec{d}» (ii) «(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = [\\vec{a},\\vec{c},\\vec{d}]\\vec{b} - [\\vec{b},\\vec{c},\\vec{d}]\\vec{a}».")],
           [
               b("First compute «\\vec{a}\\times\\vec{b}», «\\vec{c}\\times\\vec{d}», and their cross product (LHS).",
                 "முதலில் «\\vec{a}\\times\\vec{b}», «\\vec{c}\\times\\vec{d}» மற்றும் அவற்றின் குறுக்குப் பெருக்கலைக் (LHS) காண்க.",
                 r"\begin{aligned} \vec{a}\times\vec{b} &= 4\hat{i} + 4\hat{j},\qquad \vec{c}\times\vec{d} = 8\hat{i} - 2\hat{j} - 6\hat{k} \\ (\vec{a}\times\vec{b})\times(\vec{c}\times\vec{d}) &= -24\hat{i} + 24\hat{j} - 40\hat{k} \end{aligned}"),
               b("Now evaluate both right-hand sides:",
                 "இரு வலப்புறக் கோவைகளையும் மதிப்பிடுக:",
                 r"\begin{aligned} \text{(i) } [\vec{a},\vec{b},\vec{d}] &= 28,\; [\vec{a},\vec{b},\vec{c}] = 12 \implies 28\vec{c} - 12\vec{d} = -24\hat{i} + 24\hat{j} - 40\hat{k} \\ \text{(ii) } [\vec{a},\vec{c},\vec{d}] &= 10,\; [\vec{b},\vec{c},\vec{d}] = 34 \implies 10\vec{b} - 34\vec{a} = -24\hat{i} + 24\hat{j} - 40\hat{k} \end{aligned}")
           ],
           [
               b("All three expressions equal «-24\\hat{i} + 24\\hat{j} - 40\\hat{k}», verifying both identities.",
                 "மூன்று கோவைகளும் «-24\\hat{i} + 24\\hat{j} - 40\\hat{k}»-க்குச் சமமாக உள்ளன.")
           ],
           b("Verified: all three expressions equal", "சரிபார்க்கப்பட்டது: மூன்று கோவைகளின் மதிப்பும்",
             r"-24\hat{i} + 24\hat{j} - 40\hat{k}")),

        # Example 6.24
        ex(24,
           [b("A straight line passes through the point «(1, 2, -3)» and is parallel to «4\\hat{i} + 5\\hat{j} - 7\\hat{k}». Find (i) vector equation in parametric form (ii) vector equation in non-parametric form (iii) Cartesian equations of the straight line.",
              "ஒரு நேர்க்கோடு «(1, 2, -3)» என்ற புள்ளி வழியாகச் செல்கிறது மற்றும் «4\\hat{i} + 5\\hat{j} - 7\\hat{k}» என்ற வெக்டருக்கு இணையாக உள்ளது எனில், அக்கோட்டின் (i) துணை அலகு வெக்டர் சமன்பாடு (ii) துணை அலகு அல்லாத வெக்டர் சமன்பாடு (iii) கார்டீசியன் சமன்பாடுகளைக் காண்க.")],
           [
               b("Set «\\vec{a} = \\hat{i} + 2\\hat{j} - 3\\hat{k}» and «\\vec{b} = 4\\hat{i} + 5\\hat{j} - 7\\hat{k}».",
                 "«\\vec{a} = \\hat{i} + 2\\hat{j} - 3\\hat{k}», «\\vec{b} = 4\\hat{i} + 5\\hat{j} - 7\\hat{k}» என்க.",
                 r"\begin{aligned} \text{(i) } & \vec{r} = (\hat{i}+2\hat{j}-3\hat{k}) + t(4\hat{i}+5\hat{j}-7\hat{k}),\quad t \in \mathbb{R} \\ \text{(ii) } & \bigl(\vec{r} - (\hat{i}+2\hat{j}-3\hat{k})\bigr) \times (4\hat{i}+5\hat{j}-7\hat{k}) = \vec{0} \\ \text{(iii) } & \dfrac{x - 1}{4} = \dfrac{y - 2}{5} = \dfrac{z + 3}{-7} \end{aligned}")
           ],
           [
               b("Equating «\\hat{i}, \\hat{j}, \\hat{k}» components of «\\vec{r} = x\\hat{i}+y\\hat{j}+z\\hat{k}» in (i) and eliminating «t» directly gives (iii).",
                 "(i)-இல் கூறுகளைச் சமப்படுத்தி «t»-ஐ நீக்கினால் (iii) கிடைக்கும்.")
           ],
           b("Parametric, non-parametric, and Cartesian forms:", "துணையலகு, துணையலகு அல்லாத மற்றும் கார்ட்டீசியன் வடிவங்கள்:",
             r"\text{(i) } \vec{r} = \vec{a} + t\vec{b},\; t\in\mathbb{R};\quad \text{(ii) } (\vec{r}-\vec{a})\times\vec{b}=\vec{0};\quad \text{(iii) } \dfrac{x-1}{4}=\dfrac{y-2}{5}=\dfrac{z+3}{-7}")),

        # Example 6.25
        ex(25,
           [b("The vector equation in parametric form of a line is «\\vec{r} = (3\\hat{i} - 2\\hat{j} + 6\\hat{k}) + t(2\\hat{i} - \\hat{j} + 3\\hat{k})». Find (i) the direction cosines of the straight line (ii) vector equation in non-parametric form of the line (iii) Cartesian equations of the line.",
              "ஒரு நேர்க்கோட்டின் துணை அலகு வெக்டர் சமன்பாடு «\\vec{r} = (3\\hat{i} - 2\\hat{j} + 6\\hat{k}) + t(2\\hat{i} - \\hat{j} + 3\\hat{k})» எனில், அக்கோட்டின் (i) திசைக்கொசைன்கள் (ii) துணை அலகு அல்லாத வெக்டர் சமன்பாடு (iii) கார்டீசியன் சமன்பாடுகள் ஆகியவற்றைக் காண்க.")],
           [
               b("Read «\\vec{a} = 3\\hat{i} - 2\\hat{j} + 6\\hat{k}» and direction vector «\\vec{b} = 2\\hat{i} - \\hat{j} + 3\\hat{k}» with «|\\vec{b}| = \\sqrt{4+1+9} = \\sqrt{14}».",
                 "«\\vec{a} = 3\\hat{i} - 2\\hat{j} + 6\\hat{k}», «\\vec{b} = 2\\hat{i} - \\hat{j} + 3\\hat{k}», «|\\vec{b}| = \\sqrt{14}».",
                 r"\begin{aligned} \text{(i) Direction cosines: } & \dfrac{2}{\sqrt{14}},\; \dfrac{-1}{\sqrt{14}},\; \dfrac{3}{\sqrt{14}} \\ \text{(ii) Non-parametric: } & \bigl(\vec{r} - (3\hat{i}-2\hat{j}+6\hat{k})\bigr) \times (2\hat{i}-\hat{j}+3\hat{k}) = \vec{0} \\ \text{(iii) Cartesian: } & \dfrac{x - 3}{2} = \dfrac{y + 2}{-1} = \dfrac{z - 6}{3} \end{aligned}")
           ],
           [
               b("The direction cosines are simply the components of the unit direction vector «\\hat{b} = \\vec{b}/|\\vec{b}|».",
                 "திசைக் கொசைன்கள் என்பன அலகு திசை வெக்டர் «\\vec{b}/|\\vec{b}|»-ன் கூறுகளாகும்.")
           ],
           b("(i) «\\dfrac{2}{\\sqrt{14}}, \\dfrac{-1}{\\sqrt{14}}, \\dfrac{3}{\\sqrt{14}}»; (ii) «(\\vec{r}-\\vec{a})\\times\\vec{b}=\\vec{0}»; (iii) «\\dfrac{x-3}{2}=\\dfrac{y+2}{-1}=\\dfrac{z-6}{3}».",
             "(i) «\\dfrac{2}{\\sqrt{14}}, \\dfrac{-1}{\\sqrt{14}}, \\dfrac{3}{\\sqrt{14}}»; (ii) «(\\vec{r}-\\vec{a})\\times\\vec{b}=\\vec{0}»; (iii) «\\dfrac{x-3}{2}=\\dfrac{y+2}{-1}=\\dfrac{z-6}{3}».")),

        # Example 6.26
        ex(26,
           [b("Find the vector equation in parametric form and Cartesian equations of the line passing through «(-4, 2, -3)» and parallel to the line «\\dfrac{-x - 2}{4} = \\dfrac{y + 3}{-2} = \\dfrac{2z - 6}{3}».",
              "«(-4, 2, -3)» என்ற புள்ளி வழிச் செல்வதும் «\\dfrac{-x - 2}{4} = \\dfrac{y + 3}{-2} = \\dfrac{2z - 6}{3}» என்ற கோட்டிற்கு இணையானதுமான கோட்டின் துணை அலகு வடிவ வெக்டர் சமன்பாடு மற்றும் கார்டீசியன் சமன்பாடுகளைக் காண்க.")],
           [
               b("Rewrite the given line in standard symmetric form with unit coefficients on «x, y, z»:",
                 "கொடுக்கப்பட்ட கோட்டைத் திட்ட சமச்சீர் வடிவத்திற்கு மாற்றுக:",
                 r"\dfrac{x + 2}{-4} = \dfrac{y + 3}{-2} = \dfrac{z - 3}{3/2} \implies \vec{b}_{\text{given}} = -4\hat{i} - 2\hat{j} + \dfrac{3}{2}\hat{k} = -\dfrac{1}{2}(8\hat{i} + 4\hat{j} - 3\hat{k})"),
               b("Use the integer-component parallel vector «8\\hat{i} + 4\\hat{j} - 3\\hat{k}» and point «(-4, 2, -3)».",
                 "முழு எண் கூறுகள் கொண்ட இணை வெக்டர் «8\\hat{i} + 4\\hat{j} - 3\\hat{k}» மற்றும் புள்ளி «(-4, 2, -3)»-ஐப் பயன்படுத்துக.",
                 r"\vec{r} = (-4\hat{i} + 2\hat{j} - 3\hat{k}) + t(8\hat{i} + 4\hat{j} - 3\hat{k}),\quad t\in\mathbb{R};\qquad \dfrac{x + 4}{8} = \dfrac{y - 2}{4} = \dfrac{z + 3}{-3}")
           ],
           [
               b("Always make the coefficients of «x, y, z» equal to «+1» before reading direction ratios from symmetric Cartesian equations.",
                 "திசை விகிதங்களை எடுப்பதற்கு முன் «x, y, z» கெழுக்கள் «+1» ஆக உள்ளதா என உறுதி செய்ய வேண்டும்.")
           ],
           b("Parametric vector and Cartesian equations:", "துணையலகு வெக்டர் மற்றும் கார்ட்டீசியன் சமன்பாடுகள்:",
             r"\vec{r} = (-4\hat{i}+2\hat{j}-3\hat{k}) + t(8\hat{i}+4\hat{j}-3\hat{k}),\qquad \dfrac{x+4}{8} = \dfrac{y-2}{4} = \dfrac{z+3}{-3}")),

        # Example 6.27
        ex(27,
           [b("Find the vector equation in parametric form and Cartesian equations of a straight line passing through the points «(-5, 7, -4)» and «(13, -5, 2)». Find the point where the straight line crosses the «xy»-plane.",
              "«(-5, 7, -4)» மற்றும் «(13, -5, 2)» என்ற புள்ளிகள் வழியாகச் செல்லும் நேர்க்கோட்டின் துணை அலகு வெக்டர் சமன்பாடு மற்றும் கார்டீசியன் சமன்பாடுகளைக் காண்க. மேலும், இந்த நேர்க்கோடு «xy»-தளத்தை வெட்டும் புள்ளியைக் காண்க.")],
           [
               b("Find the direction ratios «(13-(-5), -5-7, 2-(-4)) = (18, -12, 6) \\propto (3, -2, 1)».",
                 "திசை விகிதங்கள் «(18, -12, 6) \\propto (3, -2, 1)».",
                 r"\vec{r} = (-5\hat{i} + 7\hat{j} - 4\hat{k}) + t(3\hat{i} - 2\hat{j} + \hat{k}),\quad t \in \mathbb{R};\qquad \dfrac{x + 5}{3} = \dfrac{y - 7}{-2} = \dfrac{z + 4}{1}"),
               b("Set «z = 0» in «(3t - 5, -2t + 7, t - 4)» to find where it crosses the «xy»-plane.",
                 "«xy»-தளத்தில் «z = 0» என்பதால் «t - 4 = 0 \\implies t = 4».",
                 r"t - 4 = 0 \implies t = 4 \implies (3(4)-5,\; -2(4)+7,\; 0) = (7, -1, 0)")
           ],
           [
               b("The «xy»-plane is characterized by «z = 0»; substituting «t = 4» into the parametric point gives «(7, -1, 0)».",
                 "«xy»-தளத்தில் «z = 0» ஆகும்; «t = 4» எனப் பிரதியிட வெட்டும் புள்ளி «(7, -1, 0)» கிடைக்கிறது.")
           ],
           b("Equations and «xy»-plane crossing point:", "சமன்பாடுகளும் «xy»-தள வெட்டுப்புள்ளியும்:",
             r"\vec{r} = (-5\hat{i}+7\hat{j}-4\hat{k})+t(3\hat{i}-2\hat{j}+\hat{k}),\quad \dfrac{x+5}{3}=\dfrac{y-7}{-2}=\dfrac{z+4}{1},\quad (7,-1,0)")),

        # Example 6.28
        ex(28,
           [b("Find the angle made by the straight line «\\dfrac{x + 3}{2} = \\dfrac{y - 1}{2} = -z» with the coordinate axes.",
              "«\\dfrac{x + 3}{2} = \\dfrac{y - 1}{2} = -z» என்ற நேர்க்கோடு ஆய அச்சுகளுடன் ஏற்படுத்தும் கோணங்களைக் காண்க.")],
           [
               b("Write «-z = \\dfrac{z - 0}{-1}», so a direction vector is «\\vec{b} = 2\\hat{i} + 2\\hat{j} - \\hat{k}» with «|\\vec{b}| = \\sqrt{4+4+1} = 3».",
                 "«-z = \\dfrac{z}{-1}» என்பதால் திசை வெக்டர் «\\vec{b} = 2\\hat{i} + 2\\hat{j} - \\hat{k}», «|\\vec{b}| = 3».",
                 r"\cos\alpha = \dfrac{2}{3},\quad \cos\beta = \dfrac{2}{3},\quad \cos\gamma = -\dfrac{1}{3}"),
               b("Take inverse cosines to get the angles with the «x, y, z»-axes.",
                 "நேர்மாறு கொசைன் எடுத்து ஆய அச்சுகளுடனான கோணங்களைக் காண்க.",
                 r"\alpha = \cos^{-1}\!\left(\dfrac{2}{3}\right),\quad \beta = \cos^{-1}\!\left(\dfrac{2}{3}\right),\quad \gamma = \cos^{-1}\!\left(-\dfrac{1}{3}\right)")
           ],
           [
               b("Check the direction cosine identity: «\\left(\\frac{2}{3}\\right)^2 + \\left(\\frac{2}{3}\\right)^2 + \\left(-\\frac{1}{3}\\right)^2 = \\frac{4+4+1}{9} = 1».",
                 "சரிபார்ப்பு: «\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1».")
           ],
           b("The angles are", "கோணங்கள்",
             r"\alpha=\cos^{-1}\left(\dfrac23\right)",
             r"\beta=\cos^{-1}\left(\dfrac23\right)",
             r"\gamma=\cos^{-1}\left(-\dfrac13\right)")),

        # Example 6.29
        ex(29,
           [b("Find the acute angle between the lines «\\vec{r} = (\\hat{i} + 2\\hat{j} + 4\\hat{k}) + t(2\\hat{i} + 2\\hat{j} + \\hat{k})» and the straight line passing through the points «(5, 1, 4)» and «(9, 2, 12)».",
              "«\\vec{r} = (\\hat{i} + 2\\hat{j} + 4\\hat{k}) + t(2\\hat{i} + 2\\hat{j} + \\hat{k})» என்ற கோட்டிற்கும் «(5, 1, 4)» மற்றும் «(9, 2, 12)» என்ற புள்ளிகளை இணைக்கும் கோட்டிற்கும் இடைப்பட்ட கோணம் காண்க.")],
           [
               b("Extract the two direction vectors «\\vec{b} = 2\\hat{i} + 2\\hat{j} + \\hat{k}» and «\\vec{d} = (9-5)\\hat{i} + (2-1)\\hat{j} + (12-4)\\hat{k} = 4\\hat{i} + \\hat{j} + 8\\hat{k}».",
                 "இரு கோடுகளின் திசை வெக்டர்கள் «\\vec{b} = 2\\hat{i}+2\\hat{j}+\\hat{k}» மற்றும் «\\vec{d} = 4\\hat{i}+\\hat{j}+8\\hat{k}».",
                 r"\cos\theta = \dfrac{|\vec{b}\cdot\vec{d}|}{|\vec{b}||\vec{d}|} = \dfrac{|2(4) + 2(1) + 1(8)|}{\sqrt{4+4+1}\sqrt{16+1+64}} = \dfrac{18}{3 \times 9} = \dfrac{2}{3}"),
               b("Hence «\\theta = \\cos^{-1}\\!\\left(\\dfrac{2}{3}\\right)».",
                 "எனவே «\\theta = \\cos^{-1}\\!\\left(\\dfrac{2}{3}\\right)».")
           ],
           [
               b("Taking the absolute value «|\\vec{b}\\cdot\\vec{d}|» ensures we obtain the acute angle «\\theta \\in [0, \\pi/2]».",
                 "முழுமதிப்பு «|\\vec{b}\\cdot\\vec{d}|» எடுப்பதால் குறுங்கோணம் கிடைக்கிறது.")
           ],
           b("The acute angle is", "குறுங்கோணம்", r"\theta = \cos^{-1}\!\left(\dfrac{2}{3}\right)")),

        # Example 6.30
        ex(30,
           [b("Find the acute angle between the straight lines «\\dfrac{x - 4}{2} = \\dfrac{y}{1} = \\dfrac{z + 1}{-2}» and «\\dfrac{x - 1}{4} = \\dfrac{y + 1}{-4} = \\dfrac{z - 2}{2}» and state whether they are parallel or perpendicular.",
              "«\\dfrac{x - 4}{2} = \\dfrac{y}{1} = \\dfrac{z + 1}{-2}» மற்றும் «\\dfrac{x - 1}{4} = \\dfrac{y + 1}{-4} = \\dfrac{z - 2}{2}» என்ற இரு நேர்க்கோடுகளுக்கு இடைப்பட்ட குறுங்கோணம் காண்க. இவ்விரு கோடுகளும் இணையானவையா அல்லது செங்குத்தானவையா எனக்காண்க.")],
           [
               b("Compute the dot product of the direction vectors «\\vec{b} = 2\\hat{i} + \\hat{j} - 2\\hat{k}» and «\\vec{d} = 4\\hat{i} - 4\\hat{j} + 2\\hat{k}».",
                 "திசை வெக்டர்கள் «\\vec{b} = 2\\hat{i}+\\hat{j}-2\\hat{k}» மற்றும் «\\vec{d} = 4\\hat{i}-4\\hat{j}+2\\hat{k}»-ன் புள்ளிப் பெருக்கலைக் காண்க.",
                 r"\vec{b}\cdot\vec{d} = 2(4) + 1(-4) + (-2)(2) = 8 - 4 - 4 = 0 \implies \cos\theta = 0 \implies \theta = \dfrac{\pi}{2}")
           ],
           [
               b("The directions make a right angle. To check intersection, dot the displacement between base points with the cross product of the directions: «(-3,-1,3)\\cdot(-6,-12,-12)=-6\\ne0». The lines are skew.",
                 "கோடுகளின் திசைகளுக்கு இடைப்பட்ட கோணம் செங்கோணம். கோடுகள் வெட்டுமா என அறிய, அவற்றிலுள்ள இரு புள்ளிகளுக்கிடையேயான இடப்பெயர்ச்சியையும் திசைகளின் குறுக்குப் பெருக்கலையும் புள்ளிப் பெருக்கல் செய்க. «(-3,-1,3)\\cdot(-6,-12,-12)=-6\\ne0». எனவே இவை ஒருதளத்தில் அமையாத கோடுகள்.")
           ],
           b("The directions are perpendicular, with angle «\\pi/2». The lines do not intersect.",
             "திசைகள் செங்குத்தானவை. அவற்றுக்கு இடைப்பட்ட கோணம் «\\pi/2». இக்கோடுகள் வெட்டுவதில்லை.")),

        # Example 6.31
        ex(31,
           [b("Show that the straight line passing through the points «A(6, 7, 5)» and «B(8, 10, 6)» is perpendicular to the straight line passing through the points «C(10, 2, -5)» and «D(8, 3, -4)».",
              "«A(6, 7, 5)» மற்றும் «B(8, 10, 6)» என்ற புள்ளிகள் வழியாகச் செல்லும் நேர்க்கோடானது «C(10, 2, -5)» மற்றும் «D(8, 3, -4)» என்ற புள்ளிகள் வழியாகச் செல்லும் நேர்க்கோட்டிற்குச் செங்குத்தானது என நிறுவுக.")],
           [
               b("Find the direction vectors «\\overrightarrow{AB}» and «\\overrightarrow{CD}» and take their dot product.",
                 "திசை வெக்டர்கள் «\\overrightarrow{AB}» மற்றும் «\\overrightarrow{CD}»-ன் புள்ளிப் பெருக்கலைக் காண்க.",
                 r"\begin{aligned} \overrightarrow{AB} &= 2\hat{i} + 3\hat{j} + \hat{k},\qquad \overrightarrow{CD} = -2\hat{i} + \hat{j} + \hat{k} \\ \overrightarrow{AB}\cdot\overrightarrow{CD} &= 2(-2) + 3(1) + 1(1) = -4 + 3 + 1 = 0 \end{aligned}")
           ],
           [
               b("The directions make a right angle. To check intersection, dot the displacement between base points with the cross product of the directions: «(4,-5,-10)\\cdot(2,-4,8)=-52\\ne0». The lines are skew.",
                 "கோடுகளின் திசைகளுக்கு இடைப்பட்ட கோணம் செங்கோணம். கோடுகள் வெட்டுமா என அறிய, அவற்றிலுள்ள இரு புள்ளிகளுக்கிடையேயான இடப்பெயர்ச்சியையும் திசைகளின் குறுக்குப் பெருக்கலையும் புள்ளிப் பெருக்கல் செய்க. «(4,-5,-10)\\cdot(2,-4,8)=-52\\ne0». எனவே இவை ஒருதளத்தில் அமையாத கோடுகள்.")
           ],
           b("The directions are perpendicular, with angle «\\pi/2». The lines do not intersect.",
             "திசைகள் செங்குத்தானவை. அவற்றுக்கு இடைப்பட்ட கோணம் «\\pi/2». இக்கோடுகள் வெட்டுவதில்லை.")),

        # Example 6.32
        ex(32,
           [b("Show that the lines «\\dfrac{x - 1}{4} = \\dfrac{2 - y}{6} = \\dfrac{z - 4}{12}» and «\\dfrac{x - 3}{-2} = \\dfrac{y - 3}{3} = \\dfrac{5 - z}{6}» are parallel.",
              "«\\dfrac{x - 1}{4} = \\dfrac{2 - y}{6} = \\dfrac{z - 4}{12}» மற்றும் «\\dfrac{x - 3}{-2} = \\dfrac{y - 3}{3} = \\dfrac{5 - z}{6}» என்ற கோடுகள் இணையானவை என நிறுவுக.")],
           [
               b("Rewrite both lines in standard symmetric form to read the true direction vectors.",
                 "இரு கோடுகளையும் திட்ட வடிவத்திற்கு மாற்றி திசை வெக்டர்களைக் காண்க.",
                 r"\begin{aligned} \dfrac{x-1}{4} = \dfrac{y-2}{-6} = \dfrac{z-4}{12} &\implies \vec{b} = 4\hat{i} - 6\hat{j} + 12\hat{k} \\ \dfrac{x-3}{-2} = \dfrac{y-3}{3} = \dfrac{z-5}{-6} &\implies \vec{d} = -2\hat{i} + 3\hat{j} - 6\hat{k} \end{aligned}"),
               b("Compare «\\vec{b}» and «\\vec{d}»: «\\vec{b} = -2\\vec{d}».",
                 "«\\vec{b} = -2\\vec{d}» என்பதால் கோடுகள் இணையானவை.")
           ],
           [
               b("Notice the reversed signs in «2 - y» and «5 - z» flip the signs of their denominators «-6» and «-6».",
                 "«2 - y» மற்றும் «5 - z»-இல் குறியை மாற்றும்போது பகுதியின் குறியும் மாறும்.")
           ],
           b("Proved: «\\vec{b} = -2\\vec{d}», so the lines are parallel.",
             "நிரூபிக்கப்பட்டது: «\\vec{b} = -2\\vec{d}» என்பதால் கோடுகள் இணையானவை.")),

        # Example 6.33
        ex(33,
           [b("Find the point of intersection of the lines «\\dfrac{x - 1}{2} = \\dfrac{y - 2}{3} = \\dfrac{z - 3}{4}» and «\\dfrac{x - 4}{5} = \\dfrac{y - 1}{2} = z».",
              "«\\dfrac{x - 1}{2} = \\dfrac{y - 2}{3} = \\dfrac{z - 3}{4}» மற்றும் «\\dfrac{x - 4}{5} = \\dfrac{y - 1}{2} = z» என்ற கோடுகள் வெட்டும் புள்ளியைக் காண்க.")],
           [
               b("Write general points on the two lines using parameters «s» and «t» and equate coordinates.",
                 "«s, t» துணையலகுகள் மூலம் இரு கோடுகளின் பொதுப் புள்ளிகளைச் சமப்படுத்துக.",
                 r"\begin{aligned} (2s+1,\; 3s+2,\; 4s+3) &= (5t+4,\; 2t+1,\; t) \\ 2s - 5t = 3,\quad 3s - 2t &= -1,\quad 4s - t = -3 \end{aligned}"),
               b("Solve the first two equations: «s = -1, t = -1», which also satisfies «4(-1) - (-1) = -3».",
                 "முதல் இரு சமன்பாடுகளைத் தீர்க்க «s = -1, t = -1»; இது மூன்றாவது சமன்பாட்டையும் நிறைவு செய்கிறது.",
                 r"\text{Point of intersection: } (2(-1)+1,\; 3(-1)+2,\; 4(-1)+3) = (-1, -1, -1)")
           ],
           [
               b("Always verify «(s, t)» in the third coordinate equation; if it failed, the lines would be skew.",
                 "மூன்றாவது சமன்பாட்டையும் நிறைவு செய்தால் மட்டுமே கோடுகள் வெட்டும்; இல்லையெனில் அவை ஒரு தளம் அமையா கோடுகள் ஆகும்.")
           ],
           b("The point of intersection is", "வெட்டும் புள்ளி", r"(-1, -1, -1)")),

        # Example 6.34
        ex(34,
           [b("Find the parametric form of vector equation of a straight line passing through the point of intersection of the straight lines «\\vec{r} = (\\hat{i} + 3\\hat{j} - \\hat{k}) + t(2\\hat{i} + 3\\hat{j} + 2\\hat{k})» and «\\dfrac{x - 2}{1} = \\dfrac{y - 4}{2} = \\dfrac{z + 3}{4}», and perpendicular to both straight lines.",
              "«\\vec{r} = (\\hat{i} + 3\\hat{j} - \\hat{k}) + t(2\\hat{i} + 3\\hat{j} + 2\\hat{k})» மற்றும் «\\dfrac{x - 2}{1} = \\dfrac{y - 4}{2} = \\dfrac{z + 3}{4}» என்ற கோடுகள் வெட்டிக்கொள்ளும் புள்ளி வழியாகச் செல்வதும், மற்றும் இவ்விருகோடுகளுக்கும் செங்குத்தானதுமான நேர்க்கோட்டின் துணை அலகு வெக்டர் சமன்பாட்டைக் காண்க.")],
           [
               b("Equate general points «(2s+1, 3s+3, 2s-1) = (t+2, 2t+4, 4t-3)» to find the intersection point.",
                 "பொதுப் புள்ளிகளைச் சமப்படுத்தி வெட்டும் புள்ளியைக் காண்க.",
                 r"2s - t = 1,\; 3s - 2t = 1 \implies s = 1,\; t = 1 \implies \text{Point } = (3, 6, 1)"),
               b("Find a vector perpendicular to both direction vectors via «\\vec{b}\\times\\vec{d}».",
                 "இரு திசை வெக்டர்களுக்கும் செங்குத்தான வெக்டர் «\\vec{b}\\times\\vec{d}» காண்க.",
                 r"\vec{b}\times\vec{d} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 3 & 2 \\ 1 & 2 & 4 \end{vmatrix} = 8\hat{i} - 6\hat{j} + \hat{k}"),
               b("Write the line through «(3, 6, 1)» along «8\\hat{i} - 6\\hat{j} + \\hat{k}».",
                 "«(3, 6, 1)» வழியே «8\\hat{i} - 6\\hat{j} + \\hat{k}» திசையில் உள்ள கோட்டின் சமன்பாட்டை எழுதுக.",
                 r"\begin{aligned}\vec r&=(3\hat i+6\hat j+\hat k)\\&\quad+m(8\hat i-6\hat j+\hat k)\end{aligned}", r"m\in\mathbb R")
           ],
           [
               b("Check: «s=1, t=1» also satisfies the «z»-equation «2(1)-1 = 1 = 4(1)-3», confirming intersection at «(3, 6, 1)».",
                 "சரிபார்ப்பு: «s=1, t=1» மூன்றாவது சமன்பாட்டையும் நிறைவு செய்கிறது.")
           ],
           b("The parametric vector equation is", "துணையலகு வெக்டர் சமன்பாடு",
             r"\begin{aligned}\vec r&=(3\hat i+6\hat j+\hat k)\\&\quad+m(8\hat i-6\hat j+\hat k)\end{aligned}", r"m\in\mathbb R")),

        # Example 6.35
        ex(35,
           [b("Determine whether the pair of straight lines «\\vec{r} = (2\\hat{i} + 6\\hat{j} + 3\\hat{k}) + t(2\\hat{i} + 3\\hat{j} + 4\\hat{k})» and «\\vec{r} = (2\\hat{j} - 3\\hat{k}) + s(\\hat{i} + 2\\hat{j} + 3\\hat{k})» are parallel. Find the shortest distance between them.",
              "«\\vec{r} = (2\\hat{i} + 6\\hat{j} + 3\\hat{k}) + t(2\\hat{i} + 3\\hat{j} + 4\\hat{k})», «\\vec{r} = (2\\hat{j} - 3\\hat{k}) + s(\\hat{i} + 2\\hat{j} + 3\\hat{k})» என்ற ஒரு ஜோடி நேர்க்கோடுகள் இணைக்கோடுகளாகுமா எனக்காண்க. மேலும், அக்கோடுகளுக்கு இடைப்பட்ட மீச்சிறு தூரம் காண்க.")],
           [
               b("Since «\\vec{b} = 2\\hat{i}+3\\hat{j}+4\\hat{k}» is not a scalar multiple of «\\vec{d} = \\hat{i}+2\\hat{j}+3\\hat{k}», the lines are not parallel.",
                 "«\\vec{b}» என்பது «\\vec{d}»-ன் திசையிலி மடங்கு அல்ல என்பதால் கோடுகள் இணையானவை அல்ல.",
                 r"\vec{c} - \vec{a} = -2\hat{i} - 4\hat{j} - 6\hat{k},\qquad \vec{b}\times\vec{d} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 3 & 4 \\ 1 & 2 & 3 \end{vmatrix} = \hat{i} - 2\hat{j} + \hat{k}"),
               b("Compute the shortest distance «\\delta = \\dfrac{|(\\vec{c}-\\vec{a})\\cdot(\\vec{b}\\times\\vec{d})|}{|\\vec{b}\\times\\vec{d}|}».",
                 "மீச்சிறு தொலைவு «\\delta»-வைக் காண்க.",
                 r"(\vec{c}-\vec{a})\cdot(\vec{b}\times\vec{d}) = (-2)(1) + (-4)(-2) + (-6)(1) = 0 \implies \delta = 0")
           ],
           [
               b("Zero shortest distance between non-parallel lines means the two lines intersect.",
                 "இணையில்லாக் கோடுகளுக்கு இடையேயான மீச்சிறு தொலைவு 0 எனில் அவை ஒன்றையொன்று வெட்டுகின்றன.")
           ],
           b("Not parallel; shortest distance is «0» (the lines intersect).",
             "இணையானவை அல்ல; மீச்சிறு தொலைவு «0» (கோடுகள் வெட்டுகின்றன).")),

        # Example 6.36
        ex(36,
           [b("Find the shortest distance between the two given straight lines «\\vec{r} = (2\\hat{i} + 3\\hat{j} + 4\\hat{k}) + t(-2\\hat{i} + \\hat{j} - 2\\hat{k})» and «\\dfrac{x - 3}{2} = \\dfrac{y}{-1} = \\dfrac{z + 2}{2}».",
              "«\\vec{r} = (2\\hat{i} + 3\\hat{j} + 4\\hat{k}) + t(-2\\hat{i} + \\hat{j} - 2\\hat{k})» மற்றும் «\\dfrac{x - 3}{2} = \\dfrac{y}{-1} = \\dfrac{z + 2}{2}» என்ற கோடுகளுக்கு இடைப்பட்ட மீச்சிறு தூரம் காண்க.")],
           [
               b("Read «\\vec{a} = 2\\hat{i}+3\\hat{j}+4\\hat{k}», «\\vec{b} = -2\\hat{i}+\\hat{j}-2\\hat{k}», «\\vec{c} = 3\\hat{i}-2\\hat{k}», «\\vec{d} = 2\\hat{i}-\\hat{j}+2\\hat{k} = -\\vec{b}». Since «\\vec{b} \\parallel \\vec{d}», the lines are parallel.",
                 "«\\vec{d} = -\\vec{b}» என்பதால் இரு கோடுகளும் இணையானவை.",
                 r"\vec{c} - \vec{a} = \hat{i} - 3\hat{j} - 6\hat{k},\qquad (\vec{c}-\vec{a})\times\vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -3 & -6 \\ -2 & 1 & -2 \end{vmatrix} = 12\hat{i} + 14\hat{j} - 5\hat{k}"),
               b("Apply the parallel-lines distance formula «d = \\dfrac{|(\\vec{c}-\\vec{a})\\times\\vec{b}|}{|\\vec{b}|}».",
                 "இணைக்கோடுகளுக்கு இடையேயான தொலைவுச் சூத்திரத்தைப் பயன்படுத்துக.",
                 r"d = \dfrac{\sqrt{12^2 + 14^2 + (-5)^2}}{\sqrt{(-2)^2 + 1^2 + (-2)^2}} = \dfrac{\sqrt{365}}{3}")
           ],
           [
               b("Never use the skew-lines formula «\\frac{|(\\vec{c}-\\vec{a})\\cdot(\\vec{b}\\times\\vec{d})|}{|\\vec{b}\\times\\vec{d}|}» for parallel lines because «\\vec{b}\\times\\vec{d} = \\vec{0}».",
                 "இணைக்கோடுகளுக்கு «\\vec{b}\\times\\vec{d} = \\vec{0}» என்பதால் இணைக்கோட்டுத் தொலைவுச் சூத்திரத்தையே பயன்படுத்த வேண்டும்.")
           ],
           b("The shortest distance is", "மீச்சிறு தொலைவு", r"\dfrac{\sqrt{365}}{3}")),

        # Example 6.37
        ex(37,
           [b("Find the coordinates of the foot of the perpendicular drawn from the point «(-1, 2, 3)» to the straight line «\\vec{r} = (\\hat{i} - 4\\hat{j} + 3\\hat{k}) + t(2\\hat{i} + 3\\hat{j} + \\hat{k})». Also, find the shortest distance from the given point to the straight line.",
              "«(-1, 2, 3)» என்ற புள்ளியிலிருந்து «\\vec{r} = (\\hat{i} - 4\\hat{j} + 3\\hat{k}) + t(2\\hat{i} + 3\\hat{j} + \\hat{k})» என்ற நேர்க்கோட்டிற்கு வரையப்படும் செங்குத்தின் அடியின் அச்சுத்தூரங்களைக் காண்க. மேலும், கொடுக்கப்பட்ட புள்ளியிலிருந்து நேர்க்கோட்டிற்கு உள்ள மீச்சிறு தூரத்தைக் காண்க.")],
           [
               b("Let «D = (-1, 2, 3)» and let «F = (2t+1,\\; 3t-4,\\; t+3)» be the foot of the perpendicular on the line. Set «\\vec{b}\\cdot\\overrightarrow{DF} = 0».",
                 "கோட்டின் மீதான புள்ளி «F = (2t+1, 3t-4, t+3)» என்க. «\\vec{b}\\cdot\\overrightarrow{DF} = 0» எனத் தீர்க்க.",
                 r"\begin{aligned} \overrightarrow{DF} &= (2t+2)\hat{i} + (3t-6)\hat{j} + t\hat{k} \\ \vec{b}\cdot\overrightarrow{DF} &= 2(2t+2) + 3(3t-6) + 1(t) = 14t - 14 = 0 \implies t = 1 \end{aligned}"),
               b("Substitute «t = 1» to get «F» and «|\\overrightarrow{DF}|».",
                 "«t = 1» எனப் பிரதியிட «F» மற்றும் «|\\overrightarrow{DF}|» கிடைக்கும்.",
                 r"F = (3, -1, 4),\qquad DF = |\overrightarrow{DF}| = \sqrt{4^2 + (-3)^2 + 1^2} = \sqrt{26}\text{ units}")
           ],
           [
               b("Check: «\\overrightarrow{DF} = 4\\hat{i} - 3\\hat{j} + \\hat{k}» satisfies «(2, 3, 1)\\cdot(4, -3, 1) = 8 - 9 + 1 = 0».",
                 "சரிபார்ப்பு: «(2, 3, 1)\\cdot(4, -3, 1) = 0».")
           ],
           b("Foot of the perpendicular and shortest distance:", "செங்குத்தின் அடியும் மீச்சிறு தொலைவும்:",
             r"F=(3,-1,4)", r"DF=\sqrt{26}\text{ units}"),
           figure=fig(
               "ex6-37-foot-perp.svg",
               "Perpendicular from point D(-1,2,3) to line L meeting at foot F.",
               "D(-1,2,3)-லிருந்து கோடு L-க்கு வரையப்பட்ட செங்குத்து மற்றும் அடிப்புள்ளி F.",
               "Foot of perpendicular «F» from «D(-1, 2, 3)» to the line.",
               "«D(-1, 2, 3)»-லிருந்து கோட்டிற்கு வரையப்பட்ட செங்குத்தின் அடி «F»."
           )),

        # Example 6.38
        ex(38,
           [b("Find the vector and Cartesian form of the equations of a plane which is at a distance of «12» units from the origin and perpendicular to «6\\hat{i} + 2\\hat{j} - 3\\hat{k}».",
              "ஆதியில் இருந்து «12» அலகுகள் தூரத்தில் இருப்பதும் «6\\hat{i} + 2\\hat{j} - 3\\hat{k}» என்ற வெக்டருக்குச் செங்குத்தானதாகவும் உள்ள தளத்தின் வெக்டர் மற்றும் கார்டீசியன் சமன்பாடுகளைக் காண்க.")],
           [
               b("Normalize «\\vec{d} = 6\\hat{i} + 2\\hat{j} - 3\\hat{k}» («|\\vec{d}| = 7») to get the unit normal «\\hat{d}», then use «\\vec{r}\\cdot\\hat{d} = p» with «p = 12».",
                 "«\\hat{d} = \\dfrac{\\vec{d}}{|\\vec{d}|}» கண்டு «\\vec{r}\\cdot\\hat{d} = 12»-இல் பிரதியிடுக.",
                 r"\begin{aligned} \hat{d} &= \dfrac{1}{7}(6\hat{i} + 2\hat{j} - 3\hat{k}) \\ \text{Vector form: } & \vec{r} \cdot \dfrac{1}{7}(6\hat{i} + 2\hat{j} - 3\hat{k}) = 12 \\ \text{Cartesian form: } & 6x + 2y - 3z = 84 \end{aligned}")
           ],
           [
               b(r"The textbook chooses the side pointed to by the given vector. The distance is unsigned, so the parallel plane on the opposite side also qualifies.",
                 r"பாடநூல் கொடுத்த திசையன் சுட்டும் பக்கத்திலுள்ள தளத்தைத் தேர்கிறது. தொலைவுக்கு குறி இல்லை. எனவே எதிர்ப்பக்க இணைத்தளமும் நிபந்தனையை நிறைவு செய்கிறது.",
                 r"\dfrac{|6x+2y-3z|}{7}=12")
           ],
           b("Vector and Cartesian equations:", "வெக்டர் மற்றும் கார்ட்டீசியன் சமன்பாடுகள்:",
             r"\vec r\cdot\dfrac{6\hat i+2\hat j-3\hat k}{7}=\pm12", r"6x+2y-3z=\pm84")),

        # Example 6.39
        ex(39,
           [b("If the Cartesian equation of a plane is «3x - 4y + 3z = -8», find the vector equation of the plane in the standard form.",
              "ஒரு தளத்தின் கார்டீசியன் சமன்பாடு «3x - 4y + 3z = -8» எனில், தளத்தின் வெக்டர் சமன்பாட்டை திட்ட வடிவில் காண்க.")],
           [
               b("Write «\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}» and make the right-hand constant positive («+8»). ",
                 "«\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}» எனக் கொண்டு வலது பக்கத்தை நேர்மமாக்குக.",
                 r"3x - 4y + 3z = -8 \implies -3x + 4y - 3z = 8 \implies \vec{r} \cdot (-3\hat{i} + 4\hat{j} - 3\hat{k}) = 8")
           ],
           [
               b("Both «\\vec{r}\\cdot(3\\hat{i}-4\\hat{j}+3\\hat{k}) = -8» and «\\vec{r}\\cdot(-3\\hat{i}+4\\hat{j}-3\\hat{k}) = 8» represent the same plane; making the constant positive matches the textbook's standard convention.",
                 "வலது பக்க மாறிலியை நேர்மமாக (+8) மாற்றி எழுதுவது பாடநூலின் திட்ட வடிவ மரபாகும்.")
           ],
           b("Divide by the normal length «\\sqrt{34}» to write the unit-normal form.", "ஓரலகு செங்குத்துத் திசையனைப் பெற இருபுறமும் «\\sqrt{34}»-ஆல் வகுக்க.",
             r"\vec{r}\cdot\dfrac{-3\hat{i}+4\hat{j}-3\hat{k}}{\sqrt{34}}=\dfrac{8}{\sqrt{34}}")),

        # Example 6.40
        ex(40,
           [b("Find the direction cosines of the normal to the plane and length of the perpendicular from the origin to the plane «\\vec{r}\\cdot(3\\hat{i} - 4\\hat{j} + 12\\hat{k}) = 5».",
              "«\\vec{r}\\cdot(3\\hat{i} - 4\\hat{j} + 12\\hat{k}) = 5» என்ற தளத்தின் செங்குத்தின் திசைக் கொசைன்கள் மற்றும் ஆதியிலிருந்து தளத்திற்கு வரையப்படும் செங்குத்தின் நீளம் ஆகியவற்றைக் காண்க.")],
           [
               b("Divide the equation by «|3\\hat{i} - 4\\hat{j} + 12\\hat{k}| = \\sqrt{9 + 16 + 144} = 13» to put it in normal form «\\vec{r}\\cdot\\hat{d} = p».",
                 "«|3\\hat{i} - 4\\hat{j} + 12\\hat{k}| = 13»-ஆல் வகுத்துச் செங்குத்து வடிவம் «\\vec{r}\\cdot\\hat{d} = p»-க்கு மாற்றுக.",
                 r"\vec{r}\cdot\left(\dfrac{3}{13}\hat{i} - \dfrac{4}{13}\hat{j} + \dfrac{12}{13}\hat{k}\right) = \dfrac{5}{13}")
           ],
           [
               b("In normal form «\\vec{r}\\cdot\\hat{d} = p» (with «p \\ge 0»), the components of «\\hat{d}» are the direction cosines and «p» is the perpendicular distance from the origin.",
                 "«\\vec{r}\\cdot\\hat{d} = p» («p \\ge 0») வடிவத்தில் «\\hat{d}»-ன் கூறுகள் திசைக் கொசைன்கள் மற்றும் «p» செங்குத்துத் தொலைவு ஆகும்.")
           ],
           b("Direction cosines and perpendicular distance:", "திசைக் கொசைன்கள் மற்றும் செங்குத்துத் தொலைவு:",
             r"(l,m,n)=\left(\dfrac3{13},-\dfrac4{13},\dfrac{12}{13}\right)", r"d=\dfrac5{13}")),

        # Example 6.41
        ex(41,
           [b("Find the vector and Cartesian equations of the plane passing through the point with position vector «4\\hat{i} + 2\\hat{j} - 3\\hat{k}» and normal to the vector «2\\hat{i} - \\hat{j} + \\hat{k}».",
              "«4\\hat{i} + 2\\hat{j} - 3\\hat{k}» என்ற வெக்டரை நிலைவெக்டராகக் கொண்ட புள்ளி வழிச் செல்வதும் «2\\hat{i} - \\hat{j} + \\hat{k}» என்ற வெக்டருக்குச் செங்குத்தானதுமான தளத்தின் வெக்டர் மற்றும் கார்டீசியன் சமன்பாடுகளைக் காண்க.")],
           [
               b("Use «(\\vec{r} - \\vec{a})\\cdot\\vec{n} = 0» or «\\vec{r}\\cdot\\vec{n} = \\vec{a}\\cdot\\vec{n}» with «\\vec{a} = 4\\hat{i}+2\\hat{j}-3\\hat{k}» and «\\vec{n} = 2\\hat{i}-\\hat{j}+\\hat{k}».",
                 "«\\vec{r}\\cdot\\vec{n} = \\vec{a}\\cdot\\vec{n}» சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\begin{aligned} \vec{a}\cdot\vec{n} &= 4(2) + 2(-1) + (-3)(1) = 3 \\ \text{Vector form: } & \vec{r}\cdot(2\hat{i} - \hat{j} + \hat{k}) = 3 \\ \text{Cartesian form: } & 2x - y + z = 3 \end{aligned}")
           ],
           [
               b("Check: «2(4) - 2 + (-3) = 8 - 5 = 3», so the given point lies on the plane.",
                 "சரிபார்ப்பு: «(4, 2, -3)» என்ற புள்ளி «2x - y + z = 3» சமன்பாட்டை நிறைவு செய்கிறது.")
           ],
           b("Vector and Cartesian equations:", "வெக்டர் மற்றும் கார்ட்டீசியன் சமன்பாடுகள்:",
             r"\vec r\cdot(2\hat i-\hat j+\hat k)=3", r"2x-y+z=3")),

        # Example 6.42
        ex(42,
           [b("A variable plane moves in such a way that the sum of the reciprocals of its intercepts on the coordinate axes is a constant. Show that the plane passes through a fixed point.",
              "ஒரு நகரும் தளம் ஆய அச்சுக்களில் ஏற்படுத்தும் வெட்டுத் துண்டுகளின் தலைகீழிகளின் கூடுதல் ஒரு மாறிலியாக இருக்குமாறு நகர்கிறது எனில், அத்தளமானது ஒரு நிலைத்த புள்ளி வழியாகச் செல்கிறது எனக்காட்டுக.")],
           [
               b("Write the plane in intercept form «\\dfrac{x}{a} + \\dfrac{y}{b} + \\dfrac{z}{c} = 1» and express the given condition «\\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{1}{c} = k» (constant, «k \\neq 0»).",
                 "வெட்டுத்துண்டு வடிவம் «\\dfrac{x}{a}+\\dfrac{y}{b}+\\dfrac{z}{c}=1» மற்றும் நிபந்தனை «\\dfrac{1}{a}+\\dfrac{1}{b}+\\dfrac{1}{c}=k» («k \\neq 0») என்க.",
                 r"\dfrac{1}{a}\left(\dfrac{1}{k}\right) + \dfrac{1}{b}\left(\dfrac{1}{k}\right) + \dfrac{1}{c}\left(\dfrac{1}{k}\right) = 1")
           ],
           [
               b("Comparing with «\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1» shows that the fixed point «\\left(\\dfrac{1}{k}, \\dfrac{1}{k}, \\dfrac{1}{k}\\right)» always satisfies the plane equation regardless of «a, b, c».",
                 "«\\left(\\dfrac{1}{k}, \\dfrac{1}{k}, \\dfrac{1}{k}\\right)» என்ற நிலையான புள்ளி எப்போதும் தளச் சமன்பாட்டை நிறைவு செய்கிறது."),
               b(r"If the constant is zero, a common point need not exist. For example, the following parallel planes both have reciprocal intercept sum zero.",
                 r"மாறிலி பூச்சியம் எனில் எல்லாத் தளங்களும் ஒரு நிலையான புள்ளி வழியே செல்ல வேண்டியதில்லை. கீழுள்ள இணைத்தளங்கள் இரண்டிலும் தலைகீழிகளின் கூடுதல் பூச்சியம்.",
                 r"x+y-2z=1", r"2x+2y-4z=1")
           ],
           b(r"For «k\ne0» the fixed point is «\left(\dfrac1k,\dfrac1k,\dfrac1k\right)». For «k=0» the conclusion does not follow.",
             r"«k\ne0» எனில் நிலையான புள்ளி «\left(\dfrac1k,\dfrac1k,\dfrac1k\right)». «k=0» எனில் இம்முடிவு பொதுவாகப் பொருந்தாது.")),

        # Example 6.43
        ex(43,
           [b("Find the non-parametric form of vector equation, and Cartesian equation of the plane passing through the point «(0, 1, -5)» and parallel to the straight lines «\\vec{r} = (\\hat{i} + 2\\hat{j} - 4\\hat{k}) + s(2\\hat{i} + 3\\hat{j} + 6\\hat{k})» and «\\vec{r} = (\\hat{i} - 3\\hat{j} + 5\\hat{k}) + t(\\hat{i} + \\hat{j} - \\hat{k})».",
              "«(0, 1, -5)» என்ற புள்ளி வழிச் செல்லும் «\\vec{r} = (\\hat{i} + 2\\hat{j} - 4\\hat{k}) + s(2\\hat{i} + 3\\hat{j} + 6\\hat{k})» மற்றும் «\\vec{r} = (\\hat{i} - 3\\hat{j} + 5\\hat{k}) + t(\\hat{i} + \\hat{j} - \\hat{k})» என்ற கோடுகளுக்கு இணையாக உள்ளதுமான தளத்தின் துணை அலகு அல்லாத வெக்டர் சமன்பாடு மற்றும் கார்டீசியன் சமன்பாடுகளைக் காண்க.")],
           [
               b("Compute a normal vector «\\vec{b}\\times\\vec{c}» using the two parallel direction vectors «\\vec{b} = 2\\hat{i}+3\\hat{j}+6\\hat{k}» and «\\vec{c} = \\hat{i}+\\hat{j}-\\hat{k}».",
                 "இரு திசை வெக்டர்களின் குறுக்குப் பெருக்கல் மூலம் செங்குத்து வெக்டர் «\\vec{b}\\times\\vec{c}» காண்க.",
                 r"\vec{b}\times\vec{c} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 3 & 6 \\ 1 & 1 & -1 \end{vmatrix} = -9\hat{i} + 8\hat{j} - \hat{k}"),
               b("Substitute «\\vec{a} = \\hat{j} - 5\\hat{k}» into «(\\vec{r} - \\vec{a})\\cdot(\\vec{b}\\times\\vec{c}) = 0».",
                 "«(\\vec{r} - \\vec{a})\\cdot(\\vec{b}\\times\\vec{c}) = 0»-இல் «\\vec{a} = \\hat{j}-5\\hat{k}» எனப் பிரதியிடுக.",
                 r"\bigl(\vec{r} - (\hat{j} - 5\hat{k})\bigr) \cdot (-9\hat{i} + 8\hat{j} - \hat{k}) = 0 \implies \vec{r}\cdot(-9\hat{i}+8\hat{j}-\hat{k}) = 13 \implies 9x - 8y + z + 13 = 0")
           ],
           [
               b("Check: at «(0, 1, -5)», «9(0) - 8(1) + (-5) + 13 = 0».",
                 "சரிபார்ப்பு: «(0, 1, -5)» புள்ளி «9x - 8y + z + 13 = 0»-ஐ நிறைவு செய்கிறது.")
           ],
           b("Non-parametric vector and Cartesian equations:", "துணையலகு அல்லாத வெக்டர் மற்றும் கார்ட்டீசியன் சமன்பாடுகள்:",
             r"\vec r\cdot(-9\hat i+8\hat j-\hat k)=13", r"9x-8y+z+13=0")),

        # Example 6.44
        ex(44,
           [b("Find the vector parametric, vector non-parametric and Cartesian form of the equation of the plane passing through the points «(-1, 2, 0)», «(2, 2, -1)» and parallel to the straight line «\\dfrac{x - 1}{1} = \\dfrac{2y + 1}{2} = \\dfrac{z + 1}{-1}».",
              "«(-1, 2, 0)», «(2, 2, -1)» என்ற புள்ளிகள் வழியாகச் செல்வதும் «\\dfrac{x - 1}{1} = \\dfrac{2y + 1}{2} = \\dfrac{z + 1}{-1}» என்ற கோட்டிற்கு இணையாகவும் உள்ள தளத்தின் துணை அலகு வெக்டர் சமன்பாடு, துணை அலகு அல்லாத வெக்டர் சமன்பாடு மற்றும் கார்டீசியன் சமன்பாடுகளைக் காண்க.")],
           [
               b("Rewrite the line as «\\dfrac{x-1}{1} = \\dfrac{y+1/2}{1} = \\dfrac{z+1}{-1}», so «\\vec{c} = \\hat{i}+\\hat{j}-\\hat{k}». Let «\\vec{a} = -\\hat{i}+2\\hat{j}» and «\\vec{b} = 2\\hat{i}+2\\hat{j}-\\hat{k}».",
                 "கோட்டின் திசை வெக்டர் «\\vec{c} = \\hat{i}+\\hat{j}-\\hat{k}», புள்ளிகள் «\\vec{a} = -\\hat{i}+2\\hat{j}», «\\vec{b} = 2\\hat{i}+2\\hat{j}-\\hat{k}».",
                 r"\begin{aligned} \text{Parametric: } & \vec{r} = (-\hat{i}+2\hat{j}) + s(3\hat{i}-\hat{k}) + t(\hat{i}+\hat{j}-\hat{k}),\quad s,t\in\mathbb{R} \\ (\vec{b}-\vec{a})\times\vec{c} &= \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & 0 & -1 \\ 1 & 1 & -1 \end{vmatrix} = \hat{i} + 2\hat{j} + 3\hat{k} \end{aligned}"),
               b("Use «(\\vec{r} - \\vec{a})\\cdot(\\hat{i}+2\\hat{j}+3\\hat{k}) = 0» for the non-parametric and Cartesian forms.",
                 "துணையலகு அல்லாத வெக்டர் மற்றும் கார்ட்டீசியன் வடிவங்களை எழுதுக.",
                 r"\vec{r}\cdot(\hat{i} + 2\hat{j} + 3\hat{k}) = 3,\qquad x + 2y + 3z = 3")
           ],
           [
               b("Note «2y + 1 = 2(y + 1/2)», so the «y»-direction ratio is «2/2 = 1», not «2».",
                 "«2y + 1»-ல் «y»-ன் கெழு 1 ஆக்க «2»-ஆல் வகுக்க திசை விகிதம் «1» எனக் கிடைக்கும்.")
           ],
           b("Parametric, non-parametric, and Cartesian equations:", "துணையலகு, துணையலகு அல்லாத மற்றும் கார்ட்டீசியன் சமன்பாடுகள்:",
             r"\begin{aligned}\vec r&=(-\hat i+2\hat j)\\&\quad+s(3\hat i-\hat k)\\&\quad+t(\hat i+\hat j-\hat k)\end{aligned}",
             r"\vec r\cdot(\hat i+2\hat j+3\hat k)=3", r"x+2y+3z=3")),

        # Example 6.45
        ex(45,
           [b("Verify whether the line «\\dfrac{x - 3}{-4} = \\dfrac{y - 4}{-7} = \\dfrac{z + 3}{12}» lies in the plane «5x - y + z = 8».",
              "«\\dfrac{x - 3}{-4} = \\dfrac{y - 4}{-7} = \\dfrac{z + 3}{12}» என்ற கோடு «5x - y + z = 8» என்ற தளத்தில் அமையுமா எனச்சரிபார்க்க.")],
           [
               b("Check both conditions: (1) the point «(3, 4, -3)» lies on the plane, and (2) the line direction «(-4, -7, 12)» is perpendicular to the plane normal «(5, -1, 1)».",
                 "இரு நிபந்தனைகளைச் சரிபார்க்க: (1) «(3, 4, -3)» தளத்தில் உள்ளதா (2) «(-4, -7, 12) \\cdot (5, -1, 1) = 0» ஆகிறதா.",
                 r"\begin{aligned} 5(3) - 4 + (-3) &= 15 - 7 = 8 \quad (\text{point lies on plane}) \\ (-4)(5) + (-7)(-1) + (12)(1) &= -20 + 7 + 12 = -1 \neq 0 \end{aligned}")
           ],
           [
               b("Although the point «(3, 4, -3)» lies on the plane, the line is not parallel to the plane («\\vec{b}\\cdot\\vec{n} = -1 \\neq 0»), so it pierces the plane at «(3, 4, -3)» instead of lying in it.",
                 "«(3, 4, -3)» தளத்தின் மீது இருந்தாலும் «\\vec{b}\\cdot\\vec{n} = -1 \\neq 0» என்பதால் கோடு தளத்தில் அமையாது; அப்புள்ளியில் தளத்தை வெட்டுகிறது.")
           ],
           b("No, the given line does not lie in the plane.", "இல்லை, கொடுக்கப்பட்ட கோடு தளத்தில் அமையவில்லை.")),

        # Example 6.46
        ex(46,
           [b("Show that the lines «\\vec{r} = (-\\hat{i} - 3\\hat{j} - 5\\hat{k}) + s(3\\hat{i} + 5\\hat{j} + 7\\hat{k})» and «\\vec{r} = (2\\hat{i} + 4\\hat{j} + 6\\hat{k}) + t(\\hat{i} + 4\\hat{j} + 7\\hat{k})» are coplanar. Also, find the non-parametric form of vector equation of the plane containing these lines.",
              "«\\vec{r} = (-\\hat{i} - 3\\hat{j} - 5\\hat{k}) + s(3\\hat{i} + 5\\hat{j} + 7\\hat{k})» மற்றும் «\\vec{r} = (2\\hat{i} + 4\\hat{j} + 6\\hat{k}) + t(\\hat{i} + 4\\hat{j} + 7\\hat{k})» ஆகிய கோடுகள் ஒரே தளத்தில் அமையும் எனக்காட்டுக. மேலும், இக்கோடுகளைத் தன்னகத்தே கொண்டுள்ள தளத்தின் துணை அலகு அல்லாத வெக்டர் சமன்பாட்டைக் காண்க.")],
           [
               b("Compute «\\vec{b}\\times\\vec{d}» and «\\vec{c} - \\vec{a}», then verify «(\\vec{c}-\\vec{a})\\cdot(\\vec{b}\\times\\vec{d}) = 0».",
                 "«\\vec{b}\\times\\vec{d}» மற்றும் «\\vec{c}-\\vec{a}» கண்டு «(\\vec{c}-\\vec{a})\\cdot(\\vec{b}\\times\\vec{d}) = 0» எனச் சரிபார்க்க.",
                 r"\begin{aligned} \vec{b}\times\vec{d} &= \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & 5 & 7 \\ 1 & 4 & 7 \end{vmatrix} = 7\hat{i} - 14\hat{j} + 7\hat{k},\qquad \vec{c}-\vec{a} = 3\hat{i} + 7\hat{j} + 11\hat{k} \\ (\vec{c}-\vec{a})\cdot(\vec{b}\times\vec{d}) &= 21 - 98 + 77 = 0 \end{aligned}"),
               b("Divide the normal by «7» to get «\\hat{i} - 2\\hat{j} + \\hat{k}» and write «(\\vec{r}-\\vec{a})\\cdot(\\hat{i}-2\\hat{j}+\\hat{k}) = 0».",
                 "தளத்தின் துணையலகு அல்லாத வெக்டர் சமன்பாட்டை எழுதுக.",
                 r"\bigl(\vec{r} - (-\hat{i}-3\hat{j}-5\hat{k})\bigr)\cdot(\hat{i} - 2\hat{j} + \hat{k}) = 0 \implies \vec{r}\cdot(\hat{i} - 2\hat{j} + \hat{k}) = 0")
           ],
           [
               b("Both «\\vec{a} = (-1,-3,-5)» and «\\vec{c} = (2,4,6)» satisfy «x - 2y + z = 0», confirming the plane passes through the origin and contains both lines.",
                 "«(-1,-3,-5)» மற்றும் «(2,4,6)» ஆகிய இரு புள்ளிகளும் «x - 2y + z = 0»-ஐ நிறைவு செய்கின்றன.")
           ],
           b("Coplanar; plane equation:", "ஒரு தளக் கோடுகள்; தளத்தின் சமன்பாடு:",
             r"\vec{r}\cdot(\hat{i} - 2\hat{j} + \hat{k}) = 0")),

        # Example 6.47
        ex(47,
           [b("Find the acute angle between the planes «\\vec{r}\\cdot(2\\hat{i} + 2\\hat{j} + 2\\hat{k}) = 11» and «4x - 2y + 2z = 15».",
              "«\\vec{r}\\cdot(2\\hat{i} + 2\\hat{j} + 2\\hat{k}) = 11» மற்றும் «4x - 2y + 2z = 15» ஆகிய தளங்களுக்கு இடைப்பட்ட குறுங்கோணத்தைக் காண்க.")],
           [
               b("The normal vectors are «\\vec{n}_1 = 2\\hat{i}+2\\hat{j}+2\\hat{k}» and «\\vec{n}_2 = 4\\hat{i}-2\\hat{j}+2\\hat{k}».",
                 "செங்குத்து வெக்டர்கள் «\\vec{n}_1 = 2\\hat{i}+2\\hat{j}+2\\hat{k}» மற்றும் «\\vec{n}_2 = 4\\hat{i}-2\\hat{j}+2\\hat{k}».",
                 r"\cos\theta = \dfrac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1||\vec{n}_2|} = \dfrac{|8 - 4 + 4|}{\sqrt{12}\sqrt{24}} = \dfrac{8}{12\sqrt{2}} = \dfrac{\sqrt{2}}{3}")
           ],
           [
               b("The acute angle between two planes equals the acute angle between their normal vectors.",
                 "இரு தளங்களுக்கு இடைப்பட்ட குறுங்கோணம் அவற்றின் செங்குத்து வெக்டர்களுக்கு இடைப்பட்ட குறுங்கோணத்திற்குச் சமம்.")
           ],
           b("The acute angle is", "குறுங்கோணம்", r"\theta = \cos^{-1}\!\left(\dfrac{\sqrt{2}}{3}\right)")),

        # Example 6.48
        ex(48,
           [b("Find the angle between the straight line «\\vec{r} = (2\\hat{i} + 3\\hat{j} + \\hat{k}) + t(\\hat{i} - \\hat{j} + \\hat{k})» and the plane «2x - y + z = 5».",
              "«\\vec{r} = (2\\hat{i} + 3\\hat{j} + \\hat{k}) + t(\\hat{i} - \\hat{j} + \\hat{k})» என்ற கோட்டிற்கும் «2x - y + z = 5» என்ற தளத்திற்கும் இடைப்பட்ட கோணம் காண்க.")],
           [
               b("Use «\\sin\\theta = \\dfrac{|\\vec{b}\\cdot\\vec{n}|}{|\\vec{b}||\\vec{n}|}» with «\\vec{b} = \\hat{i}-\\hat{j}+\\hat{k}» and «\\vec{n} = 2\\hat{i}-\\hat{j}+\\hat{k}».",
                 "«\\sin\\theta = \\dfrac{|\\vec{b}\\cdot\\vec{n}|}{|\\vec{b}||\\vec{n}|}» சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\sin\theta = \dfrac{|1(2) + (-1)(-1) + 1(1)|}{\sqrt{1+1+1}\sqrt{4+1+1}} = \dfrac{4}{\sqrt{3}\sqrt{6}} = \dfrac{4}{3\sqrt{2}} = \dfrac{2\sqrt{2}}{3}")
           ],
           [
               b("Note the angle between a line and a plane uses «\\sin\\theta» (the complement of the angle between the line direction and the plane's normal).",
                 "கோட்டிற்கும் தளத்திற்கும் இடைப்பட்ட கோணம் «\\sin\\theta» மூலம் காணப்படுகிறது.")
           ],
           b("The angle is", "கோணம்", r"\theta = \sin^{-1}\!\left(\dfrac{2\sqrt{2}}{3}\right)")),

        # Example 6.49
        ex(49,
           [b("Find the distance of a point «(2, 5, -3)» from the plane «\\vec{r}\\cdot(6\\hat{i} - 3\\hat{j} + 2\\hat{k}) = 5».",
              "«(2, 5, -3)» என்ற புள்ளியிலிருந்து «\\vec{r}\\cdot(6\\hat{i} - 3\\hat{j} + 2\\hat{k}) = 5» என்ற தளத்திற்குள்ள தொலைவுக் காண்க.")],
           [
               b("Apply «\\delta = \\dfrac{|\\vec{u}\\cdot\\vec{n} - p|}{|\\vec{n}|}» with «\\vec{u} = 2\\hat{i}+5\\hat{j}-3\\hat{k}», «\\vec{n} = 6\\hat{i}-3\\hat{j}+2\\hat{k}», and «p = 5».",
                 "«\\delta = \\dfrac{|\\vec{u}\\cdot\\vec{n} - p|}{|\\vec{n}|}» சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\delta = \dfrac{|2(6) + 5(-3) + (-3)(2) - 5|}{\sqrt{36 + 9 + 4}} = \dfrac{|12 - 15 - 6 - 5|}{7} = \dfrac{14}{7} = 2\text{ units}")
           ],
           [
               b("Remember to subtract «p = 5» inside the absolute value (not add it) when the plane is written as «\\vec{r}\\cdot\\vec{n} = p».",
                 "«\\vec{r}\\cdot\\vec{n} = p» வடிவத்தில் «\\vec{u}\\cdot\\vec{n} - p» எனக் கழிக்க வேண்டும்.")
           ],
           b("The distance is «2» units.", "தொலைவு «2» அலகுகள்.")),

        # Example 6.50
        ex(50,
           [b("Find the distance of the point «(5, -5, -10)» from the point of intersection of a straight line passing through the points «A(4, 1, 2)» and «B(7, 5, 4)» with the plane «x - y + z = 5».",
              "«A(4, 1, 2)» மற்றும் «B(7, 5, 4)» ஆகிய புள்ளிகள் வழியாகச் செல்லும் நேர்க்கோடும், «x - y + z = 5» என்ற தளமும் வெட்டிக் கொள்ளும் புள்ளிக்கும் «(5, -5, -10)» என்ற புள்ளிக்கும் உள்ள தொலைவைக் காண்க.")],
           [
               b("Write the line through «A(4, 1, 2)» and «B(7, 5, 4)» in parametric form and substitute into «x - y + z = 5».",
                 "«AB» கோட்டின் துணையலகு புள்ளியைத் தளச் சமன்பாட்டில் பிரதியிடுக.",
                 r"\begin{aligned} (3t+4) - (4t+1) + (2t+2) &= 5 \implies t + 5 = 5 \implies t = 0 \\ \text{Intersection point} &= (4, 1, 2) \end{aligned}"),
               b("Compute the Euclidean distance between «(4, 1, 2)» and «(5, -5, -10)».",
                 "«(4, 1, 2)» மற்றும் «(5, -5, -10)» இடையேயான தொலைவைக் காண்க.",
                 r"d = \sqrt{(4 - 5)^2 + (1 + 5)^2 + (2 + 10)^2} = \sqrt{1 + 36 + 144} = \sqrt{181}\text{ units}")
           ],
           [
               b("Notice «t = 0» means «A(4, 1, 2)» itself already lies on the plane «4 - 1 + 2 = 5».",
                 "«t = 0» என்பதால் «A(4, 1, 2)» என்ற புள்ளியே வெட்டுப்புள்ளியாகும்.")
           ],
           b("The distance is", "தொலைவு", r"\sqrt{181}\text{ units}")),

        # Example 6.51
        ex(51,
           [b("Find the distance between the parallel planes «x + 2y - 2z + 1 = 0» and «2x + 4y - 4z + 5 = 0».",
              "«x + 2y - 2z + 1 = 0» மற்றும் «2x + 4y - 4z + 5 = 0» ஆகிய இரண்டு இணையான தளங்களுக்கு இடைப்பட்ட தொலைவு காண்க.")],
           [
               b("Scale the first plane by «2» (or divide the second by «2») so both share identical «(a, b, c)» coefficients.",
                 "இரு தளங்களின் «x, y, z» கெழுக்களைச் சமமாக்குக.",
                 r"2x + 4y - 4z + 2 = 0 \quad\text{and}\quad 2x + 4y - 4z + 5 = 0"),
               b("Apply «\\delta = \\dfrac{|d_1 - d_2|}{\\sqrt{a^2 + b^2 + c^2}}».",
                 "இணைத் தளத் தொலைவுச் சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\delta = \dfrac{|2 - 5|}{\sqrt{2^2 + 4^2 + (-4)^2}} = \dfrac{3}{\sqrt{36}} = \dfrac{3}{6} = \dfrac{1}{2}\text{ unit}")
           ],
           [
               b("Equalizing the normal coefficients before taking «|d_1 - d_2|» is essential.",
                 "«|d_1 - d_2|» காண்பதற்கு முன் இரு தளங்களின் செங்குத்து வெக்டர் கெழுக்கள் சமமாக இருக்க வேண்டும்.")
           ],
           b("The distance between the parallel planes is «\\dfrac{1}{2}» unit.",
             "இணைத் தளங்களுக்கு இடையேயான தொலைவு «\\dfrac{1}{2}» அலகு.")),

        # Example 6.52
        ex(52,
           [b("Find the distance between the planes «\\vec{r}\\cdot(2\\hat{i} - \\hat{j} - 2\\hat{k}) = 6» and «\\vec{r}\\cdot(6\\hat{i} - 3\\hat{j} - 6\\hat{k}) = 27».",
              "«\\vec{r}\\cdot(2\\hat{i} - \\hat{j} - 2\\hat{k}) = 6» மற்றும் «\\vec{r}\\cdot(6\\hat{i} - 3\\hat{j} - 6\\hat{k}) = 27» என்ற தளங்களுக்கு இடைப்பட்ட தொலைவு காண்க.")],
           [
               b("Divide the second plane by «3» so both have normal «2\\hat{i} - \\hat{j} - 2\\hat{k}»:",
                 "இரண்டாவது தளத்தை «3»-ஆல் வகுக்க:",
                 r"2x - y - 2z - 6 = 0 \quad\text{and}\quad 2x - y - 2z - 9 = 0"),
               b("Compute the distance:",
                 "தொலைவைக் கணக்கிடுக:",
                 r"\delta = \dfrac{|-6 - (-9)|}{\sqrt{2^2 + (-1)^2 + (-2)^2}} = \dfrac{3}{3} = 1\text{ unit}")
           ],
           [
               b("Since «6\\hat{i}-3\\hat{j}-6\\hat{k} = 3(2\\hat{i}-\\hat{j}-2\\hat{k})», the two planes are parallel.",
                 "இரண்டாவது செங்குத்து வெக்டர் முதலாவதின் 3 மடங்கு என்பதால் தளங்கள் இணையானவை.")
           ],
           b("The distance is «1» unit.", "தொலைவு «1» அலகு.")),

        # Example 6.53
        ex(53,
           [b("Find the equation of the plane passing through the intersection of the planes «\\vec{r}\\cdot(\\hat{i} + \\hat{j} + \\hat{k}) + 1 = 0» and «\\vec{r}\\cdot(2\\hat{i} - 3\\hat{j} + 5\\hat{k}) = 2» and the point «(-1, 2, 1)».",
              "«\\vec{r}\\cdot(\\hat{i} + \\hat{j} + \\hat{k}) + 1 = 0» மற்றும் «\\vec{r}\\cdot(2\\hat{i} - 3\\hat{j} + 5\\hat{k}) = 2» என்ற தளங்களின் வெட்டுக்கோடு வழியாகவும் «(-1, 2, 1)» என்ற புள்ளி வழியாகவும் செல்லும் தளத்தின் சமன்பாடு காண்க.")],
           [
               b("Write the family of planes «(x + y + z + 1) + \\lambda(2x - 3y + 5z - 2) = 0» and substitute «(-1, 2, 1)».",
                 "வெட்டுக்கோட்டின் வழிச் செல்லும் தளங்களின் தொகுதியில் «(-1, 2, 1)»-ஐப் பிரதியிடுக.",
                 r"(-1 + 2 + 1 + 1) + \lambda(-2 - 6 + 5 - 2) = 0 \implies 3 - 5\lambda = 0 \implies \lambda = \dfrac{3}{5}"),
               b("Substitute «\\lambda = \\dfrac{3}{5}» and clear the denominator.",
                 "«\\lambda = \\dfrac{3}{5}» எனப் பிரதியிட்டுச் சுருக்குக.",
                 r"\begin{aligned} 5(x + y + z + 1) + 3(2x - 3y + 5z - 2) &= 0 \\ 11x - 4y + 20z - 1 &= 0 \quad\text{or}\quad \vec{r}\cdot(11\hat{i} - 4\hat{j} + 20\hat{k}) = 1 \end{aligned}")
           ],
           [
               b("Check: at «(-1, 2, 1)», «11(-1) - 4(2) + 20(1) - 1 = -11 - 8 + 20 - 1 = 0».",
                 "சரிபார்ப்பு: «(-1, 2, 1)» புள்ளி சமன்பாட்டை நிறைவு செய்கிறது.")
           ],
           b("The equation of the plane is", "தளத்தின் சமன்பாடு",
             r"\vec r\cdot(11\hat i-4\hat j+20\hat k)=1", r"11x-4y+20z-1=0")),

        # Example 6.54
        ex(54,
           [b("Find the equation of the plane passing through the intersection of the planes «2x + 3y - z + 7 = 0» and «x + y - 2z + 5 = 0» and perpendicular to the plane «x + y - 3z - 5 = 0».",
              "«2x + 3y - z + 7 = 0» மற்றும் «x + y - 2z + 5 = 0» என்ற தளங்களின் வெட்டுக்கோடு வழிச்செல்வதும் «x + y - 3z - 5 = 0» என்ற தளத்திற்குச் செங்குத்தானதுமான தளத்தின் சமன்பாட்டைக் காண்க.")],
           [
               b("Form the plane family «(2x + 3y - z + 7) + \\lambda(x + y - 2z + 5) = 0», whose normal is «(2+\\lambda)\\hat{i} + (3+\\lambda)\\hat{j} + (-1-2\\lambda)\\hat{k}».",
                 "தளங்களின் தொகுதி «(2+\\lambda)x + (3+\\lambda)y + (-1-2\\lambda)z + (7+5\\lambda) = 0» என்க.",
                 r"(2+\lambda)(1) + (3+\lambda)(1) + (-1-2\lambda)(-3) = 0 \implies 8 + 8\lambda = 0 \implies \lambda = -1"),
               b("Substitute «\\lambda = -1» into the plane family.",
                 "«\\lambda = -1» எனப் பிரதியிடுக.",
                 r"(2x + 3y - z + 7) - (x + y - 2z + 5) = 0 \implies x + 2y + z + 2 = 0")
           ],
           [
               b("Check: normal «(1, 2, 1)» is orthogonal to «(1, 1, -3)» since «1(1) + 2(1) + 1(-3) = 0».",
                 "சரிபார்ப்பு: «(1, 2, 1) \\cdot (1, 1, -3) = 0».")
           ],
           b("The equation of the plane is", "தளத்தின் சமன்பாடு", r"x + 2y + z + 2 = 0")),

        # Example 6.55
        ex(55,
           [b("Find the image of the point whose position vector is «\\hat{i} + 2\\hat{j} + 3\\hat{k}» in the plane «\\vec{r}\\cdot(\\hat{i} + 2\\hat{j} + 4\\hat{k}) = 38».",
              "«\\hat{i} + 2\\hat{j} + 3\\hat{k}» என்ற நிலை வெக்டரைக் கொண்ட புள்ளியின் பிம்பப் புள்ளியை «\\vec{r}\\cdot(\\hat{i} + 2\\hat{j} + 4\\hat{k}) = 38» என்ற தளத்தில் காண்க.")],
           [
               b("Apply the reflection formula «\\vec{v} = \\vec{u} + \\dfrac{2[p - (\\vec{u}\\cdot\\vec{n})]}{|\\vec{n}|^2}\\vec{n}» with «\\vec{u} = \\hat{i}+2\\hat{j}+3\\hat{k}», «\\vec{n} = \\hat{i}+2\\hat{j}+4\\hat{k}», «p = 38».",
                 "பிம்பச் சூத்திரம் «\\vec{v} = \\vec{u} + \\dfrac{2[p - (\\vec{u}\\cdot\\vec{n})]}{|\\vec{n}|^2}\\vec{n}»-ஐப் பயன்படுத்துக.",
                 r"\begin{aligned} \vec{u}\cdot\vec{n} &= 1 + 4 + 12 = 17,\qquad |\vec{n}|^2 = 1 + 4 + 16 = 21 \\ \vec{v} &= (\hat{i}+2\hat{j}+3\hat{k}) + 2\left(\dfrac{38 - 17}{21}\right)(\hat{i}+2\hat{j}+4\hat{k}) \\ &= (\hat{i}+2\hat{j}+3\hat{k}) + 2(\hat{i}+2\hat{j}+4\hat{k}) = 3\hat{i} + 6\hat{j} + 11\hat{k} \end{aligned}")
           ],
           [
               b("The midpoint «\\frac{\\vec{u}+\\vec{v}}{2} = 2\\hat{i} + 4\\hat{j} + 7\\hat{k}» lies on the plane («2 + 8 + 28 = 38»), confirming it is the foot of the perpendicular.",
                 "நடுப்புள்ளி «2\\hat{i}+4\\hat{j}+7\\hat{k}» தளத்தில் அமைகிறது («2+8+28=38»); அதுவே செங்குத்தின் அடிப்புள்ளியாகும்.")
           ],
           b("The position vector of the image is", "பிம்பப் புள்ளியின் நிலை வெக்டர்",
             r"3\hat{i} + 6\hat{j} + 11\hat{k}"),
           figure=fig(
               "ex6-55-image-plane.svg",
               "Reflection of point P(1,2,3) across the plane x + 2y + 4z = 38 to image P'(3,6,11).",
               "x + 2y + 4z = 38 தளத்தில் புள்ளி P(1,2,3)-ன் பிம்பம் P'(3,6,11).",
               "Midpoint «M(2, 4, 7)» lies on the plane between «P» and its image «P^{\\prime}».",
               "«P» மற்றும் அதன் பிம்பம் «P^{\\prime}»-ன் நடுப்புள்ளி «M(2, 4, 7)» தளத்தில் உள்ளது."
           )),

        # Example 6.56
        ex(56,
           [b("Find the coordinates of the point where the straight line «\\vec{r} = (2\\hat{i} - \\hat{j} + 2\\hat{k}) + t(3\\hat{i} + 4\\hat{j} + 2\\hat{k})» intersects the plane «x - y + z - 5 = 0».",
              "«\\vec{r} = (2\\hat{i} - \\hat{j} + 2\\hat{k}) + t(3\\hat{i} + 4\\hat{j} + 2\\hat{k})» என்ற கோடு «x - y + z - 5 = 0» என்ற தளத்தை சந்திக்கும் புள்ளியின் ஆய அச்சுத் தூரங்களைக் காண்க.")],
           [
               b("Substitute the general point «(3t + 2,\\; 4t - 1,\\; 2t + 2)» on the line into the plane «x - y + z - 5 = 0».",
                 "கோட்டின் மீதான பொதுப் புள்ளி «(3t+2, 4t-1, 2t+2)»-ஐத் தளச் சமன்பாட்டில் பிரதியிடுக.",
                 r"(3t + 2) - (4t - 1) + (2t + 2) - 5 = 0 \implies t = 0"),
               b("Substitute «t = 0» back into the line equation.",
                 "«t = 0» எனப் பிரதியிடுக.",
                 r"\vec{r} = 2\hat{i} - \hat{j} + 2\hat{k} \implies (2, -1, 2)")
           ],
           [
               b("Since «\\vec{b}\\cdot\\vec{n} = 3 - 4 + 2 = 1 \\neq 0», the line is not parallel to the plane and meets it at the unique point «(2, -1, 2)».",
                 "«\\vec{b}\\cdot\\vec{n} = 1 \\neq 0» என்பதால் கோடு தளத்தை «(2, -1, 2)» என்ற தனித்த புள்ளியில் வெட்டுகிறது.")
           ],
           b("The point of intersection is", "வெட்டும் புள்ளி", r"(2, -1, 2)")),
    ]
