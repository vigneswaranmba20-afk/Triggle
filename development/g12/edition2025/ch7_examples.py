"""Chapter 7 Applications of Differential Calculus: Worked Examples 7.1–7.72 (2025 TN edition, Vol. 2)."""
from content import block as b, pair as p

INV = {
    1: (2, 3), 2: (4, 4), 3: (4, 5), 4: (5, 5), 5: (5, 5), 6: (5, 6),
    7: (6, 6), 8: (7, 7), 9: (7, 7), 10: (7, 8), 11: (10, 10), 12: (10, 10),
    13: (10, 11), 14: (11, 12), 15: (12, 12), 16: (13, 13), 17: (13, 14), 18: (14, 14),
    19: (15, 16), 20: (16, 17), 21: (16, 17), 22: (16, 18), 23: (17, 18), 24: (17, 18),
    25: (19, 20), 26: (20, 21), 27: (20, 21), 28: (20, 21), 29: (21, 22), 30: (23, 24),
    31: (23, 24), 32: (24, 25), 33: (26, 27), 34: (26, 27), 35: (27, 28), 36: (27, 28),
    37: (27, 28), 38: (28, 29), 39: (28, 29), 40: (29, 30), 41: (29, 30), 42: (29, 30),
    43: (30, 31), 44: (30, 31), 45: (31, 32), 46: (33, 34), 47: (34, 35), 48: (35, 36),
    49: (35, 36), 50: (37, 38), 51: (37, 38), 52: (37, 38), 53: (37, 39), 54: (38, 39),
    55: (38, 40), 56: (39, 40), 57: (41, 43), 58: (42, 43), 59: (43, 44), 60: (43, 44),
    61: (44, 45), 62: (44, 46), 63: (45, 47), 64: (46, 48), 65: (46, 48), 66: (49, 51),
    67: (49, 51), 68: (49, 52), 69: (50, 53), 70: (51, 53), 71: (51, 54), 72: (52, 55),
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
        id=f"g12-ch7-example-7.{n}",
        chapter=7,
        exercise="7.examples",
        kind="textbook-example",
        key=f"7.{n}",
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
        # Example 7.1
        ex(1,
           [b("For the function «f(x) = x^2», «x \\in [0, 2]», compute the average rate of change in the subintervals «[0, 0.5]», «[0.5, 1]», «[1, 1.5]», «[1.5, 2]» and the instantaneous rate of change at the points «x = 0.5, 1, 1.5, 2».",
              "«f(x) = x^2», «x \\in [0, 2]» எனும் சார்பிற்கு «[0, 0.5]», «[0.5, 1]», «[1, 1.5]», «[1.5, 2]» என்ற உள் இடைவெளிகளில் சராசரி மாறுபாட்டு வீதத்தையும் மற்றும் «x = 0.5, 1, 1.5, 2» புள்ளிகளில் ஏற்படும் கணப்பொழுது மாறுபாட்டு வீதங்களையும் காண்க.")],
           [
               b("Compute the average rate of change «\\dfrac{f(b)-f(a)}{b-a}» on each subinterval of length «0.5».",
                 "«0.5» நீளமுள்ள ஒவ்வொரு உள் இடைவெளியிலும் சராசரி மாறுபாட்டு வீதம் «\\dfrac{f(b)-f(a)}{b-a}» காண்க.",
                 r"\begin{aligned} [0, 0.5]: &\; \dfrac{0.25 - 0}{0.5} = 0.5, \qquad [0.5, 1]: \; \dfrac{1 - 0.25}{0.5} = 1.5 \\ [1, 1.5]: &\; \dfrac{2.25 - 1}{0.5} = 2.5, \qquad [1.5, 2]: \; \dfrac{4 - 2.25}{0.5} = 3.5 \end{aligned}"),
               b("Compute the instantaneous rate of change «f^{\\prime}(x) = 2x» at each point.",
                 "«f^{\\prime}(x) = 2x» மூலம் கணப்பொழுது மாறுபாட்டு வீதத்தைக் காண்க.",
                 r"f^{\prime}(0.5) = 1,\quad f^{\prime}(1) = 2,\quad f^{\prime}(1.5) = 3,\quad f^{\prime}(2) = 4")
           ],
           [
               b("For a quadratic function «x^2», the average rate of change on «[a, b]» equals «a + b», which matches the instantaneous rate «2x» at the midpoint «(a+b)/2».",
                 "இருபடிச் சார்பு «x^2»-க்கு «[a, b]»-இல் சராசரி மாறுபாட்டு வீதம் நடுப்புள்ளி «(a+b)/2»-இல் உள்ள கணப்பொழுது மாறுபாட்டு வீதத்திற்குச் சமம்.")
           ],
           b("Average rates: «0.5, 1.5, 2.5, 3.5»; Instantaneous rates: «1, 2, 3, 4».",
             "சராசரி வீதங்கள்: «0.5, 1.5, 2.5, 3.5»; கணப்பொழுது வீதங்கள்: «1, 2, 3, 4».")),

        # Example 7.2
        ex(2,
           [b("The temperature «T» in Celsius in a long rod of length «10\\text{ m}», insulated at both ends, is a function of length «x» given by «T = x(10 - x)». Prove that the rate of change of temperature at the midpoint of the rod is zero.",
              "இருமுனைகளிலும் காப்பிடப்பட்ட 10 மீ நீளமுள்ள ஒரு கம்பியின் வெப்பநிலை செல்சியசில் நீளம் «x» சார்பாக «T = x(10 - x)» எனத் தரப்படுகிறது. கம்பியின் மையப்புள்ளியில் வெப்பநிலை மாறுபாட்டு வீதம் பூச்சியம் என்பதை நிரூபிக்க.")],
           [
               b("Differentiate «T(x) = 10x - x^2» with respect to «x» and evaluate at the midpoint «x = 5\\text{ m}».",
                 "«T(x) = 10x - x^2»-ஐ «x» பொறுத்து வகையிட்டு நடுப்புள்ளி «x = 5\\text{ மீ}»-இல் மதிப்பிடுக.",
                 r"\dfrac{dT}{dx} = 10 - 2x \implies \left.\dfrac{dT}{dx}\right|_{x=5} = 10 - 2(5) = 0")
           ],
           [
               b("The parabola «T = x(10-x)» is symmetric about «x = 5» and attains its maximum temperature «25^\\circ\\text{C}» at the midpoint.",
                 "பரவளையம் «T = x(10-x)» ஆனது «x = 5»-ஐப் பொறுத்துச் சமச்சீரானது; நடுப்புள்ளியில் பெரும வெப்பநிலை «25^\\circ\\text{C}» கிடைக்கும்.")
           ],
           b("Proved: «\\left.\\dfrac{dT}{dx}\\right|_{x=5} = 0».", "நிரூபிக்கப்பட்டது: «\\left.\\dfrac{dT}{dx}\\right|_{x=5} = 0».")),

        # Example 7.3
        ex(3,
           [b("A person learnt «100» words for an English test. The number of words the person remembers in «t» days after learning is given by «W(t) = 100 \\times (1 - 0.1t)^2», «0 \\le t \\le 10». What is the rate at which the person forgets the words «2» days after learning?",
              "ஒரு ஆங்கிலத்தேர்விற்கு ஒருவர் «100» சொற்களைக் கற்கிறார். கற்றபின், «t» நாட்களுக்குப் பிறகு அவர் நினைவிலிருக்கும் சொற்களின் எண்ணிக்கை «W(t) = 100 \\times (1 - 0.1t)^2», «0 \\le t \\le 10» ஆகும். கற்றபின், «2» நாட்களுக்குப் பிறகு அவர் சொற்களை மறப்பதன் வீதம் என்ன?")],
           [
               b("Differentiate «W(t)» with respect to «t» using the chain rule and evaluate at «t = 2».",
                 "சங்கிலி விதியால் «W(t)»-ஐ வகையிட்டு «t = 2»-இல் மதிப்பிடுக.",
                 r"\begin{aligned} W^{\prime}(t) &= 200(1 - 0.1t)(-0.1) = -20(1 - 0.1t) \\ W^{\prime}(2) &= -20(1 - 0.2) = -16\text{ words/day} \end{aligned}")
           ],
           [
               b("The negative sign means the remembered count decreases, so the person is forgetting at the rate of «16» words per day.",
                 "எதிர்க்குறி நினைவில் உள்ள சொற்கள் குறைவதைக் குறிக்கிறது; எனவே மறக்கும் வீதம் நாளொன்றுக்கு «16» சொற்கள்.")
           ],
           b("The person forgets at a rate of «16» words per day (rate of change «-16» words/day).",
             "நாளொன்றுக்கு «16» சொற்கள் என்ற வீதத்தில் மறக்கிறார்.")),

        # Example 7.4
        ex(4,
           [b("The distance travelled by a moving particle in time «t» is given by «s(t) = \\dfrac{t^3}{3} - t^2 + 3». Find the time when the velocity and acceleration are zero.",
              "«s(t) = \\dfrac{t^3}{3} - t^2 + 3» எனுமாறு ஒரு துகள் நகரும் தூரம் அமைகின்றது. எந்தெந்த நேரங்களில் அதன் திசைவேகமும் முடுக்கமும் பூச்சிய மதிப்பை அடையும்?")],
           [
               b("Differentiate «s(t)» once to get velocity «v(t)», and again to get acceleration «a(t)», then set each to zero.",
                 "«s(t)»-ஐ ஒருமுறை வகையிட்டு திசைவேகம் «v(t)»-உம், இருமுறை வகையிட்டு முடுக்கம் «a(t)»-உம் கண்டு பூச்சியத்திற்குச் சமப்படுத்துக.",
                 r"\begin{aligned} v(t) &= \dfrac{ds}{dt} = t^2 - 2t = t(t - 2) = 0 \implies t = 0,\; 2 \\ a(t) &= \dfrac{dv}{dt} = 2t - 2 = 0 \implies t = 1 \end{aligned}")
           ],
           [
               b("Velocity vanishes at «t = 0» and «t = 2», while acceleration vanishes at «t = 1» (where velocity reaches its minimum «-1»).",
                 "«t = 0, 2»-இல் திசைவேகமும் «t = 1»-இல் முடுக்கமும் பூச்சியமாகின்றன.")
           ],
           b("Velocity is zero at «t = 0, 2»; acceleration is zero at «t = 1».",
             "«t = 0, 2»-இல் திசைவேகமும் «t = 1»-இல் முடுக்கமும் பூச்சியமாகும்.")),

        # Example 7.5
        ex(5,
           [b("A particle is fired straight up from the ground to reach a height of «s» feet in «t» seconds, where «s(t) = 128t - 16t^2». (i) Compute the maximum height of the particle reached. (ii) What is the velocity when the particle hits the ground?",
              "தரையிலிருந்து மேல்நோக்கி சுடப்படும் ஒரு துகள் «s» அடி உயரத்தை «t» வினாடிகளில் சென்று அடைகிறது. இங்கு «s(t) = 128t - 16t^2». (i) துகள் அடையும் அதிகபட்ச உயரத்தைக் கணக்கிடுக. (ii) தரையைத் தொடும்போது அதன் திசைவேகம் என்ன?")],
           [
               b("For (i), maximum height occurs when velocity «v(t) = s^{\\prime}(t) = 0».",
                 "(i) பெரும உயரத்தில் திசைவேகம் «v(t) = s^{\\prime}(t) = 0».",
                 r"v(t) = 128 - 32t = 0 \implies t = 4\text{ s},\qquad s(4) = 128(4) - 16(16) = 256\text{ ft}"),
               b("For (ii), the particle hits the ground when «s(t) = 0» («t > 0»).",
                 "(ii) தரையைத் தொடும்போது «s(t) = 0» («t > 0»).",
                 r"16t(8 - t) = 0 \implies t = 8\text{ s},\qquad v(8) = 128 - 32(8) = -128\text{ ft/s}")
           ],
           [
               b("The negative sign in «-128\\text{ ft/s}» indicates downward motion; its speed upon impact equals the launch speed «v(0) = 128\\text{ ft/s}».",
                 "எதிர்க்குறி கீழ்நோக்கிய இயக்கத்தைக் குறிக்கிறது; தரையைத் தொடும் வேகம் புறப்பட்ட வேகத்திற்குச் சமம்.")
           ],
           b("(i) Maximum height: «256\\text{ ft}»; (ii) Velocity at ground: «-128\\text{ ft/s}».",
             "(i) பெரும உயரம்: «256» அடி; (ii) தரையைத் தொடும்போது திசைவேகம்: «-128» அடி/வி.")),

        # Example 7.6
        ex(6,
           [b("A particle moves along a horizontal line such that its position at any time «t \\ge 0» is given by «s(t) = t^3 - 6t^2 + 9t + 1», where «s» is measured in metres and «t» in seconds. (i) At what time is the particle at rest? (ii) At what time does the particle change its direction? (iii) Find the total distance travelled by the particle in the first «2» seconds.",
              "«t \\ge 0» எனும் எந்நேரத்திலும் ஒரு துகளின் நிலை «s(t) = t^3 - 6t^2 + 9t + 1» எனும்படி கிடைமட்டக் கோட்டில் ஒரு துகள் நகர்கிறது. இங்கு «s» என்பது மீட்டரிலும் «t» வினாடிகளிலும் கணக்கிடப்படுகிறது. (i) துகள் ஓய்வடையும் போது நேரம் என்ன? (ii) துகள் திசை மாறும்போது நேரம் என்ன? (iii) முதல் இரு வினாடிகளில் துகள் பயணிக்கும் மொத்த தூரம் எவ்வளவு?")],
           [
               b("Compute velocity «v(t) = s^{\\prime}(t)» and set «v(t) = 0».",
                 "திசைவேகம் «v(t) = s^{\\prime}(t) = 0» எனத் தீர்க்க.",
                 r"v(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3) = 0 \implies t = 1\text{ s},\; 3\text{ s}"),
               b("Since «v(t)» changes sign from «+» to «-» at «t = 1» and «-» to «+» at «t = 3», the particle changes direction at both «t = 1» and «t = 3». For total distance on «[0, 2]», split at «t = 1»:",
                 "«t = 1, 3»-இல் «v(t)» குறி மாறுவதால் திசை மாறுகிறது. «[0, 2]»-இல் மொத்தத் தொலைவு காண «t = 1»-இல் பிரிக்க:",
                 r"|s(1) - s(0)| + |s(2) - s(1)| = |5 - 1| + |3 - 5| = 4 + 2 = 6\text{ m}")
           ],
           [
               b("Distance is the sum of absolute displacements on each monotonic subinterval, whereas net displacement is «s(2) - s(0) = 2\\text{ m}».",
                 "மொத்தத் தொலைவு என்பது ஒவ்வொரு இடைவெளியிலும் உள்ள இடப்பெயர்ச்சிகளின் தனிமதிப்புகளின் கூடுதலாகும்.")
           ],
           b("(1) At rest at «t = 1, 3\\text{ s}»; (2) Changes direction at «t = 1, 3\\text{ s}»; (3) Total distance in first 2 s: «6\\text{ m}».",
             "(1) «t = 1, 3» வி.; (2) «t = 1, 3» வி.; (3) மொத்தத் தொலைவு: «6» மீ.")),

        # Example 7.7
        ex(7,
           [b("If we blow air into a balloon of spherical shape at a rate of «1000\\text{ cm}^3/\\text{s}», at what rate does the radius of the balloon change when the radius is «7\\text{ cm}»? Also compute the rate at which the surface area changes.",
              "கோள வடிவில் உள்ள ஒரு ஊதுபையில் காற்றினை வினாடிக்கு 1000 செமீ³ எனும் வீதத்தில் நாம் ஊதினால் ஆரம் 7 செமீ எனும்போது ஊதுபையின் ஆரத்தின் மாறுபாட்டு வீதம் என்ன? மேலும் மேற்பரப்பு மாறுபாட்டு வீதத்தையும் கணக்கிடுக.")],
           [
               b("Differentiate «V = \\dfrac{4}{3}\\pi r^3» with respect to «t» and solve for «\\dfrac{dr}{dt}» at «r = 7».",
                 "«V = \\dfrac{4}{3}\\pi r^3»-ஐ «t» பொறுத்து வகையிட்டு «r = 7»-இல் «\\dfrac{dr}{dt}» காண்க.",
                 r"\dfrac{dV}{dt} = 4\pi r^2 \dfrac{dr}{dt} \implies 1000 = 4\pi(7)^2 \dfrac{dr}{dt} \implies \dfrac{dr}{dt} = \dfrac{250}{49\pi}\text{ cm/s}"),
               b("Differentiate «S = 4\\pi r^2» with respect to «t».",
                 "«S = 4\\pi r^2»-ஐ «t» பொறுத்து வகையிடுக.",
                 r"\dfrac{dS}{dt} = 8\pi r \dfrac{dr}{dt} = 8\pi(7)\left(\dfrac{250}{49\pi}\right) = \dfrac{2000}{7}\text{ cm}^2/\text{s}")
           ],
           [
               b("Notice «\\pi» cancels out in «dS/dt = \\dfrac{2}{r}\\dfrac{dV}{dt} = \\dfrac{2000}{7}\\text{ cm}^2/\\text{s}».",
                 "«dS/dt = \\dfrac{2}{r}\\dfrac{dV}{dt}» என்பதால் «\\pi» நீங்குகிறது.")
           ],
           b("Radius rate and surface area rate:", "ஆர மற்றும் புறப்பரப்பு மாறுபாட்டு வீதங்கள்:",
             r"\dfrac{dr}{dt} = \dfrac{250}{49\pi}\text{ cm/s}",
             r"\dfrac{dS}{dt} = \dfrac{2000}{7}\text{ cm}^2/\text{s}"),
           figure=fig("ex7-7-textbook.svg",
                      "Radius of the expanding spherical balloon.", "விரிவடையும் கோள வடிவப் பலூனின் ஆரம்.",
                      "Fig. 7.4. Radius of the expanding spherical balloon.", "படம் 7.4. விரிவடையும் கோள வடிவப் பலூனின் ஆரம்.")),

        # Example 7.8
        ex(8,
           [b("The price of a product is related to the number of units available (supply) by the equation «Px + 3P - 16x = 234», where «P» is the price of the product per unit in Rupees and «x» is the number of units. Find the rate at which the price is changing with respect to time when «90» units are available and the supply is increasing at a rate of «15» units/week.",
              "ஒரு பொருளின் விலை அதன் சரக்கு இருப்பைக் கொண்டு «Px + 3P - 16x = 234» எனும் சமன்பாட்டால் குறிக்கப்படுகிறது. இங்கு «P» என்பது பொருளின் விலை (ரூபாயில்) மற்றும் «x» என்பது அலகுகளின் எண்ணிக்கையைக் குறிக்கும். «90» அலகுகள் இருப்பு இருக்கும்போது, வாரத்திற்கு 15 அலகுகள் வீதம் சரக்கு அதிகரிக்கிறது எனில் காலத்தைப் பொறுத்து விலையின் மாறுபாட்டு வீதத்தைக் காண்க.")],
           [
               b("First find «P» when «x = 90».",
                 "முதலில் «x = 90» எனும்போது «P» காண்க.",
                 r"P(90 + 3) = 234 + 16(90) = 1674 \implies P = \dfrac{1674}{93} = 18"),
               b("Differentiate implicitly with respect to «t» using «\\dfrac{dx}{dt} = 15».",
                 "«t» பொறுத்து உட்படு வகையிடல் செய்து «\\dfrac{dx}{dt} = 15» எனப் பிரதியிடுக.",
                 r"(x + 3)\dfrac{dP}{dt} + (P - 16)\dfrac{dx}{dt} = 0 \implies 93\dfrac{dP}{dt} + (18 - 16)(15) = 0 \implies \dfrac{dP}{dt} = -\dfrac{30}{93} = -\dfrac{10}{31}\text{ ₹/week}")
           ],
           [
               b("The negative rate «-\\dfrac{10}{31}» means the price decreases by approximately «₹0.32» per week as supply rises.",
                 "எதிர்க்குறி அளிப்பு அதிகரிக்கும்போது விலை குறைவதைக் குறிக்கிறது.")
           ],
           b("Price is decreasing at «\\dfrac{10}{31}» Rupees/week («\\dfrac{dP}{dt} = -\\dfrac{10}{31}»).",
             "விலை வாரத்திற்கு «\\dfrac{10}{31}» ரூபாய் என்ற வீதத்தில் குறைகிறது.")),

        # Example 7.9
        ex(9,
           [b("Salt is poured from a conveyer belt at a rate of «30\\text{ m}^3/\\text{min}» forming a conical pile with a circular base whose height and diameter of base are always equal. How fast is the height of the pile increasing when the pile is «10\\text{ m}» high?",
              "கொணரிப்பட்டையிலிருந்து நிமிடத்திற்கு 30 கன மீட்டர் வீதத்தில் கொட்டப்படும் உப்பு வட்ட வடிவ அடிமானம் கொண்ட கூம்பு வடிவம் பெறுகிறது. மேலும் கூம்பின் உயரமும் அடிமானத்தின் விட்டமும் சமமாக உள்ளது. 10 மீட்டர் உயரம் எனும்போது கூம்பின் உயரம் எவ்வேகத்தில் அதிகரிக்கும்?")],
           [
               b("Since diameter «2r = h», we have «r = \\dfrac{h}{2}». Express volume «V» purely in terms of «h».",
                 "அடிவிட்டம் «2r = h \\implies r = \\dfrac{h}{2}» என «V»-ஐ «h»-ல் எழுதுக.",
                 r"V = \dfrac{1}{3}\pi r^2 h = \dfrac{1}{3}\pi\left(\dfrac{h}{2}\right)^2 h = \dfrac{\pi}{12}h^3"),
               b("Differentiate with respect to «t» and substitute «\\dfrac{dV}{dt} = 30», «h = 10».",
                 "«t» பொறுத்து வகையிட்டு «\\dfrac{dV}{dt} = 30, h = 10» எனப் பிரதியிடுக.",
                 r"\dfrac{dV}{dt} = \dfrac{\pi}{4}h^2 \dfrac{dh}{dt} \implies 30 = \dfrac{\pi}{4}(100)\dfrac{dh}{dt} \implies \dfrac{dh}{dt} = \dfrac{6}{5\pi}\text{ m/min}")
           ],
           [
               b("Always eliminate «r» using the geometric constraint «2r = h» before differentiating.",
                 "வகையிடுவதற்கு முன் «2r = h» என்ற தொடர்பைப் பயன்படுத்தி «r»-ஐ நீக்க வேண்டும்.")
           ],
           b("The height is increasing at", "உயரம் அதிகரிக்கும் வீதம்", r"\dfrac{6}{5\pi}\text{ m/min}"),
           figure=fig("ex7-9-textbook.svg",
                      "Height and base radius of the cone, with h = 2r.", "கூம்பின் உயரம் மற்றும் அடிப்பகுதியின் ஆரம். இங்கு h = 2r.",
                      "Fig. 7.5. Height and base radius of the cone, with h = 2r.", "படம் 7.5. கூம்பின் உயரம் மற்றும் அடிப்பகுதியின் ஆரம். இங்கு h = 2r.")),

        # Example 7.10
        ex(10,
           [b("(Two variable related rate problem) A road running north to south crosses a road going east to west at the point «P». Car «A» is driving north along the first road, and car «B» is driving east along the second road. At a particular time car «A» is «10\\text{ km}» to the north of «P» and traveling at «80\\text{ km/hr}», while car «B» is «15\\text{ km}» to the east of «P» and traveling at «100\\text{ km/hr}». How fast is the distance between the two cars changing?",
              "(இருமாறி சார்ந்த வீதக் கணக்கு) வடக்கிலிருந்து தெற்கே செல்லும் பாதையும் கிழக்கிலிருந்து மேற்கே செல்லும் பாதையும் «P» எனும் புள்ளியில் வெட்டுகிறது. வடக்கு நோக்கிச் செல்லும் மகிழுந்து «A» முதல் பாதை வழியாகச் செல்கிறது. கிழக்கு நோக்கிச் செல்லும் மகிழுந்து «B» இரண்டாவது பாதை வழியாகச் செல்கிறது. குறிப்பிட்ட நேரத்தில் மகிழுந்து «A» ஆனது «P»-க்கு வடக்கே 10 கிலோமீட்டர்கள் தொலைவில் மணிக்கு 80 கி.மீ வேகத்தில் செல்கிறது. அதே சமயத்தில் மகிழுந்து «B» ஆனது «P»-க்கு கிழக்கே 15 கிலோமீட்டர் தொலைவில் மணிக்கு 100 கி.மீ வேகத்தில் செல்கிறது. இரு மகிழுந்துகளுக்கிடையே உள்ள தூரம் எவ்வேகத்தில் மாறுகிறது?")],
           [
               b("Relate distances «a(t)», «b(t)», and «c(t)» by Pythagoras' theorem and differentiate with respect to «t».",
                 "பிதாகரஸ் தேற்றம் «c^2 = a^2 + b^2»-ஐ «t» பொறுத்து வகையிடுக.",
                 r"c^2 = a^2 + b^2 \implies 2c\dfrac{dc}{dt} = 2a\dfrac{da}{dt} + 2b\dfrac{db}{dt} \implies \dfrac{dc}{dt} = \dfrac{a a^{\prime} + b b^{\prime}}{\sqrt{a^2 + b^2}}"),
               b("Substitute «a = 10, a^{\\prime} = 80, b = 15, b^{\\prime} = 100».",
                 "மதிப்புகளைப் பிரதியிடுக.",
                 r"\dfrac{dc}{dt} = \dfrac{10(80) + 15(100)}{\sqrt{10^2 + 15^2}} = \dfrac{2300}{5\sqrt{13}} = \dfrac{460}{\sqrt{13}} \approx 127.6\text{ km/hr}")
           ],
           [
               b("Both cars move away from «P», so both «a^{\\prime}» and «b^{\\prime}» are positive.",
                 "இரு கார்களும் «P»-லிருந்து விலகிச் செல்வதால் «a^{\\prime}, b^{\\prime}» இரண்டும் நேர்மம்.")
           ],
           b("The distance is increasing at", "தொலைவு அதிகரிக்கும் வீதம்",
             r"\dfrac{460}{\sqrt{13}} \approx 127.6\text{ km/hr}"),
           figure=fig(
               "ex7-10-cars.svg",
               "Right triangle with Car A north of P at (0, a(t)) and Car B east of P at (b(t), 0).",
               "P-க்கு வடக்கே கார் A மற்றும் கிழக்கே கார் B கொண்ட செங்கோண முக்கோணம்.",
               "Right triangle relating distances «a(t)», «b(t)», and «c(t)».",
               "தொலைவுகள் «a(t), b(t), c(t)»-ஐத் தொடர்புபடுத்தும் செங்கோண முக்கோணம்."
           )),

        # Example 7.11
        ex(11,
           [b("Find the equations of tangent and normal to the curve «y = x^2 + 3x - 2» at the point «(1, 2)».",
              "«y = x^2 + 3x - 2» என்ற வளைவரைக்கு «(1, 2)» என்ற புள்ளியில் தொடுகோடு மற்றும் செங்கோட்டின் சமன்பாடுகளைக் காண்க.")],
           [
               b("Differentiate to find the slope «m» at «x = 1», then use point-slope form.",
                 "«x = 1»-இல் சாய்வு «m = \\dfrac{dy}{dx}» கண்டு தொடுகோடு மற்றும் செங்கோட்டுச் சமன்பாடுகளை எழுதுக.",
                 r"\begin{aligned} \dfrac{dy}{dx} &= 2x + 3 \implies m = 2(1) + 3 = 5 \\ \text{Tangent: } & y - 2 = 5(x - 1) \implies 5x - y - 3 = 0 \\ \text{Normal: } & y - 2 = -\dfrac{1}{5}(x - 1) \implies x + 5y - 11 = 0 \end{aligned}")
           ],
           [
               b("Verify «(1, 2)» lies on the curve: «1^2 + 3(1) - 2 = 2».",
                 "சரிபார்ப்பு: «(1, 2)» புள்ளி வளைவரையின் மீது உள்ளது.")
           ],
           b("Tangent and normal equations:", "தொடுகோடு மற்றும் செங்கோட்டுச் சமன்பாடுகள்:",
             r"\text{Tangent: } 5x - y - 3 = 0",
             r"\text{Normal: } x + 5y - 11 = 0"),
           figure=fig("ex7-11-textbook.svg",
                      "Tangent and normal at (1, 2).", "(1, 2)-இல் தொடுகோடும் செங்கோடும்.",
                      "Fig. 7.8. Tangent and normal at (1, 2).", "படம் 7.8. (1, 2)-இல் தொடுகோடும் செங்கோடும்.")),

        # Example 7.12
        ex(12,
           [b("Find the points on the curve «y = x^3 - 3x^2 + x - 2» at which the tangent is parallel to the line «y = x».",
              "«y = x^3 - 3x^2 + x - 2» என்ற வளைவரைக்கு, எந்தெந்த புள்ளிகளில் வரையப்படும் தொடுகோடு «y = x» என்ற கோட்டிற்கு இணையாக இருக்கும்?")],
           [
               b("Set «\\dfrac{dy}{dx} = 1» (the slope of «y = x») and solve for «x».",
                 "«\\dfrac{dy}{dx} = 1» என வைத்து «x» காண்க.",
                 r"\dfrac{dy}{dx} = 3x^2 - 6x + 1 = 1 \implies 3x(x - 2) = 0 \implies x = 0,\; 2"),
               b("Find the corresponding «y»-coordinates on the curve.",
                 "வளைவரையில் «y»-ஆயங்களைக் காண்க.",
                 r"x = 0 \implies y = -2;\qquad x = 2 \implies y = 8 - 12 + 2 - 2 = -4")
           ],
           [
               b("Parallel lines share equal slopes, so two distinct points «(0, -2)» and «(2, -4)» have horizontal-shifted tangents of slope 1.",
                 "இணைக் கோடுகளின் சாய்வுகள் சமம் என்பதால் «(0, -2)» மற்றும் «(2, -4)» ஆகிய இரு புள்ளிகள் கிடைக்கின்றன.")
           ],
           b("The required points are", "தேவையான புள்ளிகள்", r"(0, -2)\quad\text{and}\quad (2, -4)")),

        # Example 7.13
        ex(13,
           [b("Find the equation of the tangent and normal at any point to the Lissajous curve given by «x = 2\\cos 3t» and «y = 3\\sin 2t», «t \\in \\mathbb{R}».",
              "«x = 2\\cos 3t» மற்றும் «y = 3\\sin 2t», «t \\in \\mathbb{R}» என்ற லிசஜோஸ் வளைவரையின் மீதுள்ள ஏதேனும் ஒரு புள்ளியில் தொடுகோடு மற்றும் செங்கோட்டின் சமன்பாடுகளைக் காண்க.")],
           [
               b("Compute the parametric derivative «\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}» (when «\\sin 3t \\neq 0»).",
                 "துணையலகு வகைக்கெழு «\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}» காண்க.",
                 r"\dfrac{dx}{dt} = -6\sin 3t,\quad \dfrac{dy}{dt} = 6\cos 2t \implies \dfrac{dy}{dx} = -\dfrac{\cos 2t}{\sin 3t}"),
               b("Write the tangent and normal at «(2\\cos 3t,\\; 3\\sin 2t)» and simplify.",
                 "«(2\\cos 3t, 3\\sin 2t)»-இல் தொடுகோடு மற்றும் செங்கோட்டுச் சமன்பாடுகளை எழுதுக.",
                 r"\begin{aligned} \text{Tangent: } & x\cos 2t + y\sin 3t = 2\cos 3t\cos 2t + 3\sin 2t\sin 3t \\ \text{Normal: } & x\sin 3t - y\cos 2t = 2\sin 3t\cos 3t - 3\sin 2t\cos 2t = \sin 6t - \dfrac{3}{2}\sin 4t \end{aligned}")
           ],
           [
               b("When «\\sin 3t = 0», the tangent is vertical («x = \\pm 2») and the normal is horizontal («y = 3\\sin 2t»).",
                 "«\\sin 3t = 0» எனில் தொடுகோடு செங்குத்தாகவும் செங்கோடு கிடைமட்டமாகவும் இருக்கும்.")
           ],
           b("Tangent and normal equations at parameter «t»:", "துணையலகு «t»-இல் தொடுகோடு மற்றும் செங்கோடு:",
             r"\begin{gathered}\text{Tangent: }\\x\cos 2t + y\sin 3t\\=2\cos 3t\cos 2t\\+3\sin 2t\sin 3t\end{gathered}",
             r"\begin{gathered}\text{Normal: }\\x\sin 3t-y\cos 2t\\=\sin 6t-\dfrac{3}{2}\sin 4t\end{gathered}"),
           figure=fig("ex7-13-textbook.svg",
                      "The parametrized Lissajous curve.", "துணையலகு வடிவிலான லிசாஜூ வளைவரை.",
                      "Fig. 7.9. The parametrized Lissajous curve.", "படம் 7.9. துணையலகு வடிவிலான லிசாஜூ வளைவரை.")),

        # Example 7.14
        ex(14,
           [b("Find the angle between «y = x^2» and «y = (x - 3)^2».",
              "«y = x^2» மற்றும் «y = (x - 3)^2» என்ற வளைவரைகளுக்கு இடைப்பட்ட கோணத்தைக் காண்க.")],
           [
               b("Find the point of intersection by solving «x^2 = (x - 3)^2».",
                 "«x^2 = (x - 3)^2»-ஐத் தீர்த்து வெட்டும் புள்ளியைக் காண்க.",
                 r"x^2 = x^2 - 6x + 9 \implies x = \dfrac{3}{2},\quad y = \dfrac{9}{4}"),
               b("Evaluate both slopes at «\\left(\\dfrac{3}{2}, \\dfrac{9}{4}\\right)» and use «\\tan\\theta = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right|».",
                 "«\\left(\\dfrac{3}{2}, \\dfrac{9}{4}\\right)»-இல் சாய்வுகளைக் கண்டு கோணத்தைக் கணக்கிடுக.",
                 r"m_1 = 2\left(\dfrac{3}{2}\right) = 3,\; m_2 = 2\left(\dfrac{3}{2}-3\right) = -3 \implies \tan\theta = \left|\dfrac{3 - (-3)}{1 - 9}\right| = \dfrac{6}{8} = \dfrac{3}{4}")
           ],
           [
               b("Since «m_1 = 3» and «m_2 = -3», the acute angle is «\\theta = \\tan^{-1}\\!\\left(\\dfrac{3}{4}\\right)».",
                 "குறுங்கோணம் «\\theta = \\tan^{-1}\\!\\left(\\dfrac{3}{4}\\right)» ஆகும்.")
           ],
           b("The acute angle is", "குறுங்கோணம்", r"\theta = \tan^{-1}\!\left(\dfrac{3}{4}\right)"),
           figure=fig(
               "ex7-14-angle-parabolas.svg",
               "Parabolas y = x^2 and y = (x-3)^2 intersecting at (3/2, 9/4).",
               "y = x^2 மற்றும் y = (x-3)^2 பரவளையங்கள் (3/2, 9/4)-இல் வெட்டுதல்.",
               "Intersection of «y = x^2» and «y = (x - 3)^2» at «(\\tfrac{3}{2}, \\tfrac{9}{4})».",
               "«(\\tfrac{3}{2}, \\tfrac{9}{4})»-இல் «y = x^2» மற்றும் «y = (x - 3)^2» வெட்டுதல்."
           )),

        # Example 7.15
        ex(15,
           [b("Find the angle between the curves «y = x^2» and «x = y^2» at their points of intersection «(0, 0)» and «(1, 1)».",
              "«y = x^2» மற்றும் «x = y^2» என்ற வளைவரைகளுக்கு இடைப்பட்ட கோணத்தினை «(0, 0)» மற்றும் «(1, 1)» என்ற வெட்டும் புள்ளிகளில் காண்க.")],
           [
               b("At «(0, 0)», «y = x^2» has horizontal tangent («x»-axis) and «x = y^2» has vertical tangent («y»-axis), so they are orthogonal.",
                 "«(0, 0)»-இல் ஒரு வளைவரையின் தொடுகோடு «x»-அச்சும் மற்றொன்றின் தொடுகோடு «y»-அச்சும் என்பதால் கோணம் «\\dfrac{\\pi}{2}».",
                 r"\theta_1 = \dfrac{\pi}{2}"),
               b("At «(1, 1)», the slopes are «m_1 = 2(1) = 2» and «m_2 = \\dfrac{1}{2(1)} = \\dfrac{1}{2}».",
                 "«(1, 1)»-இல் சாய்வுகள் «m_1 = 2», «m_2 = \\dfrac{1}{2}».",
                 r"\tan\theta_2 = \left|\dfrac{2 - \frac{1}{2}}{1 + 2(\frac{1}{2})}\right| = \dfrac{3/2}{2} = \dfrac{3}{4} \implies \theta_2 = \tan^{-1}\!\left(\dfrac{3}{4}\right)")
           ],
           [
               b("At «(0, 0)», the vertical tangent on «x = y^2» makes «dy/dx» undefined, so geometric inspection of the coordinate axes avoids the «0 \\times \\infty» indeterminate form cleanly.",
                 "«(0, 0)»-இல் «x = y^2»-ன் தொடுகோடு செங்குத்தாக உள்ளதால் இரு அச்சுகளுக்கு இடைப்பட்ட கோணம் «\\frac{\\pi}{2}» என நேரடியாகப் பெறலாம்.")
           ],
           b("Angles at «(0, 0)» and «(1, 1)»:", "«(0, 0)» மற்றும் «(1, 1)»-இல் கோணங்கள்:",
             r"\theta_1 = \dfrac{\pi}{2}\;\text{ at }(0,0)",
             r"\theta_2 = \tan^{-1}\!\left(\dfrac{3}{4}\right)\;\text{ at }(1,1)"),
           figure=fig(
               "ex7-15-curves.svg",
               "Curves y = x^2 and x = y^2 intersecting orthogonally at (0,0) and at acute angle at (1,1).",
               "(0,0) மற்றும் (1,1)-இல் வெட்டும் y = x^2 மற்றும் x = y^2 வளைவரைகள்.",
               "Intersections at «(0, 0)» («\\theta_1 = \\tfrac{\\pi}{2}») and «(1, 1)».",
               "«(0, 0)» («\\theta_1 = \\tfrac{\\pi}{2}») மற்றும் «(1, 1)»-இல் வெட்டுதல்."
           )),

        # Example 7.16
        ex(16,
           [b("Find the angle of intersection of the curve «y = \\sin x» with the positive «x»-axis.",
              "«y = \\sin x» என்ற வளைவரைக்கும் மிகை «x»-அச்சிற்கும் இடைப்பட்ட கோணம் காண்க.")],
           [
               b("The curve «y = \\sin x» meets the positive «x»-axis at «x = n\\pi» («n \\in \\mathbb{N}»). Compute «y^{\\prime}(n\\pi) = \\cos(n\\pi) = (-1)^n».",
                 "«y = \\sin x» நேர்ம «x»-அச்சை «x = n\\pi» («n \\in \\mathbb{N}»)-இல் வெட்டுகிறது; சாய்வு «\\cos(n\\pi) = (-1)^n».",
                 r"m_1 = (-1)^n,\quad m_2 = 0 \implies \tan\theta = |m_1| = 1 \implies \theta = \dfrac{\pi}{4}")
           ],
           [
               b("At every crossing «x = n\\pi», the acute angle with the «x»-axis is «\\dfrac{\\pi}{4}» («45^\\circ»).",
                 "ஒவ்வொரு வெட்டுப்புள்ளி «x = n\\pi»-லும் «x»-அச்சுடனான குறுங்கோணம் «\\dfrac{\\pi}{4}» («45^\\circ»).")
           ],
           b("The acute angle of intersection is", "வெட்டும் குறுங்கோணம்", r"\dfrac{\pi}{4}")),

        # Example 7.17
        ex(17,
           [b("If the curves «ax^2 + by^2 = 1» and «cx^2 + dy^2 = 1» intersect each other orthogonally, then show that «\\dfrac{1}{a} - \\dfrac{1}{b} = \\dfrac{1}{c} - \\dfrac{1}{d}».",
              "«ax^2 + by^2 = 1» மற்றும் «cx^2 + dy^2 = 1» என்ற வளைவரைகள் ஒன்றை ஒன்று செங்குத்தாக வெட்டிக் கொண்டால் «\\dfrac{1}{a} - \\dfrac{1}{b} = \\dfrac{1}{c} - \\dfrac{1}{d}» என நிறுவுக.")],
           [
               b("At an intersection «(x_0,y_0)», subtract the curve equations. Perpendicular tangent lines also have perpendicular normals, so the dot product of the two gradients is zero.",
                 "வெட்டுப்புள்ளி «(x_0,y_0)»-இல் வளைவரைகளின் சமன்பாடுகளைக் கழிக்க. தொடுகோடுகள் செங்குத்தானதால் அவற்றின் செங்குத்து வெக்டர்களும் ஒன்றுக்கொன்று செங்குத்தானவை. எனவே இரு சாய்வு வெக்டர்களின் புள்ளிப் பெருக்கல் பூச்சியம்.",
                 "(a-c)x_0^2+(b-d)y_0^2=0",
                 "(2ax_0,2by_0)\\cdot(2cx_0,2dy_0)=0\\implies acx_0^2+bdy_0^2=0"),
               b("The origin satisfies neither curve equation. The two linear equations in «x_0^2,y_0^2» therefore have a nonzero solution and their determinant vanishes. Divide by «abcd\\ne0».",
                 "ஆதிப்புள்ளி எந்த வளைவரையிலும் இல்லை. எனவே «x_0^2,y_0^2» இரண்டும் ஒரே நேரத்தில் பூச்சியமல்ல. இவ்விரு நேரியல் சமன்பாடுகளின் அணிக்கோவை பூச்சியம். «abcd\\ne0» என்பதால் அதனால் வகுக்க.",
                 "(a-c)bd-(b-d)ac=0\\implies\\frac1c-\\frac1a=\\frac1d-\\frac1b")
           ],
           [
               b("Using normals also covers vertical tangents, where the slope of a tangent cannot be used.",
                 "தொடுகோடு செங்குத்தாக இருந்தால் அதன் சாய்வு வரையறுக்கப்படாது. செங்குத்து வெக்டர்களைப் பயன்படுத்தும் இந்த முறை அப்போதும் பொருந்தும்.")
           ],
           b("Proved: «\\dfrac{1}{a} - \\dfrac{1}{b} = \\dfrac{1}{c} - \\dfrac{1}{d}».",
             "நிரூபிக்கப்பட்டது: «\\dfrac{1}{a} - \\dfrac{1}{b} = \\dfrac{1}{c} - \\dfrac{1}{d}».")),

        # Example 7.18
        ex(18,
           [b("Prove that the ellipse «x^2 + 4y^2 = 8» and the hyperbola «x^2 - 2y^2 = 4» intersect orthogonally.",
              "«x^2 + 4y^2 = 8» என்ற நீள்வட்டமும் «x^2 - 2y^2 = 4» என்ற அதிபரவளையமும் செங்குத்தாக வெட்டிக் கொள்ளும் என நிறுவுக.")],
           [
               b("Solve the two equations simultaneously to find the intersection points.",
                 "இரு சமன்பாடுகளையும் தீர்த்து வெட்டும் புள்ளிகளைக் காண்க.",
                 r"6y^2 = 4 \implies y^2 = \dfrac{2}{3},\qquad x^2 = 4 + \dfrac{4}{3} = \dfrac{16}{3}"),
               b("Differentiate both equations implicitly and multiply their slopes at any intersection point «(x_0, y_0)».",
                 "உட்படு வகையிடல் மூலம் சாய்வுகளின் பெருக்கற்பலன் «-1» எனக் காட்டுக.",
                 r"m_1 = -\dfrac{x_0}{4y_0},\qquad m_2 = \dfrac{x_0}{2y_0} \implies m_1 m_2 = -\dfrac{x_0^2}{8y_0^2} = -\dfrac{16/3}{8(2/3)} = -1")
           ],
           [
               b("Alternatively, apply Example 7.17 with «a=\\frac{1}{8}, b=\\frac{1}{2}, c=\\frac{1}{4}, d=-\\frac{1}{2}»: «8 - 2 = 4 - (-2) = 6».",
                 "மாற்றாக எடுத்துக்காட்டு 7.17-படி «8 - 2 = 4 - (-2) = 6» எனச் சரிபார்க்கலாம்.")
           ],
           b("Proved: «m_1 m_2 = -1» at all four intersection points, so the curves are orthogonal.",
             "நிரூபிக்கப்பட்டது: அனைத்து வெட்டுப்புள்ளிகளிலும் «m_1 m_2 = -1» என்பதால் வளைவரைகள் செங்குத்தானவை.")),

        # Example 7.19
        ex(19,
           [b("Compute the value of «c» satisfied by Rolle's theorem for the function «f(x) = x^2(1 - x)^2», «x \\in [0, 1]».",
              "«f(x) = x^2(1 - x)^2», «x \\in [0, 1]» என்ற சார்பிற்கு ரோலின் தேற்றத்தை நிறைவு செய்யும் «c»-ன் மதிப்பைக் கணக்கிடுக.")],
           [
               b("«f» is a polynomial, so it is continuous on «[0, 1]» and differentiable on «(0, 1)», with «f(0) = 0 = f(1)».",
                 "«f» பல்லுறுப்புக்கோவை என்பதால் «[0, 1]»-இல் தொடர்ச்சியானது, «(0, 1)»-இல் வகையிடத்தக்கது மற்றும் «f(0)=f(1)=0».",
                 r"f^{\prime}(x) = 2x(1-x)^2 - 2x^2(1-x) = 2x(1-x)(1 - 2x) = 0"),
               b("Pick the root strictly inside «(0, 1)».",
                 "«(0, 1)»-க்குள் அமையும் தீர்வைத் தேர்ந்தெடுக்க.",
                 r"c = \dfrac{1}{2} \in (0, 1)")
           ],
           [
               b("Note «x = 0» and «x = 1» are endpoints, not in the open interval «(0, 1)», so «c = \\dfrac{1}{2}» is the unique Rolle point.",
                 "«0, 1» ஆகியவை முனைப்புள்ளிகள்; திறந்த இடைவெளி «(0, 1)»-இல் «c = \\dfrac{1}{2}» மட்டுமே அமையும்.")
           ],
           b("The value is", "மதிப்பு", r"c = \dfrac{1}{2}")),

        # Example 7.20
        ex(20,
           [b("Find the value in the interval «\\left(\\dfrac{1}{2}, 2\\right)» satisfied by Rolle's theorem for the function «f(x) = x + \\dfrac{1}{x}», «x \\in \\left[\\dfrac{1}{2}, 2\\right]».",
              "«f(x) = x + \\dfrac{1}{x}», «x \\in \\left[\\dfrac{1}{2}, 2\\right]» என்ற சார்பிற்கு «\\left(\\dfrac{1}{2}, 2\\right)» என்ற இடைவெளியில் ரோலின் தேற்றத்தை நிறைவுச் செய்யும் மதிப்பை காண்க.")],
           [
               b("Verify «f\\!\\left(\\dfrac{1}{2}\\right) = \\dfrac{5}{2} = f(2)» and continuity/differentiability on «\\left[\\dfrac{1}{2}, 2\\right]» (away from «0»).",
                 "«f(1/2) = 5/2 = f(2)» மற்றும் «0» இடைவெளியில் இல்லாததால் தொடர்ச்சியும் வகையிடத்தக்கத் தன்மையும் சரிபார்க்கப்படுகின்றன.",
                 r"f^{\prime}(x) = 1 - \dfrac{1}{x^2} = 0 \implies x^2 = 1 \implies x = \pm 1"),
               b("Select the root inside «\\left(\\dfrac{1}{2}, 2\\right)».",
                 "«\\left(\\dfrac{1}{2}, 2\\right)»-க்குள் உள்ள மதிப்பைத் தேர்ந்தெடுக்க.",
                 r"c = 1 \in \left(\dfrac{1}{2}, 2\right)")
           ],
           [
               b("«c = -1» is rejected because «-1 \\notin \\left(\\frac{1}{2}, 2\\right)».",
                 "«-1» இடைவெளியில் இல்லாததால் «c = 1» மட்டுமே ஏற்றுக்கொள்ளப்படுகிறது.")
           ],
           b("The value is", "மதிப்பு", r"c = 1")),

        # Example 7.21
        ex(21,
           [b("Compute the value of «c» satisfied by Rolle's theorem for the function «f(x) = \\log\\!\\left(\\dfrac{x^2 + 6}{5x}\\right)» in the interval «[2, 3]».",
              "«f(x) = \\log\\!\\left(\\dfrac{x^2 + 6}{5x}\\right)» என்ற சார்பிற்கு «[2, 3]» என்ற இடைவெளியில் ரோலின் தேற்றத்தை நிறைவு செய்யும் «c»-ன் மதிப்பைக் கணக்கிடுக.")],
           [
               b("Check endpoints: «f(2) = \\log\\!\\left(\\dfrac{10}{10}\\right) = 0» and «f(3) = \\log\\!\\left(\\dfrac{15}{15}\\right) = 0».",
                 "«f(2) = \\log 1 = 0 = f(3)».",
                 r"\begin{aligned} f(x) &= \log(x^2 + 6) - \log(5x) \\ f^{\prime}(x) &= \dfrac{2x}{x^2 + 6} - \dfrac{1}{x} = \dfrac{x^2 - 6}{x(x^2 + 6)} = 0 \end{aligned}"),
               b("Solve «x^2 - 6 = 0» for «c \\in (2, 3)».",
                 "«c \\in (2, 3)»-க்குத் தீர்க்க.",
                 r"c = \sqrt{6} \approx 2.449 \in (2, 3)")
           ],
           [
               b("On «[2, 3]», «x^2 + 6 > 0» and «5x > 0», so «f» is well-defined and smooth everywhere on «[2, 3]».",
                 "«[2, 3]»-இல் «x^2 + 6 > 0, 5x > 0» என்பதால் சார்பு நன்கு வரையறுக்கப்படுகிறது.")
           ],
           b("The value is", "மதிப்பு", r"c = \sqrt{6}")),

        # Example 7.22
        ex(22,
           [b("Without actually solving, show that the equation «x^4 + 2x^3 - 2 = 0» has only one real root in the interval «(0, 1)».",
              "«x^4 + 2x^3 - 2 = 0» என்ற சமன்பாட்டைத் தீர்க்காமல் «(0, 1)» என்ற இடைவெளியில் ஒரே ஒரு தீர்வுதான் இருக்கும் எனக்காட்டு.")],
           [
               b("Let «f(x) = x^4 + 2x^3 - 2». Since «f(0) = -2 < 0» and «f(1) = 1 > 0», by the Intermediate Value Theorem there is at least one root in «(0, 1)».",
                 "«f(0) = -2 < 0, f(1) = 1 > 0» என்பதால் இடைமதிப்புத் தேற்றப்படி «(0, 1)»-இல் குறைந்தது ஒரு மூலம் உள்ளது.",
                 r"f^{\prime}(x) = 4x^3 + 6x^2 = 2x^2(2x + 3) > 0\quad \forall x \in (0, 1)"),
               b("If «f» had two roots «a < b» in «(0, 1)», Rolle's theorem would give «c \\in (a, b)» with «f^{\\prime}(c) = 0», contradicting «f^{\\prime}(x) > 0» on «(0, 1)».",
                 "«(0, 1)»-இல் இரு மூலங்கள் இருந்தால் ரோலின் தேற்றப்படி «f^{\\prime}(c)=0» ஆக வேண்டும்; இது «f^{\\prime}(x)>0»-க்கு முரணானது.")
           ],
           [
               b("Combining IVT (existence) with Rolle's theorem (uniqueness) proves there is exactly one root in «(0, 1)».",
                 "இடைமதிப்புத் தேற்றம் (இருப்பு) மற்றும் ரோலின் தேற்றம் (தனித்தன்மை) மூலம் ஒரே ஒரு மெய் மூலம் நிரூபிக்கப்படுகிறது.")
           ],
           b("Proved: «x^4 + 2x^3 - 2 = 0» has a unique real root in «(0, 1)».",
             "நிரூபிக்கப்பட்டது: «(0, 1)»-இல் ஒரே ஒரு மெய் மூலம் மட்டுமே உள்ளது.")),

        # Example 7.23
        ex(23,
           [b("Prove that between any two distinct real zeros of the polynomial «a_n x^n + a_{n-1} x^{n-1} + \\dots + a_1 x + a_0» there is a zero of the polynomial «n a_n x^{n-1} + (n-1)a_{n-1} x^{n-2} + \\dots + a_1» using the Rolle’s theorem.",
              "ரோலின் தேற்றப்படி «a_n x^n + a_{n-1} x^{n-1} + \\dots + a_1 x + a_0» என்ற பல்லுறுப்புக் கோவையின் இரு வேறு மெய் பூச்சியமாக்கிகளுக்கு இடையில் «n a_n x^{n-1} + (n-1)a_{n-1} x^{n-2} + \\dots + a_1» என்ற பல்லுறுப்புக் கோவையின் ஒரு பூச்சியமாக்கி அமையும் என நிறுவுக.")],
           [
               b("Let «P(x) = a_n x^n + \\dots + a_0» and let «\\alpha < \\beta» be two distinct real zeros so «P(\\alpha) = P(\\beta) = 0».",
                 "«P(x)»-ன் இரு வெவ்வேறு மெய் பூச்சியமாக்கிகள் «\\alpha < \\beta» என்க; «P(\\alpha) = P(\\beta) = 0».",
                 r"P^{\prime}(x) = n a_n x^{n-1} + (n-1)a_{n-1} x^{n-2} + \dots + a_1"),
               b("Since «P» is a polynomial, it is continuous on «[\\alpha, \\beta]» and differentiable on «(\\alpha, \\beta)». By Rolle's theorem, there exists «c \\in (\\alpha, \\beta)» such that «P^{\\prime}(c) = 0».",
                 "ரோலின் தேற்றப்படி «P^{\\prime}(c) = 0» ஆகுமாறு «c \\in (\\alpha, \\beta)» உள்ளது.")
           ],
           [
               b("The second polynomial is precisely the derivative «P^{\\prime}(x)».",
                 "இரண்டாவது பல்லுறுப்புக்கோவை என்பது «P(x)»-ன் வகைக்கெழு «P^{\\prime}(x)» ஆகும்.")
           ],
           b("Proved by Rolle's theorem applied to «P(x)» on «[\\alpha, \\beta]».",
             "«[\\alpha, \\beta]»-இல் ரோலின் தேற்றத்தின் மூலம் நிரூபிக்கப்பட்டது.")),

        # Example 7.24
        ex(24,
           [b("Prove that there is a zero of the polynomial «2x^3 - 9x^2 - 11x + 12» in the interval «(2, 7)» given that «2» and «7» are the zeros of the polynomial «x^4 - 6x^3 - 11x^2 + 24x + 28».",
              "«x^4 - 6x^3 - 11x^2 + 24x + 28» என்ற பல்லுறுப்புக் கோவையின் பூச்சியமாக்கிகள் «2» மற்றும் «7» எனில், «2x^3 - 9x^2 - 11x + 12» என்ற பல்லுறுப்புக் கோவையின் ஒரு பூச்சியம் «(2, 7)» என்ற இடைவெளியில் அமையும் என நிறுவுக.")],
           [
               b("Let «P(x) = x^4 - 6x^3 - 11x^2 + 24x + 28». We are given «P(2) = P(7) = 0».",
                 "«P(x) = x^4 - 6x^3 - 11x^2 + 24x + 28» எனக் கொள்க; «P(2) = P(7) = 0».",
                 r"P^{\prime}(x) = 4x^3 - 18x^2 - 22x + 24 = 2(2x^3 - 9x^2 - 11x + 12)"),
               b("By Rolle's theorem on «[2, 7]», there exists «c \\in (2, 7)» such that «P^{\\prime}(c) = 0», hence «2c^3 - 9c^2 - 11c + 12 = 0».",
                 "«[2, 7]»-இல் ரோலின் தேற்றப்படி «P^{\\prime}(c) = 0», எனவே «2c^3 - 9c^2 - 11c + 12 = 0».")
           ],
           [
               b("Check: «P(2) = 16 - 48 - 44 + 48 + 28 = 0» and «P(7) = 2401 - 2058 - 539 + 168 + 28 = 0».",
                 "சரிபார்ப்பு: «P(2) = 0» மற்றும் «P(7) = 0».")
           ],
           b("Proved by Rolle's theorem: «2x^3 - 9x^2 - 11x + 12» has a zero in «(2, 7)».",
             "நிரூபிக்கப்பட்டது: «(2, 7)» இடைவெளியில் «2x^3 - 9x^2 - 11x + 12»-க்கு ஒரு பூச்சியமாக்கி உள்ளது.")),

        # Example 7.25
        ex(25,
           [b("Find the values in the interval «(1, 2)» of the Mean Value Theorem satisfied by the function «f(x) = x - x^2» for «1 \\le x \\le 2».",
              "«f(x) = x - x^2», «1 \\le x \\le 2» என்ற சார்பிற்கு «(1, 2)» என்ற இடைவெளியில் சராசரி மதிப்புத் தேற்றத்தை நிறைவு செய்யும் மதிப்பினைக் காண்க.")],
           [
               b("Compute the average slope «\\dfrac{f(2) - f(1)}{2 - 1}» and equate it to «f^{\\prime}(c)».",
                 "«f^{\\prime}(c) = \\dfrac{f(2) - f(1)}{2 - 1}» எனச் சமப்படுத்தி «c» காண்க.",
                 r"\dfrac{f(2) - f(1)}{2 - 1} = \dfrac{-2 - 0}{1} = -2,\qquad f^{\prime}(c) = 1 - 2c = -2 \implies c = \dfrac{3}{2} \in (1, 2)")
           ],
           [
               b("Since «f» is quadratic, the Mean Value Theorem point is always the midpoint «\\frac{1+2}{2} = \\frac{3}{2}».",
                 "இருபடிச் சார்புக்கு சராசரி மதிப்புத் தேற்றப் புள்ளி எப்போதும் இடைவெளியின் நடுப்புள்ளியாகும்.")
           ],
           b("The value is", "மதிப்பு", r"c = \dfrac{3}{2}")),

        # Example 7.26
        ex(26,
           [b("A truck travels on a toll road with a speed limit of «80\\text{ km/hr}». The truck completes a «164\\text{ km}» journey in «2» hours. At the end of the toll road the trucker is issued with a speed violation notice. Justify this using the Mean Value Theorem.",
              "ஒரு சுமை ஊர்தி சுங்கச் சாவடி சாலையில் மணிக்கு 80 கி.மீ வேகத்தில் செல்கிறது. அந்த சுமை ஊர்தி 2 மணி நேரத்தில் 164 கி.மீ பயணத்தை நிறைவு செய்கிறது. சுங்கச் சாவடி சாலை முடிவில் வேகக் கட்டுப்பாட்டை மீறியதற்கான அத்தாட்சிச் சீட்டு ஓட்டுநருக்கு வழங்கப்படுகின்றது. அவர் வேகக் கட்டுப்பாட்டை மீறியதை சராசரி மதிப்புத் தேற்றத்தின் துணை கொண்டு நியாயப்படுத்துக.")],
           [
               b("Let «f(t)» be the distance travelled in «t» hours on «[0, 2]». By the Mean Value Theorem, there exists «c \\in (0, 2)» such that:",
                 "«[0, 2]»-இல் கடந்த தொலைவு «f(t)» எனில் சராசரி மதிப்புத் தேற்றப்படி:",
                 r"f^{\prime}(c) = \dfrac{f(2) - f(0)}{2 - 0} = \dfrac{164 - 0}{2} = 82\text{ km/hr} > 80\text{ km/hr}")
           ],
           [
               b("The motion model takes distance as continuous during the journey and differentiable between the endpoints. At the instant supplied by the theorem the speed is «82» km/h, above the limit of «80» km/h.",
                 "பயணத் தொலைவு பயணம் முழுவதும் தொடர்ச்சியானதாகவும் உள் இடைவெளியில் வகையிடத்தக்கதாகவும் எடுத்துக்கொள்கிறோம். தேற்றம் தரும் கணத்தில் வேகம் மணிக்கு «82» கி.மீ. இது மணிக்கு «80» கி.மீ. என்ற வரம்பை மீறுகிறது.")
           ],
           b("By MVT, the instantaneous speed reached «82\\text{ km/hr} > 80\\text{ km/hr}» at some time, justifying the ticket.",
             "சராசரி மதிப்புத் தேற்றப்படி ஏதோ ஒரு கணத்தில் வேகம் «82\\text{ கி.மீ/மணி}» இருந்ததால் அபராதம் நியாயமானது.")),

        # Example 7.27
        ex(27,
           [b("Suppose «f(x)» is a differentiable function for all «x» with «f^{\\prime}(x) \\le 29» and «f(2) = 17». What is the maximum value of «f(7)»?",
              "«f(x)» என்ற வகையிடத்தக்க சார்பு «f^{\\prime}(x) \\le 29» மற்றும் «f(2) = 17» என்றவாறு உள்ளது எனில், «f(7)»-ன் அதிகபட்ச மதிப்பினைக் காண்க.")],
           [
               b("Apply the Mean Value Theorem to «f» on «[2, 7]»:",
                 "«[2, 7]»-இல் சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக:",
                 r"\dfrac{f(7) - f(2)}{7 - 2} = f^{\prime}(c) \le 29 \implies f(7) - 17 \le 5 \times 29 = 145 \implies f(7) \le 162")
           ],
           [
               b("Equality «f(7) = 162» is achieved by the linear function «f(x) = 29x - 41» (which has «f(2)=17» and «f^{\\prime}(x)=29»).",
                 "«f(x) = 29x - 41» என்ற நேரியல் சார்புக்கு «f(7) = 162» என்ற பெரும மதிப்பு கிடைக்கிறது.")
           ],
           b("The maximum value of «f(7)» is «162».", "«f(7)»-ன் பெரும மதிப்பு «162».")),

        # Example 7.28
        ex(28,
           [b("Prove that «|\\sin\\alpha - \\sin\\beta| \\le |\\alpha - \\beta|», «\\alpha, \\beta \\in \\mathbb{R}» using the Mean Value Theorem.",
              "சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்தி, «|\\sin\\alpha - \\sin\\beta| \\le |\\alpha - \\beta|», «\\alpha, \\beta \\in \\mathbb{R}» என நிறுவுக.")],
           [
               b("If «\\alpha = \\beta», both sides are «0». Otherwise assume «\\alpha < \\beta» and apply MVT to «f(x) = \\sin x» on «[\\alpha, \\beta]».",
                 "«\\alpha \\neq \\beta» எனில் «f(x) = \\sin x»-க்கு சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக.",
                 r"\left|\dfrac{\sin\alpha - \sin\beta}{\alpha - \beta}\right| = |\cos c| \le 1 \implies |\sin\alpha - \sin\beta| \le |\alpha - \beta|")
           ],
           [
               b("Because «|\\cos c| \\le 1» for every real «c», «\\sin x» is 1-Lipschitz on «\\mathbb{R}».",
                 "அனைத்து மெய் «c»-க்கும் «|\\cos c| \\le 1» என்பதால் இச்சமனிலி எப்போதும் உண்மையாகும்.")
           ],
           b("Proved: «|\\sin\\alpha - \\sin\\beta| \\le |\\alpha - \\beta|».",
             "நிரூபிக்கப்பட்டது: «|\\sin\\alpha - \\sin\\beta| \\le |\\alpha - \\beta|».")),

        # Example 7.29
        ex(29,
           [b("A thermometer was taken from a freezer and placed in boiling water. It took «22» seconds for the thermometer to rise from «-10^\\circ\\text{C}» to «100^\\circ\\text{C}». Show that the rate of change of temperature at some time «t» is «5^\\circ\\text{C/s}».",
              "ஒரு உறைவிப்பானில் இருந்து ஒரு வெப்ப நிலைமானி எடுக்கப்பட்டு கொதிக்கும் நீரில் வைக்கப்பட்டது. «-10^\\circ\\text{C}»-லிருந்து «100^\\circ\\text{C}»-க்கு உயர்ந்த வெப்பநிலைமானிக்கு 22 வினாடிகள் ஆகிறது. ஏதேனும் ஒரு நேரம் «t»-யில் வெப்பநிலை மாறுபாட்டு வீதம் 5°C/வினாடி ஆக இருக்கும் எனக்காட்டுக.")],
           [
               b("Let «T(t)» be the temperature at time «t \\in [0, 22]». Apply the Mean Value Theorem on «[0, 22]».",
                 "«[0, 22]»-இல் வெப்பநிலை «T(t)»-க்கு சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக.",
                 r"T^{\prime}(c) = \dfrac{T(22) - T(0)}{22 - 0} = \dfrac{100 - (-10)}{22} = \dfrac{110}{22} = 5^\circ\text{C/s}")
           ],
           [
               b("Use the model in which temperature is continuous on «[0,22]» and differentiable on «(0,22)». The theorem guarantees an instant with this average heating rate.",
                 "வெப்பநிலை «[0,22]»-இல் தொடர்ச்சியாகவும் «(0,22)»-இல் வகையிடத்தக்கதாகவும் உள்ள மாதிரியைக் கொள்க. சராசரி உயர்வு வீதமே கணப்பொழுது வீதமாக அமையும் ஒரு கணம் உண்டு.")
           ],
           b("Proved: «T^{\\prime}(c) = 5^\\circ\\text{C/s}» for some «c \\in (0, 22)».",
             "நிரூபிக்கப்பட்டது: ஏதோ ஒரு «c \\in (0, 22)»-க்கு «T^{\\prime}(c) = 5^\\circ\\text{C/வி}».")),

        # Example 7.30
        ex(30,
           [b("Expand «\\log(1 + x)» as a Maclaurin's series up to «4» non-zero terms for «-1 < x \\le 1».",
              "«\\log(1 + x)»-ன் மெக்லாரனின் விரிவை «-1 < x \\le 1»-ல் நான்கு பூச்சியமற்ற உறுப்புகள் வரை காண்க.")],
           [
               b("Compute «f(0), f^{\\prime}(0), f^{\\prime\\prime}(0), f^{\\prime\\prime\\prime}(0), f^{(4)}(0)» for «f(x) = \\log(1+x)».",
                 "«f(x) = \\log(1+x)»-க்கு «x = 0»-இல் வகைக்கெழுக்களைக் காண்க.",
                 "\\begin{aligned} f(0) &= 0,\\quad f^{\\prime}(0) = 1,\\quad f^{\\prime\\prime}(0) = -1,\\quad f^{\\prime\\prime\\prime}(0) = 2,\\quad f^{(4)}(0) = -6 \\\\ \\log(1+x) &= x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} - \\dfrac{x^4}{4} + \\cdots \\end{aligned}")
           ],
           [
               b("For «|x|<1», integrating the geometric series for «1/(1+x)» gives coefficient «(-1)^{n-1}/n» for «x^n». At «x=1», the integrated remainder has absolute value at most «\\int_0^1 t^N\\,dt=1/(N+1)», so the series still sums to «\\log 2».",
                 "«|x|<1» எனில் «1/(1+x)»-ன் பெருக்குத் தொடரைத் தொகையிட «x^n»-ன் கெழு «(-1)^{n-1}/n». «x=1»-இல் முதல் «N» உறுப்புகளுக்குப் பின் மீதியின் தனிமதிப்பு «\\int_0^1 t^N\\,dt=1/(N+1)»-ஐ மிகாது. எனவே அங்கும் தொடரின் கூடுதல் «\\log 2».")
           ],
           b("Maclaurin series:", "மெக்லாரின் தொடர்:",
             r"\begin{gathered}\log(1+x)=x-\dfrac{x^2}{2}\\+\dfrac{x^3}{3}-\dfrac{x^4}{4}+\cdots\end{gathered}")),

        # Example 7.31
        ex(31,
           [b("Expand «\\tan x» in ascending powers of «x» up to «5^{\\text{th}}» power for «-\\dfrac{\\pi}{2} < x < \\dfrac{\\pi}{2}».",
              "«\\tan x»-ன் விரிவை «-\\dfrac{\\pi}{2} < x < \\dfrac{\\pi}{2}»-ல் «x»-ன் அடுக்குகளாக 5-ஆவது அடுக்குவரை காண்க.")],
           [
               b("Compute odd derivatives at «x = 0» (even derivatives vanish since «\\tan x» is odd).",
                 "«\\tan x» ஒற்றைச் சார்பு என்பதால் ஒற்றை வகைக்கெழுக்களை «x = 0»-இல் காண்க.",
                 r"\begin{aligned} f(0) &= 0,\quad f^{\prime}(x) = \sec^2 x \implies f^{\prime}(0) = 1 \\ f^{\prime\prime}(x) &= 2\sec^2 x\tan x \implies f^{\prime\prime}(0) = 0 \\ f^{\prime\prime\prime}(x) &= 2\sec^4 x + 4\sec^2 x\tan^2 x \implies f^{\prime\prime\prime}(0) = 2 \\ f^{(5)}(0) &= 16 \end{aligned}"),
               b("Substitute into Maclaurin's formula:",
                 "மெக்லாரின் சூத்திரத்தில் பிரதியிடுக:",
                 r"\tan x = x + \dfrac{2}{3!}x^3 + \dfrac{16}{5!}x^5 + \cdots = x + \dfrac{x^3}{3} + \dfrac{2}{15}x^5 + \cdots")
           ],
           [
               b("To check the fifth-order term, write «T=x+Ax^3+Bx^5+\\cdots». Since «T=\\tan x» satisfies «T^\\prime=1+T^2», matching coefficients gives «3A=1» and «5B=2A», hence «B=2/15».",
                 "ஐந்தாம் அடுக்கின் கெழுவைச் சரிபார்க்க «T=x+Ax^3+Bx^5+\\cdots» என்க. «T=\\tan x» என்பதால் «T^\\prime=1+T^2». கெழுக்களை ஒப்பிட «3A=1», «5B=2A». எனவே «B=2/15».")
           ],
           b("Maclaurin expansion:", "மெக்லாரின் விரிவு:",
             r"\begin{gathered}\tan x=x+\dfrac{x^3}{3}\\+\dfrac{2}{15}x^5+\cdots\end{gathered}")),

        # Example 7.32
        ex(32,
           [b("Write the Taylor's series expansion of «\\dfrac{1}{x}» about «x = 2» by finding the first three non-zero terms.",
              "«\\dfrac{1}{x}»-ன் டெய்லர் தொடரின் விரிவை «x = 2»-ல் முதல் மூன்று பூச்சியமற்ற உறுப்புகள் வரை காண்க.")],
           [
               b("Evaluate «f(x) = x^{-1}» and its derivatives at «x = 2».",
                 "«f(x) = x^{-1}» மற்றும் அதன் வகைக்கெழுக்களை «x = 2»-இல் மதிப்பிடுக.",
                 r"f(2) = \dfrac{1}{2},\qquad f^{\prime}(2) = -\dfrac{1}{4},\qquad f^{\prime\prime}(2) = \dfrac{2}{8} = \dfrac{1}{4}"),
               b("Substitute into Taylor's series «f(2) + f^{\\prime}(2)(x-2) + \\dfrac{f^{\\prime\\prime}(2)}{2!}(x-2)^2 + \\cdots».",
                 "டெய்லர் தொடர் சூத்திரத்தில் பிரதியிடுக.",
                 r"\dfrac{1}{x} = \dfrac{1}{2} - \dfrac{(x - 2)}{4} + \dfrac{(x - 2)^2}{8} - \cdots")
           ],
           [
               b("This matches the geometric series «\\dfrac{1}{2}\\cdot\\dfrac{1}{1 + \\frac{x-2}{2}}» valid for «|x - 2| < 2» (i.e., «0 < x < 4»).",
                 "இது «0 < x < 4» இடைவெளியில் ஒருங்கும் பெருக்குத் தொடராகும்.")
           ],
           b("Taylor series about «x = 2»:", "«x = 2»-ஐப் பொறுத்த டெய்லர் தொடர்:",
             r"\begin{gathered}\dfrac{1}{x}=\dfrac{1}{2}-\dfrac{x-2}{4}\\+\dfrac{(x-2)^2}{8}-\cdots\end{gathered}")),

        # Example 7.33
        ex(33,
           [b("Evaluate: «\\lim_{x\\to 1}\\left(\\dfrac{x^2 - 3x + 2}{x^2 - 4x + 3}\\right)».",
              "கணக்கிடுக: «\\lim_{x\\to 1}\\left(\\dfrac{x^2 - 3x + 2}{x^2 - 4x + 3}\\right)».")],
           [
               b("Direct substitution gives «\\dfrac{0}{0}». Apply L'Hôpital's rule (or factor «x - 1»).",
                 "«\\dfrac{0}{0}» தேறப்பெறா வடிவம் என்பதால் லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\lim_{x\to 1}\dfrac{x^2 - 3x + 2}{x^2 - 4x + 3} = \lim_{x\to 1}\dfrac{2x - 3}{2x - 4} = \dfrac{-1}{-2} = \dfrac{1}{2}")
           ],
           [
               b("Factoring check: «\\dfrac{(x-1)(x-2)}{(x-1)(x-3)} = \\dfrac{x-2}{x-3} \\to \\dfrac{-1}{-2} = \\dfrac{1}{2}».",
                 "காரணிப்படுத்தல் சரிபார்ப்பு: «\\dfrac{x-2}{x-3} \\to \\dfrac{1}{2}».")
           ],
           b("The limit is", "எல்லை மதிப்பு", r"\dfrac{1}{2}")),

        # Example 7.34
        ex(34,
           [b("Compute the limit «\\lim_{x\\to a}\\left(\\dfrac{x^n - a^n}{x - a}\\right)».",
              "கணக்கிடுக: «\\lim_{x\\to a}\\left(\\dfrac{x^n - a^n}{x - a}\\right)».")],
           [
               b("This is «\\dfrac{0}{0}» form as «x \\to a». Apply L'Hôpital's rule.",
                 "«\\dfrac{0}{0}» வடிவம் என்பதால் லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\lim_{x\to a}\dfrac{x^n - a^n}{x - a} = \lim_{x\to a}\dfrac{n x^{n-1}}{1} = n a^{n-1}")
           ],
           [
               b("Here «a» is constant and differentiation is with respect to «x», so «\\frac{d}{dx}(a^n) = 0».",
                 "இங்கு «a» மாறிலி என்பதால் «\\frac{d}{dx}(a^n) = 0».")
           ],
           b("The limit is", "எல்லை மதிப்பு", r"n a^{n-1}")),

        # Example 7.35
        ex(35,
           [b("Evaluate the limit «\\lim_{x\\to 0}\\left(\\dfrac{\\sin mx}{x}\\right)».",
              "மதிப்பு காண்க: «\\lim_{x\\to 0}\\left(\\dfrac{\\sin mx}{x}\\right)».")],
           [
               b("Since direct substitution gives «\\dfrac{0}{0}», apply L'Hôpital's rule.",
                 "«\\dfrac{0}{0}» வடிவம் என்பதால் லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\lim_{x\to 0}\dfrac{\sin mx}{x} = \lim_{x\to 0}\dfrac{m\cos mx}{1} = m")
           ],
           [
               b("This holds for every real constant «m» (including «m = 0»).",
                 "இது அனைத்து மெய் மாறிலி «m» மதிப்புகளுக்கும் பொருந்தும்.")
           ],
           b("The limit is", "எல்லை மதிப்பு", r"m")),

        # Example 7.36
        ex(36,
           [b("Evaluate the limit «\\lim_{x\\to 0}\\left(\\dfrac{\\sin x}{x^2}\\right)».",
              "மதிப்பு காண்க: «\\lim_{x\\to 0}\\left(\\dfrac{\\sin x}{x^2}\\right)».")],
           [
               b("Apply L'Hôpital's rule once on the «\\dfrac{0}{0}» form and check one-sided limits.",
                 "«\\dfrac{0}{0}» வடிவத்திற்கு லோபிதாலின் விதியைப் பயன்படுத்தி இருபக்க எல்லைகளையும் சோதிக்க.",
                 r"\lim_{x\to 0^+}\dfrac{\sin x}{x^2} = \lim_{x\to 0^+}\dfrac{\cos x}{2x} = +\infty,\qquad \lim_{x\to 0^-}\dfrac{\sin x}{x^2} = \lim_{x\to 0^-}\dfrac{\cos x}{2x} = -\infty")
           ],
           [
               b("Do not apply L'Hôpital's rule a second time to «\\frac{\\cos x}{2x}» because at «x=0» it is «\\frac{1}{0}», not «\\frac{0}{0}». Since the left and right limits disagree, the limit does not exist.",
                 "«\\frac{\\cos x}{2x}» என்பது «\\frac{1}{0}» வடிவம் என்பதால் மீண்டும் லோபிதால் விதியைப் பயன்படுத்தக் கூடாது; இருபக்க எல்லைகள் சமமல்ல என்பதால் எல்லை இல்லை.")
           ],
           b("The limit does not exist.", "எல்லை மதிப்பு இல்லை.")),

        # Example 7.37
        ex(37,
           [b("If «\\lim_{\\theta\\to 0}\\left(\\dfrac{1 - \\cos m\\theta}{1 - \\cos n\\theta}\\right) = 1», then prove that «m = \\pm n».",
              "«\\lim_{\\theta\\to 0}\\left(\\dfrac{1 - \\cos m\\theta}{1 - \\cos n\\theta}\\right) = 1» எனில், «m = \\pm n» என நிறுவுக.")],
           [
               b("Apply L'Hôpital's rule twice to the «\\dfrac{0}{0}» form.",
                 "«\\dfrac{0}{0}» வடிவத்திற்கு இருமுறை லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\lim_{\theta\to 0}\dfrac{1 - \cos m\theta}{1 - \cos n\theta} = \lim_{\theta\to 0}\dfrac{m\sin m\theta}{n\sin n\theta} = \lim_{\theta\to 0}\dfrac{m^2\cos m\theta}{n^2\cos n\theta} = \dfrac{m^2}{n^2}"),
               b("Equate «\\dfrac{m^2}{n^2} = 1».",
                 "«\\dfrac{m^2}{n^2} = 1» எனத் தீர்க்க.",
                 r"m^2 = n^2 \implies m = \pm n")
           ],
           [
               b("The given quotient requires «n\\ne0». For every such «n», either «m=n» or «m=-n» makes the numerator and denominator equal wherever the quotient is defined.",
                 "கொடுக்கப்பட்ட விகிதம் வரையறுக்கப்பட «n\\ne0» தேவை. அப்போது «m=n» அல்லது «m=-n» எனில் விகிதம் வரையறுக்கப்படும் இடங்களில் தொகுதியும் பகுதியும் சமம்.")
           ],
           b("Proved: «m = \\pm n».", "நிரூபிக்கப்பட்டது: «m = \\pm n».")),

        # Example 7.38
        ex(38,
           [b(r"Evaluate: «\lim_{x\to1^-}\left(\dfrac{\log(1-x)}{\cot(\pi x)}\right)».",
              r"மதிப்பிடுக: «\lim_{x\to1^-}\left(\dfrac{\log(1-x)}{\cot(\pi x)}\right)».")],
           [b(r"As «x» approaches 1 from below, both numerator and denominator tend to «-\infty». Apply L’Hôpital’s rule.",
              r"«x» இடப்புறமிருந்து 1-ஐ நெருங்கும்போது தொகுதியும் பகுதியும் «-\infty»-ஐ நெருங்கும். லோபிதாலின் விதியைப் பயன்படுத்துக.",
              r"L=\lim_{x\to1^-}\dfrac{-1/(1-x)}{-\pi\csc^2(\pi x)}",
              r"L=\lim_{x\to1^-}\dfrac{\sin^2(\pi x)}{\pi(1-x)}"),
            b(r"The new quotient has form «0/0». Differentiating again gives a finite limit.",
              r"புதிய விகிதம் «0/0» வடிவில் உள்ளது. விதியை மீண்டும் பயன்படுத்துக.",
              r"L=\lim_{x\to1^-}-2\sin(\pi x)\cos(\pi x)=0")],
           [b(r"The cotangent is in the denominator. Its magnitude grows faster than that of the logarithm as «x\to1^-».",
              r"«\cot(\pi x)» பகுதியிலுள்ளது. «x\to1^-» எனும்போது அதன் தனிமதிப்பு மடக்கையின் தனிமதிப்பை விட வேகமாக வளர்கிறது.")],
           b("The limit is «0».", "எல்லை மதிப்பு «0».")),

        # Example 7.39
        ex(39,
           [b("Evaluate: «\\lim_{x\\to 0^+}\\left(\\dfrac{1}{x} - \\dfrac{1}{e^x - 1}\\right)».",
              "மதிப்பிடுக: «\\lim_{x\\to 0^+}\\left(\\dfrac{1}{x} - \\dfrac{1}{e^x - 1}\\right)».")],
           [
               b("Combine into a single fraction («\\dfrac{0}{0}» form) and apply L'Hôpital's rule twice.",
                 "ஒரே பின்னமாக மாற்றி («\\dfrac{0}{0}» வடிவம்) இருமுறை லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\lim_{x\to 0^+}\dfrac{e^x - 1 - x}{x(e^x - 1)} = \lim_{x\to 0^+}\dfrac{e^x - 1}{x e^x + e^x - 1} = \lim_{x\to 0^+}\dfrac{e^x}{x e^x + 2e^x} = \dfrac{1}{2}")
           ],
           [
               b("The original expression has the «\\infty - \\infty» indeterminate form, which reduces to «0/0» after taking a common denominator.",
                 "தொடக்கத்தில் «\\infty - \\infty» வடிவம் பொதுப் பகுதி எடுத்த பிறகு «0/0» வடிவமாக மாறுகிறது.")
           ],
           b("The limit is", "எல்லை மதிப்பு", r"\dfrac{1}{2}")),

        # Example 7.40
        ex(40,
           [b("Evaluate: «\\lim_{x\\to 0^+} x\\log x».",
              "மதிப்பிடுக: «\\lim_{x\\to 0^+} x\\log x».")],
           [
               b("Rewrite the «0 \\cdot (-\\infty)» form as «\\dfrac{\\log x}{1/x}» («\\dfrac{-\\infty}{\\infty}» form) and apply L'Hôpital's rule.",
                 "«0 \\cdot (-\\infty)» வடிவத்தை «\\dfrac{\\log x}{1/x}» என மாற்றி லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\lim_{x\to 0^+} x\log x = \lim_{x\to 0^+}\dfrac{\log x}{1/x} = \lim_{x\to 0^+}\dfrac{1/x}{-1/x^2} = \lim_{x\to 0^+}(-x) = 0")
           ],
           [
               b("This shows «x» goes to «0» faster than «|\\log x|» grows to «\\infty» as «x \\to 0^+».",
                 "«x \\to 0^+» எனும்போது «|\\log x|» வளர்வதைவிட «x» வேகமாக «0»-ஐ நோக்கிச் செல்கிறது.")
           ],
           b("The limit is", "எல்லை மதிப்பு", r"0")),

        # Example 7.41
        ex(41,
           [b("Evaluate: «\\lim_{x\\to \\infty}\\left(\\dfrac{x^2 + 17x + 29}{x^4}\\right)».",
              "மதிப்பிடுக: «\\lim_{x\\to \\infty}\\left(\\dfrac{x^2 + 17x + 29}{x^4}\\right)».")],
           [
               b("Apply L'Hôpital's rule twice on the «\\dfrac{\\infty}{\\infty}» form (or divide numerator and denominator by «x^4»).",
                 "«\\dfrac{\\infty}{\\infty}» வடிவத்திற்கு இருமுறை லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\lim_{x\to\infty}\dfrac{x^2 + 17x + 29}{x^4} = \lim_{x\to\infty}\dfrac{2x + 17}{4x^3} = \lim_{x\to\infty}\dfrac{2}{12x^2} = 0")
           ],
           [
               b("Because the denominator degree «4» exceeds the numerator degree «2», the limit at infinity is «0».",
                 "பகுதியின் படி «4» தொகுதியின் படி «2»-ஐவிடப் பெரியது என்பதால் எல்லை «0».")
           ],
           b("The limit is", "எல்லை மதிப்பு", r"0")),

        # Example 7.42
        ex(42,
           [b("Evaluate: «\\lim_{x\\to \\infty}\\left(\\dfrac{e^x}{x^m}\\right)», «m \\in \\mathbb{N}».",
              "மதிப்பிடுக: «\\lim_{x\\to \\infty}\\left(\\dfrac{e^x}{x^m}\\right)», «m \\in \\mathbb{N}».")],
           [
               b("Apply L'Hôpital's rule «m» times to differentiate «x^m» down to the constant «m!».",
                 "«x^m» மாறிலி «m!» ஆகும் வரை «m» முறை லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\lim_{x\to\infty}\dfrac{e^x}{x^m} = \lim_{x\to\infty}\dfrac{e^x}{m!} = \infty")
           ],
           [
               b("Exponential growth «e^x» dominates every polynomial «x^m» as «x \\to \\infty».",
                 "«x \\to \\infty» எனும்போது அடுக்குக்குறிச் சார்பு «e^x» எந்தப் பல்லுறுப்புக்கோவை «x^m»-ஐயும் விட வேகமாக வளரும்.")
           ],
           b("The limit is", "எல்லை மதிப்பு", r"\infty")),

        # Example 7.43
        ex(43,
           [b("Using L'Hôpital's Rule, prove that «\\lim_{x\\to 0^+}(1 + x)^{1/x} = e».",
              "லோபிதாலின் விதியை பயன்படுத்தி, «\\lim_{x\\to 0^+}(1 + x)^{1/x} = e» என நிறுவுக.")],
           [
               b("Let «y = (1 + x)^{1/x}» (which has «1^\\infty» form) and take natural logarithms.",
                 "«y = (1 + x)^{1/x}» எனக் கொண்டு மடக்கை எடுக்க.",
                 r"\lim_{x\to 0^+}\log y = \lim_{x\to 0^+}\dfrac{\log(1+x)}{x} = \lim_{x\to 0^+}\dfrac{1/(1+x)}{1} = 1"),
               b("Exponentiate to recover «\\lim_{x\\to 0^+} y».",
                 "அடுக்குக்குறி எடுக்க «e^1 = e» கிடைக்கும்.",
                 r"\lim_{x\to 0^+}(1+x)^{1/x} = e^1 = e")
           ],
           [
               b("Because «\\exp» is continuous, «\\lim \\log y = 1» implies «\\lim y = e^1 = e».",
                 "«e^t» தொடர்ச்சியான சார்பு என்பதால் «\\lim \\log y = 1 \\implies \\lim y = e».")
           ],
           b("Proved: «\\lim_{x\\to 0^+}(1 + x)^{1/x} = e».",
             "நிரூபிக்கப்பட்டது: «\\lim_{x\\to 0^+}(1 + x)^{1/x} = e».")),

        # Example 7.44
        ex(44,
           [b("Evaluate: «\\lim_{x\\to \\infty}\\bigl(1 + 2x\\bigr)^{1/(2\\log x)}».",
              "மதிப்பிடுக: «\\lim_{x\\to \\infty}\\bigl(1 + 2x\\bigr)^{1/(2\\log x)}».")],
           [
               b("Take logarithms of «y = (1 + 2x)^{1/(2\\log x)}» («\\infty^0» form) and apply L'Hôpital's rule.",
                 "«y = (1 + 2x)^{1/(2\\log x)}»-க்கு மடக்கை எடுத்து லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\begin{aligned} \lim_{x\to\infty}\log y &= \lim_{x\to\infty}\dfrac{\log(1 + 2x)}{2\log x} = \lim_{x\to\infty}\dfrac{2/(1+2x)}{2/x} = \lim_{x\to\infty}\dfrac{x}{1+2x} = \dfrac{1}{2} \\ \lim_{x\to\infty} y &= e^{1/2} = \sqrt{e} \end{aligned}")
           ],
           [
               b("Check the power form: «1 + 2x \\to \\infty» and «\\frac{1}{2\\log x} \\to 0», so it is «\\infty^0» indeterminate.",
                 "இது «\\infty^0» தேறப்பெறா வடிவமாகும்.")
           ],
           b("The limit is", "எல்லை மதிப்பு", r"\sqrt{e}")),

        # Example 7.45
        ex(45,
           [b("Evaluate: «\\lim_{x\\to 1} x^{1/(1 - x)}».",
              "மதிப்பிடுக: «\\lim_{x\\to 1} x^{1/(1 - x)}».")],
           [
               b("Let «y = x^{1/(1 - x)}» («1^\\infty» form), take logarithms, and apply L'Hôpital's rule.",
                 "«y = x^{1/(1 - x)}» எனக் கொண்டு மடக்கை எடுத்து லோபிதாலின் விதியைப் பயன்படுத்துக.",
                 r"\lim_{x\to 1}\log y = \lim_{x\to 1}\dfrac{\log x}{1 - x} = \lim_{x\to 1}\dfrac{1/x}{-1} = -1 \implies \lim_{x\to 1} y = e^{-1} = \dfrac{1}{e}")
           ],
           [
               b("Setting «x = 1 + t» gives «(1+t)^{-1/t} \\to e^{-1}» as «t \\to 0».",
                 "«x = 1 + t» எனப் பிரதியிட்டாலும் «e^{-1} = \\frac{1}{e}» கிடைக்கும்.")
           ],
           b("The limit is", "எல்லை மதிப்பு", r"\dfrac{1}{e}")),

        # Example 7.46
        ex(46,
           [b("Prove that the function «f(x) = x^2 + 2» is strictly increasing in the interval «(2, 7)» and strictly decreasing in the interval «(-2, 0)».",
              "«f(x) = x^2 + 2» என்ற சார்பு «(2, 7)» என்ற இடைவெளியில் திட்டமாக ஏறும் எனவும், «(-2, 0)» என்ற இடைவெளியில் திட்டமாக இறங்கும் எனவும் கொள்க.")],
           [
               b("Compute «f^{\\prime}(x) = 2x» and check its sign on each interval.",
                 "«f^{\\prime}(x) = 2x»-ன் குறியை ஒவ்வொரு இடைவெளியிலும் சோதிக்க.",
                 r"x \in (2, 7) \implies f^{\prime}(x) = 2x > 0;\qquad x \in (-2, 0) \implies f^{\prime}(x) = 2x < 0")
           ],
           [
               b("A differentiable function with «f^{\\prime}(x) > 0» on an open interval is strictly increasing there, and with «f^{\\prime}(x) < 0» is strictly decreasing there.",
                 "திறந்த இடைவெளியில் «f^{\\prime}(x) > 0» எனில் திட்டமாக ஏறும், «f^{\\prime}(x) < 0» எனில் திட்டமாக இறங்கும்.")
           ],
           b("Proved: strictly increasing on «(2, 7)» and strictly decreasing on «(-2, 0)».",
             "நிரூபிக்கப்பட்டது: «(2, 7)»-இல் திட்டமாக ஏறும் மற்றும் «(-2, 0)»-இல் திட்டமாக இறங்கும்.")),

        # Example 7.47
        ex(47,
           [b("Prove that the function «f(x) = x^2 - 2x - 3» is strictly increasing in «(2, \\infty)».",
              "«f(x) = x^2 - 2x - 3» என்ற சார்பு «(2, \\infty)» என்ற இடைவெளியில் திட்டமாக ஏறும் என நிறுவுக.")],
           [
               b("Differentiate «f(x)» and check the sign of «f^{\\prime}(x)» for «x > 2».",
                 "«f(x)»-ஐ வகையிட்டு «x > 2»-க்கு «f^{\\prime}(x)» குறியைச் சோதிக்க.",
                 r"f^{\prime}(x) = 2x - 2 = 2(x - 1) > 0\quad \forall x \in (2, \infty)")
           ],
           [
               b("In fact, «f^{\\prime}(x) > 0» on all of «(1, \\infty)», which contains «(2, \\infty)».",
                 "உண்மையில் «(1, \\infty)» முழுவதும் «f^{\\prime}(x) > 0» என்பதால் «(2, \\infty)»-லும் திட்டமாக ஏறும்.")
           ],
           b("Proved: «f^{\\prime}(x) = 2(x - 1) > 0» on «(2, \\infty)», so «f» is strictly increasing.",
             "நிரூபிக்கப்பட்டது: «(2, \\infty)»-இல் «f^{\\prime}(x) > 0» என்பதால் திட்டமாக ஏறும் சார்பு.")),

        # Example 7.48
        ex(48,
           [b("Find the absolute maximum and absolute minimum values of the function «f(x) = 2x^3 + 3x^2 - 12x» on «[-3, 2]».",
              "«f(x) = 2x^3 + 3x^2 - 12x» என்ற சார்பிற்கு «[-3, 2]» என்ற இடைவெளியில் மீப்பெரு பெரும மற்றும் மீச்சிறு சிறும மதிப்புகளைக் காண்க.")],
           [
               b("Find critical numbers in «(-3, 2)» by setting «f^{\\prime}(x) = 0».",
                 "«f^{\\prime}(x) = 0» என வைத்து நிலை எண்களைக் காண்க.",
                 r"f^{\prime}(x) = 6x^2 + 6x - 12 = 6(x + 2)(x - 1) = 0 \implies x = -2,\; 1 \in (-3, 2)"),
               b("Evaluate «f» at both critical numbers and both endpoints «x = -3, 2».",
                 "நிலை எண்கள் மற்றும் முனைப்புள்ளிகள் «-3, 2»-இல் «f» மதிப்புகளைக் காண்க.",
                 r"f(-3) = 9,\quad f(-2) = 20,\quad f(1) = -7,\quad f(2) = 4")
           ],
           [
               b("Comparing all four candidate values «\\{9, 20, -7, 4\\}», the absolute maximum is «20» (at «x = -2») and the absolute minimum is «-7» (at «x = 1»).",
                 "நான்கு மதிப்புகளையும் ஒப்பிட மீப்பெரு பெருமம் «20» («x = -2») மற்றும் மீச்சிறு சிறுமம் «-7» («x = 1»).")
           ],
           b("Absolute maximum «20» (at «x = -2»); Absolute minimum «-7» (at «x = 1»).",
             "மீப்பெரு பெருமம் «20» («x = -2»); மீச்சிறு சிறுமம் «-7» («x = 1»).")),

        # Example 7.49
        ex(49,
           [b("Find the absolute extrema of the function «f(x) = 3\\cos x» on the closed interval «[0, 2\\pi]».",
              "«f(x) = 3\\cos x» என்ற சார்பிற்கு «[0, 2\\pi]» என்ற இடைவெளியில் மீப்பெரு பெரும மற்றும் மீச்சிறு சிறும மதிப்புகளைக் காண்க.")],
           [
               b("Find critical points in «(0, 2\\pi)» from «f^{\\prime}(x) = -3\\sin x = 0».",
                 "«f^{\\prime}(x) = -3\\sin x = 0» மூலம் நிலைப் புள்ளியைக் காண்க.",
                 r"-3\sin x = 0 \implies x = \pi \in (0, 2\pi)"),
               b("Evaluate «f» at endpoints «0, 2\\pi» and critical point «\\pi».",
                 "«0, \\pi, 2\\pi»-இல் «f» மதிப்புகளைக் காண்க.",
                 r"f(0) = 3,\qquad f(\pi) = -3,\qquad f(2\pi) = 3")
           ],
           [
               b("Since «-1 \\le \\cos x \\le 1», «3\\cos x» attains its global maximum «3» at «x = 0, 2\\pi» and global minimum «-3» at «x = \\pi».",
                 "«-1 \\le \\cos x \\le 1» என்பதால் பெருமம் «3» («x = 0, 2\\pi») மற்றும் சிறுமம் «-3» («x = \\pi»).")
           ],
           b("Absolute maximum «3» (at «x = 0, 2\\pi»); Absolute minimum «-3» (at «x = \\pi»).",
             "மீப்பெரு பெருமம் «3» («x = 0, 2\\pi»); மீச்சிறு சிறுமம் «-3» («x = \\pi»).")),

        # Example 7.50
        ex(50,
           [b("Find the intervals of monotonicity and hence find the local extrema for the function «f(x) = x^2 - 4x + 4».",
              "«f(x) = x^2 - 4x + 4» என்ற சார்பிற்கு ஓரியல்பு இடைவெளிகளைக் கணக்கிட்டு அதிலிருந்து இடம் சார்ந்த அறுதி மதிப்புகளைக் காண்க.")],
           [
               b("Find the critical point from «f^{\\prime}(x) = 2x - 4 = 0 \\implies x = 2».",
                 "«f^{\\prime}(x) = 2x - 4 = 0 \\implies x = 2».",
                 r"\begin{aligned} x \in (-\infty, 2) &\implies f^{\prime}(x) < 0 \quad (\text{strictly decreasing}) \\ x \in (2, \infty) &\implies f^{\prime}(x) > 0 \quad (\text{strictly increasing}) \end{aligned}"),
               b("Since «f^{\\prime}(x)» changes from negative to positive at «x = 2», there is a local minimum at «x = 2» with value «f(2) = 0».",
                 "«x = 2»-இல் «f^{\\prime}(x)» எதிர்மத்திலிருந்து நேர்மமாக மாறுவதால் இடஞ்சார்ந்த சிறுமம் «f(2) = 0».")
           ],
           [
               b("«f(x) = (x - 2)^2 \\ge 0» everywhere, so «f(2) = 0» is also the global minimum.",
                 "«f(x) = (x - 2)^2 \\ge 0» என்பதால் «f(2) = 0» மீச்சிறு சிறுமமாகவும் உள்ளது.")
           ],
           b("Strictly decreasing on «(-\\infty, 2)», strictly increasing on «(2, \\infty)»; local minimum «0» at «x = 2».",
             "«(-\\infty, 2)»-இல் திட்டமாக இறங்கும், «(2, \\infty)»-இல் திட்டமாக ஏறும்; இடஞ்சார்ந்த சிறுமம் «0» («x = 2»).")),

        # Example 7.51
        ex(51,
           [b("Find the intervals of monotonicity and hence find the local extrema for the function «f(x) = x^{2/3}».",
              "«f(x) = x^{2/3}» என்ற சார்பிற்கு ஓரியல்பு இடைவெளிகளைக் கணக்கிட்டு அதிலிருந்து இடம் சார்ந்த அறுதி மதிப்புகளைக் காண்க.")],
           [
               b("Differentiate «f(x) = x^{2/3}»: «f^{\\prime}(x) = \\dfrac{2}{3}x^{-1/3} = \\dfrac{2}{3x^{1/3}}», which is undefined at «x = 0» (critical number).",
                 "«f^{\\prime}(x) = \\dfrac{2}{3x^{1/3}}»; «x = 0»-இல் வரையறுக்கப்படாததால் «x = 0» ஒரு நிலை எண்.",
                 r"\begin{aligned} x \in (-\infty, 0) &\implies f^{\prime}(x) < 0 \quad (\text{strictly decreasing}) \\ x \in (0, \infty) &\implies f^{\prime}(x) > 0 \quad (\text{strictly increasing}) \end{aligned}"),
               b("At «x = 0», «f» is continuous and «f^{\\prime}» changes sign from «-» to «+», so «f(0) = 0» is a local minimum.",
                 "«x = 0»-இல் «f» தொடர்ச்சியானது மற்றும் «f^{\\prime}» குறி «-»-லிருந்து «+» ஆக மாறுவதால் இடஞ்சார்ந்த சிறுமம் «f(0) = 0».")
           ],
           [
               b("Even though «f^{\\prime}(0)» does not exist (a vertical cusp), «x = 0» is in the domain and is a genuine local (and global) minimum.",
                 "«f^{\\prime}(0)» இல்லாவிட்டாலும் «x = 0» சார்பகத்தில் உள்ளதால் இடஞ்சார்ந்த சிறுமம் கிடைக்கிறது.")
           ],
           b("Strictly decreasing on «(-\\infty, 0)», strictly increasing on «(0, \\infty)»; local minimum «0» at «x = 0».",
             "«(-\\infty, 0)»-இல் திட்டமாக இறங்கும், «(0, \\infty)»-இல் திட்டமாக ஏறும்; இடஞ்சார்ந்த சிறுமம் «0» («x = 0»)."),
           figure=fig("ex7-51-textbook.svg",
                      "Cusp and minimum at the origin.", "ஆதிப்புள்ளியில் கூர்முனையும் சிறுமமும்.",
                      "Fig. 7.21. Cusp and minimum at the origin.", "படம் 7.21. ஆதிப்புள்ளியில் கூர்முனையும் சிறுமமும்.")),

        # Example 7.52
        ex(52,
           [b("Prove that the function «f(x) = x - \\sin x» is increasing on the real line. Also discuss for the existence of local extrema.",
              "«f(x) = x - \\sin x» என்ற சார்பு மெய் எண் கோட்டில் ஏறும் என நிறுவுக. மேலும் அதன் இடஞ்சார்ந்த அறுதி மதிப்புகளை ஆராய்க.")],
           [
               b("Compute «f^{\\prime}(x) = 1 - \\cos x».",
                 "«f^{\\prime}(x) = 1 - \\cos x» காண்க.",
                 r"f^{\prime}(x) = 1 - \cos x \ge 0\quad \forall x \in \mathbb{R}"),
               b("Check sign changes at the stationary points «x = 2n\\pi» («n \\in \\mathbb{Z}»): «f^{\\prime}(x) > 0» on both sides of «2n\\pi», so «f^{\\prime}» never changes sign.",
                 "நிலை எண்கள் «x = 2n\\pi»-இல் «f^{\\prime}(x)» குறி மாறாததால் இடஞ்சார்ந்த அறுதி மதிப்புகள் இல்லை.")
           ],
           [
               b("Because «f^{\\prime}(x) \\ge 0» everywhere and «f^{\\prime}(x) = 0» only at isolated points «2n\\pi», «f» is actually strictly increasing on «\\mathbb{R}» and has no local extrema.",
                 "«f^{\\prime}(x) = 0» தனித்த புள்ளிகள் «2n\\pi»-இல் மட்டுமே அமைவதால் «f» «\\mathbb{R}» முழுவதும் திட்டமாக ஏறும் மற்றும் இடஞ்சார்ந்த அறுதி மதிப்புகள் இல்லை.")
           ],
           b("Increasing on «\\mathbb{R}»; no local extrema exist.",
             "«\\mathbb{R}» முழுவதும் ஏறும் சார்பு; இடஞ்சார்ந்த அறுதி மதிப்புகள் இல்லை.")),

        # Example 7.53
        ex(53,
           [b("Discuss the monotonicity and local extrema of the function «f(x) = \\log(1 + x) - \\dfrac{x}{1 + x}», «x > -1».",
              "«f(x) = \\log(1 + x) - \\dfrac{x}{1 + x}», «x > -1» என்ற சார்பின் ஓரியல்புத் தன்மை மற்றும் இடஞ்சார்ந்த அறுதி மதிப்புகளை காண்க.")],
           [
               b("Differentiate for «x > -1»:",
                 "«x > -1»-க்கு வகையிடுக:",
                 r"f^{\prime}(x) = \dfrac{1}{1+x} - \dfrac{(1+x) - x}{(1+x)^2} = \dfrac{x}{(1 + x)^2}"),
               b("Test the sign of «f^{\\prime}(x)» on «(-1, 0)» and «(0, \\infty)».",
                 "«(-1, 0)» மற்றும் «(0, \\infty)»-இல் «f^{\\prime}(x)» குறியைச் சோதிக்க.",
                 r"\begin{aligned} x \in (-1, 0) &\implies f^{\prime}(x) < 0 \quad (\text{strictly decreasing}) \\ x \in (0, \infty) &\implies f^{\prime}(x) > 0 \quad (\text{strictly increasing}) \end{aligned}")
           ],
           [
               b("At «x = 0», «f^{\\prime}(x)» changes from «-» to «+», giving a local (and global) minimum «f(0) = 0», which proves «\\log(1 + x) \\ge \\dfrac{x}{1 + x}» for all «x > -1».",
                 "«x = 0»-இல் இடஞ்சார்ந்த சிறுமம் «f(0) = 0» கிடைக்கிறது.")
           ],
           b("Strictly decreasing on «(-1, 0)», strictly increasing on «(0, \\infty)»; local minimum «0» at «x = 0».",
             "«(-1, 0)»-இல் திட்டமாக இறங்கும், «(0, \\infty)»-இல் திட்டமாக ஏறும்; இடஞ்சார்ந்த சிறுமம் «0» («x = 0»).")),

        # Example 7.54
        ex(54,
           [b("Find the intervals of monotonicity and local extrema of the function «f(x) = x\\log x + 3x».",
              "«f(x) = x\\log x + 3x» என்ற சார்பிற்கு ஓரியல்பு இடைவெளிகள் மற்றும் அதிலிருந்து இடஞ்சார்ந்த அறுதி மதிப்புகளைக் காண்க.")],
           [
               b("Note the domain is «(0, \\infty)». Differentiate and find the critical number.",
                 "சார்பகம் «(0, \\infty)». வகையிட்டு நிலை எண்ணைக் காண்க.",
                 r"f^{\prime}(x) = \log x + 1 + 3 = \log x + 4 = 0 \implies x = e^{-4}"),
               b("Test the sign of «f^{\\prime}(x)» on «(0, e^{-4})» and «(e^{-4}, \\infty)».",
                 "«(0, e^{-4})» மற்றும் «(e^{-4}, \\infty)»-இல் குறியைச் சோதிக்க.",
                 r"\begin{aligned} x \in (0, e^{-4}) &\implies f^{\prime}(x) < 0 \quad (\text{strictly decreasing}) \\ x \in (e^{-4}, \infty) &\implies f^{\prime}(x) > 0 \quad (\text{strictly increasing}) \end{aligned}"),
               b("Local minimum value at «x = e^{-4}»:",
                 "«x = e^{-4}»-இல் இடஞ்சார்ந்த சிறும மதிப்பு:",
                 r"f(e^{-4}) = e^{-4}(-4) + 3e^{-4} = -e^{-4}")
           ],
           [
               b("Always restrict to «x > 0» because «\\log x» is undefined for «x \\le 0».",
                 "«\\log x» காரணமாக «x > 0» மட்டுமே சார்பகமாகும்.")
           ],
           b("Strictly decreasing on «(0, e^{-4})», strictly increasing on «(e^{-4}, \\infty)»; local minimum «-e^{-4}» at «x = e^{-4}».",
             "«(0, e^{-4})»-இல் திட்டமாக இறங்கும், «(e^{-4}, \\infty)»-இல் திட்டமாக ஏறும்; இடஞ்சார்ந்த சிறுமம் «-e^{-4}» («x = e^{-4}»).")),

        # Example 7.55
        ex(55,
           [b("Find the intervals of monotonicity and local extrema of the function «f(x) = \\dfrac{1}{1 + x^2}».",
              "«f(x) = \\dfrac{1}{1 + x^2}» என்ற சார்பிற்கு ஓரியல்பு இடைவெளிகளைக் கணக்கிட்டு இதிலிருந்து இடஞ்சார்ந்த அறுதி மதிப்புகளைக் காண்க.")],
           [
               b("Differentiate: «f^{\\prime}(x) = \\dfrac{-2x}{(1 + x^2)^2} = 0 \\implies x = 0».",
                 "«f^{\\prime}(x) = \\dfrac{-2x}{(1 + x^2)^2} = 0 \\implies x = 0».",
                 r"\begin{aligned} x \in (-\infty, 0) &\implies f^{\prime}(x) > 0 \quad (\text{strictly increasing}) \\ x \in (0, \infty) &\implies f^{\prime}(x) < 0 \quad (\text{strictly decreasing}) \end{aligned}")
           ],
           [
               b("At «x = 0», «f^{\\prime}» changes from «+» to «-», giving a local (and global) maximum «f(0) = 1».",
                 "«x = 0»-இல் «f^{\\prime}» குறி «+»-லிருந்து «-» ஆக மாறுவதால் இடஞ்சார்ந்த பெருமம் «f(0) = 1».")
           ],
           b("Strictly increasing on «(-\\infty, 0)», strictly decreasing on «(0, \\infty)»; local maximum «1» at «x = 0».",
             "«(-\\infty, 0)»-இல் திட்டமாக ஏறும், «(0, \\infty)»-இல் திட்டமாக இறங்கும்; இடஞ்சார்ந்த பெருமம் «1» («x = 0»).")),

        # Example 7.56
        ex(56,
           [b("Find the intervals of monotonicity and local extrema of the function «f(x) = \\dfrac{x}{1 + x^2}».",
              "«f(x) = \\dfrac{x}{1 + x^2}» என்ற சார்பிற்கு ஓரியல்பு இடைவெளிகளைக் கணக்கிட்டு இதிலிருந்து இடஞ்சார்ந்த அறுதி மதிப்புகளைக் காண்க.")],
           [
               b("Differentiate by the quotient rule and set «f^{\\prime}(x) = 0».",
                 "வகுத்தல் விதியால் வகையிட்டு «f^{\\prime}(x) = 0» காண்க.",
                 r"f^{\prime}(x) = \dfrac{(1+x^2) - 2x^2}{(1+x^2)^2} = \dfrac{1 - x^2}{(1+x^2)^2} = 0 \implies x = \pm 1"),
               b("Check signs on «(-\\infty, -1)», «(-1, 1)», and «(1, \\infty)».",
                 "«(-\\infty, -1), (-1, 1), (1, \\infty)»-இல் குறிகளைச் சோதிக்க.",
                 r"\begin{aligned} (-\infty, -1) \cup (1, \infty): &\; f^{\prime}(x) < 0 \quad (\text{strictly decreasing}) \\ (-1, 1): &\; f^{\prime}(x) > 0 \quad (\text{strictly increasing}) \end{aligned}")
           ],
           [
               b("Thus «f(-1) = -\\dfrac{1}{2}» is a local minimum and «f(1) = \\dfrac{1}{2}» is a local maximum.",
                 "«x = -1»-இல் இடஞ்சார்ந்த சிறுமம் «-\\dfrac{1}{2}» மற்றும் «x = 1»-இல் இடஞ்சார்ந்த பெருமம் «\\dfrac{1}{2}».")
           ],
           b("Increasing on «(-1, 1)», decreasing on «(-\\infty, -1)» and «(1, \\infty)»; local min «-\\dfrac{1}{2}» at «-1», local max «\\dfrac{1}{2}» at «1».",
             "«(-1, 1)»-இல் ஏறும், «(-\\infty, -1), (1, \\infty)»-இல் இறங்கும்; சிறுமம் «-\\dfrac{1}{2}» («-1»), பெருமம் «\\dfrac{1}{2}» («1»)."),
           figure=fig("ex7-56-textbook.svg",
                      "Minimum and maximum at x = −1 and x = 1.", "x = −1 மற்றும் x = 1-இல் சிறுமமும் பெருமமும்.",
                      "Fig. 7.22. Minimum and maximum at x = −1 and x = 1.", "படம் 7.22. x = −1 மற்றும் x = 1-இல் சிறுமமும் பெருமமும்.")),

        # Example 7.57
        ex(57,
           [b("Determine the intervals of concavity of the curve «f(x) = (x - 1)^3(x - 5)», «x \\in \\mathbb{R}», and points of inflection if any.",
              "«f(x) = (x - 1)^3(x - 5)», «x \\in \\mathbb{R}» என்ற வளைவரையின் குழிவு இடைவெளிகளைக் காண்க மேலும் ஏதேனும் வளைவு மாற்றுப்புள்ளிகள் இருப்பின் அவற்றைக் காண்க.")],
           [
               b("Compute «f^{\\prime}(x)» and «f^{\\prime\\prime}(x)» and factor «f^{\\prime\\prime}(x)».",
                 "«f^{\\prime}(x)» மற்றும் «f^{\\prime\\prime}(x)» கண்டு காரணிப்படுத்துக.",
                 r"\begin{aligned} f^{\prime}(x) &= 3(x-1)^2(x-5) + (x-1)^3 = (x-1)^2(4x - 16) = 4(x-1)^2(x-4) \\ f^{\prime\prime}(x) &= 8(x-1)(x-4) + 4(x-1)^2 = 12(x-1)(x-3) \end{aligned}"),
               b("Test the sign of «f^{\\prime\\prime}(x)» on «(-\\infty, 1)», «(1, 3)», and «(3, \\infty)».",
                 "«(-\\infty, 1), (1, 3), (3, \\infty)»-இல் «f^{\\prime\\prime}(x)» குறியைச் சோதிக்க.",
                 r"\begin{aligned} (-\infty, 1) \cup (3, \infty): &\; f^{\prime\prime}(x) > 0 \quad (\text{concave upward}) \\ (1, 3): &\; f^{\prime\prime}(x) < 0 \quad (\text{concave downward}) \end{aligned}")
           ],
           [
               b("Because «f^{\\prime\\prime}(x)» changes sign at both «x = 1» and «x = 3», the points of inflection are «(1, 0)» and «(3, -16)».",
                 "«x = 1» மற்றும் «x = 3» ஆகிய இரு புள்ளிகளிலும் «f^{\\prime\\prime}» குறி மாறுவதால் வளைவு மாற்றப் புள்ளிகள் «(1, 0)» மற்றும் «(3, -16)».")
           ],
           b("Concave up on «(-\\infty, 1)» and «(3, \\infty)»; concave down on «(1, 3)»; inflection points «(1, 0)» and «(3, -16)».",
             "«(-\\infty, 1), (3, \\infty)»-இல் மேல்நோக்கிக் குழிவு; «(1, 3)»-இல் கீழ்நோக்கிக் குழிவு; வளைவு மாற்றப் புள்ளிகள் «(1, 0), (3, -16)»."),
           figure=fig("ex7-57-textbook.svg",
                      "The second derivative changes sign at 1 and 3.", "இரண்டாம் வகைக்கெழு 1 மற்றும் 3-இல் குறி மாறுகிறது.",
                      "Fig. 7.24. The second derivative changes sign at 1 and 3.", "படம் 7.24. இரண்டாம் வகைக்கெழு 1 மற்றும் 3-இல் குறி மாறுகிறது.")),

        # Example 7.58
        ex(58,
           [b("Determine the intervals of concavity of the curve «y = 3 + \\sin x».",
              "«y = 3 + \\sin x» என்ற வளைவரையின் குழிவு இடைவெளிகளைக் காண்க.")],
           [
               b("Compute «y^{\\prime\\prime} = -\\sin x» and inspect its sign on «(0, 2\\pi)» (and periodically by «2n\\pi»).",
                 "«y^{\\prime\\prime} = -\\sin x»-ன் குறியை ஆராய்க.",
                 r"\begin{aligned} x \in (2n\pi, (2n+1)\pi) &\implies y^{\prime\prime} = -\sin x < 0 \quad (\text{concave downward}) \\ x \in ((2n+1)\pi, (2n+2)\pi) &\implies y^{\prime\prime} = -\sin x > 0 \quad (\text{concave upward}) \end{aligned}")
           ],
           [
               b("Sign changes occur at «x = n\\pi», giving inflection points «(n\\pi, 3)» for all «n \\in \\mathbb{Z}».",
                 "«x = n\\pi»-இல் குறி மாறுவதால் «(n\\pi, 3)» வளைவு மாற்றப் புள்ளிகளாகும்.")
           ],
           b("Concave down on «(2n\\pi, (2n+1)\\pi)», concave up on «((2n+1)\\pi, (2n+2)\\pi)» («n \\in \\mathbb{Z}»).",
             "«(2n\\pi, (2n+1)\\pi)»-இல் கீழ்நோக்கிக் குழிவு; «((2n+1)\\pi, (2n+2)\\pi)»-இல் மேல்நோக்கிக் குழிவு."),
           figure=fig("ex7-58-textbook.svg",
                      "The graph of y = 3 + sin x.", "y = 3 + sin x என்ற வளைவரை.",
                      "Fig. 7.25. The graph of y = 3 + sin x.", "படம் 7.25. y = 3 + sin x என்ற வளைவரை.")),

        # Example 7.59
        ex(59,
           [b("Find the local extremum of the function «f(x)=x^4+32x».",
              "«f(x)=x^4+32x» என்ற சார்பின் இடஞ்சார்ந்த அறுதி மதிப்புகளைக் காண்க.")],
           [
               b("At a stationary point the first derivative is zero. Solve for the real value of «x».",
                 "நிலைத்த புள்ளியில் முதல் வகைக்கெழு பூச்சியம். அதிலிருந்து «x»-ன் மெய்மதிப்பைக் காண்க.",
                 r"f'(x)=4x^3+32=0\implies x^3=-8\implies x=-2"),
               b("Use the second derivative to classify the point, then evaluate the original function there.",
                 "இரண்டாம் வகைக்கெழு மூலம் புள்ளியின் தன்மையைத் தீர்மானித்து, அங்கு மூலச் சார்பின் மதிப்பைக் காண்க.",
                 r"f''(x)=12x^2,\quad f''(-2)=48>0,\qquad f(-2)=16-64=-48")
           ],
           [
               b("The derivative is negative before «x=-2» and positive afterwards. This is the only extremum.",
                 "«x=-2»-க்கு முன் முதல் வகைக்கெழு குறை மதிப்பையும் அதன் பின் மிகை மதிப்பையும் பெறுகிறது. எனவே இதுவே ஒரே அறுதி மதிப்பு.")
           ],
           b("Local minimum «-48» at «x=-2».", "இடஞ்சார்ந்த சிறுமம் «x=-2»-இல் «-48».")),

        # Example 7.60
        ex(60,
           [b("Find the local extrema of the function «f(x) = 4x^6 - 6x^4».",
              "«f(x) = 4x^6 - 6x^4» என்ற சார்பின் இடஞ்சார்ந்த அறுதி மதிப்புகளைக் காண்க.")],
           [
               b("Find critical points from «f^{\\prime}(x) = 0».",
                 "«f^{\\prime}(x) = 0» மூலம் நிலைப் புள்ளிகளைக் காண்க.",
                 r"f^{\prime}(x) = 24x^5 - 24x^3 = 24x^3(x - 1)(x + 1) = 0 \implies x = -1,\; 0,\; 1"),
               b("Use the second derivative «f^{\\prime\\prime}(x) = 120x^4 - 72x^2» at «x = \\pm 1» and the first derivative test at «x = 0» (where «f^{\\prime\\prime}(0) = 0»).",
                 "«x = \\pm 1»-இல் இரண்டாம் வகைக்கெழு சோதனையையும் «x = 0»-இல் முதல் வகைக்கெழு சோதனையையும் பயன்படுத்துக.",
                 r"\begin{aligned} f^{\prime\prime}(\pm 1) &= 48 > 0 \implies \text{local min } f(\pm 1) = -2 \\ \text{At } x = 0:\; & f^{\prime}(x) > 0 \text{ on } (-1, 0) \text{ and } f^{\prime}(x) < 0 \text{ on } (0, 1) \implies \text{local max } f(0) = 0 \end{aligned}")
           ],
           [
               b("Notice how «f^{\\prime\\prime}(0) = 0» requires checking the sign change of «f^{\\prime}(x) = 24x^3(x^2-1)» across «0».",
                 "«f^{\\prime\\prime}(0) = 0» என்பதால் «0»-ன் இருபுறமும் «f^{\\prime}(x)» குறி மாற்றத்தைச் சோதிக்க வேண்டும்.")
           ],
           b("Local maximum «0» at «x = 0»; local minimum «-2» at «x = \\pm 1».",
             "«x = 0»-இல் இடஞ்சார்ந்த பெருமம் «0»; «x = \\pm 1»-இல் இடஞ்சார்ந்த சிறுமம் «-2»."),
           figure=fig("ex7-60-textbook.svg",
                      "Local minima at −1 and 1 and a local maximum at 0.", "−1 மற்றும் 1-இல் இடஞ்சார் சிறுமம், 0-இல் இடஞ்சார் பெருமம்.",
                      "Fig. 7.26. Local minima at −1 and 1 and a local maximum at 0.", "படம் 7.26. −1 மற்றும் 1-இல் இடஞ்சார் சிறுமம், 0-இல் இடஞ்சார் பெருமம்.")),

        # Example 7.61
        ex(61,
           [b("Find the local maximum and minimum of the function «x^2 y^2» on the line «x + y = 10».",
              "«x^2 y^2»-ன் இடஞ்சார்ந்த பெரும மற்றும் சிறும மதிப்புகளை «x + y = 10» என்ற கோட்டின் மீது காண்க.")],
           [
               b("Substitute «y = 10 - x» to write «f(x) = x^2(10 - x)^2 = x^4 - 20x^3 + 100x^2».",
                 "«y = 10 - x» எனப் பிரதியிட்டு «f(x) = x^2(10 - x)^2» என்க.",
                 r"f^{\prime}(x) = 4x^3 - 60x^2 + 200x = 4x(x - 5)(x - 10) = 0 \implies x = 0,\; 5,\; 10"),
               b("Apply the second derivative test «f^{\\prime\\prime}(x) = 12x^2 - 120x + 200».",
                 "இரண்டாம் வகைக்கெழு சோதனையைப் பயன்படுத்துக.",
                 r"f^{\prime\prime}(0) = 200 > 0,\quad f^{\prime\prime}(5) = -100 < 0,\quad f^{\prime\prime}(10) = 200 > 0")
           ],
           [
               b("Thus local minima «0» occur at «x = 0» and «x = 10», and local maximum «625» occurs at «x = 5» (where «y = 5»).",
                 "«x = 0, 10»-இல் சிறுமம் «0» மற்றும் «x = 5»-இல் பெருமம் «625».")
           ],
           b("Local maximum «625» at «(5, 5)»; local minimum «0» at «(0, 10)» and «(10, 0)».",
             "«(5, 5)»-இல் இடஞ்சார்ந்த பெருமம் «625»; «(0, 10), (10, 0)»-இல் இடஞ்சார்ந்த சிறுமம் «0».")),

        # Example 7.62
        ex(62,
           [b("We have a «12» unit square piece of thin material and want to make an open box by cutting small squares from the corners of our material and folding the sides up. The question is, which cut produces the box of maximum volume?",
              "நம்மிடம் 12 அலகு பக்க அளவுடைய மெல்லிய சதுர தகடு உள்ளது மற்றும் வெளிப்புறத்தின் மூலைகளிலிருந்து சிறிய சதுரங்களை வெட்டி பக்கங்களை மடிப்பதன் மூலம் திறந்த பெட்டியை உருவாக்க விரும்புகிறோம். கேள்வி என்னவென்றால், எந்த வெட்டு அதிகபட்ச கன அளவை உருவாக்கும்?")],
           [
               b("If each corner square has side «x \\in (0, 6)», the box has base «(12 - 2x) \\times (12 - 2x)» and height «x».",
                 "வெட்டப்படும் சதுரத்தின் பக்கம் «x \\in (0, 6)» எனில் கன அளவு «V(x) = x(12 - 2x)^2».",
                 r"V^{\prime}(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x) = 0 \implies x = 2 \in (0, 6)"),
               b("Verify «V^{\\prime}(x)» changes from «+» to «-» at «x = 2», giving maximum volume «V(2) = 2(8)^2 = 128» cubic units.",
                 "«x = 2»-இல் «V^{\\prime}(x)» குறி «+»-லிருந்து «-» ஆக மாறுவதால் பெரும கன அளவு «128» கன அலகுகள்.")
           ],
           [
               b("«x = 6» is excluded from the feasible open domain «(0, 6)» because it leaves zero base width («V(6) = 0»).",
                 "«x = 6» எனில் அடிப்பக்கம் பூச்சியமாகிப் பெட்டி உருவாகாது என்பதால் «x \\in (0, 6)».")
           ],
           b("A cut of «x = 2» units produces the maximum volume «128» cubic units.",
             "«x = 2» அலகுகள் வெட்டு பெரும கன அளவு «128» கன அலகுகளைத் தரும்."),
           figure=fig(
               "ex7-62-open-box.svg",
               "12x12 square sheet with x by x corner squares cut out leaving a (12-2x) by (12-2x) base.",
               "மூலைகளில் x x x சதுரங்கள் வெட்டப்பட்ட 12x12 சதுரத் தாள்.",
               "Corner cuts of side «x \\in (0, 6)» from a «12 \\times 12» sheet.",
               "«12 \\times 12» தாளில் «x \\in (0, 6)» பக்கமுள்ள மூலை வெட்டுகள்."
           )),

        # Example 7.63
        ex(63,
           [b("Find the points on the unit circle «x^2 + y^2 = 1» nearest and farthest from «(1, 1)».",
              "«(1, 1)» என்ற புள்ளியில் இருந்து, ஓரலகு வட்டம் «x^2 + y^2 = 1»-ன் மீதுள்ள எப்புள்ளி மிக அருகாமையிலும், எப்புள்ளி மிக அதிகத் தொலைவிலும் இருக்கும்?")],
           [
               b("Minimize/maximize squared distance «D = (x - 1)^2 + (y - 1)^2» subject to «x^2 + y^2 = 1» (so «\\dfrac{dy}{dx} = -\\dfrac{x}{y}» for «y \\neq 0»).",
                 "«x^2 + y^2 = 1» நிபந்தனைக்குட்பட்டு «D = (x-1)^2 + (y-1)^2»-ஐ உகந்ததாக்குக.",
                 r"\dfrac{dD}{dx} = 2(x - 1) + 2(y - 1)\left(-\dfrac{x}{y}\right) = \dfrac{2(x - y)}{y} = 0 \implies y = x"),
               b("Substitute «y = x» into «x^2 + y^2 = 1» to get «2x^2 = 1 \\implies x = \\pm\\dfrac{1}{\\sqrt{2}}».",
                 "«y = x» என வட்டச் சமன்பாட்டில் பிரதியிட «x = \\pm\\dfrac{1}{\\sqrt{2}}».",
                 r"\text{Nearest: }\left(\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)\; (\text{dist } \sqrt{2}-1),\qquad \text{Farthest: }\left(-\dfrac{1}{\sqrt{2}}, -\dfrac{1}{\sqrt{2}}\right)\; (\text{dist } \sqrt{2}+1)")
           ],
           [
               b("On the whole circle «D=3-2(x+y)». Since «(x+y)^2\\le2(x^2+y^2)=2», the largest and smallest possible values of «x+y» are «\\pm\\sqrt2», attained when «x=y». This also checks the points with «y=0», omitted by implicit differentiation.",
                 "வட்டம் முழுவதும் «D=3-2(x+y)». «(x+y)^2\\le2(x^2+y^2)=2» என்பதால் «x+y»-ன் அறுதி மதிப்புகள் «\\pm\\sqrt2»; இவை «x=y»-இல் கிடைக்கும். இம்முறை வகையிடலில் விடுபட்ட «y=0» புள்ளிகளையும் உள்ளடக்குகிறது.")
           ],
           b("Nearest and farthest points:", "மிக அருகிலுள்ள மற்றும் மிகத் தொலைவிலுள்ள புள்ளிகள்:",
             r"\begin{gathered}\text{Nearest: }\\\left(\dfrac{1}{\sqrt{2}},\dfrac{1}{\sqrt{2}}\right)\end{gathered}",
             r"\begin{gathered}\text{Farthest: }\\\left(-\dfrac{1}{\sqrt{2}},-\dfrac{1}{\sqrt{2}}\right)\end{gathered}"),
           figure=fig(
               "ex7-63-circle-dist.svg",
               "Unit circle x^2+y^2=1 with nearest point (1/sqrt(2), 1/sqrt(2)) and farthest point (-1/sqrt(2), -1/sqrt(2)) from (1,1).",
               "(1,1)-க்கு மிக அருகிலுள்ள மற்றும் மிகத் தொலைவிலுள்ள புள்ளிகள் கொண்ட அலகு வட்டம்.",
               "Line through «(0,0)» and «(1,1)» locates the nearest and farthest points.",
               "«(0,0)» மற்றும் «(1,1)» வழிச் செல்லும் கோடு அருகிலுள்ள, தொலைவிலுள்ள புள்ளிகளைத் தருகிறது."
           )),

        # Example 7.64
        ex(64,
           [b("A steel plant is capable of producing «x» tonnes per day of a low-grade steel and «y» tonnes per day of a high-grade steel, where «y = \\dfrac{40 - 5x}{10 - x}». If the fixed market price of low-grade steel is half that of high-grade steel, then what should be optimal productions in low-grade steel and high-grade steel in order to have maximum receipts?",
              "ஒரு எஃகு ஆலை ஒரு நாளைக்கு குறைந்த தர எஃகு «x» டன்னும் மற்றும் உயர்தர எஃகு «y» டன்னும் உற்பத்தி செய்யும் திறன் கொண்டது. இங்கு «y = \\dfrac{40 - 5x}{10 - x}». குறைந்த தர எஃகின் சந்தை விலை உயர்தர எஃகின் சந்தை விலையில் பாதி என்றால், அதிக பண வரவைப் பெறுவதற்கு குறைந்த தர எஃகு மற்றும் உயர்தர எஃகு ஆகியவற்றின் உகந்த உற்பத்திகள் என்னவாக இருக்க வேண்டும்?")],
           [
               b(r"Let the two prices be «p» and «2p», with «p>0». Nonnegative production requires «0\le x\le8» or «x>10». Start with the bounded interval.",
                 r"ஒரு டன்னுக்கான விலைகள் «p,2p» என்க; «p>0». உற்பத்தி அளவுகள் குறையற்றவை எனில் «0\le x\le8» அல்லது «x>10». முதலில் வரம்புள்ள இடைவெளியைக் கருதுக.",
                 r"R(x) = p\left(x + \dfrac{80 - 10x}{10 - x}\right) = p\left(\dfrac{80 - x^2}{10 - x}\right)"),
               b("Differentiate «R(x)» and solve «R^{\\prime}(x) = 0» on «[0, 8]».",
                 "«R(x)»-ஐ வகையிட்டு «[0, 8]»-இல் «R^{\\prime}(x) = 0» காண்க.",
                 r"\begin{aligned} R^{\prime}(x) &= p\left(\dfrac{x^2 - 20x + 80}{(10 - x)^2}\right) = 0 \implies x = 10 \pm 2\sqrt{5} \\ x = 10 - 2\sqrt{5} \in [0, 8],\qquad R^{\prime\prime}(x) &= -\dfrac{40p}{(10 - x)^3} < 0 \end{aligned}"),
               b("Compute the corresponding «y»:",
                 "«y» மதிப்பைக் காண்க:",
                 r"y = \dfrac{40 - 5(10 - 2\sqrt{5})}{10 - (10 - 2\sqrt{5})} = \dfrac{10\sqrt{5} - 10}{2\sqrt{5}} = 5 - \sqrt{5}")
           ],
           [
               b(r"On «x>10», rewrite «y=5+10/(x-10)». As «x\to10^+», «y» and hence receipts grow without bound. The printed question gives no capacity restriction excluding this interval.",
                 r"«x>10» எனில் «y=5+10/(x-10)». «x\to10^+» எனும்போது «y»-க்கும் வருவாய்க்கும் மேல் வரம்பில்லை. இந்த இடைவெளியை விலக்கும் உற்பத்தி வரம்பு வினாவில் தரப்படவில்லை.")
           ],
           b(r"As stated there is no global maximum. On the textbook’s bounded production branch «0\le x\le8», the maximizing daily quantities in tonnes are",
             r"கொடுக்கப்பட்ட நிபந்தனைகளில் மீப்பெரு வருவாய் இல்லை. «0\le x\le8» என்ற வரம்பில் மட்டும் அதிக வருவாய் தரும் தினசரி உற்பத்தி அளவுகள் (டன்னில்)",
             r"x=10-2\sqrt5",
             r"y=5-\sqrt5")),

        # Example 7.65
        ex(65,
           [b("Prove that among all the rectangles of the given area, square has the least perimeter.",
              "கொடுக்கப்பட்ட பரப்புடைய செவ்வகங்களுள் சதுரம் மட்டுமே குறைந்த சுற்றளவைக் கொண்டு இருக்கும் என நிறுவுக.")],
           [
               b("Let sides be «x, y > 0» with fixed area «xy = k > 0». Minimize perimeter «P(x) = 2\\left(x + \\dfrac{k}{x}\\right)» on «(0, \\infty)».",
                 "பரப்பு «xy = k > 0» எனில் சுற்றளவு «P(x) = 2\\left(x + \\dfrac{k}{x}\\right)»-ஐச் சிறுமமாக்குக.",
                 r"P^{\prime}(x) = 2\left(1 - \dfrac{k}{x^2}\right) = 0 \implies x = \sqrt{k},\qquad P^{\prime\prime}(x) = \dfrac{4k}{x^3} > 0"),
               b("At «x = \\sqrt{k}», «y = \\dfrac{k}{\\sqrt{k}} = \\sqrt{k} = x», so the rectangle is a square.",
                 "«x = \\sqrt{k}» எனும்போது «y = \\sqrt{k} = x» என்பதால் அது ஒரு சதுரமாகும்.")
           ],
           [
               b("Since «P^{\\prime\\prime}(x) > 0» for all «x > 0», «x = \\sqrt{k}» gives the global minimum perimeter «4\\sqrt{k}».",
                 "அனைத்து «x > 0»-க்கும் «P^{\\prime\\prime}(x) > 0» என்பதால் சதுரம் மீச்சிறு சுற்றளவைத் தருகிறது.")
           ],
           b("Proved: «x = y = \\sqrt{k}», so the square has the least perimeter.",
             "நிரூபிக்கப்பட்டது: «x = y = \\sqrt{k}» என்பதால் சதுரமே குறைந்த சுற்றளவு கொண்டது.")),

        # Example 7.66
        ex(66,
           [b("Find the asymptotes of the function «f(x) = \\dfrac{1}{x}».",
              "«f(x) = \\dfrac{1}{x}» என்ற சார்பின் தொலைத் தொடுகோடுகளைக் காண்க.")],
           [
               b("Check limits as «x \\to 0^\\pm» for vertical asymptotes and as «x \\to \\pm\\infty» for horizontal asymptotes.",
                 "«x \\to 0^\\pm» மற்றும் «x \\to \\pm\\infty» எல்லைகளைக் காண்க.",
                 r"\lim_{x\to 0^+}\dfrac{1}{x} = +\infty,\quad \lim_{x\to 0^-}\dfrac{1}{x} = -\infty \implies x = 0;\qquad \lim_{x\to \pm\infty}\dfrac{1}{x} = 0 \implies y = 0")
           ],
           [
               b("The coordinate axes «x = 0» and «y = 0» are the vertical and horizontal asymptotes of the rectangular hyperbola «xy = 1».",
                 "ஆய அச்சுகள் «x = 0» மற்றும் «y = 0» ஆகியவை «xy = 1»-ன் தொலைத்தொடுகோடுகளாகும்.")
           ],
           b("Vertical asymptote «x = 0» and horizontal asymptote «y = 0».",
             "செங்குத்துத் தொலைத்தொடுகோடு «x = 0» மற்றும் கிடைமட்டத் தொலைத்தொடுகோடு «y = 0»."),
           figure=fig("ex7-66-textbook.svg",
                      "Both coordinate axes are asymptotes of the reciprocal curve.", "தலைகீழிச் சார்பின் அணுகுகோடுகள் இரு ஆய அச்சுகளாகும்.",
                      "Fig. 7.32. Both coordinate axes are asymptotes of the reciprocal curve.", "படம் 7.32. தலைகீழிச் சார்பின் அணுகுகோடுகள் இரு ஆய அச்சுகளாகும்.")),

        # Example 7.67
        ex(67,
           [b("Find the slant (oblique) asymptote for the function «f(x) = \\dfrac{x^2 - 6x + 7}{x + 5}».",
              "«f(x) = \\dfrac{x^2 - 6x + 7}{x + 5}» என்ற சார்பிற்கு சாய்ந்த தொலைத் தொடுகோட்டினைக் காண்க.")],
           [
               b("Divide «x^2 - 6x + 7» by «x + 5» using polynomial long division.",
                 "«x^2 - 6x + 7»-ஐ «x + 5»-ஆல் வகுக்க.",
                 r"\dfrac{x^2 - 6x + 7}{x + 5} = (x - 11) + \dfrac{62}{x + 5}"),
               b("As «x \\to \\pm\\infty», the remainder «\\dfrac{62}{x + 5} \\to 0», so «y = x - 11» is the slant asymptote.",
                 "«x \\to \\pm\\infty» எனும்போது «\\dfrac{62}{x + 5} \\to 0» என்பதால் சாய்வுத் தொலைத்தொடுகோடு «y = x - 11».")
           ],
           [
               b("Whenever numerator degree exceeds denominator degree by 1, the quotient of polynomial division gives the slant asymptote.",
                 "தொகுதியின் படி பகுதியின் படியைவிட 1 அதிகமாக இருக்கும்போது ஈவு சாய்வுத் தொலைத்தொடுகோட்டைத் தரும்.")
           ],
           b("The slant asymptote is", "சாய்வுத் தொலைத்தொடுகோடு", r"y = x - 11"),
           figure=fig("ex7-67-textbook.svg",
                      "Vertical and oblique asymptotes of the rational function.", "விகிதமுறு சார்பின் செங்குத்து மற்றும் சாய்வு அணுகுகோடுகள்.",
                      "Fig. 7.33. Vertical and oblique asymptotes of the rational function.", "படம் 7.33. விகிதமுறு சார்பின் செங்குத்து மற்றும் சாய்வு அணுகுகோடுகள்.")),

        # Example 7.68
        ex(68,
           [b("Find the asymptotes of the curve «f(x) = \\dfrac{2x^2 - 8}{x^2 - 16}».",
              "«f(x) = \\dfrac{2x^2 - 8}{x^2 - 16}» என்ற வளைவரையின் தொலைத் தொடுகோடுகளைக் காண்க.")],
           [
               b("Set denominator «x^2 - 16 = 0» (numerator «2x^2 - 8 \\neq 0» at «x = \\pm 4») for vertical asymptotes.",
                 "பகுதி «x^2 - 16 = 0» மூலம் செங்குத்துத் தொலைத்தொடுகோடுகளைக் காண்க.",
                 r"x = -4,\qquad x = 4"),
               b("Take limits as «x \\to \\pm\\infty» for horizontal asymptotes.",
                 "«x \\to \\pm\\infty» எல்லை மூலம் கிடைமட்டத் தொலைத்தொடுகோடு காண்க.",
                 r"\lim_{x\to \pm\infty}\dfrac{2x^2 - 8}{x^2 - 16} = \lim_{x\to \pm\infty}\dfrac{2 - 8/x^2}{1 - 16/x^2} = 2 \implies y = 2")
           ],
           [
               b("Because «f(x)» is an even function, both «x = -4» and «x = 4» are vertical asymptotes and «y = 2» is the horizontal asymptote on both sides.",
                 "«f(x)» இரட்டைச் சார்பு என்பதால் «x = \\pm 4» செங்குத்துத் தொலைத்தொடுகோடுகளும் «y = 2» கிடைமட்டத் தொலைத்தொடுகோடும் ஆகும்.")
           ],
           b("Vertical asymptotes «x = -4, x = 4»; horizontal asymptote «y = 2».",
             "செங்குத்துத் தொலைத்தொடுகோடுகள் «x = -4, x = 4»; கிடைமட்டத் தொலைத்தொடுகோடு «y = 2»."),
           figure=fig("ex7-68-textbook.svg",
                      "Branches and asymptotes x = ±4 and y = 2.", "வளைவரைக் கிளைகளும் x = ±4, y = 2 என்ற அணுகுகோடுகளும்.",
                      "Fig. 7.34. Branches and asymptotes x = ±4 and y = 2.", "படம் 7.34. வளைவரைக் கிளைகளும் x = ±4, y = 2 என்ற அணுகுகோடுகளும்.")),

        # Example 7.69
        ex(69,
           [b("Sketch the curve «y = f(x) = x^2 - x - 6».",
              "«y = f(x) = x^2 - x - 6» என்ற வளைவரையை வரைக.")],
           [
               b("Find domain «\\mathbb{R}», intercepts, critical point, and concavity:",
                 "சார்பகம் «\\mathbb{R}», வெட்டுத்துண்டுகள், நிலைப் புள்ளி மற்றும் குழிவைக் காண்க:",
                 r"\begin{aligned} f(x) &= (x - 3)(x + 2) \implies x\text{-intercepts: } (-2, 0),\; (3, 0);\quad y\text{-intercept: } (0, -6) \\ f^{\prime}(x) &= 2x - 1 = 0 \implies x = \dfrac{1}{2},\quad f^{\prime\prime}(x) = 2 > 0 \end{aligned}"),
               b("Local (and global) minimum is «f\\!\\left(\\dfrac{1}{2}\\right) = -\\dfrac{25}{4}», range is «\\left[-\\dfrac{25}{4}, \\infty\\right)», concave upward everywhere, no inflection points or asymptotes.",
                 "இடஞ்சார்ந்த சிறுமம் «\\left(\\dfrac{1}{2}, -\\dfrac{25}{4}\\right)», வீச்சகம் «\\left[-\\dfrac{25}{4}, \\infty\\right)», எங்கும் மேல்நோக்கிக் குழிவு.")
           ],
           [
               b("This is an upward-opening parabola with vertex «\\left(\\tfrac{1}{2}, -\\tfrac{25}{4}\\right)».",
                 "இது முனை «\\left(\\tfrac{1}{2}, -\\tfrac{25}{4}\\right)» கொண்ட மேல்நோக்கித் திறந்த பரவளையம்.")
           ],
           b("Upward parabola with roots «-2, 3», «y»-intercept «(0, -6)», and minimum «\\left(\\dfrac{1}{2}, -\\dfrac{25}{4}\\right)».",
             "மூலங்கள் «-2, 3», «y»-வெட்டு «(0, -6)», சிறுமம் «\\left(\\dfrac{1}{2}, -\\dfrac{25}{4}\\right)» கொண்ட பரவளையம்."),
           figure=fig(
               "ex7-69-sketch.svg",
               "Graph of y = x^2 - x - 6 with x-intercepts (-2,0), (3,0) and vertex (1/2, -25/4).",
               "x-வெட்டுகள் (-2,0), (3,0) மற்றும் சிறுமம் (1/2, -25/4) கொண்ட y = x^2 - x - 6 வரைபடம்.",
               "Curve sketch of «y = x^2 - x - 6».",
               "«y = x^2 - x - 6» வளைவரை."
           )),

        # Example 7.70
        ex(70,
           [b("Sketch the curve «y = f(x) = x^3 - 6x - 9».",
              "«y = f(x) = x^3 - 6x - 9» என்ற வளைவரையை வரைக.")],
           [
               b("Factor «f(x) = (x - 3)(x^2 + 3x + 3)» to find real «x»-intercept «(3, 0)» and «y»-intercept «(0, -9)».",
                 "«x»-வெட்டு «(3, 0)» மற்றும் «y»-வெட்டு «(0, -9)» காண்க.",
                 r"f^{\prime}(x) = 3(x^2 - 2) = 0 \implies x = \pm\sqrt{2},\qquad f^{\prime\prime}(x) = 6x"),
               b("Classify extrema and concavity: local max at «-\\sqrt{2}» («4\\sqrt{2}-9»), local min at «\\sqrt{2}» («-4\\sqrt{2}-9»), concave down on «(-\\infty, 0)», concave up on «(0, \\infty)», inflection point «(0, -9)», no asymptotes.",
                 "«-\\sqrt{2}»-இல் இடஞ்சார்ந்த பெருமம் «4\\sqrt{2}-9», «\\sqrt{2}»-இல் இடஞ்சார்ந்த சிறுமம் «-4\\sqrt{2}-9», வளைவு மாற்றப் புள்ளி «(0, -9)».")
           ],
           [
               b("The quadratic factor «x^2 + 3x + 3» has discriminant «9 - 12 < 0», confirming «x = 3» is the sole real root.",
                 "«x^2 + 3x + 3»-க்கு மெய் மூலங்கள் இல்லை என்பதால் «x = 3» மட்டுமே மெய் மூலமாகும்.")
           ],
           b("Cubic with root «(3, 0)», local max «(-\\sqrt{2}, 4\\sqrt{2}-9)», local min «(\\sqrt{2}, -4\\sqrt{2}-9)», inflection «(0, -9)».",
             "மூலம் «(3, 0)», பெருமம் «(-\\sqrt{2}, 4\\sqrt{2}-9)», சிறுமம் «(\\sqrt{2}, -4\\sqrt{2}-9)», வளைவு மாற்றம் «(0, -9)»."),
           figure=fig(
               "ex7-70-sketch.svg",
               "Graph of y = x^3 - 6x - 9 with local max, inflection at (0,-9), local min, and root (3,0).",
               "பெருமம், சிறுமம், (0,-9)-இல் வளைவு மாற்றம் மற்றும் (3,0) மூலம் கொண்ட y = x^3 - 6x - 9 வரைபடம்.",
               "Curve sketch of «y = x^3 - 6x - 9».",
               "«y = x^3 - 6x - 9» வளைவரை."
           )),

        # Example 7.71
        ex(71,
           [b("Sketch the curve «y = \\dfrac{x^2 - 3x}{x - 1}».",
              "«y = \\dfrac{x^2 - 3x}{x - 1}» என்ற வளைவரையை வரைக.")],
           [
               b("Domain is «\\mathbb{R} \\setminus \\{1\\}»; intercepts are «(0, 0)» and «(3, 0)».",
                 "சார்பகம் «\\mathbb{R} \\setminus \\{1\\}»; வெட்டுப்புள்ளிகள் «(0, 0)» மற்றும் «(3, 0)».",
                 r"f^{\prime}(x) = \dfrac{x^2 - 2x + 3}{(x - 1)^2} > 0\;\; (\forall x \neq 1),\qquad f^{\prime\prime}(x) = -\dfrac{4}{(x - 1)^3}"),
               b("Strictly increasing on «(-\\infty, 1)» and «(1, \\infty)» (no local extrema); concave up on «(-\\infty, 1)», concave down on «(1, \\infty)»; vertical asymptote «x = 1» and slant asymptote «y = x - 2».",
                 "«(-\\infty,1)», «(1,\\infty)» ஆகிய இடைவெளிகள் ஒவ்வொன்றிலும் திட்டமாக ஏறுகிறது. இடஞ்சார்ந்த அறுதி மதிப்புகள் இல்லை. முதல் இடைவெளியில் மேல்நோக்கியும் இரண்டாவதில் கீழ்நோக்கியும் குழிவு. செங்குத்துத் தொலைத்தொடுகோடு «x=1», சாய்வுத் தொலைத்தொடுகோடு «y=x-2».")
           ],
           [
               b("Since «x^2 - 2x + 3 = (x-1)^2 + 2 > 0», «f^{\\prime}(x)» is strictly positive everywhere in the domain.",
                 "«x^2 - 2x + 3 > 0» என்பதால் «f^{\\prime}(x) > 0» எப்போதும் நேர்மம்.")
           ],
           b("Domain «\\mathbb{R}\\setminus\\{1\\}», roots «(0,0), (3,0)», VA «x = 1», slant asymptote «y = x - 2», no extrema.",
             "சார்பகம் «\\mathbb{R}\\setminus\\{1\\}», மூலங்கள் «(0,0), (3,0)», செங்குத்து «x=1», சாய்வு «y=x-2»."),
           figure=fig(
               "ex7-71-sketch.svg",
               "Graph of y = (x^2 - 3x)/(x - 1) with vertical asymptote x = 1 and intercepts (0,0), (3,0).",
               "செங்குத்துத் தொலைத்தொடுகோடு x = 1 மற்றும் வெட்டுகள் (0,0), (3,0) கொண்ட வரைபடம்.",
               "Curve sketch of «y = \\dfrac{x^2 - 3x}{x - 1}».",
               "«y = \\dfrac{x^2 - 3x}{x - 1}» வளைவரை."
           )),

        # Example 7.72
        ex(72,
           [b("Sketch the graph of the function «y = \\dfrac{3x}{x^2 - 1}».",
              "«y = \\dfrac{3x}{x^2 - 1}» என்ற வளைவரையை எழுதுக.")],
           [
               b("Domain is «\\mathbb{R} \\setminus \\{-1, 1\\}»; odd function (symmetric about origin) with intercept «(0, 0)».",
                 "சார்பகம் «\\mathbb{R} \\setminus \\{-1, 1\\}»; ஆதிப்புள்ளியைப் பொறுத்துச் சமச்சீர்; வெட்டுப்புள்ளி «(0, 0)».",
                 r"f^{\prime}(x) = \dfrac{-3(x^2 + 1)}{(x^2 - 1)^2} < 0\;\; (\forall x \neq \pm 1),\qquad f^{\prime\prime}(x) = \dfrac{6x(x^2 + 3)}{(x^2 - 1)^3}"),
               b("Strictly decreasing on each of «(-\\infty, -1), (-1, 1), (1, \\infty)» (no extrema); inflection at «(0, 0)»; vertical asymptotes «x = \\pm 1» and horizontal asymptote «y = 0».",
                 "மூன்று இடைவெளிகளிலும் திட்டமாக இறங்கும்; வளைவு மாற்றம் «(0, 0)»; செங்குத்துத் தொலைத்தொடுகோடுகள் «x = \\pm 1», கிடைமட்டத் தொலைத்தொடுகோடு «y = 0».")
           ],
           [
               b("Concavity alternates across «x = -1, 0, 1»: concave down on «(-\\infty, -1)» and «(0, 1)», concave up on «(-1, 0)» and «(1, \\infty)».",
                 "«(-\\infty, -1), (0, 1)»-இல் கீழ்நோக்கிக் குழிவு; «(-1, 0), (1, \\infty)»-இல் மேல்நோக்கிக் குழிவு.")
           ],
           b("Domain «\\mathbb{R}\\setminus\\{-1,1\\}», VA «x = \\pm 1», HA «y = 0», inflection «(0, 0)», strictly decreasing on each branch.",
             "சார்பகம் «\\mathbb{R}\\setminus\\{-1,1\\}», செங்குத்து «x=\\pm 1», கிடைமட்டம் «y=0», வளைவு மாற்றம் «(0,0)»."),
           figure=fig(
               "ex7-72-sketch.svg",
               "Graph of y = 3x/(x^2 - 1) with vertical asymptotes x = -1 and x = 1 and inflection at (0,0).",
               "செங்குத்துத் தொலைத்தொடுகோடுகள் x = -1, x = 1 மற்றும் வளைவு மாற்றம் (0,0) கொண்ட வரைபடம்.",
               "Curve sketch of «y = \\dfrac{3x}{x^2 - 1}».",
               "«y = \\dfrac{3x}{x^2 - 1}» வளைவரை."
           )),
    ]
