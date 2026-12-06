"""Chapter 4 Inverse Trigonometric Functions: Worked Examples 4.1–4.29 (2025 TN edition)."""
from content import block as b, pair as p

INV = {
    1: (136, 150), 2: (136, 150), 3: (136, 150), 4: (137, 151), 5: (141, 156),
    6: (142, 156), 7: (142, 156), 8: (146, 161), 9: (146, 161), 10: (147, 162),
    11: (147, 162), 12: (153, 169), 13: (154, 169), 14: (154, 170), 15: (154, 170),
    16: (160, 177), 17: (160, 177), 18: (161, 178), 19: (162, 179), 20: (162, 179),
    21: (163, 179), 22: (163, 180), 23: (163, 180), 24: (164, 181), 25: (164, 181),
    26: (164, 181), 27: (165, 182), 28: (165, 182), 29: (165, 182),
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
        id=f"g12-ch4-example-4.{n}",
        chapter=4,
        exercise="4.examples",
        kind="textbook-example",
        key=f"4.{n}",
        pages=p(en_p, ta_p),
        prompt=prompt,
        quick=quick,
        deep=deep,
        answer=answer,
        **extra,
    )


def records():
    return [
        # Example 4.1
        ex(1,
           [b("Find the principal value of «\\sin^{-1}\\left(-\\dfrac{1}{2}\\right)» (in radians and degrees).",
              "ஆரையன் மற்றும் பாகைகளில் «\\sin^{-1}\\left(-\\dfrac{1}{2}\\right)»-ன் முதன்மை மதிப்பைக் காண்க.")],
           [
               b("Let «\\sin^{-1}\\left(-\\frac{1}{2}\\right) = y», so «\\sin y = -\\frac{1}{2}» with «y \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]».",
                 "«\\sin^{-1}\\left(-\\frac{1}{2}\\right) = y» என்க; «\\sin y = -\\frac{1}{2}» மற்றும் «y \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]».",
                 r"\sin\left(-\frac{\pi}{6}\right) = -\frac{1}{2} \implies y = -\frac{\pi}{6} = -30^\circ")
           ],
           [
               b("The principal range of «\\sin^{-1}» is «\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]», so we choose «-\\frac{\\pi}{6}» rather than «\\frac{7\\pi}{6}» or «\\frac{11\\pi}{6}».",
                 "«\\sin^{-1}»-ன் முதன்மை வீச்சு «\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]» என்பதால் «-\\frac{\\pi}{6}» (-30°) தேர்ந்தெடுக்கப்படுகிறது.")
           ],
           b("The principal value is «-\\dfrac{\\pi}{6}» radians or «-30^\\circ».",
             "முதன்மை மதிப்பு «-\\dfrac{\\pi}{6}» ரேடியன் அல்லது «-30^\\circ».")),

        # Example 4.2
        ex(2,
           [b("Find the principal value of «\\sin^{-1}(2)», if it exists.",
              "«\\sin^{-1}(2)»-ன் முதன்மை மதிப்பு இருப்பின், அதனை கண்டறிக.")],
           [
               b("The domain of «y = \\sin^{-1} x» is «[-1, 1]». Since «2 \\notin [-1, 1]», «\\sin^{-1}(2)» does not exist.",
                 "«y = \\sin^{-1} x»-ன் சார்பகம் «[-1, 1]». «2 \\notin [-1, 1]» என்பதால் «\\sin^{-1}(2)» வரையறுக்கப்படவில்லை.")
           ],
           [
               b("For any real angle «y», «-1 \\le \\sin y \\le 1», so «\\sin y = 2» has no real solution.",
                 "எந்த மெய் கோணம் «y»-க்கும் «-1 \\le \\sin y \\le 1» என்பதால் «\\sin y = 2»-க்கு மெய் தீர்வு இல்லை.")
           ],
           b("«\\sin^{-1}(2)» does not exist.", "«\\sin^{-1}(2)» இல்லை (வரையறுக்கப்படவில்லை).")),

        # Example 4.3
        ex(3,
           [b("Find the principal value of (i) «\\sin^{-1}\\left(\\dfrac{1}{\\sqrt{2}}\\right)» (ii) «\\sin^{-1}\\left(\\sin\\left(-\\dfrac{\\pi}{3}\\right)\\right)» (iii) «\\sin^{-1}\\left(\\sin\\left(\\dfrac{5\\pi}{6}\\right)\\right)».",
              "முதன்மை மதிப்பைக்காண்க. (i) «\\sin^{-1}\\left(\\dfrac{1}{\\sqrt{2}}\\right)» (ii) «\\sin^{-1}\\left(\\sin\\left(-\\dfrac{\\pi}{3}\\right)\\right)» (iii) «\\sin^{-1}\\left(\\sin\\left(\\dfrac{5\\pi}{6}\\right)\\right)».")],
           [
               b("Use the principal range «\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]» of «\\sin^{-1}».",
                 "«\\sin^{-1}»-ன் முதன்மை வீச்சு «\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]»-ஐப் பயன்படுத்துக.",
                 r"\begin{aligned} \text{(i) } & \sin^{-1}\left(\frac{1}{\sqrt{2}}\right) = \frac{\pi}{4} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \\ \text{(ii) } & \sin^{-1}\left(\sin\left(-\frac{\pi}{3}\right)\right) = -\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \\ \text{(iii) } & \sin^{-1}\left(\sin\frac{5\pi}{6}\right) = \sin^{-1}\left(\sin\left(\pi-\frac{\pi}{6}\right)\right) = \sin^{-1}\left(\sin\frac{\pi}{6}\right) = \frac{\pi}{6} \end{aligned}")
           ],
           [
               b("In (iii), «\\frac{5\\pi}{6} \\notin \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]», so we use «\\sin(\\pi - \\theta) = \\sin\\theta» to fold it into the principal branch.",
                 "(iii)-ல் «\\frac{5\\pi}{6}» முதன்மை வரம்பிற்குள் இல்லாததால் «\\sin(\\pi - \\pi/6) = \\sin(\\pi/6)» என மாற்றி «\\frac{\\pi}{6}» பெறுகிறோம்.")
           ],
           b("(i) «\\dfrac{\\pi}{4}», (ii) «-\\dfrac{\\pi}{3}», (iii) «\\dfrac{\\pi}{6}».",
             "(i) «\\dfrac{\\pi}{4}», (ii) «-\\dfrac{\\pi}{3}», (iii) «\\dfrac{\\pi}{6}».")),

        # Example 4.4
        ex(4,
           [b("Find the domain of «\\sin^{-1}(2 - 3x^2)»",
              "«\\sin^{-1}(2 - 3x^2)»-ன் சார்பகத்தைக் காண்க.")],
           [
               b("The domain of «\\sin^{-1} u» is «-1 \\le u \\le 1», so require «-1 \\le 2 - 3x^2 \\le 1».",
                 "«\\sin^{-1} u»-ன் சார்பகம் «-1 \\le u \\le 1» என்பதால் «-1 \\le 2 - 3x^2 \\le 1».",
                 r"-3 \le -3x^2 \le -1 \implies \frac{1}{3} \le x^2 \le 1 \implies \frac{1}{\sqrt{3}} \le |x| \le 1"),
               b("Write «|x| \\in \\left[\\frac{1}{\\sqrt{3}}, 1\\right]» as a union of two intervals.",
                 "«\\frac{1}{\\sqrt{3}} \\le |x| \\le 1»-ஐ இடைவெளிகளின் சேர்ப்பாக எழுதுக.",
                 r"x \in \left[-1, -\frac{1}{\sqrt{3}}\right] \cup \left[\frac{1}{\sqrt{3}}, 1\right]")
           ],
           [
               b("Check endpoints: at «x = \\pm 1», «2 - 3(1) = -1»; at «x = \\pm 1/\\sqrt{3}», «2 - 3(1/3) = 1».",
                 "சரிபார்ப்பு: «x = \\pm 1»-ல் மதிப்பு «-1»; «x = \\pm 1/\\sqrt{3}»-ல் மதிப்பு «1».")
           ],
           b("The domain is", "சார்பகம்", r"\left[-1, -\frac{1}{\sqrt{3}}\right] \cup \left[\frac{1}{\sqrt{3}}, 1\right]")),

        # Example 4.5
        ex(5,
           [b("Find the principal value of «\\cos^{-1}\\left(\\dfrac{\\sqrt{3}}{2}\\right)».",
              "«\\cos^{-1}\\left(\\dfrac{\\sqrt{3}}{2}\\right)»-ன் முதன்மை மதிப்பைக் காண்க.")],
           [
               b("Let «\\cos^{-1}\\left(\\frac{\\sqrt{3}}{2}\\right) = y», so «\\cos y = \\frac{\\sqrt{3}}{2}» with «y \\in [0, \\pi]».",
                 "«\\cos^{-1}\\left(\\frac{\\sqrt{3}}{2}\\right) = y» என்க; «y \\in [0, \\pi]».",
                 r"\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} \implies y = \frac{\pi}{6}")
           ],
           [
               b("The principal branch of «\\cos^{-1}» is «[0, \\pi]», and «\\frac{\\pi}{6} \\in [0, \\pi]».",
                 "«\\cos^{-1}»-ன் முதன்மை வீச்சு «[0, \\pi]» ஆகும்.")
           ],
           b("The principal value is", "முதன்மை மதிப்பு", r"\frac{\pi}{6}")),

        # Example 4.6
        ex(6,
           [b("Find (i) «\\cos^{-1}\\left(-\\dfrac{1}{\\sqrt{2}}\\right)» (ii) «\\cos^{-1}\\left(\\cos\\left(-\\dfrac{\\pi}{3}\\right)\\right)» (iii) «\\cos^{-1}\\left(\\cos\\left(\\dfrac{7\\pi}{6}\\right)\\right)»",
              "மதிப்பு காண்க (i) «\\cos^{-1}\\left(-\\dfrac{1}{\\sqrt{2}}\\right)» (ii) «\\cos^{-1}\\left(\\cos\\left(-\\dfrac{\\pi}{3}\\right)\\right)» (iii) «\\cos^{-1}\\left(\\cos\\left(\\dfrac{7\\pi}{6}\\right)\\right)»")],
           [
               b("Use the principal range «[0, \\pi]» of «\\cos^{-1}».",
                 "«\\cos^{-1}»-ன் முதன்மை வீச்சு «[0, \\pi]»-ஐப் பயன்படுத்துக.",
                 r"\begin{aligned} \text{(i) } & \cos^{-1}\left(-\frac{1}{\sqrt{2}}\right) = \pi - \frac{\pi}{4} = \frac{3\pi}{4} \in [0, \pi] \\ \text{(ii) } & \cos^{-1}\left(\cos\left(-\frac{\pi}{3}\right)\right) = \cos^{-1}\left(\cos\frac{\pi}{3}\right) = \frac{\pi}{3} \in [0, \pi] \\ \text{(iii) } & \cos^{-1}\left(\cos\frac{7\pi}{6}\right) = \cos^{-1}\left(\cos\left(2\pi - \frac{5\pi}{6}\right)\right) = \cos^{-1}\left(\cos\frac{5\pi}{6}\right) = \frac{5\pi}{6} \end{aligned}")
           ],
           [
               b("Notice that «\\cos(-\\theta) = \\cos\\theta» and «\\cos(2\\pi - \\theta) = \\cos\\theta» fold angles into «[0, \\pi]».",
                 "«\\cos(-\\theta) = \\cos\\theta» மற்றும் «\\cos(2\\pi - \\theta) = \\cos\\theta» பயன்படுத்தி கோணங்களை «[0, \\pi]»-க்குள் கொண்டுவரலாம்.")
           ],
           b("(i) «\\dfrac{3\\pi}{4}», (ii) «\\dfrac{\\pi}{3}», (iii) «\\dfrac{5\\pi}{6}».",
             "(i) «\\dfrac{3\\pi}{4}», (ii) «\\dfrac{\\pi}{3}», (iii) «\\dfrac{5\\pi}{6}».")),

        # Example 4.7
        ex(7,
           [b(r"Find the domain of «\cos^{-1}\left(\dfrac{2+\sin x}{3}\right)».",
              r"«\cos^{-1}\left(\dfrac{2+\sin x}{3}\right)»-ன் சார்பகம் காண்க.")],
           [
               b("The domain of «\\cos^{-1} u» is «-1 \\le u \\le 1», so require «-1 \\le \\dfrac{2+\\sin x}{3} \\le 1».",
                 "«\\cos^{-1} u»-ன் சார்பகம் «-1 \\le u \\le 1» என்பதால்:",
                 r"-3 \le 2 + \sin x \le 3 \implies -5 \le \sin x \le 1"),
               b("Since «-1 \\le \\sin x \\le 1» holds for every real number «x», the inequality «-5 \\le \\sin x \\le 1» is satisfied for all «x \\in \\mathbb{R}».",
                 "எல்லா மெய் எண் «x»-க்கும் «-1 \\le \\sin x \\le 1» என்பதால் «-5 \\le \\sin x \\le 1» என்பது அனைத்து «x \\in \\mathbb{R}»-க்கும் உண்மையாகும்.")
           ],
           [
               b("Textbook note (EN p.142 / TA p.156): The 2025 printed textbook reduces «-5 \\le \\sin x \\le 1» to «-1 \\le \\sin x \\le 1» and then writes «-\\frac{\\pi}{2} \\le x \\le \\frac{\\pi}{2}». Mathematically, «\\sin x \\in [-1, 1]» holds for all «x \\in \\mathbb{R}», so the true maximal real domain is «(-\\infty, \\infty)» (or «\\mathbb{R}»), not «[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]».",
                 "பாடநூல் குறிப்பு (EN ப.142 / TA ப.156): 2025 பாடநூலில் «-1 \\le \\sin x \\le 1»-லிருந்து «[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]» என எழுதப்பட்டுள்ளது. ஆனால் அனைத்து மெய் எண் «x \\in \\mathbb{R}»-க்கும் «-1 \\le \\sin x \\le 1» பொருந்தும் என்பதால் சரியான சார்பகம் «\\mathbb{R}» ஆகும்.")
           ],
           b("All real numbers «\\mathbb{R}» (printed textbook states «\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]»; see note).",
             "அனைத்து மெய் எண்கள் «\\mathbb{R}» (பாடநூலில் «\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]» என அச்சிடப்பட்டுள்ளது; குறிப்பைக் காண்க).")),

        # Example 4.8
        ex(8,
           [b("Find the principal value of «\\tan^{-1}(\\sqrt{3})».",
              "முதன்மை மதிப்பு காண்க: «\\tan^{-1}(\\sqrt{3})».")],
           [
               b("Let «\\tan^{-1}(\\sqrt{3}) = y», so «\\tan y = \\sqrt{3}» with «y \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)».",
                 "«\\tan^{-1}(\\sqrt{3}) = y» என்க; «y \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)».",
                 r"\tan\frac{\pi}{3} = \sqrt{3} \implies y = \frac{\pi}{3}")
           ],
           [
               b("The open interval «\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)» is the principal range of «\\tan^{-1}».",
                 "«\\tan^{-1}»-ன் முதன்மை வீச்சு திறந்த இடைவெளி «\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)» ஆகும்.")
           ],
           b("The principal value is", "முதன்மை மதிப்பு", r"\frac{\pi}{3}")),

        # Example 4.9
        ex(9,
           [b("Find (i) «\\tan^{-1}(-\\sqrt{3})» (ii) «\\tan^{-1}\\left(\\tan\\dfrac{3\\pi}{5}\\right)» (iii) «\\tan(\\tan^{-1}(2019))»",
              "மதிப்பு காண்க (i) «\\tan^{-1}(-\\sqrt{3})» (ii) «\\tan^{-1}\\left(\\tan\\dfrac{3\\pi}{5}\\right)» (iii) «\\tan(\\tan^{-1}(2019))»")],
           [
               b("Use «\\tan^{-1} : \\mathbb{R} \\to \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)» and period «\\pi» of «\\tan».",
                 "«\\tan^{-1}»-ன் முதன்மை வீச்சு «\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)» மற்றும் «\\tan»-ன் கால அளவு «\\pi» பயன்படுத்துக.",
                 r"\begin{aligned} \text{(i) } & \tan^{-1}(-\sqrt{3}) = -\frac{\pi}{3} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \\ \text{(ii) } & \tan\frac{3\pi}{5} = \tan\left(\frac{3\pi}{5}-\pi\right) = \tan\left(-\frac{2\pi}{5}\right) \implies \tan^{-1}\left(\tan\frac{3\pi}{5}\right) = -\frac{2\pi}{5} \\ \text{(iii) } & \tan(\tan^{-1}(2019)) = 2019 \quad (\text{since } 2019 \in \mathbb{R}) \end{aligned}")
           ],
           [
               b("For any «x \\in \\mathbb{R}», «\\tan(\\tan^{-1} x) = x» holds globally without restriction, whereas «\\tan^{-1}(\\tan\\theta) = \\theta» holds only for «\\theta \\in (-\\pi/2, \\pi/2)».",
                 "«\\tan(\\tan^{-1} x) = x» அனைத்து மெய் «x»-க்கும் பொருந்தும்; ஆனால் «\\tan^{-1}(\\tan\\theta) = \\theta» என்பது «(-\\pi/2, \\pi/2)»-ல் மட்டுமே பொருந்தும்.")
           ],
           b("(i) «-\\dfrac{\\pi}{3}», (ii) «-\\dfrac{2\\pi}{5}», (iii) «2019».",
             "(i) «-\\dfrac{\\pi}{3}», (ii) «-\\dfrac{2\\pi}{5}», (iii) «2019».")),

        # Example 4.10
        ex(10,
           [b("Find the value of «\\tan^{-1}(-1) + \\cos^{-1}\\left(\\dfrac{1}{2}\\right) + \\sin^{-1}\\left(-\\dfrac{1}{2}\\right)».",
              "மதிப்பு காண்க «\\tan^{-1}(-1) + \\cos^{-1}\\left(\\dfrac{1}{2}\\right) + \\sin^{-1}\\left(-\\dfrac{1}{2}\\right)».")],
           [
               b("Evaluate each principal value separately within its principal branch.",
                 "ஒவ்வொரு முதன்மை மதிப்பையும் தனித்தனியே காண்க.",
                 r"\tan^{-1}(-1) = -\frac{\pi}{4}, \quad \cos^{-1}\left(\frac{1}{2}\right) = \frac{\pi}{3}, \quad \sin^{-1}\left(-\frac{1}{2}\right) = -\frac{\pi}{6}"),
               b("Add the three angles.",
                 "மூன்று கோணங்களையும் கூட்டுக.",
                 r"-\frac{\pi}{4} + \frac{\pi}{3} - \frac{\pi}{6} = \frac{-3\pi + 4\pi - 2\pi}{12} = -\frac{\pi}{12}")
           ],
           [
               b("Check each branch: «-\\frac{\\pi}{4} \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})», «\\frac{\\pi}{3} \\in [0, \\pi]», «-\\frac{\\pi}{6} \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]».",
                 "மூன்று கோணங்களும் அவற்றின் முதன்மை வீச்சுகளுக்குள் உள்ளன.")
           ],
           b("The value is", "மதிப்பு", r"-\frac{\pi}{12}")),

        # Example 4.11
        ex(11,
           [b("Prove that «\\tan(\\sin^{-1} x) = \\dfrac{x}{\\sqrt{1 - x^2}}», «-1 < x < 1».",
              "நிரூபி «\\tan(\\sin^{-1} x) = \\dfrac{x}{\\sqrt{1 - x^2}}», «-1 < x < 1».")],
           [
               b("Let «\\theta = \\sin^{-1} x», so «\\sin\\theta = x» and «\\theta \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)» (since «|x| < 1»).",
                 "«\\theta = \\sin^{-1} x» என்க; «-1 < x < 1» என்பதால் «\\theta \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)»."),
               b("On «\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)», «\\cos\\theta > 0», so «\\cos\\theta = \\sqrt{1 - \\sin^2\\theta} = \\sqrt{1 - x^2}».",
                 "«\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)»-ல் «\\cos\\theta > 0» என்பதால் «\\cos\\theta = \\sqrt{1 - x^2}».",
                 r"\tan(\sin^{-1} x) = \tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{x}{\sqrt{1 - x^2}}")
           ],
           [
               b("The strict inequality «-1 < x < 1» excludes «x = \\pm 1» where the denominator «\\sqrt{1-x^2}» vanishes.",
                 "«-1 < x < 1» என்பதால் பகுதி «\\sqrt{1-x^2}» பூச்சியமாகாது.")
           ],
           b("Proved:", "நிறுவப்பட்டது:", r"\tan(\sin^{-1} x) = \frac{x}{\sqrt{1 - x^2}},\; -1 < x < 1")),

        # Example 4.12
        ex(12,
           [b("Find the principal value of (i) «\\operatorname{cosec}^{-1}(-1)» (ii) «\\sec^{-1}(-2)».",
              "முதன்மை மதிப்பு காண்க (i) «\\operatorname{cosec}^{-1}(-1)» (ii) «\\sec^{-1}(-2)»")],
           [
               b("(i) The principal range of «\\operatorname{cosec}^{-1}» is «\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\setminus \\{0\\}». Since «\\operatorname{cosec}(-\\frac{\\pi}{2}) = -1», «\\operatorname{cosec}^{-1}(-1) = -\\frac{\\pi}{2}».",
                 "(i) «\\operatorname{cosec}^{-1}»-ன் முதன்மை வீச்சு «\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\setminus \\{0\\}»; எனவே «\\operatorname{cosec}^{-1}(-1) = -\\frac{\\pi}{2}»."),
               b("(ii) The principal range of «\\sec^{-1}» is «[0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}». «\\sec y = -2 \\implies \\cos y = -\\frac{1}{2} \\implies y = \\frac{2\\pi}{3}».",
                 "(ii) «\\sec^{-1}»-ன் முதன்மை வீச்சு «[0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}»; «\\cos y = -\\frac{1}{2} \\implies y = \\frac{2\\pi}{3}».")
           ],
           [
               b("Always keep «0» excluded from «\\operatorname{cosec}^{-1}» and «\\frac{\\pi}{2}» excluded from «\\sec^{-1}».",
                 "«\\operatorname{cosec}^{-1}»-ல் «0»-ம், «\\sec^{-1}»-ல் «\\frac{\\pi}{2}»-ம் தவிர்க்கப்பட வேண்டும்.")
           ],
           b("(i) «-\\dfrac{\\pi}{2}», (ii) «\\dfrac{2\\pi}{3}».",
             "(i) «-\\dfrac{\\pi}{2}», (ii) «\\dfrac{2\\pi}{3}».")),

        # Example 4.13
        ex(13,
           [b("Find the value of «\\sec^{-1}\\left(-\\dfrac{2\\sqrt{3}}{3}\\right)».",
              "«\\sec^{-1}\\left(-\\dfrac{2\\sqrt{3}}{3}\\right)» ன் மதிப்பு காண்க.")],
           [
               b("Let «\\theta = \\sec^{-1}\\left(-\\frac{2\\sqrt{3}}{3}\\right)» with «\\theta \\in [0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}».",
                 "«\\theta = \\sec^{-1}\\left(-\\frac{2\\sqrt{3}}{3}\\right)» என்க; «\\theta \\in [0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}».",
                 r"\sec\theta = -\frac{2}{\sqrt{3}} \implies \cos\theta = -\frac{\sqrt{3}}{2} = \cos\left(\pi - \frac{\pi}{6}\right) = \cos\frac{5\pi}{6} \implies \theta = \frac{5\pi}{6}")
           ],
           [
               b("Check: «\\frac{5\\pi}{6} \\in [0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}» and «\\sec(5\\pi/6) = -2/\\sqrt{3} = -2\\sqrt{3}/3».",
                 "சரிபார்ப்பு: «\\frac{5\\pi}{6} \\in [0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}».")
           ],
           b("The value is", "மதிப்பு", r"\frac{5\pi}{6}")),

        # Example 4.14
        ex(14,
           [b("If «\\cot^{-1}\\left(\\dfrac{1}{7}\\right) = \\theta», find the value of «\\cos\\theta».",
              "«\\cot^{-1}\\left(\\dfrac{1}{7}\\right) = \\theta», எனில், «\\cos\\theta» மதிப்பு காண்க.")],
           [
               b("Since «\\cot^{-1} x \\in (0, \\pi)» and «\\cot\\theta = \\frac{1}{7} > 0», «\\theta» is acute («\\theta \\in (0, \\frac{\\pi}{2})») with «\\tan\\theta = 7».",
                 "«\\cot\\theta = \\frac{1}{7} > 0» என்பதால் «\\theta» குறுங்கோணம் மற்றும் «\\tan\\theta = 7»."),
               b("In a right triangle with opposite «7» and adjacent «1», the hypotenuse is «\\sqrt{1^2+7^2} = \\sqrt{50} = 5\\sqrt{2}».",
                 "எதிர்ப்பக்கம் «7», அடுத்துள்ள பக்கம் «1» எனில் கர்ணம் «\\sqrt{50} = 5\\sqrt{2}».",
                 r"\cos\theta = \frac{1}{5\sqrt{2}}")
           ],
           [
               b("Because «\\cot\\theta > 0» and «\\theta \\in (0, \\pi)», «\\theta» must lie in Quadrant I, so «\\cos\\theta > 0».",
                 "«\\theta» முதல் காற்பகுதியில் உள்ளதால் «\\cos\\theta > 0».")
           ],
           b("The value is", "மதிப்பு", r"\cos\theta = \frac{1}{5\sqrt{2}}"),
           figure=fig("ex4-14-triangle.svg",
                      "Right triangle with angle θ, adjacent side 1, opposite side 7, and hypotenuse 5√2.",
                      "கோணம் θ, அடுத்துள்ள பக்கம் 1, எதிர்ப்பக்கம் 7, கர்ணம் 5√2 கொண்ட செங்கோண முக்கோணம்.",
                      "Reference right triangle for cot θ = 1/7.",
                      "cot θ = 1/7-க்கான செங்கோண முக்கோணம்.")),

        # Example 4.15
        ex(15,
           [b("Show that «\\cot^{-1}\\left(\\dfrac{1}{\\sqrt{x^2 - 1}}\\right) = \\sec^{-1} x», «|x| > 1».",
              "«\\cot^{-1}\\left(\\dfrac{1}{\\sqrt{x^2 - 1}}\\right) = \\sec^{-1} x», «|x| > 1». எனக் காட்டுக.")],
           [
               b("Let «\\alpha = \\cot^{-1}\\left(\\frac{1}{\\sqrt{x^2-1}}\\right)», so «\\cot\\alpha = \\frac{1}{\\sqrt{x^2-1}} > 0» and «\\alpha \\in (0, \\frac{\\pi}{2})» is acute.",
                 "«\\alpha = \\cot^{-1}\\left(\\frac{1}{\\sqrt{x^2-1}}\\right)» என்க; «\\alpha» குறுங்கோணம்."),
               b("Construct a right triangle with adjacent «1» and opposite «\\sqrt{x^2-1}» (for «x > 1», hypotenuse «x»).",
                 "அடுத்துள்ள பக்கம் «1», எதிர்ப்பக்கம் «\\sqrt{x^2-1}» கொண்ட செங்கோண முக்கோணத்தில் கர்ணம் «|x|» ஆகும். «x > 1» எனில் இது «x» ஆகும்.",
                 r"\sec\alpha = \frac{x}{1} = x \implies \alpha = \sec^{-1} x \quad (x > 1)")
           ],
           [
               b("Note on sign for «x < -1»: For «x > 1», both sides lie in «(0, \\frac{\\pi}{2})» and are equal. For «x < -1», «\\cot^{-1}(1/\\sqrt{x^2-1}) \\in (0, \\frac{\\pi}{2})» whereas «\\sec^{-1} x \\in (\\frac{\\pi}{2}, \\pi)» (they satisfy «\\cot^{-1}(1/\\sqrt{x^2-1}) = \\pi - \\sec^{-1} x» if «x < -1»). The textbook derives the acute-angle case «x > 1».",
                 "குறிப்பு: «x > 1» எனில் இரு பக்கமும் «(0, \\frac{\\pi}{2})»-ல் சமமாகும். «x < -1» எனில் «\\sec^{-1} x \\in (\\frac{\\pi}{2}, \\pi)» ஆகும். இந்நிலையில் இடப்பக்கம் «\\pi - \\sec^{-1} x» ஆகும். பாடநூலின் சமன்பாடு «x > 1» எனில் மட்டுமே பொருந்தும்.")
           ],
           b("Shown for «x > 1»:", "நிறுவப்பட்டது («x > 1»):", r"\cot^{-1}\left(\frac{1}{\sqrt{x^2-1}}\right) = \sec^{-1} x"),
           figure=fig("ex4-15-triangle.svg",
                      "Right triangle with angle α, adjacent side 1, opposite side √(x²-1), and hypotenuse x.",
                      "கோணம் α, அடுத்துள்ள பக்கம் 1, எதிர்ப்பக்கம் √(x²-1), கர்ணம் x கொண்ட செங்கோண முக்கோணம்.",
                      "Reference right triangle for x > 1 and cot α = 1/√(x²-1).",
                      "x > 1 எனில் cot α = 1/√(x²-1)-க்கான செங்கோண முக்கோணம்.")),

        # Example 4.16
        ex(16,
           [b("Prove that «\\dfrac{\\pi}{2} \\le \\sin^{-1} x + 2\\cos^{-1} x \\le \\dfrac{3\\pi}{2}».",
              "«\\dfrac{\\pi}{2} \\le \\sin^{-1} x + 2\\cos^{-1} x \\le \\dfrac{3\\pi}{2}» என நிறுவுக.")],
           [
               b("Use the identity «\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}» for «x \\in [-1, 1]».",
                 "«\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}» என்ற முற்றொருமையைப் பயன்படுத்துக.",
                 r"\sin^{-1} x + 2\cos^{-1} x = (\sin^{-1} x + \cos^{-1} x) + \cos^{-1} x = \frac{\pi}{2} + \cos^{-1} x"),
               b("Apply «0 \\le \\cos^{-1} x \\le \\pi» and add «\\frac{\\pi}{2}» throughout.",
                 "«0 \\le \\cos^{-1} x \\le \\pi» என்பதில் அனைத்துப் பக்கமும் «\\frac{\\pi}{2}» கூட்டுக.",
                 r"\frac{\pi}{2} \le \frac{\pi}{2} + \cos^{-1} x \le \frac{3\pi}{2} \implies \frac{\pi}{2} \le \sin^{-1} x + 2\cos^{-1} x \le \frac{3\pi}{2}")
           ],
           [
               b("The minimum «\\frac{\\pi}{2}» occurs at «x = 1» and the maximum «\\frac{3\\pi}{2}» occurs at «x = -1».",
                 "குறைந்தபட்சம் «\\frac{\\pi}{2}» என்பது «x = 1»-லும், அதிகபட்சம் «\\frac{3\\pi}{2}» என்பது «x = -1»-லும் கிடைக்கும்.")
           ],
           b("Proved:", "நிறுவப்பட்டது:", r"\frac{\pi}{2} \le \sin^{-1} x + 2\cos^{-1} x \le \frac{3\pi}{2}")),

        # Example 4.17
        ex(17,
           [b("Simplify (i) «\\cos^{-1}\\left(\\cos\\left(\\dfrac{13\\pi}{3}\\right)\\right)» (ii) «\\tan^{-1}\\left(\\tan\\left(\\dfrac{3\\pi}{4}\\right)\\right)» (iii) «\\sec^{-1}\\left(\\sec\\left(\\dfrac{5\\pi}{3}\\right)\\right)» (iv) «\\sin^{-1}[\\sin 10]»",
              "சுருக்குக (i) «\\cos^{-1}\\left(\\cos\\left(\\dfrac{13\\pi}{3}\\right)\\right)» (ii) «\\tan^{-1}\\left(\\tan\\left(\\dfrac{3\\pi}{4}\\right)\\right)» (iii) «\\sec^{-1}\\left(\\sec\\left(\\dfrac{5\\pi}{3}\\right)\\right)» (iv) «\\sin^{-1}[\\sin 10]»")],
           [
               b("Fold each angle into the principal range of its inverse function.",
                 "ஒவ்வொரு கோணத்தையும் முதன்மை வீச்சிற்குள் கொண்டுவருக.",
                 r"\begin{aligned} \text{(i) } & \cos\frac{13\pi}{3} = \cos\left(4\pi+\frac{\pi}{3}\right) = \cos\frac{\pi}{3} \implies \cos^{-1}\left(\cos\frac{13\pi}{3}\right) = \frac{\pi}{3} \in [0,\pi] \\ \text{(ii) } & \tan\frac{3\pi}{4} = \tan\left(\pi-\frac{\pi}{4}\right) = \tan\left(-\frac{\pi}{4}\right) \implies \tan^{-1}\left(\tan\frac{3\pi}{4}\right) = -\frac{\pi}{4} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \\ \text{(iii) } & \sec\frac{5\pi}{3} = \sec\left(2\pi-\frac{\pi}{3}\right) = \sec\frac{\pi}{3} \implies \sec^{-1}\left(\sec\frac{5\pi}{3}\right) = \frac{\pi}{3} \in [0,\pi]\setminus\left\{\frac{\pi}{2}\right\} \\ \text{(iv) } & \sin 10 = \sin(3\pi + (10-3\pi)) = -\sin(10-3\pi) = \sin(3\pi-10) \implies \sin^{-1}[\sin 10] = 3\pi - 10 \in \left[-\frac{\\pi}{2}, \frac{\\pi}{2}\right] \end{aligned}")
           ],
           [
               b("In (iv), «10» is in radians («3\\pi \\approx 9.425», so «3\\pi - 10 \\approx -0.575 \\in [-1.571, 1.571]»).",
                 "(iv)-ல் «10» ரேடியனில் உள்ளது; «3\\pi - 10 \\approx -0.575» என்பது «[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]»-க்குள் உள்ளது.")
           ],
           b("(i) «\\dfrac{\\pi}{3}», (ii) «-\\dfrac{\\pi}{4}», (iii) «\\dfrac{\\pi}{3}», (iv) «3\\pi - 10».",
             "(i) «\\dfrac{\\pi}{3}», (ii) «-\\dfrac{\\pi}{4}», (iii) «\\dfrac{\\pi}{3}», (iv) «3\\pi - 10».")),

        # Example 4.18
        ex(18,
           [b("Find the value of (i) «\\sin\\left[\\dfrac{\\pi}{3} - \\sin^{-1}\\left(-\\dfrac{1}{2}\\right)\\right]» (ii) «\\cos\\left[\\dfrac{1}{2}\\cos^{-1}\\left(\\dfrac{1}{8}\\right)\\right]» (iii) «\\tan\\left[\\dfrac{1}{2}\\sin^{-1}\\left(\\dfrac{2a}{1+a^2}\\right) + \\dfrac{1}{2}\\cos^{-1}\\left(\\dfrac{1-a^2}{1+a^2}\\right)\\right]».",
              "மதிப்பு காண்க (i) «\\sin\\left[\\dfrac{\\pi}{3} - \\sin^{-1}\\left(-\\dfrac{1}{2}\\right)\\right]» (ii) «\\cos\\left[\\dfrac{1}{2}\\cos^{-1}\\left(\\dfrac{1}{8}\\right)\\right]» (iii) «\\tan\\left[\\dfrac{1}{2}\\sin^{-1}\\left(\\dfrac{2a}{1+a^2}\\right) + \\dfrac{1}{2}\\cos^{-1}\\left(\\dfrac{1-a^2}{1+a^2}\\right)\\right]».")],
           [
               b("(i) Substitute «\\sin^{-1}(-\\frac{1}{2}) = -\\frac{\\pi}{6}».",
                 "(i) «\\sin^{-1}(-\\frac{1}{2}) = -\\frac{\\pi}{6}» எனப் பிரதியிடுக.",
                 r"\sin\left[\frac{\pi}{3} - \left(-\frac{\pi}{6}\right)\right] = \sin\left(\frac{\pi}{2}\right) = 1"),
               b("(ii) Let «\\theta = \\cos^{-1}\\left(\\frac{1}{8}\\right) \\in [0, \\pi]», so «\\cos\\theta = \\frac{1}{8}» and «\\frac{\\theta}{2} \\in [0, \\frac{\\pi}{2}]» («\\cos\\frac{\\theta}{2} > 0»).",
                 "(ii) «\\theta = \\cos^{-1}\\left(\\frac{1}{8}\\right)» எனக் கொண்டு «2\\cos^2\\frac{\\theta}{2} - 1 = \\cos\\theta» பயன்படுத்துக.",
                 r"2\cos^2\frac{\theta}{2} - 1 = \frac{1}{8} \implies \cos^2\frac{\theta}{2} = \frac{9}{16} \implies \cos\frac{\theta}{2} = \frac{3}{4}"),
               b(r"(iii) Set «t=2\tan^{-1}a», so «-\pi<t<\pi». The two inputs are «\sin t» and «\cos t». The principal value of «\cos^{-1}(\cos t)» is «|t|».",
                 r"(iii) «t=2\tan^{-1}a» என்க. எனவே «-\pi<t<\pi». இரு உள்ளீடுகளும் «\sin t», «\cos t» ஆகும். «\cos^{-1}(\cos t)=|t|»."),
               b(r"For «-1\le a\le1», «\sin^{-1}(\sin t)=t». The angle inside the tangent is «(t+|t|)/2». It is zero for negative «a» and equals «t» for positive «a».",
                 r"«-1\le a\le1» எனில் «\sin^{-1}(\sin t)=t». எனவே தொடுகோணச் சார்பின் கோணம் «(t+|t|)/2». «a» குறை எண் எனில் இது பூச்சியம்; மிகை எண் எனில் «t»."),
               b(r"For «a>1» the principal sine angle is «\pi-t», giving a final angle of «\pi/2». For «a<-1» it is «-\pi-t», giving «-\pi/2-t».",
                 r"«a>1» எனில் முதன்மைக் கோணம் «\pi-t» என்பதால் இறுதிக் கோணம் «\pi/2». «a<-1» எனில் முதன்மைக் கோணம் «-\pi-t» என்பதால் இறுதிக் கோணம் «-\pi/2-t».")
           ],
           [b(r"Use «\tan t=2a/(1-a^2)» where defined. In the negative outer interval «\tan(-\pi/2-t)=\cot t». At «a=1», the tangent is undefined.",
              r"வரையறுக்கப்படும் இடங்களில் «\tan t=2a/(1-a^2)». «a<-1» எனில் «\tan(-\pi/2-t)=\cot t». «a=1» எனில் தொடுகோணச் சார்பு வரையறுக்கப்படவில்லை.")],
           b(r"(i) «1». (ii) «\dfrac{3}{4}». (iii) For «a\ge1» the expression is undefined. Otherwise its value is",
             r"(i) «1». (ii) «\dfrac{3}{4}». (iii) «a\ge1» எனில் மதிப்பு வரையறுக்கப்படவில்லை. ஏனைய மதிப்புகளுக்கு விடை",
             r"\begin{cases}\dfrac{1-a^2}{2a}, & a<-1,\\ 0, & -1\le a\le0,\\ \dfrac{2a}{1-a^2}, & 0<a<1.\end{cases}")),

        # Example 4.19
        ex(19,
           [b("Prove that «\\tan(\\cos^{-1} x) = \\dfrac{\\sqrt{1 - x^2}}{x}» for «|x| < 1, x \\neq 0»",
              "நிரூபிக்க «\\tan(\\cos^{-1} x) = \\dfrac{\\sqrt{1 - x^2}}{x}». இங்கு «|x| < 1, x \\neq 0».")],
           [
               b("Let «\\theta = \\cos^{-1} x \\in (0, \\pi) \\setminus \\{\\frac{\\pi}{2}\\}», so «\\cos\\theta = x» and «\\sin\\theta > 0».",
                 "«\\theta = \\cos^{-1} x» என்க; «\\theta \\in (0, \\pi)» என்பதால் «\\sin\\theta > 0».",
                 r"\tan(\cos^{-1} x) = \tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{\sqrt{1 - \cos^2\theta}}{\cos\theta} = \frac{\sqrt{1 - x^2}}{x}")
           ],
           [
               b("Because «\\theta \\in (0, \\pi)», «\\sin\\theta = +\\sqrt{1-x^2}» is always positive, while «x = \\cos\\theta» carries the sign.",
                 "«\\theta \\in (0, \\pi)» என்பதால் «\\sin\\theta» எப்போதும் மிகை; «x = \\cos\\theta» குறியைத் தருகிறது.")
           ],
           b("Proved:", "நிறுவப்பட்டது:", r"\tan(\cos^{-1} x) = \frac{\sqrt{1 - x^2}}{x},\; |x| < 1,\; x \neq 0")),

        # Example 4.20
        ex(20,
           [b("Evaluate «\\sin\\left[\\sin^{-1}\\left(\\dfrac{3}{5}\\right) + \\sec^{-1}\\left(\\dfrac{5}{4}\\right)\\right]»",
              "மதிப்பிடுக «\\sin\\left[\\sin^{-1}\\left(\\dfrac{3}{5}\\right) + \\sec^{-1}\\left(\\dfrac{5}{4}\\right)\\right]»")],
           [
               b("Convert «\\sec^{-1}\\left(\\frac{5}{4}\\right)» to «\\sin^{-1}».",
                 "«\\sec^{-1}\\left(\\frac{5}{4}\\right)»-ஐ «\\sin^{-1}» வடிவிற்கு மாற்றுக.",
                 r"\sec\theta = \frac{5}{4} \implies \cos\theta = \frac{4}{5} \implies \sin\theta = \frac{3}{5} \implies \sec^{-1}\left(\frac{5}{4}\right) = \sin^{-1}\left(\frac{3}{5}\right)"),
               b("Use «2\\sin^{-1} x = \\sin^{-1}(2x\\sqrt{1-x^2})» since «\\frac{3}{5} \\le \\frac{1}{\\sqrt{2}}».",
                 "«\\frac{3}{5} \\le \\frac{1}{\\sqrt{2}}» என்பதால் «2\\sin^{-1} x = \\sin^{-1}(2x\\sqrt{1-x^2})» பயன்படுத்துக.",
                 r"\sin\left[2\sin^{-1}\left(\frac{3}{5}\right)\right] = \sin\left[\sin^{-1}\left(2\cdot\frac{3}{5}\cdot\frac{4}{5}\right)\right] = \sin\left(\sin^{-1}\frac{24}{25}\right) = \frac{24}{25}")
           ],
           [
               b("Check: «\\frac{3}{5} = 0.6 < \\frac{1}{\\sqrt{2}} \\approx 0.707», so the double-angle «\\sin^{-1}» identity applies directly.",
                 "«0.6 < 0.707» என்பதால் «2\\sin^{-1} x» சூத்திரம் நேரடியாகப் பொருந்தும்.")
           ],
           b("The value is", "மதிப்பு", r"\frac{24}{25}")),

        # Example 4.21
        ex(21,
           [b("Prove that (i) «\\tan^{-1}\\dfrac{1}{2} + \\tan^{-1}\\dfrac{1}{3} = \\dfrac{\\pi}{4}» (ii) «2\\tan^{-1}\\dfrac{1}{2} + \\tan^{-1}\\dfrac{1}{7} = \\tan^{-1}\\dfrac{31}{17}»",
              "நிரூபிக்க (i) «\\tan^{-1}\\dfrac{1}{2} + \\tan^{-1}\\dfrac{1}{3} = \\dfrac{\\pi}{4}» (ii) «2\\tan^{-1}\\dfrac{1}{2} + \\tan^{-1}\\dfrac{1}{7} = \\tan^{-1}\\dfrac{31}{17}»")],
           [
               b("(i) Since «\\frac{1}{2}\\cdot\\frac{1}{3} = \\frac{1}{6} < 1», apply «\\tan^{-1} x + \\tan^{-1} y = \\tan^{-1}\\dfrac{x+y}{1-xy}».",
                 "(i) «xy = \\frac{1}{6} < 1» என்பதால் «\\tan^{-1} x + \\tan^{-1} y» சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\tan^{-1}\frac{1}{2} + \tan^{-1}\frac{1}{3} = \tan^{-1}\left(\frac{\frac{1}{2}+\frac{1}{3}}{1-\frac{1}{6}}\right) = \tan^{-1}(1) = \frac{\pi}{4}"),
               b("(ii) Use «2\\tan^{-1} x = \\tan^{-1}\\dfrac{2x}{1-x^2}» («|x| < 1»), then add «\\tan^{-1}\\frac{1}{7}».",
                 "(ii) «2\\tan^{-1} x = \\tan^{-1}\\dfrac{2x}{1-x^2}» பயன்படுத்திப் பின்னர் «\\tan^{-1}\\frac{1}{7}» கூட்டுக.",
                 r"2\tan^{-1}\frac{1}{2} = \tan^{-1}\left(\frac{1}{1-\frac{1}{4}}\right) = \tan^{-1}\frac{4}{3}; \quad \tan^{-1}\frac{4}{3} + \tan^{-1}\frac{1}{7} = \tan^{-1}\left(\frac{\frac{4}{3}+\frac{1}{7}}{1-\frac{4}{21}}\right) = \tan^{-1}\frac{31}{17}")
           ],
           [
               b("In (ii), «\\frac{4}{3}\\cdot\\frac{1}{7} = \\frac{4}{21} < 1», so no «+\\pi» correction is needed.",
                 "(ii)-ல் «\\frac{4}{21} < 1» என்பதால் «+\\pi» சேர்க்கத் தேவையில்லை.")
           ],
           b("Proved: (i) «\\dfrac{\\pi}{4}» and (ii) «\\tan^{-1}\\dfrac{31}{17}».",
             "நிறுவப்பட்டது: (i) «\\dfrac{\\pi}{4}» மற்றும் (ii) «\\tan^{-1}\\dfrac{31}{17}».")),

        # Example 4.22
        ex(22,
           [b("If «\\cos^{-1} x + \\cos^{-1} y + \\cos^{-1} z = \\pi» and «0 < x, y, z < 1», show that «x^2 + y^2 + z^2 + 2xyz = 1»",
              "«\\cos^{-1} x + \\cos^{-1} y + \\cos^{-1} z = \\pi» மற்றும் «0 < x, y, z < 1», எனில் «x^2 + y^2 + z^2 + 2xyz = 1» எனக் காண்பி.")],
           [
               b("Let «\\alpha = \\cos^{-1} x» and «\\beta = \\cos^{-1} y», so «\\alpha + \\beta = \\pi - \\cos^{-1} z».",
                 "«\\alpha = \\cos^{-1} x», «\\beta = \\cos^{-1} y» எனக் கொண்டு «\\alpha + \\beta = \\pi - \\cos^{-1} z» எழுதுக."),
               b("Take cosine on both sides using «\\cos(\\pi - \\theta) = -\\cos\\theta».",
                 "இருபுறமும் கொசைன் எடுத்துச் சுருக்குக.",
                 r"\cos(\alpha+\beta) = \cos(\pi - \cos^{-1} z) \implies xy - \sqrt{1-x^2}\sqrt{1-y^2} = -z"),
               b("Rearrange as «xy + z = \\sqrt{1-x^2}\\sqrt{1-y^2}» and square both sides.",
                 "«xy + z = \\sqrt{1-x^2}\\sqrt{1-y^2}» என மாற்றி இருபுறமும் வர்க்கப்படுத்துக.",
                 r"(xy+z)^2 = (1-x^2)(1-y^2) \implies x^2y^2 + 2xyz + z^2 = 1 - x^2 - y^2 + x^2y^2 \implies x^2 + y^2 + z^2 + 2xyz = 1")
           ],
           [
               b("Notice that «x^2 y^2» cancels cleanly on both sides after squaring.",
                 "வர்க்கப்படுத்திய பிறகு இருபுறமும் «x^2 y^2» நீங்கிவிடுகிறது.")
           ],
           b("Shown:", "நிறுவப்பட்டது:", r"x^2 + y^2 + z^2 + 2xyz = 1")),

        # Example 4.23
        ex(23,
           [b("If «a_1, a_2, a_3, \\dots, a_n» is an arithmetic progression with common difference «d», prove that «\\tan\\left[\\tan^{-1}\\left(\\dfrac{d}{1+a_1 a_2}\\right) + \\tan^{-1}\\left(\\dfrac{d}{1+a_2 a_3}\\right) + \\dots + \\tan^{-1}\\left(\\dfrac{d}{1+a_n a_{n-1}}\\right)\\right] = \\dfrac{a_n - a_1}{1 + a_1 a_n}».",
              "«d»-ஐ பொது வித்தியாசமாகக் கொண்டு «a_1, a_2, a_3, \\dots, a_n» ஒரு கூட்டுத் தொடர் எனில், «\\tan\\left[\\tan^{-1}\\left(\\dfrac{d}{1+a_1 a_2}\\right) + \\tan^{-1}\\left(\\dfrac{d}{1+a_2 a_3}\\right) + \\dots + \\tan^{-1}\\left(\\dfrac{d}{1+a_n a_{n-1}}\\right)\\right] = \\dfrac{a_n - a_1}{1 + a_1 a_n}» என நிறுவு.")],
           [
               b(r"Put «\theta_k=\tan^{-1}a_k». Consecutive terms differ by «d», so the tangent difference formula gives",
                 r"«\theta_k=\tan^{-1}a_k» என்க. அடுத்தடுத்த உறுப்புகளின் வேறுபாடு «d». எனவே கோண வேறுபாட்டின் சூத்திரப்படி",
                 r"\tan(\theta_k-\theta_{k-1})=\frac{a_k-a_{k-1}}{1+a_{k-1}a_k}=\frac{d}{1+a_{k-1}a_k}."),
               b(r"Angles with the same tangent differ by an integer multiple of «\pi». Adding from «k=2» to «n» cancels the intermediate angles.",
                 r"ஒரே தொடுமதிப்புள்ள இரு கோணங்களின் வேறுபாடு «\pi»-இன் முழு எண் மடங்கு. «k=2» முதல் «n» வரை கூட்டினால் இடையில் உள்ள கோணங்கள் நீங்கும்.",
                 r"\sum_{k=2}^n\tan^{-1}\!\left(\frac{d}{1+a_{k-1}a_k}\right)=\theta_n-\theta_1+j\pi,\quad j\in\mathbb Z."),
               b(r"Taking the tangent removes «j\pi». Apply the difference formula once more.",
                 r"இருபுறமும் தொடுமதிப்பு எடுத்தால் «j\pi» நீங்கும். கோண வேறுபாட்டுச் சூத்திரத்தை மீண்டும் பயன்படுத்துக.",
                 r"\tan(\theta_n-\theta_1+j\pi)=\frac{a_n-a_1}{1+a_na_1}.")
           ],
           [
               b(r"The printed fractions require «1+a_{k-1}a_k\ne0» for every consecutive pair and «1+a_1a_n\ne0» at the endpoints.",
                 r"கொடுக்கப்பட்ட பின்னங்கள் வரையறுக்கப்பட, அடுத்தடுத்த ஒவ்வொரு ஜோடிக்கும் «1+a_{k-1}a_k\ne0» மற்றும் முதல், கடைசி உறுப்புகளுக்கு «1+a_1a_n\ne0» தேவை.")
           ],
           b("Proved:", "நிறுவப்பட்டது:", r"\frac{a_n - a_1}{1 + a_1 a_n}")),

        # Example 4.24
        ex(24,
           [b("Solve «\\tan^{-1}\\left(\\dfrac{1-x}{1+x}\\right) = \\dfrac{1}{2}\\tan^{-1} x» for «x > 0».",
              "தீர்க்க «\\tan^{-1}\\left(\\dfrac{1-x}{1+x}\\right) = \\dfrac{1}{2}\\tan^{-1} x», இங்கு «x > 0».")],
           [
               b("Since «x > 0», «\\tan^{-1}\\left(\\frac{1-x}{1+x}\\right) = \\tan^{-1} 1 - \\tan^{-1} x = \\frac{\\pi}{4} - \\tan^{-1} x».",
                 "«x > 0» என்பதால் «\\tan^{-1}\\left(\\frac{1-x}{1+x}\\right) = \\frac{\\pi}{4} - \\tan^{-1} x».",
                 r"\frac{\pi}{4} - \tan^{-1} x = \frac{1}{2}\tan^{-1} x \implies \frac{3}{2}\tan^{-1} x = \frac{\pi}{4} \implies \tan^{-1} x = \frac{\pi}{6}"),
               b("Take tangent on both sides.",
                 "இருபுறமும் டான் எடுக்க.",
                 r"x = \tan\frac{\pi}{6} = \frac{1}{\sqrt{3}}")
           ],
           [
               b("Check: «x = 1/\\sqrt{3} > 0», and «\\tan^{-1}(\\tan(\\pi/4 - \\pi/6)) = \\pi/12 = \\frac{1}{2}(\\pi/6)».",
                 "சரிபார்ப்பு: «x = 1/\\sqrt{3} > 0» சமன்பாட்டை நிறைவு செய்கிறது.")
           ],
           b("The solution is", "தீர்வு", r"x = \frac{1}{\sqrt{3}}")),

        # Example 4.25
        ex(25,
           [b("Solve «\\sin^{-1} x > \\cos^{-1} x»",
              "தீர்க்க «\\sin^{-1} x > \\cos^{-1} x»")],
           [
               b("Note that «x \\in [-1, 1]». Add «\\sin^{-1} x» to both sides and use «\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}».",
                 "«x \\in [-1, 1]». இருபுறமும் «\\sin^{-1} x» கூட்டி «\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}» பயன்படுத்துக.",
                 r"2\sin^{-1} x > \frac{\pi}{2} \implies \sin^{-1} x > \frac{\pi}{4}"),
               b("Since «\\sin» is strictly increasing on «\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]» and «x \\le 1», we get «x > \\frac{1}{\\sqrt{2}}» and «x \\le 1».",
                 "«[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]»-ல் «\\sin» கூடும் சார்பு என்பதால் «\\frac{1}{\\sqrt{2}} < x \\le 1».")
           ],
           [
               b("At «x = \\frac{1}{\\sqrt{2}}», «\\sin^{-1} x = \\cos^{-1} x = \\frac{\\pi}{4}», so the left endpoint is open and «x = 1» is included.",
                 "«x = \\frac{1}{\\sqrt{2}}»-ல் சமம் என்பதால் திறந்த எல்லை; «x = 1» மூடிய எல்லை.")
           ],
           b("The solution set is", "தீர்வு கணம்", r"x \in \left(\frac{1}{\sqrt{2}}, 1\right]")),

        # Example 4.26
        ex(26,
           [b("Show that «\\cot(\\sin^{-1} x) = \\dfrac{\\sqrt{1 - x^2}}{x}», «-1 \\le x \\le 1» and «x \\neq 0».",
              "«\\cot(\\sin^{-1} x) = \\dfrac{\\sqrt{1 - x^2}}{x}», «-1 \\le x \\le 1» மற்றும் «x \\neq 0» எனக் காண்பி.")],
           [
               b("Let «\\theta = \\sin^{-1} x». Since «x \\neq 0», «\\theta \\in \\left[-\\frac{\\pi}{2}, 0\\right) \\cup \\left(0, \\frac{\\pi}{2}\\right]».",
                 "«\\theta = \\sin^{-1} x» என்க; «x \\neq 0» என்பதால் «\\theta \\in \\left[-\\frac{\\pi}{2}, 0\\right) \\cup \\left(0, \\frac{\\pi}{2}\\right]»."),
               b("On this interval, «\\cos\\theta \\ge 0», so «\\cos\\theta = \\sqrt{1 - \\sin^2\\theta} = \\sqrt{1 - x^2}».",
                 "இங்கு «\\cos\\theta \\ge 0» என்பதால் «\\cos\\theta = \\sqrt{1 - x^2}».",
                 r"\cot(\sin^{-1} x) = \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{\sqrt{1 - x^2}}{x}")
           ],
           [
               b("Notice that «x = \\pm 1» gives «\\cot(\\pm\\pi/2) = 0», matching «\\frac{\\sqrt{1-1}}{\\pm 1} = 0».",
                 "«x = \\pm 1» எனும்போது இரு பக்கமும் 0 ஆகிறது; «x = 0»-ல் வரையறுக்கப்படவில்லை.")
           ],
           b("Shown:", "நிறுவப்பட்டது:", r"\cot(\sin^{-1} x) = \frac{\sqrt{1 - x^2}}{x},\; |x| \le 1,\; x \neq 0")),

        # Example 4.27
        ex(27,
           [b("Solve «\\tan^{-1} 2x + \\tan^{-1} 3x = \\dfrac{\\pi}{4}», if «6x^2 < 1».",
              "«6x^2 < 1» எனில், «\\tan^{-1} 2x + \\tan^{-1} 3x = \\dfrac{\\pi}{4}», ஐ தீர்க்க,")],
           [
               b("Since «(2x)(3x) = 6x^2 < 1», apply «\\tan^{-1} u + \\tan^{-1} v = \\tan^{-1}\\dfrac{u+v}{1-uv}».",
                 "«6x^2 < 1» என்பதால் «\\tan^{-1}» கூட்டல் சூத்திரத்தைப் பயன்படுத்துக.",
                 r"\tan^{-1}\left(\frac{5x}{1-6x^2}\right) = \frac{\pi}{4} \implies \frac{5x}{1-6x^2} = 1 \implies 6x^2 + 5x - 1 = 0"),
               b("Factor «(6x-1)(x+1) = 0» to get «x = \\frac{1}{6}» or «x = -1».",
                 "«(6x-1)(x+1) = 0» என்பதால் «x = \\frac{1}{6}» அல்லது «x = -1»."),
               b("Reject «x = -1» because «6(-1)^2 = 6 \\not< 1» (and «\\tan^{-1}(-2)+\\tan^{-1}(-3) < 0 \\neq \\frac{\\pi}{4}»).",
                 "«x = -1»-க்கு «6x^2 = 6 \\not< 1» என்பதால் «x = \\frac{1}{6}» மட்டுமே தீர்வு.")
           ],
           [
               b("Always verify candidate roots against the domain/branch condition «6x^2 < 1».",
                 "கிடைத்த மூலங்கள் «6x^2 < 1» நிபந்தனையை நிறைவு செய்கின்றனவா எனச் சரிபார்க்க வேண்டும்.")
           ],
           b("The only solution is", "ஒரே தீர்வு", r"x = \frac{1}{6}")),

        # Example 4.28
        ex(28,
           [b("Solve «\\tan^{-1}\\left(\\dfrac{x-1}{x-2}\\right) + \\tan^{-1}\\left(\\dfrac{x+1}{x+2}\\right) = \\dfrac{\\pi}{4}».",
              "தீர்க்க «\\tan^{-1}\\left(\\dfrac{x-1}{x-2}\\right) + \\tan^{-1}\\left(\\dfrac{x+1}{x+2}\\right) = \\dfrac{\\pi}{4}».")],
           [
               b("Combine the two «\\tan^{-1}» terms and equate the tangent to «\\tan\\frac{\\pi}{4} = 1».",
                 "இரு «\\tan^{-1}» உறுப்புகளையும் இணைத்து «\\tan\\frac{\\pi}{4} = 1»-க்குச் சமப்படுத்துக.",
                 r"\frac{\frac{x-1}{x-2} + \frac{x+1}{x+2}}{1 - \left(\frac{x-1}{x-2}\right)\left(\frac{x+1}{x+2}\right)} = 1"),
               b("Simplify numerator and denominator (for «x \\neq \\pm 2»): «(x-1)(x+2) + (x+1)(x-2) = 2x^2 - 4» and «(x^2-4)-(x^2-1) = -3».",
                 "தொகுதி மற்றும் பகுதியைச் சுருக்குக («x \\neq \\pm 2»).",
                 r"\frac{2x^2 - 4}{-3} = 1 \implies 2x^2 - 4 = -3 \implies x^2 = \frac{1}{2} \implies x = \pm\frac{1}{\sqrt{2}}")
           ],
           [
               b("Check product condition: at «x = \\pm 1/\\sqrt{2}», «\\frac{x^2-1}{x^2-4} = \\frac{-1/2}{-7/2} = \\frac{1}{7} < 1», so both roots are valid.",
                 "சரிபார்ப்பு: «x = \\pm 1/\\sqrt{2}»-க்குப் பெருக்கற்பலன் «1/7 < 1» என்பதால் இரு தீர்வுகளும் ஏற்புடையவை.")
           ],
           b("The solutions are", "தீர்வுகள்", r"x = \pm\frac{1}{\sqrt{2}}")),

        # Example 4.29
        ex(29,
           [b("Solve «\\cos\\left(\\sin^{-1}\\left(\\dfrac{x}{\\sqrt{1+x^2}}\\right)\\right) = \\sin\\left\\{\\cot^{-1}\\left(\\dfrac{3}{4}\\right)\\right\\}».",
              "தீர்க்க «\\cos\\left(\\sin^{-1}\\left(\\dfrac{x}{\\sqrt{1+x^2}}\\right)\\right) = \\sin\\left\\{\\cot^{-1}\\left(\\dfrac{3}{4}\\right)\\right\\}».")],
           [
               b("Simplify the LHS using «\\cos(\\sin^{-1} u) = \\sqrt{1-u^2}».",
                 "இடது பக்கத்தை «\\cos(\\sin^{-1} u) = \\sqrt{1-u^2}» கொண்டு சுருக்குக.",
                 r"\cos\left(\sin^{-1}\left(\frac{x}{\sqrt{1+x^2}}\right)\right) = \sqrt{1 - \frac{x^2}{1+x^2}} = \frac{1}{\sqrt{1+x^2}}"),
               b("On the RHS, let «\\theta = \\cot^{-1}\\left(\\frac{3}{4}\\right)» (acute, adjacent 3, opposite 4, hypotenuse 5), so «\\sin\\theta = \\frac{4}{5}».",
                 "வலது பக்கத்தில் «\\theta = \\cot^{-1}\\left(\\frac{3}{4}\\right)» எனில் «\\sin\\theta = \\frac{4}{5}».",
                 r"\frac{1}{\sqrt{1+x^2}} = \frac{4}{5} \implies \sqrt{1+x^2} = \frac{5}{4} \implies 1 + x^2 = \frac{25}{16} \implies x^2 = \frac{9}{16} \implies x = \pm\frac{3}{4}")
           ],
           [
               b("Because «\\cos(\\sin^{-1} u)» is an even function of «u», both «x = \\frac{3}{4}» and «x = -\\frac{3}{4}» satisfy the equation.",
                 "«\\cos(\\sin^{-1} u)» ஒரு இரட்டைச் சார்பு என்பதால் «+3/4» மற்றும் «-3/4» ஆகிய இரண்டும் தீர்வுகளாகும்.")
           ],
           b("The solutions are", "தீர்வுகள்", r"x = \pm\frac{3}{4}"),
           figure=fig("ex4-29-triangle.svg",
                      "3-4-5 right triangle with angle θ, adjacent side 3, opposite side 4, and hypotenuse 5.",
                      "கோணம் θ, அடுத்துள்ள பக்கம் 3, எதிர்ப்பக்கம் 4, கர்ணம் 5 கொண்ட செங்கோண முக்கோணம்.",
                      "Reference 3-4-5 right triangle for cot θ = 3/4.",
                      "cot θ = 3/4-க்கான 3-4-5 செங்கோண முக்கோணம்.")),
    ]
