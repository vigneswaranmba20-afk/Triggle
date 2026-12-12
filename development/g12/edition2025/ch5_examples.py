"""Chapter 5 Two Dimensional Analytical Geometry - II: Worked Examples 5.1–5.41 (2025 TN edition, Vol. 1)."""
from content import block as b, pair as p

INV = {
    1: (175, 192), 2: (175, 192), 3: (175, 193), 4: (176, 193), 5: (177, 194),
    6: (177, 194), 7: (177, 195), 8: (178, 195), 9: (178, 195), 10: (178, 196),
    11: (181, 199), 12: (181, 199), 13: (181, 199), 14: (184, 202), 15: (187, 205),
    16: (192, 210), 17: (192, 210), 18: (192, 210), 19: (192, 210), 20: (193, 211),
    21: (193, 211), 22: (194, 212), 23: (194, 212), 24: (195, 213), 25: (195, 213),
    26: (195, 213), 27: (196, 214), 28: (199, 217), 29: (205, 223), 30: (205, 224),
    31: (208, 227), 32: (209, 228), 33: (209, 228), 34: (210, 228), 35: (210, 229),
    36: (210, 229), 37: (211, 230), 38: (211, 230), 39: (212, 231), 40: (212, 232),
    41: (213, 232),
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
        id=f"g12-ch5-example-5.{n}",
        chapter=5,
        exercise="5.examples",
        kind="textbook-example",
        key=f"5.{n}",
        pages=p(en_p, ta_p),
        prompt=prompt,
        quick=quick,
        deep=deep,
        answer=answer,
        **extra,
    )


def records():
    return [
        # Example 5.1
        ex(1,
           [b("Find the general equation of a circle with centre «(-3, -4)» and radius «3» units.",
              "மையம் «(-3, -4)» மற்றும் ஆரம் «3» அலகுகள் கொண்ட வட்டத்தின் பொதுவடிவச் சமன்பாடு காண்க.")],
           [
               b("Substitute «(h, k) = (-3, -4)» and «r = 3» into «(x - h)^2 + (y - k)^2 = r^2» and expand.",
                 "«(x - h)^2 + (y - k)^2 = r^2»-இல் «(h, k) = (-3, -4)», «r = 3» எனப் பிரதியிட்டு விரிக்க.",
                 r"\begin{aligned} (x + 3)^2 + (y + 4)^2 &= 3^2 \\ x^2 + 6x + 9 + y^2 + 8y + 16 &= 9 \\ x^2 + y^2 + 6x + 8y + 16 &= 0 \end{aligned}")
           ],
           [
               b("The standard form «(x+3)^2 + (y+4)^2 = 9» directly shows the centre and radius, while expanding gives the general form «x^2 + y^2 + 2gx + 2fy + c = 0» with «g=3, f=4, c=16».",
                 "திட்ட வடிவம் மையத்தையும் ஆரத்தையும் நேரடியாகக் காட்டுகிறது; விரித்தால் பொது வடிவம் «g=3, f=4, c=16» உடன் கிடைக்கும்.")
           ],
           b("The general equation is", "பொதுச் சமன்பாடு", r"x^2 + y^2 + 6x + 8y + 16 = 0")),

        # Example 5.2
        ex(2,
           [b("Find the equation of the circle described on the chord «3x + y + 5 = 0» of the circle «x^2 + y^2 = 16» as diameter.",
              "«x^2 + y^2 = 16» என்ற வட்டத்தின் நாண் «3x + y + 5 = 0»-ஐ விட்டமாகக் கொண்ட வட்டத்தின் சமன்பாடு காண்க.")],
           [
               b("Any circle passing through the intersection of «x^2 + y^2 - 16 = 0» and «3x + y + 5 = 0» has the form «x^2 + y^2 - 16 + \\lambda(3x + y + 5) = 0».",
                 "இரு வடிவங்களின் வெட்டுப்புள்ளிகள் வழிச் செல்லும் வட்டம் «x^2 + y^2 - 16 + \\lambda(3x + y + 5) = 0» வடிவில் அமையும்.",
                 r"x^2 + y^2 + 3\lambda x + \lambda y + (5\lambda - 16) = 0"),
               b("Its centre «\\left(-\\dfrac{3\\lambda}{2}, -\\dfrac{\\lambda}{2}\\right)» must lie on the diameter «3x + y + 5 = 0».",
                 "இதன் மையம் «\\left(-\\dfrac{3\\lambda}{2}, -\\dfrac{\\lambda}{2}\\right)» விட்டம் «3x + y + 5 = 0» மீது அமையும்.",
                 r"3\left(-\dfrac{3\lambda}{2}\right) + \left(-\dfrac{\lambda}{2}\right) + 5 = 0 \implies -5\lambda + 5 = 0 \implies \lambda = 1"),
               b("Substitute «\\lambda = 1» back into the family equation.",
                 "«\\lambda = 1» எனப் பிரதியிடுக.",
                 r"x^2 + y^2 + 3x + y - 11 = 0")
           ],
           [
               b("Using the circle-line family avoids finding the irrational intersection endpoints of the chord and yields the circle in one linear equation for «\\lambda».",
                 "வட்டம்-கோடு தொகுதியைப் பயன்படுத்துவதால் நாணின் விகிதமுறா முனைப்புள்ளிகளைக் காணாமலே «\\lambda»-வை எளிதில் பெறலாம்.")
           ],
           b("The equation of the circle is", "வட்டத்தின் சமன்பாடு", r"x^2 + y^2 + 3x + y - 11 = 0")),

        # Example 5.3
        ex(3,
           [b("Determine whether «x + y - 1 = 0» is the equation of a diameter of the circle «x^2 + y^2 - 6x + 4y + c = 0» for all possible values of «c».",
              "«x^2 + y^2 - 6x + 4y + c = 0» என்ற வட்டத்திற்கு «c»-ன் எல்லா மதிப்புகளுக்கும் «x + y - 1 = 0» என்ற நேர்க்கோடு விட்டமாக அமையுமா எனத் தீர்மானிக்க.")],
           [
               b("Read the centre of «x^2 + y^2 - 6x + 4y + c = 0» using «(-g, -f)».",
                 "«x^2 + y^2 - 6x + 4y + c = 0»-ன் மையம் «(-g, -f)»-ஐக் காண்க.",
                 r"2g = -6,\; 2f = 4 \implies \text{Centre } C = (3, -2)"),
               b("Substitute «(3, -2)» into «x + y - 1 = 0» and check the radius condition «g^2 + f^2 - c > 0».",
                 "மையம் «(3, -2)»-ஐ «x + y - 1 = 0»-இல் பிரதியிட்டு ஆர நிபந்தனையைச் சரிபார்க்க.",
                 r"3 + (-2) - 1 = 0,\qquad r^2 = 3^2 + (-2)^2 - c = 13 - c > 0 \iff c < 13")
           ],
           [
               b("The centre «(3, -2)» lies on «x + y - 1 = 0» regardless of «c», so for every real circle («c < 13»), «x + y - 1 = 0» is a diameter. (For «c = 13» it is a point circle, and for «c > 13» no real circle exists.)",
                 "«c»-ஐப் பொருட்படுத்தாமல் மையம் «(3, -2)» கோட்டின் மீது உள்ளது; எனவே மெய் வட்டம் அமையும் எல்லா «c < 13» மதிப்புகளுக்கும் இது விட்டமாகும்.")
           ],
           b("Yes, «x + y - 1 = 0» is a diameter for all «c < 13» (all values forming a real circle).",
             "ஆம், மெய் வட்டத்தை உருவாக்கும் அனைத்து «c < 13» மதிப்புகளுக்கும் «x + y - 1 = 0» ஒரு விட்டமாகும்.")),

        # Example 5.4
        ex(4,
           [b("Find the general equation of the circle whose diameter is the line segment joining the points «(-4, -2)» and «(1, 1)».",
              "«(-4, -2)» மற்றும் «(1, 1)» என்ற புள்ளிகளை விட்டத்தின் முனைகளாகக் கொண்ட வட்டத்தின் பொதுச் சமன்பாடு காண்க.")],
           [
               b("Apply the diameter form «(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0».",
                 "விட்ட வடிவச் சமன்பாடு «(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0»-ஐப் பயன்படுத்துக.",
                 r"\begin{aligned} (x + 4)(x - 1) + (y + 2)(y - 1) &= 0 \\ x^2 + 3x - 4 + y^2 + y - 2 &= 0 \\ x^2 + y^2 + 3x + y - 6 &= 0 \end{aligned}")
           ],
           [
               b("For any point «P(x, y)» on the circle, the angle in a semicircle is «90^\\circ», so the vectors «\\overrightarrow{AP}» and «\\overrightarrow{BP}» are orthogonal and their dot product is zero.",
                 "அரைவட்டத்தில் அமையும் கோணம் «90^\\circ» என்பதால் «\\overrightarrow{AP} \\cdot \\overrightarrow{BP} = 0» என்ற நிபந்தனையிலிருந்து இச்சமன்பாடு கிடைக்கிறது.")
           ],
           b("The general equation is", "பொதுச் சமன்பாடு", r"x^2 + y^2 + 3x + y - 6 = 0")),

        # Example 5.5
        ex(5,
           [b("Examine the position of the point «(2, 3)» with respect to the circle «x^2 + y^2 - 6x - 8y + 12 = 0».",
              "«x^2 + y^2 - 6x - 8y + 12 = 0» என்ற வட்டத்தைப் பொறுத்து «(2, 3)» என்ற புள்ளியின் நிலையை ஆராய்க.")],
           [
               b("Evaluate «S_1 = x_1^2 + y_1^2 - 6x_1 - 8y_1 + 12» at «(x_1, y_1) = (2, 3)».",
                 "«(x_1, y_1) = (2, 3)» என «S_1 = x_1^2 + y_1^2 - 6x_1 - 8y_1 + 12»-இல் பிரதியிடுக.",
                 r"S_1 = 2^2 + 3^2 - 6(2) - 8(3) + 12 = 4 + 9 - 12 - 24 + 12 = -11 < 0")
           ],
           [
               b("Here «S_1 = d^2 - r^2 = -11 < 0», meaning the distance from centre «(3, 4)» to «(2, 3)» is «\\sqrt{2}», which is less than the radius «\\sqrt{13}».",
                 "«S_1 = d^2 - r^2 = -11 < 0» என்பதால் மையம் «(3, 4)»-லிருந்து «(2, 3)» வரை உள்ள தொலைவு «\\sqrt{2} < \\sqrt{13}»; எனவே புள்ளி வட்டத்தினுள் உள்ளது.")
           ],
           b("The point «(2, 3)» lies inside the circle.", "«(2, 3)» என்ற புள்ளி வட்டத்திற்கு உள்ளே அமைந்துள்ளது.")),

        # Example 5.6
        ex(6,
           [b("The line «3x + 4y - 12 = 0» meets the coordinate axes at «A» and «B». Find the equation of the circle drawn on «AB» as diameter.",
              "«3x + 4y - 12 = 0» என்ற நேர்க்கோடு ஆய அச்சுகளை «A» மற்றும் «B» என்ற புள்ளிகளில் சந்திக்கின்றது. கோட்டுத்துண்டு «AB»-ஐ விட்டமாகக் கொண்ட வட்டத்தின் சமன்பாடு காண்க.")],
           [
               b("Find the intercepts «A» (set «y = 0») and «B» (set «x = 0»).",
                 "«y = 0» என «A»-வையும் «x = 0» என «B»-யையும் காண்க.",
                 r"A = (4, 0),\qquad B = (0, 3)"),
               b("Use the diameter form «(x - 4)(x - 0) + (y - 0)(y - 3) = 0».",
                 "விட்ட வடிவத்தில் பிரதியிடுக.",
                 r"x(x - 4) + y(y - 3) = 0 \implies x^2 + y^2 - 4x - 3y = 0")
           ],
           [
               b("Because «OA \\perp OB», the origin «(0, 0)» lies on the circle («0 + 0 - 0 - 0 = 0»).",
                 "«OA \\perp OB» என்பதால் ஆதிப்புள்ளி «(0, 0)» இவ்விட்ட வட்டத்தின் மீது அமையும்.")
           ],
           b("The equation of the circle is", "வட்டத்தின் சமன்பாடு", r"x^2 + y^2 - 4x - 3y = 0")),

        # Example 5.7
        ex(7,
           [b("A line «3x + 4y + 10 = 0» cuts a chord of length «6» units on a circle with centre of the circle «(2, 1)». Find the equation of the circle in general form.",
              "ஒரு நேர்க்கோடு «3x + 4y + 10 = 0», மையம் «(2, 1)» உள்ள ஒரு வட்டத்தில் «6» அலகுகள் நீளமுள்ள ஒரு நாணை வெட்டுகின்றது. அந்த வட்டத்தின் பொதுச் சமன்பாடு காண்க.")],
           [
               b("Find the perpendicular distance «d» from the centre «(2, 1)» to «3x + 4y + 10 = 0».",
                 "மையம் «(2, 1)»-லிருந்து «3x + 4y + 10 = 0»-க்கு உள்ள செங்குத்துத் தொலைவு «d» காண்க.",
                 r"d = \dfrac{|3(2) + 4(1) + 10|}{\sqrt{3^2 + 4^2}} = \dfrac{20}{5} = 4"),
               b("By the right triangle formed by radius «r», half-chord «3», and distance «d = 4», compute «r^2» and write the circle equation.",
                 "ஆரம் «r», அரை நாண் «3», தொலைவு «d = 4» ஆகியவற்றால் உருவாகும் செங்கோண முக்கோணத்திலிருந்து «r^2» காண்க.",
                 r"\begin{aligned} r^2 &= 4^2 + 3^2 = 25 \\ (x - 2)^2 + (y - 1)^2 &= 25 \\ x^2 + y^2 - 4x - 2y - 20 &= 0 \end{aligned}")
           ],
           [
               b("The perpendicular from the centre bisects the chord of length 6 into two segments of length 3, giving the «3\\text{-}4\\text{-}5» Pythagorean triple.",
                 "மையத்திலிருந்து நாணிற்கு வரையப்படும் செங்குத்துக்கோடும் நாணை 3 அலகுகளாக இருசமக்கூறிடும்.")
           ],
           b("The general equation is", "பொதுச் சமன்பாடு", r"x^2 + y^2 - 4x - 2y - 20 = 0"),
           figure=fig("ex5-7-textbook.svg",
                      "The radius, half-chord and perpendicular form a 3–4–5 triangle.", "ஆரம், அரைநாண், மையத்திலிருந்து வரையும் செங்குத்து ஆகியவை 3–4–5 முக்கோணத்தை உருவாக்குகின்றன.",
                      "Fig. 5.11. The radius, half-chord and perpendicular form a 3–4–5 triangle.", "படம் 5.11. ஆரம், அரைநாண், மையத்திலிருந்து வரையும் செங்குத்து ஆகியவை 3–4–5 முக்கோணத்தை உருவாக்குகின்றன.")),

        # Example 5.8
        ex(8,
           [b("A circle of radius «3» units touches both the axes. Find the equations of all possible circles formed in the general form.",
              "ஆரம் «3» அலகுகள் கொண்ட ஒரு வட்டம் ஆய அச்சுகளைத் தொட்டுச் செல்கின்றவாறு உருவாகும் அனைத்து வட்டங்களின் பொதுச் சமன்பாடுகளையும் காண்க.")],
           [
               b("Since each circle has radius «3» and touches both axes, its centre is «(\\pm 3, \\pm 3)» in one of the four quadrants.",
                 "ஆரம் «3» கொண்டு இரு அச்சுகளையும் தொடுவதால் மையம் நான்கு காற்பகுதிகளில் «(\\pm 3, \\pm 3)» ஆக இருக்கும்.",
                 r"\begin{aligned} (x \mp 3)^2 + (y \mp 3)^2 &= 3^2 \\ x^2 + y^2 \pm 6x \pm 6y + 9 &= 0 \end{aligned}")
           ],
           [
               b("Expanding all four sign combinations gives: «x^2+y^2-6x-6y+9=0», «x^2+y^2+6x-6y+9=0», «x^2+y^2+6x+6y+9=0», and «x^2+y^2-6x+6y+9=0».",
                 "நான்கு குறி சேர்க்கைகளும் நான்கு காற்பகுதிகளில் உள்ள வட்டங்களைத் தருகின்றன.")
           ],
           b("The four equations are", "நான்கு வட்டங்களின் சமன்பாடுகள்", r"x^2 + y^2 \pm 6x \pm 6y + 9 = 0"),
           figure=fig(
               "ex5-8-four-circles.svg",
               "Four circles of radius 3 tangent to both axes with centres at (3,3), (-3,3), (-3,-3), and (3,-3).",
               "இரு அச்சுகளையும் தொடும் ஆரம் 3 கொண்ட நான்கு வட்டங்கள்.",
               "Four circles of radius «3» touching both coordinate axes.",
               "இரு அச்சுகளையும் தொடும் ஆரம் «3» கொண்ட நான்கு வட்டங்கள்."
           )),

        # Example 5.9
        ex(9,
           [b("Find the centre and radius of the circle «3x^2 + (a + 1)y^2 + 6x - 9y + a + 4 = 0».",
              "ஒரு வட்டத்தின் சமன்பாடு «3x^2 + (a + 1)y^2 + 6x - 9y + a + 4 = 0» எனில் அதன் மையம், ஆரம் காண்க.")],
           [
               b("For a circle, the coefficients of «x^2» and «y^2» must be equal, which determines «a».",
                 "வட்டச் சமன்பாட்டில் «x^2» மற்றும் «y^2»-ன் கெழுக்கள் சமம் என்பதால் «a»-வைக் காண்க.",
                 r"3 = a + 1 \implies a = 2"),
               b("Substitute «a = 2», divide by «3» to put in standard general form, and extract centre and radius.",
                 "«a = 2» எனப் பிரதியிட்டு «3»-ஆல் வகுத்து மையம் மற்றும் ஆரம் காண்க.",
                 r"\begin{aligned} 3x^2 + 3y^2 + 6x - 9y + 6 &= 0 \\ x^2 + y^2 + 2x - 3y + 2 &= 0 \\ \text{Centre } = (-g, -f) = \left(-1, \dfrac{3}{2}\right),\qquad r &= \sqrt{1 + \dfrac{9}{4} - 2} = \dfrac{\sqrt{5}}{2} \end{aligned}")
           ],
           [
               b("Always divide by the common leading coefficient «3» before reading «2g = 2», «2f = -3», and «c = 2».",
                 "«2g, 2f, c» மதிப்புகளை எடுப்பதற்கு முன் சமன்பாட்டைப் பொதுக் கெழு «3»-ஆல் வகுக்க வேண்டும்.")
           ],
           b("Centre and radius:", "மையம் மற்றும் ஆரம்:",
             r"\text{Centre } = \left(-1, \dfrac{3}{2}\right),\qquad r = \dfrac{\sqrt{5}}{2}")),

        # Example 5.10
        ex(10,
           [b("Find the equation of the circle passing through the points «(1, 1)», «(2, -1)», and «(3, 2)».",
              "«(1, 1)», «(2, -1)», மற்றும் «(3, 2)» என்ற மூன்று புள்ளிகள் வழிச்செல்லும் வட்டத்தின் சமன்பாடு காண்க.")],
           [
               b("Substitute the three points into «x^2 + y^2 + 2gx + 2fy + c = 0» to form a linear system in «g, f, c».",
                 "மூன்று புள்ளிகளையும் «x^2 + y^2 + 2gx + 2fy + c = 0»-இல் பிரதியிட்டு சமன்பாடுகளை அமைக்க.",
                 r"\begin{aligned} 2g + 2f + c &= -2 \\ 4g - 2f + c &= -5 \\ 6g + 4f + c &= -13 \end{aligned}"),
               b("Eliminate «c» by subtracting the second equation from the first and third, then solve for «g, f, c».",
                 "«c»-ஐ நீக்கி «g, f, c» மதிப்புகளைக் காண்க.",
                 r"\begin{aligned} -2g + 4f &= 3 \\ 2g + 6f &= -8 \end{aligned} \implies 10f = -5 \implies f = -\dfrac{1}{2},\; g = -\dfrac{5}{2},\; c = 4"),
               b("Substitute «g, f, c» back into the general circle equation.",
                 "«g, f, c» மதிப்புகளைப் பிரதியிடுக.",
                 r"x^2 + y^2 - 5x - y + 4 = 0")
           ],
           [
               b("Quick check: «1+1-5-1+4=0», «4+1-10+1+4=0», and «9+4-15-2+4=0», confirming all three points lie on the circle.",
                 "சரிபார்ப்பு: மூன்று புள்ளிகளும் «x^2 + y^2 - 5x - y + 4 = 0»-ஐ நிறைவு செய்கின்றன.")
           ],
           b("The equation of the circle is", "வட்டத்தின் சமன்பாடு", r"x^2 + y^2 - 5x - y + 4 = 0")),

        # Example 5.11
        ex(11,
           [b("Find the equations of the tangent and normal to the circle «x^2 + y^2 = 25» at «P(-3, 4)».",
              "«x^2 + y^2 = 25» என்ற வட்டத்திற்கு «P(-3, 4)»-இல் தொடுகோடு மற்றும் செங்கோட்டுச் சமன்பாடுகளைக் காண்க.")],
           [
               b("Verify «(-3)^2 + 4^2 = 25» so «P» lies on the circle. Apply «xx_1 + yy_1 = a^2» for the tangent and «xy_1 - yx_1 = 0» for the normal.",
                 "«(-3)^2 + 4^2 = 25» என்பதால் «P» வட்டத்தின் மீது உள்ளது. தொடுகோடு «xx_1 + yy_1 = a^2» மற்றும் செங்கோடு «xy_1 - yx_1 = 0» சூத்திரங்களைப் பயன்படுத்துக.",
                 r"\begin{aligned} \text{Tangent: } & x(-3) + y(4) = 25 \implies 3x - 4y + 25 = 0 \\ \text{Normal: } & x(4) - y(-3) = 0 \implies 4x + 3y = 0 \end{aligned}")
           ],
           [
               b("The normal to a circle at any point always passes through its centre «(0, 0)» and is perpendicular to the tangent (slopes «-\\tfrac{4}{3}» and «\\tfrac{3}{4}»).",
                 "வட்டத்தின் செங்கோடு எப்போதும் மையம் «(0, 0)» வழியாகச் செல்லும் மற்றும் தொடுகோட்டிற்குச் செங்குத்தானது.")
           ],
           b("Tangent and normal equations:", "தொடுகோடு மற்றும் செங்கோட்டுச் சமன்பாடுகள்:",
             r"\text{Tangent: } 3x - 4y + 25 = 0,\qquad \text{Normal: } 4x + 3y = 0")),

        # Example 5.12
        ex(12,
           [b("If «y = 4x + c» is a tangent to the circle «x^2 + y^2 = 9», find «c».",
              "«y = 4x + c» என்ற நேர்க்கோடு «x^2 + y^2 = 9» என்ற வட்டத்தின் தொடுகோடு எனில் «c»-ன் மதிப்புக் காண்க.")],
           [
               b("Apply the tangency condition «c^2 = a^2(1 + m^2)» with «a^2 = 9» and «m = 4».",
                 "தொடுகோட்டு நிபந்தனை «c^2 = a^2(1 + m^2)»-இல் «a^2 = 9», «m = 4» எனப் பிரதியிடுக.",
                 r"c^2 = 9(1 + 4^2) = 9(17) \implies c = \pm 3\sqrt{17}")
           ],
           [
               b("Equivalently, the perpendicular distance from the centre «(0, 0)» to «4x - y + c = 0» equals the radius «3»: «|c|/\\sqrt{17} = 3».",
                 "மையம் «(0, 0)»-லிருந்து கோட்டிற்கு உள்ள செங்குத்துத் தொலைவு ஆரம் «3»-க்குச் சமம்.")
           ],
           b("The values of «c» are", "«c»-ன் மதிப்புகள்", r"c = \pm 3\sqrt{17}")),

        # Example 5.13
        ex(13,
           [b("A road bridge over an irrigation canal has two semi-circular vents each with a span of 20 m and supporting pillars of width 2 m. Use Fig. 5.16 to write the equations that represent the semi-circular vents.",
              "பாசன வாய்க்கால் மீது அமைந்த சாலையில் 20 மீ அகலமுடைய இரண்டு அரைவட்ட வளைவு நீர்வழிகள் அமைக்கப்பட்டன. அவற்றின் துணைத்தூண்களின் அகலம் 2 மீ. படம் 5.16-ஐப் பயன்படுத்தி அந்த வளைவுகளின் மாதிரிக்கான சமன்பாடுகளைக் காண்க.")],
           [
               b("Place the origin at the outer left edge of the first pillar along the water level («x»-axis). Each vent has radius «r = 10\\text{ m}».",
                 "முதல் தூணின் இடது வெளி விளிம்பை ஆதிப்புள்ளியாகவும் நீர்மட்டத்தை «x»-அச்சாகவும் கொள்க. ஒவ்வொரு போக்கின் ஆரமும் «r = 10\\text{ மீ}».",
                 r"\begin{aligned} O_1 &= (2 + 10, 0) = (12, 0) \\ O_2 &= (2 + 20 + 2 + 10, 0) = (34, 0) \end{aligned}"),
               b("Write both upper semicircle equations («y > 0»):",
                 "இரு மேல் அரைவட்டச் சமன்பாடுகளையும் («y > 0») எழுதுக:",
                 r"\begin{aligned} \text{Vent 1: } & (x - 12)^2 + y^2 = 10^2 \implies x^2 + y^2 - 24x + 44 = 0,\; y > 0 \\ \text{Vent 2: } & (x - 34)^2 + y^2 = 10^2 \implies x^2 + y^2 - 68x + 1056 = 0,\; y > 0 \end{aligned}")
           ],
           [
               b("The points above water have «y>0». Include the two endpoints at water level by using «y\\ge 0» for the whole arch.",
                 "நீர்மட்டத்திற்கு மேலுள்ள புள்ளிகளில் «y>0». நீர்மட்டத்திலுள்ள இரு முனைகளையும் சேர்த்து முழு அரைவட்டத்தை எழுத «y\\ge 0» என்க.")
           ],
           b("The equations of the two semi-circular vents are", "இரு அரைவட்டப் போக்குகளின் சமன்பாடுகள்",
             r"x^2 + y^2 - 24x + 44 = 0,\; y > 0 \quad\text{and}\quad x^2 + y^2 - 68x + 1056 = 0,\; y > 0"),
           figure=fig(
               "ex5-13-bridge-vents.svg",
               "Road bridge with two semi-circular vents of span 20m and 2m pillars, centres O1(12,0) and O2(34,0).",
               "20மீ அகலமுள்ள இரு அரைவட்டப் போக்குகளும் 2மீ தூண்களும் கொண்ட சாலைப் பாலம்.",
               "Coordinate setup with centres «O_1(12, 0)» and «O_2(34, 0)», radius «10\\text{ m}».",
               "மையங்கள் «O_1(12, 0)» மற்றும் «O_2(34, 0)», ஆரம் «10\\text{ மீ}» கொண்ட ஆய அமைப்பு."
           )),

        # Example 5.14
        ex(14,
           [b("Find the length of the latus rectum of the parabola «y^2 = 4ax».",
              "பரவளையம் «y^2 = 4ax»-ன் செவ்வகல நீளம் காண்க.")],
           [
               b("The latus rectum is the focal chord perpendicular to the axis of symmetry, passing through the focus «(a, 0)».",
                 "செவ்வகலம் என்பது குவியம் «(a, 0)» வழியாகச் சென்று சமச்சீர் அச்சுக்குச் செங்குத்தாக உள்ள நாண் ஆகும்.",
                 r"x = a \implies y^2 = 4a(a) = 4a^2 \implies y = \pm 2a"),
               b("The endpoints are «L(a, 2a)» and «L^{\\prime}(a, -2a)», so the length is «2a - (-2a) = 4a».",
                 "முனைப்புள்ளிகள் «L(a, 2a)» மற்றும் «L^{\\prime}(a, -2a)»; எனவே நீளம் «4a».",
                 r"LL^{\prime} = 2a - (-2a) = 4a")
           ],
           [
               b("With focal distance «a>0», each of the parabolas «y^2=\\pm4ax» and «x^2=\\pm4ay» has latus rectum length «4a».",
                 "முனைக்கும் குவியத்திற்கும் இடையே உள்ள தொலைவு «a>0». «y^2=\\pm4ax» அல்லது «x^2=\\pm4ay» பரவளையத்தின் செவ்வகல நீளம் «4a».")
           ],
           b("The length of the latus rectum is", "செவ்வகல நீளம்", r"4a"),
           figure=fig("ex5-14-latus-rectum.svg",
                      "The chord through the focus joins (a, −2a) to (a, 2a).",
                      "குவியம் வழிச் செல்லும் நாண் (a, −2a), (a, 2a) ஆகிய புள்ளிகளை இணைக்கிறது.",
                      "Fig. 5.18. The chord through the focus joins (a, −2a) to (a, 2a).",
                      "படம் 5.18. குவியம் வழிச் செல்லும் நாண் (a, −2a), (a, 2a) ஆகிய புள்ளிகளை இணைக்கிறது.")),

        # Example 5.15
        ex(15,
           [b("Find the length of Latus rectum of the ellipse «\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1».",
              "நீள்வட்டம் «\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1»-ன் செவ்வகல நீளம் காண்க.")],
           [
               b("For a horizontal major axis, substitute «x = ae» (the focus lies at «(ae, 0)» with «b^2 = a^2(1 - e^2)») into the ellipse equation.",
                 "நெட்டச்சு கிடைமட்டமாக இருந்தால், குவியம் «(ae, 0)»-இல் «x = ae» என நீள்வட்டச் சமன்பாட்டில் பிரதியிடுக.",
                 r"\dfrac{a^2 e^2}{a^2} + \dfrac{y^2}{b^2} = 1 \implies \dfrac{y^2}{b^2} = 1 - e^2 = \dfrac{b^2}{a^2} \implies y = \pm\dfrac{b^2}{a}"),
               b("The latus rectum joins «\\left(ae, \\dfrac{b^2}{a}\\right)» and «\\left(ae, -\\dfrac{b^2}{a}\\right)», giving total length «\\dfrac{2b^2}{a}».",
                 "செவ்வகல நீளம் இரு முனைகளுக்கும் இடையேயான தொலைவு «\\dfrac{2b^2}{a}» ஆகும்.",
                 r"LL^{\prime} = \dfrac{b^2}{a} - \left(-\dfrac{b^2}{a}\right) = \dfrac{2b^2}{a}")
           ],
           [
               b("If «b > a» (major axis along «y»-axis), the roles of «a» and «b» swap and the latus rectum has length «\\dfrac{2a^2}{b}».",
                 "«b > a» எனில் செவ்வகல நீளம் «\\dfrac{2a^2}{b}» ஆகும்.")
           ],
           b("Twice the square of the shorter semiaxis divided by the longer semiaxis:", "சிறிய அரை அச்சின் வர்க்கத்தின் இரு மடங்கைப் பெரிய அரை அச்சால் வகுக்க, செவ்வகல நீளம்:", r"\dfrac{2\min(a,b)^2}{\max(a,b)}"),
           figure=fig("ex5-15-latus-rectum.svg",
                      "For a horizontal major axis, the vertical chord through the focus has length 2b²/a.",
                      "கிடைமட்டப் பேரச்சுக்கு, குவியம் வழிச் செல்லும் செங்குத்து நாணின் நீளம் 2b²/a.",
                      "Fig. 5.23. For a horizontal major axis, the vertical chord through the focus has length 2b²/a.",
                      "படம் 5.23. கிடைமட்டப் பேரச்சுக்கு, குவியம் வழிச் செல்லும் செங்குத்து நாணின் நீளம் 2b²/a.")),

        # Example 5.16
        ex(16,
           [b("Find the equation of the parabola with focus «(-\\sqrt{2}, 0)» and directrix «x = \\sqrt{2}».",
              "குவியம் «(-\\sqrt{2}, 0)» மற்றும் இயக்குவரை «x = \\sqrt{2}» உடைய பரவளையத்தின் சமன்பாடு காண்க.")],
           [
               b("The vertex is the midpoint between focus «(-\\sqrt{2}, 0)» and directrix foot «(\\sqrt{2}, 0)», so vertex is «(0, 0)» and the parabola opens left with «a = \\sqrt{2}».",
                 "முனை «(0, 0)», «a = \\sqrt{2}» மற்றும் பரவளையம் இடப்புறம் திறந்திருக்கும்.",
                 r"y^2 = -4ax = -4\sqrt{2}x")
           ],
           [
               b("Since the focus lies to the left of the directrix, the parabola opens in the negative «x»-direction.",
                 "குவியம் இயக்குவரைக்கு இடப்புறம் உள்ளதால் பரவளையம் எதிர்க்குறி «x»-திசையில் திறந்திருக்கும்.")
           ],
           b("The equation of the parabola is", "பரவளையத்தின் சமன்பாடு", r"y^2 = -4\sqrt{2}x"),
           figure=fig("ex5-16-textbook.svg",
                      "Left-opening parabola with focus and directrix.", "இடப்புறம் திறக்கும் பரவளையத்தின் குவியமும் இயக்குவரையும்.",
                      "Fig. 5.32. Left-opening parabola with focus and directrix.", "படம் 5.32. இடப்புறம் திறக்கும் பரவளையத்தின் குவியமும் இயக்குவரையும்.")),

        # Example 5.17
        ex(17,
           [b("Find the equation of the parabola whose vertex is «(5, -2)» and focus is «(2, -2)».",
              "முனை «(5, -2)» மற்றும் குவியம் «(2, -2)» உடைய பரவளையத்தின் சமன்பாடு காண்க.")],
           [
               b("Both points share «y = -2», and the focus «(2, -2)» is «3» units to the left of vertex «(5, -2)», so the parabola opens left with «a = 3».",
                 "இரு புள்ளிகளுக்கும் «y = -2» சமம்; குவியம் முனைக்கு இடப்புறம் «3» அலகுகள் தொலைவில் உள்ளதால் «a = 3», இடப்புறம் திறந்த பரவளையம்.",
                 r"\begin{aligned} (y + 2)^2 &= -4(3)(x - 5) \\ y^2 + 4y + 4 &= -12x + 60 \\ y^2 + 4y + 12x - 56 &= 0 \end{aligned}")
           ],
           [
               b("Check: at vertex «(5, -2)», «(-2)^2 + 4(-2) + 12(5) - 56 = 4 - 8 + 60 - 56 = 0».",
                 "சரிபார்ப்பு: «(5, -2)» புள்ளி சமன்பாட்டை நிறைவு செய்கிறது.")
           ],
           b("The equation of the parabola is", "பரவளையத்தின் சமன்பாடு", r"y^2 + 4y + 12x - 56 = 0"),
           figure=fig("ex5-17-textbook.svg",
                      "Vertex, focus and horizontal axis of the parabola.", "பரவளையத்தின் முனை, குவியம் மற்றும் கிடைமட்ட அச்சு.",
                      "Fig. 5.33. Vertex, focus and horizontal axis of the parabola.", "படம் 5.33. பரவளையத்தின் முனை, குவியம் மற்றும் கிடைமட்ட அச்சு.")),

        # Example 5.18
        ex(18,
           [b("Find the equation of the parabola with vertex «(-1, -2)», axis parallel to «y»-axis and passing through «(3, 6)».",
              "முனை «(-1, -2)», அச்சு «y»-அச்சுக்கு இணை மற்றும் «(3, 6)» வழிச்செல்லும் பரவளையத்தின் சமன்பாடு காண்க.")],
           [
               b("An axis parallel to the «y»-axis with vertex «(-1, -2)» gives «(x + 1)^2 = 4a(y + 2)». Substitute «(3, 6)» to find «a».",
                 "சமன்பாடு «(x + 1)^2 = 4a(y + 2)». இதில் «(3, 6)»-ஐப் பிரதியிட்டு «a» காண்க.",
                 r"(3 + 1)^2 = 4a(6 + 2) \implies 16 = 32a \implies a = \dfrac{1}{2}"),
               b("Substitute «4a = 2» and expand.",
                 "«4a = 2» எனப் பிரதியிட்டு விரிக்க.",
                 r"(x + 1)^2 = 2(y + 2) \implies x^2 + 2x - 2y - 3 = 0")
           ],
           [
               b("Because «(3, 6)» lies above «y = -2», «a > 0» and the parabola opens upward.",
                 "«(3, 6)» என்பது «y = -2»-க்கு மேலே உள்ளதால் பரவளையம் மேல்நோக்கித் திறந்திருக்கும்.")
           ],
           b("The equation of the parabola is", "பரவளையத்தின் சமன்பாடு", r"x^2 + 2x - 2y - 3 = 0"),
           figure=fig("ex5-18-textbook.svg",
                      "The parabola with vertex (−1, −2) passes through (3, 6).", "முனை (−1, −2) கொண்ட பரவளையம் (3, 6) வழியே செல்கிறது.",
                      "Fig. 5.34. The parabola with vertex (−1, −2) passes through (3, 6).", "படம் 5.34. முனை (−1, −2) கொண்ட பரவளையம் (3, 6) வழியே செல்கிறது.")),

        # Example 5.19
        ex(19,
           [b("Find the vertex, focus, directrix, and length of the latus rectum of the parabola «x^2 - 4x - 5y - 1 = 0».",
              "«x^2 - 4x - 5y - 1 = 0» என்ற பரவளையத்தின் முனை, குவியம், இயக்குவரை மற்றும் செவ்வகல நீளம் ஆகியவற்றைக் காண்க.")],
           [
               b("Complete the square in «x» to rewrite in standard form «(x - h)^2 = 4a(y - k)».",
                 "«x»-ல் முழு வர்க்கமாக்கித் திட்ட வடிவம் «(x - h)^2 = 4a(y - k)»-க்கு மாற்றுக.",
                 r"\begin{aligned} x^2 - 4x &= 5y + 1 \\ x^2 - 4x + 4 &= 5y + 5 \\ (x - 2)^2 &= 5(y + 1) \end{aligned}"),
               b("Read «(h, k) = (2, -1)» and «4a = 5 \\implies a = \\dfrac{5}{4}» (opening upward).",
                 "«(h, k) = (2, -1)», «4a = 5 \\implies a = \\dfrac{5}{4}» (மேல்நோக்கித் திறந்தது).",
                 r"\begin{aligned} \text{Vertex} &= (2, -1) \\ \text{Focus} &= (h, k + a) = \left(2, -1 + \dfrac{5}{4}\right) = \left(2, \dfrac{1}{4}\right) \\ \text{Directrix: } y &= k - a = -1 - \dfrac{5}{4} = -\dfrac{9}{4} \implies 4y + 9 = 0 \\ \text{Latus rectum} &= 4a = 5 \end{aligned}")
           ],
           [
               b("Using shifted coordinates «X = x - 2», «Y = y + 1» reduces the parabola to «X^2 = 5Y».",
                 "நகர்த்தப்பட்ட ஆயங்கள் «X = x - 2, Y = y + 1» மூலம் «X^2 = 5Y» என்ற எளிய வடிவம் கிடைக்கிறது.")
           ],
           b("Vertex, focus, directrix, and latus rectum:", "முனை, குவியம், இயக்குவரை மற்றும் செவ்வகல நீளம்:",
             r"\text{Vertex }(2,-1),\quad \text{Focus }\left(2,\dfrac{1}{4}\right),\quad \text{Directrix } y = -\dfrac{9}{4},\quad \text{LR} = 5"),
           figure=fig(
               "ex5-19-parabola.svg",
               "Parabola (x-2)^2 = 5(y+1) with vertex (2,-1), focus (2,1/4), and directrix y = -9/4.",
               "முனை (2,-1), குவியம் (2,1/4), இயக்குவரை y = -9/4 கொண்ட பரவளையம்.",
               "Upward parabola «(x-2)^2 = 5(y+1)» with vertex, focus, and directrix.",
               "முனை, குவியம் மற்றும் இயக்குவரையுடன் மேல்நோக்கித் திறந்த பரவளையம் «(x-2)^2 = 5(y+1)»."
           )),

        # Example 5.20
        ex(20,
           [b("Find the equation of the ellipse with foci «(\\pm 2, 0)» and vertices «(\\pm 3, 0)».",
              "குவியங்கள் «(\\pm 2, 0)», மற்றும் முனைகள் «(\\pm 3, 0)» உடைய நீள்வட்டத்தின் சமன்பாடு காண்க.")],
           [
               b("The centre is «(0, 0)» and the major axis lies along the «x»-axis with «a = 3» and «c = 2».",
                 "மையம் «(0, 0)», நெட்டச்சு «x»-அச்சு; «a = 3», «c = 2».",
                 r"b^2 = a^2 - c^2 = 3^2 - 2^2 = 5 \implies \dfrac{x^2}{9} + \dfrac{y^2}{5} = 1")
           ],
           [
               b("For an ellipse, «a» is always the semi-major axis («a > b» and «a > c»), satisfying «b^2 = a^2 - c^2».",
                 "நீள்வட்டத்தில் «a > b, a > c» மற்றும் «b^2 = a^2 - c^2» ஆகும்.")
           ],
           b("The equation of the ellipse is", "நீள்வட்டத்தின் சமன்பாடு", r"\dfrac{x^2}{9} + \dfrac{y^2}{5} = 1"),
           figure=fig("ex5-20-textbook.svg",
                      "Ellipse with foci at ±2 and vertices at ±3 on the x-axis.", "x-அச்சில் ±2-இல் குவியங்களும் ±3-இல் முனைகளும் கொண்ட நீள்வட்டம்.",
                      "Fig. 5.36. Ellipse with foci at ±2 and vertices at ±3 on the x-axis.", "படம் 5.36. x-அச்சில் ±2-இல் குவியங்களும் ±3-இல் முனைகளும் கொண்ட நீள்வட்டம்.")),

        # Example 5.21
        ex(21,
           [b("Find the equation of the ellipse whose eccentricity is «\\dfrac{1}{2}», one of the foci is «(2, 3)» and a directrix is «x = 7». Also find the length of the major and minor axes of the ellipse.",
              "மையத்தொலைத்தகவு «\\dfrac{1}{2}», குவியங்களில் ஒன்று «(2, 3)» மற்றும் ஒரு இயக்குவரை «x = 7» உடைய நீள்வட்டத்தின் சமன்பாடு காண்க. மேலும் நெட்டச்சு, குற்றச்சு நீளங்களைக் காண்க.")],
           [
               b("Use the focus-directrix definition «SP = e \\cdot PM» for a point «P(x, y)» on the ellipse.",
                 "நீள்வட்டத்தின் மீதான புள்ளி «P(x, y)»-க்கு «SP = e \\cdot PM» வரையறையைப் பயன்படுத்துக.",
                 r"\begin{aligned} \sqrt{(x - 2)^2 + (y - 3)^2} &= \dfrac{1}{2}|x - 7| \\ 4\bigl((x-2)^2 + (y-3)^2\bigr) &= (x - 7)^2 \\ 3x^2 + 4y^2 - 2x - 24y + 3 &= 0 \end{aligned}"),
               b("Complete the squares to find «a» and «b», hence the lengths «2a» and «2b».",
                 "முழு வர்க்கமாக்கி «a, b» மதிப்புகளைக் கண்டு நெட்டச்சு «2a» மற்றும் குற்றச்சு «2b» காண்க.",
                 r"\begin{aligned} 3\left(x - \dfrac{1}{3}\right)^2 + 4(y - 3)^2 &= \dfrac{100}{3} \implies \dfrac{\left(x - \frac{1}{3}\right)^2}{\frac{100}{9}} + \dfrac{(y - 3)^2}{\frac{25}{3}} = 1 \\ a = \dfrac{10}{3},\; b = \dfrac{5}{\sqrt{3}} &\implies 2a = \dfrac{20}{3},\quad 2b = \dfrac{10}{\sqrt{3}} \end{aligned}")
           ],
           [
               b("Check: «c = ae = \\frac{10}{3} \\cdot \\frac{1}{2} = \\frac{5}{3}», and «\\frac{1}{3} + \\frac{5}{3} = 2», matching the focus «(2, 3)», while «\\frac{1}{3} + \\frac{a}{e} = \\frac{1}{3} + \\frac{20}{3} = 7», matching the directrix «x = 7».",
                 "சரிபார்ப்பு: மையம் «(\\frac{1}{3}, 3)»-லிருந்து «c = \\frac{5}{3}» கூட்டக் குவியம் «(2, 3)» மற்றும் «\\frac{a}{e} = \\frac{20}{3}» கூட்ட இயக்குவரை «x = 7» கிடைக்கிறது.")
           ],
           b("Ellipse equation and axis lengths:", "நீள்வட்டச் சமன்பாடும் அச்சு நீளங்களும்:",
             r"3x^2 + 4y^2 - 2x - 24y + 3 = 0,\qquad \text{Major axis} = \dfrac{20}{3},\quad \text{Minor axis} = \dfrac{10}{\sqrt{3}}")),

        # Example 5.22
        ex(22,
           [b("Find the foci, vertices and length of major and minor axis of the conic «4x^2 + 36y^2 + 40x - 288y + 532 = 0».",
              "«4x^2 + 36y^2 + 40x - 288y + 532 = 0» என்ற கூம்பு வளைவின் குவியங்கள், முனைகள் மற்றும் அதன் நெட்டச்சு, குற்றச்சு நீளங்களைக் காண்க.")],
           [
               b("Complete the squares in «x» and «y» and divide by «144».",
                 "«x» மற்றும் «y»-ல் முழு வர்க்கமாக்கி «144»-ஆல் வகுக்க.",
                 r"\begin{aligned} 4(x^2 + 10x + 25) + 36(y^2 - 8y + 16) &= -532 + 100 + 576 = 144 \\ \dfrac{(x + 5)^2}{36} + \dfrac{(y - 4)^2}{4} &= 1 \end{aligned}"),
               b("Here centre is «(-5, 4)», «a = 6», «b = 2» (major axis parallel to «x»-axis), and «c = \\sqrt{36 - 4} = 4\\sqrt{2}».",
                 "மையம் «(-5, 4)», «a = 6», «b = 2», «c = 4\\sqrt{2}».",
                 r"\begin{aligned} \text{Vertices: } & (-5 \pm 6, 4) = (1, 4),\; (-11, 4) \\ \text{Foci: } & (-5 \pm 4\sqrt{2}, 4) \\ \text{Major axis} &= 2a = 12,\qquad \text{Minor axis} = 2b = 4 \end{aligned}")
           ],
           [
               b("Since the larger denominator «36» sits under «(x+5)^2», the major axis is horizontal along «y = 4».",
                 "பெரிய பகுதி «36» என்பது «(x+5)^2»-ன் கீழ் உள்ளதால் நெட்டச்சு «y = 4» கோட்டின் வழியே கிடைமட்டமாக அமையும்.")
           ],
           b("Vertices, foci, and axis lengths:", "முனைகள், குவியங்கள் மற்றும் அச்சு நீளங்கள்:",
             r"\text{Vertices: }(1,4),(-11,4);\quad \text{Foci: }(-5\pm 4\sqrt{2},4);\quad 2a=12,\; 2b=4")),

        # Example 5.23
        ex(23,
           [b("For the ellipse «4x^2 + y^2 + 24x - 2y + 21 = 0», find the centre, vertices, and the foci. Also prove that the length of latus rectum is «2».",
              "«4x^2 + y^2 + 24x - 2y + 21 = 0» என்ற நீள்வட்டத்தின் மையம், முனைகள் மற்றும் குவியங்கள் காண்க. மேலும் செவ்வகல நீளம் «2» என நிறுவுக.")],
           [
               b("Complete the squares in «x» and «y» and divide by «16».",
                 "«x, y»-இல் முழு வர்க்கமாக்கி «16»-ஆல் வகுக்க.",
                 r"4(x + 3)^2 + (y - 1)^2 = 16 \implies \dfrac{(x + 3)^2}{4} + \dfrac{(y - 1)^2}{16} = 1"),
               b("Since «16 > 4», the major axis is vertical with «a = 4», «b = 2», and «c = \\sqrt{16 - 4} = 2\\sqrt{3}».",
                 "«16 > 4» என்பதால் நெட்டச்சு செங்குத்தாக அமையும்: «a = 4, b = 2, c = 2\\sqrt{3}».",
                 r"\begin{aligned} \text{Centre} &= (-3, 1) \\ \text{Vertices} &= (-3, 1 \pm 4) = (-3, 5),\; (-3, -3) \\ \text{Foci} &= (-3, 1 \pm 2\sqrt{3}) \\ \text{Latus rectum} &= \dfrac{2b^2}{a} = \dfrac{2(4)}{4} = 2 \end{aligned}")
           ],
           [
               b("Watch the convention: «a^2» always denotes the larger denominator («16»), so «a = 4» and «b = 2».",
                 "«a^2» எப்போதும் பெரிய பகுதியைக் («16») குறிக்கும்; எனவே «a = 4, b = 2».")
           ],
           b("Centre, vertices, foci, and latus rectum:", "மையம், முனைகள், குவியங்கள் மற்றும் செவ்வகலம்:",
             r"\text{Centre }(-3,1);\quad \text{Vertices }(-3,5),(-3,-3);\quad \text{Foci }(-3,1\pm 2\sqrt{3});\quad \text{LR}=2"),
           figure=fig(
               "ex5-23-ellipse.svg",
               "Vertical ellipse (x+3)^2/4 + (y-1)^2/16 = 1 with centre (-3,1), vertices (-3,5) and (-3,-3), and foci.",
               "மையம் (-3,1), முனைகள் (-3,5), (-3,-3) கொண்ட செங்குத்து நீள்வட்டம்.",
               "Ellipse «\\frac{(x+3)^2}{4}+\\frac{(y-1)^2}{16}=1» with major axis along «x = -3».",
               "«x = -3» கோட்டை நெட்டச்சாகக் கொண்ட நீள்வட்டம் «\\frac{(x+3)^2}{4}+\\frac{(y-1)^2}{16}=1»."
           )),

        # Example 5.24
        ex(24,
           [b("Find the equation of the hyperbola with vertices «(0, \\pm 4)» and foci «(0, \\pm 6)».",
              "முனைகள் «(0, \\pm 4)» மற்றும் குவியங்கள் «(0, \\pm 6)» உள்ள அதிபரவளையத்தின் சமன்பாடு காண்க.")],
           [
               b("Both vertices and foci lie on the «y»-axis symmetric about «(0, 0)», so the transverse axis is the «y»-axis with «a = 4», «c = 6».",
                 "முனைகளும் குவியங்களும் «(0, 0)»-ஐப் பொறுத்து «y»-அச்சில் சமச்சீராக அமைந்துள்ளன. எனவே மையம் «(0, 0)»; குறுக்கச்சு «y»-அச்சு. மையத்திலிருந்து முனை வரை உள்ள தொலைவு «a = 4»; குவியம் வரை உள்ள தொலைவு «c = 6».",
                 r"b^2 = c^2 - a^2 = 36 - 16 = 20 \implies \dfrac{y^2}{16} - \dfrac{x^2}{20} = 1")
           ],
           [
               b("For a hyperbola, «c > a» and «c^2 = a^2 + b^2» (unlike an ellipse where «c^2 = a^2 - b^2»).",
                 "அதிபரவளையத்தில் «c > a» மற்றும் «c^2 = a^2 + b^2» ஆகும்.")
           ],
           b("The equation of the hyperbola is", "அதிபரவளையத்தின் சமன்பாடு", r"\dfrac{y^2}{16} - \dfrac{x^2}{20} = 1"),
           figure=fig(
               "ex5-24-hyperbola.svg",
               "Hyperbola y^2/16 - x^2/20 = 1 with vertices (0,4), (0,-4) and foci (0,6), (0,-6).",
               "முனைகள் (0,4), (0,-4) மற்றும் குவியங்கள் (0,6), (0,-6) கொண்ட அதிபரவளையம்.",
               "Vertical hyperbola «\\frac{y^2}{16}-\\frac{x^2}{20}=1».",
               "செங்குத்து அதிபரவளையம் «\\frac{y^2}{16}-\\frac{x^2}{20}=1»."
           )),

        # Example 5.25
        ex(25,
           [b("Find the vertices and foci for the hyperbola «9x^2 - 16y^2 = 144».",
              "«9x^2 - 16y^2 = 144» என்ற அதிபரவளையத்தின் முனைகள், குவியங்கள் காண்க.")],
           [
               b("Divide by «144» to get standard form «\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1».",
                 "«144»-ஆல் வகுத்து திட்ட வடிவத்திற்கு மாற்றுக.",
                 r"\dfrac{x^2}{16} - \dfrac{y^2}{9} = 1 \implies a = 4,\; b = 3,\; c = \sqrt{16 + 9} = 5"),
               b("Since the «x^2» term is positive, the transverse axis is the «x»-axis.",
                 "«x^2» உறுப்பு நேர்மம் என்பதால் குறுக்கச்சு «x»-அச்சு ஆகும்.",
                 r"\text{Vertices: } (\pm 4, 0),\qquad \text{Foci: } (\pm 5, 0)")
           ],
           [
               b("Notice the «3\\text{-}4\\text{-}5» right triangle: «a = 4, b = 3, c = 5».",
                 "«a = 4, b = 3, c = 5» என்பது «3\\text{-}4\\text{-}5» செங்கோண மும்மையாகும்.")
           ],
           b("Vertices and foci:", "முனைகள் மற்றும் குவியங்கள்:",
             r"\text{Vertices: }(-4, 0),\; (4, 0);\qquad \text{Foci: }(-5, 0),\; (5, 0)")),

        # Example 5.26
        ex(26,
           [b("Find the centre, foci, and eccentricity of the hyperbola «11x^2 - 25y^2 - 44x + 50y - 256 = 0».",
              "«11x^2 - 25y^2 - 44x + 50y - 256 = 0» என்ற அதிபரவளையத்தின் மையம், குவியங்கள் மற்றும் மையத் தொலைத்தகவு காண்க.")],
           [
               b("Complete the squares in «x» and «y» and divide by «275».",
                 "«x, y»-இல் முழு வர்க்கமாக்கி «275»-ஆல் வகுக்க.",
                 r"\begin{aligned} 11(x^2 - 4x) - 25(y^2 - 2y) &= 256 \\ 11(x - 2)^2 - 25(y - 1)^2 &= 256 + 44 - 25 = 275 \\ \dfrac{(x - 2)^2}{25} - \dfrac{(y - 1)^2}{11} &= 1 \end{aligned}"),
               b("Read centre «(2, 1)», «a^2 = 25», «b^2 = 11», and compute «c» and «e».",
                 "மையம் «(2, 1)», «a^2 = 25, b^2 = 11»-லிருந்து «c» மற்றும் «e» காண்க.",
                 r"\begin{aligned} c &= \sqrt{25 + 11} = 6 \\ \text{Foci: } & (2 \pm 6, 1) = (8, 1),\; (-4, 1) \\ e &= \dfrac{c}{a} = \dfrac{6}{5} \end{aligned}")
           ],
           [
               b("Careful with the negative sign when completing the square on «-25(y^2 - 2y)»: adding «+1» inside subtracts «25» from the left side, so «-25» is added to the right side.",
                 "«-25(y^2 - 2y)»-இல் «+1» சேர்க்கும்போது இடப்புறம் «-25» சேர்வதால் வலப்புறமும் «-25» சேர்க்க வேண்டும்.")
           ],
           b("Centre, foci, and eccentricity:", "மையம், குவியங்கள் மற்றும் மையத்தொலைத்தகவு:",
             r"\text{Centre }(2,1);\quad \text{Foci }(8,1),(-4,1);\quad e = \dfrac{6}{5}"),
           figure=fig("ex5-26-hyperbola.svg",
                      "The foci (−4, 1) and (8, 1) lie six units from the centre (2, 1).",
                      "குவியங்கள் (−4, 1), (8, 1) ஆகியவை மையம் (2, 1)-இலிருந்து ஆறு அலகுகள் தொலைவில் உள்ளன.",
                      "Fig. 5.39. The foci (−4, 1) and (8, 1) lie six units from the centre (2, 1).",
                      "படம் 5.39. குவியங்கள் (−4, 1), (8, 1) ஆகியவை மையம் (2, 1)-இலிருந்து ஆறு அலகுகள் தொலைவில் உள்ளன.")),

        # Example 5.27
        ex(27,
           [b("The orbit of Halley’s Comet (Fig. 5.51) is an ellipse «36.18» astronomical units long and «9.12» astronomical units wide. Find its eccentricity.",
              "ஹாலேயின் வால் நட்சத்திர சுற்றுப்பாதை, (படம் 5.51) «36.18» விண்வெளி அலகு நீளமும் «9.12» விண்வெளி அலகுகள் அகலமும் கொண்ட நீள்வட்டம். அந்த நீள்வட்டத்தின் மையத்தொலைத்தகவு காண்க.")],
           [
               b("The length and width equal «2a = 36.18» and «2b = 9.12», so «a = 18.09» and «b = 4.56».",
                 "நீளம் «2a = 36.18», அகலம் «2b = 9.12» என்பதால் «a = 18.09», «b = 4.56».",
                 r"e = \sqrt{1 - \dfrac{b^2}{a^2}} = \dfrac{\sqrt{(18.09)^2 - (4.56)^2}}{18.09} \approx 0.9677 \approx 0.97")
           ],
           [
               b("An eccentricity near «1» («e \\approx 0.97») means Halley's Comet follows a very elongated ellipse.",
                 "«e \\approx 0.97» என்பது «1»-க்கு மிக அருகில் உள்ளதால் சுற்றுப்பாதை மிகவும் நீளமான நீள்வட்டமாகும்.")
           ],
           b("The eccentricity is approximately", "மையத்தொலைத்தகவு தோராயமாக", r"e \approx 0.97"),
           figure=fig("ex5-27-orbit.svg", "Elliptical orbit measuring 36.18 by 9.12 astronomical units, with the Sun at one focus.",
                      "36.18 மற்றும் 9.12 வானியல் அலகுகளை அச்சு நீளங்களாகக் கொண்ட நீள்வட்டத்தின் ஒரு குவியத்தில் சூரியன் உள்ளது.",
                      "Fig. 5.51 · Halley’s orbit", "படம் 5.51 · ஹாலேயின் சுற்றுப்பாதை", placement="prompt")),

        # Example 5.28
        ex(28,
           [b("Identify the type of the conic for the following equations: (1) «16y^2 = -4x^2 + 64» (2) «x^2 + y^2 = -4x - y + 4» (3) «x^2 - 2y = x + 3» (4) «4x^2 - 9y^2 - 16x + 18y - 29 = 0».",
              "பின்வரும் சமன்பாடுகளிலிருந்து கூம்பு வளைவின் வகையைக் கண்டறிக: (1) «16y^2 = -4x^2 + 64» (2) «x^2 + y^2 = -4x - y + 4» (3) «x^2 - 2y = x + 3» (4) «4x^2 - 9y^2 - 16x + 18y - 29 = 0».")],
           [
               b("Rewrite each in the form «Ax^2 + Cy^2 + Dx + Ey + F = 0» (here «B = 0») and compare «A» and «C».",
                 "ஒவ்வொன்றையும் «Ax^2 + Cy^2 + Dx + Ey + F = 0» வடிவில் எழுதி «A, C» குறிகளை ஒப்பிடுக.",
                 r"\begin{aligned} \text{(1) } & 4x^2 + 16y^2 - 64 = 0 \quad (A=4, C=16,\; A \neq C,\; AC > 0) \implies \text{Ellipse} \\ \text{(2) } & x^2 + y^2 + 4x + y - 4 = 0 \quad (A = C = 1,\; r^2 > 0) \implies \text{Circle} \\ \text{(3) } & x^2 - x - 2y - 3 = 0 \quad (A=1, C=0) \implies \text{Parabola} \\ \text{(4) } & 4x^2 - 9y^2 - 16x + 18y - 29 = 0 \quad (AC = -36 < 0) \implies \text{Hyperbola} \end{aligned}")
           ],
           [
               b("For these real, nondegenerate conics, compare the quadratic coefficients. Equal nonzero coefficients give a circle, unequal coefficients with the same sign give an ellipse, a single squared variable gives a parabola, and opposite signs give a hyperbola.",
                 "இங்குள்ள மெய்யான, சிதைவுறாத கூம்பு வெட்டுகளில் வர்க்க உறுப்புகளின் கெழுக்களை ஒப்பிடுக. இரண்டும் சமமாகவும் பூச்சியமின்றியும் இருந்தால் வட்டம். ஒரே குறியுள்ள சமமற்ற கெழுக்கள் நீள்வட்டத்தையும், ஒரே வர்க்க உறுப்பு பரவளையத்தையும், எதிர்க்குறிக் கெழுக்கள் அதிபரவளையத்தையும் தரும்.")
           ],
           b("(1) Ellipse, (2) Circle, (3) Parabola, (4) Hyperbola.",
             "(1) நீள்வட்டம், (2) வட்டம், (3) பரவளையம், (4) அதிபரவளையம்.")),

        # Example 5.29
        ex(29,
           [b("Find the equations of tangent and normal to the parabola «x^2 + 6x + 4y + 5 = 0» at «(1, -3)».",
              "«x^2 + 6x + 4y + 5 = 0» என்ற பரவளையத்திற்கு «(1, -3)» என்ற புள்ளியில் தொடுகோடு மற்றும் செங்கோட்டுச் சமன்பாடுகளைக் காண்க.")],
           [
               b("Complete the square to get «(x + 3)^2 = -4(y - 1)». Using «X = x + 3», «Y = y - 1», we have «X^2 = -4Y» and «(X_1, Y_1) = (4, -4)».",
                 "முழு வர்க்கமாக்கி «(x + 3)^2 = -4(y - 1)» பெறவும். «X = x + 3, Y = y - 1» எனில் «(X_1, Y_1) = (4, -4)».",
                 r"\begin{aligned} \text{Tangent: } & X X_1 = -2(Y + Y_1) \implies 4(x + 3) = -2(y - 1 - 4) \\ & 2x + 6 = -y + 5 \implies 2x + y + 1 = 0 \end{aligned}"),
               b("The tangent has slope «-2», so the normal has perpendicular slope «\\dfrac{1}{2}» through «(1, -3)».",
                 "தொடுகோட்டின் சாய்வு «-2» என்பதால் செங்கோட்டின் சாய்வு «\\dfrac{1}{2}».",
                 r"\text{Normal: } y + 3 = \dfrac{1}{2}(x - 1) \implies x - 2y - 7 = 0")
           ],
           [
               b("Verification by differentiation: «2x + 6 + 4y^{\\prime} = 0 \\implies y^{\\prime}(1) = -2», matching the tangent slope.",
                 "வகையிடல் சரிபார்ப்பு: «2x + 6 + 4y^{\\prime} = 0 \\implies y^{\\prime}(1) = -2».")
           ],
           b("Tangent and normal equations:", "தொடுகோடு மற்றும் செங்கோட்டுச் சமன்பாடுகள்:",
             r"\text{Tangent: } 2x + y + 1 = 0,\qquad \text{Normal: } x - 2y - 7 = 0")),

        # Example 5.30
        ex(30,
           [b("Find the equations of tangent and normal to the ellipse «x^2 + 4y^2 = 32» when «\\theta = \\dfrac{\\pi}{4}».",
              "«x^2 + 4y^2 = 32» என்ற நீள்வட்டத்திற்கு «\\theta = \\dfrac{\\pi}{4}» எனும்போது தொடுகோடு மற்றும் செங்கோட்டுச் சமன்பாடுகளைக் காண்க.")],
           [
               b("Rewrite as «\\dfrac{x^2}{32} + \\dfrac{y^2}{8} = 1», so «a = 4\\sqrt{2}» and «b = 2\\sqrt{2}». At «\\theta = \\dfrac{\\pi}{4}», the point is «(a\\cos\\theta, b\\sin\\theta) = (4, 2)».",
                 "«\\dfrac{x^2}{32} + \\dfrac{y^2}{8} = 1» என்பதால் «a = 4\\sqrt{2}, b = 2\\sqrt{2}»; «\\theta = \\dfrac{\\pi}{4}»-இல் புள்ளி «(4, 2)».",
                 r"\begin{aligned} \text{Tangent: } & \dfrac{x\cos\frac{\pi}{4}}{4\sqrt{2}} + \dfrac{y\sin\frac{\pi}{4}}{2\sqrt{2}} = 1 \implies \dfrac{x}{8} + \dfrac{y}{4} = 1 \implies x + 2y - 8 = 0 \\ \text{Normal: } & \dfrac{4\sqrt{2}\,x}{\cos\frac{\pi}{4}} - \dfrac{2\sqrt{2}\,y}{\sin\frac{\pi}{4}} = 32 - 8 \implies 8x - 4y = 24 \implies 2x - y - 6 = 0 \end{aligned}")
           ],
           [
               b("Both lines contain «(4,2)». Their slopes are «-1/2» and «2», whose product is «-1», so the lines are perpendicular.",
                 "இரு கோடுகளும் «(4,2)» வழியே செல்கின்றன. அவற்றின் சாய்வுகள் «-1/2», «2». பெருக்கற்பலன் «-1» என்பதால் அவை செங்குத்தானவை.")
           ],
           b("Tangent and normal equations:", "தொடுகோடு மற்றும் செங்கோட்டுச் சமன்பாடுகள்:",
             r"\text{Tangent: } x + 2y - 8 = 0,\qquad \text{Normal: } 2x - y - 6 = 0")),

        # Example 5.31
        ex(31,
           [b("A semielliptical archway over a one-way road has a height of 3 m and a width of 12 m. The truck has a width of 3 m and a height of 2.7 m. Will the truck clear the opening of the archway? (Fig. 5.6)",
              "ஒருவழிப்பாதையில் உள்ள அரை நீள்வட்ட வளைவின் உயரம் 3 மீ மற்றும் அகலம் 12 மீ. ஒரு சரக்கு வாகனத்தின் அகலம் 3 மீ மற்றும் உயரம் 2.7 மீ எனில் இந்த வாகனம் வளைவின் வழி செல்ல முடியுமா? (படம் 5.6)")],
           [
               b("Centre the truck in the opening as shown, with the road midpoint at «(0, 0)». Then «a = 6» and «b = 3», so the arch satisfies «\\dfrac{x^2}{36} + \\dfrac{y^2}{9} = 1» («y \\ge 0»).",
                 "படத்தில் உள்ளபடி வாகனத்தை வளைவின் நடுவில் வைத்து, சாலையின் நடுப்புள்ளியை «(0, 0)» என்க. «a = 6, b = 3» என்பதால் «\\dfrac{x^2}{36} + \\dfrac{y^2}{9} = 1».",
                 r"\text{At } x = 1.5 = \dfrac{3}{2}:\quad \dfrac{(3/2)^2}{36} + \dfrac{y^2}{9} = 1 \implies y^2 = 9\left(1 - \dfrac{1}{16}\right) = \dfrac{135}{16}"),
               b("Take the positive root and compare with the truck's height «2.7\\text{ m}».",
                 "நேர்ம வர்க்கமூலம் எடுத்து «2.7\\text{ மீ}» உடன் ஒப்பிடுக.",
                 r"y = \dfrac{\sqrt{135}}{4} \approx \dfrac{11.62}{4} \approx 2.90\text{ m} > 2.7\text{ m}")
           ],
           [
               b("Since the archway height at the truck's outer edge («x = \\pm 1.5\\text{ m}») is «\\approx 2.90\\text{ m} > 2.7\\text{ m}», the truck clears the opening with about «0.20\\text{ m}» to spare.",
                 "வாகனத்தின் விளிம்பில் («x = \\pm 1.5\\text{ மீ}») வளைவின் உயரம் «\\approx 2.90\\text{ மீ} > 2.7\\text{ மீ}» என்பதால் வாகனம் தடையின்றிச் செல்லும்.")
           ],
           b("Yes, the truck will clear the archway (arch height «\\approx 2.90\\text{ m} > 2.7\\text{ m}»).",
             "ஆம், வாகனம் வளைவின் வழியே செல்லும் (வளைவு உயரம் «\\approx 2.90\\text{ மீ} > 2.7\\text{ மீ}»)."),
           figure=fig(
               "ex5-31-archway.svg",
               "Semielliptical archway of width 12m and height 3m with a 3m wide, 2.7m tall truck clearing it.",
               "12மீ அகலமும் 3மீ உயரமும் கொண்ட அரை நீள்வட்ட வளைவும் 3மீ x 2.7மீ வாகனமும்.",
               "At «x = 1.5\\text{ m}», arch clearance is «y \\approx 2.90\\text{ m} > 2.7\\text{ m}».",
               "«x = 1.5\\text{ மீ}»-இல் வளைவு உயரம் «y \\approx 2.90\\text{ மீ} > 2.7\\text{ மீ}»."
           )),

        # Example 5.32
        ex(32,
           [b("The maximum and minimum distances of the Earth from the Sun respectively are «152 \\times 10^6\\text{ km}» and «94.5 \\times 10^6\\text{ km}». The Sun is at one focus of the elliptical orbit. Find the distance from the Sun to the other focus.",
              "சூரியனிலிருந்து பூமியின் அதிகபட்சம் மற்றும் குறைந்தபட்ச தூரங்கள் முறையே «152\\times10^6» கி.மீ மற்றும் «94.5\\times10^6» கி.மீ. நீள்வட்டப் பாதையின் ஒரு குவியத்தில் சூரியன் உள்ளது. சூரியனுக்கும் மற்றொரு குவியத்திற்குமான தூரம் காண்க.")],
           [
               b("With semi-major axis «a» and focal distance «c» from the centre, the aphelion is «a + c» and perihelion is «a - c».",
                 "பெருமத் தொலைவு «a + c» மற்றும் சிறுமத் தொலைவு «a - c» ஆகும்.",
                 r"\begin{aligned} a + c &= 152 \times 10^6 \\ a - c &= 94.5 \times 10^6 \\ \text{Subtracting: } 2c &= (152 - 94.5) \times 10^6 = 57.5 \times 10^6\text{ km} = 575 \times 10^5\text{ km} \end{aligned}")
           ],
           [
               b("The distance between the two foci «S» and «S^{\\prime}» of an ellipse is always «2c».",
                 "நீள்வட்டத்தின் இரு குவியங்களுக்கு இடையேயான தொலைவு «2c» ஆகும்.")
           ],
           b("The distance between the Sun and the other focus is", "சூரியனுக்கும் மற்றொரு குவியத்திற்கும் இடையேயான தொலைவு",
             r"57.5 \times 10^6\text{ km} \; (575 \times 10^5\text{ km})"),
           figure=fig("ex5-32-textbook.svg",
                      "The Sun lies at one focus of the elliptical orbit.", "புவியின் நீள்வட்டச் சுற்றுப்பாதையின் ஒரு குவியத்தில் சூரியன் உள்ளது.",
                      "Fig. 5.56. The Sun lies at one focus of the elliptical orbit.", "படம் 5.56. புவியின் நீள்வட்டச் சுற்றுப்பாதையின் ஒரு குவியத்தில் சூரியன் உள்ளது.")),

        # Example 5.33
        ex(33,
           [b("A concrete bridge is designed as a parabolic arch. The road over the bridge is «40\\text{ m}» long and the maximum height of the arch is «15\\text{ m}». Write the equation of the parabolic arch.",
              "ஒரு கான்கிரீட் பாலம் பரவளைய வடிவில் உள்ளது. சாலையின்மேல் உள்ள பாலத்தின் நீளம் 40 மீ மற்றும் அதன் அதிகபட்ச உயரம் 15 மீ எனில் அந்தப் பரவளைய வளைவின் சமன்பாடு காண்க.")],
           [
               b("Take the highest point (vertex) as «(0, 0)» with the parabola opening downward: «x^2 = -4ay». The base endpoints are «(\\pm 20, -15)».",
                 "உச்சியை முனை «(0, 0)» ஆகவும் கீழ்நோக்கித் திறந்த பரவளையம் «x^2 = -4ay» எனவும் கொள்க. அடிப்புள்ளிகள் «(\\pm 20, -15)».",
                 r"20^2 = -4a(-15) \implies 4a = \dfrac{400}{15} = \dfrac{80}{3} \implies x^2 = -\dfrac{80}{3}y \implies 3x^2 = -80y")
           ],
           [
               b("Because the span is «40\\text{ m}», each half-span is «20\\text{ m}», and dropping «15\\text{ m}» below the vertex puts the base at «y = -15».",
                 "மொத்த அகலம் «40\\text{ மீ}» என்பதால் அரை அகலம் «20\\text{ மீ}» மற்றும் ஆழம் «15\\text{ மீ}».")
           ],
           b("The equation of the parabolic arch is", "பரவளைய வளைவின் சமன்பாடு", r"3x^2 = -80y"),
           figure=fig(
               "ex5-33-parabolic-arch.svg",
               "Downward parabolic arch 3x^2 = -80y with vertex (0,0) and base endpoints (-20,-15) and (20,-15).",
               "முனை (0,0) மற்றும் அடிப்புள்ளிகள் (-20,-15), (20,-15) கொண்ட பரவளைய வளைவு.",
               "Parabolic arch «3x^2 = -80y» spanning «40\\text{ m}» with height «15\\text{ m}».",
               "«40\\text{ மீ}» அகலமும் «15\\text{ மீ}» உயரமும் கொண்ட பரவளைய வளைவு «3x^2 = -80y»."
           )),

        # Example 5.34
        ex(34,
           [b("A parabolic communication antenna has a focus at «2\\text{ m}» distance from the vertex of the antenna. Find the width of the antenna «3\\text{ m}» from the vertex.",
              "ஒரு பரவளையத் தொலைத்தொடர்பு அலைவாங்கியின் குவியம் அதன் முனையிலிருந்து 2 மீ தூரத்தில் உள்ளது. முனையிலிருந்து 3 மீ தூரத்தில் அலைவாங்கியின் அகலம் காண்க.")],
           [
               b("Model the cross-section as «y^2 = 4ax» with «a = 2», giving «y^2 = 8x».",
                 "குறுக்குவெட்டுப் பரவளையம் «y^2 = 4ax»-இல் «a = 2» எனப் பிரதியிட «y^2 = 8x».",
                 r"x = 3 \implies y^2 = 8(3) = 24 \implies y = \pm 2\sqrt{6}"),
               b("The total width across the dish at «x = 3» is «2|y|».",
                 "«x = 3»-இல் மொத்த அகலம் «2|y|».",
                 r"\text{Width} = 2(2\sqrt{6}) = 4\sqrt{6}\text{ m}")
           ],
           [
               b("Since the parabola is symmetric about the «x»-axis, the full width is twice the positive «y»-coordinate.",
                 "«x»-அச்சைப் பொறுத்துச் சமச்சீராக உள்ளதால் முழு அகலம் «2y» ஆகும்.")
           ],
           b("The width of the antenna is", "அலைவாங்கியின் அகலம்", r"4\sqrt{6}\text{ m}"),
           figure=fig("ex5-34-textbook.svg",
                      "The antenna opening is measured across the line x = 3.", "ஆண்டெனாவின் அகலம் x = 3 என்ற கோட்டில் அளக்கப்படுகிறது.",
                      "Fig. 5.58. The antenna opening is measured across the line x = 3.", "படம் 5.58. ஆண்டெனாவின் அகலம் x = 3 என்ற கோட்டில் அளக்கப்படுகிறது.")),

        # Example 5.35
        ex(35,
           [b("The equation «y = \\dfrac{1}{32}x^2» models cross sections of parabolic mirrors that are used for solar energy. There is a heating tube located at the focus of each parabola; how high is this tube located above the vertex of the parabola?",
              "«y = \\dfrac{1}{32}x^2» என்ற சமன்பாடு சூரிய ஆற்றலுக்குப் பயன்படுத்தப்படும் பரவளைய கண்ணாடிகளின் மாதிரியைக் குறிக்கின்றது. பரவளையத்தின் குவியத்தில் வெப்பமூட்டும் குழாய் உள்ளது. இந்தக் குழாய் பரவளையத்தின் முனையிலிருந்து எவ்வளவு உயரத்தில் உள்ளது?")],
           [
               b("Rewrite «y = \\dfrac{1}{32}x^2» in standard form «x^2 = 4ay».",
                 "சமன்பாட்டைத் திட்ட வடிவம் «x^2 = 4ay»-க்கு மாற்றுக.",
                 r"x^2 = 32y = 4(8)y \implies a = 8")
           ],
           [
               b("With vertex at «(0, 0)», the focus is «(0, a) = (0, 8)», so the heating tube is «8» units above the vertex.",
                 "முனை «(0, 0)» என்பதால் குவியம் «(0, 8)»; எனவே வெப்பக் குழாய் «8» அலகுகள் உயரத்தில் உள்ளது.")
           ],
           b("The heating tube is located «8» units above the vertex.",
             "வெப்பக் குழாய் முனைக்கு «8» அலகுகள் உயரத்தில் வைக்கப்பட வேண்டும்."),
           figure=fig("ex5-35-textbook.svg",
                      "Parallel incoming rays reflect to the focus of the parabolic mirror.", "இணையாக விழும் கதிர்கள் பரவளைய ஆடியில் பிரதிபலித்துக் குவியத்தை அடைகின்றன.",
                      "Fig. 5.59. Parallel incoming rays reflect to the focus of the parabolic mirror.", "படம் 5.59. இணையாக விழும் கதிர்கள் பரவளைய ஆடியில் பிரதிபலித்துக் குவியத்தை அடைகின்றன.")),

        # Example 5.36
        ex(36,
           [b("A search light has a parabolic reflector (has a cross section that forms a 'bowl'). The parabolic bowl is «40\\text{ cm}» wide from rim to rim and «30\\text{ cm}» deep. The bulb is located at the focus. (1) What is the equation of the parabola used for reflector? (2) How far from the vertex is the bulb to be placed so that the maximum distance covered?",
              "ஒரு தேடும் விளக்கு பரவளைய பிரதிபலிப்பான் கொண்டது. (குறுக்கு வெட்டு ஒரு கிண்ண வடிவம்). பரவளைய கிண்ணத்தின் விளிம்புகளுக்கு இடையே உள்ள அகலம் 40 செ.மீ மற்றும் ஆழம் 30 செ.மீ. குமிழ் குவியத்தில் பொருத்தப்பட்டுள்ளது. (1) பிரதிபலிப்புக்குப் பயன்படுத்தப்படும் பரவளையத்தின் சமன்பாடு என்ன? (2) ஒளி அதிகபட்சம் தூரம் தெரிவதற்கு குமிழ் பரவளையத்தின் முனையிலிருந்து எவ்வளவு தூரத்தில் பொருத்தப்பட வேண்டும்?")],
           [
               b("Place the vertex at «(0, 0)» opening right: «y^2 = 4ax». At depth «30\\text{ cm}» and half-width «20\\text{ cm}», the point «(30, 20)» lies on the parabola.",
                 "முனை «(0, 0)», வலப்புறம் திறந்தது: «y^2 = 4ax». «(30, 20)» புள்ளியைப் பிரதியிடுக.",
                 r"20^2 = 4a(30) \implies 4a = \dfrac{400}{30} = \dfrac{40}{3} \implies y^2 = \dfrac{40}{3}x"),
               b("Find the focal distance «a» for the bulb placement.",
                 "மின்விளக்கு வைக்க வேண்டிய குவியத் தொலைவு «a» காண்க.",
                 r"a = \dfrac{1}{4}\left(\dfrac{40}{3}\right) = \dfrac{10}{3}\text{ cm}")
           ],
           [
               b("Placing the bulb at the focus «(a, 0)» ensures all reflected rays emerge parallel to the axis for maximum beam reach.",
                 "மின்விளக்கைக் குவியத்தில் வைப்பதால் எதிரொளிக்கப்படும் கதிர்கள் அனைத்தும் அச்சுக்கு இணையாகச் சென்று அதிகபட்சத் தொலைவை அடையும்.")
           ],
           b("(1) Equation and (2) bulb distance:", "(1) சமன்பாடு மற்றும் (2) மின்விளக்குத் தொலைவு:",
             r"\text{(1) } y^2 = \dfrac{40}{3}x,\qquad \text{(2) } \dfrac{10}{3}\text{ cm from the vertex}"),
           figure=fig("ex5-36-reflector.svg",
                      "Light from the focus reflects in parallel rays. The rim is 40 cm wide and 30 cm from the vertex.",
                      "குவியத்திலிருந்து வரும் ஒளி இணையான கதிர்களாக எதிரொளிக்கிறது. விளிம்பின் அகலம் 40 செ.மீ., முனையிலிருந்து அதன் தொலைவு 30 செ.மீ.",
                      "Fig. 5.60. Light from the focus reflects in parallel rays. The rim is 40 cm wide and 30 cm from the vertex.",
                      "படம் 5.60. குவியத்திலிருந்து வரும் ஒளி இணையான கதிர்களாக எதிரொளிக்கிறது. விளிம்பின் அகலம் 40 செ.மீ., முனையிலிருந்து அதன் தொலைவு 30 செ.மீ.")),

        # Example 5.37
        ex(37,
           [b("An equation of the elliptical part of an optical lens system is «\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1». The parabolic part of the system has a focus in common with the right focus of the ellipse. The vertex of the parabola is at the origin and the parabola opens to the right. Determine the equation of the parabola.",
              "ஓர் ஒளியியல் கண்ணாடி அமைப்பின் நீள்வட்டப் பகுதிச் சமன்பாடு «\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1». அந்த அமைப்பின் பரவளையப் பகுதியின் குவியம் நீள்வட்டப்பகுதியின் வலப்பக்க குவியத்தில் உள்ளது. பரவளையத்தின் முனை ஆதிப்புள்ளியிலும், பரவளையம் வலப்பக்கம் திறப்புடையதாகவும் உள்ளது. இந்த பரவளையத்தின் சமன்பாட்டைத் தீர்மானிக்கவும்.")],
           [
               b("Find the right focus of the ellipse «\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1».",
                 "நீள்வட்டத்தின் வலது குவியத்தைக் காண்க.",
                 r"a^2 = 16,\; b^2 = 9 \implies c = \sqrt{16 - 9} = \sqrt{7} \implies \text{Right focus } = (\sqrt{7}, 0)"),
               b("For the parabola with vertex «(0, 0)» opening right and focus «(\\sqrt{7}, 0)», we have «a_{\\text{par}} = \\sqrt{7}».",
                 "முனை «(0, 0)», குவியம் «(\\sqrt{7}, 0)» கொண்ட பரவளையத்திற்கு «a_{\\text{par}} = \\sqrt{7}».",
                 r"y^2 = 4\sqrt{7}\,x")
           ],
           [
               b("Note that «a» in the ellipse («a = 4») and «a» in the parabola («\\sqrt{7}») represent different geometric parameters: semi-major axis versus focal distance.",
                 "நீள்வட்டத்தின் «a = 4» (அரை நெட்டச்சு) மற்றும் பரவளையத்தின் «a = \\sqrt{7}» (குவியத் தொலைவு) ஆகியவை வெவ்வேறு அளவுகளாகும்.")
           ],
           b("The equation of the parabola is", "பரவளையத்தின் சமன்பாடு", r"y^2 = 4\sqrt{7}\,x"),
           figure=fig(
               "ex5-37-lens.svg",
               "Ellipse x^2/16 + y^2/9 = 1 and parabola y^2 = 4*sqrt(7)*x sharing the right focus (sqrt(7), 0).",
               "வலது குவியம் (sqrt(7), 0)-ஐப் பகிரும் நீள்வட்டமும் பரவளையமும்.",
               "Ellipse and parabola sharing the right focus «F(\\sqrt{7}, 0)».",
               "வலது குவியம் «F(\\sqrt{7}, 0)»-ஐப் பகிரும் நீள்வட்டமும் பரவளையமும்."
           )),

        # Example 5.38
        ex(38,
           [b("A room «34\\text{ m}» long is constructed to be a whispering gallery. The room has an elliptical ceiling, as shown in Fig. 5.64. If the maximum height of the ceiling is «8\\text{ m}», determine where the foci are located.",
              "34 மீ நீளமுள்ள ஓர் அறை பிரதிபலிப்புக் கூரையாக கட்டப்பட்டுள்ளது. அந்த அறையின் கூரை நீள்வட்ட வடிவமாக படம் 5.64-ல் இருப்பது போல் உள்ளது. அந்தக் கூரையின் அதிகபட்ச உயரம் 8 மீ எனில், அதன் குவியங்கள் எங்கே அமையும் என்பதைத் தீர்மானிக்கவும்.")],
           [
               b("The length «2a = 34\\text{ m}» gives «a = 17\\text{ m}», and the ceiling height gives «b = 8\\text{ m}».",
                 "நீளம் «2a = 34\\text{ மீ} \\implies a = 17\\text{ மீ}» மற்றும் உயரம் «b = 8\\text{ மீ}».",
                 r"c = \sqrt{a^2 - b^2} = \sqrt{17^2 - 8^2} = \sqrt{289 - 64} = \sqrt{225} = 15\text{ m}")
           ],
           [
               b("Here «(8, 15, 17)» is an exact Pythagorean triple, so the two foci lie «15\\text{ m}» from the centre on either side along the major axis.",
                 "«(8, 15, 17)» ஒரு பிதாகரஸ் மும்மை; எனவே இரு குவியங்களும் மையத்திலிருந்து இருபுறமும் «15\\text{ மீ}» தொலைவில் அமையும்.")
           ],
           b("The foci are located «15\\text{ m}» from the centre on either side along the major axis.",
             "குவியங்கள் மையத்திலிருந்து இருபுறமும் நெட்டச்சின் வழியே «15\\text{ மீ}» தொலைவில் அமைந்துள்ளன."),
           figure=fig("ex5-38-gallery.svg", "Cross-section of the semi-elliptical ceiling, with the two foci on the 34 m span and an 8 m central height.",
                      "34 மீ அகலமுள்ள அரை நீள்வட்டக் கூரையின் நடு உயரம் 8 மீ. இரு குவியங்களும் அடிக்கோட்டில் உள்ளன.",
                      "Fig. 5.64 · A sound ray from one focus reflects to the other.",
                      "படம் 5.64 · ஒரு குவியத்திலிருந்து செல்லும் ஒலிக்கதிர் எதிரொலித்து மறு குவியத்தை அடைகிறது.", placement="prompt")),

        # Example 5.39
        ex(39,
           [b("If the equation of the ellipse is «\\dfrac{(x - 11)^2}{484} + \\dfrac{y^2}{64} = 1» («x» and «y» are measured in centimetres), where to the nearest centimetre, should the patient's kidney stone be placed so that the reflected sound hits the kidney stone?",
              "நீள்வட்டத்தின் சமன்பாடு «\\dfrac{(x - 11)^2}{484} + \\dfrac{y^2}{64} = 1» («x» மற்றும் «y»-ன் மதிப்புகள் செ.மீ-இல் அளக்கப்படுகின்றது) நோயாளியின் சிறுநீரகக் கல் மீது அதிர்வலைகள் படுமாறு நோயாளி எந்த இடத்தில் இருக்க வேண்டும் எனக் காண்க.")],
           [
               b("Read «a^2 = 484» and «b^2 = 64» from the ellipse equation and compute «c».",
                 "நீள்வட்டச் சமன்பாட்டிலிருந்து «a^2 = 484, b^2 = 64» என எடுத்து «c» காண்க.",
                 r"c^2 = a^2 - b^2 = 484 - 64 = 420 \implies c = \sqrt{420} \approx 20.49\text{ cm} \approx 20.5\text{ cm}")
           ],
           [
               b("The sound starts at one focus and reflects to the other. The foci are «(11\\pm\\sqrt{420},0)». The distance «\\sqrt{420}\\text{ cm}» rounds to «20\\text{ cm}» directly, or to «20.5\\text{ cm}» at one decimal place.",
                 "ஒரு குவியத்திலிருந்து கிளம்பும் ஒலி எதிரொலித்து மற்றொரு குவியத்தை அடையும். குவியங்கள் «(11\\pm\\sqrt{420},0)». மையத்திலிருந்து உள்ள தொலைவு «\\sqrt{420}» செ.மீ. அருகிலுள்ள முழு எண்ணுக்கு «20» செ.மீ, ஒரு தசம இடத்திற்கு «20.5» செ.மீ.")
           ],
           b("Place the stone at the focus opposite the sound source, «20\\text{ cm}» from the centre to the nearest centimetre.",
             "ஒலி மூலத்திற்கு எதிரேயுள்ள குவியத்தில் கல்லை வைக்க வேண்டும். மையத்திலிருந்து அதன் தொலைவு அருகிலுள்ள முழு சென்டிமீட்டருக்கு «20» செ.மீ."),
           figure=fig("ex5-39-textbook.svg",
                      "A reflected ray connects the two foci of the elliptical reflector.", "நீள்வட்டப் பிரதிபலிப்பானில் ஒரு குவியத்திலிருந்து புறப்படும் கதிர் பிரதிபலித்து மற்றொரு குவியத்தை அடைகிறது.",
                      "Fig. 5.65. A reflected ray connects the two foci of the elliptical reflector.", "படம் 5.65. நீள்வட்டப் பிரதிபலிப்பானில் ஒரு குவியத்திலிருந்து புறப்படும் கதிர் பிரதிபலித்து மற்றொரு குவியத்தை அடைகிறது.")),

        # Example 5.40
        ex(40,
           [b("Two coast guard stations are located «600\\text{ km}» apart at points «A(0, 0)» and «B(0, 600)». A distress signal from a ship at «P» is received at slightly different times by two stations. It is determined that the ship is «200\\text{ km}» farther from station «A» than it is from station «B». Determine the equation of the hyperbola that passes through the location of the ship.",
              "இரு கடலோர காவல்படைத் தளங்கள் 600 கி.மீ. தொலைவில் «A(0, 0)» மற்றும் «B(0, 600)» என்ற புள்ளிகளில் அமைந்துள்ளன. «P» என்ற புள்ளியில் உள்ள கப்பலிலிருந்து ஆபத்திற்கான சமிக்கைகள் இரு தளங்களிலும் சிறிதளவு மாறுபட்ட நேரங்களில் பெறப்படுகின்றன. அவற்றிலிருந்து கப்பல், தளம் «B» யை விட தளம் «A»-க்கு 200 கி.மீ. அதிக தூரத்தில் உள்ளதாக தீர்மானிக்கப்படுகின்றது. எனவே அந்தக் கப்பல் இருக்கும் இடம் வழியாகச் செல்லும் அதிபரவளையத்தின் சமன்பாடு காண்க.")],
           [
               b("The foci are «A(0, 0)» and «B(0, 600)», so the centre is «(0, 300)» with «2c = 600 \\implies c = 300» and vertical transverse axis.",
                 "குவியங்கள் «A(0, 0)» மற்றும் «B(0, 600)» என்பதால் மையம் «(0, 300)», «c = 300».",
                 r"\dfrac{(y - 300)^2}{a^2} - \dfrac{x^2}{b^2} = 1"),
               b("Since «PA - PB = 200», we have «2a = 200 \\implies a = 100» (so «a^2 = 10000»), and «b^2 = c^2 - a^2».",
                 "«PA - PB = 200 = 2a \\implies a = 100», «b^2 = c^2 - a^2».",
                 r"b^2 = 300^2 - 100^2 = 90000 - 10000 = 80000 \implies \dfrac{(y - 300)^2}{10000} - \dfrac{x^2}{80000} = 1")
           ],
           [
               b("Since the ship is closer to «B(0, 600)» than «A(0, 0)», it lies on the upper branch «y \\ge 400» of this hyperbola.",
                 "கப்பல் «B(0, 600)»-க்கு அருகில் உள்ளதால் அதிபரவளையத்தின் மேல் கிளை («y \\ge 400») மீது அமையும்.")
           ],
           b("The equation of the hyperbola is", "அதிபரவளையத்தின் சமன்பாடு",
             r"\dfrac{(y - 300)^2}{10000} - \dfrac{x^2}{80000} = 1"),
           figure=fig(
               "ex5-40-coast-guard.svg",
               "Upper branch of hyperbola (y-300)^2/10000 - x^2/80000 = 1 with foci A(0,0) and B(0,600).",
               "குவியங்கள் A(0,0), B(0,600) கொண்ட அதிபரவளையத்தின் மேல் கிளை.",
               "Hyperbola branch locating the ship closer to station «B(0, 600)».",
               "நிலையம் «B(0, 600)»-க்கு அருகில் கப்பலின் இருப்பிடத்தைக் குறிக்கும் அதிபரவளையக் கிளை."
           )),

        # Example 5.41
        ex(41,
           [b("Certain telescopes contain both a parabolic mirror and a hyperbolic mirror. In the telescope shown in Fig. 5.68, the parabola and hyperbola share focus «F_1» which is «14\\text{ m}» above the vertex of the parabola. The hyperbola's second focus «F_2» is «2\\text{ m}» above the parabola's vertex. The vertex of the hyperbolic mirror is «1\\text{ m}» below «F_1». Position a coordinate system with the origin at the centre of the hyperbola and with the foci on the «y»-axis. Then find the equation of the hyperbola.",
              "ஒரு குறிப்பிட்ட தொலைநோக்கியில் பரவளைய பிரதிபலிப்பான் மற்றும் அதிபரவளைய பிரதிபலிப்பான் இரண்டும் உள்ளது. படம் 5.68-இல் உள்ள தொலைநோக்கியில் பரவளையத்தின் முனையிலிருந்து 14 மீ உயரத்தில் உள்ள «F_1» என்ற அதிபரவளையத்தின் ஒரு குவியம் பரவளையத்தின் குவியமாகவும் உள்ளது. அதிபரவளையத்தின் இரண்டாவது குவியம் «F_2» பரவளையத்தின் முனையிலிருந்து 2 மீ உயரத்தில் உள்ளது. அதிபரவளையத்தின் முனை «F_1»-க்கு 1 மீ கீழே உள்ளது. அதிபரவளையத்தின் மையத்தை ஆதியாகவும் குவியங்களை «y»-அச்சிலும் கொண்ட அதிபரவளையத்தின் சமன்பாடு காண்க.")],
           [
               b("Find the distance between the two foci «F_1» and «F_2» to determine «c».",
                 "இரு குவியங்கள் «F_1, F_2» இடையேயான தொலைவிலிருந்து «c» காண்க.",
                 r"F_1 F_2 = 14 - 2 = 12\text{ m} \implies 2c = 12 \implies c = 6"),
               b("Since the hyperbola's vertex «V_2» is «1\\text{ m}» below «F_1(0, 6)», we have «a = 6 - 1 = 5», and «b^2 = c^2 - a^2».",
                 "அதிபரவளைய முனை «V_2» என்பது «F_1(0, 6)»-க்கு «1\\text{ மீ}» கீழே உள்ளதால் «a = 6 - 1 = 5».",
                 r"b^2 = 6^2 - 5^2 = 36 - 25 = 11 \implies \dfrac{y^2}{25} - \dfrac{x^2}{11} = 1")
           ],
           [
               b("With the origin at the centre of the hyperbola, «F_1 = (0, 6)», «V_2 = (0, 5)», «F_2 = (0, -6)», and the parabola vertex is at «V_1 = (0, -8)».",
                 "அதிபரவளைய மையத்தை ஆதியாகக் கொள்ளும்போது «F_1=(0,6), V_2=(0,5), F_2=(0,-6), V_1=(0,-8)» என அமையும்.")
           ],
           b("The equation of the hyperbola is", "அதிபரவளையத்தின் சமன்பாடு", r"\dfrac{y^2}{25} - \dfrac{x^2}{11} = 1"),
           figure=fig(
               "ex5-41-telescope.svg",
               "Cassegrain telescope with parabolic mirror V1(0,-8) and hyperbolic mirror y^2/25 - x^2/11 = 1 sharing focus F1(0,6).",
               "குவியம் F1(0,6)-ஐப் பகிரும் பரவளைய மற்றும் அதிபரவளைய ஆடிகள் கொண்ட தொலைநோக்கி.",
               "Parabolic and hyperbolic mirrors sharing focus «F_1(0, 6)».",
               "குவியம் «F_1(0, 6)»-ஐப் பகிரும் பரவளைய மற்றும் அதிபரவளைய ஆடிகள்."
           )),
    ]
