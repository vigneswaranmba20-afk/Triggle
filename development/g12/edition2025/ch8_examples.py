"""Chapter 8 Differentials and Partial Derivatives: Worked Examples 8.1–8.22 (2025 TN edition, Vol. 2)."""
from content import block as b, pair as p

INV = {
    1: (61, 64), 2: (62, 65), 3: (63, 66), 4: (63, 66), 5: (67, 70),
    6: (67, 70), 7: (67, 70), 8: (71, 75), 9: (72, 76), 10: (73, 76),
    11: (75, 79), 12: (76, 79), 13: (77, 81), 14: (78, 82), 15: (79, 82),
    16: (81, 85), 17: (81, 85), 18: (82, 86), 19: (83, 86), 20: (83, 87),
    21: (85, 89), 22: (85, 89),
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
        id=f"g12-ch8-example-8.{n}",
        chapter=8,
        exercise="8.examples",
        kind="textbook-example",
        key=f"8.{n}",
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
        # Example 8.1
        ex(1,
           [b("Find the linear approximation for «f(x) = \\sqrt{1+x}», «x \\ge -1», at «x_0 = 3». Use the linear approximation to estimate «f(3.2)».",
              "«f(x) = \\sqrt{1+x}», «x \\ge -1» என்ற சார்பிற்கு நேரியல் தோராய மதிப்பை «x_0 = 3» இல் காண்க. இதைப் பயன்படுத்தி «f(3.2)»-ஐ மதிப்பிடுக.")],
           [
               b("Evaluate «f(3)» and «f^{\\prime}(3)» at the base point «x_0 = 3».",
                 "அடிப்படைப் புள்ளி «x_0 = 3»-இல் «f(3)» மற்றும் «f^{\\prime}(3)» மதிப்புகளைக் காண்க.",
                 r"\begin{aligned} f(3) &= \sqrt{1+3} = 2 \\ f^{\prime}(x) &= \dfrac{1}{2\sqrt{1+x}} \implies f^{\prime}(3) = \dfrac{1}{2\sqrt{4}} = \dfrac{1}{4} \end{aligned}"),
               b("Write the tangent-line linear approximation «L(x) = f(x_0) + f^{\\prime}(x_0)(x - x_0)» and substitute «x = 3.2».",
                 "தொடுகோட்டு நேரியல் தோராயம் «L(x) = f(x_0) + f^{\\prime}(x_0)(x - x_0)»-ஐ எழுதி «x = 3.2» எனப் பிரதியிடுக.",
                 r"\begin{aligned} L(x) &= 2 + \dfrac{1}{4}(x - 3) = \dfrac{x}{4} + \dfrac{5}{4} \\ f(3.2) &= \sqrt{4.2} \approx L(3.2) = \dfrac{3.2}{4} + \dfrac{5}{4} = 0.8 + 1.25 = 2.050 \end{aligned}")
           ],
           [
               b("Because «f(x) = \\sqrt{1+x}» is concave down («f^{\\prime\\prime}(x) < 0») for «x > -1», its tangent line lies above the curve, so «L(3.2) = 2.050» is a slight overestimate of «\\sqrt{4.2} \\approx 2.04939».",
                 "«x > -1»-க்கு «f(x) = \\sqrt{1+x}» கீழ்நோக்கிக் குழிவானது («f^{\\prime\\prime}(x) < 0») என்பதால் தொடுகோடு வளைவரையின் மேல் அமையும்; எனவே «L(3.2) = 2.050» என்பது «\\sqrt{4.2} \\approx 2.04939»-ஐவிடச் சற்று அதிகமான மதிப்பீடாகும்.")
           ],
           b("Linear approximation and estimate:", "நேரியல் தோராயமும் மதிப்பீடும்:",
             r"L(x) = \dfrac{x}{4} + \dfrac{5}{4},\qquad f(3.2) \approx 2.050"),
           figure=fig(
               "ex8-1-linear-approx.svg",
               "Graph of y = sqrt(1+x) with its tangent line L(x) = (x+5)/4 at (3, 2) estimating x = 3.2.",
               "y = sqrt(1+x) வளைவரையும் (3, 2)-இல் தொடுகோடு L(x) = (x+5)/4-உம் x = 3.2-இல் மதிப்பீடும்.",
               "Tangent line at «(3, 2)» approximates «f(3.2) = \\sqrt{4.2}».",
               "«(3, 2)»-இல் தொடுகோடு «f(3.2) = \\sqrt{4.2}»-ஐத் தோராயமாக மதிப்பிடுகிறது."
           )),

        # Example 8.2
        ex(2,
           [b("Use linear approximation to find an approximate value of «\\sqrt{9.2}» without using a calculator.",
              "நேரியல் தோராய மதிப்பீட்டு முறை மூலம் «\\sqrt{9.2}»-ன் தோராய மதிப்பைக் கணிப்பான் உதவியில்லாமல் காண்க.")],
           [
               b("Choose «f(x) = \\sqrt{x}» with nearby perfect square «x_0 = 9» and increment «\\Delta x = 0.2».",
                 "«f(x) = \\sqrt{x}» எனக் கொண்டு, அருகிலுள்ள முழு வர்க்கம் «x_0 = 9» மற்றும் «\\Delta x = 0.2» எனத் தேர்ந்தெடுக்க.",
                 r"f(9) = \sqrt{9} = 3,\qquad f^{\prime}(x) = \dfrac{1}{2\sqrt{x}} \implies f^{\prime}(9) = \dfrac{1}{6}"),
               b("Apply «f(x_0 + \\Delta x) \\approx f(x_0) + f^{\\prime}(x_0)\\Delta x».",
                 "«f(x_0 + \\Delta x) \\approx f(x_0) + f^{\\prime}(x_0)\\Delta x» சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\sqrt{9.2} \approx 3 + \dfrac{1}{6}(0.2) = 3 + \dfrac{1}{30} = \dfrac{91}{30} \approx 3.03333")
           ],
           [
               b("Comparing with the calculator value «\\sqrt{9.2} \\approx 3.03315», the approximation is accurate to three decimal places with absolute error «\\approx 0.00018».",
                 "கணிப்பான் மதிப்பு «\\sqrt{9.2} \\approx 3.03315» உடன் ஒப்பிட, இத்தோராயம் மூன்று தசம இடங்களுக்குத் துல்லியமானது; தனிப் பிழை «\\approx 0.00018».")
           ],
           b("Approximate value:", "தோராய மதிப்பு:", r"\sqrt{9.2} \approx 3.03333")),

        # Example 8.3
        ex(3,
           [b("Let us assume that the shape of a soap bubble is a sphere. Use linear approximation to approximate the increase in the surface area of a soap bubble as its radius increases from «5\\text{ cm}» to «5.2\\text{ cm}». Also, calculate the percentage error.",
              "ஒரு சோப்பு நுரையின் வடிவம் கோளமாக உள்ளது என எடுத்துக் கொள்வோம். ஆரம் 5 செமீ-இலிருந்து 5.2 செமீ-ஆக மாறும் போது ஏற்படும் வளைபரப்பின் தோராய அதிகரிப்பை நேரியல் தோராய மதிப்பு முறையில் காண்க. மேலும் அதன் சதவீதப் பிழையையும் காண்க.")],
           [
               b("Differentiate the sphere surface area «S(r) = 4\\pi r^2» and evaluate at «r = 5», «\\Delta r = 0.2».",
                 "கோளத்தின் புறப்பரப்பு «S(r) = 4\\pi r^2»-ஐ வகையிட்டு «r = 5», «\\Delta r = 0.2» எனப் பிரதியிடுக.",
                 r"\begin{aligned} S^{\prime}(r) &= 8\pi r \\ S(5.2) - S(5) &\approx S^{\prime}(5)(0.2) = 8\pi(5)(0.2) = 8\pi\text{ cm}^2 \end{aligned}"),
               b("Compute the exact change «\\Delta S = S(5.2) - S(5)» and then the percentage error.",
                 "துல்லிய மாற்றம் «\\Delta S = S(5.2) - S(5)» மற்றும் சதவீதப் பிழையைக் காண்க.",
                 r"\begin{aligned} S(5.2) - S(5) &= 4\pi(5.2^2 - 5^2) = 108.16\pi - 100\pi = 8.16\pi\text{ cm}^2 \\ \text{Percentage error} &= \dfrac{|8.16\pi - 8\pi|}{8.16\pi} \times 100 = \dfrac{0.16}{8.16} \times 100 \approx 1.9608\% \end{aligned}")
           ],
           [
               b("Relative and percentage errors compare the discrepancy against the actual change «8.16\\pi», so «\\pi» cancels and the percentage error is dimensionless.",
                 "ஒப்பீட்டுப் பிழையும் சதவீதப் பிழையும் உண்மையான மாற்றம் «8.16\\pi» உடன் ஒப்பிடுவதால் «\\pi» நீங்கி அலகு இல்லாத மதிப்பு கிடைக்கிறது.")
           ],
           b("Approximate increase and percentage error:", "தோராய அதிகரிப்பும் சதவீதப் பிழையும்:",
             r"\Delta S \approx 8\pi\text{ cm}^2,\qquad \text{Percentage error} \approx 1.9608\%")),

        # Example 8.4
        ex(4,
           [b("A right circular cylinder has radius «r = 10\\text{ cm}» and height «h = 20\\text{ cm}». Suppose that the radius of the cylinder is increased from «10\\text{ cm}» to «10.1\\text{ cm}» and the height does not change. Estimate the change in the volume of the cylinder. Also, calculate the relative error and percentage error.",
              "ஒரு நேர்வட்ட உருளையின் ஆரம் «r=10» செமீ மற்றும் உயரம் «h=20» செ.மீ. உருளையின் ஆரம் 10 செமீ இலிருந்து 10.1 செமீ-ஆக அதிகரிக்கின்றது என்க. மேலும் உயரம் மாறாமல் உள்ளது எனில் உருளையின் கன அளவில் ஏற்படும் மாற்றத்தைக் கணக்கிடுக. மேலும் அதன் சார்பிழை மற்றும் சதவீதப் பிழையையும் காண்க.")],
           [
               b("With constant height «h = 20», write «V(r) = \\pi r^2 h = 20\\pi r^2» and approximate «\\Delta V \\approx V^{\\prime}(10)(0.1)».",
                 "உயரம் «h = 20» மாறிலி என்பதால் «V(r) = 20\\pi r^2»; «\\Delta V \\approx V^{\\prime}(10)(0.1)» எனக் கணக்கிடுக.",
                 r"\begin{aligned} V^{\prime}(r) &= 40\pi r \\ V(10.1) - V(10) &\approx 40\pi(10)(0.1) = 40\pi\text{ cm}^3 \end{aligned}"),
               b("Find the exact change «V(10.1) - V(10)», relative error, and percentage error.",
                 "துல்லிய மாற்றம் «V(10.1) - V(10)», ஒப்பீட்டுப் பிழை மற்றும் சதவீதப் பிழையைக் காண்க.",
                 r"\begin{aligned} V(10.1) - V(10) &= 20\pi(10.1^2 - 10^2) = 2040.2\pi - 2000\pi = 40.2\pi\text{ cm}^3 \\ \text{Relative error} &= \dfrac{|40.2\pi - 40\pi|}{40.2\pi} = \dfrac{0.2}{40.2} = \dfrac{1}{201} \approx 0.00498 \\ \text{Percentage error} &= \dfrac{1}{201} \times 100 \approx 0.498\% \end{aligned}")
           ],
           [
               b("Notice in the textbook's first line «dV/dt» is a typographical slip for «dV/dr»; the differentiation is with respect to «r» with «h = 20» held constant.",
                 "பாடநூலின் முதல் வரியில் «dV/dt» என்பது «dV/dr»-க்கான அச்சுப் பிழையாகும்; இங்கு «h = 20» மாறிலியாகக் கொண்டு «r» பொறுத்து வகையிடப்படுகிறது.")
           ],
           b("Estimated change, relative error, and percentage error:", "தோராய மாற்றம், ஒப்பீட்டுப் பிழை, சதவீதப் பிழை:",
             r"\Delta V \approx 40\pi\text{ cm}^3,\quad \text{Relative error} = \dfrac{1}{201} \approx 0.00498,\quad \text{Percentage error} \approx 0.498\%")),

        # Example 8.5
        ex(5,
           [b("Let «f, g : (a, b) \\to \\mathbb{R}» be differentiable functions. Show that «d(fg) = f\\,dg + g\\,df».",
              "«f, g : (a, b) \\to \\mathbb{R}» என்பன வகையிடத்தக்க சார்புகள் எனில் «d(fg) = f\\,dg + g\\,df» என நிறுவுக.")],
           [
               b("Let «h(x) = f(x)g(x)». Since «f» and «g» are differentiable on «(a, b)», «h» is differentiable and «dh = h^{\\prime}(x)\\,dx».",
                 "«h(x) = f(x)g(x)» என்க. «f, g» வகையிடத்தக்கவை என்பதால் «h»-உம் «(a, b)»-இல் வகையிடத்தக்கது; எனவே «dh = h^{\\prime}(x)\\,dx».",
                 r"\begin{aligned} dh = h^{\prime}(x)\,dx &= \bigl(f(x)g^{\prime}(x) + f^{\prime}(x)g(x)\bigr)\,dx \\ &= f(x)\bigl(g^{\prime}(x)\,dx\bigr) + g(x)\bigl(f^{\prime}(x)\,dx\bigr) \\ &= f\,dg + g\,df \end{aligned}")
           ],
           [
               b("This is the differential form of the product rule: since «df = f^{\\prime}(x)\\,dx» and «dg = g^{\\prime}(x)\\,dx», the factor «dx» distributes cleanly across both terms.",
                 "இது பெருக்கல் விதியின் வகையீட்டு வடிவமாகும்: «df = f^{\\prime}(x)\\,dx», «dg = g^{\\prime}(x)\\,dx» என்பதால் «dx» இரு உறுப்புகளிலும் பகிரப்படுகிறது.")
           ],
           b("Proved: «d(fg) = f\\,dg + g\\,df».", "நிரூபிக்கப்பட்டது: «d(fg) = f\\,dg + g\\,df».")),

        # Example 8.6
        ex(6,
           [b("Let «g(x) = x^2 + \\sin x». Calculate the differential «dg».",
              "«g(x) = x^2 + \\sin x» எனில் «dg»-ஐக் காண்க.")],
           [
               b("Differentiate «g(x)» with respect to «x» and multiply by «dx».",
                 "«g(x)»-ஐ «x» பொறுத்து வகையிட்டு «dx»-ஆல் பெருக்குக.",
                 r"\begin{aligned} g^{\prime}(x) &= 2x + \cos x \\ dg &= g^{\prime}(x)\,dx = (2x + \cos x)\,dx \end{aligned}")
           ],
           [
               b("The differential «dg = g^{\\prime}(x)\\,dx» is defined for all «x \\in \\mathbb{R}» because both «x^2» and «\\sin x» are everywhere differentiable.",
                 "«x^2» மற்றும் «\\sin x» இரண்டும் «\\mathbb{R}» முழுவதும் வகையிடத்தக்கவை என்பதால் «dg» அனைத்து «x \\in \\mathbb{R}»-க்கும் வரையறுக்கப்படுகிறது.")
           ],
           b("The differential is", "வகையீடு", r"dg = (2x + \cos x)\,dx")),

        # Example 8.7
        ex(7,
           [b("If the radius of a sphere, with radius «10\\text{ cm}», has to decrease by «0.1\\text{ cm}», approximately how much will its volume decrease?",
              "10 செமீ ஆரம் உள்ள கோளத்தின் ஆரம் 0.1 செமீ குறைகின்றது எனில் அதன் கன அளவில் தோராயமாக எவ்வளவு குறையும்?")],
           [
               b("Use «V = \\dfrac{4}{3}\\pi r^3» and its differential «dV = 4\\pi r^2\\,dr» with «r = 10» and «dr = 9.9 - 10 = -0.1».",
                 "«V = \\dfrac{4}{3}\\pi r^3»-இன் வகையீடு «dV = 4\\pi r^2\\,dr»-இல் «r = 10», «dr = -0.1» எனப் பிரதியிடுக.",
                 r"\begin{aligned} dV &= 4\pi r^2\,dr \\ \Delta V \approx dV &= 4\pi(10)^2(-0.1) = -40\pi\text{ cm}^3 \end{aligned}")
           ],
           [
               b("The negative sign indicates a decrease, so the volume decreases by approximately «40\\pi\\text{ cm}^3» (the surface area «4\\pi(10)^2» times the shell thickness «0.1»).",
                 "எதிர்க்குறி குறைவதைக் குறிக்கிறது; எனவே கன அளவு தோராயமாக «40\\pi\\text{ செ.மீ}^3» குறையும்.")
           ],
           b("The volume decreases by approximately", "கன அளவு தோராயமாகக் குறையும் அளவு", r"40\pi\text{ cm}^3")),

        # Example 8.8
        ex(8,
           [b("Let «f(x, y) = \\dfrac{3x - 5y + 8}{x^2 + y^2 + 1}» for all «(x, y) \\in \\mathbb{R}^2». Show that «f» is continuous on «\\mathbb{R}^2».",
              "அனைத்து «(x, y) \\in \\mathbb{R}^2»-க்கும் «f(x, y) = \\dfrac{3x - 5y + 8}{x^2 + y^2 + 1}» எனில் «\\mathbb{R}^2» இல் «f» தொடர்ச்சியானது எனக் காட்டுக.")],
           [
               b("Take an arbitrary point «(a, b) \\in \\mathbb{R}^2». Since «a^2 + b^2 + 1 \\ge 1 \\neq 0», «f(a, b)» is defined.",
                 "ஏதேனும் ஒரு புள்ளி «(a, b) \\in \\mathbb{R}^2» என்க. «a^2 + b^2 + 1 \\ge 1 \\neq 0» என்பதால் «f(a, b)» வரையறுக்கப்படுகிறது.",
                 r"f(a, b) = \dfrac{3a - 5b + 8}{a^2 + b^2 + 1}"),
               b("Evaluate the limit of numerator and denominator separately as «(x, y) \\to (a, b)» and apply the quotient rule for limits.",
                 "«(x, y) \\to (a, b)» எனும்போது தொகுதி மற்றும் பகுதியின் எல்லைகளைத் தனித்தனியே கண்டு வகுத்தல் விதியைப் பயன்படுத்துக.",
                 r"\lim_{(x,y)\to(a,b)} f(x,y) = \dfrac{\lim_{(x,y)\to(a,b)}(3x-5y+8)}{\lim_{(x,y)\to(a,b)}(x^2+y^2+1)} = \dfrac{3a - 5b + 8}{a^2 + b^2 + 1} = f(a,b)")
           ],
           [
               b("Because «\\lim_{(x,y)\\to(a,b)} f(x,y) = f(a,b)» holds at every arbitrary «(a,b) \\in \\mathbb{R}^2», «f» is continuous on all of «\\mathbb{R}^2».",
                 "அனைத்து «(a,b) \\in \\mathbb{R}^2»-க்கும் «\\lim_{(x,y)\\to(a,b)} f(x,y) = f(a,b)» என்பதால் «f» முழு «\\mathbb{R}^2»-இலும் தொடர்ச்சியானது.")
           ],
           b("Proved: «f» is continuous on «\\mathbb{R}^2».", "நிரூபிக்கப்பட்டது: «f» ஆனது «\\mathbb{R}^2»-இல் தொடர்ச்சியானது.")),

        # Example 8.9
        ex(9,
           [b("Consider «f(x, y) = \\dfrac{xy}{x^2 + y^2}» if «(x, y) \\neq (0, 0)» and «f(0, 0) = 0». Show that «f» is not continuous at «(0, 0)» and continuous at all other points of «\\mathbb{R}^2».",
              "«f(x, y) = \\dfrac{xy}{x^2 + y^2}», «(x, y) \\neq (0, 0)» மற்றும் «f(0, 0) = 0» என்ற சார்பை எடுத்துக் கொள்வோம். இந்தச் சார்பு «f», «(0, 0)»-ஐத் தவிர «\\mathbb{R}^2»-ன் மற்ற எல்லா புள்ளிகளிலும் தொடர்ச்சித்தன்மையுடையது என நிறுவுக.")],
           [
               b("For any «(a, b) \\neq (0, 0)», «a^2 + b^2 > 0», so by the quotient rule for limits, «\\lim_{(x,y)\\to(a,b)} f(x,y) = \\dfrac{ab}{a^2+b^2} = f(a,b)».",
                 "«(a, b) \\neq (0, 0)»-க்கு «a^2 + b^2 > 0» என்பதால் «\\lim_{(x,y)\\to(a,b)} f(x,y) = \\dfrac{ab}{a^2+b^2} = f(a,b)»; எனவே மற்ற புள்ளிகளில் தொடர்ச்சியானது."),
               b("At «(0, 0)», approach along straight lines «y = mx»:",
                 "«(0, 0)»-இல் «y = mx» என்ற நேர்க்கோடுகள் வழியே அணுகும்போது:",
                 r"\lim_{\substack{(x,y)\to(0,0)\\y=mx}} \dfrac{xy}{x^2+y^2} = \lim_{x\to 0} \dfrac{mx^2}{(1+m^2)x^2} = \dfrac{m}{1+m^2}")
           ],
           [
               b("Because «\\dfrac{m}{1+m^2}» depends on the slope «m» (e.g., «0» for «m=0» and «\\tfrac{1}{2}» for «m=1»), «\\lim_{(x,y)\\to(0,0)} f(x,y)» does not exist, so «f» is discontinuous at «(0,0)».",
                 "«\\dfrac{m}{1+m^2}» மதிப்பு சாய்வு «m»-ஐப் பொறுத்து மாறுவதால் «(0, 0)»-இல் எல்லை இல்லை; எனவே «f» ஆனது «(0, 0)»-இல் தொடர்ச்சியற்றது.")
           ],
           b("Proved: «f» is discontinuous at «(0, 0)» and continuous on «\\mathbb{R}^2 \\setminus \\{(0,0)\\}».",
             "நிரூபிக்கப்பட்டது: «f» ஆனது «(0, 0)»-இல் தொடர்ச்சியற்றது மற்றும் «\\mathbb{R}^2 \\setminus \\{(0,0)\\}»-இல் தொடர்ச்சியானது.")),

        # Example 8.10
        ex(10,
           [b("Consider «g(x, y) = \\dfrac{2x^2 y}{x^2 + y^2}» if «(x, y) \\neq (0, 0)» and «g(0, 0) = 0». Show that «g» is continuous on «\\mathbb{R}^2».",
              "«g(x, y) = \\dfrac{2x^2 y}{x^2 + y^2}», «(x, y) \\neq (0, 0)» மற்றும் «g(0, 0) = 0» எனில் «\\mathbb{R}^2» இல் «g» தொடர்ச்சியானது என நிறுவுக.")],
           [
               b("For «(a, b) \\neq (0, 0)», the denominator «a^2 + b^2 > 0», so «g» is continuous by the quotient rule.",
                 "«(a, b) \\neq (0, 0)»-க்கு «a^2 + b^2 > 0» என்பதால் «g» தொடர்ச்சியானது."),
               b("At «(0, 0)», use the inequality «2|xy| \\le x^2 + y^2» (since «(|x|-|y|)^2 \\ge 0») to bound «|g(x, y) - g(0, 0)|».",
                 "«(0, 0)»-இல் «2|xy| \\le x^2 + y^2» என்ற சமனிலியைப் பயன்படுத்தி «|g(x, y) - g(0, 0)|»-ஐ வரம்பிடுக.",
                 r"|g(x,y) - g(0,0)| = \left|\dfrac{2x^2 y}{x^2 + y^2}\right| = \dfrac{2|xy||x|}{x^2+y^2} \le \dfrac{(x^2+y^2)|x|}{x^2+y^2} = |x|"),
               b("As «(x, y) \\to (0, 0)», «|x| \\to 0», so by the squeeze principle «\\lim_{(x,y)\\to(0,0)} g(x,y) = 0 = g(0,0)».",
                 "«(x, y) \\to (0, 0)» எனில் «|x| \\to 0»; எனவே «\\lim_{(x,y)\\to(0,0)} g(x,y) = 0 = g(0,0)».")
           ],
           [
               b("The bound «|g(x,y)| \\le |x|» holds in every direction. As the point approaches the origin, the bound tends to zero.",
                 "எந்தப் பாதையில் அணுகினாலும் «|g(x,y)| \\le |x|» என்ற வரம்பு பொருந்தும். ஆதிப்புள்ளியை நெருங்கும்போது இந்த வரம்பு பூச்சியத்தை நெருங்குகிறது.")
           ],
           b("Proved: «g» is continuous on «\\mathbb{R}^2».", "நிரூபிக்கப்பட்டது: «g» ஆனது «\\mathbb{R}^2»-இல் தொடர்ச்சியானது.")),

        # Example 8.11
        ex(11,
           [b("Let «f(x, y) = 0» if «xy \\neq 0» and «f(x, y) = 1» if «xy = 0». (i) Calculate «\\dfrac{\\partial f}{\\partial x}(0, 0),\\; \\dfrac{\\partial f}{\\partial y}(0, 0)». (ii) Show that «f» is not continuous at «(0, 0)».",
              "«xy \\neq 0» எனில் «f(x, y) = 0» மற்றும் «xy = 0» எனில் «f(x, y) = 1» என்க. (i) மதிப்பிடுக: «\\dfrac{\\partial f}{\\partial x}(0, 0),\\; \\dfrac{\\partial f}{\\partial y}(0, 0)». (ii) «(0, 0)» இல் «f» தொடர்ச்சியற்றது என நிறுவுக.")],
           [
               b("For (i), «f» equals 1 everywhere along both coordinate axes («y=0» and «x=0»), so use the limit definition of partial derivatives.",
                 "(i) இரு ஆய அச்சுகளிலும் («y=0», «x=0») «f» மதிப்பு 1 என்பதால் பகுதி வகைக்கெழு வரையறையைப் பயன்படுத்துக.",
                 r"\begin{aligned} \dfrac{\partial f}{\partial x}(0,0) &= \lim_{h\to 0}\dfrac{f(0+h,0)-f(0,0)}{h} = \lim_{h\to 0}\dfrac{1-1}{h} = 0 \\ \dfrac{\partial f}{\partial y}(0,0) &= \lim_{k\to 0}\dfrac{f(0,0+k)-f(0,0)}{k} = \lim_{k\to 0}\dfrac{1-1}{k} = 0 \end{aligned}"),
               b("For (ii), approach «(0, 0)» along the line «y = x» (where «xy = x^2 \\neq 0» for «x \\neq 0»).",
                 "(ii) «y = x» என்ற கோட்டின் வழியே «(0, 0)»-ஐ அணுகுக.",
                 r"\lim_{\substack{(x,y)\to(0,0)\\y=x}} f(x,y) = 0 \neq 1 = f(0,0)")
           ],
           [
               b("This counterexample shows that the existence of first partial derivatives at «(0, 0)» does not guarantee continuity at «(0, 0)».",
                 "முதல் வரிசைப் பகுதி வகைக்கெழுக்கள் «(0, 0)»-இல் இருந்தாலும் சார்பு «(0, 0)»-இல் தொடர்ச்சியாக இருக்க வேண்டியதில்லை என்பதை இவ்வுதாரணம் காட்டுகிறது.")
           ],
           b("(i) «\\dfrac{\\partial f}{\\partial x}(0,0) = 0,\\; \\dfrac{\\partial f}{\\partial y}(0,0) = 0»; (ii) «f» is not continuous at «(0,0)».",
             "(i) «\\dfrac{\\partial f}{\\partial x}(0,0) = 0,\\; \\dfrac{\\partial f}{\\partial y}(0,0) = 0»; (ii) «f» ஆனது «(0,0)»-இல் தொடர்ச்சியற்றது.")),

        # Example 8.12
        ex(12,
           [b("Let «F(x, y) = x^3 y + y^2 x + 7» for all «(x, y) \\in \\mathbb{R}^2». Calculate «\\dfrac{\\partial F}{\\partial x}(-1, 3)» and «\\dfrac{\\partial F}{\\partial y}(-2, 1)».",
              "அனைத்து «(x, y) \\in \\mathbb{R}^2»-க்கும் «F(x, y) = x^3 y + y^2 x + 7» எனில் «\\dfrac{\\partial F}{\\partial x}(-1, 3)» மற்றும் «\\dfrac{\\partial F}{\\partial y}(-2, 1)» ஆகியவற்றைக் காண்க.")],
           [
               b("Differentiate «F» with respect to «x» holding «y» constant, then evaluate at «(-1, 3)».",
                 "«y»-ஐ மாறிலியாகக் கொண்டு «x» பொறுத்து வகையிட்டு «(-1, 3)»-இல் மதிப்பிடுக.",
                 r"\begin{aligned} \dfrac{\partial F}{\partial x}(x,y) &= 3x^2 y + y^2 \\ \dfrac{\partial F}{\partial x}(-1,3) &= 3(-1)^2(3) + 3^2 = 9 + 9 = 18 \end{aligned}"),
               b("Differentiate «F» with respect to «y» holding «x» constant, then evaluate at «(-2, 1)».",
                 "«x»-ஐ மாறிலியாகக் கொண்டு «y» பொறுத்து வகையிட்டு «(-2, 1)»-இல் மதிப்பிடுக.",
                 r"\begin{aligned} \dfrac{\partial F}{\partial y}(x,y) &= x^3 + 2xy \\ \dfrac{\partial F}{\partial y}(-2,1) &= (-2)^3 + 2(-2)(1) = -8 - 4 = -12 \end{aligned}")
           ],
           [
               b("When taking «\\partial F / \\partial x», any term depending only on «y» or constants differentiates to 0.",
                 "«\\partial F / \\partial x» காணும்போது «y»-ஐ மட்டுமே கொண்ட உறுப்புகளும் மாறிலிகளும் 0 ஆகும்.")
           ],
           b("The partial derivative values are", "பகுதி வகைக்கெழு மதிப்புகள்",
             r"\dfrac{\partial F}{\partial x}(-1,3) = 18,\qquad \dfrac{\partial F}{\partial y}(-2,1) = -12")),

        # Example 8.13
        ex(13,
           [b("Let «f(x, y) = \\sin(xy^2) + e^{x^3 + 5y}» for all «(x, y) \\in \\mathbb{R}^2». Calculate «\\dfrac{\\partial f}{\\partial x}», «\\dfrac{\\partial f}{\\partial y}», «\\dfrac{\\partial^2 f}{\\partial y \\partial x}» and «\\dfrac{\\partial^2 f}{\\partial x \\partial y}».",
              "அனைத்து «(x, y) \\in \\mathbb{R}^2»-க்கும் «f(x, y) = \\sin(xy^2) + e^{x^3 + 5y}» எனில் «\\dfrac{\\partial f}{\\partial x}», «\\dfrac{\\partial f}{\\partial y}», «\\dfrac{\\partial^2 f}{\\partial y \\partial x}», «\\dfrac{\\partial^2 f}{\\partial x \\partial y}» ஆகியவற்றைக் காண்க.")],
           [
               b("Compute the first partial derivatives using the chain rule (holding the other variable constant).",
                 "மற்ற மாறியை மாறிலியாகக் கொண்டு சங்கிலி விதியால் முதல் வரிசைப் பகுதி வகைக்கெழுக்களைக் காண்க.",
                 r"\begin{aligned} \dfrac{\partial f}{\partial x} &= y^2 \cos(xy^2) + 3x^2 e^{x^3 + 5y} \\ \dfrac{\partial f}{\partial y} &= 2xy \cos(xy^2) + 5 e^{x^3 + 5y} \end{aligned}"),
               b("Differentiate «\\partial f / \\partial x» with respect to «y» and «\\partial f / \\partial y» with respect to «x» using the product and chain rules.",
                 "பெருக்கல் மற்றும் சங்கிலி விதிகளைப் பயன்படுத்தி இரண்டாம் வரிசைக் கலப்புப் பகுதி வகைக்கெழுக்களைக் காண்க.",
                 r"\begin{aligned} \dfrac{\partial^2 f}{\partial y \partial x} &= \dfrac{\partial}{\partial y}\!\left(y^2 \cos(xy^2) + 3x^2 e^{x^3 + 5y}\right) \\ &= 2y\cos(xy^2) - 2xy^3\sin(xy^2) + 15x^2 e^{x^3 + 5y} \\ \dfrac{\partial^2 f}{\partial x \partial y} &= \dfrac{\partial}{\partial x}\!\left(2xy \cos(xy^2) + 5 e^{x^3 + 5y}\right) \\ &= 2y\cos(xy^2) - 2xy^3\sin(xy^2) + 15x^2 e^{x^3 + 5y} \end{aligned}")
           ],
           [
               b("Because both mixed partials are continuous on «\\mathbb{R}^2», Clairaut's theorem guarantees «f_{xy} = f_{yx}» everywhere.",
                 "இரு கலப்புப் பகுதி வகைக்கெழுக்களும் «\\mathbb{R}^2»-இல் தொடர்ச்சியானவை என்பதால் கிளாராய்டின் தேற்றப்படி «f_{xy} = f_{yx}» எப்போதும் சமம்.")
           ],
           b("First and mixed partial derivatives:", "முதல் மற்றும் கலப்புப் பகுதி வகைக்கெழுக்கள்:",
             r"\begin{aligned} &f_x = y^2\cos(xy^2) \\ &\qquad + 3x^2 e^{x^3+5y} \\ &f_y = 2xy\cos(xy^2) \\ &\qquad + 5e^{x^3+5y} \\ &\dfrac{\partial^2 f}{\partial y \partial x} = \dfrac{\partial^2 f}{\partial x \partial y} \\ &\qquad = 2y\cos(xy^2) \\ &\qquad - 2xy^3\sin(xy^2) \\ &\qquad + 15x^2 e^{x^3+5y} \end{aligned}")),

        # Example 8.14
        ex(14,
           [b("Let «w(x, y) = xy + \\dfrac{e^y}{y^2 + 1}» for all «(x, y) \\in \\mathbb{R}^2». Calculate «\\dfrac{\\partial^2 w}{\\partial y \\partial x}» and «\\dfrac{\\partial^2 w}{\\partial x \\partial y}».",
              "அனைத்து «(x, y) \\in \\mathbb{R}^2»-க்கும் «w(x, y) = xy + \\dfrac{e^y}{y^2 + 1}» எனில் «\\dfrac{\\partial^2 w}{\\partial y \\partial x}» மற்றும் «\\dfrac{\\partial^2 w}{\\partial x \\partial y}» காண்க.")],
           [
               b("Differentiate with respect to «x» first (the term «e^y / (y^2 + 1)» is constant in «x»), then with respect to «y».",
                 "முதலில் «x» பொறுத்து வகையிட்டு, பின்னர் «y» பொறுத்து வகையிடுக.",
                 r"\dfrac{\partial w}{\partial x} = y + 0 = y \implies \dfrac{\partial^2 w}{\partial y \partial x} = \dfrac{\partial}{\partial y}(y) = 1"),
               b("Differentiate with respect to «y» first, then with respect to «x» (where the «y»-only quotient drops out).",
                 "முதலில் «y» பொறுத்து வகையிட்டு, பின்னர் «x» பொறுத்து வகையிடுக.",
                 r"\dfrac{\partial w}{\partial y} = x + \dfrac{(y^2+1)e^y - 2ye^y}{(y^2+1)^2} \implies \dfrac{\partial^2 w}{\partial x \partial y} = 1 + 0 = 1")
           ],
           [
               b("Since «y^2 + 1 \\ge 1», the denominator never vanishes on «\\mathbb{R}^2», and both mixed partial derivatives equal «1».",
                 "«y^2 + 1 \\ge 1» என்பதால் பகுதி ஒருபோதும் பூச்சியமாகாது; இரு கலப்புப் பகுதி வகைக்கெழுக்களும் «1» ஆகும்.")
           ],
           b("Both mixed partial derivatives equal", "இரு கலப்புப் பகுதி வகைக்கெழுக்களின் மதிப்பு",
             r"\dfrac{\partial^2 w}{\partial y \partial x} = \dfrac{\partial^2 w}{\partial x \partial y} = 1")),

        # Example 8.15
        ex(15,
           [b("Let «u(x, y) = e^{-2y} \\cos(2x)» for all «(x, y) \\in \\mathbb{R}^2». Prove that «u» is a harmonic function in «\\mathbb{R}^2».",
              "அனைத்து «(x, y) \\in \\mathbb{R}^2»-க்கும் «u(x, y) = e^{-2y} \\cos(2x)» எனில் «\\mathbb{R}^2» இல் «u» சீரானது என நிறுவுக.")],
           [
               b("Find «u_{xx}» by differentiating twice with respect to «x» (holding «y» constant).",
                 "«y»-ஐ மாறிலியாகக் கொண்டு «x» பொறுத்து இருமுறை வகையிட்டு «u_{xx}» காண்க.",
                 r"u_x = -2e^{-2y}\sin(2x) \implies u_{xx} = -4e^{-2y}\cos(2x)"),
               b("Find «u_{yy}» by differentiating twice with respect to «y» (holding «x» constant), then add «u_{xx} + u_{yy}».",
                 "«x»-ஐ மாறிலியாகக் கொண்டு «y» பொறுத்து இருமுறை வகையிட்டு «u_{yy}» கண்டு «u_{xx} + u_{yy}»-ஐக் கூட்டுக.",
                 r"\begin{aligned} u_y &= -2e^{-2y}\cos(2x) \implies u_{yy} = 4e^{-2y}\cos(2x) \\ u_{xx} + u_{yy} &= -4e^{-2y}\cos(2x) + 4e^{-2y}\cos(2x) = 0 \end{aligned}")
           ],
           [
               b("A function «u» with continuous second partial derivatives satisfying Laplace's equation «\\dfrac{\\partial^2 u}{\\partial x^2} + \\dfrac{\\partial^2 u}{\\partial y^2} = 0» on «\\mathbb{R}^2» is harmonic.",
                 "தொடர்ச்சியான இரண்டாம் வரிசைப் பகுதி வகைக்கெழுக்களைக் கொண்டு லாப்லாஸ் சமன்பாடு «u_{xx} + u_{yy} = 0»-ஐ நிறைவு செய்யும் சார்பு இசைச் சார்பாகும்.")
           ],
           b("Proved: «u_{xx} + u_{yy} = 0», so «u» is harmonic in «\\mathbb{R}^2».",
             "நிரூபிக்கப்பட்டது: «u_{xx} + u_{yy} = 0» என்பதால் «u» ஒரு இசைச் சார்பு.")),

        # Example 8.16
        ex(16,
           [b("If «w(x, y, z) = x^2 y + y^2 z + z^2 x», «x, y, z \\in \\mathbb{R}», find the differential «dw».",
              "«w(x, y, z) = x^2 y + y^2 z + z^2 x», «x, y, z \\in \\mathbb{R}», எனில் வகையீடு «dw» காண்க.")],
           [
               b("Compute the three partial derivatives «w_x», «w_y», and «w_z».",
                 "மூன்று பகுதி வகைக்கெழுக்கள் «w_x», «w_y», «w_z»-ஐக் காண்க.",
                 r"w_x = 2xy + z^2,\qquad w_y = x^2 + 2yz,\qquad w_z = y^2 + 2zx"),
               b("Substitute into the total differential formula «dw = w_x\\,dx + w_y\\,dy + w_z\\,dz».",
                 "மொத்த வகையீட்டுச் சூத்திரம் «dw = w_x\\,dx + w_y\\,dy + w_z\\,dz»-இல் பிரதியிடுக.",
                 r"dw = (2xy + z^2)\,dx + (2yz + x^2)\,dy + (2zx + y^2)\,dz")
           ],
           [
               b("Each partial derivative treats the other two variables as constants.",
                 "ஒவ்வொரு பகுதி வகைக்கெழுவிலும் மற்ற இரு மாறிகளும் மாறிலிகளாகக் கருதப்படுகின்றன.")
           ],
           b("The total differential is", "மொத்த வகையீடு",
             r"\begin{aligned} dw ={}& (2xy + z^2)\,dx \\ &+ (2yz + x^2)\,dy \\ &+ (2zx + y^2)\,dz \end{aligned}")),

        # Example 8.17
        ex(17,
           [b("Let «U(x, y, z) = x^2 - xy + 3\\sin z», «x, y, z \\in \\mathbb{R}». Find the linear approximation for «U» at «(2, -1, 0)».",
              "«U(x, y, z) = x^2 - xy + 3\\sin z», «x, y, z \\in \\mathbb{R}» எனில் «(2, -1, 0)» இல் «U» இன் நேரியல் தோராய மதிப்பு காண்க.")],
           [
               b("Evaluate «U» and its partial derivatives «U_x», «U_y», «U_z» at «(2, -1, 0)».",
                 "«(2, -1, 0)»-இல் «U» மற்றும் «U_x, U_y, U_z» மதிப்புகளைக் காண்க.",
                 r"\begin{aligned} U(2,-1,0) &= 2^2 - 2(-1) + 3\sin 0 = 6 \\ U_x = 2x - y &\implies U_x(2,-1,0) = 4 - (-1) = 5 \\ U_y = -x &\implies U_y(2,-1,0) = -2 \\ U_z = 3\cos z &\implies U_z(2,-1,0) = 3\cos 0 = 3 \end{aligned}"),
               b("Substitute into «L(x,y,z) = U(x_0,y_0,z_0) + U_x(x_0,y_0,z_0)(x-x_0) + U_y(x_0,y_0,z_0)(y-y_0) + U_z(x_0,y_0,z_0)(z-z_0)».",
                 "நேரியல் தோராயச் சூத்திரத்தில் பிரதியிட்டுச் சுருக்குக.",
                 r"L(x,y,z) = 6 + 5(x-2) - 2(y+1) + 3(z-0) = 5x - 2y + 3z - 6")
           ],
           [
               b("Check at the base point: «L(2, -1, 0) = 10 + 2 + 0 - 6 = 6 = U(2, -1, 0)».",
                 "சரிபார்ப்பு: «L(2, -1, 0) = 10 + 2 + 0 - 6 = 6 = U(2, -1, 0)».")
           ],
           b("The linear approximation is", "நேரியல் தோராயம்", r"L(x, y, z) = 5x - 2y + 3z - 6")),

        # Example 8.18
        ex(18,
           [b(r"Verify the above theorem for «F(x,y)=x^2-2y^2+2xy» and «x(t)=\cos t,y(t)=\sin t,t\in[0,2\pi]».",
              r"«F(x,y)=x^2-2y^2+2xy» மற்றும் «x(t)=\cos t,y(t)=\sin t,t\in[0,2\pi]» என்ற சார்பிற்கு மேற்கண்ட தேற்றத்தைச் சரிபார்க்கவும்.")],
           [
               b(r"The theorem here is the chain rule for a function of two variables.",
                 r"இங்கு குறிப்பிடப்படுவது இரு மாறிகளின் சார்புக்கான சங்கிலி விதி.",
                 r"\dfrac{dF}{dt}=F_x\dfrac{dx}{dt}+F_y\dfrac{dy}{dt}"),
               b("Substitute «x(t) = \\cos t» and «y(t) = \\sin t» directly into «F» and differentiate with respect to «t».",
                 "«x(t) = \\cos t», «y(t) = \\sin t» என «F»-இல் நேரடியாகப் பிரதியிட்டு «t» பொறுத்து வகையிடுக.",
                 r"\begin{aligned} F(t) &= \cos^2 t - 2\sin^2 t + 2\cos t\sin t \\ \dfrac{dF}{dt} &= 2\cos t(-\sin t) - 4\sin t\cos t + 2(\cos^2 t - \sin^2 t) \\ &= -6\cos t\sin t + 2(\cos^2 t - \sin^2 t) \end{aligned}"),
               b("Now compute via the multivariable chain rule «\\dfrac{\\partial F}{\\partial x}\\dfrac{dx}{dt} + \\dfrac{\\partial F}{\\partial y}\\dfrac{dy}{dt}».",
                 "இப்போது பல மாறிச் சங்கிலி விதி மூலம் கணக்கிடுக.",
                 r"\begin{aligned} \dfrac{\partial F}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial F}{\partial y}\dfrac{dy}{dt} &= (2x + 2y)(-\sin t) + (2x - 4y)(\cos t) \\ &= 2(\cos t + \sin t)(-\sin t) + 2(\cos t - 2\sin t)(\cos t) \\ &= -6\cos t\sin t + 2(\cos^2 t - \sin^2 t) = \dfrac{dF}{dt} \end{aligned}")
           ],
           [
               b("Both expressions simplify to «2\\cos 2t - 3\\sin 2t», confirming the chain rule.",
                 "இரு வழிமுறைகளும் «2\\cos 2t - 3\\sin 2t» என ஒரே மதிப்பைத் தருவதால் சங்கிலி விதி சரிபார்க்கப்பட்டது.")
           ],
           b("Verified: both methods give «-6\\cos t\\sin t + 2(\\cos^2 t - \\sin^2 t)».",
             "சரிபார்க்கப்பட்டது: இரு முறைகளிலும் «-6\\cos t\\sin t + 2(\\cos^2 t - \\sin^2 t)» கிடைக்கிறது.")),

        # Example 8.19
        ex(19,
           [b("Let «g(x, y) = x^2 - yx + \\sin(x+y)», «x(t) = e^{3t}», «y(t) = t^2», «t \\in \\mathbb{R}». Find «\\dfrac{dg}{dt}».",
              "«g(x, y) = x^2 - yx + \\sin(x+y)», «x(t) = e^{3t}», «y(t) = t^2», «t \\in \\mathbb{R}» எனில் «\\dfrac{dg}{dt}»-ஐக் காண்க.")],
           [
               b("Find the partial derivatives of «g» and the derivatives of «x(t)» and «y(t)».",
                 "«g»-ன் பகுதி வகைக்கெழுக்களையும் «x(t), y(t)» வகைக்கெழுக்களையும் காண்க.",
                 r"\dfrac{\partial g}{\partial x} = 2x - y + \cos(x+y),\quad \dfrac{\partial g}{\partial y} = -x + \cos(x+y),\quad \dfrac{dx}{dt} = 3e^{3t},\quad \dfrac{dy}{dt} = 2t"),
               b("Apply the chain rule «\\dfrac{dg}{dt} = \\dfrac{\\partial g}{\\partial x}\\dfrac{dx}{dt} + \\dfrac{\\partial g}{\\partial y}\\dfrac{dy}{dt}» and substitute «x = e^{3t}», «y = t^2».",
                 "சங்கிலி விதியில் «x = e^{3t}», «y = t^2» எனப் பிரதியிட்டுச் சுருக்குக.",
                 r"\begin{aligned} \dfrac{dg}{dt} &= \bigl(2x - y + \cos(x+y)\bigr)(3e^{3t}) + \bigl(-x + \cos(x+y)\bigr)(2t) \\ &= \bigl(2e^{3t} - t^2 + \cos(e^{3t}+t^2)\bigr)(3e^{3t}) + \bigl(-e^{3t} + \cos(e^{3t}+t^2)\bigr)(2t) \\ &= 6e^{6t} - 3t^2 e^{3t} + 3e^{3t}\cos(e^{3t}+t^2) - 2t e^{3t} + 2t\cos(e^{3t}+t^2) \end{aligned}")
           ],
           [
               b("The dependency tree has two paths from «g» to «t» (via «x» and via «y»); multiplying along each path and adding gives «dg/dt».",
                 "சார்பு மரத்தில் «g»-லிருந்து «t»-க்கு «x» மற்றும் «y» வழியே இரு பாதைகள் உள்ளன; ஒவ்வொன்றையும் பெருக்கிக் கூட்ட «dg/dt» கிடைக்கும்.")
           ],
           b("The total derivative is", "மொத்த வகைக்கெழு",
             r"\begin{aligned} \dfrac{dg}{dt} ={}& 6e^{6t} \\ &- (3t^2 + 2t)e^{3t} \\ &+ (3e^{3t} + 2t) \\ &\quad\cdot\cos(e^{3t} + t^2) \end{aligned}"),
           figure=fig(
               "ex8-19-tree.svg",
               "Dependency tree for g(x, y) with x(t) and y(t).",
               "x(t) மற்றும் y(t)-ஐக் கொண்ட g(x, y)-க்கான சார்பு மரம்.",
               "Chain-rule tree diagram from «g(x,y)» to «t».",
               "«g(x,y)»-லிருந்து «t»-க்கான சங்கிலி விதி மர வரைபடம்."
           )),

        # Example 8.20
        ex(20,
           [b("Let «g(x, y) = 2y + x^2», «x = 2r - s», «y = r^2 + 2s», «r, s \\in \\mathbb{R}». Find «\\dfrac{\\partial g}{\\partial r}», «\\dfrac{\\partial g}{\\partial s}».",
              "சார்பு «g(x, y) = 2y + x^2», «x = 2r - s», «y = r^2 + 2s», «r, s \\in \\mathbb{R}» எனில் «\\dfrac{\\partial g}{\\partial r}», «\\dfrac{\\partial g}{\\partial s}» ஆகியவற்றைக் காண்க.")],
           [
               b("Compute all first partial derivatives of «g(x,y)» and of «x(r,s), y(r,s)».",
                 "«g(x,y)» மற்றும் «x(r,s), y(r,s)»-ன் பகுதி வகைக்கெழுக்களைக் காண்க.",
                 r"\dfrac{\partial g}{\partial x} = 2x,\quad \dfrac{\partial g}{\partial y} = 2,\quad \dfrac{\partial x}{\partial r} = 2,\quad \dfrac{\partial x}{\partial s} = -1,\quad \dfrac{\partial y}{\partial r} = 2r,\quad \dfrac{\partial y}{\partial s} = 2"),
               b("Apply the multivariable chain rule for «\\partial g / \\partial r» and «\\partial g / \\partial s» and substitute «x = 2r - s».",
                 "சங்கிலி விதியால் «\\partial g / \\partial r» மற்றும் «\\partial g / \\partial s» கணக்கிடுக.",
                 r"\begin{aligned} \dfrac{\partial g}{\partial r} &= \dfrac{\partial g}{\partial x}\dfrac{\partial x}{\partial r} + \dfrac{\partial g}{\partial y}\dfrac{\partial y}{\partial r} = 2x(2) + 2(2r) = 4(2r - s) + 4r = 12r - 4s \\ \dfrac{\partial g}{\partial s} &= \dfrac{\partial g}{\partial x}\dfrac{\partial x}{\partial s} + \dfrac{\partial g}{\partial y}\dfrac{\partial y}{\partial s} = 2x(-1) + 2(2) = -2(2r - s) + 4 = 2s - 4r + 4 \end{aligned}")
           ],
           [
               b("Direct substitution check: «g(r,s) = 2(r^2+2s) + (2r-s)^2 = 6r^2 - 4rs + s^2 + 4s», whose partials are indeed «12r - 4s» and «2s - 4r + 4».",
                 "நேரடிப் பிரதியிடல் சரிபார்ப்பு: «g(r,s) = 6r^2 - 4rs + s^2 + 4s»; இதன் பகுதி வகைக்கெழுக்கள் «12r - 4s» மற்றும் «2s - 4r + 4».")
           ],
           b("The partial derivatives are", "பகுதி வகைக்கெழுக்கள்",
             r"\begin{aligned} \dfrac{\partial g}{\partial r} &= 12r - 4s \\ \dfrac{\partial g}{\partial s} &= 2s - 4r + 4 \end{aligned}"),
           figure=fig(
               "ex8-20-tree.svg",
               "Dependency tree for g(x, y) with x(r, s) and y(r, s).",
               "x(r, s) மற்றும் y(r, s)-ஐக் கொண்ட g(x, y)-க்கான சார்பு மரம்.",
               "Chain-rule tree diagram from «g(x,y)» to «r» and «s».",
               "«g(x,y)»-லிருந்து «r» மற்றும் «s»-க்கான சங்கிலி விதி மர வரைபடம்."
           )),

        # Example 8.21
        ex(21,
           [b("Show that «F(x, y) = \\dfrac{x^2 + 5xy - 10y^2}{3x + 7y}» is a homogeneous function of degree 1.",
              "சார்பு «F(x, y) = \\dfrac{x^2 + 5xy - 10y^2}{3x + 7y}» படி 1 உடைய சமபடித்தான சார்பு எனக்காட்டுக.")],
           [
               b("Replace «x» by «\\lambda x» and «y» by «\\lambda y» (for «\\lambda \\neq 0» and «3x + 7y \\neq 0») and factor out powers of «\\lambda».",
                 "«x»-க்கு «\\lambda x» மற்றும் «y»-க்கு «\\lambda y» எனப் பிரதியிட்டு «\\lambda»-வின் அடுக்குகளை வெளியே எடுக்க.",
                 r"\begin{aligned} F(\lambda x, \lambda y) &= \dfrac{(\lambda x)^2 + 5(\lambda x)(\lambda y) - 10(\lambda y)^2}{3\lambda x + 7\lambda y} \\ &= \dfrac{\lambda^2}{\lambda}\left(\dfrac{x^2 + 5xy - 10y^2}{3x + 7y}\right) = \lambda^1 F(x, y) \end{aligned}")
           ],
           [
               b("Because «F(\\lambda x, \\lambda y) = \\lambda^1 F(x, y)» on the domain «3x + 7y \\neq 0» (with «\\lambda \\neq 0»), «F» is homogeneous of degree «p = 1».",
                 "«3x + 7y \\neq 0» மற்றும் «\\lambda \\neq 0» எனும்போது «F(\\lambda x, \\lambda y) = \\lambda^1 F(x, y)» என்பதால் «F» படி 1 உடைய சமபடித்தான சார்பாகும்.")
           ],
           b("Proved: «F(\\lambda x, \\lambda y) = \\lambda F(x, y)», so «F» is homogeneous of degree 1.",
             "நிரூபிக்கப்பட்டது: «F(\\lambda x, \\lambda y) = \\lambda F(x, y)» என்பதால் «F» படி 1 உடைய சமபடித்தான சார்பு.")),

        # Example 8.22
        ex(22,
           [b("If «u = \\sin^{-1}\\!\\left(\\dfrac{x+y}{\\sqrt{x}+\\sqrt{y}}\\right)», show that «x\\dfrac{\\partial u}{\\partial x} + y\\dfrac{\\partial u}{\\partial y} = \\dfrac{1}{2}\\tan u».",
              "«u = \\sin^{-1}\\!\\left(\\dfrac{x+y}{\\sqrt{x}+\\sqrt{y}}\\right)», எனில் «x\\dfrac{\\partial u}{\\partial x} + y\\dfrac{\\partial u}{\\partial y} = \\dfrac{1}{2}\\tan u» என நிறுவுக.")],
           [
               b("Use «x,y>0» and «0<f(x,y)<1» so that the square roots and inverse sine are differentiable. Set «f(x,y)=\\sin u» and check how it scales.",
                 "«x,y>0», «0<f(x,y)<1» என்ற பகுதியில் வர்க்கமூலங்களையும் தலைகீழ் சைன் சார்பையும் வகையிடலாம். «f(x,y)=\\sin u» என வைத்து, அளவு மாற்றத்தை ஆராய்க.",
                 r"f(\lambda x, \lambda y) = \dfrac{\lambda(x+y)}{\sqrt{\lambda}(\sqrt{x}+\sqrt{y})} = \lambda^{1/2} f(x, y)\qquad (\lambda > 0)"),
               b("Apply Euler's theorem to «f = \\sin u» of degree «p = \\tfrac{1}{2}».",
                 "படி «p = \\tfrac{1}{2}» உடைய «f = \\sin u»-க்கு ஆய்லரின் தேற்றத்தைப் பயன்படுத்துக.",
                 r"\begin{aligned} x\dfrac{\partial}{\partial x}(\sin u) + y\dfrac{\partial}{\partial y}(\sin u) &= \dfrac{1}{2}\sin u \\ x\cos u\dfrac{\partial u}{\partial x} + y\cos u\dfrac{\partial u}{\partial y} &= \dfrac{1}{2}\sin u \\ x\dfrac{\partial u}{\partial x} + y\dfrac{\partial u}{\partial y} &= \dfrac{1}{2}\tan u \qquad (\cos u \neq 0) \end{aligned}")
           ],
           [
               b("«u» itself is not homogeneous, so we apply Euler's theorem to «\\sin u» instead and divide by «\\cos u \\neq 0».",
                 "«u» நேரடியாகச் சமபடித்தான சார்பு அல்ல; எனவே «\\sin u»-க்கு ஆய்லரின் தேற்றத்தைப் பயன்படுத்தி «\\cos u \\neq 0»-ஆல் வகுக்கிறோம்.")
           ],
           b("Proved: «x\\dfrac{\\partial u}{\\partial x} + y\\dfrac{\\partial u}{\\partial y} = \\dfrac{1}{2}\\tan u».",
             "நிரூபிக்கப்பட்டது: «x\\dfrac{\\partial u}{\\partial x} + y\\dfrac{\\partial u}{\\partial y} = \\dfrac{1}{2}\\tan u».")),
    ]
