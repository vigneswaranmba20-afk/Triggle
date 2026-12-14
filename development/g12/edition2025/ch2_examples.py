"""Chapter 2 Complex Numbers: Worked Examples 2.1–2.36 (2025 TN edition)."""
from content import block as b, pair as p

INV = {
    1: (53, 59), 2: (58, 64), 3: (62, 68), 4: (63, 69), 5: (63, 69),
    6: (63, 69), 7: (64, 70), 8: (64, 70), 9: (68, 74), 10: (68, 74),
    11: (69, 75), 12: (69, 75), 13: (69, 75), 14: (70, 76), 15: (70, 76),
    16: (71, 77), 17: (72, 78), 18: (73, 79), 19: (74, 80), 20: (74, 80),
    21: (74, 80), 22: (78, 84), 23: (79, 85), 24: (80, 86), 25: (81, 87),
    26: (82, 88), 27: (82, 88), 28: (84, 90), 29: (84, 90), 30: (84, 90),
    31: (85, 91), 32: (89, 95), 33: (89, 95), 34: (90, 96), 35: (91, 97),
    36: (91, 97),
}


def fig(src, en_alt, ta_alt, en_cap, ta_cap, placement="quick"):
    return {
        "src": src,
        "alt": p(en_alt, ta_alt),
        "caption": b(en_cap, ta_cap),
        "placement": placement,
    }


# One-based Detailed Mode overrides. Exam Mode keeps its original headings and equations.
DETAILED_STEPS = {
    7: {
        1: {
            "ta": r"முதலில் «z» ஐ «x+iy» வடிவில் விரிக்க.",
        },
        2: {
            "en": r"Multiply numerator and denominator by the conjugate to make the denominator real.",
            "ta": r"பகுதியை மெய்யெண்ணாக்கத் தொகுதியையும் பகுதியையும் இணைக் கலப்பெண்ணால் பெருக்குக.",
            "math": [
                r"|5+i|^2=5^2+1=26\ne0",
                r"z^{-1} = \frac{5-i}{(5+i)(5-i)} = \frac{5-i}{26} = \frac{5}{26} - i\frac{1}{26}",
            ],
        },
    },
    8: {
        1: {
            "en": r"Let z be the sum in (i). Conjugating a sum or a power conjugates each term or base.",
            "ta": r"(i) இல் உள்ள கூடுதலை z என்க. கூடுதலின் இணை என்பது இணைகளின் கூடுதல். அடுக்கின் இணையைக் காண அடியின் இணைக்கு அதே அடுக்கை இடுக.",
            "math": [
                r"u=2+i\sqrt3,\quad z=u^{10}+\bar u^{10}",
                r"\bar z=\bar u^{10}+u^{10}=z",
                r"\operatorname{Im}z=0",
            ],
        },
        2: {
            "ta": r"(ii) முதலில் 15 ஆம் அடுக்கின் அடியாக உள்ள ஒவ்வொரு பின்னத்தையும் சுருக்குக.",
            "math": [
                r"\frac{(19+9i)(5+3i)}{25+9}=\frac{68+102i}{34}=2+3i",
                r"\frac{(8+i)(1-2i)}{1+4}=\frac{10-15i}{5}=2-3i",
            ],
        },
        3: {
            "math": [
                r"\bar w=(2-3i)^{15}-(2+3i)^{15}=-w",
                r"2\operatorname{Re}w=w+\bar w=0",
            ],
        },
    },
    12: {
        1: {
            "ta": r"«|z_k| = 1» என்பதால் «k = 1, 2, 3» ஆகிய ஒவ்வொரு சுட்டிக்கும் «z_k\overline{z_k} = 1 \implies \frac{1}{z_k} = \overline{z_k}».",
            "math": [
                r"z_k\bar z_k=|z_k|^2=1\Rightarrow 1/z_k=\bar z_k",
                r"\left|\frac{1}{z_1}+\frac{1}{z_2}+\frac{1}{z_3}\right| = |\overline{z_1}+\overline{z_2}+\overline{z_3}| = |\overline{z_1+z_2+z_3}| = |z_1+z_2+z_3| = 1",
            ],
        },
    },
    13: {
        1: {
            "ta": r"«z_1 = z», «z_2 = 3+4i» எனக் கொண்டு முக்கோணச் சமனிலி «|z_1+z_2| \le |z_1|+|z_2|» மற்றும் தலைகீழ் முக்கோணச் சமனிலி «||z_1|-|z_2|| \le |z_1+z_2|» ஐப் பயன்படுத்துக.",
        },
    },
    14: {
        1: {
            "ta": r"«z_1 = 1», «z_2 = -\frac{1}{2} + i\frac{\sqrt{3}}{2}», «z_3 = -\frac{1}{2} - i\frac{\sqrt{3}}{2}» எனக் கொண்டு மூன்று பக்கங்களின் நீளங்களைக் காண்க.",
            "math": [
                r"z_1=1,\quad z_2=\tfrac{-1+i\sqrt3}2,\quad z_3=\bar z_2",
                r"\begin{aligned} |z_1 - z_2| &= \left|\frac{3}{2} - i\frac{\sqrt{3}}{2}\right| = \sqrt{\frac{9}{4}+\frac{3}{4}} = \sqrt{3} \\ |z_2 - z_3| &= \left|i\sqrt{3}\right| = \sqrt{3} \\ |z_3 - z_1| &= \left|-\frac{3}{2} - i\frac{\sqrt{3}}{2}\right| = \sqrt{\frac{9}{4}+\frac{3}{4}} = \sqrt{3} \end{aligned}",
            ],
        },
    },
    15: {
        1: {
            "ta": r"«|z_k| = r» என்பதால் «k=1,2,3» ஆகிய ஒவ்வொரு சுட்டிக்கும் «z_k \overline{z_k} = r^2 \implies z_k = \dfrac{r^2}{\overline{z_k}}».",
            "math": [
                r"z_k\bar z_k=r^2>0\Rightarrow z_k=r^2/\bar z_k",
                r"z_1+z_2+z_3 = r^2\left(\frac{1}{\overline{z_1}}+\frac{1}{\overline{z_2}}+\frac{1}{\overline{z_3}}\right) = r^2\,\frac{\overline{z_2 z_3 + z_3 z_1 + z_1 z_2}}{\overline{z_1 z_2 z_3}}",
            ],
        },
        2: {
            "ta": r"«|\overline{w}| = |w|», «|z_1 z_2 z_3| = r^3» ஆகியவற்றைப் பயன்படுத்தி இருபுறமும் மட்டு காண்க.",
        },
        3: {
            "ta": r"«z_1+z_2+z_3 \neq 0» என்பதால் «|z_1+z_2+z_3|» ஆல் வகுத்து «r» ஆல் பெருக்குக.",
        },
    },
    16: {
        1: {
            "ta": r"«z^2 = \overline{z}» இன் இருபுறமும் மட்டு காண்க.",
            "math": [
                r"|z|^2=|z|\Rightarrow |z|(|z|-1)=0",
                r"|z|\in\{0,1\}",
            ],
        },
        2: {
            "ta": r"முதல் நிலையில் «|z|=0 \implies z = 0» என்பதால் ஒரு தீர்வு கிடைக்கும். இரண்டாம் நிலையில் «|z|=1 \implies z\overline{z} = 1 \implies \overline{z} = \frac{1}{z}».",
            "math": [
                r"|z|=1\Rightarrow z^2=\bar z=1/z",
                r"z^3=1\Rightarrow (z-1)(z^2+z+1)=0",
                r"z=1,\quad z=\frac{-1\pm i\sqrt3}2",
            ],
        },
    },
    17: {
        2: {
            "math": [
                r"2u^2=10+6=16,\quad 2v^2=10-6=4",
                r"uv=-4\Rightarrow v=-4/u",
                r"u^2=8,\quad v^2=2,\quad u+iv=\pm(2\sqrt{2}-i\sqrt{2})",
            ],
        },
    },
    18: {
        2: {
            "ta": r"«A, B, C» முறையே «z, z+iz, iz» ஐக் குறிக்கட்டும். பக்க நீளங்களின் வர்க்கங்களைக் காண்க.",
        },
        3: {
            "ta": r"«AB = BC» மற்றும் «AB^2 + BC^2 = 13 + 13 = 26 = CA^2» என்பதால் «\triangle ABC» இருசமபக்கச் செங்கோண முக்கோணமாகும்.",
        },
    },
    19: {
        2: {
            "ta": r"இதிலிருந்து மையம் «z_0 = \left(\frac{5}{3}, -\frac{1}{3}\right)» மற்றும் ஆரம் «r = \frac{4}{3}» எனக் கிடைக்கிறது.",
        },
    },
    20: {
        2: {
            "ta": r"«z_0 = -2 + i» இலிருந்து «r = 2» ஐவிடக் குறைவான தொலைவிலுள்ள «z» புள்ளிகள், மையம் «(-2, 1)» மற்றும் ஆரம் «2» கொண்ட வட்டத்தின் உட்பகுதியில் அமைகின்றன.",
            "math": [
                r"z=x+iy,\quad (x+2)^2+(y-1)^2<4",
            ],
        },
    },
    21: {
        1: {
            "math": [
                r"\text{(i)}\quad x^2+y^2=x^2+(y-1)^2",
                r"0=-2y+1\Rightarrow 2y-1=0",
                r"\text{(ii)}\quad (2x-3)^2+(2y-1)^2=9",
                r"4x^2-12x+9+4y^2-4y+1=9",
                r"4x^2+4y^2-12x-4y+1=0",
            ],
        },
    },
    22: {
        1: {
            "ta": r"நான்கு எண்களுக்கும் மட்டு «r = \sqrt{(\pm\sqrt{3})^2 + (\pm 1)^2} = 2» மற்றும் சார்புக் கோணம் «\alpha = \tan^{-1}\left|\frac{y}{x}\right| = \tan^{-1}\frac{1}{\sqrt{3}} = \frac{\pi}{6}» ஆகும்.",
            "math": [
                r"r=\sqrt{3+1}=2,\quad\tan\alpha=|y/x|=1/\sqrt3",
                r"0<\alpha<\pi/2\Rightarrow\alpha=\pi/6",
            ],
        },
        2: {
            "math": [
                r"\begin{aligned} \text{(i) I: } & \theta = \alpha = \frac{\pi}{6} \\ \text{(ii) II: } & \theta = \pi - \alpha = \frac{5\pi}{6} \\ \text{(iii) III: } & \theta = \alpha - \pi = -\frac{5\pi}{6} \\ \text{(iv) IV: } & \theta = -\alpha = -\frac{\pi}{6} \end{aligned}",
            ],
        },
    },
    23: {
        1: {
            "ta": r"(i) «-1-i» மூன்றாம் கால்பகுதியில் உள்ளது. «r = \sqrt{1+1} = \sqrt{2}», «\alpha = \frac{\pi}{4}» என்பதால் «\theta = \frac{\pi}{4} - \pi = -\frac{3\pi}{4}».",
            "math": [
                r"r=\sqrt{1+1},\quad \theta=\pi/4-\pi",
                r"-1 - i = \sqrt{2}\left(\cos\left(-\frac{3\pi}{4}\right) + i\sin\left(-\frac{3\pi}{4}\right)\right) = \sqrt{2}\left(\cos\left(\frac{3\pi}{4}+2k\pi\right) - i\sin\left(\frac{3\pi}{4}+2k\pi\right)\right),\; k \in \mathbb{Z}",
            ],
        },
        2: {
            "ta": r"(ii) «1+i\sqrt{3}» முதல் கால்பகுதியில் உள்ளது. «r = \sqrt{1+3} = 2», «\theta = \tan^{-1}(\sqrt{3}) = \frac{\pi}{3}».",
            "math": [
                r"r=\sqrt{1+3},\quad \theta=\arctan\sqrt3",
                r"1 + i\sqrt{3} = 2\left(\cos\left(\frac{\pi}{3}+2k\pi\right) + i\sin\left(\frac{\pi}{3}+2k\pi\right)\right),\; k \in \mathbb{Z}",
            ],
        },
    },
    24: {
        1: {
            "math": [
                r"\operatorname{Arg}(-2)=\pi,\quad\arctan\sqrt3=\pi/3",
                r"\arg z = \arg(-2) - \arg(1+i\sqrt{3}) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}",
            ],
        },
        2: {
            "ta": r"«\frac{2\pi}{3} \in (-\pi, \pi]» என்பதால் இதுவே முதன்மை வீச்சு «\operatorname{Arg} z» ஆகும்.",
        },
    },
    28: {
        1: {
            "ta": r"டி மாய்வரின் தேற்றப்படி «z^n = \cos n\theta + i\sin n\theta» மற்றும் «\dfrac{1}{z^n} = z^{-n} = \cos n\theta - i\sin n\theta».",
        },
    },
    30: {
        1: {
            "ta": r"«z = \cos 2\theta + i\sin 2\theta» என்க. «|z|=1» என்பதால் «\overline{z} = \frac{1}{z} = \cos 2\theta - i\sin 2\theta».",
        },
        2: {
            "ta": r"சுருக்குவதற்கு «z \ne -1» வேண்டும். அதாவது முழு எண் «k» க்கு «\theta \ne \pi/2+k\pi». டி மாய்வரின் தேற்றப்படி «z» இன் 30 ஆம் அடுக்கைக் காண்க.",
        },
    },
    31: {
        1: {
            "ta": r"(i) «1+i = \sqrt{2}\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)» என எழுதி 18 ஆம் அடுக்கைக் காண்க.",
            "math": [
                r"r=\sqrt{1+1},\quad \theta=\arctan 1=\pi/4",
                r"(1+i)^{18} = (\sqrt{2})^{18}\left(\cos\frac{18\pi}{4} + i\sin\frac{18\pi}{4}\right) = 2^9\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = 512i",
            ],
        },
        2: {
            "ta": r"(ii) இரண்டாம் கால்பகுதியிலுள்ள «-\sqrt{3}+3i» ஐ «r = 2\sqrt{3}», «\theta = \frac{2\pi}{3}» கொண்டு துருவ வடிவில் எழுதுக.",
            "math": [
                r"r=\sqrt{3+9},\quad\theta=\pi-\arctan\sqrt3",
                r"(-\sqrt{3}+3i)^{31} = (2\sqrt{3})^{31}\left(\cos\frac{62\pi}{3} + i\sin\frac{62\pi}{3}\right) = (2\sqrt{3})^{31}\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right) = (2\sqrt{3})^{31}\left(-\frac{1}{2} + i\frac{\sqrt{3}}{2}\right)",
            ],
        },
    },
    33: {
        2: {
            "ta": r"ஒவ்வொரு மூலத்தையும் காண்க. «k=0 \implies 1», «k=1 \implies i», «k=2 \implies -1», «k=3 \implies -i».",
        },
    },
    34: {
        1: {
            "ta": r"«z^3 = -8i = 8\left(\cos\left(-\frac{\pi}{2}+2k\pi\right) + i\sin\left(-\frac{\pi}{2}+2k\pi\right)\right)» என மாற்றி எழுதுக.",
            "math": [
                r"z^3=-8i=8e^{i(-\pi/2+2k\pi)}",
                r"z = \sqrt[3]{8}\left(\cos\left(\frac{-\pi+4k\pi}{6}\right) + i\sin\left(\frac{-\pi+4k\pi}{6}\right)\right),\quad k = 0, 1, 2",
            ],
        },
    },
    35: {
        1: {
            "ta": r"«\sqrt{3} + i = 2\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)» என எழுதுக.",
            "math": [
                r"r=\sqrt{3+1}=2,\quad \theta=\arctan(1/\sqrt3)=\pi/6",
                r"z = \sqrt[3]{2}\left(\cos\left(\frac{\frac{\pi}{6}+2k\pi}{3}\right) + i\sin\left(\frac{\frac{\pi}{6}+2k\pi}{3}\right)\right) = 2^{1/3}\left(\cos\left(\frac{\pi+12k\pi}{18}\right) + i\sin\left(\frac{\pi+12k\pi}{18}\right)\right),\; k=0,1,2",
            ],
        },
    },
    36: {
        1: {
            "ta": r"சமபக்க முக்கோணம் «|z|=2» என்ற வட்டத்தில் அமைவதால் «z_1» ஐக் கடிகார எதிர்த்திசையில் «\frac{2\pi}{3}» மற்றும் «\frac{4\pi}{3}» கோணங்களில் சுழற்றினால் முறையே «z_2» மற்றும் «z_3» கிடைக்கும்.",
        },
    },
}


def ex(n, prompt, quick, deep, answer, **extra):
    en_p, ta_p = INV[n]
    if n in DETAILED_STEPS:
        extra["detailedSteps"] = DETAILED_STEPS[n]
    return dict(
        id=f"g12-ch2-example-2.{n}",
        chapter=2,
        exercise="2.examples",
        kind="textbook-example",
        key=f"2.{n}",
        pages=p(en_p, ta_p),
        prompt=prompt,
        quick=quick,
        deep=deep,
        answer=answer,
        **extra,
    )


def records():
    return [
        # Example 2.1
        ex(1,
           [b("Simplify the following: (i) «i^7» (ii) «i^{1729}» (iii) «i^{-1924} + i^{2018}» (iv) «\\sum_{n=1}^{102} i^n» (v) «i\\, i^2\\, i^3 \\cdots i^{40}».",
              "கீழ்க்காண்பவைகளை சுருக்குக. (i) «i^7» (ii) «i^{1729}» (iii) «i^{-1924} + i^{2018}» (iv) «\\sum_{n=1}^{102} i^n» (v) «i\\, i^2\\, i^3 \\cdots i^{40}».")],
           [
               b("Use «i^4 = 1» and divide each exponent by 4 to find the remainder.",
                 "«i^4 = 1» என்பதால் ஒவ்வொரு அடுக்கையும் 4-ஆல் வகுத்து மீதியைக் காண்க.",
                 r"\begin{aligned} \text{(i) } & i^7 = i^{4+3} = i^3 = -i \\ \text{(ii) } & i^{1729} = i^{1728+1} = i^1 = i \\ \text{(iii) } & i^{-1924} + i^{2018} = i^{-1924+0} + i^{2016+2} = i^0 + i^2 = 1 - 1 = 0 \end{aligned}"),
               b("For (iv), group 100 consecutive powers into 25 blocks of 4; for (v), add the exponents «1 + 2 + \\dots + 40».",
                 "(iv)-ல் முதல் 100 உறுப்புகளை 4-ன் தொகுதிகளாகப் பிரிக்க; (v)-ல் அடுக்குகளைக் கூட்டுக.",
                 r"\begin{aligned} \text{(iv) } & \sum_{n=1}^{102} i^n = \sum_{n=1}^{100} i^n + i^{101} + i^{102} = 0 + i - 1 = -1 + i \\ \text{(v) } & i\cdot i^2 \cdots i^{40} = i^{\frac{40 \times 41}{2}} = i^{820} = (i^4)^{205} = 1 \end{aligned}")
           ],
           [
               b("Any four consecutive powers of «i» sum to zero: «i^k + i^{k+1} + i^{k+2} + i^{k+3} = 0».",
                 "«i» இன் நான்கு தொடர்ச்சியான அடுக்குகளின் கூடுதல் பூச்சியம். «i^k + i^{k+1} + i^{k+2} + i^{k+3} = 0».")
           ],
           b("(i) «-i», (ii) «i», (iii) «0», (iv) «-1+i», (v) «1».",
             "(i) «-i», (ii) «i», (iii) «0», (iv) «-1+i», (v) «1».")),

        # Example 2.2
        ex(2,
           [b("Find the value of the real numbers «x» and «y», if the complex number «(2+i)x + (1-i)y + 2i - 3» and «x + (-1+2i)y + 1 + i» are equal.",
              "«(2+i)x + (1-i)y + 2i - 3» மற்றும் «x + (-1+2i)y + 1 + i» ஆகிய கலப்பெண்கள் சமம் எனில் «x» மற்றும் «y»-ன் மெய்மதிப்புகளைக் காண்க.")],
           [
               b("Group the real and imaginary parts of each complex number.",
                 "இரு கலப்பெண்களின் மெய் மற்றும் கற்பனைப் பகுதிகளைத் தனித்தனியே பிரிக்க.",
                 r"\begin{aligned} z_1 &= (2x+y-3) + i(x-y+2) \\ z_2 &= (x-y+1) + i(2y+1) \end{aligned}"),
               b("Equate real parts and imaginary parts separately and solve the linear system.",
                 "மெய் மற்றும் கற்பனைப் பகுதிகளைச் சமப்படுத்தித் தீர்க்க.",
                 r"2x+y-3 = x-y+1 \implies x+2y = 4; \qquad x-y+2 = 2y+1 \implies x-3y = -1"),
               b("Subtracting the second equation from the first gives «5y = 5 \\implies y = 1», so «x = 2».",
                 "முதல் சமன்பாட்டிலிருந்து இரண்டாவதைக் கழிக்க «5y = 5 \\implies y = 1», எனவே «x = 2».")
           ],
           [
               b("Two complex numbers «a+ib» and «c+id» are equal if and only if «a=c» and «b=d» (since «x, y \\in \\mathbb{R}»).",
                 "«x, y \\in \\mathbb{R}» எனில், «a+ib» மற்றும் «c+id» சமமாக இருக்கத் தேவையானதும் போதுமானதுமான நிபந்தனைகள் «a=c» மற்றும் «b=d».")
           ],
           b("The values are", "மதிப்புகள்", r"x = 2,\; y = 1")),

        # Example 2.3
        ex(3,
           [b("Write «\\dfrac{3+4i}{5-12i}» in the «x+iy» form, hence find its real and imaginary parts.",
              "«\\dfrac{3+4i}{5-12i}»-ஐ «x+iy» வடிவில் எழுதுக. இதிலிருந்து மெய் மற்றும் கற்பனை பகுதிகளைக் காண்க.")],
           [
               b("Multiply numerator and denominator by the conjugate «5+12i» of the denominator.",
                 "பகுதியின் இணைக்கலப்பெண் «5+12i»-ஆல் தொகுதி மற்றும் பகுதியைப் பெருக்குக.",
                 r"\frac{3+4i}{5-12i} = \frac{(3+4i)(5+12i)}{(5-12i)(5+12i)} = \frac{(15-48)+(20+36)i}{5^2+12^2} = \frac{-33+56i}{169} = -\frac{33}{169} + i\frac{56}{169}")
           ],
           [
               b("Check: «(5-12i)\\left(-\\frac{33}{169}+\\frac{56}{169}i\\right) = \\frac{-165+672 + i(280+396)}{169} = 3+4i».",
                 "சரிபார்ப்பு: «(5-12i)\\left(-\\frac{33}{169}+\\frac{56}{169}i\\right) = \\frac{-165+672 + i(280+396)}{169} = 3+4i».")
           ],
           b("Rectangular form, real and imaginary parts:", "செவ்வக வடிவம், மெய் மற்றும் கற்பனைப் பகுதிகள்:",
             r"-\frac{33}{169} + i\frac{56}{169},\quad \operatorname{Re} = -\frac{33}{169},\; \operatorname{Im} = \frac{56}{169}")),

        # Example 2.4
        ex(4,
           [b("Simplify «\\left(\\dfrac{1+i}{1-i}\\right)^3 - \\left(\\dfrac{1-i}{1+i}\\right)^3» into rectangular form.",
              "«\\left(\\dfrac{1+i}{1-i}\\right)^3 - \\left(\\dfrac{1-i}{1+i}\\right)^3» ஐ செவ்வக வடிவில் சுருக்குக.")],
           [
               b("First simplify «\\dfrac{1+i}{1-i}» by multiplying by «1+i».",
                 "முதலில் «\\dfrac{1+i}{1-i}»-ஐ «1+i»-ஆல் பெருக்கிச் சுருக்குக.",
                 r"\frac{1+i}{1-i} = \frac{(1+i)^2}{1+1} = \frac{2i}{2} = i, \qquad \frac{1-i}{1+i} = \frac{1}{i} = -i"),
               b("Substitute into the cubic difference.",
                 "முப்படி வித்தியாசத்தில் பிரதியிடுக.",
                 r"\left(\frac{1+i}{1-i}\right)^3 - \left(\frac{1-i}{1+i}\right)^3 = i^3 - (-i)^3 = -i - i = -2i")
           ],
           [
               b("Memorizing «\\frac{1+i}{1-i} = i» and «\\frac{1-i}{1+i} = -i» speeds up powers of these quotients.",
                 "«\\frac{1+i}{1-i} = i» மற்றும் «\\frac{1-i}{1+i} = -i» என்பது அடிக்கடி பயன்படும் எளிய வடிவங்கள்.")
           ],
           b("The simplified rectangular form is", "செவ்வக வடிவம்", r"-2i")),

        # Example 2.5
        ex(5,
           [b("If «\\dfrac{z+3}{z-5i} = \\dfrac{1+4i}{2}», find the complex number «z» in the rectangular form.",
              "«\\dfrac{z+3}{z-5i} = \\dfrac{1+4i}{2}» எனில், கலப்பெண் «z»-ஐ செவ்வக வடிவில் காண்க.")],
           [
               b("Cross-multiply and collect terms containing «z» on one side.",
                 "குறுக்குப் பெருக்கல் செய்து «z» உறுப்புகளை ஒரு பக்கம் சேர்க்க.",
                 r"2(z+3) = (1+4i)(z-5i) \implies 2z + 6 = (1+4i)z + 20 - 5i \implies (1-4i)z = 14 - 5i"),
               b("Divide by «1-4i» using its conjugate «1+4i».",
                 "«1-4i»-ன் இணைக்கலப்பெண் «1+4i»-ஆல் பெருக்கி வகுக்க.",
                 r"z = \frac{14-5i}{1-4i} \cdot \frac{1+4i}{1+4i} = \frac{(14+20) + (56-5)i}{1+16} = \frac{34+51i}{17} = 2 + 3i")
           ],
           [
               b("Check: «\\frac{(2+3i)+3}{(2+3i)-5i} = \\frac{5+3i}{2-2i} = \\frac{(5+3i)(1+i)}{4} = \\frac{2+8i}{4} = \\frac{1+4i}{2}».",
                 "மூல ஈவில் பிரதியிட்டுச் சரிபார்க்க. «\\frac{(2+3i)+3}{(2+3i)-5i} = \\frac{5+3i}{2-2i} = \\frac{(5+3i)(1+i)}{4} = \\frac{2+8i}{4} = \\frac{1+4i}{2}».")
           ],
           b("The complex number is", "கலப்பெண்", r"z = 2 + 3i")),

        # Example 2.6
        ex(6,
           [b("If «z_1 = 3 - 2i» and «z_2 = 6 + 4i», find «\\dfrac{z_1}{z_2}» in the rectangular form.",
              "«z_1 = 3 - 2i» மற்றும் «z_2 = 6 + 4i» எனில் «\\dfrac{z_1}{z_2}»-ஐ செவ்வக வடிவில் காண்க.")],
           [
               b("Multiply numerator and denominator by «\\overline{z_2} = 6 - 4i».",
                 "தொகுதி மற்றும் பகுதியை «\\overline{z_2} = 6 - 4i»-ஆல் பெருக்குக.",
                 r"\frac{z_1}{z_2} = \frac{3-2i}{6+4i} \cdot \frac{6-4i}{6-4i} = \frac{(18-8) + i(-12-12)}{6^2+4^2} = \frac{10-24i}{52} = \frac{5}{26} - \frac{6}{13}i")
           ],
           [
               b("Always reduce the real and imaginary fractions to lowest terms: «\\frac{10}{52} = \\frac{5}{26}» and «\\frac{24}{52} = \\frac{6}{13}».",
                 "பின்னங்களை எளிய வடிவிற்குச் சுருக்க மறக்காதீர்கள்: «\\frac{10}{52} = \\frac{5}{26}», «\\frac{24}{52} = \\frac{6}{13}».")
           ],
           b("The rectangular form is", "செவ்வக வடிவம்", r"\frac{5}{26} - \frac{6}{13}i")),

        # Example 2.7
        ex(7,
           [b("Find «z^{-1}», if «z = (2+3i)(1-i)».",
              "«z = (2+3i)(1-i)» எனில் «z^{-1}»-ஐக் காண்க.")],
           [
               b("First expand «z» into «x+iy» form.",
                 "முதலில் «z»-ஐச் செவ்வக வடிவில் எழுதுக.",
                 r"z = (2+3i)(1-i) = (2+3) + (3-2)i = 5 + i"),
               b("Compute «z^{-1} = \\dfrac{1}{5+i}» by multiplying by «5-i».",
                 "«5-i»-ஆல் பெருக்கி «z^{-1} = \\dfrac{1}{5+i}» காண்க.",
                 r"z^{-1} = \frac{5-i}{(5+i)(5-i)} = \frac{5-i}{26} = \frac{5}{26} - i\frac{1}{26}")
           ],
           [
               b("Alternatively, «z^{-1} = (2+3i)^{-1}(1-i)^{-1} = \\frac{2-3i}{13}\\cdot\\frac{1+i}{2} = \\frac{5-i}{26}».",
                 "மாற்று வழி: «z^{-1} = (2+3i)^{-1}(1-i)^{-1} = \\frac{2-3i}{13}\\cdot\\frac{1+i}{2} = \\frac{5-i}{26}».")
           ],
           b("The inverse is", "நேர்மாறு", r"z^{-1} = \frac{5}{26} - \frac{1}{26}i")),

        # Example 2.8
        ex(8,
           [b("Show that (i) «(2+i\\sqrt{3})^{10} + (2-i\\sqrt{3})^{10}» is real and (ii) «\\left(\\dfrac{19+9i}{5-3i}\\right)^{15} - \\left(\\dfrac{8+i}{1+2i}\\right)^{15}» is purely imaginary.",
              "நிறுவுக (i) «(2+i\\sqrt{3})^{10} + (2-i\\sqrt{3})^{10}» ஒரு மெய் எண் மற்றும் (ii) «\\left(\\dfrac{19+9i}{5-3i}\\right)^{15} - \\left(\\dfrac{8+i}{1+2i}\\right)^{15}» என்பது முழுவதும் கற்பனை எண்.")],
           [
               b("(i) Let «z = (2+i\\sqrt{3})^{10} + (2-i\\sqrt{3})^{10}». Take the conjugate using «\\overline{z_1+z_2} = \\overline{z_1}+\\overline{z_2}» and «\\overline{w^n} = (\\overline{w})^n».",
                 "(i) «z»-ன் இணைக்கலப்பெண் «\\overline{z}» காண்க.",
                 r"\overline{z} = \overline{(2+i\sqrt{3})^{10}} + \overline{(2-i\sqrt{3})^{10}} = (2-i\sqrt{3})^{10} + (2+i\sqrt{3})^{10} = z \implies z \text{ is real.}"),
               b("(ii) Simplify each fraction inside the 15th powers first.",
                 "(ii) முதலில் உள்ளே உள்ள பின்னங்களைச் சுருக்குக.",
                 r"\frac{19+9i}{5-3i} = \frac{(19+9i)(5+3i)}{34} = 2+3i, \qquad \frac{8+i}{1+2i} = \frac{(8+i)(1-2i)}{5} = 2-3i"),
               b("Let «w = (2+3i)^{15} - (2-3i)^{15}» and show «\\overline{w} = -w».",
                 "«w = (2+3i)^{15} - (2-3i)^{15}» எனக் கொண்டு «\\overline{w} = -w» எனக் காட்டுக.",
                 r"\overline{w} = (2-3i)^{15} - (2+3i)^{15} = -w \implies w \text{ is purely imaginary.}")
           ],
           [
               b("Key criteria: «z» is real iff «\\overline{z} = z»; «z» is purely imaginary iff «\\overline{z} = -z».",
                 "«z» மெய்யெண்ணாக இருக்க «\\overline{z} = z» என்பதும், «z» முழுவதும் கற்பனை எண்ணாக இருக்க «\\overline{z} = -z» என்பதும் தேவையானதும் போதுமானதுமான நிபந்தனைகள்.")
           ],
           b("Shown: (i) «\\overline{z} = z» (real) and (ii) «\\overline{w} = -w» (purely imaginary).",
             "நிறுவப்பட்டது: (i) «\\overline{z} = z» (மெய் எண்), (ii) «\\overline{w} = -w» (முழுவதும் கற்பனை எண்).")),

        # Example 2.9
        ex(9,
           [b("If «z_1 = 3+4i», «z_2 = 5-12i», and «z_3 = 6+8i», find «|z_1|, |z_2|, |z_3|, |z_1+z_2|, |z_2-z_3|», and «|z_1+z_3|».",
              "«z_1 = 3+4i», «z_2 = 5-12i», மற்றும் «z_3 = 6+8i» எனில் «|z_1|, |z_2|, |z_3|, |z_1+z_2|, |z_2-z_3|», மற்றும் «|z_1+z_3|» ஆகியவற்றின் மதிப்புகளைக் காண்க.")],
           [
               b("Compute each individual modulus using «|x+iy| = \\sqrt{x^2+y^2}».",
                 "«|x+iy| = \\sqrt{x^2+y^2}» சூத்திரத்தால் தனித்தனி மட்டு மதிப்புகளைக் காண்க.",
                 r"|z_1| = \sqrt{3^2+4^2} = 5, \quad |z_2| = \sqrt{5^2+(-12)^2} = 13, \quad |z_3| = \sqrt{6^2+8^2} = 10"),
               b("Compute the sums/differences first, then take their moduli.",
                 "கூடுதல் மற்றும் வித்தியாசங்களைக் கண்டு அவற்றின் மட்டு மதிப்புகளைக் காண்க.",
                 r"\begin{aligned} |z_1+z_2| &= |8-8i| = \sqrt{128} = 8\sqrt{2} \\ |z_2-z_3| &= |-1-20i| = \sqrt{401} \\ |z_1+z_3| &= |9+12i| = \sqrt{225} = 15 \end{aligned}")
           ],
           [
               b("Notice that «|z_1+z_3| = 15 = |z_1| + |z_3|» because «z_3 = 2z_1» points in the exact same direction from the origin.",
                 "«z_3 = 2z_1» ஒரே திசையில் உள்ளதால் «|z_1+z_3| = 15 = |z_1| + |z_3|» எனச் சமநிலை ஏற்படுகிறது.")
           ],
           b("Moduli:", "மட்டு மதிப்புகள்:", r"|z_1|=5,\; |z_2|=13,\; |z_3|=10,\; |z_1+z_2|=8\sqrt{2},\; |z_2-z_3|=\sqrt{401},\; |z_1+z_3|=15")),

        # Example 2.10
        ex(10,
           [b("Find the following: (i) «\\left|\\dfrac{2+i}{-1+2i}\\right|» (ii) «\\left|\\overline{(1+i)}(2+3i)(4i-3)\\right|» (iii) «\\left|\\dfrac{i(2+i)^3}{(1+i)^2}\\right|».",
              "கீழ்க்காண்பவைகளின் மதிப்புகளைக் காண்க. (i) «\\left|\\dfrac{2+i}{-1+2i}\\right|» (ii) «\\left|\\overline{(1+i)}(2+3i)(4i-3)\\right|» (iii) «\\left|\\dfrac{i(2+i)^3}{(1+i)^2}\\right|».")],
           [
               b("Use «|z_1 z_2| = |z_1||z_2|», «|z_1/z_2| = |z_1|/|z_2|», and «|\\overline{z}| = |z|».",
                 "«|z_1 z_2| = |z_1||z_2|», «|z_1/z_2| = |z_1|/|z_2|», «|\\overline{z}| = |z|» பண்புகளைப் பயன்படுத்துக.",
                 r"\begin{aligned} \text{(i) } & \frac{|2+i|}{|-1+2i|} = \frac{\sqrt{5}}{\sqrt{5}} = 1 \\ \text{(ii) } & |\overline{1+i}|\,|2+3i|\,|4i-3| = \sqrt{2}\cdot\sqrt{13}\cdot 5 = 5\sqrt{26} \\ \text{(iii) } & \frac{|i|\,|2+i|^3}{|1+i|^2} = \frac{1\cdot (\sqrt{5})^3}{(\sqrt{2})^2} = \frac{5\sqrt{5}}{2} \end{aligned}")
           ],
           [
               b("Taking moduli before expanding powers or quotients avoids tedious algebra.",
                 "அடுக்குகளை விரிப்பதற்கு முன் மட்டு எடுப்பதால் கணக்கீடு மிகவும் எளிதாகிறது.")
           ],
           b("(i) «1», (ii) «5\\sqrt{26}», (iii) «\\dfrac{5\\sqrt{5}}{2}».",
             "(i) «1», (ii) «5\\sqrt{26}», (iii) «\\dfrac{5\\sqrt{5}}{2}».")),

        # Example 2.11
        ex(11,
           [b("Which one of the points «i», «-2+i», and «3» is farthest from the origin?",
              "«i», «-2+i», மற்றும் «3» ஆகியவற்றில் எந்த கலப்பெண் ஆதியிலிருந்து அதிக தொலைவில் உள்ளது?")],
           [
               b("Compute the modulus (distance from the origin) of each point.",
                 "ஒவ்வொரு புள்ளிக்கும் ஆதிப்புள்ளியிலிருந்து உள்ள தொலைவைக் (மட்டு) காண்க.",
                 r"|i| = 1, \qquad |-2+i| = \sqrt{(-2)^2+1^2} = \sqrt{5} \approx 2.236, \qquad |3| = 3"),
               b("Compare: «1 < \\sqrt{5} < 3», so «3» is farthest from the origin.",
                 "ஒப்பிடும்போது «1 < \\sqrt{5} < 3», எனவே «3» மிக அதிகத் தொலைவில் உள்ளது.")
           ],
           [
               b("On the Argand plane, «|z|» is the Euclidean distance from «O(0,0)» to «z».",
                 "ஆர்கண்ட் தளத்தில் «|z|» என்பது ஆதிப்புள்ளி «O(0,0)»-விலிருந்து «z»-க்கு உள்ள நேர்க்கோட்டுத் தொலைவாகும்.")
           ],
           b("The point «3» is farthest from the origin.",
             "«3» என்ற புள்ளி ஆதிப்புள்ளியிலிருந்து மிக அதிகத் தொலைவில் உள்ளது."),
           figure=fig("ex2-11-argand.svg",
                      "Argand diagram showing i at (0,1), -2+i at (-2,1), and 3 at (3,0) with distances from origin.",
                      "ஆர்கண்ட் தளத்தில் i, -2+i, மற்றும் 3 ஆகிய புள்ளிகளும் ஆதியிலிருந்து அவற்றின் தொலைவுகளும்.",
                      "Distances from the origin: |i|=1, |-2+i|=√5, |3|=3.",
                      "ஆதியிலிருந்து தொலைவுகள்: |i|=1, |-2+i|=√5, |3|=3.")),

        # Example 2.12
        ex(12,
           [b("If «z_1, z_2», and «z_3» are complex numbers such that «|z_1|=|z_2|=|z_3|=|z_1+z_2+z_3|=1», find the value of «\\left|\\dfrac{1}{z_1}+\\dfrac{1}{z_2}+\\dfrac{1}{z_3}\\right|».",
              "«z_1, z_2», மற்றும் «z_3» ஆகிய கலப்பெண்கள் «|z_1|=|z_2|=|z_3|=|z_1+z_2+z_3|=1» என்றவாறு இருந்தால், «\\left|\\dfrac{1}{z_1}+\\dfrac{1}{z_2}+\\dfrac{1}{z_3}\\right|»-ன் மதிப்பைக் காண்க.")],
           [
               b("Since «|z_k| = 1», we have «z_k\\overline{z_k} = 1 \\implies \\frac{1}{z_k} = \\overline{z_k}» for «k = 1, 2, 3».",
                 "«|z_k| = 1» என்பதால் «\\frac{1}{z_k} = \\overline{z_k}» ஆகும்.",
                 r"\left|\frac{1}{z_1}+\frac{1}{z_2}+\frac{1}{z_3}\right| = |\overline{z_1}+\overline{z_2}+\overline{z_3}| = |\overline{z_1+z_2+z_3}| = |z_1+z_2+z_3| = 1")
           ],
           [
               b("On the unit circle «|z|=1», the reciprocal «1/z» is simply the reflection «\\overline{z}» across the real axis.",
                 "அலகு வட்டம் «|z|=1»-ல் தலைகீழி «1/z» என்பது மெய் அச்சைப் பொறுத்த பிம்பம் «\\overline{z}» ஆகும்.")
           ],
           b("The value is", "மதிப்பு", r"1")),

        # Example 2.13
        ex(13,
           [b("If «|z| = 2», show that «3 \\le |z + 3 + 4i| \\le 7».",
              "«|z| = 2» எனில் «3 \\le |z + 3 + 4i| \\le 7» எனக்காட்டுக.")],
           [
               b("Apply the triangle inequality «|z_1+z_2| \\le |z_1|+|z_2|» and reverse triangle inequality «||z_1|-|z_2|| \\le |z_1+z_2|» with «z_1 = z» and «z_2 = 3+4i».",
                 "முக்கோணச் சமனிலிகளை «z_1 = z», «z_2 = 3+4i» கொண்டு பயன்படுத்துக.",
                 r"|3+4i| = \sqrt{3^2+4^2} = 5"),
               b("Compute the upper and lower bounds.",
                 "மேல் மற்றும் கீழ் வரம்புகளைக் காண்க.",
                 r"\begin{aligned} |z+3+4i| &\le |z| + |3+4i| = 2 + 5 = 7 \\ |z+3+4i| &\ge \big||z| - |3+4i|\big| = |2 - 5| = 3 \end{aligned}")
           ],
           [
               b("Geometrically, «|z+3+4i| = |z - (-3-4i)|» is the distance from «(-3,-4)» (distance 5 from origin) to the circle «|z|=2» of radius 2, ranging from «5-2=3» to «5+2=7».",
                 "«|z+3+4i| = |z - (-3-4i)|» என்பது ஆதியிலிருந்து 5 அலகுகள் தொலைவிலுள்ள «(-3,-4)» என்ற புள்ளிக்கும் 2 அலகு ஆரமுள்ள «|z|=2» என்ற வட்டத்தின் மீதுள்ள புள்ளிக்கும் இடையேயான தொலைவு. இதன் மீச்சிறு மதிப்பு «5-2=3», மீப்பெரு மதிப்பு «5+2=7».")
           ],
           b("Shown:", "நிறுவப்பட்டது:", r"3 \le |z + 3 + 4i| \le 7"),
           figure=fig("ex2-13-circle-bounds.svg",
                      "Circle |z|=2 and point (-3,-4) showing minimum distance 3 and maximum distance 7.",
                      "|z|=2 வட்டத்திற்கும் (-3,-4) புள்ளிக்கும் இடையேயான குறைந்தபட்சம் 3 மற்றும் அதிகபட்சம் 7 தொலைவுகள்.",
                      "Triangle inequality bounds on the circle |z|=2: 3 ≤ |z+3+4i| ≤ 7.",
                      "|z|=2 வட்டத்தில் முக்கோணச் சமனிலி வரம்புகள்: 3 ≤ |z+3+4i| ≤ 7.")),

        # Example 2.14
        ex(14,
           [b("Show that the points «1», «\\dfrac{-1}{2} + i\\dfrac{\\sqrt{3}}{2}», and «\\dfrac{-1}{2} - i\\dfrac{\\sqrt{3}}{2}» are the vertices of an equilateral triangle.",
              "«1», «\\dfrac{-1}{2} + i\\dfrac{\\sqrt{3}}{2}», மற்றும் «\\dfrac{-1}{2} - i\\dfrac{\\sqrt{3}}{2}» என்ற புள்ளிகள் ஒரு சமபக்க முக்கோணத்தின் முனைப்புள்ளிகளாக அமையும் என நிறுவுக.")],
           [
               b("Let «z_1 = 1», «z_2 = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}», and «z_3 = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}». Compute the three side lengths.",
                 "«z_1, z_2, z_3» எனக் கொண்டு முக்கோணத்தின் மூன்று பக்க நீளங்களையும் காண்க.",
                 r"\begin{aligned} |z_1 - z_2| &= \left|\frac{3}{2} - i\frac{\sqrt{3}}{2}\right| = \sqrt{\frac{9}{4}+\frac{3}{4}} = \sqrt{3} \\ |z_2 - z_3| &= \left|i\sqrt{3}\right| = \sqrt{3} \\ |z_3 - z_1| &= \left|-\frac{3}{2} - i\frac{\sqrt{3}}{2}\right| = \sqrt{\frac{9}{4}+\frac{3}{4}} = \sqrt{3} \end{aligned}")
           ],
           [
               b("All three sides have length «\\sqrt{3}», so the triangle is equilateral. These three points are the cube roots of unity «1, \\omega, \\omega^2».",
                 "மூன்று பக்கங்களின் நீளமும் «\\sqrt{3}». எனவே இது சமபக்க முக்கோணம். இதன் முனைகள் ஒன்றின் மூன்றாம் படிமூலங்களான «1, \\omega, \\omega^2» ஆகும்.")
           ],
           b("Shown: all three sides equal «\\sqrt{3}», so the points form an equilateral triangle.",
             "நிறுவப்பட்டது: மூன்று பக்கங்களும் «\\sqrt{3}» என்பதால் சமபக்க முக்கோணம் ஆகும்."),
           figure=fig("ex2-14-equilateral.svg",
                      "Equilateral triangle with vertices 1, -1/2 + i√3/2, and -1/2 - i√3/2 on the Argand plane.",
                      "ஆர்கண்ட் தளத்தில் 1, -1/2 + i√3/2, -1/2 - i√3/2 உச்சிகளைக் கொண்ட சமபக்க முக்கோணம்.",
                      "Cube roots of unity form an equilateral triangle of side √3.",
                      "ஒன்றின் முப்படி மூலங்கள் √3 பக்க நீளமுள்ள சமபக்க முக்கோணத்தை அமைக்கின்றன.")),

        # Example 2.15
        ex(15,
           [b("Let «z_1, z_2», and «z_3» be complex numbers such that «|z_1|=|z_2|=|z_3|=r>0» and «z_1+z_2+z_3 \\neq 0». Prove that «\\left|\\dfrac{z_1 z_2 + z_2 z_3 + z_3 z_1}{z_1 + z_2 + z_3}\\right| = r».",
              "«z_1, z_2», மற்றும் «z_3» என்ற கலப்பெண்கள் «|z_1|=|z_2|=|z_3|=r>0» மற்றும் «z_1+z_2+z_3 \\neq 0» எனவும் இருந்தால் «\\left|\\dfrac{z_1 z_2 + z_2 z_3 + z_3 z_1}{z_1 + z_2 + z_3}\\right| = r» என நிறுவுக.")],
           [
               b("From «|z_k| = r», we have «z_k \\overline{z_k} = r^2 \\implies z_k = \\dfrac{r^2}{\\overline{z_k}}» for «k=1,2,3».",
                 "«|z_k| = r» என்பதால் «z_k = \\dfrac{r^2}{\\overline{z_k}}» ஆகும்.",
                 r"z_1+z_2+z_3 = r^2\left(\frac{1}{\overline{z_1}}+\frac{1}{\overline{z_2}}+\frac{1}{\overline{z_3}}\right) = r^2\,\frac{\overline{z_2 z_3 + z_3 z_1 + z_1 z_2}}{\overline{z_1 z_2 z_3}}"),
               b("Take moduli on both sides using «|\\overline{w}| = |w|» and «|z_1 z_2 z_3| = r^3».",
                 "இருபுறமும் மட்டு மதிப்பு எடுக்க.",
                 r"|z_1+z_2+z_3| = r^2\,\frac{|z_1 z_2 + z_2 z_3 + z_3 z_1|}{r^3} = \frac{|z_1 z_2 + z_2 z_3 + z_3 z_1|}{r}"),
               b("Since «z_1+z_2+z_3 \\neq 0», divide by «|z_1+z_2+z_3|» and multiply by «r».",
                 "«z_1+z_2+z_3 \\neq 0» என்பதால் குறுக்குப் பெருக்கல் செய்ய விடை கிடைக்கும்.",
                 r"\left|\frac{z_1 z_2 + z_2 z_3 + z_3 z_1}{z_1 + z_2 + z_3}\right| = r")
           ],
           [
               b("The condition «r > 0» and «z_1+z_2+z_3 \\neq 0» ensures all denominators are non-zero.",
                 "«r > 0» மற்றும் «z_1+z_2+z_3 \\neq 0» என்பதால் பகுதிகள் பூச்சியமாகா.")
           ],
           b("Proved:", "நிறுவப்பட்டது:", r"\left|\frac{z_1 z_2 + z_2 z_3 + z_3 z_1}{z_1 + z_2 + z_3}\right| = r")),

        # Example 2.16
        ex(16,
           [b("Show that the equation «z^2 = \\overline{z}» has four solutions.",
              "«z^2 = \\overline{z}» என்ற சமன்பாட்டிற்கு நான்கு மூலங்கள் இருக்கும் என நிறுவுக.")],
           [
               b("Take moduli on both sides of «z^2 = \\overline{z}».",
                 "இருபுறமும் மட்டு எடுக்க.",
                 r"|z|^2 = |z| \implies |z|(|z|-1) = 0 \implies |z| = 0 \text{ or } |z| = 1"),
               b("Case 1: «|z|=0 \\implies z = 0» (1 solution). Case 2: «|z|=1 \\implies z\\overline{z} = 1 \\implies \\overline{z} = \\frac{1}{z}».",
                 "நிலை 1: «z = 0» (1 தீர்வு). நிலை 2: «|z|=1 \\implies \\overline{z} = \\frac{1}{z}».",
                 r"z^2 = \frac{1}{z} \implies z^3 = 1 \text{ (3 non-zero solutions: } 1, \omega, \omega^2\text{)}")
           ],
           [
               b("Counting «z=0» and the three cube roots of unity «1, \\omega, \\omega^2», there are exactly 4 distinct solutions.",
                 "«z=0» மற்றும் ஒன்றின் மூன்று முப்படி மூலங்கள் «1, \\omega, \\omega^2» சேர்த்து மொத்தம் 4 தீர்வுகள் உள்ளன.")
           ],
           b("Shown: the equation has 4 solutions («0, 1, \\omega, \\omega^2»).",
             "நிறுவப்பட்டது: சமன்பாட்டிற்கு 4 தீர்வுகள் («0, 1, \\omega, \\omega^2») உள்ளன.")),

        # Example 2.17
        ex(17,
           [b("Find the square root of «6 - 8i».",
              "«6 - 8i»-ன் வர்க்கமூலம் காண்க.")],
           [
               b("Compute «|6-8i| = \\sqrt{6^2 + (-8)^2} = 10».",
                 "«|6-8i| = \\sqrt{6^2 + (-8)^2} = 10» காண்க."),
               b("Write a root as «u+iv». Its square gives «u^2-v^2=6» and «2uv=-8». Its modulus gives «u^2+v^2=10». Adding and subtracting the first and last equations fixes the sizes of u and v; their signs must be opposite.",
                 "ஒரு வர்க்கமூலத்தை «u+iv» என்க. வர்க்கப்படுத்தினால் «u^2-v^2=6», «2uv=-8». கலப்பு எண்ணின் மட்டிலிருந்து «u^2+v^2=10». முதல் மற்றும் கடைசிச் சமன்பாடுகளைக் கூட்டியும் கழித்தும் u, v ஆகியவற்றின் அளவுகளைப் பெறலாம். அவற்றின் குறிகள் எதிரெதிராக இருக்க வேண்டும்.",
                 "u^2=8,\\quad v^2=2,\\quad u+iv=\\pm(2\\sqrt{2}-i\\sqrt{2})")
           ],
           [
               b("Check: «(2\\sqrt{2} - i\\sqrt{2})^2 = 8 - 2 - 2(4)i = 6 - 8i».",
                 "சரிபார்ப்பு: «(2\\sqrt{2} - i\\sqrt{2})^2 = 8 - 2 - 2(4)i = 6 - 8i».")
           ],
           b("The square roots are", "வர்க்கமூலங்கள்", r"\pm(2\sqrt{2} - i\sqrt{2})")),

        # Example 2.18
        ex(18,
           [b("Given the complex number «z = 3+2i», represent the complex numbers «z, iz», and «z+iz» in one Argand plane. Show that these complex numbers form the vertices of an isosceles right triangle.",
              "«z = 3+2i» எனக்கொண்டு «z, iz», மற்றும் «z+iz» ஆகியவற்றை ஆர்கண்ட் தளத்தில் குறிக்க. இக்கலப்பெண்கள் ஓர் இரு சமபக்க செங்கோண முக்கோணத்தின் பக்கங்களாக அமையும் என நிறுவுக.")],
           [
               b("Compute «iz» and «z+iz».",
                 "«iz» மற்றும் «z+iz» ஆகியவற்றைக் காண்க.",
                 r"z = 3+2i, \quad iz = -2+3i, \quad z+iz = 1+5i"),
               b("Let «A, B, C» represent «z, z+iz, iz» and compute the squared side lengths.",
                 "«A(z), B(z+iz), C(iz)» எனக் கொண்டு பக்க நீளங்களின் வர்க்கங்களைக் காண்க.",
                 r"\begin{aligned} AB^2 &= |(z+iz)-z|^2 = |-2+3i|^2 = 13 \\ BC^2 &= |iz-(z+iz)|^2 = |-3-2i|^2 = 13 \\ CA^2 &= |z-iz|^2 = |5-i|^2 = 26 \end{aligned}"),
               b("Since «AB = BC» and «AB^2 + BC^2 = 13 + 13 = 26 = CA^2», «\\triangle ABC» is an isosceles right triangle.",
                 "«AB = BC» மற்றும் «AB^2 + BC^2 = CA^2» என்பதால் «\\triangle ABC» இருசமபக்கச் செங்கோண முக்கோணமாகும்.")
           ],
           [
               b("Multiplying a nonzero «z» by «i» rotates it through «90^\\circ» and preserves its length. Thus «O,z,z+iz,iz» form a square, and the triangle is half of it.",
                 "பூச்சியமற்ற «z»-ஐ «i»-ஆல் பெருக்கும்போது அதன் நீளம் மாறாமல் «90^\\circ» சுழல்கிறது. எனவே «O,z,z+iz,iz» ஒரு சதுரத்தை உருவாக்குகின்றன. முக்கோணம் அதன் ஒரு பாதி.")
           ],
           b("Shown: «AB^2 = BC^2 = 13» and «CA^2 = 26», forming an isosceles right triangle.",
             "நிறுவப்பட்டது: «AB^2 = BC^2 = 13», «CA^2 = 26»; எனவே இருசமபக்கச் செங்கோண முக்கோணம்."),
           figure=fig("ex2-18-right-triangle.svg",
                      "Argand diagram showing vertices z=3+2i, z+iz=1+5i, and iz=-2+3i forming an isosceles right triangle.",
                      "ஆர்கண்ட் தளத்தில் z=3+2i, z+iz=1+5i, iz=-2+3i ஆகியவை அமைக்கும் இருசமபக்கச் செங்கோண முக்கோணம்.",
                      "Vertices z, z+iz, and iz form an isosceles right triangle at B.",
                      "z, z+iz, மற்றும் iz உச்சிகள் B-ல் செங்கோணமுடைய இருசமபக்க முக்கோணத்தை அமைக்கின்றன.")),

        # Example 2.19
        ex(19,
           [b("Show that «|3z - 5 + i| = 4» represents a circle, and find its centre and radius.",
              "«|3z - 5 + i| = 4» என்ற சமன்பாடு வட்டத்தைக் குறிக்கிறது எனக்காட்டுக. மேலும் இதன் மையம் மற்றும் ஆரத்தைக் காண்க.")],
           [
               b("Factor out 3 inside the modulus to write it in standard circle form «|z - z_0| = r».",
                 "மட்டுக்குள்ளிருந்து 3-ஐ வெளியே எடுத்து «|z - z_0| = r» திட்ட வடிவில் எழுதுக.",
                 r"3\left|z - \frac{5-i}{3}\right| = 4 \implies \left|z - \left(\frac{5}{3} - \frac{i}{3}\right)\right| = \frac{4}{3}"),
               b("Read off the centre «z_0 = \\left(\\frac{5}{3}, -\\frac{1}{3}\\right)» and radius «r = \\frac{4}{3}».",
                 "இதிலிருந்து மையம் «\\left(\\frac{5}{3}, -\\frac{1}{3}\\right)» மற்றும் ஆரம் «\\frac{4}{3}» எனக் கிடைக்கிறது.")
           ],
           [
               b("Always make the coefficient of «z» equal to 1 before reading off the centre and radius.",
                 "மையமும் ஆரமும் காண்பதற்கு முன் «z»-ன் குணகம் 1 ஆக உள்ளதா என உறுதிப்படுத்தவும்.")
           ],
           b("Circle with centre «\\left(\\dfrac{5}{3}, -\\dfrac{1}{3}\\right)» and radius «\\dfrac{4}{3}».",
             "மையம் «\\left(\\dfrac{5}{3}, -\\dfrac{1}{3}\\right)» மற்றும் ஆரம் «\\dfrac{4}{3}» கொண்ட வட்டம்."),
           figure=fig("ex2-19-circle.svg",
                      "Circle centred at (5/3, -1/3) with radius 4/3 on the Argand plane.",
                      "ஆர்கண்ட் தளத்தில் (5/3, -1/3) மையமும் 4/3 ஆரமும் கொண்ட வட்டம்.",
                      "Circle |z - (5/3 - i/3)| = 4/3.",
                      "வட்டம் |z - (5/3 - i/3)| = 4/3.")),

        # Example 2.20
        ex(20,
           [b("Show that «|z + 2 - i| < 2» represents interior points of a circle. Find its centre and radius.",
              "«|z + 2 - i| < 2» என்பது ஒரு வட்டத்தின் உட்பகுதியில் உள்ள புள்ளிகளைக் குறிக்கும் என காட்டுக. அவ்வட்டத்தின் மையம் மற்றும் ஆரத்தைக் காண்க.")],
           [
               b("Rewrite «|z + 2 - i| < 2» as «|z - (-2 + i)| < 2».",
                 "«|z + 2 - i| < 2»-ஐ «|z - (-2 + i)| < 2» என எழுதுக."),
               b("This is the set of all points «z» whose distance from «z_0 = -2 + i» is strictly less than «r = 2», i.e., the interior of the circle with centre «(-2, 1)» and radius «2».",
                 "இது «z_0 = -2 + i» புள்ளியிலிருந்து 2 அலகுகளுக்குக் குறைவான தொலைவிலுள்ள புள்ளிகள், அதாவது மையம் «(-2, 1)», ஆரம் «2» கொண்ட வட்டத்தின் உட்பகுதியாகும்.")
           ],
           [
               b("Strict inequality «<» means the boundary circle «|z+2-i|=2» itself is excluded.",
                 "«<» என்ற கண்டிப்பான சமனிலியால் «|z+2-i|=2» என்ற எல்லை வட்டத்தின் புள்ளிகள் நீக்கப்படுகின்றன.")
           ],
           b("Interior of the circle with centre «(-2, 1)» (or «-2+i») and radius «2».",
             "மையம் «(-2, 1)» (அல்லது «-2+i») மற்றும் ஆரம் «2» கொண்ட வட்டத்தின் உட்பகுதி."),
           figure=fig("ex2-20-interior-disk.svg",
                      "Open disk centred at (-2, 1) with radius 2 on the Argand plane.",
                      "ஆர்கண்ட் தளத்தில் (-2, 1) மையமும் 2 ஆரமும் கொண்ட வட்டத்தின் உட்பகுதி.",
                      "Interior disk |z - (-2+i)| < 2.",
                      "வட்ட உட்பகுதி |z - (-2+i)| < 2.")),

        # Example 2.21
        ex(21,
           [b("Obtain the Cartesian form of the locus of «z» in each of the following cases: (i) «|z| = |z - i|» (ii) «|2z - 3 - i| = 3».",
              "பின்வரும் சமன்பாடுகளில் «z»-ன் நியமப்பாதையை கார்ட்டீசியன் வடிவில் காண்க. (i) «|z| = |z - i|» (ii) «|2z - 3 - i| = 3».")],
           [
               b("Substitute «z = x + iy» and square both sides in each part.",
                 "«z = x + iy» எனப் பிரதியிட்டு இருபுறமும் வர்க்கப்படுத்தவும்.",
                 r"\begin{aligned} \text{(i) } & \sqrt{x^2+y^2} = \sqrt{x^2+(y-1)^2} \implies x^2+y^2 = x^2+y^2-2y+1 \implies 2y - 1 = 0 \\ \text{(ii) } & |(2x-3) + i(2y-1)|^2 = 9 \implies (2x-3)^2 + (2y-1)^2 = 9 \implies 4x^2 + 4y^2 - 12x - 4y + 1 = 0 \end{aligned}")
           ],
           [
               b("In (i), «2y-1=0» is the perpendicular bisector of the segment from «0» to «i». In (ii), it is a circle with centre «(3/2, 1/2)» and radius «3/2».",
                 "(i) «2y-1=0» என்பது «0» மற்றும் «i» ஐ இணைக்கும் கோட்டுத்துண்டின் செங்குத்து இருசமவெட்டி. (ii) மையம் «(3/2, 1/2)», ஆரம் «3/2» கொண்ட வட்டம்.")
           ],
           b("(i) «2y - 1 = 0»; (ii) «4x^2 + 4y^2 - 12x - 4y + 1 = 0».",
             "(i) «2y - 1 = 0»; (ii) «4x^2 + 4y^2 - 12x - 4y + 1 = 0».")),

        # Example 2.22
        ex(22,
           [b("Find the modulus and principal argument of the following complex numbers: (i) «\\sqrt{3} + i» (ii) «-\\sqrt{3} + i» (iii) «-\\sqrt{3} - i» (iv) «\\sqrt{3} - i».",
              "பின்வரும் கலப்பெண்களுக்கு மட்டு மற்றும் முதன்மை வீச்சு ஆகியவற்றைக் காண்க. (i) «\\sqrt{3} + i» (ii) «-\\sqrt{3} + i» (iii) «-\\sqrt{3} - i» (iv) «\\sqrt{3} - i».")],
           [
               b("All four numbers have modulus «r = \\sqrt{(\\pm\\sqrt{3})^2 + (\\pm 1)^2} = 2» and reference angle «\\alpha = \\tan^{-1}\\left|\\frac{y}{x}\\right| = \\tan^{-1}\\frac{1}{\\sqrt{3}} = \\frac{\\pi}{6}».",
                 "நான்கு எண்களுக்கும் மட்டு «r = 2» மற்றும் சார்புக் கோணம் «\\alpha = \\frac{\\pi}{6}» ஆகும்."),
               b("Determine the principal argument «\\theta \\in (-\\pi, \\pi]» by quadrant:",
                 "காற்பகுதியின் அடிப்படையில் முதன்மை வீச்சு «\\theta \\in (-\\pi, \\pi]» காண்க:",
                 r"\begin{aligned} \text{(i) Quadrant I: } & \theta = \alpha = \frac{\pi}{6} \\ \text{(ii) Quadrant II: } & \theta = \pi - \alpha = \frac{5\pi}{6} \\ \text{(iii) Quadrant III: } & \theta = \alpha - \pi = -\frac{5\pi}{6} \\ \text{(iv) Quadrant IV: } & \theta = -\alpha = -\frac{\pi}{6} \end{aligned}")
           ],
           [
               b("Always check the quadrant of «(x, y)» before assigning «\\theta»; «\\tan^{-1}(y/x)» alone cannot distinguish opposite quadrants.",
                 "«(x, y)» இன் குறிகளைக் கொண்டு கால்பகுதியைத் தீர்மானித்தபின் வீச்சு «\\theta» ஐக் காண்க. «\\tan^{-1}(y/x)» மட்டும் எதிரெதிரான கால்பகுதிகளை வேறுபடுத்தாது.")
           ],
           b("All have modulus «2»; principal arguments: (i) «\\frac{\\pi}{6}», (ii) «\\frac{5\\pi}{6}», (iii) «-\\frac{5\\pi}{6}», (iv) «-\\frac{\\pi}{6}».",
             "மட்டு «2»; முதன்மை வீச்சுகள்: (i) «\\frac{\\pi}{6}», (ii) «\\frac{5\\pi}{6}», (iii) «-\\frac{5\\pi}{6}», (iv) «-\\frac{\\pi}{6}»."),
           figure=fig("ex2-22-quadrants.svg",
                      "Four quadrants showing ±√3 ± i on the circle r=2 with principal arguments ±π/6 and ±5π/6.",
                      "r=2 வட்டத்தில் ±√3 ± i ஆகியவற்றின் நான்கு காற்பகுதி இடங்களும் முதன்மை வீச்சுகளும்.",
                      "Principal argument depends on the quadrant: ±π/6 and ±5π/6.",
                      "காற்பகுதியைப் பொறுத்த முதன்மை வீச்சுகள்: ±π/6 மற்றும் ±5π/6.")),

        # Example 2.23
        ex(23,
           [b("Represent the complex number (i) «-1 - i» (ii) «1 + i\\sqrt{3}» in polar form.",
              "(i) «-1 - i» (ii) «1 + i\\sqrt{3}» என்ற கலப்பெண்களை துருவ வடிவில் காண்க.")],
           [
               b("(i) For «-1-i» (Quadrant III): «r = \\sqrt{1+1} = \\sqrt{2}», «\\alpha = \\frac{\\pi}{4}», so «\\theta = \\frac{\\pi}{4} - \\pi = -\\frac{3\\pi}{4}».",
                 "(i) «-1-i» (III காற்பகுதி): «r = \\sqrt{2}», «\\theta = -\\frac{3\\pi}{4}».",
                 r"-1 - i = \sqrt{2}\left(\cos\left(-\frac{3\pi}{4}\right) + i\sin\left(-\frac{3\pi}{4}\right)\right) = \sqrt{2}\left(\cos\left(\frac{3\pi}{4}+2k\pi\right) - i\sin\left(\frac{3\pi}{4}+2k\pi\right)\right),\; k \in \mathbb{Z}"),
               b("(ii) For «1+i\\sqrt{3}» (Quadrant I): «r = \\sqrt{1+3} = 2», «\\theta = \\tan^{-1}(\\sqrt{3}) = \\frac{\\pi}{3}».",
                 "(ii) «1+i\\sqrt{3}» (I காற்பகுதி): «r = 2», «\\theta = \\frac{\\pi}{3}».",
                 r"1 + i\sqrt{3} = 2\left(\cos\left(\frac{\pi}{3}+2k\pi\right) + i\sin\left(\frac{\pi}{3}+2k\pi\right)\right),\; k \in \mathbb{Z}")
           ],
           [
               b("Adding «2k\\pi» («k \\in \\mathbb{Z}») gives all general polar forms; «k=0» gives the principal polar form.",
                 "«2k\\pi» ஐக் கூட்டினால் («k \\in \\mathbb{Z}») பொதுத் துருவ வடிவம் கிடைக்கும். «k=0» எனில் முதன்மை வீச்சு கிடைக்கும்.")
           ],
           b("(i) «\\sqrt{2}(\\cos(-3\\pi/4) + i\\sin(-3\\pi/4))» (or with «+2k\\pi»); (ii) «2(\\cos(\\pi/3+2k\\pi) + i\\sin(\\pi/3+2k\\pi))».",
             "(i) «\\sqrt{2}(\\cos(-3\\pi/4) + i\\sin(-3\\pi/4))»; (ii) «2(\\cos(\\pi/3+2k\\pi) + i\\sin(\\pi/3+2k\\pi))».")),

        # Example 2.24
        ex(24,
           [b("Find the principal argument «\\operatorname{Arg} z», when «z = \\dfrac{-2}{1 + i\\sqrt{3}}».",
              "«z = \\dfrac{-2}{1 + i\\sqrt{3}}» எனில் முதன்மை வீச்சு «\\operatorname{Arg} z»-ஐ காண்க.")],
           [
               b("Subtract the denominator’s argument from the numerator’s. Arguments are measured modulo «2\\pi», so choose the representative in «(-\\pi,\\pi]».",
                 "தொகுதியின் வீச்சிலிருந்து பகுதியின் வீச்சைக் கழிக்க. வீச்சுக் கோணங்கள் «2\\pi»-ன் மடங்குகளால் வேறுபடலாம். «(-\\pi,\\pi]» இடைவெளியில் உள்ள மதிப்பைத் தேர்ந்தெடுக்க.",
                 "\\arg z = \\arg(-2) - \\arg(1+i\\sqrt{3}) = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}"),
               b("Since «\\frac{2\\pi}{3} \\in (-\\pi, \\pi]», it is the principal argument «\\operatorname{Arg} z».",
                 "«\\frac{2\\pi}{3} \\in (-\\pi, \\pi]» என்பதால் இதுவே முதன்மை வீச்சு ஆகும்.")
           ],
           [
               b("Check in rectangular form: «z = \\frac{-2(1-i\\sqrt{3})}{4} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}», which lies in Quadrant II at angle «\\frac{2\\pi}{3}».",
                 "செவ்வக வடிவம் «z = \\frac{-2(1-i\\sqrt{3})}{4} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}» இரண்டாம் காற்பகுதியில் கோணம் «\\frac{2\\pi}{3}»-ல் உள்ளது.")
           ],
           b("The principal argument is", "முதன்மை வீச்சு", r"\operatorname{Arg} z = \frac{2\pi}{3}"),
           figure=fig("ex2-24-textbook.svg",
                      "Principal argument on the Argand plane.", "ஆர்கண்ட் தளத்தில் முதன்மை வீச்சு.",
                      "Fig. 2.40. Principal argument on the Argand plane.", "படம் 2.40. ஆர்கண்ட் தளத்தில் முதன்மை வீச்சு.")),

        # Example 2.25
        ex(25,
           [b("Find the product «\\dfrac{3}{2}\\left(\\cos\\dfrac{\\pi}{3} + i\\sin\\dfrac{\\pi}{3}\\right) \\cdot 6\\left(\\cos\\dfrac{5\\pi}{6} + i\\sin\\dfrac{5\\pi}{6}\\right)» in rectangular form.",
              "«\\dfrac{3}{2}\\left(\\cos\\dfrac{\\pi}{3} + i\\sin\\dfrac{\\pi}{3}\\right) \\cdot 6\\left(\\cos\\dfrac{5\\pi}{6} + i\\sin\\dfrac{5\\pi}{6}\\right)» என்ற பெருக்கத்தின் மதிப்பினை செவ்வக வடிவில் காண்க.")],
           [
               b("Multiply moduli and add arguments.",
                 "மட்டுகளைப் பெருக்கி வீச்சுகளைக் கூட்டுக.",
                 r"\left(\frac{3}{2}\cdot 6\right)\left(\cos\left(\frac{\pi}{3}+\frac{5\pi}{6}\right) + i\sin\left(\frac{\pi}{3}+\frac{5\pi}{6}\right)\right) = 9\left(\cos\frac{7\pi}{6} + i\sin\frac{7\pi}{6}\right)"),
               b("Evaluate «\\cos(7\\pi/6) = -\\frac{\\sqrt{3}}{2}» and «\\sin(7\\pi/6) = -\\frac{1}{2}».",
                 "«\\cos(7\\pi/6) = -\\frac{\\sqrt{3}}{2}» மற்றும் «\\sin(7\\pi/6) = -\\frac{1}{2}» எனப் பிரதியிடுக.",
                 r"= 9\left(-\frac{\sqrt{3}}{2} - \frac{i}{2}\right) = -\frac{9\sqrt{3}}{2} - \frac{9}{2}i")
           ],
           [
               b("Polar multiplication «r_1\\operatorname{cis}\\theta_1 \\cdot r_2\\operatorname{cis}\\theta_2 = r_1 r_2\\operatorname{cis}(\\theta_1+\\theta_2)» avoids multiplying binomials.",
                 "துருவ வடிவப் பெருக்கல் «r_1\\operatorname{cis}\\theta_1 \\cdot r_2\\operatorname{cis}\\theta_2 = r_1 r_2\\operatorname{cis}(\\theta_1+\\theta_2)» கணக்கீட்டை எளிதாக்குகிறது.")
           ],
           b("The rectangular form is", "செவ்வக வடிவம்", r"-\frac{9\sqrt{3}}{2} - \frac{9}{2}i")),

        # Example 2.26
        ex(26,
           [b("Find the quotient «\\dfrac{2\\left(\\cos\\dfrac{9\\pi}{4} + i\\sin\\dfrac{9\\pi}{4}\\right)}{4\\left(\\cos\\left(\\dfrac{-3\\pi}{2}\\right) + i\\sin\\left(\\dfrac{-3\\pi}{2}\\right)\\right)}» in rectangular form.",
              "«\\dfrac{2\\left(\\cos\\dfrac{9\\pi}{4} + i\\sin\\dfrac{9\\pi}{4}\\right)}{4\\left(\\cos\\left(\\dfrac{-3\\pi}{2}\\right) + i\\sin\\left(\\dfrac{-3\\pi}{2}\\right)\\right)}» என்ற வகுத்தலின் மதிப்பினை செவ்வக வடிவில் காண்க.")],
           [
               b("Divide moduli and subtract arguments.",
                 "மட்டுகளை வகுத்து வீச்சுகளைக் கழிக்க.",
                 r"\frac{1}{2}\left(\cos\left(\frac{9\pi}{4} - \left(-\frac{3\pi}{2}\right)\right) + i\sin\left(\frac{9\pi}{4} - \left(-\frac{3\pi}{2}\right)\right)\right) = \frac{1}{2}\left(\cos\frac{15\pi}{4} + i\sin\frac{15\pi}{4}\right)"),
               b("Reduce «\\frac{15\\pi}{4} = 4\\pi - \\frac{\\pi}{4}» and convert to rectangular form.",
                 "«\\frac{15\\pi}{4} = 4\\pi - \\frac{\\pi}{4}» எனச் சுருக்கிச் செவ்வக வடிவிற்கு மாற்றுக.",
                 r"= \frac{1}{2}\left(\cos\frac{\pi}{4} - i\sin\frac{\pi}{4}\right) = \frac{1}{2}\left(\frac{1}{\sqrt{2}} - \frac{i}{\sqrt{2}}\right) = \frac{\sqrt{2}}{4} - i\frac{\sqrt{2}}{4}")
           ],
           [
               b("Rationalising «\\frac{1}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{4}» puts the answer in standard form.",
                 "பகுதியை விகிதமுறு எண்ணாக்க «\\frac{1}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{4}» கிடைக்கிறது.")
           ],
           b("The rectangular form is", "செவ்வக வடிவம்", r"\frac{\sqrt{2}}{4} - i\frac{\sqrt{2}}{4}")),

        # Example 2.27
        ex(27,
           [b("If «z = x + iy» and «\\arg\\left(\\dfrac{z-1}{z+1}\\right) = \\dfrac{\\pi}{2}», show that «x^2 + y^2 = 1».",
              "«z = x + iy» மற்றும் «\\arg\\left(\\dfrac{z-1}{z+1}\\right) = \\dfrac{\\pi}{2}» எனில், «x^2 + y^2 = 1» எனக்காட்டுக.")],
           [
               b("Rationalize «\\dfrac{z-1}{z+1}» by multiplying by the conjugate «(x+1)-iy».",
                 "«\\dfrac{z-1}{z+1}»-ஐ «(x+1)-iy»-ஆல் பெருக்கிச் சுருக்குக.",
                 r"\frac{z-1}{z+1} = \frac{[(x-1)+iy][(x+1)-iy]}{(x+1)^2+y^2} = \frac{(x^2+y^2-1) + i(2y)}{(x+1)^2+y^2}"),
               b("An argument of «\\pi/2» puts the quotient on the positive imaginary axis. Its denominator is positive wherever the quotient is defined. Set the real numerator to zero and keep the positive imaginary numerator.",
                 "«\\pi/2» என்ற வீச்சுடைய எண் மிகைக் கற்பனை அச்சில் அமையும். ஈவு வரையறுக்கப்படும் இடங்களில் பகுதி மிகையாகும். ஆகவே மெய்ப்பகுதியின் தொகுதி பூச்சியம்; கற்பனைப் பகுதியின் தொகுதி மிகை.",
                 "x^2+y^2-1=0,\\quad 2y>0\\quad\\Longrightarrow\\quad x^2+y^2=1,\\ y>0")
           ],
           [
               b("Geometrically, «\\arg\\left(\\frac{z-1}{z+1}\\right) = \\frac{\\pi}{2}» means the angle subtended by the diameter «[-1, 1]» at «z» is «90^\\circ» (upper semicircle «x^2+y^2=1, y>0»).",
                 "«\\arg\\left(\\frac{z-1}{z+1}\\right) = \\frac{\\pi}{2}» எனில் விட்டம் «[-1, 1]» ஆனது «z» இல் தாங்கும் கோணம் «90^\\circ» ஆகும். நேர்ம வீச்சால் மேல் அரைவட்டம் «x^2+y^2=1, y>0» மட்டுமே பொருந்தும்.")
           ],
           b("Shown:", "நிறுவப்பட்டது:", r"x^2 + y^2 = 1")),

        # Example 2.28
        ex(28,
           [b("If «z = (\\cos\\theta + i\\sin\\theta)», show that «z^n + \\dfrac{1}{z^n} = 2\\cos n\\theta» and «z^n - \\dfrac{1}{z^n} = 2i\\sin n\\theta».",
              "«z = (\\cos\\theta + i\\sin\\theta)» எனில், «z^n + \\dfrac{1}{z^n} = 2\\cos n\\theta» மற்றும் «z^n - \\dfrac{1}{z^n} = 2i\\sin n\\theta» என நிறுவுக.")],
           [
               b("By De Moivre's theorem, «z^n = \\cos n\\theta + i\\sin n\\theta» and «\\dfrac{1}{z^n} = z^{-n} = \\cos n\\theta - i\\sin n\\theta».",
                 "டி மாய்வர் தேற்றப்படி «z^n = \\cos n\\theta + i\\sin n\\theta» மற்றும் «z^{-n} = \\cos n\\theta - i\\sin n\\theta»."),
               b("Add and subtract the two expressions.",
                 "இரு சமன்பாடுகளையும் கூட்டியும் கழித்தும் காண்க.",
                 r"\begin{aligned} z^n + \frac{1}{z^n} &= (\cos n\theta + i\sin n\theta) + (\cos n\theta - i\sin n\theta) = 2\cos n\theta \\ z^n - \frac{1}{z^n} &= (\cos n\theta + i\sin n\theta) - (\cos n\theta - i\sin n\theta) = 2i\sin n\theta \end{aligned}")
           ],
           [
               b("These two identities are the bridge between powers of unit-circle complex numbers and trigonometric series.",
                 "அலகு வட்டக் கலப்பெண்களின் அடுக்குகளுக்கும் முக்கோணவியல் முற்றொருமைகளுக்கும் இவை அடிப்படைத் தொடர்பாகும்.")
           ],
           b("Shown: «z^n + z^{-n} = 2\\cos n\\theta» and «z^n - z^{-n} = 2i\\sin n\\theta».",
             "நிறுவப்பட்டது: «z^n + z^{-n} = 2\\cos n\\theta» மற்றும் «z^n - z^{-n} = 2i\\sin n\\theta».")),

        # Example 2.29
        ex(29,
           [b("Simplify «\\left(\\sin\\dfrac{\\pi}{6} + i\\cos\\dfrac{\\pi}{6}\\right)^{18}».",
              "சுருக்குக «\\left(\\sin\\dfrac{\\pi}{6} + i\\cos\\dfrac{\\pi}{6}\\right)^{18}».")],
           [
               b("Factor out «i» so the base is in standard «\\cos\\theta + i\\sin\\theta» form.",
                 "«\\cos\\theta + i\\sin\\theta» வடிவிற்கு மாற்ற «i»-ஐ வெளியே எடுக்க.",
                 r"\sin\frac{\pi}{6} + i\cos\frac{\pi}{6} = i\left(\cos\frac{\pi}{6} - i\sin\frac{\pi}{6}\right)"),
               b("Raise to the 18th power and apply De Moivre's theorem.",
                 "18-ஆம் அடுக்கை எடுத்து டி மாய்வர் தேற்றத்தைப் பயன்படுத்துக.",
                 r"i^{18}\left(\cos\frac{\pi}{6} - i\sin\frac{\pi}{6}\right)^{18} = (-1)(\cos 3\pi - i\sin 3\pi) = -(-1 - 0) = 1")
           ],
           [
               b("De Moivre's theorem applies directly only to «\\cos\\theta \\pm i\\sin\\theta», not «\\sin\\theta + i\\cos\\theta».",
                 "டி மாய்வர் தேற்றத்தைப் பயன்படுத்த «\\sin\\theta + i\\cos\\theta» ஐ முதலில் «\\cos\\theta \\pm i\\sin\\theta» வடிவிற்கு மாற்ற வேண்டும்.")
           ],
           b("The simplified value is", "சுருக்கிய மதிப்பு", r"1")),

        # Example 2.30
        ex(30,
           [b("Simplify «\\left(\\dfrac{1 + \\cos 2\\theta + i\\sin 2\\theta}{1 + \\cos 2\\theta - i\\sin 2\\theta}\\right)^{30}».",
              "சுருக்குக «\\left(\\dfrac{1 + \\cos 2\\theta + i\\sin 2\\theta}{1 + \\cos 2\\theta - i\\sin 2\\theta}\\right)^{30}».")],
           [
               b("Let «z = \\cos 2\\theta + i\\sin 2\\theta». Since «|z|=1», «\\overline{z} = \\frac{1}{z} = \\cos 2\\theta - i\\sin 2\\theta».",
                 "«z = \\cos 2\\theta + i\\sin 2\\theta» எனில் «\\overline{z} = \\frac{1}{z} = \\cos 2\\theta - i\\sin 2\\theta».",
                 r"\frac{1 + z}{1 + \frac{1}{z}} = \frac{(1+z)z}{z+1} = z"),
               b("Cancellation requires «z \\ne -1», or «\\theta \\ne \\pi/2+k\\pi» for integer «k». Raise «z» to the 30th power by De Moivre's theorem.",
                 "சுருக்குவதற்கு «z \\ne -1» வேண்டும். அதாவது முழு எண் «k»-க்கு «\\theta \\ne \\pi/2+k\\pi». டி மாய்வர் தேற்றப்படி «z^{30}» காண்க.",
                 r"z^{30} = (\cos 2\theta + i\sin 2\theta)^{30} = \cos 60\theta + i\sin 60\theta")
           ],
           [
               b("Assuming «1 + z \\neq 0» (i.e., «2\\theta \\neq (2k+1)\\pi»), the cancellation «\\frac{1+z}{1+1/z} = z» is exact.",
                 "«1 + z \\neq 0» அதாவது «2\\theta \\neq (2k+1)\\pi» எனில் மட்டுமே «\\frac{1+z}{1+1/z} = z» எனச் சுருக்கலாம்.")
           ],
           b("The simplified expression is", "சுருக்கிய வடிவம்", r"\cos 60\theta + i\sin 60\theta,\qquad \theta\notin\{\pi/2+k\pi:k\in\mathbb{Z}\}")),

        # Example 2.31
        ex(31,
           [b("Simplify (i) «(1 + i)^{18}» (ii) «(-\\sqrt{3} + 3i)^{31}».",
              "சுருக்குக (i) «(1 + i)^{18}» (ii) «(-\\sqrt{3} + 3i)^{31}».")],
           [
               b("(i) Write «1+i = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)» and raise to the 18th power.",
                 "(i) «1+i»-ஐத் துருவ வடிவில் எழுதி 18-ஆம் அடுக்கைக் காண்க.",
                 r"(1+i)^{18} = (\sqrt{2})^{18}\left(\cos\frac{18\pi}{4} + i\sin\frac{18\pi}{4}\right) = 2^9\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = 512i"),
               b("(ii) Write «-\\sqrt{3}+3i» (Quadrant II) in polar form with «r = 2\\sqrt{3}» and «\\theta = \\frac{2\\pi}{3}».",
                 "(ii) «-\\sqrt{3}+3i» (II காற்பகுதி) துருவ வடிவம் «r = 2\\sqrt{3}, \\theta = \\frac{2\\pi}{3}» எழுதி 31-ஆம் அடுக்கைக் காண்க.",
                 r"(-\sqrt{3}+3i)^{31} = (2\sqrt{3})^{31}\left(\cos\frac{62\pi}{3} + i\sin\frac{62\pi}{3}\right) = (2\sqrt{3})^{31}\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right) = (2\sqrt{3})^{31}\left(-\frac{1}{2} + i\frac{\sqrt{3}}{2}\right)")
           ],
           [
               b("In (ii), «\\frac{62\\pi}{3} = 20\\pi + \\frac{2\\pi}{3}», so reducing modulo «2\\pi» immediately gives «\\frac{2\\pi}{3}».",
                 "(ii) இல் «\\frac{62\\pi}{3} = 20\\pi + \\frac{2\\pi}{3}». எனவே «2\\pi» இன் முழு மடங்கை நீக்கினால் «\\frac{2\\pi}{3}» கிடைக்கும்.")
           ],
           b("(i) «512i»; (ii) «(2\\sqrt{3})^{31}\\left(-\\dfrac{1}{2} + i\\dfrac{\\sqrt{3}}{2}\\right)».",
             "(i) «512i»; (ii) «(2\\sqrt{3})^{31}\\left(-\\dfrac{1}{2} + i\\dfrac{\\sqrt{3}}{2}\\right)».")),

        # Example 2.32
        ex(32,
           [b("Find the cube roots of unity.",
              "ஒன்றின் மூன்றாம் படிமூலங்களைக் காண்க.")],
           [
               b("Write «z^3 = 1 = \\cos(2k\\pi) + i\\sin(2k\\pi)» and take cube roots for «k = 0, 1, 2».",
                 "«z^3 = 1 = \\cos(2k\\pi) + i\\sin(2k\\pi)» என எழுதி «k = 0, 1, 2»-க்கு மூலங்களைக் காண்க.",
                 r"z = \cos\left(\frac{2k\pi}{3}\right) + i\sin\left(\frac{2k\pi}{3}\right) = e^{i\frac{2k\pi}{3}},\quad k = 0, 1, 2"),
               b("Evaluate for «k = 0, 1, 2».",
                 "«k = 0, 1, 2» மதிப்புகளைப் பிரதியிடுக.",
                 r"\begin{aligned} k=0: &\; z = 1 \\ k=1: &\; z = \cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3} = -\frac{1}{2} + i\frac{\sqrt{3}}{2} = \omega \\ k=2: &\; z = \cos\frac{4\pi}{3} + i\sin\frac{4\pi}{3} = -\frac{1}{2} - i\frac{\sqrt{3}}{2} = \omega^2 \end{aligned}")
           ],
           [
               b("Notice that «1 + \\omega + \\omega^2 = 0» and «\\omega^3 = 1».",
                 "«1 + \\omega + \\omega^2 = 0» மற்றும் «\\omega^3 = 1» என்பது முக்கியப் பண்புகள்.")
           ],
           b("The cube roots of unity are «1, \\dfrac{-1+i\\sqrt{3}}{2}, \\dfrac{-1-i\\sqrt{3}}{2}» (i.e., «1, \\omega, \\omega^2»).",
             "ஒன்றின் முப்படி மூலங்கள்: «1, \\dfrac{-1+i\\sqrt{3}}{2}, \\dfrac{-1-i\\sqrt{3}}{2}» (அதாவது «1, \\omega, \\omega^2»)."),
           figure=fig("ex2-32-cube-roots.svg",
                      "Cube roots of unity 1, ω, ω² equally spaced on the unit circle.",
                      "அலகு வட்டத்தில் சம இடைவெளியில் அமையும் ஒன்றின் முப்படி மூலங்கள் 1, ω, ω².",
                      "Cube roots of unity on the unit circle |z|=1.",
                      "அலகு வட்டம் |z|=1-ல் ஒன்றின் முப்படி மூலங்கள்.")),

        # Example 2.33
        ex(33,
           [b("Find the fourth roots of unity.",
              "ஒன்றின் நான்காம் படிமூலங்களைக் காண்க.")],
           [
               b("Write «z^4 = 1 = e^{i2k\\pi}» and take fourth roots for «k = 0, 1, 2, 3».",
                 "«z^4 = 1 = e^{i2k\\pi}» என எழுதி «k = 0, 1, 2, 3»-க்கு மூலங்களைக் காண்க.",
                 r"z = \cos\left(\frac{2k\pi}{4}\right) + i\sin\left(\frac{2k\pi}{4}\right) = e^{i\frac{k\pi}{2}},\quad k = 0, 1, 2, 3"),
               b("Evaluate each root: «k=0 \\implies 1», «k=1 \\implies i», «k=2 \\implies -1», «k=3 \\implies -i».",
                 "«k=0,1,2,3» பிரதியிட «1, i, -1, -i» கிடைக்கின்றன.")
           ],
           [
               b("On the unit circle, the fourth roots of unity form the vertices of a square.",
                 "அலகு வட்டத்தில் ஒன்றின் நான்காம் படி மூலங்கள் ஒரு சதுரத்தின் உச்சிகளாக அமைகின்றன.")
           ],
           b("The fourth roots of unity are «1, i, -1, -i» (i.e., «1, \\omega, \\omega^2, \\omega^3» with «\\omega = i»).",
             "ஒன்றின் நான்காம் படி மூலங்கள்: «1, i, -1, -i»."),
           figure=fig("ex2-33-fourth-roots.svg",
                      "Fourth roots of unity 1, i, -1, -i forming a square on the unit circle.",
                      "அலகு வட்டத்தில் சதுரமாக அமையும் ஒன்றின் நான்காம் படி மூலங்கள் 1, i, -1, -i.",
                      "Fourth roots of unity on the unit circle |z|=1.",
                      "அலகு வட்டம் |z|=1-ல் ஒன்றின் நான்காம் படி மூலங்கள்.")),

        # Example 2.34
        ex(34,
           [b("Solve the equation «z^3 + 8i = 0», where «z \\in \\mathbb{C}».",
              "«z^3 + 8i = 0» என்ற சமன்பாட்டைத் தீர்க்க. இங்கு «z \\in \\mathbb{C}».")],
           [
               b("Rewrite as «z^3 = -8i = 8\\left(\\cos\\left(-\\frac{\\pi}{2}+2k\\pi\\right) + i\\sin\\left(-\\frac{\\pi}{2}+2k\\pi\\right)\\right)».",
                 "«z^3 = -8i»-ஐத் துருவ வடிவில் எழுதுக.",
                 r"z = \sqrt[3]{8}\left(\cos\left(\frac{-\pi+4k\pi}{6}\right) + i\sin\left(\frac{-\pi+4k\pi}{6}\right)\right),\quad k = 0, 1, 2"),
               b("Substitute «k = 0, 1, 2».",
                 "«k = 0, 1, 2» மதிப்புகளைப் பிரதியிடுக.",
                 r"\begin{aligned} k=0: &\; 2\left(\cos\left(-\frac{\pi}{6}\right)+i\sin\left(-\frac{\pi}{6}\right)\right) = \sqrt{3} - i \\ k=1: &\; 2\left(\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}\right) = 2i \\ k=2: &\; 2\left(\cos\frac{7\pi}{6}+i\sin\frac{7\pi}{6}\right) = -\sqrt{3} - i \end{aligned}")
           ],
           [
               b("Check: «(2i)^3 + 8i = -8i + 8i = 0», and «(\\pm\\sqrt{3}-i)^3 = -8i».",
                 "மூன்று மூலங்களையும் சரிபார்க்க. «(2i)^3 + 8i = -8i + 8i = 0» மற்றும் «(\\pm\\sqrt{3}-i)^3 = -8i».")
           ],
           b("The solutions are", "தீர்வுகள்", r"z = \sqrt{3}-i,\; 2i,\; -\sqrt{3}-i")),

        # Example 2.35
        ex(35,
           [b("Find all cube roots of «\\sqrt{3} + i».",
              "«\\sqrt{3} + i»-ன் எல்லா மூன்றாம் படிமூலங்களையும் காண்க.")],
           [
               b("Write «\\sqrt{3} + i = 2\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right)».",
                 "«\\sqrt{3} + i»-ஐத் துருவ வடிவில் எழுதுக.",
                 r"z = \sqrt[3]{2}\left(\cos\left(\frac{\frac{\pi}{6}+2k\pi}{3}\right) + i\sin\left(\frac{\frac{\pi}{6}+2k\pi}{3}\right)\right) = 2^{1/3}\left(\cos\left(\frac{\pi+12k\pi}{18}\right) + i\sin\left(\frac{\pi+12k\pi}{18}\right)\right),\; k=0,1,2"),
               b("Evaluate for «k = 0, 1, 2».",
                 "«k = 0, 1, 2»-க்கு மதிப்புகளை எழுதுக.",
                 r"\begin{aligned} k=0: &\; 2^{1/3}\left(\cos\frac{\pi}{18} + i\sin\frac{\pi}{18}\right) \\ k=1: &\; 2^{1/3}\left(\cos\frac{13\pi}{18} + i\sin\frac{13\pi}{18}\right) \\ k=2: &\; 2^{1/3}\left(\cos\frac{25\pi}{18} + i\sin\frac{25\pi}{18}\right) = 2^{1/3}\left(-\cos\frac{7\pi}{18} - i\sin\frac{7\pi}{18}\right) \end{aligned}")
           ],
           [
               b("The three roots lie on the circle of radius «2^{1/3}» separated by «\\frac{2\\pi}{3}» radians.",
                 "மூன்று மூலங்களும் «2^{1/3}» ஆரமுள்ள வட்டத்தில் «\\frac{2\\pi}{3}» கோண இடைவெளியில் அமைகின்றன.")
           ],
           b("The cube roots are «2^{1/3}\\operatorname{cis}\\frac{\\pi}{18}», «2^{1/3}\\operatorname{cis}\\frac{13\\pi}{18}», and «2^{1/3}\\operatorname{cis}\\frac{25\\pi}{18}».",
             "முப்படி மூலங்கள்: «2^{1/3}\\operatorname{cis}\\frac{\\pi}{18}», «2^{1/3}\\operatorname{cis}\\frac{13\\pi}{18}», «2^{1/3}\\operatorname{cis}\\frac{25\\pi}{18}».")),

        # Example 2.36
        ex(36,
           [b("Suppose «z_1, z_2», and «z_3» are the vertices of an equilateral triangle inscribed in the circle «|z| = 2». If «z_1 = 1 + i\\sqrt{3}», then find «z_2» and «z_3».",
              "«z_1, z_2», மற்றும் «z_3» ஆகியவை «|z| = 2» என்ற வட்டத்தின் மீதமைந்த சமபக்க முக்கோணத்தின் உச்சிப்புள்ளிகள் என்க. மேலும் «z_1 = 1 + i\\sqrt{3}» எனில் «z_2» மற்றும் «z_3»-ஐக் காண்க.")],
           [
               b("Since the triangle is equilateral and inscribed in «|z|=2», rotating «z_1» counterclockwise by «\\frac{2\\pi}{3}» and «\\frac{4\\pi}{3}» gives «z_2» and «z_3».",
                 "சமபக்க முக்கோணத்தின் உச்சிகள் ஆதியில் «\\frac{2\\pi}{3}» கோணத்தைப் பிரிப்பதால், «z_1»-ஐ «\\frac{2\\pi}{3}» மற்றும் «\\frac{4\\pi}{3}» கோணங்களில் சுழற்ற «z_2, z_3» கிடைக்கும்.",
                 r"\begin{aligned} z_2 &= z_1 e^{i\frac{2\pi}{3}} = (1+i\sqrt{3})\left(-\frac{1}{2}+i\frac{\sqrt{3}}{2}\right) = -2 \\ z_3 &= z_2 e^{i\frac{2\pi}{3}} = -2\left(-\frac{1}{2}+i\frac{\sqrt{3}}{2}\right) = 1 - i\sqrt{3} \end{aligned}")
           ],
           [
               b("Check: «|z_1|=|z_2|=|z_3|=2» and «z_1+z_2+z_3 = (1+i\\sqrt{3}) - 2 + (1-i\\sqrt{3}) = 0» (centroid at origin).",
                 "சரிபார்ப்பு: «|z_1|=|z_2|=|z_3|=2» மற்றும் «z_1+z_2+z_3 = (1+i\\sqrt{3}) - 2 + (1-i\\sqrt{3}) = 0».")
           ],
           b("The other two vertices are", "மற்ற இரு உச்சிகள்", r"z_2 = -2,\quad z_3 = 1 - i\sqrt{3}"),
           figure=fig("ex2-36-rotated-triangle.svg",
                      "Equilateral triangle inscribed in circle |z|=2 with vertices 1+i√3, -2, and 1-i√3.",
                      "|z|=2 வட்டத்திற்குள் 1+i√3, -2, 1-i√3 உச்சிகளைக் கொண்ட சமபக்க முக்கோணம்.",
                      "Rotating z₁ = 1+i√3 by 2π/3 and 4π/3 gives z₂ = -2 and z₃ = 1-i√3.",
                      "z₁ = 1+i√3-ஐ 2π/3 மற்றும் 4π/3 சுழற்ற z₂ = -2 மற்றும் z₃ = 1-i√3 கிடைக்கின்றன.")),
    ]
