"""Chapter 9 Applications of Integration: Worked Examples 9.1–9.69 (2025 TN edition, Vol. 2)."""
from content import block as b, pair as p

INV = {
    1: (94, 99), 2: (97, 101), 3: (97, 101), 4: (97, 102), 5: (99, 104),
    6: (99, 104), 7: (100, 104), 8: (100, 104), 9: (100, 105), 10: (100, 105),
    11: (101, 105), 12: (101, 106), 13: (102, 106), 14: (102, 107), 15: (102, 107),
    16: (103, 108), 17: (103, 108), 18: (104, 109), 19: (105, 109), 20: (107, 112),
    21: (108, 112), 22: (108, 113), 23: (109, 114), 24: (109, 114), 25: (109, 114),
    26: (110, 115), 27: (110, 115), 28: (111, 116), 29: (111, 116), 30: (112, 117),
    31: (114, 119), 32: (114, 119), 33: (115, 119), 34: (115, 120), 35: (116, 121),
    36: (116, 121), 37: (118, 123), 38: (118, 123), 39: (118, 123), 40: (119, 124),
    41: (119, 124), 42: (120, 125), 43: (120, 125), 44: (121, 126), 45: (121, 126),
    46: (122, 127), 47: (125, 130), 48: (125, 130), 49: (126, 131), 50: (126, 131),
    51: (127, 132), 52: (127, 133), 53: (128, 133), 54: (129, 135), 55: (130, 135),
    56: (130, 136), 57: (131, 136), 58: (131, 137), 59: (132, 137), 60: (132, 138),
    61: (133, 139), 62: (136, 143), 63: (136, 143), 64: (137, 143), 65: (137, 144),
    66: (137, 144), 67: (138, 145), 68: (138, 145), 69: (139, 146),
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
        id=f"g12-ch9-example-9.{n}",
        chapter=9,
        exercise="9.examples",
        kind="textbook-example",
        key=f"9.{n}",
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
        # 9.1
        ex(1,
           [b("Estimate the value of «\\int_0^{0.5} x^2\\,dx» using the Riemann sums corresponding to 5 subintervals of equal width and applying (i) left-end rule, (ii) right-end rule, (iii) the mid-point rule.",
              "5 சம அளவு பகுதி இடைவெளிகளாகப் பிரித்து மற்றும் (i) இடது-முனை விதி (ii) வலது-முனை விதி (iii) நடு-முனை விதி ஆகியவற்றை ரீமன் கூட்டலில் பயன்படுத்தி «\\int_0^{0.5} x^2\\,dx»-ன் மதிப்பைக் கணக்கிடுக.")],
           [
               b("Partition «[0, 0.5]» into «n = 5» subintervals of width «\\Delta x = \\frac{0.5 - 0}{5} = 0.1» at «x = 0, 0.1, 0.2, 0.3, 0.4, 0.5».",
                 "«[0, 0.5]»-ஐ «\\Delta x = 0.1» அகலமுள்ள 5 சமப் பகுதி இடைவெளிகளாகப் பிரிக்க: «0, 0.1, 0.2, 0.3, 0.4, 0.5».",
                 r"\begin{aligned} \text{(i) } L_5 &= 0.1(0^2 + 0.1^2 + 0.2^2 + 0.3^2 + 0.4^2) = 0.1(0.30) = 0.03 \\ \text{(ii) } R_5 &= 0.1(0.1^2 + 0.2^2 + 0.3^2 + 0.4^2 + 0.5^2) = 0.1(0.55) = 0.055 \\ \text{(iii) } M_5 &= 0.1(0.05^2 + 0.15^2 + 0.25^2 + 0.35^2 + 0.45^2) = 0.1(0.4125) = 0.04125 \end{aligned}")
           ],
           [
               b("The exact integral is «\\frac{0.5^3}{3} = \\frac{1}{24} \\approx 0.04167»; since «x^2» is increasing on «[0, 0.5]», «L_5 < \\int_0^{0.5} x^2\\,dx < R_5» and «M_5» is closest.",
                 "துல்லிய மதிப்பு «\\frac{1}{24} \\approx 0.04167»; «L_5 < \\text{exact} < R_5» மற்றும் «M_5» மிக நெருக்கமான மதிப்பாகும்.")
           ],
           b("(i) «0.03», (ii) «0.055», (iii) «0.04125».", "(i) «0.03», (ii) «0.055», (iii) «0.04125».")),

        # 9.2
        ex(2,
           [b(r"Evaluate «\int_0^1 x\,dx», as the limit of a sum.",
              r"கூட்டலின் எல்லையாக «\int_0^1 x\,dx»-ஐ மதிப்பிடுக.")],
           [
               b("Use «\\int_0^1 f(x)\\,dx = \\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{r=1}^n f\\left(\\frac{r}{n}\\right)» with «f(x) = x».",
                 "«f(x) = x» கொண்டு «\\int_0^1 f(x)\\,dx = \\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{r=1}^n f\\left(\\frac{r}{n}\\right)»-ஐப் பயன்படுத்துக.",
                 r"\int_0^1 x\,dx = \lim_{n\to\infty}\dfrac{1}{n^2}\sum_{r=1}^n r = \lim_{n\to\infty}\dfrac{n(n+1)}{2n^2} = \lim_{n\to\infty}\dfrac{1}{2}\left(1 + \dfrac{1}{n}\right) = \dfrac{1}{2}")
           ],
           [
               b("Checked by antiderivative: «\\left[\\frac{x^2}{2}\\right]_0^1 = \\frac{1}{2}».",
                 "எதிர் வகைக்கெழு மூலம் சரிபார்ப்பு: «\\left[\\frac{x^2}{2}\\right]_0^1 = \\frac{1}{2}».")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{1}{2}")),

        # 9.3
        ex(3,
           [b(r"Evaluate «\int_0^1 x^3\,dx», as the limit of a sum.",
              r"கூட்டலின் எல்லையாக «\int_0^1 x^3\,dx»-ஐ மதிப்பிடுக.")],
           [
               b("Apply the right-endpoint Riemann sum with «f(x) = x^3» on «[0, 1]».",
                 "«[0, 1]»-இல் «f(x) = x^3»-க்கு ரீமான் கூட்டுத்தொகை எல்லையைப் பயன்படுத்துக.",
                 r"\int_0^1 x^3\,dx = \lim_{n\to\infty}\dfrac{1}{n^4}\sum_{r=1}^n r^3 = \lim_{n\to\infty}\dfrac{1}{n^4}\left[\dfrac{n(n+1)}{2}\right]^2 = \lim_{n\to\infty}\dfrac{1}{4}\left(1 + \dfrac{1}{n}\right)^2 = \dfrac{1}{4}")
           ],
           [
               b("Checked by antiderivative: «\\left[\\frac{x^4}{4}\\right]_0^1 = \\frac{1}{4}».",
                 "எதிர் வகைக்கெழு மூலம் சரிபார்ப்பு: «\\left[\\frac{x^4}{4}\\right]_0^1 = \\frac{1}{4}».")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{1}{4}")),

        # 9.4
        ex(4,
           [b(r"Evaluate «\int_1^4 (2x^2 + 3)\,dx», as the limit of a sum.",
              r"கூட்டலின் எல்லையாக «\int_1^4 (2x^2 + 3)\,dx»-ஐ மதிப்பிடுக.")],
           [
               b("With «a = 1, b = 4, b - a = 3», evaluate «f\\left(1 + \\frac{3r}{n}\\right) = 2\\left(1 + \\frac{3r}{n}\\right)^2 + 3 = 5 + \\frac{12r}{n} + \\frac{18r^2}{n^2}».",
                 "«a = 1, b = 4» எனில் «f\\left(1 + \\frac{3r}{n}\\right) = 5 + \\frac{12r}{n} + \\frac{18r^2}{n^2}».",
                 r"\begin{aligned} \int_1^4 (2x^2+3)\,dx &= \lim_{n\to\infty}\dfrac{3}{n}\sum_{r=1}^n \left(5 + \dfrac{12r}{n} + \dfrac{18r^2}{n^2}\right) \\ &= \lim_{n\to\infty}\left[15 + 18\left(1 + \dfrac{1}{n}\right) + 9\left(1 + \dfrac{1}{n}\right)\left(2 + \dfrac{1}{n}\right)\right] = 15 + 18 + 18 = 51 \end{aligned}")
           ],
           [
               b("Checked: «\\left[\\frac{2x^3}{3} + 3x\\right]_1^4 = \\left(\\frac{128}{3}+12\\right) - \\left(\\frac{2}{3}+3\\right) = 42 + 9 = 51».",
                 "சரிபார்ப்பு: «\\left[\\frac{2x^3}{3} + 3x\\right]_1^4 = 51».")
           ],
           b("Value:", "மதிப்பு:", r"51")),

        # 9.5
        ex(5,
           [b(r"Evaluate: «\int_0^3 (3x^2 - 4x + 5)\,dx».",
              r"மதிப்பிடுக: «\int_0^3 (3x^2 - 4x + 5)\,dx».")],
           [
               b("Integrate term by term and evaluate from «0» to «3».",
                 "உறுப்புவாரியாகத் தொகையிட்டு «0» முதல் «3» வரை மதிப்பிடுக.",
                 r"\left[x^3 - 2x^2 + 5x\right]_0^3 = (27 - 18 + 15) - 0 = 24")
           ],
           [
               b("Differentiating «x^3 - 2x^2 + 5x» gives «3x^2 - 4x + 5».",
                 "«x^3 - 2x^2 + 5x»-ஐ வகையிட்டால் «3x^2 - 4x + 5» கிடைக்கிறது.")
           ],
           b("Value:", "மதிப்பு:", r"24")),

        # 9.6
        ex(6,
           [b(r"Evaluate: «\int_0^1 \dfrac{2x + 7}{5x^2 + 9}\,dx».",
              r"மதிப்பிடுக: «\int_0^1 \dfrac{2x + 7}{5x^2 + 9}\,dx».")],
           [
               b("Split the numerator into «2x» and «7».",
                 "தொகுதியை «2x» மற்றும் «7» எனப் பிரிக்க.",
                 r"\int_0^1 \dfrac{2x}{5x^2+9}\,dx + 7\int_0^1 \dfrac{dx}{5\left(x^2 + \frac{9}{5}\right)} = \dfrac{1}{5}\left[\log(5x^2+9)\right]_0^1 + \dfrac{7}{5}\cdot\dfrac{\sqrt{5}}{3}\left[\tan^{-1}\left(\dfrac{\sqrt{5}x}{3}\right)\right]_0^1"),
               b("Evaluate at «x = 1» and «x = 0».",
                 "«x = 1» மற்றும் «x = 0» எல்லைகளில் மதிப்பிடுக.",
                 r"\dfrac{1}{5}\log\left(\dfrac{14}{9}\right) + \dfrac{7}{3\sqrt{5}}\tan^{-1}\left(\dfrac{\sqrt{5}}{3}\right)")
           ],
           [
               b("Note «\\frac{d}{dx}(5x^2+9) = 10x», which gives the «\\frac{1}{5}» factor in front of «\\log(5x^2+9)».",
                 "«(5x^2+9)»-இன் வகைக்கெழு «10x» என்பதால் «\\frac{1}{5}\\log(5x^2+9)» கிடைக்கிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{1}{5}\log\left(\dfrac{14}{9}\right) + \dfrac{7}{3\sqrt{5}}\tan^{-1}\left(\dfrac{\sqrt{5}}{3}\right)")),

        # 9.7
        ex(7,
           [b(r"Evaluate: «\int_0^1 [2x]\,dx» where «[\cdot]» is the greatest integer function.",
              r"மதிப்பிடுக: «\int_0^1 [2x]\,dx», «[\cdot]» என்பது மீப்பெரு முழுக்கள் சார்பு.")],
           [
               b("Split «[0, 1]» at «x = \\frac{1}{2}»: «[2x] = 0» for «0 \\le x < \\frac{1}{2}» and «[2x] = 1» for «\\frac{1}{2} \\le x < 1».",
                 "«[0, 1]»-ஐ «x = \\frac{1}{2}»-இல் பிரிக்க: «0 \\le x < \\frac{1}{2}»-க்கு «[2x] = 0», «\\frac{1}{2} \\le x < 1»-க்கு «[2x] = 1».",
                 r"\int_0^1 [2x]\,dx = \int_0^{1/2} 0\,dx + \int_{1/2}^1 1\,dx = 0 + \left(1 - \dfrac{1}{2}\right) = \dfrac{1}{2}")
           ],
           [
               b("At «x = 1», «[2x] = 2» is a single-point jump, which does not change the Riemann integral.",
                 "«x = 1» என்ற ஒரு புள்ளியில் மதிப்பு மாறினாலும் வரையறுத்த தொகையீடு மாறாது.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{1}{2}")),

        # 9.8
        ex(8,
           [b(r"Evaluate: «\int_0^{\pi/3} \dfrac{\sec x\tan x}{1 + \sec^2 x}\,dx».",
              r"மதிப்பிடுக: «\int_0^{\pi/3} \dfrac{\sec x\tan x}{1 + \sec^2 x}\,dx».")],
           [
               b("Put «u = \\sec x», so «du = \\sec x\\tan x\\,dx»; when «x = 0, u = 1» and when «x = \\frac{\\pi}{3}, u = 2».",
                 "«u = \\sec x» எனப் பிரதியிட «du = \\sec x\\tan x\\,dx»; எல்லைகள் «1» முதல் «2» வரை.",
                 r"\int_1^2 \dfrac{du}{1 + u^2} = \left[\tan^{-1} u\right]_1^2 = \tan^{-1}(2) - \dfrac{\pi}{4}")
           ],
           [
               b("Both «\\sec x» and «\\tan x» are continuous on «[0, \\pi/3]».",
                 "«[0, \\pi/3]» இடைவெளியில் «\\sec x» மற்றும் «\\tan x» தொடர்ச்சியானவை.")
           ],
           b("Value:", "மதிப்பு:", r"\tan^{-1}(2) - \dfrac{\pi}{4}")),

        # 9.9
        ex(9,
           [b(r"Evaluate: «\int_0^9 \dfrac{1}{x + \sqrt{x}}\,dx».",
              r"மதிப்பிடுக: «\int_0^9 \dfrac{1}{x + \sqrt{x}}\,dx».")],
           [
               b("Substitute «\\sqrt{x} = u» («x = u^2, dx = 2u\\,du»), with limits «u = 0» to «u = 3».",
                 "«\\sqrt{x} = u» («x = u^2, dx = 2u\\,du») எனப் பிரதியிட எல்லைகள் «0» முதல் «3».",
                 r"\int_0^3 \dfrac{2u}{u^2 + u}\,du = 2\int_0^3 \dfrac{du}{u + 1} = 2\left[\log(1 + u)\right]_0^3 = 2\log 4 = \log 16")
           ],
           [
               b("Even though «\\frac{1}{x+\\sqrt{x}} \\to \\infty» as «x \\to 0^+», the substitution removes the singularity completely.",
                 "«x \\to 0^+» எனும்போது பகுதி பூச்சியமானாலும் «u = \\sqrt{x}» பிரதியிடல் மூலம் தொகையீடு ஒருங்குகிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\log 16")),

        # 9.10
        ex(10,
           [b(r"Evaluate: «\int_1^2 \dfrac{x}{(x+1)(x+2)}\,dx».",
              r"மதிப்பிடுக: «\int_1^2 \dfrac{x}{(x+1)(x+2)}\,dx».")],
           [
               b("Use partial fractions «\\dfrac{x}{(x+1)(x+2)} = \\dfrac{-1}{x+1} + \\dfrac{2}{x+2}» and integrate.",
                 "பகுதி பின்னங்களாக்கித் தொகையிடுக: «\\dfrac{x}{(x+1)(x+2)} = \\dfrac{-1}{x+1} + \\dfrac{2}{x+2}».",
                 r"\left[-\log(x+1) + 2\log(x+2)\right]_1^2 = \left[\log\dfrac{(x+2)^2}{x+1}\right]_1^2 = \log\dfrac{16}{3} - \log\dfrac{9}{2} = \log\dfrac{32}{27}")
           ],
           [
               b("Check partial fractions: «-(x+2) + 2(x+1) = x».",
                 "பகுதி பின்னச் சரிபார்ப்பு: «-(x+2) + 2(x+1) = x».")
           ],
           b("Value:", "மதிப்பு:", r"\log\left(\dfrac{32}{27}\right)")),

        # 9.11
        ex(11,
           [b(r"Evaluate: «\int_0^{\pi/2} \dfrac{\cos\theta}{(1 + \sin\theta)(2 + \sin\theta)}\,d\theta».",
              r"மதிப்பிடுக: «\int_0^{\pi/2} \dfrac{\cos\theta}{(1 + \sin\theta)(2 + \sin\theta)}\,d\theta».")],
           [
               b("Put «u = 1 + \\sin\\theta» («du = \\cos\\theta\\,d\\theta»), so «u» runs from «1» to «2».",
                 "«u = 1 + \\sin\\theta» எனப் பிரதியிட எல்லைகள் «1» முதல் «2».",
                 r"\int_1^2 \dfrac{du}{u(1+u)} = \int_1^2 \left(\dfrac{1}{u} - \dfrac{1}{1+u}\right)du = \left[\log\dfrac{u}{1+u}\right]_1^2 = \log\dfrac{2}{3} - \log\dfrac{1}{2} = \log\dfrac{4}{3}")
           ],
           [
               b("Equivalently «2\\log 2 - \\log 3 = \\log\\frac{4}{3}».",
                 "«2\\log 2 - \\log 3 = \\log\\frac{4}{3}» ஆகும்.")
           ],
           b("Value:", "மதிப்பு:", r"\log\left(\dfrac{4}{3}\right)")),

        # 9.12
        ex(12,
           [b(r"Evaluate: «\int_0^{\frac{1}{\sqrt{2}}}\dfrac{\sin^{-1}x}{(1-x^2)^{3/2}}\,dx».",
              r"மதிப்பிடுக: «\int_0^{\frac{1}{\sqrt{2}}}\dfrac{\sin^{-1}x}{(1-x^2)^{3/2}}\,dx».")],
           [
               b(r"Put «x=\sin u». The new limits are «0» and «\pi/4». On this interval «\cos u>0».",
                 r"«x=\sin u» என்க. புதிய எல்லைகள் «0» மற்றும் «\pi/4». இந்த இடைவெளியில் «\cos u>0».",
                 r"dx=\cos u\,du,\qquad (1-x^2)^{3/2}=\cos^3 u",
                 r"I=\int_0^{\pi/4}u\sec^2 u\,du"),
               b(r"Integrate by parts. Differentiate «u» and integrate «\sec^2 u» to get «\tan u».",
                 r"பகுதித் தொகையிடலில் «u»-ஐ வகையிடுக. «\sec^2 u»-ஐத் தொகையிட்டால் «\tan u» கிடைக்கும்.",
                 r"I=\left[u\tan u+\log(\cos u)\right]_0^{\pi/4}",
                 r"I=\dfrac{\pi}{4}+\log\dfrac{1}{\sqrt{2}}")
           ],
           [b(r"The logarithm has a plus sign because «\int\tan u\,du=-\log(\cos u)» on this interval. Both terms at the lower limit vanish.",
              r"இங்கு «\int\tan u\,du=-\log(\cos u)» என்பதால் மடக்கை உறுப்புக்கு மிகைக் குறி வருகிறது. கீழ் எல்லையில் இரு உறுப்புகளின் மதிப்பும் பூச்சியம்.")],
           b("Value", "மதிப்பு", r"\dfrac{\pi}{4}-\dfrac{1}{2}\log 2")),

        # 9.13
        ex(13,
           [b(r"Evaluate: «\int_0^{\pi/2} \left(\sqrt{\tan x} + \sqrt{\cot x}\right)dx».",
              r"மதிப்பிடுக: «\int_0^{\pi/2} \left(\sqrt{\tan x} + \sqrt{\cot x}\right)dx».")],
           [
               b("Combine «\\sqrt{\\tan x} + \\sqrt{\\cot x} = \\dfrac{\\sin x + \\cos x}{\\sqrt{\\sin x\\cos x}} = \\sqrt{2}\\dfrac{\\sin x + \\cos x}{\\sqrt{1 - (\\sin x - \\cos x)^2}}».",
                 "«\\sqrt{\\tan x} + \\sqrt{\\cot x} = \\sqrt{2}\\dfrac{\\sin x + \\cos x}{\\sqrt{1 - (\\sin x - \\cos x)^2}}» என மாற்றுக.",
                 r"u = \sin x - \cos x \implies du = (\cos x + \sin x)\,dx,\quad u: -1 \to 1"),
               b("Integrate from «-1» to «1».",
                 "«-1» முதல் «1» வரை தொகையிடுக.",
                 r"I = \sqrt{2}\int_{-1}^{1}\dfrac{du}{\sqrt{1 - u^2}} = \sqrt{2}\left[\sin^{-1} u\right]_{-1}^{1} = \sqrt{2}\left(\dfrac{\pi}{2} - \left(-\dfrac{\pi}{2}\right)\right) = \pi\sqrt{2}")
           ],
           [
               b("Using «2\\sin x\\cos x = 1 - (\\sin x - \\cos x)^2» converts the radical into a standard «\\sin^{-1} u» integral.",
                 "«2\\sin x\\cos x = 1 - (\\sin x - \\cos x)^2» என்ற முற்றொருமை மூலம் «\\sin^{-1} u» வடிவிற்கு வருகிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\pi\sqrt{2}")),

        # 9.14
        ex(14,
           [b(r"Evaluate: «\int_0^{1.5} [x^2]\,dx», where «[x]» is the greatest integer function.",
              r"மதிப்பிடுக: «\int_0^{1.5} [x^2]\,dx», இங்கு «[x]» என்பது மீப்பெரு முழுக்கள் சார்பு.")],
           [
               b("Split «[0, 1.5]» where «x^2» crosses integers «1» and «2», i.e., at «x = 1» and «x = \\sqrt{2} \\approx 1.414».",
                 "«x^2» முழு எண்கள் «1, 2»-ஐக் கடக்கும் புள்ளிகள் «x = 1, \\sqrt{2}»-இல் இடைவெளியைப் பிரிக்க.",
                 r"\int_0^{1.5} [x^2]\,dx = \int_0^1 0\,dx + \int_1^{\sqrt{2}} 1\,dx + \int_{\sqrt{2}}^{1.5} 2\,dx = (\sqrt{2} - 1) + 2(1.5 - \sqrt{2}) = 2 - \sqrt{2}")
           ],
           [
               b("Since «1.5^2 = 2.25 < 3», «[x^2]» never reaches «3» on «[0, 1.5]».",
                 "«1.5^2 = 2.25 < 3» என்பதால் «[x^2]» மதிப்பு «2»-க்கு மேல் செல்லாது.")
           ],
           b("Value:", "மதிப்பு:", r"2 - \sqrt{2}"),
           figure=fig("ex9-14-floor.svg", "Step function graph of [x^2] on [0, 1.5].", "[0, 1.5]-இல் [x^2] படிநிலை வரைபடம்.",
                      "Piecewise constant graph of «[x^2]» on «[0, 1.5]».", "«[0, 1.5]»-இல் «[x^2]»-இன் வரைபடம்.")),

        # 9.15
        ex(15,
           [b(r"Evaluate: «\int_{-4}^4 |x + 3|\,dx».",
              r"மதிப்பிடுக: «\int_{-4}^4 |x + 3|\,dx».")],
           [
               b("Split at «x = -3» where «x + 3 = 0».",
                 "«x + 3 = 0» ஆகும் «x = -3»-இல் தொகையீட்டைப் பிரிக்க.",
                 r"\int_{-4}^{-3} (-x - 3)\,dx + \int_{-3}^{4} (x + 3)\,dx = \left[-\dfrac{x^2}{2} - 3x\right]_{-4}^{-3} + \left[\dfrac{x^2}{2} + 3x\right]_{-3}^{4} = \dfrac{1}{2} + \dfrac{49}{2} = 25")
           ],
           [
               b("Geometrically, the area of two right triangles of legs «1» and «7» is «\\frac{1}{2}(1^2 + 7^2) = 25».",
                 "வடிவியல் முறையில் இரு செங்கோண முக்கோணங்களின் பரப்பு «\\frac{1}{2}(1^2 + 7^2) = 25».")
           ],
           b("Value:", "மதிப்பு:", r"25"),
           figure=fig("ex9-15-abs.svg", "Graph of y = |x+3| on [-4, 4] showing two triangles meeting at (-3, 0).",
                      "[-4, 4]-இல் (-3, 0)-இல் சந்திக்கும் y = |x+3| வரைபடம்.",
                      "Region under «y = |x + 3|» on «[-4, 4]».", "«[-4, 4]»-இல் «y = |x + 3|» கீழ் உள்ள பரப்பு.")),

        # 9.16
        ex(16,
           [b(r"Show that «\int_0^{\pi/2} \dfrac{dx}{4 + 5\sin x} = \dfrac{1}{3}\log_e 2».",
              r"«\int_0^{\pi/2} \dfrac{dx}{4 + 5\sin x} = \dfrac{1}{3}\log_e 2» எனக்காட்டுக.")],
           [
               b("Substitute «u = \\tan\\frac{x}{2}», so «\\sin x = \\frac{2u}{1+u^2}» and «dx = \\frac{2\\,du}{1+u^2}» with «u: 0 \\to 1».",
                 "«u = \\tan\\frac{x}{2}» எனப் பிரதியிட «u» எல்லைகள் «0» முதல் «1».",
                 r"\int_0^1 \dfrac{2\,du}{4(1+u^2) + 10u} = \int_0^1 \dfrac{du}{2u^2 + 5u + 2} = \dfrac{1}{2}\int_0^1 \dfrac{du}{\left(u + \frac{5}{4}\right)^2 - \left(\frac{3}{4}\right)^2}"),
               b("Evaluate using «\\int \\frac{du}{u^2 - a^2} = \\frac{1}{2a}\\log\\left|\\frac{u-a}{u+a}\\right|».",
                 "«\\int \\frac{du}{u^2 - a^2} = \\frac{1}{2a}\\log\\left|\\frac{u-a}{u+a}\\right|» சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\dfrac{1}{2}\cdot\dfrac{1}{2(3/4)}\left[\log\dfrac{u + 1/2}{u + 2}\right]_0^1 = \dfrac{1}{3}\left(\log\dfrac{1}{2} - \log\dfrac{1}{4}\right) = \dfrac{1}{3}\log 2")
           ],
           [
               b("Factor the denominator and split the fraction. The numerators satisfy «2(u+2)-(2u+1)=3».",
                 "பகுதியைக் காரணிப்படுத்திப் பகுதி பின்னங்களாகப் பிரிக்க. தொகுதிகளைச் சேர்த்தால் «2(u+2)-(2u+1)=3».",
                 r"\frac{1}{(2u+1)(u+2)}=\frac{2}{3(2u+1)}-\frac{1}{3(u+2)}")
           ],
           b("Proved: «\\dfrac{1}{3}\\log_e 2».", "நிரூபிக்கப்பட்டது: «\\dfrac{1}{3}\\log_e 2».")),

        # 9.17
        ex(17,
           [b("Prove that «\\int_0^{\\pi/4} \\dfrac{\\sin 2x}{\\sin^4 x + \\cos^4 x}\\,dx = \\dfrac{\\pi}{4}».",
              "«\\int_0^{\\pi/4} \\dfrac{\\sin 2x}{\\sin^4 x + \\cos^4 x}\\,dx = \\dfrac{\\pi}{4}» என நிறுவுக.")],
           [
               b("Rewrite «\\sin^4 x + \\cos^4 x = 1 - \\frac{1}{2}\\sin^2 2x = \\frac{1 + \\cos^2 2x}{2}».",
                 "«\\sin^4 x + \\cos^4 x = \\frac{1 + \\cos^2 2x}{2}» என எழுதுக.",
                 r"I = \int_0^{\pi/4} \dfrac{2\sin 2x}{1 + \cos^2 2x}\,dx"),
               b("Put «u = \\cos 2x» («du = -2\\sin 2x\\,dx», «u: 1 \\to 0»).",
                 "«u = \\cos 2x» எனப் பிரதியிட எல்லைகள் «1» முதல் «0».",
                 r"I = \int_0^1 \dfrac{du}{1 + u^2} = \left[\tan^{-1} u\right]_0^1 = \dfrac{\pi}{4}")
           ],
           [
               b("Using «\\sin^4 x + \\cos^4 x = (\\sin^2 x + \\cos^2 x)^2 - 2\\sin^2 x\\cos^2 x» avoids tangent substitution.",
                 "«\\sin^4 x + \\cos^4 x = 1 - 2\\sin^2 x\\cos^2 x» முற்றொருமை உடனடி «\\tan^{-1}» வடிவைத் தருகிறது.")
           ],
           b("Proved: «\\dfrac{\\pi}{4}».", "நிரூபிக்கப்பட்டது: «\\dfrac{\\pi}{4}».")),

        # 9.18
        ex(18,
           [b(r"Prove that «\int_0^{\pi/4} \dfrac{dx}{a^2\sin^2 x + b^2\cos^2 x} = \dfrac{1}{ab}\tan^{-1}\left(\dfrac{a}{b}\right)», where «a,b>0».",
              r"«\int_0^{\pi/4} \dfrac{dx}{a^2\sin^2 x + b^2\cos^2 x} = \dfrac{1}{ab}\tan^{-1}\left(\dfrac{a}{b}\right)», இங்கு «a,b>0» என நிறுவுக.")],
           [
               b("Divide numerator and denominator by «\\cos^2 x» and put «u = \\tan x» («du = \\sec^2 x\\,dx», «u: 0 \\to 1»).",
                 "தொகுதி, பகுதியை «\\cos^2 x»-ஆல் வகுத்து «u = \\tan x» எனப் பிரதியிடுக.",
                 r"\int_0^1 \dfrac{du}{a^2 u^2 + b^2} = \dfrac{1}{a^2}\int_0^1 \dfrac{du}{u^2 + (b/a)^2} = \dfrac{1}{a^2}\cdot\dfrac{a}{b}\left[\tan^{-1}\left(\dfrac{au}{b}\right)\right]_0^1 = \dfrac{1}{ab}\tan^{-1}\left(\dfrac{a}{b}\right)")
           ],
           [
               b("Since «a, b > 0», «a^2 u^2 + b^2 > 0» on «[0, 1]».",
                 "«a, b > 0» என்பதால் «a^2 u^2 + b^2 > 0».")
           ],
           b("Proved: «\\dfrac{1}{ab}\\tan^{-1}\\left(\\dfrac{a}{b}\\right)».",
             "நிரூபிக்கப்பட்டது: «\\dfrac{1}{ab}\\tan^{-1}\\left(\\dfrac{a}{b}\\right)».")),

        # 9.19
        ex(19,
           [b(r"Evaluate «\int_0^{\pi/4} \dfrac{1}{\sin x + \cos x}\,dx».",
              r"மதிப்பிடுக: «\int_0^{\pi/4} \dfrac{1}{\sin x + \cos x}\,dx».")],
           [
               b("Write «\\sin x + \\cos x = \\sqrt{2}\\cos\\left(\\frac{\\pi}{4} - x\\right)» and apply «\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx».",
                 "«\\sin x + \\cos x = \\sqrt{2}\\cos\\left(\\frac{\\pi}{4} - x\\right)» என எழுதி «\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx» பண்பைப் பயன்படுத்துக.",
                 r"I = \dfrac{1}{\sqrt{2}}\int_0^{\pi/4} \sec x\,dx = \dfrac{1}{\sqrt{2}}\left[\log(\sec x + \tan x)\right]_0^{\pi/4} = \dfrac{1}{\sqrt{2}}\log(\sqrt{2} + 1)")
           ],
           [
               b("At «x = 0», «\\sec 0 + \\tan 0 = 1» and «\\log 1 = 0».",
                 "«x = 0»-இல் «\\log(1 + 0) = 0».")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{1}{\sqrt{2}}\log(\sqrt{2} + 1)")),

        # 9.20
        ex(20,
           [b("Show that «\\int_0^{\\pi} g(\\sin x)\\,dx = 2\\int_0^{\\pi/2} g(\\sin x)\\,dx», where «g(\\sin x)» is a function of «\\sin x».",
              "«\\int_0^{\\pi} g(\\sin x)\\,dx = 2\\int_0^{\\pi/2} g(\\sin x)\\,dx» என நிறுவுக. இங்கு «g(\\sin x)» என்பது «\\sin x»-ஐ கொண்ட சார்பு.")],
           [
               b("Use the property «\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx» when «f(2a - x) = f(x)», with «2a = \\pi» and «f(x) = g(\\sin x)».",
                 "«f(2a - x) = f(x)» எனில் «\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx» என்ற பண்பில் «2a = \\pi», «f(x) = g(\\sin x)» எனக் கொள்க.",
                 r"f(\pi - x) = g(\sin(\pi - x)) = g(\sin x) = f(x) \implies \int_0^{\pi} g(\sin x)\,dx = 2\int_0^{\pi/2} g(\sin x)\,dx")
           ],
           [
               b("Geometrically, «\\sin x» is symmetric about «x = \\frac{\\pi}{2}» on «[0, \\pi]».",
                 "«[0, \\pi]»-இல் «\\sin x» என்பது «x = \\frac{\\pi}{2}» கோட்டைப் பொறுத்து சமச்சீரானது.")
           ],
           b("Proved: «\\int_0^{\\pi} g(\\sin x)\\,dx = 2\\int_0^{\\pi/2} g(\\sin x)\\,dx».",
             "நிரூபிக்கப்பட்டது: «\\int_0^{\\pi} g(\\sin x)\\,dx = 2\\int_0^{\\pi/2} g(\\sin x)\\,dx».")),

        # 9.21
        ex(21,
           [b(r"Evaluate «\int_0^{\pi} \dfrac{x}{1 + \sin x}\,dx».",
              r"மதிப்பிடுக: «\int_0^{\pi} \dfrac{x}{1 + \sin x}\,dx».")],
           [
               b("Since «f(\\pi - x) = \\frac{1}{1+\\sin(\\pi-x)} = f(x)», use «\\int_0^a x f(x)\\,dx = \\frac{a}{2}\\int_0^a f(x)\\,dx» and Example 9.20.",
                 "«f(\\pi - x) = f(x)» என்பதால் «\\int_0^{\\pi} x f(x)\\,dx = \\frac{\\pi}{2}\\int_0^{\\pi} f(x)\\,dx = \\pi\\int_0^{\\pi/2} \\frac{dx}{1+\\sin x}».",
                 r"I = \pi\int_0^{\pi/2}\dfrac{dx}{1 + \sin(\pi/2 - x)} = \pi\int_0^{\pi/2}\dfrac{dx}{1 + \cos x} = \dfrac{\pi}{2}\int_0^{\pi/2}\sec^2\left(\dfrac{x}{2}\right)dx = \pi\left[\tan\dfrac{x}{2}\right]_0^{\pi/2} = \pi")
           ],
           [
               b("Replacing «\\sin x» by «\\cos x» via «\\frac{\\pi}{2} - x» turns «1 + \\sin x» into «2\\cos^2(x/2)».",
                 "«1 + \\cos x = 2\\cos^2(x/2)» என மாற்றுவதால் எளிதில் தொகையிட முடிகிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\pi")),

        # 9.22
        ex(22,
           [b("Show that «\\int_0^{2\\pi} g(\\cos x)\\,dx = 2\\int_0^{\\pi} g(\\cos x)\\,dx», where «g(\\cos x)» is a function of «\\cos x».",
              "«\\int_0^{2\\pi} g(\\cos x)\\,dx = 2\\int_0^{\\pi} g(\\cos x)\\,dx» எனக் காட்டுக. இங்கு «g(\\cos x)» என்பது «\\cos x»-ல் அமைந்த சார்பு.")],
           [
               b("Apply «\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx» when «f(2a - x) = f(x)», with «2a = 2\\pi» and «f(x) = g(\\cos x)».",
                 "«2a = 2\\pi» மற்றும் «f(x) = g(\\cos x)» எனக் கொண்டு «f(2\\pi - x) = f(x)»-ஐச் சரிபார்க்க.",
                 r"f(2\pi - x) = g(\cos(2\pi - x)) = g(\cos x) = f(x) \implies \int_0^{2\pi} g(\cos x)\,dx = 2\int_0^{\pi} g(\cos x)\,dx")
           ],
           [
               b("«\\cos x» is symmetric about «x = \\pi» on «[0, 2\\pi]».",
                 "«[0, 2\\pi]»-இல் «\\cos x» என்பது «x = \\pi»-ஐப் பொறுத்து சமச்சீரானது.")
           ],
           b("Proved: «\\int_0^{2\\pi} g(\\cos x)\\,dx = 2\\int_0^{\\pi} g(\\cos x)\\,dx».",
             "நிரூபிக்கப்பட்டது: «\\int_0^{2\\pi} g(\\cos x)\\,dx = 2\\int_0^{\\pi} g(\\cos x)\\,dx».")),

        # 9.23
        ex(23,
           [b("If «f(x) = f(a + x)», then «\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx».",
              "«f(x) = f(a + x)» எனில் «\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx».")],
           [
               b("Split «\\int_0^{2a} f(x)\\,dx = \\int_0^a f(x)\\,dx + \\int_a^{2a} f(x)\\,dx» and substitute «x = a + u» in the second integral.",
                 "தொகையீட்டை «[0, a]» மற்றும் «[a, 2a]» எனப் பிரித்து இரண்டாவது தொகையீட்டில் «x = a + u» எனப் பிரதியிடுக.",
                 r"\int_a^{2a} f(x)\,dx = \int_0^a f(a + u)\,du = \int_0^a f(u)\,du = \int_0^a f(x)\,dx \implies \int_0^{2a} f(x)\,dx = 2\int_0^a f(x)\,dx")
           ],
           [
               b("This is the periodicity property for a function of period «a».",
                 "இது «a» கால அளவு கொண்ட காலமுறைச் சார்பின் பண்பாகும்.")
           ],
           b("Proved: «\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx».",
             "நிரூபிக்கப்பட்டது: «\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx».")),

        # 9.24
        ex(24,
           [b(r"Evaluate: «\int_{-\pi/2}^{\pi/2} x\cos x\,dx».",
              r"மதிப்பிடுக: «\int_{-\pi/2}^{\pi/2} x\cos x\,dx».")],
           [
               b("Check parity of «f(x) = x\\cos x»: «f(-x) = (-x)\\cos(-x) = -x\\cos x = -f(x)», so «f» is odd.",
                 "«f(x) = x\\cos x» எனில் «f(-x) = -f(x)» என்பதால் இது ஒற்றைச் சார்பு.",
                 r"\int_{-\pi/2}^{\pi/2} x\cos x\,dx = 0")
           ],
           [
               b("For any continuous odd function on a symmetric interval «[-a, a]», the definite integral is «0».",
                 "சமச்சீர் இடைவெளி «[-a, a]»-இல் ஒற்றைச் சார்பின் வரையறுத்த தொகையீடு «0».")
           ],
           b("Value:", "மதிப்பு:", r"0")),

        # 9.25
        ex(25,
           [b("Evaluate: «\\int_{-\\log 2}^{\\log 2} e^{-|x|}\\,dx».",
              "மதிப்பிடுக: «\\int_{-\\log 2}^{\\log 2} e^{-|x|}\\,dx».")],
           [
               b("Since «f(-x) = e^{-|-x|} = e^{-|x|} = f(x)», «f» is even on «[-\\log 2, \\log 2]».",
                 "«f(-x) = f(x)» என்பதால் இது இரட்டைச் சார்பு.",
                 r"\int_{-\log 2}^{\log 2} e^{-|x|}\,dx = 2\int_0^{\log 2} e^{-x}\,dx = 2\left[-e^{-x}\right]_0^{\log 2} = 2\left(-\dfrac{1}{2} + 1\right) = 1")
           ],
           [
               b("On «[0, \\log 2]», «|x| = x», so «e^{-\\log 2} = \\frac{1}{2}».",
                 "«[0, \\log 2]»-இல் «|x| = x», மேலும் «e^{-\\log 2} = \\frac{1}{2}».")
           ],
           b("Value:", "மதிப்பு:", r"1")),

        # 9.26
        ex(26,
           [b("Evaluate: «\\int_0^a \\dfrac{f(x)}{f(x) + f(a - x)}\\,dx».",
              "மதிப்பிடுக: «\\int_0^a \\dfrac{f(x)}{f(x) + f(a - x)}\\,dx».")],
           [
               b("Let «I = \\int_0^a \\frac{f(x)}{f(x)+f(a-x)}\\,dx» and apply «x \\mapsto a - x».",
                 "«I = \\int_0^a \\frac{f(x)}{f(x)+f(a-x)}\\,dx» எனக் கொண்டு «x \\mapsto a - x» பண்பைப் பயன்படுத்துக.",
                 r"\begin{aligned} I &= \int_0^a \dfrac{f(a-x)}{f(a-x) + f(x)}\,dx \\ 2I &= \int_0^a \dfrac{f(x) + f(a-x)}{f(x) + f(a-x)}\,dx = \int_0^a dx = a \implies I = \dfrac{a}{2} \end{aligned}")
           ],
           [
               b("Assuming «f(x) + f(a - x) \\neq 0» on «[0, a]», this symmetry identity immediately yields half the interval length.",
                 "«f(x) + f(a - x) \\neq 0» எனும்போது விடை இடைவெளி நீளத்தின் பாதியாகும்.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{a}{2}")),

        # 9.27
        ex(27,
           [b("Prove that «\\int_0^{\\pi/4} \\log(1 + \\tan x)\\,dx = \\dfrac{\\pi}{8}\\log 2».",
              "«\\int_0^{\\pi/4} \\log(1 + \\tan x)\\,dx = \\dfrac{\\pi}{8}\\log 2».")],
           [
               b("Apply «\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx» with «a = \\frac{\\pi}{4}».",
                 "«a = \\frac{\\pi}{4}» கொண்டு «\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx» பண்பைப் பயன்படுத்துக.",
                 r"\begin{aligned} I &= \int_0^{\pi/4} \log\left(1 + \tan\left(\dfrac{\pi}{4} - x\right)\right)dx = \int_0^{\pi/4} \log\left(\dfrac{2}{1 + \tan x}\right)dx \\ &= \dfrac{\pi}{4}\log 2 - I \implies 2I = \dfrac{\pi}{4}\log 2 \implies I = \dfrac{\pi}{8}\log 2 \end{aligned}")
           ],
           [
               b("Because «\\tan\\left(\\frac{\\pi}{4} - x\\right) = \\frac{1 - \\tan x}{1 + \\tan x}», adding 1 gives «\\frac{2}{1 + \\tan x}».",
                 "«1 + \\frac{1-\\tan x}{1+\\tan x} = \\frac{2}{1+\\tan x}» என்பது இத்தொகையீட்டை எளிதாக்குகிறது.")
           ],
           b("Proved: «\\dfrac{\\pi}{8}\\log 2».", "நிரூபிக்கப்பட்டது: «\\dfrac{\\pi}{8}\\log 2».")),

        # 9.28
        ex(28,
           [b("Show that «\\int_0^1 \\left(\\tan^{-1} x + \\tan^{-1}(1 - x)\\right)dx = \\dfrac{\\pi}{2} - \\log_e 2».",
              "«\\int_0^1 \\left(\\tan^{-1} x + \\tan^{-1}(1 - x)\\right)dx = \\dfrac{\\pi}{2} - \\log_e 2» எனக்காட்டுக.")],
           [
               b("Use «\\int_0^1 \\tan^{-1}(1 - x)\\,dx = \\int_0^1 \\tan^{-1} x\\,dx» so «I = 2\\int_0^1 \\tan^{-1} x\\,dx».",
                 "«\\int_0^1 \\tan^{-1}(1 - x)\\,dx = \\int_0^1 \\tan^{-1} x\\,dx» என்பதால் «I = 2\\int_0^1 \\tan^{-1} x\\,dx».",
                 r"I = 2\left[x\tan^{-1} x - \dfrac{1}{2}\log(1 + x^2)\right]_0^1 = 2\left(\dfrac{\pi}{4} - \dfrac{1}{2}\log 2\right) = \dfrac{\pi}{2} - \log 2")
           ],
           [
               b("Integration by parts with «u = \\tan^{-1} x, dv = dx» gives «x\\tan^{-1} x - \\int \\frac{x}{1+x^2}\\,dx».",
                 "«u = \\tan^{-1} x, dv = dx» எனப் பகுதித் தொகையிடல் செய்யப்பட்டது.")
           ],
           b("Proved: «\\dfrac{\\pi}{2} - \\log_e 2».", "நிரூபிக்கப்பட்டது: «\\dfrac{\\pi}{2} - \\log_e 2».")),

        # 9.29
        ex(29,
           [b(r"Evaluate «\int_2^3 \dfrac{\sqrt{x}}{\sqrt{5 - x} + \sqrt{x}}\,dx».",
              r"மதிப்பிடுக: «\int_2^3 \dfrac{\sqrt{x}}{\sqrt{5 - x} + \sqrt{x}}\,dx».")],
           [
               b("Apply «\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx» with «a + b = 5».",
                 "«a + b = 5» கொண்டு «\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx» பண்பைப் பயன்படுத்துக.",
                 r"\begin{aligned} I &= \int_2^3 \dfrac{\sqrt{5 - x}}{\sqrt{x} + \sqrt{5 - x}}\,dx \\ 2I &= \int_2^3 \dfrac{\sqrt{x} + \sqrt{5 - x}}{\sqrt{x} + \sqrt{5 - x}}\,dx = \int_2^3 dx = 1 \implies I = \dfrac{1}{2} \end{aligned}")
           ],
           [
               b("This is an immediate application of King’s property «x \\mapsto a + b - x».",
                 "«x \\mapsto a + b - x» பண்பால் தொகுதியும் பகுதியும் சமமாகி «1» ஆகிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{1}{2}")),

        # 9.30
        ex(30,
           [b("Evaluate «\\int_{-\\pi}^{\\pi} \\dfrac{\\cos^2 x}{1 + a^x}\\,dx».",
              "மதிப்பிடுக: «\\int_{-\\pi}^{\\pi} \\dfrac{\\cos^2 x}{1 + a^x}\\,dx».")],
           [
               b("For a real exponential assume «a>0». Apply «x \\mapsto -x» («a + b = 0») and add to the original integral.",
                 "மெய்யெண் அடுக்குச் சார்புக்கு «a>0» எனக் கொள்க. «x \\mapsto -x» பண்பைப் பயன்படுத்தி மூலத் தொகையீட்டுடன் கூட்டுக.",
                 r"\begin{aligned} I &= \int_{-\pi}^{\pi} \dfrac{\cos^2 x}{1 + a^{-x}}\,dx = \int_{-\pi}^{\pi} \dfrac{a^x \cos^2 x}{a^x + 1}\,dx \\ 2I &= \int_{-\pi}^{\pi} \cos^2 x\,dx = 2\int_0^{\pi} \cos^2 x\,dx = 2\int_0^{\pi} \dfrac{1 + \cos 2x}{2}\,dx = \pi \implies I = \dfrac{\pi}{2} \end{aligned}")
           ],
           [
               b("Note «\\frac{1}{1+a^x} + \\frac{a^x}{1+a^x} = 1» eliminates «a^x» completely, leaving an even integrand «\\cos^2 x».",
                 "«\\frac{1}{1+a^x} + \\frac{a^x}{1+a^x} = 1» என்பதால் «a^x» நீங்கிவிடுகிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{\pi}{2}")),

        # 9.31
        ex(31,
           [b("Evaluate «\\int_0^{\\pi} x^2 \\cos nx\\,dx», where «n» is a positive integer.",
              "மதிப்பிடுக: «\\int_0^{\\pi} x^2 \\cos nx\\,dx», «n» என்பது ஓர் மிகை முழுக்கள் ஆகும்.")],
           [
               b("Apply Bernoulli’s formula with «u = x^2» and «v = \\cos nx».",
                 "«u = x^2», «v = \\cos nx» எனக் கொண்டு பெர்னோலி சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\left[x^2\left(\dfrac{\sin nx}{n}\right) - 2x\left(-\dfrac{\cos nx}{n^2}\right) + 2\left(-\dfrac{\sin nx}{n^3}\right)\right]_0^{\pi} = \dfrac{2\pi\cos n\pi}{n^2} = \dfrac{2\pi(-1)^n}{n^2}")
           ],
           [
               b("Since «n \\in \\mathbb{Z}^+», «\\sin n\\pi = 0» and «\\cos n\\pi = (-1)^n».",
                 "«n \\in \\mathbb{Z}^+» என்பதால் «\\sin n\\pi = 0» மற்றும் «\\cos n\\pi = (-1)^n».")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{2\pi(-1)^n}{n^2}")),

        # 9.32
        ex(32,
           [b(r"Evaluate: «\int_0^1 e^{-2x}(1 + x - 2x^3)\,dx».",
              r"மதிப்பிடுக: «\int_0^1 e^{-2x}(1 + x - 2x^3)\,dx».")],
           [
               b("Apply Bernoulli’s formula with «u = 1 + x - 2x^3» and «v = e^{-2x}».",
                 "«u = 1 + x - 2x^3», «v = e^{-2x}» எனக் கொண்டு பெர்னோலி சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\left[(1+x-2x^3)\left(\dfrac{e^{-2x}}{-2}\right) - (1-6x^2)\left(\dfrac{e^{-2x}}{4}\right) + (-12x)\left(\dfrac{e^{-2x}}{-8}\right) - (-12)\left(\dfrac{e^{-2x}}{16}\right)\right]_0^1"),
               b("Simplify and evaluate at «1» and «0».",
                 "சுருக்கி «1» மற்றும் «0» எல்லைகளில் மதிப்பிடுக.",
                 r"\left[\dfrac{e^{-2x}}{16}(16x^3 + 24x^2 + 16x)\right]_0^1 = \dfrac{56 e^{-2}}{16} = \dfrac{7}{2e^2}")
           ],
           [
               b("Checked: all constant terms in the bracket cancel («-\\frac{1}{2} - \\frac{1}{4} + \\frac{3}{4} = 0»), so the antiderivative vanishes at «x = 0».",
                 "«x = 0»-இல் மாறிலி உறுப்புகள் நீங்கி மதிப்பு பூச்சியமாகிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{7}{2e^2}")),

        # 9.33
        ex(33,
           [b(r"Evaluate: «\int_0^{2\pi} x^2 \sin nx\,dx», where «n» is a positive integer.",
              r"மதிப்பிடுக: «\int_0^{2\pi} x^2 \sin nx\,dx», «n» என்பது ஓர் மிகை முழுக்கள் ஆகும்.")],
           [
               b("Apply Bernoulli’s formula with «u = x^2» and «v = \\sin nx».",
                 "«u = x^2», «v = \\sin nx» எனக் கொண்டு பெர்னோலி சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\left[x^2\left(-\dfrac{\cos nx}{n}\right) - 2x\left(-\dfrac{\sin nx}{n^2}\right) + 2\left(\dfrac{\cos nx}{n^3}\right)\right]_0^{2\pi} = \left(-\dfrac{4\pi^2}{n} + \dfrac{2}{n^3}\right) - \dfrac{2}{n^3} = -\dfrac{4\pi^2}{n}")
           ],
           [
               b("Since «\\cos 2n\\pi = 1» and «\\sin 2n\\pi = 0», the «\\frac{2}{n^3}» terms cancel at the two endpoints.",
                 "«\\cos 2n\\pi = 1» மற்றும் «\\sin 2n\\pi = 0» என்பதால் «\\frac{2}{n^3}» உறுப்புகள் நீங்குகின்றன.")
           ],
           b("Value:", "மதிப்பு:", r"-\dfrac{4\pi^2}{n}")),

        # 9.34
        ex(34,
           [b(r"Evaluate: «\int_{-1}^1 e^{-\lambda x}(1 - x^2)\,dx».",
              r"மதிப்பிடுக: «\int_{-1}^1 e^{-\lambda x}(1 - x^2)\,dx».")],
           [
               b("For «\\lambda \\neq 0», apply Bernoulli’s formula with «u = 1 - x^2» and «v = e^{-\\lambda x}».",
                 "«\\lambda \\neq 0» எனில் «u = 1 - x^2», «v = e^{-\\lambda x}» கொண்டு பெர்னோலி சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\begin{aligned} \left[(1-x^2)\left(\dfrac{e^{-\lambda x}}{-\lambda}\right) - (-2x)\left(\dfrac{e^{-\lambda x}}{\lambda^2}\right) + (-2)\left(\dfrac{e^{-\lambda x}}{-\lambda^3}\right)\right]_{-1}^1 &= \left(\dfrac{2e^{-\lambda}}{\lambda^2} + \dfrac{2e^{-\lambda}}{\lambda^3}\right) - \left(-\dfrac{2e^{\lambda}}{\lambda^2} + \dfrac{2e^{\lambda}}{\lambda^3}\right) \\ &= \dfrac{2}{\lambda^2}\left(e^{\lambda} + e^{-\lambda}\right) - \dfrac{2}{\lambda^3}\left(e^{\lambda} - e^{-\lambda}\right) \end{aligned}")
           ],
           [
               b("If «\\lambda = 0», the integral reduces directly to «\\int_{-1}^1 (1 - x^2)\\,dx = \\frac{4}{3}», which matches the limit as «\\lambda \\to 0».",
                 "«\\lambda = 0» எனில் மதிப்பு «\\int_{-1}^1 (1 - x^2)\\,dx = \\frac{4}{3}» ஆகும்.")
           ],
           b(r"For «\lambda=0» the value is «4/3». For «\lambda\ne0» the value is", r"«\lambda=0» எனில் மதிப்பு «4/3». «\lambda\ne0» எனில் மதிப்பு", r"\dfrac{2}{\lambda^2}\left(e^{\lambda} + e^{-\lambda}\right) - \dfrac{2}{\lambda^3}\left(e^{\lambda} - e^{-\lambda}\right)")),

        # 9.35
        ex(35,
           [b("Evaluate: «\\int_b^{\\infty} \\dfrac{1}{a^2 + x^2}\\,dx», «a > 0, b \\in \\mathbb{R}».",
              "மதிப்பிடுக: «\\int_b^{\\infty} \\dfrac{1}{a^2 + x^2}\\,dx», «a > 0, b \\in \\mathbb{R}».")],
           [
               b("Write the improper integral as a limit and evaluate.",
                 "முறையற்ற தொகையீட்டை எல்லையாக எழுதி மதிப்பிடுக.",
                 r"\lim_{t\to\infty}\int_b^t \dfrac{dx}{a^2 + x^2} = \lim_{t\to\infty}\dfrac{1}{a}\left[\tan^{-1}\dfrac{x}{a}\right]_b^t = \dfrac{1}{a}\left(\dfrac{\pi}{2} - \tan^{-1}\dfrac{b}{a}\right)")
           ],
           [
               b("Since «\\frac{\\pi}{2} - \\tan^{-1}\\frac{b}{a} = \\cot^{-1}\\frac{b}{a}», the integral converges for every «b \\in \\mathbb{R}» and «a > 0».",
                 "«a > 0» மற்றும் அனைத்து «b \\in \\mathbb{R}»-க்கும் இம்முறையற்ற தொகையீடு ஒருங்குகிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{1}{a}\left[\dfrac{\pi}{2} - \tan^{-1}\left(\dfrac{b}{a}\right)\right]")),

        # 9.36
        ex(36,
           [b(r"Evaluate «\int_0^{\pi/2} \dfrac{dx}{4\sin^2 x + 5\cos^2 x}».",
              r"மதிப்பிடுக: «\int_0^{\pi/2} \dfrac{dx}{4\sin^2 x + 5\cos^2 x}».")],
           [
               b("Divide numerator and denominator by «\\cos^2 x» and substitute «u = \\tan x» («u: 0 \\to \\infty»).",
                 "தொகுதி, பகுதியை «\\cos^2 x»-ஆல் வகுத்து «u = \\tan x» («u: 0 \\to \\infty») எனப் பிரதியிடுக.",
                 r"\int_0^{\infty}\dfrac{du}{4u^2 + 5} = \dfrac{1}{4}\int_0^{\infty}\dfrac{du}{u^2 + (\sqrt{5}/2)^2} = \dfrac{1}{4}\cdot\dfrac{2}{\sqrt{5}}\left[\tan^{-1}\left(\dfrac{2u}{\sqrt{5}}\right)\right]_0^{\infty} = \dfrac{1}{2\sqrt{5}}\cdot\dfrac{\pi}{2} = \dfrac{\pi}{4\sqrt{5}}")
           ],
           [
               b("The substitution converts the upper limit «x \\to \\frac{\\pi}{2}^-» into a convergent improper integral on «[0, \\infty)».",
                 "«u = \\tan x» பிரதியிடல் மூலம் இது ஒருங்கும் முறையற்ற தொகையீடாக மாறுகிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{\pi}{4\sqrt{5}}")),

        # 9.37
        ex(37,
           [b(r"Evaluate «\int_0^{\pi/2} (\sin^2 x + \cos^4 x)\,dx».",
              r"மதிப்பிடுக: «\int_0^{\pi/2} (\sin^2 x + \cos^4 x)\,dx».")],
           [
               b(r"For the integral of either «\sin^n x» or «\cos^n x» on «[0,\pi/2]», use «I_n=\frac{n-1}{n}I_{n-2}» with «I_0=\pi/2».",
                 r"«[0,\pi/2]»-இல் «\sin^n x» அல்லது «\cos^n x»-இன் தொகையீட்டிற்கு «I_n=\frac{n-1}{n}I_{n-2}», «I_0=\pi/2» என்ற குறைப்புச் சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\int_0^{\pi/2}\sin^2 x\,dx + \int_0^{\pi/2}\cos^4 x\,dx = \dfrac{1}{2}\cdot\dfrac{\pi}{2} + \dfrac{3}{4}\cdot\dfrac{1}{2}\cdot\dfrac{\pi}{2} = \dfrac{\pi}{4} + \dfrac{3\pi}{16} = \dfrac{7\pi}{16}")
           ],
           [
               b("Checked: «\\frac{1}{4} + \\frac{3}{16} = \\frac{7}{16}».",
                 "சரிபார்ப்பு: «\\frac{1}{4} + \\frac{3}{16} = \\frac{7}{16}».")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{7\pi}{16}")),

        # 9.38
        ex(38,
           [b("Evaluate: «\\int_0^{\\pi/2} \\begin{vmatrix} \\cos^4 x & 7 \\\\ \\sin^5 x & 3 \\end{vmatrix} dx».",
              "மதிப்பிடுக: «\\int_0^{\\pi/2} \\begin{vmatrix} \\cos^4 x & 7 \\\\ \\sin^5 x & 3 \\end{vmatrix} dx».")],
           [
               b("Expand the «2\\times 2» determinant and apply the reduction formulae.",
                 "«2\\times 2» அணிக்கோவையை விரித்து குறைப்புச் சூத்திரங்களைப் பயன்படுத்துக.",
                 r"\int_0^{\pi/2} (3\cos^4 x - 7\sin^5 x)\,dx = 3\left(\dfrac{3}{4}\cdot\dfrac{1}{2}\cdot\dfrac{\pi}{2}\right) - 7\left(\dfrac{4}{5}\cdot\dfrac{2}{3}\right) = \dfrac{9\pi}{16} - \dfrac{56}{15}")
           ],
           [
               b("For even power «4» we get a factor of «\\frac{\\pi}{2}»; for odd power «5» the product ends at «\\frac{2}{3}\\cdot 1».",
                 "இரட்டை அடுக்கு «4»-க்கு «\\frac{\\pi}{2}» காரணியும், ஒற்றை அடுக்கு «5»-க்கு «\\frac{2}{3}»-உம் கிடைக்கின்றன.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{9\pi}{16} - \dfrac{56}{15}")),

        # 9.39
        ex(39,
           [b("Find the values of the following: (i) «\\int_0^{\\pi/2} \\sin^4 x\\cos^6 x\\,dx», (ii) «\\int_0^{\\pi/2} \\sin^5 x\\cos^4 x\\,dx».",
              "பின்வருவனவற்றின் மதிப்பைக் காண்க: (i) «\\int_0^{\\pi/2} \\sin^4 x\\cos^6 x\\,dx» (ii) «\\int_0^{\\pi/2} \\sin^5 x\\cos^4 x\\,dx».")],
           [
               b("Apply Reduction Formula III for «\\int_0^{\\pi/2} \\sin^m x\\cos^n x\\,dx».",
                 "«\\int_0^{\\pi/2} \\sin^m x\\cos^n x\\,dx»-க்கான குறைப்புச் சூத்திரம் III-ஐப் பயன்படுத்துக.",
                 r"\begin{aligned} \text{(i) } & \dfrac{5\cdot 3\cdot 1 \cdot 3\cdot 1}{10\cdot 8\cdot 6\cdot 4\cdot 2}\cdot\dfrac{\pi}{2} = \dfrac{3\pi}{512} \\ \text{(ii) } & \dfrac{4\cdot 2\cdot 1}{9\cdot 7\cdot 5} = \dfrac{8}{315} \end{aligned}")
           ],
           [
               b("In (i) both exponents are even, giving «\\frac{\\pi}{2}»; in (ii) «m=5» is odd, so the result is rational.",
                 "(i)-இல் இரு அடுக்குகளும் இரட்டை என்பதால் «\\frac{\\pi}{2}» வருகிறது; (ii)-இல் «m=5» ஒற்றை என்பதால் விகிதமுறு எண் கிடைக்கிறது.")
           ],
           b("(i) «\\dfrac{3\\pi}{512}», (ii) «\\dfrac{8}{315}».", "(i) «\\dfrac{3\\pi}{512}», (ii) «\\dfrac{8}{315}».")),

        # 9.40
        ex(40,
           [b("Evaluate: «\\int_0^{2a} x^2 \\sqrt{2ax - x^2}\\,dx».",
              "மதிப்பிடுக: «\\int_0^{2a} x^2 \\sqrt{2ax - x^2}\\,dx».")],
           [
               b("For «a>0», put «x = 2a\\cos^2\\theta» («dx = -4a\\cos\\theta\\sin\\theta\\,d\\theta»), so «\\theta» goes from «\\frac{\\pi}{2}» to «0».",
                 "«a>0» எனக் கொள்க. «x = 2a\\cos^2\\theta» எனப் பிரதியிட «\\theta» எல்லைகள் «\\frac{\\pi}{2}» முதல் «0».",
                 r"I = \int_0^{\pi/2} (4a^2\cos^4\theta)(2a\cos\theta\sin\theta)(4a\cos\theta\sin\theta)\,d\theta = 32a^4 \int_0^{\pi/2}\cos^6\theta\sin^2\theta\,d\theta"),
               b("Apply Reduction Formula III.",
                 "குறைப்புச் சூத்திரம் III-ஐப் பயன்படுத்துக.",
                 r"I = 32a^4 \cdot \dfrac{1\cdot 5\cdot 3\cdot 1}{8\cdot 6\cdot 4\cdot 2}\cdot\dfrac{\pi}{2} = \dfrac{5\pi a^4}{8}")
           ],
           [
               b("For a negative parameter put «a=-b» and «x=-u». The square root is unchanged, but the reversed direction changes the sign. At «a=0» the interval has length zero.",
                 "«a<0» எனில் «a=-b», «x=-u» எனப் பிரதியிடுக. வர்க்கமூலத்தின் மதிப்பு மாறாது. தொகையீட்டின் திசை மாறுவதால் குறி மாறும். «a=0» எனில் எல்லைகள் சமம்.",
                 r"I(-b)=-\int_0^{2b}u^2\sqrt{2bu-u^2}\,du=-I(b)\quad(b>0)")
           ],
           b("Value for real «a»:", "மெய்யெண் «a»-க்கான மதிப்பு:", r"\dfrac{5\pi}{8}\,a^3|a|")),

        # 9.41
        ex(41,
           [b("Evaluate: «\\int_0^1 x^5 (1 - x^2)^5\\,dx».",
              "மதிப்பிடுக: «\\int_0^1 x^5 (1 - x^2)^5\\,dx».")],
           [
               b("Put «x = \\sin\\theta» («dx = \\cos\\theta\\,d\\theta», «\\theta: 0 \\to \\frac{\\pi}{2}»).",
                 "«x = \\sin\\theta» எனப் பிரதியிட «\\theta» எல்லைகள் «0» முதல் «\\frac{\\pi}{2}».",
                 r"I = \int_0^{\pi/2} \sin^5\theta (1 - \sin^2\theta)^5 \cos\theta\,d\theta = \int_0^{\pi/2}\sin^5\theta\cos^{11}\theta\,d\theta = \dfrac{10\cdot 8\cdot 6\cdot 4\cdot 2\cdot 1}{16\cdot 14\cdot 12\cdot 10\cdot 8\cdot 6} = \dfrac{1}{336}")
           ],
           [
               b("Alternatively, «u = x^2» gives «\\frac{1}{2}\\int_0^1 u^2 (1-u)^5\\,du = \\frac{1}{2}\\cdot\\frac{2!5!}{8!} = \\frac{1}{336}».",
                 "«u = x^2» பிரதியிடல் மூலம் «\\frac{1}{2}\\cdot\\frac{2!5!}{8!} = \\frac{1}{336}» எனவும் சரிபார்க்கலாம்.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{1}{336}")),

        # 9.42
        ex(42,
           [b("Evaluate: «\\int_0^1 x^3 (1 - x)^4\\,dx».",
              "மதிப்பிடுக: «\\int_0^1 x^3 (1 - x)^4\\,dx».")],
           [
               b("Use the Beta-type formula «\\int_0^1 x^m (1-x)^n\\,dx = \\dfrac{m!\\,n!}{(m+n+1)!}» with «m = 3, n = 4».",
                 "«\\int_0^1 x^m (1-x)^n\\,dx = \\dfrac{m!\\,n!}{(m+n+1)!}» சூத்திரத்தில் «m = 3, n = 4» எனப் பிரதியிடுக.",
                 r"\int_0^1 x^3(1-x)^4\,dx = \dfrac{3!\,4!}{(3+4+1)!} = \dfrac{6 \times 24}{8!} = \dfrac{1}{280}")
           ],
           [
               b("Simplifying «\\frac{3!\\,4!}{8!} = \\frac{6}{8\\times 7\\times 6\\times 5} = \\frac{1}{280}».",
                 "«\\frac{3!\\,4!}{8!} = \\frac{6}{8\\times 7\\times 6\\times 5} = \\frac{1}{280}».")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{1}{280}")),

        # 9.43
        ex(43,
           [b("Prove that «\\int_0^{\\infty} e^{-x} x^n\\,dx = n!», where «n» is a positive integer.",
              "«n» ஓர் மிகை முழுக்கள் எனில் «\\int_0^{\\infty} e^{-x} x^n\\,dx = n!» என நிறுவுக.")],
           [
               b("Integrate by parts with «u = x^n» and «dv = e^{-x}\\,dx» to obtain the recurrence «I_n = n I_{n-1}».",
                 "«u = x^n», «dv = e^{-x}\\,dx» எனப் பகுதித் தொகையிடல் செய்ய «I_n = n I_{n-1}» கிடைக்கும்.",
                 r"I_n = \left[x^n(-e^{-x})\right]_0^{\infty} + n\int_0^{\infty} e^{-x}x^{n-1}\,dx = n I_{n-1}"),
               b("Iterate down to «I_0 = \\int_0^{\\infty} e^{-x}\\,dx = 1».",
                 "«I_0 = \\int_0^{\\infty} e^{-x}\\,dx = 1» வரை தொடரவும்.",
                 r"I_n = n(n-1)(n-2)\cdots 1 \cdot I_0 = n!")
           ],
           [
               b("By L’Hôpital’s rule, «\\lim_{x\\to\\infty} x^n e^{-x} = 0» for every positive integer «n».",
                 "எல்லா மிகை முழு எண் «n»-க்கும் «\\lim_{x\\to\\infty} x^n e^{-x} = 0».")
           ],
           b("Proved: «\\int_0^{\\infty} e^{-x} x^n\\,dx = n!».", "நிரூபிக்கப்பட்டது: «\\int_0^{\\infty} e^{-x} x^n\\,dx = n!».")),

        # 9.44
        ex(44,
           [b("Evaluate: «\\int_0^{\\infty} e^{-ax} x^n\\,dx», where «a > 0».",
              "மதிப்பிடுக: «\\int_0^{\\infty} e^{-ax} x^n\\,dx», «a > 0».")],
           [
               b("For a nonnegative integer «n», substitute «t = ax» («dt = a\\,dx», «t: 0 \\to \\infty»).",
                 "«n» குறையற்ற முழு எண் எனில் «t = ax» («dt = a\\,dx», «t: 0 \\to \\infty») எனப் பிரதியிடுக.",
                 r"\int_0^{\infty} e^{-ax}x^n\,dx = \int_0^{\infty} e^{-t}\left(\dfrac{t}{a}\right)^n \dfrac{dt}{a} = \dfrac{1}{a^{n+1}}\int_0^{\infty} e^{-t}t^n\,dt = \dfrac{n!}{a^{n+1}}")
           ],
           [
               b("For real «n», the integral converges near zero exactly when «n>-1». The exponential ensures convergence at infinity. The substitution gives the gamma function.",
                 "«n» மெய்யெண் எனில், சுழிக்கு அருகில் தொகையீடு ஒருங்க «n>-1» தேவை. முடிவிலியில் அடுக்குக்குறிச் சார்பு ஒருங்குதலை உறுதி செய்கிறது.",
                 r"\int_0^\infty e^{-ax}x^n\,dx=\frac{\Gamma(n+1)}{a^{n+1}}\quad(n>-1)")
           ],
           b("For nonnegative integer «n»:", "குறையற்ற முழு எண் «n»-க்கு:", r"\dfrac{n!}{a^{n+1}}")),

        # 9.45
        ex(45,
           [b("Show that «\\Gamma(n) = 2\\int_0^{\\infty} e^{-x^2} x^{2n-1}\\,dx».",
              "«\\Gamma(n) = 2\\int_0^{\\infty} e^{-x^2} x^{2n-1}\\,dx» என நிறுவுக.")],
           [
               b("For «n>0», substitute «x = \\sqrt{u}» («dx = \\frac{1}{2\\sqrt{u}}\\,du», «u: 0 \\to \\infty»).",
                 "«n>0» எனில் «x = \\sqrt{u}» («dx = \\frac{1}{2\\sqrt{u}}\\,du», «u: 0 \\to \\infty») எனப் பிரதியிடுக.",
                 r"2\int_0^{\infty} e^{-x^2}x^{2n-1}\,dx = 2\int_0^{\infty} e^{-u}(\sqrt{u})^{2n-1}\dfrac{du}{2\sqrt{u}} = \int_0^{\infty} e^{-u}u^{n-1}\,du = \Gamma(n)")
           ],
           [
               b("Setting «n = \\frac{1}{2}» gives the Gaussian integral «\\Gamma(\\frac{1}{2}) = 2\\int_0^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}».",
                 "«n = \\frac{1}{2}» எனில் «\\Gamma(\\frac{1}{2}) = \\sqrt{\\pi}» கிடைக்கும்.")
           ],
           b("Proved: «2\\int_0^{\\infty} e^{-x^2} x^{2n-1}\\,dx = \\Gamma(n)».",
             "நிரூபிக்கப்பட்டது: «2\\int_0^{\\infty} e^{-x^2} x^{2n-1}\\,dx = \\Gamma(n)».")),

        # 9.46
        ex(46,
           [b("Evaluate: «\\int_0^{\\infty} \\dfrac{x^n}{n^x}\\,dx», where «n» is a positive integer «\\ge 2».",
              "மதிப்பிடுக: «\\int_0^{\\infty} \\dfrac{x^n}{n^x}\\,dx», «n» என்பது மிகை முழு எண் «\\ge 2».")],
           [
               b("Write «n^{-x} = e^{-x\\log n}» and substitute «u = x\\log n» («dx = \\frac{du}{\\log n}»).",
                 "«n^{-x} = e^{-x\\log n}» என எழுதி «u = x\\log n» எனப் பிரதியிடுக.",
                 r"I = \int_0^{\infty} e^{-x\log n} x^n\,dx = \int_0^{\infty} e^{-u}\left(\dfrac{u}{\log n}\right)^n \dfrac{du}{\log n} = \dfrac{\Gamma(n+1)}{(\log n)^{n+1}} = \dfrac{n!}{(\log n)^{n+1}}")
           ],
           [
               b("Since «n \\ge 2», «\\log n > 0», so the improper integral converges.",
                 "«n \\ge 2» என்பதால் «\\log n > 0»; எனவே தொகையீடு ஒருங்குகிறது.")
           ],
           b("Value:", "மதிப்பு:", r"\dfrac{n!}{(\log n)^{n+1}}")),

        # 9.47
        ex(47,
           [b("Find the area of the region bounded by the line «6x + 5y = 30», «x»-axis and the lines «x = -1» and «x = 3».",
              "«6x + 5y = 30», «x»-அச்சு, «x = -1» மற்றும் «x = 3» ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("On «[-1, 3]», «y = \\frac{30 - 6x}{5} \\ge 0» (since «x \\le 5»), so the region lies above the «x»-axis.",
                 "«[-1, 3]» இடைவெளியில் «y = \\frac{30 - 6x}{5} \\ge 0» என்பதால் அரங்கம் «x»-அச்சிற்கு மேலே உள்ளது.",
                 r"A = \int_{-1}^3 \dfrac{30 - 6x}{5}\,dx = \left[\dfrac{30x - 3x^2}{5}\right]_{-1}^3 = \dfrac{90 - 27}{5} - \dfrac{-30 - 3}{5} = \dfrac{63 + 33}{5} = \dfrac{96}{5}")
           ],
           [
               b("Checked geometrically: trapezoid of width «4» and heights «7.2» and «2.4» has area «\\frac{1}{2}(7.2 + 2.4)\\times 4 = 19.2 = \\frac{96}{5}» sq. units.",
                 "சரிவகம் மூலம் சரிபார்ப்பு: «\\frac{1}{2}(7.2+2.4)\\times 4 = \\frac{96}{5}» ச. அலகுகள்.")
           ],
           b("Area:", "பரப்பு:", r"\dfrac{96}{5}\text{ sq. units}"),
           figure=fig("ex9-47-area.svg", "Trapezoidal region under 6x + 5y = 30 from x = -1 to x = 3.",
                      "x = -1 முதல் x = 3 வரை 6x + 5y = 30 கோட்டின் கீழ் உள்ள பரப்பு.",
                      "Region bounded by «6x + 5y = 30», «x»-axis, «x = -1» and «x = 3».",
                      "«6x + 5y = 30», «x»-அச்சு, «x = -1», «x = 3» அடைக்கும் பரப்பு.")),

        # 9.48
        ex(48,
           [b("Find the area of the region bounded by the line «7x - 5y = 35», «x»-axis and the lines «x = -2» and «x = 3».",
              "«7x - 5y = 35», «x»-அச்சு மற்றும் கோடுகள் «x = -2» மற்றும் «x = 3» ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("On «[-2, 3]», «y = \\frac{7x - 35}{5} \\le 0», so the region lies below the «x»-axis and «A = \\int_{-2}^3 (-y)\\,dx».",
                 "«[-2, 3]»-இல் «y \\le 0» என்பதால் அரங்கம் «x»-அச்சிற்குக் கீழே உள்ளது; எனவே «A = \\int_{-2}^3 (-y)\\,dx».",
                 r"A = \left|\int_{-2}^3 \dfrac{7x - 35}{5}\,dx\right| = \left|\dfrac{1}{5}\left[\dfrac{7x^2}{2} - 35x\right]_{-2}^3\right| = \left|\dfrac{1}{5}\left(\dfrac{63}{2} - 105 - 84\right)\right| = \dfrac{63}{2}")
           ],
           [
               b("Checked geometrically: trapezoid of width «5» and depths «9.8» and «2.8» has area «\\frac{1}{2}(9.8 + 2.8)\\times 5 = 31.5 = \\frac{63}{2}» sq. units.",
                 "சரிவகம் மூலம் சரிபார்ப்பு: «\\frac{1}{2}(9.8+2.8)\\times 5 = \\frac{63}{2}» ச. அலகுகள்.")
           ],
           b("Area:", "பரப்பு:", r"\dfrac{63}{2}\text{ sq. units}"),
           figure=fig("ex9-48-area.svg", "Region below x-axis bounded by 7x - 5y = 35 from x = -2 to x = 3.",
                      "x = -2 முதல் x = 3 வரை x-அச்சிற்குக் கீழே 7x - 5y = 35 அடைக்கும் பரப்பு.",
                      "Region below the «x»-axis bounded by «7x - 5y = 35».",
                      "«x»-அச்சிற்குக் கீழே «7x - 5y = 35» அடைக்கும் பரப்பு.")),

        # 9.49
        ex(49,
           [b("Find the area of the region bounded by the ellipse «\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1».",
              "«\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1» என்ற நீள்வட்டத்தினால் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("By symmetry about both axes, «A» is 4 times the first-quadrant area under «y = \\frac{b}{a}\\sqrt{a^2 - x^2}» on «[0, a]».",
                 "இரு அச்சுகளைப் பொறுத்தும் சமச்சீரானது என்பதால், முதல் காற்பகுதிப் பரப்பின் 4 மடங்கு மொத்தப் பரப்பாகும்.",
                 r"A = 4\int_0^a \dfrac{b}{a}\sqrt{a^2 - x^2}\,dx = \dfrac{4b}{a}\left[\dfrac{x\sqrt{a^2-x^2}}{2} + \dfrac{a^2}{2}\sin^{-1}\dfrac{x}{a}\right]_0^a = \dfrac{4b}{a}\cdot\dfrac{\pi a^2}{4} = \pi ab")
           ],
           [
               b("Setting «b = a» recovers the area of a circle «\\pi a^2».",
                 "«b = a» எனில் வட்டத்தின் பரப்பு «\\pi a^2» கிடைக்கிறது.")
           ],
           b("Area:", "பரப்பு:", r"\pi a b\text{ sq. units}"),
           figure=fig("ex9-49-ellipse.svg",
                      "Vertical and horizontal strips give the same first-quadrant area.",
                      "செங்குத்து மற்றும் கிடைமட்டப் பட்டைகள் முதல் காற்பகுதியின் ஒரே பரப்பளவைத் தருகின்றன.",
                      "Fig. 9.16–9.17. Vertical and horizontal strips give the same first-quadrant area.",
                      "படம் 9.16–9.17. செங்குத்து மற்றும் கிடைமட்டப் பட்டைகள் முதல் காற்பகுதியின் ஒரே பரப்பளவைத் தருகின்றன.")),

        # 9.50
        ex(50,
           [b("Find the area of the region bounded between the parabola «y^2 = 4ax» and its latus rectum.",
              "«y^2 = 4ax» என்ற பரவளையத்திற்கும் அதன் செவ்வகலத்திற்கும் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("The latus rectum «x = a» meets «y^2 = 4ax» at «(a, \\pm 2a)». By symmetry about the «x»-axis:",
                 "செவ்வகலம் «x = a» பரவளையத்தை «(a, \\pm 2a)»-இல் வெட்டுகிறது. «x»-அச்சைப் பொறுத்து சமச்சீரானது:",
                 r"A = 2\int_0^a 2\sqrt{a}\sqrt{x}\,dx = 4\sqrt{a}\left[\dfrac{2}{3}x^{3/2}\right]_0^a = \dfrac{8a^2}{3}")
           ],
           [
               b("This equals «\\frac{2}{3}» of the bounding rectangle «(a)(4a) = 4a^2» (Archimedes’ parabolic arch theorem).",
                 "இது «a \\times 4a» செவ்வகப் பரப்பில் «\\frac{2}{3}» பங்கு ஆகும்.")
           ],
           b("Area:", "பரப்பு:", r"\dfrac{8a^2}{3}\text{ sq. units}"),
           figure=fig("ex9-50-parabola.svg",
                      "The latus rectum bounds the region on the right. A horizontal strip runs from the parabola to the chord.",
                      "வலப்புற எல்லை செவ்வியக்கலம். கிடைமட்டப் பட்டை பரவளையத்திலிருந்து நாண் வரை நீள்கிறது.",
                      "Fig. 9.18–9.19. The latus rectum bounds the region on the right. A horizontal strip runs from the parabola to the chord.",
                      "படம் 9.18–9.19. வலப்புற எல்லை செவ்வியக்கலம். கிடைமட்டப் பட்டை பரவளையத்திலிருந்து நாண் வரை நீள்கிறது.")),

        # 9.51
        ex(51,
           [b("Find the area of the region bounded by the «y»-axis and the parabola «x = 5 - 4y - y^2».",
              "«x = 5 - 4y - y^2» என்ற பரவளையத்திற்கும் «y»-அச்சிற்கும் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("The parabola crosses the «y»-axis («x = 0») at «y^2 + 4y - 5 = 0 \\implies y = -5, 1» and lies in «x \\ge 0» between them.",
                 "பரவளையம் «y»-அச்சை «y = -5» மற்றும் «y = 1» ஆகிய புள்ளிகளில் வெட்டுகிறது.",
                 r"A = \int_{-5}^1 (5 - 4y - y^2)\,dy = \left[5y - 2y^2 - \dfrac{y^3}{3}\right]_{-5}^1 = \dfrac{8}{3} - \left(-\dfrac{100}{3}\right) = 36")
           ],
           [
               b("Vertex is at «(9, -2)» and base on the «y»-axis has length «6», so «\\frac{2}{3}(6)(9) = 36» sq. units.",
                 "முனை «(9, -2)», அடிப்பக்கம் «6» என்பதால் «\\frac{2}{3}(6)(9) = 36» ச. அலகுகள்.")
           ],
           b("Area:", "பரப்பு:", r"36\text{ sq. units}"),
           figure=fig("ex9-51-parabola.svg", "Parabola x = 5 - 4y - y^2 bounded by y-axis from y = -5 to y = 1.",
                      "y = -5 முதல் y = 1 வரை y-அச்சும் x = 5 - 4y - y^2 பரவளையமும் அடைக்கும் பரப்பு.",
                      "Region between «x = 5 - 4y - y^2» and the «y»-axis.", "«x = 5 - 4y - y^2» மற்றும் «y»-அச்சு அடைக்கும் பரப்பு.")),

        # 9.52
        ex(52,
           [b("Find the area of the region bounded by «x»-axis, the sine curve «y = \\sin x», the lines «x = 0» and «x = 2\\pi».",
              "«y = \\sin x» என்ற வளைவரை, «x»-அச்சு, கோடுகள் «x = 0» மற்றும் «x = 2\\pi» ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("«\\sin x \\ge 0» on «[0, \\pi]» and «\\sin x \\le 0» on «[\\pi, 2\\pi]», so integrate «|\\sin x|».",
                 "«[0, \\pi]»-இல் «\\sin x \\ge 0» மற்றும் «[\\pi, 2\\pi]»-இல் «\\sin x \\le 0» என்பதால் «|\\sin x|»-ஐத் தொகையிடுக.",
                 r"A = \int_0^{\pi} \sin x\,dx + \left|\int_{\pi}^{2\pi} \sin x\,dx\right| = \left[-\cos x\right]_0^{\pi} + \left|\left[-\cos x\right]_{\pi}^{2\pi}\right| = 2 + |-2| = 4")
           ],
           [
               b("Note that the signed integral «\\int_0^{2\\pi}\\sin x\\,dx = 0», whereas the geometric area is «4» sq. units.",
                 "குறியிட்ட தொகையீடு «0» ஆனால் வடிவியல் பரப்பு «4» ச. அலகுகள்.")
           ],
           b("Area:", "பரப்பு:", r"4\text{ sq. units}"),
           figure=fig("ex9-52-sine.svg", "Sine curve y = sin x on [0, 2pi] with positive lobe on [0, pi] and negative lobe on [pi, 2pi].",
                      "[0, 2pi]-இல் y = sin x வளைவரை; [0, pi] மேலேயும் [pi, 2pi] கீழேயும் உள்ளது.",
                      "Positive and negative lobes of «y = \\sin x» on «[0, 2\\pi]».", "«[0, 2\\pi]»-இல் «y = \\sin x»-இன் பரப்பு.")),

        # 9.53
        ex(53,
           [b(r"Find the area of the region bounded by «x»-axis, the curve «y=|\cos x|», the lines «x=0» and «x=\pi».",
              r"«y=|\cos x|» என்ற வளைவரை «x»-அச்சு, கோடுகள் «x=0» மற்றும் «x=\pi» ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("Split at «x = \\frac{\\pi}{2}» where «\\cos x» changes sign.",
                 "«\\cos x» குறி மாறும் «x = \\frac{\\pi}{2}»-இல் தொகையீட்டைப் பிரிக்க.",
                 r"A = \int_0^{\pi/2} \cos x\,dx + \int_{\pi/2}^{\pi} (-\cos x)\,dx = \left[\sin x\right]_0^{\pi/2} - \left[\sin x\right]_{\pi/2}^{\pi} = 1 - (-1) = 2")
           ],
           [
               b("The absolute value reflects the negative part of cosine above the axis. The two regions in Fig. 9.22 have equal area.",
                 "தனிமதிப்பால் கொசைன் வளைவரையின் எதிர்மறைப் பகுதி அச்சுக்கு மேலே பிரதிபலிக்கிறது. படம் 9.22-இல் இரு பகுதிகளின் பரப்புகளும் சமம்.")
           ],
           b("Area:", "மதிப்பு / பரப்பு:", r"2\text{ sq. units}"),
           figure=fig("ex9-53-cosine.svg", "Absolute cosine curve y = |cos x| on [0, pi] split at pi/2.",
                      "[0, pi]-இல் pi/2-இல் பிரிக்கப்பட்ட y = |cos x| வளைவரை.",
                      "Area bounded by «y = |\\cos x|» and «x»-axis on «[0, \\pi]».", "«[0, \\pi]»-இல் «y = |\\cos x|» மற்றும் «x»-அச்சு அடைக்கும் பரப்பு.")),

        # 9.54
        ex(54,
           [b("Find the area of the region bounded between the parabolas «y^2 = 4x» and «x^2 = 4y».",
              "«y^2 = 4x» மற்றும் «x^2 = 4y» என்ற பரவளையங்களால் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("Find intersections: «\\left(\\frac{x^2}{4}\\right)^2 = 4x \\implies x^4 = 64x \\implies x = 0, 4», giving «(0, 0)» and «(4, 4)».",
                 "வெட்டும் புள்ளிகள்: «(0, 0)» மற்றும் «(4, 4)».",
                 r"A = \int_0^4 \left(2\sqrt{x} - \dfrac{x^2}{4}\right)dx = \left[\dfrac{4}{3}x^{3/2} - \dfrac{x^3}{12}\right]_0^4 = \dfrac{32}{3} - \dfrac{64}{12} = \dfrac{16}{3}")
           ],
           [
               b("Using horizontal strips «\\int_0^4 (2\\sqrt{y} - \\frac{y^2}{4})\\,dy» gives the same area «\\frac{16}{3}».",
                 "கிடைமட்டப் பட்டைகள் மூலமும் «\\frac{16}{3}» ச. அலகுகள் கிடைக்கிறது.")
           ],
           b("Area:", "பரப்பு:", r"\dfrac{16}{3}\text{ sq. units}"),
           figure=fig("ex9-54-parabolas.svg",
                      "The parabolas enclose the same region in both views. At height y the strip runs from x = y²/4 to x = 2√y.",
                      "இரு படங்களிலும் பரவளையங்கள் ஒரே பகுதியை அடைக்கின்றன. y உயரத்திலுள்ள பட்டை x = y²/4 முதல் x = 2√y வரை நீள்கிறது.",
                      "Fig. 9.25–9.26. The parabolas enclose the same region in both views. At height y the strip runs from x = y²/4 to x = 2√y.",
                      "படம் 9.25–9.26. இரு படங்களிலும் பரவளையங்கள் ஒரே பகுதியை அடைக்கின்றன. y உயரத்திலுள்ள பட்டை x = y²/4 முதல் x = 2√y வரை நீள்கிறது.")),

        # 9.55
        ex(55,
           [b("Find the area of the region bounded between the parabola «x^2 = y» and the curve «y = |x|».",
              "பரவளையம் «x^2 = y» மற்றும் வளைவரை «y = |x|» ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("The curves intersect at «(-1, 1)», «(0, 0)», and «(1, 1)». By symmetry about the «y»-axis, double the first-quadrant area.",
                 "வளைவரைகள் «(-1, 1), (0, 0), (1, 1)» ஆகிய புள்ளிகளில் வெட்டுகின்றன. «y»-அச்சுச் சமச்சீரால் முதல் காற்பகுதிப் பரப்பை இருமடங்காக்குக.",
                 r"A = 2\int_0^1 (x - x^2)\,dx = 2\left[\dfrac{x^2}{2} - \dfrac{x^3}{3}\right]_0^1 = 2\left(\dfrac{1}{2} - \dfrac{1}{3}\right) = \dfrac{1}{3}")
           ],
           [
               b("On «[0, 1]», «x \\ge x^2», so «y = x» is the upper boundary.",
                 "«[0, 1]»-இல் «x \\ge x^2» என்பதால் «y = x» மேல் வரம்பாகும்.")
           ],
           b("Area:", "பரப்பு:", r"\dfrac{1}{3}\text{ sq. units}"),
           figure=fig("ex9-55-abs-parabola.svg", "Region bounded between y = x^2 and y = |x| at (-1,1) and (1,1).",
                      "(-1,1) மற்றும் (1,1) இடையே y = x^2 மற்றும் y = |x| அடைக்கும் பரப்பு.",
                      "Symmetric region between «y = |x|» and «y = x^2».", "«y = |x|» மற்றும் «y = x^2» இடைப்பட்ட பரப்பு.")),

        # 9.56
        ex(56,
           [b("Find the area of the region bounded by «y = \\cos x», «y = \\sin x», the lines «x = \\dfrac{\\pi}{4}» and «x = \\dfrac{5\\pi}{4}».",
              "«y = \\cos x» மற்றும் «y = \\sin x» என்ற வளைவரைகள் «x = \\dfrac{\\pi}{4}» மற்றும் «x = \\dfrac{5\\pi}{4}» என்ற கோடுகள் ஆகியவற்றுக்கு இடையே உள்ள அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("On «[\\frac{\\pi}{4}, \\frac{5\\pi}{4}]», «\\sin x \\ge \\cos x».",
                 "«[\\frac{\\pi}{4}, \\frac{5\\pi}{4}]» இடைவெளியில் «\\sin x \\ge \\cos x» ஆகும்.",
                 r"A = \int_{\pi/4}^{5\pi/4} (\sin x - \cos x)\,dx = \left[-\cos x - \sin x\right]_{\pi/4}^{5\pi/4} = \left(\dfrac{1}{\sqrt{2}} + \dfrac{1}{\sqrt{2}}\right) - \left(-\dfrac{1}{\sqrt{2}} - \dfrac{1}{\sqrt{2}}\right) = 2\sqrt{2}")
           ],
           [
               b("«\\sin x» and «\\cos x» intersect at «x = \\frac{\\pi}{4}» and «x = \\frac{5\\pi}{4}», forming one full loop of area «2\\sqrt{2}».",
                 "«x = \\frac{\\pi}{4}» மற்றும் «x = \\frac{5\\pi}{4}» புள்ளிகளில் வெட்டி ஒரு முழு வளைவுப் பரப்பு «2\\sqrt{2}»-ஐத் தருகின்றன.")
           ],
           b("Area:", "பரப்பு:", r"2\sqrt{2}\text{ sq. units}"),
           figure=fig("ex9-56-trig.svg", "Region bounded between y = sin x and y = cos x from pi/4 to 5pi/4.",
                      "pi/4 முதல் 5pi/4 வரை y = sin x மற்றும் y = cos x இடையே உள்ள பரப்பு.",
                      "Loop bounded by «y = \\sin x» and «y = \\cos x».", "«y = \\sin x» மற்றும் «y = \\cos x» அடைக்கும் பரப்பு.")),

        # 9.57
        ex(57,
           [b("The region enclosed by the circle «x^2 + y^2 = a^2» is divided into two segments by the line «x = h». Find the area of the smaller segment.",
              "«x^2 + y^2 = a^2» என்ற வட்டத்தில் உள்ள அரங்கத்தின் பரப்பை «x = h» என்ற கோடு இரு பகுதிகளாக பிரிக்கின்றது எனில் சிறிய பகுதியின் பரப்பைக் காண்க.")],
           [
               b("Let «d=|h|» be the distance of the chord from the centre. Reflect a chord on the left across the vertical axis. The smaller segment then runs from «x=d» to «x=a».",
                 "நாணுக்கும் மையத்திற்கும் உள்ள தூரம் «d=|h|». நாண் இடப்புறம் இருந்தால் செங்குத்து அச்சில் எதிரொளிக்கவும். சிறிய பகுதி «x=d» முதல் «x=a» வரை அமையும்.",
                 r"A=2\int_d^a\sqrt{a^2-x^2}\,dx"),
               b("Evaluate the integral and use the complementary inverse-angle identity.",
                 "தொகையீட்டைக் கணக்கிட்டு தலைகீழ் முக்கோணவியல் நிரப்புக் கோண முற்றொருமையைப் பயன்படுத்துக.",
                 r"A=\left[x\sqrt{a^2-x^2}+a^2\sin^{-1}(x/a)\right]_d^a=a^2\cos^{-1}(d/a)-d\sqrt{a^2-d^2}")
           ],
           [
               b("A chord cuts two segments for «0\\le d<a». When «d=0» the two areas are equal. The formula gives the area of a semicircle.",
                 "«0\\le d<a» எனில் நாண் வட்டத்தை இரு பகுதிகளாக்கும். «d=0» எனில் இரண்டும் சமம். சூத்திரம் அரைவட்டத்தின் பரப்பைத் தருகிறது.")
           ],
           b("Area in square units, with «d=|h|»:", "«d=|h|» எனில் பரப்பு (சதுர அலகுகளில்):", r"a^2\cos^{-1}(d/a)-d\sqrt{a^2-d^2}"),
           figure=fig("ex9-57-segment.svg", "By symmetry, the smaller segment of x^2 + y^2 = a^2 is shown to the right of x = d, where d = |h|.",
                      "சமச்சீரால் x^2 + y^2 = a^2 வட்டத்தின் சிறிய துண்டு x = d-க்கு வலப்புறம் காட்டப்படுகிறது; இங்கு d = |h|.",
                      "By symmetry, place the smaller segment to the right of «x=d», where «d=|h|».",
                      "சமச்சீரால் சிறிய துண்டை «x=d»-க்கு வலப்புறம் அமைக்கலாம்; இங்கு «d=|h|».")),

        # 9.58
        ex(58,
           [b("Find the area of the region in the first quadrant bounded by the parabola «y^2 = 4x», the line «x + y = 3» and «y»-axis.",
              "பரவளையம் «y^2 = 4x», கோடு «x + y = 3» மற்றும் «y»-அச்சு ஆகியவற்றால் முதல் கால் வட்டப் பகுதியில் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.")],
           [
               b("Substitute «x=3-y» into «y^2=4x». Then «y^2+4y-12=(y-2)(y+6)=0». The first-quadrant intersection is «(1,2)». Horizontal strips end at the parabola up to «y=2», then at the line up to «y=3».",
                 "«y^2=4x»-இல் «x=3-y» எனப் பிரதியிட «y^2+4y-12=(y-2)(y+6)=0». முதல் காற்பகுதி வெட்டுப்புள்ளி «(1,2)». கிடைமட்டப் பட்டையின் வலது எல்லை «y=2» வரை பரவளையமும், அங்கிருந்து «y=3» வரை நேர்க்கோடும் ஆகும்.",
                 "A = \\int_0^2 \\dfrac{y^2}{4}\\,dy + \\int_2^3 (3 - y)\\,dy = \\left[\\dfrac{y^3}{12}\\right]_0^2 + \\left[3y - \\dfrac{y^2}{2}\\right]_2^3 = \\dfrac{2}{3} + \\dfrac{1}{2} = \\dfrac{7}{6}")
           ],
           [
               b("Checked with vertical strips: «\\int_0^1 (3 - x - 2\\sqrt{x})\\,dx = \\left[3x - \\frac{x^2}{2} - \\frac{4}{3}x^{3/2}\\right]_0^1 = 3 - \\frac{1}{2} - \\frac{4}{3} = \\frac{7}{6}».",
                 "செங்குத்துப் பட்டைகள் மூலமும் «\\frac{7}{6}» ச. அலகுகள் கிடைக்கிறது.")
           ],
           b("Area:", "பரப்பு:", r"\dfrac{7}{6}\text{ sq. units}"),
           figure=fig("ex9-58-region.svg", "First-quadrant region bounded by y^2 = 4x, x + y = 3, and the y-axis.",
                      "முதல் காற்பகுதியில் y^2 = 4x, x + y = 3 மற்றும் y-அச்சு அடைக்கும் பரப்பு.",
                      "First-quadrant region up to «(1, 2)» and «(0, 3)».", "«(1, 2)» மற்றும் «(0, 3)» வரையிலான முதல் காற்பகுதிப் பரப்பு.")),

        # 9.59
        ex(59,
           [b("Find, by integration, the area of the region bounded by the lines «5x - 2y = 15», «x + y + 4 = 0» and the «x»-axis.",
              "கோடுகள் «5x - 2y = 15», «x + y + 4 = 0» மற்றும் «x»-அச்சு ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பை தொகையிடல் மூலம் காண்க.")],
           [
               b("Find vertices: «5x - 2y = 15» and «x + y + 4 = 0» meet at «(1, -5)»; their «x»-intercepts are «(3, 0)» and «(-4, 0)».",
                 "உச்சிகள்: «(1, -5)», «(3, 0)», «(-4, 0)».",
                 r"A = \int_{-5}^0 \left[\dfrac{15 + 2y}{5} - (-4 - y)\right]dy = \int_{-5}^0 \left(7 + \dfrac{7y}{5}\right)dy = \left[7y + \dfrac{7y^2}{10}\right]_{-5}^0 = \dfrac{35}{2}")
           ],
           [
               b("Checked geometrically: triangle base is «3 - (-4) = 7» and height is «5», so area is «\\frac{1}{2}(7)(5) = \\frac{35}{2}» sq. units.",
                 "முக்கோணப் பரப்பு «\\frac{1}{2}(7)(5) = \\frac{35}{2}» ச. அலகுகள்.")
           ],
           b("Area:", "பரப்பு:", r"\dfrac{35}{2}\text{ sq. units}"),
           figure=fig("ex9-59-triangle.svg", "Triangle below the x-axis with vertices (-4,0), (3,0), and (1,-5).",
                      "(-4,0), (3,0), (1,-5) உச்சிகள் கொண்ட x-அச்சிற்குக் கீழுள்ள முக்கோணம்.",
                      "Triangular region bounded by the two lines and the «x»-axis.", "இரு கோடுகளும் «x»-அச்சும் அடைக்கும் முக்கோணப் பரப்பு.")),

        # 9.60
        ex(60,
           [b("Using integration find the area of the region bounded by triangle «ABC», whose vertices «A», «B», and «C» are «(-1, 1)», «(3, 2)», and «(0, 5)» respectively.",
              "«(-1, 1)», «(3, 2)», «(0, 5)» என்பன «A», «B» மற்றும் «C»-யின் புள்ளிகள் எனில் முக்கோணம் «ABC»ஆல் அடைபடும் அரங்கத்தின் பரப்பைத் தொகையிடலைப் பயன்படுத்தி காண்க.")],
           [
               b("Find the equations of sides «AB», «BC», and «AC».",
                 "பக்கங்கள் «AB», «BC», «AC» ஆகியவற்றின் சமன்பாடுகளைக் காண்க.",
                 r"AB: y = \dfrac{x+5}{4},\qquad BC: y = -x + 5,\qquad AC: y = 4x + 5"),
               b("Integrate «\\text{Area}(ABC) = \\int_{-1}^0 y_{AC}\\,dx + \\int_0^3 y_{BC}\\,dx - \\int_{-1}^3 y_{AB}\\,dx».",
                 "முக்கோணப் பரப்பைத் தொகையிடல் மூலம் கணக்கிடுக.",
                 r"A = \int_{-1}^0 (4x+5)\,dx + \int_0^3 (-x+5)\,dx - \dfrac{1}{4}\int_{-1}^3 (x+5)\,dx = 3 + \dfrac{21}{2} - 6 = \dfrac{15}{2}")
           ],
           [
               b("Checked by shoelace formula: «\\frac{1}{2}|(-1)(2-5) + 3(5-1) + 0(1-2)| = \\frac{15}{2}» sq. units.",
                 "ஆயத்தொலைவுச் சூத்திரம் மூலம் சரிபார்ப்பு: «\\frac{15}{2}» ச. அலகுகள்.")
           ],
           b("Area:", "பரப்பு:", r"\dfrac{15}{2}\text{ sq. units}"),
           figure=fig("ex9-60-triangle.svg", "Triangle ABC with vertices A(-1,1), B(3,2), C(0,5).",
                      "A(-1,1), B(3,2), C(0,5) உச்சிகள் கொண்ட முக்கோணம் ABC.",
                      "Triangle «ABC» with vertices «(-1,1)», «(3,2)», «(0,5)».", "«A(-1,1), B(3,2), C(0,5)» முக்கோணம்.")),

        # 9.61
        ex(61,
           [b("Using integration, find the area of the region which is bounded by «x»-axis, the tangent and normal to the circle «x^2 + y^2 = 4» drawn at «(1, \\sqrt{3})».",
              "«x^2 + y^2 = 4» என்ற வட்டத்தில் «(1, \\sqrt{3})» எனும் புள்ளியில் தொடுகோடு, செங்கோடு மற்றும் «x»-அச்சு ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பை தொகையிடலைப் பயன்படுத்தி காண்க.")],
           [
               b("Find tangent and normal at «(1, \\sqrt{3})»: tangent is «x + \\sqrt{3}y = 4» (meets «x»-axis at «(4, 0)») and normal is «y = \\sqrt{3}x» (passes through «(0, 0)»).",
                 "«(1, \\sqrt{3})»-இல் தொடுகோடு «x + \\sqrt{3}y = 4» («x»-அச்சு வெட்டு «(4, 0)») மற்றும் செங்கோடு «y = \\sqrt{3}x».",
                 r"A = \int_0^1 \sqrt{3}x\,dx + \int_1^4 \dfrac{4 - x}{\sqrt{3}}\,dx = \dfrac{\sqrt{3}}{2} + \dfrac{9}{2\sqrt{3}} = \dfrac{12}{2\sqrt{3}} = 2\sqrt{3}")
           ],
           [
               b("Checked geometrically: right triangle with base «4» on the «x»-axis and height «\\sqrt{3}» has area «\\frac{1}{2}(4)(\\sqrt{3}) = 2\\sqrt{3}» sq. units.",
                 "முக்கோணப் பரப்பு «\\frac{1}{2}(4)(\\sqrt{3}) = 2\\sqrt{3}» ச. அலகுகள்.")
           ],
           b("Area:", "பரப்பு:", r"2\sqrt{3}\text{ sq. units}"),
           figure=fig("ex9-61-tangent-normal.svg", "Triangle bounded by x-axis, tangent, and normal to x^2+y^2=4 at (1, sqrt(3)).",
                      "x^2+y^2=4 வட்டத்திற்கு (1, sqrt(3))-இல் தொடுகோடு, செங்கோடு மற்றும் x-அச்சு அடைக்கும் முக்கோணம்.",
                      "Tangent, normal at «(1, \\sqrt{3})» and «x»-axis.", "«(1, \\sqrt{3})»-இல் தொடுகோடு, செங்கோடு மற்றும் «x»-அச்சு.")),

        # 9.62
        ex(62,
           [b("Find the volume of a sphere of radius «a».",
              "ஆரம் «a» உடைய கோளத்தின் கன அளவைக் காண்க.")],
           [
               b("Revolve the upper semicircle «y = \\sqrt{a^2 - x^2}», «-a \\le x \\le a», about the «x»-axis.",
                 "«-a \\le x \\le a» இடைவெளியில் «y = \\sqrt{a^2 - x^2}» என்ற மேல் அரைவட்டத்தை «x»-அச்சைப் பொறுத்துச் சுழற்றுக.",
                 r"V = \pi\int_{-a}^a y^2\,dx = 2\pi\int_0^a (a^2 - x^2)\,dx = 2\pi\left[a^2 x - \dfrac{x^3}{3}\right]_0^a = 2\pi\left(\dfrac{2a^3}{3}\right) = \dfrac{4}{3}\pi a^3")
           ],
           [
               b("Since «a^2 - x^2» is even, the integral from «-a» to «a» equals twice the integral from «0» to «a».",
                 "«a^2 - x^2» இரட்டைச் சார்பு என்பதால் «0» முதல் «a» வரை தொகையிட்டு இருமடங்காக்கலாம்.")
           ],
           b("Volume:", "கன அளவு:", r"\dfrac{4}{3}\pi a^3\text{ cubic units}"),
           figure=fig("ex9-62-sphere.svg", "Upper semicircle y = sqrt(a^2 - x^2) revolved about the x-axis.",
                      "x-அச்சைப் பொறுத்துச் சுழற்றப்படும் மேல் அரைவட்டம் y = sqrt(a^2 - x^2).",
                      "Upper semicircle revolved about «x»-axis to form a sphere.", "கோளம் உருவாக்கும் மேல் அரைவட்டம்.")),

        # 9.63
        ex(63,
           [b("Find the volume of a right-circular cone of base radius «r» and height «h».",
              "ஆரம் «r» மற்றும் உயரம் «h» உடைய நேர்வட்டக் கூம்பின் கன அளவைக் காண்க.")],
           [
               b("Revolve the line «y = \\frac{r}{h}x» from «x = 0» to «x = h» about the «x»-axis.",
                 "«x = 0» முதல் «x = h» வரை «y = \\frac{r}{h}x» என்ற கோட்டை «x»-அச்சைப் பொறுத்துச் சுழற்றுக.",
                 r"V = \pi\int_0^h \left(\dfrac{r}{h}x\right)^2 dx = \dfrac{\pi r^2}{h^2}\left[\dfrac{x^3}{3}\right]_0^h = \dfrac{1}{3}\pi r^2 h")
           ],
           [
               b("This recovers the classical cone volume formula «\\frac{1}{3}\\pi r^2 h» cubic units.",
                 "இது கூம்பின் கன அளவு சூத்திரமான «\\frac{1}{3}\\pi r^2 h» கன அலகுகளைத் தருகிறது.")
           ],
           b("Volume:", "கன அளவு:", r"\dfrac{1}{3}\pi r^2 h\text{ cubic units}"),
           figure=fig("ex9-63-cone.svg", "Right triangle under y = (r/h)x from 0 to h revolved about the x-axis.",
                      "0 முதல் h வரை y = (r/h)x கோட்டின் கீழ் உள்ள முக்கோணத்தை x-அச்சைப் பொறுத்துச் சுழற்றுதல்.",
                      "Generating triangle for a cone of radius «r» and height «h».", "ஆரம் «r», உயரம் «h» கொண்ட கூம்பை உருவாக்கும் முக்கோணம்.")),

        # 9.64
        ex(64,
           [b("Find the volume of the spherical cap of height «h» cut off from a sphere of radius «r».",
              "ஆரம் «r» மற்றும் உயரம் «h» உடைய கோள வடிவ தொப்பியின் கன அளவைக் காண்க.")],
           [
               b("Revolve «y = \\sqrt{r^2 - x^2}» from «x = r - h» to «x = r» about the «x»-axis.",
                 "«x = r - h» முதல் «x = r» வரை «y = \\sqrt{r^2 - x^2}»-ஐ «x»-அச்சைப் பொறுத்துச் சுழற்றுக.",
                 r"\begin{aligned} V &= \pi\int_{r-h}^r (r^2 - x^2)\,dx = \pi\left[r^2 x - \dfrac{x^3}{3}\right]_{r-h}^r \\ &= \pi\left(r^2 h - \dfrac{r^3 - (r - h)^3}{3}\right) = \pi\left(\dfrac{3rh^2 - h^3}{3}\right) = \dfrac{1}{3}\pi h^2(3r - h) \end{aligned}")
           ],
           [
               b("Setting «h = r» gives hemisphere volume «\\frac{2}{3}\\pi r^3», and «h = 2r» gives the full sphere «\\frac{4}{3}\\pi r^3».",
                 "«h = r» எனில் அரைக்கோள கன அளவு «\\frac{2}{3}\\pi r^3» மற்றும் «h = 2r» எனில் முழுக்கோளம் «\\frac{4}{3}\\pi r^3» கிடைக்கும்.")
           ],
           b("Volume:", "கன அளவு:", r"\dfrac{1}{3}\pi h^2(3r - h)\text{ cubic units}"),
           figure=fig("ex9-64-cap.svg", "Spherical cap region from x = r - h to x = r on a circle of radius r.",
                      "ஆரம் r கொண்ட வட்டத்தில் x = r - h முதல் x = r வரையிலான கோளத் தொப்பிப் பகுதி.",
                      "Cross-section of spherical cap of height «h».", "உயரம் «h» கொண்ட கோளத் தொப்பியின் குறுக்குவெட்டு.")),

        # 9.65
        ex(65,
           [b("Find the volume of the solid formed by revolving the region bounded by the parabola «y = x^2», «x»-axis, ordinates «x = 0» and «x = 1» about the «x»-axis.",
              "பரவளையம் «y = x^2», «x»-அச்சு, கோடுகள் «x = 0» மற்றும் «x = 1» ஆகியவற்றால் அடைபட்டுள்ள அரங்கத்தின் பரப்பை «x»-அச்சைப் பொருத்துச் சுழற்றினால் உருவாகும் திடப்பொருளின் கன அளவைக் காண்க.")],
           [
               b("Use the disk formula about the «x»-axis: «V = \\pi\\int_0^1 y^2\\,dx».",
                 "«x»-அச்சைப் பொறுத்த வட்டுச் சூத்திரம் «V = \\pi\\int_0^1 y^2\\,dx»-ஐப் பயன்படுத்துக.",
                 r"V = \pi\int_0^1 (x^2)^2\,dx = \pi\int_0^1 x^4\,dx = \pi\left[\dfrac{x^5}{5}\right]_0^1 = \dfrac{\pi}{5}")
           ],
           [
               b("Unit check: volume is in cubic units.",
                 "அலகு சரிபார்ப்பு: கன அளவு கன அலகுகளில் இருக்கும்.")
           ],
           b("Volume:", "கன அளவு:", r"\dfrac{\pi}{5}\text{ cubic units}"),
           figure=fig("ex9-65-paraboloid.svg", "Region under y = x^2 on [0, 1] revolved about the x-axis.",
                      "[0, 1]-இல் y = x^2 கீழுள்ள பரப்பை x-அச்சைப் பொறுத்துச் சுழற்றுதல்.",
                      "Region under «y = x^2» on «[0, 1]».", "«[0, 1]»-இல் «y = x^2» கீழுள்ள பரப்பு.")),

        # 9.66
        ex(66,
           [b("Find the volume of the solid formed by revolving the region bounded by the ellipse «\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1, a > b» about the major axis.",
              "«\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1, a > b» என்ற அடைபடும் அரங்கத்தின் பரப்பினை நெட்டச்சைப் பொருத்துச் சுழற்றினால் உருவாகும் திடப்பொருளின் கனஅளவைக் காண்க.")],
           [
               b("The major axis lies along the «x»-axis, with «y^2 = \\frac{b^2}{a^2}(a^2 - x^2)» on «[-a, a]».",
                 "நெட்டச்சு «x»-அச்சில் உள்ளது; «y^2 = \\frac{b^2}{a^2}(a^2 - x^2)».",
                 r"V = \pi\int_{-a}^a \dfrac{b^2}{a^2}(a^2 - x^2)\,dx = \dfrac{2\pi b^2}{a^2}\int_0^a (a^2 - x^2)\,dx = \dfrac{2\pi b^2}{a^2}\left(\dfrac{2a^3}{3}\right) = \dfrac{4}{3}\pi a b^2")
           ],
           [
               b("When «b = a», this gives «\\frac{4}{3}\\pi a^3».",
                 "«b = a» எனும்போது «\\frac{4}{3}\\pi a^3» கிடைக்கிறது.")
           ],
           b("Volume:", "கன அளவு:", r"\dfrac{4}{3}\pi a b^2\text{ cubic units}"),
           figure=fig("ex9-66-ellipsoid.svg", "Prolate ellipsoid formed by revolving x^2/a^2 + y^2/b^2 = 1 about the x-axis.",
                      "x-அச்சைப் பொறுத்து நீள்வட்டத்தைச் சுழற்றுவதால் உருவாகும் நீள்வட்டத் திண்மம்.",
                      "Ellipsoid formed by revolving about the major axis.", "நெட்டச்சைப் பொறுத்துச் சுழற்றி உருவாகும் நீள்வட்டத் திண்மம்.")),

        # 9.67
        ex(67,
           [b("Find, by integration, the volume of the solid generated by revolving about «y»-axis the region bounded between the parabola «x = y^2 + 1», the «y»-axis, and the lines «y = 1» and «y = -1».",
              "பரவளையம் «x = y^2 + 1», «y»-அச்சு, மற்றும் கோடுகள் «y = 1» மற்றும் «y = -1» ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பை «y»-அச்சைப் பொருத்து சுழற்றுவதால் உருவாகும் திடப்பொருளின் கன அளவைத் தொகையிடலைப் பயன்படுத்தி காண்க.")],
           [
               b("Use the disk formula about the «y»-axis: «V = \\pi\\int_{-1}^1 x^2\\,dy».",
                 "«y»-அச்சைப் பொறுத்த சூத்திரம் «V = \\pi\\int_{-1}^1 x^2\\,dy»-ஐப் பயன்படுத்துக.",
                 r"V = \pi\int_{-1}^1 (y^2 + 1)^2\,dy = 2\pi\int_0^1 (y^4 + 2y^2 + 1)\,dy = 2\pi\left[\dfrac{y^5}{5} + \dfrac{2y^3}{3} + y\right]_0^1 = 2\pi\left(\dfrac{1}{5} + \dfrac{2}{3} + 1\right) = \dfrac{56\pi}{15}")
           ],
           [
               b("Checked: «\\frac{1}{5} + \\frac{2}{3} + 1 = \\frac{3 + 10 + 15}{15} = \\frac{28}{15}», times «2\\pi» gives «\\frac{56\\pi}{15}».",
                 "சரிபார்ப்பு: «2\\pi\\left(\\frac{28}{15}\\right) = \\frac{56\\pi}{15}» கன அலகுகள்.")
           ],
           b("Volume:", "கன அளவு:", r"\dfrac{56\pi}{15}\text{ cubic units}"),
           figure=fig("ex9-67-solid.svg", "Region bounded by x = y^2 + 1, y-axis, y = -1, and y = 1.",
                      "x = y^2 + 1, y-அச்சு, y = -1, y = 1 அடைக்கும் பரப்பு.",
                      "Region revolved about the «y»-axis.", "«y»-அச்சைப் பொறுத்துச் சுழற்றப்படும் அரங்கம்.")),

        # 9.68
        ex(68,
           [b("Find, by integration, the volume of the solid generated by revolving about «y»-axis the region bounded between the curve «y = \\dfrac{3}{4}\\sqrt{x^2 - 16}», «x \\ge 4», the «y»-axis, and the lines «y = 1» and «y = 6».",
              "வளைவரை «y = \\dfrac{3}{4}\\sqrt{x^2 - 16}», «x \\ge 4», «y»-அச்சு, மற்றும் கோடுகள் «y = 1» மற்றும் «y = 6» ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பை «y»-அச்சைப் பொருத்து சுழற்றுவதால் உருவாகும் திடப்பொருளின் கனஅளவை தொகையிடலைப் பயன்படுத்திக் காண்க.")],
           [
               b("Solve for «x^2»: «\\frac{x^2}{16} - \\frac{y^2}{9} = 1 \\implies x^2 = \\frac{16}{9}(9 + y^2)».",
                 "«x^2 = \\frac{16}{9}(9 + y^2)» என எழுதுக.",
                 r"V = \pi\int_1^6 x^2\,dy = \dfrac{16\pi}{9}\int_1^6 (9 + y^2)\,dy = \dfrac{16\pi}{9}\left[9y + \dfrac{y^3}{3}\right]_1^6 = \dfrac{16\pi}{9}\left[(54 + 72) - \left(9 + \dfrac{1}{3}\right)\right] = \dfrac{16\pi}{9}\cdot\dfrac{350}{3} = \dfrac{5600\pi}{27}")
           ],
           [
               b("Checked: «126 - \\frac{28}{3} = \\frac{350}{3}», and «\\frac{16\\times 350}{27} = \\frac{5600}{27}».",
                 "சரிபார்ப்பு: «\\frac{16\\times 350}{27}\\pi = \\frac{5600\\pi}{27}» கன அலகுகள்.")
           ],
           b("Volume:", "கன அளவு:", r"\dfrac{5600\pi}{27}\text{ cubic units}"),
           figure=fig("ex9-68-hyperboloid.svg", "Hyperbola branch x^2/16 - y^2/9 = 1 between y = 1 and y = 6 revolved about y-axis.",
                      "y = 1 முதல் y = 6 வரை x^2/16 - y^2/9 = 1 அதிபரவளையத்தை y-அச்சைப் பொறுத்துச் சுழற்றுதல்.",
                      "Hyperbolic region between «y = 1» and «y = 6».", "«y = 1» மற்றும் «y = 6» இடைப்பட்ட அதிபரவளையப் பகுதி.")),

        # 9.69
        ex(69,
           [b("Find, by integration, the volume of the solid generated by revolving about «y»-axis the region bounded by the curves «y = \\log x», «y = 0», «x = 0» and «y = 2».",
              "வளைவரை «y = \\log x», «y = 0», «x = 0» மற்றும் «y = 2» ஆகியவற்றால் அடைபடும் அரங்கத்தின் பரப்பை «y»-அச்சைப் பொருத்து சுழற்றுவதால் உருவாகும் திடப்பொருளின் கனஅளவைத் தொகையிடலைப் பயன்படுத்திக் காண்க.")],
           [
               b("Express «x» in terms of «y»: «y = \\log x \\implies x = e^y», and revolve about the «y»-axis from «y = 0» to «y = 2».",
                 "«y = \\log x \\implies x = e^y» என எழுதி «y = 0» முதல் «y = 2» வரை «y»-அச்சைப் பொறுத்துச் சுழற்றுக.",
                 r"V = \pi\int_0^2 x^2\,dy = \pi\int_0^2 (e^y)^2\,dy = \pi\int_0^2 e^{2y}\,dy = \pi\left[\dfrac{e^{2y}}{2}\right]_0^2 = \dfrac{\pi}{2}(e^4 - 1)")
           ],
           [
               b("At «y = 0», «x = 1», so the region is bounded on the left by «x = 0» and on the right by «x = e^y».",
                 "«y = 0»-இல் «x = 1»; அரங்கம் «x = 0» மற்றும் «x = e^y»-க்கு இடையே உள்ளது.")
           ],
           b("Volume:", "கன அளவு:", r"\dfrac{\pi}{2}(e^4 - 1)\text{ cubic units}"),
           figure=fig("ex9-69-log-solid.svg", "Region between y-axis and y = log x from y = 0 to y = 2.",
                      "y = 0 முதல் y = 2 வரை y-அச்சுக்கும் y = log x-க்கும் இடைப்பட்ட பரப்பு.",
                      "Region bounded by «y = \\log x», «x = 0», «y = 0», and «y = 2».",
                      "«y = \\log x», «x = 0», «y = 0», «y = 2» அடைக்கும் பரப்பு.")),
    ]
