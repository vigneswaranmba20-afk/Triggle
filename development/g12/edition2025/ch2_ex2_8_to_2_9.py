"""Chapter 2 Complex Numbers: Exercises 2.8 and 2.9 (2025 Tamil Nadu edition)."""
from content import block as b, ch2_item as q, textbook_source


def records():
    source = textbook_source("g12-ch2-ex2-9-2025.json")["questions"]
    root_branches = b(
        r"Each quadratic gives the two indicated sign choices. The printed result follows for the choices «x=e^{i\alpha}» and «y=e^{i\beta}».",
        r"ஒவ்வொரு இருபடிச் சமன்பாட்டிற்கும் காட்டப்பட்ட இரு குறித் தேர்வுகள் கிடைக்கும். «x=e^{i\alpha}», «y=e^{i\beta}» என எடுத்தால் அச்சிடப்பட்ட முடிவு கிடைக்கும்.",
        r"x^2-2x\cos\alpha+1=0\quad\Rightarrow\quad x=e^{\pm i\alpha}",
        r"y^2-2y\cos\beta+1=0\quad\Rightarrow\quad y=e^{\pm i\beta}",
    )
    return [
        # --- Exercise 2.8 (EN p.92, TA p.98) ---
        q(8, "1", 92, 98,
          [b("If «\\omega \\neq 1» is a cube root of unity, show that «\\dfrac{a + b\\omega + c\\omega^2}{b + c\\omega + a\\omega^2} + \\dfrac{a + b\\omega + c\\omega^2}{c + a\\omega + b\\omega^2} = -1».",
             "«\\omega \\neq 1» என்பது ஒன்றின் மூன்றாம் படி மூலம் எனில் «\\dfrac{a + b\\omega + c\\omega^2}{b + c\\omega + a\\omega^2} + \\dfrac{a + b\\omega + c\\omega^2}{c + a\\omega + b\\omega^2} = -1» என நிறுவுக.")],
          [
              b(r"Let «N=a+b\omega+c\omega^2». Work where the two original denominators are nonzero. Multiplication by the shown powers of «\omega» gives the common numerator because «\omega^3=1».",
                r"«N=a+b\omega+c\omega^2» என்க. இரு பகுதிகளும் பூச்சியமற்றபோது கணக்கிடுக. «\omega^3=1» என்பதால் கீழ்க்காணும் அடுக்குகளால் பெருக்கும்போது பொதுத் தொகுதி கிடைக்கும்.",
                r"\omega(b+c\omega+a\omega^2)=a+b\omega+c\omega^2=N",
                r"\omega^2(c+a\omega+b\omega^2)=a+b\omega+c\omega^2=N"),
              b("The quotients are «\\omega» and «\\omega^2». Add them using «1+\\omega+\\omega^2=0».",
                "ஈவுகள் «\\omega», «\\omega^2». «1+\\omega+\\omega^2=0» என்பதைக் கொண்டு அவற்றைக் கூட்டவும்.",
                r"\omega + \omega^2 = -1")
          ],
          [
              b("The two denominators vanish exactly when «N=0». For example, «a=b=c=1» makes «N=1+\\omega+\\omega^2=0» and both original fractions are undefined.",
                "«N=0» எனும் நிலையில்தான் இரு பகுதிகளும் பூச்சியமாகின்றன. எடுத்துக்காட்டாக «a=b=c=1» எனில் «N=1+\\omega+\\omega^2=0»; இரு அசல் பின்னங்களும் வரையறுக்கப்படவில்லை.")
          ],
          b("Where both denominators are nonzero, the sum is", "இரு பகுதிகளும் பூச்சியமற்றபோது கூடுதல்", r"-1")),

        q(8, "2", 92, 98,
          [b("Show that «\\left(\\dfrac{\\sqrt{3}}{2} + \\dfrac{i}{2}\\right)^5 + \\left(\\dfrac{\\sqrt{3}}{2} - \\dfrac{i}{2}\\right)^5 = -\\sqrt{3}».",
             "«\\left(\\dfrac{\\sqrt{3}}{2} + \\dfrac{i}{2}\\right)^5 + \\left(\\dfrac{\\sqrt{3}}{2} - \\dfrac{i}{2}\\right)^5 = -\\sqrt{3}» எனக்காட்டுக.")],
          [
              b("Write both bases in polar form using «\\cos\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2}» and «\\sin\\frac{\\pi}{6} = \\frac{1}{2}».",
                "«\\cos\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2}» மற்றும் «\\sin\\frac{\\pi}{6} = \\frac{1}{2}» எனக் கொண்டு துருவ வடிவில் எழுதுக.",
                r"\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)^5 + \left(\cos\frac{\pi}{6} - i\sin\frac{\pi}{6}\right)^5"),
              b("Apply De Moivre's theorem and simplify.", "டி மாய்வரின் தேற்றத்தைப் பயன்படுத்திச் சுருக்கவும்.",
                r"\begin{aligned} &= \left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right) + \left(\cos\frac{5\pi}{6} - i\sin\frac{5\pi}{6}\right) \\ &= 2\cos\frac{5\pi}{6} = 2\left(-\frac{\sqrt{3}}{2}\right) = -\sqrt{3} \end{aligned}")
          ],
          [
              b("Because «\\operatorname{cis}\\theta + \\operatorname{cis}(-\\theta) = 2\\cos\\theta», the imaginary sine terms cancel immediately.",
                "«\\operatorname{cis}\\theta + \\operatorname{cis}(-\\theta) = 2\\cos\\theta» என்பதால் கற்பனைச் சைன் உறுப்புகள் உடனே நீங்கிவிடும்.")
          ],
          b("Shown: «-\\sqrt{3}»", "நிறுவப்பட்டது: «-\\sqrt{3}»", r"-\sqrt{3}")),

        q(8, "3", 92, 98,
          [b("Find the value of «\\left(\\dfrac{1 + \\sin\\frac{\\pi}{10} + i\\cos\\frac{\\pi}{10}}{1 + \\sin\\frac{\\pi}{10} - i\\cos\\frac{\\pi}{10}}\\right)^{10}».",
             "«\\left(\\dfrac{1 + \\sin\\frac{\\pi}{10} + i\\cos\\frac{\\pi}{10}}{1 + \\sin\\frac{\\pi}{10} - i\\cos\\frac{\\pi}{10}}\\right)^{10}»-ன் மதிப்பு காண்க.")],
          [
              b("Let «z = \\sin\\frac{\\pi}{10} + i\\cos\\frac{\\pi}{10} = \\cos\\frac{2\\pi}{5} + i\\sin\\frac{2\\pi}{5}». Its modulus is 1, so «\\bar z=1/z». Its argument gives «z\\ne-1», so «1+z» can be cancelled.",
                "«z = \\sin\\frac{\\pi}{10} + i\\cos\\frac{\\pi}{10} = \\operatorname{cis}\\frac{2\\pi}{5}» என்க. «|z|=1» என்பதால் «\\bar z=1/z». அதன் வீச்சிலிருந்து «z\\ne-1»; எனவே «1+z»-ஐச் சுருக்கலாம்.",
                r"\frac{1 + z}{1 + \bar{z}} = \frac{1 + z}{1 + \frac{1}{z}} = z = \cos\frac{2\pi}{5} + i\sin\frac{2\pi}{5}"),
              b("Raise to the 10th power by De Moivre's theorem.", "டி மாய்வரின் தேற்றத்தால் 10-ஆம் அடுக்கைக் காண்க.",
                r"z^{10} = \cos\left(10 \cdot \frac{2\pi}{5}\right) + i\sin\left(10 \cdot \frac{2\pi}{5}\right) = \cos 4\pi + i\sin 4\pi = 1")
          ],
          [
              b("Using «\\sin\\theta = \\cos\\left(\\frac{\\pi}{2} - \\theta\\right)» converts «\\sin\\frac{\\pi}{10} + i\\cos\\frac{\\pi}{10}» into standard «\\cos\\phi + i\\sin\\phi» form with «\\phi = \\frac{\\pi}{2} - \\frac{\\pi}{10} = \\frac{2\\pi}{5}».",
                "«\\sin\\theta = \\cos\\left(\\frac{\\pi}{2} - \\theta\\right)» என்ற முற்றொருமையால் «\\sin\\frac{\\pi}{10} + i\\cos\\frac{\\pi}{10}» ஐ «\\cos\\phi + i\\sin\\phi» என்ற துருவ வடிவில் எழுதலாம். இங்கு «\\phi = \\frac{\\pi}{2} - \\frac{\\pi}{10} = \\frac{2\\pi}{5}»."),
              b("Common mistake: applying De Moivre's theorem directly to «(\\sin\\theta + i\\cos\\theta)^n» without swapping sine and cosine first.",
                "«(\\sin\\theta + i\\cos\\theta)^n» இல் சைன், கோசைன் வரிசையைச் சரிசெய்த பின்பே டி மாய்வர் தேற்றத்தைப் பயன்படுத்துக.")
          ],
          b("The value is", "மதிப்பு", r"1")),

        # The printed cosine equations leave the two root signs independent.
        q(8, "4-i", 92, 98,
          [b("If «2\\cos\\alpha = x + \\dfrac{1}{x}» and «2\\cos\\beta = y + \\dfrac{1}{y}», show that «\\dfrac{x}{y} + \\dfrac{y}{x} = 2\\cos(\\alpha - \\beta)».",
             "«2\\cos\\alpha = x + \\dfrac{1}{x}» மற்றும் «2\\cos\\beta = y + \\dfrac{1}{y}» எனக் கொண்டு, «\\dfrac{x}{y} + \\dfrac{y}{x} = 2\\cos(\\alpha - \\beta)» என நிறுவுக.")],
          [
              root_branches,
              b("For the displayed choice, divide by subtracting the angles and add the quotient to its reciprocal.",
                "காட்டப்பட்ட தேர்வில் கோணங்களைக் கழித்து வகுக்கவும். ஈவையும் அதன் தலைகீழியையும் கூட்டவும்.",
                r"\begin{aligned} \frac{x}{y} &= \cos(\alpha - \beta) + i\sin(\alpha - \beta) \\ \frac{y}{x} &= \cos(\alpha - \beta) - i\sin(\alpha - \beta) \\ \frac{x}{y} + \frac{y}{x} &= 2\cos(\alpha - \beta) \end{aligned}")
          ],
          [
              b(r"The givens also allow «\alpha=\beta=\pi/3», «x=e^{i\pi/3}», and «y=e^{-i\pi/3}». Then the sum of the quotients is «2\cos(2\pi/3)=-1». The printed right-hand side is «2\cos(0)=2».",
                r"«\alpha=\beta=\pi/3», «x=e^{i\pi/3}», «y=e^{-i\pi/3}» ஆகியவையும் கொடுத்த சமன்பாடுகளை நிறைவு செய்கின்றன. இப்போது ஈவுகளின் கூடுதல் «2\cos(2\pi/3)=-1». அச்சிட்ட வலப்பக்கம் «2\cos(0)=2».")
          ],
          b("For the stated root choices, the sum is", "குறிப்பிட்ட மூலத் தேர்வுகளுக்கு ஈவுகளின் கூடுதல்", r"2\cos(\alpha-\beta)"),
          assessmentHold=["en", "ta"]),

        q(8, "4-ii", 92, 98,
          [b("If «2\\cos\\alpha = x + \\dfrac{1}{x}» and «2\\cos\\beta = y + \\dfrac{1}{y}», show that «xy - \\dfrac{1}{xy} = 2i\\sin(\\alpha + \\beta)».",
             "«2\\cos\\alpha = x + \\dfrac{1}{x}» மற்றும் «2\\cos\\beta = y + \\dfrac{1}{y}» எனக் கொண்டு, «xy - \\dfrac{1}{xy} = 2i\\sin(\\alpha + \\beta)» என நிறுவுக.")],
          [
              root_branches,
              b("For the displayed choice, multiply the roots and subtract the reciprocal of the product.",
                "காட்டப்பட்ட தேர்வில் மூலங்களைப் பெருக்கிப் பெருக்கற்பலனிலிருந்து அதன் தலைகீழியைக் கழிக்கவும்.",
                r"\begin{aligned} xy &= \cos(\alpha + \beta) + i\sin(\alpha + \beta) \\ \frac{1}{xy} &= \cos(\alpha + \beta) - i\sin(\alpha + \beta) \\ xy - \frac{1}{xy} &= 2i\sin(\alpha + \beta) \end{aligned}")
          ],
          [
              b(r"With «\alpha=\beta=\pi/3», «x=e^{i\pi/3}», and «y=e^{-i\pi/3}», the givens still hold. Then «xy=1» and the difference is zero. The printed right-hand side is «i\sqrt3».",
                r"«\alpha=\beta=\pi/3», «x=e^{i\pi/3}», «y=e^{-i\pi/3}» ஆகியவையும் கொடுத்த நிபந்தனைகளை நிறைவு செய்கின்றன. அப்போது «xy=1»; வேறுபாடு பூச்சியம். அச்சிட்ட வலப்பக்கம் «i\sqrt3».")
          ],
          b("For the stated root choices, the difference is", "குறிப்பிட்ட மூலத் தேர்வுகளுக்கு வேறுபாடு", r"2i\sin(\alpha+\beta)"),
          assessmentHold=["en", "ta"]),

        q(8, "4-iii", 92, 98,
          [b("If «2\\cos\\alpha = x + \\dfrac{1}{x}» and «2\\cos\\beta = y + \\dfrac{1}{y}», show that «\\dfrac{x^m}{y^n} - \\dfrac{y^n}{x^m} = 2i\\sin(m\\alpha - n\\beta)».",
             "«2\\cos\\alpha = x + \\dfrac{1}{x}» மற்றும் «2\\cos\\beta = y + \\dfrac{1}{y}» எனக் கொண்டு, «\\dfrac{x^m}{y^n} - \\dfrac{y^n}{x^m} = 2i\\sin(m\\alpha - n\\beta)» என நிறுவுக.")],
          [
              root_branches,
              b("For the displayed choice and integers «m,n», use De Moivre’s theorem to take the powers, then subtract the reciprocal of the quotient.",
                "காட்டப்பட்ட தேர்வுக்கும் முழு எண்கள் «m,n»-க்கும் டி மாய்வர் தேற்றத்தால் அடுக்குகளைக் காண்க. ஈவிலிருந்து அதன் தலைகீழியைக் கழிக்கவும்.",
                r"\begin{aligned} \frac{x^m}{y^n} &= \cos(m\alpha - n\beta) + i\sin(m\alpha - n\beta) \\ \frac{y^n}{x^m} &= \cos(m\alpha - n\beta) - i\sin(m\alpha - n\beta) \\ \frac{x^m}{y^n} - \frac{y^n}{x^m} &= 2i\sin(m\alpha - n\beta) \end{aligned}")
          ],
          [
              b(r"Set «m=n=1» and «\alpha=\beta=\pi/3». The allowed roots «x=e^{i\pi/3}», «y=e^{-i\pi/3}» give a difference of «2i\sin(2\pi/3)=i\sqrt3». The printed right-hand side is zero.",
                r"«m=n=1», «\alpha=\beta=\pi/3» என்க. அனுமதிக்கப்படும் மூலங்கள் «x=e^{i\pi/3}», «y=e^{-i\pi/3}» கொடுக்கும் வேறுபாடு «2i\sin(2\pi/3)=i\sqrt3». அச்சிட்ட வலப்பக்கம் பூச்சியம்.")
          ],
          b("For the stated root choices, the difference is", "குறிப்பிட்ட மூலத் தேர்வுகளுக்கு வேறுபாடு", r"2i\sin(m\alpha-n\beta)"),
          assessmentHold=["en", "ta"]),

        q(8, "4-iv", 92, 98,
          [b("If «2\\cos\\alpha = x + \\dfrac{1}{x}» and «2\\cos\\beta = y + \\dfrac{1}{y}», show that «x^m y^n + \\dfrac{1}{x^m y^n} = 2\\cos(m\\alpha + n\\beta)».",
             "«2\\cos\\alpha = x + \\dfrac{1}{x}» மற்றும் «2\\cos\\beta = y + \\dfrac{1}{y}» எனக் கொண்டு, «x^m y^n + \\dfrac{1}{x^m y^n} = 2\\cos(m\\alpha + n\\beta)» என நிறுவுக.")],
          [
              root_branches,
              b("For the displayed choice and integers «m,n», use De Moivre’s theorem to take the powers, then add the product and its reciprocal.",
                "காட்டப்பட்ட தேர்வுக்கும் முழு எண்கள் «m,n»-க்கும் டி மாய்வர் தேற்றத்தால் அடுக்குகளைக் காண்க. பெருக்கற்பலனையும் அதன் தலைகீழியையும் கூட்டவும்.",
                r"\begin{aligned} x^m y^n &= \cos(m\alpha + n\beta) + i\sin(m\alpha + n\beta) \\ \frac{1}{x^m y^n} &= \cos(m\alpha + n\beta) - i\sin(m\alpha + n\beta) \\ x^m y^n + \frac{1}{x^m y^n} &= 2\cos(m\alpha + n\beta) \end{aligned}")
          ],
          [
              b(r"Set «m=n=1» and «\alpha=\beta=\pi/3». The allowed roots «x=e^{i\pi/3}», «y=e^{-i\pi/3}» give «xy=1» and the sum is 2. The printed right-hand side is «2\cos(2\pi/3)=-1».",
                r"«m=n=1», «\alpha=\beta=\pi/3» என்க. அனுமதிக்கப்படும் மூலங்கள் «x=e^{i\pi/3}», «y=e^{-i\pi/3}» எனில் «xy=1»; கூடுதல் 2. அச்சிட்ட வலப்பக்கம் «2\cos(2\pi/3)=-1».")
          ],
          b("For the stated root choices, the sum is", "குறிப்பிட்ட மூலத் தேர்வுகளுக்கு கூடுதல்", r"2\cos(m\alpha+n\beta)"),
          assessmentHold=["en", "ta"]),

        q(8, "5", 92, 98,
          [b("Solve the equation «z^3 + 27 = 0».", "«z^3 + 27 = 0» என்ற சமன்பாட்டைத் தீர்க்க.")],
          [
              b("Write «-27» in polar form and take cube roots using De Moivre's theorem.",
                "«-27»-ஐத் துருவ வடிவில் எழுதி டி மாய்வரின் தேற்றத்தால் முப்படி மூலங்களைக் காண்க.",
                r"\begin{aligned} z^3 &= -27 = 27\bigl(\cos(\pi + 2k\pi) + i\sin(\pi + 2k\pi)\bigr) \\ z &= 3\left(\cos\frac{(2k+1)\pi}{3} + i\sin\frac{(2k+1)\pi}{3}\right),\quad k = 0, 1, 2 \end{aligned}"),
              b("Evaluate for «k = 0, 1, 2».", "«k = 0, 1, 2» எனப் பிரதியிடவும்.",
                r"k=0:\; 3\operatorname{cis}\frac{\pi}{3},\qquad k=1:\; 3\operatorname{cis}\pi = -3,\qquad k=2:\; 3\operatorname{cis}\frac{5\pi}{3}")
          ],
          [
              b("In rectangular form, the three roots are «\\frac{3}{2} + i\\frac{3\\sqrt{3}}{2}», «-3», and «\\frac{3}{2} - i\\frac{3\\sqrt{3}}{2}». Notice they sit equally spaced by «120^\\circ» on the circle of radius «3».",
                "செவ்வக வடிவில் மூன்று மூலங்கள் «\\frac{3}{2} + i\\frac{3\\sqrt{3}}{2}», «-3», «\\frac{3}{2} - i\\frac{3\\sqrt{3}}{2}». அவை ஆரம் «3» கொண்ட வட்டத்தில் «120^\\circ» இடைவெளியில் அமைகின்றன.")
          ],
          b("The roots are", "தீர்வுகள்", r"3\operatorname{cis}\frac{\pi}{3},\quad -3,\quad 3\operatorname{cis}\frac{5\pi}{3}")),

        q(8, "6", 92, 98,
          [b("If «\\omega \\neq 1» is a cube root of unity, show that the roots of the equation «(z - 1)^3 + 8 = 0» are «-1,\\; 1 - 2\\omega,\\; 1 - 2\\omega^2».",
             "«\\omega \\neq 1» என்பது ஒன்றின் முப்படி மூலம் எனில் «(z - 1)^3 + 8 = 0» என்ற சமன்பாட்டின் மூலங்கள் «-1,\\; 1 - 2\\omega,\\; 1 - 2\\omega^2» எனக்காட்டுக.")],
          [
              b("Rewrite «(z - 1)^3 = -8 = (-2)^3».", "«(z - 1)^3 = -8 = (-2)^3» என எழுதுக.",
                r"\left(\frac{z - 1}{-2}\right)^3 = 1"),
              b("The cube roots of unity are «1, \\omega, \\omega^2».",
                "ஒன்றின் முப்படி மூலங்கள் «1, \\omega, \\omega^2» ஆகும்.",
                r"\frac{z - 1}{-2} \in \{1, \omega, \omega^2\} \implies z - 1 \in \{-2, -2\omega, -2\omega^2\} \implies z \in \{-1, 1 - 2\omega, 1 - 2\omega^2\}")
          ],
          [
              b("Verification: at «z = 1 - 2\\omega», «(z-1)^3 + 8 = (-2\\omega)^3 + 8 = -8\\omega^3 + 8 = 0».",
                "சரிபார்ப்பு: «z = 1 - 2\\omega» எனில் «(z-1)^3 + 8 = (-2\\omega)^3 + 8 = -8\\omega^3 + 8 = 0».")
          ],
          b("Shown: roots are «-1, 1 - 2\\omega, 1 - 2\\omega^2»", "நிறுவப்பட்டது", r"-1,\; 1 - 2\omega,\; 1 - 2\omega^2")),

        q(8, "7", 92, 98,
          [b("Find the value of «\\sum_{k=1}^{8} \\left(\\cos\\dfrac{2k\\pi}{9} + i\\sin\\dfrac{2k\\pi}{9}\\right)».",
             "«\\sum_{k=1}^{8} \\left(\\cos\\dfrac{2k\\pi}{9} + i\\sin\\dfrac{2k\\pi}{9}\\right)»-ன் மதிப்பு காண்க.")],
          [
              b("Let «\\alpha = \\cos\\frac{2\\pi}{9} + i\\sin\\frac{2\\pi}{9}». Then «\\alpha^9 = 1» and «\\alpha \\neq 1».",
                "«\\alpha = \\operatorname{cis}\\frac{2\\pi}{9}» என்க. «\\alpha^9 = 1» மற்றும் «\\alpha \\neq 1».",
                r"1 + \alpha + \alpha^2 + \cdots + \alpha^8 = \frac{\alpha^9 - 1}{\alpha - 1} = 0"),
              b("Subtract «1» (the «k=0» term) from both sides.", "இருபுறமும் «1»-ஐக் கழிக்கவும்.",
                r"\sum_{k=1}^{8} \alpha^k = -1")
          ],
          [
              b("The sum of the «n»th roots of unity is «0» for every integer «n \\ge 2». Removing the root «1» leaves «-1».",
                "«n \\ge 2» என்ற ஒவ்வொரு முழு எண்ணுக்கும், ஒன்றின் அனைத்து «n»-ஆம் படி மூலங்களின் கூடுதல் «0». மூலம் «1»-ஐ நீக்கினால் «-1» கிடைக்கும்."),
              b("Common mistake: answering «0» by forgetting that the sum starts at «k = 1» rather than «k = 0».",
                "பொதுவான தவறு: கூடுதல் «k = 0»-க்குப் பதிலாக «k = 1»-ல் தொடங்குவதை மறந்து «0» என எழுதுவது.")
          ],
          b("The sum is", "கூடுதல்", r"-1")),

        q(8, "8-i", 92, 98,
          [b("If «\\omega \\neq 1» is a cube root of unity, show that «(1 - \\omega + \\omega^2)^6 + (1 + \\omega - \\omega^2)^6 = 128».",
             "«\\omega \\neq 1» என்பது ஒன்றின் முப்படி மூலம் எனில், «(1 - \\omega + \\omega^2)^6 + (1 + \\omega - \\omega^2)^6 = 128» என நிறுவுக.")],
          [
              b("Use «1 + \\omega + \\omega^2 = 0» to simplify inside each parenthesis.",
                "«1 + \\omega + \\omega^2 = 0» பயன்படுத்தி அடைப்புக்குறிக்குள் சுருக்கவும்.",
                r"\begin{aligned} 1 - \omega + \omega^2 &= (1 + \omega^2) - \omega = -\omega - \omega = -2\omega \\ 1 + \omega - \omega^2 &= (1 + \omega) - \omega^2 = -\omega^2 - \omega^2 = -2\omega^2 \end{aligned}"),
              b("Raise to the 6th power and use «\\omega^3 = 1».", "6-ஆம் அடுக்கிற்கு உயர்த்தி «\\omega^3 = 1» பிரதியிடவும்.",
                r"(-2\omega)^6 + (-2\omega^2)^6 = 64\omega^6 + 64\omega^{12} = 64(1) + 64(1) = 128")
          ],
          [
              b("Verification: «\\omega^6 = (\\omega^3)^2 = 1» and «\\omega^{12} = (\\omega^3)^4 = 1».",
                "சரிபார்ப்பு: «\\omega^6 = (\\omega^3)^2 = 1» மற்றும் «\\omega^{12} = (\\omega^3)^4 = 1».")
          ],
          b("Shown: «128»", "நிறுவப்பட்டது: «128»", r"128")),

        q(8, "8-ii", 92, 98,
          [b("If «\\omega \\neq 1» is a cube root of unity, show that «(1 + \\omega)(1 + \\omega^2)(1 + \\omega^4)(1 + \\omega^8)\\cdots(1 + \\omega^{2^{11}}) = 1».",
             "«\\omega \\neq 1» என்பது ஒன்றின் முப்படி மூலம் எனில், «(1 + \\omega)(1 + \\omega^2)(1 + \\omega^4)(1 + \\omega^8)\\cdots(1 + \\omega^{2^{11}}) = 1» என நிறுவுக.")],
          [
              b("Reduce the exponents of «\\omega» modulo 3 using «2^2 \\equiv 1 \\pmod{3}».",
                "«2^2 \\equiv 1 \\pmod{3}» என்பதால் «\\omega»-ன் அடுக்குகளை 3-ஆல் வகுத்துக் கிடைக்கும் மீதிகளைக் கொண்டு சுருக்கவும்.",
                r"\omega^{2^0} = \omega,\quad \omega^{2^1} = \omega^2,\quad \omega^{2^2} = \omega^4 = \omega,\quad \omega^{2^3} = \omega^8 = \omega^2,\;\ldots"),
              b("The 12 factors alternate between «(1 + \\omega)» and «(1 + \\omega^2)», forming 6 identical pairs.",
                "12 காரணிகளும் «(1 + \\omega)» மற்றும் «(1 + \\omega^2)» என மாறி மாறி 6 சோடிகளாக அமைகின்றன.",
                r"\bigl((1 + \omega)(1 + \omega^2)\bigr)^6 = \bigl((-\omega^2)(-\omega)\bigr)^6 = (\omega^3)^6 = 1^6 = 1")
          ],
          [
              b("Verification: «(1+\\omega)(1+\\omega^2) = 1 + \\omega + \\omega^2 + \\omega^3 = 0 + 1 = 1».",
                "சரிபார்ப்பு: «(1+\\omega)(1+\\omega^2) = 1 + \\omega + \\omega^2 + \\omega^3 = 0 + 1 = 1».")
          ],
          b("Shown: product equals «1»", "நிறுவப்பட்டது: பெருக்கற்பலன் «1»", r"1")),

        q(8, "9-i", 92, 98,
          [b("If «z = 2 - 2i», find the rotation of «z» by «\\theta = \\dfrac{\\pi}{3}» radians in the counter clockwise direction about the origin.",
             "«z = 2 - 2i» எனில், ஆதியைப் பொறுத்து «z»-ஐ «\\theta = \\dfrac{\\pi}{3}» ரேடியன்கள் கடிகார திசைக்கு எதிர் திசையில் சுழற்றினால் «z»-ன் மதிப்பைக் காண்க.")],
          [
              b("Write «z = 2 - 2i» in Euler form.", "«z = 2 - 2i»-ஐ ஆய்லர் வடிவில் எழுதுக.",
                r"z = 2\sqrt{2}\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right) = 2\sqrt{2}\,e^{-i\frac{\pi}{4}}"),
              b("Multiply by «e^{i\\pi/3}» to rotate counterclockwise by «\\frac{\\pi}{3}».",
                "«\\frac{\\pi}{3}» கடிகார எதிர்த்திசையில் சுழற்ற «e^{i\\pi/3}»-ஆல் பெருக்கவும்.",
                r"z' = 2\sqrt{2}\,e^{i\left(-\frac{\pi}{4} + \frac{\pi}{3}\right)} = 2\sqrt{2}\,e^{i\frac{\pi}{12}}")
          ],
          [
              b("Rotating any complex number «z» counterclockwise by «\\theta» about the origin corresponds to multiplying «z» by «e^{i\\theta} = \\cos\\theta + i\\sin\\theta».",
                "«z» ஐ ஆதியைப் பொறுத்து «\\theta» கோணம் கடிகார எதிர்த்திசையில் சுழற்ற «z» ஐ «e^{i\\theta} = \\cos\\theta + i\\sin\\theta» ஆல் பெருக்குக.")
          ],
          b("Rotated complex number", "சுழற்றப்பட்ட கலப்பெண்", r"2\sqrt{2}\,e^{\frac{i\pi}{12}}")),

        q(8, "9-ii", 92, 98,
          [b("If «z = 2 - 2i», find the rotation of «z» by «\\theta = \\dfrac{2\\pi}{3}» radians in the counter clockwise direction about the origin.",
             "«z = 2 - 2i» எனில், ஆதியைப் பொறுத்து «z»-ஐ «\\theta = \\dfrac{2\\pi}{3}» ரேடியன்கள் கடிகார திசைக்கு எதிர் திசையில் சுழற்றினால் «z»-ன் மதிப்பைக் காண்க.")],
          [
              b("Multiply «z = 2\\sqrt{2}\\,e^{-i\\pi/4}» by «e^{i2\\pi/3}».",
                "«z = 2\\sqrt{2}\\,e^{-i\\pi/4}»-ஐ «e^{i2\\pi/3}»-ஆல் பெருக்கவும்.",
                r"z' = 2\sqrt{2}\,e^{i\left(-\frac{\pi}{4} + \frac{2\pi}{3}\right)} = 2\sqrt{2}\,e^{\frac{i5\pi}{12}}")
          ],
          [
              b("Verification: «-\\frac{\\pi}{4} + \\frac{2\\pi}{3} = \\frac{-3\\pi + 8\\pi}{12} = \\frac{5\\pi}{12}».",
                "சரிபார்ப்பு: «-\\frac{\\pi}{4} + \\frac{2\\pi}{3} = \\frac{-3\\pi + 8\\pi}{12} = \\frac{5\\pi}{12}».")
          ],
          b("Rotated complex number", "சுழற்றப்பட்ட கலப்பெண்", r"2\sqrt{2}\,e^{\frac{i5\pi}{12}}")),

        q(8, "9-iii", 92, 98,
          [b("If «z = 2 - 2i», find the rotation of «z» by «\\theta = \\dfrac{3\\pi}{2}» radians in the counter clockwise direction about the origin.",
             "«z = 2 - 2i» எனில், ஆதியைப் பொறுத்து «z»-ஐ «\\theta = \\dfrac{3\\pi}{2}» ரேடியன்கள் கடிகார திசைக்கு எதிர் திசையில் சுழற்றினால் «z»-ன் மதிப்பைக் காண்க.")],
          [
              b("Multiply «z = 2\\sqrt{2}\\,e^{-i\\pi/4}» by «e^{i3\\pi/2}».",
                "«z = 2\\sqrt{2}\\,e^{-i\\pi/4}»-ஐ «e^{i3\\pi/2}»-ஆல் பெருக்கவும்.",
                r"z' = 2\sqrt{2}\,e^{i\left(-\frac{\pi}{4} + \frac{3\pi}{2}\right)} = 2\sqrt{2}\,e^{\frac{i5\pi}{4}}")
          ],
          [
              b("Notice «e^{i3\\pi/2} = -i», so in rectangular form «(2 - 2i)(-i) = -2 - 2i = 2\\sqrt{2}\\,e^{i5\\pi/4}».",
                "«e^{i3\\pi/2} = -i» என்பதால் செவ்வக வடிவில் «(2 - 2i)(-i) = -2 - 2i = 2\\sqrt{2}\\,e^{i5\\pi/4}».")
          ],
          b("Rotated complex number", "சுழற்றப்பட்ட கலப்பெண்", r"2\sqrt{2}\,e^{\frac{i5\pi}{4}}")),

        # --- Exercise 2.9: 25 MCQs (EN pp.93–95, TA pp.99–101) ---
        q(9, "1", 93, 99,
          [b("«i^n + i^{n+1} + i^{n+2} + i^{n+3}» is", "«i^n + i^{n+1} + i^{n+2} + i^{n+3}»-ன் மதிப்பு")],
          [b("Factor out «i^n».", "«i^n»-ஐப் பொதுவாக எடுக்கவும்.", r"i^n(1 + i + i^2 + i^3) = i^n(1 + i - 1 - i) = 0")],
          [b("The sum of any four consecutive powers of «i» is always «0».", "«i»-ன் எந்த நான்கு தொடர்ச்சியான அடுக்குகளின் கூடுதலும் «0».")],
          b("Option (1): «0»", "விடை (1): «0»", r"0"),
          options=[b("«0»", "«0»"), b("«1»", "«1»"), b("«-1»", "«-1»"), b("«i»", "«i»")], correct=[1]),

        q(9, "2", 93, 99,
          [b("The value of «\\sum_{n=1}^{13} (i^n + i^{n-1})» is", "«\\sum_{n=1}^{13} (i^n + i^{n-1})»-ன் மதிப்பு")],
          [b("Split into two sums; the first 12 terms of each sum vanish.", "இரு கூடுதல்களாகப் பிரித்தால் முதல் 12 உறுப்புகள் பூச்சியமாகும்.",
             r"\sum_{n=1}^{13} i^n + \sum_{n=0}^{12} i^n = i^{13} + i^0 = i + 1 = 1 + i")],
          [b("Common mistake: dropping «n=1»'s «i^0 = 1» term from «i^{n-1}».", "பொதுவான தவறு: «i^{n-1}»-ல் «n=1» எனும்போது கிடைக்கும் «i^0 = 1»-ஐ விடுப்பது.")],
          b("Option (1): «1 + i»", "விடை (1): «1 + i»", r"1 + i"),
          options=[b("«1 + i»", "«1 + i»"), b("«i»", "«i»"), b("«1»", "«1»"), b("«0»", "«0»")], correct=[1]),

        q(9, "3", 93, 99,
          [b("The area of the triangle formed by the complex numbers «z, iz,» and «z + iz» in the Argand's diagram is",
             "«iz,» மற்றும் «z + iz» என்ற கலப்பெண்கள் ஆர்கண்ட் தளத்தில் உருவாக்கும் முக்கோணத்தின் பரப்பளவு")],
          [b("The Tamil print omits the vertex «z». Using all three vertices from the English print, subtract the vertices «z» and «iz» from the right-angle vertex «z+iz».",
             "தமிழ் அச்சில் «z» என்ற முனைப்புள்ளி விடுபட்டுள்ளது. ஆங்கில அச்சில் உள்ள மூன்று முனைப்புள்ளிகளையும் கொண்டு, செங்கோண முனை «z+iz»-இலிருந்து «z», «iz» ஆகியவற்றைக் கழிக்கவும்.",
             r"(z+iz)-z=iz", r"(z+iz)-iz=z"),
           b("Multiplication by «i» rotates a vector through a right angle without changing its length. These two sides meet at a right angle and each has length «|z|».",
             "«i»-ஆல் பெருக்குவது ஒரு வெக்டரின் நீளத்தை மாற்றாமல் செங்கோண அளவிற்குச் சுழற்றுகிறது. இவ்விரு பக்கங்களும் செங்கோணத்தில் சந்திக்கின்றன. ஒவ்வொன்றின் நீளமும் «|z|».",
             r"\frac12 |z|\,|iz|=\frac12 |z|^2")],
          [b("For «z=1» the vertices «(1,0), (0,1), (1,1)» form a right triangle of area one half. If «z=0», all three coincide and the area formula gives zero.",
             "«z=1» எனில் «(1,0), (0,1), (1,1)» ஆகிய முனைப்புள்ளிகள் அரை சதுர அலகுப் பரப்புள்ள செங்கோண முக்கோணத்தைத் தருகின்றன. «z=0» எனில் மூன்று முனைகளும் ஒன்றுகின்றன. சூத்திரம் பூச்சியப் பரப்பைத் தருகிறது.")],
          b("Option (1), using the three vertices", "மூன்று முனைப்புள்ளிகளையும் பயன்படுத்தினால் முதல் தேர்வு", r"\frac{1}{2}|z|^2"),
          options=[b("«\\frac{1}{2}|z|^2»", "«\\frac{1}{2}|z|^2»"), b("«|z|^2»", "«|z|^2»"), b("«\\frac{3}{2}|z|^2»", "«\\frac{3}{2}|z|^2»"), b("«2|z|^2»", "«2|z|^2»")], correct=[1],
          assessmentHold=source["3"]["assessmentHold"],
          figure={
              "src": "argand-area-triangle.svg",
              "placement": "quick",
              "alt": {"en": "At z=1 the triangle joins (1, 0), (0, 1) and (1, 1), with the right angle at (1, 1).",
                      "ta": "z=1 எனில் முக்கோணத்தின் முனைகள் (1, 0), (0, 1), (1, 1). செங்கோணம் (1, 1)-இல் உள்ளது."},
              "caption": b(r"Example with «z=1». The right angle is at «z+iz», and the origin is outside the shaded triangle.",
                           r"«z=1» என்ற எடுத்துக்காட்டு. செங்கோணம் «z+iz»-இல் உள்ளது. ஆதி நிழலிட்ட முக்கோணத்திற்கு வெளியே உள்ளது."),
          }),

        q(9, "4", 93, 99,
          [b("The conjugate of a complex number is «\\dfrac{1}{i - 2}». Then, the complex number is",
             "ஒரு கலப்பெண்ணின் இணை கலப்பெண் «\\dfrac{1}{i - 2}» எனில், அந்த கலப்பெண்")],
          [b("Take the conjugate of «\\dfrac{1}{i - 2}» by replacing «i» with «-i».", "«i»-க்குப் பதிலாக «-i» இட்டு இணைக் கலப்பெண் காண்க.",
             r"z = \overline{\left(\frac{1}{i - 2}\right)} = \frac{1}{-i - 2} = \frac{-1}{i + 2}")],
          [b("Since «\\overline{\\bar{z}} = z», conjugating again recovers the original complex number.", "«\\overline{\\bar{z}} = z» என்பதால் மீண்டும் இணை எடுத்தால் மூலக் கலப்பெண் கிடைக்கும்.")],
          b("Option (2): «\\frac{-1}{i + 2}»", "விடை (2): «\\frac{-1}{i + 2}»", r"\frac{-1}{i + 2}"),
          options=[b("«\\frac{1}{i + 2}»", "«\\frac{1}{i + 2}»"), b("«\\frac{-1}{i + 2}»", "«\\frac{-1}{i + 2}»"), b("«\\frac{-1}{i - 2}»", "«\\frac{-1}{i - 2}»"), b("«\\frac{1}{i - 2}»", "«\\frac{1}{i - 2}»")], correct=[2]),

        q(9, "5", 93, 99,
          [b("If «z = \\dfrac{(\\sqrt{3} + i)^3 (3i + 4)^2}{(8 + 6i)^2}», then «|z|» is equal to",
             "«z = \\dfrac{(\\sqrt{3} + i)^3 (3i + 4)^2}{(8 + 6i)^2}» எனில், «|z|»-ன் மதிப்பு")],
          [b("Take moduli factor-by-factor.", "காரணி வாரியாக மட்டு எடுக்கவும்.",
             r"|z| = \frac{|\sqrt{3}+i|^3 |3i+4|^2}{|8+6i|^2} = \frac{2^3 \cdot 5^2}{10^2} = \frac{8 \times 25}{100} = 2")],
          [b("Computing moduli first avoids expanding powers.", "முதலில் மட்டு காண்பதால் அடுக்குகளை விரிக்கத் தேவையில்லை.")],
          b("Option (3): «2»", "விடை (3): «2»", r"2"),
          options=[b("«0»", "«0»"), b("«1»", "«1»"), b("«2»", "«2»"), b("«3»", "«3»")], correct=[3]),

        q(9, "6", 93, 99,
          [b("If «z» is a non zero complex number, such that «2iz^2 = \\bar{z}» then «|z|» is",
             "«z» எனும் பூஜ்ஜியமற்ற கலப்பெண்ணிற்கு «2iz^2 = \\bar{z}» எனில், «|z|»-ன் மதிப்பு")],
          [b("Take moduli on both sides and divide by «|z| \\neq 0».", "இருபுறமும் மட்டு எடுத்து «|z| \\neq 0»-ஆல் வகுக்கவும்.",
             r"2|i||z|^2 = |\bar{z}| \implies 2|z|^2 = |z| \implies |z| = \frac{1}{2}")],
          [b("Since «z \\neq 0», «|z| > 0» so dividing by «|z|» is valid.", "«z \\neq 0» என்பதால் «|z| > 0». எனவே «|z|» ஆல் வகுக்கலாம்.")],
          b("Option (1): «\\frac{1}{2}»", "விடை (1): «\\frac{1}{2}»", r"\frac{1}{2}"),
          options=[b("«\\frac{1}{2}»", "«\\frac{1}{2}»"), b("«1»", "«1»"), b("«2»", "«2»"), b("«3»", "«3»")], correct=[1]),

        q(9, "7", 93, 99,
          [b("If «|z - 2 + i| \\le 2», then the greatest value of «|z|» is",
             "«|z - 2 + i| \\le 2» எனில், «|z|»-ன் மீப்பெரு மதிப்பு")],
          [b("Apply the triangle inequality to «z = (z - 2 + i) + (2 - i)».", "முக்கோண சமனிலியைப் பயன்படுத்துக.",
             r"|z| \le |z - 2 + i| + |2 - i| \le 2 + \sqrt{2^2 + (-1)^2} = \sqrt{5} + 2")],
          [b("Geometrically, the farthest point on the disk of radius 2 centred at «2 - i» is at distance «\\sqrt{5} + 2» from the origin.",
                "வடிவியலாக, மையம் «2 - i», ஆரம் 2 கொண்ட வட்டத் தகட்டில் ஆதியிலிருந்து மிகத் தொலைவில் உள்ள புள்ளி «\\sqrt{5} + 2» தொலைவில் உள்ளது.")],
          b("Option (4): «\\sqrt{5} + 2»", "விடை (4): «\\sqrt{5} + 2»", r"\sqrt{5} + 2"),
          options=[b("«\\sqrt{3} - 2»", "«\\sqrt{3} - 2»"), b("«\\sqrt{3} + 2»", "«\\sqrt{3} + 2»"), b("«\\sqrt{5} - 2»", "«\\sqrt{5} - 2»"), b("«\\sqrt{5} + 2»", "«\\sqrt{5} + 2»")], correct=[4]),

        q(9, "8", 93, 99,
          [b(r"If «\left|z - \dfrac{3}{z}\right| = 2», then the least value of «|z|» is",
             r"«\left|z - \dfrac{3}{z}\right| = 2» எனில், «|z|»-ன் மீப்பெரு மதிப்பு")],
          [b(r"Let «r=|z|>0». The reverse triangle inequality bounds «r-\dfrac3r» on both sides.",
             r"«r=|z|>0» என்க. எதிர் முக்கோணச் சமனிலியால் «r-\dfrac3r»-க்கு இருபுற எல்லைகள் கிடைக்கும்.",
             r"-2\le r-\dfrac3r\le 2",
             r"(r+3)(r-1)\ge0", r"(r-3)(r+1)\le0",
             r"1\le r\le 3"),
           b("Both bounds are attained by positive real values of «z».",
             "«z»-க்கு நேர்ம மெய்யெண் மதிப்புகளை எடுத்தால் இரு எல்லைகளும் கிடைக்கும்.",
             r"\left|1-\dfrac31\right|=2", r"\left|3-\dfrac33\right|=2")],
          [b("Textbook discrepancy: the English question asks for the least value and the Tamil question asks for the greatest. Both printed answer keys give option 1. The mathematical answer depends on the wording of the question.",
             "பாடநூல் வேறுபாடு: ஆங்கில வினா மீச்சிறு மதிப்பையும், தமிழ் வினா மீப்பெரு மதிப்பையும் கேட்கின்றன. இரு அச்சு விடைப்பட்டியல்களிலும் முதல் தேர்வே உள்ளது. கணிதப்படி விடை வினாவின் சொற்களைப் பொறுத்தது.")],
          b("Option (1) answers the English question. The two bounds are shown below.",
            "தமிழ் வினாவுக்குச் சரியான விடை மூன்றாவது தேர்வு. இரு எல்லைகளும் கீழே உள்ளன.",
            r"\min |z|=1,\qquad \max |z|=3"),
          options=[b("«1»", "«1»"), b("«2»", "«2»"), b("«3»", "«3»"), b("«5»", "«5»")],
          correct=[1], correctByLanguage={"ta": [3]}),

        q(9, "9", 93, 99,
          [b("If «|z| = 1», then the value of «\\dfrac{1 + z}{1 + \\bar{z}}» is",
             "«|z| = 1» எனில், «\\dfrac{1 + z}{1 + \\bar{z}}»-ன் மதிப்பு")],
          [b(r"Since «|z|=1», we have «z\ne0» and «\bar z=\dfrac1z». Cancel «1+z» only when «z\ne-1».",
             r"«|z|=1» என்பதால் «z\ne0» மற்றும் «\bar z=\dfrac1z». «z\ne-1» எனில் மட்டுமே «1+z»-ஐச் சுருக்கலாம்.",
             r"\dfrac{1+z}{1+\bar z}=\dfrac{z(1+z)}{1+z}=z\quad(z\ne-1)")],
          [b(r"At «z=-1», both numerator and denominator are zero. The original quotient is undefined.",
             r"«z=-1» எனில் தொகுதியும் பகுதியும் பூச்சியம். கொடுக்கப்பட்ட பின்னம் வரையறுக்கப்படவில்லை.")],
          b(r"Option (1): «z» for «z\ne-1». Undefined at «z=-1».",
            r"«z\ne-1» எனில் விடை (1): «z». «z=-1» எனில் வரையறுக்கப்படவில்லை.", r"z"),
          options=[b("«z»", "«z»"), b("«\\bar{z}»", "«\\bar{z}»"), b("«\\frac{1}{z}»", "«\\frac{1}{z}»"), b("«1»", "«1»")], correct=[1]),

        q(9, "10", 93, 99,
          [b("The solution of the equation «|z| - z = 1 + 2i» is",
             "«|z| - z = 1 + 2i» என்ற சமன்பாட்டின் தீர்வு")],
          [b("Let «z = x + iy» and equate real and imaginary parts.", "«z = x + iy» எனக் கொண்டு மெய், கற்பனைப் பகுதிகளைச் சமப்படுத்துக.",
             r"\begin{aligned} (\sqrt{x^2 + y^2} - x) - iy &= 1 + 2i \implies y = -2 \\ \sqrt{x^2 + 4} &= 1 + x \implies x^2 + 4 = 1 + 2x + x^2 \implies x = \frac{3}{2} \end{aligned}")],
          [b("Verification: «\\left|\\frac{3}{2} - 2i\\right| - \\left(\\frac{3}{2} - 2i\\right) = \\frac{5}{2} - \\frac{3}{2} + 2i = 1 + 2i».",
             "சரிபார்ப்பு: «\\left|\\frac{3}{2} - 2i\\right| - \\left(\\frac{3}{2} - 2i\\right) = \\frac{5}{2} - \\frac{3}{2} + 2i = 1 + 2i».")],
          b("Option (1): «\\frac{3}{2} - 2i»", "விடை (1): «\\frac{3}{2} - 2i»", r"\frac{3}{2} - 2i"),
          options=[b("«\\frac{3}{2} - 2i»", "«\\frac{3}{2} - 2i»"), b("«-\\frac{3}{2} + 2i»", "«-\\frac{3}{2} + 2i»"), b("«2 - \\frac{3}{2}i»", "«2 - \\frac{3}{2}i»"), b("«2 + \\frac{3}{2}i»", "«2 + \\frac{3}{2}i»")], correct=[1]),

        q(9, "11", 93, 99,
          [b("If «|z_1| = 1,\\; |z_2| = 2,\\; |z_3| = 3» and «|9z_1 z_2 + 4z_1 z_3 + z_2 z_3| = 12», then the value of «|z_1 + z_2 + z_3|» is",
             "«|z_1| = 1,\\; |z_2| = 2,\\; |z_3| = 3» மற்றும் «|9z_1 z_2 + 4z_1 z_3 + z_2 z_3| = 12» எனில், «|z_1 + z_2 + z_3|»-ன் மதிப்பு")],
          [b("Factor out «z_1 z_2 z_3» using «|z_1|^2=1, |z_2|^2=4, |z_3|^2=9».",
             "«|z_1|^2=1, |z_2|^2=4, |z_3|^2=9» கொண்டு «z_1 z_2 z_3»-ஐப் பொதுவாக எடுக்கவும்.",
             r"|z_1 z_2 z_3|\cdot|\bar{z}_3 + \bar{z}_2 + \bar{z}_1| = 12 \implies 6|z_1 + z_2 + z_3| = 12 \implies |z_1 + z_2 + z_3| = 2")],
          [b("This is the direct converse of Exercise 2.5 Q7.", "இது பயிற்சி 2.5 வினா 7-ன் நேரடி மறுதலை ஆகும்.")],
          b("Option (2): «2»", "விடை (2): «2»", r"2"),
          options=[b("«1»", "«1»"), b("«2»", "«2»"), b("«3»", "«3»"), b("«4»", "«4»")], correct=[2]),

        q(9, "12", 93, 100,
          [b("If «z» is a complex number such that «z \\in \\mathbb{C} \\setminus \\mathbb{R}» and «z + \\dfrac{1}{z} \\in \\mathbb{R}», then «|z|» is",
             "«z» என்ற கலப்பெண்ணானது «z \\in \\mathbb{C} \\setminus \\mathbb{R}» ஆகவும் «z + \\dfrac{1}{z} \\in \\mathbb{R}» எனவும் இருந்தால், «|z|»-ன் மதிப்பு")],
          [b("Since «z + \\frac{1}{z}» is real, it equals its conjugate.",
             "«z + \\frac{1}{z}» மெய் என்பதால் அதன் இணைக்குச் சமம்.",
             r"z + \frac{1}{z} = \bar{z} + \frac{1}{\bar{z}} \implies (z - \bar{z})\left(1 - \frac{1}{|z|^2}\right) = 0"),
           b("Since «z \\notin \\mathbb{R}», «z - \\bar{z} \\neq 0», hence «|z|^2 = 1 \\implies |z| = 1».",
             "«z \\notin \\mathbb{R}» என்பதால் «z - \\bar{z} \\neq 0»; எனவே «|z| = 1».")],
          [b("In rectangular form, «\\operatorname{Im}(z + 1/z) = y(1 - 1/|z|^2) = 0» with «y \\neq 0».",
             "செவ்வக வடிவில் «\\operatorname{Im}(z + 1/z) = y(1 - 1/|z|^2) = 0» மற்றும் «y \\neq 0».")],
          b("Option (2): «1»", "விடை (2): «1»", r"1"),
          options=[b("«0»", "«0»"), b("«1»", "«1»"), b("«2»", "«2»"), b("«3»", "«3»")], correct=[2]),

        q(9, "13", 94, 100,
          [b("«z_1, z_2» and «z_3» are complex numbers such that «z_1 + z_2 + z_3 = 0» and «|z_1| = |z_2| = |z_3| = 1» then «z_1^2 + z_2^2 + z_3^2» is",
             "«z_1, z_2,» மற்றும் «z_3» என்ற கலப்பெண்கள் «z_1 + z_2 + z_3 = 0» எனவும் «|z_1| = |z_2| = |z_3| = 1» ஆகவும் இருந்தால், «z_1^2 + z_2^2 + z_3^2»-ன் மதிப்பு")],
          [b("Take conjugates of «z_1 + z_2 + z_3 = 0» and use «\\bar{z}_k = 1/z_k».",
             "«z_1 + z_2 + z_3 = 0»-க்கு இணை எடுத்து «\\bar{z}_k = 1/z_k» பிரதியிடவும்.",
             r"\frac{1}{z_1} + \frac{1}{z_2} + \frac{1}{z_3} = 0 \implies z_1 z_2 + z_2 z_3 + z_3 z_1 = 0"),
           b("Expand the square of the sum and subtract twice the sum of the pairwise products.",
             "கூட்டுத்தொகையின் வர்க்கத்தை விரிக்கவும். ஒவ்வோர் இணையின் பெருக்கற்பலனையும் கூட்டி, அதன் இருமடங்கைக் கழிக்கவும்.",
             r"\begin{aligned} z_1^2+z_2^2+z_3^2 &= (z_1+z_2+z_3)^2-2(z_1z_2+z_2z_3+z_3z_1) \\ &= 0^2-2(0)=0 \end{aligned}")],
          [b("Geometrically, «z_1, z_2, z_3» form an equilateral triangle on the unit circle.",
             "வடிவியலாக «z_1, z_2, z_3» அலகு வட்டத்தில் ஒரு சமபக்க முக்கோணத்தை அமைக்கும்.")],
          b("Option (4): «0»", "விடை (4): «0»", r"0"),
          options=[b("«3»", "«3»"), b("«2»", "«2»"), b("«1»", "«1»"), b("«0»", "«0»")], correct=[4]),

        q(9, "14", 94, 100,
          [b("If «\\dfrac{z - 1}{z + 1}» is purely imaginary, then «|z|» is",
             "«\\dfrac{z - 1}{z + 1}» என்பது முழுவதும் கற்பனை எனில், «|z|»-ன் மதிப்பு")],
          [b(r"The denominator requires «z\ne-1». A purely imaginary value satisfies «w+\bar w=0».",
             r"பகுதி பூச்சியமல்ல என்பதற்கு «z\ne-1». தனிக் கற்பனை எண் «w+\bar w=0»-ஐ நிறைவு செய்யும்.",
             r"\frac{z - 1}{z + 1} + \frac{\bar{z} - 1}{\bar{z} + 1} = 0 \implies 2(z\bar{z} - 1) = 0 \implies |z| = 1")],
          [b(r"At «z=1» the quotient is zero. On the rest of the unit circle, excluding «z=-1», the two segments from «z» to the diameter endpoints are perpendicular.",
             r"«z=1» எனில் பின்னத்தின் மதிப்பு பூச்சியம். «z=-1»-ஐ விலக்கி, அலகு வட்டத்தின் பிற «z» புள்ளிகளிலிருந்து விட்டத்தின் இரு முனைகளுக்கும் வரையும் கோட்டுத்துண்டுகள் ஒன்றுக்கொன்று செங்குத்தானவை.")],
          b("Option (2): «1»", "விடை (2): «1»", r"1"),
          options=[b("«\\frac{1}{2}»", "«\\frac{1}{2}»"), b("«1»", "«1»"), b("«2»", "«2»"), b("«3»", "«3»")], correct=[2]),

        q(9, "15", 94, 100,
          [b("If «z = x + iy» is a complex number such that «|z + 2| = |z - 2|», then the locus of «z» is",
             "«z = x + iy» என்ற கலப்பெண்ணிற்கு «|z + 2| = |z - 2|» எனில், «z»-ன் நியமப்பாதை")],
          [b("Square both sides with «z = x + iy».", "«z = x + iy» எனப் பிரதியிட்டு வர்க்கப்படுத்தவும்.",
             r"(x + 2)^2 + y^2 = (x - 2)^2 + y^2 \implies 8x = 0 \implies x = 0 \text{ (imaginary axis)}")],
          [b("«x = 0» is the imaginary axis (the perpendicular bisector of «-2» and «2»).",
             "«-2» மற்றும் «2» ஐ இணைக்கும் கோட்டுத்துண்டின் செங்குத்து இருசமவெட்டி «x = 0» என்ற கற்பனை அச்சு.")],
          b("Option (2): imaginary axis", "விடை (2): கற்பனை அச்சு", r"x = 0"),
          options=[b("real axis", "மெய் அச்சு"), b("imaginary axis", "கற்பனை அச்சு"), b("ellipse", "நீள்வட்டம்"), b("circle", "வட்டம்")], correct=[2]),

        q(9, "16", 94, 100,
          [b("The principal argument of «\\dfrac{3}{-1 + i}» is",
             "«\\dfrac{3}{-1 + i}» என்ற கலப்பெண்ணின் முதன்மை வீச்சு")],
          [b("Rationalize or subtract arguments.", "பகுதியை மெய்யாக்கிச் சுருக்கவும்.",
             r"\frac{3}{-1 + i} = \frac{3(-1 - i)}{2} = -\frac{3}{2} - \frac{3}{2}i")],
          [b("This lies in Quadrant III with «|y/x| = 1», so «\\theta = -\\left(\\pi - \\frac{\\pi}{4}\\right) = -\\frac{3\\pi}{4}».",
             "«|y/x| = 1» என்பதால் சார்புக் கோணம் ஒரு செங்கோணத்தின் பாதி. மூன்றாம் கால்பகுதியில் இருப்பதால் «\\theta = -\\left(\\pi - \\frac{\\pi}{4}\\right) = -\\frac{3\\pi}{4}».")],
          b("Option (3): «\\frac{-3\\pi}{4}»", "விடை (3): «\\frac{-3\\pi}{4}»", r"\frac{-3\pi}{4}"),
          options=[b("«\\frac{-5\\pi}{6}»", "«\\frac{-5\\pi}{6}»"), b("«\\frac{-2\\pi}{3}»", "«\\frac{-2\\pi}{3}»"), b("«\\frac{-3\\pi}{4}»", "«\\frac{-3\\pi}{4}»"), b("«\\frac{-\\pi}{2}»", "«\\frac{-\\pi}{2}»")], correct=[3]),

        q(9, "17", 94, 100,
          [b("The principal argument of «(\\sin 40^\\circ + i\\cos 40^\\circ)^5» is",
             "«(\\sin 40^\\circ + i\\cos 40^\\circ)^5»-ன் முதன்மை வீச்சு")],
          [b("Convert to «\\cos\\theta + i\\sin\\theta» form first.", "முதலில் «\\cos\\theta + i\\sin\\theta» வடிவிற்கு மாற்றவும்.",
             r"(\cos 50^\circ + i\sin 50^\circ)^5 = \cos 250^\circ + i\sin 250^\circ = \cos(-110^\circ) + i\sin(-110^\circ)")],
          [b("Since the principal argument lies in «(-180^\\circ, 180^\\circ]», «250^\\circ - 360^\\circ = -110^\\circ».",
             "முதன்மை வீச்சு «(-180^\\circ, 180^\\circ]»-ல் அமைய «250^\\circ - 360^\\circ = -110^\\circ».")],
          b("Option (1): «-110^\\circ»", "விடை (1): «-110^\\circ»", r"-110^\circ"),
          options=[b("«-110^\\circ»", "«-110^\\circ»"), b("«-70^\\circ»", "«-70^\\circ»"), b("«70^\\circ»", "«70^\\circ»"), b("«110^\\circ»", "«110^\\circ»")], correct=[1]),

        q(9, "18", 94, 100,
          [b("If «(1 + i)(1 + 2i)(1 + 3i)\\cdots(1 + ni) = x + iy», then «2 \\cdot 5 \\cdot 10 \\cdots (1 + n^2)» is",
             "«(1 + i)(1 + 2i)(1 + 3i)\\cdots(1 + ni) = x + iy» எனில், «2 \\cdot 5 \\cdot 10 \\cdots (1 + n^2)»-ன் மதிப்பு")],
          [b("Take modulus on both sides and square.", "இருபுறமும் மட்டு எடுத்து வர்க்கப்படுத்தவும்.",
             r"|1+i|^2 |1+2i|^2 \cdots |1+ni|^2 = |x+iy|^2 \implies 2 \cdot 5 \cdot 10 \cdots (1 + n^2) = x^2 + y^2")],
          [b("Verification: «|1 + ki|^2 = 1 + k^2».", "சரிபார்ப்பு: «|1 + ki|^2 = 1 + k^2».")],
          b("Option (3): «x^2 + y^2»", "விடை (3): «x^2 + y^2»", r"x^2 + y^2"),
          options=[b("«1»", "«1»"), b("«i»", "«i»"), b("«x^2 + y^2»", "«x^2 + y^2»"), b("«1 + n^2»", "«1 + n^2»")], correct=[3]),

        q(9, "19", 94, 100,
          [b("If «\\omega \\neq 1» is a cubic root of unity and «(1 + \\omega)^7 = A + B\\omega», then «(A, B)» equals",
             "«\\omega \\neq 1» என்பது ஒன்றின் முப்படி மூலம் மற்றும் «(1 + \\omega)^7 = A + B\\omega» எனில், «(A, B)» என்பது")],
          [b("Use «1 + \\omega = -\\omega^2» and «\\omega^3 = 1».", "«1 + \\omega = -\\omega^2» மற்றும் «\\omega^3 = 1» பயன்படுத்துக.",
             r"(1 + \omega)^7 = (-\omega^2)^7 = -\omega^{14} = -\omega^2 = 1 + \omega \implies (A, B) = (1, 1)")],
          [b("Since «1 + \\omega + \\omega^2 = 0», «-\\omega^2 = 1 + \\omega».", "«1 + \\omega + \\omega^2 = 0» என்பதால் «-\\omega^2 = 1 + \\omega».")],
          b("Option (4): «(1, 1)»", "விடை (4): «(1, 1)»", r"(1, 1)"),
          options=[b("«(1, 0)»", "«(1, 0)»"), b("«(-1, 1)»", "«(-1, 1)»"), b("«(0, 1)»", "«(0, 1)»"), b("«(1, 1)»", "«(1, 1)»")], correct=[4]),

        q(9, "20", 94, 100,
          [b("The principal argument of the complex number «\\dfrac{(1 + i\\sqrt{3})^2}{4i(1 - i\\sqrt{3})}» is",
             "«\\dfrac{(1 + i\\sqrt{3})^2}{4i(1 - i\\sqrt{3})}» என்ற கலப்பெண்ணின் முதன்மை வீச்சு")],
          [b("Compute arguments of each factor: «\\arg(1+i\\sqrt{3}) = \\frac{\\pi}{3}», «\\arg(i) = \\frac{\\pi}{2}», «\\arg(1-i\\sqrt{3}) = -\\frac{\\pi}{3}».",
             "ஒவ்வொரு காரணியின் வீச்சையும் பயன்படுத்திச் சுருக்கவும்.",
             r"\arg(z) = 2\left(\frac{\pi}{3}\right) - \left(\frac{\pi}{2} - \frac{\pi}{3}\right) = \frac{2\pi}{3} - \frac{\pi}{6} = \frac{\pi}{2}")],
          [b("Verification: «z = \\frac{4\\operatorname{cis}(2\\pi/3)}{8\\operatorname{cis}(\\pi/6)} = \\frac{1}{2}\\operatorname{cis}\\frac{\\pi}{2} = \\frac{i}{2}».",
             "துருவ வடிவில் சரிபார்க்க. «z = \\frac{4\\operatorname{cis}(2\\pi/3)}{8\\operatorname{cis}(\\pi/6)} = \\frac{1}{2}\\operatorname{cis}\\frac{\\pi}{2} = \\frac{i}{2}».")],
          b("Option (4): «\\frac{\\pi}{2}»", "விடை (4): «\\frac{\\pi}{2}»", r"\frac{\pi}{2}"),
          options=[b("«\\frac{2\\pi}{3}»", "«\\frac{2\\pi}{3}»"), b("«\\frac{\\pi}{6}»", "«\\frac{\\pi}{6}»"), b("«\\frac{5\\pi}{6}»", "«\\frac{5\\pi}{6}»"), b("«\\frac{\\pi}{2}»", "«\\frac{\\pi}{2}»")], correct=[4]),

        q(9, "21", 94, 100,
          [b("If «\\alpha» and «\\beta» are the roots of «x^2 + x + 1 = 0», then «\\alpha^{2020} + \\beta^{2020}» is",
             "«x^2 + x + 1 = 0» என்ற சமன்பாட்டின் மூலங்கள் «\\alpha» மற்றும் «\\beta» எனில், «\\alpha^{2020} + \\beta^{2020}»-ன் மதிப்பு")],
          [b("The roots of «x^2 + x + 1 = 0» are «\\omega» and «\\omega^2».", "இதன் மூலங்கள் «\\omega» மற்றும் «\\omega^2» ஆகும்.",
             r"\omega^{2020} + \omega^{4040} = \omega^{3(673)+1} + \omega^{3(1346)+2} = \omega + \omega^2 = -1")],
          [b("Check both remainders after dividing the exponents by three.",
             "இரு அடுக்குகளையும் மூன்றால் வகுத்துக் கிடைக்கும் மீதிகளைச் சரிபார்க்கவும்.",
             r"2020 \equiv 1 \pmod{3}", r"4040 \equiv 2 \pmod{3}")],
          b("Option (2): «-1»", "விடை (2): «-1»", r"-1"),
          options=[b("«-2»", "«-2»"), b("«-1»", "«-1»"), b("«1»", "«1»"), b("«2»", "«2»")], correct=[2]),

        q(9, "22", 94, 100,
          [b("The product of all four values of «\\left(\\cos\\dfrac{\\pi}{3} + i\\sin\\dfrac{\\pi}{3}\\right)^{\\frac{3}{4}}» is",
             "«\\left(\\cos\\dfrac{\\pi}{3} + i\\sin\\dfrac{\\pi}{3}\\right)^{\\frac{3}{4}}»-ன் எல்லா நான்கு மதிப்புகளின் பெருக்குத் தொகை")],
          [b("Cube first to get «\\cos\\pi + i\\sin\\pi = -1», then take fourth roots.", "முதலில் முப்படி எடுத்தால் «-1» கிடைக்கும்; பின் நான்காம் படி மூலங்களைப் பெருக்கவும்.",
             r"z_k = \operatorname{cis}\frac{\pi + 2k\pi}{4}\;(k=0,1,2,3) \implies \prod_{k=0}^3 z_k = \operatorname{cis}\left(\frac{\pi + 3\pi + 5\pi + 7\pi}{4}\right) = \operatorname{cis}(4\pi) = 1")],
          [b("For «z^4 = -1», by Vieta's formula on «z^4 + 1 = 0», the product of the 4 roots is «(-1)^4(1) = 1».",
             "வியட்டாவின் சூத்திரப்படி «z^4 = -1» அதாவது «z^4 + 1 = 0» என்ற சமன்பாட்டின் 4 மூலங்களின் பெருக்கற்பலன் «(-1)^4(1) = 1».")],
          b("Option (3): «1»", "விடை (3): «1»", r"1"),
          options=[b("«-2»", "«-2»"), b("«-1»", "«-1»"), b("«1»", "«1»"), b("«2»", "«2»")], correct=[3]),

        q(9, "23", 94, 100,
          [b("If «\\omega \\neq 1» is a cubic root of unity and «\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & -\\omega^2 - 1 & \\omega^2 \\\\ 1 & \\omega^2 & \\omega^7 \\end{vmatrix} = 3k», then «k» is equal to",
             "«\\omega \\neq 1» என்பது ஒன்றின் முப்படி மூலம் மற்றும் «\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & -\\omega^2 - 1 & \\omega^2 \\\\ 1 & \\omega^2 & \\omega^7 \\end{vmatrix} = 3k» எனில், «k»-ன் மதிப்பு")],
          [b("Simplify «-\\omega^2 - 1 = \\omega» and «\\omega^7 = \\omega», then subtract Row 1 from Rows 2 and 3.",
             "«-\\omega^2 - 1 = \\omega» மற்றும் «\\omega^7 = \\omega» எனச் சுருக்கி, நிரை 2 மற்றும் 3-லிருந்து நிரை 1-ஐக் கழிக்கவும்.",
             r"\begin{vmatrix} 1 & 1 & 1 \\ 0 & \omega - 1 & \omega^2 - 1 \\ 0 & \omega^2 - 1 & \omega - 1 \end{vmatrix} = (\omega - 1)^2 - (\omega^2 - 1)^2 = (\omega - \omega^2)(\omega + \omega^2 - 2) = -3(\omega - \omega^2)"),
           b("Use the book’s convention for omega, the cube root with positive imaginary part.",
             "பாடநூல் மரபின்படி நேர்மக் கற்பனைப் பகுதியைக் கொண்ட முப்படி மூலத்தை ஒமேகா என்க.",
             r"\omega=\operatorname{cis}(2\pi/3)",
             r"\omega-\omega^2=i\sqrt3",
             r"3k=-3i\sqrt3")],
          [b("If the other non-real cube root is called omega instead, swapping the two roots reverses the sign of the determinant and of k. The printed choice uses the book’s fixed convention.",
             "மற்ற மெய்யல்லா முப்படி மூலத்தை ஒமேகா என எடுத்தால் இரு மூலங்களும் இடம் மாறும். அணிக்கோவையின் குறியும் k-இன் குறியும் மாறும். அச்சு விடை பாடநூலின் நிலையான மரபைப் பயன்படுத்துகிறது.",
             r"k=-i\sqrt3\quad(\omega=\operatorname{cis}(2\pi/3))",
             r"k=i\sqrt3\quad(\omega=\operatorname{cis}(4\pi/3))")],
          b("Choice 4 under the textbook convention.", "பாடநூல் மரபின்படி விடை 4.", r"-\sqrt3i"),
          options=[b("«1»", "«1»"), b("«-1»", "«-1»"), b("«\\sqrt{3}i»", "«\\sqrt{3}i»"), b("«-\\sqrt{3}i»", "«-\\sqrt{3}i»")], correct=[4]),

        q(9, "24", 94, 101,
          [b("The value of «\\left(\\dfrac{1 + \\sqrt{3}i}{1 - \\sqrt{3}i}\\right)^{10}» is",
             "«\\left(\\dfrac{1 + \\sqrt{3}i}{1 - \\sqrt{3}i}\\right)^{10}»-ன் மதிப்பு")],
          [b("Convert numerator and denominator to polar form.", "தொகுதி மற்றும் பகுதியைத் துருவ வடிவிற்கு மாற்றுக.",
             r"\left(\frac{2\operatorname{cis}\frac{\pi}{3}}{2\operatorname{cis}\left(-\frac{\pi}{3}\right)}\right)^{10} = \left(\operatorname{cis}\frac{2\pi}{3}\right)^{10} = \operatorname{cis}\frac{20\pi}{3} = \operatorname{cis}\left(6\pi + \frac{2\pi}{3}\right) = \operatorname{cis}\frac{2\pi}{3}")],
          [b("Verification: «\\frac{1+i\\sqrt{3}}{1-i\\sqrt{3}} = \\omega», so «\\omega^{10} = \\omega = \\operatorname{cis}\\frac{2\\pi}{3}».",
             "«\\frac{1+i\\sqrt{3}}{1-i\\sqrt{3}} = \\omega» எனவே «\\omega^{10} = \\omega = \\operatorname{cis}\\frac{2\\pi}{3}».")],
          b("Option (1): «\\operatorname{cis}\\frac{2\\pi}{3}»", "விடை (1): «\\operatorname{cis}\\frac{2\\pi}{3}»", r"\operatorname{cis}\frac{2\pi}{3}"),
          options=[b("«\\operatorname{cis}\\frac{2\\pi}{3}»", "«\\operatorname{cis}\\frac{2\\pi}{3}»"), b("«\\operatorname{cis}\\frac{4\\pi}{3}»", "«\\operatorname{cis}\\frac{4\\pi}{3}»"), b("«-\\operatorname{cis}\\frac{2\\pi}{3}»", "«-\\operatorname{cis}\\frac{2\\pi}{3}»"), b("«-\\operatorname{cis}\\frac{4\\pi}{3}»", "«-\\operatorname{cis}\\frac{4\\pi}{3}»")], correct=[1]),

        q(9, "25", 95, 101,
          [b("If «\\omega = \\operatorname{cis}\\dfrac{2\\pi}{3}», then the number of distinct roots of «\\begin{vmatrix} z + 1 & \\omega & \\omega^2 \\\\ \\omega & z + \\omega^2 & 1 \\\\ \\omega^2 & 1 & z + \\omega \\end{vmatrix} = 0»",
             "«\\omega = \\operatorname{cis}\\dfrac{2\\pi}{3}» எனில் «\\begin{vmatrix} z + 1 & \\omega & \\omega^2 \\\\ \\omega & z + \\omega^2 & 1 \\\\ \\omega^2 & 1 & z + \\omega \\end{vmatrix} = 0» என்ற சமன்பாட்டின் வெவ்வேறான மூலங்களின் எண்ணிக்கை")],
          [b("Add Columns 2 and 3 to Column 1 using «1 + \\omega + \\omega^2 = 0».",
             "நிரல் 1 உடன் நிரல் 2 மற்றும் 3-ஐக் கூட்டுக («1 + \\omega + \\omega^2 = 0»).",
             r"\begin{vmatrix} z & \omega & \omega^2 \\ z & z+\omega^2 & 1 \\ z & 1 & z+\omega \end{vmatrix} = z \begin{vmatrix} 1 & \omega & \omega^2 \\ 0 & z+\omega^2-\omega & 1-\omega^2 \\ 0 & 1-\omega & z+\omega-\omega^2 \end{vmatrix}"),
           b("Expand the «2 \\times 2» determinant.", "«2 \\times 2» அணிக்கோவையை விரிக்கவும்.",
             r"z\bigl((z^2 - (\omega - \omega^2)^2) - (1-\omega)(1-\omega^2)\bigr) = z\bigl((z^2 + 3) - 3\bigr) = z^3 = 0"),
           b("The only distinct root is «z = 0» (with multiplicity 3), so there is «1» distinct root.",
             "«z = 0» (மடங்கு 3) மட்டுமே தீர்வு என்பதால் வெவ்வேறான மூலங்களின் எண்ணிக்கை «1».")],
          [b("Common mistake: confusing degree 3 (3 roots with multiplicity) with 3 distinct roots.",
             "பொதுவான தவறு: படி 3 என்பதால் 3 வெவ்வேறு மூலங்கள் எனக் கருதுவது. ஒரே மூலம் பலமுறை வந்தால் ஒவ்வொரு முறையும் எண்ணினால்தான் மொத்தம் 3 மூலங்கள் கிடைக்கும்.")],
          b("Option (1): «1»", "விடை (1): «1»", r"1"),
          options=[b("«1»", "«1»"), b("«2»", "«2»"), b("«3»", "«3»"), b("«4»", "«4»")], correct=[1]),
    ]
