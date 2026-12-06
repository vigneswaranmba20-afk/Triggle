"""Chapter 10 Ordinary Differential Equations: Worked Examples 10.1–10.30 (2025 TN edition, Vol. 2)."""
from content import block as b, pair as p

INV = {
    1: (147, 155), 2: (152, 160), 3: (152, 160), 4: (153, 161), 5: (153, 161),
    6: (153, 162), 7: (156, 164), 8: (156, 164), 9: (156, 165), 10: (157, 165),
    11: (158, 167), 12: (159, 167), 13: (159, 168), 14: (160, 168), 15: (160, 169),
    16: (161, 170), 17: (163, 172), 18: (163, 173), 19: (164, 173), 20: (165, 174),
    21: (165, 174), 22: (167, 176), 23: (167, 177), 24: (168, 177), 25: (168, 178),
    26: (169, 178), 27: (170, 180), 28: (171, 181), 29: (172, 182), 30: (173, 183),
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
        id=f"g12-ch10-example-10.{n}",
        chapter=10,
        exercise="10.examples",
        kind="textbook-example",
        key=f"10.{n}",
        pages=p(en_p, ta_p),
        volume=2,
        pdfOffset=4,
        prompt=prompt,
        quick=quick,
        deep=deep,
        answer=answer,
        **extra,
    )


def records():
    return [
        # Example 10.1
        ex(1,
           [b("Determine the order and degree (if exists) of the following differential equations: (i) «\\dfrac{dy}{dx} = x + y + 5», (ii) «\\left(\\dfrac{d^4 y}{dx^4}\\right)^3 + 4\\left(\\dfrac{dy}{dx}\\right)^7 + 6y = 5\\cos 3x», (iii) «\\dfrac{d^2 y}{dx^2} + 3\\left(\\dfrac{dy}{dx}\\right)^2 = x^2 \\log\\left(\\dfrac{d^2 y}{dx^2}\\right)», (iv) «3\\left(\\dfrac{d^2 y}{dx^2}\\right) = \\left[4 + \\left(\\dfrac{dy}{dx}\\right)^2\\right]^{\\frac{3}{2}}», (v) «dy + (xy - \\cos x)\\,dx = 0».",
              "பின்வரும் வகைக்கெழுச் சமன்பாடுகளின் வரிசை மற்றும் படி (இருப்பின்) ஆகியவற்றைக் காண்க: (i) «\\dfrac{dy}{dx} = x + y + 5» (ii) «\\left(\\dfrac{d^4 y}{dx^4}\\right)^3 + 4\\left(\\dfrac{dy}{dx}\\right)^7 + 6y = 5\\cos 3x» (iii) «\\dfrac{d^2 y}{dx^2} + 3\\left(\\dfrac{dy}{dx}\\right)^2 = x^2 \\log\\left(\\dfrac{d^2 y}{dx^2}\\right)» (iv) «3\\left(\\dfrac{d^2 y}{dx^2}\\right) = \\left[4 + \\left(\\dfrac{dy}{dx}\\right)^2\\right]^{\\frac{3}{2}}» (v) «dy + (xy - \\cos x)\\,dx = 0».")],
           [
               b("Identify the highest-order derivative in each equation; clear fractional powers on derivatives before reading the degree, and mark degree undefined when derivatives appear inside transcendental functions.",
                 "ஒவ்வொரு சமன்பாட்டிலும் உயர்ந்த வரிசை வகைக்கெழுவைக் கண்டறிக; பின்ன அடுக்குகளை நீக்கிய பின் படி காண்க, விஞ்சிய சார்புகளுக்குள் வகைக்கெழு வந்தால் படி வரையறுக்கப்படவில்லை.",
                 r"\begin{aligned} \text{(i) } & \text{Order } 1,\; \text{Degree } 1 \\ \text{(ii) } & \text{Order } 4,\; \text{Degree } 3 \\ \text{(iii) } & \text{Order } 2,\; \text{Degree not defined (due to } \log y^{\prime\prime}\text{)} \\ \text{(iv) } & 9\left(\dfrac{d^2 y}{dx^2}\right)^2 = \left[4 + \left(\dfrac{dy}{dx}\right)^2\right]^3 \implies \text{Order } 2,\; \text{Degree } 2 \\ \text{(v) } & \dfrac{dy}{dx} + xy - \cos x = 0 \implies \text{Order } 1,\; \text{Degree } 1 \end{aligned}")
           ],
           [
               b("Degree is defined only when the differential equation can be written as a polynomial in its derivatives; in (iv) squaring removes the «3/2» fractional power, leaving «(y^{\\prime\\prime})^2».",
                 "வகைக்கெழுக்களில் பல்லுறுப்புக்கோவையாக எழுத முடிந்தால் மட்டுமே படி வரையறுக்கப்படும்; (iv)-இல் இருபுறமும் வர்க்கப்படுத்தும்போது «3/2» பின்ன அடுக்கு நீங்கி «(y^{\\prime\\prime})^2» கிடைக்கிறது.")
           ],
           b("(i) Order 1, Degree 1; (ii) Order 4, Degree 3; (iii) Order 2, Degree not defined; (iv) Order 2, Degree 2; (v) Order 1, Degree 1.",
             "(i) வரிசை 1, படி 1; (ii) வரிசை 4, படி 3; (iii) வரிசை 2, படி வரையறுக்கப்படவில்லை; (iv) வரிசை 2, படி 2; (v) வரிசை 1, படி 1.")),

        # Example 10.2
        ex(2,
           [b("Find the differential equation for the family of all straight lines passing through the origin.",
              "ஆதி வழியாகச் செல்லும் நேர்க்கோடுகளின் தொகுதியின் வகைக்கெழுச் சமன்பாட்டைக் காண்க.")],
           [
               b("Write «y = mx» (where «m» is an arbitrary constant) and differentiate with respect to «x».",
                 "«y = mx» («m» ஒரு மாறிலி) என எழுதி «x»-ஐப் பொறுத்து வகையிடுக.",
                 r"\begin{aligned} y &= mx \\ \dfrac{dy}{dx} &= m \implies y = x\dfrac{dy}{dx} \end{aligned}")
           ],
           [
               b("One arbitrary constant «m» produces a first-order differential equation; geometrically «\\frac{dy}{dx} = \\frac{y}{x}» states that the slope at «(x, y)» equals the ray slope from the origin.",
                 "ஒரு தன்னிச்சை மாறிலி «m» உள்ளதால் முதல் வரிசை வகைக்கெழுச் சமன்பாடு கிடைக்கிறது.")
           ],
           b("For a graph, «y = x\\dfrac{dy}{dx}». The differential form also covers the vertical line through the origin.",
             "சார்பு வரைபடத்திற்கு «y = x\\dfrac{dy}{dx}». ஆதிப்புள்ளி வழியே செல்லும் செங்குத்துக் கோட்டிற்கும் பின்வரும் வகையீட்டு வடிவம் பொருந்தும்.", r"x\,dy-y\,dx=0"),
           figure=fig(
               "ex10-2-lines.svg",
               "Family of straight lines y = mx passing through the origin O.",
               "ஆதிப்புள்ளி O வழியாகச் செல்லும் y = mx நேர்க்கோடுகளின் தொகுப்பு.",
               "Family of lines «y = mx» through the origin.",
               "ஆதிப்புள்ளி வழியே செல்லும் «y = mx» கோடுகள்."
           )),

        # Example 10.3
        ex(3,
           [b("Form the differential equation by eliminating the arbitrary constants «A» and «B» from «y = A\\cos x + B\\sin x».",
              "«y = A\\cos x + B\\sin x» எனும் சமன்பாட்டிலிருந்து «A», «B» எனும் மாறிலிகளை நீக்கி வகைக்கெழுச் சமன்பாட்டை உருவாக்குக.")],
           [
               b("Differentiate «y = A\\cos x + B\\sin x» twice with respect to «x».",
                 "«y = A\\cos x + B\\sin x»-ஐ «x»-ஐப் பொறுத்து இருமுறை வகையிடுக.",
                 r"\begin{aligned} \dfrac{dy}{dx} &= -A\sin x + B\cos x \\ \dfrac{d^2 y}{dx^2} &= -A\cos x - B\sin x = -y \implies \dfrac{d^2 y}{dx^2} + y = 0 \end{aligned}")
           ],
           [
               b("Two independent constants «A, B» lead to a second-order linear homogeneous ODE.",
                 "இரு தன்னிச்சை மாறிலிகள் «A, B» உள்ளதால் இரண்டாம் வரிசை நேரியல் சமப்படித்தான சமன்பாடு கிடைக்கிறது.")
           ],
           b("Differential equation:", "வகைக்கெழுச் சமன்பாடு:", r"\dfrac{d^2 y}{dx^2} + y = 0")),

        # Example 10.4
        ex(4,
           [b("Find the differential equation of the family of circles passing through the points «(a, 0)» and «(-a, 0)».",
              "«(a, 0)» மற்றும் «(-a, 0)» எனும் புள்ளிகள் வழியாகச் செல்லும் வட்டத் தொகுதியின் வகைக்கெழுச் சமன்பாட்டைக் காண்க.")],
           [
               b("The perpendicular bisector of the two distinct points is the y-axis. Write the circle with centre «(0,b)», expand, and differentiate.",
                 "கொடுக்கப்பட்ட வெவ்வேறு புள்ளிகளை இணைக்கும் கோட்டுத்துண்டின் மையக்குத்துக்கோடு y-அச்சு. மையம் «(0,b)» எனக் கொண்டு வட்டச் சமன்பாட்டை விரிவாக்கி வகையிடுக.",
                 "\\begin{aligned} x^2+(y-b)^2 &= a^2+b^2 \\\\ x^2+y^2-a^2 &= 2by \\\\ x+yy^{\\prime} &= by^{\\prime} \\end{aligned}"),
               b("Multiply the expanded equation by «y′» and the derivative equation by «2y». Their right sides agree.",
                 "விரிவாக்கிய சமன்பாட்டை «y′»-ஆலும் வகையிட்ட சமன்பாட்டை «2y»-ஆலும் பெருக்குக. இவற்றின் வலப்பக்கங்கள் சமம்.",
                 "(x^2+y^2-a^2)y^{\\prime}=2y(x+yy^{\\prime})")
           ],
           [
               b("Collect the terms containing «y′». This elimination also works at a horizontal tangent, where «y′=0».",
                 "«y′» உள்ள உறுப்புகளை ஒன்றுசேர்க்க. கிடைமட்டத் தொடுகோட்டில் «y′=0» ஆனாலும் இந்நீக்கல் முறை பொருந்தும்.")
           ],
           b("Differential equation:", "வகைக்கெழுச் சமன்பாடு:", r"(x^2 - y^2 - a^2)\dfrac{dy}{dx} - 2xy = 0")),

        # Example 10.5
        ex(5,
           [b("Find the differential equation of the family of parabolas «y^2 = 4ax», where «a» is an arbitrary constant.",
              "«y^2 = 4ax» எனும் பரவளையத் தொகுதியின் வகைக்கெழுச் சமன்பாட்டைக் காண்க. இங்கு «a» என்பது ஏதேனும் ஒரு மாறிலியாகும்.")],
           [
               b("Differentiate «y^2 = 4ax» with respect to «x» and eliminate «a».",
                 "«y^2 = 4ax»-ஐ «x»-ஐப் பொறுத்து வகையிட்டு «a»-ஐ நீக்குக.",
                 r"2y\dfrac{dy}{dx} = 4a \implies a = \dfrac{y}{2}\dfrac{dy}{dx} \implies y^2 = 4\left(\dfrac{y}{2}\dfrac{dy}{dx}\right)x \implies \dfrac{dy}{dx} = \dfrac{y}{2x}")
           ],
           [
               b("Assuming «x \\neq 0» and «y \\neq 0» (or writing «2x\\frac{dy}{dx} - y = 0»), the single parameter «a» is eliminated in one differentiation.",
                 "«2x\\frac{dy}{dx} - y = 0» எனவும் எழுதலாம்; ஒரு மாறிலி «a» ஒரு வகையிடலில் நீக்கப்படுகிறது.")
           ],
           b("Differential equation on each differentiable branch",
             "வகையிடத்தக்க ஒவ்வொரு கிளைக்குமான வகைக்கெழுச் சமன்பாடு",
             "2x\\dfrac{dy}{dx}-y=0")),

        # Example 10.6
        ex(6,
           [b("Find the differential equation of the family of all ellipses having foci on the «x»-axis and centre at the origin.",
              "«x»-அச்சின் மீது குவியங்களையும் ஆதிப்புள்ளியில் மையத்தையும் கொண்ட நீள்வட்டக் குடும்பத்தின் வகைக்கெழுச் சமன்பாட்டைக் காண்க.")],
           [
               b("Start from «\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1» («a > b») and differentiate twice.",
                 "«\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1» («a > b») சமன்பாட்டை இருமுறை வகையிடுக.",
                 r"\begin{aligned} \dfrac{x}{a^2} + \dfrac{y}{b^2}\dfrac{dy}{dx} &= 0 \\ \dfrac{1}{a^2} + \dfrac{1}{b^2}\left[y\dfrac{d^2 y}{dx^2} + \left(\dfrac{dy}{dx}\right)^2\right] &= 0 \end{aligned}"),
               b("Substitute «\\frac{1}{a^2}» from the second equation into the first and multiply by «b^2».",
                 "இரண்டாம் சமன்பாட்டிலிருந்து «\\frac{1}{a^2}»-ஐ முதல் சமன்பாட்டில் பிரதியிட்டு «b^2»-ஆல் பெருக்குக.",
                 r"xy\dfrac{d^2 y}{dx^2} + x\left(\dfrac{dy}{dx}\right)^2 - y\dfrac{dy}{dx} = 0")
           ],
           [
               b("Because there are two arbitrary constants «a» and «b», the resulting ODE has order 2.",
                 "«a, b» என இரு தன்னிச்சை மாறிலிகள் உள்ளதால் இரண்டாம் வரிசை வகைக்கெழுச் சமன்பாடு கிடைக்கிறது.")
           ],
           b("Differential equation:", "வகைக்கெழுச் சமன்பாடு:", r"xy\dfrac{d^2 y}{dx^2} + x\left(\dfrac{dy}{dx}\right)^2 - y\dfrac{dy}{dx} = 0")),

        # Example 10.7
        ex(7,
           [b("Show that «x^2 + y^2 = r^2», where «r» is a constant, is a solution of the differential equation «\\dfrac{dy}{dx} = -\\dfrac{x}{y}».",
              "«\\dfrac{dy}{dx} = -\\dfrac{x}{y}» எனும் வகைக்கெழுச் சமன்பாட்டின் தீர்வு «x^2 + y^2 = r^2» என நிறுவுக. இங்கு «r» என்பது மாறிலியாகும்.")],
           [
               b("Differentiate «x^2 + y^2 = r^2» implicitly with respect to «x».",
                 "«x^2 + y^2 = r^2»-ஐ «x»-ஐப் பொறுத்து உட்படு வகையிடல் செய்க.",
                 r"2x + 2y\dfrac{dy}{dx} = 0 \implies \dfrac{dy}{dx} = -\dfrac{x}{y}\quad (y \neq 0)")
           ],
           [
               b("Thus «x^2 + y^2 = r^2» satisfies the given differential equation on any interval where «y \\neq 0».",
                 "எனவே «y \\neq 0» எனும் இடத்தில் «x^2 + y^2 = r^2» கொடுக்கப்பட்ட சமன்பாட்டை நிறைவு செய்கிறது.")
           ],
           b("Verified: «x^2 + y^2 = r^2» is a solution of «\\dfrac{dy}{dx} = -\\dfrac{x}{y}».",
             "நிரூபிக்கப்பட்டது: «x^2 + y^2 = r^2» என்பது «\\dfrac{dy}{dx} = -\\dfrac{x}{y}»-இன் தீர்வாகும்.")),

        # Example 10.8
        ex(8,
           [b("Show that «y = mx + \\dfrac{7}{m}», «m \\neq 0», is a solution of the differential equation «xy^{\\prime} + \\dfrac{7}{y^{\\prime}} - y = 0».",
              "«y = mx + \\dfrac{7}{m}», «m \\neq 0» என்பது «xy^{\\prime} + \\dfrac{7}{y^{\\prime}} - y = 0» எனும் வகைக்கெழுச் சமன்பாட்டின் தீர்வாகும் எனக்காட்டுக.")],
           [
               b("Differentiate «y = mx + \\dfrac{7}{m}» with respect to «x» to get «y^{\\prime} = m», then substitute «y» and «y^{\\prime}».",
                 "«y = mx + \\dfrac{7}{m}»-ஐ வகையிட்டு «y^{\\prime} = m» எனப் பெற்று, «y» மற்றும் «y^{\\prime}»-ஐப் பிரதியிடுக.",
                 r"xy^{\prime} + \dfrac{7}{y^{\prime}} - y = xm + \dfrac{7}{m} - \left(mx + \dfrac{7}{m}\right) = 0")
           ],
           [
               b("This is a Clairaut-type differential equation; «y = mx + \\frac{7}{m}» is its general family of straight-line solutions.",
                 "இது கிளாரட் (Clairaut) வகைச் சமன்பாடாகும்; «y = mx + \\frac{7}{m}» அதன் பொதுத் தீர்வுக் குடும்பம்.")
           ],
           b("Verified: «y = mx + \\dfrac{7}{m}» satisfies «xy^{\\prime} + \\dfrac{7}{y^{\\prime}} - y = 0».",
             "நிரூபிக்கப்பட்டது: «y = mx + \\dfrac{7}{m}» என்பது கொடுக்கப்பட்ட சமன்பாட்டின் தீர்வாகும்.")),

        # Example 10.9
        ex(9,
           [b("Show that «y = 2(x^2 - 1) + C e^{-x^2}» is a solution of the differential equation «\\dfrac{dy}{dx} + 2xy - 4x^3 = 0».",
              "«y = 2(x^2 - 1) + C e^{-x^2}» என்பது «\\dfrac{dy}{dx} + 2xy - 4x^3 = 0» எனும் வகைக்கெழுச் சமன்பாட்டின் தீர்வாகும் எனக்காட்டுக.")],
           [
               b("Differentiate «y» with respect to «x» and substitute «\\frac{dy}{dx}» and «y» into the left-hand side.",
                 "«y»-ஐ «x»-ஐப் பொறுத்து வகையிட்டு, «\\frac{dy}{dx}» மற்றும் «y»-ஐ இடப்பக்கத்தில் பிரதியிடுக.",
                 r"\begin{aligned} \dfrac{dy}{dx} &= 4x - 2x C e^{-x^2} \\ \dfrac{dy}{dx} + 2xy - 4x^3 &= \left(4x - 2x C e^{-x^2}\right) + 2x\left[2(x^2-1) + C e^{-x^2}\right] - 4x^3 \\ &= 4x - 2x C e^{-x^2} + 4x^3 - 4x + 2x C e^{-x^2} - 4x^3 = 0 \end{aligned}")
           ],
           [
               b("All terms in «x» and «C e^{-x^2}» cancel identically for every «x \\in \\mathbb{R}».",
                 "அனைத்து உறுப்புகளும் «x \\in \\mathbb{R}» முழுமைக்கும் முழுமையாக நீங்கி பூச்சியமாகின்றன.")
           ],
           b("Verified: «y = 2(x^2 - 1) + C e^{-x^2}» is a solution.",
             "நிரூபிக்கப்பட்டது: «y = 2(x^2 - 1) + C e^{-x^2}» கொடுக்கப்பட்ட சமன்பாட்டின் தீர்வாகும்.")),

        # Example 10.10
        ex(10,
           [b("Show that «y = a\\cos(\\log x) + b\\sin(\\log x)», «x > 0», is a solution of the differential equation «x^2 y^{\\prime\\prime} + xy^{\\prime} + y = 0».",
              "«y = a\\cos(\\log x) + b\\sin(\\log x)», «x > 0» என்பது «x^2 y^{\\prime\\prime} + xy^{\\prime} + y = 0» எனும் வகைக்கெழுச் சமன்பாட்டின் தீர்வாகும் எனக்காட்டுக.")],
           [
               b("Differentiate once and multiply by «x».",
                 "ஒருமுறை வகையிட்டு «x»-ஆல் பெருக்குக.",
                 r"y^{\prime} = -\dfrac{a\sin(\log x)}{x} + \dfrac{b\cos(\log x)}{x} \implies xy^{\prime} = -a\sin(\log x) + b\cos(\log x)"),
               b("Differentiate again with respect to «x» and multiply by «x».",
                 "மீண்டும் «x»-ஐப் பொறுத்து வகையிட்டு «x»-ஆல் பெருக்குக.",
                 "xy^{\\prime\\prime} + y^{\\prime} = -\\dfrac{a\\cos(\\log x)}{x} - \\dfrac{b\\sin(\\log x)}{x} \\implies x^2 y^{\\prime\\prime} + xy^{\\prime} = -y \\implies x^2 y^{\\prime\\prime} + xy^{\\prime} + y = 0")
           ],
           [
               b("This is a Cauchy–Euler differential equation on «(0, \\infty)» where «\\log x» is defined.",
                 "இது «(0, \\infty)» இடைவெளியில் வரையறுக்கப்பட்ட காஷி–ஆய்லர் வகைக்கெழுச் சமன்பாடாகும்.")
           ],
           b("Verified: «y = a\\cos(\\log x) + b\\sin(\\log x)» satisfies «x^2 y^{\\prime\\prime} + xy^{\\prime} + y = 0».",
             "நிரூபிக்கப்பட்டது: கொடுக்கப்பட்ட சார்பு «x^2 y^{\\prime\\prime} + xy^{\\prime} + y = 0»-இன் தீர்வாகும்.")),

        # Example 10.11
        ex(11,
           [b("Solve «(1 + x^2)\\dfrac{dy}{dx} = 1 + y^2».",
              "தீர்க்க «(1 + x^2)\\dfrac{dy}{dx} = 1 + y^2».")],
           [
               b("Separate the variables and integrate both sides.",
                 "மாறிகளைப் பிரித்து இருபுறமும் தொகையிடுக.",
                 r"\dfrac{dy}{1 + y^2} = \dfrac{dx}{1 + x^2} \implies \tan^{-1} y = \tan^{-1} x + C"),
               b(r"The difference of the two principal angles is constant on each solution interval. Leaving the answer in this form also covers «y=-1/x» when «x\ne0».",
                 r"ஒவ்வொரு தீர்வு இடைவெளியிலும் இரு முதன்மைக் கோணங்களின் வேறுபாடு மாறிலி. இவ்வடிவம் «x\ne0» எனில் «y=-1/x» என்ற தீர்வையும் உள்ளடக்குகிறது.")
           ],
           [b(r"Taking tangents gives «y-x=a(1+xy)» when «\tan C» is finite. If «C=\pm\pi/2», the equivalent relation is «1+xy=0».",
              r"«\tan C» வரையறுக்கப்பட்டால் «y-x=a(1+xy)» கிடைக்கும். «C=\pm\pi/2» எனில் «1+xy=0» கிடைக்கும்.")],
           b("General solution", "பொதுத் தீர்வு", r"\tan^{-1} y-\tan^{-1}x=C")),

        # Example 10.12
        ex(12,
           [b("Find the particular solution of «(1 + x^3)\\,dy - x^2 y\\,dx = 0» satisfying the condition «y(1) = 2».",
              "«y(1) = 2» எனும் நிபந்தனையை நிறைவு செய்யும் «(1 + x^3)\\,dy - x^2 y\\,dx = 0» எனும் வகைக்கெழுச் சமன்பாட்டின் குறிப்பிட்டத் தீர்வு காண்க.")],
           [
               b("Separate variables (for «y \\neq 0» and «x \\neq -1») and integrate.",
                 "மாறிகளைப் பிரித்துத் தொகையிடுக.",
                 r"\dfrac{dy}{y} - \dfrac{x^2}{1 + x^3}\,dx = 0 \implies \log|y| - \dfrac{1}{3}\log|1 + x^3| = C_1 \implies y^3 = C(1 + x^3)"),
               b("Apply «y(1) = 2» to determine «C».",
                 "«y(1) = 2» எனப் பிரதியிட்டு «C»-ஐக் காண்க.",
                 r"2^3 = C(1 + 1^3) \implies 8 = 2C \implies C = 4 \implies y^3 = 4(1 + x^3)")
           ],
           [
               b("Checking back: differentiating «y^3 = 4(1 + x^3)» gives «3y^2 y^{\\prime} = 12x^2 \\implies y^{\\prime} = \\frac{4x^2}{y^2} = \\frac{x^2 y}{1+x^3}».",
                 "சரிபார்ப்பு: «y^3 = 4(1 + x^3)»-ஐ வகையிட «y^{\\prime} = \\frac{x^2 y}{1+x^3}» கிடைக்கிறது.")
           ],
           b("The solution interval containing «x=1» is «x>-1».",
             "«x=1» உள்ளடங்கிய தீர்வு இடைவெளி «x>-1».",
             "y^3 = 4(1 + x^3)")),

        # Example 10.13
        ex(13,
           [b("Solve «y^{\\prime} = \\sin^2(x - y + 1)».",
              "தீர்க்க: «y^{\\prime} = \\sin^2(x - y + 1)».")],
           [
               b("Substitute «z = x - y + 1», so «\\dfrac{dz}{dx} = 1 - \\dfrac{dy}{dx}».",
                 "«z = x - y + 1» எனப் பிரதியிட «\\dfrac{dz}{dx} = 1 - \\dfrac{dy}{dx}».",
                 r"\dfrac{dz}{dx} = 1 - \sin^2 z = \cos^2 z \implies \sec^2 z\,dz = dx"),
               b("Integrate both sides and substitute back «z = x - y + 1».",
                 "இருபுறமும் தொகையிட்டு «z = x - y + 1»-ஐ மீண்டும் பிரதியிடுக.",
                 r"\tan z = x + C \implies \tan(x - y + 1) = x + C")
           ],
           [
               b("Dividing by «\\cos^2 z» assumes «\\cos z \\neq 0»; the singular lines «x - y + 1 = (2k+1)\\frac{\\pi}{2}» satisfy «y^{\\prime} = 1 = \\sin^2(\\pm\\pi/2)» as well.",
                 "«\\cos^2 z = 0» ஆகும் கோடுகள் «x - y + 1 = (2k+1)\\frac{\\pi}{2}» ஆகியவையும் சமன்பாட்டை நிறைவு செய்யும் தனித் தீர்வுகளாகும்.")
           ],
           b(r"The constant-angle solutions are «x-y+1=(k+1/2)\pi», «k\in\mathbb Z». All other solutions satisfy", r"«x-y+1=(k+1/2)\pi», «k\in\mathbb Z» என்பவை மாறாக் கோணத் தீர்வுகள். ஏனைய தீர்வுகள் பின்வரும் தொடர்பை நிறைவு செய்கின்றன", r"\tan(x - y + 1) = x + C")),

        # Example 10.14
        ex(14,
           [b("Solve: «\\dfrac{dy}{dx} = \\sqrt{4x + 2y - 1}».",
              "தீர்க்க: «\\dfrac{dy}{dx} = \\sqrt{4x + 2y - 1}».")],
           [
               b("Put «z = 4x + 2y - 1», so «\\dfrac{dz}{dx} = 4 + 2\\dfrac{dy}{dx} = 4 + 2\\sqrt{z}».",
                 "«z = 4x + 2y - 1» எனப் பிரதியிட «\\dfrac{dz}{dx} = 4 + 2\\sqrt{z}».",
                 r"\dfrac{dz}{4 + 2\sqrt{z}} = dx"),
               b("Substitute «z = u^2» («dz = 2u\\,du») and integrate.",
                 "«z = u^2» («dz = 2u\\,du») எனப் பிரதியிட்டுத் தொகையிடுக.",
                 r"\int \dfrac{2u\,du}{4 + 2u} = \int \dfrac{u}{u + 2}\,du = \int \left(1 - \dfrac{2}{u + 2}\right)du = u - 2\log|u + 2| + C"),
               b("Substitute back «u = \\sqrt{z} = \\sqrt{4x + 2y - 1}».",
                 "«u = \\sqrt{4x + 2y - 1}» எனப் பிரதியிடுக.",
                 r"\sqrt{4x + 2y - 1} - 2\log\left(\sqrt{4x + 2y - 1} + 2\right) = x + C")
           ],
           [
               b("Domain requires «4x + 2y - 1 \\ge 0» so that «\\sqrt{4x+2y-1}» is real; since «u \\ge 0», «u + 2 > 0» automatically.",
                 "மெய்யெண் தீர்வுக்கு «4x + 2y - 1 \\ge 0» தேவை; «u \\ge 0» என்பதால் «u + 2 > 0» எப்போதும் மிகை.")
           ],
           b("General solution:", "பொதுத் தீர்வு:",
             r"\sqrt{4x + 2y - 1} - 2\log\left(\sqrt{4x + 2y - 1} + 2\right) = x + C")),

        # Example 10.15
        ex(15,
           [b("Solve: «\\dfrac{dy}{dx} = \\dfrac{x - y + 5}{2(x - y) + 7}».",
              "தீர்க்க: «\\dfrac{dy}{dx} = \\dfrac{x - y + 5}{2(x - y) + 7}».")],
           [
               b("Substitute «z = x - y», giving «\\dfrac{dy}{dx} = 1 - \\dfrac{dz}{dx}».",
                 "«z = x - y» எனப் பிரதியிட «\\dfrac{dy}{dx} = 1 - \\dfrac{dz}{dx}».",
                 r"1 - \dfrac{dz}{dx} = \dfrac{z + 5}{2z + 7} \implies \dfrac{dz}{dx} = 1 - \dfrac{z + 5}{2z + 7} = \dfrac{z + 2}{2z + 7}"),
               b("Separate variables, divide «2z + 7 = 2(z + 2) + 3», and integrate.",
                 "மாறிகளைப் பிரித்து «2z + 7 = 2(z + 2) + 3» என எழுதித் தொகையிடுக.",
                 r"\int \left(2 + \dfrac{3}{z + 2}\right)dz = \int dx \implies 2z + 3\log|z + 2| = x + C \implies 2(x - y) + 3\log|x - y + 2| = x + C")
           ],
           [
               b("Note «z = -2» («x - y = -2») is also a constant-«z» solution since «\\frac{dy}{dx} = \\frac{3}{3} = 1».",
                 "«x - y = -2» என்பதும் «\\frac{dy}{dx} = 1» நிறைவு செய்யும் ஒரு தனித் தீர்வாகும்.")
           ],
           b(r"«y=x+2» is also a solution. For «x-y\ne-2» and «2(x-y)+7\ne0», the solutions satisfy", r"«y=x+2» என்பதும் ஒரு தீர்வு. «x-y\ne-2», «2(x-y)+7\ne0» எனில் தீர்வுகள் பின்வரும் தொடர்பை நிறைவு செய்கின்றன", r"2(x - y) + 3\log|x - y + 2| = x + C")),

        # Example 10.16
        ex(16,
           [b("Solve: «\\dfrac{dy}{dx} = (3x + y + 4)^2».",
              "தீர்க்க: «\\dfrac{dy}{dx} = (3x + y + 4)^2».")],
           [
               b("Substitute «z = 3x + y + 4», so «\\dfrac{dy}{dx} = \\dfrac{dz}{dx} - 3».",
                 "«z = 3x + y + 4» எனப் பிரதியிட «\\dfrac{dy}{dx} = \\dfrac{dz}{dx} - 3».",
                 r"\dfrac{dz}{dx} = z^2 + 3 \implies \dfrac{dz}{z^2 + (\sqrt{3})^2} = dx"),
               b("Integrate both sides and substitute back «z = 3x + y + 4».",
                 "இருபுறமும் தொகையிட்டு «z = 3x + y + 4»-ஐப் பிரதியிடுக.",
                 r"\dfrac{1}{\sqrt{3}}\tan^{-1}\left(\dfrac{3x + y + 4}{\sqrt{3}}\right) = x + C")
           ],
           [
               b("Since «z^2 + 3 \\ge 3 > 0», no division-by-zero occurs anywhere.",
                 "«z^2 + 3 \\ge 3 > 0» என்பதால் பூச்சியத்தால் வகுத்தல் ஏற்படாது.")
           ],
           b("General solution:", "பொதுத் தீர்வு:", r"\dfrac{1}{\sqrt{3}}\tan^{-1}\left(\dfrac{3x + y + 4}{\sqrt{3}}\right) = x + C")),

        # Example 10.17
        ex(17,
           [b("Solve «(x^2 - 3y^2)\\,dx + 2xy\\,dy = 0».",
              "தீர்க்க: «(x^2 - 3y^2)\\,dx + 2xy\\,dy = 0».")],
           [
               b("Rewrite as «\\dfrac{dy}{dx} = \\dfrac{3y}{2x} - \\dfrac{x}{2y}» and substitute «y = vx», «\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}».",
                 "«\\dfrac{dy}{dx} = \\dfrac{3y}{2x} - \\dfrac{x}{2y}» என எழுதி «y = vx» எனப் பிரதியிடுக.",
                 r"v + x\dfrac{dv}{dx} = \dfrac{3v}{2} - \dfrac{1}{2v} \implies x\dfrac{dv}{dx} = \dfrac{v^2 - 1}{2v}"),
               b("Separate variables, integrate, and replace «v = \\frac{y}{x}».",
                 "மாறிகளைப் பிரித்துத் தொகையிட்டு «v = \\frac{y}{x}» எனப் பிரதியிடுக.",
                 r"\dfrac{2v}{v^2 - 1}\,dv = \dfrac{dx}{x} \implies \log|v^2 - 1| = \log|x| + \log C \implies \dfrac{y^2}{x^2} - 1 = kx \implies y^2 - x^2 = k x^3")
           ],
           [
               b("The choices «v=1» and «v=-1» give the two lines at «k=0». The original differential form also vanishes along the vertical line «x=0», where x cannot be used as the independent variable.",
                 "«v=1», «v=-1» எனில் «k=0»-க்குரிய இரு நேர்கோடுகள் கிடைக்கும். «x=0» என்ற செங்குத்துக் கோட்டிலும் மூல வகையீட்டு வடிவம் பூச்சியமாகிறது. அங்கு x-ஐச் சாரா மாறியாகப் பயன்படுத்த முடியாது.")
           ],
           b("The implicit family, together with the vertical solution «x=0», is",
             "«x=0» என்ற செங்குத்துத் தீர்வுடன் உட்படு வடிவத் தீர்வுக் குடும்பம்",
             "y^2 - x^2 = k x^3")),

        # Example 10.18
        ex(18,
           [b("Solve «\\left(y + \\sqrt{x^2 + y^2}\\right)dx - x\\,dy = 0», «y(1) = 0».",
              "தீர்க்க: «\\left(y + \\sqrt{x^2 + y^2}\\right)dx - x\\,dy = 0», «y(1) = 0».")],
           [
               b("Since «y(1) = 0», work on «x > 0» («\\sqrt{x^2} = x») and substitute «y = vx».",
                 "«y(1) = 0» என்பதால் «x > 0» («\\sqrt{x^2} = x») எனக் கொண்டு «y = vx» பிரதியிடுக.",
                 r"\dfrac{dy}{dx} = \dfrac{y}{x} + \sqrt{1 + \left(\dfrac{y}{x}\right)^2} \implies x\dfrac{dv}{dx} = \sqrt{1 + v^2} \implies \dfrac{dv}{\sqrt{1 + v^2}} = \dfrac{dx}{x}"),
               b("Integrate and apply «y(1) = 0».",
                 "தொகையிட்டு «y(1) = 0» நிபந்தனையைப் பயன்படுத்துக.",
                 r"\log\left|v + \sqrt{v^2 + 1}\right| = \log x + \log C \implies y + \sqrt{x^2 + y^2} = C x^2"),
               b("At «x = 1, y = 0»: «0 + 1 = C(1)^2 \\implies C = 1».",
                 "«x = 1, y = 0» எனில் «C = 1».")
           ],
           [
               b("On «x>0» the relation gives «y=(x^2-1)/2». This polynomial extends through zero: «y^{\\prime}=x» and «\\sqrt{x^2+y^2}=(x^2+1)/2», so it satisfies the original equation for every real x.",
                 "«x>0» எனில் இத்தொடர்பிலிருந்து «y=(x^2-1)/2» கிடைக்கும். இப்பல்லுறுப்புச் சார்பை பூச்சியம் வழியாகவும் நீட்டிக்கலாம். «y^{\\prime}=x», «\\sqrt{x^2+y^2}=(x^2+1)/2» என்பதால் அனைத்து மெய் x-க்கும் மூலச் சமன்பாடு பொருந்துகிறது.")
           ],
           b("A particular solution satisfying «y(1)=0» is",
             "«y(1)=0» என்ற நிபந்தனையை நிறைவு செய்யும் ஒரு சிறப்புத் தீர்வு",
             "y=\\dfrac{x^2-1}{2}")),

        # Example 10.19
        ex(19,
           [b("Solve «(2x + 3y)\\,dx + (y - x)\\,dy = 0».",
              "தீர்வு காண்க: «(2x + 3y)\\,dx + (y - x)\\,dy = 0».")],
           [
               b("Write «\\dfrac{dy}{dx} = \\dfrac{2x + 3y}{x - y}» and substitute «y = vx».",
                 "«\\dfrac{dy}{dx} = \\dfrac{2x + 3y}{x - y}» என எழுதி «y = vx» பிரதியிடுக.",
                 r"v + x\dfrac{dv}{dx} = \dfrac{2 + 3v}{1 - v} \implies x\dfrac{dv}{dx} = \dfrac{v^2 + 2v + 2}{1 - v}"),
               b("Separate variables, split the numerator, and integrate.",
                 "மாறிகளைப் பிரித்துத் தொகுதியைப் பகுத்துத் தொகையிடுக.",
                 r"-\dfrac{1}{2}\left[\dfrac{2v + 2}{v^2 + 2v + 2} - \dfrac{4}{(v+1)^2 + 1}\right]dv = \dfrac{dx}{x}"),
               b("Integrate and replace «v = \\frac{y}{x}».",
                 "தொகையிட்டு «v = \\frac{y}{x}» எனப் பிரதியிடுக.",
                 r"\log\left|y^2 + 2xy + 2x^2\right| - 4\tan^{-1}\left(\dfrac{x + y}{x}\right) = k")
           ],
           [
               b("The quadratic «(v+1)^2+1» is positive. On an arc crossing «x=0» away from the origin, use a continuous polar angle of the point «(x,x+y)» in place of the principal arctangent. Its tangent is «(x+y)/x» wherever «x\\ne0».",
                 "«(v+1)^2+1» எப்போதும் மிகை. ஆதிப்புள்ளி தவிர வேறு இடத்தில் «x=0»-ஐக் கடக்கும் வில் ஒன்றில், முதன்மைத் தலைகீழ் டேன்ஜென்டுக்குப் பதிலாக «(x,x+y)» என்ற புள்ளியின் தொடர் துருவக் கோணத்தைப் பயன்படுத்தலாம். «x\\ne0» எனில் அதன் டேன்ஜென்ட் «(x+y)/x».")
           ],
           b("General solution:", "பொதுத் தீர்வு:", r"\log\left|y^2 + 2xy + 2x^2\right| - 4\tan^{-1}\left(\dfrac{x + y}{x}\right) = k")),

        # Example 10.20
        ex(20,
           [b("Solve «\\left(y^2 + x^2\\dfrac{dy}{dx}\\right) = xy\\dfrac{dy}{dx}».",
              "தீர்வு காண்க: «\\left(y^2 + x^2\\dfrac{dy}{dx}\\right) = xy\\dfrac{dy}{dx}».")],
           [
               b("Rewrite as «\\dfrac{dy}{dx} = \\dfrac{y^2}{xy - x^2}» and substitute «y = vx».",
                 "«\\dfrac{dy}{dx} = \\dfrac{y^2}{xy - x^2}» என எழுதி «y = vx» பிரதியிடுக.",
                 r"v + x\dfrac{dv}{dx} = \dfrac{v^2}{v - 1} \implies x\dfrac{dv}{dx} = \dfrac{v}{v - 1} \implies \left(1 - \dfrac{1}{v}\right)dv = \dfrac{dx}{x}"),
               b("Integrate and replace «v = \\frac{y}{x}».",
                 "தொகையிட்டு «v = \\frac{y}{x}» எனப் பிரதியிடுக.",
                 r"v - \log|v| = \log|x| + \log C \implies \dfrac{y}{x} = \log|Cy| \implies y = k e^{y/x}")
           ],
           [
               b("Note «y = 0» (from «v = 0») corresponds to «k = 0» in «y = k e^{y/x}».",
                 "«y = 0» என்ற தீர்வு «k = 0» எனும்போது «y = k e^{y/x}»-இல் அடங்கும்.")
           ],
           b("General solution:", "பொதுத் தீர்வு:", r"y = k e^{y/x}")),

        # Example 10.21
        ex(21,
           [b("Solve «(1 + 2e^{x/y})\\,dx + 2e^{x/y}\\left(1 - \\dfrac{x}{y}\\right)dy = 0».",
              "தீர்வு காண்க: «(1 + 2e^{x/y})\\,dx + 2e^{x/y}\\left(1 - \\dfrac{x}{y}\\right)dy = 0».")],
           [
               b("Since «y» is in the denominator, work where «y\\ne0». Use the product and chain rules to differentiate «2y e^{x/y}».",
                 "பகுதியில் «y» இருப்பதால் «y\\ne0». பெருக்கல் விதியையும் சங்கிலி விதியையும் பயன்படுத்தி «2y e^{x/y}»-இன் வகையீட்டைக் காண்க.",
                 r"d(2y e^{x/y})=2e^{x/y}\,dy+2ye^{x/y}\left(\frac{dx}{y}-\frac{x}{y^2}\,dy\right)"),
               b("Collect the coefficients of «dx» and «dy». Adding «dx» gives exactly the left side of the question.",
                 "«dx», «dy» ஆகியவற்றின் கெழுக்களைத் தொகுத்து «dx»-ஐக் கூட்டினால் வினாவின் இடப்பக்கம் கிடைக்கிறது.",
                 r"d(x+2ye^{x/y})=(1+2e^{x/y})\,dx+2e^{x/y}(1-x/y)\,dy=0")
           ],
           [
               b("A quantity whose differential is zero stays constant along a solution curve. Its constant value may also be zero.",
                 "தீர்வு வளைவில் ஒரு கோவையின் வகையீடு பூச்சியம் எனில் அதன் மதிப்பு மாறிலியாகும். அந்த மாறிலி பூச்சியமாகவும் இருக்கலாம்.")
           ],
           b("General solution:", "பொதுத் தீர்வு:", r"2ye^{x/y} + x = k")),

        # Example 10.22
        ex(22,
           [b("Solve «\\dfrac{dy}{dx} + 2y = e^{-x}».",
              "தீர்வு காண்க: «\\dfrac{dy}{dx} + 2y = e^{-x}».")],
           [
               b("This is linear in «y» with «P = 2» and «Q = e^{-x}». Find the integrating factor.",
                 "இது «y»-இல் நேரியல் சமன்பாடு; «P = 2», «Q = e^{-x}». தொகையீட்டுக் காரணி காண்க.",
                 r"\text{I.F.} = e^{\int 2\,dx} = e^{2x}"),
               b("Multiply by «e^{2x}» and integrate.",
                 "«e^{2x}»-ஆல் பெருக்கித் தொகையிடுக.",
                 r"y e^{2x} = \int e^{-x} e^{2x}\,dx + C = e^x + C \implies y = e^{-x} + C e^{-2x}")
           ],
           [
               b("Check: «y^{\\prime} + 2y = (-e^{-x} - 2Ce^{-2x}) + 2(e^{-x} + Ce^{-2x}) = e^{-x}».",
                 "சரிபார்ப்பு: «y^{\\prime} + 2y = e^{-x}».")
           ],
           b("General solution:", "பொதுத் தீர்வு:", r"y = e^{-x} + C e^{-2x}")),

        # Example 10.23
        ex(23,
           [b("Solve «\\left[y(1 - x\\tan x) + x^2\\cos x\\right]dx - x\\,dy = 0».",
              "தீர்வு காண்க: «\\left[y(1 - x\\tan x) + x^2\\cos x\\right]dx - x\\,dy = 0».")],
           [
               b("Divide by «x\\,dx» («x \\neq 0») to write in standard linear form «\\dfrac{dy}{dx} + Py = Q».",
                 "«x\\,dx»-ஆல் வகுத்து திட்ட நேரியல் வடிவம் «\\dfrac{dy}{dx} + Py = Q»-இல் எழுதுக.",
                 r"\dfrac{dy}{dx} + \left(\tan x - \dfrac{1}{x}\right)y = x\cos x"),
               b("Choose an integrating factor whose logarithmic derivative equals the coefficient of «y». Multiply the equation by it and integrate.",
                 "«y»-இன் கெழுவே மடக்கை வகைக்கெழுவாக அமையும் ஒரு தொகையீட்டுக் காரணியைத் தேர்ந்து, அதனால் பெருக்கித் தொகையிடுக.",
                 r"\begin{aligned} \mu &= \dfrac{1}{x\cos x},\qquad \frac{\mu'}{\mu}=\tan x-\frac1x \\ \dfrac{y}{x\cos x} &= \int (x\cos x)\dfrac{1}{x\cos x}\,dx + C = x + C \implies y = x^2\cos x + Cx\cos x \end{aligned}")
           ],
           [
               b("The integrating factor needs «x\\ne0» and «\\cos x\\ne0». The final expression also satisfies the original undivided equation at «x=0», where it gives «y=0».",
                 "தொகையீட்டுக் காரணிக்கு «x\\ne0», «\\cos x\\ne0» தேவை. இறுதிக் கோவை «x=0»-இல் «y=0» எனத் தருவதால் வகுக்கப்படாத மூலச் சமன்பாடு அங்கும் நிறைவடைகிறது.")
           ],
           b("General solution:", "பொதுத் தீர்வு:", r"y = x^2\cos x + Cx\cos x")),

        # Example 10.24
        ex(24,
           [b("Solve: «\\dfrac{dy}{dx} + 2y\\cot x = 3x^2\\operatorname{cosec}^2 x».",
              "தீர்வு காண்க: «\\dfrac{dy}{dx} + 2y\\cot x = 3x^2\\operatorname{cosec}^2 x».")],
           [
               b("Identify «P = 2\\cot x», «Q = 3x^2\\operatorname{cosec}^2 x» and compute the integrating factor.",
                 "«P = 2\\cot x», «Q = 3x^2\\operatorname{cosec}^2 x» எனக் கொண்டு தொகையீட்டுக் காரணியைக் காண்க.",
                 r"\text{I.F.} = e^{\int 2\cot x\,dx} = e^{2\log|\sin x|} = \sin^2 x"),
               b("Multiply by «\\sin^2 x» and integrate.",
                 "«\\sin^2 x»-ஆல் பெருக்கித் தொகையிடுக.",
                 r"y\sin^2 x = \int 3x^2\operatorname{cosec}^2 x \cdot \sin^2 x\,dx + C = \int 3x^2\,dx + C = x^3 + C")
           ],
           [
               b("Check: differentiating «y\\sin^2 x = x^3 + C» gives «y^{\\prime}\\sin^2 x + 2y\\sin x\\cos x = 3x^2», which divides by «\\sin^2 x» to recover the ODE.",
                 "சரிபார்ப்பு: «y\\sin^2 x = x^3 + C»-ஐ வகையிட்டு «\\sin^2 x»-ஆல் வகுத்தால் மூலச் சமன்பாடு கிடைக்கிறது.")
           ],
           b("General solution:", "பொதுத் தீர்வு:", r"y\sin^2 x = x^3 + C")),

        # Example 10.25
        ex(25,
           [b("Solve «(1 + x^3)\\dfrac{dy}{dx} + 6x^2 y = 1 + x^2».",
              "தீர்வு காண்க: «(1 + x^3)\\dfrac{dy}{dx} + 6x^2 y = 1 + x^2».")],
           [
               b("Divide by «1 + x^3» («x \\neq -1») and compute the integrating factor.",
                 "«1 + x^3»-ஆல் வகுத்து தொகையீட்டுக் காரணியைக் காண்க.",
                 r"\dfrac{dy}{dx} + \dfrac{6x^2}{1+x^3}y = \dfrac{1+x^2}{1+x^3},\qquad \text{I.F.} = e^{\int \frac{6x^2}{1+x^3}\,dx} = e^{2\log|1+x^3|} = (1+x^3)^2"),
               b("Multiply by «(1 + x^3)^2» and integrate.",
                 "«(1 + x^3)^2»-ஆல் பெருக்கித் தொகையிடுக.",
                 r"\begin{aligned} y(1 + x^3)^2 &= \int (1 + x^2)(1 + x^3)\,dx + C = \int (1 + x^2 + x^3 + x^5)\,dx + C \\ &= x + \dfrac{x^3}{3} + \dfrac{x^4}{4} + \dfrac{x^6}{6} + C \end{aligned}")
           ],
           [
               b("At «x=-1» the original equation requires «6y=2». Only «C=11/12» cancels the double zero in the denominator. That solution extends through the point with «y(-1)=1/3».",
                 "«x=-1» எனில் மூலச் சமன்பாடு «6y=2» எனக் கொடுக்கிறது. «C=11/12» எனில் மட்டுமே பகுதியின் இரட்டைப் பூச்சியம் நீங்கும். அத்தீர்வை «y(-1)=1/3» என அப்புள்ளி வழியாக நீட்டிக்கலாம்.")
           ],
           b("General solution:", "பொதுத் தீர்வு:",
             r"y(1 + x^3)^2 = x + \dfrac{x^3}{3} + \dfrac{x^4}{4} + \dfrac{x^6}{6} + C")),

        # Example 10.26
        ex(26,
           [b("Solve «y e^y\\,dx = (y^3 + 2x e^y)\\,dy».",
              "தீர்வு காண்க: «y e^y\\,dx = (y^3 + 2x e^y)\\,dy».")],
           [
               b("Rewrite as a linear differential equation in «x» with respect to «y» («y \\neq 0»): «\\dfrac{dx}{dy} - \\dfrac{2}{y}x = y^2 e^{-y}».",
                 "«y»-ஐப் பொறுத்து «x»-இல் நேரியல் சமன்பாடாக எழுதுக: «\\dfrac{dx}{dy} - \\dfrac{2}{y}x = y^2 e^{-y}».",
                 r"\text{I.F.} = e^{\int -\frac{2}{y}\,dy} = e^{-2\log|y|} = \dfrac{1}{y^2}"),
               b("Multiply by «\\frac{1}{y^2}» and integrate with respect to «y».",
                 "«\\frac{1}{y^2}»-ஆல் பெருக்கி «y»-ஐப் பொறுத்துத் தொகையிடுக.",
                 r"\dfrac{x}{y^2} = \int y^2 e^{-y}\left(\dfrac{1}{y^2}\right)dy + C = \int e^{-y}\,dy + C = -e^{-y} + C \implies x = -y^2 e^{-y} + Cy^2")
           ],
           [
               b("Switching the independent variable from «x» to «y» turns a non-linear ODE in «y(x)» into a simple linear ODE in «x(y)».",
                 "சாரா மாறியை «x»-இலிருந்து «y»-க்கு மாற்றுவதால் நேரியலற்ற சமன்பாடு எளிய நேரியல் சமன்பாடாக மாறுகிறது.")
           ],
           b(r"The original differential form also admits the line «y=0». For «y\ne0» the solution is", r"மூல வகைக்கெழுச் சமன்பாட்டிற்கு «y=0» என்ற நேர்கோடும் தீர்வாகும். «y\ne0» எனில் தீர்வு", r"x = -y^2 e^{-y} + C y^2")),

        # Example 10.27
        ex(27,
           [b("The growth of a population is proportional to the number present. If the population of a colony doubles in 50 years, in how many years will the population become triple?",
              "பொருளின் இருப்பின் பெருக்கமானது அதில் காணப்படும் பொருளின் இருப்பின் எண்ணிக்கையின் விகிதமாக அமைகின்றது. பொருளின் இருப்பு 50 ஆண்டுகளில் இரு மடங்காகிறது எனில், எத்தனை ஆண்டுகளில் பொருளின் இருப்பு மும்மடங்காகும்?")],
           [
               b("Model «\\dfrac{dx}{dt} = kx» («k > 0») with «x(0) = x_0», giving «x(t) = x_0 e^{kt}».",
                 "«\\dfrac{dx}{dt} = kx» («k > 0») மற்றும் «x(0) = x_0» எனில் «x(t) = x_0 e^{kt}».",
                 r"x(50) = 2x_0 \implies e^{50k} = 2 \implies k = \dfrac{1}{50}\log 2 \implies x(t) = x_0 2^{t/50}"),
               b("Set «x(t_1) = 3x_0» and solve for «t_1».",
                 "«x(t_1) = 3x_0» எனப் பிரதியிட்டு «t_1»-ஐக் காண்க.",
                 r"2^{t_1/50} = 3 \implies \dfrac{t_1}{50}\log 2 = \log 3 \implies t_1 = 50\left(\dfrac{\log 3}{\log 2}\right)\text{ years}")
           ],
           [
               b("Numerically, «50\\frac{\\log 3}{\\log 2} \\approx 79.25» years.",
                 "எண் மதிப்பாக «50\\frac{\\log 3}{\\log 2} \\approx 79.25» ஆண்டுகள் ஆகும்.")
           ],
           b("Time to triple:", "மும்மடங்காகும் காலம்:", r"50\left(\dfrac{\log 3}{\log 2}\right)\text{ years}")),

        # Example 10.28
        ex(28,
           [b("A radioactive isotope has an initial mass «200\\text{ mg}», After two years it is decreased by «50\\text{ mg}». Find the expression for the amount of the isotope remaining at any time. What is its half-life? (half-life means the time taken for the radioactivity of a specified isotope to fall to half its original value).",
              "ஆரம்பத்தில் ஒரு கதிரியக்க ஐசோடோப்பின் நிறை 200 மி.கி. ஆகும். 2 வருடங்களுக்குப் பின்னர் அதன் நிறை 50 மி.கி. குறைந்து உள்ளது. «t» நேரத்தில் மீதமுள்ள ஐசோடோப்பின் நிறைக்கான சமன்பாட்டைக் காண்க. அதன் அரை ஆயுட்காலம் எவ்வளவு? (ஒரு குறிப்பிட்ட கதிரியக்க ஐசோடோப்பின் ஆரம்ப அளவு பாதியாகக் குறைய ஆகும் கால அளவு அரை ஆயுட்காலம் எனப்படும்).")],
           [
               b("Solve «\\dfrac{dA}{dt} = -kA» («k > 0») with «A(0) = 200» and «A(2) = 200 - 50 = 150».",
                 "«\\dfrac{dA}{dt} = -kA» («k > 0») என்பதில் «A(0) = 200», «A(2) = 150» எனப் பிரதியிடுக.",
                 r"\begin{aligned} A(t) &= 200 e^{-kt} \\ 150 &= 200 e^{-2k} \implies e^{2k} = \dfrac{4}{3} \implies k = \dfrac{1}{2}\log\left(\dfrac{4}{3}\right) \\ A(t) &= 200 e^{-\frac{t}{2}\log(4/3)} \end{aligned}"),
               b("Find the half-life «t_h» where «A(t_h) = 100\\text{ mg}».",
                 "«A(t_h) = 100\\text{ மி.கி}» எனும்போது அரை ஆயுட்காலம் «t_h»-ஐக் காண்க.",
                 r"100 = 200 e^{-k t_h} \implies -k t_h = \log\left(\dfrac{1}{2}\right) \implies t_h = \dfrac{2\log\left(\frac{1}{2}\right)}{\log\left(\frac{3}{4}\right)}\text{ years}")
           ],
           [
               b("Note «\\frac{2\\log(1/2)}{\\log(3/4)} = \\frac{2\\log 2}{\\log(4/3)} \\approx 4.819» years; both numerator and denominator in the textbook form are negative, giving a positive half-life.",
                 "«\\frac{2\\log(1/2)}{\\log(3/4)} = \\frac{2\\log 2}{\\log(4/3)} \\approx 4.819» ஆண்டுகள் ஆகும்.")
           ],
           b("Amount and half-life:", "எஞ்சிய அளவு மற்றும் அரை ஆயுட்காலம்:",
             r"A(t) = 200 e^{-\frac{t}{2}\log(4/3)}\text{ mg},\qquad t_h = \dfrac{2\log\left(\frac{1}{2}\right)}{\log\left(\frac{3}{4}\right)}\text{ years}")),

        # Example 10.29
        ex(29,
           [b("In a murder investigation, a corpse was found by a detective at exactly 8 p.m. Being alert, the detective also measured the body temperature and found it to be «70^\\circ\\text{F}». Two hours later, the detective measured the body temperature again and found it to be «60^\\circ\\text{F}». If the room temperature is «50^\\circ\\text{F}», and assuming that the body temperature of the person before death was «98.6^\\circ\\text{F}», at what time did the murder occur? «[\\log(2.43) = 0.88789;\\; \\log(0.5) = -0.69315]»",
              "ஒரு துப்பறிவாளர் ஒரு கொலைக்கான புலன் விசாரணையின் போது, ஒருவரின் உயிரற்ற உடலை சரியாக பிற்பகல் 8 மணிக்கு காண்கிறார். முன்னெச்சரிக்கையாக துப்பறிவாளர் அவ்வுடலின் வெப்பநிலையை அளந்து «70^\\circ\\text{F}» எனக் குறித்துக் கொள்கிறார். 2 மணி நேரம் கழித்து அந்த உடலின் வெப்பநிலை «60^\\circ\\text{F}» ஆக இருப்பதைக் காண்கிறார். உடல் இருந்த அறையின் வெப்பநிலை «50^\\circ\\text{F}» ஆகும். மற்றும் இறப்பதற்கு முன்பு அந்நபரின் உடல் வெப்பநிலை «98.6^\\circ\\text{F}» எனில், அந்நபர் கொலை செய்யப்பட்ட நேரம் என்னவாக இருந்திருக்கும்? «[\\log(2.43) = 0.88789;\\; \\log(0.5) = -0.69315]»")],
           [
               b("Let «t = 0» at 8 p.m. By Newton’s law of cooling, «\\dfrac{dT}{dt} = k(T - 50)», giving «T(t) = 50 + C_1 e^{kt}».",
                 "இரவு 8 மணியை «t = 0» என்க. நியூட்டனின் குளிர்வு விதிப்படி «\\dfrac{dT}{dt} = k(T - 50)» என்பதால் «T(t) = 50 + C_1 e^{kt}».",
                 r"\begin{aligned} T(0) = 70 &\implies C_1 = 20 \\ T(2) = 60 &\implies 10 = 20 e^{2k} \implies k = \dfrac{1}{2}\log\left(\dfrac{1}{2}\right) \\ T(t) &= 50 + 20\left(\dfrac{1}{2}\right)^{t/2} \end{aligned}"),
               b("Solve «T(t) = 98.6» for «t».",
                 "«T(t) = 98.6» எனப் பிரதியிட்டு «t»-ஐக் காண்க.",
                 r"98.6 - 50 = 20\left(\dfrac{1}{2}\right)^{t/2} \implies \left(\dfrac{1}{2}\right)^{t/2} = \dfrac{48.6}{20} = 2.43 \implies t = 2\dfrac{\log(2.43)}{\log(0.5)} \approx -2.56\text{ hours}")
           ],
           [
               b("Since «t \\approx -2.56» hours is about 2 hours 34 minutes before 8:00 p.m., the murder occurred at approximately 5:26 p.m. (stated as about 5:30 p.m. in the textbook).",
                 "«t \\approx -2.56» மணி என்பது இரவு 8 மணிக்கு சுமார் 2 மணி 34 நிமிடம் முன், அதாவது சுமார் மாலை 5:26 மணி ஆகும்.")
           ],
           b("At about 5:26 p.m. («t \\approx -2.56» hours before 8 p.m.).",
             "சுமார் மாலை 5:26 மணிக்கு (இரவு 8 மணிக்கு «t \\approx -2.56» மணி நேரம் முன்).")),

        # Example 10.30
        ex(30,
           [b("A tank contains 1000 litres of water in which 100 grams of salt is dissolved. Brine (Brine is a high-concentration solution of salt (usually sodium chloride) in water) runs in a rate of 10 litres per minute, and each litre contains 5 grams of dissolved salt. The mixture of the tank is kept uniform by stirring. Brine runs out at 10 litres per minute. Find the amount of salt at any time «t».",
              "ஒரு தொட்டியில் உள்ள 1000 லிட்டர் நீரில் 100 கிராம் உப்பு கரைந்துள்ளது. பிரைன் என்பது அடர்ந்த அடர்த்திக் கொண்ட உப்புக் கரைசலாகும். வழக்கமாக சோடியம் குளோரைடு கரைசலாகும். பிரைன் ஒரு நிமிடத்திற்கு 10 லிட்டர் வீதம் உட்புகுத்தப்படுகிறது. மேலும், ஒவ்வொரு லிட்டர் நீரிலும் 5 கிராம் உப்பு கரைந்துள்ளது. தொட்டியில் உள்ள நீரானது தொடர்ந்து கலக்கப்பட்டு சீராக வைக்கப்பட்டுள்ளது. பிரைன் ஒரு நிமிடத்திற்கு 10 லிட்டர் வீதம் வெளியேறுகிறது. «t» நேரத்தில் தொட்டியில் உள்ள உப்பின் அளவைக் காண்க.")],
           [
               b("Since inflow and outflow rates are both «10\\text{ L/min}», the volume stays constant at «1000\\text{ L}». Form the balance ODE for «x(t)» grams of salt.",
                 "உள்வரும் மற்றும் வெளியேறும் வீதங்கள் இரண்டும் «10\\text{ L/min}» என்பதால் கன அளவு «1000\\text{ L}» மாறாது. உப்பின் அளவு «x(t)»-க்கான சமன்பாட்டை எழுதுக.",
                 r"\dfrac{dx}{dt} = (10 \times 5) - 10\left(\dfrac{x}{1000}\right) = 50 - 0.01x = -0.01(x - 5000)"),
               b("Separate variables, integrate, and apply «x(0) = 100».",
                 "மாறிகளைப் பிரித்துத் தொகையிட்டு «x(0) = 100»-ஐப் பயன்படுத்துக.",
                 r"\begin{aligned} \dfrac{dx}{x - 5000} &= -0.01\,dt \implies \log|x - 5000| = -0.01t + K \\ x(t) &= 5000 + C e^{-0.01t},\quad C=\pm e^K \\ x(0) = 100 &\implies 100 = 5000 + C \implies C = -4900 \\ x(t) &= 5000 - 4900 e^{-0.01t}\text{ grams} \end{aligned}")
           ],
           [
               b("As «t \\to \\infty», «x(t) \\to 5000\\text{ g}», matching the steady-state concentration «5\\text{ g/L} \\times 1000\\text{ L}».",
                 "«t \\to \\infty» எனும்போது உப்பின் அளவு நிலையான சமநிலை மதிப்பான «5000\\text{ கிராம்}»-ஐ அடைகிறது.")
           ],
           b("Amount of salt at time «t»:", "«t» நேரத்தில் உப்பின் அளவு:", r"x(t) = 5000 - 4900 e^{-0.01t}\text{ g}"),
           figure=fig(
               "ex10-30-tank.svg",
               "Mixing tank containing 1000 L brine with 50 g/min salt inflow and 0.01x(t) g/min outflow.",
               "1000 லிட்டர் உப்புக் கரைசல் கொண்ட கலவைத் தொட்டி; உள்வரவு 50 g/min, வெளிச்செலவு 0.01x(t) g/min.",
               "Brine inflow and outflow balance in the «1000\\text{ L}» tank.",
               "«1000\\text{ L}» தொட்டியில் உள்வரும் மற்றும் வெளியேறும் உப்புக் கரைசல்."
           )),
    ]
