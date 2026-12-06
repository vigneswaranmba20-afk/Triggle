"""Chapter 3 Theory of Equations: Worked Examples 3.1–3.31 (2025 TN edition)."""
from content import block as b, pair as p

INV = {
    1: (101, 108), 2: (101, 108), 3: (104, 112), 4: (105, 113), 5: (105, 113),
    6: (105, 114), 7: (106, 114), 8: (108, 116), 9: (110, 118), 10: (110, 119),
    11: (111, 120), 12: (111, 120), 13: (111, 120), 14: (111, 121), 15: (114, 124),
    16: (114, 125), 17: (115, 125), 18: (115, 126), 19: (116, 126), 20: (116, 126),
    21: (116, 127), 22: (117, 127), 23: (117, 128), 24: (118, 128), 25: (119, 129),
    26: (119, 130), 27: (122, 133), 28: (122, 133), 29: (123, 134), 30: (126, 138),
    31: (127, 138),
}


def ex(n, prompt, quick, deep, answer, **extra):
    en_p, ta_p = INV[n]
    return dict(
        id=f"g12-ch3-example-3.{n}",
        chapter=3,
        exercise="3.examples",
        kind="textbook-example",
        key=f"3.{n}",
        pages=p(en_p, ta_p),
        prompt=prompt,
        quick=quick,
        deep=deep,
        answer=answer,
        **extra,
    )


def records():
    return [
        # Example 3.1
        ex(1,
           [b("If «\\alpha» and «\\beta» are the roots of the quadratic equation «17x^2 + 43x - 73 = 0», construct a quadratic equation whose roots are «\\alpha + 2» and «\\beta + 2».",
              "«17x^2 + 43x - 73 = 0» எனும் இருபடிச் சமன்பாட்டின் மூலங்கள், «\\alpha» மற்றும் «\\beta» எனில் «\\alpha + 2» மற்றும் «\\beta + 2» என்பவற்றை மூலங்களாகக் கொண்ட ஒரு இருபடிச் சமன்பாட்டை உருவாக்கவும்.")],
           [
               b("By Vieta's formulas, «\\alpha + \\beta = -\\dfrac{43}{17}» and «\\alpha\\beta = -\\dfrac{73}{17}».",
                 "வியட்டாவின் சூத்திரப்படி «\\alpha + \\beta = -\\dfrac{43}{17}» மற்றும் «\\alpha\\beta = -\\dfrac{73}{17}»."),
               b("Compute the sum and product of the new roots «\\alpha+2» and «\\beta+2».",
                 "புதிய மூலங்களின் கூடுதல் மற்றும் பெருக்கற்பலனைக் காண்க.",
                 r"\begin{aligned} S &= (\alpha+2)+(\beta+2) = -\frac{43}{17} + 4 = \frac{25}{17} \\ P &= (\alpha+2)(\beta+2) = \alpha\beta + 2(\alpha+\beta) + 4 = -\frac{73}{17} + 2\left(-\frac{43}{17}\right) + 4 = -\frac{91}{17} \end{aligned}"),
               b("Form «x^2 - Sx + P = 0» and multiply by 17.",
                 "«x^2 - Sx + P = 0» அமைத்து 17-ஆல் பெருக்குக.",
                 r"x^2 - \frac{25}{17}x - \frac{91}{17} = 0 \implies 17x^2 - 25x - 91 = 0")
           ],
           [
               b("Alternatively, replacing «x» by «x-2» in «17x^2+43x-73=0» shifts the roots by «+2»: «17(x-2)^2 + 43(x-2) - 73 = 17x^2 - 25x - 91 = 0».",
                 "மாற்று வழி: «x»-க்குப் பதிலாக «x-2» எனப் பிரதியிட்டாலும் «17x^2 - 25x - 91 = 0» கிடைக்கும்.")
           ],
           b("The required quadratic equation is", "தேவையான இருபடிச் சமன்பாடு", r"17x^2 - 25x - 91 = 0")),

        # Example 3.2
        ex(2,
           [b("If «\\alpha» and «\\beta» are the roots of the quadratic equation «2x^2 - 7x + 13 = 0», construct a quadratic equation whose roots are «\\alpha^2» and «\\beta^2».",
              "«2x^2 - 7x + 13 = 0» எனும் இருபடிச் சமன்பாட்டின் மூலங்கள் «\\alpha» மற்றும் «\\beta» எனில் «\\alpha^2» மற்றும் «\\beta^2» ஆகியவற்றை மூலங்களாகக் கொண்ட ஒரு இருபடிச் சமன்பாட்டை உருவாக்கவும்.")],
           [
               b("From the given equation, «\\alpha + \\beta = \\dfrac{7}{2}» and «\\alpha\\beta = \\dfrac{13}{2}».",
                 "கொடுக்கப்பட்ட சமன்பாட்டிலிருந்து «\\alpha + \\beta = \\dfrac{7}{2}» மற்றும் «\\alpha\\beta = \\dfrac{13}{2}»."),
               b("Compute «\\alpha^2 + \\beta^2» and «\\alpha^2 \\beta^2».",
                 "«\\alpha^2 + \\beta^2» மற்றும் «\\alpha^2 \\beta^2» ஆகியவற்றைக் காண்க.",
                 r"\begin{aligned} \alpha^2 + \beta^2 &= (\alpha+\beta)^2 - 2\alpha\beta = \frac{49}{4} - 13 = -\frac{3}{4} \\ \alpha^2\beta^2 &= (\alpha\beta)^2 = \frac{169}{4} \end{aligned}"),
               b("Form «x^2 - Sx + P = 0» and multiply by 4.",
                 "«x^2 - Sx + P = 0» அமைத்து 4-ஆல் பெருக்குக.",
                 r"x^2 + \frac{3}{4}x + \frac{169}{4} = 0 \implies 4x^2 + 3x + 169 = 0")
           ],
           [
               b("The sum of the squares equals «49/4-13=-3/4». A negative value is possible here because the roots are non-real: «49-104<0».",
                 "மூலங்களின் வர்க்கங்களின் கூடுதல் «49/4-13=-3/4». இங்கு «49-104<0» என்பதால் மூலங்கள் மெய்யெண்கள் அல்ல. எனவே இக்கூடுதல் குறை எண்ணாக இருக்கலாம்.")
           ],
           b("The required quadratic equation is", "தேவையான இருபடிச் சமன்பாடு", r"4x^2 + 3x + 169 = 0")),

        # Example 3.3
        ex(3,
           [b("If «\\alpha, \\beta», and «\\gamma» are the roots of the equation «x^3 + px^2 + qx + r = 0», find the value of «\\sum \\dfrac{1}{\\beta\\gamma}» in terms of the coefficients.",
              "«\\alpha, \\beta», «\\gamma» என்பவை «x^3 + px^2 + qx + r = 0» எனும் சமன்பாட்டின் மூலங்களாக இருந்தால், கெழுக்களின் அடிப்படையில் «\\sum \\dfrac{1}{\\beta\\gamma}»-ன் மதிப்பைக் காண்க.")],
           [
               b("By Vieta's formulas, «\\alpha + \\beta + \\gamma = -p» and «\\alpha\\beta\\gamma = -r» (assuming «r \\neq 0»).",
                 "வியட்டாவின் சூத்திரப்படி «\\alpha + \\beta + \\gamma = -p» மற்றும் «\\alpha\\beta\\gamma = -r» («r \\neq 0»)."),
               b("Combine over the common denominator «\\alpha\\beta\\gamma».",
                 "பொதுப் பகுதி «\\alpha\\beta\\gamma» கொண்டு கூட்டுக.",
                 r"\sum \frac{1}{\beta\gamma} = \frac{1}{\beta\gamma} + \frac{1}{\gamma\alpha} + \frac{1}{\alpha\beta} = \frac{\alpha + \beta + \gamma}{\alpha\beta\gamma} = \frac{-p}{-r} = \frac{p}{r}")
           ],
           [
               b("Symmetry lets us express any symmetric rational function of the roots in terms of the elementary symmetric sums «\\Sigma_1, \\Sigma_2, \\Sigma_3».",
                 "சமச்சீர் கோவைகளை எப்போதும் «\\Sigma_1, \\Sigma_2, \\Sigma_3» ஆகியவற்றின் மூலம் எழுதலாம்.")
           ],
           b("The value is", "மதிப்பு", r"\frac{p}{r}")),

        # Example 3.4
        ex(4,
           [b("Find the sum of the squares of the roots of «ax^4 + bx^3 + cx^2 + dx + e = 0», «a \\neq 0».",
              "«ax^4 + bx^3 + cx^2 + dx + e = 0»-ன் மூலங்களின் வர்க்கங்களின் கூடுதல் காண்க. இங்கு «a \\neq 0» ஆகும்.")],
           [
               b("Let «\\alpha, \\beta, \\gamma, \\delta» be the roots. By Vieta's formulas, «\\Sigma_1 = -\\dfrac{b}{a}» and «\\Sigma_2 = \\dfrac{c}{a}».",
                 "மூலங்கள் «\\alpha, \\beta, \\gamma, \\delta» எனில் «\\Sigma_1 = -\\dfrac{b}{a}» மற்றும் «\\Sigma_2 = \\dfrac{c}{a}»."),
               b("Use the identity «(\\alpha+\\beta+\\gamma+\\delta)^2 = \\sum\\alpha^2 + 2\\sum\\alpha\\beta».",
                 "«(\\alpha+\\beta+\\gamma+\\delta)^2 = \\sum\\alpha^2 + 2\\sum\\alpha\\beta» முற்றொருமையைப் பயன்படுத்துக.",
                 r"\alpha^2+\beta^2+\gamma^2+\delta^2 = \Sigma_1^2 - 2\Sigma_2 = \left(-\frac{b}{a}\right)^2 - 2\left(\frac{c}{a}\right) = \frac{b^2 - 2ac}{a^2}")
           ],
           [
               b("Notice that the formula «\\frac{b^2-2ac}{a^2}» depends only on the first three coefficients «a, b, c», regardless of the polynomial degree «n \\ge 2».",
                 "படி «n \\ge 2» எதுவாக இருந்தாலும் மூலங்களின் வர்க்கங்களின் கூடுதல் முதல் மூன்று கெழுக்களை மட்டுமே சார்ந்துள்ளது.")
           ],
           b("The sum of squares of the roots is", "மூலங்களின் வர்க்கங்களின் கூடுதல்", r"\frac{b^2 - 2ac}{a^2}")),

        # Example 3.5
        ex(5,
           [b("Find the condition that the roots of cubic equation «x^3 + ax^2 + bx + c = 0» are in the ratio «p : q : r».",
              "«x^3 + ax^2 + bx + c = 0» என்ற முப்படிச் சமன்பாட்டின் மூலங்கள் «p : q : r» எனும் விகிதத்தில் அமைய நிபந்தனையைக் காண்க.")],
           [
               b(r"Write the roots as «kp,kq,kr». Multiplying the three linear factors and comparing coefficients gives all three conditions.",
                 r"மூலங்களை «kp,kq,kr» என எழுதுக. மூன்று நேரியல் காரணிகளையும் பெருக்கிக் கெழுக்களை ஒப்பிடுக.",
                 r"\begin{aligned}a&=-k(p+q+r),\\b&=k^2(pq+qr+rp),\\c&=-k^3pqr.\end{aligned}"),
               b(r"Cube the first equality and use the last one. This gives the relation in the textbook without dividing by «p+q+r» or «pqr».",
                 r"முதல் சமன்பாட்டை முப்படியாக்கிக் கடைசிச் சமன்பாட்டைப் பயன்படுத்துக. «p+q+r» அல்லது «pqr» ஆல் வகுக்கத் தேவையில்லை.",
                 r"pqr\,a^3=c(p+q+r)^3")
           ],
           [b(r"The last relation alone does not test «b». For a nonzero sum «s=p+q+r», substitute «k=-a/s» in the equation for «b» as well. If «s=0», retain the three coefficient equations directly.",
              r"இறுதித் தொடர்பு «b»-ஐச் சரிபார்க்கவில்லை. «s=p+q+r\ne0» எனில் «k=-a/s» என்பதை «b»-க்கான சமன்பாட்டிலும் பிரதியிடுக. «s=0» எனில் மூன்று கெழுச் சமன்பாடுகளையும் நேரடியாகப் பயன்படுத்துக.")],
           b(r"The ratio holds exactly when the three coefficient equations admit a common nonzero scale «k». In particular,",
             r"மூன்று கெழுச் சமன்பாடுகளுக்கும் ஒரே பூச்சியமற்ற அளவுக்காரணி «k» இருந்தால் மட்டுமே குறிப்பிட்ட விகிதம் அமையும். குறிப்பாக,",
             r"pqr\,a^3=c(p+q+r)^3")),

        # Example 3.6
        ex(6,
           [b("Form the equation whose roots are the squares of the roots of the cubic equation «x^3 + ax^2 + bx + c = 0».",
              "«x^3 + ax^2 + bx + c = 0» எனும் முப்படிச் சமன்பாட்டின் மூலங்களின் வர்க்கங்களை மூலங்களாகக் கொண்ட ஒரு சமன்பாட்டை உருவாக்குக.")],
           [
               b("Let «\\alpha, \\beta, \\gamma» be the roots, so «\\Sigma_1 = -a, \\Sigma_2 = b, \\Sigma_3 = -c».",
                 "«\\alpha, \\beta, \\gamma» மூலங்கள் எனில் «\\Sigma_1 = -a, \\Sigma_2 = b, \\Sigma_3 = -c»."),
               b("Compute the symmetric sums of «\\alpha^2, \\beta^2, \\gamma^2».",
                 "«\\alpha^2, \\beta^2, \\gamma^2» ஆகியவற்றின் சமச்சீர் கூடுதல்களைக் காண்க.",
                 r"\begin{aligned} \Sigma_1' &= \alpha^2+\beta^2+\gamma^2 = \Sigma_1^2 - 2\Sigma_2 = a^2 - 2b \\ \Sigma_2' &= \alpha^2\beta^2+\beta^2\gamma^2+\gamma^2\alpha^2 = \Sigma_2^2 - 2\Sigma_3\Sigma_1 = b^2 - 2ca \\ \Sigma_3' &= \alpha^2\beta^2\gamma^2 = c^2 \end{aligned}"),
               b("Form «x^3 - \\Sigma_1' x^2 + \\Sigma_2' x - \\Sigma_3' = 0».",
                 "தேவையான சமன்பாட்டை எழுதுக.",
                 r"x^3 - (a^2 - 2b)x^2 + (b^2 - 2ca)x - c^2 = 0")
           ],
           [
               b("Alternatively, separate even and odd powers: «x(x^2+b) = -(ax^2+c)», square both sides, and replace «x^2» by «y».",
                 "மாற்று வழி: «x(x^2+b) = -(ax^2+c)» என்பதை வர்க்கப்படுத்தி «x^2 = y» எனப் பிரதியிடலாம்.")
           ],
           b("The required equation is", "தேவையான சமன்பாடு", r"x^3 - (a^2 - 2b)x^2 + (b^2 - 2ca)x - c^2 = 0")),

        # Example 3.7
        ex(7,
           [b("If «p» is real, discuss the nature of the roots of the equation «4x^2 + 4px + p + 2 = 0», in terms of «p».",
              "«p» என்பது ஒரு மெய்யெண் எனில், «4x^2 + 4px + p + 2 = 0» எனும் சமன்பாட்டின் மூலங்களின் தன்மையை «p»-ன் அடிப்படையில் ஆராய்க.")],
           [
               b("Compute and factor the discriminant «\\Delta = b^2 - 4ac».",
                 "தன்மைக்காட்டி «\\Delta = b^2 - 4ac»-ஐக் கண்டு காரணிப்படுத்துக.",
                 r"\Delta = (4p)^2 - 4(4)(p+2) = 16(p^2 - p - 2) = 16(p+1)(p-2)"),
               b("Determine the sign of «\\Delta» on each interval of «p».",
                 "«p»-ன் வெவ்வேறு இடைவெளிகளில் «\\Delta»-ன் குறியை ஆராய்க.",
                 r"\begin{aligned} \Delta < 0 &\iff -1 < p < 2 \quad \text{(imaginary roots)} \\ \Delta = 0 &\iff p = -1 \text{ or } p = 2 \quad \text{(real and equal roots)} \\ \Delta > 0 &\iff p < -1 \text{ or } p > 2 \quad \text{(real and distinct roots)} \end{aligned}")
           ],
           [
               b("Because «p» is real, the quadratic coefficients are real, so the sign of «\\Delta» completely determines whether the roots are real distinct, real equal, or non-real complex conjugates.",
                 "«p» மெய் என்பதால் «\\Delta»-ன் குறி மூலங்களின் தன்மையை முழுமையாகத் தீர்மானிக்கிறது.")
           ],
           b("Imaginary if «-1 < p < 2»; equal real if «p = -1, 2»; distinct real if «p < -1» or «p > 2».",
             "«-1 < p < 2» எனில் கற்பனை மூலங்கள்; «p = -1, 2» எனில் சம மெய் மூலங்கள்; «p < -1» அல்லது «p > 2» எனில் வெவ்வேறான மெய் மூலங்கள்.")),

        # Example 3.8
        ex(8,
           [b("Find the monic polynomial equation of minimum degree with real coefficients having «2 - \\sqrt{3}i» as a root.",
              "«2 - \\sqrt{3}i»-ஐ மூலமாகக் கொண்ட குறைந்தபட்ச படியுடன் மெய்யெண் கெழுக்களுடைய தலையொற்றைப் பல்லுறுப்புக்கோவைச் சமன்பாட்டை காண்க.")],
           [
               b("Since coefficients are real, the complex conjugate «2 + \\sqrt{3}i» is also a root.",
                 "கெழுக்கள் மெய் என்பதால் இணைக்கலப்பெண் «2 + \\sqrt{3}i»-ம் ஒரு மூலமாகும்."),
               b("Compute the sum and product of the two roots.",
                 "மூலங்களின் கூடுதல் மற்றும் பெருக்கற்பலனைக் காண்க.",
                 r"S = (2-\sqrt{3}i)+(2+\sqrt{3}i) = 4, \quad P = (2-\sqrt{3}i)(2+\sqrt{3}i) = 4 + 3 = 7"),
               b("Form the monic quadratic equation «x^2 - Sx + P = 0».",
                 "தலையொற்றை இருபடிச் சமன்பாட்டை எழுதுக.",
                 r"x^2 - 4x + 7 = 0")
           ],
           [
               b("Minimum degree is 2 because a degree-1 polynomial with real coefficients has only a real root.",
                 "குறைந்தபட்சப் படி 2 ஆகும்; முதல் படிச் சமன்பாட்டிற்கு மெய் மூலம் மட்டுமே இருக்கும்.")
           ],
           b("The required monic polynomial equation is", "தேவையான சமன்பாடு", r"x^2 - 4x + 7 = 0")),

        # Example 3.9
        ex(9,
           [b("Find a polynomial equation of minimum degree with rational coefficients, having «2 - \\sqrt{3}» as a root.",
              "«2 - \\sqrt{3}»-ஐ மூலமாகக் கொண்ட குறைந்தபட்ச படியுடன் விகிதமுறு கெழுக்களுடைய பல்லுறுப்புக்கோவைச் சமன்பாட்டைக் காண்க.")],
           [
               b("Since coefficients are rational, the surd conjugate «2 + \\sqrt{3}» is also a root.",
                 "கெழுக்கள் விகிதமுறு என்பதால் «2 + \\sqrt{3}»-ம் ஒரு மூலமாகும்."),
               b("Compute sum «S = 4» and product «P = (2-\\sqrt{3})(2+\\sqrt{3}) = 4 - 3 = 1».",
                 "கூடுதல் «S = 4», பெருக்கற்பலன் «P = 4 - 3 = 1»."),
               b("Write «x^2 - Sx + P = 0».",
                 "சமன்பாட்டை எழுதுக.",
                 r"x^2 - 4x + 1 = 0")
           ],
           [
               b("If coefficients were only required to be real, «x - (2-\\sqrt{3}) = 0» would suffice; rationality forces the conjugate «2+\\sqrt{3}».",
                 "விகிதமுறு கெழுக்கள் என்ற நிபந்தனையே «2+\\sqrt{3}»-ஐ மூலமாகக் கொண்டுவருகிறது.")
           ],
           b("The required equation is", "தேவையான சமன்பாடு", r"x^2 - 4x + 1 = 0")),

        # Example 3.10
        ex(10,
           [b("Form a polynomial equation with integer coefficients with «\\sqrt{\\dfrac{\\sqrt{2}}{\\sqrt{3}}}» as a root.",
              "«\\sqrt{\\dfrac{\\sqrt{2}}{\\sqrt{3}}}»-ஐ ஒரு மூலமாகவும் முழுக்களை கெழுக்களாகவும் கொண்ட ஒரு பல்லுறுப்புக்கோவைச் சமன்பாட்டைக் காண்க.")],
           [
               b("Pair «x - \\sqrt{\\frac{\\sqrt{2}}{\\sqrt{3}}}» with «x + \\sqrt{\\frac{\\sqrt{2}}{\\sqrt{3}}}» to remove the outer radical.",
                 "வெளி வர்க்கமூலத்தை நீக்க «x + \\sqrt{\\frac{\\sqrt{2}}{\\sqrt{3}}}» காரணியுடன் பெருக்குக.",
                 r"\left(x - \sqrt{\frac{\sqrt{2}}{\sqrt{3}}}\right)\left(x + \sqrt{\frac{\sqrt{2}}{\sqrt{3}}}\right) = x^2 - \frac{\sqrt{2}}{\sqrt{3}}"),
               b("Pair with «x^2 + \\frac{\\sqrt{2}}{\\sqrt{3}}» to remove the inner radical, then clear denominators.",
                 "உள் வர்க்கமூலத்தை நீக்க «x^2 + \\frac{\\sqrt{2}}{\\sqrt{3}}» உடன் பெருக்கிப் பகுதியை நீக்குக.",
                 r"\left(x^2 - \frac{\sqrt{2}}{\sqrt{3}}\right)\left(x^2 + \frac{\sqrt{2}}{\sqrt{3}}\right) = x^4 - \frac{2}{3} = 0 \implies 3x^4 - 2 = 0")
           ],
           [
               b("Check: if «x = (2/3)^{1/4}», then «x^4 = 2/3», so «3x^4 - 2 = 0».",
                 "சரிபார்ப்பு: «x = (2/3)^{1/4}» எனில் «3x^4 - 2 = 0».")
           ],
           b("The required equation is", "தேவையான சமன்பாடு", r"3x^4 - 2 = 0")),

        # Example 3.11
        ex(11,
           [b("Show that the equation «2x^2 - 6x + 7 = 0» cannot be satisfied by any real values of «x».",
              "«2x^2 - 6x + 7 = 0» என்ற சமன்பாட்டிற்கு «x»-ன் எந்த மெய்யெண் மதிப்பும் தீர்வைத் தராது எனக் காட்டுக.")],
           [
               b("Evaluate the discriminant «\\Delta = b^2 - 4ac».",
                 "தன்மைக்காட்டி «\\Delta = b^2 - 4ac» மதிப்பைக் காண்க.",
                 r"\Delta = (-6)^2 - 4(2)(7) = 36 - 56 = -20 < 0"),
               b("Since «\\Delta < 0», the roots are non-real imaginary numbers, so no real «x» satisfies the equation.",
                 "«\\Delta < 0» என்பதால் மூலங்கள் மெய் எண்கள் அல்ல; எனவே மெய் தீர்வு இல்லை.")
           ],
           [
               b("Equivalently, completing the square gives «2(x - 3/2)^2 + 5/2 = 0», which is always «\\ge 5/2 > 0» for all real «x».",
                 "வர்க்க நிரப்பி வடிவில் «2(x - 3/2)^2 + 5/2 \\ge 5/2 > 0» என்பதால் மெய் «x»-க்கு 0 ஆகாது.")
           ],
           b("Shown: «\\Delta = -20 < 0», so no real «x» satisfies the equation.",
             "நிறுவப்பட்டது: «\\Delta = -20 < 0», எனவே மெய் தீர்வு இல்லை.")),

        # Example 3.12
        ex(12,
           [b("If «x^2 + 2(k+2)x + 9k = 0» has equal roots, find «k».",
              "«x^2 + 2(k+2)x + 9k = 0» எனும் சமன்பாட்டின் மூலங்கள் சமம் எனில், «k» மதிப்பு காண்க.")],
           [
               b("Set the discriminant «\\Delta = b^2 - 4ac = 0».",
                 "சம மூலங்களுக்குத் தன்மைக்காட்டி «\\Delta = 0» என அமைக்க.",
                 r"4(k+2)^2 - 4(1)(9k) = 0 \implies k^2 + 4k + 4 - 9k = 0 \implies k^2 - 5k + 4 = 0"),
               b("Factor «(k-4)(k-1) = 0» to get «k = 4» or «k = 1».",
                 "«(k-4)(k-1) = 0» எனக் காரணிப்படுத்த «k = 4» அல்லது «k = 1» கிடைக்கும்.")
           ],
           [
               b("Check: for «k=1», «x^2+6x+9 = (x+3)^2 = 0»; for «k=4», «x^2+12x+36 = (x+6)^2 = 0».",
                 "சரிபார்ப்பு: «k=1»-க்கு «(x+3)^2=0»; «k=4»-க்கு «(x+6)^2=0».")
           ],
           b("The values of «k» are", "«k»-ன் மதிப்புகள்", r"k = 1,\; k = 4")),

        # Example 3.13
        ex(13,
           [b("Show that, if «p, q, r» are rational, the roots of the equation «x^2 - 2px + p^2 - q^2 + 2qr - r^2 = 0» are rational.",
              "«p, q, r» ஆகியவை விகிதமுறு எண்கள் எனில் «x^2 - 2px + p^2 - q^2 + 2qr - r^2 = 0» எனும் சமன்பாட்டின் மூலங்கள் விகிதமுறு எண்களாகும் எனக் காட்டுக.")],
           [
               b("Compute the discriminant «\\Delta = b^2 - 4ac».",
                 "தன்மைக்காட்டி «\\Delta = b^2 - 4ac» காண்க.",
                 r"\Delta = (-2p)^2 - 4(1)(p^2 - q^2 + 2qr - r^2) = 4p^2 - 4p^2 + 4(q^2 - 2qr + r^2) = 4(q-r)^2 = [2(q-r)]^2"),
               b("The principal square root is «\\sqrt{\\Delta}=2|q-r|». The two signs in the quadratic formula give the rational roots «p+(q-r)» and «p-(q-r)».",
                 "முதன்மை வர்க்கமூலம் «\\sqrt{\\Delta}=2|q-r|». இருபடிச் சூத்திரத்தில் இரு குறிகளையும் பயன்படுத்தினால் «p+(q-r)», «p-(q-r)» என்ற விகிதமுறு மூலங்கள் கிடைக்கின்றன.")
           ],
           [
               b("In fact, the quadratic factors directly as «[x - (p+q-r)][x - (p-q+r)] = 0».",
                 "நேரடியாகக் காரணிப்படுத்தினால் மூலங்கள் «p+q-r» மற்றும் «p-q+r» ஆகும்.")
           ],
           b("Shown: «\\Delta = [2(q-r)]^2», so the roots are rational.",
             "நிறுவப்பட்டது: «\\Delta = [2(q-r)]^2», எனவே மூலங்கள் விகிதமுறு எண்கள்.")),

        # Example 3.14
        ex(14,
           [b("Prove that a line cannot intersect a circle at more than two points.",
              "ஒரு வட்டத்தை ஒரு கோடு இரு புள்ளிகளுக்கு மேல் வெட்டாது என நிறுவுக.")],
           [
               b("Take the circle as «x^2 + y^2 = r^2» and the line as «y = mx + c».",
                 "வட்டத்தை «x^2 + y^2 = r^2» எனவும் கோட்டை «y = mx + c» எனவும் கொள்க."),
               b("Substitute «y = mx + c» into the circle equation.",
                 "«y = mx + c»-ஐ வட்டச் சமன்பாட்டில் பிரதியிடுக.",
                 r"x^2 + (mx+c)^2 - r^2 = 0 \implies (1+m^2)x^2 + 2mcx + (c^2 - r^2) = 0"),
               b("Since «1+m^2 \\neq 0», this is a quadratic equation in «x» and can have at most two solutions (and each «x» gives a unique «y = mx+c»).",
                 "இது «x»-ல் ஒரு இருபடிச் சமன்பாடு என்பதால் அதிகபட்சம் இரண்டு தீர்வுகள் மட்டுமே இருக்கும்.")
           ],
           [
               b("If the line is vertical («x = k»), substituting gives «y^2 = r^2 - k^2», which again has at most two solutions for «y».",
                 "செங்குத்துக்கோடாக («x = k») இருந்தாலும் «y»-க்கு அதிகபட்சம் இரண்டு மதிப்புகளே கிடைக்கும்.")
           ],
           b("Proved: the intersection reduces to a quadratic equation with at most two roots.",
             "நிறுவப்பட்டது: வெட்டும் புள்ளிகள் ஒரு இருபடிச் சமன்பாட்டின் மூலங்கள் என்பதால் அதிகபட்சம் 2 புள்ளிகளே.")),

        # Example 3.15
        ex(15,
           [b("If «2 + i» and «3 - \\sqrt{2}» are roots of the equation «x^6 - 13x^5 + 62x^4 - 126x^3 + 65x^2 + 127x - 140 = 0», find all roots.",
              "«2 + i» மற்றும் «3 - \\sqrt{2}» ஆகியவை «x^6 - 13x^5 + 62x^4 - 126x^3 + 65x^2 + 127x - 140 = 0» எனும் சமன்பாட்டின் மூலங்கள் எனில் அனைத்து மூலங்களையும் காண்க.")],
           [
               b("Since coefficients are rational, the conjugates «2 - i» and «3 + \\sqrt{2}» are also roots.",
                 "கெழுக்கள் விகிதமுறு என்பதால் «2 - i» மற்றும் «3 + \\sqrt{2}» ஆகியவையும் மூலங்களாகும்."),
               b("Form the quadratic factors corresponding to each conjugate pair and multiply them.",
                 "இரு இணை மூலங்களின் இருபடி காரணிகளைப் பெருக்குக.",
                 r"(x^2 - 4x + 5)(x^2 - 6x + 7) = x^4 - 10x^3 + 36x^2 - 58x + 35"),
               b("Divide the 6th-degree polynomial by this quartic factor to get the remaining quadratic factor «x^2 - 3x - 4 = (x-4)(x+1)».",
                 "கொடுக்கப்பட்ட பல்லுறுப்புக்கோவையை இந்த 4-ஆம் படி காரணியால் வகுக்க «x^2 - 3x - 4 = 0» கிடைக்கும்; இதன் மூலங்கள் «4» மற்றும் «-1».")
           ],
           [
               b("Check sum of all 6 roots: «(2+i)+(2-i)+(3-\\sqrt{2})+(3+\\sqrt{2})+4+(-1) = 13», matching «-(-13)/1».",
                 "சரிபார்ப்பு: 6 மூலங்களின் கூடுதல் «4 + 6 + 3 = 13», இது «x^5» கெழுவுடன் பொருந்துகிறது.")
           ],
           b("All roots are", "அனைத்து மூலங்கள்", r"2+i,\; 2-i,\; 3+\sqrt{2},\; 3-\sqrt{2},\; -1,\; 4")),

        # Example 3.16
        ex(16,
           [b("Solve the equation «x^4 - 9x^2 + 20 = 0».",
              "«x^4 - 9x^2 + 20 = 0» எனும் சமன்பாட்டைத் தீர்க்க.")],
           [
               b("Substitute «y = x^2» to obtain a quadratic equation in «y».",
                 "«y = x^2» எனப் பிரதியிட்டு இருபடிச் சமன்பாடாக மாற்றுக.",
                 r"y^2 - 9y + 20 = 0 \implies (y-4)(y-5) = 0 \implies y = 4 \text{ or } y = 5"),
               b("Solve «x^2 = 4» and «x^2 = 5».",
                 "«x^2 = 4» மற்றும் «x^2 = 5»-ஐத் தீர்க்க.",
                 r"x = \pm 2,\; \pm\sqrt{5}")
           ],
           [
               b("Always verify all 4 roots in the original quartic: «(\\pm 2)^4 - 9(\\pm 2)^2 + 20 = 16 - 36 + 20 = 0» and «25 - 45 + 20 = 0».",
                 "சரிபார்ப்பு: «\\pm 2» மற்றும் «\\pm\\sqrt{5}» நான்கும் சமன்பாட்டை நிறைவு செய்கின்றன.")
           ],
           b("The solutions are", "தீர்வுகள்", r"2,\; -2,\; \sqrt{5},\; -\sqrt{5}")),

        # Example 3.17
        ex(17,
           [b("Solve the equation «x^3 - 3x^2 - 33x + 35 = 0».",
              "«x^3 - 3x^2 - 33x + 35 = 0» என்ற சமன்பாட்டைத் தீர்க்க.")],
           [
               b("Sum of coefficients «1 - 3 - 33 + 35 = 0», so «x = 1» is a root and «(x-1)» is a factor.",
                 "கெழுக்களின் கூடுதல் «1 - 3 - 33 + 35 = 0» என்பதால் «x = 1» ஒரு மூலமாகும்."),
               b("Divide by «(x-1)» to get «x^2 - 2x - 35 = 0», and factor.",
                 "«(x-1)»-ஆல் வகுக்க «x^2 - 2x - 35 = 0» கிடைக்கிறது.",
                 r"(x-1)(x-7)(x+5) = 0 \implies x = 1,\; 7,\; -5")
           ],
           [
               b("Check product of roots: «1 \\times 7 \\times (-5) = -35», matching «-35/1».",
                 "சரிபார்ப்பு: மூலங்களின் பெருக்கற்பலன் «1 \\times 7 \\times (-5) = -35».")
           ],
           b("The solution set is", "தீர்வுகள்", r"1,\; 7,\; -5")),

        # Example 3.18
        ex(18,
           [b("Solve the equation «2x^3 + 11x^2 - 9x - 18 = 0».",
              "«2x^3 + 11x^2 - 9x - 18 = 0» என்ற சமன்பாட்டைத் தீர்க்க.")],
           [
               b("Compare sum of odd-power coefficients «2 + (-9) = -7» and even-power coefficients «11 + (-18) = -7». Since they are equal, «x = -1» is a root.",
                 "ஒற்றை அடுக்கு கெழுக்களின் கூடுதல் «2 - 9 = -7», இரட்டை அடுக்கு கெழுக்களின் கூடுதல் «11 - 18 = -7» சமம் என்பதால் «x = -1» ஒரு மூலமாகும்."),
               b("Divide by «(x+1)» to obtain «2x^2 + 9x - 18 = 0» and factor.",
                 "«(x+1)»-ஆல் வகுக்க «2x^2 + 9x - 18 = 0» கிடைக்கிறது.",
                 r"(x+1)(2x-3)(x+6) = 0 \implies x = -6,\; -1,\; \frac{3}{2}")
           ],
           [
               b("Check sum of roots: «-6 - 1 + \\frac{3}{2} = -\\frac{11}{2}», matching «-b/a».",
                 "சரிபார்ப்பு: மூலங்களின் கூடுதல் «-6 - 1 + \\frac{3}{2} = -\\frac{11}{2}».")
           ],
           b("The roots are", "மூலங்கள்", r"-6,\; -1,\; \frac{3}{2}")),

        # Example 3.19
        ex(19,
           [b("Obtain the condition that the roots of «x^3 + px^2 + qx + r = 0» are in A.P.",
              "«x^3 + px^2 + qx + r = 0»-ன் மூலங்கள் கூட்டுத் தொடர்முறையில் இருப்பதற்கான நிபந்தனையைப் பெறுக.")],
           [
               b("Let the roots in A.P. be «\\alpha - d, \\alpha, \\alpha + d».",
                 "மூலங்களை «\\alpha - d, \\alpha, \\alpha + d» என்க."),
               b("From the sum of roots, «3\\alpha = -p \\implies \\alpha = -\\dfrac{p}{3}».",
                 "மூலங்களின் கூடுதலிலிருந்து «3\\alpha = -p \\implies \\alpha = -\\dfrac{p}{3}»."),
               b("Since «\\alpha» is a root, substitute «x = -\\frac{p}{3}» into the cubic equation and multiply by 27.",
                 "«\\alpha = -\\frac{p}{3}» ஒரு மூலம் என்பதால் சமன்பாட்டில் பிரதியிட்டு 27-ஆல் பெருக்குக.",
                 r"\left(-\frac{p}{3}\right)^3 + p\left(-\frac{p}{3}\right)^2 + q\left(-\frac{p}{3}\right) + r = 0 \implies 9pq = 2p^3 + 27r")
           ],
           [
               b("Conversely, this condition makes «-p/3» a root. The remaining pair sums to «-2p/3», so they lie at equal offsets from the middle root. If a real progression is required, its difference must satisfy «d^2=p^2/3-q\\ge0».",
                 "மறுதலையாக, இந்நிபந்தனையில் «-p/3» ஒரு மூலம். மீதி இரு மூலங்களின் கூடுதல் «-2p/3» என்பதால் அவை நடு மூலத்திலிருந்து சம இடைவெளியில் அமையும். மெய் கூட்டுத் தொடர்வரிசைக்கு «d^2=p^2/3-q\\ge0» தேவை.")
           ],
           b("The required condition is", "தேவையான நிபந்தனை", r"9pq = 2p^3 + 27r")),

        # Example 3.20
        ex(20,
           [b("Find the condition that the roots of «ax^3 + bx^2 + cx + d = 0» are in geometric progression. Assume «a, b, c, d \\neq 0».",
              "«ax^3 + bx^2 + cx + d = 0» எனும் சமன்பாட்டின் மூலங்கள் பெருக்குத் தொடர்முறையில் இருப்பதற்கான நிபந்தனையைக் காண்க. இங்கு «a, b, c, d \\neq 0» எனக்கொள்க.")],
           [
               b("Let the roots in G.P. be «\\dfrac{\\alpha}{\\lambda}, \\alpha, \\alpha\\lambda».",
                 "மூலங்களை «\\dfrac{\\alpha}{\\lambda}, \\alpha, \\alpha\\lambda» என்க."),
               b("Write Vieta's relations «\\Sigma_1, \\Sigma_2, \\Sigma_3» and divide «\\Sigma_2» by «\\Sigma_1».",
                 "வியட்டாவின் சூத்திரங்களை எழுதி «\\Sigma_2 \\div \\Sigma_1» செய்க.",
                 r"\Sigma_1 = \alpha\left(\frac{1}{\lambda}+1+\lambda\right) = -\frac{b}{a}, \quad \Sigma_2 = \alpha^2\left(\frac{1}{\lambda}+1+\lambda\right) = \frac{c}{a} \implies \alpha = -\frac{c}{b}"),
               b("Substitute «\\alpha = -\\frac{c}{b}» into «\\Sigma_3 = \\alpha^3 = -\\frac{d}{a}».",
                 "«\\alpha = -\\frac{c}{b}»-ஐ «\\alpha^3 = -\\frac{d}{a}»-ல் பிரதியிடுக.",
                 r"\left(-\frac{c}{b}\right)^3 = -\frac{d}{a} \implies ac^3 = db^3")
           ],
           [
               b("Conversely, set «t=-c/b». The condition gives «at^3=-d», and «bt+c=0», so «t» is a root. The other two have product «t^2», which makes «t» their geometric middle term. For real roots their sum «-b/a-t» must also have square at least «4t^2».",
                 "மறுதலையாக «t=-c/b» என்க. நிபந்தனையால் «at^3=-d». மேலும் «bt+c=0» என்பதால் «t» ஒரு மூலம். மற்ற இரு மூலங்களின் பெருக்கற்பலன் «t^2» என்பதால் «t» அவற்றின் நடு வடிவியல் உறுப்பு. மெய் மூலங்களுக்கு அவற்றின் கூடுதல் «-b/a-t»-இன் வர்க்கம் குறைந்தது «4t^2» ஆக வேண்டும்.")
           ],
           b("The required condition is", "தேவையான நிபந்தனை", r"ac^3 = db^3")),

        # Example 3.21
        ex(21,
           [b("If the roots of «x^3 + px^2 + qx + r = 0» are in H.P., prove that «9pqr = 27r^2 + 2q^3». Assume «p, q, r \\neq 0».",
              "«x^3 + px^2 + qx + r = 0»-ன் மூலங்கள் இசைத்தொடர் முறையில் உள்ளன எனில், «9pqr = 27r^2 + 2q^3» என நிரூபிக்க. இங்கு «p, q, r \\neq 0» என்க.")],
           [
               b("If the roots are in H.P., their reciprocals are in A.P. and satisfy the reciprocal-root equation formed by replacing «x» with «1/x».",
                 "மூலங்கள் H.P.-ல் இருந்தால் அவற்றின் தலைகீழிகள் A.P.-ல் இருக்கும்; «x \\to 1/x» என மாற்றப் புதிய சமன்பாடு கிடைக்கும்.",
                 r"rx^3 + qx^2 + px + 1 = 0"),
               b("For this cubic, the middle A.P. root is «\\alpha = -\\dfrac{q}{3r}». Substitute «x = -\\dfrac{q}{3r}» into «rx^3+qx^2+px+1=0».",
                 "இதன் நடு மூலம் «\\alpha = -\\dfrac{q}{3r}»-ஐ இச்சமன்பாட்டில் பிரதியிடுக.",
                 r"r\left(-\frac{q}{3r}\right)^3 + q\left(-\frac{q}{3r}\right)^2 + p\left(-\frac{q}{3r}\right) + 1 = 0 \implies \frac{2q^3}{27r^2} - \frac{pq}{3r} + 1 = 0 \implies 9pqr = 27r^2 + 2q^3")
           ],
           [
               b("Since «r \\neq 0», zero is not a root, so taking reciprocals «1/x» is well-defined.",
                 "«r \\neq 0» என்பதால் 0 ஒரு மூலமல்ல; எனவே தலைகீழி «1/x» வரையறுக்கப்படுகிறது.")
           ],
           b("Proved:", "நிறுவப்பட்டது:", r"9pqr = 27r^2 + 2q^3")),

        # Example 3.22
        ex(22,
           [b("It is known that the roots of the equation «x^3 - 6x^2 - 4x + 24 = 0» are in arithmetic progression. Find its roots.",
              "«x^3 - 6x^2 - 4x + 24 = 0» என்ற சமன்பாட்டின் மூலங்கள் கூட்டுத் தொடர் முறையாக உள்ளது என அறியப்படுகிறது. சமன்பாட்டின் மூலங்களைக் காண்க.")],
           [
               b("Let the roots be «a-d, a, a+d». Sum of roots gives «3a = 6 \\implies a = 2».",
                 "மூலங்களை «a-d, a, a+d» என்க. கூடுதல் «3a = 6 \\implies a = 2»."),
               b("Product of roots gives «a(a^2 - d^2) = -24».",
                 "மூலங்களின் பெருக்கற்பலன் «a(a^2 - d^2) = -24».",
                 r"2(4 - d^2) = -24 \implies 4 - d^2 = -12 \implies d^2 = 16 \implies d = \pm 4"),
               b("With «a = 2, d = \\pm 4», the roots are «-2, 2, 6».",
                 "«a = 2, d = \\pm 4» எனில் மூலங்கள் «-2, 2, 6».")
           ],
           [
               b("Check: «(x+2)(x-2)(x-6) = (x^2-4)(x-6) = x^3 - 6x^2 - 4x + 24».",
                 "சரிபார்ப்பு: «(x+2)(x-2)(x-6) = x^3 - 6x^2 - 4x + 24».")
           ],
           b("The roots are", "மூலங்கள்", r"-2,\; 2,\; 6")),

        # Example 3.23
        ex(23,
           [b("Solve the equation «(x-2)(x-7)(x-3)(x+2) + 19 = 0».",
              "தீர்க்க: «(x-2)(x-7)(x-3)(x+2) + 19 = 0».")],
           [
               b("Pair factors with equal «x»-sum: «(x-2)(x-3)» and «(x-7)(x+2)» both have «x»-coefficient «-5».",
                 "«x»-ன் கெழு சமமாக இருக்குமாறு «(x-2)(x-3)» மற்றும் «(x-7)(x+2)» என இணைக்க.",
                 r"(x^2 - 5x + 6)(x^2 - 5x - 14) + 19 = 0"),
               b("Substitute «y = x^2 - 5x» and solve the quadratic in «y».",
                 "«y = x^2 - 5x» எனப் பிரதியிட்டுத் தீர்க்க.",
                 r"(y+6)(y-14) + 19 = 0 \implies y^2 - 8y - 65 = 0 \implies (y-13)(y+5) = 0 \implies y = 13,\; -5"),
               b("Solve «x^2 - 5x - 13 = 0» and «x^2 - 5x + 5 = 0».",
                 "இரு இருபடிச் சமன்பாடுகளையும் தீர்க்க.",
                 r"x = \frac{5 \pm \sqrt{77}}{2}, \qquad x = \frac{5 \pm \sqrt{5}}{2}")
           ],
           [
               b("Choosing pairs so «a+b = c+d» («-2-3 = -7+2 = -5») reduces a quartic to a quadratic.",
                 "இரு சோடிகளின் கூடுதல் சமமாகுமாறு பிரித்தால் நாற்படிச் சமன்பாடு இருபடிச் சமன்பாடாக எளிமையாகும்.")
           ],
           b("The solutions are", "தீர்வுகள்", r"\frac{5 \pm \sqrt{77}}{2},\; \frac{5 \pm \sqrt{5}}{2}")),

        # Example 3.24
        ex(24,
           [b("Solve the equation «(2x-3)(6x-1)(3x-2)(x-2) - 5 = 0».",
              "«(2x-3)(6x-1)(3x-2)(x-2) - 5 = 0» எனும் சமன்பாட்டைத் தீர்க்க.")],
           [
               b("Group «(2x-3)(3x-2)» and «(6x-1)(x-2)» so both quadratics start with «6x^2 - 13x».",
                 "«6x^2 - 13x» பொதுவாக வருமாறு «(2x-3)(3x-2)» மற்றும் «(6x-1)(x-2)» என இணைக்க.",
                 r"(6x^2 - 13x + 6)(6x^2 - 13x + 2) - 5 = 0"),
               b("Let «y = 6x^2 - 13x» and solve «(y+6)(y+2) - 5 = 0».",
                 "«y = 6x^2 - 13x» எனப் பிரதியிட்டுத் தீர்க்க.",
                 r"y^2 + 8y + 7 = 0 \implies (y+1)(y+7) = 0 \implies y = -1,\; -7"),
               b("Solve «6x^2 - 13x + 1 = 0» and «6x^2 - 13x + 7 = 0».",
                 "«6x^2 - 13x + 1 = 0» மற்றும் «6x^2 - 13x + 7 = 0»-ஐத் தீர்க்க.",
                 r"6x^2 - 13x + 7 = 0 \implies (x-1)(6x-7) = 0 \implies x = 1,\; \frac{7}{6}; \qquad 6x^2 - 13x + 1 = 0 \implies x = \frac{13 \pm \sqrt{145}}{12}")
           ],
           [
               b("Notice how pairing «(2x-3)(3x-2)» matches the product of leading coefficients «2\\cdot 3 = 6\\cdot 1».",
                 "தலையெண் பெருக்கல் «2\\cdot 3 = 6\\cdot 1» சமமாகவும் «x» கெழு «-13» சமமாகவும் இருக்குமாறு இணைக்கப்பட்டது.")
           ],
           b("The roots are", "மூலங்கள்", r"1,\; \frac{7}{6},\; \frac{13 + \sqrt{145}}{12},\; \frac{13 - \sqrt{145}}{12}")),

        # Example 3.25
        ex(25,
           [b("Solve the equation «x^3 - 5x^2 - 4x + 20 = 0».",
              "«x^3 - 5x^2 - 4x + 20 = 0» எனும் சமன்பாட்டைத் தீர்க்க.")],
           [
               b("Test integer divisors of 20: «P(2) = 8 - 20 - 8 + 20 = 0», so «x = 2» is a root.",
                 "«P(2) = 0» என்பதால் «x = 2» ஒரு மூலமாகும்."),
               b("Divide by «(x-2)» to get «x^2 - 3x - 10 = 0» and factor.",
                 "«(x-2)»-ஆல் வகுக்க «x^2 - 3x - 10 = 0» கிடைக்கிறது.",
                 r"(x-2)(x+2)(x-5) = 0 \implies x = 2,\; -2,\; 5")
           ],
           [
               b("Alternatively, group terms directly: «x^2(x-5) - 4(x-5) = (x^2-4)(x-5) = 0».",
                 "மாற்று வழி: «x^2(x-5) - 4(x-5) = (x^2-4)(x-5) = 0».")
           ],
           b("The solutions are", "தீர்வுகள்", r"2,\; -2,\; 5")),

        # Example 3.26
        ex(26,
           [b("Find the roots of «2x^3 + 3x^2 + 2x + 3 = 0».",
              "«2x^3 + 3x^2 + 2x + 3 = 0»-ன் மூலங்களைக் காண்க.")],
           [
               b("By the Rational Root Theorem, possible rational roots «p/q» have «p \\mid 3» and «q \\mid 2», giving «\\pm 1, \\pm\\frac{1}{2}, \\pm\\frac{3}{2}, \\pm 3».",
                 "விகிதமுறு மூலத் தேற்றப்படி சாத்தியமான விகிதமுறு மூலங்கள் «\\pm 1, \\pm\\frac{1}{2}, \\pm\\frac{3}{2}, \\pm 3»."),
               b("Testing shows «x = -\\frac{3}{2}» is a root. Dividing by «2x+3» gives «x^2 + 1 = 0».",
                 "சோதிக்கையில் «x = -\\frac{3}{2}» ஒரு மூலம். «2x+3»-ஆல் வகுக்க «x^2 + 1 = 0» கிடைக்கிறது.",
                 r"(2x+3)(x^2+1) = 0 \implies x = -\frac{3}{2},\; -i,\; i")
           ],
           [
               b("Grouping «x^2(2x+3) + 1(2x+3) = 0» also yields «(2x+3)(x^2+1) = 0» immediately.",
                 "«x^2(2x+3) + (2x+3) = 0» எனத் தொகுத்தும் எளிதாகப் பெறலாம்.")
           ],
           b("The roots are", "மூலங்கள்", r"-\frac{3}{2},\; -i,\; i")),

        # Example 3.27
        ex(27,
           [b("Solve the equation «7x^3 - 43x^2 = 43x - 7».",
              "«7x^3 - 43x^2 = 43x - 7» என்ற சமன்பாட்டைத் தீர்க்க.")],
           [
               b("Rewrite as «7x^3 - 43x^2 - 43x + 7 = 0». This is an odd-degree Type I reciprocal equation, so «x = -1» is a root.",
                 "«7x^3 - 43x^2 - 43x + 7 = 0» என்பது ஒற்றைப்படை முதல் வகைத் தலைகீழிச் சமன்பாடு; எனவே «x = -1» ஒரு மூலம்."),
               b("Divide by «(x+1)» to get «7x^2 - 50x + 7 = 0» and factor.",
                 "«(x+1)»-ஆல் வகுக்க «7x^2 - 50x + 7 = 0» கிடைக்கிறது.",
                 r"(x+1)(7x-1)(x-7) = 0 \implies x = -1,\; \frac{1}{7},\; 7")
           ],
           [
               b("Notice the reciprocal pair «7» and «1/7», plus «-1 = 1/(-1)».",
                 "«7»-ம் அதன் தலைகீழி «1/7»-ம் மூலங்களாக அமைகின்றன.")
           ],
           b("The solutions are", "தீர்வுகள்", r"-1,\; \frac{1}{7},\; 7")),

        # Example 3.28
        ex(28,
           [b("Solve the following equation: «x^4 - 10x^3 + 26x^2 - 10x + 1 = 0».",
              "«x^4 - 10x^3 + 26x^2 - 10x + 1 = 0» என்ற சமன்பாட்டைத் தீர்க்க.")],
           [
               b("This is an even-degree Type I reciprocal equation. Since «x = 0» is not a root, divide by «x^2» and group.",
                 "இது இரட்டைப்படை முதல் வகைத் தலைகீழிச் சமன்பாடு. «x^2»-ஆல் வகுத்துத் தொகுக்க.",
                 r"\left(x^2 + \frac{1}{x^2}\right) - 10\left(x + \frac{1}{x}\right) + 26 = 0"),
               b("Substitute «y = x + \\frac{1}{x}» (so «x^2 + \\frac{1}{x^2} = y^2 - 2») and solve for «y».",
                 "«y = x + \\frac{1}{x}» எனப் பிரதியிட்டு «y» காண்க.",
                 r"(y^2 - 2) - 10y + 26 = 0 \implies y^2 - 10y + 24 = 0 \implies (y-6)(y-4) = 0 \implies y = 6,\; 4"),
               b("Solve «x + \\frac{1}{x} = 6» and «x + \\frac{1}{x} = 4».",
                 "«x + \\frac{1}{x} = 6» மற்றும் «x + \\frac{1}{x} = 4» ஆகியவற்றைத் தீர்க்க.",
                 r"x^2 - 6x + 1 = 0 \implies x = 3 \pm 2\sqrt{2}; \qquad x^2 - 4x + 1 = 0 \implies x = 2 \pm \sqrt{3}")
           ],
           [
               b("Notice the roots form two reciprocal pairs: «(3+2\\sqrt{2})(3-2\\sqrt{2}) = 1» and «(2+\\sqrt{3})(2-\\sqrt{3}) = 1».",
                 "மூலங்கள் இரு தலைகீழிச் சோடிகளாக அமைவதைக் காண்க.")
           ],
           b("The roots are", "மூலங்கள்", r"3 \pm 2\sqrt{2},\; 2 \pm \sqrt{3}")),

        # Example 3.29
        ex(29,
           [b("Find solution, if any, of the equation «2\\cos^2 x - 9\\cos x + 4 = 0».",
              "«2\\cos^2 x - 9\\cos x + 4 = 0» எனும் சமன்பாட்டிற்குத் தீர்வு இருப்பின் காண்க.")],
           [
               b("Let «y = \\cos x». Solve «2y^2 - 9y + 4 = 0».",
                 "«y = \\cos x» எனக் கொண்டு «2y^2 - 9y + 4 = 0»-ஐத் தீர்க்க.",
                 r"(2y-1)(y-4) = 0 \implies \cos x = 4 \text{ or } \cos x = \frac{1}{2}"),
               b("Since «|\\cos x| \\le 1», «\\cos x = 4» is impossible. Solve «\\cos x = \\frac{1}{2}».",
                 "«|\\cos x| \\le 1» என்பதால் «\\cos x = 4» சாத்தியமில்லை; «\\cos x = \\frac{1}{2}»-க்குத் தீர்வு காண்க.",
                 r"x = 2n\pi \pm \frac{\pi}{3},\quad n \in \mathbb{Z}")
           ],
           [
               b("When reducing a trigonometric equation to a polynomial, always filter out polynomial roots outside «[-1, 1]» for «\\sin x» or «\\cos x».",
                 "«\\cos x» மதிப்பு «[-1, 1]» வரம்பிற்குள் உள்ளதா என எப்போதும் சரிபார்க்க வேண்டும்.")
           ],
           b("The general solution is", "பொதுத் தீர்வு", r"x = 2n\pi \pm \frac{\pi}{3},\; n \in \mathbb{Z}")),

        # Example 3.30
        ex(30,
           [b("Show that the polynomial «9x^9 + 2x^5 - x^4 - 7x^2 + 2» has at least six imaginary roots.",
              "«9x^9 + 2x^5 - x^4 - 7x^2 + 2 = 0» எனும் பல்லுறுப்புக்கோவை சமன்பாட்டிற்கு குறைந்தபட்சம் ஆறு மெய்யற்ற கலப்பெண் மூலங்கள் இருக்கும் எனக் காட்டுக.")],
           [
               b("Count sign changes in «P(x) = 9x^9 + 2x^5 - x^4 - 7x^2 + 2» (signs: «+, +, -, -, +»): 2 sign changes, so at most 2 positive real roots.",
                 "«P(x)»-ன் குறிகள் «+, +, -, -, +» என்பதால் 2 குறி மாற்றங்கள்; அதிகபட்சம் 2 மிகை மெய் மூலங்கள்."),
               b("Count sign changes in «P(-x) = -9x^9 - 2x^5 - x^4 - 7x^2 + 2» (signs: «-, -, -, -, +»): 1 sign change, so at most 1 negative real root.",
                 "«P(-x)»-ன் குறிகள் «-, -, -, -, +» என்பதால் 1 குறி மாற்றம்; அதிகபட்சம் 1 குறை மெய் மூலம்."),
               b("Since «P(0) = 2 \\neq 0», 0 is not a root. Total real roots «\\le 2 + 1 = 3», so out of 9 roots, at least «9 - 3 = 6» are imaginary.",
                 "0 மூலமல்ல என்பதால் மொத்த மெய் மூலங்கள் அதிகபட்சம் «2 + 1 = 3»; எனவே குறைந்தபட்சம் «9 - 3 = 6» கற்பனை மூலங்கள் உள்ளன.")
           ],
           [
               b("By Descartes' rule of signs, «n - (m + k) = 9 - (2 + 1) = 6» gives a guaranteed lower bound on non-real complex roots.",
                 "டெகார்டேவின் குறி விதிப்படி «9 - (2 + 1) = 6» கற்பனை மூலங்கள் குறைந்தபட்சம் இருக்கும்.")
           ],
           b("Shown: at most 3 real roots, hence at least 6 imaginary roots.",
             "நிறுவப்பட்டது: அதிகபட்சம் 3 மெய் மூலங்கள்; எனவே குறைந்தபட்சம் 6 கற்பனை மூலங்கள் உள்ளன.")),

        # Example 3.31
        ex(31,
           [b("Discuss the nature of the roots of the following polynomial equations: (i) «x^{2018} + 1947x^{1950} + 15x^8 + 26x^6 + 2019 = 0» (ii) «x^5 - 19x^4 + 2x^3 + 5x^2 + 11 = 0».",
              "பின்வரும் பல்லுறுப்புக்கோவை சமன்பாடுகளின் மூலங்களின் தன்மை பற்றி ஆராய்க: (i) «x^{2018} + 1947x^{1950} + 15x^8 + 26x^6 + 2019 = 0» (ii) «x^5 - 19x^4 + 2x^3 + 5x^2 + 11 = 0».")],
           [
               b("(i) All powers are even and all coefficients are positive, so «P(x)» and «P(-x)» both have 0 sign changes and «P(0) = 2019 \\neq 0». Hence there are no real roots; all 2018 roots are imaginary.",
                 "(i) «P(x)» மற்றும் «P(-x)» ஆகிய இரண்டிலும் குறி மாற்றம் 0, மேலும் «P(0) \\neq 0». எனவே மெய் மூலங்கள் இல்லை; அனைத்து 2018 மூலங்களும் கற்பனை மூலங்கள்."),
               b("(ii) «P(x)» («+, -, +, +, +») has 2 sign changes and «P(-x) = -x^5 - 19x^4 - 2x^3 + 5x^2 + 11» («-, -, -, +, +») has 1 sign change.",
                 "(ii) «P(x)»-ல் 2 குறி மாற்றங்களும், «P(-x)»-ல் 1 குறி மாற்றமும் உள்ளன."),
               b("By Descartes' parity rule, there is 1 negative real root. For positive roots, «P(1) = 1 - 19 + 2 + 5 + 11 = 0», so 1 is a positive root; hence there are exactly 2 positive real roots and 2 imaginary roots.",
                 "டெகார்டேவின் சம-ஒற்றை விதிப்படி 1 குறை மெய் மூலம் உண்டு. மேலும் «P(1) = 0» என்பதால் 1 ஒரு மிகை மூலம்; எனவே சரியாக 2 மிகை மெய் மூலங்களும் 2 கற்பனை மூலங்களும் உள்ளன.")
           ],
           [
               b("In (ii), the difference between sign changes (2) and actual positive roots must be even (either 0 or 2). Finding one positive root «x = 1» rules out 0, forcing 2 positive roots.",
                 "(ii)-ல் «x = 1» ஒரு மிகை மூலமாகக் கிடைப்பதால் மிகை மெய் மூலங்களின் எண்ணிக்கை 0 ஆக இருக்க முடியாது; எனவே 2 மிகை மூலங்கள்.")
           ],
           b("(i) All 2018 roots are imaginary; (ii) 2 positive real roots, 1 negative real root, and 2 imaginary roots.",
             "(i) அனைத்து 2018 மூலங்களும் கற்பனை மூலங்கள்; (ii) 2 மிகை மெய் மூலங்கள், 1 குறை மெய் மூலம், 2 கற்பனை மூலங்கள்.")),
    ]
